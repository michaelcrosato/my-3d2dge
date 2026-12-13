/* =====================================================================================
 * MOVES PLAYGROUND, a Temporary lab (src/labs.json): every move the heroes learned in v0.122.0 to v0.143.0, switched
 * on at once and yours to play. No kit or game turns them on yet; this page is where to feel them in the hands.
 *   SIDE COURSE (E.Platformer, the side view): the acrobatics (a chain of jumps, a long jump, a backflip, a turn flip,
 *   a ground pound, a dive), the lively reactions (leaning on a wall, teetering, looking up, fidgeting, flailing in a
 *   long fall, a wall slide, the head), hands (pick up, carry, throw), stomps and twirls on slimes that knock you
 *   back, a ledge, a crumbling bridge, a pool, a rope, monkey bars, a swing hook and a shaft to wall-jump up.
 *   TOP-DOWN YARD (E.Mover, iso, three-quarter or overhead): the same jump family and a dive, hands, the lively
 *   reactions (a beam to balance on, a wall to lean on, running out of breath), swimming, a ledge to hang from and
 *   shimmy round, stomps and twirls, a raft and a lift that carry it, crates to push and pull, a rope to swing from,
 *   poles to climb and perch on, monkey bars and a zip line.
 * KEYS, side: arrows or WASD move, Z (or Space) jumps, X grabs and throws, Shift dives, E twirls; down crouches (in the
 *   air: a ground pound; at a run, then jump: a long jump; standing, then jump: a backflip); up at the hook swings.
 * KEYS, yard: WASD or arrows move, Space jumps, C crouches (in the air: a ground pound), J grabs and throws, L rolls
 *   (in the air: a dive), E twirls, F held pulls a crate, Shift sprints, V changes the view, [ and ] turn it.
 * Esc (a pad's Options) opens the menu: the other place, or back to the title. Deep links: #side, #yard. Every action
 * has a pad button and a touch button. The words on screen say what the hero just did, so a move can be checked.
 * ===================================================================================== */
(() => {
'use strict';
const E = My3D2dge, T = 16;
const game = new E.Game({ canvas: 'screen', res: 'snes', expand: true, view: 'side', bg: '#0b0a12',
  menu: { items: [['Side course', () => game.go('side')], ['Top-down yard', () => game.go('yard')], ['Title', () => game.go('title')]] } });
const sfx = name => game.audio.sfx(name);
const RIG = { size: 1, build: 'heroic', weapon: null, hair: 'ponytail', face: { eyes: 'big' }, colors: { cloth: '#3a8ad8', pants: '#2a3a5a', hair: '#e0a040', boot: '#4a3028' } };
const SLIME = { R: 7, mouth: true, colors: { dk: '#26703a', base: '#52c46a', lt: '#c8ffd0' } };

/* ---- the words on screen: what the hero just did (a word that rises) and what it is doing now ---- */
const feed = { word: '', t: 0, now: [], last: {} };
const say = w => { feed.word = w; feed.t = 1.3; };
const label = a => game.input.label(a);
// a state that turns on says its word once, and is listed while it lasts
const flag = (on, key, word) => { if (on && !feed.last[key]) say(word); feed.last[key] = !!on; if (on) feed.now.push(word); };
const TRICKS = { double: 'DOUBLE JUMP', triple: 'TRIPLE JUMP', long: 'LONG JUMP', backflip: 'BACKFLIP', turnflip: 'TURN FLIP', slam: 'GROUND POUND',
  dive: 'DIVE', slide: 'BELLY SLIDE', rollout: 'ROLL OUT', wallkick: 'WALL KICK' };
// the moves every hero has, read from its state each step (the side's Platformer and the yard's Mover share the names)
function watchCommon(h) {
  if (h.trick && h.trick !== feed.last.trick) say(TRICKS[h.trick] || h.trick.toUpperCase());
  feed.last.trick = h.trick;
  if (h.stomped) say(h.stompN > 1 ? 'STOMP x' + h.stompN : h.stomped === 'slam' ? 'POUND STOMP' : 'STOMP');
  if (h.twirled) say(h.twirled === 'jump' ? 'SPIN JUMP' : h.twirled === 'lift' ? 'TWIRL (LIFT)' : 'TWIRL');
  if (h.threw) say('THROW');
  flag(h.holding, 'holding', 'CARRYING');
  flag(h.hanging, 'hanging', 'HANGING FROM A LEDGE');
  flag(h.swimming, 'swimming', 'SWIMMING');
  flag(h.swinging, 'swinging', 'SWINGING');
  flag(h.teetering, 'teetering', 'TEETERING');
  flag(h.pushing, 'pushing', 'LEANING ON THE WALL');
  flag(h.falling > .5, 'falling', 'FLAILING');
  flag(h.downed || h.stun > 0, 'hurt', 'KNOCKED BACK');
  if (h.fidget && h.fidget !== feed.last.fidget) say(h.fidget.toUpperCase());
  feed.last.fidget = h.fidget; if (h.fidget) feed.now.push(h.fidget.toUpperCase());
}
// the place's name, what the hero does now, the word for what it just did, and the controls, flowed into rows that fit
// the screen (an upright phone is narrow); by touch the buttons name themselves, so the rows are left out
function hud(r, title, controls) {
  r.text(title, 4, 4, '#ffd27a', { outline: true });
  if (feed.now.length) r.text(E.font.wrap(feed.now.join(' · '), r.W - 8)[0], 4, 14, '#bfe2ff', { outline: true });
  if (feed.t > 0) r.text(feed.word, r.W / 2, Math.round(30 - (1.3 - feed.t) * 8), '#ffffff', { align: 'center', scale: feed.word.length * 12 > r.W ? 1 : 2, outline: true });
  if (/touch/.test(game.input.lastDevice || '')) return;
  const rows = [''];
  for (const c of controls) { const row = rows[rows.length - 1], next = row ? row + '   ' + c : c; if (row && E.font.width(next) > r.W - 8) rows.push(c); else rows[rows.length - 1] = next; }
  rows.forEach((l, i) => r.text(l, 4, r.H - 10 * (rows.length - i) - 2, '#d8d0e8', { outline: true }));
}
const signs = (r, list) => { for (const [x, y, z, s] of list) r.textAt(x, y, z, s, '#ffe6a8'); };

/* =====================================================================================
 * TITLE
 * ===================================================================================== */
let menu = null;
const title = {
  view: 'side', res: 'snes', input: 'PLATFORMER',
  enter() { menu = new E.Menu(game, ['SIDE COURSE', 'TOP-DOWN YARD'], { x: 'center', y: 112, onPick: i => game.go(i ? 'yard' : 'side') }); },
  update(dt) { menu.update(dt); },
  draw(r) {
    r.sky(['#151a36', '#2c2652', '#553260']);
    r.text('MOVES PLAYGROUND', r.W / 2, 34, '#ffd27a', { align: 'center', scale: E.font.width('MOVES PLAYGROUND') * 2 > r.W - 8 ? 1 : 2, outline: true });
    E.font.wrap('Every move the heroes learned in v0.122 to v0.143, switched on and yours to play.', r.W - 16)
      .forEach((l, i) => r.text(l, r.W / 2, 60 + 12 * i, '#e8e0f4', { align: 'center', outline: true }));
    menu.draw(r);
    r.text(E.versionLabel(), r.W / 2, r.H - 12, '#9a90b0', { align: 'center' });
  }
};

/* =====================================================================================
 * SIDE COURSE: E.Platformer with every move on. The course is painted on a grid (column, row from the bottom) and
 * turned into PlatformMap rows; the ground's top is row 3 (z 64).
 * ===================================================================================== */
const SW = 134, SH = 22, GROUND = 4, GZ = GROUND * T;
const SIDE_TYPES = {
  1: { style: 'ground', side: '#6a5034' }, 2: { style: 'stone', side: '#6a6488' }, 3: { kind: 'water', side: '#3a7ad8' },
  4: { kind: 'rope', side: '#c8a060' }, 5: { kind: 'bars', side: '#a8a8c0' }, 6: { crumble: .35, respawn: 2, style: 'brick', side: '#b07a4a' },
  7: { bounce: 470, style: 'bonus', side: '#e05a5a' }, 8: { style: 'wood', side: '#8a6a4a' } };
const SIDE_LEGEND = { '#': 1, S: 2, w: 3, r: 4, b: 5, x: 6, s: 7, '=': 8 };
function sideRows() {
  const g = Array.from({ length: SH }, () => Array(SW).fill('.'));
  const fill = (c0, c1, r0, r1, ch) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (r >= 0 && r < SH && c >= 0 && c < SW) g[r][c] = ch; };
  fill(0, SW - 1, 0, GROUND - 1, '#');                                  // the ground
  fill(0, 0, 0, SH - 1, 'S'); fill(SW - 1, SW - 1, 0, SH - 1, 'S');     // the two ends
  fill(22, 25, 4, 6, 'S');                                              // JUMPS: a pedestal to teeter on
  fill(32, 40, 4, 8, 'S');                                              // LEDGE: a wall 80 high to catch the top of
  fill(41, 50, 8, 8, 'x');                                              // POUND: a bridge that gives way...
  fill(51, 55, 4, 8, 'S');                                              // ...to a block, and a drop to the slimes
  fill(74, 89, 1, 3, 'w');                                              // SWIM: the pool
  fill(93, 106, 1, 3, '.');                                             // BARS: a dry pit under monkey bars...
  fill(92, 107, 8, 8, 'b');
  fill(90, 92, 13, 13, '='); fill(91, 91, 5, 12, 'r');                  // ...and a rope down from a beam
  fill(110, 120, 1, 3, '.');                                            // SWING: a wider pit under the hook
  fill(123, 124, 4, 17, 'S'); fill(129, 130, 4, 19, 'S');               // WALL JUMP: a shaft...
  fill(126, 126, 3, 3, 's');                                            // ...with a spring at its foot
  return g.reverse().map(row => row.join(''));
}
// (signs a little over the ground: the side view draws 1.5 pixels a unit, so a tall one would sit off the screen)
const SIDE_SIGNS = [[12 * T, 0, 112, 'JUMPS'], [30 * T, 0, 112, 'LEDGE'], [46 * T, 0, 160, 'POUND IT'], [64 * T, 0, 112, 'CARRY · STOMP · TWIRL'],
  [81 * T, 0, 104, 'SWIM'], [96 * T, 0, 112, 'ROPE · BARS'], [112 * T, 0, 112, 'SWING (UP)'], [126 * T + 8, 0, 112, 'WALL JUMP']];
let level, hero, rig, crates, goons, hook, swingCool = 0;
const side = {
  view: 'side', res: 'snes', pausable: true, touch: { buttons: ['jump', 'attack', 'dash', 'twirl'], labels: { attack: 'GRAB', dash: 'DIVE' } },
  input: (({ skill, ...k }) => Object.assign(k, { twirl: ['KeyE', 'KeyV', 'Mouse2', 'Pad3'] }))(E.Input.PLATFORMER),
  enter() {
    level = new E.PlatformMap({ rows: sideRows(), legend: SIDE_LEGEND, types: SIDE_TYPES });
    hero = new E.Platformer({ x: 4 * T, z: GZ, w: 9, h: 28, run: 100, jump: 300, crouch: true, ledge: true, wallJump: true, acrobatics: true, lively: true, grab: true });
    rig = new E.Humanoid(RIG);
    crates = [58, 61].map(c => ({ x: c * T + 8, z: GZ, w: 12, h: 12, vx: 0, vz: 0 }));
    goons = [[1040, 26], [1120, -32]].map(([x, vx]) => ({ x, z: GZ, w: 14, h: 12, vx, x0: 63 * T, x1: 73 * T, home: x, dead: 0, spin: 0, kick: 0, blob: new E.Blob(SLIME) }));
    hook = { x: 115 * T + 8, z: 12 * T + 8 };
    game.cam.bounds = v => level.bounds(v); game.follow(hero, { z: 24, lead: 20 });
    feed.last = {}; say('SIDE COURSE');
  },
  exit() { game.cam.bounds = null; },
  update(dt) {
    const I = game.input; feed.t = Math.max(0, feed.t - dt); feed.now = [];
    level.update(dt);                                                    // crumbling tiles, and their return
    for (const g of goons) {                                             // the slimes walk their beat
      if (g.dead > 0) { g.dead -= dt; if (g.dead <= 0) Object.assign(g, { x: g.home, spin: 0 }); continue; }
      if (g.spin > 0) { g.spin -= dt; g.x = Math.max(g.x0, Math.min(g.x1, g.x + g.kick * dt)); g.kick *= Math.max(0, 1 - 3 * dt); }
      else { g.x += g.vx * dt; if (g.x < g.x0 || g.x > g.x1) { g.vx = -g.vx; g.x = Math.max(g.x0, Math.min(g.x1, g.x)); } }
      g.blob.update(dt, { walk: g.spin > 0 ? 0 : 1, squash: g.spin > 0 ? .3 : 0, look: [Math.sign(hero.x - g.x), 0], squint: g.spin > 0 });
    }
    if (I.pressed('attack')) {                                           // hands: throw what it holds, or take the nearest crate
      if (hero.holding) { hero.toss(I.down('up') ? { up: true } : undefined); sfx('whoosh'); }
      else for (const c of crates.slice().sort((a, b) => Math.abs(a.x - hero.x) - Math.abs(b.x - hero.x))) if (hero.take(c)) { sfx('pickup'); break; }
    }
    swingCool = Math.max(0, swingCool - dt);                             // the hook: up in the air near it takes hold
    if (!hero.swinging && !hero.onGround && swingCool <= 0 && I.down('up') && Math.hypot(hero.x - hook.x, hero.z + hero.h - hook.z) < 110) hero.swingFrom(hook.x, hook.z);
    if (hero.swinging) swingCool = .35;
    hero.update(dt, level, I, crates);
    for (const c of crates) if (!c.heldBy) {                             // the crates' fall and flight are the page's
      c.vz = Math.max(-520, c.vz - 900 * dt); if (c.onGround) c.vx *= Math.max(0, 1 - 10 * dt);
      level.move(c, dt);
      if (c.thrown) { for (const g of goons) if (g.dead <= 0 && E.overlapBox(c, g)) squash(g); if (c.onGround) c.thrown = null; }
    }
    for (const g of goons) if (g.dead <= 0) {                            // a stomp, a twirl, or the slime's knock
      if (hero.stomp(g)) squash(g);
      else if (hero.twirlHit(g)) { g.spin = 1.2; g.kick = Math.sign(g.x - hero.x || 1) * 140; sfx('swing'); }
      else if (g.spin <= 0 && !hero.invulnerable && !hero.twirling && E.overlapBox(hero, g)) { hero.knock(g); sfx('hurt'); }
    }
    rig.update(dt, hero.rigState());
    watchCommon(hero);
    flag(hero.onRope, 'onRope', 'ON THE ROPE'); flag(hero.onBars, 'onBars', 'MONKEY BARS'); flag(hero.wallSliding, 'wallSliding', 'WALL SLIDE');
    flag(hero.crouching, 'crouching', 'CROUCHING'); flag(hero.looking, 'looking', 'LOOKING UP');
    if (hero.landedHard) say('HARD LANDING');
  },
  draw(r) {
    r.sky(['#151a36', '#2c2652', '#553260']);
    level.draw(r);
    signs(r, SIDE_SIGNS);
    r.queue(hook.x, 0, hook.z, g => { const [x, y] = r.w(hook.x, 0, hook.z); E.px.disc(g, x, y, 3, '#e8e8f0'); E.px.disc(g, x, y, 1.5, '#5a5a70'); });
    if (hero.swinging) { const S = hero.swinging; r.overlay(g => { const a = r.w(S.x, 0, S.z), b = r.w(hero.x, 0, hero.z + hero.h); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); }); }
    for (const c of crates) r.queue(c.x, 0, c.z, g => crateSide(r, g, c));
    for (const gn of goons) if (gn.dead <= 0) r.actor(gn.x, 0, gn.z, (g, ox, oy) => gn.blob.draw(g, ox, oy, r.view));
    r.actor(hero.x, 0, hero.z, (g, ox, oy) => rig.draw(g, ox, oy, r.view), { alpha: hero.invulnerable && !hero.downed ? .6 : 1 });
    level.drawWater(r);
    hud(r, 'SIDE COURSE', [label('jump') + ' jump', label('attack') + ' grab/throw', label('dash') + ' dive', label('twirl') + ' twirl',
      label('down') + ' crouch (air: pound)', label('up') + ' at the hook: swing', label('pause') + ' menu']);
  }
};
const squash = g => { g.dead = 2; sfx('stomp'); };
function crateSide(r, g, c) {
  const [x0, y0] = r.w(c.x - c.w / 2, 0, c.z + c.h), [x1, y1] = r.w(c.x + c.w / 2, 0, c.z);
  const X = Math.round(x0), Y = Math.round(y0), W = Math.round(x1 - x0), H = Math.round(y1 - y0);
  g.fillStyle = '#b08040'; g.fillRect(X, Y, W, H);
  g.fillStyle = '#6e4a22'; g.fillRect(X, Y, W, 1); g.fillRect(X, Y + H - 1, W, 1); g.fillRect(X, Y, 1, H); g.fillRect(X + W - 1, Y, 1, H);
  for (let i = 1; i < W - 1; i++) g.fillRect(X + i, Y + Math.round(i * (H - 1) / (W - 1)), 1, 1);
}

/* =====================================================================================
 * TOP-DOWN YARD: E.Mover with every move on, in a walled yard (36 x 28 cells, north at the top). The page draws
 * what the engine leaves to a game: the poles, the bars and the zip line with their posts, and the rope's frame.
 * ===================================================================================== */
const YW = 36, YH = 28;
const YARD_TYPES = {
  1: { h: 64, top: '#3a3448', side: '#5a5068', face: 'stone', roof: 'plain', cut: true, cutH: 6 },   // the yard's wall (low on the camera's side)
  2: { h: 16, top: '#8a7a5a', side: '#6a5a40', face: 'stone' },                    // knee-high blocks
  3: { h: 52, top: '#76689a', side: '#544870', face: 'brick' },                    // ledges to hang from
  4: { h: 100, top: '#6a5a7a', side: '#4a3a5a', face: 'stone' },                   // the tower
  5: { h: 24, top: '#a08060', side: '#705030', face: 'timber' } };                 // a beam one cell wide
const YARD_LEGEND = { '#': 1, k: 2, L: 3, H: 4, b: 5, '~': { floor: 'water', block: true }, ',': { floor: 'sand' }, '@': 'hero' };
function yardRows() {
  const g = Array.from({ length: YH }, () => Array(YW).fill('.'));
  const fill = (c0, r0, c1, r1, ch) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (r >= 0 && r < YH && c >= 0 && c < YW) g[r][c] = ch; };
  fill(1, 1, 14, 12, ','); fill(2, 2, 13, 11, '~');                     // the pond and its shore (north-west)
  fill(4, 12, 12, 19, ','); fill(6, 12, 10, 18, '~');                   // a channel south of it, to swing across
  fill(17, 2, 21, 5, 'L');                                              // a ledge to catch (52 high)
  fill(27, 2, 33, 6, 'H');                                              // the tower (100): the lift goes up, the zip line comes down
  fill(14, 20, 23, 20, 'b');                                            // the beam
  fill(25, 17, 26, 17, 'k'); fill(13, 23, 13, 24, 'k');                 // knee-high blocks to vault
  fill(17, 25, 19, 26, 'L');                                            // a ledge by the crates
  fill(0, 0, YW - 1, 0, '#'); fill(0, YH - 1, YW - 1, YH - 1, '#'); fill(0, 0, 0, YH - 1, '#'); fill(YW - 1, 0, YW - 1, YH - 1, '#');
  g[18][16] = '@';                                                      // the start: in the open, between the poles and the beam
  return g.map(row => row.join(''));
}
const C = n => n * T + 8;   // a cell's middle
const POLES = [{ x: C(18), y: C(15), z: 0, h: 48, r: 2 }, { x: C(21), y: C(15), z: 0, h: 64, r: 2 }, { x: C(24), y: C(15), z: 0, h: 80, r: 2 }];
const RAILS = [{ x: C(14), y: C(6), z: 50, x2: C(1), y2: C(6), z2: 50 },                   // monkey bars over the pond
  { x: C(30), y: C(5), z: 150, x2: C(30), y2: C(25), z2: 34, slide: true }];               // the zip line off the tower
const PIV = { x: C(8), y: C(15), z: 140 };   // the rope's top, over the channel
const YARD_SIGNS = [[C(7), C(6), 76, 'MONKEY BARS'], [C(7), C(9), 18, 'RAFT'], [C(8), C(15), 156, 'ROPE SWING'], [C(19), C(6), 64, 'LEDGE: RUN AND JUMP'],
  [C(25), C(7), 28, 'LIFT'], [C(30), C(12), 134, 'ZIP LINE'], [C(21), C(16), 96, 'POLES'], [C(18), C(21), 36, 'BEAM'],
  [C(23), C(22), 34, 'CRATES: PUSH, PULL'], [C(7), C(21), 30, 'SLIMES · POTS']];
E.SHAPES.raft = { parts: [['box', 'oak', [0, 0, 0], [40, 30, 4]]] };
E.SHAPES.lift = { parts: [['box', 'iron', [0, 0, 0], [30, 30, 6]]] };
let map, mover, yrig, raft, lift, pots, slimes, yt = 0, yswingCool = 0;
// the lift: two seconds at the foot, two going up, two at the top, two coming down
const ease = u => u * u * (3 - 2 * u), liftZ = t => { const p = t % 8; return 94 * (p < 2 ? 0 : p < 4 ? ease((p - 2) / 2) : p < 6 ? 1 : 1 - ease((p - 6) / 2)); };
const yard = {
  view: 'iso', views: ['iso', 'threequarter', 'overhead'], res: 'ps1', pausable: true, camera: { zoom: [.75, 2], rotate: true, tall: 1.4 },
  touch: { buttons: ['jump', 'crouch', 'attack', 'twirl', 'dodge', 'pull'], labels: { attack: 'GRAB', dodge: 'ROLL' } },
  input: (({ interact, use, map: m, block, ...k }) => Object.assign(k, { twirl: ['KeyE', 'Mouse2', 'Pad3'], pull: ['KeyF', 'KeyK', 'Pad4'], view: ['KeyV', 'Pad8'],
    turnl: ['BracketLeft'], turnr: ['BracketRight'] }))(E.Input.THIRDPERSON),
  enter() {
    map = new E.TileMap({ rows: yardRows(), legend: YARD_LEGEND, types: YARD_TYPES,
      floorTex: (x, y, tag) => tag === 'water' ? E.tex.water(x, y) : tag === 'sand' ? E.tex.dirt(x, y) : E.tex.grass(x, y) });
    const at = map.find('hero');
    mover = new E.Mover({ x: at.x, y: at.y, r: 5, acrobatics: true, grab: true, lively: true, swim: true, ledge: true, shove: true, staminaMax: 100, poles: POLES, rails: RAILS });
    yrig = new E.Humanoid(RIG);
    raft = map.solid('raft', C(7), C(9), 0); lift = map.solid('lift', C(26) - 8, C(4), 0);
    for (const [cx, cy] of [[20, 23], [23, 22], [26, 24]]) map.solid('crate', C(cx), C(cy), 0, { scale: 1.6 }).pushable = true;
    pots = [[3, 24], [6, 25], [10, 25]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 5, gravity: 700, friction: 6 }), { h: 10, home: [C(cx), C(cy)], gone: 0 }));
    slimes = [[4, 21], [8, 23], [11, 21]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 6, gravity: 700, friction: 5 }),
      { h: 12, home: [C(cx), C(cy)], hop: Math.random(), dead: 0, dizzy: 0, blob: new E.Blob(SLIME) }));
    yt = 0; game.follow(mover, { z: 16 });
    feed.last = {}; say('TOP-DOWN YARD');
  },
  update(dt) {
    const I = game.input; yt += dt; feed.t = Math.max(0, feed.t - dt); feed.now = [];
    if (I.pressed('view')) game.nextView();
    if (I.pressed('turnl')) game.rotateView(-45); if (I.pressed('turnr')) game.rotateView(45);
    map.moveSolid(raft, C(7) + 56 * Math.sin(yt * .45), raft.py, 0);   // before the bodies: what stands on them goes with them
    map.moveSolid(lift, lift.px, lift.py, liftZ(yt));
    for (const s of slimes) {                                           // the slimes hop about their pen
      if (s.dead > 0) { s.dead -= dt; if (s.dead <= 0) Object.assign(s, { x: s.home[0], y: s.home[1], z: 0, vx: 0, vy: 0, vz: 0, dizzy: 0 }); continue; }
      if (s.heldBy) { s.blob.update(dt, { squash: .2, squint: true }); continue; }
      s.dizzy = Math.max(0, s.dizzy - dt); s.hop -= dt;
      if (s.hop <= 0 && s.onGround && s.dizzy <= 0) {
        const a = Math.random() * Math.PI * 2, back = Math.hypot(s.x - s.home[0], s.y - s.home[1]) > 40 ? Math.atan2(s.home[1] - s.y, s.home[0] - s.x) : a;
        s.vx = Math.cos(back) * 40; s.vy = Math.sin(back) * 40; s.jump(150); s.hop = 1 + Math.random() * 1.5;
      }
      s.update(dt, map);
      if (s.thrown && s.landed) s.thrown = null;
      s.blob.update(dt, { walk: s.onGround ? 0 : 1, squash: s.landed ? -.4 : 0, squint: s.dizzy > 0, look: [Math.sign(mover.x - s.x), Math.sign(mover.y - s.y)] });
    }
    if (I.pressed('attack')) {                                          // hands: throw what it holds, or take the nearest pot or dizzy slime
      if (mover.holding) { mover.toss(); sfx('whoosh'); }
      else {
        const near = [...pots.filter(p => !p.gone), ...slimes.filter(s => s.dead <= 0 && s.dizzy > 0)].sort((a, b) => Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y));
        for (const t of near) if (mover.take(t)) { sfx('pickup'); break; }
      }
    }
    if (I.pressed('dodge')) { if (mover.onGround) mover.dodge(); else mover.dive(); }   // a roll on the ground, a dive in the air
    yswingCool = Math.max(0, yswingCool - dt);                          // the rope: in the air under its top, it takes hold
    if (!mover.swinging && !mover.onGround && yswingCool <= 0) {
      const d = Math.hypot(mover.x - PIV.x, mover.y - PIV.y), hz = mover.z + 33;
      if (d < 24 && hz > PIV.z - 110 && hz < PIV.z - 20) mover.swingFrom(PIV.x, PIV.y, PIV.z);
    }
    if (mover.swinging) yswingCool = .4;
    mover.update(dt, map, I);
    if (mover.inHazard) mover.respawn();
    for (const p of pots) {                                             // pots: carried, thrown, broken, back again
      if (p.gone > 0) { p.gone -= dt; if (p.gone <= 0) Object.assign(p, { x: p.home[0], y: p.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null }); continue; }
      if (p.heldBy) continue;
      p.update(dt, map);
      if (p.thrown) {
        for (const s of slimes) if (s.dead <= 0 && Math.hypot(p.x - s.x, p.y - s.y) < 11 && Math.abs(p.z - s.z) < 14) { s.dead = 2; p.gone = 2; sfx('stomp'); }
        if (p.landed && p.gone <= 0) { p.gone = 2; sfx('bump'); }
      }
    }
    for (const s of slimes) if (s.dead <= 0 && !s.heldBy) {             // a stomp, a twirl, or the slime's knock
      if (mover.stomp(s)) { s.dead = 2; sfx('stomp'); }
      else if (mover.twirlHit(s)) { const a = Math.atan2(s.y - mover.y, s.x - mover.x); s.vx = Math.cos(a) * 120; s.vy = Math.sin(a) * 120; s.jump(170); s.dizzy = 3; sfx('swing'); }
      else if (s.dizzy <= 0 && !mover.invulnerable && !mover.twirling && Math.hypot(mover.x - s.x, mover.y - s.y) < mover.r + s.r && Math.abs(mover.z - s.z) < 12) { mover.knock(s); sfx('hurt'); }
    }
    yrig.update(dt, mover.rigState());
    watchCommon(mover);
    const m = mover;
    flag(m.onPole && !m.perched, 'onPole', 'CLIMBING A POLE'); flag(m.perched, 'perched', 'PERCHED');
    flag(m.onRail && !m.onRail.slide, 'onRail', 'MONKEY BARS'); flag(m.onRail && m.onRail.slide, 'onLine', 'ZIP LINE');
    flag(m.riding === raft, 'raft', 'ON THE RAFT'); flag(m.riding === lift, 'lift', 'ON THE LIFT');
    flag(m.shoving && !m.pulling, 'shoving', 'PUSHING A CRATE'); flag(m.pulling, 'pulling', 'PULLING A CRATE');
    flag(m.balancing, 'balancing', 'BALANCING'); flag(m.panting, 'panting', 'OUT OF BREATH');
  },
  draw(r) {
    map.drawFloor(r); map.queueWalls(r);
    for (const s of map.solids) r.shape(s.shape, s.px, s.py, s.z, s.o);
    for (const p of POLES) r.queue(p.x, p.y, p.z, g => r.box(g, p.x - 2, p.y - 2, p.z, p.x + 2, p.y + 2, p.z + p.h, '#e0bc78', '#8a6a3a'));
    for (const R of RAILS) drawRail(r, R);
    drawFrame(r);
    for (const p of pots) if (p.gone <= 0) r.shape('pot', p.x, p.y, p.z);
    for (const s of slimes) if (s.dead <= 0) r.actor(s.x, s.y, s.z, (g, ox, oy) => s.blob.draw(g, ox, oy, r.view));
    r.actor(mover.x, mover.y, mover.z, (g, ox, oy) => yrig.draw(g, ox, oy, r.view), { xray: { actors: true }, alpha: mover.invulnerable && !mover.downed ? .6 : 1 });
    if (mover.swinging) {                                               // the rope, from its top to the hand
      const S = mover.swinging, h = yrig.hand('R'), H = h ? (Array.isArray(h) ? h : [h.x, h.y, h.z]) : [mover.x, mover.y, mover.z + 33];
      r.overlay(g => { const a = r.w(S.x, S.y, S.z), b = r.w(H[0], H[1], H[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); });
    }
    signs(r, YARD_SIGNS);
    hud(r, 'TOP-DOWN YARD', [label('jump') + ' jump', label('crouch') + ' crouch (air: pound)', label('attack') + ' grab/throw', label('dodge') + ' roll/dive',
      label('twirl') + ' twirl', label('pull') + ' hold: pull', label('sprint') + ' sprint', label('view') + ' view', label('pause') + ' menu']);
    if (mover.stamina < mover.staminaMax) r.overlay(g => E.ui.bar(g, r.W - 54, 6, 48, 4, mover.stamina / mover.staminaMax, mover.panting ? '#e05a4a' : '#7ad870'));
  }
};
const post = (r, x, y, z0, z1) => r.queue(x, y, z0, g => r.box(g, x - 2, y - 2, z0, x + 2, y + 2, z1, '#8a7a68', '#5a4a3a'));
// a rail or a line: in short pieces, each sorted where it is; bars are two rails and their rungs, a zip line one cable
function drawRail(r, R) {
  const N = 12, P = t => [R.x + (R.x2 - R.x) * t, R.y + (R.y2 - R.y) * t, R.z + (R.z2 - R.z) * t];
  const len = Math.hypot(R.x2 - R.x, R.y2 - R.y) || 1, nx = -(R.y2 - R.y) / len * 3, ny = (R.x2 - R.x) / len * 3;
  for (let i = 0; i < N; i++) {
    const A = P(i / N), B = P((i + 1) / N), M = P((i + .5) / N);
    r.queue(M[0], M[1], M[2], g => {
      if (R.slide) { const a = r.w(...A), b = r.w(...B); E.px.line(g, a[0], a[1], b[0], b[1], '#dcdcec'); return; }
      for (const s of [-1, 1]) { const a = r.w(A[0] + nx * s, A[1] + ny * s, A[2]), b = r.w(B[0] + nx * s, B[1] + ny * s, B[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#b8a890'); }
      const a = r.w(A[0] - nx, A[1] - ny, A[2]), b = r.w(A[0] + nx, A[1] + ny, A[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#8a7a68');
    });
  }
  post(r, R.x, R.y, map.heightAt(R.x, R.y), R.z + 4); post(r, R.x2, R.y2, map.heightAt(R.x2, R.y2), R.z2 + 4);
}
// the rope's frame over the channel: two posts, a crossbar, and the rope with its ring (to the hand while it swings)
function drawFrame(r) {
  const xa = C(4), xb = C(12), y = PIV.y, z = PIV.z;
  post(r, xa, y, 0, z + 4); post(r, xb, y, 0, z + 4);
  r.queue(PIV.x, y, z, g => { const a = r.w(xa, y, z + 2), b = r.w(xb, y, z + 2); E.px.line(g, a[0], a[1], b[0], b[1], '#8a7a68'); });
  if (!mover.swinging) r.queue(PIV.x, y, z - 60, g => { const a = r.w(PIV.x, y, z), b = r.w(PIV.x, y, z - 70); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); E.px.disc(g, b[0], b[1] + 2, 2, '#e8c860'); });
}

// the deep links: #side and #yard, at the start and when the address changes (there is no location in Node, headless)
const placeOf = hash => /^#yard/.test(hash) ? 'yard' : /^#side/.test(hash) ? 'side' : null;
game.start({ scene: (globalThis.location && placeOf(globalThis.location.hash)) || 'title', scenes: { title, side, yard } });
if (globalThis.addEventListener && globalThis.location) addEventListener('hashchange', () => { const p = placeOf(location.hash); if (p) game.go(p); });
// for a test or a console: the game and what each place holds (__moves.side.hero, __moves.yard.mover); a test steps it
// with game.advance(1 / 120) and drives it with game.input.hold and tap, as the browser check of this page did
globalThis.__moves = { game, get side() { return { hero, level, crates, goons, hook }; }, get yard() { return { mover, map, raft, lift, pots, slimes }; } };
})();
