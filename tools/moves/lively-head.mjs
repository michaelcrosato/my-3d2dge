// The lively head suite (engine/my-3d2dge.js: the reaction 'head' of a lively body, sections 16c and 17g, through the
// head turn of section 11b): where the head of a body left to itself looks, each case scripted with no browser, at
// the engine's own 120 steps a second.
//   1. off unless asked: a body without lively, and a lively one with { head: false }, give the rig no lookAt and the
//      head never turns, while the other reactions go on
//   2. in the air (both bodies): up as it rises, down at its landing as it falls, ahead again on the ground; a long
//      fall looks down
//   3. at a drop: down it. A Platformer with the drop behind it looks over the shoulder the camera sees; a Mover looks
//      at a point below the edge, whichever way it faces
//   4. the Platformer's own: up held (standing, on the run, in the air), down held, a wall slide, a hard landing, a push
//   5. the Mover's own: its head leads a turn, less for a body that turns fast, not at all when the game turns it; down
//      along a beam and into a wall; sneaking it leads a turn too
//   6. left alone: ahead at first, then it looks about, the same looks at the same moments run after run; the glance
//      goes head first, the stretch tips it back, the tap looks out of the screen in every view; a doze and panting
//      leave the head alone
//   7. the game's own lookAt wins, and lookAt: null holds the head ahead
//   8. it moves nothing: the same random input with the head and without gives the same run and the same joints
//   9. random input: every number is one, the head never past the neck's limits, never whipped round
// Usage: node tools/moves/lively-head.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, SEC = 120, T = 16, YAW = 1.25, UP = .7, DOWN = .6;   // (the neck's limits: section 11b)
const f2 = v => (+v).toFixed(2), deg = r => Math.round(r * 180 / Math.PI) + ' deg', near = (a, b, e = .02) => Math.abs(a - b) <= e;
const angDiff = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
/** a drawing surface that keeps nothing but the numbers it was given */
const pen = () => { const calls = []; return new Proxy({}, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : (...a) => { calls.push(a); }, set: (t, k, v) => { t[k] = v; return true; } }); };
const show = L => L === undefined ? 'none' : L === 'camera' ? 'camera' : Array.isArray(L) ? '[' + L.map(f2).join(', ') + ']' : L === null ? 'null' : `{ yaw ${f2(L.yaw || 0)}, pitch ${f2(L.pitch || 0)} }`;

// --- the side views' body ---
const W = 40, prow = f => { const a = Array(W).fill(' '); f(a); return a.join(''); }, air = n => Array(n).fill(' '.repeat(W)), ground = '#'.repeat(W);
const P_FLAT = [...air(7), prow(a => { a[6] = '@'; }), ground];
const P_WALL = [...Array(7).fill(prow(a => { a[12] = '#'; })), prow(a => { a[6] = '@'; a[12] = '#'; }), ground];   // a wall at column 12
const P_GAP = [...air(6), prow(a => { a[6] = '@'; }), ...Array(6).fill('#'.repeat(12) + '    ' + '#'.repeat(W - 16)), ground];   // ground, a gap from x 192 to 256, ground
const P_TALL = [...air(3), prow(a => { a[4] = '@'; }), ...Array(15).fill('#'.repeat(8) + ' '.repeat(W - 8)), ground];   // a drop of 15 tiles
const P_SHAFT = [...Array(18).fill(prow(a => { a[4] = a[12] = '#'; })), prow(a => { a[4] = a[12] = '#'; a[6] = '@'; }), ground];
const P_MIX = [...air(4), prow(a => { a[30] = a[31] = '#'; }), prow(a => { a[20] = '#'; a[30] = a[31] = '#'; }), prow(a => { a[6] = '@'; a[12] = a[13] = '#'; a[20] = '#'; a[30] = a[31] = '#'; }), '#'.repeat(24) + '   ' + '#'.repeat(W - 27), ground];
const HERO = { w: 9, h: 28, run: 95, jump: 300 };
/** run a Platformer: go(i, hero) is step i's intent; view: draw the rig that way every fourth step (so it knows where
 *  the camera is); extra(i, hero): the game's own rig state. Gives the steps, each { L, yaw, pitch, rs, and the body's
 *  state } */
function pf({ rows = P_FLAT, o = {}, go = () => ({}), steps, view, extra, seed = 7, g }) {
  const map = new E.PlatformMap({ rows, legend: { '#': 1, '@': 'hero' }, types: { 1: {} } }), at = map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, { lively: true }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed }), log = [];
  for (let i = 0; i < steps; i++) {
    hero.update(DT, map, go(i, hero) || {}); map.update(DT);
    const rs = hero.rigState(extra ? extra(i, hero) : undefined); rig.update(DT, rs);
    if (view && i % 4 === 0) rig.draw(g || pen(), 100, 100, E.VIEWS[view]);
    log.push({ i, L: rs.lookAt, has: 'lookAt' in rs, yaw: rig.headYaw, pitch: rig.headPitch, rs, x: hero.x, z: hero.z, vz: hero.vz, g: hero.onGround, te: hero.teetering, looking: hero.looking, ws: hero.wallSliding, hard: hero.landedHard, fid: hero.fidget, idle: hero.idle, fall: hero.falling, push: hero.pushing, crouching: hero.crouching, J: JSON.stringify(rig.J), body: [hero.x, hero.z, hero.vx, hero.vz, hero.facing].join() });
  }
  log.hero = hero; log.rig = rig; log.level = map; return log;
}

// --- the ground views' body ---
const TYPES = { 4: { h: 100 }, 5: { h: 36 }, 6: { h: 220 }, 2: { h: 12 }, 3: { h: 24 } }, LEGEND = { T: 4, c: 5, d: 6, a: 2, b: 3, '@': 'hero' };
const mrow = (s, n = 34) => s + '.'.repeat(n - s.length), blank = mrow('');
const M_FLAT = [...Array(6).fill(blank), mrow('..........@'), ...Array(6).fill(blank)];
const M_WALL = [blank, mrow('.......T'), mrow('..@....T'), mrow('.......T'), blank];   // a wall 100 high, five cells ahead
const M_ROOF = [blank, mrow('..ccccc'), mrow('..ccccc'), mrow('..ccccc'), blank];      // a top 36 high: its edges at x 32 and 112, y 16 and 64
const M_BEAM = [blank, blank, mrow('..ccccccccccc'), blank, blank];                  // a top 36 high and one cell wide
const M_TOWER = [blank, mrow('..ddd'), mrow('..ddd'), mrow('..ddd'), blank];            // a top 220 high: a long fall
const M_MIX = [blank, mrow('...ccc.....T....aa....bb'), mrow('...ccc..@..T....aa....bb'), mrow('...ccc.....T..........bb'), blank, mrow('......ccccccc'), blank, mrow('...ddd'), mrow('...ddd'), blank];
/** run a Mover, as pf runs a Platformer; after(i, hero): what the game does to the body after its step */
function mv({ rows = M_FLAT, o = {}, go = () => ({}), steps, view, extra, after, seed = 7, g }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 40 };
  const hero = new E.Mover(Object.assign({ x: at.x, y: at.y, r: 5, lively: true }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed }), log = [];
  for (let i = 0; i < steps; i++) {
    hero.update(DT, map, go(i, hero) || {}); if (after) after(i, hero);
    const rs = hero.rigState(extra ? extra(i, hero) : undefined); rig.update(DT, rs);
    if (view && i % 4 === 0) rig.draw(g || pen(), 100, 100, E.VIEWS[view]);
    log.push({ i, L: rs.lookAt, has: 'lookAt' in rs, yaw: rig.headYaw, pitch: rig.headPitch, rs, x: hero.x, y: hero.y, z: hero.z, vz: hero.vz, g: hero.onGround, f: hero.facing, te: hero.teetering, bal: hero.balancing, push: hero.pushing, pant: hero.panting, fid: hero.fidget, idle: hero.idle, fall: hero.falling, J: JSON.stringify(rig.J), body: [hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].join() });
  }
  log.hero = hero; log.rig = rig; return log;
}
const max = (a, f) => a.reduce((m, l) => Math.max(m, f(l)), -Infinity), min = (a, f) => a.reduce((m, l) => Math.min(m, f(l)), Infinity);
const still = a => a.every(l => l.yaw === 0 && l.pitch === 0), noKey = a => a.every(l => !l.has);
const fids = a => [...new Set(a.map(l => l.fid).filter(Boolean))].join(', ');

console.log('1. off unless asked');
{
  const busy = i => ({ x: i > 60 && i < 200 ? 1 : 0, jump: i > 120 && i < 160, jumpPressed: i === 121, up: i > 260 && i < 330 });
  const plain = pf({ o: { lively: false }, go: busy, steps: 22 * SEC }), off = pf({ o: { lively: { head: false } }, go: busy, steps: 22 * SEC }), on = pf({ go: busy, steps: 22 * SEC });
  check('a Platformer without lively gives the rig no lookAt and its head never turns', noKey(plain) && still(plain));
  check('nor does a lively one with { head: false }, whose other reactions go on', noKey(off) && still(off) && off.some(l => l.looking) && ['glance', 'stretch', 'tap'].every(k => off.some(l => l.fid === k)), 'it showed ' + fids(off) + ' and looked up');
  check('a lively one does: its rig state carries a lookAt and its head turns', on.some(l => l.L) && on.some(l => Math.abs(l.yaw) > .2) && on.some(l => Math.abs(l.pitch) > .2), `${on.filter(l => l.L).length} of ${on.length} steps with a lookAt`);
  check('and with the head or without, it shows the same reactions at the same steps', on.every((l, i) => l.fid === off[i].fid && l.looking === off[i].looking && l.body === off[i].body));
  const mbusy = i => ({ move: i > 60 && i < 200 ? [1, 0] : i >= 200 && i < 260 ? [0, 1] : [0, 0], jumpPressed: i === 121 });
  const mplain = mv({ o: { lively: false }, go: mbusy, steps: 22 * SEC }), moff = mv({ o: { lively: { head: false } }, go: mbusy, steps: 22 * SEC }), mon = mv({ go: mbusy, steps: 22 * SEC });
  check('a Mover without lively gives the rig no lookAt and its head never turns', noKey(mplain) && still(mplain));
  check('nor does a lively one with { head: false }, whose other reactions go on', noKey(moff) && still(moff) && ['glance', 'stretch', 'tap'].every(k => moff.some(l => l.fid === k)), 'it showed ' + fids(moff));
  check('a lively one does', mon.some(l => l.L) && mon.some(l => Math.abs(l.yaw) > .2) && mon.some(l => Math.abs(l.pitch) > .2), `${mon.filter(l => l.L).length} of ${mon.length} steps with a lookAt`);
  check('and with the head or without, it shows the same reactions at the same steps', mon.every((l, i) => l.fid === moff[i].fid && l.body === moff[i].body));
}

console.log('2. in the air');
{
  for (const [name, R] of [['a Platformer', pf({ go: i => ({ jump: i >= 30 && i < 90, jumpPressed: i === 30 }), steps: 3 * SEC })], ['a Mover', mv({ go: i => ({ move: [i > 10 && i < 100 ? .6 : 0, 0], jumpPressed: i === 40 }), steps: 3 * SEC })]]) {
    const up = R.filter(l => !l.g && l.vz > 60), down = R.filter(l => !l.g && l.vz < -60), flight = R.filter(l => !l.g), land = flight[flight.length - 1].i + 1;
    const hi = max(flight, l => l.pitch), lo = min(R.slice(flight[0].i, land + 20), l => l.pitch), hiAt = R.find(l => l.pitch === hi).i, loAt = R.find(l => l.pitch === lo).i;
    check(`${name}'s jump: its lookAt is up while it rises and down while it falls`, up.length > 10 && down.length > 10 && up.every(l => l.L && l.L.pitch > 0) && down.every(l => l.L && l.L.pitch < 0), `${up.length} steps rising, ${down.length} falling`);
    check('the head tips up, then down toward its landing', hi > .12 && lo < -.12 && hiAt < loAt, `up ${deg(hi)} at step ${hiAt}, down ${deg(lo)} at step ${loAt}`);
    const after = R.slice(land + 100, land + 190);
    check('and a second after it lands it is exactly ahead again', after.length === 90 && still(after), `landed at step ${land}`);
  }
  const P = pf({ rows: P_TALL, go: i => ({ x: i < 80 ? 1 : 0 }), steps: 3.5 * SEC }), fl = P.filter(l => l.rs.flail), M = mv({ rows: M_TOWER, o: { x: 56, y: 40, z: 220 }, go: i => ({ move: [i > 10 && i < 120 ? .6 : 0, 0] }), steps: 3 * SEC }), mfl = M.filter(l => l.rs.flail);
  check('a Platformer\'s long fall: flailing, it looks down at what is coming', fl.length > 30 && fl.every(l => l.L && l.L.pitch === -.5) && min(fl, l => l.pitch) < -.4, `${fl.length} steps, down ${deg(min(fl, l => l.pitch))}`);
  check('a Mover\'s long fall the same', mfl.length > 30 && mfl.every(l => l.L && l.L.pitch === -.5) && min(mfl, l => l.pitch) < -.4, `${mfl.length} steps, down ${deg(min(mfl, l => l.pitch))}`);
}

console.log('3. at a drop');
{
  // a Platformer at each edge of a gap, facing each way, drawn side on (the camera sees one of its hands)
  const at = (x, facing, view) => pf({ rows: P_GAP, o: { x, facing }, steps: 2 * SEC, view });
  const aR = at(193.5, 1, 'side'), aL = at(254.5, -1, 'side'), bR = at(254.5, 1, 'side'), bL = at(193.5, -1, 'side');
  const end = R => R[R.length - 1], cam = R => R.rig._camSide;
  check('a Platformer stopped at an edge with the drop ahead looks down it', [aR, aL].every(R => end(R).te && near(end(R).yaw, 0) && end(R).pitch < -.45 && end(R).L.pitch === -.5), [aR, aL].map(R => `yaw ${f2(end(R).yaw)}, pitch ${deg(end(R).pitch)}`).join('; '));
  check('with the drop behind it, it looks down over a shoulder', [bR, bL].every(R => end(R).te && near(Math.abs(end(R).yaw), YAW, 1e-3) && end(R).pitch < -.45), [bR, bL].map(R => `yaw ${deg(end(R).yaw)}, pitch ${deg(end(R).pitch)}`).join('; '));
  check('the shoulder the camera sees, whichever way it faces', cam(bR) === -cam(bL) && Math.sign(end(bR).yaw) === cam(bR) && Math.sign(end(bL).yaw) === cam(bL), `facing right ${deg(end(bR).yaw)}, facing left ${deg(end(bL).yaw)}`);
  const never = at(193.5, -1), late = pf({ rows: P_GAP, o: { x: 193.5, facing: -1 }, steps: 3 * SEC, view: null });
  check('never drawn, it still looks over one, and holds to it', near(Math.abs(end(never).yaw), YAW, 1e-3) && never.slice(60).every(l => Math.sign(l.yaw) === Math.sign(end(never).yaw)), deg(end(never).yaw));
  late.rig.draw(pen(), 100, 100, E.VIEWS.side); const was = late.rig.headYaw; let swing = 0;
  for (let i = 0; i < 2 * SEC; i++) { const y = late.rig.headYaw; late.hero.update(DT, late.level, {}); late.rig.update(DT, late.hero.rigState()); swing = Math.max(swing, Math.abs(late.rig.headYaw - y)); }
  check('drawn for the first time with its head over the shoulder the camera cannot see, it brings it round to the other', Math.sign(was) === -cam(late) && Math.sign(late.rig.headYaw) === cam(late) && near(Math.abs(late.rig.headYaw), YAW, 1e-3) && swing < .1, `from ${deg(was)} to ${deg(late.rig.headYaw)}, at most ${f2(swing * SEC)} radians a second`);
  // a Mover on a roof: stopped at its east edge, facing the drop, away from it, and along the edge
  const on = (o, view) => mv({ rows: M_ROOF, o: Object.assign({ y: 40, z: 36 }, o), steps: 2.5 * SEC, view });
  const fwd = on({ x: 111, facing: 0 }, 'iso'), back = on({ x: 111, facing: Math.PI }, 'iso'), side = on({ x: 111, facing: Math.PI / 2 }, 'iso'), other = on({ x: 111, facing: -Math.PI / 2 }, 'iso');
  check('a Mover stopped at an edge looks at a point below it: facing the drop, straight down it', end(fwd).te && Array.isArray(end(fwd).L) && end(fwd).L.length === 3 && end(fwd).L[2] < 36 && near(end(fwd).yaw, 0, .05) && end(fwd).pitch < -.45, `lookAt ${show(end(fwd).L)}, yaw ${f2(end(fwd).yaw)}, pitch ${deg(end(fwd).pitch)}`);
  check('with the drop at its side it turns its head that way', end(side).te && end(other).te && end(side).yaw < -1 && end(other).yaw > 1 && end(side).pitch < -.3, `facing along the edge ${deg(end(side).yaw)}, the other way ${deg(end(other).yaw)}`);
  check('with its back to it, over the shoulder the camera sees', end(back).te && near(Math.abs(end(back).yaw), YAW, .02) && Math.sign(end(back).yaw) === cam(back) && end(back).pitch < -.3, `${deg(end(back).yaw)}, pitch ${deg(end(back).pitch)}`);
  const walk = mv({ rows: M_ROOF, o: { x: 80, y: 40, z: 36 }, go: (i, h) => ({ move: i >= 20 && h.x < 109.5 ? [1, 0] : [0, 0] }), steps: 4 * SEC });
  check('walking up to the edge and stopping does the same', end(walk).te && end(walk).pitch < -.45 && walk.slice(0, 20).every(l => !l.te), `pitch ${deg(end(walk).pitch)}`);
  const noT = on({ x: 111, facing: 0, lively: { teeter: false } });
  check('with { teeter: false } an edge is nothing to look at', noT.slice(0, 180).every(l => !l.te && !l.has));
}

console.log('4. the Platformer\'s own');
{
  const look = pf({ go: i => ({ up: i > 30 && i < 260 }), steps: 4 * SEC }), lk = look.filter(l => l.looking);
  check('up held standing still: it looks up', lk.length > 150 && lk.every(l => l.L && l.L.pitch === .45) && max(lk, l => l.pitch) > .42, `${lk.length} steps, up ${deg(max(lk, l => l.pitch))}`);
  check('and ahead again when up is let go', still(look.slice(330, 400)));
  const runUp = pf({ go: () => ({ x: 1, up: true }), steps: 2 * SEC }), runDown = pf({ go: () => ({ x: 1, down: true }), steps: 2 * SEC }), jumpUp = pf({ go: i => ({ up: true, x: 1, jump: i >= 30 && i < 90, jumpPressed: i === 30 }), steps: 1.2 * SEC });
  check('up held on the run tips its head up, down held tips it down', runUp.slice(60).every(l => l.L && l.L.pitch === .4 && near(l.pitch, .4, .03)) && runDown.slice(60).every(l => l.L && l.L.pitch === -.4 && near(l.pitch, -.4, .03)) && runUp[200].x > 150, `${deg(runUp[200].pitch)}, ${deg(runDown[200].pitch)}`);
  check('up held through a jump: it keeps looking up, falling too', jumpUp.filter(l => !l.g).length > 60 && jumpUp.slice(60).every(l => l.L && l.L.pitch === .4));
  const crawl = pf({ o: { crouch: true }, go: i => ({ x: 1, down: i > 30 }), steps: 2 * SEC }), cr = crawl.filter(l => l.crouching);
  check('a body that crouches on down crawls instead, and a crawl has no look of its own', cr.length > 150 && noKey(cr) && still(cr.slice(60)), `${cr.length} steps`);
  const go = i => ({ x: 1, jump: i > 40 && i < 90, jumpPressed: i === 41 });
  const wall = pf({ rows: P_SHAFT, o: { wallJump: true }, go, steps: 3 * SEC }), ws = wall.filter(l => l.ws);
  check('sliding down a wall it looks down', ws.length > 20 && ws.every(l => l.L && l.L.pitch === -.4) && min(ws, l => l.pitch) < -.3, `${ws.length} steps, down ${deg(min(ws, l => l.pitch))}`);
  const tall = pf({ rows: P_TALL, go: i => ({ x: i < 80 ? 1 : 0 }), steps: 3.5 * SEC }), hit = tall.findIndex(l => l.hard), crouched = tall.slice(hit, hit + 30);
  check('landing hard, its head stays down while it gathers itself', hit > 0 && crouched.every(l => l.L && l.L.pitch < 0) && crouched.every(l => l.pitch < -.25) && still(tall.slice(hit + 150, hit + 190)), `landed at step ${hit}, head ${deg(crouched[15].pitch)}, then ahead`);
  const push = pf({ rows: P_WALL, go: i => ({ x: i > 20 && i < 300 ? 1 : 0 }), steps: 3.5 * SEC }), ps = push.filter(l => l.push);
  check('pushing at a wall, its head is down', ps.length > 100 && ps.every(l => l.L && l.L.pitch === -.3) && near(ps[ps.length - 1].pitch, -.3, .02) && still(push.slice(380, 420)), `${ps.length} steps, ${deg(ps[ps.length - 1].pitch)}`);
}

console.log('5. the Mover\'s own');
{
  const quarter = dir => i => ({ move: i < 90 ? [1, 0] : dir }), turn = (o, dir) => mv({ o, go: quarter(dir), steps: 2.5 * SEC });
  const R = turn({}, [0, 1]), L = turn({}, [0, -1]), slow = turn({ turn: 4 }, [0, 1]), slowL = turn({ turn: 4 }, [0, -1]);
  check('steered a quarter turn to its right, its lookAt is to its right at once; to its left, to its left', R[90].L && R[90].L.yaw > .3 && L[90].L && L[90].L.yaw < -.3 && !R[89].has, `${f2(R[90].L.yaw)}, ${f2(L[90].L.yaw)}`);
  const settled = (A, target) => A.findIndex(l => l.i >= 90 && Math.abs(angDiff(l.f, target)) < .02);
  const sR = settled(R, Math.PI / 2), sS = settled(slow, Math.PI / 2);
  check('the head turns before the body: its lead grows while the body still has most of its turn to make', max(slow.slice(90, sS), l => l.yaw) > .6 && min(slow.slice(90, sS), l => l.yaw) > -.01 && min(slowL.slice(90, sS), l => l.yaw) < -.6, `a slow turner (4 radians a second): ${deg(max(slow.slice(90, sS), l => l.yaw))} at most, its body there at step ${sS}`);
  const round = turn({}, [-1, .02]), roundS = turn({ turn: 4 }, [-1, .02]), pk = A => max(A.slice(90), l => l.yaw);
  check('a body that turns fast leads less: turned right round, the default body\'s head leads a little, a slow one\'s a lot', pk(round) > .15 && pk(round) < pk(roundS) * .6 && pk(roundS) > .9 && pk(R) < pk(slow), `${deg(pk(round))} against ${deg(pk(roundS))}; a quarter turn ${deg(pk(R))} against ${deg(pk(slow))}`);
  check('once the body faces the new way the lookAt is gone and the head comes back to exactly ahead', sR > 90 && R.slice(sR + 3).every(l => !l.has) && still(R.slice(sR + 80)) && still(slow.slice(sS + 80)), `the body there at step ${sR}`);
  check('the head never swings the other way on its way back', min(R.slice(90), l => l.yaw) > -.01 && max(L.slice(90), l => l.yaw) < .01 && min(slow.slice(90), l => l.yaw) > -.01);
  const aimed = mv({ go: () => ({ move: [1, 0] }), after: (i, h) => { h.facing = Math.PI / 2; }, steps: 2 * SEC });
  check('a game that turns the body itself (it runs one way and faces another) gets no lead', noKey(aimed) && still(aimed) && aimed[200].x > aimed[20].x + 50);
  const beam = mv({ rows: M_BEAM, o: { x: 44, y: 40, z: 36 }, go: i => ({ move: [i > 20 && i < 330 ? .5 : 0, 0] }), steps: 3.5 * SEC }), bl = beam.filter(l => l.bal);
  check('along a beam it watches its feet', bl.length > 250 && bl.every(l => l.L && l.L.pitch === -.32) && near(bl[bl.length - 1].pitch, -.32, .02), `${bl.length} steps, ${deg(bl[bl.length - 1].pitch)}`);
  const push = mv({ rows: M_WALL, go: i => ({ move: [i > 20 && i < 300 ? 1 : 0, 0] }), steps: 3.5 * SEC }), ps = push.filter(l => l.push);
  check('pushing at a wall, its head is down', ps.length > 100 && ps.every(l => l.L && l.L.pitch === -.3) && near(ps[ps.length - 1].pitch, -.3, .02), `${ps.length} steps, ${deg(ps[ps.length - 1].pitch)}`);
  const sneak = mv({ o: { turn: 4 }, go: i => ({ move: i < 90 ? [1, 0] : [0, 1], crouch: true }), steps: 2 * SEC });
  check('sneaking shows no other reaction, but its head leads a turn too', sneak[90].L && sneak[90].L.yaw > .3 && max(sneak.slice(90), l => l.yaw) > .4 && sneak.every(l => !l.fid && !l.te));
}

console.log('6. left alone');
{
  const VIEWS = Object.keys(E.VIEWS);
  for (const [name, run, turned, seenIn] of [['a Platformer', (o = {}) => pf(Object.assign({ steps: 38 * SEC }, o)), { facing: -1 }, 'side'], ['a Mover', (o = {}) => mv(Object.assign({ steps: 38 * SEC }, o)), { facing: Math.PI }, 'brawler']]) {
    const A = run(), B = run(), first = A.filter(l => l.idle > 0 && l.idle <= 1.7), wander = A.filter(l => l.idle > 1.7 && !l.fid);
    check(`${name} left alone looks ahead for its first 1.7 seconds`, first.length > 190 && noKey(first) && still(first), `${first.length} steps`);
    const looks = new Set(wander.filter(l => l.L).map(l => show(l.L))), left = wander.findIndex(l => l.yaw !== 0 || l.pitch !== 0), back = wander.findIndex((l, k) => k > left && l.yaw === 0 && l.pitch === 0);
    check('then it looks about: here, there, and ahead again', looks.size >= 4 && left >= 0 && back > left && wander.some(l => !l.L), `${looks.size} different looks, away from step ${wander[left] && wander[left].i}, ahead again at step ${wander[back] && wander[back].i}`);
    check('each of them inside what a neck allows, the longer ones to the camera\'s side', wander.every(l => !l.L || l.L === 'camera' || (Math.abs(l.L.yaw || 0) <= .9 && Math.abs(l.L.pitch || 0) <= .4 && (!(l.L.yaw < -.45)))), [...looks].slice(0, 4).join(' '));
    check('the same looks at the same moments, run after run', A.every((l, k) => l.yaw === B[k].yaw && l.pitch === B[k].pitch && show(l.L) === show(B[k].L)));
    // drawn, its longer looks to a side go the camera's way, whichever way it faces (the other way shows the back of its head)
    const longs = o => { const R = run({ steps: 21 * SEC, view: seenIn, o }), ends = R.filter((l, k) => l.L && l.L._cam && l.L.yaw > .45 && !l.fid && !(R[k + 1] && R[k + 1].L && R[k + 1].L.yaw === l.L.yaw)); return { cam: R.rig._camSide, ends }; };
    const way = longs({}), wayB = longs(turned);
    check('drawn, its longer looks go to the side the camera sees, whichever way it faces', way.ends.length >= 2 && way.cam === -wayB.cam && [way, wayB].every(q => q.ends.every(l => Math.sign(l.yaw) === q.cam && Math.abs(l.yaw) > .4)), `${way.ends.length} of them: ${way.ends.map(l => deg(l.yaw)).join(', ')}; turned round: ${wayB.ends.map(l => deg(l.yaw)).join(', ')}`);
    const gl = A.filter(l => l.fid === 'glance' && l.i < 8 * SEC), headBack = gl.findIndex(l => l.L && l.L.yaw < 0), bodyBack = gl.findIndex(l => l.rs.spin < 0);
    check('the glance goes head first: the head is already looking back the other way while the body is still turned', gl.length > 200 && gl.every(l => l.L && typeof l.L.yaw === 'number') && gl[5].L.yaw > 0 && headBack > 0 && headBack < bodyBack, `of ${gl.length} steps the head looks back from step ${headBack}, the body from ${bodyBack}`);
    const st = A.filter(l => l.fid === 'stretch' && l.i < 13 * SEC);
    check('the stretch tips its head back', st.length > 250 && st.every(l => l.L && l.L.pitch >= 0 && !l.L.yaw) && max(st, l => l.pitch) > .4, `${deg(max(st, l => l.pitch))} at most`);
    const tap = A.filter(l => l.fid === 'tap'), drawnTap = v => { const R = run({ steps: 18 * SEC, view: v }), t = R.filter(l => l.fid === 'tap'); return Object.assign(t[t.length - 30], { cam: R.rig._camSide, n: t.length }); };
    check('tapping its foot it looks out of the screen: its lookAt is \'camera\'', tap.length > 400 && tap.every(l => l.L === 'camera'), `${tap.length} steps`);
    check('never drawn, there is no screen to look out of and its head stays ahead', still(tap.slice(90)));
    const t = Object.fromEntries(VIEWS.map(v => [v, drawnTap(v)])), said = VIEWS.map(v => `${v} ${deg(t[v].yaw)} ${deg(t[v].pitch)}`).join(', ');
    check('drawn side on, it turns its face to the player, level', Math.abs(t.side.yaw) > .9 && Math.sign(t.side.yaw) === t.side.cam && near(t.side.pitch, 0, .01), said);
    check('seen from right above, it tips its head back as far as it goes and does not turn', near(t.overhead.yaw, 0, .01) && near(t.overhead.pitch, UP, .01));
    check('in the views between, it turns to the camera\'s side and looks up at it', ['iso', 'threequarter', 'topdown', 'brawler'].every(v => t[v].pitch > .3 && Math.abs(t[v].yaw) <= YAW + 1e-9 && (Math.abs(t[v].yaw) < .05 || Math.sign(t[v].yaw) === t[v].cam)));
    const sit = A.filter(l => l.fid === 'sit'), dz = A.filter(l => l.fid === 'doze');
    check('sitting it still looks about; dozing, its head is left alone', sit.length > 1000 && sit.some(l => l.L) && sit.some(l => Math.abs(l.yaw) > .2) && dz.length > 400 && noKey(dz) && still(dz.slice(90)), `${sit.length} steps sitting, ${dz.length} dozing`);
    const woke = run({ steps: 20 * SEC, go: i => i === 16 * SEC ? (name === 'a Mover' ? { move: [1, 0] } : { x: 1 }) : {} });
    check('any input ends the look with the fidget', woke[16 * SEC - 1].L === 'camera' && woke[16 * SEC].L !== 'camera' && woke.slice(16 * SEC + 1, 16 * SEC + 200).every(l => l.L !== 'camera'));
  }
  const sprint = to => i => ({ move: i >= 20 && i < to ? [1, 0] : [0, 0], sprint: i < to });
  const P = mv({ o: { staminaMax: 100, stamina: 5 }, go: sprint(230), steps: 6 * SEC }), pant = P.filter(l => l.pant);
  check('a Mover out of breath stands panting, its head left alone', pant.length > 80 && noKey(pant) && still(pant.slice(90)), `${pant.length} steps panting`);
}

console.log('7. the game\'s own lookAt wins');
{
  const coin = { x: 220, z: 90, h: 10 }, gem = { x: 220, y: 24, z: 90, h: 10 }, pc = pf({ steps: 18 * SEC, extra: () => ({ lookAt: coin }) }), mc = mv({ steps: 18 * SEC, extra: () => ({ lookAt: gem }) });   // (a coin up ahead of the Platformer; a gem ahead of the Mover, to its left and above it)
  const calm = A => A.filter((l, k) => k > 120 && l.fid !== 'glance' && A[k - 60].fid !== 'glance');   // (a glance turns the whole body: the head's turn to the coin changes with it, and for a moment after)
  check('hero.rigState({ lookAt: coin }) carries the game\'s lookAt at every step, through every fidget', pc.every(l => l.L === coin) && mc.every(l => l.L === gem) && pc.some(l => l.fid === 'tap') && mc.some(l => l.fid === 'tap'), 'through ' + fids(pc));
  const spread = (A, k) => max(A, l => l[k]) - min(A, l => l[k]);
  check('and the head is turned to it, not about', calm(pc).every(l => l.pitch > .3 && near(l.yaw, 0, .03)) && calm(mc).every(l => l.yaw < -.6 && l.pitch > .3) && spread(calm(pc), 'pitch') < .12 && spread(calm(mc), 'yaw') < .12, `a Platformer's pitch ${deg(pc[300].pitch)}; a Mover's yaw ${deg(mc[300].yaw)}, pitch ${deg(mc[300].pitch)}`);
  const pn = pf({ steps: 18 * SEC, extra: () => ({ lookAt: null }) }), mn = mv({ steps: 18 * SEC, extra: () => ({ lookAt: null }) });
  check('lookAt: null holds the head ahead: through eighteen idle seconds it never turns', still(pn) && still(mn) && pn.every(l => l.L === null) && pn.some(l => l.fid === 'tap'));
  const edge = pf({ rows: P_GAP, o: { x: 193.5 }, steps: 2 * SEC, extra: () => ({ lookAt: { yaw: .5 } }) });
  check('at an edge too: the game\'s look, not the drop', edge[200].te && near(edge[200].yaw, .5, .01) && near(edge[200].pitch, 0, .01));
  const some = mv({ steps: 12 * SEC, extra: i => i >= 6 * SEC && i < 9 * SEC ? { lookAt: [0, 1] } : undefined });
  check('a look of the game\'s for a while, and the head goes back to its own after', some.slice(6 * SEC, 9 * SEC).every(l => Array.isArray(l.L)) && near(some[8 * SEC].yaw, YAW, .01) && some.slice(9 * SEC).every(l => !Array.isArray(l.L)) && some.slice(9 * SEC).some(l => l.L), `to its right ${deg(some[8 * SEC].yaw)}, then ${show(some[10 * SEC].L)}`);
}

// random play, the same for a body with the head and one without
const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const randomPf = seed => { const r = rng(seed); let c = {}, n = 0; return i => { if (n-- <= 0) { n = 5 + Math.floor(r() * 150); const q = r(); c = q < .3 ? {} : { x: q < .6 ? 1 : q < .85 ? -1 : 0, up: r() < .15, down: r() < .15, jump: r() < .4 }; c.jumpPressed = !!c.jump; return c; } c.jumpPressed = false; return c; }; };
const randomMv = seed => { const r = rng(seed); let c = {}, n = 0; return i => { if (n-- <= 0) { n = 5 + Math.floor(r() * 150); const q = r(), a = r() * 2 * Math.PI, m = q < .3 ? 0 : q < .6 ? 1 : .5; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: r() < .3, crouch: r() < .1, jumpPressed: r() < .35 }; return c; } c = Object.assign({}, c, { jumpPressed: false }); return c; }; };
const OPTS_P = [{}, { wallJump: true, acrobatics: true, crouch: true }], OPTS_M = [{}, { acrobatics: true, staminaMax: 40 }], STEPS = 60 * SEC;
const runsP = [], runsM = [];
for (let k = 0; k < 4; k++) {
  const o = OPTS_P[k % 2], m = OPTS_M[k % 2];
  runsP.push([pf({ rows: P_MIX, o, go: randomPf(11 + k), steps: STEPS }), pf({ rows: P_MIX, o: Object.assign({}, o, { lively: { head: false } }), go: randomPf(11 + k), steps: STEPS })]);
  runsM.push([mv({ rows: M_MIX, o: m, go: randomMv(31 + k), steps: STEPS }), mv({ rows: M_MIX, o: Object.assign({}, m, { lively: { head: false } }), go: randomMv(31 + k), steps: STEPS })]);
}

console.log('8. it moves nothing');
{
  const rest = rs => JSON.stringify(Object.assign({}, rs, { lookAt: undefined }));
  for (const [name, runs] of [['a Platformer', runsP], ['a Mover', runsM]]) {
    let body = 0, joints = 0, state = 0, n = 0, looked = 0;
    for (const [a, b] of runs) for (let i = 0; i < a.length; i++) { n++; if (a[i].body !== b[i].body) body++; if (a[i].J !== b[i].J) joints++; if (rest(a[i].rs) !== rest(b[i].rs)) state++; if (a[i].L) looked++; }
    check(`${name} at random play, with the head and without: the same run, number for number`, !body, `${n} steps, ${body} differ`);
    check('the same rig state but for the lookAt, and the same joints: only the head\'s turn differs', !state && !joints && looked > n * .1 && runs.every(([, b]) => noKey(b) && still(b)), `a lookAt on ${looked} of ${n} steps`);
  }
}

console.log('9. random input');
{
  for (const [name, runs] of [['a Platformer', runsP], ['a Mover', runsM]]) {
    let nan = 0, out = 0, odd = 0, fastest = 0, turned = 0, n = 0, kinds = new Set();
    for (const [a] of runs) {
      let prev = 0;
      for (const l of a) {
        n++; if (!Number.isFinite(l.yaw) || !Number.isFinite(l.pitch) || /null|NaN/.test(l.J)) nan++;
        if (Math.abs(l.yaw) > YAW + 1e-9 || l.pitch > UP + 1e-9 || l.pitch < -DOWN - 1e-9) out++;
        fastest = Math.max(fastest, Math.abs(l.yaw - prev) / DT); prev = l.yaw; if (Math.abs(l.yaw) > .15 || Math.abs(l.pitch) > .15) turned++;
        const L = l.L; kinds.add(L === undefined ? 'none' : L === 'camera' ? 'camera' : Array.isArray(L) ? 'a point' : 'angles');
        if (L !== undefined && L !== 'camera' && !(Array.isArray(L) ? L.length === 3 && L.every(Number.isFinite) : L && Number.isFinite(L.yaw || 0) && Number.isFinite(L.pitch || 0))) odd++;
      }
    }
    check(`${name}, ${n} random steps: every number is one and the head stays inside the neck's limits`, !nan && !out && !odd, `${nan} not numbers, ${out} past the limits, ${odd} odd lookAts; it looked by ${[...kinds].join(', ')}`);
    check('its head is turned a good part of the time, and never whipped round (under 35 radians a second)', turned > n * .1 && fastest < 35, `turned on ${turned} steps, ${f2(fastest)} radians a second at most`);
  }
  // drawn in every view while it plays: the drawing's numbers are numbers too
  let bad = 0, drawn = 0, calls = 0;
  for (const body of [pf, mv]) for (const v of Object.keys(E.VIEWS)) {
    const g = pen(), run = body({ rows: body === pf ? P_MIX : M_MIX, go: body === pf ? randomPf(77) : randomMv(77), steps: 12 * SEC, view: v, g });
    drawn += 12 * SEC / 4; calls += g.calls.length;
    if (g.calls.some(a => a.some(x => typeof x === 'number' && !Number.isFinite(x))) || run.some(l => !Number.isFinite(l.yaw + l.pitch))) bad++;
  }
  check('drawn in every view while it plays, each body: nothing that is not a number', !bad && drawn > 3000 && calls > drawn * 50, `${drawn} drawings, ${calls} calls`);
}

check('the engine gave no warning', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nlively head test FAILED (${problems.length}):\n  ${problems.join('\n  ')}` : '\nlively head test passed');
process.exit(problems.length ? 1 : 0);
