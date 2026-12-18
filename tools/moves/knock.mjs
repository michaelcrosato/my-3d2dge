// The knock suite (engine/my-3d2dge.js, sections 16b to 16d: E.Platformer's hits): what a hit does to the side views'
// body, each case scripted on a body with no browser, at the engine's own 120 steps a second.
//   1. the old call, knock(dir, speed, up, stun), is as it was: it always lands and leaves no mercy
//   2. a light hit, knock(from, o): thrown away from what hit it, a flinch without control, then the mercy time
//   3. a hard hit, { down: true }: thrown down, it slides, lies and gets up by itself; a jump press gets it up sooner
//   4. hits that miss: in the flinch, on the ground, in the mercy time, on a carried body; { force: true }
//   5. a hit shakes it loose: off a ledge, a pull-up, a rope, bars, a wall, a swing and a ladder, and out of a roll, a
//      charge, a crouch, a dash and a trick; what it carried drops
//   6. where it lands: off a ledge, in water, on a spring, on a crumbling block, on ice, on a conveyor, at a wall,
//      under a low gap, on a one-way platform
//   7. beside the rest: the reactions, the hands, the jumps, a jump button let go, a level that is no PlatformMap
//   8. the figure: every joint a number, flat on the ground, up on a knee, standing again
//   9. a body nobody hits: hits that all miss leave a run as it is, number for number
//  10. random input and random hits with every move on, on a map with everything in it
// Usage: node tools/moves/knock.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, T = 16, SEC = 120, f1 = v => (+v).toFixed(1), near = (a, b, e = .5) => Math.abs(a - b) <= e;
const TYPES = { 1: { style: 'stone' }, 2: { kind: 'water' }, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 5: { friction: .15 }, 6: { carry: 50 }, 7: { bounce: 470 }, 8: { crumble: .35, respawn: 1.6 }, 9: { kind: 'slope', dir: -1 }, 10: { kind: 'oneway' }, 11: { kind: 'ladder' } };
const LEGEND = { '#': 1, w: 2, r: 3, b: 4, i: 5, c: 6, s: 7, x: 8, '/': 9, '-': 10, H: 11, '@': 'hero' };
const HERO = { w: 9, h: 28, run: 95, jump: 300 }, W = 40;
const row = f => { const a = Array(W).fill(' '); f(a); return a.join(''); }, air = n => Array(n).fill(' '.repeat(W)), ground = '#'.repeat(W), span = (a, from, to, ch) => { for (let i = from; i <= to; i++) a[i] = ch; };
const FLAT = [...air(7), row(a => { a[20] = '@'; }), ground];
const BLOCK = [...air(2), row(a => { a[6] = '@'; }), ...Array(5).fill(row(a => span(a, 10, 15, '#'))), ground];   // a block 5 tall at columns 10 to 15: a jump at it catches its lip
const ROPE = [...air(1), ...Array(6).fill(row(a => { a[8] = 'r'; })), row(a => { a[6] = '@'; a[8] = 'r'; }), ground];
const BARS = [...air(4), row(a => span(a, 4, 20, 'b')), ...air(2), row(a => { a[10] = '@'; }), ground];
const WALL = [...Array(7).fill(row(a => { a[9] = '#'; })), row(a => { a[6] = '@'; a[9] = '#'; }), ground];
const POOL = [...air(3), row(a => { a[18] = '@'; }), '#'.repeat(5) + ' '.repeat(10) + '#'.repeat(W - 15), ...Array(3).fill('#'.repeat(5) + 'w'.repeat(10) + '#'.repeat(W - 15)), ground];   // a pool from x = 80 to 240, the hero on its right bank
const LADDER = [...air(3), ...Array(4).fill(row(a => { a[6] = 'H'; })), row(a => { a[6] = 'H'; a[5] = '@'; }), ground];
const SHELF = [...air(2), row(a => { a[11] = '@'; }), ...Array(5).fill(row(a => span(a, 0, 12, '#'))), ground];   // a shelf five tiles up, to x = 208, then a drop to the floor
const GAP = [...air(5), row(a => span(a, 12, 20, '#')), row(a => { a[6] = '@'; }), ground];   // a gap one tile high under a slab at columns 12 to 20
const flags = h => ['hanging', 'climbUp', 'swinging', 'onRope', 'onBars', 'clinging', 'crouching', 'rolling', 'swimming', 'climbing', 'holding', 'trick', 'charge', 'dashing'].filter(k => k === 'dashing' ? h[k] > 0 : h[k]).join(',') || 'free';
// does the body's box (a little inside it) overlap a solid cell?
const inSolid = (map, h) => { for (let z = h.z + 1; z <= h.z + h.h - 1; z += Math.min(6, h.h - 2)) for (const x of [h.x - h.w / 2 + 1, h.x, h.x + h.w / 2 - 1]) if (map.kindAt(x, z) === 'solid') return true; return false; };

/** run a script: go(i, hero) is step i's intent, hits[i](hero) is called before step i (its answer kept in R.res[i]),
 *  each(i, hero, rig, rs, R) looks at the step. R.log keeps every step's numbers */
function run({ rows = FLAT, o = {}, go = () => ({}), steps, hits = {}, each, before, solids, level }) {
  const map = level || new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at = level ? { x: 100, z: 0 } : map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: true, seed: 7 });
  const R = { hero, rig, map, at, log: [], res: {}, nan: 0, solid: 0, keys: {} };
  for (let i = 0; i < steps; i++) {
    if (before) before(i, hero, R);
    if (hits[i]) R.res[i] = hits[i](hero, R);
    hero.update(DT, map, go(i, hero) || {}, solids); if (map.update) map.update(DT);
    const rs = hero.rigState(); rig.update(DT, rs);
    for (const k in rs) if (rs[k] && !(k in R.keys)) R.keys[k] = i;
    for (const k in rig.J) { const q = rig.J[k]; if (q && q.some(v => !Number.isFinite(v))) R.nan++; }
    if (!level && inSolid(map, hero)) R.solid++;
    R.log.push({ x: hero.x, z: hero.z, vx: hero.vx, vz: hero.vz, g: hero.onGround, stun: Math.max(0, hero.stun), downed: !!hero.downed, mercy: hero.mercy, inv: hero.invulnerable, facing: hero.facing, h: hero.h, flags: flags(hero), down: rs.down, pose: rs.pose, hurt: !!rs.hurt, expr: rs.expr, jumped: hero.jumped });
    if (each) each(i, hero, rig, rs, R);
  }
  return R;
}
const first = (R, f, from = 0) => { for (let i = from; i < R.log.length; i++) if (f(R.log[i], i)) return i; return -1; };
const same = (A, B, from, to, keys = ['x', 'z']) => { for (let i = from; i < to; i++) for (const k of keys) if (A.log[i][k] !== B.log[i][k]) return i; return -1; };
const foe = d => h => ({ x: h.x + d * 20, z: h.z }), HIT = 60;   // (the hero has landed and stands still by step 60)
const old = d => h => h.knock(d), light = (d, o) => h => h.knock(foe(d)(h), o), hard = (d, o) => h => h.knock(foe(d)(h), Object.assign({ down: true }, o));

console.log('1. the old call is as it was');
{
  let v = null;
  const R = run({ steps: 3 * SEC, hits: { [HIT]: h => { const r = h.knock(-1); v = [h.vx, h.vz, h.stun, r]; return r; }, [HIT + 20]: h => h.knock(1) } });
  check('knock(dir) pushes at 130, up 170, with .3 s of stun, and says it landed', v[0] === -130 && v[1] === 170 && v[2] === .3 && v[3] === true, v.join(', '));
  check('a second one in the flinch lands too', R.res[HIT + 20] === true && R.log[HIT + 20].vx > 100, 'vx ' + f1(R.log[HIT + 20].vx));
  check('it leaves no mercy and never throws the body down', R.log.every(l => l.mercy === 0 && !l.downed));
  const end = first(R, l => l.stun === 0, HIT + 21);
  check('invulnerable says so while it flinches, and not after', R.log[HIT + 5].inv && R.log[HIT + 30].inv && end > 0 && !R.log[end + 1].inv, 'the flinch ends at step ' + end);
  const R2 = run({ steps: 3 * SEC, hits: { [HIT]: old(-1) } }), dx = R2.hero.x - R2.at.x;
  check('alone it carries the body 26.0 to the side, as before', near(dx, -26, .15), f1(dx));
  let w = null; run({ steps: SEC, hits: { [HIT]: h => { h.knock(1, 60, 0, .1); w = [h.vx, h.vz, h.stun]; } } });
  check('knock(dir, speed, up, stun) takes its numbers', w[0] === 60 && w[1] === 0 && w[2] === .1, w.join(', '));
  const J = run({ rows: WALL, o: { wallJump: true }, steps: 3 * SEC, go: i => ({ x: i < 140 ? 1 : 0, jumpPressed: i === 80 || i === 110, jump: i >= 80 && i < 150 }) }), st = first(J, l => l.stun > 0);
  check('a jump off a wall has its own stun, and that is no hit', st > 0 && !J.log[st].inv && J.log.every(l => !l.inv), st < 0 ? 'no wall jump happened' : 'stun at step ' + st);
}

console.log('2. a light hit');
{
  let v = null;
  const base = { steps: 4 * SEC, go: i => ({ x: i >= 30 && i < 40 ? -1 : 0 }) };   // (a few steps to the left first: it faces left)
  const R = run(Object.assign({}, base, { hits: { [HIT]: h => { const f = h.facing, r = h.knock({ x: h.x + 20, z: h.z }); v = [h.vx, h.vz, h.stun, h.mercy, f, h.facing, r, h.downed]; return r; } } }));
  check('knock(enemy) throws it away from the enemy at 130, up 170, with .3 s of stun and .6 s of mercy', v[0] === -130 && v[1] === 170 && v[2] === .3 && v[3] === .6 && v[6] === true && v[7] === false, v.join(', '));
  check('and turns it to the blow', v[4] === -1 && v[5] === 1, `facing ${v[4]} then ${v[5]}`);
  const L = run(Object.assign({}, base, { hits: { [HIT]: light(-1) } }));
  check('an enemy on the other side throws it the other way', L.log[HIT + 12].x > L.log[HIT - 1].x + 8 && L.log[HIT].facing === -1, f1(L.log[HIT + 12].x - L.log[HIT - 1].x));
  const N1 = run(Object.assign({}, base, { hits: { [HIT]: h => h.knock(1, {}) } })), N2 = run(Object.assign({}, base, { hits: { [HIT]: h => h.knock(-1, {}) } }));
  check('knock(1, {}) and knock(-1, {}) throw it right and left', N1.log[HIT + 12].x > N1.log[HIT - 1].x + 8 && N2.log[HIT + 12].x < N2.log[HIT - 1].x - 8);
  const S = run(Object.assign({}, base, { hits: { [HIT]: h => h.knock({ x: h.x, z: h.z }) } }));
  check('hit from where it stands, it goes straight back', S.log[HIT + 12].x > S.log[HIT - 1].x + 8 && S.log[HIT].facing === -1, 'it faced left and moved ' + f1(S.log[HIT + 12].x - S.log[HIT - 1].x));
  const K = run(Object.assign({}, base, { hits: { [HIT]: light(1, { turn: false }) } }));
  check('{ turn: false } keeps its facing', K.log[HIT].facing === -1 && K.log[HIT + 12].x < K.log[HIT - 1].x - 8);
  let w = null; run({ steps: SEC, hits: { [HIT]: h => { h.knock(foe(1)(h), { speed: 60, up: 0, stun: .1, mercy: 2 }); w = [h.vx, h.vz, h.stun, h.mercy]; } } });
  check('{ speed, up, stun, mercy } set its numbers', w[0] === -60 && w[1] === 0 && w[2] === .1 && w[3] === 2, w.join(', '));
  // no control in the flinch: the stick held makes no difference until it is over
  const A = run({ steps: 4 * SEC, hits: { [HIT]: light(1) } }), B = run({ steps: 4 * SEC, hits: { [HIT]: light(1) }, go: i => ({ x: i >= HIT ? 1 : 0, dash: i > HIT && i % 7 === 0 }), o: { dash: 220 } });
  const end = first(A, l => l.stun === 0, HIT), diff = same(A, B, HIT, 4 * SEC);
  check('it has no control while it flinches: the stick and the dash do nothing', near(end, HIT + 36, 1) && diff >= end, `the flinch ends at step ${end}, the runs part at ${diff}`);
  check('then it has control again', diff >= end && diff <= end + 8);
  const m0 = first(A, l => l.mercy < .6, HIT), m1 = first(A, l => l.mercy === 0, HIT);
  check('the mercy time runs only once the flinch is over, .6 s', (m0 === end || m0 === end + 1) && near(m1 - end, .6 * SEC, 2), `from step ${m0} to ${m1}`);
  check('invulnerable is true from the blow until the mercy has run out', A.log.slice(HIT, m1).every(l => l.inv) && !A.log[m1].inv && !A.log[HIT - 1].inv);
  check('the body ends where the old call would have left it', near(A.hero.x - A.at.x, -26, .15), f1(A.hero.x - A.at.x));
  const Z = run({ steps: 2 * SEC, hits: { [HIT]: light(1, { mercy: 0 }) } });
  check('{ mercy: 0 } leaves none', !Z.log[first(Z, l => l.stun === 0, HIT)].inv);
}

console.log('3. a hard hit');
let DOWN = 0;   // how long a hard hit on flat ground keeps the body down, in steps
{
  let v = null;
  const R = run({ steps: 5 * SEC, hits: { [HIT]: h => { const r = h.knock(foe(1)(h), { down: true }); v = [h.vx, h.vz, h.stun, h.mercy, h.downed, h.invulnerable, r]; return r; } } });
  check('{ down: true } throws it at 150, up 200, down at once and with no stun of its own', v[0] === -150 && v[1] === 200 && v[2] === 0 && v[3] === .6 && v[4] === true && v[5] === true && v[6] === true, v.join(', '));
  const land = first(R, l => l.g, HIT + 2), stop = first(R, l => l.g && l.vx === 0, HIT + 2), up = first(R, l => !l.downed, HIT), kneel = first(R, l => l.pose === 'kneel', HIT);
  DOWN = up - HIT;
  check('it flies, lands, slides to a stop, lies there and gets up', land > HIT + 40 && stop > land && kneel > stop + 30 && up > kneel, `lands at +${land - HIT}, stops at +${stop - HIT}, on a knee at +${kneel - HIT}, up at +${up - HIT}`);
  check('all that takes under two seconds', DOWN > 1.5 * SEC && DOWN < 2 * SEC, f1(DOWN / SEC) + ' s');
  const dx = R.log[up].x - R.log[HIT - 1].x;
  check('and carries it about four tiles', dx < -52 && dx > -72, f1(dx));
  check('downed is true the whole time, and it does not move once it has stopped', R.log.slice(HIT, up).every(l => l.downed) && R.log[up].x === R.log[stop].x);
  const m1 = first(R, l => l.mercy === 0, up);
  check('the mercy time starts when it is up: .6 s more', R.log[up].mercy === .6 && near(m1 - up, .6 * SEC, 2) && R.log.slice(HIT, m1).every(l => l.inv) && !R.log[m1].inv, `up at +${up - HIT}, hits land again at +${m1 - HIT}`);
  const B = run({ steps: 5 * SEC, o: { dash: 220, acrobatics: true, crouch: true }, hits: { [HIT]: hard(1) }, go: i => i >= HIT ? { x: i % 90 < 45 ? 1 : -1, up: i % 3 === 0, down: i % 5 === 0, dash: i % 11 === 0 } : {} });
  const A2 = run({ steps: 5 * SEC, o: { dash: 220, acrobatics: true, crouch: true }, hits: { [HIT]: hard(1) } }), diff = same(A2, B, HIT, 5 * SEC), up2 = first(A2, l => !l.downed, HIT);
  check('it has no control until it is up: the stick, up, down and the dash do nothing', diff >= up2 && B.log.slice(HIT, up2).every(l => l.flags === 'free' && l.h === 28), `up at +${up2 - HIT}, the runs part at +${diff - HIT}`);
  // a jump press
  const Kp = run({ steps: 5 * SEC, hits: { [HIT]: hard(1) }, go: i => ({ jumpPressed: i === stop + 3 }) }), upK = first(Kp, l => !l.downed, HIT);
  check('a jump press on the ground gets it up at once, and quicker', upK - HIT < DOWN - .3 * SEC && near(upK - (stop + 3), 1.02 / 1.6 * SEC, 3), `up at +${upK - HIT} against +${DOWN}`);
  check('and that press is no jump', Kp.log.slice(stop + 3, upK + 1).every(l => !l.jumped && l.vz <= 0 && l.g));
  const Ks = run({ steps: 5 * SEC, hits: { [HIT]: hard(1) }, go: i => ({ jumpPressed: i === land + 4 }) }), upS = first(Ks, l => !l.downed, HIT);
  check('pressed while it still slides, it is up as soon as it has stopped', upS < upK && upS > stop - HIT && Ks.log.slice(land + 4, upS + 1).every(l => !l.jumped), `up at +${upS - HIT}`);
  const Ka = run({ steps: 5 * SEC, hits: { [HIT]: hard(1) }, go: i => ({ jumpPressed: i === HIT + 20 }) });
  check('a jump press in the air does nothing', same(R, Ka, HIT, 5 * SEC, ['x', 'z', 'downed']) < 0);
  const L1 = run({ steps: 6 * SEC, hits: { [HIT]: hard(1, { lie: 1.5 }) } }), L0 = run({ steps: 5 * SEC, hits: { [HIT]: hard(1, { lie: 0 }) } });
  const u1 = first(L1, l => !l.downed, HIT) - HIT, u0 = first(L0, l => !l.downed, HIT) - HIT;
  check('{ lie } sets how long it lies', near(u1 - DOWN, 1.15 * SEC, 3) && u0 < DOWN - 15 && u0 > DOWN - .35 * SEC - 3, `lie 1.5: +${u1}, lie 0: +${u0}, as it comes: +${DOWN}`);
  check('the rig lies flat, sits up, kneels and stands', R.log[stop + 5].down === 1 && R.log.slice(stop, up).some(l => l.down > .4 && l.down < .9) && kneel > 0 && R.log[up + 1].down === undefined && !R.log[up + 1].pose);
  check('it winces, and flinches while it flies', R.log[HIT + 10].hurt && R.log[HIT + 10].expr === 'wince' && !R.log[stop + 5].hurt && R.log[stop + 5].expr === 'wince');
  const Rr = run({ steps: 5 * SEC, hits: { [HIT]: hard(-1) } });
  check('from the other side it is the same, mirrored', near(Rr.hero.x - Rr.at.x, -(R.hero.x - R.at.x), .01) && first(Rr, l => !l.downed, HIT) === up && Rr.log[HIT].facing === -1);
}

console.log('4. hits that miss');
{
  const ref = run({ steps: 6 * SEC, hits: { [HIT]: hard(1) } });
  const tries = {}; for (const i of [HIT + 10, HIT + 60, HIT + 130, HIT + 200, HIT + DOWN + 30]) tries[i] = (i % 20 ? light(-1) : hard(-1));
  const M = run({ steps: 6 * SEC, hits: Object.assign({ [HIT]: hard(1) }, tries) }), missed = Object.keys(tries).every(i => M.res[i] === false);
  check('thrown down, lying, getting up and in the mercy time, hits miss: knock says false', missed, Object.keys(tries).map(i => `+${i - HIT}: ${M.res[i]}`).join(', '));
  check('and a hit that missed changes nothing', same(ref, M, 0, 6 * SEC, ['x', 'z', 'vx', 'vz', 'downed', 'mercy', 'facing']) < 0);
  const after = HIT + DOWN + 80, A = run({ steps: 6 * SEC, hits: { [HIT]: hard(1), [after]: light(1) } });
  check('once the mercy has run out a hit lands again', A.res[after] === true && A.log[after].stun > 0);
  const Lm = run({ steps: 3 * SEC, hits: { [HIT]: light(1), [HIT + 20]: light(1), [HIT + 60]: hard(1) } });
  check('a light hit gives the same mercy: in the flinch and after it hits miss', Lm.res[HIT + 20] === false && Lm.res[HIT + 60] === false && Lm.log.every(l => !l.downed));
  const F = run({ steps: 6 * SEC, hits: { [HIT]: hard(1), [HIT + 150]: hard(1, { force: true }) } }), upF = first(F, l => !l.downed, HIT);
  check('{ force: true } lands all the same: a lying body is thrown again', F.res[HIT + 150] === true && F.log[HIT + 152].vz > 150 && upF > HIT + 150 + DOWN - 20, `up at +${upF - HIT}`);
  const O = run({ steps: 6 * SEC, hits: { [HIT]: hard(1), [HIT + 150]: old(-1) } }), upO = first(O, l => !l.downed, HIT);
  check('the old call lands on a lying body too, and it still gets up', O.res[HIT + 150] === true && O.log[HIT + 152].vz > 100 && upO > HIT + 150 && upO < 6 * SEC - 10, `up at +${upO - HIT}`);
  // a carried body
  const map = new E.PlatformMap({ rows: FLAT, legend: LEGEND, types: TYPES }), at = map.find('hero');
  const a = new E.Platformer(Object.assign({ x: at.x, z: at.z, grab: true }, HERO)), b = new E.Platformer(Object.assign({ x: at.x + 12, z: at.z }, HERO, { h: 20 }));
  let took = false, res = [];
  for (let i = 0; i < 3 * SEC; i++) {
    if (i === 60) took = a.take(b);
    if (i === 150) res = [b.knock({ x: b.x + 20 }), b.knock({ x: b.x + 20 }, { down: true, force: true }), b.heldBy === a, !!b.downed];
    a.update(DT, map, {}, [b]); b.update(DT, map, {});
  }
  check('a carried body takes no hit, forced or not', took && res[0] === false && res[1] === false && res[2] === true && res[3] === false && a.holding === b, res.join(', '));
}

console.log('5. a hit shakes it loose');
{
  // each state: the level, the body's options, the input that gets it there, when it is there, and anything the scene needs
  const crate = { x: 0, z: 0, w: 10, h: 10, vx: 0, vz: 0 };
  const jumpAt = (i, t0, len = 70) => ({ jumpPressed: i === t0, jump: i >= t0 && i < t0 + len });
  const STATES = {
    'a ledge': { rows: BLOCK, o: { ledge: true }, go: i => Object.assign({ x: i > 100 ? 1 : 0 }, jumpAt(i, 130)), when: (i, h) => !!h.hanging && i > 240, flag: 'hanging', falls: true },
    'a pull-up': { rows: BLOCK, o: { ledge: true }, go: (i, h) => Object.assign({ x: i > 100 ? 1 : 0, up: !!h.hanging }, jumpAt(i, 130)), when: (i, h) => !!h.climbUp && h.climbUp.t > .1, flag: 'climbUp', falls: true },
    'a rope': { rows: ROPE, go: i => ({ x: i < 60 ? 1 : 0, up: true }), when: (i, h) => h.onRope && i > 200, flag: 'onRope', falls: true },
    bars: { rows: BARS, go: i => jumpAt(i, 60, 200), when: (i, h) => !!h.onBars && i > 140, flag: 'onBars', falls: true },
    'a wall it clings to': { rows: WALL, o: { wallCling: true }, go: i => Object.assign({ x: 1 }, jumpAt(i, 80, 200)), when: (i, h) => !!h.clinging && i > 120, flag: 'clinging', falls: true },
    'a swing': { before: (i, h) => { if (i === 70) { h.z += 30; h.onGround = false; h.swingFrom(h.x + 20, h.z + 70); } }, when: (i, h) => !!h.swinging && i > 110, flag: 'swinging' },
    'a ladder': { rows: LADDER, go: i => ({ x: i < 14 ? 1 : 0, up: i >= 14 }), when: (i, h) => h.climbing && i > 80, flag: 'climbing', falls: true },
    'a roll': { o: { momentum: true }, go: i => ({ x: 1, down: i > 110 }), when: (i, h) => h.rolling && i > 120, flag: 'rolling' },
    'a charge': { o: { momentum: true }, go: i => ({ down: i > 60, jumpPressed: i === 80 || i === 90 }), when: (i, h) => h.charge > 0 && i > 95, flag: 'charge' },
    'a crouch': { o: { crouch: true }, go: i => ({ down: i > 60 }), when: (i, h) => h.crouching && i > 90, flag: 'crouching' },
    'a dash': { o: { dash: 260 }, go: i => ({ x: 1, dash: i === 80 }), when: (i, h) => h.dashing > 0 && i > 84, flag: 'dashing' },
    'a slam': { o: { acrobatics: true }, go: i => Object.assign({ down: i > 95 }, jumpAt(i, 60, 30)), when: (i, h) => h.trick === 'slam', flag: 'trick' },
    'a dive': { o: { acrobatics: true }, go: i => Object.assign({ x: 1, dash: i === 100 }, jumpAt(i, 80, 30)), when: (i, h) => h.trick === 'dive', flag: 'trick' },
    'a slide': { o: { acrobatics: true }, go: i => Object.assign({ x: 1, dash: i === 100 }, jumpAt(i, 80, 30)), when: (i, h) => h.trick === 'slide', flag: 'trick' },
    'a triple jump': { o: { acrobatics: true }, go: (i, h) => ({ x: 1, jumpPressed: i > 60 && h.onGround, jump: true }), when: (i, h) => h.trick === 'triple' && !h.onGround, flag: 'trick' }
  };
  const CALLS = { 'the old call': h => h.knock(-1), 'a light hit': h => h.knock(-1, {}), 'a hard hit': h => h.knock(-1, { down: true }) };
  for (const [call, hit] of Object.entries(CALLS)) {
    const bad = [], seen = [];
    for (const [name, S] of Object.entries(STATES)) {
      let at = -1, was = null, now = null, x0 = 0, z0 = 0;
      const R = run({ rows: S.rows || FLAT, o: S.o || {}, steps: 9 * SEC, before: S.before, go: (i, h) => at < 0 ? (S.go ? S.go(i, h) : {}) : {},
        hits: new Proxy({}, { get: (_, k) => { const i = +k; return at < 0 && i > 0 ? h => { if (!S.when(i, h)) return; at = i; was = flags(h); x0 = h.x; z0 = h.z; hit(h); now = flags(h); } : undefined; } }) });
      if (at < 0) { bad.push(name + ': the scene never got there'); continue; }
      seen.push(name);
      const l12 = R.log[at + 12], l60 = R.log[at + 60], end = R.log[R.log.length - 1];
      if (!was.includes(S.flag)) bad.push(`${name}: it was ${was}`);
      else if (now !== 'free' && now !== 'crouching') bad.push(`${name}: after the hit it is still ${now}`);   // (ducked, it stays ducked until the next step finds the room to stand)
      else if (!(l12.x < x0 - 8)) bad.push(`${name}: 12 steps on it has moved ${f1(l12.x - x0)}`);
      else if (R.log.slice(at + 2, at + 60).some(l => l.flags !== 'free')) bad.push(`${name}: in the half second after, it is ${R.log.slice(at + 2, at + 60).find(l => l.flags !== 'free').flags}`);
      else if (S.falls && !(l60.z < z0 - 10)) bad.push(`${name}: half a second on it has not fallen (${f1(l60.z - z0)})`);
      else if (end.h !== 28 || end.downed || !end.g) bad.push(`${name}: at the end h ${end.h}, downed ${end.downed}, on the ground ${end.g}`);
      else if (R.solid || R.nan) bad.push(`${name}: ${R.solid} steps in a wall, ${R.nan} joints not numbers`);
      else if (call === 'a hard hit' && !R.log.slice(at, at + 100).every(l => l.downed)) bad.push(`${name}: it was not down`);
    }
    check(`${call} ends ${seen.length} of ${Object.keys(STATES).length} holds and moves, and the body falls free`, !bad.length, bad.length ? bad.join(' | ') : seen.join(', '));
  }
  // hit toward the wall it hangs on, it does not take hold again
  for (const [name, S] of [['a ledge', STATES['a ledge']], ['bars', STATES.bars], ['a rope', STATES['a rope']]]) {
    let at = -1, z0 = 0;
    const R = run({ rows: S.rows, o: S.o || {}, steps: 6 * SEC, go: (i, h) => at < 0 ? S.go(i, h) : { x: 1, up: true },
      hits: new Proxy({}, { get: (_, k) => { const i = +k; return at < 0 && i > 0 ? h => { if (!S.when(i, h)) return; at = i; z0 = h.z; h.knock(1); } : undefined; } }) });
    const again = first(R, l => l.flags !== 'free', at + 1);
    check(`knocked off ${name} with the stick still held, it falls past before its hands are free again`, at > 0 && R.log[at + 70].z < z0 - 19.9 && (again < 0 || again > at + 70), at < 0 ? 'never there' : `half a second on it is ${f1(R.log[at + 60].z - z0)} lower${again > 0 ? ', and takes hold again at +' + (again - at) : ''}`);
  }
  // what it carried
  for (const [call, hit] of Object.entries(CALLS)) {
    const map = new E.PlatformMap({ rows: FLAT, legend: LEGEND, types: TYPES }), at = map.find('hero'), h = new E.Platformer(Object.assign({ x: at.x, z: at.z, grab: true }, HERO)), c = Object.assign({}, crate, { x: at.x + 12, z: at.z });
    let took = false, dropped = -1;
    for (let i = 0; i < 3 * SEC; i++) {
      if (i === 60) took = h.take(c);
      if (i === 150) hit(h);
      h.update(DT, map, {}, [c]); if (!c.heldBy) { c.vz -= 900 * DT; map.move(c, DT); }
      if (i >= 150 && dropped < 0 && !h.holding && !c.heldBy) dropped = i - 150;
    }
    check(`${call} knocks what it carried out of its hands`, took && dropped >= 0 && dropped <= 1 && c.onGround, `took ${took}, dropped at +${dropped}`);
  }
}

console.log('6. where it lands');
{
  // off a ledge
  { const R = run({ rows: SHELF, steps: 6 * SEC, hits: { [HIT]: hard(-1) } }), up = first(R, l => !l.downed, HIT), z0 = R.log[HIT - 1].z;
    check('thrown off a ledge it falls to the floor, lies there and gets up', up > 0 && near(R.log[up].z, 16, .01) && z0 > 90 && R.log.slice(HIT, up).every(l => l.downed) && !R.solid, `from z ${f1(z0)} to ${f1(R.hero.z)}, up at +${up - HIT}`); }
  // into water
  { const R = run({ rows: POOL, steps: 6 * SEC, hits: { [HIT]: hard(1, { speed: 220 }) }, go: i => i >= HIT ? { x: 1, up: true } : {} }), wet = first(R, l => l.flags.includes('swimming'), HIT), l = R.log[wet] || {}, free = first(R, l => l.stun === 0, wet);
    const drift = run({ rows: POOL, steps: 6 * SEC, hits: { [HIT]: hard(1, { speed: 220 }) } }), d = same(R, drift, HIT, 6 * SEC);
    check('thrown into water it comes to, dazed: no longer down, .4 s without control, then it swims', wet > 0 && !l.downed && near(l.stun, .4, .02) && d >= free && d <= free + 2 && R.log.slice(wet).every(q => !q.downed), `in the water at +${wet - HIT}, in control at +${free - HIT}, the runs part at +${d - HIT}`); }
  { const go = i => ({ x: i < 200 ? -1 : 1 }), at = 330, A = run({ rows: POOL, steps: 5 * SEC, go, hits: { [at]: h => h.knock(-1, { up: 0 }) } }), B = run({ rows: POOL, steps: 5 * SEC, go: i => i < at ? go(i) : { x: 1, up: true, jumpPressed: i % 9 === 0 }, hits: { [at]: h => h.knock(-1, { up: 0 }) } });
    const d = same(A, B, at, 5 * SEC, ['x', 'z']);
    check('a swimmer that is hit drifts until the flinch is over', A.log[at - 1].flags.includes('swimming') && d >= at + 35 && d <= at + 38, `swimming: ${A.log[at - 1].flags}, the runs part at +${d - at}`); }
  // a spring, a crumbling block, ice, a conveyor
  const strip = (ch, from = 14, to = 17) => [...air(7), row(a => { a[20] = '@'; }), row(a => { span(a, 0, W - 1, '#'); span(a, from, to, ch); })];
  { const go = i => i > HIT + 150 ? { x: 1 } : {}, R = run({ rows: strip('s'), steps: 8 * SEC, hits: { [HIT]: hard(1) }, go }), sp = first(R, (l, i) => i > HIT && R.log[i - 1].vz < 0 && l.vz > 300), l = R.log[sp] || {}, free = first(R, q => q.stun === 0, sp);
    check('a spring it lands on throws it back onto its feet: no longer down, .3 s without control, then it steers off', sp > 0 && !l.downed && near(l.stun, .3, .02) && l.inv && Math.max(...R.log.slice(sp).map(q => q.z)) > 60 && R.log.slice(sp).every(q => !q.downed) && R.hero.onGround && R.hero.x > 18 * T && !R.solid, `sprung at +${sp - HIT}, in control at +${free - HIT}, at the end x ${f1(R.hero.x)}`); }
  { const rows = [...air(4), row(a => { a[20] = '@'; }), row(a => { span(a, 0, 17, 'x'); span(a, 18, W - 1, '#'); }), ...air(2), ground];
    const R = run({ rows, steps: 8 * SEC, hits: { [HIT]: hard(1) } }), up = first(R, l => !l.downed, HIT);
    check('a crumbling floor gives way under a lying body, and it gets up on the floor below', up > 0 && near(R.log[up].z, 16, .01) && R.log[HIT - 1].z > 60, `from z ${f1(R.log[HIT - 1].z)} to ${f1(R.hero.z)}, up at +${up - HIT}`); }
  { const ice = run({ rows: strip('i'), steps: 6 * SEC, hits: { [HIT]: hard(1) } }), stone = run({ steps: 6 * SEC, hits: { [HIT]: hard(1) } }), d1 = ice.at.x - ice.hero.x, d0 = stone.at.x - stone.hero.x;
    check('on ice it slides farther', d1 > d0 + 8 && !ice.hero.downed, `${f1(d1)} against ${f1(d0)}`); }
  { const R = run({ rows: strip('c', 10, 19), steps: 6 * SEC, hits: { [HIT]: hard(1, { speed: 110 }) } }), land = first(R, l => l.g, HIT + 2), up = first(R, l => !l.downed, HIT);
    check('a conveyor carries it as it lies, and it gets up all the same', up > 0 && R.log[up].x > R.log[land].x + 10, `landed at x ${f1(R.log[land].x)}, up at x ${f1(R.log[up] ? R.log[up].x : 0)}`); }
  // a wall
  { const rows = [...Array(7).fill(row(a => { a[17] = '#'; })), row(a => { a[20] = '@'; a[17] = '#'; }), ground];
    const R = run({ rows, steps: 6 * SEC, hits: { [HIT]: hard(1) } }), up = first(R, l => !l.downed, HIT);
    check('thrown at a wall it stops there', up > 0 && Math.min(...R.log.map(l => l.x)) >= 18 * T + 4.4 && !R.solid, 'no nearer than x ' + f1(Math.min(...R.log.map(l => l.x)))); }
  // under a low gap
  { const go = i => ({ x: i > 60 ? 1 : 0, down: i > 60 }), when = h => h.x > 15 * T && h.crouching;
    let at = -1; const hitsOf = f => new Proxy({}, { get: (_, k) => { const i = +k; return at < 0 && i > 0 ? h => { if (!when(h)) return; at = i; return f(h); } : undefined; } });
    const R = run({ rows: GAP, o: { crouch: true }, steps: 16 * SEC, go: (i, h) => at < 0 ? go(i) : i < at + 2.5 * SEC ? {} : h.x < 22 * T ? { x: 1, down: true } : {}, hits: hitsOf(h => h.knock({ x: h.x + 20 }, { down: true })) });
    const up = first(R, l => !l.downed, at);
    check('hit hard under a low gap it stays ducked, gets up into a crouch and crawls out', at > 0 && up > at && R.log.slice(at, at + 2.5 * SEC).every(l => l.h === 14) && R.log[up + 1].flags === 'crouching' && !R.solid && R.hero.h === 28 && R.hero.x > 21 * T, at < 0 ? 'never under the gap' : `up at +${up - at}, at the end h ${R.hero.h} at x ${f1(R.hero.x)}`);
    at = -1; const A = run({ rows: GAP, o: { crouch: true }, steps: 5 * SEC, go: (i, h) => at < 0 ? go(i) : { x: 1, down: true }, hits: hitsOf(h => h.knock(-1)) }), a1 = at;
    at = -1; const B = run({ rows: GAP, o: { crouch: true }, steps: 5 * SEC, go: (i, h) => at < 0 ? go(i) : { down: true }, hits: hitsOf(h => h.knock(-1)) }), d = same(A, B, a1, 5 * SEC);
    check('a light hit there slides it back, still ducked, with no control until the flinch is over', a1 > 0 && at === a1 && d >= a1 + 35 && d <= a1 + 45 && A.log[a1 + 20].x < A.log[a1 - 1].x - 6 && A.log.slice(a1, a1 + 40).every(l => l.h === 14) && !A.solid, `the runs part at +${d - a1}, it slid ${f1(A.log[a1 + 30].x - A.log[a1 - 1].x)}`); }
  // a one-way platform
  { const rows = [...air(4), row(a => { a[20] = '@'; }), row(a => span(a, 10, 30, '-')), ...air(2), ground];
    const R = run({ rows, steps: 5 * SEC, hits: { [HIT]: hard(1) } }), up = first(R, l => !l.downed, HIT);
    check('on a one-way platform it lies on the platform', up > 0 && R.log.slice(HIT + 80, up + 1).every(l => near(l.z, R.log[HIT - 1].z, .01)), `z ${f1(R.hero.z)}`); }
}

console.log('7. beside the rest');
{
  // the reactions
  { const R = run({ o: { lively: true, fidgetWait: .2 }, steps: 6 * SEC, hits: { [HIT]: hard(1) }, go: i => ({ up: i > HIT + 60 && i < HIT + 200 }), each: (i, h, rig, rs, R) => { if (h.downed && (h.fidget || h.looking || h.teetering || h.pushing)) R.bad = (R.bad || 0) + 1; if (!h.downed && i > HIT && h.fidget) R.fid = true; } });
    check('a body that is down shows no reaction of its own, and fidgets again once it is up', !R.bad && R.fid, `${R.bad || 0} steps with a reaction while down`); }
  // the hands
  { const map = new E.PlatformMap({ rows: FLAT, legend: LEGEND, types: TYPES }), at = map.find('hero');
    const a = new E.Platformer(Object.assign({ x: at.x, z: at.z, grab: true }, HERO)), b = new E.Platformer(Object.assign({ x: at.x + 40, z: at.z, grab: true }, HERO, { h: 20 })), c = { x: at.x + 52, z: at.z, w: 10, h: 10 };
    let no = null, took = false, inHands = 0, upInHands = false, thrown = -1, crashed = 0, up = -1, lay = false;
    for (let i = 0; i < 9 * SEC; i++) {
      if (i === 60) b.knock({ x: b.x + 20 }, { down: true, speed: 60 });
      if (i === 100) no = b.take(c);
      if (i > 150 && !took && !a.holding && thrown < 0) took = a.take(b, 40);
      if (a.holding === b) { inHands++; if (!b.downed) upInHands = true; }
      if (took && thrown < 0 && inHands > 2.5 * SEC) { a.toss(); thrown = i; }
      a.update(DT, map, { x: !took && i > 120 ? 1 : 0 }, [b]); b.update(DT, map, {});
      if (b.crashed) crashed++; if (thrown > 0 && b.onGround && b.downed) lay = true; if (thrown > 0 && up < 0 && !b.downed) up = i - thrown;
    }
    check('a body that is down takes nothing in its hands', no === false);
    check('it can be picked up where it lies, stays down in the hands, and gets up after it is thrown', took && inHands > 2.5 * SEC && !upInHands && crashed === 1 && lay && up > 60, `carried ${inHands} steps, crashed ${crashed}, up ${up} steps after the throw`); }
  // the jumps
  { const go = (i, h) => ({ x: 1, jumpPressed: i > 60 && h.onGround, jump: true }); let at = -1, n = [];
    const R = run({ o: { acrobatics: true }, steps: 9 * SEC, go: (i, h) => at < 0 || !h.invulnerable ? go(i, h) : {}, hits: new Proxy({}, { get: (_, k) => { const i = +k; return at < 0 && i > 0 ? h => { if (h.jumpN !== 2 || h.onGround) return; at = i; return h.knock(h.facing, { down: true }); } : undefined; } }), each: (i, h) => { if (h.jumped && at > 0) n.push(h.jumpN); } });
    check('a hard hit ends a chain of jumps: the next jump is the first again', at > 0 && n[0] === 1 && R.log[at].flags === 'free', 'the jumps after it: ' + n.slice(0, 5).join(', ')); }
  { let at = -1, jn = null, land = -1, n = [];
    const R = run({ o: { acrobatics: true }, steps: 6 * SEC, go: (i, h) => ({ x: 1, jumpPressed: i > 60 && h.onGround, jump: true }), hits: new Proxy({}, { get: (_, k) => { const i = +k; return at < 0 && i > 0 ? h => { if (h.jumpN !== 2 || h.onGround) return; at = i; h.knock(-h.facing, {}); jn = h.jumpN; } : undefined; } }), each: (i, h) => { if (at > 0 && land < 0 && h.onGround) land = i; if (h.jumped && at > 0) n.push(h.jumpN); } });
    check('so does a light one, though the body lands with the jump still held', at > 0 && jn === 0 && n[0] === 1, `jumpN after the hit ${jn}, the jumps after it: ${n.slice(0, 4).join(', ')}`); }
  // a jump button let go
  { const peak = held => { const R = run({ steps: 3 * SEC, go: i => ({ jumpPressed: i === 60, jump: i >= 60 && i < held }), hits: { 70: h => h.knock(-1) } }); return Math.max(...R.log.slice(70).map(l => l.z)) - R.log[69].z; }, a = peak(200), b = peak(75);
    check('letting go of the jump button takes nothing off a hit', near(a, b, .01) && a > 15, `it rises ${f1(a)} with the button held and ${f1(b)} with it let go`);
    const after = len => { const R = run({ steps: 4 * SEC, go: i => ({ jumpPressed: i === 60, jump: i >= 60 && i < 60 + len }), hits: { 200: h => h.knock(-1) } }); return Math.max(...R.log.slice(200).map(l => l.z)) - R.log[199].z; }, full = after(80), tap = after(3);
    check('and a hit rises the same whether the jump before it was held to the top or tapped', near(full, tap, .01) && near(full, 17.4, .2), `${f1(full)} after a full jump, ${f1(tap)} after a tap`); }
  // put somewhere else
  { const R = run({ steps: 3 * SEC, hits: { [HIT]: hard(1), [HIT + 100]: h => { h.x = 100; h.z = 16; h.vx = h.vz = 0; h.downed = false; h.mercy = 0; } }, go: i => ({ x: i > HIT + 100 ? 1 : 0 }) });
    check('a game that puts the body somewhere else clears the knock itself', !R.log[HIT + 101].downed && !R.log[HIT + 101].inv && R.log[HIT + 130].x > 105); }
  // a level that is no PlatformMap
  { const level = { T: 16, move(b, dt) { b.x += b.vx * dt; b.z += b.vz * dt; b.hitWall = 0; b.hitCeiling = false; if (b.z <= 0) { b.z = 0; b.vz = 0; b.onGround = true; } else b.onGround = false; }, touching: () => false, cellsTouching: () => [] };
    const R = run({ level, steps: 5 * SEC, hits: { [HIT]: hard(1) }, go: i => ({ x: 1 }) }), up = first(R, l => !l.downed, HIT);
    check('on a level of the game\'s own it is thrown down and gets up as well', up > HIT + SEC && R.log.slice(HIT + 2, up).every(l => l.vx <= 0) && R.hero.x > R.log[up].x + 20 && !R.nan, `up at +${up - HIT}`); }
  { const R = run({ steps: SEC }), h = R.hero;
    check('a body that was never hit: downed false, mercy 0, not invulnerable', h.downed === false && h.mercy === 0 && h.invulnerable === false); }
}

console.log('8. the figure');
{
  for (const [name, hit, d] of [['a light hit', light(1), 1], ['a hard hit from the right', hard(1), 1], ['a hard hit from the left', hard(-1), -1]]) {
    let lowLie = 1e9, highLie = -1e9, headUp = 0; const lying = [], heads = [];
    const R = run({ steps: 5 * SEC, hits: { [HIT]: hit }, each: (i, h, rig, rs) => {
      if (h.downed && h.onGround && rs.down === 1 && Math.abs(h.vx) < 1) { lying.push(i); for (const k of ['head', 'chest', 'hips', 'kneeL', 'kneeR', 'footL', 'footR', 'handL', 'handR']) { const q = rig.J[k]; if (!q) continue; lowLie = Math.min(lowLie, q[2]); highLie = Math.max(highLie, q[2]); } if (lying.length > 30) heads.push(rig.J.head[0]); }
      if (!h.downed && i > HIT + 30) headUp = rig.J.head[2];
    } });
    if (name === 'a light hit') check(`${name}: every joint is a number and it stands at the end`, !R.nan && headUp > 26, `head at ${f1(headUp)}`);
    else check(`${name}: every joint is a number; lying, it is stretched out flat on the ground; then it stands`, !R.nan && lying.length > 30 && lowLie > -1.5 && highLie < 9 && heads.length > 5 && heads.every(v => Math.abs(v) > 8) && headUp > 26, `${lying.length} steps lying, joints from ${f1(lowLie)} to ${f1(highLie)} over the ground, the head ${f1(heads[0] || 0)} along the body, and at ${f1(headUp)} high at the end`);
  }
}

// the map with everything in it, and a random hand on the controls
const ROWS = [
  '########################################', ...Array(9).fill('#                                      #'),
  '#                                      #', '#    bbbbb             r               #', '#                      r      ---      #', '#          ####        r               #',
  '#                      r       H       #', '#   ---            #####       H  ###  #', '#                              H       #', '# @      ##          xxxx      H     ###',
  '#######  ##   ####         #####ss######', '#wwwwww  ##                 ############', '#wwwwww  iiiiiiii  cccc   / ############', '########################################'];
const SETS = { plain: {}, acrobatics: { acrobatics: true }, 'crouch, ledge, cling': { crouch: true, ledge: true, wallCling: true }, 'dash, wall jump, all moves': { dash: 220, airJumps: 1, wallJump: true, crouch: true, acrobatics: true, lively: true }, momentum: { momentum: true }, 'high jumps and hands': { jump: 440, airJumps: 3, grab: true, ledge: true } };
const hand = seed0 => { let seed = seed0, cur = {}, held = 0; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  return { rnd, next() { if (--held <= 0) { const r = rnd(), rest = rnd() < .12; held = rest ? 100 + Math.floor(rnd() * 600) : 3 + Math.floor(rnd() * 40); cur = rest ? { x: 0, up: rnd() < .15, first: true } : { x: r < .45 ? 1 : r < .8 ? -1 : 0, down: rnd() < .25, up: rnd() < .25, jump: rnd() < .5, jumpPressed: rnd() < .6, dash: rnd() < .2, first: true }; }
    const c = { x: cur.x, down: !!cur.down, up: !!cur.up, jump: !!cur.jump, jumpPressed: !!cur.jumpPressed && cur.first, dash: !!cur.dash && cur.first }; cur.first = false; return c; } }; };

console.log('9. a body nobody hits');
{
  const STEPS = 12000; let fails = 0, runs = 0, tried = 0;
  for (const [name, o] of Object.entries(SETS)) for (const seed0 of [1, 2]) {
    const H = hand(seed0 * 7919 + name.length), mk = () => { const map = new E.PlatformMap({ rows: ROWS, legend: LEGEND, types: TYPES }), at = map.find('hero'); return { map, at, hero: new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, o)) }; };
    const A = mk(), B = mk(); B.hero.mercy = 1e9; let why = null; runs++;
    for (let i = 0; i < STEPS && !why; i++) {
      const c = H.next(), hit = H.rnd() < .01;
      if (hit) { tried++; const r = H.rnd() < .5 ? B.hero.knock({ x: B.hero.x + 9, z: B.hero.z }) : B.hero.knock(-1, { down: true }); if (r !== false) why = 'a hit landed in the mercy time'; }
      for (const S of [A, B]) { const h = S.hero; if (h.z < -30) { h.x = S.at.x; h.z = S.at.z; h.vx = h.vz = 0; } try { h.update(DT, S.map, c); S.map.update(DT); } catch (e) { why = 'an error: ' + e.message; } }
      const key = h => [h.x, h.z, h.vx, h.vz, h.facing, h.h, +h.onGround, h.hitWall, h.trick, flags(h), h.stun, h.downed].join(' ');
      if (!why && key(A.hero) !== key(B.hero)) why = 'the body moved differently: ' + key(B.hero) + ' against ' + key(A.hero);
      if (why) { fails++; check(`${name}, seed ${seed0}`, false, why + ' (step ' + i + ')'); }
    }
  }
  check(`${runs} pairs of bodies, ${STEPS.toLocaleString('en-US')} steps each: ${tried} hits that all missed left the run as it was`, fails === 0 && tried > 500, fails ? fails + ' differed' : '');
}

console.log('10. random input and random hits');
{
  const STEPS = 14000; let fails = 0, runs = 0; const S = { old: 0, light: 0, hard: 0, missed: 0, forced: 0, ups: 0, kips: 0, longest: 0, solid: 0, at: {} };
  for (const [name, o] of Object.entries(SETS)) for (const seed0 of [1, 2, 3]) {
    const H = hand(seed0 * 104729 + name.length), map = new E.PlatformMap({ rows: ROWS, legend: LEGEND, types: TYPES }), at = map.find('hero');
    const hero = new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: seed0 % 2 === 0, seed: seed0 });
    let why = null, out = 0, wasDown = false, wasUp = 0, solidRun = 0; runs++;
    for (let i = 0; i < STEPS && !why; i++) {
      const c = H.next();
      if (hero.z < -30) { hero.x = at.x; hero.z = at.z; hero.vx = hero.vz = 0; hero.downed = false; hero.mercy = 0; }
      if (H.rnd() < (/hanging|climbUp|onRope|onBars|clinging|rolling|climbing|charge/.test(flags(hero)) ? .04 : .006)) {
        const r = H.rnd(), was = flags(hero), from = { x: hero.x + (H.rnd() < .5 ? 12 : -12), z: hero.z }, force = H.rnd() < .08;
        const kind = r < .2 ? 'old' : r < .6 ? 'light' : 'hard', res = kind === 'old' ? hero.knock(H.rnd() < .5 ? -1 : 1) : hero.knock(from, { down: kind === 'hard', force });
        if (res) { S[kind]++; if (force) S.forced++; for (const k of was.split(',')) S.at[k] = (S.at[k] || 0) + 1; const now = flags(hero); if (now !== 'free' && now !== 'crouching' && now !== 'swimming' && now !== 'holding' && now !== 'swimming,holding') why = `after a hit that landed it is still ${now} (it was ${was})`; }
        else S.missed++;
      }
      let rs;
      try { hero.update(DT, map, c); map.update(DT); rs = hero.rigState(); rig.update(DT, rs); } catch (e) { why = 'an error: ' + e.message + ' with ' + JSON.stringify(c); break; }
      const fl = flags(hero), ctl = !hero.downed && !(hero.stun > 0);
      out = ctl ? 0 : out + 1; S.longest = Math.max(S.longest, out);
      if (wasDown && !hero.downed) S.ups++; if (hero.downed && c.jumpPressed && hero.onGround) S.kips++; wasDown = !!hero.downed;
      solidRun = inSolid(map, hero) ? solidRun + 1 : 0; if (solidRun === 1) S.solid++;
      if (why) break;
      if (![hero.x, hero.z, hero.vx, hero.vz, hero.mercy, hero.stun].every(Number.isFinite)) why = 'the body is not at a number';
      else if (Object.values(rig.J).some(q => q && q.some(v => !Number.isFinite(v)))) why = 'a joint is not a number, with ' + JSON.stringify(rs);
      else if (hero.downed && fl !== 'free' && fl !== 'crouching') why = 'down and ' + fl;
      else if (hero.downed && !hero.invulnerable) why = 'down and not invulnerable';
      else if (hero.mercy < 0) why = 'mercy under zero';
      else if (out > 8 * SEC) why = 'without control for more than eight seconds';
      else if (solidRun > 30) why = `in a wall for a quarter of a second at ${f1(hero.x)}, ${f1(hero.z)} (${fl}${hero.downed ? ', down' : ''})`;
      if (why) why += ' (step ' + i + ')';
    }
    if (why) { fails++; check(`${name}, seed ${seed0}`, false, why); }
  }
  check(`${runs} runs of ${STEPS.toLocaleString('en-US')} steps held`, fails === 0, fails ? fails + ' failed' : `${S.old} old calls, ${S.light} light hits and ${S.hard} hard ones landed (${S.forced} forced), ${S.missed} missed; it got up ${S.ups} times; longest without control ${f1(S.longest / SEC)} s`);
  const want = ['free', 'swimming', 'crouching', 'trick', 'dashing', 'hanging', 'onBars', 'rolling', 'clinging'], missing = want.filter(k => !S.at[k]);   // (a random hand seldom finds the rope or the ladder: those are section 5's)
  check('and hits landed on it in its holds and moves', !missing.length, missing.length ? 'never hit while: ' + missing.join(', ') + ' (seen: ' + JSON.stringify(S.at) + ')' : Object.keys(S.at).map(k => k + ' ' + S.at[k]).join(', '));
}

check('the engine gave no warning', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nknock test FAILED (${problems.length}):\n  ${problems.join('\n  ')}` : '\nknock test passed');
process.exit(problems.length ? 1 : 0);
