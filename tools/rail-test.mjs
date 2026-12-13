// The rail suite (engine/my-3d2dge.js, section 17p: an E.Mover goes hand over hand under a rail: monkey bars, a rope
// strung between two posts, a pipe across a gap), each case scripted with no browser, at the engine's own 120 steps
// a second.
//   The catch:
//   1. taking hold: a jump up into a rail, a running jump along it and across it, a fall onto it, a step off a ledge
//      under it; where it hangs and how it faces; what does not catch (beside it, past its ends, on the ground, a
//      rail too low or out of reach, its hands full, a glide, a dive, a slam, a wall where it would hang, a rail
//      that is none)
//   On it:
//   2. the stick along the rail takes it hand over hand, to the rail's end; across it does nothing; it faces the
//      way it goes; a slope; railSpeed; a pad's stick in each view; a wall in the way
//   3. a jump press swings off at a run and keeps that speed; back onto the same rail further on, onto the next
//      rail, off the end; a crouch press drops; it catches none just after; the floor that comes up to its feet
//   4. a rail the game moves takes it along; into a wall, or out of the list, it lets go; onRail = null
//   Others:
//   5. under a rail it does not twirl, dive, glide, pick up or catch a ledge or a pole; what ends it (a hit, a
//      hazard, a respawn, being picked up, an action, a rope); stamina (tire.rail)
//   6. the figure: the hanging pose in the rig's state, every joint a number, its hands at the rail, one over the
//      other as it goes; the sway; any game's rig may ask for it, and a bar's swingMove: true is as it was
//   All of it:
//   7. a game with no rails goes as it did: the same run with the part left out
//   8. random input among rails, poles, walls, a plateau and water with every option on: no error, no number that
//      isn't one, never in a wall, never off its rail; the same seed gives the same run
// Usage: node tools/rail-test.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from './engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const last = R => R.log[R.log.length - 1], maxOf = (R, f) => R.log.reduce((m, l) => Math.max(m, f(l)), -Infinity), minOf = (R, f) => R.log.reduce((m, l) => Math.min(m, f(l)), Infinity);
const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };

// maps of 16-unit cells: '#' a wall 48 high, 'T' a wall 120 high, 'P' a plateau 60 up, '~' deep water (blocked floor)
const TYPES = { 1: { h: 48 }, 2: { h: 60 }, 3: { h: 120 } }, LEGEND = { '#': 1, P: 2, T: 3, '~': { floor: 'water', block: true } };
const flat = (w = 40, h = 20) => new E.TileMap({ w, h });
const tiles = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const lane = (mid, n = 13, w = 40) => tiles(Array.from({ length: n }, () => mid.padEnd(w, '.')));   // every row the same: what is in the way lies right across it
// is the body's middle inside a wall that stands over its feet, or off the map?
const inWall = (map, b) => { const c = map.cell(Math.floor(b.x / map.T), Math.floor(b.y / map.T)); return c < 0 || (c > 0 && map.types[c].h > b.z + 2.01); };
// a stand-in pad: the stick as the screen shows it, and the buttons pressed this step
const pad = (m, pr = {}, dn = {}) => ({ move: () => m, map: { jump: 1, crouch: 1, sprint: 1 }, down: a => !!dn[a], pressed: a => !!pr[a] });

// the rail of most cases: from (100, 100) east to (220, 100), its hands' height 55. A body's hands are 33 over its
// feet, so it hangs with its feet 22 over the floor
const RAIL = () => ({ x: 100, y: 100, z: 55, x2: 220, y2: 100 }), HANG = 22, REACH = 33, SPEED = 34, JUMP = 220, RUN = 85;
// where a rail is at u along it, and how far a spot is from its line
const railAt = (R, x, y) => { const dx = R.x2 - R.x, dy = R.y2 - R.y, l = Math.hypot(dx, dy), u = Math.max(0, Math.min(l, ((x - R.x) * dx + (y - R.y) * dy) / l)), z2 = R.z2 === undefined ? R.z : R.z2; return { u, l, x: R.x + dx / l * u, y: R.y + dy / l * u, z: R.z + (z2 - R.z) * u / l }; };

/** a hero among rails: at [x, y, z] (air: off its feet; v: its speed); go(i, hero, R) gives the intent of step i (or a
 *  pad); each(l, hero, R) sees every step. R.log has every step: on (under a rail), u (how far along it), off (how
 *  far from its line), hz (its hands' height less the rail's there) */
function play({ map = flat(), at = [130, 100, 0], air = false, o = {}, rails, v, go = () => ({}), steps = 240, each, rig: rigO, face, view }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2] || 0, r: 5, rails: rails === undefined ? [RAIL()] : rails }, o)), rig = rigO === false ? null : new E.Humanoid(Object.assign({ seed: 7 }, rigO));
  if (air) hero.onGround = false; if (v) { hero.vx = v[0]; hero.vy = v[1]; hero.vz = v[2] || 0; } if (face !== undefined) hero.facing = face;
  const R = { map, hero, rig, log: [], nan: 0, err: null, wall: 0, rail: hero.rails && hero.rails[0] };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, R);
      hero.update(DT, map, c || {}, view);
      const p = hero.onRail, rs = hero.rigState(); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite)) R.nan++;
      if (rig) for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) R.nan++; }
      if (!hero.action && inWall(map, hero)) R.wall++;   // (an action, a hop down or a climb, passes through an edge)
      const q = p ? railAt(p, hero.x, hero.y) : null;
      const l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, sp: Math.hypot(hero.vx, hero.vy), g: hero.onGround, f: hero.facing, on: !!p, which: p, caught: hero.caught, u: q ? q.u : -1, off: q ? Math.hypot(hero.x - q.x, hero.y - q.y) : -1, hz: q ? hero.z + (hero.swingZ === undefined ? REACH : hero.swingZ) - q.z : 0, trick: hero.trick, rs };
      if (each) each(l, hero, R); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && R.wall === 0 && warns.length === 0;
const why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : R.wall ? `${R.wall} steps in a wall` : warns[0] || '';
// under the rail from its second step: in the air at x along it, its hands just over it and coming down
const held = (x = 130, more = {}) => Object.assign({ at: [x, 100, HANG + .5], air: true, v: [0, 0, -5] }, more);
// the step a thing first holds
const when = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; };

console.log('\nRails: a mover goes hand over hand under a rail (engine/my-3d2dge.js, section 17p)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. taking hold');
{
  const J = play({ at: [130, 102, 0], steps: 120, go: i => ({ jumpPressed: i === 10, jump: i >= 10 }) }), c = when(J, l => l.caught);
  check('a jump straight up under a rail takes hold of it: caught is true that one step, onRail is the rail', fine(J) && c > 10 && c < 40 && J.log.filter(l => l.caught).length === 1 && J.log[c].on && J.hero.onRail === J.rail && J.log.slice(0, c).every(l => !l.on), why(J) || `caught at step ${c}`);
  check('it hangs under it: on its line, its hands (33 over its feet) at its height, still', near(J.log[c].y, 100) && near(J.log[c].x, 130) && near(J.log[c].z, HANG) && J.log.slice(c).every(l => l.on && near(l.z, HANG) && l.off < 1e-9 && near(l.hz, 0) && l.vx === 0 && l.vy === 0 && l.vz === 0 && !l.g), `(${f1(J.log[c].x)}, ${f1(J.log[c].y)}, ${f1(J.log[c].z)})`);
  check('and faces along it, the way nearer the way it faced', near(Math.abs(angDiff(last(J).f, 0)), 0, 1e-9));
  const Jw = play({ at: [130, 100, 0], face: 2.5, steps: 120, go: i => ({ jumpPressed: i === 10, jump: i >= 10 }) });
  check('facing west it takes hold facing west', fine(Jw) && last(Jw).on && near(Math.abs(angDiff(last(Jw).f, Math.PI)), 0, 1e-9), f2(last(Jw).f));
  const Rn = play({ at: [60, 100, 0], steps: 420, go: (i, h) => h.onRail ? {} : { move: [1, 0], jumpPressed: h.x > 95 && h.onGround, jump: true }, each: (l, h) => { l.sw = h.onRail ? l.rs.swing : 0; } }), cr = when(Rn, l => l.caught);
  check('a running jump along it takes hold in its flight and stops dead', fine(Rn) && cr > 0 && Rn.log[cr].on && Rn.log[cr - 1].sp > 60 && Rn.log[cr].sp === 0 && near(Rn.log[cr].z, HANG), why(Rn) || `caught at step ${cr}`);
  check('and its body swings on with the speed it came at, then settles', maxOf(Rn, l => l.sw) > .25 && minOf(Rn, l => l.sw) < -.05 && Math.abs(last(Rn).sw) < .12, `out to ${f2(maxOf(Rn, l => l.sw))}, back to ${f2(minOf(Rn, l => l.sw))}`);
  const Ac = play({ at: [160, 60, 0], steps: 200, go: (i, h) => h.onRail ? {} : { move: [0, 1], jumpPressed: h.y > 88 && h.onGround, jump: true } }), ca = when(Ac, l => l.caught);
  check('a jump across it is caught as it passes under: it ends on the rail, facing along it', fine(Ac) && ca > 0 && near(Ac.log[ca].y, 100) && Math.abs(Ac.log[ca - 1].y - 100) <= 8 && last(Ac).on && Math.abs(Math.sin(last(Ac).f)) < 1e-9, why(Ac) || `from y ${f1(Ac.log[Math.max(0, ca - 1)].y)}`);
  const Fa = play({ at: [130, 100, 120], air: true, steps: 200, o: { hurtAt: 40 } }), cf = when(Fa, l => l.caught);
  check('a fall onto a rail is caught as its hands come down to it, and is no fall', fine(Fa) && cf > 0 && Fa.log[cf - 1].vz < -100 && near(Fa.log[cf].z, HANG) && last(Fa).on && !Fa.hero.hurt, why(Fa));
  const ledge = lane('PPPPPP........PPPP'), over = () => [{ x: 96, y: 100, z: 60 + REACH, x2: 224, y2: 100 }];
  const Wk = play({ map: ledge, rails: over(), at: [60, 100, 60], steps: 200, go: () => ({ move: [1, 0] }) }), cw = when(Wk, l => l.caught);
  check("a step off a ledge with a rail at its hands' height takes hold with no jump", fine(Wk) && cw > 0 && Wk.log[cw - 1].g === false || (cw > 0 && Wk.log[cw].on && near(Wk.log[cw].z, 60) && Wk.log[cw].x > 96), why(Wk) || `caught at step ${cw}, x ${cw > 0 ? f1(Wk.log[cw].x) : '-'}`);
  check('and it never fell: its feet stay level with the ledge', cw > 0 && Wk.log.every(l => l.z > 59.5), `lowest ${f2(minOf(Wk, l => l.z))}`);
  // what does not catch
  const none = (name, o, ok = () => true) => { const Q = play(Object.assign({ steps: 150 }, o)); check(name, fine(Q) && Q.log.every(l => !l.on && !l.caught) && ok(Q), why(Q) || (Q.log.some(l => l.on) ? `on at step ${when(Q, l => l.on)}` : '')); return Q; };
  none('a jump beside it, out of reach of its line, catches none', { at: [130, 112, 0], go: i => ({ jumpPressed: i === 10, jump: true }) });
  none('nor one past its end', { at: [228, 100, 0], go: i => ({ jumpPressed: i === 10, jump: true }) });
  none('walking under it on the ground catches none', { at: [80, 100, 0], steps: 300, go: () => ({ move: [1, 0] }) }, Q => last(Q).x > 230);
  none("a rail at its hands' height over the floor is too low to hang from: its feet would be at the floor", { rails: [{ x: 100, y: 100, z: 36, x2: 220, y2: 100 }], steps: 300, go: i => ({ jumpPressed: i % 100 === 10, jump: true }) });
  none('a rail its hands never come up to is out of reach', { rails: [{ x: 100, y: 100, z: 75, x2: 220, y2: 100 }], go: i => ({ jumpPressed: i === 10, jump: true }) }, Q => maxOf(Q, l => l.z) > 30);
  const thing = () => new E.Body({ x: 136, y: 100, r: 3, h: 6 });
  none('with its hands full it catches none', { o: { grab: true }, steps: 260, go: (i, h, Q) => { if (i === 0) { Q.t = thing(); Q.r = h.take(Q.t, 12); } return { jumpPressed: i === 100, jump: true }; } }, Q => Q.r === true && !!Q.hero.holding && maxOf(Q, l => l.z) > 25);
  none('gliding under it catches none', { at: [80, 100, 62], air: true, v: [70, 0, 0], o: { glide: true }, steps: 200, go: (i, h) => { if (i === 0) h.gliding = true; return { move: [1, 0] }; } });
  const Dv = play({ at: [70, 100, 0], steps: 200, o: { acrobatics: true }, go: (i, h, Q) => { if (i === 30) Q.r = h.dive([1, 0]); return i < 30 ? { move: [1, 0], jumpPressed: i === 8, jump: true } : {}; } });
  check('a dive passes under it', fine(Dv) && Dv.r === true && Dv.log.every(l => !l.on) && last(Dv).x > 130, why(Dv) || `r ${Dv.r}, on at ${when(Dv, l => l.on)}, x ${f1(last(Dv).x)}`);
  none('a rail that is none (no length, or a number that is none) catches none and breaks nothing', { rails: [{ x: 130, y: 100, z: 55, x2: 130, y2: 100 }, { x: 100, y: 100, z: NaN, x2: 220, y2: 100 }, null, { x: 100, y: 100, z: 55 }], go: i => ({ jumpPressed: i === 10, jump: true }) });
  const walled = lane('........#'), Wl = play({ map: walled, rails: [{ x: 100, y: 100, z: 55, x2: 220, y2: 100 }], at: [122, 100, 0], steps: 150, go: i => ({ move: [1, 0], jumpPressed: i === 10, jump: true }) });
  check('where a wall leaves no room to hang it takes no hold in it', fine(Wl) && Wl.log.every(l => !l.on || l.x < 128 - 2.4), why(Wl) || `on at x ${f1((Wl.log.find(l => l.on) || {}).x)}`);
  const Lw = play({ rails: [{ x: 220, y: 100, z: 55, x2: 100, y2: 100 }], at: [130, 100, 0], steps: 120, go: i => ({ jumpPressed: i === 10, jump: i >= 10 }) });
  check('a rail named from its other end is the same rail', fine(Lw) && last(Lw).on && near(last(Lw).z, HANG) && near(last(Lw).u, 90) && near(Math.abs(angDiff(last(Lw).f, 0)), 0, 1e-9));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. hand over hand');
{
  const G = play(held(130, { steps: 360, go: i => ({ move: [i < 120 ? 0 : 1, 0] }) }));
  check('the stick along the rail takes it along, at railSpeed (34 a second)', fine(G) && G.log[1].on && near(G.log[119].x, 130) && near(G.log[359].x, 130 + SPEED * 2, .5) && G.log.slice(1).every(l => l.on && near(l.z, HANG) && near(l.y, 100)), why(G) || `x ${f1(G.log[359].x)}`);
  check('holding still it hangs where it is', G.log.slice(2, 120).every(l => l.x === 130 && l.z === HANG));
  const En = play(held(200, { steps: 300, go: () => ({ move: [1, 0] }) }));
  check("at the rail's end it stops, and hangs there", fine(En) && near(last(En).x, 220) && last(En).on && En.log.every(l => l.x <= 220 + 1e-9) && last(En).rs.swingMove === false, f1(last(En).x));
  const Bk = play(held(200, { steps: 300, go: i => ({ move: [i < 100 ? 1 : -1, 0] }) }));
  check('back the other way it turns and goes, facing the way it goes', fine(Bk) && near(Bk.log[99].f, 0, .01) && near(Math.abs(Bk.log[299].f), Math.PI, .01) && near(Bk.log[299].x, Bk.log[99].x - SPEED * 200 / 120, .6), `${f1(Bk.log[99].x)} to ${f1(Bk.log[299].x)}`);
  const Xs = play(held(150, { steps: 200, go: () => ({ move: [0, 1] }) }));
  check('the stick across the rail takes it nowhere', fine(Xs) && last(Xs).on && Xs.log.slice(1).every(l => l.x === 150 && l.y === 100));
  const Dg = play(held(150, { steps: 240, go: () => ({ move: [.7071, .7071] }) }));
  check("a stick at a slant: its part along the rail is what counts", fine(Dg) && near(last(Dg).x, 150 + SPEED * .7071 * 238 / 120, 1) && near(last(Dg).y, 100), f1(last(Dg).x));
  const Sl = () => [{ x: 100, y: 100, z: 50, x2: 200, y2: 100, z2: 90 }];
  const Up = play({ rails: Sl(), at: [110, 100, 0], steps: 500, go: (i, h) => h.onRail ? { move: [1, 0] } : { jumpPressed: i === 5, jump: true } });
  check('a rail that slopes takes it up with it', fine(Up) && last(Up).on && near(last(Up).x, 200) && near(last(Up).z, 90 - REACH) && Up.log.filter(l => l.on).every(l => near(l.hz, 0)), why(Up) || `(${f1(last(Up).x)}, ${f1(last(Up).z)})`);
  const Dn = play({ rails: Sl(), at: [190, 100, 53.5], air: true, v: [0, 0, -5], steps: 500, go: () => ({ move: [-1, 0] }) });
  check('and down with it', fine(Dn) && Dn.log[3].on && last(Dn).on && near(last(Dn).x, 100) && near(last(Dn).z, 50 - REACH), why(Dn) || `(${f1(last(Dn).x)}, ${f1(last(Dn).z)}) on ${Dn.log[3].on}`);
  const Fs = play(held(130, { o: { railSpeed: 60 }, steps: 121, go: () => ({ move: [1, 0] }) }));
  check('railSpeed sets its pace', fine(Fs) && near(last(Fs).x, 130 + 60 * 119 / 120, .6), f1(last(Fs).x));
  const NS = () => [{ x: 160, y: 60, z: 55, x2: 160, y2: 160 }];
  const views = ['brawler', 'iso', 'topdown', 'threequarter'].map(vn => {
    const view = E.VIEWS[vn], Q = play({ rails: NS(), at: [160, 100, HANG + .5], air: true, v: [0, 0, -5], steps: 150, view, go: () => pad([0, 1]) }), a = view.p(Q.log[5].x, Q.log[5].y, Q.log[5].z), b = view.p(last(Q).x, last(Q).y, last(Q).z);
    return fine(Q) && Q.log[5].on && last(Q).on && b[1] > a[1] + 5 && last(Q).y > 110 ? '' : `${vn}: ${f1(b[1] - a[1])} down the screen`;
  }).filter(Boolean);
  check("a pad's stick goes the way the screen shows, in each ground view: down the screen along a rail that runs down it", views.length === 0, views.join('; '));
  const Wd = lane('..........#'), St = play({ map: Wd, at: [130, 100, HANG + .5], air: true, v: [0, 0, -5], steps: 400, go: () => ({ move: [1, 0] }) });
  check('a wall in its way stops it short of the wall, still on the rail', fine(St) && last(St).on && last(St).x < 160 - 2.4 && last(St).x > 150 && last(St).rs.swingMove === false, why(St) || f1(last(St).x));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. letting go');
{
  const Sw = play(held(130, { steps: 200, go: i => ({ jumpPressed: i === 60, jump: i >= 60 }) })), l60 = Sw.log[60];
  check('a jump press swings it off the way it faces, at a run, up at .7 of a jump', fine(Sw) && Sw.log[59].on && !l60.on && near(l60.vx, RUN, 1e-6) && near(l60.vy, 0) && near(l60.vz, JUMP * .7 - 700 / 120, .01), why(Sw) || `(${f1(l60.vx)}, ${f1(l60.vy)}, ${f1(l60.vz)})`);
  const air = Sw.log.slice(61).filter(l => !l.on && !l.g);
  check('and it keeps that speed with no stick held, as far as it flies', air.length > 30 && air.every(l => near(l.vx, RUN, 1e-6)), `${air.length} steps in the air`);
  const re = when(Sw, l => l.i > 60 && l.caught);
  check('it comes down onto the same rail further along: caught again', re > 90 && Sw.log[re].x > 160 && near(Sw.log[re].z, HANG), `at step ${re}, x ${re > 0 ? f1(Sw.log[re].x) : '-'}`);
  check('which is faster than hand over hand: more than twice its pace', re > 0 && (Sw.log[re].x - 130) / ((re - 59) * DT) > SPEED * 2, re > 0 ? `${f1((Sw.log[re].x - 130) / ((re - 59) * DT))} a second` : '');
  const Wy = play(held(130, { steps: 100, go: i => ({ move: i === 60 ? [0, -1] : [0, 0], jumpPressed: i === 60 }) }));
  check("with the stick held it swings off the stick's way, and faces it", fine(Wy) && !Wy.log[60].on && near(Wy.log[60].vy, -RUN, 1e-6) && near(Wy.log[60].vx, 0) && near(Wy.log[60].f, -Math.PI / 2, 1e-9) && Wy.log.slice(60).every(l => !l.on), why(Wy));
  const Br = play(held(130, { steps: 100, go: i => ({ move: i > 62 ? [-1, 0] : [0, 0], jumpPressed: i === 60 }) }));
  check('the stick brakes and steers it in its flight', fine(Br) && Br.log[75].vx < RUN - 20);
  const Of = play(held(215, { steps: 200, go: i => ({ move: [i < 40 ? 1 : 0, 0], jumpPressed: i === 60 }) }));
  check("off the rail's end it lands on the ground beyond, on its feet", fine(Of) && near(Of.log[59].x, 220) && last(Of).g && last(Of).x > 250 && Of.log.slice(60).every(l => !l.on), why(Of) || f1(last(Of).x));
  const two = () => [{ x: 100, y: 100, z: 55, x2: 160, y2: 100 }, { x: 196, y: 100, z: 55, x2: 260, y2: 100 }];
  const Tw = play({ rails: two(), at: [155, 100, HANG + .5], air: true, v: [0, 0, -5], steps: 200, go: i => ({ move: [i < 30 ? 1 : 0, 0], jumpPressed: i === 40 }) }), c2 = when(Tw, l => l.i > 40 && l.caught);
  check('from the end of one rail it swings over to the next', fine(Tw) && Tw.log[39].which === Tw.hero.rails[0] && c2 > 0 && Tw.log[c2].which === Tw.hero.rails[1] && Tw.log.slice(41, c2).every(l => !l.g), why(Tw) || `caught at ${c2}`);
  const Dr = play(held(130, { steps: 120, o: { hurtAt: 72 }, go: i => ({ crouch: i >= 60 }) }));
  check('a crouch press lets go: it drops straight down and lands', fine(Dr) && Dr.log[59].on && !Dr.log[60].on && Dr.log.slice(60).every(l => !l.on && near(l.x, 130) && l.vx === 0) && last(Dr).g && !Dr.hero.hurt, why(Dr));
  const Hc = play({ at: [130, 100, 0], steps: 200, go: (i, h) => ({ crouch: i > 5, jumpPressed: i === 2, jump: true }) });
  check('a crouch held as it takes hold is no press', fine(Hc) && last(Hc).on, why(Hc) || `let go at ${when(Hc, l => l.i > 20 && !l.on)}`);
  const Pd = play(held(130, { steps: 100, view: E.VIEWS.brawler, go: i => pad([0, 0], { crouch: i === 60 }) }));
  check("a pad's crouch press lets go too, and its jump press swings off", fine(Pd) && Pd.log[59].on && !Pd.log[60].on && fine(play(held(130, { steps: 100, view: E.VIEWS.brawler, go: i => pad([0, 0], { jump: i === 60 }), each: (l, h) => { if (l.i === 60 && !(l.vx > 80)) throw new Error('no swing'); } }))));
  // just after it let go
  const Ag = play(held(130, { steps: 140, go: i => ({ crouch: i === 60 }), each: (l, h) => { if (l.i === 61) { h.z = HANG + .4; h.vz = -1; } } }));
  check('it catches none just after it let go, though its hands are at the rail', fine(Ag) && Ag.log.slice(60).every(l => !l.on));
  // the floor that comes up
  const rise = lane('..........PPPPPPPPPPPP'), Fl = play({ map: rise, rails: [{ x: 100, y: 100, z: 60 + REACH, x2: 220, y2: 100 }], at: [120, 100, 60.5], air: true, v: [0, 0, -5], steps: 300, go: () => ({ move: [1, 0] }) }), st = when(Fl, l => l.g);
  check('where the floor comes up to its feet it stands on it and walks on', fine(Fl) && Fl.log[5].on && st > 0 && near(Fl.log[st].z, 60) && Fl.log[st].x > 155 && Fl.log.slice(st).every(l => !l.on && l.g) && last(Fl).x > Fl.log[st].x + 20, why(Fl) || `stood at ${st}`);
  const Lo = play({ rails: [{ x: 100, y: 100, z: 60, x2: 200, y2: 100, z2: 30 }], at: [110, 100, 24.5], air: true, v: [0, 0, -5], steps: 400, go: () => ({ move: [1, 0] }) }), sd = when(Lo, l => l.g);
  check('down a rail that slopes to the floor it ends on its feet', fine(Lo) && Lo.log[5].on && sd > 0 && Lo.log[sd].z === 0 && !last(Lo).on && Lo.log[sd - 1].z <= 3 + 1e-9, why(Lo) || `stood at ${sd}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. a rail that moves');
{
  const Mv = play(held(130, { steps: 240, go: (i, h, Q) => { if (i >= 20) { Q.rail.x += .25; Q.rail.x2 += .25; Q.rail.y += .1; Q.rail.y2 += .1; Q.rail.z += .05; } return {}; } }));
  check('a rail the game moves takes it along: across the ground and up', fine(Mv) && last(Mv).on && near(last(Mv).x, 130 + .25 * 220, .01) && near(last(Mv).y, 100 + .1 * 220, .01) && near(last(Mv).z, HANG + .05 * 219, .1) && Mv.log.slice(2).every(l => l.off < 1e-9), why(Mv) || `(${f1(last(Mv).x)}, ${f1(last(Mv).y)}, ${f1(last(Mv).z)})`);
  const Sh = play(held(200, { steps: 60, go: (i, h, Q) => { if (i === 30) Q.rail.x2 = 160; return {}; } }));
  check('a rail made shorter leaves it at its new end', fine(Sh) && last(Sh).on && near(last(Sh).x, 160));
  const wall = lane('..........#'), In = play({ map: wall, at: [130, 100, HANG + .5], air: true, v: [0, 0, -5], steps: 200, go: (i, h, Q) => { if (i >= 20) { Q.rail.x += .5; Q.rail.x2 += .5; } return {}; } }), out = when(In, l => l.i > 5 && !l.on);
  check('moved into a wall it lets go, and is in no wall', fine(In) && out > 20 && In.log[out].x < 160 && In.log.slice(out).every(l => !l.on || l.i > out + 30), why(In) || `let go at ${out}`);
  const Tk = play(held(130, { steps: 80, go: (i, h) => { if (i === 30) h.rails = []; return {}; } }));
  check('a rail taken out of the list lets go', fine(Tk) && Tk.log[29].on && !Tk.log[30].on && Tk.hero.onRail === null && last(Tk).g);
  const Nl = play(held(130, { steps: 80, go: (i, h) => { if (i === 30) h.rails = null; return {}; } }));
  check('and so does rails = null', fine(Nl) && Nl.log[29].on && !Nl.log[30].on && Nl.hero.onRail === null);
  const Gm = play(held(130, { steps: 120, go: (i, h) => { if (i === 30) h.onRail = null; return {}; } }));
  check("hero.onRail = null is the game's own way to let go: it drops and is not caught again at once", fine(Gm) && Gm.log[29].on && Gm.log.slice(30).every(l => !l.on && !l.caught) && last(Gm).g);
  const Gz = play(held(130, { steps: 120, go: (i, h, Q) => { if (i === 30) Q.rail.z = 1e9; if (i === 31) Q.rail.z = NaN; return {}; } }));
  check('a rail whose numbers stop being numbers lets go and breaks nothing', !Gz.err && Gz.nan === 0 && !last(Gz).on, why(Gz));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. with the other moves');
{
  const all = { acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true };
  const Tw = play(held(130, { steps: 120, o: all, go: (i, h, Q) => { if (i === 40) Q.r = h.twirl(); return {}; }, each: (l, h) => { l.tw = h.twirling; } }));
  check('under a rail it does not twirl', fine(Tw) && Tw.log.slice(40).every(l => !l.tw && l.on), why(Tw) || `twirl gave ${Tw.r}`);
  const Dv = play(held(130, { steps: 120, o: all, go: (i, h, Q) => { if (i === 40) Q.r = h.dive(); return {}; } }));
  check('nor dive', fine(Dv) && Dv.r === false && Dv.log.every(l => l.trick !== 'dive') && last(Dv).on);
  const Gl = play(held(130, { steps: 120, o: all, go: i => ({ jumpPressed: false, jump: true }), each: (l, h) => { l.gl = h.gliding; } }));
  check('nor glide', fine(Gl) && Gl.log.every(l => !l.gl) && last(Gl).on);
  const Tk = play(held(130, { steps: 120, o: all, go: (i, h, Q) => { if (i === 40) Q.r = h.take(new E.Body({ x: 134, y: 100, z: 20, r: 3, h: 6 }), 30); return {}; } }));
  check('nor pick up a thing', fine(Tk) && Tk.r === false && !Tk.hero.holding && last(Tk).on);
  const Sm = play(held(130, { steps: 120, o: all, go: (i, h, Q) => { if (i === 40) Q.r = h.stomp({ x: 130, y: 100, z: 0, r: 5, h: 20 }); return {}; }, each: (l, h) => { l.st = h.stomped; } }));
  check('nor stomp', fine(Sm) && Sm.r === false && Sm.log.every(l => !l.st) && last(Sm).on);
  const lip = lane('.........PPPP'), Lg = play({ map: lip, o: all, rails: [{ x: 60, y: 100, z: 88, x2: 200, y2: 100 }], at: [100, 100, 55.5], air: true, v: [0, 0, -5], steps: 300, go: () => ({ move: [1, 0] }), each: (l, h) => { l.hang = !!h.hanging; } });
  check("nor catch a ledge: its feet under a plateau's lip, it stops at the plateau's side, still under its rail", fine(Lg) && Lg.log[5].on && Lg.log.every(l => !l.hang) && last(Lg).on && last(Lg).x > 136 && last(Lg).x < 144 - 2.4, why(Lg) || `hang at ${when(Lg, l => l.hang)}, x ${f1(last(Lg).x)}`);
  const Pl = play(held(130, { steps: 300, o: Object.assign({ poles: [{ x: 160, y: 103, h: 90, r: 2 }] }, all), go: () => ({ move: [1, 0] }), each: (l, h) => { l.pole = !!h.onPole; } }));
  check('nor take hold of a pole it passes: it goes on under its rail', fine(Pl) && Pl.log.every(l => !l.pole) && last(Pl).on && last(Pl).x > 200, why(Pl) || `pole at ${when(Pl, l => l.pole)}`);
  const Pr = play({ o: Object.assign({ poles: [{ x: 160, y: 100, h: 90, r: 2 }] }, all), at: [149, 100, 30], air: true, v: [30, 0, 0], steps: 200, go: (i, h) => ({ move: [0, h.onPole ? -1 : 0] }), each: (l, h) => { l.pole = !!h.onPole; } });
  check('and on a pole it takes hold of no rail it climbs past', fine(Pr) && Pr.log[3].pole && Pr.log.every(l => !l.on) && last(Pr).pole && last(Pr).z > 40, why(Pr) || `rail at ${when(Pr, l => l.on)}`);
  // what ends it
  const end = (act, o = {}, more = {}) => play(held(130, Object.assign({ steps: 120, o: Object.assign({}, all, o), go: (i, h, R) => { if (i === 40) R.r = act(h, R); return {}; } }, more)));
  const K = end(h => h.knock({ x: h.x - 10, y: h.y }));
  check('a hit knocks it off the rail: knock is true and it flies from the blow', fine(K) && K.r === true && K.log[39].on && !K.log[40].on && K.hero.onRail === null && K.log[44].x > 130.5 && K.log.slice(40, 90).every(l => !l.on), why(K));
  const Hz = end(h => { h.inHazard = true; }), Rs = end(h => { h.respawn(); }), Hb = end(h => { h.heldBy = { x: 0, y: 0, z: 0 }; }), Pa = end(h => { h.play('roll', { dir: [1, 0] }); });
  check('so do a hazard, a respawn, being picked up and an action begun', [Hz, Rs, Hb, Pa].every(Q => !Q.err && Q.log[39].on && Q.log.slice(40, 70).every(l => !l.on)), [Hz, Rs, Hb, Pa].map(Q => Q.err ? String(Q.err).slice(0, 80) : Q.log[40].on).join(' '));
  const Rp = end(h => h.swingFrom(h.x + 30, h.y, h.z + 80), {}, { each: (l, h) => { l.sw = !!h.swinging; } });
  check('a rope taken from a rail takes it off the rail', fine(Rp) && Rp.r === true && !Rp.log[40].on && Rp.log[40].sw && Rp.log.every(l => !(l.on && l.sw)));
  // stamina
  const St = play(held(110, { rails: [{ x: 100, y: 100, z: 55, x2: 400, y2: 100 }], steps: 400, o: { staminaMax: 100, tire: { rail: 50 } }, go: () => ({ move: [1, 0] }), each: (l, h) => { l.st = h.stamina; } })), out = when(St, l => l.i > 3 && !l.on);
  check('tire.rail is stamina a second under it: going along, two seconds of it, then it lets go', fine(St) && near(out, 240, 3) && near(St.log[120].st, 50, 1), `let go at step ${out}`);
  const Sq = play(held(130, { steps: 240, o: { staminaMax: 100, tire: { rail: 50 } }, each: (l, h) => { l.st = h.stamina; } }));
  check('holding still costs a quarter of it', fine(Sq) && last(Sq).on && near(Sq.log[239].st, 100 - 50 * .25 * 2, 1), f1(Sq.log[239].st));
  const Ex = play({ at: [130, 100, 0], steps: 80, o: { staminaMax: 100, tire: { rail: 50 } }, go: (i, h) => { if (i === 0) { h.stamina = 0; h.exhausted = true; } h.exhausted = true; return { jumpPressed: i === 10, jump: true }; } });
  check('out of breath it catches none', fine(Ex) && Ex.log.every(l => !l.on) && maxOf(Ex, l => l.z) > 25);
  const S0 = play(held(130, { steps: 240, o: { staminaMax: 100 }, go: () => ({ move: [1, 0] }), each: (l, h) => { l.st = h.stamina; } }));
  check('by default a rail takes none', fine(S0) && last(S0).on && last(S0).st === 100);
  // a fall is counted from where it lets go
  const Hi = play({ rails: [{ x: 100, y: 100, z: 55 + 60, x2: 220, y2: 100 }], at: [130, 100, 200], air: true, steps: 300, o: { hurtAt: 72 }, go: i => ({ crouch: i === 150 }), each: (l, h) => { l.hurt = h.hurt; l.fell = h.fell; } });
  check('its fall is counted from where it lets go: 82 down from a rail is a long fall, the fall onto the rail was none', fine(Hi) && Hi.log[149].on && last(Hi).g && Hi.log.slice(0, 150).every(l => !l.hurt) && Hi.log.some(l => l.hurt && near(l.fell, 82, .5)), why(Hi) || `fell ${Hi.log.map(l => l.fell).filter(Boolean).join(' ')}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. the figure');
{
  // where the hands and feet are, in the world, each step
  const limbs = (l, h, Q) => { const w = k => { const q = Q.rig.worldOffset(Q.rig.J[k]); return [h.x + q[0], h.y + q[1], h.z + q[2]]; }; l.hR = w('handR'); l.hL = w('handL'); l.fR = w('footR'); l.fL = w('footL'); l.head = w('head'); l.hip = w('hipC'); };
  const C = play(held(110, { steps: 400, go: i => ({ move: [i < 60 ? 0 : 1, 0] }), each: limbs }));
  check("under a rail the rig's state is the hanging pose: swing (its sway), not in the air, no speed over the ground", fine(C) && C.log.slice(1).every(l => typeof l.rs.swing === 'number' && l.rs.air === false && l.rs.vx === 0 && l.rs.vy === 0 && l.rs.x === l.x && l.rs.z === l.z && l.rs.facing === l.f), why(C) || JSON.stringify(C.log[100].rs));
  check('swingMove in it is its pace: the speed it goes at, false held still', C.log[30].rs.swingMove === false && near(C.log[200].rs.swingMove, SPEED, .01));
  const still = C.log.slice(30, 60), go = C.log.slice(120);
  check("held still, both its hands are up at the rail: over its head, within 2 of the rail's height, side by side", still.every(l => Math.abs(l.hR[2] - 55) < 2 && Math.abs(l.hL[2] - 55) < 2 && l.hR[2] > l.head[2] && Math.abs(l.hR[0] - l.hL[0]) < 1), `hands at ${f1(still[0].hR[2])} and ${f1(still[0].hL[2])}, head ${f1(still[0].head[2])}`);
  check('its feet hang under it', still.every(l => l.fR[2] < l.hip[2] - 8 && l.fL[2] < l.hip[2] - 8 && Math.abs(l.fR[0] - l.x) < 3));
  check('going along, its hands stay at the rail (the reaching one dips under it) and near its line', go.every(l => l.hR[2] < 57 && l.hL[2] < 57 && l.hR[2] > 51 && l.hL[2] > 51 && Math.max(l.hR[2], l.hL[2]) > 54 && Math.abs(l.hR[1] - 100) < 3 && Math.abs(l.hL[1] - 100) < 3), `lowest ${f1(Math.min(...go.map(l => Math.min(l.hR[2], l.hL[2]))))}`);
  let swaps = 0, sg = 0; for (const l of go) { const d = Math.sign((l.hR[0] - l.x) - (l.hL[0] - l.x)); if (d && sg && d !== sg) swaps++; if (d) sg = d; }
  check('hand over hand: the hand ahead changes again and again', swaps >= 5, `${swaps} changes in ${go.length} steps`);
  // a hand that holds the rail stays where it is while the body passes under it
  let heldStill = 0, n = 0; for (let i = 1; i < go.length; i++) for (const k of ['hR', 'hL']) { const a = go[i - 1][k], b = go[i][k]; if (a[2] > 54.5 && b[2] > 54.5 && b[0] - go[i].x < a[0] - go[i - 1].x) { n++; if (Math.abs(b[0] - a[0]) < .12) heldStill++; } }
  check('a hand that holds the rail stays put on it as the body passes under', n > 100 && heldStill / n > .9, `${heldStill} of ${n} steps`);
  check('reaching, its hands go out ahead of it and trail behind: a few units each way', Math.max(...go.map(l => l.hR[0] - l.x)) > 3 && Math.min(...go.map(l => l.hR[0] - l.x)) < -3, `${f1(Math.min(...go.map(l => l.hR[0] - l.x)))} to ${f1(Math.max(...go.map(l => l.hR[0] - l.x)))}`);
  const Sy = play({ at: [60, 100, 0], steps: 400, go: (i, h) => h.onRail ? {} : { move: [1, 0], jumpPressed: h.x > 95 && h.onGround, jump: true }, each: limbs }), c = when(Sy, l => l.caught), after = Sy.log.slice(c + 1);
  check('caught at a run its feet swing out ahead of its hands and back, and its hands stay at the rail', fine(Sy) && c > 0 && Math.max(...after.map(l => l.fR[0] - l.x)) > 6 && Math.min(...after.map(l => l.fR[0] - l.x)) < -1 && after.slice(20).every(l => Math.abs(l.hR[2] - 55) < 2.5), why(Sy) || `feet ${f1(Math.min(...after.map(l => l.fR[0] - l.x)))} to ${f1(Math.max(...after.map(l => l.fR[0] - l.x)))}`);
  check('the sway dies down', Math.abs(last(Sy).rs.swing) < .05 && after.every(l => Math.abs(l.rs.swing) <= .9), f2(last(Sy).rs.swing));
  const Gs = play(held(130, { steps: 200, go: i => ({ move: [i >= 60 && i < 120 ? 1 : 0, 0] }) }));
  check('setting off its feet lag, stopping they swing on', fine(Gs) && minOf({ log: Gs.log.slice(60, 100) }, l => l.rs.swing) < -.05 && maxOf({ log: Gs.log.slice(120, 170) }, l => l.rs.swing) > .05, `${f2(minOf({ log: Gs.log.slice(60, 100) }, l => l.rs.swing))} then ${f2(maxOf({ log: Gs.log.slice(120, 170) }, l => l.rs.swing))}`);
  const Big = play({ rig: { size: 2 }, o: { r: 10, swingZ: 66, h: 64 }, rails: [{ x: 100, y: 100, z: 120, x2: 220, y2: 100 }], at: [130, 100, 54.5], air: true, v: [0, 0, -5], steps: 300, go: i => ({ move: [i < 60 ? 0 : 1, 0] }), each: limbs });
  check('a figure twice the size, its swingZ twice as high, has its hands at the rail just the same', fine(Big) && Big.log[5].on && Big.log.slice(30, 60).every(l => Math.abs(l.hR[2] - 120) < 3 && Math.abs(l.hL[2] - 120) < 3), why(Big) || `hands at ${f1(Big.log[40].hR[2])}`);
  // the rig alone
  const rig = new E.Humanoid({ seed: 3 }); let xs = [], zs = [];
  for (let i = 0; i < 240; i++) { rig.update(DT, { swing: 0, swingMove: 34, air: false }); if (i > 60) { xs.push(rig.J.handR[0]); zs.push(rig.J.handR[2]); } }
  const top = Math.max(...zs); for (let i = 0; i < 120; i++) rig.update(DT, {});
  check('any game may ask its rig for it: rig.update(dt, { swing: 0, swingMove: 34 }) goes hand over hand, and without it the figure stands again', Math.max(...xs) > 3.5 && Math.min(...xs) < -3.5 && top > rig.J.head[2] + 4 && Math.min(...zs) < top - 1 && rig.J.handR[2] < rig.J.shC[2], `hand ${f1(Math.min(...xs))} to ${f1(Math.max(...xs))}; then at ${f1(rig.J.handR[2])}`);
  const back = new E.Humanoid({ seed: 3 }), fw = new E.Humanoid({ seed: 3 }); let lead = 0;
  for (let i = 0; i < 200; i++) { back.update(DT, { swing: 0, swingMove: -34, air: false }); fw.update(DT, { swing: 0, swingMove: 34, air: false }); if (i > 30 && near(back.J.handR[0], -fw.J.handR[0], 1e-6)) lead++; }
  check('a pace under 0 goes backward: the same hands, the other way', lead > 160, `${lead} of 169 steps`);
  const bar = new E.Humanoid({ seed: 3 }); let bx = [], bz = [];
  for (let i = 0; i < 240; i++) { bar.update(DT, { swing: 0, swingMove: true, air: false }); if (i > 60) { bx.push(bar.J.handR[0]); bz.push(bar.J.handR[2]); } }
  check("swingMove: true is as it was (the Platformer's bars): hands 2.5 each way, at one height but for its breath", near(Math.max(...bx), 2.5, .02) && near(Math.min(...bx), -2.5, .02) && Math.max(...bz) - Math.min(...bz) < 1, `${f2(Math.min(...bx))} to ${f2(Math.max(...bx))}`);
  check('the same holds for the other builds and a lively hero: every joint a number', ['heroic', 'chibi', 'bulky', 'skeleton'].every(b => fine(play(held(110, { steps: 500, rig: { build: b }, o: { lively: true }, go: i => ({ move: [i % 200 < 100 ? 1 : i % 200 < 150 ? 0 : -1, 0], jumpPressed: i === 450 }) })))));
}

// ---------------------------------------------------------------------------------------------------------------
// random play: a world of walls, a plateau and deep water, with rails among them: over the floor, over the water, from
// the plateau's edge, sloped, crossing one another, into a wall, one that goes back and forth, and poles beside them
const WORLD = ['########################################', '#......................................#', '#......................................#', '#.......#..............PPPP............#', '#.......#..........~~~~PPPP............#', '#..................~~~~PPPP............#', '#..................~~~~................#', '#......................................#', '#............##........................#', '#............##............~~~~~~......#', '#..........................~~~~~~......#', '#......................................#', '#......................................#', '#......................................#', '#......................................#', '########################################'];
const PARTS = ['_rlOf', '_rlIn', '_rlOff', '_rlFling', '_rlAir', '_rlStep', '_rlRig'];
const yard = () => [{ x: 100, y: 200, z: 55, x2: 200, y2: 200 }, { x: 230, y: 200, z: 58, x2: 300, y2: 200 }, { x: 150, y: 170, z: 50, x2: 150, y2: 230 }, { x: 300, y: 100, z: 93, x2: 368, y2: 100 }, { x: 432, y: 70, z: 93, x2: 520, y2: 70, z2: 60 }, { x: 420, y: 152, z: 50, x2: 540, y2: 152 }, { x: 60, y: 120, z: 52, x2: 136, y2: 60 }, { x: 190, y: 136, z: 60, x2: 240, y2: 136 }, { x: 300, y: 216, z: 45, x2: 380, y2: 216, z2: 70 }, { x: 500, y: 200, z: 55, x2: 560, y2: 200 }, { x: 90, y: 40, z: 56, x2: 135, y2: 40 }];
const grove = () => [{ x: 215, y: 200, h: 70, r: 2 }, { x: 400, y: 216, h: 90, r: 3 }];
function wander(seed, steps, o = {}, strip = false, rails = yard(), lure = yard()) {
  const r = rng(seed), map = tiles(WORLD);
  const hero = new E.Mover(Object.assign({ x: 120, y: 216, r: 5, acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true, climbAny: true, staminaMax: 100, poles: grove(), rails }, o)), rig = new E.Humanoid({ seed: 5 });
  if (strip) for (const k of PARTS) hero[k] = undefined;   // (as in a kit whose game has no rails)
  const thing = new E.Body({ x: 150, y: 216, r: 3, h: 6, friction: 6 });
  let mv = [0, 0], crouch = false, left = 0, sum = 0, bad = '', on = 0, takes = 0, swings = 0, far = 0, u0 = 0, was = null, t = 0;
  for (let i = 0; i < steps && !bad; i++) {
    if (left-- <= 0) { left = 10 + (r() * 140 | 0); const a = (r() * 8 | 0) * Math.PI / 4 + (r() < .3 ? r() - .5 : 0), m = r(); mv = m < .15 ? [0, 0] : [Math.cos(a) * (m < .3 ? .4 : 1), Math.sin(a) * (m < .3 ? .4 : 1)]; crouch = r() < .05; }
    // (drawn under a rail now and then, with a jump there, so the run is not all floor)
    const q0 = r(), L = q0 < .5 ? lure[(i / 900 | 0) % lure.length] : null, P = hero.onRail, mid = L ? [(L.x + L.x2) / 2, (L.y + L.y2) / 2] : null, nearL = mid ? Math.hypot(mid[0] - hero.x, mid[1] - hero.y) : 1e9;   // (the same input whether the rails are there or not)
    const way = P ? (() => { const dx = P.x2 - P.x, dy = P.y2 - P.y, l = Math.hypot(dx, dy) || 1, s = (i / 400 | 0) % 2 ? -1 : 1; return [dx / l * s, dy / l * s]; })() : null;
    const c = { move: P ? (r() < .8 ? way : mv) : L && (i % 900) < 500 && nearL > 6 ? [(mid[0] - hero.x) / nearL, (mid[1] - hero.y) / nearL] : mv, crouch: crouch && r() < (P ? .02 : .5), sprint: r() < .2, jumpPressed: r() < (P ? .004 : L && nearL < 30 ? .05 : .02), jump: r() < .5, twirlPressed: r() < .004 };
    t += DT; const mover = rails && rails[9]; if (mover) { mover.x = 500 + Math.sin(t * .7) * 30; mover.x2 = mover.x + 60; mover.z = 55 + Math.sin(t * .4) * 6; }
    if (r() < .001) hero.knock({ x: hero.x + r() - .5, y: hero.y + r() - .5 }, { force: 40 + r() * 60 });
    if (r() < .002) hero.take(thing, 12);
    if (hero.holding && r() < .01) hero.toss();
    if (hero.inHazard && r() < .05) hero.respawn();
    { const q = r(), q2 = r(), q3 = r(); if (q < .0004 && rails && rails.length) rails[q2 * rails.length | 0].z = 45 + q3 * 30; }
    try { hero.update(DT, map, c); if (!thing.heldBy) thing.update(DT, map); rig.update(DT, hero.rigState()); } catch (e) { bad = `step ${i}: ${String(e.stack || e).slice(0, 300)}`; break; }
    const p = hero.onRail;
    if (hero.caught && p) { takes++; u0 = railAt(p, hero.x, hero.y).u; }
    if (p) { on++; far = Math.max(far, Math.abs(railAt(p, hero.x, hero.y).u - u0)); }
    if (was && !p && hero.vz > 100) swings++; was = p;
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.stamina].every(Number.isFinite)) bad = `step ${i}: a number of the body's is none`;
    for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) bad = `step ${i}: joint ${k} is no number`; }
    if (!hero.heldBy && !hero.action && inWall(map, hero)) bad = `step ${i}: in a wall at (${f1(hero.x)}, ${f1(hero.y)}, ${f1(hero.z)})${p ? ' under a rail' : ''}`;
    if (p) {
      const q = railAt(p, hero.x, hero.y), d = Math.hypot(hero.x - q.x, hero.y - q.y);
      if (d > 1e-6) bad = `step ${i}: ${f2(d)} from its rail's line`;
      if (Math.abs(hero.z + REACH - q.z) > 1e-6) bad = `step ${i}: its hands ${f2(hero.z + REACH - q.z)} off the rail`;
      if (hero.onGround || hero.heldBy || hero.swimming || hero.hanging || hero.wall || hero.holding || hero.swinging || hero.onPole || hero.gliding || hero.trick || hero.twirling || hero.action) bad = `step ${i}: under a rail and ${hero.onGround ? 'on the ground' : hero.heldBy ? 'carried' : hero.swimming ? 'afloat' : hero.hanging ? 'on a ledge' : hero.wall ? 'on a wall' : hero.holding ? 'holding a thing' : hero.swinging ? 'on a rope' : hero.onPole ? 'on a pole' : hero.gliding ? 'gliding' : hero.trick ? 'in a ' + hero.trick : hero.twirling ? 'twirling' : 'in an action'}`;
      if (hero.vx || hero.vy || hero.vz) bad = `step ${i}: under a rail with speed`;
    }
    sum = (sum * 31 + Math.round(hero.x * 1000) + Math.round(hero.y * 1000) * 7 + Math.round(hero.z * 1000) * 3) % 2147483647;
  }
  return { bad, sum, on, takes, swings, far, hero, line: () => [hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.onGround, hero.stamina].join(' ') };
}

console.log('7. a game with no rails goes as it did');
{
  // the same random input: a body with rails named and the part left out (as the kit diet does), twice
  const A = wander(11, 15000, {}, true);
  check('with the part left out a body runs, rails named or not, and takes hold of none', !A.bad && A.on === 0 && A.hero.onRail === null, A.bad);
  const never = (() => { const r1 = wander(11, 15000, {}, true); return r1.sum === A.sum && r1.line() === A.line(); })();
  check('the same run twice', never);
  // a body with the part in and no rails: the very same run
  const B = wander(11, 15000, {}, false, null), C = wander(11, 15000, {}, false, []);
  check('a body with the part in and no rails (null, or an empty list) goes step for step with it', !B.bad && !C.bad && B.sum === A.sum && B.line() === A.line() && C.sum === A.sum && C.line() === A.line(), B.bad || C.bad || `${B.sum} ${C.sum} against ${A.sum}`);
  const Dd = wander(11, 15000);
  check('and with rails it does not: the rails are what changes the run', !Dd.bad && Dd.sum !== A.sum && Dd.on > 0, Dd.bad);
}

console.log('8. random play');
{
  const runs = [21, 22, 23].map(seed => wander(seed, 20000)), on = runs.reduce((t, R) => t + R.on, 0), tk = runs.reduce((t, R) => t + R.takes, 0), sw = runs.reduce((t, R) => t + R.swings, 0), far = Math.max(...runs.map(R => R.far));
  check('three runs of 20000 steps, every option on, rails that move and change height: no error, every number one, never in a wall, never off its rail', runs.every(R => !R.bad) && warns.length === 0, runs.map(R => R.bad).filter(Boolean)[0] || warns[0] || `${tk} holds taken, ${on} steps under a rail, ${sw} swings off`);
  check('and it did go under them: scores of holds, thousands of steps, swings off, a long way hand over hand', tk > 30 && on > 5000 && sw > 10 && far > 40, `${tk} holds, ${on} steps, ${sw} swings, ${f1(far)} along at the furthest`);
  const again = wander(21, 20000);
  check('the same seed gives the same run', again.sum === runs[0].sum && again.line() === runs[0].line());
  const st = wander(31, 20000, { tire: { rail: 30, pole: 30, climb: 20, sprint: 10 } });
  check('with stamina at stake too', !st.bad, st.bad || `${st.takes} holds`);
}

console.log(problems.length ? `\n${problems.length} FAILED:\n  ` + problems.join('\n  ') : '\nRails: all checks passed.');
process.exit(problems.length ? 1 : 0);
