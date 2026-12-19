// Hits by side and weight (engine/my-3d2dge.js: E.Mover's hitSides, section 19g; E.Platformer's, section 16i): a hit is
// a flinch, a stagger or a knockdown by its weight, the body keeps the way it faces, and the figure is told where the
// blow came from. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without hitSides a weight is not read and the figure is told no side;
//      with it, a hit that is told to turn is the hit it was
//   2. the weight: a flinch on its feet, a stagger with the hop it had, off its feet; the names; what lies between;
//      what a hit is given itself stands
//   3. the side: it keeps its facing; thrown away from the side it was hit on; the figure's hitFrom from in front,
//      behind, its right and its left, and hitK, while it is hurt or down and no longer; no public field for either
//   4. beside the rest: a flinch on a running body is a stumble (with stumble); afloat nothing throws it down; a
//      breakfall is a breakfall; a slipped grip is a slipped grip
//   5. the Platformer: the same, by the same names; the old call is as it was
//   6. with every option on, random play with hits of every weight from every side, in both bodies: no error, no
//      number that is none, the figure told a side only while it is hurt or down; the same seed gives the same run
//   7. the weight dies away: all of it for .05 of a second, then down to a tenth of it as the stun ends (a
//      knockdown's in half a second), never 0; a second blow raises it again, and the figure shows that blow
// Usage: node tools/moves/hit-sides.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const HIT = 40, PI = Math.PI;   // the step of the hit

// ---- the ground views: 16-unit cells, open ground with a pool (x 480 to 576)
const ROW = '.'.repeat(30) + '~'.repeat(6) + '....';
const field = () => new E.TileMap({ rows: Array.from({ length: 14 }, () => ROW), legend: { '~': { floor: 'water', block: true } } });
/** a Mover facing east, hit at step HIT: o its options; hit: knock's arguments; go(i, hero) the intent of step i. The log
 *  has every step */
function take({ o = {}, at = [200, 104], hit = [0, {}], go = () => ({}), each, steps = 330, map = field() }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)), R = { hero, log: [], nan: 0, err: null, hitOk: null };
  try {
    for (let i = 0; i < steps; i++) {
      if (i === HIT && hit) R.hitOk = hero.knock(hit[0], hit[1]);
      if (each) each(i, hero, R);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.mercy].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, g: hero.onGround, down: !!hero.downed, stun: hero.stun, sp: Math.hypot(hero.vx, hero.vy), act: hero.action ? hero.action.name : null, mercy: hero.mercy, facing: hero.facing, st: hero.stumbling || 0, bf: hero.breakfell, sw: !!hero.swimming, hurt: hero.stun > 0 || !!hero.downed, rs });
    }
  } catch (e) { R.err = e; }
  const h = R.log[HIT], b = R.log[HIT - 1];
  R.free = R.log.findIndex(l => l.i >= HIT && !(l.stun > 0) && !l.down && !l.act);   // (the step it has the step again)
  R.air = R.log.slice(HIT).filter(l => !l.g).length; R.top = Math.max(...R.log.slice(HIT).map(l => l.z));
  R.dx = R.log[R.log.length - 1].x - b.x; R.dy = R.log[R.log.length - 1].y - b.y; R.v0 = h.sp;
  return R;
}
const sig = R => R.log.map(l => [l.x, l.y, l.z, l.g, l.down, l.act, l.mercy, l.stun, l.facing].join()).join('|');
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : '';
const ON = { hitSides: true }, told = R => R.log[HIT + 1].rs;   // (told: what the figure is told just after the hit)

console.log('\nHits by side and weight (engine/my-3d2dge.js, sections 16i and 19g)\n');

console.log('1. asked for nothing, it is what it was');
const OLD = take({}), OLDD = take({ hit: [0, { down: true }] });
{
  const A = take({ hit: [0, { weight: .3 }] }), B = take({ hit: [0, { weight: 'down' }] });
  check('without hitSides a weight is not read: the same shove and flinch, and the figure is told no side', fine(A) && sig(A) === sig(OLD) && sig(B) === sig(OLD) && A.log.every(l => l.rs.hitFrom === undefined && l.rs.hitK === undefined), why(A));
  const C = take({ o: ON, hit: [0, { turn: true }] }), D = take({ o: ON, hit: [0, { down: true, turn: true }] });
  check('with it, a hit told to turn to the blow is the hit it was, step for step: the shove and flinch, and the knockdown', fine(C) && fine(D) && sig(C) === sig(OLD) && sig(D) === sig(OLDD), why(C) || why(D));
  const F = take({ o: ON, hit: null }), G = take({ hit: null });
  check('and with no hit there is no word of it', sig(F) === sig(G) && F.log.every(l => l.rs.hitFrom === undefined && l.rs.hitK === undefined));
}

console.log('\n2. the weight');
{
  const A = take({ o: ON, hit: [0, { weight: 'flinch' }] }), A2 = take({ o: ON, hit: [0, { weight: .3 }] });
  check('a flinch (.3): a short shove on its feet, no hop, and the step is its own again in .15 s', fine(A) && A.hitOk === true && A.air === 0 && A.top === 0 && near(A.v0, 45, 3) && A.dx > 1 && A.dx < 6 && near((A.free - HIT) * DT, .15, .02) && !A.log[HIT].down && sig(A) === sig(A2), why(A) || `shoved at ${f1(A.v0)}, ${f1(A.dx)} units, no step off the ground, free after ${A.free - HIT} steps`);
  const B = take({ o: ON, hit: [0, { weight: 'stagger' }] }), B2 = take({ o: ON, hit: [0, {}] });
  check('a stagger (.6) is the hit with no weight: the shove and the hop it had', sig(B) === sig(B2) && B.air > 20 && B.log.every((l, k) => l.x === OLD.log[k].x && l.z === OLD.log[k].z && l.stun === OLD.log[k].stun), `${f1(B.dx)} units, ${B.air} steps in the air, free after ${B.free - HIT} steps`);
  const C = take({ o: ON, hit: [0, { weight: 'down' }] }), C2 = take({ o: ON, hit: [0, { down: true }] }), C3 = take({ o: ON, hit: [0, { weight: 1 }] });
  check('off its feet (1) is { down: true }: thrown down, lying, the get-up', sig(C) === sig(C2) && sig(C3) === sig(C2) && C.log[HIT].down && C.log.every((l, k) => l.x === OLDD.log[k].x && l.z === OLDD.log[k].z && l.down === OLDD.log[k].down), `${f1(C.dx)} units, free after ${C.free - HIT} steps`);
  const W = [.1, .3, .45, .5, .6, .8, .84, .85, .9, 1].map(w => ({ w, R: take({ o: ON, hit: [0, { weight: w }] }) }));
  const hop = W.map(q => q.R.air > 0), dn = W.map(q => q.R.log[HIT].down), far = W.map(q => q.R.dx);
  check('between: up to .45 on its feet, up to .85 a hop, from .85 down; the heavier the hit the further it goes, within each', hop.join() === 'false,false,false,true,true,true,true,true,true,true' && dn.join() === 'false,false,false,false,false,false,false,true,true,true' && far[0] < far[1] && far[1] < far[2] && far[3] < far[4] && far[4] < far[5] && far[7] < far[8] && far[8] < far[9], W.map(q => `${q.w}: ${f1(q.R.dx)}`).join(', '));
  check('and the figure is told the weight: hitK', W.every(q => near(told(q.R).hitK, q.w, 1e-9)) && near(told(B2).hitK, .6) && near(told(C2).hitK, 1));
  const D = take({ o: ON, hit: [0, { weight: .3, speed: 200 }] }), F = take({ o: ON, hit: [0, { weight: .3, up: 60 }] }), G = take({ o: ON, hit: [0, { weight: .3, stun: .5 }] });
  check('what a hit is given itself stands: its speed, its hop, its stun', near(D.v0, 200, 12) && D.air === 0 && F.air > 10 && near((G.free - HIT) * DT, .5, .02), `${f1(D.v0)} a second; ${F.air} steps in the air; free after ${f2((G.free - HIT) * DT)} s`);
  const H = take({ o: ON, hit: [0, { weight: 1, down: false }] }), I = take({ o: ON, hit: [0, { weight: .3, down: true }] });
  check('and so does down: a heavy hit told not to throw it down is a stagger (.84), a light one told to is a knockdown (.85)', !H.log[HIT].down && near(told(H).hitK, .84) && I.log[HIT].down && near(told(I).hitK, .85));
  const J = take({ o: ON, hit: [0, { weight: 7 }] }), K = take({ o: ON, hit: [0, { weight: -2 }] }), L = take({ o: ON, hit: [0, { weight: 'feather' }] });
  check('a weight out of bounds is brought in, and a name that is none is a stagger', near(told(J).hitK, 1) && near(K.log[HIT].rs.hitK, .05) && K.air === 0 && near(told(L).hitK, .6));
}

console.log('\n3. the side');
{
  // the body faces east; the blow comes from...
  const from = { front: [{ x: 240, y: 104 }, PI, 0], behind: [{ x: 160, y: 104 }, 0, PI], right: [{ x: 200, y: 144 }, -PI / 2, PI / 2], left: [{ x: 200, y: 64 }, PI / 2, -PI / 2] };
  let ok = true, detail = [];
  for (const [name, [who, away, rel]] of Object.entries(from)) {
    const R = take({ o: ON, hit: [who, { weight: .6 }] }), e = R.log[R.log.length - 1], went = Math.atan2(R.dy, R.dx), hurt = R.log.filter(l => l.hurt), said = hurt.map(l => l.rs.hitFrom);
    const good = fine(R) && R.log.every(l => near(l.facing, 0, 1e-9)) && Math.abs(Math.atan2(Math.sin(went - away), Math.cos(went - away))) < .01 && hurt.length > 20 && said.every(v => v !== undefined && Math.abs(Math.atan2(Math.sin(v - rel), Math.cos(v - rel))) < 1e-6) && hurt.slice(0, 6).every(l => l.rs.hitK === .6) && hurt.every(l => l.rs.hitK >= .06 - 1e-12 && l.rs.hitK <= .6) && R.log.filter(l => !l.hurt).every(l => l.rs.hitFrom === undefined && l.rs.hitK === undefined);
    if (!good) ok = false; detail.push(`${name}: thrown ${f2(went)}, told ${f2(said[0])}`);
  }
  check('it keeps the way it faces, is thrown away from the side it was hit on, and the figure is told the side from the way it faces (0 in front, + its right hand, pi behind) while it is hurt, and no longer', ok, detail.join('; '));
  const A = take({ o: ON, hit: [{ x: 160, y: 104 }, { down: true }] }), dn = A.log.filter(l => l.down);
  check('thrown down from behind it goes forward, facing as it did, and the figure is told so all the while it is down', A.dx > 40 && A.log.every(l => near(l.facing, 0, 1e-9) || l.act === 'getUp') && dn.length > 100 && dn.every(l => near(Math.abs(l.rs.hitFrom), PI, 1e-6) && l.rs.hitK >= .1 - 1e-12 && l.rs.hitK <= 1 && (l.rs.down === 1 || l.act === 'getUp')) && dn.some(l => l.act === 'getUp'), `${f1(A.dx)} units forward, ${dn.length} steps down, the get-up among them`);
  const B = take({ o: ON, at: [200, 104], hit: [PI / 4, { weight: .6 }] });
  check('a blow on a slant: thrown south-east, the figure is told it came from behind its left shoulder', near(angle(told(B).hitFrom, -3 * PI / 4), 0, 1e-9) && near(told(B).hitK, .6) && B.hero.hitK === undefined && B.hero.hitFrom === undefined, `thrown ${f2(PI / 4)}, told ${f2(told(B).hitFrom)}; the body itself keeps no public word of it`);
  const C = take({ o: ON, hit: [{ x: 160, y: 104 }, { weight: .6 }], each: (i, h) => { if (i === HIT + 150) h.knock({ x: 240, y: h.y }, { weight: .3 }); } });
  check('a second hit, from the other side: its side and its weight', near(C.log[HIT + 152].rs.hitFrom, 0, 1e-6) && C.log[HIT + 152].rs.hitK === .3 && near(Math.abs(C.log[HIT + 5].rs.hitFrom), PI, 1e-6));
  const D = take({ o: Object.assign({ analog: true }, ON), hit: [{ x: 200, y: 144 }, { weight: .6 }] });
  check('an analog body the same', D.log.filter(l => l.hurt).every(l => near(l.rs.hitFrom, PI / 2, 1e-6)) && D.log.filter(l => l.hurt).length > 20);
}
function angle(a, b) { return Math.atan2(Math.sin(a - b), Math.cos(a - b)); }

console.log('\n4. beside the rest');
{
  const run = i => ({ move: [1, 0] });
  const A = take({ o: { hitSides: true, stumble: true }, go: run, hit: [{ x: 0, y: 104 }, { weight: 'flinch' }] }), l = A.log[HIT];
  check('with stumble, a flinch that meets it running is a stumble the way of the blow: no stun, the run goes on', fine(A) && A.hitOk === true && l.st > 0 && !(l.stun > 0) && A.log.slice(HIT, HIT + 55).every(q => q.st > 0 && q.rs.stumble !== undefined && q.g) && A.log[HIT + 80].sp > 80 && A.hero.stumbled === null, why(A) || `stumbling ${f2(A.log[HIT + 20].st)} a sixth of a second in, running at ${f1(A.log[HIT + 80].sp)} after`);
  let second = null;
  const B = take({ o: { hitSides: true, stumble: true }, go: run, hit: [{ x: 0, y: 104 }, { weight: 'flinch' }], each: (i, h) => { if (i === HIT + 30) second = h.knock({ x: 0, y: 104 }, { weight: 'flinch' }); } });
  check('the mercy time runs from it: a hit just after misses', second === false && near(A.log[HIT].mercy, .6, .02));
  const C = take({ o: { hitSides: true, stumble: true }, hit: [{ x: 0, y: 104 }, { weight: 'flinch' }] }), D = take({ o: ON, go: run, hit: [{ x: 0, y: 104 }, { weight: 'flinch' }] }), F = take({ o: { hitSides: true, stumble: true }, go: run, hit: [{ x: 0, y: 104 }, { weight: 'stagger' }] });
  check('standing, or with no stumble, a flinch is a flinch; and a stagger is a stagger at any speed', C.log[HIT].stun > 0 && !C.log[HIT].st && D.log[HIT].stun > 0 && !D.log[HIT].st && F.log[HIT].stun > 0 && !F.log[HIT].st && F.air > 20);
  // afloat (the pool: x 480 to 576)
  const W = take({ o: { hitSides: true, swim: true }, at: [528, 104], hit: [0, { weight: 'down' }] });
  check('afloat nothing throws it down: a heavy hit is a flinch in the water, told as a stagger', W.log[HIT - 1].sw && !W.log[HIT].down && W.log[HIT].stun > 0 && near(told(W).hitK, .84));
  const G0 = take({ o: { hitSides: true, breakfall: true }, hit: [{ x: 160, y: 104 }, { weight: 'down' }] }), land = G0.log.findIndex(q => q.i > HIT && q.g);
  const G = take({ o: { hitSides: true, breakfall: true }, hit: [{ x: 160, y: 104 }, { weight: 'down' }], go: i => ({ jumpPressed: i === land - 10 }) });
  check('with breakfall, a knockdown by its weight is one to break', G.log[land].bf === true && G.log[land].act === 'roll' && !G.log[land].down);
  // on a wall, with gripSlip: a first hit is a slip whatever its weight short of a knockdown
  const wall = () => new E.TileMap({ rows: Array.from({ length: 10 }, () => '....####....'), legend: { '#': 1 }, types: { 1: { h: 80 } } });
  const climb = hitO => { let res = null, at = -1, hand = 0; const R = take({ map: wall(), at: [30, 72], hit: null, steps: 200, o: { hitSides: true, gripSlip: true, climbAny: true, staminaMax: 100 }, go: (i, h) => h.wall ? {} : { move: [1, 0], jumpPressed: i === 20 || (i > 20 && !h.onGround && i % 4 === 0) }, each: (i, h) => { if (h.wall && at < 0 && i > 60) { at = i; res = h.knock(0, hitO); } else if (i === at + 5) hand = h.slipHand; } }); return { R, res, at, hand }; };
  const H = climb({ weight: .6 }), H2 = climb({ weight: 'down' });
  check('holding on with gripSlip, a first hit short of a knockdown is a slipped grip as it was, and one that throws it down throws it down', H.at > 0 && H.res === true && Math.abs(H.hand) === 1 && !!H.R.hero.wall && H2.at > 0 && H2.res === true && H2.R.log[H2.at].down && !H2.R.hero.wall, `on the wall at step ${H.at}: hand ${H.hand} off and it holds; a knockdown: off the wall`);
}

// ---- the side views
const LEVEL = () => new E.PlatformMap({ rows: [' '.repeat(40), ' '.repeat(40), ' '.repeat(40), '#'.repeat(40)], legend: { '#': 1 }, types: { 1: { style: 'stone' } } });
/** a Platformer facing east, hit at step HIT */
function side({ o = {}, at = [320, 16], hit = [1, {}], go = () => ({}), each, steps = 330 }) {
  const map = LEVEL(), hero = new E.Platformer(Object.assign({ x: at[0], z: at[1] }, o)), R = { hero, log: [], nan: 0, err: null, hitOk: null };
  try {
    for (let i = 0; i < steps; i++) {
      if (i === HIT && hit) R.hitOk = Array.isArray(hit[1]) ? hero.knock(hit[0], ...hit[1]) : hero.knock(hit[0], hit[1]);
      if (each) each(i, hero, R);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.z, hero.vx, hero.vz, hero.mercy].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      R.log.push({ i, x: hero.x, z: hero.z, vx: hero.vx, g: hero.onGround, down: !!hero.downed, stun: hero.stun, mercy: hero.mercy, facing: hero.facing, hurt: !!hero.downed || (hero.stun > 0 && !!hero._knS), rs });
    }
  } catch (e) { R.err = e; }
  R.free = R.log.findIndex(l => l.i >= HIT && !(l.stun > 0) && !l.down);
  R.air = R.log.slice(HIT).filter(l => !l.g).length; R.dx = R.log[R.log.length - 1].x - R.log[HIT - 1].x; R.v0 = Math.abs(R.log[HIT].vx);
  return R;
}
const sigP = R => R.log.map(l => [l.x, l.z, l.g, l.down, l.mercy, l.stun, l.facing].join()).join('|');

console.log('\n5. the Platformer: the same, by the same names');
{
  const P0 = side({}), P0D = side({ hit: [1, { down: true }] });
  const A = side({ hit: [1, { weight: .3 }] }), B = side({ o: ON, hit: [1, { turn: true }] }), B2 = side({ o: ON, hit: [1, { down: true, turn: true }] });
  check('without hitSides a weight is not read; with it, a hit told to turn is the hit it was', fine(A) && fine(B) && sigP(A) === sigP(P0) && A.log.every(l => l.rs.hitFrom === undefined) && sigP(B) === sigP(P0) && sigP(B2) === sigP(P0D), why(A) || why(B));
  const C = side({ o: ON, hit: [1, { weight: 'flinch' }] });
  check('a flinch: a short shove on its feet, no hop, .15 s', C.air === 0 && near(C.v0, 65, 6) && C.dx > 2 && C.dx < 10 && near((C.free - HIT) * DT, .15, .02), `shoved at ${f1(C.v0)}, ${f1(C.dx)} units, free after ${C.free - HIT} steps`);
  const D = side({ o: ON, hit: [1, {}] }), D2 = side({ o: ON, hit: [1, { weight: 'stagger' }] }), F = side({ o: ON, hit: [1, { weight: 'down' }] }), F2 = side({ o: ON, hit: [1, { down: true }] });
  check('a stagger is the hit with no weight, off its feet is { down: true }: thrown as they were', sigP(D) === sigP(D2) && sigP(F) === sigP(F2) && D.log.every((l, k) => l.x === P0.log[k].x && l.z === P0.log[k].z) && F.log.every((l, k) => l.x === P0D.log[k].x && l.z === P0D.log[k].z && l.down === P0D.log[k].down));
  const hurtD = D.log.filter(l => l.hurt), G = side({ o: ON, hit: [-1, { weight: .6 }] }), hurtG = G.log.filter(l => l.hurt);
  check('it keeps the way it faces; thrown east by a blow from behind the figure is told pi, thrown west by one from in front 0', D.log.every(l => l.facing === 1) && G.log.every(l => l.facing === 1) && D.dx > 10 && G.dx < -10 && hurtD.length > 20 && hurtD.every(l => l.rs.hitFrom === PI && l.rs.hitK >= .06 - 1e-12 && l.rs.hitK <= .6) && hurtG.every(l => l.rs.hitFrom === 0) && D.log.filter(l => !l.hurt).every(l => l.rs.hitFrom === undefined && l.rs.hitK === undefined), `${hurtD.length} steps hurt`);
  const dn = F.log.filter(l => l.down);
  check('down, the figure is told the side and the weight until it is up', dn.length > 100 && dn.every(l => l.rs.hitFrom === PI && l.rs.hitK >= .1 - 1e-12 && l.rs.hitK <= 1) && dn.slice(0, 60).every(l => l.rs.down === 1), `${dn.length} steps down`);
  check('and the weight: a flinch .3, off its feet 1', near(told(C).hitK, .3) && told(C).hitFrom === PI && near(told(F).hitK, 1));
  const H = side({ o: ON, hit: [1, [130, 170, .3]] }), H0 = side({ hit: [1, [130, 170, .3]] });
  check('the old call, knock(dir, speed, up, stun), is as it was, and tells the figure nothing', sigP(H) === sigP(H0) && H.log.every(l => l.rs.hitFrom === undefined));
  const I = side({ o: { hitSides: true, breakfall: true }, hit: [1, { weight: 1 }] }), il = I.log.findIndex(q => q.i > HIT && q.g), J = side({ o: { hitSides: true, breakfall: true }, hit: [1, { weight: 1 }], go: i => ({ jumpPressed: i === il - 10 }) });
  check('with breakfall, a knockdown by its weight is one to break', J.hero && J.log[il].down === false && J.log.some(l => l.rs.flip !== undefined));
}

console.log('\n6. with every option on, random play with hits of every weight from every side');
{
  const WT = [undefined, 'flinch', 'stagger', 'down', .2, .5, .7, .95];
  const mover = seed => {
    const rnd = rng(seed); let c = {}, bad = '', n = [0, 0, 0, 0];
    const R = take({ hit: null, steps: 9000, o: { hitSides: true, breakfall: true, climbAny: true, glide: true, crawl: true, acrobatics: true, grab: true, lively: true, swim: seed % 2 === 0, ledge: true, analog: seed % 3 === 0, bonk: true, airSteer: true, landBySpeed: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, plunge: true, stumble: true, hotGround: true, cut: .45 },
      go: i => { if (i % 25 === 0) { const a = rnd() * 6.283, m = rnd() < .2 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, crouch: rnd() < .1, jump: rnd() < .5, jumpPressed: rnd() < .35 }; } else c = Object.assign({}, c, { jumpPressed: rnd() < .03 }); return c; },
      each: (i, h) => { if (rnd() < .008) { const w = WT[Math.floor(rnd() * WT.length)], st0 = h.stumbling > 0; if (h.knock(rnd() * 6.283, { weight: w, force: rnd() < .2, turn: rnd() < .2 ? true : undefined })) n[h.downed ? 2 : h.stumbling > 0 && !st0 ? 3 : h.rigState().hitK <= .45 ? 0 : 1]++; } if (h.inHazard && rnd() < .05) h.respawn(); } });
    R.log.forEach(l => { if (!bad && ((l.rs.hitFrom !== undefined) !== (l.rs.hitK !== undefined) || (l.rs.hitK !== undefined && !(l.hurt && l.rs.hitK > 0 && l.rs.hitK <= 1 && Math.abs(l.rs.hitFrom) <= PI + 1e-9)))) bad = `step ${l.i}: told hitFrom ${l.rs.hitFrom}, hitK ${l.rs.hitK}, hurt ${l.hurt}`; });
    return { R, bad, n, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.down, l.act, l.facing].join()).join('|') };
  };
  let ok = true, detail = '', tot = [0, 0, 0, 0];
  for (const seed of [3, 14, 15, 92, 65, 35]) { const A = mover(seed); A.n.forEach((v, k) => { tot[k] += v; }); if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('the Mover, six runs of 9000 steps: no error, no number that is none, the figure told a side and a weight only while it is hurt or down', ok && tot.slice(0, 3).every(v => v > 3) && tot[3] > 0, detail || `${tot[0]} flinches, ${tot[1]} staggers, ${tot[2]} knockdowns, ${tot[3]} stumbles`);
  check('the same seed gives the same run', mover(7).sig === mover(7).sig);
  const plat = seed => {
    const rnd = rng(seed); let c = {}, bad = '', n = 0;
    const R = side({ hit: null, steps: 9000, at: [100 + rnd() * 400, 16], o: { hitSides: true, breakfall: true, ledge: true, crouch: true, lively: true, dash: 220, airJumps: 1, wallJump: true, wallCling: true, momentum: seed % 2 === 0, acrobatics: seed % 3 === 0, grab: true, gripSlip: true, kickOff: true, plunge: true },
      go: i => { if (i % 30 === 0) c = { x: rnd() < .15 ? 0 : rnd() < .55 ? 1 : -1, jump: rnd() < .6, jumpPressed: rnd() < .4, up: rnd() < .2, down: rnd() < .1, dash: rnd() < .2 }; else c = Object.assign({}, c, { jumpPressed: rnd() < .03, dash: false }); return c; },
      each: (i, h) => { if (rnd() < .008 && h.knock(rnd() < .5 ? -1 : 1, { weight: WT[Math.floor(rnd() * WT.length)], force: rnd() < .2, turn: rnd() < .2 ? true : undefined })) n++; if (h.x < 20 || h.x > 620) { h.x = 320; h.vx = 0; } } });
    R.log.forEach(l => { if (!bad && ((l.rs.hitFrom !== undefined) !== (l.rs.hitK !== undefined) || (l.rs.hitK !== undefined && !(l.hurt && l.rs.hitK > 0 && l.rs.hitK <= 1 && (l.rs.hitFrom === 0 || l.rs.hitFrom === PI))))) bad = `step ${l.i}: told hitFrom ${l.rs.hitFrom}, hitK ${l.rs.hitK}, hurt ${l.hurt}`; });
    return { R, bad, n, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.z, l.down, l.facing].join()).join('|') };
  };
  let okP = true, detP = '', nP = 0;
  for (const seed of [1, 2, 3, 4, 5, 6]) { const A = plat(seed); nP += A.n; if (!fine(A.R) || A.bad) { okP = false; detP = detP || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('the Platformer, six runs of 9000 steps: the same holds', okP && nP > 30, detP || `${nP} hits`);
  check('and the same seed gives the same run', plat(9).sig === plat(9).sig);
}

console.log('\n7. the weight dies away, and is never 0');
{
  // the weights the figure is told while a hit's hurt lasts, a step each; falls: none of them is more than the one before
  const told7 = R => R.log.filter(l => l.i >= HIT && l.hurt).map(l => l.rs.hitK), falls = K => K.every((v, i) => i === 0 || v <= K[i - 1] + 1e-12);
  for (const [name, make] of [['the Mover', hit => take({ o: ON, hit: [0, hit] })], ['the Platformer', hit => side({ o: ON, hit: [1, hit] })]]) {
    const F = told7(make({ weight: .3 })), S = told7(make({ weight: .6 })), D = told7(make({ weight: 1 })), L = told7(make({ weight: .6, stun: 1 }));
    check(`${name}: for the first .05 of a second the figure is told the whole weight of a flinch, a stagger and a knockdown`, [[F, .3], [S, .6], [D, 1]].every(([K, w]) => K.length > 10 && K.slice(0, 6).every(v => v === w)), `${F.length}, ${S.length} and ${D.length} steps hurt or down`);
    check(`${name}: then it dies away, a tenth of it as the stun ends, and never 0`, [[F, .3], [S, .6], [L, .6]].every(([K, w]) => falls(K) && near(K[K.length - 1], w * .1, 1e-9) && K.every(v => v >= w * .1 - 1e-12)) && near(S[17], .6 * (.3 - 18 * DT) / .25, 1e-9), `a stagger: ${S.filter((v, i) => i % 6 === 5).map(f2).join(' ')}`);
    check(`${name}: over the stun the hit was given: half a second into one of a second, a little over half of it`, L.length > 110 && near(L[59], .6 * .5 / .95, 1e-9), f2(L[59]));
    check(`${name}: a knockdown's in half a second, and a tenth of it for as long as it is down`, falls(D) && near(D[29], (.5 - 30 * DT) / .45, 1e-9) && D.slice(60).length > 40 && D.slice(60).every(v => near(v, .1, 1e-12)), `${f2(D[29])} a quarter of a second on, ${f2(D[70])} lying`);
  }
  // a second blow, as heavy, .15 s into a stagger
  const two = (o, o2) => { let ok = null; const R = take({ o: ON, hit: [0, Object.assign({ weight: .6 }, o)], each: (i, h) => { if (i === HIT + 18 && o2) ok = h.knock(0, Object.assign({ force: true }, o2)); } }); R.ok2 = ok; return R; };   // (force: hurt, it takes no hit that is not forced)
  const one = two({}), twice = two({}, { weight: .6 }), light = two({}, { weight: .2 });
  check('a second blow as heavy raises it again: from six tenths of its weight to all of it', twice.ok2 === true && near(twice.log[HIT + 17].rs.hitK, .36, 1e-9) && twice.log[HIT + 18].rs.hitK === .6 && twice.log[HIT + 18].rs.hitK > twice.log[HIT + 17].rs.hitK + .01, `${f2(twice.log[HIT + 17].rs.hitK)} to ${f2(twice.log[HIT + 18].rs.hitK)}`);
  check('and a lighter one is told as its own weight', light.ok2 === true && light.log[HIT + 18].rs.hitK === .2);
  // the figure, with the frame's switch: fed each run's states, it shows the second blow
  const lean = (R, n) => { const rig = new E.Humanoid({ seed: 3, build: 'heroic', weapon: null }); for (let i = 0; i <= n; i++) rig.update(DT, Object.assign({ frame: true, gait: true }, R.log[i].rs)); return rig.J.shC[0] - rig.J.hipC[0]; };
  const a0 = lean(one, HIT + 17), a1 = lean(one, HIT + 24), b1 = lean(twice, HIT + 24), rest = lean(one, HIT - 1);
  check('the figure shows the second blow: thrown again where one blow has it coming back up', Math.abs(b1 - rest) > Math.abs(a1 - rest) + .5 && Math.abs(b1 - rest) > Math.abs(a0 - rest), `its shoulders ${f2(a0 - rest)} before the second blow; .05 s after it ${f2(b1 - rest)}, and ${f2(a1 - rest)} with none`);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nhit-sides: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nhit-sides: all passed');
process.exit(problems.length ? 1 : 0);
