/* ---------- the plan: where each page of the list stands (src/front/DESIGN.md, Stations from labs.json; The rooms) ----------
 * plan(labs, cards) is pure: the list (labs.json, as the list's script read it) and the list's own cards in
 * ([section index, entry index, main anchor, [[label, anchor], ...]]: an anchor, or its href as a string), the hall's
 * layout out, the same for the same list. A station per entry, keyed <section id>/<slug>; its wing by its section and,
 * for a kit, by the route the list made, never by a title: ?play=2d itself the great anvil and ?play=3d itself the Far
 * Gate, side by side in the Forge, each kit of their editions folded into its one (its host: no place of its own, its
 * card shown there; the file's own menu opens each), ?play=2d#animlab a mannequin beside them; the Vault empty (the
 * owner's word, v0.116.0). An edition whose one file the list lacks keeps its kits' own places: anvils in the Forge,
 * rifts in the Vault. The road's stations stand in the Hall, along its north wall, the Gate before the road's door; the
 * tools in the Forge, behind the kits' row; the road, the apse and the Workshop empty (the owner's word, v0.117.0).
 * Its slot the next free one in its wing, in the list's order. Past a wing's slots, and for any
 * section the hall doesn't know, the Annex: a room south of the Hall sized to fit, a row per section, so nothing is
 * ever dropped. The To check notes are the Board's, each with the station its ! hangs over. The Rune Hall is
 * Emberdeep's title room (05-look.js): its pillars are wall cells, its braziers blocked cells, as are the Gate's posts.
 * A new kit, note or section needs no edit here */

/** a station's slug: an entry's key, else its title, NFD-normalised without its accents, lowercased, each run of other
 *  characters an _, trimmed of _ (the same function as tools/lines.mjs slug, which names this one: keep them equal) */
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
/** the hall's own address words (#hall, #gate, #board, #at/..., #wing/..., #list): no section's id may be one */
const WORDS = ['hall', 'gate', 'board', 'at', 'wing', 'list'];
/** the rooms, in cells [x0, y0, x1, y1], walls inclusive; the doors, floor cut through the walls and the void between */
const ROOMS = { apse: [17, 0, 46, 13], road: [29, 13, 35, 36], hall: [HALL.x0, HALL.y0, HALL.x1, HALL.y1], workshop: [1, 36, 15, 60], vault: [51, 18, 71, 38], forge: [49, 40, 73, 61] };
const DOORS = [[30, 13, 34, 13], [30, 36, 34, 36], [15, 46, 17, 49], [46, 50, 49, 53], [58, 38, 61, 40]], SOUTH = [30, 59, 34, 62];
/** the slots, in cells: where each thing stands (its ring, where the Wanderer stands to use it, the cell south of it) */
const SLOTS = {
  board: [19, 42], waystone: [44, 46], ilsa: [42, 46], gate: [32, 37], great: [61, 51], fargate: [66, 51], mannequin: [56, 51],   // (Ilsa beside her stone, off its ring; the Gate before the road's door, its posts either side; the Forge's three in a row across it, the great anvil in the middle)
  road: [[21, 37], [25, 37], [43, 37], [39, 37]],   // the road's milestones along the Hall's north wall, two either side of the Gate, the oldest outermost (off the pillars' columns: in the iso view a pillar south of a thing on its own x - y stands over it)
  tools: [[58, 46], [64, 46], [53, 46], [69, 46]],   // the Tools behind the Forge's row, each off its three's columns (an anvil's ! stands over the cells of its own x - y)
  forge: [43, 47, 51, 55, 59].flatMap(y => [53, 56, 59, 63, 66, 69].map(x => [x, y])),   // (an edition without its one file) rows of 6 anvils, less the Far Gate's cell when it stands there
  vault: [10, 30, 50, 70, 90, 110, 130, 150, 170].map(d => [61 + Math.round(8 * Math.cos(d * Math.PI / 180)), 22 + Math.round(8 * Math.sin(d * Math.PI / 180))]),   // (the same) an arc of 9 rifts
  bench: [3, 6, 9, 12].map(x => [x, 40]), scaffold: [3, 6, 9, 12].map(x => [x, 55])
};
/** the wings, in the directory's order, and the signs at their doors (the road's and the Board's words are their
 *  sections' titles; the others' the wings' names). The Forge's and the Workshop's stand south of their doors' mouths:
 *  north of them (A4's first cells, 45,49 and 18,45) their words, drawn over every figure, covered Ilsa and the
 *  Wanderer at the waystone, and ran into the Board's name. The road's at the west end of its row along the Hall's
 *  north wall (v0.117.0): by the road's door its words covered the Gate's banner and the Emberwell, and in the corner
 *  (18,38), turned 180°, the Board */
const WINGS = ['board', 'road', 'forge', 'vault', 'workshop', 'annex'];
const SIGNS_AT = { road: [19, 38], forge: [45, 54], workshop: [18, 50], vault: [57, 41] };
const ANNEX = { x0: 17, x1: 46, y0: 62, cols: [21, 24, 27, 30, 33, 36, 39, 42] };   // a row of 8 plinths a section, 4 cells apart
/** the toys' cells (A6; src/front/DESIGN.md, The toys), clear of every slot, ring and sign: the three training dummies by
 *  the Hall's south wall (blocked, each with its ring the cell south of it, where he stands to swing: the Annex's door,
 *  x30-34 at y59, still reached between them); the six cold braziers (blocked), in the Forge (by its west wall, off every
 *  anvil's column: in the iso view an anvil's ! stands over the cells of its own x - y), the Vault, the Workshop,
 *  two on the road (either side of its milestones) and in the Gate's apse; the seven embers to find (floor, walked over):
 *  on the road, in the apse, the Forge, the Vault and the Workshop, behind the Board and behind a pillar; the rune
 *  pads (floor, stood on), six round the circle five cells out, clockwise from the north, and RESET south of them */
const TOY_CELLS = { dummies: [[29, 57], [32, 57], [35, 57]], braziers: [[50, 59], [65, 34], [8, 47], [30, 21], [34, 26], [40, 8]],
  embers: [[34, 31], [19, 2], [72, 41], [70, 37], [2, 59], [18, 41], [38, 40]],
  pads: [['view', 32, 43], ['turn', 36, 45], ['weather', 36, 51], ['lamp', 32, 53], ['filter', 28, 51], ['slow', 28, 45], ['reset', 32, 55]] };

/** an anchor's address as the list wrote it (a string stands for one) */
const hrefOf = a => !a ? '' : typeof a === 'string' ? a : a.getAttribute('href') || '';
/** the page id an address opens (?play=<id>), or '' */
const playOf = h => { const m = /^\?play=([^&#]*)/.exec(h); return m ? m[1] : ''; };

function plan(labs, cards) {
  const secs = (labs && labs.sections) || [], card = new Map((cards || []).map(c => [c[0] + ':' + c[1], c]));
  const stations = [], byKey = Object.create(null), wings = {}, annexQ = [];   // (byKey, placeOf, marks: no inherited names: #at/constructor is no place)
  for (const w of WINGS) wings[w] = [];
  const ids = new Set();
  secs.forEach((S, si) => S.entries.forEach((L, ei) => { const c = card.get(si + ':' + ei); if (c) ids.add(playOf(hrefOf(c[2]))); }));
  for (const S of secs) {
    if (WORDS.includes(S.id)) throw new Error('plan: the section id ' + S.id + ' is one of the hall\'s own words (' + WORDS.join(', ') + ')');
    if (ids.has(S.id)) throw new Error('plan: the section id ' + S.id + ' is a page\'s id too: #' + S.id + ' would mean both');
  }
  // every entry a station, in the list's order
  secs.forEach((S, si) => S.entries.forEach((L, ei) => {
    const c = card.get(si + ':' + ei) || [si, ei, '', []], s = { key: S.id + '/' + slug(L.key || L.title), slug: slug(L.key || L.title), section: S.id, si, ei, entry: L,
      main: c[2], links: c[3] || [], route: hrefOf(c[2]), play: playOf(hrefOf(c[2])), note: S.id === 'check', wing: '', kind: '', cx: 0, cy: 0 };
    if (byKey[s.key]) throw new Error('plan: two entries make the key ' + s.key + ': give one of them a key in src/labs.json');
    byKey[s.key] = s; stations.push(s);
  }));
  // the wings and their slots
  const put = (s, wing, kind, xy) => { s.wing = wing; s.kind = kind; s.cx = xy[0]; s.cy = xy[1]; wings[wing].push(s); };
  const fill = (list, wing, kind, slots) => list.forEach((s, i) => i < slots.length ? put(s, wing, kind, slots[i]) : annexQ.push(s));
  const of = id => stations.filter(s => s.section === id);
  of('check').forEach(s => put(s, 'board', 'note', SLOTS.board));
  // the road, in the Hall (the owner's word, v0.117.0): Emberdeep is the Gate, before the road's door; the rest its
  // milestones along the north wall (past 4, the Annex). The wing keeps its name: the waystone's row, the sign, #wing/road
  const line = of('line'), gate = line.find(s => s.entry.page === 'emberdeep') || null, miles = line.filter(s => s !== gate);
  if (gate) put(gate, 'road', 'gate', SLOTS.gate);
  fill(miles, 'road', 'milestone', SLOTS.road);
  // the kits by the route the list made, all in the Forge (the owner's word, v0.116.0): ?play=2d itself the great anvil,
  // ?play=3d itself the Far Gate beside it, and every other kit of an edition folded into its one file (its menu opens
  // each: below, its host); the Animation lab (?play=2d#animlab) a mannequin on the great anvil's other side. An edition
  // whose one file the list lacks keeps its kits' places: anvils in the Forge, rifts in the Vault. Any other route, the Annex
  const kits = of('kits'), K2 = kits.filter(s => s.play === '2d'), K3 = kits.filter(s => s.play === '3d'), folded = [];
  const fold = (s, host) => { s.host = host.key; folded.push([s, host]); };   // (marked now: no place is made for it below)
  const great = K2.find(s => s.route === '?play=2d') || null, far = K3.find(s => s.route === '?play=3d') || null;
  const mq = K2.find(s => s.route === '?play=2d#animlab') || null;
  if (great) put(great, 'forge', 'great', SLOTS.great);
  if (far) put(far, 'forge', 'fargate', SLOTS.fargate);
  if (great) { if (mq) put(mq, 'forge', 'mannequin', SLOTS.mannequin); for (const s of K2) if (s !== great && s !== mq) fold(s, great); }
  else {
    fill(K2, 'forge', 'anvil', far ? SLOTS.forge.filter(([x, y]) => x !== SLOTS.fargate[0] || y !== SLOTS.fargate[1]) : SLOTS.forge);
    for (const s of wings.forge) if (s === mq) s.kind = 'mannequin';   // (the Animation lab, by its route: a mannequin on its anvil's slot)
  }
  if (far) { for (const s of K3) if (s !== far) fold(s, far); }
  else { const r0 = Math.max(0, Math.floor((SLOTS.vault.length - K3.length) / 2)); fill(K3, 'vault', 'rift', SLOTS.vault.slice(r0).concat(SLOTS.vault.slice(0, r0))); }   // (centred on the arc)
  for (const s of kits) if (s.play !== '2d' && s.play !== '3d') annexQ.push(s);
  fill(of('keep'), great ? 'forge' : 'workshop', 'bench', great ? SLOTS.tools : SLOTS.bench);   // (the Tools beside the kits, v0.117.0; the Workshop's benches where the 2D one file is missing)
  fill(of('temporary'), 'workshop', 'scaffold', SLOTS.scaffold);
  for (const S of secs) if (!['check', 'line', 'kits', 'keep', 'temporary'].includes(S.id)) annexQ.push(...of(S.id));
  // the Annex: a row (or more) per section, in the list's order, each with its sign at the row's west end. A wing's sign
  // only where something stands in it (the Vault, emptied by the folding, has none)
  const signs = Object.entries(SIGNS_AT).filter(([wing]) => wings[wing].length).map(([wing, [cx, cy]]) => ({ wing, section: wing === 'road' ? 'line' : null, cx, cy }));
  let annex = null;
  if (annexQ.length) {
    annexQ.sort((a, b) => a.si - b.si || a.ei - b.ei);
    let y = ANNEX.y0 + 3, col = 0, sec = null;
    for (const s of annexQ) {
      if (s.si !== sec || col === ANNEX.cols.length) { if (sec !== null) y += 4; col = 0; if (s.si !== sec) signs.push({ wing: 'annex', section: s.section, cx: 19, cy: y }); sec = s.si; }
      put(s, 'annex', 'plinth', [ANNEX.cols[col++], y]);
    }
    annex = [ANNEX.x0, ANNEX.y0, ANNEX.x1, y + 3];
    signs.push({ wing: 'annex', section: null, cx: 28, cy: 58 });   // (its name at the Hall's south door)
  }
  // the map: void (blocked) but for the rooms' floors and the doors; the rooms' walls type 1; void beside a door a wall
  const w = MW, h = annex ? annex[3] + 1 : MH, cells = new Array(w * h).fill(0), blocked = new Uint8Array(w * h).fill(1);
  const rooms = Object.values(ROOMS).concat(annex ? [annex] : []), doors = DOORS.concat(annex ? [SOUTH] : []);
  for (const [x0, y0, x1, y1] of rooms) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * w + x, edge = x === x0 || x === x1 || y === y0 || y === y1;
    if (edge) { if (blocked[i]) cells[i] = 1; } else { cells[i] = 0; blocked[i] = 0; }
  }
  for (const [x0, y0, x1, y1] of doors) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { cells[y * w + x] = 0; blocked[y * w + x] = 0; }
  for (const [x0, y0, x1, y1] of doors) for (let y = y0 - 1; y <= y1 + 1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) {
    const i = y * w + x; if (x >= 0 && y >= 0 && x < w && y < h && blocked[i] && !cells[i]) cells[i] = 1;   // (a corridor's sides)
  }
  // the places the Wanderer walks to: the Board, the waystone, Ilsa (30-hero.js) and every station outside To check, each
  // standing on its cell (blocked: walked round) with its ring the cell south of it; the signs stand on theirs
  const place = (key, wing, kind, cx, cy) => ({ key, wing, kind, cx, cy, rx: cx, ry: cy + 1, x: (cx + .5) * T, y: (cy + 1.5) * T, px: (cx + .5) * T, py: (cy + .5) * T });
  const places = [place('board', 'board', 'board', ...SLOTS.board), place('waystone', 'hall', 'waystone', ...SLOTS.waystone), place('ilsa', 'hall', 'ilsa', ...SLOTS.ilsa)];
  for (const s of stations) if (!s.note && !s.host) { Object.assign(s, place(s.key, s.wing, s.kind, s.cx, s.cy)); places.push(s); }
  const floor = blocked.map(b => b ? 0 : 1);   // (the cells with a floor, whatever stands on them)
  for (const p of places.concat(signs)) blocked[p.cy * w + p.cx] = 1;
  // the Rune Hall as Emberdeep's title room (05-look.js): its pillars wall cells of type 2, its braziers each on its
  // own blocked cell; and the Gate's two posts, the cells either side of it
  for (const [x, y] of TITLE_ROOM.pillars) for (let k = 0; k < 4; k++) { const i = (HALL.y0 + y + (k >> 1)) * w + HALL.x0 + x + (k & 1); cells[i] = 2; blocked[i] = 1; floor[i] = 0; }
  const braziers = TITLE_ROOM.braziers.map(([x, y], i) => ({ cx: HALL.x0 + x, cy: HALL.y0 + y, x: (HALL.x0 + x + .5) * T, y: (HALL.y0 + y + .5) * T, phase: i * 2.3 }));
  for (const b of braziers) blocked[b.cy * w + b.cx] = 1;
  if (gate) for (const d of [-1, 1]) blocked[gate.cy * w + gate.cx + d] = 1;
  // the toys (60-toys.js): a thing on a cell, where it stands (x, y: the cell's centre), its ring (rx, ry) the cell south
  // of it; the dummies blocked, so the map, its walk and a click all walk round them (the map copies blocked when it is
  // made: 20-world.js)
  const toy = ([cx, cy]) => ({ cx, cy, rx: cx, ry: cy + 1, x: (cx + .5) * T, y: (cy + .5) * T });
  const toys = { dummies: TOY_CELLS.dummies.map(toy), braziers: TOY_CELLS.braziers.map(toy), embers: TOY_CELLS.embers.map(toy), pads: TOY_CELLS.pads.map(([id, ...c]) => Object.assign({ id }, toy(c))) };
  for (const t of toys.dummies.concat(toys.braziers)) blocked[t.cy * w + t.cx] = 1;
  const placeOf = Object.create(null); for (const p of places) placeOf[p.key] = p;
  // a folded kit stands where its host does: its wing and cells the host's, its key a name for the host's place (so
  // #at/<its key>, a return to it, stands him at the host with the kit's own card open), never a place of its own
  for (const [s, host] of folded) {
    Object.assign(s, { wing: host.wing, cx: host.cx, cy: host.cy, rx: host.rx, ry: host.ry, x: host.x, y: host.y, px: host.px, py: host.py });
    placeOf[s.key] = placeOf[host.key];
  }
  // each note's !: the station outside To check whose own address is the note's; else one with a link to it; else the
  // first with its page; else the Board alone. A folded kit's hangs over its host
  const outside = stations.filter(s => !s.note), marks = Object.create(null);
  for (const n of of('check')) {
    const t = outside.find(s => s.route === n.route) || outside.find(s => s.links.some(([, a]) => hrefOf(a) === n.route)) || outside.find(s => s.play && s.play === n.play);
    marks[n.key] = t ? t.host || t.key : 'board';
  }
  return { w, h, cells, blocked, floor, rooms: Object.assign({}, ROOMS, annex ? { annex } : null), doors, stations, byKey, places, placeOf, wings, gate: gate ? gate.key : null, signs, marks, braziers, toys };
}
