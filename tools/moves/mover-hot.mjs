// Pulling back from harm (engine/my-3d2dge.js, section 19e: E.Mover's hotGround): on ground that hurts its feet a foot
// snaps up and the body hops, foot to foot, and on fire it cannot stand still. Each case scripted with no browser,
// at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without hotGround a tagged floor is ground like any other and burning does
//      nothing; with it, on a map with no such floor, the same run
//   2. a hop: the step its feet are on hot ground a foot snaps up; stung for a step; hotFoot and the rig's word; how
//      high, how long; it keeps its speed and its steering
//   3. foot to foot: each landing on hot ground is the next hop, on the other foot; it cannot stand on it; off it,
//      the hopping stops and the word is gone
//   4. a jump: pressed on the step it would hop, or at any time in a hop, it is a whole jump
//   5. what is not hotGround: another tag, a wall's top and a solid shape over a hot floor; the tags the game names
//   6. where it does not hop: in a roll, knocked down, carried; and hotHop is the game's to set
//   7. on fire: burning is the game's to set; it runs on with the stick let go and steers with it; it cannot crouch;
//      seconds count down; water puts it out; without hotGround it does nothing
//   8. with every option on, random input over coals with hits and fires: no error, no number that is none, hotFoot
//      only in a hop or on hot ground; the same seed gives the same run
// Usage: node tools/moves/mover-hot.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// the map: 16-unit cells, west to east: open ground, a bed of coals (x 160 to 256: '^', tagged 'hot'), open ground, a
// strip of spikes (x 320 to 352: 's', tagged 'spikes'), open ground, a block 12 high on a hot floor (x 416 to 448: 'B'),
// open ground, a pool (x 512 to 608)
const ROW = '.'.repeat(10) + '^'.repeat(6) + '....' + 'ss' + '....' + 'BB' + '....' + '~'.repeat(6) + '....';
const field = () => new E.TileMap({ rows: Array.from({ length: 12 }, () => ROW), legend: { '^': { floor: 'hot' }, s: { floor: 'spikes' }, B: { tile: 1, floor: 'hot' }, '~': { floor: 'water', block: true } }, types: { 1: { h: 12 } } });
const plain = () => new E.TileMap({ rows: Array.from({ length: 12 }, () => '.'.repeat(ROW.length)) });
const RUN = 85, HOP = 90, AIR = 31;   // (a hop's steps in the air: twice 90 over 700, at 120 a second)

/** a hero by the coals: at x (y: 100); go(i, hero) gives the intent of step i; each(l, hero) sees every step. The log
 *  has every step: foot (hotFoot), stung, g (on the ground), rs (the rig's state), hot (the floor's tag under it) */
function play({ map = field(), at = 130, y = 100, o = {}, go = () => ({}), steps = 240, each }) {
  const hero = new E.Mover(Object.assign({ x: at, y, r: 5, hotGround: true }, o)), R = { hero, map, log: [], nan: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      const l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, sp: Math.hypot(hero.vx, hero.vy), g: hero.onGround, foot: hero.hotFoot || 0, stung: !!hero.stung, burn: hero.burning, rs, tag: map.floorAt(hero.x, hero.y), act: hero.action ? hero.action.name : null, sw: !!hero.swimming };
      if (each) each(l, hero); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && warns.length === 0, why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : warns[0] || '';
const when = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; }, last = R => R.log[R.log.length - 1], count = (R, f) => R.log.filter(f).length;
const WALK = () => ({ move: [1, 0] });

console.log('\nPulling back from harm: hot ground, and on fire (engine/my-3d2dge.js, section 19e)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. asked for nothing, it is what it was');
{
  const A = play({ o: { hotGround: false }, go: WALK, steps: 260 });
  check('without hotGround a tagged floor is ground like any other: it walks across with no hop and no word', fine(A) && A.log.every(l => l.g && !l.foot && !l.stung && l.rs.hotFoot === undefined) && last(A).x > 270);
  const Bn = play({ o: { hotGround: false }, at: 60, go: () => ({}), steps: 80, each: (l, h) => { if (l.i === 10) h.burning = true; } });
  check('and burning, set by the game, does nothing to it', fine(Bn) && Bn.log.every(l => l.sp < 1 && l.rs.burning === undefined));
  const sig = R => R.log.map(l => [l.x, l.y, l.z, l.vx, l.vy, l.vz, Object.keys(l.rs).join()].join()).join('|');
  const script = i => ({ move: i < 150 ? [1, .2] : i < 300 ? [-.4, 1] : [-1, -.3], sprint: i % 180 > 90, jumpPressed: i % 71 === 0, crouch: i > 400 && i < 430 });
  const P = play({ map: plain(), o: { hotGround: false }, go: script, steps: 500 }), Q = play({ map: plain(), go: script, steps: 500 });
  check('with hot on, a run over ground that is not hot is the same run, every number and every word', fine(P) && fine(Q) && sig(P) === sig(Q));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. a hop');
{
  const R = play({ go: WALK, steps: 120 }), t = when(R, l => l.stung), L = R.log[t] || {};
  check('the step its feet are on hot ground a foot snaps up and it hops', fine(R) && t > 0 && L.tag === 'hot' && !L.g && L.vz > HOP - 8 && R.log[t - 1].g && R.log[t - 1].tag === 'hot' && R.log[t - 2].tag !== 'hot', t > 0 ? `at step ${t}, x ${f1(L.x)}, up at ${f1(L.vz)}` : why(R) || 'no hop');
  check('stung is true on that step alone, until the next hop', L.stung && !R.log[t + 1].stung && R.log.slice(t + 1, t + AIR - 2).every(l => !l.stung));
  check('hotFoot is 1, the right foot first, and the rig is told it', L.foot === 1 && L.rs.hotFoot === 1 && L.rs.air === true);
  const up = R.log.slice(t, t + AIR + 2), hi = Math.max(...up.map(l => l.z)), n = up.findIndex(l => l.g);
  check('the hop is hotHop (90) up: about 6 high and a quarter of a second long', hi > 5 && hi < 6.5 && n >= AIR - 2 && n <= AIR + 1, `${f1(hi)} high, ${n} steps`);
  check('it keeps its speed through the hop, at a run', R.log.slice(t, t + AIR).every(l => near(l.sp, RUN, 1)));
  const S = play({ go: i => ({ move: i < 55 ? [1, 0] : [0, 1] }), steps: 80 });
  check('and its steering: the stick turned in the hop turns its way', fine(S) && last(S).vy > 30, `vy ${f1(last(S).vy)}`);
  const Ld = play({ at: 140, o: { landBySpeed: true }, go: i => ({ move: [1, 0], jumpPressed: i === 5 }), steps: 100 }), tl = when(Ld, l => l.stung);
  check('landing on it from a jump is a hop too (a landing the body runs through: one it rolls out of hops when the roll is over)', fine(Ld) && tl > 40 && Ld.log[tl - 1].g && Ld.log[tl].foot === 1, `at step ${tl}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. foot to foot');
{
  const R = play({ go: WALK, steps: 260 }), hops = R.log.filter(l => l.stung);
  check('each landing on hot ground is the next hop, on the other foot', fine(R) && hops.length >= 4 && hops.every((l, i) => l.foot === (i % 2 ? -1 : 1)) && hops.every((l, i) => i === 0 || Math.abs(l.i - hops[i - 1].i - AIR) <= 2), `${hops.length} hops: ${hops.map(l => l.foot).join(' ')}`);
  check('it is on the hot floor for one step at a time', R.log.filter(l => l.g && l.tag === 'hot').every((l, i, a) => i === 0 || l.i - a[i - 1].i > 5));
  check('the foot stays up through each landing on it', R.log.slice(hops[0].i, hops[hops.length - 1].i).every(l => l.foot !== 0 && l.rs.hotFoot === l.foot));
  const off = when(R, l => l.i > hops[hops.length - 1].i && l.g);
  check('down on ground that does not hurt, the hopping stops and the word is gone', off > 0 && R.log.slice(off).every(l => l.g && !l.foot && !l.stung && l.rs.hotFoot === undefined) && last(R).x > 256, off > 0 ? `at x ${f1(R.log[off].x)}` : '');
  const St = play({ at: 200, go: () => ({}), steps: 200 }), sh = St.log.filter(l => l.stung);
  check('set down on it and left alone, it hops in place from foot to foot', fine(St) && sh.length >= 6 && sh.every((l, i) => l.foot === (i % 2 ? -1 : 1)) && near(last(St).x, 200, .01), `${sh.length} hops`);
  const Sp = play({ at: 100, o: { airSteer: true }, go: () => ({ move: [1, 0], sprint: true }), steps: 160 });
  check('a body that keeps its speed in the air (airSteer) crosses at a sprint', fine(Sp) && Sp.log.filter(l => l.tag === 'hot').every(l => l.sp > 120) && Sp.log.some(l => l.stung));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. a jump');
{
  const t0 = when(play({ go: WALK, steps: 120 }), l => l.stung);
  const J = play({ go: i => ({ move: [1, 0], jumpPressed: i === t0 }), steps: 120 });
  check('pressed on the step it would hop, it is a whole jump and no hop', fine(J) && J.log[t0].vz > 200 && !J.log[t0].stung && !J.log[t0].foot, `up at ${f1(J.log[t0].vz)}`);
  for (const d of [3, 12, 24]) {
    const K = play({ go: i => ({ move: [1, 0], jumpPressed: i === t0 + d }), steps: 140 }), tj = when(K, l => l.i > t0 && l.vz > 200);
    check(`pressed ${d} steps into a hop, it is a whole jump from the hop's landing`, fine(K) && tj > t0 + d && tj <= t0 + AIR + 2 && count(K, l => l.stung) === 1, tj > 0 ? `jumps at step ${tj}` : 'no jump');
  }
  const N = play({ go: i => ({ move: [1, 0], jumpPressed: i === 20 }), steps: 200 });
  check('a jump pressed long before the coals is only that jump', fine(N) && N.log.filter((l, i) => l.vz > 200 && !(N.log[i - 1].vz > 200)).length === 1);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. what is not hot');
{
  const Sk = play({ at: 290, go: WALK, steps: 120 });
  check('a floor with another tag is not, to a body whose hotGround is true', fine(Sk) && Sk.log.some(l => l.tag === 'spikes') && Sk.log.every(l => !l.stung && !l.foot));
  const Nm = play({ at: 290, o: { hotGround: ['coals', 'spikes'] }, go: WALK, steps: 120 }), Nh = play({ at: 130, o: { hotGround: ['coals', 'spikes'] }, go: WALK, steps: 120 });
  check('hotGround: [\'coals\', \'spikes\'] names the tags: spikes hurt it, and a floor tagged \'hot\' does not', fine(Nm) && Nm.log.some(l => l.stung && l.tag === 'spikes') && fine(Nh) && Nh.log.every(l => !l.stung));
  const On = play({ o: { hotGround: 'spikes' }, at: 290, go: WALK, steps: 120 });
  check('one tag may be given as a word', On.log.some(l => l.stung));
  const Bk = play({ at: 432, o: { z: 12 }, go: i => ({ move: i % 40 < 20 ? [.3, 0] : [-.3, 0] }), steps: 140 }), top = Bk.log.filter(l => l.g && near(l.z, 12, .01));
  check('a block\'s top over a hot floor is not hot', fine(Bk) && top.length > 10 && top.every(l => l.tag === 'hot') && Bk.log.every(l => !l.stung), `${top.length} steps on it`);
  E.SHAPES.deck = { parts: [['box', 'oak', [0, 0, 0], [48, 48, 4]]] };
  const map = field(), sol = map.solid('deck', 200, 100, 0, {});
  const So = play({ map, at: 200, o: { z: 12, onGround: false }, go: () => ({}), steps: 120 });
  check('nor a solid shape laid over the coals: on it, it stands', fine(So) && !!sol && So.log.every(l => !l.stung) && last(So).g && near(last(So).z, 4, .01) && last(So).tag === 'hot', `z ${f1(last(So).z)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. where it does not hop, and how high');
{
  const Rl = play({ at: 150, go: () => ({ move: [1, 0] }), steps: 120, each: (l, h) => { if (l.i === 2) l.r = !!h.dodge(0, 60); } }), ra = Rl.log.filter(l => l.act === 'roll');
  check('in a roll over the coals it does not hop; out of it on them, it does', !Rl.err && ra.length > 10 && ra.some(l => l.tag === 'hot') && ra.every(l => !l.stung) && Rl.log.some(l => l.stung && !l.act));
  const Kd = play({ at: 200, go: () => ({}), steps: 360, each: (l, h) => { if (l.i === 40) h.knock(0, { down: true, speed: 10 }); l.down = h.downed; } }), dn = Kd.log.filter(l => l.down && l.g);
  check('knocked down on them it lies there and does not hop; up again, it does', !Kd.err && dn.length > 10 && dn.every(l => !l.stung) && Kd.log.slice(dn[dn.length - 1].i).some(l => l.stung), `${dn.length} steps down`);
  const Hb = play({ at: 200, go: () => ({}), steps: 60, each: (l, h) => { if (l.i === 0) h.heldBy = {}; } });
  check('carried over them it does not, and stung is over with the step', !Hb.err && Hb.log[0].stung && Hb.log.slice(1).every(l => !l.stung));
  const Hh = play({ o: { hotHop: 150 }, go: WALK, steps: 120 }), th = when(Hh, l => l.stung);
  check('hotHop is the game\'s to set', th > 0 && Hh.log[th].vz > 140 && Math.max(...Hh.log.slice(th, th + 60).map(l => l.z)) > 14);
  const Cr = play({ at: 140, go: () => ({ move: [1, 0], crouch: true }), steps: 200 });
  check('sneaking onto them it hops all the same', fine(Cr) && Cr.log.filter(l => l.stung).length >= 2);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('7. on fire');
{
  const B = play({ at: 40, go: () => ({}), steps: 160, each: (l, h) => { if (l.i === 10) h.burning = true; if (l.i === 130) h.burning = false; } });
  check('burning, set by the game: with the stick let go it runs on the way it faces', fine(B) && B.log.slice(40, 130).every(l => near(l.sp, RUN, 1) && Math.abs(l.vy) < 1e-6 && l.vx > 0) && B.log.slice(12, 130).every(l => l.rs.burning === true), `${f1(B.log[60].sp)} a second`);
  check('when the game says it is out, it stops and the word is gone', last(B).sp < 1 && B.log.slice(132).every(l => l.rs.burning === undefined));
  const St = play({ at: 40, go: i => ({ move: i < 60 ? [0, 0] : [0, .4] }), steps: 140, each: (l, h) => { if (l.i === 10) h.burning = true; } });
  check('the stick steers it, and half a push is still a run', fine(St) && last(St).vy > 80 && Math.abs(last(St).vx) < 5 && near(last(St).sp, RUN, 1), `vx ${f1(last(St).vx)}, vy ${f1(last(St).vy)}`);
  const Sp = play({ at: 40, go: () => ({ move: [1, 0], sprint: true }), steps: 80, each: (l, h) => { if (l.i === 0) h.burning = true; } });
  check('sprint is still a sprint', last(Sp).sp > 120);
  const Cr = play({ at: 40, go: () => ({ crouch: true }), steps: 80, each: (l, h) => { if (l.i === 10) h.burning = true; } });
  check('it cannot crouch or sneak', Cr.log.slice(40).every(l => l.rs.crouch !== true && near(l.sp, RUN, 1)));
  const Tm = play({ at: 40, go: () => ({}), steps: 160, each: (l, h) => { if (l.i === 10) h.burning = .5; } }), nb = count(Tm, l => l.rs.burning === true);
  check('a number is seconds: half a second of fire, then it is out', fine(Tm) && nb >= 58 && nb <= 61 && Tm.hero.burning === false && last(Tm).sp < 1, `${nb} steps`);
  const W = play({ at: 470, o: { swim: true }, go: () => ({}), steps: 200, each: (l, h) => { if (l.i === 0) h.burning = true; } }), tw = when(W, l => l.sw);
  check('water puts it out: afloat, burning is false', fine(W) && tw > 0 && W.log.slice(tw + 1).every(l => l.burn === false && l.rs.burning === undefined), tw > 0 ? `in the water at step ${tw}` : 'never reached the water');
  const Jb = play({ at: 40, go: i => ({ jumpPressed: i === 40 }), steps: 100, each: (l, h) => { if (l.i === 10) h.burning = true; } });
  check('it still jumps', Jb.log.some(l => l.vz > 200));
  const Hc = play({ at: 120, go: () => ({}), steps: 200, each: (l, h) => { if (l.i === 0) h.burning = true; } });
  check('on fire over the coals it hops across at a run, and both words are said', fine(Hc) && Hc.log.some(l => l.rs.hotFoot && l.rs.burning) && last(Hc).x > 256);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('8. random input over the coals');
{
  const O = { acrobatics: true, lively: true, ledge: true, grab: true, swim: true, analog: true, airSteer: true, landBySpeed: true, cut: .45, bonk: true, walkOff: true, hillSlide: true, traction: true, brace: true, gripSlip: true, kickOff: true, stumble: true, plunge: true, staminaMax: 100, hotGround: ['hot', 'spikes'] };
  const run = seed => {
    const rnd = rng(seed); let c = {}, bad = '';
    const R = play({ at: 100 + rnd() * 250, y: 40 + rnd() * 100, o: O, steps: 9000,
      go: i => { if (i % 30 === 0) { const a = rnd() < .6 ? (rnd() < .5 ? 0 : Math.PI) + (rnd() - .5) : rnd() * 6.283, m = rnd() < .2 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, jumpPressed: rnd() < .3, crouch: rnd() < .08, divePressed: rnd() < .1 }; } else c = Object.assign({}, c, { jumpPressed: false, divePressed: false }); return c; },
      each: (l, h) => { if (rnd() < .002) h.knock(rnd() * 6.283, rnd() < .3 ? { down: true } : {}); if (rnd() < .002) h.burning = rnd() < .5 ? true : rnd() * 2; if (rnd() < .004) h.burning = false; if (h.inHazard) h.respawn();
        if (!bad && ((l.foot && l.g && l.tag !== 'hot' && l.tag !== 'spikes') || (l.stung && !l.foot) || ![0, 1, -1].includes(l.foot) || ((l.rs.hotFoot !== undefined) !== !!l.foot))) bad = `step ${l.i}: hotFoot ${l.foot}, on the ground ${l.g}, floor ${l.tag}, stung ${l.stung}`; } });
    return { R, bad, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.foot].join()).join('|'), hops: R.log.filter(l => l.stung).length, fire: R.log.filter(l => l.rs.burning).length };
  };
  let ok = true, detail = '', hops = 0, fire = 0;
  for (const seed of [4, 8, 15, 16, 23]) { const A = run(seed); hops += A.hops; fire += A.fire; if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('five runs of 9000 steps with hits and fires: no error, no number that is none, a foot up only in a hop or on hot ground', ok, detail || `${hops} hops, ${fire} steps on fire`);
  check('the runs hop and burn', hops > 50 && fire > 500, `${hops}, ${fire}`);
  check('the same seed gives the same run', run(42).sig === run(42).sig);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nmover-hot: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-hot: all passed');
process.exit(problems.length ? 1 : 0);
