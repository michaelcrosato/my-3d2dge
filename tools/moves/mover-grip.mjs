// Slippery ground (engine/my-3d2dge.js: a tile map's grip, section 13d, and E.Mover's traction, section 17y): ice, mud,
// oil under the ground views' body. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. the map's grip: frictionAt by a floor's tag and by a wall type's top, a slope's too; 1 everywhere else, and on a
//      map that names none
//   2. asked for nothing, it is what it was: without traction a body on ice goes as on plain ground, with no word of slip
//   3. the grip: a start, a stop and a turn take as much longer as the ground holds less; on plain ground nothing
//      changes; in the air it steers as ever
//   4. slip: a walk slips nothing, a start hardly; a hard turn at a run on ice wheels its arms and is saved; the rig's
//      state says slip meanwhile, and nothing of it on plain ground
//   5. down: a hard turn at a sprint on ice goes down: slipped for .8 s, no say, sliding on, the rig told slip: 1 and
//      sit; then it is up, its slip gone, and goes where the stick says
//   6. the worse the ground the sooner: on oil a turn at a run goes down, on mud nothing does
//   7. an analog body minds the grip the same way
//   8. with the downhill slide: slippery ground is steeper than it looks, and a seat slides on further
//   9. random input: every number a number, slip between 0 and 1, the same run twice
// Usage: node tools/moves/mover-grip.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const W = 80, ICE = .15, MUD = .6, OIL = .05;
// a field of one floor: every cell tagged 'rink', and the table says how well it holds (or there is no table: plain)
const field = grip => new E.TileMap({ rows: Array.from({ length: 60 }, () => '~'.repeat(W)), legend: { '~': { floor: 'rink' } }, friction: grip === 1 ? undefined : { rink: grip } });
const bodyOf = (o = {}) => new E.Mover(Object.assign({ x: 300, y: 480, r: 5, traction: true }, o));
/** run a body on a field of that grip: go(i, m) is its intent. sp: its speed each step; slip: its slip each step; down:
 *  the steps it was down; rig: the steps the rig's state said slip */
function run(grip, o, go, steps, map = field(grip)) {
  const m = bodyOf(o), R = { m, sp: [], slip: [], down: [], rig: [], pos: [], most: 0 };
  for (let i = 0; i < steps; i++) {
    m.update(DT, map, go(i, m)); const s = m.rigState();
    R.sp.push(Math.hypot(m.vx, m.vy)); R.slip.push(m.slip || 0); R.most = Math.max(R.most, m.slip || 0); if (m.slipped > 0) R.down.push(i); if (s.slip !== undefined) R.rig.push(i); R.pos.push(m.x, m.y, m.z);
  }
  return R;
}
const EAST = [1, 0], NORTH = [0, -1], WEST = [-1, 0], STILL = [0, 0], same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const span = a => a.length ? `${a[0]} to ${a[a.length - 1]}` : 'never', reach = (R, v) => R.sp.findIndex(s => s >= v);
const turnAt = (n, sprint) => i => ({ move: i < n ? EAST : NORTH, sprint });

console.log('\nSlippery ground (engine/my-3d2dge.js, sections 13d and 17y)\n');

console.log('1. the map\'s grip');
{
  const row = (s = '') => s + '.'.repeat(20 - s.length);
  const map = new E.TileMap({ rows: [row('~~~~....'), row('~~~~.Bs.'), row('~~~~....')], legend: { '~': { floor: 'ice' }, B: 1, s: 2 }, types: { 1: { h: 24, friction: .3 }, 2: { h: 16, slope: 'e', friction: .1 } }, friction: { ice: ICE, mud: MUD } });
  check('a floor\'s, by its tag', map.frictionAt(24, 24) === ICE && map.frictionAt(24, 24, 0) === ICE && map.frictionAt(72, 8) === 1, `${map.frictionAt(24, 24)} on the ice, ${map.frictionAt(72, 8)} beside it`);
  check('a wall type\'s, on its top: a block\'s and a slope\'s', map.frictionAt(88, 24, 24) === .3 && map.frictionAt(104, 24, 8) === .1, `${map.frictionAt(88, 24, 24)} on the block, ${map.frictionAt(104, 24, 8)} on the slope`);
  check('1 over the ground, not on it: in the air over the ice, and over a block\'s top', map.frictionAt(24, 24, 20) === 1 && map.frictionAt(88, 24, 60) === 1);
  map.setFloor(8, 0, 'mud');
  check('a floor tagged later, and a tag the table does not name', map.frictionAt(8 * 16 + 4, 4) === MUD && (map.setFloor(9, 0, 'sand'), map.frictionAt(9 * 16 + 4, 4)) === 1);
  check('a map that names none answers 1 everywhere', field(1).frictionAt(24, 24) === 1 && new E.TileMap({ w: 4, h: 4 }).frictionAt(8, 8) === 1);
}

console.log('2. asked for nothing');
{
  const go = i => ({ move: i < 200 ? EAST : i < 300 ? NORTH : STILL, sprint: i > 100, jumpPressed: i === 150 });
  const plain = run(1, { traction: false }, go, 400), ice = run(ICE, { traction: false }, go, 400), none = run(ICE, { traction: undefined }, go, 400);
  check('without traction a body on ice goes as on plain ground, step for step', same(plain.pos, ice.pos) && same(ice.pos, none.pos));
  check('with no word of slip: no field of it, and nothing in the rig\'s state', ice.rig.length === 0 && ice.m.slip === undefined && ice.m.grip === undefined && ice.m.slipped === undefined);
  const on = run(1, {}, go, 400);
  check('and with traction on plain ground it goes the same', same(plain.pos, on.pos) && on.most === 0 && on.rig.length === 0 && on.m.grip === 1);
}

console.log('3. the grip');
{
  const start = g => reach(run(g, {}, () => ({ move: EAST }), 400), 84), P = start(1), M = start(MUD), I = start(ICE);
  check('a start takes as much longer as the ground holds less', M > P * 1.5 && M < P * 2.2 && I > P * 6 && I < P * 9, `to its run in ${P} steps on plain ground, ${M} on mud, ${I} on ice`);
  const stop = g => { const R = run(g, {}, i => ({ move: i < 300 ? EAST : STILL }), 900); return R.pos[3 * 899] - R.pos[3 * 299]; }, sP = stop(1), sM = stop(MUD), sI = stop(ICE);
  check('a stop slides as much further', sM > sP * 1.4 && sI > sP * 5 && sI < sP * 9, `${f1(sP)} on plain ground, ${f1(sM)} on mud, ${f1(sI)} on ice`);
  const wide = g => { const R = run(g, {}, turnAt(300, false), 700); return R.pos[3 * 699] - R.pos[3 * 299]; }, wP = wide(1), wI = wide(ICE);
  check('a turn swings as much wider', wI > wP * 4, `${f1(wP)} on past the turn on plain ground, ${f1(wI)} on ice`);
  check('grip is the ground\'s under it, and 1 in the air', run(ICE, {}, () => ({ move: STILL }), 3).m.grip === ICE && run(ICE, {}, i => ({ move: STILL, jumpPressed: i === 2 }), 20).m.grip === 1);
  const air = g => { const R = run(g, {}, i => ({ move: i < 6 ? STILL : EAST, jumpPressed: i === 2 }), 60); return R.pos[3 * 59] - 300; };
  check('in the air it steers as ever: a standing jump on ice carries as far as one on plain ground', near(air(ICE), air(1)) && air(1) > 10, `${f1(air(ICE))} for ${f1(air(1))}`);
}

console.log('4. slip');
{
  const walk = run(ICE, {}, i => ({ move: i < 300 ? [.5, 0] : [0, -.5] }), 700), startR = run(ICE, {}, () => ({ move: EAST }), 300);
  check('a walk slips nothing, turn and all', walk.most < .02 && walk.rig.length === 0, `most ${f2(walk.most)}`);
  check('a start to a run hardly', startR.most < .2, `most ${f2(startR.most)}`);
  const T = run(ICE, {}, turnAt(300, false), 700), peak = T.slip.indexOf(T.most);
  check('a hard turn at a run on ice wheels its arms and is saved: its slip rises and is gone again, and it never goes down', T.most > .15 && T.most < 1 && T.down.length === 0 && T.slip[699] === 0 && peak > 300, `most ${f2(T.most)} on step ${peak}, back to 0 by step ${T.slip.findIndex((v, i) => i > peak && v === 0)}`);
  check('the rig\'s state says slip meanwhile, the body\'s own number, and at no other time', T.rig.length > 20 && T.rig.every(i => T.slip[i] > .02) && T.rig[0] > 300 && T.slip.every((v, i) => (v > .02) === T.rig.includes(i)), `said on steps ${span(T.rig)}`);
  const P = run(1, {}, turnAt(300, true), 700);
  check('on plain ground the same turn at a sprint slips nothing', P.most === 0 && P.rig.length === 0);
}

console.log('5. down');
{
  const R = run(ICE, {}, turnAt(400, true), 900), d0 = R.down[0], d1 = R.down[R.down.length - 1];
  check('a hard turn at a sprint on ice goes down, some way into the turn', d0 > 430 && d0 < 600 && R.slip[d0 - 1] < 1 && R.slip[d0] === 1, `down on step ${d0}, the turn began on 400`);
  check('for .8 s, and then it is up with its slip gone', d1 - d0 >= 94 && d1 - d0 <= 97 && R.slip[d1 + 1] === 0 && R.m.slipped === 0, `down ${span(R.down)}`);
  const m = bodyOf(), map = field(ICE); let s = null, sp0 = 0, sp1 = 0, y0 = 0, y1 = 0, jumped = false;
  for (let i = 0; i <= d0 + 60; i++) { m.update(DT, map, { move: i < 400 ? EAST : i > d0 ? WEST : NORTH, sprint: true, jumpPressed: i === d0 + 10 }); if (i === d0 + 1) { s = m.rigState(); sp0 = Math.hypot(m.vx, m.vy); y0 = Math.atan2(m.vy, m.vx); } if (i === d0 + 60) { sp1 = Math.hypot(m.vx, m.vy); y1 = Math.atan2(m.vy, m.vx); } if (i > d0 && !m.onGround) jumped = true; }
  check('down, the rig is told slip: 1 beside today\'s sit, with no legs running', s.slip === 1 && s.sit === true && s.vx === 0 && s.vy === 0 && s.air === false, JSON.stringify({ slip: s.slip, sit: s.sit, vx: s.vx }));
  check('it has no say: the stick turned and a jump pressed change nothing, and it slides on the way it went, slowing', !jumped && near(y0, y1, 1e-6) && sp1 < sp0 && sp1 > sp0 - 60 * DT * 300 * ICE - 1e-6 && sp1 > 20, `${f1(sp0)} to ${f1(sp1)} in half a second, the same way`);
  const after = run(ICE, {}, turnAt(400, true), 1400), up = after.down[after.down.length - 1] + 1;
  check('up again it goes where the stick says', after.down.length > 0 && after.pos[3 * 1399 + 1] < after.pos[3 * up + 1] - 100 && after.m.slipped === 0 && after.sp[up + 300] > 100, `up on step ${up}; ${f1(after.pos[3 * up + 1] - after.pos[3 * 1399 + 1])} north of there by the end (the field's edge), at ${f1(after.sp[up + 300])} 300 steps on`);
}

console.log('6. the worse the ground the sooner');
{
  const oil = run(OIL, {}, turnAt(600, false), 1000), mud = run(MUD, {}, turnAt(300, true), 800), mudBack = run(MUD, {}, i => ({ move: i < 300 ? EAST : WEST, sprint: true }), 800), oilWalk = run(OIL, {}, i => ({ move: i < 400 ? [.5, 0] : [0, -.5] }), 900);
  check('on oil a hard turn at a run goes down', oil.down.length > 0 && oil.down[0] > 600, `down on step ${oil.down[0]}, the turn began on 600`);
  check('on mud nothing does: a hard turn and a turn back at a sprint slip next to nothing', mud.down.length === 0 && mudBack.down.length === 0 && mud.most < .1 && mudBack.most < .1, `most ${f2(mud.most)} and ${f2(mudBack.most)}`);
  check('a walk on oil keeps its feet', oilWalk.down.length === 0 && oilWalk.most < .1, `most ${f2(oilWalk.most)}`);
  const lazy = run(ICE, { slipGain: 1 }, turnAt(400, true), 900), short = run(ICE, { slipDown: .3 }, turnAt(400, true), 900);
  check('slipGain and slipDown are the game\'s to set: a body slower to slip keeps its feet through a sprint\'s turn, and one sooner up is', lazy.down.length === 0 && short.down.length > 30 && short.down.length <= 37, `slipGain 1: never down; slipDown .3: down ${short.down.length} steps`);
}

console.log('7. an analog body');
{
  const start = g => reach(run(g, { analog: true }, () => ({ move: EAST }), 900), 80), P = start(1), I = start(ICE);
  check('is as much longer getting going on ice', I > P * 3, `to 80 in ${P} steps on plain ground, ${I} on ice`);
  const T = run(ICE, { analog: true }, turnAt(500, true), 1000), plain = run(1, { analog: true }, turnAt(500, true), 1000);
  check('and goes down in a hard turn at a sprint, where on plain ground it slips nothing', T.down.length > 0 && T.down[0] > 500 && plain.most === 0, `down on step ${T.down[0]}, the turn began on 500`);
}

console.log('8. with the downhill slide');
{
  const row = (s = '') => s + '.'.repeat(60 - s.length), types = g => ({ 1: { h: 16 }, 2: { h: 16, h0: 8, slope: 'w', friction: g }, 3: { h: 8, slope: 'w', friction: g }, 4: { h: 96 }, 5: { h: 96, h0: 64, slope: 'w' }, 6: { h: 64, h0: 32, slope: 'w' }, 7: { h: 32, slope: 'w' } });
  // a gentle hill (a fall of 1 to 2 over two cells) off a low top, of ground that holds like `g`
  const gentle = g => new E.TileMap({ rows: Array.from({ length: 12 }, () => row('PPPPab')), legend: { P: 1, a: 2, b: 3 }, types: types(g) });
  const slid = g => { const map = gentle(g), m = bodyOf({ x: 40, y: 96, z: 16, hillSlide: true }); let n = 0; for (let i = 0; i < 120; i++) { m.update(DT, map, { move: m.x < 66 ? EAST : STILL }); if (m.sliding) n++; } return [n, m]; };
  const dry = slid(1), icy = slid(ICE);
  check('slippery ground is steeper than it looks: a gentle slope it stands on when it holds, it slides down when it is ice', dry[0] === 0 && dry[1].x < 96 && icy[0] > 20 && icy[1].x > 96, `a fall of 1 to 2: standing at x ${f1(dry[1].x)} on plain ground; on ice sliding ${icy[0]} steps, to x ${f1(icy[1].x)}`);
  // a steep hill, then a floor of plain ground or of ice to slide out on
  const out = g => { const map = new E.TileMap({ rows: Array.from({ length: 12 }, () => 'PPPPabc' + '~'.repeat(53)), legend: { P: 4, a: 5, b: 6, c: 7, '~': { floor: 'rink' } }, types: types(1), friction: g === 1 ? undefined : { rink: g } }), m = bodyOf({ x: 40, y: 96, z: 96, hillSlide: true }); let said = false; for (let i = 0; i < 1500; i++) { m.update(DT, map, { move: said ? STILL : EAST }); if (m.sliding) said = true; } return m.x; };
  const oP = out(1), oI = out(ICE);
  check('and a seat slides on further on it', oI > oP + 150, `to x ${f1(oP)} on plain ground, ${f1(oI)} on ice (the hill\'s foot is at 112)`);
}

console.log('9. random input');
{
  const row = () => { let s = ''; for (let x = 0; x < W; x++) s += x % 20 < 8 ? '~' : x % 20 < 12 ? 'o' : x % 20 === 15 ? '#' : '.'; return s; };
  const map = new E.TileMap({ rows: Array.from({ length: 40 }, (_, y) => y % 9 === 4 ? '.'.repeat(W) : row()), legend: { '~': { floor: 'ice' }, o: { floor: 'oil' }, '#': 1 }, types: { 1: { h: 24, friction: .1 } }, friction: { ice: ICE, oil: OIL } });
  const go = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, out = [], down = 0, said = 0;
    const m = new E.Mover(Object.assign({ x: 200, y: 200, r: 5, traction: true }, o));
    for (let i = 0; i < 20000; i++) {
      if (i % 40 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .1 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .25, sprint: rnd() < .6, crouch: rnd() < .05 }; } else c = Object.assign({}, c, { jumpPressed: false });
      m.update(DT, map, c); if (i % 907 === 0) m.dodge(rnd() * 6.283); const st = m.rigState();
      for (const v of [m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.slip, m.grip, m.slipped || 0]) if (!Number.isFinite(v)) bad++;
      if (m.slip < 0 || m.slip > 1 || m.grip < 0 || m.grip > 1) bad++; if (m.slipped > 0) down++; if (st.slip !== undefined) said++;
      if (m.inHazard) m.respawn(); out.push(m.x, m.y, m.z, m.slip);
    }
    return { out, bad, down, said };
  };
  for (const o of [{}, { analog: true, ledge: true }, { acrobatics: true, climbAny: true, glide: true, staminaMax: 100, lively: true }, { acrobatics: true, analog: true, cut: .45, bonk: true, grab: true, airSteer: true, landBySpeed: true, hillSlide: true, walkOff: true }]) {
    const A = go(11, o), B = go(11, o);
    check(`${JSON.stringify(o)} with traction: 20000 steps`, A.bad === 0 && same(A.out, B.out) && A.down > 50 && A.said > A.down, `numbers out of bounds ${A.bad}, the same run twice ${same(A.out, B.out)}, steps down ${A.down}, steps the rig was told slip ${A.said}`);
  }
}
check('the engine warned of nothing', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nmover-grip: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-grip: all passed');
process.exit(problems.length ? 1 : 0);
