// Floor exercise (39), from the same calls a player uses. Run node tools/moves/tumbling.mjs. The yard, its
// signs, buttons and other bodies are checked in tools/stations/spring-court.mjs.
import assert from 'node:assert/strict';
import { load } from '../engine-lib.mjs';

const warnings = [], E = load({ modules: [], console: { ...console, warn: m => warnings.push(m) } });
const field = (block = '.') => new E.TileMap({ rows: Array(48).fill('.'.repeat(20) + block + '.'.repeat(30)), legend: { '#': 1, '~': { block: true } }, types: { 1: { h: 18 } } });
const flat = field(), mover = o => new E.Mover({ x: 256, y: 256, analog: true, acrobatics: true, riseRunning: true, ...o });
const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const close = (a, b, limit, message) => assert.ok(Math.abs(a - b) <= limit, message + ': ' + a + ' vs ' + b);
const worst = { headroom: Infinity, palms: 0, drift: 0, step: 0, bone: 0 }, builds = ['chibi', 'heroic', 'bulky', 'skeleton'];
const bones = [['sh', 'elbow', 'armUpper'], ['elbow', 'hand', 'armLower'], ['hip', 'knee', 'legUpper'], ['knee', 'foot', 'legLower']];
function pass(back, { build = 'chibi', size = 1, mass = 1, facing = 0, hz = 120, count = 1, jump = true } = {}) {
  const b = mover({ size, mass, facing }), rig = new E.Humanoid({ build, seed: 1, cape: true }), dt = 1 / hz;
  const start = [b.x, b.y], step = ctl => { b.update(dt, flat, ctl); rig.update(dt, b.rigState({ frame: true })); };
  for (let i = 0; i < 15; i++) step();
  const first = b.handspring(back); assert.ok(first);
  const out = [], seen = [], points = new Map(); let before = null, prev, n = 0, inverted = 0, planted = 0, high = 0;
  for (let i = 0; b.action && i < 6 * hz; i++) {
    const a = b.action, pressed = a.beat === 'plant' && a !== prev;
    if (pressed) { n++; prev = a; if (n < count) assert.equal(b.handspring(back), true); }
    step({ jumpPressed: pressed && n === count && jump });
    if (!b.action) break;
    if (seen.at(-1) !== b.action) { seen.push(b.action); points.clear(); }
    const J = rig.J, o = rig.o;
    if (J.head[2] < J.hipC[2]) inverted++;
    const hm = b.z / size + J.head[2] - o.headR;
    worst.headroom = Math.min(worst.headroom, hm); high = Math.max(high, b.z / size);
    for (const side of ['L', 'R']) for (const [p, q, len] of bones) {
      worst.bone = Math.max(worst.bone, Math.abs(distance(J[p + side], J[q + side]) - o[len]));
      if (before && mass === 1 && hz === 120) worst.step = Math.max(worst.step, distance(before[q + side], J[q + side]));
    }
    for (const k of ['head', 'hipC', 'handR', 'handL', 'footL', 'footR']) assert.ok(J[k].every(Number.isFinite), k);
    if (b.action.beat === 'plant' && b.action.u > .33 && b.action.u < .46) {
      assert.equal(rig.contacts.length, 2); planted++;
      for (const h of rig.contacts) {
        const offset = rig.worldOffset(J[h.limb]), world = [b.x + offset[0], b.y + offset[1], b.z + offset[2]];
        if (!points.has(h.limb)) points.set(h.limb, world);
        worst.drift = Math.max(worst.drift, distance(points.get(h.limb), world) / size);
        worst.palms = Math.max(worst.palms, h.off / size);
      }
    }
    before = Object.fromEntries(Object.entries(J).map(([k, v]) => [k, v.slice()])); out.push([b.x, b.y, b.z, ...J.handL, ...J.head, ...J.footR]);
  }
  const spring = back ? 'backHandspring' : 'handspring';
  assert.deepEqual(seen.map(a => a.name), [...Array(count).fill(spring), ...(jump ? [back ? 'backLayout' : 'frontPike'] : [])]);
  assert.ok(inverted > hz * .1 && planted >= 2 && b.onGround && !b.action && !b.z && !b.invulnerable);
  assert.ok(jump ? high > 33 : high < 4);
  const d = ((back ? -36 : 42) * count + (jump ? back ? -38 : 52 : 0)) * size;
  close(b.x - start[0], Math.cos(facing) * d, .01, 'along x'); close(b.y - start[1], Math.sin(facing) * d, .01, 'along y');
  return out;
}

for (const back of [true, false]) {
  for (const build of builds) for (const size of [.5, 1, 2]) pass(back, { build, size, facing: .81 });
  for (const hz of [30, 60, 120, 240]) pass(back, { hz, count: 2, facing: -.36 });
  pass(back, { mass: 1.8, jump: false });
  assert.deepEqual(pass(back), pass(back), 'same sequence, same joints');
}
console.log('Contact and continuity across four builds, half to double size, 30–240 Hz', worst);
assert.ok(worst.bone < .025 && worst.headroom >= -.1 && worst.palms < .4 && worst.drift < .55 && worst.step < 5.2);

for (const o of [{ moves: { handspring: false } }, { stun: .2 }, { holding: {} }, { crouch: true }, { onGround: false }, { guarding: true }, { seated: {} }, { inHazard: true }]) {
  const b = mover(o); assert.equal(b.handspring(false, flat), null); assert.ok(!b.action);
}
for (const block of ['#', '~']) {
  const map = field(block), b = mover({ x: 300 });
  assert.equal(b.handspring(false, map), null, 'the whole route needs clear floor');
  assert.ok(b.handspring(true, map), 'room behind');
}
for (const problem of ['ceiling', 'restricted', 'respawn', 'stop']) {
  const b = mover(problem === 'restricted' ? { moves: { frontPike: false } } : {}), map = field();
  if (problem === 'ceiling') map.solid('crate', 322, 256, 42);
  b.update(1 / 120, map); const a = b.handspring(); assert.ok(a);
  for (let i = 0; i < 240; i++) {
    if (problem === 'respawn' && i === 51) b.place(232, 256);
    b.update(1 / 120, map, { jumpPressed: i === 42 && problem !== 'stop' });
    assert.ok(!b.action || b.action.name === 'handspring', 'no unasked or blocked follow-up: ' + problem);
  }
  close(b.x, problem === 'respawn' ? 232 : 298, .01, 'settles'); assert.ok(!b.action && b.onGround);
}
// The feet come down and punch from the same two spots. Sample through the change of action, not just on either side.
for (const back of [false, true]) {
  const b = mover({ facing: 1.17 }), rig = new E.Humanoid({ seed: 1 }); let feet, checked = 0;
  b.handspring(back, flat);
  for (let i = 0; i < 135; i++) {
    b.update(1 / 120, flat, { jumpPressed: i === 42 });
    rig.update(1 / 120, b.rigState({ frame: true }));
    const a = b.action;
    if (!a || !['land', 'recover', 'punch'].includes(a.beat) || b.z > 0) continue;
    const pair = ['L', 'R'].map(side => {
      const d = rig.worldOffset(rig.J['foot' + side]);
      return [b.x + d[0], b.y + d[1], d[2]];
    });
    if (!feet) feet = pair;
    if (a.beat === 'punch') checked++;
    for (const i of [0, 1]) assert.ok(distance(feet[i], pair[i]) < .1, 'a planted boot moved at the link');
  }
  assert.ok(checked >= 4, 'tested a full load on both feet');
}
for (const mass of [.5, 1, 2]) for (const back of [false, true]) for (const hz of [30, 120]) {
  const b = mover({ mass }), rig = new E.Humanoid({ seed: 1 }), dt = 1 / hz;
  let pose, contact = 0;
  const tick = ctl => {
    b.update(dt, flat, ctl); pose = b.rigState({ frame: true }); rig.update(dt, pose);
    if (pose.handstand === 1) {
      assert.equal(rig.contacts.length, 2);
      for (const h of rig.contacts) contact = Math.max(contact, h.off);
    }
  };
  tick(); b.handspring(back);
  const hold = move => { for (let i = 0; i < hz; i++) tick({ handstand: true, move }); };
  hold([0, 0]); const x = b.x;
  close(x, 256 + (back ? -18 : 21), .001, 'over the palms');
  assert.ok(pose.handstand === 1 && pose.vx === 0 && rig.J.footR[2] > rig.J.head[2] + 20);
  hold([1, 0]); assert.ok(Math.abs(rig.J.footR[0] - rig.J.footL[0]) > 20);
  hold([0, 1]); assert.ok(rig.J.footR[1] - rig.J.footL[1] > 22);
  assert.ok(contact < .02 && b.x === x, 'fixed hands through split and straddle');
  tick({ handstand: back, jumpPressed: back });
  for (let i = 0; i < 4 * hz; i++) tick({});
  assert.ok(!b.action && b.onGround && !pose.handstand);
  close(b.x, 256 + (back ? -74 : 42), .01, 'jump off the hold, or simply release');
}
console.log('Balance: both hands stay put, leg controls, release and jump from a hold');
assert.deepEqual(warnings, []);
console.log('tumbling: passed');
