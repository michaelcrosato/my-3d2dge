// Ladders in the ground views (engine/my-3d2dge.js, section 19b: an E.Mover climbs a ladder; E.Platformer says its
// ladder's rungs), each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a body with no ladders, or an empty list, runs the same and says nothing
//   2. getting on from the foot: the stick held into it takes hold; where it hangs and how it faces; the rig's words
//      (climb, rungs, rungZ); what takes no hold (the stick still, along the wall, away, beside its width)
//   3. on it: into the ladder climbs and away climbs down, at ladderSpeed; with a pad and the stick neither way, up
//      and down the screen; still it stays; rungZ counts between two rungs; it costs no stamina
//   4. its top: climbing on takes it over onto what the head leads to, the rig told overTop; a head that leads
//      nowhere stops it with its hands at the top, and so does over: false
//   5. from the top: the stick held out over the head turns it round and down onto the rungs, overTop falling; a
//      sprint runs off the top; the stick along the edge, or away from it, takes no hold
//   6. down: at the floor it stands; with sprint held it slides (ladderSlide), the rig told climbSlide; off the foot
//      of a ladder hung over the floor it drops
//   7. a jump press leaps off backwards at a run and keeps that speed, or goes the stick's way; kickOff with its
//      switch; it takes hold of none just after, and catches the next ladder in the air; a crouch press lets go, and
//      the fall is counted from there
//   8. what ends it: a hit (with gripSlip, a first hit is a slip), a respawn, being picked up, an action, the list
//      without it, onLadder = null; a ladder the game moves takes it along
//   9. with the other switches: a sprint flat into a ladder takes hold and is no bonk; getting on is no walk off an
//      edge
//  10. the Platformer: with rungs it says rungs and rungZ on a ladder, and not on a rope or without it
//  11. random input among ladders, walls and a plateau with every option on, hits and all: no error, no number that
//      is none, never in a wall, never off its ladder; the same seed gives the same run
// Usage: node tools/moves/ladder.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };

// the map of most cases: 16-unit cells, a block of wall 48 high across columns 12 to 15 (x 192 to 256), open ground
// west and east of it. '2' is a wall 96 high, 'P' a plateau 60 up
const TYPES = { 1: { h: 48 }, 2: { h: 96 }, 3: { h: 60 } }, LEGEND = { '#': 1, T: 2, P: 3 };
const tiles = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const block = (ch = '#') => tiles(Array.from({ length: 14 }, () => '.'.repeat(12) + ch.repeat(4) + '.'.repeat(24)));
// the ladder of most cases: up the block's west face at y 104, 48 high, facing west. A body 5 thick hangs 6 off the
// face (x 186), climbs until its feet are 14 under the top (z 34), and stands on the top 7 in from the edge (x 199)
const LAD = more => Object.assign({ x: 192, y: 104, h: 48, face: Math.PI }, more), HX = 186, ZMAX = 34, TOPX = 199, SPEED = 60, SLIDE = 150, RUN = 85, JUMP = 220;
const inWall = (map, b) => { const c = map.cell(Math.floor(b.x / map.T), Math.floor(b.y / map.T)); return c < 0 || (c > 0 && map.types[c].h > b.z + 2.01); };
// a stand-in pad: the stick as the screen shows it, and the buttons pressed or held this step
const pad = (m, pr = {}, dn = {}) => ({ move: () => m, map: { jump: 1, crouch: 1, sprint: 1 }, down: a => !!dn[a], pressed: a => !!pr[a] });

/** a hero among ladders: at [x, y, z] (air: off its feet; v: its speed); go(i, hero, R) gives the intent of step i (or
 *  a pad); each(l, hero, R) sees every step. R.log has every step: on (on a ladder), rs (the rig's state) */
function play({ map = block(), at = [150, 104, 0], air = false, o = {}, ladders, v, go = () => ({}), steps = 240, each, face, view }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2] || 0, r: 5, ladders: ladders === undefined ? [LAD()] : ladders }, o));
  if (air) hero.onGround = false; if (v) { hero.vx = v[0]; hero.vy = v[1]; hero.vz = v[2] || 0; } if (face !== undefined) hero.facing = face;
  const R = { map, hero, log: [], nan: 0, err: null, wall: 0, lad: hero.ladders && hero.ladders[0] };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, R);
      hero.update(DT, map, c || {}, view);
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      if (!hero.action && inWall(map, hero)) R.wall++;
      const l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, g: hero.onGround, f: hero.facing, on: !!hero.onLadder, caught: hero.caught, rs, fell: hero.fell, stun: hero.stun };
      if (each) each(l, hero, R); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && R.wall === 0 && warns.length === 0;
const why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : R.wall ? `${R.wall} steps in a wall` : warns[0] || '';
const last = R => R.log[R.log.length - 1], when = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; };
// on the ladder from the first step: on its rungs with its feet at z
const held = (z = 20, more = {}) => Object.assign({ at: [HX, 104, z], air: true, v: [20, 0, 0] }, more);
const IN = [1, 0], AWAY = [-1, 0];

console.log('\nLadders in the ground views: a mover climbs a ladder (engine/my-3d2dge.js, section 19b)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. asked for nothing, it is what it was');
{
  const script = i => ({ move: i < 200 ? [1, 0] : i < 400 ? [0, 1] : [-1, .3], jumpPressed: i % 97 === 0, sprint: i > 300 });
  const sig = R => R.log.map(l => [l.x, l.y, l.z, l.vx, l.vy, l.vz, l.f, Object.keys(l.rs).join()].join()).join('|');
  const A = play({ ladders: null, go: script, steps: 600 }), B = play({ ladders: [], go: script, steps: 600 });
  check('a body with no ladders and one with an empty list run the same, every number and every word of the rig', fine(A) && fine(B) && sig(A) === sig(B), why(A) || why(B));
  check('neither is ever on a ladder, nor is the rig told of one', A.log.every(l => !l.on && l.rs.rungs === undefined && l.rs.overTop === undefined && l.rs.climbSlide === undefined));
  check('it walks into the wall where a ladder would be and stands there', near(last(A).z, 0) && A.log.some(l => l.x > 185));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. getting on from the foot');
{
  const R = play({ go: () => ({ move: IN }), steps: 100 }), t = when(R, l => l.on), L = R.log[t] || {}, E2 = last(R);
  check('walking into a ladder takes hold of it', fine(R) && t > 0 && R.hero.onLadder === R.lad, t > 0 ? `at step ${t}, x ${f1(L.x)}` : why(R) || 'never on it');
  check('caught is true on the step it takes hold, and only then', t > 0 && L.caught === true && R.log.filter(l => l.caught).length === 1);
  check('it hangs its radius and a little off the face, at the ladder\'s middle, facing it', near(E2.x, HX, .01) && near(E2.y, 104, .01) && Math.abs(angDiff(E2.f, 0)) < 1e-6, `x ${f2(E2.x)}, y ${f2(E2.y)}, facing ${f2(E2.f)}`);
  check('it comes to that spot from where it took hold, with no jump of more than a unit a step', R.log.every((l, i) => i === 0 || Math.hypot(l.x - R.log[i - 1].x, l.y - R.log[i - 1].y) <= 1.01));
  check('the rig is told climb, rungs (8) and rungZ, and no air', E2.rs.climb === true && E2.rs.rungs === 8 && E2.rs.rungZ >= 0 && E2.rs.rungZ < 8 && E2.rs.air === false, JSON.stringify({ climb: E2.rs.climb, rungs: E2.rs.rungs, rungZ: +f2(E2.rs.rungZ) }));
  const R2 = play({ ladders: [LAD({ rungs: 6 })], go: () => ({ move: IN }), steps: 100 });
  check('a ladder says how far apart its own rungs are', last(R2).rs.rungs === 6);
  const S = play({ at: [HX, 104, 0], go: () => ({ move: [0, 0] }), steps: 60 });
  check('standing at its foot with the stick still takes no hold', fine(S) && S.log.every(l => !l.on));
  const Al = play({ at: [HX, 60, 0], go: () => ({ move: [0, 1] }), steps: 160 });
  check('walking along the wall past it takes no hold', fine(Al) && Al.log.every(l => !l.on) && last(Al).y > 130, `y ${f1(last(Al).y)}`);
  const Aw = play({ at: [HX, 104, 0], go: () => ({ move: AWAY }), steps: 60 });
  check('walking away from it takes no hold', fine(Aw) && Aw.log.every(l => !l.on));
  const Be = play({ at: [150, 104 + 9, 0], go: () => ({ move: IN }), steps: 120 });
  check('walking into the wall beside its width takes no hold', fine(Be) && Be.log.every(l => !l.on) && last(Be).x > 185);
  const Nl = play({ ladders: [{ x: 192, y: 104, face: Math.PI }, null, { x: NaN, y: 104, h: 48 }, { x: 192, y: 104, h: -5 }], go: () => ({ move: IN }), steps: 100 });
  check('a ladder that is none (no height, a place that is no number) is passed over', fine(Nl) && Nl.log.every(l => !l.on));
  const Ja = play({ at: [172, 104, 14], air: true, v: [140, 0, 60], go: () => ({}), steps: 60 }), tj = when(Ja, l => l.on);
  check('in the air, moving into a ladder takes hold where it is', fine(Ja) && tj >= 0 && Ja.log[tj].z > 14, tj >= 0 ? `at z ${f1(Ja.log[tj].z)}` : 'never');
  const Jo = play({ at: [HX, 104, 44], air: true, v: [10, 0, 120], go: () => ({ move: IN }), steps: 6 });
  check('over its top there is nothing to take hold of', fine(Jo) && Jo.log.every(l => !l.on));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. on it');
{
  const U = play(held(4, { go: () => ({ move: IN }), steps: 60 })), z0 = U.log[0].z, dz = (last(U).z - z0) / (59 * DT);
  check('the stick held into the ladder climbs at ladderSpeed', fine(U) && near(dz, SPEED, .5) && last(U).on, `${f1(dz)} a second`);
  const Dn = play(held(30, { go: () => ({ move: AWAY }), steps: 30 })), dd = (last(Dn).z - Dn.log[0].z) / (29 * DT);
  check('held away from it, it climbs down as fast', fine(Dn) && near(dd, -SPEED, .5) && last(Dn).on, `${f1(dd)} a second`);
  const Hf = play(held(10, { go: () => ({ move: [.5, 0] }), steps: 60 })), dh = (last(Hf).z - Hf.log[0].z) / (59 * DT);
  check('half a push climbs at half the speed', near(dh, SPEED / 2, .5), `${f1(dh)} a second`);
  const St = play(held(20, { go: () => ({ move: [0, 0] }), steps: 120 }));
  check('with the stick still it stays where it is', fine(St) && St.log.every(l => l.on) && near(last(St).z, St.log[0].z, 1e-9) && last(St).rs.vz === 0);
  const Al = play(held(20, { go: () => ({ move: [0, 1] }), steps: 60 }));
  check('an intent along the wall neither climbs nor moves it', Al.log.every(l => l.on) && near(last(Al).z, Al.log[0].z, 1e-9) && near(last(Al).y, 104, 1e-6));
  const Ff = play({ o: { ladderSpeed: 100 }, ...held(4, { go: () => ({ move: IN }), steps: 30 }) }), df = (last(Ff).z - Ff.log[0].z) / (29 * DT);
  check('ladderSpeed is the game\'s to set', near(df, 100, .5), `${f1(df)} a second`);
  // a pad, the stick neither into the ladder nor away: a ladder up a wall's east face seen from above, the stick up and
  // down the screen
  const east = LAD({ x: 256, face: 0 }), view = E.VIEWS.topdown;
  const Pu = play({ ladders: [east], at: [262, 104, 10], air: true, v: [-20, 0, 0], view, go: () => pad([0, -1]), steps: 60 });
  const Pd = play({ ladders: [east], at: [262, 104, 30], air: true, v: [-20, 0, 0], view, go: () => pad([0, 1]), steps: 30 });
  check('with a pad and the stick neither way, up the screen climbs and down the screen climbs down', fine(Pu) && fine(Pd) && last(Pu).on && last(Pu).z > 30 && last(Pd).on && last(Pd).z < 20, `up to ${f1(last(Pu).z)}, down to ${f1(last(Pd).z)}`);
  const Pi = play({ ladders: [east], at: [262, 104, 10], air: true, v: [-20, 0, 0], view, go: () => pad([-1, 0]), steps: 30 });
  check('with a pad, the stick into the ladder climbs', last(Pi).on && last(Pi).z > 20, `to ${f1(last(Pi).z)}`);
  const Z = play(held(0, { go: () => ({ move: IN }), steps: 40 }));
  check('rungZ is how far its feet are above the rung under them', Z.log.every(l => !l.on || l.rs.overTop !== undefined || near(l.rs.rungZ, ((l.z % 8) + 8) % 8, 1e-9)));
  check('the rig\'s vz keeps pace with the climb', Z.log.filter(l => l.on).slice(2).every(l => near(l.rs.vz, SPEED, 1e-9)));
  const Tm = play({ o: { staminaMax: 100 }, ...held(4, { go: i => ({ move: i < 60 ? IN : AWAY }), steps: 110 }) });
  check('a ladder costs no stamina', fine(Tm) && Tm.hero.stamina === 100 && last(Tm).on, `stamina ${Tm.hero.stamina}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. its top');
{
  const R = play(held(20, { go: () => ({ move: IN }), steps: 160 })), a = when(R, l => l.rs.overTop > 0), b = when(R, l => l.g), E2 = last(R);
  check('climbing on at the top takes it over onto what the head leads to', fine(R) && b > 0 && !E2.on && E2.g && near(E2.z, 48, .01) && E2.x >= TOPX - .01, b > 0 ? `standing at x ${f1(R.log[b].x)}, z ${f1(R.log[b].z)}` : why(R) || 'never on the top');
  check('it takes ladderMount (.4 s) from its hands on the top to standing', b - a >= 46 && b - a <= 50, `${b - a} steps`);
  const ov = R.log.filter(l => l.rs.overTop > 0);
  check('the rig is told overTop, rising from 0 to 1, with a hang and then a crouch beside it', ov.length > 40 && ov.every((l, i) => i === 0 || l.rs.overTop > ov[i - 1].rs.overTop) && ov[0].rs.hang === true && ov[ov.length - 1].rs.crouch === true && ov[ov.length - 1].rs.overTop < 1, `${ov.length} steps, ${f2(ov[0].rs.overTop)} to ${f2(ov[ov.length - 1].rs.overTop)}`);
  check('it rises beside the ladder, then goes in over the top, and is never in the air for the rig', ov.every(l => l.rs.air === false) && ov.filter(l => l.rs.overTop < .5).every(l => near(l.x, HX, .01)) && ov.filter(l => l.rs.overTop >= .5).every(l => near(l.z, 48, 1e-6)));
  check('its feet stop 14 under the top until then', near(Math.max(...R.log.filter(l => l.on && !(l.rs.overTop > 0)).map(l => l.z)), ZMAX, 1e-6));
  // a head that leads nowhere: the ladder stops 36 under the top of a wall 96 high
  const N = play({ map: block('T'), ladders: [LAD({ h: 60 })], ...held(20, { go: () => ({ move: IN }), steps: 160 }) }), En = last(N);
  check('a head that leads nowhere stops it with its hands at the top, still on the ladder', fine(N) && En.on && near(En.z, 46, 1e-6) && N.log.every(l => !(l.rs.overTop > 0)), `z ${f1(En.z)}`);
  const Nv = play({ ladders: [LAD({ over: false })], ...held(20, { go: () => ({ move: IN }), steps: 160 }) });
  check('over: false is a head that leads nowhere too', fine(Nv) && last(Nv).on && near(last(Nv).z, ZMAX, 1e-6));
  const Mt = play({ o: { ladderMount: .8 }, ...held(33, { go: () => ({ move: IN }), steps: 200 }) }), am = when(Mt, l => l.rs.overTop > 0), bm = when(Mt, l => l.g);
  check('ladderMount is the game\'s to set', bm - am >= 94 && bm - am <= 98, `${bm - am} steps`);
  const On = play(held(20, { go: () => ({ move: IN }), steps: 300 }));
  check('once over, it walks on with the stick still held: it does not turn back onto the ladder', fine(On) && !last(On).on && last(On).g && last(On).x > 220, `x ${f1(last(On).x)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. from the top');
{
  const top = more => Object.assign({ at: [215, 104, 48], go: () => ({ move: AWAY }), steps: 200 }, more);
  const R = play(top()), t = when(R, l => l.on), d = when(R, l => l.on && !(l.rs.overTop > 0)), ov = R.log.filter(l => l.rs.overTop > 0);
  check('standing on the top, the stick held out over the head takes hold of the ladder', fine(R) && t > 0 && R.log[t].caught, t > 0 ? `at step ${t}, x ${f1(R.log[t].x)}` : why(R) || 'never');
  check('overTop falls from near 1 to 0: a crouch, then a hang', ov.length > 40 && ov[0].rs.overTop > .95 && ov.every((l, i) => i === 0 || l.rs.overTop < ov[i - 1].rs.overTop) && ov[0].rs.crouch === true && ov[ov.length - 1].rs.hang === true, `${ov.length} steps`);
  check('it turns round, and ends on the rungs facing the ladder with its feet 14 under the top', d > 0 && Math.abs(angDiff(R.log[t].f, Math.PI)) < 1 && Math.abs(angDiff(R.log[d].f, 0)) < 1e-6 && near(R.log[d].x, HX, .01) && near(R.log[d].z, ZMAX, .6), d > 0 ? `facing ${f2(R.log[t].f)} then ${f2(R.log[d].f)}, z ${f1(R.log[d].z)}` : '');
  check('it never falls: no step in the air, and with the stick still held away it climbs on down to the floor', R.log.every(l => l.rs.air !== true) && last(R).g && near(last(R).z, 0, .01) && R.log.every(l => !l.fell), `ends at z ${f1(last(R).z)}`);
  const Sp = play(top({ go: () => ({ move: AWAY, sprint: true }), steps: 120 }));
  check('a sprint runs off the top: no hold', fine(Sp) && Sp.log.every(l => !l.on) && Sp.log.some(l => !l.g && l.x < 186));
  const Al = play(top({ at: [198, 80, 48], go: () => ({ move: [0, 1] }), steps: 120 }));
  check('walking along the edge past its head takes no hold', fine(Al) && Al.log.every(l => !l.on) && last(Al).y > 120);
  const In = play(top({ at: [198, 104, 48], go: () => ({ move: IN }), steps: 60 }));
  check('walking away from the edge takes no hold', fine(In) && In.log.every(l => !l.on));
  const Be = play(top({ at: [215, 104 + 9, 48], go: () => ({ move: AWAY }), steps: 120 }));
  check('walking off the edge beside its width is a fall, not a hold', fine(Be) && Be.log.every(l => !l.on) && Be.log.some(l => !l.g));
  const Nw = play({ map: block('T'), ladders: [LAD({ h: 60 })], at: [215, 104, 96], go: () => ({ move: AWAY }), steps: 120 });
  check('a ladder whose top is not where it stands is not got onto from above', fine(Nw) && Nw.log.filter(l => l.g && l.z > 90).every(l => !l.on));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. down');
{
  const R = play(held(20, { go: () => ({ move: AWAY }), steps: 120 })), t = when(R, l => l.g);
  check('at the floor it stands on it, and walks off with the stick still held', fine(R) && t > 0 && near(R.log[t].z, 0, 1e-6) && !last(R).on && last(R).x < HX - 20, t > 0 ? `on the floor at step ${t}` : why(R));
  const S = play(held(ZMAX, { go: () => ({ move: AWAY, sprint: true }), steps: 20 })), ds = (last(S).z - S.log[0].z) / (19 * DT);
  check('down with sprint held slides at ladderSlide', fine(S) && near(ds, -SLIDE, 1) && last(S).on, `${f1(ds)} a second`);
  check('sliding, the rig is told climbSlide beside climb, its hands still', S.log.slice(1).every(l => l.rs.climbSlide === true && l.rs.climb === true && l.rs.vz === 0));
  const Ns = play(held(ZMAX, { go: () => ({ move: AWAY }), steps: 20 }));
  check('without sprint it is no slide', Ns.log.every(l => l.rs.climbSlide === undefined));
  const Us = play(held(4, { go: () => ({ move: IN, sprint: true }), steps: 30 })), du = (last(Us).z - Us.log[0].z) / (29 * DT);
  check('sprint held on the way up changes nothing', near(du, SPEED, .5) && Us.log.every(l => l.rs.climbSlide === undefined));
  const Sf = play(held(ZMAX, { go: () => ({ move: AWAY, sprint: true }), steps: 60 }));
  check('a slide ends standing on the floor', fine(Sf) && last(Sf).g && near(last(Sf).z, 0, 1e-6) && !Sf.log.some(l => l.fell > 0));
  const Sl = play({ o: { ladderSlide: 90 }, ...held(ZMAX, { go: () => ({ move: AWAY, sprint: true }), steps: 20 }) }), dl = (last(Sl).z - Sl.log[0].z) / (19 * DT);
  check('ladderSlide is the game\'s to set', near(dl, -90, 1), `${f1(dl)} a second`);
  // a ladder hung over the floor: its foot 20 up
  const H = play({ ladders: [LAD({ z: 20, h: 28 })], at: [HX, 104, 28], air: true, v: [20, 0, 0], go: () => ({ move: AWAY }), steps: 60 }), th = when(H, l => !l.on && !l.g);
  check('off the foot of a ladder hung over the floor it drops', fine(H) && H.log[0].on && th > 0 && near(H.log[th - 1].z, 20, .6) && last(H).g, th > 0 ? `let go at z ${f1(H.log[th - 1].z)}` : '');
  const Hg = play({ ladders: [LAD({ z: 20, h: 28 })], go: () => ({ move: IN }), steps: 100 });
  check('and from the ground under it there is nothing to take hold of', fine(Hg) && Hg.log.every(l => !l.on));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('7. leaping off, letting go');
{
  const jump = (m, o = {}) => play({ o, ...held(24, { go: i => ({ move: i >= 20 ? m : [0, 0], jumpPressed: i === 20 }), steps: 110 }) });
  const R = jump([0, 0]), L = R.log[20];
  check('a jump press leaps off backwards at a run, up at most of a jump, facing the way it goes', fine(R) && !L.on && near(L.vx, -RUN, .5) && near(L.vy, 0, 1e-6) && L.vz > JUMP * .8 && Math.abs(angDiff(L.f, Math.PI)) < 1e-6, `vx ${f1(L.vx)}, vz ${f1(L.vz)}`);
  const land = when(R, l => l.i > 20 && l.g);
  check('it keeps that speed with the stick still until it lands', land > 0 && R.log.slice(21, land).every(l => near(l.vx, -RUN, .5)) && R.log[land].x < HX - 50, land > 0 ? `lands at x ${f1(R.log[land].x)}` : 'never lands');
  const Sd = jump([-.6, .8]), Ls = Sd.log[20];
  check('with the stick held away at a slant it leaps the stick\'s way', fine(Sd) && near(Math.atan2(Ls.vy, Ls.vx), Math.atan2(.8, -.6), .01) && near(Math.hypot(Ls.vx, Ls.vy), RUN, .5));
  const Si = jump([1, 0]), Li = Si.log[20];
  check('with the stick held into the ladder it still leaps straight back', near(Li.vx, -RUN, .5) && !Li.on);
  check('without kickOff the rig hears no word of the leap', R.log.every(l => l.rs.kickOff === undefined));
  const K = jump([0, 0], { kickOff: true }), kk = K.log.filter(l => l.rs.kickOff > 0);
  check('with kickOff the rig is told kickOff, near 1 and dying away in a quarter of a second', kk.length >= 28 && kk.length <= 31 && kk[0].i === 20 && kk[0].rs.kickOff > .9 && kk.every((l, i) => i === 0 || l.rs.kickOff < kk[i - 1].rs.kickOff), `${kk.length} steps from ${f2(kk[0] ? kk[0].rs.kickOff : 0)}`);
  const Rt = play(held(24, { go: i => ({ move: i > 20 ? IN : [0, 0], jumpPressed: i === 20 }), steps: 50 }));
  check('it takes hold of none for a moment after: steering back at once does not catch it again', Rt.log.slice(20, 50).every(l => !l.on));
  // ladder to ladder: a second one faces it across a gap of 56
  const far = { x: 136, y: 104, h: 90, face: 0 }, LL = play({ ladders: [LAD(), far], ...held(24, { go: i => ({ jumpPressed: i === 20 }), steps: 120 }) }), tc = when(LL, l => l.i > 20 && l.on);
  check('a leap from one ladder catches the one that faces it', fine(LL) && tc > 0 && LL.hero.onLadder === far && near(last(LL).x, 142, .01) && Math.abs(angDiff(last(LL).f, Math.PI)) < 1e-6, tc > 0 ? `caught at step ${tc}, z ${f1(LL.log[tc].z)}` : 'never caught');
  const C = play(held(30, { go: i => ({ crouch: i >= 20 }), steps: 80 })), tl = when(C, l => !l.on);
  check('a crouch press lets go: it falls where it hung', fine(C) && tl === 20 && C.log.slice(20).every(l => !l.on) && last(C).g && near(last(C).x, HX, 2), `let go at step ${tl}`);
  check('the fall is counted from where it left the ladder', C.log.some(l => l.fell > 25 && l.fell < 32), `fell ${f1(Math.max(...C.log.map(l => l.fell || 0)))}`);
  const Ch = play({ at: [178, 104, 0], go: () => ({ move: IN, crouch: true }), steps: 160 });
  check('a crouch held as it takes hold is no press: it sneaks in, takes hold and climbs, with no step in the air', fine(Ch) && Ch.log.some(l => l.on && l.z > 5) && Ch.log.every(l => l.on || l.g), `to z ${f1(Math.max(...Ch.log.map(l => l.z)))}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('8. what ends it, and a ladder that moves');
{
  const K = play(held(24, { each: (l, h) => { if (l.i === 20) l.k = h.knock(0); }, steps: 60 }));
  check('a hit knocks it off', fine(K) && K.log[20].k === true && K.log.slice(21).every(l => !l.on));
  const G = play({ o: { gripSlip: true }, ...held(24, { each: (l, h) => { if (l.i === 20 || l.i === 40) l.k = h.knock(0); l.sh = h.slipHand; }, steps: 80 }) });
  check('with gripSlip a first hit is a slip (a hand off, the rig told slipHand beside climb) and a second knocks it off', fine(G) && G.log[25].on && G.log[25].rs.slipHand === 1 && G.log[25].rs.climb === true && !G.log[45].on, `hand ${G.log[25].sh}, on at 25: ${G.log[25].on}, at 45: ${G.log[45].on}`);
  const Gc = play({ o: { gripSlip: true }, ...held(10, { go: () => ({ move: IN }), each: (l, h) => { if (l.i === 20) h.knock(0); }, steps: 60 }) });
  check('with a hand off it does not climb', near(Gc.log[60 - 1].z < Gc.log[20].z + SPEED * DT * 60 ? 1 : 0, 1) && near(Gc.log[40].z, Gc.log[22].z, 1e-9), `z ${f1(Gc.log[22].z)} to ${f1(Gc.log[40].z)}`);
  const Rs = play(held(24, { each: (l, h) => { if (l.i === 20) h.respawn(); }, steps: 30 }));
  check('a respawn ends it', fine(Rs) && Rs.log.slice(21).every(l => !l.on));
  const Hb = play(held(24, { each: (l, h) => { if (l.i === 20) h.heldBy = {}; if (l.i === 25) h.heldBy = null; }, steps: 40 }));
  check('being picked up ends it', !Hb.err && Hb.log.slice(21).every(l => !l.on));
  const Ac = play(held(24, { each: (l, h) => { if (l.i === 20) h.play('getUp'); }, steps: 30 }));
  check('an action ends it', !Ac.err && Ac.log.slice(22).every(l => !l.on));
  const Rm = play(held(24, { each: (l, h) => { if (l.i === 20) h.ladders = []; }, steps: 40 }));
  check('taken out of the list, the ladder lets it go', fine(Rm) && Rm.log.slice(22).every(l => !l.on));
  const Nu = play(held(24, { each: (l, h) => { if (l.i === 20) h.onLadder = null; }, steps: 40 }));
  check('onLadder = null lets go', fine(Nu) && !Nu.log[21].on);
  // a ladder the game moves: a free ladder on open ground slid sideways and raised
  const mv = { x: 100, y: 100, h: 80, face: 0, over: false }, M = play({ map: new E.TileMap({ w: 40, h: 20 }), ladders: [mv], at: [106, 100, 20], air: true, v: [-20, 0, 0], go: () => ({}), each: l => { if (l.i >= 10) { mv.y += .25; mv.z = (mv.z || 0) + .1; } }, steps: 130 });
  check('a ladder the game moves takes it along', fine(M) && last(M).on && near(last(M).y, mv.y - .25, .3) && last(M).z > 20 + 11, `y ${f1(last(M).y)} with the ladder at ${f1(mv.y)}, z ${f1(last(M).z)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('9. with the other switches');
{
  const bonk = more => play({ o: { bonk: true }, at: [60, 104, 0], go: () => ({ move: IN, sprint: true }), steps: 200, each: (l, h) => { l.bk = !!h.bonking || !!h.bonked; }, ...more });
  const B = bonk(), Bw = bonk({ at: [60, 150, 0] });
  check('a sprint flat into a ladder takes hold of it and is no bonk', fine(B) && B.log.every(l => !l.bk) && last(B).on, `on it: ${last(B).on}`);
  check('the same sprint into the wall beside it bonks', Bw.log.some(l => l.bk) && Bw.log.every(l => !l.on));
  const W = play({ o: { walkOff: true }, go: () => ({ move: IN }), steps: 100 }), Wt = play({ o: { walkOff: true }, at: [215, 104, 48], go: () => ({ move: AWAY }), steps: 200 });
  check('getting on, from the foot or from the top, is no walk off an edge', fine(W) && fine(Wt) && last(W).on && Wt.log.some(l => l.on) && [...W.log, ...Wt.log].every(l => l.rs.offEdge === undefined));
  const Lv = play({ o: { lively: true, acrobatics: true, ledge: true, grab: true, swim: true, analog: true, airSteer: true, landBySpeed: true, cut: .45, hillSlide: true, traction: true, brace: true }, go: i => ({ move: i < 200 ? IN : i < 320 ? AWAY : IN, jumpPressed: i === 330 }), steps: 420 });
  check('with every other option on it gets on, goes over the top, comes back down and leaps off as it does alone', fine(Lv) && Lv.log.some(l => l.rs.overTop > 0) && Lv.log.some(l => l.g && near(l.z, 48, .01)) && Lv.log.slice(200).some(l => l.on), why(Lv));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('10. the Platformer says its ladder\'s rungs');
{
  const rows = ['..........', '....H.....', '....H..r..', '....H..r..', '....H..r..', '##########'];
  const lvl = () => new E.PlatformMap({ rows, legend: { '#': 1, H: 2, r: 3 }, types: { 1: {}, 2: { kind: 'ladder' }, 3: { kind: 'rope' } } });
  const run = (o, col, n = 80) => { const map = lvl(), h = new E.Platformer(Object.assign({ x: (col + .5) * map.T, z: map.T, w: 9, h: 28 }, o)), out = []; for (let i = 0; i < n; i++) { h.update(DT, map, { x: 0, up: true }); out.push({ z: h.z, cl: h.climbing, rope: !!h.onRope, rs: h.rigState() }); } return out; };
  const A = run({ rungs: 8 }, 4), on = A.filter(l => l.cl);
  check('with rungs, on a ladder it says rungs and rungZ beside climb', on.length > 30 && on.every(l => l.rs.climb === true && l.rs.rungs === 8 && near(l.rs.rungZ, ((l.z % 8) + 8) % 8, 1e-9)), `${on.length} steps on it`);
  const B = run({}, 4);
  check('without it there is no word of rungs', B.some(l => l.cl) && B.every(l => l.rs.rungs === undefined && l.rs.rungZ === undefined));
  const C = run({ rungs: 8, ropes: true }, 7);
  check('nor on a rope, nor off the ladder', C.every(l => !(l.rope && l.rs.rungs !== undefined)) && A.filter(l => !l.cl).every(l => l.rs.rungs === undefined));
  check('both run the same: the word changes no step', A.every((l, i) => l.z === B[i].z && l.cl === B[i].cl));
  // where the rungs are: the map's own tile draws four to a cell, the lowest an eighth of a cell up (2, 6, 10 and 14 in a cell of 16)
  const D = run({ rungs: true }, 4), onD = D.filter(l => l.cl), T = lvl().T;
  check('rungs: true is the rungs its map\'s own ladder tile draws: a quarter of a cell apart, counted from an eighth of a cell up', onD.length > 30 && onD.every(l => l.rs.rungs === T / 4 && near(l.rs.rungZ, (((l.z - T / 8) % (T / 4)) + T / 4) % (T / 4), 1e-9)) && onD.some(l => l.rs.rungZ < .3) && onD.every(l => l.rs.rungZ >= 0 && l.rs.rungZ < T / 4), `rungs ${onD[0] && onD[0].rs.rungs} in cells of ${T}`);
  const at = z => { const h = new E.Platformer({ x: 4.5 * T, z, w: 9, h: 28, rungs: true }); h.update(DT, lvl(), { x: 0, up: true }); h.z = z; h.climbing = true; return h.rigState().rungZ; };
  check('its feet on a drawn rung say 0: at 2, 6, 10 and 14 of a cell', [2, 6, 10, 14].every(k => near(at(T + k * T / 16), 0, 1e-9) || near(at(T + k * T / 16), T / 4, 1e-9)) && near(at(T + T / 4), T / 8, 1e-9), `at 2 up: ${at(T + T / 8)}; at 4 up: ${at(T + T / 4)}`);
  const F = run({ rungs: 8, rungAt: 2 }, 4), onF = F.filter(l => l.cl);
  check('a game\'s own ladder: rungs a number, and rungAt the height of any one of them', onF.length > 30 && onF.every(l => l.rs.rungs === 8 && near(l.rs.rungZ, (((l.z - 2) % 8) + 8) % 8, 1e-9)));
  check('and these change no step either', D.every((l, i) => l.z === B[i].z && l.cl === B[i].cl) && F.every((l, i) => l.z === B[i].z && l.cl === B[i].cl));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('11. random input among ladders');
{
  const rows = Array.from({ length: 16 }, (_, y) => y < 2 || y > 13 ? '.'.repeat(40) : '.'.repeat(8) + '####' + '.'.repeat(8) + 'PPPP' + '.'.repeat(6) + 'TT' + '.'.repeat(8));
  const lads = () => [{ x: 128, y: 104, h: 48, face: Math.PI }, { x: 192, y: 150, h: 48, face: 0 }, { x: 320, y: 120, h: 60, face: Math.PI }, { x: 384, y: 90, h: 60, face: 0, rungs: 6 }, { x: 480, y: 130, h: 70, face: Math.PI }, { x: 160, y: 224, h: 48, face: Math.PI / 2 }, { x: 60, y: 60, z: 24, h: 50, face: 0, over: false }];
  const O = { acrobatics: true, lively: true, ledge: true, grab: true, swim: true, climbAny: false, glide: true, analog: true, airSteer: true, landBySpeed: true, cut: .45, bonk: true, walkOff: true, hillSlide: true, traction: true, brace: true, gripSlip: true, kickOff: true, staminaMax: 100 };
  const run = seed => {
    const rnd = rng(seed), map = tiles(rows); let c = {}, off = 0, bad = '';
    const R = play({ map, ladders: lads(), at: [40 + rnd() * 60, 60 + rnd() * 100, 0], o: O, steps: 9000, go: (i, h) => { if (i % 24 === 0) { let a = rnd() * 6.283; const m = rnd() < .2 ? 0 : 1; if (rnd() < .5) { const d = h.ladders[Math.floor(rnd() * h.ladders.length)], k = rnd() < .5 ? 8 : -10; a = Math.atan2(d.y + Math.sin(d.face) * k - h.y, d.x + Math.cos(d.face) * k - h.x); } c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .3, crouch: rnd() < .08, jumpPressed: rnd() < .35 }; const d = h.onLadder; if (d && rnd() < .6) { const k = rnd() < .5 ? 1 : -1; c = { move: [Math.cos(d.face) * k, Math.sin(d.face) * k], sprint: rnd() < .5, jumpPressed: rnd() < .1 }; } } else c = Object.assign({}, c, { jumpPressed: false }); return c; },
      each: (l, h) => {
        if (rnd() < .002) h.knock(rnd() * 6.283);
        const d = h.onLadder; if (d) { const z0 = d.z || 0, c0 = Math.cos(d.face), s0 = Math.sin(d.face), out = (h.x - d.x) * c0 + (h.y - d.y) * s0, lat = (h.y - d.y) * c0 - (h.x - d.x) * s0; if (h.z < z0 - .01 || h.z > z0 + d.h + 2.6 || out > 6.01 + 8 || out < -13.01 || Math.abs(lat) > 8) { off++; if (!bad) bad = `step ${l.i}: out ${f1(out)}, side ${f1(lat)}, z ${f1(h.z)} on a ladder from ${z0} to ${z0 + d.h}`; } }
      } });
    return { R, off, bad, sig: R.log.filter((l, i) => i % 50 === 0).map(l => [l.x, l.y, l.z, l.on].join()).join('|'), on: R.log.filter(l => l.on).length, over: R.log.filter(l => l.rs.overTop > 0).length, slides: R.log.filter(l => l.rs.climbSlide).length };
  };
  let all = true, detail = '', on = 0, over = 0, slides = 0;
  for (const seed of [11, 22, 33, 44, 55, 66]) { const A = run(seed); on += A.on; over += A.over; slides += A.slides; if (!fine(A.R) || A.off) { all = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('six runs of 9000 steps: no error, no number that is none, never in a wall, never off its ladder', all, detail || `${on} steps on a ladder, ${over} over a top, ${slides} sliding`);
  check('the runs spend time on ladders, over their tops and sliding', on > 1500 && over > 100 && slides > 20, `${on}, ${over}, ${slides}`);
  const A = run(7), B = run(7);
  check('the same seed gives the same run', A.sig === B.sig);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nladder: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nladder: all passed');
process.exit(problems.length ? 1 : 0);
