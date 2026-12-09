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
const ui = new E.Shell(game, { theme: { accent: '#d9b77c' }, screens: { pause: { actions: () => [
  [say('front.pause.directory', null, 'Directory'), () => { ui.hide(); directory(); }],
  [say('front.pause.map', null, 'Map'), () => openMap()],
  [say('front.pause.check', null, 'To check'), () => { ui.hide(); inbox(); }],
  [say('front.pause.list', null, 'Every page'), () => { ui.hide(); to('list'); }]
] } } });
const PER = 6;   // rows a page: the inbox's and a wing's (the Shell has no paging of its own)

/* ---------- tried marks ---------- */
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
  if (!keep.set('tried', m) && !unkept) { unkept = true; ui.toast(say('front.toast.unkept', null, 'Marks not kept'), say('front.toast.unkept.text', null, 'This browser keeps nothing for this page: the marks last until it closes.')); }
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
/** the 3D notice on a card whose Play opens ?play=3d... (the Vault's, and the 3D notes on the Board): what 3D needs
 *  (WebGL 2, WebAssembly with SIMD, import maps) and what this browser lacks of it, a line of the card's words, or ''
 *  for none. It only informs: Play still goes (A4 item 2, its own piece: the hook the card reads) */
const notice3d = s => '';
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
  const acts = key === P.gate ? gateActs(s, id) : [{ label: say('front.card.play', null, 'Play'), primary: true, fn: () => leave(s, s.main) }];
  if (key !== P.gate) for (const [label, a] of s.links) acts.push({ label: say(id + '.link.' + slug(label), null, label), primary: false, fn: () => leave(s, a) });
  if (s.note) {
    acts.push({ label: v ? say('front.card.unmark', null, 'Mark untried') : say('front.card.mark', null, 'Mark tried'), primary: false, fn: () => { markTried(s, !v); card(key); } });
    // (a new screen over what lay under this card, so its Play takes the focus: the same screen redrawn would keep the
    // focus's place, on another note's Mark tried or a link)
    acts.push({ label: say('front.card.nextnote', null, 'Next note ▸'), primary: false, fn: () => { const n = nextUntried(s) || NOTES[(NOTES.indexOf(s) + 1) % NOTES.length]; ui.back(); card(n.key); } });
    acts.push({ label: say('front.card.all', null, 'All notes'), primary: false, fn: () => inbox() });   // (fresh: the cards under it closed)
  }
  acts.push({ label: say('front.card.back', null, 'Back'), primary: false, fn: () => ui.back() });
  if (o.fresh) ui.hide();
  F.card = key;
  // (its kicker: the wing and the section; the road's and the Board's alone, their sections' titles naming them)
  const kick = s.wing === 'road' || s.wing === 'board' ? sectionTitle(s.section) : say('front.card.kicker', { wing: wingName(s.wing), section: sectionTitle(s.section) }, '{wing} · {section}');
  ui.show('card', { kicker: kick, title: say(id + '.title', null, L.title), text: w.join('\n'), actions: acts, back: null });
  return true;
}

/* ---------- the Ember Gate's card (the road's Emberdeep; docs/HANDOFF-FRONT.md 3.4): Emberdeep's save, read and never
 * written (no ed:* key is ever set here). E.store's keys are the same on every page of the file, so the root reads what
 * Emberdeep wrote. A save counts as Emberdeep's loadSave counts it, a value with a truthy v (src/emberdeep/90-scenes.js:13;
 * one that won't parse is E.store.get's fallback), and where it has no level or deepest depth, Emberdeep's defaults, 1
 * and 1, are what it continues with (makeHero, 20-hero.js:19, :22, the save over them, :24). The hero Emberdeep opens
 * with (05-look.js ED_CHOICE) continues by the list's own Town link, which loads his save and arrives at the waystone
 * (src/emberdeep/99-start.js:6, :14); any other with a save by an anchor the hall makes from that link's address with
 * character=<id> (50-arrive.js withParam), never put in #list (the list's anchors stay the list's own: the handoff's
 * section 10) ---------- */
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
/** the directory at a wing (#wing/<id>): its stations over the wings */
function directoryAt(w) { if (w !== wingAt) { wingAt = w; wingPage = 0; } directory(); }
/** carry the Wanderer to a place with a swirl, and open it there */
function jump(key) {
  const p = P.placeOf[key]; if (!p) return;
  ui.hide(); goal = null; game.timeScale = 1; sound('portal');   // (a fade steps on the scaled dt; the sound: 70-audio.js)
  game.go('hall', { at: key, open: key }, { fade: 'swirl', seconds: .35, at: { x: p.x, y: p.y, z: 0 } });
}
/** open what a place holds: the Board's inbox, the waystone's directory, Ilsa's word (30-hero.js), a station's card */
function openPlace(key) { if (key === 'board') inbox(); else if (key === 'waystone') directory(); else if (key === 'ilsa') talk(); else card(key); }

/* ---------- the map (A4; docs/HANDOFF-FRONT.md 3.6): the Shell's map of the plan, its void blacked out, the wings
 * named, a dot for each place and a ! over each with a note still to try. M, Tab, Create or the touchpad open it (the
 * hall scene's update), and so does the pause menu's Map; on a desktop and a TV a click on the minimap (99-start.js
 * hudFor). A click on a station (or its ring) carries the Wanderer there with a swirl, its card open (jump), and one on
 * open floor walks him there; the map is hidden first, since its pick runs with it still open and an open screen ends
 * a walk. On a coarse pointer a station is a few pixels across, so a tap there opens the directory at the nearest
 * wing instead ---------- */
/** the wings' names on the map, in cells: each at its room's open floor, clear of its stations (the road's in the
 *  apse, where it ends at the Gate: the road itself is five cells across) */
const MAP_AT = { hall: [32, 39.4], road: [32, 10.4], forge: [61, 42.55], vault: [61, 35.2], workshop: [8, 47.8], annex: [31.5, 64.6] };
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
/** open the map, fresh (over nothing) */
function openMap() {
  ui.hide();
  ui.show('map', { title: say('front.map.title', null, 'Map of the hall'),
    text: LIGHT.rule ? say('front.map.text', null, 'Each ! marks a page with a note still to try. Click a place to go there, or the floor to walk there.') : say('front.map.tap', null, 'Each ! marks a page with a note still to try. Tap near a wing to see its pages.'),
    map, at: hero, markers: mapMarks, labels: mapLabels(), fog: MAP_FOG, onPick: pickMap });
}
