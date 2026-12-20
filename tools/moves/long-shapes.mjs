// What stands before a long solid and what stands behind it (engine/my-3d2dge.js: r.shape, section 21e, given the o of a
// solid shape, map.solid's, section 21g): a door's leaf, a run of fence, a cart or a log has no one point that sorts it,
// so it is drawn slab by slab along itself. Scripted with no browser, on a headless game that draws: every picture
// and every body is written down in the order it is drawn.
//   1. bodies all round a shape, each a body's radius from its footprint: whoever is before it is drawn over it and
//      whoever is behind it under it, his whole width, in the four ground views and the side view, at every turn of the
//      view and of the shape: a door's leaf, a run of fence of six lengths, a cart, a table, a bench, a log
//   2. all of them at once: a body at each end and one behind, with no word of where any of them stands
//   3. the slabs side by side are the picture: every column of it drawn once, none twice and none left out, and its
//      outline is the picture's own (no seam); its shadow too, where it stands on a height
//   4. what one point sorts is drawn as it was, in one piece, at the point it was placed: what is as wide as it is long,
//      however it is turned; a long one straight across the screen or straight along it; one given a bias is sorted whole by
//      it, and so is a long shape that is no solid
//   5. things on a long solid's top (a counter) are drawn over it, each over its own shadow, and a body before it over them
//   6. who sits in the middle of one (a bench, a boat) is drawn whole over it, or under it, as against the shape whole, and
//      whoever is before the seat over both
//   7. a long shape on a height: a fence on a terrace is drawn over the blocks under it, and sorts as on the floor
//   8. what stands on one and what is under one, by rays: each point of the picture shows what a camera sees there.
//      Three bodies side by side on a raft, one lying on it, a chest on a counter, a body on a crate on a raft, a jar on a
//      counter the game draws with an o of its own or with a flash, two bodies under a beam and one on it, and a bridge
//      from roof to roof with a body on it and one under
//   9. the order is the frame's own: the same whether a body is queued before the solid it stands on or after it, on the
//      first frame the solid is ever drawn, and on the frame a flash on it begins or ends
// Usage: node tools/moves/long-shapes.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const PI = Math.PI, R = 5, VIEWS = ['iso', 'threequarter', 'topdown', 'brawler', 'side'];
const post = { make: ({ n }) => [['row', n + 1, [16, 0, 0], ['box', 'oak', [0, 0, 0], [2, 2, 12]]], ['row', n, [16, 0, 0], ['box', 'oak', [8, 0, 8], [16, 1, 2]]]] };
E.SHAPES.lsFence = { params: { n: 6 }, make: ({ n }) => [['group', [-8 * n, 0, 0], 0, post.make({ n })]] };
E.SHAPES.lsLog = { parts: [['box', 'bark', [0, 0, 0], [96, 10, 9]]] };
E.SHAPES.lsCounter = { parts: [['box', 'oak', [0, 0, 0], [80, 12, 14]]] };

E.SHAPES.lsTable = { parts: [['box', 'oak', [0, 0, 0], [30, 14, 16]]] };

/** open ground with one solid on it; its picture as a game draws it */
const alone = (id, o = {}, z = 0) => { const map = new E.TileMap({ w: 40, h: 40 }), so = map.solid(id, X, Y, z, { facing: PI / 2, shadow: false, ...o }); return { map, so, draw: r => { map.queueWalls(r); r.shape(so.shape, so.px, so.py, so.z, so.o); } }; };
const X = 320, Y = 320, game = new E.Game({ headless: true, draw: true, view: 'iso' });
let scene = () => {}, log = [];
game.start({ update() {}, draw(r) { scene(r); } });
/** one frame of scene f in a view turned so far: the shapes' pictures as they are drawn ({ a, b: the columns of the screen they cover, n: the picture }) and the bodies ({ body }) */
function frame(id, turn, f) {
  const r = game.r, own = r.ctx.drawImage; game.setView(id); game.resetCamera(); if (turn) game.rotateView(turn); game.focus(X, Y, 0); log = []; scene = f; game.advance(1 / 60);
  r.ctx.drawImage = (cv, ...a) => { if (log.on) log.push(a.length > 4 ? { a: a[4], b: a[4] + a[6], cv, from: a[0], y: a[5] } : { a: a[0], b: a[0] + cv.width, cv, from: 0, y: a[1] }); };
  log = []; log.on = true; try { game.advance(1 / 60); } finally { r.ctx.drawImage = own; } return log.slice();
}
const who = (r, n, x, y, z = 0) => r.queue(x, y, z, () => log.push({ body: n, u: r.w(x, y, z)[0] }));
/** the four corners of a solid's footprint, or of a box grown by r round it */
const local = (b, x, y) => [(x - b.x) * b.c + (y - b.y) * b.s, (y - b.y) * b.c - (x - b.x) * b.s];
/** is (x, y) before the footprint b as view v sees it (1), behind it (-1), or beside it (0)? by the line of sight through it: which side of it the box is on; where that line passes it by no more than 3 units, by the corner it passes */
function side(v, b, x, y) {
  const k = v.scale, cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [b.x + i * b.hx * b.c - j * b.hy * b.s, b.y + i * b.hx * b.s + j * b.hy * b.c]).map(([X, Y]) => [(v.ax * (X - x) + v.ay * (Y - y)) / k, v.fx * (X - x) + v.fy * (Y - y)]).sort((p, q) => Math.abs(p[0]) - Math.abs(q[0]));
  if (cs.every(p => p[0] > 0) || cs.every(p => p[0] < 0)) return Math.abs(cs[0][0]) > 3 || (Math.abs(cs[1][0]) < 5 && cs[1][1] * cs[0][1] < 0) ? 0 : cs[0][1] < 0 ? 1 : -1;   // (past its end: the corner it is at; between two of them, beside it)
  const [px, py] = local(b, x, y), dx = v.fx * b.c + v.fy * b.s, dy = v.fy * b.c - v.fx * b.s; let t0 = -1e9, t1 = 1e9;
  for (const [p, d, h] of [[px, dx, b.hx], [py, dy, b.hy]]) { if (Math.abs(d) < 1e-9) { if (Math.abs(p) >= h) return 0; continue; } const a = (-h - p) / d, c = (h - p) / d; t0 = Math.max(t0, Math.min(a, c)); t1 = Math.min(t1, Math.max(a, c)); }
  return t0 >= t1 ? 0 : t1 < 0 ? 1 : t0 > 0 ? -1 : 0;   // (the box is behind it all along its line of sight: it stands before the box)
}
/** spots all round a footprint, a body's radius from it */
function round(b, n = 40) {
  const out = [], per = 4 * (b.hx + b.hy) + 2 * PI * R;
  for (let i = 0; i < n; i++) {
    let s = i / n * per, lx = 0, ly = 0;
    for (const [c, d, l] of [[[-b.hx, -b.hy - R], [1, 0], 2 * b.hx], [[b.hx, -b.hy], [0, 0], PI * R / 2], [[b.hx + R, -b.hy], [0, 1], 2 * b.hy], [[b.hx, b.hy], [0, 0], PI * R / 2], [[b.hx, b.hy + R], [-1, 0], 2 * b.hx], [[-b.hx, b.hy], [0, 0], PI * R / 2], [[-b.hx - R, b.hy], [0, -1], 2 * b.hy], [[-b.hx, -b.hy], [0, 0], PI * R / 2]]) {
      if (s <= l) { if (d[0] || d[1]) { lx = c[0] + d[0] * s; ly = c[1] + d[1] * s; } else { const a = Math.atan2(c[1], c[0]), q = Math.round((a - PI / 4) / (PI / 2)) * PI / 2 + s / R; lx = c[0] + Math.cos(q) * R; ly = c[1] + Math.sin(q) * R; } break; } s -= l;
    }
    out.push([b.x + lx * b.c - ly * b.s, b.y + lx * b.s + ly * b.c]);
  }
  return out;
}
/** is each body of a frame in its right place among the slabs: its whole width (half: units either side of its middle). Returns how many are not, and the first of them */
function wrong(L, v, b, spots, half) {
  let bad = 0, first = '', asked = 0;
  spots.forEach(([x, y], n) => {
    const s = side(v, b, x, y); if (!s) return; asked++;
    const i = L.findIndex(q => q.body === n), u = L[i].u, w = half * v.scale, off = L.filter((q, j) => q.cv && q.b > u - w + .5 && q.a < u + w - .5 && (s > 0 ? j > i : j < i)).length;
    if (off) { bad++; first ||= `${s > 0 ? 'before' : 'behind'} it at ${(x - b.x).toFixed(0)}, ${(y - b.y).toFixed(0)}`; }
  });
  return { bad, first, asked };
}

const SHAPES = [['a door\'s leaf', 'door', {}], ['a run of fence, six lengths', 'lsFence', {}], ['a cart', 'cart', {}], ['a table', 'lsTable', {}], ['a bench', 'bench', {}], ['a log', 'lsLog', {}]];
console.log('1. before it and behind it');
for (const [name, id, o] of SHAPES) {
  let bad = 0, asked = 0, first = '', frames = 0;
  for (const vid of VIEWS) for (let turn = 0; turn < (vid === 'side' ? 1 : 8); turn++) for (let f = 0; f < 16; f += 3) {
    const facing = PI / 2 + f * PI / 8, A = alone(id, { facing, ...o }), b = A.so, spots = round(b), L = frame(vid, turn * 45 + (turn % 2 ? 15 : 0), r => { A.draw(r); spots.forEach(([x, y], n) => who(r, n, x, y)); });
    const w = wrong(L, game.view, b, spots, R); bad += w.bad; asked += w.asked; frames++; if (w.bad && !first) first = `${vid} turned ${turn * 45 + (turn % 2 ? 15 : 0)}, the shape ${f * 22.5} degrees round: ${w.first}`;
  }
  check(`${name}: whoever is before it is drawn over it, whoever is behind it under it`, bad === 0 && asked > 2000, `${bad} wrong of ${asked} bodies in ${frames} frames${first ? '; the first: ' + first : ''}`);
}

console.log('2. several at once');
{
  // a door in the isometric view, its hinge its nearest point: one before its far end, one before its hinge, and one behind its middle
  const A = alone('door', { facing: -PI / 2 }), b = A.so, at = [[X - 8, Y + 7], [X + 5, Y + 7], [X - 12, Y - 7]], L = frame('iso', 0, r => { A.draw(r); at.forEach(([x, y], n) => who(r, n, x, y)); }), v = game.view;
  const sides = at.map(([x, y]) => side(v, b, x, y)), w = wrong(L, v, b, at, R);
  check('one before each end of a door and one at its back, each drawn where he stands', w.bad === 0 && w.asked === 3 && sides.join() === '1,1,-1', `${w.bad} wrong; before it 1, behind it -1: ${sides.join(', ')}`);
}

console.log('3. the picture whole');
{
  let gaps = 0, n = 0, most = 0; const seen = new Set();
  for (const [, id] of SHAPES) for (const vid of VIEWS) for (let f = 0; f < 16; f += 3) {
    const L = frame(vid, 0, alone(id, { facing: f * PI / 8 }).draw).filter(q => q.cv), cv = L[0].cv; n++; most = Math.max(most, L.length); seen.add(L.length);
    const P = L.slice().sort((p, q) => p.a - q.a); if (P.some(q => q.cv !== cv || q.y !== P[0].y || q.a - q.from !== P[0].a - P[0].from) || P[0].from !== 0 || P[P.length - 1].b - P[0].a !== cv.width || P.some((q, i) => i && q.a !== P[i - 1].b)) gaps++;
  }
  check('the slabs side by side are the one picture, each column of it drawn once, at its own place', gaps === 0 && most > 4, `${gaps} of ${n} pictures not whole; from ${Math.min(...seen)} to ${most} slabs`);
  const L = frame('iso', 0, alone('lsFence', { facing: 0, shadow: true }, 20).draw).filter(q => q.cv), cvs = [...new Set(L.map(q => q.cv))], whole = cvs.map(cv => L.filter(q => q.cv === cv).sort((p, q) => p.a - q.a)).every(P => P.every((q, i) => !i || q.a === P[i - 1].b) && P[P.length - 1].b - P[0].a === P[0].cv.width);
  check('and so is the shadow under one that stands on a height, each slab\'s before the slab', cvs.length === 2 && whole && L.length === 2 * L.filter(q => q.cv === cvs[1]).length && L.findIndex(q => q.cv === cvs[1]) === 1, `${L.length} pieces of ${cvs.length} pictures`);
}

console.log('4. what one point sorts');
{
  let cut = 0, n = 0; for (const [id, o] of [['crate'], ['barrel'], ['pot'], ['pine', { scale: 2.25 }]]) for (const vid of VIEWS) for (let f = 0; f < 16; f++) { n++; if (frame(vid, 0, alone(id, { facing: f * PI / 8, ...o }).draw).filter(q => q.cv).length !== 1) cut++; }
  check('what is as wide as it is long, a crate, a barrel, a pot, a pine, is drawn in one piece however it is turned', cut === 0 && n === 320, `${cut} of ${n} were cut`);
  const along = frame('threequarter', 0, alone('lsFence', { facing: 0 }).draw).filter(q => q.cv).length, across = frame('threequarter', 0, alone('lsFence').draw).filter(q => q.cv).length;
  check('and so is a fence that runs straight across the screen, or straight away from the camera', along === 1 && across === 1, `${across}, ${along}`);
  const B = alone('lsFence', { bias: -90 }), L = frame('iso', 0, r => { B.draw(r); who(r, 0, X - 40, Y - 20); }), D = frame('iso', 0, r => r.shape('lsFence', X, Y, 0, { facing: PI / 2, shadow: false }));
  check('one given a bias is sorted whole, by it', L.filter(q => q.cv).length === 1 && L[0].cv && L[1].body === 0);
  check('and a long shape that is no solid, set dressing a game lays its own things on, whole by its point, as it was', D.filter(q => q.cv).length === 1);
}

console.log('5. on a long solid\'s top');
{
  let under = 0, over = 0, n = 0, pairs = 0;
  for (const vid of ['iso', 'threequarter', 'topdown', 'brawler']) for (let turn = 0; turn < 8; turn++) for (const f of [0, 1, 2]) {
    const A = alone('lsCounter', { facing: f * PI / 4 }), so = A.so, on = [-34, -17, 0, 17, 34].map((d, i) => E.pointOn(so, [d, i % 2 ? 3 : -3, 14])); let by;
    const L = frame(vid, turn * 45, r => {
      const v = r.view; by = on.map(([x, y]) => [1, -1].map(q => { let k = 0; while (side(v, so, x + v.fx * k * q, y + v.fy * k * q) === 0) k += .5; return [x + v.fx * (k + R) * q, y + v.fy * (k + R) * q]; }));   // (one before the counter and one behind it, each in the thing's own column)
      A.draw(r); on.forEach(([x, y, z], i) => { who(r, i, x, y, z); who(r, 10 + i, ...by[i][0]); who(r, 20 + i, ...by[i][1]); });
    }), at = n => L.findIndex(q => q.body === n), v = game.view;
    on.forEach((p, i) => { n++; const j = at(i), u = L[j].u; if (L.some((q, k) => q.cv && q.b > u - 6 * v.scale && q.a < u + 6 * v.scale && k > j)) under++; pairs += 2; if (at(10 + i) < j) over++; if (at(20 + i) > j) over++; });
  }
  check('a thing on a long counter is drawn over it, wherever along it the thing stands', under === 0, `${under} of ${n} under it`);
  let dark = 0, lit = 0; for (const vid of ['iso', 'threequarter', 'topdown', 'brawler']) for (let turn = 0; turn < 8; turn++) for (const f of [0, 1, 2]) for (const d of [-30, 4, 30]) for (const id of ['jar', 'crate']) {
    const A = alone('lsCounter', { facing: f * PI / 4 }), p = E.pointOn(A.so, [d, 2, 14]), pic = frame(vid, turn * 45, r => r.shape(id, ...p, { scale: .7, shadow: false })).map(q => q.cv)[0], L = frame(vid, turn * 45, r => { A.draw(r); r.shape(id, ...p, { scale: .7 }); }), own = new Set(frame(vid, turn * 45, A.draw).map(q => q.cv)), at = L.findIndex(q => q.cv === pic), sh = L.findIndex(q => q.cv !== pic && !own.has(q.cv)); lit++; if (at < 0 || sh < 0 || sh > at) dark++; }
  check('and over its own shadow on it', dark === 0, `${dark} of ${lit} under it`);
  check('and whoever is before the counter over the thing, whoever is behind it under', over === 0, `${over} wrong of ${pairs}`);
}

console.log('6. who sits in one');
{
  // a long bench, somebody on the middle of it at three places, his point a little before the bench's or a little behind it; and one who stands before it and one behind, in his own column
  let off = 0, n = 0, past = 0;
  for (const vid of ['iso', 'threequarter', 'topdown', 'brawler']) for (let turn = 0; turn < 8; turn++) for (const d of [-20, 0, 20]) for (const q of [1, -1]) {
    const A = alone('lsLog'), so = A.so; let by;
    const L = frame(vid, turn * 45, r => { const v = r.view, x = X + d + v.fx * 1.5 * q, y = Y + v.fy * 1.5 * q; by = [1, -1].map(s => { let k = 0; while (side(v, so, x + v.fx * k * s, y + v.fy * k * s) === 0) k += .5; return [x + v.fx * (k + R) * s, y + v.fy * (k + R) * s]; }); A.draw(r); who(r, 0, x, y, 0); who(r, 1, ...by[0]); who(r, 2, ...by[1]); }), v = game.view, at = k => L.findIndex(p => p.body === k), j = at(0);
    const over = v.order(X + d + v.fx * 1.5 * q, Y + v.fy * 1.5 * q) > v.order(X, Y), w = 6 * v.scale; n++; if (L.some((p, k) => p.cv && p.b > L[j].u - w && p.a < L[j].u + w && (over ? k > j : k < j))) off++; if (at(1) < j || at(2) > j) past++;
  }
  check('he is drawn whole over the bench, or whole under it, as his point is before the bench\'s or behind it', off === 0, `${off} of ${n} cut by it`);
  check('and whoever stands before the seat is over him, whoever stands behind it under', past === 0, `${past} wrong`);
}

console.log('7. on a height');
{
  // a terrace 20 high and a fence along it: no block it stands on is drawn over it, and a body well before it up there, or well behind, is drawn so at either end
  const rows = Array.from({ length: 40 }, (_, r) => (r > 14 && r < 26 ? '.'.repeat(10) + 't'.repeat(20) + '.'.repeat(10) : '.'.repeat(40))), Z = 20; let bad = 0, asked = 0, sunk = 0, slabs = 0;
  for (const vid of ['iso', 'threequarter', 'brawler']) for (let turn = 0; turn < 8; turn++) for (const facing of [0, PI / 2]) {
    const map = new E.TileMap({ rows, legend: { t: 1 }, types: { 1: { h: Z } } }), b = map.solid('lsFence', X, Y, Z, { facing, shadow: false }), on = [-40, -20, 0, 20, 40].flatMap(d => [-18, 18].map(q => [X + d * b.c - q * b.s, Y + d * b.s + q * b.c]));
    const L = frame(vid, turn * 45, r => { const q = r.queue; r.queue = function (x, y, z, fn, o) { return q.call(this, x, y, z, o && o.occluder ? () => log.push({ block: [x, y], u: this.w(x, y, 0)[0] }) : fn, o); }; try { map.queueWalls(r); } finally { r.queue = q; } r.shape(b.shape, b.px, b.py, b.z, b.o); on.forEach(([x, y], n) => who(r, n, x, y, Z)); }), v = game.view;
    const w = wrong(L, v, b, on, R); bad += w.bad; asked += w.asked;
    const run = v.ax * b.c + v.ay * b.s, mid = v.ax * X + v.ay * Y - game.r.ix;   // (how far a unit of the fence goes across the screen, and the column of its middle)
    L.forEach((q, j) => { if (!q.cv || L.some((p, i) => p.cv && i !== j) === false) return; const t = ((q.a + q.b) / 2 - mid) / run, x = X + t * b.c, y = Y + t * b.s; if (Math.abs(t) > 47) return; slabs++; if (L.some((p, k) => k > j && p.block && Math.abs(p.block[0] - x) < 8.9 && Math.abs(p.block[1] - y) < 8.9)) sunk++; });
  }
  check('a fence on a terrace: whoever stands up there a block before it is drawn over it, a block behind it under it', bad === 0 && asked > 200, `${bad} wrong of ${asked}`);
  check('and no block it stands on is drawn over the slab over it', sunk === 0 && slabs > 200, `${sunk} of ${slabs}`);
}

console.log('8. on one and under one, by rays');
{
  for (const [id, ...size] of [['lsRaft', 60, 30, 3], ['lsBeam', 60, 16, 6], ['lsBridge', 80, 20, 4], ['lsChest', 20, 12, 10], ['lsCrate', 16, 16, 14], ['lsJar', 5, 5, 8]]) E.SHAPES[id] = { parts: [['box', 'oak', [0, 0, 0], size]] };
  let seed = 11; const rnd = (a, b) => a + (b - a) * ((seed = seed * 16807 % 2147483647) / 2147483647), H = 65, flat = () => new E.TileMap({ w: 40, h: 40 });
  // a thing: g, the box it fills (or a round body, r); at: the point it sorts by; or draw(r): a shape
  const man = (p, h = 28) => ({ at: p, g: { x: p[0], y: p[1], r: 5, z: p[2], top: p[2] + h } }), lying = (p, a) => ({ at: p, g: { x: p[0], y: p[1], hx: 13, hy: 4, c: Math.cos(a), s: Math.sin(a), z: p[2], top: p[2] + 6 } });
  const solid = (map, id, p, facing, o) => { const g = map.solid(id, ...p, { facing }); return { g, draw: r => r.shape(id, g.px, g.py, g.z, o ? { facing, shadow: false, ...o } : Object.assign({}, g.o, { shadow: false })) }; };
  const loose = (id, p, facing) => ({ g: E.shapeBox(id, ...p, { facing }), draw: r => r.shape(id, ...p, { facing, shadow: false }) });
  /** how near the camera the line of sight through ground point (x, y) goes into a thing, along d: -1e9 when it misses it */
  const meets = (g, x, y, d) => {
    let t0 = g.z / d[2], t1 = g.top / d[2]; const dx = x - g.x, dy = y - g.y;
    if (g.r) { const b = dx * d[0] + dy * d[1], q = b * b - dx * dx - dy * dy + g.r * g.r; if (q < 0) return -1e9; t0 = Math.max(t0, -b - Math.sqrt(q)); t1 = Math.min(t1, -b + Math.sqrt(q)); }
    else for (const [o, e, h] of [[dx * g.c + dy * g.s, d[0] * g.c + d[1] * g.s, g.hx], [dy * g.c - dx * g.s, d[1] * g.c - d[0] * g.s, g.hy]]) { if (Math.abs(e) < 1e-9) { if (Math.abs(o) > h) return -1e9; continue; } const a = (-h - o) / e, b = (h - o) / e; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); }
    return t1 > t0 + 1e-6 ? t1 : -1e9;
  };
  /** how many points of one frame show a thing that another one hides from the camera (its edges left out) */
  const hidden = (vid, turn, map, things) => {
    let now = -1; const r = game.r, own = r.queue; r.queue = function (x, y, z, fn, o) { const me = now; return own.call(this, x, y, z, g => { const n = log.length; fn(g); for (const e of log.slice(n)) e.me = me; }, o); };
    let L; try { L = frame(vid, turn, r => { now = -1; map.queueWalls(r); things.forEach((t, i) => { now = i; if (t.draw) t.draw(r); else r.queue(...t.at, () => log.push({ a: -1e9, b: 1e9 })); }); }).filter(e => e.me >= 0); } finally { r.queue = own; }
    const v = game.view, d = [v.fx, v.fy, Math.tan(v.pitch) / v.zBoost], [mx, my] = r.w(X, Y, 12).map(Math.round), N = 2 * H; let bad = 0;
    const T = things.map(t => { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const p = v.toGround(mx - H + i + .5 + r.ix, my - H + j + .5 + r.iy); o[j * N + i] = meets(t.g, p[0], p[1], d); } return o; }), all = (t, p) => [p - 1, p + 1, p - N, p + N].every(q => t[q] > -1e8);
    for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const p = j * N + i, u = mx - H + i; let top = -1, m = -1e9; for (const e of L) if (T[e.me][p] > -1e8 && u >= e.a && u < e.b) top = e.me; T.forEach(t => { m = Math.max(m, t[p]); }); if (top >= 0 && T[top][p] < m - .6 && all(T[top], p) && all(T.find(t => t[p] === m), p)) bad++; }
    return bad;
  };
  const roofs = () => new E.TileMap({ rows: Array(40).fill('#'.repeat(18) + '....' + '#'.repeat(18)), legend: { '#': 1 }, types: { 1: { h: 20 } } });
  const apart = (n, hx, hy, far) => { const out = []; while (out.length < n) { const q = [rnd(-hx, hx), rnd(-hy, hy)]; if (out.every(w => Math.hypot(w[0] - q[0], w[1] - q[1]) > far)) out.push(q); } return out; };
  const S = {
    'three bodies side by side on a raft': f => { const map = flat(), A = solid(map, 'lsRaft', [X, Y, 0], f); return [map, [A, ...apart(3, 27, 13, 10.5).map(q => man(E.pointOn(A.g, [...q, 3])))]]; },
    'one lying on a raft': f => { const map = flat(), A = solid(map, 'lsRaft', [X, Y, 0], f); return [map, [A, lying(E.pointOn(A.g, [rnd(-18, 18), rnd(-9, 9), 3]), rnd(0, PI))]]; },
    'a chest on a counter': f => { const map = flat(), A = solid(map, 'lsCounter', [X, Y, 0], f); return [map, [A, loose('lsChest', E.pointOn(A.g, [rnd(-28, 28), 0, 14]), f)]]; },
    'a body on a crate on a raft': f => { const map = flat(), A = solid(map, 'lsRaft', [X, Y, 0], f), C = solid(map, 'lsCrate', E.pointOn(A.g, [rnd(-20, 20), rnd(-6, 6), 3]), f); return [map, [A, C, man(E.pointOn(C.g, [rnd(-7, 7), rnd(-7, 7), 14]))]]; },
    'a jar on a counter the game draws with an o of its own': f => { const map = flat(), A = solid(map, 'lsCounter', [X, Y, 0], f, {}); return [map, [A, loose('lsJar', E.pointOn(A.g, [rnd(-36, 36), rnd(-3, 3), 14]), f)]]; },
    'and on one that flashes': f => { const map = flat(), A = solid(map, 'lsCounter', [X, Y, 0], f, { flash: .5 }); return [map, [A, loose('lsJar', E.pointOn(A.g, [rnd(-36, 36), rnd(-3, 3), 14]), f)]]; },
    'two bodies under a beam and one on it': f => { const map = flat(), A = solid(map, 'lsBeam', [X, Y, 16], f); return [map, [A, ...[-12, 12].map(q => man(E.pointOn(A.g, [q + rnd(-4, 4), rnd(-8, 8), -16]), 13)), man(E.pointOn(A.g, [rnd(-24, 24), rnd(-7, 7), 6]))]]; },
    'a bridge from roof to roof, a body on it and one under it': () => { const map = roofs(), A = solid(map, 'lsBridge', [X, Y, 20], PI / 2); return [map, [A, man(E.pointOn(A.g, [rnd(-30, 30), rnd(-8, 8), 4])), man([X + rnd(-12, 12), Y + rnd(-8, 8), 0], 15)]]; }
  };
  for (const name in S) { let bad = 0, most = 0, n = 0; for (const vid of ['iso', 'threequarter', 'topdown', 'brawler']) for (let turn = 0; turn < 8; turn++) { const [map, things] = S[name](PI / 2 + Math.floor(rnd(0, 16)) * PI / 16), h = hidden(vid, turn * 45, map, things); n++; if (h > 30) bad++; most = Math.max(most, h); } check(name, bad === 0, `${bad} of ${n} frames wrong, by ${most} points at the most`); }
}

console.log('9. the order is the frame\'s own');
{
  // one frame of a scene, with nothing drawn before it but an empty one (the camera's): the bodies' and the slabs' order in it
  const one = f => { const r = game.r, own = r.ctx.drawImage; scene = f; log = []; r.ctx.drawImage = (cv, ...a) => log.push(a.length > 4 ? 's' + a[4] : 'w' + a[0]); try { game.advance(1 / 60); } finally { r.ctx.drawImage = own; } return log.map(q => q.body === undefined ? q : 'b' + q.body).join(); };
  let first = 0, turn1 = 0, turn2 = 0, after = 0, n = 0, cut = 0;
  for (const vid of ['iso', 'threequarter', 'topdown', 'brawler']) for (let turn = 0; turn < 8; turn++) {
    const A0 = alone('lsCounter', { facing: turn % 3 * PI / 4 }), so = A0.so, on = [-34, -20, -7, 7, 20, 34].map((d, i) => E.pointOn(so, [d, i % 2 ? 3 : -3, 14])), under = alone('lsBeam', { facing: turn % 3 * PI / 4 }, 16), low = [-20, 0, 20].map(d => E.pointOn(under.so, [d, 5, -16]));
    const all = (A, at, flash, late) => r => { const put = () => at.forEach((p, i) => r.queue(...p, () => log.push({ body: i }))); A.map.queueWalls(r); if (!late) put(); r.shape(A.so.shape, A.so.px, A.so.py, A.so.z, flash ? { ...A.so.o, flash } : A.so.o); if (late) put(); };
    for (const [A, at] of [[A0, on], [under, low]]) {
      game.setView(vid); game.resetCamera(); if (turn) game.rotateView(turn * 45); game.focus(X, Y, 0); one(() => {});
      const a = one(all(A, at)), b = one(all(A, at)), c = one(all(A, at, 0, true)), f1 = one(all(A, at, .5)), f2 = one(all(A, at, .5)), z = one(all(A, at)); n++;
      if (a !== b) first++; if (b.replace(/b\d+,?|,$/g, '') !== c.replace(/b\d+,?|,$/g, '') || b.split(',').some((q, i) => q[0] === 'b' && b.split(',').slice(0, i).filter(w => w[0] !== 'b').length !== c.split(',').slice(0, c.split(',').indexOf(q)).filter(w => w[0] !== 'b').length)) after++;
      if (f1 !== f2) turn1++; if (z !== b) turn2++; if (b.split(',').filter(q => q[0] !== 'b').length > 1) cut++;
    }
  }
  check('the first frame a long solid is drawn has the order of every later one', first === 0 && cut > 10, `${first} of ${n} differ (${cut} of them in slabs)`);
  check('and the same bodies are over the same slabs when they are queued after it', after === 0, `${after} of ${n} differ`);
  check('so has the frame a flash on it begins, and the frame it ends', turn1 === 0 && turn2 === 0, `${turn1} and ${turn2} of ${n} differ`);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nlong-shapes: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nlong-shapes: all passed');
