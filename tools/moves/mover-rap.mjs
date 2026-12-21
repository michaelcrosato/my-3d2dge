// A knock (engine/my-3d2dge.js: E.Mover's rap, section 24's A KNOCK): two or three raps with the fist on a door's face, the
// hand on it at each rap and off it between, and a step back to wait (docs/HANDOFF-EVERYDAY.md, D2). Each case scripted with
// no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a body that never raps has no word of it
//   2. at a door, from either face: it turns to the door, its fist goes to the face it stands at, three times, on and off;
//      then a step back from it to wait; the moments rap1, rap2, rap3 and back come once each, in order
//   3. two raps with raps: 2, and no word of a third; a point of the world in place of a door raps there; too far off, or in
//      the air, or with something else having the body, or a thing in its hands, or knocked, null; a wall close behind it shortens the step
//      back; on a low gate the raps land under its top
//   4. a hit ends it; the same run twice
// Usage: node tools/moves/mover-rap.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
/** a door hinged at (192, 200) running east, shut, and a body before it on the given face, with its figure */
function door(face = 1, mo = {}) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), D = map.fixture('door', 192, 200, 0, { facing: PI / 2 }), m = new E.Mover(Object.assign({ x: 199, y: 200 + face * 10, r: 5, facing: face > 0 ? -PI / 2 : PI / 2 }, mo)), rig = new E.Humanoid({ seed: 7 });
  const S = { map, D, m, rig, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { D.update(DT, [m]); m.update(DT, map, c); const s = m.rigState({ frame: true }); rig.update(DT, s); S.log.push({ d: m.doing && m.doing.name, a: m.action && m.action.name, beat: m.action && m.action.beat, s, H: rig.hand('L'), R: rig.hand('R'), x: m.x, y: m.y }); } return S; };
  S.step(10); return S;
}

console.log('1. asked for nothing, it is what it was');
{
  const S = door(); S.step(60); check('a body that never raps says no word of it', !S.log.some(e => e.a === 'rap') && !('rap' in S.m.rigState()));
}

console.log('2. at a door, from either face');
for (const face of [1, -1]) {
  const S = door(face), seen = [], A = S.m.rap(S.D, { on: { rap1: () => seen.push('rap1'), rap2: () => seen.push('rap2'), rap3: () => seen.push('rap3'), back: () => seen.push('back') } }), y0 = S.m.y;
  S.step(150); const on = S.log.filter(e => e.a === 'rap' && (e.s.handL > .5 || e.s.handR > .5)), beats = [...new Set(S.log.filter(e => e.a === 'rap').map(e => e.beat))];
  const faceY = 200 + face * 0.5, hand = on.map(e => (e.s.handL > .5 ? e.H : e.R)), near = hand.length ? Math.min(...hand.map(h => Math.abs(h[1] - faceY))) : 99, far = hand.length ? Math.max(...hand.map(h => Math.abs(h[1] - faceY))) : 0;
  check(`from the door's ${face > 0 ? 'front' : 'back'}: its fist on the face it stands at, and off it between raps`, !!A && on.length > 10 && near < 2.5 && far - near > .8 && hand.every(h => Math.sign(h[1] - 200) === face), `${f2(near)} to ${f2(far)} off the face`);
  check('three raps, then a step back to wait', beats.join() === 'reach,rap1,rap2,rap3,back' && Math.abs(S.m.y - y0) > 4 && Math.sign(S.m.y - y0) === face, `${beats.join(' ')}; ${f1(Math.abs(S.m.y - y0))} back`);
  check('its moments once each, in order', seen.join() === 'rap1,rap2,rap3,back', seen.join(' '));
}

console.log('3. how many, where, and when not');
{
  const said = [], S = door(), A = S.m.rap(S.D, { raps: 2, on: { rap3: () => said.push('rap3'), back: () => said.push('back') } }); S.step(150); const beats = S.log.filter(e => e.a === 'rap').map(e => e.beat), n3 = beats.filter(b => b === 'rap3').length;
  check('raps: 2, two raps, and no word of a third', !!A && beats.includes('rap2') && n3 === 0 && said.join() === 'back', `${n3} steps of a third; said ${said.join(' ')}`);
  const P = door(); P.D.solid.px += 0; const B = P.m.rap([199, 199.5, 18]); P.step(150); check('a point of the world raps there', !!B && P.log.some(e => e.a === 'rap' && (e.s.handL > .5 || e.s.handR > .5)));
  const F = door(1, { y: 240 }); check('too far off: null', F.m.rap(F.D) === null);
  const J = door(); J.m.jump ? J.m.jump(200) : (J.m.vz = 200, J.m.onGround = false); J.step(3); check('in the air: null', J.m.rap(J.D) === null);
  const R = door(); R.m.play('roll', { dir: 0, dist: 20, map: R.map }); check('something else has the body: null', R.m.rap(R.D) === null);
  const H = door(), jug = Object.assign(new E.Body({ x: H.m.x, y: H.m.y + 6, r: 3, gravity: 700 }), { h: 8, carry: 'hand' }); H.m.grab = true; H.m.facing = PI / 2; H.step(5); H.m.take(jug); H.step(90); H.m.facing = -PI / 2; H.step(10);
  check('a thing in its hands: null, and the thing kept', !!H.m.holding && H.m.rap(H.D) === null && H.m.holding === jug);
  const K = door(); K.m.knock({ x: K.m.x, y: K.m.y + 20 }, { up: 0 }); K.step(1); const st0 = K.m.stun; check('knocked (stunned or down): null, and the hit runs its course', st0 > 0 && K.m.rap(K.D) === null && !K.m.action, `stun ${f2(st0)}`);
  { const rows = Array(60).fill('.'.repeat(80)); rows[27] = '#'.repeat(80); const map = new E.TileMap({ rows, tile: 8, legend: { '#': 1 }, types: { 1: { h: 40 } } }), D = map.fixture('door', 192, 200, 0, { facing: PI / 2 }), m = new E.Mover({ x: 199, y: 210, r: 5, facing: -PI / 2 });
    for (let i = 0; i < 10; i++) { D.update(DT, [m]); m.update(DT, map, {}); } const y0 = m.y; m.rap(D); let deep = 0; for (let i = 0; i < 150; i++) { D.update(DT, [m]); m.update(DT, map, {}); deep = Math.max(deep, m.y + 5 - 216); }
    check('a wall close behind: the step back goes as far as there is floor for it, not into the wall', deep <= .01 && m.y - y0 >= 0, `${f1(m.y - y0)} back; ${f2(deep)} into the wall at the most`); }
  const G = door(), gm = G.map, gate = gm.fixture('gate', 192, 200, 0, { facing: PI / 2 }); G.D = gate; let hz = 0; G.m.rap(gate); for (let i = 0; i < 150; i++) { G.step(); const e = G.log[G.log.length - 1]; if (e.s.handL > .5 || e.s.handR > .5) hz = Math.max(hz, (e.s.handL > .5 ? e.H : e.R)[2]); }
  check('a low gate: the raps land under its top', hz > 4 && hz < gate.solid.top - .5, `the fist at ${f1(hz)}, its top ${f1(gate.solid.top)}`);
}

console.log('4. a hit, and the same run twice');
{
  const S = door(); S.m.rap(S.D); S.step(20); S.m.knock(130, 0, { from: [S.m.x, S.m.y - 20] }); S.step(2); check('a hit ends it', S.m.action === null || S.m.action.name !== 'rap');
  const run = () => { const T = door(); T.m.rap(T.D); T.step(150); return T.log.map(e => [e.x, e.y, e.H[0], e.H[1]].map(v => v.toFixed(4)).join(',')).join(' '); };
  check('the same run twice', run() === run());
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
