// A figure hung by its hands, with the ground told (engine section 11, the state's ground; the holds of 16c, 17c, 17n, 17o, 19b): on a rope, under a sail, on a
// pole or a ladder it stands on nothing, so with the frame's switch on no ground counts: its hands stay where the hold has them, however fast the body goes up or
// down. (Its hips were eased to its own height at 60 a second, as over steps: a swing that rose faster left the figure behind, up to 26 units under its own rope.)
//   1. the side views' body on a rope, let go high at its side: the hands at one height over its feet all the way, both ways
//   2. the ground views' body the same, at half, its own and double size
//   3. under a sail, over an updraft that lifts it faster than its hips were eased: the hands as high as on the way down
//   4. down a pole and down a ladder's rails, faster still
//   5. let go and landed, its feet find the ground again: a step up under one foot
//   6. with the switch off nothing of it: such a figure is eased as it ever was
// Usage: node tools/moves/hung.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), OPEN = () => new E.TileMap({ rows: Array.from({ length: 30 }, () => '.'.repeat(40)) });
/** how high its two hands are over its feet, in the figure's own units */
const hands = (rig, z) => ((rig.hand('L')[2] + rig.hand('R')[2]) / 2 - z) / (rig.o.size || 1);
/** the spread of a list of heights: { lo, hi, all } */
const spread = a => ({ lo: Math.min(...a), hi: Math.max(...a), all: Math.max(...a) - Math.min(...a) }), say = s => `${f1(s.lo)} to ${f1(s.hi)} over its feet`;

console.log('\nA figure hung by its hands, the ground told\n');
console.log('1. the side views\' body on a rope');
/** a swing from out at the side, as the playground's side course has it; heights of the hands once the hold has settled (a quarter of a second) */
function sideSwing(frame) {
  const map = new E.PlatformMap({ rows: [...Array(20).fill('.'.repeat(60)), '#'.repeat(60)], legend: { '#': 1 }, types: { 1: { style: 'stone' } } }), b = new E.Platformer({ x: 380, z: 150, w: 9, h: 28, jump: 300 }), rig = new E.Humanoid({ seed: 7 }), H = [], V = [];
  b.onGround = false; b.swingFrom(470, 250);
  for (let i = 0; i < 480; i++) { b.update(DT, map, { x: 0 }); rig.update(DT, b.rigState({ gait: true, frame, ground: x => { const h = map.groundBelow(x, b.z + 12); return h === null ? b.z : h; } })); if (i > 30 && b.swinging) { H.push(hands(rig, b.z)); V.push(b.vz); } }
  return { H: spread(H), n: H.length, up: Math.max(...V) };
}
{
  const S = sideSwing(true);
  check('through both reversals its hands stay at one height over its feet', S.n > 400 && S.H.all < 4 && S.H.lo > 26,   // (his arms are 4 short of where the swing turns about, so with the angle his hands go 3 up and down)
    `${say(S.H)}, rising at up to ${f1(S.up)}`);
}

console.log('2. the ground views\' body on a rope');
for (const size of [.5, 1, 2]) {
  const map = OPEN(), m = new E.Mover({ x: 250, y: 200, z: 60, r: 5, analog: true, size }), rig = new E.Humanoid({ seed: 7 }), H = []; m.onGround = false; m.swingFrom(320, 200, 60 + 33 * size + 55);
  for (let i = 0; i < 480; i++) { m.update(DT, map, { move: [0, 0] }); rig.update(DT, m.rigState({ frame: true, ground: (x, y) => map.heightAt(x, y) })); if (i > 30 && m.swinging && !m.onGround) H.push(hands(rig, m.z)); }
  const s = spread(H); check(`size ${size}: the same`, H.length > 400 && s.all < 1.5 && s.lo > 28, say(s));
}

console.log('3. under a sail');
{
  const map = OPEN(), m = new E.Mover({ x: 100, y: 200, z: 120, r: 5, analog: true, glide: true, size: 1 }), rig = new E.Humanoid({ seed: 7 }), up = [], down = []; m.onGround = false; m.lift = b => b.x > 200 ? 90 : 0;
  for (let i = 0; i < 480; i++) { m.update(DT, map, { move: [1, 0], jumpPressed: i === 20 }); rig.update(DT, m.rigState({ frame: true, ground: () => m.z })); if (i > 60 && m.gliding) (m.vz > 80 ? up : m.vz < 0 ? down : []).push(hands(rig, m.z)); }
  const a = spread(up), b = spread(down); check('lifted at 90 a second its hands are as high as on the way down', up.length > 100 && down.length > 60 && Math.abs(a.lo - b.lo) < 1 && a.all < 1.5, `rising ${say(a)}; sinking ${say(b)}`);
}

console.log('4. down a pole, and down a ladder\'s rails');
{
  // (caught high up he holds still for half a second, and then slides: his hips over his feet, still and sliding)
  const map = OPEN(), one = (name, m, on, go) => { const rig = new E.Humanoid({ seed: 7 }), H = [], still = []; let fast = 0, z0 = m.z, held = 0; m.onGround = false;
    for (let i = 0; i < 500 && !(i > 30 && m.onGround); i++) { if (m[on]) held++; m.update(DT, map, held > 0 && held < 60 ? { move: [0, 0] } : go(m)); rig.update(DT, m.rigState({ frame: true, ground: (x, y) => map.heightAt(x, y) })); const v = (z0 - m.z) / DT; z0 = m.z; if (held > 40 && held < 60) still.push(rig.J.hipC[2]); if (m[on] && v > 70 && m.z > 12) { fast = Math.max(fast, v); H.push(rig.J.hipC[2]); } }
    const s = spread(H.slice(40)), q = spread(still); check(name, H.length > 60 && still.length > 10 && s.all < 1.5 && Math.abs(s.hi - q.hi) < 3, `at ${f1(fast)} a second, his hips ${say(s)}; held still, ${say(q)}`); };
  one('down a pole his hips are no higher over his feet than held still', new E.Mover({ x: 288, y: 200, z: 170, r: 5, vx: 60, analog: true, poles: [{ x: 300, y: 200, z: 0, h: 260, r: 2 }], size: 1 }), 'onPole', m => ({ move: m.onPole ? [0, 1] : [1, 0] }));
  one('down a ladder\'s rails the same', Object.assign(new E.Mover({ x: 312, y: 200, z: 230, r: 5, vx: -60, analog: true, facing: Math.PI, size: 1 }), { ladders: [{ x: 300, y: 200, z: 0, h: 300, face: 0 }] }), 'onLadder', m => m.onLadder ? { move: [1, 0], sprint: true } : { move: [-1, 0] });
}

console.log('5. and on the ground again');
{
  const map = new E.TileMap({ rows: Array.from({ length: 30 }, () => '.'.repeat(20) + 'a'.repeat(20)), legend: { a: 1 }, types: { 1: { h: 4 } } }), rig = new E.Humanoid({ seed: 7 }), at = { x: 319, y: 200, z: 4, vx: 0, vy: 0, facing: Math.PI / 2, gait: true, frame: true, ground: (x, y) => map.heightAt(x, y) };   // (he faces south, a foot either side of the edge: the left one, east, on the step 4 up)
  for (let i = 0; i < 60; i++) rig.update(DT, { ...at, z: 60 + i, vz: 120, swing: .5 }); for (let i = 0; i < 90; i++) rig.update(DT, at);
  const F = ['L', 'R'].map(k => rig.J['foot' + k][2]); check('let go and stood across a step, each foot is on its own ground', Math.abs(Math.abs(F[0] - F[1]) - 4) < .8, `the feet ${f1(F[0])} and ${f1(F[1])} from his own height, the step 4`);
}

console.log('6. with the switch off');
{
  const S = sideSwing(false); check('a figure with no frame is eased as it ever was (a game that never asked sees no change)', S.H.all > 12, say(S.H));
}

check('no warning from the engine', !warns.length, warns[0]);
console.log(problems.length ? `\nhung: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nhung: passed');
process.exit(problems.length ? 1 : 0);
