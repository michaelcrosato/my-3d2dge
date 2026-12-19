// Off an edge (engine/my-3d2dge.js: E.Mover's walkOff, section 17v): the ground views' body says when it has gone off an
// edge with no jump, each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: no word of an edge without walkOff; and with it the body moves as it did,
//      step for step (the switch only says, it moves nothing)
//   2. off an edge at a walk, a run and a sprint: offEdge from the step its feet leave the ground to the step before it
//      lands, and the rig's state says offEdge: true on those steps and no others
//   3. a jump is no edge: a jump before the edge never says it, up or down; a jump in coyote time ends it at once, and
//      it does not come back as that jump comes down
//   4. a step down it keeps its feet on is no edge
//   5. it ends when something takes the fall: a glide opened, a hit, a dive; and does not come back after
//   6. the ground gone from under it is an edge too
//   7. carried off an edge: a slide flies on as a dive and says nothing; a roll that ends past the edge falls from
//      there with no jump, and says so from its end
//   8. random input: it is only ever said in the air, falling, free; the same run twice; the body moves as one without
//      walkOff
// Usage: node tools/moves/mover-edge.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1);
const W = 60, row = (s = '') => s + '.'.repeat(W - s.length);
// a top `h` high, 13 cells wide, with open floor east of it; the body starts on it, clear of its edge at x 208
const topOf = (h, more = {}) => new E.TileMap({ rows: Array.from({ length: 30 }, () => row('t'.repeat(13))), legend: { t: 1 }, types: { 1: { h } } }), TOP = topOf(24), HIGH = topOf(120), FLAT = new E.TileMap({ rows: Array.from({ length: 30 }, () => row()), legend: {}, types: {} });
const ON = { walkOff: true }, EAST = [1, 0];
const bodyOf = (o = {}, h = 24) => new E.Mover(Object.assign({ x: 150, y: 240, z: h, r: 5, hopMax: 0, gapAssist: false, climb: false }, o));
/** run a body east off the top: each step's word. said: the steps offEdge was true; rig: the steps the rig's state said
 *  it; off, on: the steps its feet left the ground and came back to it */
function run(o, go, { steps = 260, map = TOP, h = 24, each = null } = {}) {
  const m = bodyOf(o, h), R = { m, said: [], rig: [], pos: [], off: -1, on: -1, airSaid: 0 };
  for (let i = 0; i < steps; i++) {
    const was = m.onGround; m.update(DT, typeof map === 'function' ? map(i, m) : map, typeof go === 'function' ? go(i, m) : go);
    if (m.offEdge) R.said.push(i); if (m.rigState().offEdge) R.rig.push(i); R.pos.push(m.x, m.y, m.z);
    if (was && !m.onGround && R.off < 0) R.off = i; if (!was && m.onGround && R.off >= 0 && R.on < 0) R.on = i;
    if (each) each(i, m, R);
  }
  return R;
}
const span = a => a.length ? `${a[0]} to ${a[a.length - 1]}` : 'never', whole = (a, from, to) => a.length === to - from + 1 && a[0] === from && a[a.length - 1] === to;
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

console.log('1. asked for nothing');
{
  const a = run({}, { move: EAST }), b = run(ON, { move: EAST });
  check('without walkOff there is no word of an edge', !a.said.length && !a.rig.length && a.m.offEdge === undefined && a.off > 0, `off the top on step ${a.off}, down on ${a.on}`);
  check('with it the body moves as it did, step for step', same(a.pos, b.pos) && b.said.length > 10);
  check('walkOff: false is the same body', !run({ walkOff: false }, { move: EAST }).said.length);
}

console.log('2. off an edge');
for (const [name, ctl] of [['a walk', { move: [.5, 0] }], ['a run', { move: EAST }], ['a sprint', { move: EAST, sprint: true }]]) {
  const r = run(ON, ctl);
  check(`at ${name}: from the step its feet leave the ground to the step before it lands`, r.off > 0 && r.on > r.off + 10 && whole(r.said, r.off, r.on - 1), `off on step ${r.off}, down on ${r.on}: said on ${span(r.said)}`);
  check(`at ${name}: the rig's state says offEdge: true on those steps and no others`, same(r.rig, r.said));
}
{
  const r = run(ON, { move: EAST }, { each: (i, m, R) => { if (m.offEdge && !m.rigState().air) R.airSaid++; } });
  check('it is in the air meanwhile, and on its feet after: offEdge is false again', !r.airSaid && r.m.onGround && r.m.offEdge === false && !('offEdge' in r.m.rigState()));
}

console.log('3. a jump is no edge');
{
  const before = run(ON, (i, m) => ({ move: EAST, jumpPressed: !m._p && m.x > 190 && !!(m._p = 1) }));
  check('a jump before the edge never says it, up or down', !before.said.length && before.m.x > 240 && before.m.z === 0, `it comes down past the edge at x ${f1(before.m.x)}`);
  let at = -1; const coy = run(ON, (i, m) => { const p = at < 0 && !m.onGround; if (p) at = i; return { move: EAST, jumpPressed: p }; });
  check('a jump in coyote time ends it at once, and it does not come back as that jump comes down', coy.off > 0 && at === coy.off + 1 && same(coy.said, [coy.off]) && coy.on > at + 60, `off on step ${coy.off}, the jump on ${at}, down on ${coy.on}: said on ${span(coy.said)}`);
  const stand = run(ON, i => ({ jumpPressed: i === 10 }));
  check('a jump on the spot says nothing', !stand.said.length);
}

console.log('4. a step down');
{
  const a = run(Object.assign({ stepDown: 4 }, ON), { move: EAST }, { map: topOf(3), h: 3 }), b = run(ON, { move: EAST }, { map: topOf(3), h: 3 });
  check('a step down it keeps its feet on is no edge', !a.said.length && a.m.z === 0 && a.off < 0, `a drop of 3 with stepDown 4: never off its feet`);
  check('the same drop without stepDown is a little fall, and says so', b.said.length > 2 && b.said.length < 20 && b.off > 0, `said on ${b.said.length} steps`);
}

console.log('5. it ends when something takes the fall');
{
  const high = { map: HIGH, h: 120, steps: 400 };
  let open = -1; const gl = run(Object.assign({ glide: true }, ON), (i, m) => { const p = open < 0 && !m.onGround && m.z < 100; if (p) open = i; return { move: EAST, jumpPressed: p }; }, high);
  check('a glide opened: it is said until then and not after', gl.m.gliding !== undefined && open > gl.off && whole(gl.said, gl.off, open - 1), `off on step ${gl.off}, the sail on ${open}: said on ${span(gl.said)}`);
  let hit = -1; const kn = run(ON, (i, m) => { if (hit < 0 && !m.onGround && m.z < 100) { hit = i; m.knock(0); } return { move: EAST }; }, high);
  check('a hit: not from then on, though it falls on after the hit has worn off', hit > kn.off && whole(kn.said, kn.off, hit - 1) && kn.on > hit + 30, `off on step ${kn.off}, hit on ${hit}, down on ${kn.on}: said on ${span(kn.said)}`);
  let dv = -1; const di = run(Object.assign({ acrobatics: true }, ON), (i, m) => { if (dv < 0 && !m.onGround && m.z < 110) { dv = i; m.dive(); } return { move: EAST }; }, high);
  check('a dive: not from then on', dv > di.off && whole(di.said, di.off, dv - 1), `off on step ${di.off}, the dive on ${dv}: said on ${span(di.said)}`);
}

console.log('6. the ground gone from under it');
{
  const r = run(ON, {}, { map: i => i < 40 ? TOP : FLAT });
  check('standing still, the ground goes: it is off an edge', r.off === 40 && whole(r.said, 40, r.on - 1) && r.on > 50, `said on ${span(r.said)}, down on ${r.on}`);
}

console.log('7. carried off an edge');
{
  let end = -1, past = 0; const roll = run(ON, (i, m) => { if (!m._d && m.x > 198) { m._d = 1; m.dodge(0); } return { move: EAST }; }, { each: (i, m) => { if (m.action) { end = i; past = m.x; } } });
  check('a roll that ends past the edge falls from there with no jump, and says so from its end', end > 0 && past > 213 && roll.said.length > 5 && roll.said[0] === end + 1 && roll.m.z === 0, `the roll ends on step ${end} at x ${f1(past)} (the edge is at 208): said on ${span(roll.said)}`);
  const slide = run(Object.assign({ acrobatics: true }, ON), (i, m) => { if (i === 30) m.dive(); return { move: EAST }; });
  check('a slide that carries it off flies on as a dive, and says nothing', !slide.said.length && slide.m.z === 0 && slide.m.x > 215, `it slides off and comes down at x ${f1(slide.m.x)}`);
}

console.log('8. random input');
{
  const rows = Array.from({ length: 30 }, (_, y) => row('.'.repeat(6) + 'tttt' + '....' + 'uuuu' + '..' + 'tt' + '......' + 'vvvv' + '....' + (y % 7 < 4 ? 'uuuuuu' : '......')));
  const once = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, sum = 0, said = 0, pos = 0;
    const map = new E.TileMap({ rows, legend: { t: 1, u: 2, v: 3 }, types: { 1: { h: 12 }, 2: { h: 24 }, 3: { h: 60 } } }), m = new E.Mover(Object.assign({ x: 60, y: 200, r: 5 }, o));
    for (let i = 0; i < 20000; i++) {
      if (i % 20 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .2 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .4, sprint: rnd() < .5, crouch: rnd() < .08 }; } else c = Object.assign({}, c, { jumpPressed: false });
      m.update(DT, map, c); const rs = m.rigState();
      if (m.offEdge) { said++; if (m.onGround || m.vz > 0 || m.action || m.trick || m.wall || m.hanging || m.gliding || m.stun > 0) bad++; }
      if (rs.offEdge && !m.offEdge) bad++;
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz].every(Number.isFinite)) bad++; pos = (pos * 31 + Math.round(m.x * 100) + Math.round(m.y * 100) * 7 + Math.round(m.z * 100) * 13) % 2147483647; sum = (sum * 31 + (m.offEdge ? 1 : 0)) % 2147483647;
      if (m.inHazard) m.respawn();
    }
    return { bad, sum, said, pos };
  };
  for (const o of [{}, { analog: true, ledge: true }, { acrobatics: true, climbAny: true, glide: true, staminaMax: 100, lively: true }, { acrobatics: true, analog: true, cut: .45, bonk: true, grab: true, swim: true }]) {
    const a = once(11, Object.assign({ walkOff: true }, o)), b = once(11, Object.assign({ walkOff: true }, o)), w = once(11, o);
    check(`${JSON.stringify(o)} with walkOff: 20000 steps`, !a.bad && a.sum === b.sum && a.pos === w.pos && a.said > 20 && !w.said, `said out of place ${a.bad}, the same run twice ${a.sum === b.sum}, it moves as a body without walkOff ${a.pos === w.pos}, steps it was said ${a.said}`);
  }
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nmover-edge: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nmover-edge: all passed');
process.exit(problems.length ? 1 : 0);
