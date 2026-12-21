// Curtains and a blind (engine/my-3d2dge.js: section 24, the fixtures curtains and blind, ways 'part' and 'roll'): two panels
// on a rod parted by both hands at the shoulders and drawn together again, and a roller blind pulled down by its hem with one
// hand overhead and let up (docs/HANDOFF-EVERYDAY.md, B4). Each case scripted with no browser, at the engine's
// own 120 steps a second.
//   1. asked for nothing, it is what it was: the ways a fixture had are the ways it has, and the new two are listed
//   2. curtains: parted to their sides by both hands (opPart), each hand on its panel's inner edge going apart with it, at
//      the shoulders; on says open; drawn together again the same way; the shape's panels narrow as they part
//   3. a blind: pulled down by one hand overhead (opRoll), the hand going down with the hem; on says shut; let up again
//      the hand going up with the hem; the shape's cloth as long as it is down
//   4. hands full: with a light thing in one hand the blind is pulled by the free hand, the curtains refused (they want
//      both); with both arms full, neither
//   5. the same run twice
//   6. as the review found them: let go of mid-way, curtains and a blind pulled down stay where they were left (a blind let
//      up rolls on); curtains are worked from before their middle only, flipped ones by each hand on its own side; the
//      blind's hand on its hem as the pull begins
// Usage: node tools/moves/mover-window.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
/** a window's fixture on a wall at (200, 200) facing south, and a body before it with its figure */
function win(id, mo = {}, o = {}) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), F = map.fixture(id, 200, 200, 0, Object.assign({ facing: PI / 2 }, o)), m = new E.Mover(Object.assign({ x: 200, y: id === 'blind' ? 207 : 211, r: 5, facing: -PI / 2 }, mo)), rig = new E.Humanoid({ seed: 7 });
  const S = { map, F, m, rig, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { F.update(DT, [m]); m.update(DT, map, c); const s = m.rigState({ frame: true }); rig.update(DT, s); S.log.push({ at: F.at, d: m.doing && m.doing.name, L: rig.hand('L'), R: rig.hand('R'), z: m.z, s }); } return S; };
  S.step(10); return S;
}

console.log('1. asked for nothing, it is what it was');
{
  const W = E.FIXTURES, old = ['button', 'switch', 'valve', 'crank', 'drawers', 'lock', 'plate', 'door', 'gate', 'slider', 'hatch'];
  check('the fixtures it had are there, each its own way', old.every(k => W[k] && W[k].way), old.filter(k => !(W[k] && W[k].way)).join(' '));
  check('and the new two, curtains to part and a blind to roll', W.curtains && W.curtains.way === 'part' && W.blind && W.blind.way === 'roll');
}

console.log('2. curtains');
{
  const S = win('curtains'), go = S.m.operate(S.F); S.step(120);
  const draw = S.log.filter(e => e.d === 'opPart'), first = draw.find(e => e.s.handL > .5 && e.s.handR > .5), last = [...draw].reverse().find(e => e.s.handL > .5 && e.s.handR > .5);
  const apart = e => Math.abs(e.L[0] - e.R[0]);
  check('parted by both hands (opPart), each on its panel\'s inner edge, going apart with it', go && !!first && !!last && apart(last) > apart(first) + 8, first && last ? `${f1(apart(first))} apart, then ${f1(apart(last))}` : 'no hands');
  const top = Math.max(...draw.map(e => Math.min(e.L[2], e.R[2]) - e.z)); check('at the shoulders', top > 19 && top < 25, `${f1(top)} up`);
  check('open: at 1, and on says so', S.F.at === 1 && S.F.on);
  const w = t => { const P = E.SHAPES.curtains.make({ t }).filter(p => p[1] === 'c'); return P[0][3][0]; };
  check('the shape\'s panels narrow as they part', w(1) < w(0) * .5, `${f1(w(0))} wide shut, ${f1(w(1))} open`);
  S.log.length = 0; S.m.operate(S.F); S.step(120); check('drawn together again the same way', S.F.at === 0 && !S.F.on && S.log.some(e => e.d === 'opPart'));
}

console.log('3. a blind');
{
  const S = win('blind'), go = S.m.operate(S.F); S.step(120);
  const pull = S.log.filter(e => e.d === 'opRoll' && (e.s.handL > .5 || e.s.handR > .5)), h = e => (e.s.handL > .5 ? e.L : e.R)[2] - e.z;
  const hi = Math.max(...pull.map(h)); check('pulled down by one hand overhead (opRoll), the hand going down with the hem', go && pull.length > 10 && hi > 24 && h(pull[pull.length - 1]) < hi - 8, pull.length ? `${f1(hi)} up, then ${f1(h(pull[pull.length - 1]))}` : 'no hand');
  check('one hand, not two', pull.every(e => !(e.s.handL > .5 && e.s.handR > .5)));
  check('down: at 1, and on says shut', S.F.at === 1 && S.F.on);
  const len = t => E.SHAPES.blind.make({ t })[1][3][2];
  check('the shape\'s cloth as long as it is down', len(1) > len(0) + 10, `${f1(len(0))}, ${f1(len(1))}`);
  S.log.length = 0; S.m.operate(S.F); S.step(120); const up = S.log.filter(e => e.d === 'opRoll' && (e.s.handL > .5 || e.s.handR > .5));
  check('let up again, the hand at the hem', S.F.at === 0 && up.length > 5 && h(up[0]) < 20, up.length ? `the hand ${f1(h(up[0]))} up` : 'no hand');
}

console.log('4. hands full');
{
  const thing = (S, carry) => { const t = Object.assign(new E.Body({ x: S.m.x, y: S.m.y + 6, r: 3, gravity: 700 }), { h: 8, carry }); S.m.grab = true; S.m.facing = PI / 2; S.step(5); S.m.take(t); S.step(90); S.m.facing = -PI / 2; S.step(10); return t; };
  const B = win('blind'); thing(B, 'hand'); const okB = B.m.canOperate(B.F) && B.m.operate(B.F); B.step(120);
  check('with a light thing in one hand the blind is pulled by the free hand', !!B.m.holding && okB && B.F.at === 1);
  const C = win('curtains'); thing(C, 'hand'); check('the curtains refused: they want both', !!C.m.holding && !C.m.canOperate(C.F) && !C.m.operate(C.F));
  const A = win('blind'); thing(A, 'arms'); check('both arms full, not the blind either', !!A.m.holding && !A.m.canOperate(A.F));
}

console.log('5. the same run twice');
{
  const run = () => { const S = win('curtains'); S.m.operate(S.F); S.step(70); S.m.operate(S.F); S.step(70); return S.log.map(e => [e.at, e.L[0], e.R[0]].map(v => v.toFixed(4)).join(',')).join(' '); };
  check('the same run twice', run() === run());
}

console.log('6. as the review found them');
{
  for (const id of ['curtains', 'blind']) { const S = win(id); S.m.operate(S.F); let n = 0; while (S.F.at < .3 && n++ < 200) S.step(); S.step(2, { jumpPressed: true, jump: true }); S.step(150); check(`${id}: let go of mid-way, it stays where it was left`, S.F.at > .2 && S.F.at < .6, `at ${f2(S.F.at)}`); }
  { const S = win('blind'); S.m.operate(S.F); S.step(120); S.m.operate(S.F); let n = 0; while (S.F.at > .7 && n++ < 200) S.step(); S.step(2, { jumpPressed: true, jump: true }); S.step(150); check('a blind let up, let go of mid-way, rolls on up by its spring', S.F.at === 0, `at ${f2(S.F.at)}`); }
  { const S = win('curtains', { x: 205, y: 210 }); check('curtains: from off their middle, not worked', !S.m.canOperate(S.F)); }
  { const S = win('curtains', {}, { flip: true }); S.m.operate(S.F); let ok = 0, n = 0; for (let i = 0; i < 100; i++) { S.step(); const e = S.log[S.log.length - 1]; if (e.d === 'opPart' && e.s.handL > .5 && e.s.handR > .5) { n++; if (e.L[0] < e.R[0]) ok++; } }
    check('flipped curtains: each hand on its own side, the arms not crossed', n > 10 && ok === n, `${ok} of ${n}`); }
  { const S = win('blind'); S.m.operate(S.F); let gap = 99; for (let i = 0; i < 60; i++) { S.step(); const e = S.log[S.log.length - 1]; if (e.d === 'opRoll' && (e.s.handL > .5 || e.s.handR > .5)) { const hem = E.pointOn(S.F.solid, S.F.hand(S.F.at)), H = e.s.handL > .5 ? e.L : e.R; gap = Math.min(gap, Math.hypot(H[0] - hem[0], H[1] - hem[1], H[2] - hem[2])); } }
    check('the blind\'s hand on its hem as the pull goes', gap < 1.5, `${f2(gap)} from it at the nearest`); }
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
