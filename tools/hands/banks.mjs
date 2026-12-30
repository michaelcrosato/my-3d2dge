// A depth is made in one frame. Check how much the searches ask for, not how fast this machine runs.
// levels.mjs pins every placement. Here one more distant foe must not be visited at every possible
// grave, nor a separate map of the whole level made for each possible crossing.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 12, keep: true, draw: 0 }), { X, E, ED, L } = G;
const { __edHound: H, __edTreasure: T } = G.page.window, way = T.way(L);
const place = () => { const p = H.place(L, way); return p && [p.x, p.y, ...(p.pack || []).map(m => ED.foes.indexOf(m))]; };
let reads = 0;
const first = place();
ED.foes.push({ get x() { reads++; return -1000; }, y: -1000 });
const second = place(); ED.foes.pop();
check(first && first.join() === second?.join(), 'the same grave and the same pack with one more foe far away', [first, second]);
check(reads < L.w, 'a distant foe is ruled out once for many cells', reads);

const field = E.FlowField.prototype, update = field.update, map = L.map;
let builds = 0;
field.update = function (...args) { builds++; return update.apply(this, args); };
try {
  for (const across of [true, false]) {
    // One cell of deep water across and five along. At first the long way round is open at both ends.
    const m = L.map = { w: 7, h: 7, T: 16, cells: new Uint8Array(49), floorTags: [], blocked: new Uint8Array(49),
      types: {}, version: 0, cell(x, y) { return this.cells[y * 7 + x]; }, height() { return 1; },
      walkable(x, y) { return !this.cell(x, y) && !this.blocked[y * 7 + x]; } };
    const id = i => across ? i * 7 + 3 : 21 + i, point = (x, y) => (across ? [x, y] : [y, x]).map(n => n * 16 + 8);
    for (let i = 1; i <= 5; i++) { m.floorTags[id(i)] = 'deep'; m.blocked[id(i)] = 1; }
    const trial = (y, gain, label) => {
      m.version++;
      const got = X.MOV.canals(), c = got[0], want = [point(2, y), point(4, y), point(3, y), 1, gain, 5, 1];
      check(got.length === 1 && JSON.stringify([c.near, c.far, c.water, c.cells, c.gain, c.n, c.id]) === JSON.stringify(want) && got === X.MOV.canals(),
        (across ? 'from the west' : 'from the north') + ', ' + label, got);
    };
    builds = 0;
    trial(3, 6, 'the centre saves the most walking');
    m.blocked[id(0)] = m.blocked[id(6)] = 1;
    trial(1, 999, 'no way round, the first crossing wins the tie');
    check(!builds, 'flat banks do not need a full field at every crossing', builds);
    // One low step opens the top end again. Walking over a raised cell is the engine's decision.
    m.blocked[id(0)] = 0; m.types[1] = { h: 1 }; m.cells[id(0)] = 1;
    trial(5, 10, 'one end opens over a low step');
  }
} finally { field.update = update; L.map = map; }
done();
