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
//     are written inert: document.write never runs a module, so the bootstrap puts each back, in its order, once the page
//     is in; its <link>s to the web stay out (Scarfrunner's web font: its own fallback, Trebuchet MS, shows instead)
//   a script body two pages share (the engine, in every lab) is kept once; every page, part and library sits in a
//     <script type="text/plain">, with each '<' that could end it or open a comment there written as U+E000
//   the home comes first, after the shared parts it refers to, and opens as soon as it is in, about a third of the file;
//     every other page opens once the whole file is (D251)
//   52in1's session client is the file's first script (<!-- @play-client -->), so 52in1 can open it for a round: its home
//     plays it (D250)
//   a 3D page's libraries (vendor/: three.js, Rapier) become modules made on the device (blob: addresses), named in its
//     import map, each library's imports of the others pointed at theirs: nothing is loaded from anywhere
// Used by tools/build.mjs (pack), tools/labs-test.mjs (prepare; and window.__play.page(id) at ?list, a page as
// the file carries it), tools/quarter-test.mjs (pages) and tools/replay.mjs (pageFile).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ESC = '\uE000', MARK = '\uE001', SHARE = 20000;   // the escape for '<'; a shared part's mark; a part's least size
const read = (root, f) => {
  if (!existsSync(join(root, f))) throw new Error(`index.html carries ${f}, and it isn't built (node tools/build.mjs builds it; the kits need the dev dependencies: npm install)`);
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
/** a page's markup outside its comments and scripts, through fn(text) */
const outside = (html, fn) => {
  let out = '', at = 0;
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi)) { out += fn(html.slice(at, m.index)) + m[0]; at = m.index + m[0].length; }
  return out + fn(html.slice(at));
};

/** the pages the play file carries, in order: [id, file], each lab the list names, then each kit the list names (its
 *  page in dist/kits/, its id its name) */
export function pages(root) {
  const labs = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8')), named = [...new Set(labs.sections.flatMap(S => S.entries.map(L => L.page)))];
  const ids = named.filter(id => existsSync(join(root, 'examples', id + '.html'))), kits = named.map(f => (/^dist\/kits\/my-3d2dge-([\w-]+)\.html$/.exec(f) || [])[1]).filter(Boolean);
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

/** a page as the play file carries it: its links to the others are routes, its way home '?#<self>' (self, the page's own
 *  id: its place in the home; '?' with none), its modules inert, its import map's libraries play:/vendor/... (the
 *  bootstrap swaps each for the module it makes), its <link>s to the web gone, and its session client left out: the file
 *  has one copy, its own first script (D250), whose window.AIHub is the home's too (document.write keeps the window), so
 *  52in1's tools find that one and bring it up to date, never a second packed inside (D159) */
export function prepare(html, ids, self = '') {
  html = outside(html, t => t.replace(/<link\b[^>]*\bhref=["']https?:\/\/[^>]*>\n?/gi, ''));
  const link = html.replace(/(["'])((?:\.\.\/)?(?:examples\/|dist\/(?:kits\/)?)?([\w-]+)\.html)([?#][^"'\s]*)?\1/g, (m, q, path, base, tail = '') => {
    const to = (id, t) => q + '?play=' + id + (t.startsWith('?') ? '&' + t.slice(1) : t) + q;
    if (base === 'labs' || base === 'index') return q + '?' + (self ? '#' + self : '') + q;
    if (ids.includes(base)) return to(base, tail);
    const k = /^my-3d2dge-([\w-]+)$/.exec(base);   // (a kit's page: by its name, as the file carries it)
    return k && ids.includes(k[1]) ? to(k[1], tail) : m;
  });
  return scripts(link, (a, b, c) => a === '<script type="module">' ? '<script type="text/x-play-module">' + b + c
    : a === '<script type="importmap">' ? a + b.replace(/"(\/vendor\/[^"]+)"/g, '"play:$1"') + c
    : a === '<script>' && CLIENT.test(b) ? '' : a + b + c);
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
function boot(ESC, MARK, LISTS, HOME, EDITIONS) {
  const $ = sel => document.querySelector(sel), un = s => s.split(ESC).join('<');
  const page = id => {   // a page whole: its text, each shared part put back
    const el = $('script[data-page="' + id + '"]');
    return el ? un(el.textContent).replace(new RegExp(MARK + '(\\w+)' + MARK, 'g'), (m, h) => un($('script[data-part="' + h + '"]').textContent)) : null;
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
  let opened = false;
  /** the page over the root, once: the home as soon as its own part of the file is in (come, which a script right after it
   *  calls, the rest still on its way: D251), any other once the whole file is */
  const open = () => {
    if (opened) return; opened = true;
    let html = page(id);
    if (html === null && home) return toList('the file has no Emberdeep');
    if (html === null) { hide.remove(); const sp = $('#e3-boot'); if (sp) sp.remove(); document.body.insertAdjacentHTML('afterbegin', '<p class="missing">This file has no page called <b></b>. Here is everything it has.</p>'); $('.missing b').textContent = id; return; }
    if (html.includes('"play:/vendor/')) {   // a 3D page: its libraries, made here as modules, a library's imports first
      const made = {};
      for (const el of document.querySelectorAll('script[data-vendor]')) {
        let src = un(el.textContent);
        for (const [quoted, dep] of JSON.parse(el.dataset.imports)) src = src.split(quoted).join(JSON.stringify(made[dep]));
        made[el.dataset.vendor] = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      }
      html = html.replace(/"play:(\/vendor\/[^"]+)"/g, (m, p) => JSON.stringify(made[p] || p));
    }
    // the home's words (D140): the root's lines block (the quarter's lines, the list's, the engine's) and the translations
    // put beside it go into Emberdeep's page, so E.t reads them there: the root's lines merged into the page's own
    // block (its head's, D145: E.t reads the first; the page's own lines win a clash), else that block put in, and the
    // translations just before its head's closing tag (its only one). This code never spells that tag (it is in the root's
    // head, which 52in1 reads up to the first one), nor a script's closing tag in full (the head's script would end there)
    if (home) {
      const tag = id => '<script type="application/json" id="' + id + '">', block = (id, text) => tag(id) + text + '<\/script>\n';   // (never the block's tag spelt whole: 52in1 reads the first it finds, in a script too)
      const R = document.getElementById('game-lines'), T = document.getElementById('game-translations'), open = tag('game-lines');
      let add = '';
      if (R) {
        const i = html.indexOf(open), j = i < 0 ? -1 : html.indexOf('<\/script>', i);
        let mine = null;
        if (j > 0) try { mine = JSON.parse(html.slice(i + open.length, j)); const root = JSON.parse(R.textContent); for (const k of ['lines', 'notes', 'max']) mine[k] = Object.assign({}, root[k], mine[k]); } catch (e) { mine = null; }
        if (mine) html = html.slice(0, i + open.length) + JSON.stringify(mine).replace(/</g, '\\u003c') + html.slice(j);
        else add += block('game-lines', R.textContent);
      }
      if (T) add += block('game-translations', T.textContent);
      if (add) html = html.replace(/<\/head>/, m => add + m);
    }
    document.open(); document.write(html); document.close();
    // document.write never runs a module: each goes back in, in its order (not async: they run one after another)
    for (const old of document.querySelectorAll('script[type="text/x-play-module"]')) {
      const s = document.createElement('script'); s.type = 'module'; s.async = false; s.textContent = old.textContent; old.replaceWith(s);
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
 *  pages, the libraries). lists: the list forms of the address (list and each section's id); home: 'emberdeep' or 'list' */
export function pack(root, { lists = ['list'], home = 'list' } = {}) {
  const run = [], late = [];   // (the root runs no part of its own since the hall retired: D139)
  const list = pages(root), ids = list.map(p => p[0]);
  const texts = list.map(([id, f]) => [id, prepare(read(root, f), ids, id)]);
  const bodyOf = s => { let out = null; scripts(s, (a, b, c) => { out = b; return a + b + c; }); return out; };
  // the root's own parts (none since D139: kept for a home that would run one): each body prepared as a page's script is, and shared whatever
  // its size: a page that carries the same body refers to it by its mark (one engine in the file)
  const own = [...run.map(p => [p, false]), ...late.map(p => [p, true])].map(([p, isLate]) => {
    for (const c of [ESC, MARK, '\r']) if (p.body.includes(c)) throw new Error(`${p.file} holds U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}, which the play file can't carry as it is`);
    const body = bodyOf(prepare('<script>' + p.body + '</script>', ids));
    return { file: p.file, late: isLate, body, hash: hash(body) };
  });
  // a file a carried page inlines too must be the very body it carries under the exact banner (a kit's minified
  // engine has another banner, and is another body)
  for (const p of own) {
    const banner = '\n/* ---- inlined from ' + p.file + ' ---- */\n';
    for (const [id, s] of texts) scripts(s, (a, b, c) => {
      if (b.startsWith(banner) && b !== p.body) throw new Error(`the play file's part ${p.file} is not, byte for byte, what ${id} carries under its banner (build it as @inline does)`);
      return a + b + c;
    });
  }
  const forced = new Set(own.map(p => p.hash));
  // the shared parts: a script body of SHARE characters or more that two pages or more carry
  const seen = new Map();
  for (const [id, s] of texts) scripts(s, (a, b, c) => { if (b.length >= SHARE) { const h = hash(b); seen.set(h, { body: b, n: (seen.has(h) ? seen.get(h).n : 0) + 1 }); } return a + b + c; });
  const shared = new Map([...seen].filter(([h, v]) => v.n > 1 && !forced.has(h)));
  const esc = s => s.replace(/<(?=!--|\/?script)/gi, ESC);
  const part = p => `<script type="text/plain" data-part="${p.hash}" data-file="${p.file}"${p.late ? ' data-late' : ''}>${esc(p.body)}</script>\n`;
  let body = '';
  for (const p of own) body += part(p);
  const marked = new Map(texts.map(([id, s]) => [id, scripts(s, (a, b, c) => { const h = hash(b); return a + ((b.length >= SHARE && shared.has(h)) || forced.has(h) ? MARK + h + MARK : b) + c; })]));
  const shares = only => { for (const [h, v] of shared) if (only(h)) body += `<script type="text/plain" data-part="${h}">${esc(v.body)}</script>\n`; };
  const paged = id => { body += `<script type="text/plain" data-page="${id}">${esc(marked.get(id))}</script>\n`; };
  // the home first, after the shared parts it refers to and no others, and a word to the bootstrap that it is all here:
  // a player who came for it waits for a third of the file, not the whole (D251)
  const first = home === 'emberdeep' && marked.has(home) ? new Set(marked.get(home).match(new RegExp('(?<=' + MARK + ')\\w+(?=' + MARK + ')', 'g'))) : null;
  if (first) { shares(h => first.has(h)); paged(home); body += '<script>window.__play && __play.come && __play.come();</script>\n'; }
  shares(h => !first || !first.has(h));
  for (const id of marked.keys()) if (!first || id !== home) paged(id);
  // the libraries the 3D pages' import maps name, and what each imports of the others ("./three.core.min.js"), those first
  const libs = [], add = p => {
    if (libs.some(l => l.path === p)) return;
    const src = read(root, p.slice(1)), dir = p.slice(0, p.lastIndexOf('/') + 1), imports = [];
    for (const m of src.matchAll(/(?:from|import)\s*((["'])\.\/([^"']+)\2)/g)) { add(dir + m[3]); imports.push([m[1], dir + m[3]]); }
    libs.push({ path: p, src, imports });
  };
  for (const [, s] of texts) for (const m of s.matchAll(/"play:(\/vendor\/[^"]+)"/g)) add(m[1]);
  for (const l of libs) body += `<script type="text/plain" data-vendor="${l.path}" data-imports='${JSON.stringify(l.imports).replace(/'/g, '&#39;')}'>${esc(l.src)}</script>\n`;
  const args = [ESC, MARK, lists, home, editions(list.filter(p => p[1].startsWith('dist/kits/')).map(p => p[0]))].map(v => JSON.stringify(v)).join(', ');
  // the bootstrap sits raw in the root's head: a script's closing tag would end it there, and the head's own closing
  // tag would end the head where 52in1 reads it, so its code never spells either in full (nor opens a comment); nor a
  // lines block's opening tag, which 52in1's reader (lib/hub/head.mjs blockData) would take for the block itself
  const code = `(${boot.toString()})(${args});`, bad = /<\/script|<\/head|<!--|<script\b[^>]*\bid\s*=\s*["']?game-(?:lines|translations)\b/i.exec(code);
  if (bad) throw new Error('tools/play.mjs: the bootstrap spells ' + bad[0] + ' (write it as <\\/script, a regular expression, or in two pieces)');
  return { boot: `<script>${code}</script>`, body, pages: list, parts: own.length + shared.size, own: own.map(p => ({ file: p.file, hash: p.hash, bytes: Buffer.byteLength(p.body) })), libs: libs.length };
}
