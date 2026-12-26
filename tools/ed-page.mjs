// Emberdeep's built page in Chromium, on a clock that moves only when it is told to, and F, a hand in it: what films a moment
// (tools/move-film.mjs) and what holds a station of the playground to its move (tools/stations/lib.mjs) both stand on this. The clock
// is tools/filmstrip.mjs's (repeatable: a frame is a sixtieth of a second, Math.random seeded, no sound), so the same calls give the
// same numbers and the same pixels on any machine, however busy.
//   const browser = await launch(), V = await visit(browser, { at: 'depth-3', hero: 'codex', view: 'topdown' });
//   const t = await V.run((F, way) => { F.clear(); F.stage('ledge', way); return F.until(() => !F.act); }, [0, 1]);   // runs in the page
//   console.log(t, V.problems()); await V.close(); await browser.close();
// visit(browser, o)   the page opened, the hero there and on his feet. o: at (what follows the #: 'depth-3', 'town',
//                     'playground/yard/wanderer/new/vault', 'playground/side/dan'), hero ('wanderer', 'codex', 'dan' or a new one's id),
//                     view ('iso', 'topdown', 'side'), query ('mechs=launch&moves=off'),
//                     seed (1), page (examples/emberdeep.html), into (seconds of the way in; without it until he has landed in a depth or in
//                     town and stands up straight, 1.5 anywhere else), width and height (1280 x 720: a buffer of 427 x 240, three screen pixels to one of the game's),
//                     touch (true: a phone's or a tablet's screen, its buttons up),
//                     paints (1: every frame is painted; 6: one in six, and any that is looked at, by px, grab, shot or strip: a third of the time saved where the processor paints),
//                     early (a function run in the page before its scripts; window.__engineIn = E => { ... }, set there, is called as the engine is there and before the game's parts are: tools/yard-names.mjs, plays)
//   -> run(fn, arg)     fn(F, arg) in the page, sent as its text: it knows F, arg and the page, nothing of the file it is written in
//      problems()       what went wrong so far: page errors, what the game caught, warnings of the engine and the game, and every
//                       line asked for that is none (its id is what a player would read): [] is well
//      load(code)       a module's text (export default ...) made the page's: F.spec
//      page, close()    Playwright's page; the page shut
// F, IN THE PAGE. Who: h (he: the hero, the yard's body, the course's), rig (his figure), act (the name of what he does, '' nothing),
//      beat (the part of it he is in), place ('depth', 'town', 'yard', 'side' or the game's mode); X (window.__ed), E (the engine), ED,
//      PG, MOV, game, I (the input), map (the ground he is on)
//   time      tick(n)  n frames (tick(n, true): each of them painted, for who counts what is drawn: visit's paints);  t  seconds since zero(), which the film calls as it begins;  until(f, secs = 5)  frames until f() is
//             true: the seconds it took, or -1 for never;  watch(fn)  fn(F) after every frame, until what it gives back is called
//   hands     go(dx, dy) the stick held that way over the ground, whatever the view (on the course: east and up); go() let go;
//             way(ahead, right = 0)  a direction told from the way the moment faces: go(...way(1));  walk(to, f, secs = 4)  he walks at a point or a
//             thing until f() is true, and the stick is let go: the seconds it took, or -1
//             key(code, on = true)  a key of the keyboard itself down or up ('ShiftLeft', 'Space');  keys(dx, dy)  the one or two of W, A, S and D whose way is nearest to that
//             over the ground in this view, held as people hold them (in the isometric view a pair is eighteen degrees off the map's own lines); keys() let go of all
//             press(action)  a tap;  hold(action, on = true)  held;  at(secs, fn)  at that second;  when(f, fn)  on the step f(h) is first
//             true: when(h => h.y < 304, () => F.press('jump'))
//   the scene a (0: the way the moment faces, radians, 0 east, a quarter turn south; the film's --sides turns it), clear() no foe, no
//             corpse, no drop;  open(r = 5) him in the middle of the nearest open floor, r cells free round him (of the widest, where none is so wide);  put(x, y, facing, z);
//             foe(id, ahead, right = 0, o)  a monster so far ahead of him and to his right, facing him, on its feet, that does nothing and
//             lives (o.mind: its own mind; o.hp; the rest spawnMonster's);  crowd(n = 8, id = 'husk')  that many round him;  keg(ahead, right)  a powder keg;
//             before('wall', d = 20)  him so far before the nearest wall, facing it, open floor behind him ('low': a low wall, 'pit': a drop, 'deep': deep
//             water): the point of its edge;
//             stage(name, way)  MOV.stage(name, way), an error where the level has no place for it;  spot(id)  a station's reset point;  size(2)  his size in the yard;
//             free(x, y)  could he stand there;
//             god(on = true)  nothing hurts him;  quiet()  no HUD, no card
//   points    hand('L'), foot('R'), head(), joint('kneeL')  in the world, [x, y, z], of him or of a foe (its second word: hand('L', m));
//             null where a body has none;  off(p, q)  how far apart (a thing with x, y counts as a point);  near(p)  the nearer of his
//             hands from p;  floor(x, y)  the height of what is under there;  px(p)  where on the frame
//   words     said (what has risen last and is up), words (all that rose since zero() or fresh()), prompt (what the use button would do:
//             the yard's by its id, a depth's as it reads), line(id, values)  a line as the playground says it: line('say.vault')
//   pictures  grab(o)  a canvas of him as he is drawn now: o.w, o.h (120 x 100), o.at (a point to be its middle, else him);  shot(name, o)
//             kept as a picture;  strip(name, secs, o)  frames of the next seconds side by side, o.n of them (8);  shots  what was kept
// planned(X)     how many depths the plan has (50-levels-core.js's PLAN), read off the page: past them a recipe is composed. In a
//                browser: page.evaluate(planned)
// stageNames(X)  the names MOV.stage knows: MOV.stages(), or, in a page from before that, read off its code
// noLine()       run before the page's scripts, keeps every line asked for that no lines file has in window.__noLine
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..'), GAME_VIEWS = ['iso', 'topdown', 'side'], HEROES = ['wanderer', 'codex', 'dan'];

/** before the page's own scripts (page.addInitScript, or in tools/page.mjs's window): the engine's E.lang.t watched from the moment the engine is there, so what the parts ask for as they load counts too */
export function noLine() {
  let E0; const no = window.__noLine = new Set();
  Object.defineProperty(window, 'My3D2dge', { configurable: true, enumerable: true, get: () => E0, set(E) { E0 = E; const L = E && E.lang, t = L && L.t; if (t) L.t = function (id, values, other) { if (other === undefined && !this.has(id)) no.add(String(id)); return t.call(this, id, values, other); }; if (window.__engineIn) window.__engineIn(E); } });
}
/** in the page, or on a stand-in page's __ed: the last depth of the plan */
export function planned(X = window.__ed) { let d = 1; while (d < 400 && !X.recipe(d + 1).combo) d++; return d; }
/** the same way: the names MOV.stage knows: a page of its rows (18-characters.js, one row a move) lists them; one from before them (--compare) compares the word in its code, whose strings are whole though it is packed */
export function stageNames(X = window.__ed) {
  if (X.MOV.stages) return X.MOV.stages().map(S => S.name);
  const s = String(X.MOV.stage), p = (/^[^(]*\(\s*([\w$]+)/.exec(s) || [])[1]; if (!p) return []; const own = p.replace(/\$/g, '\\$&');
  return [...new Set([...s.matchAll(new RegExp(`(?<![\\w$.])${own}\\s*===?\\s*["'\`](\\w+)["'\`]|["'\`](\\w+)["'\`]\\s*===?\\s*${own}(?![\\w$])`, 'g'))].map(m => m[1] || m[2]))];
}

/** in the page, once it is up: window.__F, the hand (the header has its calls) */
function hand(paints = 1) {
  const X = window.__ed, E = window.My3D2dge, ED = X.ED, PG = X.PG, g = X.game, I = g.input, T = 16, yard = () => ED.mode === 'playground', side = () => yard() && PG.state().place === 'side', own = () => yard() && (side() || PG.state().version === 'new');
  let k = 0, k0 = 0, was = ''; const down = new Set(), WAYS = ['KeyD', 'KeyD KeyS', 'KeyS', 'KeyS KeyA', 'KeyA', 'KeyA KeyW', 'KeyW', 'KeyW KeyD'], due = [], eyes = new Set(), pt = p => Array.isArray(p) ? p : [p.x, p.y, p.z || 0], rigOf = b => !b || b === F.h ? F.rig : b.rig || b.body || null;
  // one frame in so many painted (paints), and any that is looked at: painting is two thirds of what a frame costs where the processor paints
  const frame = g._frame; let late = 0; const look = () => { if (late) { late = 0; frame.call(g); } }; if (paints > 1) g._frame = function () { if (++late >= paints) look(); };
  const F = window.__F = {
    X, E, ED, PG, MOV: X.MOV, game: g, I, a: 0, turned: false, spec: null, words: [], shots: {},
    get h() { return !own() ? ED.hero : side() ? PG.onSide.hero : PG.inYard.mover; }, get rig() { return !own() ? ED.hero && ED.hero.rig : side() ? PG.onSide.rig : PG.inYard.rig; },
    get doing() { const h = F.h, on = A => A && !A.done ? A : null; return h && (h.act || on(h.action) || on(h.doing)) || null; }, get act() { const A = F.doing; return A ? A.name || 'act' : ''; }, get beat() { const A = F.doing; return A ? String(A.beat || A.part || '') : ''; },
    get place() { return ED.mode === 'level' ? 'depth' : yard() ? PG.state().place : ED.mode; }, get map() { return side() ? null : yard() ? PG.inYard.map : ED.L && ED.L.map; },
    // ---- time
    get t() { return (k - k0) / 60; }, zero() { k0 = k; return F.fresh(); },
    tick(n = 1, all = false) { for (let i = 0; i < n; i++) { for (const q of due.splice(0)) if (q.t <= F.t + 1e-9) q.fn(F); else due.push(q); window.__film.tick(1); if (all) look(); k++; const w = F.said; if (w && w !== was) F.words.push(w); was = w; for (const f of eyes) f(F); } return F; },
    watch(f) { eyes.add(f); return () => eyes.delete(f); },
    until(f, secs = 5) { for (let i = 0; i <= secs * 60; i++) { if (f(F)) return i / 60; if (i < secs * 60) F.tick(1); } return -1; },
    // ---- the hands on the controls
    way(ahead = 1, right = 0) { const c = Math.cos(F.a), s = Math.sin(F.a); return [c * ahead - s * right, s * ahead + c * right]; },
    go(dx = 0, dy = 0) { if (side()) { for (const [a, on] of [['right', dx > 0], ['left', dx < 0], ['up', dy > 0], ['down', dy < 0]]) I.hold(a, on); } else I.hold('move', dx || dy ? g.view.groundDirToScreen(dx, dy) : false); return F; },
    walk(to, f, secs = 4, on = false) { const t = F.until(() => { if (f(F)) return true; const p = pt(typeof to === 'function' ? to(F) : to); F.go(p[0] - F.h.x, p[1] - F.h.y); return false; }, secs); if (!on) F.go(); return t; },
    key(code, on = true) { if (on !== down.has(code)) { if (on) down.add(code); else down.delete(code); document.body.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: { Space: ' ', ShiftLeft: 'Shift' }[code] || code.replace(/^(Key|Digit)/, '').toLowerCase(), bubbles: true, cancelable: true })); } return F; },
    keys(dx = 0, dy = 0) {
      if (!dx && !dy) { for (const c of [...down]) F.key(c, false); return F; } let best = '', near = 9;
      WAYS.forEach((w, i) => { const a = i * Math.PI / 4, q = g.view.screenDirToGround(Math.cos(a), Math.sin(a)), d = Math.abs(E.angDiff(Math.atan2(dy, dx), Math.atan2(q[1], q[0]))); if (d < near - 1e-6) { near = d; best = w; } }); for (const c of ['KeyW', 'KeyA', 'KeyS', 'KeyD']) F.key(c, best.includes(c)); return F;
    },
    press(a) { I.tap(a); return F; }, hold(a, on = true) { I.hold(a, on); return F; }, at(t, fn) { due.push({ t, fn }); return F; },
    when(f, fn) { const off = g.hook('step', () => { if (f(F.h)) { off(); fn(F); } }); return F; },
    // ---- the scene
    quiet() { X.UI.hideHud = true; X.UI.cardT = 0; return F; }, god(on = true) { X.DEV.god = on; return F; },
    clear() { for (const l of ['foes', 'corpses', 'drops', 'fx', 'allies']) if (ED[l]) ED[l].length = 0; ED.boss = null; return F; },
    put(x, y, facing = F.a, z = 0) { const h = F.h; if (!own() && h.act) { if (h.act.end) h.act.end(false); h.act = null; } Object.assign(h, { x, y, z, vx: 0, vy: 0, vz: 0, facing }); if (h.aim !== undefined) h.aim = facing; if (h.dodgeT) h.dodgeT = 0; g.cam.snap = true; return F; },
    /** the nearest cell's middle with r cells free on every side and nothing solid on them, or where no floor is so wide the middle of the widest; him there */
    open(r = 5) {
      const L = ED.L, h = F.h, bad = (L.things || []).filter(o => !o.dead && (o.solid || o.kind === 'keg')); let best = null;
      const room = (x, y) => { let q = 0; for (; q <= r; q++) { for (let i = 0; i < 16; i++) if (!X.botWalkable(L, x + Math.cos(i * Math.PI / 8) * q * T, y + Math.sin(i * Math.PI / 8) * q * T)) return q - 1; if (bad.some(o => Math.hypot(o.x - x, o.y - y) < q * T + 8)) return q - 1; } return r; };
      for (let cy = 1; cy < L.h - 1; cy++) for (let cx = 1; cx < L.w - 1; cx++) { const x = (cx + .5) * T, y = (cy + .5) * T, q = room(x, y), d = Math.hypot(x - h.x, y - h.y); if (q >= 1 && (!best || q > best.q || (q === best.q && d < best.d))) best = { x, y, q, d }; }
      if (!best) throw new Error(`no open floor at ${F.place} ${ED.depth || ''}`); return F.put(best.x, best.y);
    },
    /** him d before the nearest wall ('wall'), low wall ('low'), drop ('pit') or deep water ('deep') with three cells of open floor before it, facing it, and the moment with him (a). Turned (--sides), one on that side.
     *  -> the point of its edge before him */
    before(what, d = 20) {
      const L = ED.L, m = L.map, tag = (cx, cy) => m.cell(cx, cy) === 0 && m.floorTags ? m.floorTags[cy * m.w + cx] : null, IS = { wall: (x, y) => m.cell(x, y) === 1 || m.cell(x, y) === 2, low: (x, y) => m.cell(x, y) === 3, pit: (x, y) => tag(x, y) === 'pit', deep: (x, y) => tag(x, y) === 'deep' }, is = IS[what]; if (!is) throw new Error(`before("${what}"): there are ${Object.keys(IS).join(', ')}`);
      const solid = (L.things || []).filter(o => !o.dead && o.solid), ok = (cx, cy) => { const x = (cx + .5) * T, y = (cy + .5) * T; return X.botWalkable(L, x, y) && !solid.some(o => Math.hypot(o.x - x, o.y - y) < 14); }; let best = null;
      for (let cy = 2; cy < m.h - 2; cy++) for (let cx = 2; cx < m.w - 2; cx++) for (const [dx, dy] of F.turned ? [F.way().map(Math.round)] : [[1, 0], [0, 1], [-1, 0], [0, -1]]) if ((dx === 0) !== (dy === 0) && [-1, 0, 1].every(k => is(cx + dx - k * dy, cy + dy + k * dx) && [0, 1, 2].every(q => ok(cx - q * dx - k * dy, cy - q * dy + k * dx)))) { const x = (cx + .5) * T, y = (cy + .5) * T, far = Math.hypot(x - F.h.x, y - F.h.y); if (!best || far < best.far) best = { x: x + dx * T / 2, y: y + dy * T / 2, dx, dy, far }; }
      if (!best) throw new Error(`${F.place} ${ED.depth || ''} has no "${what}" with open floor before it${F.turned ? ' on that side' : ''}`); F.a = Math.atan2(best.dy, best.dx); F.put(best.x - best.dx * d, best.y - best.dy * d); return [best.x, best.y];
    },
    foe(id, ahead, right = 0, { mind, hp, facing, ...o } = {}) {
      const h = F.h, [dx, dy] = F.way(ahead, right); if (ED.L && !X.botWalkable(ED.L, h.x + dx, h.y + dy)) throw new Error(`no floor for a ${id} ${ahead} ahead of him and ${right} to his right: nearer, or another place`); const m = X.spawnMonster(id, h.x + dx, h.y + dy, { instant: true, ...o }); if (!m) throw new Error(`no monster "${id}" (there are ${Object.keys(X.REG.archetypes).join(', ')})`);
      m.vx = m.vy = 0; m.facing = facing === undefined ? Math.atan2(h.y - m.y, h.x - m.x) : F.a + facing; if (m.ai) m.ai.aware = !!mind; m.hp = m.maxHp = hp || Math.max(m.maxHp, 1e5);
      if (!mind) m.arch = Object.assign(Object.create(m.arch), { ai: b => { b.vx *= .8; b.vy *= .8; } }); return m;   // (a mind that wants nothing: what shoves it dies out)
    },
    crowd(n = 8, id = 'husk', o) { const out = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .3; for (let d = i % 2 ? 44 : 30; d > 14; d -= 4) { const [x, y] = F.way(Math.cos(a) * d, Math.sin(a) * d); if (X.botWalkable(ED.L, F.h.x + x, F.h.y + y)) { out.push(F.foe(id, Math.cos(a) * d, Math.sin(a) * d, o)); break; } } } return out; },   // (nearer where there is no floor)
    keg(ahead, right = 0) { const [x, y] = F.way(ahead, right), k = X.party.versus.makeKeg(F.h.x + x, F.h.y + y); ED.L.things.push(k); return k; },
    stage(name, way) { if (!X.MOV.stage(name, way)) throw new Error(`${F.place} ${ED.depth || ''} has no place for "${name}"${way === undefined ? '' : ' that way (' + way + ')'}`); return F; },
    spot(id) { if (!PG.spot(id)) throw new Error(`no station "${id}" here (there are ${Object.keys(PG.spots).join(', ')})`); return F; },
    /** his size, in the yard (START AS: his own, half, one and a half, double) */
    size(v) { const i = [1, .5, 1.5, 2].indexOf(v); if (i < 0) throw new Error(`no size ${v} (1, .5, 1.5, 2)`); PG.startAs('size', i); return F; },
    /** could he stand at (x, y) on the yard's ground level: open floor, nothing solid within his width */
    free(x, y, r = F.h.r || 5) { const m = F.map; for (let i = 0; i < 8; i++) if (!m.walkable(Math.floor((x + Math.cos(i * Math.PI / 4) * r) / T), Math.floor((y + Math.sin(i * Math.PI / 4) * r) / T))) return false; return m.groundAt(x, y, 0, 2) < 3 && !(m.solids || []).some(s => Math.abs(s.x - x) < (s.hx || 6) + r && Math.abs(s.y - y) < (s.hy || 6) + r && (s.z || 0) < 20); },
    // ---- points, in the world
    joint(name, b) { const R = rigOf(b), j = R && R.J && R.J[name]; if (!j || !R.worldOffset) return null; const w = R.worldOffset(j); return [R.x + w[0], R.y + w[1], (R.z || 0) + w[2]]; },
    hand(s = 'R', b) { const R = rigOf(b); return R && R.hand ? R.hand(s) : null; }, foot: (s = 'R', b) => F.joint('foot' + s, b), head(b) { const R = rigOf(b); return R && R.head ? R.head() : null; },
    off(p, q) { if (!p || !q) return NaN; p = pt(p); q = pt(q); return Math.hypot(p[0] - q[0], p[1] - q[1], (p[2] || 0) - (q[2] || 0)); }, near: p => Math.min(F.off(F.hand('L'), p), F.off(F.hand('R'), p)),
    floor(x, y) { const m = F.map; return m && m.groundAt ? m.groundAt(x, y, 0, (F.h.z || 0) + 3) : 0; },
    /** where a point of the world is on the frame drawn last; b's own point, off its feet, as its figure is drawn (in a steep view taller than the world) */
    px(p, b) { look(); const s = g.screen, v = g.view, P = (x, y, z) => { const q = v.p(x, side() ? 0 : y, z); return [q[0] - s.ix + 1, q[1] - s.iy + 1]; }; if (!b) { p = pt(p); return P(p[0], p[1], p[2] || 0); } const R = rigOf(b), at = P(b.x, b.y, b.z || 0), q = E.charView(v).p(p[0] - R.x, p[1] - R.y, p[2] - (R.z || 0)); return [at[0] + q[0], at[1] + q[1]]; },
    // ---- words
    get said() { return yard() ? PG.said : ''; }, get prompt() { if (yard()) return PG.prompt; const p = X.party.promptOf(ED.hero); return p ? String(p.text || p) : null; }, fresh() { F.words = []; was = F.said; return F; },
    line: (id, v) => E.lang.upper(E.t('playground.' + id, v)),
    // ---- pictures
    /** the top left corner, on the frame drawn last, of a picture of him w by h (his feet nearly three quarters down it: over them there is room for Codex, and for arms thrown up), or of one with the point at in its middle */
    corner({ w = 120, h = 100, at = null } = {}) { const H = F.h, p = F.px(at || [H.x, H.y, H.z || 0]); return [Math.round(p[0] - w / 2), Math.round(p[1] - (at ? .5 : .72) * h)]; },
    grab(o = {}) { look(); const { w = 120, h = 100 } = o, [x, y] = F.corner(o), c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, w, h); q.drawImage(g.screen.buf, x, y, w, h, 0, 0, w, h); return c; },
    keep(name, list, scale = 3) { const w = list[0].width * scale, h = list[0].height * scale, c = document.createElement('canvas'); c.width = list.length * (w + 2) - 2; c.height = h; const q = c.getContext('2d'); q.imageSmoothingEnabled = false; q.fillStyle = '#1b1b24'; q.fillRect(0, 0, c.width, h); list.forEach((p, i) => q.drawImage(p, i * (w + 2), 0, w, h)); F.shots[name] = c.toDataURL('image/png'); return F; },
    shot(name, o = {}) { return F.keep(name, [F.grab(o)], o.scale); },
    strip(name, secs, o = {}) { const n = o.n || 8, every = Math.max(1, Math.round(secs * 60 / n)), out = []; for (let i = 0; i < n; i++) { F.tick(every); out.push(F.grab(o)); } return F.keep(name, out, o.scale || 2); }
  };
  return Object.keys(X.CHARACTERS);
}

/** Playwright's Chromium, blind to the machine's controllers (tools/browser.mjs) */
export const launch = async () => (await import('./browser.mjs')).chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

/** a page of its own, the hero there and on his feet (the header) */
export async function visit(browser, { at = 'depth-1', hero = 'wanderer', view = 'iso', query = '', seed = 1, page = 'examples/emberdeep.html', into = null, width = 1280, height = 720, touch = false, early = null, paints = 1 } = {}) {
  const file = resolve(root, page), side = /^playground\/side/.test(at), addr = at.replace(/\{hero\}/g, hero); if (!existsSync(file)) throw new Error(`${page} is not there: node tools/build.mjs builds the page`);
  const ctx = await browser.newContext({ viewport: { width, height }, ...(touch && { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }) }), p = await ctx.newPage(), told = [];
  p.on('pageerror', e => told.push('page error: ' + e.message)); p.on('console', m => { const t = m.text(); if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP):/.test(t) && !/sound is off|GPU lighting unavailable/.test(t))) told.push(m.type() + ': ' + t.slice(0, 300)); });
  const V = { page: p, at: addr, hero, view, problems: () => [...new Set(told)], close: () => ctx.close(),
    async run(fn, arg) {   // (what the page threw comes first in its own words, not in Playwright's)
      try { return await p.evaluate(({ src, arg }) => (0, eval)('(' + src + ')')(window.__F, arg), { src: String(fn), arg }); } catch (e) { throw new Error(String(e.message || e).replace(/^page\.evaluate: (Error: )?/, '').split('\n')[0]); }
      finally { for (const t of await p.evaluate(() => [...window.__ed.game.errors.map(e => `the game caught, ${e.where}: ${e.message}`), ...(window.__noLine || [])].map(String)).catch(() => [])) told.push(/^the game caught/.test(t) ? t : `no such line: ${t} (a player reads its id)`); }
    },
    load: code => p.evaluate(async src => { window.__F.spec = (await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(src))).default; }, code) };
  try {
    const { repeatable } = await import('./filmstrip.mjs'); await p.addInitScript(repeatable, [seed, 60]); await p.addInitScript(noLine); if (early) await p.addInitScript(early);
    await p.goto(`${pathToFileURL(file).href}?${[side ? '' : 'view=' + view, 'character=' + hero, query].filter(Boolean).join('&')}#${addr}`); await p.waitForFunction(() => window.My3D2dge && My3D2dge.current && window.__ed, null, { timeout: 60000, polling: 20 });
    const all = await p.evaluate(hand, paints); if (!all.includes(hero)) throw new Error(`no hero "${hero}" (there are ${all.join(', ')})`);
    await V.run((F, into) => { if (into === null && /^(level|town|proving)$/.test(F.ED.mode)) { F.until(() => F.h && !F.h.act && !F.h.z, 8); F.tick(48); } else F.tick(Math.round((into === null ? 1.5 : into) * 60)); if (F.place === 'yard' || F.place === 'side') F.until(() => F.h, 4); F.zero(); }, into);
  } catch (e) { await ctx.close(); throw e; }
  return V;
}
