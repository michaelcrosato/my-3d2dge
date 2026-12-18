// The Mover's roll suite (engine/my-3d2dge.js, section 17b's roll as E.Mover plays it: a dodge and a landing roll): a
// roll stays where a body can be, scripted with no browser, at 120, 60 and 30 steps a second.
//   1. in the open: a dodge travels its whole distance, the way it is told; a roll a Mover plays takes the Mover's map
//      ({ map: null } rolls through walls, as a bare E.Action with no map does); a dodge before its first step stops too
//   2. at a wall: it stops at the wall's face, a thick wall or a thin one, and never has its centre in the wall
//   3. at the map's edge and at deep water: it stops there, out of the water
//   4. along a wall: a roll that meets a wall at a slant slides on along it
//   5. heights: a block it could not step onto stops it; a low step does not; it still rolls off a ledge and falls
//   6. a landing roll: a running jump that lands in front of a wall rolls up to the wall, not into it
//   7. random maps: thousands of dodges on maps of walls, blocks and water, at three step lengths: its centre is never
//      in a wall, out of the map or on water; the same roll in the open ends where the unclipped roll ends
// Usage: node tools/moves/mover-roll.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const f1 = v => (+v).toFixed(1), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 2: { h: 2 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 } };
const LEGEND = { s: 2, b: 3, T: 4, c: 5, '@': 'hero', '~': { floor: 'water', block: true } };
const row = (s, n = 20) => s + '.'.repeat(n - s.length), blank = row('');
/** where a body cannot be: a cell outside the map, a top it could not step onto, water at floor level */
const wrong = (map, b) => {
  const cx = Math.floor(b.x / map.T), cy = Math.floor(b.y / map.T), c = map.cell(cx, cy);
  return c < 0 || (c > 0 && map.types[c].h > b.z + 2) || (c === 0 && b.z <= 2 && !!map.blocked[cy * map.w + cx]);
};
/** dodge on a map: the hero stands at '@' (or at o.x, o.y), rolls toward dir, and the run goes on until the roll and any
 *  fall after it are over */
function roll(rows, dir, dist, o = {}, DT = 1 / 120) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 40 };
  const h = new E.Mover(Object.assign({ x: at.x, y: at.y }, o));
  for (let i = 0; i < 10; i++) h.update(DT, map, {});
  const R = { h, map, x0: h.x, y0: h.y, z0: h.z, act: h.dodge(dir, dist), wrong: 0, steps: 0, maxZ: h.z, minZ: h.z, fell: 0, path: [] };
  for (let i = 0; i < 1.5 / DT; i++) {
    h.update(DT, map, {}); if (h.action) { R.steps++; R.path.push([h.x, h.y]); if (wrong(map, h)) R.wrong++; }
    R.maxZ = Math.max(R.maxZ, h.z); R.minZ = Math.min(R.minZ, h.z); if (h.fell) R.fell = h.fell;
  }
  R.dx = h.x - R.x0; R.dy = h.y - R.y0; R.d = Math.hypot(R.dx, R.dy);
  return R;
}
const OPEN = [blank, blank, row('..@'), blank, blank];
const WALL = [blank, row('....T'), row('..@.T'), row('....T'), blank];        // a wall 100 high, its face 24 ahead (x 64)
const THICK = [blank, row('....TTTT'), row('..@.TTTT'), row('....TTTT'), blank];
const EDGE = [blank, blank, row('@'), blank, blank];                        // the map's edge 8 behind
const WATER = [blank, row('....~~~'), row('..@.~~~'), row('....~~~'), blank];
const LONG = [row('TTTTTTTTTTTTTTTTTTTT'), row('.'), row('..@'), blank, blank];   // a wall along the top, its face at y 16
const NEAR = [row('TTTTTTTTTTTTTTTTTTTT'), row('..@'), blank, blank, blank];      // the same wall, 8 from the hero
const BLOCK = [blank, row('....bb'), row('..@.bb'), row('....bb'), blank];     // a block 24 high: too high to step onto
const STEP = [blank, row('....ss'), row('..@.ss'), row('....ss'), blank];      // a step 2 high: a body walks up it
const TOP = [blank, row('ccc'), row('ccc'), row('ccc'), blank];              // a top 36 high, its edge at x 48

console.log('1. in the open');
{
  const A = roll(OPEN, 0), B = roll(OPEN, [0, 1], 20), C = roll(OPEN, Math.PI / 4, 40);
  check('a dodge travels its whole distance (34 unless told), the way it is told', near(A.dx, 34) && near(A.dy, 0, 1e-9) && near(B.dy, 20) && near(B.dx, 0, 1e-9) && near(C.d, 40) && near(C.dx, C.dy), `${f1(A.dx)}, ${f1(B.dy)}, ${f1(C.d)}`);
  check('it lasts .6 seconds and is never somewhere a body cannot be', A.steps >= 71 && A.steps <= 73 && !A.wrong && !B.wrong && !C.wrong, `${A.steps} steps`);
  // the same roll, played with no map: the action as it always was
  const map = new E.TileMap({ rows: WALL, legend: LEGEND, types: TYPES }), h = new E.Mover({ x: 40, y: 40 }), act = h.play('roll', { dir: 0 });
  for (let i = 0; i < 100; i++) h.update(1 / 120, map, {});
  check('a roll a Mover plays with no map stops at the wall of the map it steps on', near(h.x, 59, .01) && act.done, f1(h.x));
  const h0 = new E.Mover({ x: 40, y: 40 }), a0 = h0.play('roll', { dir: 0, map: null }); for (let i = 0; i < 100; i++) h0.update(1 / 120, map, {});
  const bare = { x: 40, y: 40, z: 0, r: 5 }, a1 = new E.Action('roll', { body: bare, dir: 0 }); for (let i = 0; i < 100; i++) a1.update(1 / 120);
  check('{ map: null }, and a bare E.Action with no map, roll as they always did (straight through the wall: the Mover is then pushed out of its far side)', near(h0.x, 85, .01) && a0.done && near(bare.x, 74, .01) && a1.done, `${f1(h0.x)}, ${f1(bare.x)}`);
  const h3 = new E.Mover({ x: 40, y: 40 }); h3.dodge(0, 45); for (let i = 0; i < 100; i++) h3.update(1 / 120, map, {});
  check('a dodge called before the hero\'s first step stops at the wall too', near(h3.x, 59, .01), f1(h3.x));
  const h2 = new E.Mover({ x: 40, y: 40 }); h2.play('roll', { dir: 0, map }); for (let i = 0; i < 100; i++) h2.update(1 / 120, map, {});
  check('a roll played with { map } stops at the wall', near(h2.x, 59, .01), f1(h2.x));
  const b = { x: 40, y: 40, z: 0, r: 5 }, a2 = new E.Action('roll', { body: b, dir: 0, map }); while (a2.update(1 / 60));
  check('so does a plain body in an E.Action', near(b.x, 59, .01) && a2.done, f1(b.x));
}

console.log('2. at a wall');
{
  const A = roll(WALL, 0), B = roll(THICK, 0, 60), C = roll(WALL, 0, 34, {}, 1 / 30);
  check('a dodge into a thin wall stops at its face', near(A.h.x, 59, .01) && !A.wrong && near(A.dy, 0, 1e-9), `ends at ${f1(A.h.x)} (the face is at 64, the body 5 wide)`);
  check('a long dodge into a thick wall stops at its face', near(B.h.x, 59, .01) && !B.wrong, f1(B.h.x));
  check('the same at 30 steps a second', near(C.h.x, 59, .01) && !C.wrong, f1(C.h.x));
  check('it plays out its roll at the wall and ends standing', A.steps >= 71 && A.steps <= 73 && A.h.onGround && !A.h.action && A.h.z === 0, `${A.steps} steps`);
  const D = roll(WALL, Math.PI);
  check('a dodge away from the wall is the open roll', near(D.dx, -34, .01) && !D.wrong, f1(D.dx));
}

console.log('3. the map edge and deep water');
{
  const A = roll(EDGE, Math.PI), B = roll(EDGE, -Math.PI / 2, 80), W = roll(WATER, 0);
  check("a dodge at the map's edge stops inside the map", near(A.h.x, 5, .01) && !A.wrong && A.path.every(p => p[0] >= 5 - 1e-6), f1(A.h.x));
  check('a long one toward the top edge too', near(B.h.y, 5, .01) && !B.wrong, f1(B.h.y));
  check("a dodge at deep water stops at the water's edge, out of the hazard", near(W.h.x, 59, .01) && !W.wrong && !W.h.inHazard, f1(W.h.x));
}

console.log('4. along a wall');
{
  const A = roll(LONG, [1, -1], 60), B = roll(NEAR, [1, -.2], 40);
  check('a roll that meets a wall at a slant slides on along it', near(A.h.y, 21, .01) && A.dx > 35 && !A.wrong, `${f1(A.dx)} along, ends ${f1(A.h.y - 16)} from the face`);
  check('a shallow one keeps nearly all its way', near(B.h.y, 21, .01) && B.dx > 38 && !B.wrong, `${f1(B.dx)} of 40`);
}

console.log('5. heights');
{
  const A = roll(BLOCK, 0), S = roll(STEP, 0), T = roll(TOP, 0, 34, { x: 24, y: 40, z: 36 });
  check('a block too high to step onto stops it', near(A.h.x, 59, .01) && !A.wrong, f1(A.h.x));
  check('a low step does not', near(S.dx, 34, .01) && !S.wrong, f1(S.dx));
  check('it still rolls off a ledge, and then falls', near(T.dx, 34, .01) && T.z0 === 36 && T.h.z === 0 && T.fell > 30 && !T.wrong, `fell ${f1(T.fell)}`);
}

console.log('6. a landing roll');
{
  // a sprinting jump off the floor: its landing rolls on (fall >= rollAt), here into a wall
  const far = [blank, row('............T'), row('.@..........T'), row('............T'), blank];
  const run = (rows, from) => {
    const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), h = new E.Mover({ x: from, y: 40 }), R = { rolled: false, wrong: 0, map, h };
    for (let i = 0; i < 600; i++) { h.update(1 / 120, map, { move: [i < 400 ? 1 : 0, 0], sprint: true, jumpPressed: i === 60 }); if (h.action && h.action.name === 'roll') { R.rolled = true; if (wrong(map, h)) R.wrong++; R.q = h.action._q; } }
    return R;
  };
  let hit = null; for (let from = 24; from <= 120 && !hit; from += 4) { const R = run(far, from); if (R.rolled && R.q && R.q.hit) hit = R; }
  check('a running jump that lands at a wall rolls up to the wall, not into it', !!hit && !hit.wrong && hit.h.x <= 12 * 16 - 5 + .01, hit ? `ends at ${f1(hit.h.x)} (the face is at ${12 * 16})` : 'no landing roll met the wall');
}

console.log('7. random maps');
{
  let s = 12345; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  let rolls = 0, met = 0, slid = 0, bad = 0, open = 0, openOff = 0, nan = 0;
  for (let m = 0; m < 300; m++) {
    const W = 14, H = 10, rows = [];
    for (let y = 0; y < H; y++) { let r = ''; for (let x = 0; x < W; x++) { const k = rnd(); r += k < .12 ? 'T' : k < .2 ? 'b' : k < .26 ? 'c' : k < .34 ? '~' : '.'; } rows.push(r); }
    const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES });
    for (let k = 0; k < 40; k++) {
      const x = rnd() * W * 16, y = rnd() * H * 16, g = map.groundAt(x, y, 5, 1e9, 2);
      if (!map.standable(x, y, g, 5)) continue;
      const DT = rnd() < .5 ? 1 / 60 : rnd() < .5 ? 1 / 30 : 1 / 120, h = new E.Mover({ x, y, z: g }); h.update(DT, map, {});
      if (!h.onGround || h.inHazard) continue;
      const a = rnd() * Math.PI * 2, d = 10 + rnd() * 60, x0 = h.x, y0 = h.y, act = h.dodge(a, d); if (!act) continue; rolls++;
      let was = false, ex = 0, ey = 0;
      while (h.action) { h.update(DT, map, {}); if (!h.action) break; ex = h.x; ey = h.y; if (wrong(map, h)) bad++; if (act._q && act._q.hit) was = true; if (![h.x, h.y, h.z].every(Number.isFinite)) nan++; }
      if (was) { met++; if (Math.hypot(ex - x0, ey - y0) > 8) slid++; }
      else { open++; if (Math.hypot(ex - (x0 + Math.cos(a) * d), ey - (y0 + Math.sin(a) * d)) > 1e-6) openOff++; }
    }
  }
  check('thousands of dodges, many of them into something', rolls > 5000 && met > 2000 && open > 1000, `${rolls} rolls, ${met} met a wall, an edge or water (${slid} of those still travelled)`);
  check('its centre is never in a wall, out of the map or on water', bad === 0 && nan === 0, `${bad} steps`);
  check('a roll that met nothing ends exactly where the open roll ends', openOff === 0, `${openOff} of ${open}`);
  check('no warning in any of it', !warns.length, warns[0]);
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ${problems.join('\n  ')}` : "\nok: the Mover's roll passes");
process.exit(problems.length ? 1 : 0);
