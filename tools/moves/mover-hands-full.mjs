// Hands full (engine/my-3d2dge.js: section 24's HANDS FULL, operate and canOperate; section 19z's sitting with a light
// thing; section 19j): what a body does with a thing in its hands (docs/HANDOFF-EVERYDAY.md, A2). Each case scripted
// with no browser, at the engine's own 120 steps a second, in a doorway one cell wide through a wall.
//   1. asked for nothing, it is what it was: empty-handed it works every thing as before, and canOperate says what
//      operate will do and changes nothing
//   2. one thing in one hand: its free hand works a button, a switch, a drawer, a key, a crank, a door pushed and one
//      pulled, a slider, and its foot a plate; the thing stays in the other hand all the while; a wheel and a hatch,
//      which want both hands, answer false
//   3. both arms full (a heavy thing, and one over its head): a door it pushes is shouldered open as it walks into it,
//      its near shoulder turned to the leaf and no hand on it, and it goes through; a door it would pull, a button, a
//      drawer, a slider and a hatch answer false; while it lifts or sets down a thing nothing is worked
//   4. sitting: with a light thing in one hand it sits, and the thing rides lower, in its lap hand, never leaping as
//      it sits or stands; one taken on the seat stays in its hand and it sits on; a heavy one taken on the seat gets it
//      up, the thing in its arms; on a seat that holds the hand it is in, the thing goes to the other; that holds both,
//      it does not sit with one
//   (and in 2: canOperate says what operate does in a held crank's last quarter too; with a thing in its hand it turns
//      to what it works no faster than empty-handed)
//   5. the figure: on the seat with a lantern its carrying arm is bent at its side and the thing is in that hand
//   6. random input among doors and things, carrying, with hits: every number a number, nobody in a wall, the same
//      run twice
// Usage: node tools/moves/mover-hands-full.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/** a wall 48 high along row 12 (y 192 to 208) with a doorway one cell wide at column 12 (x 192 to 208); open ground either side */
const yard = () => new E.TileMap({ rows: Array.from({ length: 28 }, (_, r) => r === 12 ? '#'.repeat(12) + '.' + '#'.repeat(27) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 48 } } });
/** a thing to carry: 'hand' (a lantern), 'arms' (a cask), or over the head (a pot: no carry) */
const thing = (carry, x, y) => Object.assign(new E.Body({ x, y, r: carry === 'arms' ? 6 : 3, gravity: 700 }), { h: carry === 'arms' ? 12 : 8 }, carry === 'hand' || carry === 'arms' ? { carry } : null);
const open = () => new E.TileMap({ rows: Array(28).fill('.'.repeat(40)) });
/** a body with a thing in its hands (carry: null, empty) and its figure, and a thing to work. fix: [id, at, o]; a door stands in the doorway, its body
 *  south of it; anything else at (200, 200) on open ground facing south, the body walked up to it from 40 south (a plate: 12 south, where it stands) */
function stage(carry, fix, mo = {}) {
  const door = !fix || /door|slider/.test(fix[0]), map = door ? yard() : open(), F = fix ? map.fixture(fix[0], ...(door ? fix[1] : [200, 200]), 0, fix[2] || {}) : null;
  const m = new E.Mover(Object.assign({ x: F && !door ? F.x : 200, y: F && !door ? F.y + (fix[0] === 'plate' ? 12 : 40) : 240, r: 5, grab: true, facing: -PI / 2 }, mo)), rig = new E.Humanoid({ weapon: null, seed: 3 }), S = { map, m, rig, F };
  const t = S.t = carry ? thing(carry, m.x, m.y - 8) : null;
  S.step = (c = {}) => { if (F) F.update(DT, [m]); m.update(DT, map, c); if (t && !t.heldBy) t.update(DT, map); rig.update(DT, m.rigState({ frame: true })); return S; };
  S.run = (n, c) => { for (let i = 0; i < n; i++) S.step(typeof c === 'function' ? c(i) : c); return S; };
  S.run(5); if (t) { m.take(t); S.run(60); }
  if (fix && !door && fix[0] !== 'plate') { S.run(150, { move: [0, -1] }); S.run(40); }
  if (fix && fix[0] === 'slider') ins(S);
  return S;
}
const DOOR = ['door', [192, 200]], ins = (S, n = 300) => { for (let i = 0; i < n && S.m.y > 213; i++) S.step({ move: [0, -.6] }); return S.run(10); };   // (up to the door's face)
// the things one hand works, each before him a step north of where he stands
const ONE = [['button'], ['switch'], ['drawers'], ['lock'], ['crank'], ['plate'], ['slider', [192, 200]]], BOTH = [['valve'], ['hatch']];
const works = (S, o) => { const can = S.m.canOperate(S.F, o), took = S.m.operate(S.F, o), A = S.m.doing; S.run(140); return { can, took, A, by: S.F.by === S.m }; };

console.log('1. asked for nothing, it is what it was');
{
  const out = [];
  for (const f of [...ONE, ...BOTH]) { const S = stage(null, f), r = works(S, f[0] === 'lock' ? { key: true } : undefined); out.push([f[0], r.can === r.took && r.took && r.by]); }
  check('empty-handed it works each thing, and canOperate said so', out.every(([, ok]) => ok), out.filter(([, ok]) => !ok).map(([n]) => n).join(', ') || 'all ' + out.length);
  const S = stage(null, DOOR); ins(S); const was = [S.F.at, S.F.to, S.m.operating], can = S.m.canOperate(S.F);
  check('canOperate changes nothing: the door, the body, the thing it works', can && S.F.at === was[0] && S.F.to === was[1] && S.m.operating === was[2] && !S.m.doing);
}

console.log('2. one thing in one hand');
{
  const out = [], sides = [];
  for (const f of ONE) for (const side of [1, -1]) {
    const S = stage('hand', f, { carrySide: side }), t = S.t, r = works(S, f[0] === 'lock' ? { key: true } : undefined);
    out.push([f[0] + (side < 0 ? ' (left)' : ''), r.can && r.took && r.by && S.m.holding === t]); if (f[0] !== 'plate') sides.push([f[0], r.A && r.A.side === -side]);
  }
  check('its free hand works a button, a switch, a drawer, a key, a crank and a slider, and its foot a plate, the thing still in its hand', out.every(([, ok]) => ok), out.filter(([, ok]) => !ok).map(([n]) => n).join(', ') || out.length + ' worked');
  check('the hand that works it is the free one, whichever holds the thing', sides.every(([, ok]) => ok), sides.filter(([, ok]) => !ok).map(([n]) => n).join(', ') || sides.length + ' each with the other hand');
  for (const [k, fo] of [['pushed', {}], ['pulled', { opens: 1 }]]) {
    const S = stage('hand', [DOOR[0], DOOR[1], fo]); ins(S); const can = S.m.canOperate(S.F), took = S.m.operate(S.F); S.run(150, k === 'pushed' ? { move: [0, -.5] } : undefined);
    check(`a door ${k} with the free hand, the lantern kept`, can && took && S.F.at > .9 && S.m.holding === S.t, `open ${f2(S.F.at)}`);
  }
  const W = BOTH.map(f => { const S = stage('hand', f); return [f[0], S.m.canOperate(S.F) || S.m.operate(S.F)]; });
  check('a wheel and a hatch want both hands: false', W.every(([, v]) => v === false), W.map(([n, v]) => n + ' ' + v).join(', '));
  const S = stage('hand', ONE[2]), t = S.t; let jump = 0, last = null; S.m.operate(S.F); for (let i = 0; i < 100; i++) { S.step(); if (last) jump = Math.max(jump, Math.hypot(t.x - last[0], t.y - last[1], t.z - last[2])); last = [t.x, t.y, t.z]; }
  check('while the free hand works the drawer the thing stays at its side, never jumping', jump < .8 && S.m.holding === t, `${f2(jump)} at most in a step`);
  const K = stage('hand', ONE[4]); K.m.operate(K.F); let agree = 0, late = 0; for (let i = 0; i < 400 && K.m.operating; i++) { const A = K.m._opA; if (A && !A.done && A.duration - A.t <= .2) { late++; if (K.m.canOperate(K.F) === true) agree++; } K.step(); }
  check('in a held crank\'s last quarter canOperate says what operate does: it goes on', late > 5 && agree === late, `${agree} of ${late}`);
  const turn = carry => { const T = stage(carry, ONE[2]); T.m.facing += 1; let most = 0, was = T.m.facing; T.m.operate(T.F); for (let i = 0; i < 30; i++) { T.step(); most = Math.max(most, turnOff(T.m.facing, was)); was = T.m.facing; } return most; };
  const te = turn(null), th = turn('hand'); check('with a thing in its hand it turns to what it works no faster than empty-handed', th <= te + 1e-6, `${f2(th)} a step, ${f2(te)} empty-handed`);
}

console.log('3. both arms full');
for (const carry of ['arms', 'over']) {
  const S = stage(carry, DOOR); ins(S); const can = S.m.canOperate(S.F), took = S.m.operate(S.F), A = S.m.doing; let turned = 0, hand = 0, stopped = 0;
  for (let i = 0; i < 160; i++) { const y0 = S.m.y; S.step({ move: [0, -.5] }); if (S.m.doing && S.m.doing.name === 'opShoulder') { turned = Math.max(turned, turnOff(S.m.facing, -PI / 2)); hand = Math.max(hand, S.rig.contacts.filter(c => c.w > .5).length); } if (S.m.y > y0 - .01 && S.m.y > 192) stopped++; }
  check(`${carry === 'arms' ? 'a heavy thing in both arms' : 'a thing over its head'}: a door it pushes is shouldered open as it walks into it, and it goes through`, can && took && A && A.name === 'opShoulder' && S.F.at > .9 && S.m.y < 185 && S.m.holding === S.t, `open ${f2(S.F.at)}, at y ${f1(S.m.y)}`);
  check('its near shoulder turned to the leaf, no hand on it', turned > .6 && turned < 1.6 && hand === 0, `turned ${f2(turned)}, ${hand} hands on it`);
  const P = stage(carry, [DOOR[0], DOOR[1], { opens: 1 }]); ins(P);
  const no = [['a door it would pull', P.m.canOperate(P.F) || P.m.operate(P.F)], ...[...ONE.filter(f => f[0] !== 'plate'), ...BOTH].map(f => { const Q = stage(carry, f); return [f[0], Q.m.canOperate(Q.F, f[0] === 'lock' ? { key: true } : undefined) || Q.m.operate(Q.F, f[0] === 'lock' ? { key: true } : undefined)]; })];
  check('and nothing else is worked', no.every(([, v]) => v === false), no.filter(([, v]) => v !== false).map(([n]) => n).join(', ') || no.length + ' answered false');
}
{
  const S = stage(null, ONE[0]), t = thing('hand', S.m.x, S.m.y + 7); S.m.take(t); S.step();
  check('while it lifts a thing nothing is worked', S.m.lifting && !S.m.canOperate(S.F) && !S.m.operate(S.F));
}

console.log('4. sitting');
{
  const seat = () => ({ at: [212, 240, 7] }), A = stage('hand'), zs = A.t.z, took = A.m.sit(seat()); A.run(90);
  check('with a light thing in one hand it sits, and keeps it', took && !!A.m.seated && !A.m.seating && A.m.holding === A.t);
  check('the thing rides lower on the seat, in its lap hand', A.t.z < zs - 2 && A.t.z > A.m.z + 4, `${f1(zs)} standing, ${f1(A.t.z)} seated`);
  A.run(240); check('and it sits on with it', !!A.m.seated && A.m.holding === A.t);
  const leap = (legs, o = {}) => { const L = stage('hand', null, o), t = L.t; let most = 0, last = [t.x, t.y, t.z]; L.m.sit({ at: [212, 240, legs], legs }); for (let i = 0; i < 90; i++) { L.step(); most = Math.max(most, Math.hypot(t.x - last[0], t.y - last[1], t.z - last[2])); last = [t.x, t.y, t.z]; } L.m.stand(); for (let i = 0; i < 90; i++) { L.step(); most = Math.max(most, Math.hypot(t.x - last[0], t.y - last[1], t.z - last[2])); last = [t.x, t.y, t.z]; } return most; };
  const lp = [5.4, 7, 8.5].map(l => leap(l)); check('the thing never leaps as it sits down or stands up', lp.every(v => v < 1.2), lp.map(f2).join(', '));
  const one = { at: [212, 240, 7], hands: [null, [6, -3, 16]] }, O = stage('hand'); const so = O.m.sit(one); O.run(90);
  check('on a seat that holds the hand it is in, the thing goes to the other', so && !!O.m.seated && O.m.holding === O.t && O.m.carrySide === -1, `carrySide ${O.m.carrySide}`);
  const both = { at: [212, 240, 7], hands: [[6, 3, 16], [6, -3, 16]] }, Bo = stage('hand'); check('on one that holds both it does not sit with it', Bo.m.sit(both) === false && !Bo.m.seated);
  const B = stage(null); B.m.sit(seat()); B.run(60); const t = thing('hand', 214, 246), tk = B.m.take(t); B.run(90);
  check('a light thing taken on the seat stays in its hand, and it sits on', tk && !!B.m.seated && B.m.holding === t);
  for (const carry of ['arms', 'over']) {
    const C = stage(null); C.m.sit(seat()); C.run(60); const h = thing(carry, 214, 248), k = C.m.take(h); C.run(90);
    check(`${carry === 'arms' ? 'a heavy thing' : 'a thing to lift over its head'} taken on the seat gets it up, the thing in its hands`, k && !C.m.seated && C.m.holding === h && C.m.onGround, `seated ${!!C.m.seated}`);
  }
  const D = stage('arms'); check('with a heavy thing it does not sit', D.m.sit(seat()) === false && !D.m.seated);
}

console.log('5. the figure');
{
  // (where a body holds a thing and where its figure's hand is are a little apart even standing; seated they are as far apart as standing)
  const off = S => { const h = S.rig.hand('R'); return [Math.hypot(h[0] - S.t.x, h[1] - S.t.y), S.t.z - S.m.z - (h[2] - S.m.z)]; };
  const U = stage('hand'); U.run(60); const a = off(U), S = stage('hand'); S.m.sit({ at: [212, 240, 7] }); S.run(120); const r = S.rig, sh = r.J.shR, b = off(S);
  check('on the seat its carrying arm is bent at its side: the hand under the shoulder and before it', r.J.handR[2] < sh[2] - 4 && r.J.handR[0] > sh[0] + 1.5, `hand ${f1(r.J.handR[0] - sh[0])} ahead, ${f1(sh[2] - r.J.handR[2])} down`);
  check('and the thing is in that hand, as near it as standing', Math.abs(b[0] - a[0]) < 1.5 && Math.abs(b[1] - a[1]) < 1.5, `${f2(a[0])} and ${f2(a[1])} standing, ${f2(b[0])} and ${f2(b[1])} seated`);
}

console.log('6. random input among doors and things');
{
  const run = seed => {
    let s = seed; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, out = [];
    const map = yard(), F = [map.fixture('door', 192, 200), map.fixture('drawers', 150, 230, 0, { facing: PI / 2 }), map.fixture('button', 250, 230)], m = new E.Mover({ x: 200, y: 240, r: 5, grab: true }), T = [thing('hand', 180, 250), thing('arms', 220, 250), thing(null, 200, 260)], seat = { at: [170, 250, 7] };
    let bad = 0, inWall = 0, c = {};
    for (let i = 0; i < 2400; i++) {
      if (i % 30 === 0) c = { move: [rnd() * 2 - 1, rnd() * 2 - 1], jumpPressed: rnd() < .08, jump: rnd() < .1, crouch: rnd() < .05 };
      if (rnd() < .02) for (const f of F) m.operate(f); if (rnd() < .02) for (const t of T) m.take(t); if (rnd() < .01) m.sit(seat); if (rnd() < .005) m.knock(130, 0, { from: [m.x + 10, m.y] }); if (rnd() < .01) m.putDown();
      for (const f of F) f.update(DT, [m]); m.update(DT, map, c); for (const t of T) if (!t.heldBy) t.update(DT, map);
      if (![m.x, m.y, m.z, m.vx, m.vy, ...T.flatMap(t => [t.x, t.y, t.z])].every(Number.isFinite)) bad++; if (!m.seated && m.z < 1 && map.collide({ x: m.x, y: m.y, r: m.r - .5, z: m.z })) inWall++;   // (on the ground: up a wall a climb holds its face)
      if (i % 200 === 0) out.push([m.x, m.y, m.z].map(v => v.toFixed(3)).join(','));
    }
    return { bad, inWall, trace: out.join(' ') };
  };
  const a = run(7), b = run(7);
  check('every number stays a number, and nobody is left in a wall', a.bad === 0 && a.inWall === 0, `${a.bad} bad, ${a.inWall} in a wall`);
  check('the same run twice', a.trace === b.trace);
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
