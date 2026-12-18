// Contract tests: one test for each documented behavior an agent relies on, on both editions (the full engine and the
// agent edition). A promise in API.md, AI_GUIDE.md or a header that no test holds drifts: the old header promised the
// same motion at 60, 120 and 144 Hz for months while the step size followed the refresh rate.
//   the clock      the same inputs at 60, 90, 120 and 144 Hz give the same state after the same time; steps are 1/120 s
//                  of real time, slow motion shortens them, pause and timeScale 0 still tick input, fps reads real time,
//                  the first frame updates before it draws; a key pressed and let go during a 0.4 s hit-stop is
//                  pressed() and released() once, on the first step after it (a click and player 2's press too)
//   the mouse      a second button pressed or let go while one is held (Chromium sends a pointermove, not a down or
//                  up), by real mouse input: right held to aim, a left click fires; either let go first, the other holds
//   flow fields    a FlowField follows map.block() and map.set() at its next update
//   heights        E.HEIGHTS, map.ray/sight/standable/ledge/landing/drop/arcClear, E.inArc's dz, E.sameLevel, E.targets
//                  and FlowField over heights, on small maps (a roof edge, a kerb, a gap, a planter, a guard above)
//   tactics        the grid module's reach over heights past allies, shapes of effect, facing and blows from behind, threat maps
//   strategy       the pointer's gestures (a box, a long press and a box, a double tap, a pan, a zoom's point); the free
//                  camera in every ground view and turn (a drag keeps the world under the finger, a zoom keeps it under
//                  the pointer, bounds, keys); the strategy module's selection and orders by scripted pointer input in
//                  every ground view (a box, a click, a double click, a right click's move in formation and attack,
//                  control groups), gathering, training, building, an AI's build order and wave, fog; a rally point; an
//                  AI that makes its losses again and mines nearest home; the day clock and needs
//   clicks         the click module (full engine): paths round a walk area's holes from random points, the shortest (a
//                  fine grid's Dijkstra never beats them) and inside; a walk the same at 60, 90, 120 and 144 Hz; a click
//                  walks, a click on a hotspot does its verb (two buttons), a right click looks, Sierra's cursor turns;
//                  rules (an item on an item either way round, an item used on someone given), exits after the fade,
//                  state and restore; the story's log, auto and skip; a tap on a dialog's choice picks it
//   physics toys   the physics module on both editions: a ball at twice its top speed never passes through a wall, a
//                  thin segment or a flipper (from every direction, flippers swinging); a table's world the same at 60,
//                  90, 120 and 144 Hz; bounces, friction, a stack that sleeps upright, layers, sensors, a kicker, a
//                  bumper's kick, a kinematic paddle, ray and query. The terrain module: carving (hard ground stays),
//                  adding, polygons, the ground below, normals, a circle's hit, a ray, a walker on slopes, steps and
//                  walls, falling and landing, a physics ball resting on it; in Chromium only the chunks a change
//                  touched are drawn again
//   the matrix     what 96 builders patched into the engine (cc-matrix, v0.85.2; docs/HANDOFF-MATRIX.md): the font draws
//                  every symbol input.label() returns and the accented letters, from the agent edition's table of digit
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
//   the cape       E.Humanoid's cloth on both editions: a walk's start lifts it no higher than 40 degrees and a run's no
//                  higher than 80, though a run still trails it; half a turn on the spot leaves it out at his side no
//                  longer than a twentieth of a second (it would show edge-on, a stick at his hip)
//   picking        map.pick on a map of heights in every ready-made view, turned four ways and zoomed: the cell and face
//                  the line of sight meets first, against a test of every cell's box; the camera's offset; off the map;
//                  in Chromium, r.pick on a body drawn from its kept image (r.actor's every) the box it has redrawn
//   audio          audio.duck(on) is public
//   third person   E.sees, E.hears, maps built in code (fill, setFloor) and r.marker's edge arrow on both editions; on the
//                  full one E.Mover climbs, vaults, leaps a gap, hops down, rolls, takes fall damage and jumps once a press,
//                  E.ACTIONS and E.Action (your own, paired, invulnerable, cancellable), E.Suspicion, FlowField jump links
//                  and next(), and in Chromium footprint sorting, the decorate hook and r.sightCone cut by a wall
//   shell          E.Shell: its HUD shows the state it is given, its pause screen follows game.paused (with the standard
//                  menu's Settings, Controls and Full screen), the game's input moves the focus and is held back while a
//                  screen is open, a button's act reaches the game, settings apply, toasts time out, dispose() takes it
//                  away; headless it keeps its screens' names (the standard features in depth: tools/standard-test.mjs)
//   dialogs        E.Dialog's markup on both editions: the letters alone are wrapped and typed, a run's speed and a pause
//                  take their time, a value comes from say's vars over the box's, braces that aren't markup stay, confirm
//                  finishes the page past its pauses; a map of more than 128 x 128 cells bakes its floor in chunks
//   stories        the story module's dialogue graphs on both editions: conditions (flags, comparisons, quests, lists,
//                  functions), choices filtered by theirs and picked with the keys, gotos, set and add, quests taken and
//                  done, events after the line and a choice's event holding the story till resume(), balloons, state and
//                  restore, a missing node refused
//   rpgs           the rpg module on both editions: stacks and slots (nothing added when it won't fit), a grid's places,
//                  levels and their gains, gear worn and compared, status effects, items used, rewards shared by the
//                  living, shops, damage's bounds, encounters by zone, a party saved and restored
//   modules        every module's manual (engine/modules/): its fenced examples run on each edition it loads after
//   52in1 sessions the hub module (E.Hub) on both editions over 52in1's own client (vendor/hub/session.js, run first in a
//                  context of its own as a page pastes it) and a hub scripted on a virtual clock: inert with no client or
//                  an inactive one, rng bit for bit the client's, the hello from the head (as round.js modesOf deals
//                  it), ready once and only after the welcome, the clock and phases, the input lock (before play, after
//                  a result, after the end, with the loop left running too), progress once a second at 30, 60 and 144
//                  Hz (0 with no score()), result and finish guarded, time-up answered in the same task, the end, 30
//                  frames a second at 24 to 144 Hz and through a stall (a lower rate raised), sizes and one-offs (a
//                  ghost's riding within 16 KB), Track, events kept in order, the card's keys, leaves, a newer hub's
//                  events, the agent edition's fallback timer, a local round; any [AIHub] line the client prints fails
//                  (52in1's hub-check fails on one)
//   handoff        the handoff package: the template game headless and in a browser, the asset tools on the package
//                  alone, every kit headless (kits/test.mjs) and in a browser at each deep link its table names, and
//                  every path the cards name there (the package's own pages: only what it holds)
//   the asset card docs/ASSETS.md's examples: on the full engine the shapes draw, the solid is placed, the sprite made, the
//                  surfaces take their materials and every worked entry draws; on the agent edition they run, the
//                  registries keep what a game adds and the calls warn (the suite in depth: tools/assets-test.mjs)
// Usage: node tools/contract-test.mjs [--node]   (exit code 1 on a failure; --node runs only the part without a browser). What runs without a screen runs in Node; the game loop
// runs in headless Chromium on a virtual clock (CHROMIUM_PATH picks a browser).
import { chromium } from './browser.mjs';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as loadEngine, engineSource, modules, forEdition, examplesOf } from './engine-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const EDITIONS = [['full', 'engine/my-3d2dge.js'], ['agent', 'engine/my-3d2dge-agent.js']];
const failures = [];
let passed = 0;
const check = (name, ok, detail = '') => { if (ok) passed++; else { failures.push(name + (detail ? ': ' + detail : '')); console.log('  FAIL ' + name + (detail ? ': ' + detail : '')); } };
/** the engine loaded in Node with its modules, as a game's scripts would load it (a context of its own per call) */
const load = (file, o) => loadEngine(EDITIONS.find(e => e[1] === file)[0], o);

// the fenced examples of the cards and the index (```js name ... ```; a name starting full- is the full engine's only), and
// of each module's manual on the editions it loads after (x.editions)
const FENCED = file => examplesOf(readFileSync(join(root, file), 'utf8')).map(x => Object.assign(x, { file }, /^full-/.test(x.name) ? { editions: ['full'], card: true } : null));
const MODS = modules();
const EXAMPLES = [...FENCED('API.md'), ...FENCED('API-INDEX.md'),
  ...[...MODS.values()].flatMap(m => examplesOf(m.manual).map(x => Object.assign(x, { file: m.file, editions: EDITIONS.map(e => e[0]).filter(ed => forEdition(ed, [m.name], MODS).some(f => f.name === m.name)) })))];

// ---- in Node: what needs no screen
for (const [ed, file] of EDITIONS) {
  const E = load(file);
  console.log(`\n${ed} edition (Node)`);
  // flow fields follow the map: a corridor along the top, a way round along the bottom
  const map = new E.TileMap({ rows: ['#########', '#.......#', '#.#####.#', '#.......#', '#########'], legend: { '#': 1 }, types: { 1: { h: 24 } } });
  const flow = new E.FlowField(map), T = map.T, d = (cx, cy) => flow.d[cy * map.w + cx];
  const at = () => { flow.update(1.5 * T, 1.5 * T); return d(7, 1); };
  check(`${ed}: flow field, open corridor`, at() === 6, 'distance ' + d(7, 1));
  const v0 = map.version; map.block(4, 1);
  check(`${ed}: block() bumps map.version`, map.version === v0 + 1);
  map.block(4, 1); check(`${ed}: block() with the same value leaves map.version`, map.version === v0 + 1);
  check(`${ed}: flow field follows block()`, at() === 10, 'distance ' + d(7, 1) + ', want 10 (round the bottom)');
  map.block(4, 1, false); check(`${ed}: flow field follows unblocking`, at() === 6, 'distance ' + d(7, 1));
  map.set(4, 1, 1); check(`${ed}: flow field follows set() closing a door`, at() === 10, 'distance ' + d(7, 1));
  map.set(4, 1, 0); check(`${ed}: flow field follows set() opening a door`, at() === 6, 'distance ' + d(7, 1));
  heights(E, ed);
  picks(E, ed);
  examples(E, ed);
  lifecycle(E, ed);
  seesAndMaps(E, ed);
  if (ed === 'full') thirdPerson(E, ed);   // (the rest of the kit is the full engine's)
  if (ed === 'full') motion(E, ed);   // (M1's sections are the full engine's)
  if (ed === 'full') traversal(E, ed);   // (and M5's moves)
  grids(E, ed);   // (the grid and gen modules load after either edition)
  arcades(E, ed);   // (and the arcade module)
  rooms(E, ed);   // (and the rooms module)
  views(E, ed);   // (and the mode7 and road modules)
  meshes(E, ed);   // (the mesh module)
  drive(E, ed);   // (and the drive module: its races on the full engine, which has E.Path)
  dialogs(E, ed);
  if (ed === 'full') strategies(E, ed);   // (the gestures, the free camera and the strategy module are the full engine's)
  if (ed === 'full') clicks(E, ed);   // (and the click module)
  stories(E, ed);   // (the story and rpg modules load after either edition)
  physicsToys(E, ed);   // (and the physics and terrain modules)
  rpgs(E, ed);
  shellHeadless(E, ed);
  matrixFixes(E, ed);
  matrixInput(E, ed);
  matrixHeadless(E, ed);
  hitStops(E, ed);
  if (ed === 'full') matrixInput2(E, ed);   // (additions of the full engine's)
  matrixRig(E, ed);
  capeCloth(E, ed);
}

// the matrix run's input (docs/HANDOFF-MATRIX.md, Part 1): the host's Create + Options, a world that steps under the
// menu, a layout change that keeps the keys held, a half keyboard's own layout, the attract mode woken by any player
function matrixInput(E, ed) {
  const scene = (o = {}) => Object.assign({ pausable: true, update() {} }, o);
  // Create + Options is the host's (the AI Hub opens its bar on it): Options while Create is held is no press
  const hg = new E.Game({ headless: true }), HI = hg.input; hg.start({ scenes: { play: scene() }, scene: 'play' }); hg.advance(.05);
  HI.press('Pad8'); HI.press('Pad9'); hg.advance(.05);
  const chord = { paused: hg.paused, start: HI.down('start') || HI.down('pause') };
  HI.release('Pad8'); hg.advance(.05); const after = hg.paused;   // (Create let go first, Options still held: still nothing)
  HI.release('Pad9'); hg.advance(.05); HI.press('Pad9'); hg.advance(.05); const alone = hg.paused; HI.release('Pad9');
  check(`${ed}: Options while Create is held (the host's chord) is no pause and no Start; alone it pauses`, !chord.paused && !chord.start && !after && alone, JSON.stringify({ chord, after, alone }));
  if (ed === 'full') {   // a pad no player holds: Create + Options joins no one
    const btn = () => ({ pressed: false, value: 0 }), pad = i => ({ index: i, id: 'pad ' + i, connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }), pads = [pad(0), pad(1)];
    const EP = load('engine/my-3d2dge.js', { globals: { navigator: { getGamepads: () => pads } } }), jg = new EP.Game({ headless: true });
    jg.start({ scenes: { play: scene() }, scene: 'play' }); jg.allowJoin({ max: 2 }); pads[0].buttons[0].pressed = true; jg.advance(.05); pads[0].buttons[0].pressed = false; jg.advance(.05);
    pads[1].buttons[8].pressed = pads[1].buttons[9].pressed = true; jg.advance(.05); const n1 = jg.players.length;
    pads[1].buttons[8].pressed = false; jg.advance(.05); const n2 = jg.players.length;
    pads[1].buttons[9].pressed = false; jg.advance(.05); pads[1].buttons[9].pressed = true; jg.advance(.05);
    check(`${ed}: Create + Options on a free pad joins no one; Options alone joins`, n1 === 1 && n2 === 1 && jg.players.length === 2 && !jg.paused, [n1, n2, jg.players.length, jg.paused].join());
  }
  // a shared world under the menu: game.live, or menu(name, { pause: false }), opens the menus over a world that steps on
  if (ed === 'full') {
    let ups = 0; const lg = new E.Game({ headless: true, live: true }); lg.start({ scenes: { play: scene({ update() { ups++; } }) }, scene: 'play' }); lg.advance(.05);
    lg.input.tap('pause'); lg.advance(.05); const u0 = ups; lg.advance(.1);
    check(`${ed}: new E.Game({ live: true }): a pause opens over a world that keeps stepping (game.paused says so)`, lg.paused && ups >= u0 + 11, `paused ${lg.paused}, ${ups - u0} steps`);
    let mu = 0; const mg = new E.Game({ headless: true }); mg.start({ scenes: { play: scene({ update() { mu++; } }) }, scene: 'play' }); mg.advance(.05);
    mg.menu(null, { pause: false }); const m0 = mu; mg.advance(.1); const live = [mg.paused, mu - m0];
    mg.resume(); mg.menu(); const m1 = mu; mg.advance(.1);
    check(`${ed}: game.menu(name, { pause: false }) opens over a running world; a plain menu() still stops it`, live[0] && live[1] >= 11 && mg.paused && mu === m1, JSON.stringify({ live, plain: mu - m1 }));
  }
  // input.use() keeps the keys held: down in the new layout with no second press, and a press not yet seen counts there
  let edges = 0; const ug = new E.Game({ headless: true }), UI = ug.input; ug.start({ update() { if (UI.pressed('right')) edges++; }, draw() {} }); ug.advance(.05);
  UI.press('KeyD'); ug.advance(.05); UI.use('PLATFORMER'); ug.advance(.05);
  const across = [UI.down('right'), edges]; UI.press('Space'); UI.use('DEFAULT'); UI.use('PLATFORMER'); ug.advance(1 / 120);
  check(`${ed}: input.use() keeps a held key held (down, not pressed again) and a press not yet seen`, across[0] && across[1] === 1 && UI.pressed('jump'), JSON.stringify({ across, jump: UI.pressed('jump') }));
  UI.release('KeyD'); UI.release('Space');
  // a half keyboard: DEFAULT's halves as documented, and a preset's own (preset.halves) for actions a menu reads too
  if (ed === 'full') {
    const keys = h => Object.entries(h).map(([a, c]) => a + ':' + c.filter(x => !/^Pad/.test(x)).join('/')).join(' ');
    const L = keys(E.Input.halfKeys('DEFAULT', 'left')), R = keys(E.Input.halfKeys('DEFAULT', 'right'));
    check(`${ed}: DEFAULT's halves are as documented (WASD with F G H R; the arrows with . / , L)`, L === 'up:KeyW down:KeyS left:KeyA right:KeyD attack:KeyF dash:KeyG skill:KeyH jump:KeyR start:Digit1 pause:Escape/Digit1 confirm:KeyF cancel:KeyG'
      && R === 'up:ArrowUp down:ArrowDown left:ArrowLeft right:ArrowRight attack:Period/Numpad1 dash:Slash/Numpad2 skill:Comma/Numpad3 jump:KeyL/Numpad4 start:Digit2/Enter/NumpadEnter pause:Digit2/Backspace confirm:Period/Enter/NumpadEnter cancel:Slash/Backspace', L + ' | ' + R);
    const M = { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], alt: ['KeyQ', 'Pad2'], info: ['KeyE', 'Pad3'], start: ['Enter'], pause: ['Escape'], confirm: ['Enter', 'Pad0'], cancel: ['Escape', 'Pad1'],
      halves: { left: { alt: ['KeyR'], info: ['KeyT'] }, right: { alt: ['KeyL'], info: ['Semicolon'] } } };
    let threw = '', hl = {}, hr = {}; try { new E.Game({ headless: true }).input.use(M); hl = E.Input.halfKeys(M, 'left'); hr = E.Input.halfKeys(M, 'right'); } catch (e) { threw = e.message; }
    check(`${ed}: a preset's halves give its actions their keys on each half (its pads kept), and use() takes such a preset`, !threw && String(hl.alt) === 'KeyR,Pad2' && String(hl.info) === 'KeyT,Pad3' && String(hl.confirm) === 'KeyF,Pad0' && String(hr.alt) === 'KeyL,Pad2' && !('halves' in hl), threw || keys(hl) + ' | ' + keys(hr));
    // the arcade's attract mode wakes on any player's input
    const ag = new E.Game({ headless: true }); ag.start({ update() {}, draw() {} }); ag.advance(.05);
    const cab = new E.Arcade(ag, { id: 'ct-attract-' + ed, idle: .5, demo: 9 }), p2 = ag.addPlayer({ pad: 1 });
    for (let i = 0; i < 60; i++) { ag.advance(1 / 60); cab.attract(1 / 60); }
    const was = cab.phase; p2.tap('start'); ag.advance(1 / 120);
    check(`${ed}: the arcade's attract mode wakes on any player's input (player 2's Start)`, was === 'demo' && cab.attract(1 / 60) === 'title', was + ' -> ' + cab.phase);
  }
}

// the matrix run's headless tests (docs/HANDOFF-MATRIX.md, Part 2): a menu's rows without a draw, draw run headless on a
// stand-in renderer, timers and a go() before the first scene, a store for the visit, a scene's fields of the wrong type
function matrixHeadless(E, ed) {
  if (ed === 'full') {
    // E.Menu's rows come from update (a scripted click picks an entry with no draw); menu.rowAt(i) is where entry i is
    let picked = -1; const mg = new E.Game({ headless: true }), MI = mg.input, menu = new E.Menu(mg, ['ONE', 'TWO', 'THREE'], { onPick: i => { picked = i; } });
    mg.start({ update() { menu.update(); }, draw(r) { menu.draw(r); } }); mg.advance(.05);
    const box = menu.rowAt ? menu.rowAt(2) : null;
    if (box) { MI.feed('down', box[0] + box[2] / 2, box[1] + box[3] / 2); MI.feed('up', box[0] + box[2] / 2, box[1] + box[3] / 2); mg.advance(1 / 120); mg.advance(1 / 120); }
    check(`${ed}: E.Menu's rows come from update: a scripted click on its third entry picks it, with no draw`, picked === 2, 'box ' + JSON.stringify(box) + ', picked ' + picked);
    // E.Menu at a scale (for a TV) with rows: the list scrolls under its cursor; a click on a shown entry picks it (HANDOFF-MATRIX 6.1)
    let got = -1; const sg = new E.Game({ headless: true }), SI = sg.input, items = Array.from({ length: 12 }, (_, k) => 'ENTRY ' + k), big = new E.Menu(sg, items, { scale: 2, rows: 4, onPick: i => { got = i; } });
    sg.start({ update() { big.update(); }, draw(r) { big.draw(r); } }); sg.advance(.05);
    const h1 = big.rowAt(1) ? big.rowAt(1)[3] : 0; for (let k = 0; k < 6; k++) { SI.tap('down'); sg.advance(1 / 60); }
    const shown = [0, 6, 3].map(i => !!big.rowAt(i)), b6 = big.rowAt(6) || [0, 0, 0, 0];
    SI.feed('down', b6[0] + 4, b6[1] + b6[3] / 2); SI.feed('up', b6[0] + 4, b6[1] + b6[3] / 2); sg.advance(1 / 120); sg.advance(1 / 120);
    check(`${ed}: E.Menu({ scale: 2, rows: 4 }): rows twice as tall, the list scrolled to its cursor, a click on a shown entry picks it`, h1 === 2 * (E.font.lineHeight() + 2) && big.i === 6 && shown.join() === 'false,true,true' && got === 6, JSON.stringify({ h1, i: big.i, shown, got }));
    // new E.Game({ headless: true, draw: true }): draw runs on a stand-in renderer each advance, its error in game.errors
    let draws = 0; const dg = new E.Game({ headless: true, draw: true }), rig = new E.Humanoid({});
    dg.start({ update(dt) { rig.update(dt, { x: 40, y: 40, vx: 30, vy: 0 }); }, draw(r) { draws++; E.px.rect(r.ctx, 0, 0, 4, 4, '#ffffff'); r.actor(40, 40, 0, (g, ox, oy) => rig.draw(g, ox, oy, r.view)); E.font.text(r.ctx, 'HI', 2, 2); if (draws === 3) throw new Error('drawn wrong'); } });
    dg.advance(.05); dg.advance(.05); dg.advance(.05); dg.advance(.05);
    check(`${ed}: new E.Game({ headless: true, draw: true }) draws each advance on a stand-in renderer, a draw error in game.errors`, draws === 4 && !!dg.r && dg.errors.some(e => e.where === 'draw' && /drawn wrong/.test(e.message)), `draws ${draws}, errors ${JSON.stringify(dg.errors.map(e => e.where + ': ' + e.message))}`);
  }
  // timers made before the first scene live into it
  const tg = new E.Game({ headless: true }), fired = []; tg.after(.1, () => fired.push('before'));
  tg.start({ scenes: { a: { update() {} } }, scene: 'a' }); tg.advance(.2);
  check(`${ed}: a timer made before the first scene fires in it`, fired.includes('before'), JSON.stringify(fired));
  // game.go during the boot: that scene, when the boot ends (not the first)
  const warned = [], EW = load(ed === 'full' ? 'engine/my-3d2dge.js' : 'engine/my-3d2dge-agent.js', { console: { log() {}, info() {}, error() {}, warn: m => warned.push(String(m)) } });
  const bg = new EW.Game({ headless: true });
  bg.start({ scenes: { title: { update() {} }, battle: { update() {} } }, scene: 'title', boot: { steps: [['Reading the link', g => g.go('battle', { from: 'link' })]] } }); bg.advance(.05);
  check(`${ed}: game.go in a boot step enters that scene when the boot ends`, bg.sceneName === 'battle' && !warned.some(w => /needs game.start/.test(w)), bg.sceneName + ' ' + warned.join(' | '));
  // E.store with no storage (Node, a sandboxed frame): a memory store for the visit; E.store.clear() forgets it
  E.store.set('ct-visit', { n: 3 }); const kept = E.store.get('ct-visit', null); if (E.store.clear) E.store.clear();
  check(`${ed}: E.store with no storage keeps a value for the visit; clear() forgets it`, kept && kept.n === 3 && E.store.get('ct-visit', 'gone') === 'gone', JSON.stringify(kept));
  // a scene's fields the engine reads, of the wrong type, warn by name (a method named camera() is no camera)
  const sg = new EW.Game({ headless: true }); warned.length = 0;
  sg.start({ scenes: { a: { update() {}, camera() { return 1; }, views: 'side', touch: 'jump' } }, scene: 'a' }); sg.advance(.05);
  check(`${ed}: a scene field of the wrong type warns, naming it (${ed === 'full' ? 'camera a function, views and touch not lists' : 'views not a list'})`, (ed === 'full' ? ['camera', 'views', 'touch'] : ['views']).every(k => warned.some(w => w.includes('"a"') && w.includes('its ' + k))), warned.join(' | ').slice(0, 300));
  // slow motion: game.timeScale outlives a scene change (a game's speed: Emberdeep's, the sim's), hitstop doesn't
  const sl = new E.Game({ headless: true }); sl.start({ scenes: { a: { update() {} }, b: { update() {} } }, scene: 'a' }); sl.advance(.05);
  sl.timeScale = .5; sl.hitstop = 1; sl.go('b', null, { fade: 0 }); sl.advance(1 / 120);
  check(`${ed}: game.timeScale outlives a scene change, hitstop ends with it`, sl.sceneName === 'b' && sl.timeScale === .5 && sl.hitstop === 0, [sl.sceneName, sl.timeScale, sl.hitstop].join());
}

// a hit-stop holds the scene's update back, never the player: what becomes fresh in its steps (input ticks, the scene
// doesn't) is the first step after it's, once: pressed(), released(), clicked() and another player's; the engine's own
// readers and the 'input' hooks saw it in its step and don't see it again; a scene change in between drops it
function hitStops(E, ed) {
  const full = ed === 'full', g = new E.Game({ headless: true }), I = g.input, seen = [];
  let first = null, from = Infinity, hooked = 0, p2 = null;
  if (full) { p2 = g.addPlayer({ pad: 1 }); g.hook('input', () => { if (I.pressed('attack')) hooked++; }); }
  g.start({ scenes: { a: { update() {
    if (first === null && g.real > from) first = g.real;
    const k = (I.pressed('attack') ? 'P' : '') + (I.released('attack') ? 'U' : '') + (full && I.clicked() ? 'C' : '') + (p2 && p2.pressed('attack') ? '2' : '');
    if (k) seen.push([k, g.real]);
  } }, b: { update() { if (I.pressed('attack') || I.released('attack')) seen.push(['b', g.real]); } } }, scene: 'a' });
  g.advance(.05);
  I.press('KeyJ'); g.advance(1 / 120); I.release('KeyJ'); g.advance(1 / 120); g.advance(.05);   // (no hit-stop: seen at once)
  const at = seen.map(e => e[0]).join(' ');
  g.freeze(.4); from = g.real; g.advance(.1);
  I.press('KeyJ'); if (full) { I.feed('down', 40, 40); p2.tap('attack'); } g.advance(.05);
  I.release('KeyJ'); if (full) I.feed('up', 40, 40); g.advance(.05);
  const during = seen.length - 2, held = g.hitstop > 0;
  g.advance(.5); const after = seen.slice(2), hk = hooked;
  check(`${ed}: a key pressed and let go during a 0.4 s hit-stop is pressed() and released() once, on the first step after it${full ? ' (a click and player 2\'s press too; the input hook saw it once)' : ''}`,
    at === 'P U' && held && during === 0 && after.length === 1 && after[0][0] === (full ? 'PUC2' : 'PU') && after[0][1] === first && (!full || hk === 2),
    JSON.stringify({ at, held, during, after, first, hooked: hk }));
  // a scene change in a hit-stop drops what it held: the new scene starts clean
  g.freeze(.4); g.advance(.1); I.press('KeyJ'); g.advance(.05); I.release('KeyJ'); g.advance(.05); g.go('b', null, { fade: 0 }); g.advance(.2);
  check(`${ed}: a scene change during a hit-stop drops the presses it held (the new scene sees none)`, g.sceneName === 'b' && !seen.some(e => e[0] === 'b'), JSON.stringify(seen));
}

// the matrix run's further input (docs/HANDOFF-MATRIX.md 1.5 to 1.9): analog values, the right stick and the wheel as
// codes, touch off for good, a game's own hooks, the move stick inverted
function matrixInput2(E, ed) {
  const btn = () => ({ pressed: false, value: 0 }), pads = [{ index: 0, id: 'pad', connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }];
  const EP = load('engine/my-3d2dge.js', { globals: { navigator: { getGamepads: () => pads } } }), g = new EP.Game({ headless: true }), I = g.input;
  g.start({ update() {}, draw() {} }); g.advance(.05);
  // 1.5 input.value(a): a trigger's travel, a stick's push, a key 1, nothing 0
  const v = {}; pads[0].buttons[7] = { pressed: false, value: .35 }; g.advance(1 / 120);
  try { v.light = I.value('jump'); } catch (e) { v.light = e.message; }   // (DEFAULT's jump: no trigger; then a trigger of our own)
  I.use({ ...EP.Input.DEFAULT, throttle: ['KeyW', 'Pad7'] }); g.advance(1 / 120);
  try { v.trig = I.value('throttle'); pads[0].buttons[7] = { pressed: true, value: .8 }; g.advance(1 / 120); v.trig2 = I.value('throttle'); pads[0].buttons[7] = btn(); g.advance(1 / 120); I.press('KeyW'); g.advance(1 / 120); v.key = I.value('throttle'); I.release('KeyW'); g.advance(1 / 120); v.none = I.value('throttle'); pads[0].axes = [.75, 0, 0, 0]; g.advance(1 / 120); v.stick = I.value('right'); pads[0].axes = [0, 0, 0, 0]; g.advance(1 / 120); } catch (e) { v.err = e.message; }
  check(`${ed}: input.value(a): a trigger's travel (0 to 1), a key 1, the stick's push, nothing 0`, Math.abs(v.trig - .35) < 1e-9 && Math.abs(v.trig2 - .8) < 1e-9 && v.key === 1 && v.none === 0 && v.stick > .6 && v.stick < .8, JSON.stringify(v));
  // 1.6 the right stick as PadRAxis codes, the wheel as WheelUp / WheelDown: bindable, labelled
  I.use({ ...EP.Input.DEFAULT, look: ['PadRAxisUp'], next: ['WheelDown'] }); g.advance(1 / 120);
  pads[0].axes = [0, 0, 0, -.9]; g.advance(1 / 120); const look = I.down('look'); pads[0].axes = [0, 0, 0, 0]; g.advance(1 / 120);
  I.press('WheelDown'); g.advance(1 / 120); const next = I.pressed('next'); I.release('WheelDown');
  const rb = [I.rebind('next', 'keys', 'WheelUp'), I.rebind('look', 'pad', 'PadRAxisLeft')];
  check(`${ed}: the right stick (PadRAxisUp ...) and the wheel (WheelUp, WheelDown) are codes: held, bound, rebound and named`, look && !I.down('look') && next && rb[0] === null && rb[1] === null && I.codeLabel('PadRAxisLeft') === 'R stick ←' && I.codeLabel('WheelUp') === 'Wheel up', JSON.stringify({ look, next, rb, l: I.codeLabel('PadRAxisLeft'), w: I.codeLabel('WheelUp') }));
  // the 52in1 hub's buttons (docs/CONTROLS.md): Create is held back a quarter of a second, so a tap arrives as a tap and a
  // hold as a hold, while Create with Options (the hub's chord) reaches the game as nothing, no pause; PS never does
  {
    const P2 = [{ index: 0, id: 'pad', connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, btn) }], seen = [];
    const EC = load(ed === 'full' ? 'engine/my-3d2dge.js' : 'engine/my-3d2dge-agent.js', { globals: { navigator: { getGamepads: () => P2 } } }), cg = new EC.Game({ headless: true, input: { ...EC.Input.DEFAULT, map: ['KeyM', 'Pad8'] } });
    cg.start({ update() { for (const a of ['map', 'pause']) if (cg.input.pressed(a)) seen.push(a); }, draw() {} });
    const st = n => { for (let i = 0; i < n; i++) cg.advance(1 / 120); }, set = (i, on) => { P2[0].buttons[i] = { pressed: on, value: on ? 1 : 0 }; };
    st(2); set(8, true); st(5); set(8, false); st(3); const tap = seen.splice(0).join();
    set(8, true); st(40); const hold = seen.splice(0).join() + (cg.input.down('map') ? '+held' : ''); set(8, false); st(3); seen.length = 0;
    set(8, true); st(5); set(9, true); st(130); set(8, false); st(5); set(9, false); st(5); const chord = seen.splice(0).join();
    set(16, true); st(3); const ps = cg.input.held.has('Pad16'); set(16, false); st(2);
    check(`${ed}: Create: a tap is a tap, a hold a hold; Create with Options (the hub's chord) is nothing, no pause; PS never reaches the game`, tap === 'map' && hold === 'map+held' && chord === '' && !ps, JSON.stringify({ tap, hold, chord, ps }));
  }
  // 1.7 touch: 'never': no touch controls ever, and no Touch settings to turn them back on
  const tg = new E.Game({ headless: true, touch: 'never' });
  check(`${ed}: new E.Game({ touch: 'never' }): touch off, no Touch settings`, tg.input.touchEnabled === false && !tg.settings.keys('Touch').length, JSON.stringify({ on: tg.input.touchEnabled, keys: tg.settings.keys('Touch') }));
  // 1.8 game.hook('input' | 'step' | 'enter', fn) -> its removal: input runs paused too, step only in play
  const hg = new E.Game({ headless: true }), seen = { input: 0, step: 0, enter: [] };
  let off = null; try { hg.hook('input', () => seen.input++); off = hg.hook('step', () => seen.step++); hg.hook('enter', (name, data) => seen.enter.push(name + ':' + (data && data.n))); } catch (e) { seen.err = e.message; }
  hg.start({ scenes: { a: { pausable: true, update() {} }, b: { update() {} } }, scene: 'a' }); hg.advance(.05); hg.pause(); hg.advance(.05); const paused = { ...seen }; hg.resume();
  if (off) off(); hg.advance(.05); hg.go('b', { n: 2 }, { fade: 0 }); hg.advance(1 / 120);
  check(`${ed}: game.hook: 'input' every step (paused too), 'step' in play, 'enter' with the scene's name and data; the removal works`, !seen.err && paused.input >= 12 && paused.step === 6 && seen.step === 6 && seen.enter.join() === 'a:undefined,b:2', JSON.stringify({ seen, paused }));
  // 3.2 r.ppu (pixels per world unit: the view's scale times the zoom), and a sprite that scales with the world
  const pg = new E.Game({ headless: true, draw: true, view: 'threequarter' }), spr = E.sprite(['##', '##'], { '#': '#ffffff' }), widths = []; let ppu = null;
  const was = E.px.sprite; E.px.sprite = (g, sp, ...a) => { widths.push(sp.w); return was(g, sp, ...a); };
  try { pg.start({ update() {}, draw(r) { ppu = r.ppu; r.sprite(40, 40, 0, spr); r.sprite(60, 40, 0, spr, { world: true }); } }); pg.advance(.05); } finally { E.px.sprite = was; }
  check(`${ed}: r.ppu is the view's pixels per unit (threequarter 1.5 at zoom 1); r.sprite(..., { world: true }) grows with it`, ppu === 1.5 && widths.join() === '2,3', JSON.stringify({ ppu, widths }));
  // 3.9 a long piece of geometry queued a cell at a time (each piece sorts at its own place, clipped to its part)
  const qg = new E.Game({ headless: true, draw: true, view: 'iso' }); let pieces = null, calls = 0;
  qg.start({ update() {}, draw(r) { if (!r.queueSpan) return; const n0 = r._items.length; r.queueSpan([0, 40], [96, 40], 0, 32, g => { calls++; }, { occluder: true }); pieces = r._items.slice(n0).map(it => Math.round(it.k * 100) / 100); } }); qg.advance(.05);
  check(`${ed}: r.queueSpan(a, b, z, h, fn): a 96-unit wall queued as six cell-long pieces, each at its own depth, fn drawing each`, !!pieces && pieces.length === 6 && new Set(pieces).size === 6 && calls === 6, JSON.stringify({ pieces, calls }));
  // 3.11 colours: rgb(), rgba(), hsl(), hsla() and the basic names are colours too; px takes [r, g, b]
  const C = c => JSON.stringify(E.hex(c)), g0 = { fillStyle: '', fillRect() {}, _c: null };
  E.px.rect(g0, 0, 0, 1, 1, [255, 128, 0]);
  check(`${ed}: rgb(), rgba(), hsl(), hsla() and the basic CSS names are colours (not magenta); px.rect takes [r, g, b]`, C('rgb(255, 128, 0)') === '[255,128,0]' && C('rgba(10,20,30,.5)') === '[10,20,30]' && C('hsl(120, 100%, 50%)') === '[0,255,0]' && C('hsla(240deg 100% 50% / .5)') === '[0,0,255]' && C('orange') === '[255,165,0]' && C(' White ') === '[255,255,255]' && E.shade('red', -.2) !== E.shade('#ff00ff', -.2) && g0.fillStyle === '#ff8000',
    [C('rgb(255, 128, 0)'), C('rgba(10,20,30,.5)'), C('hsl(120, 100%, 50%)'), C('hsla(240deg 100% 50% / .5)'), C('orange'), C(' White '), g0.fillStyle].join(' '));
  // 3.10 a flow field reads the solids (map.solid: a crate is no floor to walk through) and takes several targets
  const fmap = new E.TileMap({ rows: ['#########', '#.......#', '#.......#', '#.......#', '#########'], legend: { '#': 1 }, types: { 1: { h: 24 } } }), T = fmap.T;
  const ff = new E.FlowField(fmap), at = (cx, cy) => ff.d[cy * fmap.w + cx]; ff.update(7.5 * T, 2.5 * T); const open = at(1, 2);
  fmap.solid('crate', 4.5 * T, 2.5 * T, 0); fmap.solid('crate', 4.5 * T, 1.5 * T, 0); fmap.solid('crate', 4.5 * T, 3.5 * T, 0); ff.update(7.5 * T, 2.5 * T);
  check(`${ed}: a flow field goes round map.solid crates (a wall of three across the room: no way through)`, open === 6 && at(1, 2) >= 1e9 && at(6, 2) === 1, [open, at(1, 2), at(6, 2)].join());
  const fm2 = new E.TileMap({ rows: ['#########', '#.......#', '#########'], legend: { '#': 1 }, types: { 1: { h: 24 } } }), f2 = new E.FlowField(fm2), d2 = cx => f2.d[fm2.w + cx];
  let many = ''; try { f2.update([[1.5 * T, 1.5 * T], [7.5 * T, 1.5 * T]]); } catch (e) { many = e.message; }
  check(`${ed}: a flow field with several targets leads each cell to the nearest (update([[x, y], ...]))`, !many && d2(1) === 0 && d2(7) === 0 && d2(4) === 3 && d2(3) === 2 && d2(5) === 2, many || [1, 2, 3, 4, 5, 6, 7].map(d2).join());
  // 1.9 the move stick inverted, a standard Controller setting each way
  const mg = new EP.Game({ headless: true }); mg.start({ update() {}, draw() {} }); mg.settings.set('invertMoveX', true); mg.settings.set('invertMoveY', true);
  pads[0].axes = [.9, -.9, 0, 0]; mg.advance(1 / 120); const mv = mg.input.move(); pads[0].axes = [0, 0, 0, 0];
  const sp = mg.settings.spec('invertMoveX');
  check(`${ed}: invertMoveX and invertMoveY (Controller settings) turn the move stick round`, !!sp && sp.group === 'Controller' && mv[0] < -.5 && mv[1] > .5 && mg.input.down('left') && mg.input.down('down'), JSON.stringify({ mv, sp: sp && sp.group }));
}

// the cape's cloth (E.Humanoid, both editions): its swing about the shoulders that hold it dies away, and it lies on the
// back, turning with it, so a walk's start does not fling it out flat and a quick turn does not leave it out at the side,
// edge-on; and a run still trails it, flying (the playground's audit from above, the moves plan's 0.20)
function capeCloth(E, ed) {
  const DT = 1 / 120, deg = r => r * 180 / Math.PI;
  const measure = rig => {   // (lift: its foot from hanging straight down, 0, to flat out, 90; side: from straight behind him, 0, round to his side, 90)
    const L = rig.capeL, R = rig.capeR, n = L.length - 1, bx = (L[n].x + R[n].x - L[0].x - R[0].x) / 2, by = (L[n].y + R[n].y - L[0].y - R[0].y) / 2, bz = (L[n].z + R[n].z - L[0].z - R[0].z) / 2, h = Math.hypot(bx, by), a = Math.atan2(by, bx) - rig.facing - Math.PI;
    return { lift: deg(Math.atan2(h, -bz)), side: h > 1 ? deg(Math.abs(Math.atan2(Math.sin(a), Math.cos(a)))) : 0, finite: [...L, ...R].every(p => Number.isFinite(p.x + p.y + p.z)) };
  };
  const still = () => { const rig = new E.Humanoid({ cape: { len: 6 } }); for (let i = 0; i < 240; i++) rig.update(DT, { x: 0, y: 0, facing: 0 }); return rig; };
  const go = top => { const r = still(); let x = 0, v = 0, peak = 0, last = 0, fin = true; for (let i = 0; i < 240; i++) { v = Math.min(top, v + top / .2 * DT); x += v * DT; r.update(DT, { x, y: 0, vx: v, facing: 0 }); const m = measure(r); peak = Math.max(peak, m.lift); last = m.lift; fin = fin && m.finite; } return { peak, last, fin };   };   // (up to speed in a fifth of a second, as a body comes up to it)
  const turn = secs => { const r = still(); let out = 0; for (let i = 0; i < 120 * (secs + 1); i++) { const k = Math.min(1, i / (secs * 120)); r.update(DT, { x: 0, y: 0, facing: Math.PI * k }); const m = measure(r); if (k >= 1 && m.lift > 35 && m.side > 50 && m.side < 130) out++; } return out / 120; };   // (half round on the spot, then still)
  const W = go(34), Rn = go(85), T3 = turn(.3), T1 = turn(.15);
  check(`${ed}: a cape: a walk's start lifts it no higher than 40 degrees, and a run's no higher than 80, though a run still trails it (35 or more)`, W.fin && Rn.fin && W.peak <= 40 && Rn.peak <= 80 && Rn.last >= 35, JSON.stringify({ walk: Math.round(W.peak), run: Math.round(Rn.peak), runs: Math.round(Rn.last) }));
  check(`${ed}: a cape: half a turn on the spot, quick or quicker, leaves it out at his side no longer than a twentieth of a second`, T3 <= .05 && T1 <= .05, JSON.stringify({ turn: T3.toFixed(2), quicker: T1.toFixed(2) }));
}

// the matrix run's Humanoid (docs/HANDOFF-MATRIX.md, Part 4): weapons, hats and held poses of a game's own on the rig's
// registries (the built-in weapons and hats on them too), draw hooks with the projected joints, a whole-body tilt and
// roll, and its own random stream
function matrixRig(E, ed) {
  const H = E.Humanoid, warned = [], EW = load(ed === 'full' ? 'engine/my-3d2dge.js' : 'engine/my-3d2dge-agent.js', { console: { log() {}, info() {}, error() {}, warn: m => warned.push(String(m)) } });
  // 4.2 the rig's own random stream: a blink never draws from Math.random; a seed gives the same rig twice
  let calls = 0, on = false; const M = Object.create(Math); M.random = () => { if (on) calls++; return Math.random(); };
  const EM = load(ed === 'full' ? 'engine/my-3d2dge.js' : 'engine/my-3d2dge-agent.js', { globals: { Math: M } }), rg = new EM.Humanoid({}); on = true;   // (the engine's own Math, counted)
  for (let i = 0; i < 1200; i++) rg.update(1 / 120, { x: 0, y: 0 }); on = false;
  const a = new H({ seed: 7 }), b = new H({ seed: 7 }); for (let i = 0; i < 900; i++) { a.update(1 / 120, { x: 0, y: 0 }); b.update(1 / 120, { x: 0, y: 0 }); }
  check(`${ed}: a rig's blinks draw from its own stream, not Math.random; { seed } gives the same rig twice`, calls === 0 && a.t === b.t && a.blink === b.blink, JSON.stringify({ calls, t: [a.t, b.t] }));
  if (ed !== 'full') return;   // (the rest is the full engine's: the agent edition's rig is its own)
  // 4.1 the registries: the built-in weapons and hats are on them; a game's own are drawn and known
  const reg = H.weapons && H.hats ? [Object.keys(H.weapons).join(), Object.keys(H.hats).join()] : null;
  check(`${ed}: E.Humanoid.weapons and hats hold the built-ins (sword, gun, staff; cap, band, crown, helmet, pointed)`, !!reg && ['sword', 'gun', 'staff'].every(w => reg[0].includes(w)) && ['cap', 'band', 'crown', 'helmet', 'pointed'].every(h => reg[1].includes(h)), JSON.stringify(reg));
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
  check(`${ed}: a game's own weapon, hat and held pose: drawn (HD and classic), its tip at its length, the pose held, no warning`, ['axe hd true', 'axe classic true', 'horns function', 'under true', 'over true'].every(k => drew.includes(k)) && Math.abs(L - 9 * rig.o.size) < 1e-6 && rig.J.handR[2] > 15 && !warned.some(w => /weapon|hat/.test(w)), JSON.stringify({ drew: [...new Set(drew)], L, hz: rig.J.handR[2], warned }));
  // a whole-body tilt (a dive) and roll (a cartwheel's lean), about the feet
  const t0 = new H({}), t1 = new H({}); t0.update(1 / 120, { x: 0, y: 0 }); t1.update(1 / 120, { x: 0, y: 0, tilt: Math.PI / 2, roll: 0 });
  const t2 = new H({}); t2.update(1 / 120, { x: 0, y: 0, roll: Math.PI / 2 });
  check(`${ed}: state.tilt lays the body forward (a dive: the head ahead at the hips' height), roll on its side`, Math.abs(t1.J.head[0] - t0.J.head[2]) < 1 && Math.abs(t1.J.head[2]) < 1.5 && Math.abs(Math.abs(t2.J.head[1]) - t0.J.head[2]) < 1, JSON.stringify({ up: t0.J.head, tilt: t1.J.head, roll: t2.J.head }));
}

// the cc-matrix run's patches, in the engine now (docs/HANDOFF-MATRIX.md): each was made by builders again and again
function matrixFixes(E, ed) {
  // the 5x7 font draws every face button label() returns, the marks prompts use and the accented letters (not '?')
  const draw = s => { const calls = []; const g = { fillStyle: '', globalAlpha: 1, fillRect(x, y, w, h) { calls.push(x + ',' + y + ',' + w + ',' + h); }, save() {}, restore() {} }; E.font.text(g, s, 0, 0, '#ffffff', false); return calls.sort().join(';'); };
  const q = draw('?'), I0 = new E.Game({ headless: true }).input, labels = new Set();
  for (const fam of ['xbox', 'playstation', 'nintendo', 'generic']) { I0.glyphs = fam; for (let i = 0; i < 18; i++) labels.add(I0.codeLabel('Pad' + i)); }
  const want = [...labels].join('') + '✓·…–—°€◀▶▲▼éèàçñüöäßÉÜÑ¿¡';
  const miss = [...new Set(want)].filter(c => c.trim() && draw(c) === q && c !== '?');
  check(`${ed}: the font draws every symbol label() returns, the marks and the accents (not '?')`, !miss.length, 'drawn as ?: ' + miss.join(' '));
  if (ed === 'full') { const t = E.font._f({ font: 'tiny' }); check(`${ed}: the 3x5 font draws the face buttons`, ['✕', '○', '□', '△'].every(c => t.glyphs[c]));
    check(`${ed}: its accented capitals keep the letter whole, five rows, the accent over the line and Ç's tail under it`, [...'ÀÁÂÃÄÅÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ'].every(c => { const R = t.glyphs[c].runs; return R.some(r => r[1] < 0) && [0, 1, 2, 3, 4].every(y => R.some(r => r[1] === y)); }) && t.glyphs['Ç'].runs.some(r => r[1] === 5) && !t.glyphs['C'].runs.some(r => r[1] > 4)); }
  // outline: true is the dark outline text has by itself, as it is for a figure and a sprite (it was whatever colour the canvas had last)
  { const inks = o => { const set = new Set(), g = { _f: '#ff00ff', get fillStyle() { return this._f; }, set fillStyle(c) { if (typeof c === 'string') this._f = c; }, globalAlpha: 1, fillRect() { set.add(this._f); }, save() {}, restore() {} }; E.font.text(g, 'AB', 0, 0, '#ffffff', o); return [...set].sort().join(); };
    check(`${ed}: text with outline: true has the outline it has by itself, outline: false has none`, inks({ outline: true }) === inks({}) && inks({}) === '#0b0814,#ffffff' && inks({ outline: false }) === '#ffffff', inks({ outline: true }) + ' | ' + inks({})); }
  // the fonts as rows of digits (HANDOFF-MATRIX 0.1: a glyph spelled in # and . cost every kit about 25 tokens): the full
  // engine's 5x7 table is the agent edition's, and every glyph of both fonts draws the pixels it drew at v0.86.0
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  const drawIn = (F, s, font) => { const lit = new Set(); const g = { fillStyle: '', globalAlpha: 1, fillRect(x, y, w, h) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) lit.add((x + i) + ',' + (y + j)); }, save() {}, restore() {} }; F.font.text(g, s, 0, 0, '#ffffff', { outline: false, font }); return [...lit].sort().join(';'); };   // (the pixels lit, not the calls: a row's runs may merge)
  const FULL = ed === 'full' ? E : load('engine/my-3d2dge.js'), keysOf = font => Object.keys(FULL.font._f({ font }).glyphs).filter(c => c !== ' ').sort();
  // (the 3x5 font's accented capitals came at v0.146.x, so a French or Spanish label in it stays 3 x 5: the glyphs of
  // v0.86.0 are those without them)
  const ACC = [...'ÀÁÂÃÄÅÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝ'], old = font => keysOf(font).filter(c => font !== 'tiny' || !ACC.includes(c));
  const print = (F, font, keys = old(font)) => fnv(keys.map(c => c + ':' + F.font.width(c, { font }) + ':' + drawIn(F, c, font)).join('|'));
  if (ed === 'full') {
    const table = src => (src.match(/"((?:[^"\\]|\\.){400,})"\.split\(" "\)/) || [])[1];
    const fullSrc = readFileSync(join(root, 'engine/my-3d2dge.js'), 'utf8'), agentTable = table(readFileSync(join(root, 'engine/my-3d2dge-agent.js'), 'utf8'));
    check(`${ed}: the 5x7 font is the agent edition's table (a base-32 digit a row), not rows of # and .`, !!agentTable && fullSrc.includes('"' + agentTable + '"') && !/'[.#]{3,5}\|[.#]{3,5}\|/.test(fullSrc), 'the full engine spells its glyphs as rows of # and .');
    check(`${ed}: every glyph of the 5x7 and 3x5 fonts draws as it did at v0.86.0`, print(E, 'normal') === 'a1fc4152' && print(E, 'tiny') === '72d9f4af' && old('normal').length === 189 && old('tiny').length === 89, print(E, 'normal') + ' ' + print(E, 'tiny'));
    const acc = ACC.filter(c => keysOf('tiny').includes(c) && E.font.width(c, { font: 'tiny' }) === 3);
    check(`${ed}: the 3x5 font has the Latin accented capitals, each 3 wide (a French or Spanish label stays 3 x 5)`, acc.length === ACC.length, 'missing or not 3 wide: ' + ACC.filter(c => !acc.includes(c)).join(' '));
  } else check(`${ed}: every glyph of the 5x7 font draws as the full engine's`, print(E, 'normal') === print(FULL, 'normal'));
  // a rig moved with vx alone (no vy) walks: its joints stay finite, and so after a NaN
  const rig = new E.Humanoid({}); for (let i = 0; i < 30; i++) rig.update(1 / 120, { x: 0, y: 0, vx: 40 }); rig.update(1 / 120, { x: 0, y: 0, vx: NaN, vy: 20 });
  check(`${ed}: a rig moved with vx alone keeps finite joints`, Object.values(rig.J).every(p => p.every(Number.isFinite)) && rig._mv.every(Number.isFinite), JSON.stringify(rig._mv));
  // a game sets a standard setting's default: Xbox symbols unless the player picks PlayStation (the standard's default is
  // PlayStation, docs/CONTROLS.md); a player who joins shows them
  const sg = new E.Game({ headless: true, menu: { settings: [{ key: 'glyphs', value: 'xbox' }] } }), sp = sg.settings.spec('glyphs');
  check(`${ed}: menu.settings with a standard key sets that setting's default, its other fields kept`, sg.settings.glyphs === 'xbox' && sg.input.glyphs === 'xbox' && sp.group === 'Controller' && sp.label === 'Button symbols' && sp.options.length === 2 && sg.input.label('jump', 'gamepad') === 'Y', JSON.stringify({ v: sg.settings.glyphs, group: sp.group, label: sg.input.label('jump', 'gamepad') }));
  const plain = new E.Game({ headless: true });
  check(`${ed}: a game that sets nothing keeps the standard default: PlayStation's buttons, the touchpad's click named, the PS button the host's`, plain.settings.glyphs === 'playstation' && plain.input.label('jump', 'gamepad') === '△' && plain.input.codeLabel('Pad17') === 'Touchpad', plain.settings.glyphs + ' ' + plain.input.codeLabel('Pad17'));
  if (sg.addPlayer) {
    const p2 = sg.addPlayer({ pad: 1 }); const joined = p2.glyphs; sg.settings.set('glyphs', 'playstation');
    check(`${ed}: a player who joins shows the chosen symbols, and a change reaches every player`, joined === 'xbox' && p2.glyphs === 'playstation' && sg.input.glyphs === 'playstation', joined + ' ' + p2.glyphs);
  }
  // the touch standard (docs/CONTROLS.md): aim assist and the nearest target; input.assist only on touch, with Touch assists
  // on; a flick swipes away a dialog (a question goes to its last page), a menu (sideways: cancel) and a notice
  {
    const tg = new E.Game({ headless: true }), TI = tg.input; tg.start({ update() {}, draw() {} });
    const aim = E.assist.aim(0, 0, 1, 0, [{ x: 100, y: 10 }, { x: 0, y: 50 }]), wide = E.assist.aim(0, 0, 1, 0, [{ x: -50, y: 0 }]), near = E.assist.nearest(0, 0, [{ x: 5, y: 0, hp: 0 }, { x: 9, y: 0 }, [40, 0]], 20);
    check(`${ed}: E.assist.aim turns onto the target in its cone (none there: the aim as it was); nearest skips the fallen`, Math.abs(aim[0] - .995) < .01 && aim[1] > .09 && wide.join() === '1,0' && near && near.x === 9, JSON.stringify([aim, wide, near]));
    TI.lastDevice = 'keyboard'; const kb = TI.assist; TI.lastDevice = 'touch'; const tc = TI.assist; let off = false;
    if (tg.settings.spec('assists')) { tg.settings.set('assists', false); off = TI.assist; tg.settings.set('assists', true); }
    check(`${ed}: input.assist: on touch alone, and not with Touch assists turned off`, !kb && tc && !off, [kb, tc, off].join());
    if (TI.feed) {
      const flick = (dir, x = 100, y = 200) => { TI.feed('swipe', x, y, { dir }); tg.advance(1 / 120); };
      let done = 0, asked = null, cancelled = 0;
      const talk = new E.Dialog(tg); talk.say(['The first page.', 'The second.'], { onDone: () => done++ }); flick('up'); talk.update(1 / 120);
      const q = new E.Dialog(tg); q.say(['Ready?', 'Really?'], { choices: ['YES', 'NO'], onChoice: i => { asked = i; } }); flick('left'); q.update(1 / 120);
      const menu = new E.Menu(tg, ['ONE', 'TWO'], { onCancel: () => cancelled++ }); flick('down'); menu.update(); flick('right'); menu.update();
      tg.note('Saved', 5); flick('up', 160, 10); const noted = tg.shownNote;
      check(`${ed}: a swipe closes a dialog (onDone), takes a question to its last page (still asking), cancels a menu sideways, clears a notice`, !talk.open && done === 1 && q.open && q.i === 1 && !q.typing && asked === null && cancelled === 1 && !noted, JSON.stringify({ open: talk.open, done, q: [q.open, q.i], asked, cancelled, noted }));
    }
  }
  // E.Dialog: a voice may be a function, once per letter typed; say's voice is that line's; width sizes the box
  const dg = new E.Game({ headless: true }); dg.start({ update() {}, draw() {} }); dg.advance(.05);
  const said = [], d = new E.Dialog(dg, { voice: ch => said.push(ch), width: 200 }); d.say('Hi you.', { name: 'ELDER' }); for (let i = 0; i < 120; i++) d.update(1 / 120);
  const once = []; d.say('Ok', { voice: (ch, i) => once.push(i) }); for (let i = 0; i < 60; i++) d.update(1 / 120);
  check(`${ed}: E.Dialog's voice function hears each letter once`, said.join('') === 'Hi you.', JSON.stringify(said.join('')));
  check(`${ed}: say's voice is that line's, and width sizes the box`, once.join(',') === '0,1' && d._dims().w === 200, once.join(',') + ' w ' + d._dims().w);
  check(`${ed}: audio.bus is null headless, voiceVolume 1`, dg.audio.bus('voice') === null && dg.audio.voiceVolume === 1);
  // an effect's handle (pan, a loop, stop, set) and an instrument of the game's own: there headless too, doing nothing (HANDOFF-MATRIX 5.1, 5.2)
  let hs = null; try { hs = dg.audio.sfx('jump', { loop: true, pan: -.5 }); } catch (e) { hs = e.message; }
  if (ed === 'full') check(`${ed}: audio.sfx(name, { loop, pan }) gives a handle (stop, set) headless; audio.instrument(name, fn) is there`, !!hs && typeof hs.stop === 'function' && typeof hs.set === 'function' && typeof dg.audio.instrument === 'function', typeof hs);
  // a script's tap and hold are no device (prompts keep the player's), and a tap of a held action leaves it held
  const ig = new E.Game({ headless: true }), I = ig.input; ig.start({ update() {}, draw() {} }); ig.advance(.05);
  I.lastDevice = 'keyboard'; I.tap('jump'); I.hold('right'); ig.advance(.05);
  check(`${ed}: a script's tap and hold leave lastDevice as it was`, I.lastDevice === 'keyboard', I.lastDevice);
  I.tap('right'); ig.advance(.05); check(`${ed}: a tap of a held action leaves it held`, I.down('right')); I.hold('right', false); ig.advance(.05);
  check(`${ed}: let go, it is up`, !I.down('right'));
  if (I.feed) { const t0 = I.mouse.t; I.feed('move', 40, 40); ig.advance(1 / 60); check(`${ed}: feed('move') is a mouse move (mouse.t, which menus hover by)`, I.mouse.t !== t0); }
  if (ed === 'full') { I.press('PadAxisUp'); ig.advance(.05); check(`${ed}: with no pad, a script's pad code stays held`, I.held.has('PadAxisUp')); I.release('PadAxisUp'); }
  // a timer kept outlives the scene; one not kept ends with it
  const tg = new E.Game({ headless: true }), fired = []; tg.start({ scenes: { a: { update() {} }, b: { update() {} } }, scene: 'a' }); tg.advance(.05);
  tg.after(.3, () => fired.push('kept'), { keep: true }); tg.after(.3, () => fired.push('cleared')); tg.every(.1, () => fired.push('every'), { keep: true });
  tg.go('b', null, { fade: 0 }); tg.advance(.45);
  check(`${ed}: game.after(s, fn, { keep: true }) outlives a scene change; one not kept is cleared`, fired.includes('kept') && !fired.includes('cleared') && fired.filter(f => f === 'every').length >= 3, JSON.stringify(fired));
  // the floor's bakes: held to a byte budget (floorBudget), the least recently used let go (not every one)
  const fm = new E.TileMap({ rows: ['....', '....'], legend: {} }), V = n => new E.View('lru' + n, 'v', 20 + n, 45, 1, 1), vs = [0, 1, 2, 3, 4, 5, 6, 7].map(V);
  const full = ed === 'full', one = (fm._floor(vs[0]), full ? fm.floorBytes() : 0); if (full) fm.floorBudget = one * 7.5;   // (the agent edition keeps seven)
  for (const v of vs.slice(1, 7)) fm._floor(v); fm._floor(vs[0]); fm._floor(vs[7]);
  const keys = Object.keys(fm.floors);
  check(`${ed}: the floor bakes keep the latest used (${full ? 'within floorBudget bytes, floorBytes()' : 'seven at most'})`, keys.length === 7 && (!full || fm.floorBytes() <= fm.floorBudget) && keys.some(k => k.startsWith('lru0:')) && !keys.some(k => k.startsWith('lru1:')), keys.join(' ') + ' ' + one);
  if (full) { fm.floorBudget = one * 3.5; fm._floor(vs[1]); check(`${ed}: a smaller floorBudget keeps fewer bakes (three of these)`, Object.keys(fm.floors).length === 3 && Object.keys(fm.floors).pop().startsWith('lru1:'), Object.keys(fm.floors).join(' ')); }
  if (ed === 'full') {   // a camera that zooms smoothly bakes the floor once, draws it scaled while the zoom moves, and crisp once it holds (HANDOFF-MATRIX 3.1)
    const zg = new E.Game({ headless: true, draw: true, view: 'iso' }), zm = new E.TileMap({ rows: Array.from({ length: 8 }, () => '........'), legend: {} }); let bakes = 0;
    const bake = zm._bake.bind(zm); zm._bake = (...a) => { bakes++; return bake(...a); };
    zg.start({ update() {}, draw(r) { zm.drawFloor(r); } }); zg.advance(.05); const b0 = bakes;
    for (let i = 1; i <= 30; i++) { zg.setZoom(1 + i * .01); zg.advance(1 / 60); }
    const moving = bakes - b0; zg.advance(.5); const settled = bakes - b0 - moving;
    check(`${ed}: the floor follows a smooth zoom without a bake a frame (drawn scaled; crisp once it holds)`, b0 === 1 && moving <= 2 && settled === 1, JSON.stringify({ b0, moving, settled }));
  }
}

// every fenced example in API.md and API-INDEX.md runs: a snippet in Node, in a headless game when it uses one it
// doesn't make; a complete game ((() => { ... })()) in Chromium, below
function examples(E, ed) {
  for (const x of EXAMPLES.filter(x => !/^\(\(\) => \{/.test(x.code.trim()) && (!x.editions || x.editions.includes(ed)))) {
    const own = /\b(?:const|let|var)\s[^;]*\bgame\s*=/.test(x.code), game = own ? null : new E.Game({ headless: true });
    try {
      new Function('My3D2dge', ...(own ? [] : ['game']), x.code)(E, ...(own ? [] : [game]));
      if (game && game.scene) { game.input.tap('start'); game.advance(.5); }
      check(`${ed}: ${x.file} example ${x.name} runs`, true);
      if (x.editions && !x.card) console.log(`  ok   ${ed}: ${x.file} example ${x.name} runs`);   // (a module's: said, so its suite sees it ran)
    } catch (e) { check(`${ed}: ${x.file} example ${x.name} runs`, false, e.message); }
  }
}

// the lifecycle and headless runs: advance, stop, start, dispose, tap and hold
function lifecycle(E, ed) {
  const game = new E.Game({ headless: true, res: 'snes' }), I = game.input;
  check(`${ed}: a game in Node is headless, sized like a 1280 x 720 window`, game.headless && game.screen.W === 256 && game.screen.H === 224 && game.r === null && new E.Game().screen.W === 427);
  let ups = 0, draws = 0, taps = 0, downs = 0, ups2 = 0;
  game.start({ update() { ups++; if (I.pressed('jump')) taps++; if (I.down('jump')) downs++; if (I.released('jump')) ups2++; }, draw() { draws++; } });
  check(`${ed}: advance(1) runs 120 fixed steps at once`, game.advance(1) === 120 && ups === 120 && Math.abs(game.time - 1) < 1e-9, ups + ' ' + game.time);
  check(`${ed}: a headless game never draws`, game.advance(.1, { draw: true }) === 12 && draws === 0);
  I.tap('jump'); game.advance(1 / 120); game.advance(1 / 120); game.advance(1 / 120);
  check(`${ed}: tap() is pressed and down for one step, released the next`, taps === 1 && downs === 1 && ups2 === 1, [taps, downs, ups2].join(','));
  I.hold('jump'); game.advance(.05); const held = I.down('jump'); I.hold('jump', false); game.advance(1 / 120);
  check(`${ed}: hold(a) holds an action until hold(a, false)`, held && !I.down('jump') && taps === 2);
  game.dispose();
  check(`${ed}: dispose() ends it`, game.disposed && E.current !== game);
  let threw = ''; try { new E.Game({ headless: true }).advance(1); } catch (e) { threw = e.message; }
  check(`${ed}: advance() before start() says what to do`, /start/.test(threw), threw);
}

// map.pick: the cell under a screen point, checked against a test of its own (the line of sight against every cell's box,
// the hit nearest the camera kept) at random points over the map, in every view, turned four ways, at two zooms
function picks(E, ed) {
  const R = E.rng(7), H = [0, 0, 8, 16, 24, 40], W = 9, D = 7, cells = [], types = { 1: { h: 8 }, 2: { h: 16 }, 3: { h: 24 }, 4: { h: 40 } };
  for (let i = 0; i < W * D; i++) { const h = H[Math.floor(R() * H.length)]; cells.push(h ? [0, 8, 16, 24, 40].indexOf(h) : 0); }
  const map = new E.TileMap({ w: W, h: D, cells, types }), T = map.T;
  // the slab test: where the line through screen point (px, py) first meets a cell's box, from the camera's side
  const truth = (v, px, py) => {
    const N = [v.ay * v.bz, -v.ax * v.bz, v.ax * v.by - v.ay * v.bx], M = [[v.ax, v.ay, 0], [v.bx, v.by, v.bz]];
    const a = M[0].reduce((s, x) => s + x * x, 0), b = M[0].reduce((s, x, i) => s + x * M[1][i], 0), c = M[1].reduce((s, x) => s + x * x, 0), dt = a * c - b * b;
    const u = (c * px - b * py) / dt, w = (a * py - b * px) / dt, P = [0, 1, 2].map(i => M[0][i] * u + M[1][i] * w);
    let best = null;
    for (let cy = 0; cy < D; cy++) for (let cx = 0; cx < W; cx++) {
      const h = map.height(cx, cy), lo = [cx * T, cy * T, 0], hi = [cx * T + T, cy * T + T, h];
      let t0 = -Infinity, t1 = Infinity, ax = -1, ok = true;   // t: along N, toward the camera; the entry is the largest t
      for (let i = 0; i < 3 && ok; i++) {
        if (Math.abs(N[i]) < 1e-12) { if (P[i] < lo[i] - 1e-9 || P[i] > hi[i] + 1e-9) ok = false; continue; }
        const p = (lo[i] - P[i]) / N[i], q = (hi[i] - P[i]) / N[i], e = Math.max(p, q), x = Math.min(p, q);
        if (e < t1) { t1 = e; ax = i; } t0 = Math.max(t0, x);
      }
      if (!ok || t0 > t1 + 1e-9) continue;
      if (!best || t1 > best.t) best = { t: t1, cx, cy, face: ax === 2 ? 'top' : 'side' };
    }
    return best;
  };
  let n = 0, bad = [], tops = 0, sides = 0;
  for (const id of Object.keys(E.VIEWS)) for (const turn of [0, 90, 180, 270]) for (const zoom of [1, 2]) {
    const b = E.VIEWS[id], v = new E.View(id, b.label, b.yawDeg + turn, b.pitchDeg, b.scale * zoom, b.zBoost), pts = [];
    for (const x of [0, W * T]) for (const y of [0, D * T]) for (const z of [0, 40]) pts.push(v.p(x, y, z));
    const x0 = Math.min(...pts.map(p => p[0])) - 6, x1 = Math.max(...pts.map(p => p[0])) + 6, y0 = Math.min(...pts.map(p => p[1])) - 6, y1 = Math.max(...pts.map(p => p[1])) + 6;
    for (let k = 0; k < 120; k++) {
      const px = x0 + R() * (x1 - x0), py = y0 + R() * (y1 - y0), want = truth(v, px, py), ix = Math.floor(R() * 200 - 100), iy = Math.floor(R() * 200 - 100);
      const got = map.pick(px - ix, py - iy, { view: v, ix, iy });
      n++;
      const same = want ? got && got.cx === want.cx && got.cy === want.cy && got.face === want.face : !got;
      if (!same) bad.push(`${id}+${turn}x${zoom} (${px.toFixed(1)}, ${py.toFixed(1)}): want ${want ? want.cx + ',' + want.cy + ' ' + want.face : 'null'}, got ${got ? got.cx + ',' + got.cy + ' ' + got.face : 'null'}`);
      else if (want) want.face === 'top' ? tops++ : sides++;
    }
  }
  check(`${ed}: map.pick finds the cell and face the line of sight meets first, in ${Object.keys(E.VIEWS).length} views x 4 turns x 2 zooms (${n} points: ${tops} tops, ${sides} faces)`, !bad.length && tops > n / 4 && sides > n / 20, bad.length + ' wrong: ' + bad.slice(0, 4).join('; '));
  // a cell's top seen from the camera, its middle picked: that cell, its height
  const v = E.VIEWS.iso, h = map.height(4, 3), [qx, qy] = v.p(4.5 * T, 3.5 * T, h), hit = map.pick(qx, qy, { view: v, ix: 0, iy: 0 }), see = truth(v, qx, qy);
  check(`${ed}: map.pick on a top's middle gives that top at its height (or what stands in front of it)`, hit && hit.cx === see.cx && hit.cy === see.cy && (see.cx !== 4 || see.cy !== 3 || Math.abs(hit.z - h) < 1e-6), JSON.stringify(hit));
  // a headless game's camera at the start: a point off the map is null
  const game = new E.Game({ headless: true, view: 'iso' });
  check(`${ed}: map.pick reads a game's view and camera; off the map, null`, map.pick(-5000, -5000, game) === null && map.pick(...v.p(W * T / 2, D * T / 2, 0).map((c, i) => c - (i ? game.screen.iy : game.screen.ix)), game) !== null);
  game.dispose();
}

// the height rules (E.HEIGHTS): collision, standing, sight, reach and navigation read heights the same way
function heights(E, ed) {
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
  check(`${ed}: E.HEIGHTS`, H && H.eye > H.chest && H.level === 8 && H.step === 2, JSON.stringify(H));
  // sight: over a planter lower than the eyes (los, ground only, says no), blocked by a roof, down from a roof's edge
  const a = C(1, 2), b = C(5, 2);
  check(`${ed}: sight sees over a planter lower than its eyes`, city.sight(a, b) && !city.los(a.x, a.y, b.x, b.y));
  check(`${ed}: sight from the street is blocked by a roof`, !city.sight({ x: 72, y: 40, z: 0 }, { x: 40, y: 88, z: 0 }));
  check(`${ed}: a guard at a roof's edge sees the street below`, city.sight({ x: 60, y: 72, z: 40 }, { x: 90, y: 90, z: 0 }));
  check(`${ed}: a guard in the middle of a roof can't see the street close under its edge`, !city.sight({ x: 40, y: 56, z: 40 }, { x: 72, y: 88, z: 0 }));
  check(`${ed}: a crouched body (chest 6) right behind the planter is hidden from eyes at 10`, !city.sight({ x: 1.2 * T, y: 2.5 * T, z: 0, eye: 10 }, { x: 4.2 * T, y: 2.5 * T, z: 0, chest: 6 }));
  check(`${ed}: sight's o.eye and o.target override the bodies'`, city.sight({ x: 1.2 * T, y: 2.5 * T, z: 0, eye: 10 }, { x: 4.2 * T, y: 2.5 * T, z: 0, chest: 6 }, { eye: 30, target: 22 }));
  // ray: where it stops
  const open = city.ray({ x: 4.5 * T, y: 1.5 * T, z: 0 }, { x: 4.5 * T, y: 4.5 * T, z: 0 }, { eye: 10, target: 10 });
  check(`${ed}: ray is clear down an open street`, open.clear && open.t === 1, JSON.stringify(open));
  const wall = city.ray({ x: 4.5 * T, y: 3.5 * T, z: 0 }, { x: 0.5 * T + 20, y: 3.5 * T, z: 0 }, { eye: 10, target: 10 });
  check(`${ed}: ray stops at a roof's side`, !wall.clear && Math.abs(wall.x - 4 * T) < 1e-9 && wall.z === 10, JSON.stringify(wall));
  const onto = city.ray({ x: 4.5 * T, y: 3.5 * T, z: 60 }, { x: 1.5 * T, y: 3.5 * T, z: 20 });
  check(`${ed}: ray comes down onto a roof's top`, !onto.clear && Math.abs(onto.z - 40) < 1e-9 && onto.x < 4 * T, JSON.stringify(onto));
  const diag = city.ray({ x: 4.5 * T, y: 1.5 * T, z: 0 }, { x: 9.5 * T, y: 6.5 * T, z: 0 }, { eye: 1, target: 1 });
  check(`${ed}: ray stops at a roof on a diagonal`, !diag.clear, JSON.stringify(diag));
  // standable
  check(`${ed}: standable on a roof`, city.standable(2 * T, 3.5 * T, 40, 5));
  check(`${ed}: not standable on the floor inside a roof`, !city.standable(2 * T, 3.5 * T, 0, 5));
  check(`${ed}: not standable in the air`, !city.standable(4.5 * T, 1.5 * T, 20, 5));
  check(`${ed}: not standable in deep water`, !city.standable(7 * T, 6.5 * T, 0, 5));
  check(`${ed}: standable on a kerb (2), from the floor or on it`, city.standable(8.5 * T, 2.5 * T, 0, 5) && city.standable(8.5 * T, 2.5 * T, 2, 5));
  // ledge: a 40-unit roof ahead of a body in the street; a 120-unit wall is too high; a drop first is a jump
  const climber = { x: 4.5 * T, y: 3.5 * T, z: 0, r: 5 }, L = city.ledge(climber, Math.PI);
  check(`${ed}: ledge finds the roof's edge and a spot on top`, L && L.z === 40 && L.rise === 40 && Math.abs(L.edge[0] - 4 * T) < .2 && L.x < 4 * T && city.standable(L.x, L.y, L.z, 5), JSON.stringify(L));
  check(`${ed}: ledge takes a vector as a direction`, JSON.stringify(city.ledge(climber, [-3, 0])) === JSON.stringify(L));
  check(`${ed}: no ledge on a wall higher than rise`, city.ledge({ x: 1.5 * T, y: 1.5 * T, z: 0, r: 5 }, -Math.PI / 2) === null);
  check(`${ed}: no ledge where a drop comes first`, city.ledge({ x: 3.6 * T, y: 3.5 * T, z: 40, r: 5 }, 0) === null);
  check(`${ed}: a kerb (rise 2) is no ledge`, city.ledge({ x: 8.5 * T, y: 1.5 * T, z: 0, r: 5 }, Math.PI / 2) === null);
  // landing: across the street from one roof to the other; a pole in the gap needs a higher arc; a roof too high to reach
  const jumper = { x: 3.5 * T, y: 3.5 * T, z: 40, r: 5 }, J = city.landing(jumper, 0, { min: 20 });
  check(`${ed}: landing across a gap onto the next roof`, J && J.z === 40 && J.x >= 6 * T + 5 && city.standable(J.x, J.y, J.z, 5), JSON.stringify(J));
  check(`${ed}: no landing past max`, city.landing(jumper, 0, { min: 20, max: 30 }) === null);
  check(`${ed}: no landing with a wall before the gap`, city.landing({ x: 4.5 * T, y: 1.5 * T, z: 0, r: 5 }, -Math.PI / 2) === null);
  const gaps = h => new E.TileMap({ rows: ['#########', '#AA.P.BB#', '#########'], legend: { '#': 1, A: 2, P: 3, B: 4 }, types: { 1: { h: 120 }, 2: { h: 40 }, 3: { h: 70 }, 4: { h } } });
  const runner = { x: 2.5 * T, y: 1.5 * T, z: 40, r: 5 };
  check(`${ed}: no landing when a pole in the gap rises above the arc`, gaps(40).landing(runner, 0, { min: 20 }) === null);
  const P = gaps(40).landing(runner, 0, { min: 20, apex: 40 });
  check(`${ed}: a higher arc clears the pole`, P && P.z === 40 && P.x > 6 * T, JSON.stringify(P));
  check(`${ed}: no landing on a roof higher than rise`, gaps(60).landing(runner, 0, { min: 20, apex: 45 }) === null && !!gaps(60).landing(runner, 0, { min: 20, apex: 45, rise: 25 }));
  // drop: off a roof's edge, and none facing inward
  const D = city.drop({ x: 3.6 * T, y: 3.5 * T, z: 40, r: 5 }, 0);
  check(`${ed}: drop off a roof's edge`, D && D.z === 0 && D.fall === 40, JSON.stringify(D));
  check(`${ed}: no drop facing into the roof`, city.drop({ x: 3.6 * T, y: 3.5 * T, z: 40, r: 5 }, Math.PI) === null);
  // arcClear: over the planter with a 20 apex, not with 5
  check(`${ed}: an arc clears a planter`, city.arcClear(C(1, 2), C(5, 2), 20, 5));
  check(`${ed}: a low arc doesn't`, !city.arcClear(C(1, 2), C(5, 2), 5));
  // helpers: reach and the same level
  const hero = { x: 4.5 * T, y: 3.5 * T, z: 40, facing: Math.PI }, low = { x: 3.5 * T, y: 3.5 * T, z: 0, r: 4 }, near = { x: 4.0 * T, y: 3.5 * T, z: 38, r: 4 };
  check(`${ed}: inArc without dz stays flat`, E.inArc(hero, Math.PI, low, 20, 1));
  check(`${ed}: inArc with dz limits the height difference`, !E.inArc(hero, Math.PI, low, 20, 1, 8) && E.inArc(hero, Math.PI, near, 20, 1, 8));
  check(`${ed}: sameLevel`, E.sameLevel(hero, near) && !E.sameLevel(hero, low) && E.sameLevel(hero, low, 40));
  const tg = E.targets(hero, [low, near, { x: 9 * T, y: 3.5 * T, z: 40 }], { range: 30 });
  check(`${ed}: targets keeps the same level, nearest first`, tg.length === 1 && tg[0].target === near && Math.abs(tg[0].dz + 2) < 1e-9 && Math.abs(tg[0].angle - Math.PI) < 1e-9, JSON.stringify(tg.map(t => [t.d, t.dz])));
  const tg2 = E.targets(hero, [low, near], { range: 30, dz: 50 });
  check(`${ed}: targets with dz reaches down, nearest first`, tg2.length === 2 && tg2[0].target === near && tg2[1].target === low);
  check(`${ed}: targets with an arc leaves out what's behind`, E.targets(hero, [near], { range: 30, arc: .5, facing: 0 }).length === 0);
  check(`${ed}: targets with sight leaves out what a roof hides`, E.targets({ x: 72, y: 40, z: 0 }, [{ x: 40, y: 88, z: 0 }], { range: 100, sight: city }).length === 0 && E.targets({ x: 4.5 * T, y: 5.5 * T, z: 0 }, [{ x: 4.5 * T, y: 1.5 * T, z: 0 }], { range: 100, sight: city }).length === 1);
  // Body.step: a body walks onto a kerb of 2 (E.HEIGHTS.step) and is stopped by a planter of 12
  const walker = new E.Body({ x: 8.5 * T, y: 1.5 * T, r: 5, vy: 60 });
  for (let i = 0; i < 30; i++) walker.update(1 / 120, city);   // a quarter second: onto the kerb (row 2)
  check(`${ed}: Body.step: a body walks onto a top within step`, walker.z === 2 && walker.onGround && Math.abs(walker.y - 39) < 1e-9, walker.y + ' ' + walker.z);
  const blocked = new E.Body({ x: 3.5 * T, y: 1.5 * T, r: 5, vy: 60 });
  for (let i = 0; i < 60; i++) blocked.update(1 / 120, city);
  check(`${ed}: Body.step: a top higher than step stops it`, Math.abs(blocked.y - (2 * T - 5)) < 1e-6 && blocked.z === 0, blocked.y + ' ' + blocked.z);
  // navigation over heights
  const f0 = new E.FlowField(city), fd = (f, cx, cy) => f.d[cy * city.w + cx];
  f0.update(4.5 * T, 5.5 * T);
  check(`${ed}: a default field stays on the floor`, fd(f0, 4, 1) === 4 && fd(f0, 2, 3) >= 1e9, [fd(f0, 4, 1), fd(f0, 2, 3)].join(','));
  check(`${ed}: a default field walks over a kerb no higher than step`, fd(f0, 8, 2) === 7, String(fd(f0, 8, 2)));
  check(`${ed}: a default field avoids deep water`, fd(f0, 6, 6) >= 1e9);
  const fr = new E.FlowField(city); fr.update(2.5 * T, 4.5 * T);
  check(`${ed}: a target on a roof gets a field across the roof`, fd(fr, 1, 3) === 2 && fd(fr, 4, 3) >= 1e9, [fd(fr, 1, 3), fd(fr, 4, 3)].join(','));
  const fc = new E.FlowField(city, { climb: 40, drop: 40 }); fc.update(2.5 * T, 4.5 * T);
  check(`${ed}: with climb a field reaches the roof from the street`, fd(fc, 4, 3) === 3 && fd(fc, 4, 1) === 5, [fd(fc, 4, 3), fd(fc, 4, 1)].join(','));
  const dir = fc.dir(4.5 * T, 3.5 * T, 2.5 * T, 4.5 * T);
  check(`${ed}: dir climbs toward a target on a roof`, dir[0] < -.5, JSON.stringify(dir));
  const fdn = new E.FlowField(city, { drop: 40 }); fdn.update(4.5 * T, 5.5 * T);
  check(`${ed}: with drop, a roof agent hops down; the street can't climb up`, fd(fdn, 2, 3) < 1e9 && fd(f0, 2, 3) >= 1e9);
  const fup = new E.FlowField(city, { drop: 40 }); fup.update(2.5 * T, 4.5 * T);
  check(`${ed}: with drop only, no field from the street up to a roof`, fd(fup, 4, 3) >= 1e9);
}

// the third-person kit: the ground controller, actions, perception, jump links, maps built in code
function thirdPerson(E, ed) {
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
  check(`${ed}: Mover climbs a ledge with a jump press`, climbing === 'climbUp' && c.z === 40 && c.onGround && !c.action && c.y < 5 * T, [climbing, c.x, c.y, c.z].join(' '));
  check(`${ed}: Mover.rigState() is the action's while it plays`, hang.x !== undefined && hang.facing === -Math.PI / 2, JSON.stringify(hang));
  // a gap: running east off A toward B with a jump at the edge lands on B (the gap assist)
  const l = new E.Mover({ x: 3 * T, y: 3.5 * T, z: 40 }); l.facing = 0;
  let pressed = false;
  for (let i = 0; i < 240; i++) { const at = !pressed && l.onGround && map.drop(l, 0, { reach: 10 }); if (at) pressed = true; l.update(1 / 120, map, { move: [1, 0], jumpPressed: !!at }); if (pressed && l.onGround && l.x > 8 * T) break; }
  check(`${ed}: Mover leaps a gap onto the far roof`, pressed && l.z === 44 && l.x > 8 * T && l.x < 11 * T, [l.x, l.z].join(' '));
  // one jump a press: pressing again in the next steps (coyote time) doesn't jump again, after a leap or a plain jump
  const peak = (x, z, again) => { const m = new E.Mover({ x, y: 3.5 * T, z, vx: 85 }); let p = 0, t0 = -1;
    for (let i = 0; i < 120; i++) { if (t0 < 0 && (map.drop(m, 0, { reach: 10 }) || !z)) t0 = i; m.update(1 / 120, map, { move: [1, 0], jumpPressed: i === t0 || (again && i === t0 + 6) }); p = Math.max(p, m.z); } return p; };
  check(`${ed}: Mover jumps once a press, even pressed again in the air at once`, peak(4.6 * T, 40) > 60 && peak(4.6 * T, 40, true) === peak(4.6 * T, 40) && peak(6 * T, 0, true) === peak(6 * T, 0),
    [peak(4.6 * T, 40), peak(4.6 * T, 40, true), peak(6 * T, 0), peak(6 * T, 0, true)].join(' '));
  // vault: running at the low wall with a jump goes over it
  const v = new E.Mover({ x: 3.5 * T, y: 7.6 * T }); v.facing = -Math.PI / 2;
  let vaulted = null;
  for (let i = 0; i < 240; i++) { v.update(1 / 120, map, { move: [0, -1], jumpPressed: i === 6 }); if (v.action) vaulted = v.action.name; if (vaulted && !v.action && v.onGround) break; }
  check(`${ed}: Mover vaults a low wall at a run`, vaulted === 'vault' && v.y < 6 * T && v.z === 0, [vaulted, v.y, v.z].join(' '));
  // hop down: off B's south edge, where no roof is near to leap to
  const h = new E.Mover({ x: 9.5 * T, y: 4.6 * T, z: 44 }); h.facing = Math.PI / 2;
  let hop = null;
  for (let i = 0; i < 240; i++) { const at = !hop && map.drop(h, Math.PI / 2, { reach: 10 }); h.update(1 / 120, map, { move: [0, 1], jumpPressed: !!at }); if (h.action) hop = hop || h.action.name; if (hop && !h.action && h.onGround) break; }
  check(`${ed}: Mover hops down a ledge`, hop === 'hopDown' && h.z === 0 && h.onGround, [hop, h.y, h.z].join(' '));
  // falls: a long one hurts, a mid one at speed rolls
  const f = new E.Mover({ x: 11.5 * T, y: 6.5 * T, z: 90 }); f.onGround = false;
  let hurt = false; for (let i = 0; i < 240 && !hurt; i++) { f.update(1 / 120, map, still); hurt = f.hurt; }
  check(`${ed}: Mover: a fall from higher than hurtAt hurts`, hurt && f.fell >= 72, String(f.fell));
  const rl = new E.Mover({ x: 5 * T, y: 6.5 * T, z: 34, vx: 60 }); rl.onGround = false;
  let rolled = null; for (let i = 0; i < 240 && !rolled; i++) { rl.update(1 / 120, map, { move: [1, 0] }); if (rl.action) rolled = rl.action.name; }
  check(`${ed}: Mover: a fall past rollAt at speed rolls`, rolled === 'roll', String(rolled));
  const sf = new E.Mover({ x: 6.5 * T, y: 7.5 * T }); run(sf, .1); const safe = sf.lastSafe && sf.lastSafe.x;
  Object.assign(sf, { x: 1, y: 1 }); sf.respawn();
  check(`${ed}: Mover.respawn() goes back to the last safe spot`, safe === 6.5 * T && sf.x === 6.5 * T && sf.onGround, JSON.stringify(sf.lastSafe));
  // actions: the built-in names, your own, a paired takedown, invulnerable frames, a cancellable beat
  check(`${ed}: E.ACTIONS has climbUp, climbJump, vault, hopDown, roll, getUp, takedown`, ['climbUp', 'climbJump', 'vault', 'hopDown', 'roll', 'getUp', 'takedown'].every(n => E.ACTIONS[n]));
  // climbing any wall (climbAny): a tower of 90 in the open, 3 x 3 cells; an AI's intent climbs it ([along, -up])
  {
    const tower = new E.TileMap({ rows: ['.........', '.........', '...TTT...', '...TTT...', '...TTT...', '.........', '.........'], legend: { T: 1 }, types: { 1: { h: 90 } } });
    const go = (m, sec, ctl = still) => { for (let i = 0; i < Math.round(sec * 120); i++) m.update(1 / 120, tower, ctl); return m; };
    const w = new E.Mover({ x: 4.5 * T, y: 5.6 * T, climbAny: true }); w.facing = -Math.PI / 2;
    const plain = new E.Mover({ x: 4.5 * T, y: 5.6 * T }); plain.facing = -Math.PI / 2; go(plain, .1, { jumpPressed: true });
    go(w, 1 / 120, { jumpPressed: true }); go(w, .1); const held = !!w.wall && w.wall.ny === 1 && w.y === 5 * T + 6, rs = w.rigState();
    check(`${ed}: Mover (climbAny) takes hold of a wall too tall for a ledge with a jump press; without climbAny it jumps`, held && !plain.wall && plain.z > 2 && rs.climb === true, JSON.stringify([w.wall, w.y, plain.z, rs.climb]));
    go(w, 1, { move: [0, -1] }); const z1 = w.z; go(w, .5, { move: [1, 0] }); const x1 = w.x;
    check(`${ed}: the stick climbs up and along the face`, z1 > 30 && x1 > 4.5 * T + 8 && !!w.wall, [z1, x1].join(' '));
    go(w, 2, { move: [1, 0] });
    check(`${ed}: it rounds the corner onto the side face`, !!w.wall && w.wall.nx === 1 && w.x === 6 * T + 6, JSON.stringify([w.wall, w.x, w.y]));
    const zj = w.z; go(w, 1 / 120, { jumpPressed: true }); const leap = w.action && w.action.name; go(w, .5);
    check(`${ed}: a jump press leaps up the wall (climbJump) and it holds on after`, leap === 'climbJump' && w.z > zj + 15 && !!w.wall && !w.onGround, [leap, zj, w.z].join(' '));
    go(w, .5, { move: [0, -1] }); const pull = w.action && w.action.name; go(w, 1.2);
    check(`${ed}: near the top it pulls up (climbUp) and stands on it`, pull === 'climbUp' && w.z === 90 && w.onGround && !w.wall, [pull, w.z, w.onGround].join(' '));
    const d = new E.Mover({ x: 4.5 * T, y: 5.6 * T, climbAny: true }); d.facing = -Math.PI / 2; go(d, 1 / 120, { jumpPressed: true }); go(d, 1, { move: [0, -1] });
    go(d, 1 / 120, { crouch: true }); go(d, 1.5);
    check(`${ed}: crouch lets go, and it falls to the floor`, !d.wall && d.onGround && d.z === 0, [d.wall, d.z].join(' '));
    // gliding (glide) off the tower's top: a press in the air opens it, it sinks slowly, lands unhurt; a plain fall hurts
    const off = m => { m.facing = 0; go(m, .2); go(m, .55, { move: [1, 0] }); return m; };
    const gl = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90, glide: true }));
    go(gl, 1 / 120, { jumpPressed: true, move: [1, 0] }); go(gl, .3, { move: [1, 0] }); const open = gl.gliding, sink = gl.vz;
    let hurt = false; for (let i = 0; i < 1200 && !gl.onGround; i++) { gl.update(1 / 120, tower, { move: [1, 0] }); hurt = hurt || gl.hurt; } go(gl, .05);
    const fall = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90 })); let fh = false; for (let i = 0; i < 600; i++) { fall.update(1 / 120, tower, { move: [1, 0] }); fh = fh || fall.hurt; }
    check(`${ed}: Mover (glide): a jump press in the air opens a glide that sinks at glideSink and lands unhurt, where a plain fall hurts`, open && Math.abs(sink + gl.glideSink) < 1 && !hurt && gl.onGround && !gl.gliding && fh, JSON.stringify([open, sink, hurt, gl.onGround, gl.gliding, fh]));
    const g2 = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90, glide: true })); go(g2, 1 / 120, { jumpPressed: true }); go(g2, .2); go(g2, 1 / 120, { jumpPressed: true }); go(g2, .05);
    const up = off(new E.Mover({ x: 4.5 * T, y: 3.5 * T, z: 90, glide: true, lift: 30 })); go(up, 1 / 120, { jumpPressed: true }); go(up, .2); const z0 = up.z; go(up, .5);
    check(`${ed}: a second press closes the glide; an updraft (lift) raises it`, !g2.gliding && g2.vz < -g2.glideSink && up.gliding && up.z > z0 + 5, JSON.stringify([g2.gliding, g2.vz, up.z - z0]));
    // stamina: climbing spends it; at 0 it lets go and is exhausted, standing refills it
    const st = new E.Mover({ x: 4.5 * T, y: 5.6 * T, climbAny: true, staminaMax: 12 }); st.facing = -Math.PI / 2; go(st, 1 / 120, { jumpPressed: true });
    let out = null; for (let i = 0; i < 600 && !out; i++) { st.update(1 / 120, tower, { move: [0, -1] }); if (!st.wall) out = { z: st.z, stamina: st.stamina, exhausted: st.exhausted }; }
    go(st, 3);
    check(`${ed}: stamina: climbing spends it, at 0 it lets go (exhausted), and standing refills it`, out && out.stamina === 0 && out.exhausted && out.z > 20 && st.onGround && st.stamina === 12 && !st.exhausted, JSON.stringify([out, st.stamina, st.exhausted]));
    const W = tower.wall({ x: 4.5 * T, y: 5.6 * T, z: 0, r: 5 }, -Math.PI / 2, { reach: 12 });
    check(`${ed}: map.wall gives the face ahead: its point, normal, top and facing`, W && W.y === 5 * T && W.nx === 0 && W.ny === 1 && W.top === 90 && Math.abs(W.facing + Math.PI / 2) < 1e-9, JSON.stringify(W));
  }
  E.ACTIONS.slide = { beats: [['go', .5]], setup() {}, at: (A, b, u) => ({ x: A.start.x + 20 * u, y: A.start.y, z: 0, state: { pose: 'crouch' } }) };
  const body = { x: 10, y: 10, z: 0 }, s = new E.Action('slide', { body }); let n = 0; while (s.update(1 / 120)) n++;
  delete E.ACTIONS.slide;
  check(`${ed}: your own E.ACTIONS entry plays on any { x, y, z }`, Math.abs(s.duration - .5) < 1e-12 && body.x === 30 && s.done && n > 50 && n < 62, [s.duration, body.x, s.done, n].join(' '));
  const hero = new E.Mover({ x: 50, y: 50 }), guard = new E.Mover({ x: 62, y: 50 }); hero.facing = guard.facing = 0;
  const td = hero.play('takedown', { other: guard }); while (td.update(1 / 120));
  check(`${ed}: a takedown moves two bodies and leaves the other down`, td.other === guard && td.otherState().down === 1 && Math.hypot(guard.x - hero.x, guard.y - hero.y) < 14, JSON.stringify(td.otherState()));
  const roll = new E.Action('roll', { body: { x: 0, y: 0, z: 0 }, dir: 0, dist: 30 }), inv = [];
  while (roll.update(1 / 120)) inv.push(roll.invulnerable);
  check(`${ed}: a roll is invulnerable in its middle only`, !inv[0] && inv.includes(true) && !inv[inv.length - 1], inv.map(Number).join('').replace(/(.)\1+/g, '$1*'));
  const cu = new E.Mover({ x: 3.5 * T, y: 5.5 * T }); cu.facing = -Math.PI / 2; cu.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
  check(`${ed}: a climb can be let go of while hanging (canCancel)`, cu.action && cu.action.canCancel && cu.action.beat === 'hang');
  const g = { x: 1.5 * T, y: 1.5 * T, z: 0, facing: 0 }, tgt = (x, y, o) => Object.assign({ x, y, z: 0, r: 5 }, o), noise = { x: 5.5 * T, y: 1.5 * T, z: 0, loud: 80 };
  const mind = new E.Suspicion(), states = new Set(), who = tgt(4 * T, 1.5 * T);
  for (let i = 0; i < 240; i++) states.add(mind.update(1 / 120, E.sees(g, who, { map }), who));
  check(`${ed}: E.Suspicion rises calm, notice, search, alert while it sees, and keeps where`, ['notice', 'search', 'alert'].every(x => states.has(x)) && mind.state === 'alert' && mind.last.x === who.x, [...states].join(','));
  for (let i = 0; i < 120 * 3; i++) mind.update(1 / 120, false);
  const searching = mind.state;
  for (let i = 0; i < 120 * 8; i++) mind.update(1 / 120, false);
  check(`${ed}: E.Suspicion: an alert guard that loses the target searches, then calms down`, searching === 'search' && mind.state === 'calm', searching + ' ' + mind.state);
  mind.reset(); mind.hear(1, noise);
  check(`${ed}: E.Suspicion.hear: noticed at least, never more than searching`, mind.level >= mind.notice && mind.level <= mind.search && mind.last.x === noise.x, String(mind.level));
  // jump links: from A to B the field leaps (a climb costs more than the jump); without jump it drops and climbs
  const leapField = new E.FlowField(map, { climb: 56, drop: 56, jump: 60 }), walkField = new E.FlowField(map, { climb: 56, drop: 56 });
  leapField.update(9.5 * T, 3.5 * T); walkField.update(9.5 * T, 3.5 * T);
  const nl = leapField.next(4.5 * T, 3.5 * T), nw = walkField.next(4.5 * T, 3.5 * T);
  check(`${ed}: FlowField with jump: next() leaps the gap, with edge`, nl && nl.kind === 'jump' && nl.z === 44 && nl.x === 8.5 * T && nl.edge === 8, JSON.stringify(nl));
  check(`${ed}: FlowField without jump: next() drops into the street`, nw && nw.kind === 'drop' && nw.z === 0, JSON.stringify(nw));
  check(`${ed}: FlowField with jump: a jump of k cells costs k`, leapField.d[3 * map.w + 4] === 5, String(leapField.d[3 * map.w + 4]));
}

// sight, hearing and maps built in code (both editions)
function seesAndMaps(E, ed) {
  const T = 16, map = new E.TileMap({ rows: ['##############', '#............#', '#.AAA...BBB..#', '#.AAA...BBB..#', '#.AAA...BBB..#', '#............#', '##############'],
    legend: { '#': 1, A: 2, B: 3 }, types: { 1: { h: 120 }, 2: { h: 40 }, 3: { h: 44 } } });
  // perception: in front and in range, behind, too far, behind a roof, crouched, hidden by exposure
  const g = { x: 1.5 * T, y: 1.5 * T, z: 0, facing: 0 }, tgt = (x, y, o) => Object.assign({ x, y, z: 0, r: 5 }, o);
  const seen = E.sees(g, tgt(5.5 * T, 1.5 * T), { map });
  check(`${ed}: E.sees: in front, in range: seen, exposure 1`, seen.seen && seen.exposure === 1 && seen.d === 64, JSON.stringify(seen));
  check(`${ed}: E.sees: behind or out of range: not seen`, !E.sees(Object.assign({}, g, { facing: Math.PI }), tgt(5.5 * T, 1.5 * T)).seen && !E.sees(g, tgt(12.5 * T, 1.5 * T), { range: 100 }).seen);
  const wall = { x: 1.5 * T, y: 3.5 * T, z: 0, facing: 0 };
  check(`${ed}: E.sees: not through a roof (with map), seen without it`, !E.sees(wall, tgt(5.5 * T, 3.5 * T), { map, range: 200 }).seen && E.sees(wall, tgt(5.5 * T, 3.5 * T), { range: 200 }).seen);
  const low = E.sees(g, tgt(5.5 * T, 1.5 * T, { crouch: true }), { map });
  check(`${ed}: E.sees: a crouched target shows less, a hidden one not at all`, low.seen && low.exposure < 1 && !E.sees(g, tgt(5.5 * T, 1.5 * T, { exposure: 0 }), { map }).seen, JSON.stringify(low));
  const noise = { x: 5.5 * T, y: 1.5 * T, z: 0, loud: 80 };
  check(`${ed}: E.hears: 1 at the noise, 0 beyond its radius`, E.hears(noise, noise) === 1 && E.hears(g, Object.assign({}, noise, { loud: 30 })) === 0);
  const muffled = E.hears(wall, { x: 5.5 * T, y: 3.5 * T, z: 0, loud: 100 }, map), open = E.hears(wall, { x: 5.5 * T, y: 3.5 * T, z: 0, loud: 100 });
  check(`${ed}: E.hears: a wall between halves it`, Math.abs(muffled - open / 2) < 1e-12 && open > 0, muffled + ' ' + open);
  // a map built in code
  const built = new E.TileMap({ w: 6, h: 5, types: { 2: { h: 30 } } }), v0 = built.version;
  built.fill(1, 1, 2, 2, 2);
  check(`${ed}: new E.TileMap({ w, h }) starts open; fill() puts a block in`, built.cell(0, 0) === 0 && built.cell(2, 2) === 2 && built.cell(3, 3) === 0 && built.height(1, 1) === 30 && built.version > v0);
  built.setFloor(4, 3, 'water', true); const bf = new E.FlowField(built); bf.update(4.5 * T, .5 * T);
  check(`${ed}: setFloor() tags and blocks a cell; fields go round it`, built.floorAt(4.5 * T, 3.5 * T) === 'water' && built.blocked[3 * 6 + 4] === 1 && bf.d[3 * 6 + 4] >= 1e9);
  built.fill(1, 1, 2, 2, 0); check(`${ed}: fill() with 0 clears`, built.cell(1, 1) === 0 && built.cell(2, 2) === 0);
}

// motion and presentation (the genre plan's M1, v0.62.0): tweens, scripts, paths, frames, turns, swaps, wrap-around, input
// sequences, the camera's window and framing, the weather and the transitions' names, headless
function motion(E, ed) {
  const scenes = { a: { update() {}, draw() {} }, b: { update() {}, draw() {} } };
  const game = new E.Game({ headless: true }), o = { x: 0 }; game.start({ scenes, scene: 'a' }); game.advance(1 / 120);
  const tw = game.tween(o, { x: 10 }, 1, { ease: 'linear' }); game.advance(.5); const half = o.x;
  game.paused = true; game.advance(.5); const paused = o.x; game.paused = false;
  game.timeScale = .5; game.advance(.5); const slow = o.x; game.timeScale = 1;
  game.go('b', null, { fade: 0 }); game.advance(.5);
  check(`${ed}: game.tween runs on game time: halfway at half time, still while paused, half speed in slow motion, ended by a scene change`, Math.abs(half - 5) < 1e-9 && paused === half && Math.abs(slow - 7.5) < 1e-9 && o.x === slow && tw.done, [half, paused, slow, o.x, tw.done].join(' '));
  const k = { x: 0 }, kept = game.tween(k, { x: 1 }, 1, { keep: true }); game.go('a', null, { fade: 0 }); game.advance(1.01);
  check(`${ed}: a kept tween outlives the scene and ends exactly on its values`, kept.done && k.x === 1, k.x);
  const y = { v: 0 }; let ended = 0; game.tween(y, { v: 4 }, .25, { repeat: 1, yoyo: true, onDone: () => ended++ }); game.advance(.25); const top = y.v; game.advance(.26);
  check(`${ed}: repeat and yoyo play it there and back; onDone once`, Math.abs(top - 4) < .1 && y.v === 0 && ended === 1, [top, y.v, ended].join(' '));
  const ev = [], t0 = game.time, door = { open: false }, at = () => +(game.time - t0).toFixed(4);
  const sc = game.script(function* () { ev.push(at()); yield .5; ev.push(at()); yield E.until(() => door.open); ev.push(at()); yield game.tween(o, { x: 0 }, .25); ev.push(at()); yield E.all([.1, function* () { yield .2; }]); ev.push(at()); yield E.any([10, () => true]); yield; ev.push(at()); return 'done'; });
  game.advance(.75); door.open = true; game.advance(1);
  check(`${ed}: game.script waits at each yield: seconds, E.until, a tween, E.all of a wait and a generator, E.any, a step`, ev.join() === '0,0.5,0.7583,1.0083,1.2083,1.2167' && sc.done && sc.value === 'done', ev.join());
  const late = game.script(function* () { yield 5; ev.push('late'); }); game.go('b', null, { fade: 0 }); game.advance(6);
  check(`${ed}: a script ends with the scene unless kept`, late.done && !ev.includes('late'));
  // paths
  const sq = new E.Path([[0, 0], [10, 0], [10, 10], [0, 10]], { closed: true }), p15 = sq.at(15), p45 = sq.at(45);
  check(`${ed}: E.Path: a closed square's length, its points by distance (wrapping round), headings, nearest`, sq.length === 40 && p15.x === 10 && p15.y === 5 && Math.abs(p15.angle - Math.PI / 2) < 1e-9 && p45.x === 5 && p45.y === 0 && sq.nearest(10, 4) === 14 && sq.nearest(3, -2) === 3, JSON.stringify([p15, p45]));
  const cm = new E.Path([[0, 0], [10, 0], [10, 10]], { smooth: 'catmull' }), e0 = cm.at(0), e1 = cm.at(cm.length), mid = cm.at(cm.nearest(10, 0));
  check(`${ed}: E.Path smooth: 'catmull' passes through its points, a little longer than the corner`, e0.x === 0 && e1.x === 10 && e1.y === 10 && Math.hypot(mid.x - 10, mid.y) < .5 && cm.length > 20 && cm.length < 22, cm.length);
  // frames, turns, swaps
  const c = { a: '#ff0000', b: '#00ff00' }, f1 = E.sprite(['ab'], c), f2 = E.sprite(['ba'], c), f3 = E.sprite(['aa'], c);
  const A = E.anim([f1, f2, f3], 10), P = E.anim([f1, f2, f3], 10, { pingpong: true }), O = E.anim([f1, f2, f3], 10, { loop: false });
  check(`${ed}: E.anim: frames by time, looping, ping-pong and once`, [0, .1, .2, .3].map(A.index).join() === '0,1,2,0' && [0, .1, .2, .3, .4].map(P.index).join() === '0,1,2,1,0' && O.index(5) === 2 && A.frame(.15) === f2 && A.duration === .3);
  const sheet = E.anim(E.sprite(['aabbab'], c), 8, { frames: 3 });
  check(`${ed}: E.anim cuts a sheet of frames side by side`, sheet.frames.length === 3 && sheet.frames[0].w === 2 && sheet.frames[2]._src[0][0].length === 2);
  const arrow = E.sprite(['ab.', '...', '...'], c), q = E.rotSprite(arrow, Math.PI / 2), q32 = E.rotSprite(arrow, Math.PI / 2 + .1, 32), px = (s, x, y) => { const S = s._src, ch = S[0][y][x]; return ch === '.' ? null : S[1][ch]; };
  check(`${ed}: E.rotSprite turns a sprite's pixels about its centre (a quarter turn: the top row down the right side), cached`, q.w === 3 && q.h === 3 && px(q, 2, 0) === '#ff0000' && px(q, 2, 1) === '#00ff00' && px(q, 0, 0) === null && E.rotSprite(arrow, Math.PI / 2) === q && E.rotSprite(arrow, 0) === arrow && q32 !== q, q._src[0].join('/'));
  const sw = E.recolor(f1, { '#ff0000': '#123456', b: '#abcdef' });
  check(`${ed}: E.recolor swaps colors by color or by character`, px(sw, 0, 0) === '#123456' && px(sw, 1, 0) === '#abcdef' && px(f1, 0, 0) === '#ff0000');
  check(`${ed}: E.wrap and E.wrapDiff: across the seam`, E.wrap(-1, 0, 10) === 9 && E.wrap(330, 0, 320) === 10 && E.wrap(5, 0, 10) === 5 && E.wrapDiff(9, 1, 10) === 2 && E.wrapDiff(1, 9, 10) === -2);
  check(`${ed}: E.ease has Penner's set, each from 0 to 1`, ['linear', 'inSine', 'outSine', 'inOutSine', 'inQuad', 'outQuad', 'inOutQuad', 'inCubic', 'outCubic', 'inOutCubic', 'inBack', 'outBack', 'inOutBack', 'inElastic', 'outElastic', 'inOutElastic', 'inBounce', 'outBounce', 'inOutBounce'].every(n => E.ease[n] && Math.abs(E.ease[n](0)) < 1e-9 && Math.abs(E.ease[n](1) - 1) < 1e-9));
  // input sequences: a quarter circle forward, mirrored by facing
  const g2 = new E.Game({ headless: true }), I = g2.input; g2.start({ update() {}, draw() {} }); g2.advance(1 / 120);
  let hits = [];
  const step = n => { for (let i = 0; i < n; i++) { g2.advance(1 / 120); hits.push([I.motion('236', 'attack'), I.motion('236', 'attack', { facing: -1 }), I.sequence(['up', 'up', 'down', 'attack'], { window: 2 })]); } };
  const press = (dirs, btn) => { for (const d of ['up', 'down', 'left', 'right']) I.hold(d, dirs.includes(d)); if (btn) I.tap(btn); step(3); };
  press(['down']); press(['down', 'right']); press(['right']); press(['right'], 'attack');
  const right = hits.map(h => h[0]).filter(Boolean).length, mirror = hits.some(h => h[1]); hits = []; press([]); step(80);
  press(['down']); press(['down', 'left']); press(['left']); press(['left'], 'attack');
  const left = hits.some(h => h[1]), notRight = !hits.some(h => h[0]); hits = []; press([]); step(80);
  press(['down']); press(['down', 'right']); press(['right'], 'attack');
  const same = hits.some(h => h[0]); hits = []; press([]); step(80);
  press(['down']); step(80); press(['down', 'right']); press(['right'], 'attack');
  const slowMove = hits.some(h => h[0]); hits = []; press([]);
  press(['up']); press([]); press(['up']); press([]); press(['down']); press(['down'], 'attack');
  check(`${ed}: input.motion('236', 'attack'): true on one step for a fighter facing right, mirrored for one facing left, the button allowed on the motion's last step, not when too slow`, right === 1 && !mirror && left && notRight && same && !slowMove, JSON.stringify({ right, mirror, left, notRight, same, slowMove }));
  check(`${ed}: input.sequence: a code of repeated directions; input.history in numpad notation`, hits.some(h => h[2]) && I.history.slice(-2).map(h => h.dir + ':' + h.pressed).join() === '2:,2:attack', I.history.slice(-3).map(h => h.dir + ':' + h.pressed).join());
  // the camera: a window, a height followed on landing, framing two things
  const g3 = new E.Game({ headless: true, view: 'side' }), hero = { x: 100, y: 0, z: 0, onGround: true }; g3.start({ update() {}, draw() {} });
  g3.follow(hero, { z: 0 }); g3.cam.smooth = 0; g3.cam.window = [60, 0]; g3.advance(2 / 120);
  const ax = g3.view.ax, x0 = g3.cam.x; hero.x += 10; g3.advance(2 / 120); const x1 = g3.cam.x; hero.x += 30; g3.advance(2 / 120); const x2 = g3.cam.x;   // (ax: screen pixels a world unit)
  g3.cam.window = null; g3.cam.snapY = true; g3.advance(1 / 120); const y0 = g3.cam.y; hero.onGround = false; hero.z = 30; g3.advance(1 / 120); const y1 = g3.cam.y; hero.onGround = true; g3.advance(1 / 120); const y2 = g3.cam.y;
  check(`${ed}: cam.window holds the camera while the focus moves inside it, then follows from its edge`, x1 === x0 && Math.abs(x2 - x0 - (40 * ax - 30)) < 1e-6, [x0, x1, x2, ax].join(' '));
  check(`${ed}: cam.snapY follows a jump's height only once it lands`, y1 === y0 && y2 < y0, [y0, y1, y2].join(' '));
  const g4 = new E.Game({ headless: true, view: 'side' }), a = { x: 0, y: 0, z: 0 }, b = { x: 200, y: 0, z: 0 }; g4.start({ update() {}, draw() {} });
  g4.cam.smooth = 0; g4.cam.frame([a, b]); g4.advance(2 / 120); const mid4 = g4.cam.x + g4.W / 2, want = g4.view.p(100, 0, 0)[0], z1 = g4.zoom; b.x = 1200; g4.advance(.1);
  check(`${ed}: cam.frame keeps two things in view: centred between them, zoomed out (no further than its least) as they part`, mid4 === want && z1 === 1 && g4.zoom === .5, [mid4, z1, g4.zoom].join(' '));
  // the weather headless: its own stream, the same twice; lightning flashes
  const wx = seed => { const g = new E.Game({ headless: true, view: 'iso' }); g.start({ update() {}, draw() {} }); let fl = 0; const f = g.flash.bind(g); g.flash = (...x) => { fl++; f(...x); }; g.weather = { kind: 'rain', amount: .6, lightning: 1 }; const r = Math.random; let n = 0; Math.random = () => { n++; return r(); }; g.advance(12); Math.random = r; return { calls: n, fl, drops: g._wx.drops.length, at: g._wx.drops.slice(0, 5).map(d => [d.x, d.y, d.z].map(v => v.toFixed(3)).join()).join('|') }; };
  const W1 = wx(), W2 = wx();
  check(`${ed}: game.weather: pooled drops from its own stream (never Math.random), the same twice; lightning flashes`, W1.calls === 0 && W1.at === W2.at && W1.drops === Math.round(.6 * E.WEATHER.rain.n) && W1.fl >= 2, JSON.stringify(W1));
  const g5 = new E.Game({ headless: true }); g5.start({ scenes, scene: 'a' }); g5.weather = { kind: 'snow' }; g5.go('b', null, { fade: 'iris', seconds: .2 }); g5.advance(.5);
  check(`${ed}: game.go with a transition's name goes there in its seconds; the weather ends with the scene`, g5.sceneName === 'b' && g5.weather === null, g5.sceneName + ' ' + JSON.stringify(g5.weather));
}

// the grid and gen modules (M2): paths, reaches and fields of view against known answers, square and hex; turns; a mover's
// buffered turn; the same rows from the same seed, every floor joined
// the arcade module: extra lives, two players taking turns, the continue, initials into a table, the attract mode's phases
// the rooms module (M5): from room to room on the grid (sideways keeping speed, down a hole, up into the room above), an
// edge with no room past it a wall, a gate shut until given, the explored cells, a save that loads back, the map's cells,
// a top view's world drawn as its TileMap's floor and walls
function rooms(E, ed) {
  if (!E.World) return check(`${ed}: rooms: E.World is there`, false, 'missing');
  const was = Object.assign({}, E.store), mem = new Map();   // (Node has no storage: E.store held in memory for the test)
  Object.assign(E.store, { get: (k, f = null) => mem.has(k) ? JSON.parse(mem.get(k)) : f, set: (k, v) => (mem.set(k, JSON.stringify(v)), true), remove: k => { mem.delete(k); } });
  try {
    const g = new E.Game({ headless: true }), T = 16;
    const R = { a: { at: [0, 0], rows: ['########', '#.......', '#.......', '#.......', '#.......', '########'] },
      b: { at: [1, 0], rows: ['########', '.......G', '.......G', '.......G', '.......G', '########', '#......#', '#......#', '#......#', '#......#', '#......#', '###..###'] },
      c: { at: [1, 2], rows: ['###..###', '.......#', '.......#', '.......#', '.......#', '########'] },
      d: { at: [2, 0], kind: 'save', rows: ['########', '.......#', '.......#', '.......#', '.......#', '########'] } };
    const mk = () => new E.World(g, { id: 'contract-rooms', screen: [8, 6], legend: { '#': 1, G: 2 }, types: { 1: {}, 2: { gate: 'key' } }, rooms: R, start: 'a', transition: 'none' });
    const w = mk(), h = new E.Platformer({ x: 3 * T, z: T, w: 10, h: 28 });
    const go = (secs, c) => { let n = 0; for (let i = 0; i < secs * 120; i++) { h.update(1 / 120, w.map, typeof c === 'function' ? c(i) : c); if (w.update(1 / 120, h) === 'enter') n++; } return n; };
    let n = 0, at = null; for (let i = 0; i < 240 && !n; i++) { h.update(1 / 120, w.map, { x: 1 }); if (w.update(1 / 120, h) === 'enter') { n++; at = [w.room.id, h.x, h.vx]; } }
    check(`${ed}: rooms: walking off an open edge enters the room past it, the hero just inside and still running`, n === 1 && at[0] === 'b' && at[1] < T && at[2] > 50 && !!g.cam.bounds, JSON.stringify(at));
    go(1.5, { x: 1 });
    check(`${ed}: rooms: a gate's tiles are a wall until it is given`, w.room.id === 'b' && h.x < 8 * T - 4 && w.map.kind(7, 9) === 'solid', [w.room.id, Math.round(h.x)].join());
    w.give('key'); n = go(1, { x: 1 });
    check(`${ed}: rooms: given, its tiles go (in every room) and the hero walks on into the next`, w.has('key') && n === 1 && w.room.id === 'd' && w.room.def.kind === 'save', [n, w.room.id].join());
    w.save(h, { n: 7 });
    w.enter('b'); h.x = 3.5 * T; h.z = 3 * T; h.vx = h.vz = 0; at = null;   // (b's lower half: down its hole)
    for (let i = 0; i < 240 && !at; i++) { h.update(1 / 120, w.map, {}); if (w.update(1 / 120, h) === 'enter') at = [w.room.id, h.z, h.vz]; }
    check(`${ed}: rooms: falling through a hole in the floor enters the room below, near its top, still falling`, at && at[0] === 'c' && at[1] > 3 * T && at[2] < -50, JSON.stringify(at));
    go(1, {}); h.vz = 420; n = go(.5, {});
    check(`${ed}: rooms: rising through a hole in the ceiling enters the room above at its bottom`, w.room.id === 'b' && n === 1, [w.room.id, n, Math.round(h.z)].join());
    h.x = 3.5 * T; go(2, {}); go(2, { x: -1 });
    check(`${ed}: rooms: an open edge with no room past it is a wall`, w.room.id === 'c' && h.x >= h.w / 2 - .01 && h.x < T, [w.room.id, Math.round(h.x)].join());
    const seen = ['0,0', '1,0', '1,1', '1,2', '2,0'].every(k => w.seen.has(k));
    check(`${ed}: rooms: the cells walked through are seen; cells() lists the grid's five, the map draws and the shell's map marks the save room`, seen && w.cells().length === 5 && w.grid.w === 3 && w.grid.h === 3 && w.shellMap().markers.length === 1 && (w.drawMap(E.ctx2d(E.mkCanvas(64, 64)), 0, 0, 6), true), [[...w.seen].join(' '), w.cells().length, JSON.stringify(w.grid)].join(' | '));
    const w2 = mk(), d = w2.load();
    check(`${ed}: rooms: a save loads back: the room, the hero's place, what was got (its gates open) and seen, the extra`, d && d.room === 'd' && w2.room.id === 'd' && w2.has('key') && w2.rooms.b.map.kind(7, 9) !== 'solid' && w2.seen.has('1,0') && d.extra.n === 7 && d.x > 0, JSON.stringify(d && { room: d.room, got: d.got, extra: d.extra }));
    w2.clear(); check(`${ed}: rooms: clear() forgets it`, mk().load() === null);
    // a top view's rooms are TileMaps, which have no draw of their own: world.draw is the room's floor, then its walls
    const wt = new E.World(g, { id: 'contract-rooms-top', view: 'top', screen: [8, 6], legend: { '#': 1 }, types: { 1: { h: 16 } }, rooms: { a: R.a }, start: 'a', transition: 'none' }), drew = [];
    wt.map.drawFloor = () => drew.push('floor'); wt.map.queueWalls = () => drew.push('walls'); wt.draw({});
    check(`${ed}: rooms: in a top view, world.draw draws the room's TileMap (its floor, then its walls)`, wt.map instanceof E.TileMap && drew.join() === 'floor,walls', drew.join());
  } finally { Object.assign(E.store, was); }
}

// the mesh module: faces turned away are culled, mirrored parts keep their sides out, the turns (yaw, pitch, roll) put a
// point where the engine's angles say, named colors fill per draw, far faces paint first
function meshes(E, ed) {
  if (!E.Mesh) return check(`${ed}: mesh: E.Mesh is there`, false, 'missing');
  const box = new E.Mesh([['box', [0, 0, 5], [5, 5, 5], 'body']]), drawn = [], g = { fillStyle: '', fillRect() { drawn.push(this.fillStyle); }, set _c(v) {}, get _c() { return null; } };
  const from = (ex, ey, ez) => { const l = Math.hypot(ex, ey, ez), fx = -ex / l, fy = -ey / l, fz = -ez / l, rx = -fy, ry = fx, rl = Math.hypot(rx, ry) || 1, R = [rx / rl, ry / rl, 0], U = [fy * R[2] - fz * R[1], fz * R[0] - fx * R[2], fx * R[1] - fy * R[0]];
    return (x, y, z) => { const dx = x - ex, dy = y - ey, dz = z - ez, d = dx * fx + dy * fy + dz * fz; if (d < 1) return null; return [100 + (dx * R[0] + dy * R[1] + dz * R[2]) * 200 / d, 100 - (dx * U[0] + dy * U[1] + dz * U[2]) * 200 / d, 200 / d]; }; };
  const n1 = box.draw(g, from(60, 0, 5), { colors: { body: '#808080' } }), n3 = box.draw(g, from(40, 40, 40), { colors: { body: '#808080' } }), nb = box.draw(g, from(-60, 0, 5), { colors: { body: '#808080' } });
  check(`${ed}: mesh: a box seen face on shows one face, from a corner three, from behind one (the rest turned away)`, n1 === 1 && n3 === 3 && nb === 1, JSON.stringify([n1, n3, nb]));
  const wing = new E.Mesh([['box', [0, 6, 1], [4, 3, 1], '#a0a0a0', { mirror: true }]]), n2 = wing.draw(g, from(1, 0, 60), {});
  check(`${ed}: mesh: a mirrored part is a copy on the other side, its faces still out (seen from above: both tops and both inner sides)`, wing.faces.length === 12 && n2 === 4 && wing.faces.some(f => f.p.every(v => v[1] < 0)), JSON.stringify([wing.faces.length, n2]));
  const m = new E.Mesh([['tube', [0, 0, 0], 1, 1, '#fff', { n: 6, end: 0 }]]), at = (o, p) => m.at(p[0], p[1], p[2], o).map(v => Math.round(v * 1e6) / 1e6);
  check(`${ed}: mesh: at: yaw turns forward (PI / 2: south), pitch lifts the nose, roll drops the right side; scale and the place add`,
    JSON.stringify(at({ yaw: Math.PI / 2 }, [10, 0, 0])) === '[0,10,0]' && JSON.stringify(at({ pitch: Math.PI / 2 }, [10, 0, 0])) === '[0,0,10]' && JSON.stringify(at({ roll: Math.PI / 2 }, [0, 10, 0])) === '[0,0,-10]' && JSON.stringify(at({ x: 5, y: 6, z: 7, scale: 2 }, [1, 1, 1])) === '[7,8,9]' && m.faces.length === 7,
    JSON.stringify([at({ yaw: Math.PI / 2 }, [10, 0, 0]), at({ pitch: Math.PI / 2 }, [10, 0, 0]), at({ roll: Math.PI / 2 }, [0, 10, 0]), m.faces.length]));
  drawn.length = 0; const two = new E.Mesh([['box', [-20, 0, 2], [2, 2, 2], 'far'], ['box', [0, 0, 2], [2, 2, 2], 'near']]); two.draw(g, from(60, 0, 2), { colors: { far: '#ff0000', near: '#00ff00' }, flat: true });
  const firstNear = drawn.findIndex(c => c === '#00ff00'), lastFar = drawn.lastIndexOf('#ff0000');
  check(`${ed}: mesh: named colors fill per draw, and far faces paint before near ones`, firstNear > -1 && lastFar > -1 && lastFar < firstNear && !drawn.includes('#ff00ff'), JSON.stringify({ firstNear, lastFar, n: drawn.length }));
}

// the mode7 and road modules (M6a): a floor point projected and back at any heading and pitch, nearer is lower and
// larger, the horizon, the chase camera, a rig's view from the camera's side; the road's lap, wrap, eased curves and
// hills, what it hits, the player's place ahead
function views(E, ed) {
  if (!E.Mode7 || !E.Road) return check(`${ed}: views: E.Mode7 and E.Road are there`, false, 'missing');
  const m7 = new E.Mode7({ floor: () => [0, 0, 0], size: [64, 64] }); let worst = 0;
  for (const angle of [0, .7, Math.PI / 2, 2.5, -Math.PI / 2, -2]) for (const pitch of [6, 12, 30]) {
    m7.cam = { x: 100, y: 200, h: 40, angle, pitch, fov: 70 }; m7.begin({ W: 320, H: 180 });
    for (const [d, l] of [[30, 0], [80, -20], [300, 60]]) { const c = Math.cos(angle), s = Math.sin(angle), x = 100 + c * d - s * l, y = 200 + s * d + c * l, p = m7.project(x, y), q = p && m7.toFloor(p[0], p[1]); worst = Math.max(worst, q ? Math.hypot(q[0] - x, q[1] - y) : 1e9); }
  }
  check(`${ed}: views: mode7: a floor point projected and back, at six headings and three pitches`, worst < 1e-6, 'worst ' + worst);
  m7.cam = { x: 0, y: 0, h: 40, angle: 0, pitch: 12, fov: 70 }; m7.begin({ W: 320, H: 180 });
  const near = m7.project(50, 0), far = m7.project(400, 0), right = m7.project(100, 30), up = m7.project(100, 0, 20), low = m7.project(100, 0);
  check(`${ed}: views: mode7: ahead is the middle; nearer lower and larger; the camera's right is right; up is up`, Math.abs(near[0] - 160) < 1e-9 && near[1] > far[1] && near[2] > far[2] && right[0] > 160 && up[1] < low[1] && far[1] > m7.horizon, JSON.stringify([near, far].map(p => p.map(v => +v.toFixed(2)))));
  check(`${ed}: views: mode7: nothing above the horizon is floor, below it is; behind the camera is not on screen`, m7.toFloor(160, m7.horizon - 1) === null && m7.rowDepth(m7.horizon + 1) > 400 && m7.project(-50, 0) === null);
  const b = { x: 10, y: 20, angle: Math.PI / 2 }, cam = m7.chase(b, { back: 50, h: 30 });
  check(`${ed}: views: mode7: chase puts the camera back units behind the body, along its angle, h high`, Math.abs(cam.x - 10) < 1e-9 && Math.abs(cam.y + 30) < 1e-9 && cam.h === 30 && cam.angle === b.angle, JSON.stringify(cam));
  const yaw = a => { m7.cam = { x: 0, y: 0, h: 40, angle: a, pitch: 12 }; m7.begin({ W: 320, H: 180 }); return m7.view(.5); };
  check(`${ed}: views: mode7: a rig is seen from the camera's side (heading north: yaw 0, east: -90), at its distance's scale`, yaw(-Math.PI / 2).yawDeg === 0 && yaw(0).yawDeg === -90 && yaw(0).scale === .5 && yaw(0).pitchDeg === 12, [yaw(-Math.PI / 2).yawDeg, yaw(0).yawDeg].join());
  // a bobbing camera's pitch makes no new view each frame (whole degrees); a shape keeps its params and mats (HANDOFF-MATRIX 3.5, 3.6)
  const vm7 = new E.Mode7({ floor: () => [0, 0, 0], size: [64, 64] });
  for (let i = 0; i < 120; i++) { vm7.cam = { x: 0, y: 0, h: 40, angle: 0, pitch: 12 + Math.sin(i / 9) * .4, fov: 70 }; vm7.begin({ W: 320, H: 180 }); vm7.view(.5); }
  check(`${ed}: views: mode7: a pitch that bobs by a fraction of a degree reuses its views (whole degrees)`, vm7._views.size <= 2, vm7._views.size + ' views for 120 frames');
  if (ed === 'full') {
    const made = [], was = E.shapeSprite; E.shapeSprite = (id, o) => { made.push(JSON.stringify([id, o.params, o.mats])); return null; };
    try {
      const sm = new E.Mode7({ floor: () => [0, 0, 0], size: [64, 64] }); sm.cam = { x: 0, y: 0, h: 40, angle: 0, pitch: 12, fov: 70 }; sm.begin({ W: 320, H: 180 });
      const g = { drawImage() {} }, put = o => { sm.shape('barrel', 60, 0, 0, o); for (const it of sm.items.splice(0)) it.fn(g, 160, 120, .5); };
      put({ params: { a: 1 }, mats: { wood: 'oak' } }); put({ params: { a: 2 }, mats: { wood: 'oak' } }); put({ params: { a: 1 }, mats: { wood: 'pine' } }); put({ params: { a: 1 }, mats: { wood: 'oak' } });
    } finally { E.shapeSprite = was; }
    check(`${ed}: views: mode7: m7.shape passes its params and mats to the shape, one sprite each`, made.length === 3 && made[0] === JSON.stringify(['barrel', { a: 1 }, { wood: 'oak' }]) && made[1].includes('"a":2') && made[2].includes('pine'), made.join(' | '));
  }
  // roll, a flat top-down floor, a globe and texels (the Mode 7 kits: SKY, BLASTER, ZERO)
  let worstR = 0;
  for (const roll of [-40, -7, 15, 60]) {
    m7.cam = { x: 100, y: 200, h: 40, angle: .6, pitch: 12, fov: 70, roll }; m7.begin({ W: 320, H: 180 });
    for (const [d, l] of [[30, 0], [80, -20], [300, 60]]) { const x = 100 + Math.cos(.6) * d - Math.sin(.6) * l, y = 200 + Math.sin(.6) * d + Math.cos(.6) * l, p = m7.project(x, y), q = p && m7.toFloor(p[0], p[1]); worstR = Math.max(worstR, q ? Math.hypot(q[0] - x, q[1] - y) : 1e9); }
  }
  m7.cam = { x: 0, y: 0, h: 40, angle: 0, pitch: 12, fov: 70, roll: 20 }; m7.begin({ W: 320, H: 180 });
  const rA = m7.project(100 * Math.cos(12 * Math.PI / 180), 0, 40 - 100 * Math.sin(12 * Math.PI / 180)), rB = m7.project(100, 30), rC = m7.project(100, -30);
  check(`${ed}: views: mode7: roll: a floor point projected and back at four rolls; the point the camera looks at stays centred; + banks right (the right side of the view rises)`, worstR < 1e-6 && Math.abs(rA[0] - 160) < 1e-9 && rB[1] < rC[1], JSON.stringify({ worstR, rA, rB, rC }));
  m7.cam = { x: 500, y: 500, h: 200, angle: -Math.PI / 2, pitch: 90, fov: 70 }; m7.begin({ W: 320, H: 180 });
  const fO = m7.project(500, 500), fE = m7.project(600, 500), fN = m7.project(500, 400);
  m7.cam.angle = -Math.PI / 2 + Math.PI / 2; m7.begin({ W: 320, H: 180 }); const fE2 = m7.project(600, 500);
  check(`${ed}: views: mode7: pitch 90 looks straight down: the floor flat (the same scale every way, nothing nearer) and turned by the heading`, Math.abs(Math.hypot(fE[0] - fO[0], fE[1] - fO[1]) - Math.hypot(fN[0] - fO[0], fN[1] - fO[1])) < 1e-6 && Math.abs(fE[2] - fN[2]) < 1e-9 && fN[1] < fO[1] && Math.abs(fE2[0] - fO[0]) < 1e-6 && fE2[1] < fO[1], JSON.stringify({ fO, fE, fN, fE2 }));
  const gm = new E.Mode7({ floor: () => [0, 0, 0], size: [4096, 4096], texel: 8, wrap: true, curve: 4000 }), flat = new E.Mode7({ floor: () => [0, 0, 0], size: [64, 64] });
  const gcam = { x: 2000, y: 2000, h: 120, angle: -Math.PI / 2, pitch: 15, fov: 70 }; gm.cam = gcam; gm.begin({ W: 320, H: 180 }); flat.cam = gcam; flat.begin({ W: 320, H: 180 });
  let worstG = 0; for (const [dx, dy] of [[0, -300], [120, -500], [-200, -900]]) { const p = gm.project(2000 + dx, 2000 + dy), q = p && gm.toFloor(p[0], p[1]); worstG = Math.max(worstG, q ? Math.hypot(q[0] - 2000 - dx, q[1] - 2000 - dy) : 1e9); }
  const bent = gm.project(2000, 1400), straight = flat.project(2000, 1400), limb = Math.acos(4000 / 4120) * 4000;
  check(`${ed}: views: mode7: curve: a globe's floor point projected and back; far floor bends down below the flat horizon; past its edge nothing shows; it repeats round (texel 8 bakes the floor an eighth the size)`,
    worstG < .01 && bent[1] > straight[1] && gm.project(2000, 2000 - limb - 40) === null && !!gm.project(2000, 2000 - limb + 40) && !!gm.project(2000 + 4096, 2000 - 300) && Math.abs(gm.project(2000 + 4096, 2000 - 300)[0] - gm.project(2000, 2000 - 300)[0]) < 1e-6 && gm._texture().width === 512, JSON.stringify({ worstG, bent, straight }));
  if (ed === 'full') {   // what was drawn under a point (a light gun's shot), and a wall that blocks it; a rolled view's too
    const shot = roll => { const pg = new E.Game({ headless: true, draw: true, res: [320, 180] }), pm = new E.Mode7({ floor: () => [40, 90, 40], size: [256, 256], sky: ['#000', '#fff'] }); let out = null;
      pg.start({ update() {}, draw(r) { pm.add(128, 100, 0, () => {}, { target: 'deer', w: 30, h: 20 }); pm.quad([[90, 160, 0], [110, 160, 0], [110, 160, 30], [90, 160, 30]], '#844'); pm.draw(r, { x: 128, y: 230, h: 20, angle: -Math.PI / 2, pitch: 6, fov: 70, roll }); } }); pg.advance(.05);
      const d = pm.project(128, 100, 10), w = pm.project(100, 160, 15); out = [d && pm.pick(d[0], d[1]), w && pm.pick(w[0], w[1]), pm.pick(2, 2)]; return out; };
    const s0 = shot(0), s1 = shot(30);
    check(`${ed}: views: mode7: pick finds a target's box under a point, a quad in front blocks (target null), the sky nothing; rolled the same`, [s0, s1].every(s => s[0] && s[0].target === 'deer' && s[1] && s[1].target === null && s[2] === null), JSON.stringify([s0, s1]));
    const agree = roll => {   // the pick of boxes in update (a replay's) against the pick of the frame drawn, point by point, the camera rolled
      const g2 = new E.Game({ headless: true, draw: true, res: [200, 200] }), m2 = new E.Mode7({ floor: () => [40, 90, 40], size: [256, 256], sky: ['#000', '#fff'] }), cam = { x: 128, y: 230, h: 20, angle: -Math.PI / 2, pitch: 6, fov: 70, roll }, box = [{ x: 128, y: 160, z: 0, w: 30, h: 20, target: 'deer' }], drawn = [];
      g2.start({ update() {}, draw(r) { m2.add(128, 160, 0, () => {}, { target: 'deer', w: 30, h: 20 }); m2.draw(r, cam); } }); g2.advance(.05);
      for (let y = 0; y < 200; y += 2) for (let x = 0; x < 200; x += 2) drawn.push(!!m2.pick(x, y));
      m2.begin({ W: 200, H: 200 }, cam); let bad = 0, hits = 0, i = 0;
      for (let y = 0; y < 200; y += 2) for (let x = 0; x < 200; x += 2) { const l = !!m2.pick(x, y, box); if (l !== drawn[i++]) bad++; if (l) hits++; }
      return [roll, bad, hits]; };
    const ag = [0, 30, 90, -40].map(agree);
    check(`${ed}: views: mode7: pick(sx, sy, boxes) in update agrees with the pick of the frame drawn, the camera rolled or not`, ag.every(([, bad, hits]) => bad <= 2 && hits > 20), JSON.stringify(ag));
    const tower = new E.Mesh([['box', [0, 0, 30], [24, 24, 60], '#c0a080']]), tg = new E.Game({ headless: true, draw: true, res: [320, 240] }), tm = new E.Mode7({ floor: () => [40, 90, 40], size: [4096, 4096], wrap: true, curve: 2200, sky: ['#000', '#fff'], fog: { color: '#a0c0e0', near: 100, far: 3000 } }), tfill = E.px.poly; let polys = 0, floorAlpha = null; const tdf = tm.drawFloor; tm.drawFloor = function (g, vp) { floorAlpha = g.globalAlpha; return tdf.call(this, g, vp); };   // (SKY's beacons over a globe's edge: the floor and the sky draw no polygons, so each is one of its faces)
    E.px.poly = (g, pts, c) => { polys++; return tfill(g, pts, c); };
    try { tg.start({ update() {}, draw(r) { polys = 0; tm.mesh(tower, 2000, 850, 0); tm.draw(r, { x: 2000, y: 2000, h: 250, angle: -Math.PI / 2, pitch: 17.9, fov: 64 }); } }); tg.advance(.02); } finally { E.px.poly = tfill; }
    tm.begin({ W: 320, H: 240 }, { x: 2000, y: 2000, h: 250, angle: -Math.PI / 2, pitch: 17.9, fov: 64 }); const foot = tm.project(2000, 850, 0), top = tm.project(2000, 850, 60);
    check(`${ed}: views: mode7: curve: a tall model whose foot is past a globe's edge still shows what stands above it, and the floor drawn after it whole (not at its fog)`, foot === null && !!top && polys > 0 && floorAlpha === 1, JSON.stringify({ foot, top: !!top, polys, floorAlpha }));
    const lr = [], lg = new E.Game({ headless: true, draw: true, res: [320, 180] }), lm = new E.Mode7({ floor: () => [200, 180, 120], size: [256, 256], far: 300, sky: ['#123456', '#abcdef'] }), lrect = E.px.rect;   // (a camera low over a floor whose far edge falls short of the horizon: BLASTER's dunes)
    E.px.rect = (g, x, y, w, h, c) => { if (c === '#abcdef') lr.push(w >= 320 && h >= 180); return lrect(g, x, y, w, h, c); };
    try { for (const roll of [0, 10]) { let n = lr.length; lg.start({ update() {}, draw(r) { lm.draw(r, { x: 128, y: 128, h: 40, angle: 0, pitch: 7, fov: 70, roll }); } }); lg.advance(.05); lr.push(lr.slice(n).some(Boolean) ? 'whole' : 'none'); } } finally { E.px.rect = lrect; }
    const lw = lr.filter(v => typeof v === 'string');
    check(`${ed}: views: mode7: under the floor, the sky's lowest color: the rows between a short far edge and the horizon have no stale or empty band, the camera rolled or not`, lw.length === 2 && lw.every(v => v === 'whole'), lw.join());
    const nq = [], ng = new E.Game({ headless: true, draw: true, res: [320, 180] }), nm = new E.Mode7({ floor: () => [40, 90, 40], size: [256, 256] }), nfill = E.px.poly;   // (a camera riding a track: the stretch under it)
    E.px.poly = (g, pts, c) => { nq.push(c); return nfill(g, pts, c); };
    try { ng.start({ update() {}, draw(r) { nq.length = 0; nm.quad([[118, 330, 0], [138, 330, 0], [138, 200, 0], [118, 200, 0]], '#abcdef'); nm.draw(r, { x: 128, y: 230, h: 20, angle: -Math.PI / 2, pitch: 6, fov: 70 }); } }); ng.advance(.05); } finally { E.px.poly = nfill; }
    check(`${ed}: views: mode7: a quad whose middle is behind the camera is still drawn, cut at the near plane`, nq.includes('#abcdef'), nq.join());
    const order = [], og = new E.Game({ headless: true, draw: true, res: [320, 180] }), om = new E.Mode7({ floor: () => [40, 90, 40], size: [256, 256] });   // (what a layer does: ZERO's pillars)
    og.start({ update() {}, draw(r) { order.length = 0; om.add(128, 160, 0, () => order.push('near')); om.add(128, 40, 0, () => order.push('far')); om.add(128, 100, 0, () => order.push('under'), null, true, -1); om.draw(r, { x: 128, y: 230, h: 20, angle: -Math.PI / 2, pitch: 6, fov: 70 }); } }); og.advance(.05);
    check(`${ed}: views: mode7: a lower layer is drawn first, wherever it stands (the pillars under a raised track); then far to near`, order.join() === 'under,far,near', order.join());
    const fl = [], fg = new E.Game({ headless: true, draw: true, res: [320, 180] }), fm = new E.Mode7({ floor: () => [40, 90, 40], size: [256, 256] }), fill = E.px.poly;   // (a model on a long flat quad: a track under it)
    E.px.poly = (g, pts, c) => { fl.push(c); return fill(g, pts, c); };
    try { fg.start({ update() {}, draw(r) { fl.length = 0; fm.quad([[118, 250, 0], [138, 250, 0], [138, 20, 0], [118, 20, 0]], '#123456'); fm.add(128, 60, 0, () => fl.push('car'), null, true); fm.draw(r, { x: 128, y: 230, h: 20, angle: -Math.PI / 2, pitch: 6, fov: 70 }); } }); fg.advance(.05); } finally { E.px.poly = fill; }
    check(`${ed}: views: mode7: a flat quad sorts by its far edge (what stands on it draws over it); one crossing the camera's near plane is cut there, not dropped`, fl.join() === '#123456,car', fl.join());
  }
  // the road
  const road = new E.Road({ segment: 200 }); road.add(30).add(60, { curve: 4, hill: 3000 }).add(30, { tunnel: true });
  road.place(1000, -1.5, { w: 400, draw() {} }); road.place(1000, 1.5, { w: 400, draw() {} }); road.place(2000, 0, { w: 4800, pass: true, draw() {} });   // (a gate over the road: ROAD's arches)
  const L = 200, jumps = []; for (let k = 1; k < road.segs.length; k++) jumps.push(Math.abs(road.yAt(k * L - 1e-6) - road.yAt(k * L)));
  check(`${ed}: views: road: its lap; distance wraps; a curve eases in to its strength and out; a hill climbs smoothly to its height`, road.length === 120 * L && road.seg(-1) === road.segs[119] && road.seg(road.length + 5) === road.segs[0] && road.curveAt(30 * L) === 0 && road.curveAt(60 * L) === 4 && road.curveAt(89 * L) < 1 && Math.abs(road.segs[89].y1 - 3000) < 1e-9 && Math.max(...jumps) < 1e-3, [road.curveAt(30 * L), road.curveAt(60 * L), road.curveAt(89 * L).toFixed(2), Math.max(...jumps).toFixed(5)].join());
  check(`${ed}: views: road: a body touches the scenery beside it, not across the road, nor a gate over it (pass); nothing is projected before a draw`, road.hits(1100, -1.4, .1).length === 1 && road.hits(1100, 0, .1).length === 0 && road.hits(2100, 0, .1).length === 0 && road.hits(2100, 1.1, .1).length === 0 && road.hits(3000, -1.4, .1).length === 0 && road.project(1000, 0) === null && road.ahead(1000) === 1000 * road.depth && road.segs[95].tunnel);
  if (ed === 'full') {   // a lap's racer: its distance keeps growing past road.length while the camera's wraps (ROAD's circuit; the road draws in the full edition's overlay)
    const wr = new E.Road({ segment: 200 }); wr.add(60).add(40, { curve: 3 }); const N = wr.length, wg = new E.Game({ headless: true, draw: true, res: [320, 180] });
    wg.start({ update() {}, draw(r) { wr.draw(r, { z: N + 600, x: 0 }); } }); wg.advance(.05);
    const a = wr.project(N + 3000, .3), b = wr.project(3000, .3), c = wr.project(2 * N + 3000, .3);
    // a short loop drawn whole (its draw distance past half the lap): a car in its far half keeps its faces; a corner of a
    // car just ahead that pokes behind the camera loses its own (Codex's case on #225)
    const sr = new E.Road({ segment: 200 }); sr.add(100); const sg = new E.Game({ headless: true, draw: true, res: [320, 180] }), got = {};
    const probe = (k, z, dx) => sr.mesh({ bounds: 10, draw(g, near) { got[k] = near(z + dx, 0, 0); } }, z, 0);
    sg.start({ update() {}, draw(r) { sr.draw(r, { z: 0, x: 0, cars: [probe('far', 15000, 0), probe('near', 600, -500), probe('lap', 19900, 101)] }); } }); sg.advance(.05);
    const one = sr.project(19900, 0, 0);   // (a car about to come round to the camera's place: a corner past the lap's end stays a lap's length away, Codex's case on #228)
    check(`${ed}: views: road: road.mesh on a short loop drawn whole: a car past half the lap ahead is drawn, a corner behind the camera is left out, a corner across the lap's end keeps its car's distance`, !!got.far && got.near === null && !!got.lap && !!one && got.lap[2] <= one[2] && Math.abs(got.lap[1]) < 1e4, JSON.stringify({ got, one }));
    check(`${ed}: views: road: a distance a lap or more on projects where that place on the road is, the camera wrapped`, !!a && !!b && !!c && Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-9 && Math.abs(c[1] - b[1]) < 1e-6, JSON.stringify({ a, b, c }));
  }
  // forks (the ROAD kit): a split eases one road into two, a branch bends away; a model on the road
  const fk = new E.Road({ segment: 200 }); fk.add(20).add(40, { split: 2 }).add(30, { branch: 4 });
  const c0 = fk.centers(10 * 200), c1 = fk.centers(21 * 200), c2 = fk.centers(59 * 200), b0 = fk.centers(60 * 200), b1 = fk.centers(89 * 200);
  check(`${ed}: views: road: a split eases one road into two (a gap of 2 half roads at its end); a branch starts beside and bends away`, c0.length === 1 && c1.length === 2 && Math.abs(c1[1]) < .1 && Math.abs(c2[1] - 2) < 1e-9 && Math.abs(c2[0] + 2) < 1e-9 && b0[0] === 0 && b0[1] > 4 && b1[1] > b0[1] + 10, JSON.stringify({ c0, c1, c2, b0, b1 }));
  const fk2 = new E.Road({ segment: 200 }).add(10).add(20, { split: 3 }).add(20, { split: 3 }), g1 = fk2.centers(29 * 200 + 10), g2 = fk2.centers(30 * 200 + 10), g3 = fk2.centers(49 * 200 + 10);   // (the ROAD kit's fork: more of the same past its end)
  check(`${ed}: views: road: a split after a split goes on from its gap (it doesn't ease the two roads back into one)`, [g1, g2, g3].every(c => Math.abs(c[1] - 2.5) < 1e-9 && Math.abs(c[0] + 2.5) < 1e-9), JSON.stringify([g1, g2, g3]));
  const car = fk.mesh({ bounds: 10, draw() { return 1; } }, 3000, .5, { scale: 2 });
  check(`${ed}: views: road: road.mesh gives a car for draw (its place, its width from the model's size)`, car.z === 3000 && car.x === .5 && car.w === 40 && typeof car.draw === 'function', JSON.stringify(car));
  if (E.Rewind) {   // the rewind module: kept a snapshot at a time, walked back to the oldest, play going on from there
    const rw = new E.Rewind({ seconds: 1, every: .25 }); let v = 0; for (let i = 0; i < 12; i++) { v++; rw.keep(1 / 8, () => ({ v })); }
    const kept = rw.ring.map(q => q.v).join(), a = rw.back(.5).v, b = rw.back(10).v; for (let i = 0; i < 4; i++) { v = b + i + 1; rw.keep(.25, () => ({ v })); }
    check(`${ed}: rewind: a snapshot each quarter second (the last second kept); back walks to the oldest and no further; play goes on from it`, kept === '6,8,10,12' && a === 8 && b === 6 && rw.ring.map(q => q.v).join() === '7,8,9,10' && Math.abs(rw.seconds - 1) < 1e-9, JSON.stringify({ kept, a, b, after: rw.ring.map(q => q.v) }));
  } else check(`${ed}: rewind: E.Rewind is there`, false, 'missing');
  if (ed === 'full') {   // square: true: one focal length, so a unit across is a unit up on screens of any shape (HANDOFF-MATRIX 3.7)
    const ratio = (o, res) => { const rg = new E.Game({ headless: true, draw: true, res }), rd = new E.Road(Object.assign({ segment: 200 }, o)); rd.add(40); let q = null;
      rg.start({ update() {}, draw(r) { rd.draw(r, { z: 0, x: 0, h: 1000 }); } }); rg.advance(.05);   // (the road draws in an overlay: projected once the frame is done)
      const a = rd.project(2000, 0, 0), b = rd.project(2000, .5, 0), c = rd.project(2000, 0, 1000); q = a && b && c ? (b[0] - a[0]) / (a[1] - c[1]) : null; return q; };
    const sq = [ratio({ square: true }, [427, 240]), ratio({ square: true }, [240, 427])], old = ratio({}, [427, 240]);
    check(`${ed}: views: road: square: true draws a unit across as a unit up, wide or upright (the default: the screen's shape)`, sq.every(q => q && Math.abs(q - 1) < .02) && Math.abs(old - 427 / 240) < .05, JSON.stringify({ sq, old }));
    const foot = res => { const fg = new E.Game({ headless: true, draw: true, res }), rd = new E.Road({ segment: 200, square: true }); rd.add(40); let a = 0;
      fg.start({ update() {}, draw(r) { a = rd.ahead(1000, r); rd.draw(r, { z: 3000 - a, x: 0, h: 1000 }); } }); fg.advance(.05); const p = rd.project(3000, 0, 0); return p && p[1] / res[1]; };
    const feet = [foot([427, 240]), foot([240, 427])];
    check(`${ed}: views: road: square, the camera road.ahead(h, r) behind a point draws it at the screen's foot, wide or upright`, feet.every(f => f && Math.abs(f - 1) < .01), JSON.stringify(feet));
  }
}

// E.Dialog's markup (M7a): what types, how long it takes, the values it reads; and which maps bake their floor in chunks
function dialogs(E, ed) {
  const game = new E.Game({ headless: true }), talk = new E.Dialog(game, { voice: null, vars: { name: 'ROWAN', town: 'Brightwater' } });
  const time = () => { let t = 0; while (talk.typing && t < 30) { talk.update(1 / 120); t += 1 / 120; } return t; };
  talk.say('Plain words, {as} they were.'); const plain = talk.pages[0][0], tp = time();
  check(`${ed}: dialogs: text without markup types as before (braces that aren't markup stay)`, plain === 'Plain words, {as} they were.' && Math.abs(tp - talk.pageLen / 50) < .02, plain + ' ' + tp.toFixed(3));
  talk.say('Take the {c=#ffd36a}gold{/c}, {$name}.'); const p1 = talk.pages[0][0], t1 = time();
  check(`${ed}: dialogs: markup and values come out of the letters typed; a color takes no time`, p1 === 'Take the gold, ROWAN.' && talk.pageLen === 21 && Math.abs(t1 - 21 / 50) < .02, p1 + ' ' + t1.toFixed(3));
  talk.say('{s=10}Slowly{/s} now.{w=.5} Then on.'); const t2 = time();
  check(`${ed}: dialogs: a run's speed and a pause take their time`, Math.abs(t2 - (6 / 10 + 13 / 50 + .5)) < .03, t2.toFixed(3));
  talk.say('Welcome to {$town}, {$name}.', { vars: { name: 'LYRA' } });
  check(`${ed}: dialogs: say's vars over the box's`, talk.pages[0][0] === 'Welcome to Brightwater, LYRA.', talk.pages[0][0]);
  game.start({ update(dt) { talk.update(dt); }, draw() {} });
  talk.say('{shake}Run!{/shake}{w=2} {wave}Now{/wave}.'); game.advance(.05); game.input.tap('confirm'); game.advance(1 / 120);
  check(`${ed}: dialogs: confirm finishes the page past its pauses; shake and wave take no letters`, !talk.typing && talk.pages[0][0] === 'Run! Now.', talk.pages[0][0] + ' ' + talk.shown);
  talk.say('A {c=#f00}long red sentence that wraps{/c} onto a second line of the box and a third one, then on to a page more of it here.');
  const all = talk.pages.map(p => p.join(' ')).join(' ');
  check(`${ed}: dialogs: marked text wraps by its letters alone`, !/[{}]/.test(all) && all.includes('long red sentence that wraps onto'), all);
  check(`${ed}: dialogs: a map of more than 128 x 128 cells bakes its floor in chunks, a smaller one whole, either on request`, ed !== 'full' || (new E.TileMap({ w: 129, h: 128 }).chunks && !new E.TileMap({ w: 128, h: 128 }).chunks && new E.TileMap({ w: 8, h: 8, chunks: true }).chunks && typeof new E.TileMap({ w: 8, h: 8 }).floorBytes === 'function'));
}

// the story module (M7b): a conversation as data, walked by confirm presses in a headless game
function stories(E, ed) {
  if (!E.Story) return check(`${ed}: stories: E.Story is there`, false, 'missing');
  const game = new E.Game({ headless: true }), seen = [];
  const story = new E.Story(game, { vars: { gold: 40 }, people: { elder: { name: 'ELDER', at: { x: 10, y: 10, z: 0 } } }, on: { gift: (st, step) => seen.push('gift'), shop: () => seen.push('shop') }, nodes: {
    start: [{ if: 'met', goto: 'again' }, { set: 'met', add: { gold: 10 } }, { who: 'elder', emote: '!', say: 'Gold: {$gold}.', choices: [{ text: 'Rich', if: 'gold >= 100', goto: 'rich' }, { text: 'Help', quest: ['q', 'A task', 'Do it'], event: 'shop', wait: true, goto: 'after' }, { text: 'Bye', goto: 'bye' }] }],
    after: [{ say: 'Thanks.', event: 'gift' }, { if: ['quest:q', '!done:q', s => s.get('gold') === 50], done: 'q' }, { end: true }, { set: 'never' }],
    again: [{ say: 'Again?' }], rich: [{ say: 'Rich!' }], bye: [{ say: 'Bye.' }] } });
  game.start({ update(dt) { story.update(dt); }, draw() {} });
  const press = (n, a = 'confirm') => { for (let i = 0; i < n; i++) { game.input.tap(a); game.advance(.3); } };
  story.run('start'); press(1);
  check(`${ed}: stories: set and add run before the line; a choice whose condition fails is left out; the balloon floats`, story.get('met') === true && story.talk.pages[0][0] === 'Gold: 50.' && story.talk.choices.join() === 'Help,Bye' && story._balloons.length === 1, JSON.stringify([story.talk.pages, story.talk.choices]));
  press(1);   // the first choice (Help): its quest, then its event holds the story
  check(`${ed}: stories: a picked choice takes its quest and calls its event, which holds the story till resume()`, story.running && seen.join() === 'shop' && story.quests[0].id === 'q' && !story.talk.open, JSON.stringify([story.running, seen, story.quests]));
  story.resume(); press(3);
  check(`${ed}: stories: resume() goes on to the choice's goto; a line's event runs after it; a list of conditions; end stops the node`, !story.running && seen.join() === 'shop,gift' && story.quests[0].done && story.get('never') === undefined && story.test('done:q'), JSON.stringify([story.running, seen, story.quests]));
  story.run('start'); press(2);
  check(`${ed}: stories: a flag set the first time sends the next talk elsewhere`, story.talk.pages[0][0] === 'Again?' || !story.running, story.talk.pages[0][0]);
  story.set('met', false); story.run('start'); press(1); press(1, 'down'); press(1);
  check(`${ed}: stories: the keys move the choice (down: Bye)`, story.node === 'bye' || seen.length === 2 && !story.quests[1], story.node);
  press(2);
  const saved = story.state(), other = new E.Story(game, { nodes: {} }); other.restore(JSON.parse(JSON.stringify(saved)));
  check(`${ed}: stories: state() and restore() keep the vars and the quests`, other.get('gold') === 60 && other.get('met') === true && other.test('done:q') && other.talk.vars === other.vars, JSON.stringify(other.state()));
  check(`${ed}: stories: conditions: comparisons, not, quests, words`, story.test('gold > 59') && story.test('gold != 3') && !story.test('gold < 10') && story.test('!never') && story.test('quest:q') && !story.test('quest:x') && (story.set('town', 'Brightwater'), story.test('town == Brightwater')));
  const n0 = story.running; story.run('nowhere');
  check(`${ed}: stories: a node that isn't there is refused (a warning), nothing runs`, !story.running && !n0);
}

// the rpg module (M7b): items, bags, members, parties, shops, damage, encounters
function rpgs(E, ed) {
  if (!E.RPG) return check(`${ed}: rpgs: E.RPG is there`, false, 'missing');
  const R = new E.RPG({ items: { potion: { name: 'Potion', kind: 'use', heal: 30, price: 10 }, ether: { name: 'Ether', kind: 'use', mp: 10, price: 30 }, anti: { name: 'Antidote', kind: 'use', cure: ['poison'] }, down: { name: 'Down', kind: 'use', revive: .5 },
    sword: { name: 'Sword', kind: 'weapon', stats: { atk: 5 }, price: 50 }, axe: { name: 'Axe', kind: 'weapon', stats: { atk: 8, spd: -1 }, price: 90 }, key: { name: 'Key', kind: 'key', price: 99 }, box: { name: 'Box', kind: 'use', size: [2, 2], stack: 1 }, gem: { name: 'Gem', kind: 'use', stack: 1 } },
    monsters: { rat: { name: 'Rat', hp: 8, atk: 4, def: 0, exp: 30, gold: 5, drops: [[1, 'potion'], [0, 'ether']] } } });
  const inv = R.inventory({ slots: 2 });
  check(`${ed}: rpgs: stacks of 99, then a new stack; a full bag adds nothing (false)`, inv.add('potion', 150) && inv.list().map(e => e.n).join() === '99,51' && !inv.add('ether') && inv.count('ether') === 0 && inv.add('potion', 48) && inv.count('potion') === 198, JSON.stringify(inv.list().map(e => [e.id, e.n])));
  check(`${ed}: rpgs: remove takes from the last stacks; more than there is is refused`, inv.remove('potion', 100) && inv.count('potion') === 98 && inv.list().length === 1 && !inv.remove('potion', 99) && inv.count('potion') === 98);
  const grid = R.inventory({ grid: [3, 2] });
  check(`${ed}: rpgs: a grid places by size, refuses overlaps, finds what covers a cell`, grid.add('box') && grid.fits('gem', 2, 0) && !grid.fits('gem', 1, 1) && grid.place('gem', 2, 1) && grid.at(1, 1).id === 'box' && !grid.add('box') && grid.add('gem') && grid.at(2, 0).id === 'gem' && !grid.add('gem'), JSON.stringify(grid.list().map(e => [e.id, e.x, e.y])));
  const hero = R.member({ name: 'Ann', stats: { hp: 40, mp: 10, atk: 10, def: 4, spd: 8 }, growth: { hp: 10, atk: 2 } }), party = R.party([hero, R.member({ name: 'Bo', stats: { hp: 30 } })], { gold: 200 });
  const ups = hero.gain(R.curve(4));
  check(`${ed}: rpgs: experience past several levels gives each level and its gains; hp grows with them`, hero.level === 4 && ups.length === 3 && ups[0].up.hp === 10 && hero.max('hp') === 70 && hero.hp === 70 && hero.next === R.curve(5) - R.curve(4), JSON.stringify(ups));
  const shop = R.shop(['sword', 'axe']); shop.buy(party, 'sword'); shop.buy(party, 'axe', 1);
  check(`${ed}: rpgs: a shop sells while the gold lasts; gear compared, worn (the old piece back in the bag) and taken off`, party.gold === 60 && !shop.buy(party, 'axe') && hero.compare('sword').atk === 5 && hero.equip('sword', party.inv) && hero.stat('atk') === 21 && JSON.stringify(hero.compare('axe')) === '{"atk":3,"spd":-1}' && hero.equip('axe', party.inv) && party.inv.has('sword') && hero.unequip('weapon', party.inv) && party.inv.has('axe') && hero.stat('atk') === 16, JSON.stringify([party.gold, hero.equipped, party.inv.list().map(e => e.id)]));
  hero.afflict('poison'); hero.afflict('haste', 2); const t1 = hero.tick(), t2 = hero.tick();
  check(`${ed}: rpgs: poison hurts each tick till cured; haste lifts spd and runs out`, t1.some(([k, d]) => k === 'poison' && d === -Math.round(70 / 16)) && hero.has('poison') && !hero.has('haste') && t2.some(([k, d]) => k === 'haste' && d === 'ends'), JSON.stringify([t1, t2]));
  hero.afflict('sleep'); const asleep = !hero.acts(); party.inv.add('anti'); party.inv.add('potion', 2); party.inv.add('down');
  check(`${ed}: rpgs: sleep keeps a member from acting; items heal, cure and revive (used up), and do nothing (kept) when there's nothing to do`, asleep && party.use('anti', hero) && !hero.has('poison') && party.use('potion', hero) && hero.hp === Math.min(70, 70 - 2 * Math.round(70 / 16) + 30) && !party.use('down', hero) && party.inv.has('down') && (party.members[1].hp = 0, party.use('down', party.members[1])) && party.members[1].hp === 15, JSON.stringify([hero.hp, party.members[1].hp]));
  party.members[1].hp = 0; const lv = party.members[1].level, won = party.reward(['rat', 'rat']);
  check(`${ed}: rpgs: a reward: the troop's exp to the living alone, its gold, the drops that came (chance 1, not 0)`, won.exp === 60 && won.gold === 10 && won.items.join() === 'potion,potion' && party.members[1].level === lv && hero.exp >= R.curve(4) + 60, JSON.stringify(won));
  party.rest(); check(`${ed}: rpgs: rest brings every member back, effects gone`, party.members.every(m => m.hp === m.max('hp') && m.mp === m.max('mp') && !Object.keys(m.effects).length));
  const g0 = party.gold; check(`${ed}: rpgs: a key item doesn't sell; others sell for half`, party.inv.add('key') && !shop.sell(party, 'key') && shop.worth('axe') === 45 && shop.sell(party, 'axe') && party.gold === g0 + 45);
  let lo = 1e9, hi = 0, crit = 0; for (let i = 0; i < 400; i++) { const d = R.damage({ atk: 20 }, { def: 10 }, { crit: .2 }); if (d.crit) crit++; else { lo = Math.min(lo, d.hp); hi = Math.max(hi, d.hp); } }
  const g = R.damage({ atk: 20 }, { def: 10 }, { crit: 0, guard: true }).hp, m = R.damage({ mag: 30, atk: 1 }, { mag: 10, def: 99 }, { kind: 'mag' }).hp;
  check(`${ed}: rpgs: damage: attack less half the defense, a tenth either way; crits; guard halves; magic against magic`, lo >= 13 && hi <= 17 && crit > 40 && crit < 130 && g >= 6 && g <= 9 && m >= 22 && m <= 28, JSON.stringify({ lo, hi, crit, g, m }));
  const enc = R.encounters({ field: { every: [10, 20], troops: [[1, ['rat']], [1, ['rat', 'rat']]] }, town: null }); let n = 0, kinds = new Set();
  for (let i = 0; i < 2000 * 16; i++) { const t = enc.walk('field', 1); if (t) { n++; kinds.add(t.length); } }
  check(`${ed}: rpgs: encounters: one every 10 to 20 cells walked, from the zone's troops; none where there is no zone`, n >= 99 && n <= 201 && kinds.size === 2 && enc.walk('town', 1e6) === null && enc.walk('nowhere', 1e6) === null, n + ' in 2000 cells');
  const back = R.restore(JSON.parse(JSON.stringify(party.state())));
  check(`${ed}: rpgs: a party saved and restored: members, levels, gear, the bag, the gold`, back.members[0].level === hero.level && back.members[0].stat('atk') === hero.stat('atk') && back.inv.count('potion') === party.inv.count('potion') && back.gold === party.gold && back.members[1].name === 'Bo', JSON.stringify(back.state()).slice(0, 200));
}

// the drive module (M6b): a car's speed, grip and slide, a kart's drift and its boost, the ground that slows it, walls and
// cars it bounces off; a race's laps through its checkpoints (a shortcut counts nothing), the wrong way, the places, and
// drivers that finish three laps round an oval without sticking
function drive(E, ed) {
  if (!E.Car || !E.Race) return check(`${ed}: drive: E.Car and E.Race are there`, false, 'missing');
  const run = (car, map, secs, it) => { for (let i = 0; i < secs * 120; i++) car.update(1 / 120, map, typeof it === 'function' ? it(i) : it); return car; };
  const open = new E.TileMap({ w: 120, h: 120 }), top = 200;
  const a = run(new E.Car({ x: 100, y: 1000, angle: 0, top }), open, 4, { gas: 1 });
  check(`${ed}: drive: a car reaches its top speed along its heading, no slide`, Math.abs(a.speed - top) < 2 && Math.abs(a.y - 1000) < .01 && Math.abs(a.slide) < .01, [a.speed.toFixed(1), a.y.toFixed(2)].join());
  let worst = 0; run(a, open, 2, i => (worst = Math.max(worst, Math.abs(a.slide) / Math.max(1, a.speed)), { gas: 1, steer: 1 }));
  const turned = a.angle;
  check(`${ed}: drive: steering at speed it turns, grip keeping its slide small`, turned > 2 && worst < .25, [turned.toFixed(2), worst.toFixed(3)].join());
  const k = run(new E.Car({ x: 100, y: 1000, angle: 0, top, kart: true }), open, 3, { gas: 1 }); let drifted = 0, slide = 0;
  run(k, open, 1.2, i => { if (k.drifting) drifted++; slide = Math.max(slide, Math.abs(k.slide)); return { gas: 1, steer: 1, drift: true }; });
  const charge = k.charge, held = k.drifting, kv = k.speed; run(k, open, 1 / 60, { gas: 1, steer: 1 });
  check(`${ed}: drive: a kart hops into a drift, slides wide keeping its speed, and letting go of a charged drift boosts it`, drifted > 100 && held === 1 && slide > 25 && kv > top * .5 && charge >= 1 && k.boostT > 0 && !k.drifting, [drifted, slide.toFixed(1), kv.toFixed(1), charge.toFixed(2), k.boostT.toFixed(2)].join());
  const grass = new E.TileMap({ w: 120, h: 120, floor: new Array(120 * 120).fill('grass') }), g = run(new E.Car({ x: 100, y: 1000, angle: 0, top }), grass, 4, { gas: 1 });
  check(`${ed}: drive: grass holds it to half its top speed (off-road)`, g.offroad && g.surface === 'grass' && Math.abs(g.speed - top * .5) < 2, [g.surface, g.speed.toFixed(1)].join());
  const walled = new E.TileMap({ rows: ['##########', '#........#', '#........#', '##########'], legend: { '#': 1 }, types: { 1: { h: 30 } } }), w = run(new E.Car({ x: 40, y: 32, angle: 0, top }), walled, 3, { gas: 1 });
  check(`${ed}: drive: a wall stops it (bumped, kept out)`, w.x < 9 * 16 - w.r + .5 && Math.abs(w.speed) < 40, [w.x.toFixed(1), w.speed.toFixed(1)].join());
  const c1 = new E.Car({ x: 100, y: 100 }), c2 = new E.Car({ x: 108, y: 100 }); c1.vx = 50; E.Car.collide([c1, c2]);
  check(`${ed}: drive: two cars that touch are bumped apart, the speed shared`, c2.x - c1.x >= c1.r + c2.r - .01 && c2.vx > 0 && c1.vx < 50 && c1.bumped && c2.bumped, [c1.x.toFixed(1), c2.x.toFixed(1), c1.vx.toFixed(1), c2.vx.toFixed(1)].join());
  if (!E.Path) return;   // (the races: the full engine, which has E.Path)
  const pts = []; for (let i = 0; i < 16; i++) { const t = i / 16 * Math.PI * 2; pts.push([480 + Math.cos(t) * 360, 480 + Math.sin(t) * 240]); }
  const path = new E.Path(pts, { closed: true, smooth: 'catmull' }), N = 60, T = 16, cells = [];
  for (let cy = 0; cy < N; cy++) for (let cx = 0; cx < N; cx++) { const x = (cx + .5) * T, y = (cy + .5) * T, p = path.at(path.nearest(x, y)); cells.push(Math.hypot(p.x - x, p.y - y) > 80 ? 1 : 0); }
  const oval = new E.TileMap({ w: N, h: N, cells, types: { 1: { h: 30 } } }), L = path.length;
  // a lap by hand: placed round the line in order counts; jumped across from a quarter to the end counts nothing
  const lapRace = new E.Race({ path, laps: 2, countdown: 0 }), hand = lapRace.add(new E.Car(lapRace.grid(1)[0]), { input: { move: () => [0, 0], down: () => false, pressed: () => false } });
  const put = d => { const p = path.at(d); Object.assign(hand.car, { x: p.x, y: p.y, angle: p.angle, vx: 0, vy: 0 }); lapRace.update(1 / 120, oval); };
  for (let d = 0; d <= L + 30; d += 20) put(d);
  const one = hand.lap; put(L + L * .25); put(L * 2 - 10); put(L * 2 + 5);
  check(`${ed}: drive: race: a lap round the line through every checkpoint counts; a shortcut across counts nothing`, one === 1 && hand.lap === 1 && hand.times.length === 1, [one, hand.lap].join());
  const back = lapRace.add(new E.Car({ x: path.at(L / 2).x, y: path.at(L / 2).y, angle: path.at(L / 2).angle + Math.PI }), { input: { move: () => [0, 0], down: a2 => a2 === 'gas', pressed: () => false } });
  for (let i = 0; i < 160; i++) lapRace.update(1 / 120, oval);
  check(`${ed}: drive: race: driving against the line says WRONG WAY`, back.wrong && !hand.wrong);
  // the countdown holds the grid at the line (its brake once backed every car up before GO)
  const wait = new E.Race({ path, laps: 1 }), hc = wait.add(new E.Car(wait.grid(1)[0]), { input: { move: () => [0, 0], down: () => false, pressed: () => false } }).car, hx = hc.x, hy = hc.y;
  for (let i = 0; i < 240; i++) wait.update(1 / 120, oval);
  check(`${ed}: drive: race: through the countdown every car waits at the line`, !wait.go && Math.hypot(hc.x - hx, hc.y - hy) < .01, Math.hypot(hc.x - hx, hc.y - hy).toFixed(2));
  // a track that passes over itself (ZERO's ribbon): with heights, a car's place is the nearest point in 3D, the upper
  // pass or the lower; without, the plan can't tell them apart
  const fig = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; fig.push([400 + 300 * Math.sin(a), 400 + 150 * Math.sin(2 * a), 100 + 80 * Math.cos(a)]); }
  const rib = new E.Path(fig, { closed: true, smooth: 'catmull' }), RL = rib.length, at3 = z => new E.Race({ path: rib, heights: true }).add(Object.assign(new E.Car({ x: 400, y: 400, angle: 0 }), { z }))._d;
  const up = at3(180), down = at3(20), near = (d, to) => Math.min(Math.abs(d - to), RL - Math.abs(d - to));
  check(`${ed}: drive: race: heights: where the track passes over itself, a car up on the upper pass is placed on it, a car below on the lower`, near(up, 0) < 30 && near(down, RL / 2) < 30, [up, down, RL].map(Math.round).join());
  // six drivers, three laps
  const race = new E.Race({ path, laps: 3 }), was = Math.random; Math.random = E.rng(3);
  try {
    race.grid(6).forEach((p, i) => race.add(new E.Car(Object.assign({ kart: true, top: 200 + i * 4, r: 8 }, p)), { name: 'K' + i }));
    let t = 0, stuck = 0; while (!race.over && t < 200) { race.update(1 / 120, oval); t += 1 / 120; for (const R of race.racers) stuck = Math.max(stuck, R._stuck); }
    const places = race.racers.map(R => R.place).sort().join();
    check(`${ed}: drive: race: six drivers finish three laps round an oval, none stuck, every place given once`, race.over && race.results.length === 6 && race.racers.every(R => R.lap === 3 && R.times.length === 3) && stuck < 1.2 && places === '1,2,3,4,5,6' && race.results[0].place === 1, [t.toFixed(1), stuck.toFixed(2), places].join(' | '));
  } finally { Math.random = was; }
}

// the Platformer's further moves (section 16c), each on a small map of its own, driven by intents step by step
function traversal(E, ed) {
  const T = 16, map = (rows, types = {}) => new E.PlatformMap({ rows, legend: { '#': 1, w: 2, r: 3, b: 4, i: 5, c: 6, s: 7, x: 8, '/': 9 }, types: Object.assign({ 1: {}, 2: { kind: 'water' }, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 5: { friction: .15 }, 6: { carry: 40 }, 7: { bounce: 520 }, 8: { crumble: .3, respawn: 1 }, 9: { kind: 'slope', dir: -1 } }, types) });
  const hero = (lv, cx, cz, o) => { const h = new E.Platformer(Object.assign({ x: (cx + .5) * T, z: cz * T, w: 10, h: 28 }, o)); for (let i = 0; i < 20; i++) h.update(1 / 120, lv, {}); return h; };
  const run = (lv, h, secs, fn) => { for (let i = 0; i < Math.round(secs * 120); i++) { h.update(1 / 120, lv, fn ? fn(i) : {}); if (lv.update) lv.update(1 / 120); } return h; };
  const floor = n => '#'.repeat(n);
  // defaults: none of it happens without its option
  { const lv = map(['#..........#', '#..........#', '#..........#', '#....#.....#', floor(12)]), h = hero(lv, 3, 1);
    run(lv, h, .5, () => ({ down: true, x: 1 }));
    check(`${ed}: traversal: without its options a hero neither crouches nor clings nor hangs`, !h.crouching && !h.clinging && !h.hanging && h.h === 28, [h.crouching, h.h].join()); }
  // crouch: half as tall, it crawls under a one-tile gap a standing hero can't enter
  { const rows = ['#..............#', '#..............#', '#..............#', '#.....######...#', '#..............#', floor(16)];
    const a = hero(map(rows), 2, 1, { crouch: true }), b = hero(map(rows), 2, 1);
    run(map(rows), a, 2.5, () => ({ down: true, x: 1 })); const la = map(rows); const a2 = hero(la, 2, 1, { crouch: true }); run(la, a2, 2.5, () => ({ down: true, x: 1 }));
    const lb = map(rows); const b2 = hero(lb, 2, 1); run(lb, b2, 2.5, () => ({ x: 1 }));
    check(`${ed}: traversal: crouch halves the box and crawls under a one-tile gap; standing it can't get in`, a2.crouching && a2.h === 14 && a2.x > 8 * T && b2.x < 6 * T, [a2.h, Math.round(a2.x), Math.round(b2.x)].join()); }
  // ledge: falling past a ledge it catches it, up climbs onto it
  { const lv = map(['#.........#', '#.........#', '#.........#', '#.....####.', '#.....####.', '#.....####.', floor(11)]), h = hero(lv, 1, 1, { ledge: true });
    h.x = 6 * T - 6; h.z = 4 * T - 18; h.vz = 0; h.onGround = false; let hung = false;
    run(lv, h, .8, () => { hung = hung || !!h.hanging; return { x: 1 }; });
    const hang = !!h.hanging; run(lv, h, .7, () => ({ up: true }));
    check(`${ed}: traversal: a ledge caught falling past it, then up climbs onto it`, hung && hang && !h.hanging && h.onGround && Math.abs(h.z - 4 * T) < .5 && h.x > 6 * T, [hung, hang, Math.round(h.z), Math.round(h.x)].join()); }
  // wallCling: pressed against a wall in the air it holds; jump leaps off it
  { const lv = map(['#........#', '#........#', '#........#', '#........#', '#........#', '#........#', floor(10)]), h = hero(lv, 7, 1, { wallCling: true });
    run(lv, h, .05, () => ({ x: 1, jump: true, jumpPressed: true })); run(lv, h, .3, () => ({ x: 1, jump: true }));
    const z0 = h.z, held = h.clinging; run(lv, h, .5, () => ({ x: 1 })); const z1 = h.z;
    run(lv, h, .1, i => ({ x: 1, jump: true, jumpPressed: i === 0 }));
    check(`${ed}: traversal: wallCling holds on a wall without sliding; jump leaps away`, held === 1 && Math.abs(z1 - z0) < .01 && !h.clinging && h.vx < 0, [held, Math.round(z0), Math.round(z1), Math.round(h.vx)].join()); }
  // water: it swims (slow sinking), a jump at the surface leaps out
  { const lv = map(['#........#', '#........#', '#........#', '#wwwwwwww#', '#wwwwwwww#', '#wwwwwwww#', floor(10)]), h = hero(lv, 4, 6);
    run(lv, h, 1); const swim = h.swimming, sinkV = h.vz; run(lv, h, 1.5, () => ({ up: true })); const atTop = h.z;
    let peak = 0; run(lv, h, .8, i => { peak = Math.max(peak, h.z); return { jump: true, jumpPressed: i === 0 }; });
    check(`${ed}: traversal: in water it swims (sinking slowly), rises, and a jump at the surface leaps out`, swim && sinkV > -40 && peak > 4 * T + 8, [swim, Math.round(sinkV), Math.round(atTop), Math.round(peak)].join()); }
  // the ground's grip: ice slides farther, a conveyor carries, a spring throws it up, a crumbling block falls away and returns
  { const slide = row => { const lv = map(['#..................#', '#..................#', row]), h = hero(lv, 2, 1); run(lv, h, .6, () => ({ x: 1 })); const x0 = h.x; run(lv, h, 1.5); return h.x - x0; };
    const ice = slide('#iiiiiiiiiiiiiiiiii#'), rock = slide(floor(20));
    const lc = map(['#........#', '#........#', '#cccccccc#']), hc = hero(lc, 2, 1), x0 = hc.x; run(lc, hc, 1);
    const ls = map(['#........#', '#........#', '#........#', '#........#', '#ssssssss#']), hs = hero(ls, 4, 3); let peak = 0, sprung = false; run(ls, hs, 1.2, () => { peak = Math.max(peak, hs.z); sprung = sprung || hs.sprung; return {}; });
    const lx = map(['#........#', '#........#', '#...x....#', '#........#', floor(10)]), hx = hero(lx, 4, 3); run(lx, hx, .5); const fell = lx.cell(4, 2) === 0 && hx.z < 2 * T; run(lx, hx, 1.2); const back = lx.cell(4, 2) === 8;
    check(`${ed}: traversal: ice slides farther, a conveyor carries, a spring throws it high, a crumbling block falls away and comes back`, ice > rock * 3 && Math.abs(hc.x - x0 - 40) < 6 && sprung && peak > T * 4 + 100 && fell && back, [Math.round(ice), Math.round(rock), Math.round(hc.x - x0), sprung, Math.round(peak), fell, back].join()); }
  // a rope: up grabs and climbs it; jump leaves it
  { const lv = map(['#....r....#', '#....r....#', '#....r....#', '#....r....#', '#....r....#', floor(11)]), h = hero(lv, 5, 1);
    run(lv, h, .8, () => ({ up: true })); const on = h.onRope, z = h.z; run(lv, h, .1, i => ({ x: 1, jump: true, jumpPressed: i === 0 }));
    check(`${ed}: traversal: up grabs a rope and climbs it hand over hand; jump leaves it sideways`, on && z > T * 2 && !h.onRope && h.vx > 0, [on, Math.round(z), Math.round(h.vx)].join()); }
  // bars: rising into them it hangs and travels under them; down lets go
  { const lv = map(['##########', '#bbbbbbbb#', '#........#', '#........#', '#........#', floor(10)]), h = hero(lv, 2, 1);
    run(lv, h, .5, i => ({ jump: true, jumpPressed: i === 0 })); const on = !!h.onBars, z0 = h.z, x0 = h.x; run(lv, h, .6, () => ({ x: 1, jump: true }));
    const moved = h.x - x0, z1 = h.z; run(lv, h, .3, () => ({ down: true }));
    check(`${ed}: traversal: a jump into bars hangs from them, travels along them at one height, down lets go`, on && moved > 15 && Math.abs(z1 - z0) < .01 && !h.onBars, [on, Math.round(moved), Math.round(z0), Math.round(z1)].join()); }
  // swingFrom: a pendulum that pumping grows; jump lets go at its speed
  { const lv = map(['#..................#', '#..................#', '#..................#', '#..................#', '#..................#', '#..................#', '#..................#', floor(20)]), h = hero(lv, 8, 1);
    h.z = 3 * T; h.onGround = false; h.swingFrom(10 * T, 7 * T); let lo = 1e9, hi = -1e9;
    run(lv, h, 3, i => { lo = Math.min(lo, h.x); hi = Math.max(hi, h.x); return { x: Math.cos(i / 120 * 3.6) > 0 ? 1 : -1 }; });
    const span = hi - lo; for (let i = 0; i < 240 && Math.abs(h.x - 10 * T) > 3; i++) run(lv, h, 1 / 120);   // let go passing under the point
    let fly = 0; run(lv, h, .1, i => { if (i === 2) fly = h.vx; return { jump: true, jumpPressed: i === 0 }; });
    check(`${ed}: traversal: swingFrom swings across under its point, pumping widens it, jump lets go with its speed`, lo < 10 * T && hi > 10 * T && span > 40 && !h.swinging && Math.abs(fly) > 20 && Math.abs(h.vx - fly) < 1, [Math.round(lo), Math.round(hi), Math.round(fly), Math.round(h.vx)].join()); }
  // momentum: downhill it gains past its run speed; down while still and jump charge a dash
  { const rows = ['#.....................#', '#.....................#', '#/....................#', '##/...................#', '###/..................#', '####/.................#', '#####/................#', floor(23)];
    const lv = map(rows), h = hero(lv, 1, 6, { momentum: true }); let top = 0; run(lv, h, 1.4, () => { top = Math.max(top, Math.abs(h.vx)); return { x: 1 }; });
    const lf = map(['#..................#', floor(20)]), f = hero(lf, 2, 1, { momentum: true }); let ftop = 0; run(lf, f, 1.4, () => { ftop = Math.max(ftop, Math.abs(f.vx)); return { x: 1 }; });
    const ld = map(['#..................#', floor(20)]), d = hero(ld, 2, 1, { momentum: true }); run(ld, d, .4, i => ({ down: true, jump: true, jumpPressed: i % 12 === 0 })); const charged = d.charge; run(ld, d, .05);
    check(`${ed}: traversal: with momentum a slope downhill takes it past its run speed; a charged dash goes faster still`, top > h.run * 1.15 && ftop <= f.run + .5 && charged > .5 && d.rolling && Math.abs(d.vx) > d.run * 1.4, [Math.round(top), Math.round(ftop), charged.toFixed(2), Math.round(d.vx)].join()); }
  // the rig's poses: prone, level, and hung at an angle
  { const r = new E.Humanoid({ size: 1, build: 'heroic' }), at = st => { for (let i = 0; i < 60; i++) r.update(1 / 60, Object.assign({ x: 0, y: 0, z: 0 }, st)); return { head: r.J.head.slice(), hip: r.J.hipC.slice(), hand: r.J.handR.slice(), foot: r.J.footR.slice() }; };
    const stand = at({}), crawl = at({ crawl: true, vx: 20, vy: 0 }), swim = at({ swim: true }), swing = at({ swing: .8 });
    check(`${ed}: traversal: the rig crawls prone, swims level and hangs at a swing's angle`, crawl.head[2] < stand.head[2] * .45 && Math.abs(swim.head[2] - swim.hip[2]) < 6 && swim.head[0] > 6 && swing.hand[2] > swing.head[2] && Math.abs(swing.foot[0] - swing.hand[0]) > 6, [crawl.head[2].toFixed(1), stand.head[2].toFixed(1), (swim.head[2] - swim.hip[2]).toFixed(1), swim.head[0].toFixed(1), (swing.foot[0] - swing.hand[0]).toFixed(1)].join()); }
}

// the grid's tactics helpers (M8): reach over heights (climb, drop) past allies (pass), shapes of effect, facing and where a
// blow lands, a side's threat map
function tactics(E, ed) {
  const H = { '2,0': 8, '3,0': 24, '2,1': 8 }, g = new E.Grid(6, 4, { height: (x, y) => H[x + ',' + y] || 0 });
  const climb = g.reach([0, 0], 4, { climb: 8, drop: 16 }), low = g.reach([0, 0], 4, { climb: 0, drop: 0 });
  check(`${ed}: E.Grid.reach over heights: a step of 8 climbed, 24 not; with no climb, every raised cell left out`, climb.has([2, 0]) && !climb.has([3, 0]) && climb.has([3, 1]) && !low.has([2, 0]) && !low.has([2, 1]) && low.has([1, 2]), climb.cells.length + ' ' + low.cells.length);
  const pass = g.reach([0, 3], 3, { pass: (x, y) => x === 1 && y === 3, climb: 8 }), wall = g.reach([0, 3], 3, { blocked: (x, y) => x === 1 && y === 3, climb: 8 });
  check(`${ed}: E.Grid.reach pass: an ally's cell crossed (the cells past it reached, its path through it) but not stopped on`, !pass.has([1, 3]) && pass.has([3, 3]) && pass.path([2, 3]).length === 3 && !wall.has([3, 3]));
  const q = new E.Grid(9, 9), shp = (k, n, d) => q.shape([4, 4], k, n, d).map(c => c.join()).sort().join(' ');
  check(`${ed}: E.Grid.shape: a cross, a diamond, a square, a ring, a line and a cone, kept on the grid`, q.shape([4, 4], 'cross', 2).length === 9 && q.shape([4, 4], 'diamond', 2).length === 13 && q.shape([4, 4], 'square', 1).length === 9 && q.shape([4, 4], 'ring', 2).length === 8 && shp('line', 3, [0, -1]) === '4,1 4,2 4,3' && shp('cone', 2, [1, 0]) === '5,4 6,3 6,4 6,5' && q.shape([0, 0], 'diamond', 1).length === 3, shp('cone', 2, [1, 0]));
  check(`${ed}: E.Grid.face and side: a unit turns to its target; a blow from behind, the side, a diagonal and the front`, q.face([0, 0], [3, 1]).join() === '1,0' && q.face([0, 0], [1, -3]).join() === '0,-1' && q.side([4, 4], [1, 0], [3, 4]) === 'back' && q.side([4, 4], [1, 0], [4, 6]) === 'side' && q.side([4, 4], [1, 0], [5, 5]) === 'side' && q.side([4, 4], [1, 0], [6, 4]) === 'front');
  const t = q.threat([{ cx: 0, cy: 0, move: 2, range: 1 }, { cx: 8, cy: 8, move: 1, range: [2, 3] }], { blocked: (x, y) => x === 1 && y === 0 });
  check(`${ed}: E.Grid.threat: each unit's move then its range (a bow's least range kept), blocked cells walked round, who threatens a cell`, t.count([0, 3]) === 1 && t.count([2, 1]) === 1 && t.count([4, 0]) === 0 && t.count([8, 8]) === 0 && t.count([6, 8]) === 1 && t.by([5, 8])[0].cx === 8, [t.count([0, 3]), t.count([2, 1]), t.count([4, 0]), t.count([8, 8]), t.count([6, 8])].join());
}

// M11a: the physics module (no tunnelling at twice a ball's top speed, the same world at any rate, its parts) and the
// terrain module (carving, the ground, walkers)
function physicsToys(E, ed) {
  // a box split by a wall down its middle; flippers swinging in the left half, bumpers; balls fired from the left half at
  // twice the table's top speed (1,600 px/s) in 48 directions: none ever leaves the left half
  const TOP = 1600; let escaped = 0, shots = 0;
  for (let k = 0; k < 48; k++) {
    const w = new E.Physics({ gravity: [0, 300] }); w.chain([[0, 0], [200, 0], [200, 200], [0, 200]], { closed: true }); w.segment([100, 0], [100, 200]);
    const L = w.flipper(20, 150, { side: 'left', len: 30 }), R = w.flipper(80, 150, { side: 'right', len: 30 }); w.bumper(50, 60, 8);
    const a = k / 48 * Math.PI * 2, b = w.circle(50, 110, 4, { bullet: true, bounce: .6, vx: Math.cos(a) * TOP * 2, vy: Math.sin(a) * TOP * 2 });
    for (let i = 0; i < 120; i++) { if (i % 10 === 0) { L.flip(i % 20 === 0); R.flip(i % 20 !== 0); } w.step(1 / 120); shots++; if (b.x < -1 || b.x > 101 || b.y < -1 || b.y > 201) { escaped++; break; } }
  }
  check(`${ed}: physics: a ball at twice its top speed (3,200 px/s) never passes through a wall, a thin segment or a swinging flipper (48 directions, a second each)`, !escaped, `${escaped} of 48 escaped`);
  { let through = 0; for (let k = 0; k < 24; k++) { const w = new E.Physics(), F = w.flipper(40, 100, { side: 'left', len: 40, rest: 0, up: 0 }), x = 44 + k % 6 * 6, a = (k / 24 - .5) * 1.2, b = w.circle(x - Math.sin(a) * 80, 20, 4, { bullet: true, vx: Math.sin(a) * TOP * 2, vy: Math.cos(a) * TOP * 2 }); for (let i = 0; i < 24; i++) w.step(1 / 120); if (b.y > 100) through++; }
    check(`${ed}: physics: a ball at twice its top speed thrown at a flipper's face from 24 angles bounces off it, never through`, !through, `${through} went through`); }
  // a table's world at 60, 90, 120 and 144 Hz: flippers on the game clock, bumpers, a kicker, three balls
  const table = hz => {
    const g = new E.Game({ headless: true }), w = new E.Physics({ gravity: [0, 500] });
    w.chain([[0, 0], [160, 0], [160, 240], [0, 240]], { closed: true, r: 1 }); w.arc(80, 60, 70, Math.PI, Math.PI * 2);
    const L = w.flipper(45, 210, { side: 'left' }), R = w.flipper(115, 210, { side: 'right' }); w.bumper(60, 90, 9); w.bumper(100, 90, 9); w.kicker(140, 150, { dir: [-.4, -1], power: 600 });
    const balls = [30, 80, 130].map(x => w.circle(x, 40, 5, { bullet: true, bounce: .4 }));
    g.start({ update(dt) { const t = g.time; L.flip(t % 1 < .25); R.flip((t + .5) % 1 < .25); w.step(dt); }, draw() {} });
    for (let t = 0; t < 3 - 1e-9; t += 1 / hz) g.advance(1 / hz);
    return w.hash() + ' ' + balls.map(b => Math.round(b.x) + ',' + Math.round(b.y)).join(' ');
  };
  const H = [60, 90, 120, 144].map(table);
  check(`${ed}: physics: the same table (flippers, bumpers, a kicker, three balls) gives the same world at 60, 90, 120 and 144 Hz`, new Set(H).size === 1, H.join(' / '));
  // bounces, friction, a stack, layers, sensors, a kicker, a bumper's kick, a kinematic paddle, ray and query
  { const w = new E.Physics({ gravity: [0, 600] }); w.segment([0, 300], [400, 300]); const b = w.circle(100, 100, 5, { bounce: 1, bullet: true }); let hit = false, top = 1e9; for (let i = 0; i < 400; i++) { w.step(1 / 120); if (b.vy < 0) hit = true; if (hit) top = Math.min(top, b.y); }
    const f = new E.Physics({ gravity: [0, 600] }); f.segment([0, 300], [900, 300]); const s1 = f.box(50, 290, 20, 20, { vx: 300, friction: .5 }), s0 = f.box(50, 250, 20, 20, { vx: 300, friction: 0 }); f.segment([0, 260], [900, 260], { layer: 2 }); s0.mask = 0xffff; for (let i = 0; i < 240; i++) f.step(1 / 120);
    check(`${ed}: physics: a bounce of 1 rebounds to its height; friction stops a sliding box, none lets one slide on`, top < 103 && s1.vx < 1 && s0.vx > 250, `rebound to ${top.toFixed(1)} of 100; boxes ${s1.vx.toFixed(1)}, ${s0.vx.toFixed(1)} px/s`); }
  { const w = new E.Physics({ gravity: [0, 500] }); w.segment([0, 300], [400, 300]); const bs = [0, 1, 2].map(i => w.box(200 + i * 2, 280 - i * 22, 30, 20)); for (let i = 0; i < 600; i++) w.step(1 / 120);
    check(`${ed}: physics: a stack of three boxes settles upright and sleeps`, bs.every(b => b.sleeping && Math.abs(b.angle) < .05) && Math.abs(bs[2].y - 250) < 2, bs.map(b => [b.y.toFixed(1), b.angle.toFixed(3), b.sleeping]).join(' ')); }
  { const w = new E.Physics({ gravity: [0, 400] }), ev = []; w.on = { enter: (s, b) => ev.push('in'), exit: (s, b) => ev.push('out') }; w.segment([0, 100], [200, 100], { layer: 2 }); w.segment([0, 300], [200, 300]); w.circle(100, 200, 20, { type: 'static', sensor: true });
    const a = w.circle(60, 50, 5, { mask: 1 }), b = w.circle(140, 50, 5); for (let i = 0; i < 240; i++) w.step(1 / 120);
    check(`${ed}: physics: layers (a ball whose mask leaves out layer 2 falls through its floor, another stands on it); a sensor reports in and out`, a.y > 290 && b.y < 100 && ev.length === 0, `${a.y.toFixed(0)}, ${b.y.toFixed(0)}; ${ev}`);
    const c = w.circle(100, 150, 5, { vx: 0 }); for (let i = 0; i < 240; i++) w.step(1 / 120);
    check(`${ed}: physics: a ball falling through a sensor sets off enter, then exit`, ev.join() === 'in,out', ev.join()); }
  { const w = new E.Physics({ gravity: [0, 400] }), caught = []; w.on = { catch: (k, b) => caught.push(b.id) }; const k = w.kicker(100, 150, { hold: .5, dir: [0, -1], power: 500 }); const b = w.circle(100, 100, 4); let held = 0, up = 0;
    for (let i = 0; i < 120; i++) { w.step(1 / 120); if (b.held) held++; if (b.vy < -400) up++; }
    const w2 = new E.Physics(), bm = w2.bumper(100, 100, 10, { kick: 300 }), ball = w2.circle(100, 40, 4, { vy: 200, bounce: .5 }); for (let i = 0; i < 60; i++) w2.step(1 / 120);
    check(`${ed}: physics: a kicker catches a ball, holds it half a second and fires it; a bumper sends a ball (at 200 px/s) off at its kick (300)`, caught.length === 1 && held >= 58 && held <= 62 && up > 0 && Math.abs(-ball.vy - 300) < 2, `held ${held} steps, fired ${up > 0}; bumper ${ball.vy.toFixed(0)} px/s`); }
  { const w = new E.Physics(), p = w.box(100, 200, 40, 8, { type: 'kinematic' }), b = w.circle(160, 200, 5, { friction: 0 }); p.moveTo(180, 200, 0, 200); for (let i = 0; i < 120; i++) w.step(1 / 120);
    const hit = w.ray([0, 200], [400, 200]), q = w.query(p.x, p.y);
    check(`${ed}: physics: a kinematic paddle reaches its goal and pushes a ball ahead of it; ray finds the nearest, query what is there`, Math.abs(p.x - 180) < .01 && b.x > 190 && hit && hit.body === p && q[0] === p, `paddle ${p.x.toFixed(2)}, ball ${b.x.toFixed(1)}, ray ${hit && hit.body.id}, query ${q.map(o => o.id)}`); }
  // the terrain: carving, adding, polygons, the ground, normals, hits, a ray, walkers, a physics ball on it
  const land = new E.Terrain({ w: 300, h: 120, materials: [{ color: '#8a5a34' }, { color: '#606070', hard: true }] });
  land.fill((x, y) => y < 50 ? (y < 10 ? 2 : 1) : 0);
  const before = land.cells.reduce((a, c) => a + (c ? 1 : 0), 0), took = land.carve(150, 50, 20), after = land.cells.reduce((a, c) => a + (c ? 1 : 0), 0);
  check(`${ed}: terrain: a carve takes the cells within its radius and no others`, before - after === took[1] && took[1] > 600 && took[1] < 640 && !land.solid(150, 40) && land.solid(150, 25) && land.solid(125, 45), `${before - after} cells (half a disc of 20: ~628)`);
  land.carve(150, 10, 15); land.add(40, 70, 6, 1); land.addPoly([[200, 50], [240, 50], [240, 80]], 1); land.carvePoly([[260, 0], [280, 0], [280, 50], [260, 50]]);
  check(`${ed}: terrain: hard ground stays when carved; add and addPoly fill, carvePoly empties`, land.solid(150, 5) && land.solid(40, 70) && land.solid(235, 70) && !land.solid(205, 70) && !land.solid(270, 30) && land.solid(270, 5), '');
  const n0 = land.normal(80, 50), slope = new E.Terrain({ w: 100, h: 100 }); slope.fill((x, y) => y < x ? 1 : 0); const n1 = slope.normal(50, 50, 6), g0 = land.ground(80, 90), h0 = land.hit(80, 52, 4), r0 = land.ray(80, 100, 80, 0);
  check(`${ed}: terrain: the ground below a point, the normal on flat ground and on a slope, a circle's hit, a ray's first solid`, g0 === 50 && Math.abs(n0[1] - 1) < .01 && Math.abs(n1[0] + .707) < .08 && Math.abs(n1[1] - .707) < .08 && h0 && h0[1] > .9 && h0[2] >= 1 && h0[2] <= 3 && r0 && Math.round(r0[1]) === 50, JSON.stringify({ g0, n0, n1, h0, r0 }));
  { const t = new E.Terrain({ w: 200, h: 100 }); t.fill((x, y) => y < 20 || (x > 60 && x < 70 && y < 24) || (x > 120 && x < 125 && y < 40) ? 1 : 0); t.carve(160, 20, 12);
    const wk = { x: 10, y: 20, vx: 40, vy: 0, ground: true }; let up = 0; for (let i = 0; i < 480; i++) { t.walk(wk, 1 / 120); up = Math.max(up, wk.y); } const stoppedAt = wk.x;
    const wf = { x: 150, y: 20, vx: 40, vy: 0, ground: true }; let fell = 0, at = 0; for (let i = 0; i < 120 && !fell; i++) { fell = t.walk(wf, 1 / 120); at = wf.y; }
    check(`${ed}: terrain: a walker steps up a 4-unit step and down again, stops at a 20-unit wall, falls into a crater and lands (its landing speed for damage)`, up === 24 && stoppedAt > 115 && stoppedAt < 121 && wk.ground && Math.abs(wk.y - 20) < .01 && fell > 50 && at < 15, `up to ${up}; stopped at ${stoppedAt.toFixed(1)}; landed at ${fell.toFixed(0)} px/s, at ${at}`); }
  { const w = new E.Physics({ gravity: [0, -400] }); w.add(land.collider()); const b = w.circle(60, 90, 3, { bounce: .4, bullet: true }); let bounced = false; for (let i = 0; i < 600; i++) { w.step(1 / 120); if (b.vy > 20) bounced = true; }
    check(`${ed}: terrain: a physics ball bounces on it (land.collider()) and comes to rest on the ground`, bounced && b.sleeping && Math.abs(b.y - 53) < 1.5, `y ${b.y.toFixed(2)}, bounced ${bounced}, asleep ${b.sleeping}`); }
  // touch zones (M11b, the full engine's touch): a finger in a zone holds its act until it lifts, two fingers two zones,
  // two in one zone hold it until both lift; no stick, no tap; with no zones a finger is a gesture again
  if (ed === 'full') { const g = new E.Game({ headless: true, view: 'overhead', input: Object.assign({}, E.Input.DEFAULT, { flipL: ['KeyZ'], flipR: ['KeyM'] }) }), I = g.input, W = g.screen.W, H = g.screen.H, seen = [];
    g.start({ update() { seen.push((I.down('flipL') ? 'L' : '-') + (I.down('flipR') ? 'R' : '-') + (I.clicked() ? 'c' : '')); }, draw() {} });
    const step = () => g.advance(1 / 120), f = (t, x, id) => { I.feed(t, x, H / 2, { touch: true, id }); step(); };
    I.zones = [{ x0: 0, y0: 0, x1: .5, y1: 1, act: 'flipL' }, { x0: .5, y0: 0, x1: 1, y1: 1, act: 'flipR' }];
    f('down', W * .25, 1); f('down', W * .75, 2); f('up', W * .25, 1); f('up', W * .75, 2); f('down', W * .1, 3); f('down', W * .3, 4); f('up', W * .1, 3); f('up', W * .3, 4);
    I.zones = null; f('down', W * .25, 5); f('up', W * .25, 5); step();
    check(`${ed}: input zones: a finger holds its zone's act until it lifts, two fingers two zones, two in one zone until both lift; none: a tap`, seen.join(' ') === 'L- LR -R -- L- L- L- -- -- --c --', seen.join(' '));
    g.dispose(); }
}

// M10: the click module: walk areas with holes (paths round them, the shortest), walking at any rate, the pointer's
// interfaces, rules, exits, saves; the story's backlog, auto and skip; a dialog's choice by a tap
function clicks(E, ed) {
  // paths round holes: random points, every path inside and crossing no edge, never longer than a fine grid's way
  const wb = new E.Walkbox([[0, 100], [320, 100], [340, 160], [300, 200], [0, 200]], [[[60, 110], [100, 110], [100, 170], [60, 170]], [[150, 130], [200, 120], [210, 190], [160, 180]], [[240, 104], [270, 104], [270, 150], [240, 150]]]);
  const G2 = 2, gw = 172, gh = 102, ok = new Uint8Array(gw * gh); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) ok[j * gw + i] = wb.inside(i * G2, 98 + j * G2) ? 1 : 0;
  const gridD = (a, b) => {   // Dijkstra on a 2-pixel grid, eight ways (a little longer than the true way, never shorter)
    const cell = p => Math.round(p[0] / G2) + Math.round((p[1] - 98) / G2) * gw, d = new Float64Array(gw * gh).fill(Infinity), s = cell(a), t = cell(b), open = [[0, s]]; d[s] = 0;
    while (open.length) { open.sort((x, y) => y[0] - x[0]); const [dc, c] = open.pop(); if (c === t) return dc; if (dc > d[c]) continue; const cx = c % gw, cy = (c / gw) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = cx + dx, y = cy + dy, n = y * gw + x; if (x < 0 || y < 0 || x >= gw || y >= gh || !ok[n] || (dx && dy && (!ok[cy * gw + x] || !ok[y * gw + cx]))) continue; const nd = dc + Math.hypot(dx, dy) * G2; if (nd < d[n]) { d[n] = nd; open.push([nd, n]); } } }
    return Infinity; };
  const rnd = E.rng(10), pts = []; while (pts.length < 60) { const p = [Math.round(rnd() * 330), Math.round(100 + rnd() * 100)]; if (wb.inside(...p) && ok[Math.round(p[0] / G2) + Math.round((p[1] - 98) / G2) * gw]) pts.push(p); }
  let outside = 0, longer = 0, worst = 0, turns = 0;
  for (let i = 0; i < 30; i++) {
    const a = pts[i * 2], b = pts[i * 2 + 1], P = wb.path(a, b), L = P.slice(1).reduce((s, q, k) => s + Math.hypot(q[0] - P[k][0], q[1] - P[k][1]), 0), gd = gridD(a, b);
    for (let k = 1; k < P.length; k++) for (let u = .05; u < 1; u += .1) if (!wb.inside(P[k - 1][0] + (P[k][0] - P[k - 1][0]) * u, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * u)) outside++;
    if (L > gd + 3) longer++; worst = Math.max(worst, L - gd); turns += P.length - 2;
  }
  check(`${ed}: E.Walkbox's paths go round its holes (30 random pairs): inside all the way, never longer than a fine grid's way`, !outside && !longer && turns > 10, `${outside} points outside, ${longer} longer than the grid's (worst ${worst.toFixed(1)} px), ${turns} turns`);
  check(`${ed}: E.Walkbox: nearest() puts a point outside on the edge; inside() is false in a hole`, !wb.inside(80, 140) && wb.inside(...wb.nearest(80, 140)) && wb.inside(...wb.nearest(150, 40)) && Math.abs(wb.nearest(150, 40)[1] - 100) <= 3);
  // a game of one room: a key, a box, a door to a second room; the hero walks the same at every refresh rate
  const make = (o = {}) => {
    const g = new E.Game({ headless: true, input: { ...E.Input.DEFAULT, look: ['Mouse2'] } });
    const story = new E.Story(g, { nodes: { hi: [{ say: 'Hello.' }, { say: 'And again.' }] } });
    const pc = new E.Click(g, Object.assign({ story, rooms: {
      yard: { w: 340, h: 200, walk: wb, depth: [100, .8, 200, 1.2], hotspots: [{ id: 'key', name: 'KEY', rect: [300, 140, 10, 10], at: [290, 150], if: '!gotKey', pickup: { give: 'key', set: 'gotKey', say: 'Got it.' } },
        { id: 'box', name: 'BOX', rect: [20, 120, 20, 20], at: [30, 145], look: 'A box.', open: { give: 'gem' } }, { id: 'door', name: 'DOOR', rect: [0, 100, 10, 60], at: [12, 130], exit: 'hall', enter: [50, 50] }] },
      hall: { w: 100, h: 100, walk: [[[0, 0], [100, 0], [100, 100], [0, 100]]] } },
      items: { key: { name: 'KEY' }, gem: { name: 'GEM' }, rope: { name: 'ROPE' }, hook: { name: 'HOOK' }, grapple: { name: 'GRAPPLE' } }, room: 'yard', at: [20, 150],
      rules: [{ item: 'rope', on: 'hook', take: ['rope', 'hook'], give: 'grapple' }, { verb: 'give', item: 'gem', on: 'key', say: 'Thanks!' }] }, o));
    g.start({ update(dt) { pc.update(dt); }, draw(r) { pc.draw(r); } });
    return { g, pc, story };
  };
  const at = []; for (const hz of [60, 90, 120, 144]) { const { g, pc } = make(); pc.walkTo(330, 150); for (let t = 0; t < 2.5 - 1e-9; t += 1 / hz) g.advance(1 / hz); at.push(pc.hero.x.toFixed(3) + ',' + pc.hero.y.toFixed(3)); g.dispose(); }
  check(`${ed}: E.Click: a walk round the holes is the same at 60, 90, 120 and 144 Hz`, new Set(at).size === 1, at.join(' / '));
  { const { g, pc } = make({ ui: 'two' }), I = g.input, click = (q, o) => { I.feed('down', ...q, o); g.advance(1 / 60); I.feed('up', ...q, o); g.advance(1 / 60); }, idle = () => { for (let i = 0; i < 1200 && pc.busy; i++) { if (pc.line) I.tap('confirm'); g.advance(1 / 60); } };
    click(pc.screen(150, 115)); idle(); const walked = Math.hypot(pc.hero.x - 150, pc.hero.y - 115) < 1;
    click(pc.where('key')); idle(); const took = pc.has('key') && !pc.where('key');
    I.feed('move', ...pc.where('box')); I.press('Mouse2'); g.advance(1 / 60); I.release('Mouse2'); for (let i = 0; i < 600 && pc.busy && !pc.line; i++) g.advance(1 / 60); const looked = pc.line && pc.line.lines[0] === 'A box.'; idle();   // (he walks to it, then looks)
    check(`${ed}: E.Click (two buttons): a click walks there; a click on a hotspot does its verb (the key picked up, then hidden by its if); a right click looks`, walked && took && looked, `walked ${walked}, took ${took}, looked ${looked}`);
    pc.give('rope'); pc.give('hook'); pc.act('use', 'rope', 'hook'); const combined = pc.has('grapple') && !pc.has('rope'); pc.give('gem'); pc.act('use', 'key', 'gem'); idle();
    check(`${ed}: E.Click rules: an item on an item either way round (hook on rope makes the grapple); an item used on a hotspot falls back to a give rule`, combined, `inventory ${pc.inv}`);
    pc.act('walk', 'door'); idle(); const s = pc.state(); pc.restore({ room: 'yard', x: 40, y: 150, inv: ['gem'] });
    check(`${ed}: E.Click: an exit takes the hero to its room after the fade; state() and restore() keep the room, the place and the inventory`, s.room === 'hall' && s.x === 50 && s.y === 50 && pc.room === 'yard' && pc.hero.x === 40 && pc.inv.join() === 'gem', JSON.stringify(s));
    g.dispose(); }
  { const { g, pc } = make({ ui: 'icons' }), I = g.input; I.feed('move', ...pc.screen(150, 115)); const seen = []; for (let i = 0; i < 4; i++) { I.press('Mouse2'); g.advance(1 / 60); I.release('Mouse2'); g.advance(1 / 60); seen.push(pc.verb); }
    check(`${ed}: E.Click (Sierra's icons): a right click turns the cursor: walk, look, hand, talk`, seen.join() === 'look,hand,talk,walk', seen.join()); g.dispose(); }
  // the story's backlog, auto and skip; a dialog's choice by a tap on it
  { const { g, story } = make(); story.auto = .5; story.run('hi'); for (let i = 0; i < 200 && story.running; i++) g.advance(1 / 60); const autoT = g.time;
    story.skip = true; story.run('hi'); for (let i = 0; i < 200 && story.running; i++) g.advance(1 / 60); const skipT = g.time - autoT;
    check(`${ed}: E.Story's log keeps what was said; auto turns the pages by itself; skip turns them at once`, story.log.length === 4 && story.log[3].text === 'And again.' && autoT > 1 && autoT < 3 && skipT < .5, `log ${story.log.length}, auto ${autoT.toFixed(2)} s, skip ${skipT.toFixed(2)} s`);
    const D = new E.Dialog(g); let picked = -1; D.say('Which?', { choices: ['ONE', 'TWO', 'THREE'], onChoice: i => { picked = i; } }); g.start({ update(dt) { D.update(dt); }, draw() {} });
    for (let i = 0; i < 60 && D.typing; i++) g.advance(1 / 60); const q = D.choiceAt(2); g.input.feed('down', ...q, { touch: true }); g.advance(1 / 60); g.input.feed('up', ...q, { touch: true }); g.advance(1 / 60);
    check(`${ed}: E.Dialog: a tap on a choice picks it (choiceAt gives where)`, picked === 2 && !D.open, `picked ${picked} at ${q}`); g.dispose(); }
}

// M9a: the pointer's gestures, the free camera, the strategy module (selection and orders by scripted pointer input in
// every ground view, its economy, an AI), the day clock and needs
function strategies(E, ed) {
  // gestures, fed as a browser would give them
  { const g = new E.Game({ headless: true, view: 'topdown' }), I = g.input, seen = []; g.start({ update() { for (const [k, v] of [['box', I.box()], ['long', I.longPress()], ['tap2', I.doubleTap()], ['pan', I.pan()]]) if (v) seen.push(k + (k === 'box' ? (v.done ? '!' : '') : '')); }, draw() {} });
    const step = () => g.advance(1 / 120);
    I.feed('down', 10, 10); step(); I.feed('move', 40, 30); step(); I.feed('up', 40, 30); step();
    I.feed('down', 60, 60); I.feed('up', 60, 60); g.advance(.1); I.feed('down', 61, 60); I.feed('up', 61, 60); step();
    I.feed('down', 90, 90, { touch: true }); g.advance(.5); I.feed('move', 110, 100, { touch: true }); step(); I.feed('up', 110, 100, { touch: true }); step();
    I.feed('down', 90, 90, { touch: true }); step(); I.feed('move', 105, 92, { touch: true }); step(); I.feed('up', 105, 92, { touch: true }); step(); I.feed('zoom', 33, 44);
    check(`${ed}: input gestures: a mouse's drag is a box, two clicks a double tap, a long press then a drag a box, a finger's drag a pan; a zoom's point`, seen.join(' ') === 'box box! tap2 long box box! pan' && I.zoomPoint().join() === '33,44', seen.join(' '));
    g.dispose(); }
  // the free camera in every ground view and turn: a drag keeps the world point under the finger there, a zoom keeps the
  // point under the pointer there (during its preview and after), bounds hold it, the keys move it
  let bad = [];
  for (const view of ['iso', 'threequarter', 'topdown', 'overhead']) for (const turn of [0, 90, 180]) {
    const g = new E.Game({ headless: true, view }), I = g.input, S = g.screen, at = (sx, sy) => { const v = g.view, z = g._zoomTo || g.zoom, k = g.zoom / z; return v.toGround(g.cam.x + S.W / 2 + (sx - S.W / 2) * k, g.cam.y + S.H / 2 + (sy - S.H / 2) * k); };
    g.start({ scenes: { s: { camera: { zoom: [.5, 3] }, update() {}, draw() {} } }, scene: 's' }); g.rotateView(turn); g.cam.free = { bounds: [-2000, -2000, 2000, 2000] }; g.focus(300, 200); g.advance(.05);
    const P = [120, 90], w0 = at(...P); I.feed('down', ...P, { button: 1 }); g.advance(1 / 120);
    for (let i = 1; i <= 4; i++) { I.feed('move', P[0] + 10 * i, P[1] + 6 * i, { button: 1 }); g.advance(1 / 120); }
    I.feed('up', P[0] + 40, P[1] + 24, { button: 1 }); g.advance(1 / 120);
    const w1 = at(P[0] + 40, P[1] + 24), drag = Math.hypot(w1[0] - w0[0], w1[1] - w0[1]);
    const Q = [70, 150], z0 = at(...Q); I.feed('zoom', ...Q, { k: 1.3 }); g.advance(1 / 120); const z1 = at(...Q); g.advance(.4); const z2 = at(...Q);
    const zoom = Math.max(Math.hypot(z1[0] - z0[0], z1[1] - z0[1]), Math.hypot(z2[0] - z0[0], z2[1] - z0[1]));
    if (drag > 1 || zoom > 1.5 || !(g.zoom > 1.2)) bad.push(`${view}+${turn}: drag off by ${drag.toFixed(2)}, zoom by ${zoom.toFixed(2)} (zoom ${g.zoom})`);
    g.dispose();
  }
  { const g = new E.Game({ headless: true, view: 'iso' }), I = g.input; g.start({ update() {}, draw() {} }); g.cam.free = { bounds: [0, 0, 400, 300], speed: 200 }; g.focus(200, 150); g.advance(.05);
    const a = [g.cam.tx, g.cam.ty]; I.hold('right'); g.advance(.5); I.hold('right', false); const b = [g.cam.tx, g.cam.ty];
    I.hold('left'); g.advance(20); I.hold('left', false);
    check(`${ed}: the free camera: a drag keeps the world under the finger and a zoom keeps it under the pointer, in four views turned three ways; the keys pan it; bounds hold it`, !bad.length && Math.hypot(b[0] - a[0], b[1] - a[1]) > 40 && g.cam.tx >= 0 && g.cam.ty <= 300 && (g.cam.tx === 0 || g.cam.ty === 300), bad.slice(0, 3).join('; ') + ` keys moved ${Math.hypot(b[0] - a[0], b[1] - a[1]).toFixed(0)}, bounded at ${g.cam.tx.toFixed(0)}, ${g.cam.ty.toFixed(0)}`);
    g.dispose(); }
  // the strategy module: selection and orders by the pointer in every ground view
  const kinds = { soldier: { hp: 30, speed: 50, atk: 6, range: 10, rate: .6, sight: 6 }, hall: { building: true, w: 2, h: 2, hp: 300, depot: true, makes: ['worker', 'soldier'] },
    barracks: { building: true, w: 2, h: 2, hp: 200, makes: ['soldier'], cost: { gold: 100 }, time: 3 }, mine: { resource: 'gold', amount: 2000 },
    worker: { hp: 20, speed: 45, atk: 2, range: 8, rate: 1, sight: 5, gather: 10, cost: { gold: 50 }, time: 2 } };
  bad = [];
  for (const view of ['iso', 'threequarter', 'topdown', 'overhead']) for (const turn of [0, 90, 180]) {
    const g = new E.Game({ headless: true, view, input: { ...E.Input.DEFAULT, order: ['Mouse2'] } }), I = g.input, map = new E.TileMap({ w: 40, h: 30 });
    const rts = new E.Strategy(g, { map, kinds, sides: { blue: {}, red: {} }, player: 'blue', fog: false });
    g.start({ update(dt) { rts.input(); rts.update(dt); }, draw() {} }); g.rotateView(turn);
    const army = [0, 1, 2, 3, 4, 5].map(i => rts.spawn('soldier', 'blue', 280 + (i % 3) * 14, 240 + Math.floor(i / 3) * 14)), foe = rts.spawn('soldier', 'red', 300, 120);
    g.focus(290, 230); g.cam.snap = true; g.advance(.05);
    const scr = u => rts._screen(u), P = army.map(scr), x0 = Math.min(...P.map(p => p[0])) - 8, y0 = Math.min(...P.map(p => p[1])) - 8, x1 = Math.max(...P.map(p => p[0])) + 8, y1 = Math.max(...P.map(p => p[1])) + 8;
    I.feed('down', x0, y0); g.advance(1 / 120); I.feed('move', (x0 + x1) / 2, (y0 + y1) / 2); g.advance(1 / 120); I.feed('move', x1, y1); g.advance(1 / 120); I.feed('up', x1, y1); g.advance(1 / 120);
    const boxed = rts.selected.length;
    const one = scr(army[4]); I.feed('down', ...one); I.feed('up', ...one); g.advance(1 / 120); const clicked = rts.selected.length === 1 && rts.selected[0] === army[4];
    g.advance(.1); I.feed('down', ...one); I.feed('up', ...one); g.advance(1 / 120); const doubled = rts.selected.length;
    I.press('ControlLeft'); I.press('Digit1'); g.advance(1 / 120); I.release('Digit1'); I.release('ControlLeft'); g.advance(1 / 120);
    const empty = [5, 5]; I.feed('down', ...empty); I.feed('up', ...empty); g.advance(.4); const cleared = rts.selected.length === 0;
    I.press('Digit1'); g.advance(1 / 120); I.release('Digit1'); g.advance(1 / 120); const recalled = rts.selected.length;
    // a right click on the ground: a move in formation; then on the foe: an attack
    const dest = g.view.p(330, 330), D = [dest[0] - Math.floor(g.cam.x), dest[1] - Math.floor(g.cam.y)];
    I.feed('down', ...D, { button: 2 }); g.advance(1 / 120); I.feed('up', ...D, { button: 2 }); g.advance(6);
    const near = army.every(u => Math.hypot(u.x - 330, u.y - 330) < 46), apart = army.every(a => army.every(b => a === b || Math.hypot(a.x - b.x, a.y - b.y) > 6));
    const F = rts._screen(foe); I.feed('down', ...F, { button: 2 }); g.advance(1 / 120); I.feed('up', ...F, { button: 2 }); g.advance(12);
    if (boxed !== 6 || !clicked || doubled !== 6 || !cleared || recalled !== 6 || !near || !apart || !foe.dead) bad.push(`${view}+${turn}: box ${boxed}, click ${clicked}, double ${doubled}, cleared ${cleared}, group ${recalled}, moved ${near}, apart ${apart}, foe ${foe.dead ? 'down' : foe.hp}`);
    g.dispose();
  }
  check(`${ed}: E.Strategy by the pointer in four views turned three ways: a box selects six, a click one, a double click the kind, a group kept and called, a right click moves them in formation (kept apart) and attacks`, !bad.length, bad.slice(0, 3).join('; '));
  // the economy and an AI: gathering, training, building; red's build order and its wave; fog
  { const g = new E.Game({ headless: true, view: 'topdown' }), map = new E.TileMap({ w: 48, h: 36 }); const ev = { made: 0, built: 0, waves: 0 };
    const rts = new E.Strategy(g, { map, kinds, sides: { blue: { res: { gold: 200 } }, red: { res: { gold: 600 } } }, player: 'blue', on: { made: () => ev.made++, built: () => ev.built++, wave: () => ev.waves++ } });
    g.start({ update(dt) { rts.update(dt); }, draw() {} });
    const hall = rts.spawn('hall', 'blue', 96, 96), m1 = rts.spawn('mine', null, 248, 96), w1 = rts.spawn('worker', 'blue', 120, 140);
    const rhall = rts.spawn('hall', 'red', 640, 480); rts.spawn('mine', null, 560, 520); for (let i = 0; i < 3; i++) rts.spawn('worker', 'red', 600 + i * 12, 440);
    rts.order([w1], 'gather', m1); const before = rts.side('blue').res.gold; rts.train(hall, 'worker'); const paid = rts.side('blue').res.gold;
    rts.ai('red', { build: [['barracks'], ['soldier', 4]], waves: { first: 40, every: 60, min: 3 } });
    const w2 = rts.spawn('worker', 'blue', 130, 150), placed = rts.order([w2], 'build', { kind: 'barracks', cx: 10, cy: 3 });
    g.advance(20); const gold = rts.side('blue').res.gold, barracks = rts.of('blue', 'barracks')[0]; // before red's wave comes for it
    g.advance(40); const rb = rts.of('red', 'barracks')[0], rs = rts.of('red', 'soldier').length;
    check(`${ed}: E.Strategy's economy: trips to the depot pay, training costs and makes a unit, a worker builds a barracks; red's AI builds its order and sends a wave`, paid === before - 50 && gold > paid - 100 && ev.made >= 1 && placed && barracks && barracks.progress === 1 && rb && rb.progress === 1 && rs >= 3 && ev.waves >= 1 && !!rhall,
      `gold ${before} -> ${paid} -> ${gold}, made ${ev.made}, barracks ${barracks ? barracks.progress : 'none'}, red's ${rb ? rb.progress : 'none'} and ${rs} soldiers, waves ${ev.waves}`);
    check(`${ed}: E.Strategy's fog: the player sees round its units and remembers buildings seen; a foe far off is hidden`, rts.fog.visible([7, 9]) && !rts.visible(rts.of('red', 'worker')[0] || rhall), JSON.stringify(rts.fog.visible([7, 9])));
    g.dispose(); }
  // a building's rally point (a right click with it selected); an AI that makes its losses again and mines nearest home
  { const g = new E.Game({ headless: true, view: 'topdown' }), map = new E.TileMap({ w: 48, h: 36 });
    const rts = new E.Strategy(g, { map, kinds, sides: { blue: { res: { gold: 900 } }, red: { res: { gold: 900 } } }, player: 'blue' });
    g.start({ update(dt) { rts.update(dt); }, draw() {} });
    const hall = rts.spawn('hall', 'blue', 96, 96); rts.smart([hall], 300, 120); rts.train(hall, 'worker'); g.advance(3); const made = rts.of('blue', 'worker')[0], walks = made && made.orders[0] && made.orders[0].kind === 'move' && made.orders[0].x === 300;
    const rh = rts.spawn('hall', 'red', 600, 450), far = rts.spawn('mine', null, 120, 300), near = rts.spawn('mine', null, 660, 520); for (let i = 0; i < 2; i++) rts.spawn('worker', 'red', 560 + i * 14, 430);
    rts.ai('red', { build: [['worker', 2], ['soldier', 2]] }); g.advance(1); const mining = rts.of('red', 'worker').every(w => w.orders[0] && w.orders[0].target === near);
    g.advance(20); const before = rts.of('red', 'soldier').length; rts.remove(rts.of('red', 'soldier')[0]); g.advance(20); const after = rts.of('red', 'soldier').length;
    check(`${ed}: E.Strategy: a right click with a building selected sets its rally point (what it makes walks there); the AI makes its losses again and mines nearest its depot, not nearest each worker`,
      hall.rally && hall.rally.x === 300 && walks && mining && before === 2 && after === 2 && !!rh && !!far, `rally ${JSON.stringify(hall.rally)}, made and walking there ${walks}; mining near ${mining}; soldiers ${before} -> one lost -> ${after}`);
    g.dispose(); }
  // the day clock and needs
  const c = new E.Clock({ day: 240, hour: 8 }); const noon = (c.update(40), c.light().ambient); c.update(80); const night = c.night, label = c.label(), dark = c.light().ambient;
  const agent = { x: 0, y: 0, money: 10, needs: {} }; E.needs(agent, { hunger: .02, fun: .005 }, 30);
  const pick = E.choose(agent, [{ id: 'ride', gives: { fun: -.8 }, x: 10, y: 0, cost: 5 }, { id: 'food', gives: { hunger: -.7 }, x: 60, y: 0, cost: 3 }, { id: 'gift', gives: { fun: -.5 }, cost: 50 }]);
  check(`${ed}: E.Clock (hours, night, the label, the light) and needs (the urgent need wins, a price too high is skipped)`, noon > .9 && night && label === 'DAY 1  20:00' && dark < .3 && pick && pick.id === 'food' && Math.abs(agent.needs.hunger - .6) < 1e-9, `${noon.toFixed(2)} ${night} ${label} ${dark.toFixed(2)} ${pick && pick.id}`);
}

function arcades(E, ed) {
  const game = new E.Game({ headless: true }), I = game.input, step = (n = 1) => { for (let i = 0; i < n; i++) game.advance(1 / 60); };
  const a = new E.Arcade(game, { id: 'ct-every-' + ed, lives: 2, every: 1000 }); a.start(1); a.add(2500);
  const b = new E.Arcade(game, { id: 'ct-extra-' + ed, lives: 2, extra: [500, 2000] }); b.start(1); b.add(600); const one = b.p.lives; b.add(1500);
  check(`${ed}: E.Arcade: a life every 1,000 (two by 2,500), and one at each listed score (500, then 2,000)`, a.p.lives === 4 && a.p.next === 3000 && one === 3 && b.p.lives === 4 && b.p.next === Infinity, [a.p.lives, a.p.next, one, b.p.lives, b.p.next].join());
  const t = new E.Arcade(game, { id: 'ct-turns-' + ed, lives: 1 }); t.start(2);
  const r1 = t.die(), n1 = t.p.n, carded = t.carding, r2 = t.die();
  check(`${ed}: E.Arcade: two players take turns ("PLAYER 2, READY!"), and it is over when neither has a life`, r1 === 'next' && n1 === 2 && carded && r2 === 'over' && t.mode === 'over', [r1, n1, carded, r2].join());
  let got = null, cont = null, late = null;
  const c = new E.Arcade(game, { id: 'ct-table-' + ed, lives: 1 }); game.start({ update(dt) { c.update(dt); }, draw() {} });
  c.start(1); c.die(); c.continue(5, yes => { cont = yes; }); I.tap('start'); step();
  const back = c.p.lives; c.die(); c.continue(1, yes => { late = yes; }); step(70);
  c.enter(1234, '', name => { got = name; }); I.tap('up'); step(); for (let i = 0; i < 3; i++) { I.tap('confirm'); step(); }
  const tb = c.table();
  check(`${ed}: E.Arcade: a continue taken (lives back) or let run out; initials on the wheel (up turns A to B) into the table`, cont === true && back === 1 && late === false && got === 'BAA' && tb.length === 1 && tb[0].score === 1234 && c.qualifies(1) && !c.qualifies(0), JSON.stringify({ cont, back, late, got, tb }));
  const f = new E.Arcade(game, { id: 'ct-attract-' + ed, idle: 1, demo: 2, scores: 1 }), ph = [f.attract(.6), f.attract(.6), f.attract(2.1), f.attract(1.1)];
  f.attract(1.2); f.endDemo(); const ended = f.phase; f.wake();
  check(`${ed}: E.Arcade.attract: the title, a demo after the idle time, the scores, the title again; endDemo shows the scores`, ph.join() === 'title,demo,scores,title' && ended === 'scores' && f.phase === 'title', ph.join() + ' ' + ended);
}
function grids(E, ed) {
  const g = new E.Grid(8, 6, { walkable: (x, y) => !(x === 3 && y < 4) }), p = g.path([0, 0], [7, 0]), r = g.reach([0, 0], 3);
  check(`${ed}: E.Grid: A* round a wall (16 cells, ends included), Dijkstra's reach (9 cells within 3, the wall's left out)`, p.length === 16 && p[15].join() === '7,0' && r.cells.length === 9 && !r.has([3, 0]) && r.cost([1, 2]) === 3 && r.path([2, 1]).length === 4, p.length + ' ' + r.cells.length);
  tactics(E, ed);
  const same = g.path([0, 5], [7, 5]).map(c => c.join()).join(' ') === g.path([0, 5], [7, 5]).map(c => c.join()).join(' ');
  check(`${ed}: E.Grid.path: the same answer every time (its ties broken one way)`, same && g.path([0, 0], [3, 0]).length === 0 && g.path([0, 0], [3, 0], { ends: true }).length > 0);
  const d8 = new E.Grid(6, 6, { diagonal: true });
  check(`${ed}: E.Grid diagonal: Chebyshev, a straight diagonal path`, d8.dist([0, 0], [4, 3]) === 4 && d8.path([0, 0], [4, 4]).length === 5 && d8.neighbours([2, 2]).length === 8);
  const hx = new E.Grid(7, 7, { hex: 'pointy' }), fl = new E.Grid(7, 7, { hex: 'flat' });
  check(`${ed}: E.Grid hex: six neighbours (odd rows shifted), steps, paths, lines`, hx.neighbours([2, 2]).map(c => c.join()).join(' ') === '3,2 2,3 1,3 1,2 1,1 2,1' && hx.neighbours([2, 3]).length === 6 && hx.dist([0, 0], [3, 3]) === 5 && hx.path([0, 0], [3, 3]).length === 6 && hx.line([0, 0], [3, 3]).length === 6 && fl.dist([0, 0], [3, 3]) === 5 && fl.neighbours([3, 3]).length === 6, hx.neighbours([2, 2]).map(c => c.join()).join(' '));
  check(`${ed}: E.Grid hex: centre and toCell are each other's inverse`, [[0, 0], [3, 4], [6, 5]].every(c => hx.toCell(...hx.center(c, 16), 16).join() === c.join() && fl.toCell(...fl.center(c, 16), 16).join() === c.join()));
  const room = new E.Grid(11, 11, { walkable: (x, y) => !(x === 6 && y === 5) }), fov = room.fov([5, 5], 4);
  check(`${ed}: E.Grid.fov: a pillar's shadow, the pillar seen, the radius kept`, fov.has('6,5') && !fov.has('8,5') && fov.has('8,7') && fov.has('5,1') && !fov.has('5,0') && !fov.has('0,0'), [...fov].length + ' cells');
  const R = E.rng(5), walls = new Set(); for (let i = 0; i < 60; i++) walls.add(Math.floor(R() * 20) + ',' + Math.floor(R() * 20));
  const big = new E.Grid(20, 20, { walkable: (x, y) => !walls.has(x + ',' + y) }); let asym = 0;
  for (let i = 0; i < 120; i++) { const a = [Math.floor(R() * 20), Math.floor(R() * 20)], b = [Math.floor(R() * 20), Math.floor(R() * 20)]; if (walls.has(a.join()) || walls.has(b.join())) continue; if (big.fov(a, 30).has(b.join()) !== big.fov(b, 30).has(a.join())) asym++; }
  check(`${ed}: E.Grid.fov is symmetric (what a sees sees a), on a scattered map`, asym === 0, asym + ' one-way pairs');
  const hill = new E.Grid(6, 1, { height: x => x * 4 });
  check(`${ed}: E.Grid.reach: climb and drop limit a step`, hill.reach([0, 0], 9, { climb: 4 }).cells.length === 6 && hill.reach([0, 0], 9, { climb: 3 }).cells.length === 1 && hill.reach([5, 0], 9, { drop: 3 }).cells.length === 1);
  const groups = new E.Grid(4, 2).groups((x, y) => 'aabbaaab'[y * 4 + x]);
  check(`${ed}: E.Grid.groups and flood: neighbours of one key, biggest first`, groups.map(x => x.length).join() === '5,3' && new E.Grid(4, 2).flood([3, 1], (x, y) => 'aabbaaab'[y * 4 + x] === 'b').length === 3);
  const fog = new E.Fog(room); fog.update([{ cx: 5, cy: 5, r: 3 }]); const seen1 = fog.visible([5, 2]); fog.update([{ cx: 1, cy: 1, r: 1 }]);
  check(`${ed}: E.Fog: visible from the viewers now, seen stays after`, seen1 && !fog.visible([5, 2]) && fog.seen([5, 2]) && !fog.seen([10, 10]));
  const t = new E.Turns([{ id: 'hero', speed: 100 }, { id: 'bat', speed: 200 }, { id: 'slime', speed: 50 }], { mode: 'speed' });
  const ct = new E.Turns([{ id: 'a', speed: 100 }, { id: 'b', speed: 150 }], { mode: 'ct' }), ahead = ct.order(4).map(a => a.id).join();
  const ph = new E.Turns([{ id: 'a', side: 'hero' }, { id: 'b', side: 'foe' }, { id: 'c', side: 'hero' }], { mode: 'phase' });
  const atb = new E.Turns([{ id: 'x', speed: 100 }, { id: 'y', speed: 200 }], { mode: 'atb' }); atb.update(.6);
  check(`${ed}: E.Turns: by speed (a bat twice, a slime half), charge time's order ahead, phases, ATB gauges`, [0, 1, 2, 3, 4, 5, 6].map(() => t.next().id).join() === 'bat,hero,bat,bat,hero,bat,slime' && ahead === 'b,a,b,a' && [0, 1, 2].map(() => ph.next().id).join() === 'a,c,b' && atb.ready().map(a => a.id).join() === 'y', ahead);
  const maze = new E.Grid(5, 3, { walkable: (x, y) => y === 1 || x === 3 }), m = new E.GridMover({ cx: 0, cy: 1, speed: 10 });
  m.update(.05, maze, [1, 0], { keep: true }); m.update(.05, maze, [0, -1], { keep: true }); for (let i = 0; i < 6; i++) m.update(.05, maze, null, { keep: true });
  check(`${ed}: E.GridMover: a turn asked early is taken at the first opening (Pac-Man)`, m.cx === 3 && m.cy === 0, m.cx + ',' + m.cy);
  // gen: the same rows for a seed, floors joined, marks on floor
  const joined = L => { const rows = L.rows, open = E.gen.open(rows), seen = new Set([L.start.join()]), q = [L.start]; while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + dx) + ',' + (y + dy); if (!seen.has(k) && rows[y + dy] && rows[y + dy][x + dx] !== '#') { seen.add(k); q.push([x + dx, y + dy]); } } } return open.every(c => seen.has(c.join())); };
  const kinds = [['rooms', o => E.gen.rooms(40, 24, o)], ['bsp', o => E.gen.bsp(40, 24, o)], ['cave', o => E.gen.cave(40, 24, o)], ['maze', o => E.gen.maze(31, 21, o)], ['maze prim', o => E.gen.maze(31, 21, Object.assign({ algo: 'prim', braid: .5 }, o))]];
  for (const [name, make] of kinds) {
    const a = make({ seed: 7 }), b = make({ seed: 7 }), c = make({ seed: 8 });
    check(`${ed}: E.gen.${name}: the same rows for the same seed, others for another, every floor joined, walled round`, a.rows.join() === b.rows.join() && a.rows.join() !== c.rows.join() && joined(a) && a.rows[0].replace(/#/g, '') === '' && a.rows.every(r => r[0] === '#'), name);
  }
  const lv = E.gen.rooms(40, 24, { seed: 2 }), got = E.gen.mark(lv, 'g', 6, { seed: 3, far: 5 }), pts = E.gen.scatter(30, 20, { seed: 4, r: 3 });
  check(`${ed}: E.gen.mark puts n marks on floor away from the start; scatter keeps its distance`, got.length === 6 && got.every(([x, y]) => lv.rows[y][x] === 'g' && Math.abs(x - lv.start[0]) + Math.abs(y - lv.start[1]) >= 5) && pts.length > 20 && pts.every((p, i) => pts.every((q, j) => i === j || Math.hypot(p[0] - q[0], p[1] - q[1]) >= 3 - 1e-9)));
}

// E.Shell in a headless game: no DOM, but its screens' names, the pause it follows and back() still work; the agent
// edition's stand-in does nothing and doesn't throw
function shellHeadless(E, ed) {
  const game = new E.Game({ headless: true }), ui = new E.Shell(game, { screens: { pause: { text: 'x' } } });
  game.start({ scenes: { play: { pausable: true, update() { ui.hud({ objective: { title: 'x' } }); }, draw() {} } }, scene: 'play' });
  if (ed === 'agent') { ui.show('pause'); check(`${ed}: E.Shell is a stand-in that does nothing`, ui.screen === null && ui.root === null); return; }
  game.input.tap('pause'); game.advance(2 / 120);
  const opened = ui.screen; ui.back();
  check(`${ed}: E.Shell headless: the pause screen follows game.paused, back() resumes`, opened === 'pause' && ui.screen === null && !game.paused && ui.root === null, opened + ' ' + ui.screen + ' ' + game.paused);
  // a screen's own back() takes cancel; a shell.back() inside it closes the screen (it had called the screen's back()
  // again until the stack overflowed: a builder's co-op setup screen, and the engine's own audio-offset calibration)
  const cancel = () => { try { ui.back(); return 'ok'; } catch (e) { return e.message; } };
  let tidy = 0; ui.show('together'); ui.show('setup', { back: () => { tidy++; ui.back(); } }); const r = cancel();
  ui.show('setup', { back: () => { tidy++; ui.show('setup', { text: 'bye' }); ui.back(); } }); const r2 = cancel();   // (updated in place first)
  check(`${ed}: E.Shell: a screen's own back() that calls shell.back() closes the screen, once (updated first too)`, r === 'ok' && r2 === 'ok' && ui.screen === 'together' && tidy === 2, r + ' ' + r2 + ' ' + ui.screen + ' ' + tidy);
  ui.hide(); ui.show('settings'); ui._calibrate('audioOffset'); const c = cancel();
  check(`${ed}: E.Shell: cancelling the audio offset's calibration goes back to the settings`, c === 'ok' && ui.screen === 'settings', c + ' ' + ui.screen);
  let under = 0; ui.hide(); ui.show('a', { back: () => { under++; ui.back(); } }); ui.show('b', { back: () => { ui.back(); ui.back(); } }); cancel();
  ui.show('edit', { back: () => ui.show('confirm') }); cancel();
  check(`${ed}: E.Shell: closing two from an own back() runs the one under's own back(); one that asks first keeps its screen`, under === 1 && ui._stack.map(t => t.name).join() === 'edit,confirm', under + ' ' + ui._stack.map(t => t.name));
  ui.hide();
}

// LANGUAGES (AI Hub Languages v1, section 6b): E.t's blanks, plural forms, numbers, control tags and the Critical
// fallback; the language chosen as the spec orders it; the three test languages; whole letters; the fonts' widths and
// wraps with the device's font; the Dialog's pace; the engine's own lines; and the shared text the same in both editions
{
  const SRC = { version: 1, language: 'en', lines: { 'menu.start': 'Start', 'hud.lives': { zero: 'No lives left', one: '{count} life left', other: '{count} lives left' }, score: 'Score {points}', jump: 'Press {key:jump} to jump', relay: '{c=#ffd36a}{player}{/c}, the relay is dark.', hp: 'HP', hi: 'Hello there, traveler.', bonus: '+{n} power', pair: '{a}{b} together', left: '{now} / {max} left', rank: 'Rank {rank} / 5' }, max: { hp: 4 } };
  const TR = { 'es-419': { by: 't', lines: { 'menu.start': 'Empezar', 'hud.lives': { zero: 'Sin vidas', one: 'Te queda {count} vida', other: 'Te quedan {count} vidas' }, score: '', hi: 'Hola, viajero que llegas de muy lejos.' } },
    ru: { by: 't', lines: { 'hud.lives': { one: 'Осталась {count} жизнь', few: 'Осталось {count} жизни', many: 'Осталось {count} жизней', other: '{count}' } } }, ar: { by: 't', lines: { score: 'النقاط {points}', bonus: '+{n} قوة', pair: '{a}{b} معا', left: '{now} / {max} باقية', rank: 'رتبة {rank} / 5' } },
    'zh-Hans': { lines: { 'menu.start': '开始' } }, 'zh-Hant': { lines: { 'menu.start': '開始' } }, 'pt-BR': { lines: { 'menu.start': 'Começar' } } };
  for (const [ed, file] of EDITIONS) {
    const E = load(file), L = E.lang, at = lang => { L.load({ lines: SRC, translations: TR, lang }); return L; };
    at();
    check(`${ed}: E.t: a line, plural forms by {count} (zero its own), a number in the language's format, the id itself when there is no line`,
      E.t('menu.start') === 'Start' && E.t('hud.lives', { count: 0 }) === 'No lives left' && E.t('hud.lives', { count: 1 }) === '1 life left' && E.t('hud.lives', { count: 12500 }) === '12,500 lives left' && E.t('score', { points: 1234.5 }) === 'Score 1,234.5' && E.t('nope') === 'nope' && E.t('nope', null, 'Fallback') === 'Fallback',
      [E.t('hud.lives', { count: 12500 }), E.t('score', { points: 1234.5 })].join(' | '));
    at('es-MX');
    check(`${ed}: E.t (Critical): a translation empty, missing or broken shows the original line; es-MX gets es-419`, L.code === 'es-419' && E.t('menu.start') === 'Empezar' && E.t('hud.lives', { count: 3 }) === 'Te quedan 3 vidas' && E.t('score', { points: 7 }) === 'Score 7' && E.t('hp') === 'HP', L.code + ' ' + E.t('score', { points: 7 }));
    L.load({ lines: SRC, translations: '{"es-419": broken', lang: 'es-419' });
    const broken = E.t('menu.start');
    at('ru'); const ru = [1, 3, 5, 21].map(n => E.t('hud.lives', { count: n }));
    check(`${ed}: E.t: Russian's plural forms (one also covers 21), a broken block shows the original`, broken === 'Start' && ru.join('|') === 'Осталась 1 жизнь|Осталось 3 жизни|Осталось 5 жизней|Осталась 21 жизнь', broken + ' ' + ru.join('|'));
    at('ar');
    check(`${ed}: E.t right to left: values isolated (U+2068, U+2069), the game's own line isolated where no translation, dir 'rtl', the device's font needed (big)`, L.dir === 'rtl' && E.t('score', { points: 7 }) === 'النقاط ⁨7⁩' && E.t('hp') === '⁨HP⁩' && L.big === true, JSON.stringify(E.t('score', { points: 7 })));
    const runs = [E.t('bonus', { n: 5 }), E.t('pair', { a: 'W', b: 'A' }), E.t('left', { now: 3, max: 10 }), E.t('rank', { rank: 1 })];
    check(`${ed}: E.t right to left keeps one run what reads as one: a sign with its value, values side by side, a count over a count (LANG_RUNS)`, runs.join('|') === '⁨+5⁩ قوة|⁨WA⁩ معا|⁨3 / 10⁩ باقية|رتبة ⁨1 / 5⁩', JSON.stringify(runs));
    const picked = ['zh-TW', 'zh-CN', 'pt-PT', 'fr'].map(c => at(c).code).join(' ');
    check(`${ed}: the language: in full, then the same language and writing (zh-TW gets zh-Hant), then the same language (pt-PT gets pt-BR), else the game's own`, picked === 'zh-Hant zh-Hans pt-BR en', picked);
    at('en-XA'); const xa = [E.t('menu.start'), E.t('hp'), E.t('relay', { player: 'ROWAN' })];
    at('zh-XC'); const xc = [E.t('menu.start'), E.t('relay', { player: 'ROWAN' })], xcBig = L.big;
    at('ar-XB'); const xb = E.t('relay', { player: 'ROWAN' });
    check(`${ed}: the test languages: en-XA accented, bracketed and longer (exactly max wide with one), zh-XC Chinese characters without spaces, ar-XB right to left; tags kept, values filled after`,
      xa[0] === '[Stárt ··]' && xa[1] === '[HP]' && xa[2] === '[{c=#ffd36a}ROWAN{/c}, thé réláy ís dárk. ········]' && /^[一-鿿]+$/.test(xc[0]) && xc[1].startsWith('{c=#ffd36a}ROWAN{/c}，') && !/ /.test(xc[1]) && xcBig && L.dir === 'rtl' && /^\{c=#ffd36a\}⁨ROWAN⁩\{\/c\}, [؀-ۿ ]+\.$/.test(xb),
      JSON.stringify([xa, xc, xb]));
    at();
    check(`${ed}: whole letters: pieces() keeps a Hindi letter whole and a tag one piece; width() counts a Chinese character two`, JSON.stringify(L.pieces('नमस्ते {w=.5}hi')) === JSON.stringify(['न', 'म', 'स्ते', ' ', '{w=.5}', 'h', 'i']) && L.width('你好{x}ab') === 6, JSON.stringify(L.pieces('नमस्ते {w=.5}hi')));
    check(`${ed}: the fonts: covers() says what they draw; letters they lack are measured (the device's font), Chinese wraps between words, English still at spaces`,
      E.font.covers('Héllo ñ ¿?') && !E.font.covers('Привет') && E.font.width('你好世界') > 30 && E.font.wrap('这是一个很长的句子，没有空格可以断行。', 60).length > 2 && JSON.stringify(E.font.wrap('a short line that wraps at spaces as before', 60)) === JSON.stringify(['a short line', 'that wraps', 'at spaces', 'as before']),
      JSON.stringify(E.font.wrap('这是一个很长的句子，没有空格可以断行。', 60)));
    const typed = lang => { at(lang); const g = new E.Game({ headless: true }); g.start({ update() {}, draw() {} }); const d = new E.Dialog(g, { speed: 20 }), got = []; d.say(E.t('hi'), { voice: p => got.push(p) }); let t = 0; while (d.typing && t < 10) { d.update(1 / 120); t += 1 / 120; } g.destroy && g.destroy(); return [Math.round(t * 100) / 100, got.length]; };
    const [en, es] = [typed(), typed('es-419')];
    check(`${ed}: E.Dialog types a translated line over the original's time (22 letters at 20 a second: 1.1 s for its 38)`, en[0] === 1.1 && es[0] === 1.1 && es[1] === 38, JSON.stringify([en, es]));
    const eng = L.engineLines(), ids = Object.keys(eng);
    check(`${ed}: the engine's own lines: ids of the spec's form, English text (a count's line its plural forms)`, ids.every(k => /^engine\.[a-z0-9_]+(\.[a-z0-9_]+)*$/.test(k)) && Object.values(eng).every(v => typeof v === 'string' ? !!v : !!v && typeof v.other === 'string' && Object.entries(v).every(([f, x]) => /^(zero|one|two|few|many|other)$/.test(f) && typeof x === 'string' && x)) && (ed === 'agent' || (ids.length > 150 && eng['engine.shell.resume'] === 'Resume' && eng['engine.setting.volume'] === 'Volume')), ids.length + ' lines');
  }
  const shared = f => { const s = readFileSync(join(root, f), 'utf8'), a = s.indexOf('// @lang-shared-start'), b = s.indexOf('// @lang-shared-end'); return a < 0 || b < 0 ? null : s.slice(a, b); };
  check('both editions: section 6b\'s shared text is the same to the letter (between @lang-shared-start and @lang-shared-end)', shared(EDITIONS[0][1]) !== null && shared(EDITIONS[0][1]) === shared(EDITIONS[1][1]));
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
// a script's timeline and a tween at a refresh rate (M1): the same at every rate, as the steps are
const TIMELINE = hz => {
  const E = My3D2dge, game = new E.Game({ canvas: 'screen', res: 'snes' }), frame = 1000 / hz, log = [], o = { x: 0 };
  let frames = 0;
  game.start({ update() {}, draw() {} });
  game.script(function* () { for (let i = 0; i < 6; i++) { yield .13; log.push(game.time.toFixed(6)); } const t = game.tween(o, { x: 100 }, .37, { ease: 'outBounce' }); yield t; log.push(game.time.toFixed(6) + ':' + o.x); });
  while (frames * frame < 2000) window.__frame(++frames * frame);
  return log.join(' ');
};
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

// the paths the cards name are there: each path a card cites (in backticks or a link, under one of the repository's or
// the handoff package's folders; `<name>` and `*` stand for a file of that folder) is a file or folder of the repository
// or of the package, so a rename can't leave a card pointing at nothing; and the package's own pages cite only what the
// package holds, but on a line that says it is the repository's (a source a kit was built from)
if (existsSync(join(root, 'dist/handoff/kits/README.md'))) {
  const H = join(root, 'dist/handoff'), ROOTS = /^(engine|src|tools|docs|dist|examples|vendor|game|game3d|clips|kits|modules)\//;
  // (each path with what it is said in: its paragraph, or its row of a table)
  const cited = text => text.split(/\n\s*\n/).flatMap(para => para.split('\n').flatMap(line => [...line.matchAll(/`([^`]+)`|\]\(([^)\s]+)\)/g)].flatMap(m => (m[1] || m[2]).split(/[\s,;()]+/))
    .map(t => t.replace(/[#?].*$/, '').replace(/[.:]+$/, '')).filter(t => ROOTS.test(t)).map(path => ({ path, line: line.startsWith('|') ? line : para }))));
  const there = (base, p) => { const q = p.replace(/[^/]*[<*].*$/, ''); return existsSync(join(base, q)); };
  for (const card of ['API.md', 'AI_GUIDE.md', 'docs/ASSETS.md', 'docs/CLIPS.md']) {
    const dead = cited(readFileSync(join(root, card), 'utf8')).filter(c => !there(root, c.path) && !there(H, c.path)).map(c => c.path);
    check(`${card}: every path it names is in the repository or the handoff package`, !dead.length, [...new Set(dead)].join(', '));
  }
  for (const page of ['README.md', 'kits/README.md', 'docs/CLIPS.md']) {
    const out = cited(readFileSync(join(H, page), 'utf8')).filter(c => !there(H, c.path) && !there(dirname(join(H, page)), c.path) && !/repository|github\.com/.test(c.line)).map(c => c.path);
    check(`handoff: ${page} names only what the package holds`, !out.length, [...new Set(out)].join(', '));
  }
}

// ---- 52in1 sessions: E.Hub (engine/modules/hub.js) over 52in1's own client, as a page in a session runs them: the
// client first (vendor/hub/session.js, unmodified), then the engine and the module, in a context of their own whose
// window is its global; the hub is the test, posting to the page as 52in1's bridge does, on a virtual clock
const HUB_CLIENT = readFileSync(join(root, 'vendor/hub/session.js'), 'utf8');
const HUB_NAMES = ['Red Fox', 'Blue Otter', 'Green Heron', 'Gold Lynx'], HUB_COLORS = ['#e8443a', '#3b82f6', '#22c55e', '#f5b700'];
/** a page: o.search (the address: in a session by default), o.metas (the head's), o.noClient (no client at all), o.modules
 *  (the engine's: hub alone by default) */
function hubPage(ed, o = {}) {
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
  vm.runInContext(engineSource(ed, o.modules || ['hub']), sb, { filename: 'engine and hub' });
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
/** a headless game for a page: its update ticks S first when o.tick (the agent edition's way, without game.hook) and keeps
 *  what it saw of the jump key */
function hubGame(P, o = {}) {
  const game = new P.E.Game({ headless: true }), seen = [];
  game.start({ update(dt) { if (o.tick && game.S) game.S.tick(); seen.push({ pressed: game.input.pressed('jump'), down: game.input.down('jump') }); if (o.update) o.update(dt); }, draw() {} });
  game.seen = seen; return game;
}
async function hubs(ed) {
  console.log(`\n${ed} edition: E.Hub over 52in1's client (Node)`);
  const name = s => `${ed}: E.Hub: ${s}`, AIH = [];
  const done = P => AIH.push(...P.warned());
  // 1, 2. no client, and the client present but inactive (no ?aihub): inert, no hello, no listener, no timer
  for (const [what, o] of [['with no client', { noClient: true }], ['with the client inactive', { search: '' }]]) {
    const P = hubPage(ed, o), game = hubGame(P); let connects = 0;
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
      const P = hubPage(ed), S = P.E.Hub.join({ modes: 'parallel' }); P.welcome({ seed }); await P.wait(1);
      for (const label of ['', 'depths', 'build:hero', 'ünïcode →']) {
        const a = P.E.Hub.rng(label, seed), b = S.rng(label), c = P.sb.AIHub.rng(label), d = P.E.rng(P.E.Hub.seedOf(label, seed));
        for (let i = 0; i < 1000; i++) { const x = a(), y = b(), z = c(), w = d(); if (x !== y || x !== z || x !== w) { same = false; why.push(`${label}@${seed}#${i}`); break; } }
      }
      firstDiffers = firstDiffers || P.E.Hub.rng('depths', seed)() !== P.E.Hub.rng('depths', seed + 1)();
      done(P);
    }
    check(name('rng(label, seed), S.rng(label) and AIHub.rng(label) give the same 1,000 numbers (labels and seeds, 0 too)'), same && firstDiffers, why.join(', '));
  }
  // 4. the hello: the head's modes and seats
  {
    const A = hubPage(ed, { metas: { 'hub:multiplayer': 'parallel 1-4, ghost 2-4, same-screen co-op 2', 'hub:session-players': '1-4', 'hub:session-mode': 'parallel' } }); A.E.Hub.join({});
    const B = hubPage(ed, { metas: { 'hub:session-mode': 'race', 'hub:session-players': '2-3' } }); B.E.Hub.join({});
    const C = hubPage(ed); C.E.Hub.join({ modes: ['moments', 'co-op'], seats: [1, 2], card: true });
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
      const H = hubPage(ed, { metas: { 'hub:session-mode': tag, 'hub:multiplayer': mp || null, 'hub:session-players': '1-4' } }); H.E.Hub.join({});
      const said = [].concat(H.sent('hello')[0].mode); done(H);
      if (!dealt.every(m => said.includes(m)) || said[0] !== dealt[0]) wrong.push(`${tag} | ${mp}: dealt ${dealt}, hello ${said}`);
    }
    check(name('the hello names every mode round.js modesOf deals a head, its first first (moments alone in hub:multiplayer: the session tag\'s mode too)'), !wrong.length, wrong.join('; '));
  }
  // 5, 6. ready once and only after the welcome; the phases and the clock
  {
    const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game }); let plays = 0; S.on('play', () => plays++);
    const early = S.ready(); await P.play(game, 60, .5); const before = P.sent('ready').length, ph0 = S.phase, now0 = S.now;
    P.welcome(); await P.play(game, 60, .2); const after = P.sent('ready').length, ph1 = S.phase; S.ready(); await P.play(game, 60, .2);
    P.hub('start', { in: 3000 }); await P.play(game, 60, .05); const cd = S.now, ph2 = S.phase;
    await P.play(game, 60, 3); const ph3 = S.phase;
    check(name('ready() before the welcome posts nothing and goes with it, once; a second call posts nothing'), early && before === 0 && after === 1 && P.sent('ready').length === 1, `${before} ${after} ${P.sent('ready').length}`);
    check(name('the phases (joining, card, countdown, play) and the clock (-Infinity, about -3 after start { in: 3000 }, \'play\' once at 0)'), ph0 === 'joining' && now0 === -Infinity && ph1 === 'card' && ph2 === 'countdown' && cd < -2.9 && cd > -3 && ph3 === 'play' && S.playing && plays === 1, JSON.stringify({ ph0, ph1, ph2, ph3, cd, plays }));
    done(P);
  }
  // 7. the lock: a press in the 3-2-1 is dropped, a key held through it is down at GO, presses after a result
  // (lockAfterResult) and after the end are dropped; on the full engine ahead of a game's 'input' hook made after the join
  {
    const P = hubPage(ed), game = hubGame(P, { tick: ed === 'agent' }), I = game.input, S = game.S = P.E.Hub.join({ game, lockAfterResult: true, score: () => 1 }), hooked = [];
    if (game.hook) game.hook('input', () => hooked.push(I.pressed('jump')));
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
    if (game.hook) check(name('the lock runs ahead of a game\'s own \'input\' hook made after the join'), hookIn.length && hookIn.every(x => !x), JSON.stringify(hookIn));
    done(P);
  }
  // 8. progress: once a second of play at 30, 60 and 144 Hz, labels cut to 24; none before play, after a result or
  // after time-up; none in moments or a shared world
  for (const hz of [30, 60, 144]) {
    const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game, score: () => ({ score: Math.max(0, Math.round(S.now * 10)), label: 'Depth 3 · 41 kills and a long tail' }) });
    P.welcome(); await P.play(game, hz, .2); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, hz, 2.9);
    const before = P.sent('progress').length; await P.play(game, hz, .1 + 10); const ten = P.sent('progress').length;
    S.result({ score: 7 }); await P.play(game, hz, 2.5); const res = P.sent('progress').length;
    check(name(`progress at ${hz} Hz: 10 or 11 in 10 s of play, none in the 3-2-1 or after a result, labels of 24 at most`), before === 0 && ten >= 10 && ten <= 11 && res === ten && P.sent('progress').every(p => p.label.length <= 24), `${before} ${ten} ${res}`);
    done(P);
  }
  for (const mode of ['moments', 'shared-world', 'ghost']) {
    const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game, score: () => 3 });
    P.welcome({ mode, moment: mode === 'moments' ? 'reach-edge' : undefined }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 5);
    const n = P.sent('progress').length; P.hub('time-up', { graceMs: 5000 }); await P.play(game, 60, 3);
    check(name(`progress in ${mode}: ${mode === 'ghost' ? 'some in play, none after time-up' : 'none'}`), mode === 'ghost' ? n > 0 && P.sent('progress').length === n : n === 0 && P.sent('progress').length === 0, `${n} ${P.sent('progress').length}`);
    done(P);
  }
  // 9. result: once; refused before start; a time of 0 is no time; nothing finite, nothing posted; moments' won and time;
  // what is not JSON left out with no warning from the client
  {
    const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game });
    const pre = S.result({ score: 1 }); P.welcome(); await P.play(game, 60, .1); const card = S.result({ score: 1 });
    S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.2);
    const none = S.result({ time: -1 }), zero = S.result({ time: 0, score: 5 }), again = S.result({ score: 6 });
    const r = P.sent('result');
    check(name('result: refused before the welcome and before start; { time: -1 } posts nothing; { time: 0, score: 5 } the score alone; once'), !pre && !card && !none && zero && !again && r.length === 1 && r[0].score === 5 && !('time' in r[0]) && S.reported && S.outcome.score === 5, JSON.stringify(r));
    done(P);
    const M = hubPage(ed), mg = hubGame(M), SM = M.E.Hub.join({ game: mg }); M.welcome({ mode: 'moments', moment: 'reach-edge' }); SM.ready(); M.hub('start', { in: 3000 }); await M.play(mg, 60, 4.5);
    const cyc = {}; cyc.self = cyc; SM.result({ won: 1, stats: cyc, awards: [{ title: 'Quick', detail: 'under 2 s' }] }); const mr = M.sent('result')[0] || {};
    check(name('a moment\'s result: won made true, the time filled in (ms of play), a field that is not JSON left out, no client warning'), mr.won === true && Number.isFinite(mr.time) && Math.abs(mr.time - 1500) < 60 && !('stats' in mr) && mr.awards.length === 1 && !M.warned().length, JSON.stringify(mr));
    done(M);
  }
  // 10. finish: a non-host refused with no post and no warning; the host refused in the 3-2-1; standings made whole
  {
    const H = hubPage(ed), hg = hubGame(H), SH = H.E.Hub.join({ game: hg }); H.welcome({ mode: 'shared-world', n: 3 }); SH.ready(); H.hub('start', { in: 3000 }); await H.play(hg, 60, 1);
    const early = SH.finish({ standings: [[0, 1, 2]] }); await H.play(hg, 60, 2.1);
    const ok = SH.finish({ standings: [[2, 9], [2, 0]], scores: { 0: 3, 2: 5 }, won: true }), f = H.sent('finish');
    const N = hubPage(ed), ng = hubGame(N), SN = N.E.Hub.join({ game: ng }); N.welcome({ mode: 'shared-world', n: 3, me: 1 }); SN.ready(); N.hub('start', { in: 3000 }); await N.play(ng, 60, 3.2);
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
      const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game, score: () => 42, final: o.final }); let order = [];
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
    const P = hubPage(ed), game = hubGame(P), A = game.audio; let stops = 0, musics = 0, ends = 0; const stop = game.stop.bind(game); game.stop = () => (stops++, stop());
    if (A.stopMusic) { const sm = A.stopMusic.bind(A); A.stopMusic = (...a) => (musics++, sm(...a)); }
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
    const P = hubPage(ed), game = new P.E.Game({ headless: true }); let stops = 0, rel = null; const stop = game.stop.bind(game); game.stop = () => (stops++, stop());
    game.start({ scenes: { a: { update() {}, draw() {} } }, scene: 'a', boot: { steps: [['wait', () => new Promise(r => { rel = r; })]] } });
    P.E.Hub.join({ game }); P.welcome(); await P.wait(10);
    P.hub('end', { reason: 'void' }); const before = { stops, scene: game.sceneName }; rel(); await P.wait(10);
    check(name('an end during the boot: game.stop() at once and again once the boot has started the loop'), before.stops === 1 && !before.scene && stops === 2 && game.sceneName === 'a',
      JSON.stringify({ before, stops, scene: game.sceneName }));
    done(P);
  }
  // 13. the stream: 30 frames a second in ghost at 24, 30, 60, 120 and 144 Hz, and across a 300 ms stall; none in
  // parallel or moments; nothing refused, no client warning (the agent edition on its fallback timer)
  {
    const out = [];
    for (const hz of [24, 30, 60, 120, 144]) {
      const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game, state: b => ({ x: Math.round(S.now * 100) / 100, n: b.n }) });
      P.welcome({ mode: 'ghost' }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, hz, 3.5);
      const a = P.sent('send').length; await P.play(game, hz, 3); const b = P.sent('send').length;
      await P.play(game, hz, 1); P.stall(300); await P.play(game, hz, 2 - .3 + (1 / hz) * 0); const c = P.sent('send').length;
      out.push({ hz, steady: (b - a) / 3, stalled: (c - b) / 3, refused: S.stats.refused, reliable: P.sent('send').some(m => m.reliable) });
      done(P);
    }
    check(name('ghost frames: 30 ± 1 a second at 24, 30, 60, 120 and 144 Hz, and over 3 s with a 300 ms stall; unreliable; nothing refused'), out.every(r => Math.abs(r.steady - 30) <= 1 && Math.abs(r.stalled - 30) <= 1 && !r.refused && !r.reliable), JSON.stringify(out));
    for (const mode of ['parallel', 'moments']) {
      const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game, state: () => ({ x: 1 }) }); P.welcome({ mode }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 5);
      check(name(`${mode}: no frames, and send refused`), !P.sent('send').length && !S.send({ a: 1 }), String(P.sent('send').length));
      done(P);
    }
  }
  // 14. sizes and one-offs: one over 16 KB refused here (no client warning); an unreliable frame over 1,200 B warns once;
  // a ghost's one-off rides in a frame (the rate unchanged) and arrives as its data alone; a shared world's goes at once
  // within its reserve, then waits in order
  {
    const P = hubPage(ed), game = hubGame(P), big = 'x'.repeat(1500), S = P.E.Hub.join({ game, state: () => ({ x: 1, pad: S.now > 1 && S.now < 2 ? big : '' }) });
    P.welcome({ mode: 'ghost', n: 3 }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.5);
    const huge = S.send({ s: 'x'.repeat(16385) }), a = P.sent('send').length, one = S.send({ hi: 'there' }, { to: 2 }), all = S.send([1, 2, 3]);
    await P.play(game, 60, 1); const b = P.sent('send').length, rode = P.sent('send').filter(m => m.data.e), packets = P.lines.filter(l => /several packets/.test(l)).length;
    await P.play(game, 60, 1.5);
    const R = hubPage(ed), rg = hubGame(R), SR = R.E.Hub.join({ game: rg }), got = [];
    SR.on('message', (d, from) => got.push([d, from])); R.welcome({ mode: 'ghost', n: 3, me: 2 }); SR.ready(); R.hub('start', { in: 3000 }); await R.play(rg, 60, .5);
    for (const m of rode) R.hub('message', { from: 0, data: m.data });
    await R.play(rg, 60, .1);
    check(name('a ghost\'s one-offs ride in frames (reliable then; the rate unchanged), addressed ones only to their player, the data alone; 16,385 B refused here, quietly'), !huge && one && all && Math.abs(b - a - 30) <= 1 && rode.length >= 1 && rode.every(m => m.reliable) && JSON.stringify(got) === '[[{"hi":"there"},0],[[1,2,3],0]]' && !P.warned().length,
      JSON.stringify({ huge, one, all, perS: b - a, rode: rode.length, got }));
    check(name('an unreliable frame over 1,200 B warns once (it travels as several packets)'), packets === 1, String(packets));
    // the ride within 16 KB: two one-offs of 9 KB in one tick go in two frames running, eight of 2.1 KB in two (seven,
    // then one), each with its state, none over maxBytes, the rate held; a state that takes more than b.bytes leaves it lets
    // a 9 KB one-off through in a beat; everything arrives, in order, and the client never speaks
    const rides = [];
    for (const [what, sizes, fat] of [['two of 9 KB', [9000, 9000], false], ['eight of 2.1 KB', Array(8).fill(2100), false], ['one of 9 KB beside an 8 KB state (over 16 KB together)', [9000], true]]) {
      const G = hubPage(ed), gg = hubGame(G), SG = G.E.Hub.join({ game: gg, score: () => 1, state: () => ({ a: 1, x: Math.round(SG.now * 100), pad: fat ? 'p'.repeat(8000) : '' }) });
      G.welcome({ mode: 'ghost', n: 2 }); SG.ready(); G.hub('start', { in: 3000 }); await G.play(gg, 60, 3.5);
      const g0 = G.sent('send').length, ok = sizes.map((n, i) => SG.send({ i, pad: 'z'.repeat(n) }));
      await G.play(gg, 60, 2); const fr = G.sent('send').slice(g0), withE = fr.map((m, j) => m.data.e ? j : -1).filter(j => j >= 0);
      const longest = Math.max(...fr.map(m => JSON.stringify(m.data).length)), Rv = hubPage(ed), rg2 = hubGame(Rv), SRv = Rv.E.Hub.join({ game: rg2 }), got = [];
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
    const W = hubPage(ed), wg = hubGame(W), SW = W.E.Hub.join({ game: wg, state: () => ({ i: 1 }) }); W.welcome({ mode: 'shared-world', n: 2, me: 1 }); SW.ready(); W.hub('start', { in: 3000 }); await W.play(wg, 60, 3.5);
    const w0 = W.sent('send').filter(m => m.data.h === 'm').length; let yes = 0, no = 0;
    for (let i = 0; i < 160; i++) (SW.send({ i }, { to: 0 }) ? yes++ : no++);
    const at = W.sent('send').filter(m => m.data.h === 'm').length - w0; await W.play(wg, 60, 3); const all2 = W.sent('send').filter(m => m.data.h === 'm');
    const order = all2.map(m => m.data.d.i), frames = W.sent('send').filter(m => m.data.h === 's' && m.to === 0).length;
    check(name('a shared world\'s one-offs: at once while the bucket keeps the next second of frames, then in order (64 wait at most); its frames go to the host'), at > 50 && at < 100 && yes === at + 64 && no === 160 - yes && all2.length === yes && order.every((v, i) => v === i) && !SW.stats.refused && frames > 150 && !W.warned().length,
      JSON.stringify({ at, yes, no, sent: all2.length, refused: SW.stats.refused, frames }));
    [P, R, W].forEach(done);
  }
  // 15. Track: exact at frame times, the midpoint, angles the short way, an area change holds the older frame, frames out
  // of order slot in and a repeat is dropped, carried on for ahead then held, lag the 90th percentile; view eases a late
  // frame's correction in over .1 s and snaps past snap
  {
    const Tr = P => new P.E.Hub.Track({ angles: ['f'], area: 'a', keep: 5 }), P = hubPage(ed), E2 = P.E;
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
    check(name('Track.view: a dot drawn at 60 Hz never steps back or past three frames\' travel when its frames stop for .45 s and come again; a jump past snap is not eased'), ok4 && before < 20 && after > 400, JSON.stringify({ min: Math.min(...d), max: Math.max(...d), slow: d.filter(x => x < step * .5).length, before, after }));
    done(P);
  }
  // 16. the card: answer() only with join's card, from the first card event until start; Enter held across ticks
  // answers once
  {
    const P = hubPage(ed), game = hubGame(P, { tick: ed === 'agent' }), S = game.S = P.E.Hub.join({ game, card: true });
    const N = hubPage(ed), S2 = N.E.Hub.join({});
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
    const P = hubPage(ed), game = hubGame(P), S = P.E.Hub.join({ game, state: () => ({ a: 1, x: 0 }) }), left = [], foo = [];
    S.on('leave', e => left.push(e)); S.on('foo', d => foo.push(d));
    P.welcome({ mode: 'ghost', n: 3 }); S.ready(); P.hub('start', { in: 3000 }); await P.play(game, 60, 3.2);
    for (let i = 0; i < 20; i++) { for (const from of [1, 2]) P.hub('message', { from, data: { h: 's', t: Math.round(S.now * 1000), n: i, d: { a: from === 2 ? 2 : 1, x: i } } }); await P.play(game, 60, 1 / 30); }
    const before = S.others(1).map(x => x.id).join(), anyArea = S.others().length;
    P.hub('leave', { id: 2, reason: 'left' }); P.hub('foo', { bar: 1 }); await P.play(game, 60, .1);
    const after = S.others().map(x => x.id).join();
    check(name('a leave: the seat\'s left set, its Track dropped, others() without it (others(area) by the frames\' area); an unknown event passes to AIHub.on'),
      before === '1' && anyArea === 2 && after === '1' && S.players[2].left === 'left' && S.track(2) === null && left.length === 1 && left[0].id === 2 && foo.length === 1 && foo[0].bar === 1, JSON.stringify({ before, anyArea, after, left, foo }));
    done(P);
    const H = hubPage(ed), hg = hubGame(H), SH = H.E.Hub.join({ game: hg, score: () => 5 }); H.welcome({ me: 1, host: 0 }); SH.ready(); H.hub('start', { in: 3000 }); await H.play(hg, 60, 4);
    H.hub('leave', { id: 0, reason: 'left' }); await H.play(hg, 60, 1.5); const res = SH.result({ score: 3 });
    check(name('the host leaving a parallel round changes nothing (progress goes on, the result is taken)'), res && SH.phase === 'play' && H.sent('progress').length >= 2 && H.sent('result').length === 1, JSON.stringify({ res, phase: SH.phase }));
    done(H);
  }
  // 20. a local round: the welcome at once, start .5 s after ready(), time-up at the limit, the end after the grace;
  // S.rng is E.Hub.rng's; nothing posted
  {
    const P = hubPage(ed, { search: '' }), game = hubGame(P), S = P.E.Hub.join({ game, score: () => 1, local: { seed: 7, limit: 10 } }), ev = [];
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
    const Q = hubPage(ed), qg = hubGame(Q), SQ = Q.E.Hub.join({ game: qg }), got = [];
    Q.welcome({ mode: 'shared-world', me: 1, host: 0 }); await Q.play(qg, 60, .2);
    Q.hub('message', { from: 0, data: { h: 'm', d: 1 } }); Q.hub('message', { from: 0, data: { h: 'm', d: 2 } });
    SQ.on('message', d => got.push(d)); Q.hub('message', { from: 0, data: { h: 'm', d: 3 } }); const sync = got.length;
    await Q.wait(10); Q.hub('message', { from: 0, data: { h: 'm', d: 4 } });
    check(name('events kept before a handler attached are delivered first, in order, then what came meanwhile (as the client does)'), sync === 0 && got.join() === '1,2,3,4', JSON.stringify({ sync, got }));
    done(Q);
    const P = hubPage(ed), game = hubGame(P, { tick: ed === 'agent' }), S = game.S = P.E.Hub.join({ game, stopOnEnd: false, state: () => ({ x: 1 }), rate: 20 });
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
    const P = hubPage(ed, { search: '' }), game = hubGame(P, { tick: ed === 'agent' }), S = game.S = P.E.Hub.join({ game, card: true, moreKeys: ['KeyT'], score: () => 1, local: { seed: 7, players: 3, card: 6 } });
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
    const O = hubPage(ed, { search: '' }), og = hubGame(O, { tick: ed === 'agent' }), SO = og.S = O.E.Hub.join({ game: og, card: true, moreKeys: ['KeyT'], local: { seed: 3, card: 6 } }), oc = [];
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
    const N = hubPage(ed, { search: '' }), ng = hubGame(N, { tick: ed === 'agent' }), SN = ng.S = N.E.Hub.join({ game: ng, score: () => 1, local: { seed: 7, players: 3, card: 6 } }), nc = [], ns = [];
    SN.on('card', e => nc.push(e)); SN.on('start', () => ns.push(+((N.T - n0) / 1000).toFixed(2)));
    await N.play(ng, 60, .2); const n0 = N.T; SN.ready(); await N.play(ng, 60, 1);
    check(name('a local round without join\'s card: no card event, the start .5 s after ready()'), !nc.length && ns.length === 1 && Math.abs(ns[0] - .5) <= .04 && !SN.answer('ready') && !N.posts.length, JSON.stringify({ cards: nc.length, start: ns }));
    done(N);
    // a server's copy (a shared world hosted by one more copy, no player): a card event comes, and it answers nothing
    const V = hubPage(ed), vg = hubGame(V, { tick: ed === 'agent' }), SV = vg.S = V.E.Hub.join({ game: vg, card: true, moreKeys: ['KeyT'] });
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
function hubWorlds(E, ed) {
  const name = s => `${ed}: E.HubWorld: ${s}`, J = JSON.stringify, near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, frames = (N, f) => N.sent.filter(m => m.kind === 'frame' && m.from === N.host.S.me).map(m => m.d).filter(f || (() => true)), items = N => N.sent.filter(m => m.kind === 'message' && m.from === N.host.S.me && m.d.e).flatMap(m => m.d.e);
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
async function hubWorldPages(ed) {
  const name = s => `${ed}: E.HubWorld on E.Hub: ${s}`, J = JSON.stringify;
  const page = (welcome, o = {}) => {
    const P = hubPage(ed, { modules: ['hub-world'], ...o.page }), c = { P, list: [], states: 0, steps: 0 };
    const game = c.game = hubGame(P, { tick: ed === 'agent', update: dt => { if (c.W && ed === 'agent') c.W.tick(dt); c.steps++; for (const t of c.list) if (c.W.host) t.x += 60 * dt; if (o.update) o.update(c); c.W.apply(dt); c.W.sweep(); } });
    const S = c.S = game.S = P.E.Hub.join({ game, modes: 'shared-world', world: b => c.W.world(b), state: b => (c.states++, c.W.state(b)), local: o.local });
    c.W = P.E.HubWorld.join(S, { game, kinds: { a: { list: () => c.list, born: t => t.x, make: (id, x) => ({ x }), pack: t => [Math.round(t.x * 10) / 10], lerp: [0], apply: (t, r) => { t.x = r[0]; } } }, input: { actions: ['jump', 'right'], of: () => game.input } });
    if (welcome) { P.welcome({ mode: 'shared-world', play: 'versus', ...welcome }); S.ready(); P.hub('start', { in: 3000 }); }
    return c;
  };
  const sends = (c, h) => c.P.sent('send').filter(m => !h || m.data.h === h), lines = [];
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
for (const [ed, file] of EDITIONS) { await hubs(ed); console.log(`\n${ed} edition: E.HubWorld, its copies on one wire (Node)`); hubWorlds(load(file, { console: { log() {}, warn() {}, error() {}, info() {} } }), ed); await hubWorldPages(ed); }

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
// the third-person kit's drawing (full edition): a footprint lifts a canopy over the tower under it, the decorate hook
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
    if (mode.cone && r.sightCone) r.sightCone({ x: 120, y: C - 16, z: 0, facing: Math.PI }, { range: 150, fov: .5, color: '#00ffff', alpha: 1, map: mode.cone === 'map' ? map : undefined });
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
// the x-ray (full edition): a hero behind a tall wall or a tall prop shows through it (a checker of its color in the
// 'dither' style, so it can be counted), not behind a cut-down wall or low grass; hides: true makes a low prop hide; the
// outline is on by default and outline: false leaves it out
const XRAY = () => {
  const E = My3D2dge, out = {}, mode = {}, T = 16, C = 3.5 * T, trans = E.style.trans;
  const map = new E.TileMap({ rows: ['.......', '.......', '.......', '.......', '.......', '.......', '.......'], legend: {}, types: { 2: { h: 48 }, 3: { h: 6 } } });
  const game = new E.Game({ canvas: 'screen', res: 'snes', view: 'iso', loop: false });
  const count = hex => { const c = game.screen.buf, d = c.getContext('2d').getImageData(0, 0, game.screen.W, game.screen.H).data, [R, G, B] = E.hex(hex); let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] === R && d[i + 1] === G && d[i + 2] === B) n++; return n; };
  game.start({ update() {}, draw(r) {
    r.sky(['#000', '#000']); map.drawFloor(r); map.queueWalls(r);
    r.actor(C, C, 0, (g, ox, oy) => E.px.rect(g, ox - 4, oy - 30, 8, 30, '#00ff00'), { xray: { color: '#ff00ff', outline: mode.ol } });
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
// the terrain drawn in the side view: chunks painted once, then only where a carve touched; its pixels on screen
const TERRAIN_DRAW = () => {
  const E = My3D2dge, game = new E.Game({ canvas: 'screen', res: 'snes', view: 'side', loop: false }), land = new E.Terrain({ w: 400, h: 200, chunk: 32, materials: [{ color: '#8a5a34', top: '#5aa040' }] }), out = {};
  land.fill((x, y) => y < 60 ? 1 : 0); game.view.scale = 1;
  game.start({ update() {}, draw(r) { r.sky(['#000', '#000']); land.draw(r); } }); game.focus(128, 0, 60);
  game.advance(1 / 60, { draw: true }); out.first = land.drawn; game.advance(1 / 60, { draw: true }); out.again = land.drawn;
  land.carve(130, 60, 10); game.advance(1 / 60, { draw: true }); out.carved = land.drawn;
  const d = game.screen.buf.getContext('2d').getImageData(0, 0, game.screen.W, game.screen.H).data; let lit = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 1] > 120 && d[i] < 140) lit++; out.lit = lit;
  return out;
};
// r.pick on a body drawn from its kept image (r.actor's every): the same box as on the frames it is redrawn, so where two
// bodies' boxes meet the answer holds from frame to frame. Its box is scanned through r.pick on a line across its middle
// and one down it, on the frame it is drawn and on the two its image is kept
const PICK_KEPT = () => {
  const E = My3D2dge, game = new E.Game({ canvas: 'screen', res: 'snes', view: 'iso', loop: false }), rig = new E.Humanoid({ size: .62 }), who = { name: 'body' };
  game.start({ update() {}, draw(r) { r.sky(['#000', '#000']); r.actor(60, 60, 0, (g, ox, oy) => rig.draw(g, ox, oy, r.view), { pick: who, every: 3, key: who }); } });
  game.follow({ x: 60, y: 60, z: 0 });
  const R = game.r, out = [];
  for (let f = 0; f < 6; f++) {
    game.advance(1 / 60, { draw: true });
    const [cx, cy] = R.w(60, 60, 0), xs = [], ys = [];
    for (let x = Math.round(cx) - 30; x <= Math.round(cx) + 30; x++) if (R.pick(x, Math.round(cy) - 8).includes(who)) xs.push(x);
    for (let y = Math.round(cy) - 40; y <= Math.round(cy) + 10; y++) if (R.pick(Math.round(cx), y).includes(who)) ys.push(y);
    out.push([xs[0], xs[xs.length - 1], ys[0], ys[ys.length - 1]].join(','));
  }
  return out;
};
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
  if (E.shapeInfo && E.SHAPES.barrel) { out.drawn = ['stool', ...out.cards.map(k => 'card-' + k)].filter(id => (E.shapeInfo(id, { view: E.VIEWS.iso }) || {}).pixels > 20); }
  out.level = !!(level && level.w); out.mossy = !!E.MATERIALS.mossy;
  console.warn = warn; return out;
};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
for (const [ed, file] of EDITIONS) {
  console.log(`\n${ed} edition (Chromium, virtual clock)`);
  const html = '<!doctype html><html><body style="margin:0"><canvas id="screen"></canvas><script>(' + CLOCK + ')()</script><script>' + engineSource(ed).replace(/<\/script/gi, '<\\/script') + '</script></body></html>';
  const run = async (fn, arg) => {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.setContent(html);
    let r; try { r = await page.evaluate(fn, arg); } catch (e) { await page.close(); throw new Error(e.message + (errors.length ? '\n  page errors: ' + errors.join(' | ') : '')); }
    await page.close();
    if (errors.length) check(`${ed}: no errors`, false, errors.join(' | '));
    return r;
  };
  const rates = {};
  for (const hz of [60, 90, 120, 144]) rates[hz] = await run(PLAY, hz);
  for (const hz of [60, 90, 120, 144]) console.log(`  ${String(hz).padStart(3)} Hz: steps per frame ${rates[hz].steps.join(',')}..., ${rates[hz].total} in 2.5 s, jump peak ${rates[hz].peak.toFixed(4)}, state ${rates[hz].state}`);
  for (const hz of [90, 120, 144]) check(`${ed}: the same state at ${hz} Hz as at 60 Hz`, rates[hz].state === rates[60].state, rates[hz].state + ' vs ' + rates[60].state);
  { // the mouse's chorded buttons, as Chromium sends them (a second button's press and release come as pointermoves):
    // right held to aim, a left click fires; either let go first, the other stays held
    const page = await browser.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); await page.setContent(html);
    const at = await page.evaluate(() => { const g = window.__g = new My3D2dge.Game({ canvas: 'screen', res: [320, 240], input: { ...My3D2dge.Input.DEFAULT, fire: ['Mouse0'], aim: ['Mouse2'] } }); g.start({ update() {}, draw() {} });
      const r = document.getElementById('screen').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await page.mouse.move(at[0], at[1]); const seen = [];
    for (const [f, b] of [['down', 'right'], ['down', 'left'], ['up', 'left'], ['down', 'left'], ['up', 'right'], ['up', 'left']]) { await page.mouse[f]({ button: b }); seen.push(await page.evaluate(() => ['fire', 'aim'].filter(a => __g.input.down(a)).join('+') || '-')); }
    await page.close();
    check(`${ed}: the mouse's chorded buttons: right held, a left click fires and lets go; right let go first, left stays held`, seen.join(' ') === 'aim fire+aim aim fire+aim fire -' && !errors.length, seen.join(' ') + ' ' + errors.join(' | '));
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
    check(`${ed}: the fonts draw letters they lack with the device's font (你好 lights ${r.han.n} pixels, ?? ${r.qq.n}); an Arabic line in a box ends at its right edge (x ${r.ar.x1} of 160)`, r.han.n > 2 * r.qq.n && r.w >= 20 && r.ar.n > 20 && r.ar.x1 >= 150 && r.ar.x1 <= 161 && r.ar.x0 > 20 && !errors.length, JSON.stringify(r) + ' ' + errors.join(' | '));
  }
  if (ed === 'full') {
    const T = {}; for (const hz of [60, 90, 120, 144]) T[hz] = await run(TIMELINE, hz);
    check(`${ed}: a script's waits and a tween give the same timeline at 60, 90, 120 and 144 Hz`, T[60].split(' ').length === 7 && [90, 120, 144].every(hz => T[hz] === T[60]), JSON.stringify(T));
    const B = {}, node = new Function('My3D2dge', 'return (' + BEATS + ')')(load('engine/my-3d2dge.js'))(60, true); for (const hz of [60, 90, 120, 144]) B[hz] = await run(BEATS, hz);
    check(`${ed}: the music clock: its beats, an at(), a synced song's pause, a tempo change and a layer on the same steps headless (Node) and in the browser at 60, 90, 120 and 144 Hz`, node.split(' ').length > 8 && [60, 90, 120, 144].every(hz => B[hz] === node), 'Node: ' + node + (B[60] !== node ? ' | 60 Hz: ' + B[60] : ''));
  }
  check(`${ed}: 60 Hz runs two steps a frame`, rates[60].steps.every(s => s === 2), rates[60].steps.join(','));
  check(`${ed}: 120 Hz runs one step a frame`, rates[120].steps.every(s => s === 1), rates[120].steps.join(','));
  check(`${ed}: every step is 1/120 s of real time, slow motion half that`, rates[60].dts.length === 2 && rates[60].dts.includes(1 / 120) && rates[60].dts.includes(1 / 240), rates[60].dts.join(', '));
  check(`${ed}: 2.5 s of real time at half speed for 0.5 s is 2.25 s of game time`, Math.abs(rates[60].time - 2.25) < 1e-9, String(rates[60].time));
  check(`${ed}: game.alpha is the part of a step left over`, rates[144].alpha >= 0 && rates[144].alpha < 1, String(rates[144].alpha));
  const R = await run(RULES);
  check(`${ed}: slow motion makes steps shorter, not fewer`, R.slow.steps === 20 && Math.abs(R.slow.dt - .3 / 120) < 1e-15, JSON.stringify(R.slow));
  check(`${ed}: above timeScale 1 a step is split so none is longer than 1/120 s`, R.fast.steps === 40 && R.fast.dt === 1 / 120, JSON.stringify(R.fast));
  check(`${ed}: at timeScale 0 input still ticks and game time stands still`, R.pressedAtZero && R.stillAtZero, JSON.stringify(R));
  check(`${ed}: paused, input still ticks (pause toggles back)`, R.unpaused);
  check(`${ed}: fps reads real time (10 frames a second reads 10)`, R.fps === 10 && Math.round(R.frameMs) === 100, 'fps ' + R.fps + ', frameMs ' + R.frameMs);
  check(`${ed}: audio.duck(on) is public`, R.duck);
  check(`${ed}: the first frame updates before it draws, even when it comes at once`, R.firstUpdates);
  const LF = await run(LIFE);
  check(`${ed}: dispose() removes the engine's listeners`, LF.before && !LF.after && LF.current, JSON.stringify(LF));
  check(`${ed}: loop: false waits for advance(), which runs fixed steps and draws when asked`, LF.idle && LF.steps === 120 && LF.ups === 120 && LF.draws === 1, JSON.stringify(LF));
  if (ed === 'full') {
    const S = await run(SHELL);
    console.log('  shell:', JSON.stringify(S));
    check(`${ed}: E.Shell's HUD shows the state it is given (the objective's distance and height, the prompt, the pips)`, /Steal it/.test(S.obj) && /20 m/.test(S.obj) && /ABOVE/.test(S.obj) && /Take/.test(S.prompt) && S.pips.join() === '3,1', JSON.stringify([S.obj, S.prompt, S.pips]));
    check(`${ed}: E.Shell's pause screen follows game.paused, with Resume, Settings, Controls, Full screen and Help, the HUD hidden`, S.pause === 'pause' && S.paused && S.buttons.join() === 'Resume,Settings,Controls,Full screen,Help' && S.focus === 'Resume' && S.hudHidden, JSON.stringify(S));
    check(`${ed}: E.Shell: the game's input moves the focus, confirm opens, cancel goes back, then resumes`, S.f1 === 'Settings' && S.f2 === 'Controls' && S.s1 === 'controls' && S.s2 === 'pause' && S.s3 === null && S.resumed, JSON.stringify(S));
    check(`${ed}: E.Shell holds the game's input back while a screen is open; a button's act reaches it`, S.heldBack === 0 && S.actPassed === 1 && /A/.test(S.results), JSON.stringify(S));
    check(`${ed}: E.Shell settings apply (reduce motion) and tell the game`, S.motion === true && S.still && S.saved === true && S.changed === 'motion', JSON.stringify(S));
    check(`${ed}: E.Shell toasts time out; dispose() takes it away`, S.toastOn && S.toastOff && S.gone, JSON.stringify(S));
  }
  const D = await run(DRAW3P);
  console.log('  third person:', JSON.stringify(Object.assign({}, D, { faces: D.faces.length })));
  check(`${ed}: r.marker: a diamond on screen, an arrow at the edge off it`, D.onScreen.inner > 10 && D.offScreen.n > 10 && D.offScreen.inner === 0, JSON.stringify([D.onScreen, D.offScreen]));
  if (ed === 'full') {
    check(`${ed}: types[id].decorate(face) is called for each face with its side, u0..u1, z1, at and quad, and paints it`, D.faces.length >= 4 && new Set(D.faces.map(f => f.side)).size >= 2 && D.faces.every(f => f.du === 16 && f.z1 === 60 && f.fns === 'functionfunction') && D.green > 20, JSON.stringify(D.faces.slice(0, 2)) + ' green ' + D.green);
    check(`${ed}: a footprint sorts a canopy over every block under it`, D.footprint > D.plain + 20, D.plain + ' -> ' + D.footprint);
    check(`${ed}: r.sightCone stops at a wall (with map)`, D.coneMap > 0 && D.coneMap < D.coneOpen / 4, D.coneOpen + ' -> ' + D.coneMap);
  }
  if (ed === 'full') {
    const X = await run(XRAY);
    console.log('  x-ray:', JSON.stringify(X));
    check(`${ed}: x-ray: a tall wall or a tall prop in front shows the hero through it; a cut-down wall or low grass doesn't`, X.tall > 20 && X.pillar > 20 && X.low === 0 && X.grass === 0, JSON.stringify(X));
    check(`${ed}: x-ray: hides: true makes a low prop hide; the outline is on by default, outline: false leaves it out`, X.grassHides > 0 && X.outline > 10 && X.noOutline === 0, JSON.stringify(X));
  }
  if (ed === 'full') {
    const PK = await run(PICK_KEPT);
    check(`${ed}: r.pick gives a body drawn from its kept image (every: 3) the same box as on the frames it is redrawn`, PK.length === 6 && PK.every(b => b === PK[0]) && !/undefined/.test(PK[0]), PK.join(' | '));
  }
  const TD = await run(TERRAIN_DRAW);
  check(`${ed}: terrain: the first draw paints the chunks on screen, the next none, a carve only the chunks it touched; it shows on screen`, TD.first > 4 && TD.again === 0 && TD.carved >= 1 && TD.carved <= 4 && TD.lit > 100, JSON.stringify(TD));
  const CODE = FENCED('docs/ASSETS.md').map(x => x.code), K = await run(CARD, CODE);
  console.log('  the asset card:', JSON.stringify(Object.assign({}, K, { warns: K.warns.length })));
  check(`${ed}: docs/ASSETS.md has its four examples (use, surfaces, an entry, worked entries)`, CODE.length === 4 && K.cards.length >= 6, CODE.length + ' blocks, ' + K.cards.length + ' worked entries');
  check(`${ed}: docs/ASSETS.md's examples keep what they add (E.SHAPES, E.MATERIALS) and build their maps`, K.stool && K.mossy && K.level, JSON.stringify(K));
  if (ed === 'full') {
    check(`${ed}: docs/ASSETS.md's examples draw without a warning: the shape, the solid, the sprite, the stool and every worked entry`, !K.warns.length && !K.still && K.withUse > 120 && K.solids >= 1 && K.icon && K.drawn.length === K.cards.length + 1, K.warns.join(' | ') + ' ' + JSON.stringify(K));
  } else check(`${ed}: docs/ASSETS.md's examples draw nothing and say so (r.shape, map.solid, E.shapeSprite are the full engine's)`, !K.still && !K.withUse && !K.solids && !K.icon && ['r.shape', 'map.solid', 'E.shapeSprite'].every(n => K.warns.some(w => w.includes(n))), K.warns.join(' | ') + ' ' + JSON.stringify(K));
  // the complete games among the examples (API.md's quick start): they start, take a start press and play, without errors
  for (const x of EXAMPLES.filter(x => /^\(\(\) => \{/.test(x.code.trim()) && (!x.editions || x.editions.includes(ed)))) {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const at = html.lastIndexOf('</body>');   // (the agent edition's header has a </body> of its own)
    await page.setContent(html.slice(0, at) + '<script>' + x.code.replace(/<\/script/gi, '<\\/script') + '</script>' + html.slice(at));
    const r = await page.evaluate(() => { let f = 0; const run = n => { for (let i = 0; i < n; i++) window.__frame(++f * 1000 / 60); };
      run(60); const g = My3D2dge.current; g.input.tap('start'); g.input.tap('confirm'); run(60); g.input.hold('right'); run(120); return { scene: g.sceneName, errors: g.errors.length }; });
    await page.close();
    check(`${ed}: ${x.file} example ${x.name} plays`, !errors.length && !r.errors, errors.join(' | ') + JSON.stringify(r));
  }
}
// the handoff package's template game: its headless test passes, and it plays in a browser without errors
if (existsSync(join(root, 'dist/handoff/game/test.mjs'))) {
  const t = spawnSync(process.execPath, [join(root, 'dist/handoff/game/test.mjs')], { encoding: 'utf8' });
  check('handoff: game/test.mjs passes', t.status === 0, (t.stdout + t.stderr).split('\n').filter(l => /FAIL|Error/.test(l)).join(' | '));
  const page = await browser.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(CLOCK); await page.goto(pathToFileURL(join(root, 'dist/handoff/game/index.html')).href);
  const snap = await page.evaluate(() => { let f = 0; const run = n => { for (let i = 0; i < n; i++) window.__frame(++f * 1000 / 60); };
    run(30); const g = My3D2dge.current; g.input.tap('start'); run(40); g.input.hold('right'); run(90); return g.debug.snapshot(); });
  await page.close();
  check('handoff: game/index.html plays in a browser', !errors.length && snap.scene === 'play', errors.join(' | ') + JSON.stringify(snap));
  // the asset card's tools run on the package alone (its engine and its copy of the store), as the card says
  const f = spawnSync(process.execPath, [join(root, 'dist/handoff/tools/asset-find.mjs'), 'graveyard urn', '--top', '3'], { encoding: 'utf8', cwd: join(root, 'dist/handoff') });
  check('handoff: docs/ASSETS.md is there and tools/asset-find.mjs finds a store entry', existsSync(join(root, 'dist/handoff/docs/ASSETS.md')) && f.status === 0 && /kenney-graveyard:urn-round/.test(f.stdout), (f.stdout + f.stderr).slice(0, 300));
  // the clip card's tools and its example run on the package alone (its engine, its copy of the clips), as the card says:
  // the example's headless test passes, the search finds a clip, a clip is said in words, and the page plays a clip
  const H = join(root, 'dist/handoff'), cl = spawnSync(process.execPath, [join(H, 'clips/test.mjs')], { encoding: 'utf8' });
  check('handoff: clips/test.mjs passes', cl.status === 0 && /all checks passed/.test(cl.stdout), (cl.stdout + cl.stderr).split('\n').filter(l => /FAIL|Error/.test(l)).join(' | ').slice(0, 600));
  const af = spawnSync(process.execPath, [join(H, 'tools/anim-find.mjs'), 'sit down', '--top', '3'], { encoding: 'utf8', cwd: H });
  check('handoff: docs/CLIPS.md is there and tools/anim-find.mjs finds a clip', existsSync(join(H, 'docs/CLIPS.md')) && af.status === 0 && /QUATERNIUS:Sitting_Enter/.test(af.stdout), (af.stdout + af.stderr).slice(0, 300));
  const st = spawnSync(process.execPath, [join(H, 'tools/anim-strip.mjs'), 'clips/moves.js', '--clips', 'Victory', '--no-png'], { encoding: 'utf8', cwd: H });
  check('handoff: tools/anim-strip.mjs says a clip of the example\'s set in words', st.status === 0 && /MOVES:Victory/.test(st.stdout) && /in the air/.test(st.stdout), (st.stdout + st.stderr).slice(0, 300));
  {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.addInitScript(CLOCK); await page.goto(pathToFileURL(join(H, 'clips/index.html')).href);
    const snap = await page.evaluate(() => { let f = 0; const run = n => { for (let i = 0; i < n; i++) window.__frame(++f * 1000 / 60); };
      run(40); const g = My3D2dge.current; g.input.tap('cheer'); run(30); return g.debug.snapshot(); });
    await page.close();
    check('handoff: clips/index.html plays a clip in a browser', !errors.length && snap.scene === 'play' && snap.clip === 'Victory' && snap.playing, errors.join(' | ') + JSON.stringify(snap));
  }
  // the genre kits, readable (kits/): every kit runs headless (kits/test.mjs: its slice plays and its proof gives the same
  // hash twice) and its page plays it in a browser at its deep link, as kits/README.md says
  const k = spawnSync(process.execPath, [join(root, 'dist/handoff/kits/test.mjs')], { encoding: 'utf8' });
  check('handoff: kits/test.mjs passes for every kit', k.status === 0 && /all \d+ kit\(s\) passed/.test(k.stdout), (k.stdout + k.stderr).split('\n').filter(l => /FAIL|Error/.test(l)).join(' | ').slice(0, 600));
  // (and every part its table names: #arcade/maze starts the slice there, or the part's own scene)
  // (the 2D kits' table: a 3D kit shares its slice's id, #platformer, and plays served: tools/kit3d-test.mjs, 3f)
  const table = readFileSync(join(root, 'dist/handoff/kits/README.md'), 'utf8').split(/^## 3D kits/m)[0], links = id => [...new Set([...table.matchAll(new RegExp('#' + id + '(/[a-z0-9]+)?(?=[,| ])', 'g'))].map(m => m[0]))];
  for (const id of readdirSync(join(root, 'dist/handoff/kits')).filter(f => f.endsWith('.html') && !f.startsWith('3d-')).map(f => f.slice(0, -5))) for (const link of links(id).length ? links(id) : ['#' + id]) {
    const page = await browser.newPage(), errors = [], part = link.split('/')[1];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.addInitScript(CLOCK); await page.goto(pathToFileURL(join(root, 'dist/handoff/kits', id + '.html')).href + link);
    const r = await page.evaluate(() => { let f = 0; for (let i = 0; i < 90; i++) window.__frame(++f * 1000 / 60); const g = My3D2dge.current; return { scene: g.sceneName, errors: g.errors.length }; }).catch(e => ({ thrown: e.message }));
    const want = part ? await page.evaluate(([id, part]) => { const s = __game.scenes[id]; return [id].concat(s && s.parts && s.parts[part] ? [s.parts[part]] : []); }, [id, part]).catch(() => [id]) : [id];
    await page.close();
    check(`handoff: kits/${id}.html${link} plays ${part ? 'that part' : 'its slice'} in a browser`, !errors.length && !r.thrown && !r.errors && (want.includes(r.scene) || (part && String(r.scene).startsWith(id + '-'))), errors.join(' | ') + JSON.stringify(r));   // (a part may be a scene of the slice's own: arcade-rocks)
  }
}
await browser.close();

console.log(failures.length ? `\nFAILED ${failures.length} of ${passed + failures.length}:\n  ${failures.join('\n  ')}` : `\nall ${passed} contract checks passed`);
process.exit(failures.length ? 1 : 0);
