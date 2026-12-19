// The bonk (engine/my-3d2dge.js: E.Mover's bonk, section 17s): the ground views' body, met with a wall flat out, bounces
// off it, sits down hard and shakes it off. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a sprint, a long jump and a dive at a wall end as ever, with no new word in
//      the rig's state and nothing of the bonk on the body
//   2. a full sprint into a wall: thrown back, sitting, shaking it off, each for its time, with no control; bonked on the
//      one step; its face kept to the wall; and its numbers (bonkBack, bonkUp, bonkSit, bonkShake, bonkAt)
//   3. what is no bonk: a walk and a run (they push at it, with lively), a slant, a kerb and a low wall
//   4. in the air: a jump out of a sprint, a long jump and a dive bonk; the dive sits down too, where without bonk it
//      lands on its feet
//   5. which wins: a lip in reach is caught, a jump pressed just before the wall is the wall kick or the hold, a block it
//      can push is pushed; a block it cannot is a wall
//   6. ways out and in: a jump press as it sits gets it up at once; a hit takes it; the ground gone from under it, it
//      falls and sits again; no dive, dodge, pick-up or twirl starts in one; respawn clears it
//   7. the rig: the new word beside what the figure has today (hurt, then sit), every joint a number
//   8. random input among walls: every number a number, never stuck in a bonk, the same run from the same seed
// Usage: node tools/moves/mover-bonk.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
E.SHAPES.tall = { parts: [['box', 'oak', [0, 0, 0], [16, 16, 30]]] };
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 } }, LEGEND = { '#': 1, a: 2, b: 3, T: 4, '~': { floor: 'water', block: true } };
const W = 60, row = (s = '') => s + '.'.repeat(W - s.length), FIELD = Array.from({ length: 20 }, () => row());
/** a field with a wall of ch right across it from column 30 on (its face at x 480): every row the same */
const wall = (ch = '#', from = 30, n = 4) => new E.TileMap({ rows: FIELD.map(() => row('.'.repeat(from) + ch.repeat(n))), legend: LEGEND, types: TYPES });
const FACE = 480 - 5;   // where a body of radius 5 stands against that wall
const bodyOf = (o = {}) => new E.Mover(Object.assign({ x: 300, y: 136, r: 5 }, o));
const sprint = { move: [1, 0], sprint: true }, jog = { move: [1, 0] };
/** run a body: go(i, m) is step i's intent. Gives its states in order (bonking, or what else has it), the step each
 *  began on, how many steps it was bonked, and the words its rig state said */
function run(m, steps, go, { map = wall(), each = null, rig = null } = {}) {
  const R = { m, map, seq: [], at: [], bonks: 0, words: new Set(), nan: 0 }; let last = null;
  for (let i = 0; i < steps; i++) {
    m.update(DT, map, typeof go === 'function' ? go(i, m) : go);
    const rs = m.rigState(); for (const k in rs) if (rs[k] !== undefined && rs[k] !== false && rs[k] !== null) R.words.add(k);
    if (rig) { rig.update(DT, rs); for (const k in rig.J) if (rig.J[k] && !rig.J[k].every(Number.isFinite)) R.nan++; }
    if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite)) R.nan++;
    if (m.bonked) R.bonks++;
    const st = m.bonking || (m.hanging ? 'hanging' : m.wall ? 'on the wall' : m.shoving ? 'shoving' : m.action ? m.action.name : m.trick || (m.stun > 0 || m.downed ? 'knocked' : 'free'));
    if (st !== last) { R.seq.push(st); R.at.push(i); last = st; }
    if (each) each(i, m, rs, R);
  }
  return R;
}
const span = (R, name) => { const k = R.seq.indexOf(name); return k < 0 ? 0 : ((R.at[k + 1] === undefined ? Infinity : R.at[k + 1]) - R.at[k]) * DT; };
const longFrom = x => (i, m) => ({ move: [1, 0], crouch: !!m._c && i < m._c + 5, jumpPressed: !!m._c && i === m._c + 3, _: !m._c && m.x > x && (m._c = i + 1) }), longJump = longFrom(395);
const dive = (i, m) => { if (!m._d && m.x > 444) { m._d = 1; m.dive(); } return jog; };

console.log('1. asked for nothing');
{
  const s = run(bodyOf(), 300, sprint), l = run(bodyOf({ acrobatics: true }), 400, longJump), d = run(bodyOf({ acrobatics: true }), 400, dive);
  const none = R => !R.words.has('bonk') && R.m.bonking === undefined && !R.seq.some(q => q === 'back' || q === 'sit' || q === 'shake');
  check('a sprint at a wall stops dead at it, as ever', none(s) && !s.bonks && near(s.m.x, FACE) && s.seq.join(' ') === 'free', `${s.seq.join(' ')}, at ${f1(s.m.x)}`);
  check('a long jump at a wall stops at it and comes down, as ever', none(l) && !l.bonks && near(l.m.x, FACE) && l.seq.includes('long'), l.seq.join(' '));
  check('a dive at a wall bounces off it and lands on its feet, as ever', none(d) && d.bonks === 1 && d.seq.join(' ') === 'free dive free' && !d.words.has('sit'), `${d.seq.join(' ')}, bonked ${d.bonks} step`);
}

console.log('2. a full sprint into a wall');
{
  let moved = 0, faced = true, top = 0, far = 1e9;
  const R = run(bodyOf({ bonk: true }), 308, sprint, { each: (i, m) => { if (m.bonking) { top = Math.max(top, m.z); far = Math.min(far, m.x); if (Math.abs(m.facing) > 1e-9) faced = false; } } });
  const k = R.seq.indexOf('back');
  check('it is thrown back, sits, shakes it off and is free again, in that order', R.seq.slice(0, 5).join(' ') === 'free back sit shake free', R.seq.slice(0, 6).join(' '));
  check('bonked is true on the one step it meets the wall', R.bonks >= 1 && R.seq.filter(q => q === 'back').length === R.bonks, `${R.bonks} step(s) for ${R.seq.filter(q => q === 'back').length} bonk(s)`);
  check('it sits for bonkSit and shakes for bonkShake', near(span(R, 'sit'), .45, .02) && near(span(R, 'shake'), .35, .02) && span(R, 'back') > .15 && span(R, 'back') < .4, `back ${f2(span(R, 'back'))} s, sit ${f2(span(R, 'sit'))} s, shake ${f2(span(R, 'shake'))} s`);
  check('thrown back off the wall a little way and a little up, its face kept to the wall', faced && top > 3 && top < 12 && far < FACE - 12 && far > FACE - 40, `${f1(FACE - far)} back, ${f1(top)} up`);
  // the stick does nothing meanwhile: the same bonk with the stick thrown about
  const A = run(bodyOf({ bonk: true }), k >= 0 ? R.at[k + 3] : 1, sprint), B = run(bodyOf({ bonk: true }), k >= 0 ? R.at[k + 3] : 1, (i, m) => m.bonking ? { move: [Math.cos(i), Math.sin(i)], sprint: i % 2 === 0, crouch: i % 7 === 0 } : sprint);
  check('it has no control meanwhile: the stick thrown about changes nothing', near(A.m.x, B.m.x, 1e-9) && near(A.m.y, B.m.y, 1e-9) && B.m.facing === 0, `at ${f2(B.m.x)}, ${f2(B.m.y)}`);
  const N = run(bodyOf({ bonk: true, bonkBack: 100, bonkUp: 140, bonkSit: .2, bonkShake: .1 }), 330, sprint); let top2 = 0; run(bodyOf({ bonk: true, bonkBack: 100, bonkUp: 140 }), 300, sprint, { each: (i, m) => { if (m.bonking === 'back') top2 = Math.max(top2, m.z); } });
  check('its numbers are the body\'s: bonkBack, bonkUp, bonkSit, bonkShake', near(span(N, 'sit'), .2, .02) && near(span(N, 'shake'), .1, .02) && top2 > 12, `sit ${f2(span(N, 'sit'))} s, shake ${f2(span(N, 'shake'))} s, ${f1(top2)} up`);
  const hi = run(bodyOf({ bonk: true, bonkAt: 200 }), 300, sprint), lo = run(bodyOf({ bonk: true, bonkAt: 60 }), 300, jog);
  check('bonkAt is the speed it takes: over a sprint\'s, a sprint stops dead; under a run\'s, a run bonks', !hi.bonks && near(hi.m.x, FACE) && lo.bonks >= 1, `${hi.seq.join(' ')}; ${lo.seq.slice(0, 4).join(' ')}`);
}

console.log('3. what is no bonk');
{
  const w = run(bodyOf({ bonk: true }), 500, { move: [.4, 0] }), r = run(bodyOf({ bonk: true }), 400, jog), p = run(bodyOf({ bonk: true, lively: true }), 500, jog);
  check('a walk and a run stop at the wall, as ever', !w.bonks && !r.bonks && near(w.m.x, FACE) && near(r.m.x, FACE) && w.seq.join(' ') === 'free' && r.seq.join(' ') === 'free');
  check('and a lively body pushes at it, as ever', !p.bonks && !!p.m.pushing && p.words.has('push'), [...p.words].filter(k => k === 'push').join(' ') || 'no push');
  const s = run(bodyOf({ bonk: true }), 300, { move: [1, 1], sprint: true });
  check('a sprint at a slant slides along the wall', !s.bonks && s.m.y > 250 && near(s.m.x, FACE, .5), `at ${f1(s.m.x)}, ${f1(s.m.y)}`);
  const kerb = run(bodyOf({ bonk: true, climb: false }), 300, sprint, { map: wall('a') }), low = run(bodyOf({ bonk: true }), 300, sprint, { map: wall('b') }), tall = run(bodyOf({ bonk: true }), 300, sprint, { map: wall('T') });
  check('a kerb 12 high is no wall to bonk on; one 24 high and one 100 high are', !kerb.bonks && low.bonks >= 1 && tall.bonks >= 1, `${kerb.seq.join(' ')}; ${low.seq.slice(0, 3).join(' ')}; ${tall.seq.slice(0, 3).join(' ')}`);
}

console.log('4. in the air');
{
  const on = { bonk: true, acrobatics: true };
  // a jump at a run, and one out of a sprint 40 short of the wall: in the air it slows toward its run, under bonkAt
  const jump = (c, from) => run(bodyOf({ bonk: true, climb: false }), 300, (i, m) => Object.assign({ jumpPressed: !m._p && m.x > from && (m._p = 1) }, c));
  const jr = jump(jog, 440), js = jump(sprint, 435), jw = jump(sprint, 471);
  check('a jump at a run, and one out of a sprint that has slowed in the air, stop at the wall as ever', !jr.bonks && !js.bonks && near(jr.m.x, FACE) && near(js.m.x, FACE), `${jr.seq.join(' ')}; ${js.seq.join(' ')}`);
  check('a jump out of a sprint right at the wall is still flat out: a bonk, in the air', jw.bonks >= 1 && jw.seq.slice(0, 3).join(' ') === 'free back sit', jw.seq.slice(0, 4).join(' '));
  const l = run(bodyOf(on), 400, longJump);
  check('a long jump bonks', l.bonks === 1 && l.seq.join(' ').startsWith('free long back sit shake free'), l.seq.join(' '));
  const d = run(bodyOf(on), 420, dive);
  check('a dive bonks, and sits down too', d.bonks === 1 && d.seq.join(' ').startsWith('free dive back sit shake free') && d.words.has('sit'), d.seq.join(' '));
}

console.log('5. which wins');
{
  // a wall 48 high, met near the top of a long jump: its hands come to the lip. Met at the jump's end, they never do
  const L = { bonk: true, acrobatics: true, ledge: true }, lip = run(bodyOf(L), 400, longFrom(432)), noLip = run(bodyOf(L), 400, longFrom(432), { map: wall('T') }), late = run(bodyOf(L), 400, longJump), off = run(bodyOf({ bonk: true, acrobatics: true }), 400, longFrom(432));
  check('a lip its hands will reach on this jump is caught', lip.seq.includes('hanging') && !lip.bonks, lip.seq.join(' '));
  check('a wall too tall for that, a jump that meets the wall too low, and a body that catches no lips: a bonk', noLip.bonks === 1 && late.bonks === 1 && off.bonks === 1 && ![noLip, late, off].some(R => R.seq.includes('hanging')), `${noLip.seq.slice(0, 4).join(' ')}; ${late.seq.slice(0, 4).join(' ')}; ${off.seq.slice(0, 4).join(' ')}`);
  // a jump out of a sprint, and a second press just before the wall
  const press = o => run(bodyOf(Object.assign({ bonk: true, climb: false }, o)), 300, (i, m) => ({ move: [1, 0], sprint: true, jumpPressed: (!m._p && m.x > 468 && (m._p = i)) || (!!m._p && i === m._p + 3) }), { map: wall('T') });
  const kick = press({ acrobatics: true }), hold = press({ climbAny: true, staminaMax: 100 }), none = press({});
  check('a jump pressed just before the wall is the wall kick', kick.seq.includes('wallkick') && !kick.bonks, kick.seq.join(' '));
  check('or takes hold of the wall, on a body that climbs any', hold.seq.includes('on the wall') && !hold.bonks, hold.seq.join(' '));
  check('and on a body with neither, the press changes nothing: a bonk', none.bonks >= 1, none.seq.slice(0, 4).join(' '));
  // a block in the way: one it can push, and one it cannot
  const block = pushable => { const map = wall('#', 50); const s = map.solid('tall', 420, 136, 0); s.pushable = pushable; return map; };
  const push = run(bodyOf({ bonk: true, shove: true }), 300, sprint, { map: block(true) }), fixed = run(bodyOf({ bonk: true, shove: true }), 300, sprint, { map: block(false) });
  check('a block it can push is pushed; one it cannot is a wall, and a bonk', push.seq.includes('shoving') && !push.bonks && fixed.bonks >= 1, `${push.seq.join(' ')}; ${fixed.seq.slice(0, 4).join(' ')}`);
}

console.log('6. ways out and in');
{
  const plain = run(bodyOf({ bonk: true }), 300, sprint), quick = run(bodyOf({ bonk: true }), 300, (i, m) => ({ move: [1, 0], sprint: true, jumpPressed: m.bonking === 'sit' && !m._p && (m._p = 1) }));
  check('a jump press as it sits gets it up as soon as its slide has stopped', span(quick, 'sit') < .15 && span(plain, 'sit') > .4 && quick.seq.slice(0, 4).join(' ') === 'free back sit shake', `sat ${f2(span(quick, 'sit'))} s for ${f2(span(plain, 'sit'))}`);
  const hit = run(bodyOf({ bonk: true }), 300, (i, m) => { if (m.bonking === 'sit' && !m._h) { m._h = 1; m._got = m.knock(Math.PI, { down: true }); } return sprint; });
  check('a hit takes it: it is no time in which hits miss', hit.m._got === true && hit.seq.join(' ').startsWith('free back sit knocked'), hit.seq.slice(0, 6).join(' '));
  // a top 24 high and four cells wide, a wall on it: thrown back off the wall, pushed off the top's edge as it sits
  const map = new E.TileMap({ rows: FIELD.map(() => row('.'.repeat(26) + 'bbbb' + '####')), legend: LEGEND, types: TYPES });
  const off = run(bodyOf({ bonk: true, x: 16 * 26 + 8, z: 24 }), 400, (i, m) => { if (m.bonking === 'sit' && !m._s) { m._s = 1; m.x = 16 * 26 - 12; } return sprint; }, { map });
  check('the ground gone from under it as it sits, it falls and sits again', off.seq.join(' ').startsWith('free back sit back sit shake free') && off.m.z === 0, off.seq.join(' '));
  const tries = run(bodyOf({ bonk: true, acrobatics: true, grab: true }), 300, (i, m) => { if (m.bonking) { m._n = (m._n || 0) + (m.dive() ? 1 : 0) + (m.dodge(0) ? 1 : 0) + (m.take({ x: m.x + 8, y: m.y, z: 0, r: 4, h: 8 }) ? 1 : 0) + (m.twirl && m.twirl() ? 1 : 0); } return sprint; });
  check('no dive, dodge, pick-up or twirl starts in one', !tries.m._n && tries.seq.slice(0, 4).join(' ') === 'free back sit shake', `${tries.m._n || 0} started; ${tries.seq.slice(0, 5).join(' ')}`);
  const sp = bodyOf({ bonk: true }); run(sp, 300, (i, m) => m.bonking === 'sit' ? (m._stop = 1, sprint) : sprint, { each: (i, m) => { if (m.bonking === 'sit' && !m._r) { m._r = 1; m.respawn(); } } });
  check('respawn clears it', sp._r === 1 && !!sp.lastSafe);
  const R2 = bodyOf({ bonk: true }); let cleared = false; for (let i = 0; i < 300 && !cleared; i++) { R2.update(DT, wall(), sprint); if (R2.bonking === 'sit') { R2.respawn(); cleared = R2.bonking === null && R2.onGround; } }
  check('and it stands free where it last stood safe', cleared);
}

console.log('7. the rig');
{
  const rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }), said = { back: new Set(), sit: new Set(), shake: new Set() };
  const R = run(bodyOf({ bonk: true }), 320, sprint, { rig, each: (i, m, rs) => { if (m.bonking) { for (const k in rs) if (rs[k] !== undefined && rs[k] !== false && rs[k] !== null) said[m.bonking].add(k); if (rs.bonk !== m.bonking) said[m.bonking].add('WRONG'); } else if ('bonk' in rs) said.back.add('LEFT'); } });
  check('its state says bonk: back, sit, shake, and only while it lasts', said.back.has('bonk') && said.sit.has('bonk') && said.shake.has('bonk') && ![said.back, said.sit, said.shake].some(s => s.has('WRONG') || s.has('LEFT')));
  check('beside the new word, what the figure has today: the flinch, then sitting', said.back.has('hurt') && !said.back.has('sit') && said.sit.has('sit') && !said.sit.has('hurt') && !said.shake.has('sit') && !said.shake.has('hurt'), `back: ${[...said.back].filter(k => 'hurt sit expr'.includes(k)).join(' ')}; sit: ${[...said.sit].filter(k => 'hurt sit expr'.includes(k)).join(' ')}`);
  check('every joint a number', R.nan === 0, `${R.nan}`);
}

console.log('8. random input among walls');
{
  const rows = FIELD.map((r, y) => row('.'.repeat(6) + (y % 6 < 3 ? '####' : 'bbbb') + '.'.repeat(10) + 'TT' + '.'.repeat(8) + (y % 5 === 0 ? '....' : 'aaaa') + '.'.repeat(8) + '####'));
  const once = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, sum = 0, bonks = 0, longest = 0, cur = 0;
    const m = bodyOf(Object.assign({ x: 240, y: 152 }, o)), map = new E.TileMap({ rows, legend: LEGEND, types: TYPES });
    const R = run(m, 24000, i => { if (i % 30 === 0) { const a = Math.floor(rnd() * 8) * Math.PI / 4; c = { move: rnd() < .1 ? [0, 0] : [Math.cos(a), Math.sin(a)], sprint: rnd() < .8, jumpPressed: rnd() < .3, crouch: rnd() < .1 }; } else c = Object.assign({}, c, { jumpPressed: false }); return c; }, { map, each: (i, q) => {
      if (q.bonked) bonks++; cur = q.bonking ? cur + 1 : 0; longest = Math.max(longest, cur); sum = (sum * 31 + Math.round(q.x * 100) + Math.round(q.y * 100) * 3 + Math.round(q.z * 100) * 7) % 2147483647; if (q.inHazard) q.respawn();
    } });
    return { nan: R.nan, sum, bonks, longest };
  };
  for (const o of [{ bonk: true }, { bonk: true, acrobatics: true, analog: true, ledge: true }, { bonk: true, acrobatics: true, climbAny: true, glide: true, staminaMax: 100, lively: true, grab: true }]) {
    const a = once(5, o), b = once(5, o);
    check(`${JSON.stringify(o)}: 24000 steps`, !a.nan && a.sum === b.sum && a.bonks >= 1 && a.longest * DT < 2.5, `${a.bonks} bonks, the longest ${f2(a.longest * DT)} s, numbers that are none ${a.nan}, the same run twice ${a.sum === b.sum}`);
  }
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nmover-bonk: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nmover-bonk: all passed');
process.exit(problems.length ? 1 : 0);
