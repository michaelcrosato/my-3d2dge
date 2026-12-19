// Water with depth (engine/my-3d2dge.js, section 13e; the agent edition's tile map by the same names): how far the bed of a
// tile map's water lies under its surface. Each case with no browser, in both editions.
//   1. a map that names none answers 0 everywhere, and is the map it was
//   2. by floor tag: the map's depth table; dry floor, a wall and off the map have none
//   3. by the cell: a legend entry's own depth wins over its tag's, in rows given as a list or as one string
//   4. one cell as the game goes: map.setDepth, its tag's again with null, and the map's version moves
//   5. a wall put on a wet cell has none; taken away, the water is as deep as it was
//   6. a map built in code: setFloor and the table
//   7. the two editions answer the same
// Usage: node tools/moves/depth.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const ED = { full: load('full', { modules: [], console: quiet }), agent: load('agent', { modules: [], console: quiet }) };
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };

const ROWS = ['........', '.~~--ss.', '.~~--s#.', '........'];
const LEGEND = { '#': 1, '~': { floor: 'water', block: true }, '-': { floor: 'water', block: true, depth: 14 }, s: { floor: 'swamp' } };
const at = (map, cx, cy) => map.depthAt((cx + .5) * map.T, (cy + .5) * map.T);
const all = map => { const o = []; for (let cy = 0; cy < map.h; cy++) for (let cx = 0; cx < map.w; cx++) o.push(at(map, cx, cy)); return o.join(); };

console.log('\nWater with depth: how far a tile map\'s bed lies under its surface (section 13e), in both editions\n');
const sums = {};
for (const ed of ['full', 'agent']) {
  const E = ED[ed], mk = (o = {}) => new E.TileMap(Object.assign({ rows: ROWS, legend: LEGEND, types: { 1: { h: 32 } } }, o));
  console.log(`the ${ed} edition`);
  {
    const map = new E.TileMap({ rows: ROWS, legend: { '#': 1, '~': { floor: 'water', block: true }, '-': { floor: 'water', block: true }, s: { floor: 'swamp' } }, types: { 1: { h: 32 } } });
    check('1. a map that names none answers 0 everywhere, and holds no table', all(map).split(',').every(v => v === '0') && map.depth === null && map.version === 0 && typeof map.depthAt === 'function');
  }
  {
    const map = mk({ depth: { water: 48, swamp: 10 } });
    check('2. by floor tag: water 48, swamp 10', at(map, 1, 1) === 48 && at(map, 2, 2) === 48 && at(map, 5, 1) === 10 && at(map, 6, 1) === 10);
    check('   dry floor, a wall and off the map have none', at(map, 0, 0) === 0 && at(map, 7, 3) === 0 && at(map, 6, 2) === 0 && map.depthAt(-5, 20) === 0 && map.depthAt(20, 9999) === 0);
    check('   anywhere in the cell, the cell\'s depth', map.depthAt(16.01, 16.01) === 48 && map.depthAt(47.9, 47.9) === 48 && map.depthAt(15.99, 20) === 0);
    check('3. by the cell: a legend entry\'s own depth wins over its tag\'s', at(map, 3, 1) === 14 && at(map, 4, 2) === 14);
    const one = mk({ rows: '\n' + ROWS.join('\n') + '\n', depth: { water: 48, swamp: 10 } });
    check('   rows given as one string read the same', all(one) === all(map));
    const none = mk();
    check('   with no table, only the legend\'s cells have a depth', at(none, 3, 1) === 14 && at(none, 1, 1) === 0 && at(none, 5, 1) === 0);
    sums[ed] = all(map);
  }
  {
    const map = mk({ depth: { water: 48 } }), v0 = map.version;
    map.setDepth(1, 1, 20);
    check('4. one cell as the game goes: map.setDepth', at(map, 1, 1) === 20 && at(map, 2, 1) === 48 && map.version === v0 + 1, `version ${v0} to ${map.version}`);
    map.setDepth(1, 1, null);
    check('   null gives it its tag\'s again', at(map, 1, 1) === 48);
    map.setDepth(1, 1, 0); const z = at(map, 1, 1); map.setDepth(1, 1, -5); const n = at(map, 1, 1); map.setDepth(3, 1, null);
    check('   0 is none there, less than 0 the same, and a legend\'s own can be taken back', z === 0 && n === 0 && at(map, 3, 1) === 48);
    let threw = false; try { map.setDepth(-1, 0, 5); map.setDepth(99, 99, 5); } catch (e) { threw = true; }
    check('   off the map it does nothing', !threw && all(map).split(',').length === 32);
    map.setDepth(0, 0, 30);
    check('   a cell with no water tag can be given one of its own (the body that swims says what water is)', at(map, 0, 0) === 30);
  }
  {
    const map = mk({ depth: { water: 48 } });
    map.set(1, 1, 1); const walled = at(map, 1, 1); map.set(1, 1, 0);
    check('5. a wall put on a wet cell has none; taken away, the water is as deep as it was', walled === 0 && at(map, 1, 1) === 48);
  }
  {
    const map = new E.TileMap({ w: 6, h: 4, depth: { water: 30 } });
    const before = at(map, 2, 2); map.setFloor(2, 2, 'water', true);
    check('6. a map built in code: setFloor and the table', before === 0 && at(map, 2, 2) === 30 && at(map, 3, 2) === 0);
  }
  console.log('');
}
check('7. the two editions answer the same over the same map', sums.full === sums.agent && sums.full.length > 0, sums.full);
check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\ndepth: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\ndepth: all passed');
process.exit(problems.length ? 1 : 0);
