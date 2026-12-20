// The analog body and the natural gait (engine/my-3d2dge.js: E.Mover's analog, section 17q; E.Humanoid's state gait,
// section 11; Body.stepDown, section 16): each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: no new word in the rig's state, the walk's two speeds, the fall off a step
//   2. its speed follows the stick from a creep to run and the trigger on to sprintSpeed, from an intent and from an input
//   3. weight: it gathers speed and brakes within analogAccel and analogBrake, leaning into it and back against it
//   4. turns: at a run an arc, banked to the side it turns to; from a stand on the spot
//   5. the skid: a run thrown the other way brakes along its slide, then goes back; and turned back along a wall, at any pace
//   6. the lock: its face stays on the thing whichever way it goes, slower backward, sword ready
//   7. out of a roll running; a jump onto a low step as it runs, and off a drop its jump lands unhurt
//   8. hurt, wading, crawling and out of breath: each slower by what the manual says, with no sprint, and said to the rig
//   9. afloat, along a lip and at a crate it goes as fast as the stick is pushed
//  10. the figure: a foot on the ground does not slide at any speed, no limb stretches, hips and shoulders turn against
//      each other; a stop ends on both feet, at rest
//  11. uneven ground (state ground): up and down steps on its feet, each foot on its own step; hands and knees too;
//      moved a long way in one step (a respawn), its feet start from where it stands now
//  12. what its head turns to as it comes by (notice): looked at for a while, then let be; one that moves, for longer
//  13. drawn: wading in every view and both styles, the surface's alpha put back; crawling, limping, a blade put away;
//      a wading rig of any size as deep as the water is
//  14. random input and hits over steps, water, walls and crates: every number a number, the same run from the same seed
// Usage: node tools/moves/mover-analog.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e, hyp = Math.hypot;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 6: { h: 3 }, 7: { h: 6 }, 8: { h: 9 } };
const LEGEND = { '#': 1, a: 2, b: 3, 1: 6, 2: 7, 3: 8, '@': 'hero', '~': { floor: 'water', block: true }, '-': { floor: 'shallows' }, m: { floor: 'mud' } };
const W = 80, row = (s = '') => s + '.'.repeat(W - s.length), FIELD = Array.from({ length: 24 }, () => row());
/** a field with these rows of it from row r0 on */
const field = (r0, ...mid) => FIELD.map((r, i) => mid[i - r0] !== undefined ? row(mid[i - r0]) : r);
const mapOf = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const right = { move: [1, 0] }, still = { move: [0, 0] }, mid = { x: 200, y: 190, r: 5 };
const bodyOf = (o = {}) => new E.Mover(Object.assign({}, mid, { analog: true }, o)), speed = m => hyp(m.vx, m.vy);
/** run a body: go(i, m) gives step i's intent; each(i, m, rs) reads it, after the rig's own step where there is a rig */
function run(m, steps, go, { map = mapOf(FIELD), rig = null, each = null, state = null } = {}) {
  for (let i = 0; i < steps; i++) {
    m.update(DT, map, typeof go === 'function' ? go(i, m) : go);
    const rs = m.rigState(state ? state(m, map) : undefined); if (rig) rig.update(DT, rs);
    if (each) each(i, m, rs);
  }
  return m;
}

console.log('\nThe analog body and the natural gait (engine/my-3d2dge.js, sections 11 and 17q)\n');

// --- 1. asked for nothing ---
{
  const NEW = ['gait', 'lean', 'bank', 'tired', 'limp', 'wade', 'halt'], plain = bodyOf({ analog: false }), words = new Set(), tops = [];
  for (const k of [.3, .6, 1]) { run(plain, 120, { move: [k, 0] }, { each: (i, m, rs) => NEW.forEach(w => { if (w in rs) words.add(w); }) }); tops.push(speed(plain)); plain.x = 200; }
  check('a body that asks for nothing has none of it: no new word in its rig\'s state, no lean, no bank', !words.size && !plain.lean && !plain.bank && !plain.tired && !plain.wading && !plain.crawling, [...words].join(' '));
  check('and walks or runs, the stick\'s push past the half choosing which, as ever', near(tops[0], plain.walk) && near(tops[1], plain.run) && near(tops[2], plain.run), tops.map(f1).join(', '));
  const rows = field(10, '.'.repeat(14) + '2222', '.'.repeat(14) + '2222', '.'.repeat(14) + '2222'), off = o => { const m = bodyOf(Object.assign({ analog: false, x: 264, y: 184, z: 6, step: 6 }, o)); let air = 0; run(m, 120, right, { map: mapOf(rows), each: (i, m) => { if (!m.onGround) air++; } }); return air; };
  const A = off({}), B = off({ stepDown: 6 });
  check('off a low step it falls, as ever; with stepDown its height it walks down and never leaves the ground', A > 3 && B === 0, `${A} steps in the air, then ${B}`);
  const still0 = new E.Humanoid({ seed: 3 }), still1 = new E.Humanoid({ seed: 3 }); let same = true;
  for (let i = 0; i < 240; i++) { const s = { x: i * .6, y: 0, vx: 72, facing: 0, air: i > 180 }; still0.update(DT, s); still1.update(DT, Object.assign({ gait: false, lean: 0, bank: 0, tired: 0, limp: 0, wade: 0, halt: false, sheathe: false }, s)); if (JSON.stringify(still0.J) !== JSON.stringify(still1.J)) same = false; }
  check('a rig given every new word at nothing stands joint for joint as one given none', same);
}

// --- 2. speed ---
{
  const at = (k, sprint, o) => speed(run(bodyOf(o), 300, { move: [k, 0], sprint }));
  const v = [.1, .2, .4, .6, .8, 1].map(k => at(k, 0)), up = v.every((x, i) => !i || x > v[i - 1]);
  check('the stick\'s push sets its speed: a creep at a touch, its run at the end', up && v[0] > 4 && v[0] < 12 && near(v[5], 85, .1), v.map(f1).join(', '));
  const t = [0, .25, .5, .75, 1].map(k => at(1, k)); check('and the trigger\'s travel takes it on to a sprint', t.every((x, i) => near(x, 85 + 40 * i / 4, .2)) && near(at(1, true), 125, .2), t.map(f1).join(', '));
  check('half a stick does not sprint however hard the trigger is pulled', at(.35, 1) < 40, f1(at(.35, 1)));
  const soft = at(.5, 0), bent = at(.5, 0, { analogCurve: 2 }); check('analogCurve gives the slow end of the stick more room, and the end of it the same run', bent < soft * .7 && near(at(1, 0, { analogCurve: 2 }), 85, .1), `${f1(soft)}, then ${f1(bent)} at half`);
  const pad = (held, val) => ({ map: { sprint: [], walk: [], jump: [], crouch: [] }, move: () => [1, 0], down: a => held.includes(a), pressed: () => false, value: a => a === 'sprint' ? val : 0 }), view = { screenDirToGround: (x, y) => [x, y] };
  const by = (held, val) => { const m = bodyOf(), M = mapOf(FIELD); for (let i = 0; i < 300; i++) m.update(DT, M, pad(held, val), view); return speed(m); };
  check('from an input: value(\'sprint\') is the trigger, and the action walk, held, half the stick', near(by(['sprint'], .5), 105, .2) && by(['walk'], 0) < 40 && by(['walk'], 0) > 20, `${f1(by(['sprint'], .5))}, ${f1(by(['walk'], 0))}`);
}

// --- 3. weight ---
{
  const m = bodyOf(); let v0 = 0, most = 0, t90 = 0, lean = 0; run(m, 240, right, { each: (i, m) => { const v = speed(m); most = Math.max(most, (v - v0) / DT); v0 = v; if (!t90 && v > 76.5) t90 = (i + 1) * DT; lean = Math.max(lean, m.lean); } });
  check('it gathers speed over a few steps, no faster than analogAccel lets it, leaning into it', t90 > .18 && t90 < .45 && most <= m.analogAccel * 1.16 && lean > .08 && lean < .3, `nine tenths of its run in ${f2(t90)} s, ${f2(lean)} rad`);
  const x0 = m.x; let end = 0, back = 0, over = 0; v0 = speed(m); run(m, 120, still, { each: (i, m) => { const v = speed(m); over = Math.max(over, (v0 - v) / DT); v0 = v; if (!end && v === 0) end = (i + 1) * DT; back = Math.min(back, m.lean); } });
  check('let go, it stops over a few steps, leaning back against it, and stays stopped', end > .12 && end < .35 && over <= m.analogBrake * 1.01 && back < -.1 && m.x - x0 > 5 && m.x - x0 < 14 && speed(m) === 0, `${f2(end)} s and ${f1(m.x - x0)} units, ${f2(back)} rad`);
}

// --- 4. turns ---
{
  for (const s of [1, -1]) {
    const m = run(bodyOf(), 240, right); let bank = 0, slow = 99, h0 = 0, rate = 0;
    run(m, 120, { move: [0, s] }, { each: (i, m) => { if (Math.abs(m.bank) > Math.abs(bank)) bank = m.bank; slow = Math.min(slow, speed(m)); const h = Math.atan2(m.vy, m.vx); rate = Math.max(rate, Math.abs(h - h0) / DT); h0 = h; } });
    check(`at a run it turns ${s > 0 ? 'right' : 'left'} in an arc, banked to that side, and loses a little speed`, bank * s > .12 && rate < m.analogTurn * 1.15 && slow > 50 && slow < 82 && near(m.facing, s * Math.PI / 2, .02), `bank ${f2(bank)}, ${f1(rate)} rad/s at most, ${f1(slow)} at the slowest`);
  }
  const m = bodyOf(); let moved = 0; run(m, 60, { move: [-1, 0] }, { each: (i, m) => { if (Math.abs(E.angDiff(m.facing, Math.PI)) > .9) moved = hyp(m.x - 200, m.y - 190); } });
  check('from a stand it comes round before it goes', moved < 3 && m.vx < -50, `${f2(moved)} units by the time it has nearly turned`);
}

// --- 5. the skid ---
{
  const m = run(bodyOf(), 240, right), x0 = m.x; let sk = 0, far = 0, told = 0, steered = 0, back = 0;
  run(m, 200, { move: [-1, 0] }, { each: (i, m, rs) => { if (m.skidding) { sk++; if (rs.skid) told++; steered = Math.max(steered, Math.abs(m.vy)); } far = Math.max(far, m.x - x0); if (!back && m.vx < -60) back = (i + 1) * DT; } });
  check('thrown the other way at a run, its feet brake along its slide, its rig told, and it runs back', sk > 15 && sk < 60 && told === sk && steered < .5 && far > 6 && far < 20 && back > .25 && back < .7 && near(m.vx, -85, .2), `${f2(sk * DT)} s and ${f1(far)} units of skid, back at 60 after ${f2(back)} s`);
  const slow = run(bodyOf(), 240, { move: [.4, 0] }); let s2 = 0; run(slow, 100, { move: [-.4, 0] }, { each: (i, m) => { if (m.skidding) s2++; } }); check('at a walk it just turns round', s2 === 0);
  // along a wall, pushing into it: the stick turned back at any pace, off a little or a lot, and half a second on it goes the new way (it slid on the old one at 35 a second, for as long as the wall ran)
  const WALL = mapOf(field(0, ...Array(10).fill('#'.repeat(W)))), left = []; for (const k of [.3, .45, .6, .8, 1]) for (const into of [0, .1, .34, .7]) { const w = bodyOf({ y: 166 }); run(w, 120, { move: [k * .9, -k * .3] }, { map: WALL }); const on = w.hitWall; run(w, 60, { move: [-Math.cos(into), -Math.sin(into)] }, { map: WALL }); left.push([on, w.vx]); }
  check('turned back along a wall it goes the new way at once, whatever its pace was', left.every(([on, v]) => on && v < -30), `${left.filter(([, v]) => v < -30).length} of ${left.length}, the slowest at ${f1(Math.max(...left.map(l => l[1])))}`);
}

// --- 6. the lock ---
{
  const T = { x: 200, y: 130 }, m = bodyOf({ lock: T }), ways = { aside: [1, 0], back: [0, 1], in: [0, -1] }, v = {}; let off = 0, skid = 0, ready = true;
  run(m, 60, still, { map: mapOf(FIELD) });
  for (const k in ways) { const b = bodyOf({ lock: T }); run(b, 60, still); run(b, 60, { move: ways[k] }, { each: (i, b, rs) => { off = Math.max(off, Math.abs(E.angDiff(b.facing, Math.atan2(T.y - b.y, T.x - b.x)))); if (b.skidding) skid++; if (rs.stance !== 'ready') ready = false; v[k] = Math.max(v[k] || 0, speed(b)); } }); }
  check('locked onto a thing it keeps its face to it going aside, back and in, its rig\'s stance ready, with no skid', off < .12 && !skid && ready, `${f2(off)} rad off at most`);
  check('at lockSpeed of its run, and slower going backward', near(v.in, 85 * .72, 1) && near(v.aside, 85 * .72, 1.5) && near(v.back, 85 * .72 * .78, 1.5), `in ${f1(v.in)}, aside ${f1(v.aside)}, back ${f1(v.back)}`);
}

// --- 7. rolls, steps and drops ---
{
  const roll = analog => { const m = run(bodyOf({ analog }), 200, right); m.dodge(0); let i = 0, v = 0; run(m, 160, right, { each: (n, m) => { if (m.action) i = n + 1; else if (n === i) v = speed(m); } }); return { t: i * DT, v }; };
  const A = roll(true), B = roll(false); check('out of a roll with the stick still pushed it comes up running, sooner than one that stands up first', A.t < B.t - .04 && A.v > 40, `${f2(A.t)} s against ${f2(B.t)}, at ${f1(A.v)}`);
  const at = (rows, o, jumpAt) => { const m = bodyOf(Object.assign({ x: 150, y: 184 }, o)), acts = new Set(); let low = 99; run(m, 240, (i, m) => ({ move: [1, 0], jumpPressed: !m._j && m.x > jumpAt && (m._j = 1) }), { map: mapOf(rows), each: (i, m) => { if (m.action) acts.add(m.action.name); if (i > 40) low = Math.min(low, speed(m)); } }); return { m, acts: [...acts], low }; };
  const STEP = field(9, ...Array(5).fill('.'.repeat(14) + 'a'.repeat(20))), up = at(STEP, {}, 211), up0 = at(STEP, { analog: false, vault: 0 }, 211);
  check('a jump at a knee-high step is a jump onto it, its run kept, where the other body climbs', !up.acts.includes('climbUp') && up.m.z === 12 && up.low > 60 && up0.acts.includes('climbUp'), `${up.acts.join(' ') || 'no action'}, then ${up0.acts.join(' ')}`);
  const DROP = field(9, ...Array(5).fill('b'.repeat(14))), dn = at(DROP, { z: 24 }, 217), dn0 = at(DROP, { z: 24, analog: false }, 217);
  check('and at a drop its jump lands unhurt it jumps off, where the other hops down', !dn.acts.includes('hopDown') && !dn.m.hurt && dn.m.z === 0 && dn.m.x > 250 && dn0.acts.includes('hopDown'), `${dn.acts.join(' ') || 'no action'}, then ${dn0.acts.join(' ')}`);
}

// --- 8. hurt, wading, crawling, out of breath ---
{
  let last = null; const keep = (i, m, rs) => { last = rs; };
  const hurt = run(bodyOf({ limp: 1 }), 300, { move: [1, 0], sprint: 1 }, { each: keep });
  check('limp: up to 45% slower, no sprint, and its rig limps', near(speed(hurt), 85 * .55, .3) && !hurt.sprinting && last.limp === 1, f1(speed(hurt)));
  const POND = field(8, ...Array(8).fill('.'.repeat(14) + '-'.repeat(40))), wet = bodyOf({ wade: true }), dry = bodyOf({ wade: ['mud'] }); run(wet, 200, { move: [1, 0], sprint: 1 }, { map: mapOf(POND), each: keep });
  check('wading: up to 40% slower, no sprint, and its rig stands wadeDepth deep', wet.wading === 1 && near(speed(wet), 85 * .6, .3) && !wet.sprinting && near(last.wade, wet.wadeDepth), `${f1(speed(wet))}, ${last.wade} deep`);
  run(dry, 200, right, { map: mapOf(POND) }); check('only on the floors it is told: mud named, the shallows are dry ground', dry.wading === 0 && near(speed(dry), 85, .3));
  run(wet, 60, { move: [-1, 0] }, { map: mapOf(FIELD) }); check('and out of the water it is dry again', wet.wading === 0);
  const down = run(bodyOf({ crawl: true }), 240, { move: [1, 0], crouch: true }, { each: keep });
  check('crawl: crouched and moving it goes on hands and knees at crawlSpeed', down.crawling && last.crawl === 'knees' && near(speed(down), down.sneak * .6, .2), f1(speed(down)));
  run(down, 120, { move: [0, 0], crouch: true }, { each: keep }); check('crouched and still it stays down', last.crawl === undefined && last.pose === 'crouch');
  const tired = bodyOf({ staminaMax: 100 }); let early = 0, late = 0, spent = 0; run(tired, 1900, { move: [1, 0], sprint: 1 }, { each: (i, m) => { if (m.x > 1000) m.x = 200; if (m.sprinting) { if (m.stamina > 60) early = Math.max(early, m.tired); else if (m.stamina < 8) late = Math.max(late, m.tired); } else if (m.exhausted && !spent) spent = i; } });
  check('its breath: nothing shows in a fresh sprint, the last third of it does', early === 0 && late > .3, `${f2(late)} near the end`);
  const jog = bodyOf({ staminaMax: 100 }); jog.stamina = 0; jog.exhausted = true; let v = 99; run(jog, 120, right, { each: (i, m) => { if (i > 70) v = Math.min(v, speed(m)); } }); check('out of it, it drops to a heavy jog, slower than its run', v < 85 * .78 && v > 85 * .6, f1(v));
}

// --- 9. by the stick, afloat and with its hands ---
{
  const SEA = field(4, ...Array(16).fill('.'.repeat(12) + '~'.repeat(60))), swim = (k, sp) => { const m = bodyOf({ x: 300, swim: true }); run(m, 400, { move: [k, 0], sprint: sp }, { map: mapOf(SEA) }); return m.swimming ? speed(m) : -1; };
  const s = [swim(.5, 0), swim(1, 0), swim(1, .5), swim(1, 1)]; check('afloat: a slow stroke at half a stick, swimSpeed at its end, and the trigger on to swimFast', s[0] > 8 && s.every((x, i) => !i || x > s[i - 1] + 2), s.map(f1).join(', '));
  const push = k => { const map = mapOf(FIELD), c = map.solid('crate', 240, 190, 0, { scale: 1.6 }); c.pushable = true; const m = bodyOf({ x: 214, shove: true }), x0 = c.px; run(m, 240, { move: [k, 0] }, { map }); return c.px - x0; };
  const p = [push(.45), push(1)]; check('a crate goes as fast as the stick is pushed', p[0] > 3 && p[1] > p[0] * 1.5, p.map(f1).join(', '));
}

// --- 10. the figure ---
const LIMBS = [['hipL', 'kneeL', 'footL', 'legUpper', 'legLower'], ['hipR', 'kneeR', 'footR', 'legUpper', 'legLower'], ['shL', 'elbowL', 'handL', 'armUpper', 'armLower'], ['shR', 'elbowR', 'handR', 'armUpper', 'armLower']];
const apart = (J, a, b) => hyp(J[a][0] - J[b][0], J[a][1] - J[b][1], J[a][2] - J[b][2]);
const stretch = rig => Math.max(...LIMBS.flatMap(([a, b, c, u, l]) => [Math.abs(apart(rig.J, a, b) - rig.o[u]), Math.abs(apart(rig.J, b, c) - rig.o[l])]));
const foot = (rig, m, k) => { const w = rig._w(rig.J['foot' + k]); return [m.x + w[0], m.y + w[1], rig.J['foot' + k][2]]; };
{
  for (const [name, k, sp] of [['a creep', .25, 0], ['a walk', .42, 0], ['a run', 1, 0], ['a sprint', 1, 1]]) {
    const rig = new E.Humanoid({ weapon: 'sword', cape: true }), slip = []; let was = null, long = 0, down = 0, air = 0, n = 0;
    run(bodyOf(), 700, { move: [k, 0], sprint: sp }, { rig, each: (i, m) => {
      long = Math.max(long, stretch(rig)); const F = [foot(rig, m, 'L'), foot(rig, m, 'R')];
      if (i > 300) { n++; if (F.every(f => f[2] < .3)) down++; if (F.every(f => f[2] >= .3)) air++; if (was) F.forEach((f, j) => { if (f[2] < .12 && was[j][2] < .12) slip.push(hyp(f[0] - was[j][0], f[1] - was[j][1]) / DT); }); }
      was = F; if (m.x > 1100) { m.x -= 800; was = null; }
    } });
    slip.sort((a, b) => a - b); const p90 = slip[Math.floor(slip.length * .9)];
    check(`${name}: a foot on the ground stays where it is, and no limb stretches`, slip.length > 60 && p90 < 1.5 && long < .02, `${f2(p90)} units a second at the ninth tenth, ${slip.length} steps of it; ${long.toFixed(3)} of a limb`);
    if (name === 'a creep' || name === 'a run') check(name === 'a run' ? '  and at a run both feet leave the ground between steps' : '  and at a creep one foot is always down', name === 'a run' ? air / n > .2 && down === 0 : air === 0 && down / n > .1, `${f2(air / n)} of the time in the air, ${f2(down / n)} on both`);
  }
  for (const go of [1, .5]) {
    const rig = new E.Humanoid({}), m = bodyOf(); run(m, 260, { move: [go, 0] }, { rig }); let slid = 0, was = null, t = 0; run(m, 120, still, { rig, each: (i, m) => { const F = [foot(rig, m, 'L'), foot(rig, m, 'R')]; if (speed(m) === 0 && was) slid = Math.max(slid, ...F.map((f, j) => f[2] < .12 && was[j][2] < .12 ? hyp(f[0] - was[j][0], f[1] - was[j][1]) / DT : 0)); was = F; if (!t && speed(m) === 0 && F.every(f => f[2] < .1)) t = (i + 1) * DT; } });
    check(`a stop from ${go === 1 ? 'a run' : 'half the stick'} ends on both feet within half a second`, t > 0 && t < .5 && rig.J.footL[2] < .05 && rig.J.footR[2] < .05 && slid < 30, `${f2(t)} s`);
  }
  const rig = new E.Humanoid({}), m = bodyOf(); let against = 0, n = 0; run(m, 500, right, { rig, each: (i) => { if (i < 250) return; const J = rig.J, h = J.hipR[0] - J.hipL[0], s = J.shR[0] - J.shL[0]; if (Math.abs(h) > .3 && Math.abs(s) > .3) { n++; if (h * s < 0) against++; } } });
  check('its hips and shoulders turn against each other', n > 40 && against / n > .9, `${against} of ${n} steps`);
  let up = 0; for (const when of [0, 7, 19, 31, 43]) { const r = new E.Humanoid({ gait: true }); for (let i = 0; i < 120 + when; i++) r.update(DT, { x: i * .3, y: 0, vx: i < when ? 36 : 0, facing: 0 }); up = Math.max(up, r.J.footL[2], r.J.footR[2]); }
  check('a figure that just stands, or stops with no word of a halt, has both feet on the ground', up < .05, `${f2(up)} off it at most`);
  const a = new E.Humanoid({ gait: true }); for (let i = 0; i < 240; i++) a.update(DT, { x: i * .7, y: 0, vx: 84, facing: 0 }); E.style.gait = true; const b = new E.Humanoid({}); for (let i = 0; i < 240; i++) b.update(DT, { x: i * .7, y: 0, vx: 84, facing: 0 }); delete E.style.gait;
  check('a rig\'s own option gait, and E.style.gait for a whole game, give the same walk', a._gaitW === 1 && JSON.stringify(a.J) === JSON.stringify(b.J));
}

// --- 11. uneven ground ---
{
  const STAIRS = field(9, ...Array(5).fill('.'.repeat(16) + '112233332211')), map = mapOf(STAIRS), ground = (m, map) => ({ ground: (x, y) => map.heightAt(x, y) });
  const rig = new E.Humanoid({}), m = bodyOf({ x: 200, y: 184, step: 3, stepDown: 3 }); let air = 0, top = 0, dz = 0, z0 = null, off = 0, n = 0;
  run(m, 900, { move: [.5, 0] }, { map, rig, state: ground, each: (i, m) => {
    if (!m.onGround) air++; top = Math.max(top, m.z); const hip = m.z + rig.J.hipC[2]; if (z0 !== null) dz = Math.max(dz, Math.abs(hip - z0)); z0 = hip;
    for (const k of ['L', 'R']) { const f = foot(rig, m, k), h = map.heightAt(f[0], f[1]), over = m.z + f[2] - h; if (over < -.6) off++; n++; }
  } });
  check('it walks up a flight of steps and down the far side on its feet', air === 0 && top === 9 && m.z === 0 && m.x > 460, `to ${top}, then x ${f1(m.x)} at ${m.z}`);
  check('its hips rise and sink smoothly, where its own height steps by three', dz < .75, `${f2(dz)} in a step at most`);
  check('its feet stand on the steps and seldom dip into one', off / n < .04, `${off} of ${n}`);
  const s2 = new E.Humanoid({}), st = bodyOf({ x: 0, y: 184 }); const edge = 16 * 16; s2.update(DT, {}); let gap = 0;
  for (let i = 0; i < 200; i++) { const s = { x: edge - 1, y: 184, z: 3, vx: 0, vy: 0, facing: Math.PI / 2, gait: true, ground: (x, y) => map.heightAt(x, y) }; s2.update(DT, s); }
  { const L = s2._w(s2.J.footL), R = s2._w(s2.J.footR), hl = map.heightAt(edge - 1 + L[0], 184 + L[1]), hr = map.heightAt(edge - 1 + R[0], 184 + R[1]); gap = Math.max(Math.abs(3 + s2.J.footL[2] - hl), Math.abs(3 + s2.J.footR[2] - hr)); check('standing across an edge, each foot is down on its own step', hl !== hr && gap < .35, `one at ${hl}, one at ${hr}; ${f2(gap)} off at most`); }
  const kn = bodyOf({ x: 200, y: 184, step: 3, stepDown: 3, crawl: true }), kr = new E.Humanoid({}); let bad = 0; run(kn, 900, { move: [1, 0], crouch: true }, { map, rig: kr, state: ground, each: () => { if (!Object.values(kr.J).every(p => !p || p.every(Number.isFinite))) bad++; } });
  check('on hands and knees it goes over them too', kn.onGround && kn.x > 330 && !bad, `to x ${f1(kn.x)}`); void st;
  // a respawn, a new scene: from a ledge far off and 60 up to the same edge in one step, its feet are under it where it
  // stands now, and find their own steps from there (not eased down from the heights they stood on before)
  const far = new E.Humanoid({ seed: 1 }), here = { x: edge - 1, y: 184 }, at = (p, z) => ({ x: p.x, y: p.y, z, vx: 0, vy: 0, facing: Math.PI / 2, gait: true, ground: (x, y) => x > 2000 ? 60 : map.heightAt(x, y) }); let lift = 0, miss = 0;
  for (let i = 0; i < 200; i++) far.update(DT, at({ x: 4000, y: 184 }, 60));
  for (let i = 0; i < 30; i++) { far.update(DT, at(here, 3)); const F = [foot(far, here, 'L'), foot(far, here, 'R')]; if (!i) lift = Math.max(...F.map(f => Math.abs(f[2]))); miss = Math.max(...F.map(f => Math.abs(3 + f[2] - map.heightAt(f[0], f[1])))); }
  check('moved a long way in one step, its feet are under it at once, and down on their own steps a quarter of a second on', lift < .35 && miss < .35, `${f2(lift)} from its own height as it gets there, then ${f2(miss)} off their steps`);
}

// --- 12. what it notices ---
{
  const post = { x: 320, y: 206, z: 0, h: 20 }, m = bodyOf({ lively: true, notice: [post] }); let seen = 0, look = 0; run(m, 620, { move: [.5, 0] }, { each: (i, m, rs) => { if (m.noticed === post) { seen++; if (rs.lookAt === post) look++; } } });
  check('its head turns to a thing in front of it as it comes by, and is let go once past', seen > 20 && look === seen && m.noticed === null && m.x > post.x, `${f2(seen * DT)} s`);
  const s = bodyOf({ x: 290, lively: true, notice: [post] }); let held = 0; run(s, 720, still, { each: (i, m) => { if (m.noticed) held = (i + 1) * DT; } }); check('one that stays put is looked at for a couple of seconds, then let be', held > 1.8 && held < 3, `${f2(held)} s`);
  const bee = { x: 320, y: 200, z: 10, h: 4 }, w = bodyOf({ x: 290, lively: true, notice: () => [bee] }); let long = 0; run(w, 720, i => { bee.y = 200 + 14 * Math.sin(i * .05); return still; }, { each: (i, m) => { if (m.noticed === bee) long++; } }); check('one that moves is watched for as long as it is near', long > 600, `${f2(long * DT)} of 6 s`);
}

// --- 13. drawn ---
{
  const pen = () => { const calls = []; return { g: new Proxy({ globalAlpha: 1, fillStyle: '', fillRect(x, y, w, h) { calls.push([x, y, w, h, this.fillStyle, this.globalAlpha]); } }, { get: (t, k) => k in t ? t[k] : typeof k === 'string' && !k.startsWith('_') ? () => {} : undefined, set: (t, k, v) => (t[k] = v, true) }), calls }; };
  const views = Object.keys(E.VIEWS || {}).filter(v => v !== 'custom'), states = { wading: { wade: 4.5, vx: 40 }, 'wading, at a stand': { wade: 4.5 }, limping: { limp: 1, vx: 40 }, crawling: { crawl: 'knees', vx: 18 }, 'a blade put away': { sheathe: true }, tired: { tired: 1, vx: 60 }, skidding: { skid: true, vx: -60 } }; let bad = [], n = 0;
  for (const trans of ['alpha', 'dither']) for (const id of views) for (const [name, s] of Object.entries(states)) {
    E.style.trans = trans; const rig = new E.Humanoid({ weapon: 'sword', cape: true, hair: 'ponytail' }); for (let i = 0; i < 90; i++) rig.update(DT, Object.assign({ x: 0, y: 0, vx: 0, vy: 0, facing: .6, gait: true }, s));
    const P = pen(), before = warns.length; try { rig.draw(P.g, 160, 120, E.view ? E.view(id) : E.VIEWS[id]); } catch (e) { bad.push(`${id} ${name}: ${e.message}`); } n++;
    if (P.calls.length < 60 || P.g.globalAlpha !== 1 || P.calls.some(c => !c.slice(0, 4).every(Number.isFinite)) || warns.length > before) bad.push(`${trans} ${id} ${name}: ${P.calls.length} rectangles, alpha ${P.g.globalAlpha}`);
  }
  E.style.trans = 'alpha'; check('it is drawn in every view and both styles, wading, limping, crawling, tired, skidding and its blade put away', views.length > 3 && !bad.length, bad.length ? bad.slice(0, 3).join('; ') : `${n} drawings`);
  // the state's wade is the water's depth in world units, whatever the rig's size: each size drawn from the side at two
  // pixels a unit, wading and on dry ground, and how much lower its head is drawn read back in world units
  const side = new E.View('side', 'Side', 0, 0, 2, 1), sizes = [.75, 1, 1.5, 2], top = (size, wade) => { const r = new E.Humanoid({ seed: 1, size, weapon: null }); for (let i = 0; i < 90; i++) r.update(DT, { x: 0, y: 0, vx: 0, vy: 0, facing: .6, gait: true, wade }); const P = pen(); r.draw(P.g, 160, 200, side); return Math.min(...P.calls.map(c => c[1])); };
  const deep = sizes.map(size => (top(size, 4.5) - top(size, 0)) / -side.bz); check('a wading rig of any size is drawn as deep as the water is', deep.every(d => near(d, 4.5, .26)), `${deep.map(f2).join(', ')} deep in water of 4.5, at sizes ${sizes.join(', ')}`);
  const R = new E.Humanoid({ weapon: 'sword' }), hold = s => { for (let i = 0; i < 90; i++) R.update(DT, Object.assign({ x: 0, y: 0, facing: 0, gait: true }, s)); return R._sheW; }; check('the blade goes to its hip when the game says so, or its hands are on a ledge, and comes back', hold({ sheathe: true }) === 1 && hold({}) === 0 && hold({ hang: true, hangZ: 36, air: true }) === 1 && hold({}) === 0);
}

// --- 14. random ---
{
  const ROWS = field(2, '', '....bbbb....~~~~~~~~....1122332211', '....bbbb....~~~~~~~~....1122332211', '....bbbb....--------....1122332211', '............--------', '', '..aaaa......####', '..aaaa......####', '', '....--------~~~~----', '....--------~~~~----');
  const wild = seed => {
    const R = E.rng(seed), map = mapOf(ROWS), rig = new E.Humanoid({ weapon: 'sword', cape: true, hair: 'ponytail', seed }), post = { x: 260, y: 120 }; map.solid('crate', 320, 150, 0, { scale: 1.4 }).pushable = true;
    const m = new E.Mover({ x: 180, y: 170, r: 5, analog: true, crawl: true, wade: true, acrobatics: true, grab: true, lively: true, swim: true, ledge: true, shove: true, staminaMax: 100, step: 3, stepDown: 3, notice: [post] }); let bad = 0, sum = 0, I = { move: [0, 0] };
    for (let i = 0; i < 6000; i++) {
      if (i % 20 === 0) { const a = R() * Math.PI * 2, k = R() < .2 ? 0 : R(); I = { move: [Math.cos(a) * k, Math.sin(a) * k], sprint: R() < .4 ? R() : 0, crouch: R() < .12, jumpPressed: R() < .2 }; m.lock = R() < .2 ? post : null; m.limp = R() < .15 ? R() : 0; if (R() < .06) m.dodge(a); if (R() < .03) m.knock({ x: m.x + Math.cos(a) * 9, y: m.y + Math.sin(a) * 9 }); if (R() < .05) m.twirl(); }
      m.update(DT, map, I); if (I.jumpPressed) I = Object.assign({}, I, { jumpPressed: false }); if (m.inHazard) m.respawn();
      rig.update(DT, m.rigState({ ground: (x, y) => map.heightAt(x, y) }));
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.lean, m.bank, m.tired, m.wading, m.sprintK].every(Number.isFinite) || Object.values(rig.J).some(p => p && !p.every(Number.isFinite)) || Math.abs(m.lean) > .35 || Math.abs(m.bank) > .35) bad++;
      sum += m.x * 3 + m.y * 7 + m.z + rig.J.handL[0] + rig.J.footR[2];
    }
    return { bad, sum };
  };
  let bad = 0, same = true, err = ''; try { for (const seed of [1, 2, 3, 4, 5, 6]) { const A = wild(seed); bad += A.bad; if (seed < 3 && wild(seed).sum !== A.sum) same = false; } } catch (e) { err = e.stack.split('\n').slice(0, 3).join(' | '); }
  check('six random runs over steps, shallows, deep water, walls and a crate: every number a number, no lean past its limit', !err && bad === 0, err || `${bad} bad steps of 36000`); check('the same seed gives the same run', same && !err);
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 2).join(' | '));
console.log(problems.length ? `\n${problems.length} FAILED:\n  ${problems.join('\n  ')}` : '\nall passed'); process.exit(problems.length ? 1 : 0);
