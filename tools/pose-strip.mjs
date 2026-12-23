// The pose strip: an action of the engine's, or a state told step by step, played on one figure or on two, from several
// sides, its moments laid side by side on one picture and drawn by the engine's own renderer. A move is judged here first: is
// there a wind-up, do the hands meet what they hold, do the feet stay where they stand, does it read turned any way and at the
// size a player sees it. (Then as a player meets it: tools/filmstrip.mjs, at its station in the playground and in a depth.)
// Usage: node tools/pose-strip.mjs <action,action,... | spec.js> [options]
//   node tools/pose-strip.mjs wave,climbUp,takedown          the engine's own, by name (E.ACTIONS): what one needs (a ledge,
//                                                            a door, a body to take down) is put before him
//   node tools/pose-strip.mjs my-moves.js --only heave --view all --measure
// THE PICTURE
//   --view iso        iso, threequarter, topdown, brawler (the ground views) or side; several with commas; all: the ground's four
//   --sides 4         how many ways he faces, evenly round, east first (from the side 2: east and west); --turn 45 turns them all
//   --frames 12       the moments, evenly from the first to the last; --span .2:.6 of those seconds alone; --at 0,.12,.3 these
//   --hold .2         seconds to go on after the action is over: how it lets go
//   --scale 3         pixels for one of the game's (fewer where he travels far); --zoom 1.25 the game's own zoom; --wide 2560
//                     the most a picture is across (the moments go on in a second line)
//   --no-real         without the small row under each: the same moments at the size the game shows them. Judge by that one
//   --out file.png    check-output/pose-strip/<name>.png without it. Several views, and more than one look takes in at its full
//                     size, are files of their own beside it (-iso, -topdown, -iso-2)
// THE FIGURES
//   --hero wanderer   his dress: wanderer (Emberdeep's, out of 20-hero.js) or plain (the engine's own figure); or another hero in
//                     his own body, out of the built page (--page examples/emberdeep.html): codex, dan, or a new one's id
//   --size 1.5 --build heroic --weapon staff     his (--weapon none: empty hands); --rig '{"armor":true}' any other of
//                     E.Humanoid's options
//   --foe husk        the other one's, where a move has two: husk (bones), guard, plain, wanderer; --foe-size, --foe-build,
//                     --foe-weapon, --foe-rig as his
//   --as game         what the figures are told beside the move: game (nothing, as Emberdeep's are) or yard (gait and frame on,
//                     as the engine's bodies and the playground's new version have them: the natural walk, planted feet)
// WHAT IT MEASURES
//   --measure         a line a sixtieth of a second, of the first side: how far each hand is from the point a contact has it on
//                     (in brackets on its way there and home), how far each foot that stands has slid since it came down (- in
//                     the air), in world units, and the other one's; then the worst of each, and when. ... : as the line before
// A SPEC is a plain script, run in the page after the engine: it adds what it needs to E.ACTIONS and sets LAB, a list of
//   { name        the entry of E.ACTIONS it plays; or only a name, where state, run or mover says what he does (title: another)
//     opts        that action's options, or (hero, other, a, map) => them (a: the way he faces)
//     seconds     how long, where no action says;  z: how high he starts;  hero: his E.Humanoid options, over the dress
//     before      words of his state until it begins ({ down: 1 }: from the floor)
//     state       words told all through, or (t, e) => those of that moment
//     other       { gap: 14 ahead of him, facing: Math.PI from his own way, rig, r, h, after: 1 (how far down it is once it is
//                 over), state }
//     wall 24, block 12, seat 0, drop 8     how far ahead of him its face, its near side, its middle, the edge of the top he
//                 stands on; or { at, h, wide, deep }. Solids of the map: map.ledge and map.drop find them
//     fixture     ['door', along, { opens: 1 }]: one of E.FIXTURES before him, along: how far along it he stands
//     mover       true, or E.Mover's options: he is the engine's body on its own legs, and the action is played on it.
//                 input: (t, e) => what it is told ({ move: e.way(1), jumpPressed: t < .01 }), calls: [[.3, e =>
//                 e.hero.knock(e.a, { down: true })], ...]
//     run(A, dt, e)     each step, before the figures': change e.st and e.ost (what the two are told), or where they are
//     after(A, dt, e)   once the other one has its pose and before he has his: a hand on it, a seat on its back
//     draw(r, A, hero, other, rig, orig, e)     what is drawn beside them
//     touch       { R, L, oR, oL }: e => [x, y, z] or null: where --measure wants a hand (oR, oL: the other's) that no contact
//                 speaks for }
//   e: { t, a, A, hero, o, rig, orig, st, ost, map, fixture, ahead(d, right = 0, up = 0): a point of the world, from where he
//   began, way(d, right = 0): a direction }. An example, a blow that lands on somebody's chest:
//     E.ACTIONS.poke = { beats: [['wind', .15], ['jab', .1], ['back', .2]], at: (A, b, u) => ({ x: A.start.x, y: A.start.y, z: 0,
//       state: { attack: E.move('thrust', u, { wind: 'wind', jab: 'active', back: 'recover' }[b]) } }) };
//     LAB = [{ name: 'poke', other: { gap: 22, after: 0 }, touch: { R: e => e.A.beat === 'jab' ? [e.o.x, e.o.y, 18] : null } }];
// --engine file.js: another engine than this checkout's. --list: the engine's actions, their beats and seconds. --selftest: this
// tool's own check, a few seconds. Errors and the engine's warnings are printed; exit code 1 on an error, 2 for a slip in the options.
import { chromium } from 'playwright';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { repeatable } from './filmstrip.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), GROUND = ['iso', 'threequarter', 'topdown', 'brawler'], VIEWS = [...GROUND, 'side'], MOST = 3.6e6;   // (MOST: the pixels of a sheet that is read at one look, at its full size)
const VALUED = ['view', 'sides', 'turn', 'frames', 'span', 'at', 'hold', 'scale', 'zoom', 'wide', 'out', 'hero', 'page', 'size', 'build', 'weapon', 'rig', 'foe', 'foe-size', 'foe-build', 'foe-weapon', 'foe-rig', 'as', 'only', 'engine'], FLAGS = ['measure', 'no-real', 'list', 'selftest'];
const FOES = ['husk', 'guard', 'plain', 'wanderer'];
/** the manual above, for --help and a slip */
const manual = () => readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '');
/** something the command line has wrong: said in a line, exit code 2 */
class Slip extends Error {}
const slip = m => { throw new Slip('pose-strip: ' + m); };

/** the Wanderer's dress, as the game has it: HERO_LOOK, read out of 20-hero.js, so there is one of it */
function wanderer() {
  const f = join(root, 'src/emberdeep/20-hero.js'), m = existsSync(f) && /const HERO_LOOK = (\{[\s\S]*?\n\});/.exec(readFileSync(f, 'utf8'));
  if (!m) slip('no HERO_LOOK in src/emberdeep/20-hero.js: --hero plain draws the engine\'s own figure');
  return new Function('return ' + m[1])();   // (its comment, and that it is written as code: no JSON)
}
/** the command line as what the page is given, each option checked */
function options(args) {
  const odd = args.filter(a => a.startsWith('--') && !VALUED.includes(a.slice(2)) && !FLAGS.includes(a.slice(2)));
  if (odd.length) slip('no option ' + odd.join(', ') + '. There are: ' + [...VALUED, ...FLAGS].map(o => '--' + o).join(', '));
  const opt = (n, d) => { const i = args.indexOf('--' + n); if (i < 0) return d; if (args[i + 1] === undefined) slip('--' + n + ' wants a value'); return args[i + 1]; };
  const number = (n, d, lo, hi) => { const v = +opt(n, d); if (!(v >= lo && v <= hi)) slip(`--${n} is a number from ${lo} to ${hi}`); return v; };
  const one = (n, d, of) => { const v = opt(n, d); if (!of.includes(v)) slip(`--${n} is one of ${of.join(', ')}`); return v; };
  const json = n => { try { return JSON.parse(opt(n, '{}')); } catch (e) { return slip(`--${n} is E.Humanoid's options as JSON, such as '{"armor":true}' (${e.message})`); } };
  const list = args.filter((a, i) => !a.startsWith('--') && !VALUED.includes((args[i - 1] || '').replace(/^--/, '')));
  const spec = list.length === 1 && /\.m?js$/.test(list[0]) ? resolve(list[0]) : null; if (spec && !existsSync(spec)) slip('no spec ' + list[0]);
  const names = spec ? [] : list.flatMap(a => a.split(',')).map(s => s.trim()).filter(Boolean); if (!spec && !names.length && !args.includes('--list')) slip('what is it to play? An action\'s name, several with commas, or a spec file (--help has the manual, --list the names)');
  const said = opt('view', 'iso'), views = said === 'all' ? GROUND : said.split(','); for (const v of views) if (!VIEWS.includes(v)) slip(`--view is one of ${VIEWS.join(', ')}, or all`);
  const dress = (p, rig) => { for (const k of ['size', 'build', 'weapon']) { const v = opt(p + k); if (v !== undefined) rig[k] = k === 'size' ? number(p + 'size', 1, .2, 6) : v === 'none' ? null : v; } return rig; };
  const at = opt('at') === undefined ? null : opt('at').split(',').map(Number); if (at && at.some(v => !(v >= 0))) slip('--at is seconds with commas: 0,.12,.3');
  const span = opt('span') === undefined ? null : opt('span').split(':').map(Number); if (span && !(span.length === 2 && span[0] >= 0 && span[1] > span[0])) slip('--span is from:to in seconds: .2:.6');
  const hero = opt('hero', 'wanderer'), foe = one('foe', 'husk', FOES), page = hero !== 'wanderer' && hero !== 'plain' ? resolve(opt('page', join(root, 'examples/emberdeep.html'))) : null;
  if (page && !existsSync(page)) slip(`--hero ${hero} is drawn by the built page, and there is no ${relative(process.cwd(), page)}: node tools/build.mjs makes it`);
  const engine = resolve(opt('engine', join(root, 'engine/my-3d2dge.js'))); if (!existsSync(engine)) slip('no engine ' + opt('engine'));
  return { spec, names, views, page, engine, hero, foe, look: hero === 'wanderer' || foe === 'wanderer' ? wanderer() : {}, rig: dress('', json('rig')), foeRig: dress('foe-', json('foe-rig')), yard: one('as', 'game', ['game', 'yard']) === 'yard',
    sides: opt('sides') === undefined ? 0 : number('sides', 4, 1, 16), turn: number('turn', 0, -360, 360), frames: at ? at.length : number('frames', 12, 1, 60), at, span, hold: number('hold', .2, 0, 10), scale: number('scale', 3, 1, 12), zoom: number('zoom', 1.25, .5, 3), wide: number('wide', 2560, 200, 12000),
    only: opt('only') ? opt('only').split(',') : null, measure: args.includes('--measure'), real: !args.includes('--no-real'), list: args.includes('--list'), most: MOST,
    out: resolve(opt('out', join('check-output/pose-strip', (spec ? basename(spec).replace(/\.m?js$/, '') : names.slice(0, 3).join('-') + (names.length > 3 ? '-and-more' : '') || 'list') + '.png'))) };
}

/** in the page: every row played and drawn. It uses nothing from outside itself but the engine (My3D2dge), the clock (__film), the spec's LAB and, for Codex and
 *  Dan, Emberdeep's own handle (__ed). -> { pages: [{ view, n, url, w, h }], rows: what each was, slips: what went wrong } */
async function strip(O) {
  const E = window.My3D2dge, HZ = 120, DT = 1 / HZ, X = 320, Y = 320, TAU = Math.PI * 2, slips = [], out = { pages: [], rows: [], slips };
  const sized = (v, d) => Object.assign({}, d, typeof v === 'number' ? { at: v } : v);
  // what may stand beside them: boxes of the engine's materials, each a solid of the map, turned as he is
  for (const [id, m] of [['stripWall', 'sandstone'], ['stripBlock', 'oak'], ['stripTop', 'granite'], ['stripSeat', 'walnut']]) E.SHAPES[id] = { params: { w: 16, d: 16, h: 16 }, make: ({ w, d, h }) => [['box', m, [0, 0, 0], [w, d, h]]] };
  const map = new E.TileMap({ w: 40, h: 40, types: {}, chunks: true, floorTex: (x, y) => (Math.floor(x / 16) + Math.floor(y / 16)) & 1 ? [64, 62, 78] : [56, 54, 70] });   // (a square is a cell, 16: what he travels is counted on it)
  // the engine's own actions by name alone: what each wants of the place (the playground's bench gives them the same)
  const hand = (id, along, how, own) => ({ mover: true, fixture: [id, along || 0, own || {}], calls: [[0, how || (e => e.hero.operate(e.fixture))]] });
  const SCENES = { takedown: { other: { gap: 18, facing: 0 } }, getUp: { before: { down: 1 } }, climbJump: { wall: { at: 5, h: 90 }, z: 20, before: { climb: true }, state: { climb: true } },
    climbUp: { block: { at: 9, h: 40, wide: 26, deep: 22 }, opts: (h, o, a, m) => ({ to: m.ledge(h, a, { rise: 82 }), map: m }) }, hopDown: { drop: { at: 7, h: 30 }, opts: (h, o, a, m) => ({ to: m.drop(h, a), map: m }) },
    vault: { block: { at: 15, h: 14, deep: 9 }, opts: (h, o, a, m) => ({ to: { x: h.x + Math.cos(a) * 33, y: h.y + Math.sin(a) * 33, z: 0 }, top: 14, map: m }) },
    opPress: hand('button'), opFlip: hand('switch'), opPull: hand('drawers'), opTurn: hand('valve'), opCrank: hand('crank', 8), opKey: hand('lock', 0, e => e.hero.operate(e.fixture, { key: true })), opRattle: hand('lock', 0, e => { e.fixture.locked = true; e.hero.operate(e.fixture); }), opStamp: hand('plate'),
    opPush: hand('door', 11), opDraw: hand('door', 11, null, { opens: 1 }), opSlide: hand('slider', 11), opLift: hand('hatch'), opPart: hand('curtains'), opRoll: hand('blind'), rap: hand('door', 8, e => e.hero.rap(e.fixture)), reach: hand('drawers', 0, e => e.hero.reach(e.fixture.set(1).inside())) };
  if (O.list) return { list: Object.keys(E.ACTIONS).map(n => ({ name: n, beats: E.ACTIONS[n].beats, set: !!SCENES[n] })) };
  const apart = (a, b) => { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; };   // (how many letters two names are apart)
  const near = n => { const q = n.toLowerCase(); return Object.keys(E.ACTIONS).map(k => [k.toLowerCase().includes(q.slice(0, 4)) ? 1 : apart(q, k.toLowerCase()), k]).filter(p => p[0] <= Math.max(2, q.length / 3)).sort((p, r) => p[0] - r[0]).slice(0, 5).map(p => p[1]); };
  const LIST = O.spec ? (window.LAB || []).slice() : O.names.map(n => Object.assign({ name: n }, SCENES[n]));
  if (O.page && !window.__ed.CHARACTERS[O.hero]) { slips.push(`--hero: no "${O.hero}" (there are wanderer, plain and, out of the page, ${Object.keys(window.__ed.CHARACTERS).filter(id => id !== 'wanderer').join(', ')})`); return out; }
  if (O.spec && !LIST.length) slips.push('the spec sets no LAB: LAB = [{ name: \'myMove\' }]');
  if (O.only) for (const n of O.only) if (!LIST.some(S => S.name === n)) slips.push(`--only: no "${n}" among ${LIST.map(S => S.name).join(', ')}`);
  const play = LIST.filter(S => !O.only || O.only.includes(S.name));
  for (const S of play) if (!E.ACTIONS[S.name] && !S.state && !S.run && !S.mover) { slips.push(`no action "${S.name}"${near(S.name).length ? ' (near it: ' + near(S.name).join(', ') + ')' : ''}, and nothing else that says what he does (state, run or mover)`); S.bad = true; }

  const bodyOfItsOwn = () => !!window.__ed.CHARACTERS[O.hero].rig, odd = O.page && bodyOfItsOwn() ? Object.keys(O.rig).filter(k => k !== 'size') : [];
  if (odd.length) { slips.push(`${odd.map(k => '--' + k).join(', ')}: ${O.hero} has a body of its own, which takes --size and nothing else`); return out; }
  const DRESS = { wanderer: O.look, plain: {}, husk: { build: 'skeleton', weapon: null, outfit: 'shirt' }, guard: { outfit: 'tunic', sleeves: 'long', armor: true, weapon: 'staff', hat: 'helmet', colors: { skin: '#d8a880', hair: '#3a2a20', cloth: '#6a4a8a', pants: '#3a3448', boot: '#2a2420', belt: '#c8a040' } } };
  const copy = o => JSON.parse(JSON.stringify(o)), dressed = (seed, id, ...over) => { const o = Object.assign({ seed }, copy(DRESS[id])); for (const q of over) for (const k in q || {}) if (k === 'colors') o.colors = Object.assign({}, o.colors, q.colors); else o[k] = q[k]; return o; };
  const his = S => { if (!O.page) return new E.Humanoid(dressed(5, O.hero, S.hero, O.rig)); const h = window.__ed.newHero(O.hero), over = Object.assign({}, S.hero, O.rig);
    if (!bodyOfItsOwn()) return window.__ed.charRig(h, h.look, Object.assign(over, { colors: Object.assign({}, h.look.colors, (S.hero || {}).colors, O.rig.colors) }));   // (a hero with the engine's figure, dressed another way)
    const R = window.__ed.charRig(h); if (over.size) R.o.size = over.size; return R; };
  const joint = (R, k) => { const j = R.J && R.J[k]; if (!j) return null; const w = R.worldOffset(j); return [R.x + w[0], R.y + w[1], R.z + w[2]]; }, off = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - (q[2] || 0));

  /** one entry at one facing, from its first step to its last: each(i, e) after every step. -> { a, n, secs, beats } */
  function go(S, a, each) {
    const c = Math.cos(a), s = Math.sin(a), ahead = (d, right = 0, up = 0) => [X + c * d - s * right, Y + s * d + c * right, up], way = (d, right = 0) => [c * d - s * right, s * d + c * right];
    map.solids = []; map.version++; let z0 = S.z || 0;
    const box = (id, d, B) => { const q = ahead(d); return map.solid(id, q[0], q[1], 0, { facing: a, params: { w: B.wide, d: B.deep, h: B.h } }); };
    if (S.drop !== undefined) { const B = sized(S.drop, { at: 8, h: 40, wide: 60, deep: 60 }); box('stripTop', B.at - B.deep / 2, B); z0 += B.h; }
    if (S.wall !== undefined) { const B = sized(S.wall, { at: 24, h: 44, wide: 60, deep: 8 }); box('stripWall', B.at + B.deep / 2, B); }
    if (S.block !== undefined) { const B = sized(S.block, { at: 12, h: 14, wide: 34, deep: 12 }); box('stripBlock', B.at + B.deep / 2, B); }
    if (S.seat !== undefined) { const B = sized(S.seat, { at: 0, h: 8.5, wide: 16, deep: 11 }); box('stripSeat', B.at, B); }
    const rig = his(S), size = rig.o.size || 1, M = S.mover, hero = M ? new E.Mover(Object.assign({ x: X, y: Y, z: z0, analog: true, lively: false }, M === true ? null : M)) : new E.Body({ x: X, y: Y, z: z0, r: 4.5, h: 32 * size }); hero.facing = a; if (M && size !== 1) hero.size = size;
    const G = S.other && Object.assign({ gap: 14, facing: Math.PI, r: 5, h: 30, after: 1 }, S.other), o = G ? new E.Body({ x: X + c * G.gap, y: Y + s * G.gap, z: G.z || 0, r: G.r, h: G.h }) : null, orig = G ? new E.Humanoid(dressed(6, O.foe, G.rig, O.foeRig)) : null; if (o) o.facing = a + G.facing;
    let fixture = null;
    if (S.fixture) {   // (as near as his body leaves room for, its front to him: the bench's own way)
      const [id, along = 0, own] = S.fixture, put = { facing: a + Math.PI };
      for (let d = 6; d < 24 && !fixture; d++) { const q = ahead(d, -along), b = E.shapeBox(id, q[0], q[1], 0, put), dx = X - b.x, dy = Y - b.y, clear = id === 'plate' ? -3.5 : .5; if (Math.abs(dx * b.c + dy * b.s) >= b.hx + hero.r + clear || Math.abs(dy * b.c - dx * b.s) >= b.hy + hero.r + clear) fixture = map.fixture(id, q[0], q[1], 0, Object.assign({}, own, put)); }
    }
    const told = O.yard ? { gait: true, frame: true, ground: (x, y) => map.groundAt(x, y, 0, hero.z + 3) } : null, words = (v, t) => typeof v === 'function' ? v(t, e) : v, e = { S, t: 0, a, A: null, hero, o, rig, orig, st: null, ost: null, map, fixture, ahead, way };
    const still = v => Object.assign({ x: hero.x, y: hero.y, z: hero.z || 0, vx: 0, vy: 0, facing: hero.facing }, told, v), stood = v => Object.assign({ x: o.x, y: o.y, z: o.z || 0, vx: 0, vy: 0, facing: o.facing }, O.yard ? { gait: true, frame: true } : null, v);
    for (let i = 0; i < HZ * .7; i++) {   // (at rest first, so the first moment is a stand, or what before says)
      if (M) { hero.update(DT, map, { move: [0, 0] }); hero.facing = a; } if (fixture) fixture.update(DT, [hero]);
      rig.update(DT, M && !S.before ? hero.rigState(told || {}) : still(S.before || (typeof S.state === 'function' ? null : S.state))); if (o) orig.update(DT, stood(typeof G.state === 'function' ? null : G.state));
    }
    const opts = typeof S.opts === 'function' ? S.opts(hero, o, a, map) : S.opts || {}, own = E.ACTIONS[S.name], first = S.calls ? S.calls.slice().sort((p, q) => p[0] - q[0]) : [];
    let A = own && !M ? new E.Action(S.name, Object.assign({ body: hero }, o ? { other: o } : null, opts)) : null, over = false; if (M && own && !S.calls) { A = hero.play(S.name, opts); if (!A) throw new Error('the body would not play it (hero.play gave null)'); }
    const secs = S.seconds || (A ? A.duration : own ? own.beats.reduce((n, b) => n + b[1], 0) : 1), n = Math.max(1, Math.round((secs + (own ? O.hold : 0)) * HZ)), was = {};
    for (let i = 0; i < n; i++) {
      const t = e.t = i * DT; while (first.length && first[0][0] <= t + 1e-9) first.shift()[1](e);
      if (M) { if (fixture) fixture.update(DT, [hero]); hero.update(DT, map, S.input ? S.input(t, e) : { move: [0, 0] }); A = hero.action || hero.doing || null; } const going = M ? !!A : A ? A.update(DT) : true;
      e.A = A; e.beat = A && !(A.done && !going) ? A.beat || '' : '';
      e.st = M ? hero.rigState(Object.assign({}, told, words(S.state, t))) : A && going ? Object.assign({ facing: hero.facing }, A.rigState(Object.assign({}, told, words(S.state, t)))) : still(words(S.state, t));   // (one that is a pose alone says no way of its own)
      e.ost = !o ? null : A && !M && going && own.at ? stood(Object.assign({}, A.otherState(), words(G.state, t))) : stood(Object.assign({}, own && !going ? { down: G.after } : null, words(G.state, t)));
      if (S.run) S.run(A, DT, e); if (o) orig.update(DT, e.ost); if (S.after) S.after(A, DT, e); rig.update(DT, e.st);
      if (going === false && !over) { over = true; if (o && own.at) { const v = A.otherState(); if (v.facing !== undefined) o.facing = v.facing; } }   // (it lies as the move left it)
      each(i, e, was);
    }
    return { a, n, secs, beats: A || own ? (A && !M ? A.beats : own ? own.beats : []) : [] };
  }

  /* ---- the first time through nothing is drawn: how far they go, and what --measure says ---- */
  /** a figure's hands and feet this step: { L, R: [how far off, how much it has it] or null, l, r: how far that foot has slid since it came down, or null in the air } */
  function read(R, was, side, S, e) {
    const m = {}, P = was[side] || (was[side] = {});
    for (const h of ['L', 'R']) {
      const T = S.touch && S.touch[(side === 'o' ? 'o' : '') + h], p = T && T(e), at = joint(R, 'hand' + h), C = (R.contacts || []).find(q => q.limb === 'hand' + h);
      m[h] = p && at ? [off(p, at), 1] : C && C.w > 0 ? [C.off, C.w] : null;
      const f = joint(R, 'foot' + h), k = h.toLowerCase(), down = !!f && f[2] - map.groundAt(f[0], f[1], 0, R.z + 3) < .5 * (R.o.size || 1), q = P[h];
      P[h] = down ? { x: f[0], y: f[1], slid: q ? q.slid + Math.hypot(f[0] - q.x, f[1] - q.y) : 0, step: q ? Math.hypot(f[0] - q.x, f[1] - q.y) : 0 } : null; m[k] = P[h] ? P[h].slid : null; m[k + 'step'] = P[h] ? P[h].step : 0;
    }
    return m;
  }
  const sidesIn = v => O.sides || (v === 'side' ? 2 : 4), rows = [], V0 = Object.fromEntries(O.views.map(v => { const q = E.VIEWS[v]; return [v, new E.View(q.id, v, q.yawDeg, q.pitchDeg, q.scale * O.zoom, q.zBoost)]; }));
  for (const S of play) if (!S.bad) for (const v of O.views) for (let k = 0; k < sidesIn(v); k++) {
    const a = O.turn * Math.PI / 180 + k * TAU / sidesIn(v), B = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9], first = v === O.views[0] && k === 0, steps = [], grow = p => { if (p) for (let i = 0; i < 3; i++) { B[2 * i] = Math.min(B[2 * i], p[i]); B[2 * i + 1] = Math.max(B[2 * i + 1], p[i]); } };
    try {
      const R = go(S, a, (i, e, was) => { for (const F of [e.rig, e.orig]) if (F) for (const j in F.J) if (j !== 'bladeDir') grow(joint(F, j)); if (first) { const m = read(e.rig, was, 'h', S, e), q = e.orig ? read(e.orig, was, 'o', S, e) : null; steps.push({ t: e.t, beat: e.beat, m, o: q }); } });
      if (B.some(q => !Number.isFinite(q) || Math.abs(q) > 1e6)) throw new Error('a joint is nowhere (not a number)');
      const at = (O.at || Array.from({ length: O.frames }, (_, i) => { const [f, to] = O.span || [0, (R.n - 1) * DT]; return f + (to - f) * i / Math.max(1, O.frames - 1); })).map(t => Math.min(R.n - 1, Math.round(t * HZ)));
      rows.push({ S, v, a, at, B, R }); if (first) out.rows.push({ quiet: !O.yard && !!(E.ACTIONS[S.name] || {}).framed && !!E.ACTIONS[S.name].contacts, name: S.title || S.name, secs: R.secs, beats: R.beats, two: !!S.other, steps, travels: Math.round(Math.max(B[1] - B[0], B[3] - B[2])) });
    } catch (err) { slips.push(`${S.name}${a ? ' at ' + Math.round(a * 180 / Math.PI) + ' degrees' : ''}: ${err && err.message || err}`); break; }
  }
  if (!rows.length) return out;

  /* ---- the second time each moment is drawn, whole: what of it is alive is what differs from the place without them, so nothing is ever cut off ---- */
  const boxIn = (V, B) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const x of [B[0], B[1]]) for (const y of [B[2], B[3]]) for (const z of [Math.min(0, B[4]), B[5]]) { const p = V.p(x, y, z); b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); } return b; };
  for (const r of rows) r.box = boxIn(V0[r.v], r.B); const W = Math.ceil(Math.max(...rows.map(r => r.box[2] - r.box[0]))) + 140, H = Math.ceil(Math.max(...rows.map(r => r.box[3] - r.box[1]))) + 150;
  if (W * H > 12e6) { slips.push(`it goes ${Math.max(...out.rows.map(r => r.travels))} units: too far for a picture (--span shows a part of it, --zoom .5 shows it smaller)`); return out; }
  if (window.__ed) window.__ed.game.stop();
  const canvas = document.createElement('canvas'); canvas.style.cssText = 'position:fixed;left:0;top:0;width:640px;height:360px'; document.body.appendChild(canvas);
  const game = new E.Game({ canvas, res: [W, H], view: O.views[0], views: O.views, menu: false, corner: false, fullscreen: false, autoPause: false, bg: '#2a2836' }); let cur = null;
  const shapes = r => { for (const q of map.solids) r.shape(q.shape, q.px, q.py, q.z, q.o); };
  game.start({ scene: 's', scenes: { s: { update() {}, draw(r) {
    if (r.view.isSide) { const [, y] = r.w(0, 0, 0), g = r.ctx; for (let i = 0; i < 40; i++) { const [x0] = r.w(i * 16, 0), [x1] = r.w(i * 16 + 16, 0); E.px.rect(g, Math.round(x0), Math.round(y), Math.round(x1) - Math.round(x0), 9, i & 1 ? '#403e4e' : '#383646'); } } else { map.drawFloor(r); map.queueWalls(r); }
    if (!cur) return; shapes(r); if (cur.bare) return; const { e, S } = cur;
    if (e.o) { r.shadow(e.o.x, e.o.y, e.o.r * (e.orig.o.size || 1)); r.actor(e.o.x, e.o.y, e.o.z || 0, (g, x, y) => e.orig.draw(g, x, y, r.view)); if (e.orig.drawSmear) e.orig.drawSmear(r); }
    r.shadow(e.hero.x, e.hero.y, 5.5 * (e.rig.o.size || 1)); r.actor(e.hero.x, e.hero.y, e.hero.z || 0, (g, x, y) => e.rig.draw(g, x, y, r.view)); if (e.rig.drawSmear) e.rig.drawSmear(r); if (S.draw) S.draw(r, e.A, e.hero, e.o, e.rig, e.orig, e);
  } } }, boot: false });
  // (still: a scene's fade in, and a floor drawn from its last zoom's picture for a quarter of a second after a change of zoom, would each be a difference from corner to corner)
  const still = () => { game.setZoom(O.zoom); window.__film.tick(30); }; window.__film.tick(4); await new Promise(done => setTimeout(done, 60)); game.cam.smooth = 0; game.cam.bounds = null; still(); game.fadeTime = 0;
  const F = document.createElement('canvas'); F.width = W; F.height = H; const fg = F.getContext('2d', { willReadFrequently: true });
  /** the frame as it stands, its pixels as numbers */
  const shoot = () => { window.__film.tick(1); fg.drawImage(game.screen.buf, 0, 0, W, H, 0, 0, W, H); return new Uint32Array(fg.getImageData(0, 0, W, H).data.buffer.slice(0)); };
  const piece = (x, y, w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(F, x, y, w, h, 0, 0, w, h); return c; };
  const strips = [];
  for (const r of rows) {
    if (game.baseView.id !== r.v) { game.setView(r.v); still(); } const V = V0[r.v], mx = (r.box[0] + r.box[2]) / 2, my = (r.box[1] + r.box[3]) / 2, g0 = V.toGround(mx, my);
    if (g0) game.focus(g0[0], g0[1], 0); else game.focus(mx / V.ax, Y, my / V.bz); game.cam.snap = true;
    let bare = null; const shots = [], U = [W, H, 0, 0], seen = err => { throw err; };
    try {
      go(r.S, r.a, (i, e) => {
        if (!r.at.includes(i)) return; const fails = game.errors.length;
        cur = { bare: true, e, S: r.S }; const back = shoot(); if (!bare) bare = piece(0, 0, W, H); cur = { e, S: r.S }; const now = shoot(); if (game.errors.length > fails) seen(new Error(game.errors[game.errors.length - 1].message)); let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let y = 0, j = 0; y < H; y++) for (let x = 0; x < W; x++, j++) if (now[j] !== back[j]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        const label = (e.beat ? e.beat + ' ' : '') + e.t.toFixed(2); if (x1 < 0) { shots.push({ i, label, c: null }); return; }
        U[0] = Math.min(U[0], x0); U[1] = Math.min(U[1], y0); U[2] = Math.max(U[2], x1 + 1); U[3] = Math.max(U[3], y1 + 1); shots.push({ i, label, c: piece(x0, y0, x1 - x0 + 1, y1 - y0 + 1), x: x0, y: y0, whole: piece(0, 0, W, H) });
      });
    } catch (err) { slips.push(`${r.S.name}, as it is drawn: ${err && err.message || err}`); continue; }
    if (!shots.some(q => q.c)) { slips.push(`${r.S.name} (${r.v}): nothing was drawn`); continue; }
    if (U[0] < 2 || U[1] < 2 || U[2] > W - 2 || U[3] > H - 2) slips.push(`${r.S.name} (${r.v}): something it draws goes out of the picture (props are drawn near the figures, or --span leaves them out)`);
    for (const q of map.solids) if (!/^strip(Wall|Top)$/.test(q.shape)) for (const i of [-1, 1]) for (const j of [-1, 1]) for (const z of [q.z, q.top]) { const p = V.p(q.x + q.c * q.hx * i - q.s * q.hy * j, q.y + q.s * q.hx * i + q.c * q.hy * j, z), px = p[0] - game.screen.ix, py = p[1] - game.screen.iy; U[0] = Math.min(U[0], Math.max(0, px)); U[1] = Math.min(U[1], Math.max(0, py)); U[2] = Math.max(U[2], Math.min(W, px)); U[3] = Math.max(U[3], Math.min(H, py)); }   // (a block, a seat, the thing he works: whole beside him. A wall and a top he stands on go on past the edge)
    const pad = 7, x = Math.max(0, Math.floor(U[0]) - pad), y = Math.max(0, Math.floor(U[1]) - pad), w = Math.max(54, Math.min(W, Math.ceil(U[2]) + pad) - x), h = Math.max(56, Math.min(H, Math.ceil(U[3]) + pad) - y), list = r.at.map(i => shots.find(q => q.i === i));   // (the same moment twice, where more are asked for than there are steps)
    strips.push({ r, w, h, cells: list.map(q => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(q.whole || bare, x, y, w, h, 0, 0, w, h); return { c, label: q.label }; }) });
    const R = out.rows.find(q => q.name === (r.S.title || r.S.name)); if (R) (R.cells || (R.cells = [])).push({ view: r.v, facing: Math.round(r.a * 180 / Math.PI), w, h, alive: [U[0] - x, U[1] - y, U[2] - x, U[3] - y], n: list.length });
  }

  /* ---- the pictures: a view's rows one under another, each its heading, its moments with the beat and the second under each, and the same at the game's size ---- */
  const HEAD = 15, FOOT = 13, GAP = 7, INK = '#ffd060', MONO = 'bold 11px monospace';
  for (const v of O.views) {
    const mine = strips.filter(s => s.r.v === v).map(s => {
      let k = Math.floor(O.scale); while (k > 1 && Math.floor(O.wide / (s.w * k)) < Math.min(5, s.cells.length)) k--;   // (one that travels far: smaller, so that five go side by side)
      const lines = Math.ceil(s.cells.length / Math.max(1, Math.floor(O.wide / (s.w * k)))), across = Math.ceil(s.cells.length / lines), small = O.real && k > 1 ? Math.max(1, Math.floor(O.wide / s.w)) : 0, less = small ? Math.ceil(s.cells.length / small) : 0;
      return Object.assign(s, { k, across, lines, small, tall: HEAD + lines * (s.h * k + FOOT) + less * (s.h + 2) + GAP, wide: Math.max(across * s.w * k, small ? Math.min(small, s.cells.length) * s.w : 0) });
    });
    const sheets = []; for (const s of mine) { const last = sheets[sheets.length - 1]; if (last && Math.max(last.w, s.wide) * (last.h + s.tall) <= O.most) { last.list.push(s); last.h += s.tall; last.w = Math.max(last.w, s.wide); } else sheets.push({ list: [s], h: s.tall, w: s.wide }); }
    sheets.forEach((P, n) => {
      const c = document.createElement('canvas'), w = c.width = Math.max(320, ...P.list.map(s => s.wide)); c.height = P.h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#14121c'; g.fillRect(0, 0, w, P.h); g.font = MONO; let y = 0;
      for (const s of P.list) {
        const { S, a, R } = s.r; g.fillStyle = '#2c2940'; g.fillRect(0, y, w, HEAD); g.fillStyle = '#ffffff';
        g.fillText(`${S.title || S.name}  ${v}  facing ${Math.round(a * 180 / Math.PI)}  ${R.secs.toFixed(2)} s${R.beats.length ? ': ' + R.beats.map(b => b[0] + ' ' + (+b[1].toFixed(3))).join(', ') : ''}`, 4, y + 11); y += HEAD;
        s.cells.forEach((q, i) => { const cx = (i % s.across) * s.w * s.k, cy = y + Math.floor(i / s.across) * (s.h * s.k + FOOT); g.drawImage(q.c, cx, cy, s.w * s.k, s.h * s.k); g.fillStyle = '#14121c'; g.fillRect(cx + s.w * s.k - 1, cy, 1, s.h * s.k); g.fillStyle = INK; g.fillText(q.label, cx + 3, cy + s.h * s.k + 10); });
        y += s.lines * (s.h * s.k + FOOT); if (s.small) { s.cells.forEach((q, i) => { const cx = (i % s.small) * s.w, cy = y + Math.floor(i / s.small) * (s.h + 2); g.drawImage(q.c, cx, cy); g.fillStyle = '#14121c'; g.fillRect(cx + s.w - 1, cy, 1, s.h); }); y += Math.ceil(s.cells.length / s.small) * (s.h + 2); } y += GAP;
      }
      out.pages.push({ view: v, n, url: c.toDataURL('image/png'), w, h: P.h, names: [...new Set(P.list.map(s => s.r.S.title || s.r.S.name))] });
    });
  }
  return out;
}

/** a run of the tool in a browser already open: what the page gave back, with what it said ({ errors, warnings }) */
async function run(browser, O) {
  const ctx = await browser.newContext({ viewport: { width: 640, height: 360 } }), p = await ctx.newPage(), errors = [], warnings = [];
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => { const t = m.text(); if (m.type() === 'error') errors.push(t.split('\n')[0]); else if (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP):/.test(t) && !/sound is off|GPU lighting unavailable/.test(t)) warnings.push(t); });
  try {
    await p.addInitScript(repeatable, [1, 60]);
    if (O.page) { await p.goto(pathToFileURL(O.page).href + '?test=sheet'); await p.waitForFunction(() => window.__ed && window.__ed.game, null, { timeout: 60000, polling: 50 }); }
    else { await p.setContent('<!doctype html><html><body style="margin:0"></body></html>'); await p.evaluate(repeatable, [1, 60]); await p.addScriptTag({ content: readFileSync(O.engine, 'utf8') }); }
    await p.evaluate(() => { window.E = window.My3D2dge; window.LAB = []; });
    if (O.spec) await p.addScriptTag({ content: readFileSync(O.spec, 'utf8') + '\n//# sourceURL=' + basename(O.spec) });
    const R = errors.length ? { pages: [], rows: [], slips: [] } : await p.evaluate(strip, O).catch(e => ({ pages: [], rows: [], slips: [String(e.message).split('\n')[0]] }));
    return Object.assign(R, { errors: [...new Set([...errors, ...(R.slips || [])])], warnings: [...new Set(warnings)] });
  } finally { await ctx.close(); }
}
/** the pictures' files: --out itself for one alone, else a name for each view and each further sheet beside it. -> their paths */
function write(O, pages) {
  const views = new Set(pages.map(p => p.view)), base = O.out.replace(/\.png$/i, ''); mkdirSync(dirname(O.out), { recursive: true });
  return pages.map(p => { const f = base + (views.size > 1 ? '-' + p.view : '') + (p.n ? '-' + (p.n + 1) : '') + '.png'; writeFileSync(f, Buffer.from(p.url.split(',')[1], 'base64')); return f; });
}
/** what --measure prints of a row: a line a sixtieth of a second, then the worst of each hand and foot */
function measured(r) {
  const when = s => (s.beat + ' ' + s.t.toFixed(2)).trim(), hand = q => !q ? '' : q[1] >= .999 ? q[0].toFixed(1) : `(${q[0].toFixed(1)})`, foot = v => v === null ? '-' : v.toFixed(1), who = [['', 'm'], ...(r.two ? [['its ', 'o']] : [])], KEYS = [['L', 'hand L'], ['R', 'hand R'], ['l', 'foot L'], ['r', 'foot R']];
  const cols = ['time', 'beat', ...who.flatMap(([n]) => KEYS.map(k => n + k[1]))], lines = r.steps.filter((s, i) => i % 2 === 0).map(s => [s.t.toFixed(3), s.beat, ...who.flatMap(([, w]) => KEYS.map(([k]) => (k < 'a' ? hand : foot)(s[w][k])))]);
  const wide = cols.map((c, i) => Math.max(c.length, ...lines.map(l => l[i].length)) + 2), row = l => '  ' + l.map((c, i) => i < 2 ? c.padEnd(wide[i]) : c.padStart(wide[i])).join(''), out = [row(cols)];
  lines.forEach((l, i) => { const like = (a, b) => a && b && a.slice(1).join('|') === b.slice(1).join('|'); if (!like(l, lines[i - 1]) || i === lines.length - 1) out.push(row(l)); else if (!like(lines[i - 1], lines[i - 2])) out.push('  ...'); });   // (... : as the line before it)
  for (const [n, w] of who) {
    for (const [k, name] of KEYS.slice(0, 2)) { const on = r.steps.filter(s => s[w][k] && s[w][k][1] >= .999); if (!on.length) continue; const worst = on.reduce((a, b) => b[w][k][0] > a[w][k][0] ? b : a); out.push(`  ${n}${name}: on it from ${on[0].t.toFixed(2)} to ${on[on.length - 1].t.toFixed(2)} s, at the worst ${worst[w][k][0].toFixed(1)} off (${when(worst)})`); }
    for (const [k, name] of KEYS.slice(2)) { const worst = r.steps.reduce((a, b) => (b[w][k] || 0) > (a[w][k] || 0) ? b : a), jump = r.steps.reduce((a, b) => b[w][k + 'step'] > a[w][k + 'step'] ? b : a), v = worst[w][k] || 0; out.push(`  ${n}${name}: ${v < .05 ? 'stands where it comes down' : `slides ${v.toFixed(1)} at the most while it stands (till ${when(worst)}), fastest at ${jump.t.toFixed(2)} (${(jump[w][k + 'step'] * 120).toFixed(0)} a second)`}`); }
  }
  return out.join('\n');
}
const shown = f => { const r = relative(process.cwd(), f); return r && !r.startsWith('..') ? r : f; };
/** the command: played, written, said. -> the exit code */
async function main(args) {
  const O = options(args), browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const R = await run(browser, O);
    if (R.list) { for (const q of R.list) console.log(`${q.name.padEnd(12)} ${q.beats.reduce((n, b) => n + b[1], 0).toFixed(2)} s  ${q.beats.map(b => b[0] + ' ' + b[1]).join(', ')}${q.set ? '   (its place is put there)' : ''}`); return 0; }
    for (const r of R.rows) { console.log(`${r.name}: ${r.secs.toFixed(2)} s${r.beats.length ? ' (' + r.beats.map(b => b[0] + ' ' + (+b[1].toFixed(3))).join(', ') + ')' : ''}, over ${r.travels} units`); if (O.measure) console.log(measured(r) + (r.quiet ? '\n  (its contacts are told with the frame\'s switch on alone: --as yard)' : '')); }
    write(O, R.pages).forEach((f, i) => console.log(`wrote ${shown(f)} (${R.pages[i].w} x ${R.pages[i].h}, ${R.pages[i].view}): ${R.pages[i].names.join(', ')}`));
    for (const w of R.warnings) console.log('the engine warns: ' + w); for (const e of R.errors) console.error('ERROR ' + e);
    return R.errors.length ? 1 : 0;
  } finally { await browser.close(); }
}

/* ---- the tool's own check: a pair that travels is whole in its picture, in every view; what it measures is what is there; a slip ends in an error ---- */
async function selftest() {
  const dir = join(root, 'check-output/pose-strip'), spec = join(dir, 'selftest.js'), t0 = Date.now(), bad = []; let n = 0; mkdirSync(dir, { recursive: true });
  const ok = (yes, what) => { n++; if (!yes) bad.push(what); };
  writeFileSync(spec, `(() => { const E = My3D2dge, V = [['one', .2], ['two', .5]], at = (A, d, z, state, other) => ({ x: A.start.x + Math.cos(A.body.facing) * d, y: A.start.y + Math.sin(A.body.facing) * d, z, state: Object.assign({ facing: A.body.facing }, state), other });
    E.ACTIONS.stripHurl = { beats: V, at(A, b, u) { const v = A.o.other, d = b === 'one' ? 0 : 130 * u, q = A.from || (A.from = [v.x, v.y]); return at(A, 0, 0, {}, { x: q[0] + Math.cos(A.body.facing) * d, y: q[1] + Math.sin(A.body.facing) * d, z: b === 'one' ? 0 : 60 * u * (1 - u), state: { down: 1 } }); } };
    E.ACTIONS.stripTouch = { beats: V, contacts: [{ limb: 'handR', on: ['two'], at: A => A.o.at }] };
    E.ACTIONS.stripSlide = { beats: V, at: (A, b, u) => at(A, b === 'one' ? 0 : 20 * u, 0, { vx: 0, vy: 0 }) };
    LAB = [{ name: 'stripHurl', other: { gap: 14 } }, { name: 'stripTouch', opts: (h, o, a) => ({ at: [h.x + Math.cos(a) * 9 - Math.sin(a) * 3, h.y + Math.sin(a) * 9 + Math.cos(a) * 3, 18] }) }, { name: 'stripSlide' },
      { name: 'far', state: { gait: true }, touch: { R: e => e.ahead(60, 0, 18) } }, { name: 'walks', mover: true, seconds: .8, input: (t, e) => ({ move: e.way(1) }) }]; })();`);
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const O = (...a) => options([spec, '--out', join(dir, 'selftest.png'), ...a]), R = await run(browser, O('--view', 'iso,threequarter,topdown,brawler,side', '--sides', '2', '--frames', '5')), row = k => R.rows.find(r => r.name === k) || { steps: [], cells: [] };
    ok(!R.errors.length && !R.warnings.length, 'the spec plays with no error: ' + [...R.errors, ...R.warnings].join(' | '));
    ok(R.pages.length >= 5 && write(O(), R.pages).every(f => existsSync(f)), `a picture for each of five views (${R.pages.length})`);
    ok(row('stripHurl').cells.length === 10 && row('stripHurl').cells.every(c => c.alive[0] > 2 && c.alive[1] > 2 && c.alive[2] < c.w - 2 && c.alive[3] < c.h - 2), 'nothing that travels touches the edge of its moment');
    const iso = row('stripHurl').cells.find(c => c.view === 'iso'); ok(iso && iso.w > 130 * Math.SQRT1_2 * Math.SQRT2 * 1.25, `a body thrown 130 units is all in the picture (${iso && iso.w} wide)`);
    const on = row('stripTouch').steps.filter(s => s.m.R && s.m.R[1] >= .999); ok(on.length > 40 && on.slice(20).every(s => s.m.R[0] < .4), `a hand on a point in its reach is on it (${on.length ? Math.max(...on.slice(20).map(s => s.m.R[0])).toFixed(2) : 'never'} off)`);
    ok(row('far').steps.every(s => s.m.R && s.m.R[0] > 40), 'and one wanted 60 ahead is said to be far from it');
    const slid = row('stripSlide').steps.map(s => s.m.l || 0); ok(Math.abs(Math.max(...slid) - 20) < 1.5 && Math.max(...row('stripTouch').steps.map(s => s.m.l || 0)) < 1.5, `a foot dragged 20 units is measured so (${Math.max(...slid).toFixed(1)}), one that stands is not`);
    const G = await run(browser, O('--only', 'walks', '--as', 'yard', '--sides', '1', '--frames', '2')), walk = G.rows[0], most = k => Math.max(...walk.steps.map(s => s.m[k] || 0)); ok(!G.errors.length && walk && walk.travels > 40 && most('l') < 1.5 && most('r') < 1.5, `the engine's body goes on its own legs and its planted feet stay (${walk && [walk.travels, most('l').toFixed(1), most('r').toFixed(1)].join(', ')})`);
    const N = await run(browser, options(['climbUp,takedown,opPull', '--sides', '1', '--frames', '3', '--hero', 'plain', '--as', 'yard', '--size', '1.5', '--build', 'heroic', '--weapon', 'none', '--out', join(dir, 'selftest-names.png')]));
    ok(!N.errors.length && N.rows.length === 3 && N.pages.length === 1, 'the engine\'s own play by name, the ledge, the body and the drawers put there: ' + N.errors.join(' | '));
    ok(N.rows[2] && N.rows[2].steps.some(s => s.m.R && s.m.R[1] >= .999 || s.m.L && s.m.L[1] >= .999), 'a hand is on the drawers it pulls');
    const said = manual().split('\n'), from = said.findIndex(l => /E\.ACTIONS\.poke =/.test(l)); writeFileSync(spec, said.slice(from, said.findIndex(l => /^\s+LAB = /.test(l)) + 1).join('\n')); const X = await run(browser, O('--sides', '1', '--frames', '2'));
    ok(from > 0 && !X.errors.length && X.rows.length === 1 && X.rows[0].steps.some(s => s.m.R), 'the example in the manual plays as it is written: ' + X.errors.join(' | '));
    const page = join(root, 'examples/emberdeep.html'); if (existsSync(page)) { const C = await run(browser, options(['wave', '--hero', 'codex', '--sides', '1', '--frames', '2', '--out', join(dir, 'selftest-codex.png')])); ok(!C.errors.length && C.pages.length === 1, 'Codex\'s own body, out of the built page: ' + C.errors.join(' | '));
      const D = await run(browser, options(['wave', '--hero', 'codex', '--weapon', 'none'])); ok(D.errors.length === 1 && /--weapon: codex has a body of its own/.test(D.errors[0]) && !D.pages.length, 'what a body of its own can not wear is said: ' + D.errors.join(' | ')); }
    const B = await run(browser, options(['waev'])); ok(B.errors.length === 1 && /no action "waev"/.test(B.errors[0]) && !B.pages.length, 'a name that is no action is an error: ' + B.errors.join(' | '));
    writeFileSync(spec, 'LAB = [{ name: "x", run() { throw new Error("its own slip"); } }];'); const T = spawnSync(process.execPath, [fileURLToPath(import.meta.url), spec], { encoding: 'utf8', cwd: root }), U = spawnSync(process.execPath, [fileURLToPath(import.meta.url), 'wave', '--veiw', 'iso'], { encoding: 'utf8', cwd: root });
    ok(T.status === 1 && /its own slip/.test(T.stderr), `a spec that throws ends with code 1 and says why (${T.status})`); ok(U.status === 2 && /no option --veiw/.test(U.stderr), `an option there is not ends with code 2 (${U.status})`);
  } finally { await browser.close(); }
  console.log(bad.length ? 'pose-strip FAILED:\n  ' + bad.join('\n  ') : `pose-strip ok: ${n} checks in ${((Date.now() - t0) / 1000).toFixed(1)} s: a pair that travels is whole in all five views; hands and feet measured; the engine's own by name; an error is an error`);
  return bad.length ? 1 : 0;
}

if (resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2); let code = 0;
  try { if (!args.length || args.includes('--help') || args.includes('-h')) { console.log(manual()); code = args.length ? 0 : 2; } else code = args.includes('--selftest') ? await selftest() : await main(args); }
  catch (e) { if (!(e instanceof Slip)) throw e; console.error(e.message); code = 2; }
  process.exit(code);
}
