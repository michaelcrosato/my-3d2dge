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
//   7. a long shape on a height: a fence on a terrace is drawn over the blocks under it, and right against whoever stands a
//      block before it or behind it (nearer, the blocks under them sort them, and some are wrong still: section 21g)
//   8. what stands on one and what is under one, by rays: each point of the picture shows what a camera sees there.
//      Three bodies side by side on a raft, one lying on it, a chest on a counter, a body on a crate on a raft, a jar on a
//      counter the game draws with an o of its own or with a flash, two bodies under a beam and one on it, and a bridge
//      from roof to roof with a body on it and one under
//   9. what stands on one goes by how it is drawn in that very frame, queued before it or after: its first frame, the frame a
//      flash begins and the one after it ends, a see-through copy of it drawn elsewhere, an o of the game's put in its place
//  10. one the game draws turned otherwise than its solid stands (a door swung open, its solid shut or taken out) is sorted
//      by the picture: nobody round the leaf on its wrong side
//  11. under a roof: what is there is drawn beneath it, but for a marker whose bias is to lay it over everything
//  12. a pile of solids costs by its height, not twice as much for each one more: decks over one another, a rack of shelves, crates
//  13. one solid kept from frame to frame, as a game has it (its slabs are kept too, for as long as they hold): the view turned
//      round it, the solid turned as a door swings and moved as a cart goes, and its o drawn at a place that is not its own
// Usage: node tools/moves/long-shapes.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load, ownViews } from '../engine-lib.mjs';

const warns = [], E = ownViews(load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const PI = Math.PI, R = 5, VIEWS = ['iso', 'steep', 'topdown', 'low', 'side'];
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
/** one frame of scene f in a view turned so far (the second it is drawn in; only: the first, after an empty one): the shapes' pictures as they are drawn ({ a, b: the columns of the screen they cover, n: the picture }) and the bodies ({ body }) */
function frame(id, turn, f, only) {
  const r = game.r, own = r.ctx.drawImage; game.setView(id); game.resetCamera(); if (turn) game.rotateView(turn); game.focus(X, Y, 0); log = []; scene = only ? () => {} : f; game.advance(1 / 60); scene = f;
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
    const A = alone(id, { facing: f * PI / 8 }); if (A.map) A.map.cutAt = Y + 90;   // (from the side the world is cut open at a line, and what stands across that is cut with it: section 13g; here the line runs before the whole of it)
    const L = frame(vid, 0, A.draw).filter(q => q.cv), cv = L[0].cv; n++; most = Math.max(most, L.length); seen.add(L.length);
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
  const along = frame('steep', 0, alone('lsFence', { facing: 0 }).draw).filter(q => q.cv).length, across = frame('steep', 0, alone('lsFence').draw).filter(q => q.cv).length;
  check('and so is a fence that runs straight across the screen, or straight away from the camera', along === 1 && across === 1, `${across}, ${along}`);
  const B = alone('lsFence', { bias: -90 }), L = frame('iso', 0, r => { B.draw(r); who(r, 0, X - 40, Y - 20); }), D = frame('iso', 0, r => r.shape('lsFence', X, Y, 0, { facing: PI / 2, shadow: false }));
  check('one given a bias is sorted whole, by it', L.filter(q => q.cv).length === 1 && L[0].cv && L[1].body === 0);
  check('and a long shape that is no solid, set dressing a game lays its own things on, whole by its point, as it was', D.filter(q => q.cv).length === 1);
}

console.log('5. on a long solid\'s top');
{
  let under = 0, over = 0, n = 0, pairs = 0;
  for (const vid of ['iso', 'steep', 'topdown', 'low']) for (let turn = 0; turn < 8; turn++) for (const f of [0, 1, 2]) {
    const A = alone('lsCounter', { facing: f * PI / 4 }), so = A.so, on = [-34, -17, 0, 17, 34].map((d, i) => E.pointOn(so, [d, i % 2 ? 3 : -3, 14])); let by;
    const L = frame(vid, turn * 45, r => {
      const v = r.view; by = on.map(([x, y]) => [1, -1].map(q => { let k = 0; while (side(v, so, x + v.fx * k * q, y + v.fy * k * q) === 0) k += .5; return [x + v.fx * (k + R) * q, y + v.fy * (k + R) * q]; }));   // (one before the counter and one behind it, each in the thing's own column)
      A.draw(r); on.forEach(([x, y, z], i) => { who(r, i, x, y, z); who(r, 10 + i, ...by[i][0]); who(r, 20 + i, ...by[i][1]); });
    }), at = n => L.findIndex(q => q.body === n), v = game.view;
    on.forEach((p, i) => { n++; const j = at(i), u = L[j].u; if (L.some((q, k) => q.cv && q.b > u - 6 * v.scale && q.a < u + 6 * v.scale && k > j)) under++; pairs += 2; if (at(10 + i) < j) over++; if (at(20 + i) > j) over++; });
  }
  check('a thing on a long counter is drawn over it, wherever along it the thing stands', under === 0, `${under} of ${n} under it`);
  let dark = 0, lit = 0; for (const vid of ['iso', 'steep', 'topdown', 'low']) for (let turn = 0; turn < 8; turn++) for (const f of [0, 1, 2]) for (const d of [-30, 4, 30]) for (const id of ['jar', 'crate']) {
    const A = alone('lsCounter', { facing: f * PI / 4 }), p = E.pointOn(A.so, [d, 2, 14]), pic = frame(vid, turn * 45, r => r.shape(id, ...p, { scale: .7, shadow: false })).map(q => q.cv)[0], L = frame(vid, turn * 45, r => { A.draw(r); r.shape(id, ...p, { scale: .7 }); }), own = new Set(frame(vid, turn * 45, A.draw).map(q => q.cv)), at = L.findIndex(q => q.cv === pic), sh = L.findIndex(q => q.cv !== pic && !own.has(q.cv)); lit++; if (at < 0 || sh < 0 || sh > at) dark++; }
  check('and over its own shadow on it', dark === 0, `${dark} of ${lit} under it`);
  check('and whoever is before the counter over the thing, whoever is behind it under', over === 0, `${over} wrong of ${pairs}`);
}

console.log('6. who sits in one');
{
  // a long bench, somebody on the middle of it at three places, his point a little before the bench's or a little behind it; and one who stands before it and one behind, in his own column
  let off = 0, n = 0, past = 0;
  for (const vid of ['iso', 'steep', 'topdown', 'low']) for (let turn = 0; turn < 8; turn++) for (const d of [-20, 0, 20]) for (const q of [1, -1]) {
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
  for (const vid of ['iso', 'steep', 'low']) for (let turn = 0; turn < 8; turn++) for (const facing of [0, PI / 2]) {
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
  for (const name in S) { let bad = 0, most = 0, n = 0; for (const vid of ['iso', 'steep', 'topdown', 'low']) for (let turn = 0; turn < 8; turn++) { const [map, things] = S[name](PI / 2 + Math.floor(rnd(0, 16)) * PI / 16), h = hidden(vid, turn * 45, map, things); n++; if (h > 30) bad++; most = Math.max(most, h); } check(name, bad === 0, `${bad} of ${n} frames wrong, by ${most} points at the most`); }
}

console.log('9. by how it is drawn this frame');
{
  const bad = {}; let n = 0;
  for (const vid of ['iso', 'steep', 'low']) for (let turn = 0; turn < 8; turn++) for (const f of [0, 1, 2, 3]) {
    const A = alone('lsCounter', { facing: f * PI / 4 }), so = A.so, o0 = so.o, on = [-34, -17, 0, 17, 34].map(d => E.pointOn(so, [d, 0, 14])); n += 5;
    // one frame: its jars first or last, the counter by o, a see-through copy of it 60 off after it or not; which of the jars are drawn under a piece of the counter's own picture
    const go = (name, o, first, ghost) => {
      let at = null; const L = frame(vid, turn * 45, r => { A.map.queueWalls(r); const jars = () => on.forEach((p, i) => who(r, i, ...p)), q = r.queue; if (first) jars(); r.queue = function (x, y, z, fn, p) { return q.call(this, x, y, z, g => { const k = log.length; fn(g); for (const e of log.slice(k)) e.own = true; }, p); }; try { r.shape(so.shape, so.px, so.py, so.z, o); } finally { r.queue = q; } if (ghost) r.shape(so.shape, so.px + 60, so.py, so.z, { ...o, alpha: .5 }); if (!first) jars(); }, true);
      on.forEach((p, i) => { const j = L.findIndex(q => q.body === i), u = L[j].u, w = 6 * game.view.scale; if (L.some((q, k) => q.own && k > j && q.b > u - w && q.a < u + w)) bad[name] = (bad[name] || 0) + 1; });
    };
    go('its first frame', so.o, true); go('a flash begins', { ...so.o, flash: 1 }, true); go('a flash is over', so.o, true); go('a copy of it elsewhere', so.o, false, true); go('the frame after that', so.o, true);
    so.o = JSON.parse(JSON.stringify(o0)); go('an o of the game\'s own', so.o, false); so.o = o0;
  }
  check('the things on a long counter are drawn over it, whichever of them was queued first and however it was drawn the frame before', !Object.keys(bad).length, `${JSON.stringify(bad)} of ${n} each`);
}

console.log('10. drawn otherwise than it stands');
for (const [name, id, gone] of [['a door its game draws swung, its solid left shut', 'door', false], ['and its solid taken out', 'door', true], ['a cart', 'cart', false]]) {
  let bad = 0, asked = 0, first = '';
  for (const vid of ['iso', 'steep', 'topdown', 'low']) for (let turn = 0; turn < 8; turn++) for (let f = 0; f < 8; f += 3) for (const swing of [PI / 4, PI / 2]) {
    const facing = f * PI / 4, A = alone(id, { facing }), s = A.so, b = E.shapeBox(id, X, Y, 0, { facing: facing + swing }); if (gone) A.map.solids.length = 0;
    const spots = round(b).filter(([x, y]) => !A.map.collide({ x, y, z: 0, r: R - .1 }));   // (not where the solid lets nobody stand)
    const L = frame(vid, turn * 45, r => { A.map.queueWalls(r); r.shape(s.shape, s.px, s.py, s.z, { ...s.o, facing: facing + swing }); spots.forEach(([x, y], n) => who(r, n, x, y)); }), w = wrong(L, game.view, b, spots, R); bad += w.bad; asked += w.asked; first ||= w.first;
  }
  check(`${name}: whoever is before it as it is drawn is over it, whoever is behind it under`, bad === 0 && asked > 1500, `${bad} wrong of ${asked}${first ? '; the first ' + first : ''}`);
}

console.log('11. under a roof');
{
  E.SHAPES.lsRoof = { parts: [['box', 'oak', [0, 0, 0], [40, 40, 4]]] }; const under = {};
  for (const id of ['lsRoof', 'lsCounter']) for (const bias of [0, .002, .6, 10, 1000]) for (const vid of VIEWS) for (const d of [-5, 0, 5]) {
    const A = alone(id, { facing: PI / 2 + .6 }, 34), L = frame(vid, 0, r => { A.draw(r); r.queue(X, Y + d, 0, () => log.push({ body: 0, u: r.w(X, Y + d, 0)[0] }), { bias }); }), j = L.findIndex(q => q.body === 0), u = L[j].u, w = 2 * game.view.scale, P = L.map((q, k) => k > j && q.cv && q.b > u - w && q.a < u + w);
    const U = under[bias] || (under[bias] = [0, 0]); U[1]++; if (P.some(Boolean)) U[0]++;
  }
  check('a body, its glow and its spells are beneath the roof they are under; a marker with a bias of 10 or of 1000 is over it', [0, .002, .6].every(b => under[b][0] === under[b][1]) && [10, 1000].every(b => under[b][0] === 0), Object.entries(under).sort((a, b) => a[0] - b[0]).map(([b, [k, n]]) => `bias ${b}: ${k} of ${n} beneath`).join('; '));
}

console.log('12. one over another');
{
  E.SHAPES.lsDeck = { parts: [['box', 'oak', [0, 0, 0], [64, 14, 3]]] }; E.SHAPES.lsShelf = { parts: [['box', 'oak', [0, 0, 0], [40, 10, 2]]] };
  // how many depths a frame of it works out (the view's order), in the isometric view; and what is on each level over all it stands on
  const cost = place => { const map = flat(), up = place(map), v = (game.setView('iso'), game.view), own = v.order; let n = 0; const L = frame('iso', 0, r => { map.queueWalls(r); if (game.view.order === own) game.view.order = function (...a) { n++; return own.apply(this, a); }; for (const s of map.solids) r.shape(s.shape, s.px, s.py, s.z, s.o); up.forEach((p, i) => who(r, i, ...p)); }); delete game.view.order; return { n, L, items: L.length }; };
  const flat = () => new E.TileMap({ w: 40, h: 40 }), pile = (id, k, dz, o) => map => { const up = []; let z = dz; for (let i = 0; i < k; i++) { const s = map.solid(id, X, Y, z, { shadow: false, ...o }); up.push([X, Y, s.top]); z = dz ? z + dz : s.top; } return up; };
  const rack = map => { const up = []; for (let k = 0; k < 4; k++) for (let i = 1; i < 5; i++) { const s = map.solid('lsShelf', X - 54 + k * 36, Y, 12 * i, { facing: PI, shadow: false }); up.push([s.px, Y, s.top]); } return up; };
  for (const [name, a, b, most] of [['decks 30 apart, two and three', pile('lsDeck', 2, 30), pile('lsDeck', 3, 30), 4], ['crates on one another, six and twelve', pile('crate', 6, 0), pile('crate', 12, 0), 5]]) { const A = cost(a), B = cost(b); check(`${name}: no dearer than their number and their height ask`, B.n < A.n * most, `${A.n} depths worked out, and ${B.n}`); }
  const C = cost(rack); check('four racks of four shelves, a jar on each: the same', C.n < 100 * C.items, `${C.n} for ${C.items} things drawn`);
}

console.log('13. one solid, frame after frame');
for (const [name, id] of [['a door\'s leaf', 'door'], ['a run of fence', 'lsFence'], ['a cart', 'cart']]) {
  const A = alone(id), so = A.so, sum = [], all = (n, f) => { const t = { bad: 0, asked: 0 }; for (let i = 0; i < n; i++) { const w = f(i); t.bad += w.bad; t.asked += w.asked; } sum.push(t); };
  const look = (vid, turn, b, draw) => { const spots = round(b, 24); return wrong(frame(vid, turn, r => { draw(r); spots.forEach(([x, y], n) => who(r, n, x, y)); }), game.view, b, spots, R); };
  all(24, i => look(VIEWS[i >> 3], i % 8 * 45, so, A.draw));
  all(32, i => { A.map.moveSolid(so, X, Y, 0, { facing: PI / 2 + i * PI / 16 }); return look('iso', 0, so, A.draw); });
  all(16, i => { A.map.moveSolid(so, X + 3 * i, Y - 2 * i, 0, { facing: PI / 2 + PI / 8 }); return look('iso', 0, so, A.draw); });
  all(32, i => { const o = { ...so.o, facing: PI / 2 + i * PI / 16 }; return look('iso', 0, E.shapeBox(id, X - 60, Y, 0, o), r => r.shape(id, X - 60, Y, 0, o)); });
  check(`${name}: right all round it as the view turns, as it turns, as it goes, and where its o is drawn elsewhere`, sum.every(t => t.bad === 0 && t.asked > 150), sum.map(t => `${t.bad} wrong of ${t.asked}`).join(', '));
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nlong-shapes: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nlong-shapes: all passed');
