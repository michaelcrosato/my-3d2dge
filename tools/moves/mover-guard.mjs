// A blow on the guard (engine/my-3d2dge.js: E.Mover's guard, section 19x): the ground views' body holds a guard, a
// blow that meets it from in front is stopped, its knees give and it slides back on its feet, and a blow met as the
// guard goes up is a parry. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. off by default: a body without guard takes a blow with the block button held as it ever did, and has no word
//      of it
//   2. the guard: the button held on its feet, guarding is true and guardFor counts; it keeps the way it faces, goes
//      the way the stick points at half its speeds and does not sprint; not in the air, crouched, in an action or
//      knocked, and up again when it can be
//   3. a blow from in front: knock answers false, no stun and no mercy time; blocked is who struck, through the next
//      update; it slides back by the blow's weight, its speed its own, and a wall stops the slide
//   4. where the guard reaches: inside guardArc of the way it faces; a blow from its side or behind, an unblockable
//      one and a forced one land as they would
//   5. a parry: a blow met within parryTime of the button going down; no slide; a button held from before parries
//      nothing until it is let go and pressed again
//   6. the rig's words: pose 'block' (guardPose; 'guard' with its blade put away); guardHit and guardHitFrom for
//      guardShow after a blow; parry, 0 to 1 and never 0, for .35 s after a parry
//   7. its numbers: guardPace, guardArc, guardSlide, guardGrip, parryTime are the body's, and guardButton the
//      button's name; on slippery ground with traction it slides further; the switch turned off leaves nothing
//   8. an analog body: it keeps the way it faces and steps the way the stick points, slower going backward; locked
//      on, its lock has its face; with hitSides a blow's weight by name
//   9. the figure: E.REACTIONS.guardHit lets the knees give for a moment; E.ACTIONS.parry sweeps the weapon arm out
//      wide of the block, the blade up, the arms their own lengths, the legs untouched; every joint stays a number
//  10. random input, guarding and hit at random, with walls: every number a number, never in a wall, blocked only
//      for the update after a blow the guard stopped, the same run twice
// Usage: node tools/moves/mover-guard.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), EAST = [1, 0], WEST = [-1, 0], SOUTH = [0, 1], near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
/** open ground 40 cells by 24, with a wall 90 high along row 4; ice: the cells of rows 10 to 14 are slippery */
const ground = ice => new E.TileMap(Object.assign({ rows: Array.from({ length: 24 }, (_, r) => r === 4 ? '#'.repeat(40) : ice && r >= 10 && r <= 14 ? 'i'.repeat(40) : '.'.repeat(40)), legend: { '#': 1, i: { floor: 'ice' } }, types: { 1: { h: 90 } } }, ice ? { friction: { ice: .25 } } : {}));
const body = (o, at = [200, 200]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5, guard: true }, o));
const step = (m, map, n, c = {}) => { for (let i = 0; i < n; i++) m.update(DT, map, typeof c === 'function' ? c(i) : c); return m; };
/** a body that has held its guard for held steps, facing east, and someone 12 before it */
const guarded = (o, held = 60, at) => { const map = ground(o && o.ice), m = body(o && o.opts, at); step(m, map, 5); step(m, map, held, { block: true }); return { m, map, foe: { x: m.x + 12, y: m.y } }; };
/** how far it has gone from where it stood, after n more steps of c */
const slide = (G, n = 120, c = { block: true }) => { const x = G.m.x, y = G.m.y; step(G.m, G.map, n, c); return Math.hypot(G.m.x - x, G.m.y - y); };

console.log('1. off by default');
{
  const run = o => { const map = ground(), m = new E.Mover(Object.assign({ x: 200, y: 200, r: 5 }, o)), out = []; for (let i = 0; i < 300; i++) { m.update(DT, map, { block: i > 20, move: i > 150 ? WEST : [0, 0] }); if (i === 60) out.push(m.knock({ x: 212, y: 200 })); out.push(m.x, m.y, m.z, m.vx, m.vy, m.stun, m.facing, JSON.stringify(m.rigState())); } return { m, sig: out.join() }; };
  const a = run({}), map = ground(), b = new E.Mover({ x: 200, y: 200, r: 5 }), out = [];
  for (let i = 0; i < 300; i++) { b.update(DT, map, { move: i > 150 ? WEST : [0, 0] }); if (i === 60) out.push(b.knock({ x: 212, y: 200 })); out.push(b.x, b.y, b.z, b.vx, b.vy, b.stun, b.facing, JSON.stringify(b.rigState())); }
  check('a body without guard takes a blow with the button held as one with no button does, number for number', a.sig === out.join());
  check('and has no word of it', a.m.guarding === undefined && a.m.blocked === undefined && a.m.guardFor === undefined && !('pose' in a.m.rigState()));
  check('the engine has the reaction and the action', !!E.REACTIONS.guardHit && !!E.ACTIONS.parry);
}

console.log('2. the guard');
{
  const map = ground(), m = body(); step(m, map, 5);
  check('with the switch and no button it does not guard', m.guarding === false && m.guardFor === 0);
  step(m, map, 1, { block: true });
  check('the button held on its feet: guarding from that step, guardFor the seconds it has been down', m.guarding === true && near(m.guardFor, DT));
  step(m, map, 59, { block: true });
  check('it counts on while it is held', near(m.guardFor, .5, 1e-9), f2(m.guardFor));
  const f0 = m.facing, x0 = m.x; step(m, map, 120, { block: true, move: WEST });
  check('the stick behind it: it steps back at half its run, facing as it did', m.facing === f0 && near(Math.hypot(m.vx, m.vy), 42.5, .01) && m.x < x0 - 35, `${f1(Math.hypot(m.vx, m.vy))} a second, ${f1(x0 - m.x)} back`);
  const y0 = m.y; step(m, map, 120, { block: true, move: SOUTH, sprint: true });
  check('aside the same, and a sprint is not taken', m.facing === f0 && near(Math.hypot(m.vx, m.vy), 42.5, .01) && m.y > y0 + 35 && !m.sprinting, `${f1(Math.hypot(m.vx, m.vy))} a second`);
  step(m, map, 30, {}); step(m, map, 60, { move: SOUTH });
  check('let go, it turns and runs as ever', near(m.facing, Math.PI / 2, .01) && near(Math.hypot(m.vx, m.vy), 85, .01) && !m.guarding && m.guardFor === 0);
  step(m, map, 30, {}); step(m, map, 1, { block: true, jumpPressed: true }); const air = []; for (let i = 0; i < 200 && (i < 3 || !m.onGround); i++) { m.update(DT, map, { block: true }); air.push(m.guarding); }
  step(m, map, 2, { block: true });
  check('a jump is taken, there is no guard in the air, and it is up again on landing', air.length > 20 && air.slice(1, -1).every(g => g === false) && m.guarding === true && m.onGround, `${air.length} steps in the air`);
  step(m, map, 10, {}); step(m, map, 20, { block: true, crouch: true });
  check('crouched it holds none', m.crouch && m.guarding === false && m.guardFor > 0);
  step(m, map, 10, { crouch: false }); m.dodge(0); step(m, map, 3, { block: true });
  check('nor in an action', !!m.action && m.guarding === false);
  step(m, map, 200, { block: true });
  check('and when the action is over the guard is up', !m.action && m.guarding === true);
  m.knock({ x: m.x - 12, y: m.y }); step(m, map, 2, { block: true });
  check('knocked (from behind), it holds none until it has its feet', m.stun > 0 && m.guarding === false);
  { const map = ground(), h = body({ grab: true }), T = new E.Body({ x: h.x + 8, y: h.y, r: 3, h: 6 }); step(h, map, 5); const took = h.take(T); step(h, map, 60, { block: true });
    check('with its hands full it holds none, and the button\'s time counts once a step', !!took && h.holding === T && h.guarding === false && near(h.guardFor, .5, 1e-9), f2(h.guardFor)); }
}

console.log('3. a blow from in front');
{
  const G = guarded(), { m, foe, map } = G, r = m.knock(foe, {});
  check('knock answers false: the blow did not land', r === false);
  check('no stun, no mercy time, and it is on its feet', !(m.stun > 0) && !m.downed && !(m.mercy > 0) && m.onGround && !m.invulnerable);
  check('blocked is who struck, and it was no parry', m.blocked === foe && m.parried === false);
  step(m, map, 1, { block: true });
  check('through the next update', m.blocked === foe);
  step(m, map, 1, { block: true });
  check('and no longer', m.blocked === null && m.parried === false);
  const G2 = guarded(), d2 = (G2.m.knock(G2.foe, {}), slide(G2));
  check('it slides back the way of the blow, on its feet: some 2.8 units for a blow of no said weight', d2 > 2.4 && d2 < 3.1 && G2.m.x < 200 && near(G2.m.y, 200) && G2.m.onGround, f2(d2));
  const G3 = guarded(); G3.m.knock(G3.foe, {}); let own = true, facing = true; for (let i = 0; i < 40; i++) { G3.m.update(DT, G3.map, { block: true }); if (G3.m.vx !== 0 || G3.m.vy !== 0) own = false; if (G3.m.facing !== 0) facing = false; }
  check('moved, not thrown: its speed stays its own, and it faces as it did', own && facing);
  const G4 = guarded(), d4 = (G4.m.knock(G4.foe, { down: true }), slide(G4));
  check('a blow that would have thrown it down: the guard holds, and it slides further', d4 > 7 && d4 < 8.2 && !G4.m.downed && G4.m.guarding, f2(d4));
  const G5 = guarded(), d5 = (G5.m.knock(0 + Math.PI, {}), slide(G5));
  check('knock given a way, not a thing: blocked is true', d5 > 2.4, f2(d5));
  { const G = guarded(); G.m.knock(Math.PI, {}); check('(and it says so)', G.m.blocked === true); }
  // its back to the wall along row 4 (y 64 to 80): facing south, struck from the south
  const map2 = ground(), w = body({}, [200, 87.5]); w.facing = Math.PI / 2; step(w, map2, 5); step(w, map2, 60, { block: true });
  const rw = w.knock({ x: 200, y: 99.5 }, { down: true }); step(w, map2, 120, { block: true });
  check('a wall behind it stops the slide', rw === false && w.y >= 85 - 1e-6 && w.y < 87.5 && !map2.collide({ x: w.x, y: w.y, r: w.r - .05, z: w.z }), `from 87.5 to ${f2(w.y)}`);
  const G6 = guarded(); G6.m.knock(G6.foe, {}); step(G6.m, G6.map, 3, { block: true }); const k2 = G6.m.knock(G6.foe, {});
  check('a second blow on the guard is stopped too', k2 === false && G6.m.blocked === G6.foe);
  const G7 = guarded(); G7.m.knock(G7.foe, {}); step(G7.m, G7.map, 2, { block: true }); const x7 = G7.m.x; G7.m.knock({ x: G7.m.x - 12, y: G7.m.y }, {}); step(G7.m, G7.map, 1, {});
  check('a blow that lands ends the slide: it is thrown as a hit throws it', G7.m.stun > 0 && G7.m.vx > 0 && G7.m.x > x7);
}

console.log('4. where the guard reaches');
{
  const at = (a, o) => { const G = guarded(); return { r: G.m.knock({ x: G.m.x + Math.cos(a) * 12, y: G.m.y + Math.sin(a) * 12 }, o || {}), m: G.m }; };
  check('a blow from 1.2 radians off its face is stopped, to either side', at(1.2).r === false && at(-1.2).r === false);
  check('one from 1.3 lands, to either side', at(1.3).r === true && at(-1.3).r === true && at(1.3).m.stun > 0 && at(1.3).m.blocked == null);
  check('and one from behind', at(Math.PI).r === true && at(Math.PI).m.stun > 0);
  check('a blow that gets through takes the guard down at once', at(Math.PI).m.guarding === false && at(1.3).m.guarding === false);
  const u = at(0, { unblockable: true }), fo = at(0, { force: true });
  check('an unblockable blow lands through the guard, and a forced one', u.r === true && u.m.stun > 0 && u.m.blocked == null && fo.r === true && fo.m.stun > 0);
  const G = guarded(); step(G.m, G.map, 1, {}); const r = G.m.knock(G.foe, {});
  check('the button let go a step before: the blow lands', r === true && G.m.stun > 0);
  const H = guarded(); H.m.mercy = .5; H.m.knock(H.foe, {});
  check('while hits miss anyway, nothing is blocked', H.m.blocked == null);
}

console.log('5. a parry');
{
  const press = (n, o) => { const map = ground(), m = body(o); step(m, map, 5); step(m, map, n, { block: true }); const foe = { x: m.x + 12, y: m.y }; return { m, map, foe, r: m.knock(foe, { down: true }) }; };
  const a = press(12);
  check('a blow met a tenth of a second after the button went down: parried beside blocked, and it did not land', a.r === false && a.m.blocked === a.foe && a.m.parried === true);
  check('there is no slide', slide(a) === 0);
  step(a.m, a.map, 1, { block: true });
  check('parried lasts as blocked does', a.m.parried === false && a.m.blocked === null);
  const b = press(36), c = press(37);
  check('to .3 of a second it is a parry, and after it a block', b.m.parried === true && c.m.parried === false && c.m.blocked === c.foe && slide(c) > 7);
  const d = press(200);
  check('a button held from before parries nothing', d.m.parried === false && d.m.blocked === d.foe);
  step(d.m, d.map, 120, { block: true }); step(d.m, d.map, 1, {}); step(d.m, d.map, 6, { block: true }); d.m.knock(d.foe, {});
  check('let go and pressed again, it does', d.m.parried === true);
  const map = ground(), m = body(); step(m, map, 5); step(m, map, 1, { jumpPressed: true }); let n = 0; while (!m.onGround && n++ < 300) m.update(DT, map, { block: true }); step(m, map, 2, { block: true }); const foe = { x: m.x + 12, y: m.y };
  check('pressed in the air and held to the ground, the time counts from the press: no parry on landing', n > 37 && m.guarding && m.knock(foe, {}) === false && m.parried === false, `${n} steps in the air`);
  const e = press(12, { parryTime: .05 }), g = press(60, { parryTime: .6 });
  check('parryTime is the body\'s', e.m.parried === false && g.m.parried === true);
}

console.log('6. the rig\'s words');
{
  const G = guarded(), { m, map, foe } = G;
  check('behind its guard: pose block, and no sprint', m.rigState().pose === 'block' && m.rigState().sprint === false && !('guardHit' in m.rigState()) && !('parry' in m.rigState()));
  { const g = guarded({ opts: { guardPose: 'guard' } }); check('guardPose is the body\'s, and a game\'s own pose wins', g.m.rigState().pose === 'guard' && g.m.rigState({ pose: 'cheer' }).pose === 'cheer'); }
  { const g = guarded(); g.m.sheathed = true; check('with its blade put away it guards with its fists', g.m.rigState().pose === 'guard'); }
  m.knock(foe, { weight: .6 }); const seen = []; for (let i = 0; i < 60; i++) { seen.push(m.rigState()); m.update(DT, map, { block: true }); }
  const on = seen.filter(s => s.guardHit !== undefined).length;
  check('after a blow: guardHit, its weight, for .3 of a second', seen[0].guardHit === .6 && on >= 36 && on <= 37 && seen.slice(0, on).every(s => s.guardHit === .6) && seen[59].guardHit === undefined, `${on} steps`);
  check('from dead ahead guardHitFrom is not said (a 0 is not sent)', !('guardHitFrom' in seen[0]) && seen[0].pose === 'block');
  const side = a => { const g = guarded(); g.m.knock({ x: g.m.x + Math.cos(a) * 12, y: g.m.y + Math.sin(a) * 12 }, {}); return g.m.rigState().guardHitFrom; };
  check('from its right it is above 0, from its left below: where the blow came from, from the way it faces', near(side(.8), .8, 1e-6) && near(side(-.8), -.8, 1e-6), `${f2(side(.8))}, ${f2(side(-.8))}`);
  const P = (() => { const map = ground(), m = body(); step(m, map, 5); step(m, map, 12, { block: true }); m.knock({ x: m.x + 12, y: m.y }, {}); const s = []; for (let i = 0; i < 60; i++) { s.push(m.rigState()); m.update(DT, map, { block: i < 20 }); } return s; })();
  const pn = P.filter(s => s.parry !== undefined);
  check('after a parry: parry, how far through, never 0, rising for .35 of a second, the button held or not', pn.length >= 42 && pn.length <= 43 && pn[0].parry > 0 && pn[0].parry < .01 && pn.every((s, i) => i === 0 || s.parry > pn[i - 1].parry) && pn[pn.length - 1].parry < 1 && P[59].parry === undefined && pn.every(s => s.guardHit === undefined), `${pn.length} steps, to ${f2(pn[pn.length - 1].parry)}`);
  check('and the pose is said only while the guard is up', P[5].pose === 'block' && P[30].pose === undefined && P[30].parry > 0);
}

console.log('7. its numbers');
{
  const sl = (opts, o) => { const G = guarded({ opts }); G.m.knock(G.foe, o || {}); return slide(G); };
  check('guardSlide: twice the shove is four times the slide', near(sl({ guardSlide: 120 }) / sl({}), 4, .35), `${f2(sl({ guardSlide: 120 }))} for ${f2(sl({}))}`);
  check('guardSlide 0: it stands where it stood', sl({ guardSlide: 0 }) === 0);
  check('guardGrip: half the grip, twice the slide', near(sl({ guardGrip: 120 }) / sl({}), 2, .15), f2(sl({ guardGrip: 120 })));
  check('the blow\'s weight: a flinch\'s moves it least, a knockdown\'s most', sl({}, { weight: .3 }) < 1 && sl({}, { weight: .3 }) > .3 && sl({}, { weight: 1 }) > 7, `${f2(sl({}, { weight: .3 }))}, ${f2(sl({}, { weight: 1 }))}`);
  const G = guarded({ opts: { guardPace: .25 } }); step(G.m, G.map, 120, { block: true, move: WEST });
  check('guardPace: a quarter of its run', near(Math.hypot(G.m.vx, G.m.vy), 21.25, .01), f1(Math.hypot(G.m.vx, G.m.vy)));
  const arc = (ga, a) => { const g = guarded({ opts: { guardArc: ga } }); return g.m.knock({ x: g.m.x + Math.cos(a) * 12, y: g.m.y + Math.sin(a) * 12 }, {}); };
  check('guardArc: a narrow guard lets a blow from .8 through, a guard all round stops one from behind', arc(.5, .8) === true && arc(.5, .4) === false && arc(Math.PI, 3.1) === false);
  const ice = o => { const map = ground(true), m = body(o, [200, 200]); step(m, map, 5); step(m, map, 60, { block: true }); const x = m.x; m.knock({ x: m.x + 12, y: m.y }, {}); step(m, map, 400, { block: true }); return x - m.x; };
  check('on slippery ground a body with traction slides further; one without slides as on any ground', ice({ traction: true }) > ice({}) * 3 && near(ice({}), sl({}), 1e-6), `${f2(ice({ traction: true }))} for ${f2(ice({}))}`);
  { const map = ground(), m = body({ guardButton: 'pull' }); step(m, map, 5); step(m, map, 10, { block: true }); const no = m.guarding; step(m, map, 10, { pull: true });
    const I = { map: { pull: ['KeyF'] }, move: () => [0, 0], down: n => n === 'pull', pressed: () => false, value: () => 0 }, m2 = body({ guardButton: 'pull' }), m3 = body(); step(m2, map, 10, I); step(m3, map, 10, I);
    check('guardButton names another button, of an intent or of a layout', no === false && m.guarding === true && m2.guarding === true && m3.guarding === false); }
  { const map = ground(), I = { map: { block: ['KeyK'] }, move: () => [0, 0], down: n => n === 'block', pressed: () => false, value: () => 0 }, m = body(); step(m, map, 10, I);
    check('a layout\'s block button held is the guard', m.guarding === true && near(m.guardFor, 10 * DT)); }
  const H = guarded(); H.m.knock(H.foe, { down: true }); step(H.m, H.map, 2, { block: true }); H.m.guard = false; const hx = H.m.x; step(H.m, H.map, 30, { block: true });
  check('the switch turned off in a slide: it stops there, and nothing of the guard is left', H.m.x === hx && H.m.guarding === false && H.m.blocked === null && H.m.guardFor === 0 && !('pose' in H.m.rigState()) && !('guardHit' in H.m.rigState()));
}

console.log('8. an analog body, and hits by weight');
{
  const G = guarded({ opts: { analog: true } }), { m, map } = G; step(m, map, 150, { block: true, move: WEST });
  check('behind its guard it keeps the way it faces and backs off, slower than it goes forward', m.facing === 0 && near(Math.hypot(m.vx, m.vy), 85 * .5 * .78, .05) && m.vx < 0, f1(Math.hypot(m.vx, m.vy)));
  step(m, map, 150, { block: true, move: EAST });
  check('forward at half its run', near(m.vx, 42.5, .05) && m.facing === 0, f1(m.vx));
  step(m, map, 150, { block: true, move: SOUTH });
  check('and aside, in a sidestep', near(m.vy, 42.5, .05) && Math.abs(m.vx) < .01 && m.facing === 0);
  const L = guarded({ opts: { analog: true } }); L.m.lock = { x: L.m.x, y: L.m.y + 60 }; step(L.m, L.map, 120, { block: true });
  check('locked on, its lock has its face, and a blow from there is stopped', near(L.m.facing, Math.PI / 2, .02) && L.m.knock(L.m.lock, {}) === false && L.m.blocked === L.m.lock);
  const W = w => { const g = guarded({ opts: { hitSides: true } }); const r = g.m.knock(g.foe, { weight: w }); return { r, d: slide(g), m: g.m }; };
  check('with hitSides a blow\'s weight by name: a flinch, a stagger and a knockdown are all stopped, each sliding it further', W('flinch').r === false && W('stagger').r === false && W('down').r === false && W('flinch').d < W('stagger').d && W('stagger').d < W('down').d, `${f2(W('flinch').d)}, ${f2(W('stagger').d)}, ${f2(W('down').d)}`);
  const B = guarded({ opts: { hitSides: true } }); const rb = B.m.knock({ x: B.m.x - 12, y: B.m.y }, { weight: 'stagger' });
  check('and one from behind lands as that rule has it: thrown forward, facing as it did', rb === true && B.m.vx > 0 && B.m.facing === 0 && B.m.stun > 0);
}

console.log('9. the figure');
{
  const base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, frame: true, pose: 'block' }, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), num = rig => Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite));
  const fig = (o, n = 90, more) => { const rig = new E.Humanoid(Object.assign({ seed: 7, weapon: 'sword' }, o)); for (let i = 0; i < n; i++) rig.update(DT, base); if (more) more(rig); return rig; };
  const R = E.REACTIONS.guardHit, A = E.ACTIONS.parry;
  check('E.REACTIONS.guardHit lets the knees give and throws it a little back; it plays once', R.drop > 0 && R.lean < 0 && R.hold > 0);
  const still = fig(), hit = fig({}, 90, rig => { for (let i = 0; i < 8; i++) rig.update(DT, Object.assign({}, base, { guardHit: 1 })); }), after = fig({}, 90, rig => { for (let i = 0; i < 36; i++) rig.update(DT, Object.assign({}, base, { guardHit: 1 })); for (let i = 0; i < 120; i++) rig.update(DT, base); }); const long = fig({}, 246), mid = fig({}, 110);
  check('a blow on the guard: its hips go down and its chest back for a moment', hit.J.hipC[2] < still.J.hipC[2] - .8 && hit.J.shC[0] < still.J.shC[0] - .3, `the hips ${f2(still.J.hipC[2] - hit.J.hipC[2])} down, the chest ${f2(still.J.shC[0] - hit.J.shC[0])} back`);
  check('its feet stay where they stand', ['footL', 'footR'].every(j => dist(hit.J[j], still.J[j]) < .6));
  check('and it settles back to its guard', Object.keys(long.J).every(j => !long.J[j] || !long.J[j].every || dist(after.J[j], long.J[j]) < .05));
  const lite = fig({}, 90, rig => { for (let i = 0; i < 8; i++) rig.update(DT, Object.assign({}, base, { guardHit: .3 })); });
  check('a lighter blow gives less', still.J.hipC[2] - lite.J.hipC[2] < (still.J.hipC[2] - hit.J.hipC[2]) * .6 && lite.J.hipC[2] < still.J.hipC[2]);
  check('E.ACTIONS.parry is there, of the upper body, and stays while its word is said', !!A && A.mask === 'upper' && A.stay === true && typeof A.word === 'function' && A.word(0) === null && A.word(.5).all === .5);
  const par = u => fig({}, 90, rig => { for (let i = 1; i <= 20; i++) rig.update(DT, Object.assign({}, base, { parry: Math.max(.0001, u * i / 20) })); });
  const p = par(.6), o = p.o, arm = o.armUpper + o.armLower;
  check('the wider shape: the weapon hand is swept out to its side, well wide of the block', p.J.handR[1] > still.J.handR[1] + arm * .45 && p.J.handR[1] > p.J.shR[1] + arm * .4, `${f1(p.J.handR[1] - still.J.handR[1])} wider`);
  check('the blade stands up and out', p.J.bladeDir[2] > .6 && p.J.bladeDir[1] > .2 && near(Math.hypot(...p.J.bladeDir), 1, 1e-6));
  check('the other arm is thrown back and down for its balance', p.J.handL[2] < p.J.shL[2] - arm * .3 && p.J.handL[1] < p.J.shL[1] - arm * .1 && dist(p.J.handL, p.J.handR) > arm * 1.2);
  check('every part of each arm its own length', [['shL', 'elbowL', 'handL'], ['shR', 'elbowR', 'handR']].every(([s, e, h]) => near(dist(p.J[s], p.J[e]), o.armUpper, 1e-6) && near(dist(p.J[e], p.J[h]), o.armLower, 1e-6)));
  check('the legs are its own', ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'].every(j => dist(p.J[j], mid.J[j]) < 1e-9));
  const gone = fig({}, 90, rig => { for (let i = 1; i <= 42; i++) rig.update(DT, Object.assign({}, base, { parry: i / 42 * .999 })); for (let i = 0; i < 90; i++) rig.update(DT, base); }); const as = fig({}, 222);
  check('its word gone, it is back behind its block', Object.keys(as.J).every(j => !as.J[j] || !as.J[j].every || dist(gone.J[j], as.J[j]) < .05));
  check('every joint is a number, all through both, on every build and with bare fists', ['heroic', 'chibi', 'bulky', 'skeleton'].every(b => [.0001, .1, .3, .6, .9999].every(u => { const r = new E.Humanoid({ build: b, seed: 7, weapon: b === 'bulky' ? null : 'sword' }); for (let i = 0; i < 30; i++) r.update(DT, Object.assign({}, base, { pose: b === 'bulky' ? 'guard' : 'block' })); for (let i = 0; i < 10; i++) r.update(DT, Object.assign({}, base, { parry: u, guardHit: u, guardHitFrom: u - .5 })); return num(r); })));
}

console.log('10. random input, guarding and hit at random, with walls');
{
  const run = (seed, o) => {
    const map = ground(), m = body(Object.assign({ hitSides: seed % 2 === 0 }, o), [300, 200]), rig = new E.Humanoid({ seed: 7 }), out = []; let s = seed, c = {}, bad = 0, inside = 0, blocks = 0, parries = 0, lands = 0, wrong = 0, due = null;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 30000; i++) {
      if (i % 60 === 0) { const g = rnd() * 6.283; c = { move: rnd() < .45 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .3, jumpPressed: rnd() < .1, jump: rnd() < .5, block: rnd() < .6 }; } else c.jumpPressed = false;
      const r1 = rnd(), r2 = rnd();
      const g0 = m.onGround; m.update(DT, map, c);
      if (m.guarding && !g0) wrong++;   // (no guard on a step that began in the air)
      if (due && !(m.blocked === due)) wrong++;   // (blocked lasts through the update after the blow)
      else if (!due && m.blocked) wrong++;
      due = null;
      if (r1 < .02) { const a = m.facing + (r2 - .5) * (r2 < .1 ? 6 : 2), foe = { x: m.x + Math.cos(a) * 12, y: m.y + Math.sin(a) * 12 }, g = m.guarding, inv = m.invulnerable, w = r2 < .3 ? 'flinch' : r2 < .7 ? undefined : 'down', hit = m.knock(foe, w ? { weight: w, down: w === 'down' } : {});
        if (hit) { lands++; if (m.blocked || m.guarding) wrong++; } else if (m.blocked) { blocks++; if (m.parried) parries++; due = foe; if (!g || inv || m.stun > 0 || m.downed) wrong++; } }
      if (m.inHazard) m.respawn();
      const rs = m.rigState({ frame: true }); rig.update(DT, rs);
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.guardFor].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      if (map.collide({ x: m.x, y: m.y, r: m.r - .05, z: m.z })) inside++;
      if (i % 300 === 0) out.push(m.x.toFixed(6), m.y.toFixed(6), m.z.toFixed(6), m.guardFor.toFixed(4), m.guarding ? 1 : 0);
    }
    return { bad, inside, blocks, parries, lands, wrong, sig: out.join(',') };
  };
  const a = run(4), b = run(4), c = run(59), d = run(8, { analog: true, traction: true, stumble: true });
  check('every number stays a number, the figure\'s joints too', a.bad === 0 && c.bad === 0 && d.bad === 0, `${a.bad}, ${c.bad}, ${d.bad}`);
  check('it is never in a wall', a.inside === 0 && c.inside === 0 && d.inside === 0, `${a.inside}, ${c.inside}, ${d.inside}`);
  check('blows were stopped, parried, and landed', [a, c, d].every(r => r.blocks > 30 && r.parries > 2 && r.lands > 30), `${a.blocks}, ${c.blocks}, ${d.blocks} stopped; ${a.parries}, ${c.parries}, ${d.parries} parried; ${a.lands}, ${c.lands}, ${d.lands} landed`);
  check('blocked is said for the update after a blow the guard stopped, and never else', a.wrong === 0 && c.wrong === 0 && d.wrong === 0, `${a.wrong}, ${c.wrong}, ${d.wrong}`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-guard: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-guard: all passed');
