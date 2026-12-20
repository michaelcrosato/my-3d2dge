// The breakfall (engine/my-3d2dge.js: E.Mover's breakfall, section 19f; E.Platformer's, section 16h): a body thrown down by
// a hard hit turns its landing into a roll back onto its feet when jump, or the roll button, is pressed as it comes
// down. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without breakfall a press in the fall does nothing; with it and no
//      press, the same run
//   2. the Mover, a press in time: breakfell for a step, no lying down, the roll, on its feet sooner than any other way
//   3. which way it rolls: the way it was thrown, the stick's way, the way dodge(dir) said
//   4. the timing: too soon is the try spent, the first press counts, the window is the game's to set, a press on the
//      ground is the quick get-up it was
//   5. mercy: hits miss through the roll and the mercy time after; a forced hit lands, and is a new fall with a new try
//   6. where there is none: into the hazard, a hit that leaves it on the ground, a light hit
//   7. the Platformer: the same, by the same names: the press (jump or dash), the roll and its flip, its way, the timing
//   8. the Platformer's ground: the roll ends where the ground does, a spring has it, water has it
//   9. with every option on, random play with hard and light hits and presses, in both bodies: no error, no number
//      that is none, breakfell only on a landing that rolls; the same seed gives the same run
// Usage: node tools/moves/breakfall.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const HIT = 10;   // the step of the hit

// ---- the ground views: 16-unit cells, open ground with a pool (x 480 to 576)
const ROW = '.'.repeat(30) + '~'.repeat(6) + '....';
const field = () => new E.TileMap({ rows: Array.from({ length: 14 }, () => ROW), legend: { '~': { floor: 'water', block: true } } });
/** a Mover hit at step HIT: o its options; hit: knock's arguments; go(i, hero) the intent of step i; each(i, hero) before
 *  step i (the game's own calls). The log has every step */
function fall({ o = {}, at = [200, 104], hit = [0, { down: true }], go = () => ({}), each, steps = 330, map = field() }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)), R = { hero, log: [], nan: 0, err: null, hitOk: null };
  try {
    for (let i = 0; i < steps; i++) {
      if (i === HIT && hit) R.hitOk = hero.knock(hit[0], hit[1]);
      if (each) each(i, hero, R);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.mercy].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, g: hero.onGround, down: !!hero.downed, bf: hero.breakfell, act: hero.action ? hero.action.name : null, mercy: hero.mercy, inv: hero.invulnerable, haz: !!hero.inHazard, facing: hero.facing, rs });
    }
  } catch (e) { R.err = e; }
  R.land = R.log.findIndex(l => l.i > HIT && l.g); R.bf = R.log.findIndex(l => l.bf === true);
  R.up = R.log.findIndex(l => l.i > HIT && R.land >= 0 && l.i >= R.land && !l.down && !l.act && l.g);   // (on its feet, with the step its own)
  return R;
}
const sig = R => R.log.map(l => [l.x, l.y, l.z, l.g, l.down, l.act, l.mercy].join()).join('|');
const press = (...at) => i => ({ jumpPressed: at.includes(i) });
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : '';

console.log('\nThe breakfall (engine/my-3d2dge.js, sections 16h and 19f)\n');

console.log('1. asked for nothing, it is what it was');
const PLAIN = fall({}), LAND = PLAIN.land;
{
  const A = fall({ go: press(LAND - 12) }), B = fall({ each: (i, h) => { if (i === LAND - 12) h.dodge(); } });
  check('without breakfall a jump pressed in the fall does nothing: the same run, and no breakfell', fine(A) && sig(A) === sig(PLAIN) && A.log.every(l => !l.bf), why(A) || `it lands at +${LAND - HIT}, on its feet at +${PLAIN.up - HIT}`);
  check('and dodge() rolls nothing while it is knocked, as ever', fine(B) && sig(B) === sig(PLAIN));
  const C = fall({ o: { breakfall: true } });
  check('with breakfall and no press: the same run, number for number', fine(C) && sig(C) === sig(PLAIN) && C.bf < 0, why(C));
  check('a knockdown as it was: thrown, on its back, up after the get-up', PLAIN.hitOk === true && LAND > HIT + 30 && PLAIN.log[LAND].down && PLAIN.log[LAND + 30].rs.down === 1 && PLAIN.up > LAND + 120, `lands at +${LAND - HIT}, up at +${PLAIN.up - HIT}`);
}

console.log('\n2. the Mover, a press in time');
const QUICK = fall({ go: press(LAND + 2) });   // (the quick get-up: a jump pressed on the ground)
{
  const A = fall({ o: { breakfall: true }, go: press(LAND - 12) }), l = A.log[LAND];
  check('a jump pressed as it comes down: breakfell is true on the step it lands, and on that step only', fine(A) && A.bf === LAND && A.log.filter(q => q.bf === true).length === 1, why(A) || `landed at +${A.land - HIT}, breakfell at +${A.bf - HIT}`);
  check('it is not down: it rolls (the roll action), and the figure is never told to lie', !l.down && l.act === 'roll' && A.log.slice(LAND).every(q => !q.down && q.rs.down === undefined) && A.log.slice(LAND + 1, LAND + 40).every(q => q.rs.flip !== undefined), `${l.act}, flip ${f2(A.log[LAND + 20].rs.flip)} a sixth of a second in`);
  check('and it is on its feet sooner than it gets up, and sooner than the quick get-up', A.up > LAND && A.up < QUICK.up - 10 && QUICK.up < PLAIN.up - 30, `on its feet at +${A.up - HIT} steps; the quick get-up at +${QUICK.up - HIT}; the knockdown at +${PLAIN.up - HIT}`);
  const B = fall({ o: { breakfall: true }, go: press(LAND) });
  check('a press on the very step it lands is in time', B.bf === LAND);
  check('up to the landing the fall is the knockdown\'s own', A.log.slice(0, LAND).every((q, i) => q.x === PLAIN.log[i].x && q.z === PLAIN.log[i].z && q.down === PLAIN.log[i].down));
}

console.log('\n3. which way it rolls');
{
  const A = fall({ o: { breakfall: true }, go: press(LAND - 12) }), a0 = A.log[LAND], a1 = A.log[A.up];
  check('the way it was thrown, as far as a landing roll goes, and it ends facing that way', near(a1.x - a0.x, 40, 1) && near(a1.y, a0.y, .5) && near(Math.cos(a1.facing), 1, 1e-6), `${f1(a1.x - a0.x)} units on, facing ${f2(a1.facing)}`);
  const B = fall({ o: { breakfall: true }, go: i => ({ jumpPressed: i === LAND - 12, move: i >= LAND - 3 && i <= LAND ? [0, 1] : [0, 0] }) }), b0 = B.log[LAND], b1 = B.log[B.up];
  check('the stick pushed as it lands: that way, a dodge\'s length', B.bf === LAND && near(b1.y - b0.y, 34, 1) && near(b1.x, b0.x, .5), `${f1(b1.y - b0.y)} units south`);
  let got = 'none';
  const C = fall({ o: { breakfall: true }, each: (i, h) => { if (i === LAND - 12) got = h.dodge(Math.PI); } }), c0 = C.log[LAND], c1 = C.log[C.up];
  check('the roll button (dodge(dir)) in the fall is the press, and its way the roll\'s: back toward the blow', got === null && C.bf === LAND && near(c0.x - c1.x, 34, 1), `${f1(c0.x - c1.x)} units back west; dodge answered ${got}`);
  const D = fall({ o: { breakfall: true }, each: (i, h) => { if (i === LAND - 12) h.dodge(); } }), d0 = D.log[LAND], d1 = D.log[D.up];
  check('dodge() with no way: the way it was thrown', D.bf === LAND && near(d1.x - d0.x, 40, 1));
  const F = fall({ o: { breakfall: true }, hit: [[0, -1], { down: true }], go: press(LAND - 12) }), g0 = F.log[F.land], g1 = F.log[F.up];
  check('thrown another way, it rolls that way', F.bf === F.land && near(g0.y - g1.y, 40, 1) && near(g1.x, g0.x, .5), `${f1(g0.y - g1.y)} units north`);
}

console.log('\n4. the timing');
{
  const o = { breakfall: true };
  const A = fall({ o, go: press(LAND - 30) });
  check('pressed too soon (a quarter of a second before it lands) the try is spent: it lands on its back, as it did', fine(A) && A.bf < 0 && sig(A) === sig(PLAIN), why(A));
  const B = fall({ o, go: press(LAND - 30, LAND - 10) });
  check('and a second press in time does not count: the first of a fall is the try', B.bf < 0 && B.log[LAND].down);
  const C = fall({ o, go: press(LAND - 23) }), D = fall({ o, go: press(LAND - 26) });
  check('the window is breakfallTime (.2 s) before the landing', C.bf === LAND && D.bf < 0, '23 steps before: a breakfall; 26 before: none');
  const F = fall({ o: { breakfall: true, breakfallTime: .3 }, go: press(LAND - 34) }), G = fall({ o: { breakfall: true, breakfallTime: .05 }, go: press(LAND - 10) }), H = fall({ o: { breakfall: true, breakfallTime: .05 }, go: press(LAND - 5) });
  check('and the game\'s to set: wider, or narrow', F.bf === LAND && G.bf < 0 && H.bf === LAND);
  const I = fall({ o, go: press(LAND + 2) });
  check('a jump pressed once it lies there is the quick get-up it was, step for step', fine(I) && I.bf < 0 && sig(I) === sig(QUICK), `up at +${I.up - HIT}`);
  const J = fall({ o, go: press(LAND - 30, LAND + 2) });
  check('and after a try spent in the air, too', J.bf < 0 && sig(J) === sig(QUICK));
}

console.log('\n5. mercy');
{
  const o = { breakfall: true };
  const A = fall({ o, go: press(LAND - 12) }), free = A.up, end = A.log.findIndex(l => l.i > free && !l.inv);
  check('hits miss from the blow through the roll and the mercy time after it has the step again', A.log.slice(HIT, free + 1).every(l => l.inv) && near((end - free) * DT, .6, .03) && near(A.log[free].mercy, .6, .02), `mercy ${f2(A.log[free].mercy)} s as it comes up; hits land again ${f2((end - free) * DT)} s later`);
  let res = [];
  const B = fall({ o, go: press(LAND - 12), each: (i, h) => { if (i === LAND + 20 || i === LAND + 60) res.push(h.knock(Math.PI)); } });
  check('knock() in the roll answers false and changes nothing', res.join() === 'false,false' && sig(B) === sig(A));
  let forced = null;
  const C = fall({ o, go: i => ({ jumpPressed: i === LAND - 12 }), each: (i, h) => { if (i === LAND + 20) forced = h.knock(Math.PI, { down: true, force: true }); } });
  const land2 = C.log.findIndex(l => l.i > LAND + 21 && l.g);
  check('a forced hit in the roll lands: thrown down again, and with no press it lies', forced === true && C.log[LAND + 21].down && !C.log[LAND + 21].act && land2 > 0 && C.log[land2].down && C.log[land2 + 20].rs.down === 1);
  const D = fall({ o, go: i => ({ jumpPressed: i === LAND - 12 || i === LAND + 50 }), each: (i, h) => { if (i === LAND + 20) h.knock(Math.PI, { down: true, force: true }); } });
  const bf2 = D.log.filter(l => l.bf === true).map(l => l.i);
  check('and it is a new fall with a try of its own', bf2.length === 2 && bf2[0] === LAND && bf2[1] === land2, `breakfalls at +${bf2.map(i => i - HIT).join(' and +')}`);
  const F = fall({ o, go: press(LAND - 30), each: (i, h) => { if (i === LAND - 20) h.knock(0, { down: true, force: true }); } }), l2 = F.log.findIndex(l => l.i > LAND - 19 && l.g);
  const G = fall({ o, go: i => ({ jumpPressed: i === LAND - 30 || i === l2 - 6 }), each: (i, h) => { if (i === LAND - 20) h.knock(0, { down: true, force: true }); } });
  check('a try spent before a second hit in the air does not spoil the second fall', F.bf < 0 && G.bf === l2, `the second fall lands at +${l2 - HIT}`);
}

console.log('\n6. where there is none');
{
  const o = { breakfall: true };
  const W0 = fall({ at: [440, 104] }), wl = W0.log.findIndex(l => l.haz);
  const A = fall({ o, at: [440, 104], go: press(wl - 6) });
  check('thrown into the hazard, a press as it comes down is no breakfall', wl > 0 && A.bf < 0 && A.log.some(l => l.haz) && sig(A) === sig(W0), `in the water at +${wl - HIT}`);
  const S0 = fall({ o: { swim: true }, at: [440, 104] }), sl = S0.log.findIndex(l => l.rs.swim), S = fall({ o: { breakfall: true, swim: true }, at: [440, 104], go: press(sl - 6) });
  check('nor is it for a body that swims, thrown into the water: it comes up dazed, as it did', sl > 0 && S.bf < 0 && S.log.some(l => l.rs.swim) && sig(S) === sig(S0), `in the water at +${sl - HIT}`);
  const G0 = fall({ hit: [0, { down: true, up: 0 }] }), B = fall({ o, hit: [0, { down: true, up: 0 }], go: press(HIT + 1) });
  check('a hit that leaves it on the ground (up: 0): a press is the quick get-up, not a breakfall', B.bf < 0 && B.log[HIT].g && B.log[HIT].down && B.up < G0.up - 30, `up at +${B.up - HIT}, not +${G0.up - HIT}`);
  const L0 = fall({ hit: [0, {}], go: press(HIT + 20) }), C = fall({ o, hit: [0, {}], go: press(HIT + 20) });
  check('a light hit (a shove and a flinch) is as it was, press or no press', C.bf < 0 && sig(C) === sig(L0) && !L0.log[HIT + 5].down);
  const D = fall({ o: { breakfall: true, grab: true, lively: true }, go: press(LAND - 12), each: (i, h) => { if (i === LAND - 5) h.breakfall = false; } });
  check('switched off in the fall, the press is forgotten: it lands on its back', D.bf < 0 && D.log[LAND].down);
}

// ---- the side views: 16-unit tiles; a floor, a step down (x 320 to 416), a spring (x 480), a pool (x 544 to 608)
const TYPES = { 1: { style: 'stone' }, 2: { kind: 'water' }, 7: { bounce: 470 } };
const LEVEL = () => new E.PlatformMap({ rows: [' '.repeat(40), ' '.repeat(40), ' '.repeat(40), '#'.repeat(20) + ' '.repeat(6) + '####S###' + 'wwww' + '##', '#'.repeat(40)], legend: { '#': 1, w: 2, S: 7 }, types: TYPES });
const TOP = 32;
/** a Platformer hit at step HIT; the log has every step */
function side({ o = {}, at = [120, TOP], hit = [1, { down: true }], go = () => ({}), each, steps = 330, map = LEVEL() }) {
  const hero = new E.Platformer(Object.assign({ x: at[0], z: at[1] }, o)), R = { hero, log: [], nan: 0, err: null, hitOk: null };
  try {
    for (let i = 0; i < steps; i++) {
      if (i === HIT && hit) R.hitOk = hero.knock(hit[0], hit[1]);
      if (each) each(i, hero, R);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.z, hero.vx, hero.vz, hero.mercy].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      R.log.push({ i, x: hero.x, z: hero.z, vx: hero.vx, g: hero.onGround, down: !!hero.downed, bf: hero.breakfell, roll: hero._bfU > 0, mercy: hero.mercy, inv: hero.invulnerable, facing: hero.facing, stun: hero.stun, sw: !!hero.swimming, sprung: !!hero.sprung, rs });
    }
  } catch (e) { R.err = e; }
  R.land = R.log.findIndex(l => l.i > HIT && l.g); R.bf = R.log.findIndex(l => l.bf === true);
  R.up = R.log.findIndex(l => R.land >= 0 && l.i >= R.land && !l.down && !l.roll && l.g);
  return R;
}
const sigP = R => R.log.map(l => [l.x, l.z, l.g, l.down, l.mercy, l.stun].join()).join('|');

console.log('\n7. the Platformer: the same, by the same names');
const PP = side({}), PL = PP.land, PQ = side({ go: press(PL + 2) });
{
  const o = { breakfall: true };
  const A = side({ go: press(PL - 12) }), B = side({ o });
  check('without breakfall a press in the fall does nothing; with it and no press, the same run', fine(A) && fine(B) && sigP(A) === sigP(PP) && sigP(B) === sigP(PP) && B.bf < 0 && A.log.every(l => !l.bf), why(A) || why(B) || `it lands at +${PL - HIT}, on its feet at +${PP.up - HIT}`);
  const C = side({ o, go: press(PL - 12) }), l = C.log[PL];
  check('a jump pressed as it comes down: breakfell on the step it lands, and on that step only; it is not down', fine(C) && C.bf === PL && C.log.filter(q => q.bf === true).length === 1 && !l.down && C.log.slice(PL).every(q => !q.down && q.rs.down === undefined), why(C));
  const fl = C.log.slice(PL + 1, C.up).map(q => q.rs.flip), rising = fl.every((v, k) => v !== undefined && (!k || v >= fl[k - 1]));
  check('it rolls for .4 s, the rig told flip from 0 to 1 and no air, and is on its feet', rising && fl[fl.length - 1] > .95 && near((C.up - PL) * DT, .4, .02) && C.log.slice(PL + 1, C.up).every(q => q.rs.air === false) && C.log[C.up + 1].rs.flip === undefined, `${C.up - PL} steps, flip ${f2(fl[0])} to ${f2(fl[fl.length - 1])}`);
  check('sooner than it gets up, and sooner than the quick get-up', C.up < PQ.up - 10 && PQ.up < PP.up - 30, `on its feet at +${C.up - HIT}; the quick get-up at +${PQ.up - HIT}; the knockdown at +${PP.up - HIT}`);
  check('the way it was thrown, some 36 units, facing the way it rolled', near(C.log[C.up].x - l.x, 36, 3) && C.log[C.up].facing === 1 && near(C.log[C.up].vx, 0, 1e-9), `${f1(C.log[C.up].x - l.x)} units on`);
  const D = side({ o, go: i => ({ jumpPressed: i === PL - 12, x: i >= PL - 3 && i <= PL ? -1 : 0 }) });
  check('the stick pushed as it lands: that way', D.bf === PL && near(l.x - D.log[D.up].x, 36, 3) && D.log[D.up].facing === -1, `${f1(l.x - D.log[D.up].x)} units back`);
  const F = side({ o: { breakfall: true, dash: 220 }, go: i => ({ dash: i === PL - 12 }) }), G = side({ o, go: i => ({ dash: i === PL - 12 }) });
  check('a dash press is the press where it has a dash, and none where it has not', F.bf === PL && G.bf < 0);
  const H = side({ o, go: press(PL - 30) }), I = side({ o, go: press(PL - 30, PL - 10) }), J = side({ o, go: press(PL - 23) }), K = side({ o: { breakfall: true, breakfallTime: .3 }, go: press(PL - 34) });
  check('too soon is the try spent, the first press counts, and the window is breakfallTime', H.bf < 0 && sigP(H) === sigP(PP) && I.bf < 0 && J.bf === PL && K.bf === PL);
  const L = side({ o, go: press(PL + 2) });
  check('a jump pressed once it lies there is the quick get-up it was, step for step', L.bf < 0 && sigP(L) === sigP(PQ));
  const free = C.up, end = C.log.findIndex(q => q.i > free && !q.inv);
  check('hits miss through the roll and the mercy time after', C.log.slice(HIT, free + 1).every(q => q.inv) && near((end - free) * DT, .6, .03), `hits land again ${f2((end - free) * DT)} s after it is up`);
  let forced = null;
  const M = side({ o, go: press(PL - 12), each: (i, h) => { if (i === PL + 15) forced = h.knock(-1, { down: true, force: true }); } });
  check('a forced hit in the roll lands: the roll is over and it is thrown down again', forced === true && M.log[PL + 15].down && !M.log[PL + 15].roll && M.log[PL + 15].rs.flip === undefined);
}

console.log('\n8. the Platformer\'s ground');
{
  const o = { breakfall: true };
  // thrown east from x 262: it lands near the step's edge (x 320) and the roll goes over it
  const A0 = side({ at: [262, TOP] }), al = A0.land, A = side({ o, at: [262, TOP], go: press(al - 12) });
  const off = A.log.findIndex(l => l.i > al && !l.g), on2 = A.log.findIndex(l => l.i > off && l.g);
  check('the roll ends where the ground does: off the edge it falls, and lands on its feet', A.bf === al && off > al && off < al + 48 && !A.log[off].roll && on2 > off && !A.log[on2].down && near(A.log[on2].z, 16, .5) && A.log.slice(al).every(l => !l.down), `landed at x ${f1(A.log[al].x)}, off the edge ${off - al} steps on, down the step at z ${f1(A.log[on2].z)}`);
  // onto the spring (x 480 to 496)
  let sx = -1;
  const first = T => T.log.findIndex(l => l.i > HIT && (l.g || l.sprung));   // (where it first comes down)
  for (let x = 400; x < 470 && sx < 0; x += 2) { const T = side({ at: [x, TOP], steps: 120 }), k = first(T); if (k > 0 && T.log[k].sprung) sx = x; }
  const S0 = side({ at: [sx, TOP] }), sl = first(S0), S = side({ o, at: [sx, TOP], go: press(sl - 12) });
  check('a spring it lands on has it, as it did: no breakfall there', sx > 0 && S.bf < 0 && sigP(S) === sigP(S0) && !S0.log[sl].down, `thrown from x ${sx}, on the spring at +${sl - HIT}`);
  // into the pool (x 544 to 608)
  const W0 = side({ at: [520, TOP] }), wet = W0.log.findIndex(l => l.sw), W = side({ o, at: [520, TOP], go: press(wet - 4) });
  check('thrown into water it comes to, dazed, as it did: no breakfall there', wet > 0 && W.bf < 0 && sigP(W) === sigP(W0), `in the water at +${wet - HIT}`);
}

console.log('\n9. with every option on, random play with hits and presses');
{
  const mover = seed => {
    const rnd = rng(seed); let c = {}, bad = '', n = 0;
    const R = fall({ hit: null, steps: 9000, o: { breakfall: true, climbAny: true, glide: true, crawl: true, acrobatics: true, grab: true, lively: true, swim: seed % 2 === 0, ledge: true, analog: seed % 3 === 0, bonk: true, airSteer: true, landBySpeed: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, plunge: true, stumble: true, hotGround: true, cut: .45 },
      go: i => { if (i % 25 === 0) { const a = rnd() * 6.283, m = rnd() < .2 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, crouch: rnd() < .1, jump: rnd() < .5, jumpPressed: rnd() < .35 }; } else c = Object.assign({}, c, { jumpPressed: rnd() < .03 }); return c; },
      each: (i, h) => { const r = rnd(); if (r < .006) h.knock(rnd() * 6.283, { down: rnd() < .7, force: rnd() < .2 }); else if (r < .012) h.dodge(rnd() < .5 ? undefined : rnd() * 6.283); if (h.inHazard && rnd() < .05) h.respawn(); } });
    R.log.forEach((l, k) => { if (l.bf === true) { n++; const p = R.log[k - 1]; if (!bad && !(l.g && !l.down && l.act === 'roll' && p && p.down && !p.g)) bad = `step ${l.i}: breakfell with ground ${l.g}, down ${l.down}, action ${l.act}, before it down ${p && p.down}, ground ${p && p.g}`; } });
    return { R, bad, n, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.down, l.act].join()).join('|') };
  };
  let ok = true, detail = '', tot = 0;
  for (const seed of [3, 14, 15, 92, 65, 35]) { const A = mover(seed); tot += A.n; if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('the Mover, six runs of 9000 steps: no error, no number that is none, breakfell only on a landing that rolls', ok && tot > 5, detail || `${tot} breakfalls`);
  check('the same seed gives the same run', mover(7).sig === mover(7).sig);
  const plat = seed => {
    const rnd = rng(seed); let c = {}, bad = '', n = 0;
    const R = side({ hit: null, steps: 9000, at: [60 + rnd() * 200, TOP], o: { breakfall: true, ledge: true, crouch: true, lively: true, dash: 220, airJumps: 1, wallJump: true, wallCling: true, momentum: seed % 2 === 0, acrobatics: seed % 3 === 0, grab: true, gripSlip: true, kickOff: true, plunge: true },
      go: i => { if (i % 30 === 0) c = { x: rnd() < .15 ? 0 : rnd() < .55 ? 1 : -1, jump: rnd() < .6, jumpPressed: rnd() < .4, up: rnd() < .2, down: rnd() < .1, dash: rnd() < .2 }; else c = Object.assign({}, c, { jumpPressed: rnd() < .03, dash: false }); return c; },
      each: (i, h) => { if (rnd() < .006) h.knock(rnd() < .5 ? -1 : 1, { down: rnd() < .7, force: rnd() < .2 }); if (h.z < -40) { h.x = 100; h.z = TOP; h.vx = h.vz = 0; h.downed = false; h.mercy = 0; } } });
    R.log.forEach((l, k) => { if (l.bf === true) { n++; const p = R.log[k - 1]; if (!bad && !(l.g && !l.down && l.roll && p && p.down && !p.g)) bad = `step ${l.i}: breakfell with ground ${l.g}, down ${l.down}, rolling ${l.roll}`; } if (!bad && l.roll && (l.down || l.rs.flip === undefined)) bad = `step ${l.i}: rolling with down ${l.down}, flip ${l.rs.flip}`; });
    return { R, bad, n, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.z, l.down, l.roll].join()).join('|') };
  };
  let okP = true, detP = '', nP = 0;
  for (const seed of [1, 2, 3, 4, 5, 6]) { const A = plat(seed); nP += A.n; if (!fine(A.R) || A.bad) { okP = false; detP = detP || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('the Platformer, six runs of 9000 steps: the same holds', okP && nP > 5, detP || `${nP} breakfalls`);
  check('and the same seed gives the same run', plat(9).sig === plat(9).sig);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nbreakfall: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nbreakfall: all passed');
process.exit(problems.length ? 1 : 0);
