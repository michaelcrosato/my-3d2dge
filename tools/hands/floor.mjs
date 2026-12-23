// The floor changed in play (src/emberdeep/17-hands.js, 4): several cells at once and everybody told (walkers, paths, the
// themes' pictures of edges and cliffs, the chasm's leaps, the ropes, the minimap, what was drawn standing there); refused,
// with a word why and nothing changed, where the way down, a hero or a room would be cut off, all of it tried together, and
// where a gate would shut on one in its doorway or a bridge fall under him, for he may come out of it on either side; and
// the cheap way for what falls bit by bit: a floor painted as void from the start (span), whose cells go without a repaint,
// what stands on them with them.
import { game, check, note, done } from './lib.mjs';

const T = 16, G = await game({ depth: 3, keep: true, search: '?place=off' }), { X, ED, h } = G, H = X.hands, L = G.L, m = L.map, W = m.w, N = W * m.h, view = X.game.view;
ED.foes.length = 0; await G.step(30);
const at = p => Math.floor(p.y / T) * W + Math.floor(p.x / T), cell = i => ({ cx: i % W, cy: (i / W) | 0 }), mid = i => [(i % W + .5) * T, (((i / W) | 0) + .5) * T], as = (list, o) => list.map(i => Object.assign(cell(i), o)), pit = list => as(list, { tag: 'pit' });
const unpainted = () => { m.floors = { [view.id]: { view, chunks: new Map(), x0: 0, y0: 0 } }; }; unpainted();   // (this view's floor, as if painted: which cells are painted again is asked for)
const told = [], painted = new Set(), set0 = m.setFloor; G.hear('floor', e => told.push(e.cells.length)); m.setFloor = function (cx, cy, ...a) { painted.add(cy * W + cx); return set0.call(this, cx, cy, ...a); };
/** what every cell's floor looks like now: five points of it, as its theme paints them */
const look = () => Array.from({ length: N }, (_, i) => { const [x, y] = mid(i); return m.cells[i] ? '' : [[0, 0], [-6, -6], [6, -6], [-6, 6], [6, 6]].map(([a, b]) => String(m.floorTex(x + a, y + b, m.floorTags[i], view))).join(';'); });
const tags = () => m.floorTags.map((t, i) => t + (m.blocked[i] ? '#' : '')).join(), differ = (a, b) => a.map((s, i) => (s !== b[i] ? i : -1)).filter(i => i >= 0);

// ---------- several cells, and the pictures ----------
const rims = []; for (let i = W; i < N - W; i++) if (!m.cells[i] && !m.blocked[i] && !m.floorTags[i] && [1, -1, W, -W].some(d => m.floorTags[i + d] === 'pit') && Math.hypot(mid(i)[0] - L.start.x, mid(i)[1] - L.start.y) > 90) rims.push(i);
const pick = rims.filter((i, k) => k % 7 === 0).slice(0, 12), was = look(), tag0 = tags(), v0 = m.version, seen0 = L.seenV, did = H.changeFloor(L, pit(pick), { force: true }), now = look(), again = new Set(painted);
check(did && pick.every(i => m.floorTags[i] === 'pit' && !m.walkable(i % W, (i / W) | 0)) && told.join() === '12' && m.version > v0 && L.seenV > seen0, 'twelve cells of an edge gone in one call: void, nobody walks there, and everybody is told once', [did, told]);
unpainted(); L._wbd = null; const anew = look(); check(!differ(now, anew).length, 'the edges and the cliffs are what a floor painted anew has', differ(now, anew).length);
const missed = differ(was, now).filter(i => !again.has(i)); check(differ(was, now).length > 12 && !missed.length, 'every cell that looks another way is painted again', missed.slice(0, 5)); note(`${pick.length} cells gone change the look of ${differ(was, now).length}, ${again.size} are painted again of ${N}`);
painted.clear(); H.changeFloor(L, as(pick, { tag: null }), {}); const home = look(); check(tags() === tag0 && !differ(was, home).length && !differ(now, home).filter(i => !painted.has(i)).length, 'and back: as it was', differ(was, home).length);

// ---------- refused ----------
const spans = []; { const seen = new Set(); m.floorTags.forEach((t, s) => { if (t !== 'bridge' || seen.has(s)) return; const q = [s]; seen.add(s); for (let k = 0; k < q.length; k++) for (const j of [q[k] - 1, q[k] + 1, q[k] - W, q[k] + W]) if (m.floorTags[j] === 'bridge' && !seen.has(j)) { seen.add(j); q.push(j); } spans.push(q); }); }
G.put(h, L.start.x, L.start.y); const falls = (...g) => H.tryFloor(L, g.flatMap(pit)); let two = null; for (const a of spans) for (const b of spans) if (!two && a !== b && !falls(a) && !falls(b) && falls(a, b) === 'way') two = [a, b];
check(!!two, 'two bridges that may each go alone cut the way in two between them: tried together it says so', spans.map(g => falls(g)));
const moat = (p, r) => { const [ex, ey] = [Math.floor(p.x / T), Math.floor(p.y / T)], out = []; for (let y = ey - r; y <= ey + r; y++) for (let x = ex - r; x <= ex + r; x++) if (Math.max(Math.abs(x - ex), Math.abs(y - ey)) === r && m.cell(x, y) === 0) out.push(y * W + x); return out; };
const t1 = tags(), way = H.changeFloor(L, pit(moat(L.exit, 3)), {}); check(way === false && H.HND.why === 'way' && tags() === t1, 'the waystone cut off: refused, and nothing is changed', [way, H.HND.why]);
const [ox, oy] = G.open(4), alone = G.find((a, b) => X.botWalkable(L, a, b) && (G.put(h, a, b), H.tryFloor(L, pit(moat(h, 1))) === 'hero')); check(!!alone, 'a hero cut off'); G.put(h, L.start.x, L.start.y);
const room = r => { const out = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (m.cell(x, y) === 0) out.push(y * W + x); return out; }, side = L.rooms.map(room).find(c => H.tryFloor(L, pit(c)) === null); check(!!side && H.tryFloor(L, pit(side), { rooms: true }) === 'room', 'a room gone, where it is asked for (rooms)', !!side);
check(H.changeFloor(L, as([rims[0]], { wall: 1 }), {}) && !m.walkable(rims[0] % W, (rims[0] / W) | 0) && L.cells[rims[0]] === 1 && H.changeFloor(L, as([rims[0]], { wall: 0 }), {}) && m.walkable(rims[0] % W, (rims[0] / W) | 0), 'a wall goes up by the same call, and opens');

// ---------- a gate that would shut on him, a plank that would fall under him ----------
{
  // in the open of depth 1, away from the way down: a place of three cells by three, its only way in a doorway (its middle at gx, gy) to the south
  const V = await game({ depth: 1 }), L1 = V.L, M = L1.map, w = M.w, u = V.h, hands = V.X.hands, free = (cx, cy) => [-4, -3, -2, -1, 0, 1, 2, 3, 4].every(b => [-4, -3, -2, -1, 0, 1, 2, 3, 4].every(a => M.walkable(cx + a, cy + b) && !M.floorTags[(cy + b) * w + cx + a]));
  const [vx, vy] = V.find((x, y, cx, cy) => Math.hypot(x - L1.exit.x, y - L1.exit.y) > 90 && Math.hypot(x - L1.start.x, y - L1.start.y) > 60 && free(cx, cy)), cx = Math.floor(vx / T), cy = Math.floor(vy / T), gx = vx, gy = vy + 2 * T, ring = [];
  for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (Math.max(Math.abs(a), Math.abs(b)) === 2) ring.push([cx + a, cy + b]);
  const put = (list, o, how = {}) => hands.changeFloor(L1, list.map(([x, y]) => Object.assign({ cx: x, cy: y }, o)), how), door = [[cx, cy + 2]], back = [[cx, cy - 2]], wall = ring.filter(c => c[0] !== cx || c[1] !== cy + 2), gate = [{ cx, cy: cy + 2, wall: 3 }], pitted = [{ cx, cy: cy + 2, tag: 'pit' }];
  const says = what => [-24, -3, 0, 3, 24].map(dy => { V.put(u, gx, gy + dy); return hands.tryFloor(L1, what); }).join(), away = async () => { V.put(u, L1.start.x, L1.start.y); await V.step(2); };   // (the last firm floor he stood on is there too)
  /** can he walk to the way down from where he is */
  const out = () => { const seen = new Uint8Array(w * M.h), q = [Math.floor(u.y / T) * w + Math.floor(u.x / T)]; seen[q[0]] = 1; for (let k = 0; k < q.length; k++) for (const j of [q[k] - 1, q[k] + 1, q[k] - w, q[k] + w]) if (!seen[j] && M.walkable(j % w, (j / w) | 0)) { seen[j] = 1; q.push(j); } return !!seen[Math.floor(L1.exit.y / T) * w + Math.floor(L1.exit.x / T)] && !M.solidAt(u.x, u.y); };
  await away(); put(wall, { wall: 1 }); const one = says(gate); await away(); put(back, { wall: 0 }); const two = says(gate); await away(); put(back, { wall: 1 });
  check(one === 'hero,hero,hero,hero,' && two === ',,,,', 'inside, or in either half of the doorway: refused, for the wall may push him to either side; outside, or with another way out: it may shut', [one, two]);
  const keg = V.thing('keg', gx, gy + 5), down = hands.changeFloor(L1, gate, { force: true }), stood = [keg.x, keg.y]; await V.step(2); check(down && !M.solidAt(...stood) && !keg.dead && Math.hypot(stood[0] - gx, stood[1] - gy) < 16, 'a keg in the doorway is pushed out of the wall', [stood[0] - gx, stood[1] - gy, keg.dead]); keg.dead = true; await V.step(1);
  const walk = async dy => { put(door, { wall: 0 }); V.put(u, gx, gy - 24 * dy); await V.step(3); V.push(u, 0, dy); const n = await V.until(() => hands.changeFloor(L1, gate, {}), 240), free = [out()]; await V.step(60); V.push(u, 0, 0); free.push(out()); return [n, ...free]; };
  const leaves = await walk(1); V.put(u, gx, gy - 24); put(door, { wall: 0 }); await V.step(3); const inside = hands.changeFloor(L1, gate, {}); check(leaves[0] > 12 && leaves[1] && leaves[2] && !inside, 'asked each step as he walks out, it shuts behind him, once he is through', [leaves, inside]);
  put(ring, { wall: 0 }); await away(); put(wall, { tag: 'pit' }); const lone = says(pitted); check(lone === 'hero,hero,hero,hero,', 'nor does the one plank to a place fall while he is on it or beyond it: he may come up at the far end', lone);
  V.put(u, gx, gy + 24); check(put(door, { tag: 'pit' }) && put(ring, { tag: null }, { force: true }), 'and with him past it, it may');
}

// ---------- what falls bit by bit ----------
const row = [-1, 0, 1].map(k => at({ x: ox + k * T, y: oy })), [px, py] = mid(row[1]), paint = tag => [[0, 0], [5, 5]].map(([a, b]) => String(m.floorTex(px + a, py + b, tag, view))).join(), stone = paint(m.floorTags[row[1]]), rock = { name: 'rock', x: px, y: py, o: {} }; L.props.push(rock);
H.changeFloor(L, as(row, { tag: 'span' }), {}); check(row.every(i => m.walkable(i % W, (i / W) | 0)) && paint('span') === paint('pit') && paint('span') !== stone && !rock.hidden, 'a span: floor to who walks on it, void to the painter, and what stands on it stays', [stone, paint('span')]);
const foe = G.foe('husk', px, py); await G.step(30); const stood = Math.hypot(foe.x - px, foe.y - py) < 1; painted.clear(); let ms = 0; for (const c of pit(row)) { const t = process.hrtime.bigint(); H.changeFloor(L, [c], { paint: false, force: true }); ms = Number(process.hrtime.bigint() - t) / 1e6; }
check(stood && !painted.size && row.every(i => m.floorTags[i] === 'pit' && !m.walkable(i % W, (i / W) | 0)), 'its planks go one by one, and nothing is painted again', [stood, painted.size]); note(`a plank: ${ms.toFixed(2)} ms`);
await G.step(3); check(!!foe.falling, 'who stood on it falls', [foe.alive, foe.x - px, foe.y - py]); check(rock.hidden && L.props.includes(rock), 'a prop on it is hidden, never taken out');
G.put(h, px, py); await G.step(3); const lip = h.act && h.act.collide === false; await G.step(400); check(lip && !h.act && m.walkable(Math.floor(h.x / T), Math.floor(h.y / T)), 'a hero catches the lip and is up again', [lip, h.act && h.act.name]);

// ---------- the ropes ----------
const R = L.MOV.ropes[0]; if (!R) note('no rope on this visit'); else { H.changeFloor(L, pit([at({ x: R.a[0], y: R.a[1] })]), { force: true }); G.put(h, ...R.b); await G.step(3); check(R.dead && !/Swing/.test(X.party.promptOf(h) || ''), 'a rope whose lip is gone hangs no more', X.party.promptOf(h)); }
done();
