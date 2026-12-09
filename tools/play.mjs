// The play file: index.html, at the repository's root, carries every page a player opens, so it is the one file to
// download, open in a browser and send to a friend (D87). Its home is the one `<!-- @play-boot <home> -->` names in the
// labs template: `list`, the Labs list (src/labs.json, the template in its play mode), or `hall`, the Waystone Hall
// (src/front/, run on the engine at the root, with the list at #list and ?list: D123). A pick opens ?play=<id> (and the
// page's own ?query and #part), and the bootstrap below writes that page over the home: the same page the repository's
// own file is, as files load it, but read from this one.
//   the pages: each lab the list names (examples/<id>.html), and the two editions every kit's slice is in: 2d, the
//     complete reference (dist/my-3d2dge.html; a 2D kit's tile opens it at #<genre>), and 3d, the 3D starter
//     (dist/my-3d2dge-3d.html; a 3D kit's at #<genre>). The Mocap Lab's CMU library (examples/cmu-lib, 68 MB) stays out.
//   each page's links to the others become routes (labs.html is the home, '?'; a page's own way home is '?#<its id>',
//     so the hall can bring the player back to its station: D127), and its module scripts are written inert:
//     document.write never runs a module, so the bootstrap puts each back, in its order, once the page is in;
//     its <link>s to the web stay out (Scarfrunner's web font: its own fallback, Trebuchet MS, shows instead)
//   a script body two pages share (the engine, in every lab) is kept once; every page, part and library sits in a
//     <script type="text/plain">, with each '<' that could end it or open a comment there written as U+E000
//   the root's own parts (D124): the engine and the hall (@play-run), and the motion capture (@play-late), each a part
//     the pages share by its mark whatever its size, run at the root only, by a runner that falls back to the list
//   a 3D page's libraries (vendor/: three.js, Rapier) become modules made on the device (blob: addresses), named in its
//     import map, each library's imports of the others pointed at theirs: nothing is loaded from anywhere
// Used by tools/build.mjs (pack, LIMITS), tools/labs-test.mjs (prepare; and the root's window.__play.page(id), a page as
// the file carries it), tools/front-test.mjs (LIMITS) and tools/replay.mjs (pageFile).
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ESC = '\uE000', MARK = '\uE001', SHARE = 20000;   // the escape for '<'; a shared part's mark; a part's least size
/** the play file's budgets, in bytes (the build fails past each; front-test checks them): its head (what comes before
 *  </head>, where 52in1's translator reads the lines block: 52in1 refuses one over 128 KB), a warning past headWarn; the
 *  whole file (52in1 takes 15 MiB); the hall's own part (src/front). Past one, trim first: a raise is a call of its own */
export const LIMITS = { head: 120000, headWarn: 112000, file: 15204352, part: 196608 };
export const HEAD_ADVICE = 'retire To check notes the owner has tried (about 1.3 KB of lines each); the block stays in the head for 52in1\'s translator: src/front/DESIGN.md';
const read = (root, f) => {
  if (!existsSync(join(root, f))) throw new Error(`index.html carries ${f}, and it isn't built (node tools/build.mjs builds it; the 3D starter needs the dev dependencies: npm install)`);
  const s = readFileSync(join(root, f), 'utf8');
  for (const c of [ESC, MARK, '\r']) if (s.includes(c)) throw new Error(`${f} holds U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}, which the play file can't carry as it is`);
  return s;
};
const hash = s => createHash('sha1').update(s).digest('hex').slice(0, 12);
/** a page's top-level script elements, read in order past its comments: fn(startTag, body, endTag) returns the element */
const scripts = (html, fn) => html.replace(/<!--[\s\S]*?-->|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)/gi, (m, a, b, c) => a ? fn(a, b, c) : m);
/** a page's markup outside its comments and scripts, through fn(text) */
const outside = (html, fn) => {
  let out = '', at = 0;
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi)) { out += fn(html.slice(at, m.index)) + m[0]; at = m.index + m[0].length; }
  return out + fn(html.slice(at));
};

/** the pages the play file carries, in order: [id, file], each lab the list names and the two editions */
export function pages(root) {
  const labs = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8'));
  const ids = [...new Set(labs.sections.flatMap(S => S.entries.map(L => L.page)))].filter(id => existsSync(join(root, 'examples', id + '.html')));
  return [...ids.map(id => [id, 'examples/' + id + '.html']), ['2d', 'dist/my-3d2dge.html'], ['3d', 'dist/my-3d2dge-3d.html']];
}

/** the file a route plays: pageFile(root, '3d') is 'dist/my-3d2dge-3d.html' (null: none) */
export const pageFile = (root, id) => (pages(root).find(p => p[0] === id) || [])[1] || null;

/** a page as the play file carries it: its links to the others are routes, its way home '?#<self>' (self, the page's own
 *  id: the hall's station for it; '?' with none), its modules inert, its import map's libraries play:/vendor/... (the
 *  bootstrap swaps each for the module it makes), its <link>s to the web gone */
export function prepare(html, ids, self = '') {
  html = outside(html, t => t.replace(/<link\b[^>]*\bhref=["']https?:\/\/[^>]*>\n?/gi, ''));
  const link = html.replace(/(["'])((?:\.\.\/)?(?:examples\/|dist\/(?:kits\/)?)?([\w-]+)\.html)([?#][^"'\s]*)?\1/g, (m, q, path, base, tail = '') => {
    const to = (id, t) => q + '?play=' + id + (t.startsWith('?') ? '&' + t.slice(1) : t) + q;
    if (base === 'labs' || base === 'index') return q + '?' + (self ? '#' + self : '') + q;
    if (ids.includes(base)) return to(base, tail);
    const k = /^my-3d2dge(?:-(3d))?(?:-(compact)|-([\w-]+))?$/.exec(base);
    if (!k) return m;
    if (k[3] && k[3].startsWith('3d-')) return to('3d', tail || '#' + k[3].slice(3));
    if (k[3]) return to(k[1] ? '3d' : '2d', tail || '#' + k[3]);
    return to(k[1] ? '3d' : '2d', tail);
  });
  return scripts(link, (a, b, c) => a === '<script type="module">' ? '<script type="text/x-play-module">' + b + c
    : a === '<script type="importmap">' ? a + b.replace(/"(\/vendor\/[^"]+)"/g, '"play:$1"') + c : a + b + c);
}

/** the bootstrap, in the play file's head: on ?play=<id>, the page over the home; on the home, window.__play: for tools,
 *  and for the hall (D124): whether it runs (hall), its parts (part, run), the fallback to the list (fail) */
function boot(ESC, MARK, LISTS, HOME, LATE) {
  const $ = sel => document.querySelector(sel), un = s => s.split(ESC).join('<');
  const page = id => {   // a page whole: its text, each shared part put back
    const el = $('script[data-page="' + id + '"]');
    return el ? un(el.textContent).replace(new RegExp(MARK + '(\\w+)' + MARK, 'g'), (m, h) => un($('script[data-part="' + h + '"]').textContent)) : null;
  };
  const q = new URLSearchParams(location.search), id = q.get('play');
  if (!id) {
    // the home: the hall runs unless ?list, where HOME is the hall or the address names one of its places (#hall, #at/…,
    // #gate, #board, #wing/…); a list form (#list, #<section id>) shows the list over it (html.listview), anything else
    // the hall (html.front). The classes follow the address until the hall takes them over (__play.taken)
    const de = document.documentElement, hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return location.hash.slice(1); } };
    const hallForm = h => h === 'hall' || h === 'gate' || h === 'board' || /^(at|wing|board)\//.test(h), listForm = h => LISTS.includes(h);
    const ran = new Set();
    // a part's errors are its caller's (the runner falls back, the late parts warn): this listener, added in the head
    // before the engine's own (listeners on the window run in the order they were added), takes them from the engine's
    // error panel and from the console while a part runs
    let running = null;
    addEventListener('error', e => { if (!running || e.target !== window) return; if (!running.err) running.err = e.error || new Error(e.message); e.preventDefault(); e.stopImmediatePropagation(); });
    const P = window.__play = {
      page, ids: () => [...document.querySelectorAll('script[data-page]')].map(e => e.dataset.page),
      hall: !q.has('list') && (HOME === 'hall' || hallForm(hash())), lists: LISTS, late: LATE, failed: false, taken: false,
      /** a run or late part's text (null: none) */
      part: file => { const el = $('script[data-file="' + file + '"]'); return el ? un(el.textContent) : null; },
      /** run a part once, as a classic script (its top-level names global); throws what it threw, for the caller to
       *  handle (kept from the engine's error panel and from the console: above) */
      run(file) {
        if (ran.has(file)) return; ran.add(file);
        const text = P.part(file); if (text === null) throw new Error('the play file has no part ' + file);
        const was = running, r = running = { err: null };
        try { const s = document.createElement('script'); s.textContent = text + '\n//# sourceURL=play:/' + file; (document.body || document.head).appendChild(s); }
        finally { running = was; }
        if (r.err) throw r.err;
      },
      /** back to the list, for good: the hall's game gone (its listeners, touch controls, sound), the list shown at the
       *  section a hall address names, and why in the console */
      fail(why) {
        if (P.failed) return; P.failed = true;
        try { const g = (window.__front && window.__front.game) || (window.My3D2dge && window.My3D2dge.current); if (g && g.dispose) g.dispose(); } catch (e) { /* the list is what matters now */ }
        de.classList.remove('front', 'listview');
        for (const s of ['#e3-boot', '#my3d2dge-error']) { const el = $(s); if (el) el.remove(); }
        const h = hash(), to = h === 'board' || h.startsWith('board/') ? 'check' : h === 'gate' ? 'line' : /^(at|wing)\//.test(h) ? h.split('/')[1] : hallForm(h) ? 'list' : null;
        if (to !== null) {
          const sec = LISTS.includes(to) ? to : 'list'; try { history.replaceState(history.state, '', '#' + sec); } catch (e) { /* a sandboxed frame */ }
          const el = document.getElementById(sec); if (el && el.scrollIntoView) el.scrollIntoView();
        }
        console.warn('my-3D2dge: the front door fell back to the list: ' + why);
      }
    };
    const sync = () => { if (P.taken || P.failed) return; const l = listForm(hash()); de.classList.toggle('front', !l); de.classList.toggle('listview', l); };
    if (P.hall) { sync(); addEventListener('hashchange', sync); }
    return;
  }
  const hide = document.createElement('style');
  hide.textContent = 'html{background:#000}body{display:none}';
  document.head.appendChild(hide);
  addEventListener('DOMContentLoaded', () => {
    let html = page(id);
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
    document.open(); document.write(html); document.close();
    // document.write never runs a module: each goes back in, in its order (not async: they run one after another)
    for (const old of document.querySelectorAll('script[type="text/x-play-module"]')) {
      const s = document.createElement('script'); s.type = 'module'; s.async = false; s.textContent = old.textContent; old.replaceWith(s);
    }
  });
}

/** the runner, in the play file's body after the run parts: at the root, where the hall runs, each part in order, then a
 *  watchdog; any failure before the hall's first frame falls back to the list (D124) */
function runner(RUN, ENGINE) {
  const P = window.__play; if (!P || !P.hall || P.failed) return;
  try {
    for (const f of RUN) { P.run(f); if (f === ENGINE && !window.My3D2dge) throw new Error('the engine did not run'); }
    if (!window.__front) throw new Error('the hall did not start (no window.__front)');
  } catch (e) { P.fail('the hall did not start: ' + (e && e.message || e)); return; }
  // the watchdog: no whole frame of the hall scene (__front.frames) in 3 s of the hall's visible time from
  // DOMContentLoaded; asleep in a recorded or replayed session, whose frames wait for the page to load. The hall's visible
  // time: a tick counts only when the page was visible at both its ends, never more than 250 ms (a hidden tab draws
  // nothing and its timers are slowed or stopped, so the first tick once shown can span minutes), and never while the list
  // view shows (html.listview: a hall opened at #list draws only the list scene, and its first frame of the hall itself is
  // guarded once the player goes there)
  const S = window.My3D2dge.session;
  if (S && (S.recording || S.replaying)) return;
  const watch = () => {
    const vis = () => document.visibilityState === 'visible';
    let seen = 0, t = performance.now(), was = vis();
    const id = setInterval(() => {
      const now = performance.now(), v = vis(), hall = !document.documentElement.classList.contains('listview');
      if (v && was && hall) seen += Math.min(now - t, 250); was = v; t = now;
      if (P.failed || (window.__front && window.__front.frames > 0)) { clearInterval(id); return; }
      if (seen >= 3000) { clearInterval(id); P.fail('the hall drew no frame in 3 s'); }
    }, 100);
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', watch); else watch();
}

/** the play file's parts: { boot } for its head; { body } for the end of its body: the root's run parts (run: [{ file,
 *  body }], each body as @inline or @inline-parts makes it), the runner, the late parts (late), then the data (the
 *  other shared parts, the pages, the libraries). lists: the list forms of the address (list and each section's id);
 *  home: 'list' or 'hall' */
export function pack(root, { run = [], late = [], lists = ['list'], home = 'list', engine = 'engine/my-3d2dge.js' } = {}) {
  const list = pages(root), ids = list.map(p => p[0]);
  const texts = list.map(([id, f]) => [id, prepare(read(root, f), ids, id)]);
  const bodyOf = s => { let out = null; scripts(s, (a, b, c) => { out = b; return a + b + c; }); return out; };
  // the root's own parts: each body prepared as a page's script is (the hall's links are the root's), and shared whatever
  // its size: a page that carries the same body refers to it by its mark (one engine in the file)
  const own = [...run.map(p => [p, false]), ...late.map(p => [p, true])].map(([p, isLate]) => {
    for (const c of [ESC, MARK, '\r']) if (p.body.includes(c)) throw new Error(`${p.file} holds U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}, which the play file can't carry as it is`);
    const body = bodyOf(prepare('<script>' + p.body + '</script>', ids));
    return { file: p.file, late: isLate, body, hash: hash(body) };
  });
  // a file a carried page inlines too must be the very body it carries under the exact banner (the 3D starter's minified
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
  for (const p of own.filter(p => !p.late)) body += part(p);
  body += `<script>(${runner.toString()})(${JSON.stringify(own.filter(p => !p.late).map(p => p.file))}, ${JSON.stringify(engine)});</script>\n`;
  for (const p of own.filter(p => p.late)) body += part(p);
  for (const [h, v] of shared) body += `<script type="text/plain" data-part="${h}">${esc(v.body)}</script>\n`;
  for (const [id, s] of texts) {
    const marked = scripts(s, (a, b, c) => { const h = hash(b); return a + ((b.length >= SHARE && shared.has(h)) || forced.has(h) ? MARK + h + MARK : b) + c; });
    body += `<script type="text/plain" data-page="${id}">${esc(marked)}</script>\n`;
  }
  // the libraries the 3D pages' import maps name, and what each imports of the others ("./three.core.min.js"), those first
  const libs = [], add = p => {
    if (libs.some(l => l.path === p)) return;
    const src = read(root, p.slice(1)), dir = p.slice(0, p.lastIndexOf('/') + 1), imports = [];
    for (const m of src.matchAll(/(?:from|import)\s*((["'])\.\/([^"']+)\2)/g)) { add(dir + m[3]); imports.push([m[1], dir + m[3]]); }
    libs.push({ path: p, src, imports });
  };
  for (const [, s] of texts) for (const m of s.matchAll(/"play:(\/vendor\/[^"]+)"/g)) add(m[1]);
  for (const l of libs) body += `<script type="text/plain" data-vendor="${l.path}" data-imports='${JSON.stringify(l.imports).replace(/'/g, '&#39;')}'>${esc(l.src)}</script>\n`;
  const args = [ESC, MARK, lists, home, own.filter(p => p.late).map(p => p.file)].map(v => JSON.stringify(v)).join(', ');
  return { boot: `<script>(${boot.toString()})(${args});</script>`, body, pages: list, parts: own.length + shared.size, own: own.map(p => ({ file: p.file, hash: p.hash, bytes: Buffer.byteLength(p.body) })), libs: libs.length };
}
