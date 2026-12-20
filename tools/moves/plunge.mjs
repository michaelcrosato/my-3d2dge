// Going into water (engine/my-3d2dge.js, section 19c: E.Mover's and E.Platformer's plunge): feet first or in a steep
// dive a body goes in straight, in a flat dive it belly-flops, and each becomes the swim. Each case scripted with no
// browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without plunge every way in is the swim at once, with no word of it
//   2. the Mover, feet first: a jump off a bank; plunging and the rig's word; how long; no stroke, no steering, no
//      jump until it swims; it never hurts
//   3. the Mover in a dive off the bank: it keeps its way and glides on, comes up at a quick swim, and splashes less
//   4. the Mover in a flat dive from the shore: a belly flop; flopped for one step; the biggest splash; a wince
//   5. what is no plunge: wading in, a hop off the surface and back, a roll in, a body knocked in, a body that cannot
//      swim
//   6. plungeMin, plungeSteep and plungeTime are the game's to set
//   7. the Platformer, feet first: it goes deeper than a body that only swims, and drifts until it swims
//   8. the Platformer in a dive: it keeps its way and goes deep; in a flat dive, a belly flop
//   9. random input by the water, both bodies with every option on: no error, no number that is none, a plunge only in
//      the water and never longer than its time; the same seed gives the same run
// Usage: node tools/moves/plunge.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---- the ground views: 16-unit cells; a strip of shore, a bank 48 high (x 64 to 128), a pool (x 128 to 512), a shore
const ROWS = Array.from({ length: 14 }, () => '....' + 'BBBB' + '~'.repeat(24) + '....');
const pool = () => new E.TileMap({ rows: ROWS, legend: { B: 1, '~': { floor: 'water', block: true } }, types: { 1: { h: 48 } } });
/** a hero by the pool: at [x, z]; go(i, hero) gives the intent of step i; each(l, hero) sees every step. The log has
 *  every step: sw (swimming), pl (plunging), fl (flopped), rs (the rig's state), sp (its speed along the ground) */
function play({ at = [70, 48], o = {}, go = () => ({}), steps = 300, each }) {
  const map = pool(), hero = new E.Mover(Object.assign({ x: at[0], y: 104, z: at[1], r: 5, swim: true, plunge: true, acrobatics: true }, o)), R = { hero, log: [], nan: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      const v0 = [hero.vx, hero.vy, hero.vz];
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      const l = { i, x: hero.x, z: hero.z, vx: hero.vx, vy: hero.vy, sp: Math.hypot(hero.vx, hero.vy), sw: !!hero.swimming, pl: hero.plunging || null, fl: !!hero.flopped, splash: hero.splash, rs, hurt: hero.hurt, v0 };
      if (each) each(l, hero); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && warns.length === 0, why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : warns[0] || '';
const when = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; }, last = R => R.log[R.log.length - 1], count = (R, f) => R.log.filter(f).length;
// the ways in: a jump off the bank, a dive off it, a dive from the far shore, a wade in from the far shore
const JUMP = i => ({ move: [1, 0], jumpPressed: i === 20 }), DIVE = i => ({ move: [1, 0], sprint: true, jumpPressed: i === 14, divePressed: i === 24 });
const SHORE = { at: [571, 0] }, FLAT = i => ({ move: [-1, 0], sprint: true, divePressed: i === 44 }), WADE = () => ({ move: [-1, 0] });

console.log('\nGoing into water: feet first, in a dive, flat on its belly (engine/my-3d2dge.js, section 19c)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. asked for nothing, it is what it was');
{
  const off = { plunge: false };
  for (const [name, more] of [['a jump off the bank', { go: JUMP }], ['a dive off the bank', { go: DIVE }], ['a dive from the shore', { ...SHORE, go: FLAT }]]) {
    const R = play({ o: off, ...more }), t = when(R, l => l.sw);
    check(`without plunge, ${name} is the swim at once, with no word of a plunge`, fine(R) && t > 0 && R.log.every(l => !l.pl && !l.fl && l.rs.plunge === undefined), t > 0 ? `swimming from step ${t}` : why(R) || 'never in the water');
  }
  const sig = R => R.log.map(l => [l.x, l.z, l.vx, l.vy, l.sw, Object.keys(l.rs).join()].join()).join('|');
  const A = play({ o: off, ...SHORE, go: WADE }), B = play({ ...SHORE, go: WADE });
  check('wading in, a body with plunge and one without run the same, every number and every word of the rig', fine(A) && fine(B) && last(A).sw && sig(A) === sig(B));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. the Mover, feet first');
{
  const R = play({ go: (i, h) => h.swimming ? { move: [0, 1], jumpPressed: !!h.plunging && i % 7 === 0 } : JUMP(i), steps: 260 }), t = when(R, l => l.sw), n = count(R, l => l.pl === 'feet'), L = R.log[t] || {};
  check('a jump off a bank goes in feet first: plunging is \'feet\' from the step it meets the water', fine(R) && t > 0 && L.pl === 'feet' && -L.v0[2] >= 150, t > 0 ? `at step ${t}, coming down at ${f1(-L.v0[2])}` : why(R) || 'never in the water');
  check('the rig is told plunge: \'feet\' beside the swim\'s own words, and no hurt', R.log.filter(l => l.pl).every(l => l.rs.plunge === 'feet' && l.rs.swim === true && l.rs.afloat === true && !l.rs.hurt));
  check('it lasts plungeTime.feet (.35 s), then plunging is null and the word is gone', n >= 41 && n <= 43 && R.log.slice(t + n).every(l => !l.pl && l.rs.plunge === undefined), `${n} steps`);
  const P = R.log.slice(t, t + n), A = R.log.slice(t + n);
  check('until then it neither strokes nor steers nor jumps: it comes to a stop where it went in', P.every(l => l.rs.stroke === 0 && l.z < .5) && Math.abs(P[P.length - 1].x - P[0].x) < 8 && Math.abs(P[P.length - 1].sp) < 3 && P.every(l => near(l.rs.y === undefined ? 104 : l.rs.y, 104, .5)), `${f1(Math.abs(P[P.length - 1].x - P[0].x))} along, ${f1(P[P.length - 1].sp)} a second at its end`);
  check('then it swims the way the stick is held', A.some(l => l.rs.stroke > .3) && Math.abs(last(R).vy) > 20);
  check('a fall into water still never hurts', R.log.every(l => !l.hurt));
  const H = play({ at: [70, 48], go: i => ({ move: [1, 0] }), steps: 200 }), th = when(H, l => l.sw);
  check('walking off the bank is feet first too: it is the speed it meets the water with that tells', th > 0 && H.log[th].pl === 'feet', th > 0 ? `coming down at ${f1(-H.log[th].v0[2])}` : '');
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. the Mover in a dive');
{
  const R = play({ go: DIVE, steps: 260 }), t = when(R, l => l.sw), n = count(R, l => l.pl === 'dive'), L = R.log[t] || {}, h0 = L.v0 ? Math.hypot(L.v0[0], L.v0[1]) : 0;
  check('a dive off the bank goes in as a dive: steeper than plungeSteep', fine(R) && t > 0 && L.pl === 'dive' && Math.atan2(-L.v0[2], h0) >= .75, t > 0 ? `${f2(Math.atan2(-L.v0[2], h0))} radians from level` : why(R) || 'never in the water');
  check('it keeps its way: its speed along the ground is what it met the water with', near(L.sp, h0, 4), `${f1(h0)} before, ${f1(L.sp)} after`);
  check('it lasts plungeTime.dive (.5 s), the rig told plunge: \'dive\'', n >= 59 && n <= 61 && R.log.filter(l => l.pl).every(l => l.rs.plunge === 'dive' && l.rs.swim === true), `${n} steps`);
  const P = R.log.slice(t, t + n), quick = R.hero.walk * .85 * 1.5;
  check('it glides on under the surface, slowing to a quick swim, with no stroke', P[P.length - 1].x - P[0].x > 35 && P.every((l, i) => i === 0 || l.sp <= P[i - 1].sp + 1e-9) && P.every(l => l.rs.stroke === 0) && near(P[P.length - 1].sp, quick, 1), `${f1(P[P.length - 1].x - P[0].x)} along, ending at ${f1(P[P.length - 1].sp)} (a quick swim is ${f1(quick)})`);
  check('and comes up swimming without a pause', R.log[t + n].sw && R.log[t + n + 5].rs.stroke > .5);
  const F = play({ go: JUMP, steps: 200 }), tf = when(F, l => l.sw);
  check('a dive splashes less than a jump in from the same bank', L.splash < F.log[tf].splash && L.splash >= .3, `${f2(L.splash)} against ${f2(F.log[tf].splash)}`);
  check('there is no belly flop in it', R.log.every(l => !l.fl && !l.rs.hurt));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. the Mover in a flat dive');
{
  const R = play({ ...SHORE, go: FLAT, steps: 260 }), t = when(R, l => l.sw), n = count(R, l => l.pl === 'flop'), L = R.log[t] || {}, h0 = L.v0 ? Math.hypot(L.v0[0], L.v0[1]) : 0;
  check('a dive from the shore goes in flat: a belly flop', fine(R) && t > 0 && L.pl === 'flop' && Math.atan2(-L.v0[2], h0) < .75, t > 0 ? `${f2(Math.atan2(-L.v0[2], h0))} radians from level` : why(R) || 'never in the water');
  check('flopped is true on that step alone', L.fl === true && count(R, l => l.fl) === 1);
  check('it stops nearly dead: a quarter of its speed at once, and still within a tenth of a second', L.sp <= h0 * .25 + 1 && R.log[t + 12].sp < 2, `${f1(h0)} before, ${f1(L.sp)} after, ${f1(R.log[t + 12].sp)} a tenth of a second on`);
  check('its splash is the biggest there is', L.splash === 1);
  check('the rig is told plunge: \'flop\' and a wince beside the swim', R.log.filter(l => l.pl).every(l => l.rs.plunge === 'flop' && l.rs.hurt === true && l.rs.expr === 'wince' && l.rs.swim === true));
  check('it lasts plungeTime.flop (.6 s), then it swims', n >= 71 && n <= 73 && !R.log[t + n].pl && last(R).rs.stroke > .3 && last(R).rs.hurt === undefined, `${n} steps`);
  check('it never hurts the body: that is the game\'s to say', R.log.every(l => !l.hurt) && !(R.hero.stun > 0));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. what is no plunge');
{
  const W = play({ ...SHORE, go: WADE }), none = R => fine(R) && R.log.some(l => l.sw) && R.log.every(l => !l.pl && !l.fl && l.rs.plunge === undefined);
  check('wading in from the shore', none(W));
  const Hp = play({ ...SHORE, go: i => ({ move: [-1, 0], jumpPressed: i === 150 || i === 151 }), steps: 300 }), up = Hp.log.slice(150).some(l => !l.sw);
  check('a hop off the surface and back in', none(Hp) && up && last(Hp).sw);
  const Rl = play({ ...SHORE, at: [530, 0], go: () => ({ move: [-1, 0] }), each: (l, h) => { if (l.i === 2) h.dodge(Math.PI); }, steps: 200 });
  check('a roll in', none(Rl));
  const K = play({ at: [110, 48], go: () => ({}), each: (l, h) => { if (l.i === 2) h.knock(0, { down: true }); }, steps: 260 }), tk = when(K, l => l.sw);
  check('a body knocked in comes up flinching, as it did', fine(K) && tk > 0 && K.log.every(l => !l.pl && l.rs.plunge === undefined), tk > 0 ? `in the water at step ${tk}` : 'never in the water');
  const Ns = play({ o: { swim: false }, go: JUMP, steps: 200 });
  check('a body that cannot swim: the water is a hazard, as ever', fine(Ns) && Ns.log.every(l => !l.sw && !l.pl) && Ns.hero.inHazard === true);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. its numbers are the game\'s to set');
{
  const Mn = play({ o: { plungeMin: 400 }, go: JUMP, steps: 200 });
  check('plungeMin: with 400 a jump off the bank is no plunge', fine(Mn) && Mn.log.some(l => l.sw) && Mn.log.every(l => !l.pl));
  const St = play({ o: { plungeSteep: 1.3 }, go: DIVE, steps: 200 }), Sf = play({ o: { plungeSteep: 0 }, ...SHORE, go: FLAT, steps: 200 });
  check('plungeSteep: with 1.3 the dive off the bank is a flop, and with 0 the dive from the shore is a dive', St.log.some(l => l.pl === 'flop') && St.log.every(l => l.pl !== 'dive') && Sf.log.some(l => l.pl === 'dive') && Sf.log.every(l => l.pl !== 'flop'));
  const Tm = play({ o: { plungeTime: { feet: .1 } }, go: JUMP, steps: 200 }), Td = play({ o: { plungeTime: { feet: .1 } }, go: DIVE, steps: 260 });
  check('plungeTime: the ones given are changed, the others stay', count(Tm, l => l.pl === 'feet') >= 11 && count(Tm, l => l.pl === 'feet') <= 13 && count(Td, l => l.pl === 'dive') >= 59, `${count(Tm, l => l.pl === 'feet')} steps feet first, ${count(Td, l => l.pl === 'dive')} in a dive`);
}

// ---- the side views: 16-unit cells. DEEP: a ledge with a pool a cell under its top to its right. LEVEL: a floor with
// water standing a cell deep over its right part (a dive along the floor meets it flat)
const SW = 40, pm = rows => new E.PlatformMap({ rows, legend: { '#': 1, '~': 2 }, types: { 1: {}, 2: { kind: 'water' } } });
const DEEP = () => pm(Array.from({ length: 14 }, (_, r) => r < 6 ? ' '.repeat(SW) : r === 6 ? '#'.repeat(10) + ' '.repeat(SW - 10) : r < 13 ? '#'.repeat(10) + '~'.repeat(SW - 11) + '#' : '#'.repeat(SW)));
const LEVEL = () => pm(Array.from({ length: 10 }, (_, r) => r < 6 ? ' '.repeat(SW) : r < 8 ? ' '.repeat(12) + '~'.repeat(SW - 13) + '#' : '#'.repeat(SW)));
function side({ map = DEEP(), at, o = {}, go = () => ({}), steps = 300, each }) {
  const T = map.T, hero = new E.Platformer(Object.assign({ x: at[0], z: at[1], w: 9, h: 28, run: 95, jump: 300, plunge: true, acrobatics: true }, o)), R = { hero, map, log: [], nan: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      const v0 = [hero.vx, hero.vz];
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.z, hero.vx, hero.vz].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      const l = { i, x: hero.x, z: hero.z, vx: hero.vx, vz: hero.vz, sw: !!hero.swimming, pl: hero.plunging || null, fl: !!hero.flopped, splash: hero.splash, rs, v0, trick: hero.trick };
      if (each) each(l, hero); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const TOP = 8 * 16, PJ = i => ({ x: 1, jump: i >= 10 && i < 40, jumpPressed: i === 10 }), PD = i => ({ x: 1, jump: i >= 10 && i < 40, jumpPressed: i === 10, dash: i === 50 });

// ---------------------------------------------------------------------------------------------------------------
console.log('7. the Platformer, feet first');
{
  const R = side({ at: [100, TOP], go: (i, h) => h.swimming ? { x: -1, up: !!h.plunging, jumpPressed: !!h.plunging && i % 9 === 0 } : PJ(i) }), t = when(R, l => l.sw), n = count(R, l => l.pl === 'feet'), L = R.log[t] || {};
  check('a jump into the pool goes in feet first', fine(R) && t > 0 && L.pl === 'feet' && -L.v0[1] >= 150, t > 0 ? `at step ${t}, coming down at ${f1(-L.v0[1])}` : why(R) || 'never in the water');
  check('the rig is told plunge: \'feet\' beside swim, for plungeTime.feet (.35 s)', n >= 41 && n <= 43 && R.log.filter(l => l.pl).every(l => l.rs.plunge === 'feet' && l.rs.swim === true) && R.log.slice(t + n).every(l => l.rs.plunge === undefined), `${n} steps`);
  const P = R.log.slice(t, t + n);
  check('until then it drifts: the stick, up and the jump button do nothing', P.every((l, i) => i === 0 || Math.abs(l.vx) <= Math.abs(P[i - 1].vx) + 1e-9) && P.every(l => l.vz < 0) && Math.abs(P[P.length - 1].vx) < 2, `vx ${f1(P[0].vx)} to ${f1(P[P.length - 1].vx)}`);
  check('then it swims as asked', R.log.slice(t + n + 20).some(l => l.vx < -20));
  const Q = side({ at: [100, TOP], o: { plunge: false }, go: PJ }), tq = when(Q, l => l.sw), deep = (X, t0) => Math.min(...X.log.slice(t0, t0 + 50).map(l => l.z));
  check('it goes in at half the speed it met the water with, deeper than a body that only swims', near(L.vz, L.v0[1] * .5, 30) && deep(R, t) < deep(Q, tq) - 4, `${f1(L.v0[1])} to ${f1(L.vz)}; lowest ${f1(deep(R, t))} against ${f1(deep(Q, tq))}`);
  const Wk = side({ map: LEVEL(), at: [150, 2 * 16], go: () => ({ x: 1 }) });
  check('walking into water at its own level is no plunge', fine(Wk) && Wk.log.some(l => l.sw) && Wk.log.every(l => !l.pl && l.rs.plunge === undefined));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('8. the Platformer in a dive, and flat on its belly');
{
  const R = side({ at: [80, TOP], go: PD }), t = when(R, l => l.sw), n = count(R, l => l.pl === 'dive'), L = R.log[t] || {};
  check('a dive into the pool goes in as a dive', fine(R) && t > 0 && L.pl === 'dive' && Math.atan2(-L.v0[1], Math.abs(L.v0[0])) >= .75, t > 0 ? `${f2(Math.atan2(-L.v0[1], Math.abs(L.v0[0])))} radians from level` : why(R) || 'never in the water');
  const Q = side({ at: [80, TOP], o: { plunge: false }, go: PD }), tq = when(Q, l => l.sw);
  check('it keeps its way: a tenth of a second in it still goes at most of the speed it met the water with, where a body that only swims has lost it', Math.abs(R.log[t + 12].vx) > Math.abs(L.v0[0]) * .8 && Math.abs(Q.log[tq + 12].vx) < Math.abs(L.v0[0]) * .7, `${f1(L.v0[0])} before; ${f1(R.log[t + 12].vx)} with plunge, ${f1(Q.log[tq + 12].vx)} without`);
  check('and goes deep: lower after half a second than a body that only swims', R.log[t + 60].z < Q.log[tq + 60].z - 6, `${f1(R.log[t + 60].z)} against ${f1(Q.log[tq + 60].z)}`);
  check('it lasts plungeTime.dive (.5 s), the rig told plunge: \'dive\', then it swims', n >= 59 && n <= 61 && R.log.filter(l => l.pl).every(l => l.rs.plunge === 'dive' && l.rs.swim === true) && !last(R).pl, `${n} steps`);
  const F = side({ map: LEVEL(), at: [100, 2 * 16], go: i => ({ x: 1, dash: i === 72 }) }), tf = when(F, l => l.sw), Lf = F.log[tf] || {}, nf = count(F, l => l.pl === 'flop');
  check('a dive along the floor into water at its own level is a belly flop', fine(F) && tf > 0 && Lf.pl === 'flop', tf > 0 ? `${f2(Math.atan2(-Lf.v0[1], Math.abs(Lf.v0[0])))} radians from level, trick ${F.log[tf - 1].trick}` : why(F) || 'never in the water');
  check('flopped is true on that step alone, the splash the biggest, the speed quartered', Lf.fl === true && count(F, l => l.fl) === 1 && Lf.splash === 1 && Math.abs(Lf.vx) <= Math.abs(Lf.v0[0]) * .25 + 1, `${f1(Lf.v0 ? Lf.v0[0] : 0)} to ${f1(Lf.vx)}`);
  check('the rig is told plunge: \'flop\' and a wince, for plungeTime.flop (.6 s)', nf >= 71 && nf <= 73 && F.log.filter(l => l.pl).every(l => l.rs.plunge === 'flop' && l.rs.hurt === true && l.rs.expr === 'wince'), `${nf} steps`);
  let lift = -1; const O = side({ at: [100, TOP], go: PJ, each: (l, h) => { if (l.pl && lift < 0) { lift = l.i; h.x = 60; h.z = TOP; h.vx = h.vz = 0; } }, steps: 200 });
  check('taken out of the water in a plunge, plunging is null again', fine(O) && lift > 0 && O.log.slice(lift + 1).every(l => !l.sw && !l.pl && l.rs.plunge === undefined), `taken out at step ${lift}`);
  const K = side({ at: [130, TOP], go: () => ({}), each: (l, h) => { if (l.i === 2) h.knock(1, 160, 200, .6); }, steps: 200 });
  check('a body knocked in does not plunge', fine(K) && K.log.some(l => l.sw) && K.log.every(l => !l.pl));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('9. random input by the water');
{
  const mover = seed => {
    const rnd = rng(seed); let c = {}, bad = '', run = 0;
    const R = play({ at: [70 + rnd() * 40, 48], o: { lively: true, ledge: true, grab: true, analog: true, airSteer: true, landBySpeed: true, cut: .45, bonk: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, staminaMax: 100 }, steps: 8000,
      go: (i, h) => { const n = i % 1000, shore = Math.floor(i / 1000) % 2; if (n === 0 && i) h.place(shore ? 571 : 70, 104, shore ? 0 : 48); if (i >= 1000 && n < 60) return shore ? FLAT(n) : JUMP(n);   // (to the far shore and off it flat, back to the bank and off it feet first, by turns: by themselves the runs may have no flop in them, or no feet first)
        if (i % 30 === 0) { const a = rnd() < .5 ? (rnd() < .5 ? 0 : Math.PI) + (rnd() - .5) : rnd() * 6.283, m = rnd() < .15 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, jumpPressed: rnd() < .4, divePressed: rnd() < .3, crouch: rnd() < .05 }; if (!h.swimming && h.x > 512 && rnd() < .7) c = { move: [-1, 0], sprint: true, divePressed: rnd() < .6 }; } else c = Object.assign({}, c, { jumpPressed: false, divePressed: false }); return c; },
      each: (l, h) => { if (rnd() < .002) h.knock(rnd() * 6.283); run = l.pl ? run + 1 : 0; if (!bad && ((l.pl && !l.sw) || run > 74 || (l.rs.plunge !== undefined && !l.pl))) bad = `step ${l.i}: plunging ${l.pl}, swimming ${l.sw}, ${run} steps`; } });
    return { R, bad, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.z, l.sw, l.pl].join()).join('|'), kinds: ['feet', 'dive', 'flop'].map(k => R.log.filter((l, i) => l.pl === k && R.log[i - 1] && R.log[i - 1].pl !== k).length) };
  };
  let ok = true, detail = '', tot = [0, 0, 0];
  for (const seed of [3, 14, 15, 92, 65]) { const A = mover(seed); A.kinds.forEach((n, i) => { tot[i] += n; }); if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('the Mover, five runs of 8000 steps: no error, no number that is none, a plunge only in the water and never longer than its time', ok, detail || `${tot[0]} feet first, ${tot[1]} dives, ${tot[2]} flops`);
  check('the runs go in every way', tot.every(n => n > 0), tot.join(', '));
  check('the same seed gives the same run', mover(7).sig === mover(7).sig);
  const plat = seed => {
    const rnd = rng(seed); let c = {}, bad = '', run = 0;
    const R = side({ map: seed % 2 ? DEEP() : LEVEL(), at: seed % 2 ? [60 + rnd() * 60, TOP] : [40 + rnd() * 100, 2 * 16], o: { ledge: true, crouch: true, lively: true, dash: 220, airJumps: 1, wallJump: true, gripSlip: true, kickOff: true }, steps: 8000,
      go: i => { if (i % 30 === 0) c = { x: rnd() < .15 ? 0 : rnd() < .55 ? 1 : -1, jump: rnd() < .75, jumpPressed: rnd() < .4, up: rnd() < .3, down: rnd() < .1, dash: rnd() < .3 }; else c = Object.assign({}, c, { jumpPressed: false, dash: false }); return c; },
      each: (l, h) => { if (rnd() < .002) h.knock(rnd() < .5 ? -1 : 1); run = l.pl ? run + 1 : 0; if (!bad && ((l.pl && !l.sw) || run > 74 || (l.rs.plunge !== undefined && !l.pl))) bad = `step ${l.i}: plunging ${l.pl}, swimming ${l.sw}, ${run} steps`; } });
    return { R, bad, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.z, l.sw, l.pl].join()).join('|'), n: R.log.filter((l, i) => l.pl && R.log[i - 1] && !R.log[i - 1].pl).length };
  };
  let okP = true, detP = '', nP = 0;
  for (const seed of [1, 2, 3, 4, 5, 6]) { const A = plat(seed); nP += A.n; if (!fine(A.R) || A.bad) { okP = false; detP = detP || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('the Platformer, six runs of 8000 steps on two maps: the same holds', okP && nP > 5, detP || `${nP} plunges`);
  check('and the same seed gives the same run', plat(9).sig === plat(9).sig);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nplunge: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nplunge: all passed');
process.exit(problems.length ? 1 : 0);
