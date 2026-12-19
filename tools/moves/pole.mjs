// The pole suite (engine/my-3d2dge.js, section 17o: an E.Mover climbs a pole: a post, a mast, a tree's trunk, a pipe
// hung from above), each case scripted with no browser, at the engine's own 120 steps a second.
//   The catch:
//   1. taking hold: a jump at a pole, a fall past one it moves or steers toward; where it hangs and how it faces;
//      what does not catch (out of reach, moving away, on the ground, over its top, under its foot, its hands full,
//      a glide, a dive, a slam, a pole that is none)
//   On it:
//   2. up climbs, down slides, still it stays; the floor; the foot of a hung pole; caught high it settles
//   3. left and right go round it: an intent's way, the screen's way with a pad in each view, kept while held; a
//      wall in the way
//   4. its top: over onto it, perched; the stick turns it; a leap straight up comes back down on it, a leap with
//      the stick goes that way; a crouch lowers it back; a fall onto a top perches; a top that is no perch; a top
//      the map makes solid
//   5. a jump press kicks away, a crouch press lets go; it catches no pole just after; pole to pole
//   6. a pole the game moves takes it along; into a wall, or out of the list, it lets go; onPole = null
//   Others:
//   7. on a pole it does not twirl, dive, glide, pick up or catch a ledge; what ends it (a hit, a hazard, a respawn,
//      being picked up, an action, a rope); stamina (tire.pole); the water at a pole's foot
//   8. the figure: pole in the rig's state, every joint a number, its hands and feet on the pole, hand over hand as
//      it climbs; the top's crouch; any game's rig may ask for it
//   All of it:
//   9. a game with no poles goes as it did: the same run with the part left out
//  10. random input among poles, walls, a plateau and water with every option on: no error, no number that isn't
//      one, never in a wall, never off its pole; the same seed gives the same run
// Usage: node tools/moves/pole.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const last = R => R.log[R.log.length - 1], maxOf = (R, f) => R.log.reduce((m, l) => Math.max(m, f(l)), -Infinity), minOf = (R, f) => R.log.reduce((m, l) => Math.min(m, f(l)), Infinity);
const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };

// maps of 16-unit cells: '#' a wall 48 high, 'P' a plateau 60 up, '~' deep water (blocked floor)
const TYPES = { 1: { h: 48 }, 2: { h: 60 } }, LEGEND = { '#': 1, P: 2, '~': { floor: 'water', block: true } };
const flat = (w = 40, h = 20) => new E.TileMap({ w, h });
const tiles = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const lane = (mid, n = 13, w = 40) => tiles(Array.from({ length: n }, () => mid.padEnd(w, '.')));   // every row the same: what is in the way lies right across it
// is the body's middle inside a wall that stands over its feet, or off the map?
const inWall = (map, b) => { const c = map.cell(Math.floor(b.x / map.T), Math.floor(b.y / map.T)); return c < 0 || (c > 0 && map.types[c].h > b.z + 2.01); };
// a stand-in pad: the stick as the screen shows it, and the buttons pressed this step
const pad = (m, pr = {}, dn = {}) => ({ move: () => m, map: { jump: 1, crouch: 1, sprint: 1 }, down: a => !!dn[a], pressed: a => !!pr[a] });

// the pole of most cases: at (200, 100), 90 high, 3 thick. A body 5 thick hangs 9 from its middle, and climbs until
// its feet are 22 under the top
const POLE = () => ({ x: 200, y: 100, h: 90, r: 3 }), D = 9, ZMAX = 68, CLIMB = 34, SLIDE = 80, JUMP = 220, RUN = 85;

/** a hero among poles: at [x, y, z] (air: off its feet; v: its speed); go(i, hero, R) gives the intent of step i (or a
 *  pad); each(l, hero, R) sees every step. R.log has every step: on (on a pole), top (perched), d and a (how far
 *  from the pole's middle, and at which angle) */
function play({ map = flat(), at = [100, 100, 0], air = false, o = {}, poles, v, go = () => ({}), steps = 240, each, rig: rigO, face, view }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2] || 0, r: 5, poles: poles === undefined ? [POLE()] : poles }, o)), rig = rigO === false ? null : new E.Humanoid(Object.assign({ seed: 7 }, rigO));
  if (air) hero.onGround = false; if (v) { hero.vx = v[0]; hero.vy = v[1]; hero.vz = v[2] || 0; } if (face !== undefined) hero.facing = face;
  const R = { map, hero, rig, log: [], nan: 0, err: null, wall: 0, pole: hero.poles && hero.poles[0] };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, R);
      hero.update(DT, map, c || {}, view);
      const p = hero.onPole, rs = hero.rigState(); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite)) R.nan++;
      if (rig) for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) R.nan++; }
      if (!hero.action && inWall(map, hero)) R.wall++;   // (an action, a hop down or a climb, passes through an edge)
      const l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, sp: Math.hypot(hero.vx, hero.vy), g: hero.onGround, f: hero.facing, on: !!p, top: hero.perched, caught: hero.caught, d: p ? Math.hypot(hero.x - p.x, hero.y - p.y) : -1, a: p ? Math.atan2(hero.y - p.y, hero.x - p.x) : 0, hurt: hero.hurt, fell: hero.fell, rs };
      if (each) each(l, hero, R); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && R.wall === 0 && warns.length === 0;
const why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : R.wall ? `${R.wall} steps in a wall` : warns[0] || '';
// on the pole from the first step: beside it to its west (or at dir from it), its feet at z, drifting in
const held = (z = 30, more = {}, dir = [-1, 0]) => Object.assign({ at: [200 + dir[0] * D, 100 + dir[1] * D, z], air: true, v: [-dir[0] * 20, -dir[1] * 20, 0] }, more);
// the step a thing first holds
const when = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; };

console.log('\nPoles: a mover climbs a pole (engine/my-3d2dge.js, section 17o)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. taking hold');
{
  const h0 = new E.Mover({ x: 0, y: 0 });
  check('a mover has no poles until the game names them: poles null, onPole null, not perched', h0.poles === null && h0.onPole === null && h0.perched === false);
  // a run and a jump at the pole
  const R = play({ at: [150, 100, 0], steps: 200, go: (i, h) => h.onPole ? {} : { move: [1, 0], jumpPressed: i === 40, jump: i >= 40 && i < 70 } }), c = when(R, l => l.on);
  check('a run and a jump at a pole takes hold of it: onPole is the pole', fine(R) && c > 40 && R.hero.onPole === R.pole, why(R) || `step ${c}`);
  check('caught is true on that step and on no other', c > 0 && R.log[c].caught === true && R.log.filter(l => l.caught).length === 1);
  check('it stops dead: no speed, off the ground, and there it stays', R.log.slice(c).every(l => l.vx === 0 && l.vy === 0 && l.vz === 0 && !l.g && l.on) && near(last(R).z, R.log[c].z) && R.log[c].z > 5, `z ${f1(R.log[c].z)}`);
  check("it hangs the pole's radius, its own and 1 from the pole's middle, on the side it came from, facing the pole", near(R.log[c].d, D) && near(R.log[c].x, 191) && near(R.log[c].y, 100) && near(Math.cos(R.log[c].f), 1), `d ${f2(R.log[c].d)} at (${f1(R.log[c].x)}, ${f1(R.log[c].y)})`);
  // a fall past it
  const F = play({ at: [190, 100, 80], air: true, v: [10, 0, 0], steps: 60 });
  check('a fall past a pole it moves toward takes hold', fine(F) && F.log[0].on && F.log[0].caught);
  const S = play({ at: [190, 100, 80], air: true, steps: 60, go: () => ({ move: [1, 0] }) });
  check('so does one it only steers toward', fine(S) && when(S, l => l.on) >= 0 && when(S, l => l.on) < 3);
  const N = play({ at: [190, 100, 80], air: true, steps: 200 });
  check('a fall beside a pole with no speed and no stick toward it goes by', fine(N) && N.log.every(l => !l.on) && last(N).g);
  const Aw = play({ at: [192, 100, 80], air: true, v: [-30, 0, 0], steps: 200, go: () => ({ move: [-1, 0] }) });
  check('moving away from it, it is not caught', fine(Aw) && Aw.log.every(l => !l.on));
  const Fr = play({ at: [186, 100, 80], air: true, v: [0, 30, 0], steps: 200, go: () => ({ move: [0, 1] }) });
  check('out of reach (14 from its middle), going by, it is not caught', fine(Fr) && Fr.log.every(l => !l.on));
  const Dg = play({ at: [200 - 6.4, 100 - 6.4, 60], air: true, v: [14, 14, 0], steps: 30 });
  check('from a diagonal it hangs on that side, facing the pole', fine(Dg) && Dg.log[0].on && near(Dg.log[0].a, -Math.PI * .75, .01) && near(angDiff(Dg.log[0].f, Math.PI / 4), 0, .01));
  // on the ground a pole is nothing
  const W = play({ at: [150, 100, 0], steps: 300, go: () => ({ move: [1, 0] }) });
  check('on the ground a pole is nothing: it walks through where the pole stands (the list makes nothing solid)', fine(W) && W.log.every(l => !l.on && l.g) && last(W).x > 250, `x ${f1(last(W).x)}`);
  // over its top, under its foot
  const Hi = play({ at: [191, 100, 84], air: true, v: [20, 0, 0], steps: 3 });
  check('with its feet less than 8 under the top it takes no hold of the side', fine(Hi) && !Hi.log[0].on);
  const hung = { x: 200, y: 100, z: 60, h: 50, r: 3 }, Lo = play({ poles: [hung], at: [191, 100, 50], air: true, v: [20, 0, 20], steps: 2 }), Lo2 = play({ poles: [hung], at: [191, 100, 56], air: true, v: [20, 0, 20], steps: 2 });
  check("under the foot of a pole hung over the floor it takes none; within 6 of the foot it does, and hangs at the foot", fine(Lo) && !Lo.log[0].on && fine(Lo2) && Lo2.log[0].on && near(Lo2.log[0].z, 60), `z ${f1(Lo2.log[0].z)}`);
  // hands full, gliding, diving, slamming
  const crate = new E.Body({ x: 160, y: 100, r: 3, h: 6 });
  const Hf = play({ at: [152, 100, 0], o: { grab: true }, steps: 300, go: (i, h, Q) => { if (i === 0) Q.took = h.take(crate, 12); return i < 30 ? {} : { move: [1, 0], jumpPressed: i === 60, jump: i >= 60 && i < 90 }; } });
  check('with its hands full it catches none', fine(Hf) && Hf.took === true && !!Hf.hero.holding && Hf.log.every(l => !l.on) && last(Hf).x > 215);
  const Gl = play({ at: [150, 100, 100], air: true, o: { glide: true }, steps: 200, go: i => ({ move: [1, 0], jumpPressed: i === 2 }), each: (l, h) => { l.gl = h.gliding; } });
  check('in a glide it goes by', fine(Gl) && Gl.log.some(l => l.gl) && Gl.log.filter(l => l.gl).every(l => !l.on) && Gl.log.some(l => l.gl && l.x > 215), `glided ${Gl.log.filter(l => l.gl).length} steps`);
  const Dv = play({ at: [140, 100, 0], o: { acrobatics: true }, steps: 200, go: (i, h, Q) => { if (i === 22) Q.r = h.dive(); return i >= 22 ? {} : { move: [1, 0], jumpPressed: i === 10, jump: i >= 10 }; }, each: (l, h) => { l.t = h.trick; } });
  check('a dive goes by too', fine(Dv) && Dv.r === true && Dv.log.filter(l => l.t === 'dive' || l.t === 'slide').every(l => !l.on) && Dv.log.some(l => l.t === 'dive' && l.x > 195), `dove ${Dv.log.filter(l => l.t === 'dive').length} steps`);
  // what is no pole
  const bad = [null, {}, { x: 200, y: 100 }, { x: 200, y: 100, h: 0 }, { x: NaN, y: 100, h: 50 }, { x: 200, y: 100, h: -4 }, { x: 200, y: 100, h: 'tall' }, 7];
  const B = play({ poles: bad, at: [191, 100, 30], air: true, v: [20, 0, 0], steps: 100 });
  check('what is no pole (no height, no place, not an object) is passed over, with no error', fine(B) && B.log.every(l => !l.on) && last(B).g, why(B));
  const two = [{ x: 200, y: 100, h: 0 }, POLE()], T2 = play({ poles: two, at: [191, 100, 30], air: true, v: [20, 0, 0], steps: 5 });
  check('and the real one after it in the list is caught', fine(T2) && T2.log[0].on && T2.hero.onPole === two[1]);
  const J3 = play({ at: [150, 100, 0], o: { acrobatics: true }, steps: 400, go: (i, h) => h.onPole ? {} : { move: [1, 0], jumpPressed: h.onGround && i > 5, jump: true }, each: (l, h) => { l.n = h.jumpN; l.t = h.trick; } }), cj = when(J3, l => l.on);
  check('caught out of a jump chain, the chain and its trick are over', fine(J3) && cj > 0 && J3.log[cj].n === 0 && !J3.log[cj].t, `step ${cj}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. on it: up, down, still');
{
  const U = play(held(20, { steps: 121, go: () => ({ move: [0, -1] }) }));
  check('up climbs at climbSpeed: 34 in a second', fine(U) && U.log.every(l => l.on) && near(U.log[120].z - U.log[0].z, CLIMB, .01), f2(U.log[120].z - U.log[0].z));
  check('straight up: where it hangs and how it faces do not change', U.log.every(l => near(l.x, U.log[0].x) && near(l.y, U.log[0].y) && near(l.f, U.log[0].f)) && near(U.log[0].x, 191, .01));
  const Dn = play(held(60, { steps: 31, go: () => ({ move: [0, 1] }) }));
  check('down slides at poleSlide: 80 a second', fine(Dn) && near(Dn.log[0].z - Dn.log[30].z, SLIDE / 4, .01), f2(Dn.log[0].z - Dn.log[30].z));
  const Ds = play(held(60, { steps: 31, o: { poleSlide: 20, climbSpeed: 60 }, go: i => ({ move: [0, i < 15 ? 1 : -1] }) }));
  check('poleSlide and climbSpeed set the two speeds', fine(Ds) && near(Ds.log[0].z - Ds.log[14].z, 20 * 14 / 120, .01) && near(Ds.log[30].z - Ds.log[14].z, 60 * 16 / 120, .01));
  const St = play(held(40, { steps: 360 }));
  check('with the stick at rest it stays where it is, three seconds on', fine(St) && St.log.every(l => l.on && near(l.z, St.log[0].z) && near(l.x, 191)) && near(St.log[0].z, 40, .06));
  const Hf = play(held(20, { steps: 121, go: () => ({ move: [0, -.5] }) }));
  check('half the stick climbs at half the speed', fine(Hf) && near(Hf.log[120].z - Hf.log[0].z, CLIMB / 2, .01));
  // the floor
  const Fl = play(held(40, { steps: 200, go: (i, h) => h.onPole ? { move: [0, 1] } : {} })), g = when(Fl, l => l.g);
  check('at the floor it stands: off the pole, on the ground, unhurt', fine(Fl) && g > 0 && !Fl.log[g].on && near(Fl.log[g].z, 0) && Fl.log.every(l => !l.hurt && !l.fell) && near(g, 60, 3), `step ${g}`);
  const Wk = play(held(40, { steps: 400, go: (i, h) => h.onPole ? { move: [0, 1] } : { move: [-1, 0] } }));
  check('and walks away from it as ever', fine(Wk) && last(Wk).g && last(Wk).x < 120 && !last(Wk).on);
  const Stay = play(held(40, { steps: 400, go: (i, h) => ({ move: [0, 1] }) }));
  check('down held on at the floor does not take hold again: it stands', fine(Stay) && Stay.log.slice(when(Stay, l => l.g)).every(l => l.g && !l.on));
  // a hung pole
  const hung = { x: 200, y: 100, z: 60, h: 50, r: 3 }, Hg = play(held(80, { poles: [hung], steps: 300, go: (i, h) => h.onPole ? { move: [0, 1] } : {} })), off = when(Hg, l => !l.on), ld = when(Hg, l => l.g);
  check("off the foot of a pole hung over the floor it drops, from the foot's height", fine(Hg) && off > 0 && near(Hg.log[off].z, 60, 1.5) && !Hg.log[off].g && ld > off && near(Hg.log[ld].fell, 60, 1.5), off > 0 && ld > 0 ? `off at ${f1(Hg.log[off].z)}, fell ${f1(Hg.log[ld].fell)}` : 'never');
  // caught high
  const Hh = play(held(80, { steps: 120 }));
  check('caught with its hands over the top, it settles until its feet are 22 under it', fine(Hh) && Hh.log[0].on && near(Hh.log[0].z, 80, .6) && near(last(Hh).z, ZMAX) && Hh.log.every((l, i) => i === 0 || l.z <= Hh.log[i - 1].z + 1e-9));
  const Sf = play(held(40, { steps: 600, go: i => ({ move: [0, i < 300 ? -1 : 1] }), each: (l, h) => { l.safe = h.lastSafe && h.lastSafe.x; } }));
  check('a pole is no safe spot: lastSafe is not set from it', fine(Sf) && Sf.log.filter(l => l.on).every(l => l.safe === null || l.safe === undefined));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. round it');
{
  const R = play(held(40, { steps: 121, go: () => ({ move: [1, 0] }) }));
  check("an intent's move[0] takes it round the pole at poleTurn: 3 radians in a second", fine(R) && R.log.every(l => l.on) && near(Math.abs(angDiff(R.log[0].a, R.log[60].a)) + Math.abs(angDiff(R.log[60].a, R.log[120].a)), 3, .01));
  check('at the same distance and the same height, facing the pole all the way', R.log.every(l => near(l.d, D, 1e-6) && near(l.z, R.log[0].z) && near(angDiff(l.f, l.a + Math.PI), 0, 1e-6)));
  const L = play(held(40, { steps: 61, go: () => ({ move: [-1, 0] }) }));
  check('move[0] the other way goes the other way round', fine(L) && Math.sign(angDiff(L.log[0].a, L.log[30].a)) === -Math.sign(angDiff(R.log[0].a, R.log[30].a)));
  const T = play(held(40, { steps: 121, o: { poleTurn: 1 }, go: () => ({ move: [1, 0] }) }));
  check('poleTurn sets the speed', fine(T) && near(Math.abs(angDiff(T.log[0].a, T.log[120].a)), 1, .01));
  const Dg = play(held(30, { steps: 121, go: () => ({ move: [.8, -.8] }) }));
  check('a diagonal climbs and turns at once', fine(Dg) && Dg.log[120].z > 50 && Math.abs(angDiff(Dg.log[0].a, Dg.log[120].a)) > 2);
  // a pad: the way that goes right on the screen
  let okScr = true, okKeep = true, worst = '';
  for (const vn of ['topdown', 'iso', 'brawler']) for (const from of [[0, -1], [0, 1], [.7, .7], [-.7, -.7], [-.3, -.95]]) for (const sd of [1, -1]) {   // (not from where the pole's rim is furthest left or right on the screen: there both ways lead back)
    const view = E.VIEWS[vn], Q = play(held(40, { steps: 420, view, rig: false, go: i => pad(i === 0 ? [0, 0] : [sd, 0]), each: (l, h) => { l.sx = view.p(h.x, h.y, h.z)[0]; } }, from));
    const dx = Q.log[3].sx - Q.log[0].sx; let flips = 0, sg = 0;
    for (let i = 2; i < Q.log.length; i++) { const d = Math.sign(angDiff(Q.log[i - 1].a, Q.log[i].a)); if (d && sg && d !== sg) flips++; if (d) sg = d; }
    if (!fine(Q) || !(dx * sd > 0)) { okScr = false; worst = `${vn} from ${from} stick ${sd}: ${dx.toFixed(4)}`; }
    if (flips || Math.abs(angDiff(Q.log[1].a, Q.log[60].a)) < 1) okKeep = false;
  }
  check('with a pad, right on the stick goes the way that is right on the screen as the turn starts, in each view and from each side', okScr, worst);
  check('and the way is kept while the stick is held, all the way round', okKeep);
  const view = E.VIEWS.topdown, Re = play(held(40, { steps: 400, view, go: i => pad(i < 5 ? [0, 0] : i < 150 ? [1, 0] : i < 160 ? [0, 0] : [1, 0]), each: (l, h) => { l.sx = view.p(h.x, h.y, h.z)[0]; } }, [0, -1]));
  check('let go and pressed again, it picks the way anew from where it now hangs', fine(Re) && Re.log[20].sx > Re.log[5].sx && Re.log[175].sx > Re.log[160].sx, `${f2(Re.log[175].sx - Re.log[160].sx)}`);
  const Up = play(held(40, { steps: 61, view: E.VIEWS.brawler, go: i => pad([0, i < 30 ? -1 : 1]) }));
  check('with a pad, up the screen climbs and down slides', fine(Up) && Up.log[29].z > Up.log[0].z + 7 && Up.log[60].z < Up.log[29].z - 15);
  // a wall in the way: the pole a body's width from a wall to its east
  const wl = lane('.............#'), wp = { x: 13 * 16 - 7, y: 100, h: 40, r: 2 }, Wl = play({ map: wl, poles: [wp], at: [wp.x - 8, 100, 20], air: true, v: [20, 0, 0], steps: 400, go: () => ({ move: [1, 0] }) });
  check('a wall in the way stops the turn: it goes round as far as the wall and no further, never in it', fine(Wl) && Wl.log[0].on && last(Wl).on && near(Math.abs(angDiff(Wl.log[0].a, last(Wl).a)), Math.PI - Math.acos(4.5 / 8), .05) && near(Wl.log[300].a, last(Wl).a), why(Wl) || `turned ${f2(Math.abs(angDiff(Wl.log[0].a, last(Wl).a)))}`);
  const Ct = play({ map: wl, poles: [wp], at: [wp.x + 3, 88, 20], air: true, v: [0, 30, 0], steps: 30, go: () => ({ move: [0, 1] }) });
  check('and it takes no hold where the hang would be in a wall', !Ct.err && Ct.log.every(l => !l.on || !inWall(wl, l)));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. its top');
{
  const M = play(held(50, { steps: 300, go: () => ({ move: [0, -1] }) })), t0 = when(M, l => near(l.z, ZMAX)), t1 = when(M, l => l.top);
  check('up held at the top takes it over onto it: perched a third of a second on', fine(M) && t0 > 0 && t1 > t0 && near((t1 - t0) * DT, .34, .03) && M.hero.perched === true, `${f2((t1 - t0) * DT)} s`);
  check("perched it is on the pole's middle, its feet at the top, on the pole and off the ground", near(last(M).x, 200) && near(last(M).y, 100) && near(last(M).z, 90) && last(M).on && !last(M).g && last(M).d < 1e-9);
  check('on the way over it goes up beside the pole, then in over it: never above the top, never further out', M.log.slice(t0, t1 + 1).every((l, i, a) => l.z <= 90 + 1e-9 && l.d <= D + 1e-9 && (i === 0 || (l.z >= a[i - 1].z - 1e-9 && l.d <= a[i - 1].d + 1e-9))));
  check('the figure pulls up, then crouches; on the top it crouches with its arms out', M.log[t0 + 5].rs.hang === true && M.log[t0 + 5].rs.hangZ > 0 && M.log[t1 - 3].rs.crouch === true && last(M).rs.crouch === true && last(M).rs.balance === true && last(M).rs.air === false);
  const NP = play(held(50, { poles: [Object.assign(POLE(), { perch: false })], steps: 300, go: () => ({ move: [0, -1] }) }));
  check('perch: false is a top that is none: it climbs until its hands are at the top and stays there', fine(NP) && near(last(NP).z, ZMAX) && NP.log.every(l => l.on && !l.top) && NP.hero.perched === false);
  // perched: the stick turns it
  const top = (go, more = {}) => play(Object.assign({ at: [200, 100, 91], air: true, steps: 300, go }, more));
  const Tn = top(i => ({ move: [0, 1] }), { steps: 60, face: 0 });
  check('a fall onto a top perches: caught, at the top, at rest', fine(Tn) && Tn.log[0].top && Tn.log[0].caught && near(Tn.log[0].z, 90) && Tn.log[0].vz === 0);
  check('on the top the stick turns it where it stands', Tn.log.every(l => l.top && near(l.x, 200) && near(l.y, 100)) && near(last(Tn).f, Math.PI / 2, .01));
  // the leap
  const Lu = top(i => ({ jumpPressed: i === 30, jump: i >= 30 && i < 60 }), { steps: 200 }), back = Lu.log.findIndex((l, i) => i > 32 && l.top);
  check('a jump press leaps: 1.2 of a jump, straight up with the stick at rest', fine(Lu) && !Lu.log[30].on && near(Lu.log[30].vz, JUMP * 1.2, 8) && Lu.log[31].sp === 0, `vz ${f1(Lu.log[30].vz)}`);
  check('and comes back down onto the perch, caught again, unhurt', back > 60 && Lu.log[back].caught && near(Lu.log[back].z, 90) && Lu.log.every(l => !l.hurt) && maxOf(Lu, l => l.z) > 125, `step ${back}, up to ${f1(maxOf(Lu, l => l.z))}`);
  const Le = top(i => ({ move: [1, 0], jumpPressed: i === 30, jump: i >= 30 && i < 60 }), { steps: 300 }), ld = when(Le, l => l.g);
  check("with the stick it leaps that way at a run and lands away from the pole", fine(Le) && near(Le.log[30].vx, RUN, 5) && near(Le.log[30].f, 0, .01) && ld > 0 && Le.log[ld].x > 250 && !last(Le).on, `landed at x ${f1(last(Le).x)}`);
  check("that fall is counted from the leap's top", ld > 0 && near(Le.log[ld].fell, maxOf(Le, l => l.z), 1.5), ld > 0 ? `fell ${f1(Le.log[ld].fell)}` : '');
  const Lp = top(i => ({ jumpPressed: i === 30 }), { steps: 40, o: { poleLeap: .5 } });
  check('poleLeap sets the leap', fine(Lp) && near(Lp.log[30].vz, JUMP * .5, 8));
  // back down
  const Lw = top(i => ({ crouch: i >= 30 && i < 40 }), { steps: 200, face: 0 }), dn = Lw.log.findIndex((l, i) => i > 30 && l.on && !l.top && near(l.z, ZMAX));
  check('a crouch press lowers it back onto the pole behind it: its feet 22 under the top, facing as it faced', fine(Lw) && dn > 30 && near(last(Lw).z, ZMAX) && near(last(Lw).d, D) && near(last(Lw).x, 191) && near(Math.cos(last(Lw).f), 1) && last(Lw).on && !last(Lw).top, `step ${dn}`);
  const Ag = top(i => ({ crouch: i >= 30 && i < 40, move: i > 150 ? [0, -1] : [0, 0] }), { steps: 300 });
  check('and up takes it over again', fine(Ag) && last(Ag).top);
  // falls onto and past tops
  const High = top(() => ({}), { at: [201, 101, 300], steps: 200 }), hit = when(High, l => l.top);
  check('a long fall onto a top perches unhurt', fine(High) && hit > 0 && High.log.every(l => !l.hurt && !l.g) && near(last(High).z, 90));
  const Rise = play({ at: [200, 100, 0], steps: 30, go: i => ({ jumpPressed: i === 2, jump: true }), poles: [{ x: 200, y: 100, h: 20, r: 3 }] });
  check('going up past a top is no perch', fine(Rise) && Rise.log.slice(0, 16).every(l => !l.top));
  const Miss = top(() => ({}), { at: [207, 100, 120], steps: 200 });
  check('7 from its middle misses the top', fine(Miss) && Miss.log.every(l => !l.top) && last(Miss).g);
  const NoP = top(() => ({}), { at: [200, 100, 120], steps: 200, poles: [Object.assign(POLE(), { perch: false })] });
  check('a top that is no perch is fallen past', fine(NoP) && NoP.log.every(l => !l.top));
  const Bl = play({ map: lane('...........#'), poles: [{ x: 11 * 16 - 7, y: 100, h: 40, r: 2 }], at: [11 * 16 - 7, 100, 41], air: true, steps: 200, face: Math.PI, go: i => ({ crouch: i >= 30 && i < 40 }) });
  check('with a wall behind it a crouch press does not lower it', fine(Bl) && Bl.log[0].top && last(Bl).top, why(Bl));
  // a top the map makes solid: a wall's cell as the trunk
  const col = tiles(Array.from({ length: 13 }, (_, r) => (r === 6 ? '.............#' : '').padEnd(40, '.'))), trunk = { x: 13 * 16 + 8, y: 6 * 16 + 8, h: 48, r: 8 };
  const Sol = play({ map: col, poles: [trunk], at: [trunk.x - 15, trunk.y, 10], air: true, v: [20, 0, 0], steps: 400, go: (i, h) => h.onPole ? { move: [0, -1] } : {} }), up = when(Sol, l => l.g);
  check('a top the map makes solid is ground: up the trunk and over, it stands on it, off the pole', !Sol.err && Sol.nan === 0 && Sol.log[0].on && up > 0 && near(Sol.log[up].z, 48) && !last(Sol).on && last(Sol).g && Sol.log.every(l => !l.top), why(Sol) || `stood at step ${up}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. kicking away, letting go');
{
  const K = play(held(40, { steps: 200, go: i => ({ jumpPressed: i === 30, jump: i >= 30 && i < 50 }) })), ld = when(K, l => l.g);
  check('a jump press kicks away: straight off the pole at a run, up at .85 of a jump, facing the way it goes', fine(K) && !K.log[30].on && near(K.log[30].vx, -RUN, 5) && near(K.log[30].vy, 0, 1e-6) && near(K.log[30].vz, JUMP * .85, 8) && near(Math.abs(K.log[30].f), Math.PI, .01), `v ${f1(K.log[30].vx)}, ${f1(K.log[30].vz)}`);
  check('and lands clear of it, unhurt', ld > 30 && K.log[ld].x < 150 && K.log.every(l => !l.hurt), `x ${f1(last(K).x)}`);
  const Ks = play(held(40, { steps: 60, go: i => ({ move: i >= 30 ? [-.6, .8] : [0, 0], jumpPressed: i === 30 }) }));
  check("with the stick pointing away at all it kicks the stick's way", fine(Ks) && near(Ks.log[30].vx, -RUN * .6, 5) && near(Ks.log[30].vy, RUN * .8, 5));
  const Kt = play(held(40, { steps: 60, go: i => ({ move: i >= 30 ? [1, 0] : [0, 0], jumpPressed: i === 30 }) }));
  check('with the stick toward the pole it kicks straight off all the same', fine(Kt) && near(Kt.log[30].vx, -RUN, 5) && !Kt.log[30].on);
  const Bk = play(held(40, { steps: 300, go: i => ({ move: i > 30 ? [1, 0] : [0, 0], jumpPressed: i === 30, jump: i >= 30 && i < 60 }) })), again = Bk.log.findIndex((l, i) => i > 30 && l.on);
  check('it catches no pole for the third of a second after; steered back, it takes hold again after that', fine(Bk) && again > 30 + 36 && Bk.log.slice(31, 31 + 35).every(l => !l.on), `again at step ${again}`);
  // pole to pole
  const far = { x: 150, y: 100, h: 90, r: 3 }, PP = play(held(40, { poles: [POLE(), far], steps: 200, go: i => ({ jumpPressed: i === 30, jump: i >= 30 && i < 60 }) })), c2 = PP.log.findIndex((l, i) => i > 30 && l.on);
  check('pole to pole: a kick away toward another pole 50 off takes hold of that one, higher than it left', fine(PP) && c2 > 30 && PP.hero.onPole === far && near(PP.log[c2].d, D) && PP.log[c2].z > 40, c2 > 0 ? `step ${c2} at z ${f1(PP.log[c2].z)}` : 'never');
  // letting go
  const Lg = play(held(60, { steps: 200, go: i => ({ crouch: i === 30 }) })), ldg = when(Lg, l => l.g);
  check('a crouch press lets go: it drops straight down beside the pole', fine(Lg) && !Lg.log[30].on && Lg.log[31].sp === 0 && ldg > 30 && near(Lg.log[ldg].x, 191) && near(Lg.log[ldg].fell, 60, 1.5), `fell ${f1(ldg > 0 ? Lg.log[ldg].fell : 0)}`);
  const Ls = play(held(60, { steps: 200, o: { acrobatics: true }, go: i => ({ crouch: i >= 30 && i < 45 }), each: (l, h) => { l.trick = h.trick; } }));   // (a button is down for longer than a step)
  check('with the jumps on, the crouch that lets go, still held down after, is no slam', fine(Ls) && !Ls.log[30].on && Ls.log.every(l => l.trick !== 'slam') && last(Ls).g, `tricks: ${[...new Set(Ls.log.map(l => l.trick).filter(Boolean))].join(', ') || 'none'}`);
  const Lh = play({ at: [150, 100, 0], steps: 200, go: (i, h) => ({ move: h.onPole ? [0, 0] : [1, 0], jumpPressed: i === 40, jump: i >= 40 && i < 70, crouch: i > 45 }) });
  check('a crouch held as it takes hold is no press: it holds on', fine(Lh) && when(Lh, l => l.on) > 45 && last(Lh).on);
  const Lp = play(held(60, { steps: 60, view: E.VIEWS.brawler, go: i => pad([0, 0], { crouch: i === 30 }) }));
  check("a pad's crouch press lets go too, and leaves it standing tall", fine(Lp) && Lp.log[29].on && !Lp.log[30].on && Lp.hero.crouch === false);
  const Kp = play(held(40, { steps: 60, view: E.VIEWS.brawler, go: i => pad([0, 0], { jump: i === 30 }) }));
  check("a pad's jump press kicks away", fine(Kp) && Kp.log[29].on && !Kp.log[30].on && near(Kp.log[30].vx, -RUN, 5));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. a pole that moves');
{
  const Mv = play(held(40, { steps: 240, go: (i, h, R) => { R.pole.x = 200 + Math.sin(i / 40) * 30; R.pole.y = 100 + i * .1; return {}; } }));
  check('a pole the game moves takes it along, at the same hold', fine(Mv) && Mv.log.every(l => l.on && near(l.d, D, 1e-6) && near(l.z, Mv.log[0].z)) && near(last(Mv).y, 100 + 239 * .1) && maxOf(Mv, l => l.x) > 215);
  const Up = play(held(40, { steps: 120, go: (i, h, R) => { R.pole.z = i * .5; return {}; } }));
  check('one that rises lifts it', fine(Up) && near(last(Up).z, Up.log[0].z + 119 * .5, .01) && last(Up).on);
  const wl = lane('...............#'), Wm = play(held(20, { map: wl, steps: 240, go: (i, h, R) => { R.pole.x = 200 + i * .5; return {}; } })), off = when(Wm, l => !l.on);
  check('moved on through a wall, the pole leaves it behind: it lets go at the wall, never in it', fine(Wm) && off > 0 && Wm.log.every(l => l.x < 15 * 16 - 2.4) && near(last(Wm).x, 15 * 16 - 5, .01) && last(Wm).g, why(Wm) || `let go at step ${off}, furthest ${f1(maxOf(Wm, l => l.x))}`);
  const Out = play(held(40, { steps: 60, go: (i, h) => { if (i === 30) h.poles = []; return {}; } }));
  check('a pole taken out of the list lets go', fine(Out) && Out.log[29].on && !Out.log[30].on && Out.hero.onPole === null);
  const Nul = play(held(40, { steps: 60, go: (i, h) => { if (i === 30) h.poles = null; return {}; } }));
  check('so does poles = null', fine(Nul) && Nul.log[29].on && !Nul.log[30].on);
  const Sh = play(held(40, { steps: 60, go: (i, h, R) => { if (i === 30) R.pole.h = 0; return {}; } }));
  check('and a pole that is one no longer', fine(Sh) && Sh.log[29].on && !Sh.log[30].on);
  const Own = play(held(40, { steps: 200, go: (i, h) => { if (i === 30) h.onPole = null; return {}; } }));
  check("hero.onPole = null is the game's own way to make it let go: it falls", fine(Own) && !Own.log[30].on && last(Own).g && near(last(Own).fell || Own.log.find(l => l.g).fell, 40, 1.5));
  const Shr = play(held(60, { steps: 120, go: (i, h, R) => { if (i === 30) R.pole.h = 50; return {}; } }));
  check('a pole made shorter brings it down to hang under the new top', fine(Shr) && last(Shr).on && near(last(Shr).z, 28));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('7. with the other moves; what ends it');
{
  const all = { acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true, climbAny: true };
  const Tw = play(held(40, { o: all, steps: 120, go: i => ({ twirlPressed: i === 30, jump: i > 60 }), each: (l, h) => { l.tw = h.twirled || h.twirling; l.gl = h.gliding; l.t = h.trick; } }));
  check('on a pole it does not twirl or glide, and is in no trick', fine(Tw) && Tw.log.every(l => l.on && !l.tw && !l.gl && !l.t), why(Tw));
  const crate = new E.Body({ x: 186, y: 100, z: 36, r: 3, h: 6 });
  const Dv = play(held(40, { o: all, steps: 60, go: (i, h, R) => { if (i === 30) R.r = [h.dive(), h.take(crate, 12), h.dodge([1, 0]), h.stomp(crate)]; return {}; } }));
  check('dive, take, dodge and stomp are refused there', fine(Dv) && Dv.r && !Dv.r[0] && !Dv.r[1] && !Dv.r[2] && !Dv.r[3] && last(Dv).on, JSON.stringify(Dv.r));
  // a pole beside a ledge: it stays on the pole
  const lg = lane('..........P'), lp = { x: 10 * 16 - 9, y: 100, h: 90, r: 2 }, Lg = play({ map: lg, o: all, poles: [lp], at: [lp.x - 8, 100, 30], air: true, v: [20, 0, 0], steps: 300, go: () => ({ move: [0, -1] }), each: (l, h) => { l.hang = !!h.hanging; l.w = !!h.wall; } });
  check('climbing past a lip it catches no ledge and climbs no wall: it stays on the pole', fine(Lg) && Lg.log[0].on && Lg.log.every(l => l.on && !l.hang && !l.w) && last(Lg).top, why(Lg));
  // what ends it
  const end = (act, o = {}, more = {}) => play(held(40, Object.assign({ steps: 120, o: Object.assign({}, all, o), go: (i, h, R) => { if (i === 40) R.r = act(h, R); return {}; } }, more)));
  const K = end(h => h.knock({ x: h.x - 10, y: h.y }));
  check('a hit knocks it off the pole: knock is true and it flies from the blow', fine(K) && K.r === true && K.log[39].on && !K.log[40].on && K.hero.onPole === null && K.log[42].x > 191.5, why(K));
  const Hz = end(h => { h.inHazard = true; }), Rs = end(h => { h.respawn(); }), Hb = end(h => { h.heldBy = { x: 0, y: 0, z: 0 }; }), Pl = end(h => { h.play('roll', { dir: [1, 0] }); });
  check('so do a hazard, a respawn, being picked up and an action begun', [Hz, Rs, Hb, Pl].every(Q => !Q.err && Q.log[39].on && !Q.log[40].on && Q.hero.onPole === null), [Hz, Rs, Hb, Pl].map(Q => Q.err ? String(Q.err).slice(0, 80) : Q.log[40].on).join(' '));
  const Rp = end(h => h.swingFrom(h.x - 30, h.y, h.z + 80), {}, { each: (l, h) => { l.sw = !!h.swinging; } });
  check('a rope taken from a pole takes it off the pole', fine(Rp) && Rp.r === true && !Rp.log[40].on && Rp.log[40].sw && Rp.log.every(l => !(l.on && l.sw)));
  const Pt = end(h => h.knock({ x: h.x - 10, y: h.y }), {}, { at: [200, 100, 91], v: [0, 0, 0] });
  check('a hit knocks it off its perch too', fine(Pt) && Pt.log[39].top && !Pt.log[40].on && !Pt.hero.perched);
  // stamina
  const St = play(held(20, { poles: [{ x: 200, y: 100, h: 300, r: 3 }], steps: 400, o: { staminaMax: 100, tire: { pole: 50 } }, go: () => ({ move: [0, -1] }), each: (l, h) => { l.st = h.stamina; } })), out = when(St, l => !l.on);
  check('tire.pole is stamina a second on its side: climbing, two seconds of it, then it lets go', fine(St) && near(out, 240, 3) && near(St.log[119].st, 50, 1), `let go at step ${out}`);
  const Sq = play(held(20, { steps: 240, o: { staminaMax: 100, tire: { pole: 50 } }, each: (l, h) => { l.st = h.stamina; } }));
  check('holding still costs a quarter of it', fine(Sq) && last(Sq).on && near(Sq.log[239].st, 100 - 50 * .25 * 2, 1), f1(Sq.log[239].st));
  const Ex = play({ at: [190, 100, 80], air: true, v: [10, 0, 0], steps: 30, o: { staminaMax: 100, tire: { pole: 50 } }, go: (i, h) => { if (i === 0) { h.stamina = 0; h.exhausted = true; } return {}; } });
  check('out of breath it catches none', fine(Ex) && Ex.log.every(l => !l.on));
  const S0 = play(held(20, { steps: 240, o: { staminaMax: 100 }, go: () => ({ move: [0, -1] }), each: (l, h) => { l.st = h.stamina; } }));
  check('by default a pole takes none', fine(S0) && last(S0).on && last(S0).st === 100);
  const Pr = play({ at: [200, 100, 91], air: true, steps: 600, o: { staminaMax: 100, tire: { pole: 50 } }, each: (l, h) => { l.st = h.stamina; } });
  check('and its perch is a rest: it costs none', fine(Pr) && last(Pr).top && last(Pr).st === 100);
  // the water at a pole's foot
  const sea = lane('....~~~~~~~~'), sp = { x: 136, y: 104, h: 60, r: 2 };
  const Sw = play({ map: sea, poles: [sp], o: { swim: true }, at: [sp.x - 8, 104, 30], air: true, v: [20, 0, 0], steps: 300, go: (i, h) => h.onPole ? { move: [0, 1] } : {}, each: (l, h) => { l.swim = h.swimming; l.hz = h.inHazard; } });
  check('down a pole that stands in deep water, a swimmer ends up afloat', !Sw.err && Sw.nan === 0 && Sw.log[0].on && last(Sw).swim && !last(Sw).on && Sw.log.every(l => !l.hz), why(Sw));
  const Dr = play({ map: sea, poles: [sp], at: [sp.x - 8, 104, 30], air: true, v: [20, 0, 0], steps: 300, go: (i, h) => h.onPole ? { move: [0, 1] } : {}, each: (l, h) => { l.hz = h.inHazard; } });
  check('and one that cannot swim is in the hazard, as off a wall', !Dr.err && Dr.nan === 0 && Dr.log[0].on && last(Dr).hz && !last(Dr).on);
  const Aw = play({ map: sea, poles: [sp], o: { swim: true }, at: [sp.x - 30, 104, 0], steps: 300, go: () => ({ move: [1, 0] }), each: (l, h) => { l.swim = h.swimming; } });
  check('afloat it swims by a pole', !Aw.err && Aw.log.every(l => !l.on) && Aw.log.some(l => l.swim));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('8. the figure');
{
  // where the hands and feet are, in the world, each step
  const limbs = (l, h, Q) => { const w = k => { const q = Q.rig.worldOffset(Q.rig.J[k]); return [h.x + q[0], h.y + q[1], h.z + q[2]]; }; l.hR = w('handR'); l.hL = w('handL'); l.fR = w('footR'); l.fL = w('footL'); l.head = w('head'); l.hip = w('hipC'); };
  const off = (q, p) => Math.hypot(q[0] - p.x, q[1] - p.y);
  const C = play(held(10, { steps: 200, go: i => ({ move: [0, i < 20 ? 0 : -1] }), each: limbs })), rs = C.log[100].rs;
  check("on a pole the rig's state is the pole pose: pole (how far ahead the pole is: the body's radius and 1), not in the air, no speed over the ground", fine(C) && C.log.every(l => l.rs.pole === 6 && l.rs.air === false && l.rs.vx === 0 && l.rs.vy === 0 && l.rs.x === l.x && l.rs.z === l.z && l.rs.facing === l.f), why(C) || JSON.stringify(rs));
  check('vz in it is the speed of the climb, 0 held still', C.log[10].rs.vz === 0 && near(C.log[100].rs.vz, CLIMB, .01) && C.log[100].rs.poleSlide === false);
  const set = C.log.slice(40);
  check('its hands are on the pole: within 2 of its face, over its head height or near it, each step of the climb', set.every(l => off(l.hR, C.pole) < 5 && off(l.hL, C.pole) < 5 && Math.max(l.hR[2], l.hL[2]) > l.hip[2] + 8), `furthest ${f2(Math.max(...set.map(l => Math.max(off(l.hR, C.pole), off(l.hL, C.pole)))))}`);
  check('its feet are on it too, under its hips', set.every(l => off(l.fR, C.pole) < 5.5 && off(l.fL, C.pole) < 5.5 && l.fR[2] < l.hip[2] && l.fL[2] < l.hip[2]), `furthest ${f2(Math.max(...set.map(l => Math.max(off(l.fR, C.pole), off(l.fL, C.pole)))))}`);
  let swaps = 0, sg = 0; for (const l of set) { const d = Math.sign(l.hR[2] - l.hL[2]); if (d && sg && d !== sg) swaps++; if (d) sg = d; }
  check('it climbs hand over hand: the higher hand changes again and again', swaps >= 3, `${swaps} changes in ${set.length} steps`);
  const Still = play(held(40, { steps: 200, each: limbs })), s2 = Still.log.slice(60);
  check('held still, its hands hold still on the pole, one over the other', fine(Still) && s2.every(l => near(l.hR[2] - l.hip[2], s2[0].hR[2] - s2[0].hip[2], .05) && near(l.hL[2] - l.hip[2], s2[0].hL[2] - s2[0].hip[2], .05)) && Math.abs(s2[0].hR[2] - s2[0].hL[2]) > 3, `${f2(s2[0].hR[2] - s2[0].hL[2])} apart`);
  const Sl = play(held(70, { steps: 60, go: i => ({ move: [0, i < 20 ? 0 : 1] }), each: limbs }));
  check('sliding is poleSlide: both hands together, the legs long', fine(Sl) && Sl.log[50].rs.poleSlide === true && Sl.log[50].rs.vz === 0 && Math.abs(Sl.log[50].hR[2] - Sl.log[50].hL[2]) < 2.5 && Sl.log[50].hip[2] - Math.min(Sl.log[50].fR[2], Sl.log[50].fL[2]) > C.log[100].hip[2] - Math.min(C.log[100].fR[2], C.log[100].fL[2]));
  const Rd = play(held(40, { steps: 200, go: i => ({ move: [i < 20 ? 0 : 1, 0] }), each: limbs })), s3 = Rd.log.slice(60);
  check('going round, its hands and feet stay on the pole and its hands keep moving', fine(Rd) && s3.every(l => off(l.hR, Rd.pole) < 5 && off(l.fL, Rd.pole) < 5.5 && l.rs.vz > 0) && Math.max(...s3.map(l => l.hR[2] - l.z)) - Math.min(...s3.map(l => l.hR[2] - l.z)) > 3);
  const Big = play(held(10, { steps: 200, rig: { size: 2 }, o: { r: 10 }, poles: [{ x: 200, y: 100, h: 200, r: 3 }], at: [186, 100, 10], go: () => ({ move: [0, -1] }), each: limbs }));
  check('a figure twice the size, on a body twice as wide, has the pole in its hands just the same', fine(Big) && Big.log[0].on && Big.log[100].rs.pole === 11 && Big.log.slice(60).every(l => off(l.hR, Big.pole) < 6 && off(l.hL, Big.pole) < 6), `furthest ${f2(Math.max(...Big.log.slice(60).map(l => Math.max(off(l.hR, Big.pole), off(l.hL, Big.pole)))))}`);
  // the rig alone
  const rig = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 120; i++) rig.update(DT, { pole: 6, vz: 30 });
  const hz = rig.J.handR[2], fx = rig.J.footR[0]; let lost = false; for (let i = 0; i < 120; i++) { rig.update(DT, {}); }
  check("any game may ask its rig for it: rig.update(dt, { pole: 6, vz: 30 }) reaches up and ahead, and without it the figure stands again", hz > rig.J.shC[2] - 2 && fx > 3 && rig.J.handR[2] < rig.J.shC[2] && Math.abs(rig.J.footR[0]) < 2.5 && !lost, `hand ${f1(hz)}, foot ${f1(fx)}; then hand ${f1(rig.J.handR[2])}, foot ${f1(rig.J.footR[0])}`);
  const rb = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 60; i++) rb.update(DT, { pole: true });
  check('pole: true is a pole 6 ahead', Number.isFinite(rb.J.handR[0]) && near(rb.J.handR[0], 6.3, 1.2), f2(rb.J.handR[0]));
  check('the same holds for the other builds and a lively hero: every joint a number', ['heroic', 'chibi', 'bulky', 'skeleton'].every(b => fine(play(held(10, { steps: 500, rig: { build: b }, o: { lively: true }, go: i => ({ move: [i % 200 < 100 ? .5 : 0, i < 300 ? -1 : 1], jumpPressed: i === 450 }) })))));
}

// ---------------------------------------------------------------------------------------------------------------
// random play: a world of walls, a plateau and deep water, with poles among them: by walls, in the water, hung over
// the floor, with tops that are none, close enough together to leap between, and one that goes back and forth
const WORLD = ['########################################', '#......................................#', '#......................................#', '#.......#..............PPPP............#', '#.......#..........~~~~PPPP............#', '#..................~~~~PPPP............#', '#..................~~~~................#', '#......................................#', '#............##........................#', '#............##........................#', '#......................................#', '#......................................#', '#......................................#', '#......................................#', '#......................................#', '########################################'];
const PARTS = ['_plOf', '_plIn', '_plOff', '_plTake', '_plPut', '_plFling', '_plAir', '_plStep', '_plRig'];
const grove = () => [{ x: 150, y: 200, h: 70, r: 2 }, { x: 190, y: 200, h: 90, r: 3 }, { x: 235, y: 205, h: 60, r: 2, perch: false }, { x: 100, y: 120, h: 50, r: 2 }, { x: 139, y: 70, h: 80, r: 2 }, { x: 330, y: 86, h: 40, r: 2 }, { x: 300, y: 180, z: 30, h: 60, r: 2 }, { x: 420, y: 200, h: 120, r: 4 }, { x: 470, y: 190, h: 100, r: 2 }, { x: 204, y: 150, h: 64, r: 3 }, { x: 520, y: 120, h: 70, r: 2 }, { x: 60, y: 200, h: 30, r: 2 }, { x: 340, y: 150, h: 80, r: 2 }];
function wander(seed, steps, o = {}, strip = false, poles = grove(), lure = grove()) {
  const r = rng(seed), map = tiles(WORLD);
  const hero = new E.Mover(Object.assign({ x: 120, y: 216, r: 5, acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true, climbAny: true, staminaMax: 100, poles }, o)), rig = new E.Humanoid({ seed: 5 });
  if (strip) for (const k of PARTS) hero[k] = undefined;   // (as in a kit whose game has no poles)
  const thing = new E.Body({ x: 150, y: 216, r: 3, h: 6, friction: 6 });
  let mv = [0, 0], crouch = false, left = 0, sum = 0, bad = '', on = 0, tops = 0, takes = 0, leaps = 0, wasTop = false, t = 0;
  for (let i = 0; i < steps && !bad; i++) {
    if (left-- <= 0) { left = 10 + (r() * 140 | 0); const a = (r() * 8 | 0) * Math.PI / 4 + (r() < .3 ? r() - .5 : 0), m = r(); mv = m < .15 ? [0, 0] : [Math.cos(a) * (m < .3 ? .4 : 1), Math.sin(a) * (m < .3 ? .4 : 1)]; crouch = r() < .05; }
    // (drawn to a pole now and then, and up it, so the run is not all floor)
    const q0 = r(), near1 = q0 < .5 ? lure[(i / 900 | 0) % lure.length] : null, P = hero.onPole;   // (the same input whether the poles are there or not)
    const c = { move: P ? (r() < .6 ? [mv[0], -Math.abs(mv[1]) - .3] : mv) : near1 && (i % 900) < 500 ? (() => { const dx = near1.x - hero.x, dy = near1.y - hero.y, d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; })() : mv, crouch: crouch && r() < .5, sprint: r() < .2, jumpPressed: r() < (P ? .006 : .02), jump: r() < .5, twirlPressed: r() < .004 };
    t += DT; const mover = poles && poles[10]; if (mover) mover.x = 520 + Math.sin(t * .7) * 40;
    if (r() < .001) hero.knock({ x: hero.x + r() - .5, y: hero.y + r() - .5 }, { force: 40 + r() * 60 });
    if (r() < .002) hero.take(thing, 12);
    if (hero.holding && r() < .01) hero.toss();
    if (hero.inHazard && r() < .05) hero.respawn();
    { const q = r(), q2 = r(), q3 = r(); if (q < .0004 && poles && poles.length) poles[q2 * poles.length | 0].h = 30 + q3 * 90; }
    try { hero.update(DT, map, c); if (!thing.heldBy) thing.update(DT, map); rig.update(DT, hero.rigState()); } catch (e) { bad = `step ${i}: ${String(e.stack || e).slice(0, 300)}`; break; }
    const p = hero.onPole;
    if (hero.caught && p) takes++;
    if (p) { on++; if (hero.perched) tops++; }
    if (wasTop && !p && hero.vz > 100) leaps++; wasTop = hero.perched;
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.stamina].every(Number.isFinite)) bad = `step ${i}: a number of the body's is none`;
    for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) bad = `step ${i}: joint ${k} is no number`; }
    if (!hero.heldBy && !hero.action && inWall(map, hero)) bad = `step ${i}: in a wall at (${f1(hero.x)}, ${f1(hero.y)}, ${f1(hero.z)})${p ? ' on a pole' : ''}`;
    if (p) {
      const d = Math.hypot(hero.x - p.x, hero.y - p.y), pr = p.r || 2, z0 = p.z || 0;
      if (d > pr + hero.r + 1 + 1e-6) bad = `step ${i}: ${f2(d)} from its pole`;
      if (hero.z > z0 + p.h + 1e-6 && !hero.perched) bad = `step ${i}: over the pole's top at ${f1(hero.z)}`;
      if (hero.onGround || hero.heldBy || hero.swimming || hero.hanging || hero.wall || hero.holding || hero.swinging || hero.gliding || hero.trick || hero.twirling || hero.action) bad = `step ${i}: on a pole and ${hero.onGround ? 'on the ground' : hero.heldBy ? 'carried' : hero.swimming ? 'afloat' : hero.hanging ? 'on a ledge' : hero.wall ? 'on a wall' : hero.holding ? 'carrying' : hero.swinging ? 'on a rope' : hero.gliding ? 'gliding' : hero.trick ? 'in a trick' : hero.action ? 'in an action' : 'twirling'}`;
      if (hero.vx || hero.vy || hero.vz) bad = `step ${i}: on a pole with speed`;
    }
    if (hero.perched && !p) bad = `step ${i}: perched on no pole`;
    sum = (sum * 31 + Math.round(hero.x * 1000) + Math.round(hero.y * 1000) * 7 + Math.round(hero.z * 1000) * 3) % 2147483647;
  }
  return { bad, sum, on, tops, takes, leaps, hero, line: () => [hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.onGround, hero.stamina].join(' ') };
}

console.log('9. a game with no poles goes as it did');
{
  // the same random input: a body with poles named and the part left out (a copy of the engine without its section), twice
  const A = wander(11, 15000, {}, true);
  check('with the part left out a body runs, poles named or not, and takes hold of none', !A.bad && A.on === 0 && A.hero.onPole === null && A.hero.perched === false, A.bad);
  const never = (() => { const r1 = wander(11, 15000, {}, true); return r1.sum === A.sum && r1.line() === A.line(); })();
  check('the same run twice', never);
  // a body with the part in and no poles: the very same run
  const B = wander(11, 15000, {}, false, null), C = wander(11, 15000, {}, false, []);
  check('a body with the part in and no poles (null, or an empty list) goes step for step with it', !B.bad && !C.bad && B.sum === A.sum && B.line() === A.line() && C.sum === A.sum && C.line() === A.line(), B.bad || C.bad || `${B.sum} ${C.sum} against ${A.sum}`);
  const Dd = wander(11, 15000);
  check('and with poles it does not: the poles are what changes the run', !Dd.bad && Dd.sum !== A.sum && Dd.on > 0, Dd.bad);
}

console.log('10. random play');
{
  const runs = [21, 22, 23, 24].map(seed => wander(seed, 20000)), on = runs.reduce((t, R) => t + R.on, 0), tk = runs.reduce((t, R) => t + R.takes, 0), tp = runs.reduce((t, R) => t + R.tops, 0), lp = runs.reduce((t, R) => t + R.leaps, 0);
  check('four runs of 20000 steps, every option on, poles that move and change height: no error, every number one, never in a wall, never off its pole', runs.every(R => !R.bad) && warns.length === 0, runs.map(R => R.bad).filter(Boolean)[0] || warns[0] || `${tk} holds taken, ${on} steps on a pole, ${tp} of them on a top, ${lp} leaps`);
  check('and it did climb: scores of holds, thousands of steps on poles, tops reached and leapt from', tk > 60 && on > 5000 && tp > 300 && lp > 3, `${tk} holds, ${on} steps, ${tp} on a top, ${lp} leaps`);
  const again = wander(21, 20000);
  check('the same seed gives the same run', again.sum === runs[0].sum && again.line() === runs[0].line());
  const st = wander(31, 20000, { tire: { pole: 30, climb: 20, sprint: 10 } });
  check('with stamina at stake too', !st.bad, st.bad || `${st.takes} holds`);
}

console.log(problems.length ? `\n${problems.length} FAILED:\n  ` + problems.join('\n  ') : '\nPoles: all checks passed.');
process.exit(problems.length ? 1 : 0);
