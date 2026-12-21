// Kneeling to work (engine/my-3d2dge.js: E.Mover's kneelAt, section 19v): the ground views' body goes down on a knee
// and works with its hands, at a lock, a fire, someone hurt. Each case scripted with no browser, at the engine's own
// 120 steps a second.
//   1. asked for nothing, it is what it was: a body whose game never calls kneelAt has no word of it
//   2. going down: kneelAt(thing) takes, kneeling is the thing; from a run it stops in a few steps, turns to the thing
//      and its crouch is on; kneelAt(true) kneels where it stands, as it faces
//   3. the work: down after kneelDown and still, worked counts the seconds; with a time, workDone is true on the one
//      step the work comes to it, and it is up again; with none it works until kneelAt(null)
//   4. the rig's words: pose 'kneel' from the first step; work, 0 to 1 and never 0, once it is down, round once in
//      workTurn; lookAt down at its hands, a game's own winning; none of them once it is up
//   5. what gets it up: the stick, a jump (and the step is its own: it moves, it jumps), a hit, an action; not a nudge
//      of the stick; with hold neither the stick nor a jump; worked stays and workDone is not said
//   6. when it goes down: not in the air, in an action, knocked, or with its hands full; its crouch is its own again
//      when it is up; called again on a knee it turns to the new thing and takes the new time, the work going on
//   7. its numbers: kneelDown and workTurn are the body's, time is the call's
//   8. beside the other rules: on a knee it bumps no one, a start takes, and it is as low as a crouch
//   9. the figure: E.ACTIONS.work bends the trunk over the work and brings both hands low before it, within the arms'
//      reach, one going round as the other comes back; the legs are the kneel's; every joint stays a number
//  10. random input, kneeling at random, with hits and walls: every number a number, never in a wall, workDone only
//      as a timed work ends, its crouch not left on, the same run twice
//  11. standing at a counter (workAt, C1): working is the thing, kneeling null, no crouch; it squares up to it; its
//      hands work at the top's height, going round; the lower the top the more the trunk leans over it; with a time,
//      workDone and it is free; workAt(null) and the stick end it; from a knee to a counter the knee ends; a step or two
//      off, it walks up to the face first, and its hands are on the top; the stick still held from the walk up to it
//      waits, on a knee, at work and leaning (the use button pressed on the way)
//  12. leaning (leanOn, C2): its forearms on a counter's top, the elbows at its height, the trunk bent over it, no work
//      counted, held until the stick; a shoulder against a wall (o.wall), its side to it, the body rolled to it; leanOn(null)
//      ends it; from leaning to working the one ends; a wall lean walked up to keeps the nearer shoulder and leans only once
//      there, easing into it; a top over its chest is none to lean on; leaning it neither fidgets nor guards nor aims, and on a
//      higher top it takes the elbows rest on it
// Usage: node tools/moves/mover-kneel.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), EAST = [1, 0], SOUTH = [0, 1], near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
/** open ground 40 cells by 24, with a wall 90 high along row 4 */
const ground = () => new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => r === 4 ? '#'.repeat(40) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 90 } } });
const body = (o, at = [200, 200]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o));
/** a body that has stood a moment, then kneels: steps more of it, with what each step saw */
function kneel({ thing = true, o, steps = 120, ctl = () => ({}), pre = 5, opts, each } = {}) {
  const map = ground(), m = body(opts), R = { m, map, done: [], log: [] }; for (let i = 0; i < pre; i++) m.update(DT, map, {});
  R.took = m.kneelAt(thing, o);
  for (let i = 0; i < steps; i++) { m.update(DT, map, ctl(i, m) || {}); if (each) each(i, m, R); if (m.workDone) R.done.push(i); R.log.push({ i, k: m.kneeling, w: m.worked, c: !!m.crouch, x: m.x, y: m.y, g: m.onGround, rs: m.rigState() }); }
  return R;
}

console.log('1. asked for nothing, it is what it was');
{
  const map = ground(), m = body(); for (let i = 0; i < 200; i++) m.update(DT, map, { move: EAST, jumpPressed: i === 50, jump: i >= 50 && i < 80 });
  const rs = m.rigState();
  check('a body whose game never calls kneelAt: kneeling, worked and workDone are not set, and its rig state has no word of them', !m.kneeling && !m.worked && !m.workDone && !('work' in rs) && rs.pose !== 'kneel');
  check('kneelAt(null) on a body that is not on a knee does nothing', m.kneelAt(null) === false && !m.kneeling);
}

console.log('2. going down');
{
  const chest = { x: 260, y: 230 }, map = ground(), m = body({}, [150, 200]); for (let i = 0; i < 60; i++) m.update(DT, map, { move: EAST });
  const v0 = Math.hypot(m.vx, m.vy), x0 = m.x, took = m.kneelAt(chest); let stopped = -1; const way = Math.atan2(chest.y - m.y, chest.x - m.x);
  for (let i = 0; i < 60; i++) { m.update(DT, map, {}); if (stopped < 0 && Math.hypot(m.vx, m.vy) === 0) stopped = i; }
  check('kneelAt(thing) takes at a run, and kneeling is the thing', took === true && m.kneeling === chest && v0 > 80, `at ${f1(v0)} a second`);
  check('it stops in a few steps and a few units', stopped >= 0 && stopped < 20 && m.x - x0 < 8, `in ${stopped + 1} steps, ${f1(m.x - x0)} on`);
  check('it turns to what it works at', Math.abs(m.facing - Math.atan2(chest.y - m.y, chest.x - m.x)) < .01 && Math.abs(way) > .2, `facing ${f2(m.facing)}`);
  check('its crouch is on', m.crouch === true);
  { const R = kneel({ thing: true }); const P = kneel({ thing: [100, 200] }); check('kneelAt(true) kneels where it stands, as it faces; a point is a thing too', R.took === true && R.m.kneeling === true && R.m.facing === 0 && R.m.x === 200 && Math.abs(Math.abs(P.m.facing) - Math.PI) < .01); }
}

console.log('3. the work');
{
  const R = kneel({ o: { time: 2 }, steps: 400 }), first = R.log.find(q => q.w > 0), end = R.done[0];
  check('down after kneelDown (.3 s) and still, its hands work: worked counts from there', first && first.i === 35 && near(first.w, DT), `from step ${first && first.i + 1}`);
  check('with a time, workDone is true on one step: the step the work comes to it', R.done.length === 1 && near(R.log[end].w, 2, 1e-6) && end === 35 + 239, `step ${end + 1}, worked ${f2(R.log[end].w)}`);
  check('and it is up again: kneeling null, its crouch off, worked kept', R.log[end].k === null && R.log[end].c === false && R.m.kneeling === null && near(R.m.worked, 2, 1e-6) && R.m.workDone === false);
  const L = kneel({ steps: 1200 }); const up = L.m.kneelAt(null);
  check('with no time it works until kneelAt(null)', L.done.length === 0 && L.log[1199].k === true && near(L.log[1199].w, (1200 - 35) * DT, 1e-6) && up === true && L.m.kneeling === null && L.m.crouch === false, `${f1(L.log[1199].w)} s of work`);
  check('it has not moved', L.m.x === 200 && L.m.y === 200 && L.m.onGround);
}

console.log('4. the rig\'s words');
{
  const R = kneel({ steps: 400 }), rs0 = R.log[0].rs, w = R.log.filter(q => 'work' in q.rs), firstW = w[0].i;
  check('pose kneel from its first step, and the state\'s crouch off: the kneel is the figure\'s own', rs0.pose === 'kneel' && rs0.crouch === false && R.log.every(q => q.rs.pose === 'kneel'));
  check('work is not said until it is down, then on every step', firstW === 35 && w.length === 400 - 35 && !('work' in R.log[34].rs));
  check('work is how far through one turn of its hands: above 0, never 0, at most 1, rising', w.every(q => q.rs.work > 0 && q.rs.work < 1) && w.slice(1, 100).every((q, i) => q.rs.work > w[i].rs.work), `${f2(w[0].rs.work)} to ${f2(w[99].rs.work)}`);
  { let wraps = []; for (let i = 1; i < w.length; i++) if (w[i].rs.work < w[i - 1].rs.work) wraps.push(w[i].i); check('round once in workTurn (.9 s)', wraps.length >= 3 && Math.abs(wraps[1] - wraps[0] - 108) <= 1 && Math.abs(wraps[2] - wraps[0] - 216) <= 1, `it comes round at steps ${wraps.slice(0, 3).join(', ')}`); }
  check('lookAt is down at its hands once it works', w[0].rs.lookAt && w[0].rs.lookAt.yaw === 0 && w[0].rs.lookAt.pitch === -.6 && !('lookAt' in rs0));
  { const coin = { x: 0, y: 0 }; check('a game\'s own lookAt wins', R.m.rigState({ lookAt: coin }).lookAt === coin); }
  { R.m.kneelAt(null); const rs = R.m.rigState(); check('up again, none of them is said', rs.pose !== 'kneel' && !('work' in rs) && !('lookAt' in rs)); }
}

console.log('5. what gets it up');
{
  { const R = kneel({ steps: 200, ctl: i => (i >= 100 ? { move: EAST } : {}) }), a = R.log[99], b = R.log[100], c = R.log[104]; check('the stick: up on that step, and the step is its own', a.k === true && b.k === null && b.c === false && c.x > 200.5 && R.done.length === 0 && near(R.m.worked, a.w), `x ${f1(c.x)} four steps on`); }
  { const R = kneel({ steps: 200, ctl: i => (i >= 100 ? { move: [.2, 0] } : {}) }); check('a nudge of the stick (.2) does not', R.log[199].k === true && R.m.x === 200); }
  { const R = kneel({ steps: 200, ctl: i => ({ jumpPressed: i === 100, jump: i >= 100 && i < 120 }) }); check('a jump: up, and it jumps', R.log[99].k === true && R.log[100].k === null && R.log.slice(100, 106).some(q => !q.g)); }
  { const R = kneel({ o: { hold: true }, steps: 300, ctl: i => (i >= 100 && i < 200 ? { move: EAST, jumpPressed: i === 150 } : {}) }); const up = R.m.kneelAt(null); check('with hold neither the stick nor a jump gets it up: the game does', R.log.every(q => q.k === true) && R.m.x === 200 && up === true && R.m.kneeling === null); }
  { const R = kneel({ steps: 200, each: (i, m) => { if (i === 100) m.knock({ x: 100, y: 200 }); } }); check('a hit ends it, and its crouch is its own again', R.log[100].k === true && R.log[101].k === null && R.log[110].c === false && R.done.length === 0); }
  { const R = kneel({ steps: 200, each: (i, m) => { if (i === 100) m.play('roll'); } }); check('an action ends it', R.log[100].k === true && R.log[101].k === null); }
  { const R = kneel({ o: { time: 2 }, steps: 400, ctl: i => (i >= 150 && i < 160 ? { move: SOUTH } : {}) }); check('got up before its time, workDone is never said and worked stays where it was', R.done.length === 0 && R.m.kneeling === null && near(R.m.worked, (150 - 35) * DT, 1e-6), `${f2(R.m.worked)} s worked of 2`); }
}

console.log('6. when it goes down');
{
  const map = ground();
  { const m = body(); let a = null; for (let i = 0; i < 40; i++) { m.update(DT, map, { jumpPressed: i === 5, jump: i >= 5 && i < 30 }); if (i === 20) a = [m.onGround, m.kneelAt(true)]; } check('not in the air', a && a[0] === false && a[1] === false && !m.kneeling); }
  { const m = body(); for (let i = 0; i < 20; i++) m.update(DT, map, { move: EAST }); m.play('roll'); m.update(DT, map, { move: EAST }); check('not in an action', !!m.action && m.kneelAt(true) === false && !m.kneeling); }
  { const m = body(); m.update(DT, map, {}); m.knock({ x: 100, y: 200 }); m.update(DT, map, {}); check('not knocked', m.kneelAt(true) === false && !m.kneeling); }
  { const m = body(); m.update(DT, map, {}); m.holding = { x: 200, y: 200 }; check('not with its hands full', m.kneelAt(true) === false && !m.kneeling); }
  { const m = body(); for (let i = 0; i < 30; i++) m.update(DT, map, { crouch: true }); const was = !!m.crouch; m.kneelAt(true, { hold: true }); for (let i = 0; i < 60; i++) m.update(DT, map, { crouch: true }); m.kneelAt(null); const now = !!m.crouch;
    const n = body(); n.update(DT, map, {}); n.kneelAt(true); for (let i = 0; i < 60; i++) n.update(DT, map, {}); n.kneelAt(null);
    check('its crouch is its own again when it is up: crouched before, crouched after; standing before, standing after', was && now && n.crouch === false); }
  { const a = { x: 260, y: 200 }, b = { x: 200, y: 260 }, m = body(); m.update(DT, map, {}); m.kneelAt(a); for (let i = 0; i < 120; i++) m.update(DT, map, {}); const w0 = m.worked, again = m.kneelAt(b, { time: 1.5 }); let done = -1; for (let i = 0; i < 200; i++) { m.update(DT, map, {}); if (m.workDone && done < 0) done = i; }
    check('called again on a knee it turns to the new thing and takes the new time, the work going on', again === true && w0 > .6 && done >= 0 && near(m.worked, 1.5, 1e-6) && done === Math.round((1.5 - w0) * 120) - 1, `${f2(w0)} s worked, done ${done + 1} steps on`); }
}

console.log('7. its numbers');
{
  const slow = kneel({ opts: { kneelDown: 1 }, steps: 200 }), f = slow.log.find(q => q.w > 0);
  check('kneelDown is the body\'s', f && f.i === 119, `its hands begin at step ${f && f.i + 1}`);
  const quick = kneel({ opts: { workTurn: .45 }, steps: 300 }), w = quick.log.filter(q => 'work' in q.rs), wraps = []; for (let i = 1; i < w.length; i++) if (w[i].rs.work < w[i - 1].rs.work) wraps.push(w[i].i);
  check('workTurn is the body\'s', wraps.length >= 3 && Math.abs(wraps[1] - wraps[0] - 54) <= 1 && Math.abs(wraps[2] - wraps[0] - 108) <= 1, `round in ${wraps[1] - wraps[0]} steps`);
  const t = kneel({ o: { time: .5 }, steps: 200 }); check('time is the call\'s', t.done.length === 1 && t.done[0] === 35 + 59 && near(t.m.worked, .5, 1e-6));
}

console.log('8. beside the other rules');
{
  const map = ground(), m = body(); m.update(DT, map, {}); m.kneelAt(true); for (let i = 0; i < 60; i++) m.update(DT, map, {});
  const T = { x: 170, y: 200, r: 5 }; let n = 0; for (let i = 0; i < 240; i++) { T.x += 30 * DT; m.update(DT, map, {}); if (m.bump(T)) n++; }
  check('on a knee it bumps no one: someone walking into it does not move it', n === 0 && m.x === 200 && m.kneeling === true && T.x > 225);
  check('a start takes on a knee, and it works on', m.startle({ x: 200, y: 260 }) === true && m.kneeling === true);
  check('it is as low as a crouch: its crouch is on while it kneels', m.crouch === true && m.rigState().crouch === false);
}

console.log('9. the figure');
{
  const base = { x: 0, y: 0, z: 0, facing: 0, speed: 0, ground: true, pose: 'kneel' }, dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), num = rig => Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite));
  const fig = u => { const rig = new E.Humanoid({ seed: 7 }); for (let i = 0; i < 90; i++) rig.update(DT, Object.assign({}, base, u ? { work: u } : {})); return rig; };
  const k = fig(0), a = fig(.25), b = fig(.75), A = E.ACTIONS.work, o = a.o, arm = o.armUpper + o.armLower;
  check('E.ACTIONS.work is there, an action of the upper body that stays while the word is said', !!A && A.mask === 'upper' && A.stay === true && typeof A.word === 'function' && A.word(0) === null);
  check('the trunk is bent over the work: the shoulders forward and lower, the head with them', a.J.shC[0] > k.J.shC[0] + 3 && a.J.shC[2] < k.J.shC[2] - 1 && a.J.head[0] > k.J.head[0] + 4 && near(dist(a.J.shC, a.J.hipC), dist(k.J.shC, k.J.hipC), 1e-6), `the shoulders ${f1(a.J.shC[0] - k.J.shC[0])} forward, ${f1(k.J.shC[2] - a.J.shC[2])} down`);
  check('both hands are low before it, by the forward knee', [a, b].every(r => ['handL', 'handR'].every(h => r.J[h][0] > r.J.hipC[0] + 5 && r.J[h][2] < r.J.hipC[2] + 1.5 && r.J[h][2] > 2)), `at ${a.J.handR.map(f1)} and ${a.J.handL.map(f1)}`);
  check('within the arms\' reach, every part keeping its length', [a, b].every(r => [['shL', 'elbowL', 'handL'], ['shR', 'elbowR', 'handR']].every(([s, e, h]) => dist(r.J[s], r.J[h]) <= arm + 1e-6 && near(dist(r.J[s], r.J[e]), o.armUpper, 1e-6) && near(dist(r.J[e], r.J[h]), o.armLower, 1e-6))));
  check('one goes round as the other comes back: half a turn on, each hand is where the other was', dist(a.J.handR, b.J.handR) > 2 && dist(a.J.handL, b.J.handL) > 2 && Math.abs(a.J.handR[0] - b.J.handL[0]) < .05 && Math.abs(a.J.handR[2] - b.J.handL[2]) < .05, `the right hand moves ${f1(dist(a.J.handR, b.J.handR))}`);
  check('the legs are the kneel\'s', ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'].every(j => dist(k.J[j], a.J[j]) < 1e-9));
  check('every joint is a number, all round the turn', [.0001, .1, .3, .5, .7, .9, .9999].every(u => num(fig(u))) && num(k));
}

console.log('10. random input, kneeling at random, with hits and walls');
{
  const run = seed => {
    const map = ground(), m = body({}, [300, 200]), rig = new E.Humanoid({ seed: 7 }), out = []; let s = seed, c = {}, bad = 0, inside = 0, knelt = 0, dones = 0, wrong = 0, stuck = 0, free = 0, was = null, timed = false;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 30000; i++) {
      if (i % 80 === 0) { const g = rnd() * 6.283; c = { move: rnd() < .45 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .3, jumpPressed: rnd() < .1, jump: rnd() < .5 }; } else c.jumpPressed = false;
      const r1 = rnd(), r2 = rnd(), r3 = rnd();
      if (r1 < .01) { const o = {}; if (r2 < .5) o.time = .2 + r3 * 1.5; if (r3 < .3) o.hold = true; if (m.kneelAt(r2 < .3 ? true : r2 < .6 ? [m.x + (r3 - .5) * 80, m.y + (r2 - .5) * 80] : { x: m.x + 30, y: m.y - 20 }, o)) { knelt++; timed = o.time > 0; } }
      if (r1 > .997) m.kneelAt(null); if (r1 > .9985) m.knock({ x: m.x + 10, y: m.y }); if (m.inHazard) m.respawn();
      was = m.kneeling; m.update(DT, map, c); const rs = m.rigState({ frame: true }); rig.update(DT, rs);
      if (m.workDone) { dones++; if (!(was && !m.kneeling && timed)) wrong++; }
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      if (map.collide({ x: m.x, y: m.y, r: m.r - .05, z: m.z })) inside++;
      free = !m.kneeling && m.onGround && !m.action && !(m.stun > 0) && !m.downed ? free + 1 : 0; if (free > 30 && m.crouch) stuck++;   // (no crouch is asked for in this run)
      if (i % 300 === 0) out.push(m.x.toFixed(6), m.y.toFixed(6), m.z.toFixed(6), m.worked || 0, m.kneeling ? 1 : 0);
    }
    return { bad, inside, knelt, dones, wrong, stuck, sig: out.join(',') };
  };
  const a = run(4), b = run(4), c = run(58);
  check('every number stays a number, the figure\'s joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('it is never in a wall', a.inside === 0 && c.inside === 0);
  check('it knelt, and timed work came to its end', a.knelt > 40 && c.knelt > 40 && a.dones > 3 && c.dones > 3, `${a.knelt} and ${c.knelt} times on a knee, ${a.dones} and ${c.dones} works done`);
  check('workDone is said only on the step a timed work ends and it gets up', a.wrong === 0 && c.wrong === 0);
  check('its crouch is never left on once it is up', a.stuck === 0 && c.stuck === 0, `${a.stuck}, ${c.stuck} steps`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

console.log('11. standing at a counter');
{
  const counter = (top, y = 200) => { const map = ground(); E.SHAPES['kwCtr' + top] = E.SHAPES['kwCtr' + top] || { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [40, 10, top]]] }; return { map, c: map.solid('kwCtr' + top, 200, y, 0) }; };
  const at = (top, n = 160, mo = {}) => { const { map, c } = counter(top), m = body(Object.assign({ facing: -Math.PI / 2 + .6 }, mo), [203, 212]), rig = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 10; i++) m.update(DT, map, {});
    const go = m.workAt(c, { time: 1 }); const R = { m, rig, go, map, c, hands: [], lean: [], done: 0, crouch: 0, freeAt: -1 };
    for (let i = 0; i < n; i++) { m.update(DT, map, {}); const s = m.rigState({ frame: true }); rig.update(DT, s); if (m.workDone) R.done++; if (m.crouch) R.crouch++; if (m.working && i > 40) { R.hands.push([rig.hand('L')[2] - m.z, rig.hand('R')[2] - m.z, rig.hand('L')[0], rig.hand('R')[0]]); R.lean.push(rig.J.shC ? Math.hypot(rig.J.shC[0] - rig.J.hipC[0], rig.J.shC[1] - rig.J.hipC[1]) : 0); } if (!m.working && R.freeAt < 0 && i > 5) R.freeAt = i; }
    return R; };
  const A = at(14); const h = A.hands, mid = h[Math.floor(h.length / 2)] || [0, 0];
  check('workAt(counter): working is the thing, kneeling null, no crouch', A.go && A.crouch === 0 && !A.m.kneeling);
  check('it squares up to it', near(Math.sin(A.m.facing), -1, .02), `facing ${f2(A.m.facing)}`);
  check('its hands work at the top\'s height', h.length > 20 && Math.abs(mid[0] - 14) < 3 && Math.abs(mid[1] - 14) < 3, `${f1(mid[0])}, ${f1(mid[1])} up on a top of 14`);
  check('going round, one after the other', h.length > 20 && Math.max(...h.map(e => e[0])) - Math.min(...h.map(e => e[0])) > .8);
  const lowTop = at(9), lean = R => R.lean.reduce((a, b) => a + b, 0) / Math.max(1, R.lean.length);
  check('the lower the top, the more the trunk leans over it', lean(lowTop) > lean(A) + .5, `${f1(lean(A))} at 14, ${f1(lean(lowTop))} at 9`);
  check('with a time: workDone, and it is free', A.done === 1 && !A.m.working, `${A.done}`);
  const { map, c } = counter(14), m = body({ facing: -Math.PI / 2 }, [200, 212]); for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.workAt(c); for (let i = 0; i < 60; i++) m.update(DT, map, {});
  const stop = m.workAt(null); m.update(DT, map, {}); check('workAt(null) ends it', stop && !m.working);
  m.workAt(c); for (let i = 0; i < 60; i++) m.update(DT, map, {}); for (let i = 0; i < 20; i++) m.update(DT, map, { move: EAST }); check('and so does the stick', !m.working && m.x > 201);
  // the use button pressed on the way: the stick held since before it was asked waits until it is let go of, kneeling, at work and leaning
  const held = ['kneelAt', 'workAt', 'leanOn'].map(k => { const { map, c } = counter(14), m = body({ facing: -Math.PI / 2 }, [200, 236]), N = [0, -1], of = k === 'kneelAt' ? 'kneeling' : k === 'workAt' ? 'working' : 'leaning'; let i = 0; while (m.y > 216 && i++ < 200) m.update(DT, map, { move: N });
    const on = m[k](c), at = []; for (let j = 0; j < 50; j++) { m.update(DT, map, { move: N }); at.push(!!m[of]); } m.update(DT, map, {}); at.push(!!m[of]); m.update(DT, map, { move: EAST }); return [k, on && at.every(Boolean), !m[of]]; });
  check('the stick still held from the walk up to it waits; let go of and pushed anew, it ends it', held.every(h => h[1] && h[2]), held.map(h => `${h[0]} ${h[1] ? 'goes on' : 'ENDED'}, ${h[2] ? 'ends' : 'GOES ON'}`).join('; '));
  { const N = [0, -1], S = [0, 1], tall = 24, all = ['kneelAt', 'workAt', 'leanOn'].map(k => { E.SHAPES.kwCtr24 = E.SHAPES.kwCtr24 || { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [40, 10, tall]]] }; const map = ground(), c = map.solid('kwCtr24', 200, 200, 0), of = k === 'kneelAt' ? 'kneeling' : k === 'workAt' ? 'working' : 'leaning', o = k === 'leanOn' ? { wall: true } : undefined;
      const m = body({ facing: -Math.PI / 2, lively: true, cover: true }, [200, 216]); for (let i = 0; i < 6; i++) m.update(DT, map, { move: N }); const on = m[k](c, o); let kept = 0, push = 0, cover = 0; for (let i = 0; i < 180; i++) { m.update(DT, map, { move: N }); const s = m.rigState({ frame: true }); if (m[of]) kept++; if (m.pushing || s.push) push++; if (m.inCover) cover++; }
      m.update(DT, map, { move: S }); return [k, on && kept === 180, push, cover, !m[of]]; });
    check('held into a wall meanwhile, it is neither in cover nor pushing at the wall; swung round to another way with no let up, it ends it', all.every(a => a[1] && !a[2] && !a[3] && a[4]), all.map(a => `${a[0]}: ${a[1] ? 'kept' : 'LOST'}, ${a[2]} steps pushing, ${a[3]} in cover, ${a[4] ? 'up' : 'STILL DOWN'}`).join('; ')); }
  const K = body({}, [200, 230]); const g2 = ground(); for (let i = 0; i < 5; i++) K.update(DT, g2, {}); K.kneelAt(true); for (let i = 0; i < 60; i++) K.update(DT, g2, {}); K.workAt(true); for (let i = 0; i < 30; i++) K.update(DT, g2, {});
  check('from a knee to a counter: the knee ends', !K.kneeling && !!K.working && !K.crouch);
  { const { map, c } = counter(14), m = body({ facing: -Math.PI / 2, lively: true }, [200, 212]); for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.workAt(c); let fid = 0; for (let i = 0; i < 120 * 12; i++) { m.update(DT, map, {}); if (m.fidget) fid++; }
    check('a lively body at work does not fidget, nor sit down', fid === 0 && !!m.working, `${fid} steps fidgeting`); }
  { const { map, c } = counter(14), m = body({ facing: -Math.PI / 2, guard: true, aim: true }, [200, 212]); for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.workAt(c); for (let i = 0; i < 60; i++) m.update(DT, map, {});
    const v = map.fixture('valve', 190, 205, 0, { facing: Math.PI / 2 }); const op = m.operate(v); for (let i = 0; i < 10; i++) m.update(DT, map, { block: true, aim: true }); const P = body({}, [204, 212]);
    check('at work, other moves wait: no operate, no guard, no aim, no bump', !op && !m.guarding && !m.aiming && !m.bump(P) && !!m.working, `operate ${op}, guarding ${!!m.guarding}, aiming ${!!m.aiming}`); }
  { const map = ground(); E.SHAPES.kwCtr14 = E.SHAPES.kwCtr14 || { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [40, 10, 14]]] }; const A = map.solid('kwCtr14', 200, 200, 0), B = map.solid('kwCtr14', 260, 230, 0), m = body({ facing: -Math.PI / 2 }, [200, 212]);
    for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.workAt(A); for (let i = 0; i < 240; i++) m.update(DT, map, {}); m.workAt(B); for (let i = 0; i < 240; i++) m.update(DT, map, {});
    const gap = Math.hypot(m.x - Math.max(B.x - B.hx, Math.min(m.x, B.x + B.hx)), m.y - Math.max(B.y - B.hy, Math.min(m.y, B.y + B.hy))) - 5;
    check('from one counter to the next: it walks up to the new one\'s face', m.working === B && gap < 1.5, `${f1(gap)} off its face`); }
  { const { map, c } = counter(14), m = body({ facing: -Math.PI / 2 }, [200, 230]); for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.workAt(c, { hold: true }); for (let i = 0; i < 6; i++) m.update(DT, map, {});
    let up = 0; m.update(DT, map, { jumpPressed: true, jumpHeld: true }); for (let i = 0; i < 60; i++) { m.update(DT, map, {}); up = Math.max(up, m.vz || 0, m.z - (m.groundZ || 0)); }
    check('held, a jump pressed on the walk up to it neither jumps nor ends the work', up < .01 && m.working === c, `up ${f2(up)}, working ${!!m.working}`); }
  { const { map, c } = counter(14), m = body({ facing: -Math.PI / 2 }, [212, 224]), rig = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.workAt(c); let hy = Infinity;
    for (let i = 0; i < 240; i++) { m.update(DT, map, {}); const s = m.rigState({ frame: true }); rig.update(DT, s); if (i > 180) hy = Math.min(hy, Math.min(rig.hand('L')[1], rig.hand('R')[1])); }
    check('a step or two off, it walks up to the counter\'s face first, and its hands are on the top', m.y - 5 - (c.y + c.hy) < 1.5 && hy < c.y + c.hy, `its edge ${f1(m.y - 5 - (c.y + c.hy))} off the face, the hands ${f1(c.y + c.hy - hy)} over it`); }
}

console.log('12. leaning');
{
  const counter = (top) => { const map = ground(); E.SHAPES['kwCtr' + top] = E.SHAPES['kwCtr' + top] || { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [40, 10, top]]] }; return { map, c: map.solid('kwCtr' + top, 200, 200, 0) }; };
  const { map, c } = counter(14), m = body({ facing: -Math.PI / 2 + .4 }, [204, 214]), rig = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 10; i++) m.update(DT, map, {});
  const go = m.leanOn(c); let el = [], st = null; for (let i = 0; i < 120; i++) { m.update(DT, map, {}); st = m.rigState({ frame: true }); rig.update(DT, st); if (i > 80) el.push([rig.J.elbowL[2], rig.J.elbowR[2]].map(z => z * (rig.o.size || 1))); }
  const e = el[el.length - 1] || [0, 0], lean = rig.J.shC ? Math.hypot(rig.J.shC[0] - rig.J.hipC[0], rig.J.shC[1] - rig.J.hipC[1]) : 0;
  check('leanOn(counter): leaning is the thing, its elbows on the top, the trunk bent over it', go && m.leaning === c && !m.working && Math.abs(e[0] - 14) < 2.5 && Math.abs(e[1] - 14) < 2.5 && lean > 3, `elbows ${f1(e[0])}, ${f1(e[1])} up on a top of 14, the trunk ${f1(lean)} over`);
  check('square to the counter, no work counted, the rig told leanTop', near(Math.sin(m.facing), -1, .02) && !(m.worked > 0) && st.leanTop === 14, `facing ${f2(m.facing)}, worked ${m.worked}`);
  for (let i = 0; i < 120; i++) m.update(DT, map, {}); check('held until it moves', m.leaning === c);
  for (let i = 0; i < 10; i++) m.update(DT, map, { move: EAST }); check('the stick ends it', !m.leaning);
  const W = ground(); E.SHAPES.kwWall = E.SHAPES.kwWall || { mats: { w: 'stone' }, parts: [['box', 'w', [0, 0, 0], [60, 8, 40]]] }; const wall = W.solid('kwWall', 200, 200, 0), n = body({ facing: -Math.PI / 2 }, [200, 211]), r2 = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 10; i++) n.update(DT, W, {});
  n.leanOn(wall, { wall: true }); let s2 = null; for (let i = 0; i < 120; i++) { n.update(DT, W, {}); s2 = n.rigState({ frame: true }); r2.update(DT, s2); }
  check('a shoulder against a wall: its side to it, the body rolled to it', n.leaning === wall && Math.abs(Math.cos(n.facing)) > .98 && !!s2.leanWall && Math.abs(s2.roll || 0) > .1, `facing ${f2(n.facing)}, leanWall ${s2.leanWall}, roll ${f2(s2.roll || 0)}`);
  const stop = n.leanOn(null); n.update(DT, W, {}); check('leanOn(null) ends it', stop && !n.leaning);
  n.leanOn(wall, { wall: true }); for (let i = 0; i < 30; i++) n.update(DT, W, {}); n.workAt(wall); for (let i = 0; i < 30; i++) n.update(DT, W, {}); check('from leaning to working the one ends', !n.leaning && n.working === wall);
  { const W2 = ground(); const w2 = W2.solid('kwWall', 200, 200, 0), q = body({ facing: -Math.PI / 2 + .9 }, [215, 226]), r3 = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 10; i++) q.update(DT, W2, {});
    const toW = Math.atan2(200 - q.y, 200 - q.x), want = Math.sin(Math.atan2(Math.sin(toW - q.facing), Math.cos(toW - q.facing))) < 0 ? -1 : 1; q.leanOn(w2, { wall: true }); let early = 0, rollJump = 0, last = 0;
    for (let i = 0; i < 200; i++) { q.update(DT, W2, {}); const st = q.rigState({ frame: true }); r3.update(DT, st); if (!q._kwUp && (st.leanWall || st.leanTop)) early++; const rl = st.roll || 0; rollJump = Math.max(rollJump, Math.abs(rl - last)); last = rl; }
    check('a wall lean walked up to: the shoulder that was nearer kept, no lean till it is there, the roll eased', q.rigState().leanWall === want && early === 0 && rollJump < .05, `side ${q.rigState().leanWall} of ${want}, ${early} steps early, roll ${f2(rollJump)} in a step at the most`); }
  { const { map: M2, c: c2 } = counter(15), small = body({ facing: -Math.PI / 2, size: .5 }, [200, 210]); for (let i = 0; i < 10; i++) small.update(DT, M2, {});
    check('a top over its chest is none to lean on', !small.leanOn(c2) && !small.leaning); }
  { const { map, c } = counter(14), m = body({ facing: -Math.PI / 2, lively: true, guard: true, aim: true }, [200, 212]); for (let i = 0; i < 10; i++) m.update(DT, map, {}); m.leanOn(c); let fid = 0, cmb = 0; for (let i = 0; i < 120 * 25; i++) { m.update(DT, map, i > 2000 ? { block: true, aim: true } : {}); if (m.fidget) fid++; if (m.guarding || m.aiming) cmb++; }
    check('leaning, a lively body does not fidget nor sit down, and neither guards nor aims', fid === 0 && cmb === 0 && !!m.leaning, `${fid} steps fidgeting, ${cmb} guarding or aiming`); }
  { const { map, c } = counter(18), m = body({ facing: -Math.PI / 2 }, [200, 212]), rg = new E.Humanoid({ seed: 3 }); for (let i = 0; i < 10; i++) m.update(DT, map, {}); const ok = m.leanOn(c); for (let i = 0; i < 240; i++) { m.update(DT, map, {}); rg.update(DT, m.rigState({ frame: true })); }
    const off = Math.max(Math.abs(rg.J.elbowL[2] - 18.7), Math.abs(rg.J.elbowR[2] - 18.7)); check('on a higher top it takes, the elbows rest on it', ok && off < .5, `${f2(off)} off the top at the most`); }
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-kneel: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-kneel: all passed');
