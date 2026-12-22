// The play file: index.html, at the repository's root, carries every page a player opens, so it is the one file to
// download, open in a browser and send to a friend (D87). Its home is the one `<!-- @play-boot <home> -->` names in the
// labs template: `emberdeep`, Emberdeep's page written over the root as a pick is, its title the first paint (D139), or
// `list`, the Labs list (src/labs.json, the template in its play mode); the list is at ?list and #list (and at #<section
// id>) whatever the home. A pick opens ?play=<id> (and the page's own ?query and #part), and the bootstrap below writes
// that page over the root: the same page the repository's own file is, as files load it, but read from this one.
//   the pages: each lab the list names (examples/<id>.html), and each kit's page (dist/kits/my-3d2dge-<id>.html), by its
//     name: shooter, 3d-action, 3d-shooter. The editions every slice was in (2d and 3d) retired with the kits D274 took:
//     their addresses open the kit their #<slice> names (EDITIONS). The Mocap Lab's CMU library (examples/cmu-lib, 68 MB)
//     stays out.
//   each page's links to the others become routes (labs.html is the home, '?'; a page's own way home is '?#<its id>',
//     so the home can bring the player back to its place: D127, Emberdeep's quarter since D139), and its module scripts
//     are written inert: document.write never runs a module, so the bootstrap runs them, in their order, once the page
//     is in
//   a script body two pages share (the engine, in every lab; three.js and Rapier, which each 3D kit carries as text and
//     makes modules of itself: packImportmap, tools/build.mjs) is kept once; every page and part sits in a
//     <script type="text/plain">, with each '<' that could end it or open a comment there written as U+E000
//   the home comes first, after its parts, and opens as soon as it is in, about a third of the file; every other page opens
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
import { slim } from './slim.mjs';

const ESC = '\uE000', MARK = '\uE001', SHARE = 20000;   // the escape for '<'; a shared part's mark; a part's least size
const read = (root, f) => {
  if (!existsSync(join(root, f))) throw new Error(`index.html carries ${f}, and it isn't built (node tools/build.mjs builds it)`);
  const s = readFileSync(join(root, f), 'utf8');
  for (const c of [ESC, MARK, '\r']) if (s.includes(c)) throw new Error(`${f} holds U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}, which the play file can't carry as it is`);
  return s;
};
const hash = s => createHash('sha1').update(s).digest('hex').slice(0, 12);
/** a page's top-level script elements, read in order past its comments: fn(startTag, body, endTag) returns the element */
const scripts = (html, fn) => html.replace(/<!--[\s\S]*?-->|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)/gi, (m, a, b, c) => a ? fn(a, b, c) : m);
// 52in1's session client, pasted as a session page's first script (Emberdeep's: tools/build.mjs @hub-client; the play
// file's own: @play-client): its banner, written in two parts so this file never holds it whole (52in1's tools find a
// client by it)
const CLIENT = new RegExp('^\\s*/\\*! aihub' + '-session ');

/** the pages the play file carries, in order: [id, file], each lab the list names, then each kit the list names (its
 *  page in dist/kits/, its id its name); an entry of history (a page retired: its plaque alone) names none */
export function pages(root) {
  const labs = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8')), named = [...new Set(labs.sections.flatMap(S => S.entries.map(L => L.page)).filter(Boolean))];
  const ids = named.filter(id => !id.startsWith('dist/')), kits = named.map(f => (/^dist\/kits\/my-3d2dge-([\w-]+)\.html$/.exec(f) || [])[1]).filter(Boolean);
  return [...ids.map(id => [id, 'examples/' + id + '.html']), ...kits.sort().map(id => [id, 'dist/kits/my-3d2dge-' + id + '.html'])];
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

/** a page's lines as a player's copy needs them: the words, and how long each may grow. What tells a translator about them
 *  (notes, names, the brief) stays in the page of its own and in the lines files. On one line, its words from LINES on */
const LINES = '"lines":{', playLines = json => { const { version, language, lines, max } = JSON.parse(json); return JSON.stringify({ version, language, lines, max }).replace(/</g, '\\u003c'); };

/** a page as the play file carries it: its links to the others are routes, its way home '?#<self>' (self, the page's own
 *  id: its place in the home; '?' with none), its modules inert, and its session client left out: the file
 *  has one copy, its own first script (D250), whose window.AIHub is the home's too (document.write keeps the window), so
 *  52in1's tools find that one and bring it up to date, never a second packed inside (D159). The home's scripts slim
 *  (tools/slim.mjs), its lines without their notes (above) */
export function prepare(html, ids, self = '') {
  const link = html.replace(/(["'])((?:\.\.\/)?(?:examples\/|dist\/(?:kits\/)?)?([\w-]+)\.html)([?#][^"'\s]*)?\1/g, (m, q, path, base, tail = '') => {
    const to = (id, t) => q + '?play=' + id + (t.startsWith('?') ? '&' + t.slice(1) : t) + q;
    if (base === 'labs' || base === 'index') return q + '?' + (self ? '#' + self : '') + q;
    if (ids.includes(base)) return to(base, tail);
    const k = /^my-3d2dge-([\w-]+)$/.exec(base);   // (a kit's page: by its name, as the file carries it)
    return k && ids.includes(k[1]) ? to(k[1], tail) : m;
  });
  const home = self === 'emberdeep', code = /^\s*\/\* ---- inlined from /;   // (the home's scripts: tools/build.mjs heads each so)
  return scripts(link, (a, b, c) => a === '<script type="module">' ? '<script type="text/x-play-module">' + b + c
    : home && a === '<script type="application/json" id="game-lines">' ? a + playLines(b) + c
    : a === '<script>' && CLIENT.test(b) ? '' : home && a === '<script>' && code.test(b) ? a + '\n' + slim(b.trim().replaceAll('<\\/script', '</script'), 3, true).replaceAll('</script', '<\\/script') + '\n' + c : a + b + c);
}

/** the bootstrap, in the play file's head. On ?play=<id>, that page over the root. At the root, the home @play-boot
 *  names: 'emberdeep' writes Emberdeep's page over the root as it writes a pick, the address's hash kept (#town,
 *  #museum, a page's way home #<its id>: its places' routes), its splash showing while the file is read (D139), the
 *  root's lines and translations put in its head (D140); 'list',
 *  or a list form of the address (?list, #list, #<section id>), is the list itself, window.__play for tools (its pages,
 *  as the file carries them). A home that doesn't start falls back to the list (D124's runner, pointed at Emberdeep):
 *  no Emberdeep once written, a step of its boot that fails, a boot that doesn't end in 30 s of the page's visible time,
 *  or no step of its game in 3 s after it, and the root reloads as the list (?list, at the section the address named);
 *  asleep in a recorded or replayed session. Opened by 52in1 for a round (its client, the file's first script, says so),
 *  the file is its home whatever the address says, and never the list: a home that didn't start tells the hub, which
 *  skips the copy; how long a copy may take to load is the hub's to say (D250) */
function boot(ESC, MARK, LINES, LISTS, HOME, EDITIONS) {
  const $ = sel => document.querySelector(sel), un = s => s.split(ESC).join('<'), part = h => $('script[data-part="' + h + '"]');
  const page = (id, run) => {   // a page whole: its text, each part put back (run: a word that runs it, in the place of one that is a plain script)
    const el = $('script[data-page="' + id + '"]');
    return el ? un(el.textContent).replace(new RegExp('(<script>)?' + MARK + '(\\w+)' + MARK, 'g'), (m, plain, h) => (plain || '') + (plain && run ? run(h) : un(part(h).textContent))) : null;
  };
  const q = new URLSearchParams(location.search), hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
  const round = HOME === 'emberdeep' && !!(window.AIHub && window.AIHub.active);   // (52in1 opened it for a round)
  // a page that became a place of Emberdeep's (D259): its old address opens Emberdeep there, the rest of its query kept
  // (the Moves playground's ?play=moves, #yard and #side: the playground, under the Gallery)
  const MOVED = new Map([['moves', h => /^yard/.test(h) ? 'playground/yard' : /^side/.test(h) ? 'playground/side' : 'gallery/playground']]), was = q.get('play');
  if (!round && MOVED.has(was)) { if (HOME === 'emberdeep') q.delete('play'); else q.set('play', 'emberdeep'); const rest = q.toString(); location.replace(location.pathname + (rest ? '?' + rest : '') + '#' + MOVED.get(was)(hash())); return; }
  // an edition's old address (D274: ?play=2d, ?play=3d, the pages of every slice): the kit its #<slice> names (the
  // edition's first without one), the rest of the address kept: ?play=2d#shooter/horizontal is ?play=shooter#shooter/horizontal
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null, ed = !round && own(EDITIONS, was);
  if (ed) { q.set('play', own(ed, hash().split('/')[0]) || ed['']); location.replace(location.pathname + '?' + q.toString() + location.hash); return; }
  const listView = !round && (q.has('list') || LISTS.includes(hash())), home = round || (!q.get('play') && HOME === 'emberdeep' && !listView), id = home ? 'emberdeep' : q.get('play');
  /** the list, for good: at the section the address names (a note's, a road's, a lab's), the home's game gone */
  const toList = why => {
    const P = window.__play; if (P.failed) return; P.failed = true;
    if (round) { console.warn('my-3D2dge: the play file could not play the round: ' + why); window.AIHub.fail('my-3D2dge: ' + why); return; }
    const h = hash(), m = /^(?:at\/)?([\w-]+)(?:\/|$)/.exec(h), sec = /^board(\/|$)/.test(h) ? 'check' : h === 'gate' ? 'line' : m && LISTS.includes(m[1]) ? m[1] : null;
    console.warn('my-3D2dge: the play file\'s home fell back to the list: ' + why);
    location.replace('?list' + (sec ? '#' + sec : ''));
  };
  window.__play = { home: HOME, lists: LISTS, booted: home, failed: false, fail: toList,
    /** a page as the file carries it (null: none), and the pages' ids: the root's own data, there while the list is (?list) */
    page, ids: () => [...document.querySelectorAll('script[data-page]')].map(e => e.dataset.page) };
  if (!id) return;
  const hide = document.createElement('style');
  hide.textContent = home ? 'html{background:#05040a}body>:not(#e3-boot){display:none!important}' : 'html{background:#000}body{display:none}';
  if (home) document.documentElement.classList.add('play-home');   // (the root's splash shows while the file is read: the template's CSS)
  document.head.appendChild(hide);
  let opened = false, ran = null;
  /** the home's engine, run as soon as it is in (a script right after it calls this): the tenth of a second a phone takes over
   *  it passes while the rest is still coming. The home's page is written over this one later and takes every listener with
   *  it, so those the engine adds are kept (ran), and open adds them again; and it doesn't see this page's splash, which it
   *  would take for its own. Not while a session is recorded or replayed (E.session): it goes by the page it starts in */
  if (home) window.__play.first = h => {
    try { if (window.__my3d2dgeReplay || /[?&]record=1\b/.test(location.search) || localStorage.getItem('my3d2dge:record') === '1') return; } catch (e) { /* no storage */ }
    const kept = [], sp = $('#e3-boot'), at = document.createComment(''), s = document.createElement('script'); if (sp) sp.replaceWith(at);
    for (const t of [window, document]) t.addEventListener = (...a) => { kept.push([t, a]); EventTarget.prototype.addEventListener.apply(t, a); };
    s.textContent = un(part(h).textContent); document.head.appendChild(s); for (const t of [window, document]) delete t.addEventListener; if (sp) at.replaceWith(sp);
    if (window.My3D2dge) ran = { h, kept };
  };
  /** the page over the root, once: the home as soon as its own part of the file is in (come, which a script right after it
   *  calls, the rest still on its way: D251), any other once the whole file is */
  const open = () => {
    if (opened) return; opened = true;
    const parts = {};   // (the home's scripts, each held here till the page comes to it: the page they are in goes)
    let html = page(id, home && (h => { if (ran && h === ran.h) return ''; parts[h] = part(h); return '__play.run("' + h + '")'; }));
    if (html === null && home) return toList('the file has no Emberdeep');
    if (html === null) { hide.remove(); const sp = $('#e3-boot'); if (sp) sp.remove(); document.body.insertAdjacentHTML('afterbegin', '<p class="missing">This file has no page called <b></b>. Here is everything it has.</p>'); $('.missing b').textContent = id; return; }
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
      /** one of its scripts, run where the page has it: a plain script put in runs at once, as the page's own would */
      window.__play.run = h => { const s = document.createElement('script'); s.textContent = un(parts[h].textContent); delete parts[h]; document.currentScript.replaceWith(s); };
    }
    document.open(); if (ran) for (const [t, a] of ran.kept) t.addEventListener(...a); document.write(html); document.close();
    // document.write never runs a module, so the page's last one goes back in, importing the ones before it: they run in the
    // page's order (put back side by side, Firefox runs each as it is ready: the game before the 3D engine it needs)
    const inert = [...document.querySelectorAll('script[type="text/x-play-module"]')], last = inert.pop();
    if (last) {
      const s = document.createElement('script'), first = inert.map(o => 'import ' + JSON.stringify(URL.createObjectURL(new Blob([o.textContent], { type: 'text/javascript' }))) + ';');
      s.type = 'module'; s.async = false; s.textContent = first.join('') + last.textContent; last.replaceWith(s);
    }
    if (home) watch();
  };
  if (home) window.__play.come = () => setTimeout(open, 0);   // (out of the parser, which lets no script it runs open the document)
  addEventListener('DOMContentLoaded', open);
  /** the home's watchdog: Emberdeep there once written (its handle, window.__ed); its boot's steps run on its own
   *  screen, one a frame, as long as they take (game.booted: up to 30 s of the page's visible time; a step that fails,
   *  game.bootError, at once), then a step of its game within 3 s. Visible time: a tick counts only when the page was
   *  visible at both its ends, never more than 250 ms (a hidden tab steps nothing and its timers slow, so the first tick
   *  once shown can span minutes; a long step of the boot blocks the ticks, so it counts at most a tick) */
  function watch() {
    const S = window.My3D2dge && window.My3D2dge.session;
    if (S && (S.recording || S.replaying)) return;
    if (!window.__ed || !window.__ed.game) return toList('Emberdeep did not start');
    if (round) return;   // (Emberdeep tells the hub of a boot that fails: 99-start.js)
    const g = window.__ed.game, vis = () => document.visibilityState === 'visible';
    let booted = false, t0 = g.time, seen = 0, t = performance.now(), was = vis();
    Promise.resolve(g.booted).then(() => { if (g.bootError) return toList('Emberdeep\'s boot failed: ' + g.bootError); booted = true; t0 = g.time; seen = 0; });
    const iv = setInterval(() => {
      const now = performance.now(), v = vis(); if (v && was) seen += Math.min(now - t, 250); was = v; t = now;
      if (window.__play.failed || (booted && g.time > t0)) { clearInterval(iv); return; }
      if (seen >= (booted ? 3000 : 30000)) { clearInterval(iv); toList(booted ? 'Emberdeep stepped no frame in 3 s' : 'Emberdeep\'s boot did not end in 30 s'); }
    }, 100);
  }
}

/** the play file's parts: { boot } for its head; { body } for the end of its body: the data (the shared parts, the
 *  pages). lists: the list forms of the address (list and each section's id); home: 'emberdeep' or 'list' */
export function pack(root, { lists = ['list'], home = 'list' } = {}) {
  const list = pages(root), ids = list.map(p => p[0]);
  const texts = list.map(([id, f]) => [id, prepare(read(root, f), ids, id)]);
  // the parts: a script body of SHARE characters or more that two pages or more carry, or that is one of the home's plain scripts
  const seen = new Map();
  for (const [id, s] of texts) scripts(s, (a, b, c) => { if (b.length >= SHARE) { const h = hash(b); seen.set(h, { body: b, n: (seen.has(h) ? seen.get(h).n : 0) + (id === home && a === '<script>' ? 2 : 1) }); } return a + b + c; });
  const shared = new Map([...seen].filter(([, v]) => v.n > 1));
  const esc = s => s.replace(/<(?=!--|\/?script)/gi, ESC);
  let body = '';
  const marked = new Map(texts.map(([id, s]) => [id, scripts(s, (a, b, c) => { const h = hash(b); return a + (b.length >= SHARE && shared.has(h) ? MARK + h + MARK : b) + c; })]));
  const share = h => { body += `<script type="text/plain" data-part="${h}">${esc(shared.get(h).body)}</script>\n`; };
  const paged = id => { body += `<script type="text/plain" data-page="${id}">${esc(marked.get(id))}</script>\n`; };
  // the home first, after the parts it refers to and no others, in its own order, a word to the bootstrap after its engine and
  // one that it is all here: a player who came for it waits for a third of the file, not the whole (D251)
  const first = home === 'emberdeep' && marked.has(home) ? new Set(marked.get(home).match(new RegExp('(?<=' + MARK + ')\\w+(?=' + MARK + ')', 'g'))) : null;
  if (first) {
    for (const h of first) { share(h); if (/^\s*\/\* ---- inlined from engine\/my-3d2dge\.js/.test(shared.get(h).body)) body += `<script>window.__play && __play.first && __play.first("${h}");</script>\n`; }
    paged(home); body += '<script>window.__play && __play.come && __play.come();</script>\n';
  }
  for (const h of shared.keys()) if (!first || !first.has(h)) share(h);
  for (const id of marked.keys()) if (!first || id !== home) paged(id);
  const args = [ESC, MARK, LINES, lists, home, editions(list.filter(p => p[1].startsWith('dist/kits/')).map(p => p[0]))].map(v => JSON.stringify(v)).join(', ');
  // the bootstrap sits raw in the root's head: a script's closing tag would end it there, and the head's own closing
  // tag would end the head where 52in1 reads it, so its code never spells either in full (nor opens a comment); nor a
  // lines block's opening tag, which 52in1's reader (lib/hub/head.mjs blockData) would take for the block itself
  const code = `(${boot.toString()})(${args});`, bad = /<\/script|<\/head|<!--|<script\b[^>]*\bid\s*=\s*["']?game-(?:lines|translations)\b/i.exec(code);
  if (bad) throw new Error('tools/play.mjs: the bootstrap spells ' + bad[0] + ' (write it as <\\/script, a regular expression, or in two pieces)');
  return { boot: `<script>${code}</script>`, body, pages: list, parts: shared.size };
}
