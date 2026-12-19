// The twirl suite (engine/my-3d2dge.js, sections 16f and 17l: twirl, twirlHit and twirling on E.Platformer and on
// E.Mover): a body that whirls round with its arms flung out, each case scripted with no browser, at the engine's own
// 120 steps a second.
//   The side views' body (E.Platformer):
//   1. the twirl: asked for by the method, an intent or an input action: twirled on one step, twirling for twirlTime,
//      another a fifth of a second after it ends, and a press a moment early is kept
//   2. it moves as ever: a run and a jump with twirls round them go step for step as without, and with a twirl in the
//      jump too when twirlJump is 0
//   3. the lift: falling, a twirl throws it up at half its jump speed, once until it stands again; rising faster it
//      gets none (and keeps it for later); a stomp and a ladder give it back; the jump button let go takes nothing off
//      it; twirlLift
//   4. the spin jump: a jump made while it twirls leaves 1.14 times as fast and goes a third higher; twirled is 'jump'
//      and twirling 'jump' until it lands; it comes down at half its jump speed at most, whirling at a steady pace,
//      and landed the figure finishes its turn; the order of the two presses; the button let go; twirlJump and
//      twirlFall; a jump in the air, a spring, a chain's jump; its hits; what ends it and when the next may start; a
//      stomp in it; turned round in it
//   5. what stops it: knocked, thrown down, a ladder, a ledge, water, ducked, rolling, dashing, carried, its hands
//      full, a dive, a slam, a long jump, a flip; one of these beginning ends it at once; a chain's second jump does not
//   6. twirlHit: once a twirl for each thing in reach, on both sides, level with it; again on the next twirl; a thing
//      that comes into reach; the reach; nothing is touched
//   7. the figure: the held pose 'twirl' and a turn that runs out at whole turns, every joint a number, the arms out
//      level, a foot drawn up on the ground and the legs together in the air; any rig may be asked for the pose; a
//      lively body does not fidget through it
//   The ground views' body (E.Mover):
//   8. the twirl: the method, an intent, an input action; its times
//   9. it moves as ever
//  10. the lift: once in the air, given back on the ground and by a stomp; a long fall still hurts; twirlLift
//  11. the spin jump: as the side views', and it lands softly (no roll, no hurt from a height); a leap aimed over a
//      gap is not one; the glider ends it
//  12. what stops it: crouched, in an action, on a wall, a ledge, the water, gliding, knocked, thrown down, carried,
//      its hands full (the wait for the next still runs at the clock's pace), a dive, a slam, a long jump, a flip; one
//      of these beginning ends it
//  13. twirlHit: discs in reach all round it, level with it, once a twirl
//  14. the figure: the pose and the turn, every joint a number, drawn in every view
//   Both:
//  15. a body that never twirls goes as it did: the same run with and without the calls
//  16. random input with every option on: no error, no number that isn't one, the rules kept; the same seed gives the
//      same run
//  17. the stick's turn (twirlSpin): a quick full turn asks for a twirl, either way round; a slow one, one near the
//      middle, one that turns back or passes the middle does not; the keys' eight ways; twirlSpinTime and twirlSpinRim;
//      from an input's move() and from intents; the side views' body too
// Usage: node tools/moves/twirl.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, TAU = Math.PI * 2, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const first = (R, f) => R.log.find(f), span = (R, f) => R.log.filter(f), last = R => R.log[R.log.length - 1];
const starts = R => span(R, l => l.tw), on = R => span(R, l => l.on);
/** a drawing surface that keeps each rectangle it is given */
const pen = (extra = {}) => { const calls = []; return new Proxy(Object.assign({ globalAlpha: 1, fillStyle: '', _info: false, _cover: false, _c: null, fillRect(x, y, w, h) { calls.push({ x, y, w, h, c: this.fillStyle, a: this.globalAlpha }); } }, extra), { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : () => {}, set: (t, k, v) => { t[k] = v; return true; } }); };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const STEPS = Math.round(.45 / DT), GAP = Math.round(.65 / DT);   // a twirl's steps (54), and from one's start to the next's (78)

// ---------------------------------------------------------------------------------------------------------------
// the side views' body
// ---------------------------------------------------------------------------------------------------------------
const PT = { 1: { style: 'stone' }, 2: { kind: 'water' }, 7: { bounce: 470 }, 11: { kind: 'ladder' } }, PL = { '#': 1, w: 2, B: 7, H: 11, '@': 'hero' };
const W = 40, G = 16, HERO = { w: 9, h: 28, run: 95, jump: 300 };   // G: the floor's top
const prow = f => { const a = Array(W).fill(' '); f(a); return a.join(''); }, air = n => Array(n).fill(' '.repeat(W)), ground = '#'.repeat(W), fill = (a, from, to, ch) => { for (let i = from; i <= to; i++) a[i] = ch; };
const FLAT = [...air(30), prow(a => { a[20] = '@'; }), ground];   // the hero's place: x 328
const PSPRING = [...air(30), prow(a => { a[20] = '@'; }), prow(a => { fill(a, 0, W - 1, '#'); a[24] = 'B'; })];   // a spring in the floor, three tiles to its right
const PBLOCK = [...air(25), prow(a => { a[6] = '@'; }), ...Array(5).fill(prow(a => fill(a, 10, 15, '#'))), ground];   // a block 5 tall at columns 10 to 15
const PLADDER = [...air(22), ...Array(8).fill(prow(a => { a[6] = 'H'; })), prow(a => { a[6] = 'H'; a[5] = '@'; }), ground];
const PPOOL = [...air(26), prow(a => { a[18] = '@'; }), '#'.repeat(5) + ' '.repeat(10) + '#'.repeat(W - 15), ...Array(3).fill('#'.repeat(5) + 'w'.repeat(10) + '#'.repeat(W - 15)), ground];   // a pool from x 80 to 240
const X0 = 328, box = (o = {}) => Object.assign({ x: X0, z: G, w: 12, h: 12 }, o), LIFT = 150;   // (LIFT: half a jump's speed)

/** run a script on the side views' body. at: [x, z] where it starts (in the air unless z is the floor's); go(i, hero,
 *  R) gives step i's intent (and may call hero.twirl()); input: an E.Input's stand-in in the intent's place; things:
 *  each is offered to twirlHit every step (hitOpt: its reach). R.log has every step: tw (twirled), on (twirling), res
 *  (twirlHit's answers), and the rig's pose and spin */
function pf({ rows = FLAT, o = {}, at, go, input, things = [], steps, each, dt = DT, rigged = true, hitOpt, stomp }) {
  const map = new E.PlatformMap({ rows, legend: PL, types: PT }), sp = map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at ? at[0] : sp.x, z: at ? at[1] : sp.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const R = { hero, rig, map, things, log: [], nan: 0, err: null };
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    if (input) input.st.i = i;
    hero.update(dt, map, input || c);
    const st = stomp ? stomp.map(t => hero.stomp(t)) : null, res = things.map(t => hero.twirlHit(t, hitOpt));
    const rs = hero.rigState(); if (rigged) { rig.update(dt, rs); for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++; }
    if (![hero.x, hero.z, hero.vx, hero.vz, hero.stun].every(Number.isFinite)) R.nan++;
    R.log.push({ i, x: hero.x, z: hero.z, vx: hero.vx, vz: hero.vz, g: hero.onGround, tw: hero.twirled, on: hero.twirling, res, st, pose: rs.pose, spin: rs.spin, reach: rs.reach, trick: hero.trick || null, stun: hero.stun, facing: hero.facing, rsFacing: rs.facing, jumped: hero.jumped, sprung: !!hero.sprung });
    if (each) each(i, hero, R, rs);
  }
  return R;
}
/** an E.Input's stand-in for the Platformer: f(i) gives the buttons held on step i */
const pInput = (f, map = { jump: 1, dash: 0, twirl: 1 }) => { const st = { i: 0, used: -99 }; return { st, map, move: () => [f(st.i).x || 0, 0], down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a], buffered: (a, t) => { for (let k = st.i; k > st.used && k >= 0 && (st.i - k) * DT <= t; k--) if (f(k)[a] && !f(k - 1)[a]) return true; return false; }, consume: () => { st.used = st.i; } }; };
const same = (A, B, keys) => A.log.length === B.log.length && A.log.every((l, i) => keys.every(k => l[k] === B.log[i][k]));

console.log('\nTwirls (engine/my-3d2dge.js, sections 16f and 17l)\n\nThe side views\' body\n');

// --- 1. the twirl ---
{
  const ret = {}, R = pf({ steps: 300, go: (i, h) => { if (i === 20) ret.a = h.twirl(); if (i === 21) ret.b = h.twirl(); if (i === 20 + STEPS + 5) ret.c = h.twirl(); if (i === 20 + GAP + 12) ret.d = h.twirl(); } }), s = starts(R), o = on(R);
  check('twirl() starts one: twirled is \'twirl\' on the step it is asked for, and on that step only', s.length === 2 && s[0].i === 20 && s[0].tw === 'twirl' && R.log[19].tw === false && R.log[21].tw === false, s.map(l => l.i).join(', '));
  const o1 = o.filter(l => l.i < 100);
  check('twirling is true for twirlTime (.45 seconds), and not before or after', o1.length === STEPS && o1[0].i === 20 && o1[o1.length - 1].i === 20 + STEPS - 1 && !R.log[19].on && !R.log[20 + STEPS].on, `${o1.length} steps, ${o1[0].i} to ${o1[o1.length - 1].i}`);
  check('twirl() answers true when one can start, false with one on or just over', ret.a === true && ret.b === false && ret.c === false && ret.d === true);
  check('asked for with one on or just over, none starts: the next is the one asked for after', s[1].i === 20 + GAP + 12);
  check('a body that is never asked twirls never: false, false', (() => { const N = pf({ steps: 120, go: i => ({ x: 1, jump: i > 30, jumpPressed: i === 31 }) }); return N.hero.twirled === false && N.hero.twirling === false && N.log.every(l => !l.tw && !l.on && l.pose === undefined && l.spin === undefined); })());
  const I = pf({ steps: 300, go: i => ({ twirlPressed: i === 20 }) }), si = starts(I);
  check('an intent\'s twirlPressed starts one the same way', si.length === 1 && si[0].i === 20 && on(I).length === STEPS && same(I, pf({ steps: 300, go: (i, h) => { if (i === 20) h.twirl(); } }), ['x', 'z', 'tw', 'on', 'spin']));
  const K = pf({ steps: 300, input: pInput(i => ({ twirl: i >= 20 && i < 26 })) }), sk = starts(K);
  check('an input action named twirl starts one on its press, once however long it is held', sk.length === 1 && sk[0].i === 20 && on(K).length === STEPS);
  const M = pf({ steps: 300, input: pInput(i => ({ twirl: i >= 20 && i < 26 }), { jump: 1, dash: 0 }) });
  check('an Input with no such action starts none', starts(M).length === 0);
  const H = pf({ steps: 400, go: () => ({ twirlPressed: true }) }), sh = starts(H).map(l => l.i);
  check('asked for on every step, it twirls again a fifth of a second after each ends', sh.length >= 4 && sh[0] === 0 && sh.every((v, j) => j === 0 || v - sh[j - 1] === GAP), sh.join(', '));
  const early = k => starts(pf({ steps: 300, go: i => ({ twirlPressed: i === 20 || i === 20 + GAP - k }) })).map(l => l.i);
  const e10 = early(10), e20 = early(20);
  check('a press a moment before one may start is kept for it; one long before is not', e10.length === 2 && e10[1] === 20 + GAP && e20.length === 1, `10 steps early: ${e10.join(', ')}; 20 early: ${e20.join(', ')}`);
  const T9 = pf({ steps: 300, o: { twirlTime: .9 }, go: i => ({ twirlPressed: i === 20 || i === 150 }) }), N9 = Math.round(.9 / DT);
  check('twirlTime sets how long (and the next waits a fifth of a second past it)', on(T9).filter(l => l.i < 150).length === N9 && starts(T9).length === 2 && starts(T9)[1].i === 20 + N9 + 24, `${on(T9).filter(l => l.i < 150).length} steps, the next at ${starts(T9)[1] && starts(T9)[1].i}`);
}

// --- 2. it moves as ever ---
{
  const script = (tw, j = 40, t2 = 120) => i => ({ x: i < 150 ? 1 : -1, jump: i >= j && i < j + 30, jumpPressed: i === j, twirlPressed: tw && (i === 20 || i === t2) });
  const A = pf({ steps: 260, o: { twirlJump: 0 }, go: script(true) }), B = pf({ steps: 260, go: script(false) }), keys = ['x', 'z', 'vx', 'vz', 'g', 'facing', 'jumped'];
  check('with twirlJump 0, a run, a jump and a turn with twirls in them go step for step as without (a twirl begun on the ground lifts nothing)', starts(A).length === 2 && starts(A).every(l => l.tw === 'twirl') && same(A, B, keys) && A.log.some(l => l.on && !l.g) && A.log.some(l => l.on && l.vx > 90));
  const A2 = pf({ steps: 260, go: script(true, 84, 190) }), B2 = pf({ steps: 260, go: script(false, 84, 190) });
  check('as it comes, twirls with no jump made in them change nothing of a run, a jump between them and a turn', starts(A2).length === 2 && starts(A2).every(l => l.tw === 'twirl') && same(A2, B2, keys) && B2.log.some(l => !l.g) && A2.log[84].jumped && !A2.log[84].on);
  check('it faces the way it did all through (the turn is the figure\'s)', A.log.every((l, i) => l.facing === B.log[i].facing));
}

// --- 3. the lift ---
{
  const F = pf({ at: [X0, G + 300], steps: 200, go: i => ({ twirlPressed: i === 30 }) }), s = F.log[30], before = F.log[29];
  const pk = Math.max(...F.log.slice(30, 120).map(l => l.z)) - s.z;
  check('falling, a twirl throws it up at half its jump speed: twirled is \'lift\'', s.tw === 'lift' && before.vz < -200 && s.vz === LIFT, `${f1(before.vz)} to ${f1(s.vz)}`);
  check('and it rises as that speed takes it', near(pk, LIFT * LIFT / 1600, .7), `${f1(pk)} (${f1(LIFT * LIFT / 1600)})`);
  const T = pf({ at: [X0, G + 460], steps: 400, go: (i, h, R) => { if (h.onGround && R.landAt === undefined) R.landAt = i; const L = R.landAt; return { twirlPressed: i === 10 || i === 10 + GAP || (L !== undefined && i === L + 50), jump: L !== undefined && i >= L + 20, jumpPressed: L !== undefined && i === L + 20 }; } }), st = starts(T);
  check('once: the next twirl in the same fall lifts nothing', st.length === 3 && st[0].tw === 'lift' && st[1].tw === 'twirl' && !st[1].g && st[1].vz < 0, st.map(l => `${l.i}: ${l.tw}`).join(', '));
  check('having stood, a twirl in the air lifts it again', st.length === 3 && T.landAt > st[1].i && st[2].tw === 'lift' && st[2].vz === LIFT);
  const fast = pf({ at: [X0, G + 300], steps: 200, go: (i, h) => { if (i === 10) h.vz = 200; return { twirlPressed: i === 11 || i === 11 + GAP }; } }), plain = pf({ at: [X0, G + 300], steps: 200, go: (i, h) => { if (i === 10) h.vz = 200; } }), sf = starts(fast);
  check('rising faster than the lift it gets none, and flies on as it was', sf[0].tw === 'twirl' && sf[0].vz > LIFT && same({ log: fast.log.slice(0, 11 + GAP) }, { log: plain.log.slice(0, 11 + GAP) }, ['x', 'z', 'vz']));
  check('and the lift is still its own for a later twirl in that flight', sf.length === 2 && sf[1].tw === 'lift' && !sf[1].g);
  const cutR = pf({ steps: 200, go: i => ({ jump: i >= 5 && i <= 30, jumpPressed: i === 5, twirlPressed: i === 30 }) }), c = cutR.log[30], cpk = Math.max(...cutR.log.map(l => l.z)) - c.z;
  check('the jump button let go takes nothing off the lift', c.tw === 'lift' && cutR.log[29].vz > 0 && cutR.log[29].vz < LIFT && near(cpk, LIFT * LIFT / 1600, .7), `${f1(cpk)} over where it twirled`);
  const S = pf({ at: [X0, G + 200], steps: 260, stomp: [box()], go: (i, h, R) => { const s0 = R.log.find(l => l.st && l.st[0]); return { twirlPressed: i === 10 || (!!s0 && i === Math.max(s0.i + 5, 10 + GAP)) }; } }), ss = starts(S), sAt = first(S, l => l.st && l.st[0]);
  check('a stomp gives the lift back', !!sAt && ss.length === 2 && ss[0].tw === 'lift' && ss[1].i > sAt.i && !ss[1].g && ss[1].tw === 'lift', sAt && `stomped at ${sAt.i}; ${ss.map(l => `${l.i}: ${l.tw}`).join(', ')}`);
  const Ld = pf({ rows: PLADDER, steps: 420, go: (i, h, R) => {
    const l = R.log[i - 1] || {}, c = { x: i < 30 ? 1 : 0 };
    if (R.ph === undefined) { c.up = i >= 30; if (i === 150) { R.ph = 1; R.t0 = i; c.up = false; c.jump = c.jumpPressed = true; } }
    else if (R.ph === 1) { c.jump = true; if (i === R.t0 + 25) c.twirlPressed = true; if (i > R.t0 + 30 && l.vz < 0) { R.ph = 2; } }
    else if (R.ph === 2) { c.up = true; if (h.climbing) { R.ph = 3; R.t1 = i; } }
    else if (R.ph === 3) { c.up = i < R.t1 + 20; if (i === R.t1 + 20) { R.ph = 4; R.t2 = i; c.jump = c.jumpPressed = true; } }
    else if (R.ph === 4) { c.jump = true; if (i === Math.max(R.t2 + 25, R.t0 + 25 + GAP)) c.twirlPressed = true; }
    return c;
  } }), sl = starts(Ld);
  check('taking hold of a ladder gives the lift back', Ld.ph === 4 && sl.length === 2 && sl[0].tw === 'lift' && sl[1].tw === 'lift' && !sl[1].g, `${sl.map(l => `${l.i}: ${l.tw}`).join(', ')}`);
  const L0 = pf({ at: [X0, G + 300], o: { twirlLift: 0 }, steps: 200, go: i => ({ twirlPressed: i === 30 }) }), L8 = pf({ at: [X0, G + 300], o: { twirlLift: .8 }, steps: 200, go: i => ({ twirlPressed: i === 30 }) });
  check('twirlLift sets it: 0 is none, .8 is four fifths of a jump', L0.log[30].tw === 'twirl' && L0.log[30].vz < 0 && L8.log[30].tw === 'lift' && near(L8.log[30].vz, 240, 1e-9));
}

// --- 4. the spin jump ---
{
  const SJ = 300 * 1.14, CAP = 150, RATE = TAU * 2 / .45 * .7 * DT, FIN = TAU * 5 * DT;   // its speed, the fastest it comes down, and a step's turn in the air and as it finishes
  const jgo = (tw = 30, j = 40, hold = 160) => i => ({ jump: i >= j && i < j + hold, jumpPressed: i === j, twirlPressed: i === tw });
  const landOf = (R, from = 45) => R.log.findIndex((l, i) => i > from && l.g), apex = R => Math.max(...R.log.map(l => l.z)) - G;
  const R = pf({ steps: 300, go: jgo() }), P = pf({ steps: 300, go: jgo(-1) }), j = R.log[40], land = landOf(R), pland = landOf(P), fl = R.log.slice(40, land), ap = apex(R), pap = apex(P);
  check('a jump made while it twirls is a spin jump: twirled is \'jump\' on the step it jumps, and it leaves 1.14 times as fast', R.log[30].tw === 'twirl' && j.tw === 'jump' && j.jumped && starts(R).length === 2 && near(j.vz, P.log[40].vz * 1.14, 1e-9), `${f1(P.log[40].vz)} to ${f1(j.vz)}`);
  check('it goes about a third higher', near(ap, SJ * SJ / 1600, 1.5) && ap > pap * 1.27 && ap < pap * 1.32, `${f1(ap)} against ${f1(pap)}`);
  check('twirling is true before the jump and \'jump\' from it until it lands, long after a twirl would have ended', R.log.slice(30, 40).every(l => l.on === true) && fl.every(l => l.on === 'jump' && l.pose === 'twirl') && fl.length > STEPS * 1.5 && R.log[land].on === false && R.log[land].tw === false, `${fl.length} steps`);
  check('it comes down slowly: no faster than half its jump speed, and a third longer in the air than a plain jump', fl.every(l => l.vz >= -CAP - 1e-9) && fl.some(l => l.vz === -CAP) && Math.min(...P.log.map(l => l.vz)) < -300 && land - 40 > (pland - 40) * 1.3, `${land - 40} steps against ${pland - 40}`);
  check('it whirls on at a steady pace all the way down', fl.slice(1).every((l, k) => near(l.spin - fl[k].spin, RATE, 1e-9)) && R.log.slice(31, 41).every((l, k) => l.spin > R.log[30 + k].spin));
  const fin = R.log.slice(land).filter(l => l.spin !== undefined), endSpin = fin.length ? fin[fin.length - 1].spin : 0, twin = pf({ steps: 300, go: jgo(-1) });
  check('landed, the figure finishes the turn it was in, fast, and is asked for nothing of it after', fin.length > 0 && fin.length <= 24 && fin.every(l => l.pose === undefined && !l.on) && fin[fin.length - 1].i === land + fin.length - 1 && fin.slice(1).every((l, k) => near(l.spin - fin[k].spin, FIN, 1e-9)) && near(fin[0].spin, R.log[land - 1].spin, 1e-9) && TAU - (endSpin % TAU) <= FIN + 1e-9, `${fin.length} steps, to ${f2(endSpin / TAU)} turns`);
  check('and that over, it is posed as a body that never twirled', Object.keys(R.rig.J).every(k => R.rig.J[k].every((v, n) => near(v, twin.rig.J[k][n], 1e-6))) && R.nan === 0);
  const both = pf({ steps: 300, go: jgo(40) }), late8 = pf({ steps: 300, go: jgo(48) }), late11 = pf({ steps: 300, go: jgo(51) }), late12 = pf({ steps: 300, go: jgo(52) }), late15 = pf({ steps: 300, go: jgo(55) });
  check('the two asked for on one step: a spin jump from the first', both.log[40].tw === 'jump' && both.log[40].on === 'jump' && both.log[40].vz === j.vz && starts(both).length === 1 && near(apex(both), ap, 1e-9));
  check('the jump first and the twirl within a tenth of a second: a spin jump still, as high within a few pixels', late8.log[40].tw === false && late8.log[48].tw === 'jump' && late8.log[48].on === 'jump' && near(late8.log[48].vz, P.log[48].vz + P.log[40].vz * .14, 1e-9) && apex(late8) > ap - 4 && apex(late8) <= ap, `${f1(apex(late8))} against ${f1(ap)}`);
  check('the twirl a tenth of a second after the jump, or later, is a twirl in a plain jump', late11.log[51].tw === 'jump' && late12.log[52].tw === 'twirl' && late15.log[55].tw === 'twirl' && late15.log[55].on === true && !late15.log.some(l => l.on === 'jump') && same(late15, P, ['x', 'z', 'vz', 'g']) && same(late12, P, ['x', 'z', 'vz', 'g']));
  const tap = pf({ steps: 300, go: jgo(30, 40, 6) }), tl = landOf(tap);
  check('the jump button let go cuts it short like any jump, and it whirls on to the ground all the same', apex(tap) < ap * .5 && apex(tap) > 4 && tap.log.slice(40, tl).every(l => l.on === 'jump') && !tap.log[tl].on, `${f1(apex(tap))} high`);
  const off = pf({ steps: 300, o: { twirlJump: 0 }, go: jgo() }), one = pf({ steps: 300, o: { twirlJump: 1 }, go: jgo() }), big = pf({ steps: 300, o: { twirlJump: 1.3 }, go: jgo() });
  check('twirlJump sets how fast: 0 is no spin jump at all (the jump is a plain one), 1 a spin jump no higher, 1.3 a higher one', !off.log.some(l => l.tw === 'jump' || l.on === 'jump') && on(off).length === STEPS && same(off, P, ['x', 'z', 'vz', 'g']) && one.log[40].tw === 'jump' && one.log[40].vz === P.log[40].vz && near(apex(one), pap, 1e-9) && landOf(one) > pland + 10 && near(big.log[40].vz, P.log[40].vz * 1.3, 1e-9));
  const f0 = pf({ steps: 300, o: { twirlFall: 0 }, go: jgo() }), f25 = pf({ steps: 300, o: { twirlFall: .25 }, go: jgo() }), minOf = R2 => Math.min(...R2.log.slice(40, landOf(R2)).map(l => l.vz));
  check('twirlFall sets how fast it comes down: 0 is as fast as ever, .25 a quarter of its jump speed', minOf(f0) < -300 && f0.log.slice(40, landOf(f0)).every(l => l.on === 'jump') && near(minOf(f25), -75, 1e-9) && landOf(f25) > land + 30, `${f1(minOf(f0))} and ${f1(minOf(f25))}`);
  const A2 = pf({ steps: 300, o: { airJumps: 1 }, go: i => ({ jump: i >= 40 && i < 60 || i >= 90, jumpPressed: i === 40 || i === 90, twirlPressed: i === 84 }) }), P2 = pf({ steps: 300, o: { airJumps: 1 }, go: i => ({ jump: i >= 40 && i < 60 || i >= 90, jumpPressed: i === 40 || i === 90 }) });
  check('a jump in the air made while it twirls is one too, by the same share', !A2.log[84].g && A2.log[90].tw === 'jump' && A2.log[90].jumped && near(A2.log[90].vz, P2.log[90].vz * 1.14, 1e-9) && A2.log[100].on === 'jump', `${f1(P2.log[90].vz)} to ${f1(A2.log[90].vz)}`);
  const sgo = tw => i => ({ x: 1, twirlPressed: tw && i === 40 }), Sp = pf({ rows: PSPRING, steps: 400, go: sgo(true) }), Sn = pf({ rows: PSPRING, steps: 400, go: sgo(false) }), sAt = Sp.log.findIndex(l => l.sprung), sl = landOf(Sp, sAt + 5);
  check('a spring that throws it while it twirls throws it no higher, and it whirls on from it to the ground', sAt > 40 && Sn.log[sAt].sprung && Sp.log[sAt].tw === 'jump' && Sp.log[sAt].vz === Sn.log[sAt].vz && Sp.log.slice(sAt, sl).every(l => l.on === 'jump') && sl - sAt > STEPS, `thrown at step ${sAt}, down at ${sl}`);
  const tall = box({ x: X0 + 14, h: 120 }), comer = box({ x: X0 + 80, z: G + 30, h: 60 }), H = pf({ steps: 300, things: [tall, comer], go: jgo(), each: i => { if (i === 109) comer.x = X0 + 14; } }), hits = k => span(H, l => l.res[k]).map(l => l.i);
  check('a thing in reach is hit once for the twirl and its spin jump together; one that comes into reach late in it is hit then', hits(0).join() === '30' && hits(1).join() === '110' && H.log[110].on === 'jump', `${hits(0).join()} and ${hits(1).join()}`);
  const all = pf({ steps: 400, go: i => ({ jump: i >= 40 && i < 200, jumpPressed: i === 40, twirlPressed: i === 30 || i > 45 }) }), sa = starts(all), al = landOf(all);
  check('asked for all through one, no twirl starts and nothing lifts it; the next starts a fifth of a second after it lands', sa.length >= 3 && sa[0].tw === 'twirl' && sa[1].tw === 'jump' && sa[2].tw === 'twirl' && sa[2].i === al + 24 && same({ log: all.log.slice(0, al) }, { log: R.log.slice(0, al) }, ['x', 'z', 'vz']), sa.slice(0, 3).map(l => `${l.i}: ${l.tw}`).join(', ') + `; landed at ${al}`);
  const K = pf({ steps: 300, go: (i, h, R2) => { if (i === 80) { R2.was = h.twirling; h.knock({ x: h.x + 10, z: h.z }); R2.now = h.twirling; } return jgo()(i); } });
  check('a hit ends it there and then, with no last turn', K.was === 'jump' && K.now === false && K.log.slice(80).every(l => !l.on && l.pose !== 'twirl' && l.spin === undefined));
  const Sl = pf({ steps: 300, o: { acrobatics: true }, go: i => Object.assign(jgo()(i), { down: i >= 90 }) }), slAt = Sl.log.findIndex(l => l.trick === 'slam');
  check('so does a slam begun in it: the slam is what shows', slAt >= 90 && Sl.log[slAt - 1].on === 'jump' && !Sl.log[slAt].on && Sl.log.slice(slAt).every(l => l.on !== 'jump'));
  const St = pf({ steps: 300, stomp: [box()], go: jgo() }), stAt = St.log.findIndex(l => l.st && l.st[0]);
  check('a stomp in one springs it up, and it whirls on', stAt > 60 && St.log[stAt].st[0] === 'stomp' && St.log[stAt].on === 'jump' && St.log[stAt].vz > 250 && St.log[stAt + 20].on === 'jump' && St.log[stAt].tw === false, `stomped at step ${stAt}`);
  const tot = l => l.rsFacing + l.spin, gap = (a, b) => { const d = ((tot(b) - tot(a)) % TAU + TAU) % TAU; return Math.min(d, TAU - d); };
  const Tn = pf({ steps: 300, go: i => Object.assign(jgo()(i), { x: i < 90 ? 1 : -1 }) }), fAt = Tn.log.findIndex((l, i) => i > 0 && l.facing !== Tn.log[i - 1].facing && i >= 90), tl2 = landOf(Tn), tfin = Tn.log.slice(tl2).filter(l => l.spin !== undefined);
  check('turned round in the air it whirls on from where it was: the figure does not jump round', fAt >= 90 && fAt < tl2 && Tn.log[fAt].on === 'jump' && near(gap(Tn.log[fAt - 1], Tn.log[fAt]), RATE, 1e-9) && Tn.log.slice(41, tl2).every((l, k) => near(gap(Tn.log[40 + k], l), RATE, 1e-9)) && tfin.length <= 24, `it turned at step ${fAt}`);
  const Tg = pf({ steps: 200, go: i => ({ x: i < 50 ? 1 : -1, twirlPressed: i === 30 }) }), gAt = Tg.log.findIndex((l, i) => i >= 50 && l.facing !== Tg.log[i - 1].facing), gfin = Tg.log.slice(30 + STEPS).filter(l => l.spin !== undefined), gs = Tg.log.slice(30, 30 + STEPS + gfin.length);
  check('turned round in a twirl on the ground likewise, and the figure ends it facing the new way: half a turn more, fast', gAt >= 50 && Tg.log[gAt].on === true && gs.slice(1).every((l, k) => gap(gs[k], l) < .6) && gfin.length > 0 && gfin.length <= 13 && gfin.every(l => l.pose === undefined) && Tg.log.slice(30 + STEPS + gfin.length).every(l => l.spin === undefined), `${gfin.length} steps more`);
  const Lv = pf({ o: { lively: true }, steps: 900, go: jgo(400, 410), each: (i, h, R2) => { R2.log[i].idle = h.idle; R2.log[i].fid = h.fidget; } }), ll = landOf(Lv, 420);
  check('a lively body counts no idling through one', Lv.log[399].idle > 3 && Lv.log.slice(400, ll).every(l => l.idle === 0 && !l.fid) && ll > 410 + STEPS);
  const chain = tw => pf({ o: { acrobatics: true }, steps: 400, go: (i, h, R2) => { const l = R2.log[i - 1] || {}; if (l.g && R2.j2 === undefined && i > 40) R2.j2 = i; return { x: 1, jump: (i >= 20 && i < 60) || (R2.j2 !== undefined && i >= R2.j2), jumpPressed: i === 20 || i === R2.j2, twirlPressed: tw && i === R2.j2 }; } }), C1 = chain(true), C0 = chain(false);
  check('a chain\'s second jump made with a twirl is the chain\'s jump, that much faster again', C1.j2 === C0.j2 && C0.log[C0.j2].trick === 'double' && C1.log[C1.j2].trick === 'double' && C1.log[C1.j2].tw === 'jump' && near(C1.log[C1.j2].vz, C0.log[C0.j2].vz * 1.14, 1e-9), `${f1(C0.log[C0.j2].vz)} to ${f1(C1.log[C1.j2].vz)}`);
}

// --- 5. what stops it ---
{
  const ask = () => ({ twirlPressed: true });
  const run = (cfg, f, go = ask) => pf(Object.assign({ steps: 400, rigged: false, go: (i, h, R) => Object.assign({}, go(i, h, R), cfg.c ? cfg.c(i, h, R) : null), each: (i, h, R) => { R.log[i].flag = !!f(h, R.log[i]); } }, cfg));
  const tally = R => { const fl = span(R, l => l.flag); return { n: fl.length, bad: fl.filter(l => l.on || l.tw).length, free: span(R, l => !l.flag && l.on).length }; };
  const freeR = run({ at: [X0, G + 300] }, () => false);
  check('asked on every step of a fall, it twirls (the check the rest go by)', on(freeR).length > 100);
  const crate = { x: X0 + 12, z: G, w: 10, h: 10 };
  const cases = [
    ['flinching from a hit', run({ at: [X0, G + 300], c: (i, h) => { if (i === 40) h.knock({ x: h.x + 10, z: h.z }); } }, h => h.stun > 0)],
    ['thrown down by a hard hit', run({ at: [X0, G + 300], c: (i, h) => { if (i === 40) h.knock({ x: h.x + 10, z: h.z }, { down: true }); } }, h => h.downed)],
    ['on a ladder', run({ rows: PLADDER, c: i => ({ x: i < 30 ? 1 : 0, up: i >= 30 && i < 200 }) }, h => h.climbing)],
    ['hanging from a ledge', run({ rows: PBLOCK, o: { ledge: true }, c: i => ({ x: i > 100 ? 1 : 0, jump: i >= 130 && i < 200, jumpPressed: i === 130 }) }, h => !!h.hanging || !!h.climbUp)],
    ['in the water', run({ rows: PPOOL, c: i => ({ x: i < 150 ? -1 : 0 }) }, h => h.swimming)],
    ['ducked', run({ o: { crouch: true }, c: i => ({ down: i >= 100 && i < 250 }) }, h => h.crouching)],
    ['rolling', run({ o: { momentum: true }, steps: 300, c: i => ({ x: 1, down: i >= 120 && i < 200 }) }, h => h.rolling)],
    ['dashing', run({ o: { dash: 260 }, steps: 300, c: i => ({ x: 1, dash: i === 100 || i === 200 }) }, h => h.dashing > 0)],
    ['its hands full', run({ o: { grab: true }, steps: 300, c: (i, h) => { if (i === 100) h.take(crate); } }, h => !!h.holding || h.lifting)],
    ['in a dive and its slide', run({ o: { acrobatics: true }, steps: 300, c: i => ({ x: 1, dash: i === 100 }) }, h => h.trick === 'dive' || h.trick === 'slide')],
    ['in a slam', run({ at: [X0, G + 300], o: { acrobatics: true }, steps: 300, c: i => ({ down: i >= 100 }) }, h => h.trick === 'slam')],
    ['in a long jump', run({ o: { acrobatics: true }, steps: 300, c: i => ({ x: 1, down: i >= 98 && i < 104, jump: i >= 100 && i < 140, jumpPressed: i === 100 }) }, h => h.trick === 'long')],
    ['in a backflip\'s turn', run({ o: { acrobatics: true }, steps: 300, c: i => ({ down: i >= 95 && i < 104, jump: i >= 100 && i < 140, jumpPressed: i === 100 }) }, h => !!h._acFlip)]
  ];
  for (const [name, R] of cases) { const t = tally(R); check(`${name} it does not twirl`, t.n > 5 && t.bad === 0 && t.free > 20, `${t.n} steps (and ${t.free} steps of twirling otherwise)`); }
  const ends = cases.map(([name, R]) => { const f = R.log.findIndex((l, i) => l.flag && i > 0 && R.log[i - 1].on); return f >= 0 ? name : null; }).filter(Boolean);
  check('one of these beginning ends a twirl that is on', ends.length >= 8, ends.join(', '));
  const K = pf({ steps: 200, go: (i, h, R) => { if (i === 30) { R.was = h.twirling; h.knock({ x: h.x + 10, z: h.z }); R.now = h.twirling; R.pose = h.rigState().pose; R.hit = h.twirlHit(box({ x: X0 + 8 })); } return { twirlPressed: i === 20 }; } });
  check('a hit ends it there and then: twirling, the figure and twirlHit say so before its next step', K.was === true && K.now === false && K.pose === undefined && K.hit === false && !on(K).some(l => l.i >= 30));
  const map = new E.PlatformMap({ rows: FLAT, legend: PL, types: PT }), a = new E.Platformer(Object.assign({ x: X0, z: G }, HERO)); for (let i = 0; i < 5; i++) a.update(DT, map, {});
  const ok = a.twirl(); a.update(DT, map, {}); const was = a.twirling; a.heldBy = {}; const no = a.twirl(), carried = a.twirling; for (let i = 0; i < 100; i++) a.update(DT, map, {}); const ask2 = a.twirl(); for (let i = 0; i < 20; i++) a.update(DT, map, {}); a.heldBy = null; let after = false; for (let i = 0; i < 30; i++) { a.update(DT, map, {}); after = after || a.twirling || !!a.twirled; }
  check('picked up, its twirl ends; carried, it does not twirl, and what is asked of it then is not kept for later', ok === true && was === true && no === false && carried === false && ask2 === false && after === false);
  const D = pf({ o: { acrobatics: true }, steps: 400, go: (i, h, R) => { const l = R.log[i - 1] || {}; if (l.g && R.j1 !== undefined && R.j2 === undefined && i > R.j1 + 20) R.j2 = i; if (R.j1 === undefined && i === 20) R.j1 = i; return { x: 1, jump: (R.j1 !== undefined && i >= R.j1 && i < R.j1 + 40) || (R.j2 !== undefined && i >= R.j2), jumpPressed: i === R.j1 || i === R.j2, twirlPressed: R.j2 !== undefined && i === R.j2 + 10 }; } }), sd = starts(D)[0];
  check('a chain\'s second jump is no flip: it twirls through it, in the twirl\'s pose', !!sd && D.log[sd.i].trick === 'double' && D.log[sd.i + 10].on && D.log[sd.i + 10].trick === 'double' && D.log[sd.i + 10].pose === 'twirl' && D.log[sd.i + 10].reach === undefined && D.log[sd.i - 1].reach === true, sd && `step ${sd.i}`);
  const Tr = pf({ o: { acrobatics: true }, steps: 300, go: i => ({ twirlPressed: i === 90, down: i >= 95 && i < 104, jump: i >= 100 && i < 140, jumpPressed: i === 100 }) });
  check('a flip begun with a twirl on ends the twirl: the flip is what shows', Tr.log[99].on && Tr.log[99].pose === 'twirl' && Tr.log[100].trick === 'backflip' && !Tr.log[100].on && Tr.log[101].pose !== 'twirl');
}

// --- 6. twirlHit ---
{
  // reach: its half width 4.5, the thing's 6, the arms' 8: 18.5 between their middles
  const near1 = box({ x: X0 + 18 }), far = box({ x: X0 + 19 }), left = box({ x: X0 - 18 }), over = box({ x: X0, z: G + 28 }), brow = box({ x: X0 + 10, z: G + 27 }), under = box({ x: X0, z: G - 12 }), bare = { x: X0 + 16, z: G };
  const things = [near1, far, left, over, brow, under, bare], before = JSON.stringify(things);
  const R = pf({ steps: 260, things, go: i => ({ twirlPressed: i === 20 || i === 20 + GAP + 10 }) }), when = j => span(R, l => l.res[j]).map(l => l.i);
  check('a thing within the arms\' reach is hit once a twirl: on the step it starts, and not again until the next', when(0).join() === [20, 20 + GAP + 10].join(), when(0).join(', '));
  check('on both sides of it', when(2).join() === when(0).join());
  check('a thing a hair past the reach is not', when(1).length === 0);
  check('nor one over its head or under its feet; one level with its brow is', when(3).length === 0 && when(5).length === 0 && when(4).length === 2);
  check('a thing with no size given is taken as 8 by 8', when(6).length === 2);
  check('the things are the game\'s: not a number of them is touched', JSON.stringify(things) === before);
  check('with no twirl on, nothing is hit', R.log.every(l => l.on || l.res.every(r => r === false)));
  const comer = box({ x: X0 + 60 }), C = pf({ steps: 200, things: [comer], go: i => ({ twirlPressed: i === 20 }), each: i => { if (i >= 20) comer.x -= 1.5; } }), ch = span(C, l => l.res[0]);
  check('a thing that comes into reach with the twirl on is hit as it does, once', ch.length === 1 && ch[0].i > 22 && ch[0].on && comer.x < X0, ch[0] && `step ${ch[0].i}`);
  const wide = pf({ steps: 100, things: [far], hitOpt: 20, go: i => ({ twirlPressed: i === 20 }) }), short = pf({ steps: 100, o: { twirlReach: 2 }, things: [near1, box({ x: X0 + 12 })], go: i => ({ twirlPressed: i === 20 }) });
  check('the reach is twirlHit\'s to say, or the body\'s twirlReach', span(wide, l => l.res[0]).length === 1 && span(short, l => l.res[0]).length === 0 && span(short, l => l.res[1]).length === 1);
  const h = R.hero; h.twirl(); h.update(DT, R.map, {});
  check('twirlHit(nothing) and twirlHit(itself) are false', h.twirling && h.twirlHit(null) === false && h.twirlHit(undefined) === false && h.twirlHit(h) === false);
  const airR = pf({ at: [X0, G + 30], o: { twirlLift: 0 }, steps: 200, things: [box({ x: X0 + 14, z: G })], go: i => ({ twirlPressed: i === 2 }) }), ah = span(airR, l => l.res[0]);
  check('twirling over a thing it hits nothing until its fall brings it level with it', starts(airR)[0].i === 2 && airR.log[2].z > G + 12 && ah.length === 1 && ah[0].i > 5 && ah[0].z < G + 12 && !ah[0].g, ah[0] && `hit at step ${ah[0].i}, ${f1(ah[0].z - G)} over the floor`);
}

// --- 7. the figure ---
{
  const R = pf({ steps: 240, go: i => ({ twirlPressed: i === 20 }), each: (i, h, R2) => { if (i === 20 + 30) R2.mid = JSON.parse(JSON.stringify(R2.rig.J)); } }), tw = span(R, l => l.on), twin = pf({ steps: 240 });
  check('the rig is asked for the held pose \'twirl\' while it twirls, and for nothing of it after', tw.every(l => l.pose === 'twirl' && typeof l.spin === 'number') && R.log.filter(l => !l.on).every(l => l.pose === undefined && l.spin === undefined));
  const sp = tw.map(l => l.spin);
  check('it turns the way it faces, fast and then slower, to two whole turns', sp.every((v, j) => j === 0 || v > sp[j - 1]) && sp[0] === 0 && sp[1] > 0 && sp[1] < .6 && near(sp[sp.length - 1], 2 * TAU, .02) && sp[10] - sp[9] > (sp[50] - sp[49]) * 3, `${f2(sp[0])} to ${f2(sp[sp.length - 1])} radians`);
  const Lf = pf({ steps: 120, go: i => ({ x: i < 10 ? -1 : 0, twirlPressed: i === 40 }) }), lsp = span(Lf, l => l.on).map(l => l.spin);
  check('facing left it turns the other way', Lf.hero.facing === -1 && lsp.every((v, j) => j === 0 || (v < 0 && v < lsp[j - 1])) && near(lsp[lsp.length - 1], -2 * TAU, .02));
  const T3 = pf({ steps: 120, o: { twirlTurns: 3 }, go: i => ({ twirlPressed: i === 20 }) }), s3 = span(T3, l => l.on).map(l => l.spin);
  check('twirlTurns sets how many', near(s3[s3.length - 1], 3 * TAU, .03));
  check('every joint is a number all through', R.nan === 0);
  const J = R.mid, wide = Math.abs(J.handR[1] - J.handL[1]), o = R.rig.o;
  check('the arms are flung straight out, level with the shoulders', wide > 2 * (o.shoulderHalf + (o.armUpper + o.armLower) * .9) && Math.abs(J.handR[2] - J.shC[2]) < 2 && Math.abs(J.handL[2] - J.shC[2]) < 2 && Math.abs(J.elbowR[2] - J.shC[2]) < 2, `hands ${f1(wide)} apart`);
  check('on the ground it is up on one foot, the other drawn up to its knee', J.footR[2] - J.footL[2] > 5 && J.footL[2] < 1.5 && J.kneeR[1] > J.kneeL[1] + 4, `feet at ${f1(J.footL[2])} and ${f1(J.footR[2])}`);
  const A = pf({ at: [X0, G + 300], steps: 120, go: i => ({ twirlPressed: i === 20 }), each: (i, h, R2) => { if (i === 50) R2.mid = JSON.parse(JSON.stringify(R2.rig.J)); } }), JA = A.mid;
  check('in the air its legs are together under it', Math.abs(JA.footR[2] - JA.footL[2]) < 1.5 && Math.abs(JA.footR[1] - JA.footL[1]) < 3 && Math.abs(JA.handR[1] - JA.handL[1]) > 24, `feet at ${f1(JA.footL[2])} and ${f1(JA.footR[2])}`);
  const end = Object.keys(R.rig.J).every(k => R.rig.J[k].every((v, j) => near(v, twin.rig.J[k][j], 1e-6)));
  check('and the twirl over, it is posed as a body that never twirled', end);
  let err = null; const g = pen(), D = pf({ steps: 40, go: i => ({ twirlPressed: i === 20 }) }); try { D.rig.draw(g, 40, 60, E.VIEWS.side); } catch (e) { err = e.message; }
  check('it draws in the side view', D.hero.twirling && !err && g.calls.length > 20, err);
  const any = new E.Humanoid({ build: 'bulky', seed: 3 }); for (let i = 0; i < 40; i++) any.update(DT, { x: 0, y: 0, z: 0, pose: 'twirl', spin: i * .2 });
  check('any rig may be asked for the pose (state pose: \'twirl\', with spin)', Math.abs(any.J.handR[1] - any.J.handL[1]) > 2 * (any.o.shoulderHalf + (any.o.armUpper + any.o.armLower) * .9) && Object.keys(any.J).every(k => any.J[k].every(Number.isFinite)));
  const Lv = pf({ o: { lively: true }, steps: 900, go: i => ({ twirlPressed: i === 400 }), each: (i, h, R2) => { R2.log[i].idle = h.idle; R2.log[i].fid = h.fidget; } });
  check('a lively body left alone counts no idling through a twirl: its fidget waits', Lv.log[399].idle > 3 && Lv.log[400].idle === 0 && Lv.log[400 + STEPS - 1].idle === 0 && Lv.log[420].pose === 'twirl' && !Lv.log.slice(400, 800).some(l => l.fid), `idle ${f1(Lv.log[399].idle)} seconds before, ${f1(Lv.log[400 + STEPS + 10].idle)} a moment after`);
}

// ---------------------------------------------------------------------------------------------------------------
// the ground views' body
// ---------------------------------------------------------------------------------------------------------------
const MT = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 }, 6: { h: 220 } };
const ML = { '#': 1, a: 2, b: 3, T: 4, c: 5, d: 6, '@': 'hero', '~': { floor: 'water', block: true } };
const mrow = (s, n = 40) => s + '.'.repeat(n - s.length), blank = mrow('');
const OPEN = [blank, blank, blank, mrow('..@'), blank, blank, blank];   // the hero's place: (40, 56)
const MBLOCK = [blank, blank, mrow('......###'), mrow('..@...###'), mrow('......###'), blank, blank];   // a block 48 high, x 96 to 144
const MWALL = [blank, blank, mrow('.......T'), mrow('..@....T'), mrow('.......T'), blank, blank];       // a wall 100 high, its face at x 112
const MGAP = [blank, blank, mrow('TTTT....TTTT'), mrow('TTTT....TTTT'), mrow('TTTT....TTTT'), blank, blank];   // two tops 100 high, 64 apart
const MPOND = [blank, mrow('.....~~~~~~~~~~'), mrow('.....~~~~~~~~~~'), mrow('..@..~~~~~~~~~~'), mrow('.....~~~~~~~~~~'), mrow('.....~~~~~~~~~~'), blank];   // water from x 80 to 240
const MX = 200, MY = 56, slime = (o = {}) => Object.assign({ x: MX, y: MY, r: 6, h: 14 }, o), MLIFT = 110;   // (MLIFT: half a jump's speed)

/** the same, on the ground views' body. at: [x, y, z] */
function mv({ rows = OPEN, o = {}, at, go, input, things = [], steps, each, dt = DT, rigged = true, hitOpt, stomp, view }) {
  const map = new E.TileMap({ rows, legend: ML, types: MT }), sp = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 56 };
  const hero = new E.Mover(Object.assign({ x: sp.x, y: sp.y, r: 5 }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  if (at) { hero.x = at[0]; hero.y = at[1]; hero.z = at[2]; hero.onGround = at[2] === 0; hero._peak = at[2]; }
  const R = { hero, rig, map, things, log: [], nan: 0, acts: [] };
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    if (input) input.st.i = i;
    hero.update(dt, map, input || c, view);
    const st = stomp ? stomp.map(t => hero.stomp(t)) : null, res = things.map(t => hero.twirlHit(t, hitOpt));
    const rs = hero.rigState(); if (rigged) { rig.update(dt, rs); for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.stun, hero.facing].every(Number.isFinite)) R.nan++;
    const a = hero.action ? hero.action.name : null; if (a && R.acts[R.acts.length - 1] !== a) R.acts.push(a);
    R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, g: hero.onGround, tw: hero.twirled, on: hero.twirling, res, st, pose: rs.pose, spin: rs.spin, facing: hero.facing, rsFacing: rs.facing, trick: hero.trick || null, act: a, hurt: hero.hurt, fell: hero.fell, stun: hero.stun, crouchRS: rs.crouch });
    if (each) each(i, hero, R, rs);
  }
  return R;
}
/** an E.Input's stand-in for the Mover: f(i) gives the buttons held on step i (and move: its stick) */
const mInput = (f, map = { jump: 1, crouch: 1, sprint: 1, twirl: 1 }) => { const st = { i: 0 }; return { st, map, move: () => f(st.i).move || [0, 0], down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a] }; };

console.log('\nThe ground views\' body\n');

// --- 8. the twirl ---
{
  const ret = {}, R = mv({ steps: 300, go: (i, h) => { if (i === 20) ret.a = h.twirl(); if (i === 21) ret.b = h.twirl(); if (i === 20 + STEPS + 5) ret.c = h.twirl(); if (i === 20 + GAP + 12) ret.d = h.twirl(); } }), s = starts(R), o1 = on(R).filter(l => l.i < 100);
  check('twirl() starts one: twirled is \'twirl\' on the step it is asked for, and on that step only', s.length === 2 && s[0].i === 20 && s[0].tw === 'twirl' && R.log[19].tw === false && R.log[21].tw === false && s[1].i === 20 + GAP + 12, s.map(l => l.i).join(', '));
  check('twirling is true for twirlTime (.45 seconds), and not before or after', o1.length === STEPS && o1[0].i === 20 && o1[o1.length - 1].i === 20 + STEPS - 1, `${o1.length} steps`);
  check('twirl() answers true when one can start, false with one on or just over', ret.a === true && ret.b === false && ret.c === false && ret.d === true);
  const I = mv({ steps: 300, go: i => ({ twirlPressed: i === 20 }) });
  check('an intent\'s twirlPressed starts one the same way', starts(I).length === 1 && starts(I)[0].i === 20 && on(I).length === STEPS);
  const K = mv({ steps: 300, input: mInput(i => ({ twirl: i >= 20 && i < 26 })), view: E.VIEWS.topdown }), M = mv({ steps: 300, input: mInput(i => ({ twirl: i >= 20 && i < 26 }), { jump: 1, crouch: 1, sprint: 1 }), view: E.VIEWS.topdown });
  check('an input action named twirl starts one on its press; an Input with no such action starts none', starts(K).length === 1 && starts(K)[0].i === 20 && on(K).length === STEPS && starts(M).length === 0);
  const H = mv({ steps: 400, go: () => ({ twirlPressed: true }) }), sh = starts(H).map(l => l.i);
  check('asked for on every step, it twirls again a fifth of a second after each ends', sh.length >= 4 && sh[0] === 0 && sh.every((v, j) => j === 0 || v - sh[j - 1] === GAP), sh.join(', '));
  const early = k => starts(mv({ steps: 300, go: i => ({ twirlPressed: i === 20 || i === 20 + GAP - k }) })).map(l => l.i), e10 = early(10), e20 = early(20);
  check('a press a moment before one may start is kept for it; one long before is not', e10.length === 2 && e10[1] === 20 + GAP && e20.length === 1);
  check('a body that is never asked twirls never: false, false', (() => { const N = mv({ steps: 120, go: i => ({ move: [1, 0], jumpPressed: i === 31 }) }); return N.hero.twirled === false && N.hero.twirling === false && N.log.every(l => !l.tw && !l.on && l.pose === undefined); })());
}

// --- 9. it moves as ever ---
{
  const script = tw => i => ({ move: i < 150 ? [1, .3] : [-1, 0], sprint: i > 200, jumpPressed: i === 40, twirlPressed: tw && (i === 20 || i === 190 || i === 270) });   // (the jump lands in a roll, from step 114 to 185: no twirl in that)
  const A = mv({ steps: 340, o: { twirlJump: 0 }, go: script(true) }), B = mv({ steps: 340, go: script(false) }), keys = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'g', 'facing', 'act'];
  check('with twirlJump 0, a run, a jump, a turn and a sprint with twirls in them go step for step as without', starts(A).length === 3 && starts(A).every(l => l.tw === 'twirl') && same(A, B, keys) && A.log.some(l => l.on && !l.g));
  const late = tw => i => ({ move: i < 150 ? [1, .3] : [-1, 0], sprint: i > 200, jumpPressed: i === 84, twirlPressed: tw && (i === 20 || i === 270) }), A2 = mv({ steps: 340, go: late(true) }), B2 = mv({ steps: 340, go: late(false) });
  check('as it comes, twirls with no jump made in them change nothing of a run, a jump between them, a turn and a sprint', starts(A2).length === 2 && starts(A2).every(l => l.tw === 'twirl') && same(A2, B2, keys) && B2.log.some(l => !l.g) && !A2.log[84].on);
  check('the figure faces the way the body does all through (the turn is its spin)', span(A, l => l.on).every(l => l.rsFacing === l.facing));
}

// --- 10. the lift ---
{
  const F = mv({ at: [MX, MY, 300], o: { hurtAt: 1e9 }, steps: 200, go: i => ({ twirlPressed: i === 30 }) }), s = F.log[30], pk = Math.max(...F.log.slice(30, 120).map(l => l.z)) - s.z;
  check('falling, a twirl throws it up at half its jump speed: twirled is \'lift\'', s.tw === 'lift' && F.log[29].vz < -150 && s.vz === MLIFT, `${f1(F.log[29].vz)} to ${f1(s.vz)}`);
  check('and it rises as that speed takes it', near(pk, MLIFT * MLIFT / 1400, .6), `${f1(pk)} (${f1(MLIFT * MLIFT / 1400)})`);
  const T = mv({ at: [MX, MY, 420], o: { hurtAt: 1e9, rollAt: 1e9 }, steps: 500, go: (i, h, R) => { if (h.onGround && R.landAt === undefined) R.landAt = i; const L = R.landAt; return { twirlPressed: i === 10 || i === 10 + GAP || (L !== undefined && i === L + 50), jumpPressed: L !== undefined && i === L + 30 }; } }), st = starts(T);
  check('once: the next twirl in the same fall lifts nothing', st.length === 3 && st[0].tw === 'lift' && st[1].tw === 'twirl' && !st[1].g && st[1].vz < 0, st.map(l => `${l.i}: ${l.tw}`).join(', '));
  check('having stood, a twirl in the air lifts it again', st.length === 3 && T.landAt > st[1].i && st[2].tw === 'lift' && st[2].vz === MLIFT);
  const fast = mv({ steps: 200, go: i => ({ jumpPressed: i === 5, twirlPressed: i === 20 || i === 20 + GAP }) }), sf = starts(fast);   // (15 steps after the jump: no spin jump)
  check('rising faster than the lift it gets none', sf[0].tw === 'twirl' && sf[0].vz > MLIFT);
  const S = mv({ at: [MX, MY, 160], o: { hurtAt: 1e9 }, steps: 300, stomp: [slime()], go: (i, h, R) => { const s0 = R.log.find(l => l.st && l.st[0]); return { twirlPressed: i === 10 || (!!s0 && i === Math.max(s0.i + 12, 10 + GAP)) }; } }), ss = starts(S), sAt = first(S, l => l.st && l.st[0]);
  check('a stomp gives the lift back', !!sAt && ss.length === 2 && ss[0].tw === 'lift' && ss[1].i > sAt.i && !ss[1].g && ss[1].tw === 'lift', sAt && `stomped at ${sAt.i}; ${ss.map(l => `${l.i}: ${l.tw}`).join(', ')}`);
  const plain = mv({ at: [MX, MY, 90], steps: 200 }), lifted = mv({ at: [MX, MY, 90], steps: 260, go: i => ({ twirlPressed: i === 40 }) }), pl = first(plain, l => l.g), ll = first(lifted, l => l.g);
  check('a long fall hurts as it did, twirl or no: the fall is counted from its top', pl.hurt === true && starts(lifted)[0].tw === 'lift' && ll.hurt === true && ll.fell >= pl.fell - .01 && ll.i > pl.i, `fell ${f1(pl.fell)} and ${f1(ll.fell)}`);
  const L0 = mv({ at: [MX, MY, 300], o: { twirlLift: 0, hurtAt: 1e9 }, steps: 100, go: i => ({ twirlPressed: i === 30 }) }), L8 = mv({ at: [MX, MY, 300], o: { twirlLift: .8, hurtAt: 1e9 }, steps: 100, go: i => ({ twirlPressed: i === 30 }) });
  check('twirlLift sets it: 0 is none, .8 is four fifths of a jump', L0.log[30].tw === 'twirl' && L0.log[30].vz < 0 && L8.log[30].tw === 'lift' && near(L8.log[30].vz, 176, 1e-9));
}

// --- 11. the spin jump ---
{
  const MSJ = 220 * 1.14, MCAP = 110, RATE = TAU * 2 / .45 * .7 * DT, FIN = TAU * 5 * DT;
  const jgo = (tw = 30, j = 40, move = [0, 0]) => i => ({ move, jumpPressed: i === j, twirlPressed: i === tw });
  const landOf = (R, from = 45) => R.log.findIndex((l, i) => i > from && l.g), apex = R => Math.max(...R.log.map(l => l.z));
  const R = mv({ steps: 300, go: jgo() }), P = mv({ steps: 300, go: jgo(-1) }), j = R.log[40], land = landOf(R), pland = landOf(P), fl = R.log.slice(40, land), ap = apex(R), pap = apex(P);
  check('a jump made while it twirls is a spin jump: twirled is \'jump\' on the step it jumps, and it leaves 1.14 times as fast', R.log[30].tw === 'twirl' && j.tw === 'jump' && !j.g && starts(R).length === 2 && near(j.vz, P.log[40].vz * 1.14, 1e-9), `${f1(P.log[40].vz)} to ${f1(j.vz)}`);
  check('it goes about a third higher', near(ap, MSJ * MSJ / 1400, 2) && ap > pap * 1.27 && ap < pap * 1.32, `${f1(ap)} against ${f1(pap)}`);
  check('twirling is true before the jump and \'jump\' from it until it lands, long after a twirl would have ended', R.log.slice(30, 40).every(l => l.on === true) && fl.every(l => l.on === 'jump' && l.pose === 'twirl') && fl.length > STEPS * 1.5 && R.log[land].on === false && R.log[land].tw === false, `${fl.length} steps`);
  check('it comes down slowly: no faster than half its jump speed, and a quarter longer in the air than a plain jump', fl.every(l => l.vz >= -MCAP - 1e-9) && fl.some(l => l.vz === -MCAP) && Math.min(...P.log.slice(40, pland).map(l => l.vz)) < -200 && land - 40 > (pland - 40) * 1.25, `${land - 40} steps against ${pland - 40}`);
  check('it whirls on at a steady pace all the way down', fl.slice(1).every((l, k) => near(l.spin - fl[k].spin, RATE, 1e-9)));
  const fin = R.log.slice(land).filter(l => l.spin !== undefined), endSpin = fin.length ? fin[fin.length - 1].spin : 0, twin = mv({ steps: 300, go: jgo(-1) });
  check('landed, the figure finishes the turn it was in, fast, and is asked for nothing of it after', fin.length > 0 && fin.length <= 24 && fin.every(l => l.pose === undefined && !l.on) && fin[fin.length - 1].i === land + fin.length - 1 && fin.slice(1).every((l, k) => near(l.spin - fin[k].spin, FIN, 1e-9)) && TAU - (endSpin % TAU) <= FIN + 1e-9, `${fin.length} steps, to ${f2(endSpin / TAU)} turns`);
  check('and that over, it is posed as a body that never twirled', Object.keys(R.rig.J).every(k => R.rig.J[k].every((v, n) => near(v, twin.rig.J[k][n], 1e-6))) && R.nan === 0);
  const east = [1, 0], Rm = mv({ steps: 300, go: jgo(30, 40, east) }), Pm = mv({ steps: 300, go: jgo(-1, 40, east) }), rl = Rm.log[landOf(Rm)], plr = Pm.log[landOf(Pm)];
  check('it lands softly: at a run a plain jump comes down into a roll, a spin jump on its feet, its fall counted as no more than its slow fall is', Pm.acts.join() === 'roll' && plr.fell > 30 && Rm.acts.length === 0 && rl.fell > 0 && rl.fell < 10, `fell ${f1(plr.fell)} and ${f1(rl.fell)}`);
  const offgo = tw => i => ({ move: i < 10 ? [0, 0] : east, jumpPressed: i === 16, twirlPressed: tw && i === 12 }), Of = mv({ rows: MBLOCK, at: [100, 56, 48], steps: 400, go: offgo(true) }), Op = mv({ rows: MBLOCK, at: [100, 56, 48], steps: 400, go: offgo(false) }), ol = first(Of, l => l.i > 20 && l.g), opl = first(Op, l => l.i > 20 && l.g);
  check('off a height too: a plain jump from a block 48 high hurts as it lands, a spin jump floats down unhurt', opl.z === 0 && opl.hurt === true && opl.fell > 72 && Of.log[16].tw === 'jump' && ol.z === 0 && ol.hurt === false && ol.fell < 10 && ol.i > opl.i + 30 && !Of.log.some(l => l.hurt), `fell ${f1(opl.fell)} and ${f1(ol.fell)}`);
  const both = mv({ steps: 300, go: jgo(40) }), late8 = mv({ steps: 300, go: jgo(48) }), late11 = mv({ steps: 300, go: jgo(51) }), late12 = mv({ steps: 300, go: jgo(52) }), late15 = mv({ steps: 300, go: jgo(55) });
  check('the two asked for on one step: a spin jump from the first', both.log[40].tw === 'jump' && both.log[40].on === 'jump' && both.log[40].vz === j.vz && starts(both).length === 1 && near(apex(both), ap, 1e-9));
  check('the jump first and the twirl within a tenth of a second: a spin jump still, as high within a few pixels', late8.log[40].tw === false && late8.log[48].tw === 'jump' && late8.log[48].on === 'jump' && near(late8.log[48].vz, P.log[48].vz + P.log[40].vz * .14, 1e-9) && apex(late8) > ap - 4 && apex(late8) <= ap, `${f1(apex(late8))} against ${f1(ap)}`);
  check('the twirl a tenth of a second after the jump, or later, is a twirl in a plain jump', late11.log[51].tw === 'jump' && late12.log[52].tw === 'twirl' && late15.log[55].tw === 'twirl' && late15.log[55].on === true && !late15.log.some(l => l.on === 'jump') && same(late15, P, ['x', 'y', 'z', 'vz', 'g']) && same(late12, P, ['x', 'y', 'z', 'vz', 'g']));
  const off = mv({ steps: 300, o: { twirlJump: 0 }, go: jgo() }), one = mv({ steps: 300, o: { twirlJump: 1 }, go: jgo() }), big = mv({ steps: 300, o: { twirlJump: 1.3 }, go: jgo() });
  check('twirlJump sets how fast: 0 is no spin jump at all (the jump is a plain one), 1 a spin jump no higher, 1.3 a higher one', !off.log.some(l => l.tw === 'jump' || l.on === 'jump') && on(off).length === STEPS && same(off, P, ['x', 'y', 'z', 'vz', 'g']) && one.log[40].tw === 'jump' && one.log[40].vz === P.log[40].vz && near(apex(one), pap, 1e-9) && landOf(one) > pland + 5 && near(big.log[40].vz, P.log[40].vz * 1.3, 1e-9));
  const f0 = mv({ steps: 300, o: { twirlFall: 0 }, go: jgo(30, 40, east) }), f25 = mv({ steps: 300, o: { twirlFall: .25 }, go: jgo() }), minOf = R2 => Math.min(...R2.log.slice(40, landOf(R2)).map(l => l.vz));
  check('twirlFall sets how fast it comes down: 0 is as fast as ever (and it lands as hard as ever), .25 a quarter of its jump speed', minOf(f0) < -200 && f0.log.slice(40, landOf(f0)).every(l => l.on === 'jump') && f0.acts.join() === 'roll' && f0.log[landOf(f0)].fell > 40 && near(minOf(f25), -55, 1e-9) && landOf(f25) > land + 30, `${f1(minOf(f0))} and ${f1(minOf(f25))}`);
  const lgo = tw => (i, h, R2) => { if (R2.j === undefined && h.x >= 58) R2.j = i; return { move: h.onGround && R2.j !== undefined && i > R2.j + 5 ? [0, 0] : east, jumpPressed: i === R2.j, twirlPressed: tw && R2.t === undefined && h.x >= 52 && (R2.t = i) >= 0 }; };
  const Lt = mv({ rows: MGAP, at: [40, 56, 100], steps: 300, go: lgo(true) }), Ln = mv({ rows: MGAP, at: [40, 56, 100], steps: 300, go: lgo(false) });
  check('a leap that is aimed over a gap is not one: it lands where it would, whirling as it goes', Lt.j === Ln.j && Lt.t < Lt.j && Lt.log[Lt.j].on === true && !Lt.log.some(l => l.tw === 'jump' || l.on === 'jump') && same(Lt, Ln, ['x', 'y', 'z', 'vx', 'vy', 'vz', 'g']) && last(Lt).g && near(last(Lt).z, 100) && last(Lt).x > 128 && Lt.log.some(l => l.on && !l.g), `the leap at step ${Lt.j}`);
  const tall = slime({ x: 54, y: 56, h: 120 }), comer = slime({ x: 140, y: 56, z: 16, h: 60 }), H = mv({ steps: 300, things: [tall, comer], go: jgo(), each: i => { if (i === 99) comer.x = 54; } }), hits = k => span(H, l => l.res[k]).map(l => l.i);
  check('a thing in reach is hit once for the twirl and its spin jump together; one that comes into reach late in it is hit then', hits(0).join() === '30' && hits(1).join() === '100' && H.log[100].on === 'jump', `${hits(0).join()} and ${hits(1).join()}`);
  const all = mv({ steps: 400, go: i => ({ jumpPressed: i === 40, twirlPressed: i === 30 || i > 45 }) }), sa = starts(all), al = landOf(all);
  check('asked for all through one, no twirl starts and nothing lifts it; the next starts a fifth of a second after it lands', sa.length >= 3 && sa[0].tw === 'twirl' && sa[1].tw === 'jump' && sa[2].tw === 'twirl' && sa[2].i === al + 24 && same({ log: all.log.slice(0, al) }, { log: R.log.slice(0, al) }, ['x', 'y', 'z', 'vz']), sa.slice(0, 3).map(l => `${l.i}: ${l.tw}`).join(', ') + `; landed at ${al}`);
  const K = mv({ steps: 300, go: (i, h, R2) => { if (i === 80) { R2.was = h.twirling; h.knock({ x: h.x + 10, y: h.y }); R2.now = h.twirling; } return jgo()(i); } });
  check('a hit ends it there and then, with no last turn', K.was === 'jump' && K.now === false && K.log.slice(80).every(l => !l.on && l.pose !== 'twirl' && l.spin === undefined));
  const Gl = mv({ steps: 400, o: { glide: true }, go: i => ({ jumpPressed: i === 40 || i === 75, twirlPressed: i === 30 }), each: (i, h, R2) => { R2.log[i].glide = h.gliding; } }), gAt = Gl.log.findIndex(l => l.glide);
  check('so does the glider opening in it', gAt >= 75 && Gl.log[gAt - 1].on === 'jump' && Gl.log.slice(gAt).every(l => l.on !== 'jump') && !Gl.log[gAt].on, `it opened at step ${gAt}`);
  const St = mv({ steps: 300, stomp: [slime({ x: 40, y: 56 })], go: jgo() }), stAt = St.log.findIndex(l => l.st && l.st[0]);
  check('a stomp in one springs it up, and it whirls on', stAt > 60 && St.log[stAt].st[0] === 'stomp' && St.log[stAt].on === 'jump' && St.log[stAt].vz > 150 && St.log[stAt + 20].on === 'jump' && St.log[stAt].tw === false, `stomped at step ${stAt}`);
  const Tn = mv({ steps: 300, go: i => ({ move: i < 80 ? east : [-1, .2], jumpPressed: i === 40, twirlPressed: i === 30 }) }), tot = l => l.rsFacing + l.spin, turned = Tn.log.slice(41, landOf(Tn)).map((l, k) => { const d = ((tot(l) - tot(Tn.log[40 + k])) % TAU + TAU) % TAU; return Math.min(d, TAU - d); });
  check('it steers and turns in the air as ever, the whirl on top of the way it faces: the figure never jumps round', Tn.log[100].facing !== Tn.log[60].facing && Tn.log.slice(40, landOf(Tn)).every(l => l.rsFacing === l.facing) && turned.every(d => d < .4), `the most it turns in a step: ${f2(Math.max(...turned))} radians`);
  const drawn = Object.keys(E.VIEWS).map(vn => { const D = mv({ steps: 70, go: jgo() }), g = pen(); try { D.rig.draw(g, 40, 60, E.VIEWS[vn]); return D.hero.twirling === 'jump' && g.calls.length > 20 ? null : vn + ': nothing drawn'; } catch (e) { return vn + ': ' + e.message; } }).filter(Boolean);
  check('it draws in every view', drawn.length === 0, drawn.join('; '));
  const Lv = mv({ o: { lively: true }, steps: 900, go: jgo(400, 410), each: (i, h, R2) => { R2.log[i].idle = h.idle; R2.log[i].fid = h.fidget; } }), ll = landOf(Lv, 420);
  check('a lively body counts no idling through one', Lv.log[399].idle > 3 && Lv.log.slice(400, ll).every(l => l.idle < .02 && !l.fid) && ll > 410 + STEPS);
  const chain = tw => mv({ o: { acrobatics: true }, steps: 400, go: (i, h, R2) => { const l = R2.log[i - 1] || {}; if (l.g && R2.j2 === undefined && i > 40) R2.j2 = i; return { move: east, jumpPressed: i === 20 || i === R2.j2, twirlPressed: tw && i === R2.j2 }; } }), C1 = chain(true), C0 = chain(false);
  check('a chain\'s second jump made with a twirl is the chain\'s jump, that much faster again', C1.j2 === C0.j2 && C0.log[C0.j2].trick === 'double' && C1.log[C1.j2].trick === 'double' && C1.log[C1.j2].tw === 'jump' && near(C1.log[C1.j2].vz, C0.log[C0.j2].vz * 1.14, 1e-9), `${f1(C0.log[C0.j2] && C0.log[C0.j2].vz)} to ${f1(C1.log[C1.j2] && C1.log[C1.j2].vz)}`);
}

// --- 12. what stops it ---
{
  const ask = () => ({ twirlPressed: true });
  const run = (cfg, f) => mv(Object.assign({ steps: 400, rigged: false, go: (i, h, R) => Object.assign({}, ask(), cfg.c ? cfg.c(i, h, R) : null), each: (i, h, R) => { R.log[i].flag = !!f(h, R.log[i]); } }, cfg));
  const tally = R => { const fl = span(R, l => l.flag); return { n: fl.length, bad: fl.filter(l => l.on || l.tw).length, free: span(R, l => !l.flag && l.on).length }; };
  const freeR = run({ at: [MX, MY, 300], o: { hurtAt: 1e9 } }, () => false);
  check('asked on every step of a fall, it twirls (the check the rest go by)', on(freeR).length > 100);
  const crate = { x: 54, y: 56, z: 0, r: 5, h: 10 };
  const cases = [
    ['crouched', run({ c: i => ({ crouch: i >= 100 && i < 250 }) }, h => h.crouch)],
    ['in an action (a roll)', run({ steps: 300, c: (i, h) => { if (i === 100 || i === 200) h.dodge(); } }, h => !!h.action)],
    ['on a wall it climbs', run({ rows: MWALL, o: { climbAny: true }, steps: 500, c: (i, h) => ({ move: h.wall ? [0, -1] : [1, 0], jumpPressed: i === 60 || (!h.wall && i > 60 && i % 20 === 0) }) }, h => !!h.wall)],
    ['hanging from a ledge and pulling up', run({ rows: MBLOCK, o: { ledge: true, climb: false }, c: i => i < 40 ? { move: [1, 0] } : i === 40 ? { move: [1, 0], jumpPressed: true } : i < 140 ? { move: [1, 0] } : {} }, h => !!h.hanging || (!!h.action && h.action.name === 'climbUp'))],
    ['in the water', run({ rows: MPOND, o: { swim: true }, c: () => ({ move: [1, 0] }), steps: 300 }, h => h.swimming)],
    ['gliding', run({ at: [MX, MY, 300], o: { glide: true, hurtAt: 1e9 }, steps: 500, c: i => ({ jumpPressed: i === 100 }) }, h => h.gliding)],
    ['flinching from a hit', run({ at: [MX, MY, 300], o: { hurtAt: 1e9 }, c: (i, h) => { if (i === 40) h.knock({ x: h.x + 10, y: h.y }); } }, h => h.stun > 0)],
    ['thrown down by a hard hit', run({ at: [MX, MY, 300], o: { hurtAt: 1e9 }, c: (i, h) => { if (i === 40) h.knock({ x: h.x + 10, y: h.y }, { down: true }); } }, h => h.downed)],
    ['its hands full', run({ o: { grab: true }, steps: 300, c: (i, h) => { if (i === 100) h.take(crate); } }, h => !!h.holding || h.lifting)],
    ['in a dive and its slide', run({ at: [MX, MY, 200], o: { acrobatics: true, hurtAt: 1e9 }, c: i => ({ move: [1, 0], divePressed: i === 100 }) }, h => h.trick === 'dive' || h.trick === 'slide')],
    ['in a slam', run({ at: [MX, MY, 300], o: { acrobatics: true, hurtAt: 1e9 }, steps: 300, c: i => ({ crouch: i >= 100 }) }, h => h.trick === 'slam')],
    ['in a long jump', run({ o: { acrobatics: true }, steps: 300, c: i => ({ move: [1, 0], crouch: i >= 98 && i < 101, jumpPressed: i === 102 }) }, h => h.trick === 'long')],
    ['in a backflip\'s turn', run({ o: { acrobatics: true }, steps: 300, c: i => ({ crouch: i >= 95 && i < 101, jumpPressed: i === 100 }) }, h => !!h._acFl)]
  ];
  for (const [name, R] of cases) { const t = tally(R); check(`${name} it does not twirl`, t.n > 5 && t.bad === 0 && t.free > 20, `${t.n} steps (and ${t.free} steps of twirling otherwise)`); }
  const ends = cases.map(([name, R]) => { const f = R.log.findIndex((l, i) => l.flag && i > 0 && R.log[i - 1].on); return f >= 0 ? name : null; }).filter(Boolean);
  check('one of these beginning ends a twirl that is on', ends.length >= 8, ends.join(', '));
  const K = mv({ steps: 200, go: (i, h, R) => { if (i === 30) { R.was = h.twirling; h.knock({ x: h.x + 10, y: h.y }); R.now = h.twirling; R.pose = h.rigState().pose; R.hit = h.twirlHit(slime({ x: h.x + 8, y: h.y })); } return { twirlPressed: i === 20 }; } });
  check('a hit ends it there and then: twirling, the figure and twirlHit say so before its next step', K.was === true && K.now === false && K.pose === undefined && K.hit === false && !on(K).some(l => l.i >= 30));
  const map = new E.TileMap({ rows: OPEN, legend: ML, types: MT }), a = new E.Mover({ x: MX, y: MY, r: 5 }); for (let i = 0; i < 5; i++) a.update(DT, map, {});
  const ok = a.twirl(); a.update(DT, map, {}); const was = a.twirling; a.heldBy = {}; const no = a.twirl(), carried = a.twirling; for (let i = 0; i < 100; i++) a.update(DT, map, {}); const ask2 = a.twirl(); for (let i = 0; i < 20; i++) a.update(DT, map, {}); a.heldBy = null; let after = false; for (let i = 0; i < 30; i++) { a.update(DT, map, {}); after = after || a.twirling || !!a.twirled; }
  check('picked up, its twirl ends; carried, it does not twirl, and what is asked of it then is not kept for later', ok === true && was === true && no === false && carried === false && ask2 === false && after === false);
  const crate2 = { x: 54, y: 56, z: 0, r: 5, h: 10 }, G1 = mv({ o: { grab: true }, steps: 300, go: (i, h) => { if (i === 60) h.take(crate2); if (i === 200) h.toss(); return { twirlPressed: i === 100 || i === 260 }; }, each: (i, h, R) => { R.log[i].hold = !!h.holding; } });
  check('its hands full it is asked in vain; its hands free again it twirls', starts(G1).length === 1 && starts(G1)[0].i === 260 && G1.log[150].hold && !G1.log[260].hold);
  const crate3 = { x: 54, y: 56, z: 0, r: 5, h: 10 }, G2 = mv({ o: { grab: true }, steps: 200, go: (i, h, R) => { if (i === 22) h.take(crate3); if (i === 60) R.tossed = h.toss(); return { twirlPressed: i === 20 || i >= 60 }; }, each: (i, h, R) => { R.log[i].hold = !!h.holding || h.lifting || h._gbT > 0; } }), s2 = starts(G2).map(l => l.i), freeAt = G2.log.findIndex(l => l.i > 60 && !l.hold);
  check('taking a thing up ends its twirl, and the wait for the next runs at the clock\'s pace with its hands full', G2.log[21].on && G2.log[22].hold && !G2.log[22].on && !!G2.tossed && freeAt > 60 && freeAt < 20 + GAP - 4 && s2.length >= 2 && s2[1] === 20 + GAP, `its hands free at step ${freeAt}, the next twirl at ${s2[1]}`);
}

// --- 13. twirlHit ---
{
  // reach: its radius 5, the thing's 6, the arms' 8: 19 between their middles
  const X = 40, Y = 56, d = 18.5, near1 = slime({ x: X + d, y: Y }), far = slime({ x: X + 19.5, y: Y }), back = slime({ x: X - d, y: Y }), side = slime({ x: X, y: Y + d }), diag = slime({ x: X + 13, y: Y - 13 }), over = slime({ x: X + 8, y: Y, z: 32 }), brow = slime({ x: X + 8, y: Y, z: 31 }), bare = { x: X + 16, y: Y };
  const things = [near1, far, back, side, diag, over, brow, bare], before = JSON.stringify(things);
  const R = mv({ steps: 260, things, go: i => ({ twirlPressed: i === 20 || i === 20 + GAP + 10 }) }), when = j => span(R, l => l.res[j]).map(l => l.i);
  check('a thing within the arms\' reach is hit once a twirl: on the step it starts, and not again until the next', when(0).join() === [20, 20 + GAP + 10].join(), when(0).join(', '));
  check('all round it: behind, beside, on the slant', [2, 3, 4].every(j => when(j).join() === when(0).join()));
  check('a thing a hair past the reach is not', when(1).length === 0);
  check('nor one over its head; one level with its brow is', when(5).length === 0 && when(6).length === 2);
  check('a thing with no size given is taken as 5 round and 16 high', when(7).length === 2);
  check('the things are the game\'s: not a number of them is touched', JSON.stringify(things) === before);
  check('with no twirl on, nothing is hit', R.log.every(l => l.on || l.res.every(r => r === false)));
  const wide = mv({ steps: 100, things: [far], hitOpt: 20, go: i => ({ twirlPressed: i === 20 }) }), short = mv({ steps: 100, o: { twirlReach: 2 }, things: [near1, slime({ x: X + 12, y: Y })], go: i => ({ twirlPressed: i === 20 }) });
  check('the reach is twirlHit\'s to say, or the body\'s twirlReach', span(wide, l => l.res[0]).length === 1 && span(short, l => l.res[0]).length === 0 && span(short, l => l.res[1]).length === 1);
  const h = R.hero; h.twirl(); h.update(DT, R.map, {});
  check('twirlHit(nothing) and twirlHit(itself) are false', h.twirling && h.twirlHit(null) === false && h.twirlHit(undefined) === false && h.twirlHit(h) === false);
  const low = slime({ x: MX + 10, y: MY }), J = mv({ at: [MX, MY, 0], steps: 200, things: [low], go: i => ({ jumpPressed: i === 20, twirlPressed: i === 34 }) }), jh = span(J, l => l.res[0]);
  check('twirling over a thing\'s head hits nothing until it comes down level with it', starts(J)[0].i === 34 && J.log[34].z > 14 && jh.length === 1 && jh[0].i > 40 && jh[0].z < 14, jh[0] && `hit at step ${jh[0].i}, height ${f1(jh[0].z)}`);
}

// --- 14. the figure ---
{
  const R = mv({ steps: 240, go: i => ({ twirlPressed: i === 20 }), each: (i, h, R2) => { if (i === 50) R2.mid = JSON.parse(JSON.stringify(R2.rig.J)); } }), tw = span(R, l => l.on), twin = mv({ steps: 240 }), sp = tw.map(l => l.spin);
  check('the rig is asked for the held pose \'twirl\' while it twirls, and for nothing of it after', tw.every(l => l.pose === 'twirl' && typeof l.spin === 'number') && R.log.filter(l => !l.on).every(l => l.pose === undefined && l.spin === undefined));
  check('it turns fast and then slower, to two whole turns', sp.every((v, j) => j === 0 || v > sp[j - 1]) && sp[0] === 0 && sp[1] > 0 && near(sp[sp.length - 1], 2 * TAU, .02) && sp[10] - sp[9] > (sp[50] - sp[49]) * 3, `${f2(sp[0])} to ${f2(sp[sp.length - 1])} radians`);
  check('every joint is a number all through', R.nan === 0);
  const J = R.mid, o = R.rig.o;
  check('the arms are flung straight out, a foot drawn up', Math.abs(J.handR[1] - J.handL[1]) > 2 * (o.shoulderHalf + (o.armUpper + o.armLower) * .9) && Math.abs(J.handR[2] - J.shC[2]) < 2 && J.footR[2] - J.footL[2] > 5);
  check('and the twirl over, it is posed as a body that never twirled', Object.keys(R.rig.J).every(k => R.rig.J[k].every((v, j) => near(v, twin.rig.J[k][j], 1e-6))));
  const drawn = Object.keys(E.VIEWS).map(vn => { const D = mv({ steps: 40, go: i => ({ twirlPressed: i === 20 }) }), g = pen(); try { D.rig.draw(g, 40, 60, E.VIEWS[vn]); return g.calls.length > 20 ? null : vn + ': nothing drawn'; } catch (e) { return vn + ': ' + e.message; } }).filter(Boolean);
  check(`it draws in every view (${Object.keys(E.VIEWS).join(', ')})`, drawn.length === 0, drawn.join('; '));
  const C = mv({ steps: 200, go: i => ({ move: [1, 0], sprint: true, twirlPressed: i === 60 }) });
  check('at a sprint the figure is the twirl\'s, not the sprint\'s lean', C.log[80].pose === 'twirl' && C.log[80].crouchRS === undefined && C.log[80].on && Math.hypot(C.log[80].vx, C.log[80].vy) > 100);
  const Lv = mv({ o: { lively: true }, steps: 900, go: i => ({ twirlPressed: i === 400 }), each: (i, h, R2) => { R2.log[i].idle = h.idle; R2.log[i].fid = h.fidget; } });
  check('a lively body left alone counts no idling through a twirl: its fidget waits', Lv.log[399].idle > 3 && Lv.log[400 + STEPS - 1].idle < .02 && Lv.log[420].pose === 'twirl' && !Lv.log.slice(400, 800).some(l => l.fid), `idle ${f1(Lv.log[399].idle)} seconds before, ${f2(Lv.log[400 + STEPS - 1].idle)} at its end`);
}

// ---------------------------------------------------------------------------------------------------------------
// both
// ---------------------------------------------------------------------------------------------------------------
console.log('\nBoth\n');

// --- 15. a body that never twirls ---
{
  const r1 = rng(11), seq = Array.from({ length: 900 }, () => ({ x: r1() < .5 ? 1 : r1() < .5 ? -1 : 0, jump: r1() < .4, jumpPressed: r1() < .05, down: r1() < .1, up: r1() < .1, dash: r1() < .02 }));
  const O = { acrobatics: true, lively: true, ledge: true, crouch: true, wallCling: true, grab: true };
  const A = pf({ rows: PBLOCK, o: O, steps: 900, go: i => seq[i], things: [box({ x: 100 }), box({ x: 200 })] }), B = pf({ rows: PBLOCK, o: O, steps: 900, go: i => seq[i] });
  check('the side views\' body: twirlHit and twirling asked of it every step change nothing of a run with no twirl', same(A, B, ['x', 'z', 'vx', 'vz', 'g', 'facing', 'trick', 'stun']) && A.log.every(l => !l.on && !l.tw && l.res.every(r => r === false)));
  const r2 = rng(12), mseq = Array.from({ length: 900 }, () => ({ move: [r2() * 2 - 1, r2() * 2 - 1], sprint: r2() < .3, jumpPressed: r2() < .05, crouch: r2() < .1 }));
  const MO = { acrobatics: true, lively: true, ledge: true, climbAny: true, grab: true, swim: true };
  const MA = mv({ rows: MBLOCK, o: MO, steps: 900, go: i => mseq[i], things: [slime({ x: 60 }), slime({ x: 100, y: 90 })] }), MB = mv({ rows: MBLOCK, o: MO, steps: 900, go: i => mseq[i] });
  check('the ground views\' body: the same', same(MA, MB, ['x', 'y', 'z', 'vx', 'vy', 'vz', 'g', 'facing', 'trick', 'act', 'stun']) && MA.log.every(l => !l.on && !l.tw && l.res.every(r => r === false)));
}

// --- 16. random input, every option on ---
{
  const PROWS = [...air(18), prow(a => { a[3] = '@'; fill(a, 24, 27, '#'); }), prow(a => { fill(a, 24, 27, '#'); a[12] = 'H'; }), prow(a => { fill(a, 8, 10, '#'); a[12] = 'H'; fill(a, 24, 27, '#'); }), prow(a => { a[12] = 'H'; fill(a, 30, 36, 'w'); }), prow(a => { fill(a, 16, 19, '#'); a[12] = 'H'; fill(a, 30, 36, 'w'); }), ground];
  const prun = seed => {
    const r = rng(seed), things = Array.from({ length: 14 }, (_, k) => box({ x: 40 + k * 42, z: G + (k % 3) * 14 })), viol = [];
    let ix = 0, err = null, R = null;
    try {
      R = pf({ rows: PROWS, o: { acrobatics: true, lively: true, ledge: true, crouch: true, wallCling: true, grab: true, dash: 0, airJumps: 1, wallJump: true }, steps: 2400, things,
        go: (i, h) => { if (r() < .04) ix = r() < .45 ? 1 : r() < .8 ? -1 : 0; if (r() < .004) h.knock({ x: h.x + (r() < .5 ? 8 : -8), z: h.z }, r() < .3 ? { down: true } : {}); if (r() < .01) h.twirl(); return { x: ix, jump: r() < .6, jumpPressed: r() < .04, down: r() < .06, up: r() < .08, dash: r() < .01, twirlPressed: r() < .03 }; },
        each: (i, h, R2) => {
          const l = R2.log[i], p = R2.log[i - 1];
          const held = h.climbing || h.hanging || h.climbUp || h.clinging || h.onRope || h.onBars || h.swinging || h.swimming, t = h.trick;
          if (l.on && (held || h.stun > 0 || h.downed || h.holding || h.crouching || h.rolling || h._acFlip || t === 'dive' || t === 'slide' || t === 'slam' || t === 'long')) viol.push(`step ${i}: twirling where it may not`);
          if (l.tw && p && p.tw && !(l.tw === 'jump' && p.tw !== 'jump')) viol.push(`step ${i}: twirled on two steps running`);
          if (l.tw === 'jump' && (l.on !== 'jump' || l.g || !(l.vz > 0))) viol.push(`step ${i}: a spin jump that is none`);
          if (l.on === 'jump' && (l.g || l.vz < -150 - 1e-9)) viol.push(`step ${i}: in a spin jump on the ground, or falling fast`);
          if (l.on && l.pose !== 'twirl') viol.push(`step ${i}: twirling in another pose`);
          R2.fin = h._twF > 0 ? (R2.fin || 0) + 1 : 0; if (R2.fin > 60) viol.push(`step ${i}: a last turn that does not end`);
          if (h._twF > 0 && (l.on || l.spin === undefined && !h._twNo())) viol.push(`step ${i}: a last turn with a twirl on, or one the figure is not shown`);
          if (l.tw === 'jump') R2.sjN = (R2.sjN || 0) + 1;
          if (l.tw && !l.on) viol.push(`step ${i}: twirled and not twirling`);
          if (l.res.some(Boolean) && !l.on) viol.push(`step ${i}: a hit with no twirl on`);
          if (l.tw === 'lift') { if (l.g) viol.push(`step ${i}: a lift on the ground`); if (R2.lifted) viol.push(`step ${i}: a second lift in one flight`); R2.lifted = true; }
          if (l.g || held || (l.st && l.st.some(Boolean))) R2.lifted = false;
          if (l.on) R2.onN = (R2.onN || 0) + 1; if (l.tw) R2.twN = (R2.twN || 0) + 1; if (l.tw === 'lift') R2.liftN = (R2.liftN || 0) + 1; R2.hitN = (R2.hitN || 0) + l.res.filter(Boolean).length;
        } });
    } catch (e) { err = e.stack.split('\n').slice(0, 3).join(' | '); }
    return { R, viol, err };
  };
  let twN = 0, liftN = 0, hitN = 0, sjN = 0, bad = [];
  for (const seed of [1, 2, 3, 4, 5, 6]) { const { R, viol, err } = prun(seed); if (err) bad.push(`seed ${seed}: ${err}`); else { if (R.nan) bad.push(`seed ${seed}: ${R.nan} numbers that are not`); bad.push(...viol.slice(0, 3).map(v => `seed ${seed}, ${v}`)); twN += R.twN || 0; liftN += R.liftN || 0; hitN += R.hitN || 0; sjN += R.sjN || 0; } }
  check('the side views\' body, six random runs with every option on: no error, every number a number, the rules kept', bad.length === 0 && twN > 60 && liftN > 10 && hitN > 10 && sjN > 5, bad.length ? bad.slice(0, 4).join('; ') : `${twN} twirls, ${liftN} lifts, ${sjN} spin jumps, ${hitN} hits`);
  const a = prun(3).R, b = prun(3).R;
  check('the same seed gives the same run', same(a, b, ['x', 'z', 'vx', 'vz', 'tw', 'on', 'spin']));

  const MROWS = [blank, mrow('.....aa....T......~~~~'), mrow('.....aa....T......~~~~'), mrow('..@...........bb..~~~~'), mrow('..........###.bb......'), mrow('..........###.........'), blank, blank];
  const mrun = seed => {
    const r = rng(seed), things = Array.from({ length: 16 }, (_, k) => slime({ x: 30 + (k % 8) * 36, y: 30 + Math.floor(k / 8) * 60, z: (k % 3) * 10 })), viol = [];
    let m = [0, 0], err = null, R = null;
    try {
      R = mv({ rows: MROWS, o: { acrobatics: true, lively: true, ledge: true, climbAny: true, grab: true, swim: true, glide: true, hurtAt: 1e9 }, steps: 2400, things, stomp: things,
        go: (i, h) => { if (r() < .04) { const a = r() * TAU, k = r() < .2 ? 0 : 1; m = [Math.cos(a) * k, Math.sin(a) * k]; } if (r() < .004) h.knock({ x: h.x + (r() < .5 ? 8 : -8), y: h.y }, r() < .3 ? { down: true } : {}); if (r() < .01) h.twirl(); if (r() < .003) h.dodge(); return { move: m, sprint: r() < .3, jumpPressed: r() < .04, crouch: r() < .03, divePressed: r() < .008, twirlPressed: r() < .03 }; },
        each: (i, h, R2) => {
          const l = R2.log[i], p = R2.log[i - 1], held = h.wall || h.hanging || h.swimming, t = h.trick;
          if (l.on && (held || h.action || h.gliding || h.stun > 0 || h.downed || h.inHazard || h.holding || h.crouch || h._acFl || t === 'dive' || t === 'slide' || t === 'slam' || t === 'long')) viol.push(`step ${i}: twirling where it may not`);
          if (l.tw && p && p.tw && !(l.tw === 'jump' && p.tw !== 'jump')) viol.push(`step ${i}: twirled on two steps running`);
          if (l.tw === 'jump' && (l.on !== 'jump' || l.g || !(l.vz > 0))) viol.push(`step ${i}: a spin jump that is none`);
          if (l.on === 'jump' && (l.g || l.vz < -110 - 1e-9)) viol.push(`step ${i}: in a spin jump on the ground, or falling fast`);
          if (l.on && l.pose !== 'twirl') viol.push(`step ${i}: twirling in another pose`);
          R2.fin = h._twF > 0 ? (R2.fin || 0) + 1 : 0; if (R2.fin > 24) viol.push(`step ${i}: a last turn that does not end`);
          if (h._twF > 0 && (l.on || l.spin === undefined && !h._twNo())) viol.push(`step ${i}: a last turn with a twirl on, or one the figure is not shown`);
          if (l.tw === 'jump') R2.sjN = (R2.sjN || 0) + 1;
          if (l.tw && !l.on) viol.push(`step ${i}: twirled and not twirling`);
          if (l.res.some(Boolean) && !l.on) viol.push(`step ${i}: a hit with no twirl on`);
          if (l.tw === 'lift') { if (l.g) viol.push(`step ${i}: a lift on the ground`); if (R2.lifted) viol.push(`step ${i}: a second lift in one flight`); R2.lifted = true; }
          if (l.g || held || (l.st && l.st.some(Boolean))) R2.lifted = false;
          if (l.tw) R2.twN = (R2.twN || 0) + 1; if (l.tw === 'lift') R2.liftN = (R2.liftN || 0) + 1; R2.hitN = (R2.hitN || 0) + l.res.filter(Boolean).length;
        } });
    } catch (e) { err = e.stack.split('\n').slice(0, 3).join(' | '); }
    return { R, viol, err };
  };
  twN = 0; liftN = 0; hitN = 0; sjN = 0; bad = [];
  for (const seed of [1, 2, 3, 4, 5, 6]) { const { R, viol, err } = mrun(seed); if (err) bad.push(`seed ${seed}: ${err}`); else { if (R.nan) bad.push(`seed ${seed}: ${R.nan} numbers that are not`); bad.push(...viol.slice(0, 3).map(v => `seed ${seed}, ${v}`)); twN += R.twN || 0; liftN += R.liftN || 0; hitN += R.hitN || 0; sjN += R.sjN || 0; } }
  check('the ground views\' body, six random runs with every option on: no error, every number a number, the rules kept', bad.length === 0 && twN > 60 && liftN > 10 && hitN > 10 && sjN > 5, bad.length ? bad.slice(0, 4).join('; ') : `${twN} twirls, ${liftN} lifts, ${sjN} spin jumps, ${hitN} hits`);
  const ma = mrun(3).R, mb = mrun(3).R;
  check('the same seed gives the same run', same(ma, mb, ['x', 'y', 'z', 'vx', 'vy', 'vz', 'tw', 'on', 'spin']));
}

// --- 17. the stick's turn (twirlSpin): a quick full turn of the stick asks for a twirl ---
console.log('\nThe stick\'s turn\n');
{
  // the stick round once in `secs`, from step 10, `len` out, `way` 1 or -1; then held where it ended
  const round = (secs, len = 1, way = 1, turns = 1) => i => { const n = Math.round(secs / DT), u = Math.min(Math.max(i - 10, 0), n * turns) / n, a = way * u * TAU; return { move: i < 10 ? [0, 0] : [Math.cos(a) * len, Math.sin(a) * len] }; };
  const tw = R => starts(R).map(l => l.i), spin = (o, go, steps = 200) => tw(mv({ o: Object.assign({ twirlSpin: true }, o), steps, go, view: E.VIEWS.topdown }));
  const quick = spin({}, round(.4)), plain = tw(mv({ steps: 200, go: round(.4), view: E.VIEWS.topdown }));
  check('with twirlSpin a full turn of the stick in .4 s starts a twirl, as it comes round', quick.length === 1 && quick[0] > 10 + 40 && quick[0] <= 10 + 48 + 2, `started at step ${quick.join(' ')}; the turn ends at ${10 + 48}`);
  check('without the option the same turn is no twirl', plain.length === 0, plain.join(' '));
  check('the other way round too', spin({}, round(.4, 1, -1)).length === 1);
  check('a slow turn is none: the turns of the last .55 s are what count', spin({}, round(1.2), 300).length === 0);
  check('nor one that stays near the middle (under seven tenths out)', spin({}, round(.4, .6)).length === 0);
  const back = i => { const u = Math.min(Math.max(i - 10, 0), 48) / 48, a = (u < .5 ? u : 1 - u) * TAU * 1.6; return { move: i < 10 ? [0, 0] : [Math.cos(a), Math.sin(a)] }; };
  check('a turn most of the way and back again is none: a turn back takes off what it had', spin({}, back).length === 0);
  const through = i => { const k = i - 10, arc = Math.floor(k / 20), u = Math.min(k % 20, 16) / 16, a = (Math.min(arc, 2) + (arc > 2 ? 1 : u)) * TAU / 3; return { move: k < 0 || (arc < 3 && k % 20 >= 17) ? [0, 0] : [Math.cos(a), Math.sin(a)] }; };   // (three thirds of a turn, the stick back in the middle between them)
  check('nor one that passes the middle on its way: the count starts over there', spin({}, through, 120).length === 0);
  const eight = i => { const k = Math.min(Math.max(Math.floor((i - 10) / 5), 0), 8) % 8, a = k * TAU / 8, x = Math.round(Math.cos(a)), y = Math.round(Math.sin(a)), l = Math.hypot(x, y) || 1; return { move: i < 10 ? [0, 0] : [x / l, y / l] }; };
  check('the keys\' eight ways, gone round as quickly, make one', spin({}, eight).length === 1);
  check('twirlSpinTime: the turn must come within it', spin({ twirlSpinTime: .3 }, round(.4)).length === 0 && spin({ twirlSpinTime: .3 }, round(.25)).length === 1);
  check('twirlSpinRim: how far out the stick must stay', spin({ twirlSpinRim: .5 }, round(.4, .6)).length === 1);
  const two = spin({}, round(.4, 1, 1, 3), 300);
  check('the stick kept going round twirls again only once the first is over', two.length >= 2 && two[1] - two[0] >= GAP, two.join(' '));
  const viaInput = tw(mv({ o: { twirlSpin: true }, steps: 200, input: mInput(i => round(.4)(i), { jump: 1, crouch: 1, sprint: 1 }), view: E.VIEWS.topdown }));
  check('read from an input\'s move() as from an intent\'s move, with no twirl action bound', viaInput.length === 1, viaInput.join(' '));
  const R = mv({ o: { twirlSpin: true, lively: true, acrobatics: true }, steps: 400, go: round(.4, 1, 1, 6), view: E.VIEWS.topdown });
  check('and a body turning its stick round and round goes on with every number a number', R.nan === 0 && starts(R).length >= 2);
  // the side views' body: its intents have no stick, so the turn is its left and right, up and down
  const side = (o, secs = .4) => tw(pf({ o, steps: 200, go: i => { const m = round(secs)(i).move; return { ix: Math.round(m[0]), down: m[1] > .5, up: m[1] < -.5 }; } }));
  check('the side views\' body twirls on the turn too, by its left and right, up and down', side({ twirlSpin: true }).length === 1 && side({}).length === 0, `${side({ twirlSpin: true }).join(' ')} | ${side({}).join(' ')}`);
  const pin = f => { const st = { i: 0, used: -99 }; return { st, map: { jump: 1, dash: 0 }, move: () => f(st.i).move, down: () => false, pressed: () => false, buffered: () => false, consume() {} }; };
  const sideIn = tw(pf({ o: { twirlSpin: true }, steps: 200, input: pin(round(.4)) }));
  check('and by an input\'s stick', sideIn.length === 1, sideIn.join(' '));
}

check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\n${problems.length} problem${problems.length > 1 ? 's' : ''}:\n  ` + problems.join('\n  ') + '\n' : '\nall the twirl checks pass\n');
process.exit(problems.length ? 1 : 0);
