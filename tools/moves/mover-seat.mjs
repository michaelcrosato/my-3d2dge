// A seat to ride (engine/my-3d2dge.js: E.Mover's sit and stand, section 19z): the ground views' body gets onto a seat
// and rides it, a cart, a boat, a horse, a bench. Each case scripted with no browser, at the engine's own 120 steps a
// second.
//   1. asked for nothing, it is what it was: a body whose game never calls sit has no word of it, and stand() is false
//   2. getting on: sit(seat) takes from on its feet within reach; seated is the seat and the seat's rider the body;
//      it swings on in seatIn and is then on the seat, its feet legs under the top, facing as the seat faces; from a
//      run it stops at once
//   3. when it does not: too far, too high, in the air, in an action, knocked, on a taken seat, on a second seat
//   4. on it: where the seat is and facing as it faces on every step, as the solid goes, turns and brakes; its own
//      speed 0, the stick, a sprint and a crouch moving nothing; seatStick is the stick; through a wall and over deep
//      water it stays on its seat, in no hazard, riding no solid
//   5. getting off: a jump press, or stand(): beside the seat in seatOut, on the ground, and it walks on; to the
//      seat's out where it has one; keep holds it against the jump; with no room it stays; from a high seat it steps
//      off and falls; onto a deck it stands on the deck, but not half off a cart's own edge; a swimmer in a boat with
//      deep water round it stays in it; and the seat is free for the next; E.seat makes the seat a
//      thing the use button takes (E.Use): a press gets it on, and a press on it gets it off
//   6. thrown off: a hit throws it from the seat's top; an action and respawn() take it off; the seat is free
//   7. the rig's words: seat, and astride; its hands' points once it is on, with the frame's switch on; the ride's
//      speed while the seat moves and not while it stands; seatLean back as the ride gathers speed and forward as it
//      brakes, seatBank into a turn, neither past .3 and neither said as 0; seatGive as the seat goes up and down,
//      not as it rises steadily; none of them once it is off; and a lively body high in a saddle neither teeters nor fidgets
//   8. its numbers: seatIn, seatOut, seatFull are the body's; legs, reach, keep, out are the seat's
//   9. the figure: E.ACTIONS.seat puts its hips at the seat's height over its feet, its knees before them and its feet
//      down; astride its feet are apart, a leg each side; the lean and the bank move its shoulders; on a seat that
//      goes up and down its hips take it and its head rides nearly level; a hand told a point goes to it; every joint
//      stays a number; on a cart that drives and turns his feet and hips stay where they rest
//  10. random input, sitting and standing at random on a wagon that drives, with hits: every number a number, a seat
//      has the rider that sits on it and no other, never in a wall or in the wagon off the seat, the same run twice
// Usage: node tools/moves/mover-seat.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), f3 = v => (+v).toFixed(3), EAST = [1, 0], near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
E.SHAPES.seatCart = { about: 'a cart, for the seat\'s tests', mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [16, 30, 6]]] };
E.SHAPES.seatWagon = { about: 'a wagon too high to step up onto, for the seat\'s tests', mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [16, 30, 14]]] };
E.SHAPES.seatDeck = { about: 'a deck, for the seat\'s tests', mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [80, 80, 6]]] };
/** open ground 60 cells by 30 (cells of 16): a wall 90 high along row 2, deep water along rows 24 to 26, and a pit of
 *  one cell walled round at (40, 14) */
const ground = (pit = true) => new E.TileMap({ rows: Array.from({ length: 30 }, (_, r) => r === 2 ? '#'.repeat(60) : r >= 24 && r <= 26 ? '~'.repeat(60) : pit && r >= 13 && r <= 15 ? '.'.repeat(39) + (r === 14 ? '#.#' : '###') + '.'.repeat(18) : '.'.repeat(60)), legend: { '#': 1, '~': { floor: 'water', block: true } }, types: { 1: { h: 90 } } });
const body = (o, at = [200, 200]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o));
const stood = (m, map, n = 5) => { for (let i = 0; i < n; i++) m.update(DT, map, {}); return m; };
/** a cart at (x, y) that faces east, and the bench on it: 4 behind its middle, 13 up, the reins before it */
const cart = (map, x = 300, y = 200, o) => { const sol = map.solid('seatCart', x, y, 0, { facing: 0 }); return { sol, x, y, a: 0, v: 0, bench: Object.assign({ on: sol, at: [0, -4, 13], hands: [[3, 3, 18], [-3, 3, 18]] }, o) }; };
/** drive a cart a step: toward speed want at 220 a second each second, turning at turn radians a second */
const drive = (map, C, want, turn = 0) => { C.v += Math.sign(want - C.v) * Math.min(Math.abs(want - C.v), 220 * DT); C.a += turn * DT; C.x += Math.cos(C.a) * C.v * DT; C.y += Math.sin(C.a) * C.v * DT; map.moveSolid(C.sol, C.x, C.y, 0, { facing: C.a }); };
const at = S => (S.on ? E.pointOn(S.on, S.at) : S.at);
/** a body beside the cart's bench that sits on it, and is on it */
const mounted = (o, so) => { const map = ground(), C = cart(map, 300, 200, so), m = stood(body(o, [296, 214]), map); const took = m.sit(C.bench); for (let i = 0; i < 60; i++) m.update(DT, map, {}); return { map, C, m, took }; };

console.log('1. asked for nothing, it is what it was');
{
  const map = ground(), m = body(); for (let i = 0; i < 200; i++) m.update(DT, map, { move: EAST, jumpPressed: i === 50, jump: i >= 50 && i < 80 });
  const rs = m.rigState({ frame: true });
  check('a body whose game never calls sit says nothing of a seat', !m.seated && !m.seating && !('seat' in rs) && !('seatLean' in rs) && !('seatBank' in rs) && !('astride' in rs));
  check('stand() with no seat is false, and changes nothing', m.stand() === false && !m.seated);
  check('sit() with no seat is false', m.sit(null) === false && m.sit({}) === false && !m.seated);
}

console.log('2. getting on');
{
  const map = ground(), seat = { at: [212, 200, 7], facing: PI }, m = stood(body(), map), log = [];
  const took = m.sit(seat); check('sit(seat) takes from on its feet beside it', took === true && m.seated === seat && seat.rider === m && m.seating === 'in');
  for (let i = 0; i < 80; i++) { m.update(DT, map, {}); log.push([m.x, m.y, m.z, m.facing, m.seating]); }
  const n = log.findIndex(l => l[4] === null);
  check('it swings on in seatIn, .3 s', n === 35, `seating is null after ${n + 1} steps`);
  check('and is then on the seat: at its middle, its feet legs (7) under its top, facing as it faces', near(m.x, 212) && near(m.y, 200) && near(m.z, 0) && turnOff(m.facing, PI) < 1e-9, `${f2(m.x)}, ${f2(m.y)}, ${f2(m.z)}, facing ${f2(m.facing)}`);
  let mono = true; for (let i = 1; i < n; i++) if (log[i][0] < log[i - 1][0] - 1e-9) mono = false;
  check('on the way it goes to the seat and no other way', mono && log.slice(0, n).every(l => l[0] >= 200 - 1e-9 && l[0] <= 212 + 1e-9 && l[2] >= -1e-9 && l[2] <= 3.01));
  const r = body(); for (let i = 0; i < 60; i++) r.update(DT, map, { move: EAST, sprint: true });
  const sp = Math.hypot(r.vx, r.vy), s2 = { at: [r.x + 10, r.y, 7] }, t2 = r.sit(s2); r.update(DT, map, { move: EAST, sprint: true });
  check('from a run it takes the seat and its own speed is gone at once', sp > 80 && t2 && r.vx === 0 && r.vy === 0 && r.seated === s2, `it ran at ${f1(sp)}`);
  const { C, m: c, took: t3 } = mounted(), p = at(C.bench);
  check('a seat on a solid: at its point of the solid, its feet on the bed, facing as the cart faces', t3 && near(c.x, p[0]) && near(c.y, p[1]) && near(c.z, 6) && near(p[0], 296) && near(p[1], 200) && turnOff(c.facing, 0) < 1e-9, `${f2(c.x)}, ${f2(c.y)}, ${f2(c.z)}`);
  const h = stood(body({}, [300, 212]), map), s4 = { at: [300, 200, 7], facing: PI / 2 + .4 }; h.sit(s4); for (let i = 0; i < 60; i++) h.update(DT, map, {});
  check('a seat of the world faces as its facing says', turnOff(h.facing, PI / 2 + .4) < 1e-9);
}

console.log('3. when it does not');
{
  const map = ground(), seat = () => ({ at: [212, 200, 7] });
  { const m = stood(body({}, [150, 200]), map); check('not from too far: past its reach (16) and its own radius', m.sit(seat()) === false && !m.seated); }
  { const m = stood(body({}, [191.5, 200]), map), s = seat(), t = m.sit(s); check('from just within it', t === true && s.rider === m); }
  { const m = stood(body(), map); check('not a seat more than its own height over it', m.sit({ at: [212, 200, 40] }) === false && m.sit({ at: [212, 200, 31] }) === true); }
  { const m = stood(body(), map); m.update(DT, map, { jumpPressed: true, jump: true }); for (let i = 0; i < 10; i++) m.update(DT, map, { jump: true }); check('not in the air', !m.onGround && m.sit(seat()) === false && !m.seated); }
  { const m = body(); for (let i = 0; i < 20; i++) m.update(DT, map, { move: EAST }); m.play('roll'); m.update(DT, map, { move: EAST }); check('not in an action', !!m.action && m.sit({ at: [m.x + 8, m.y, 7] }) === false && !m.seated); }
  { const m = stood(body(), map); m.knock({ x: 100, y: 200 }); m.update(DT, map, {}); check('not knocked', m.sit({ at: [m.x + 8, m.y, 7] }) === false && !m.seated); }
  { const a = stood(body(), map), b = stood(body({}, [222, 200]), map), s = seat(); a.sit(s); check('not a taken seat', b.sit(s) === false && !b.seated && s.rider === a); for (let i = 0; i < 60; i++) { a.update(DT, map, {}); b.update(DT, map, {}); } check('nor a second seat while it is on one', a.sit({ at: [a.x + 6, a.y, 7] }) === false && a.seated === s); }
  { const m = stood(body({ grab: true }), map); m.holding = { x: m.x, y: m.y }; const t = m.sit(seat()); m.holding = null; check('not with its hands full', t === false && !m.seated); }
}

console.log('4. on it');
{
  const { map, C, m } = mounted(), ctl = { move: EAST, sprint: true, crouch: true }; let off = 0, turned = 0, sped = 0, low = 1e9, hi = -1e9, rode = 0, stick = true, haz = 0, far = 0;
  for (let i = 0; i < 900; i++) {
    drive(map, C, i < 300 ? 90 : i < 600 ? 90 : 0, i >= 200 && i < 500 ? .9 : 0); m.update(DT, map, ctl);
    const p = at(C.bench); off = Math.max(off, Math.hypot(m.x - p[0], m.y - p[1]), Math.abs(m.z - 6)); turned = Math.max(turned, turnOff(m.facing, C.a)); sped = Math.max(sped, Math.abs(m.vx), Math.abs(m.vy), Math.abs(m.vz));
    low = Math.min(low, m.x); hi = Math.max(hi, m.x); if (m.riding) rode++; if (m.seatStick[0] !== 1 || m.seatStick[1] !== 0) stick = false; if (m.inHazard) haz++; far = Math.max(far, Math.hypot(C.x - 300, C.y - 200));
  }
  check('it is where the seat is on every step, as the cart goes, turns and brakes', off < 1e-9 && far > 150, `${off.toExponential(1)} off it at the most, the cart ${f1(far)} from where it set out`);
  check('and faces as the cart faces', turned < 1e-9, turned.toExponential(1));
  check('its own speed is 0: the stick, a sprint and a crouch move nothing', sped === 0 && m.seated === C.bench && !m.crouch && !m.sprinting);
  check('seatStick is the stick, for the game to drive by', stick);
  check('it rides no solid of its own, and is on the ground to every rule', rode === 0 && m.onGround === true);
}
{
  const { map, C, m } = mounted(); let off = 0, inWall = 0, inWater = 0, haz = 0; C.a = -PI / 2;   // (north, through the wall along row 2)
  for (let i = 0; i < 700; i++) { drive(map, C, 80); m.update(DT, map, {}); const p = at(C.bench); off = Math.max(off, Math.hypot(m.x - p[0], m.y - p[1])); if (map.heightAt(m.x, m.y) > 50) inWall++; if (m.inHazard) haz++; }
  check('driven through a wall it stays on its seat', off < 1e-9 && inWall > 10 && m.seated === C.bench, `${inWall} steps inside the wall`);
  const W = mounted(); W.C.a = PI / 2;   // (south, out over the deep water of rows 24 to 26)
  for (let i = 0; i < 700; i++) { drive(W.map, W.C, i < 330 ? 80 : 0); W.m.update(DT, W.map, {}); if (W.map.floorAt(W.m.x, W.m.y) === 'water') inWater++; if (W.m.inHazard) haz++; }
  check('and over deep water, in no hazard: a boat', inWater > 200 && haz === 0 && W.m.seated === W.C.bench && W.map.floorAt(W.m.x, W.m.y) === 'water', `${inWater} steps over the water`);
}

console.log('5. getting off');
{
  const { map, C, m } = mounted(), log = []; m.update(DT, map, { jumpPressed: true });
  check('a jump press gets it off: seating is out', m.seated === C.bench && m.seating === 'out');
  for (let i = 0; i < 60; i++) { m.update(DT, map, {}); log.push(m.seated); }
  const n = log.findIndex(s => !s), p = at(C.bench);
  check('in seatOut, .25 s, it stands beside the seat, to its left, on the ground and clear of the cart', n === 29 && !m.seated && !m.seating && C.bench.rider === null && near(m.x, p[0]) && near(m.y, p[1] - 14) && near(m.z, 0) && m.onGround && !map.collide({ x: m.x, y: m.y, r: m.r - .05, z: m.z }), `after ${n + 1} steps at ${f1(m.x)}, ${f1(m.y)}, ${f1(m.z)}`);
  check('it did not jump', m.vz === 0 && m.onGround);
  const x0 = m.x; for (let i = 0; i < 60; i++) m.update(DT, map, { move: EAST });
  check('and it walks on', m.x - x0 > 15 && !m.seated);
  const b = stood(body({}, [296, 214]), map); check('the seat is free for the next', b.sit(C.bench) === true && C.bench.rider === b);
}
{
  const { map, C, m } = mounted(); const t = m.stand(); for (let i = 0; i < 40; i++) m.update(DT, map, {});
  check('stand() gets it off too', t === true && !m.seated && C.bench.rider === null && m.onGround);
  const O = mounted(null, { out: [-14, -4] }); O.m.stand(); for (let i = 0; i < 40; i++) O.m.update(DT, O.map, {}); const q = E.pointOn(O.C.sol, [-14, -4]);
  check('to the seat\'s out where it has one: a point as its at is', !O.m.seated && near(O.m.x, q[0]) && near(O.m.y, q[1]) && near(q[1], 214), `${f1(O.m.x)}, ${f1(O.m.y)}`);
  const K = mounted(null, { keep: true }); K.m.update(DT, K.map, { jumpPressed: true }); for (let i = 0; i < 40; i++) K.m.update(DT, K.map, {});
  check('keep: a jump press does not get it off', K.m.seated === K.C.bench && !K.m.seating);
  const ks = K.m.stand(); for (let i = 0; i < 40; i++) K.m.update(DT, K.map, {}); check('stand() does', ks === true && !K.m.seated);
}
{
  const map = ground(), pit = { at: [40 * 16 + 8, 14 * 16 + 8, 7] }, m = stood(body({}, [pit.at[0] - 3, pit.at[1]]), map); const t = m.sit(pit); for (let i = 0; i < 60; i++) m.update(DT, map, {});
  const s = m.stand(); m.update(DT, map, { jumpPressed: true }); for (let i = 0; i < 40; i++) m.update(DT, map, {});
  check('with no room to stand anywhere beside it, it stays: stand() is false', t && s === false && m.seated === pit && !m.seating);
  {   // (a cart ten units from its middle to its side, its seat its very top)
    E.SHAPES.seatBroad = { about: 'a broad cart, for the seat\'s tests', mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [20, 30, 14]]] };
    const M = ground(), b = M.solid('seatBroad', 300, 200, 0, { facing: 0 }), S = { on: b, at: [0, 0, 14], legs: 8 }, q = stood(body({}, [300, 216]), M), on = q.sit(S); for (let i = 0; i < 60; i++) q.update(DT, M, {}); q.stand(); let top = 0; for (let i = 0; i < 40; i++) { q.update(DT, M, {}); if (!q.seated) top = Math.max(top, q.z); }
    check('off a broad cart whose seat is its top it stands on the ground clear of it, not on its edge', on && !q.seated && top === 0 && Math.abs(q.y - 200) >= 15 - 1e-6 && !M.collide({ x: q.x, y: q.y, r: q.r - .05, z: 0 }), `${f1(Math.abs(q.y - 200))} from its middle, ${f1(top)} up`);
  }
  {   // (a boat, its sides higher than its seat: deep water round it, and a body that swims, to whom that water is open)
    const pond = y => { const M = ground(), b = M.solid('seatWagon', 300, y, 0, { facing: 0 }), S = { on: b, at: [0, 0, 8] }, q = body({ swim: true }, [300, y]); q.z = 6; stood(q, M, 1); q.onGround = true; const on = q.sit(S); for (let i = 0; i < 60; i++) q.update(DT, M, {}); const got = q.stand(); for (let i = 0; i < 40; i++) q.update(DT, M, {}); return { on, got, q, S, M }; };
    const mid = pond(25.5 * 16), shore = pond(24 * 16 + 9);
    check('a swimmer in a boat, with deep water all round it, stays in it too: that is no room to stand', mid.on && mid.got === false && mid.q.seated === mid.S && !mid.q.swimming, `at ${f1(mid.q.x)}, ${f1(mid.q.y)}`);
    check('by the shore it gets off onto the shore', shore.on && shore.got === true && !shore.q.seated && !shore.q.swimming && shore.q.onGround && shore.M.floorAt(shore.q.x, shore.q.y) !== 'water', `${f1(shore.q.x)}, ${f1(shore.q.y)}`);
  }
  const wall = { at: [200, 3 * 16 + 9, 7], facing: 0 }, w = stood(body({}, [200, 3 * 16 + 12]), map); w.sit(wall); for (let i = 0; i < 60; i++) w.update(DT, map, {}); w.stand(); for (let i = 0; i < 40; i++) w.update(DT, map, {});
  check('a wall at its left: it gets off to its right', !w.seated && near(w.x, 200) && near(w.y, 3 * 16 + 9 + 12) && map.heightAt(w.x, w.y) === 0, `${f1(w.x)}, ${f1(w.y)}`);
}
{
  const map = ground(), high = { at: [212, 200, 52] }, m = stood(body(), map); m.z = 30; m.onGround = true; const t = m.sit(high); for (let i = 0; i < 60; i++) m.update(DT, map, {});
  const z0 = m.z; m.stand(); let air = 0, top = -1; for (let i = 0; i < 200; i++) { m.update(DT, map, {}); if (!m.seated && !m.onGround) { air++; if (top < 0) top = m.z; } }
  check('from a high seat it steps off level, and falls', t && near(z0, 45) && !m.seated && near(top, 45, 1) && air > 20 && m.onGround && near(m.z, 0), `it sat with its feet at ${f1(z0)}, left the seat at ${f1(top)} and fell for ${air} steps`);
  const D = ground(), deck = D.solid('seatDeck', 300, 200, 0, { facing: 0 }), ds = { on: deck, at: [0, 0, 13] }, d = body({}, [300, 212]); d.z = 6; stood(d, D); const td = d.sit(ds); for (let i = 0; i < 60; i++) d.update(DT, D, {});
  d.stand(); for (let i = 0; i < 40; i++) d.update(DT, D, {});
  check('on a deck it gets off onto the deck, and stands on it', td && !d.seated && near(d.z, 6) && d.onGround && d.riding === deck, `z ${f1(d.z)}`);
}
{
  const map = ground(), C = cart(map), bench = E.seat(C.bench), m = stood(body({}, [296, 214]), map), p0 = at(bench); let press = false; m.facing = -PI / 2;   // (it faces the cart)
  const use = new E.Use({ input: { pressed: a => press && a === 'interact' } }), step = () => use.update(DT, m, [m.seated || bench]);
  check('E.seat: the seat itself, a thing for the use button: its kind, and where it is now at the level a rider\'s feet rest', bench === C.bench && bench.kind === 'seat' && near(bench.x, p0[0]) && near(bench.y, p0[1]) && near(bench.z, 6) && near(E.seat({ at: [50, 60, 15], legs: 13, kind: 'saddle' }).z, 2) && E.seat({ at: [50, 60, 15], kind: 'saddle' }).kind === 'saddle');
  const h0 = step(); check('in reach of it, it is what the button would use', h0 === null && use.thing === bench && use.kind === 'seat');
  press = true; const h1 = step(); press = false; if (h1) m.sit(h1);
  for (let i = 0; i < 90; i++) { drive(map, C, 60); m.update(DT, map, {}); step(); }
  check('a press takes the seat, and the seat goes with the cart', h1 === bench && m.seated === bench && bench.x > p0[0] + 20 && near(bench.x, m.x) && near(bench.y, m.y) && near(bench.z, m.z) && use.thing === bench, `the seat is at ${f1(bench.x)}, ${f1(bench.y)}`);
  press = true; const h2 = step(); press = false; if (h2) m.stand(); for (let i = 0; i < 40; i++) { drive(map, C, 60); m.update(DT, map, {}); }
  check('and a press on it gets it off', h2 === bench && !m.seated && bench.rider === null);
}

console.log('6. thrown off');
{
  const { map, C, m } = mounted(); for (let i = 0; i < 100; i++) { drive(map, C, 60); m.update(DT, map, {}); }
  m.knock({ x: m.x + 30, y: m.y }); const z1 = m.z, s1 = m.seated; m.update(DT, map, {});
  check('a hit that lands throws it off at once, from the seat\'s top', s1 === null && C.bench.rider === null && near(z1, 13) && (m.stun > 0 || m.downed) && m.vx < -10, `z ${f1(z1)}, thrown at ${f1(m.vx)}`);
  for (let i = 0; i < 300; i++) { drive(map, C, 60); m.update(DT, map, {}); }
  check('and it comes down like any body knocked', m.onGround && !m.seated && Number.isFinite(m.x + m.y + m.z));
  const A = mounted(); A.m.play('roll'); A.m.update(DT, A.map, {});
  check('an action takes it off', !A.m.seated && A.C.bench.rider === null && !!A.m.action);
  const R = mounted(), safe = R.m.lastSafe && { ...R.m.lastSafe }; for (let i = 0; i < 200; i++) { drive(R.map, R.C, 80); R.m.update(DT, R.map, {}); }
  R.m.respawn(); check('respawn() takes it off, back where it last stood', !R.m.seated && R.C.bench.rider === null && !!safe && near(R.m.x, safe.x) && near(R.m.y, safe.y), safe ? `${f1(R.m.x)}, ${f1(R.m.y)}` : 'no safe spot');
  const U = mounted(); U.m.update(DT, U.map, { jumpPressed: true }); for (let i = 0; i < 10; i++) U.m.update(DT, U.map, {}); const zu = U.m.z; U.m.knock({ x: U.m.x + 30, y: U.m.y });
  check('a hit as it steps off throws it from where it is', !U.m.seated && near(U.m.z, zu) && U.C.bench.rider === null);
}

console.log('7. the rig\'s words');
{
  const map = ground(), C = cart(map), m = stood(body({}, [296, 214]), map), W = []; m.sit(C.bench);
  const first = m.rigState({ frame: true }); for (let i = 0; i < 20; i++) m.update(DT, map, {}); const mid = m.rigState({ frame: true });
  check('seat, its legs, from the step it takes the seat', first.seat === 7 && mid.seat === 7 && !('astride' in mid));
  check('no hands and no ride while it swings on', !('handL' in mid) && !('handR' in mid) && !('rideX' in mid));
  for (let i = 0; i < 60; i++) m.update(DT, map, {}); const on = m.rigState({ frame: true }), pl = E.pointOn(C.sol, C.bench.hands[0]), pr = E.pointOn(C.sol, C.bench.hands[1]);
  check('on it, its hands\' points: the left and the right, in the world', on.handL === 1 && on.handR === 1 && near(on.handLX, pl[0]) && near(on.handLY, pl[1]) && near(on.handLZ, 18) && near(on.handRX, pr[0]) && near(on.handRY, pr[1]) && pl[1] < pr[1], `left ${f1(on.handLX)}, ${f1(on.handLY)}; right ${f1(on.handRX)}, ${f1(on.handRY)}`);
  check('with the frame\'s switch off, none', !('handL' in m.rigState({ frame: false })));
  check('on a seat that stands, no ride and no lean', !('rideX' in on) && !('rideY' in on) && !('seatLean' in on) && !('seatBank' in on));
  check('still, on its feet and upright to the rig: no speed, not in the air, no crouch, no sprint', on.vx === 0 && on.vy === 0 && on.vz === 0 && on.air === false && on.crouch === false && on.sprint === false);
  check('a word the game says itself wins', m.rigState({ seat: 9, frame: true }).seat === 9);
  let zero = 0, most = 0;
  for (let i = 0; i < 1000; i++) {   // 0-200 gathers speed east and holds; 200-400 turns to its right; 400-600 to its left; 600-700 holds; 700- brakes
    drive(map, C, i < 700 ? 90 : 0, i >= 200 && i < 400 ? 1.2 : i >= 400 && i < 600 ? -1.2 : 0); m.update(DT, map, {}); const s = m.rigState({ frame: true }); W.push(s);
    if (s.seatLean === 0 || s.seatBank === 0 || s.rideX === 0 && s.rideY === 0) zero++; most = Math.max(most, Math.abs(s.seatLean || 0), Math.abs(s.seatBank || 0));
  }
  check('as the ride gathers speed it is thrown back, and forward as it brakes', W[30].seatLean < -.08 && W[730].seatLean > .08 && !(Math.abs(W[190].seatLean || 0) > .01), `${f3(W[30].seatLean)} gathering, ${f3(W[730].seatLean)} braking`);
  check('into a turn: to its right as it turns right, to its left as it turns left', W[350].seatBank > .04 && W[550].seatBank < -.04 && !(Math.abs(W[680].seatBank || 0) > .01), `${f3(W[350].seatBank)} and ${f3(W[550].seatBank)}`);
  check('neither past .3, and neither said as 0', most <= .3 + 1e-9 && zero === 0, `${f3(most)} at the most`);
  check('the ride\'s speed and its turn, for the figure\'s feet', near(W[150].rideX, 90, .5) && near(W[150].rideY || 0, 0, .5) && !('rideTurn' in W[150]) && near(W[300].rideTurn, 1.2, .01) && near(Math.hypot(W[300].rideX, W[300].rideY), 90, 8), `${f1(W[150].rideX)} east, turning at ${f2(W[300].rideTurn)}`);
  check('and none once it has stopped', !('rideX' in W[999]) && !('seatLean' in W[999]));
  m.stand(); const out = m.rigState({ frame: true }); for (let i = 0; i < 40; i++) m.update(DT, map, {}); const off = m.rigState({ frame: true });
  check('stepping off, and off: no word of the seat', !('seat' in out) && !('handL' in out) && !('seat' in off) && !('seatLean' in off) && !('handL' in off));
  const tall = { at: [212, 200, 24], legs: 12, astride: true }, v = stood(body({ lively: true }), map); v.sit(tall); let tee = 0, fid = 0; for (let i = 0; i < 3000; i++) { v.update(DT, map, {}); if (v.teetering) tee++; if (v.fidget || v.idle > 0) fid++; }
  check('a lively body high in a saddle does not teeter there, nor fidget: it stands at no drop', v.seated === tall && tee === 0 && fid === 0, `${tee} steps teetering, ${fid} idle of 3000`);
  const H = ground(), horse = { at: [212, 200, 15], legs: 13, astride: true }, h = stood(body(), H); h.sit(horse); for (let i = 0; i < 60; i++) h.update(DT, H, {});
  const hs = h.rigState({ frame: true }); check('astride, and its own legs', hs.astride === true && hs.seat === 13 && near(h.z, 2) && !('handL' in hs));
}
{
  const map = ground(), horse = { at: [212, 200, 15], legs: 13, astride: true }, m = stood(body(), map), rig = new E.Humanoid({ seed: 7 }), G = [], hips = [], heads = []; let off = 0, zero = 0; m.sit(horse);
  for (let i = 0; i < 60; i++) { m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); }
  for (let i = 0; i < 480; i++) {   // (a canter: the saddle goes up and down .8, two and a half times a second)
    horse.at[2] = 15 + Math.sin(i * DT * 2 * PI * 2.5) * .8; m.update(DT, map, {}); const s = m.rigState({ frame: true }); rig.update(DT, s);
    off = Math.max(off, Math.abs(m.z - (horse.at[2] - 13))); if (s.seatGive === 0) zero++; G.push(s.seatGive || 0); if (i >= 240) { hips.push(m.z + rig.J.hipC[2]); heads.push(m.z + rig.J.head[2]); }
  }
  const span = a => Math.max(...a) - Math.min(...a);
  check('a seat that goes up and down: it goes with it, and seatGive says how far over and under where it rides', off < 1e-9 && Math.max(...G) > .5 && Math.min(...G) < -.5 && Math.max(...G.map(Math.abs)) <= 2 && zero === 0, `${f2(Math.min(...G))} to ${f2(Math.max(...G))}`);
  check('its hips take the gait, and its head rides nearly level', span(hips) > 1.4 && span(heads) < span(hips) * .45, `its hips go ${f2(span(hips))} up and down, its head ${f2(span(heads))}`);
  const lift = { at: [212, 200, 7] }, l = stood(body(), map); l.sit(lift); for (let i = 0; i < 60; i++) l.update(DT, map, {}); let g = 0, top = 0;
  for (let i = 0; i < 540; i++) { lift.at[2] += 20 * DT; l.update(DT, map, {}); const v = Math.abs(l.rigState({ frame: true }).seatGive || 0); top = Math.max(top, v); if (i >= 420) g = Math.max(g, v); }   // (20 a second, at once: a hard start)
  check('a seat that rises steadily is a bump as it sets off, and none once it is under way', top > .15 && g < .05 && near(l.z, lift.at[2] - 7), `${f2(top)} at the most, ${f3(g)} once it is under way`);
}

console.log('8. its numbers');
{
  const map = ground(), time = (o, key) => { const m = stood(body(o), map), s = { at: [212, 200, 7] }; m.sit(s); let a = 0; while (m.seating && a < 999) { m.update(DT, map, {}); a++; } m.stand(); let b = 0; while (m.seated && b < 999) { m.update(DT, map, {}); b++; } return key === 'in' ? a : b; };
  check('seatIn is the body\'s', time({ seatIn: .6 }, 'in') === 72 && time({}, 'in') === 36, `${time({ seatIn: .6 }, 'in')} steps at .6 s`);
  check('seatOut is the body\'s', time({ seatOut: .5 }, 'out') === 60 && time({}, 'out') === 30, `${time({ seatOut: .5 }, 'out')} steps at .5 s`);
  const lean = o => { const R = mounted(o); let l = 0; for (let i = 0; i < 40; i++) { drive(R.map, R.C, 90); R.m.update(DT, R.map, {}); l = Math.min(l, R.m.rigState({ frame: true }).seatLean || 0); } return l; };
  const l1 = lean({}), l2 = lean({ seatFull: 250 }), l3 = lean({ seatFull: 100 });
  check('seatFull: the push that throws it all the way', l2 < l1 - .05 && near(l3, -.3, .02) && l1 < -.08, `${f3(l1)} at 500, ${f3(l2)} at 250, ${f3(l3)} at 100`);
  { const m = stood(body({}, [150, 200]), map); check('reach is the seat\'s, or the call\'s', m.sit({ at: [212, 200, 7], reach: 60 }) === true); const n = stood(body({}, [150, 200]), map); check('reach in the call', n.sit({ at: [212, 200, 7] }, { reach: 60 }) === true && stood(body({}, [150, 200]), map).sit({ at: [212, 200, 7], reach: 60 }, { reach: 10 }) === false); }
  { const m = stood(body(), map), s = { at: [212, 200, 12], legs: 12 }; m.sit(s); for (let i = 0; i < 60; i++) m.update(DT, map, {}); check('legs: how far under the seat\'s top its feet rest', near(m.z, 0) && m.rigState().seat === 12); }
}

console.log('9. the figure');
{
  const sit = (so, o, steps = 150, each) => { const map = ground(), m = stood(body(), map), rig = new E.Humanoid(Object.assign({ seed: 7 }, o)), s = Object.assign({ at: [212, 200, 7] }, so); let bad = 0; m.sit(s);
    for (let i = 0; i < steps; i++) { m.update(DT, map, {}); const rs = m.rigState(Object.assign({ frame: true }, each && each(i, m))); rig.update(DT, rs); if (!Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++; } return { m, rig, J: rig.J, bad, o: rig.o }; };
  const A = sit(), J = A.J, o = A.o, foot = Math.min(J.footL[2], J.footR[2]);
  check('its hips at the seat\'s height over its feet', J.hipC[2] - foot > 6.5 && J.hipC[2] - foot < 9.5, `${f2(J.hipC[2] - foot)} over its feet, the seat 7`);
  check('its knees before its hips, about level with them, and its feet down under its knees', J.kneeL[0] - J.hipC[0] > o.legUpper * .8 && J.kneeR[0] - J.hipC[0] > o.legUpper * .8 && Math.abs(J.kneeL[2] - J.hipC[2]) < 2.5 && Math.abs(J.footL[0] - J.kneeL[0]) < 2.5 && J.kneeL[2] - J.footL[2] > o.legLower * .8, `knee ${f1(J.kneeL[0] - J.hipC[0])} before the hip, foot ${f1(J.footL[0] - J.kneeL[0])} from under the knee`);
  check('its trunk up over its hips and its head over that', J.shC[2] - J.hipC[2] > o.torso * .9 && Math.abs(J.shC[0] - J.hipC[0]) < 2 && J.head[2] > J.shC[2]);
  check('its hands in its lap: on its thighs, under its chest', J.handL[2] < J.shC[2] - 4 && J.handR[2] < J.shC[2] - 4 && J.handL[0] > J.hipC[0] && J.handR[0] > J.hipC[0] && J.handL[1] < 0 && J.handR[1] > 0 && Math.abs(J.handL[2] - J.hipC[2]) < 3);
  const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  check('no limb is stretched or crushed', near(len(J.hipL, J.kneeL), o.legUpper, .05) && near(len(J.kneeL, J.footL), o.legLower, .05) && near(len(J.shR, J.elbowR), o.armUpper, .05) && near(len(J.elbowR, J.handR), o.armLower, .05));
  const R = sit({ at: [212, 200, 15], legs: 13, astride: true }), Q = R.J;
  check('astride: a leg down each side, its feet apart under it', Q.footR[1] - Q.footL[1] > 2 * (o.hipHalf + 2.5) && Math.abs(Q.footL[0] - Q.hipC[0]) < 3 && Q.hipC[2] - Q.footL[2] > 10 && Q.kneeL[1] < Q.hipL[1] && Q.kneeR[1] > Q.hipR[1], `feet ${f1(Q.footR[1] - Q.footL[1])} apart`);
  const B = sit(null, null, 150, () => ({ seatLean: -.3 })), F = sit(null, null, 150, () => ({ seatLean: .3 })), S = sit(null, null, 150, () => ({ seatBank: .3 }));
  check('thrown back its shoulders go back, forward they come forward, and into a turn to that side', B.J.shC[0] < J.shC[0] - 1.5 && F.J.shC[0] > J.shC[0] + 1.5 && S.J.shC[1] > J.shC[1] + 1.5 && Math.abs(B.J.hipC[0] - J.hipC[0]) < 1e-6, `${f1(B.J.shC[0] - J.shC[0])}, ${f1(F.J.shC[0] - J.shC[0])}, ${f1(S.J.shC[1] - J.shC[1])} to its right`);
  const P = sit({ hands: [[218, 197, 18], [218, 203, 18]] });
  check('a hand told a point goes to it: both up before it, off its lap', P.J.handL[2] > J.handL[2] + 3 && P.J.handR[2] > J.handR[2] + 3 && P.J.handL[1] < 0 && P.J.handR[1] > 0, `${f1(P.J.handL[2] - J.handL[2])} higher`);
  const big = sit(null, { size: 1.6, build: 'heroic' }), small = sit(null, { size: .8 });
  check('a figure of any size sits at the seat\'s height', near((big.J.hipC[2] - Math.min(big.J.footL[2], big.J.footR[2])) * 1.6, 7, 2.2) && near((small.J.hipC[2] - Math.min(small.J.footL[2], small.J.footR[2])) * .8, 7, 2.2), `${f1((big.J.hipC[2] - big.J.footL[2]) * 1.6)} and ${f1((small.J.hipC[2] - small.J.footL[2]) * .8)}`);
  check('every joint stays a number', A.bad + R.bad + B.bad + F.bad + S.bad + P.bad + big.bad + small.bad === 0);
  for (const frame of [true, false]) {   // (a cart that drives and turns under him: his feet are where they rest, not planted on the ground going by)
    const W = mounted(null, { hands: null }), rig = new E.Humanoid({ seed: 7 }); let rest = null, feet = 0, hips = 0;
    for (let i = 0; i < 900; i++) {
      drive(W.map, W.C, i >= 120 && i < 780 ? 90 : 0, i >= 300 && i < 600 ? 1.4 : 0); W.m.update(DT, W.map, {}); rig.update(DT, W.m.rigState({ frame }));
      if (i === 119) rest = { footL: [...rig.J.footL], footR: [...rig.J.footR], hipC: [...rig.J.hipC] };
      if (i >= 120) { for (const j of ['footL', 'footR']) feet = Math.max(feet, Math.hypot(...rig.J[j].map((v, k) => v - rest[j][k]))); hips = Math.max(hips, Math.hypot(...rig.J.hipC.map((v, k) => v - rest.hipC[k]))); }
    }
    check(`on a cart that drives and turns his feet and his hips stay where they rest${frame ? ', with the frame on' : ''}`, feet < .01 && hips < .01, `${f3(feet)} and ${f3(hips)} off them at the most`);
  }
  const up = sit(null, null, 150), g0 = ground(), st = new E.Humanoid({ seed: 7 }), sb = stood(body(), g0); up.m.stand(); for (let i = 0; i < 240; i++) { up.m.update(DT, g0, {}); up.rig.update(DT, up.m.rigState({ frame: true })); sb.update(DT, g0, {}); st.update(DT, sb.rigState({ frame: true })); }
  check('off the seat it stands as a figure that never sat stands, a breath apart', !up.m.seated && near(up.rig.J.hipC[2], st.J.hipC[2], .7) && near(up.rig.J.shC[2] - up.rig.J.hipC[2], st.J.shC[2] - st.J.hipC[2], .05) && near(up.rig.J.handL[2] - up.rig.J.hipC[2], st.J.handL[2] - st.J.hipC[2], .1) && near(up.rig.J.footL[2], st.J.footL[2], .05) && near(up.rig.J.footL[0], st.J.footL[0], .05) && near(up.rig.J.handR[0], st.J.handR[0], .1), `hips ${f1(up.rig.J.hipC[2])} and ${f1(st.J.hipC[2])}`);
}

console.log('10. random input, sitting and standing at random on a wagon that drives, with hits');
{
  const run = seed => {
    const map = ground(false), sol = map.solid('seatWagon', 300, 260, 0, { facing: 0 }), C = { sol, x: 300, y: 260, a: 0, v: 0, bench: { on: sol, at: [0, -4, 21], hands: [[3, 3, 26], [-3, 3, 26]] } };   // (a wagon no body steps up onto: one in its side is in it)
    const bench2 = { at: [420, 260, 7], facing: PI / 2 }, seats = [C.bench, bench2, { on: sol, at: [0, 8, 21], astride: true, legs: 9 }];
    const M = [body({}, [296, 276]), body({}, [420, 272])], rigs = M.map(() => new E.Humanoid({ seed: 7 })), out = []; let s = seed, c = [{}, {}], bad = 0, inside = 0, sat = 0, offs = 0, wrong = 0, rides = 0, want = 0, turn = 0;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 30000; i++) {
      if (i % 240 === 0) { want = rnd() < .5 ? 0 : 30 + rnd() * 60; turn = (rnd() - .5) * 2; }
      // the wagon keeps to the open ground, well off the wall and the water: it pins nobody against either
      if (C.y < 130 || C.y > 290 || C.x < 100 || C.x > 860) { const to = Math.atan2(210 - C.y, 480 - C.x); turn = Math.atan2(Math.sin(to - C.a), Math.cos(to - C.a)) * 2; }
      drive(map, C, want, turn);
      M.forEach((m, k) => {
        if (i % 90 === 0) { const g = rnd() * 6.283; c[k] = { move: rnd() < .4 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .3, jumpPressed: rnd() < .08, jump: rnd() < .5 }; } else c[k].jumpPressed = false;
        const r1 = rnd(), r2 = rnd();
        if (r1 < .02) { const S = seats[Math.floor(r2 * 3)], p = at(S); if (!m.seated && r2 < .9 && m.onGround && !(m.stun > 0) && !m.downed && !m.action) { m.x = p[0] - Math.sin(C.a) * 17; m.y = p[1] + Math.cos(C.a) * 17; m.z = map.groundAt(m.x, m.y, m.r, 2); m.riding = null; } if (m.sit(S)) sat++; }   // (the game brings it to the seat, as a use button would)
        if (r1 > .995) { if (m.stand()) offs++; } if (r1 > .9985) m.knock({ x: m.x + 10, y: m.y }); if (m.inHazard) m.respawn();
        const was = m.seated; m.update(DT, map, c[k]); const rs = m.rigState({ frame: true }); rigs[k].update(DT, rs);
        if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rigs[k].J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
        if (!m.seated && !was && m.onGround && !m.action && (map.heightAt(m.x, m.y) > m.z + 2.5 || map.collide({ x: m.x, y: m.y, r: m.r - .05, z: m.z }))) inside++;   // (not as it climbs the wagon's side or drops off its edge, which is any body's)
        if (m.seated) { rides++; if (m.seated.rider !== m) wrong++; if (!m.seating) { const p = at(m.seated); if (Math.hypot(m.x - p[0], m.y - p[1]) > 1e-9) wrong++; } } else if (m.seating) wrong++;
      });
      for (const S of seats) if (S.rider && S.rider.seated !== S) wrong++;
      if (M[0].seated && M[0].seated === M[1].seated) wrong++;
      if (i % 300 === 0) out.push(M[0].x.toFixed(6), M[0].y.toFixed(6), M[0].z.toFixed(6), M[1].x.toFixed(6), M[0].seated ? 1 : 0, M[1].seated ? 1 : 0);
    }
    return { bad, inside, sat, offs, wrong, rides, sig: out.join(',') };
  };
  const a = run(4), b = run(4), c = run(58);
  check('every number stays a number, the figure\'s joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('they sat and got off, and rode', a.sat > 40 && c.sat > 40 && a.offs > 20 && c.offs > 20 && a.rides > 5000 && c.rides > 5000, `${a.sat} and ${c.sat} times on a seat, ${a.offs} and ${c.offs} times off by stand(), ${a.rides} and ${c.rides} steps on one`);
  check('a seat has the rider that sits on it and no other, and a rider is on its seat', a.wrong === 0 && c.wrong === 0, `${a.wrong}, ${c.wrong}`);
  check('off the seat it is never in a wall, nor in the wagon', a.inside === 0 && c.inside === 0, `${a.inside}, ${c.inside}`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-seat: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-seat: all passed');
