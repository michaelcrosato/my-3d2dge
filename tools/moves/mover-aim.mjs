// Aiming on the move (engine/my-3d2dge.js: E.Mover's aim, section 19a): the ground views' body draws a bow, or cocks a
// throw, as it steps aside, back and in. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. off, it is what it was: a body with no aim has no word of it, whatever the button does
//   2. the draw: the press brings the bow up, an arrow is on in aimNock, held it draws to full in drawTime; let go it
//      looses with the draw it had, said for the one step; a tap is a light shot a fifth of a second after the press;
//      it follows through for aimFollow, and the next press waits aimCool
//   3. on the move: at a full draw it steps at .55 of its speeds, less slowed by a lesser draw, and never sprints;
//      aiming at a way or a thing it turns to it and keeps to it, and goes aside, back and in under it; with no aimAt
//      it turns as it walks; an analog body the same
//   4. where: aimYaw the way to the mark, aimPitch up to one above its chest and down to one below, 0 with a way and
//      with none, never past 1.2; a thing with a height is aimed at six tenths up it
//   5. what brings it down: a jump, a hit, a guard, an action, its hands full: nothing flies; and it draws again
//   6. the rig's words: aimBow from the press, .3 with the arrow on, 1 at the full draw, held a moment after the shot
//      with aimLoose going 0 to 1, then none; aim, the way up or down, never said as 0; aimThrow with aimPose
//   7. its numbers: aimNock, drawTime, aimTap, aimSlow, aimCool, aimFollow are the body's; aimButton names the button,
//      an intent's and a layout's; the switch turned off mid draw leaves nothing
//   8. the figure: E.ACTIONS.aimBow: the bow arm out before it at its shoulders' height, the string hand from the bow
//      back to its face, the chest turned its bow shoulder forward; pitched up the hands rise and the chest goes back,
//      down they sink; the legs are what they would be with no bow; as it looses the string hand comes off. E.ACTIONS.aimThrow: the throwing
//      hand back over its shoulder, the other out, and thrown through. Each arm its own length, every joint a number
//   9. random input, aiming at random marks, with hits and walls: every number a number, never in a wall, loosed for
//      one step at a time, between aimTap and 1, the same run twice
// Usage: node tools/moves/mover-aim.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), f3 = v => (+v).toFixed(3), EAST = [1, 0], SOUTH = [0, 1], near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/** open ground 60 cells by 30, with a wall 90 high along row 4 */
const ground = () => new E.TileMap({ rows: Array.from({ length: 30 }, (_, r) => r === 4 ? '#'.repeat(60) : '.'.repeat(60)), legend: { '#': 1 }, types: { 1: { h: 90 } } });
const body = (o, at = [300, 240]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5, aim: true }, o));
/** a body that has stood a moment, then is stepped by ctl(i): what each step saw */
function run({ o, steps = 400, ctl = () => ({}), each, at, aimAt } = {}) {
  const map = ground(), m = body(o, at), R = { m, map, log: [], shots: [] }; for (let i = 0; i < 5; i++) m.update(DT, map, {});
  for (let i = 0; i < steps; i++) {
    if (aimAt !== undefined) m.aimAt = typeof aimAt === 'function' ? aimAt(i, m) : aimAt;
    if (each) each(i, m, R); m.update(DT, map, ctl(i, m) || {}); if (m.loosed) R.shots.push([i, m.loosed]);
    R.log.push({ i, a: m.aiming, n: m.nocked, d: m.drawn, l: m.loosed, x: m.x, y: m.y, f: m.facing, sp: Math.hypot(m.vx, m.vy), g: m.onGround, sprint: m.sprinting, rs: m.rigState() });
  }
  return R;
}
const held = (from, to) => i => ({ aim: i >= from && i < to });

console.log('1. off, it is what it was');
{
  const R = run({ o: { aim: false }, ctl: i => ({ aim: i > 20 && i < 200, move: EAST }) }), rs = R.log[150].rs;
  check('a body with no aim does not aim: no draw, no shot, no word, and it runs on', !R.m.aiming && !R.m.loosed && R.shots.length === 0 && !('aimBow' in rs) && !('aim' in rs) && R.log[150].sp > 80, `it runs at ${f1(R.log[150].sp)}`);
  const N = run({ ctl: () => ({ move: EAST }) }); check('nor does one with aim whose button is never pressed', !N.m.aiming && N.shots.length === 0 && !('aimBow' in N.log[150].rs) && N.log[150].sp > 80);
}

console.log('2. the draw');
{
  const R = run({ ctl: held(10, 250), steps: 400 }), L = R.log, up = L.findIndex(l => l.a), on = L.findIndex(l => l.n), full = L.findIndex(l => l.d >= 1 - 1e-9);
  check('the press brings the bow up at once: aiming', up === 10 && !L[9].a);
  check('an arrow is on the string in aimNock, .19 s', on - up >= 21 && on - up <= 23, `${on - up + 1} steps after the press`);
  check('held, it draws to full in drawTime, .87 s, from there', full - on >= 103 && full - on <= 106 && L[on].d < .02, `${full - on} steps`);
  check('the draw grows steadily and stays full', L.slice(on, full).every((l, k) => k === 0 || l.d >= L[on + k - 1].d) && L[240].d === 1 && L[240].n);
  check('let go, it looses with the draw it had: 1, said for the one step', R.shots.length === 1 && R.shots[0][0] === 250 && near(R.shots[0][1], 1) && L[251].l === null && !L[250].n && L[250].d === 0, `on step ${R.shots[0] && R.shots[0][0]}`);
  const end = L.findIndex((l, k) => k > 250 && !l.a); check('it follows through for aimFollow, .4 s, still aiming', end - 250 >= 48 && end - 250 <= 50, `${end - 250} steps`);
  const T = run({ ctl: held(10, 14), steps: 200 }), t = T.shots[0];
  check('a tap is a light shot, aimTap of the draw, a fifth of a second after the press', T.shots.length === 1 && near(t[1], .3) && t[0] - 10 >= 20 && t[0] - 10 <= 27, t ? `${f2(t[1])} of the draw, ${t[0] - 10} steps after` : 'no shot');
  const H = run({ ctl: held(10, 80), steps: 200 }), h = H.shots[0];
  check('held part of the way, it looses with that much', H.shots.length === 1 && h[1] > .4 && h[1] < .6 && h[0] >= 80 && h[0] <= 82, h ? `${f2(h[1])}` : 'no shot');
  const C = run({ ctl: i => ({ aim: (i >= 10 && i < 14) || (i >= 45 && i < 49) || (i >= 120 && i < 124) }), steps: 300 });
  check('a press within aimCool of a shot nocks nothing, and the next one does', C.shots.length === 2 && C.shots[1][0] > 120, `${C.shots.length} shots, at ${C.shots.map(q => q[0]).join(' and ')}`);
  const Q = run({ ctl: i => ({ aim: (i >= 10 && i < 14) || (i >= 70 && i < 74) }), steps: 300 }), gap = Q.shots.length === 2 ? Q.shots[1][0] - 70 : -1;
  check('still up from the last shot, the next arrow is on sooner', Q.shots.length === 2 && gap >= 8 && gap < T.shots[0][0] - 10, `${gap} steps where the first took ${T.shots[0][0] - 10}`);
}

console.log('3. on the move');
{
  const R = run({ ctl: i => ({ aim: i >= 10 && i < 380, move: EAST, sprint: true }), steps: 420 }), L = R.log;
  check('at a full draw it steps at .55 of its run, and does not sprint', near(L[300].sp, 85 * .55, .5) && !L.slice(11, 380).some(l => l.sprint) && L[300].rs.sprint === false, `${f1(L[300].sp)} a second`);
  check('less slowed by a lesser draw', L[60].sp > L[120].sp + 2 && L[120].sp > L[300].sp + 1 && L[20].sp > 60, `${f1(L[20].sp)}, ${f1(L[60].sp)}, ${f1(L[120].sp)}, then ${f1(L[300].sp)}`);
  check('and it runs on once the shot has gone', L[419].sp > 84 || R.m.sprinting, f1(L[419].sp));
  check('with no aimAt it turns as it walks, and aims the way it faces', turnOff(R.m.facing, 0) < .01 && near(R.m.aimYaw, R.m.facing) && R.m.aimPitch === 0);
  const S = run({ ctl: i => ({ aim: i >= 10, move: i < 150 ? [0, 0] : i < 250 ? SOUTH : i < 320 ? [-1, 0] : EAST }), aimAt: 0, steps: 400 }), M = S.log;
  check('aiming a way it keeps its face that way, and goes aside, back and in under it', M.slice(60).every(l => turnOff(l.f, 0) < 1e-6) && M[249].y - M[150].y > 30 && M[319].x - M[250].x < -20 && M[399].x - M[320].x > 20, `${f1(M[249].y - M[150].y)} aside, ${f1(M[319].x - M[250].x)} back, ${f1(M[399].x - M[320].x)} in`);
  const turn = run({ ctl: held(10, 300), aimAt: PI / 2, steps: 120 }), tn = turn.log.findIndex(l => turnOff(l.f, PI / 2) < .01);
  check('it turns to its aim from the press, not before', turnOff(turn.log[9].f, 0) < 1e-9 && tn > 10 && tn < 40, `faced in ${tn - 10} steps`);
  const mark = { x: 420, y: 240, z: 0 }, K = run({ ctl: i => ({ aim: i >= 10, move: SOUTH }), aimAt: mark, steps: 400 });
  check('aiming at a thing it keeps to it as it steps round it', K.log.slice(60).every(l => turnOff(l.f, Math.atan2(mark.y - l.y, mark.x - l.x)) < .03) && K.m.y > 240 + 100 && near(K.m.aimYaw, Math.atan2(mark.y - K.m.y, mark.x - K.m.x), .01), `${f1(K.m.y - 240)} round`);
  const A = run({ o: { analog: true }, ctl: i => ({ aim: i >= 10 && i < 380, move: i < 150 ? [0, 0] : SOUTH, sprint: 1 }), aimAt: 0, steps: 420 }), Al = A.log;
  check('an analog body the same: its face kept, aside at .55 of its run, no sprint', Al.slice(60, 380).every(l => turnOff(l.f, 0) < 1e-6) && Al[330].sp > 85 * .55 * .7 && Al[330].sp < 85 * .55 + 1 && !Al.slice(11, 380).some(l => l.sprint) && Al[330].y - Al[150].y > 40, `${f1(Al[330].sp)} a second, ${f1(Al[330].y - Al[150].y)} aside`);
  const An = run({ o: { analog: true }, ctl: i => ({ aim: i >= 10, move: SOUTH }), steps: 300 });
  check('an analog body with no aimAt turns as it walks', turnOff(An.m.facing, PI / 2) < .05 && An.m.y - 240 > 60);
}

console.log('4. where');
{
  const at = T => { const R = run({ ctl: held(10, 200), aimAt: T, steps: 100 }); return R.m; };
  const up = at({ x: 400, y: 240, z: 22 + 60 }), down = at({ x: 400, y: 240, z: -40 }), level = at({ x: 400, y: 240, z: 22 }), way = at(.7), none = at(null), far = at({ x: 310, y: 240, z: 400 }), tall = at({ x: 400, y: 240, z: 0, h: 50 }), arr = at([300, 340, 22]);
  check('aimYaw is the way to the mark', near(up.aimYaw, 0) && near(arr.aimYaw, PI / 2) && near(way.aimYaw, .7));
  check('aimPitch is up to a mark above its chest and down to one below', near(up.aimPitch, Math.atan2(60, 100)) && near(down.aimPitch, Math.atan2(-62, 100)) && near(level.aimPitch, 0), `${f3(up.aimPitch)} up, ${f3(down.aimPitch)} down`);
  check('0 with a way, and with none', way.aimPitch === 0 && none.aimPitch === 0 && near(none.aimYaw, none.facing));
  check('never past 1.2', near(far.aimPitch, 1.2));
  check('a thing with a height is aimed at six tenths up it', near(tall.aimPitch, Math.atan2(30 - 22, 100)), f3(tall.aimPitch));
}

console.log('5. what brings it down');
{
  const J = run({ ctl: i => ({ aim: i >= 10 && i < 300, jumpPressed: i === 150, jump: i >= 150 && i < 170 }), steps: 400 }), Lj = J.log, off = Lj.findIndex((l, k) => k > 150 && !l.a);
  check('a jump: the bow comes down, and nothing flies though the button is let go later', off > 150 && off < 156 && J.shots.length === 0 && !Lj[200].a && Lj[152].g === false, `down ${off - 150} steps after the jump`);
  const K = run({ ctl: held(10, 300), each: (i, m) => { if (i === 150) m.knock({ x: m.x + 30, y: m.y }); }, steps: 400 });
  check('a hit: down, and nothing flies', !K.log[152].a && K.shots.length === 0);
  const G = run({ o: { guard: true }, ctl: i => ({ aim: i >= 10 && i < 300, block: i >= 150 && i < 200 }), steps: 400 });
  check('a guard takes its hands: down, and nothing flies', !G.log[152].a && G.log[152].rs.pose === 'block' && G.shots.length === 0);
  const A = run({ ctl: held(10, 300), each: (i, m) => { if (i === 150) m.play('roll'); }, steps: 400 });
  check('an action: down, and nothing flies', !A.log[152].a && A.shots.length === 0);
  const D = run({ ctl: i => ({ aim: (i >= 10 && i < 160) || (i >= 260 && i < 400), jumpPressed: i === 150, jump: i >= 150 && i < 160 }), steps: 520 });
  check('and on its feet again a new press draws again', D.shots.length === 1 && D.shots[0][0] === 400 && near(D.shots[0][1], 1), `${D.shots.length} shot`);
  const air = run({ ctl: i => ({ jumpPressed: i === 10, jump: i >= 10 && i < 30, aim: i >= 20 && i < 24 }), steps: 200 });
  check('a press in the air draws nothing', air.shots.length === 0 && !air.log.some(l => l.a));
}

console.log('6. the rig\'s words');
{
  const R = run({ ctl: i => ({ aim: i >= 10 && i < 250 }), aimAt: { x: 400, y: 240, z: 82 }, steps: 420 }), L = R.log, w = i => L[i].rs.aimBow;
  check('aimBow from the press, never 0', w(9) === undefined && w(10) > 0 && L.slice(10, 250).every(l => l.rs.aimBow > 0));
  const on = L.findIndex(l => l.n);
  check('about .3 with the arrow on, and 1 at the full draw', w(on + 20) > .3 && w(on) < .31 && w(on) > .15 && near(w(240), 1, .01), `${f2(w(on))} as it goes on, ${f2(w(240))} full`);
  check('it grows with the draw', L.slice(11, 240).every((l, k) => l.rs.aimBow >= L[10 + k].rs.aimBow - 1e-9));
  check('aim is the way up, and sprint is off', near(L[100].rs.aim, Math.atan2(60, 100), .01) && L[100].rs.sprint === false);
  const lo = L.slice(250, 298).map(l => l.rs.aimLoose);
  check('as it looses, aimLoose goes 0 to 1 through the follow, never 0, and aimBow holds', lo[0] > 0 && lo[0] < .1 && lo[47] > .95 && lo.every((v, k) => v > 0 && (k === 0 || v >= lo[k - 1])) && L.slice(250, 298).every(l => near(l.rs.aimBow, 1, .01)), `${f3(lo[0])} to ${f3(lo[47])}`);
  const gone = L.findIndex((l, k) => k > 250 && !('aimBow' in l.rs));
  check('then the arms come down and it says no more of it', gone > 298 && gone < 340 && !('aimLoose' in L[gone].rs) && !('aim' in L[gone].rs), `${gone - 250} steps after the shot`);
  const flat = run({ ctl: held(10, 250), aimAt: 0, steps: 200 }); check('level, aim is not said: never as 0', !flat.log.some(l => 'aim' in l.rs));
  const T = run({ o: { aimPose: 'throw' }, ctl: held(10, 250), steps: 300 });
  check('with aimPose throw it says aimThrow in its place', T.log[200].rs.aimThrow === 1 && !('aimBow' in T.log[200].rs) && T.log[260].rs.aimLoose > 0);
  const own = run({ ctl: held(10, 250), steps: 100 }); check('a word the game says itself wins', own.m.rigState({ aimBow: .5 }).aimBow === .5);
}

console.log('7. its numbers');
{
  const t = o => { const R = run({ o, ctl: held(10, 300), steps: 360 }), L = R.log, on = L.findIndex(l => l.n), full = L.findIndex(l => l.d >= 1 - 1e-9), end = L.findIndex((l, k) => k > 300 && !l.a); return { on: on - 10, full: full - on, end: end - 300, sp: L[280].sp }; };
  const d = t({}), a = t({ aimNock: .5 }), b = t({ drawTime: 1.5 }), c = t({ aimFollow: .1 });
  check('aimNock is the body\'s', a.on >= 59 && a.on <= 61 && d.on < 24, `${a.on + 1} steps at .5 s`);
  check('drawTime is the body\'s', b.full >= 179 && b.full <= 182 && d.full < 107, `${b.full} steps at 1.5 s`);
  check('aimFollow is the body\'s', c.end >= 12 && c.end <= 14 && d.end > 45, `${c.end} steps at .1 s`);
  const mv = o => run({ o, ctl: i => ({ aim: i >= 10, move: EAST }), steps: 300 }).log[280].sp;
  check('aimSlow is the body\'s: 0 slows nothing, 1 stops it at the full draw', near(mv({ aimSlow: 0 }), 85, .5) && mv({ aimSlow: 1 }) < .5 && near(mv({ aimSlow: .2 }), 68, .5), `${f1(mv({ aimSlow: 0 }))}, ${f1(mv({ aimSlow: .2 }))}, ${f1(mv({ aimSlow: 1 }))}`);
  const tap = run({ o: { aimTap: .6 }, ctl: held(10, 14), steps: 200 }).shots;
  check('aimTap is the body\'s', tap.length === 1 && near(tap[0][1], .6), tap[0] && f2(tap[0][1]));
  const cool = run({ o: { aimCool: 0 }, ctl: i => ({ aim: (i >= 10 && i < 14) || (i >= 45 && i < 49) }), steps: 200 }).shots;
  check('aimCool is the body\'s', cool.length === 2);
  const B = run({ o: { aimButton: 'fire' }, ctl: i => ({ aim: i >= 10 && i < 100 }), steps: 200 });
  check('an intent\'s aim is the button whatever aimButton says', B.shots.length === 1);
  const pad = (name, o) => { const m = body(o), map = ground(); let down = false, was = false, shots = 0; const I = { map: { [name]: ['x'], jump: ['y'] }, move: () => [0, 0], down: a => a === name && down, pressed: a => a === name && down && !was, value: () => 0 };
    for (let i = 0; i < 300; i++) { was = down; down = i >= 10 && i < 200; m.update(DT, map, I); if (m.loosed) shots++; } return shots; };
  check('a layout\'s attack button draws and looses; aimButton names another; one the layout lacks does nothing', pad('attack', {}) === 1 && pad('fire', { aimButton: 'fire' }) === 1 && pad('fire', {}) === 0);
  const off = run({ ctl: held(10, 300), each: (i, m) => { if (i === 150) m.aim = false; }, steps: 300 });
  check('the switch turned off mid draw leaves nothing: no aim, no shot, no word', !off.log[151].a && off.log[151].d === 0 && off.shots.length === 0 && !('aimBow' in off.log[151].rs) && off.m.loosed === null);
}

console.log('8. the figure');
{
  const pose = ({ o, aimAt, until = 9999, loose, steps = 240, move, build } = {}) => {
    const map = ground(), m = body(o), rig = new E.Humanoid(Object.assign({ seed: 7 }, build)), twin = new E.Humanoid(Object.assign({ seed: 7 }, build)); let bad = 0; const frames = [];   // (twin: a figure told all he is told but the aim's own words)
    for (let i = 0; i < steps; i++) {
      if (aimAt !== undefined) m.aimAt = aimAt; const c = { aim: i >= 10 && i < until, move: move || [0, 0] };
      m.update(DT, map, c); const st = m.rigState({ frame: true }), bare = Object.assign({}, st); for (const k of ['aimBow', 'aimThrow', 'aim', 'aimLoose']) delete bare[k]; rig.update(DT, st); twin.update(DT, bare);
      if (!Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      if (loose && i >= until) frames.push({ handR: [...rig.J.handR], handL: [...rig.J.handL] });
    }
    return { m, J: rig.J, T: twin.J, o: rig.o, bad, frames };
  };
  const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const F = pose(), J = F.J, o = F.o, arm = o.armUpper + o.armLower;
  check('the bow arm is out before it at its shoulders\' height', J.handL[0] - J.shL[0] > arm * .85 && Math.abs(J.handL[2] - J.shL[2]) < 1 && len(J.shL, J.handL) > arm * .9, `${f1(J.handL[0] - J.shL[0])} before its shoulder, of an arm of ${f1(arm)}`);
  check('the string hand is back at its face', len(J.handR, J.head) < o.headR * 2.2 + 2 && J.handR[0] < J.handL[0] - arm * .7 && J.handR[1] > J.handL[1] + 2, `${f1(len(J.handR, J.head))} from its head, ${f1(J.handL[0] - J.handR[0])} behind the bow hand`);
  check('the chest is turned its bow shoulder forward', J.shL[0] > J.shR[0] + 1.5 && near(len(J.shL, J.shR), 2 * o.shoulderHalf, .05), `${f1(J.shL[0] - J.shR[0])} ahead`);
  const N = pose({ until: 400, steps: 10 + 26 }), Nj = N.J;
  check('with the arrow just on, the string hand is at the bow', len(Nj.handR, Nj.handL) < 4 && Nj.handL[0] - Nj.shL[0] > arm * .7, `${f1(len(Nj.handR, Nj.handL))} from the bow hand`);
  check('each arm its own length', [F, N].every(q => near(len(q.J.shL, q.J.elbowL), o.armUpper, .05) && near(len(q.J.elbowL, q.J.handL), o.armLower, .05) && near(len(q.J.shR, q.J.elbowR), o.armUpper, .05) && near(len(q.J.elbowR, q.J.handR), o.armLower, .05)));
  const U = pose({ aimAt: { x: 400, y: 240, z: 22 + 80 } }), D = pose({ aimAt: { x: 400, y: 240, z: 22 - 80 } }), Lv = pose({ aimAt: { x: 400, y: 240, z: 22 } });
  check('aimed up its hands rise and its chest goes back; down they sink and it goes forward', U.J.handL[2] > Lv.J.handL[2] + 4 && D.J.handL[2] < Lv.J.handL[2] - 4 && U.J.shC[0] < Lv.J.shC[0] - 1 && D.J.shC[0] > Lv.J.shC[0] + 1 && U.J.handR[2] < U.J.handL[2] && D.J.handR[2] > D.J.handL[2],
    `the bow hand ${f1(U.J.handL[2] - Lv.J.handL[2])} up and ${f1(D.J.handL[2] - Lv.J.handL[2])} down, the chest ${f1(U.J.shC[0] - Lv.J.shC[0])} and ${f1(D.J.shC[0] - Lv.J.shC[0])}`);
  check('the arrow\'s line, from the string hand to the bow hand, is the aim', near(Math.atan2(U.J.handL[2] - U.J.handR[2], U.J.handL[0] - U.J.handR[0]), U.m.aimPitch, .12) && near(Math.atan2(D.J.handL[2] - D.J.handR[2], D.J.handL[0] - D.J.handR[0]), D.m.aimPitch, .12), `${f2(Math.atan2(U.J.handL[2] - U.J.handR[2], U.J.handL[0] - U.J.handR[0]))} for ${f2(U.m.aimPitch)} up`);
  const W = pose({ aimAt: 0, move: SOUTH, steps: 330, until: 400 }), legs = ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], off = Math.max(...legs.map(j => len(W.J[j], W.T[j])));
  check('the legs are its own: stepping aside under the draw they are what they would be with no bow', off < 1e-6 && W.m.y - 240 > 60 && len(W.J.handL, W.T.handL) > 5, `${off.toExponential(1)} off a figure told the same with no aim, its bow hand ${f1(len(W.J.handL, W.T.handL))} off`);
  const Lo = pose({ until: 200, loose: true, steps: 250 }), back = Math.min(...Lo.frames.slice(0, 40).map(q => q.handR[0])), side = Math.max(...Lo.frames.slice(0, 40).map(q => q.handR[1]));
  check('as it looses the string hand comes back off the string and out', back < J.handR[0] - .5 && side > J.handR[1] + .5 && len(Lo.frames[20].handL, J.handL) < .6, `${f1(J.handR[0] - back)} back, ${f1(side - J.handR[1])} out, the bow hand ${f2(len(Lo.frames[20].handL, J.handL))} off its place`);
  const Th = pose({ o: { aimPose: 'throw' } }), Tj = Th.J;
  check('a throw cocked: the throwing hand back over its shoulder, the other out at the mark', Tj.handR[0] < Tj.shR[0] - 1 && Tj.handR[2] > Tj.shR[2] + 2 && Tj.handL[0] - Tj.shL[0] > arm * .6, `the hand ${f1(Tj.shR[0] - Tj.handR[0])} behind its shoulder and ${f1(Tj.handR[2] - Tj.shR[2])} over it`);
  const Tl = pose({ o: { aimPose: 'throw' }, until: 200, loose: true, steps: 250 }), fwd = Math.max(...Tl.frames.slice(0, 40).map(q => q.handR[0]));
  check('and thrown through: the hand comes over and out before it as it looses', fwd > Tj.shR[0] + arm * .7 && fwd - Tj.handR[0] > arm, `${f1(fwd - Tj.handR[0])} forward`);
  const big = pose({ build: { size: 1.6, build: 'heroic' } }), small = pose({ build: { size: .8 } });
  check('figures of other builds and sizes draw the same way', [big, small].every(q => q.J.handL[0] - q.J.shL[0] > (q.o.armUpper + q.o.armLower) * .85 && len(q.J.handR, q.J.head) < q.o.headR * 2.2 + 2));
  check('every joint stays a number', F.bad + N.bad + U.bad + D.bad + Lv.bad + W.bad + Lo.bad + Th.bad + Tl.bad + big.bad + small.bad === 0);
}

console.log('9. random input, aiming at random marks, with hits and walls');
{
  const go = (seed, o) => {
    const map = ground(), m = body(o, [300, 200]), rig = new E.Humanoid({ seed: 7 }), out = []; let s = seed, c = {}, bad = 0, inside = 0, shots = 0, wrong = 0, low = 9, high = 0, down = -99, lastShot = -9, fast = 0;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 30000; i++) {
      if (i % 70 === 0) { const g = rnd() * 6.283; c = { move: rnd() < .35 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .3, jumpPressed: rnd() < .06, jump: rnd() < .5, aim: rnd() < .6, tap: rnd() < .35 }; } else { c.jumpPressed = false; if (c.tap && i % 70 === 4) c.aim = false; }   // (tap: the button for four steps)
      const r1 = rnd(), r2 = rnd(), r3 = rnd();
      if (r1 < .01) m.aimAt = r2 < .25 ? null : r2 < .5 ? r3 * 6.283 : { x: m.x + (r3 - .5) * 300, y: m.y + (r2 - .5) * 400, z: (r3 - .3) * 120 };
      if (r1 > .9985) m.knock({ x: m.x + 10, y: m.y }); if (m.inHazard) m.respawn();
      m.update(DT, map, c); const rs = m.rigState({ frame: true }); rig.update(DT, rs);
      if (c.aim) down = i; if (m.loosed) { shots++; low = Math.min(low, m.loosed); high = Math.max(high, m.loosed); if (i - down > 40 || i === lastShot + 1 || !(m.loosed >= .3 - 1e-9 && m.loosed <= 1 + 1e-9)) wrong++; lastShot = i; }   // (the button was down no more than a third of a second before; never two steps running)
      if (m.aiming && m.sprinting) fast++;
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.drawn, m.aimYaw, m.aimPitch].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      if (rs.aimBow === 0 || rs.aim === 0 || rs.aimLoose === 0 || Math.abs(m.aimPitch) > 1.2 + 1e-9) wrong++;
      if (map.collide({ x: m.x, y: m.y, r: m.r - .05, z: m.z })) inside++;
      if (i % 300 === 0) out.push(m.x.toFixed(6), m.y.toFixed(6), m.z.toFixed(6), m.facing.toFixed(6), m.drawn.toFixed(6), m.aiming ? 1 : 0);
    }
    return { bad, inside, shots, wrong, low, high, fast, sig: out.join(',') };
  };
  const a = go(4, {}), b = go(4, {}), c = go(58, { analog: true, hitSides: true, guard: true });
  check('every number stays a number, the figure\'s joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('it is never in a wall', a.inside === 0 && c.inside === 0);
  check('it loosed, light shots and full ones', a.shots > 30 && c.shots > 30 && a.low < .35 && a.high > .95, `${a.shots} and ${c.shots} shots, from ${f2(a.low)} to ${f2(a.high)} of the draw`);
  check('loosed is said for one step, soon after the button was down, between aimTap and 1; no word is ever 0; it never sprints as it aims', a.wrong === 0 && c.wrong === 0 && a.fast === 0 && c.fast === 0, `${a.wrong}, ${c.wrong}`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-aim: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-aim: all passed');
