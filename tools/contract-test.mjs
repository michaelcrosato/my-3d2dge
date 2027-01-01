// Contract tests: one test for each documented behavior an agent relies on. A promise in API.md, AI_GUIDE.md or a header
// that no test holds drifts: the old header promised the same motion at 60, 120 and 144 Hz for months while the step size
// followed the refresh rate.
//   the clock      the same inputs at 60, 90, 120 and 144 Hz give the same state after the same time; steps are 1/120 s
//                  of real time, slow motion shortens them, pause and timeScale 0 still tick input, fps reads real time,
//                  the first frame updates before it draws; a key pressed and let go during a 0.4 s hit-stop is
//                  pressed() and released() once, on the first step after it (a click and player 2's press too)
//   the mouse      a second button pressed or let go while one is held (Chromium sends a pointermove, not a down or
//                  up), by real mouse input: right held to aim, a left click fires; either let go first, the other holds
//   flow fields    a FlowField follows map.block() and map.set() at its next update; a cell blocked or freed has no wall drawn
//                  anew, a wall put or opened, and map.version++, have
//   heights        E.HEIGHTS, map.ray/sight/standable/ledge/landing/drop/arcClear, E.inArc's dz, E.targets
//                  and FlowField over heights, on small maps (a roof edge, a kerb, a gap, a planter, a guard above)
//   the pointer    its gestures (a finger's drag and a middle button's a pan, a left drag none, a
//                  zoom's point); a tap on a dialog's choice picks it (these lived in the strategy, physics and story
//                  modules' tests until those modules went, D274)
//   the matrix     what 96 builders patched into the engine (cc-matrix, v0.85.2; git show 9392d09f:docs/HANDOFF-MATRIX.md): the font draws
//                  every symbol input.label() returns and the accented letters, from a table of digit
//                  rows, every glyph of both fonts as at v0.86.0; a rig moved with vx alone keeps finite
//                  joints; a standard setting's default from the game (glyphs: playstation), reaching a player who joins;
//                  E.Dialog's voice per letter, say's voice, its width; audio.bus headless; a script's tap and hold are no
//                  device, a tap leaves a hold held, feed('move') is a mouse move, a script's pad codes stay held with no
//                  pad; a kept timer outlives a scene; the floor bakes keep the latest used. Its input (Part 1): the
//                  host's Create + Options (scripted, and on a stubbed gamepad: no join), a live pause, a layout change
//                  that keeps the keys held, DEFAULT's halves and a preset's own, the attract mode woken by player 2.
//                  Its headless tests (Part 2): a menu clicked with no draw, draw: true's stand-in and its errors, a
//                  timer before the first scene, a boot step's go, the visit's store, a scene's fields of the wrong
//                  type, timeScale across a scene change
//   the cape       E.Humanoid's cloth: a walk's start lifts it no higher than 40 degrees and a run's no
//                  higher than 80, though a run still trails it; half a turn on the spot leaves it out at his side no
//                  longer than a twentieth of a second (it would show edge-on, a stick at his hip)
//   the traps      what the card once had to warn of: boot: false starts a game whose go() changes the scene, settings.reset
//                  takes a setting's name too, a floor's color with its glow ([r, g, b, glow]) paints, not clear; a page's
//                  bare <canvas> fills the window
//   advice         a mistake that would pass in silence gets a word in the console, once: an option misspelled or none, a
//                  value no list has, a wrong intent, scene key or drawing option; and a game's own fields on a body, a
//                  scene or a state get none (section 1c)
//   for a test     place() puts each body somewhere with nothing left of what it did; hold('move', [x, y]) is the stick, and
//                  view.groundDirToScreen the push that walks a hero east in any ground view; a wall type with no colors has
//                  its materials' own
//   audio          audio.duck(on) is public
//   third person   E.sees, E.hears, maps built in code (fill, setFloor) and r.marker's edge arrow; E.Mover climbs, vaults,
//                  leaps a gap, hops down, rolls, takes fall damage and jumps once a press,
//                  E.ACTIONS and E.Action (your own, paired, invulnerable, cancellable), E.Suspicion, FlowField jump links
//                  and next(), and in Chromium footprint sorting, the decorate hook and r.sightCone cut by a wall
//   shell          E.Shell: its HUD shows the state it is given, its pause screen follows game.paused (with the standard
//                  menu's Settings, Controls and Full screen), the game's input moves the focus and is held back while a
//                  screen is open, a button's act reaches the game, settings apply, toasts time out, dispose() takes it
//                  away; headless it keeps its screens' names (the standard features in depth: tools/standard-test.mjs)
//   dialogs        E.Dialog's markup: the letters alone are wrapped and typed, a run's speed and a pause
//                  take their time, a value comes from say's vars over the box's, braces that aren't markup stay, confirm
//                  finishes the page past its pauses; a map of more than 128 x 128 cells bakes its floor in chunks
//   modules        every module's manual (engine/modules/): its fenced examples run
//   52in1 sessions the hub module (E.Hub) over 52in1's own client (vendor/hub/session.js, run first in a
//                  context of its own as a page pastes it) and a hub scripted on a virtual clock: inert with no client or
//                  an inactive one, rng bit for bit the client's, the hello from the head (as round.js modesOf deals
//                  it), ready once and only after the welcome, the clock and phases, the input lock (before play, after
//                  a result, after the end, with the loop left running too), progress once a second at 30, 60 and 144
//                  Hz (0 with no score()), result and finish guarded, time-up answered in the same task, the end, 30
//                  frames a second at 24 to 144 Hz and through a stall (a lower rate raised), sizes and one-offs (a
//                  ghost's riding within 16 KB), Track, events kept in order, the card's keys, leaves, a newer hub's
//                  events, a local round; any [AIHub] line the client prints fails
//                  (52in1's hub-check fails on one)
//   paths          every path the cards name (API.md, AI_GUIDE.md, the asset and clip cards) is in the repository
//   the recipe     the card's test.mjs, saved beside its first example and the engine as it tells an agent to, plays the game
//   the asset card docs/ASSETS.md's examples: the shapes draw, the solid is placed, the sprite made, the surfaces take their
//                  materials, every worked entry draws, and the registries keep what a game adds (the suite in depth:
//                  tools/assets-test.mjs)
// Usage: node tools/contract-test.mjs [--node]   (exit code 1 on a failure; --node runs only the part without a browser). What runs without a screen runs in Node; the game loop
// runs in headless Chromium on a virtual clock (CHROMIUM_PATH picks a browser).
import { chromium } from './browser.mjs';
import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CORE, load, engineSource, modules, examplesOf } from './engine-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
let passed = 0;
const check = (name, ok, detail = '') => { if (ok) passed++; else { failures.push(name + (detail ? ': ' + detail : '')); console.log('  FAIL ' + name + (detail ? ': ' + detail : '')); } };

// the fenced examples of the cards and the index (```js name ... ```), and of each module's manual (x.module)
const FENCED = file => examplesOf(readFileSync(join(root, file), 'utf8')).map(x => Object.assign(x, { file }));
const EXAMPLES = [...FENCED('API.md'), ...FENCED('API-INDEX.md'), ...[...modules().values()].flatMap(m => examplesOf(m.manual).map(x => Object.assign(x, { file: m.file, module: true })))];

// ---- in Node: what needs no screen
{
  const E = load();
  console.log('\nin Node');
  // The public surface used by my-3dworlds. Its renderer borrows the live joints for one frame.
  {
    const holds = (name, ok) => check('my-3dworlds needs ' + name, ok);
    const warns = [], W = load({ console: { ...console, warn: s => warns.push(s) } }), names = ['radius'];
    W.advise('shape', { radius: 1 }, names, { whole: true });
    for (let i = 0; i < 2; i++) W.advise('shape', { raduis: 1 }, names, { whole: true });
    holds('E.advise to report a misspelled option once', warns.length === 1 && /raduis/.test(warns[0]) && /radius/.test(warns[0]));
    const rig = new E.Humanoid({ hair: 'long' });
    rig.update(1 / 60, { x: 40, y: 40, facing: 0 });
    const hair = rig.hairPts, x = hair[0].x;
    hair[0].x = x + 1;
    holds('the live hair points, not a copy', hair === rig.hairPts && rig.hairPts[0].x === x + 1);
    hair[0].x = x;
    rig.eyeTurn = .3;
    const a = rig.worldOffset([1, 0, 0]); rig.eyeTurn = 0;
    const b = rig.worldOffset([1, 0, 0]);
    holds('a writable eyeTurn that turns the body and resets', rig.eyeTurn === 0 && Math.hypot(a[0] - b[0], a[1] - b[1]) > .2);
    const game = new E.Game({ headless: true, draw: true, bg: null }), card = new E.View('card', 'Card', 0, 25);
    let drawn = false;
    game.start({ update() {}, draw(r) { rig.draw(r.ctx, 40, 40, card); drawn = true; } }); game.advance(.05);
    holds('a transparent canvas and a custom card view for rig.draw', game.screen.clear && card.id === 'card' && drawn && !game.errors.length);
    const mesh = E.shapeMesh('barrel');
    holds('shape triangles, normals and UVs', mesh.groups.length > 0 && mesh.bounds.length === 6 && mesh.groups.every(g =>
      g.pos.length > 0 && g.pos.length % 9 === 0 && g.nrm.length === g.pos.length && g.uv.length * 3 === g.pos.length * 2));
    const tile = E.materialTile('oak', { size: 8, px: 2 });
    holds('a tile of material pixels', tile.w === 16 && tile.h === 16 && tile.rgba.length === 1024 && tile.rgba[3] === 255);
    const sb = { console }; sb.window = sb;
    vm.runInNewContext(engineSource([]), sb);
    const stage = sb.GPUShaderStage;
    holds('GPUShaderStage before loading three.js on a WebGL-only page', stage && stage.VERTEX === 1 && stage.FRAGMENT === 2 && stage.COMPUTE === 4);
    game.dispose();
  }
  // flow fields follow the map: a corridor along the top, a way round along the bottom
  const map = new E.TileMap({ rows: ['#########', '#.......#', '#.#####.#', '#.......#', '#########'], legend: { '#': 1 }, types: { 1: { h: 24 } } });
  const flow = new E.FlowField(map), T = map.T, d = (cx, cy) => flow.d[cy * map.w + cx];
  const at = () => { flow.update(1.5 * T, 1.5 * T); return d(7, 1); };
  check('flow field, open corridor', at() === 6, 'distance ' + d(7, 1));
  const v0 = map.version; map.block(4, 1);
  check('block() bumps map.version', map.version === v0 + 1);
  map.block(4, 1); check('block() with the same value leaves map.version', map.version === v0 + 1);
  check('flow field follows block()', at() === 10, 'distance ' + d(7, 1) + ', want 10 (round the bottom)');
  map.block(4, 1, false); check('flow field follows unblocking', at() === 6, 'distance ' + d(7, 1));
  map.set(4, 1, 1); check('flow field follows set() closing a door', at() === 10, 'distance ' + d(7, 1));
  map.set(4, 1, 0); check('flow field follows set() opening a door', at() === 6, 'distance ' + d(7, 1));
  heights(E);
  examples(E);
  lifecycle(E);
  seesAndMaps(E);
  traps(E);
  advice(); forTests(E);
  thirdPerson(E);
  motion(E);
  traversal(E);
  arcades(E);
  dialogs(E);
  pointer(E);
  shellHeadless(E);
  matrixFixes(E);
  matrixInput(E);
  matrixHeadless(E);
  hitStops(E);
  matrixInput2(E);
  matrixRig(E);
  capeCloth(E);
}

// what used to be a trap an agent had to be told of
function traps(E) {
  const g = new E.Game({ headless: true }); let steps = 0;
  g.start({ boot: false, scene: 'a', scenes: { a: { update() {} }, b: { update() { steps++; } } } }); g.advance(.1); g.go('b', null, { fade: 0 }); g.advance(.5);
  check('start({ boot: false }) is no boot: go() changes the scene', g.sceneName === 'b' && steps > 50, g.sceneName + ' ' + steps);
  const was = g.settings.volume; g.settings.set('volume', .2); g.settings.set('music', .3); g.settings.reset('volume');
  check('settings.reset(\'volume\') is that one, reset(\'Sound\') the group', g.settings.volume === was && g.settings.music === .3 && (g.settings.reset('Sound'), g.settings.music !== .3), g.settings.volume + ' ' + g.settings.music);
  E.lang.load({ lines: { 'hud.lives': { one: '{count} life', other: '{count} lives' } } }); const plain = E.t('hud.lives', { count: 2 }); E.lang.load({ lines: { language: 'en', lines: { 'hud.lives': 'Lives: {count}' } } });
  check('E.lang.load takes a map of lines, or the page\'s whole block', plain === '2 lives' && E.t('hud.lives', { count: 2 }) === 'Lives: 2', plain); E.lang.load({ lines: {} });
  const got = [], ctx = { set fillStyle(v) { got.push(v); }, get fillStyle() { return ''; }, fillRect() {}, globalAlpha: 1 };
  E.px.rect(ctx, 0, 0, 2, 2, [90, 80, 70, .2]); check('a floor\'s color with its glow paints as the color', got[0] === '#5a5046', got.join());
}

// what a test of a game needs: a body put at a check's start, the stick pushed a way over the ground
function forTests(E) {
  const rows = ['############', '#..........#', '#..BB......#', '#..BB......#', '#..........#', '############'], map = new E.TileMap({ rows, legend: { '#': 1, B: 2 }, types: { 1: { h: 90, face: 'brick', roof: 'grass' }, 2: { h: 60 } } });
  const m = new E.Mover({ x: 24, y: 24, climbAny: true, climbMax: 30, acrobatics: true, grab: true, swim: true }), pot = new E.Body({ x: 30, y: 24, r: 4, h: 8 });
  const quiet = b => b.vx === 0 && b.vy === 0 && b.vz === 0 && b.onGround && !b.wall && !b.trick && !b.action && !b.holding && !b.downed && !(b.stun > 0) && !(b.mercy > 0);
  const doing = [() => m.knock(0, { down: true }), () => m.play('roll', { dir: 0, dist: 30 }), () => { m.take(pot, 40); for (let i = 0; i < 50; i++) m.update(1 / 60, map, {}); }, () => { m.update(1 / 60, map, { jumpPressed: true }); m.update(1 / 60, map, {}); m.dive(0); }, () => { m.place(42, 40, 0); for (let i = 0; i < 40; i++) m.update(1 / 60, map, { move: [1, 0], jumpPressed: i === 2 }); }];
  const left = doing.map((d, i) => { m.place(24, 24, 0); pot.place(30, 24); d(); m.place(64, 40, 60); const ok = quiet(m) && m.z === 60; m.update(1 / 60, map, {}); return ok && m.z === 60 && !m.fell && m.onGround ? null : i; }).filter(x => x !== null);
  check('Mover.place puts it on a roof, whatever it was doing', !left.length, 'after ' + left.join());
  const L = new E.PlatformMap({ rows: ['      ', '      ', '      ', '######'], legend: { '#': 1 }, types: { 1: {} } }), p = new E.Platformer({ x: 20, z: 16, acrobatics: true });
  p.swingFrom(30, 60); p.update(1 / 60, L, {}); p.knock(1, { down: true }); p.place(60, 16); p.update(1 / 60, L, {});
  check('Platformer.place, the same', Math.abs(p.x - 60) < .01 && p.z === 16 && p.onGround && !p.swinging && !p.downed && p.vx === 0, JSON.stringify([p.x, p.z, p.onGround, !!p.swinging, p.downed, p.vx]));
  {
    const g = new E.Game({ headless: true, input: { ...E.Input.DEFAULT, move: ['KeyB'] } }), I = g.input, seen = []; g.start({ update() { seen.push(+I.down('move')); }, draw() {} }); seen.length = 0;
    I.hold('move'); g.advance(2 / 120); I.hold('move', false); g.advance(1 / 120); I.hold('move', [1, 0]); g.advance(1 / 120); const way = I.move(); I.hold('move', false); g.advance(1 / 120);
    check("hold('move') in a game with an action of that name holds it, as any other; hold('move', [x, y]) is the stick there too", seen.join('') === '11000' && way[0] === 1 && I.move()[0] === 0, JSON.stringify([seen, way]));
    const FROZEN = Object.freeze({ h: 90, face: 'brick' }), GATE = { h: 60 }, fm = new E.TileMap({ rows: ['#B'], legend: { '#': 1, B: 2 }, types: Object.freeze({ 1: FROZEN, 2: GATE }) }); GATE.h = 20;
    check("TileMap takes a wall type the game froze, in its material's color; a type the game changes later changes in the map", !!fm.types[1].side && fm.types[1].side !== fm.types[2].side && !FROZEN.side && fm.height(1, 0) === 20, JSON.stringify(fm.types));
  }
  const open = new E.TileMap({ w: 30, h: 30, types: {} }), off = [];
  for (const view of ['iso', 'topdown', 'side']) for (const [dx, dy] of [[1, 0], [0, 1], [-.6, .8]]) {
    const g = new E.Game({ headless: true, view, input: 'THIRDPERSON' }), h = new E.Mover({ x: 240, y: 240 }); g.start({ update(dt) { h.update(dt, open, g.input); }, draw() {} });
    g.input.hold('move', g.view.groundDirToScreen(dx, dy)); g.advance(1); const a = Math.atan2(h.y - 240, h.x - 240), far = Math.hypot(h.x - 240, h.y - 240); g.input.hold('move', false); g.advance(.5); const x = h.x; g.advance(.2);
    if (Math.abs(E.angDiff(a, Math.atan2(dy, dx))) > .01 || far < 40 || h.x !== x) off.push([view, dx, dy, a.toFixed(2), far | 0].join(' '));
  }
  check('hold(\'move\', view.groundDirToScreen(dx, dy)) walks that way over the ground in every ground view, and lets go', !off.length, off.join('; '));
  check('a wall type with no colors has its materials\' own, or the plain wall\'s', map.types[1].side === E.MATERIALS.brick.color && map.types[1].top === E.MATERIALS.grass.color && /^#/.test(map.types[2].side) && /^#/.test(map.types[2].top), JSON.stringify(map.types));
}

// a word for what would pass in silence (section 1c): each mistake on an engine of its own, as each is said once
function advice() {
  const heard = fn => { const said = [], E = load({ console: { log() {}, warn: (...a) => said.push(a.join(' ')), error: (...a) => said.push(a.join(' ')) } }); try { fn(E); } catch (e) { said.push('threw ' + e.message); } return said; };
  const drawn = (E, draw) => { const g = new E.Game({ headless: true, draw: true }); g.start({ update() {}, draw }); g.advance(.05, { draw: true }); return g; };
  const map = (E, t) => new E.TileMap({ rows: ['###', '#.#', '###'], legend: { '#': 1 }, types: { 1: t } });
  const WRONG = [
    ['a mover\'s option', E => new E.Mover({ climAny: true }), 'did you mean climbAny'], ['one a later section reads', E => new E.Mover({ hilSlide: true }), 'did you mean hillSlide'],
    ['a call given as an option', E => new E.Mover({ knock: true }), 'a call and no option'], ['a platformer\'s, by another engine\'s name', E => new E.Platformer({ doubleJump: true }), 'did you mean airJumps'], ['a body\'s', E => new E.Body({ radius: 5 }), 'did you mean r?'],
    ['a game\'s', E => new E.Game({ rez: 'ps1' }), 'did you mean res'], ['a menu\'s', E => new E.Menu(new E.Game(), ['A'], { onSelect() {} }), 'did you mean onPick'], ['a path\'s, and what it has', E => new E.Path([[0, 0], [9, 9]], { loop: true }), 'It has: closed, smooth'],
    ['a figure\'s', E => new E.Humanoid({ outfitt: 'robe' }), 'did you mean outfit'], ['an outfit', E => new E.Humanoid({ outfit: 'dress' }), 'shirt, tunic, robe, coat'], ['hair', E => new E.Humanoid({ hair: 'ponytale' }), 'did you mean ponytail'],
    ['a hat', E => new E.Humanoid({ hat: 'wizard' }), 'is none'], ['a color\'s name', E => new E.Humanoid({ colors: { shirt: '#f00' } }), 'did you mean cloth'], ['a pose', E => new E.Humanoid({}).update(.01, { pose: 'dance' }), 'is none'],
    ['a wall type\'s', E => map(E, { height: 30 }), 'did you mean h?'], ['a roof', E => map(E, { h: 9, roof: 'tile' }), 'did you mean tiles'], ['a tile\'s kind', E => new E.PlatformMap({ rows: ['#'], legend: { '#': 1 }, types: { 1: { kind: 'one-way' } } }), 'did you mean oneway'],
    ['an AI\'s intent', E => new E.Mover({ x: 20, y: 20 }).update(.01, null, { moove: [1, 0] }), 'did you mean move'], ['a scene\'s key', E => new E.Game().start({ scene: 'a', scenes: { a: { pauseable: true, update() {}, draw() {} } } }), 'did you mean pausable'],
    ['an input preset', E => new E.Game().input.use('THIRD'), 'THIRDPERSON'], ['a sound, with no sound to play it', E => new E.Game().audio.sfx('laserr'), 'unknown sound'], ['a drawing option', E => drawn(E, r => r.actor(0, 0, 0, () => {}, { outlines: true })), 'did you mean outline'],
    ...['#ffzzzz', 'banana', '#1234567', 0xff00ff].map(c => ['a color (' + c + '): magenta,', E => { if (E.hex(c).join() !== '255,0,255') throw new Error('drawn ' + E.hex(c)); }, 'is no color the engine reads']),
    ['a prop\'s size', E => drawn(E, r => r.prop('crate', 0, 0, 0, { scale: 2 })), 'did you mean size'], ['a drawing call without its canvas', E => drawn(E, r => r.overlay(() => E.px.rect(4, 4, 9, 9, '#fff'))), 'without its canvas']];
  for (const [what, fn, want] of WRONG) { const said = heard(fn); check(`advice for ${what} that is none`, said.length === 1 && said[0].includes(want), JSON.stringify(said)); }
  const own = heard(E => {
    for (const C of [E.Body, E.Mover, E.Platformer]) new C({ x: 1, y: 1, hp: 3, kind: 'slime', speed: 40, name: 'Pip', ai: {}, home: [0, 0], state: 'idle', timer: 1, dead: false, rig: null, hurtT: 0, lastTime: 0, target: null });
    new E.Game().start({ scene: 'a', scenes: { a: { pausable: true, level: 1, foes: [], timer: 0, spawn() {}, state: 'x', update() {}, draw() {} } } });
    const rig = new E.Humanoid({ size: 1.2, outfit: 'coat', hair: { style: 'long', len: 5 }, hat: { style: 'cap', color: '#f00' }, cape: { len: 6 }, seed: 4, colors: { cloth: '#fff', iris: '#00f', glove: '#222' } }), m = new E.Mover({ x: 20, y: 20, lively: true, acrobatics: true, analog: true });
    for (let i = 0; i < 30; i++) { m.update(1 / 60, null, { move: [1, 0], sprint: true, jumpPressed: i === 9, jump: i > 8 }); rig.update(1 / 60, m.rigState({ pose: 'cheer', mood: 3 })); }
    map(E, { h: 30, face: 'stone', roof: 'tiles', windows: true, side: '#554', top: '#776', cut: true, slope: 'e' }); drawn(E, r => r.prop('torch', 0, 0, 0, { light: true, color2: '#fff', size: 1.2 }));
  });
  check('a game\'s own fields, and everything that is right, get no advice', !own.length, own.join(' | '));
}

// the matrix run's input (HANDOFF-MATRIX, Part 1): the host's Create + Options, a world that steps under the
// menu, a layout change that keeps the keys held, a half keyboard's own layout, the attract mode woken by any player
function matrixInput(E) {
  const scene = (o = {}) => Object.assign({ pausable: true, update() {} }, o);
  // Create + Options is the host's (the AI Hub opens its bar on it): Options while Create is held is no press
  const hg = new E.Game({ headless: true }), HI = hg.input; hg.start({ scenes: { play: scene() }, scene: 'play' }); hg.advance(.05);
  HI.press('Pad8'); HI.press('Pad9'); hg.advance(.05);
  const chord = { paused: hg.paused, start: HI.down('start') || HI.down('pause') };
  HI.release('Pad8'); hg.advance(.05); const after = hg.paused;   // (Create let go first, Options still held: still nothing)
  HI.release('Pad9'); hg.advance(.05); HI.press('Pad9'); hg.advance(.05); const alone = hg.paused; HI.release('Pad9');
  check('Options while Create is held (the host\'s chord) is no pause and no Start; alone it pauses', !chord.paused && !chord.start && !after && alone, JSON.stringify({ chord, after, alone }));
  {   // a pad no player holds: Create + Options joins no one
    const btn = () => ({ pressed: false, value: 0 }), pad = i => ({ index: i, id: 'pad ' + i, connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }), pads = [pad(0), pad(1)];
    const EP = load({ globals: { navigator: { getGamepads: () => pads } } }), jg = new EP.Game({ headless: true });
    jg.start({ scenes: { play: scene() }, scene: 'play' }); jg.allowJoin({ max: 2 }); pads[0].buttons[0].pressed = true; jg.advance(.05); pads[0].buttons[0].pressed = false; jg.advance(.05);
    pads[1].buttons[8].pressed = pads[1].buttons[9].pressed = true; jg.advance(.05); const n1 = jg.players.length;
    pads[1].buttons[8].pressed = false; jg.advance(.05); const n2 = jg.players.length;
    pads[1].buttons[9].pressed = false; jg.advance(.05); pads[1].buttons[9].pressed = true; jg.advance(.05);
    check('Create + Options on a free pad joins no one; Options alone joins', n1 === 1 && n2 === 1 && jg.players.length === 2 && !jg.paused, [n1, n2, jg.players.length, jg.paused].join());
  }
  // a shared world under the menu: game.live, or menu(name, { pause: false }), opens the menus over a world that steps on
  let ups = 0; const lg = new E.Game({ headless: true, live: true }); lg.start({ scenes: { play: scene({ update() { ups++; } }) }, scene: 'play' }); lg.advance(.05);
  lg.input.tap('pause'); lg.advance(.05); const u0 = ups; lg.advance(.1);
  check('new E.Game({ live: true }): a pause opens over a world that keeps stepping (game.paused says so)', lg.paused && ups >= u0 + 11, `paused ${lg.paused}, ${ups - u0} steps`);
  let mu = 0; const mg = new E.Game({ headless: true }); mg.start({ scenes: { play: scene({ update() { mu++; } }) }, scene: 'play' }); mg.advance(.05);
  mg.menu(null, { pause: false }); const m0 = mu; mg.advance(.1); const live = [mg.paused, mu - m0];
  mg.resume(); mg.menu(); const m1 = mu; mg.advance(.1);
  check('game.menu(name, { pause: false }) opens over a running world; a plain menu() still stops it', live[0] && live[1] >= 11 && mg.paused && mu === m1, JSON.stringify({ live, plain: mu - m1 }));
  // input.use() keeps the keys held: down in the new layout with no second press, and a press not yet seen counts there
  let edges = 0; const ug = new E.Game({ headless: true }), UI = ug.input; ug.start({ update() { if (UI.pressed('right')) edges++; }, draw() {} }); ug.advance(.05);
  UI.press('KeyD'); ug.advance(.05); UI.use('PLATFORMER'); ug.advance(.05);
  const across = [UI.down('right'), edges]; UI.press('Space'); UI.use('DEFAULT'); UI.use('PLATFORMER'); ug.advance(1 / 120);
  check('input.use() keeps a held key held (down, not pressed again) and a press not yet seen', across[0] && across[1] === 1 && UI.pressed('jump'), JSON.stringify({ across, jump: UI.pressed('jump') }));
  UI.release('KeyD'); UI.release('Space');
  // a half keyboard: DEFAULT's halves as documented, and a preset's own (preset.halves) for actions a menu reads too
  const keys = h => Object.entries(h).map(([a, c]) => a + ':' + c.filter(x => !/^Pad/.test(x)).join('/')).join(' ');
  const L = keys(E.Input.halfKeys('DEFAULT', 'left')), R = keys(E.Input.halfKeys('DEFAULT', 'right'));
  check('DEFAULT\'s halves are as documented (WASD with F G H R; the arrows with . / , L)', L === 'up:KeyW down:KeyS left:KeyA right:KeyD attack:KeyF dash:KeyG skill:KeyH jump:KeyR start:Digit1 pause:Escape/Digit1 confirm:KeyF cancel:KeyG'
    && R === 'up:ArrowUp down:ArrowDown left:ArrowLeft right:ArrowRight attack:Period/Numpad1 dash:Slash/Numpad2 skill:Comma/Numpad3 jump:KeyL/Numpad4 start:Digit2/Enter/NumpadEnter pause:Digit2/Backspace confirm:Period/Enter/NumpadEnter cancel:Slash/Backspace', L + ' | ' + R);
  const M = { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], alt: ['KeyQ', 'Pad2'], info: ['KeyE', 'Pad3'], start: ['Enter'], pause: ['Escape'], confirm: ['Enter', 'Pad0'], cancel: ['Escape', 'Pad1'],
    halves: { left: { alt: ['KeyR'], info: ['KeyT'] }, right: { alt: ['KeyL'], info: ['Semicolon'] } } };
  let threw = '', hl = {}, hr = {}; try { new E.Game({ headless: true }).input.use(M); hl = E.Input.halfKeys(M, 'left'); hr = E.Input.halfKeys(M, 'right'); } catch (e) { threw = e.message; }
  check('a preset\'s halves give its actions their keys on each half (its pads kept), and use() takes such a preset', !threw && String(hl.alt) === 'KeyR,Pad2' && String(hl.info) === 'KeyT,Pad3' && String(hl.confirm) === 'KeyF,Pad0' && String(hr.alt) === 'KeyL,Pad2' && !('halves' in hl), threw || keys(hl) + ' | ' + keys(hr));
  // the arcade's attract mode wakes on any player's input
  const ag = new E.Game({ headless: true }); ag.start({ update() {}, draw() {} }); ag.advance(.05);
  const cab = new E.Arcade(ag, { id: 'ct-attract', idle: .5, demo: 9 }), p2 = ag.addPlayer({ pad: 1 });
  for (let i = 0; i < 60; i++) { ag.advance(1 / 60); cab.attract(1 / 60); }
  const was = cab.phase; p2.tap('start'); ag.advance(1 / 120);
  check('the arcade\'s attract mode wakes on any player\'s input (player 2\'s Start)', was === 'demo' && cab.attract(1 / 60) === 'title', was + ' -> ' + cab.phase);
}

// the matrix run's headless tests (HANDOFF-MATRIX, Part 2): a menu's rows without a draw, draw run headless on a
// stand-in renderer, timers and a go() before the first scene, a store for the visit, a scene's fields of the wrong type
function matrixHeadless(E) {
  {
    // E.Menu's rows come from update (a scripted click picks an entry with no draw); menu.rowAt(i) is where entry i is
    let picked = -1; const mg = new E.Game({ headless: true }), MI = mg.input, menu = new E.Menu(mg, ['ONE', 'TWO', 'THREE'], { onPick: i => { picked = i; } });
    mg.start({ update() { menu.update(); }, draw(r) { menu.draw(r); } }); mg.advance(.05);
    const box = menu.rowAt(2);
    if (box) { MI.feed('down', box[0] + box[2] / 2, box[1] + box[3] / 2); MI.feed('up', box[0] + box[2] / 2, box[1] + box[3] / 2); mg.advance(1 / 120); mg.advance(1 / 120); }
    check('E.Menu\'s rows come from update: a scripted click on its third entry picks it, with no draw', picked === 2, 'box ' + JSON.stringify(box) + ', picked ' + picked);
    // E.Menu at a scale (for a TV) with rows: the list scrolls under its cursor; a click on a shown entry picks it (HANDOFF-MATRIX 6.1)
    let got = -1; const sg = new E.Game({ headless: true }), SI = sg.input, items = Array.from({ length: 12 }, (_, k) => 'ENTRY ' + k), big = new E.Menu(sg, items, { scale: 2, rows: 4, onPick: i => { got = i; } });
    sg.start({ update() { big.update(); }, draw(r) { big.draw(r); } }); sg.advance(.05);
    const h1 = big.rowAt(1) ? big.rowAt(1)[3] : 0; for (let k = 0; k < 6; k++) { SI.tap('down'); sg.advance(1 / 60); }
    const shown = [0, 6, 3].map(i => !!big.rowAt(i)), b6 = big.rowAt(6) || [0, 0, 0, 0];
    SI.feed('down', b6[0] + 4, b6[1] + b6[3] / 2); SI.feed('up', b6[0] + 4, b6[1] + b6[3] / 2); sg.advance(1 / 120); sg.advance(1 / 120);
    check('E.Menu({ scale: 2, rows: 4 }): rows twice as tall, the list scrolled to its cursor, a click on a shown entry picks it', h1 === 2 * (E.font.lineHeight() + 2) && big.i === 6 && shown.join() === 'false,true,true' && got === 6, JSON.stringify({ h1, i: big.i, shown, got }));
    // new E.Game({ headless: true, draw: true }): draw runs on a stand-in renderer each advance, its error in game.errors
    let draws = 0; const dg = new E.Game({ headless: true, draw: true }), rig = new E.Humanoid({});
    dg.start({ update(dt) { rig.update(dt, { x: 40, y: 40, vx: 30, vy: 0 }); }, draw(r) { draws++; E.px.rect(r.ctx, 0, 0, 4, 4, '#ffffff'); r.actor(40, 40, 0, (g, ox, oy) => rig.draw(g, ox, oy, r.view)); E.font.text(r.ctx, 'HI', 2, 2); if (draws === 3) throw new Error('drawn wrong'); } });
    dg.advance(.05); dg.advance(.05); dg.advance(.05); dg.advance(.05);
    check('new E.Game({ headless: true, draw: true }) draws each advance on a stand-in renderer, a draw error in game.errors', draws === 4 && !!dg.r && dg.errors.some(e => e.where === 'draw' && /drawn wrong/.test(e.message)), `draws ${draws}, errors ${JSON.stringify(dg.errors.map(e => e.where + ': ' + e.message))}`);
  }
  { // on a block's top two at one place go by their bias, as on the floor: an afterimage (r.actor's ghost, a little behind) never over the body it is left by
    let order = []; const bg = new E.Game({ headless: true, draw: true, view: 'iso' }), bm = new E.TileMap({ rows: ['.....', '.....', '..#..', '.....', '.....'], legend: { '#': 1 }, types: { 1: { h: 12 } } });
    bg.start({ update() {}, draw(r) { bm.drawFloor(r); bm.queueWalls(r); order = []; r.queue(34, 34, 12, () => order.push('body')); r.queue(34, 34, 12, () => order.push('left behind'), { bias: -.05 }); r.queue(8, 40, 0, () => order.push('floor')); r.queue(8, 40, 0, () => order.push('behind on it'), { bias: -.05 }); } });
    bg.advance(.02, { draw: true }); check('what is queued a little behind (bias) at one place sorts behind on the far half of a wall block\'s top as on the floor', order.indexOf('left behind') >= 0 && order.indexOf('left behind') < order.indexOf('body') && order.indexOf('behind on it') < order.indexOf('floor') && !bg.errors.length, JSON.stringify(order));
  }
  // timers made before the first scene live into it
  const tg = new E.Game({ headless: true }), fired = []; tg.after(.1, () => fired.push('before'));
  tg.start({ scenes: { a: { update() {} } }, scene: 'a' }); tg.advance(.2);
  check('a timer made before the first scene fires in it', fired.includes('before'), JSON.stringify(fired));
  // game.go during the boot: that scene, when the boot ends (not the first)
  const warned = [], EW = load({ console: { log() {}, info() {}, error() {}, warn: m => warned.push(String(m)) } });
  const bg = new EW.Game({ headless: true });
  bg.start({ scenes: { title: { update() {} }, battle: { update() {} } }, scene: 'title', boot: { steps: [['Reading the link', g => g.go('battle', { from: 'link' })]] } }); bg.advance(.05);
  check('game.go in a boot step enters that scene when the boot ends', bg.sceneName === 'battle' && !warned.some(w => /needs game.start/.test(w)), bg.sceneName + ' ' + warned.join(' | '));
  {
  // a scene gone to through a fade has run a step before it is drawn (it would show through the old one's camera), and shows as soon as it is there
  const order = [], fg = new E.Game({ headless: true, draw: true }), step1 = k => ({ enter() { order.push(k + ' enter'); }, update() { if (order[order.length - 1] !== k + ' step') order.push(k + ' step'); }, draw() { if (order[order.length - 1] !== k + ' draw') order.push(k + ' draw'); } });
  fg.start({ scenes: { a: step1('a'), b: step1('b') }, scene: 'a' }); fg.advance(1 / 60); for (const odd of [0, 1]) { order.length = 0; fg.go(odd ? 'a' : 'b', null, { fade: .1 + odd / 120 }); for (let i = 0; i < 20; i++) fg.advance(1 / 60);
    const k = odd ? 'a' : 'b', at = order.indexOf(k + ' enter'); check(`a scene gone to through a fade steps before it draws (the ${odd ? 'other' : 'one'} step of a frame)`, at >= 0 && order[at + 1] === k + ' step' && order[at + 2] === k + ' draw', JSON.stringify(order)); }
  // numbers in English, which the engine writes itself where they are plain, are the browser's own
  const odds = [0, -0, 7, -12, 999, 1000, -1234, 1234567, .5, -.25, .005, .125, 1.005, 2.5, 12.75, 1 / 3, 1e15, 1e21, NaN, Infinity], how = [undefined, { useGrouping: false }, { style: 'percent' }, { style: 'percent', maximumFractionDigits: 1 }, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }, { minimumFractionDigits: 2 }, { maximumFractionDigits: 0 }, { minimumIntegerDigits: 2, useGrouping: false }, { signDisplay: 'always' }, { style: 'unit', unit: 'second', unitDisplay: 'narrow' }];
  E.lang.load({ lines: {} }); const other = how.flatMap(o => odds.filter(n => E.lang.num(n, o) !== new Intl.NumberFormat('en', o).format(n)).map(n => n + ' ' + JSON.stringify(o) + ': ' + E.lang.num(n, o)));
  check('E.lang.num writes English as Intl.NumberFormat does', !other.length, other.slice(0, 4).join(' | '));
  }
  // E.store with no storage (Node, a sandboxed frame): a memory store for the visit; E.store.clear() forgets it
  E.store.set('ct-visit', { n: 3 }); const kept = E.store.get('ct-visit', null); E.store.clear();
  check('E.store with no storage keeps a value for the visit; clear() forgets it', kept && kept.n === 3 && E.store.get('ct-visit', 'gone') === 'gone', JSON.stringify(kept));
  // a scene's fields the engine reads, of the wrong type, warn by name (a method named camera() is no camera)
  const sg = new EW.Game({ headless: true }); warned.length = 0;
  sg.start({ scenes: { a: { update() {}, camera() { return 1; }, views: 'side', touch: 'jump' } }, scene: 'a' }); sg.advance(.05);
  check('a scene field of the wrong type warns, naming it (camera a function, views and touch not lists)', ['camera', 'views', 'touch'].every(k => warned.some(w => w.includes('"a"') && w.includes('its ' + k))), warned.join(' | ').slice(0, 300));
  // slow motion: game.timeScale outlives a scene change (a game's speed, as Emberdeep's), hitstop doesn't
  const sl = new E.Game({ headless: true }); sl.start({ scenes: { a: { update() {} }, b: { update() {} } }, scene: 'a' }); sl.advance(.05);
  sl.timeScale = .5; sl.hitstop = 1; sl.go('b', null, { fade: 0 }); sl.advance(1 / 120);
  check('game.timeScale outlives a scene change, hitstop ends with it', sl.sceneName === 'b' && sl.timeScale === .5 && sl.hitstop === 0, [sl.sceneName, sl.timeScale, sl.hitstop].join());
  // a scene's propSize ends with it, whether the page had set one of its own or none
  const size0 = E.style.propSize, sizes = [undefined, 1.4].map(own => { E.style.propSize = own; const pg = new E.Game({ headless: true }), at = () => { pg.advance(.05); return E.style.propSize; };
    pg.start({ scenes: { a: { update() {}, propSize: 1.3 }, b: { update() {} } }, scene: 'a' }); return [at(), pg.go('b', null, { fade: 0 }) || at(), pg.go('a', null, { fade: 0 }) || at(), pg.go('b', null, { fade: 0 }) || at()].join(); }); E.style.propSize = size0;
  check('a scene\'s propSize ends with it', sizes.join(' | ') === '1.3,,1.3, | 1.3,1.4,1.3,1.4', sizes.join(' | '));
}

// a hit-stop holds the scene's update back, never the player: what becomes fresh in its steps (input ticks, the scene
// doesn't) is the first step after it's, once: pressed(), released(), clicked() and another player's; the engine's own
// readers and the 'input' hooks saw it in its step and don't see it again; a scene change in between drops it
function hitStops(E) {
  const g = new E.Game({ headless: true }), I = g.input, seen = [];
  const p2 = g.addPlayer({ pad: 1 }); let first = null, from = Infinity, hooked = 0;
  g.hook('input', () => { if (I.pressed('attack')) hooked++; });
  g.start({ scenes: { a: { update() {
    if (first === null && g.real > from) first = g.real;
    const k = (I.pressed('attack') ? 'P' : '') + (I.released('attack') ? 'U' : '') + (I.clicked() ? 'C' : '') + (p2.pressed('attack') ? '2' : '');
    if (k) seen.push([k, g.real]);
  } }, b: { update() { if (I.pressed('attack') || I.released('attack')) seen.push(['b', g.real]); } } }, scene: 'a' });
  g.advance(.05);
  I.press('KeyJ'); g.advance(1 / 120); I.release('KeyJ'); g.advance(1 / 120); g.advance(.05);   // (no hit-stop: seen at once)
  const at = seen.map(e => e[0]).join(' ');
  g.freeze(.4); from = g.real; g.advance(.1);
  I.press('KeyJ'); I.feed('down', 40, 40); p2.tap('attack'); g.advance(.05);
  I.release('KeyJ'); I.feed('up', 40, 40); g.advance(.05);
  const during = seen.length - 2, held = g.hitstop > 0;
  g.advance(.5); const after = seen.slice(2), hk = hooked;
  check('a key pressed and let go during a 0.4 s hit-stop is pressed() and released() once, on the first step after it (a click and player 2\'s press too; the input hook saw it once)',
    at === 'P U' && held && during === 0 && after.length === 1 && after[0][0] === 'PUC2' && after[0][1] === first && hk === 2,
    JSON.stringify({ at, held, during, after, first, hooked: hk }));
  // a scene change in a hit-stop drops what it held: the new scene starts clean
  g.freeze(.4); g.advance(.1); I.press('KeyJ'); g.advance(.05); I.release('KeyJ'); g.advance(.05); g.go('b', null, { fade: 0 }); g.advance(.2);
  check('a scene change during a hit-stop drops the presses it held (the new scene sees none)', g.sceneName === 'b' && !seen.some(e => e[0] === 'b'), JSON.stringify(seen));
}

// the matrix run's further input (HANDOFF-MATRIX 1.5 to 1.9): analog values, the right stick and the wheel as
// codes, touch off for good, a game's own hooks, the move stick inverted
function matrixInput2(E) {
  const btn = () => ({ pressed: false, value: 0 }), pads = [{ index: 0, id: 'pad', connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }];
  const EP = load({ globals: { navigator: { getGamepads: () => pads } } }), g = new EP.Game({ headless: true }), I = g.input;
  g.start({ update() {}, draw() {} }); g.advance(.05);
  // 1.5 input.value(a): a trigger's travel, a stick's push, a key 1, nothing 0
  const v = {}; pads[0].buttons[7] = { pressed: false, value: .35 }; g.advance(1 / 120);
  try { v.light = I.value('jump'); } catch (e) { v.light = e.message; }   // (DEFAULT's jump: no trigger; then a trigger of our own)
  I.use({ ...EP.Input.DEFAULT, throttle: ['KeyW', 'Pad7'] }); g.advance(1 / 120);
  try { v.trig = I.value('throttle'); pads[0].buttons[7] = { pressed: true, value: .8 }; g.advance(1 / 120); v.trig2 = I.value('throttle'); pads[0].buttons[7] = btn(); g.advance(1 / 120); I.press('KeyW'); g.advance(1 / 120); v.key = I.value('throttle'); I.release('KeyW'); g.advance(1 / 120); v.none = I.value('throttle'); pads[0].axes = [.75, 0, 0, 0]; g.advance(1 / 120); v.stick = I.value('right'); pads[0].axes = [0, 0, 0, 0]; g.advance(1 / 120); } catch (e) { v.err = e.message; }
  check('input.value(a): a trigger\'s travel (0 to 1), a key 1, the stick\'s push, nothing 0', Math.abs(v.trig - .35) < 1e-9 && Math.abs(v.trig2 - .8) < 1e-9 && v.key === 1 && v.none === 0 && v.stick > .6 && v.stick < .8, JSON.stringify(v));
  // 1.6 the right stick as PadRAxis codes, the wheel as WheelUp / WheelDown: bindable, labelled
  I.use({ ...EP.Input.DEFAULT, look: ['PadRAxisUp'], next: ['WheelDown'] }); g.advance(1 / 120);
  pads[0].axes = [0, 0, 0, -.9]; g.advance(1 / 120); const look = I.down('look'); pads[0].axes = [0, 0, 0, 0]; g.advance(1 / 120);
  I.press('WheelDown'); g.advance(1 / 120); const next = I.pressed('next'); I.release('WheelDown');
  const rb = [I.rebind('next', 'keys', 'WheelUp'), I.rebind('look', 'pad', 'PadRAxisLeft')];
  check('the right stick (PadRAxisUp ...) and the wheel (WheelUp, WheelDown) are codes: held, bound, rebound and named', look && !I.down('look') && next && rb[0] === null && rb[1] === null && I.codeLabel('PadRAxisLeft') === 'R stick ←' && I.codeLabel('WheelUp') === 'Wheel up', JSON.stringify({ look, next, rb, l: I.codeLabel('PadRAxisLeft'), w: I.codeLabel('WheelUp') }));
  // the 52in1 hub's buttons (docs/CONTROLS.md): Create is held back a quarter of a second, so a tap arrives as a tap and a
  // hold as a hold, while Create with Options (the hub's chord) reaches the game as nothing, no pause; PS never does
  {
    const P2 = [{ index: 0, id: 'pad', connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, btn) }], seen = [];
    const EC = load({ globals: { navigator: { getGamepads: () => P2 } } }), cg = new EC.Game({ headless: true, input: { ...EC.Input.DEFAULT, map: ['KeyM', 'Pad8'] } });
    cg.start({ update() { for (const a of ['map', 'pause']) if (cg.input.pressed(a)) seen.push(a); }, draw() {} });
    const st = n => { for (let i = 0; i < n; i++) cg.advance(1 / 120); }, set = (i, on) => { P2[0].buttons[i] = { pressed: on, value: on ? 1 : 0 }; };
    st(2); set(8, true); st(5); set(8, false); st(3); const tap = seen.splice(0).join();
    set(8, true); st(40); const hold = seen.splice(0).join() + (cg.input.down('map') ? '+held' : ''); set(8, false); st(3); seen.length = 0;
    set(8, true); st(5); set(9, true); st(130); set(8, false); st(5); set(9, false); st(5); const chord = seen.splice(0).join();
    set(16, true); st(3); const ps = cg.input.held.has('Pad16'); set(16, false); st(2);
    check('Create: a tap is a tap, a hold a hold; Create with Options (the hub\'s chord) is nothing, no pause; PS never reaches the game', tap === 'map' && hold === 'map+held' && chord === '' && !ps, JSON.stringify({ tap, hold, chord, ps }));
  }
  // the pad's cursor, for a game the mouse plays: a scene's cursor: true. The left stick moves pointer(), ✕ clicks there, cursorSnap eases it
  // onto a thing near where it is let go, and it goes with the scene
  {
    const P3 = [{ index: 0, id: 'pad', connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }], EC = load({ globals: { navigator: { getGamepads: () => P3 } } }), cg = new EC.Game({ headless: true }), J = cg.input, clicks = [];
    const st = n => { for (let i = 0; i < n; i++) cg.advance(1 / 120); }, cross = on => { P3[0].buttons[0] = { pressed: on, value: +on }; };
    cg.start({ scenes: { map: { cursor: true, update() { const c = J.clicked(); if (c) clicks.push(c); }, draw() {} }, play: { update() {}, draw() {} } }, scene: 'map' });
    P3[0].axes = [1, 0, 0, 0]; st(6); const a = J.pointer(); st(12); P3[0].axes = [0, 0, 0, 0]; st(2); const b = J.pointer(); st(10); const c = J.pointer();
    const on = [Math.round(b[0]) + 8, Math.round(b[1]) + 5]; J.cursorSnap([on, [5, 5]]); st(150); const d = J.pointer(); cross(true); st(3); cross(false); st(3); const n = clicks.length; J.setPointer(40, 30); st(1); const e = J.pointer();
    cg.go('play', null, { fade: 0 }); st(3); const left = J.padCursor; cross(true); st(3); cross(false); st(3);
    check("the pad's cursor (a scene's cursor: true): the stick moves it and it stays where it is let go, eases onto a thing near, ✕ clicks there once, setPointer puts it somewhere, and it goes with the scene",
      !!a && b[0] > a[0] + 5 && Math.abs(b[1] - a[1]) < .01 && c[0] === b[0] && Math.hypot(d[0] - on[0], d[1] - on[1]) < 1 && n === 1 && Math.hypot(clicks[0][0] - on[0], clicks[0][1] - on[1]) < 1 && Math.hypot(e[0] - 40, e[1] - 30) < .01 && left === false && clicks.length === 1, JSON.stringify({ a, b, c, on, d, e, clicks, left }));
  }
  // 1.7 touch: 'never': no touch controls ever, and no Touch settings to turn them back on
  const tg = new E.Game({ headless: true, touch: 'never' });
  check('new E.Game({ touch: \'never\' }): touch off, no Touch settings', tg.input.touchEnabled === false && !tg.settings.keys('Touch').length, JSON.stringify({ on: tg.input.touchEnabled, keys: tg.settings.keys('Touch') }));
  // 1.8 game.hook('input' | 'step' | 'enter', fn) -> its removal: input runs paused too, step only in play
  const hg = new E.Game({ headless: true }), seen = { input: 0, step: 0, enter: [] };
  let off = null; try { hg.hook('input', () => seen.input++); off = hg.hook('step', () => seen.step++); hg.hook('enter', (name, data) => seen.enter.push(name + ':' + (data && data.n))); } catch (e) { seen.err = e.message; }
  hg.start({ scenes: { a: { pausable: true, update() {} }, b: { update() {} } }, scene: 'a' }); hg.advance(.05); hg.pause(); hg.advance(.05); const paused = { ...seen }; hg.resume();
  if (off) off(); hg.advance(.05); hg.go('b', { n: 2 }, { fade: 0 }); hg.advance(1 / 120);
  check('game.hook: \'input\' every step (paused too), \'step\' in play, \'enter\' with the scene\'s name and data; the removal works', !seen.err && paused.input >= 12 && paused.step === 6 && seen.step === 6 && seen.enter.join() === 'a:undefined,b:2', JSON.stringify({ seen, paused }));
  // 3.2 r.ppu (pixels per world unit: the view's scale times the zoom), and a sprite that scales with the world
  const pg = new E.Game({ headless: true, draw: true, view: 'topdown' }), spr = E.sprite(['##', '##'], { '#': '#ffffff' }), widths = []; let ppu = null;
  const was = E.px.sprite; E.px.sprite = (g, sp, ...a) => { widths.push(sp.w); return was(g, sp, ...a); };
  try { pg.start({ update() {}, draw(r) { ppu = r.ppu; r.sprite(40, 40, 0, spr); r.sprite(60, 40, 0, spr, { world: true }); } }); pg.advance(.05); } finally { E.px.sprite = was; }
  check('r.ppu is the view\'s pixels per unit (topdown 1.5 at zoom 1); r.sprite(..., { world: true }) grows with it', ppu === 1.5 && widths.join() === '2,3', JSON.stringify({ ppu, widths }));
  // 3.11 colours: rgb(), rgba(), hsl(), hsla() and the basic names are colours too; px takes [r, g, b]
  const C = c => JSON.stringify(E.hex(c)), g0 = { fillStyle: '', fillRect() {}, _c: null };
  E.px.rect(g0, 0, 0, 1, 1, [255, 128, 0]);
  check('rgb(), rgba(), hsl(), hsla() and the basic CSS names are colours (not magenta); px.rect takes [r, g, b]', C('rgb(255, 128, 0)') === '[255,128,0]' && C('rgba(10,20,30,.5)') === '[10,20,30]' && C('hsl(120, 100%, 50%)') === '[0,255,0]' && C('hsla(240deg 100% 50% / .5)') === '[0,0,255]' && C('orange') === '[255,165,0]' && C(' White ') === '[255,255,255]' && E.shade('red', -.2) !== E.shade('#ff00ff', -.2) && g0.fillStyle === '#ff8000',
    [C('rgb(255, 128, 0)'), C('rgba(10,20,30,.5)'), C('hsl(120, 100%, 50%)'), C('hsla(240deg 100% 50% / .5)'), C('orange'), C(' White '), g0.fillStyle].join(' '));
  // 3.10 a flow field reads the solids (map.solid: a crate is no floor to walk through) and takes several targets
  const fmap = new E.TileMap({ rows: ['#########', '#.......#', '#.......#', '#.......#', '#########'], legend: { '#': 1 }, types: { 1: { h: 24 } } }), T = fmap.T;
  const ff = new E.FlowField(fmap), at = (cx, cy) => ff.d[cy * fmap.w + cx]; ff.update(7.5 * T, 2.5 * T); const open = at(1, 2);
  fmap.solid('crate', 4.5 * T, 2.5 * T, 0); fmap.solid('crate', 4.5 * T, 1.5 * T, 0); fmap.solid('crate', 4.5 * T, 3.5 * T, 0); ff.update(7.5 * T, 2.5 * T);
  check('a flow field goes round map.solid crates (a wall of three across the room: no way through)', open === 6 && at(1, 2) >= 1e9 && at(6, 2) === 1, [open, at(1, 2), at(6, 2)].join());
  const fm2 = new E.TileMap({ rows: ['#########', '#.......#', '#########'], legend: { '#': 1 }, types: { 1: { h: 24 } } }), f2 = new E.FlowField(fm2), d2 = cx => f2.d[fm2.w + cx];
  let many = ''; try { f2.update([[1.5 * T, 1.5 * T], [7.5 * T, 1.5 * T]]); } catch (e) { many = e.message; }
  check('a flow field with several targets leads each cell to the nearest (update([[x, y], ...]))', !many && d2(1) === 0 && d2(7) === 0 && d2(4) === 3 && d2(3) === 2 && d2(5) === 2, many || [1, 2, 3, 4, 5, 6, 7].map(d2).join());
  // 1.9 the move stick inverted, a standard Controller setting each way
  const mg = new EP.Game({ headless: true }); mg.start({ update() {}, draw() {} }); mg.settings.set('invertMoveX', true); mg.settings.set('invertMoveY', true);
  pads[0].axes = [.9, -.9, 0, 0]; mg.advance(1 / 120); const mv = mg.input.move(); pads[0].axes = [0, 0, 0, 0];
  const sp = mg.settings.spec('invertMoveX');
  check('invertMoveX and invertMoveY (Controller settings) turn the move stick round', !!sp && sp.group === 'Controller' && mv[0] < -.5 && mv[1] > .5 && mg.input.down('left') && mg.input.down('down'), JSON.stringify({ mv, sp: sp && sp.group }));
}

// the cape's cloth (E.Humanoid): its swing about the shoulders that hold it dies away, and it lies on the
// back, turning with it, so a walk's start does not fling it out flat and a quick turn does not leave it out at the side,
// edge-on; and a run still trails it, flying (the playground's audit from above, the moves plan's 0.20)
function capeCloth(E) {
  const DT = 1 / 120, deg = r => r * 180 / Math.PI;
  const measure = rig => {   // (lift: its foot from hanging straight down, 0, to flat out, 90; side: from straight behind him, 0, round to his side, 90)
    const L = rig.capeL, R = rig.capeR, n = L.length - 1, bx = (L[n].x + R[n].x - L[0].x - R[0].x) / 2, by = (L[n].y + R[n].y - L[0].y - R[0].y) / 2, bz = (L[n].z + R[n].z - L[0].z - R[0].z) / 2, h = Math.hypot(bx, by), a = Math.atan2(by, bx) - rig.facing - Math.PI;
    return { lift: deg(Math.atan2(h, -bz)), side: h > 1 ? deg(Math.abs(Math.atan2(Math.sin(a), Math.cos(a)))) : 0, finite: [...L, ...R].every(p => Number.isFinite(p.x + p.y + p.z)) };
  };
  const still = () => { const rig = new E.Humanoid({ cape: { len: 6 } }); for (let i = 0; i < 240; i++) rig.update(DT, { x: 0, y: 0, facing: 0 }); return rig; };
  const go = top => { const r = still(); let x = 0, v = 0, peak = 0, last = 0, fin = true; for (let i = 0; i < 240; i++) { v = Math.min(top, v + top / .2 * DT); x += v * DT; r.update(DT, { x, y: 0, vx: v, facing: 0 }); const m = measure(r); peak = Math.max(peak, m.lift); last = m.lift; fin = fin && m.finite; } return { peak, last, fin };   };   // (up to speed in a fifth of a second, as a body comes up to it)
  const turn = secs => { const r = still(); let out = 0; for (let i = 0; i < 120 * (secs + 1); i++) { const k = Math.min(1, i / (secs * 120)); r.update(DT, { x: 0, y: 0, facing: Math.PI * k }); const m = measure(r); if (k >= 1 && m.lift > 35 && m.side > 50 && m.side < 130) out++; } return out / 120; };   // (half round on the spot, then still)
  const W = go(34), Rn = go(85), T3 = turn(.3), T1 = turn(.15);
  check('a cape: a walk\'s start lifts it no higher than 40 degrees, and a run\'s no higher than 80, though a run still trails it (35 or more)', W.fin && Rn.fin && W.peak <= 40 && Rn.peak <= 80 && Rn.last >= 35, JSON.stringify({ walk: Math.round(W.peak), run: Math.round(Rn.peak), runs: Math.round(Rn.last) }));
  check('a cape: half a turn on the spot, quick or quicker, leaves it out at his side no longer than a twentieth of a second', T3 <= .05 && T1 <= .05, JSON.stringify({ turn: T3.toFixed(2), quicker: T1.toFixed(2) }));
}

// the matrix run's Humanoid (HANDOFF-MATRIX, Part 4): weapons, hats and held poses of a game's own on the rig's
// registries (the built-in weapons and hats on them too), draw hooks with the projected joints, a whole-body tilt and
// roll, and its own random stream
function matrixRig(E) {
  const H = E.Humanoid, warned = [], EW = load({ console: { log() {}, info() {}, error() {}, warn: m => warned.push(String(m)) } });
  // 4.2 the rig's own random stream: a blink never draws from Math.random; a seed gives the same rig twice
  let calls = 0, on = false; const M = Object.create(Math); M.random = () => { if (on) calls++; return Math.random(); };
  const EM = load({ globals: { Math: M } }), rg = new EM.Humanoid({}); on = true;   // (the engine's own Math, counted)
  for (let i = 0; i < 1200; i++) rg.update(1 / 120, { x: 0, y: 0 }); on = false;
  const a = new H({ seed: 7 }), b = new H({ seed: 7 }); for (let i = 0; i < 900; i++) { a.update(1 / 120, { x: 0, y: 0 }); b.update(1 / 120, { x: 0, y: 0 }); }
  check('a rig\'s blinks draw from its own stream, not Math.random; { seed } gives the same rig twice', calls === 0 && a.t === b.t && a.blink === b.blink, JSON.stringify({ calls, t: [a.t, b.t] }));
  // what poses a rig, by name (rig.layers()): every name comes on with the state that asks for it, in its layer, and goes
  {
    const G = { gait: true, vx: 60 }, sp = (k, v = true, more) => [k, Object.assign({ [k]: v }, more)], asks = {
      base: [['walk', { vx: 70 }], ['gait', G], ['turn', { gait: true }], sp('lean', .7), sp('bank', -.7), ['sprint', { sprint: true }], sp('crouch'), sp('wade', 5, G), sp('limp', 1, G), sp('tired', 1, G), sp('air'), sp('climb'), sp('hang'), ['shimmy', { hang: true, shimmy: 1 }], sp('pole', 6), sp('swing', .4), sp('swim'), sp('crawl'), ['crawl', { crawl: 'knees' }], sp('slide'), sp('skid'), sp('wallslide'), sp('sit'), ['doze', { sit: true, doze: true }], sp('balance'), sp('down', 1)],
      action: [['attack', { attack: E.move('slash', .5) }], sp('point'), sp('dash'), ...['cheer', 'cast', 'guard', 'kneel', 'crouch', 'wave', 'hips', 'block', 'twirl'].map(k => ['pose ' + k, { pose: k }]), ['stance guard', { stance: 'guard' }], ['stance ready', { stance: 'ready' }], sp('sheathe', true, G), sp('flip', .5), ['tuck', { flip: .5, aerial: true }], ...['reach', 'slam', 'leap', 'dive', 'push', 'pull'].map(k => sp(k)), sp('hold', [0, 30, 5, 12]), sp('toss', .5)],
      reaction: [sp('hurt'), ['spring', { spring: 1 }], sp('teeter', 1), ...['look', 'tap', 'pant'].map(k => sp(k)), sp('stretch', 1), ['flail', { flail: 1, air: true }]], contact: [['ground', { ground: () => 0 }], ['lengths', G]], secondary: [['lookAt', { lookAt: [0, 9] }]] }, off = [];
    for (const layer in asks) for (const [name, st] of asks[layer]) {
      const rig = new E.Humanoid({ seed: 3 }), is = () => rig.layers().some(l => l.name === name && l.layer === layer && l.w > .5);
      for (let i = 0; i < 90; i++) rig.update(1 / 60, name === 'turn' ? { gait: true, facing: i * .09 } : st); const on = is(); for (let i = 0; i < 180; i++) rig.update(1 / 60, {}); if (!on || is()) off.push(name + (on ? ' stays' : ' never on'));
    }
    const R = new E.Humanoid({ seed: 3, cape: true, hair: 'long' }); for (let i = 0; i < 9; i++) R.update(1 / 60, { vx: 60, attack: E.move('slash', i / 9), land: 1, hurt: true }); R.mocap = {}; const all = R.layers(), every = R.layers(true), told = Object.keys(asks).flatMap(l => asks[l].map(q => l + ' ' + q[0])).concat('action act', 'action clip', 'reaction land', 'reaction react', 'contact planted', 'contact contacts', 'secondary cape', 'secondary hair', 'secondary trail', 'secondary carry'), gone = every.filter(l => !told.includes(l.layer + ' ' + l.name) && !E.Humanoid.poses[l.name.slice(5)]).map(l => l.name), bare = new E.Humanoid({ weapon: null }); for (let i = 0; i < 60; i++) bare.update(1 / 60, { gait: true, swim: true }); const order = all.map(l => E.Humanoid.LAYERS.indexOf(l.layer));
    check('rig.layers() names what poses a rig, in the layers\' order, each thing on with its state and gone after it; layers(true) names them all, always the same', !off.length && !gone.length && every.length > 65 && new Set(every.map(l => l.layer + l.name)).size === every.length && new E.Humanoid({}).layers(true).map(l => l.name).join() === every.map(l => l.name).join() && bare.layers().map(l => l.name).join() === 'gait,swim,lengths' && order.every((v, i) => v >= (order[i - 1] || 0)) && ['walk', 'attack', 'clip', 'hurt', 'land', 'cape', 'hair', 'trail'].every(n => all.some(l => l.name === n)), off.concat(gone).join(', ') || all.map(l => l.name).join(' '));
  }
  // 4.1 the registries: the built-in weapons and hats are on them; a game's own are drawn and known
  const reg = H.weapons && H.hats ? [Object.keys(H.weapons).join(), Object.keys(H.hats).join()] : null;
  check('E.Humanoid.weapons and hats hold the built-ins (sword, gun, staff; cap, band, crown, helmet, pointed)', !!reg && ['sword', 'gun', 'staff'].every(w => reg[0].includes(w)) && ['cap', 'band', 'crown', 'helmet', 'pointed'].every(h => reg[1].includes(h)), JSON.stringify(reg));
  const drew = [];
  try {
    EW.Humanoid.weapon('axe', { length: 9, rest: [.4, .3, -.8], draw: w => drew.push('axe ' + w.style + ' ' + (typeof w.at === 'function')) });
    EW.Humanoid.hat('horns', h => drew.push('horns ' + typeof h.at));
    EW.Humanoid.pose('salute', (J, w) => { J.handR = [J.handR[0] * (1 - w), J.handR[1] * (1 - w), J.handR[2] * (1 - w) + 20 * w]; });
  } catch (e) { drew.push('threw ' + e.message); }
  const rig = new EW.Humanoid({ weapon: 'axe', hat: 'horns', draw: { under: (g, Q) => drew.push('under ' + !!(Q && Q.head)), over: (g, Q) => drew.push('over ' + !!(Q && Q.handR)) } });
  const cl = new EW.Humanoid({ weapon: 'axe', style: 'classic' });
  const dg = new EW.Game({ headless: true, draw: true }); dg.start({ update(dt) { rig.update(dt, { x: 40, y: 40, pose: 'salute' }); cl.update(dt, { x: 80, y: 40 }); }, draw(r) { r.actor(40, 40, 0, (g, ox, oy) => rig.draw(g, ox, oy, r.view)); r.actor(80, 40, 0, (g, ox, oy) => cl.draw(g, ox, oy, r.view)); } }); dg.advance(.5);
  const tip = rig.tip(), hand = rig.hand('R'), L = Math.hypot(tip[0] - hand[0], tip[1] - hand[1], tip[2] - hand[2]);
  // what play asks a figure for is the body's own, drawn or not, whatever the camera; asked while a frame is drawn, it is where the picture has it
  { const pts = r => [r.hand('R'), r.hand('L'), r.tip(), r.head()], gap = (a, b) => Math.max(...a.map((p, i) => Math.hypot(...p.map((v, k) => v - b[i][k])))), seen = r => [r.J.handR, r.J.handL].map(p => r.worldOffset(p).map((v, k) => v + [r.x, r.y, r.z][k]));
    const out = ['side', 'iso', 'topdown'].flatMap(view => [{}, { point: true }, { pose: 'cast' }].map(act => { const mk = () => new EW.Humanoid({ weapon: 'gun', seed: 5 }), a = mk(), b = mk(); let step = 0, draw = 0, turned = 0, n = 0; const s = t => ({ x: 60, y: 60, facing: t * 2.1, vx: 30, ...act }); let t = 0;
      const g = new EW.Game({ headless: true, draw: true, view }); g.start({ update(dt) { if (n) step = Math.max(step, gap(pts(a), pts(b))); t += dt; a.update(dt, s(t)); b.update(dt, s(t)); step = Math.max(step, gap(pts(a), pts(b))); n++; }, draw(r) { r.actor(60, 60, 0, (c, ox, oy) => { a.draw(c, ox, oy, r.view); draw = Math.max(draw, act.point || act.pose ? 0 : gap(pts(a).slice(0, 2), seen(a))); turned = Math.max(turned, gap(pts(a), pts(b))); }); } }); for (let i = 0; i < 90; i++) g.advance(1 / 60); return { view, step, draw, turned, n }; }));
    check('rig.hand(), tip() and head(): in a step the same for a figure that is drawn and one that never is, in every view; while a frame is drawn, where the picture has them', out.every(o => o.n > 60 && o.step === 0 && o.draw < 1e-9) && out.filter(o => o.view === 'side').every(o => o.turned > 2), out.filter(o => o.step || o.draw > 1e-9).slice(0, 3).map(o => JSON.stringify(o)).join(' ') || `turned to the eye by up to ${Math.max(...out.map(o => o.turned)).toFixed(1)} in the picture`); }
  check('a game\'s own weapon, hat and held pose: drawn (HD and classic), its tip at its length, the pose held, no warning', ['axe hd true', 'axe classic true', 'horns function', 'under true', 'over true'].every(k => drew.includes(k)) && Math.abs(L - 9 * rig.o.size) < 1e-6 && rig.J.handR[2] > 15 && !warned.some(w => /weapon|hat/.test(w)), JSON.stringify({ drew: [...new Set(drew)], L, hz: rig.J.handR[2], warned }));
  // a whole-body tilt (a dive) and roll (a cartwheel's lean), about the feet
  const t0 = new H({}), t1 = new H({}); t0.update(1 / 120, { x: 0, y: 0 }); t1.update(1 / 120, { x: 0, y: 0, tilt: Math.PI / 2, roll: 0 });
  const t2 = new H({}); t2.update(1 / 120, { x: 0, y: 0, roll: Math.PI / 2 });
  check('state.tilt lays the body forward (a dive: the head ahead at the hips\' height), roll on its side', Math.abs(t1.J.head[0] - t0.J.head[2]) < 1 && Math.abs(t1.J.head[2]) < 1.5 && Math.abs(Math.abs(t2.J.head[1]) - t0.J.head[2]) < 1, JSON.stringify({ up: t0.J.head, tilt: t1.J.head, roll: t2.J.head }));
  { const far = [{ tilt: 0 }, { tilt: .8 }, { tilt: 1.4 }, { roll: 1 }].map(t => { const r = new H({ cape: true, hair: { style: 'long' } }); for (let i = 0; i < 60; i++) r.update(1 / 120, { x: 5, y: 3, facing: .4, ...t }); const gap = (a, p) => a && p && a[0] ? Math.hypot(...r._w(p).map((v, i) => v + [r.x, r.y, r.z][i] - [a[0].x, a[0].y, a[0].z][i])) : 0; return [gap(r.capeL, r.J.shL), gap(r._hairPts, r.J.head)]; });
    check('a body that tilts or rolls takes its cape and its hair with it', far.every(f => Math.abs(f[0] - far[0][0]) < .2 && Math.abs(f[1] - far[0][1]) < .2), JSON.stringify(far.map(f => f.map(v => +v.toFixed(1))))); }
}

// the cc-matrix run's patches, in the engine now (HANDOFF-MATRIX): each was made by builders again and again
function matrixFixes(E) {
  // the 5x7 font draws every face button label() returns, the marks prompts use and the accented letters (not '?')
  const draw = s => { const calls = []; const g = { fillStyle: '', globalAlpha: 1, fillRect(x, y, w, h) { calls.push(x + ',' + y + ',' + w + ',' + h); }, save() {}, restore() {} }; E.font.text(g, s, 0, 0, '#ffffff', false); return calls.sort().join(';'); };
  const q = draw('?'), I0 = new E.Game({ headless: true }).input, labels = new Set();
  for (const fam of ['xbox', 'playstation', 'nintendo', 'generic']) { I0.glyphs = fam; for (let i = 0; i < 18; i++) labels.add(I0.codeLabel('Pad' + i)); }
  const want = [...labels].join('') + '✓·…–—°€◀▶▲▼éèàçñüöäßÉÜÑ¿¡';
  const miss = [...new Set(want)].filter(c => c.trim() && draw(c) === q && c !== '?');
  check('the font draws every symbol label() returns, the marks and the accents (not \'?\')', !miss.length, 'drawn as ?: ' + miss.join(' '));
  { const t = E.font._f({ font: 'tiny' }); check('the 3x5 font draws the face buttons', ['✕', '○', '□', '△'].every(c => t.glyphs[c]));
    check('its accented capitals keep the letter whole, five rows, the accent over the line and Ç\'s tail under it', [...'ÀÁÂÃÄÅÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ'].every(c => { const R = t.glyphs[c].runs; return R.some(r => r[1] < 0) && [0, 1, 2, 3, 4].every(y => R.some(r => r[1] === y)); }) && t.glyphs['Ç'].runs.some(r => r[1] === 5) && !t.glyphs['C'].runs.some(r => r[1] > 4)); }
  // outline: true is the dark outline text has by itself, as it is for a figure and a sprite (it was whatever colour the canvas had last)
  { const inks = o => { const set = new Set(), g = { _f: '#ff00ff', get fillStyle() { return this._f; }, set fillStyle(c) { if (typeof c === 'string') this._f = c; }, globalAlpha: 1, fillRect() { set.add(this._f); }, save() {}, restore() {} }; E.font.text(g, 'AB', 0, 0, '#ffffff', o); return [...set].sort().join(); };
    check('text with outline: true has the outline it has by itself, outline: false has none', inks({ outline: true }) === inks({}) && inks({}) === '#0b0814,#ffffff' && inks({ outline: false }) === '#ffffff', inks({ outline: true }) + ' | ' + inks({})); }
  // the fonts as rows of digits (HANDOFF-MATRIX 0.1: a glyph spelled in # and . cost every kit about 25 tokens): every
  // glyph of both fonts draws the pixels it drew at v0.86.0
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  const drawIn = (s, font) => { const lit = new Set(); const g = { fillStyle: '', globalAlpha: 1, fillRect(x, y, w, h) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) lit.add((x + i) + ',' + (y + j)); }, save() {}, restore() {} }; E.font.text(g, s, 0, 0, '#ffffff', { outline: false, font }); return [...lit].sort().join(';'); };   // (the pixels lit, not the calls: a row's runs may merge)
  const keysOf = font => Object.keys(E.font._f({ font }).glyphs).filter(c => c !== ' ').sort();
  // (the 3x5 font's accented capitals came at v0.146.x, so a French or Spanish label in it stays 3 x 5: the glyphs of
  // v0.86.0 are those without them)
  const ACC = [...'ÀÁÂÃÄÅÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ'], old = font => keysOf(font).filter(c => font !== 'tiny' || !ACC.includes(c));
  const print = (font, keys = old(font)) => fnv(keys.map(c => c + ':' + E.font.width(c, { font }) + ':' + drawIn(c, font)).join('|'));
  check('the fonts are tables of digits, a base-32 one a row, not rows of # and .', !/'[.#]{3,5}\|[.#]{3,5}\|/.test(readFileSync(join(root, CORE), 'utf8')), 'the engine spells its glyphs as rows of # and .');
  check('every glyph of the 5x7 and 3x5 fonts draws as it did at v0.86.0', print('normal') === 'a1fc4152' && print('tiny') === '72d9f4af' && old('normal').length === 189 && old('tiny').length === 89, print('normal') + ' ' + print('tiny'));
  const acc = ACC.filter(c => keysOf('tiny').includes(c) && E.font.width(c, { font: 'tiny' }) === 3);
  check('the 3x5 font has the Latin accented capitals, each 3 wide (a French or Spanish label stays 3 x 5)', acc.length === ACC.length, 'missing or not 3 wide: ' + ACC.filter(c => !acc.includes(c)).join(' '));
  // a rig moved with vx alone (no vy) walks: its joints stay finite, and so after a NaN
  const rig = new E.Humanoid({}); for (let i = 0; i < 30; i++) rig.update(1 / 120, { x: 0, y: 0, vx: 40 }); rig.update(1 / 120, { x: 0, y: 0, vx: NaN, vy: 20 });
  check('a rig moved with vx alone keeps finite joints', Object.values(rig.J).every(p => p.every(Number.isFinite)) && rig._mv.every(Number.isFinite), JSON.stringify(rig._mv));
  // a game sets a standard setting's default: Xbox symbols unless the player picks PlayStation (the standard's default is
  // PlayStation, docs/CONTROLS.md); a player who joins shows them
  const sg = new E.Game({ headless: true, menu: { settings: [{ key: 'glyphs', value: 'xbox' }] } }), sp = sg.settings.spec('glyphs');
  check('menu.settings with a standard key sets that setting\'s default, its other fields kept', sg.settings.glyphs === 'xbox' && sg.input.glyphs === 'xbox' && sp.group === 'Controller' && sp.label === 'Button symbols' && sp.options.length === 2 && sg.input.label('jump', 'gamepad') === 'Y', JSON.stringify({ v: sg.settings.glyphs, group: sp.group, label: sg.input.label('jump', 'gamepad') }));
  const plain = new E.Game({ headless: true });
  check('a game that sets nothing keeps the standard default: PlayStation\'s buttons, the touchpad\'s click named, the PS button the host\'s', plain.settings.glyphs === 'playstation' && plain.input.label('jump', 'gamepad') === '△' && plain.input.codeLabel('Pad17') === 'Touchpad', plain.settings.glyphs + ' ' + plain.input.codeLabel('Pad17'));
  const p2 = sg.addPlayer({ pad: 1 }); const joined = p2.glyphs; sg.settings.set('glyphs', 'playstation');
  check('a player who joins shows the chosen symbols, and a change reaches every player', joined === 'xbox' && p2.glyphs === 'playstation' && sg.input.glyphs === 'playstation', joined + ' ' + p2.glyphs);
  // the touch standard (docs/CONTROLS.md): aim assist and the nearest target; input.assist only on touch, with Touch assists
  // on; a flick swipes away a dialog (a question goes to its last page), a menu (sideways: cancel) and a notice
  {
    const tg = new E.Game({ headless: true }), TI = tg.input; tg.start({ update() {}, draw() {} });
    const aim = E.assist.aim(0, 0, 1, 0, [{ x: 100, y: 10 }, { x: 0, y: 50 }]), wide = E.assist.aim(0, 0, 1, 0, [{ x: -50, y: 0 }]), near = E.assist.nearest(0, 0, [{ x: 5, y: 0, hp: 0 }, { x: 9, y: 0 }, [40, 0]], 20);
    check('E.assist.aim turns onto the target in its cone (none there: the aim as it was); nearest skips the fallen', Math.abs(aim[0] - .995) < .01 && aim[1] > .09 && wide.join() === '1,0' && near && near.x === 9, JSON.stringify([aim, wide, near]));
    TI.lastDevice = 'keyboard'; const kb = TI.assist; TI.lastDevice = 'touch'; const tc = TI.assist; let off = false;
    if (tg.settings.spec('assists')) { tg.settings.set('assists', false); off = TI.assist; tg.settings.set('assists', true); }
    check('input.assist: on touch alone, and not with Touch assists turned off', !kb && tc && !off, [kb, tc, off].join());
    const flick = (dir, x = 100, y = 200) => { TI.feed('swipe', x, y, { dir }); tg.advance(1 / 120); };
    let done = 0, asked = null, cancelled = 0;
    const talk = new E.Dialog(tg); talk.say(['The first page.', 'The second.'], { onDone: () => done++ }); flick('up'); talk.update(1 / 120);
    const q = new E.Dialog(tg); q.say(['Ready?', 'Really?'], { choices: ['YES', 'NO'], onChoice: i => { asked = i; } }); flick('left'); q.update(1 / 120);
    const menu = new E.Menu(tg, ['ONE', 'TWO'], { onCancel: () => cancelled++ }); flick('down'); menu.update(); flick('right'); menu.update();
    tg.note('Saved', 5); flick('up', 160, 10); const noted = tg.shownNote;
    check('a swipe closes a dialog (onDone), takes a question to its last page (still asking), cancels a menu sideways, clears a notice', !talk.open && done === 1 && q.open && q.i === 1 && !q.typing && asked === null && cancelled === 1 && !noted, JSON.stringify({ open: talk.open, done, q: [q.open, q.i], asked, cancelled, noted }));
  }
  // E.Dialog: a voice may be a function, once per letter typed; say's voice is that line's; width sizes the box
  const dg = new E.Game({ headless: true }); dg.start({ update() {}, draw() {} }); dg.advance(.05);
  const said = [], d = new E.Dialog(dg, { voice: ch => said.push(ch), width: 200 }); d.say('Hi you.', { name: 'ELDER' }); for (let i = 0; i < 120; i++) d.update(1 / 120);
  const once = []; d.say('Ok', { voice: (ch, i) => once.push(i) }); for (let i = 0; i < 60; i++) d.update(1 / 120);
  check('E.Dialog\'s voice function hears each letter once', said.join('') === 'Hi you.', JSON.stringify(said.join('')));
  check('say\'s voice is that line\'s, and width sizes the box', once.join(',') === '0,1' && d._dims().w === 200, once.join(',') + ' w ' + d._dims().w);
  check('audio.bus is null headless, voiceVolume 1', dg.audio.bus('voice') === null && dg.audio.voiceVolume === 1);
  // an effect's handle (pan, a loop, stop, set) and an instrument of the game's own: there headless too, doing nothing (HANDOFF-MATRIX 5.1, 5.2)
  let hs = null; try { hs = dg.audio.sfx('jump', { loop: true, pan: -.5 }); } catch (e) { hs = e.message; }
  check('audio.sfx(name, { loop, pan }) gives a handle (stop, set) headless; audio.instrument(name, fn) is there', !!hs && typeof hs.stop === 'function' && typeof hs.set === 'function' && typeof dg.audio.instrument === 'function', typeof hs);
  // a script's tap and hold are no device (prompts keep the player's), and a tap of a held action leaves it held
  const ig = new E.Game({ headless: true }), I = ig.input; ig.start({ update() {}, draw() {} }); ig.advance(.05);
  I.lastDevice = 'keyboard'; I.tap('jump'); I.hold('right'); ig.advance(.05);
  check('a script\'s tap and hold leave lastDevice as it was', I.lastDevice === 'keyboard', I.lastDevice);
  I.tap('right'); ig.advance(.05); check('a tap of a held action leaves it held', I.down('right')); I.hold('right', false); ig.advance(.05);
  check('let go, it is up', !I.down('right'));
  const t0 = I.mouse.t; I.feed('move', 40, 40); ig.advance(1 / 60); check('feed(\'move\') is a mouse move (mouse.t, which menus hover by)', I.mouse.t !== t0);
  I.press('PadAxisUp'); ig.advance(.05); check('with no pad, a script\'s pad code stays held', I.held.has('PadAxisUp')); I.release('PadAxisUp');
  // a timer kept outlives the scene; one not kept ends with it
  const tg = new E.Game({ headless: true }), fired = []; tg.start({ scenes: { a: { update() {} }, b: { update() {} } }, scene: 'a' }); tg.advance(.05);
  tg.after(.3, () => fired.push('kept'), { keep: true }); tg.after(.3, () => fired.push('cleared')); tg.every(.1, () => fired.push('every'), { keep: true });
  tg.go('b', null, { fade: 0 }); tg.advance(.45);
  check('game.after(s, fn, { keep: true }) outlives a scene change; one not kept is cleared', fired.includes('kept') && !fired.includes('cleared') && fired.filter(f => f === 'every').length >= 3, JSON.stringify(fired));
  // the floor's bakes: held to a byte budget (floorBudget), the least recently used let go (not every one)
  const fm = new E.TileMap({ rows: ['....', '....'], legend: {} }), V = n => new E.View('lru' + n, 'v', 20 + n, 45, 1, 1), vs = [0, 1, 2, 3, 4, 5, 6, 7].map(V);
  const one = (fm._floor(vs[0]), fm.floorBytes()); fm.floorBudget = one * 7.5;
  for (const v of vs.slice(1, 7)) fm._floor(v); fm._floor(vs[0]); fm._floor(vs[7]);
  const keys = Object.keys(fm.floors);
  check('the floor bakes keep the latest used (within floorBudget bytes, floorBytes())', keys.length === 7 && fm.floorBytes() <= fm.floorBudget && keys.some(k => k.startsWith('lru0:')) && !keys.some(k => k.startsWith('lru1:')), keys.join(' ') + ' ' + one);
  fm.floorBudget = one * 3.5; fm._floor(vs[1]); check('a smaller floorBudget keeps fewer bakes (three of these)', Object.keys(fm.floors).length === 3 && Object.keys(fm.floors).pop().startsWith('lru1:'), Object.keys(fm.floors).join(' '));
  // a camera that zooms smoothly bakes the floor once, draws it scaled while the zoom moves, and crisp once it holds (HANDOFF-MATRIX 3.1)
  const zg = new E.Game({ headless: true, draw: true, view: 'iso' }), zm = new E.TileMap({ rows: Array.from({ length: 8 }, () => '........'), legend: {} }); let bakes = 0;
  const bake = zm._bake.bind(zm); zm._bake = (...a) => { bakes++; return bake(...a); };
  zg.start({ update() {}, draw(r) { zm.drawFloor(r); } }); zg.advance(.05); const b0 = bakes;
  for (let i = 1; i <= 30; i++) { zg.setZoom(1 + i * .01); zg.advance(1 / 60); }
  const moving = bakes - b0; zg.advance(.5); const settled = bakes - b0 - moving;
  check('the floor follows a smooth zoom without a bake a frame (drawn scaled; crisp once it holds)', b0 === 1 && moving <= 2 && settled === 1, JSON.stringify({ b0, moving, settled }));
  // a bridge that falls plank by plank (map.block) has none of the walls in view drawn anew; what changes a wall has, and so has a change a game tells of itself (map.version++)
  const wg = new E.Game({ headless: true, draw: true, view: 'iso' }), wm = new E.TileMap({ rows: ['########', '#......#', '#......#', '#......#', '########'], legend: { '#': 1 }, types: { 1: { h: 24 } } }); let boxes = 0; const box = wm._box.bind(wm); wm._box = (...a) => { boxes++; return box(...a); };
  wg.start({ update() {}, draw(r) { wm.drawFloor(r); wm.queueWalls(r); } }); wg.focus(64, 40); wg.cam.snap = true; wg.advance(.1); const all = boxes, after = f => { const n = boxes, v = wm.version; f(); wg.advance(1 / 30); return wm.version === v ? 'no change' : boxes - n; };
  const did = [after(() => wm.block(3, 2)), after(() => wm.block(3, 2, false)), after(() => wm.set(3, 2, 1)), after(() => wm.set(3, 2, 0)), after(() => { wm.version++; })];
  check('map.block() has no wall drawn anew; map.set() and map.version++ have', all >= 20 && did[0] === 0 && did[1] === 0 && did[2] === all + 1 && did[3] === all && did[4] === all, JSON.stringify({ all, did }));
}

// every fenced example in API.md and API-INDEX.md runs: a snippet in Node, in a headless game when it uses one it
// doesn't make; a complete game ((() => { ... })()) in Chromium, below
// (a module's on an engine of its own, as a page has one: the hub's join is one a page; and the engine says nothing to it)
function examples(E0) {
  for (const x of EXAMPLES.filter(x => !/^\(\(\) => \{/.test(x.code.trim()))) {
    const said = [], E = x.module ? load({ console: { log() {}, warn: (...a) => said.push(a.join(' ')), error: (...a) => said.push(a.join(' ')) } }) : E0;
    const own = /\b(?:const|let|var)\s[^;]*\bgame\s*=/.test(x.code), game = own ? null : new E.Game({ headless: true });
    try {
      new Function('My3D2dge', ...(own ? [] : ['game']), x.code)(E, ...(own ? [] : [game]));
      if (game && game.scene) { game.input.tap('start'); game.advance(.5); }
      check(`${x.file} example ${x.name} runs`, !said.length, said.join(' | '));
      if (x.module && !said.length) console.log(`  ok   ${x.file} example ${x.name} runs`);   // (a module's: said, so its suite sees it ran)
    } catch (e) { check(`${x.file} example ${x.name} runs`, false, e.message); }
  }
}

// the lifecycle and headless runs: advance, stop, start, dispose, tap and hold
function lifecycle(E) {
  const game = new E.Game({ headless: true, res: 'snes' }), I = game.input;
  check('a game in Node is headless, sized like a 1280 x 720 window', game.headless && game.screen.W === 256 && game.screen.H === 224 && game.r === null && new E.Game().screen.W === 427);
  let ups = 0, draws = 0, taps = 0, downs = 0, ups2 = 0;
  game.start({ update() { ups++; if (I.pressed('jump')) taps++; if (I.down('jump')) downs++; if (I.released('jump')) ups2++; }, draw() { draws++; } });
  check('advance(1) runs 120 fixed steps at once', game.advance(1) === 120 && ups === 120 && Math.abs(game.time - 1) < 1e-9, ups + ' ' + game.time);
  check('a headless game never draws', game.advance(.1, { draw: true }) === 12 && draws === 0);
  I.tap('jump'); game.advance(1 / 120); game.advance(1 / 120); game.advance(1 / 120);
  check('tap() is pressed and down for one step, released the next', taps === 1 && downs === 1 && ups2 === 1, [taps, downs, ups2].join(','));
  I.hold('jump'); game.advance(.05); const held = I.down('jump'); I.hold('jump', false); game.advance(1 / 120);
  check('hold(a) holds an action until hold(a, false)', held && !I.down('jump') && taps === 2);
  game.dispose();
  check('dispose() ends it', game.disposed && E.current !== game);
  let threw = ''; try { new E.Game({ headless: true }).advance(1); } catch (e) { threw = e.message; }
  check('advance() before start() says what to do', /start/.test(threw), threw);
}

// the height rules (E.HEIGHTS): collision, standing, sight, reach and navigation read heights the same way
function heights(E) {
  const T = 16, C = (cx, cy, z = 0, r = 5) => ({ x: (cx + .5) * T, y: (cy + .5) * T, z, r });
  // a street between two roof blocks (40), a planter (12), a kerb (2), deep water, walls of 120 round it all
  const city = new E.TileMap({ rows: [
    '############',
    '#..........#',
    '#..p....k..#',
    '#RRR..RRR..#',
    '#RRR..RRR..#',
    '#..........#',
    '#.....~~...#',
    '############'], legend: { '#': 1, R: 2, p: 3, k: 4, '~': { floor: 'water', block: true } }, types: { 1: { h: 120 }, 2: { h: 40 }, 3: { h: 12 }, 4: { h: 2 } } });
  const H = E.HEIGHTS;
  check('E.HEIGHTS', H && H.eye > H.chest && H.level === 8 && H.step === 2, JSON.stringify(H));
  // sight: over a planter lower than the eyes (los, ground only, says no), blocked by a roof, down from a roof's edge
  const a = C(1, 2), b = C(5, 2);
  check('sight sees over a planter lower than its eyes', city.sight(a, b) && !city.los(a.x, a.y, b.x, b.y));
  check('sight from the street is blocked by a roof', !city.sight({ x: 72, y: 40, z: 0 }, { x: 40, y: 88, z: 0 }));
  check('a guard at a roof\'s edge sees the street below', city.sight({ x: 60, y: 72, z: 40 }, { x: 90, y: 90, z: 0 }));
  check('a guard in the middle of a roof can\'t see the street close under its edge', !city.sight({ x: 40, y: 56, z: 40 }, { x: 72, y: 88, z: 0 }));
  check('a crouched body (chest 6) right behind the planter is hidden from eyes at 10', !city.sight({ x: 1.2 * T, y: 2.5 * T, z: 0, eye: 10 }, { x: 4.2 * T, y: 2.5 * T, z: 0, chest: 6 }));
  check('sight\'s o.eye and o.target override the bodies\'', city.sight({ x: 1.2 * T, y: 2.5 * T, z: 0, eye: 10 }, { x: 4.2 * T, y: 2.5 * T, z: 0, chest: 6 }, { eye: 30, target: 22 }));
  // ray: where it stops
  const open = city.ray({ x: 4.5 * T, y: 1.5 * T, z: 0 }, { x: 4.5 * T, y: 4.5 * T, z: 0 }, { eye: 10, target: 10 });
  check('ray is clear down an open street', open.clear && open.t === 1, JSON.stringify(open));
  const wall = city.ray({ x: 4.5 * T, y: 3.5 * T, z: 0 }, { x: 0.5 * T + 20, y: 3.5 * T, z: 0 }, { eye: 10, target: 10 });
  check('ray stops at a roof\'s side', !wall.clear && Math.abs(wall.x - 4 * T) < 1e-9 && wall.z === 10, JSON.stringify(wall));
  const onto = city.ray({ x: 4.5 * T, y: 3.5 * T, z: 60 }, { x: 1.5 * T, y: 3.5 * T, z: 20 });
  check('ray comes down onto a roof\'s top', !onto.clear && Math.abs(onto.z - 40) < 1e-9 && onto.x < 4 * T, JSON.stringify(onto));
  const diag = city.ray({ x: 4.5 * T, y: 1.5 * T, z: 0 }, { x: 9.5 * T, y: 6.5 * T, z: 0 }, { eye: 1, target: 1 });
  check('ray stops at a roof on a diagonal', !diag.clear, JSON.stringify(diag));
  // standable
  check('standable on a roof', city.standable(2 * T, 3.5 * T, 40, 5));
  check('not standable on the floor inside a roof', !city.standable(2 * T, 3.5 * T, 0, 5));
  check('not standable in the air', !city.standable(4.5 * T, 1.5 * T, 20, 5));
  check('not standable in deep water', !city.standable(7 * T, 6.5 * T, 0, 5));
  check('standable on a kerb (2), from the floor or on it', city.standable(8.5 * T, 2.5 * T, 0, 5) && city.standable(8.5 * T, 2.5 * T, 2, 5));
  // ledge: a 40-unit roof ahead of a body in the street; a 120-unit wall is too high; a drop first is a jump
  const climber = { x: 4.5 * T, y: 3.5 * T, z: 0, r: 5 }, L = city.ledge(climber, Math.PI);
  check('ledge finds the roof\'s edge and a spot on top', L && L.z === 40 && L.rise === 40 && Math.abs(L.edge[0] - 4 * T) < .2 && L.x < 4 * T && city.standable(L.x, L.y, L.z, 5), JSON.stringify(L));
  check('ledge takes a vector as a direction', JSON.stringify(city.ledge(climber, [-3, 0])) === JSON.stringify(L));
  check('no ledge on a wall higher than rise', city.ledge({ x: 1.5 * T, y: 1.5 * T, z: 0, r: 5 }, -Math.PI / 2) === null);
  check('no ledge where a drop comes first', city.ledge({ x: 3.6 * T, y: 3.5 * T, z: 40, r: 5 }, 0) === null);
  check('a kerb (rise 2) is no ledge', city.ledge({ x: 8.5 * T, y: 1.5 * T, z: 0, r: 5 }, Math.PI / 2) === null);
  // with how tall it is (h), what a solid shape holds up over a top, or stands on it, is in its way: standable, ledge, and a Mover's climb
  {
    E.SHAPES.ctBeam = { parts: [['box', 'oak', [0, 0, 0], [16, 60, 4]]] };
    const roof = (...solids) => { const m = new E.TileMap({ rows: ['........', '...AA...', '...AA...', '...AA...', '........'], legend: { A: 1 }, types: { 1: { h: 24 } } }); for (const [z, x] of solids) m.solid('ctBeam', x, 2.5 * T, z); return m; }, low = roof([30, 4 * T]), high = roof([60, 4 * T]), stood = roof([24, 4 * T]);
    check('standable with h: not under a beam lower than that, nor where a thing stands; without h as ever', !low.standable(4 * T, 2.5 * T, 24, 5, 2, 32) && high.standable(4 * T, 2.5 * T, 24, 5, 2, 32) && low.standable(4 * T, 2.5 * T, 24, 5, 2, 5) && !stood.standable(4 * T, 2.5 * T, 24, 5, 2, 32) && low.standable(4 * T, 2.5 * T, 24, 5));
    const from = { x: 2.6 * T, y: 2.5 * T, z: 0, r: 5 }, tall = Object.assign({ h: 32 }, from);
    check('ledge asks for as much room as the body is tall: none under a beam too low, and o.h says it', low.ledge(tall, 0) === null && !!high.ledge(tall, 0) && !!low.ledge(from, 0) && !!low.ledge(tall, 0, { h: 5 }));
    const climbs = (map, o) => { const m = new E.Mover(Object.assign({ x: from.x, y: from.y, r: 5 }, o)); let act = null; for (let i = 0; i < 60 && !act; i++) { m.update(1 / 120, map, { move: [1, 0], jumpPressed: i === 2 }); act = m.action && m.action.name; } return act; };
    check('Mover: it does not climb up into a beam; under one it can crawl below (clearance, crawl) it does', climbs(low) === null && climbs(high) === 'climbUp' && climbs(roof([40, 4 * T]), { clearance: true, crawl: true }) === 'climbUp' && climbs(low, { clearance: true, crawl: true }) === null, [climbs(low), climbs(high)].join());
  }
  // landing: across the street from one roof to the other; a pole in the gap needs a higher arc; a roof too high to reach
  const jumper = { x: 3.5 * T, y: 3.5 * T, z: 40, r: 5 }, J = city.landing(jumper, 0, { min: 20 });
  check('landing across a gap onto the next roof', J && J.z === 40 && J.x >= 6 * T + 5 && city.standable(J.x, J.y, J.z, 5), JSON.stringify(J));
  check('no landing past max', city.landing(jumper, 0, { min: 20, max: 30 }) === null);
  check('no landing with a wall before the gap', city.landing({ x: 4.5 * T, y: 1.5 * T, z: 0, r: 5 }, -Math.PI / 2) === null);
  const gaps = h => new E.TileMap({ rows: ['#########', '#AA.P.BB#', '#########'], legend: { '#': 1, A: 2, P: 3, B: 4 }, types: { 1: { h: 120 }, 2: { h: 40 }, 3: { h: 70 }, 4: { h } } });
  const runner = { x: 2.5 * T, y: 1.5 * T, z: 40, r: 5 };
  check('no landing when a pole in the gap rises above the arc', gaps(40).landing(runner, 0, { min: 20 }) === null);
  { // a look along a line asks the solids near it alone (TileMap._heights): the same answers as asking them all, which a map with a heightAt of its own does
    const R = E.rng(11), w = 20, h = 16, open = new E.TileMap({ w, h, tile: 16, cells: Array.from({ length: w * h }, () => R() < .12 ? 1 : 0), types: { 1: { h: 20 } } }); for (let i = 0; i < 60; i++) open.solid(['crate', 'barrel', 'table', 'bench'][i & 3], R() * w * 16, R() * h * 16, R() < .3 ? 8 + R() * 20 : 0, { facing: R() * 6.28, scale: .6 + R() });
    const all = Object.create(open); let asked = 0, hits = 0, off = 0; all.heightAt = function (x, y) { asked++; return E.TileMap.prototype.heightAt.call(open, x, y); };
    for (let i = 0; i < 1500; i++) { const from = { x: R() * w * 16, y: R() * h * 16, z: R() < .5 ? 0 : R() * 30, r: 3 + R() * 4, h: 28 }, dir = R() * 6.28, o = { reach: 4 + R() * 30 }; for (const [k, q] of [['wall', o], ['ledge', o], ['drop', o], ['landing', {}]]) { const a = JSON.stringify(open[k](from, dir, q)), b = JSON.stringify(all[k](from, dir, q)); if (a !== 'null') hits++; if (a !== b) off++; } }
    check('wall, ledge, drop and landing among solids: as if every solid were asked', off === 0 && hits > 1000 && asked > 1000, JSON.stringify({ off, hits, asked }));
  }
  const P = gaps(40).landing(runner, 0, { min: 20, apex: 40 });
  check('a higher arc clears the pole', P && P.z === 40 && P.x > 6 * T, JSON.stringify(P));
  check('no landing on a roof higher than rise', gaps(60).landing(runner, 0, { min: 20, apex: 45 }) === null && !!gaps(60).landing(runner, 0, { min: 20, apex: 45, rise: 25 }));
  // drop: off a roof's edge, and none facing inward
  const D = city.drop({ x: 3.6 * T, y: 3.5 * T, z: 40, r: 5 }, 0);
  check('drop off a roof\'s edge', D && D.z === 0 && D.fall === 40, JSON.stringify(D));
  check('no drop facing into the roof', city.drop({ x: 3.6 * T, y: 3.5 * T, z: 40, r: 5 }, Math.PI) === null);
  // arcClear: over the planter with a 20 apex, not with 5
  check('an arc clears a planter', city.arcClear(C(1, 2), C(5, 2), 20, 5));
  check('a low arc doesn\'t', !city.arcClear(C(1, 2), C(5, 2), 5));
  // helpers: reach and the same level
  const hero = { x: 4.5 * T, y: 3.5 * T, z: 40, facing: Math.PI }, low = { x: 3.5 * T, y: 3.5 * T, z: 0, r: 4 }, near = { x: 4.0 * T, y: 3.5 * T, z: 38, r: 4 };
  check('inArc without dz stays flat', E.inArc(hero, Math.PI, low, 20, 1));
  check('inArc with dz limits the height difference', !E.inArc(hero, Math.PI, low, 20, 1, 8) && E.inArc(hero, Math.PI, near, 20, 1, 8));
  const tg = E.targets(hero, [low, near, { x: 9 * T, y: 3.5 * T, z: 40 }], { range: 30 });
  check('targets keeps the same level, nearest first', tg.length === 1 && tg[0].target === near && Math.abs(tg[0].dz + 2) < 1e-9 && Math.abs(tg[0].angle - Math.PI) < 1e-9, JSON.stringify(tg.map(t => [t.d, t.dz])));
  const tg2 = E.targets(hero, [low, near], { range: 30, dz: 50 });
  check('targets with dz reaches down, nearest first', tg2.length === 2 && tg2[0].target === near && tg2[1].target === low);
  check('targets with an arc leaves out what\'s behind', E.targets(hero, [near], { range: 30, arc: .5, facing: 0 }).length === 0);
  check('targets with sight leaves out what a roof hides', E.targets({ x: 72, y: 40, z: 0 }, [{ x: 40, y: 88, z: 0 }], { range: 100, sight: city }).length === 0 && E.targets({ x: 4.5 * T, y: 5.5 * T, z: 0 }, [{ x: 4.5 * T, y: 1.5 * T, z: 0 }], { range: 100, sight: city }).length === 1);
  // Body.step: a body walks onto a kerb of 2 (E.HEIGHTS.step) and is stopped by a planter of 12
  const walker = new E.Body({ x: 8.5 * T, y: 1.5 * T, r: 5, vy: 60 });
  for (let i = 0; i < 30; i++) walker.update(1 / 120, city);   // a quarter second: onto the kerb (row 2)
  check('Body.step: a body walks onto a top within step', walker.z === 2 && walker.onGround && Math.abs(walker.y - 39) < 1e-9, walker.y + ' ' + walker.z);
  const blocked = new E.Body({ x: 3.5 * T, y: 1.5 * T, r: 5, vy: 60 });
  for (let i = 0; i < 60; i++) blocked.update(1 / 120, city);
  check('Body.step: a top higher than step stops it', Math.abs(blocked.y - (2 * T - 5)) < 1e-6 && blocked.z === 0, blocked.y + ' ' + blocked.z);
  // navigation over heights
  const f0 = new E.FlowField(city), fd = (f, cx, cy) => f.d[cy * city.w + cx];
  f0.update(4.5 * T, 5.5 * T);
  check('a default field stays on the floor', fd(f0, 4, 1) === 4 && fd(f0, 2, 3) >= 1e9, [fd(f0, 4, 1), fd(f0, 2, 3)].join(','));
  check('a default field walks over a kerb no higher than step', fd(f0, 8, 2) === 7, String(fd(f0, 8, 2)));
  check('a default field avoids deep water', fd(f0, 6, 6) >= 1e9);
  const fr = new E.FlowField(city); fr.update(2.5 * T, 4.5 * T);
  check('a target on a roof gets a field across the roof', fd(fr, 1, 3) === 2 && fd(fr, 4, 3) >= 1e9, [fd(fr, 1, 3), fd(fr, 4, 3)].join(','));
  const fc = new E.FlowField(city, { climb: 40, drop: 40 }); fc.update(2.5 * T, 4.5 * T);
  check('with climb a field reaches the roof from the street', fd(fc, 4, 3) === 3 && fd(fc, 4, 1) === 5, [fd(fc, 4, 3), fd(fc, 4, 1)].join(','));
  const dir = fc.dir(4.5 * T, 3.5 * T, 2.5 * T, 4.5 * T);
  check('dir climbs toward a target on a roof', dir[0] < -.5, JSON.stringify(dir));
  const fdn = new E.FlowField(city, { drop: 40 }); fdn.update(4.5 * T, 5.5 * T);
  check('with drop, a roof agent hops down; the street can\'t climb up', fd(fdn, 2, 3) < 1e9 && fd(f0, 2, 3) >= 1e9);
  const fup = new E.FlowField(city, { drop: 40 }); fup.update(2.5 * T, 4.5 * T);
  check('with drop only, no field from the street up to a roof', fd(fup, 4, 3) >= 1e9);
}

// the third-person kit: the ground controller, actions, perception, jump links, maps built in code
function thirdPerson(E) {
  const T = 16, still = { move: [0, 0] };
  // two roofs (40 and 44) three cells apart, a low wall (10) to vault, open street round them, walls of 120
  const map = new E.TileMap({ rows: [
    '##############',
    '#............#',
    '#.AAA...BBB..#',
    '#.AAA...BBB..#',
    '#.AAA...BBB..#',
    '#............#',
    '#..w.........#',
    '#............#',
    '##############'], legend: { '#': 1, A: 2, B: 3, w: 4 }, types: { 1: { h: 120 }, 2: { h: 40 }, 3: { h: 44 }, 4: { h: 10 } } });
  const run = (m, sec, ctl = still) => { for (let i = 0; i < Math.round(sec * 120); i++) m.update(1 / 120, map, ctl); return m; };
  // climb: at the foot of A's south wall, facing it, a jump press climbs it
  const c = new E.Mover({ x: 3.5 * T, y: 5.5 * T }); c.facing = -Math.PI / 2;
  c.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
  const climbing = c.action && c.action.name, hang = c.rigState();
  run(c, 1.5);
  check('Mover climbs a ledge with a jump press', climbing === 'climbUp' && c.z === 40 && c.onGround && !c.action && c.y < 5 * T, [climbing, c.x, c.y, c.z].join(' '));
  check('Mover.rigState() is the action\'s while it plays', hang.x !== undefined && hang.facing === -Math.PI / 2, JSON.stringify(hang));
  // a gap: running east off A toward B with a jump at the edge lands on B (the gap assist)
  const l = new E.Mover({ x: 3 * T, y: 3.5 * T, z: 40 }); l.facing = 0;
  let pressed = false;
  for (let i = 0; i < 240; i++) { const at = !pressed && l.onGround && map.drop(l, 0, { reach: 10 }); if (at) pressed = true; l.update(1 / 120, map, { move: [1, 0], jumpPressed: !!at }); if (pressed && l.onGround && l.x > 8 * T) break; }
  check('Mover leaps a gap onto the far roof', pressed && l.z === 44 && l.x > 8 * T && l.x < 11 * T, [l.x, l.z].join(' '));
  // one jump a press: pressing again in the next steps (coyote time) doesn't jump again, after a leap or a plain jump
  const peak = (x, z, again) => { const m = new E.Mover({ x, y: 3.5 * T, z, vx: 85 }); let p = 0, t0 = -1;
    for (let i = 0; i < 120; i++) { if (t0 < 0 && (map.drop(m, 0, { reach: 10 }) || !z)) t0 = i; m.update(1 / 120, map, { move: [1, 0], jumpPressed: i === t0 || (again && i === t0 + 6) }); p = Math.max(p, m.z); } return p; };
  check('Mover jumps once a press, even pressed again in the air at once', peak(4.6 * T, 40) > 60 && peak(4.6 * T, 40, true) === peak(4.6 * T, 40) && peak(6 * T, 0, true) === peak(6 * T, 0),
    [peak(4.6 * T, 40), peak(4.6 * T, 40, true), peak(6 * T, 0), peak(6 * T, 0, true)].join(' '));
  // vault: running at the low wall with a jump goes over it
  const v = new E.Mover({ x: 3.5 * T, y: 7.6 * T }); v.facing = -Math.PI / 2;
  let vaulted = null;
  for (let i = 0; i < 240; i++) { v.update(1 / 120, map, { move: [0, -1], jumpPressed: i === 6 }); if (v.action) vaulted = v.action.name; if (vaulted && !v.action && v.onGround) break; }
  check('Mover vaults a low wall at a run', vaulted === 'vault' && v.y < 6 * T && v.z === 0, [vaulted, v.y, v.z].join(' '));
  // hop down: off B's south edge, where no roof is near to leap to
  const h = new E.Mover({ x: 9.5 * T, y: 4.6 * T, z: 44 }); h.facing = Math.PI / 2;
  let hop = null;
  for (let i = 0; i < 240; i++) { const at = !hop && map.drop(h, Math.PI / 2, { reach: 10 }); h.update(1 / 120, map, { move: [0, 1], jumpPressed: !!at }); if (h.action) hop = hop || h.action.name; if (hop && !h.action && h.onGround) break; }
  check('Mover hops down a ledge', hop === 'hopDown' && h.z === 0 && h.onGround, [hop, h.y, h.z].join(' '));
  // falls: a long one hurts, a mid one at speed rolls
  const f = new E.Mover({ x: 11.5 * T, y: 6.5 * T, z: 90 }); f.onGround = false;
  let hurt = false; for (let i = 0; i < 240 && !hurt; i++) { f.update(1 / 120, map, still); hurt = f.hurt; }
  check('Mover: a fall from higher than hurtAt hurts', hurt && f.fell >= 72, String(f.fell));
  const rl = new E.Mover({ x: 5 * T, y: 6.5 * T, z: 34, vx: 60 }); rl.onGround = false;
  let rolled = null; for (let i = 0; i < 240 && !rolled; i++) { rl.update(1 / 120, map, { move: [1, 0] }); if (rl.action) rolled = rl.action.name; }
  check('Mover: a fall past rollAt at speed rolls', rolled === 'roll', String(rolled));
  const sf = new E.Mover({ x: 6.5 * T, y: 7.5 * T }); run(sf, .1); const safe = sf.lastSafe && sf.lastSafe.x;
  Object.assign(sf, { x: 1, y: 1 }); sf.respawn();
  check('Mover.respawn() goes back to the last safe spot', safe === 6.5 * T && sf.x === 6.5 * T && sf.onGround, JSON.stringify(sf.lastSafe));
  // actions: the built-in names, your own, a paired takedown, invulnerable frames, a cancellable beat
  check('E.ACTIONS has climbUp, climbJump, vault, hopDown, roll, getUp, takedown', ['climbUp', 'climbJump', 'vault', 'hopDown', 'roll', 'getUp', 'takedown'].every(n => E.ACTIONS[n]));
  // climbing any wall (climbAny): a tower of 90 in the open, 3 x 3 cells; an AI's intent climbs it ([along, -up])
  {
    const tower = new E.TileMap({ rows: ['.........', '.........', '...TTT...', '...TTT...', '...TTT...', '.........', '.........'], legend: { T: 1 }, types: { 1: { h: 90 } } });
    const go = (m, sec, ctl = still) => { for (let i = 0; i < Math.round(sec * 120); i++) m.update(1 / 120, tower, ctl); return m; };
    const w = new E.Mover({ x: 4.5 * T, y: 5.6 * T, climbAny: true }); w.facing = -Math.PI / 2;
    const plain = new E.Mover({ x: 4.5 * T, y: 5.6 * T }); plain.facing = -Math.PI / 2; go(plain, .1, { jumpPressed: true });
    go(w, 1 / 120, { jumpPressed: true }); go(w, .1); const held = !!w.wall && w.wall.ny === 1 && w.y === 5 * T + 6, rs = w.rigState();
    check('Mover (climbAny) takes hold of a wall too tall for a ledge with a jump press; without climbAny it jumps', held && !plain.wall && plain.z > 2 && rs.climb === true, JSON.stringify([w.wall, w.y, plain.z, rs.climb]));
    go(w, 1, { move: [0, -1] }); const z1 = w.z; go(w, .5, { move: [1, 0] }); const x1 = w.x;
    check('the stick climbs up and along the face', z1 > 30 && x1 > 4.5 * T + 8 && !!w.wall, [z1, x1].join(' '));
    go(w, 2, { move: [1, 0] });
    check('it rounds the corner onto the side face', !!w.wall && w.wall.nx === 1 && w.x === 6 * T + 6, JSON.stringify([w.wall, w.x, w.y]));
    const zj = w.z; go(w, 1 / 120, { jumpPressed: true }); const leap = w.action && w.action.name; go(w, .5);
    check('a jump press leaps up the wall (climbJump) and it holds on after', leap === 'climbJump' && w.z > zj + 15 && !!w.wall && !w.onGround, [leap, zj, w.z].join(' '));
    go(w, .5, { move: [0, -1] }); const pull = w.action && w.action.name; go(w, 1.2);
    check('near the top it pulls up (climbUp) and stands on it', pull === 'climbUp' && w.z === 90 && w.onGround && !w.wall, [pull, w.z, w.onGround].join(' '));
    const d = new E.Mover({ x: 4.5 * T, y: 5.6 * T, climbAny: true }); d.facing = -Math.PI / 2; go(d, 1 / 120, { jumpPressed: true }); go(d, 1, { move: [0, -1] });
    go(d, 1 / 120, { crouch: true }); go(d, 1.5);
    check('crouch lets go, and it falls to the floor', !d.wall && d.onGround && d.z === 0, [d.wall, d.z].join(' '));
    // gliding (glide) off the tower's top: a press in the air opens it, it sinks slowly, lands unhurt; a plain fall hurts
    const off = m => { m.facing = 0; go(m, .2); go(m, .55, { move: [1, 0] }); return m; };
    const gl = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90, glide: true }));
    go(gl, 1 / 120, { jumpPressed: true, move: [1, 0] }); go(gl, .3, { move: [1, 0] }); const open = gl.gliding, sink = gl.vz;
    let hurt = false; for (let i = 0; i < 1200 && !gl.onGround; i++) { gl.update(1 / 120, tower, { move: [1, 0] }); hurt = hurt || gl.hurt; } go(gl, .05);
    const fall = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90 })); let fh = false; for (let i = 0; i < 600; i++) { fall.update(1 / 120, tower, { move: [1, 0] }); fh = fh || fall.hurt; }
    check('Mover (glide): a jump press in the air opens a glide that sinks at glideSink and lands unhurt, where a plain fall hurts', open && Math.abs(sink + gl.glideSink) < 1 && !hurt && gl.onGround && !gl.gliding && fh, JSON.stringify([open, sink, hurt, gl.onGround, gl.gliding, fh]));
    const g2 = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90, glide: true })); go(g2, 1 / 120, { jumpPressed: true }); go(g2, .2); go(g2, 1 / 120, { jumpPressed: true }); go(g2, .05);
    const up = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90, glide: true, lift: 30 })); go(up, 1 / 120, { jumpPressed: true }); go(up, .2); const z0 = up.z; go(up, .5);
    check('a second press closes the glide; an updraft (lift) raises it', !g2.gliding && g2.vz < -g2.glideSink && up.gliding && up.z > z0 + 5, JSON.stringify([g2.gliding, g2.vz, up.z - z0]));
    // stamina: climbing spends it; at 0 it lets go and is exhausted, standing refills it
    const st = new E.Mover({ x: 4.5 * T, y: 5.6 * T, climbAny: true, staminaMax: 12 }); st.facing = -Math.PI / 2; go(st, 1 / 120, { jumpPressed: true });
    let out = null; for (let i = 0; i < 600 && !out; i++) { st.update(1 / 120, tower, { move: [0, -1] }); if (!st.wall) out = { z: st.z, stamina: st.stamina, exhausted: st.exhausted }; }
    go(st, 3);
    check('stamina: climbing spends it, at 0 it lets go (exhausted), and standing refills it', out && out.stamina === 0 && out.exhausted && out.z > 20 && st.onGround && st.stamina === 12 && !st.exhausted, JSON.stringify([out, st.stamina, st.exhausted]));
    const W = tower.wall({ x: 4.5 * T, y: 5.6 * T, z: 0, r: 5 }, -Math.PI / 2, { reach: 12 });
    check('map.wall gives the face ahead: its point, normal, top and facing', W && W.y === 5 * T && W.nx === 0 && W.ny === 1 && W.top === 90 && Math.abs(W.facing + Math.PI / 2) < 1e-9, JSON.stringify(W));
  }
  E.ACTIONS.slide = { beats: [['go', .5]], setup() {}, at: (A, b, u) => ({ x: A.start.x + 20 * u, y: A.start.y, z: 0, state: { pose: 'crouch' } }) };
  const body = { x: 10, y: 10, z: 0 }, s = new E.Action('slide', { body }); let n = 0; while (s.update(1 / 120)) n++;
  delete E.ACTIONS.slide;
  check('your own E.ACTIONS entry plays on any { x, y, z }', Math.abs(s.duration - .5) < 1e-12 && body.x === 30 && s.done && n > 50 && n < 62, [s.duration, body.x, s.done, n].join(' '));
  // a hop down lasts longer the deeper it goes, as a fall does (the square root): .34 s on the level, twice that from 90
  const hopT = (drop, o = {}) => { const b = { x: 0, y: 0, z: drop }, A = new E.Action('hopDown', Object.assign({ body: b, to: { x: 20, y: 0, z: 0 } }, o)); let k = 1; while (A.update(1 / 240)) k++; return Math.hypot(b.x - 20, b.z) < 1e-9 ? k / 240 : NaN; };
  const hops = [hopT(0), hopT(30), hopT(90), hopT(90, { speed: 2 })];
  check('a hop down lasts longer the deeper it goes', [.34, .34 * Math.SQRT2, .68, .34].every((t, i) => Math.abs(hops[i] - t) < .005) && E.ACTIONS.hopDown.beats[0][1] === .34, hops.map(t => t.toFixed(3)).join(' '));
  const hero = new E.Mover({ x: 50, y: 50 }), guard = new E.Mover({ x: 62, y: 50 }); hero.facing = guard.facing = 0;
  const td = hero.play('takedown', { other: guard }); while (td.update(1 / 120));
  check('a takedown moves two bodies and leaves the other down', td.other === guard && td.otherState().down === 1 && Math.hypot(guard.x - hero.x, guard.y - hero.y) < 14, JSON.stringify(td.otherState()));
  const roll = new E.Action('roll', { body: { x: 0, y: 0, z: 0 }, dir: 0, dist: 30 }), inv = [];
  while (roll.update(1 / 120)) inv.push(roll.invulnerable);
  check('a roll is invulnerable in its middle only', !inv[0] && inv.includes(true) && !inv[inv.length - 1], inv.map(Number).join('').replace(/(.)\1+/g, '$1*'));
  const cu = new E.Mover({ x: 3.5 * T, y: 5.5 * T }); cu.facing = -Math.PI / 2; cu.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
  check('a climb can be let go of while hanging (canCancel)', cu.action && cu.action.canCancel && cu.action.beat === 'hang');
  const g = { x: 1.5 * T, y: 1.5 * T, z: 0, facing: 0 }, tgt = (x, y, o) => Object.assign({ x, y, z: 0, r: 5 }, o), noise = { x: 5.5 * T, y: 1.5 * T, z: 0, loud: 80 };
  const mind = new E.Suspicion(), states = new Set(), who = tgt(4 * T, 1.5 * T);
  for (let i = 0; i < 240; i++) states.add(mind.update(1 / 120, E.sees(g, who, { map }), who));
  check('E.Suspicion rises calm, notice, search, alert while it sees, and keeps where', ['notice', 'search', 'alert'].every(x => states.has(x)) && mind.state === 'alert' && mind.last.x === who.x, [...states].join(','));
  for (let i = 0; i < 120 * 3; i++) mind.update(1 / 120, false);
  const searching = mind.state;
  for (let i = 0; i < 120 * 8; i++) mind.update(1 / 120, false);
  check('E.Suspicion: an alert guard that loses the target searches, then calms down', searching === 'search' && mind.state === 'calm', searching + ' ' + mind.state);
  mind.reset(); mind.hear(1, noise);
  check('E.Suspicion.hear: noticed at least, never more than searching', mind.level >= mind.notice && mind.level <= mind.search && mind.last.x === noise.x, String(mind.level));
  // jump links: from A to B the field leaps (a climb costs more than the jump); without jump it drops and climbs
  const leapField = new E.FlowField(map, { climb: 56, drop: 56, jump: 60 }), walkField = new E.FlowField(map, { climb: 56, drop: 56 });
  leapField.update(9.5 * T, 3.5 * T); walkField.update(9.5 * T, 3.5 * T);
  const nl = leapField.next(4.5 * T, 3.5 * T), nw = walkField.next(4.5 * T, 3.5 * T);
  check('FlowField with jump: next() leaps the gap, with edge', nl && nl.kind === 'jump' && nl.z === 44 && nl.x === 8.5 * T && nl.edge === 8, JSON.stringify(nl));
  check('FlowField without jump: next() drops into the street', nw && nw.kind === 'drop' && nw.z === 0, JSON.stringify(nw));
  check('FlowField with jump: a jump of k cells costs k', leapField.d[3 * map.w + 4] === 5, String(leapField.d[3 * map.w + 4]));
}

// sight, hearing and maps built in code
function seesAndMaps(E) {
  const T = 16, map = new E.TileMap({ rows: ['##############', '#............#', '#.AAA...BBB..#', '#.AAA...BBB..#', '#.AAA...BBB..#', '#............#', '##############'],
    legend: { '#': 1, A: 2, B: 3 }, types: { 1: { h: 120 }, 2: { h: 40 }, 3: { h: 44 } } });
  // perception: in front and in range, behind, too far, behind a roof, crouched, hidden by exposure
  const g = { x: 1.5 * T, y: 1.5 * T, z: 0, facing: 0 }, tgt = (x, y, o) => Object.assign({ x, y, z: 0, r: 5 }, o);
  const seen = E.sees(g, tgt(5.5 * T, 1.5 * T), { map });
  check('E.sees: in front, in range: seen, exposure 1', seen.seen && seen.exposure === 1 && seen.d === 64, JSON.stringify(seen));
  check('E.sees: behind or out of range: not seen', !E.sees(Object.assign({}, g, { facing: Math.PI }), tgt(5.5 * T, 1.5 * T)).seen && !E.sees(g, tgt(12.5 * T, 1.5 * T), { range: 100 }).seen);
  const wall = { x: 1.5 * T, y: 3.5 * T, z: 0, facing: 0 };
  check('E.sees: not through a roof (with map), seen without it', !E.sees(wall, tgt(5.5 * T, 3.5 * T), { map, range: 200 }).seen && E.sees(wall, tgt(5.5 * T, 3.5 * T), { range: 200 }).seen);
  const low = E.sees(g, tgt(5.5 * T, 1.5 * T, { crouch: true }), { map });
  check('E.sees: a crouched target shows less, a hidden one not at all', low.seen && low.exposure < 1 && !E.sees(g, tgt(5.5 * T, 1.5 * T, { exposure: 0 }), { map }).seen, JSON.stringify(low));
  const noise = { x: 5.5 * T, y: 1.5 * T, z: 0, loud: 80 };
  check('E.hears: 1 at the noise, 0 beyond its radius', E.hears(noise, noise) === 1 && E.hears(g, Object.assign({}, noise, { loud: 30 })) === 0);
  const muffled = E.hears(wall, { x: 5.5 * T, y: 3.5 * T, z: 0, loud: 100 }, map), open = E.hears(wall, { x: 5.5 * T, y: 3.5 * T, z: 0, loud: 100 });
  check('E.hears: a wall between halves it', Math.abs(muffled - open / 2) < 1e-12 && open > 0, muffled + ' ' + open);
  // a map built in code
  const built = new E.TileMap({ w: 6, h: 5, types: { 2: { h: 30 } } }), v0 = built.version;
  built.fill(1, 1, 2, 2, 2);
  check('new E.TileMap({ w, h }) starts open; fill() puts a block in', built.cell(0, 0) === 0 && built.cell(2, 2) === 2 && built.cell(3, 3) === 0 && built.height(1, 1) === 30 && built.version > v0);
  built.setFloor(4, 3, 'water', true); const bf = new E.FlowField(built); bf.update(4.5 * T, .5 * T);
  check('setFloor() tags and blocks a cell; fields go round it', built.floorAt(4.5 * T, 3.5 * T) === 'water' && built.blocked[3 * 6 + 4] === 1 && bf.d[3 * 6 + 4] >= 1e9);
  built.fill(1, 1, 2, 2, 0); check('fill() with 0 clears', built.cell(1, 1) === 0 && built.cell(2, 2) === 0);
}

// motion and presentation (the genre plan's M1, v0.62.0): paths, frames, turns, swaps, wrap-around, the easings, the camera's
// window and framing, headless
function motion(E) {
  // paths
  const sq = new E.Path([[0, 0], [10, 0], [10, 10], [0, 10]], { closed: true }), p15 = sq.at(15), p45 = sq.at(45);
  check('E.Path: a closed square\'s length, its points by distance (wrapping round), headings, nearest', sq.length === 40 && p15.x === 10 && p15.y === 5 && Math.abs(p15.angle - Math.PI / 2) < 1e-9 && p45.x === 5 && p45.y === 0 && sq.nearest(10, 4) === 14 && sq.nearest(3, -2) === 3, JSON.stringify([p15, p45]));
  const cm = new E.Path([[0, 0], [10, 0], [10, 10]], { smooth: 'catmull' }), e0 = cm.at(0), e1 = cm.at(cm.length), mid = cm.at(cm.nearest(10, 0));
  check('E.Path smooth: \'catmull\' passes through its points, a little longer than the corner', e0.x === 0 && e1.x === 10 && e1.y === 10 && Math.hypot(mid.x - 10, mid.y) < .5 && cm.length > 20 && cm.length < 22, cm.length);
  // frames, turns, swaps
  const c = { a: '#ff0000', b: '#00ff00' }, f1 = E.sprite(['ab'], c), f2 = E.sprite(['ba'], c), f3 = E.sprite(['aa'], c);
  const A = E.anim([f1, f2, f3], 10), P = E.anim([f1, f2, f3], 10, { pingpong: true }), O = E.anim([f1, f2, f3], 10, { loop: false });
  check('E.anim: frames by time, looping, ping-pong and once', [0, .1, .2, .3].map(A.index).join() === '0,1,2,0' && [0, .1, .2, .3, .4].map(P.index).join() === '0,1,2,1,0' && O.index(5) === 2 && A.frame(.15) === f2 && A.duration === .3);
  const sheet = E.anim(E.sprite(['aabbab'], c), 8, { frames: 3 });
  check('E.anim cuts a sheet of frames side by side', sheet.frames.length === 3 && sheet.frames[0].w === 2 && sheet.frames[2]._src[0][0].length === 2);
  const px = (s, x, y) => { const S = s._src, ch = S[0][y][x]; return ch === '.' ? null : S[1][ch]; };
  const sw = E.recolor(f1, { '#ff0000': '#123456', b: '#abcdef' });
  check('E.recolor swaps colors by color or by character', px(sw, 0, 0) === '#123456' && px(sw, 1, 0) === '#abcdef' && px(f1, 0, 0) === '#ff0000');
  check('E.wrap: across the seam', E.wrap(-1, 0, 10) === 9 && E.wrap(330, 0, 320) === 10 && E.wrap(5, 0, 10) === 5);
  check('E.ease has Penner\'s set, each from 0 to 1', ['linear', 'inSine', 'outSine', 'inOutSine', 'inQuad', 'outQuad', 'inOutQuad', 'inCubic', 'outCubic', 'inOutCubic', 'inBack', 'outBack', 'inOutBack', 'inElastic', 'outElastic', 'inOutElastic', 'inBounce', 'outBounce', 'inOutBounce'].every(n => E.ease[n] && Math.abs(E.ease[n](0)) < 1e-9 && Math.abs(E.ease[n](1) - 1) < 1e-9));
  // the camera: a window, a height followed on landing, framing two things
  const g3 = new E.Game({ headless: true, view: 'side' }), hero = { x: 100, y: 0, z: 0, onGround: true }; g3.start({ update() {}, draw() {} });
  g3.follow(hero, { z: 0 }); g3.cam.smooth = 0; g3.cam.window = [60, 0]; g3.advance(2 / 120);
  const ax = g3.view.ax, x0 = g3.cam.x; hero.x += 10; g3.advance(2 / 120); const x1 = g3.cam.x; hero.x += 30; g3.advance(2 / 120); const x2 = g3.cam.x;   // (ax: screen pixels a world unit)
  g3.cam.window = null; g3.cam.snapY = true; g3.advance(1 / 120); const y0 = g3.cam.y; hero.onGround = false; hero.z = 30; g3.advance(1 / 120); const y1 = g3.cam.y; hero.onGround = true; g3.advance(1 / 120); const y2 = g3.cam.y;
  check('cam.window holds the camera while the focus moves inside it, then follows from its edge', x1 === x0 && Math.abs(x2 - x0 - (40 * ax - 30)) < 1e-6, [x0, x1, x2, ax].join(' '));
  check('cam.snapY follows a jump\'s height only once it lands', y1 === y0 && y2 < y0, [y0, y1, y2].join(' '));
  const g4 = new E.Game({ headless: true, view: 'side' }), a = { x: 0, y: 0, z: 0 }, b = { x: 200, y: 0, z: 0 }; g4.start({ update() {}, draw() {} });
  g4.cam.smooth = 0; g4.cam.frame([a, b]); g4.advance(2 / 120); const mid4 = g4.cam.x + g4.W / 2, want = g4.view.p(100, 0, 0)[0], z1 = g4.zoom; b.x = 1200; g4.advance(.1);
  check('cam.frame keeps two things in view: centred between them, zoomed out (no further than its least) as they part', mid4 === want && z1 === 1 && g4.zoom === .5, [mid4, z1, g4.zoom].join(' '));
}

// E.Dialog's markup (M7a): what types, how long it takes, the values it reads; and which maps bake their floor in chunks
function dialogs(E) {
  const game = new E.Game({ headless: true }), talk = new E.Dialog(game, { voice: null, vars: { name: 'ROWAN', town: 'Brightwater' } });
  const time = () => { let t = 0; while (talk.typing && t < 30) { talk.update(1 / 120); t += 1 / 120; } return t; };
  talk.say('Plain words, {as} they were.'); const plain = talk.pages[0][0], tp = time();
  check('dialogs: text without markup types as before (braces that aren\'t markup stay)', plain === 'Plain words, {as} they were.' && Math.abs(tp - talk.pageLen / 50) < .02, plain + ' ' + tp.toFixed(3));
  talk.say('Take the {c=#ffd36a}gold{/c}, {$name}.'); const p1 = talk.pages[0][0], t1 = time();
  check('dialogs: markup and values come out of the letters typed; a color takes no time', p1 === 'Take the gold, ROWAN.' && talk.pageLen === 21 && Math.abs(t1 - 21 / 50) < .02, p1 + ' ' + t1.toFixed(3));
  talk.say('{s=10}Slowly{/s} now.{w=.5} Then on.'); const t2 = time();
  check('dialogs: a run\'s speed and a pause take their time', Math.abs(t2 - (6 / 10 + 13 / 50 + .5)) < .03, t2.toFixed(3));
  talk.say('Welcome to {$town}, {$name}.', { vars: { name: 'LYRA' } });
  check('dialogs: say\'s vars over the box\'s', talk.pages[0][0] === 'Welcome to Brightwater, LYRA.', talk.pages[0][0]);
  game.start({ update(dt) { talk.update(dt); }, draw() {} });
  talk.say('{shake}Run!{/shake}{w=2} {wave}Now{/wave}.'); game.advance(.05); game.input.tap('confirm'); game.advance(1 / 120);
  check('dialogs: confirm finishes the page past its pauses; shake and wave take no letters', !talk.typing && talk.pages[0][0] === 'Run! Now.', talk.pages[0][0] + ' ' + talk.shown);
  talk.say('A {c=#f00}long red sentence that wraps{/c} onto a second line of the box and a third one, then on to a page more of it here.');
  const all = talk.pages.map(p => p.join(' ')).join(' ');
  check('dialogs: marked text wraps by its letters alone', !/[{}]/.test(all) && all.includes('long red sentence that wraps onto'), all);
  check('dialogs: a map of more than 128 x 128 cells bakes its floor in chunks, a smaller one whole, either on request', new E.TileMap({ w: 129, h: 128 }).chunks && !new E.TileMap({ w: 128, h: 128 }).chunks && new E.TileMap({ w: 8, h: 8, chunks: true }).chunks && typeof new E.TileMap({ w: 8, h: 8 }).floorBytes === 'function');
}

// the Platformer's further moves (section 16c), each on a small map of its own, driven by intents step by step
function traversal(E) {
  const T = 16, map = (rows, types = {}) => new E.PlatformMap({ rows, legend: { '#': 1, w: 2, r: 3, b: 4, i: 5, c: 6, s: 7, x: 8, '/': 9 }, types: Object.assign({ 1: {}, 2: { kind: 'water' }, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 5: { friction: .15 }, 6: { carry: 40 }, 7: { bounce: 520 }, 8: { crumble: .3, respawn: 1 }, 9: { kind: 'slope', dir: -1 } }, types) });
  const hero = (lv, cx, cz, o) => { const h = new E.Platformer(Object.assign({ x: (cx + .5) * T, z: cz * T, w: 10, h: 28 }, o)); for (let i = 0; i < 20; i++) h.update(1 / 120, lv, {}); return h; };
  const run = (lv, h, secs, fn) => { for (let i = 0; i < Math.round(secs * 120); i++) { h.update(1 / 120, lv, fn ? fn(i) : {}); if (lv.update) lv.update(1 / 120); } return h; };
  const floor = n => '#'.repeat(n);
  // defaults: none of it happens without its option
  { const lv = map(['#..........#', '#..........#', '#..........#', '#....#.....#', floor(12)]), h = hero(lv, 3, 1);
    run(lv, h, .5, () => ({ down: true, x: 1 }));
    check('traversal: without its options a hero neither crouches nor clings nor hangs', !h.crouching && !h.clinging && !h.hanging && h.h === 28, [h.crouching, h.h].join()); }
  // crouch: half as tall, it crawls under a one-tile gap a standing hero can't enter
  { const rows = ['#..............#', '#..............#', '#..............#', '#.....######...#', '#..............#', floor(16)];
    const la = map(rows), a = hero(la, 2, 1, { crouch: true }); run(la, a, 2.5, () => ({ down: true, x: 1 }));
    const lb = map(rows), b = hero(lb, 2, 1); run(lb, b, 2.5, () => ({ x: 1 }));
    check('traversal: crouch halves the box and crawls under a one-tile gap; standing it can\'t get in', a.crouching && a.h === 14 && a.x > 8 * T && b.x < 6 * T, [a.h, Math.round(a.x), Math.round(b.x)].join()); }
  // ledge: falling past a ledge it catches it, up climbs onto it
  { const lv = map(['#.........#', '#.........#', '#.........#', '#.....####.', '#.....####.', '#.....####.', floor(11)]), h = hero(lv, 1, 1, { ledge: true });
    h.x = 6 * T - 6; h.z = 4 * T - 18; h.vz = 0; h.onGround = false; let hung = false;
    run(lv, h, .8, () => { hung = hung || !!h.hanging; return { x: 1 }; });
    const hang = !!h.hanging; run(lv, h, .7, () => ({ up: true }));
    check('traversal: a ledge caught falling past it, then up climbs onto it', hung && hang && !h.hanging && h.onGround && Math.abs(h.z - 4 * T) < .5 && h.x > 6 * T, [hung, hang, Math.round(h.z), Math.round(h.x)].join()); }
  // wallCling: pressed against a wall in the air it holds; jump leaps off it
  { const lv = map(['#........#', '#........#', '#........#', '#........#', '#........#', '#........#', floor(10)]), h = hero(lv, 7, 1, { wallCling: true });
    run(lv, h, .05, () => ({ x: 1, jump: true, jumpPressed: true })); run(lv, h, .3, () => ({ x: 1, jump: true }));
    const z0 = h.z, held = h.clinging; run(lv, h, .5, () => ({ x: 1 })); const z1 = h.z;
    run(lv, h, .1, i => ({ x: 1, jump: true, jumpPressed: i === 0 }));
    check('traversal: wallCling holds on a wall without sliding; jump leaps away', held === 1 && Math.abs(z1 - z0) < .01 && !h.clinging && h.vx < 0, [held, Math.round(z0), Math.round(z1), Math.round(h.vx)].join()); }
  // water: it swims (slow sinking), a jump at the surface leaps out
  { const lv = map(['#........#', '#........#', '#........#', '#wwwwwwww#', '#wwwwwwww#', '#wwwwwwww#', floor(10)]), h = hero(lv, 4, 6);
    run(lv, h, 1); const swim = h.swimming, sinkV = h.vz; run(lv, h, 1.5, () => ({ up: true })); const atTop = h.z;
    let peak = 0; run(lv, h, .8, i => { peak = Math.max(peak, h.z); return { jump: true, jumpPressed: i === 0 }; });
    check('traversal: in water it swims (sinking slowly), rises, and a jump at the surface leaps out', swim && sinkV > -40 && peak > 4 * T + 8, [swim, Math.round(sinkV), Math.round(atTop), Math.round(peak)].join()); }
  // the ground's grip: ice slides farther, a conveyor carries, a spring throws it up, a crumbling block falls away and returns
  { const slide = row => { const lv = map(['#..................#', '#..................#', row]), h = hero(lv, 2, 1); run(lv, h, .6, () => ({ x: 1 })); const x0 = h.x; run(lv, h, 1.5); return h.x - x0; };
    const ice = slide('#iiiiiiiiiiiiiiiiii#'), rock = slide(floor(20));
    const lc = map(['#........#', '#........#', '#cccccccc#']), hc = hero(lc, 2, 1), x0 = hc.x; run(lc, hc, 1);
    const ls = map(['#........#', '#........#', '#........#', '#........#', '#ssssssss#']), hs = hero(ls, 4, 3); let peak = 0, sprung = false; run(ls, hs, 1.2, () => { peak = Math.max(peak, hs.z); sprung = sprung || hs.sprung; return {}; });
    const lx = map(['#........#', '#........#', '#...x....#', '#........#', floor(10)]), hx = hero(lx, 4, 3); run(lx, hx, .5); const fell = lx.cell(4, 2) === 0 && hx.z < 2 * T; run(lx, hx, 1.2); const back = lx.cell(4, 2) === 8;
    check('traversal: ice slides farther, a conveyor carries, a spring throws it high, a crumbling block falls away and comes back', ice > rock * 3 && Math.abs(hc.x - x0 - 40) < 6 && sprung && peak > T * 4 + 100 && fell && back, [Math.round(ice), Math.round(rock), Math.round(hc.x - x0), sprung, Math.round(peak), fell, back].join()); }
  // a rope: up grabs and climbs it; jump leaves it
  { const lv = map(['#....r....#', '#....r....#', '#....r....#', '#....r....#', '#....r....#', floor(11)]), h = hero(lv, 5, 1);
    run(lv, h, .8, () => ({ up: true })); const on = h.onRope, z = h.z; run(lv, h, .1, i => ({ x: 1, jump: true, jumpPressed: i === 0 }));
    check('traversal: up grabs a rope and climbs it hand over hand; jump leaves it sideways', on && z > T * 2 && !h.onRope && h.vx > 0, [on, Math.round(z), Math.round(h.vx)].join()); }
  // bars: rising into them it hangs and travels under them; down lets go
  { const lv = map(['##########', '#bbbbbbbb#', '#........#', '#........#', '#........#', floor(10)]), h = hero(lv, 2, 1);
    run(lv, h, .5, i => ({ jump: true, jumpPressed: i === 0 })); const on = !!h.onBars, z0 = h.z, x0 = h.x; run(lv, h, .6, () => ({ x: 1, jump: true }));
    const moved = h.x - x0, z1 = h.z; run(lv, h, .3, () => ({ down: true }));
    check('traversal: a jump into bars hangs from them, travels along them at one height, down lets go', on && moved > 15 && Math.abs(z1 - z0) < .01 && !h.onBars, [on, Math.round(moved), Math.round(z0), Math.round(z1)].join()); }
  // swingFrom: a pendulum that pumping grows; jump lets go at its speed
  { const lv = map(['#..................#', '#..................#', '#..................#', '#..................#', '#..................#', '#..................#', '#..................#', floor(20)]), h = hero(lv, 8, 1);
    h.z = 3 * T; h.onGround = false; h.swingFrom(10 * T, 7 * T); let lo = 1e9, hi = -1e9;
    run(lv, h, 3, i => { lo = Math.min(lo, h.x); hi = Math.max(hi, h.x); return { x: Math.cos(i / 120 * 3.6) > 0 ? 1 : -1 }; });
    const span = hi - lo; for (let i = 0; i < 240 && Math.abs(h.x - 10 * T) > 3; i++) run(lv, h, 1 / 120);   // let go passing under the point
    let fly = 0; run(lv, h, .1, i => { if (i === 2) fly = h.vx; return { jump: true, jumpPressed: i === 0 }; });
    check('traversal: swingFrom swings across under its point, pumping widens it, jump lets go with its speed', lo < 10 * T && hi > 10 * T && span > 40 && !h.swinging && Math.abs(fly) > 20 && Math.abs(h.vx - fly) < 1, [Math.round(lo), Math.round(hi), Math.round(fly), Math.round(h.vx)].join()); }
  // momentum: downhill it gains past its run speed; down while still and jump charge a dash
  { const rows = ['#.....................#', '#.....................#', '#/....................#', '##/...................#', '###/..................#', '####/.................#', '#####/................#', floor(23)];
    const lv = map(rows), h = hero(lv, 1, 6, { momentum: true }); let top = 0; run(lv, h, 1.4, () => { top = Math.max(top, Math.abs(h.vx)); return { x: 1 }; });
    const lf = map(['#..................#', floor(20)]), f = hero(lf, 2, 1, { momentum: true }); let ftop = 0; run(lf, f, 1.4, () => { ftop = Math.max(ftop, Math.abs(f.vx)); return { x: 1 }; });
    const ld = map(['#..................#', floor(20)]), d = hero(ld, 2, 1, { momentum: true }); run(ld, d, .4, i => ({ down: true, jump: true, jumpPressed: i % 12 === 0 })); const charged = d.charge; run(ld, d, .05);
    check('traversal: with momentum a slope downhill takes it past its run speed; a charged dash goes faster still', top > h.run * 1.15 && ftop <= f.run + .5 && charged > .5 && d.rolling && Math.abs(d.vx) > d.run * 1.4, [Math.round(top), Math.round(ftop), charged.toFixed(2), Math.round(d.vx)].join()); }
  // the rig's poses: prone, level, and hung at an angle
  { const r = new E.Humanoid({ size: 1, build: 'heroic' }), at = st => { for (let i = 0; i < 60; i++) r.update(1 / 60, Object.assign({ x: 0, y: 0, z: 0 }, st)); return { head: r.J.head.slice(), hip: r.J.hipC.slice(), hand: r.J.handR.slice(), foot: r.J.footR.slice() }; };
    const stand = at({}), crawl = at({ crawl: true, vx: 20, vy: 0 }), swim = at({ swim: true }), swing = at({ swing: .8 });
    check('traversal: the rig crawls prone, swims level and hangs at a swing\'s angle', crawl.head[2] < stand.head[2] * .45 && Math.abs(swim.head[2] - swim.hip[2]) < 6 && swim.head[0] > 6 && swing.hand[2] > swing.head[2] && Math.abs(swing.foot[0] - swing.hand[0]) > 6, [crawl.head[2].toFixed(1), stand.head[2].toFixed(1), (swim.head[2] - swim.hip[2]).toFixed(1), swim.head[0].toFixed(1), (swing.foot[0] - swing.hand[0]).toFixed(1)].join()); }
}

// the pointer: its gestures, a tap on a dialog's choice. They lived in the strategy, physics
// and story modules' tests until those modules went (D274)
function pointer(E) {
  // gestures, fed as a browser would give them
  { const g = new E.Game({ headless: true, view: 'topdown' }), I = g.input, seen = []; g.start({ update() { const p = I.pan(); if (p) seen.push('pan' + p.join()); if (I.clicked()) seen.push('click'); }, draw() {} });
    const step = () => g.advance(1 / 120);
    I.feed('down', 10, 10); step(); I.feed('move', 40, 30); step(); I.feed('up', 40, 30); step();
    I.feed('down', 60, 60); I.feed('up', 60, 60); step();
    I.feed('down', 90, 90, { touch: true }); step(); I.feed('move', 105, 92, { touch: true }); step(); I.feed('up', 105, 92, { touch: true }); step();
    I.feed('down', 50, 50, { button: 1 }); step(); I.feed('move', 56, 58, { button: 1 }); step(); I.feed('up', 56, 58, { button: 1 }); step(); I.feed('zoom', 33, 44);
    check('input gestures: a mouse\'s left drag is none, a click a click, a finger\'s drag and a middle button\'s a pan by how far it went; a zoom\'s point', seen.join(' ') === 'click pan15,2 pan6,8' && I.zoomPoint().join() === '33,44', seen.join(' '));
    g.dispose(); }
  // a tap on a dialog's choice picks it (choiceAt gives where)
  { const g = new E.Game({ headless: true }), D = new E.Dialog(g); let picked = -1; D.say('Which?', { choices: ['ONE', 'TWO', 'THREE'], onChoice: i => { picked = i; } }); g.start({ update(dt) { D.update(dt); }, draw() {} });
    for (let i = 0; i < 60 && D.typing; i++) g.advance(1 / 60); const q = D.choiceAt(2); g.input.feed('down', ...q, { touch: true }); g.advance(1 / 60); g.input.feed('up', ...q, { touch: true }); g.advance(1 / 60);
    check('E.Dialog: a tap on a choice picks it (choiceAt gives where)', picked === 2 && !D.open, `picked ${picked} at ${q}`); g.dispose(); }
}

// the arcade module: extra lives, two players taking turns, the continue, initials into a table, the attract mode's phases
function arcades(E) {
  const game = new E.Game({ headless: true }), I = game.input, step = (n = 1) => { for (let i = 0; i < n; i++) game.advance(1 / 60); };
  const a = new E.Arcade(game, { id: 'ct-every', lives: 2, every: 1000 }); a.start(1); a.add(2500);
  const b = new E.Arcade(game, { id: 'ct-extra', lives: 2, extra: [500, 2000] }); b.start(1); b.add(600); const one = b.p.lives; b.add(1500);
  check('E.Arcade: a life every 1,000 (two by 2,500), and one at each listed score (500, then 2,000)', a.p.lives === 4 && a.p.next === 3000 && one === 3 && b.p.lives === 4 && b.p.next === Infinity, [a.p.lives, a.p.next, one, b.p.lives, b.p.next].join());
  const t = new E.Arcade(game, { id: 'ct-turns', lives: 1 }); t.start(2);
  const r1 = t.die(), n1 = t.p.n, carded = t.carding, r2 = t.die();
  check('E.Arcade: two players take turns ("PLAYER 2, READY!"), and it is over when neither has a life', r1 === 'next' && n1 === 2 && carded && r2 === 'over' && t.mode === 'over', [r1, n1, carded, r2].join());
  let got = null, cont = null, late = null;
  const c = new E.Arcade(game, { id: 'ct-table', lives: 1 }); game.start({ update(dt) { c.update(dt); }, draw() {} });
  c.start(1); c.die(); c.continue(5, yes => { cont = yes; }); I.tap('start'); step();
  const back = c.p.lives; c.die(); c.continue(1, yes => { late = yes; }); step(70);
  c.enter(1234, '', name => { got = name; }); I.tap('up'); step(); for (let i = 0; i < 3; i++) { I.tap('confirm'); step(); }
  const tb = c.table();
  check('E.Arcade: a continue taken (lives back) or let run out; initials on the wheel (up turns A to B) into the table', cont === true && back === 1 && late === false && got === 'BAA' && tb.length === 1 && tb[0].score === 1234 && c.qualifies(1) && !c.qualifies(0), JSON.stringify({ cont, back, late, got, tb }));
  const f = new E.Arcade(game, { id: 'ct-attract', idle: 1, demo: 2, scores: 1 }), ph = [f.attract(.6), f.attract(.6), f.attract(2.1), f.attract(1.1)];
  f.attract(1.2); f.endDemo(); const ended = f.phase; f.wake();
  check('E.Arcade.attract: the title, a demo after the idle time, the scores, the title again; endDemo shows the scores', ph.join() === 'title,demo,scores,title' && ended === 'scores' && f.phase === 'title', ph.join() + ' ' + ended);
}

// E.Shell in a headless game: no DOM, but its screens' names, the pause it follows and back() still work
function shellHeadless(E) {
  const game = new E.Game({ headless: true }), ui = new E.Shell(game, { screens: { pause: { text: 'x' } } });
  game.start({ scenes: { play: { pausable: true, update() { ui.hud({ objective: { title: 'x' } }); }, draw() {} } }, scene: 'play' });
  game.input.tap('pause'); game.advance(2 / 120);
  const opened = ui.screen; ui.back();
  check('E.Shell headless: the pause screen follows game.paused, back() resumes', opened === 'pause' && ui.screen === null && !game.paused && ui.root === null, opened + ' ' + ui.screen + ' ' + game.paused);
  // a screen's own back() takes cancel; a shell.back() inside it closes the screen (it had called the screen's back()
  // again until the stack overflowed: a builder's co-op setup screen, and the engine's own audio-offset calibration)
  const cancel = () => { try { ui.back(); return 'ok'; } catch (e) { return e.message; } };
  let tidy = 0; ui.show('together'); ui.show('setup', { back: () => { tidy++; ui.back(); } }); const r = cancel();
  ui.show('setup', { back: () => { tidy++; ui.show('setup', { text: 'bye' }); ui.back(); } }); const r2 = cancel();   // (updated in place first)
  check('E.Shell: a screen\'s own back() that calls shell.back() closes the screen, once (updated first too)', r === 'ok' && r2 === 'ok' && ui.screen === 'together' && tidy === 2, r + ' ' + r2 + ' ' + ui.screen + ' ' + tidy);
  ui.hide(); ui.show('settings'); ui._calibrate('audioOffset'); const c = cancel();
  check('E.Shell: cancelling the audio offset\'s calibration goes back to the settings', c === 'ok' && ui.screen === 'settings', c + ' ' + ui.screen);
  let under = 0; ui.hide(); ui.show('a', { back: () => { under++; ui.back(); } }); ui.show('b', { back: () => { ui.back(); ui.back(); } }); cancel();
  ui.show('edit', { back: () => ui.show('confirm') }); cancel();
  check('E.Shell: closing two from an own back() runs the one under\'s own back(); one that asks first keeps its screen', under === 1 && ui._stack.map(t => t.name).join() === 'edit,confirm', under + ' ' + ui._stack.map(t => t.name));
  ui.hide();
}

// LANGUAGES (AI Hub Languages v1, section 6b): E.t's blanks, plural forms, numbers, control tags and the Critical
// fallback; the language chosen as the spec orders it; the three test languages; whole letters; the fonts' widths and
// wraps with the device's font; the Dialog's pace; the engine's own lines
{
  const SRC = { version: 1, language: 'en', lines: { 'menu.start': 'Start', 'hud.lives': { zero: 'No lives left', one: '{count} life left', other: '{count} lives left' }, score: 'Score {points}', jump: 'Press {key:jump} to jump', relay: '{c=#ffd36a}{player}{/c}, the relay is dark.', hp: 'HP', hi: 'Hello there, traveler.', bonus: '+{n} power', pair: '{a}{b} together', left: '{now} / {max} left', rank: 'Rank {rank} / 5' }, max: { hp: 4 } };
  const TR = { 'es-419': { by: 't', lines: { 'menu.start': 'Empezar', 'hud.lives': { zero: 'Sin vidas', one: 'Te queda {count} vida', other: 'Te quedan {count} vidas' }, score: '', hi: 'Hola, viajero que llegas de muy lejos.' } },
    ru: { by: 't', lines: { 'hud.lives': { one: 'Осталась {count} жизнь', few: 'Осталось {count} жизни', many: 'Осталось {count} жизней', other: '{count}' } } }, ar: { by: 't', lines: { score: 'النقاط {points}', bonus: '+{n} قوة', pair: '{a}{b} معا', left: '{now} / {max} باقية', rank: 'رتبة {rank} / 5' } },
    'zh-Hans': { lines: { 'menu.start': '开始' } }, 'zh-Hant': { lines: { 'menu.start': '開始' } }, 'pt-BR': { lines: { 'menu.start': 'Começar' } } };
  {
    const E = load(), L = E.lang, at = lang => { L.load({ lines: SRC, translations: TR, lang }); return L; };
    at();
    check('E.t: a line, plural forms by {count} (zero its own), a number in the language\'s format, the id itself when there is no line',
      E.t('menu.start') === 'Start' && E.t('hud.lives', { count: 0 }) === 'No lives left' && E.t('hud.lives', { count: 1 }) === '1 life left' && E.t('hud.lives', { count: 12500 }) === '12,500 lives left' && E.t('score', { points: 1234.5 }) === 'Score 1,234.5' && E.t('nope') === 'nope' && E.t('nope', null, 'Fallback') === 'Fallback',
      [E.t('hud.lives', { count: 12500 }), E.t('score', { points: 1234.5 })].join(' | '));
    at('es-MX');
    check('E.t (Critical): a translation empty, missing or broken shows the original line; es-MX gets es-419', L.code === 'es-419' && E.t('menu.start') === 'Empezar' && E.t('hud.lives', { count: 3 }) === 'Te quedan 3 vidas' && E.t('score', { points: 7 }) === 'Score 7' && E.t('hp') === 'HP', L.code + ' ' + E.t('score', { points: 7 }));
    L.load({ lines: SRC, translations: '{"es-419": broken', lang: 'es-419' });
    const broken = E.t('menu.start');
    at('ru'); const ru = [1, 3, 5, 21].map(n => E.t('hud.lives', { count: n }));
    check('E.t: Russian\'s plural forms (one also covers 21), a broken block shows the original', broken === 'Start' && ru.join('|') === 'Осталась 1 жизнь|Осталось 3 жизни|Осталось 5 жизней|Осталась 21 жизнь', broken + ' ' + ru.join('|'));
    at('ar');
    check('E.t right to left: values isolated (U+2068, U+2069), the game\'s own line isolated where no translation, dir \'rtl\', the device\'s font needed (big)', L.dir === 'rtl' && E.t('score', { points: 7 }) === 'النقاط ⁨7⁩' && E.t('hp') === '⁨HP⁩' && L.big === true, JSON.stringify(E.t('score', { points: 7 })));
    const runs = [E.t('bonus', { n: 5 }), E.t('pair', { a: 'W', b: 'A' }), E.t('left', { now: 3, max: 10 }), E.t('rank', { rank: 1 })];
    check('E.t right to left keeps one run what reads as one: a sign with its value, values side by side, a count over a count (LANG_RUNS)', runs.join('|') === '⁨+5⁩ قوة|⁨WA⁩ معا|⁨3 / 10⁩ باقية|رتبة ⁨1 / 5⁩', JSON.stringify(runs));
    const picked = ['zh-TW', 'zh-CN', 'pt-PT', 'fr'].map(c => at(c).code).join(' ');
    check('the language: in full, then the same language and writing (zh-TW gets zh-Hant), then the same language (pt-PT gets pt-BR), else the game\'s own', picked === 'zh-Hant zh-Hans pt-BR en', picked);
    at('en-XA'); const xa = [E.t('menu.start'), E.t('hp'), E.t('relay', { player: 'ROWAN' })];
    at('zh-XC'); const xc = [E.t('menu.start'), E.t('relay', { player: 'ROWAN' })], xcBig = L.big;
    at('ar-XB'); const xb = E.t('relay', { player: 'ROWAN' });
    check('the test languages: en-XA accented, bracketed and longer (exactly max wide with one), zh-XC Chinese characters without spaces, ar-XB right to left; tags kept, values filled after',
      xa[0] === '[Stárt ··]' && xa[1] === '[HP]' && xa[2] === '[{c=#ffd36a}ROWAN{/c}, thé réláy ís dárk. ········]' && /^[一-鿿]+$/.test(xc[0]) && xc[1].startsWith('{c=#ffd36a}ROWAN{/c}，') && !/ /.test(xc[1]) && xcBig && L.dir === 'rtl' && /^\{c=#ffd36a\}⁨ROWAN⁩\{\/c\}, [؀-ۿ ]+\.$/.test(xb),
      JSON.stringify([xa, xc, xb]));
    at();
    check('whole letters: pieces() keeps a Hindi letter whole and a tag one piece; width() counts a Chinese character two', JSON.stringify(L.pieces('नमस्ते {w=.5}hi')) === JSON.stringify(['न', 'म', 'स्ते', ' ', '{w=.5}', 'h', 'i']) && L.width('你好{x}ab') === 6, JSON.stringify(L.pieces('नमस्ते {w=.5}hi')));
    check('the fonts: covers() says what they draw; letters they lack are measured (the device\'s font), Chinese wraps between words, English still at spaces',
      E.font.covers('Héllo ñ ¿?') && !E.font.covers('Привет') && E.font.width('你好世界') > 30 && E.font.wrap('这是一个很长的句子，没有空格可以断行。', 60).length > 2 && JSON.stringify(E.font.wrap('a short line that wraps at spaces as before', 60)) === JSON.stringify(['a short line', 'that wraps', 'at spaces', 'as before']),
      JSON.stringify(E.font.wrap('这是一个很长的句子，没有空格可以断行。', 60)));
    const typed = lang => { at(lang); const g = new E.Game({ headless: true }); g.start({ update() {}, draw() {} }); const d = new E.Dialog(g, { speed: 20 }), got = []; d.say(E.t('hi'), { voice: p => got.push(p) }); let t = 0; while (d.typing && t < 10) { d.update(1 / 120); t += 1 / 120; } g.destroy && g.destroy(); return [Math.round(t * 100) / 100, got.length]; };
    const [en, es] = [typed(), typed('es-419')];
    check('E.Dialog types a translated line over the original\'s time (22 letters at 20 a second: 1.1 s for its 38)', en[0] === 1.1 && es[0] === 1.1 && es[1] === 38, JSON.stringify([en, es]));
    const eng = L.engineLines(), ids = Object.keys(eng);
    check('the engine\'s own lines: ids of the spec\'s form, English text (a count\'s line its plural forms)', ids.every(k => /^engine\.[a-z0-9_]+(\.[a-z0-9_]+)*$/.test(k)) && Object.values(eng).every(v => typeof v === 'string' ? !!v : !!v && typeof v.other === 'string' && Object.entries(v).every(([f, x]) => /^(zero|one|two|few|many|other)$/.test(f) && typeof x === 'string' && x)) && (ids.length > 150 && eng['engine.shell.resume'] === 'Resume' && eng['engine.setting.volume'] === 'Volume'), ids.length + ' lines');
  }
  const LT = await import('./lines.mjs'), page = b => '<html><head>' + b + '</head><body></body></html>';
  const good = page(LT.blockHTML({ version: 1, language: 'en', lines: { a: 'Hi {name}', n: { one: '{count} x', other: '{count} xs' } } }) + LT.blockHTML({ ru: { by: 't', lines: { a: 'Привет {name}', n: { one: '{count} x', few: '{count} y', many: '{count} z', other: '{count} w' } } } }, 'game-translations'));
  const bad = page(LT.blockHTML({ version: 1, language: 'en', lines: { a: 'Hi {name}', n: { one: '{count} x', other: '{count} xs' } } }) + LT.blockHTML({ ru: { by: 't', lines: { a: 'Привет', n: { one: '{count} x', other: '{count} w' }, zz: 'x' } } }, 'game-translations'));
  const g1 = LT.check(good), b1 = LT.check(bad);
  check('tools/lines.mjs --check: a translation with the original\'s tags and plural forms is kept; a lost tag, a missing form or an unknown id is not', !g1.errors.length && b1.errors.length === 3, JSON.stringify([g1.errors, b1.errors]));
}

// ---- in the browser: the game loop, on a virtual clock that only moves when the test says so
const CLOCK = () => {
  let now = 0, due = [];
  Object.defineProperty(performance, 'now', { value: () => now, configurable: true, writable: true });
  window.requestAnimationFrame = f => { due.push(f); return due.length; };
  /** run one display frame at time t (ms) */
  window.__frame = t => { now = t; const run = due; due = []; for (const f of run) f(t); };
};
// one game, played at `hz`: the hero walks, jumps onto a block, slows to half speed and back, all from input pressed at
// times every rate has a frame at (multiples of 1/6 s). Returns its state after 2.5 s, and what the clock did.
const PLAY = hz => {
  const E = My3D2dge, game = new E.Game({ canvas: 'screen', res: 'snes' }), I = game.input, frame = 1000 / hz;
  const map = new E.TileMap({ rows: ['##########', '#........#', '#....11..#', '#........#', '##########'], legend: { '#': 1, '1': 2 }, types: { 1: { h: 40 }, 2: { h: 14 } } });
  const hero = new E.Body({ x: 30, y: 40, r: 5 }), dts = new Set();
  let peak = 0, fired = 0, jumps = 0, frames = 0, steps = [];
  game.every(.25, () => fired++);
  game.start({ update(dt) {
    dts.add(dt);
    const [mx] = I.move(); hero.vx = mx * 80;
    if (I.pressed('jump') && hero.jump(210)) jumps++;
    hero.update(dt, map); if (!hero.onGround) peak = Math.max(peak, hero.z);
  }, draw(r) { r.sky(['#000', '#000']); } });
  const at = t => { while (frames * frame < t * 1000 - 1e-6) { window.__frame(++frames * frame); steps.push(game.stats.steps); } };
  at(1 / 6); I.press('KeyD');
  at(3 / 6); I.press('KeyZ'); at(4 / 6); I.release('KeyZ');
  at(1); game.timeScale = .5;
  at(8 / 6); I.press('KeyZ'); at(9 / 6); I.release('KeyZ');
  at(1.5); game.timeScale = 1; I.release('KeyD');
  at(2.5);
  const state = [game.time, hero.x, hero.y, hero.z, hero.vz, fired, jumps, I.clock].join(' ');
  return { state, peak, time: game.time, steps: steps.slice(0, 12), total: steps.reduce((a, b) => a + b, 0), dts: [...dts].sort(), alpha: game.alpha };
};
// the music clock (M12) at a refresh rate, or headless (advance by the same frames): its beats, an at(), a pause of a
// synced song, a tempo change and a layer; the same log in Node and in the browser, at every rate
const BEATS = (hz, headless) => {
  const E = My3D2dge, game = new E.Game(headless ? { headless: true } : { canvas: 'screen', res: 'snes' }), A = game.audio, log = [], frame = 1000 / hz;
  let frames = 0;
  game.start({ update() {}, draw() {} });
  A.onBeat(b => log.push('b' + b + '@' + game.time.toFixed(5)));
  A.music({ bpm: 150, steps: 4, tracks: [{ name: 'a', notes: 'C5 . E5 . G5 . E5 .' }, { name: 'b', on: false, wave: 'drums', notes: 'k . h . s . h .' }] }, { sync: true });
  A.at(10, k => log.push('at' + k + '@' + game.time.toFixed(5)));
  const to = t => { while (frames * frame < t * 1000 - 1e-6) { frames++; if (headless) game.advance(frame / 1000); else window.__frame(frames * frame); } };
  to(1); game.paused = true; to(1.5); game.paused = false; to(2); A.tempo(200); A.layer('b', 1); to(3);
  log.push('pos ' + A.pos.step.toFixed(4) + ' ' + A.pos.layers.join(','));
  return log.join(' ');
};
// the rest of the clock's contract, at 60 Hz
const RULES = () => {
  const E = My3D2dge, game = new E.Game({ canvas: 'screen', res: 'snes' }), I = game.input, out = {};
  let f = 0, dts = [], pressedAtZero = false, unpaused = false;
  const frames = (n, ms = 1000 / 60) => { for (let i = 0; i < n; i++) window.__frame(++f * ms); };
  game.start({ scenes: { main: { pausable: true, update(dt) { dts.push(dt); if (I.pressed('jump') && game.timeScale === 0) pressedAtZero = true; }, draw(r) { r.sky(['#000', '#000']); } } }, scene: 'main' });
  frames(30); out.steps60 = game.stats.steps;
  dts = []; game.timeScale = .3; frames(10); out.slow = { steps: dts.length, dt: dts[0] };
  dts = []; game.timeScale = 2; frames(10); out.fast = { steps: dts.length, dt: dts[0] };
  game.timeScale = 0; frames(2); I.press('KeyZ'); frames(2); I.release('KeyZ'); out.pressedAtZero = pressedAtZero; out.timeAtZero = game.time;
  frames(1); out.stillAtZero = game.time === out.timeAtZero; game.timeScale = 1;
  game.paused = true; frames(5); I.press('Escape'); frames(1); I.release('Escape'); unpaused = !game.paused; out.unpaused = unpaused;
  // the counter reads real time: ten frames a second reads 10 (the old counter, fed clamped time, never read under 20)
  for (let i = 0; i < 12; i++) frames(1, 100);
  out.fps = game.fps; out.frameMs = game.stats.frameMs;
  // the first frame updates before it draws, even when it comes at once
  const g2 = new E.Game({ canvas: 'screen', res: 'snes' }); let ready = false, drawnFirst = false;
  g2.start({ update() { ready = true; }, draw(r) { if (!ready) drawnFirst = true; r.sky(['#000', '#000']); } });
  window.__frame(f * 1000 / 60 + 1e-3); out.firstUpdates = !drawnFirst && ready;
  out.duck = typeof game.audio.duck === 'function' && (game.audio.duck(true), game.audio.ducked === true) && (game.audio.duck(false), game.audio.ducked === false);
  return out;
};

// the paths the cards name are there: each path a card cites (in backticks or a link, under one of the repository's
// folders; `<name>` and `*` stand for a file of that folder) is a file or folder of the repository, so a rename can't
// leave a card pointing at nothing
{
  const ROOTS = /^(engine|src|tools|docs|dist|examples|vendor)\//;
  const cited = text => [...text.matchAll(/`([^`]+)`|\]\(([^)\s]+)\)/g)].flatMap(m => (m[1] || m[2]).split(/[\s,;()]+/))
    .map(t => t.replace(/[#?].*$/, '').replace(/[.:]+$/, '')).filter(t => ROOTS.test(t));
  const there = p => existsSync(join(root, p.replace(/[^/]*[<*].*$/, '')));
  for (const card of ['API.md', 'AI_GUIDE.md', 'docs/ASSETS.md', 'docs/CLIPS.md']) {
    const dead = cited(readFileSync(join(root, card), 'utf8')).filter(p => !there(p));
    check(`${card}: every path it names is in the repository`, !dead.length, [...new Set(dead)].join(', '));
  }
}

// a page that names no character set reads the file a byte a letter: the engine says so, where it once died on a regular expression
{
  let said = ''; try { const c = { console }; vm.createContext(c); vm.runInContext(new TextDecoder('windows-1252').decode(readFileSync(join(root, CORE))), c, { filename: CORE }); } catch (e) { said = e.message; }
  check('read with no charset, it asks for <meta charset="utf-8">', /meta charset/.test(said), said.slice(0, 200));
}
// the card's way to test a game in Node: its test.mjs, copied as written, plays its first example
{
  const dir = mkdtempSync(join(tmpdir(), 'card-')), recipe = /^\/\/ test\.mjs,[\s\S]*?(?=\n```)/m.exec(readFileSync(join(root, 'API.md'), 'utf8')); let said = '';
  try {
    writeFileSync(join(dir, 'my-3d2dge.js'), engineSource()); writeFileSync(join(dir, 'game.js'), EXAMPLES.find(x => x.name === 'quickstart').code); writeFileSync(join(dir, 'test.mjs'), recipe[0]);
    said = execFileSync(process.execPath, [join(dir, 'test.mjs')], { encoding: 'utf8' });
  } catch (e) { said = String(e.message); }
  rmSync(dir, { recursive: true, force: true });
  check('API.md: its test.mjs plays its first example in Node', /scene: 'play'/.test(said) && /\[\]\s*$/.test(said), said.slice(0, 300));
}

// ---- 52in1 sessions: E.Hub (engine/modules/hub.js) over 52in1's own client, as a page in a session runs them: the
// client first (vendor/hub/session.js, unmodified), then the engine and the module, in a context of their own whose
// window is its global; the hub is the test, posting to the page as 52in1's bridge does, on a virtual clock
const HUB_CLIENT = readFileSync(join(root, 'vendor/hub/session.js'), 'utf8');
const HUB_NAMES = ['Red Fox', 'Blue Otter', 'Green Heron', 'Gold Lynx'], HUB_COLORS = ['#e8443a', '#3b82f6', '#22c55e', '#f5b700'];
/** a page: o.search (the address: in a session by default), o.metas (the head's), o.noClient (no client at all), o.modules
 *  (the engine's: hub alone by default) */
function hubPage(o = {}) {
  let T = 0, id = 0; const timers = [], posts = [], lines = [], listeners = [];
  const later = (fn, ms = 0) => { timers.push({ id: ++id, at: T + Math.max(0, +ms || 0), fn }); return id; };
  const cancel = h => { const i = timers.findIndex(t => t.id === h); if (i >= 0) timers.splice(i, 1); };
  const parent = { postMessage: m => posts.push(JSON.parse(JSON.stringify(m))) }, say = (...a) => lines.push(a.map(String).join(' '));
  const sb = { console: { log: say, warn: say, error: say, info() {}, debug() {} }, parent, performance: { now: () => T }, setTimeout: later, clearTimeout: cancel,
    location: { search: o.search === undefined ? '?aihub=1&aihub-seed=42' : o.search, pathname: '/hub.html', hash: '' },
    addEventListener: (type, fn) => { if (type === 'message') listeners.push(fn); }, removeEventListener() {} };
  if (o.metas) sb.document = { querySelector: q => { const m = /name="([^"]+)"/.exec(q), v = m && o.metas[m[1]]; return v == null ? null : { getAttribute: () => v }; } };
  sb.window = sb; vm.createContext(sb);
  if (!o.noClient) vm.runInContext(HUB_CLIENT, sb, { filename: 'vendor/hub/session.js' });
  vm.runInContext(engineSource(o.modules || ['hub']), sb, { filename: 'engine and hub' });
  const flush = () => new Promise(r => setImmediate(r));
  const P = {
    E: sb.My3D2dge, sb, posts, lines, listeners, timers,
    get T() { return T; },
    /** the hub says something to the page */
    hub(type, m = {}) { for (const fn of listeners.slice()) fn({ source: parent, data: Object.assign({ aihub: 1, type }, m), origin: 'null' }); },
    welcome(m = {}) { const n = m.n || 2; delete m.n; P.hub('welcome', Object.assign({ me: 0, host: 0, mode: 'parallel', seed: 42, limitMs: 60000, round: 1, splash: true,
      players: HUB_NAMES.slice(0, n).map((name, i) => ({ id: i, name, color: HUB_COLORS[i] })),
      limits: { maxBytes: 16384, ratePerS: m.mode === 'ghost' ? 30 : 60, burst: m.mode === 'ghost' ? 60 : 120, bytesPerS: 327680, byteBurst: 655360 } }, m)); },
    /** ms of virtual time, timers firing in order (and the promises they settle between them) */
    async wait(ms) { const end = T + ms; for (;;) { await flush(); timers.sort((a, b) => a.at - b.at || a.id - b.id); const t = timers[0]; if (!t || t.at > end) break; timers.shift(); T = Math.max(T, t.at); t.fn(); } T = end; await flush(); },
    /** the page's main thread stalls: the clock jumps, the timers fire late */
    stall(ms) { T += ms; },
    /** sec seconds of a game's frames at hz (the clock, then the game's steps) */
    async play(game, hz, sec, each) { const n = Math.round(sec * hz); for (let i = 0; i < n; i++) { await P.wait(1000 / hz); if (game) game.advance(1 / hz); if (each) each(i); } },
    sent: type => posts.filter(m => m.type === type),
    warned: () => lines.filter(l => l.startsWith('[AIHub]'))
  };
  return P;
}
/** a headless game for a page: it keeps what its update saw of the jump key */
function hubGame(P, o = {}) {
  const game = new P.E.Game({ headless: true }), seen = [];
  game.start({ update(dt) { seen.push({ pressed: game.input.pressed('jump'), down: game.input.down('jump') }); if (o.update) o.update(dt); }, draw() {} });
  game.seen = seen; return game;
}
async function hubs() {
  console.log('\nE.Hub over 52in1\'s client (Node)');
  const name = s => `E.Hub: ${s}`, AIH = [];
  const done = P => AIH.push(...P.warned());
  // 1, 2. no client, and the client present but inactive (no ?aihub): inert, no hello, no listener, no timer
  for (const [what, o] of [['with no client', { noClient: true }], ['with the client inactive', { search: '' }]]) {
    const P = hubPage(o), game = hubGame(P); let connects = 0;
    if (P.sb.AIHub) { const c = P.sb.AIHub.connect; P.sb.AIHub.connect = (...a) => (connects++, c(...a)); }
    const S = P.E.Hub.join({ game, score: () => 1, state: () => ({ x: 1 }) }), off = S.on('end', () => {}); let joined = 'pending';
    S.joined.then(v => { joined = v; });
    await P.play(game, 60, 1);
    check(name(`${what}: an inert Session (nothing posted, no listener, no timer, every call safe)`), !P.E.Hub.active && !S.active && S.phase === 'off' && S.now === -Infinity && joined === null && !S.result({ score: 1 }) && !S.finish({ standings: [[0]] }) && !S.send({ a: 1 }) && !S.ready() && !S.answer('ready') && typeof off === 'function' && !S.others().length && !P.posts.length && !P.listeners.length && !P.timers.length && !connects && P.E.Hub.session === S,
      JSON.stringify({ phase: S.phase, joined, posts: P.posts.length, listeners: P.listeners.length, timers: P.timers.length, connects }));
    done(P);
  }
  // 3. rng: E.Hub.rng(label, seed), S.rng(label) and the client's AIHub.rng(label), 1,000 numbers each
  {
    let same = true, firstDiffers = false; const why = [];
    for (const seed of [0, 42, 0xdeadbeef]) {
      const P = hubPage(), S = P.E.Hub.join({ modes: 'parallel' }); P.welcome({ seed }); await P.wait(1);
      for (const label of ['', 'depths', 'build:hero', 'ünïcode →']) {
        const a = P.E.Hub.rng(label, seed), b = S.rng(label), c = P.sb.AIHub.rng(label), d = P.E.rng(P.E.Hub.seedOf(label, seed));
        for (let i = 0; i < 1000; i++) { const x = a(), y = b(), z = c(), w = d(); if (x !== y || x !== z || x !== w) { same = false; why.push(`${label}@${seed}#${i}`); break; } }
      }
      firstDiffers = firstDiffers || P.E.Hub.rng('depths', seed)() !== P.E.Hub.rng('depths', seed + 1)();
      done(P);
    }
    check(name('rng(label, seed), S.rng(label) and AIHub.rng(label) give the same 1,000 numbers (labels and seeds, 0 too)'), same && firstDiffers, why.join(', '));
  }
  // The play file has a client and the engine before it has the game. The early hello makes no promise about readiness.
  {
    const P = hubPage({ metas: { 'hub:multiplayer': 'ghost 2-4, shared-world co-op 2-4', 'hub:session-players': '2-4' } }), H = P.E.Hub;
    const sent = H.preconnect({ card: true }), second = H.preconnect(), hello = P.sent('hello')[0];
    P.welcome({ me: 1, mode: 'ghost' }); await P.wait(30);
    check(name('one early hello carries the head and card, without a game or a ready'), sent && !second && !H.session && hello?.card && hello.mode.join() === 'ghost,shared-world' && hello.seats.join() === '2,4' && !P.sent('ready').length);
    const S = H.join({ card: true, score: () => 0 }); await P.wait(30);
    const got = S.me === 1 && S.mode === 'ghost' && !P.sent('ready').length;
    S.ready(); S.ready(); await P.wait(1100);
    check(name('join takes the early welcome, only the loaded game reports ready once'), got && P.sent('ready').length === 1 && P.sent('hello').length === 1 && !H.preconnect());
    const alone = hubPage({ search: '' }); check(name('no early handshake outside a round'), !alone.E.Hub.preconnect() && !alone.posts.length);
  }
  // 4. the hello: the head's modes and seats
  {
    const A = hubPage({ metas: { 'hub:multiplayer': 'parallel 1-4, ghost 2-4, same-screen co-op 2', 'hub:session-players': '1-4', 'hub:session-mode': 'parallel' } }); A.E.Hub.join({});
    const B = hubPage({ metas: { 'hub:session-mode': 'race', 'hub:session-players': '2-3' } }); B.E.Hub.join({});
    const C = hubPage(); C.E.Hub.join({ modes: ['moments', 'co-op'], seats: [1, 2], card: true });
    const [a, b, c] = [A, B, C].map(P => P.sent('hello')[0] || {});
    check(name('the hello leaves at join with the head\'s modes and seats (hub:multiplayer\'s online modes, else hub:session-mode\'s, older tags read as round.js reads them)'),
      JSON.stringify(a.mode) === '["parallel","ghost"]' && JSON.stringify(a.seats) === '[1,4]' && a.v === 1 && b.mode === 'ghost' && JSON.stringify(b.seats) === '[2,3]' && JSON.stringify(c.mode) === '["moments","shared-world"]' && c.card === true && a.card === false,
      JSON.stringify([a, b, c].map(h => [h.mode, h.seats, h.card])));
    [A, B, C].forEach(done);
    // against 52in1's own reading (round.js modesOf): every online mode a head is dealt is named, its first one first.
    // hub:multiplayer naming moments alone still plays the session tag's mode (the README, Moments)
    const { modesOf } = await import(pathToFileURL(join(root, 'vendor/hub/round.js')).href), five = ['a', 'b', 'c', 'd', 'e'].map(id => `${id} reach 5 Get there`);
    const heads = [['parallel', 'moments 1-4', five], ['ghost', 'moments 2-4, same-screen co-op 2', five], ['parallel', 'moments 1-4', []], ['parallel', 'ghost 2-4, parallel 1-4', []],
      ['co-op', 'parallel 1-4, ghost 2-4, moments 1-4, shared-world co-op 2-4', five], ['ghost', '', []]];
    const wrong = [];
    for (const [tag, mp, moments] of heads) {
      const dealt = modesOf({ session: '1', sessionMode: tag, sessionPlayers: '1-4', multiplayer: mp || undefined, moments, tags: [] }).filter(m => ['parallel', 'ghost', 'moments', 'shared-world'].includes(m.where)).map(m => m.where);
      const H = hubPage({ metas: { 'hub:session-mode': tag, 'hub:multiplayer': mp || null, 'hub:session-players': '1-4' } }); H.E.Hub.join({});
      const said = [].concat(H.sent('hello')[0].mode); done(H);
      if (!dealt.every(m => said.includes(m)) || said[0] !== dealt[0]) wrong.push(`${tag} | ${mp}: dealt ${dealt}, hello ${said}`);
    }
    check(name('the hello names every mode round.js modesOf deals a head, its first first (moments alone in hub:multiplayer: the session tag\'s mode too)'), !wrong.length, wrong.join('; '));
  }
  // 5, 6. ready once and only after the welcome; the phases and the clock
  {
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game }); let plays = 0; S.on('play', () => plays++);
    const early = S.ready(); await P.play(game, 60, .5); const before = P.sent('ready').length, ph0 = S.phase, now0 = S.now;
    P.welcome(); await P.play(game, 60, .2); const after = P.sent('ready').length, ph1 = S.phase; S.ready(); await P.play(game, 60, .2);
    P.hub('start', { in: 3000 }); await P.play(game, 60, .05); const cd = S.now, ph2 = S.phase;
    await P.play(game, 60, 3); const ph3 = S.phase;
    check(name('ready() before the welcome posts nothing and goes with it, once; a second call posts nothing'), early && before === 0 && after === 1 && P.sent('ready').length === 1, `${before} ${after} ${P.sent('ready').length}`);
    check(name('the phases (joining, card, countdown, play) and the clock (-Infinity, about -3 after start { in: 3000 }, \'play\' once at 0)'), ph0 === 'joining' && now0 === -Infinity && ph1 === 'card' && ph2 === 'countdown' && cd < -2.9 && cd > -3 && ph3 === 'play' && S.playing && plays === 1, JSON.stringify({ ph0, ph1, ph2, ph3, cd, plays }));
    done(P);
  }
  // 7. the lock: a press in the 3-2-1 is dropped, a key held through it is down at GO, presses after a result
  // (lockAfterResult) and after the end are dropped, ahead of a game's 'input' hook made after the join
  {
    const P = hubPage(), game = hubGame(P), I = game.input, S = P.E.Hub.join({ game, lockAfterResult: true, score: () => 1 }), hooked = [];
    game.hook('input', () => hooked.push(I.pressed('jump')));
    P.welcome(); await P.play(game, 60, .2); S.ready(); await P.play(game, 60, .1);
    P.hub('start', { in: 3000 }); await P.play(game, 60, 1);
    const k0 = game.seen.length; I.press('KeyZ'); await P.play(game, 60, .2); const inCount = game.seen.slice(k0), hookIn = hooked.slice(-12);
    await P.play(game, 60, 2); const atGo = game.seen.slice(-3);
    I.release('KeyZ'); await P.play(game, 60, .1); const k1 = game.seen.length; I.press('KeyZ'); await P.play(game, 60, .05); I.release('KeyZ'); const inPlay = game.seen.slice(k1);
    await P.play(game, 60, .1); S.result({ score: 5 }); const k2 = game.seen.length; I.press('KeyZ'); await P.play(game, 60, .1); I.release('KeyZ'); const afterResult = game.seen.slice(k2);
    P.hub('end', { reason: 'finished', standings: [[0, 1]] }); const k3 = game.seen.length; I.press('KeyZ'); game.advance(.1); const afterEnd = game.seen.slice(k3);
    check(name('the input lock: a press in the 3-2-1 dropped, held through it down at GO; one in play counts; after a result (lockAfterResult) and after the end dropped'),
      inCount.every(s => !s.pressed) && inCount.some(s => s.down) && atGo.every(s => s.down && !s.pressed) && inPlay.some(s => s.pressed) && afterResult.every(s => !s.pressed) && afterEnd.every(s => !s.pressed),
      JSON.stringify({ inCount: inCount.some(s => s.pressed), atGo, inPlay: inPlay.some(s => s.pressed), afterResult: afterResult.some(s => s.pressed), afterEnd: afterEnd.some(s => s.pressed) }));
    check(name('the lock runs ahead of a game\'s own \'input\' hook made after the join'), hookIn.length && hookIn.every(x => !x), JSON.stringify(hookIn));
    done(P);
  }
  // 8. progress: once a second of play at 30, 60 and 144 Hz, labels cut to 24; none before play, after a result or
  // after time-up; none in moments or a shared world
  for (const hz of [30, 60, 144]) {
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, score: () => ({ score: Math.max(0, Math.round(S.now * 10)), label: 'Depth 3 · 41 kills and a long tail' }) });
    P.welcome(); await P.play(game, hz, .2); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, hz, 2.9);
    const before = P.sent('progress').length; await P.play(game, hz, .1 + 10); const ten = P.sent('progress').length;
    S.result({ score: 7 }); await P.play(game, hz, 2.5); const res = P.sent('progress').length;
    check(name(`progress at ${hz} Hz: 10 or 11 in 10 s of play, none in the 3-2-1 or after a result, labels of 24 at most`), before === 0 && ten >= 10 && ten <= 11 && res === ten && P.sent('progress').every(p => p.label.length <= 24), `${before} ${ten} ${res}`);
    done(P);
  }
  for (const mode of ['moments', 'shared-world', 'ghost']) {
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, score: () => 3 });
    P.welcome({ mode, moment: mode === 'moments' ? 'reach-edge' : undefined }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 5);
    const n = P.sent('progress').length; P.hub('time-up', { graceMs: 5000 }); await P.play(game, 60, 3);
    check(name(`progress in ${mode}: ${mode === 'ghost' ? 'some in play, none after time-up' : 'none'}`), mode === 'ghost' ? n > 0 && P.sent('progress').length === n : n === 0 && P.sent('progress').length === 0, `${n} ${P.sent('progress').length}`);
    done(P);
  }
  // 9. result: once; refused before start; a time of 0 is no time; nothing finite, nothing posted; moments' won and time;
  // what is not JSON left out with no warning from the client
  {
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game });
    const pre = S.result({ score: 1 }); P.welcome(); await P.play(game, 60, .1); const card = S.result({ score: 1 });
    S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.2);
    const none = S.result({ time: -1 }), zero = S.result({ time: 0, score: 5 }), again = S.result({ score: 6 });
    const r = P.sent('result');
    check(name('result: refused before the welcome and before start; { time: -1 } posts nothing; { time: 0, score: 5 } the score alone; once'), !pre && !card && !none && zero && !again && r.length === 1 && r[0].score === 5 && !('time' in r[0]) && S.reported && S.outcome.score === 5, JSON.stringify(r));
    done(P);
    const M = hubPage(), mg = hubGame(M), SM = M.E.Hub.join({ game: mg }); M.welcome({ mode: 'moments', moment: 'reach-edge' }); SM.ready(); M.hub('start', { in: 3000 }); await M.play(mg, 60, 4.5);
    const cyc = {}; cyc.self = cyc; SM.result({ won: 1, stats: cyc, awards: [{ title: 'Quick', detail: 'under 2 s' }] }); const mr = M.sent('result')[0] || {};
    check(name('a moment\'s result: won made true, the time filled in (ms of play), a field that is not JSON left out, no client warning'), mr.won === true && Number.isFinite(mr.time) && Math.abs(mr.time - 1500) < 60 && !('stats' in mr) && mr.awards.length === 1 && !M.warned().length, JSON.stringify(mr));
    done(M);
    const A = hubPage(), ag = hubGame(A), SA = A.E.Hub.join({ game: ag }); A.welcome({ mode: 'moments', moment: 'collect' }); SA.ready(); A.hub('start', { in: 3000 }); await A.play(ag, 60, 4);
    SA.result({ score: 12, target: 10, label: 'gems' }); const ar = A.sent('result')[0] || {};
    check(name('a Most challenge reports a score, target and label with no won'), ar.score === 12 && ar.target === 10 && ar.label === 'gems' && !('won' in ar), JSON.stringify(ar));
    done(A);
  }
  // 10. finish: a non-host refused with no post and no warning; the host refused in the 3-2-1; standings made whole
  {
    const H = hubPage(), hg = hubGame(H), SH = H.E.Hub.join({ game: hg }); H.welcome({ mode: 'shared-world', n: 3 }); SH.ready(); H.hub('start', { in: 3000 }); await H.play(hg, 60, 1);
    const early = SH.finish({ standings: [[0, 1, 2]] }); await H.play(hg, 60, 2.1);
    const ok = SH.finish({ standings: [[2, 9], [2, 0]], scores: { 0: 3, 2: 5 }, won: true }), f = H.sent('finish');
    const N = hubPage(), ng = hubGame(N), SN = N.E.Hub.join({ game: ng }); N.welcome({ mode: 'shared-world', n: 3, me: 1 }); SN.ready(); N.hub('start', { in: 3000 }); await N.play(ng, 60, 3.2);
    const lines0 = N.lines.length, non = SN.finish({ standings: [[0, 1, 2]] });
    check(name('finish: the host\'s once play has begun (refused in the 3-2-1), standings made whole ([[2, 9], [2, 0]] of three is [[2], [0], [1]]); a non-host refused with no post and no warning'),
      !early && ok && f.length === 1 && JSON.stringify(f[0].standings) === '[[2],[0],[1]]' && f[0].won === true && f[0].scores[2] === 5 && !non && !N.sent('finish').length && N.lines.length === lines0,
      JSON.stringify({ early, ok, f, non, lines: N.lines.slice(lines0) }));
    [H, N].forEach(done);
  }
  // 11. time-up: the report is posted in the same task (no timer advanced): the game's handlers first; a handler that
  // reports is the one post; a throwing final still sends the default; a shared world's host finishes
  {
    const cases = [];
    for (const [what, o, mode] of [['the default (the last score)', {}, 'parallel'], ['a handler that reports', { handler: true }, 'parallel'], ['a final that throws', { final: () => { throw new Error('test'); } }, 'ghost'],
      ['a moment\'s final', { final: () => ({ won: true }) }, 'moments'], ['a shared world\'s host', {}, 'shared-world']]) {
      const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, score: () => 42, final: o.final }); let order = [];
      if (o.handler) S.on('time-up', () => { order.push('handler'); S.result({ score: 99 }); });
      P.welcome({ mode, moment: mode === 'moments' ? 'survive-it' : undefined }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 4.5);
      const n0 = P.posts.length; P.hub('time-up', { graceMs: 5000 }); const now = P.posts.slice(n0).filter(m => m.type === 'result' || m.type === 'finish');
      await P.play(game, 60, .5); const later = P.posts.slice(n0).filter(m => m.type === 'result' || m.type === 'finish');
      const want = { 'the default (the last score)': r => r.score === 42, 'a handler that reports': r => r.score === 99, 'a final that throws': r => r.score === 42, 'a moment\'s final': r => r.won === true && r.time > 0, 'a shared world\'s host': r => JSON.stringify(r.standings) === '[[0,1]]' }[what];
      cases.push([what, now.length === 1 && later.length === 1 && want(now[0]) && S.phase === 'grace' && S.timeUp === 5, JSON.stringify(now)]);
      done(P);
    }
    check(name('time-up answered in the same task: ' + cases.map(c => c[0]).join(', ')), cases.every(c => c[1]), cases.filter(c => !c[1]).map(c => c[0] + ' ' + c[2]).join('; '));
  }
  // 12. the end: the game's handlers once, then the music stops, the sound mutes, input clears, game.stop(); nothing
  // posted after it, send refused
  {
    const P = hubPage(), game = hubGame(P), A = game.audio; let stops = 0, musics = 0, ends = 0; const stop = game.stop.bind(game); game.stop = () => (stops++, stop());
    const sm = A.stopMusic.bind(A); A.stopMusic = (...a) => (musics++, sm(...a));
    const S = P.E.Hub.join({ game, state: () => ({ x: 1 }) }); S.on('end', () => ends++);
    P.welcome({ mode: 'ghost' }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 4); game.input.press('KeyZ'); await P.play(game, 60, .1);
    P.hub('end', { reason: 'finished', standings: [[0], [1]] }); const n = P.posts.length; P.hub('end', { reason: 'void' });
    await P.wait(2000); game.advance(.5);
    check(name('the end: its handlers once; music stopped, sound muted, input cleared, game.stop(); nothing posted after, send refused'), ends === 1 && musics >= 1 && A.muted === true && !game.input.held.size && stops === 1 && P.posts.length === n && !S.send({ a: 1 }) && !S.result({ score: 1 }) && S.phase === 'over' && S.ended === 'finished' && JSON.stringify(S.standings) === '[[0],[1]]',
      JSON.stringify({ ends, musics, muted: A.muted, held: game.input.held.size, stops, after: P.posts.length - n, ended: S.ended }));
    done(P);
  }
  // 12b. an end that comes while the game's boot still runs: the boot starts the loop as it ends, so game.stop() again then
  {
    const P = hubPage(), game = new P.E.Game({ headless: true }); let stops = 0, rel = null; const stop = game.stop.bind(game); game.stop = () => (stops++, stop());
    game.start({ scenes: { a: { update() {}, draw() {} } }, scene: 'a', boot: { steps: [['wait', () => new Promise(r => { rel = r; })]] } });
    P.E.Hub.join({ game }); P.welcome(); await P.wait(10);
    P.hub('end', { reason: 'void' }); const before = { stops, scene: game.sceneName }; rel(); await P.wait(10);
    check(name('an end during the boot: game.stop() at once and again once the boot has started the loop'), before.stops === 1 && !before.scene && stops === 2 && game.sceneName === 'a',
      JSON.stringify({ before, stops, scene: game.sceneName }));
    done(P);
  }
  // 13. the stream: 30 frames a second in ghost at 24, 30, 60, 120 and 144 Hz, and across a 300 ms stall; none in
  // parallel or moments; nothing refused, no client warning
  {
    const out = [];
    for (const hz of [24, 30, 60, 120, 144]) {
      const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, state: b => ({ x: Math.round(S.now * 100) / 100, n: b.n }) });
      P.welcome({ mode: 'ghost' }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, hz, 3.5);
      const a = P.sent('send').length; await P.play(game, hz, 3); const b = P.sent('send').length;
      await P.play(game, hz, 1); P.stall(300); await P.play(game, hz, 2 - .3 + (1 / hz) * 0); const c = P.sent('send').length;
      out.push({ hz, steady: (b - a) / 3, stalled: (c - b) / 3, refused: S.stats.refused, reliable: P.sent('send').some(m => m.reliable) });
      done(P);
    }
    check(name('ghost frames: 30 ± 1 a second at 24, 30, 60, 120 and 144 Hz, and over 3 s with a 300 ms stall; unreliable; nothing refused'), out.every(r => Math.abs(r.steady - 30) <= 1 && Math.abs(r.stalled - 30) <= 1 && !r.refused && !r.reliable), JSON.stringify(out));
    for (const mode of ['parallel', 'moments']) {
      const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, state: () => ({ x: 1 }) }); P.welcome({ mode }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 5);
      check(name(`${mode}: no frames, and send refused`), !P.sent('send').length && !S.send({ a: 1 }), String(P.sent('send').length));
      done(P);
    }
  }
  // 14. sizes and one-offs: one over 16 KB refused here (no client warning); an unreliable frame over 1,100 B warns once;
  // a ghost's one-off rides in a frame (the rate unchanged) and arrives as its data alone; a shared world's goes at once
  // within its reserve, then waits in order
  {
    const P = hubPage(), game = hubGame(P), big = 'x'.repeat(1500), S = P.E.Hub.join({ game, state: () => ({ x: 1, pad: S.now > 1 && S.now < 2 ? big : '' }) });
    P.welcome({ mode: 'ghost', n: 3 }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.5);
    const huge = S.send({ s: 'x'.repeat(16385) }), a = P.sent('send').length, one = S.send({ hi: 'there' }, { to: 2 }), all = S.send([1, 2, 3]);
    await P.play(game, 60, 1); const b = P.sent('send').length, rode = P.sent('send').filter(m => m.data.e), packets = P.lines.filter(l => /several packets/.test(l)).length;
    await P.play(game, 60, 1.5);
    const R = hubPage(), rg = hubGame(R), SR = R.E.Hub.join({ game: rg }), got = [];
    SR.on('message', (d, from) => got.push([d, from])); R.welcome({ mode: 'ghost', n: 3, me: 2 }); SR.ready(); R.hub('start', { in: 3000 }); await R.play(rg, 60, .5);
    for (const m of rode) R.hub('message', { from: 0, data: m.data });
    await R.play(rg, 60, .1);
    check(name('a ghost\'s one-offs ride in frames (reliable then; the rate unchanged), addressed ones only to their player, the data alone; 16,385 B refused here, quietly'), !huge && one && all && Math.abs(b - a - 30) <= 1 && rode.length >= 1 && rode.every(m => m.reliable) && JSON.stringify(got) === '[[{"hi":"there"},0],[[1,2,3],0]]' && !P.warned().length,
      JSON.stringify({ huge, one, all, perS: b - a, rode: rode.length, got }));
    const loose = P.sent('send').filter(m => !m.reliable);
    check(name('a state over one packet warns once and goes as a beat, every unreliable frame within 1,100 B'), packets === 1 && loose.every(m => JSON.stringify(m.data).length <= 1100) && loose.some(m => !('d' in m.data)), String(packets));
    // the ride within 16 KB: two one-offs of 9 KB in one tick go in two frames running, eight of 2.1 KB in two (seven,
    // then one), each with its state, none over maxBytes, the rate held; a state that takes more than b.bytes leaves it lets
    // a 9 KB one-off through in a beat; everything arrives, in order, and the client never speaks
    const rides = [];
    for (const [what, sizes, fat] of [['two of 9 KB', [9000, 9000], false], ['eight of 2.1 KB', Array(8).fill(2100), false], ['one of 9 KB beside an 8 KB state (over 16 KB together)', [9000], true]]) {
      const G = hubPage(), gg = hubGame(G), SG = G.E.Hub.join({ game: gg, score: () => 1, state: () => ({ a: 1, x: Math.round(SG.now * 100), pad: fat ? 'p'.repeat(8000) : '' }) });
      G.welcome({ mode: 'ghost', n: 2 }); SG.ready(); G.hub('start', { in: 3000 }); await G.play(gg, 60, 3.5);
      const g0 = G.sent('send').length, ok = sizes.map((n, i) => SG.send({ i, pad: 'z'.repeat(n) }));
      await G.play(gg, 60, 2); const fr = G.sent('send').slice(g0), withE = fr.map((m, j) => m.data.e ? j : -1).filter(j => j >= 0);
      const longest = Math.max(...fr.map(m => JSON.stringify(m.data).length)), Rv = hubPage(), rg2 = hubGame(Rv), SRv = Rv.E.Hub.join({ game: rg2 }), got = [];
      SRv.on('message', d => got.push(d.i)); Rv.welcome({ mode: 'ghost', n: 2, me: 1 }); SRv.ready(); Rv.hub('start', { in: 3000 }); await Rv.play(rg2, 60, .5);
      for (const m of fr) Rv.hub('message', { from: 0, data: m.data });
      await Rv.play(rg2, 60, .1);
      rides.push({ what, ok: ok.every(Boolean), frames: fr.length / 2, withE, per: withE.map(j => fr[j].data.e.length), states: withE.filter(j => 'd' in fr[j].data).length, got, longest, refused: SG.stats.refused, lines: G.warned().length + Rv.warned().length });
      [G, Rv].forEach(done);
    }
    const [r9, r2, rf] = rides;
    check(name('a ghost\'s one-offs ride within 16 KB: two of 9 KB in two frames running, eight of 2.1 KB in two (seven, then one), each beside its state; one beside an 8 KB state in a beat; all received in order, 30 frames a second, no [AIHub] line'),
      rides.every(r => r.ok && Math.abs(r.frames - 30) <= 1 && r.longest <= 16384 && !r.refused && !r.lines && r.got.join() === [0, 1, 2, 3, 4, 5, 6, 7].slice(0, r === r2 ? 8 : r === r9 ? 2 : 1).join())
        && r9.withE.length === 2 && r9.withE[1] === r9.withE[0] + 1 && r9.states === 2 && r2.per.join() === '7,1' && r2.withE[1] === r2.withE[0] + 1 && r2.states === 2 && rf.withE.length === 1 && rf.states === 0,
      JSON.stringify(rides));
    const W = hubPage(), wg = hubGame(W), SW = W.E.Hub.join({ game: wg, state: () => ({ i: 1 }) }); W.welcome({ mode: 'shared-world', n: 2, me: 1 }); SW.ready(); W.hub('start', { in: 3000 }); await W.play(wg, 60, 3.5);
    const w0 = W.sent('send').filter(m => m.data.h === 'm').length; let yes = 0, no = 0;
    for (let i = 0; i < 160; i++) (SW.send({ i }, { to: 0 }) ? yes++ : no++);
    const at = W.sent('send').filter(m => m.data.h === 'm').length - w0; await W.play(wg, 60, 3); const all2 = W.sent('send').filter(m => m.data.h === 'm');
    const order = all2.map(m => m.data.d.i), frames = W.sent('send').filter(m => m.data.h === 's' && m.to === 0).length;
    check(name('a shared world\'s one-offs: at once while the bucket keeps the next second of frames, then in order (64 wait at most); its frames go to the host'), at > 50 && at < 100 && yes === at + 64 && no === 160 - yes && all2.length === yes && order.every((v, i) => v === i) && !SW.stats.refused && frames > 150 && !W.warned().length,
      JSON.stringify({ at, yes, no, sent: all2.length, refused: SW.stats.refused, frames }));
    const looseOne = { reliable: false }, edge = 'é'.repeat(530) + '界😀', fits = SW.send(edge, looseOne), over = SW.send(edge + 'é'.repeat(10), looseOne);
    check(name('a shared world\'s unreliable one-off must fit in a packet as UTF-8 with its envelope, the same data goes reliably'), fits && !over && SW.send(edge + 'é'.repeat(10)) && W.E.Hub.bytes(edge) === Buffer.byteLength(edge), JSON.stringify({ fits, over }));
    [P, R, W].forEach(done);
  }
  // 15. Track: exact at frame times, the midpoint, angles the short way, an area change holds the older frame, frames out
  // of order slot in and a repeat is dropped, carried on for ahead then held, lag the 90th percentile; view eases a late
  // frame's correction in over .1 s and snaps past snap
  {
    const Tr = P => new P.E.Hub.Track({ angles: ['f'], area: 'a', keep: 5 }), P = hubPage(), E2 = P.E;
    const t = Tr(P); t.push(0, { a: 1, x: 0, f: 3 }); t.push(1, { a: 1, x: 10, f: -3 }); t.push(2, { a: 2, x: 50, f: 0 });
    const ok1 = t.at(0).x === 0 && t.at(1).x === 10 && t.at(.5).x === 5 && Math.abs(Math.abs(t.at(.5).f) - Math.PI) < .01 && t.at(1.5).x === 10 && t.at(1.5).a === 1 && t.at(2).a === 2;
    const o = Tr(P); o.push(0, { x: 0 }); o.push(1, { x: 10 }); const slot = o.push(.5, { x: 99 }), dup = o.push(.5, { x: 1 });
    const v = new E2.Hub.Track(); v.push(0, { x: 0, vx: 10 }); v.push(1, { x: 10, vx: 10 }); const m = new E2.Hub.Track(); m.push(0, { x: 0 }); m.push(1, { x: 10 });
    const ok2 = slot && !dup && o.at(.5).x === 99 && Math.abs(v.at(1.1).x - 11) < 1e-9 && Math.abs(v.at(1.5).x - 12) < 1e-9 && v.at(9).x === 12 && Math.abs(m.at(1.1).x - 11) < 1e-9;
    const L = new E2.Hub.Track(); for (let i = 0; i < 80; i++) L.push(i, { x: i }, i + (i % 20) / 100);
    const ok3 = Math.abs(L.lag - .17) < 1e-9 && L.frames.length === 2 && L.frames[0].t === 78;   // (the 54th of the last 60; a second of frames kept)
    // a dot at 30 a second sent 30 times a second, arriving .15 s late, drawn at 60 Hz; its frames stop for .45 s, then come again
    const g = new E2.Hub.Track(), steps = []; let k = 0;
    for (let f = 0; f <= 60 * 6; f++) {
      const now = f / 60;
      while (k / 30 + .15 <= now + 1e-9) { const ts = k / 30; if (!(ts > 2 && ts < 2.45)) g.push(ts, { x: 30 * ts }, ts + .15, k); k++; }
      if (now > .5) steps.push(g.view(now).x);
    }
    const d = steps.slice(1).map((x, i) => x - steps[i]), step = 30 / 60;
    const ok4 = d.every(x => x > -1e-9 && x < step * 3.01) && d.filter(x => x < step * .5).length < 12;
    const s = new E2.Hub.Track(); for (let i = 0; i < 10; i++) s.push(i / 10, { x: i }, i / 10 + .1); const before = s.view(1.2).x; s.push(1, { x: 500 }, 1.1); s.push(1.1, { x: 501 }, 1.2); const after = s.view(1.25).x;
    check(name('Track: frame times, midpoints and angles; an area change held; out of order slotted, a repeat dropped; carried on along vel or the last motion for ahead, then held; lag the 90th percentile'), ok1 && ok2 && ok3, JSON.stringify({ ok1, ok2, ok3, lag: L.lag }));
    // A burst of late frames while a busy page paints a new place. Keep measuring the whole delay, but use the
    // track's own carry past the newest before holding all motion that far back.
    const J = new E2.Hub.Track(); for (let i = 0; i < 60; i++) J.push(i / 30, { x: i * 2, vx: 60 }, i / 30 + (i < 51 ? .18 : .46));
    const xj = J.view(2.5).x;
    check(name('Track: a short backlog counts towards lag without delaying the picture by the whole backlog'), Math.abs(J.lag - .46) < 1e-8 && xj > 2.1 * 60 && xj <= 118 + .2 * 60, JSON.stringify({ lag: J.lag, x: xj }));
    check(name('Track.view: a dot drawn at 60 Hz never steps back or past three frames\' travel when its frames stop for .45 s and come again; a jump past snap is not eased'), ok4 && before < 20 && after > 400, JSON.stringify({ min: Math.min(...d), max: Math.max(...d), slow: d.filter(x => x < step * .5).length, before, after }));
    done(P);
  }
  // 16. the card: answer() only with join's card, from the first card event until start; Enter held across ticks
  // answers once
  {
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, card: true });
    const N = hubPage(), S2 = N.E.Hub.join({});
    P.welcome(); N.welcome(); await P.wait(10); S.ready(); S2.ready(); await P.play(game, 60, .2);
    const none = S2.answer('ready'), first = S.answer('ready');
    P.hub('card', { left: 9000, paused: false, starting: false, ready: [], asking: 0, asked: false }); await P.play(game, 60, .1);
    game.input.press('Enter'); await P.play(game, 60, .3); game.input.release('Enter'); await P.play(game, 60, .1);
    const bad = S.answer('later'), a0 = P.sent('answer').length; P.hub('start', { in: 3000 }); await P.play(game, 60, .1); const late = S.answer('more');
    check(name('the game\'s own card: answer() refused without card: true, before the first card, after start; Enter held across ticks answers ready once'), !none && !first && !bad && !late && a0 === 1 && P.sent('answer')[0].answer === 'ready' && P.sent('answer').length === 1 && S.card && S.card.left === 9000 && !P.warned().length,
      JSON.stringify({ none, first, bad, late, answers: P.sent('answer') }));
    [P, N].forEach(done);
  }
  // 17, 18. a leave: the seat's left set, its Track dropped, others() without it; a host leaving parallel changes nothing;
  // an event this module doesn't know passes to AIHub.on
  {
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, state: () => ({ a: 1, x: 0 }) }), left = [], foo = [];
    S.on('leave', e => left.push(e)); S.on('foo', d => foo.push(d));
    P.welcome({ mode: 'ghost', n: 3 }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.2);
    for (let i = 0; i < 20; i++) { for (const from of [1, 2]) P.hub('message', { from, data: { h: 's', t: Math.round(S.now * 1000), n: i, d: { a: from === 2 ? 2 : 1, x: i } } }); await P.play(game, 60, 1 / 30); }
    const before = S.others(1).map(x => x.id).join(), anyArea = S.others().length;
    P.hub('leave', { id: 2, reason: 'left' }); P.hub('foo', { bar: 1 }); await P.play(game, 60, .1);
    const after = S.others().map(x => x.id).join();
    check(name('a leave: the seat\'s left set, its Track dropped, others() without it (others(area) by the frames\' area); an unknown event passes to AIHub.on'),
      before === '1' && anyArea === 2 && after === '1' && S.players[2].left === 'left' && S.track(2) === null && left.length === 1 && left[0].id === 2 && foo.length === 1 && foo[0].bar === 1, JSON.stringify({ before, anyArea, after, left, foo }));
    done(P);
    const H = hubPage(), hg = hubGame(H), SH = H.E.Hub.join({ game: hg, score: () => 5 }); H.welcome({ me: 1, host: 0 }); SH.ready(); H.hub('start', { in: 3000 }); await H.play(hg, 60, 4);
    H.hub('leave', { id: 0, reason: 'left' }); await H.play(hg, 60, 1.5); const res = SH.result({ score: 3 });
    check(name('the host leaving a parallel round changes nothing (progress goes on, the result is taken)'), res && SH.phase === 'play' && H.sent('progress').length >= 2 && H.sent('result').length === 1, JSON.stringify({ res, phase: SH.phase }));
    done(H);
  }
  // 20. a local round: the welcome at once, start .5 s after ready(), time-up at the limit, the end after the grace;
  // S.rng is E.Hub.rng's; nothing posted
  {
    const P = hubPage({ search: '' }), game = hubGame(P), S = P.E.Hub.join({ game, score: () => 1, local: { seed: 7, limit: 10 } }), ev = [];
    for (const e of ['start', 'play', 'time-up', 'end']) S.on(e, () => ev.push(e + '@' + Math.round(P.T / 100) / 10));
    await P.play(game, 60, .2); const ph0 = S.phase; S.ready(); await P.play(game, 60, 20);
    const same = S.rng('x')() === P.E.Hub.rng('x', 7)();
    check(name('a local round: the welcome at once, start .5 s after ready(), play 3 s later, time-up at the limit, the end after the grace; S.rng as E.Hub.rng(label, seed); nothing posted'),
      S.local && S.active && ph0 === 'card' && ev.join() === 'start@0.7,play@3.7,time-up@13.7,end@18.7' && S.phase === 'over' && same && S.outcome && S.outcome.score === 1 && !P.posts.length,
      JSON.stringify({ ph0, ev, outcome: S.outcome }));
    done(P);
  }
  // 21. events kept before a handler come first: two one-offs queued, a handler attached, a third before the queue is
  // drained; then the loop left running after the end (stopOnEnd false) takes no key; a game with no score() in ghost
  // still reports progress (0, and a warning); a rate under 30 is raised to the hub's 30 (and a warning)
  {
    const Q = hubPage(), qg = hubGame(Q), SQ = Q.E.Hub.join({ game: qg }), got = [];
    Q.welcome({ mode: 'shared-world', me: 1, host: 0 }); await Q.play(qg, 60, .2);
    Q.hub('message', { from: 0, data: { h: 'm', d: 1 } }); Q.hub('message', { from: 0, data: { h: 'm', d: 2 } });
    SQ.on('message', d => got.push(d)); Q.hub('message', { from: 0, data: { h: 'm', d: 3 } }); const sync = got.length;
    await Q.wait(10); Q.hub('message', { from: 0, data: { h: 'm', d: 4 } });
    check(name('events kept before a handler attached are delivered first, in order, then what came meanwhile (as the client does)'), sync === 0 && got.join() === '1,2,3,4', JSON.stringify({ sync, got }));
    done(Q);
    const P = hubPage(), game = hubGame(P), S = P.E.Hub.join({ game, stopOnEnd: false, state: () => ({ x: 1 }), rate: 20 });
    P.welcome({ mode: 'ghost' }); await P.play(game, 60, .2); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.5);
    const a = P.sent('send').length; await P.play(game, 60, 3); const perS = (P.sent('send').length - a) / 3, prog = P.sent('progress');
    P.hub('end', { reason: 'finished', standings: [[0], [1]] }); await P.play(game, 60, .1);
    const k = game.seen.length; game.input.press('KeyZ'); await P.play(game, 60, .2); const after = game.seen.slice(k);
    const warns = ['no score()', 'rate 20 was raised'].map(w => P.lines.filter(l => l.includes(w)).length);
    check(name('with stopOnEnd false the loop runs on after the end and takes no key (none pressed, none down)'), after.length >= 10 && after.every(s => !s.pressed && !s.down) && S.phase === 'over', JSON.stringify({ n: after.length, down: after.some(s => s.down), pressed: after.some(s => s.pressed) }));
    check(name('ghost with no score(): progress all the same (0), and one warning; rate 20 raised to 30 a second, and one warning'), prog.length >= 3 && prog.every(p => p.score === 0) && Math.abs(perS - 30) <= 1 && warns.join() === '1,1',
      JSON.stringify({ progress: prog.length, scores: [...new Set(prog.map(p => p.score))], perS, warns }));
    done(P);
  }
  // 22. a local round's card (join's card and local.card), all on E.Hub's own clock: none before ready(); the first at
  // it (6 s left, no one ready); T at 1 s asks for more (10 s more), again at 1.5 s takes it back (two answers, one each);
  // Enter at 2 s readies this seat, the stand-ins at 3 s and 5 s; then the starting card (left null), the start .5 s
  // later, play 3 s after it, and no answer after the start. A round of one: T pauses it (left null, nothing drained in
  // 2 s), again and it runs on; Triangle asks and Cross readies. Without join's card: no card, the start .5 s after
  // ready(). A server's copy answers nothing (Enter posts none). Nothing posted by a local round
  {
    const at = (P, t0) => +((P.T - t0) / 1000).toFixed(2), tap = async (P, game, code) => { game.input.press(code); await P.play(game, 60, .1); game.input.release(code); await P.play(game, 60, .05); };
    const P = hubPage({ search: '' }), game = hubGame(P), S = P.E.Hub.join({ game, card: true, moreKeys: ['KeyT'], score: () => 1, local: { seed: 7, players: 3, card: 6 } });
    const cards = [], ev = [], said = { ready: 0, more: 0 }; let t0 = 0;
    S.on('card', e => cards.push(Object.assign({ at: at(P, t0) }, JSON.parse(JSON.stringify(e)))));
    for (const e of ['start', 'play']) S.on(e, () => ev.push(e + '@' + at(P, t0)));
    const a0 = S._c.answer; S._c.answer = w => { said[w]++; return a0(w); };   // (what reached the local round)
    await P.play(game, 60, .2); const before = cards.length;
    t0 = P.T; S.ready();
    const until = s => P.play(game, 60, s - (P.T - t0) / 1000);
    await until(1); await tap(P, game, 'KeyT'); const asked = cards.at(-1);
    await until(1.5); await tap(P, game, 'KeyT'); const back = cards.at(-1);
    await until(2); await tap(P, game, 'Enter'); const mine = cards.at(-1);
    await until(9); const late = S.answer('more');
    const firstAt = (f) => (cards.find(f) || {}).at, rd = c => c.ready.join();
    const got = { before, first: cards[0], asked: asked && [asked.asked, asked.left], back: back && [back.asked, back.left], mine: mine && rd(mine), one: firstAt(c => rd(c) === '0,1'), two: firstAt(c => rd(c) === '0,1,2'), starting: cards.filter(c => c.starting).map(c => [c.at, c.left]), ev, said, late, phase: S.phase };
    check(name('a local round\'s card on E.Hub\'s clock: the first at ready(); T asks (10 s more) and takes it back, one answer each; Enter readies; the stand-ins at 3 s and 5 s; the starting card, the start .5 s later, play 3 s after; none after start'),
      before === 0 && cards[0].at === 0 && cards[0].left === 6000 && !cards[0].ready.length && !cards[0].asked && !cards[0].paused && got.asked[0] === true && got.asked[1] > 14800 && got.asked[1] <= 15000 && got.back[0] === false && Math.abs(got.back[1] - got.asked[1] + 500) < 60
      && got.mine === '0' && Math.abs(got.one - 3) <= .03 && Math.abs(got.two - 5) <= .03 && got.starting.length === 1 && got.starting[0][0] === got.two && got.starting[0][1] === null
      && ev.length === 2 && Math.abs(parseFloat(ev[0].split('@')[1]) - 5.5) <= .05 && Math.abs(parseFloat(ev[1].split('@')[1]) - 8.5) <= .05 && said.more === 2 && said.ready === 1 && late === false && !P.posts.length,
      JSON.stringify(got));
    done(P);
    // a round of one: T pauses it, again and it runs on; Triangle asks, Cross readies (and so it starts)
    const O = hubPage({ search: '' }), og = hubGame(O), SO = O.E.Hub.join({ game: og, card: true, moreKeys: ['KeyT'], local: { seed: 3, card: 6 } }), oc = [];
    SO.on('card', e => oc.push(JSON.parse(JSON.stringify(e))));
    await O.play(og, 60, .2); const o0 = O.T; SO.ready();
    await O.play(og, 60, .5); await tap(O, og, 'KeyT'); const held = oc.at(-1);
    await O.play(og, 60, 2); const still = oc.at(-1), quiet = oc.length;
    await tap(O, og, 'KeyT'); const runs = oc.at(-1);
    await tap(O, og, 'Pad3'); const pad3 = oc.at(-1);
    await tap(O, og, 'Pad0'); await O.play(og, 60, .1); const pad0 = oc.find(c => c.ready.join() === '0'), go = oc.at(-1);
    const so = { held, still: still === held, quiet, runs, pad3, pad0, go, secs: +((O.T - o0) / 1000).toFixed(2) };
    check(name('a local round of one: T pauses its card (left null, nothing drained in 2 s), T again runs it on from where it was; Triangle asks, Cross readies and it starts'),
      held.paused && held.left === null && held.asked && still === held && runs && !runs.paused && !runs.asked && Math.abs(runs.left - (6000 - 517 + 10000)) < 60 && pad3 && pad3.asked && pad3.paused && pad0 && !pad0.asked && go.starting && go.left === null && !O.posts.length,
      JSON.stringify(so));
    done(O);
    // without join's card: the same local round has no card, and starts .5 s after ready()
    const N = hubPage({ search: '' }), ng = hubGame(N), SN = N.E.Hub.join({ game: ng, score: () => 1, local: { seed: 7, players: 3, card: 6 } }), nc = [], ns = [];
    SN.on('card', e => nc.push(e)); SN.on('start', () => ns.push(+((N.T - n0) / 1000).toFixed(2)));
    await N.play(ng, 60, .2); const n0 = N.T; SN.ready(); await N.play(ng, 60, 1);
    check(name('a local round without join\'s card: no card event, the start .5 s after ready()'), !nc.length && ns.length === 1 && Math.abs(ns[0] - .5) <= .04 && !SN.answer('ready') && !N.posts.length, JSON.stringify({ cards: nc.length, start: ns }));
    done(N);
    // a server's copy (a shared world hosted by one more copy, no player): a card event comes, and it answers nothing
    const V = hubPage(), vg = hubGame(V), SV = V.E.Hub.join({ game: vg, card: true, moreKeys: ['KeyT'] });
    V.welcome({ mode: 'shared-world', server: true, n: 2 }); await V.play(vg, 60, .1); SV.ready(); await V.play(vg, 60, .2);
    V.hub('card', { left: 9000, paused: false, starting: false, ready: [], asking: 0, asked: false }); await V.play(vg, 60, .1);
    await tap(V, vg, 'Enter'); await tap(V, vg, 'KeyT'); const sv = SV.answer('ready');
    check(name('a server\'s copy answers nothing on its card: Enter and T post no answer, answer() is false'), SV.server && SV.card && SV.card.left === 9000 && !sv && !V.sent('answer').length && !V.warned().length, JSON.stringify({ server: SV.server, card: !!SV.card, sv, answers: V.sent('answer') }));
    done(V);
  }
  check(name('no line from the client ([AIHub]: an oversized or too fast send, a result with nothing finite, a finish not the host\'s) in any of these'), !AIH.length, AIH.slice(0, 4).join(' | '));
}
// ---- a shared world: E.HubWorld (engine/modules/hub-world.js), its copies on stand-in sessions linked by a wire of our
// own (late, lossy, twice, out of turn), all on one clock: 60 steps a second, a frame each way every second one, as
// E.Hub's stream goes
/** o: n players, server (the host has none), mode, lag and jitter (s), loss and dup (0..1, unreliable), all(copy) -> join's
 *  options, before any step. -> { copies: [{ S, W, keys, press }], host, clients, step(n), t } */
function worldOf(E, o = {}) {
  const n = o.n || 2, rnd = E.rng(o.seed || 5), N = { t: 0, k: 0, wire: [], copies: [], lag: o.lag === undefined ? .1 : o.lag, loss: o.loss || 0, dup: o.dup || 0, sent: [] }, host = o.server ? n : 0, turn = new Map();
  N.post = (from, to, kind, d, x, reliable) => {
    const s = JSON.stringify(d); N.sent.push({ from, to, kind, size: s.length, reliable, at: N.t, d: JSON.parse(s) });
    for (const c of N.copies) if (c.S.me !== from && (to === null || to === c.S.me)) for (let k = 0; k < (rnd() < N.dup ? 2 : 1); k++) {
      if (!reliable && rnd() < N.loss) continue;
      let at = N.t + N.lag + (rnd() - .5) * 2 * (o.jitter || 0); const pair = from + '>' + c.S.me; if (reliable) { at = Math.max(at, turn.get(pair) || 0); turn.set(pair, at); }
      N.wire.push({ at, i: N.wire.length, c, kind, from, d: JSON.parse(s), ...x });
    }
  };
  for (const me of [...Array(n).keys(), ...(o.server ? [n] : [])]) {
    const h = {}, tr = new E.Hub.Track(), c = { keys: new Set(), taps: new Set(), got: [], full: false };
    const S = c.S = { active: o.active !== false, info: {}, ended: null, mode: o.mode || 'shared-world', me, host, isHost: me === host, server: me === host && !!o.server, playing: true, players: [...Array(n).keys()].map(id => ({ id, name: 'P' + id, left: null })),
      get now() { return N.t; }, on: (ev, fn) => { (h[ev] || (h[ev] = [])).push(fn); return () => {}; }, emit: (ev, ...a) => { for (const f of h[ev] || []) f(...a); }, track: id => id === host && me !== host ? tr : null, tr,
      send: (d, x = {}) => { if (c.full || JSON.stringify(d).length > 16320) return false; N.post(me, x.to === undefined ? null : x.to, 'message', d, {}, true); return true; } };
    c.input = { down: a => c.keys.has(a), pressed: a => c.taps.has(a) }; c.press = a => c.taps.add(a);
    c.update = dt => { const W = c.W; W.apply(dt); W.sweep(); W.correct(dt); };
    N.copies.push(c);
    c.W = E.HubWorld.join(S, o.all ? o.all(c, N) : {});
  }
  N.host = N.copies.find(c => c.S.isHost); N.clients = N.copies.filter(c => c !== N.host);
  N.stream = c => { const b = { bytes: 16320, n: N.k, t: N.t }, d = c.S.isHost ? c.W.world(b) : c.W.state(b); if (d) N.post(c.S.me, c.S.isHost ? null : host, 'frame', d, { t: Math.round(N.t * 1000) / 1000, n: N.k }, false); return d; };
  N.deliver = () => { const due = N.wire.filter(m => m.at <= N.t).sort((a, b) => a.at - b.at || a.i - b.i); N.wire = N.wire.filter(m => m.at > N.t); for (const m of due) if (m.kind === 'frame') { if (m.from === host) m.c.S.tr.push(m.t, m.d, N.t, m.n); m.c.S.emit('frame', m.d, m.from, m.t, m.n); } else m.c.S.emit('message', m.d, m.from); };
  N.step = (times = 1, each) => { for (let i = 0; i < times; i++) { N.k++; N.t = N.k / 60; N.deliver(); for (const c of N.copies) { if (N.k % 2 && !c.mute) N.stream(c); c.W.tick(1 / 60); c.taps.clear(); if (each) each(c, 1 / 60); c.update(1 / 60); } } return N; };
  return N;
}
function hubWorlds(E) {
  const name = s => `E.HubWorld: ${s}`, J = JSON.stringify, near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, frames = (N, f) => N.sent.filter(m => m.kind === 'frame' && m.from === N.host.S.me).map(m => m.d).filter(f || (() => true)), items = N => N.sent.filter(m => m.kind === 'message' && m.from === N.host.S.me && m.d.e).flatMap(m => m.d.e);
  /** a kind of things on a copy: { list, born, make, pack, apply, gone } over c[key], a thing { x, y }; what went is in c.went */
  const things = (c, key = 'list', more = {}) => { c[key] = []; c.went = c.went || []; return Object.assign({ list: () => c[key], born: o => ({ x: o.x }), make: (id, d) => ({ id, x: d.x, y: 0, made: true }), pack: o => [o.x, o.y || 0], lerp: [0, 1], apply: (o, r) => { o.x = r[0]; o.y = r[1]; }, why: o => o.why, gone: (o, why) => c.went.push([o.id, why]) }, more); };
  // 1. outside a shared world: every call is safe and does nothing
  {
    const out = [];
    for (const o of [{ active: false }, { mode: 'ghost' }]) {
      const N = worldOf(E, { ...o, all: c => ({ kinds: { a: things(c) }, input: { actions: ['jump'], of: () => c.input } }) }), c = N.copies[0], W = c.W, a = { x: 1 }; c.list.push(a); N.step(5);
      out.push(!W.active && !W.host && !W.client && !W.server && W.world({}) === null && W.state({}) === null && W.input(0) === null && !W.declare('x') && !W.adopt() && !W.event('x') && !W.send(1) && W.sweep() === 0 && c.list.length === 1 && W.offset().join() === '0,0' && !N.sent.length && W.stats.faults === 0);
    }
    const W = E.HubWorld.join(null, {}); W.tick(.01); W.apply(.01);
    check(name('inert outside a shared world, with no session and with none at all'), out.every(Boolean) && !W.active && W.world() === null, J(out));
  }
  // 2. births, records, deaths: a birth once, its record when it changed and in two frames more, then each second; a death
  // with its why; ids never given again; refs across
  {
    const N = worldOf(E, { all: c => ({ kinds: { a: things(c) } }) }), H = N.host, C = N.clients[0]; N.step(20);
    const a = { x: 10 }, b = { x: 50 }; H.list.push(a, b); N.step(75);
    const births = items(N).filter(e => e[1] === 'b'), of = id => frames(N, d => (d.r.a || []).some(r => r[0] === id)).length, still = of(1), made = C.list.map(o => o.x);
    a.x = 20; N.step(2); a.x = 30; N.step(40); const moved = of(1) - still, refA = H.W.ref(a), far = C.W.deref({ who: refA, n: [1, refA] });
    H.list.shift(); a.why = { by: 7 }; N.step(40); const left = C.list.length, went = C.went.slice(), d = { x: 5 }; H.list.push(d); N.step(40);
    check(name('a thing is born once, its record sent when it changes and in two frames more, then once a second; its death tells why; an id is never given again'),
      births.length === 2 && made.join() === '10,50' && still === 4 && moved >= 4 && moved <= 5 && left === 1 && J(went) === '[[1,{"by":7}]]' && H.W.idOf(d) === 3 && C.list.length === 2 && C.list[1].id === 3 && C.W.stats.faults === 0,
      J({ births, made, still, moved, left, went, id: H.W.idOf(d), list: C.list }));
    check(name('ref, deref, get, idOf and known: the same thing on every copy; a thing gone is null'), J(refA) === '{"@":["a",1]}' && far.who.id === 1 && far.n[1] === far.who && C.W.deref({ who: refA }).who === null && C.W.get('a', 2) === C.list[0] && C.W.idOf(C.list[0]) === 2 && C.W.known(C.list[0]) && !C.W.known({}) && C.W.get('nope', 1) === null, J({ refA }));
    const P = E.HubWorld.plain, loop = { a: 1 }; loop.me = loop; const p = P([1 / 3, () => 1, undefined, Infinity, 'x', true, null, { f() {}, n: 2, d: Infinity }, a, Array(100).fill(1), new Float32Array(3)], o => o === a ? { '@': ['a', 1] } : null), q = P(loop);
    check(name('plain: JSON alone, things as refs, functions and what is not finite left out, 64 of an array, a circle cut'), J(p.slice(0, 9)) === '[0.333,null,null,null,"x",true,null,{"n":2},{"@":["a",1]}]' && p[9].length === 64 && p[10].length === 3 && J(q).length < 80, J(p.slice(0, 9)) + J(q));
  }
  // 3. what a frame holds: first kinds whole, the rest by their weight within frame's bytes, a record that waited past
  // stale beyond it up to most, one bigger than that alone
  {
    const N = worldOf(E, { all: c => ({ kinds: { far: things(c, 'far', { prio: o => o.w }), hero: things(c, 'hero', { first: true }) }, frame: 400, most: 700 }) }), H = N.host; N.step(10);
    for (let i = 0; i < 60; i++) H.far.push({ x: i, w: i < 6 ? 9 : 1 }); for (let i = 0; i < 4; i++) H.hero.push({ x: 1000 + i });
    const at = N.sent.length; N.step(240, c => { if (c === H) for (const o of H.far.concat(H.hero)) o.x += .25; });
    const F = frames(N).slice(-100), sizes = F.map(f => J(f).length), count = id => F.filter(f => (f.r.far || []).some(r => r[0] === id)).length, heroes = F.every(f => f.r.hero && f.r.hero.length === 4), nearBy = [1, 2, 3, 4, 5, 6].map(count), away = Array.from({ length: 54 }, (_, i) => count(i + 7));
    check(name('a world frame: first kinds in every one, the rest by their weight, none waiting much past stale, never over most'), heroes && Math.max(...sizes) <= 700 && Math.min(...nearBy) > 1.5 * Math.max(...away) && Math.min(...away) >= 8 && H.W.stats.wait < .5, J({ most: Math.max(...sizes), nearBy, away: [Math.min(...away), Math.max(...away)], wait: H.W.stats.wait, at }));
    const M = worldOf(E, { all: c => ({ kinds: { a: things(c, 'list', { pack: o => [o.x, 0, o.pad || ''] }) }, frame: 400, most: 700 }) }); M.step(10); M.host.list.push({ x: 1, pad: 'p'.repeat(3000) }, { x: 2 }, { x: 3 }); M.step(60);
    check(name('a record over most goes all the same, once it has waited'), M.clients[0].W.stats.records >= 9 && frames(M, f => J(f).length > 3000).length >= 1, J(M.clients[0].W.stats));
  }
  // 4. events: each once, in order, at its time on the client's view; to one player alone; batches under 15,000 characters,
  // 15 a second at most; one of 40 KB in parts; kept when E.Hub has no room
  {
    const N = worldOf(E, { n: 3, dup: .3, jitter: .04, all: c => ({ kinds: {} }) }), H = N.host, said = []; for (const c of N.clients) c.W.on('event', (type, d) => c.got.push([type, d.k, +(c.W.now - said[d.k]).toFixed(3), (d.pad || '').length]));
    N.step(20); let k = 0; const say = (x, o) => { said[k] = N.t; return H.W.event('e', { k: k++, ...x }, o); };
    N.step(60, (c) => { if (c === H) say({ pad: 'z'.repeat(300) }); }); say({ pad: '"\\é'.repeat(13000) }); say({}, { to: 2 }); H.full = true; N.step(6); for (let i = 0; i < 40; i++) say({ pad: 'y'.repeat(2000) }); N.step(6); H.full = false; N.step(60);
    const [A, B] = N.clients, seq = c => c.got.map(g => g[1]), all = [...Array(k).keys()], big = B.got.find(g => g[3] === 39000), msgs = N.sent.filter(m => m.kind === 'message');
    check(name('events come once each and in order, at their own time on the view\'s clock, whatever comes twice'), seq(A).join() === all.filter(i => i !== 61).join() && seq(B).join() === all.join() && B.got.filter(g => g[1] < 54).every(g => g[2] >= -.0051 && g[2] < .04), J({ a: seq(A).length, b: seq(B).length, k, late: B.got.slice(0, 60).map(g => g[2]).join(' ') }));
    check(name('batches stay within a message, one of 39,000 characters goes in parts and comes whole, what E.Hub had no room for goes later'), !!big && msgs.every(m => m.size <= 16320) && H.W.event('e', 1, { to: 9 }) === false && A.W.event('e') === false, J({ big, most: Math.max(...msgs.map(m => m.size)) }));
    const M = worldOf(E, {}); M.step(10); const m0 = M.sent.length; M.step(120, c => { if (c.S.isHost) c.W.event('e', 1); }); const per = M.sent.slice(m0).filter(m => m.kind === 'message').length / 2;
    check(name('a word each step goes in fifteen batches a second'), per >= 13 && per <= 16, String(per));
    const loop = {}; loop.me = loop; check(name('an event that is not JSON is refused and counted, never thrown'), M.host.W.event('e', loop) === false && M.host.W.stats.faults === 1);
  }
  // 5. places: every copy numbers the same lists; nothing that stood is sent; what comes of the new place waits for adopt;
  // two places one after the other come in turn; scenery is never counted
  {
    const N = worldOf(E, { all: c => ({ places: true, kinds: { a: things(c, 'list', { skip: o => o.tree }) } }) }), H = N.host, C = N.clients[0], told = [], place = p => [{ x: p, tree: true }, { x: p + 1 }, { x: p + 2 }];
    for (const c of N.copies) c.list.push(...place(10)); C.W.on('epoch', e => told.push(e)); N.step(30);
    const before = C.list.length === 3 && H.W.epoch === 0 && !items(N).length && frames(N).every(f => !Object.keys(f.r).length);
    H.W.declare('one', { n: 1 }); H.list[1].x = 44; N.step(30); const waiting = told.length === 1 && told[0].label === 'one' && told[0].data.n === 1 && told[0].epoch === 1 && C.W.epoch === 0 && C.list[1].x === 11;
    H.list.push({ x: 70 }); const ok = C.W.adopt() && !C.W.adopt(); N.step(40); const one = C.list.map(o => o.x), births = items(N).filter(e => e[1] === 'b').length;
    H.list.length = 0; H.list.push(...place(100)); H.W.declare('two'); H.list[2].x = 5; N.step(2); H.list.length = 0; H.list.push(...place(200)); H.W.declare('three'); H.list[2].x = 6; N.step(40); const two = told.map(e => e.label).join();
    C.list.length = 0; C.list.push(...place(100)); C.W.adopt(); N.step(3); const three = told.map(e => e.label).join(); C.list.length = 0; C.list.push(...place(200)); C.W.adopt(); N.step(90);
    check(name('places: held until one is declared; built alike, numbered alike, scenery left out, only what came later born; its word waits for adopt'), before && waiting && ok && one.join() === '10,44,12,70' && births === 1 && C.W.epoch === 3, J({ before, waiting, ok, one, births }));
    check(name('places one after the other are told in turn, each when the last is adopted'), two === 'one,two' && three === 'one,two,three' && C.list.map(o => o.x).join() === '200,201,6' && C.W.stats.faults + C.W.stats.bad === 0, J({ two, three, list: C.list }));
  }
  // 6. what a client draws between records: lerped, angles the short way, held across an area; a thing that stood does not
  // slide to where it next is; past the newest it goes on .2 s, and what that got wrong is drawn away, never a jump back
  {
    const N = worldOf(E, { all: c => ({ kinds: { a: things(c, 'list', { pack: o => [o.x, o.f || 0, o.g || 0], lerp: [0], angles: [1], area: 2, apply: (o, r, dt, rate) => { o.x = r[0]; o.f = r[1]; o.g = r[2]; o.v = rate(0); } }) } }) }), H = N.host, C = N.clients[0], a = { x: 0, f: 3 }, log = [];
    N.step(20); H.list.push(a); const go = (n, f) => N.step(n, c => { if (c === H) f(); else if (C.list[0]) log.push({ t: C.W.now, x: C.list[0].x, f: C.list[0].f, v: C.list[0].v, g: C.list[0].g }); });
    go(90, () => { a.x += 1; a.f += .05; if (a.f > Math.PI) a.f -= 2 * Math.PI; });   // 60 px a second
    const steady = log.slice(-40), d = steady.slice(1).map((s, i) => s.x - steady[i].x), turn = steady.slice(1).map((s, i) => Math.abs(Math.atan2(Math.sin(s.f - steady[i].f), Math.cos(s.f - steady[i].f))));
    check(name('drawn between records: a steady thing moves the same each step, its angle the short way round, rate() its speed'), d.every(x => near(x, 1, .12)) && turn.every(x => near(x, .05, .02)) && near(log[log.length - 1].v, 60, 2), J({ d: [Math.min(...d), Math.max(...d)], turn: [Math.min(...turn), Math.max(...turn)], v: log[log.length - 1].v }));
    go(45, () => {}); log.length = 0; const x0 = a.x; go(20, () => {}); a.x = x0 + 4; go(60, () => {}); const between = log.filter(s => s.x > x0 + 1e-6 && s.x < x0 + 4 - 1e-6).length;
    check(name('a thing that stood moves in the frame it moved in, never slid there over the time it stood'), log[0].x === x0 && log[log.length - 1].x === x0 + 4 && between <= 3, J({ between, x0, last: log[log.length - 1] }));
    go(60, () => {}); log.length = 0; H.mute = true; go(4, () => { a.x += 1; }); H.mute = false; go(60, () => { a.x += 1; }); const off = log.slice(1).map((s, i) => s.x - log[i].x);
    check(name('a thing that sets off in two frames that are lost is drawn setting off when it did, not darting after'), Math.max(...off) < 1.6 && Math.min(...off) >= -1e-9 && near(C.list[0].x, a.x - (N.t - C.W.now) * 60, 1.5), J({ most: Math.max(...off), min: Math.min(...off) })); go(60, () => {});
    log.length = 0; a.g = 1; a.x = 900; go(60, () => {}); const jump = log.filter(s => s.x > log[0].x + 1e-6 && s.x < 899).length; check(name('never slid across an area'), jump === 0 && log[log.length - 1].x === 900 && log[log.length - 1].g === 1, String(jump));
    go(60, () => { a.x += 1; }); log.length = 0; H.mute = true; go(26, () => { a.x += 1; }); H.mute = false; go(60, () => { a.x += 1; });
    const s = log.slice(1).map((p, i) => p.x - log[i].x), t = C.W.now, at = a.x - (N.t - t) * 60;
    check(name('0.43 s with no frame: carried on, then drawn back to where it is with no step back and none over three frames\' travel'), Math.min(...s) > -.2 && Math.max(...s) <= 3 && near(C.list[0].x, at, 1.5), J({ min: Math.min(...s), max: Math.max(...s), x: C.list[0].x, at }));
  }
  // 6b. a place as built is each thing's first record: one whose next comes late goes there from where it stood, never at a jump; records that come
  // seldom: past the newest it goes on at the pace of the whole gap, not of a frame; a field left out, null and 0 are one area
  {
    const walk = [], N = worldOf(E, { all: c => ({ places: true, kinds: { a: things(c, 'list', { pack: o => c.late ? undefined : o.g ? [o.x, 0, 0, o.g] : [o.x], area: 3, apply: (o, r) => { o.x = r[0]; } }) } }) }), H = N.host, C = N.clients[0]; C.W.on('epoch', () => { C.list.push({ x: 100 }); C.W.adopt(); });
    H.list.push({ x: 100 }); H.late = true; H.W.declare('one'); N.step(30); N.step(40, c => { if (c === H) H.list[0].x += 1; }); H.late = false; N.step(60, c => { if (c === C && C.list[0]) walk.push(C.list[0].x); });
    const d = walk.slice(1).map((x, i) => x - walk[i]); check(name('a thing of a place built on both is drawn from where it was built to where its first record has it'), walk[0] >= 100 && walk[0] < 140 && near(walk[walk.length - 1], 140, .1) && walk.filter(x => x > 101 && x < 139).length >= 5, J({ from: walk[0], to: walk[walk.length - 1], most: Math.max(...d), on: walk.filter(x => x > 101 && x < 139).length }));
    N.step(40); walk.length = 0; H.mute = true; N.step(18, c => { if (c === H) H.list[0].x += 1; }); H.mute = false; N.step(2); H.mute = true; N.step(34, c => { if (c === C) walk.push(C.list[0].x); }); check(name('records that come seldom: past the newest it goes on at the pace of the gap between them'), Math.max(...walk) < 140 + 18 * 2 + 2 && Math.max(...walk) >= 157, J({ most: Math.max(...walk) })); H.mute = false;
    H.late = true; H.list.push({ x: 300 }); N.step(14, c => { if (c === H) H.list[1].x += 2; }); H.late = false; walk.length = 0; N.step(40, c => { if (c === C && C.list[1]) walk.push(C.list[1].x); }); const b = walk.slice(1).map((x, i) => x - walk[i]); H.list.pop(); N.step(40);
    check(name('a thing born goes from where it was born to its first record, however late that is, at no jump'), walk[0] <= 304 && near(walk[walk.length - 1], 328, .1) && Math.max(...b) < 8 && C.list.length === 1, J({ from: walk[0], to: walk[walk.length - 1], most: Math.max(...b) }));
    N.step(60); walk.length = 0; H.list[0].g = null; N.step(10, c => { if (c === H) H.list[0].x += 2; }); H.list[0].g = 0; N.step(50, c => { if (c === C) walk.push(C.list[0].x); if (c === H && N.k % 2) H.list[0].x += 2; }); const e = walk.slice(1).map((x, i) => x - walk[i]); check(name('an area left out, null or 0 is one area: it slides on'), Math.max(...e) < 8 && C.W.stats.faults === 0, J({ most: Math.max(...e) }));
  }
  // 7. a client's own hand: held, its records wait a second at most, then go on from the newest; what its step spawned is
  // swept, but what local keeps and scenery; what the host made is not
  {
    let held = false; const N = worldOf(E, { all: c => ({ kinds: { a: things(c, 'list', { held: () => held, local: o => o.mine, skip: o => o.tree }) } }) }), H = N.host, C = N.clients[0], a = { x: 0 };
    N.step(20); H.list.push(a); const go = n => N.step(n, c => { if (c === H) a.x += 1; }); go(60); const o = C.list[0]; held = true; N.step(1); o.x = -50; go(30); const kept = o.x; held = false; N.step(1); const back = o.x, newest = a.x - .1 * 60;
    held = true; N.step(1); o.x = -50; go(45); const half = o.x; go(30); const after = o.x;
    check(name('held: its records wait, and go on from the newest, not from the view\'s time; past a second they go on all the same'), kept === -50 && back > newest - 5 && back <= a.x && half === -50 && after > 0, J({ kept, back, newest, half, after }));
    const mine = { mine: true }, tree = { tree: true }, stray = { id: 'stray' }; C.list.push(mine, tree, stray); C.went.length = 0; N.step(1);
    check(name('the sweep takes what its own step spawned, not what local keeps, scenery or the host\'s'), C.list.length === 3 && C.list.includes(mine) && C.list.includes(tree) && C.list.includes(o) && J(C.went) === '[["stray","swept"]]', J(C.went));
  }
  // 8. a player's input on the host: each press once whatever is lost, comes twice or out of turn; buffered and consumed; a
  // tap between two frames is down for a step; a silent player's keys let go
  {
    const N = worldOf(E, { n: 3, loss: .25, dup: .2, jitter: .05, all: c => ({ kinds: {}, input: { actions: ['left', 'right', 'up', 'down', 'jump', 'fire'], of: () => c.input, extra: () => ({ g: [1, 2], i: 99, p: 'x' }) } }) }), H = N.host, C = N.clients[0], rnd = E.rng(3), want = { jump: 0, fire: 0 }, got = { jump: 0, fire: 0, buffered: 0, up: 0 }, taken = []; let pack = null;
    N.step(400, c => {
      if (c === C && N.k < 380) for (const [i, a] of ['jump', 'fire'].entries()) if (N.k % 2 === i && rnd() < .12) { c.press(a); want[a]++; }
      if (c === H) { const I = H.W.input(1); for (const a of ['jump', 'fire']) if (I.pressed(a)) { got[a]++; if (!I.down(a)) got.up = -1e9; } if (I.released('jump')) got.up++; if (I.buffered('jump')) { I.consume('jump'); got.buffered++; } taken.push(I.n); }
    }); N.loss = 0; N.step(60, c => { if (c === H) { const I = H.W.input(1); for (const a of ['jump', 'fire']) if (I.pressed(a)) got[a]++; if (I.buffered('jump')) { I.consume('jump'); got.buffered++; } } });
    check(name('every press reaches the host once, with a quarter of the frames lost, some twice and out of turn; the frames in order'), want.jump > 10 && got.jump === want.jump && got.fire === want.fire && got.buffered === want.jump && got.up > 0 && taken.every((n, i) => !i || n === null || n >= taken[i - 1]), J({ want, got }));
    C.keys.add('right').add('up'); N.step(30); const I = H.W.input(1), m = I.move(), on = I.down('right') && !I.down('left'), x = J(I.extra); C.mute = true; N.step(20); const still = I.down('right'); N.step(30); const quiet = I.down('right'); C.mute = false; N.step(20); const again = I.down('right'); C.keys.clear(); N.step(20);
    check(name('held keys held, move() from them, extra as sent (never i or p), let go after half a second of silence and held again when he is heard'), on && near(m[0], Math.SQRT1_2) && near(m[1], -Math.SQRT1_2) && x === '{"g":[1,2]}' && still && !quiet && again && !I.down('right'), J({ m, on, x, still, quiet, again }));
    pack = H.W.world({ bytes: 16320, n: 1e6, t: N.t }); const k = pack.k[1];
    check(name('a world frame says each client\'s last input and how long ago it was applied; a client reads its own player alone, a host all'), Array.isArray(k) && k[0] === I.n && k[1] >= 0 && k[1] < 100 && C.W.input(1) !== null && C.W.input(2) === null && H.W.input(0) !== null && H.W.input(2) !== null && I.label('jump') === '' && I.rumble() === undefined, J(pack.k));
    H.S.players[1].left = C.S.players[1].left = 'left'; H.S.emit('leave', { id: 1 }); C.mute = true; N.step(10); check(name('a player gone is heard no more'), !(1 in H.W.world({ bytes: 9e3, n: 1, t: N.t }).k), J(H.W.world({ bytes: 9e3, n: 1, t: N.t + 1 }).k));
  }
  // 8b. input.steady: whatever each frame took on its way, they are read as they were sent, one at a time; a frame is never read twice nor a press lost
  {
    const run = steady => { const N = worldOf(E, { jitter: .05, seed: 11, all: c => ({ kinds: {}, input: { actions: ['jump'], steady, of: () => c.input } }) }), H = N.host, C = N.clients[0], r = { two: 0, gap: 0, most: 0, got: 0, want: 0 }; H.S.track = id => id === 1 ? H.S.in : null; H.S.in = new E.Hub.Track(); const f0 = H.S.emit; H.S.emit = (ev, ...a) => { if (ev === 'frame') H.S.in.push(a[2], a[0], N.t, a[3]); f0(ev, ...a); };
      N.step(120); let was = H.W.input(1).n, n = 0; N.step(600, c => { if (c === C && N.k < 700 && N.k % 37 === 0) { c.press('jump'); r.want++; } if (c !== H) return; const I = H.W.input(1); if (I.pressed('jump')) r.got++; n++; if (I.n !== was) { if (I.n - was > 2) r.two++; r.most = Math.max(r.most, n); n = 0; was = I.n; } }); return r; };
    const as = run(false), even = run(true); check(name('input.steady: a player\'s frames are read one at a time, evenly, whatever each took on its way; each press once'), as.two > 20 && even.two < as.two / 5 && even.most <= 6 && even.got === even.want && as.got === as.want, J({ as, even }));
  }
  // A paint can cost six steps. The guest turned twice in that time. Read each direction in its
  // own step, even though the host hears every packet before its next turn to paint.
  {
    const N = worldOf(E, { all: c => ({ kinds: {}, input: { actions: ['left', 'right'], of: () => c.input }, avatar: { kind: 'hero', get: () => null } }) });
    const H = N.host, I = H.W.input(1), tr = new E.Hub.Track(), step = 1 / 60;
    H.S.track = () => tr;
    for (let i = -30; i < 0; i++) tr.push(i / 30, {}, i / 30 + .15, i + 30);
    const send = (n, bits) => H.S.emit('frame', { w: 0, i: bits, p: [0, 0] }, 1, n / 30, n);
    N.t = .151; send(0, 1); H.W.tick(step);
    N.t += 6 * step; send(1, 2); send(2, 1); send(3, 0);
    const steps = [];
    for (let i = 0; i < 6; i++) { H.W.tick(step); steps.push(I.down('left') ? -1 : I.down('right') ? 1 : 0); }
    check(name('a slow host painting six steps still walks a guest through both turns and the stop'), J(steps) === J([-1, 1, 1, -1, -1, 0]), J(steps));
    N.t += .6; send(18, 2); H.W.tick(step);
    check(name('a host returning after a long pause takes the latest due direction at once'), I.down('right') && I.n === 18);
  }
  // A burst of delayed frames should not hold up every fresh direction for the next two seconds.
  {
    const N = worldOf(E, { all: c => ({ kinds: {}, input: { actions: ['left'], of: () => c.input }, avatar: { kind: 'hero', get: () => null } }) });
    const H = N.host, tr = new E.Hub.Track(); H.S.track = () => tr;
    for (let i = -60; i < 0; i++) tr.push(i / 30, {}, i / 30 + (i < -50 ? .4 : .15), i + 60);
    let began = 0;
    for (let i = 1; i <= 30 && !began; i++) {
      N.t = i / 60;
      if (i === 9) H.S.emit('frame', { w: 0, i: 1, p: [1] }, 1, 0, 60);
      H.W.tick(1 / 60); if (H.W.input(1).down('left')) began = i;
    }
    check(name('a guest on a clear link moves within one stream frame of the buffered view after a burst'), began >= 9 && began <= 15, J({ began, lag: tr.lag, view: tr.viewLag }));
  }
  // Two frames of a walk sent almost at once after a busy paint. Between them the actual
  // snapshots still win. Past the second, one frame of travel is not a new running speed.
  {
    const N = worldOf(E, { all: c => {
      c.runner = { id: 1, x: 0 };
      return { delay: 0, kinds: { runner: { id: h => h.id, list: () => [c.runner], lerp: [0], apply: (h, r) => { h.x = r[0]; } } } };
    } });
    const C = N.clients[0], dt = 1 / 120;
    for (const [t, x, n] of [[1, 0, 1], [1.01, 3, 2]]) {
      const s = { w: C.W.epoch, r: { runner: [[1, x]] } };
      C.S.tr.push(t, s, t, n); C.S.emit('frame', s, 0, t, n);
    }
    const read = t => { N.t = t; C.W.tick(dt); C.W.apply(dt); return C.runner.x; };
    const mid = read(1.005), here = read(1.01);
    let x;
    for (let k = 1; k <= 12; k++) x = read(1.01 + k * dt);
    check(name('a close pair of snapshots cannot launch a runner at three times his pace'), Math.abs(mid - 1.5) < .001 && here === 3 && x > 9 && x <= 12.01, J({ mid, here, x }));
  }
  // A slow screen keeps painting, but only twelve times a second. Each paint can afford six
  // simulation steps (50 ms). The accumulated difference is not a hidden tab waking up.
  {
    const N = worldOf(E, { all: c => ({ kinds: {}, input: { actions: ['left'], of: () => c.input }, avatar: { kind: 'hero', get: () => null } }) });
    const H = N.host, C = N.clients[0], tr = C.S.tr; H.S.track = () => tr;
    let n = 0, most = 0, burst = 0, old = null, last = null;
    for (let i = 0; i <= 36; i++) {
      N.t = 1 + i / 12;
      while (n / 30 + .15 <= N.t) {
        tr.push(n / 30, {}, n / 30 + .15, n);
        H.S.emit('frame', { w: 0, i: 1, p: [0] }, 1, n / 30, n++);
      }
      for (let k = 0; k < 6; k++) { H.W.tick(1 / 120); C.W.tick(1 / 120); }
      const heard = H.W.input(1).n;
      if (old !== null) { most = Math.max(most, C.W.now - old); burst = Math.max(burst, heard - last); }
      old = C.W.now; last = heard;
    }
    const stats = J({ most, burst, view: N.t - old, input: N.t - last / 30 });
    check(name('a slow screen never jumps three paints at once and keeps up with the host'), most <= 2 / 12 && N.t - old < .3, stats);
    check(name('a slow host keeps playing the newest directions without taking a burst of them at once'), burst <= 5 && N.t - last / 30 < .3, stats);
  }
  // A guest pushes right across the change of place. The new place must have its own input, even on a server.
  for (const server of [false, true]) {
    const n = server ? 2 : 4, N = worldOf(E, { server, n, seed: 11, lag: .15, jitter: .05, loss: .05, all: c => {
      c.dots = Array.from({ length: n }, (_, id) => ({ id, x: 0, y: 0 }));
      return { places: true, kinds: { dot: { list: () => c.dots, id: d => d.id, pack: d => [d.x, d.y], lerp: [0, 1], apply: (d, r) => { d.x = r[0]; } } },
        input: { actions: ['right'], of: () => c.input }, avatar: { kind: 'dot', get: () => c.dots[c.S.me] } };
    } });
    const H = N.host, C = N.clients[0], V = N.clients[1], id = C.S.me, tr = N.copies.map(() => new E.Hub.Track());
    H.S.track = i => tr[i]; H.S.on('frame', (s, from, t, k) => tr[from].push(t, s, N.t, k));
    const reset = c => c.dots.forEach(d => { d.x = 0; });
    for (const c of N.clients) c.W.on('epoch', () => { reset(c); c.W.adopt(); });
    H.W.declare('one'); C.keys.add('right');
    const walk = c => { if ((c === C || c === H) && c.W.epoch && c.W.input(id).down('right')) c.dots[id].x++; };
    N.step(180, walk);
    const delay = C.dots[id].x - V.dots[id].x, next = N.k; let moved = 0, crossed = 0;
    reset(H); H.W.declare('two');
    N.step(90, c => { walk(c); if (c === C && c.W.epoch === 2 && !crossed) crossed = N.k - next; if (c === H && c.dots[id].x && !moved) moved = N.k - next; });
    // At 60 steps/s, two hops of at most .2 s plus two frames at 30 Hz come to 28 steps.
    const detail = J({ server, delay, moved, crossed });
    check(name('the guest moves again on fresh input within two noisy hops, with no old-place movement'), crossed > 0 && moved > crossed && moved <= 28, detail);
    check(name('a third copy sees the moving guest within two noisy hops and two stream frames'), delay > 0 && delay <= 28, detail);
    let jumps = 0, gap = 0, was = H.W.input(id).n, wait = 0;
    N.step(360, c => { if (c !== H) return; wait++; const b = H.W.input(id).n; if (b === was) return;
      if (b - was > 2) jumps++; gap = Math.max(gap, wait); wait = 0; was = b; });
    check(name('avatar input is paced even when no option was given'), jumps < 30 && gap <= 9, J({ server, jumps, gap }));
    const at = V.W.now; N.k += 4; N.step(); const advance = V.W.now - at;
    check(name('a short stall never costs the observer a whole jump on the next step'), advance > .014 && advance < .019, J({ server, advance }));
    N.k += 30; N.step();
    check(name('after a hidden half-second the observer rejoins the stream'), V.W.now >= N.t - .35 && V.W.now <= N.t, J({ server, t: N.t, now: V.W.now }));
  }
  // 9. the avatar: an error under 3 px is left; over it goes on him at once, once, and glides; past 64 and while snap() none
  {
    let snap = false; const N = worldOf(E, { all: c => ({ kinds: { hero: { list: () => c.heroes, id: h => h.id, pack: h => [h.x, h.y], lerp: [0, 1], apply: (h, r) => { h.x = r[0]; h.y = r[1]; } } }, input: { actions: ['right'], of: () => c.input }, avatar: { kind: 'hero', get: () => c.heroes[1], snap: () => snap } }) }), H = N.host, C = N.clients[0];
    for (const c of N.copies) c.heroes = [{ id: 0, x: 0, y: 0 }, { id: 1, x: 100, y: 100 }];
    const h1 = [], walk = (c, dt) => { const I = c.W.input(1); if (I && I.down('right')) c.heroes[1].x += 100 * dt; }, go = n => N.step(n, walk), drawn = () => C.heroes[1].x + C.W.offset()[0];
    go(30); C.keys.add('right'); N.step(1, walk); const atOnce = C.heroes[1].x > 101, hostThen = H.heroes[1].x; go(60); C.keys.clear(); go(60); const end = [C.heroes[1].x, H.heroes[1].x, C.W.stats.corrections, C.W.stats.snaps];
    check(name('the avatar answers at once, and with no error to mend nothing is mended'), atOnce && hostThen === 100 && near(end[0], end[1], 3) && end[3] === 0 && C.W.stats.acks > 30, J({ atOnce, hostThen, end }));
    H.heroes[1].y += 2; go(60); const small = C.heroes[1].y; H.heroes[1].y += 20; const c0 = C.W.stats.corrections, draws = []; N.step(60, (c, dt) => { walk(c, dt); if (c === C) draws.push(C.heroes[1].y + C.W.offset()[1]); }); const steps = draws.slice(1).map((y, i) => y - draws[i]);
    check(name('an error under 3 px is left; one over it goes on once and is drawn gliding'), small === 100 && near(C.heroes[1].y, 122, .01) && C.W.stats.corrections === c0 + 1 && Math.max(...steps) < 5 && Math.min(...steps) >= -1e-9 && near(draws[draws.length - 1], 122, .1), J({ small, y: C.heroes[1].y, n: C.W.stats.corrections - c0, most: Math.max(...steps) }));
    C.keys.add('right'); go(30); H.heroes[1].y += 30; go(60); C.keys.clear(); go(60); check(name('a knock on a walking avatar: mended once, the same after a round trip more'), near(C.heroes[1].y, 152, .01) && near(C.heroes[1].x, H.heroes[1].x, 3) && C.W.stats.corrections <= c0 + 3, J({ c: C.heroes[1], h: H.heroes[1], n: C.W.stats.corrections - c0 }));
    const A = C.W.o.avatar; A.put = (h, x, y) => { h.x = x; h.y = Math.min(y, 160); }; H.heroes[1].y += 30; N.step(60, (c, dt) => { if (c === C) { h1.push(C.heroes[1].y + C.W.offset()[1]); } }); const jumps = h1.slice(1).map((y, i) => Math.abs(y - h1[i])); A.put = undefined; go(30);
    check(name('put: moved no further than the game\'s walls let it, and drawn gliding as far'), Math.max(...jumps) < 2 && near(h1[h1.length - 1], 160, .1) && near(C.heroes[1].y, 182, .01), J({ most: Math.max(...jumps), end: h1[h1.length - 1], y: C.heroes[1].y }));
    H.heroes[1].x += 500; let glide = 0; N.step(60, (c, dt) => { if (c === C) glide = Math.max(glide, Math.abs(C.W.offset()[0])); }); const far = drawn(); snap = true; H.heroes[1].x += 20; N.step(40, c => { if (c === C) glide = Math.max(glide, Math.abs(C.W.offset()[0])); });
    check(name('past 64 px, and while snap(), it goes there with no glide'), near(far, H.heroes[1].x - 20, 3) && near(C.heroes[1].x, H.heroes[1].x, .01) && glide === 0 && C.W.stats.snaps === 2, J({ far, glide, snaps: C.W.stats.snaps }));
    snap = false; let held = true; A.loose = () => held; go(30); const c1 = C.W.stats.corrections, y1 = C.heroes[1].y; H.heroes[1].y += 20; go(60); const during = [C.heroes[1].y - y1, C.W.stats.corrections - c1]; held = false; go(60);
    check(name('loose: while an action has him no error is taken; what is left is mended after'), during[0] === 0 && during[1] === 0 && near(C.heroes[1].y, H.heroes[1].y, 3) && C.W.stats.corrections > c1, J({ during, c: C.heroes[1], h: H.heroes[1] }));
    A.loose = undefined; go(30); const c2 = C.W.stats.corrections, y2 = C.heroes[1].y, T0 = N.k, way = [], ease = u => Math.min(1, u) * (2 - Math.min(1, u)); let gone = 0;
    N.step(60, c => { if (c === H) { const w = 30 * ease((N.k - T0) / 60 / .25); H.heroes[1].y += w - gone; gone = w; } else { if (N.k === T0 + 6) C.W.moved(0, 30, .2); way.push(C.heroes[1].y + C.W.offset()[1] - y2); } }); const on = way.slice(1).map((y, i) => y - way[i]);
    check(name('moved: a shove of the host\'s is made as its word comes and drawn slowing down; it is no error, so none is mended'), C.W.stats.corrections === c2 && near(C.heroes[1].y, H.heroes[1].y, 3) && way[3] === 0 && near(way[59], 30, .1) && Math.max(...on) < 5 && Math.min(...on) > -.01, J({ n: C.W.stats.corrections - c2, c: C.heroes[1].y, h: H.heroes[1].y, most: Math.max(...on), least: Math.min(...on), end: way[59] }));
  }
  // 10. what is no message, and callbacks that throw: nothing reaches the game's loop, the world goes on
  {
    const N = worldOf(E, { n: 3, all: c => ({ kinds: { a: things(c, 'list', { apply: (o, r) => { if (o.x === 666 || r[0] === 13) throw new Error('apply'); o.x = r[0]; } }) }, input: { actions: ['jump'], of: () => c.input }, avatar: { kind: 'a', get: () => null } }) }), H = N.host, C = N.clients[0], rnd = E.rng(11), errs = []; C.W.on('fault', (w, e) => errs.push(w + ' ' + e.message)); C.W.on('event', () => { throw new Error('listener'); });
    N.step(20); H.list.push({ x: 1 }, { x: 13 }, { x: 3 }); N.step(40);
    const junk = () => { const r = rnd(), one = () => [null, 0, -1, 1e9, 'x', '__proto__', 'constructor', [], {}, [[]], { i: null }, NaN, true, 'a'][Math.floor(rnd() * 14)]; return r < .2 ? one() : r < .6 ? { w: rnd() < .7 ? C.W.epoch : one(), k: rnd() < .5 ? { 1: [one(), one()] } : one(), r: rnd() < .5 ? { a: [[one(), one(), one()], one(), { i: one(), 0: one() }], [String(one())]: one() } : one(), i: one(), p: rnd() < .5 ? [one()] : one() } : { w: rnd() < .7 ? C.W.epoch : one(), s: rnd() < .8 ? 1e6 + Math.floor(rnd() * 1e6) : one(), [rnd() < .6 ? 'e' : 'c']: rnd() < .8 ? [[one(), ['b', 'x', 'g', 'w', one()][Math.floor(rnd() * 5)], rnd() < .5 ? 'a' : one(), one(), one()], one()] : [one(), one()], x: one(), m: one() }; };
    let threw = null; try { for (let i = 0; i < 1500; i++) { const c = N.copies[i % 3], from = [0, 1, 2, 7][Math.floor(rnd() * 4)]; if (from !== c.S.me) c.S.emit(rnd() < .5 ? 'frame' : 'message', junk(), from, rnd() < .8 ? N.t : NaN, rnd() < .8 ? N.k : 'n'); if (i % 10 === 0) N.step(1); } N.step(120); } catch (e) { threw = e; }
    H.W.event('e', 1); H.list.push({ x: 77 }); N.step(120); const X = C.list.map(o => o.x);
    check(name('1,500 messages that are none, from anybody, and callbacks that throw: nothing thrown, each counted, the world going on'), !threw && C.W.stats.bad > 20 && errs.some(e => e === 'a.apply apply') && errs.some(e => /event.* listener/.test(e)) && X.includes(77) && X.includes(1) && X.includes(3), J({ threw: threw && (threw.stack || '').split('\n').slice(0, 3), bad: C.W.stats.bad, faults: C.W.stats.faults, errs: [...new Set(errs)].slice(0, 4), X: X.slice(0, 12) }));
  }
  // 11. an id of the game's own used again: the old thing's death, the new one's birth, no record of the one on the other
  {
    const N = worldOf(E, { jitter: .03, all: c => ({ kinds: { a: things(c, 'list', { id: o => o.key || o.id, make: (id, d) => ({ key: id, x: d.x, y: 0, made: d.x, seen: [] }), apply: (o, r) => { o.x = r[0]; o.seen.push(r[0]); }, gone: (o, why) => c.went.push([o.made, why]) }) } }) }), H = N.host, C = N.clients[0]; N.step(20);
    const a = { key: 5, x: 10 }; H.list.push(a); N.step(40, c => { if (c === H) a.x += .5; }); const first = C.list[0]; a.why = 'over'; H.list[0] = { key: 5, x: 900 }; N.step(60, c => { if (c === H) H.list[0].x += .5; });
    const second = C.list[0]; N.loss = .9; H.list.push({ key: 6, x: 1 }, { key: 6, x: 2 }); N.step(60); N.loss = 0; N.step(70);
    check(name('an id used again: one gone, one born, neither with the other\'s records; the second of two with one id is left out'), first !== second && C.went.length === 1 && J(C.went[0]) === '[10,"over"]' && Math.max(...first.seen) < 60 && Math.min(...second.seen) >= 900 && C.list.length === 2 && C.list[1].x === 1, J({ went: C.went, first: Math.max(...first.seen), second: Math.min(...second.seen), list: C.list.map(o => [o.key, o.x]) }));
  }
  // 11b. named the step it is made: a birth's or a word's ref to a thing of the same step is the same thing on a client; and
  // input sent from the place before is none in the new one, its presses never carried over
  {
    const N = worldOf(E, { all: c => ({ places: true, kinds: { fx: things(c, 'fx', { pack: null, born: o => ({ x: 1, of: c.W.ref(o.of) }), make: (id, d) => ({ id, of: c.W.deref(d.of) }) }), foe: things(c, 'foes') }, input: { actions: ['jump', 'right'], of: () => c.input, extra: () => ({ m: 1 }) } }) }), H = N.host, C = N.clients[0]; let word = null; C.W.on('event', (t, d) => { word = C.W.deref(d); }); C.W.on('epoch', () => { if (C.W.epoch < 1) C.W.adopt(); });
    N.step(10); H.W.declare('one'); N.step(40); const foe = { x: 7 }, late = { x: 8 }; H.foes.push(foe); H.fx.push({ of: foe }); N.step(1); H.foes.push(late); H.W.event('hit', { who: H.W.ref(late) }); N.step(40);
    check(name('a thing named in the step it is made: its birth first, the ref the same thing on a client'), C.fx.length === 1 && C.fx[0].of === C.foes[0] && word.who === C.foes[1] && word.who.x === 8 && H.W.stats.births === 3, J({ fx: C.fx, word, births: H.W.stats.births }));
    let jumps = 0; const count = c => { if (c === H && H.W.input(1).pressed('jump')) jumps++; }; C.keys.add('right'); C.press('jump'); N.step(30, count); const before = [H.W.input(1).down('right'), J(H.W.input(1).extra), jumps];
    H.W.declare('two'); N.step(1); C.press('jump'); N.step(40, count); const between = [H.W.input(1).down('right'), J(H.W.input(1).extra), jumps]; C.W.adopt(); C.press('jump'); N.step(30, count); const there = [H.W.input(1).down('right'), J(H.W.input(1).extra), jumps];
    check(name('input sent from the place before is no input in the new one, and its presses are never carried over'), J([before, between, there]) === '[[true,"{\\"m\\":1}",1],[false,"{}",1],[true,"{\\"m\\":1}",2]]', J([before, between, there]));
  }
  // 12. all of it on a bad wire: things coming, moving and going for twenty seconds; then every copy has the same world, and
  // the run is the same again from the same seed
  {
    const run = seed => {
      const N = worldOf(E, { n: 4, seed, lag: .15, jitter: .05, loss: .1, dup: .1, server: true, all: c => ({ kinds: { a: things(c), b: things(c, 'bees', { prio: o => o.x % 3 }) }, input: { actions: ['jump'], of: () => c.input } }) }), H = N.host, rnd = E.rng(seed + 1);
      N.step(1200, c => { if (c !== H) return; if (rnd() < .2) H[rnd() < .5 ? 'list' : 'bees'].push({ x: Math.floor(rnd() * 500), v: rnd() * 2 - 1 }); for (const L of [H.list, H.bees]) { for (const o of L) if (rnd() < .5) o.x = Math.round((o.x + o.v) * 10) / 10; if (L.length > 25) L.splice(Math.floor(rnd() * L.length), 1); } });
      N.step(120); const state = c => J([c.list.map(o => o.x).sort(), c.bees.map(o => o.x).sort()]); return { N, H, same: N.clients.every(c => state(c) === state(H)), state: state(H), sizes: N.sent.filter(m => m.kind === 'frame' && m.from === H.S.me).map(m => m.size), faults: N.copies.reduce((n, c) => n + c.W.stats.faults + c.W.stats.bad, 0), w: N.clients.map(c => J(c.W.stats)).join() };
    };
    const a = run(21), b = run(21), per = a.N.sent.filter(m => m.from === a.H.S.me).length / (a.N.t);
    check(name('twenty seconds on a wire 150 ± 50 ms long that loses a tenth and says a tenth twice, hosted by a server: every copy ends with the host\'s world; the same seed the same run'), a.same && !a.faults && a.state === b.state && a.w === b.w && per <= 46 && Math.max(...a.sizes) <= 2300, J({ same: a.same, faults: a.faults, again: a.w === b.w, per, most: Math.max(...a.sizes) }));
  }
}
/** E.HubWorld on E.Hub over 52in1's own client, a copy a page (hubPage), the hub played by the test */
async function hubWorldPages() {
  const name = s => `E.HubWorld on E.Hub: ${s}`, J = JSON.stringify;
  const page = (welcome, o = {}) => {
    const P = hubPage({ modules: ['hub-world'], ...o.page }), c = { P, list: [], states: 0, steps: 0 };
    const game = c.game = hubGame(P, { update: dt => { c.steps++; for (const t of c.list) if (c.W.host) t.x += 60 * dt; if (o.update) o.update(c); c.W.apply(dt); c.W.sweep(); } });
    const S = c.S = P.E.Hub.join({ game, modes: 'shared-world', world: b => c.W.world(b), state: b => (c.states++, c.W.state(b)), local: o.local });
    c.W = P.E.HubWorld.join(S, { game, kinds: { a: { list: () => c.list, born: t => t.x, make: (id, x) => ({ x }), pack: t => [Math.round(t.x * 10) / 10], lerp: [0], apply: (t, r) => { t.x = r[0]; } } }, input: { actions: ['jump', 'right'], of: () => game.input } });
    if (welcome) { P.welcome({ mode: 'shared-world', play: 'versus', ...welcome }); S.ready(); P.hub('start', { in: 3000 }); }
    return c;
  };
  const sends = (c, h) => c.P.sent('send').filter(m => !h || m.data.h === h), lines = [];
  // A packet from its opening brace: the stamp and serial change width. Then a world where each player moves every
  // frame and a record fits alone but never behind them all. It must get its turn, as must the player it displaced.
  {
    const P = hubPage({ modules: ['hub-world'] }), game = hubGame(P), dots = [0, 1, 2, 3].map(id => ({ id })), big = [{ id: 'a"b' }, { id: 'c' }];
    let n = 0;
    const S = P.E.Hub.join({ game, modes: 'shared-world', world: b => { n = b.n; return n <= 110 ? 'o'.repeat(b.bytes - 2) : W.world(b); } });
    const W = P.E.HubWorld.join(S, { game, kinds: {
      dot: { list: () => dots, id: d => d.id, first: true, pack: d => ({ x: n + d.id, pad: 'o'.repeat(n <= 180 ? 215 : 285) }) },
      'large"row': { list: () => big, id: d => d.id, pack: () => n <= 180 ? [n, 'é'.repeat(150)] : null }
    } });
    P.welcome({ mode: 'shared-world', n: 4 }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 9);
    const F = P.sent('send').filter(m => !m.reliable).map(m => m.data), size = f => Buffer.byteLength(J(f)), full = F.slice(0, 110), world = F.slice(110, 180), crowd = F.slice(180);
    const each = (name, id) => world.filter(f => f.d && f.d.r[name]?.some(r => (Array.isArray(r) ? r[0] : r.i) === id)).length;
    const heroes = dots.map(d => each('dot', d.id)), others = big.map(d => each('large"row', d.id));
    check(name('1,100 B of JSON including the envelope, through the countdown and frame 100'), full.length === 110 && full.every(f => size(f) === 1100) && !S.stats.refused, J({ frames: full.length, sizes: [...new Set(full.map(size))] }));
    check(name('an overdue record gets a turn in a full packet, and every moving player keeps getting turns'), world.length >= 60 && world.every(f => f.d && size(f) <= 1100) && Math.min(...heroes) > world.length * .7 && Math.min(...others) >= 5 && W.stats.wait < .45, J({ frames: world.length, heroes, others, most: Math.max(...world.map(size)), wait: W.stats.wait }));
    const turns = dots.map(d => crowd.filter(f => f.d?.r.dot?.some(p => p.i === d.id)).length);
    check(name('four players with room for only three in each packet: equal turns, every player at least every other frame'), crowd.length >= 85 && Math.max(...turns) - Math.min(...turns) <= 1 && crowd.every((f, i) => f.d?.r.dot?.length === 3 && size(f) <= 1100 && (!i || new Set([...f.d.r.dot, ...crowd[i - 1].d.r.dot].map(r => r.i)).size === 4)), J(turns));
    const before = W.stats.records;
    check(name('no world sent or record spent when the budget cannot hold even the header'), [0, 1, 10].every(bytes => W.world({ bytes, t: S.now + 1 }) === null) && W.stats.records === before, String(W.stats.records));
    lines.push(...P.warned());
  }
  // a host whose tab is hidden: no frame runs a step; its world goes on from a timer, and from the others' frames as often
  // as they come; its frames keep going out, and a tab shown again goes on as before
  {
    const c = page({ n: 2 }); await c.P.play(c.game, 60, 4); c.list.push({ x: 0 }); await c.P.play(c.game, 60, .5);
    const x0 = c.list[0].x, s0 = sends(c, 's').length; await c.P.wait(3000); const alone = (c.list[0].x - x0) / 60, perS = (sends(c, 's').length - s0) / 3;
    const x1 = c.list[0].x, n1 = c.steps; let moves = 0, was = c.list[0].x;
    for (let i = 0; i < 90; i++) { await c.P.wait(1000 / 30); c.P.hub('message', { from: 1, data: { h: 's', t: Math.round(c.S.now * 1000), n: i + 1, d: { i: 2, p: [0, 0] } } }); if (c.list[0].x !== was) moves++; was = c.list[0].x; }
    const led = (c.list[0].x - x1) / 60, right = c.W.input(1).down('right'), n2 = c.steps; await c.P.play(c.game, 60, 1); const shown = c.steps - n2;
    check(name('a hidden host\'s world goes on from a timer, as often as the others\' frames when they come, its own frames still 30 a second; shown again, a step is a step'),
      Math.abs(alone - 3) < .3 && Math.abs(perS - 30) <= 2 && Math.abs(led - 3) < .3 && moves > 75 && right && shown >= 118 && shown <= 122 && !c.S.stats.refused, J({ alone, perS, led, moves, right, shown, steps: n2 - n1, refused: c.S.stats.refused }));
    lines.push(...c.P.warned());
  }
  // a busy host: births, deaths and words each step, within the hub's bucket, the world's frames unharmed
  {
    const c = page({ n: 4 }, { update: q => { if (!q.S.playing) return; q.list.push({ x: q.steps }); if (q.list.length > 20) q.list.shift(); q.W.event('w', { pad: 'z'.repeat(200) }); } }); await c.P.play(c.game, 60, 4); const a = sends(c).length, f = sends(c, 's').length; await c.P.play(c.game, 60, 4);
    const all = (sends(c).length - a) / 4, perS = (sends(c, 's').length - f) / 4, big = Math.max(...sends(c).map(m => J(m.data).length));
    check(name('a busy host stays within the hub\'s bucket: 30 frames a second, 60 messages at most, none over 16 KB, none refused'), Math.abs(perS - 30) <= 1 && all <= 60 && big <= 16384 && !c.S.stats.refused, J({ perS, all, big, refused: c.S.stats.refused }));
    lines.push(...c.P.warned());
  }
  // a client: its frames to the host, its held keys let go when its tab is hidden; a server: its world to all, its state
  // never asked, no player of its own; a round offline: a host with stand-in seats, its play the one asked for
  {
    const c = page({ n: 2, me: 1 }); await c.P.play(c.game, 60, 3.5); c.game.input.press('ArrowRight'); c.game.input.press('KeyZ'); await c.P.play(c.game, 60, .2); const held = sends(c, 's').at(-1); await c.P.wait(600); const hidden = sends(c, 's').at(-1);
    check(name('a client\'s frames go to the host with its held keys and its presses; hidden, none is held'), held.to === 0 && held.data.d.i === 3 && held.data.d.p.join() === '1,1' && hidden.data.d.i === 0 && hidden.data.d.p.join() === '1,1' && c.W.client && !c.W.host, J({ held, hidden }));
    const s = page({ n: 2, me: 2, host: 2, server: true }); await s.P.play(s.game, 60, 3.5); s.list.push({ x: 1 }); await s.P.play(s.game, 60, .5);
    check(name('a server runs the world with no player: its frames go to all, its state is never asked'), s.W.host && s.W.server && s.states === 0 && s.W.input(2) === null && s.W.input(0) !== null && sends(s, 's').at(-1).to === undefined && J(sends(s, 's').at(-1).data.d.r).startsWith('{"a":[[1,'), J({ states: s.states, last: sends(s, 's').at(-1) }));
    const l = page(null, { page: { search: '' }, local: { seed: 3, mode: 'shared-world', play: 'versus', players: 3, limit: 60 } }); await l.P.wait(10); l.S.ready(); await l.P.play(l.game, 60, 5);
    check(name('a round offline is a host\'s, with stand-in seats and the play asked for; nothing posted'), l.W.host && l.S.play === 'versus' && l.S.players.length === 3 && l.S.playing && l.W.stats.frames > 100 && !l.P.posts.length, J({ host: l.W.host, play: l.S.play, frames: l.W.stats.frames }));
    const e = page({ n: 2, me: 1 }); await e.P.play(e.game, 60, 4); e.P.hub('end', { reason: 'host-left', standings: null }); await e.P.wait(1000); e.W.tick(.01); e.W.apply(.01);
    check(name('the host gone, the round over: inert, its timer stopped'), !e.W.active && !e.W.client && e.W.state({}) === null && !e.P.timers.length, J({ timers: e.P.timers.length }));
    lines.push(...c.P.warned(), ...s.P.warned(), ...l.P.warned(), ...e.P.warned());
  }
  check(name('no line from the client ([AIHub]) in any of these'), !lines.length, lines.slice(0, 3).join(' | '));
}
await hubs(); console.log('\nE.HubWorld, its copies on one wire (Node)'); hubWorlds(load({ console: { log() {}, warn() {}, error() {}, info() {} } })); await hubWorldPages();

if (process.argv.includes('--node')) { console.log(failures.length ? `\nFAILED ${failures.length} of ${passed + failures.length}:\n  ${failures.join('\n  ')}` : `\nall ${passed} checks without a browser passed`); process.exit(failures.length ? 1 : 0); }
// the lifecycle in a page: dispose() takes the engine's listeners away; loop: false runs only by advance()
const LIFE = () => {
  const E = My3D2dge, out = {};
  const g = new E.Game({ canvas: 'screen', res: 'snes' }); g.start({ update() {}, draw(r) { r.sky(['#000', '#000']); } });
  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyD' })); out.before = g.input.held.has('KeyD');
  window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyD' }));
  g.dispose(); window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyD' })); out.after = g.input.held.has('KeyD');
  out.current = E.current === null;
  const h = new E.Game({ canvas: 'screen', res: 'snes', loop: false }); let ups = 0, draws = 0;
  h.start({ update() { ups++; }, draw(r) { draws++; r.sky(['#000', '#000']); } });
  for (let i = 1; i <= 30; i++) window.__frame(i * 1000 / 60);
  out.idle = ups === 0 && draws === 0;
  out.steps = h.advance(1, { draw: true }); out.ups = ups; out.draws = draws;
  h.stop(); h.dispose();
  return out;
};
// the third-person kit's drawing: a footprint lifts a canopy over the tower under it, the decorate hook
// paints wall faces as they bake, r.marker turns into an arrow at the edge, r.sightCone stops at a wall
const DRAW3P = () => {
  const E = My3D2dge, out = { faces: [] }, mode = {};
  const map = new E.TileMap({ rows: ['#########', '#.......#', '#..TTT..#', '#..TTT..#', '#..TTT..#', '#.......#', '#.......#', '#########'], legend: { '#': 1, T: 2 },
    types: { 1: { h: 6 }, 2: { h: 60, decorate: f => { out.faces.push({ side: f.side, du: f.u1 - f.u0, z1: f.z1, fns: typeof f.at + typeof f.quad }); f.quad(f.u0 + 4, 20, f.u0 + 12, 32, '#00ff00'); } } } });
  const game = new E.Game({ canvas: 'screen', res: 'snes', view: 'iso', loop: false }), C = 72, w = 28;   // (a canopy over the 3 x 3 tower, anchored at its middle)
  const count = (hex, edge) => { const c = game.screen.buf, W = game.screen.W, H = game.screen.H, d = c.getContext('2d').getImageData(0, 0, W, H).data, [R, G, B] = E.hex(hex); let n = 0, inner = 0;
    for (let i = 0, p = 0; i < d.length; i += 4, p++) if (d[i] === R && d[i + 1] === G && d[i + 2] === B) { n++; const x = p % W, y = (p / W) | 0; if (x > 20 && x < W - 20 && y > 20 && y < H - 20) inner++; } return edge ? { n, inner } : n; };
  game.start({ update() {}, draw(r) {
    r.sky(['#000', '#000']); map.drawFloor(r); map.queueWalls(r);
    if (mode.canopy) r.queue(C, C - 16, 60, g => { const c = [r.w(C - w, C - 16 - w, 60), r.w(C + w, C - 16 - w, 60), r.w(C + w, C - 16 + w, 60), r.w(C - w, C - 16 + w, 60)], tip = r.w(C, C - 16, 76);
      for (let i = 0; i < 4; i++) E.px.poly(g, [c[i], c[(i + 1) % 4], tip], '#ff00ff'); }, mode.canopy === 'footprint' ? { footprint: [C - w, C - 16 - w, C + w, C - 16 + w] } : {});
    if (mode.marker) r.marker(mode.marker[0], mode.marker[1], 0, { color: '#ff00ff' });
    if (mode.cone) r.sightCone({ x: 120, y: C - 16, z: 0, facing: Math.PI }, { range: 150, fov: .5, color: '#00ffff', alpha: 1, map: mode.cone === 'map' ? map : undefined });
  } });
  game.follow({ x: C, y: C - 16, z: 0 }, { z: 20 });
  const frame = m => { for (const k in mode) delete mode[k]; Object.assign(mode, m); game.advance(1 / 120, { draw: true }); };
  frame({}); out.green = count('#00ff00');
  frame({ canopy: 'plain' }); out.plain = count('#ff00ff');
  frame({ canopy: 'footprint' }); out.footprint = count('#ff00ff');
  frame({ marker: [C, C] }); out.onScreen = count('#ff00ff', true);
  frame({ marker: [C + 4000, C] }); out.offScreen = count('#ff00ff', true);
  frame({ cone: 'open' }); out.coneOpen = count('#00ffff');
  frame({ cone: 'map' }); out.coneMap = count('#00ffff');
  return out;
};
// the x-ray: a hero behind a tall wall or a tall prop shows through it (a checker of its color in the
// 'dither' style, so it can be counted), not behind a cut-down wall or low grass; hides: true makes a low prop hide; the
// outline is on by default and outline: false leaves it out
const XRAY = () => {
  const E = My3D2dge, out = {}, mode = {}, T = 16, C = 3.5 * T, trans = E.style.trans;
  const box = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [18, 18, 30]]] };
  const map = new E.TileMap({ rows: ['.......', '.......', '.......', '.......', '.......', '.......', '.......'], legend: {}, types: { 2: { h: 48 }, 3: { h: 6 } } });
  const game = new E.Game({ canvas: 'screen', res: 'snes', view: 'iso', loop: false });
  const count = hex => { const c = game.screen.buf, d = c.getContext('2d').getImageData(0, 0, game.screen.W, game.screen.H).data, [R, G, B] = E.hex(hex); let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] === R && d[i + 1] === G && d[i + 2] === B) n++; return n; };
  game.start({ update() {}, draw(r) {
    r.sky(['#000', '#000']); map.drawFloor(r); map.queueWalls(r);
    r.actor(C, C, 0, (g, ox, oy) => E.px.rect(g, ox - 4, oy - 30, 8, 30, '#00ff00'), { xray: { color: '#ff00ff', outline: mode.ol, actors: !!mode.box } });
    if (mode.box) r.shape(box, C + 8, C + 8, 0, mode.box);
    if (mode.prop) r.prop(mode.prop, C + 9, C + 9, 0, Object.assign({ size: 2 }, mode.po));
  } });
  game.follow({ x: C, y: C, z: 0 }, { z: 16 });
  const frame = (cell, m) => { map.set(4, 4, cell); for (const k in mode) delete mode[k]; Object.assign(mode, { ol: false }, m); game.advance(1 / 120, { draw: true }); };
  E.style.trans = 'dither';
  frame(2, {}); out.tall = count('#ff00ff');
  frame(3, {}); out.low = count('#ff00ff');
  frame(0, { prop: 'grass' }); out.grass = count('#ff00ff');
  frame(0, { prop: 'grass', po: { hides: true } }); out.grassHides = count('#ff00ff');
  frame(0, { prop: 'pillar', po: { size: 1 } }); out.pillar = count('#ff00ff');
  frame(0, { box: { alpha: .4, hides: true } }); out.solid = count('#ff00ff');
  frame(0, { box: { alpha: .4, hides: false } }); out.seen = count('#ff00ff');
  frame(2, { ol: undefined }); out.outline = count('#e8fdff');
  frame(2, { ol: false }); out.noOutline = count('#e8fdff');
  E.style.trans = trans; game.dispose();
  return out;
};
// E.Shell over a game run by advance(): the HUD, the pause screen, focus moved by the game's input, input held back from
// the game while a screen is open, a button's act, settings, the toast's time, dispose
const SHELL = () => {
  const E = My3D2dge, out = {}, q = s => document.querySelector(s), texts = s => [...document.querySelectorAll(s)].map(e => e.textContent);
  const game = new E.Game({ canvas: 'screen', res: 'snes', loop: false, input: 'THIRDPERSON' }), I = game.input;
  const ui = new E.Shell(game, { screens: { pause: { text: 'The objective' }, help: { keys: [['WASD', 'Move']] } },
    settings: { items: ['motion', { key: 'cones', label: 'Cones', value: true }], onChange: (s, k) => { out.changed = k; } } });
  game.start({ scenes: { play: { pausable: true, update() {
    if (I.pressed('attack')) out.attacked = (out.attacked || 0) + 1;
    ui.hud({ objective: { title: 'Steal it', at: { x: 160, y: 0, z: 40 }, from: { x: 0, y: 0, z: 0 } }, prompt: { key: 'E', label: 'Take', progress: .5 }, bars: [{ value: 2, max: 3, kind: 'pips' }] });
  }, draw(r) { r.sky(['#000', '#000']); } } }, scene: 'play' });
  const step = (n = 1) => game.advance(n / 120);
  step();
  out.obj = q('.esh-obj').textContent; out.prompt = q('.esh-pr').textContent; out.pips = [document.querySelectorAll('.esh-pips i').length, document.querySelectorAll('.esh-pips i.off').length];
  I.tap('pause'); step(2);
  out.pause = ui.screen; out.paused = game.paused; out.buttons = texts('.esh-sh button'); out.focus = document.activeElement.textContent; out.hudHidden = q('.esh-obj').hidden;
  // (a tap holds its action through the next step: step twice before tapping the same one again, as a key is let go)
  I.tap('down'); step(2); out.f1 = document.activeElement.textContent; I.tap('down'); step(2); out.f2 = document.activeElement.textContent;
  I.tap('confirm'); step(2); out.s1 = ui.screen; I.tap('cancel'); step(2); out.s2 = ui.screen; I.tap('cancel'); step(2); out.s3 = ui.screen; out.resumed = !game.paused;
  ui.show('results', { title: 'Done', stats: [['1', 'A']], medals: [['M', true]], actions: [['Again', () => { out.again = true; }], { label: 'Hit', act: 'attack' }] });
  I.tap('attack'); step(2); out.heldBack = out.attacked || 0;
  document.querySelectorAll('.esh-sh button')[1].click(); step(); out.actPassed = out.attacked || 0;
  out.results = q('.esh-stats').textContent + '|' + q('.esh-med').textContent;
  ui.show('settings', { tab: 'Comfort' }); [...document.querySelectorAll('.esh-sh .esh-row')].find(r => /Reduce motion/.test(r.textContent)).querySelector('[role=switch]').click(); step(); out.motion = game.reduceMotion; out.still = ui.root.classList.contains('esh-still'); out.saved = ui.settings.motion;
  ui.hide(); ui.toast('Hi'); out.toastOn = q('.esh-toast').classList.contains('on'); step(600); out.toastOff = !q('.esh-toast').classList.contains('on');
  game.dispose(); out.gone = !q('.esh') && game.shell === null;
  return out;
};
// docs/ASSETS.md's examples in a game: the surfaces (on a small map), the stool, the worked entries (as card-<id>), and
// the use block in draw (its shape, its solid and its sprite); what is drawn with and without it, and every warning
const CARD = ([use, surf, entry, worked]) => {
  const E = My3D2dge, out = { warns: [] }, warn = console.warn; console.warn = (...a) => { out.warns.push(a.join(' ')); warn(...a); };
  const rows = ['#####', '#.~..', '#....', '#....'], legend = { '#': 1, '~': { floor: 'water' } };
  const { map, level } = new Function('E', 'rows', 'legend', surf + '\nreturn { map, level };')(E, rows, legend);
  new Function('E', entry)(E);
  const cards = new Function('return {' + worked + '}')(); for (const k in cards) E.SHAPES['card-' + k] = cards[k];
  const game = new E.Game({ canvas: 'screen', res: 'snes', view: 'iso', loop: false }), mode = {}, made = new Function('E', 'r', 'map', 'x', 'y', use + '\nreturn icon;');
  let last = null; const lit = () => { const c = game.screen.buf, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (last && (d[i] !== last[i] || d[i + 1] !== last[i + 1] || d[i + 2] !== last[i + 2])) n++; last = d; return n; };   // (pixels changed since the last frame)
  game.start({ update() {}, draw(r) { r.sky(['#000', '#000']); map.drawFloor(r); map.queueWalls(r); if (mode.use) out.icon = made(E, r, map, 40, 30); } });
  game.follow({ x: 40, y: 32, z: 0 });
  game.advance(1 / 120, { draw: true }); lit(); game.advance(1 / 120, { draw: true }); out.still = lit();
  mode.use = true; game.advance(1 / 120, { draw: true }); out.withUse = lit();
  out.solids = (map.solids || []).length; out.icon = !!(out.icon && out.icon.w);
  out.stool = !!E.SHAPES.stool; out.cards = Object.keys(cards);
  out.drawn = ['stool', ...out.cards.map(k => 'card-' + k)].filter(id => (E.shapeInfo(id, { view: E.VIEWS.iso }) || {}).pixels > 20);
  out.level = !!(level && level.w); out.mossy = !!E.MATERIALS.mossy;
  console.warn = warn; return out;
};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
{
  console.log('\nin Chromium, on a virtual clock');
  const html = '<!doctype html><html><body style="margin:0"><canvas id="screen"></canvas><script>(' + CLOCK + ')()</script><script>' + engineSource().replace(/<\/script/gi, '<\\/script') + '</script></body></html>';
  const run = async (fn, arg) => {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.setContent(html);
    let r; try { r = await page.evaluate(fn, arg); } catch (e) { await page.close(); throw new Error(e.message + (errors.length ? '\n  page errors: ' + errors.join(' | ') : '')); }
    await page.close();
    if (errors.length) check('no errors', false, errors.join(' | '));
    return r;
  };
  const rates = {};
  for (const hz of [60, 90, 120, 144]) rates[hz] = await run(PLAY, hz);
  for (const hz of [60, 90, 120, 144]) console.log(`  ${String(hz).padStart(3)} Hz: steps per frame ${rates[hz].steps.join(',')}..., ${rates[hz].total} in 2.5 s, jump peak ${rates[hz].peak.toFixed(4)}, state ${rates[hz].state}`);
  for (const hz of [90, 120, 144]) check(`the same state at ${hz} Hz as at 60 Hz`, rates[hz].state === rates[60].state, rates[hz].state + ' vs ' + rates[60].state);
  { // the mouse's chorded buttons, as Chromium sends them (a second button's press and release come as pointermoves):
    // right held to aim, a left click fires; either let go first, the other stays held
    const page = await browser.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await page.setContent(html);
    const at = await page.evaluate(() => { const g = window.__g = new My3D2dge.Game({ canvas: 'screen', res: [320, 240], input: { ...My3D2dge.Input.DEFAULT, fire: ['Mouse0'], aim: ['Mouse2'] } }); g.start({ update() {}, draw() {} });
      const r = document.getElementById('screen').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await page.mouse.move(at[0], at[1]); const seen = [];
    for (const [f, b] of [['down', 'right'], ['down', 'left'], ['up', 'left'], ['down', 'left'], ['up', 'right'], ['up', 'left']]) { await page.mouse[f]({ button: b }); seen.push(await page.evaluate(() => ['fire', 'aim'].filter(a => __g.input.down(a)).join('+') || '-')); }
    await page.close();
    check('the mouse\'s chorded buttons: right held, a left click fires and lets go; right let go first, left stays held', seen.join(' ') === 'aim fire+aim aim fire+aim fire -' && !errors.length, seen.join(' ') + ' ' + errors.join(' | '));
  }
  { // the device's font draws what the pixel font lacks: Chinese lights far more pixels than '??' would; an Arabic line in a
    // box (wrap) ends at the box's right edge; a mixed line puts the pixel letters and the device's on one baseline
    const page = await browser.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await page.setContent(html);
    const r = await page.evaluate(() => {
      const E = My3D2dge, cv = document.createElement('canvas'); cv.width = 200; cv.height = 40; const g = cv.getContext('2d');
      const lit = (f, box) => { g.clearRect(0, 0, 200, 40); f(); const d = g.getImageData(0, 0, 200, 40).data; let n = 0, x0 = 999, x1 = -1; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) { n++; const x = (i >> 2) % 200; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } return { n, x0, x1 }; };
      return { han: lit(() => E.font.text(g, '你好', 4, 4, '#fff', false)), qq: lit(() => E.font.text(g, '??', 4, 4, '#fff', false)), ar: lit(() => E.font.text(g, 'مرحبا بالعالم', 10, 4, '#fff', { outline: false, wrap: 150 })), w: E.font.width('你好') };
    });
    await page.close();
    check(`the fonts draw letters they lack with the device's font (你好 lights ${r.han.n} pixels, ?? ${r.qq.n}); an Arabic line in a box ends at its right edge (x ${r.ar.x1} of 160)`, r.han.n > 2 * r.qq.n && r.w >= 20 && r.ar.n > 20 && r.ar.x1 >= 150 && r.ar.x1 <= 161 && r.ar.x0 > 20 && !errors.length, JSON.stringify(r) + ' ' + errors.join(' | '));
  }
  const B = {}, node = new Function('My3D2dge', 'return (' + BEATS + ')')(load())(60, true); for (const hz of [60, 90, 120, 144]) B[hz] = await run(BEATS, hz);
  check('the music clock: its beats, an at(), a synced song\'s pause, a tempo change and a layer on the same steps headless (Node) and in the browser at 60, 90, 120 and 144 Hz', node.split(' ').length > 8 && [60, 90, 120, 144].every(hz => B[hz] === node), 'Node: ' + node + (B[60] !== node ? ' | 60 Hz: ' + B[60] : ''));
  check('60 Hz runs two steps a frame', rates[60].steps.every(s => s === 2), rates[60].steps.join(','));
  check('120 Hz runs one step a frame', rates[120].steps.every(s => s === 1), rates[120].steps.join(','));
  check('every step is 1/120 s of real time, slow motion half that', rates[60].dts.length === 2 && rates[60].dts.includes(1 / 120) && rates[60].dts.includes(1 / 240), rates[60].dts.join(', '));
  check('2.5 s of real time at half speed for 0.5 s is 2.25 s of game time', Math.abs(rates[60].time - 2.25) < 1e-9, String(rates[60].time));
  check('game.alpha is the part of a step left over', rates[144].alpha >= 0 && rates[144].alpha < 1, String(rates[144].alpha));
  const R = await run(RULES);
  check('slow motion makes steps shorter, not fewer', R.slow.steps === 20 && Math.abs(R.slow.dt - .3 / 120) < 1e-15, JSON.stringify(R.slow));
  check('above timeScale 1 a step is split so none is longer than 1/120 s', R.fast.steps === 40 && R.fast.dt === 1 / 120, JSON.stringify(R.fast));
  check('at timeScale 0 input still ticks and game time stands still', R.pressedAtZero && R.stillAtZero, JSON.stringify(R));
  check('paused, input still ticks (pause toggles back)', R.unpaused);
  check('fps reads real time (10 frames a second reads 10)', R.fps === 10 && Math.round(R.frameMs) === 100, 'fps ' + R.fps + ', frameMs ' + R.frameMs);
  check('audio.duck(on) is public', R.duck);
  check('the first frame updates before it draws, even when it comes at once', R.firstUpdates);
  const LF = await run(LIFE);
  check('dispose() removes the engine\'s listeners', LF.before && !LF.after && LF.current, JSON.stringify(LF));
  check('loop: false waits for advance(), which runs fixed steps and draws when asked', LF.idle && LF.steps === 120 && LF.ups === 120 && LF.draws === 1, JSON.stringify(LF));
  const S = await run(SHELL);
  console.log('  shell:', JSON.stringify(S));
  check('E.Shell\'s HUD shows the state it is given (the objective\'s distance and height, the prompt, the pips)', /Steal it/.test(S.obj) && /20 m/.test(S.obj) && /ABOVE/.test(S.obj) && /Take/.test(S.prompt) && S.pips.join() === '3,1', JSON.stringify([S.obj, S.prompt, S.pips]));
  check('E.Shell\'s pause screen follows game.paused, with Resume, Settings, Controls, Full screen and Help, the HUD hidden', S.pause === 'pause' && S.paused && S.buttons.join() === 'Resume,Settings,Controls,Full screen,Help' && S.focus === 'Resume' && S.hudHidden, JSON.stringify(S));
  check('E.Shell: the game\'s input moves the focus, confirm opens, cancel goes back, then resumes', S.f1 === 'Settings' && S.f2 === 'Controls' && S.s1 === 'controls' && S.s2 === 'pause' && S.s3 === null && S.resumed, JSON.stringify(S));
  check('E.Shell holds the game\'s input back while a screen is open; a button\'s act reaches it', S.heldBack === 0 && S.actPassed === 1 && /A/.test(S.results), JSON.stringify(S));
  check('E.Shell settings apply (reduce motion) and tell the game', S.motion === true && S.still && S.saved === true && S.changed === 'motion', JSON.stringify(S));
  check('E.Shell toasts time out; dispose() takes it away', S.toastOn && S.toastOff && S.gone, JSON.stringify(S));
  const D = await run(DRAW3P);
  console.log('  third person:', JSON.stringify(Object.assign({}, D, { faces: D.faces.length })));
  check('r.marker: a diamond on screen, an arrow at the edge off it', D.onScreen.inner > 10 && D.offScreen.n > 10 && D.offScreen.inner === 0, JSON.stringify([D.onScreen, D.offScreen]));
  check('types[id].decorate(face) is called for each face with its side, u0..u1, z1, at and quad, and paints it', D.faces.length >= 4 && new Set(D.faces.map(f => f.side)).size >= 2 && D.faces.every(f => f.du === 16 && f.z1 === 60 && f.fns === 'functionfunction') && D.green > 20, JSON.stringify(D.faces.slice(0, 2)) + ' green ' + D.green);
  check('a footprint sorts a canopy over every block under it', D.footprint > D.plain + 20, D.plain + ' -> ' + D.footprint);
  check('r.sightCone stops at a wall (with map)', D.coneMap > 0 && D.coneMap < D.coneOpen / 4, D.coneOpen + ' -> ' + D.coneMap);
  // Two pending frames, no physical adapter required. The completion promises can
  // both reject when the device is lost. Chromium must have no unhandled rejection.
  const lost = await run(async () => {
    const game = new My3D2dge.Game({ canvas: 'screen', loop: false });
    let calls = 0, draws = 0;
    game.start({ update() {}, draw(r) { draws++; r.sky(['#000', '#000']); } });
    const lamp = game.enableGPU({ enabled: false, onStatus() { calls++; } });
    lamp.ready = true;
    const queue = { onSubmittedWorkDone: () => Promise.reject(new Error('lost in flight')) };
    const first = lamp._submitted(queue), second = lamp._submitted(queue), pending = lamp._inflight;
    await Promise.all([first, second]);
    lamp._fail(new Error('device lost'));
    game.advance(1 / 60, { draw: true });
    const state = { pending, free: lamp._inflight, calls, reason: lamp.failed, active: lamp.ready, draws };
    game.dispose(); return state;
  });
  check('two rejected GPU submissions free both slots and report one failure', lost.pending === 2 && !lost.free && lost.calls === 1 && lost.reason === 'lost in flight' && !lost.active && lost.draws > 0, JSON.stringify(lost));
  const X = await run(XRAY);
  console.log('  x-ray:', JSON.stringify(X));
  check('x-ray: a tall wall or a tall prop in front shows the hero through it; a cut-down wall or low grass doesn\'t', X.tall > 20 && X.pillar > 20 && X.low === 0 && X.grass === 0, JSON.stringify(X));
  check('x-ray: a translucent shape in front of a crowd respects hides', X.solid > 20 && X.seen === 0, JSON.stringify(X));
  check('x-ray: hides: true makes a low prop hide; the outline is on by default, outline: false leaves it out', X.grassHides > 0 && X.outline > 10 && X.noOutline === 0, JSON.stringify(X));
  const CODE = FENCED('docs/ASSETS.md').map(x => x.code), K = await run(CARD, CODE);
  console.log('  the asset card:', JSON.stringify(Object.assign({}, K, { warns: K.warns.length })));
  check('docs/ASSETS.md has its four examples (use, surfaces, an entry, worked entries)', CODE.length === 4 && K.cards.length >= 6, CODE.length + ' blocks, ' + K.cards.length + ' worked entries');
  check('docs/ASSETS.md\'s examples keep what they add (E.SHAPES, E.MATERIALS) and build their maps', K.stool && K.mossy && K.level, JSON.stringify(K));
  check('docs/ASSETS.md\'s examples draw without a warning: the shape, the solid, the sprite, the stool and every worked entry', !K.warns.length && !K.still && K.withUse > 120 && K.solids >= 1 && K.icon && K.drawn.length === K.cards.length + 1, K.warns.join(' | ') + ' ' + JSON.stringify(K));
  // a page's bare <canvas id="screen">, with no CSS of its own, fills the window; one the page gave a size keeps it
  for (const [tag, want] of [['<canvas id="screen"></canvas>', '900x500'], ['<canvas id="screen" width="300" height="150"></canvas>', '300x150'], ['<canvas id="screen" style="width:400px;height:200px"></canvas>', '400x200']]) {
    const page = await browser.newPage({ viewport: { width: 900, height: 500 } }); await page.setContent('<!doctype html><body>' + tag + '</body>'); await page.addScriptTag({ content: readFileSync(join(root, CORE), 'utf8') });
    const got = await page.evaluate(() => { new My3D2dge.Game({ res: 'ps1', loop: false }).start({ update() {}, draw() {} }); const b = document.getElementById('screen').getBoundingClientRect(); return Math.round(b.width) + 'x' + Math.round(b.height); });
    await page.close(); check(`${tag.length < 35 ? 'a bare canvas fills the window' : 'a canvas with a size keeps it'}`, got === want, got + ', want ' + want);
  }
  // the complete games among the examples (API.md's quick start): they start, take a start press and play, without errors
  for (const x of EXAMPLES.filter(x => /^\(\(\) => \{/.test(x.code.trim()))) {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const at = html.lastIndexOf('</body>');   // (the last: a manual may hold one of its own)
    await page.setContent(html.slice(0, at) + '<script>' + x.code.replace(/<\/script/gi, '<\\/script') + '</script>' + html.slice(at));
    const r = await page.evaluate(() => { let f = 0; const run = n => { for (let i = 0; i < n; i++) window.__frame(++f * 1000 / 60); };
      run(60); const g = My3D2dge.current; g.input.tap('start'); g.input.tap('confirm'); run(60); g.input.hold('right'); run(120);
      const d = g.screen.ctx.getImageData(0, 0, g.screen.W, g.screen.H).data, n = new Map(); let top = 0; for (let i = 0; i < d.length; i += 4) { const k = d[i] << 16 | d[i + 1] << 8 | d[i + 2], v = (n.get(k) || 0) + 1; n.set(k, v); top = Math.max(top, v); }
      return { scene: g.sceneName, errors: g.errors.length, filled: +(1 - top * 4 / d.length).toFixed(2) }; });   // (filled: the share of the screen that is not its commonest color)
    await page.close();
    check(`${x.file} example ${x.name} plays, and draws`, !errors.length && !r.errors && r.filled > .1, errors.join(' | ') + JSON.stringify(r));
  }
}
await browser.close();

console.log(failures.length ? `\nFAILED ${failures.length} of ${passed + failures.length}:\n  ${failures.join('\n  ')}` : `\nall ${passed} contract checks passed`);
process.exit(failures.length ? 1 : 0);
