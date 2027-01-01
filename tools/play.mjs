// The play file: index.html, at the repository's root, carries every page a player opens, so it is the one file to
// download, open in a browser and send to a friend (D87). Its home is the one `<!-- @play-boot <home> -->` names in the
// labs template: `emberdeep`, Emberdeep's page written over the root as a pick is, its title the first paint (D139), or
// `list`, the Labs list (src/labs.json, the template in its play mode); the list is at ?list and #list (and at #<section
// id>) whatever the home. A pick opens ?play=<id> (and the page's own ?query and #part), and the bootstrap below writes
// that page over the root: the same page the repository's own file is, as files load it, but read from this one.
//   the pages: each lab the list names (examples/<id>.html), and each kit's page (dist/kits/my-3d2dge-<id>.html), by its
//     name: shooter, 3d-action, 3d-shooter. The editions every slice was in (2d and 3d) retired with the kits D274 took:
//     their addresses open the kit their #<slice> names (EDITIONS). Emberdeep's page is here twice: `emberdeep`,
//     without its playground, and `playground`, whole (THE PLAYGROUND APART, below).
//   each page's links to the others become routes (labs.html is the home, '?'; a page's own way home is '?#<its id>',
//     so the home can bring the player back to its place: D127, Emberdeep's quarter since D139), and its module scripts
//     are written inert: document.write never runs a module, so the bootstrap runs them, in their order, once the page
//     is in
//   a script body two pages share (the engine, in every lab; three.js and Rapier, which each 3D kit carries as text and
//     makes modules of itself: packImportmap, tools/build.mjs) is kept once; every page and part sits in a
//     <script type="text/plain">, with each '<' that could end it or open a comment there written as U+E000
//   the home comes first, after its parts, and opens as soon as it is in, about a third of the file; the page with the playground comes next
//     and opens as soon as that is; every other page opens
//     once the whole file is (D251). A player waits for just that much, so its copy here carries its scripts without their
//     comments and the names inside their functions cut short (tools/slim.mjs: a statement to a line, every function by its
//     name, so an error still says where), and its lines without what is for their translators: a quarter less to fetch. Its
//     long scripts are parts too, shared or not, and run from there: the browser reads the page it is handed, not three
//     megabytes of script inside it again; and the engine, the first of them, runs as soon as it is in, while the rest is on
//     its way. The page of its own (examples/emberdeep.html) has everything readable
//   52in1's session client is the file's first script (<!-- @play-client -->), so 52in1 can open it for a round: its home
//     plays it (D250)
// Used by tools/build.mjs (pack), tools/labs-test.mjs (prepare; and window.__play.page(id) at ?list, a page as
// the file carries it), tools/quarter-test.mjs (pages) and tools/replay.mjs (pageFile).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { parse } from 'acorn';
import { slim } from './slim.mjs';
import { shed } from './shed.mjs';
import { beside, PLAYGROUND } from './home-rules.mjs';

const ESC = '\uE000', MARK = '\uE001', SHARE = 20000;   // the escape for '<'; a shared part's mark; a part's least size
const read = (root, f) => {
  if (!existsSync(join(root, f))) throw new Error(`index.html carries ${f}, and it isn't built (node tools/build.mjs builds it)`);
  const s = readFileSync(join(root, f), 'utf8');
  for (const c of [ESC, MARK, HOLE, '\r']) if (s.includes(c)) throw new Error(`${f} holds U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}, which the play file can't carry as it is`);
  return s;
};
const hash = s => createHash('sha1').update(s).digest('hex').slice(0, 12);
/** a page's top-level script elements, read in order past its comments: fn(startTag, body, endTag) returns the element */
const scripts = (html, fn) => html.replace(/<!--[\s\S]*?-->|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)/gi, (m, a, b, c) => a ? fn(a, b, c) : m);
// 52in1's session client, pasted as a session page's first script (Emberdeep's: tools/build.mjs @hub-client; the play
// file's own: @play-client): its banner, written in two parts so this file never holds it whole (52in1's tools find a
// client by it)
const CLIENT = new RegExp('^\\s*/\\*! aihub' + '-session ');

/** the pages the play file carries, in order: [id, file], each lab the list names (Emberdeep's with its second, the playground's, after it), then
 *  each kit the list names (its page in dist/kits/, its id its name); an entry of history (a page retired: its plaque alone) names none */
export function pages(root) {
  const labs = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8')), named = [...new Set(labs.sections.flatMap(S => S.entries.map(L => L.page)).filter(Boolean))];
  const ids = named.filter(id => !id.startsWith('dist/')), kits = named.map(f => (/^dist\/kits\/my-3d2dge-([\w-]+)\.html$/.exec(f) || [])[1]).filter(Boolean);
  return [...ids.flatMap(id => [[id, 'examples/' + id + '.html']].concat(id === 'emberdeep' ? [['playground', 'examples/emberdeep.html']] : [])), ...kits.sort().map(id => [id, 'dist/kits/my-3d2dge-' + id + '.html'])];
}

/** the editions' old addresses (D274), from the kits' ids in name order: { 2d: { '': its first kit, <slice>: its kit },
 *  3d: ... }: ?play=2d#shooter/horizontal is the shooter's page there, ?play=3d#shooter the 3D shooter's, ?play=3d 3D
 *  action's */
export function editions(kits) {
  const out = {};
  for (const id of kits) { const ed = id.startsWith('3d-') ? '3d' : '2d', E = out[ed] || (out[ed] = { '': id }); E[id.replace(/^3d-/, '')] = id; }
  return out;
}

/** the file a route plays: pageFile(root, 'shooter') is 'dist/kits/my-3d2dge-shooter.html' (null: none); an edition's old
 *  address (2d, 3d) the kit its hash names (pageFile(root, '3d', '#shooter') the 3D shooter's) */
export const pageFile = (root, id, hash = '') => {
  const list = pages(root), all = editions(list.filter(p => p[1].startsWith('dist/kits/')).map(p => p[0])), E = Object.hasOwn(all, id) && all[id], s = hash.replace(/^#/, '').split('/')[0];
  if (E) id = (Object.hasOwn(E, s) && E[s]) || E[''];
  return (list.find(p => p[0] === id) || [])[1] || null;
};

/* THE PLAYGROUND APART. Whoever opens the file waits for every byte of the home before the title is there, and the playground (src/emberdeep/93-playground.js) is a sixth of the game that
 * few of them will open, and that grows. So Emberdeep's page is here twice, and what only the playground needs comes after the home: `emberdeep`, the home, goes without
 *   the playground    the parts of the game share one scope, but to the others the playground is one name in it, PG: where its value is, the home has the door's (PG_DOOR, 93-door.js). Its lines go with it
 *   what of the engine nobody in the home can reach    every class of the engine's that no script there makes, with what hangs on it: E.Mover, E.Platformer and more (tools/shed.mjs says how that is known)
 * and `playground` is the page whole. Each has its scripts whole, one scope as ever: a script here is a text with holes in it, and what goes in them, the home's or the whole one's, is a part of its own (apart).
 *   Which of the two opens, the address says: #playground/... the whole one, anything else the home. Going from one to the other is the same address with another #part, and the file read again: another ?query
 * would be another file to a browser, and all of it fetched anew (Chromium, from a host that answers as 52in1's does, asks for 0 KB the first way and 4.6 MB the second).
 * A session that is recorded or replayed (E.session) has the whole page, so that it can go in and nothing of it is lost; a round of 52in1 never has it */
const OURS = 'emberdeep', WHOLE = 'playground', HOLE = '\uE002', HERE = '"@ a hole"', joins = new Map(), its = {};   // (for pack to put in the file: joins, a script put together here -> its text with holes and what is in them; its, the playground's own lines as text)
/** a script for a player's copy (slim), told apart: { home, whole }, whole as it is, home with what each of cuts puts in its place ({ start, end, put }; cls: a class). The names inside its functions are cut short over the
 *  whole of it, what is put in too, so either goes in the holes */
function apart(js, cuts) {
  // both are written where the one was, marks round them (an expression's in a list: mark, the one, mark, the other, mark; a class's as statements, the one in brackets under another name), and the marks say afterwards where each is
  let src = '', at = 0; for (const c of cuts) { src += js.slice(at, c.start) + (c.cls ? `${HERE};{${c.put.replace(/^class (\w+)/, 'class $1__')}}${HERE};${js.slice(c.start, c.end)}\n${HERE};` : `(${HERE},${c.put},${HERE},${js.slice(c.start, c.end)},${HERE})`); at = c.end; }
  const S = slim(src + js.slice(at), 3, true).replaceAll('</script', '<\\/script').split(HERE); if (S.length !== 3 * cuts.length + 1) throw new Error('tools/play.mjs: a script told apart has ' + (S.length - 1) + ' marks, not ' + 3 * cuts.length);
  const one = (t, cls, was) => { const m = (cls ? was ? /^;?([^]*)$/ : /^;?\s*\{class (\w+)__([^]*)\}\s*$/ : /^,([^]*),$/).exec(t); if (!m) throw new Error('tools/play.mjs: a script could not be told apart at ' + t.slice(0, 80)); return cls && !was ? 'class ' + m[1] + m[2] : m[1]; };
  const text = ['\n' + S[0], ...cuts.map((c, i) => S[3 * i + 3])].join(HOLE) + '\n', put = cuts.map((c, i) => one(S[3 * i + 1], c.cls)).join(HOLE), was = cuts.map((c, i) => one(S[3 * i + 2], c.cls, true)).join(HOLE), out = { home: fill(text, put), whole: fill(text, was) };
  for (const k in out) new vm.Script(out[k]);   // (each still reads as a script)
  joins.set(out.home, [text, put]).set(out.whole, [text, was]); return out;
}
/** a text with its holes filled, by the pieces of another in turn */
const fill = (text, by) => { const F = by.split(HOLE); return text.split(HOLE).map((t, i) => (i ? F[i - 1] : '') + t).join(''); };
/** where the playground is in Emberdeep's script: the value of PG */
function playgroundIn(js) {
  const fn = parse(js, { ecmaVersion: 'latest' }).body[0].expression.callee, at = fn && fn.body.body.flatMap(n => n.declarations || []).find(d => d.id.name === 'PG');
  if (!at) throw new Error('tools/play.mjs: Emberdeep\'s script declares no PG at its top (src/emberdeep/93-playground.js): the playground cannot be told apart');
  return [{ start: at.init.start, end: at.init.end, put: 'PG_DOOR' }];
}
/** a page's lines as a player's copy needs them: the words, and how long each may grow. What tells a translator about them
 *  (notes, names, the brief) stays in the page of its own and in the lines files. On one line, its words from LINES on. mine: which are the playground's alone; they come first (whole), or are left out */
const LINES = '"lines":{', LONG = '"max":{', playLines = (json, mine, whole) => {
  const { version, language, lines, max = {} } = JSON.parse(json), say = o => JSON.stringify(o).slice(1, -1).replace(/</g, '\\u003c'), some = (o, on) => say(Object.fromEntries(Object.entries(o).filter(([id]) => mine(id) === on)));
  const block = (k, o) => { its[k] = some(o, true) + ','; return k + (whole ? its[k] : '') + some(o, false) + '}'; };
  return '{' + say({ version, language }) + ',' + block(LINES, lines) + ',' + block(LONG, max) + '}';
};

/** a page as the play file carries it: its links to the others are routes, its way home '?#<self>' (self, the page's own
 *  id: its place in the home; '?' with none), its modules inert, and its session client left out: the file
 *  has one copy, its own first script (D250), whose window.AIHub is the home's too (document.write keeps the window), so
 *  52in1's tools find that one and bring it up to date, never a second packed inside (D159). The home's scripts slim
 *  (tools/slim.mjs), its lines without their notes (above); and so are the playground's page's, which is the home's with the playground in it */
export function prepare(html, ids, self = '') {
  const ours = self === OURS || self === WHOLE, back = ours ? OURS : self;
  const link = html.replace(/(["'])((?:\.\.\/)?(?:examples\/|dist\/(?:kits\/)?)?([\w-]+)\.html)([?#][^"'\s]*)?\1/g, (m, q, path, base, tail = '') => {
    const to = (id, t) => q + '?play=' + id + (t.startsWith('?') ? '&' + t.slice(1) : t) + q;
    if (base === 'labs' || base === 'index') return q + '?' + (back ? '#' + back : '') + q;
    if (ids.includes(base)) return to(base, tail);
    const k = /^my-3d2dge-([\w-]+)$/.exec(base);   // (a kit's page: by its name, as the file carries it)
    return k && ids.includes(k[1]) ? to(k[1], tail) : m;
  });
  if (!ours) return scripts(link, (a, b, c) => a === '<script type="module">' ? '<script type="text/x-play-module">' + b + c : a === '<script>' && CLIENT.test(b) ? '' : a + b + c);
  const { got, mine } = told(link);
  return scripts(link, (a, b, c) => a === '<script type="application/json" id="game-lines">' ? a + playLines(b, mine, self === WHOLE) + c
    : a === '<script>' && CLIENT.test(b) ? '' : a === '<script>' && got.has(b) ? a + ((self === WHOLE && got.get(b).whole) || got.get(b).home) + c : a + b + c);
}
/** Emberdeep's own scripts (tools/build.mjs heads each with where it is from) as its two pages have them: { got: each -> { home, whole }, mine: is a line the playground's alone? }. The game's is told apart at its playground, then
 *  the engine at what no other script of the home's makes; the rest are slim */
let twice = null; function told(html) {
  if (twice && twice.html === html) return twice;
  const from = b => (/^\s*\/\* ---- inlined from (\S+)/.exec(b) || [])[1], got = new Map(), all = []; scripts(html, (a, b) => { if (a === '<script>' && from(b)) all.push(b); return ''; });
  const game = all.find(b => from(b) === 'src/emberdeep'), engine = all.find(b => from(b) === 'engine/my-3d2dge.js'); got.set(game, apart(game.trim(), playgroundIn(game.trim())));
  for (const b of all) if (b !== game && b !== engine) got.set(b, { home: '\n' + slim(b.trim(), 3, true).replaceAll('</script', '<\\/script') + '\n' });
  got.set(engine, apart(engine.trim(), shed(engine.trim(), [...got.values()].map(g => g.home)).cuts));
  // (the playground's lines are its own but for those another part asks for, by the id or by how it begins)
  const said = [...new Set(got.get(game).home.match(/(?<=["'`])playground\.[\w.]*/g))], mine = id => id.startsWith('playground.') && !said.some(s => id.startsWith(s));
  return (twice = { html, got, mine });
}

/** the bootstrap, in the play file's head. On ?play=<id>, that page over the root. At the root, the home @play-boot
 *  names: 'emberdeep' writes Emberdeep's page over the root as it writes a pick, the address's hash kept (#town,
 *  #museum, a page's way home #<its id>: its places' routes), its splash showing while the file is read (D139), the
 *  root's lines and translations put in its head (D140); 'list',
 *  or a list form of the address (?list, #list, #<section id>), is the list itself, window.__play for tools (its pages,
 *  as the file carries them). Where the address names the playground (#playground/...), or a session is recorded or replayed, it is
 *  Emberdeep's page with the playground in it (THE PLAYGROUND APART, above), and the splash says what is on its way, with a way back
 *  to the Gallery once the home is in. A home that doesn't start falls back to the list (D124's runner, pointed at Emberdeep):
 *  no Emberdeep once written, a step of its boot that fails, a boot that doesn't end in 30 s of the page's visible time,
 *  or no step of its game in 3 s after it, and the root reloads as the list (?list, at the section the address named);
 *  asleep in a recorded or replayed session. Opened by 52in1 for a round (its client, the file's first script, says so),
 *  the file is its home whatever the address says, and never the list: a home that didn't start tells the hub, which
 *  skips the copy; how long a copy may take to load is the hub's to say (D250) */
function boot(ESC, MARK, HOLE, LINES, LISTS, HOME, EDITIONS) {
  const $ = sel => document.querySelector(sel), un = s => s.split(ESC).join('<'), part = h => $('script[data-part="' + h + '"]');
  /** what a mark stands for: a part, or one with holes in it, filled by another's pieces in turn ('<its id>/<the other's>'). at: where the parts are held */
  const text = (h, at = part) => { const [t, by] = h.split('/').map(k => un(at(k).textContent)), F = by === undefined ? null : by.split(HOLE); return F ? t.split(HOLE).map((s, i) => (i ? F[i - 1] : '') + s).join('') : t; };
  /** a page's own text, its parts' marks in it; one that is another's but for a few words (data-of) says which it has in their place: [[theirs, its own], ...] */
  const held = id => { const el = $('script[data-page="' + id + '"]'), s = el && un(el.textContent); return el && el.dataset.of ? JSON.parse(s).reduce((t, [a, b]) => t.replace(a, () => b), held(el.dataset.of)) : s; };
  const page = (id, run) => {   // a page whole: its text, each part put back (run: a word that runs it, in the place of one that is a plain script)
    const s = held(id); return s === null ? null : s.replace(new RegExp('(<script>)?' + MARK + '([\\w/]+)' + MARK, 'g'), (m, plain, h) => (plain || '') + (plain && run ? run(h) : text(h)));
  };
  const q = new URLSearchParams(location.search), hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
  const round = HOME === 'emberdeep' && !!(window.AIHub && window.AIHub.active);   // (52in1 opened it for a round)
  // a page that became a place of Emberdeep's (D259): its old address opens Emberdeep there, the rest of its query kept
  // (the Moves playground's ?play=moves, and the name of the page that has the playground now; its side course and the Gallery's reel for it went, and their addresses open the yard)
  const PLAYGROUND = /^(gallery\/)?playground(\/|$)/, MOVED = new Map([['moves', () => 'playground'], ['playground', h => PLAYGROUND.test(h) ? h : 'playground' + (h && '/' + h)]]), was = q.get('play');
  if (!round && MOVED.has(was)) { if (HOME === 'emberdeep') q.delete('play'); else q.set('play', 'emberdeep'); const rest = q.toString(); location.replace(location.pathname + (rest ? '?' + rest : '') + '#' + MOVED.get(was)(hash())); return; }
  // an edition's old address (D274: ?play=2d, ?play=3d, the pages of every slice): the kit its #<slice> names (the
  // edition's first without one), the rest of the address kept: ?play=2d#shooter/horizontal is ?play=shooter#shooter/horizontal
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null, ed = !round && own(EDITIONS, was);
  if (ed) { q.set('play', own(ed, hash().split('/')[0]) || ed['']); location.replace(location.pathname + '?' + q.toString() + location.hash); return; }
  const listView = !round && (q.has('list') || LISTS.includes(hash())), home = round || (!q.get('play') && HOME === 'emberdeep' && !listView), asked = home ? 'emberdeep' : q.get('play');
  // a session on tape, or being taped (E.session)
  const taped = (() => { try { return !!window.__my3d2dgeReplay || /[?&]record=1\b/.test(location.search) || localStorage.getItem('my3d2dge:record') === '1'; } catch (e) { return false; } })();
  // which of Emberdeep's two pages: ours, it is one of them; there, the address names the playground; splash, the root's own shows while the file is read. (there and id change once at the most: turn)
  const ours = asked === 'emberdeep'; let there = !round && PLAYGROUND.test(hash()), id = ours && !round && (there || taped) ? 'playground' : asked; const splash = home || id === 'playground';
  /** the list, for good: at the section the address names (a road's, a kit's, a lab's), the home's game gone */
  const toList = why => {
    const P = window.__play; if (P.failed) return; P.failed = true;
    if (round) { console.warn('my-3D2dge: the play file could not play the round: ' + why); window.AIHub.fail('my-3D2dge: ' + why); return; }
    const h = hash(), m = /^(?:at\/)?([\w-]+)(?:\/|$)/.exec(h), sec = h === 'gate' ? 'line' : m && LISTS.includes(m[1]) ? m[1] : null;
    console.warn('my-3D2dge: the play file\'s home fell back to the list: ' + why);
    location.replace('?list' + (sec ? '#' + sec : ''));
  };
  window.__play = { home: HOME, lists: LISTS, booted: home, failed: false, fail: toList,
    /** a page as the file carries it (null: none), and the pages' ids: the root's own data, there while the list is (?list) */
    page, ids: () => [...document.querySelectorAll('script[data-page]')].map(e => e.dataset.page) };
  if (!id) return;
  const hide = document.createElement('style');
  hide.textContent = splash ? 'html,body{background:#05040a!important}body>:not(#e3-boot){display:none!important}' : 'html,body{background:#000!important}body{display:none}';   // (important: the list's own styles come after this, and its light paper stood there until the splash was in)
  if (splash) document.documentElement.classList.add('play-home');   // (the root's splash shows while the file is read: the template's CSS)
  document.head.appendChild(hide);
  /** the splash is in (a script right after it calls this): on the way to the playground it says so, in the words the door says it with (93-door.js), which the head has */
  const word = k => { try { return JSON.parse(document.getElementById('game-lines').textContent).lines[k] || ''; } catch (e) { return ''; } };   // (no lines to be read there)
  window.__play.splash = () => { const sp = there && splash && $('#e3-boot span'), w = sp && word('door.coming'); if (w) sp.textContent = w; };
  /** a way back from a splash that says the playground is on its way: a button under its bar, and Esc, which this takes before the browser does (its Stop) and before the game (whose next screen Esc would leave too). The
   *  door has it (93-door.js) for as long as it waits for an answer, and the file from the moment the home is in (come). It is there at once and still: once a page is on
   *  its way to another, WebKit asks it for no more frames and moves no animation of its. Returns what takes it away */
  window.__play.way = (says, go) => {
    const el = $('#e3-boot'), b = document.createElement('button'), key = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); go(); } }; if (!el) return () => {};
    b.type = 'button'; b.textContent = says; b.onclick = () => go(); b.style.cssText = 'align-self:flex-start;margin-top:6px;min-height:44px;padding:8px 16px;border:1px solid #ffffff40;border-radius:6px;background:#ffffff14;color:#fff;font:600 13px system-ui,sans-serif;cursor:pointer';
    el.appendChild(b); addEventListener('keydown', key, true); return () => { b.remove(); removeEventListener('keydown', key, true); };
  };
  let opened = false, ran = null, read = null, leaving = false; const came = {};   // (came: Emberdeep's pages that are all in)
  addEventListener('beforeunload', () => { leaving = true; });
  /** the home's engine, run as soon as it is in (a script right after it calls this): the tenth of a second a phone takes over
   *  it passes while the rest is still coming. The home's page is written over this one later and takes every listener with
   *  it, so those the engine adds are kept (ran), and open adds them again; and it doesn't see this page's splash, which it
   *  would take for its own. Not while a session is recorded or replayed (E.session): it goes by the page it starts in */
  if (splash && !taped) window.__play.first = (h, of, hub) => {
    if (of !== id) return;
    const kept = [], sp = $('#e3-boot'), at = document.createComment(''), s = document.createElement('script'); if (sp) sp.replaceWith(at);
    for (const t of [window, document]) t.addEventListener = (...a) => { kept.push([t, a]); EventTarget.prototype.addEventListener.apply(t, a); };
    try {
      s.textContent = text(h); document.head.appendChild(s);
      // Overlap the welcome with loading the game. Capture the client's message listener too:
      // document.open clears it, and the same window must still hear the card and the start.
      if (round && window.My3D2dge) {
        const session = document.createElement('script'); session.textContent = text(hub); document.head.appendChild(session);
        window.My3D2dge.Hub.preconnect({ card: true });
      }
    } finally { for (const t of [window, document]) delete t.addEventListener; if (sp) at.replaceWith(sp); }
    if (window.My3D2dge) ran = { h, hub: round ? hub : null, kept };
  };
  /** the home's own script, read as soon as the last of it is in (a script right after it calls this), while its small parts and its words are still on their way: the quarter of a second a slow phone
   *  takes to read two megabytes of it has then passed before the page is there, and only running it is left. It is a function for that, in brackets, which has a browser get it ready at once and not when it is called */
  window.__play.read = (h, of) => { if (of !== id) return; const s = document.createElement('script'); s.textContent = '__play.game = (function () {' + text(h) + '})'; document.head.appendChild(s); s.remove(); if (window.__play.game) read = h; };
  /** the page over the root, once: Emberdeep's as soon as its own part of the file is in (come, which a script right after it
   *  calls with its id, the rest still on its way: D251), any other once the whole file is */
  const open = () => {
    if (opened) return;
    if (HOME === 'emberdeep' && ours && !came[id]) {   // the file has ended, and this page is not all in it
      if (leaving) return;   // (loaded again or left while it was arriving: Firefox ends the page so, and what it opened now would win over where he is going)
      if (there && !taped && came.emberdeep) return turn(true);
    }
    opened = true; const parts = {};   // (its scripts, each held here till the page comes to it: the page they are in goes)
    let html = HOME === 'emberdeep' && ours && !came[id] ? null : page(id, ours && (h => { if (ran && (h === ran.h || h === ran.hub)) return ''; for (const k of h.split('/')) parts[k] = part(k); return '__play.run("' + h + '")'; }));
    if (html === null && home) return toList('the file has no Emberdeep');
    if (html === null) { hide.remove(); const sp = $('#e3-boot'); if (sp) sp.remove(); document.body.insertAdjacentHTML('afterbegin', '<p class="missing">This file has no page called <b></b>. Here is everything it has.</p>'); $('.missing b').textContent = id; return; }
    /** one of its scripts, run where the page has it: a plain script put in runs at once, as the page's own would */
    if (ours) window.__play.run = h => { const s = document.createElement('script'), f = h === read && window.__play.game; if (!f) s.textContent = text(h, k => parts[k]); for (const k of h.split('/')) delete parts[k]; document.currentScript.replaceWith(s); if (f) { window.__play.game = null; f(); } };
    // the home's words (D140): the root's lines (the quarter's, the list's, the engine's) and the translations put beside
    // them go into Emberdeep's page, so E.t reads them there: the root's lines written into the page's own block (its
    // head's, D145: E.t reads the first), before its own, which win a clash (the later of two is read), else a block put
    // in, and the translations just before its head's closing tag (its only one). This code never spells that tag (it is
    // in the root's head, which 52in1 reads up to the first one), nor a script's closing tag in full (the head's script
    // would end there)
    if (home) {
      const tag = id => '<script type="application/json" id="' + id + '">', block = (id, text) => tag(id) + text + '<\/script>\n';   // (never the block's tag spelt whole: 52in1 reads the first it finds, in a script too)
      const R = document.getElementById('game-lines'), T = document.getElementById('game-translations');
      let add = '';
      if (R) {
        const i = html.indexOf(tag('game-lines')), k = i < 0 ? -1 : html.indexOf(LINES, i) + LINES.length;
        let own = ''; try { own = JSON.stringify(JSON.parse(R.textContent).lines || {}).slice(1, -1).replace(/</g, '\\u003c'); } catch (e) { /* no lines to be read there */ }
        if (i < 0) add += block('game-lines', R.textContent); else if (own && k > i) html = html.slice(0, k) + own + (html[k] === '}' ? '' : ',') + html.slice(k);
      }
      if (T) add += block('game-translations', T.textContent);
      if (add) html = html.replace(/<\/head>/, m => add + m);
    }
    document.open(); if (ran) for (const [t, a] of ran.kept) t.addEventListener(...a);
    // the address turned to the playground's (its door writes it: 93-door.js) or away from it (the browser's Back): the page it names, the file read again
    if (ours && !round && !taped) addEventListener('hashchange', () => { if (PLAYGROUND.test(hash()) !== there) location.reload(); });
    document.write(html); document.close();
    // document.write never runs a module, so the page's last one goes back in, importing the ones before it: they run in the
    // page's order (put back side by side, Firefox runs each as it is ready: the game before the 3D engine it needs)
    const inert = [...document.querySelectorAll('script[type="text/x-play-module"]')], last = inert.pop();
    if (last) {
      const s = document.createElement('script'), first = inert.map(o => 'import ' + JSON.stringify(URL.createObjectURL(new Blob([o.textContent], { type: 'text/javascript' }))) + ';');
      s.type = 'module'; s.async = false; s.textContent = first.join('') + last.textContent; last.replaceWith(s);
    }
    if (home) watch();
  };
  /** from the way to the playground back to the title: the home came in before it, so it opens with no more asked for. He thinks better of it, or the file ends before the playground is in (lost: the line
   *  is gone, and he is told so) */
  const turn = lost => {
    if (opened) return; there = false; id = 'emberdeep'; ran = read = window.__play.game = null;   // (what has run or been read of the other page is not this one's)
    try { history.replaceState(Object.assign({}, history.state, { door: 'title', lost }), '', location.pathname + location.search); } catch (e) { /* no history */ }   // (as the door writes it, which reads it there: 93-door.js)
    open();
  };
  window.__play.come = which => {
    came[which] = true; if (which === id) setTimeout(open, 0);   // (out of the parser, which lets no script it runs open the document)
    else if (which === 'emberdeep' && there && !taped) window.__play.way(word('door.back'), () => turn(false));
  };
  addEventListener('DOMContentLoaded', open);
  /** the home's watchdog: Emberdeep there once written (its handle, window.__ed); its boot's steps run on its own
   *  screen, one a frame, as long as they take (game.booted: up to 30 s of the page's visible time; a step that fails,
   *  game.bootError, at once), then a step of its game within 3 s. Visible time: a tick counts only when the page was
   *  visible at both its ends, never more than 250 ms (a hidden tab steps nothing and its timers slow, so the first tick
   *  once shown can span minutes; a long step of the boot blocks the ticks, so it counts at most a tick), and was given
   *  a frame in it: a window that is covered, or a pane that is put away, may say that it is visible and get none, and
   *  then no game steps, nor is it broken */
  function watch() {
    const S = window.My3D2dge && window.My3D2dge.session;
    if (S && (S.recording || S.replaying)) return;
    if (!window.__ed || !window.__ed.game) return toList('Emberdeep did not start');
    if (round) return;   // (Emberdeep tells the hub of a boot that fails: 99-start.js)
    const g = window.__ed.game, vis = () => document.visibilityState === 'visible';
    let booted = false, t0 = g.time, seen = 0, t = performance.now(), was = vis(), frames = 0, had = 0, over = false;
    const look = () => { frames++; if (!over) requestAnimationFrame(look); }, end = () => { over = true; clearInterval(iv); }; requestAnimationFrame(look);
    Promise.resolve(g.booted).then(() => { if (g.bootError) return toList('Emberdeep\'s boot failed: ' + g.bootError); booted = true; t0 = g.time; seen = 0; });
    const iv = setInterval(() => {
      const now = performance.now(), v = vis(); if (v && was && frames > had) seen += Math.min(now - t, 250); had = frames; was = v; t = now;
      if (window.__play.failed || (booted && g.time > t0)) { end(); return; }
      if (seen >= (booted ? 3000 : 30000)) { end(); toList(booted ? 'Emberdeep stepped no frame in 3 s' : 'Emberdeep\'s boot did not end in 30 s'); }
    }, 100);
  }
}

/** the play file's parts: { boot } for its head; { body } for the end of its body: the data (the shared parts, the
 *  pages). lists: the list forms of the address (list and each section's id); home: 'emberdeep' or 'list' */
export function pack(root, { lists = ['list'], home = 'list' } = {}) {
  // the playground told apart is what PG holds: whatever stands beside it in its part would go to the home, unseen (tools/home-rules.mjs, which holds the other parts to the home too: node tools/ed-syntax.mjs)
  const own = 'src/emberdeep/' + PLAYGROUND, js = read(root, own), more = beside(js).map(b => js.slice(0, b.at).split('\n').length + ': ' + b.what); if (more.length) throw new Error(`${own} holds more than PG, and the play file's home would carry it: put it inside PG (line ${more.slice(0, 5).join('; line ')}${more.length > 5 ? '; and ' + (more.length - 5) + ' more' : ''})`);
  const list = pages(root), ids = list.map(p => p[0]), texts = new Map(list.map(([id, f]) => [id, prepare(read(root, f), ids, id)]));
  // the parts: a script body of SHARE characters or more that two pages or more carry, or that is one of Emberdeep's plain scripts; one put together here is as many parts as it has pieces (apart)
  const parts = new Map(), n = new Map(), told = {}, mark = L => MARK + L.map(s => { const h = hash(s); parts.set(h, s); return h; }).join('/') + MARK;
  for (const [id, s] of texts) scripts(s, (a, b) => { if (b.length >= SHARE) { const h = hash(b); n.set(h, (n.get(h) || 0) + (a === '<script>' && (id === OURS || id === WHOLE) ? 2 : 1)); } return ''; });
  const marked = new Map([...texts].map(([id, s]) => [id, scripts(s, (a, b, c) => { if (joins.has(b)) (told[id] = told[id] || []).push(b = mark(joins.get(b))); else if (b.length >= SHARE && n.get(hash(b)) > 1) b = mark([b]); return a + b + c; })]));
  // the page with the playground is the home's but for what is in its scripts' holes and its lines, so the file has just what is other in it: [the home's words, its own], its lines a part each
  const of = new Map(); if (told[OURS]) of.set(WHOLE, [...told[OURS].map((m, i) => [m, told[WHOLE][i]]), ...[LINES, LONG].map(k => [k, k + mark([its[k]])])]);
  const MARKS = new RegExp(MARK + '([\\w/]+)' + MARK, 'g'), refs = s => [...s.matchAll(MARKS)].map(m => m[1]), whole = s => s.replace(MARKS, (m, h) => { const [t, by] = h.split('/').map(k => parts.get(k)); return by === undefined ? t : fill(t, by); });
  for (const [id, L] of of) if (whole(L.reduce((t, [a, b]) => t.replace(a, () => b), marked.get(OURS))) !== texts.get(id)) throw new Error('tools/play.mjs: the page ' + id + ', put together from the home\'s, is not the page it should be');
  const esc = s => s.replace(/<(?=!--|\/?script)/gi, ESC), out = new Set(); let body = '';
  const share = h => { for (const k of h.split('/')) if (!out.has(k)) { out.add(k); body += `<script type="text/plain" data-part="${k}">${esc(parts.get(k))}</script>\n`; } }, word = (f, ...v) => { body += `<script>window.__play && __play.${f} && __play.${f}(${v.map(x => JSON.stringify(x)).join(', ')});</script>\n`; };
  const text = id => (of.has(id) ? JSON.stringify(of.get(id)) : marked.get(id)), paged = id => { if (!out.has(id)) { out.add(id); body += `<script type="text/plain" data-page="${id}"${of.has(id) ? ` data-of="${OURS}"` : ''}>${esc(text(id))}</script>\n`; } };
  // the home first, after the parts it refers to and no others, a word to the bootstrap after its engine, one after the game's script and
  // one that it is all here: a player who came for it waits for a third of the file, not the whole (D251). Then the page with the playground, after the parts that only it has, in the same way
  if (home === OURS) for (const id of [OURS, WHOLE]) {
    const [engine, game] = told[id].map(m => m.slice(1, -1));
    // The hub is a separate script. Offer its part with the core so a round can send its hello
    // before the game arrives. Outside a round it still runs in its place on the page.
    const hub = refs(text(OURS)).find(h => parts.get(h)?.trimStart().startsWith('/* ---- inlined from engine/modules/hub.js '));
    if (!hub) throw new Error('tools/play.mjs: the home has no hub module for its session');
    share(engine); share(hub); word('first', engine, id, hub); share(game); word('read', game, id);
    refs(text(id)).filter(h => id === OURS || !told[OURS].includes(MARK + h + MARK)).forEach(share); paged(id); word('come', id);
  }
  for (const h of parts.keys()) share(h);
  for (const id of ids) paged(id);
  const args = [ESC, MARK, HOLE, LINES, lists, home, editions(list.filter(p => p[1].startsWith('dist/kits/')).map(p => p[0]))].map(v => JSON.stringify(v)).join(', ');
  // the bootstrap sits raw in the root's head: a script's closing tag would end it there, and the head's own closing
  // tag would end the head where 52in1 reads it, so its code never spells either in full (nor opens a comment); nor a
  // lines block's opening tag, which 52in1's reader (lib/hub/head.mjs blockData) would take for the block itself
  const code = `(${boot.toString()})(${args});`, bad = /<\/script|<\/head|<!--|<script\b[^>]*\bid\s*=\s*["']?game-(?:lines|translations)\b/i.exec(code);
  if (bad) throw new Error('tools/play.mjs: the bootstrap spells ' + bad[0] + ' (write it as <\\/script, a regular expression, or in two pieces)');
  return { boot: `<script>${code}</script>`, body, pages: list, parts: parts.size };
}
