/* ---------- the cards (E.Shell): a station's card, the Board's inbox, the waystone's directory, the pause menu's items,
 * the map ----------
 * A card: its wing and section, the entry's title and words (its labs.* lines, the list's own prose), and its buttons:
 * Play (the entry's own anchor, which the list made), one for each link the file carries, Back; a note's adds Mark
 * tried (or untried), Next note and All notes; the Ember Gate's reads Emberdeep's save, a Continue for each hero with
 * one before its Begin the descent (gateActs). The inbox (the Board's card): the notes in the list's order, 6 a page,
 * the untried ones bright and the first of them focused. The directory (the waystone: T, the pad's triangle, the touch
 * button, the pause menu): the wings with their counts, then a wing's stations, 6 a page; picking one carries the
 * Wanderer there and opens its card. Tried marks (D129): front:tried holds, for each note tried, an FNV-1a hash of its
 * words (title, what, look and route) with the version it was tried on, so a reworded note comes back untried and an
 * unchanged one stays tried across versions */
// (its paper the engine's colour made opaque: at .86 the signs' words and Ilsa's toast read through a screen)
const ui = new E.Shell(game, { theme: { accent: '#d9b77c', paper: '#0e1216' }, screens: { pause: { actions: () => [
  [say('front.pause.directory', null, 'Directory'), () => { ui.hide(); directory(); }],
  [say('front.pause.map', null, 'Map'), () => openMap()],
  [say('front.pause.check', null, 'To check'), () => { ui.hide(); inbox(); }],
  [say('front.pause.list', null, 'Every page'), () => { ui.hide(); to('list'); }]
] } } });
const PER = 6;   // rows a page: the inbox's and a wing's (the Shell has no paging of its own)

/* ---------- tried marks (the list's tail counts them too, the same way, for the bar's first paint: page/list-tail.js) ---------- */
/** FNV-1a, 32 bits, as 8 hex digits */
const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(16).padStart(8, '0'); };
const NOTES = P.wings.board, HASH = new Map(NOTES.map(n => [n.key, fnv([n.entry.title, n.entry.what, n.entry.look || '', n.route].join('\n'))]));
/** the marks as saved (an object of hash: version; anything else is none), read once and kept (each frame's ! marks
 *  read them), and read again when another page of the origin changes them */
let MARKS = null;
const marks = () => { if (!MARKS) { const m = keep.get('tried', {}); MARKS = m && typeof m === 'object' && !Array.isArray(m) ? m : {}; } return MARKS; };
addEventListener('storage', e => { if (!e.key || e.key === 'my3d2dge:front:tried') { MARKS = null; barCount(); runesChanged(); } });
/** the version a note was tried on, or null */
const triedOn = n => { const v = marks()[HASH.get(n.key)]; return typeof v === 'string' ? v : null; };
const untried = () => NOTES.filter(n => !triedOn(n));
let unkept = false;
/** after a page turned in place (the same screen redrawn keeps the focus's place, which a shorter page moves), the
 *  focus back on the button that turned it */
const refocus = label => { const b = ui.root && [...ui.root.querySelectorAll('.esh-sh button')].find(e => e.textContent.trim() === label); if (b) b.focus({ preventScroll: true }); };
/** mark a note tried on this version, or untried; with storage blocked the marks last the visit (said once) */
function markTried(n, on) {
  const m = Object.assign({}, marks()), h = HASH.get(n.key); if (!h) return;
  if (on) m[h] = E.version; else delete m[h];
  MARKS = m;
  if (!keep.set('tried', m) && !unkept) { unkept = true; ui.toast(say('front.toast.unkept', null, 'Marks not kept'), say('front.toast.unkept.text', null, 'This browser keeps nothing for this page: a mark lasts until you open another page.')); }
  barCount(); runesChanged();   // (the runes round the circle: 60-toys.js)
}
/** the stations whose ! shows: the targets of the notes still to try */
function markedPlaces() { const out = new Set(); for (const n of untried()) out.add(P.marks[n.key]); return out; }
/** the bar's count: the notes left to try */
function barCount() { const c = document.getElementById('front-count'); if (c) c.textContent = say('front.bar.left', { count: untried().length }, '{count} left'); }
/** the next note to try after n (or from the first), round the list; null when every one is tried */
const nextUntried = n => { const i = n ? NOTES.indexOf(n) : -1; for (let k = 1; k <= NOTES.length; k++) { const m = NOTES[(i + k) % NOTES.length]; if (!triedOn(m)) return m; } return null; };

/* ---------- a station's card ---------- */
/** how long ago a date was, as the list says it (its age(), src/labs.template.html): words on a card, never game state */
const ago = d => { const n = Math.floor((Date.now() - Date.parse(d + 'T00:00:00')) / 864e5); return n < 1 ? say('front.card.today', null, 'today') : n === 1 ? say('front.card.yesterday', null, 'yesterday') : say('front.card.days', { count: n }, '{count} days ago'); };
/** the title of the page an entry led to (the list's titleOf: an entry whose page it is) */
const ledTo = page => { const s = P.stations.find(t => t.entry.page === page); return s ? say(lineOf(s) + '.title', null, s.entry.title) : page; };
/* ---------- the 3D notice (A4; src/front/DESIGN.md, Cards): on every card whose Play opens the 3D edition (?play=3d...:
 * the Far Gate's and each 3D kit's folded into it, and the 3D notes on the Board), what 3D needs, asked of the browser
 * without loading the 3D libraries:
 * WebGL 2 (one throwaway 1x1 context, released at once), WebAssembly with SIMD (the vendored Rapier is its SIMD build:
 * tools/vendor-3d.mjs) and import maps. It names what this browser lacks, or says the 3D edition takes a while to open
 * (no number: no real device has been timed). It only informs: Play still goes, and nothing but the card's words
 * changes. The 3D edition draws with WebGPU where it has it, else WebGL 2 (engine/my-3d2dge-3d.js): WebGL 2 is the floor
 * asked for, since a WebGPU adapter is only asked for asynchronously (a browser with WebGPU and no WebGL 2 is told it
 * lacks what it has: it only informs) ---------- */
/** a module whose one function holds one v128 instruction (i32.const 0, i8x16.splat): valid only with SIMD */
const SIMD_WASM = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 8, 1, 6, 0, 65, 0, 253, 15, 11]);
/** what the 3D edition needs, each with its words: the id lacks3d() names it by, its line and its English */
const NEEDS_3D = [['webgl2', 'front.notice3d.webgl2', 'WebGL 2'], ['simd', 'front.notice3d.simd', 'WebAssembly with SIMD'], ['importmap', 'front.notice3d.importmap', 'import maps']];
let LACKS_3D = null;
/** the ids of what the 3D edition needs and this browser lacks ([] for none), asked once a visit and kept */
function lacks3d() {
  if (LACKS_3D) return LACKS_3D;
  const out = [];
  try {   // (released at once: a page may hold only so many WebGL contexts)
    const c = document.createElement('canvas'); c.width = c.height = 1;
    const gl = c.getContext('webgl2'), lose = gl && gl.getExtension('WEBGL_lose_context');
    if (!gl) out.push('webgl2'); else if (lose) lose.loseContext();
  } catch (e) { out.push('webgl2'); }
  try { if (typeof WebAssembly !== 'object' || !WebAssembly.validate(SIMD_WASM)) out.push('simd'); } catch (e) { out.push('simd'); }
  try { const S = window.HTMLScriptElement; if (S && typeof S.supports === 'function' && !S.supports('importmap')) out.push('importmap'); } catch (e) { /* no way to ask: counted as there */ }
  return (LACKS_3D = out);
}
/** the 3D notice, a line of the card's words (s: the station; every one opening the 3D edition has the same) */
function notice3d(s) {
  const miss = lacks3d(); if (!miss.length) return say('front.notice3d.ok', null, 'The 3D edition needs WebGL 2, WebAssembly with SIMD and import maps: this browser has them. It takes a while to open.');
  const names = NEEDS_3D.filter(([k]) => miss.includes(k)).map(([, id, en]) => say(id, null, en));
  return say('front.notice3d.lacks', { missing: E.lang.list(names) }, 'The 3D edition needs WebGL 2, WebAssembly with SIMD and import maps. This browser lacks {missing}: it may not open here.');
}

/* ---------- a note's Open and record, and Copy a note (A4; src/front/DESIGN.md, Cards) ----------
 * Open and record opens the note's route with record=1 put in its query (before its #, where it has one: withParam,
 * 00-core.js), by an anchor the hall makes from the list's own (the leave scene puts it in the page, clicks it and
 * takes it out: never in #list), so that page records its own session (the engine's ?record=1). The recording lives
 * only in that page's memory, so the card says to save it there before coming back. Copy a note puts a report on the
 * clipboard: the note's title, the engine's short report (E.diagnose().short: the version and build, the browser, the
 * screen, the scene) and its route. Where the clipboard is missing (an http address) or refuses (a frame without
 * clipboard-write, no focus, a replay's untrusted click; and in any recorded or replayed session, so a replay goes the
 * recording's way whatever its browser's clipboard answers), the same text shows in a text box of the hall's own, over
 * the card, selected, so Ctrl+C or ⌘C copies it: keys typed in a text field never reach the game, while over a selected
 * paragraph the engine would take C for the inbox. The box lives in the Shell's root beside its screens, never in a
 * screen (each render replaces that), and has its own Escape and Back. Whatever the clipboard answers, the card stays
 * open as it was (game.stateHash reads the screen and the card): only its words, and the box, say how it went ---------- */
/** an anchor to a note's route with record=1 in its query */
const recordAnchor = s => { const a = document.createElement('a'); a.setAttribute('href', withParam(s.route, 'record=1')); return a; };
/** how the last Copy a note went, for its card's words: key (the note's), ok (true: copied; false: the box), text */
const COPY = { key: null, ok: null, text: '' };
/** the card's words for it, if the note copied last is this one */
const copyWords = key => COPY.key !== key || COPY.ok === null ? [] : [COPY.ok ? say('front.copy.done', { text: COPY.text }, 'Copied: {text}') : say('front.copy.failed', null, 'Not copied: this page can\'t reach the clipboard here.')];
/** Copy a note: see above */
function copyNote(s) {
  const text = [say(lineOf(s) + '.title', null, s.entry.title), E.diagnose(game).short, s.route].join(' · ');
  COPY.key = s.key; COPY.ok = null; COPY.text = text;
  const done = ok => {
    if (COPY.key !== s.key || COPY.text !== text || ui.screen !== 'card' || F.card !== s.key) return;   // (the card left meanwhile)
    COPY.ok = ok; ui.show('card', {});   // (the same card, its words again, its focus kept)
    if (!ok) copyBox(text);
  };
  // (in a recorded or replayed session, the box whatever the clipboard would answer: its answer is no part of the
  // session's record, and the box changes what the next ○ or Escape closes, so the replay takes the recording's way)
  let p = null; const S = E.session;
  if (!(S && (S.recording || S.replaying))) try { const c = navigator.clipboard; p = c && typeof c.writeText === 'function' ? c.writeText(text) : null; } catch (e) { p = null; }
  if (p && typeof p.then === 'function') p.then(() => done(true), () => done(false)); else done(false);
}
/** Copy a note's box: el (made the first time it shows), ta (its text box), key (the note it holds, or null: closed),
 *  layer (the Shell's screen layer it made inert) */
const BOX = { el: null, ta: null, key: null, layer: null };
/** the Shell's screen layer (the screens' parent), found from the open screen; null with none */
const screenLayer = () => { const sh = ui.root && ui.root.querySelector('.esh-sh'); return sh ? sh.parentElement : null; };
/** show the box over the note's card, its text selected (the card under it inert, so a pad's moves and ✕ can't reach
 *  through it; ○, Escape or its Back close it) */
function copyBox(text) {
  if (!ui.root) return;
  if (!BOX.el) {
    const el = BOX.el = document.createElement('div'), pan = document.createElement('div'), k = document.createElement('div'), h = document.createElement('h2'), t = document.createElement('p'), ta = BOX.ta = document.createElement('textarea'), row = document.createElement('div'), b = document.createElement('button');
    el.id = 'front-copy'; el.setAttribute('role', 'dialog'); el.hidden = true; pan.className = 'esh-pan esh-mod'; k.className = 'esh-k'; t.className = 'esh-m'; row.className = 'esh-btns'; b.className = 'pri'; b.type = 'button';
    ta.readOnly = true; ta.rows = 4; ta.spellcheck = false;
    ta.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); closeBox(); } });   // (a key typed in it reaches nothing else)
    b.addEventListener('click', () => closeBox());
    b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); closeBox(); } });   // (before the engine, which holds Enter and Space for the game's own)
    row.appendChild(b); pan.append(k, h, t, ta, row); el.appendChild(pan); ui.root.appendChild(el);
  }
  const el = BOX.el, [k, h, t] = el.firstChild.children;
  k.textContent = say('front.card.copy', null, 'Copy a note'); h.textContent = say(lineOf(P.byKey[F.card]) + '.title', null, P.byKey[F.card].entry.title);
  t.textContent = say('front.copy.text', null, 'This page can\'t reach the clipboard here. The note is selected below: copy it with Ctrl+C or ⌘C (on a phone, hold it and choose Copy).');
  el.querySelector('button').textContent = say('front.card.back', null, 'Back');
  BOX.key = F.card; BOX.ta.value = text; el.hidden = false;
  const L = BOX.layer = screenLayer(); if (L) L.inert = true;
  BOX.ta.focus({ preventScroll: true }); BOX.ta.setSelectionRange(0, text.length);
  shellChanged();
}
/** close the box (the card under it alive again, Copy a note focused), if it shows */
function closeBox() {
  if (!BOX.key) return;
  BOX.key = null; BOX.el.hidden = true;
  if (BOX.layer) BOX.layer.inert = false; BOX.layer = null;
  if (ui.screen === 'card') refocus(say('front.card.copy', null, 'Copy a note'));
  shellChanged();
}

/* ---------- the bar over the Shell (src/front/DESIGN.md, Cards): it stands over the Shell's screens (z-index 41 over 20),
 * so while one would lie under it (the Back the Shell shows over another screen at the top left, or a tall card's top
 * under a bar wrapped to two rows on a phone), or Copy a note's box shows, it is hidden (html.front-shell), and back once
 * nothing is under it. Watched on every change of the Shell's screen layer, and on a resize (a phone turned). Its foot,
 * --front-bar-b, is where an upright phone's tip (a scaffold's question) stands, below it however many rows it wraps to,
 * not mid-screen over him (page/head.html) ---------- */
let barFoot = '';
function shellChanged() {
  if (BOX.key && (ui.screen !== 'card' || F.card !== BOX.key)) closeBox();   // (its card closed or covered: by ○, a pad's Options, the list view)
  const bar = document.getElementById('front-bar'), sh = ui.root && ui.root.querySelector('.esh-sh');
  const foot = bar ? Math.round(bar.getBoundingClientRect().bottom) + 'px' : '';
  if (foot !== barFoot) { barFoot = foot; document.documentElement.style.setProperty('--front-bar-b', foot); }
  let under = !!BOX.key;
  if (!under && bar && sh && ui.screen) {
    const b = bar.getBoundingClientRect(), box = sh.querySelector('.esh-mod, .esh-pan'), nav = ui.root.querySelector('.esh-nav.bk');
    const hit = r => r.width > 0 && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top;
    under = (!!nav && hit(nav.getBoundingClientRect())) || (!!box && hit(box.getBoundingClientRect()));
  }
  document.documentElement.classList.toggle('front-shell', under);
}
if (ui.root && window.MutationObserver) new window.MutationObserver(shellChanged).observe(ui.root, { childList: true, subtree: true });
addEventListener('resize', () => shellChanged());
/** open a station's card (fresh: over nothing, its Play focused) */
function card(key, o = {}) {
  const s = P.byKey[key]; if (!s) return false;
  const L = s.entry, id = lineOf(s), w = [], v = s.note ? triedOn(s) : null;
  if (L.question) w.push(say(id + '.question', null, L.question));
  if (L.deviates) w.push(say('front.card.deviates', { text: say(id + '.deviates', null, L.deviates) }, 'Deviates: {text}'));
  w.push(say(id + '.what', null, L.what));
  if (L.look) w.push(say('front.card.look', { text: say(id + '.look', null, L.look) }, 'Look for: {text}'));
  if (L.next) w.push(say('front.card.next', { title: ledTo(L.next) }, 'Led to: {title}'));
  if (L.added) w.push(say('front.card.added', { date: L.added, age: ago(L.added) }, 'Added {date} · {age}'));
  if (L.made) w.push(say('front.card.made', { date: say(id + '.made', null, L.made) }, 'Made {date}'));   // (made is words, 'in v0.1.0': its labs.* line)
  if (s.note) w.push(v ? say('front.card.tried', { version: v }, 'Tried on v{version}') : say('front.card.untried', null, 'Not tried yet'));
  const n3 = s.play === '3d' && notice3d(s); if (n3) w.push(n3);
  // (a note: where Open and record's session is kept, Emberdeep's own menu for its page: its Settings form, the Tools tab
  // and its Save this session button, src/emberdeep/64-menu.js:202, :17, 62-developer.js:463, front-test's drift group
  // checks them; the pause menu's for the others)
  if (s.note) w.push(s.play === 'emberdeep' ? say('front.card.record.ed', null, 'Open and record: save the session in Emberdeep\'s Settings · Tools · Save this session before you come back; Back drops it.')
    : say('front.card.record.how', { save: say('engine.shell.save_session', null, 'Save session') }, 'Open and record: save the session from that page\'s pause menu ({save}) before you come back; Back drops it.'));
  const acts = key === P.gate ? gateActs(s, id) : [{ label: say('front.card.play', null, 'Play'), primary: true, fn: () => leave(s, s.main) }];
  if (key !== P.gate) for (const [label, a] of s.links) acts.push({ label: say(id + '.link.' + slug(label), null, label), primary: false, fn: () => leave(s, a) });
  if (s.note) {
    acts.push({ label: say('front.card.record', null, 'Open and record'), primary: false, fn: () => leave(s, recordAnchor(s)) });
    acts.push({ label: v ? say('front.card.unmark', null, 'Mark untried') : say('front.card.mark', null, 'Mark tried'), primary: false, fn: () => { markTried(s, !v); card(key); } });
    // (a new screen over what lay under this card, so its Play takes the focus: the same screen redrawn would keep the
    // focus's place, on another note's Mark tried or a link)
    acts.push({ label: say('front.card.nextnote', null, 'Next note ▸'), primary: false, fn: () => { const n = nextUntried(s) || NOTES[(NOTES.indexOf(s) + 1) % NOTES.length]; ui.back(); card(n.key); } });
    acts.push({ label: say('front.card.all', null, 'All notes'), primary: false, fn: () => inbox() });   // (fresh: the cards under it closed)
    acts.push({ label: say('front.card.copy', null, 'Copy a note'), primary: false, fn: () => copyNote(s) });
  }
  acts.push({ label: say('front.card.back', null, 'Back'), primary: false, fn: () => ui.back() });
  if (o.fresh) ui.hide();
  // (a card opened or redrawn: no box over it, and the words of a copy only on its own card while it is redrawn, as
  // Mark tried does: opened afresh, from the hall, the inbox or after Back, it says nothing of an earlier copy)
  closeBox(); if (COPY.key !== key || ui.screen !== 'card' || F.card !== key) COPY.key = null;
  F.card = key;
  // (its kicker: the wing and the section; the road's and the Board's alone, their sections' titles naming them)
  const kick = s.wing === 'road' || s.wing === 'board' ? sectionTitle(s.section) : say('front.card.kicker', { wing: wingName(s.wing), section: sectionTitle(s.section) }, '{wing} · {section}');
  // (cancel, ○ or Escape: Copy a note's box first, where it shows, then the card)
  ui.show('card', { kicker: kick, title: say(id + '.title', null, L.title), text: () => w.concat(copyWords(key)).join('\n'), actions: acts, back: () => { if (BOX.key) closeBox(); else ui.back(); } });
  return true;
}

/* ---------- the Ember Gate's card (the road's Emberdeep; src/front/DESIGN.md, Cards): Emberdeep's save, read and never
 * written (no ed:* key is ever set here). E.store's keys are the same on every page of the file, so the root reads what
 * Emberdeep wrote. A save counts as Emberdeep's loadSave counts it, a value with a truthy v (src/emberdeep/90-scenes.js:13;
 * one that won't parse is E.store.get's fallback), and where it has no level or deepest depth, Emberdeep's defaults, 1
 * and 1, are what it continues with (makeHero, 20-hero.js:19, :22, the save over them, :24). The hero Emberdeep opens
 * with (05-look.js ED_CHOICE) continues by the list's own Town link, which loads his save and arrives at the waystone
 * (src/emberdeep/99-start.js:6, :14); any other with a save by an anchor the hall makes from that link's address with
 * character=<id> (00-core.js withParam), never put in #list (the list's anchors stay the list's own:
 * src/front/DESIGN.md, Traps that last) ---------- */
/** a saved number (a level, a depth) as Emberdeep continues it: the saved one, or 1 where it has none it can use */
const savedNum = v => typeof v === 'number' && v >= 1 && v < Infinity ? Math.floor(v) : 1;
/** Emberdeep's saves: the hero it opens with (named), and [{ id, level, depth }] for each hero with a save, that one first */
function edSaves() {
  const named = heroId(E.store.get(ED_CHOICE.key, ED_CHOICE.fallback)), saves = [];
  for (const id of [named].concat(Object.keys(HEROES).filter(k => k !== named))) {
    const s = E.store.get(saveKeyOf(id), null);
    if (s && s.v) saves.push({ id, level: savedNum(s.level), depth: savedNum(s.maxDepth) });
  }
  return { named, saves };
}
/** the Gate's buttons: a Continue for each hero with a save (the one Emberdeep opens with first, by the Town link),
 *  Begin the descent (the entry's own anchor: Emberdeep's title), then the entry's links, the Town link among them
 *  only while that hero has no save (else it is his Continue). The first is focused */
function gateActs(s, id) {
  const { named, saves } = edSaves(), town = s.links.find(([, a]) => /#town$/.test(hrefOf(a))), acts = [];
  for (const v of town ? saves : []) {
    let a = town[1];
    if (v.id !== named) { a = document.createElement('a'); a.setAttribute('href', withParam(hrefOf(town[1]), 'character=' + encodeURIComponent(v.id))); }   // (the leave scene puts it in the page to click it)
    const name = say('front.hero.' + v.id, null, HEROES[v.id].name);
    acts.push({ label: say('front.gate.continue', { name, level: v.level, depth: v.depth }, 'Continue as {name}, level {level} · Depth {depth} reached'), primary: !acts.length, fn: () => leave(s, a) });
  }
  acts.push({ label: say('front.gate.begin', null, 'Begin the descent'), primary: !acts.length, fn: () => leave(s, s.main) });
  const continued = town && saves.length && saves[0].id === named;
  for (const [label, a] of s.links) if (!(continued && a === town[1])) acts.push({ label: say(id + '.link.' + slug(label), null, label), primary: false, fn: () => leave(s, a) });
  return acts;
}

/* ---------- the inbox: the Board's notes (its rows and words read again at every render: a card closed over it after a
 * mark shows it as it now is) ---------- */
let inboxAt = 0;
const PAGES = n => Math.max(1, Math.ceil(n / PER));
function inboxRows() {
  const pages = PAGES(NOTES.length), rows = NOTES.slice(inboxAt * PER, inboxAt * PER + PER).map(n => {
    const v = triedOn(n), t = say(lineOf(n) + '.title', null, n.entry.title);
    return { label: v ? say('front.inbox.tried', { title: t, version: v }, '{title} · tried on v{version}') : t, primary: !v, fn: () => card(n.key) };
  });
  if (pages > 1) rows.push({ label: say('front.page.prev', null, '◂ Previous'), primary: false, fn: () => { inbox({ page: inboxAt - 1 }); refocus(say('front.page.prev', null, '◂ Previous')); } },
    { label: say('front.page.next', null, 'Next ▸'), primary: false, fn: () => { inbox({ page: inboxAt + 1 }); refocus(say('front.page.next', null, 'Next ▸')); } });
  return rows;
}
function inboxText() {
  const left = untried().length, pages = PAGES(NOTES.length);
  return (left ? say('front.inbox.left', { count: left, total: NOTES.length }, '{count} of {total} left to try') : say('front.inbox.done', null, 'Every note is tried.')) + (pages > 1 ? '\n' + say('front.page.of', { page: inboxAt + 1, pages }, 'Page {page} of {pages}') : '');
}
/** open the inbox, fresh at the page of the next note to try (its row focused), or turned to page o.page */
function inbox(o = {}) {
  if (o.page === undefined) { const n = nextUntried(null); inboxAt = n ? Math.floor(NOTES.indexOf(n) / PER) : 0; ui.hide(); }
  else inboxAt = (o.page + PAGES(NOTES.length)) % PAGES(NOTES.length);
  ui.show('inbox', { kicker: wingName('board'), title: sectionTitle('check'), text: inboxText, actions: inboxRows, back: null });
}

/* ---------- the waystone's directory: the wings, then a wing's stations; its footer the engine's version and build (the
 * logo's line, 05-look.js), there once the opening is over ---------- */
let wingAt = null, wingPage = 0;
/** the version line: E.versionLabel()'s words as they are, through a line (front.version), so en-XA marks it */
const versionLine = () => say('front.version', { version: E.versionLabel() }, '{version}');
const DIR_WINGS = ['road', 'forge', 'vault', 'workshop', 'annex'];
/** open the directory, fresh: the wings (the one used last focused), and over them the wing used last at its page, as
 *  the player left it (Back: the wings) */
function directory() {
  const rows = () => {
    const out = [{ label: say('front.stone.check', { count: untried().length }, 'To check · {count} left'), primary: wingAt === 'board' || !wingAt, fn: () => { wingAt = 'board'; inbox(); } }];
    for (const w of DIR_WINGS) if (P.wings[w].length) out.push({ label: say('front.stone.wing', { wing: wingName(w), count: P.wings[w].length }, '{wing} ({count})'), primary: wingAt === w, fn: () => wing(w) });
    out.push({ label: say('front.stone.list', null, 'Every page'), primary: false, fn: () => { ui.hide(); to('list'); } });
    return out;
  };
  ui.hide();
  ui.show('stone', { kicker: say('front.waystone', null, 'The waystone'), title: say('front.stone.title', null, 'Where to?'), text: say('front.stone.text', null, 'Every page this engine has made, by where it stands in the hall.'), actions: rows, back: null, footer: versionLine });
  if (wingAt && wingAt !== 'board' && P.wings[wingAt] && P.wings[wingAt].length) wing(wingAt);
}
/** open a wing's stations, page by page; picking one carries the Wanderer there */
function wing(w, page) {
  const list = P.wings[w] || [], pages = Math.max(1, Math.ceil(list.length / PER));
  if (w !== wingAt) wingPage = 0;
  wingAt = w; if (page !== undefined) wingPage = (page + pages) % pages;
  const rows = list.slice(wingPage * PER, wingPage * PER + PER).map((s, i) => ({ label: titleOf(s), primary: i === 0, fn: () => jump(s.key) }));
  if (pages > 1) rows.push({ label: say('front.page.prev', null, '◂ Previous'), primary: false, fn: () => { wing(w, wingPage - 1); refocus(say('front.page.prev', null, '◂ Previous')); } },
    { label: say('front.page.next', null, 'Next ▸'), primary: false, fn: () => { wing(w, wingPage + 1); refocus(say('front.page.next', null, 'Next ▸')); } });
  ui.show('wing', { kicker: say('front.waystone', null, 'The waystone'), title: wingName(w), text: pages > 1 ? say('front.page.of', { page: wingPage + 1, pages }, 'Page {page} of {pages}') : '', actions: rows, back: null, footer: versionLine });
}
/** the directory at a wing (#wing/<id>): its stations over the wings; at a wing with nothing in it (the Vault since
 *  v0.116.0) the wings alone, To check first */
function directoryAt(w) { if (!(P.wings[w] && P.wings[w].length)) w = null; if (w !== wingAt) { wingAt = w; wingPage = 0; } directory(); }
/** carry the Wanderer to a place with a swirl, and open it there */
function jump(key) {
  const p = P.placeOf[key]; if (!p) return;
  ui.hide(); goal = null; game.timeScale = 1; sound('portal');   // (a fade steps on the scaled dt; the sound: 70-audio.js)
  game.go('hall', { at: key, open: key }, { fade: 'swirl', seconds: .35, at: { x: p.x, y: p.y, z: 0 } });
}
/** open what a place holds: the Board's inbox, the waystone's directory, Ilsa's word (30-hero.js), a station's card */
function openPlace(key) { if (key === 'board') inbox(); else if (key === 'waystone') directory(); else if (key === 'ilsa') talk(); else card(key); }

/* ---------- the map (A4; src/front/DESIGN.md, Cards): the Shell's map of the plan, its void blacked out, the wings
 * named, a dot for each place and a ! over each with a note still to try. M, Tab, Create or the touchpad open it (the
 * hall scene's update), and so does the pause menu's Map; on a desktop and a TV a click on the minimap (99-start.js
 * hudFor). A click on a station (or its ring) carries the Wanderer there with a swirl, its card open (jump), and one on
 * open floor walks him there; the map is hidden first, since its pick runs with it still open and an open screen ends
 * a walk. On a coarse pointer a station is a few pixels across, so a tap there opens the directory at the nearest
 * wing instead ---------- */
/** the wings' names on the map, in cells: each at its room's open floor, clear of its stations (the road's in the
 *  Hall since v0.117.0, under its row along the north wall, and the Hall's own by its south wall) */
const MAP_AT = { hall: [32, 55.4], road: [32, 40.4], forge: [61, 42.55], vault: [61, 35.2], workshop: [8, 47.8], annex: [31.5, 64.6] };
/** its void: no cell outside the rooms is ever seen */
const MAP_FOG = { visible: ([x, y]) => !isVoid(x, y), seen: () => false };
/** the map's markers: a dim dot for each place, then a ! (a diamond in the !'s colour, labelled) over each marked one */
function mapMarks() {
  const marked = markedPlaces(), out = [];
  for (const p of P.places) if (!marked.has(p.key)) out.push({ x: p.px, y: p.py, kind: 'dot', color: '#9a8c6a', size: 3 });
  for (const p of P.places) if (marked.has(p.key)) out.push({ x: p.px, y: p.py, kind: 'diamond', color: '#ffcc55', label: '!' });
  return out;
}
/** the wings' names as the map's labels ([text, x, y] in world units), the Annex's only where the list makes one */
const mapLabels = () => Object.entries(MAP_AT).filter(([w]) => w === 'hall' || (P.wings[w] && P.wings[w].length)).map(([w, [cx, cy]]) => [wingName(w), cx * T, cy * T]);
/** the wing nearest a world point: the wing of the place nearest it (the Board's, a station's; the waystone and Ilsa
 *  stand in the Hall, no wing of the directory's) */
function wingNear(x, y) {
  let best = 'board', bd = Infinity;
  for (const p of P.places) if (p.wing !== 'hall') { const d = Math.hypot(x - p.px, y - p.py); if (d < bd) { bd = d; best = p.wing; } }
  return best;
}
/** the map picked at a world point (the Shell's onPick): see above */
function pickMap(x, y) {
  ui.hide();
  if (!LIGHT.rule) { directoryAt(wingNear(x, y)); return; }   // (a coarse pointer: 25-lights.js reads it)
  let best = null, bd = T * 1.2;
  for (const p of P.places) { const d = Math.hypot(x - p.px, y - p.py); if (d < bd) { bd = d; best = p; } }
  if (best) { jump(best.key); return; }
  const cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (walkable(cx, cy)) { const c = at(cx, cy); walkTo(c.x, c.y, null); }
}
/** the map's words, for the device in use (read at each render: the Shell draws a screen again when the player picks up
 *  another): a pad picks nothing on it, so they name the waystone's button, in the pad's own symbol (input.label) */
const mapWords = () => game.input.lastDevice === 'gamepad' ? say('front.map.pad', { key: game.input.label('waystone') }, 'Each ! marks a page with a note still to try. Close the map, and the waystone ({key}) takes you to any of them.')
  : LIGHT.rule ? say('front.map.text', null, 'Each ! marks a page with a note still to try. Click a place to go there, or the floor to walk there.') : say('front.map.tap', null, 'Each ! marks a page with a note still to try. Tap near a wing to see its pages.');
/** open the map, fresh (over nothing) */
function openMap() {
  ui.hide();
  ui.show('map', { title: say('front.map.title', null, 'Map of the hall'), text: mapWords, map, at: hero, markers: mapMarks, labels: mapLabels(), fog: MAP_FOG, onPick: pickMap });
}
