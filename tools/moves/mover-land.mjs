// A landing by its speed (engine/my-3d2dge.js: E.Mover's landBySpeed, section 17u): the ground views' body lands as hard
// as the speed it met the ground with, on one curve, each case scripted with no browser, at the engine's own 120 steps a
// second.
//   1. asked for nothing, it is what it was: a landing is one of three by how far it fell (.4 over 6, 1 from rollAt,
//      1.2 and hurt from hurtAt), and a whole jump at a run lands in a roll
//   2. one curve: nothing under landFrom, 1 at about landHand, 1.5 at the most, rising with the drop and never in a step
//   3. by its speed, not by how far it fell: a hop lands lighter than a whole jump, the chain's second jump harder, a
//      body flung down hard from no height, a glide like a step; a pound's landing is its own, as ever
//   4. the roll: landed on the move from 1 on it rolls out of it, standing a hand goes down; under 1 it runs on, so a
//      whole jump at a run is run through; knocked, it does not roll
//   5. hurt as ever: fell and hurt are by how far it fell, with the switch as without; a hurt landing is 1 at the least,
//      and no roll
//   6. landFrom and landHand move the curve
//   7. game time: the same drop at 120 and at 240 steps a second lands as hard
//   8. an analog body lands on the same curve
//   9. random input: every number a number, land within its bounds, the same run twice
// Usage: node tools/moves/mover-land.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 } }, LEGEND = { '#': 1, a: 2, b: 3 };
const W = 80, row = (s = '') => s + '.'.repeat(W - s.length), FIELD = Array.from({ length: 40 }, () => row());
const field = (r0, ...mid) => FIELD.map((r, i) => mid[i - r0] !== undefined ? row(mid[i - r0]) : r);
const mapOf = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES }), FLAT = mapOf(FIELD);
const bodyOf = (o = {}) => new E.Mover(Object.assign({ x: 200, y: 320, r: 5 }, o));
const ON = { landBySpeed: true }, EAST = [1, 0];
/** run a body until `steps`: what its landings said. land: the rig's word on the step of its first landing (0: none);
 *  act: the first action it played; fell, hurt: as the body said them; lands: every land it said, in order */
function run(o, go, { steps = 400, map = FLAT, dt = DT, setup = null } = {}) {
  const m = bodyOf(o), R = { m, land: 0, act: null, fell: 0, hurt: false, lands: [], bad: 0 }; if (setup) setup(m);
  for (let i = 0; i < steps; i++) {
    m.update(dt, map, typeof go === 'function' ? go(i, m) : go || {});
    const L = m.rigState().land; if (L > 0) { R.lands.push(L); if (!R.land) R.land = L; } if (!(L >= 0 && L <= 1.5)) R.bad++;
    if (m.action && !R.act) R.act = m.action.name; if (m.fell) R.fell = Math.max(R.fell, m.fell); if (m.hurt) R.hurt = true;
  }
  return R;
}
/** let go from z up, standing or at a run (it is given the run's speed) */
const drop = (o, z, run2 = false, more) => run(Object.assign({ z, onGround: false }, o), run2 ? { move: EAST } : {}, Object.assign({ setup: m => { if (run2) m.vx = 85; } }, more));
const jump = (o, at = 10, ctl = {}) => run(o, i => Object.assign({ jumpPressed: i === at }, ctl));

console.log('1. asked for nothing');
{
  const d = [4, 8, 24, 26, 48, 71, 72, 100].map(z => drop({}, z));
  check('a landing is one of three, by how far it fell', d.map(r => r.land).join(' ') === '0 0.4 0.4 1 1 1 1.2 1.2' && !d[5].hurt && d[6].hurt, d.map((r, i) => `${[4, 8, 24, 26, 48, 71, 72, 100][i]}: ${r.land}`).join(', '));
  const j = jump({}), jr = jump({}, 60, { move: EAST });
  check('a whole jump puts a hand down, and at a run lands in a roll', j.land === 1 && jr.act === 'roll', `standing ${j.land}, at a run the ${jr.act}`);
  check('and the body has no word of a landing by speed', bodyOf().landBySpeed === undefined);
  const off = drop({ landBySpeed: false }, 26);
  check('landBySpeed: false is the same body', off.land === 1);
}

console.log('2. one curve');
{
  const zs = Array.from({ length: 50 }, (_, i) => 2 + i * 2), d = zs.map(z => drop(ON, z).land);
  check('nothing under landFrom', d[0] === 0 && drop(ON, 3).land === 0 && d[2] > 0, `a drop of 2: ${d[0]}, of 3: ${drop(ON, 3).land}, of 6: ${f2(d[2])}`);
  check('it rises with the drop, in one line and never in a step', d.every((v, i) => i === 0 || (v >= d[i - 1] && v - d[i - 1] < .034)) && zs.every((z, i) => near(d[i], Math.min(1.5, Math.max(0, (z - 3) / 61)), .002)), `every 2 of drop, at the most ${f2(Math.max(...d.map((v, i) => i ? v - d[i - 1] : 0)))} more; a drop of z is (z - 3) / 61`);
  check('1 at landHand, twice its height', near(drop(ON, 64).land, 1, .002) && drop(ON, 60).land < 1 && drop(ON, 68).land > 1, `a drop of 60: ${f2(drop(ON, 60).land)}, of 64: ${f2(drop(ON, 64).land)}, of 68: ${f2(drop(ON, 68).land)}`);
  check('1.5 at the most', d[49] === 1.5 && Math.max(...d) === 1.5 && drop(ON, 300, false, { steps: 600 }).land === 1.5, `a drop of 100: ${d[49]}, of 300: ${drop(ON, 300, false, { steps: 600 }).land}`);
  const j = jump(ON);
  check('a whole jump bends its knees and puts no hand down', near(j.land, .5, .03), `${f2(j.land)} (a jump is ${f1(j.fell)} high)`);
  check('a step down, a kerb and a storey are more and more', drop(ON, 5).land < drop(ON, 12).land && drop(ON, 12).land < drop(ON, 48).land && drop(ON, 5).land < .06 && drop(ON, 48).land > .65, [5, 12, 48].map(z => `${z}: ${f2(drop(ON, z).land)}`).join(', '));
}

console.log('3. by its speed, not by how far it fell');
{
  const whole = jump(ON), hop = run(Object.assign({ cut: .45 }, ON), i => ({ jumpPressed: i === 10, jump: i === 10 }));
  check('a hop lands lighter than a whole jump', hop.land > 0 && hop.land < whole.land * .4, `${f2(hop.land)} for ${f2(whole.land)}`);
  // the chain's second jump (acrobatics): a jump again on landing
  const AC = Object.assign({ acrobatics: true }, ON), chain = run(AC, (i, m) => ({ jumpPressed: i === 10 || (i > 10 && m.onGround && !m._2 && !!(m._2 = i)) }), { steps: 300 });
  check('the chain\'s second jump, higher, lands harder than its first', chain.lands.length >= 2 && chain.lands[1] > chain.lands[0] + .1 && chain.lands[1] < 1, chain.lands.slice(0, 2).map(f2).join(' then '));
  // a pound out of a jump: crouch pressed at its top
  const pound = run(AC, (i, m) => ({ jumpPressed: i === 10, crouch: i >= 46 && i < 50 }), { steps: 200, setup: m => { m._w = 1; } }), plain = jump(AC);
  check('a pound\'s landing is its own, as ever', pound.land === 1.1 && plain.land < .6, `${f2(pound.land)} (the jump it began in: ${f2(plain.land)})`);
  // flung down: 10 up, going down at 300
  const flung = run(Object.assign({ z: 10, onGround: false }, ON), {}, { setup: m => { m.vz = -300; } }), flung0 = run({ z: 10, onGround: false }, {}, { setup: m => { m.vz = -300; } });
  check('a body flung down from no height lands hard, where by its fall it was light', flung.land >= 1 && flung0.land === .4, `${f2(flung.land)} for ${flung0.land}, having fallen ${f1(flung.fell)}`);
  // a glide: opened high up, it sinks to the ground
  const glide = run(Object.assign({ glide: true, z: 120, onGround: false }, ON), i => ({ jumpPressed: i === 5 }), { steps: 900 });
  check('a glide comes down like a step', glide.m.onGround && glide.land === 0 && !glide.act, `down from 120 under the sail: land ${glide.land}`);
}

console.log('4. the roll');
{
  const r = drop(ON, 68, true), s = drop(ON, 68), j = jump(ON, 60, { move: EAST }), m40 = drop(ON, 40, true);
  check('landed on the move from 1 on, it rolls out of it', r.act === 'roll' && r.land === 0, `a drop of 68 at a run: the ${r.act}`);
  check('standing, a hand goes down instead', !s.act && s.land >= 1, `land ${f2(s.land)}`);
  check('under 1 it runs on: a whole jump at a run is run through', !j.act && near(j.land, .5, .03) && !m40.act && m40.land > .5 && m40.land < 1, `the jump lands at ${f2(j.land)} and plays nothing; a drop of 40 at a run ${f2(m40.land)}`);
  const k = run(Object.assign({ z: 68, onGround: false }, ON), { move: EAST }, { setup: m => { m.vx = 85; m.stun = 1; } });
  check('knocked, it does not roll', !k.act && k.land >= 1, `land ${f2(k.land)}`);
}

console.log('5. hurt as ever');
{
  const zs = [60, 71, 72, 90, 140], a = zs.map(z => drop(ON, z)), b = zs.map(z => drop({}, z));
  check('fell and hurt are by how far it fell, with the switch as without', a.every((r, i) => r.fell === b[i].fell && r.hurt === b[i].hurt) && !a[1].hurt && a[2].hurt, zs.map((z, i) => `${z}: ${a[i].hurt ? 'hurt' : 'not'}`).join(', '));
  check('a hurt landing is 1 at the least', a.slice(2).every(r => r.land >= 1), a.slice(2).map(r => f2(r.land)).join(' '));
  const hr = drop(ON, 90, true);
  check('and no roll, at a run or not', !hr.act && hr.hurt && hr.land >= 1, `a drop of 90 at a run: land ${f2(hr.land)}`);
}

console.log('6. landFrom and landHand');
{
  const low = Object.assign({ landHand: 30 }, ON), high = Object.assign({ landFrom: 20 }, ON);
  check('landHand: 30 makes a whole jump a hand down, and at a run a roll', jump(low).land >= 1 && jump(low, 60, { move: EAST }).act === 'roll', `${f2(jump(low).land)}, and the ${jump(low, 60, { move: EAST }).act}`);
  check('landFrom: 20 makes a kerb\'s drop nothing', drop(high, 12).land === 0 && drop(ON, 12).land > .1 && drop(high, 40).land > .3, `a drop of 12: ${drop(high, 12).land} for ${f2(drop(ON, 12).land)}`);
}

console.log('7. game time');
{
  const zs = [8, 20, 34, 50, 64, 80], a = zs.map(z => drop(ON, z).land), b = zs.map(z => drop(ON, z, false, { dt: DT / 2, steps: 800 }).land);
  check('the same drop at 120 and at 240 steps a second lands as hard', a.every((v, i) => Math.abs(v - b[i]) < .004), a.map(f2).join(' ') + ' and ' + b.map(f2).join(' '));
}

console.log('8. an analog body');
{
  const AN = Object.assign({ analog: true }, ON), j = jump(AN, 120, { move: EAST }), j0 = jump({ analog: true }, 120, { move: EAST }), d = [12, 34, 64, 100].map(z => drop(AN, z).land), e = [12, 34, 64, 100].map(z => drop(ON, z).land);
  check('its own jump at a run is run through, where it was a roll', !j.act && near(j.land, .5, .03) && j0.act === 'roll', `land ${f2(j.land)}; without the switch the ${j0.act}`);
  check('and it lands on the same curve', d.every((v, i) => v === e[i]), d.map(f2).join(' '));
}

console.log('9. random input');
{
  const rows = field(8, ...Array(10).fill('.'.repeat(8) + 'aaaa' + '....' + 'bbbb' + '..' + 'aa' + '......' + '####'));
  const once = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, sum = 0, said = 0, top = 0;
    const m = bodyOf(Object.assign({ x: 60, y: 200 }, o)), map = mapOf(rows);
    for (let i = 0; i < 20000; i++) {
      if (i % 20 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .2 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .5, sprint: rnd() < .5, crouch: rnd() < .08 }; } else c = Object.assign({}, c, { jumpPressed: false });
      m.update(DT, map, c); const L = m.rigState().land;
      if (L !== undefined) { if (!(L >= 0 && L <= 1.5)) bad++; if (L > 0) { said++; top = Math.max(top, L); } }
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite)) bad++; sum = (sum * 31 + Math.round(m.x * 100) + Math.round(m.y * 100) * 7 + Math.round(m.z * 100) * 13 + Math.round((L || 0) * 100) * 17) % 2147483647;
      if (m.inHazard) m.respawn();
    }
    return { bad, sum, said, top };
  };
  for (const o of [{ landBySpeed: true }, { landBySpeed: true, analog: true, ledge: true }, { landBySpeed: true, acrobatics: true, climbAny: true, glide: true, staminaMax: 100, lively: true }, { landBySpeed: true, acrobatics: true, analog: true, cut: .45, bonk: true, grab: true, swim: true }]) {
    const a = once(7, o), b = once(7, o);
    check(`${JSON.stringify(o)}: 20000 steps`, !a.bad && a.sum === b.sum && a.said > 20, `numbers out of bounds ${a.bad}, the same run twice ${a.sum === b.sum}, landings it said ${a.said}, the hardest ${f2(a.top)}`);
  }
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nmover-land: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nmover-land: all passed');
process.exit(problems.length ? 1 : 0);
