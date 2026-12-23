// The court of bells (src/emberdeep/93-playground.js, THE COURT: stations jump_up, long_jump, back_flip, side_flip, three_jumps, wall_kick, pound, hoop, spin_jump): nine bells, each hung where one jump
// of his will have it and the others will not. The jumps are the engine's (section 17e); what is held here is that each is asked for, and has its reason. A line a case:
//   1. the addresses: at each he stands and is told
//   2. each bell by its own jump, made as a player makes it, at his own size, half and double (they hang by as much lower or higher as he is)
//   3. and not by another: under the low roof a plain jump ends in the water, from the plinth it does not reach, one jump at the pool falls into it, the pad goes a third of the way up for a landing, the hoop is a drum's
//      skin to who walks at it, the chimes hang still for a jump and for a twirl on the ground
//   4. all nine, one after another: the court plays, and then they are dark again
//   5. Codex and Dan may walk through it, and what they can jump they ring
//   6. by the keys as people hold them, in the turned view, where a pair of them is eighteen degrees off: the long jump, and the three jumps with each press a twentieth of a second late, a run and with the sprint held; and by a stick that
//      is out as far as it goes, or not quite
// Usage: node tools/build.mjs, then node tools/stations/court.mjs   (or node tools/stations-test.mjs court). A picture: check-output/stations/three_jumps-third.png
import { station, check, every, note, done } from './lib.mjs';

const IDS = ['jump_up', 'long_jump', 'back_flip', 'side_flip', 'three_jumps', 'wall_kick', 'pound', 'hoop', 'spin_jump'], S = station('jump_up');
console.log('1. their addresses'); for (const id of IDS) await station(id).stands(['wanderer']);

// how each is made, by the buttons (in the page: F, and k: 1 as it is asked for, 0 a plain jump there instead)
const MADE = {
  jump_up: `(F, k) => { F.go(0, -1); F.until(() => F.h.y < 1901, 3); F.go(); F.tick(16); if (k) F.hold('jump'); else F.press('jump'); F.tick(50); }`,
  long_jump: `(F, k) => { F.go(1, 0); F.until(() => F.h.x > 882, 3); if (k) { F.hold('crouch'); F.tick(2); } F.hold('jump'); F.tick(12); F.hold('crouch', false); F.until(() => F.h.onGround || F.h.swimming, 2); }`,
  back_flip: `(F, k) => { F.put(944, 1904, -Math.PI / 2, 20).tick(10); if (k) { F.hold('crouch'); F.tick(16); } F.hold('jump'); F.tick(60); }`,
  side_flip: `(F, k) => { F.go(1, 0); F.until(() => F.h.x > 1036, 3); if (k) { F.go(-1, 0); F.tick(5); } F.hold('jump'); F.tick(60); }`,
  three_jumps: `(F, k) => { F.go(1, 0); F.until(() => F.h.x > (k ? 1012 : 1140), 4); for (let n = k ? 3 : 1; n > 0; n--) { F.hold('jump'); F.tick(4); F.until(() => F.h.onGround || F.h.swimming, 2); F.hold('jump', false); F.tick(1); } }`,
  wall_kick: `(F, k) => { F.go(0, -1); F.until(() => F.h.y < 1922, 3); let s = 1; F.go(s, 0); F.tick(2); F.hold('jump'); if (k) for (let n = 0; n < 5; n++) { F.tick(5); if (F.until(() => Math.abs(F.h.x - 1120 - s * (16 - F.h.r)) < 2 || F.h.onGround, 1) < 0 || F.h.onGround) break; F.hold('jump', false); F.tick(1); F.hold('jump'); s = -s; F.go(s, 0); } F.tick(40); }`,
  pound: `(F, k) => { F.go(0, -1); F.until(() => F.h.y < 1926, 3); F.go(); F.tick(12); F.hold('jump'); F.tick(17); F.hold('jump', false); if (k) F.press('crouch'); F.tick(100); }`,
  hoop: `(F, k) => { F.go(0, -1); F.until(() => F.h.y < 1950, 3); if (k) F.press('dodge'); F.tick(36); }`,
  spin_jump: `(F, k) => { F.go(0, -1); F.until(() => F.h.y < 1936, 3); F.go(); F.tick(12); if (k) { F.press('twirl'); F.tick(2); } F.hold('jump'); F.tick(50); }`
};
const ring = (F, [id, made, k]) => { const bell = () => F.PG.ground('gorge').jump_up.bells.find(b => b.id === id); F.spot(id).tick(12); const n = bell().n; (0, eval)(made)(F, k); F.go(); for (const a of ['jump', 'crouch']) F.hold(a, false); const P = F.PG.ground('gorge').jump_up.puck; return { id, size: F.h.size || 1, rung: bell().n - n, lit: bell().lit, wet: !!F.h.swimming, x: F.h.x, y: F.h.y, words: F.words }; };

console.log('2. each by its own jump');
const R = await S.visits([1, .5, 2].flatMap(size => IDS.map(id => [{ size, into: .5 }, ring, [id, MADE[id], 1]])));
for (const id of IDS) every(R.filter(r => r && r.id === id), r => r.rung > 0 && r.lit, `${id} rings by the jump it asks for, at three sizes`);

console.log('3. and not by another');
const N = await S.visits(IDS.filter(id => id !== 'jump_up').map(id => [{ into: .5 }, ring, [id, MADE[id], 0]])), of = id => N.find(r => r && r.id === id);
every(N, r => r && !r.rung, 'a plain jump, or a run at it, rings none of the eight');
check(of('long_jump') && of('long_jump').wet, 'under the low roof it ends in the water', of('long_jump')); check(of('three_jumps') && of('three_jumps').wet, 'one jump at the pool, and he is in it', of('three_jumps')); check(of('hoop') && (of('hoop').y > 1926 || Math.abs(of('hoop').x - 1262) > 12), 'and the paper hoop turns back who only walks at it', of('hoop'));

console.log('4. all nine');
const A = await S.visit({ into: .5 }, (F, MADE) => { const out = []; for (const id in MADE) { F.spot(id).tick(12); (0, eval)(MADE[id])(F, 1); F.go(); for (const a of ['jump', 'crouch']) F.hold(a, false); F.tick(20); out.push(F.PG.ground('gorge').jump_up.bells.filter(b => b.lit).length); if (F.PG.ground('gorge').jump_up.all) break; } const G = () => F.PG.ground('gorge').jump_up; const all = G().all, plays = G().tune >= 0; F.tick(260); return { out, all, plays, dark: G().bells.every(b => !b.lit), words: F.words }; }, MADE);
check(A && A.all === 1 && A.plays, `one more is lit with each, and at the ninth the court plays (${A && A.out.join(' ')})`, A); check(A && A.dark, 'and when it has, they are dark again', A);

console.log('5. the others');
const O = await S.visits(['codex', 'dan'].map(hero => [{ hero, into: .5 }, ring, ['jump_up', MADE.jump_up, 1]])); every(O, r => r, 'Codex and Dan are there without a word of trouble'); note(O.map(r => r && (r.rung ? 'rings the first' : 'does not reach the first')).join(', '));
console.log('6. by the keys, and by a thumb');
const KEYS = await S.visits([...[false, true].map(run => ['long_jump', run]), ...[false, true].flatMap(run => [1010, 1018].map(x => ['three_jumps', run, x]))].map(q => [{ view: 'iso', into: .5 }, (F, [id, sprint, x]) => {
  const n = () => F.PG.ground('gorge').jump_up.bells.find(b => b.id === id).n; F.spot(id).tick(16); F.key('ShiftLeft', sprint); F.keys(1, 0);
  if (id === 'long_jump') { F.until(() => F.h.x > 882, 3); F.key('KeyC'); F.tick(3); F.key('Space'); F.tick(9); F.key('KeyC', false); F.until(() => F.h.onGround || F.h.swimming, 2); } else { F.until(() => F.h.x > x, 4); for (let k = 0; k < 3; k++) { F.key('Space'); F.tick(6); F.until(() => F.h.onGround || F.h.swimming, 2); F.key('Space', false); F.tick(4); } }
  F.keys(); return { id, sprint, x, rung: n(), wet: !!F.h.swimming }; }, q]));
every(KEYS, r => r && r.rung === 1, 'the long jump and the three jumps ring by the nearest pair of keys, held');
const PUSH = await station('three_jumps').visits([1, .8].map(push => [{ view: 'iso', into: .5 }, (F, push) => { F.I.lastDevice = 'touch'; const s = F.game.view.groundDirToScreen(1, 0); F.I.hold('sprint', push === 1); F.I.hold('move', s.map(v => v * push)); F.until(() => F.h.x > 1012, 4); for (let k = 0; k < 3; k++) { F.hold('jump'); F.tick(6); F.until(() => F.h.onGround || F.h.swimming, 2); F.hold('jump', false); F.tick(2); } return { push, rung: F.PG.ground('gorge').jump_up.bells.find(b => b.id === 'three_jumps').n }; }, push]));
every(PUSH, r => r && r.rung === 1, 'and the three jumps with the stick out at its rim, which is a sprint anywhere else, or short of it');
await station('three_jumps').visit({ into: .5 }, F => { F.quiet(); F.go(1, 0); F.until(() => F.h.x > 1012, 4); for (let n = 0; n < 2; n++) { F.hold('jump'); F.tick(4); F.until(() => F.h.onGround, 2); F.hold('jump', false); F.tick(1); } F.hold('jump'); F.strip('third', .8, { n: 8, w: 110, h: 130 }); });
done();
