// Things worked by hand (engine/my-3d2dge.js: section 24: map.fixture, E.Fixture, E.FIXTURES, E.Mover's operate): a
// button pressed, a switch flipped, a valve turned, a crank wound, a drawer pulled out, a key tried in a lock, a floor
// plate stamped on. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a body whose game never calls operate has no word of it
//   2. the things: map.fixture places each of the seven as a solid and gives its E.Fixture; each shape draws in five
//      views and eight facings inside its bounds, every part seen, with its part at 0, half way and 1; where the hand
//      goes is on the part as it is drawn; a shape of the game's own, by E.FIXTURES or by its options
//   3. working each from before it: the body the solid stopped is in reach, operate takes it, operating is the thing
//      and the thing's user the body; its hand (or its foot) is on the thing from the beat its work begins to its end,
//      the part is there as the beat ends, worked is said for one step and changed as on changes
//   4. each thing's own: the button comes back, and with latch stays; the switch goes back at the next; the valve
//      opens hand over hand, both hands on its rim, and shuts at the next; the crank's round; the drawer comes out to
//      him and he does not move; the lock with no key, with it, and locked again; any thing that is locked; the plate
//      stamped on, stood on, and its top going down under him
//   5. when it does not: too far, from behind what has a front, in the air, in an action, knocked, its hands full, on
//      a knee, with nothing to do, on a thing another body is at
//   6. it turns to the thing as it reaches, from a stand; and on the move one arm's work turns no feet: he walks on
//   7. ending it: the stick pushed anew, a jump and a hit end it, and what only his hand moves stays where the hand
//      left it; a stick held since before it began does not end it
//   8. held: called again as a turn ends, it goes on with the next, its hands still on it, to the end of its way and
//      no further; a new press then takes it back
//   9. with no hand: work(), set(), within(); and the use button takes a fixture (E.Use)
//  10. the rig's words: its hands' points while it lasts and lookAt, the thing; a lookAt of the game's wins; none of
//      them after; every joint a number
//  11. placed otherwise: turned, flipped and twice the size, its hand is still on it
//  12. random input among the seven, with hits: every number a number, a thing has the user that works it and no
//      other, its part never off its way, the same run twice
//  13. taken on the move, from as far off as his speed carries: what he stands to he comes on to as he reaches, at a
//      walk, a run and a sprint, with and without weight, from before it and from either side of that: he is in its
//      reach and his hand on it from the beat its work begins, and a crank, its button held, is wound to its end, as
//      from a stand; from a crank's far side, where its own posts are between, he is not taken; nor does he slide on past one he was
//      before; and one across a drop does not take him over its edge; and run past one that is out of his reach to the side,
//      he is not taken: only his speed toward it counts
// Usage: node tools/moves/mover-operate.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load, ownViews } from '../engine-lib.mjs';

const warns = [], E = ownViews(load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), f3 = v => (+v).toFixed(3), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))), IDS = ['button', 'switch', 'valve', 'crank', 'drawers', 'lock', 'plate'];
const WORK = { button: 'press', switch: 'flip', valve: 'turn', crank: 'turn', drawers: 'pull', lock: 'turn', plate: 'stamp' }, WAY = { button: 'press', switch: 'flip', valve: 'turn', crank: 'crank', drawers: 'pull', lock: 'key', plate: 'stamp' };
/** open ground 40 cells by 30 (cells of 16), a wall 90 high along row 2 */
const ground = () => new E.TileMap({ rows: Array.from({ length: 30 }, (_, r) => r === 2 ? '#'.repeat(40) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 90 } } });
const body = (o, at = [200, 240]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5, facing: -PI / 2 }, o));
/** a stage: the thing at (200, 200) facing south, a body before it that has walked up to it (to the plate: beside it; from: the side it came from, south without
 *  one), and its figure. step(c) is one step of them all: the thing first, as the header says */
const stage = (id, fo = {}, mo = {}, from = PI / 2) => {
  const map = ground(), th = map.fixture(id, 200, 200, 0, fo), d = id === 'plate' ? 12 : 40, m = body(Object.assign({ facing: from + PI }, mo), [th.x + Math.cos(from) * d, th.y + Math.sin(from) * d]), rig = new E.Humanoid({ weapon: null, seed: 3 }), S = { map, th, m, rig, rs: null, n: 0 };
  S.step = (c = {}) => { th.update(DT, S.on || null); m.update(DT, map, c); S.rs = m.rigState({ frame: true }); rig.update(DT, S.rs); S.n++; return S; };
  S.run = (n, c) => { for (let i = 0; i < n; i++) S.step(typeof c === 'function' ? c(i) : c); return S; };
  if (id !== 'plate') S.run(150, { move: [-Math.cos(from), -Math.sin(from)] }); S.run(40);
  return S;
};
/** run a stage until its body's work is over (at the most n steps), each(S) at every step. Returns the steps it took */
const through = (S, each, n = 900, c) => { let k = 0; while (k < n && (S.m.operating || k === 0)) { S.step(typeof c === 'function' ? c(k) : c); k++; if (each) each(S, k); } return k; };
const held = (S, limb) => S.rig.contacts.find(c => c.limb === limb), full = S => S.rig.contacts.filter(c => c.w >= 1);
const KEY = id => (id === 'lock' ? { key: true } : {});
/** walk a stage's body north until it is over the thing's middle, and let the stick go */
const onto = S => { for (let i = 0; i < 200 && S.m.y - S.th.y > 3; i++) S.step({ move: [0, -.5] }); return S; };

console.log('1. asked for nothing, it is what it was');
{
  const map = ground(), m = body(); for (let i = 0; i < 200; i++) m.update(DT, map, { move: [1, 0], jumpPressed: i === 50, jump: i >= 50 && i < 80 });
  const rs = m.rigState({ frame: true });
  check('a body whose game never calls operate says nothing of it', !m.operating && !('lookAt' in rs) && !Object.keys(rs).some(k => /^hand|^foot/.test(k)));
  check('operate() with no thing, or with a thing that is no fixture, is false', m.operate(null) === false && m.operate({}) === false && m.operate({ x: m.x, y: m.y }) === false && !m.operating && !m.doing);
}

console.log('2. the things');
{
  const map = ground(), F = IDS.map((id, i) => map.fixture(id, 100 + i * 60, 200, 0, {}));
  check('map.fixture places each of the seven as a solid of the map and gives its E.Fixture', F.every((f, i) => f instanceof E.Fixture && f.solid && map.solids.includes(f.solid) && f.solid.shape === IDS[i] && f.map === map) && map.solids.length === 7);
  check('each says how it is worked, and is a fixture to the use button', F.every((f, i) => f.way === WAY[IDS[i]] && f.kind === 'fixture'), F.map(f => f.way).join(' '));
  check('each begins with its part at 0, not on, and nothing said; the lock is locked, and no other', F.every((f, i) => f.at === 0 && f.to === 0 && f.on === false && !f.worked && !f.changed && !f.refused && f.user === null && f.locked === (IDS[i] === 'lock')));
  check('x and y are where it is worked, within its footprint or just before it, and z its floor', F.every(f => Math.hypot(f.x - f.solid.x, f.y - f.solid.y) < 9 && f.z === 0 && [f.x, f.y].every(Number.isFinite)), F.map(f => f1(Math.hypot(f.x - f.solid.x, f.y - f.solid.y))).join(' '));
  check('a shape the engine does not have is null', map.fixture('noSuchThing', 500, 200) === null);
  const VIEWS = ['iso', 'steep', 'topdown', 'low', 'side'], bad = []; let shots = 0;
  for (const id of IDS) for (const params of [undefined, { t: .5, a: 15 }, { t: 1, a: 45 }]) {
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
  check('each shape draws in five views and eight facings, inside its bounds, every part seen, with its part at 0, half way and 1', !bad.length, bad.length ? bad.slice(0, 3).join('; ') : `${shots} pictures`);
  // where the hand goes is on the part as it is drawn: by the shape's own bounds with its part there
  const top = (id, p) => E.shapeInfo(id, { view: E.VIEWS.iso, params: p }).bounds, H = (id, t) => { const h = E.FIXTURES[id].hand; return typeof h === 'function' ? h(t) : h; };
  check('the button\'s hand is on its top, in and out', [0, 1].every(t => Math.abs(H('button', t)[2] - top('button', { t })[5]) < .5), [0, 1].map(t => `${f1(H('button', t)[2])} for a top at ${f1(top('button', { t })[5])}`).join(', '));
  check('the drawer\'s hand is on its knob, shut and out: at the front of the shape', [0, 1].every(t => Math.abs(H('drawers', t)[1] - top('drawers', { t })[4]) < 1), [0, 1].map(t => `${f1(H('drawers', t)[1])} for a front at ${f1(top('drawers', { t })[4])}`).join(', '));
  check('the switch\'s hand is on its knob, up and down: 4.6 between them', H('switch', 0)[2] - H('switch', 1)[2] > 4 && Math.abs(H('switch', 0)[2] + 1.2 - top('switch', { t: 0 })[5]) < .5, `${f1(H('switch', 0)[2])} up, ${f1(H('switch', 1)[2])} down`);
  check('the valve\'s rim and the crank\'s are inside their shapes', E.FIXTURES.valve.rim < top('valve', { a: 0 })[3] && E.FIXTURES.valve.rim > 3.8 && Math.abs(E.FIXTURES.crank.hub[2] + E.FIXTURES.crank.rim - top('crank', { a: 0 })[5]) < 1, `${E.FIXTURES.valve.rim} in ${f1(top('valve', { a: 0 })[3])}; the grip up at ${f1(E.FIXTURES.crank.hub[2] + E.FIXTURES.crank.rim)} of ${f1(top('crank', { a: 0 })[5])}`);
  check('a thing\'s footprint is the same with its part anywhere on its way (but the plate\'s top)', IDS.every(id => { const a = E.shapeBox(id, 0, 0, 0, { params: { t: 0, a: 0 } }), b = E.shapeBox(id, 0, 0, 0, { params: { t: 1, a: 45 } }); return a.hx === b.hx && a.hy === b.hy && a.x === b.x && a.y === b.y; }));
  // a game's own
  E.SHAPES.opDial = { about: 'a dial on a post, for the tests', mats: { w: 'oak' }, params: { a: 0 }, foot: [-2, -2, 2, 2], make: () => [['box', 'w', [0, 0, 0], [4, 4, 12]], ['cyl', 'w', [0, 0, 12], 3, 1]] };
  E.FIXTURES.opDial = { way: 'turn', hub: [0, 0, 13.5], rim: 2.6, turns: .25, params: t => ({ a: Math.round(t * 6) * 15 }) };
  const dial = map.fixture('opDial', 600, 200, 0, {});
  check('a shape of the game\'s own with an entry of E.FIXTURES is a fixture by it', dial && dial.way === 'turn' && dial.rim === 2.6 && dial.turns === .25 && dial.solid.o.params.a === 0);
  E.SHAPES.opKnob = { about: 'a knob on a post, for the tests', mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [4, 4, 14]]] };
  const w0 = warns.length, bare = new E.Fixture(map.solid('opKnob', 560, 300, 0), {}), told = warns.length - w0, knob = new E.Fixture(map.solid('opKnob', 600, 300, 0), { way: 'flip', hand: t => [0, 2.5, 12 - 3 * t], map });
  check('a solid already placed is made one with its way and its hand in its options; one with neither is said in words, once, and is pressed on its top', knob.way === 'flip' && knob.map === map && told === 1 && /opKnob/.test(warns[w0]) && bare.way === 'press' && near(bare._own(0)[2], 14), warns.slice(w0).join(' | ').slice(0, 120));
  let threw = ''; try { new E.Fixture({ x: 1, y: 2 }); } catch (e) { threw = e.message; }
  check('a thing that is no solid of a map is refused in words', /map\.fixture/.test(threw), threw.slice(0, 80));
}

console.log('3. working each from before it');
for (const id of IDS) {
  const S = stage(id), { th, m } = S, d = Math.hypot(th.x - m.x, th.y - m.y), p0 = [m.x, m.y], foot = id === 'plate', two = id === 'valve';
  const inReach = th.within(m), took = m.operate(th, KEY(id)), A = m.doing, side = A ? A.side : 0, limbs = foot ? [side < 0 ? 'footL' : 'footR'] : two ? ['handL', 'handR'] : [side < 0 ? 'handL' : 'handR'];
  const first = m.operating === th && th.user === m;
  let worst = 0, onIt = 0, worked = 0, changed = 0, begun = -1, arrived = -1, endBeat = -1, wasBeat = null, atEnd = null, maxOff = 0, others = 0;
  const n = through(S, (S, k) => {
    const beat = m.doing ? m.doing.beat : null;
    if (th.worked) worked++; if (th.changed) changed++;
    if (beat === WORK[id] && begun < 0) begun = k;
    if (begun >= 0 && beat === WORK[id]) { for (const l of limbs) { const c = held(S, l); if (c && c.w >= 1) { onIt++; maxOff = Math.max(maxOff, c.off); } else worst++; } }
    if (wasBeat === WORK[id] && beat !== WORK[id] && endBeat < 0) { endBeat = k; atEnd = [th.at, th.to]; }
    if (arrived < 0 && begun >= 0 && th.at === th.to && th.at > 0) arrived = k;
    for (const c of S.rig.contacts) if (!limbs.includes(c.limb)) others++;
    wasBeat = beat;
  });
  check(`${id}: the body the solid stopped is in its reach, ${f1(d)} from where it is worked`, inReach && d < 13, `at ${f1(m.x)}, ${f1(m.y)}`);
  check(`${id}: operate takes it: operating is the thing, its user the body, and it plays ${A ? A.name : 'nothing'}`, took === true && first && !!A && /^op[A-Z]/.test(A.name));
  check(`${id}: its ${foot ? 'foot is' : two ? 'two hands are' : 'hand is'} on it from the beat its work begins to that beat's end, and no other limb`, begun > 0 && worst <= (foot ? 2 : 0) && onIt > 8 && maxOff < (foot ? 1.2 : .3) && others === 0, `${onIt} steps on it, ${worst} off; at the most ${f2(maxOff)} from it; the work begins at step ${begun}`);
  check(`${id}: its part is where it was going as the beat ends${id === 'button' || id === 'plate' ? ', or sooner' : ''}`, atEnd && near(atEnd[0], atEnd[1], 1e-6) && atEnd[0] > 0 && arrived > begun && arrived <= endBeat, atEnd ? `${f2(atEnd[0])} at step ${endBeat}; there by step ${arrived}` : 'no end');
  check(`${id}: worked is said for one step, as its work begins, and changed as on changes${id === 'crank' ? ' (a third of its way changes none)' : ''}`, worked === 1 && (id === 'crank' ? changed === 0 : changed >= 1), `${worked}, ${changed}`);
  check(`${id}: when it is over operating is null, the thing has no user, the body does nothing more and stands where it stood`, m.operating === null && th.user === null && !m.doing && Math.hypot(m.x - p0[0], m.y - p0[1]) < .01 && n < 300, `${n} steps; moved ${f3(Math.hypot(m.x - p0[0], m.y - p0[1]))}`);
}

console.log('4. each thing\'s own');
{
  // the button
  let S = stage('button'), th = S.th, m = S.m; m.operate(th); let ins = 0, back = -1, flips = 0;
  S.run(200, () => undefined); S = stage('button'); th = S.th; m = S.m; m.operate(th);
  for (let i = 0; i < 200; i++) { S.step(); if (th.on) ins++; if (th.changed) flips++; if (back < 0 && i > 30 && th.at === 0) back = i; }
  check('the button goes in, is on for a moment, and comes back by itself', ins > 15 && ins < 60 && flips === 2 && back > 40 && back < 90 && th.at === 0 && !th.on, `on for ${ins} steps; out again at step ${back}`);
  S = stage('button', { latch: true }); th = S.th; m = S.m; m.operate(th); S.run(200); const stays = th.at === 1 && th.on; m.operate(th); S.run(200);
  check('with latch it stays in until it is pressed again', stays && th.at === 0 && !th.on);
  S = stage('button', { hold: 1 }); th = S.th; S.m.operate(th); S.run(100); const still = th.on; S.run(120);
  check('hold is how long it stays in', still && !th.on);
  // the switch
  S = stage('switch'); th = S.th; m = S.m; m.operate(th); through(S); const over = th.at === 1 && th.on; S.run(120); const kept = th.at === 1; const none = m.operate(th, { to: 1 }), again = m.operate(th); through(S);
  check('the switch goes over and stays; told to where it is already there is nothing to do; worked again it goes back', over && kept && none === false && again === true && th.at === 0 && !th.on);
  const p = E.pointOn(th.solid, E.FIXTURES.switch.hand(0)); check('its solid\'s params follow its part, in its own steps, for r.shape to draw', th.solid.o.params.t === 0 && th.steps === 4 && Number.isFinite(p[0]));
  // the valve
  S = stage('valve'); th = S.th; m = S.m; m.operate(th); const hub = E.pointOn(th.solid, th.hub), ride = { handL: 0, handR: 0 }, lift = { handL: 0, handR: 0 }; let rimOff = 0, both = 0, pars = new Set(), dur = m.doing.duration, lastL = null, movedL = 0;
  through(S, S => { if (m.doing && m.doing.beat === 'turn') { for (const l of ['handL', 'handR']) { const c = held(S, l); if (!c) continue; const r = Math.hypot(c.x - hub[0], c.y - hub[1]); rimOff = Math.max(rimOff, Math.abs(r - th.rim)); if (c.z - hub[2] > .05) lift[l]++; else ride[l]++; } if (full(S).length === 2) both++; const c = held(S, 'handL'); if (c && lastL) movedL += Math.hypot(c.x - lastL[0], c.y - lastL[1]); lastL = c ? [c.x, c.y] : null; } pars.add(th.solid.o.params.a); });
  check('the valve opens under both hands, each on its rim', th.at === 1 && th.on && rimOff < 1e-6 && both > 100, `${both} steps with both hands on it; at the most ${rimOff.toExponential(1)} off its rim`);
  check('hand over hand: each hand rides the rim and comes back over it, in turn, and the wheel is drawn in its six pictures', ride.handL > 30 && ride.handR > 30 && lift.handL > 20 && lift.handR > 20 && movedL > 8 && pars.size === 6, `the left rides ${ride.handL} steps and is lifted ${lift.handL}, the right ${ride.handR} and ${lift.handR}; ${pars.size} pictures`);
  check('half a turn of the wheel takes three grips: 1.26 s after the reach', near(dur, .2 + 3 * .42, 1e-6), f2(dur));
  const back1 = m.operate(th); through(S); check('worked again it goes back, shut', back1 && th.at === 0 && !th.on && th.dir === -1);
  check('told a way it cannot go, there is nothing to do; told the other, it goes', m.operate(th, { dir: -1 }) === false && m.operate(th, { dir: 1 }) === true); through(S);
  S = stage('valve', { step: .25 }); th = S.th; m = S.m; m.operate(th); const d4 = m.doing.duration; through(S); const q1 = th.at; m.operate(th); through(S);
  check('with step a quarter each working takes it a quarter of its way', near(q1, .25, 1e-9) && near(th.at, .5, 1e-9) && d4 < .9, `${f2(q1)}, ${f2(th.at)}; ${f2(d4)} s`);
  // the crank
  S = stage('crank'); th = S.th; m = S.m; m.operate(th); const ch = E.pointOn(th.solid, th.hub); let gripOff = 0, lo = 99, hi = -99, round = 0, cp = new Set(); const side = m.doing.side;
  through(S, S => { const c = held(S, side < 0 ? 'handL' : 'handR'); if (c && m.doing && m.doing.beat === 'turn') { round++; const r = Math.hypot(c.y - ch[1], c.z - ch[2]); gripOff = Math.max(gripOff, Math.abs(r - th.rim), Math.abs(c.x - ch[0])); lo = Math.min(lo, c.z); hi = Math.max(hi, c.z); } cp.add(th.solid.o.params.a); });
  check('the crank goes round once under one hand, the hand on its grip all the way round', near(th.at, 1 / 3, 1e-9) && gripOff < 1e-6 && hi - lo > 2 * th.rim - .2 && round > 80 && cp.size >= 20, `a third of its way; the hand from ${f1(lo)} to ${f1(hi)} high; ${cp.size} pictures`);
  m.operate(th); through(S); m.operate(th); through(S); const full3 = near(th.at, 1, 1e-9) && th.on; m.operate(th); through(S);
  check('three rounds wind it to its end, and the fourth winds it back', full3 && near(th.at, 2 / 3, 1e-9) && th.dir === -1);
  // the drawers
  S = stage('drawers'); th = S.th; m = S.m; const k0 = E.pointOn(th.solid, E.FIXTURES.drawers.hand(0)), at0 = [m.x, m.y]; m.operate(th); let hy0 = null, hy1 = null; through(S, S => { const c = full(S)[0]; if (c) { if (hy0 === null) hy0 = c.y; hy1 = c.y; } });
  check('the drawer comes out to him, 5 units, his hand on its knob, and he does not move', th.at === 1 && near(hy1 - hy0, 5, .2) && Math.hypot(m.x - at0[0], m.y - at0[1]) < .01 && near(hy0, k0[1], .1), `the hand from ${f1(hy0)} to ${f1(hy1)}; the knob was at ${f1(k0[1])}`);
  check('out, its front is still clear of him', m.y - E.pointOn(th.solid, E.FIXTURES.drawers.hand(1))[1] > 1.5, f1(m.y - E.pointOn(th.solid, E.FIXTURES.drawers.hand(1))[1]));
  m.operate(th); through(S); check('worked again it is pushed in', th.at === 0 && !th.on);
  // the lock
  S = stage('lock'); th = S.th; m = S.m; const noKey = m.operate(th), nm = m.doing && m.doing.name; let ref = 0, wk = 0, jig = 0, lastX = null, tug = 0; const k0y = E.pointOn(th.solid, E.FIXTURES.lock.hand)[1]; through(S, S => { if (th.refused) ref++; if (th.worked) wk++; const c = full(S)[0]; if (c && lastX !== null && Math.abs(c.y - lastX) > .005) jig++; if (c) tug = Math.max(tug, c.y - k0y); lastX = c ? c.y : null; });
  check('the lock with no key: he tries it, it rattles under his hand, tugged toward him three times, refused is said for one step, and it stays locked', noKey === true && nm === 'opRattle' && ref === 1 && wk === 0 && jig > 20 && tug > 1 && tug < 1.6 && th.locked && th.at === 0, `${ref} refused; the hand moved over ${jig} steps, ${f2(tug)} toward him at the most`);
  const withKey = m.operate(th, { key: true }), nk = m.doing && m.doing.name; wk = 0; through(S, () => { if (th.worked) wk++; });
  check('with its key: the key turns, its bolt draws back, locked is false and on true', withKey && nk === 'opKey' && wk === 1 && !th.locked && th.at === 1 && th.on);
  check('open, and no key: there is nothing to do', m.operate(th) === false);
  m.operate(th, { key: true }); through(S); check('with the key again it locks', th.locked && th.at === 0 && !th.on);
  // any thing that is locked
  S = stage('drawers', { locked: true }); th = S.th; m = S.m; m.operate(th); ref = 0; through(S, () => { if (th.refused) ref++; }); const shut = th.at === 0 && th.locked;
  const un = m.operate(th, { key: true }), un2 = m.doing && m.doing.name; let kz = null; through(S, S => { const c = full(S)[0]; if (c) kz = c.z; }); const open1 = !th.locked && th.at === 0; m.operate(th); through(S);
  check('a locked drawer does not come out, and says refused; its key goes into its keyhole and unlocks it; then it comes out', shut && ref === 1 && un && un2 === 'opKey' && near(kz, E.FIXTURES.drawers.keyhole[2], .01) && open1 && th.at === 1, `the key at ${f1(kz)} high`);
  S = stage('valve', { locked: true }); th = S.th; m = S.m; const lk = m.operate(th, { key: true }), ln = m.doing && m.doing.name; through(S);
  check('a locked thing with no keyhole is only tried, key or none', lk && ln === 'opRattle' && th.locked && th.at === 0);
  // the plate
  S = stage('plate'); th = S.th; m = S.m; const from = Math.hypot(m.x - th.x, m.y - th.y); m.operate(th); let up = 0, fz = []; const fs = m.doing.side < 0 ? 'footL' : 'footR';
  through(S, S => { const c = held(S, fs); if (c) { fz.push(c.z); up = Math.max(up, c.z); } }); const down = th.at === 1 && th.on; S.run(120);
  check('the plate, stamped on from beside it: his knee comes up, his foot goes down on it, it goes down, and comes back after its hold', from > 9 && down && up > 5 && fz[fz.length - 1] < 2 && th.at === 0, `from ${f1(from)} off its middle; the foot up to ${f1(up)}`);
  S = stage('plate', { latch: true }); th = S.th; m = S.m; m.operate(th); through(S); S.run(120); const st = th.at === 1; m.operate(th); through(S); S.run(60);
  check('with latch it stays down until it is stamped on again', st && th.at === 0);
  S = stage('plate'); th = S.th; m = S.m; S.on = [m]; S.run(60); const clear = th.at === 0; onto(S); S.run(60); const onIt = Math.hypot(m.x - th.x, m.y - th.y) < 6 && th.at === 1 && th.on && th.by === m, zOn = m.z; S.run(120, { move: [0, -1] }); S.run(60);
  check('stood on by one of update\'s bodies it is down, by that body, and comes back when he steps off', clear && onIt && th.at === 0 && !th.on, `on it ${onIt}; ${f2(th.at)} after`);
  check('placed by map.fixture, its top goes down with it under him: he stands a unit lower', near(zOn, 1, .01) && near(th.solid.top, 2, .01), `${f2(zOn)} on it down; its top ${f2(th.solid.top)} up again`);
  S = stage('plate'); th = S.th; m = S.m; onto(S); S.run(60);
  check('given no bodies it does not know who stands on it', th.at === 0 && Math.hypot(m.x - th.x, m.y - th.y) < 6);
}

console.log('5. when it does not');
{
  let S = stage('button'), th = S.th, m = S.m; m.y += 14; check('not from too far', th.within(m) === false && m.operate(th) === false && !m.operating);
  for (const id of ['switch', 'drawers', 'lock']) { const S = stage(id), b = body({}, [S.th.solid.x, S.th.solid.y - S.th.solid.hy - 6]); b.facing = PI / 2; for (let i = 0; i < 5; i++) b.update(DT, S.map, {}); check(`${id}: not from behind it`, S.th.within(b) === false && b.operate(S.th, KEY(id)) === false, `${f1(Math.hypot(b.x - S.th.x, b.y - S.th.y))} from where it is worked`); }
  { const S = stage('valve'), b = body({}, [S.th.x, S.th.y - 8]); b.facing = PI / 2; for (let i = 0; i < 5; i++) b.update(DT, S.map, {}); check('the valve, from any side', b.operate(S.th) === true); }
  S = stage('button'); th = S.th; m = S.m; m.facing = PI / 2; S.step({ jumpPressed: true, jump: true }); S.step({ jump: true }); check('not in the air (a jump with its back to it: facing it, a jump climbs its post, as any low solid)', !m.onGround && th.within(m) && m.operate(th) === false, `${f1(m.z)} up`);
  S = stage('button'); th = S.th; m = S.m; m.play('roll'); check('not in an action', !!m.action && m.operate(th) === false);
  S = stage('button'); th = S.th; m = S.m; m.knock({ x: m.x, y: m.y + 10 }); check('not knocked', m.stun > 0 && m.operate(th) === false);
  S = stage('button', {}, { grab: true }); th = S.th; m = S.m; m.holding = { x: m.x, y: m.y }; const full2 = m.operate(th); m.holding = null; check('not with its hands full', full2 === false);
  S = stage('button'); th = S.th; m = S.m; m.kneelAt(true); S.run(5); check('not on a knee', !!m.kneeling && m.operate(th) === false);
  S = stage('valve'); th = S.th; m = S.m; const b2 = body({}, [th.x + 8, th.y]); b2.facing = PI; for (let i = 0; i < 5; i++) b2.update(DT, S.map, {}); m.operate(th);
  check('not a thing another body is at, until that body is done', b2.operate(th) === false && th.user === m); through(S); check('and then it is', b2.operate(th) === true && th.user === b2);
  S = stage('valve'); th = S.th; m = S.m; const o2 = S.map.fixture('button', 215, 208, 0, {}); m.operate(th); S.run(40);
  check('not a second thing while it works one', m.operate(o2) === false && m.operating === th);
}

console.log('6. it turns to the thing as it reaches');
{
  for (const id of ['valve', 'drawers', 'button']) {
    const S = stage(id), { th, m } = S; m.facing = 0; S.run(3); const want = Math.atan2(th.y - m.y, th.x - m.x), off0 = turnOff(m.facing, want); m.operate(th); let atWork = null; through(S, S => { if (atWork === null && m.doing && m.doing.beat === WORK[id]) atWork = turnOff(m.facing, want); });
    check(`${id}: from a stand with its side to it, it has turned to it by the beat its work begins`, off0 > 1.4 && atWork !== null && atWork < .12 && turnOff(m.facing, want) < .02, `${f2(off0)} off as it began, ${f2(atWork)} as the work began`);
  }
  // on the move: he walks past the button, a hand's reach to its east, and presses it in passing
  for (const [pace, mv] of [['at a walk', .5], ['at a run', 1]]) {
    const map = ground(), th = map.fixture('button', 200, 200, 0, {}), m = body({}, [210, 262]), rig = new E.Humanoid({ weapon: null, seed: 3 }); let took = -1, sp = [], on = 0, off = 9, f = [], inAt = -1;
    for (let i = 0; i < 260; i++) {
      th.update(DT); m.update(DT, map, { move: [0, -mv] });
      if (took < 0 && th.within(m) && Math.hypot(th.x - m.x, th.y - m.y) < 10 + .16 * Math.hypot(m.vx, m.vy)) { if (m.operate(th)) took = i; }
      rig.update(DT, m.rigState({ frame: true })); const c = rig.contacts[0];
      if (m.operating) { sp.push(Math.hypot(m.vx, m.vy)); f.push(m.facing); if (c && c.w >= 1) { on++; off = Math.min(off, c.off); } } if (inAt < 0 && th.at >= 1) inAt = i;
    }
    check(`the button pressed ${pace} in passing: he walks on under it at his own speed, his face to his way, his hand on it, and it goes in`, took > 0 && Math.min(...sp) > (mv < 1 ? 45 : 80) && f.every(a => turnOff(a, -PI / 2) < 1e-9) && on >= 4 && off < .5 && inAt > took, `taken at step ${took}; never slower than ${f1(Math.min(...sp))}; ${on} steps with his hand full on it, ${f2(off)} from it`);
  }
}

console.log('7. ending it');
{
  const cut = (id, how, when = 60) => { const S = stage(id), { th, m } = S; m.operate(th); S.run(when); const mid = th.at; if (how === 'knock') m.knock({ x: m.x, y: m.y + 10 }); S.step(how === 'stick' ? { move: [1, 0] } : how === 'jump' ? { jumpPressed: true, jump: true } : {}); const a1 = th.at; S.run(60); return { S, th, m, mid, a1 }; };
  let r = cut('valve', 'stick'); check('the stick pushed anew ends a valve\'s turn: the wheel stays where his hands left it, and the thing is free', !r.m.operating && r.th.user === null && r.mid > .1 && r.mid < .6 && near(r.th.at, r.a1, 1e-9) && r.th.to === r.th.at, `at ${f2(r.th.at)}`);
  r = cut('valve', 'jump'); check('a jump ends it the same way', !r.m.operating && near(r.th.at, r.a1, 1e-9) && r.th.at < .6);
  r = cut('crank', 'knock'); check('a hit ends a crank\'s round: it stays where it was', !r.m.operating && r.th.user === null && r.th.at > 0 && r.th.at < 1 / 3 && r.th.to === r.th.at, f3(r.th.at));
  r = cut('drawers', 'stick', 40); const half = r.th.at; r.m.operate(r.th); through(r.S); check('a drawer left half out stays so, and the next working pulls it out', half > .1 && half < .9 && r.th.at === 1, f2(half));
  r = cut('switch', 'knock', 24); r.S.run(60); check('a switch a hit takes him from goes over all the same: it was flipped', r.th.at === 1, f2(r.mid));
  { const S = stage('valve'), { th, m } = S; S.run(30, { move: [0, -1] }); m.operate(th); through(S, null, 900, { move: [0, -1] }); check('a stick held since before it began does not end it', th.at === 1 && !m.operating); }
  { const S = stage('valve'), { th, m } = S; m.operate(th); S.run(6); S.run(8, { move: [1, 0] }); check('pushed anew while it still reaches, the stick ends it before anything was turned', !m.operating && th.at === 0 && th.to === 0 && th.user === null && !th.worked); }
  { const S = stage('valve'), { th, m } = S; m.operate(th); S.run(50); m.respawn(); S.step(); check('respawn takes him from it, and the thing is free', !m.operating && th.user === null && th.to === th.at); }
}

console.log('8. held');
{
  let S = stage('crank'), th = S.th, m = S.m; m.operate(th); const marks = [], durs = [m.doing.duration]; let lastA = m.doing, gaps = 0, n = 0, lost = 0;
  while (n < 900 && (m.operating || n === 0)) { m.operate(th); S.step(); n++; if (m.doing && m.doing !== lastA) { durs.push(m.doing.duration); lastA = m.doing; marks.push(th.at); } if (m.operating && n > 30 && !(full(S).length === 1)) lost++; if (m.operating && !m.doing) gaps++; }
  check('the crank, with the button held: round after round to its end, three in all, with no reach between them', near(th.at, 1, 1e-9) && durs.length === 3 && near(durs[0], 1, 1e-6) && near(durs[1], .8, 1e-6) && near(durs[2], .8, 1e-6) && gaps === 0, `${durs.map(f2).join(', ')} s; then at ${f2(th.at)}`);
  check('his hand is on its grip from the first round to the last', lost === 0, `${lost} steps off it`);
  const atEnd = !m.operating && th.at === 1, fresh = m.operate(th, {}), dn = m.doing ? m.doing.duration : 0; check('at its end a held button winds nothing back', atEnd && fresh === true && near(dn, 1, 1e-6), `${atEnd}, ${fresh}, ${dn}`); through(S);
  check('and that new press wound it back a round', near(th.at, 2 / 3, 1e-9));
  S = stage('valve', { step: .25 }); th = S.th; m = S.m; m.operate(th); n = 0; let off = 0, plays = 1; lastA = m.doing;
  while (n < 1200 && (m.operating || n === 0)) { m.operate(th); S.step(); n++; if (m.doing && m.doing !== lastA) { plays++; lastA = m.doing; } if (m.operating && m.doing && m.doing.beat === 'turn') for (const c of full(S)) off = Math.max(off, c.off); }
  check('the valve by quarters, held: on through all four with both hands on it', th.at === 1 && plays === 4 && off < .3, `${plays} turns; at the most ${f2(off)} from the rim`);
  S = stage('crank'); th = S.th; m = S.m; m.operate(th); S.run(20); const early = m.operate(th); through(S);
  check('a press early in a round asks for nothing more: one round', early === false && near(th.at, 1 / 3, 1e-9) && !m.operating);
}

console.log('9. with no hand, and the use button');
{
  const map = ground(), sw = map.fixture('switch', 200, 200, 0, {}), lock = map.fixture('lock', 260, 200, 0, {}), valve = map.fixture('valve', 320, 200, 0, {});
  const w = sw.work(); sw.update(DT); const said = sw.worked && sw.by === null; for (let i = 0; i < 60; i++) sw.update(DT);
  check('work() flips a switch with no hand: worked is said, by nobody, and it goes over', w === true && said && sw.at === 1 && sw.on && !sw.worked);
  check('work({ to: 1 }) on one that is on has nothing to do; work({ to: 0 }) puts it back', sw.work({ to: 1 }) === false && sw.work({ to: 0 }) === true); for (let i = 0; i < 60; i++) sw.update(DT);
  const lw = lock.work(); lock.update(DT); check('work() on what is locked is false, and refused is said', lw === false && lock.refused && lock.locked); lock.update(DT);
  check('work({ key: true }) unlocks a lock', lock.work({ key: true }) === true && !lock.locked && !lock.refused); for (let i = 0; i < 60; i++) lock.update(DT);
  valve.work({ dir: 1 }); for (let i = 0; i < 400; i++) valve.update(DT); check('work({ dir: 1 }) opens a valve, at the pace a hand would', valve.at === 1 && valve.on && lock.at === 1);
  valve.set(.5); check('set(at) puts its part at once, and says nothing', valve.at === .5 && valve.to === .5 && !valve.on && !valve.worked && !valve.changed && valve.solid.o.params.a === ((Math.round(.5 * .5 * 24) % 6) * 15));
  const m = body({}, [200, 212]); for (let i = 0; i < 5; i++) m.update(DT, map, {});
  check('within(body) says whether it could be worked from there', sw.within(m) === true && valve.within(m) === false && sw.within(null) === false);
  let press = false; const use = new E.Use({ input: { pressed: a => press && a === 'interact' } }), things = [sw, lock, valve];
  let hit = use.update(DT, m, things); const sees = use.thing === sw && use.kind === 'fixture' && hit === null; press = true; hit = use.update(DT, m, things); press = false;
  check('the use button takes a fixture in reach before him, and its press gives it', sees && hit === sw && m.operate(hit) === true && m.operating === sw);
  sw.prompt = 'Flip'; use.update(DT, m, things); check('its prompt is the fixture\'s own', use.prompt === 'Flip');
}

console.log('10. the rig\'s words');
{
  const S = stage('valve'), { th, m } = S; m.operate(th); S.run(60); const rs = S.rs, p = E.pointOn(th.solid, th.hub);
  check('while it works one the state says its hands\' points, each a number, and lookAt: the thing', rs.handL === 1 && rs.handR === 1 && ['handLX', 'handLY', 'handLZ', 'handRX', 'handRY', 'handRZ'].every(k => Number.isFinite(rs[k])) && Array.isArray(rs.lookAt) && near(rs.lookAt[0], p[0]) && near(rs.lookAt[2], p[2]));
  const own = m.rigState({ frame: true, lookAt: 'camera' }); check('a lookAt of the game\'s wins', own.lookAt === 'camera');
  check('with the frame\'s switch off the hands are told all the same: who plays an action is told its contacts', m.rigState({ frame: false }).handR === 1);
  check('the figure looks down at it', S.rig.headPitch < -.1, f2(S.rig.headPitch));
  let bad = 0; through(S, S => { if (!Object.values(S.rig.J).every(q => !q || !q.every || q.every(Number.isFinite))) bad++; }); S.run(40);
  check('every joint stays a number, and after it there is no word of it', bad === 0 && !('lookAt' in S.rs) && !Object.keys(S.rs).some(k => /^hand|^foot/.test(k)) && !S.rig.contacts.length);
  check('an action of these played with no thing (a bench) shows nothing and breaks nothing', (() => { const m2 = body(); const map = ground(); let ok = true; for (const n of ['opPress', 'opFlip', 'opPull', 'opTurn', 'opCrank', 'opKey', 'opRattle', 'opStamp']) { for (let i = 0; i < 4; i++) m2.update(DT, map, {}); const A = m2.play(n); for (let i = 0; i < 300; i++) { m2.update(DT, map, {}); const s = m2.rigState({ frame: true }); if (Object.keys(s).some(k => /^hand|^foot/.test(k))) ok = false; } if (!A || m2.doing) ok = false; } return ok; })());
}

console.log('11. placed otherwise');
{
  for (const [name, fo, from] of [['turned to face east', { facing: 0 }, [1, 0]], ['turned to face north-west', { facing: -2.2 }, [Math.cos(-2.2), Math.sin(-2.2)]]]) for (const id of ['drawers', 'crank', 'switch']) {
    const map = ground(), th = map.fixture(id, 300, 250, 0, fo), m = body({}, [th.x + from[0] * 30, th.y + from[1] * 30]), rig = new E.Humanoid({ weapon: null, seed: 3 }); let off = 0, on = 0;
    for (let i = 0; i < 160; i++) { th.update(DT); m.update(DT, map, { move: i < 120 ? [-from[0], -from[1]] : [0, 0] }); rig.update(DT, m.rigState({ frame: true })); }
    const took = m.operate(th); for (let i = 0; i < 400 && (m.operating || i === 0); i++) { th.update(DT); m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); for (const c of rig.contacts) if (c.w >= 1) { on++; off = Math.max(off, c.off); } }
    check(`${id}, ${name}: worked from before it, wherever that is, his hand on it`, took && on > 10 && off < .3 && th.at > 0, `${on} steps on it, ${f2(off)} from it at the most`);
  }
  { const map = ground(), a = map.fixture('crank', 200, 200, 0, {}), b = map.fixture('crank', 400, 200, 0, { flip: true }), big = map.fixture('button', 300, 300, 0, { scale: 2 });
    check('flipped, the crank\'s handle is at its other end; twice the size, the button\'s top is twice as high', a.x - 200 > 8 && 400 - b.x > 8 && near(big._at({ o: { plan: { e: 'opPress' } } }, 0)[2], 28.8, .01), `${f1(a.x - 200)} east of its middle, ${f1(400 - b.x)} west; the hand ${f1(big._at({ o: { plan: { e: 'opPress' } } }, 0)[2])} high`);
    const m = body({}, [b.x, 240]), rig = new E.Humanoid({ weapon: null, seed: 3 }); for (let i = 0; i < 190; i++) { b.update(DT); m.update(DT, map, { move: i < 150 ? [0, -1] : [0, 0] }); rig.update(DT, m.rigState({ frame: true })); }
    const took = m.operate(b); let off = 0, on = 0; for (let i = 0; i < 400 && (m.operating || i === 0); i++) { b.update(DT); m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); for (const c of rig.contacts) if (c.w >= 1) { on++; off = Math.max(off, c.off); } }
    check('and the flipped crank is wound all the same', took && on > 60 && off < .3 && near(b.at, 1 / 3, 1e-9), `${on} steps, ${f2(off)} off`); }
  for (const [name, fo, from] of [['plain', {}], ['flipped', { flip: true }], ['turned, from its side', { facing: 2.5 }, 2.5 + PI / 2], ['flipped and turned, from behind it', { facing: -1, flip: true }, -1 + PI]]) {
    const S = stage('valve', fo, {}, from), { th, m } = S; m.operate(th); let ok = 0, n = 0;
    through(S, S => { if (m.doing && m.doing.beat === 'reach' && m.doing.t > .1) { const L = held(S, 'handL'), R = held(S, 'handR'); if (L && R) { n++; if (E.nearHand(m, [R.x, R.y]) === 1 && E.nearHand(m, [L.x, L.y]) === -1) ok++; } } });
    check(`a valve, ${name}: his right hand takes its rim to his right and his left to his left`, n > 5 && ok === n && th.at === 1, `${ok} of ${n} steps`);
  }
}

console.log('12. random input among the seven, with hits');
{
  const run = seed => {
    const map = ground(), F = IDS.map((id, i) => map.fixture(id, 120 + (i % 4) * 110, 180 + Math.floor(i / 4) * 130, 0, { facing: (i * 1.7) % 6.28, latch: i === 6 })), M = [body({}, [140, 250]), body({ analog: true, lively: true }, [360, 250])], rigs = M.map(() => new E.Humanoid({ seed: 7 })), out = [];
    let s = seed, c = [{}, {}], bad = 0, wrong = 0, took = 0, offWay = 0, worked = 0, refused = 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 30000; i++) {
      for (const f of F) { f.update(DT, M); if (!(f.at >= 0 && f.at <= 1) || !(f.to >= 0 && f.to <= 1)) offWay++; if (f.worked) worked++; if (f.refused) refused++; }
      M.forEach((m, k) => {
        if (i % 90 === 0) { const g = rnd() * 6.283; c[k] = { move: rnd() < .45 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .2, jumpPressed: rnd() < .05, jump: rnd() < .5 }; } else c[k].jumpPressed = false;
        const r1 = rnd(), r2 = rnd();
        if (r1 < .03) { const f = F[Math.floor(r2 * 7)]; if (!m.operating && r2 * 7 % 1 < .8 && m.onGround && !(m.stun > 0) && !m.downed && !m.action) { const a = (f.solid.o.facing === undefined ? PI / 2 : f.solid.o.facing) + (rnd() - .5), d = f.way === 'stamp' ? 11 : 9 + rnd() * 3; m.x = f.x + Math.cos(a) * d; m.y = f.y + Math.sin(a) * d; m.z = 0; m.vx = m.vy = 0; m.riding = null; } if (m.operate(f, { key: rnd() < .5 })) took++; }   // (the game brings it to the thing, as a walk would)
        if (r1 > .9985) m.knock({ x: m.x + 10, y: m.y }); if (m.inHazard) m.respawn();
        m.update(DT, map, c[k]); const rs = m.rigState({ frame: true }); rigs[k].update(DT, rs);
        if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rigs[k].J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
        if (m.operating && m.operating.user !== m) wrong++;
      });
      for (const f of F) if (f.user && f.user.operating !== f) wrong++;
      if (M[0].operating && M[0].operating === M[1].operating) wrong++;
      if (i % 300 === 0) out.push(M[0].x.toFixed(6), M[0].y.toFixed(6), M[1].x.toFixed(6), ...F.map(f => f.at.toFixed(6)));
    }
    return { bad, wrong, took, offWay, worked, refused, sig: out.join(','), on: F.map(f => +f.on).join('') };
  };
  const a = run(4), b = run(4), c = run(58);
  check('every number stays a number, the figures\' joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('a thing has the user that works it and no other, and no two bodies one thing', a.wrong === 0 && c.wrong === 0, `${a.wrong}, ${c.wrong}`);
  check('no part ever leaves its way', a.offWay === 0 && c.offWay === 0);
  check('and they did work them: hundreds of times, some of them refused', a.took > 200 && c.took > 200 && a.worked > 150 && a.refused > 5, `${a.took} and ${c.took} taken; ${a.worked} worked, ${a.refused} refused`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

console.log('13. taken on the move');
{
  /** a body that comes at a thing from 90 off, from that side of its front, and works it as soon as it may, its button held from then on: how far off it was taken and stood, its hand at the most from the thing, and the turns */
  const come = (id, off, pace, analog, o = {}) => {
    const map = ground(), th = map.fixture(id, 300, 300, 0, o), a = PI / 2 + off, m = body({ analog, facing: a + PI }, [th.x + Math.cos(a) * 90, th.y + Math.sin(a) * 90]), rig = new E.Humanoid({ weapon: null, seed: 3 }), key = KEY(id), R = { d: 0, v: 0, off: 0, turns: 0, on: 0 }; let last = null;
    for (let i = 0; i < 900; i++) {
      th.update(DT); const x = th.x - m.x, y = th.y - m.y, l = Math.hypot(x, y) || 1, k = Math.min(1, pace); m.update(DT, map, R.d ? {} : { move: [x / l * k, y / l * k], sprint: pace > 1 }); rig.update(DT, m.rigState({ frame: true }));
      if (!R.d) { if (m.operate(th, key)) { R.d = Math.hypot(th.x - m.x, th.y - m.y); R.v = Math.hypot(m.vx, m.vy); } } else if (m.operating && th.hub) m.operate(th);
      if (m.doing && m.doing !== last) { last = m.doing; R.turns++; } if (m.operating && m.doing && m.doing.beat === WORK[id]) for (const c of rig.contacts) if (c.w >= 1) { R.on++; R.off = Math.max(R.off, c.off); }
      R.still = Math.hypot(th.x - m.x, th.y - m.y); if (R.d && !m.operating) break;
    }
    return Object.assign(R, { th, m });
  };
  const PACES = [.5, 1, 2], every = (id, sides) => sides.flatMap(a => PACES.flatMap(p => [false, true].map(an => come(id, a, p, an))));
  const C = every('crank', [0, .8, -.8]), far = Math.max(...C.map(r => r.d)), short = C.filter(r => r.th.at !== 1 || r.turns !== 3);
  check('a crank taken on the move, the button held: wound round after round to its end, as from a stand', short.length === 0 && far > 24, `${short.length} of ${C.length} stopped short${short.length ? ` (at ${f2(short[0].th.at)}, after ${short[0].turns})` : ''}; taken from up to ${f1(far)} off`);
  for (const [id, sides] of [['crank', [0, .8, -.8]], ['valve', [0, 1.6, 3.1]], ['drawers', [0, .7, -.7]], ['lock', [0, .7, -.7]]]) {
    const Q = id === 'crank' ? C : every(id, sides), off = Math.max(...Q.map(r => r.off)), st = Math.max(...Q.filter(r => r.th.way !== 'pull').map(r => r.still), 0);   // (a drawer comes out to him)
    check(`${id}: he comes on to it as he reaches, and his hand is on it from the beat its work begins`, off < 1.5 && Q.every(r => r.on > 10 && r.th.at === 1) && st < 14.05, `at the most ${f2(off)} from it, of ${Q.length}; taken from up to ${f1(Math.max(...Q.map(r => r.d)))}`);
  }
  const W = every('crank', [PI / 2]); check('from a crank\'s far side, its posts between him and its handle, he is not taken: he could not work it there', W.every(r => r.d === 0 && r.th.at === 0), W.map(r => f1(r.d)).join(', '));
  // run past one, taken as he is before it, so fast that he slides on out of its reach: he turns back to it
  const past = id => { const map = ground(), th = map.fixture(id, 300, 300, 0, {}), m = body({ analog: true, facing: 0 }, [220, 316]), rig = new E.Humanoid({ weapon: null, seed: 3 }); let took = false, off = 0, on = 0; for (let i = 0; i < 300; i++) { th.update(DT); m.update(DT, map, took ? {} : { move: [1, 0], sprint: true }); rig.update(DT, m.rigState({ frame: true })); if (!took && m.x > 297) took = m.operate(th, KEY(id)); if (m.operating && m.doing && m.doing.beat === WORK[id]) for (const c of rig.contacts) if (c.w >= 1) { on++; off = Math.max(off, c.off); } } return { took, off, on }; }, Z = ['drawers', 'lock'].map(past);
  check('at a sprint past the drawers and the lock he does not slide on out of their reach, his hand in the air', Z.every(q => q.took && q.on > 5 && q.off < 1.5), Z.map(q => f2(q.off)).join(', '));
  // run past one that is further to the side than he reaches from a stand: his speed is along it, not toward it
  const by = (id, out) => { const map = ground(), th = map.fixture(id, 300, 300, 0, {}), m = body({ facing: 0 }, [220, 300 + out]); let n = 0, fast = 0; for (let i = 0; i < 180; i++) { th.update(DT); m.update(DT, map, { move: [1, 0], sprint: true }); if (th.within(m)) n++; if (Math.abs(m.x - 300) < 15) fast = Math.hypot(m.vx, m.vy); } return { id, n, fast, past: m.x > 340 }; }, B = [['drawers', 30], ['lock', 30], ['valve', 26], ['crank', 24]].map(q => by(...q));
  check('at a sprint past one that is out of his reach to the side he is not taken, for all his speed', B.every(q => q.n === 0 && q.past && q.fast > 100), B.map(q => `${q.id} ${q.n}`).join(', ') + ` steps in reach, at ${f1(Math.min(...B.map(q => q.fast)))} a second`);
  const S = stage('crank', {}, { analog: true }), p = [S.m.x, S.m.y]; S.m.operate(S.th); through(S); check('from a stand he does not move for it, as before', Math.hypot(S.m.x - p[0], S.m.y - p[1]) < .01 && S.th.at > 0);
  // a roof with a street one cell wide across it, the thing on its far side: run at, the stick let go as he is taken, or where he would stop of himself
  const street = (id, run, analog, k) => { const map = new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => (r === 10 ? '.' : '#').repeat(40)), legend: { '#': 1 }, types: { 1: { h: 40 } } }), th = map.fixture(id, 320, 152, 40, {}), m = body({ z: 40, run, analog, facing: -PI / 2 }, [320, 260 - k]); m.groundZ = 40; let took = false; for (let i = 0; i < 400; i++) { th.update(DT); if (!took) took = m.operate(th, KEY(id)); m.update(DT, map, { move: !took && m.y > 187 ? [0, -1] : [0, 0] }); } return took && m.z < 39; };
  let fell = 0, n = 0; for (const id of ['valve', 'crank', 'drawers', 'lock']) for (const run of [72, 120]) for (const analog of [false, true]) for (let k = 0; k < 4; k++) { n++; if (street(id, run, analog, k * 2)) fell++; } check('run at across a street between two roofs, none takes him over the edge', fell === 0, `he fell in ${fell} of ${n}`);
}

console.log(warns.length > 1 ? `\n(${warns.length} warnings: ${warns.slice(0, 3).join(' | ').slice(0, 300)})` : '');
if (problems.length) { console.log(`\nmover-operate: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-operate: all checks pass');
