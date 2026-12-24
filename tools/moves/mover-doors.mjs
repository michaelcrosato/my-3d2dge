// Doors (engine/my-3d2dge.js: section 24: the fixtures door, gate, slider and hatch, and E.Mover's operate): a door
// pushed open and pulled open, shut again, tried locked, burst with a shoulder at a sprint; a gate; a door slid
// aside; a hatch lifted. Each case scripted with no browser, at the engine's own 120 steps a second, in a doorway
// one cell wide through a wall.
//   1. the things: map.fixture places each as a solid and says how it is worked; each shape draws in five views and
//      eight facings inside its bounds, every part seen; shut, a door stops him in its doorway, and stays shut
//   2. pushed: from before it and from behind it, it opens away from him, his near hand on the latch of his own
//      face as it begins to go; from a stand it starts slowly and he does not move; on the move it goes at his own
//      pace: taken as soon as it is in reach, at a walk, a run and a sprint, he is through and has lost no step
//      against an open doorway; taken late, against it, he is held up and still through
//   3. pulled: one that opens toward him alone comes in his hand, and he steps back out of its swing as it comes,
//      away from its hinge, his face to its latch: its leaf never moves him, in a doorway or standing free, and it
//      is open a second on; from its other face the same door is pushed. Taken on the move he comes on to its latch
//      first, his hand on it all through, and steps back from there, clear of its swing; so he does to a door slid aside; but
//      over no edge that is between
//   4. shut again: worked open, it goes back to where it was placed, pulled or pushed by the face he is at
//   5. locked: he tries it and it stays, the latch of his own face in his hand; with a keyhole and its key it is
//      unlocked from either face, and then opens
//   6. a shoulder at a sprint bursts a shut door: barged for one step, by him, and he is through and never slowed;
//      his shoulder turns in; a locked one stops him, and so does one that opens toward him alone, a run that is
//      no sprint, and a door whose update is given nobody
//   7. the gate, pushed; the door slid aside along its own length, and back; turned, it slides its own way
//   8. the hatch: lifted from before it with both hands, each on its own side, and he goes down to it; its solid
//      stays as it was placed; let go of under half way it falls shut; open, it is pushed shut from behind it and
//      is out of reach from before it
//   9. with no hand: work(), set(); the use button takes a door
//  10. placed otherwise: turned and flipped, pushed from either face, it opens away from him
//  11. random input in a yard of doors, with hits: every number a number, nobody left in a wall, a door has the
//      user that works it and no other, no part off its way, the same run twice
//  12. a crack (E3): operate(door, { crack: true }) opens it a crack and no more, from either face, and he stays where he
//      stands; worked again it opens the rest of its way; listen, an ear to a shut door, stays until the stick lets go; with
//      either hand, its head turned away from that hand and its chest leant toward it; a table that names its arms (the sweep)
//      is played as written with either side
// Usage: node tools/moves/mover-doors.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load, ownViews } from '../engine-lib.mjs';

const warns = [], E = ownViews(load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/** a wall 48 high along row 12 (y 192 to 208) with a doorway one cell wide at column 12 (x 192 to 208); open ground either side */
const yard = (gap = true) => new E.TileMap({ rows: Array.from({ length: 28 }, (_, r) => r === 12 ? '#'.repeat(12) + (gap ? '.' : '#') + '#'.repeat(27) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 48 } } });
const body = (o, at) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o));
/** a stage: the thing with its hinge at the doorway's west post (192, 200), facing south, its leaf across the doorway; a body that has walked into the doorway
 *  from the south (side 1) or the north (-1) until the thing stops it, and its figure. step(c) is one step of them all, the thing first */
const stage = (id, fo = {}, side = 1, mo = {}) => {
  const map = yard(), th = map.fixture(id, 192, 200, 0, fo), m = body(Object.assign({ facing: -side * PI / 2 }, mo), [200, 200 + side * 34]), rig = new E.Humanoid({ weapon: null, seed: 3 }), S = { map, th, m, rig, rs: null, side, all: [m] };
  S.step = (c = {}) => { th.update(DT, S.all); m.update(DT, map, c); S.rs = m.rigState({ frame: true }); rig.update(DT, S.rs); return S; };
  S.run = (n, c) => { for (let i = 0; i < n; i++) S.step(typeof c === 'function' ? c(i) : c); return S; };
  S.run(110, { move: [0, -side * .6] }); S.run(40);
  return S;
};
const through = (S, each, n = 900, c) => { let k = 0; while (k < n && (S.m.operating || k === 0)) { S.step(typeof c === 'function' ? c(k) : c); k++; if (each) each(S, k); } return k; };
const settle = (S, n = 300, c) => S.run(n, c), full = S => S.rig.contacts.filter(c => c.w >= 1);
/** where a world point is in the thing's own place now: [x, y] (y: + before its face) */
const own = (th, p) => th._from({ x: p[0], y: p[1] });
/** is a body in a wall of the map, or in the thing's solid */
const stuck = (map, m) => !!map.collide({ x: m.x, y: m.y, r: m.r - .3, z: m.z });

console.log('1. the things');
{
  const map = yard(false), ids = ['door', 'gate', 'slider', 'hatch'], F = ids.map((id, i) => map.fixture(id, 100 + i * 60, 300, 0, {}));
  check('map.fixture places a door, a gate, a sliding door and a hatch, each a solid, and says how each is worked', F.every(f => f instanceof E.Fixture && map.solids.includes(f.solid)) && F.map(f => f.way).join() === 'swing,swing,slide,lift', F.map(f => f.way).join(' '));
  check('each begins shut, heavy, not locked, and nothing said', F.every(f => f.at === 0 && f.to === 0 && !f.on && f.heavy && !f.locked && !f.worked && !f.barged && !f.changed));
  const VIEWS = ['iso', 'steep', 'topdown', 'low', 'side'], bad = []; let shots = 0;
  for (const id of ids) for (const params of id === 'hatch' ? [undefined, { t: .5 }, { t: 1 }] : [undefined]) {
    const seen = [];
    for (const vid of VIEWS) for (let k = 0; k < 8; k++) {
      const view = vid === 'topdown' ? E.charView(E.VIEWS.topdown) : E.VIEWS[vid], f = k / 8 * PI * 2, I = E.shapeInfo(id, { view, facing: f, params }); shots++;
      if (!I || !I.pixels) { bad.push(`${id} draws nothing in ${vid} ${k}`); continue; }
      const [x0, y0, z0, x1, y1, z1] = I.bounds, c = Math.cos(f - PI / 2), s = Math.sin(f - PI / 2); let a = 1e9, b = 1e9, A = -1e9, B = -1e9;
      for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [Math.max(0, z0), z1]) { const p = view.p(x * c - y * s, x * s + y * c, z); a = Math.min(a, p[0]); A = Math.max(A, p[0]); b = Math.min(b, p[1]); B = Math.max(B, p[1]); }
      let out = 0; for (let j = 0; j < I.rgba.length / 4; j++) if (I.rgba[j * 4 + 3]) { const px = j % I.w - I.ox + .5, py = Math.floor(j / I.w) - I.oy + .5; if (px < a - 1.5 || px > A + 1.5 || py < b - 1.5 || py > B + 1.5) out++; }
      if (out) bad.push(`${id} draws ${out} pixels outside its bounds in ${vid} ${k}`);
      if (vid === 'iso' || vid === 'steep') I.parts.forEach((n, i) => { seen[i] = (seen[i] || 0) + n; });
    }
    const unseen = seen.map((n, i) => n ? -1 : i).filter(i => i >= 0); if (unseen.length) bad.push(`${id} ${JSON.stringify(params || {})}: primitive ${unseen.join(', ')} is not seen`);
  }
  check('each shape draws in five views and eight facings, inside its bounds, every part seen (the hatch shut, half up and up)', !bad.length, bad.length ? bad.slice(0, 3).join('; ') : `${shots} pictures`);
  for (const id of ['door', 'gate', 'slider']) { const S = stage(id); S.run(240, { move: [0, -1] }); check(`${id}: shut, it stops him in its doorway, and stays shut and where it was placed`, S.m.y > 204 && S.th.at === 0 && S.th.solid.px === 192 && near(S.th.solid.o.facing === undefined ? PI / 2 : S.th.solid.o.facing, PI / 2), `he stands at ${f1(S.m.y)}; the door is at 200`); }
}

console.log('2. pushed');
for (const side of [1, -1]) {
  const S = stage('door', {}, side), { th, m } = S, p0 = [m.x, m.y], took = m.operate(th), nm = m.doing && m.doing.name, hand = m.doing ? (m.doing.side < 0 ? 'handL' : 'handR') : ''; let on = 0, off = 0, face = 0, began = -1, n = 0, onAt = -1, other = 0;
  through(S, (S, k) => { n = k; if (began < 0 && th.at > 1e-4) began = k; for (const c of S.rig.contacts) { if (c.limb !== hand) other++; if (c.w >= 1) { on++; off = Math.max(off, c.off); face += Math.sign(own(th, [c.x, c.y])[1]); } } if (onAt < 0 && th.on) onAt = k; });
  settle(S);
  check(`from ${side > 0 ? 'before' : 'behind'} it: operate takes it, and it is pushed`, took === true && nm === 'opPush');
  check(`from ${side > 0 ? 'before' : 'behind'} it: it opens away from him, to its 1.7 radians, on its hinge`, th.at === 1 && th.on && th.swung === -side && near(turnOff(th.solid.o.facing, PI / 2), 1.7, 1e-6) && th.solid.px === 192 && th.solid.py === 200, `swung ${th.swung}; turned ${f2(turnOff(th.solid.o.facing, PI / 2))}`);
  check(`from ${side > 0 ? 'before' : 'behind'} it: his near hand is on the latch of his own face as it begins to go, and no other limb`, on >= 20 && off < 1.6 && face === on * side && other === 0 && began > 15, `${on} steps on it, ${f2(off)} from it at the most; it begins at step ${began}`);
  check(`from ${side > 0 ? 'before' : 'behind'} it: heavy, it starts slowly: past half way a third of a second on, and he has not moved`, onAt - began > 25 && onAt - began < 60 && Math.hypot(m.x - p0[0], m.y - p0[1]) < .01, `${onAt - began} steps to half way`);
}
{
  // down the same lane with a door and with none: when is he 50 past its line
  const lane = (door, mv, sprint, side, late) => { const map = yard(), th = door ? map.fixture('door', 192, 200, 0, {}) : null, m = body({ facing: -side * PI / 2 }, [200, 200 + side * 70]), rig = new E.Humanoid({ weapon: null, seed: 3 }), R = { took: -1, on: 0, at: -1, th, m };
    for (let i = 0; i < 400; i++) { if (th) th.update(DT); m.update(DT, map, { move: [0, -side * mv], sprint }); if (th && R.took < 0 && (!late || Math.abs(m.y - 200) < 13) && m.operate(th)) R.took = i; rig.update(DT, m.rigState({ frame: true })); if (R.took >= 0 && rig.contacts.some(c => c.w >= 1 && c.off < 1.6)) R.on++; if (R.at < 0 && (200 - m.y) * side > 50) R.at = i; }
    return R; };
  for (const [pace, mv, sprint] of [['at a walk', .5, false], ['at a run', 1, false], ['at a sprint', 1, true]]) for (const side of [1, -1]) {
    const a = lane(true, mv, sprint, side), b = lane(false, mv, sprint, side);
    check(`pushed ${pace} from ${side > 0 ? 'before' : 'behind'} it, as soon as it is in reach: his hand goes to its latch, it opens away from him at his own pace, and he is through with no step lost`, a.took > 0 && a.on >= 6 && a.th.at === 1 && a.th.swung === -side && a.at > 0 && a.at - b.at <= 1 && !a.th.barged, `taken at step ${a.took}; ${a.on} steps with his hand on it; 50 past it at step ${a.at}, ${b.at} with no door`);
  }
  for (const [pace, mv, sprint] of [['at a walk', .5, false], ['at a run', 1, false]]) { const a = lane(true, mv, sprint, 1, true), b = lane(false, mv, sprint, 1);
    check(`pushed ${pace} late, already against it: he is held up a moment, and is through`, a.took > 0 && a.at > 0 && a.at - b.at >= 3 && a.at - b.at <= 30 && a.th.at === 1, `${a.at - b.at} steps lost`); }
}

console.log('3. pulled');
{
  // (moved: the steps on which he went further than his own speed took him, which is the leaf moving him)
  const pull = (S, each) => { const { th, m, map } = S, R = { took: m.operate(th), nm: m.doing && m.doing.name, on: 0, n: 0, off: 0, inIt: 0, moved: 0, turned: 0, open: -1, free: -1, fast: 0 }; let px = m.x, py = m.y;
    for (let i = 0; i < 300; i++) { th.update(DT, S.all); const v = Math.hypot(m.vx, m.vy); m.update(DT, map, {}); S.rig.update(DT, m.rigState({ frame: true })); const d = Math.hypot(m.x - px, m.y - py) / DT, beat = m.doing && m.doing.beat; px = m.x; py = m.y;
      if (d > v + 1) R.moved++; R.fast = Math.max(R.fast, d); if (beat === 'pull') { R.n++; if (S.rig.contacts.some(c => c.w >= 1 && c.off < .7)) R.on++; R.turned = Math.max(R.turned, turnOff(m.facing, Math.atan2(th.y - m.y, th.x - m.x))); }
      if (stuck(map, m)) R.inIt++; if (R.open < 0 && th.at > .95) R.open = i; if (R.free < 0 && !m.operating) R.free = i; }
    R.d = Math.hypot(m.x - th.solid.px, m.y - th.solid.py); return R; };
  const S = stage('door', { opens: 1 }), p0 = [S.m.x, S.m.y], d0 = Math.hypot(p0[0] - 192, p0[1] - 200), R = pull(S);
  check('a door that opens toward its front alone, worked from before it, is pulled', R.took === true && R.nm === 'opDraw');
  check('it comes in his hand: his hand on its latch all through the pull, and it is open a second on', S.th.at === 1 && S.th.swung === 1 && R.on === R.n && R.n > 40 && R.open > 0 && R.open < 150, `${R.on} of ${R.n} steps of the pull; open at step ${R.open}`);
  check('he steps back out of its swing as it comes, away from its hinge, his face to its latch', R.d > 21 && R.d - d0 > 8 && S.m.y - p0[1] > 4 && S.m.x - p0[0] > 4 && R.turned < .5 && R.fast < 70, `from ${f1(d0)} to ${f1(R.d)} from its hinge: ${f1(S.m.y - p0[1])} back and ${f1(S.m.x - p0[0])} to its latch's side, at ${f1(R.fast)} a second at the most`);
  check('its leaf never moves him, he is never in it, and he is free under a second on', R.moved === 0 && R.inIt === 0 && R.free > 0 && R.free < 100, `free at step ${R.free}`);
  for (const [where, at] of [['at its middle', [200, 206]], ['before its latch', [206, 207]], ['an arm off its latch', [206, 211]]]) {
    const map = yard(false), th = map.fixture('door', 300, 300, 0, { opens: 1 }), m = body({ facing: -PI / 2 }, [at[0] + 108, at[1] + 100]), F = { map, th, m, rig: new E.Humanoid({ weapon: null, seed: 3 }), all: [m] }; for (let i = 0; i < 30; i++) { th.update(DT, F.all); m.update(DT, map, {}); }
    const r = pull(F); check(`standing free, pulled from ${where}: he ends a body clear of its swing, his hand on it all through, never moved by it`, r.took && r.nm === 'opDraw' && th.at === 1 && near(r.d, 22.5, .3) && r.on === r.n && r.moved === 0 && r.inIt === 0 && r.open < 130, `${f1(r.d)} from its hinge; open at step ${r.open}`);
  }
  const S2 = stage('door', { opens: 1 }, -1); const t2 = S2.m.operate(S2.th), n2 = S2.m.doing && S2.m.doing.name; through(S2); settle(S2);
  check('from behind it the same door is pushed, the same way', t2 && n2 === 'opPush' && S2.th.at === 1 && S2.th.swung === 1);
  const S3 = stage('door', { opens: -1 }); const t3 = S3.m.operate(S3.th), n3 = S3.m.doing && S3.m.doing.name; through(S3); settle(S3);
  check('one that opens away from its front alone is pushed from before it', t3 && n3 === 'opPush' && S3.th.swung === -1 && S3.th.at === 1);
  // on the move: worked as soon as it may be, at a walk, a run and a sprint
  for (const [id, o, beat] of [['door', { opens: 1 }, 'pull'], ['gate', { opens: 1 }, 'pull'], ['slider', {}, 'slide']]) {
    let off = 0, inIt = 0, open = 0, n = 0, far = 0, clear = 99;
    for (const pace of [.5, 1, 2]) for (const analog of [false, true]) for (const x of [308, 314]) {
      const map = yard(false), th = map.fixture(id, 300, 300, 0, o), m = body({ facing: -PI / 2, analog }, [x, 390]), rig = new E.Humanoid({ weapon: null, seed: 3 }); let took = false;
      for (let i = 0; i < 500; i++) { th.update(DT, [m]); m.update(DT, map, took ? {} : { move: [0, -Math.min(1, pace)], sprint: pace > 1 }); rig.update(DT, m.rigState({ frame: true })); if (!took && (took = m.operate(th))) far = Math.max(far, Math.hypot(th.x - m.x, th.y - m.y)); if (m.operating && m.doing.beat === beat) for (const c of rig.contacts) if (c.w >= 1) { n++; off = Math.max(off, c.off); } if (stuck(map, m)) inIt++; }
      if (th.at === 1) open++; clear = Math.min(clear, Math.hypot(m.x - th.solid.px, m.y - th.solid.py) - 2 * th.solid.hx - m.r);
    }
    check(`${id}, taken on the move: he comes on to its latch, and it ${beat === 'pull' ? 'is pulled' : 'goes'} in his hand`, off < 1.7 && open === 12 && n > 300 && inIt === 0, `his hand at the most ${f2(off)} from it, taken from up to ${f1(far)} off; ${open} of 12 open`);
    if (beat === 'pull') check(`${id}: and he steps clear of its swing from there, no leaf against him at its end`, clear > .8, `${f1(clear)} clear of it at the least`);
  }
}

{
  // a door that opens toward him on the far side of a street one cell wide, on a roof: taken from across it he may fall by his own speed, as with no door there, and by no more than that
  const street = (door, run, analog, k, stop) => { const map = new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => (r === 10 ? '.' : '#').repeat(40)), legend: { '#': 1 }, types: { 1: { h: 40 } } }), th = map.fixture('door', 320, 152, 40, { opens: 1 }), m = body({ z: 40, run, analog, facing: -PI / 2 }, [332, 260 - k]); m.groundZ = 40; let at = -1; for (let i = 0; i < 400; i++) { th.update(DT, [m]); if (at < 0 && (door ? m.operate(th) : i === stop)) at = i; m.update(DT, map, { move: at < 0 && m.y > 176 ? [0, -1] : [0, 0] }); } return { at, fell: m.z < 39 }; };
  let n = 0, own = 0, fell = 0; for (const run of [72, 120]) for (const analog of [false, true]) for (let k = 0; k < 12; k++) { const A = street(true, run, analog, k); if (A.at < 0) continue; const B = street(false, run, analog, k, A.at); n++; if (B.fell) own++; else if (A.fell) fell++; }
  check('a door to pull, across a drop, takes him no nearer the edge than his own speed does', n > 20 && own < n && fell === 0, `${n} taken from across it: ${own} would have gone over with no door there, ${fell} more did`);
}

console.log('4. shut again');
for (const side of [1, -1]) {
  // open away from its front (north); a body at the open leaf's latch, on either face of it, shuts it
  const map = yard(), th = map.fixture('door', 192, 200, 0, { at: 1, swung: -1 }); th.update(DT);
  const lp = [th.x, th.y], n = [th.solid.c, th.solid.s].length && [-th.solid.s, th.solid.c], m = body({}, [lp[0] + n[0] * side * 9, lp[1] + n[1] * side * 9]), rig = new E.Humanoid({ weapon: null, seed: 3 }); m.facing = Math.atan2(lp[1] - m.y, lp[0] - m.x);
  for (let i = 0; i < 30; i++) { th.update(DT, [m]); m.update(DT, map, {}); }
  const took = m.operate(th), nm = m.doing && m.doing.name; let inIt = 0; for (let i = 0; i < 420; i++) { th.update(DT, [m]); m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); if (i > 400 && stuck(map, m)) inIt++; }
  check(`an open door, from the face ${side > 0 ? 'it shuts toward: pulled shut' : 'it shuts away from: pushed shut'}, back to where it was placed`, took && nm === (side > 0 ? 'opDraw' : 'opPush') && th.at === 0 && !th.on && near(th.solid.o.facing, PI / 2, 1e-9) && inIt === 0, `${nm}; he is at ${f1(m.x)}, ${f1(m.y)}`);
}
{ const S = stage('door'), { th, m } = S; m.operate(th); through(S); settle(S); const open = th.at === 1; S.run(200, { move: [0, -1] }); const past = m.y < 180; check('and open, it lets him through its doorway', open && past, `he is at ${f1(m.y)}`); }

console.log('5. locked');
{
  const S = stage('door', { locked: true }), { th, m } = S, took = m.operate(th), nm = m.doing && m.doing.name; let ref = 0, face = 0, on = 0; through(S, S => { if (th.refused) ref++; for (const c of full(S)) { on++; face += Math.sign(own(th, [c.x, c.y])[1]); } }); settle(S, 60);
  check('a locked door: he tries it, the latch of his own face in his hand, refused is said once, and it stays shut', took && nm === 'opRattle' && ref === 1 && on > 20 && face === on && th.at === 0 && th.locked);
  for (const side of [1, -1]) { const S = stage('door', { locked: true, keyhole: [14, 0, 11] }, side), { th, m } = S; const t = m.operate(th, { key: true }), nk = m.doing && m.doing.name; let kz = 0, face = 0, on = 0; through(S, S => { for (const c of full(S)) { on++; kz = c.z; face += Math.sign(own(th, [c.x, c.y])[1]); } }); const un = !th.locked && th.at === 0; m.operate(th); through(S); settle(S);
    check(`one with a keyhole, from ${side > 0 ? 'before' : 'behind'} it: its key goes in on his own face and unlocks it, and then it opens`, t && nk === 'opKey' && near(kz, 11, .01) && face === on * side && on > 10 && un && th.at === 1); }
}

console.log('6. a shoulder at a sprint');
{
  const rush = (fo, c = { move: [0, -1], sprint: true }, give = true, mo = {}) => { const map = yard(), th = map.fixture('door', 192, 200, 0, fo), m = body(Object.assign({ facing: -PI / 2 }, mo), [200, 300]), rig = new E.Humanoid({ weapon: null, seed: 3 }), R = { th, m, barged: 0, at: -1, slow: 999, bump: 0, worked: 0, sp: 0 };
    for (let i = 0; i < 220; i++) { th.update(DT, give ? [m] : null); m.update(DT, map, c); const rs = m.rigState({ frame: true }); rig.update(DT, rs); if (th.barged) { R.barged++; if (R.at < 0) { R.at = i; R.sp = Math.hypot(m.vx, m.vy); R.by = th.by; R.y = m.y; } } if (th.worked) R.worked++; if (R.at >= 0 && i < R.at + 50) R.slow = Math.min(R.slow, Math.hypot(m.vx, m.vy)); if (rs.bump) R.bump++; } return R; };
  let r = rush({});
  check('a shut door, run at at a sprint, is burst open: barged is said for one step, by him, with worked', r.barged === 1 && r.worked === 1 && r.by === r.m && r.th.at === 1 && r.th.swung === -1, `at step ${r.at}, ${f1(r.y - 200)} before it, at ${f1(r.sp)} a second`);
  check('he is through it and never slowed', r.m.y < 120 && r.slow > 115, `never slower than ${f1(r.slow)}; he ends ${f1(200 - r.m.y)} past it`);
  check('and he turns a shoulder in for a moment (the rig\'s bump)', r.bump > 10 && r.bump < 60, `${r.bump} steps`);
  r = rush({ locked: true }); check('a locked one stops him', r.barged === 0 && r.th.at === 0 && r.m.y > 204, `he stands at ${f1(r.m.y)}`);
  r = rush({ opens: 1 }); check('so does one that opens toward him alone', r.barged === 0 && r.th.at === 0 && r.m.y > 204);
  r = rush({ opens: -1 }); check('one that opens away from him alone is burst', r.barged === 1 && r.th.at === 1 && r.m.y < 120);
  r = rush({}, { move: [0, -1] }); check('a run that is no sprint bursts nothing', r.barged === 0 && r.th.at === 0 && r.m.y > 204);
  r = rush({}, undefined, false); check('nor is a door burst whose update is given nobody', r.barged === 0 && r.th.at === 0 && r.m.y > 204);
  r = rush({ at: 1, swung: -1 }); check('an open door is no door to burst: he runs through', r.barged === 0 && r.m.y < 120);
}

console.log('7. the gate, and the door slid aside');
{
  let S = stage('gate'), th = S.th, m = S.m; const tg = m.operate(th), ng = m.doing && m.doing.name; through(S); settle(S);
  check('the gate is pushed open as a door is, to its 1.6 radians', tg && ng === 'opPush' && th.at === 1 && near(turnOff(th.solid.o.facing, PI / 2), 1.6, 1e-6));
  S = stage('slider'); th = S.th; m = S.m; const p0 = [m.x, m.y], ts = m.operate(th), ns = m.doing && m.doing.name; let on = 0, hx = []; through(S, S => { for (const c of full(S)) { on++; hx.push(c.x); } }); settle(S);
  check('the sliding door: his hand on its pull, it goes aside along its own length, 15 units into the wall, and he does not move', ts && ns === 'opSlide' && th.at === 1 && near(th.solid.px, 177, 1e-6) && th.solid.py === 200 && on > 20 && hx[0] - hx[hx.length - 1] > 4 && Math.hypot(m.x - p0[0], m.y - p0[1]) < .01, `${on} steps with his hand on it, as it went ${f1(hx[0] - hx[hx.length - 1])}; it stands at ${f1(th.solid.px)}`);
  S.run(200, { move: [0, -1] }); const past = m.y < 180; S.run(60); m.facing = PI / 2; S.run(140, { move: [0, 1] }); S.run(40);
  check('aside, it lets him through', past, `he was at ${past ? 'the far side' : f1(m.y)}`);
  const S2 = stage('slider', { at: 1 }); S2.th.update(DT); const lp = [S2.th.x, S2.th.y], b2 = body({ facing: -PI / 2 }, [lp[0], lp[1] + 9]); for (let i = 0; i < 20; i++) { S2.th.update(DT); b2.update(DT, S2.map, {}); } const tb = b2.operate(S2.th); for (let i = 0; i < 400; i++) { S2.th.update(DT); b2.update(DT, S2.map, {}); }
  check('and worked again it slides back across its doorway', tb && S2.th.at === 0 && near(S2.th.solid.px, 192, 1e-6), `${tb}; at ${f2(S2.th.at)}`);
  { const map = yard(false), th = map.fixture('slider', 300, 300, 0, { facing: 0 }), x0 = th.solid.px, y0 = th.solid.py; th.work(); for (let i = 0; i < 400; i++) th.update(DT); check('turned to face east it slides its own way: 15 along its own length', th.at === 1 && near(Math.hypot(th.solid.px - x0, th.solid.py - y0), 15, 1e-6) && near(th.solid.px, x0, 1e-6), `${f1(th.solid.px - x0)}, ${f1(th.solid.py - y0)}`); }
}

console.log('8. the hatch');
{
  const hatch = (fo = {}, from = PI / 2, d = 13) => { const map = yard(false), th = map.fixture('hatch', 300, 300, 0, fo), m = body({ facing: from + PI }, [300 + Math.cos(from) * d, 300 + Math.sin(from) * d]), rig = new E.Humanoid({ weapon: null, seed: 3 }), S = { map, th, m, rig, all: [m] };
    S.step = (c = {}) => { th.update(DT, S.all); m.update(DT, map, c); S.rs = m.rigState({ frame: true }); rig.update(DT, S.rs); return S; }; S.run = (n, c) => { for (let i = 0; i < n; i++) S.step(c); return S; }; S.run(30); return S; };
  let S = hatch(), th = S.th, m = S.m; const hip0 = S.rig.J.hipC[2], top0 = th.solid.top, tk = m.operate(th), nm = m.doing && m.doing.name; let both = 0, sides = 0, low = 99, maxZ = 0;
  through(S, S => { const L = S.rig.contacts.find(c => c.limb === 'handL' && c.w >= 1), R = S.rig.contacts.find(c => c.limb === 'handR' && c.w >= 1); if (L && R) { both++; if (E.nearHand(m, [R.x, R.y]) === 1 && E.nearHand(m, [L.x, L.y]) === -1) sides++; maxZ = Math.max(maxZ, L.z); } low = Math.min(low, S.rig.J.hipC[2]); }); settle(S);
  check('the hatch is lifted from before it with both hands on its handle, each on its own side', tk && nm === 'opLift' && both > 30 && sides === both && th.at === 1 && th.on, `${both} steps with both hands on it; lifted to ${f1(maxZ)} in his hands`);
  check('he goes down to it by himself: his hips sink as he takes it', hip0 - low > 1.5, `${f1(hip0 - low)} lower`);
  check('its lid is drawn up, and its solid stays as it was placed: what it opens is the game\'s', th.solid.o.params.t === 1 && th.solid.top === top0 && th.still);
  check('open, it is out of reach from before it', m.operate(th) === false && th.within(m) === false);
  const N = hatch({ at: 1 }, -PI / 2, 14); N.th.update(DT); const tn = N.m.operate(N.th), nn = N.m.doing && N.m.doing.name; through(N); settle(N);
  check('and from behind it, it is pushed over and falls shut', tn && nn === 'opLift' && N.th.at === 0 && !N.th.on, `${tn} ${nn}; at ${f2(N.th.at)}`);
  S = hatch(); S.m.operate(S.th); let cut = -1; for (let i = 0; i < 400; i++) { S.step(); if (cut < 0 && S.th.at > .15) { cut = i; S.m.knock({ x: S.m.x, y: S.m.y - 10 }); } }
  check('let go of under half way (a hit takes him from it), it falls shut again', cut > 0 && S.th.at === 0 && S.th.to === 0, `hit at step ${cut}`);
}

console.log('9. with no hand, and the use button');
{
  const map = yard(), door = map.fixture('door', 192, 200, 0, {}); const w = door.work(); for (let i = 0; i < 300; i++) door.update(DT);
  check('work() opens a door with no hand, toward its front for want of anyone to open away from', w === true && door.at === 1 && door.swung === 1);
  check('work({ to: 1 }) on an open one has nothing to do; work({ to: 0 }) shuts it', door.work({ to: 1 }) === false && door.work({ to: 0 }) === true); for (let i = 0; i < 300; i++) door.update(DT);
  door.set(1); check('set(1) stands it open at once, and set(0) shut', door.at === 1 && near(turnOff(door.solid.o.facing, PI / 2), 1.7, 1e-9) && door.set(0).at === 0 && near(door.solid.o.facing, PI / 2, 1e-9));
  const m = body({ facing: -PI / 2 }, [200, 207]); let press = false; const use = new E.Use({ input: { pressed: a => press && a === 'interact' } }); for (let i = 0; i < 5; i++) m.update(DT, map, {});
  use.update(DT, m, [door]); const sees = use.thing === door; press = true; const hit = use.update(DT, m, [door]);
  check('the use button takes a door before him, and its press gives it', sees && hit === door && m.operate(hit) === true);
}

console.log('10. placed otherwise');
for (const [name, fo] of [['turned to face east', { facing: 0 }], ['flipped', { flip: true }], ['flipped and turned', { facing: 2.2, flip: true }]]) for (const side of [1, -1]) {
  const map = yard(false), th = map.fixture('door', 300, 300, 0, fo), f0 = fo.facing === undefined ? PI / 2 : fo.facing, n = [Math.cos(f0) * side, Math.sin(f0) * side], lp = [th.x, th.y], m = body({ facing: Math.atan2(-n[1], -n[0]) }, [lp[0] + n[0] * 8, lp[1] + n[1] * 8]), rig = new E.Humanoid({ weapon: null, seed: 3 });
  for (let i = 0; i < 20; i++) { th.update(DT, [m]); m.update(DT, map, {}); }
  const took = m.operate(th); let on = 0, off = 0; for (let i = 0; i < 400; i++) { th.update(DT, [m]); m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); for (const c of rig.contacts) if (c.w >= 1) { on++; off = Math.max(off, c.off); } }
  const q = own(th, [m.x, m.y]);   // (where he is from the open leaf: it has gone from before him)
  const tip = E.pointOn(th.solid, [16, 0, 0]), away = (tip[0] - lp[0]) * n[0] + (tip[1] - lp[1]) * n[1];
  check(`a door ${name}, from ${side > 0 ? 'before' : 'behind'} it: pushed, it opens away from him, his hand on its latch as it begins to go`, took && th.at === 1 && th.swung === -side && on >= 20 && off < 1.6 && away < -8, `${on} steps on it; its end went ${f1(-away)} away from him`);
}

console.log('11. random input in a yard of doors, with hits');
{
  const run = seed => {
    const map = yard(), D = [map.fixture('door', 192, 200, 0, {}), map.fixture('door', 320, 320, 0, { facing: 0, opens: 1 }), map.fixture('gate', 420, 330, 0, { facing: 2 }), map.fixture('slider', 100, 330, 0, {}), map.fixture('hatch', 500, 100, 0, {}), map.fixture('door', 100, 80, 0, { locked: true })];
    const M = [body({}, [200, 260]), body({ analog: true, lively: true }, [360, 280])], rigs = M.map(() => new E.Humanoid({ seed: 7 })), out = []; let s = seed, c = [{}, {}], bad = 0, wrong = 0, took = 0, offWay = 0, inWall = 0, barged = 0, pulls = 0;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, wall = m => { const cx = Math.floor(m.x / 16), cy = Math.floor(m.y / 16); return map.cell(cx, cy) > 0 && m.z < 40; };
    for (let i = 0; i < 30000; i++) {
      for (const f of D) { f.update(DT, M); if (!(f.at >= 0 && f.at <= 1)) offWay++; if (f.barged) barged++; }
      M.forEach((m, k) => {
        if (i % 90 === 0) { const g = rnd() * 6.283; c[k] = { move: rnd() < .35 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .4, jumpPressed: rnd() < .04, jump: rnd() < .5 }; } else c[k].jumpPressed = false;
        const r1 = rnd(), r2 = rnd();
        if (r1 < .03) { const f = D[Math.floor(r2 * D.length)]; if (!m.operating && r2 * D.length % 1 < .8 && m.onGround && !(m.stun > 0) && !m.downed && !m.action) { const sd = rnd() < .5 ? 1 : -1, nx = -f.solid.s * sd, ny = f.solid.c * sd, d = 8 + rnd() * 3; const x = f.x + nx * d, y = f.y + ny * d; if (!(map.cell(Math.floor(x / 16), Math.floor(y / 16)) > 0)) { m.x = x; m.y = y; m.z = 0; m.vx = m.vy = 0; m.riding = null; } } if (m.operate(f, { key: rnd() < .3 })) { took++; if (m.doing && m.doing.name === 'opDraw') pulls++; } }   // (the game brings it to the door, as a walk would)
        else if (r1 < .034 && !m.operating && m.onGround && !(m.stun > 0) && !m.downed && !m.action) { const f = D[Math.floor(r2 * 3)], sd = r2 * 3 % 1 < .5 ? 1 : -1, nx = -f.solid.s * sd, ny = f.solid.c * sd, mid = E.pointOn(f.solid, [8, 0, 0]), x = mid[0] + nx * 45, y = mid[1] + ny * 45;   // (and a sprint at one, from either face)
          if (!(map.cell(Math.floor(x / 16), Math.floor(y / 16)) > 0)) { m.x = x; m.y = y; m.z = 0; m.vx = -nx * 125; m.vy = -ny * 125; m.riding = null; c[k] = { move: [-nx, -ny], sprint: true }; } }
        if (r1 > .9985) m.knock({ x: m.x + 10, y: m.y }); if (m.inHazard) m.respawn();
        m.update(DT, map, c[k]); const rs = m.rigState({ frame: true }); rigs[k].update(DT, rs);
        if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rigs[k].J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
        if (m.operating && m.operating.user !== m) wrong++; if (wall(m)) inWall++;
      });
      for (const f of D) if (f.user && f.user.operating !== f) wrong++;
      if (i % 300 === 0) out.push(M[0].x.toFixed(6), M[0].y.toFixed(6), M[1].x.toFixed(6), ...D.map(f => f.at.toFixed(6)));
    }
    return { bad, wrong, took, offWay, inWall, barged, pulls, sig: out.join(',') };
  };
  const a = run(4), b = run(4), c = run(58);
  check('every number stays a number, the figures\' joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('a door has the user that works it and no other', a.wrong === 0 && c.wrong === 0, `${a.wrong}, ${c.wrong}`);
  check('no part ever leaves its way, and nobody is left in a wall by a door that swings', a.offWay === 0 && c.offWay === 0 && a.inWall === 0 && c.inWall === 0, `${a.inWall}, ${c.inWall} steps in a wall`);
  check('and they did work them: hundreds of times, pulled and pushed, and burst some at a sprint', a.took > 150 && c.took > 150 && a.pulls > 5 && a.barged > 3 && c.barged > 3, `${a.took} and ${c.took} taken, ${a.pulls} of them pulls; ${a.barged} and ${c.barged} burst`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

console.log('12. a crack, and an ear to it (E3)');
for (const side of [1, -1]) {
  const S = stage('door', {}, side), y0 = S.m.y, go = S.m.operate(S.th, { crack: true }); settle(S, 240);
  check(`from the ${side > 0 ? 'south' : 'north'}: opened a crack and no more, and he stays where he stands`, !!go && Math.abs(S.th.at - .14) < .01 && Math.abs(S.th.to - .14) < .01 && !S.th.on && Math.abs(S.m.y - y0) < 1.5, `at ${f2(S.th.at)}, ${f1(Math.abs(S.m.y - y0))} moved`);
  const again = S.m.operate(S.th, { crack: true }); settle(S, 120); check('a crack again is no more: refused, and it stays a crack', !again && Math.abs(S.th.at - .14) < .01 && Math.abs(S.th.to - .14) < .01, `${again}, at ${f2(S.th.at)}`);
  if (side > 0) { const go2 = S.m.operate(S.th, { to: 0 }); through(S); settle(S, 300); check('a cracked door is shut with { to: 0 }', !!go2 && S.th.at < .02, `${f2(S.th.at)}`); }
}
{ const S = stage('door'); S.th.set(.6); S.run(2); check('a door that stands open has no crack', !S.m.operate(S.th, { crack: true })); }
{ const S = stage('door'); S.m.facing = -PI / 2; S.run(1); const y = S.m.y; S.m.y += 6; S.run(20, { move: [0, -1] }); S.m.operate(S.th, { crack: true }); let most = 0; for (let i = 0; i < 300; i++) { S.step(i < 10 ? { move: [0, -1] } : {}); most = Math.max(most, S.th.at); }
  check('taken on the move, a crack is still a crack: it does not swing on past it', most < .2 && Math.abs(S.th.at - .14) < .02, `as far as ${f2(most)}, then ${f2(S.th.at)}`);
  S.m.operate(S.th); through(S); settle(S, 200);
  check('worked again it opens the rest of its way', S.th.at > .95, `${f2(S.th.at)}`);
}
for (const sd of [1, -1]) {
  const S = stage('door'), A = S.m.play('listen', sd < 0 ? { side: -1 } : undefined); settle(S, 120); const r = S.rig, n = sd < 0 ? 'L' : 'R', J = r.J, out = J['hand' + n][0] - J['sh' + n][0], lean = J.shC[1] - J.hipC[1];
  check(`listen with the ${sd > 0 ? 'right' : 'left'} hand: an ear to a shut door, the head turned away from the hand on it and the chest leant in toward it; it stays`, !!A && !A.done && E.GESTURES.listen && Math.abs(r.headYaw) > 1 && Math.sign(r.headYaw) === -sd && out > 4 && J.shC[0] - J.hipC[0] > .5 && Math.sign(lean) === sd, `yaw ${f2(r.headYaw)}, the ${n} hand ${f1(out)} out, the chest ${f1(J.shC[0] - J.hipC[0])} in and ${f2(lean)} to the side`);
  S.run(5, { move: [1, 0] }); check('the stick lets go of it', A.done);
}
{ // and as the verify pass found it: a table that names its arms (the sweep: handL, handR) is played as it is written whatever the side, its head too
  const run = sd => { const S = stage('door'); S.m.play('sweep', sd < 0 ? { side: -1 } : undefined); const out = []; for (let i = 0; i < 160; i++) { S.step(); if (i % 8 === 7) out.push([S.rig.headYaw, S.rig.J.handL[1], S.rig.J.handR[1]]); } return out; };
  const R = run(1), L = run(-1), most = Math.max(...R.map((r, i) => Math.max(Math.abs(r[0] - L[i][0]), Math.abs(r[1] - L[i][1]), Math.abs(r[2] - L[i][2]))));
  check('the sweep (its arms named) played with { side: -1 } is as it is with the right: its hands and its head', R.length > 10 && most < .01, `${f2(most)} apart at the most`); }

console.log(warns.length ? `\n(${warns.length} warnings: ${warns.slice(0, 3).join(' | ').slice(0, 300)})` : '');
if (problems.length) { console.log(`\nmover-doors: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-doors: all checks pass');
