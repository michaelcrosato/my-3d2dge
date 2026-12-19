// The chains, audited (engine/my-3d2dge.js: E.Mover; the plan's rule of feel 3, "keep momentum until something spends
// it": run feeds jump, jump feeds dive, dive feeds slide, slide feeds roll, roll feeds run). Each chain is run with no
// browser, at the engine's own 120 steps a second, and the ground the body covers is measured on the step before each
// join and on the steps after it: a change of move never spends speed. With them, the two rules the audit added:
// rollOn (section 19o: the roll a landing is rolled out of keeps its speed) and swingDive (section 19p: flung off a
// rope it flies as a dive).
//   1. the flat chain: run, jump, dive, slide, roll out, run, at a sprint, a run and half a stick, east, west and on a
//      slant: at every join it goes on no slower than it came
//   2. the courtyard: sprint, jump, land, dive off the ground, slide, roll out, sprint; three jumps in a row; a long jump
//   3. the hill: sprint, slide down it, jump off it, land, run; slid to its foot, it is up and running
//   4. a drop rolled out of, asked for nothing: the roll is the action it was (begun faster than it landed, ended at
//      rest), and a body with rollOn: false is the same body, step for step
//   5. rollOn: the roll begins at the speed it landed with, keeps it with the stick held and is running as it ends;
//      let go or held another way it slows to a stand by its end; the stick bends its way a little; rollTime
//   6. rollOn, the rest: the rig's words are the roll's; hits miss in its middle and land at its end; a jump pressed in
//      its last moments jumps as it comes up; a wall stops it, or it rolls on along one; off an edge it falls on with its
//      speed; a low ceiling has it as low as its crouch; no stumble begins in it; a dodge is the roll it was; the same
//      at 120 and 240 steps a second; and a body with no landBySpeed rolls on too
//   7. a rope's release: flung with the speed it had, and landed with it; asked for nothing, it has no word of a dive
//   8. swingDive: the rig's state says dive, the way its flight goes, until its feet come under it; it faces the way it
//      flies; its flight is what it was, step for step; under swingDiveAt it is a fall; a slam and dive() take it
//   9. swingDive into the water (plunge): steep it goes in as a dive and keeps its way, flat it is a belly flop
//  10. random input: every number a number, rolling only on its feet and in no other state, the same run twice
// Usage: node tools/moves/chain.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f0 = v => (+v).toFixed(0), f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const W = 240, rowsOf = fn => Array.from({ length: 60 }, (_, r) => Array.from({ length: W }, (_, c) => fn(c, r) || '.').join(''));
const TYPES = { 1: { h: 70 }, 2: { h: 96 }, 3: { h: 96, h0: 64, slope: 'w' }, 4: { h: 64, h0: 32, slope: 'w' }, 5: { h: 32, slope: 'w' }, 6: { h: 48 }, 7: { h: 30 } };
const LEGEND = { T: 1, P: 2, a: 3, b: 4, c: 5, '#': 6, s: 7, '~': { floor: 'water', block: true } };
const mapOf = (fn, o) => new E.TileMap(Object.assign({ rows: rowsOf(fn), legend: LEGEND, types: TYPES }, o));
const FLAT = mapOf(() => '.'), TOP = mapOf(c => c < 40 ? 'T' : '.'), HILL = mapOf(c => c < 20 ? 'P' : c === 20 ? 'a' : c === 21 ? 'b' : c === 22 ? 'c' : '.');
// the playground's newest body (93-playground.js), but for its ledge catch, which a run off a top would take
const YARD = { r: 5, vault: 16, acrobatics: true, grab: true, lively: true, hitSides: true, shove: true, staminaMax: 100, analog: true, crawl: true, cut: .45, bonk: true, airSteer: true, landBySpeed: true, twirlSpin: true, walkOff: true, hillSlide: true, traction: true, brace: true, gripSlip: true, kickOff: true, plunge: true, stumble: true, hotGround: true, breakfall: true, riseRunning: true };
const ROLL = Object.assign({}, YARD, { rollOn: true });
const label = m => m.action ? 'act:' + m.action.name : m.rolling > 0 ? 'roll' : m.sliding ? 'hill' : m.stumbling > 0 ? 'stumble' : m.bonking ? 'bonk' : m.swinging ? 'swing' : m.trick ? m.trick : m._sgFl && !m.onGround ? 'flung' : m.onGround ? 'ground' : 'air';
const EAST = [1, 0], NONE = [0, 0], held = (m, c) => { if (!m.onGround) c.jump = true; return c; };
/** run a script: each step's label, the ground it covered (units a second), its own speed and its rig state; and the
 *  joins: where the label changes, how it went the step before, the step of the join, and at the least in the .2 s on */
function trace(o, script, { steps = 800, map = FLAT, at = [1600, 480], dt = DT, each } = {}) {
  const m = new E.Mover(Object.assign({ x: at[0], y: at[1] }, o)); if (at[2]) m.z = at[2];
  const st = { phase: 0, n: 0 }, rec = [], joins = [];
  for (let i = 0; i < steps; i++) {
    const x0 = m.x, y0 = m.y, c = script(i, m, st) || {}; m.update(dt, map, c);
    const r = { i, l: label(m), v: Math.hypot(m.x - x0, m.y - y0) / dt, own: Math.hypot(m.vx, m.vy), x: m.x, y: m.y, z: m.z, rs: m.rigState(), rolling: m.rolling || 0 };
    rec.push(r); if (each) each(r, m, c);
  }
  for (let i = 1; i < rec.length; i++) if (rec[i].l !== rec[i - 1].l) joins.push({ i, from: rec[i - 1].l, to: rec[i].l, before: rec[i - 1].v, first: rec[i].v, low: Math.min(...rec.slice(i, i + Math.round(.2 / dt)).map(r => r.v)) });
  return { m, rec, joins, end: rec[rec.length - 1].v, say: () => joins.map(j => `${j.from} > ${j.to} ${f0(j.before)}/${f0(j.first)}/${f0(j.low)}`).join(', ') };
}
const join = (R, from, to) => R.joins.find(j => j.from === from && j.to === to);
const kept = (j, e = .51) => !!j && j.first >= j.before - e;   // (half a unit: the ground covered in a step that lands part way through it)
// the flat chain's script: a jump on step 180, a dive as it tops out, twelve steps of the slide, a jump out of it
const flat = (move, sprint) => (i, m, st) => { const c = { move, sprint }; if (i === 180) { c.jumpPressed = true; st.phase = 1; } if (st.phase === 1 && !m.onGround && m.vz < 20) { c.divePressed = true; st.phase = 2; } if (st.phase === 2 && m.trick === 'slide' && ++st.n === 12) { c.jumpPressed = true; st.phase = 3; } return held(m, c); };

console.log('1. the flat chain: run, jump, dive, slide, roll out, run');
{
  const top = { sprint: 125, run: 85, 'half a stick': 39 };
  for (const [nm, mv, spr, asks] of [['a sprint east', [1, 0], true, 125], ['a run east', [1, 0], false, 85], ['half a stick east', [.5, 0], false, 0], ['a sprint west', [-1, 0], true, 125], ['a sprint on a slant', [.6, -.8], true, 125], ['a run south', [0, 1], false, 85]]) {
    const R = trace(YARD, flat(mv, spr), { steps: 620, at: [1600, mv[1] < 0 ? 880 : 300] });
    const a = join(R, 'ground', 'air'), b = join(R, 'air', 'dive'), c = join(R, 'dive', 'slide'), d = join(R, 'slide', 'rollout'), e = join(R, 'rollout', 'ground');
    const ask = asks || R.rec[179].v;   // (what the stick asks for: its speed before the jump)
    const ok = kept(a) && kept(b) && b.first >= 135 && kept(c) && kept(d) && kept(e) && e.low >= Math.min(e.before, ask) - .51 && a.low >= a.before - .51 && d.low >= d.before - .51 && near(R.end, ask, 1);
    check(`${nm}: at every join it goes on no slower than it came`, ok, `the step before / the join's own / the least in the .2 s after: ${R.say()}; it ends at ${f0(R.end)}`);
  }
  const R = trace(YARD, flat(EAST, true), { steps: 620 }), c = join(R, 'dive', 'slide'), sl = R.rec.filter(r => r.l === 'slide');
  check('the slide is what spends speed, at its grip, and nothing else in the chain does', sl.length === 12 && near(sl[0].v - sl[11].v, 300 * 11 * DT, .2) && R.rec.slice(180, c.i).every((r, k, A) => !k || r.v >= A[k - 1].v - 1e-6), `${f1(sl[0].v)} to ${f1(sl[11].v)} over its twelve steps (slideGrip: 300 a second, each second)`);
  const plain = trace({ acrobatics: true }, flat(EAST, true), { steps: 620 }), pa = join(plain, 'air', 'dive'), pe = join(plain, 'rollout', 'ground');
  check('a body asked for nothing but its tricks slows to a run in the air, as ever (airSteer is what keeps a sprint\'s speed there)', near(pa.before, 85, .1) && near(pe.before, 85, .1), `into the dive at ${f0(pa.before)}, out of the roll at ${f0(pe.before)}`);
}

console.log('2. the courtyard');
{
  const R = trace(YARD, (i, m, st) => {
    const c = { move: EAST, sprint: true };
    if (i === 180) { c.jumpPressed = true; st.phase = 1; }
    if (st.phase === 1 && m.onGround && i > 190) { st.phase = 2; st.n = 0; }
    if (st.phase === 2 && ++st.n === 30) { c.divePressed = true; st.phase = 3; st.n = 0; }
    if (st.phase === 3 && m.trick === 'slide' && ++st.n === 12) { c.jumpPressed = true; st.phase = 4; }
    return held(m, c);
  }, { at: [200, 480] });
  const names = ['ground>air', 'air>ground', 'ground>dive', 'dive>slide', 'slide>rollout', 'rollout>ground'];
  check('sprint, jump, land, dive off the ground, slide, roll out, sprint: six joins, each kept', R.joins.length === 6 && R.joins.every((j, k) => j.from + '>' + j.to === names[k] && kept(j)) && near(R.joins[1].low, 125, .1) && near(R.end, 125, .1), R.say());
  const T = trace(YARD, (i, m, st) => { const c = { move: EAST, sprint: true }; if (i === 180 || (m.onGround && i > 180 && st.n < 2 && m.landed && ++st.n)) c.jumpPressed = true; return held(m, c); }, { at: [200, 480], steps: 600 });
  const tj = T.joins.filter(j => j.to !== 'stumble' && j.from !== 'stumble'), last = join(T, 'triple', 'stumble');
  check('three jumps in a row keep a sprint\'s speed from one to the next; the third lands hard and stumbles on (a hard landing spends speed, and it comes back)', tj.length === 5 && tj.every(j => kept(j) && near(j.first, 125, .1)) && !!last && last.low < 100 && near(T.end, 125, .1), T.say());
  const L = trace(YARD, (i, m) => { const c = { move: EAST, sprint: true }; if (i === 180 || i === 181) c.crouch = true; if (i === 182) c.jumpPressed = true; return held(m, c); }, { at: [200, 480], steps: 500 }), lj = join(L, 'long', 'ground');
  check('a long jump lands with its speed, and the ground takes only what is over a sprint\'s', !!lj && kept(lj) && lj.before > 150 && near(lj.low, 125, .1), L.say());
}

console.log('3. the hill');
{
  const R = trace(YARD, (i, m, st) => { const c = { move: EAST, sprint: true }; if (m.sliding && st.phase === 0 && ++st.n === 10) { c.jumpPressed = true; st.phase = 1; } return held(m, c); }, { map: HILL, at: [200, 480, 96], steps: 520 });
  const a = join(R, 'ground', 'hill'), b = join(R, 'hill', 'air'), c = join(R, 'air', 'ground');
  check('sprint, slide down the hill, jump off it, land, run: each join kept; the ground takes only what is over a sprint\'s', kept(a) && kept(b) && b.before > 140 && kept(c) && near(c.low, 125, .1), R.say());
  const F = trace(YARD, () => ({ move: EAST, sprint: true }), { map: HILL, at: [200, 480, 96], steps: 520 }), out = join(F, 'hill', 'ground');
  check('slid to its foot with the stick held, it is up and running at the speed it has', !!out && kept(out) && out.first > 80 && near(F.end, 125, .1), F.say());
}

// a sprint or a run off the top of 70, the stick as `after` says once the roll has begun
const drop = (o, after, { sprint = true, dt = DT, steps = 420, map = TOP, each } = {}) => trace(o, (i, m, st) => { if (st.r || m.action || m.rolling > 0) st.r = (st.r || 0) + 1; const c = st.r && after ? after(st.r, m) : { move: EAST, sprint }; return c; }, { map, at: [540, 480, 70], steps: Math.round(steps * DT / dt), dt, each });
const rollOf = R => { const a = R.rec.findIndex(r => r.l === 'roll' || r.l === 'act:roll'), b = R.rec.findIndex((r, i) => i > a && r.l !== R.rec[a].l); return { a, b, steps: R.rec.slice(a, b), before: R.rec[a - 1], after: R.rec[b] }; };

console.log('4. a drop rolled out of, asked for nothing');
{
  const R = drop(YARD), Q = rollOf(R), flat0 = new E.Mover({});
  check('it is the roll it was: the action, begun faster than the body landed and ended at rest; with the stick held it comes up at two thirds of a run', R.rec[Q.a].l === 'act:roll' && near(Q.before.v, 125, .1) && Q.steps[1].v > 150 && Q.steps[Q.steps.length - 1].v < 2 && Q.after.v > 50 && Q.after.v < 65, `landing at ${f0(Q.before.v)}, it rolls at ${f0(Q.steps[1].v)}, then ${f1(Q.steps[Q.steps.length - 1].v)} on its last step, and runs on at ${f0(Q.after.v)}`);
  check('a body has no word of rolling on, and no option of it', R.rec.every(r => r.rolling === 0) && flat0.rolling === undefined && flat0.rollOn === undefined && flat0.swingDive === undefined);
  const off = drop(Object.assign({}, YARD, { rollOn: false, swingDive: false }));
  check('rollOn: false and swingDive: false are the same body, step for step', off.rec.every((r, i) => r.x === R.rec[i].x && r.y === R.rec[i].y && r.z === R.rec[i].z && r.l === R.rec[i].l));
}

console.log('5. rollOn: the roll keeps the speed it came down with');
{
  const R = drop(ROLL), Q = rollOf(R);
  check('at a sprint it begins at the speed it landed with, keeps it, and is running at it as the roll ends', R.rec[Q.a].l === 'roll' && near(Q.before.v, 125, .1) && Q.steps.every(r => near(r.v, 125, .6)) && near(Q.after.v, 125, .1) && Q.after.l === 'ground' && R.rec.slice(Q.b).every(r => near(r.v, 125, .1)), `landing at ${f0(Q.before.v)}, rolling at ${f0(Math.min(...Q.steps.map(r => r.v)))} to ${f0(Math.max(...Q.steps.map(r => r.v)))}, then running at ${f0(Q.after.v)}`);
  check('it lasts rollTime: .48 of a second', Q.steps.length >= 57 && Q.steps.length <= 58, `${Q.steps.length} steps`);
  const run = drop(ROLL, null, { sprint: false }), Qr = rollOf(run);
  check('at a run the same: 85 through it and after it', Qr.steps.every(r => near(r.v, 85, .6)) && near(Qr.after.v, 85, .1));
  const go = drop(ROLL, () => ({ move: NONE })), Qg = rollOf(go), vs = Qg.steps.map(r => r.v);
  check('the stick let go, it slows as it rolls and comes up standing', vs.every((v, k) => !k || v <= vs[k - 1] + .6) && near(vs[Math.round(vs.length / 2)], 62, 4) && vs[vs.length - 1] < 4 && Qg.after.v < 1 && near(go.end, 0, .01), `${f0(vs[0])}, ${f0(vs[Math.round(vs.length / 2)])} half way, ${f1(vs[vs.length - 1])} on its last step; standing after`);
  const back = drop(ROLL, () => ({ move: [-1, 0], sprint: true })), Qb = rollOf(back);
  check('held the other way it slows the same, and never turns back in the roll', Qb.steps.every((r, k) => r.x >= (k ? Qb.steps[k - 1].x : 0) - 1e-9) && Qb.steps[Qb.steps.length - 1].v < 4);
  const half = drop(ROLL, n => n <= 29 ? { move: NONE } : { move: EAST, sprint: true }), Qh = rollOf(half), hv = Qh.steps.map(r => r.v), low = Math.min(...hv);
  check('let go for its first half and held again, it slows and then gathers what it had, no more', low < 70 && low > 55 && near(hv[hv.length - 1], 125, .6) && hv.every(v => v <= 125.6), `down to ${f0(low)}, back to ${f0(hv[hv.length - 1])}`);
  const bend = drop(ROLL, () => ({ move: [.7, .7], sprint: true })), Qn = rollOf(bend), turned = Math.atan2(Qn.after.y - Qn.steps[0].y, Qn.after.x - Qn.steps[0].x), way = Qn.steps.map(r => r.rs.facing);
  check('the stick held to one side bends its way a little: rollTurn, 1 radian a second', near(way[way.length - 1], .48, .03) && turned > .1 && turned < .4 && Qn.steps.every(r => near(r.v, 125, .6)), `it faces ${f2(way[way.length - 1])} radians round by its end, the stick at ${f2(Math.PI / 4)}`);
  const quick = rollOf(drop(Object.assign({}, ROLL, { rollTime: .24, rollTurn: 0 }), () => ({ move: [.7, .7], sprint: true })));
  check('rollTime and rollTurn are the body\'s to set: half as long, and not bent at all', quick.steps.length >= 28 && quick.steps.length <= 29 && quick.steps.every(r => r.rs.facing === 0));
}

console.log('6. rollOn: the rest of it');
{
  const R = drop(ROLL), Q = rollOf(R), fl = Q.steps.map(r => r.rs.flip);
  check('the rig\'s words are the roll\'s: flip from 0 to 1, and crouch; with the speed it has, on the ground', fl.every((v, k) => v > 0 && v < 1 && (!k || v > fl[k - 1])) && fl[0] < .03 && fl[fl.length - 1] > .97 && Q.steps.every(r => r.rs.crouch === true && r.rs.air === false && near(Math.hypot(r.rs.vx, r.rs.vy), 125, .1) && r.rs.land === 0) && Q.after.rs.flip === undefined && Q.after.rs.crouch === false, `flip ${f2(fl[0])} to ${f2(fl[fl.length - 1])}`);
  check('rolling is how far through it is, and 0 before and after', Q.steps.every((r, k) => r.rolling > 0 && r.rolling < 1 && (!k || r.rolling > Q.steps[k - 1].rolling)) && Q.before.rolling === 0 && Q.after.rolling === 0);
  // hits: one thrown on a given step of the roll
  const hit = n => { let got = null; const H = drop(ROLL, (k, m) => { if (k === n) got = m.knock({ x: m.x + 20, y: m.y }); return { move: EAST, sprint: true }; }); return [got, H]; };
  const [mid, Hm] = hit(20), [late, Hl] = hit(45), [first] = hit(2);
  check('hits miss in its middle, as in the action\'s', mid === false && rollOf(Hm).steps.length >= 57);
  check('one at its end lands, and the roll is over: it is knocked; and one on its first steps', late === true && Hl.rec.some(r => r.rs.hurt) && rollOf(Hl).steps.length < 50 && first === true, `hit on its 45th step, it rolled ${rollOf(Hl).steps.length}`);
  // a jump pressed in the roll
  const jump = n => { const J = drop(ROLL, k => ({ move: EAST, sprint: true, jumpPressed: k === n, jump: true })), q = rollOf(J); return [q, J.rec.slice(q.b, q.b + 6).some(r => r.l === 'air'), J]; };
  const [qe, je] = jump(20), [ql, jl, Jl] = jump(52);
  check('a jump pressed early in it is not jumped; one pressed in its last moments is, as it comes up, with its speed', !je && qe.steps.length >= 57 && jl && near(Jl.rec[ql.b + 3].v, 125, .6));
  // walls
  const WALL = mapOf(c => c < 40 ? 'T' : c === 44 ? '#' : '.'), wl = drop(Object.assign({}, ROLL, { bonk: false }), null, { map: WALL, sprint: false }), Qw = rollOf(wl);
  check('a wall stops it at its face, and it is up standing against it', Qw.steps.some(r => r.v < 1) && wl.rec.every(r => r.x <= 44 * 16 - 5 + .01) && wl.rec[wl.rec.length - 1].x > 44 * 16 - 6, `the wall's face at ${44 * 16}; it ends at x ${f1(wl.rec[wl.rec.length - 1].x)}`);
  const bk = drop(ROLL, null, { map: WALL });
  check('rolled into one at a sprint\'s speed, a body with bonk is thrown back off it', bk.rec.some(r => r.l === 'bonk') && bk.rec.every(r => !(r.l === 'bonk' && r.rolling > 0)));
  const SLANT = mapOf((c, r) => c < 40 ? 'T' : r === 24 && c < 80 ? '#' : '.'), sl = trace(ROLL, (i, m, st) => ({ move: [.8, -.6], sprint: true }), { map: SLANT, at: [560, 505, 70], steps: 300 }), Qs = rollOf(sl), along = Qs.steps.filter(r => near(r.y, 25 * 16 + 5, .01));
  check('met at a slant it rolls on along the wall, with the speed left to it', along.length > 20 && along.slice(2).every(r => near(r.v, 100, 3) && Math.abs(r.rs.facing) < .02) && Qs.steps.length >= 57, `${along.length} steps along it at ${f0(along[along.length - 1] ? along[along.length - 1].v : 0)} (it met the wall at 125, four fifths of it along the wall)`);
  // an edge: a top to land on (30 high, six cells), then the floor
  const STEP = mapOf(c => c < 40 ? 'P' : c < 45 ? 's' : '.'), ed = trace(ROLL, () => ({ move: EAST, sprint: true }), { map: STEP, at: [560, 480, 96], steps: 300 }), offAt = ed.rec.findIndex((r, i) => i > 0 && ed.rec[i - 1].l === 'roll' && r.l !== 'roll');
  check('rolled off an edge it falls on with the speed it has', offAt > 0 && ed.rec[offAt - 1].x > 715 && ed.rec[offAt].l === 'air' && near(ed.rec[offAt].v, 125, .6) && ed.rec[offAt].rolling === 0 && ed.rec[offAt].rs.flip === undefined, offAt > 0 ? `off a shelf's end on step ${offAt}, at x ${f0(ed.rec[offAt].x)}, going ${f0(ed.rec[offAt].v)}` : ed.say());
  // a low ceiling (section 19h): a slab over the floor past the top
  E.SHAPES.chainSlab = { parts: [['box', 'oak', [0, 0, 0], [48, 96, 4]]] };   // (a slab 48 along its way, its underside where it is put)
  const cm = mapOf(c => c < 40 ? 'T' : '.'), hs = []; cm.solid('chainSlab', 736, 480, 24);
  const cl = drop(Object.assign({}, ROLL, { clearance: true }), null, { map: cm, each: (r, m) => { if (m.rolling > 0) hs.push(m.h); } });
  check('with clearance it is as low as its crouch while it rolls, and goes on under a ceiling that low', hs.length >= 57 && hs.slice(1).every(h => h === 20) && cl.rec.filter(r => r.l === 'roll' && r.x > 712 && r.x < 760).length > 15 && cl.rec.filter(r => r.l === 'roll').every(r => near(r.v, 125, .6)), `its height in the roll: ${hs[1]} (32 on its feet; the slab's underside at 24); under the slab on ${cl.rec.filter(r => r.l === 'roll' && r.x > 712 && r.x < 760).length} steps of it`);
  // a kerb at a sprint trips a running body (section 19d), not a rolling one
  const KERB = { 8: { h: 6 } }, km = new E.TileMap({ rows: rowsOf(c => c < 40 ? 'T' : c >= 44 && c < 50 ? 'k' : '.'), legend: Object.assign({ k: 8 }, LEGEND), types: Object.assign({}, TYPES, KERB) });
  const kb = drop(Object.assign({}, ROLL, { bonk: false }), null, { map: km });
  check('no stumble begins in it: a kerb met in the roll stops it', !kb.rec.some(r => r.l === 'stumble' && r.i < rollOf(kb).b));
  // a dodge is the action
  const dg = trace(ROLL, (i, m) => { if (i === 180) m.dodge(); return { move: EAST, sprint: true }; }, { at: [200, 480], steps: 300 });
  check('a dodge is the roll it was: the action', dg.rec[185].l === 'act:roll' && dg.rec.every(r => r.rolling === 0));
  // game time
  const a = drop(ROLL), b = drop(ROLL, null, { dt: 1 / 240 }), xa = rollOf(a), xb = rollOf(b), da = xa.after.x - xa.steps[0].x, db = xb.after.x - xb.steps[0].x;
  check('game time: at 240 steps a second it rolls as far in as long', near(da, db, 1.2) && near(xa.steps.length * DT, xb.steps.length / 240, .01), `${f1(da)} and ${f1(db)}`);
  // the three landings (no landBySpeed): a running jump is a fall of rollAt, and rolls on
  const three = trace({ rollOn: true, r: 5 }, (i, m) => ({ move: EAST, jumpPressed: i === 120 }), { at: [200, 480], steps: 360 }), Q3 = rollOf(three);
  check('a body with no landBySpeed rolls on too, out of every whole jump at a run, as it rolled', Q3.a > 0 && three.rec[Q3.a].l === 'roll' && Q3.steps.every(r => near(r.v, 85, .6)) && near(Q3.after.v, 85, .1), three.say());
}

// hung from a point, pumped, and let go on the upswing (press: an intent's key, or a number: release(up))
const swing = (o, { press = 'jumpPressed', pump = true, after = () => ({ move: EAST }), map = FLAT, at = [1600, 480, 90], steps = 700, from = 300, each } = {}) => trace(o, (i, m, st) => {
  if (i === 0) { m.onGround = false; m.swingFrom(at[0] + 60, at[1], at[2] + 70); }
  if (st.phase) return after(i - st.at, m);
  const c = { move: pump && m.swinging ? [Math.sign(m.vx) || 1, 0] : NONE };
  if (m.swinging && i > from && m.vx > 60 && m.x > at[0] + 75) { if (typeof press === 'number') m.release(press); else c[press] = true; st.phase = 1; st.at = i; }
  return c;
}, { map, at, steps, each });
const flightOf = R => { const a = R.rec.findIndex(r => r.l === 'flung'), b = R.rec.findIndex((r, i) => i > a && r.l !== 'flung'); return { a, b, steps: R.rec.slice(a, b) }; };
const DIVE = Object.assign({}, ROLL, { swingDive: true });

console.log('7. a rope\'s release');
{
  const R = swing(YARD), F = flightOf(R), sw = R.rec[F.a - 1], on = R.rec[F.b];
  check('let go with a jump press, it is flung with the speed it had, flies with it, and lands with it', F.a > 300 && sw.l === 'swing' && sw.v > 150 && near(F.steps[0].v, sw.v, 3) && F.steps.every(r => r.v >= F.steps[0].v - .01) && on.v >= F.steps[0].v - 6, `swinging at ${f0(sw.v)}, flung at ${f0(F.steps[0].v)}, landing at ${f0(F.steps[F.steps.length - 1].v)}, on the ground at ${f0(on.v)}`);
  check('asked for nothing, a flung body has no word of a dive', F.steps.every(r => r.rs.dive === undefined) && F.steps.length > 40);
}

console.log('8. swingDive: flung off a rope it flies as a dive');
{
  const P = swing(ROLL), R = swing(DIVE), Fp = flightOf(P), F = flightOf(R), said = F.steps.filter(r => r.rs.dive !== undefined), last = said[said.length - 1], gap = F.steps.length - 1 - F.steps.indexOf(last);
  check('the rig\'s state says dive from the step after it lets go, the way its flight goes: up at first, down by the end', said.length > 30 && F.steps[1].rs.dive > .3 && last.rs.dive < -.5 && said.every(r => near(r.rs.dive, Math.atan2(r.rs.vz, Math.hypot(r.rs.vx, r.rs.vy) + 1), 1e-9) && r.rs.crouch === false), `${f2(F.steps[1].rs.dive)} to ${f2(last.rs.dive)} radians above level, on ${said.length} of its ${F.steps.length} steps in the air`);
  check('the word ends swingDiveUp before it touches (.15 s), and its feet come under it: it lands as ever', gap >= 16 && gap <= 20 && F.steps.slice(-gap).every(r => r.rs.dive === undefined), `${gap} steps before the ground`);
  check('its flight is what it was, step for step, and so is its landing', R.rec.every((r, i) => r.x === P.rec[i].x && r.y === P.rec[i].y && r.z === P.rec[i].z) && R.rec[F.b].l === P.rec[Fp.b].l);
  const turn = swing(DIVE, { after: () => ({ move: [0, 1] }) }), plainTurn = swing(ROLL, { after: () => ({ move: [0, 1] }) }), Ft = flightOf(turn), Fq = flightOf(plainTurn);
  const off = Math.max(...Ft.steps.slice(8).map(r => Math.abs(r.rs.facing - Math.atan2(r.rs.vy, r.rs.vx))));
  check('it faces the way it flies, not the way the stick points (the stick still bends its flight)', off < .05 && Ft.steps[Ft.steps.length - 1].y > 480.5 && Math.abs(Fq.steps[30].rs.facing - Math.atan2(Fq.steps[30].rs.vy, Fq.steps[30].rs.vx)) > .5, `never more than ${f2(off)} radians off its flight; without swingDive ${f2(Math.abs(Fq.steps[30].rs.facing - Math.atan2(Fq.steps[30].rs.vy, Fq.steps[30].rs.vx)))} off it a quarter of a second on`);
  const brake = swing(DIVE, { after: () => ({ move: [-1, 0] }), at: [1600, 480, 190], from: 300 }), Fb = flightOf(brake), cut = Fb.steps.findIndex(r => r.own < 60);
  check('braked under swingDiveAt (60) it is a fall again', cut > 0 && Fb.steps.slice(0, cut).some(r => r.rs.dive !== undefined) && Fb.steps.slice(cut + 1).every(r => r.rs.dive === undefined), `under 60 from step ${cut} of its flight`);
  const fast = swing(Object.assign({}, DIVE, { swingDiveAt: 400 })), Ff = flightOf(fast);
  check('swingDiveAt is the body\'s to set: at 400 this release is no dive', Ff.steps.every(r => r.rs.dive === undefined));
  const up = swing(Object.assign({}, DIVE, { swingDiveUp: .3 })), Fu = flightOf(up), su = Fu.steps.filter(r => r.rs.dive !== undefined), gu = Fu.steps.length - 1 - Fu.steps.indexOf(su[su.length - 1]);
  check('and so is swingDiveUp: at .3 its feet come under it twice as soon', gu >= 34 && gu <= 38, `${gu} steps before the ground`);
  const rel = swing(DIVE, { press: 0 }), crouch = swing(DIVE, { press: 'crouch', after: () => ({ move: EAST }) });
  check('release() and a crouch press are dives too', flightOf(rel).steps.some(r => r.rs.dive !== undefined) && flightOf(crouch).steps.some(r => r.rs.dive !== undefined));
  let dove = null; const dv = swing(DIVE, { after: (n, m) => { if (n === 20) dove = m.dive(); return { move: EAST }; } }), k = dv.rec.findIndex(r => r.l === 'dive');
  check('dive() makes it the dive itself, which lands sliding', dove === true && k > 0 && dv.rec.some(r => r.l === 'slide') && dv.rec[k].rs.dive !== undefined);
  const slam = swing(DIVE, { after: n => ({ move: EAST, crouch: n >= 20 && n < 24 }) }), ks = slam.rec.findIndex(r => r.l === 'slam');
  check('a slam takes it: the word is the slam\'s from then', ks > 0 && slam.rec.slice(ks, ks + 30).every(r => r.rs.dive === undefined));
  let hitOn = -1; const kn = swing(DIVE, { after: (n, m) => { if (n === 20) { m.knock({ x: m.x + 20, y: m.y }); hitOn = n; } return { move: EAST }; } });
  check('knocked out of the air it is no dive', hitOn === 20 && kn.rec.filter(r => r.rs.hurt).length > 5 && kn.rec.filter(r => r.rs.hurt).every(r => r.rs.dive === undefined));
}

console.log('9. swingDive into the water');
{
  const POOL = mapOf(c => c >= 104 ? '~' : '.', { depth: { water: 48 } }), o = Object.assign({}, DIVE, { swim: true });
  const into = (oo, opt) => { let said = null, flop = false, dive = 0; const R = swing(oo, Object.assign({ map: POOL, each: (r, m) => { if (m.plunging && !said) said = m.plunging; if (m.flopped) flop = true; if (r.l === 'flung' && r.rs.dive !== undefined) dive++; } }, opt)); return { R, said, flop, dive, wet: R.rec.findIndex(r => R.m.swimming !== undefined && r.rs.swim) }; };
  const low = { at: [1600, 480, 40], press: 'crouch' }, flatIn = into(o, low), plain = into(Object.assign({}, o, { swingDive: false }), low);
  check('flung flat into the water it is a belly flop, where without swingDive it just went in', flatIn.said === 'flop' && flatIn.flop && plain.said !== 'flop' && !plain.flop, `with it: ${flatIn.said}; without: ${plain.said}`);
  const steep = into(o, { at: [1600, 480, 260], after: () => ({ move: NONE }) });
  check('from high up it meets the water steeply: a dive, which keeps its way', steep.said === 'dive' && !steep.flop, `it goes in as: ${steep.said}`);
  check('over the water the word lasts to the surface: its feet do not come under it', steep.dive > 20 && (() => { const F = flightOf(steep.R); return F.steps.slice(-6).every(r => r.rs.dive !== undefined); })(), `${steep.dive} steps of its flight`);
}

console.log('10. random input');
{
  const rows = rowsOf((c, r) => c >= 8 && c < 14 ? (r % 6 < 3 ? 'T' : 's') : c >= 30 && c < 34 ? 'T' : c === 50 && r % 7 < 4 ? '#' : c >= 60 && c < 66 ? '~' : c >= 80 && c < 83 ? 'P' : c === 83 ? 'a' : c === 84 ? 'b' : c === 85 ? 'c' : '.').slice(0, 24).map(r => r.slice(0, 100));
  const go = seed => {
    let s = seed, c = {}, bad = 0, wrong = 0, rolled = 0, dove = 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, out = [];
    const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES, depth: { water: 48 } }), m = new E.Mover(Object.assign({ x: 400, y: 200 }, DIVE, { swim: true, clearance: true, crouchSlide: true, ledge: true }));
    for (let i = 0; i < 12000; i++) {
      if (i % 30 === 0) { const a = Math.floor(rnd() * 8) * Math.PI / 4; c = { move: rnd() < .1 ? NONE : [Math.cos(a), Math.sin(a)], sprint: rnd() < .7, jumpPressed: rnd() < .3, jump: rnd() < .5, crouch: rnd() < .1 }; } else c = Object.assign({}, c, { jumpPressed: false });
      if (i % 401 === 0) { m.z += 70; m.onGround = false; }
      if (i % 907 === 0 && !m.swinging) m.swingFrom(m.x + 50, m.y, m.z + 90);
      if (m.swinging && rnd() < .01) m.release(rnd() < .5 ? 80 : 0);
      if (rnd() < .002) m.knock(rnd() * 6.283, rnd() < .4 ? { down: true } : {}); if (rnd() < .002) m.dodge(rnd() * 6.283); if (m.inHazard) m.respawn();
      m.update(DT, map, c); const rs = m.rigState();
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.h, m.rolling || 0].every(isFinite) || Object.values(rs).some(v => typeof v === 'number' && !isFinite(v))) bad++;
      if (m.rolling > 0) { rolled++; if (!m.onGround || m.action || m.swimming || m.stun > 0 || m.downed || m.bonking || m.trick || m.stumbling > 0 || m.hanging || m.swinging || !(m.rolling < 1) || rs.flip === undefined) wrong++; }
      if (rs.dive !== undefined && m.trick !== 'dive') { dove++; if (m.onGround || !m._sgFl || m.swimming || m.stun > 0 || m.downed || m.hanging || m.swinging || m.action) wrong++; }
      out.push(m.x, m.y, m.z, m.rolling || 0);
    }
    return { out, bad, wrong, rolled, dove };
  };
  let bad = 0, wrong = 0, rolled = 0, dove = 0, same = true;
  for (let seed = 1; seed <= 8; seed++) { const a = go(seed), b = go(seed); bad += a.bad; wrong += a.wrong; rolled += a.rolled; dove += a.dove; if (a.out.length !== b.out.length || a.out.some((v, i) => v !== b.out[i])) same = false; }
  check('every number is a number', bad === 0, `${8 * 12000} steps`);
  check('it rolls on only on its feet and in no other state, and says dive only flung in the air', wrong === 0 && rolled > 150 && dove > 500, `rolling on ${rolled} steps, a flung dive on ${dove}; out of place on ${wrong}`);
  check('the same run twice', same);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nchain: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nchain: all passed');
