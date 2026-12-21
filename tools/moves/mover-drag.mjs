// Dragging (engine/my-3d2dge.js: E.Mover's drag, section 19j's DRAGGING): a sack, a body knocked down, a heavy thing on the
// floor, taken by both hands low and dragged as he walks backward (docs/HANDOFF-EVERYDAY.md, E1). Each case scripted with no
// browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a body that never drags has no word of it
//   2. taking hold: of a thing on the floor before it, not one far off or up on a table; dragging is the thing, and
//      thing.draggedBy the body; it turns to it
//   3. the drag: the stick away from it walks him backward with it, slowly (dragSpeed), the thing kept that far before his
//      feet; toward it, or let go, he stands holding on; a wall behind the thing stops them both
//   4. the figure: leant back, both hands low on it (told to the figure)
//   5. letting go: drag(null), a jump, a crouch, a hit; not when he holds, sits or works
//   6. the same run twice
//   7. as the review found them: backing toward a pond it stops at the water and never swims with the thing; another move
//      that takes its step lets go, and so do a thing taken in hand, a lean and place(); let go of, the thing stays where it
//      was left; a body dragged that gets up is let go of as it begins to; a sack wider than he is stops at a
//      solid; backing to a raised floor's edge he stops there, still holding on
// Usage: node tools/moves/mover-drag.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1);
/** open ground, a wall row at the top, a sack at (200, 200) and a body south of it facing it */
function yard(o = {}) {
  const map = new E.TileMap({ rows: Array.from({ length: 30 }, (_, r) => r === 2 ? '#'.repeat(40) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 40 } } });
  const sack = Object.assign(new E.Body({ x: 200, y: 200, r: 6, gravity: 700 }), { h: 10 }), m = new E.Mover(Object.assign({ x: 200, y: 214, r: 5, facing: -PI / 2 }, o)), rig = new E.Humanoid({ seed: 7 });
  const S = { map, sack, m, rig, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { if (!sack.draggedBy) sack.update(DT, map); m.update(DT, map, typeof c === 'function' ? c(i) : c); const s = m.rigState({ frame: true }); rig.update(DT, s); S.log.push({ s, sp: Math.hypot(m.vx, m.vy), gap: Math.hypot(sack.x - m.x, sack.y - m.y) }); } return S; };
  S.step(10); return S;
}

console.log('1. asked for nothing, it is what it was');
{ const S = yard(); S.step(60); check('a body that never drags says no word of it', !S.m.dragging && !S.sack.draggedBy && !('pull' in S.m.rigState())); }

console.log('2. taking hold');
{
  const S = yard(); const ok = S.m.drag(S.sack); check('of a thing on the floor before it: dragging is the thing, and thing.draggedBy the body', ok && S.m.dragging === S.sack && S.sack.draggedBy === S.m);
  const F = yard({ y: 260 }); check('not one far off', !F.m.drag(F.sack));
  const T = yard(); T.sack.z = 12; check('nor one up on a table', !T.m.drag(T.sack));
}

console.log('3. the drag');
{
  const S = yard(); S.m.drag(S.sack); S.step(5); const g0 = Math.hypot(S.sack.x - S.m.x, S.sack.y - S.m.y), y0 = S.m.y; S.log.length = 0; S.step(120, { move: [0, 1] });
  const top = Math.max(...S.log.map(e => e.sp)), gaps = S.log.map(e => e.gap);
  check('the stick away from it walks him backward with it, slowly', S.m.y > y0 + 20 && top <= 26.5 && top > 15, `${f1(S.m.y - y0)} back, ${f1(top)} a second at the most`);
  check('the thing kept that far before his feet', Math.max(...gaps) - Math.min(...gaps) < .5 && S.sack.y < S.m.y, `${f1(Math.min(...gaps))} to ${f1(Math.max(...gaps))}`);
  check('he faces it as he goes', Math.abs(Math.sin(S.m.facing) + 1) < .02);
  const y1 = S.m.y; S.step(60, { move: [0, -1] }); check('toward it, he stands holding on', Math.abs(S.m.y - y1) < 2 && S.m.dragging === S.sack, `${f1(S.m.y - y1)}`);
  const y2 = S.m.y; S.step(60); check('let go of the stick, the same', Math.abs(S.m.y - y2) < 1.5 && S.m.dragging === S.sack);
  const W = yard({ y: 60, facing: PI / 2 }); Object.assign(W.sack, { x: 200, y: 74 }); W.m.drag(W.sack); W.step(120, { move: [0, -1] });
  check('a wall behind him stops them both', W.m.y > 47 && W.sack.y - W.m.y > 8, `at ${f1(W.m.y)}, the sack ${f1(W.sack.y)}`);
}

console.log('4. the figure');
{
  const S = yard(); S.m.drag(S.sack); S.step(60, { move: [0, 1] }); const s = S.log[S.log.length - 1].s, hz = Math.max(S.rig.hand('L')[2], S.rig.hand('R')[2]) - S.m.z, toward = Math.min(Math.hypot(S.rig.hand('L')[0] - S.sack.x, S.rig.hand('L')[1] - S.sack.y), Math.hypot(S.rig.hand('R')[0] - S.sack.x, S.rig.hand('R')[1] - S.sack.y));
  check('leant back, both hands on it, low', !!s.pull && s.handL > .5 && s.handR > .5 && hz < 12 && toward < 9, `pull ${!!s.pull}, hands ${f1(hz)} up, ${f1(toward)} from the sack's middle`);
}

console.log('5. letting go');
{
  for (const [name, f] of [['drag(null)', S => S.m.drag(null)], ['a jump', S => S.step(2, { jumpPressed: true, jump: true })], ['a crouch', S => S.step(2, { crouch: true, crouchPressed: true })], ['a hit', S => { S.m.knock({ x: S.m.x, y: S.m.y + 20 }); S.step(2); }]]) {
    const S = yard(); S.m.drag(S.sack); S.step(10); f(S); S.step(2); check(`${name} lets go`, !S.m.dragging && !S.sack.draggedBy);
  }
  const H = yard({ grab: true }); const jug = Object.assign(new E.Body({ x: 200, y: 220, r: 3, gravity: 700 }), { h: 8, carry: 'hand' }); H.m.facing = PI / 2; H.step(5); H.m.take(jug); H.step(90); H.m.facing = -PI / 2; H.step(5);
  check('not with a thing in its hands', !!H.m.holding && !H.m.drag(H.sack));
}

console.log('7. as the review found them');
{
  const LEG = { '~': { floor: 'water', block: true } }, rows = Array.from({ length: 12 }, () => '.'.repeat(5) + '~'.repeat(5) + '.'.repeat(20)), pond = new E.TileMap({ rows, legend: LEG, types: {} });
  const m = new E.Mover({ x: 176, y: 96, r: 5, swim: true, facing: 0 }), sack = Object.assign(new E.Body({ x: 190, y: 96, r: 6, gravity: 700, friction: 12 }), { h: 10 }); const st = (n, c = {}) => { for (let i = 0; i < n; i++) { if (!sack.draggedBy) sack.update(DT, pond); m.update(DT, pond, c); } };
  st(10); m.drag(sack); let swam = 0, jump = 0, sx = sack.x; for (let i = 0; i < 600; i++) { st(1, { move: [-1, 0] }); if (m.swimming) swam++; jump = Math.max(jump, Math.abs(sack.x - sx)); sx = sack.x; }
  check('backing toward a pond: it stops at the water, and never swims with the thing', swam === 0 && m.x >= 160 + 4.9 && jump < 2, `${swam} steps swimming, at ${f1(m.x)}; the sack ${f1(jump)} in a step at the most`);
  Object.assign(m, { x: 120, vx: 0 }); st(30); check('another move that takes its step (the water) lets go', !m.dragging && !sack.draggedBy, `swimming ${!!m.swimming}, dragging ${!!m.dragging}`);
}
{
  const H = yard({ grab: true }); const jug = Object.assign(new E.Body({ x: 200, y: 224, r: 3, gravity: 700 }), { h: 8, carry: 'hand' }); H.m.drag(H.sack); H.step(5); H.m.facing = PI / 2; H.m.take(jug); H.step(90, { move: [0, 1] });
  check('a thing taken in hand lets go of the drag', !H.m.dragging || !H.m.holding, `holding ${!!H.m.holding}, dragging ${!!H.m.dragging}`);
  E.SHAPES.dgPost = E.SHAPES.dgPost || { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [6, 6, 40]]] }; const L = yard(); const post = L.map.solid('dgPost', 214, 214, 0); L.m.drag(L.sack); L.step(5); const lean = L.m.leanOn(post, { wall: true }); L.step(30);
  check('a lean lets go of the drag', !(lean && L.m.dragging), `leaning ${!!L.m.leaning}, dragging ${!!L.m.dragging}`);
  const P = yard(); P.m.drag(P.sack); P.step(5); P.m.place(60, 300); P.step(5); check('place() (respawn) lets go, and the thing stays where it was', !P.m.dragging && Math.hypot(P.sack.x - 200, P.sack.y - 200) < 3, `the sack at ${f1(P.sack.x)}, ${f1(P.sack.y)}`);
  const F = yard(); F.m.drag(F.sack); F.step(60, { move: [0, 1] }); F.m.drag(null); const x0 = F.sack.x, y0 = F.sack.y; F.step(240); check('let go of, the thing stays where it was left: it does not slide on', Math.hypot(F.sack.x - x0, F.sack.y - y0) < .5, `${f1(Math.hypot(F.sack.x - x0, F.sack.y - y0))} after`);
  const G = yard(), guard = new E.Mover({ x: 200, y: 200, r: 5, facing: PI / 2 }); Object.assign(G.m, { y: 254 }); const gs = (n, c = {}) => { for (let i = 0; i < n; i++) { guard.update(DT, G.map, {}); G.m.update(DT, G.map, c); } };
  gs(10); guard.knock({ x: 200, y: 180 }, { down: true }); for (let i = 0; i < 400 && !(guard.onGround && guard.z === 0 && Math.hypot(guard.vx, guard.vy) < 1); i++) gs(1); const took = guard.downed ? G.m.drag(guard) : false; let up = 0; let hop = 0, px = guard.x, py = guard.y; for (let i = 0; i < 1200 && G.m.dragging; i++) { gs(1, { move: [0, 1] }); if (!guard.downed && !(guard.stun > 0)) up++; if (i > 5) hop = Math.max(hop, Math.hypot(guard.x - px, guard.y - py)); px = guard.x; py = guard.y; }   // (past the first steps, where the hold takes it to his hands)
  for (let i = 0; i < 240; i++) { gs(1); hop = Math.max(hop, Math.hypot(guard.x - px, guard.y - py)); px = guard.x; py = guard.y; } const jump = hop;
  check('a body dragged that gets up is let go of as it begins to, and gets up where it was dragged to', took && !G.m.dragging && up < 3 && !guard.downed && jump < 3, `${up} steps held after it was up, ${jump.toFixed(1)} in a step at the most`);
}

{
  E.SHAPES.dgPillar = E.SHAPES.dgPillar || { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [10, 10, 40]]] };
  const S = yard(); Object.assign(S.sack, { r: 10, x: 200, y: 196 }); S.map.solid('dgPillar', 213, 214, 0); S.m.drag(S.sack); let into = 0; for (let i = 0; i < 240; i++) { S.step(1, { move: [0, 1] }); const sol = S.map.solids[0], nx = Math.max(sol.x - sol.hx, Math.min(S.sack.x, sol.x + sol.hx)), ny = Math.max(sol.y - sol.hy, Math.min(S.sack.y, sol.y + sol.hy)); if (Math.hypot(S.sack.x - nx, S.sack.y - ny) < S.sack.r - .5) into++; }
  check('a sack wider than he is stops at a solid beside his way, and so does he', into === 0, `${into} steps the sack in the solid`);
  const rows = Array.from({ length: 30 }, (_, r) => r >= 10 && r <= 16 ? '.'.repeat(8) + 'P'.repeat(10) + '.'.repeat(22) : '.'.repeat(40)); const map = new E.TileMap({ rows, legend: { P: 1 }, types: { 1: { h: 20 } } });
  const sack = Object.assign(new E.Body({ x: 200, y: 200, z: 20, r: 6, gravity: 700 }), { h: 10 }), m = new E.Mover({ x: 200, y: 214, z: 20, r: 5, facing: -PI / 2 }); m.groundZ = 20; for (let i = 0; i < 20; i++) { if (!sack.draggedBy) sack.update(DT, map); m.update(DT, map, {}); }
  m.drag(sack); let lowest = 99; for (let i = 0; i < 400; i++) { if (!sack.draggedBy) sack.update(DT, map); m.update(DT, map, { move: [0, 1] }); lowest = Math.min(lowest, m.z); }
  check('backing to the edge of a raised floor, he stops at it, still holding the sack, and stays up', !!m.dragging && lowest > 19.5 && m.onGround, `dragging ${!!m.dragging}, lowest ${lowest.toFixed(1)}`);
}

console.log('6. the same run twice');
{ const run = () => { const S = yard(); S.m.drag(S.sack); S.step(200, i => ({ move: [Math.sin(i / 30) * .5, 1] })); return [S.m.x, S.m.y, S.sack.x, S.sack.y].map(v => v.toFixed(4)).join(','); }; check('the same run twice', run() === run()); }

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
