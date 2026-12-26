/* =============================================================================
 * TREASURE: what a depth keeps for whoever looks (docs/HANDOFF-HANDS.md, B2; DESIGN.md, Hands: treasure)
 * The scenes (53-scenes.js) have drawn trunks, barrels, urns, altars and camps from the first. Here each of them answers.
 *   chests     one to three a depth hold something. They stand ajar and lit from within, so they are seen from afar: the scenes' own trunks first, else one of ours beside the way. Any blow, a roll into
 *              it, a keg, a body thrown at it splits it at once; a tap of the use key kicks it open in .3 s (never offered in a fight: 17-hands.js), beside a pack that rests, whom that would wake, a hold lifts its lid
 *              unheard in a second (TRS_lifts; 33a-at-rest.js), and a hand gets more out of it than a blow, which breaks
 *              the flask in it and scatters the coins (TRS_pay). Four kinds, told apart before a hand is laid on them (TRS_KINDS): plain; barred with iron (hands do nothing: three blows, and with the
 *              last iron the lid springs open; or one keg or body); cursed (a violet seam: it holds more, and the room answers with a champion's pack out of the floor); and one that bites (its lid
 *              breathes: 54a-mimic.js)
 *   what breaks   every other trunk, and each barrel, pot, urn, crate, bottle, box, table and stool a depth has (TRS_BREAKS), bursts from blows, rolls, blasts and whatever is thrown or knocked
 *              through it, in its own pieces and with its own sound. Nothing of them is solid and no bolt stops at one (soft): they are in nobody's way. Now and then one holds a coin, a mote
 *              of ember, seldom a flask. They stand in races, clips and moments too, empty there
 *   the camp's fire   (TRS_fire) use drops him down by it, hands out: life and flasks back in a second, once; a dead one catches from his spark first. Let be, he sits, and so do his friends
 *   a great find   (TRS_raise) the first legendary or unique a hero takes in a depth goes up over his head in its own light, its name under him: .9 s, and he may walk on under it
 *   altars     54b-altars.js
 * THE MAP shows a chest once its cell is seen, until it is open; the line at a depth's end says how many of them he found, and that a vault was left shut (TRS_tally). How many, how good and how often are knobs (01-tune.js,
 * Treasure). WHERE THEY STAND: def('placers', 'chests' | 'breaks' | ...), after the scenes: a prop is hidden and a thing put in its place, or (what breaks) the prop stays as it is, and the thing
 * is only where it can be struck. What is solid stands clear of every lip, out of the lanes people run along and out of narrow passages (TRS_way, TRS_room); and where it is seen (TRS_shows): from the straight
 * way (one at the least of a depth's), its front to the eye (TRS_eye), not behind a pillar and not under the depth's title. A CHEST'S STATE is on it (t.st: 0 shut, 1 its lid open, 2 split, 3 its jaws are shut
 * on somebody, 4 it has got up), so a trip through the town portal finds it as it was.
 * A SHARED WORLD: the host decides, each copy shows: whatever here only looks or sounds (TRS_opened, TRS_burst, TRS_pieces) is called by the change of state on every copy and is filed as each copy's
 * own; loot, foes and numbers are behind a check of ED.net. RANDOM NUMBERS: where things stand comes from the placers' own streams; pieces, glints and sounds have dice of their own (TRS_quiet), so
 * that a pot broken in a race or a clip moves no other number there.
 * TO ADD: a kind of chest is a row of TRS_KINDS with a shape and a knob of its own; a thing that breaks a row of TRS_BREAKS by the prop's name. window.__edTreasure puts any of it before a test or a film.
 * Its words are lines (54-treasure.lines.json: treasure.*). Private names start with TRS_. tools/hands/treasure.mjs, treasure-net.mjs (a shared world), breaks.mjs, fires.mjs; films: tools/films/chest.mjs, altar.mjs.
 * ============================================================================= */
const TRS_DICE = E.rng(0x7ea5);
/** fn() with random numbers of its own: what only looks and sounds takes none of the world's */
function TRS_quiet(fn) { const was = Math.random; Math.random = TRS_DICE; try { return fn(); } finally { Math.random = was; } }
const TRS_r = (a, b) => a + Math.random() * (b - a);
/** a level's treasure: { chests, breaks, fires, altar, all (how many chests it has), open (how many of them are), greed: an altar's bargain (54b-altars.js) } */
const TRS_of = L0 => L0.TRS || (L0.TRS = { chests: [], breaks: [], fires: [], altar: null, all: 0, open: 0, greed: false });

/* ---------- the chests' shapes ----------
 * Entries of the engine's kind (docs/ASSETS.md): a box with a lid on a hinge at its back (lid: degrees open), written facing south. full: gold in it, and the light that comes off it (its last slab
 * glows, so it is what is seen through the gap). bars: how many of its irons still hold. The same box and lid are the monster's jaws (54a-mimic.js) */
const TRS_ARCH = [[-5, 0], [-5.1, 2], [-4.2, 3.8], [-2.2, 5], [0, 5.4], [2.2, 5], [4.2, 3.8], [5.1, 2], [5, 0]];
const TRS_arch = (k, down = 0) => TRS_ARCH.map(([a, b]) => [a * k, Math.max(0, b * k - down)]), TRS_shell = (k, in1, down = .3) => TRS_arch(k).concat(TRS_arch(in1, down).reverse());
/** parts on the lid, their z from the box's rim: the whole turned back about its hinge */
const TRS_hinge = (lid, parts) => ['group', [0, -5, 7.7], [lid, 0, 0], [['group', [0, 5, 0], 0, parts]]];
const TRS_box = [['box', 'd', [0, 0, 0], [15, 9, .8]], ['box', 'w', [0, 4.6, 0], [16, 1, 7.6]], ['box', 'w', [0, -4.6, 0], [16, 1, 7.6]], ['mirror', 'x', ['box', 'w', [7.6, 0, 0], [1, 8.6, 7.6]]],
  ['mirror', 'x', ['box', 'b', [5.2, 0, 0], [1.7, 10.7, 7.9]]], ['mirror', 'x', ['box', 'b', [7.9, 0, 0], [.7, 10.8, 1.4]]], ['box', 'b', [0, 5.1, 6.6], [16.4, .7, 1]]];
const TRS_lid = [['prism', 'l', [0, 0, 0], TRS_shell(1, .8), 15.6, { axis: 'x' }], ['mirror', 'x', ['prism', 'l', [7.6, 0, 0], TRS_arch(1), .9, { axis: 'x' }]], ['mirror', 'x', ['prism', 'b', [5.2, 0, 0], TRS_shell(1.07, .86), 1.7, { axis: 'x' }]]];
const TRS_gold = full => (full ? [['lathe', 'g', [0, 0, 3.6], [[0, 0], [6.4, 0], [4.6, 2.4], [2, 3.4], [0, 3.8]], { sq: .56 }], ['box', 's', [0, .2, 6.7], [13.6, 7.6, .4]]] : []);
E.addAssets({ set: 'trs', format: 1, shapes: {
  chest: { params: { lid: 0, full: 1 }, mats: { w: '#8a5230 planks bw=2.6', l: '#96603a planks bw=2.6', b: '#8e96a6 metal', d: '#2a1810', g: '#e8b23a speck amount=.4', k: '#d8a038 metal', s: '#ffe9a0 none glow=1' },
    make: ({ lid, full }) => [...TRS_box, ...TRS_gold(full), TRS_hinge(lid, [...TRS_lid, ['box', 'k', [0, 5.3, -2.2], [3, 1, 3.4]]])] },
  barred: { params: { lid: 0, full: 1, bars: 3 }, mats: { w: '#6e4a32 planks bw=2.6', l: '#785238 planks bw=2.6', b: '#4a4e5c metal', d: '#2a1810', g: '#e8b23a speck amount=.4', k: '#34384a metal', i: '#6c7284 metal rivet=3', s: '#ffe9a0 none glow=1' },
    make: ({ lid, full, bars }) => [...TRS_box, ...TRS_gold(full), ...(full ? [['box', 's', [0, 5, 7.5], [14.6, .7, 1.7]]] : []), TRS_hinge(lid, [...TRS_lid, ['box', 'k', [0, 5.4, -4.4], [4.4, 1.6, 4]], ['box', 'd', [0, 6.2, -3.4], [1, .5, 1.6]]]),   // (its light, along the seam, behind the irons)
      ...(bars > 0 ? [['prism', 'i', [0, 0, 0], [[-6, 0], [-6.3, 10], [-5, 12.7], [-2.4, 14], [2.4, 14], [5, 12.7], [6.3, 10], [6, 0], [5.4, 0], [5.6, 9.6], [4.4, 12], [2, 13], [-2, 13], [-4.4, 12], [-5.6, 9.6], [-5.4, 0]], 2.6, { axis: 'x' }]] : []),
      ...(bars > 1 ? [['box', 'i', [0, 6, 4.6], [18, 1, 2]], ['box', 'i', [0, -6, 4.6], [18, 1, 2]], ['mirror', 'x', ['box', 'i', [8.8, 0, 4.6], [1, 12.6, 2]]]] : []), ...(bars > 2 ? [['mirror', 'x', ['box', 'i', [4.4, 6.4, 1.2], [1.2, .8, 8]]]] : [])] },
  cursed: { params: { lid: 0, full: 1 }, mats: { w: '#3a3048 planks bw=2.6', l: '#443856 planks bw=2.6', b: '#7a6a9a metal', d: '#160e20', g: '#b070ff speck amount=.4', k: '#d8ceb4 noise', e: '#e060ff none glow=1', s: '#d070ff none glow=1' },
    make: ({ lid, full }) => [...TRS_box, ...TRS_gold(full), ['mirror', 'x', ['box', 'e', [2.4, 5.15, 2.4], [.7, .3, 2.6]]],
      TRS_hinge(lid, [...TRS_lid, ['ball', 'k', [0, 5.6, -.6], 2.1, { sz: 1.05 }], ['box', 'k', [0, 6, -3], [2.4, 1.6, 1.4]], ['mirror', 'x', ['box', 'e', [.9, 7.4, -.9], [.9, .5, 1]]]])] }
} });

/* ---------- the four kinds ----------
 * shape, ajar: how far its lid stands open while it waits; light, glow: of what is in it; wood, iron: its pieces; items: [so many, the chance of one more], first: the least rarity of the first, boost:
 * luck, heap: times a boss's gold, piles, flask: the chance of one; bars: how many blows its irons take; from: the first depth it is met at, share: how often (01-tune.js) */
const TRS_PLAIN = { shape: 'trs:chest', ajar: 16, light: '#ffc860', glow: '#ffe9a0', wood: ['#5e3620', '#8a5230', '#b07a4a'], iron: ['#5c6474', '#8e96a6', '#c8d0e0'] };
const TRS_KINDS = {
  plain: Object.assign({ items: [1, .35], first: 1, boost: .25, heap: .5, piles: 3, flask: .3 }, TRS_PLAIN),
  barred: { shape: 'trs:barred', ajar: 7, light: '#ffb850', glow: '#ffe9a0', wood: ['#4a3020', '#6e4a32', '#94704e'], iron: ['#3c404e', '#5c6070', '#8a90a2'], items: [2, .35], first: 2, boost: .4, heap: .8, piles: 4, flask: .4, bars: 3, from: 1, share: () => TUNE.chestBarred },
  cursed: { shape: 'trs:cursed', ajar: 12, light: '#b050ff', glow: '#e070ff', wood: ['#241c32', '#3a3048', '#5e5078'], iron: ['#54487a', '#7a6a9a', '#b0a0d8'], items: [3, .4], first: 2, boost: .6, heap: 1.2, piles: 5, flask: .5, from: 2, share: () => TUNE.chestCursed },
  bites: Object.assign({ items: [2, .4], first: 2, boost: .4, heap: .9, piles: 4, flask: .4, from: 3, share: () => TUNE.chestBites }, TRS_PLAIN),
  vault: Object.assign({ items: [3, .5], first: 2, boost: .7, heap: 2, piles: 7, flask: 1 }, TRS_PLAIN)   // (never dealt, for it has no share: what a sealed room keeps, 48c-room-book.js)
};
/** what chest t is to look at and to open: its kind, or cursed, every one of them, by an altar's bargain */
const TRS_kind = t => TRS_KINDS[ED.L && ED.L.TRS && ED.L.TRS.greed ? 'cursed' : t.what];

/* ---------- a chest ---------- */
/** a chest at (x, y), its front toward facing: a thing of the level (45-mechanics-core.js) */
function TRS_chest(x, y, what, facing, size = 1) {
  const K = TRS_KINDS[what], t = { kind: 'TRS_chest' /* not words */, x, y, r: 6.5 * size, top: 12, solid: true, hittable: true, keep: true, mapColor: '#ffd36a', what, facing, size, st: 0, bars: K.bars || 0, struckT: -9, wake: 0, t: 0, lid: K.ajar, lidV: 0, wob: 0, by: null, ang: 0, ph: (x * .37 + y * .61) % TAU,
    onHit(hit) { TRS_struck(this, hit); }, update(dt) { TRS_chestStep(this, dt); }, draw(r) { TRS_drawChest(this, r); } };
  return t;
}
/** a blow on chest t: it splits; with irons on it each blow takes one off, and with the last its lid springs open by itself, while a keg, a blast, a body goes through them all; and one that bites is awake
 *  (54a-mimic.js), dazed by it */
function TRS_struck(t, hit) {
  if (t.st === 1 && hit && t.t > .6) { TRS_smash(t, hit.ang !== undefined ? hit.ang : hit.src ? angTo(hit.src, t) : 0); return; } if (t.st || !hit) return; const K = TRS_kind(t), h = heroOf(hit.src) || null, tags = hit.tags || [], hard = tags.includes('blast') || tags.includes('body'), ang = hit.ang !== undefined ? hit.ang : hit.src ? angTo(hit.src, t) : 0;
  MOV.applied = true; if (K === TRS_KINDS.bites) { TRS_wake(t, h, 'struck' /* not words */, ang); return; }
  if (K.bars && t.bars > 0 && !hard) {
    if (game.time - t.struckT < .12) return; t.struckT = game.time; t.bars--; TRS_ironed(t, ang); if (!t.bars) TRS_open(t, h, 'sprung' /* not words */, ang); return;
  }
  TRS_open(t, h, tags.includes('blast') ? 'blast' : 'split' /* not words */, ang);
}
/** one of its irons is struck off, on every copy: a clang, sparks, the bar itself spinning away */
function TRS_ironed(t, ang) {
  t.wob = 1; t.ang = ang; const c = TRS_KINDS.barred.iron, x = t.x + Math.cos(ang) * 4, y = t.y + Math.sin(ang) * 4;
  TRS_quiet(() => { P.sparks(t.x - Math.cos(ang) * 5, t.y - Math.sin(ang) * 5, 9, 10, ang + Math.PI, { color: '#ffd36a' }); TRS_pieces(x, y, 8, [{ k: 'bar', l: 11, w: 1.8, c }], ang, 110); });
  sfxAt('hnd_blade_shield', t, { pitch: 1.15 }); sfxAt('hnd_chain', t, { vol: .5 }); shake(1.5); game.freeze(.03);
}
/** chest t is opened by h (or by nobody): how: 'hand' kicked open, 'lifted' by both hands, and nobody hears it, 'sprung' its last iron struck off, 'split' or 'blast' in pieces. What it looks like is every copy's; what leaps out is the host's to say */
function TRS_open(t, h, how, ang = 0) {
  if (t.st) return; const K = TRS_kind(t), S = TRS_of(ED.L); t.st = how === 'hand' || how === 'lifted' || how === 'sprung' ? 1 : 2; t.lifted = how === 'lifted'; t.by = h; t.ang = ang; t.t = 0; t.hittable = t.st === 1; t.mapColor = null; t.bars = 0; t.blown = how === 'blast'; if (t.st === 2) t.solid = false; S.open++;
  TRS_opened(t, K, how, ang); handsEvent('opened', { what: 'chest', how: how === 'sprung' ? 'split' : how === 'lifted' ? 'hand' : how, by: h || null, thing: t }); if (ED.net === 'client') return; if (!t.lifted) RST_noise(t.x, t.y, RST.lid, 210);   // (who rests near by is up at a kick: 33a-at-rest.js)
 
  MOV.applied = true; TRS_pay(t, K, h, { whole: t.st === 1, ang }); if (K === TRS_KINDS.cursed) t.wake = .16;
}
/** an empty one that stands open goes the way of all crates, on every copy */
function TRS_smash(t, ang) { t.st = 2; t.solid = t.hittable = false; const K = TRS_kind(t); TRS_quiet(() => { TRS_pieces(t.x, t.y, 6, TRS_BITS.chest(K), ang, 95); P.dust(t.x, t.y, 2, 6, { speed: 40 }); }); sfxAt('hnd_burst_wood', t); shake(1.5); handsEvent('broke', { what: 'crate', of: 'wood', thing: t }); }
/** what it holds, thrown up out of it: each hero of a party has his own share (his luck, his alone to take), as a slain foe's. whole: its lid was opened, or it is what one that bites had eaten: then the flask in it,
 *  where it has one, is whole and there is a pile of gold more (TUNE.chestHand); split, the glass is broken and the coins fly wide. So a hand is worth the look at the lid that it takes, and a blow the time it saves */
function TRS_pay(t, K, h, { whole = true, ang = null, ...o } = {}) {
  const C = { x: t.x, y: t.y, depth: ED.depth || 1 }, k = TUNE.chestLoot * (ED.L.TRS.greed ? 2 : 1); let broken = false;
  for (const q of ED.heroes.length > 1 ? lootHeroes() : [h || nearestHero(t.x, t.y)]) {
    const flask = rnd.chance(K.flask); if (flask && !whole) broken = true;
    BOS_spray(C, q, Object.assign({ items: Math.max(1, Math.round((K.items[0] + (rnd.chance(K.items[1]) ? 1 : 0)) * k)), first: K.first, roll: true, boost: K.boost, heap: K.heap * k, piles: K.piles + (whole ? TUNE.chestHand : 0), flask: flask && whole ? 1 : 0, wait: .05, wide: whole ? 2 : 3.6, far: whole ? 1 : 1.6, up: 130 }, o));
  }
  if (broken) TRS_spilt(t.x, t.y, ang);
}
/** the flask that was in it went with it: glass, and red over the floor (one of NET_MAKERS) */
function TRS_spilt(x, y, ang) {
  const a = ang === null ? 1.2 : ang, sx = x + Math.cos(a) * 9, sy = y + Math.sin(a) * 9; TRS_quiet(() => { TRS_pieces(x, y, 9, TRS_BITS.glass(7, TRS_RED), ang, 100, 2.2); P.bits(x, y, 9, 12, ['#ff6a7a', '#e03a4a', '#8a1a2a']); TRS_stain(sx, sy, 9, '#c02a3c', 11, '#ff8a98'); P.smoke(sx, sy, 3, 4, { size: 3, color: '#e0505f', dark: '#8a1a2a', light: '#ffa0aa' }); P.glints(sx, sy, 6, 4, '#ff9aa6', 9); }); sfxAt('hnd_burst_glass', { x, y });
}
/** a chest flies open or apart, seen and heard on every copy */
function TRS_opened(t, K, how, ang) {
  const x = t.x, y = t.y, cursed = K === TRS_KINDS.cursed, hand = t.st === 1, soft = how === 'lifted' ? .4 : 1; t.lidV = !hand ? 0 : soft < 1 ? 60 : 1500; t.wob = hand && soft === 1 ? 1 : 0; TRS_cardOff(x, y);
  TRS_quiet(() => {
    if (!hand) { TRS_pieces(x, y, 6, TRS_BITS.chest(K), ang, how === 'blast' ? 150 : 95); P.dust(x, y, 2, 8, { speed: 45 }); TRS_stain(x, y, 8, '#1a1016', 9); }
    P.glints(x, y, 10, 12, K.glow, 16); P.ring(x, y, 3, 30, K.glow, .4); if (cursed) { P.ring(x, y, 6, 90, '#b050ff', .6); P.smoke(x, y, 8, 6, { size: 4, color: '#4a2a6a', dark: '#1a1028', light: '#8a5ac0' }); game.flash('#8a30e0', .1, .3); }
  });
  sfxAt(hand ? 'hnd_lid_open' : 'hnd_burst_wood', t, { vol: soft }); sfxAt('hnd_coins', t, { vol: .8 * soft }); if (hand && soft === 1) sfxAt('hnd_body_wood', t, { vol: .6 }); sfx('secret', { vol: .28, vary: 0 });
  if (cursed) { sfxAt('hnd_growl', t, { pitch: .55 }); sfxAt('bos_rumble', t, { vol: .5 }); } if (soft < 1) return; shake(hand ? 2 : 3); game.freeze(hand ? .025 : .04);
}
/** the depth's title goes as soon as it would lie over what happens at (x, y): what leaps out of a chest, a find held up, the candles that catch. It does so for a boss that wakes (36-bosses.js) */
function TRS_cardOff(x, y) {
  const B = UI.card && UI.cardT > .35 ? UI.cardBox : null; if (!B) return; const [a, b] = game.view.p(x, y, 0), px0 = a - game.cam.x; if (SPL.on || (px0 > B.x0 - 24 && px0 < B.x1 + 24 && b - game.cam.y - 56 * (game.view.zoom || 1) < B.y1)) UI.cardT = .35;   // (56: how high on the picture the light out of a chest stands, in every view)
}
/** the floor cracks round whoever opened a cursed one, and half a second later they come up through it: a champion and his own (the host's) */
function TRS_answer(t, dt) {
  if (t.wake > 0) {
    if ((t.wake -= dt) > 0) return; const h = t.by && t.by.alive && !t.by.dead ? t.by : nearestHero(t.x, t.y), at = h && Math.hypot(h.x - t.x, h.y - t.y) < 90 ? h : t, M = ED.L.map, n = Math.round(6 * Math.min(2, DIFF.density)); t.spots = [];
    for (let k = 0; k < 60 && t.spots.length < n; k++) { const a = k * 2.4 + rnd() * .5, d = (k < 30 ? 38 : 20) + rnd() * 28, x = at.x + Math.cos(a) * d, y = at.y + Math.sin(a) * d; if (M.walkable(Math.floor(x / T16), Math.floor(y / T16)) && (k > 44 || M.los(at.x, at.y, x, y)) && M.floorAt(x, y) !== 'pit' && t.spots.every(p => Math.hypot(p[0] - x, p[1] - y) > 15)) t.spots.push([x, y]); }
    for (const [x, y] of t.spots) TRS_cracks(x, y, .55); t.come = .55; return;
  }
  if (!(t.come > 0) || (t.come -= dt) > 0) return; const depth = ED.depth || 1, pool = (ED.L.rec && ED.L.rec.pool) || ['husk'], id = ++spawnPack.n, main = pickArch(pool, rnd, depth), aff = rnd.shuffle(Object.values(REG.affixes).filter(a => (a.minDepth || 1) <= depth && (!a.ok || a.ok(REG.archetypes[main])))).slice(0, 1).map(a => a.id);
  t.spots.forEach(([x, y], i) => {
    const champ = i % 2 === 0, m = spawnMonster(main, x, y, { elite: champ && aff.length ? 1 : 0, affixes: champ && aff.length ? aff : null, instant: true }); if (!m) return; m.pack = id; if (!i) m.packLead = true; m.homeX = x; m.homeY = y; m.ai.aware = true; m.cool = .7 + rnd() * .8; m.facing = angTo(m, nearestHero(x, y) || t);
    if (!m.canFly) { m.z = .5; m.vz = 150 + rnd() * 25; m.air = true; } TRS_upFrom(x, y); handsEvent('risen', { m, how: 'earth' });
  });
  t.spots = null; shake(5);
}
/** the floor splits at (x, y) and glows for dur seconds, wider and wider: something is coming up (one of NET_MAKERS) */
function TRS_cracks(x, y, dur) {
  const n = 6, arms = Array.from({ length: n }, (_, i) => { const a = i / n * TAU + E.hash2(x, i) * .8, L1 = [[x, y]]; let px0 = x, py0 = y, b = a; for (let k = 1; k <= 3; k++) { b = a + (E.hash2(i * 7 + k, y) - .5) * 1.2; px0 += Math.cos(b) * 3.6; py0 += Math.sin(b) * 3.6; L1.push([px0, py0]); } return L1; });
  sfxAt('hnd_stone_grind', { x, y }, { vol: .4, pitch: 1.3 });
  FX.visual(dur + .5, (r, u) => {
    if (!r.visible(x, y, 0)) return; const t = u * (dur + .5), g1 = clamp(t / dur, 0, 1), a = t > dur ? 1 - (t - dur) / .5 : 1;
    r.decal(() => { r.groundDisc(x, y, 11 * g1, '#5a1a8a', .35 * a); for (const L1 of arms) for (let k = 1; k < L1.length; k++) { if (g1 * 3 < k - 1) break; const e = clamp(g1 * 3 - (k - 1), 0, 1), p = r.w(...L1[k - 1]), q = r.w(lerp(L1[k - 1][0], L1[k][0], e), lerp(L1[k - 1][1], L1[k][1], e)); px.blend(r.tgt, a, 'normal', () => { px.line(r.tgt, p[0], p[1], q[0], q[1], '#1a0826', 3); px.line(r.tgt, p[0], p[1], q[0], q[1], '#e080ff'); }); } }, { emissive: .9 });
    if (g1 > .02) L.add(x, y, 4, 34 * g1, .9 * a, { color: '#b050ff' });
  }, (f, dt) => TRS_quiet(() => { if (f.t < dur && Math.random() < dt * 26) P.bits(x, y, 1, 1, ['#6a5a7a', '#3a3048', '#b070ff']); }));
}
/** and up through it one comes: earth, dust, a breath of violet (one of NET_MAKERS) */
function TRS_upFrom(x, y) {
  TRS_quiet(() => { P.dust(x, y, 0, 9, { speed: 60, color: '#6a5a6a' }); P.bits(x, y, 2, 9, ['#4a3a4a', '#6a5a6a', '#2a2030', '#b070ff']); P.ring(x, y, 3, 20, '#c080ff', .35); }); sfxAt('hnd_earth', { x, y });
}
/** a step of a chest: its lid on its spring, one that bites breathing, a glint now and then, and what a curse still owes */
function TRS_chestStep(t, dt) {
  const K = TRS_kind(t); t.t += dt; t.wob = Math.max(0, t.wob - dt * 4); if (t.st > 1) { if (t.wake > 0 || t.come > 0) TRS_answer(t, ED.net === 'client' ? 0 : dt); if (t.st === 3) TRS_jaws(t, dt); return; }
  let to = K.ajar; const up = t.st ? 0 : t.use ? t.use.k : 0; if (t.st === 1) to = 106; else if (up > 0) to = TRS_lidAt(t, up); else if (K === TRS_KINDS.bites) to += TRS_breath(t);
  t.lidV += ((to - t.lid) * (t.st ? 190 : up > 0 ? 900 : 60) - t.lidV * (t.st ? 13 : up > 0 ? 60 : 12)) * dt; t.lid += t.lidV * dt; if (t.lid > 124) { t.lid = 124; t.lidV *= -.35; } if (t.lid < 0) { t.lid = 0; t.lidV = 0; }
  if (t.wake > 0 || t.come > 0) TRS_answer(t, ED.net === 'client' ? 0 : dt);
  if (!t.st && !K.bars) TRS_quiet(() => { if (Math.random() < dt * 1.7) P.glints(t.x + Math.cos(t.facing) * 5, t.y + Math.sin(t.facing) * 5, 7 + Math.random() * 7, 1, K.glow, 7); if (K === TRS_KINDS.cursed && Math.random() < dt * 4) P.add({ kind: 'ember', x: t.x + TRS_r(-6, 6), y: t.y + TRS_r(-4, 4), z: 9, vz: 14, vx: TRS_r(-4, 4), drag: .6, max: 1.1, color: '#c070ff' }); });
}
/** a point of a shape on the picture, (dx, dy, z) from its foot at (x, y): from the lower eye that shapes and bodies are drawn from in a steep view */
const TRS_pt = (r, x, y, dx, dy, z) => { const [a, b] = r.w(x, y, 0), v = r.view.pitchDeg >= 70 ? E.charView(r.view) : r.view, q = v.p(dx, dy, z); return [a + q[0], b + q[1]]; };
/** drawn: the box, its lid as far as it is open, the light that comes out through the gap (over the lighting, so it is seen across a dark room) and lies on the floor before it */
function TRS_drawChest(t, r) {
  if (t.st === 2 || t.st === 4 || !r.visible(t.x, t.y, 0, 90, 60, 70)) return; const K = TRS_kind(t), c = Math.cos(t.facing), s = Math.sin(t.facing), w = t.wob > 0 ? Math.sin(t.wob * 22) * t.wob * 1.1 : 0, x = t.x + Math.cos(t.ang) * w, y = t.y + Math.sin(t.ang) * w;
  if (t.st === 3) { TRS_drawMaw(t, r); return; }
  const full = t.st ? 0 : 1, lid = Math.round(t.lid / 7) * 7; r.shape(K.shape, x, y, 0, { facing: t.facing, scale: t.size, params: K.bars ? { lid, full, bars: t.bars } : { lid, full } });
  const pulse = .82 + .18 * Math.sin(game.time * 2.3 + t.ph), gone = t.st ? Math.max(0, 1 - t.t * 1.1) : 1, gap = clamp(t.lid / 16, K.bars ? 1 : 0, t.st ? 2.4 : 1.5), a = pulse * gone * gap; if (a <= .02) return;   // (under its irons it is lit as any: they say that hands will not do, the light that it is worth the blows)
  const z = t.size, fx = x + c * 9 * z, fy = y + s * 9 * z; L.add(fx, fy, 10, 38 + 24 * Math.min(1.6, a), .3 + .34 * Math.min(1.6, a), { color: K.light });
  r.decal(() => { r.groundDisc(fx + c * 3, fy + s * 3, 6 + 4 * a, K.light, .1 * a); r.groundDisc(fx + c * 1.5, fy + s * 1.5, 4 + 2 * a, K.light, .12 * a); }, { emissive: .5 });
  const v = r.view, front = c * v.fx + s * v.fy, back = front < -.2 && !t.st, k = Math.min(1, gone * gap) * (K.bars && !back ? .1 : .2), seen = foeGlowSeen(fx, fy, 8);   // (front: is its front toward the eye. Of one seen from behind the light stands behind it, round the lid. r.glowDisc has twenty strengths and no more: one that went to and fro between two of them would blink, so the light breathes by how wide it is)
  r.queue(x, y, 0, g => { const zm = v.zoom || 1, at = q => TRS_pt(r, x, y, (c * 4.8 - s * q) * z, (s * 4.8 + c * q) * z, (back ? 10.5 : 7.8) * z); px.glow(g, 1); for (const q of [-4.4, 0, 4.4]) { const [gx, gy] = at(q); r.glowDisc(g, gx, gy, (back ? 8.4 + 1.4 * a : 3.4 + 1.6 * a) * zm, K.light, k); }
    if (t.st) { const [gx, gy] = at(0), h1 = 56 * zm * E.ease.outCubic(clamp(t.t * 7, 0, 1)); px.blend(g, .34 * gone, 'add', () => { px.rect(g, gx - 2 * zm, gy - h1, 4 * zm, h1, K.light); px.rect(g, gx - .5 * zm, gy - h1, Math.max(1, zm), h1, '#ffffff'); }); } }, { emissive: seen, bias: back ? -.03 : .03 });
}

/* ---------- pieces: what is left of a thing that bursts ----------
 * One effect for all of a burst: slabs that turn over in the air, bounce, slide and lie, then fade. k: 'slab' (l long, w wide), 'shard' (three corners: clay, glass), 'bar' (iron: rings as it lands), 'hoop' (a
 * barrel's iron: it lands on its edge, rolls off and falls over). c: its colours, dark to light, picked by how the light falls on it as it turns. There are never more than TRS_MOST in the air
 * and on the floor: a whirl through ten crates makes smaller bursts, not a slower frame */
const TRS_MOST = 110, TRS_live = () => ED.fx.reduce((n, f) => n + (f.TRS_n || 0), 0);
function TRS_pieces(x, y, z, L1, ang = null, speed = 90, life = 1.5) {
  const live = TRS_live(), room = Math.max(.25, 1 - live / TRS_MOST), list = [], n = live > TRS_MOST ? 1 : Math.max(1, Math.round(L1.length * room));
  for (let i = 0; i < n; i++) {
    const q = L1[Math.floor(i / n * L1.length)], a = ang === null ? Math.random() * TAU : ang + (Math.random() - .5) * (q.k === 'hoop' ? 1 : 2.3), v = speed * (.35 + Math.random() * .85) * (q.k === 'hoop' ? .8 : 1);
    list.push({ k: q.k || 'slab', l: (q.l || 6) * TRS_r(.8, 1.2), w: q.w || 1.8, c: q.c, x: x + TRS_r(-3, 3) + (q.dx || 0), y: y + TRS_r(-3, 3) + (q.dy || 0), z: Math.max(1, z + TRS_r(-3, 5)), vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: TRS_r(70, 170), a: Math.random() * TAU, va: TRS_r(-14, 14), b: Math.random() * TAU, vb: TRS_r(-16, 16), t: Math.random(), rest: false, last: life * TRS_r(.75, 1.3), n: 0 });
  }
  const M = ED.L && ED.L.map;
  const f = FX.visual(life * 1.35, r => { for (const p of list) if (p.last > 0) TRS_drawPiece(p, r); }, (F, dt) => {
    for (const p of list) {
      if (p.last <= 0) continue; if ((p.last -= dt) <= 0) { F.TRS_n--; continue; } if (p.rest) continue;
      p.vz -= 430 * dt; const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt; if (M && M.heightAt(nx, ny) > p.z + 1) { p.vx *= -.4; p.vy *= -.4; } else { p.x = nx; p.y = ny; } p.z += p.vz * dt; p.a += p.va * dt; p.b += p.vb * dt;
      if (p.z > .4 || p.vz > 0) continue; p.z = .4; const v = -p.vz;
      if (p.k === 'hoop') { p.vz = v > 60 ? v * .3 : 0; p.b = p.vb = p.va = 0; p.roll = true; const k = Math.exp(-1.5 * dt), sp = Math.hypot(p.vx, p.vy); p.vx *= k; p.vy *= k; p.a = Math.atan2(p.vy, p.vx); p.fall = sp < 26 ? Math.min(1, (p.fall || 0) + dt * 4) : 0; if (p.fall >= 1) p.rest = true; continue; }
      if (v > 45 && p.n++ < 2) { p.vz = v * .34; p.vx *= .6; p.vy *= .6; p.va *= .6; p.vb *= .5; if (p.k === 'bar') TRS_quiet(() => sfxAt('hnd_blade_stone', p, { vol: .25, pitch: 1.5 })); } else { p.rest = true; p.b = 0; }
    }
  });
  f.NET_l = true; f.TRS_n = list.length; return f;   // (NET_l: each copy's own: 98-net.js)
}
function TRS_drawPiece(p, r) {
  if (!r.visible(p.x, p.y, p.z, 10, 10, 10)) return; const al = clamp(p.last * 2.5, 0, 1), ca = Math.cos(p.a), sa = Math.sin(p.a), cb = Math.cos(p.b), sb = Math.sin(p.b), T = p.c, put = fn => r.queue(p.x, p.y, p.z, g => (al < 1 ? px.blend(g, al, 'normal', () => fn(g)) : fn(g)));
  if (p.k === 'hoop') {   // (a ring on its edge as it rolls, tipping over at last)
    const R0 = p.l / 2, lay = p.fall || 0, up = Math.cos(lay * Math.PI / 2), out = Math.sin(lay * Math.PI / 2);
    put(g => { let a0 = null; for (let i = 0; i <= 10; i++) { const u = i / 10 * TAU, f0 = Math.cos(u) * R0, u1 = Math.sin(u) * R0, side = p.roll ? u1 * out : u1 * sb, w = r.w(p.x + ca * f0 - sa * side, p.y + sa * f0 + ca * side, p.z + (p.roll ? (R0 + u1) * up + .2 : u1 * cb)); if (a0) px.line(g, a0[0], a0[1], w[0], w[1], u < Math.PI ? T[2] : T[0]); a0 = w; } }); return;
  }
  const dx = ca * cb * p.l / 2, dy = sa * cb * p.l / 2, dz = sb * p.l / 2, ex = -sa * p.w / 2, ey = ca * p.w / 2, lit = Math.abs(cb) * .8 + ca * .3 + p.t * .4, c = lit > 1 ? T[2] : lit > .5 ? T[1] : T[0], W = (a, b) => r.w(p.x + dx * a + ex * b, p.y + dy * a + ey * b, p.z + dz * a);
  put(g => { const P4 = p.k === 'shard' ? [W(-1, -1), W(1, 0), W(-.4, 1.6)] : [W(-1, -1), W(1, -1), W(1, 1), W(-1, 1)]; px.poly(g, P4, c); if (p.w > 1.2) px.line(g, P4[0][0], P4[0][1], P4[1][0], P4[1][1], T[p.k === 'bar' ? 2 : 0]); });
}
/** what was spilt or burnt, a while on the floor (each copy's own) */
function TRS_stain(x, y, r0, color, dur = 6, wet = 0) {
  FX.visual(dur, (r, u) => { if (!r.visible(x, y, 0)) return; const a = .5 * clamp((1 - u) * 4, 0, 1), k = E.ease.outCubic(clamp(u * dur * 5, 0, 1)); r.decal(() => { r.groundDisc(x, y, r0 * k, color, a); r.groundDisc(x + 3, y - 2, r0 * .55 * k, color, a); if (wet) r.groundDisc(x - 1, y - 1, r0 * .5 * k, wet, a * .5); }); }).NET_l = true;
}
/** what a whole thing comes apart into: { k, l, w, c } a piece */
const TRS_BITS = {
  wood: (n, c, l = 8, w = 2.2) => Array.from({ length: n }, () => ({ l, w, c })), clay: (n, c) => Array.from({ length: n }, (_, i) => ({ k: 'shard', l: 4 + i % 3, w: 2.4, c })), glass: (n, c) => Array.from({ length: n }, () => ({ k: 'shard', l: 3, w: 1.6, c })),
  hoops: n => Array.from({ length: n }, () => ({ k: 'hoop', l: 8, c: ['#4a4c5a', '#6a6a78', '#a0a4b4'] })),
  chest: K => [...TRS_BITS.wood(6, K.wood, 11, 2.6), ...TRS_BITS.wood(4, K.wood, 6, 2.2), ...Array.from({ length: 3 }, () => ({ k: 'bar', l: 7, w: 1.4, c: K.iron }))]
};

/* ---------- what breaks ----------
 * A prop's name, and how it goes: what and of (its event's words), r, top (how high it stands: what flies over that misses it), sound, bits(c: its three wood or clay tones) -> its pieces, wet: what
 * runs out of it, ash: what puffs out, coins: it has some, whatever the dice say (a box drawn heaped with them), n: so many blows of its own kind one after another (a stack) */
const TRS_RED = ['#7a1a2c', '#d8405a', '#ffc8d0'], TRS_OAK = ['#5a3a22', '#8a5a36', '#b88454'], TRS_CLAY = ['#6a3a24', '#a8623a', '#d89a6a'], TRS_GREY = ['#3a3a48', '#62647a', '#9a9cb4'], TRS_GREEN = ['#1e5a4a', '#3a9a80', '#a0f0d8'];
const TRS_BREAKS = {
  barrel: { what: 'barrel', r: 5.5, top: 15, bits: c => [...TRS_BITS.wood(7, c, 10, 2.4), ...TRS_BITS.hoops(1)] }, crate: { what: 'crate', r: 5.5, top: 13, bits: c => [...TRS_BITS.wood(6, c, 9, 2.6), ...TRS_BITS.wood(3, c, 5, 2)] },
  pot: { what: 'pot', of: 'clay', r: 4.5, top: 9, own: TRS_CLAY, bits: c => TRS_BITS.clay(8, c) }, 'emberdeep:pot': { what: 'pot', of: 'clay', r: 4.5, top: 9, own: TRS_CLAY, bits: c => TRS_BITS.clay(8, c) },
  'emberdeep:urn-round': { what: 'pot', of: 'clay', r: 4.5, top: 13, own: TRS_GREY, bits: c => TRS_BITS.clay(9, c), ash: '#8a8694' },
  'emberdeep:bottle-c-green': { what: 'bottle', of: 'glass', r: 3.5, top: 6, own: TRS_GREEN, bits: c => TRS_BITS.glass(6, c), wet: '#3a9a80' }, 'emberdeep:wine-red': { what: 'bottle', of: 'glass', r: 3.5, top: 7, own: TRS_GREEN, bits: c => TRS_BITS.glass(6, c), wet: '#7a1a2c' },
  'emberdeep:box-small-decorated': { what: 'crate', r: 5, top: 8, coins: true, bits: c => TRS_BITS.wood(6, c, 7, 2) }, 'emberdeep:box-open': { what: 'crate', r: 5.5, top: 8, bits: c => TRS_BITS.wood(7, c, 8, 2.2) },
  'emberdeep:barrel-small-stack': { what: 'barrel', r: 7, top: 14, bits: c => [...TRS_BITS.wood(11, c, 7, 2), ...TRS_BITS.hoops(3)], more: 2 }, 'emberdeep:keg': { what: 'barrel', r: 6.5, top: 12, bits: c => [...TRS_BITS.wood(8, c, 9, 2.4), ...TRS_BITS.hoops(2)], wet: '#8a5a20' },
  'emberdeep:keg-decorated': { what: 'barrel', r: 8, top: 12, bits: c => [...TRS_BITS.wood(9, c, 9, 2.4), ...TRS_BITS.hoops(2), ...TRS_BITS.glass(4, TRS_GREEN)], wet: '#8a5a20' },
  'emberdeep:bucket': { what: 'barrel', r: 4.5, top: 8, bits: c => [...TRS_BITS.wood(5, c, 6, 1.8), ...TRS_BITS.hoops(1)], wet: '#2a4a6a' },
  'emberdeep:trunk-small-c': { what: 'crate', r: 5, top: 7, bits: c => [...TRS_BITS.wood(6, c, 7, 2.2), { k: 'bar', l: 6, w: 1.4, c: TRS_GREY }] }, 'emberdeep:trunk-large-c': { what: 'crate', r: 6.5, top: 11, bits: c => [...TRS_BITS.wood(8, c, 10, 2.6), { k: 'bar', l: 8, w: 1.4, c: TRS_GREY }, { k: 'bar', l: 8, w: 1.4, c: TRS_GREY }] },
  'emberdeep:table-medium-decorated-a': { what: 'table', r: 7.5, top: 12, bits: c => [...TRS_BITS.wood(8, c, 11, 2.6), ...TRS_BITS.clay(5, TRS_GREY), ...TRS_BITS.glass(2, TRS_GREEN)] }, 'emberdeep:table-long-broken': { what: 'table', r: 9, top: 10, bits: c => TRS_BITS.wood(11, c, 11, 2.6) },
  'rst:stool': { what: 'table', r: 4, top: 6, bits: c => TRS_BITS.wood(5, c, 6, 1.6) },
  'emberdeep:chair': { what: 'table', r: 4.5, top: 11, bits: c => TRS_BITS.wood(6, c, 8, 1.6) }, 'emberdeep:stool': { what: 'table', r: 4, top: 6, bits: c => TRS_BITS.wood(5, c, 6, 1.6) }
};
const TRS_SOUND = { wood: 'hnd_burst_wood', clay: 'hnd_burst_clay', glass: 'hnd_burst_glass' };
/** prop p of a level can be struck: a thing with no picture of its own (the prop is drawn as it was) that nothing runs into. hold: what is in it: 'coin', 'mote', 'flask' or null */
function TRS_fragile(p, hold) {
  const B = TRS_BREAKS[p.name], k = p.so ? 1 : (p.o && p.o.size) || 1;
  return { kind: 'TRS_break' /* not words */, x: p.x, y: p.y, r: B.r * k, top: B.top * k, solid: false, hittable: true, soft: true, p, B, hold, onHit(hit) { TRS_breaks(this, hit); } };
}
/** it bursts: the host's (or anyone's alone) to say; what was in it is his who broke it */
function TRS_breaks(t, hit) {
  if (t.dead || t.p.hidden) { t.dead = true; return; } const h = heroOf(hit && hit.src) || null, ang = !hit ? null : hit.ang !== undefined ? hit.ang : hit.src ? angTo(hit.src, t) : null;
  t.dead = true; t.p.hidden = true; TRS_burst(t, ang, hit && hit.tags && hit.tags.includes('blast') ? 1.5 : 1); handsEvent('broke', { what: t.B.what, of: t.B.of || 'wood', by: h, thing: t }); if (ED.net === 'client' || !t.hold) return;
  MOV.applied = true; const q = h || nearestHero(t.x, t.y), out = o => Object.assign({ z: 8, vz: 120 + rnd() * 40 }, o);
  if (t.hold === 'coin') { const n = t.B.coins ? 4 : 1 + rnd.int(0, 1), g = Math.max(1, Math.round((1 + rnd() * 2.5) * SCALE.gold(ED.depth || 1) * TUNE.chestLoot)); for (let i = 0; i < n; i++) dropLoot('gold', t.x, t.y, out({ n: g }), q); }
  else if (t.hold === 'flask') dropLoot('potion', t.x, t.y, out({}), q); else if (q) TRS_mote(q, t.x, t.y);
}
/** a mote of ember flies from (x, y) to hero h and is his: TUNE.moteEmber of what his spells burn (one of NET_MAKERS: what he has is the host's to say) */
function TRS_mote(h, x, y) {
  let p = [x, y, 9], v = [0, 0, 60], on = true;
  FX.visual(1.4, r => { if (!on) return; r.queue(p[0], p[1], p[2], g => { px.glow(g, 1); const [a, b] = r.w(...p), zm = r.view.zoom || 1; r.glowDisc(g, a, b, 4 * zm, '#ff8a3a', .25); px.disc(g, a, b, 1.6 * zm, '#ffd070'); px.dot(g, a, b, '#ffffff'); }, { emissive: true }); L.add(p[0], p[1], p[2], 26, .7, { color: '#ff9a4a' }); }, (f, dt) => {
    if (!on || !h) return; const to = [h.x, h.y, (h.z || 0) + 14], k = f.t < .28 ? 0 : 1; if (!k) { v[2] -= 130 * dt; } else { const d = Math.hypot(to[0] - p[0], to[1] - p[1], to[2] - p[2]) || 1, s = 90 + f.t * 320; v = to.map((q, i) => lerp(v[i], (q - p[i]) / d * s, Math.min(1, dt * 14))); if (d < 7) { on = false; f.t = 9; if (ED.net !== 'client') h.ember = Math.min(h.maxEmber, h.ember + TUNE.moteEmber); TRS_quiet(() => { P.glints(h.x, h.y, 12, 4, '#ffb060', 10); }); sfxAt('coin', h, { vol: .25, pitch: .7 }); return; } }
    p = p.map((q, i) => q + v[i] * dt); TRS_quiet(() => { if (Math.random() < dt * 40) P.add({ kind: 'ember', x: p[0], y: p[1], z: p[2], vz: 8, drag: 2, max: .4, color: '#ff9a3a' }); });
  });
}
/** how one goes, on every copy: its pieces the way the blow went, its dust, its sound; a stack goes one after another */
function TRS_burst(t, ang, k = 1) {
  const B = t.B, of = B.of || 'wood', p = t.p, col = B.own || (p.o && p.o.color && !p.so ? [E.shade(p.o.color, -.4), p.o.color, E.shade(p.o.color, .3)] : TRS_OAK), c = ED.L && ED.L.hue ? col.map(q => levelHue(q, ED.L.hue)) : col;
  TRS_quiet(() => { TRS_pieces(t.x, t.y, 5, B.bits(c), ang, 85 * k); P.dust(t.x, t.y, 2, of === 'wood' ? 4 : 2, { speed: 32 }); if (B.ash) P.smoke(t.x, t.y, 5, 3, { size: 2.6, color: B.ash, dark: E.shade(B.ash, -.3), light: E.shade(B.ash, .25) }); if (B.wet) TRS_stain(t.x, t.y, of === 'glass' ? 5 : 11, B.wet, 9, E.shade(B.wet, .3)); });
  TRS_quiet(() => { sfxAt(TRS_SOUND[of], t); if (t.hold === 'coin') sfxAt('hnd_coins', t, { vol: .6 }); shake(.8); }); if (B.more) for (let i = 1; i <= B.more; i++) game.after(.07 * i, () => TRS_quiet(() => sfxAt(TRS_SOUND[of], t, { vol: .7, pitch: 1 + .1 * i })));
}
/** is hero h going through what stands in his way: his roll, or an action of his that says it is a dodge (dodges: for so many seconds more) */
const TRS_through = h => heroDodges(h, 0);
/** whoever goes fast enough bursts what he meets: a hero in his roll, a foe thrown, knocked or charging (one off a pad or out of a hand strikes things by itself: 30-foe-acts.js) */
const TRS_FAST = 118;
function TRS_sweep(L0) {
  const S = L0.TRS, own = ED.net === 'client'; if (!S) return;
  for (const h of ED.heroes) {
    if (own || !h.alive || h.dead || !TRS_through(h)) continue; const ang = Math.atan2(h.vy, h.vx);
    for (const t of S.breaks) if (!t.dead && Math.abs(t.x - h.x) < 24 && Math.hypot(t.x - h.x, t.y - h.y) < t.r + h.r + 1.5 && (h.z || 0) < t.top) hitThing(t, { src: h, amount: 0, el: 'phys', kb: 0, ang, tags: ['roll'] });
    for (const t of S.chests) if ((!t.st || (t.st === 1 && t.t > .6)) && Math.hypot(t.x - h.x, t.y - h.y) < t.r + h.r + 2.5 && (h.z || 0) < t.top) hitThing(t, { src: h, amount: 0, el: 'phys', kb: 0, ang, tags: ['roll'] });
  }
  if (own || !S.breaks.length) return;
  for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && m.vx * m.vx + m.vy * m.vy > TRS_FAST * TRS_FAST) for (const t of S.breaks) if (!t.dead && Math.abs(t.x - m.x) < 26 && Math.hypot(t.x - m.x, t.y - m.y) < t.r + m.r && (m.z || 0) < t.top) hitThing(t, { src: foeCredit(m), amount: 0, el: 'phys', kb: 0, ang: Math.atan2(m.vy, m.vx), tags: ['body'] });
  for (let i = S.breaks.length - 1; i >= 0; i--) if (S.breaks[i].dead) S.breaks.splice(i, 1);
}
BUS.on('step', e => { if (e.L && e.L.TRS) TRS_sweep(e.L); }, 'global');
BUS.on('floor', ({ L: L0 }) => { if (L0 && L0.TRS) for (const t of L0.TRS.breaks) if (t.p.hidden && !t.hidden && !t.dead) t.dead = true; }, 'global');   // (its floor went from under it: 17-hands.js. What is hidden itself waits in a room that is still shut, 48-rooms.js)

/* ---------- how it looks on them ----------
 * Three words of the state, each 0 to 1 through the whole of it: lidKick (a lid kicked open: the Wanderer's is the engine's boot, a blow), bitten (54a-mimic.js) and fireside (.2: down, .8: up again).
 * The Wanderer's are gestures' tables (the engine's section 11f; of rank 'work', so they are none of the yard's wheel), the Codex's and Dan's the rows' poses (18-characters.js); altars have a fourth, vow (54b-altars.js) */
// (bitten goes by the jaws' own beat, TRS_TUGS: one, two, and off with him: dragged in with his arms thrown after him, then heaving back from it on one leg)
const TRS_TUGS = [['caught', .1, .3], ['in1', .15, 1], ['out1', .25, 0], ['in2', .15, 1], ['out2', .2, 0], ['in3', .15, 1]];   // (a beat, its share of the bite, how far in it has him by its end)
/** x of the way through the bite: [how hard the jaws have hold of him now, 0 (he heaves back) to 1 (dragged in), to which side they wrench him, -1 to 1] */
function TRS_tug(x) { let was = 0, n = 0; for (const [, d, to] of TRS_TUGS) { if (to === 1) n++; if (x <= d) { const k = lerp(was, to, to ? E.ease.outQuad(x / d) : E.ease.inOut(x / d)); return [k, (n % 2 ? 1 : -1) * k]; } x -= d; was = to; } return [1, 1]; }
{
  const drag = s => ({ footR: [.84, -.05, .46], hips: [.2, 0, -.12], bend: [.42, .24 * s, .2 * s], hands: [.72, .42, .34], elbows: [.1, 1, -.4], blade: [.5, .5 * s, .7], head: [.2 * s, .25], face: 'shout', ease: 'outQuad' }), heave = s => ({ footR: [.66, -.05, .58], hips: [-.22, 0, -.02], bend: [-.52, -.12 * s, 0], hop: .1, hands: [-.42, .72, .5], elbows: [-.3, 1, -.2], blade: [-.5, .4, .8], head: [0, -.4], face: 'shout' });
  E.gesture('bitten', { word: v => v, rank: 'work' /* not words */, beats: TRS_TUGS.map(([n, d]) => [n, d]), poses: { caught: { footR: [.7, -.05, .55], hips: [-.04, 0, -.04], bend: [-.1, 0, 0], hands: [.1, .85, .2], elbows: [-.3, 1, -.2], head: [0, -.1], face: 'shout', ease: 'outQuad' }, in1: drag(1), out1: heave(1), in2: drag(-1), out2: heave(-1), in3: drag(1) } });
}
E.gesture('fireside', { word: v => v, rank: 'work' /* not words */, stow: true, beats: [['down', .2], ['held', .6], ['up', .2]], poses: { down: { hips: [-.12, 0, -.46], hands: [.74, .02, -.26], bend: [.32, 0, 0], head: [0, -.05], knees: [1, .45, .1], ease: 'outQuad' }, held: 'down' }, sway: { held: { times: 1.5, hands: [.05, .1, .05] } } });
/** in by `a` of the whole, out from `b` on: how much of a pose shows at x */
const TRS_inOut = (a, b) => x => E.ease.inOut(clamp(Math.min(x / a, (1 - x) / (1 - b)), 0, 1));
def('moves', 'lid_kick', { word: 'lidKick', state: { lidKick: .24, attack: E.move('boot', .5, 'active') }, secs: .2, gives: 'none', instead: ['attack'], rate: [40, 9], rank: 2, like: { pose: 'cast' },
  codex: [[0, { L: [2, 8, 11], R: [3, 9, 19], palm: [.5, .1, .8], gripL: 0, quill: [-.3, .5, .8], tilt: [.35, 0], shut: .25, wide: 0, nod: .3, leaves: [0, 1, 0] }], [.24, { L: [14, 1, 21], R: [-2, 13, 23], palm: [.2, 0, 1], gripL: 0, quill: [-.8, .5, .4], tilt: [-.1, 0], shut: -.3, wide: .5, nod: .1, leaves: [5, 5, 3] }, E.ease.outQuad],   // (a palm thrown up under it: it flies open as if a wind had it)
    [.5, { L: [10, 3, 29], R: [0, 12, 22], palm: [-.2, .1, 1], gripL: .1, quill: [-.6, .6, .5], tilt: [-.2, 0], shut: -.35, wide: .6, nod: .2, leaves: [4, 4, 3] }], [1, { L: [4, 9, 21], R: [4, 9, 21], palm: [.5, 0, .8], gripL: .2, quill: [0, .4, .9], tilt: [0, 0], shut: 0, wide: 0, nod: .1, leaves: [0, 1, 0] }]],
  dan: [[0, { L: [4, 6, 11, 0, 40], R: [4, 5, 5, -10, 10], tilt: [.8, 0], nod: .5, jaw: .1 }], [.24, { L: [2, 7, 13, 10, 50], R: [12, 2, 12, 35, 0], tilt: [.6, 0], nod: .3, jaw: .3 }, E.ease.outQuad], [.45, { L: [1, 8, 14, 10, 60], R: [8, 3, 30, 75, 10], tilt: [.2, 0], nod: 0, jaw: .6 }], [1, { L: [4, 6, 12, 0, 40], R: [5, 5, 14, 10, 30], tilt: [.5, 0], nod: .2, jaw: .1 }]] });   // (a scythe hooked in under it and ripped up)
def('moves', 'bitten', { entry: 'bitten', state: { bitten: .5 }, secs: .3, gives: 'none', instead: ['attack', 'hurt'], rate: [60, 12], rank: 3, like: { hurt: true },   // (the limb in the jaws stays in them as the body goes to and fro)
  codex(x) { const [k, s] = TRS_tug(x); return { quick: 3, z: 18.5 - 3.5 * k, at: [-5 + 8 * k, 2 * s], tilt: [-.6 + 1.05 * k, .3 * s], turn: .3 * s, shut: .2 + .6 * k, wide: .25, L: [12.6 + 3 * k, -s, 9.4 - k], R: [-6 + 17 * k, 13 - 4 * k, 27 - 8 * k], palm: [1, 0, -.1], gripL: 1, gripR: .2, quill: [-.5 + .9 * k, .4 * s, .9], nod: -.5 + .7 * k, mask: [2.5 * k, 2 * s, 0], halo: [3 - 5 * k, 5, .3 * s], leaves: [6 - 9 * k, 6, 3 + 2 * k] }; },
  dan(x) { const [k, s] = TRS_tug(x); return { z: 9.8 - k, at: [-3.2 + 5.5 * k, 0], tilt: [.42 + .4 * k, .14 * s], turn: .1 * s, L: [-1 + 9 * k, 10, 24 - 6 * k, 50 - 60 * k, 80], R: [9 + 2.4 * k, 3, 10 - .5 * k, -14, -6], feet: [2, 6, 0], nod: -.6 + .8 * k, look: .35 * s, jaw: .9, tail: [6 - 8 * k, 5 * s, 1] }; } });
def('moves', 'fireside', { entry: 'fireside', state: { fireside: .5 }, secs: .4, gives: 'hand', instead: ['hold'], much: TRS_inOut(.2, .8), rate: [16, 10], rank: 2, like: { pose: 'crouch' },
  codex: (x, t, s, rig) => { const n = Math.sin(rig.t * 3); return { z: 11 + .4 * n, tilt: [.3, 0], shut: -.35, wide: .3, L: [11 + .5 * n, 4.5, 11 + .5 * n], R: [11 - .5 * n, 4.5, 11 - .4 * n], palm: [.9, -.2, .3], gripL: 0, gripR: .1, quill: [.5, .8, .3], nod: .3, mask: [2, 0, -2], halo: [1, .4, .3], leaves: [2, .8, 1 + n] }; },   // (sunk low, its pages held open to the warmth)
  dan: (x, t, s, rig) => { const n = Math.sin(rig.t * 3); return { z: 5.4, at: [-3, 0], tilt: [1.15, 0], L: [11, 4, 3.4, 4, 118], R: [10, 3, 3.6, 4, 124], feet: [2, 7, 0], nod: .1 + .05 * n, jaw: .12, heave: .2, tail: [-1, 7, .1] }; } });   // (laid down before it like a hound, its scythes folded under its chin)

/* ---------- his boot against the lid ---------- */
/** hero h kicks chest t open (the use's press): a step in, the boot at .1 s, and he is free again at .3. From behind it he stamps on its back edge, and the lid flies up as his boot is off it (late). One that
 *  bites shuts on it (54a-mimic.js) */
const TRS_KICK = { at: .1, late: .1, free: .27, dur: .42 };   // (and the beat it stops for as the lid goes: .3 in all)
function TRS_boot(h, t, u) {
  MOV.applied = true; const a = angTo(h, t), on = E.MOVES.boot.active, late = Math.cos(a + Math.PI - t.facing) < -.3 ? TRS_KICK.late : 0; let done = false, stamped = !late;
  return startAction(h, { name: 'TRS_boot' /* not words */, atUse: u, cancel: 'skill', moveK: 0, face: a, _strikePh: 'active' /* not words */, rig: { attack: E.move('boot', 0, 'wind'), lidKick: .001 },
    update(dt) {
      this.t += dt; const q = this.t, d = Math.hypot(t.x - h.x, t.y - h.y) - t.r - h.r; if (!done && d > 2 && q < TRS_KICK.at) { h.vx = Math.cos(a) * 110; h.vy = Math.sin(a) * 110; } else if (!done) h.vx = h.vy = 0;
      this.rig = { lidKick: Math.min(1, .001 + q / TRS_KICK.dur), attack: q < TRS_KICK.at ? E.move('boot', q / TRS_KICK.at, 'wind') : q < TRS_KICK.at + on ? E.move('boot', (q - TRS_KICK.at) / on, 'active') : E.move('boot', Math.min(1, (q - TRS_KICK.at - on) / (TRS_KICK.dur - TRS_KICK.at - on)), 'recover') };
      if (!stamped && q >= TRS_KICK.at) { stamped = true; t.wob = 1; t.ang = a; sfxAt('hnd_body_wood', t, { vol: .7, pitch: 1.2 }); shake(1); }
      if (!done && q >= TRS_KICK.at + late) { done = true; h.vx *= .2; h.vy *= .2; if (!t.st) asWorld(() => { if (TRS_kind(t) === TRS_KINDS.bites) TRS_wake(t, h, 'hand', a); else TRS_open(t, h, 'hand', a); }, u); if (h.act !== this) return true; }
      if (q >= TRS_KICK.free) this.free = true; return q < TRS_KICK.dur;
    } });
}

/* ---------- where they stand ---------- */
const TRS_TRUNKS = new Set(['emberdeep:trunk-large-c', 'emberdeep:trunk-small-c']);
/** how far out of the way each cell of a level is: { off(x, y): the steps a detour there adds to the straight way from the landing to the waystone (-1: nobody gets there), at(x, y): the steps from the landing,
 *  calm(x, y): 1, or next to nothing where a boss is fought and in a passage less than five cells wide (only where there is no other place), and nothing in the lanes: the cells the ways go by from each room to the landing and to the waystone,
 *  for whoever runs, hunts or flees there must not run into a chest, seen(x, y): does whoever goes that straight way see what stands there: a line to it from one of its cells, near enough for both to be on the picture,
 *  along(x, y): how far along the way he leaves it for that place, 0 at the landing, 1 at the waystone }. Every placer asks for it: the last answer is kept until the map or its rooms are others */
const TRS_SEEN = 130;   // (how near one of its cells must be)
function TRS_way(L0) { const v = [L0.map.version, L0.rooms.length, (L0.rooms.extra || []).length].join(), had = L0.TRS_ways; return had && had.v === v ? had.W : (L0.TRS_ways = { v, W: TRS_reckons(L0) }).W; }
function TRS_reckons(L0) {
  const w = L0.w, a = MKB_bfs(L0, L0.start.x, L0.start.y), b = MKB_bfs(L0, L0.exit.x, L0.exit.y), i = (x, y) => Math.floor(y / T16) * w + Math.floor(x / T16), whole = a[i(L0.exit.x, L0.exit.y)], lane = new Uint8Array(w * L0.h), S = [1, -1, w, -w], path = [];
  const walk = (k, D, step) => { let way = 0; for (let n = 0; n < 999 && D[k] > 0; n++) { step(k); const q = D[k + way] === D[k] - 1 && way ? way : S.find(d => D[k + d] === D[k] - 1); if (!q) break; way = q; k += q; } };   // (from cell k to where D is 0, straight on for as long as that brings him nearer)
  for (const r of L0.rooms.concat(L0.rooms.extra || [])) for (const D of [a, b]) walk(i((r.cx === undefined ? r.x + r.w / 2 : r.cx) * T16 + 8, (r.cy === undefined ? r.y + r.h / 2 : r.cy) * T16 + 8), D, k => { lane[k] = 1; });
  walk(i(L0.start.x, L0.start.y), b, k => path.push([(k % w + .5) * T16, (Math.floor(k / w) + .5) * T16]));
  const m = L0.map, run = (x, y, dx, dy) => { let n = 1; for (const s of [1, -1]) for (let c = 1; c < 5 && m.walkable(x + dx * s * c, y + dy * s * c); c++) n++; return n; }, neck = (x, y) => { const cx = Math.floor(x / T16), cy = Math.floor(y / T16); return Math.min(run(cx, cy, 1, 0), run(cx, cy, 0, 1)) < 5; };
  return { path, off: (x, y) => { const k = i(x, y); return a[k] < 0 || b[k] < 0 ? -1 : a[k] + b[k] - whole; }, at: (x, y) => a[i(x, y)], lane: (x, y) => !!lane[i(x, y)], along: (x, y) => { const k = i(x, y); return clamp((a[k] - (a[k] + b[k] - whole) / 2) / Math.max(1, whole), 0, 1); }, seen: (x, y) => path.some(([px0, py0]) => d2(px0, py0, x, y) < TRS_SEEN * TRS_SEEN && m.los(px0, py0, x, y)),
    calm: (x, y) => (lane[i(x, y)] ? 0 : L0.rooms.some(r => r.kind === 'arena' && r.ir && Math.hypot(x / T16 - r.ix, y / T16 - r.iy) < r.ir + 1) ? .03 : neck(x, y) ? .05 : 1) };
}
/** may something of ours, r wide, stand at (x, y): true, or a word that says why not. Open floor under it and on five sides of it at the least, nothing but walls on the others (no drop and no water: whoever
 *  is caught at a lip must find room to come up), off the circles, clear of what is there (but the prop it takes the place of) and of the others' things; what only dresses the floor may lie under it */
function TRS_room(L0, x, y, r, but = null) {
  const m = L0.map, cx = Math.floor(x / T16), cy = Math.floor(y / T16), near = (q, d) => HND_within(q.x - x, q.y - y, d);
  let open = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (m.walkable(cx + i, cy + j)) open++; else if (!(m.cell(cx + i, cy + j) > 0)) return 'lip'; if (!m.walkable(cx, cy) || open < 6) return 'edge';
  if (m.floorTags[cy * L0.w + cx]) return 'floor'; if (near(L0.start, 36 + r) || near(L0.exit, 40 + r) || L0.runes.some(q => near(q, q.r + 3 + r))) return 'circle';
  if (L0.props.some(p => near(p, r + 6) && p !== but && !p.hidden && !(p.z > 0))) return 'prop'; if (L0.torches.some(b => near(b, r + 9))) return 'light';
  return L0.things.some(t => near(t, r + (t.MKB_big ? 8 : Math.min(t.r || 5, 30)) + 3) && !t.dead && !(t.kind === 'TRS_break' && t.p === but) && !(t.kind === 'deco' && !t.solid && !(t.r > 6))) ? 'thing' : true;
}
const TRS_free = (L0, x, y, r, but) => TRS_room(L0, x, y, r, but) === true;
/** how much of a front that faces f whoever looks at it sees, in the ground view that sees the least of it (iso looks from the south-east, the others from the south): 1 all of it, 0 a side, under 0 a back. Lids,
 *  light and signs are in the front, so what may choose its way to face goes by this */
const TRS_eye = f => Math.min(Math.sin(f), (Math.sin(f) + Math.cos(f)) * Math.SQRT1_2);
/** is there floor to stand on before one at (x, y) that faces f */
const TRS_ahead = (L0, x, y, f) => L0.map.walkable(Math.floor((x + Math.cos(f) * 14) / T16), Math.floor((y + Math.sin(f) * 14) / T16));
/** does something tall stand before (x, y), between it and whoever looks from the south-east (iso, rise: how much a line to that eye climbs each unit) or from the south (the others): a pillar of the rock, a statue,
 *  a tent. An outer wall there is drawn cut down, and a low one hides nobody's lid */
const TRS_TALL = /pillar|statue|column|obelisk|tent|crypt|rocks-tall|tree$|lamppost|banner/ /* not words */;
function TRS_behind(L0, x, y) {
  const m = L0.map, top = (a, b) => { const t = m.types[m.cell(Math.floor(a / T16), Math.floor(b / T16))]; return t ? (t.cut ? t.cutH || 6 : t.h) : 0; };
  return [[Math.SQRT1_2, .58], [0, .75]].some(([c, rise]) => {
    const s = Math.sqrt(1 - c * c); for (const q of [0, -6, 6]) for (let k = 10; k < 60; k += 5) if (top(x + c * k - s * q, y + s * k + c * q) > 10 + k * rise) return true;
    return L0.props.some(p => { const dx = p.x - x, dy = p.y - y, on = dx * c + dy * s; return on > 4 && on < 36 && Math.abs(dy * c - dx * s) < 14 && !p.hidden && TRS_TALL.test(p.name); });
  });
}
/** would the depth's title, which stands over his landing for his first six seconds, hide what stands at (x, y): in iso, or in a view from the south */
function TRS_titled(L0, x, y) { const dx = x - L0.start.x, dy = y - L0.start.y; return (dx + dy > -150 && dx + dy < -32 && Math.abs(dx - dy) < 125) || (dy > -65 && dy < -16 && Math.abs(dx) < 85); }
/** what a place at (x, y) is worth to whoever goes by: whole where he sees it (seen: TRS_way's), a third where he does not or where the title is over it as he lands, next to nothing where it stands behind something */
const TRS_shows = (L0, x, y, seen) => (seen(x, y) ? 1 : .35) * (TRS_titled(L0, x, y) ? .35 : 1) * (TRS_behind(L0, x, y) ? .06 : 1);
/** a place for one of ours with its back to a wall, or out on the floor, its front to the eye, where a depth has no wall for it: [x, y, facing], the likeliest of `tries` by score(x, y) and by how it shows;
 *  null where there is none. must(x, y): what has to hold there besides, asked of no more places than it takes. (What costs most is asked last, of a place that would be the best of them) */
function TRS_nook(L0, R, r, score, seen, tries = 260, must = null) {
  let best = null, bs = 0; const m = L0.map;
  for (let k = 0; k < tries; k++) {
    const cx = R.int(2, L0.w - 3), cy = R.int(2, L0.h - 3), side = R.int(0, 3), turn = R(), [nx, ny] = [[0, -1], [-1, 0], [1, 0], [0, 1]][side]; if (!m.walkable(cx, cy) || !m.walkable(cx - nx, cy - ny)) continue;
    const wall = m.cell(cx + nx, cy + ny) > 0, x = (cx + .5) * T16 + (wall ? nx * 1.5 : 0), y = (cy + .5) * T16 + (wall ? ny * 1.5 : 0), f = !wall ? 1.05 + (turn - .5) * .8 : ny ? Math.atan2(-ny, 0) + (turn - .5) * .5 : nx < 0 ? turn * .5 : Math.PI - turn * .5;   // (by a wall to the east or the west it is turned a little toward the south)
    let s = score(x, y) * (!wall ? .14 : ny < 0 || nx < 0 ? 1 : nx > 0 ? .3 : .12); if (s <= bs || (must && !must(x, y)) || s * (seen(x, y) ? 1 : .35) * (TRS_titled(L0, x, y) ? .35 : 1) <= bs * .999) continue; s *= TRS_shows(L0, x, y, seen); if (s <= bs || !TRS_ahead(L0, x, y, f) || !TRS_free(L0, x, y, r)) continue; bs = s; best = [x, y, f];
  }
  return best;
}
/** the way a drawn trunk or altar p faces, turned to where somebody can stand before it; eye: true: by quarters to where most of its front is seen (left as it is drawn where that is nearly as good) */
function TRS_front(L0, p, eye) {
  const f = (p.so && p.so.facing) || 0; let best = f, bs = -9;
  for (const d of [0, Math.PI / 2, -Math.PI / 2, Math.PI]) { if (!TRS_ahead(L0, p.x, p.y, f + d)) continue; if (!eye) return f + d; const s = TRS_eye(f + d) + (d ? 0 : .35); if (s > bs) { bs = s; best = f + d; } }
  return best;
}
/** a chest's place turned to face f, moved off what its ends would stand in: a trunk drawn with its back to a wall is wider than it is deep */
function TRS_clear(L0, x, y, f) { for (const s of [1, -1]) { const ex = -Math.sin(f) * s, ey = Math.cos(f) * s; for (let k = 0; k < 4 && L0.map.solidAt(x + ex * 9, y + ey * 9); k++) { x -= ex; y -= ey; } } return [x, y]; }
/** may a solid thing stand on (x, y) and leave the way to everywhere open */
const TRS_solidAt = (L0, x, y) => !tryFloor(L0, [{ cx: Math.floor(x / T16), cy: Math.floor(y / T16), block: true }], { rooms: true });
/** the kind of a depth's next chest, after those it has (had): plain first at depths 1 and 2, and never two of a depth that are the same but plain ones */
function TRS_deal(R, depth, had) { const q = R(); let n = 0; if (!had.length && depth < 3) return 'plain'; for (const id in TRS_KINDS) { const K = TRS_KINDS[id]; if (!K.share || depth < (K.from || 1)) continue; n += K.share(); if (q < n) return had.some(t => t.what === id) ? 'plain' : id; } return 'plain'; }
def('placers', 'chests', { dressed: true, place(L0, R) {
  if (!L0.exit) return; const S = TRS_of(L0), depth = L0.depth || 1, W = TRS_way(L0), lo = Math.round(Math.min(TUNE.chestLeast, TUNE.chestMost)), n = R.int(lo, Math.round(Math.max(lo, TUNE.chestMost))), put = [], far = (x, y) => put.every(q => Math.hypot(q[0] - x, q[1] - y) > 90);
  // (a detour of some ten cells out and ten back is what a chest is for, off the way and seen from it; and a depth's are shared out over the thirds of its way, so that there is one more ahead. hid: what somebody hid in a
  // pocket of the rock, 52-layouts.js, is the next choice after the one that must be seen: a dead end is worth a look)
  const part = R.shuffle([0, 1, 2]), third = (x, y) => Math.min(2, Math.floor(W.along(x, y) * 3)), hid = (x, y) => (L0.rooms.extra || []).some(r => r.holds === 'hoard' && Math.hypot(x / T16 - r.ix, y / T16 - r.iy) < r.ir + 1), like = (x, y) => { const off = W.off(x, y); return off < 0 ? 0 : hid(x, y) ? 1 : (off < 6 ? .15 + off * .03 : off < 40 ? 1 - Math.abs(off - 20) / 60 : .25) * (third(x, y) === part[S.chests.length % 3] ? 1 : .12); };
  const add = (x, y, f, size, p) => { if (p) p.hidden = true; const t = addThing(L0, TRS_chest(x, y, TRS_deal(R, depth, S.chests), f, size)); S.chests.push(t); put.push([x, y]); addUse(L0, TRS_lidUse(t)); return t; };
  if (depth < 3) part.sort((a, b) => a - b);   // (the two depths that most people see give what they have early)
  if (depth === 1 || (L0.rec && L0.rec.chest)) { const at = TRS_first(L0, R, W); if (at) add(at[0], at[1], at[2], 1); }
  const trunks = L0.props.filter(p => TRS_TRUNKS.has(p.name) && !p.hidden && p.so).map(p => [(hid(p.x, p.y) ? 3 : W.calm(p.x, p.y) * TRS_shows(L0, p.x, p.y, W.seen)) * (p.name.endsWith('large-c') ? 1.6 : 1) * R.range(.6, 1.2), p]);
  const shown = (x, y) => W.seen(x, y) && !TRS_behind(L0, x, y) && !TRS_titled(L0, x, y), drawn = must => trunks.map(([s, p]) => [s * like(p.x, p.y), p]).sort((a, b) => b[0] - a[0]).some(([s, p]) => {
    if (s <= .3 || p.hidden || !far(p.x, p.y) || (must && !shown(p.x, p.y))) return false; const f = TRS_front(L0, p, true), [x, y] = TRS_clear(L0, p.x, p.y, f);
    return TRS_eye(f) > -.45 && TRS_free(L0, x, y, 6, p) && TRS_solidAt(L0, x, y) && !!add(x, y, f, 1, p);
  }), ours = must => { const at = TRS_nook(L0, R, 7, (x, y) => (far(x, y) ? like(x, y) * W.calm(x, y) : 0), W.seen, 600, must ? shown : null); if (at && TRS_solidAt(L0, at[0], at[1])) add(at[0], at[1], at[2], 1); };
  for (let k = 0; put.length < n && k < 7; k++) { const must = k < 3 && !put.some(q => shown(q[0], q[1])); if (!drawn(must)) ours(must); }   // (must: one at the least of a depth's can be seen by whoever goes straight through it, so that something calls him off his way)
  S.all = S.chests.length;
} });
/** the first of the game: three cells or four from where he lands, so that the first blow of all pays; beside the way he goes, its front to the eye, and lower on the picture than he is, whatever the view: above him
 *  the depth's title hides whatever stands there for his first six seconds. [x, y, facing]; where there is no such place, whichever is as near; or null. A recipe may name its cell itself (rec.chest: 59-opening.js) */
function TRS_first(L0, R, W) {
  let best = null, bs = 1e9; const q = L0.start, f = 1.05 + (R() - .5) * .5, own = L0.rec && L0.rec.chest, at = own && [own[0] * T16, own[1] * T16]; if (at && TRS_free(L0, at[0], at[1], 7) && TRS_solidAt(L0, at[0], at[1])) return [at[0], at[1], f];
  for (const low of [true, false]) {
    for (const d of [46, 52, 58, 66, 74]) for (let i = 0; i < 48; i++) {
      const dx = Math.cos(i / 48 * TAU) * d, dy = Math.sin(i / 48 * TAU) * d, x = q.x + dx, y = q.y + dy, o = W.off(x, y); if ((low && Math.min(dy, (dx + dy) * Math.SQRT1_2) < 8) || o < 0 || W.lane(x, y)) continue;
      const s = Math.abs(o - 4) * .12 + d * .02; if (s >= bs || !L0.map.los(q.x, q.y, x, y) || (low && TRS_behind(L0, x, y)) || !TRS_ahead(L0, x, y, f) || !TRS_free(L0, x, y, 7) || !TRS_solidAt(L0, x, y)) continue; bs = s; best = [x, y, f];
    }
    if (best) return best;
  }
  return null;
}
/** what the use key does at chest t: a tap kicks it open. One with irons on it only says so, with no key before it (it has no press) */
function TRS_lidUse(t) {
  const iron = () => t.bars > 0 && !!TRS_kind(t).bars, kick = h => { TRS_boot(h, t, t.use); return true; };
  const still = () => !iron() && TRS_kind(t) !== TRS_KINDS.cursed && RST_hush(t.x, t.y), lift = () => (still() ? TRS_lifts(t) : null);   // (only where a kick would wake somebody has a lid a quiet way: anywhere else it is a boot, at once. The first two depths do not say so)
  return { thing: t, r: 11, can: () => !t.st, text: () => TX(TRS_kind(t) === TRS_KINDS.cursed ? 'treasure.prompt.cursed' : iron() ? 'treasure.prompt.barred' : (ED.depth || 1) > 2 && still() ? 'treasure.prompt.quiet' : 'treasure.prompt.open'), verb: () => TX('treasure.verb.open'), get press() { return iron() ? undefined : kick; }, get hold() { return iron() ? undefined : lift; } };
}
/* ---------- a lid lifted ----------
 * By a pack that sleeps (33a-at-rest.js), held: he goes round to its front, low, both hands under the rim, and lifts it, slowly and unheard; let go of too soon it claps to, and heads turn */
const TRS_LIFT = { secs: 1, off: 12.5, round: 9, from: .34 };   // (how long; how far from its middle he kneels; how fast he goes round it (radians a second), and from what share on it goes up: by then he is there from any side)
/** how far open (degrees) a lid stands that has been lifted k of its way */
const TRS_lidAt = (t, k) => { const a = TRS_kind(t).ajar; return a + (100 - a) * E.ease.inOut(clamp((k - TRS_LIFT.from) / (1 - TRS_LIFT.from), 0, 1)); };
/** the rim of chest t's lid, so far to one side of its middle (across), as the lid stands: where a hand lies on it */
function TRS_rim(t, across) { const c = Math.cos(t.facing), s = Math.sin(t.facing), a = t.lid * Math.PI / 180, out = (-5 + 10.4 * Math.cos(a)) * t.size, q = across * t.size; return [t.x + c * out - s * q, t.y + s * out + c * q, (7.7 + 10.4 * Math.sin(a)) * t.size]; }
/** how far round from its front h stands by chest t (radians, either way) */
const TRS_round = (t, h) => E.angDiff(t.facing, Math.atan2(h.y - t.y, h.x - t.x));
function TRS_lifts(t) {
  return { secs: TRS_LIFT.secs, bare: true, ring: 14, act: { moveK: 0, quiet: true }, sound: ['hnd_lid_lift', 9],
    tick(h, u, k, dt) {
      const off = TRS_round(t, h), to = t.facing + Math.sign(off) * Math.max(0, Math.abs(off) - TRS_LIFT.round * dt), d = approach(Math.hypot(h.x - t.x, h.y - t.y), TRS_LIFT.off * t.size, 50 * dt); h.vx = (t.x + Math.cos(to) * d - h.x) / dt; h.vy = (t.y + Math.sin(to) * d - h.y) / dt;
      if (h.act) h.act.face = angTo(h, t); if (k > TRS_LIFT.from + .08 && !t.st && TRS_kind(t) === TRS_KINDS.bites) TRS_wake(t, h, 'hand' /* not words */, angTo(h, t));
    },
    rig: h => (Math.abs(TRS_round(t, h)) < .5 ? Object.assign({ pose: 'kneel' /* not words */ }, E.contact('handL', TRS_rim(t, 4)), E.contact('handR', TRS_rim(t, -4))) : { pose: 'crouch' /* not words */ }),
    done: h => { if (!t.st) TRS_open(t, h, 'lifted' /* not words */, angTo(h, t)); }, stop() { if (t.st) return; RST_noise(t.x, t.y, RST.clatter, 0); sfxAt('hnd_body_wood', t, { vol: .3, pitch: 1.3 }); } };
}
def('placers', 'breaks', { dressed: true, anywhere: true, place(L0, R) {
  const S = TRS_of(L0), rich = mayPlace('chests');   // (in a race, a clip or a moment they break and are empty: nothing of the game's numbers moves)
  for (const p of L0.props) { const B = TRS_BREAKS[p.name], q = R(); if (!B || p.hidden || p.z > 0) continue; const o = TUNE.breakLoot; S.breaks.push(addThing(L0, TRS_fragile(p, !rich ? null : B.coins || q < o * .62 ? 'coin' /* not words */ : q < o * .94 ? 'mote' /* not words */ : q < o ? 'flask' /* not words */ : null))); }
} });

/* ---------- the camp's fire ----------
 * st: 0 cold ashes, 1 it burns, 2 burnt low, once everybody has had his rest and nobody sits by it. fed: who has (TRS_who) */
function TRS_fire(p, lit) {
  return { kind: 'TRS_fire' /* not words */, x: p.x, y: p.y, r: 6, top: 8, solid: false, hittable: false, keep: true, p, st: lit ? 1 : 0, fed: [], t: 0, flare: 0, update(dt) { this.t += dt; this.flare = Math.max(0, this.flare - dt * .7); if (this.st === 1 && ED.net !== 'client' && this.fed.length && ED.heroes.every(q => q.dead || this.fed.includes(TRS_who(q))) && !ED.heroes.some(q => q.act && q.act.atUse === this.use)) this.st = 2; if (this.st) TRS_quiet(() => { if (Math.random() < dt * (this.st === 1 ? 3 + 26 * this.flare : 1)) P.add({ kind: 'ember', x: this.x + TRS_r(-3, 3), y: this.y + TRS_r(-3, 3), z: 5, vx: TRS_r(-6, 6), vy: TRS_r(-6, 6), vz: TRS_r(16, 40), drag: .6, max: 1.2, color: '#ffa04a' }); }); },
    draw(r) { const o = this.p.so || {}, f = this.flare; r.shape(this.st === 1 ? 'ed:campfire' : 'ed:ashes', this.x, this.y, 0, { facing: o.facing, scale: o.scale, mats: o.mats, light: true }); if (this.st === 2) TRS_embers(this, r); if (f > 0) { L.add(this.x, this.y, 12, 90, .9 * f, { color: '#ffa04a' }); r.queue(this.x, this.y, 3, g => { const [x, y] = r.w(this.x, this.y, 5), zm = r.view.zoom || 1; px.glow(g, 1); r.glowDisc(g, x, y, (9 + 2 * Math.sin(game.time * 13)) * zm, '#ffa03a', .16 * f); }, { emissive: foeGlowSeen(this.x, this.y, 6), bias: .04 }); } } };
}
/** a fire burnt low: a small flame over what glows */
function TRS_embers(t, r) { const u = .6 + .4 * Math.sin(game.time * 1.9 + t.x); L.add(t.x, t.y, 5, 30, .4 * u, { color: '#ff6a2a' }); r.queue(t.x, t.y, 1, g => { const [x, y] = r.w(t.x, t.y, 2.5), zm = r.view.zoom || 1; px.glow(g, 1); r.glowDisc(g, x, y, 5 * zm, '#ff5a1a', .2 * u); px.rect(g, x - 2, y, 2, 1, '#ff9a4a'); px.rect(g, x + 1, y - 1, 1, 1, '#ffd070'); const T = game.real * 8 + t.x, tip = x + Math.sin(T) * zm * .6, H = (4 + 1.2 * Math.sin(T * 1.7)) * zm; px.poly(g, [[x - 1.8 * zm, y], [tip, y - H], [x + 1.8 * zm, y]], '#ff7a2a'); px.poly(g, [[x - zm, y], [tip, y - H * .55], [x + zm, y]], '#ffd060'); }, { emissive: foeGlowSeen(t.x, t.y, 4), bias: .04 }); }
/** a cold one catches */
function TRS_light(t) { if (t.st) return; t.st = 1; t.flare = 1; TRS_quiet(() => { P.fire(t.x, t.y, 4, 6, { size: 3, speed: 24 }); P.ring(t.x, t.y, 3, 26, '#ffa04a', .4); P.sparks(t.x, t.y, 6, 10); }); sfxAt('hnd_fire', t); }
/** hero h has had his rest at it */
function TRS_fed(h, t, gave) { const w = TRS_who(h); if (gave && !t.fed.includes(w)) t.fed.push(w); }
/** hero h goes down by fire t (the use's press): on his heels, hands out; a cold one catches from his spark first; his life and his flasks come back within a second, once a fire; and if nothing calls
 *  him he sits there till something does */
const TRS_REST = { down: .2, spark: .5, fill: 1, up: .24 };
function TRS_rest(h, t, u) {
  MOV.applied = true; const a = angTo(h, t), S = TRS_REST, hp0 = h.hp, po0 = h.potions, dry = !!TRS_boon(h, 'cinder'), lacks = h.hp < h.maxHp - .5 || (!dry && h.potions < h.maxPotions), full = h.hp + (h.maxHp - h.hp) * TUNE.fireHeal, flasks = dry ? h.potions : h.potions + Math.round((h.maxPotions - h.potions) * TUNE.fireHeal); let beat = 'down', q = 0, struck = 0, rested = false, mended = 0; sfxAt('hnd_kneel', h, { vol: .5 });
  return startAction(h, { name: 'TRS_rest' /* not words */, atUse: u, cancel: true, frail: true, moveK: 0, face: a, rig: { fireside: .001 },
    update(dt) {
      this.t += dt; q += dt; h.vx = h.vy = 0; const go = MOV_stick(h), called = Math.hypot(go[0], go[1]) > .3;
      if (beat === 'down') { this.rig = { fireside: Math.min(.2, .001 + q / S.down * .2) }; if (q >= S.down) { beat = t.st ? 'fill' : 'spark'; q = 0; } }
      else if (beat === 'spark') { this.rig = { fireside: .2 + .1 * Math.abs(Math.sin(q * 12)) }; if (q > .12 + struck * .16 && struck < 2) { struck++; asWorld(() => { TRS_quiet(() => P.sparks(t.x, t.y, 5, 6, null, { color: '#ffd36a' })); sfxAt('hnd_blade_stone', t, { vol: .4, pitch: 1.6 }); }, u); } if (q >= S.spark) { asWorld(() => TRS_light(t), u); beat = 'fill'; q = 0; } }
      else if (beat === 'fill') {
        const k = Math.min(1, q / S.fill); this.rig = { fireside: .3 + .48 * k }; t.flare = Math.max(t.flare, .45 + .2 * Math.sin(q * 20));
        if (lacks && ED.net !== 'client') { const e = E.ease.inOut(k); h.hp = Math.max(h.hp, Math.min(h.maxHp, hp0 + (full - hp0) * e)); const n = po0 + Math.floor((flasks - po0) * k + 1e-6); if (n > h.potions) { h.potions = n; sfxAt('pickup', h, { vol: .5 }); } }
        if (lacks) TRS_quiet(() => { if (Math.random() < dt * 34) P.add({ kind: 'ember', x: t.x, y: t.y, z: 8, vx: (h.x - t.x) * 1.5 + TRS_r(-6, 6), vy: (h.y - t.y) * 1.5 + TRS_r(-6, 6), vz: TRS_r(10, 34), drag: .4, max: .6, color: Math.random() < .5 ? '#ffb060' : '#ff6a7a' }); });
        if (k >= 1) { mended = lacks ? clamp((h.hp - hp0) / h.maxHp, 0, 1) : 0; asWorld(() => TRS_fed(h, t, lacks), u); rested = true; if (lacks) { padSfx('heal'); TRS_quiet(() => { P.ring(h.x, h.y, 2, 22, '#ffb060', .4); P.glints(h.x, h.y, 14, 8, '#ffd090', 14); }); } beat = called ? 'up' : 'sit'; q = 0; }
      } else if (beat === 'sit') { this.rig = { sit: true, fireside: .54 + .2 * Math.sin(q * 1.1) }; this.free = true; this.moveCancel = false; t.flare = Math.max(t.flare, .25); if (called) { beat = 'up'; q = 0; } }
      else { this.rig = { fireside: Math.min(1, .8 + q / S.up * .2) }; this.free = true; this.moveCancel = q > .1; return q < S.up; }
      return true;
    }, end() { if (rested) handsEvent('rested', { h, what: 'fire', k: mended, thing: t }); } });
}
/** a fire that hero h, who has stood still for t seconds, sits down by of himself: at once where a friend rests at it, after a while where nobody does; or null (24-moves.js, his idling: a pose, and nothing in
 *  play) */
function TRS_beside(h, t) { const S = ED.L && ED.L.TRS; if (!S) return null; for (const f of S.fires) { const d = Math.hypot(f.x - h.x, f.y - h.y); if (f.st && d < 44 && d > 9 && (ED.heroes.some(q => q !== h && q.act && q.act.atUse === f.use) || (t > 5 && d < 28))) return f; } return null; }
const TRS_fireUse = t => ({ thing: t, r: 11, many: true, can: h => t.st < 2 && !t.fed.includes(TRS_who(h)), text: () => TX(t.st ? 'treasure.prompt.fire' : 'treasure.prompt.ashes'), verb: () => TX('treasure.verb.rest'), press: h => { TRS_rest(h, t, t.use); return true; } });
def('placers', 'fires', { dressed: true, place(L0) { const S = TRS_of(L0); for (const p of L0.props) { if ((p.name !== 'ed:campfire' && p.name !== 'ed:ashes') || p.hidden || p.z > 0) continue; p.hidden = true; const t = addThing(L0, TRS_fire(p, p.name === 'ed:campfire')); S.fires.push(t); addUse(L0, TRS_fireUse(t)); } } });

/* ---------- a great find ----------
 * The first legendary or unique he takes in a depth, with no foe on him, goes up over his head in both hands. He may walk on under it, and whatever he presses ends it */
const TRS_FIND = { up: .15, held: .9, down: .16 };
BUS.on('pickup', ({ item, h }) => {
  if (!item || item.rarity < 3 || !h || h.dead || h.act || !ED.L || ED.mode !== 'level' || !mayPlace('trophy') || !(HND_hand(h) || h.bot.show) || inFight(h)) return; const S = TRS_of(ED.L), who = S.raised || (S.raised = []); if (who.includes(TRS_who(h))) return; who.push(TRS_who(h)); TRS_raise(h, item);
}, 'global');
function TRS_raise(h, item) {
  const F = TRS_FIND, all = F.up + F.held + F.down; MOV.applied = true; TRS_cardOff(h.x, h.y); if (ED.net !== 'client') TRS_glory(h, { name: item.name, rarity: item.rarity, base: item.base, slot: item.slot, el: item.el, look: item.look, icon: item.icon, uid: item.uid });
  return startAction(h, { name: 'TRS_find' /* not words */, cancel: true, free: true, moveCancel: false, moveK: 1, face: null, rig: { carryTrophy: .01, expr: 'happy' },
    update(dt) { this.t += dt; const t = this.t, k = Math.min(1, t / F.up, (all - t) / F.down); this.rig = { carryTrophy: clamp(k, .01, 1), expr: 'happy' }; return t < all; } });
}
/** the thing over his head in its own light, and its name (one of NET_MAKERS: every copy draws it over that hero, for as long as his arms are up) */
function TRS_glory(h, it) {
  const c = RARITY[it.rarity].color, all = TRS_FIND.up + TRS_FIND.held; let off = 0; sfxAt('chime', h, { pitch: it.rarity === 4 ? .75 : 1, vol: .6 }); TRS_quiet(() => { P.ring(h.x, h.y, 4, 30, c, .45); P.glints(h.x, h.y, 34, 9, c, 18); });
  FX.visual(all + .3, (r, u, f) => {
    const k = E.ease.outBack(clamp(f.t / .2, 0, 1)) * (1 - clamp(off / .16, 0, 1)); if (k <= .02 || h.dead) return; const H = h.rig && h.rig.hand ? ['L', 'R'].map(q => h.rig.hand(q)) : null, hi = H && H.every(q => q && isFinite(q[2])) ? (H[0][2] + H[1][2]) / 2 : (h.z || 0) + (h.head || 26) + 4, x = h.x, y = h.y, z = hi + 8; L.add(x, y, z, 70, .8 * k, { color: c });
    r.queue(x, y, z, g => { const [a, b] = r.w(x, y, z), zm = r.view.zoom || 1; px.glow(g, 1); for (let i = 0; i < 10; i++) { const w = i / 10 * TAU + game.time * .6, l = (i % 2 ? 13 : 20) * zm * k, W = .075, l0 = 7 * zm; px.blend(g, (i % 2 ? .22 : .34) * k, 'add', () => px.poly(g, [[a + Math.cos(w - .05) * l0, b + Math.sin(w - .05) * l0], [a + Math.cos(w - W) * l, b + Math.sin(w - W) * l], [a + Math.cos(w + W) * l, b + Math.sin(w + W) * l], [a + Math.cos(w + .05) * l0, b + Math.sin(w + .05) * l0]], c)); } r.glowDisc(g, a, b, 8 * zm * k, c, .16); if (k > .35) drawItemIconEx(g, it, Math.round(a - 8), Math.round(b - 8), 1, { anim: false }); }, { emissive: true, bias: 1.2 });
    r.overlay(g => { const [a, b] = r.w(x, y, h.z || 0); E.font.text(g, it.name, a, b + 5, c, { align: 'center', outline: '#0b0814', alpha: k }); });
  }, (f, dt) => { const up = h.rigState && (h.rigState.carryTrophy > .05); if (f.t > .3 && !up) off += dt; });
}

/** what is found of a depth's treasure, for the line at its end: how many of its chests, and the vaults whose wall still stands (48-rooms.js), or whoever has every chest would think he has seen it all; '' where it had neither */
function TRS_tally(L0) {
  const S = L0 && L0.TRS, shut = ((L0 && L0.RMS) || []).filter(q => q.wall && !q.wall.st).length, more = s => '  •  ' + CAPS(s);
  return (S && S.all ? more(TX('treasure.tally', { found: NUM(S.open), all: NUM(S.all) })) : '') + (shut ? more(TX('treasure.vault', { count: shut })) : '');
}
/** a show's autopilot (93-autopilot.js) walks up to one with irons on it, when nobody is about, and strikes them off: every use it is offered it presses by itself */
def('shows', 'chests', { step(h, I, B, dt) {
  const L0 = ED.L, S = L0 && L0.TRS; if (!S || (h.act && !h.act.free && !(h.act.cancel === 'skill')) || h.dodgeT > 0 || ED.foes.some(m => m.alive && !m.dormant && Math.hypot(m.x - h.x, m.y - h.y) < 60)) return false;
  let t = null, bd = 90; for (const q of S.chests) { const d = Math.hypot(q.x - h.x, q.y - h.y); if (!q.st && q.bars > 0 && TRS_kind(q).bars && !(q.TRS_tired > 8) && d < bd && L0.map.los(h.x, h.y, q.x, q.y)) { bd = d; t = q; } } if (!t) return false;
  t.TRS_tired = (t.TRS_tired || 0) + dt; const a = angTo(h, t); I.aimAt = [t.x, t.y]; I.worldMove = bd > t.r + 13 ? [Math.cos(a), Math.sin(a)] : [0, 0]; if (bd < t.r + 20) I.press('s0'); B.stuck = 0; return true;
} });

/* ---------- for a shared world (17-hands.js, 5) ---------- */
netFile({
  local: { thing: ['lid', 'lidV'] },   // (the lid's swing)
  things: {
    TRS_chest: { read: t => [t.st, t.bars, t.by ? TRS_who(t.by) : -1, Math.round((t.ang || 0) * 10) / 10, (t.st === 2 && t.blown) || (t.st === 1 && t.lifted) ? 1 : 0], put(t, r) {
      const h = ED.heroes.find(q => TRS_who(q) === r[2]) || (PTY.all || []).find(q => TRS_who(q) === r[2]) || null; if (r[1] < t.bars && !t.st && !r[0]) { t.bars = r[1]; TRS_ironed(t, r[3] || 0); }
      if (r[0] === t.st) return; if (t.st === 1 && r[0] === 2) TRS_smash(t, r[3] || 0); else if (!t.st && (r[0] === 1 || r[0] === 2)) { if (r[0] === 1 && t.bars > 0) TRS_ironed(t, r[3] || 0); TRS_open(t, h, r[0] === 1 ? r[4] ? 'lifted' : 'hand' : r[4] ? 'blast' : 'split', r[3] || 0); } else if (!t.st && r[0] === 3) { t.st = 3; t.by = h; t.hittable = false; t.mapColor = null; t.chew = 0; TRS_of(ED.L).open++; } else if (r[0] === 4) { if (!t.st) TRS_of(ED.L).open++; t.st = 4; t.solid = t.hittable = false; t.mapColor = null; }
    } },
    TRS_break: { read: () => 0, put() {}, gone(t) { if (!t.p.hidden) { t.dead = t.p.hidden = true; TRS_burst(t, null); } } },
    TRS_fire: { read: t => [t.st, t.fed], put(t, r) { if (r[0] === 1 && !t.st) TRS_light(t); t.st = r[0]; t.fed = Array.isArray(r[1]) ? r[1] : []; } },
    TRS_altar: { read: t => [t.took], put(t, r) { const n = Array.isArray(r[0]) ? r[0] : []; if (n.length > t.took.length) { t.lit = 1; if (TRS_BOONS[t.boon].once) TRS_BOONS[t.boon].take(null, null, ED.L); } t.took = n; } }
  },
  alone: { TRS_pieces: true, TRS_stain: true },   // (each copy makes its own as it hears of what burst: TRS_opened, TRS_burst, TRS_ironed, TRS_smash, TRS_mawBursts)
  makers: { TRS_cracks: [() => TRS_cracks, f => { TRS_cracks = f; }], TRS_upFrom: [() => TRS_upFrom, f => { TRS_upFrom = f; }], TRS_startled: [() => TRS_startled, f => { TRS_startled = f; }], TRS_spilt: [() => TRS_spilt, f => { TRS_spilt = f; }], TRS_mote: [() => TRS_mote, f => { TRS_mote = f; }], TRS_glory: [() => TRS_glory, f => { TRS_glory = f; }],
    TRS_blast: [() => TRS_blast, f => { TRS_blast = f; }], TRS_sip: [() => TRS_sip, f => { TRS_sip = f; }], TRS_kindle: [() => TRS_kindle, f => { TRS_kindle = f; }] }
});
/** a chest of ours put into the level in play: for the tests, a scene, the Gallery */
function TRS_putChest(x, y, what = 'plain', facing = Math.PI / 2, size = 1) { const L0 = ED.L, S = TRS_of(L0), t = addThing(L0, TRS_chest(x, y, what, facing, size)); S.chests.push(t); S.all++; addUse(L0, TRS_lidUse(t)); return t; }
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edTreasure = { KINDS: TRS_KINDS, BREAKS: TRS_BREAKS, of: TRS_of, put: TRS_putChest, struck: TRS_struck, open: TRS_open, way: TRS_way, tally: TRS_tally, pieces: TRS_pieces, live: TRS_live, quiet: TRS_quiet, through: TRS_through, fragile: TRS_fragile, burst: TRS_burst, free: TRS_room, eye: TRS_eye, behind: TRS_behind, tug: TRS_tug };
