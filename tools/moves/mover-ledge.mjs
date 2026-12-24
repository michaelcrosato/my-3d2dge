// The Mover's ledge suite (engine/my-3d2dge.js, section 17j: E.Mover's ledge, in the ground views): a body that
// catches the lip of a wall it falls just short of, each case scripted with no browser, at the engine's own 120 steps
// a second.
//   1. the catch: a run and a jump at a block from afar; caught on one step, it swings in under the lip and hangs
//      there, still, for as long as nothing is asked of it; the Mover as it comes (climb on) does the same
//   2. the windows: a top at its knees is scrambled onto, one in reach of its hands is hung from, one out of reach is
//      not caught; { mantle: false }; a body without ledge is what it was
//   3. a gap: a jump that falls short of the far side is caught and pulled up from, with no hurt; a long jump is
//      caught too
//   4. hanging: the stick toward the wall or a jump press pulls it up, one in the swing onto the lip too; the stick away
//      or a crouch press lets go; a crouch held from before does not; a jump press with the stick away kicks off; no
//      catch for a moment after
//   5. the shimmy: along the lip at shimmySpeed, round outer corners all the way round a block, as far off it as it hangs
//      whatever its size and however thin, into an inner corner and on; it stops where the lip steps up or down and at
//      the map's edge, both hands on the lip throughout
//   6. lowering: off each of a block's four edges at a walk it turns and hangs; the stick still held does not drop
//      it; a run does not lower, nor { lower: false }, nor a top too low to hang from; sneaking off an edge
//   7. what stops a catch: hands full, a slam, a dive, its back to the wall, a hit; a wall kick is what it was; a
//      climber takes the wall with the stick away; a glide into a lip is caught
//   8. hits, stamina, respawn, the map changed under its hands; what it does not do hanging: dodge, dive, pick up
//   9. a fall that is caught does not hurt, however far: what it falls after letting go counts from the hang
//  10. the figure: every joint a number; its hands at the lip, going hand over hand in a shimmy; drawn in every view;
//      an Input drives it as an intent does
//  11. random input on a map of many heights, with every option on and with ledge alone: no error, no number that
//      isn't one, hanging only from a lip that is there; the same seed gives the same run
// Usage: node tools/moves/mover-ledge.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load, ownViews } from '../engine-lib.mjs';

const warns = [], E = ownViews(load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 }, 6: { h: 220 }, 7: { h: 60 } };
const LEGEND = { '#': 1, a: 2, b: 3, T: 4, c: 5, d: 6, e: 7, '@': 'hero', '~': { floor: 'water', block: true } };
const blank = '..............';
const BLOCK = [blank, blank, '......###.....', '..@...###.....', '......###.....', blank, blank];   // a block 48 high, x 96 to 144, y 32 to 80; the hero at (40, 56)
const GAP = [blank, blank, 'TTTT....TTTT..', 'TTTT....TTTT..', 'TTTT....TTTT..', blank, blank];     // two tops 100 high, 64 apart
const ELL = [blank, '....###.......', '......#.......', '..@...#.......', '......#.......', blank, blank];      // an arm west off the top of a column: an inner corner
const STEPS = [blank, '......T.......', '......#.......', '..@...#.......', '......#.......', '......b.......', blank];   // the lip steps up to the north, down to the south
const EDGE = ['......#.......', '......#.......', '......#.......', '..@...#.......', '......#.......', '......#.......', '......#.......'];   // a wall from edge to edge of the map
const DROP = [blank, blank, 'dddd....###...', 'dddd....###...', 'dddd....###...', blank, blank];     // a top 220 high, a block 64 off it
const of = h => Object.assign({}, TYPES, { 1: { h } });   // the block, another height
const east = { move: [1, 0] }, west = { move: [-1, 0] }, north = { move: [0, -1] }, south = { move: [0, 1] }, still = {};
/** a run east and a jump at step n, the stick held `hold` more steps; then what `then` says */
const jumpAt = (then = () => still, n = 40, hold = 40) => i => i < n ? east : i === n ? { move: [1, 0], jumpPressed: true } : i < n + hold ? east : then(i);

/** run a script: go(i, hero, R) gives step i's intent (and may call the body's verbs); each(i, hero, rs, R) reads the
 *  step. R.log has every step. at: [x, y, z], where it stands at the start (else the map's '@') */
function sim({ rows = BLOCK, types = TYPES, o = {}, go, steps, each, at, view, rigged = true }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types }), sp = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 56 };
  const hero = new E.Mover(Object.assign({ x: sp.x, y: sp.y, r: 5, ledge: true }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  if (at) { hero.x = at[0]; hero.y = at[1]; hero.z = at[2]; hero.onGround = true; hero._peak = at[2]; }
  const R = { hero, rig, map, log: [], acts: [], nan: 0 };
  let act = null;
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(DT, map, c, view);
    const rs = hero.rigState(); if (rigged) rig.update(DT, rs);
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a) R.acts.push(a); act = a; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.stun, hero.facing].every(Number.isFinite)) R.nan++;
    if (rigged) for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++;
    const H = hero.hanging;
    R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, v: Math.hypot(hero.vx, hero.vy), vx: hero.vx, vy: hero.vy, vz: hero.vz, g: hero.onGround, hang: !!H, n: H ? H.nx + ',' + H.ny : '', top: H ? H.top : 0, caught: hero.caught, act: a, beat: hero.action ? hero.action.beat : null, wall: !!hero.wall, crouch: hero.crouch, trick: hero.trick || null, glide: hero.gliding, facing: hero.facing, fell: hero.fell, hurt: hero.hurt, stun: hero.stun, st: hero.stamina, rs });
    if (each) each(i, hero, rs, R);
  }
  return R;
}
const first = (R, f) => R.log.find(f), span = (R, f) => R.log.filter(f), last = R => R.log[R.log.length - 1];
const catches = R => span(R, l => l.caught), hung = R => span(R, l => l.hang);
const where = l => l ? `(${f1(l.x)}, ${f1(l.y)}, ${f1(l.z)})` : 'nowhere';
/** a drawing surface that keeps each rectangle it is given */
const pen = (extra = {}) => { const calls = []; return new Proxy(Object.assign({ globalAlpha: 1, fillStyle: '', _info: false, _cover: false, _c: null, fillRect(x, y, w, h) { calls.push({ x, y, w, h, c: this.fillStyle, a: this.globalAlpha }); } }, extra), { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : () => {}, set: (t, k, v) => { t[k] = v; return true; } }); };

console.log('\nMover ledges (engine/my-3d2dge.js, section 17j)\n');

// --- 1. the catch ---
{
  const R = sim({ o: { climb: false }, go: jumpAt(), steps: 600 }), L = R.log, c = catches(R), at = c[0], e = last(R);
  check('a jump that falls short of a top 48 high is caught: on one step, in the air, at the wall', c.length === 1 && at.hang && !L[at.i - 1].hang && !L[at.i - 1].g && at.x > 86 && at.x <= 91.01, at && `step ${at.i} at ${where(at)}`);
  check('hanging is the face it hangs from: the wall\'s own normal, its top, the way into it', !!at && at.n === '-1,0' && at.top === 48 && R.hero.hanging && near(R.hero.hanging.facing, 0) && R.hero.hanging.x === 96, at && `normal ${at.n}, top ${at.top}`);
  const settle = first(R, l => l.hang && near(l.z, 18) && near(l.x, 92)), swing = L.slice(at.i, settle ? settle.i + 1 : at.i + 1);
  check('it swings in under the lip: its feet 30 under the top, its middle 4 off the face, facing the wall', !!settle && settle.i - at.i < 30 && near(settle.y, 56) && near(settle.facing, 0), settle && `settled at ${where(settle)} ${settle.i - at.i} steps on`);
  check('the swing is one smooth move: no jump in it, and it does not rise', swing.every((l, k) => !k || (Math.hypot(l.x - swing[k - 1].x, l.y - swing[k - 1].y, l.z - swing[k - 1].z) < 3 && l.z <= swing[k - 1].z + 1e-9)), `${swing.length} steps`);
  check('there it stays, still, for as long as nothing is asked of it', L.slice(settle.i).every(l => l.hang && l.x === settle.x && l.y === settle.y && l.z === settle.z && l.v === 0 && l.vz === 0 && !l.g && !l.act && !l.wall) && e.i - settle.i > 480, `${e.i - settle.i} steps`);
  check('caught is true on that one step only, and it is not hurt and has not landed', c.length === 1 && L.every(l => !l.hurt && !l.fell));
  check('the rig is told it hangs: hang, the lip 30 over its feet, at rest', e.rs.hang === true && near(e.rs.hangZ, 30) && e.rs.air === false && e.rs.vx === 0 && e.rs.vz === 0 && e.rs.shimmy === 0 && near(e.rs.z, 18));
  const D = sim({ go: jumpAt(), steps: 300 }), dc = catches(D);
  check('the Mover as it comes (climb on) catches the same lip the same way', dc.length === 1 && dc[0].i === at.i && last(D).hang && near(last(D).z, 18) && near(last(D).x, 92), dc[0] && `step ${dc[0].i}`);
  check('no number that isn\'t one along the way', R.nan === 0 && D.nan === 0);
}

// --- 2. the windows ---
{
  const run = (h, o = {}, steps = 150) => { let got = false; return sim({ types: of(h), o: Object.assign({ climb: false }, o), go: (i, hero) => { got = got || !!hero.hanging || !!hero.action; return got ? still : jumpAt(() => east)(i); }, steps }); };   // (the stick held at the wall until it has a hold)
  const res = {}; for (const h of [36, 40, 44, 48, 56, 64, 68, 72, 84, 100]) { const R = run(h); res[h] = { R, hang: hung(R).length > 0, act: R.acts.join(','), end: last(R), c: catches(R).length }; }
  check('a top at its knees when it gets there (36, 40, 44) is scrambled straight onto: no hang', [36, 40, 44].every(h => !res[h].hang && res[h].act === 'climbUp' && res[h].c === 1), [36, 40, 44].map(h => `${h}: ${res[h].act || 'no action'}${res[h].hang ? ', hung' : ''}`).join('; '));
  const up = run(40, {}, 260);
  check('and it ends standing on the top', last(up).g && near(last(up).z, 40) && last(up).x > 96 && !last(up).act && !up.log.some(l => l.fell > 0), where(last(up)));
  check('a top in reach of its hands (48, 56, 64, 68) is hung from, its feet 30 under it', [48, 56, 64, 68].every(h => res[h].hang && res[h].c === 1 && res[h].act === '' && near(res[h].end.z, h - 30)), [48, 56, 64, 68].map(h => `${h}: ${res[h].hang ? 'hung' : 'not'}${res[h].act ? ', ' + res[h].act : ''}`).join('; '));
  check('a top out of reach (72, 84, 100) is not caught: it lands at the foot of the wall', [72, 84, 100].every(h => !res[h].hang && res[h].c === 0 && res[h].end.g && res[h].end.z === 0), [72, 84, 100].map(h => `${h}: ${res[h].hang ? 'hung' : 'not'}`).join('; '));
  const first48 = first(res[48].R, l => l.caught), first68 = first(res[68].R, l => l.caught);
  check('the catch comes with the lip 14 to 36 over its feet', [48, 56, 64, 68].every(h => { const l = first(res[h].R, q => q.caught), up = h - l.z; return up >= 14 && up <= 36.01; }), `48: ${f1(48 - first48.z)} over, 68: ${f1(68 - first68.z)} over`);
  const nm = run(40, { ledge: { mantle: false } }), nmc = first(nm, l => l.caught);
  check('{ mantle: false }: no scramble; it hangs from the 40 top on its way down', nm.acts.length === 0 && !!nmc && nm.log[nmc.i - 1].vz < 0 && last(nm).hang && near(last(nm).z, 10), nmc && `caught at height ${f1(nmc.z)}, falling`);
  const off = run(48, { ledge: false }), offLow = run(40, { ledge: false });
  check('a body without ledge is what it was: it lands at the foot of both', !hung(off).length && !catches(off).length && last(off).g && last(off).z === 0 && !offLow.acts.length && last(offLow).z === 0 && off.hero.hanging === null && off.hero.caught === false);
  // on a slant: the stick up to 60 degrees off the way into the wall still takes its lip
  const slant = deg => { const a = deg * Math.PI / 180, m = [Math.cos(a), Math.sin(a)]; let got = false; return sim({ at: [64, 56 - Math.tan(a) * 22, 0], o: { climb: false }, steps: 160, go: (i, hero) => { got = got || !!hero.hanging; return got ? still : i === 30 ? { move: m, jumpPressed: true } : { move: m }; } }); };
  const sl = [30, 45, 55, -45, -55].map(slant), wide2 = [62, 70, -70].map(slant);
  check('a run and a jump at the wall on a slant (30, 45, 55 degrees, either way) is caught square on its face', sl.every(R => catches(R).length === 1 && last(R).hang && last(R).n === '-1,0' && near(last(R).x, 92) && near(last(R).z, 18) && near(last(R).facing, 0)), sl.map(R => last(R).hang ? 'hung' : 'not').join(' '));
  check('steered mostly along the wall (62, 70 degrees) it is not: it slides on by', wide2.every(R => !hung(R).length && last(R).g && last(R).z === 0), wide2.map(R => last(R).hang ? 'hung' : 'not').join(' '));
  const short = run(30, { ledge: { mantle: false } }, 200);
  check('a lip with no room to hang under it (a top 30 high, the floor at its foot) is not hung from', !hung(short).length, where(last(short)));
}

// --- 3. a gap ---
{
  // (gapAssist off: the jump is its own, with nothing to carry it across)
  const leap = (o, then = (i, h) => h.onGround ? still : east) => { let j = -1; return sim({ rows: GAP, at: [40, 56, 100], o: Object.assign({ climb: false, gapAssist: false }, o), steps: 420, go: (i, h) => { if (j < 0 && h.x >= 58) j = i; return j < 0 ? east : i === j ? { move: [1, 0], jumpPressed: true } : then(i, h); } }); };
  const no = leap({ ledge: false }), nl = first(no, l => l.fell > 0);
  check('without ledge, a jump at a gap 64 wide falls short: down the far wall, and it hurts', !!nl && nl.fell > 90 && nl.hurt && last(no).z === 0, nl && `fell ${f1(nl.fell)}`);
  const yes = leap({}), c = catches(yes), e = last(yes);
  check('with ledge the same jump is caught at the far lip', c.length === 1 && c[0].n === '-1,0' && c[0].top === 100 && c[0].x > 118, c[0] && `at ${where(c[0])}`);
  check('the stick still held toward it pulls it up, and it stands on the far side unhurt', yes.acts.join() === 'climbUp' && e.g && near(e.z, 100) && e.x > 128 && yes.log.every(l => !l.hurt && !l.fell), `it ends at ${where(e)}`);
  const hold = leap({}, (i, h) => h.hanging ? still : east);
  check('with the stick let go it hangs there instead', last(hold).hang && near(last(hold).z, 70) && !hold.acts.length);
  const carried = leap({ gapAssist: true });
  check('with the gap assist on (as it comes) that gap is still jumped clean: nothing to catch', !catches(carried).length && last(carried).g && near(last(carried).z, 100) && last(carried).x > 128);
  const lj = sim({ o: { climb: false, acrobatics: true }, steps: 300, go: i => i < 60 ? east : i === 60 ? { move: [1, 0], crouch: true } : i === 62 ? { move: [1, 0], crouch: true, jumpPressed: true } : i < 110 ? east : still });
  const lt = first(lj, l => l.trick === 'long'), lc = catches(lj);
  check('a long jump at the block is caught too, and the leap is over', !!lt && lc.length === 1 && lc[0].i > lt.i && last(lj).hang && last(lj).trick === null, lc[0] && `long jump at step ${lt.i}, caught at ${lc[0].i}`);
}

// --- 4. hanging ---
{
  const hang = (then, o = {}, steps = 520) => sim({ o: Object.assign({ climb: false }, o), go: jumpAt(i => i < 200 ? still : then(i)), steps });
  const up = hang(i => i < 240 ? east : still), u0 = first(up, l => l.act === 'climbUp');
  check('the stick held toward the wall pulls it up after .3 s', !!u0 && u0.i >= 200 + 34 && u0.i <= 200 + 38 && u0.beat === 'pull', u0 && `${u0.i - 200} steps`);
  check('up onto the top: from where it hangs, without a jump in its path, to stand 6 in from the edge', near(up.log[u0.i - 1].z, 18) && span(up, l => l.i >= u0.i && l.i < u0.i + 90).every((l, k, a) => !k || Math.hypot(l.x - a[k - 1].x, l.z - a[k - 1].z) < 2.5) && last(up).g && near(last(up).z, 48) && last(up).x >= 100, `it ends at ${where(last(up))}`);
  const tap = hang(i => i === 200 ? { jumpPressed: true } : still), t0 = first(tap, l => l.act === 'climbUp');
  check('a jump press pulls it up at once', !!t0 && t0.i === 200 && last(tap).g && near(last(tap).z, 48));
  const brief = hang(i => i < 230 ? east : still);
  check('the stick toward the wall for less than that does nothing', last(brief).hang && !brief.acts.length);
  const away = hang(() => west), a0 = first(away, l => l.i > 200 && !l.hang), al = first(away, l => l.fell > 0);
  check('the stick held away lets go after .15 s: it drops from where it hangs', !!a0 && a0.i >= 200 + 16 && a0.i <= 200 + 20 && near(away.log[a0.i].z, 18, .5) && !!al && near(al.fell, 18, .2) && !al.hurt, a0 && `${a0.i - 200} steps, fell ${al && f1(al.fell)}`);
  const cr = hang(i => i < 210 ? { crouch: true } : still), c0 = first(cr, l => l.i >= 200 && !l.hang);
  check('a crouch press lets go at once', !!c0 && c0.i === 200 && last(cr).g && last(cr).z === 0);
  const held = sim({ o: { climb: false }, go: i => Object.assign({}, jumpAt()(i), i >= 60 ? { crouch: true } : {}), steps: 400 });
  check('a crouch held since before the catch does not let go', catches(held).length === 1 && last(held).hang);
  const again = sim({ o: { climb: false }, go: i => Object.assign({}, jumpAt()(i), i >= 60 && (i < 300 || i >= 310) ? { crouch: true } : {}), steps: 400 }), g0 = first(again, l => l.i >= 300 && !l.hang);
  check('let up and pressed again, it does', !!g0 && g0.i === 310, g0 && `step ${g0.i}`);
  const slam = hang(i => ({ crouch: true }), { acrobatics: true });
  check('with acrobatics on, the crouch that lets go is no slam', !slam.log.some(l => l.trick === 'slam') && last(slam).g && near(first(slam, l => l.fell > 0).fell, 18, .2));
  const kick = hang(i => i === 200 ? { move: [-1, 0], jumpPressed: true } : west), k0 = kick.log[200], kl = first(kick, l => l.i > 200 && l.g);
  check('a jump press with the stick away kicks off: up and back from the wall, facing the way it goes', !k0.hang && k0.vz > 150 && k0.vx < -60 && near(Math.abs(k0.facing), Math.PI, .01) && !!kl && kl.x < 60, `speed ${f1(k0.vx)} along, ${f1(k0.vz)} up; it lands at x ${kl && f1(kl.x)}`);
  const side = hang(i => i === 200 ? { move: [0, 1], jumpPressed: true } : still);
  check('a jump press with the stick along the wall pulls up, as with none', first(side, l => l.act === 'climbUp').i === 200);
  // no catch for a moment after letting go: the lip it left is still in reach of its hands, the stick toward the wall
  const re = sim({ types: of(68), o: { climb: false }, go: jumpAt(i => i < 200 ? still : i < 204 ? { move: [1, 0], crouch: true } : east), steps: 420 });
  const rc = catches(re), rg = first(re, l => l.i > 200 && l.g);
  check('let go, it falls clear: the lip it left does not catch it again, the stick toward the wall or not', re.log[199].hang && near(re.log[199].z, 38) && rc.length === 1 && !!rg && rg.z === 0 && near(rg.fell, 38, .2) && !span(re, l => l.i >= 200 && l.hang).length, `${rc.length} catch, fell ${rg && f1(rg.fell)}`);
}

// a jump pressed in the swing onto the lip counts as the swing ends
{
  const press = o => { let at = -1; return sim({ o: Object.assign({ climb: false }, o), steps: 420, go: (i, h, R) => { const l = R.log[R.log.length - 1]; if (at < 0 && l && l.caught) at = i; return at >= 0 ? { jumpPressed: i === at + 3 } : jumpAt()(i); } }); }, R = press({}), c = R.log.findIndex(l => l.caught), up = R.log.findIndex(l => l.act === 'climbUp');
  // the game puts it somewhere else on the step that swing ends, with the press still kept: the next catch, with no press, hangs
  { const map = new E.TileMap({ rows: BLOCK, legend: LEGEND, types: TYPES }), m = new E.Mover({ x: 40, y: 56, r: 5, ledge: true, climb: false }); let pulled = false, caught = false;
    for (let round = 0; round < 2; round++) for (let i = 0; i < 400; i++) { const swing = !!m.hanging && !!m._lgE; m.update(DT, map, i < 40 ? east : i === 40 ? { move: [1, 0], jumpPressed: true } : m.hanging ? { jumpPressed: !round && swing } : east); if (round && m.hanging) caught = true; if (round && m.action && m.action.name === 'climbUp') pulled = true; if (!round && swing && !m._lgE && m.hanging) { m.place(40, 56, 0); break; } }
    check('and a press kept in a swing that the game cut short, putting it somewhere else, is not the next catch\'s: that one hangs', caught && !pulled && !!m.hanging, `${caught ? 'caught' : 'not caught'}, ${pulled ? 'pulled up unasked' : 'hanging'}`); }
  check('a jump pressed in the swing onto the lip pulls it up as the swing ends', c > 0 && up > c + 4 && up < c + 30 && last(R).z === 48 && last(R).g, c > 0 ? `caught at step ${c}, pressed at ${c + 4}, up from ${up}, at the end ${where(last(R))}` : 'never caught');
}

// --- 5. the shimmy ---
{
  const hang = (then, rows = BLOCK, steps = 520, o = {}) => sim({ rows, o: Object.assign({ climb: false }, o), go: jumpAt(i => i < 200 ? still : then(i)), steps });
  const S = hang(i => i < 300 ? south : still), a = S.log[205], b = S.log[295], mv = span(S, l => l.i >= 201 && l.i < 300);
  check('the stick along the wall shimmies along the lip at shimmySpeed (22)', near((b.y - a.y) / (90 * DT), 22, .2) && mv.every(l => l.hang && near(l.x, 92) && near(l.z, 18) && near(l.facing, 0) && near(l.v, 22, .01)), `${f1((b.y - a.y) / (90 * DT))} a second`);
  check('the rig is told which way: shimmy 1 to its right, -1 to its left, 0 at rest', mv.every(l => l.rs.shimmy === 1 && l.rs.hang) && last(S).rs.shimmy === 0 && hang(i => i < 300 ? north : still).log[250].rs.shimmy === -1);
  check('it stops when the stick does, and stays', near(last(S).y, S.log[300].y) && last(S).v === 0 && last(S).hang);
  const fast = hang(i => south, BLOCK, 300, { shimmySpeed: 40 });
  check('shimmySpeed sets the pace', near((fast.log[250].y - fast.log[210].y) / (40 * DT), 40, .3));
  // all the way round the block, the stick held the one way
  const round = hang(i => south, BLOCK, 1340), faces = []; for (const l of round.log) if (l.hang && faces[faces.length - 1] !== l.n) faces.push(l.n);
  check('at the lip\'s end it goes on round the corner, and with the stick still held, all the way round the block', faces.join(' ').startsWith('-1,0 0,1 1,0 0,-1 -1,0') && round.log.slice(91).every(l => l.hang && near(l.z, 18)), faces.join(' '));
  const fl = round.log.filter(l => l.i > 91), jumpy = fl.filter((l, k) => k && Math.hypot(l.x - fl[k - 1].x, l.y - fl[k - 1].y) > 1.2).length;
  check('each corner is one smooth swing, the body turning to face the new wall', jumpy === 0 && near(first(round, l => l.n === '0,1' && l.v > 0).facing, -Math.PI / 2) && near(Math.abs(first(round, l => l.n === '1,0' && l.v > 0).facing), Math.PI) && near(first(round, l => l.n === '0,-1' && l.v > 0).facing, Math.PI / 2), `${jumpy} jumps in its path`);
  const offLip = round.log.filter(l => l.hang && l.i > 91 && !l.v).length;   // steps turning a corner
  check('round the four corners it is never more than a hand off the block', round.log.slice(91).every(l => l.x >= 91.9 && l.x <= 148.1 && l.y >= 27.9 && l.y <= 84.1), `${offLip} steps in the turns`);
  // round a corner, not through it: the body's middle stays as far off the block as it hangs, whatever its size, and thin out of a gap too
  const bad = []; let n = 0;
  for (const [r, size] of [[5, 1], [4, 1], [3, 1], [1.6, 1], [2.5, .5], [7.5, 1.5], [10, 2]]) for (const way of [1, -1]) {
    const top = 48 * size, map = new E.TileMap({ rows: Array.from({ length: 16 }, (_, y) => Array.from({ length: 24 }, (_, x) => x > 9 && x < 13 && y > 5 && y < 9 ? '#' : '.').join('')), legend: { '#': 1 }, types: { 1: { h: top } } }), m = new E.Mover(Object.assign({ x: 184, y: 144 + r + 1, r, ledge: true }, size === 1 ? {} : { size }));
    m.facing = -Math.PI / 2; m.z = top - 26 * size; m.onGround = false; let turns = 0, f = null, close = 99, leap = 0, was = null, i = 0;
    for (; i < 120 * 20 && turns < 4; i++) { const H = m.hanging; m.update(DT, map, { move: H ? [H.ny * way, -H.nx * way] : [0, -1] }); if (!m.hanging) { if (i > 30) break; continue; } if (i < 60) continue; const dx = Math.abs(m.x - 184) - 24, dy = Math.abs(m.y - 120) - 24; close = Math.min(close, dx > 0 && dy > 0 ? Math.hypot(dx, dy) : Math.max(dx, dy)); if (was) leap = Math.max(leap, Math.hypot(m.x - was[0], m.y - was[1])); was = [m.x, m.y]; const k = m.hanging.nx + ',' + m.hanging.ny; if (f && k !== f) turns++; f = k; }
    n += turns; if (turns < 4 || close < r * .8 - .02 || leap > 1.25 * Math.max(1, size)) bad.push(`r ${r} size ${size} ${way}: ${turns} corners, ${f2(close)} off (${f1(r * .8)}), ${f2(leap)} a step`);
  }
  check('round a corner, not through it: as far off the block as it hangs, at half size, whole, half as big again and double, and thin', !bad.length, bad.slice(0, 4).join('; ') || `${n} corners`);
  const back = hang(i => i < 450 ? south : i < 510 ? still : south, BLOCK, 700), bf = first(back, l => l.i > 510 && !l.hang);
  check('round a corner, the stick let go and held anew is read against the new wall: the way it went is now away, and lets go', back.log[449].n === '0,1' && back.log[449].v > 0 && back.log[509].n === '0,1' && !!bf && bf.i - 510 >= 16 && bf.i - 510 <= 20, bf && `${bf.i - 510} steps`);
  // an inner corner
  const inn = hang(i => north, ELL, 900), f2s = []; for (const l of inn.log) if (l.hang && f2s[f2s.length - 1] !== l.n) f2s.push(l.n);
  const turn = first(inn, l => l.n === '0,1'), on = first(inn, l => l.n === '0,1' && l.v > 0);
  check('into an inner corner it takes the wall across its way, and goes on along it', f2s.slice(0, 2).join(' ') === '-1,0 0,1' && !!on && near(on.y, 36) && near(on.facing, -Math.PI / 2) && on.vx < 0, on && `on the new wall at ${where(on)}, going ${on.vx < 0 ? 'west' : 'east'}`);
  check('and on round the arm\'s end', f2s.join(' ').startsWith('-1,0 0,1 -1,0') && inn.log.slice(91).every(l => l.hang && near(l.z, 18)), f2s.join(' '));
  // where the lip ends without a corner
  const upN = hang(i => north, STEPS, 700), dnS = hang(i => south, STEPS, 700), edN = hang(i => north, EDGE, 900);
  check('where the lip steps up it stops, both hands still on it', last(upN).hang && near(last(upN).y, 35, .25) && last(upN).v === 0 && last(upN).n === '-1,0', `at y ${f1(last(upN).y)} (the lip ends at 32)`);
  check('where the lip steps down it stops', last(dnS).hang && near(last(dnS).y, 77, .25) && last(dnS).v === 0, `at y ${f1(last(dnS).y)} (the lip ends at 80)`);
  check('at the map\'s edge it stops, a body\'s width short of it', last(edN).hang && last(edN).y > 6 && last(edN).y < 6.7 && last(edN).v === 0, `at y ${f1(last(edN).y)}`);
  check('no number that isn\'t one in any of it', [S, round, inn, upN, dnS, edN].every(R => R.nan === 0));
}

// --- 6. lowering ---
{
  const top = (go, o = {}, steps = 400, types = TYPES) => sim({ at: [120, 56, types[1].h], types, o, go, steps });
  const ways = [[[-.5, 0], '-1,0', 92, 56, 0], [[.5, 0], '1,0', 148, 56, Math.PI], [[0, -.5], '0,-1', 120, 28, Math.PI / 2], [[0, .5], '0,1', 120, 84, -Math.PI / 2]];
  const res = ways.map(([m]) => top(() => ({ move: m })));
  check('walking off each of the block\'s four edges, it turns and lowers itself to hang from that edge', res.every((R, k) => { const e = last(R), w = ways[k]; return e.hang && e.n === w[1] && near(e.x, w[2]) && near(e.y, w[3]) && near(e.z, 18) && near(Math.abs(e.facing), Math.abs(w[4])); }), res.map(R => last(R).n || 'fell').join('  '));
  const W = res[0], c = catches(W), settle = first(W, l => l.hang && near(l.z, 18));
  check('caught is true on the step it goes over the edge; it never falls free', c.length === 1 && near(c[0].z, 48, .2) && W.log.every(l => l.g || l.hang) && W.log.every(l => !l.fell), c[0] && `at ${where(c[0])}`);
  check('it goes down in one smooth move of about a third of a second, turning to face the wall', !!settle && settle.i - c[0].i >= 36 && settle.i - c[0].i <= 44 && span(W, l => l.i >= c[0].i && l.i <= settle.i).every((l, k, a) => !k || (l.z <= a[k - 1].z + 1e-9 && a[k - 1].z - l.z < 1.6)), settle && `${settle.i - c[0].i} steps`);
  check('the rig kneels at the edge first, then hangs', W.log[c[0].i].rs.crouch === true && W.log[c[0].i].rs.hang === false && W.log[c[0].i + 20].rs.hang === true && near(settle.rs.hangZ, 30));
  check('the stick still held the way it walked does not drop it', last(W).hang && W.log.length - settle.i > 250);
  const then = top(i => i < 200 ? { move: [-.5, 0] } : i < 230 ? still : west, {}, 420), tl = first(then, l => l.i > 230 && !l.hang);
  check('let go and held anew, the same way is away from the wall: it lets go', !!tl && tl.i - 230 >= 16 && tl.i - 230 <= 20 && last(then).z === 0);
  const upAgain = top(i => i < 200 ? { move: [-.5, 0] } : i < 250 ? east : still, {}, 420);
  check('and the stick turned toward the wall pulls it back up', upAgain.acts.join() === 'climbUp' && last(upAgain).g && near(last(upAgain).z, 48));
  const run = top(() => west, {}, 200), rl = first(run, l => l.fell > 0);
  check('at a run it goes over the edge as it always did: no hang', !hung(run).length && !!rl && near(rl.fell, 48, .2), rl && `fell ${f1(rl.fell)}`);
  const nolow = top(() => ({ move: [-.5, 0] }), { ledge: { lower: false } }, 200);
  check('{ lower: false }: it walks off the edge and falls', !hung(nolow).length && near(first(nolow, l => l.fell > 0).fell, 48, .2));
  const noledge = top(() => ({ move: [-.5, 0] }), { ledge: false }, 200);
  check('without ledge it is what it was', !hung(noledge).length && near(first(noledge, l => l.fell > 0).fell, 48, .2));
  const low = top(() => ({ move: [-.5, 0] }), {}, 200, of(30));
  check('a top too low to hang from (30) is stepped off', !hung(low).length && last(low).g && last(low).z === 0);
  const sneak = top(i => ({ move: [-1, 0], crouch: true }), {}, 500), sc = catches(sneak);
  check('sneaking off an edge lowers it too, and the crouch still held does not let go', sc.length === 1 && last(sneak).hang && near(last(sneak).z, 18), sc[0] ? `caught at step ${sc[0].i}` : `it ends at ${where(last(sneak))}`);
  const skew = deg => { const a = deg * Math.PI / 180; return sim({ at: [110, 44, 48], go: () => ({ move: [-Math.cos(a) * .5, Math.sin(a) * .5] }), steps: 300 }); };
  const s45 = skew(45), s70 = skew(70), c70 = catches(s70)[0];
  check('off an edge on a slant it lowers square to the edge it left', last(s45).hang && last(s45).n === '-1,0' && near(last(s45).x, 92) && near(last(s45).z, 18), last(s45).n || 'fell');
  check('off the block\'s very corner it takes the lip a hand or two along, both hands on it', !!c70 && c70.x < 96 && last(s70).hang && last(s70).n === '0,1' && last(s70).x >= 99 && near(last(s70).y, 84) && near(last(s70).z, 18), c70 ? `over the edge at ${where(c70)}, it hangs at ${where(last(s70))}` : 'fell');
  const jumpOff = top(i => i === 30 ? { move: [-.5, 0], jumpPressed: true } : { move: [-.5, 0] }, {}, 300);
  check('a jump off the top is a jump: no lowering', !hung(jumpOff).length && last(jumpOff).z === 0);
}

// --- 7. what stops a catch ---
{
  const crate = () => new E.Body({ x: 52, y: 56, r: 4, h: 8 });
  { const c = crate(); const R = sim({ o: { climb: false, grab: true }, steps: 400, go: (i, h, R) => { if (i === 2) R.took = h.take(c); c.update(DT, R.map); return i < 100 ? still : jumpAt(() => east, 140)(i); } });
    check('with its hands full it does not catch', R.took === true && !hung(R).length && R.hero.holding === c && last(R).g && last(R).z === 0); }
  const slam = sim({ o: { climb: false, acrobatics: true }, go: i => i === 66 ? { move: [1, 0], crouch: true } : jumpAt(() => east)(i), steps: 200 });
  check('in a slam it does not catch', slam.log.some(l => l.trick === 'slam') && !hung(slam).length, slam.log.some(l => l.trick === 'slam') ? '' : 'no slam');
  const dive = sim({ o: { climb: false, acrobatics: true }, go: (i, h, R) => { if (i === 60) R.dove = h.dive(); return jumpAt(() => east)(i); }, steps: 200 });
  check('in a dive it does not catch', dive.dove === true && !hung(dive).length);
  const flip = sim({ o: { climb: false, acrobatics: true, x: 89, facing: Math.PI }, go: i => i < 10 ? still : i < 14 ? { crouch: true } : i === 14 ? { crouch: true, jumpPressed: true } : still, steps: 200 });
  const ft = first(flip, l => l.trick === 'backflip'), fz = Math.max(...flip.log.map(l => l.z));
  check('a backflip into the wall behind it does not catch: its back is to the wall', !!ft && fz > 20 && !hung(flip).length, ft ? `it rose to ${f1(fz)}` : 'no backflip');
  const hit = sim({ o: { climb: false }, go: (i, h, R) => { if (i === 62) R.hit = h.knock([1, 0]); return jumpAt(() => east)(i); }, steps: 260 });
  check('knocked toward the wall it does not catch while it reels', hit.hit === true && hit.log.every(l => !(l.hang && l.stun > 0)) && span(hit, l => l.stun > 0).length > 10, `${span(hit, l => l.stun > 0).length} steps reeling, ${hung(hit).length ? 'caught after' : 'no catch'}`);
  // a wall kick is what it was
  const wk = o => sim({ types: of(100), o: Object.assign({ climb: false, acrobatics: true }, o), go: i => i === 80 ? { move: [1, 0], jumpPressed: true } : jumpAt(() => east)(i), steps: 240 });
  const k1 = wk({}), k0 = wk({ ledge: false });
  check('at a wall too high to catch, a wall kick is what it was', k1.log.some(l => l.trick === 'wallkick') && k1.log.every((l, i) => l.x === k0.log[i].x && l.z === k0.log[i].z && l.trick === k0.log[i].trick));
  // a climber
  const cl = sim({ o: { climb: false, climbAny: true }, go: jumpAt(i => i < 200 ? still : i < 240 ? west : i < 300 ? still : south), steps: 700 }), cw = first(cl, l => l.wall);
  check('a climber (climbAny) catches the lip as any body does', catches(cl).length === 1 && cl.log[199].hang && !cl.log[199].wall);
  check('and with the stick away takes hold of the face below instead of letting go, to climb down it', !!cw && cw.i >= 216 && cw.i <= 220 && !cw.hang && near(cw.z, 18, .5) && last(cl).g && last(cl).z === 0 && cl.log.every(l => !l.fell || l.fell < 3), cw && `on the wall at step ${cw.i}`);
  check('hanging and on the wall are never both true', cl.log.every(l => !(l.hang && l.wall)));
  // a glide
  let gj = -1, gg = -1;
  const gl = sim({ rows: GAP, at: [40, 56, 100], o: { climb: false, glide: true, gapAssist: false }, steps: 420, go: (i, h) => { if (gj < 0 && !h.onGround) gj = i; return gj >= 0 && i === gj + 20 ? { move: [1, 0], jumpPressed: true } : h.action || h.onGround && gj >= 0 ? still : east; } });   // (off the edge at a run, the sail opened .17 s on)
  const gc = catches(gl), gb = gc[0] && gl.log[gc[0].i - 1];
  check('a glide into a lip is caught, and the sail closes', gl.log.some(l => l.glide) && gc.length === 1 && gb.glide && !gc[0].glide && gc[0].top === 100 && !gl.log.some(l => l.fell > 0), gc[0] ? `gliding at height ${f1(gb.z)}, caught at ${where(gc[0])}` : `no catch: it ends at ${where(last(gl))}`);
  check('and pulled up from', gl.acts.join() === 'climbUp' && last(gl).g && near(last(gl).z, 100) && last(gl).x > 128, where(last(gl)));
}

// --- 8. hits, stamina, respawn, the map ---
{
  const hang = (go, o = {}, steps = 420) => sim({ o: Object.assign({ climb: false }, o), go: (i, h, R) => { const c = i >= 200 ? go(i, h, R) : null; return c || jumpAt()(i); }, steps });
  const K = hang((i, h, R) => { if (i === 200) R.hit = h.knock([-1, 0]); }), kl = first(K, l => l.i > 200 && l.g);
  check('a hit knocks it off the lip: knock is true, it lets go and is thrown back', K.hit === true && !K.log[200].hang && K.hero.hanging === null && !!kl && kl.x < 80 && kl.z === 0, kl && `it lands at x ${f1(kl.x)}`);
  const T = hang(() => still, { staminaMax: 100 }, 700), t0 = first(T, l => l.i > 200 && !l.hang);
  check('with no tire.hang set, hanging costs no stamina', !t0 && last(T).st === 100);
  const tired = sim({ o: { climb: false, staminaMax: 100 }, go: (i, h) => { h.tire.hang = 50; return jumpAt()(i); }, steps: 700 }), d0 = first(tired, l => l.i > 91 && !l.hang), dg = first(tired, l => d0 && l.i > d0.i && l.g);
  check('tire.hang spends stamina each second it hangs, and out of it, it lets go', !!d0 && d0.i > 74 + 230 && d0.i < 74 + 250 && tired.log[d0.i - 1].st < 1 && !!dg && near(dg.fell, 18, .2), d0 && `it hung ${d0.i - 74} steps`);
  check('on the ground again its stamina comes back', last(tired).st > 50, f1(last(tired).st));
  const spent = sim({ o: { climb: false, staminaMax: 100 }, go: (i, h) => { h.tire.hang = 50; if (i === 0) { h.stamina = 0; h.exhausted = true; } return jumpAt(() => east)(i); }, steps: 110 });
  check('out of stamina it does not catch a lip that would cost it', !hung(spent).length && spent.log[60].st < 20, `stamina ${f1(spent.log[74].st)} at the wall`);
  const free = sim({ o: { climb: false, staminaMax: 100 }, go: (i, h) => { if (i === 0) { h.stamina = 0; h.exhausted = true; } return jumpAt(() => east)(i); }, steps: 110 });
  check('where hanging is free, a spent body still catches', catches(free).length === 1);
  const Rs = hang((i, h) => { if (i === 200) h.respawn(); }), r2 = Rs.log[200];
  check('respawn() takes it off the lip and stands it where it was last safe', !r2.hang && r2.g && r2.z === 0 && Rs.hero.hanging === null && last(Rs).g, where(r2));
  const M = hang((i, h, R) => { if (i === 200) R.map.set(6, 3, 0); }), m0 = first(M, l => l.i >= 200 && !l.hang);
  check('the wall taken away from under its hands: it falls at once', !!m0 && m0.i === 200 && last(M).g && last(M).z === 0);
  const M2 = hang((i, h, R) => { if (i === 200) R.map.set(6, 3, 4); }), m2 = first(M2, l => l.i >= 200 && !l.hang);
  check('the wall grown out of reach above it: it falls too', !!m2 && m2.i === 200);
  const Mv = hang((i, h) => { if (i === 200) { h.x -= 30; h.y += 12; } }), mv = Mv.log[200], mg = first(Mv, l => l.i > 200 && l.g);
  check('moved away by the game (its place set from outside), it lets go there and is not put back on the lip', !mv.hang && near(mv.x, 62) && near(mv.y, 68) && !!mg && near(mg.x, 62) && near(mg.y, 68) && mg.z === 0, `it lands at ${where(mg)}`);
  const carrier = new E.Mover({ x: 78, y: 56, r: 5, grab: true, facing: 0 });
  const Cy = sim({ types: of(36), o: { climb: false, ledge: { mantle: false } }, steps: 330, go: (i, h, R) => { if (i === 200) R.took = [h.hanging !== null, carrier.take(h, 20)]; carrier.update(DT, R.map, {}); return jumpAt()(i); } });
  check('picked up off the lip by another mover, it has let go: carried, it hangs from nothing', !!Cy.took && Cy.took[0] && Cy.took[1] === true && Cy.hero.heldBy === carrier && Cy.hero.hanging === null && !Cy.log[201].hang && Cy.log[201].rs.hang !== true, Cy.took && `hanging ${Cy.took[0]}, taken ${Cy.took[1]}`);
  const V = hang((i, h, R) => { if (i === 200) R.did = [h.dodge(), h.dive(), h.take(new E.Body({ x: h.x - 8, y: h.y, z: 0, r: 4, h: 8 }))]; }, { acrobatics: true, grab: true });
  check('hanging it does not dodge, dive or pick up', !!V.did && V.did[0] === null && V.did[1] === false && V.did[2] === false && last(V).hang, V.did && V.did.join(', '));
  const Sp = hang(() => ({ sprint: true, move: [0, 1] }), { staminaMax: 100 }, 300);
  check('sprint held on the lip is nothing: the shimmy at its own pace, no stamina spent', near(last(Sp).v, 22, .01) && last(Sp).st === 100 && !Sp.hero.sprinting);
}

// --- 9. a fall that is caught does not hurt ---
{
  // (the far block's top 92 high: a run off the 220 top meets its wall some 150 down, the lip in reach)
  const fall = o => sim({ rows: DROP, types: of(92), at: [40, 56, 220], o: Object.assign({ climb: false, gapAssist: false }, o), go: (i, h) => i < 200 && !h.hanging ? east : i < 260 ? still : i < 270 ? { crouch: true } : still, steps: 420 });
  const no = fall({ ledge: false }), nl = first(no, l => l.fell > 0);
  check('without ledge, a run off a top 220 high ends on the floor, hurt', !!nl && nl.fell > 200 && nl.hurt, nl && `fell ${f1(nl.fell)}`);
  const R = fall({}), c = catches(R), bc = c[0] && R.log[c[0].i - 1];
  check('with ledge, a lip in reach on the way down is caught, however fast it falls', c.length === 1 && c[0].top === 92 && bc.vz < -400 && R.log[259].hang && near(R.log[259].z, 62), c[0] ? `${f1(220 - bc.z)} down, falling at ${f1(-bc.vz)} a second` : where(last(R)));
  const land = first(R, l => l.fell > 0);
  check('a caught fall does not hurt, and what it falls after letting go counts from the hang', !R.log.some(l => l.hurt) && !!land && land.i > 260 && near(land.fell, 62, .2), land && `fell ${f1(land.fell)}`);
}

// --- 10. the figure ---
{
  const joints = (i, h, rs, R) => { (R.t = R.t || []).push({ i, hl: R.rig.J.handL.slice(), hr: R.rig.J.handR.slice(), fl: R.rig.J.footL.slice(), fr: R.rig.J.footR.slice() }); };
  const R = sim({ o: { climb: false }, go: jumpAt(i => i < 200 ? still : i < 500 ? south : still), steps: 560, each: joints }), idle = sim({ o: { climb: false }, go: jumpAt(), steps: 560, each: joints });
  const rest = R.t[190], sh = R.t.filter(q => q.i >= 260 && q.i < 480);
  check('every joint is a number through the catch, the hang and the shimmy', R.nan === 0);
  check('hanging, both hands are up at the lip, over its head, and its feet hang under it', rest.hl[2] > 24 && rest.hr[2] > 24 && near(rest.hl[2], rest.hr[2], .5) && rest.hl[0] > 0 && rest.fl[2] < 6 && rest.fr[2] < 6, `hands ${f1(rest.hl[2])} over its feet (the lip is 30 over), feet at ${f1(rest.fl[2])}`);
  const rangeL = Math.max(...sh.map(q => q.hl[1])) - Math.min(...sh.map(q => q.hl[1])), rangeR = Math.max(...sh.map(q => q.hr[1])) - Math.min(...sh.map(q => q.hr[1]));
  check('in a shimmy each hand reaches along the lip and back', rangeL > 3 && rangeR > 3, `left ${f1(rangeL)}, right ${f1(rangeR)}`);
  const liftL = sh.filter(q => q.hl[2] > rest.hl[2] + .5).length, liftR = sh.filter(q => q.hr[2] > rest.hr[2] + .5).length, both = sh.filter(q => q.hl[2] > rest.hl[2] + .5 && q.hr[2] > rest.hr[2] + .5).length;
  check('hand over hand: each lifts off the lip in its turn, never both at once', liftL > 10 && liftR > 10 && both === 0, `left off ${liftL} steps, right ${liftR}, both ${both}`);
  const end = R.t[R.t.length - 1], ie = idle.t[idle.t.length - 1], dh = Math.max(...[0, 1, 2].map(k => Math.max(Math.abs(end.hl[k] - ie.hl[k]), Math.abs(end.hr[k] - ie.hr[k]), Math.abs(end.fl[k] - ie.fl[k]), Math.abs(end.fr[k] - ie.fr[k]))));
  check('at rest again its hands and feet are where they are for a body that never moved along the lip', dh < .05, `${f2(dh)} off at most`);
  const VIEWS = ['iso', 'steep', 'topdown', 'low', 'side', 'overhead']; let err = null; const n = {};
  const mid = sim({ o: { climb: false }, go: jumpAt(i => i < 200 ? still : south), steps: 330 });
  for (const v of VIEWS) { try { const g = pen(); mid.rig.draw(g, 100, 100, E.VIEWS[v]); n[v] = g.calls.length; if (!g.calls.every(c => [c.x, c.y, c.w, c.h].every(Number.isFinite))) err = v + ': a pixel that is no number'; } catch (e) { err = v + ': ' + e.message; } }
  check('a figure in mid-shimmy is drawn in every view without error', !err && VIEWS.every(v => n[v] > 50), err || VIEWS.map(v => `${v} ${n[v]}`).join(', '));
  const cl = new E.Humanoid({ style: 'classic', seed: 3 }); let cerr = null;
  try { for (let i = 0; i < 60; i++) cl.update(DT, mid.hero.rigState()); for (const v of VIEWS) cl.draw(pen(), 100, 100, E.VIEWS[v]); } catch (e) { cerr = e.message; }
  check('a classic-style figure hangs and draws without error', !cerr && Object.values(cl.J).every(j => j.every(Number.isFinite)), cerr);
  const plain = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }), ps = Object.assign({}, mid.hero.rigState(), { shimmy: 0 }); for (let i = 0; i < 120; i++) plain.update(DT, ps);
  const still2 = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }), old = { x: ps.x, y: ps.y, z: ps.z, vx: 0, vy: 0, vz: 0, facing: ps.facing, air: false, hang: true, hangZ: 30 }; for (let i = 0; i < 120; i++) still2.update(DT, old);
  check('a rig told only hang (no shimmy) is posed as it always was', Object.keys(plain.J).every(k => plain.J[k].every((v, j) => near(v, still2.J[k][j], 1e-9))));
  // an Input drives it as an intent does
  const input = f => { const st = { i: 0 }; return { st, move: () => f(st.i).move || [0, 0], map: { jump: 1, crouch: 1, sprint: 1 }, down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a] }; };
  const via = (f, steps, view, o = {}) => { const I = input(f); return sim({ o: Object.assign({ climb: false }, o), view, go: i => { I.st.i = i; return I; }, steps }); };
  const base = i => i < 40 ? { move: [1, 0] } : i < 44 ? { move: [1, 0], jump: true } : i < 80 ? { move: [1, 0] } : {};
  const I1 = via(i => i >= 200 && i < 204 ? { jump: true } : base(i), 420);
  check('an Input\'s jump press catches nothing by itself, and pulls up from the hang', catches(I1).length === 1 && I1.log[199].hang && first(I1, l => l.act === 'climbUp').i === 200 && near(last(I1).z, 48));
  const I2 = via(i => i >= 200 ? { crouch: true } : base(i), 420), i2 = first(I2, l => l.i >= 200 && !l.hang);
  check('an Input\'s crouch lets go, once', !!i2 && i2.i === 200 && last(I2).g && last(I2).z === 0);
  const swap = { screenDirToGround: (x, y) => [y, x] };
  const I3 = via(i => { const b = base(i); return i >= 200 ? { move: [1, 0] } : b.move ? Object.assign({}, b, { move: [0, 1] }) : b; }, 290, swap);
  check('the stick is read through the view: screen-right is south here, and it shimmies south', catches(I3).length === 1 && last(I3).hang && last(I3).y > 70 && last(I3).rs.shimmy === 1, `it ends at ${where(last(I3))}`);
}

// --- 11. random input ---
{
  const ROWS = ['....................', '.##.e#.aa.#e.TT.##..', '.##.e#.aa.#e.TT.##..', '....................', '.@.##.cc.e#.##.e.#..', '...##.cc.e#.##.e.#..', '....................', '.#e.bb.##.~~.c.#e.#.', '.#e.bb.##.~~.c.#e.#.', '....................'];   // blocks 12 to 100 high, a cell apart
  const WALLS = ['#e#.e#e.#e#.e#.#e#e#', '....................', '.##.e#.#e.#e.e#.##.e', '.@.................#', 'e..##.e#.e#.##.e.#.e', '#..##.e#.e#.##.e.#..', '....................', '.#e.##.e#.~~.#.#e.#e', '.#e.cc.e#.~~.e.#e.##', '....................'];   // mostly tops 48 and 60 high: lips to catch on every side
  const rnd = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  // keen: it goes square at the walls half the time, jumps at one it has run into and holds the stick through the jump
  const run = (seed, o, steps = 24000, tire = 0, keen = false) => {
    const r = rnd(seed), box = new E.Body({ x: 60, y: 104, r: 4 }); let c = {}, hold = 0, bad = 0, err = null, hangN = 0, catchN = 0, air = 0, both = 0, why = '';
    const R = sim({ rows: keen ? WALLS : ROWS, o, steps, go: (i, h, R) => {
      box.update(DT, R.map); if (tire) h.tire.hang = tire;
      if (i % 24 === 0 && i >= hold) { const sq = keen && r() < .5, a = sq ? Math.floor(r() * 4) * Math.PI / 2 : r() * Math.PI * 2, m = r() < .15 ? 0 : r() < .5 ? .5 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: r() < .3, crouch: r() < .1 }; }
      const q = r(), wj = keen && h.onGround && h.hitWall && r() < .3, jp = q < (keen ? .015 : .04) || wj, k = keen ? .4 : 1;
      if (wj) hold = i + 50;
      try {
        if (q > 1 - .005 * k) h.knock(r() * 6.28, r() < .4 ? { down: true } : {}); else if (q > 1 - .01 * k) h.dodge(r() * 6.28); else if (q > 1 - .015 * k) h.dive(); else if (q > 1 - .02 * k) h.take(box, 12); else if (q > 1 - .023 * k) h.toss();
        if (h.inHazard) h.respawn();
      } catch (e) { err = err || e.message; }
      return Object.assign({}, c, { jumpPressed: jp });
    }, each: (i, h, rs, R) => {
      if (h.caught) catchN++; if (!h.onGround) air++;
      if (h.hanging) {
        hangN++; const W = h.hanging, lip = R.map.heightAt(W.x - W.nx, W.y - W.ny);
        if (h.wall || h.onGround || h.action || h.swimming || h.holding || h.trick) both++;
        const no = !(W.top < 1e8) ? 'no top' : Math.abs(lip - W.top) > 2 ? 'no lip' : h.z > W.top + .5 ? 'over the lip' : h.z < W.top - 36.5 ? 'under its reach' : Math.hypot(h.vx, h.vy) > h.shimmySpeed + .01 ? 'too fast' : h.vz !== 0 ? 'falling' : '';
        if (no) { bad++; why = why || `step ${i}: ${no}`; }
      }
    } });
    return { R, bad, both, err, why, hangN, catchN, air, sum: R.log.reduce((a, l) => a + l.x * 3 + l.y * 7 + l.z, 0) };
  };
  const ALL = { climbAny: true, glide: true, acrobatics: true, grab: true, lively: true, swim: true, staminaMax: 100 };
  let A = null, threw = null; try { A = run(12345, ALL); } catch (e) { threw = e.stack.split('\n').slice(0, 3).join(' | '); }
  check('24000 random steps with every option on: no error', !threw && !A.err, threw || (A && A.err));
  if (A) {
    check('no number that isn\'t one, in the body or the figure', A.R.nan === 0, `${A.R.nan}`);
    check('it hangs only from a lip that is there, under it, at rest or in a shimmy', A.bad === 0 && A.hangN > 200 && A.catchN >= 8, `${A.catchN} catches, ${A.hangN} steps hanging, ${A.air} in the air${A.why ? '; ' + A.why : ''}`);
    check('hanging, it is on no wall, in no action, afloat nowhere, its hands empty', A.both === 0, `${A.both}`);
    const B = run(12345, ALL), C = run(777, ALL);
    check('the same seed gives the same run, another seed another', B.sum === A.sum && C.sum !== A.sum && !C.err && C.bad === 0 && C.both === 0 && C.R.nan === 0, `${C.catchN} catches in the other${C.err ? ', ' + C.err : ''}${C.why ? ', ' + C.why : ''}${C.both ? ', both ' + C.both : ''}`);
  }
  const more = [['ledge alone (the Mover as it comes)', 4242, {}, 0, 5, false], ['ledge and no climbing, keen on the walls', 99, { climb: false }, 0, 20, true], ['ledge, acrobatics, hands, hits and a hang that tires, keen on the walls', 2024, { climb: false, acrobatics: true, grab: true, hits: true, staminaMax: 100 }, 12, 15, true]];
  for (const [name, seed, o, tire, least, keen] of more) {
    let P = null, pthrew = null; try { P = run(seed, o, 16000, tire, keen); } catch (e) { pthrew = e.stack.split('\n').slice(0, 3).join(' | '); }
    check(`16000 random steps with ${name}: no error, the same rules kept`, !pthrew && !P.err && P.bad === 0 && P.both === 0 && P.R.nan === 0 && P.catchN >= least, pthrew || (P && (P.err || `${P.catchN} catches, ${P.hangN} steps hanging${P.why ? ', ' + P.why : ''}${P.both ? ', both ' + P.both : ''}`)));
  }
  check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\n${problems.length} problem(s):\n  ${problems.join('\n  ')}\n` : '\nMover ledges: all checks passed.\n');
process.exit(problems.length ? 1 : 0);
