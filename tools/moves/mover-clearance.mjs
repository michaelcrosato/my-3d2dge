// Low ceilings (engine/my-3d2dge.js, section 19h: E.Mover's clearance): the ground views' body is as tall as its stance,
// ducks or crawls under what is over its head, stands up only where there is room, and a rise that meets a ceiling
// stops there. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without clearance a beam lower than it stands is a wall and a jump under
//      one is pushed out sideways; with it, where nothing is overhead, the same run
//   2. its height: standing, crouched, on hands and knees; the game's own numbers; in the air; switched off
//   3. a duck: under a beam lower than it stands it passes at the pace it had, pressed down as far as the beam is low
//   4. a crawl: under one lower than its crouch a body with crawl goes down on hands and knees and is up again when
//      it is out; a body with no crawl meets a wall; lower than its lowest stance is a wall to either
//   5. standing up takes room: a crouch let go under a beam stays as low as the beam, and its head meets it
//   6. a head bump: a jump under a beam stops at it and falls; ducked, at once; in the open, none
//   7. while something else has the body it is not pushed out from under a beam: knocked down there, it gets up there
//   8. with every option on, random play among beams of every height with jumps, crouches, rolls and hits: no error,
//      no number that is none, never inside a solid, its height and its words in bounds; the same seed, the same run
//   9. it minds the way it goes, not all round: down once and up once under a beam, at a run and at a sprint; a lift
//      it stands beside and a shelf it walks along are not over it; from a stand against a beam, a push of the stick
//      takes it under
// Usage: node tools/moves/mover-clearance.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// a beam: 16 across the way the body walks (x), 96 along (y), 4 thick; its underside at the height it is placed at
E.SHAPES.clBeam = { parts: [['box', 'oak', [0, 0, 0], [16, 96, 4]]] };
const Y = 104, ON = { clearance: true };
/** open ground, 16-unit cells, with beams: [[x, the height of its underside], ...] */
const yard = beams => { const map = new E.TileMap({ rows: Array.from({ length: 14 }, () => '.'.repeat(44)) }); for (const [x, z] of beams) map.solid('clBeam', x, Y, z); return map; };
/** a Mover in the yard: at x; go(i, hero) the intent of step i; each(i, hero) before step i (the game's own calls). The
 *  log has every step */
function play({ beams = [], o = {}, at = 120, go = () => ({ move: [1, 0] }), each, steps = 300, map = yard(beams) }) {
  const hero = new E.Mover(Object.assign({ x: at, y: Y, r: 5 }, o)), R = { hero, map, log: [], nan: 0, err: null, inside: '' };
  try {
    for (let i = 0; i < steps; i++) {
      if (each) each(i, hero, R);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.h].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      // inside a solid: its middle over the solid's footprint and its span through the solid's
      if (!R.inside) for (const s of map.solids || []) if (Math.abs(hero.x - s.x) < s.hx - .5 && Math.abs(hero.y - s.y) < s.hy - .5 && hero.z + hero.h > s.z + .02 && hero.z < s.top - 2.5) R.inside = `step ${i}: at ${f1(hero.x)}, ${f1(hero.y)}, feet ${f1(hero.z)}, ${f1(hero.h)} tall, under a solid from ${s.z} to ${s.top}`;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, h: hero.h, g: hero.onGround, vz: hero.vz, sp: Math.hypot(hero.vx, hero.vy), duck: hero.ducking || 0, hh: hero.headHit || 0, crouch: !!hero.crouch, crawl: !!hero.crawling, down: !!hero.downed, act: hero.action ? hero.action.name : null, rs });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const sig = R => R.log.map(l => [l.x, l.y, l.z, l.g, l.crouch, l.act].join()).join('|');
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : '';
const under = (R, x, w = 6) => R.log.filter(l => Math.abs(l.x - x) < w);   // (the steps its middle is under a beam at x)

console.log('\nLow ceilings: the ground views\' body minds what is over its head (engine/my-3d2dge.js, section 19h)\n');

console.log('1. asked for nothing, it is what it was');
{
  const A = play({ beams: [[200, 26]] });
  check('without clearance a beam lower than it stands is a wall: it stops at its edge, 32 tall', fine(A) && near(A.end.x, 187, .6) && A.end.sp < 1 && A.log.every(l => l.h === 32 && !l.rs.duck && !l.rs.headHit), why(A) || `stopped at x ${f1(A.end.x)}`);
  const B = play({ beams: [[200, 40]], at: 200, go: i => ({ jumpPressed: i === 5 }), steps: 120 });
  check('and a jump under a beam is pushed out sideways and goes on rising', Math.max(...B.log.map(l => l.z)) > 20 && Math.abs(B.end.x - 200) > 8, `it rose to ${f1(Math.max(...B.log.map(l => l.z)))} and came down at x ${f1(B.end.x)}`);
  const script = i => ({ move: [Math.cos(i / 90), Math.sin(i / 70)], sprint: i % 300 < 120, crouch: i % 400 > 320, jumpPressed: i % 150 === 40 });
  const C = play({ go: script, steps: 900 }), D = play({ o: ON, go: script, steps: 900 });
  check('with it, where nothing is overhead: the same run, number for number', fine(D) && sig(C) === sig(D) && D.log.every(l => !l.rs.duck && !l.rs.headHit), why(D));
}

console.log('\n2. its height');
{
  const st = (o, c) => play({ o: Object.assign({}, ON, o), go: () => ({ crouch: c }), steps: 30 }).end.h;
  check('standing it is as tall as it was made (32); crouched 20; with crawl, crouched is on hands and knees: 12', st({}, false) === 32 && st({}, true) === 20 && st({ crawl: true }, true) === 12 && st({ crawl: true }, false) === 32);
  check('the numbers are the game\'s to set: h, crouchH, crawlH', st({ h: 40 }, false) === 40 && st({ crouchH: 24 }, true) === 24 && st({ crawl: true, crawlH: 9 }, true) === 9 && st({ h: 18 }, true) === 18, `${st({ h: 40 }, false)}, ${st({ crouchH: 24 }, true)}, ${st({ crawl: true, crawlH: 9 }, true)}; a body made 18 tall crouches no taller: ${st({ h: 18 }, true)}`);
  const A = play({ o: ON, go: i => ({ crouch: i < 20, jumpPressed: i === 30 }), steps: 100 });
  check('up from a crouch, and in a jump, it is 32 again', A.log[10].h === 20 && A.log[25].h === 32 && A.log.slice(31, 70).every(l => l.h === 32 && (l.g || l.z > 0)));
  const B = play({ o: ON, go: () => ({ crouch: true }), steps: 60, each: (i, h) => { if (i === 30) h.clearance = false; } });
  check('switched off, it is as tall as it was made again, whatever it does', B.log[20].h === 20 && B.log.slice(30).every(l => l.h === 32 && l.crouch));
}

console.log('\n3. a duck');
{
  const A = play({ o: ON, beams: [[200, 26]] }), u = under(A, 200);
  check('under a beam lower than it stands it passes, at the pace it had', fine(A) && A.end.x > 280 && A.log.slice(30).every(l => near(l.sp, 85, 1)) && !A.inside, why(A) || A.inside || `it came to x ${f1(A.end.x)}`);
  check('pressed down as far as the beam is low: 26 tall under a beam at 26, ducking a half, and the figure is told duck', u.length > 10 && u.every(l => l.h === 26 && near(l.duck, .5) && near(l.rs.duck, .5) && !l.crouch), `${u.length} steps under it`);
  const first = A.log.find(l => l.duck > 0), last = [...A.log].reverse().find(l => l.duck > 0);
  check('it ducks a little before the beam and is up a little after it', first.x < 187 && first.x > 170 && last.x > 213 && last.x < 232 && A.end.h === 32 && A.end.duck === 0 && A.end.rs.duck === undefined, `from x ${f1(first.x)} to x ${f1(last.x)}; the beam is from 192 to 208`);
  const d = z => { const R = play({ o: ON, beams: [[200, z]] }), q = under(R, 200); return q.length ? q[0].duck : -1; };
  check('the lower the beam the further: at 30 a sixth, at 26 a half, at 20 all the way to its crouch', near(d(30), 1 / 6, 1e-9) && near(d(26), .5) && near(d(20), 1) && d(32) === 0 && d(40) === 0, `${f2(d(30))}, ${f2(d(26))}, ${f2(d(20))}; at 32 and over ${d(32)}`);
  const S = play({ o: ON, beams: [[260, 26]], go: () => ({ move: [1, 0], sprint: true }) }), us = under(S, 260);
  check('at a sprint the same', S.end.x > 360 && us.length > 5 && us.every(l => l.h === 26 && l.sp > 120) && !S.inside, S.inside);
  const G = play({ o: Object.assign({ analog: true }, ON), beams: [[200, 26]] });
  check('an analog body the same', G.end.x > 260 && under(G, 200).every(l => l.h === 26) && !G.inside, G.inside || `to x ${f1(G.end.x)}`);
}

console.log('\n4. a crawl');
{
  const A = play({ o: ON, beams: [[200, 16]] });
  check('a beam lower than its crouch is a wall to a body with no crawl, as it was', near(A.end.x, 187, .6) && A.log.every(l => l.h === 32 && !l.crouch));
  const B = play({ o: Object.assign({ crawl: true }, ON), beams: [[200, 16]], steps: 900 }), u = under(B, 200, 8);
  check('a body with crawl goes down on hands and knees and passes under it', fine(B) && B.end.x > 240 && u.length > 20 && u.every(l => l.h === 12 && l.crouch && l.crawl && l.duck === 0) && !B.inside, why(B) || B.inside || `to x ${f1(B.end.x)}, ${u.length} steps under it at ${f1(u[5].sp)} a second`);
  check('and is up again when it is out: no crouch left on it, 32 tall, running', !B.end.crouch && !B.end.crawl && B.end.h === 32 && near(B.end.sp, 85, 1));
  const C = play({ o: Object.assign({ crawl: true }, ON), beams: [[200, 16]], go: () => ({ move: [1, 0], crouch: true }), steps: 1200 });
  check('one that crawled in by choice stays down when it is out', C.end.x > 230 && C.end.crouch && C.end.h === 12 && !C.inside, C.inside || `at x ${f1(C.end.x)}`);
  const D = play({ o: ON, beams: [[200, 8]] }), F = play({ o: Object.assign({ crawl: true }, ON), beams: [[200, 8]], steps: 600 });
  check('lower than its lowest stance a beam is a wall to either', near(D.end.x, 187, .6) && near(F.end.x, 187, .6) && F.end.h === 32 && !F.end.crouch, `${f1(D.end.x)}, ${f1(F.end.x)}`);
  const G = play({ o: Object.assign({ crawl: true }, ON), beams: [[200, 26], [260, 16], [320, 26]], steps: 1100 }), hs = [under(G, 200), under(G, 260, 8), under(G, 320)].map(q => q.length ? q[Math.floor(q.length / 2)].h : 0);
  check('three beams in a row, a duck, a crawl, a duck: each in its turn', G.end.x > 350 && hs.join() === '26,12,26' && G.end.h === 32 && !G.end.crouch && !G.inside, G.inside || hs.join(', '));
}

console.log('\n5. standing up takes room');
{
  // crouched by choice (the game sets hero.crouch, as a toggle does), it walks under the beam at 26 and stops there
  const A = play({ o: ON, beams: [[200, 26]], go: (i, h) => ({ move: Math.abs(h.x - 200) < 2 || i > 400 ? [0, 0] : [1, 0] }), each: (i, h) => { if (i === 0) h.crouch = true; if (i === 400) h.crouch = false; }, steps: 520 });
  const b = A.log[399], a = A.log[400];
  check('a crouch let go under a beam stays as low as the beam makes it: 26, not 32', fine(A) && near(b.x, 200, 3) && b.h === 20 && b.crouch && a.h === 26 && !a.crouch && near(a.duck, .5) && A.end.h === 26 && !A.inside, why(A) || A.inside || `under it at x ${f1(b.x)}: ${b.h} tall crouched, ${a.h} once let go`);
  check('and its head meets it: headHit is 1 on that step and gone a fifth of a second on', b.hh === 0 && a.hh === 1 && a.rs.headHit === 1 && A.log[412].hh > .4 && A.log[412].hh < .6 && A.log[425].hh === 0 && A.log[425].rs.headHit === undefined, `${f2(a.hh)}, ${f2(A.log[412].hh)} a tenth of a second on, ${A.log[425].hh} after a fifth`);
  const B = play({ o: ON, beams: [[200, 26]], go: (i, h) => ({ move: i < 400 && Math.abs(h.x - 200) < 2 ? [0, 0] : [1, 0] }), each: (i, h) => { if (i === 0) h.crouch = true; if (i === 400) h.crouch = false; }, steps: 560 });
  check('walked out from under it, it stands', B.end.x > 240 && B.end.h === 32 && B.end.duck === 0);
  const C = play({ o: Object.assign({ crawl: true }, ON), beams: [[200, 16]], go: (i, h) => ({ move: Math.abs(h.x - 200) < 2 && i < 700 ? [0, 0] : [1, 0] }), each: (i, h) => { if (i === 0) h.crouch = true; if (i === 600) h.crouch = false; }, steps: 1100 });
  check('on hands and knees under a lower one, let go: it stays down, its head meets the beam, and it is up when it is out', near(C.log[599].x, 200, 3) && C.log[600].crouch && C.log[600].h === 12 && C.log[600].hh === 1 && C.end.x > 230 && !C.end.crouch && C.end.h === 32 && !C.inside, C.inside || `at x ${f1(C.log[599].x)}; out at ${f1(C.end.x)}`);
  const D = play({ o: ON, go: () => ({}), each: (i, h) => { if (i === 0) h.crouch = true; if (i === 40) h.crouch = false; }, steps: 80 });
  check('in the open a crouch let go is no bump', D.log[39].h === 20 && D.log[40].h === 32 && D.log.every(l => l.hh === 0));
}

console.log('\n6. a head bump');
{
  const A = play({ o: ON, beams: [[200, 40]], at: 200, go: i => ({ jumpPressed: i === 5 }), steps: 120 }), top = Math.max(...A.log.map(l => l.z)), k = A.log.findIndex(l => l.hh === 1);
  check('a jump under a beam stops with its head at it and the fall begins: no higher, and not pushed aside', fine(A) && near(top, 8, .01) && near(A.end.x, 200, .01) && A.end.g && !A.inside, why(A) || A.inside || `its feet rose to ${f2(top)} under a beam at 40`);
  check('headHit is 1 on that step, the rise is stopped, and it is gone a fifth of a second on', k > 5 && A.log[k].vz <= 0 && A.log[k - 1].vz > 100 && A.log[k].rs.headHit === 1 && A.log[k + 12].hh > .4 && A.log[k + 12].hh < .6 && A.log[k + 25].hh === 0, `met at step ${k}, rising at ${f1(A.log[k - 1].vz)}`);
  const O = play({ o: ON, beams: [[200, 80]], at: 200, go: i => ({ jumpPressed: i === 5 }), steps: 120 }), P = play({ beams: [], at: 200, go: i => ({ jumpPressed: i === 5 }), steps: 120 });
  check('a beam the jump does not reach, and the open sky: no bump, the same jump', O.log.every(l => l.hh === 0) && sig(O) === sig(P) && Math.max(...O.log.map(l => l.z)) > 30);
  const D = play({ o: ON, beams: [[200, 26]], at: 200, go: i => ({ jumpPressed: i === 30 }), steps: 100 }), kd = D.log.findIndex(l => l.hh === 1);
  check('ducked under a beam, a jump meets it at once', D.log[29].h === 26 && kd >= 30 && kd <= 32 && Math.max(...D.log.map(l => l.z)) < 1 && !D.inside, D.inside || `at step ${kd}, its feet never over ${f2(Math.max(...D.log.map(l => l.z)))}`);
  let jf = -1;
  const F = play({ o: ON, beams: [[230, 40]], at: 150, go: (i, h) => ({ move: [1, 0], jumpPressed: jf < 0 && h.x > 221 && (jf = i) >= 0 }), steps: 200 }), kf = F.log.findIndex(l => l.hh === 1);
  check('a running jump that comes up under one: stopped there, and on it goes along the ground', jf > 0 && kf > jf && kf < jf + 12 && F.end.x > 280 && F.end.g && !F.inside && F.log.every(l => l.z + l.h <= 40.02 || Math.abs(l.x - 230) > 13), F.inside || (kf < 0 ? 'no bump' : `jumped at step ${jf} at x ${f1(F.log[jf].x)}, met at step ${kf} at x ${f1(F.log[kf].x)}`));
  const S = play({ o: ON, beams: [[230, 40]], at: 150, go: i => ({ move: [1, 0], jumpPressed: i === 50 }), steps: 200 });
  check('a jump that comes at a beam\'s side from the open is no head bump: the beam is a wall to it, as it was', S.log.every(l => l.hh === 0) && !S.inside, S.inside);
}

console.log('\n7. while something else has the body');
{
  // ducked under the beam at 26, standing still, it is thrown down on the spot (no shove, no hop)
  const A = play({ o: ON, beams: [[200, 26]], at: 200, go: () => ({}), each: (i, h, R) => { if (i === 30) R.hit = h.knock(0, { down: true, speed: 0, up: 0 }); }, steps: 330 });
  const dn = A.log.filter(l => l.down), up = A.log.findIndex(l => l.i > 30 && !l.down && !l.act);
  check('knocked down under a beam it is not pushed out from under it: it lies there, gets up there, and is ducked again', fine(A) && A.hit === true && dn.length > 100 && A.log.every(l => near(l.x, 200, .01) && near(l.y, Y, .01) && l.h === 26) && up > 100 && near(A.end.duck, .5) && !A.inside, why(A) || A.inside || `down ${dn.length} steps, up at step ${up}, never moved`);
  const B = play({ o: ON, beams: [[260, 26]], at: 150, go: () => ({}), each: (i, h, R) => { if (i === 10) R.act = h.dodge(0, 34); }, steps: 120 });
  check('a roll in the open is 32 tall, as it was', !!B.act && B.log.slice(11, 60).every(l => l.act === 'roll' && l.h === 32));
}

console.log('\n8. with every option on, random play among beams of every height');
{
  const BEAMS = [[150, 26], [210, 16], [270, 8], [330, 40], [390, 30], [450, 20], [510, 12], [570, 34], [630, 23]];
  const run = seed => {
    const rnd = rng(seed); let c = {}, bad = '', n = [0, 0, 0];
    const R = play({ beams: BEAMS, at: 100 + rnd() * 500, steps: 9000, o: { clearance: true, crawl: seed % 2 === 0, climbAny: seed % 4 === 1, glide: true, acrobatics: true, grab: true, lively: true, ledge: true, analog: seed % 3 === 0, bonk: true, airSteer: true, landBySpeed: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, stumble: true, hotGround: true, breakfall: true, hitSides: true, cut: .45 },
      go: (i, h) => { if (i % 25 === 0) { const a = rnd() < .7 ? (rnd() < .5 ? 0 : Math.PI) + (rnd() - .5) * .6 : rnd() * 6.283, m = rnd() < .15 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m * .4], sprint: rnd() < .4, crouch: rnd() < .25, jump: rnd() < .5, jumpPressed: rnd() < .35 }; } else c = Object.assign({}, c, { jumpPressed: rnd() < .03 }); if (Math.abs(h.y - Y) > 40) c.move = [c.move[0], Math.sign(Y - h.y)]; return c; },
      each: (i, h) => { const r = rnd(); if (r < .004) h.knock(rnd() * 6.283, { weight: rnd(), force: rnd() < .2 }); else if (r < .008) h.dodge(rnd() < .5 ? undefined : rnd() * 6.283); if (h.x < 60 || h.x > 660) { h.x = 100 + rnd() * 500; h.y = Y; h.vx = h.vy = 0; } } });
    R.log.forEach(l => { if (l.duck > 0) n[0]++; if (l.crawl && l.h < 20) n[1]++; if (l.hh === 1) n[2]++; if (!bad && !(l.h >= 11.99 && l.h <= 32 && l.duck >= 0 && l.duck <= 1 && l.hh >= 0 && l.hh <= 1 && (l.rs.duck === undefined || l.rs.duck === l.duck) && (l.rs.headHit === undefined || l.rs.headHit === l.hh))) bad = `step ${l.i}: ${l.h} tall, ducking ${l.duck}, headHit ${l.hh}, told ${l.rs.duck}, ${l.rs.headHit}`; });
    return { R, bad, n, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.h, l.crouch, l.act].join()).join('|') };
  };
  let ok = true, detail = '', tot = [0, 0, 0];
  for (const seed of [2, 3, 4, 5, 6, 9, 12, 13]) { const A = run(seed); A.n.forEach((v, k) => { tot[k] += v; }); if (!fine(A.R) || A.bad || A.R.inside) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad || A.R.inside}`; } }
  check('eight runs of 9000 steps: no error, no number that is none, never inside a solid, its height and its words in bounds', ok && tot.every(v => v > 20), detail || `${tot[0]} steps ducked, ${tot[1]} on hands and knees under a beam, ${tot[2]} head bumps`);
  check('the same seed gives the same run', run(7).sig === run(7).sig);
}

console.log('\n9. it minds the way it goes, not all round');
{
  const CRAWL = { clearance: true, crawl: true }, turns = R => R.log.filter((l, i) => i > 0 && l.crouch !== R.log[i - 1].crouch).map(l => `${l.crouch ? 'down' : 'up'} at ${f1(l.x - 200)}`);
  for (const [name, sprint] of [['at a run', false], ['at a sprint', true]]) {
    const R = play({ beams: [[200, 14]], o: CRAWL, go: () => ({ move: [1, 0], sprint }), steps: 600 }), T = turns(R), dn = R.log.find(l => l.crouch), up = R.log.find(l => l.i > dn.i && !l.crouch);
    check(`${name} under a beam too low to duck under it goes down once, before it is under, and is up once, when its body is out`, fine(R) && !R.inside && T.length === 2 && dn.x < 200 - 8 - 5 && up && up.x > 200 + 8 + 5 - .5 && up.x < 200 + 8 + 5 + 2 && R.end.x > 260, why(R) || R.inside || T.join(', '));
  }
  // a lift: 32 square, 4 thick, that comes down to the ground and goes up again, twice
  E.SHAPES.clLift = { parts: [['box', 'oak', [0, 0, 0], [32, 32, 4]]] };
  const lift = gap => { const map = yard([]), s = map.solid('clLift', 200, Y, 60); return play({ map, o: CRAWL, at: 200 - 16 - 5 - gap, go: () => ({}), steps: 960, each: i => map.moveSolid(s, 200, Y, 60 - 60 * Math.abs(Math.sin(i / 960 * Math.PI * 2))) }); };
  const beside = lift(1), partly = lift(-3);
  check('a lift that passes its head beside it, a step clear of its edge, is not over it: it stands as it stood', fine(beside) && beside.log.every(l => !l.crouch && l.duck === 0 && l.h === 32 && !l.rs.duck) && near(beside.end.x, beside.log[0].x, 1e-9), why(beside) || `${beside.log.filter(l => l.crouch || l.duck > 0).length} steps down`);
  check('one that comes down over a part of it presses it down', fine(partly) && partly.log.some(l => l.duck > 0) && partly.log.some(l => l.crouch), `${partly.log.filter(l => l.duck > 0).length} steps ducked, ${partly.log.filter(l => l.crouch).length} on hands and knees`);
  // along a shelf: the beam runs y 56 to 152, and it walks east a step clear of its south side
  const along = play({ beams: [[200, 20]], o: CRAWL, at: 150, steps: 200, each: (i, h) => { if (i === 0) h.y = 152 + 5 + 1; } });
  check('walking along a low shelf, a step clear of it, it does not duck', fine(along) && along.end.x > 250 && along.log.every(l => !l.crouch && l.duck === 0 && l.h === 32), why(along));
  // from a stand, right against a beam's edge: it has no speed to look along, and to a body that tall the beam is a wall
  const nudge = play({ beams: [[200, 14]], o: CRAWL, at: 200 - 8 - 5, go: i => (i < 30 ? {} : { move: [1, 0] }), steps: 700 }), T = turns(nudge);
  check('from a stand right against a beam, a push of the stick takes it under: it is down on that step', fine(nudge) && !nudge.inside && nudge.log.slice(0, 30).every(l => !l.crouch) && nudge.log[30].crouch && T.length === 2 && nudge.end.x > 230, why(nudge) || nudge.inside || T.join(', '));
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nmover-clearance: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-clearance: all passed');
process.exit(problems.length ? 1 : 0);
