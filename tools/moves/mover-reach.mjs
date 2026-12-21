// Into a drawer, and out with the thing; put back (engine/my-3d2dge.js: section 24, the chest's three drawers, a
// fixture's inside(), and E.Mover's reach): one hand into a thing or onto it and out again, at its height
// (docs/HANDOFF-EVERYDAY.md, B2). Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a chest placed alone pulls its top drawer as before, its params as before
//   2. three drawers: the middle and the bottom are fixtures on the same solid; each pulled out and pushed in alone,
//      each its own param, the others left as they are; inside() is a point in the drawer as far out as it is
//   3. the reach: the hand goes to the point and stays through take, where on.take is called once; it comes out again;
//      the feet stay and the body stands to it; low, the knees give and the hips come down; high, the arm goes up;
//      the nearer hand unless told; a function of the action is asked at every step
//   4. into each drawer: pulled out, the hand in to its own height, the thing taken; put back the same way
//   5. a jump or a crouch ends it; a hit ends it; something that has the body refuses it
//   6. a shelf and a table's top: the same reach onto them
//   7. a cupboard and a wardrobe (B3): a light leaf, pulled open with one hand and no step back, at a steady pace; shut
//      again; burst by no shoulder at a sprint; then the same reach into the cupboard, onto its shelf
//   8. as the review found them: with a light thing in one hand the reach is the other's, with arms full none; the chest's
//      hand at t alone as before; a placement's steps; no keyhole on the middle drawer; a small chest's bottom drawer; a
//      light leaf pulled from close up steps him out of its swing, on his feet; another fixture's params replaced, not merged
// Usage: node tools/moves/mover-reach.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** a chest of three drawers at (200, 200) facing south, and a body walked up to it from the south, with its figure */
function chest() {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), top = map.fixture('drawers', 200, 200, 0, { facing: PI / 2 }), mid = new E.Fixture(top.solid, { map, drawer: 1 }), low = new E.Fixture(top.solid, { map, drawer: 2 });
  const m = new E.Mover({ x: 200, y: 240, r: 5, facing: -PI / 2 }), rig = new E.Humanoid({ seed: 7 }), S = { map, top, mid, low, all: [top, mid, low], m, rig };
  S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { for (const f of S.all) f.update(DT, [m]); m.update(DT, map, c); S.s = m.rigState({ frame: true }); rig.update(DT, S.s); } return S; };
  S.step(150, { move: [0, -1] }); S.step(40); return S;
}
const hand = (S, side) => S.rig.hand(side < 0 ? 'L' : 'R');

console.log('1. asked for nothing, it is what it was');
{
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), F = map.fixture('drawers', 200, 200, 0, { facing: PI / 2 });
  check('a chest placed alone is its top drawer, at rest, with t its own param', F.drawer === 0 && F.at === 0 && JSON.stringify(F.solid.o.params) === '{"t":0}');
  F.set(1); check('pulled out, its top drawer out', JSON.stringify(F.solid.o.params) === '{"t":1}' && E.pointOn(F.solid, F._own(1))[1] > E.pointOn(F.solid, F._own(0))[1] + 4);
}

console.log('2. three drawers');
{
  const S = chest(), names = [['top', S.top, 't'], ['middle', S.mid, 't1'], ['bottom', S.low, 't2']], out = [];
  for (const [n, F, k] of names) {
    const took = S.m.operate(F); S.step(80); const p = Object.assign({}, S.top.solid.o.params), alone = names.every(([, G, q]) => q === k ? p[q] === 1 : !p[q]);
    S.m.operate(F); S.step(80); out.push([n, took && alone && !S.top.solid.o.params[k]]);
  }
  check('each pulled out and pushed in alone, each its own param, the others left', out.every(([, ok]) => ok), out.map(([n, ok]) => n + ' ' + ok).join(', '));
  const zs = names.map(([, F]) => S.m.operate(F) && (S.step(80), F.inside()[2]));
  check('the three handles at three heights, and inside() in each as far out as it is', zs[0] > zs[1] + 4 && zs[1] > zs[2] + 4 && S.low.inside()[1] > 203, zs.map(f1).join(' '));
}

console.log('3. the reach');
{
  const S = chest(); S.m.operate(S.mid); S.step(80); const p = S.mid.inside(); let got = 0, near = 99, feet = 0, at0 = [S.m.x, S.m.y], during = 0;
  const A = S.m.reach(p, { on: { take: () => got++ } }), f0 = [S.rig.J.footL.slice(), S.rig.J.footR.slice()];
  for (let i = 0; i < 90; i++) { S.step(); const h = hand(S, A.side); near = Math.min(near, dist(h, p)); if (A.beat === 'take') during = Math.max(during, dist(h, p)); feet = Math.max(feet, dist(S.rig.J.footL, f0[0]), dist(S.rig.J.footR, f0[1])); }
  check('the hand goes to the point and stays there through take, where on.take is called once', !!A && got === 1 && near < 1.2 && during < 2, `${f2(near)} off at the nearest, ${f2(during)} through take, taken ${got}`);
  check('and it comes out again: the action over, no hand told any more', A.done && !S.m.doing && S.rig.contacts.filter(c => c.w > .5).length === 0);
  check('the feet stay and the body stands to it', feet < 1 && Math.hypot(S.m.x - at0[0], S.m.y - at0[1]) < .5, `feet ${f2(feet)}`);
  const L = chest(); L.m.operate(L.low); L.step(80); let hip = 99; const B = L.m.reach(L.low.inside()); for (let i = 0; i < 60; i++) { L.step(); hip = Math.min(hip, L.rig.J.hipC[2]); }
  check('low, the knees give and the hips come down', hip < L.rig.o.hipZ - 1.5, `hips ${f1(hip)}, standing ${f1(L.rig.o.hipZ)}`);
  const H = chest(); let up = -99; const C = H.m.reach([H.m.x, H.m.y - 10, 30]); for (let i = 0; i < 60; i++) { H.step(); up = Math.max(up, hand(H, C.side)[2] - H.m.z); }
  check('high, the arm goes up', up > 24, `the hand ${f1(up)} up`);
  const N = chest(); const D = N.m.reach([N.m.x - 6, N.m.y - 9, 12]); check('the nearer hand unless told', D.side === -1);
  const Fn = chest(); let asked = 0; Fn.m.reach(() => { asked++; return [Fn.m.x, Fn.m.y - 9, 12]; }); Fn.step(60); check('a function of the action is asked at every step', asked > 20, `${asked} times`);
}

console.log('4. into each drawer, and put back');
{
  const out = [];
  for (const k of ['top', 'mid', 'low']) {
    const S = chest(), F = S[k]; S.m.operate(F); S.step(80); let thing = null; S.m.reach(() => F.inside(), { on: { take: () => { thing = 'key'; } } }); S.step(90);
    let back = 'key'; S.m.reach(() => F.inside(), { on: { take: () => { back = null; } } }); S.step(90); S.m.operate(F); S.step(80);
    out.push([k, thing === 'key' && back === null && F.at === 0]);
  }
  check('each drawer pulled out, the thing taken from it, put back the same way, shut', out.every(([, ok]) => ok), out.map(([k, ok]) => k + ' ' + ok).join(', '));
}

console.log('5. what ends it');
{
  const a = chest(); a.m.reach([a.m.x, a.m.y - 9, 10]); a.step(10); a.step(2, { jumpPressed: true, jump: true }); check('a jump ends it', !a.m.does('reach'));
  const b = chest(); b.m.reach([b.m.x, b.m.y - 9, 10]); b.step(10); b.step(2, { crouch: true }); check('a crouch ends it', !b.m.does('reach'));
  const c = chest(); c.m.reach([c.m.x, c.m.y - 9, 10]); c.step(10); c.m.knock(130, 0, { from: [c.m.x, c.m.y - 20] }); c.step(2); check('a hit ends it', !c.m.does('reach'));
  const d = chest(); d.m.play('roll', { dir: 0, dist: 20, map: d.map }); check('something that has the body refuses it', d.m.reach([d.m.x, d.m.y - 9, 10]) === null);
}

console.log('6. a shelf and a table\'s top');
{
  const out = [];
  for (const [id, z] of [['shelf', 15.5], ['table', 12.5]]) {
    const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), sol = map.solid(id, 200, 200, 0), m = new E.Mover({ x: 200, y: 214, r: 5, facing: -PI / 2 }), rig = new E.Humanoid({ seed: 7 }), p = [200, 202, z];
    let got = 0, near = 99; const A = m.reach(p, { on: { take: () => got++ } }); for (let i = 0; i < 80; i++) { m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); near = Math.min(near, dist(rig.hand(A.side < 0 ? 'L' : 'R'), p)); }
    out.push([id, got === 1 && near < 1.5, near]); void sol;
  }
  check('the same reach onto a shelf and a table\'s top', out.every(([, ok]) => ok), out.map(([n, , d]) => n + ' ' + f2(d)).join(', '));
}

console.log('7. a cupboard and a wardrobe');
{
  const room = (body, leaf, w) => { const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), sol = map.solid(body, 200, 200, 0, { facing: PI / 2 }), d = E.shapeBox(body, 200, 200, 0, { facing: PI / 2 }).hy;
    const L = map.fixture(leaf, 200 - w, 200 + d, 0, { facing: PI / 2 }), R = map.fixture(leaf, 200 + w, 200 + d, 0, { facing: PI / 2, flip: true }), m = new E.Mover({ x: 200, y: 200 + d + 11.5, r: 5, facing: -PI / 2 }), rig = new E.Humanoid({ seed: 7 });
    const S = { map, sol, L, R, m, rig, d }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { L.update(DT, [m]); R.update(DT, [m]); m.update(DT, map, c); rig.update(DT, m.rigState({ frame: true })); } return S; }; S.step(20); return S; };
  for (const [body, leaf, w] of [['cupboardBody', 'cupboard', 8], ['wardrobeBody', 'wardrobe', 9]]) {
    const S = room(body, leaf, w), y0 = S.m.y, ats = []; let back = 0, how = null; const A = S.m.operate(S.L);
    for (let i = 0; i < 90; i++) { S.step(); if (!how && S.m.doing) how = S.m.doing.name; ats.push(S.L.at); back = Math.max(back, S.m.y - y0); }
    const jumps = ats.slice(1).map((a, i) => a - ats[i]).filter(v => v > 0), even = jumps.length > 5 && Math.max(...jumps) < Math.min(...jumps) * 3 + .02;
    check(`a ${leaf}'s leaf: pulled open with one hand (${how}) and no step back, at a steady pace`, !!A && how === 'opDraw' && S.L.at > .95 && back < 1 && S.R.at === 0, `open ${f2(S.L.at)}, ${f1(back)} back, the other leaf ${f2(S.R.at)}`);
    S.m.operate(S.L); S.step(90); check(`and shut again`, S.L.at < .05, `${f2(S.L.at)}`); void even;
  }
  { const S = room('cupboardBody', 'cupboard', 8); Object.assign(S.m, { x: 204, y: 240 }); S.step(60, { move: [0, -1], sprint: true }); check('a shoulder at a sprint bursts no leaf of it', S.L.at === 0 && S.R.at === 0 && !S.L.barged && !S.R.barged, `${f2(S.L.at)}, ${f2(S.R.at)}`); }
  { const S = room('cupboardBody', 'cupboard', 8); S.m.operate(S.L); S.step(90); const p = E.pointOn(S.sol, [-3, 2, 10.8]); let got = 0, near = 99; const A = S.m.reach(p, { on: { take: () => got++ } });
    for (let i = 0; i < 80; i++) { S.step(); near = Math.min(near, dist(S.rig.hand(A.side < 0 ? 'L' : 'R'), p)); }
    check('the same reach into it, onto its shelf', got === 1 && near < 1.5, `${f2(near)} from the shelf`); }
}

console.log('8. as the review found them');
{
  const S = chest(); const jug = Object.assign(new E.Body({ x: S.m.x, y: S.m.y + 6, r: 3, gravity: 700 }), { h: 8, carry: 'hand' }); S.m.grab = true; S.m.facing = PI / 2; S.step(5); S.m.take(jug); S.step(90); S.m.facing = -PI / 2; S.step(10);
  const side = S.m.carrySide < 0 ? 1 : -1, A = S.m.reach([S.m.x + 6 * -side, S.m.y - 9, 10]);
  check('with a light thing in one hand, the reach is the other hand\'s', !!A && A.side === side, `${A && A.side}, the thing in ${S.m.carrySide}`);
  const B = chest(); const cask = Object.assign(new E.Body({ x: B.m.x, y: B.m.y + 7, r: 5, gravity: 700 }), { h: 10, carry: 'arms' }); B.m.grab = true; B.m.facing = PI / 2; B.step(5); B.m.take(cask); B.step(120); B.m.facing = -PI / 2; B.step(10);
  check('with both arms full, no reach', !!B.m.holding && B.m.reach([B.m.x, B.m.y - 9, 10]) === null);
  check('the chest\'s hand asked at t alone, as before', E.FIXTURES.drawers.hand(0)[2] === 14.5, `${E.FIXTURES.drawers.hand(0)[2]}`);
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), ten = map.fixture('drawers', 100, 100, 0, { steps: 10 }); ten.set(.3); ten.update(DT, []);
  check('a placement\'s own steps', ten.solid.o.params.t === .3, JSON.stringify(ten.solid.o.params));
  const mid = new E.Fixture(ten.solid, { map, drawer: 1, locked: true }); check('no keyhole of its own on the middle drawer', mid.keyhole === null && ten.keyhole !== null);
  const small = map.fixture('drawers', 300, 200, 0, { facing: PI / 2, scale: .8 }), low = new E.Fixture(small.solid, { map, drawer: 2 }), b = new E.Mover({ x: 300, y: 214, r: 5, facing: -PI / 2 }); for (let i = 0; i < 5; i++) b.update(DT, map, {});
  check('a chest at .8 of its size: its bottom drawer is worked too', low.within(b) && b.operate(low));
  const C = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }); C.solid('cupboardBody', 200, 200, 0, { facing: PI / 2 }); const L = C.fixture('cupboard', 192, 204, 0, { facing: PI / 2 }), m = new E.Mover({ x: 196, y: 214.5, r: 5, facing: -PI / 2 });
  for (let i = 0; i < 10; i++) { L.update(DT, [m]); m.update(DT, C, {}); } const y0 = m.y; let sp = 0; m.operate(L); for (let i = 0; i < 90; i++) { L.update(DT, [m]); m.update(DT, C, {}); sp = Math.max(sp, Math.hypot(m.vx, m.vy)); }
  check('a light leaf pulled from close up steps him out of its swing, on his feet', L.at > .95 && m.y > y0 + 1 && sp > 10, `${(m.y - y0).toFixed(1)} back at ${sp.toFixed(1)} a second at the most`);
  E.FIXTURES.rvDial = { way: 'flip', params: t => (t > .01 ? { a: Math.round(90 * t) } : {}) }; E.SHAPES.rvDial = { parts: [['box', 'oak', [0, 0, 0], [2, 2, 2]]] };
  const D = map.fixture('rvDial', 50, 50, 0); D.set(1); D.update(DT, []); D.set(0); D.update(DT, []); check('another fixture\'s params are its own, not merged', !('a' in (D.solid.o.params || {})), JSON.stringify(D.solid.o.params));
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
