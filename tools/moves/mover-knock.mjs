// The Mover's hits suite (engine/my-3d2dge.js, section 17h: E.Mover's knock, in the ground views): a hit that lands on
// the body, each case scripted with no browser, at the engine's own 120 steps a second.
//   1. a light hit: it is shoved back off the ground, flinches for stun seconds with no control, turns to the blow and
//      then has its control back
//   2. where it is thrown: away from a point, along an angle or a vector, straight back with nothing to go by; speed and up
//   3. a hard hit: thrown onto its back, it lies, gets up and stands with its control back; a jump press on the ground
//      gets it up sooner; lie
//   4. hits miss while it recovers and for the mercy time after, in a roll's safe part, on a carried body and in the
//      hazard, and a hit that misses changes nothing; force
//   5. a hit ends what it was doing: a climb, a glide, a dive, a slam, a carry, an action, sneaking
//   6. where it lands: off a ledge (fell, hurt, no roll), in a fall (nothing off the fall), into deep water (inHazard,
//      and respawn() clears the knock), against a wall and the map's edge
//   7. beside the rest: no reaction of lively's, no chain of jumps, no take, dodge or dive while it is knocked; an action
//      the game plays over it has the body
//   8. the figure: every joint a number; flat on its back; on its feet again it stands as it stood
//   9. a body nobody hits is left alone: hits that all miss give the same run, step for step, as none at all
//  10. random input and random hits on a map with heights, walls, beams and deep water: no error, no number that isn't
//      one, it always has its control back; the same seed gives the same run
// Usage: node tools/moves/mover-knock.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 }, 6: { h: 220 }, 7: { h: 6 } };
const LEGEND = { '#': 1, a: 2, b: 3, T: 4, c: 5, d: 6, e: 7, '@': 'hero', '~': { floor: 'water', block: true } };
const row = (s, n = 34) => s + '.'.repeat(n - s.length), blank = row('');
const OPEN = [blank, blank, blank, blank, row('..........@'), blank, blank, blank, blank];          // open floor: it starts at (168, 72)
const WALL = [blank, row('.......T'), row('..@....T'), row('.......T'), blank];                   // a wall 100 high, its face at x 112
const ROOF = [blank, row('..ccccc'), row('..ccccc'), row('..ccccc'), blank];                      // a top 36 high, x 32 to 112
const TOWER = [blank, row('..ddd'), row('..ddd'), row('..ddd'), blank];                            // a top 220 high, x 32 to 80
const POOL = [blank, blank, row('~~~~...@'), row('~~~~'), blank, blank];                           // deep water west of where it starts (120, 40)

/** run a script: go(i, hero, R) gives step i's intent (and may hit the body); each(i, hero, rs, R) reads the step.
 *  hits: { step: [from, o] }, each tried before that step. R.log has every step */
function sim({ rows = OPEN, o = {}, go, steps, each, things = [], hits = {}, others = [] }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 40 };
  const hero = new E.Mover(Object.assign({ x: at.x, y: at.y, r: 5 }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const R = { hero, rig, map, things, log: [], got: {}, keys: new Set(), acts: [], nan: 0, path: [] };
  let act = null;
  for (let i = 0; i < steps; i++) {
    if (hits[i]) R.got[i] = hero.knock(hits[i][0], hits[i][1]);
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(DT, map, c);
    for (const t of things) t.update(DT, map, {});
    for (const m of others) m.update(DT, map, {});
    const rs = hero.rigState(); rig.update(DT, rs);
    for (const k in rs) if (rs[k] !== undefined && rs[k] !== false && rs[k] !== null) R.keys.add(k);
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a) R.acts.push(a); act = a; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.stun, hero.mercy, hero.facing].every(Number.isFinite)) R.nan++;
    for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++;
    R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, g: hero.onGround, stun: hero.stun, down: hero.downed, mercy: hero.mercy, inv: hero.invulnerable, act: a, beat: a ? hero.action.beat : null, facing: hero.facing, rs, fell: hero.fell, hurt: hero.hurt, hz: hero.inHazard, head: rig.J.head ? rig.J.head[2] : 0 });
    R.path.push(hero.x, hero.y, hero.z);
    if (each) each(i, hero, rs, R);
  }
  return R;
}
const knocked = l => l.stun > 0 || l.down, span = (R, f) => R.log.filter(f), first = (R, f) => R.log.find(f), lastOf = (R, f) => { for (let i = R.log.length - 1; i >= 0; i--) if (f(R.log[i])) return R.log[i]; };
const same = (A, B, from, to) => { for (let i = from * 3; i < to * 3; i++) if (A.path[i] !== B.path[i]) return Math.floor(i / 3); return -1; };

console.log('1. a light hit');
{
  const A = sim({ go: () => ({ move: [1, 0] }), steps: 300, hits: { 60: [Math.PI, {}] } }), L = A.log, st = span(A, l => l.stun > 0), end = st[st.length - 1].i;
  check('knock returns true, and it is stunned from that step', A.got[60] === true && L[60].stun > 0 && L[59].stun === 0 && !L[60].down);
  check('it is shoved back off the ground, the other way from its run', !L[62].g && L[60].vx < -80 && Math.max(...st.map(l => l.z)) > 2 && Math.max(...st.map(l => l.z)) < 12, `top of the hop ${f1(Math.max(...st.map(l => l.z)))}`);
  check('the flinch lasts stun seconds (.3)', near(st.length * DT, .3, .02), `${f2(st.length * DT)} s`);
  check('with the stick held against it the whole time it never steers', st.every(l => l.vx <= .001), `fastest the stick's way ${f1(Math.max(...st.map(l => l.vx)))}`);
  check('it goes a little way back', L[60].x - L[end].x > 15 && L[60].x - L[end].x < 40, `${f1(L[60].x - L[end].x)} back by the end of the flinch`);
  check('then its control is back: it runs on the stick\'s way', L[end + 30].vx > 60 && near(L[299].vx, 85, .5), `speed ${f1(L[end + 30].vx)} a quarter second on`);
  check('the rig flinches while it is stunned, and not after', st.every(l => l.rs.hurt === true && l.rs.expr === 'wince') && !L[end + 1].rs.hurt && !L[59].rs.hurt);
  const B = sim({ go: i => ({ move: i >= 60 ? [0, -1] : [0, 0], sprint: true, jumpPressed: i === 70 }), steps: 300, hits: { 60: [Math.PI, {}] } }), C = sim({ steps: 300, hits: { 60: [Math.PI, {}] } });
  const A0 = sim({ steps: 300, go: i => ({ move: i > 100 ? [1, 0] : [0, 0] }), hits: { 60: [Math.PI, {}] } });
  check('whatever the stick asks, the flinch is the same, step for step', same(A0, C, 60, 96) < 0 && same(B, C, 60, 96) < 0, `parts at ${same(A0, C, 60, 96)} and ${same(B, C, 60, 96)}`);
  check('left alone it slides to a stop a little farther on', Math.hypot(C.log[299].vx, C.log[299].vy) === 0 && 168 - C.log[299].x > 20 && 168 - C.log[299].x < 40 && C.log[299].g, `${f1(168 - C.log[299].x)} from where it stood`);
  const stand = sim({ steps: 200, hits: { 30: [{ x: 138, y: 72 }, {}] } }), keep = sim({ steps: 200, hits: { 30: [{ x: 138, y: 72 }, { turn: false }] } });
  check('hit from behind, it turns to the blow', near(Math.abs(stand.log[31].facing), Math.PI, .01) && stand.log[40].x > 168, `facing ${f2(stand.log[31].facing)}`);
  check('{ turn: false } keeps its facing', near(keep.log[31].facing, 0) && near(keep.log[60].x, stand.log[60].x, 1e-6));
  const long = sim({ steps: 300, go: () => ({ move: [1, 0] }), hits: { 60: [Math.PI, { stun: .8 }] } }), ls = span(long, l => l.stun > 0);
  check('stun is as long as it is told', near(ls.length * DT, .8, .02) && ls.every(l => l.vx <= .001), `${f2(ls.length * DT)} s`);
  check('every number a number', !A.nan && !B.nan && !stand.nan && !long.nan);
}

console.log('2. where it is thrown');
{
  const go = (from, o) => { const R = sim({ steps: 120, hits: { 10: [from, o || {}] } }), l = R.log[60]; return { dx: l.x - 168, dy: l.y - 72, R, top: Math.max(...R.log.map(q => q.z)), air: R.log.filter(q => !q.g).length }; };
  const e = go({ x: 198, y: 72 }), ne = go({ x: 198, y: 42 }), ang = go(Math.PI / 2), v1 = go([0, -1]), v5 = go([0, -5]), own = go({ x: 168, y: 72 }), none = go(undefined), body = go(new E.Body({ x: 168, y: 112 }));
  check('away from a point: one to its east throws it west', e.dx < -15 && near(e.dy, 0, 1e-6), `${f1(e.dx)}, ${f1(e.dy)}`);
  check('one to its north-east throws it south-west, as far each way', ne.dx < -10 && near(ne.dx, -ne.dy, 1e-6), `${f1(ne.dx)}, ${f1(ne.dy)}`);
  check('a body is a point too', near(body.dx, 0, 1e-6) && body.dy < -15);
  check('along an angle', near(ang.dx, 0, 1e-6) && ang.dy > 15, `${f1(ang.dx)}, ${f1(ang.dy)}`);
  check('along a vector, whatever its length', v1.dy < -15 && near(v1.dy, v5.dy, 1e-9) && near(v1.dx, 0, 1e-6));
  check('from where it stands, or from nowhere: straight back', own.dx < -15 && near(own.dy, 0, 1e-6) && near(none.dx, own.dx, 1e-9));
  check('they all go as far', [ne, ang, v1, own, body].every(q => near(Math.hypot(q.dx, q.dy), -e.dx, 1e-6)), f1(-e.dx));
  const fast = go({ x: 198, y: 72 }, { speed: 200 }), still = go({ x: 198, y: 72 }, { speed: 0 }), flat = go({ x: 198, y: 72 }, { up: 0 }), high = go({ x: 198, y: 72 }, { up: 200 });
  check('speed: a harder shove goes farther, and none goes nowhere', fast.dx < e.dx - 15 && near(still.dx, 0, 1e-9) && still.top > 2, `${f1(fast.dx)} against ${f1(e.dx)}`);
  check('up: none keeps it on the ground, more throws it higher', flat.air === 0 && flat.dx < -5 && high.top > e.top + 10, `tops ${f1(flat.top)}, ${f1(e.top)}, ${f1(high.top)}`);
}

console.log('3. a hard hit');
{
  const hit = { 30: [{ x: 198, y: 72 }, { down: true }] };
  const A = sim({ steps: 420, go: i => ({ move: i > 31 ? [1, 0] : [0, 0], sprint: true }), hits: hit }), L = A.log, dn = span(A, l => l.down), end = dn[dn.length - 1].i;
  const land = first(A, l => l.i > 31 && l.g).i, up = first(A, l => l.act === 'getUp').i;
  check('knock returns true and it is down, not stunned', A.got[30] === true && L[30].down === true && L[30].stun === 0 && !L[29].down);
  check('it is thrown back through the air and lands', land - 30 > 30 && land - 30 < 60 && L[30].x - L[land].x > 30, `${f2((land - 30) * DT)} s in the air, ${f1(L[30].x - L[land].x)} back`);
  check('it lies where it slid to a stop, then gets up', up > land + 30 && Math.hypot(L[up].vx, L[up].vy) < .01 && A.acts.join() === 'getUp', `${f2((up - land) * DT)} s on its back`);
  check('it does not move while it gets up', dn.filter(l => l.act === 'getUp').every(l => near(l.x, L[up].x, 1e-9) && near(l.z, 0, 1e-9)));
  check('with the stick held and sprint down it never steers', dn.every(l => l.vx <= .001));
  check('down is over when it stands, and its control is back', !L[end + 1].down && L[end + 1].act === null && L[end + 1].g && L[end + 40].vx > 80, `${f2((end - 29) * DT)} s from the blow; speed ${f1(L[end + 40].vx)} a third of a second on`);
  check('the whole of it takes between one and two and a half seconds', (end - 29) * DT > 1 && (end - 29) * DT < 2.5);
  check('the rig is down while it flies and lies, and gets up through the action', dn.filter(l => !l.act).every(l => l.rs.down === 1) && dn.filter(l => l.act && l.beat === 'lie').every(l => l.rs.down === 1) && dn.some(l => l.beat === 'kneel' && l.rs.pose === 'kneel') && L[end + 1].rs.down === undefined);
  const C = sim({ steps: 420, hits: hit });
  check('whatever the stick asks, it is the same until it stands', same(A, C, 30, end + 1) < 0, `parts at ${same(A, C, 30, end + 1)}`);
  const upAt = R => lastOf(R, l => l.down).i;
  const kip = sim({ steps: 420, go: i => ({ jumpPressed: i === land + 4 }), hits: hit }), air = sim({ steps: 420, go: i => ({ jumpPressed: i === 40 }), hits: hit });
  check('a jump press on the ground gets it up sooner', upAt(C) - upAt(kip) > 60 && !lastOf(kip, l => l.i > upAt(kip) && !l.g), `${f2((upAt(C) - upAt(kip)) * DT)} s sooner`);
  check('a press in the air does not', upAt(air) === upAt(C));
  const slow = sim({ steps: 600, hits: { 30: [{ x: 198, y: 72 }, { down: true, lie: 1.5 }] } }), quick = sim({ steps: 600, hits: { 30: [{ x: 198, y: 72 }, { down: true, lie: 0 }] } });
  check('lie: as long on its back as it is told', near((upAt(slow) - upAt(C)) * DT, 1.15, .03) && upAt(quick) < upAt(C), `${f2((upAt(slow) - upAt(C)) * DT)} s longer; none: ${f2((upAt(C) - upAt(quick)) * DT)} s shorter`);
  const st = sim({ steps: 420, hits: { 30: [{ x: 198, y: 72 }, { down: true, stun: 2 }] } });
  check('a hard hit has no stun of its own', st.log.every(l => l.stun === 0) && upAt(st) === upAt(C));
  check('every number a number', !A.nan && !C.nan && !kip.nan && !slow.nan && !quick.nan);
}

console.log('4. hits that miss');
{
  const P = { x: 198, y: 72 };
  const A = sim({ steps: 400, hits: { 60: [P, {}] } }), L = A.log, inv = span(A, l => l.inv), stun = span(A, l => l.stun > 0).length;
  check('hits miss from the blow until mercy after the flinch (.3 + .6 s)', inv[0].i === 60 && near(inv.length * DT, .9, .03) && inv[inv.length - 1].i - 59 === inv.length, `${f2(inv.length * DT)} s`);
  check('mercy waits for the flinch to end before it counts', span(A, l => l.stun > 0).every(l => l.mercy === .6) && L[60 + stun + 6].mercy < .6 && L[60 + stun + 6].mercy > .5);
  const B = sim({ steps: 400, hits: { 60: [P, {}], 70: [{ x: 168, y: 30 }, {}], 130: [{ x: 168, y: 30 }, { down: true }] } });
  check('a hit in the flinch or in the mercy time returns false and changes nothing', B.got[70] === false && B.got[130] === false && same(A, B, 0, 400) < 0 && B.log.every((l, i) => l.stun === L[i].stun && l.mercy === L[i].mercy && l.down === L[i].down));
  const C = sim({ steps: 400, hits: { 60: [P, {}], 180: [{ x: 168, y: 30 }, {}] } });
  check('once mercy is out a hit lands again', C.got[180] === true && C.log[200].y > 75 && C.log[181].stun > 0);
  const D = sim({ steps: 400, hits: { 60: [P, { mercy: 0 }], 100: [{ x: 168, y: 30 }, {}] } }), di = span(D, l => l.inv && l.i < 100);
  check('{ mercy: 0 }: hits miss in the flinch only', near(di.length * DT, .3, .02) && D.got[100] === true, `${f2(di.length * DT)} s`);
  const F = sim({ steps: 400, hits: { 60: [P, {}], 70: [{ x: 168, y: 30 }, { force: true }] } });
  check('{ force: true } lands all the same', F.got[70] === true && F.log[70].vy > 80 && near(F.log[70].stun, .3, .01));
  const H = sim({ steps: 500, hits: { 30: [P, { down: true }], 60: [P, {}], 150: [P, {}], 250: [P, {}] } }), hd = lastOf(H, l => l.down).i, hi = span(H, l => l.inv);
  check('down, hits miss until mercy after it stands', H.got[60] === false && H.got[150] === false && H.got[250] === false && hi[0].i === 30 && near((hi[hi.length - 1].i - hd) * DT, .6, .03) && hi.length === hi[hi.length - 1].i - 29, `${f2(hi.length * DT)} s in all`);
  // a dodge roll: hits miss in its safe part (6% to 40% of it), and land outside it
  const roll = at => { let got; const R = sim({ steps: 200, go: (i, h) => { if (i === 20) h.dodge(0); if (i === at) got = h.knock(Math.PI); } }); return { got, R }; };
  const mid = roll(35), late = roll(70), dur = .6 * 120;
  check('a hit in a roll\'s safe part misses, and the roll goes on', mid.got === false && mid.R.log[40].act === 'roll' && mid.R.log.every(l => l.stun === 0), `at ${f2((35 - 20) / dur)} of it`);
  check('one after it lands: the roll ends and it is shoved back', late.got === true && late.R.log[70].act === null && late.R.log[70].stun > 0 && late.R.log[75].vx < -60 && !late.R.nan, `at ${f2((70 - 20) / dur)} of it`);
  // carried by another mover
  { const map = new E.TileMap({ rows: OPEN, legend: LEGEND, types: TYPES }), big = new E.Mover({ x: 168, y: 72, grab: true }), small = new E.Mover({ x: 180, y: 72 });
    big.update(DT, map, {}); small.update(DT, map, {}); const took = big.take(small); for (let i = 0; i < 60; i++) { big.update(DT, map, {}); small.update(DT, map, {}); }
    const a = small.knock(P), b = small.knock(P, { force: true }), z = small.z;
    check('a carried body takes no hit, forced or not', took && a === false && b === false && small.heldBy === big && small.stun === 0 && z > 20);
    const c = big.knock({ x: 138, y: 72 }); for (let i = 0; i < 240; i++) { big.update(DT, map, {}); small.update(DT, map, {}); }
    check('its carrier does, and drops it', c === true && big.holding === null && small.heldBy === null && small.onGround && small.z === 0 && small.x > 168 && big.x > 180, `the carried one comes down at x ${f1(small.x)}`); }
}

console.log('5. a hit ends what it was doing');
{
  const settle = R => { const l = R.log[R.log.length - 1]; return l.g && !l.act && l.stun === 0 && !l.down && !R.nan; };
  const climb = sim({ rows: WALL, o: { climbAny: true }, steps: 700, go: (i, h, R) => { if (h.wall && h.z > 30 && !R.at) { R.at = i; R.z = h.z; R.ok = h.knock([-1, 0]); } return R.at ? {} : { move: h.wall ? [0, -1] : [1, 0], jumpPressed: i === 60 || (!h.wall && i > 60 && i % 20 === 0) }; } });
  check('off a wall it climbs: it lets go, is thrown clear and comes down', climb.ok === true && climb.hero.wall === null && climb.log[climb.at].stun > 0 && climb.log[climb.at + 5].x < climb.log[climb.at].x && settle(climb) && climb.hero.z === 0, `hit ${f1(climb.z || 0)} up the wall`);
  const glide = sim({ rows: TOWER, o: { x: 60, y: 40, z: 220, glide: true }, steps: 700, go: (i, h, R) => { if (h.gliding && !R.at && i > 150) { R.at = i; R.ok = h.knock([0, 1]); } return R.at ? {} : { move: [1, 0], jumpPressed: i === 100 }; } });
  check('out of a glide: it closes and it falls', glide.ok === true && glide.log[glide.at].stun > 0 && glide.hero.gliding === false && glide.log.slice(glide.at).every(l => !l.rs.hang) && settle(glide), `hit at step ${glide.at}`);
  const dive = sim({ o: { acrobatics: true }, steps: 400, go: (i, h, R) => { if (h.trick === 'dive' && !R.at && i > 70) { R.at = i; R.ok = h.knock(Math.PI); } return R.at ? {} : { move: [1, 0], divePressed: i === 60 }; } });
  check('out of a dive', dive.ok === true && dive.log[dive.at].stun > 0 && dive.hero.trick === null && !dive.log.slice(dive.at).some(l => l.rs.dive !== undefined || l.rs.slide) && settle(dive));
  const slam = sim({ rows: TOWER, o: { x: 60, y: 40, z: 220, acrobatics: true }, steps: 500, go: (i, h, R) => { if (h.trick === 'slam' && !R.at && h.z < 150) { R.at = i; R.ok = h.knock([0, 1], { down: true }); } return R.at ? {} : { move: [1, 0], crouch: i > 110 }; } });
  check('out of a slam', slam.ok === true && slam.hero.trick === null && slam.hero.slammed === false && slam.log[slam.at].down && settle(slam), `hit at step ${slam.at}`);
  const crate = new E.Body({ x: 182, y: 72, z: 0, r: 5, h: 10 });
  const carry = sim({ o: { grab: true }, things: [crate], steps: 400, go: (i, h, R) => { if (i === 5) R.took = h.take(crate); if (i === 120) { R.held = h.holding === crate; R.ok = h.knock({ x: 198, y: 72 }); R.vx = crate.vx; R.vz = crate.vz; } } });
  check('with its hands full: the thing drops, the way it was hit', carry.took && carry.held && carry.ok === true && carry.hero.holding === null && crate.heldBy === null && carry.vx < -10 && carry.vz > 0 && crate.onGround && crate.x < 182 && !carry.hero.lifting, `the crate lands at x ${f1(crate.x)}`);
  const act = sim({ rows: ROOF, o: { x: 150, y: 40 }, steps: 500, go: (i, h, R) => { if (h.action && h.action.name === 'climbUp' && h.action.beat === 'pull' && !R.at) { R.at = i; R.ok = h.knock([1, 0]); } return R.at ? {} : { move: [-1, 0], jumpPressed: i > 40 && i % 15 === 0 }; } });
  check('out of a climb up a ledge: the action ends and it drops back', act.ok === true && act.log[act.at].act === null && act.log[act.at].stun > 0 && settle(act) && act.hero.z === 0 && act.hero.x > 112, `at x ${f1(act.hero.x)}`);
  const sneak = sim({ steps: 300, go: () => ({ move: [1, 0], crouch: true }), hits: { 60: [Math.PI, {}] } }), ss = span(sneak, l => l.stun > 0);
  check('sneaking: it stays down through the flinch, and sneaks on after', sneak.log[59].rs.crouch === true && ss.every(l => l.rs.crouch === true) && sneak.hero.crouch === true && near(sneak.log[299].vx, 32, .5));
}

console.log('6. where it lands');
{
  const off = sim({ rows: ROOF, o: { x: 100, y: 40, z: 36 }, steps: 500, hits: { 20: [[1, 0], { down: true }] } }), fl = first(off, l => l.fell > 0 && l.i > 20);
  check('thrown off a ledge it falls to the floor below, and the fall is reported', !!fl && fl.fell >= 36 && fl.z === 0 && fl.x > 117, fl ? `fell ${f1(fl.fell)} to x ${f1(fl.x)}` : 'no fall');
  check('it lands on its back there, with no landing roll, and gets up', off.acts.join() === 'getUp' && off.hero.z === 0 && !off.hero.downed && !off.nan, off.acts.join());
  const tall = sim({ rows: TOWER, o: { x: 70, y: 40, z: 220 }, steps: 700, hits: { 20: [[1, 0], {}] } }), th = first(tall, l => l.hurt);
  check('off a tower: the fall hurts as any fall that deep', !!th && th.fell >= 220 && tall.hero.z === 0 && tall.acts.length === 0, th ? `fell ${f1(th.fell)}` : 'not hurt');
  const mid = sim({ rows: TOWER, o: { x: 70, y: 40, z: 220 }, steps: 700, go: (i, h, R) => { if (!h.onGround && h.z < 150 && !R.at) { R.at = i; R.ok = h.knock([0, 1]); } return { move: R.at ? [0, 0] : [1, 0] }; } }), mf = first(mid, l => l.fell > 0 && l.i > mid.at);
  check('a hit in a fall takes nothing off the fall', mid.ok === true && !!mf && mf.fell >= 219 && mf.hurt, mf ? `fell ${f1(mf.fell)}` : 'no fall');
  const wet = sim({ rows: POOL, steps: 400, hits: { 20: [[-1, 0], { down: true, speed: 200 }] }, go: (i, h, R) => { if (i === 300) { R.before = [h.inHazard, h.downed, h.x]; R.tries = [h.knock({ x: 0, y: 40 }), h.knock({ x: 0, y: 40 }, { force: true })]; h.respawn(); R.after = [h.inHazard, h.downed, h.stun, h.mercy, h.x, h.action]; } return { move: i > 300 ? [1, 0] : [0, 0] }; } });
  check('thrown into deep water it is in the hazard, and lies there', wet.before && wet.before[0] === true && wet.before[1] === true && wet.before[2] < 64 && wet.acts.length === 0, String(wet.before));
  check('in the hazard a hit misses (a forced one lands)', wet.tries && wet.tries[0] === false && wet.tries[1] === true, String(wet.tries));
  check('respawn() puts it back on its feet with the knock cleared', wet.after && wet.after[0] === false && wet.after[1] === false && wet.after[2] === 0 && wet.after[3] === 0 && near(wet.after[4], 120, .01) && wet.after[5] === null && wet.log[399].vx > 80 && !wet.hero.invulnerable);
  const wall = sim({ rows: WALL, o: { x: 96, y: 40 }, steps: 400, hits: { 20: [[1, 0], { down: true, speed: 300 }] } });
  check('thrown at a wall it stops at it', Math.max(...wall.log.map(l => l.x)) <= 107.01 && wall.hero.z === 0 && !wall.hero.downed && wall.acts.join() === 'getUp' && !wall.nan, `no farther than x ${f1(Math.max(...wall.log.map(l => l.x)))}`);
  const edge = sim({ o: { x: 12, y: 72 }, steps: 400, hits: { 20: [[-1, 0], { speed: 300 }] } });
  check('and at the map\'s edge', Math.min(...edge.log.map(l => l.x)) >= 4.99 && edge.hero.stun === 0 && !edge.nan, `no farther than x ${f1(Math.min(...edge.log.map(l => l.x)))}`);
  const up = sim({ rows: ROOF, o: { x: 132, y: 40 }, steps: 500, hits: { 20: [[-1, 0], { down: true, up: 320, speed: 60 }] } });
  check('thrown up onto a roof it lands and gets up there', up.hero.z === 36 && up.hero.x < 112 && !up.hero.downed && up.acts.join() === 'getUp', `at x ${f1(up.hero.x)}, z ${f1(up.hero.z)}`);
}

console.log('7. beside the rest');
{
  const P = { x: 198, y: 72 }, LV = ['push', 'teeter', 'pant', 'balance', 'stretch', 'sit', 'doze', 'tap', 'flail', 'look'];
  const live = sim({ o: { lively: true }, steps: 120 * 9, hits: { 600: [P, { down: true }] } }), kn = span(live, knocked);
  check('lively: it was fidgeting, and nothing of that shows while it is knocked', live.log[599].rs.look !== undefined || live.hero.idle >= 0 && live.log.slice(480, 600).some(l => LV.some(k => l.rs[k])) && kn.length > 100 && kn.every(l => !LV.some(k => l.rs[k])));
  check('its idle time starts again from the blow', live.hero.idle > 0 && live.hero.idle < (120 * 9 - 600) * DT - 1, `${f1(live.hero.idle)} s idle at the end`);
  const slide = sim({ steps: 300, hits: { 20: [[1, 0], { speed: 150, up: 0 }] } }).hero.x - 168;   // (how far such a shove slides it)
  const edge = sim({ rows: ROOF, o: { x: 112.5 - slide, y: 40, z: 36, lively: true }, steps: 300, hits: { 20: [[1, 0], { speed: 150, up: 0 }] } });
  check('slid to the very edge of a roof by a hit, it teeters there once the flinch is over', edge.hero.z === 36 && !!edge.hero.teetering && span(edge, l => l.stun > 0).every(l => !l.rs.teeter) && edge.keys.has('teeter'), `slid ${f1(slide)} to x ${f1(edge.hero.x)}`);
  const chain = sim({ o: { acrobatics: true }, steps: 400, go: (i, h, R) => { if (i > 62 && h.onGround && !R.at) { R.at = i; R.n = h.jumpN; R.ok = h.knock(Math.PI); R.n2 = h.jumpN; } return { move: [1, 0], jumpPressed: i === 60 || i === 200 }; } }), j2 = chain.log[210];
  check('acrobatics: a hit ends a chain of jumps, and the next jump is a first one', chain.n === 1 && chain.ok === true && chain.n2 === 0 && !j2.g && chain.hero.jumpN <= 1 && !chain.log.slice(200, 260).some(l => l.rs.flip !== undefined || l.rs.reach), `jumpN ${chain.n} then ${chain.n2}`);
  const crate = new E.Body({ x: 150, y: 72, z: 0, r: 5, h: 10 }), tries = {};
  const hands = sim({ o: { grab: true, acrobatics: true }, things: [crate], steps: 500, hits: { 20: [P, {}], 200: [{ x: 120, y: 72 }, { down: true }] }, go: (i, h) => { if (i === 30) tries.stun = [h.take(crate, 60), h.dodge(0), h.dive(0)]; if (i === 260) tries.down = [h.take(crate, 60), h.dodge(0), h.dive(0)]; if (i === 170) tries.free = h.take(crate, 60); } });
  check('no take, dodge or dive while it flinches or is down', tries.stun.join() === 'false,,false' && tries.down.join() === 'false,,false' && hands.acts.join() === 'getUp', `${tries.stun.join('/')} and ${tries.down.join('/')}`);
  check('between the two it takes the crate, and the second hit knocks it out of its hands', tries.free === true && hands.got[200] === true && hands.hero.holding === null && crate.heldBy === null && crate.onGround);
  const over = sim({ steps: 300, hits: { 20: [P, {}] }, go: (i, h, R) => { if (i === 30) R.a = h.play('roll', { dir: 0, dist: 30 }); return { move: i > 30 ? [0, 1] : [0, 0] }; } });
  check('an action the game plays over a flinch has the body, and the flinch is over', over.log[31].act === 'roll' && over.log[31].stun === 0 && over.log[60].act === 'roll' && over.acts.join() === 'roll' && near(over.log[150].vy, 85, .5));
  const over2 = sim({ steps: 400, hits: { 20: [P, { down: true }] }, go: (i, h) => { if (i === 100) h.play('roll', { dir: Math.PI, dist: 30 }); return { move: i > 100 ? [0, 1] : [0, 0] }; } });
  check('and over a body that lies down: it is up when the action ends', over2.acts.join() === 'roll' && over2.log[101].down === false && near(over2.log[230].vy, 85, .5) && !over2.nan, over2.acts.join());
  const plat = new E.Mover({ x: 168, y: 72 });
  check('a body with the fields of its own choosing starts unknocked', plat.stun === 0 && plat.downed === false && plat.mercy === 0 && plat.invulnerable === false && new E.Mover({ mercy: 2 }).invulnerable === true);
}

console.log('8. the figure');
{
  const P = { x: 198, y: 72 };
  const A = sim({ steps: 700, hits: { 240: [P, { down: true }] } }), L = A.log, stand = L[239].head, lie = first(A, l => l.act === 'getUp').i, dn = lastOf(A, l => l.down).i;
  check('every joint a number, every step', !A.nan);
  check('standing, its head is high; on its back, it is at the floor', stand > 20 && L[lie].head < 8, `${f1(stand)} standing, ${f1(L[lie].head)} lying`);
  check('in the air it is already going over', L[262].head < stand - 4 && !L[262].g, `${f1(L[262].head)} a quarter second after the blow`);
  check('it rises as it gets up', L[lie + 60].head > L[lie].head + 4 && L[dn].head > L[lie + 60].head, `${f1(L[lie].head)}, ${f1(L[lie + 60].head)}, ${f1(L[dn].head)}`);
  check('on its feet again it stands as it stood', near(L[699].head, stand, .6) && L[699].act === null, `${f1(L[699].head)} against ${f1(stand)}`);
  const B = sim({ steps: 400, hits: { 240: [P, {}] } }), bs = span(B, l => l.stun > 0);
  const hx = i => { return B.log[i]; };
  check('a flinch throws its head back and leaves it on its feet', !B.nan && Math.min(...bs.map(l => l.head)) > stand - 12 && near(hx(399).head, stand, .6), `lowest ${f1(Math.min(...bs.map(l => l.head)))}`);
}

// a plateau 36 high in two halves, a gap between them that two beams cross; a hole, walls and a tower on it, deep water in it; the floor round it
const ROWS = [row('c'.repeat(32)), ...[
  ['cccccccccccc', '....', 'ccccccTTcccccccc'], ['cccc.ccccccc', 'cccc', 'ccccccccccc.cccc'], ['cccc.ccccccc', '....', 'cccccccc..dd.ccc'],
  ['ccccccccTccc', '....', 'cccccccc..dd.ccc'], ['ccccccccTccc', 'cccc', 'ccc~~ccc.....ccc'], ['cccccccccccc', '....', 'ccc~~ccccccccccc']].map(p => row(p.join(''))),
  blank, row('..@.....aa....bb.......#........'), blank];
const rnd = seed => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const UP = { x: 40, y: 40, z: 36 }, TOP = { x: 432, y: 64, z: 220 }, BM = { x: 200, y: 40, z: 36 };   // on the plateau; on the tower; on a beam
const SHORT = { staminaMax: 60, staminaRegen: 10, tire: { climb: 9, climbJump: 14, glide: 6, sprint: 40 } };
/** a random run with random hits: runs, walks, rests, jumps, dives, sneaking, takes and throws; a hit about every
 *  rate steps, light or hard, from a point near it, some of them forced. The same seed asks the same at every step */
function wander(seed, o, { steps = 14000, rate = 240, hit = true, forced = true } = {}) {
  const r = rnd(seed), q = rnd(seed * 7 + 1), things = o.grab ? [new E.Body({ x: 56, y: 24, z: 36, r: 5, h: 10 }), new E.Body({ x: 200, y: 136, r: 5, h: 10 })] : [];
  let hold = 0, rest = 0, c = { move: [0, 0] }, since = 0, wasDown = false, struck = false;
  const S = { light: 0, hard: 0, miss: 0, forced: 0, ups: 0, kips: 0, falls: 0, wet: 0, drops: 0, walls: 0, glides: 0, tricks: 0, acts: 0, longest: 0, upInAir: 0, out: 0, neg: 0, lone: 0, onWall: 0 };
  const R = sim({ rows: ROWS, o, things, steps, go: (i, h, R) => {
    struck = false;
    if (h.inHazard) { if (h.stun > 0 || h.downed) S.wet++; h.respawn(); struck = true; }
    if (h.wall) S.onWall++;
    for (const t of things) if (t.inHazard || (!t.heldBy && t.z <= 2 && R.map.floorAt(t.x, t.y) === 'water')) { t.x = 40; t.y = 136; t.z = 0; t.vx = t.vy = t.vz = 0; t.thrown = null; }
    // the hit (its own random numbers, so that hit or not the stick asks the same)
    const a = q(), b = q(), d = q(), e = q();
    if (a < 1 / rate) {
      const ang = b * Math.PI * 2, from = d < .7 ? { x: h.x + Math.cos(ang) * 20, y: h.y + Math.sin(ang) * 20 } : d < .85 ? ang : [Math.cos(ang) * 3, Math.sin(ang) * 3], hard = e < .45, force = forced && e > .93;
      const st = { wall: !!h.wall, glide: h.gliding, trick: !!h.trick, act: !!h.action, hold: !!h.holding, kn: h.stun > 0 || h.downed };
      const ok = hit ? h.knock(from, Object.assign(hard ? { down: true } : {}, force ? { force: true } : {}, d > .95 ? { turn: false } : {})) : false;
      if (ok) { S[hard ? 'hard' : 'light']++; since = 0; struck = true; if (force && st.kn) S.forced++; if (st.wall) S.walls++; if (st.glide) S.glides++; if (st.trick) S.tricks++; if (st.act) S.acts++; if (st.hold) S.drops++; if (h.wall || h.gliding || h.trick || h.action || h.holding) S.lone++; }
      else S.miss++;
    }
    if (rest > 0) { rest--; return { move: [0, 0], jumpPressed: r() < .012 }; }
    if (hold-- <= 0) {
      const a2 = Math.floor(r() * 8) * Math.PI / 4, m = r(), n = r();
      hold = 6 + Math.floor(r() * 110);
      if (m < .12) { rest = n < .3 ? 120 * 3 : 20 + Math.floor(n * 120); c = { move: [0, 0] }; return c; }
      c = { move: m < .4 ? [Math.round(Math.cos(a2)) * .5, Math.round(Math.sin(a2)) * .5] : [Math.round(Math.cos(a2)), Math.round(Math.sin(a2))], sprint: n < .45, crouch: m > .96 };
    }
    const j = r(), dv = r(), k = r(), w = r();
    c.jumpPressed = j < .012; c.divePressed = dv < .004;
    if (things.length) { if (k < .02 && !h.holding) { for (const t of things) if (h.take(t, 40)) break; } else if (k < .024 && h.holding) h.toss(w < .5 ? {} : { dir: w * 12.5664 }); else if (k < .027 && h.holding) h.putDown(); }
    return c;
  }, each: (i, h, rs, R) => {
    const kn = h.stun > 0 || h.downed;
    if (kn) { since++; S.longest = Math.max(S.longest, since); if (h.fell > 20) S.falls++; } else since = 0;
    if (wasDown && !h.downed && !struck) { S.ups++; const p = R.log[i - 1]; if (p.act !== 'getUp' || !p.g) S.upInAir++; }   // (up by itself, not by a forced hit or respawn(): out of the get-up, off the ground it lay on)
    if (h.downed && h.action && h.action.name === 'getUp' && h.action.o.speed > 1 && h.action.t === 0) S.kips++;
    if (h.x < h.r - .01 || h.y < h.r - .01 || h.x > R.map.w * R.map.T - h.r + .01 || h.y > R.map.h * R.map.T - h.r + .01) S.out++;
    if (h.stun < 0 || h.mercy < 0) S.neg++;
    if (kn && (h.wall || h.gliding || h.trick || h.holding || h.crouch || h.sprinting)) S.lone++;
    wasDown = h.downed;
  } });
  R.S = S; return R;
}

console.log('9. a body nobody hits is left alone');
{
  const sets = [[3, UP], [5, Object.assign({ acrobatics: true }, UP)], [9, Object.assign({ climbAny: true, glide: true }, SHORT, TOP)], [13, Object.assign({ grab: true }, UP)], [17, Object.assign({ lively: true, acrobatics: true, grab: true, climbAny: true }, SHORT, BM)]];
  for (const [seed, o] of sets) {
    const miss = wander(seed, Object.assign({ mercy: 1e9 }, o), { steps: 9000, rate: 40, forced: false }), none = wander(seed, o, { steps: 9000, rate: 40, hit: false });
    const at = same(miss, none, 0, 9000), what = Object.keys(o).filter(k => !['x', 'y', 'z', 'staminaRegen', 'tire'].includes(k)).join(', ').replace('staminaMax', 'stamina');
    check(`hits that all miss give the same run as none at all (${what || 'a plain body'})`, at < 0 && miss.S.miss > 150 && miss.S.light + miss.S.hard === 0 && miss.acts.join() === none.acts.join() && miss.log.every(l => l.stun === 0 && !l.down), at < 0 ? `${miss.S.miss} hits missed` : `they part at step ${at}`);
  }
}

console.log('10. random input and random hits');
{
  const sets = [[11, UP], [23, Object.assign({ acrobatics: true }, BM)], [37, Object.assign({ climbAny: true, glide: true }, SHORT, TOP)], [41, Object.assign({ grab: true }, SHORT, UP)], [53, Object.assign({ acrobatics: true, climbAny: true, glide: true, grab: true, lively: true, staminaMax: 50 }, UP)], [67, Object.assign({ lively: true }, SHORT, TOP)], [71, {}], [83, Object.assign({ climbAny: true, glide: true }, BM)]];
  const runs = sets.map(([s, o]) => wander(s, o)), again = wander(11, UP), t = {};
  for (const R of runs) for (const k in R.S) t[k] = k === 'longest' ? Math.max(t[k] || 0, R.S[k]) : (t[k] || 0) + R.S[k];
  check('no number that is not one', runs.every(R => !R.nan), runs.map(R => R.nan).join(' '));
  check('light hits and hard ones landed, and others missed', t.light > 80 && t.hard > 80 && t.miss > 20 && t.forced > 0, `${t.light} light, ${t.hard} hard, ${t.miss} missed, ${t.forced} forced on a knocked body`);
  check('they landed on a glide, a trick, an action and a carry along the way', t.glides > 0 && t.tricks > 0 && t.acts > 0 && t.drops > 0, `${t.glides} gliding, ${t.tricks} in a trick, ${t.acts} in an action, ${t.drops} carrying, ${t.walls} on a wall`);
  check('a knocked body never climbs, glides, tricks, carries, sneaks or sprints', t.lone === 0, `${t.lone} steps`);
  check('it got up every time, off the ground it lay on, some of them sooner on a jump press', t.ups > 60 && t.upInAir === 0 && t.kips > 0, `${t.ups} times up, ${t.kips} of them quick`);
  check('it was knocked off ledges and into the water too', t.falls > 0 && t.wet > 0, `${t.falls} falls, ${t.wet} times into the water`);
  check('it always has its control back within four seconds of the last blow', t.longest < 480, `longest ${f2(t.longest * DT)} s`);
  check('it stays on the map, and its timers never run below zero', t.out === 0 && t.neg === 0);
  check('the same seed gives the same run', runs[0].path.length === again.path.length && runs[0].path.every((v, i) => v === again.path[i]) && runs[0].acts.join() === again.acts.join());
  check('no warning in any of it', !warns.length, warns[0]);
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ${problems.join('\n  ')}` : "\nok: the Mover's hits pass");
process.exit(problems.length ? 1 : 0);
