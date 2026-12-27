// Jumps from a stride (17u, 11g) and three vaults (17b, 11p). No build needed.
import assert from 'node:assert/strict';
import { load } from '../engine-lib.mjs';
const warnings = [], E = load({ modules: [], console: { ...console, warn: m => warnings.push(m) } });
const dt = 1 / 120, floor = new E.TileMap({ rows: Array(32).fill('.'.repeat(48)) });
const runner = o => new E.Mover({ x: 200, y: 200, analog: true, cut: .45, airSteer: true, landBySpeed: true, riseRunning: true, acrobatics: true, ...o });
const rigOf = build => new E.Humanoid({ seed: 5, build });
function jump(pace, steps, cut = false, strideJump = true) {
  const b = runner({ strideJump }), r = rigOf('chibi'), rows = [], path = [];
  for (let i = -steps; i < 120; i++) {
    b.update(dt, floor, { move: [pace ? 1 : 0, 0], sprint: pace === 2, jumpPressed: i === 0, jump: i >= 0 && (!cut || i < 3) });
    const s = b.rigState({ frame: true }); r.update(dt, s);
    if (!strideJump || b.onGround) assert.ok(!('strideJump' in s));
    if (i < 0) continue;
    const { footR: R, footL: L, handR: H, handL: G } = r.J;
    rows.push({ x: R[0] - L[0], right: R[2], left: L[2], hands: H[1] - G[1], z: b.z, on: b.onGround, leftTime: s.strideJump?.left });
    path.push([b.x, b.y, b.z, b.vx, b.vy, b.vz]);
  }
  const apex = rows.reduce((a, b) => a.z > b.z ? a : b), first = rows.findIndex(q => q.on);
  return { rows, path, apex, first };
}
for (const pace of [0, 1, 2]) for (const cut of [false, true]) {
  const a = jump(pace, 44, cut), off = jump(pace, 44, cut, false);
  assert.deepEqual(a.path, off.path, 'a new pose cannot change a trajectory');
  const last = a.rows[a.first - 1];
  assert.ok(last.leftTime < .02 && Math.min(last.right, last.left) < .9, 'extended before landing, even on a tap');
  assert.ok(a.apex.hands > 12 && a.apex.z > (cut ? 7 : 30));
  if (!cut) assert.ok(pace ? Math.abs(a.apex.x) > 9 : Math.abs(a.apex.x) < 2, 'reach grows with the approach');
}
const sides = new Set();
for (let i = 30; i < 96; i += 4) {
  const { rows, first } = jump(1, i), right = rows[18].x > 0;
  sides.add(right);
  assert.ok(right ? rows[18].right > rows[18].left + 2 : rows[18].left > rows[18].right + 2, 'one knee drives up');
  const land = rows[first + 5]; assert.ok((right ? land.right : land.left) < .65, 'the same foot takes the weight');
}
assert.equal(sides.size, 2, 'both leads, as the take-off step changes');
console.log('Jump: matching trajectories, both leads, standing tuck, running bound, cut and full landings');

const wall = h => new E.TileMap({ rows: Array(30).fill('.'.repeat(20) + '#' + '.'.repeat(30)), legend: { '#': 1 }, types: { 1: { h } } });
function vault(h, pace, { on = true, build = 'chibi', size = 1, at = 15, side } = {}) {
  const map = wall(h), b = runner({ vaultStyle: on, size, vault: 16 }), rig = rigOf(build);
  let started = false, action, hands = 0, foot = 0, both = 0, inside = 0, before;
  for (let i = 0; i < 570; i++) {
    const press = !started && b.x >= 320 - at;
    if (press) {
      started = true; before = b.vx;
      if (side) b.play('vault', { form: 'step', side, to: { x: 342, y: b.y, z: 0 }, top: h, map });
    }
    b.update(dt, map, { move: [pace === 'walk' ? .45 : 1, 0], sprint: pace === 'sprint', jumpPressed: press && !side });
    const s = b.rigState({ frame: true }); rig.update(dt, s);
    if (!started) continue;
    if (!b.action) break;
    action = b.action; assert.equal(action.name, 'vault');
    if (!on) assert.ok(!('vaultForm' in s));
    const locked = rig.contacts.filter(q => q.off < .35 * size && q.w > .94);
    for (const q of locked) assert.ok(q.x >= 320 && q.x <= 336 && Math.abs(q.z - h) < size);
    if (locked.some(q => q.limb.startsWith('hand'))) hands++;
    if (locked.filter(q => q.limb.startsWith('hand')).length === 2) both++;
    if (locked.some(q => q.limb === (side === 1 ? 'footL' : 'footR'))) foot++;
    for (const k of ['handL', 'handR', 'kneeL', 'kneeR', 'footL', 'footR']) {
      const p = rig.worldOffset(rig.J[k]), x = b.x + p[0];
      if (x > 320 + size && x < 336 - size) inside = Math.max(inside, (h - b.z - p[2]) / size);
    }
  }
  assert.ok(action && !b.action && b.onGround && b.x > 336);
  if (!side) assert.ok(Math.abs(b.vx - before) < 4, 'no loss of pace');
  return { h, pace, size, build, form: action.form, t: action.duration, hands, both, foot, inside };
}
for (const h of [10, 13, 16]) {
  const step = vault(h, 'walk'), fast = vault(h, 'sprint'), normal = vault(h, 'run');
  assert.ok(step.form === 'step' && step.foot > 9 && step.hands > 10 && !step.both && step.inside < .5, JSON.stringify(step));
  assert.ok(fast.form === 'kong' && fast.both >= 7 && !fast.foot && fast.inside < .5, JSON.stringify(fast));
  assert.ok(!normal.form && !normal.both && !normal.foot && step.t > normal.t && normal.t > fast.t);
  for (const pace of ['sprint', 'walk']) {
    const old = vault(h, pace, { on: false }); assert.ok(!old.form && old.t === .5 && !old.both && !old.foot);
    for (const build of ['heroic', 'bulky', 'skeleton']) {
      const v = vault(h, pace, { build }); assert.ok(v.inside < .65 && (pace === 'walk' ? v.foot > 9 : v.both > 5), JSON.stringify(v));
    }
  }
}
assert.ok(vault(16, 'walk', { side: 1 }).foot > 8, 'mirrored support');
assert.ok(!vault(16, 'sprint', { size: .5 }).form, 'too tall');
assert.ok(!vault(16, 'sprint', { at: 7 }).form, 'no run-up');
// At a corner plant on the available side. Near the other end there is room for a palm but
// not the foot, unless the whole step is mirrored. No generated contact can be beyond the edge.
const short = new E.TileMap({ rows: Array.from({ length: 32 }, (_, i) => '.'.repeat(20) + (i >= 10 && i < 14 ? '#' : '.') + '.'.repeat(20)), legend: { '#': 1 }, types: { 1: { h: 14 } } });
for (const [y, requested, form, side] of [[161, 'kong', undefined, 1], [218.5, 'step', 'step', 1], [222, 'step', undefined, -1], [182, 'kong', 'kong', -1]]) {
  const a = new E.Action('vault', { body: runner({ x: 305, y }), to: { x: 342, y }, map: short, top: 14, form: requested });
  a.update(.39 * a.duration); assert.equal(a.form, form); assert.equal(a.side, side);
  assert.equal(a.contacts().length, form ? 2 : 1);
  for (const c of a.contacts()) assert.equal(short.heightAt(c.x, c.y), 14);
  a.update(.5 * a.duration); assert.ok(Number.isFinite(a.body.z));
}
assert.deepEqual(warnings, []);
console.log('Vaults: three heights, four builds, both sides, two fixed palms or a planted boot, and the original when off');
