// The stomp suite (engine/my-3d2dge.js, sections 16e and 17k: stomp on E.Platformer and on E.Mover): a body that comes
// down on a thing's top and springs off it, each case scripted with no browser, at the engine's own 120 steps a second.
//   The side views' body (E.Platformer):
//   1. the stomp: a fall onto a thing: true on one step, sprung to a jump's height over the thing's top with the
//      button held, a short hop with it let go; the thing is the game's and is not touched
//   2. what is no stomp: rising through it, on the ground, at its side, clear of it, a carried thing
//   3. fast and slow: a long fall at 120 and at 60 steps a second; a thin thing; the reach and the band
//   4. a jump off the head: pressed just after, pressed too late, pressed just before (an Input's buffer); its jumps in
//      the air are its own again
//   5. the count: three in a row, and its end on the ground; two things on one step
//   6. with acrobatics: out of a slam it is 'slam' and higher; a jump off the head is the chain's next (a double, a
//      triple at a run); a dive does not stomp
//   7. what stops it: a hit, thrown down, a ladder, a ledge, water, carried
//   8. a thing that moves: one rising under a rising body; one falling away faster than the body falls
//   9. its numbers: { bounce }, stompBounce, { bounce: 0 }, { reach }, { band }
//  10. the figure: spring in the rig's state for a moment, every joint a number, the knees up and the arms wide
//   The ground views' body (E.Mover):
//  11. the stomp: a fall onto a thing: true on one step, sprung to .8 of a jump over its top
//  12. what is no stomp: walking into it, rising through it, clear of it, a carried thing
//  13. the fall is forgotten: a long fall onto a thing does not hurt where the same fall onto the ground does
//  14. a jump off the head: pressed just before, just after, too late; no hop down and no leap is played for it; with
//      acrobatics the chain's next (a double, a triple at a run); an Input drives it as an intent does
//  15. out of a slam; a glide closes
//  16. what stops it: on the ground, a hit, thrown down, a wall it climbs, a ledge, water, a dive, carried
//  17. the count, two things on one step, a thing that moves, its numbers
//  18. the figure: spring in the rig's state, every joint a number, drawn in every view
//   Both:
//  19. a body that never stomps something goes as it did: the same run with and without the calls
//  20. random input among many things, with every option on: no error, no number that isn't one, the rules kept; the
//      same seed gives the same run
// Usage: node tools/moves/stomp.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const first = (R, f) => R.log.find(f), span = (R, f) => R.log.filter(f), last = R => R.log[R.log.length - 1];
const hits = R => span(R, l => l.res.some(Boolean));
/** a drawing surface that keeps each rectangle it is given */
const pen = (extra = {}) => { const calls = []; return new Proxy(Object.assign({ globalAlpha: 1, fillStyle: '', _info: false, _cover: false, _c: null, fillRect(x, y, w, h) { calls.push({ x, y, w, h, c: this.fillStyle, a: this.globalAlpha }); } }, extra), { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : () => {}, set: (t, k, v) => { t[k] = v; return true; } }); };
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------------------------------------------------------------------------------------------------------------
// the side views' body
// ---------------------------------------------------------------------------------------------------------------
const PT = { 1: { style: 'stone' }, 2: { kind: 'water' }, 11: { kind: 'ladder' } }, PL = { '#': 1, w: 2, H: 11, '@': 'hero' };
const W = 40, T = 16, G = 16, HERO = { w: 9, h: 28, run: 95, jump: 300 };   // G: the floor's top
const prow = f => { const a = Array(W).fill(' '); f(a); return a.join(''); }, air = n => Array(n).fill(' '.repeat(W)), ground = '#'.repeat(W), fill = (a, from, to, ch) => { for (let i = from; i <= to; i++) a[i] = ch; };
const FLAT = [...air(30), prow(a => { a[20] = '@'; }), ground];   // the hero's place: x 328
const PBLOCK = [...air(25), prow(a => { a[6] = '@'; }), ...Array(5).fill(prow(a => fill(a, 10, 15, '#'))), ground];   // a block 5 tall at columns 10 to 15
const PLADDER = [...air(22), ...Array(8).fill(prow(a => { a[6] = 'H'; })), prow(a => { a[6] = 'H'; a[5] = '@'; }), ground];
const PPOOL = [...air(26), prow(a => { a[18] = '@'; }), '#'.repeat(5) + ' '.repeat(10) + '#'.repeat(W - 15), ...Array(3).fill('#'.repeat(5) + 'w'.repeat(10) + '#'.repeat(W - 15)), ground];   // a pool from x 80 to 240
const X0 = 328, box = (o = {}) => Object.assign({ x: X0, z: G, w: 12, h: 12 }, o), TOP = G + 12;
const APEX = 300 * 300 / 1600;   // a jump's height: 56.25

/** run a script on the side views' body. at: [x, z] where it starts (in the air unless z is the floor's); go(i, hero,
 *  R) gives step i's intent; things: what it may stomp (each is offered every step until stomped, unless keep is set;
 *  with queue only the first one left is offered); each(i, hero, R, rs) reads the step. R.log has every step: res
 *  holds stomp's answers */
function pf({ rows = FLAT, o = {}, at, go, things = [], steps, each, dt = DT, keep = false, queue = false, opt, rigged = true, move }) {
  const map = new E.PlatformMap({ rows, legend: PL, types: PT }), sp = map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at ? at[0] : sp.x, z: at ? at[1] : sp.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const R = { hero, rig, map, things, log: [], nan: 0, lastHit: -9, err: null }, live = things.slice();
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(dt, map, c);
    if (move) move(i, R);
    const vz0 = hero.vz, z0 = hero.z, early = hero.stomped, res = [];
    for (const t of (queue ? live.slice(0, 1) : live.slice())) { const r = hero.stomp(t, opt); res.push(r); if (r) { R.lastHit = i; if (!keep) live.splice(live.indexOf(t), 1); } }
    const rs = hero.rigState(); if (rigged) { rig.update(dt, rs); for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++; }
    if (![hero.x, hero.z, hero.vx, hero.vz, hero.stun].every(Number.isFinite)) R.nan++;
    R.log.push({ i, x: hero.x, z: hero.z, vx: hero.vx, vz: hero.vz, vz0, z0, g: hero.onGround, res, st: hero.stomped, early, n: hero.stompN, jumped: hero.jumped, trick: hero.trick || null, jumpN: hero.jumpN || 0, stun: hero.stun, spring: rs.spring });
    if (each) each(i, hero, R, rs);
  }
  return R;
}
const peakOver = (R, from, top = TOP) => Math.max(...R.log.slice(from).map(l => l.z)) - top;
const held = () => ({ jump: true });

console.log('\nStomps (engine/my-3d2dge.js, sections 16e and 17k)\n\nThe side views\' body\n');

// --- 1. the stomp ---
{
  const t = box(), before = JSON.stringify(t), R = pf({ at: [X0, G + 70], go: held, things: [t], steps: 400 }), h = hits(R), s = h[0];
  check('a fall onto a thing is a stomp: true on one step, and only then', h.length === 1 && s.res[0] === 'stomp' && s.st === 'stomp' && !R.log[s.i - 1].st && R.log[s.i + 1].st === false && R.log[s.i + 1].early === false, s && `step ${s.i}`);
  check('on that step it is in the air over the thing, thrown up, and has not jumped', !!s && !s.g && s.vz0 < 0 && s.vz > 295 && s.vz < 310 && !s.jumped && s.z >= TOP - 3 && s.z <= TOP + 1 && s.z === s.z0, s && `feet ${f2(s.z - TOP)} from the top, speed ${f1(s.vz0)} to ${f1(s.vz)}`);
  const pk = peakOver(R, s.i);
  check('with the button held it rises as high over the thing\'s top as a jump takes it', near(pk, APEX, 1.6), `${f1(pk)} over the top (a jump: ${f1(APEX)})`);
  check('stompN counts it, until it stands again', s.n === 1 && R.log[s.i + 20].n === 1 && last(R).g && last(R).n === 0);
  check('the thing is the game\'s: not a number of it is touched', JSON.stringify(t) === before);
  const L = pf({ at: [X0, G + 70], things: [box()], steps: 400 }), ls = hits(L)[0], lp = peakOver(L, ls.i);
  check('with the button let go it is a short hop: the jump\'s own cut', hits(L).length === 1 && lp > 6 && lp < 16, `${f1(lp)} over the top`);
  const phases = [70, 70.4, 71.3, 72.6, 73.9].map(z => { const P = pf({ at: [X0, G + z], go: held, things: [box()], steps: 400, rigged: false }); return peakOver(P, hits(P)[0].i); });
  check('wherever in its step it meets the top, it rises as high (it is not moved: it springs the harder for what it sank)', Math.max(...phases) - Math.min(...phases) < .1, phases.map(f2).join(', '));
  const N = pf({ at: [X0, G + 70], go: held, steps: 400 }), nn = N.hero;
  check('a body that stomps nothing is never stomped: false, 0', nn.stomped === false && nn.stompN === 0 && N.log.every(l => l.st === false && l.n === 0 && l.spring === undefined));
  check('stomp(nothing) and stomp(itself) are false', nn.stomp(null) === false && nn.stomp(undefined) === false && nn.stomp(nn) === false);
}

// --- 2. what is no stomp ---
{
  const up = pf({ go: i => ({ jump: i >= 5, jumpPressed: i === 5 }), things: [box({ z: G + 30 })], steps: 300 }), h = hits(up), apex = first(up, l => l.i > 5 && l.vz <= 0);
  check('rising through a thing is no stomp; coming down on it is', h.length === 1 && !!apex && apex.z > G + 50 && h[0].i > apex.i && h[0].vz0 < 0 && up.log.slice(0, apex.i).every(l => !l.res[0]), h[0] && `rose to ${f1(apex.z - G)} at step ${apex.i}, stomped at ${h[0].i}`);
  const stand = pf({ go: i => ({ x: i > 30 ? 1 : 0 }), things: [box({ x: X0 + 30 })], steps: 200, keep: true });
  check('standing in a thing and walking through it are no stomp', hits(stand).length === 0 && last(stand).x > X0 + 60);
  const side = pf({ at: [X0 + 9, TOP - 9], things: [box()], steps: 120, keep: true });
  check('falling past its side, feet under its top, is no stomp', hits(side).length === 0 && last(side).g);
  const clear = pf({ at: [X0 + 12, G + 60], things: [box()], steps: 200, keep: true }), edge = pf({ at: [X0 + 11, G + 60], things: [box()], steps: 200 });
  check('clear of it by a hair it falls past; on its edge by a hair it stomps', hits(clear).length === 0 && last(clear).g && hits(edge).length === 1);
  const carried = box({ heldBy: {} }), C = pf({ at: [X0, G + 60], things: [carried], steps: 200, keep: true });
  check('a thing that is carried is not stomped', hits(C).length === 0);
}

// --- 3. fast and slow ---
{
  for (const hz of [120, 60]) {
    const R = pf({ at: [X0, G + 420.5], go: held, things: [box()], steps: 6 * hz, dt: 1 / hz, rigged: false }), h = hits(R), s = h[0];
    check(`a long fall at ${hz} steps a second: stomped once, at its fastest`, h.length === 1 && s.vz0 === -330 && near(peakOver(R, s.i), APEX, 3), s && `step ${s.i}, ${f2(TOP - s.z)} under the top, then ${f1(peakOver(R, s.i))} over it`);
  }
  const thin = pf({ at: [X0, G + 200], go: held, things: [box({ z: G + 40, h: 3 })], steps: 300 }), th = hits(thin);
  check('a thin thing in the air is stomped on the way down, not fallen through', th.length === 1 && th[0].z > G + 30, th[0] && `at ${f1(th[0].z - G)}`);
  const slow = pf({ at: [X0 + 10, TOP - 4], things: [box()], steps: 60, keep: true });
  check('a slow fall onto its shoulder, feet in the top half of it, stomps', hits(slow).length >= 1 && hits(slow)[0].i <= 2);
}

// --- 4. a jump off the head ---
{
  const base = pf({ at: [X0, G + 70], things: [box()], steps: 200 }), s = hits(base)[0].i;
  const jumpAt = k => pf({ at: [X0, G + 70], go: i => ({ jump: i >= s + k, jumpPressed: i === s + k }), things: [box()], steps: 300 });
  const J1 = jumpAt(1), j1 = first(J1, l => l.jumped);
  check('a jump pressed the step after is a jump off the head', !!j1 && j1.i === s + 1 && j1.vz === 300 && near(Math.max(...J1.log.map(l => l.z)) - j1.z, APEX, 2), j1 && `step ${j1.i} (the stomp: ${s})`);
  const J10 = jumpAt(10), J12 = jumpAt(12);
  check('it has its coyote time to press it, and no longer', !!first(J10, l => l.jumped) && !first(J12, l => l.jumped));
  // an Input: a press a moment before the feet land is kept
  const input = f => { const st = { i: 0, used: -99 }; return { st, move: () => [0, 0], map: { jump: 1, dash: 0 }, down: a => !!f(st.i)[a], buffered: (a, t) => { for (let k = st.i; k > st.used && k >= 0 && (st.i - k) * DT <= t; k--) if (f(k)[a] && !f(k - 1)[a]) return true; return false; }, consume: () => { st.used = st.i; } }; };
  const I = input(i => i >= s - 5 ? { jump: true } : {}), B = pf({ at: [X0, G + 70], go: i => { I.st.i = i; return I; }, things: [box()], steps: 300 }), b = first(B, l => l.jumped);
  check('with an Input, a jump pressed just before it lands is a jump off the head', hits(B).length === 1 && !!b && b.i === hits(B)[0].i + 1, b && `pressed at ${s - 5}, stomped at ${hits(B)[0].i}, jumped at ${b.i}`);
  const A = press => pf({ o: { airJumps: 1 }, go: i => ({ jump: true, jumpPressed: press.includes(i) }), things: [box({ z: G + 30 })], steps: 400 });
  const a0 = A([5, 30]), sa = hits(a0)[0].i, a1 = A([5, 30, sa + 30, sa + 45]), aj = span(a1, l => l.jumped).map(l => l.i);
  check('its jumps in the air are its own again after a stomp: the one it has, and no more', span(a0, l => l.jumped).length === 2 && sa > 30 && aj.join() === [5, 30, sa + 30].join() && !a1.log[sa + 45].g, `it jumped at ${aj.join(', ')} with a stomp at ${sa}`);
}

// --- 5. the count ---
{
  const R = pf({ at: [X0, G + 70], go: held, things: [box(), box(), box()], queue: true, steps: 900 }), h = hits(R), land = first(R, l => l.i > (h[2] ? h[2].i : 0) && l.g);
  check('three in a row: stompN goes 1, 2, 3', h.length === 3 && h.map(l => l.n).join() === '1,2,3' && span(R, l => l.st).length === 3, h.map(l => `step ${l.i}`).join(', '));
  check('the count stands on the step it lands and is over the step after', !!land && land.n === 3 && R.log[land.i + 1].n === 0 && last(R).n === 0);
  const two = pf({ at: [X0, G + 70], go: held, things: [box({ x: X0 - 5 }), box({ x: X0 + 5 })], steps: 300 }), t = hits(two);
  check('two things under its feet on one step are both stomped, with one spring', t.length === 1 && t[0].res.join() === 'stomp,stomp' && t[0].n === 2 && t[0].vz < 310 && near(peakOver(two, t[0].i), APEX, 1.6));
}

// --- 6. with acrobatics ---
{
  const S = pf({ at: [X0, G + 120], o: { acrobatics: true }, go: i => ({ jump: true, down: i >= 12 && i < 16 }), things: [box()], steps: 400 }), s = hits(S)[0], was = s && S.log[s.i - 1];
  check('out of a slam it is \'slam\': a fifth higher, the slam over, no landing', !!s && s.res[0] === 'slam' && s.st === 'slam' && was.trick === 'slam' && s.trick === null && s.vz > 355 && s.vz < 372 && near(peakOver(S, s.i), 360 * 360 / 1600, 2) && !S.log.some(l => l.i <= s.i + 5 && S.hero.slammed), s && `speed ${f1(s.vz0)} to ${f1(s.vz)}, ${f1(peakOver(S, s.i))} over the top`);
  const slab = () => box({ x: X0 + 150, w: 600 });
  const C = pf({ at: [X0 - 100, G + 70], o: { acrobatics: true }, go: (i, h, R) => ({ x: 1, jump: true, jumpPressed: R.lastHit === i - 1 }), things: [slab()], keep: true, steps: 420 }), c = hits(C), j = span(C, l => l.jumped);
  check('a jump pressed on the head is the chain\'s next: a double, then at a run a triple', c.length >= 2 && j.length >= 2 && j[0].i === c[0].i + 1 && j[0].trick === 'double' && j[0].jumpN === 2 && near(j[0].vz, 345, .01) && j[1].trick === 'triple' && j[1].jumpN === 3 && near(j[1].vz, 396, .01), j.slice(0, 3).map(l => `${l.trick} at ${l.i}`).join(', '));
  check('and the count goes on through the chain', c.slice(0, 3).map(l => l.n).join() === '1,2,3');
  const P = pf({ at: [X0, G + 70], o: { acrobatics: { chain: false } }, go: (i, h, R) => ({ jump: true, jumpPressed: R.lastHit === i - 1 }), things: [box()], steps: 300 }), pj = first(P, l => l.jumped);
  check('without the chain it is a jump as ever', !!pj && pj.trick === null && pj.vz === 300 && pj.jumpN === 1);
  const D = pf({ at: [X0 - 40, G + 60], o: { acrobatics: true }, go: i => ({ x: 1, dash: i === 3 }), things: [slab()], keep: true, steps: 200 }), dv = span(D, l => l.trick === 'dive');
  check('a dive is head first: it does not stomp', dv.length > 10 && hits(D).length === 0 && last(D).g);
}

// --- 7. what stops it ---
{
  // a thing right under its feet, and a fall: would it stomp?
  const would = h => { const vz = h.vz, keep = [h.stomped, h.stompN, h._smT, h._coy, h._cut, h._airJ, h.onGround, h._smF]; h.vz = -60; const r = h.stomp({ x: h.x, z: h.z - 10, w: 12, h: 10 }, { bounce: 0 }); h.vz = vz; if (r) [h.stomped, h.stompN, h._smT, h._coy, h._cut, h._airJ, h.onGround, h._smF] = keep; return r; };
  const tally = (R, flag) => { const on = span(R, l => l[flag]); return { n: on.length, bad: on.filter(l => l.w).length }; };
  const run = (cfg, flag, f) => pf(Object.assign({ steps: 400, rigged: false, each: (i, h, R) => { const l = R.log[i]; l[flag] = !!f(h, l); l.w = would(h); } }, cfg));
  const free = run({ at: [X0, G + 200] }, 'air', h => !h.onGround), fr = span(free, l => l.air);
  check('falling free, a thing under its feet is stomped (the check the rest go by)', fr.length > 20 && fr.every(l => l.w === 'stomp'));
  const cases = [
    ['on the ground', run({ steps: 60 }, 'on', h => h.onGround), 'on'],
    ['flinching from a hit, in the air', run({ at: [X0, G + 300], go: (i, h) => { if (i === 10) h.knock({ x: h.x + 10, z: h.z }); } }, 'on', h => h.stun > 0 && !h.onGround), 'on'],
    ['thrown down by a hard hit', run({ at: [X0, G + 300], go: (i, h) => { if (i === 10) h.knock({ x: h.x + 10, z: h.z }, { down: true }); } }, 'on', h => h.downed), 'on'],
    ['on a ladder', run({ rows: PLADDER, go: i => ({ x: i < 30 ? 1 : 0, up: i >= 30 && i < 200 }) }, 'on', h => h.climbing), 'on'],
    ['hanging from a ledge', run({ rows: PBLOCK, o: { ledge: true }, go: i => ({ x: i > 100 ? 1 : 0, jump: i >= 130 && i < 200, jumpPressed: i === 130 }) }, 'on', h => !!h.hanging), 'on'],
    ['in the water', run({ rows: PPOOL, go: i => ({ x: i < 150 ? -1 : 0 }) }, 'on', h => h.swimming), 'on']
  ];
  for (const [name, R, flag] of cases) { const t = tally(R, flag); check(`${name} it does not stomp`, t.n > 5 && t.bad === 0, `${t.n} steps`); }
  const K = cases[1][1], after = first(K, l => l.i > 10 && !l.on && !l.g);
  check('the flinch over and still in the air, it stomps again', !!after && after.w === 'stomp');
  const map = new E.PlatformMap({ rows: FLAT, legend: PL, types: PT }), a = new E.Platformer(Object.assign({ x: X0, z: G + 60 }, HERO)); a.update(DT, map, {}); a.update(DT, map, {});
  const ok = would(a); a.heldBy = {}; const no = would(a);
  check('carried, it does not stomp', ok === 'stomp' && no === false);
}

// --- 8. a thing that moves ---
{
  const t = box({ vz: 0 }), R = pf({ go: i => ({ jump: i >= 5, jumpPressed: i === 5 }), things: [t], steps: 200, move: i => { if (i === 0) t.z = G - 12; if (i >= 13) { t.vz = 260; t.z += 260 * DT; } } }), h = hits(R), s = h[0];
  check('a thing rising under a rising body is stomped: what counts is how they close', h.length === 1 && s.vz0 > 0 && s.vz > 540, s && `the body rising at ${f1(s.vz0)}, the thing at 260: sprung at ${f1(s.vz)}`);
  const map = new E.PlatformMap({ rows: FLAT, legend: PL, types: PT }), a = new E.Platformer(Object.assign({ x: X0, z: G + 300 }, HERO)); for (let i = 0; i < 80; i++) a.update(DT, map, {});
  const fall = a.vz, away = a.stomp({ x: a.x, z: a.z - 10, w: 12, h: 10, vz: -400 }), still = a.stomp({ x: a.x, z: a.z - 10, w: 12, h: 10 });
  check('a thing falling away faster than the body falls is not stomped', fall === -330 && away === false && still === 'stomp');
}

// --- 9. its numbers ---
{
  const one = (cfg = {}, at = [X0, G + 70]) => { const R = pf(Object.assign({ at, go: held, things: [box()], steps: 300, rigged: false }, cfg)); return { R, s: hits(R)[0] }; };
  const half = one({ opt: { bounce: .5 } }), big = one({ o: { stompBounce: 1.5 } }), over = one({ o: { stompBounce: 1.5 }, opt: { bounce: .5 } });
  check('{ bounce } is the share of its jump speed it springs with; stompBounce sets it for good; the call\'s wins', !!half.s && near(half.s.vz, 150, 12) && near(peakOver(half.R, half.s.i), 150 * 150 / 1600, 1) && near(peakOver(big.R, big.s.i), 450 * 450 / 1600, 3) && near(peakOver(over.R, over.s.i), 150 * 150 / 1600, 1), `${f1(peakOver(half.R, half.s.i))}, ${f1(peakOver(big.R, big.s.i))}`);
  const none = one({ opt: { bounce: 0 } });
  check('{ bounce: 0 }: stomped, counted, and it falls on with no spring', !!none.s && none.s.st === 'stomp' && none.s.n >= 1 && none.s.vz === 0 && none.s.spring === undefined && last(none.R).g);
  const far = one({ opt: { reach: 6 } }, [X0 + 15, G + 70]), farNo = one({}, [X0 + 15, G + 70]);
  check('{ reach } lands it on a thing from further off its sides', !!far.s && !farNo.s);
  const tall = () => [box({ h: 30 })], deep = one({ opt: { band: 20 }, things: tall() }, [X0 + 9, G + 15]), deepNo = one({ things: tall(), keep: true }, [X0 + 9, G + 15]);
  check('{ band } takes it with its feet further under the top', !!deep.s && !deepNo.s);
}

// --- 10. the figure ---
{
  const twin = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }); let J8 = null, T8 = null;
  const R = pf({ at: [X0, G + 70], go: held, things: [box()], steps: 300, each: (i, h, R2, rs) => { const plain = Object.assign({}, rs); delete plain.spring; twin.update(DT, plain); if (R2.lastHit >= 0 && i === R2.lastHit + 8) { J8 = JSON.parse(JSON.stringify(R2.rig.J)); T8 = JSON.parse(JSON.stringify(twin.J)); } } });
  const s = hits(R)[0], sp = span(R, l => l.spring !== undefined);
  check('the rig\'s state says spring for a moment after the stomp: full, then easing out', sp.length > 30 && sp.length < 45 && sp[0].i === s.i && sp[0].spring === 1 && sp[sp.length - 1].spring < .1 && sp.every((l, k) => !k || l.spring <= sp[k - 1].spring) && sp[sp.length - 1].i === s.i + sp.length - 1, `${sp.length} steps`);
  check('every joint is a number throughout', R.nan === 0);
  const low = (J, a, c) => Math.min(J[a][2], J[c][2]), knees = low(J8, 'kneeL', 'kneeR') - low(T8, 'kneeL', 'kneeR'), feet = low(J8, 'footL', 'footR') - low(T8, 'footL', 'footR'), wide = Math.abs(J8.handR[1] - J8.handL[1]) - Math.abs(T8.handR[1] - T8.handL[1]);
  check('springing, both its knees are snatched up level and its arms flung wide', !!J8 && knees > 2 && feet > 1.5 && Math.abs(J8.kneeL[2] - J8.kneeR[2]) < 1.5 && wide > 4, J8 && `its lower knee ${f1(knees)} higher, its lower foot ${f1(feet)} higher, its hands ${f1(wide)} wider apart`);
  const end = Object.keys(R.rig.J).every(k => R.rig.J[k].every((v, j) => near(v, twin.J[k][j], 1e-6)));
  check('and the spring over, it is posed as a body that never sprang', end);
  let err = null; const g = pen(); try { R.rig.update(DT, Object.assign(R.hero.rigState(), { spring: 1, air: true })); R.rig.draw(g, 40, 60, E.VIEWS.side); } catch (e) { err = e.message; }
  check('it draws in the side view', !err && g.calls.length > 20, err);
  const C = pf({ at: [X0, G + 70], o: { acrobatics: true }, go: (i, h, R2) => ({ jump: true, jumpPressed: R2.lastHit === i - 1 }), things: [box()], steps: 200 }), cs = hits(C)[0];
  check('a trick has its own pose: no spring while one is on', C.log[cs.i].spring === 1 && C.log[cs.i + 1].trick === 'double' && C.log[cs.i + 1].spring === undefined && C.log[cs.i + 5].spring === undefined);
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
const MPOND = [blank, mrow('.....~~~~~~~~~~'), mrow('.....~~~~~~~~~~'), mrow('..@..~~~~~~~~~~'), mrow('.....~~~~~~~~~~'), mrow('.....~~~~~~~~~~'), blank];   // water from x 80 to 240
const MX = 200, MY = 56, slime = (o = {}) => Object.assign({ x: MX, y: MY, r: 6, h: 14 }, o), MTOP = 14, MJ = 220, MG = 700;
const MAPEX = MJ * MJ / (2 * MG), MSPRING = (MJ * .8) * (MJ * .8) / (2 * MG);   // a jump's height (34.6); a stomp's (22.1)

/** the same, on the ground views' body. at: [x, y, z] */
function mv({ rows = OPEN, o = {}, at, go, things = [], steps, each, dt = DT, keep = false, queue = false, opt, rigged = true, move, view }) {
  const map = new E.TileMap({ rows, legend: ML, types: MT }), sp = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 56 };
  const hero = new E.Mover(Object.assign({ x: sp.x, y: sp.y, r: 5 }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  if (at) { hero.x = at[0]; hero.y = at[1]; hero.z = at[2]; hero.onGround = at[2] === 0; hero._peak = at[2]; }
  const R = { hero, rig, map, things, log: [], nan: 0, lastHit: -9, acts: [] }, live = things.slice();
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(dt, map, c, view);
    if (move) move(i, R);
    const vz0 = hero.vz, z0 = hero.z, early = hero.stomped, res = [];
    for (const t of (queue ? live.slice(0, 1) : live.slice())) { const r = hero.stomp(t, opt); res.push(r); if (r) { R.lastHit = i; if (!keep) live.splice(live.indexOf(t), 1); } }
    const rs = hero.rigState(); if (rigged) { rig.update(dt, rs); for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.stun, hero.facing].every(Number.isFinite)) R.nan++;
    const a = hero.action ? hero.action.name : null; if (a && R.acts[R.acts.length - 1] !== a) R.acts.push(a);
    R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, v: Math.hypot(hero.vx, hero.vy), vz: hero.vz, vz0, z0, g: hero.onGround, res, st: hero.stomped, early, n: hero.stompN, trick: hero.trick || null, jumpN: hero.jumpN || 0, act: a, glide: !!hero.gliding, hurt: hero.hurt, fell: hero.fell, stun: hero.stun, spring: rs.spring });
    if (each) each(i, hero, R, rs);
  }
  return R;
}
const mPeak = (R, from, top = MTOP) => Math.max(...R.log.slice(from).map(l => l.z)) - top;

console.log('\nThe ground views\' body\n');

// --- 11. the stomp ---
{
  const t = slime(), before = JSON.stringify(t), R = mv({ at: [MX, MY, 60], things: [t], steps: 400 }), h = hits(R), s = h[0];
  check('a fall onto a thing is a stomp: true on one step, and only then', h.length === 1 && s.res[0] === 'stomp' && s.st === 'stomp' && R.log[s.i + 1].st === false && R.log[s.i + 1].early === false, s && `step ${s.i}`);
  check('on that step it is in the air over the thing, thrown up, where it was', !!s && !s.g && s.vz0 < 0 && s.vz > 170 && s.vz < 190 && s.z === s.z0 && s.z <= MTOP + 1 && s.z > MTOP - 4, s && `feet ${f2(s.z - MTOP)} from the top, speed ${f1(s.vz0)} to ${f1(s.vz)}`);
  const pk = mPeak(R, s.i);
  check('it rises as high over the thing\'s top as .8 of its jump speed takes it', near(pk, MSPRING, 1), `${f1(pk)} over the top (${f1(MSPRING)})`);
  check('stompN counts it, until it stands again; nothing hurt, no trick, no action', s.n === 1 && last(R).g && last(R).n === 0 && !R.log.some(l => l.hurt || l.trick || l.act));
  check('the thing is the game\'s: not a number of it is touched', JSON.stringify(t) === before);
  const phases = [60, 60.4, 61.7, 62.9, 150].map(z => { const P = mv({ at: [MX, MY, z], o: { hurtAt: 1e9 }, things: [slime()], steps: 500, rigged: false }); return mPeak(P, hits(P)[0].i); });
  check('wherever in its step it meets the top, it rises as high', Math.max(...phases) - Math.min(...phases) < .12, phases.map(f2).join(', '));
  const N = mv({ at: [MX, MY, 60], steps: 300 }), nn = N.hero;
  check('a body that stomps nothing is never stomped: false, 0', nn.stomped === false && nn.stompN === 0 && N.log.every(l => l.st === false && l.n === 0 && l.spring === undefined));
  check('stomp(nothing) and stomp(itself) are false', nn.stomp(null) === false && nn.stomp(undefined) === false && nn.stomp(nn) === false);
  const bare = mv({ at: [MX, MY, 60], things: [{ x: MX, y: MY }], steps: 300 }), bs = hits(bare)[0];
  check('a thing with no size given is 5 round and 16 high', !!bs && near(bs.z, 16, 3));
}

// --- 12. what is no stomp ---
{
  const walk = mv({ at: [MX - 60, MY, 0], go: () => ({ move: [1, 0] }), things: [slime()], keep: true, steps: 240 });
  check('walking into a thing and through it is no stomp', hits(walk).length === 0 && last(walk).x > MX + 30);
  const up = mv({ at: [MX, MY, 0], go: i => ({ jumpPressed: i === 5 }), things: [slime({ z: 12, h: 10 })], steps: 300 }), h = hits(up), apex = first(up, l => l.i > 5 && l.vz <= 0);
  check('rising through a thing is no stomp; coming down on it is', h.length === 1 && !!apex && h[0].i > apex.i && h[0].vz0 < 0 && apex.z > 30 && up.log.slice(0, apex.i).every(l => !l.res[0]), h[0] && `rose to ${f1(apex.z)} at step ${apex.i}, stomped at ${h[0].i}`);
  const clear = mv({ at: [MX + 12, MY, 60], things: [slime()], keep: true, steps: 200 }), edge = mv({ at: [MX + 11.5, MY, 60], things: [slime()], steps: 200 }), diag = mv({ at: [MX + 8, MY + 8, 60], things: [slime()], steps: 200 }), diagNo = mv({ at: [MX + 9, MY + 9, 60], things: [slime()], keep: true, steps: 200 });
  check('clear of it by a hair it falls past; on its edge by a hair it stomps, from any side', hits(clear).length === 0 && last(clear).g && hits(edge).length === 1 && hits(diag).length === 1 && hits(diagNo).length === 0);
  const C = mv({ at: [MX, MY, 60], things: [slime({ heldBy: {} })], keep: true, steps: 200 });
  check('a thing that is carried is not stomped', hits(C).length === 0);
}

// --- 13. the fall is forgotten ---
{
  const A = mv({ at: [MX, MY, 200], things: [slime()], steps: 500 }), B = mv({ at: [MX, MY, 200], steps: 500 }), s = hits(A)[0], la = first(A, l => l.i > s.i && l.g), lb = first(B, l => l.g);
  check('a long fall onto the ground hurts', !!lb && lb.hurt === true && lb.fell > 190, lb && `fell ${f1(lb.fell)}`);
  check('the same fall onto a thing does not: the fall is measured from the stomp', !!la && !A.log.some(l => l.hurt) && la.fell < 45 && la.fell > 25, la && `fell ${f1(la.fell)}`);
}

// --- 14. a jump off the head ---
{
  const base = mv({ at: [MX, MY, 60], things: [slime()], steps: 300 }), s = hits(base)[0].i;
  const jumpAt = (k, o = {}) => mv({ at: [MX, MY, 60], o, go: i => ({ jumpPressed: i === s + k }), things: [slime()], steps: 400 });
  const B = jumpAt(-3), b = B.log[s + 1];
  check('a jump pressed just before it lands is a jump off the head', hits(B).length === 1 && hits(B)[0].i === s && b.vz > 205 && near(mPeak(B, s), MAPEX, 1.2), `${f1(mPeak(B, s))} over the top (a jump: ${f1(MAPEX)})`);
  const A5 = jumpAt(5), A10 = jumpAt(10), A14 = jumpAt(14);
  check('a jump pressed just after is one too: it has its coyote time, and no longer', A5.log[s + 5].vz > 205 && A10.log[s + 10].vz > 205 && A14.log[s + 14].vz < A14.log[s + 13].vz && near(mPeak(A14, s), MSPRING, 1));
  check('no hop down and no leap is played for it, and nothing is hurt', [B, A5, A10].every(R => R.acts.length === 0 && !R.log.some(l => l.hurt)), B.acts.join());
  const big = () => slime({ x: 400, r: 260 });
  const C = mv({ at: [150, MY, 60], o: { acrobatics: true }, go: (i, h, R) => ({ move: [1, 0], jumpPressed: R.lastHit === i - 1 }), things: [big()], keep: true, steps: 600 }), c = hits(C), d = first(C, l => l.trick === 'double'), tr = first(C, l => l.trick === 'triple');
  check('with acrobatics it is the chain\'s next: a double, then at a run a triple', c.length >= 2 && !!d && d.i === c[0].i + 1 && d.jumpN === 2 && near(d.vz, MJ * 1.15, 6) && !!tr && tr.i === c[1].i + 1 && tr.jumpN === 3 && near(tr.vz, MJ * 1.32, 7), d && tr && `double at ${d.i}, triple at ${tr.i}`);
  const P = mv({ at: [MX, MY, 60], o: { acrobatics: { chain: false } }, go: (i, h, R) => ({ jumpPressed: R.lastHit === i - 1 }), things: [slime()], steps: 300 }), ps = hits(P)[0];
  check('without the chain it is a jump as ever', P.log[ps.i + 1].vz > 205 && P.log[ps.i + 1].vz < 221 && !P.log.some(l => l.trick));
  const input = f => { const st = { i: 0 }; return { st, move: () => f(st.i).move || [0, 0], map: { jump: 1, crouch: 1, sprint: 1 }, down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a] }; };
  const In = input(i => i >= s + 2 && i < s + 6 ? { jump: true } : {}), V = mv({ at: [MX, MY, 60], go: i => { In.st.i = i; return In; }, things: [slime()], steps: 400 });
  check('an Input drives it as an intent does', hits(V).length === 1 && V.log[s + 2].vz > 205 && near(mPeak(V, s), MAPEX, 3));
}

// --- 15. out of a slam; a glide ---
{
  const S = mv({ at: [MX, MY, 120], o: { acrobatics: true }, go: i => ({ crouch: i >= 10 && i < 14 }), things: [slime()], steps: 400 }), s = hits(S)[0], was = s && S.log[s.i - 1];
  check('out of a slam it is \'slam\': a fifth higher, the slam over, no landing', !!s && s.res[0] === 'slam' && s.st === 'slam' && was.trick === 'slam' && s.trick === null && near(mPeak(S, s.i), (MJ * .96) * (MJ * .96) / (2 * MG), 1.2) && !S.hero.slammed, s && `${f1(mPeak(S, s.i))} over the top`);
  const Gl = mv({ at: [MX, MY, 120], o: { glide: true, glideMin: 10 }, go: i => ({ jumpPressed: i === 20 }), things: [slime()], steps: 900 }), g = hits(Gl)[0], open = span(Gl, l => l.glide);
  check('a glide closes on a stomp', open.length > 20 && !!g && Gl.log[g.i - 1].glide && !g.glide && near(mPeak(Gl, g.i), MSPRING, 1), g && `open ${open.length} steps, stomped at ${g.i}`);
}

// --- 16. what stops it ---
{
  const KEEP = ['stomped', 'stompN', '_smT', '_smF', 'trick', '_acFl', '_acPh', '_acDv', '_acW', '_acN', '_acZ0', 'vz', '_peak', 'onGround', 'gliding', '_leap', '_coy', '_jb'];
  const would = h => { const keep = KEEP.map(k => h[k]); h.vz = -60; const r = h.stomp({ x: h.x, y: h.y, z: h.z - 10, r: 6, h: 10 }, { bounce: 0 }); KEEP.forEach((k, j) => { h[k] = keep[j]; }); return r; };
  const run = (cfg, f) => mv(Object.assign({ steps: 400, rigged: false, each: (i, h, R) => { const l = R.log[i]; l.on = !!f(h, l); l.w = would(h); } }, cfg));
  const tally = R => { const on = span(R, l => l.on); return { n: on.length, bad: on.filter(l => l.w).length }; };
  const free = run({ at: [MX, MY, 200], o: { hurtAt: 1e9 } }, h => !h.onGround), fr = span(free, l => l.on);
  check('falling free, a thing under its feet is stomped (the check the rest go by)', fr.length > 20 && fr.every(l => l.w === 'stomp'));
  const cases = [
    ['on the ground', run({ steps: 60 }, h => h.onGround)],
    ['flinching from a hit, in the air', run({ at: [MX, MY, 300], o: { hurtAt: 1e9 }, go: (i, h) => { if (i === 10) h.knock({ x: h.x + 10, y: h.y }); } }, h => h.stun > 0 && !h.onGround)],
    ['thrown down by a hard hit', run({ at: [MX, MY, 300], o: { hurtAt: 1e9 }, go: (i, h) => { if (i === 10) h.knock({ x: h.x + 10, y: h.y }, { down: true }); } }, h => h.downed)],
    ['on a wall it climbs', run({ rows: MWALL, o: { climbAny: true }, steps: 500, go: (i, h) => ({ move: h.wall ? [0, -1] : [1, 0], jumpPressed: i === 60 || (!h.wall && i > 60 && i % 20 === 0) }) }, h => !!h.wall)],
    ['hanging from a ledge', run({ rows: MBLOCK, o: { ledge: true, climb: false }, go: i => i < 40 ? { move: [1, 0] } : i === 40 ? { move: [1, 0], jumpPressed: true } : i < 80 ? { move: [1, 0] } : {} }, h => !!h.hanging)],
    ['in the water', run({ rows: MPOND, o: { swim: true }, go: () => ({ move: [1, 0] }), steps: 300 }, h => h.swimming)],
    ['in a dive', run({ at: [MX, MY, 200], o: { acrobatics: true, hurtAt: 1e9 }, go: i => ({ move: [1, 0], divePressed: i === 10 }) }, h => h.trick === 'dive' && !h.onGround)]
  ];
  for (const [name, R] of cases) { const t = tally(R); check(`${name} it does not stomp`, t.n > 5 && t.bad === 0, `${t.n} steps`); }
  const K = cases[1][1], after = first(K, l => l.i > 10 && !l.on && !l.g);
  check('the flinch over and still in the air, it stomps again', !!after && after.w === 'stomp');
  const map = new E.TileMap({ rows: OPEN, legend: ML, types: MT }), a = new E.Mover({ x: MX, y: MY, r: 5 }); a.z = 60; a.onGround = false; a._peak = 60; a.update(DT, map, {}); a.update(DT, map, {});
  const ok = would(a); a.heldBy = {}; const no = would(a);
  check('carried, it does not stomp', ok === 'stomp' && no === false);
}

// --- 17. the count, a thing that moves, its numbers ---
{
  const R = mv({ at: [MX, MY, 60], things: [slime(), slime(), slime()], queue: true, steps: 900 }), h = hits(R), land = first(R, l => l.i > (h[2] ? h[2].i : 0) && l.g);
  check('three in a row: stompN goes 1, 2, 3', h.length === 3 && h.map(l => l.n).join() === '1,2,3' && span(R, l => l.st).length === 3, h.map(l => `step ${l.i}`).join(', '));
  check('the count stands on the step it lands and is over the step after', !!land && land.n === 3 && R.log[land.i + 1].n === 0 && last(R).n === 0);
  const two = mv({ at: [MX, MY, 60], things: [slime({ x: MX - 4 }), slime({ x: MX + 4 })], steps: 300 }), t = hits(two);
  check('two things under its feet on one step are both stomped, with one spring', t.length === 1 && t[0].res.join() === 'stomp,stomp' && t[0].n === 2 && near(mPeak(two, t[0].i), MSPRING, 1));
  const m = slime({ vz: 0, z: -14 }), U = mv({ at: [MX, MY, 0], go: i => ({ jumpPressed: i === 0 }), things: [m], steps: 200, move: i => { if (i >= 10) { m.vz = 240; m.z += 240 * DT; } } }), us = hits(U)[0];
  check('a thing rising under a rising body is stomped: what counts is how they close', !!us && us.vz0 > 0 && us.vz > MJ * .8 + 230, us && `the body rising at ${f1(us.vz0)}, the thing at 240: sprung at ${f1(us.vz)}`);
  const map = new E.TileMap({ rows: OPEN, legend: ML, types: MT }), a = new E.Mover({ x: MX, y: MY, r: 5, hurtAt: 1e9 }); a.z = 300; a.onGround = false; a._peak = 300; for (let i = 0; i < 60; i++) a.update(DT, map, {});
  const fall = a.vz, away = a.stomp({ x: a.x, y: a.y, z: a.z - 10, r: 6, h: 10, vz: a.vz - 50 }), still = a.stomp({ x: a.x, y: a.y, z: a.z - 10, r: 6, h: 10 });
  check('a thing falling away faster than the body falls is not stomped', fall < -200 && away === false && still === 'stomp');
  const one = (cfg = {}, at = [MX, MY, 60]) => { const Q = mv(Object.assign({ at, things: [slime()], steps: 300, rigged: false }, cfg)); return { R: Q, s: hits(Q)[0] }; };
  const full = one({ opt: { bounce: 1 } }), big = one({ o: { stompBounce: 1.5, hurtAt: 1e9 } }), over = one({ o: { stompBounce: 1.5 }, opt: { bounce: 1 } });
  check('{ bounce } is the share of its jump speed it springs with; stompBounce sets it for good; the call\'s wins', !!full.s && near(mPeak(full.R, full.s.i), MAPEX, 1) && near(mPeak(big.R, big.s.i), MAPEX * 2.25, 2) && near(mPeak(over.R, over.s.i), MAPEX, 1), `${f1(mPeak(full.R, full.s.i))}, ${f1(mPeak(big.R, big.s.i))}`);
  const none = one({ opt: { bounce: 0 } });
  check('{ bounce: 0 }: stomped, counted, and it falls on with no spring', !!none.s && none.s.st === 'stomp' && none.s.n >= 1 && none.s.vz === 0 && none.s.spring === undefined && last(none.R).g);
  const far = one({ opt: { reach: 6 } }, [MX + 15, MY, 60]), farNo = one({}, [MX + 15, MY, 60]);
  check('{ reach } lands it on a thing from further off', !!far.s && !farNo.s);
  const deep = one({ opt: { band: 20 } }, [MX + 8, MY, MTOP - 12]), deepNo = one({}, [MX + 8, MY, MTOP - 12]);
  check('{ band } takes it with its feet further under the top', !!deep.s && !deepNo.s);
}

// --- 18. the figure ---
{
  const twin = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }); let J8 = null, T8 = null;
  const R = mv({ at: [MX, MY, 60], things: [slime()], steps: 300, each: (i, h, R2, rs) => { const plain = Object.assign({}, rs); delete plain.spring; twin.update(DT, plain); if (R2.lastHit >= 0 && i === R2.lastHit + 8) { J8 = JSON.parse(JSON.stringify(R2.rig.J)); T8 = JSON.parse(JSON.stringify(twin.J)); } } });
  const s = hits(R)[0], sp = span(R, l => l.spring !== undefined);
  check('the rig\'s state says spring for a moment after the stomp: full, then easing out', sp.length > 30 && sp.length < 45 && sp[0].i === s.i && sp[0].spring === 1 && sp[sp.length - 1].spring < .1 && sp.every((l, k) => !k || l.spring <= sp[k - 1].spring), `${sp.length} steps`);
  check('every joint is a number throughout', R.nan === 0);
  const low = (J, a, c) => Math.min(J[a][2], J[c][2]), knees = low(J8, 'kneeL', 'kneeR') - low(T8, 'kneeL', 'kneeR'), feet = low(J8, 'footL', 'footR') - low(T8, 'footL', 'footR'), wide = Math.abs(J8.handR[1] - J8.handL[1]) - Math.abs(T8.handR[1] - T8.handL[1]);
  check('springing, both its knees are snatched up level and its arms flung wide', !!J8 && knees > 2 && feet > 1.5 && Math.abs(J8.kneeL[2] - J8.kneeR[2]) < 1.5 && wide > 4, J8 && `its lower knee ${f1(knees)} higher, its lower foot ${f1(feet)} higher, its hands ${f1(wide)} wider apart`);
  const end = Object.keys(R.rig.J).every(k => R.rig.J[k].every((v, j) => near(v, twin.J[k][j], 1e-6)));
  check('and the spring over, it is posed as a body that never sprang', end);
  const errs = []; let drawn = 0;
  for (const vn of Object.keys(E.VIEWS)) { const g = pen(); try { R.rig.update(DT, Object.assign(R.hero.rigState(), { spring: 1, air: true })); R.rig.draw(g, 40, 60, E.VIEWS[vn]); drawn += g.calls.length > 20 ? 1 : 0; } catch (e) { errs.push(vn + ': ' + e.message); } }
  check('it draws in every view', !errs.length && drawn === Object.keys(E.VIEWS).length, errs.join(' | ') || `${drawn} views`);
  const L = mv({ at: [MX, MY, 60], o: { lively: true }, things: [slime()], steps: 300 }), ls = hits(L)[0];
  check('a lively body springs as well', !!ls && L.nan === 0 && L.log[ls.i + 3].spring > .5);
}

// ---------------------------------------------------------------------------------------------------------------
// both
// ---------------------------------------------------------------------------------------------------------------
console.log('\nBoth\n');

// --- 19. a body that never stomps something goes as it did ---
{
  const script = i => ({ x: i % 300 < 200 ? 1 : -1, jump: i % 90 < 40, jumpPressed: i % 90 === 0, down: i % 170 > 160, dash: i % 230 === 0 });
  const cfg = o => ({ rows: PBLOCK, o, go: script, steps: 1500, rigged: false });
  const same = (A, B) => A.log.every((l, i) => l.x === B.log[i].x && l.z === B.log[i].z && l.vz === B.log[i].vz && l.trick === B.log[i].trick);
  const opts = [{}, { acrobatics: true, ledge: true, crouch: true, lively: true }];
  check('the side views\' body, with things about it that it never comes down on, goes step for step as with none', opts.every(o => same(pf(Object.assign(cfg(o), { things: [box({ x: 2000 }), box({ x: 40, z: 400 })], keep: true })), pf(cfg(o)))));
  const mscript = i => ({ move: [i % 400 < 250 ? 1 : -1, i % 260 < 130 ? .4 : -.4], jumpPressed: i % 70 === 0, crouch: i % 190 > 175, sprint: i % 500 > 300, divePressed: i % 310 === 0 });
  const mcfg = o => ({ rows: MBLOCK, o, go: mscript, steps: 1500, rigged: false });
  const msame = (A, B) => A.log.every((l, i) => l.x === B.log[i].x && l.y === B.log[i].y && l.z === B.log[i].z && l.vz === B.log[i].vz && l.trick === B.log[i].trick && l.act === B.log[i].act);
  const mopts = [{}, { acrobatics: true, ledge: true, lively: true, glide: true }];
  check('and so does the ground views\'', mopts.every(o => msame(mv(Object.assign(mcfg(o), { things: [slime({ x: 3000 }), slime({ z: 900 })], keep: true })), mv(mcfg(o)))));
}

// --- 20. random input among many things ---
{
  const PROWS = [...air(18), prow(a => fill(a, 24, 30, '#')), ...air(3), prow(a => fill(a, 6, 12, '#')), ...air(3), prow(a => { a[3] = '@'; fill(a, 16, 20, '#'); }), ground];
  const prun = (seed, o, steps) => {
    const r = rng(seed), map = new E.PlatformMap({ rows: PROWS, legend: PL, types: PT }), sp = map.find('hero'), hero = new E.Platformer(Object.assign({ x: sp.x, z: sp.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', seed });
    const foes = Array.from({ length: 14 }, (_, k) => ({ x: 40 + r() * 560, z: G + (k % 4 === 0 ? 30 + r() * 120 : 0), w: 8 + r() * 14, h: 6 + r() * 16, vx: (r() - .5) * 60, vz: 0, t: 0 }));
    const S = { n: 0, slam: 0, bad: 0, nan: 0, maxN: 0, sum: 0, err: null }; let c = {}, wasG = 0;
    try {
      for (let i = 0; i < steps; i++) {
        if (i % 9 === 0) c = { x: r() < .2 ? 0 : r() < .5 ? -1 : 1, jump: r() < .6, jumpPressed: r() < .25, down: r() < .12, up: r() < .1, dash: r() < .04 };
        else c = Object.assign({}, c, { jumpPressed: false, dash: false });
        hero.update(DT, map, c);
        if (hero.stomped !== false) S.bad++;   // (the step's word is gone once it has moved again)
        wasG = hero.onGround ? wasG + 1 : 0; if (wasG > 1 && hero.stompN !== 0) S.bad++;
        for (const f of foes) { f.x += f.vx * DT; if (f.x < 30 || f.x > 610) f.vx = -f.vx; if (f.t > 0 && (f.t -= DT) <= 0) f.z = G + (r() < .3 ? 30 + r() * 120 : 0); }
        const vz0 = hero.vz, z0 = hero.z, n0 = hero.stompN; let got = 0;
        for (const f of foes) { if (f.t > 0) continue; const a = hero.stomp(f); if (a !== false && a !== 'stomp' && a !== 'slam') S.bad++; if (a) { got++; S.n++; if (a === 'slam') S.slam++; f.t = .6; if (!(vz0 - (f.vz || 0) < 0) || hero.onGround || hero.stomped !== a && hero.stomped !== 'slam' || hero.z !== z0 || !(hero.vz >= 0)) S.bad++; } }
        if (hero.stompN !== n0 + got) S.bad++;
        S.maxN = Math.max(S.maxN, hero.stompN);
        rig.update(DT, hero.rigState()); for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) S.nan++;
        if (![hero.x, hero.z, hero.vx, hero.vz, hero.stun].every(Number.isFinite)) S.nan++;
        S.sum += hero.x * 3 + hero.z;
      }
    } catch (e) { S.err = e.stack.split('\n').slice(0, 3).join(' | '); }
    return S;
  };
  const all = { acrobatics: true, ledge: true, crouch: true, wallCling: true, lively: true, airJumps: 1 };
  for (const [name, o, seed] of [['every option on', all, 5], ['the body as it comes', {}, 9]]) {
    const S = prun(seed, o, 20000), again = prun(seed, o, 20000);
    check(`the side views' body, 20000 random steps with ${name}: no error, every number a number, the rules kept`, !S.err && S.bad === 0 && S.nan === 0 && S.n > 15, S.err || `${S.n} stomps (${S.slam} out of a slam), ${S.maxN} in a row at most, ${S.bad} broken, ${S.nan} not numbers`);
    check('  and the same seed gives the same run', S.sum === again.sum && S.n === again.n);
  }
  const yrow = t => mrow(t, 22), MROWS = [yrow(''), yrow('......aaa......bb'), yrow('......aaa......bb'), yrow('..@'), yrow('...........c.....~~~'), yrow('...........c.....~~~'), yrow(''), yrow('')];   // a small yard: 352 by 128
  const mrun = (seed, o, steps) => {
    const r = rng(seed), map = new E.TileMap({ rows: MROWS, legend: ML, types: MT }), hero = new E.Mover(Object.assign({ x: 40, y: 56, r: 5 }, o)), rig = new E.Humanoid({ build: 'heroic', seed });
    const place = f => { f.x = 20 + r() * 310; f.y = 14 + r() * 100; f.z = r() < .25 ? 10 + r() * 50 : 0; };
    const foes = Array.from({ length: 36 }, () => { const f = { x: 0, y: 0, z: 0, r: 5 + r() * 7, h: 6 + r() * 16, t: 0 }; place(f); return f; });
    const S = { n: 0, slam: 0, bad: 0, nan: 0, maxN: 0, sum: 0, err: null, hurt: 0 }; let c = {}, wasG = 0;
    try {
      for (let i = 0; i < steps; i++) {
        if (i % 11 === 0) { const a = r() * Math.PI * 2, m = r() < .15 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], jumpPressed: r() < .6, crouch: r() < .12, sprint: r() < .3, divePressed: r() < .04 }; }
        else c = Object.assign({}, c, { jumpPressed: false, divePressed: false });
        hero.update(DT, map, c);
        if (hero.stomped !== false) S.bad++;
        wasG = hero.onGround ? wasG + 1 : 0; if (wasG > 1 && hero.stompN !== 0) S.bad++;
        if (hero.hurt) S.hurt++;
        for (const f of foes) if (f.t > 0 && (f.t -= DT) <= 0) place(f);
        const vz0 = hero.vz, z0 = hero.z, n0 = hero.stompN; let got = 0;
        for (const f of foes) { if (f.t > 0) continue; const a = hero.stomp(f); if (a !== false && a !== 'stomp' && a !== 'slam') S.bad++; if (a) { got++; S.n++; if (a === 'slam') S.slam++; f.t = .5; if (!(vz0 < 0) || hero.onGround || hero.z !== z0 || !(hero.vz >= 0) || hero.action || hero.wall || hero.hanging || hero.swimming || hero.gliding) S.bad++; } }
        if (hero.stompN !== n0 + got) S.bad++;
        S.maxN = Math.max(S.maxN, hero.stompN);
        rig.update(DT, hero.rigState()); for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) S.nan++;
        if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.stun, hero.facing].every(Number.isFinite)) S.nan++;
        S.sum += hero.x * 3 + hero.y * 5 + hero.z;
      }
    } catch (e) { S.err = e.stack.split('\n').slice(0, 3).join(' | '); }
    return S;
  };
  const mall = { acrobatics: true, ledge: true, lively: true, glide: true, swim: true, climbAny: true };
  for (const [name, o, seed] of [['every option on', mall, 3], ['the body as it comes', {}, 8]]) {
    const S = mrun(seed, o, 20000), again = mrun(seed, o, 20000);
    check(`the ground views' body, 20000 random steps with ${name}: no error, every number a number, the rules kept`, !S.err && S.bad === 0 && S.nan === 0 && S.n > 15, S.err || `${S.n} stomps (${S.slam} out of a slam), ${S.maxN} in a row at most, ${S.bad} broken, ${S.nan} not numbers`);
    check('  and the same seed gives the same run', S.sum === again.sum && S.n === again.n);
  }
  check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\n${problems.length} problem(s):\n  ${problems.join('\n  ')}\n` : '\nStomps: all checks passed.\n');
process.exit(problems.length ? 1 : 0);
