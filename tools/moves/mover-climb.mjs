// Climbing any wall (engine/my-3d2dge.js: E.Mover's climbAny, section 17c): the ground views' body holds on to a face and
// goes up, down and along it, and round its corners. Each case scripted with no browser, at the engine's own 120 steps a
// second. (Taking hold, the leap up, the top and the floor are in tools/contract-test.mjs.)
//   1. round a tower: at every corner it goes round as far off it as it holds on, as fast as along the face, turning as it
//      goes, with no leap, whichever way, of cells or a solid shape, at half size, whole and double
//   2. the stick as a person holds it, to one side of the screen, in each of the ground views: it goes on round the tower
//      as long as the stick is held, and never back and forth at a corner
//   3. at a corner: the stick let go, it stays there; pulled back, it goes back; a jump leaps up there; a crouch lets go,
//      clear of the block; the stick up alone pulls it up onto the top, down alone puts it on the floor; what is climbed
//      meanwhile counts
//   4. let go and held anew on the far side, the stick is read against the face it is on: right is right on the screen
//   5. an inner corner: it turns onto the wall across its way without a leap, and goes on along it
//   6. the game puts it somewhere else: it has let go, on a face, at a corner and on a top; a jump press later it climbs again
//   7. with the rest of a body on (clearance, as the playground's yard has it), on a shape that moves, and in a step of no
//      time: round as ever, never in the shape, every number a number
//   8. random input round towers and into corners, through a view, with leaps, hits and the game moving it: every number a
//      number, never in a wall, no leap along a face, the same run twice
// Usage: node tools/moves/mover-climb.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, T = 16, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), hyp = Math.hypot, near = (a, b, e = .01) => Math.abs(a - b) <= e;
E.SHAPES.mcTower = { parts: [['box', 'stone', [0, 0, 0], [48, 48, 200]]] };

// a tower 48 square and 200 high, its middle at (184, 120), of cells or one solid shape; ell: an arm 32 long and as high runs east off its south end
const row = (y, ell) => Array.from({ length: 24 }, (_, x) => (x >= 10 && x < 13 && y >= 6 && y < 9) || (ell && x >= 13 && x < 15 && y === 8) ? '#' : '.').join('');
const tower = (kind = 'cells', ell = false) => { const map = new E.TileMap({ rows: Array.from({ length: 16 }, (_, y) => kind === 'cells' ? row(y, ell) : '.'.repeat(24)), legend: { '#': 1 }, types: { 1: { h: 200 } } }); if (kind === 'solid') map.solid('mcTower', 184, 120, 0); return map; };
const SIDE = { '0,1': 'S', '1,0': 'E', '0,-1': 'N', '-1,0': 'W' }, side = m => m.wall ? SIDE[m.wall.nx + ',' + m.wall.ny] : '-';
/** how far the body's middle is from the tower, along the ground */
const off = (m, x = 184, y = 120) => { const dx = Math.abs(m.x - x) - 24, dy = Math.abs(m.y - y) - 24; return dx > 0 && dy > 0 ? hyp(dx, dy) : Math.max(dx, dy); };
/** a body on the tower's south face, 60 up */
const onto = (map, o = {}, up = 60) => { const r = o.r || 5, m = new E.Mover(Object.assign({ x: 184, y: 144 + r + 2, r, climbAny: true, staminaMax: 1e6 }, o)); m.facing = -Math.PI / 2; for (let i = 0; i < 900 && !(m.wall && m.z > up); i++) m.update(DT, map, { move: [0, -1], jumpPressed: !m.wall && i % 30 === 5 }); return m; };
/** a person's stick, as the engine reads it: held at [x, y] on the screen, with the buttons pressed on this step */
const pad = (x, y = 0, keys = []) => ({ move: () => [x, y], map: { jump: 1, crouch: 1, sprint: 1 }, down: () => false, pressed: a => keys.includes(a), value: () => 0 });

console.log('\nClimbing any wall: its corners (engine/my-3d2dge.js, section 17c)\n');

console.log('1. round a tower');
for (const kind of ['cells', 'solid']) {
  const bad = []; let worst = 0, n = 0;
  for (const [r, size] of [[5, 1], [2.5, .5], [10, 2]]) for (const way of [1, -1]) {
    const map = tower(kind), m = onto(map, size === 1 ? { r } : { r, size }), k = r + 1, faces = [side(m)]; let was = [m.x, m.y, m.facing], leap = 0, turn = 0, close = 99, far = 0, stood = 0, went = 0, steps = 0;
    for (let i = 0; i < 120 * 40 && faces.length < 5; i++) { m.update(DT, map, { move: [way, 0] }); if (!m.wall) break; const d = hyp(m.x - was[0], m.y - was[1]); leap = Math.max(leap, d); went += d; if (d < .01) stood++; turn = Math.max(turn, Math.abs(E.angDiff(was[2], m.facing))); close = Math.min(close, off(m)); far = Math.max(far, off(m)); if (side(m) !== faces[faces.length - 1]) faces.push(side(m)); was = [m.x, m.y, m.facing]; steps++; }
    const want = (way > 0 ? ['S', 'E', 'N', 'W', 'S'] : ['S', 'W', 'N', 'E', 'S']).join(), pace = 34 * .8 * DT; worst = Math.max(worst, leap); n += faces.length - 1;
    if (faces.join() !== want || !near(close, k, .02) || !near(far, k, .02) || leap > pace * 1.02 || went / steps < pace * .98 || stood > 1 || turn > .12) bad.push(`r ${r} way ${way}: ${faces.join()}, ${f2(close)} to ${f2(far)} off (${k}), ${f2(leap)} a step at the most, ${f2(went / steps)} on average (${f2(pace)}), still on ${stood}, turning ${f2(turn)} a step`);
  }
  check(`${kind === 'cells' ? 'of cells' : 'a solid shape'}: round every corner as far off it as it holds on, at the pace it has along a face, with no leap, at half size, whole and double, either way`, !bad.length, bad.slice(0, 3).join('; ') || `${n} corners, ${f2(worst)} a step at the most`);
}

console.log('2. the stick held to one side of the screen');
for (const id of ['iso', 'threequarter', 'topdown', 'brawler']) {
  const bad = [];
  for (const way of [1, -1]) { const map = tower(), m = onto(map), faces = [side(m)]; let leap = 0, was = [m.x, m.y]; for (let i = 0; i < 120 * 14; i++) { m.update(DT, map, pad(way), E.VIEWS[id]); if (!m.wall) break; leap = Math.max(leap, hyp(m.x - was[0], m.y - was[1])); was = [m.x, m.y]; if (side(m) !== faces[faces.length - 1]) faces.push(side(m)); }
    const order = way > 0 ? 'SENWSENW' : 'SWNESWNE', s = faces.join(''); if (!(s.length >= 5 && s.length <= 8 && order.startsWith(s)) || leap > .5) bad.push(`${way > 0 ? 'right' : 'left'}: ${s.slice(0, 24)}${s.length > 24 ? '...' : ''} (${s.length} faces), ${f2(leap)} a step`); }
  check(`${id}: it goes on round as long as it is held, right or left, a face after a face`, !bad.length, bad.join('; '));
}

console.log('3. at a corner');
{
  // half way round the tower's south-east corner
  const half = map => { const m = onto(map); for (let i = 0; i < 900 && !(m.x > 208 && m.y > 144); i++) m.update(DT, map, { move: [1, 0] }); for (let i = 0; i < 18; i++) m.update(DT, map, { move: [1, 0] }); return m; }, map = tower();
  const A = half(map), at = [A.x, A.y, A.z]; for (let i = 0; i < 120; i++) A.update(DT, map, { move: [0, 0] });
  check('the stick let go, it stays there, at the corner, turned half way', A.wall && A.x === at[0] && A.y === at[1] && A.z === at[2] && A.x > 208 && A.y > 144 && Math.abs(E.angDiff(A.facing, -Math.PI * 3 / 4)) < .6, `at ${f1(A.x)}, ${f1(A.y)}, facing ${f2(A.facing)}`);
  for (let i = 0; i < 60; i++) A.update(DT, map, { move: [-1, 0] });
  check('pulled back, it goes back to the face it came from, and along it', side(A) === 'S' && A.x < 208 && near(A.y, 150), `on ${side(A)} at ${f1(A.x)}, ${f1(A.y)}`);
  const B = half(map), z = B.z; B.update(DT, map, { move: [0, 0], jumpPressed: true }); const act = B.action && B.action.name, b0 = [B.x, B.y]; for (let i = 0; i < 60; i++) B.update(DT, map, { move: [0, 0] }); const up = B.z - z, still = near(B.x, b0[0]) && near(B.y, b0[1]); for (let i = 0; i < 120; i++) B.update(DT, map, { move: [1, 0] });
  check('a jump leaps up there, and it goes on round', act === 'climbJump' && up > 20 && still && side(B) === 'E' && near(B.x, 214), `${act}, ${f1(up)} up, then on ${side(B)} at ${f1(B.x)}, ${f1(B.y)}`);
  const C = half(map), c0 = [C.x, C.y]; C.update(DT, map, { move: [1, 0], crouch: true }); let near0 = 99; for (let i = 0; i < 200; i++) { C.update(DT, map, { move: [0, 0] }); near0 = Math.min(near0, off(C)); }
  check('a crouch lets go: it falls from there to the floor, clear of the block', !C.wall && C.onGround && C.z === 0 && hyp(C.x - c0[0], C.y - c0[1]) < 3 && near0 >= 5 - .01, `down at ${f1(C.x)}, ${f1(C.y)}, ${f1(near0)} from the block`);
  const ends = [['up', 60], ['down', 200]].map(([way, top]) => { const M = new E.TileMap({ rows: Array.from({ length: 16 }, (_, y) => row(y)), legend: { '#': 1 }, types: { 1: { h: top } } }), b = onto(M, { climbMax: 30 }, way === 'up' ? 20 : 40); for (let i = 0; i < 900 && !(b.x > 208 && b.y > 144); i++) b.update(DT, M, { move: [1, 0] }); for (let i = 0; i < 18; i++) b.update(DT, M, { move: [1, 0] }); let act = null; for (let i = 0; i < 900 && (b.wall || b.action); i++) { b.update(DT, M, { move: [0, way === 'up' ? -1 : 1] }); if (b.action) act = b.action.name; } return [act, b.onGround, b.z, top]; });
  check('there, the stick up alone pulls it up onto the top, and down alone puts it on the floor', ends[0][0] === 'climbUp' && ends[0][1] && ends[0][2] === 60 && !ends[1][0] && ends[1][1] && ends[1][2] === 0, ends.map(e => `${e[0] || 'no action'}, standing ${e[1]} at ${f1(e[2])}`).join('; '));
  const D = onto(map), d0 = D.z; for (let i = 0; i < 900 && side(D) !== 'E'; i++) D.update(DT, map, { move: [.7, -.7] }); const way = D.z - d0, n = D.x - 184 > 0; const F = onto(map); let k = 0; for (; k < 900 && side(F) !== 'E'; k++) F.update(DT, map, { move: [.7, -.7] }); const rose = F.z; for (let i = 0; i < 40; i++) F.update(DT, map, { move: [.7, -.7] });
  check('climbing as it goes round it goes on climbing', n && way > 15 && F.z - rose > 34 * .7 * 40 * DT * .9, `${f1(way)} up on the way to the corner, ${f1(F.z - rose)} in the third of a second round it`);
}

console.log('4. let go, and held anew');
{
  const view = E.VIEWS.threequarter, map = tower(), m = onto(map); let i = 0; for (; i < 2000 && !(side(m) === 'N' && m.x < 190); i++) m.update(DT, map, pad(1), view);
  const a = m.x; for (let k = 0; k < 10; k++) m.update(DT, map, pad(0), view); const b = m.x; for (let k = 0; k < 30; k++) m.update(DT, map, pad(1), view);
  check('on the far side the stick held on takes it on round, west; let go and held anew, right is right on the screen, east', side(m) === 'N' && a < 190 && near(a, b, .3) && m.x > b + 5, `west to x ${f1(a)}, then east to ${f1(m.x)}`);
}

console.log('5. an inner corner');
{
  // along the tower's east face, from its north end, to the arm that runs east off its south end
  const map = tower('cells', true), m = onto(map, { x: 214, y: 100 }, -1); m.x = 214; m.y = 100; m.facing = Math.PI; m.wall = null; m.z = 0; m.onGround = true; for (let i = 0; i < 400 && !(m.wall && m.z > 60); i++) m.update(DT, map, m.wall ? { move: [0, -1] } : { move: [-1, 0], jumpPressed: i % 30 === 5 });
  const on = side(m); let was = [m.x, m.y, m.facing], leap = 0, turn = 0, t = 0; const faces = [on]; for (let i = 0; i < 400; i++) { m.update(DT, map, { move: [-1, 0] }); leap = Math.max(leap, hyp(m.x - was[0], m.y - was[1])); turn = Math.max(turn, Math.abs(E.angDiff(was[2], m.facing))); was = [m.x, m.y, m.facing]; if (side(m) !== faces[faces.length - 1]) { faces.push(side(m)); t = i; } if (faces.length === 2 && i > t + 60) break; }
  check('it turns onto the wall across its way, with no leap and no snap, and goes on along it', on === 'E' && faces.join('') === 'EN' && leap < .6 && turn < .25 && m.x > 222 && near(m.y, 122), `${faces.join('')}, ${f2(leap)} a step at the most, turning ${f2(turn)}; then at ${f1(m.x)}, ${f1(m.y)}`);
}

console.log('6. put somewhere else');
{
  const map = tower(), say = m => `${m.wall ? 'holding ' + side(m) : 'let go'} at ${f1(m.x)}, ${f1(m.y)}, ${f1(m.z)}`;
  const A = onto(map); A.x = 60; A.y = 60; A.update(DT, map, { move: [0, 0] }); const a = !A.wall && A.x === 60 && A.y === 60; for (let i = 0; i < 200; i++) A.update(DT, map, { move: [0, 0] });
  check('off in the open it has let go, and falls from there', a && A.onGround && A.z === 0 && A.x === 60, say(A));
  const B = onto(map); B.x = 184; B.y = 120; B.z = 200; for (let i = 0; i < 30; i++) B.update(DT, map, { move: [0, 0] });
  check('on the tower\'s top it stands there, not in the tower', !B.wall && B.onGround && B.z === 200 && B.x === 184 && B.y === 120, say(B));
  const C = onto(map); for (let i = 0; i < 900 && !(C.x > 208 && C.y > 144); i++) C.update(DT, map, { move: [1, 0] }); for (let i = 0; i < 10; i++) C.update(DT, map, { move: [1, 0] }); C.x = 184; C.y = 120; C.z = 200; for (let i = 0; i < 30; i++) C.update(DT, map, { move: [1, 0] });
  check('from a corner too', !C.wall && C.onGround && C.z === 200 && C.x > 184, say(C));
  A.x = 184; A.y = 152; A.facing = -Math.PI / 2; for (let i = 0; i < 60 && !A.wall; i++) A.update(DT, map, { move: [0, -1], jumpPressed: i === 5 }); for (let i = 0; i < 30; i++) A.update(DT, map, { move: [1, 0] });
  check('and it takes hold again as ever, with nothing left of the corner it was at', side(A) === 'S' && near(A.y, 150) && A.x > 184, say(A));
}

console.log('7. with the rest of a body, on a shape that moves, in no time');
{
  const YARD = { vault: 16, acrobatics: true, grab: true, lively: true, hitSides: true, clearance: true, crouchSlide: true, forces: true, rollOn: true, sidle: true, ledge: true, shove: true, analog: true, crawl: true, cut: .45, bonk: true, airSteer: true, landBySpeed: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, stumble: true, riseRunning: true, cover: true };
  const bad = []; for (const way of [1, -1]) { const map = tower(), m = onto(map, YARD), faces = [side(m)]; let leap = 0, was = [m.x, m.y]; for (let i = 0; i < 120 * 14; i++) { m.update(DT, map, pad(way), E.VIEWS.iso); if (!m.wall) { faces.push('let go'); break; } leap = Math.max(leap, hyp(m.x - was[0], m.y - was[1])); was = [m.x, m.y]; if (side(m) !== faces[faces.length - 1]) faces.push(side(m)); } if (faces.length < 5 || faces.includes('let go') || leap > .5) bad.push(`${way > 0 ? 'right' : 'left'}: ${faces.join('')}, ${f2(leap)} a step`); }
  check('the playground yard\'s body (clearance, crawl and the rest): round a tower as ever', !bad.length, bad.join('; '));
  const moving = []; for (const [vx, vy] of [[20, 0], [-20, 0], [0, 20]]) for (const way of [1, -1]) { const map = tower('solid'), s = map.solids[0]; let px = 184, py = 120; const m = onto(map); let inside = 0, n = 0, f = side(m), held = true; for (let i = 0; i < 120 * 12; i++) { px += vx * DT; py += vy * DT; map.moveSolid(s, px, py, 0); m.update(DT, map, { move: [way, 0] }); if (!m.wall) { held = false; break; } if (off(m, px, py) < 0) inside++; if (side(m) !== f) { n++; f = side(m); } } if (!held || inside || n > 8) moving.push(`(${vx}, ${vy}) ${way}: ${held ? '' : 'let go, '}${inside} steps in it, ${n} corners`); }
  check('round a solid shape that moves under its hands: never in it, and on round', !moving.length, moving.join('; '));
  const map = tower(), m = onto(map); for (let i = 0; i < 900 && !(m.x > 208 && m.y > 144); i++) m.update(DT, map, { move: [1, 0] }); for (let i = 0; i < 10; i++) m.update(DT, map, { move: [1, 0] }); const at = [m.x, m.y]; m.update(0, map, { move: [1, 0] }); const rs = m.rigState();
  check('a step of no time in a corner moves nothing, and every number is one', m.x === at[0] && m.y === at[1] && [m.vx, m.vy, m.vz, rs.vx, rs.vy].every(Number.isFinite), `${m.vx}, ${m.vy}`);
}

console.log('8. random input');
{
  const ids = ['iso', 'threequarter', 'topdown', 'brawler'];
  const once = seed => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, map = tower('cells', true); map.solid('mcTower', 320, 120, 0);
    const m = onto(map, { acrobatics: true, ledge: seed % 2 === 0, glide: seed % 3 === 0, analog: seed % 4 < 2, climbMax: 30, staminaMax: 100 }); let c = pad(0), view = E.VIEWS.iso, bad = 0, inside = 0, leaps = 0, held = 0, round = 0, f = '', sum = 0, was = null;
    for (let i = 0; i < 24000; i++) {
      const n = i % 1600; let moved = false; if (n === 800) m.clearance = !m.clearance;   // (half its climbs with clearance on: section 19h keeps words of its own)
      if (n === 0) { view = E.VIEWS[ids[i / 1600 % 4]]; m.place(184 + rnd() * 10, 151, 0); m.facing = -Math.PI / 2; m.stamina = 100; c = pad(0, -1); moved = true; } else if (n === 5 || n === 35) c = pad(0, -1, ['jump']); else if (n < 130) c = pad(0, -1);   // (to the tower's foot, and up it, so that it climbs whatever the numbers are)
      else if (n % 80 === 10) { const l = rnd() < .12 ? 0 : 1, a = rnd(); c = pad(rnd() < .5 ? -l : l, a < .2 ? -l : a < .4 ? l : 0, rnd() < .12 ? ['jump'] : rnd() < .04 ? ['crouch'] : []); } else c = pad(...c.move());
      if (n > 130 && rnd() < .0006) { m.x = 30 + rnd() * 320; m.y = 30 + rnd() * 50; m.z = 0; moved = true; } if (rnd() < .0004) m.knock(rnd() * 6.283);   // (the game puts it out in the open, by its numbers alone)
      const hold = !!m.wall; m.update(DT, map, c, view); const rs = m.rigState();
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || Object.values(rs).some(v => typeof v === 'number' && !Number.isFinite(v))) bad++;
      if (!m.action && !m.hanging && map.heightAt(m.x, m.y) > m.z + 2.5) inside++;
      if (m.wall && hold && !moved && !m.action && was && hyp(m.x - was[0], m.y - was[1]) > 1.2) leaps++;
      if (m.wall) { held++; const k = side(m); if (f && k !== f) round++; f = k; } else f = '';
      was = [m.x, m.y]; sum = (sum * 31 + Math.round(m.x * 100) + Math.round(m.y * 100) * 7 + Math.round(m.z * 100) * 13) % 2147483647;
    }
    return { bad, inside, leaps, held, round, sum };
  };
  const R = [1, 2, 3, 4, 5, 6].map(once), t = k => R.reduce((a, r) => a + r[k], 0);
  check('24000 steps six times over: every number a number, never in a wall, no leap along a face', !t('bad') && !t('inside') && !t('leaps'), `${t('bad')} not numbers, ${t('inside')} in a wall, ${t('leaps')} leaps`);
  check('it climbed, and went round corners', R.every(r => r.held > 2000) && t('round') > 40, `${R.map(r => r.held).join(', ')} steps on a wall, ${R.map(r => r.round).join(', ')} corners`);
  check('the same run twice', once(3).sum === R[2].sum);
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nmover-climb: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-climb: all passed');
process.exit(problems.length ? 1 : 0);
