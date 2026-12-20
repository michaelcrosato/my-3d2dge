// The downhill slide (engine/my-3d2dge.js: E.Mover's hillSlide, section 17x, on a tile map's slopes, section 13c): past
// the steepest grade it can walk, the ground views' body sits down and slides. Each case scripted with no browser, at the
// engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without hillSlide a steep hill is walked, with no word of a slide
//   2. it sits and slides: from the step after its feet are on steep ground, down its fall line, faster and faster,
//      with its feet on the ground; the rig's state says slideOn: 'seat' on those steps and no others
//   3. how steep: a gentle slope is walked; steep moves the line; a wall type's slide: true is a slide however gentle,
//      and slide: false never one
//   4. up it: its feet scrabble (it gets nowhere, its legs running), then it sits and slides back; standing still on
//      steep ground it sits at once
//   5. the stick: across the way it goes it turns it, against it it brakes (on steep ground never to a stop)
//   6. out: a jump at any time, with the speed it has; on ground it can walk it slides on, slowing, and with the stick
//      let go stops and stands; with the stick held it is up and running once slower than its run, at the speed it has
//   7. a lip: off a rise that ends in a drop it is thrown up and out; off a slope's end it flies on downward
//   8. a wall takes the speed that went into it; a hit, a roll and a throw end the slide
//   9. with the other parts on (an analog body, air steering, a landing by its speed, the tricks): it slides the same;
//      off a slope's end a body with walkOff says it is off an edge, and thrown up off a lip it does not
//  10. random input over hills: every number a number, never under the ground, the same run twice
// Usage: node tools/moves/mover-slide.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
const W = 60, row = (s = '') => s + '.'.repeat(W - s.length);
// a top 96 high (cells 0 to 3), a hill down east from it in three cells (x 64 to 112: a fall of 2 to 1), then the floor.
// `after` is what stands on the floor east of the foot (from x 112): a lip, a wall, a gentle slope
const TYPES = { 1: { h: 96 }, 2: { h: 96, h0: 64, slope: 'w' }, 3: { h: 64, h0: 32, slope: 'w' }, 4: { h: 32, slope: 'w' }, 5: { h: 16, slope: 'e' }, 6: { h: 8, slope: 'e' }, 7: { h: 60 },
  8: { h: 96, h0: 88, slope: 'w' }, 9: { h: 88, h0: 80, slope: 'w' }, 10: { h: 80, h0: 32, slope: 'w', slide: false }, 11: { h: 96, h0: 88, slope: 'w', slide: true } };
const LEGEND = { P: 1, a: 2, b: 3, c: 4, L: 5, l: 6, '#': 7, g: 8, h: 9, s: 10, u: 11 };
const hill = (after = '', hillCells = 'abc') => new E.TileMap({ rows: Array.from({ length: 16 }, (_, y) => y >= 3 && y <= 12 ? row('PPPP' + hillCells + after) : row()), legend: LEGEND, types: TYPES });
const HILL = hill(), Y = 120, EAST = [1, 0], WEST = [-1, 0], STILL = [0, 0];
const bodyOf = (o = {}) => new E.Mover(Object.assign({ x: 40, y: Y, z: 96, r: 5, hillSlide: true, hopMax: 0, gapAssist: false, climb: false }, o));
/** run a body: go(i, m) is its intent each step. slid: the steps sliding was true; rig: the steps the rig's state said
 *  slideOn; air: its steps in the air; top: its highest speed along the ground; off: how far its feet were from the
 *  ground at the most, on the ground */
function run(o, go, { steps = 400, map = HILL, each = null } = {}) {
  const m = bodyOf(o), R = { m, slid: [], rig: [], air: 0, top: 0, off: 0, vzMax: -1e9, over: 0, sp: [], pos: [] };
  for (let i = 0; i < steps; i++) {
    m.update(DT, map, typeof go === 'function' ? go(i, m, R) : { move: go });
    const sp = Math.hypot(m.vx, m.vy), s = m.rigState();
    if (m.sliding) R.slid.push(i); if (s.slideOn) R.rig.push(i); R.sp.push(sp); R.pos.push(m.x, m.y, m.z); R.top = Math.max(R.top, sp);
    if (m.onGround) R.off = Math.max(R.off, Math.abs(m.z - map.heightAt(m.x, m.y))); else { R.air++; R.vzMax = Math.max(R.vzMax, m.vz); R.over = Math.max(R.over, m.z - map.heightAt(m.x, m.y)); }
    if (each) each(i, m, R, s);
  }
  return R;
}
const span = a => a.length ? `${a[0]} to ${a[a.length - 1]}` : 'never', same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
// walk east onto the hill, and from the step it slides hold the stick at `then`
const onto = then => (i, m, R) => ({ move: R.slid.length ? then : EAST });

console.log('\nThe downhill slide (engine/my-3d2dge.js, section 17x)\n');

console.log('1. asked for nothing');
{
  const R = run({ hillSlide: false }, EAST, { steps: 200 }), N = run({ hillSlide: undefined }, EAST, { steps: 200 });
  check('without hillSlide a steep hill is walked, at its run: no slide and no word of one', R.slid.length === 0 && R.rig.length === 0 && R.air === 0 && Math.abs(R.top - 85) < 1e-9 && R.m.sliding === undefined && R.m.x > 150, `to x ${f1(R.m.x)} at ${f1(R.top)} at the most`);
  check('hillSlide: false is the same body as none', same(R.pos, N.pos));
}

console.log('2. it sits and slides');
{
  let on = -1; const R = run({}, onto(STILL), { steps: 300, each: (i, m) => { if (on < 0 && m.x >= 64) on = i; } });
  const foot = R.pos.findIndex((v, k) => k % 3 === 0 && v >= 112) / 3, grow = R.sp.slice(R.slid[0], foot).every((v, k, a) => !k || v > a[k - 1]);
  check('from the step after its feet are on steep ground', R.slid[0] === on + 1, `on the hill on step ${on}, sliding from ${R.slid[0]}`);
  check('down its fall line, faster every step, to more than twice its run at the foot', grow && R.sp[foot] > 170 && Math.abs(R.m.y - Y) < 1e-9, `${f1(R.sp[R.slid[0]])} to ${f1(R.sp[foot])} at the foot on step ${foot}`);
  check('with its feet on the ground all the way', R.air === 0 && R.off < 1e-9);
  check('the rig\'s state says slideOn: \'seat\' on those steps and no others, beside today\'s sit', same(R.slid, R.rig) && R.slid.length > 60, `sliding ${span(R.slid)}`);
  const m = bodyOf(); for (let i = 0; i < 60; i++) m.update(DT, HILL, { move: EAST }); const s = m.rigState();
  check('and no legs running under it: no speed along the ground, not in the air', m.sliding && s.slideOn === 'seat' && s.sit === true && s.vx === 0 && s.vy === 0 && s.air === false, JSON.stringify({ slideOn: s.slideOn, sit: s.sit, vx: s.vx, air: s.air }));
  check('it faces the way it goes', Math.abs(E.angDiff ? E.angDiff(m.facing, 0) : m.facing) < .05, `facing ${f2(m.facing)}`);
  check('on the level again, sliding is false and the rig says nothing of it', R.m.sliding === false && !R.m.rigState().slideOn && R.m.onGround);
}

console.log('3. how steep');
{
  const gentle = hill('', 'ghs'), G = run({}, EAST, { steps: 91, map: gentle });
  check('a gentle slope is walked', G.slid.length === 0 && G.pos[3 * 90] > 96 && Math.abs(G.top - 85) < 1e-9 && G.air === 0, `a fall of 1 to 2 for two cells: past it at x ${f1(G.pos[3 * 90])} on step 90, sliding ${span(G.slid)}`);
  const S = run({ steep: .4 }, EAST, { steps: 120, map: gentle });
  check('steep: .4 makes it a slide', S.slid.length > 0 && S.slid[0] < 60, `sliding from step ${S.slid[0]}`);
  const H = run({ steep: 3 }, EAST, { steps: 200 });
  check('steep: 3 makes the steep hill a walk', H.slid.length === 0 && Math.abs(H.top - 85) < 1e-9 && H.m.x > 150);
  const chute = hill('', 'uhs'), C = run({}, EAST, { steps: 70, map: chute });
  check('a wall type\'s slide: true is a slide however gentle', C.slid.length > 0 && C.slid[0] < 50, `a fall of 1 to 2 marked slide: sliding from step ${C.slid[0]}`);
  const stair = hill('', 'ghs'), T = run({}, (i, m) => ({ move: m.x < 97 ? EAST : STILL }), { steps: 400, map: stair });
  check('and slide: false never one, however steep: it stands on it', !T.slid.some(i => T.pos[3 * i] >= 96 && T.pos[3 * i] < 112) && T.m.x > 96 && T.m.x < 112 && T.m.onGround && T.m.z > 32, `it stands at x ${f1(T.m.x)}, ${f1(T.m.z)} up, on a fall of 3 to 1 marked slide: false`);
}

console.log('4. up it');
{
  const R = run({ x: 130, z: 0 }, WEST, { steps: 200 }), first = R.pos.findIndex((v, k) => k % 3 === 0 && v < 112) / 3;
  const lowest = Math.min(...R.pos.filter((v, k) => k % 3 === 0)), scr = [];
  const m = bodyOf({ x: 130, z: 0 }); for (let i = 0; i < R.slid[0]; i++) { m.update(DT, HILL, { move: WEST }); const s = m.rigState(); if (!m.sliding && m.x < 112 && Math.abs(s.vx + 85) < 1e-9 && !s.slideOn && Math.hypot(m.vx, m.vy) < 85) scr.push(i); }
  check('its feet scrabble: for a fifth of a second it gets nowhere, then it sits', R.slid[0] - first >= 22 && R.slid[0] - first <= 26 && lowest > 100, `on the hill on step ${first}, sitting on ${R.slid[0]}; no further up it than x ${f1(lowest)} (its foot is at 112)`);
  check('scrabbling, its legs run at its run\'s speed though it gets nowhere, and the rig says no slide yet', scr.length >= 20 && scr[0] >= first && scr[scr.length - 1] === R.slid[0] - 1, `the rig is told a run on steps ${span(scr)}`);
  check('then it slides back down to the foot', R.slid.length > 20 && R.pos[3 * R.slid[R.slid.length - 1]] > R.pos[3 * R.slid[0]]);
  const Z = run({ x: 130, z: 0, scrabble: 0 }, WEST, { steps: 60 }), f0 = Z.pos.findIndex((v, k) => k % 3 === 0 && v < 112) / 3;
  check('scrabble: 0 sits at once', Z.slid[0] === f0 + 1, `on the hill on step ${f0}, sitting on ${Z.slid[0]}`);
  const St = run({ x: 80, z: 64 }, STILL, { steps: 200 });
  check('standing still on steep ground it sits at once and slides', St.slid[0] === 0 && St.m.x > 112, `sliding from step ${St.slid[0]}, to x ${f1(St.m.x)}`);
  const J = run({ x: 130, z: 0 }, (i, m) => ({ move: WEST, jumpPressed: m.x < 110 && m.onGround && !J0.done && (J0.done = true) }), { steps: 50 });
  check('a jump pressed on steep ground is a jump', J.air >= 10 && J.vzMax > 200 && J.slid.length === 0, `${J.air} steps in the air, up the hill`);
}
function J0() {}

console.log('5. the stick');
{
  const plain = run({}, onto(STILL), { steps: 110 }), south = run({}, onto([0, 1]), { steps: 110 }), north = run({}, onto([0, -1]), { steps: 110 });
  check('across the way it goes it turns it: to its right hand and to its left', south.m.y > Y + 12 && north.m.y < Y - 12 && Math.abs(south.m.y - Y + (north.m.y - Y)) < 1e-6 && Math.abs(plain.m.y - Y) < 1e-9, `to y ${f1(south.m.y)} and ${f1(north.m.y)} from ${Y}`);
  const at = (R, x) => R.sp[R.pos.findIndex((v, k) => k % 3 === 0 && v >= x) / 3], brake = run({}, onto(WEST), { steps: 400 }), push = run({}, onto(EAST), { steps: 110 });
  check('against it it brakes: slower at the foot', at(brake, 111) < at(plain, 111) - 20, `${f1(at(brake, 111))} for ${f1(at(plain, 111))}`);
  check('but on steep ground never to a stop: it comes down all the same', brake.pos.some((v, k) => k % 3 === 0 && v >= 112) && brake.sp.slice(brake.slid[0] + 30, brake.slid[0] + 60).every(v => v > 20));
  check('with the way it goes it changes nothing on the hill', Math.abs(at(push, 111) - at(plain, 111)) < 1e-9);
}

console.log('6. out');
{
  const J = run({}, (i, m, R) => ({ move: EAST, jumpPressed: i === 55 }), { steps: 120 }), before = J.sp[54], after = J.sp[55];
  check('a jump at any time leaves it, with the speed it has', J.slid.includes(54) && !J.slid.includes(55) && !J.slid.includes(56) && Math.abs(after - before) < 6 && J.vzMax > 200, `${f1(before)} along the ground before the jump, ${f1(after)} on its first step`);
  const L = run({}, onto(STILL), { steps: 400 }), end = L.slid[L.slid.length - 1], foot = L.pos.findIndex((v, k) => k % 3 === 0 && v >= 112) / 3;
  const slowing = L.sp.slice(foot + 1, end).every((v, k, a) => !k || v < a[k - 1]);
  check('on ground it can walk it slides on, slowing', end - foot > 60 && slowing, `${end - foot} steps on the floor, from ${f1(L.sp[foot])}`);
  check('let go, it slides to a stop and stands', L.m.sliding === false && L.sp[L.sp.length - 1] === 0 && L.m.onGround && L.m.x > 180, `it stands at x ${f1(L.m.x)}`);
  const H = run({}, EAST, { steps: 400 }), up = H.slid[H.slid.length - 1] + 1, jump = Math.abs(H.sp[up] - H.sp[up - 1]);
  check('the stick held, it is up and running once slower than its run, at the speed it has', H.sp[up - 1] < 85.5 && H.sp[up - 1] > 80 && jump < 6 && H.sp[up + 20] > 84.9 && up < L.slid[L.slid.length - 1], `up on step ${up} at ${f1(H.sp[up - 1])}, then ${f1(H.sp[up + 20])}; let go it slid until ${end}`);
  const Q = run({}, (i, m) => ({ move: EAST, jumpPressed: m.sliding && m.x > 130 && !Q0.done && (Q0.done = true) }), { steps: 300 });
  check('on the level a jump leaves it too', Q.air > 30 && Q.vzMax > 200);
}
function Q0() {}

console.log('7. a lip');
{
  const lip = hill('...L'), R = run({}, onto(STILL), { steps: 300, map: lip }), plain = run({}, onto(STILL), { steps: 300 });
  check('off a rise that ends in a drop it is thrown up and out', R.vzMax > 60 && R.over > 20 && R.air > 35 && plain.air === 0, `it leaves the lip rising at ${f1(R.vzMax)}, ${f1(R.over)} over the floor at its highest (the lip is 16 high), ${R.air} steps in the air`);
  check('it leaves as its middle passes the edge, not hung on its rim', R.pos[3 * (R.slid[R.slid.length - 1] + 1)] < 177.5, `in the air from x ${f1(R.pos[3 * (R.slid[R.slid.length - 1] + 1)])} (the edge is at 176)`);
  const walk = run({ hillSlide: false }, EAST, { steps: 300, map: lip });
  check('a body that walks over the same lip is thrown nowhere', walk.vzMax < 0 && walk.over <= 16.01, `${f1(walk.over)} over the floor at its highest`);
  // a slope that ends in a drop: a top, a fall of 2 to 1 for two cells, then nothing under it but the floor 32 down
  const cut = hill('', 'ab'), C = run({}, onto(STILL), { steps: 120, map: cut }), off = C.slid[C.slid.length - 1] + 1;
  let vz = 0; { const m = bodyOf(); for (let i = 0; i <= off; i++) m.update(DT, cut, { move: m.sliding ? STILL : EAST }); vz = m.vz; }
  check('off a slope\'s end it flies on downward, with the speed the slope gave it', vz < -200 && C.air > 3, `falling at ${f1(-vz)} on its first step in the air`);
}

console.log('8. what stops it');
{
  const wall = hill('....#'), R = run({}, onto(STILL), { steps: 300, map: wall });
  check('a wall takes the speed that went into it, and it does not go through', R.m.x <= 176 - 5 + 1e-6 && R.sp[R.sp.length - 1] === 0 && R.m.sliding === false, `it stops at x ${f1(R.m.x)} (the wall is at 176)`);
  const K = run({}, (i, m) => { if (i === 60) m.knock(0); return { move: EAST }; }, { steps: 70 });
  check('a hit ends it', K.slid.includes(59) && !K.slid.includes(61) && K.m.stun >= 0, `sliding ${span(K.slid)}`);
  const D = run({}, (i, m) => { if (i === 60) m.dodge(0); return { move: EAST }; }, { steps: 64 });
  check('so does a roll', D.slid.includes(59) && !D.slid.includes(61) && !D.slid.includes(62));
}

console.log('9. with the other parts on');
for (const o of [{ analog: true }, { airSteer: true, landBySpeed: true, cut: .45 }, { acrobatics: true, bonk: true, lively: true, ledge: true }]) {
  const lip = hill('...L'), R = run(o, EAST, { steps: 400, map: lip }), foot = R.pos.findIndex((v, k) => k % 3 === 0 && v >= 112) / 3;
  check(`${JSON.stringify(o)}: it sits, slides down with its feet on the hill and is going faster than its run at the foot`, R.slid.length > 30 && R.sp[foot] > 150 && R.rig.length === R.slid.length && R.pos.every(v => Number.isFinite(v)), `${f1(R.sp[foot])} at the foot, sliding ${span(R.slid)}`);
}
{
  const J = run({ airSteer: true }, (i, m) => ({ move: EAST, jumpPressed: i === 55 }), { steps: 90 });
  check('a body that steers in the air keeps the whole of its speed through the jump out', Math.abs(J.sp[80] - J.sp[54]) < 2, `${f1(J.sp[54])} before the jump, ${f1(J.sp[80])} 25 steps on`);
}

{
  const count = map => { let said = 0, air = 0; run({ walkOff: true }, onto(STILL), { steps: 300, map, each: (i, m) => { if (!m.onGround) { air++; if (m.offEdge) said++; } } }); return [said, air]; };
  const down = count(hill('', 'ab')), up = count(hill('...L'));
  check('off a slope\'s end, a body that says when it is off an edge (walkOff) says so; thrown up off a lip it does not: it rises as from a jump', down[0] > 3 && down[0] === down[1] && up[0] === 0 && up[1] > 30, `offEdge on ${down[0]} of ${down[1]} steps in the air off the slope's end, on ${up[0]} of ${up[1]} off the lip`);
}

console.log('10. random input');
{
  const rows = Array.from({ length: 24 }, (_, y) => y % 8 >= 2 && y % 8 <= 5 ? row('PPPPabc...L....#..l...ghs') : row()), map = new E.TileMap({ rows, legend: LEGEND, types: TYPES });
  const go = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, under = 0, slid = 0, said = 0; const out = [];
    const m = new E.Mover(Object.assign({ x: 40, y: 56, z: 96, r: 5, hillSlide: true }, o));
    for (let i = 0; i < 20000; i++) {
      if (i % 1300 === 0) { m.x = 40; m.y = 56; m.z = 96; m.vx = m.vy = m.vz = 0; c = { move: [1, 0] }; }   // (back on the hill's top, and 96 steps at its edge, so that it slides whatever the numbers are)
      if (i % 24 === 0 && i % 1300 >= 96) { const a = rnd() * 6.283; c = { move: rnd() < .15 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .3, sprint: rnd() < .5, crouch: rnd() < .06 }; } else c = Object.assign({}, c, { jumpPressed: false });
      if (i % 811 === 0) m.dodge(rnd() * 6.283); m.update(DT, map, c); const st = m.rigState();   // (a roll is asked for before the step, as a game does: asked after it, sliding is still the last step's word)
      for (const v of [m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing]) if (!Number.isFinite(v)) bad++;
      if (!m.action && !m.hanging && m.z < map.heightAt(m.x, m.y) - 2.5 && map.slopeAt(m.x, m.y).some(v => v)) under++;
      if (m.sliding) { slid++; if (!m.onGround && !st.slideOn) bad++; } if (!!st.slideOn !== !!m.sliding) said++;
      if (m.inHazard) m.respawn(); out.push(m.x, m.y, m.z);
    }
    return { out, bad, under, slid, said };
  };
  for (const o of [{}, { analog: true, ledge: true }, { acrobatics: true, climbAny: true, glide: true, staminaMax: 100, lively: true }, { acrobatics: true, analog: true, cut: .45, bonk: true, grab: true, airSteer: true, landBySpeed: true }]) {
    const A = go(7, o), B = go(7, o);
    check(`${JSON.stringify(o)} with hillSlide: 20000 steps`, A.bad === 0 && A.under === 0 && A.said === 0 && same(A.out, B.out) && A.slid > 200, `numbers that are none ${A.bad}, steps under a slope ${A.under}, the rig told otherwise than it slid ${A.said}, the same run twice ${same(A.out, B.out)}, steps sliding ${A.slid}`);
  }
}
check('the engine warned of nothing', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nmover-slide: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-slide: all passed');
process.exit(problems.length ? 1 : 0);
