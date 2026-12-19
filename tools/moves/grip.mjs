// A slipping grip, and the kick's word (engine/my-3d2dge.js: E.Mover's gripSlip and kickOff, section 17aa; E.Platformer's,
// section 16g): a body holding on by its hands does not let go at the first miss. Each case scripted with no browser, at
// the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without gripSlip a hit or a spent breath on a hold is a fall at once, with
//      no word of a hand; and a body that holds on to nothing is the same with it as without
//   2. the Mover on a lip, out of breath: one hand off for slipTime, the rig told slipHand; the step the hand is back it
//      lets go
//   3. the Mover on a lip, hit: knock answers true and it holds, a hand off; a second hit while the hand is off, or
//      within gripRest of the slip, knocks it off; after that long a hit is a first miss again, with the other hand
//   4. the Mover on a wall: out of breath, and hit: the same, and it drops slipDrop on the face; with a hand off it
//      neither climbs nor jumps
//   5. on a pole and under a rail: out of breath, a slip, then a fall
//   6. what a slip does not hold: a hit that throws it down, a forced one; a crouch lets go as ever, and a jump waits
//      for the hand
//   7. slipTime, slipDrop and gripRest are the game's to set
//   8. kickOff: a jump from a hang with the stick held away kicks off as it did, and the rig is told kickOff, 1 dying
//      away in a quarter of a second; no other way off a hang says it, and without the switch nothing does
//   9. the Platformer: on a lip, bars, a rope and a ladder a first hit is a slip and a second a fall; its kick off a
//      hang says kickOff
//  10. random play with hits: every number a number, a hand off only on a hold, the same run twice
// Usage: node tools/moves/grip.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]), span = a => a.length ? `${a[0]} to ${a[a.length - 1]}` : 'never';
const SLIP = Math.round(.45 / DT), slipLen = (n, of = SLIP) => Math.abs(n - of) <= 1;   // a slip's steps (the step it begins on counts: one more or less)

/* ---- the ground views: a block 48 high to hang from, a face 140 high to climb, a pole, a rail ---- */
const blank = '..............', TYPES = { 1: { h: 48 }, 4: { h: 140 } }, LEGEND = { '#': 1, T: 4 };
const BLOCK = [blank, blank, '......###.....', '......###.....', '......###.....', blank, blank], TALL = [blank, blank, '......TTT.....', '......TTT.....', '......TTT.....', blank, blank];
const held = m => m.wall ? 'wall' : m.hanging ? 'hang' : m.onPole ? 'pole' : m.onRail ? 'rail' : null;
/** run a Mover: go(i, m, R) gives its intent (and may hit it). R.on: the steps it held on; hand: slipHand each step;
 *  rig: the rig's slipHand each step; kick: the rig's kickOff each step; z: its height each step */
function run({ rows = BLOCK, o = {}, go, steps, at = [40, 56, 0], map = null }) {
  const M = map || new E.TileMap({ rows, legend: LEGEND, types: TYPES }), m = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2], r: 5 }, o));
  const R = { m, on: [], hand: [], rig: [], kick: [], z: [], pos: [], res: {}, how: [] };
  for (let i = 0; i < steps; i++) {
    m.update(DT, M, go(i, m, R) || {}); const s = m.rigState();
    if (held(m)) R.on.push(i); R.how.push(held(m)); R.hand.push(m.slipHand || 0); R.rig.push(s.slipHand || 0); R.kick.push(s.kickOff || 0); R.z.push(m.z); R.pos.push(m.x, m.y, m.z);
  }
  return R;
}
// a run east and a jump at step 40 at the block: it catches the lip (ledge: true), and then does what `then` says
const toLip = then => (i, m, R) => m.hanging ? then(i, m, R) : R.on.length ? {} : i < 40 ? { move: [1, 0] } : { move: [1, 0], jumpPressed: i === 40 };
// the same at the tall face, with a second press in the air at it: it takes hold of the face (climbAny: true)
const toWall = then => (i, m, R) => m.wall ? then(i, m, R) : R.on.length ? {} : i < 40 ? { move: [1, 0] } : { move: [1, 0], jumpPressed: i === 40 || (!m.onGround && m.x > 86 && i % 4 === 0) };
const hitAt = (...steps) => (i, m, R) => { if (steps.includes(i)) R.res[i] = m.knock(0); return {}; };
const hands = R => R.hand.map((h, i) => h ? i : -1).filter(i => i >= 0);
const LIP = { ledge: true }, FACE = { climbAny: true }, ON = { gripSlip: true };

console.log('\nA slipping grip (engine/my-3d2dge.js, sections 16g and 17aa)\n');

console.log('1. asked for nothing');
{
  const hit = run({ o: LIP, go: toLip(hitAt(150)), steps: 260 }), tired = run({ o: Object.assign({ staminaMax: 20, tire: { hang: 20 } }, LIP), go: toLip(() => ({})), steps: 300 });
  check('without gripSlip a hit on a lip is a fall at once', hit.res[150] === true && hit.on.includes(149) && !hit.on.includes(150) && hit.m.slipHand === undefined && hit.rig.every(v => !v), `holding on ${span(hit.on)}, hit on 150`);
  const end = tired.on[tired.on.length - 1];
  check('and a spent breath there too: it lets go the step its stamina is gone', end > 100 && tired.m.exhausted !== undefined && tired.hand.every(v => !v), `holding on ${span(tired.on)}`);
  const go = (i, m) => { if (i % 97 === 50) m.knock(i); return { move: [Math.cos(i / 40), Math.sin(i / 40)], jumpPressed: i % 60 === 0, sprint: i % 200 > 100 }; };
  const a = run({ rows: [blank, blank, blank, blank, blank, blank, blank], o: {}, go, steps: 1200, at: [100, 56, 0] }), b = run({ rows: [blank, blank, blank, blank, blank, blank, blank], o: { gripSlip: true, kickOff: true }, go, steps: 1200, at: [100, 56, 0] });
  check('a body that holds on to nothing is the same with the switches as without, hits and all', same(a.pos, b.pos) && b.hand.every(v => !v) && b.kick.every(v => !v));
}

console.log('2. the Mover on a lip, out of breath');
{
  const o = Object.assign({ staminaMax: 20, tire: { hang: 20 } }, LIP), off = run({ o, go: toLip(() => ({})), steps: 400 }), R = run({ o: Object.assign({}, o, ON), go: toLip(() => ({})), steps: 400 });
  const gone = off.on[off.on.length - 1] + 1, H = hands(R), end = R.on[R.on.length - 1];
  check('one hand loses its hold on the step it would have let go, for slipTime', H[0] === gone && slipLen(H.length), `a hand off on steps ${span(H)} (without the switch it lets go on ${gone})`);
  check('slipHand says which (the right: 1), and the rig\'s state says slipHand on those steps and no others', H.every(i => R.hand[i] === 1) && same(R.rig, R.hand));
  check('the step the hand is back it lets go: the slip was its warning', end === H[H.length - 1] + 1 || end === H[H.length - 1], `holding on until step ${end}`);
}

console.log('3. the Mover on a lip, hit');
{
  const one = run({ o: Object.assign({}, LIP, ON), go: toLip(hitAt(150)), steps: 400 }), H = hands(one);
  check('knock answers true and it holds on, a hand off for slipTime', one.res[150] === true && one.on[one.on.length - 1] === 399 && H[0] === 150 && slipLen(H.length), `a hand off on steps ${span(H)}, still hanging at the end`);
  const during = run({ o: Object.assign({}, LIP, ON), go: toLip(hitAt(150, 180)), steps: 300 });
  check('a second hit while the hand is off knocks it off', during.res[180] === true && during.on.includes(179) && !during.on.includes(180) && during.m.slipHand === 0, `holding on ${span(during.on)}`);
  const soon = run({ o: Object.assign({}, LIP, ON), go: toLip(hitAt(150, 400)), steps: 500 });
  check('so does one within gripRest of the slip (3 s)', soon.res[400] === true && soon.on.includes(399) && !soon.on.includes(400));
  const late = run({ o: Object.assign({}, LIP, ON), go: toLip(hitAt(150, 700)), steps: 900 }), L = hands(late).filter(i => i >= 700);
  check('after that long holding quietly, a hit is a first miss again, with the other hand', late.res[700] === true && late.on[late.on.length - 1] === 899 && slipLen(L.length) && late.hand[700] === -1 && late.hand[150] === 1, `a hand off again on steps ${span(L)}`);
}

console.log('4. the Mover on a wall');
{
  const tire = { staminaMax: 12 }, off = run({ rows: TALL, o: Object.assign({}, FACE, tire), go: toWall(() => ({ move: [0, -1] })), steps: 500 }), R = run({ rows: TALL, o: Object.assign({}, FACE, tire, ON), go: toWall(() => ({ move: [0, -1] })), steps: 500 });
  const gone = off.on[off.on.length - 1] + 1, H = hands(R), end = R.on[R.on.length - 1];
  check('out of breath: a hand off on the step it would have fallen, for slipTime, then it falls', off.on.length > 30 && off.m.onGround && H[0] === gone && slipLen(H.length) && end <= H[H.length - 1] + 1 && R.m.onGround, `without the switch it falls on step ${gone}; with it a hand is off ${span(H)} and it falls after ${end}`);
  check('it drops slipDrop on the face meanwhile (4), and does not climb though the stick is held up', near(R.z[H[0]] - R.z[H[H.length - 1]], 4, .4) && R.z.slice(H[0], H[H.length - 1]).every((z, k, a) => !k || z <= a[k - 1] + 1e-9), `from ${f1(R.z[H[0]])} to ${f1(R.z[H[H.length - 1]])}, never up`);
  const hit = run({ rows: TALL, o: Object.assign({}, FACE, ON), go: toWall(hitAt(150)), steps: 400 }), twice = run({ rows: TALL, o: Object.assign({}, FACE, ON), go: toWall(hitAt(150, 190)), steps: 400 });
  check('hit: it holds, a hand off, and a second hit knocks it off', hit.res[150] === true && hit.on[hit.on.length - 1] === 399 && slipLen(hands(hit).length) && twice.on.includes(189) && !twice.on.includes(190));
  const climbs = run({ rows: TALL, o: Object.assign({}, FACE, ON), go: toWall((i, m, R) => { if (i === 150) R.res[i] = m.knock(0); return { move: [0, -1] }; }), steps: 260 }), h = hands(climbs);
  check('with the hand back it climbs on', climbs.z[h[h.length - 1] + 30] > climbs.z[h[h.length - 1]] + 5, `${f1(climbs.z[h[h.length - 1]])} to ${f1(climbs.z[h[h.length - 1] + 30])} in a quarter of a second`);
}

console.log('5. on a pole and under a rail');
{
  const flat = new E.TileMap({ w: 40, h: 20 });
  for (const [name, o, at, how] of [['a pole', { poles: [{ x: 200, y: 100, h: 90, r: 3 }], staminaMax: 12, tire: { pole: 20 } }, [191, 100, 30], 'pole'], ['a rail', { rails: [{ x: 100, y: 100, z: 55, x2: 220, y2: 100 }], staminaMax: 12, tire: { rail: 20 } }, [160, 100, 20], 'rail']]) {
    const go = (i, m, R) => held(m) || R.on.length ? {} : { move: [1, 0], jumpPressed: i === 2, jump: true };
    const set = sw => { const R = run({ map: flat, o: Object.assign({}, o, sw), go: (i, m, R) => { if (i === 0 && how === 'pole') { m.onGround = false; m.vx = 20; } return go(i, m, R); }, steps: 400, at }); return R; };
    const off = set({}), R = set(ON), gone = off.on[off.on.length - 1] + 1, H = hands(R);
    check(`${name}: out of breath, a hand off for slipTime on the step it would have let go, then a fall`, off.on.length > 20 && off.how[off.on[0]] === how && H[0] === gone && slipLen(H.length) && R.on[R.on.length - 1] <= H[H.length - 1] + 1 && same(R.rig, R.hand), `without the switch off it on step ${gone}; with it a hand off ${span(H)}`);
  }
}

console.log('6. what a slip does not hold');
{
  const hard = run({ o: Object.assign({}, LIP, ON), go: toLip((i, m, R) => { if (i === 150) R.res[i] = m.knock(0, { down: true }); return {}; }), steps: 200 }), forced = run({ o: Object.assign({}, LIP, ON), go: toLip((i, m, R) => { if (i === 150) R.res[i] = m.knock(0, { force: true }); return {}; }), steps: 200 });
  check('a hit that throws it down, and a forced one, knock it off at once', hard.res[150] && !hard.on.includes(150) && forced.res[150] && !forced.on.includes(150) && hands(hard).length === 0 && hands(forced).length === 0);
  const jump = run({ o: Object.assign({}, LIP, ON), go: toLip((i, m, R) => { if (i === 150) R.res[i] = m.knock(0); return i === 170 || i === 230 ? { move: [-1, 0], jumpPressed: true } : {}; }), steps: 260 });
  const drop = run({ o: Object.assign({}, LIP, ON), go: toLip((i, m, R) => { if (i === 150) R.res[i] = m.knock(0); return i >= 170 ? { crouch: true } : {}; }), steps: 200 });
  check('with a hand off a crouch still lets go', drop.on.includes(169) && !drop.on.includes(171) && drop.hand[172] === 0);
  check('a jump does not: pressed with a hand off it waits, and pressed with the hand back it kicks off as ever', jump.on.includes(171) && jump.on.includes(229) && !jump.on.includes(230) && jump.z[250] > jump.z[229], `holding on ${span(jump.on)}`);
  const up = run({ o: Object.assign({}, LIP, ON), go: toLip((i, m, R) => { if (i === 150) R.res[i] = m.knock(0); return i >= 150 ? { move: [1, 0] } : {}; }), steps: 320 }), back = hands(up).pop();
  check('nor does it pull itself up until the hand is back: the stick held to the wall waits, then it climbs up', up.on.includes(back) && up.on[up.on.length - 1] > back + 20 && up.on[up.on.length - 1] < back + 60 && up.m.onGround && up.m.z === 48, `a hand off until step ${back}, hanging until ${up.on[up.on.length - 1]}, then up on the top`);
}

console.log('7. the game\'s to set');
{
  const R = run({ rows: TALL, o: Object.assign({ slipTime: .2, slipDrop: 8, gripRest: 1 }, FACE, ON), go: toWall(hitAt(150, 330)), steps: 420 }), H = hands(R), first = H.filter(i => i < 300), second = H.filter(i => i >= 300);
  check('slipTime, slipDrop and gripRest', first.length === Math.round(.2 / DT) && near(R.z[149] - R.z[first[first.length - 1]], 8, .01) && R.res[330] === true && second.length === first.length && R.on[R.on.length - 1] === 419, `a hand off ${first.length} steps, a drop of ${f1(R.z[149] - R.z[first[first.length - 1]])}, and a hit 1.5 s on a first miss again`);
}

console.log('8. kickOff');
{
  const kick = (i, m) => i === 150 ? { move: [-1, 0], jumpPressed: true } : {};
  const R = run({ o: Object.assign({ kickOff: true }, LIP), go: toLip(kick), steps: 220 }), K = R.kick.map((v, i) => v ? i : -1).filter(i => i >= 0), off = run({ o: LIP, go: toLip(kick), steps: 220 });
  check('a jump from a hang with the stick held away kicks off as it did', same(R.pos, off.pos) && !R.on.includes(150) && R.z[170] > R.z[150]);
  check('and the rig is told kickOff: 1 on the step of the kick, dying away in a quarter of a second', K[0] === 150 && near(R.kick[150], 1, .05) && K.length >= 29 && K.length <= 30 && R.kick.slice(150, 150 + K.length).every((v, k, a) => !k || v < a[k - 1]), `on steps ${span(K)}, from ${f2(R.kick[150])}`);
  check('without the switch nothing says it', off.kick.every(v => !v));
  const pullUp = run({ o: Object.assign({ kickOff: true }, LIP), go: toLip(i => i === 150 ? { jumpPressed: true } : {}), steps: 260 }), letGo = run({ o: Object.assign({ kickOff: true }, LIP), go: toLip(i => i >= 150 ? { crouch: true } : {}), steps: 220 });
  check('no other way off a hang says it: a pull up, a crouch that lets go', pullUp.kick.every(v => !v) && letGo.kick.every(v => !v) && !pullUp.on.includes(259) && !letGo.on.includes(200));
}

/* ---- the side views ---- */
const PL = { '#': 1, r: 3, b: 4, H: 11, '@': 'hero' }, PT = { 1: {}, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 11: { kind: 'ladder' } }, PW = 40;
const prow = f => { const a = Array(PW).fill(' '); f(a); return a.join(''); }, pair = n => Array(n).fill(' '.repeat(PW)), ground = '#'.repeat(PW), pspan = (a, from, to, ch) => { for (let i = from; i <= to; i++) a[i] = ch; };
const P_BLOCK = [...pair(2), prow(a => { a[6] = '@'; }), ...Array(5).fill(prow(a => pspan(a, 10, 15, '#'))), ground];
const P_ROPE = [...pair(1), ...Array(6).fill(prow(a => { a[8] = 'r'; })), prow(a => { a[6] = '@'; a[8] = 'r'; }), ground];
const P_BARS = [...pair(4), prow(a => pspan(a, 4, 20, 'b')), ...pair(2), prow(a => { a[10] = '@'; }), ground];
const P_LADDER = [...pair(3), ...Array(4).fill(prow(a => { a[6] = 'H'; })), prow(a => { a[6] = 'H'; a[5] = '@'; }), ground];
const pheld = h => h.hanging ? 'hanging' : h.onRope ? 'onRope' : h.onBars ? 'onBars' : h.clinging ? 'clinging' : h.climbing ? 'climbing' : null;
function prun({ rows, o = {}, go, steps }) {
  const map = new E.PlatformMap({ rows, legend: PL, types: PT }), at = map.find('hero'), h = new E.Platformer(Object.assign({ x: at.x, z: at.z, w: 9, h: 28, run: 95, jump: 300 }, o));
  const R = { h, on: [], hand: [], rig: [], kick: [], how: [], pos: [], res: {} };
  for (let i = 0; i < steps; i++) { h.update(DT, map, go(i, h, R) || {}); const s = h.rigState(); if (pheld(h)) R.on.push(i); R.how.push(pheld(h)); R.hand.push(h.slipHand || 0); R.rig.push(s.slipHand || 0); R.kick.push(s.kickOff || 0); R.pos.push(h.x, h.z); }
  return R;
}
const pJump = (i, t0, len = 70) => ({ jumpPressed: i === t0, jump: i >= t0 && i < t0 + len });

console.log('9. the Platformer');
{
  const HOLDS = {
    'a lip': { rows: P_BLOCK, o: { ledge: true }, go: i => Object.assign({ x: i > 100 ? 1 : 0 }, pJump(i, 130)), flag: 'hanging', at: 300 },
    bars: { rows: P_BARS, o: { bars: true }, go: i => pJump(i, 30), flag: 'onBars', at: 200 },
    'a rope': { rows: P_ROPE, o: {}, go: i => ({ x: i < 60 ? 1 : 0, up: i < 150 }), flag: 'onRope', at: 240 },
    'a ladder': { rows: P_LADDER, o: {}, go: i => ({ x: i < 30 ? 1 : 0, up: i > 30 && i < 120 }), flag: 'climbing', at: 200 }
  };
  for (const name in HOLDS) {
    const S = HOLDS[name], hit = (...steps) => (i, h, R) => { if (steps.includes(i)) R.res[i] = h.knock(1, {}); return S.go(i, h); };
    const off = prun({ rows: S.rows, o: S.o, go: hit(S.at), steps: S.at + 60 }), one = prun({ rows: S.rows, o: Object.assign({ gripSlip: true }, S.o), go: hit(S.at), steps: S.at + 200 }), two = prun({ rows: S.rows, o: Object.assign({ gripSlip: true }, S.o), go: hit(S.at, S.at + 100), steps: S.at + 160 });
    const H = one.hand.map((v, i) => v ? i : -1).filter(i => i >= 0);
    check(`${name}: without gripSlip a hit is a fall; with it a first hit is a slip and it holds, the rig told slipHand; a second knocks it off`,
      off.how[S.at - 1] === S.flag && !off.on.includes(S.at + 1) && off.res[S.at] === true && one.how[S.at - 1] === S.flag && one.res[S.at] === true && one.how[S.at + 150] === S.flag && H.length >= SLIP - 1 && H.length <= SLIP + 1 && H[0] <= S.at + 1 && same(one.rig, one.hand) && one.hand[H[0]] === 1
      && two.how[S.at + 99] === S.flag && !two.on.includes(S.at + 102), `holding by ${off.how[S.at - 1]}; a hand off on steps ${span(H)}`);
  }
  const L = HOLDS['a lip'], hard = prun({ rows: L.rows, o: Object.assign({ gripSlip: true }, L.o), go: (i, h, R) => { if (i === 300) R.res[i] = h.knock(1, { down: true }); return L.go(i, h); }, steps: 340 });
  check('a hit that throws it down knocks it off at once', hard.how[299] === 'hanging' && !hard.on.includes(302) && hard.hand.every(v => !v));
  const kick = (i, h) => h.hanging && i === 300 ? { x: -1, jumpPressed: true, jump: true } : h.hanging || i > 300 ? {} : L.go(i, h);
  const K = prun({ rows: L.rows, o: Object.assign({ kickOff: true }, L.o), go: kick, steps: 380 }), N = prun({ rows: L.rows, o: L.o, go: kick, steps: 380 }), ks = K.kick.map((v, i) => v ? i : -1).filter(i => i >= 0);
  check('its kick off a hang goes as it did, and with kickOff the rig is told so for a quarter of a second', same(K.pos, N.pos) && K.how[299] === 'hanging' && !K.on.includes(301) && ks.length >= 29 && ks.length <= 31 && ks[0] >= 300 && ks[0] <= 301 && N.kick.every(v => !v), `said on steps ${span(ks)}`);
}

console.log('10. random play with hits');
{
  const mv = (seed, o) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, slips = 0; const out = [];
    const rows = Array.from({ length: 12 }, (_, y) => y > 2 && y < 9 ? '....###...TTT....###....' : '.'.repeat(24)), map = new E.TileMap({ rows, legend: LEGEND, types: TYPES });
    const m = new E.Mover(Object.assign({ x: 30, y: 90, r: 5, ledge: true, climbAny: true, staminaMax: 60, tire: { hang: 10 }, gripSlip: true, kickOff: true }, o));
    for (let i = 0; i < 20000; i++) {
      if (i % 30 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .2 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .5, crouch: rnd() < .04 }; } else c = Object.assign({}, c, { jumpPressed: i % 6 === 0 && !m.onGround && rnd() < .5 });
      if (rnd() < (held(m) ? .02 : .002)) m.knock(rnd() * 6.283);
      m.update(DT, map, c); const st = m.rigState();
      for (const v of [m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing]) if (!Number.isFinite(v)) bad++;
      if (m.slipHand && !held(m)) bad++; if ((st.slipHand || 0) !== (m.slipHand || 0)) bad++; if (m.slipHand) slips++;
      if (m.inHazard) m.respawn(); out.push(m.x, m.y, m.z, m.slipHand || 0);
    }
    return { out, bad, slips };
  };
  for (const o of [{}, { analog: true, acrobatics: true, lively: true }]) { const A = mv(3, o), B = mv(3, o); check(`the Mover ${JSON.stringify(o)}: 20000 steps`, A.bad === 0 && same(A.out, B.out) && A.slips > 0, `out of place ${A.bad}, the same run twice ${same(A.out, B.out)}, steps with a hand off ${A.slips}`); }
  const pf = seed => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, slips = 0; const out = [];
    const rows = [...pair(1), prow(a => pspan(a, 4, 12, 'b')), ...pair(1), ...Array(4).fill(prow(a => { a[16] = 'r'; a[22] = 'H'; pspan(a, 28, 32, '#'); })), prow(a => { a[6] = '@'; a[16] = 'r'; a[22] = 'H'; pspan(a, 28, 32, '#'); }), ground];
    const map = new E.PlatformMap({ rows, legend: PL, types: PT }), at = map.find('hero'), h = new E.Platformer({ x: at.x, z: at.z, w: 9, h: 28, run: 95, jump: 300, ledge: true, bars: true, ropes: true, wallCling: true, gripSlip: true, kickOff: true });
    for (let i = 0; i < 20000; i++) {
      if (i % 30 === 0) c = { x: rnd() < .2 ? 0 : rnd() < .5 ? -1 : 1, jumpPressed: rnd() < .5, jump: rnd() < .7, up: rnd() < .3, down: rnd() < .1 }; else c = Object.assign({}, c, { jumpPressed: false });
      if (rnd() < (pheld(h) ? .02 : .002)) h.knock(rnd() < .5 ? -1 : 1, {});
      h.update(DT, map, c); const st = h.rigState();
      for (const v of [h.x, h.z, h.vx, h.vz]) if (!Number.isFinite(v)) bad++;
      if ((st.slipHand || 0) !== (h.slipHand || 0)) bad++; if (h.slipHand) slips++;
      out.push(h.x, h.z, h.slipHand || 0);
    }
    return { out, bad, slips };
  };
  { const A = pf(9), B = pf(9); check('the Platformer: 20000 steps', A.bad === 0 && same(A.out, B.out) && A.slips > 100, `out of place ${A.bad}, the same run twice ${same(A.out, B.out)}, steps with a hand off ${A.slips}`); }
}
check('the engine warned of nothing', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\ngrip: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\ngrip: all passed');
process.exit(problems.length ? 1 : 0);
