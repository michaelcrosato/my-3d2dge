/* =============================================================================
 * SAVES  AI Hub Saves v1 (52in1.com/lib/hub/saves.md). One whole value per hero per seat, under its
 * original key. The book keeps the last hero, difficulty and permanent records apart from the runs.
 * The page's hub:saves names this family alone. 52in1 supplies localStorage before the page opens,
 * handles accounts, offline copies and conflicts. The same game on its own needs only localStorage.
 * ============================================================================= */
const SAVE_KEYS = ['character', 'level', 'xp', 'gold', 'pts', 'gear', 'bag', 'skills', 'slots', 'tree', 'potions', 'maxDepth', 'seenMech', 'kills', 'visits', 'stash', 'best', 'tips', 'newcomer', 'arts', 'deeds', 'hound', 'supper'];
const SAV_BOOK = 'my3d2dge:ed:save-book', SAV_BAD = {}, SAV_cache = new Map();
const SAV_key = key => 'my3d2dge:' + key;   // E.store's existing names, including the original Wanderer
const SAV_map = v => !!v && typeof v === 'object' && !Array.isArray(v);
const SAV_copy = x => JSON.parse(JSON.stringify(x));
const SAV_counts = v => SAV_map(v) && Object.values(v).every(n => Number.isFinite(n) && n >= 0);
const SAV_names = v => Array.isArray(v) && v.every(k => typeof k === 'string');
// The trial seats last for the whole match, even when the round's combat rules are off.
const SAV_campaign = () => !HUB.active && !ED.round && !ED.net && !ED.demo && !ED.staged && !PTY.vs && PTY.mode !== 'versus' && !PTY.saved;
const SAV_playing = () => SAV_campaign() && (ED.mode === 'level' || ED.mode === 'town' || ED.mode === 'proving');

// Twelve full bags and stashes can exceed the account's 1 MB per game. In a large slot keep the
// field names for each shape once and the words once. No roll, item id or empty cell is rebuilt by chance.
// A row starts with 0 for a list or the one-based index of its fields. A string indexes the words in base 36.
function SAV_pack(items) {
  const shapes = [], words = [], seen = new Map(), ids = new Map();
  const put = v => {
    if (typeof v === 'string') { if (!ids.has(v)) ids.set(v, words.push(v) - 1); return ids.get(v).toString(36); }
    if (Array.isArray(v)) return [0, ...v.map(put)];
    if (!SAV_map(v)) return v;
    const fields = Object.keys(v), key = JSON.stringify(fields);
    if (!seen.has(key)) seen.set(key, shapes.push(fields));
    return [seen.get(key), ...fields.map(k => put(v[k]))];
  };
  return { shapes, words, rows: put(items) };
}
function SAV_unpack({ shapes, words, rows }) {
  const bad = () => { throw new Error('inventory'); };
  if (!Array.isArray(shapes) || !shapes.every(SAV_names) || !SAV_names(words)) bad();
  let room = 100000;
  const read = (v, depth) => {
    if (--room < 0 || depth > 32) bad();
    if (typeof v === 'string') { const i = parseInt(v, 36); if (!(i >= 0 && i < words.length) || v !== i.toString(36)) bad(); return words[i]; }
    if (!Array.isArray(v)) { if (v === null || typeof v === 'boolean' || Number.isFinite(v)) return v; bad(); }
    const children = v.slice(1).map(q => read(q, depth + 1));
    if (v[0] === 0) return children;
    const keys = shapes[v[0] - 1]; if (!Number.isInteger(v[0]) || !keys || keys.length !== children.length) bad();
    return Object.fromEntries(keys.map((k, i) => [k, children[i]]));
  };
  return read(rows, 0);
}
function SAV_text(h) {
  const data = { v: 2 };
  for (const k of SAVE_KEYS) if (h[k] !== undefined) data[k] = h[k];
  // The report keeps the full purse on screen until Retry or Town. A reload pays the same loss once.
  if (h.dead && ED.heroes.includes(h) && ED.heroes.every(q => q.dead) && RUN.paid == null) data.gold = RUN_kept(h.gold);
  const text = JSON.stringify(data);
  if (text.length <= 48000) return text;
  const s = JSON.parse(text);   // take only the item's saved fields, never its getters or methods
  s.items = SAV_pack([s.gear, s.bag, s.stash || null]); delete s.gear; delete s.bag; delete s.stash;
  return JSON.stringify(s);
}
function SAV_item(it) {
  if (!SAV_map(it) || typeof it.base !== 'string' || typeof it.slot !== 'string') return false;
  if (it.power != null && typeof it.power !== 'string') return false;
  for (const k of ['affixes', 'implicit']) {
    if (!Array.isArray(it[k]) || !it[k].every(SAV_map)) return false;
    for (const a of it[k]) if (a.also && (!Array.isArray(a.also) || !a.also.every(SAV_map))) return false;
  }
  return true;
}
function SAV_valid(s) {
  if (!Number.isSafeInteger(s.level) || s.level < 1) return false;
  if (s.v === 2 && (!s.gear || !s.bag || !s.skills || !s.slots || !s.pts)) return false;
  if (s.character !== undefined && typeof s.character !== 'string') return false;
  if (s.maxDepth !== undefined && !Number.isSafeInteger(s.maxDepth)) return false;
  for (const k of ['xp', 'gold', 'potions', 'kills', 'maxDepth']) if (s[k] !== undefined && !(Number.isFinite(s[k]) && s[k] >= 0)) return false;
  for (const k of ['tree', 'tips', 'arts', 'seenMech']) if (s[k] !== undefined && !SAV_names(s[k])) return false;
  if (s.slots !== undefined && (!Array.isArray(s.slots) || !s.slots.every(id => id === null || typeof id === 'string'))) return false;
  if (s.skills !== undefined && (!SAV_map(s.skills) || !Object.values(s.skills).every(SAV_map))) return false;
  if (s.pts !== undefined && !SAV_counts(s.pts)) return false;
  if (s.deeds !== undefined && !SAV_map(s.deeds)) return false;
  for (const k of ['visits', 'best']) if (s[k] !== undefined && !SAV_counts(s[k])) return false;
  const cell = it => it === null || SAV_item(it);
  if (s.gear !== undefined && (!SAV_map(s.gear) || !Object.values(s.gear).every(cell))) return false;
  if (s.bag !== undefined && (!Array.isArray(s.bag) || !s.bag.every(SAV_item))) return false;
  const st = s.stash;
  return st == null || (Array.isArray(st) ? st.every(cell) : SAV_map(st) && Array.isArray(st.tabs) && st.tabs.every(t => Array.isArray(t) && t.every(cell)));
}
function SAV_parse(key, raw) {
  if (raw === null) return null;
  try {
    const s = JSON.parse(raw);
    if (!SAV_map(s)) return SAV_BAD;
    if (key === SAV_BOOK) {
      if (s.v !== 1 || typeof s.hero !== 'string' || !SAV_counts(s.diff) || !SAV_map(s.records)) return SAV_BAD;
      for (const r of Object.values(s.records)) if (!SAV_map(r) || !SAV_counts(r.best) || !Number.isInteger(r.kills) || !Number.isInteger(r.depth) || !SAV_map(r.deeds)) return SAV_BAD;
      return s;
    }
    if (s.v !== 1 && s.v !== 2) return SAV_BAD;
    if (s.v === 2 && s.items !== undefined) {
      const a = SAV_unpack(s.items); if (!Array.isArray(a) || a.length !== 3 || !SAV_map(a[0]) || !Array.isArray(a[1])) return SAV_BAD;
      [s.gear, s.bag, s.stash] = a; delete s.items;
    }
    if (!SAV_valid(s)) return SAV_BAD;
    return Object.fromEntries(SAVE_KEYS.filter(k => Object.hasOwn(s, k)).map(k => [k, s[k]]));
  } catch { return SAV_BAD; }
}
// A malformed value and an absent one need different answers. Cache the read-only preview, never
// a live hero. Loading it makes a copy, so equipping a weapon in one view cannot edit the saved one.
function SAV_read(key) {
  if (HUB.active) return null;
  const prev = SAV_cache.get(key);
  let raw;
  try { raw = localStorage.getItem(key); }
  catch { if (prev) prev.blocked = true; return prev?.data || null; }   // a blocked read cannot authorise an overwrite
  if (prev && prev.raw === raw) { prev.blocked = false; return prev.data; }
  const data = SAV_parse(key, raw);
  SAV_cache.set(key, { raw, data }); return data;
}
function SAV_slot(id, seat = 0) {
  const key = SAV_key(characterSaveKey(id, seat)), s = SAV_read(key);
  return s && (s === SAV_BAD || (s.character !== undefined && s.character !== id)) ? SAV_BAD : s;
}
function SAV_blocked(id) { return SAV_slot(id) === SAV_BAD || SAV_read(SAV_BOOK) === SAV_BAD; }
let SAV_warned = false;
function SAV_failed() {
  if (!SAV_warned && SAV_playing()) { SAV_warned = true; notify(CAPS(TX('scene.save_failed')), '#ffb977', 4); }
  return false;
}
function SAV_write(key, text, replace, expected) {
  const old = SAV_read(key);
  if (old === SAV_BAD && !replace) return false;
  const cached = SAV_cache.get(key);
  // A different page may have saved this hero since our last write. Hiding this one must not
  // roll that save back, even on a second attempt. A new hero or a reload starts with its own copy.
  if (!replace && expected !== undefined && cached && !cached.blocked && cached.raw !== expected) return SAV_failed();
  // No deletion before a write. A refused replacement leaves the previous save on disk.
  if (cached && !cached.blocked) try {
    if (cached.raw !== text) localStorage.setItem(key, text);
    if (cached.raw !== text || cached.temporary) SAV_cache.set(key, { raw: text, data: SAV_parse(key, text) });
    return true;
  } catch { /* no room */ }
  // A guest can leave and rejoin this game even with storage off. Keep an independent copy for
  // this page only. Compare against the last value on disk so the next save still retries it.
  SAV_cache.set(key, { raw: cached?.raw ?? null, data: SAV_parse(key, text), temporary: true, blocked: true });
  return SAV_failed();
}
function SAV_boot() {
  if (HUB.active) return;
  const book = SAV_read(SAV_BOOK);
  if (book && book !== SAV_BAD) {
    for (const k of Object.keys(DIFF_DEFAULT)) if (Number.isFinite(book.diff[k])) DIFF[k] = book.diff[k];
    if (!qs.get('character')) CHAR.wanted = book.hero;
  }
  if (!qs.get('character') && !characterSave()) {
    const id = Object.keys(CHARACTERS).find(k => characterSave(k));
    if (id) CHAR.selected = id;
  }
}
function SAV_record(h) {
  const d = h.deeds || {}, deeds = {};
  for (const k of ['delvers', 'arm', 'iron']) if (Number.isInteger(d[k])) deeds[k] = d[k];
  if (Array.isArray(d.wall)) deeds.wall = d.wall.map(n => n === 2 ? 2 : 0);
  return { best: h.best || {}, depth: h.maxDepth || 1, kills: h.kills || 0, deeds };
}
function SAV_update(h, key, replace = false, previous = null) {
  const old = SAV_read(SAV_BOOK);
  if (old === SAV_BAD && !replace) return false;
  const records = { ...(old && old !== SAV_BAD ? old.records : {}) }, r = SAV_record(h), last = records[key];
  if (last) { r.depth = Math.max(r.depth, last.depth); r.kills = Math.max(r.kills, last.kills); }
  if (previous) { r.depth = Math.max(r.depth, previous.maxDepth || 1); r.kills = Math.max(r.kills, previous.kills || 0); }
  records[key] = r;
  return SAV_write(SAV_BOOK, JSON.stringify({ v: 1, hero: ED.hero?.character || h.character, diff: DIFF, records }), replace);
}
// A household upgrading from v1 can already have more than a megabyte in other slots.
// Only after starting play, transcribe large, readable old inventories without changing their contents.
let SAV_checked = false;
function SAV_household() {
  if (SAV_checked || !SAV_playing()) return;
  SAV_checked = true;
  const slots = [];
  let size = 0;
  try {
    for (const id of Object.keys(CHARACTERS)) for (let seat = 0; seat < 4; seat++) {
      const key = SAV_key(characterSaveKey(id, seat)), text = localStorage.getItem(key);
      if (!text) continue;
      size += text.length;
      if (text.length > 48000) slots.push({ id, seat, key });
    }
  } catch { return; }
  if (size < 900000) return;   // leave small households and their other heroes exactly as they were
  for (const { id, seat, key } of slots) {
    const saved = SAV_slot(id, seat);
    if (!saved || saved === SAV_BAD) continue;
    const text = SAV_text({ character: id, ...heroStart(CHARACTERS[id]), ...saved });
    const was = SAV_cache.get(key).raw;
    if (text.length < was?.length && SAV_parse(key, text) !== SAV_BAD) SAV_write(key, text, false, was);
  }
}
function SAV_begin(h, old, key) {
  const b = SAV_read(SAV_BOOK), r = old ? SAV_record(old) : b?.records?.[key];
  if (r) {
    h.best = SAV_copy(r.best);
    h.deeds = { d: 0, b: [], n: 0, ...SAV_copy(r.deeds) };
  }
}
// A find, a purchase or a choice in a panel commits in the turn that made it. A stream of coins,
// kills or XP is sampled at most once a second. Check the remaining fields every 30 seconds of play.
const SAV_last = new WeakMap();
function SAV_changed(h) {
  if (!SAV_playing() || !h || !ED.heroes.includes(h)) return;
  if (h === ED.hero) saveHero(h); else if (h.saveKey) saveHero(h, h.saveKey);
}
function SAV_tick() {
  if (!SAV_playing()) return;
  for (const h of ED.heroes) if (h === ED.hero || h.saveKey) {
    const p = SAV_last.get(h), t = p ? game.time - p.t : Infinity;
    if (!p || t < 0 || t >= 30 || (t >= 1 && (p.gold !== h.gold || p.xp !== h.xp || p.kills !== h.kills || p.potions !== h.potions))) SAV_changed(h);
  }
}
function saveHero(h, key = characterSaveKey(h.character), replace = false) {
  if (!SAV_campaign() || h.vs) return false;
  const physical = SAV_key(key), old = SAV_read(physical), prev = SAV_last.get(h);
  const disk = prev?.key === key ? prev.disk : SAV_cache.get(physical)?.raw ?? null;
  const mark = { key, disk, t: game.time, gold: h.gold, xp: h.xp, kills: h.kills, potions: h.potions };
  SAV_last.set(h, mark);
  if (old && (old === SAV_BAD || old.character && old.character !== h.character) && !replace) return false;
  const text = SAV_text(h);
  if (!SAV_write(physical, text, replace, disk)) return false;
  mark.disk = text;
  return SAV_update(h, key, replace, old && old !== SAV_BAD ? old : null);
}
function saveGame() {
  const h = ED.hero; if (!h || !SAV_playing()) return false;
  SAV_household();
  let kept = saveHero(h);
  for (const q of ED.heroes) if (q !== h && q.saveKey) kept = saveHero(q, q.saveKey) && kept;
  return kept;
}
function loadSave(identity = CHAR.selected, seat = 0) {
  const saved = characterSave(identity, seat); if (!saved) return null;
  const s = SAV_copy(saved); let mx = 0;
  const scan = it => { if (it && it.uid > mx) mx = it.uid; };
  Object.values(s.gear || {}).forEach(scan); (s.bag || []).forEach(scan);
  const st = s.stash; (st && Array.isArray(st.tabs) ? st.tabs.flat() : Array.isArray(st) ? st : []).forEach(scan);
  itemUid = Math.max(itemUid, mx + 1); return s;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) saveGame(); });
window.addEventListener('pagehide', saveGame);
