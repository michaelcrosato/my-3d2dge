/* ---------- the world: the map from the plan, its floor and walls, the stations, the signs (A2; A3 dresses it as
 * Emberdeep's Rune Hall, 05-look.js; A4 the wings: the mannequin, the signs' lines, the far walls standing) ----------
 * The rooms, doors and slots are the plan's (10-plan.js): every cell outside them is void, drawn in the background's
 * color and walked by nobody. The floor and walls are the stress test's rune hall (src/stress.game.js:43-66): its
 * stones, its rune circle, its moss and its wall, type 1, cut down to 7 where the hall's floor lies behind it, away
 * from the camera (map.isFront: the void behind a far wall is no floor, so the far walls stand in every view);
 * the Hall's pillars are Emberdeep's, type 2. Its four braziers burn from the first frame, embers rising from them;
 * ash drifts down over the Gate and the road; the lights are 25-lights.js's */
const P = plan(PLAY.labs ? PLAY.labs.data : { sections: [] }, PLAY.labs ? PLAY.labs.cards : []);
const PAL = { stones: ['#4b4559', '#554f64', '#433e51', '#5d566c'].map(E.hex), mortar: E.hex('#221e2b'), hi: E.hex('#6f6782'), lo: E.hex('#322d3e'), speck: E.hex('#2a2634') };
const RUNE = [...E.hex('#2f7f82'), .45], RUNE_HI = [...E.hex('#6fd6cc'), 1], VOID = E.hex(BG);
const WALLS = { 1: { h: 46, cut: true, cutH: 7, top: '#57506a', side: '#3d3750', line: '#2a2538', course: 8 }, 2: PILLAR_WALL };
/** is the cell inside the Rune Hall (its walls included)? */
const inHall = (cx, cy) => cx >= HALL.x0 && cx <= HALL.x1 && cy >= HALL.y0 && cy <= HALL.y1;
/** is the cell void (outside every room, door and wall)? */
const isVoid = (cx, cy) => cx < 0 || cy < 0 || cx >= P.w || cy >= P.h || (!P.floor[cy * P.w + cx] && !P.cells[cy * P.w + cx]);
const C0 = at(CIRCLE.cx, CIRCLE.cy);
/** the fires whose glow a phone's floor holds (05-look.js glowTex): the braziers, and the Gate's fire, stronger */
const FIRES = P.braziers.map(b => [b.x, b.y, 1]).concat(P.gate ? [[P.placeOf[P.gate].px, P.placeOf[P.gate].py + 4, 1.4]] : []);
/** the cells with a wall of type 1 beside them (where the moss grows), 1 each */
const BY_WALL = P.cells.map((_, i) => { const cx = i % P.w, cy = (i - cx) / P.w; return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([ox, oy]) => { const x = cx + ox, y = cy + oy; return x >= 0 && y >= 0 && x < P.w && y < P.h && P.cells[y * P.w + x] === 1; }) ? 1 : 0; });
/** the floor's color at a world point: the stress test's flagstones, moss beside the walls, and in the Hall its rune
 *  circle (its rings, spokes and glyphs); unlit, the fires' and the circle's glow over it (D131) */
function floorTex(x, y) {
  const c = floorBase(x, y);
  return lit() || c === VOID ? c : glowTex(c, x, y, FIRES, C0);
}
function floorBase(x, y) {
  const cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (isVoid(cx, cy)) return VOID;
  if (inHall(cx, cy)) {
    const dx = x - C0.x, dy = y - C0.y, d = Math.hypot(dx, dy);
    if (Math.abs(d - 54) < .8 || Math.abs(d - 43) < .6) return RUNE;
    if (d > 43 && d < 54) {
      const a = (Math.atan2(dy, dx) / (2 * Math.PI) + 1) * 16, k = a % 1;
      if (k < .05) return RUNE;
      if (Math.abs(d - 48.5) < 2 && E.hash2(Math.floor(a), Math.floor(d * .5)) > .35 && ((Math.floor(x) + Math.floor(y)) & 1)) return RUNE_HI;
    }
    if (d < 3) return RUNE_HI;
  }
  if (BY_WALL[cy * P.w + cx] && E.noise2(x * .13, y * .13) > .55) return MOSS[E.hash2(x | 0, y | 0) < .5 ? 0 : 1];   // (Emberdeep's moss: 05-look.js MOSS)
  return E.tex.flagstone(x, y, PAL);
}
const map = new E.TileMap({ w: P.w, h: P.h, tile: T, cells: P.cells, blocked: P.blocked, types: WALLS, floorTex, chunks: true });   // (chunks: past 128 x 128 cells only, by default)
game.cam.bounds = v => map.bounds(v);
// a wall cut down only where the hall's own floor lies behind it, away from the camera: the engine's test (engine
// TileMap.isFront) with the void read as no floor. The engine reads cell 0 behind a wall as floor, and the void is cell
// 0 too (10-plan.js), so left to it every far wall with void behind it would be cut (the Hall's north wall among them)
map.isFront = (cx, cy, v) => {
  if (!map.cutaway || v.isTop || v.pitchDeg > 75) return false;
  const t = map.types[map.cell(cx, cy)]; if (!t || !t.cut) return false;
  const bx = -Math.round(v.fx), by = -Math.round(v.fy), floor = (x, y) => map.cell(x, y) === 0 && !isVoid(x, y);
  return !!((bx && floor(cx + bx, cy)) || (by && floor(cx, cy + by)));
};
/** can the Wanderer stand on the cell: floor, inside the map, with nothing on it? */
const walkable = (cx, cy) => cx >= 0 && cy >= 0 && cx < P.w && cy < P.h && !P.blocked[cy * P.w + cx] && !P.cells[cy * P.w + cx];

/* ---------- the words on the floor: the signs and the stations' names ---------- */
/** a section of the list by its id (labs.json, as the list's script read it) */
const sectionOf = id => (PLAY.labs ? PLAY.labs.data.sections : []).find(S => S.id === id) || null;
/** a section's title, as its labs.* line */
const sectionTitle = id => { const S = sectionOf(id); return S ? say('labs.section.' + S.id + '.title', null, S.title) : ''; };
/** a wing's name */
const WING_EN = { board: 'The Notice Board', road: 'The road', forge: 'The Forge', vault: 'The Vault', workshop: 'The Workshop', annex: 'The Annex', hall: 'The Rune Hall' };
const wingName = w => say('front.wing.' + w, null, WING_EN[w]);
/** a sign's words: its section's title (the road's, a section's in the Annex), else its wing's name */
const signWords = s => s.section ? sectionTitle(s.section) : wingName(s.wing);
/** what lives in a wing, beneath its name on its sign: the road's, the Forge's, the Vault's and the Workshop's (the
 *  Annex's signs name their sections) */
const SIGN_EN = { road: 'Every game that led to Emberdeep', forge: 'The kits, 2D on the anvil and 3D through the gate, and the tools', vault: 'Each rift is a 3D slice: the same game API over a real 3D world', workshop: 'The tools the engine is made with, and prototypes still being judged' };
const signLine = s => SIGN_EN[s.wing] ? say('front.wing.' + s.wing + '.line', null, SIGN_EN[s.wing]) : '';
/** a sign's words drawn over it: its name, and beneath it its line wrapped to 160 px (E.font.wrap), dimmer; the block
 *  stands on the sign's top (its z 26), so the words never cover the sign */
function signText(r, s) {
  const x = (s.cx + .5) * T, y = (s.cy + .5) * T, name = signWords(s), line = signLine(s), F = E.font;
  r.overlay(g => {
    const [sx, sy] = r.w(x, y, 26), rows = line ? F.wrap(line, 160).length : 0, top = sy - 2 - F.height(1) - (rows ? 3 + F.height(rows) : 0);
    const h = F.text(g, name, sx, top, '#f1e4c8', { align: 'center', shadow: BG, outline: false }).h;
    if (line) F.text(g, line, sx, top + h + 3, '#bfb194', { align: 'center', wrap: 160, shadow: BG, outline: false });
  });
}
/** a station's line id stem: labs.<section>.<slug> (tools/lines.mjs labsLines) */
const lineOf = s => 'labs.' + s.section + '.' + s.slug;
/** a station's title, as its labs.* line; the Board's, the waystone's and Ilsa's, theirs */
const titleOf = p => p.key === 'board' ? sectionTitle('check') : p.key === 'waystone' ? say('front.waystone', null, 'The waystone') : p.key === 'ilsa' ? say('front.ilsa.name', null, 'Ilsa') : say(lineOf(p) + '.title', null, p.entry.title);

/* ---------- the stations: each a thing on its cell, its ring on the floor before it, the near one's name above it, and
 * a ! over each with a note still to try (A3 dressed them: the Gate's fire, the anvils' hearths, the rifts' motes,
 * the benches' crates, the scaffolds' planks; A4 the mannequin and the scaffolds' small signs, A6 the rest; every one is
 * picked by a click or a tap: pick) ---------- */
/** a hearth beside an anvil: a stone box, its coals glowing on game time (a phase of its own, from its place) */
function hearth(r, x, y, k) {
  const t = game.time + x * .07 + y * .05, f = flicker(t);
  r.queue(x, y, 0, g => r.box(g, x - 3 * k, y - 3 * k, 0, x + 3 * k, y + 3 * k, 4 * k, '#4a4256', '#2e2838'));
  r.queue(x, y, 4 * k, g => { E.px.glow(g, 1); E.px.poly(g, r.groundPts(x, y, 2.4 * k, 10, 4 * k + .2), f > .92 ? '#ffb347' : '#ff7a2a'); const [sx, sy] = r.w(x, y, 4 * k + 1); r.glowDisc(g, sx, sy, 7 * k * f, BRAZIER.color, .14); }, { emissive: true, bias: .002 });
}
/** three motes drifting round a rift, on game time */
function motes(r, x, y) {
  const t = game.time + x * .03;
  for (let k = 0; k < 3; k++) {
    const a = t * 1.3 + k * 2.09, mx = x + Math.cos(a) * 9, my = y + Math.sin(a) * 9, mz = 9 + Math.sin(t * 2 + k * 1.7) * 5;
    r.queue(mx, my, mz, g => { const [sx, sy] = r.w(mx, my, mz); E.px.glow(g, 1); E.px.rect(g, Math.round(sx), Math.round(sy), 1, 1, k ? '#bff6ff' : '#6ad8f0'); r.glowDisc(g, sx, sy, 2.5, '#6ad8f0', .18); }, { emissive: true });
  }
}
const PROP = {
  board: (r, p) => r.prop('sign', p.px, p.py, 0, { size: 1.6, pick: p.key }), waystone: (r, p) => r.prop('crystal', p.px, p.py, 0, { size: 1.5, color: '#6fd6cc', pick: p.key }),
  gate: (r, p) => { const t = game.time + 4.1, k = gateSize(); queueGate(r, p, t, p.key, k); fireHalo(r, p.px, p.py + 1, 18, t, 22 * k); },   // (its fire grows with the toys: 60-toys.js)
  milestone: (r, p) => r.prop('pillar', p.px, p.py, 0, { size: .5, pick: p.key }),
  anvil: (r, p) => { r.shape('anvil', p.px, p.py, 0, { pick: p.key }); hearth(r, p.px + 6, p.py - 6, 1); }, great: (r, p) => { r.shape('anvil', p.px, p.py, 0, { scale: 1.6, pick: p.key }); hearth(r, p.px + 8, p.py - 9, 1.5); },
  rift: (r, p) => { r.prop('crystal', p.px, p.py, 0, { pick: p.key }); motes(r, p.px, p.py); }, fargate: (r, p) => r.prop('door', p.px, p.py, 0, { size: 1.6, pick: p.key }),
  bench: (r, p) => { r.shape('table', p.px, p.py, 0, { pick: p.key }); r.shape('crate', p.px + 2, p.py - 1, 9, { scale: .45 }); },
  scaffold: (r, p) => { r.shape('fence', p.px, p.py, 0, { pick: p.key }); r.queue(p.px, p.py, 11, g => { r.box(g, p.px - 9, p.py - 2, 11, p.px + 9, p.py + 2, 12.5, '#b08a5a', '#7a5a3a'); r.box(g, p.px - 7, p.py - 2, 13.5, p.px + 6, p.py + 2, 15, '#a07a4a', '#6a4a2a'); }); r.prop('sign', p.px + 7, p.py + 5, 0, { size: .7, pick: p.key }); },   // (the small sign: its question, the tip on its ring, 99-start.js hudFor)
  plinth: (r, p) => r.shape('crate', p.px, p.py, 0, { pick: p.key }), ilsa: r => drawIlsa(r),   // (her figure: 30-hero.js)
  mannequin: (r, p) => drawMannequin(r, p)
};
/** how tall each thing stands (world units, about): its ! and its name just above it, so each reads as its own */
const TALL = { board: 24, waystone: 24, gate: 52, milestone: 20, anvil: 12, great: 19, rift: 20, fargate: 32, bench: 12, scaffold: 16, plinth: 14, ilsa: 32, mannequin: 30 };
/* ---------- the pages' own pieces (v0.117.0, the owner's word: a thing for each, not a pole): the road's milestones and
 * the Tools each drawn as what its page is, by its page id; a page the hall doesn't know keeps its kind's (a pillar, a
 * bench). Still parts are the engine's shapes as data (E.SHAPES, docs/ASSETS.md); what moves runs on game time ---------- */
E.SHAPES.front_steps = { about: 'three platforms stepping up, a pole on the top one', mats: { b: 'sandstone', w: 'walnut' },
  parts: [['box','b',[-9,0,0],[7,9,6]], ['box','b',[0,0,0],[7,9,12]], ['box','b',[9,0,0],[7,9,18]], ['box','w',[10,0,18],[1,1,15]]] };
E.SHAPES.front_well = { about: 'a stone well of embers, a beam over it', mats: { s: 'stone', w: 'walnut', f: 'flame' }, flames: [[0,0,6,9,7]],
  parts: [['lathe','s',[0,0,0],[[9,0],[9,8],[6.5,8],[6.5,2]]], ['cyl','f',[0,0,0],7,6], ['mirror','x',['box','w',[8,0,8],[1.5,1.5,13]]], ['box','w',[0,0,20],[18,1.5,1.5]]] };
E.SHAPES.front_camera = { about: 'a box camera on a tripod', mats: { l: 'walnut', c: 'oak', m: 'iron', g: '#2a3450 glow=0' },
  parts: [['ring',3,5,['box','l',[0,0,0],[1.5,1.5,20],{rot:[0,-12,0]}]], ['box','m',[0,0,19],[4,4,2]], ['box','c',[0,0,21],[9,10,8]],
    ['prism','m',[0,6.5,25],[[-1.5,-3],[1.5,-3],[3,-1.5],[3,1.5],[1.5,3],[-1.5,3],[-3,1.5],[-3,-1.5]],3,{axis:'y'}], ['prism','g',[0,8.2,25],[[-1,-2],[1,-2],[2,-1],[2,1],[1,2],[-1,2],[-2,1],[-2,-1]],.6,{axis:'y'}]] };
E.SHAPES.front_load = { about: 'a heap of crates and barrels', parts: [['use','crate',[-7.5,1,0],{scale:.9}], ['use','crate',[7,-2,0],{scale:.9,rot:12}],
  ['use','barrel',[1,10,0],{scale:.8}], ['use','crate',[0,-1,12.6],{scale:.8,rot:24}], ['use','barrel',[0,-1,23.8],{scale:.6}]] };
E.SHAPES.front_shelf = { about: 'an open shelf of sample things', mats: { w: 'walnut' },
  parts: [['box','w',[0,-3.5,0],[22,1,30]], ['mirror','x',['box','w',[10.5,0,0],[1.5,8,30]]], ['row',4,[0,0,9.5],['box','w',[0,0,13.5],[20,8,1.5]]],
    ['use','crate',[-4.5,0,1.5],{scale:.5}], ['use','barrel',[4.5,0,1.5],{scale:.5}], ['use','pot',[-4.5,0,11],{scale:.7}], ['use','crystal',[4.5,0,11],{h:8,seed:3}],
    ['use','chest',[-4,0,20.5],{scale:.5}], ['use','jar',[5,0,20.5],{scale:.7}]] };
E.SHAPES.front_stage = { about: 'a motion-capture stage, a camera on each corner post', mats: { s: 'slate', p: 'iron', r: '#ff5a46 glow=1' },
  parts: [['box','s',[0,0,0],[22,18,1.5]], ['mirror','xy',['box','p',[10,8,1.5],[1,1,17]]], ['mirror','xy',['box','p',[10,8,18.5],[2.5,2.5,2.5]]], ['mirror','xy',['box','r',[10,8,21],[1.2,1.2,1]]]] };
/** Scarfrunner's scarf: a red strip from the pole's top, its wave running down it (on game time) */
function scarf(r, x, y, z, t) {
  r.queue(x, y, z, g => {
    const a = [], b = [];
    for (let i = 0; i <= 6; i++) { const u = i / 6, w = Math.sin(t * 7 - i * .9) * 2.4 * u, X = x - u * 15, Y = y + w * .5, Z = z - u * 3 + w; a.push(r.w(X, Y, Z)); b.push(r.w(X, Y, Z - 2.8 + u)); }
    E.px.poly(g, a.concat(b.reverse()), '#d8402a');
  });
}
/** sparks rising off the Emberwell's fire, each fading from gold to red (on game time) */
function sparks(r, x, y, z, t) {
  for (let k = 0; k < 4; k++) {
    const u = (t * .6 + k / 4) % 1, sx = x + Math.sin(k * 2.3 + t * 1.7) * 3.5, sz = z + u * 24;
    r.queue(sx, y, sz, g => { const [a, b] = r.w(sx, y, sz); E.px.glow(g, 1); E.px.rect(g, Math.round(a), Math.round(b), 1, 1, u < .5 ? '#ffd36a' : '#ff7a2a'); }, { emissive: true });
  }
  r.queue(x, y, z, g => { const [a, b] = r.w(x, y, z); r.glowDisc(g, a, b, 11 * flicker(t), BRAZIER.color, .16); }, { emissive: true, bias: .002 });
}
/** a red lamp blinking twice a second (the Stress test's, over its heap) */
function blink(r, x, y, z, t) {
  if (t * 2 % 1 > .55) return;
  r.queue(x, y, z, g => { const [a, b] = r.w(x, y, z); E.px.glow(g, 1); E.px.rect(g, Math.round(a) - 1, Math.round(b) - 1, 2, 2, '#ff4a3a'); r.glowDisc(g, a, b, 6, '#ff4a3a', .25); }, { emissive: true });
}
/** the Mocap Lab's walker: fifteen glowing markers walking in place on the stage, as a capture sees a body (on game
 *  time; u along his facing, south-east, v across it) */
function walker(r, x, y, z, t) {
  const ph = t * 4.4, f = Math.SQRT1_2, bob = Math.abs(Math.sin(ph)) * .8, P = [], at = (u, v, h) => P.push([x + (u - v) * f, y + (u + v) * f, z + h + bob]);
  at(0, 0, 24.5);
  for (const k of [-1, 1]) {
    const s = ph + (k > 0 ? Math.PI : 0), a = Math.sin(s) * .5, kn = Math.max(0, Math.sin(s - 1.4)) * .9, b = -a * .8;
    const kx = Math.sin(a) * 6, kz = 12 - Math.cos(a) * 6, ax = kx + Math.sin(a - kn) * 6, az = Math.max(.5 - bob, kz - Math.cos(a - kn) * 6);
    const ex = Math.sin(b) * 4.5, ez = 20.5 - Math.cos(b) * 4.5;
    at(0, k * 2, 12); at(kx, k * 2.2, kz); at(ax, k * 2.2, az); at(0, k * 3.5, 20.5); at(ex, k * 3.9, ez); at(ex + Math.sin(b + .6) * 4, k * 4, ez - Math.cos(b + .6) * 4);
  }
  for (const [X, Y, Z] of P) r.queue(X, Y, Z, g => { const [a, b] = r.w(X, Y, Z); E.px.glow(g, 1); E.px.rect(g, Math.round(a), Math.round(b), 1, 1, '#eaffff'); r.glowDisc(g, a, b, 2.2, '#7ae0ff', .25); }, { emissive: true });
}
/** each piece by its page: [how tall it stands (as TALL), how it is drawn] */
const PIECES = {
  'scarfrunner-side': [35, (r, p) => { r.shape('front_steps', p.px, p.py, 0, { pick: p.key }); scarf(r, p.px + 10.5, p.py, 32.5, game.time + p.cx); }],
  arena: [26, (r, p) => { r.shape('front_well', p.px, p.py, 0, { pick: p.key }); sparks(r, p.px, p.py, 7, game.time + p.cx); }],
  'perspective-lab': [30, (r, p) => r.shape('front_camera', p.px, p.py, 0, { pick: p.key, facing: Math.PI / 4 })],
  'stress-test': [37, (r, p) => {
    r.shape('front_load', p.px, p.py, 0, { pick: p.key }); blink(r, p.px, p.py - 1, 35, game.time);
    for (const [dx, dy] of [[-11, 8], [10, 8], [-2, 13]]) r.prop('skull', p.px + dx, p.py + dy, 0, { pick: p.key });
  }],
  'asset-lab': [32, (r, p) => r.shape('front_shelf', p.px, p.py, 0, { pick: p.key, facing: Math.PI / 4 })],
  'mocap-lab': [29, (r, p) => { r.shape('front_stage', p.px, p.py, 0, { pick: p.key }); walker(r, p.px, p.py, 1.5, game.time); }]
};
/** a place's piece where its page has one, and how tall it stands */
const pieceOf = p => p.entry && PIECES[p.entry.page] || null;
const tallOf = p => { const L = pieceOf(p); return L ? L[0] : TALL[p.kind]; };
/* ---------- the Animation lab's mannequin (A4): a jointed wooden figure on a low stand, on its slot by the great anvil
 * (v0.116.0; an anvil's slot where the list has no 2D one file), a hearth beside it as an anvil has, facing its ring
 * and taking a pose in turn every 2.5 s of game time. Its rig is seeded (it draws nothing from Math.random) and
 * stepped in update (stepWorld), never in draw ---------- */
const MANNEQUIN = { poses: ['hips', 'cheer', 'guard', 'wave', 'cast', 'kneel'], every: 2.5, stand: 3, facing: Math.PI / 2,
  rig: { seed: 1, size: .9, hair: 'bald', weapon: null, outfit: 'shirt', sleeves: 'none', colors: { skin: '#dcb27a', cloth: '#cfa36a', pants: '#bf935c', boot: '#8a6a44', belt: '#8a6a44', eye: '#6a4a2c' } } };
/** the mannequin's place (null where the list has no Animation lab) and its body */
const MQ = P.places.find(p => p.kind === 'mannequin') || null, MQ_RIG = MQ && new E.Humanoid(JSON.parse(JSON.stringify(MANNEQUIN.rig)));
/** its pose this step: the next in turn every MANNEQUIN.every seconds of game time */
function stepMannequin(dt) {
  if (!MQ) return;
  const M = MANNEQUIN, pose = M.poses[Math.floor(game.time / M.every) % M.poses.length];
  MQ_RIG.update(dt, { x: MQ.px, y: MQ.py, z: M.stand, facing: M.facing, pose });
}
stepMannequin(0);
/** the mannequin on its stand, picked as its station (a click or a tap walks to its ring), and the slot's hearth */
function drawMannequin(r, p) {
  const k = MANNEQUIN.stand;
  r.queue(p.px, p.py, 0, g => r.box(g, p.px - 5, p.py - 5, 0, p.px + 5, p.py + 5, k, '#6a4a2e', '#4a3220'));
  r.shadow(p.px, p.py, 5, .4, undefined, k);
  r.actor(p.px, p.py, k, (g, ox, oy) => MQ_RIG.draw(g, ox, oy, r.view), { pick: p.key });
  hearth(r, p.px + 6, p.py - 6, 1);
}
/** the world's look each step: embers from the braziers (lit from the first frame), ash over the Gate and the road,
 *  at fixed rates (Math.random, in update only: a session replays them) */
function stepWorld(dt) {
  stepMannequin(dt);
  const PA = game.particles, B = P.braziers;
  if (B.length && Math.random() < dt * EMBERS.rate) {   // (src/emberdeep/90-scenes.js:224)
    const b = B[Math.floor(Math.random() * B.length)], s = EMBERS.spread, v = EMBERS.v;
    PA.add({ kind: 'ember', x: b.x + (Math.random() - .5) * s, y: b.y + (Math.random() - .5) * s, z: EMBERS.z, vx: (Math.random() - .5) * v, vy: (Math.random() - .5) * v, vz: EMBERS.vz[0] + Math.random() * EMBERS.vz[1], max: EMBERS.max, color: EMBERS.color });
  }
  for (const [x0, y0, x1, y1, rate] of ASH) if (Math.random() < dt * rate) {
    const z = 60 + Math.random() * 50, vz = 14 + Math.random() * 10, hot = Math.random() < .15;
    PA.add({ kind: hot ? 'ember' : 'bit', x: (x0 + Math.random() * (x1 - x0)) * T, y: (y0 + Math.random() * (y1 - y0)) * T, z, vx: 3 + (Math.random() - .5) * 8, vy: (Math.random() - .5) * 6, vz: -vz, max: z / vz + .4, color: hot ? '#ff8a40' : Math.random() < .5 ? '#d0c8c8' : '#a09898', size: 1 });
  }
}
/** where ash falls, in cells [x0, y0, x1, y1] (floor inside the walls), and how many flakes a second: the Gate's apse
 *  and the road (the engine's ash colours, game.weather's 'ash') */
const ASH = [[18, 1, 46, 13, 16], [30, 13, 35, 36, 7]];
function drawWorld(r) {
  map.drawFloor(r); map.queueWalls(r);
  const near = F.near(), marked = markedPlaces(), t = game.time, L = game.lights, on = L.enabled;
  r.decal(() => { for (const p of P.places) r.groundRing(p.x, p.y, 7, RUNE_COL.on, p.key === near ? .95 : .35); }, { emissive: .6 });   // (a CSS colour: RUNE_HI's fourth number is the floor's glow, which px.col reads as alpha 1 of 255)
  drawRunes(r); drawToys(r);   // (the runes and the toys: 60-toys.js)
  // the Hall's four braziers, lit from the first frame (05-look.js: Emberdeep's), and the rune light over the circle
  for (const b of P.braziers) {
    const bt = t + b.phase; queueBrazier(r, { x: b.x, y: b.y, t: bt, color: BRAZIER.color }); fireHalo(r, b.x, b.y, 14, bt);
    if (on && r.visible(b.x, b.y, 0, 200, 200, 200)) L.add(b.x, b.y, BRAZIER.z, BRAZIER.radius, BRAZIER.i * flicker(bt), { color: BRAZIER.color });
  }
  if (on) L.add(C0.x, C0.y, RUNE_LIGHT.z, RUNE_LIGHT.radius, RUNE_LIGHT.i(t), { color: RUNE_LIGHT.color });
  const gate = P.gate && P.placeOf[P.gate];
  const gk = gateSize();   // (the Gate's light grows with its fire: 60-toys.js)
  if (gate && on && r.visible(gate.px, gate.py, 0, 200, 200, 200)) L.add(gate.px, gate.py + 6, BRAZIER.z, BRAZIER.radius * gk, BRAZIER.i * flicker(t + 4.1) * (1 + (gk - 1) * .5), { color: BRAZIER.color });
  // the banners either side of the Gate, hung on the Hall's north wall behind it (v0.117.0; the apse's before)
  if (gate) for (const b of BANNERS) r.prop('banner', (gate.cx + b.dx + .5) * T, (HALL.y0 + 1) * T + 2, 14, { color: b.color, size: 1.4 });
  for (const p of P.places) {
    const L = pieceOf(p); (L ? L[1] : PROP[p.kind])(r, p);
    if (marked.has(p.key)) r.marker(p.px, p.py, tallOf(p), { label: '!', color: '#ffcc55', offscreen: false });
  }
  for (const s of P.signs) { r.prop('sign', (s.cx + .5) * T, (s.cy + .5) * T, 0, { size: 1.2 }); signText(r, s); }
  const p = near && P.placeOf[near]; if (p) r.textAt(p.px, p.py, tallOf(p) + (marked.has(p.key) ? 18 : 8), titleOf(p), '#fff3d6', { shadow: BG, outline: false });
}
