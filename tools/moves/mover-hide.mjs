// Hiding inside a thing (engine/my-3d2dge.js: section 19z, a seat's inside; the map's sight): a wardrobe, a crate, a barrel
// sat in as a seat, the body hidden while it is in (docs/HANDOFF-EVERYDAY.md, E2). Each case scripted with no browser, at the
// engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a seat with no inside leaves the body seen; hidden is never set
//   2. in: sit() on a seat with inside swings him in with no hop; once in, hidden is true, the rig's state says hidden, and
//      map.sight from a guard who saw him before sees him not
//   3. out: stand() steps him out to the seat's out, seen again from the first step of it; a hit throws him out, seen
//   4. the same run twice
//   5. as the review found them: E.sees sees a hidden body not; an inside seat with no out is walked up to from its front and
//      left by its front alone; a hit or an action while hidden starts from before it, not through its back or sides; its
//      way out shut, he stays in
// Usage: node tools/moves/mover-hide.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1);
/** a wardrobe's body at (200, 200) facing south, a seat inside it, a body before it and a guard across the room */
function room(o = {}) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), sol = map.solid('wardrobeBody', 200, 200, 0, { facing: PI / 2 });
  const seat = E.seat(Object.assign({ on: sol, at: [0, 0, 7], legs: 7, out: [0, 16], inside: true, reach: 20 }, o)), m = new E.Mover({ x: 200, y: 218, r: 5, facing: -PI / 2 }), guard = { x: 200, y: 300, z: 0 };
  const S = { map, sol, seat, m, guard, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { m.update(DT, map, c); S.log.push({ hidden: !!m.hidden, seen: map.sight(guard, m), seating: m.seating, z: m.z, st: m.rigState({ frame: true }) }); } return S; };
  S.step(10); return S;
}

console.log('1. asked for nothing, it is what it was');
{ const S = room({ inside: undefined }); const seen0 = S.map.sight(S.guard, S.m); S.m.sit(S.seat); S.step(120); check('a seat with no inside: on it he is seen, and hidden is never set', seen0 && S.m.seated && !S.log.some(e => e.hidden) && S.log.every(e => e.seen)); }

console.log('2. in');
{
  const S = room(), seen0 = S.map.sight(S.guard, S.m), took = S.m.sit(S.seat); let hop = 0; S.step(120); const z0 = S.log[0].z; for (const e of S.log) if (e.seating === 'in') hop = Math.max(hop, e.z - (z0 || 0));
  check('sit() swings him in, with no hop', took && !!S.m.seated && !S.m.seating && hop < 1, `up ${f1(hop)}`);
  const last = S.log[S.log.length - 1];
  check('once in, hidden, and the rig\'s state says so', S.m.hidden === true && last.st.hidden === true);
  check('a guard who saw him before sees him not', seen0 && last.seen === false);
}

console.log('3. out');
{
  const S = room(); S.m.sit(S.seat); S.step(120); S.log.length = 0; S.m.stand(); S.step(60); const first = S.log.find(e => e.seating === 'out');
  check('stand() steps him out to the seat\'s out, seen again from the first step of it', !S.m.seated && !S.m.hidden && !!first && !first.hidden && first.seen && Math.abs(S.m.y - 216) < 3, `at ${f1(S.m.y)}`);
  const H = room(); H.m.sit(H.seat); H.step(120); H.m.knock({ x: H.m.x, y: H.m.y - 20 }); H.step(5); check('a hit throws him out, seen', !H.m.seated && !H.m.hidden && H.map.sight(H.guard, H.m));
}

console.log('5. as the review found them');
{
  const S = room(); S.m.sit(S.seat); S.step(120); const g = { x: 200, y: 290, facing: -PI / 2, r: 5 }, saw = E.sees(g, S.m, { map: S.map, range: 200 });
  check('E.sees, the guard\'s eyes, sees a hidden body not', S.m.hidden && !saw.seen && saw.exposure === 0, `seen ${saw.seen}, exposure ${saw.exposure}`);
  const inBox = (m, sol) => { const lx = Math.abs((m.x - sol.x) * sol.c + (m.y - sol.y) * sol.s), ly = (-(m.x - sol.x) * sol.s + (m.y - sol.y) * sol.c); return [lx, ly]; };
  const B = room({ out: undefined }); Object.assign(B.m, { x: 222, y: 206 }); B.step(5); B.m.sit(B.seat); let side = 0; for (let i = 0; i < 400 && (B.m.seating || !B.m.seated); i++) { B.step(); const [lx, ly] = inBox(B.m, B.sol); if (lx < 9 + 4 && lx > 6 && Math.abs(ly) < 6 && B.m.seating === 'in') side++; }
  check('an inside seat with no out: from beside it he walks round to its front, and never in through its side', !!B.m.seated && side === 0, `${side} steps in through its side`);
  B.log.length = 0; B.m.stand(); B.step(90); const [lx, ly] = inBox(B.m, B.sol);
  check('and out again only by its front, a step before it', !B.m.seated && lx < 3 && ly > 6 + 4, `at ${f1(lx)} across, ${f1(ly)} before it`);
  const inside = (m, sol) => { const [lx, ly] = inBox(m, sol); return lx < 9 + 4 && Math.abs(ly) < 6 + 4; };
  const K = room(); K.m.sit(K.seat); K.step(120); K.m.knock({ x: K.m.x, y: K.m.y + 30 }); let kin = 0; for (let i = 0; i < 60; i++) { K.step(); if (inside(K.m, K.sol)) kin++; } const [kx, ky] = inBox(K.m, K.sol);
  check('hit from before it while hidden, he is thrown from its way in, and not through its back', !K.m.seated && kin === 0 && ky > 6, `${kin} steps in it; at ${f1(kx)} across, ${f1(ky)} before it`);
  const A = room(); A.m.sit(A.seat); A.step(120); A.m.play('roll', { dir: 0, dist: 20, map: A.map }); let ain = 0; for (let i = 0; i < 60; i++) { A.step(); if (inside(A.m, A.sol)) ain++; } const [ax, ay] = inBox(A.m, A.sol);
  check('an action while hidden starts from before it, not through its side', !A.m.seated && ain === 0, `${ain} steps in it; at ${f1(ax)} across, ${f1(ay)} before it`);
}

{ const S = room(); S.m.sit(S.seat); S.step(120); S.map.set(12, 13, 1); const went = S.m.stand(); S.step(60);   // (a wall where its way out is: the cell at (200, 216))
  check('its way out shut (a wall before it), he stays in: never out through its sides or its back', !went && !!S.m.seated && S.m.hidden, `stand ${went}, seated ${!!S.m.seated}, at ${f1(S.m.x)}, ${f1(S.m.y)}`); }

console.log('4. the same run twice');
{ const run = () => { const S = room(); S.m.sit(S.seat); S.step(100); S.m.stand(); S.step(60); return S.log.map(e => [e.hidden, e.z.toFixed(3)].join()).join(' '); }; check('the same run twice', run() === run()); }

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
