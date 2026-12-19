// Stumbling and catching it (engine/my-3d2dge.js, section 17ad: E.Mover's stumble): a curb met at a sprint, a hard
// landing on the move or the game's trip() pitches the body forward, and the run goes on. Each case scripted with no
// browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without stumble a curb stops a sprint dead, a landing is its own, trip()
//      answers false; and with it, a run that meets none of the three is the same run
//   2. a curb at a sprint: it trips up onto it and goes on; stumbled for a step, stumbling from 0 to 1 in stumbleTime,
//      the rig's word; at a run, at a slant, or at a top too high, it is stopped as ever
//   3. a hard landing on the move (with landBySpeed): between a jump and the roll's; standing, or lighter, or
//      harder, it is not
//   4. trip(): shoved the way it is told, or the way it goes; standing, it staggers that way; when it answers false
//   5. the state: it keeps its way and the stick turns it slowly; its speed dips and comes back; no sprint, crouch
//      or jump, but a jump pressed in its last moments; off an edge, hit or into an action it is over; no second
//      stumble while one lasts
//   6. stumbleTime, stumbleAt, curb, stumbleLand and stumbleTurn are the game's to set
//   7. with the other switches: a curb is no bonk and a wall still is; every option on, random input with trips and
//      hits: no error, no number that is none, never in a wall, a stumble never longer than its time; the same seed
//      gives the same run
// Usage: node tools/moves/mover-stumble.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };

// the map: 16-unit cells, west to east: a plateau 50 high (x 0 to 96), open ground, a curb 6 high (x 256 to 320), open
// ground, a low wall 14 high (x 448 to 480), open ground, a wall 48 high (x 640 to 672), open ground
const ROW = 'PPPPPP' + '.'.repeat(10) + 'CCCC' + '.'.repeat(8) + 'LL' + '.'.repeat(10) + 'WW' + '.'.repeat(6);
const field = (types = {}) => new E.TileMap({ rows: Array.from({ length: 14 }, () => ROW), legend: { P: 1, C: 2, L: 3, W: 4 }, types: Object.assign({ 1: { h: 50 }, 2: { h: 6 }, 3: { h: 14 }, 4: { h: 48 } }, types) });
const inWall = (map, b) => { const c = map.cell(Math.floor(b.x / map.T), Math.floor(b.y / map.T)); return c < 0 || (c > 0 && map.types[c].h > b.z + 2.01); };
const RUN = 85, SPRINT = 125, T = 60;   // (a stumble's steps: half a second)

/** a hero on the field: at [x, z] (y: 104); go(i, hero) gives the intent of step i; each(l, hero) sees every step. The
 *  log has every step: st (stumbling), by (stumbled), sp (its speed), rs (the rig's state) */
function play({ map = field(), at = [170, 0], y = 104, o = {}, go = () => ({}), steps = 240, each }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y, z: at[1], r: 5, stumble: true }, o)), R = { hero, map, log: [], nan: 0, wall: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero);
      hero.update(DT, map, c || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      if (!hero.action && inWall(map, hero)) R.wall++;
      const l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, sp: Math.hypot(hero.vx, hero.vy), g: hero.onGround, f: hero.facing, st: hero.stumbling || 0, by: hero.stumbled || null, rs, act: hero.action ? hero.action.name : null, land: rs.land || 0, hit: hero.hitWall };
      if (each) each(l, hero); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && R.wall === 0 && warns.length === 0, why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : R.wall ? `${R.wall} steps in a wall` : warns[0] || '';
const when = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; }, last = R => R.log[R.log.length - 1], count = (R, f) => R.log.filter(f).length;
const SPR = () => ({ move: [1, 0], sprint: true }), WALK = () => ({ move: [1, 0] });

console.log('\nStumbling and catching it (engine/my-3d2dge.js, section 17ad)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. asked for nothing, it is what it was');
{
  const off = { stumble: false };
  const C = play({ o: off, go: SPR, steps: 160 });
  check('without stumble a curb stops a sprint dead, and there is no word of a stumble', fine(C) && last(C).x < 256 && last(C).sp < 1 && C.log.every(l => !l.st && !l.by && l.rs.stumble === undefined), `stopped at x ${f1(last(C).x)}`);
  const Tr = play({ o: off, go: WALK, steps: 60, each: (l, h) => { if (l.i === 30) l.t = h.trip(); } });
  check('trip() answers false and changes nothing', Tr.log[30].t === false && Tr.log.every(l => !l.st) && near(last(Tr).sp, RUN, .5));
  const sig = R => R.log.map(l => [l.x, l.y, l.z, l.vx, l.vy, l.f, Object.keys(l.rs).join()].join()).join('|');
  const script = i => ({ move: i < 150 ? [-.3, 1] : i < 300 ? [.2, -1] : [-1, .1], sprint: i % 200 > 100, jumpPressed: i % 83 === 0 });
  const A = play({ o: off, at: [200, 0], go: script, steps: 500 }), B = play({ at: [200, 0], go: script, steps: 500 });
  check('with stumble on, a run that meets no curb, lands no drop and is not tripped is the same run, every number and every word', fine(A) && fine(B) && sig(A) === sig(B) && B.log.every(l => !l.st));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. a curb at a sprint');
{
  const R = play({ go: SPR, steps: 200 }), t = when(R, l => l.by === 'curb'), n = count(R, l => l.st > 0), L = R.log[t] || {};
  check('sprinting into a curb, it trips up onto it and goes on', fine(R) && t > 0 && near(L.z, 6, 1e-6) && L.g && L.x > 256 && last(R).x > 300, t > 0 ? `at step ${t}: x ${f1(L.x)}, z ${f1(L.z)}` : why(R) || 'no stumble');
  check('stumbled is \'curb\' on that step alone', count(R, l => l.by) === 1);
  check('it keeps four fifths of its speed over the curb, and never stops', near(L.sp, R.log[t - 1].sp * .8, 3) && R.log.slice(t).every(l => l.sp > 50), `${f1(R.log[t - 1].sp)} before, ${f1(L.sp)} after, slowest ${f1(Math.min(...R.log.slice(t).map(l => l.sp)))}`);
  check('stumbling runs from 0 to 1 in stumbleTime (.5 s), and the rig is told stumble', n >= T - 1 && n <= T + 1 && R.log.filter(l => l.st > 0).every((l, i, a) => (i === 0 || l.st > a[i - 1].st) && l.st < 1 && near(l.rs.stumble, l.st, 1e-9)) && R.log.slice(t + n).every(l => l.rs.stumble === undefined), `${n} steps`);
  check('it does not sprint while it stumbles, and sprints on when it is over', R.log.filter(l => l.st > 0).every(l => l.rs.sprint === false) && near(last(R).sp, SPRINT, 1) && last(R).rs.sprint === true, `${f1(last(R).sp)} at the end`);
  const W = play({ at: [200, 0], go: WALK, steps: 120 });
  check('at a run the curb stops it, as ever', fine(W) && W.log.every(l => !l.st) && last(W).x < 256 && last(W).sp < 1);
  const H = play({ at: [370, 0], go: SPR, steps: 120 });
  check('a top higher than curb (10) stops a sprint, as ever', fine(H) && H.log.every(l => !l.st) && last(H).x < 448 && last(H).sp < 1);
  const a = 75 * Math.PI / 180, Sl = play({ at: [215, 0], y: 30, go: () => ({ move: [Math.cos(a), Math.sin(a)], sprint: true }), steps: 190 });
  check('met at a slant it slides along the curb with no stumble', fine(Sl) && Sl.log.some(l => l.hit) && Sl.log.every(l => !l.st) && last(Sl).x < 256, `y ${f1(last(Sl).y)}`);
  const b = 30 * Math.PI / 180, Sq = play({ at: [190, 0], y: 60, go: () => ({ move: [Math.cos(b), Math.sin(b)], sprint: true }), steps: 140 }), tq = when(Sq, l => l.by === 'curb');
  check('met nearly square it trips onto it and keeps the way it went', fine(Sq) && tq > 0 && Math.abs(angDiff(Math.atan2(Sq.log[tq].vy, Sq.log[tq].vx), b)) < .02, tq > 0 ? `going ${f2(Math.atan2(Sq.log[tq].vy, Sq.log[tq].vx))}` : 'no stumble');
  const crate = new E.Body({ x: 182, y: 104, z: 0, r: 4, h: 8 }), Hd = play({ o: { grab: true, stumbleAt: 40 }, go: i => i < 40 ? {} : SPR(), steps: 260, each: (l, h) => { if (l.i === 0) l.took = h.take(crate); l.hold = !!h.holding; } });
  check('with its hands full it does not, however slow a stumble is set to start: the curb stops it', !Hd.err && Hd.log[0].took === true && last(Hd).hold && Hd.log.every(l => !l.st) && last(Hd).x < 256 && Hd.log.some(l => l.hit), Hd.err ? String(Hd.err.stack || Hd.err).slice(0, 260) : `took ${Hd.log[0].took}, x ${f1(last(Hd).x)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. a hard landing on the move');
{
  const lw = { landBySpeed: true };
  const R = play({ o: lw, at: [60, 50], go: WALK, steps: 200 }), t = when(R, l => l.by === 'landing'), L = R.log[t] || {};
  check('a drop of 50 landed at a run is a stumble: harder than stumbleLand, short of the roll', fine(R) && t > 0 && L.land >= .7 && L.land < 1 && L.g, t > 0 ? `land ${f2(L.land)}` : why(R) || 'no stumble');
  check('the run goes on through it, with no roll', R.log.every(l => !l.act) && R.log.slice(t).every(l => l.sp > 40) && near(last(R).sp, RUN, 1), `slowest ${f1(Math.min(...R.log.slice(t).map(l => l.sp)))}`);
  const J = play({ o: lw, at: [130, 0], go: i => ({ move: [1, 0], jumpPressed: i === 20 }), steps: 140 });
  check('a jump on level ground lands lighter: no stumble', fine(J) && J.log.some(l => l.land > .3) && J.log.every(l => !l.st));
  const S = play({ o: lw, at: [94, 50], go: i => ({ move: i < 14 ? [1, 0] : [0, 0] }), steps: 160 }), ls = S.log.find(l => l.land > 0) || {};
  check('the same drop landed nearly standing is no stumble', fine(S) && ls.land >= .7 && S.log.every(l => !l.st), `land ${f2(ls.land || 0)}`);
  const Hi = play({ map: field({ 1: { h: 70 } }), o: lw, at: [60, 70], go: WALK, steps: 200 });
  check('a drop of 70 landed at a run is the roll\'s, as ever', fine(Hi) && Hi.log.some(l => l.act === 'roll') && Hi.log.every(l => l.by !== 'landing'));
  const No = play({ at: [60, 50], go: WALK, steps: 200 });
  check('without landBySpeed a landing is one of its three, and none of them a stumble', fine(No) && No.log.every(l => l.by !== 'landing'));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. trip()');
{
  const R = play({ at: [120, 0], go: WALK, steps: 160, each: (l, h) => { if (l.i === 40) l.t = h.trip(); } }), L = R.log[41];
  check('running, trip() answers true and it stumbles the way it goes, shoved on by 40', fine(R) && R.log[40].t === true && L.st > 0 && near(R.log[40].sp, RUN, 1) && R.log.slice(41, 44).some(l => l.sp > RUN + 25) && Math.abs(L.vy) < 1e-6, `${f1(R.log[40].sp)} then ${f1(L.sp)}`);
  check('stumbled is \'trip\' until the step after the game\'s call has ended', R.hero && R.log[40].by === null && R.log[41].by === 'trip' && R.log[42].by === null);
  check('it catches itself: back at a run a moment after', near(last(R).sp, RUN, 1) && !last(R).st && R.log.slice(41).every(l => l.sp > 40));
  const D = play({ at: [120, 0], go: WALK, steps: 100, each: (l, h) => { if (l.i === 40) h.trip(Math.PI / 2); } }), Ld = D.log[41];
  check('trip(angle) shoves it that way: its way bends toward it', Ld.vy > 30 && Ld.vx > 60, `vx ${f1(Ld.vx)}, vy ${f1(Ld.vy)}`);
  const Fm = play({ at: [120, 0], go: () => ({}), steps: 100, each: (l, h) => { if (l.i === 10) l.t = h.trip({ x: h.x, y: h.y + 30 }); } });
  check('trip({ x, y }) shoves it away from there; standing, it staggers a few steps that way and stops', Fm.log[10].t === true && last(Fm).y < 104 - 8 && near(last(Fm).x, 120, .5) && last(Fm).sp < 1 && !last(Fm).st, `to y ${f1(last(Fm).y)}`);
  const Sp = play({ at: [120, 0], go: WALK, steps: 100, each: (l, h) => { if (l.i === 40) h.trip(0, { speed: 10 }); } });
  check('its shove is the game\'s to set', Sp.log.slice(41, 44).every(l => l.sp < RUN + 12) && Sp.log[41].st > 0);
  const no = (name, more, pre) => { const N = play(Object.assign({ at: [120, 0], go: WALK, steps: 80, each: (l, h) => { if (pre && l.i === 39) pre(h); if (l.i === 40) l.t = h.trip(); } }, more)); check(`trip() answers false ${name}`, !N.err && N.log[40].t === false, String(N.log[40].t)); };
  no('in the air', { go: i => ({ move: [1, 0], jumpPressed: i === 30 }) });
  no('while it already stumbles', {}, h => h.trip());
  no('in an action', {}, h => h.dodge(0));
  no('knocked', {}, h => h.knock(0));
  no('with its hands full', {}, h => { h.holding = { x: 0, y: 0, z: 0 }; });
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. the state');
{
  const trip = (go, more = {}) => play(Object.assign({ at: [120, 0], y: 60, go, steps: 140, each: (l, h) => { if (l.i === 40) h.trip(); } }, more));
  const R = trip(i => ({ move: i <= 40 ? [1, 0] : [0, 1] })), S = R.log.filter(l => l.st > 0), end = S[S.length - 1];
  check('it keeps its way: the stick thrown across turns it only slowly (stumbleTurn: 1 radian a second)', fine(R) && Math.abs(angDiff(0, end.f)) > .3 && Math.abs(angDiff(0, end.f)) < .55, `${f2(angDiff(0, end.f))} radians in half a second`);
  const Q = trip(WALK), P = Q.log.filter(l => l.st > 0), v0 = P[0].sp, lo = Math.min(...P.map(l => l.sp)), at = P.find(l => l.sp === lo).st;
  check('its speed dips to a little over half, about a third of the way through, and is back by seven tenths', lo > (RUN + 40) * .5 && lo < (RUN + 40) * .6 && at > .25 && at < .45 && P.filter(l => l.st >= .7).every(l => near(l.sp, RUN + 40, 1)), `${f1(v0)} down to ${f1(lo)} at ${f2(at)}, ${f1(P[P.length - 1].sp)} at its end`);
  const Jm = trip(i => ({ move: [1, 0], jumpPressed: i === 55, sprint: true, crouch: i > 45 && i < 60 }));
  check('a jump, a sprint and a crouch asked for in the middle of it are not taken', fine(Jm) && Jm.log.filter(l => l.st > 0).every(l => l.g && l.rs.sprint === false && l.rs.crouch === false));
  const Jl = trip(i => ({ move: [1, 0], jumpPressed: i === 92 })), te = when(Jl, l => l.i > 41 && !l.st);
  check('a jump pressed in its last moments is kept: it jumps as the stumble ends', fine(Jl) && te > 0 && Jl.log.slice(te, te + 4).some(l => !l.g), te > 0 ? `over at step ${te}` : '');
  const Ed = play({ at: [70, 50], go: WALK, steps: 120, each: (l, h) => { if (l.i === 12) h.trip(); } }), ta = when(Ed, l => !l.g);
  check('off an edge it falls as ever, and the stumble is over', fine(Ed) && ta > 0 && Ed.log.slice(ta + 1).every(l => !l.st || l.by === 'landing' || l.i > when(Ed, q => q.i > ta && q.g)), ta > 0 ? `in the air at step ${ta}` : 'never left the plateau');
  const Kn = trip(WALK, { each: (l, h) => { if (l.i === 40) h.trip(); if (l.i === 55) h.knock(Math.PI); } });
  check('a hit ends it', fine(Kn) && Kn.log[54].st > 0 && Kn.log.slice(56, 80).every(l => !l.st));
  const Ac = trip(WALK, { each: (l, h) => { if (l.i === 40) h.trip(); if (l.i === 55) h.dodge(0); } });
  check('an action ends it, and it does not come back after', !Ac.err && Ac.log[54].st > 0 && Ac.log.slice(57).every(l => !l.st));
  const Tw = play({ at: [190, 0], go: SPR, steps: 200, each: (l, h) => { if (l.i === 30) h.trip(); } }), nt = Tw.log.filter(l => l.by).map(l => l.by);
  check('a curb met while it stumbles is no second stumble: it is stopped there', fine(Tw) && nt.join() === 'trip', nt.join() || 'none');
  const Rs = trip(WALK, { each: (l, h) => { if (l.i === 40) h.trip(); if (l.i === 55) h.respawn(); } });
  check('a respawn ends it', !Rs.err && Rs.log[55].st > 0 && Rs.log.slice(56).every(l => !l.st));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. its numbers are the game\'s to set');
{
  const Tm = play({ o: { stumbleTime: .25 }, go: SPR, steps: 200 });
  check('stumbleTime: with .25 it is over in half the time', count(Tm, l => l.st > 0) >= 29 && count(Tm, l => l.st > 0) <= 31, `${count(Tm, l => l.st > 0)} steps`);
  const At = play({ o: { stumbleAt: 60 }, at: [200, 0], go: WALK, steps: 160 });
  check('stumbleAt: with 60 a run trips onto the curb too', fine(At) && At.log.some(l => l.by === 'curb') && last(At).x > 270);
  const Cb = play({ o: { curb: 16 }, at: [370, 0], go: SPR, steps: 160 }), Cl = play({ o: { curb: 4 }, go: SPR, steps: 160 });
  check('curb: with 16 a top 14 high is tripped onto, and with 4 a curb 6 high stops it', fine(Cb) && Cb.log.some(l => l.by === 'curb' && near(l.z, 14, 1e-6)) && fine(Cl) && Cl.log.every(l => !l.st) && last(Cl).x < 256);
  const Ld = play({ o: { landBySpeed: true, stumbleLand: .4 }, at: [130, 0], go: i => ({ move: [1, 0], jumpPressed: i === 20 }), steps: 140 });
  check('stumbleLand: with .4 a whole jump landed at a run stumbles', fine(Ld) && Ld.log.some(l => l.by === 'landing'));
  const Tn = play({ o: { stumbleTurn: 0 }, at: [120, 0], y: 60, go: i => ({ move: i <= 40 ? [1, 0] : [0, 1] }), steps: 100, each: (l, h) => { if (l.i === 40) h.trip(); } }), St = Tn.log.filter(l => l.st > 0);
  check('stumbleTurn: with 0 the stick does not turn it at all', St.length > 50 && St.every(l => near(l.f, 0, 1e-9)));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('7. with the other switches');
{
  const bk = { bonk: true };
  const Bc = play({ o: bk, go: SPR, steps: 200, each: (l, h) => { l.bk = !!h.bonking || !!h.bonked; } });
  check('with bonk, a curb at a sprint is the stumble and no bonk', fine(Bc) && Bc.log.some(l => l.by === 'curb') && Bc.log.every(l => !l.bk));
  const Bw = play({ o: bk, at: [560, 0], go: SPR, steps: 120, each: (l, h) => { l.bk = !!h.bonking || !!h.bonked; } });
  check('and a wall met flat out is still the bonk, with no stumble', fine(Bw) && Bw.log.some(l => l.bk) && Bw.log.every(l => !l.st));
  const O = { acrobatics: true, lively: true, ledge: true, grab: true, analog: true, airSteer: true, landBySpeed: true, cut: .45, bonk: true, walkOff: true, hillSlide: true, traction: true, brace: true, gripSlip: true, kickOff: true, staminaMax: 100 };
  const An = play({ o: O, go: SPR, steps: 220 });
  check('with every other option on, a sprint into the curb trips onto it and goes on', fine(An) && An.log.some(l => l.by === 'curb') && last(An).x > 300, why(An) || `x ${f1(last(An).x)}`);
  const run = seed => {
    const rnd = rng(seed); let c = {}, bad = '', len = 0;
    const R = play({ at: [130 + rnd() * 100, 0], y: 60 + rnd() * 100, o: O, steps: 9000,
      go: i => { if (i % 30 === 0) { const a = rnd() < .6 ? (rnd() < .5 ? 0 : Math.PI) + (rnd() - .5) * .8 : rnd() * 6.283, m = rnd() < .1 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .6, jumpPressed: rnd() < .25, crouch: rnd() < .05 }; } else c = Object.assign({}, c, { jumpPressed: false }); return c; },
      each: (l, h) => { if (rnd() < .004) h.trip(rnd() < .5 ? undefined : rnd() * 6.283); if (rnd() < .001) h.knock(rnd() * 6.283); len = l.st > 0 ? len + 1 : 0; if (!bad && (len > T + 2 || l.st < 0 || l.st >= 1 || (l.st > 0 && !l.g) || (l.rs.stumble !== undefined) !== (l.st > 0))) bad = `step ${l.i}: stumbling ${l.st}, on the ground ${l.g}, ${len} steps`; } });
    const by = k => R.log.filter(l => l.by === k).length;
    return { R, bad, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.st].join()).join('|'), by: [by('curb'), by('landing'), by('trip')] };
  };
  let ok = true, detail = '', tot = [0, 0, 0];
  for (const seed of [2, 7, 18, 28, 182]) { const A = run(seed); A.by.forEach((n, i) => { tot[i] += n; }); if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('five runs of 9000 steps with trips and hits: no error, no number that is none, never in a wall, a stumble only on its feet and never longer than its time', ok, detail || `${tot[0]} curbs, ${tot[1]} landings, ${tot[2]} trips`);
  check('the runs stumble every way', tot.every(n => n > 0), tot.join(', '));
  check('the same seed gives the same run', run(5).sig === run(5).sig);
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nmover-stumble: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-stumble: all passed');
process.exit(problems.length ? 1 : 0);
