// The crouch slide (engine/my-3d2dge.js, section 19l): with crouchSlide, crouch pressed at a sprint drops the ground
// views' body onto a hip; it slides feet first, slowing, under what it would crawl under, and comes up running. Each
// case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a crouch at a sprint is the crouch
//   2. in: at a sprint, on the ground; not at a run, not in the air; slideFrom
//   3. the slide: the ground slows it, the stick turns it a little, it faces the way it goes, a wall takes its speed
//   4. out: while crouch is held, slideMin at the least, until it is slower than its walk; up running, or in a crouch
//   5. a jump: early, the long jump, as crouch at a run then jump always was; later, a jump with the speed it has
//   6. a bar: with clearance it is as low as on hands and knees, and passes under at speed; under a long roof it
//      slides on until it is out or has stopped; without clearance a bar is a wall; a tap well before a bar slides
//      on to it and under, the button let go, where the bar is no farther off than its speed still carries it
//   7. what ends it: a hit, an edge, deep water
//   8. what the rig is told, and the figure's pose
//   9. with every option on, random play: no error, no number that is none, never inside a solid
// Usage: node tools/moves/mover-crouchslide.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// a beam: 16 across the way the body goes (x), 96 along (y), 4 thick; its underside at the height it is placed at
E.SHAPES.csBeam = { parts: [['box', 'oak', [0, 0, 0], [16, 96, 4]]] };
const Y = 104, ON = { crouchSlide: true };
/** ground, 16-unit cells, 60 by 14: open, or rows of its own (# a wall 48 high, b a block 24 high, ~ deep water);
 *  beams: [[x, the height of its underside], ...] */
const yard = (beams = [], rows) => { const map = new E.TileMap({ rows: rows || Array.from({ length: 14 }, () => '.'.repeat(60)), legend: { '#': 1, b: 2, '~': { floor: 'water', block: true } }, types: { 1: { h: 48 }, 2: { h: 24 } } }); for (const [x, z] of beams) map.solid('csBeam', x, Y, z); return map; };
const ROWS = fill => Array.from({ length: 14 }, () => fill);
/** a Mover in the yard: it sprints the way +x from x 40, and go(i, hero, R) adds to its intent of step i (crouch, a
 *  jump, the stick). The log has every step */
function play({ beams = [], rows, o = {}, at = [40, Y], z = 0, go = () => ({}), steps = 400, map = yard(beams, rows), rig = null }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z, r: 5 }, o)), R = { hero, map, log: [], nan: 0, err: null, inside: '' };
  try {
    for (let i = 0; i < steps; i++) {
      hero.update(DT, map, Object.assign({ move: [1, 0], sprint: true }, go(i, hero, R)));
      const rs = hero.rigState(); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.h].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || (rig && !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite)))) R.nan++;
      if (!R.inside) for (const s of map.solids || []) if (Math.abs(hero.x - s.x) < s.hx - .5 && Math.abs(hero.y - s.y) < s.hy - .5 && hero.z + hero.h > s.z + .02 && hero.z < s.top - 2.5) R.inside = `step ${i}: at ${f1(hero.x)}, ${f1(hero.y)}, feet ${f1(hero.z)}, ${f1(hero.h)} tall, under a solid from ${s.z} to ${s.top}`;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, h: hero.h, g: hero.onGround, sp: Math.hypot(hero.vx, hero.vy), dir: Math.atan2(hero.vy, hero.vx), facing: hero.facing, slide: !!hero.hipSliding, crouch: !!hero.crouch, crawl: !!hero.crawling, trick: hero.trick || null, stun: hero.stun > 0, swim: !!hero.swimming, rs, J: rig ? Object.fromEntries(Object.entries(rig.J).filter(e => e[1] && e[1].slice).map(e => [e[0], e[1].slice()])) : null });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none ' : '';
const slid = R => R.log.filter(l => l.slide), from = R => slid(R)[0], last = R => slid(R)[slid(R).length - 1];
const C = 120, hold = (a, b) => i => ({ crouch: i >= a && i < b });   // (crouch from step a to b: by step 120 it is at its sprint)

console.log('\nThe crouch slide (engine/my-3d2dge.js, section 19l)\n');

console.log('1. asked for nothing, it is what it was');
{
  const A = play({ go: hold(C, 400) });
  check('without crouchSlide a crouch at a sprint is the crouch: it slows to its sneak, and nothing slides', fine(A) && A.log[C - 1].sp > 120 && !slid(A).length && A.log.every(l => !l.rs.slideOn && !l.rs.hipSlide) && near(A.end.sp, 32, 1) && A.end.crouch, why(A) || `${f1(A.log[C - 1].sp)} a second, then ${f1(A.end.sp)}`);
}

console.log('\n2. in');
const HELD = play({ o: ON, go: hold(C, 400) });
{
  const A = HELD, a = from(A);
  check('crouch pressed at a sprint: hipSliding from that step, with the speed it had', fine(A) && !!a && a.i === C && a.sp > 120 && !A.log[C - 1].slide, why(A) || (a ? `at step ${a.i}, ${f1(a.sp)} a second` : 'no slide'));
  const B = play({ o: ON, go: i => ({ sprint: false, crouch: i >= C }) });
  check('at a run it is the crouch, as ever', fine(B) && near(B.log[C - 1].sp, 85, 1) && !slid(B).length && B.end.crouch && near(B.end.sp, 32, 1), why(B));
  const D = play({ o: ON, go: i => ({ jumpPressed: i === C, crouch: i >= C + 20 && i < C + 40 }) });
  check('in the air it is no slide', fine(D) && !D.log[C + 20].g && !slid(D).length, why(D));
  const F = play({ o: Object.assign({ slideFrom: 80 }, ON), go: i => ({ sprint: false, crouch: i >= C }) }), G = play({ o: Object.assign({ slideFrom: 130 }, ON), go: hold(C, 400) });
  check('slideFrom is the speed it takes: 80 lets a run slide, 130 not even a sprint', fine(F) && fine(G) && !!from(F) && !slid(G).length, why(F) + why(G));
  const H = play({ o: ON, go: i => ({ crouch: i >= 5 }) });
  check('crouch held from a stand never slides, however fast the crouch would go', fine(H) && !slid(H).length, why(H));
}

console.log('\n3. the slide');
{
  const A = HELD, a = from(A), half = A.log[C + 60], S = slid(A);
  check('the ground slows it by slideDrag, 90 a second each second: after half a second', near(a.sp - half.sp, 45, 1.5) && half.slide, `${f1(a.sp)} to ${f1(half.sp)}`);
  check('it goes the way it went, and faces it', S.every(l => Math.abs(l.dir) < 1e-9 && Math.abs(l.facing) < 1e-6 && near(l.y, Y, 1e-6)));
  const B = play({ o: ON, go: i => i >= C ? { crouch: true, move: [0, 1] } : {} }), b = slid(B), turn = b.length ? b[b.length - 1].dir - b[0].dir : 0, secs = b.length * DT, first = b.length > 13 ? (b[13].dir - b[1].dir) / (12 * DT) : 0;
  check('the stick across it turns it a little: slideTurn, 1.2 radians a second, square across it, less as it comes round; and it does not speed it', fine(B) && b.length > 60 && near(first, 1.2, .03) && turn > .6 && turn < 1.2 * secs && b.every((l, k) => !k || l.sp <= b[k - 1].sp + 1e-6), why(B) || `${f2(first)} radians a second at first, ${f2(turn)} radians in ${f2(secs)} seconds`);
  const D = play({ o: Object.assign({ slideDrag: 30, slideTurn: 0 }, ON), go: i => i >= C ? { crouch: true, move: [0, 1] } : {} }), d = slid(D);
  check('slideDrag and slideTurn are the game\'s to set', fine(D) && near(d[0].sp - d[120].sp, 30, 1) && d.every(l => Math.abs(l.dir) < 1e-9), why(D));
  const wall = ROWS('.'.repeat(13) + '#'.repeat(3) + '.'.repeat(44)), W = play({ o: ON, rows: wall, go: (i, h) => ({ crouch: h.x >= 180 }), steps: 300 }), w = slid(W);   // (a wall at x 208, met some 23 units into the slide)
  check('a wall takes the speed that went into it, and the slide is over there', fine(W) && w.length > 5 && w.length < 60 && W.end.x < 208 - 4.9 && W.end.x > 195 && !W.end.slide, why(W) || `${w.length} steps of it, stopped at x ${f1(W.end.x)}`);
  const I = play({ o: Object.assign({ traction: true }, ON), map: new E.TileMap({ rows: ROWS('i'.repeat(60)), legend: { i: { floor: 'ice' } }, friction: { ice: .15 } }), go: hold(C + 120, 900), steps: 700 }), ic = slid(I);
  check('with traction, slippery ground slows it less', fine(I) && ic.length > 120 && ic[0].sp - ic[60].sp < 20, why(I) || (ic.length ? `${f1(ic[0].sp)} to ${f1(ic[Math.min(60, ic.length - 1)].sp)} in half a second on ice` : 'no slide'));
}

console.log('\n4. out');
{
  const A = HELD, z = last(A), after = A.log[z.i + 1];
  check('held, it lasts until it is slower than its walk, some 70 units on; then it is in a crouch, on its feet', near(z.sp, 50, 1.5) && near(z.x - from(A).x, 72, 6) && after.crouch && !after.slide && A.end.crouch && near(A.end.sp, 32, 1), `${slid(A).length} steps, ${f1(z.x - from(A).x)} units, to ${f1(z.sp)} a second`);
  const B = play({ o: ON, go: hold(C, C + 12) }), b = slid(B), up = B.log[last(B).i + 1];
  check('let go at once, it lasts slideMin, .3 of a second, and is up running with the speed it has left', fine(B) && near(b.length, 36, 2) && !up.crouch && up.sp > 95 && B.log[up.i + 30].sp > 120 && B.log.slice(up.i).every(l => !l.crouch), why(B) || `${b.length} steps, up at ${f1(up.sp)} a second`);
  const D = play({ o: ON, go: hold(C, C + 70) }), d = slid(D);
  check('let go later, it is up on that step', fine(D) && near(d.length, 70, 2) && !D.log[last(D).i + 1].crouch, why(D) || `${d.length} steps`);
  const T = play({ o: ON, go: i => ({ crouch: i === C }) }), t = slid(T);
  check('a tap is a slide of slideMin', fine(T) && near(t.length, 36, 2), why(T) || `${t.length} steps`);
  const M = play({ o: Object.assign({ slideMin: .6, slideEnd: 100 }, ON), go: hold(C, C + 12) }), M2 = play({ o: Object.assign({ slideEnd: 100 }, ON), go: hold(C, 400) });
  check('slideMin and slideEnd are the game\'s to set', fine(M) && fine(M2) && slid(M).length < 40 && near(last(M2).sp, 100, 1.5), `${slid(M).length} steps: slower than slideEnd before slideMin is up; held, to ${f1(last(M2).sp)}`);
}

console.log('\n5. a jump');
{
  const AC = Object.assign({ acrobatics: true }, ON);
  const A = play({ o: AC, go: i => ({ crouch: i >= C && i < C + 80, jumpPressed: i === C + 12 }) }), j = A.log[C + 13];
  check('with the acrobatics, a jump in its first .3 of a second is the long jump, the way it slid', fine(A) && j.trick === 'long' && !j.g && j.sp > 85 * 1.85 && !j.slide && Math.abs(j.dir) < 1e-6, why(A) || `${j.trick}, ${f1(j.sp)} a second`);
  const B = play({ o: AC, go: i => ({ crouch: i >= C && i < C + 200, jumpPressed: i === C + 50 }) }), b0 = B.log[C + 49], b1 = B.log[C + 52], land = B.log.find(l => l.i > C + 52 && l.g);
  check('later it is a jump with the speed it has, and the button still down takes none of it in the air', fine(B) && b0.slide && !b1.g && b1.trick !== 'long' && near(b1.sp, b0.sp, 3) && land && land.sp > b0.sp - 6 && B.log.slice(C + 52, land.i).every(l => !l.crouch), why(B) || `${f1(b0.sp)} in the slide, ${f1(b1.sp)} off the ground, ${land ? f1(land.sp) : '?'} coming down`);
  check('down again with the button still held, it is in a crouch, and does not slide again', land && B.log[land.i + 3].crouch && !B.log.slice(land.i).some(l => l.slide));
  const D = play({ o: ON, go: i => ({ crouch: i >= C && i < C + 80, jumpPressed: i === C + 12 }) }), d = D.log[C + 14];
  check('without the acrobatics an early jump is a jump too', fine(D) && !d.g && d.trick === null && near(d.sp, D.log[C + 11].sp, 3), why(D));
  const L = play({ o: AC, go: i => ({ sprint: false, crouch: i >= C && i < C + 40, jumpPressed: i === C + 12 }) });
  check('and crouch at a run, then jump, is the long jump it always was', fine(L) && !slid(L).length && L.log[C + 13].trick === 'long', why(L));
}

console.log('\n6. a bar');
{
  const CL = Object.assign({ clearance: true }, ON), bar = [[260, 16]];   // (it is at its sprint by x 180, and the slide begins a little before the bar)
  const startAt = (R, x) => R.log.findIndex(l => l.x >= x);
  const P = play({ o: CL, go: (i, h) => ({ crouch: h.x >= 225 && h.x < 300 }), beams: bar }), s = slid(P), under = P.log.filter(l => Math.abs(l.x - 260) < 8);
  check('with clearance it is slideH high while it slides: its hands and knees\' height, 12', fine(P) && s.length > 20 && s.every(l => l.h === 12) && P.log[s[0].i - 1].h === 32, why(P));
  check('and passes under a bar 16 up faster than it runs, never inside it', !P.inside && under.length > 5 && under.every(l => l.slide && l.sp > 85) && P.end.x > 400, P.inside || `under it at ${f1(Math.min(...under.map(l => l.sp)))} a second or faster`);
  const N = play({ o: CL, go: () => ({}), beams: bar });
  check('at a sprint with no slide, the same bar brings it down to hands and knees or stops it: it does not pass at speed', fine(N) && !N.inside && N.log.filter(l => Math.abs(l.x - 260) < 8).every(l => l.sp < 60), why(N) || N.inside);
  const roof = n => Array.from({ length: n }, (_, k) => [260 + k * 16, 16]);
  const R4 = play({ o: CL, go: (i, h) => ({ crouch: h.x >= 225 && h.x < 245 }), beams: roof(3) }), r4 = slid(R4), out4 = last(R4);
  check('under a roof it slides on with the button let go, until it is out from under it', fine(R4) && !R4.inside && r4.length > 50 && out4.x > 260 + 2 * 16 + 8 && R4.log[out4.i + 20].h === 32 && !R4.log[out4.i + 20].crouch, why(R4) || R4.inside || `the button let go at x 245, the slide over at x ${f1(out4.x)}, past the roof's end at 300`);
  const R9 = play({ o: Object.assign({ crawl: true }, CL), go: (i, h) => ({ crouch: h.x >= 225 && h.x < 245 }), beams: roof(12), steps: 1700 }), r9 = slid(R9), end9 = last(R9), l9 = R9.log[end9.i + 30];
  check('under a roof longer than its slide it slides until it has all but stopped, and is on hands and knees there', fine(R9) && !R9.inside && end9.sp < 8 && end9.x < 260 + 11 * 16 && l9.crawl && l9.h === 12, why(R9) || R9.inside || `stopped at x ${f1(end9.x)}, ${f1(end9.sp)} a second`);
  check('and crawls on out from under it, and stands', R9.end.x > 260 + 12 * 16 && R9.end.h === 32, `at x ${f1(R9.end.x)}`);
  const H = play({ o: Object.assign({ slideH: 20 }, CL), go: (i, h) => ({ crouch: h.x >= 225 && h.x < 300 }), beams: bar });
  check('slideH is the game\'s to set: 20 high, the bar 16 up is a wall to the slide', fine(H) && !H.inside && slid(H).every(l => l.h === 20) && slid(H).every(l => l.x < 260 - 7), why(H) || H.inside);
  const X = play({ o: ON, go: (i, h) => ({ crouch: h.x >= 225 && h.x < 300 }), beams: bar });
  check('without clearance it is as tall as it was, and the bar is a wall', fine(X) && slid(X).length > 5 && slid(X).every(l => l.h === 32) && X.log.every(l => l.x < 260 - 7 || Math.abs(l.y - Y) > 40), why(X));
  // a tap: crouch down for four steps, from `far` before the bar's near edge (x 252)
  const tap = (far, o = CL, beams = bar) => { let t = -1; const R = play({ o, beams, go: (i, h) => { if (t < 0 && h.x >= 252 - far) t = i; return { crouch: t >= 0 && i < t + 4 }; } }), un = R.log.filter(l => Math.abs(l.x - 260) < 8); return { R, un, slidUnder: un.length > 3 && un.every(l => l.slide), least: un.length ? Math.min(...un.map(l => l.sp)) : 0, len: slid(R).length, past: R.log.findIndex(l => l.x > 300) }; };
  const near = tap(30), far = tap(50), none = tap(50, CL, []), off = tap(100);
  check('a tap 30 before the bar goes under it sliding, as it did', fine(near.R) && !near.R.inside && near.slidUnder && near.least > 80, why(near.R) || near.R.inside || `under it at ${f1(near.least)} a second`);
  check('a tap 50 before it does too: the slide\'s .3 of a second is over short of the bar, and it slides on to it', fine(far.R) && !far.R.inside && far.slidUnder && far.least > 55 && far.len > none.len + 10 && far.past > 0 && (off.past < 0 || far.past < off.past - 60), why(far.R) || far.R.inside || `under it at ${f1(far.least)} a second, sliding ${far.len} steps where the same tap in the open slides ${none.len}; past the bar on step ${far.past}, where a tap too far off ${off.past < 0 ? 'is still crawling under it at the run\'s end' : 'is on step ' + off.past}`);
  check('in the open the tap is the slide it was: .3 of a second, and up', none.len >= 34 && none.len <= 37 && !none.R.end.crouch && none.R.end.h === 32, `${none.len} steps`);
  check('a tap farther off than its speed carries it ends as it did, on its feet short of the bar', fine(off.R) && !off.R.inside && off.len === none.len && !off.slidUnder, `${off.len} steps of slide`);
  const low = tap(50, CL, [[260, 8]]), high = tap(50, CL, [[260, 40]]);
  check('a bar too low to slide under does not keep it down, nor one it can stand under', fine(low.R) && !low.R.inside && low.len === none.len && fine(high.R) && high.len === none.len, `${low.len} and ${high.len} steps of slide`);
  const noCl = tap(50, ON);
  check('and without clearance a bar ahead is nothing to the slide', noCl.len === none.len);
}

console.log('\n7. what ends it');
{
  const K = play({ o: ON, go: (i, h) => { if (i === C + 20) h.knock([h.x + 20, h.y], {}); return { crouch: i >= C }; } });
  check('a hit ends it: flinching, it is not sliding', fine(K) && K.log[C + 19].slide && !K.log[C + 21].slide && K.log[C + 21].stun, why(K));
  const edge = ROWS('b'.repeat(14) + '.'.repeat(46)), Ed = play({ o: ON, rows: edge, z: 24, go: (i, h) => ({ crouch: h.x >= 195 }), steps: 300 }), e = slid(Ed), fly = Ed.log[last(Ed).i + 1];   // (a block 24 high, its edge at x 224)
  check('off an edge it flies on with the speed it has, and lands on its feet', fine(Ed) && e.length > 10 && e.every(l => l.z === 24) && !fly.g && !fly.slide && near(fly.sp, last(Ed).sp, 2) && Ed.end.g && Ed.end.z === 0, why(Ed) || `off at x ${f1(last(Ed).x)}, ${f1(fly.sp)} a second`);
  const lake = ROWS('.'.repeat(17) + '~'.repeat(12) + '.'.repeat(31)), Wt = play({ o: Object.assign({ swim: true }, ON), rows: lake, go: (i, h) => ({ crouch: h.x >= 240 }), steps: 300 });
  check('deep water takes it: afloat, it is not sliding', fine(Wt) && slid(Wt).length > 5 && Wt.log.some(l => l.swim) && Wt.log.every(l => !(l.swim && l.slide)), why(Wt));
}

console.log('\n8. what the rig is told, and the figure');
{
  const A = HELD;
  check('sliding, the state says slideOn: \'hip\' and hipSlide, over a sprint\'s legs; not before, not after', A.log.every(l => l.slide ? l.rs.slideOn === 'hip' && l.rs.hipSlide === true && l.rs.crouch === false && l.rs.sprint === true : !l.rs.slideOn && !l.rs.hipSlide));
  check('E.ACTIONS.hipSlide answers it, with the whole figure', !!E.ACTIONS.hipSlide && E.ACTIONS.hipSlide.word === true && !E.ACTIONS.hipSlide.mask && typeof E.ACTIONS.hipSlide.pose === 'function');
  const rig = new E.Humanoid({ size: 1, build: 'heroic', weapon: null, seed: 3 }), F = play({ o: ON, go: hold(C, C + 60), rig }), o = rig.o;
  const m = F.log[C + 40].J, run = F.log[C - 1].J, back = F.log[last(F).i + 40].J;
  check('down on a hip: the hips near the ground, the trunk leant back, the head up and behind them', fine(F) && m.hipC[2] < 5 && m.hipC[2] > 2 && m.shC[0] < m.hipC[0] - 4 && m.shC[2] > m.hipC[2] + 5 && m.head[2] > m.shC[2] + 2 && run.hipC[2] > 11, why(F) || `hips ${f1(m.hipC[2])} up (running ${f1(run.hipC[2])}), shoulders ${f1(m.hipC[0] - m.shC[0])} behind them`);
  check('feet first: the left leg out ahead, all but straight, its heel just over the ground; the right folded under it', m.footL[0] > m.hipC[0] + 12 && m.footL[2] < 2 && dist(m.hipL, m.footL) > (o.legUpper + o.legLower) * .95 && m.footR[0] < m.footL[0] - 5 && m.footR[2] < 2, `the left foot ${f1(m.footL[0] - m.hipC[0])} ahead of the hips, the right ${f1(m.footR[0] - m.hipC[0])}`);
  check('the right hand on the ground behind, the left arm out ahead', m.handR[0] < m.hipC[0] - 3 && m.handR[2] < 1.5 && m.handL[0] > m.shL[0] + 3);
  const limbs = J => [[J.hipL, J.kneeL, o.legUpper], [J.kneeL, J.footL, o.legLower], [J.hipR, J.kneeR, o.legUpper], [J.kneeR, J.footR, o.legLower], [J.shL, J.elbowL, o.armUpper], [J.elbowL, J.handL, o.armLower], [J.shR, J.elbowR, o.armUpper], [J.elbowR, J.handR, o.armLower]];
  check('every limb keeps its length in it, and nothing is under the ground', F.log.slice(C + 20, C + 58).every(l => limbs(l.J).every(q => near(dist(q[0], q[1]), q[2], .05)) && Object.entries(l.J).every(e => e[0] === 'bladeDir' || e[1][2] > -.01)));
  check('a third of a second after it, it is up in its run again', back.hipC[2] > 11 && back.head[2] > 25, `hips ${f1(back.hipC[2])} up`);
}

console.log('\n9. with every option on, random play');
{
  const run = seed => { const r = rng(seed), o = { crouchSlide: true, clearance: true, crawl: true, acrobatics: true, swim: true, hitSides: true, breakfall: true, stumble: true, plunge: true, traction: true, ledge: true, grab: true }; let c = {}, n = 0, bad = '';
    const rows = Array.from({ length: 14 }, (_, y) => (y % 5 === 2 ? '.'.repeat(20) + 'bb' + '.'.repeat(14) + '##' + '.'.repeat(8) + '~~~~' + '.'.repeat(10) : '.'.repeat(60)));
    const R = play({ o, rows, beams: [[150, 16], [166, 16], [330, 26], [440, 12]], at: [60 + seed * 20, Y], steps: 9000, go: (i, h) => {
      if (i % 45 === 0) { const a = r() < .6 ? (r() < .5 ? 0 : Math.PI) + (r() - .5) * .6 : r() * 6.283; c = { move: [Math.cos(a), Math.sin(a)], sprint: r() < .85, crouch: r() < .45 }; }
      if (h.hipSliding) { n++; if (!h.onGround) bad = bad || 'step ' + i + ': sliding in the air'; if (h.h !== 12) bad = bad || 'step ' + i + ': ' + h.h + ' tall in the slide'; if (h.swimming) bad = bad || 'step ' + i + ': sliding afloat'; }
      if (r() < .003) h.knock([h.x + r() * 40 - 20, h.y + r() * 40 - 20], { weight: r() });
      if (h.inHazard) h.respawn();
      return Object.assign({ jumpPressed: r() < .012 }, c);
    } });
    return { R, n, bad, sig: R.log.map(l => [l.x, l.y, l.z, l.slide].join()).join('|') };
  };
  const A = [1, 2, 3, 4, 5, 6, 7, 8].map(run), again = run(3);
  check('eight runs of 9000 steps among bars, walls, a block and water: no error, no number that is none, never inside a solid, sliding only on the ground and 12 tall', A.every(a => fine(a.R) && !a.R.inside && !a.bad), A.map(a => why(a.R) || a.R.inside || a.bad).filter(Boolean).join('; ') || `${A.reduce((s, a) => s + a.n, 0)} steps in a slide`);
  check('and it slid in every one of them', A.every(a => a.n > 30), A.map(a => a.n).join(', '));
  check('the same seed gives the same run', again.sig === A[2].sig);
  check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\nmover-crouchslide: ${problems.length} FAILED` : '\nmover-crouchslide: all passed');
process.exit(problems.length ? 1 : 0);
