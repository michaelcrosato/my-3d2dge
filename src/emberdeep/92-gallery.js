/* =============================================================================
 * THE GALLERY: the animation showcase (title menu > GALLERY, or #gallery)
 *   SKILLS   the hero performs every registered skill on straw training dummies
 *   BESTIARY every monster walks in, attacks, flinches and falls, one at a time
 *   POSES    the hero's whole pose vocabulary, and his reactions
 *   BOSSES   the bosses wake on the stage and run their patterns (the hero cannot be hurt here)
 *   MOVES    the engine's actions (E.ACTIONS) on the hero: every finisher that asks for no place in turn, a throw and a takedown on real monsters, getting up,
 *            climbing up and down a stone block, hopping down, vaulting a low wall, a roll
 *   OBJECTS  the engine's core shapes (docs/ASSETS.md), turning beside the hero; the Asset Lab (/asset-lab) has the store
 *   PLAYGROUND  the playground's two places (93-playground.js): Enter goes in to play, with every hero, as the game plays
 *            him and with the new moves
 *   CLIPS    every captured clip the page carries (src/mocap/sets: the hero's and the yard's), played on the hero's body,
 *            a hero without a person's body having the Wanderer stand in; and last the Mocap Lab, opened, which has the
 *            whole library: carried here, the libraries would hold up the play file's first paint by 2 MB (D251; docs/CLIPS.md)
 * Left / Right pick, Up / Down change the reel, Enter replays, Z (□ on a controller) toggles slow motion, V view, [ ] turn,
 * Esc (○) leaves; on a touch screen the bar's buttons, a flick sideways picks, a flick down leaves. The line at the
 * bottom names the keys of the device in use (input.label).
 * The gallery plays with a COPY of the saved hero (skills are ranked up for the show), so nothing here reaches the save.
 * A deep link opens one entry, so a tool can film it: #gallery/bestiary/husk, #gallery/skills/<skill id>,
 * #gallery/bosses/<boss id>, #gallery/poses/hands-on-hips, #gallery/moves/climb-up, #gallery/playground/side, #gallery/clips/hero:victory
 * (a clip by its set and name, spaces as dashes; add ?view=topdown, ?character=codex for Codex's skills).
 * In code: game.go('gallery', { reel: 'bestiary', item: 'husk' }). A wrong name warns with the list of right ones.
 * Its words are lines (92-gallery.lines.json: gallery.*, and the dummy's monster.dummy.name; DESIGN.md, Words): a pose's
 * and a move's name and caption are gallery.pose.<id>.* and gallery.move.<id>.* (its address: the id with dashes), a
 * reel's name gallery.reel.<reel>. The ids the descriptions list (a monster's tags and themes, a boss's patterns, a
 * shape's) are the code's, shown as written.
 * ============================================================================= */
/* ---- a straw training dummy: a post, a stuffed body and a sack head on a damped spring, so every hit shows ---- */
def('archetypes', 'dummy', { name: TX('monster.dummy.name'), tags: ['object'], minDepth: 999, weight: 0, noPack: true, hp: 1e9, dmg: 0, speed: 0, r: 5, xp: 0, head: 26, mass: 3, stagger: false,
  ai: m => { m.vx *= .8; m.vy *= .8; m.x = lerp(m.x, m.homeX, .1); m.y = lerp(m.y, m.homeY, .1); },
  body: m => ({ ax: 0, ay: 0, vx: 0, vy: 0, kick(v) { this.vx += (Math.random() - .5) * v * 30; },
    hit(ang, k) { this.vx += Math.cos(ang) * k; this.vy += Math.sin(ang) * k; },
    update(dt) { this.vx += (-this.ax * 90 - this.vx * 7) * dt; this.vy += (-this.ay * 90 - this.vy * 7) * dt; this.ax += this.vx * dt; this.ay += this.vy * dt; this.ax = clamp(this.ax, -1.2, 1.2); this.ay = clamp(this.ay, -1.2, 1.2); },
    draw(g, ox, oy, view) {
      const s = (view.zoom || 1), P0 = (x, y, z) => { const q = view.p(x, y, z); return [ox + q[0], oy + q[1]]; };
      const lean = (z, k = 1) => [this.ax * z * .35 * k, this.ay * z * .35 * k];
      const wood = E.tones('#7a5634'), straw = E.tones('#d8b25a'), sack = E.tones('#c8a878');
      const [b0x, b0y] = P0(0, 0, 0), [l1x, l1y] = lean(10), [b1x, b1y] = P0(l1x, l1y, 10);
      px.line(g, b0x, b0y, b1x, b1y, wood.sh, Math.max(2, Math.round(2 * s))); px.line(g, b0x - 1, b0y, b1x - 1, b1y, wood.lt);
      px.rect(g, b0x - 3 * s, b0y - 1, 6 * s, 2, wood.deep);
      const [tx, ty] = lean(17), [c0x, c0y] = P0(l1x, l1y, 10), [c1x, c1y] = P0(tx, ty, 18);
      px.poly(g, [[c0x - 3.5 * s, c0y], [c1x - 4 * s, c1y], [c1x + 4 * s, c1y], [c0x + 3.5 * s, c0y]], straw.sh);
      px.poly(g, [[c0x - 2.5 * s, c0y - 1], [c1x - 3 * s, c1y + 1], [c1x + 1 * s, c1y + 1], [c0x + .5 * s, c0y - 1]], straw.base);
      for (let i = 0; i < 4; i++) px.line(g, c0x - 3 + i * 2 * s, c0y, c0x - 4 + i * 2.2 * s, c0y + 2 * s, straw.lt);
      const [ax1, ay1] = lean(16, 1.2), [armL, armLy] = P0(ax1 - 1, ay1 - 6, 16), [armR, armRy] = P0(ax1 - 1, ay1 + 6, 16);
      px.line(g, armL, armLy, armR, armRy, wood.base, Math.max(1, Math.round(1.5 * s)));
      const [hx0, hy0] = lean(23, 1.3), [hx, hy] = P0(hx0, hy0, 23);
      px.disc(g, hx, hy, 3.6 * s, sack.sh); px.disc(g, hx - .6, hy - .6, 2.9 * s, sack.base);
      px.rect(g, hx - 2 * s, hy - 1 * s, 1, 1, '#3a2a1a'); px.rect(g, hx + 1 * s, hy - 1 * s, 1, 1, '#3a2a1a'); px.line(g, hx - 1.5 * s, hy + 1.5 * s, hx + 1.5 * s, hy + 1.5 * s, '#8a3a2a');
      px.line(g, hx - 1, hy - 3.6 * s, hx + 2, hy - 4.6 * s, straw.lt);
    } }),
  react(m, hit) { if (m.body) m.body.hit(hit.ang || 0, 3 + (hit.kb || 0) * .02); m.hp = m.maxHp; P.add({ kind: 'bit', x: m.x, y: m.y, z: 16, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 60, vz: 60, g: 300, max: .8, color: '#d8b25a' }); }
});

const GAL = { reel: 0, i: 0, t: 0, slow: false, cur: null, key: null, reels: ['skills', 'bestiary', 'bosses', 'poses', 'moves', 'objects', 'playground', 'clips'], cam: null };   // (each reel's id: its address and its line, gallery.reel.<id>)

/** a pose of the POSES reel: [its name, the rig's state (or t => the state at the reel's time t: a pose that moves), its
 *  caption, its address (the id with dashes: #gallery/poses/hands-on-hips), and true for a move's (a row of def('moves'):
 *  left out with ?moves=off)] */
/** a list in the player's language, its items side by side ("undead, melee"; the reels' traits, places and attacks) */
const GAL_list = a => a.length ? E.lang.list(a, { type: 'unit', style: 'short' }) : '';
const GAL_pose = (id, st) => [TX('gallery.pose.' + id + '.name'), st, TX('gallery.pose.' + id + '.desc'), id.replace(/_/g, '-')];
/** the stage's hero's drawExtra while a pose's row says he holds something: painted as on another screen (24-moves.js) */
function GAL_held(g, ox, oy, view) { MOV_paintHeld(g, this.rig, ox, oy, view, this.rigState, this.head); }
const GAL_POSES = [
  GAL_pose('idle', {}), GAL_pose('walk', { run: .55 }), GAL_pose('run', { run: 1.1 }),
  GAL_pose('guard', { pose: 'guard' }), GAL_pose('block', { pose: 'block' }), GAL_pose('ready', { stance: 'ready' }),
  GAL_pose('cast', { pose: 'cast' }), GAL_pose('cheer', { pose: 'cheer', expr: 'shout' }), GAL_pose('wave', { pose: 'wave', expr: 'smile' }),
  GAL_pose('hands_on_hips', { pose: 'hips', expr: 'smile' }), GAL_pose('kneel', { pose: 'kneel' }), GAL_pose('crouch', { pose: 'crouch' }),
  GAL_pose('airborne', { air: true }), GAL_pose('dash', { dash: true }), GAL_pose('hurt', { hurt: true, expr: 'wince' }),
  GAL_pose('knocked_down', { down: 1 }), GAL_pose('fall', { pose: 'die' }), GAL_pose('climb', { climb: true, vz: 30 }),
  // the moves: a row's own entry (gallery: 18-characters.js, one row a move), in the order they are written
  ...Object.values(REG.moves).filter(M => M.gallery).map(M => GAL_pose(M.id, M.gallery).concat(true))
];
/** a keg's height over the gallery's hero's feet, held over his head (24-moves.js: his head and 4) */
function GAL_up() { return ((ED.hero && ED.hero.head) || 26) + 4; }
/* ---- MOVES: [name, caption, what plays, its address]. The set: a stone block (climbs, the hop) and a low wall (the vault), drawn
 * with r.box; the hero is moved by E.Action alone (galMove holds him where it puts him, on top of the block too). A
 * caption's {key:interact} is filled as it is drawn ---- */
const GAL_move = (id, k, code) => [TX('gallery.move.' + id + '.name'), TX('gallery.move.' + id + '.desc', { code }), k, id.replace(/_/g, '-')];   // (code: the engine's, filled into the caption as written)
const GAL_act = a => 'E.ACTIONS.' /* not words: the engine's code */ + a;
const GAL_MOVES = [
  GAL_move('execution', 'finish', 'E.pairFor' /* not words: the engine's code */), GAL_move('hurl', 'hurl', GAL_act('hurl')), GAL_move('takedown', 'silent'), GAL_move('hug', 'hug', 'E.Hold' /* not words: the engine's code */), GAL_move('ride', 'ride', 'E.Ride' /* not words: the engine's code */), GAL_move('get_up', 'getUp', GAL_act('getUp')), GAL_move('climb_up', 'climbUp', GAL_act('climbUp')),
  GAL_move('climb_down', 'climbDown', 'reverse: true' /* not words: an option */), GAL_move('hop_down', 'hopDown', GAL_act('hopDown')), GAL_move('vault', 'vault', GAL_act('vault')), GAL_move('roll', 'roll', GAL_act('roll'))
];
/** the finishers the first of them plays one after another (23a-finishers.js): this hero's, but for those that need a wall, an edge, a thing or a body on the floor; each on whom it is made for */
const GAL_FOE = { fell: 'brute', tread: 'slime', flip: 'crawler', swat: 'bat', punt: 'bloater', blind: 'eye', haul: 'burrower' }, GAL_PLACED = ['wall', 'edge', 'works', 'pin', 'silent'];
const galFinishers = h => Object.values(REG.finishers).filter(F => !GAL_PLACED.includes(F.id) && (!F.who || F.who.includes(h.character)) && !(F.not && F.not.includes(h.character)) && (F.id !== 'leap' || !EXE_OWN[EXE_arms(h)])).map(F => F.id);
/** the set, built for the view so it faces the camera: d is the ground axis toward the camera (he climbs away from it,
 *  up the face it sees), sr the screen's right on the ground. The block (a half width of 13, top 24) and the low wall
 *  (3.5 deep, 15 wide, top 10) stand round c; at(k, j) is the point k along d and j along its side from c */
function galSet() {
  const cx = ED.L.w * 8, cy = ED.L.h * 8, k = (GAL_MOVES[GAL.cur] || GAL_MOVES[0])[2], v = game.view;
  const d = [[1, 0], [-1, 0], [0, 1], [0, -1]].reduce((a, b) => b[0] * v.fx + b[1] * v.fy > a[0] * v.fx + a[1] * v.fy + 1e-6 ? b : a);   // (view.fx, fy points toward the camera)
  const sd = v.screenDirToGround(1, 0), sl = Math.hypot(sd[0], sd[1]) || 1, sr = [sd[0] / sl, sd[1] / sl], c = { x: cx - 4, y: cy };
  const at = (k2, j = 0) => ({ x: c.x + d[0] * k2 - d[1] * j, y: c.y + d[1] * k2 + d[0] * j });
  const box = (hk, hj, top) => { const p0 = at(-hk, -hj), p1 = at(hk, hj); return { x0: Math.min(p0.x, p1.x), x1: Math.max(p0.x, p1.x), y0: Math.min(p0.y, p1.y), y1: Math.max(p0.y, p1.y), top, back: at(-hk) }; };
  return { k, c, d, sr, at, toward: Math.atan2(d[1], d[0]), away: Math.atan2(-d[1], -d[0]), B: box(13, 13, 24), W: box(3.5, 15, 10), block: ['climbUp', 'climbDown', 'hopDown'].includes(k), wall: k === 'vault' };
}
/** the Swim pose's pool: deep water in the floor about him, its stone lip, and a ring spreading over it now and then
 *  (the Drowned Aqueduct's colours: 50-levels-core.js standardFloor) */
function galPool(r) {
  const h = ED.hero, u = (GAL.t * .45) % 1;
  r.decal(() => { r.groundDisc(h.x, h.y, 36, '#4a4468', 1); r.groundDisc(h.x, h.y, 34, '#0c1830', 1); r.groundDisc(h.x, h.y, 32.5, '#162f60', 1); r.groundDisc(h.x + 3, h.y - 2, 22, '#1a3a6e', .5); r.groundRing(h.x, h.y, 12 + 18 * u, '#8fc8ee', .5 * (1 - u)); });
}
/** what the hero of the Hang, Rope swing and Zip line poses holds: a lip of stone before him at his hands, a rope up into
 *  the dark, or a line running down the way he faces */
function galGrip(r) {
  const h = ED.hero, s = h.rigState; if (!s || !(s.hang || s.swing !== undefined)) return;
  const c = Math.cos(s.facing), n = Math.sin(s.facing), L1 = h.rig.hand('L'), R1 = h.rig.hand('R'), x = (L1[0] + R1[0]) / 2, y = (L1[1] + R1[1]) / 2, z = (L1[2] + R1[2]) / 2, zm = r.view.zoom || 1, line = (g, a, b, col, w) => px.line(g, ...r.w(...a), ...r.w(...b), col, Math.max(1, Math.round(w * zm)));
  if (s.hang) r.queue(x + c * 6, y + n * 6, z, g => {   // (a slab: its sides toward the camera, then its top)
    const P0 = [[0, -17], [0, 17], [11, 17], [11, -17]].map(([f, j]) => [x + c * f - n * j, y + n * f + c * j]), top = P0.map(p => r.w(p[0], p[1], z - .5)), low = P0.map(p => r.w(p[0], p[1], z - 7));
    for (let i = 0; i < 4; i++) { const k = (i + 1) % 4, nx = P0[k][1] - P0[i][1], ny = P0[i][0] - P0[k][0]; if (-(nx * r.view.fx + ny * r.view.fy) > 0) px.poly(g, [top[i], top[k], low[k], low[i]], '#3d3750'); }
    px.poly(g, top, '#6a6280'); for (let i = 0; i < 4; i++) px.line(g, ...top[i], ...top[(i + 1) % 4], '#8a82a0');
  });
  else if (s.swingMove === false) r.queue(x, y, z, g => { for (let i = -6; i < 6; i++) { const at = k => [x + c * k * 12, y + n * k * 12, z + 2 - k * 1.6]; line(g, at(i), at(i + 1), '#c8b890', .9); } line(g, L1, R1, '#d8a860', 1); line(g, [x, y, z + 2], L1, '#6a5030', .6); line(g, [x, y, z + 2], R1, '#6a5030', .6); }, { bias: .3 });
  else r.queue(x, y, z, g => { const a = s.swing, at = k => [x - c * Math.sin(a) * k, y - n * Math.sin(a) * k, z + Math.cos(a) * k]; for (let k = -2; k < 60; k += 4) px.blend(g, clamp((64 - k) / 40, 0, 1), 'normal', () => line(g, at(k), at(k + 4), k & 4 ? '#c8a878' : '#a88858', 1.3)); }, { bias: .3 });
}
/** play one of the engine's actions on the hero: a beat standing where it starts, the action, then a beat where it ended */
function galMove(h) {
  const S = galSet(), { k, at, B, W } = S, edge = at(13), ledge = Object.assign(at(4), { z: B.top, edge: [edge.x, edge.y], facing: S.away });
  const make = () => k === 'climbUp' ? new E.Action('climbUp', { body: h, to: ledge })
    : k === 'climbDown' ? new E.Action('climbUp', { body: h, reverse: true, from: Object.assign(at(21), { z: 0 }), to: ledge })
    : k === 'hopDown' ? new E.Action('hopDown', { body: h, to: Object.assign(at(29), { z: 0 }) })
    : k === 'vault' ? new E.Action('vault', { body: h, to: Object.assign(at(16), { z: 0 }), top: W.top })
    : k === 'getUp' ? new E.Action('getUp', { body: h })
    : new E.Action('roll', { body: h, dir: S.sr, dist: 34 });
  let A = null, t = 0, hold = 0;
  startAction(h, { name: 'galMove', moveK: 0, cancel: false, face: h.facing, z: h.z, rig: k === 'getUp' ? { down: 1 } : {}, update(dt) {
    t += dt; this.z = h.z;
    if (t < .7) return true;   // where he starts (lying, for the get-up)
    if (!A) A = make();
    if (!A.done) { A.update(dt); this.rig = A.rigState(); this.z = h.z; this.face = h.facing; return true; }
    this.rig = { x: h.x, y: h.y, z: h.z }; return (hold += dt) < 1.1;   // where it put him (on the block: he stays up there)
  } });
}
/** the block and the wall, queued at their back faces: whatever stands on them or in front draws over them */
function galSetDraw(r) {
  const S = galSet(), box = (b, top, side) => r.queue(b.back.x, b.back.y, 0, g => r.box(g, b.x0, b.y0, 0, b.x1, b.y1, b.top, top, side));
  if (S.block) box(S.B, '#7d7590', '#544c66');
  if (S.wall) box(S.W, '#8a8070', '#5e5648');
}
function galItems() {
  const rl = GAL.reels[GAL.reel];
  if (rl === 'playground') return ['yard', 'side'];
  if (rl === 'clips') return GAL_clipKeys();
  if (GAL.reel === 0) return Object.keys(REG.skills).filter(id => skillAvailable(ED.hero, REG.skills[id])).sort((a, b) => Number(!!REG.skills[b].character) - Number(!!REG.skills[a].character));
  if (GAL.reel === 1) return Object.keys(REG.archetypes).filter(id => { const A0 = REG.archetypes[id]; return id !== 'dummy' && !A0.bossBody && !(A0.tags || []).includes('boss'); });   // bosses have their own reel
  if (GAL.reel === 2) return galBosses();
  if (GAL.reel === 4) return GAL_MOVES.map((p, i) => i);
  if (GAL.reel === 5) return Object.keys(E.SHAPES).filter(id => !id.includes(':'));   // (the core library: a set's entries are 'SET:id')
  return GAL_POSES.map((p, i) => i).filter(i => !(MOV.off && GAL_POSES[i][4]));   // (?moves=off: the reel as it was before Part G)
}
/** point the gallery at a reel by name and an entry by id (a pose by its name, spaces as dashes); unknown names warn and are ignored */
function galOpen(reel, item) {
  const r = GAL.reels.findIndex(n => n.toLowerCase() === String(reel).toLowerCase());
  if (r < 0) { console.warn('gallery: no reel "' + reel + '". Reels: ' + GAL.reels.join(', ').toLowerCase()); return; }
  GAL.reel = r; GAL.i = 0;
  if (!item) return;
  const items = galItems(), name = id => r === 3 || r === 4 ? (r === 3 ? GAL_POSES : GAL_MOVES)[id][3] : String(id).toLowerCase().replace(/ /g, '-'), i = items.findIndex(id => name(id) === String(item).toLowerCase());
  if (i >= 0) GAL.i = i;
  else console.warn('gallery: no ' + GAL.reels[r].toLowerCase() + ' entry "' + item + '"' + (r === 0 ? ' for this character' : '') + '. Entries: ' + items.map(name).join(', '));
}
/* ---- CLIPS: every captured clip the page carries, by set (window.MOCAP: the hero's own first) ---- */
const GAL_CLIP_SETS = ['HERO', 'YARD', 'QUATERNIUS', 'MESH2MOTION', 'CMU'], GAL_LIBS = {};
/** the reel's entries: 'SET:clip name', every clip of every set the page has (the hero's and the yard's: the libraries
 *  would hold up the play file's first paint by 2 MB, D251), and last the Mocap Lab, which has them all (LAB:) */
function GAL_clipKeys() { const out = []; for (const id of GAL_CLIP_SETS) { const S = window.MOCAP && window.MOCAP[id]; if (S && S.clips) for (const n of Object.keys(S.clips)) out.push(id + ':' + n); } out.push('LAB:mocap-lab'); return out; }
/** a set, loaded for the player once (Mocap.load) */
const GAL_lib = id => GAL_LIBS[id] || (GAL_LIBS[id] = typeof Mocap !== 'undefined' && window.MOCAP && window.MOCAP[id] ? Mocap.load(window.MOCAP[id]) : null);
/** an entry's set and clip name */
const GAL_clipOf = k => { const i = String(k).indexOf(':'); return [String(k).slice(0, i), String(k).slice(i + 1)]; };
/** the CLIPS reel's hero: a clip plays on a person's body (E.Humanoid), so for a hero with none the Wanderer stands in
 *  while the reel is shown (GAL.own: the hero, back when another reel is) */
function GAL_clipHero() {
  const on = GAL.reels[GAL.reel] === 'clips';
  if (on && !GAL.own && !(ED.hero.rig instanceof E.Humanoid)) { GAL.own = ED.hero; ED.hero = loadHeroOrNew('wanderer'); }
  else if (!on && GAL.own) { ED.hero = GAL.own; GAL.own = null; }
}
/** the BOSSES reel: the planned bosses, then one seeded composed boss on each body built for the endless descent (the Bone
 *  King, the Armored Colossus, the Flesh Titan...) as the deep depths compose them: that body, an element, patterns, a name */
function galBosses() {
  const named = Object.keys(REG.bosses).filter(id => !REG.bosses[id].composed);
  return named.concat(Object.keys(REG.archetypes).filter(id => REG.archetypes[id].bossBody && !bossPlanned(id)).map(id => 'gal:' + id));
}
/** a reel entry's boss id: a showcase body is composed once, from a seed of its own (so it is the same boss every time) */
function galBossId(key) {
  if (!String(key).startsWith('gal:')) return key;
  const body = key.slice(4); return composeBoss(45, RNG('emberdeep:gallery:' + body), { body, id: 'gallery:' + body });
}
function galStage() {
  const w = 26, hh = 20, cells = new Array(w * hh).fill(0);
  for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (!x || !y || x === w - 1 || y === hh - 1) cells[y * w + x] = 1;
  const L0 = { kind: 'gallery', rec: { depth: 3, seed: 3, pool: [] }, depth: 3, name: 'The Gallery' /* not words: the gallery draws no HUD, so its name never shows */, theme: REG.themes.crypt, hue: 0, w, h: hh, cells, tags: new Array(w * hh).fill(null), rooms: [{ x: 1, y: 1, w: w - 2, h: hh - 2, cx: w / 2, cy: hh / 2 }], things: [], props: [], torches: [], runes: [{ x: w * 8, y: hh * 8, r: 44 }], mechs: [], seen: new Uint8Array(w * hh).fill(1), t: 0 };
  L0.pal = CRYPT; L0.map = new E.TileMap({ w, h: hh, tile: T16, cells, types: REG.themes.crypt.walls, chunks: true, floorTex: (x, y, tag) => cryptFloor(L0, x, y, tag, CRYPT) }); deepCutaway(L0.map); L0.flow = new E.FlowField(L0.map);
  for (const [x, y] of [[5, 5], [21, 5], [5, 15], [21, 15]]) L0.torches.push({ x: x * T16, y: y * T16, t: Math.random() * 9, kind: 'brazier', color: '#ff9a4a', r: 4.5, solid: true });
  L0.randomFloor = (R, o) => randomFloor(L0, R, o); L0.start = { x: w * 8 - 30, y: hh * 8 };
  return L0;
}
/* ---- SKILLS staging: a tight cluster of dummies east of the rune circle's centre; the hero's mark depends on the skill ---- */
const GAL_DUMMIES = [[-12, 0], [0, -13], [0, 13], [13, -6], [13, 8], [27, 0]];
const GAL_K = 20;   // the cluster's centre, east of the stage centre
/** how far west of the cluster the hero stands: melee within reach, spells at range, movers far back so they travel */
function galMark(id) {
  const S = REG.skills[id] || {}, t = S.tags || [];
  if (S.kind === 'mobility' || t.includes('movement')) return 66;
  if (t.includes('melee') && !t.includes('proj')) return 29;
  if (S.range) return clamp(S.range * .75, 26, 46);
  return 60;
}
/** the cluster before him: dummies, which stand where they are whatever strikes them, or, for a skill that carries bodies off (its `stands`: a monster's id), so many of those, with no mind, new for each take */
function galStand(id) {
  const L0 = ED.L, kx = L0.w * 8 + GAL_K, cy = L0.h * 8, S = REG.skills[id] || {}; ED.foes.length = 0;
  for (const [dx, dy] of GAL_DUMMIES) { const m = spawnMonster(S.stands || 'dummy', kx + dx, cy + dy, { instant: true }); if (!m) continue; m.homeX = m.x; m.homeY = m.y; m.noLoot = true; m.facing = Math.PI; if (S.stands) { m.hp = m.maxHp = 1e5; m.arch = Object.assign(Object.create(m.arch), { ai: q => { q.vx *= .8; q.vy *= .8; } }); } }
}
function galReset() {
  GAL_clipHero();
  // bosses leave their marks on the floor (webs, lava, craters) and things: a fresh stage for the next take
  if (ED.L.things.length || (ED.L.map.floorTags || []).some(Boolean) || ED.L.mechs.length) { enterWorld(galStage()); ED.depth = 3; L.ambient = .16; }
  const h = ED.hero, L0 = ED.L, cx = L0.w * 8, cy = L0.h * 8;
  ED.foes.length = 0; ED.corpses.length = 0; ED.fx.length = 0; ED.allies.length = 0; ED.drops.length = 0; P.list.length = 0; ED.boss = null; BUS.emit('cardAway', {});   // (the last take's name card goes with it)
  endAction(h); h.vx = h.vy = 0; h.z = 0; h.facing = h.aim = 0; h.hp = h.maxHp; h.st = {}; h.inv = 0; h.dead = false; h.alive = true; h.ember = h.maxEmber; h.cds = {}; h.buffs = []; computeStats(h);
  h.bot = { manual: true, input: makeBotInput() };   // the gallery drives him through the autopilot's virtual input (the mouse must not steer the show)
  GAL.t = 0; GAL.fired = 0; GAL.next = .8; GAL.hold = 0; GAL.mon = null; GAL.rune = null;
  const items = galItems(); GAL.i = (GAL.i + items.length) % Math.max(1, items.length); GAL.cur = items[GAL.i];
  if (GAL.reel === 0) {   // a cluster of dummies to strike
    GAL.markX = cx + GAL_K - galMark(GAL.cur); h.x = GAL.markX; h.y = cy; galStand(GAL.cur);
    const id = GAL.cur; h.skills[id] = Object.assign({}, h.skills[id] || {}, { rank: Math.max(3, (h.skills[id] && h.skills[id].rank) || 0) }); h.slots[5] = id;
  } else if (GAL.reel === 1) {   // one monster walks in from the east
    h.x = cx - 22; h.y = cy;
    const m = spawnMonster(GAL.cur, cx + 40, cy, { instant: true, level: 3 }); if (m) { m.noLoot = true; m.ai.aware = true; m.facing = Math.PI; GAL.mon = m; }
  } else if (GAL.reel === 2) {   // a boss, awake
    h.x = cx - 44; h.y = cy;
    GAL.boss = galBossId(GAL.cur);
    const m = spawnBoss(GAL.boss, cx + 30, cy, { level: 3 }); if (m) { m.noLoot = true; m.facing = Math.PI; GAL.mon = m; ED.boss = m; if (typeof wakeBoss === 'function') wakeBoss(m); }
  } else if (GAL.reel === 4) {   // moves: the set, and a monster for the takedowns (across the screen from him)
    const S = galSet(), put = p => { h.x = p.x; h.y = p.y; }; GAL.doneT = null; h.z = 0;
    if (S.k === 'finish' || S.k === 'silent' || S.k === 'hurl') {
      const silent = S.k === 'silent', L1 = galFinishers(h), id = S.k === 'finish' ? L1[(GAL.fin = (GAL.fin === undefined ? -1 : GAL.fin) + 1) % L1.length] : null, face = Math.atan2(S.sr[1], S.sr[0]), on = (kind, k, j = 0) => {
        const m = spawnMonster(kind, S.c.x + S.sr[0] * k - S.sr[1] * j, S.c.y + S.sr[1] * k + S.sr[0] * j, { instant: true, level: 3 }); if (m) { m.noLoot = true; m.cool = 99; m.facing = face + Math.PI; m.arch = Object.assign(Object.create(m.arch), { ai: silent ? m.arch.ai : q => { q.vx *= .8; q.vy *= .8; } }); } return m; };   // (but for the Warden they have no mind here: it is his show)
      const reels = m => { if (m) { m.hp = m.maxHp * .2; m.reelT = game.time + 99; } return m; }, back = silent ? 22 : S.k === 'hurl' ? 46 : 28; h.x = S.c.x - S.sr[0] * back; h.y = S.c.y - S.sr[1] * back; h.facing = h.aim = face; GAL.how = id; h.EXE_last = null;
      const m = GAL.mon = on(silent ? 'warden' : S.k === 'hurl' ? 'husk' : GAL_FOE[id] || 'skeleton', silent ? -4 : S.k === 'hurl' ? -20 : 10); if (!m) return; if (silent || id === 'back') m.facing = face;
      if (silent) { m.ai.wd.wait = 99; m.ai.wd.sweep = m.facing; } else reels(m); if (id === 'heads') reels(on('husk', 10, 18)); if (id === 'shatter') { m.reelT = 0; m.st.freeze = { t: 99, p: 0 }; }
      if (S.k === 'hurl') for (const [k, j] of [[38, 0], [48, 9], [48, -9]]) on('skeleton', k, j);
    } else if (S.k === 'hug' || S.k === 'ride') {   // (34a-holds.js: a Brute with no mind but what is begun for it, and for the ride some of its own before it)
      const face = Math.atan2(S.sr[1], S.sr[0]), rides = S.k === 'ride', on = (kind, k, j = 0) => { const m = spawnMonster(kind, S.c.x + S.sr[0] * k - S.sr[1] * j, S.c.y + S.sr[1] * k + S.sr[0] * j, { instant: true, level: 3 }); if (m) { m.noLoot = true; m.cool = 99; m.facing = face + Math.PI; m.arch = Object.assign(Object.create(m.arch), { ai: (q, dt) => { if (q.sp && q.sp.update(dt)) return; q.sp = q.rigState = null; q.vx *= .8; q.vy *= .8; } }); } return m; };
      h.x = S.c.x - S.sr[0] * (rides ? 52 : 26); h.y = S.c.y - S.sr[1] * (rides ? 52 : 26); h.facing = h.aim = face; const m = GAL.mon = on('brute', rides ? -28 : 12); GAL.held = !GAL.held; if (!m) return; if (rides) { m.facing = face; m.hp = m.maxHp *= 9; HLD_dazed(m, 99); for (const [k, j] of [[30, 16], [40, 2], [44, 24], [52, -12]]) on('skeleton', k, j); }
    } else {
      put(S.k === 'climbUp' ? S.at(21) : S.k === 'climbDown' ? S.at(4) : S.k === 'hopDown' ? S.at(7) : S.k === 'vault' ? S.at(-16) : S.c);
      h.facing = h.aim = S.k === 'climbUp' || S.k === 'climbDown' ? S.away : S.k === 'roll' ? Math.atan2(S.sr[1], S.sr[0]) : S.toward;
      if (S.k === 'climbDown' || S.k === 'hopDown') h.z = S.B.top;
      galMove(h);
    }
  } else if (GAL.reel === 5) { h.x = cx - 26; h.y = cy; h.facing = h.aim = 0; }   // objects: the hero beside it, for its size
  else { h.x = cx; h.y = cy; }   // poses, the playground's places and the clips: centre stage
  if (GAL.reels[GAL.reel] === 'clips' && GAL_clipOf(GAL.cur)[0] !== 'LAB') {   // the clip on his body, from its start
    const [set, name] = GAL_clipOf(GAL.cur), lib = GAL_lib(set); h.facing = h.aim = Math.PI / 2;
    if (lib && h.rig instanceof E.Humanoid) { Mocap.drive(h.rig, lib); h.rig.HCL = null; h.rig.clips.play(name, { fade: .1 }); }   // (HCL: the hero's own set is driven again when it next plays one, 96-hero-clips.js)
  } else if (h.rig.clips) h.rig.clips.stop(0);   // any other entry (another reel's, or the Mocap Lab's): the reel's clip lets go of his body at once, so a loop does not play on over the pose shown next
  if (GAL.reel !== 2) playSong('title');
  game.setZoom(GAL.reel === 3 || GAL.reel >= 6 ? 2.5 : GAL.reel === 2 ? 1.25 : GAL.reel === 4 || GAL.reel === 5 ? 2 : 1.75);
  GAL.cam = null;
}
/** the SKILLS reel's autopilot: walk back to the mark, face the dummies, cast (holding channels), let combos run on */
function galSkill(h, dt) {
  const id = GAL.cur, S = REG.skills[id], I = h.bot.input, cy = ED.L.h * 8, kx = ED.L.w * 8 + GAL_K;
  I.clear(); I._d = {}; I.worldMove = [0, 0]; I.aimAt = [kx, cy];
  if (!S) return;
  const dx = GAL.markX - h.x, dy = cy - h.y, d = Math.hypot(dx, dy);
  if (S.stands && !h.act && !GAL.stood && d < 34 && GAL.fired && GAL.fired < 4) { GAL.stood = true; galStand(id); }   // (those he carried off or bowled over: new ones, behind his back)
  if (!h.act && d > 3 && GAL.t > .3) { I.worldMove = [dx / d, dy / d]; I.aimAt = null; h.speedK = d < 10 ? .5 : 1; return; }   // back to his mark (a walk, not a jump cut)
  h.speedK = 0;
  if (GAL.hold > 0) { GAL.hold -= dt; I._d.s5 = true; }                                              // channels (Whirlwind) are held down
  if (S.again && h.act && h.act.skill === id && h.act.free) useSlot(h, 5);                             // whole combos
  if (!h.act && GAL.fired < 4 && GAL.t >= GAL.next && d <= 3) {
    h.cds = {}; h.ember = h.maxEmber; h.aim = h.facing = Math.atan2(cy - h.y, kx - h.x); h.tx = kx; h.ty = cy;
    { const C = characterOf(h); if (C.prime) C.prime(h); }   // a character's own resource, full for the demo (Dan's brood)
    // the takes run through the skill's runes: plain, the first rune, the second, plain again (runes change the animation too)
    const rn = S.runes && S.runes[[-1, 0, 1, -1][GAL.fired]]; if (h.skills[id]) h.skills[id].rune = rn ? rn.id : null; GAL.rune = rn || null;
    if (useSlot(h, 5)) { GAL.fired++; if (h.act && h.act.hold) GAL.hold = 1.8; }
  }
  if (h.act) { GAL.next = GAL.t + 1.1; GAL.stood = false; }   // the next take starts a beat after this one ends
}
/** a reel picked (a click, a tap on its name, or the keys): its first entry. Under a finger its name acts on a tap, as
 *  every target does (the core's UI.tap: its own finger lifts where it pressed), so a flick that begins on the reels'
 *  finger-tall band turns the entry, never the reel */
function GAL_pickReel(i) { if (GAL.reel !== i) { GAL.reel = i; GAL.i = 0; galReset(); sfx('confirm'); } }
const galleryScene = {
  enter(data) {
    ED.mode = 'gallery'; UI.closeAll(); BUS.clear('level');
    GAL.real = ED.hero; GAL.sheath = null; ED.hero = loadHeroOrNew();   // a copy from the save: the show ranks skills up, and none of that may be saved
    const L0 = galStage(); enterWorld(L0); ED.depth = 3; L.ambient = .16;
    GAL.i = 0; if (data && data.reel) galOpen(data.reel, data.item);   // a deep link: one reel and entry
    galReset(); game.cam.snap = true;
  },
  exit() { slowMoReset(1); ED.foes.length = 0; ED.boss = null; ED.hero = GAL.real || null; GAL.real = null; GAL.own = null; },
  update(dt) {
    const inp = game.input, h = ED.hero, L0 = ED.L, cx = L0.w * 8, cy = L0.h * 8;
    const wh = UI.mouse.wheel; if (updateUI(dt) || ED.mode !== 'gallery') return;
    if (wh) { GAL.i += Math.sign(wh); galReset(); sfx('select'); }   // (the wheel steps through the reel)
    if (inp.pressed('cancel')) { game.go('title'); return; }
    const sw = inp.swipe(true);   // a flick: sideways picks, down leaves
    if (sw && sw.dir === 'down') { game.go('title'); return; }
    if (sw && (sw.dir === 'left' || sw.dir === 'right')) { GAL.i += sw.dir === 'left' ? 1 : -1; galReset(); sfx('select'); }
    const galKey = inp.repeat('menuRight') ? 'ArrowRight' : inp.repeat('menuLeft') ? 'ArrowLeft' : inp.repeat('menuUp') ? 'ArrowUp' : inp.repeat('menuDown') ? 'ArrowDown' : inp.pressed('confirm') ? 'Enter' : null;
    if (galKey) { const k = galKey;
      if (k === 'ArrowRight' || k === 'ArrowLeft') { GAL.i += k === 'ArrowRight' ? 1 : -1; galReset(); sfx('select'); }
      else if (k === 'ArrowUp' || k === 'ArrowDown') { GAL.reel = (GAL.reel + (k === 'ArrowDown' ? 1 : GAL.reels.length - 1)) % GAL.reels.length; GAL.i = 0; galReset(); sfx('confirm'); }
      else if (k === 'Enter') { if (GAL.reels[GAL.reel] === 'playground') { game.go(GAL.cur === 'side' ? 'playside' : 'playground', { place: GAL.cur }); return; } if (GAL.cur === 'LAB:mocap-lab') { const at = TOWN.pageHref('mocap-lab'); if (at) { TOWN.open(at); return; } } galReset(); } }   // (the playground's place: in to play; the Mocap Lab: opened)
    GAL.t += dt; h.speedK = 0; if (h.drawExtra === GAL_held) h.drawExtra = undefined;   // the arrow keys browse here, so the hero stays put
    h.inv = 99; h.hp = h.maxHp; h.ember = h.maxEmber;
    const I = h.bot && h.bot.input; if (I && GAL.reel !== 0) { I.clear(); I._d = {}; I.worldMove = [0, 0]; I.aimAt = GAL.mon ? [GAL.mon.x, GAL.mon.y] : [h.x + 30, h.y]; }
    if (GAL.reel === 0) {
      galSkill(h, dt);
      if (GAL.fired >= 4 && !h.act && GAL.t > GAL.next + .6 || GAL.t > 16) galReset();
    } else if (GAL.reel === 1) {
      const m = GAL.mon;
      if (m && m.alive && GAL.t > 7) { m.st = {}; dealDamage(m, { src: h, amount: m.hp + 1, el: 'phys', kb: 90, ang: angTo(h, m), noNumber: false }); }
      if (GAL.t > 10) galReset();
    } else if (GAL.reel === 2) {   // the show runs every phase: the boss is worn down to its second and third
      const m = GAL.mon, B = m && m.bossDef, ph = (B && B.phases) || [];
      for (let i = 1; i < ph.length; i++) if (m.alive && GAL.t > 1 + i * 7 && m.phase < i && m.hp > m.maxHp * (ph[i].at - .02)) m.hp = m.maxHp * (ph[i].at - .02);
      if (GAL.t > 8 + ph.length * 7) galReset();
    } else if (GAL.reel === 4) {   // moves: the takedowns start after a beat; each entry plays again once it is over
      const k = galSet().k; if (k === 'finish' || k === 'hurl') EXE_reels();   // (on its knees till he has it, as in play)
      if ((k === 'finish' || k === 'silent') && !GAL.fired && GAL.t > .7 && GAL.mon && GAL.mon.alive) { GAL.fired = 1; EXE.force = GAL.how; try { exeStart(h, GAL.mon, k); } finally { EXE.force = null; } }
      if (k === 'hurl' && GAL.mon) { const S = galSet(); I.aimAt = [S.c.x + S.sr[0] * 44, S.c.y + S.sr[1] * 44]; I._d.interact = GAL.t > .7 && GAL.t < 2.1; if (!GAL.fired && GAL.t > .7 && GAL.mon.alive) { GAL.fired = 1; THR_grab(h, GAL.mon); } }
      if (k === 'hug' && GAL.mon) { const m = GAL.mon, p = h.act && h.act.pair; if (!GAL.fired && GAL.t > .6) { GAL.fired = 1; m.sp = HLD_reach(m, 'hug'); } if (GAL.fired === 1 && GAL.t > 1.36) { GAL.fired = 2; HLD_takes(h, m, 'hug'); } if (p && p.shut && GAL.held && !(Math.floor(GAL.t * 60) % 9)) I._p.s0 = true; }   // (every other time he tears himself out)
      if (k === 'ride' && GAL.mon) { const m = GAL.mon, p = h.act && h.act.pair; if (!GAL.fired && GAL.t > .7) { GAL.fired = 1; HLD_ride(h, m); } if (p && p.kind === 'ride') { const q = p.t < 5.2 ? HLD_botRides(p, dt) : null; if (q) { const a = Math.atan2(cy - m.y, cx - 30 - m.x); I.worldMove = p.fist || ED.foes.some(o => o !== m && o.alive && Math.hypot(o.x - cx, o.y - cy) < 70) ? q.move : [Math.cos(a), Math.sin(a)]; if (q.attack) I._p.s0 = true; } else if (p.t >= 5.2 && !p.off) HLD_leaps(p); m.x = clamp(m.x, cx - 44, cx + 46); m.y = clamp(m.y, cy - 20, cy + 34); } }
      if (!h.act && GAL.t > (k === 'hug' ? 1.4 : .8)) { if (GAL.doneT === null) GAL.doneT = GAL.t; if (GAL.t - GAL.doneT > (GAL.fired ? 1.2 : 0)) galReset(); }
    }
    if (GAL.reel === 3) {   // poses: the rig alone
      const p = GAL_POSES[GAL.cur] || GAL_POSES[0], ps = typeof p[1] === 'function' ? p[1](GAL.t) : p[1], st = Object.assign({ x: h.x, y: h.y, z: 0, vx: 0, vy: 0, facing: Math.PI / 2 + Math.sin(GAL.t * .5) * .8 }, ps);
      if (ps.down && typeof p[1] !== 'function') st.down = GAL.t % 4 < 2.2 ? 1 : 0;   // (a row of its own time keeps its own)
      if (ps.pose === 'die' && GAL.t > 3.5) galReset();
      MOV_sheathe(h, GAL, st.swing !== undefined || !!st.hang); heroPosed(h.rig, dt, st, characterOf(h).ownLayers); h.rigState = st; h.z = st.z || 0; h.facing = st.facing; if (MOV_capeFree(GAL, st, dt, h.rig)) settleCape(h.rig, dt, .3);   // (not under a move's pose: 24-moves.js; the state it was told: a keg in his hands is drawn from it)
      { const M = MOV_heldRow(st); if (M && M.held && M.held !== MOV_paintKeg && !h.drawExtra) h.drawExtra = GAL_held; }   // (what a move's row has in his hands; the keg stands in the world: 24-moves.js MOV_heroDraw)
      for (const b of ED.L.torches) b.t += dt;
    } else if (GAL.reel >= 6) {   // the playground's places and the clips: the hero alone, turning a little, a clip played again as it ends
      const st = { x: h.x, y: h.y, z: 0, vx: 0, vy: 0, facing: Math.PI / 2 + Math.sin(GAL.t * .5) * (GAL.reel === 7 ? .35 : .8) }, K = h.rig.clips;
      if (GAL.reel === 7 && K && GAL_clipOf(GAL.cur)[0] !== 'LAB') { if (K.name || !K.playing) GAL.rest = K.name ? 0 : (GAL.rest || 0) + dt; if (GAL.rest > .7) { GAL.rest = 0; K.play(GAL_clipOf(GAL.cur)[1], { fade: .15 }); } }   // (played again a moment after it ends)
      h.rig.update(dt, st); h.rigState = st; h.z = 0; h.facing = st.facing; for (const b of ED.L.torches) b.t += dt;
    } else worldStep(dt, { canAct: false, gallery: true });
    // keep the show on the stage: the hero near his mark, monsters leashed to the circle (kiters and flyers wander off otherwise)
    h.x = clamp(h.x, cx - 80, cx + 60); h.y = clamp(h.y, cy - 40, cy + 40);
    if (GAL.reel === 1 || GAL.reel === 2) for (const m of ED.foes) if (m.alive) { const R = GAL.reel === 2 ? 76 : 58, dx = m.x - cx, dy = m.y - cy, d = Math.hypot(dx, dy); if (d > R) { m.x = cx + dx / d * R; m.y = cy + dy / d * R; } }
    if (GAL.reel === 1 && h.act === null && GAL.mon) { h.facing = E.approachAng(h.facing, angTo(h, GAL.mon), dt * 6); h.aim = h.facing; }
    // the camera frames what matters: the hero and the dummies, the monster (at its height: flyers too), or the hero alone
    const m = GAL.mon, tgt = GAL.reel === 0 ? [(GAL.markX + cx + GAL_K) / 2 + 4, cy, 10]
      : (GAL.reel === 1 || GAL.reel === 2) && m ? [(h.x + m.x) / 2, (h.y + m.y) / 2, 8 + Math.max(0, (m.z || 0)) * .5 + (GAL.reel === 2 ? 14 : 0)]
      : GAL.reel === 4 ? [ED.L.w * 8 - 4, ED.L.h * 8, 16] : GAL.reel === 5 ? [cx - 10, cy, 14] : [h.x, h.y, h.rigState && h.rigState.swim ? 6 : h.rigState && (h.rigState.hang || h.rigState.swing !== undefined) ? 28 : 19];   // (a swimmer lies low, one on a rope hangs high)
    const c = GAL.cam || (GAL.cam = tgt.slice()), k = Math.min(1, dt * 3); for (let i = 0; i < 3; i++) c[i] += (tgt[i] - c[i]) * k;
    game.focus(c[0], c[1], c[2]);
    game.cam.offset = TOUCH.el || GAL.rows > 1 ? [0, Math.round(Math.max(0, (TOUCH.el ? UI_finger() : 10) * (GAL.rows || 1) - 10) / 2)] : null;   // (the reels' finger-tall targets, or a second row of them, widen the top band: the stage keeps to the middle of what is left)
    if ((inp.pressed('labels') && !inp.pressed('menuLeft')) || inp.pressed('alt')) { GAL.slow = !GAL.slow; }   // (d-pad ← picks here: □ or Z slows)
    if (SLOW.raw !== (GAL.slow ? .3 : 1)) slowMoReset(GAL.slow ? .3 : 1);
  },
  draw(r) {
    const L0 = ED.L;
    L0.map.drawFloor(r); L0.map.queueWalls(r); drawTorches(L0, r);
    if (GAL.reel === 4) galSetDraw(r);
    if (GAL.reel === 3 && ED.hero.rigState && ED.hero.rigState.swim) galPool(r);
    if (GAL.reel === 5 && E.SHAPES[GAL.cur]) r.shape(GAL.cur, L0.w * 8 + 6, L0.h * 8, 0, { facing: Math.PI / 2 + GAL.t * .6 });   // (turning, so every side shows)
    for (const m of ED.corpses) drawFoe(m, r);
    for (const m of ED.foes) drawFoe(m, r);
    for (const a of ED.allies) if (a.draw) a.draw(r);
    drawHero(ED.hero, r); drawFx(r); drawThings(L0, r); if (GAL.reel === 3) galGrip(r);
    BUS.emit('draw', { r, L: L0 });   // what skills leave behind (blades, rifts, totems) and the powers' own light
    L.add(L0.w * 8, L0.h * 8, 3, 70, .5, { color: '#4fe0cc' });
    r.overlay(g => { const f = HUD_in(g, r); try {   // inside a phone's safe frame, the top band under its touch buttons
      const tg = UI_up(2), W = f.W, H = f.H, cx = W / 2, items = galItems(), T = HUD_under() + tg, rh = UI_bh(TOUCH.el ? Math.max(10, UI_finger()) : 10, UI_tf());   // (a reel's target: a finger tall with the touch buttons up; tg: the title's growth where the letters are taller, the reels under it)
      const tv = UI_tv(), nR = GAL.reels.length, sp1 = Math.min(60, (W - 16) / nR), fits = GAL.reels.every(id => E.font.width(CAPS(TX('gallery.reel.' + id)), UI_tf()) <= sp1 - 3);
      const per = fits ? nR : Math.ceil(nR / 2), rows = Math.ceil(nR / per), sp = Math.min(fits ? 60 : 80, (W - 16) / per);   // (the reels in one row where their names fit it, else in two: eight in a longer language on a phone)
      GAL.rows = rows;
      px.blend(g, .6, 'normal', () => px.rect(g, 0, -UI.frame.t, W, Math.max(31, 21 + rh) + (rows - 1) * rh + T + UI.frame.t, '#05040a'));   // a band behind the text, so it reads on any floor (under the reels' targets); the foot's below
      E.font.title(g, CAPS(TX('gallery.title')), cx, 4 + T - tg, { scale: 2, colors: ['#fff6c8', '#ffd36a', '#e07a2a'], depth: 2, align: 'center' });
      const ry0 = 22 + T + Math.floor((rh - (E.lang.big ? E.font.height(1, UI_tf()) : 10)) / 2);   // (each name in the middle of its target)
      GAL.reels.forEach((id, i) => { const row = Math.floor(i / per), col = i % per, inRow = Math.min(per, nR - row * per), ry = ry0 + row * rh, n = CAPS(TX('gallery.reel.' + id)), rx = cx + (col - (inRow - 1) / 2) * sp, over = hot(rx - sp / 2 + 1, 19 + T + row * rh, sp - 2, rh, { click: () => GAL_pickReel(i) }); const nf = UI_tfit(n, sp - 2, { align: 'center', outline: '#0c0818' }); E.font.text(g, n, rx, ry - (nf.font ? 0 : 1), i === GAL.reel ? GOLD : over ? '#e8e0f8' : '#8a80a8', nf); });   // (a click picks a reel, a finger's tap too: GAL_pickReel; the normal font on a TV)
      const dev = ctlDevice(), K = a => keyLabel(a, true, dev), KF = s => s.replace(/\{key:(\w+)\}/g, (t, a) => ISO(K(a)));   // the keys of the device in use (the touch bar names its own), and a line's {key:action} tags filled with them
      let title = '', sub = '', icon = false;   // (icon: the skill's, drawn over the foot's band)
      if (GAL.reel === 0) { const S = REG.skills[GAL.cur]; if (S) { const rn = GAL.rune; title = rn ? TX('gallery.skill.rune', { skill: S.name, rune: rn.name }) : S.name; sub = rn ? rn.desc : typeof S.desc === 'function' ? S.desc(3, null) : S.desc || ''; icon = true; } }
      else if (GAL.reel === 1) { const A0 = REG.archetypes[GAL.cur]; if (A0) { title = A0.name; sub = [GAL_list((A0.tags || []).map(t => TX('gallery.tag.' + t))), A0.themes ? TX('gallery.bestiary.lives_in', { themes: GAL_list(A0.themes.map(id => REG.themes[id] ? REG.themes[id].name : id)) }) : TX('gallery.bestiary.everywhere')].filter(Boolean).join('  •  '); } }   // (its traits and its places, by their lines)
      else if (GAL.reel === 2) { const B = REG.bosses[GAL.boss]; if (B) { const A0 = REG.archetypes[B.arch]; title = B.composed && B.title ? TX('gallery.boss.titled', { name: B.name, title: B.title }) : B.name; sub = [B.composed ? TX('gallery.boss.composed_' + EL(B.el).id, { body: A0 ? A0.name : TX('gallery.boss.a_body') }) : B.title || '', B.depth ? TX('gallery.boss.depth', { depth: NUM(B.depth) }) : '', TX('gallery.boss.patterns', { patterns: GAL_list(((GAL.mon && GAL.mon.patterns) || (B.phases || []).flatMap(p => p.patterns || []).filter((v, i, a) => a.indexOf(v) === i)).map(id => REG.patterns[id] ? REG.patterns[id].name : id)) })].filter(Boolean).join('  •  '); } }   // (its attacks, by their names)
      else if (GAL.reel === 4) { const p = GAL_MOVES[GAL.cur] || GAL_MOVES[0]; title = p[0]; sub = KF(p[1]); }
      else if (GAL.reel === 5) { const S = E.SHAPES[GAL.cur]; title = String(GAL.cur); sub = TX('dev.gallery.object', { about: S && S.about || '', code: "r.shape('" + GAL.cur + "', x, y, z)", doc: 'docs/ASSETS.md', lab: '/asset-lab' }); }   // (a catalogue of the engine's asset store, for builders: its id, its own description and the code are developer text, dev.*)
      else if (GAL.reel === 6) { title = TX('playground.place.' + GAL.cur); sub = KF(TX('playground.place.' + GAL.cur + '.desc')); }   // (a place of the playground, and how to go in)
      else if (GAL.reel === 7 && GAL.cur === 'LAB:mocap-lab') { title = TX('gallery.clips.lab'); sub = KF(TX(TOWN.pageHref('mocap-lab') ? 'gallery.clips.lab.open' : 'gallery.clips.lab.where')); }   // (the whole library: the Mocap Lab, a page of the list)
      else if (GAL.reel === 7) { const [set, name] = GAL_clipOf(GAL.cur), S = window.MOCAP && window.MOCAP[set], c = S && S.clips && S.clips[name]; title = name; sub = TX('dev.gallery.clip', { set: S && S.title || set, about: c && c.desc || '', code: "rig.clips.play('" + name + "')", doc: 'docs/CLIPS.md' }) + (GAL.own ? '  •  ' + TX('gallery.clips.stand_in', { hero: CHARACTERS.wanderer.name }) : ''); }   // (developer text, as the Objects reel's: the clip's own name and description, its set, the code)
      else { const p = GAL_POSES[GAL.cur] || GAL_POSES[0]; title = p[0]; sub = p[2]; }
      // the foot, laid up from the bottom: the keys line (tiny; on a TV the normal font, on two lines where one won't hold
      // it, the description then keeping one in English), the description, the entry's title. Rows beyond those, a longer
      // language's (each line whole: the keys break between their groups), and rows grown where the letters are taller
      // (UI_lh) lift what is over them, and the band with them
      const on = GAL.slow ? ' ' + CAPS(TX('gallery.keys.on')) : '', keys = dev === 'touch' ? [CAPS(TX('gallery.keys.swipe')), CAPS(TX('gallery.keys.slow_button')) + on]
        : ['gallery.keys.pick', 'gallery.keys.reel', GAL.reel === 6 ? 'gallery.keys.play' : GAL.cur === 'LAB:mocap-lab' ? 'gallery.keys.open' : 'gallery.keys.replay', dev === 'gamepad' ? 'gallery.keys.slow_pad' : 'gallery.keys.slow', dev === 'gamepad' ? null : 'gallery.keys.view', 'gallery.keys.back'].filter(Boolean).map(id => KF(TX(id)) + (/\.slow/.test(id) ? on : ''));
      const parts = [ISO(NUM(GAL.i + 1) + ' / ' + NUM(items.length))].concat(keys), ff = UI_tf({ align: 'center', outline: false }), fl = ff.font ? UI_hintRows(parts, W - 12, ff, '   ') : E.font.wrap(parts.join('   '), W - 12);
      const kl = UI_lh(9, ff), ky = H - (ff.font ? 6 : 10) - UI_up(ff), kTop = ky - (fl.length - 1) * kl, kEn = H - (ff.font ? 6 : 10) - (Math.min(fl.length, ff.font ? 1 : 2) - 1) * 9;   // (kEn: where English has the first keys row)
      const dl = E.font.wrap(sub, W - 60), dmax = fl.length > 1 ? 1 : 2, dh = UI_lh(9), lift = (kEn - kTop) + Math.max(0, dl.length - dmax) * dh + Math.min(dl.length, dmax) * (dh - 9);
      const dy = H - (ff.font ? 25 : 28) - lift, ty0 = Math.min(H - (tv ? 41 : 38) + 3, dy - E.font.height(1) + (E.lang.big ? -1 : 2)), fb = H - ty0 + 3;   // (the title over the description: in English its descenders' rows over the description's top)
      px.blend(g, .6, 'normal', () => px.rect(g, 0, H - fb, W, fb + UI.frame.b, '#05040a'));
      if (icon) drawSkillIcon(g, GAL.cur, 8, fl.some((l, i) => E.font.width(l, ff) > W - 52 && kTop + i * kl < H - 16) ? Math.min(H - 32, kTop - 18) : H - 32, 1);   // (over a keys row long enough to reach it)
      E.font.text(g, CAPS(title), cx, ty0, '#ffffff', { align: 'center', scale: 1, shadow: '#05040a', outline: '#0c0818' });   // (two clear rows over the description, which stands 3 px higher on a TV)
      dl.forEach((l, i) => E.font.text(g, l, cx, dy + i * dh, '#d8d0e8', { align: 'center', shadow: '#05040a', outline: false }));
      fl.forEach((l, i) => E.font.text(g, l, cx, kTop + i * kl, '#a89ec8', ff));   // (the normal font's descenders need two rows more: on a TV the keys and the description stand 2 and 3 px higher)
    } finally { HUD_out(g); } });
    drawPanels(r);
  }
};
