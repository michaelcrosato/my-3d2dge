// Startled, and looking back (engine/my-3d2dge.js: E.Mover's startle and lookBack, section 19u): the ground views'
// body starts at a near miss or a sudden noise, and glances back over a shoulder at what it runs from. Each case
// scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a body whose game calls neither has no word of them
//   2. the start: startle() takes, startled counts its half second down and startledBy is what it was; its legs go on:
//      standing, running and in a jump it moves step for step as a body that was not startled
//   3. the rig's words: startle (how much), startleFrom (to its right +, to its left -, ahead none) and lookAt: the
//      thing, a point at head height, or the way; from nowhere, neither; a game's own lookAt wins
//   4. its numbers: k and time in the call, startleTime on the body; while one lasts only a stronger one takes, and
//      then it starts over; nothing of none
//   5. when it takes: in the air, crouched; not in an action, and not knocked
//   6. looking back: lookBack(thing) and it glances at once, glanceTime long, glanceEvery between; over the shoulder
//      the thing is on, and a glance keeps its shoulder; the rig's state says lookBack and lookAt during a glance and
//      neither between; it runs on step for step as a body that does not look back
//   7. when it glances: not standing, not going toward the thing, not with the thing ahead or beside it, not beyond
//      lookBackNear, not in the air or in an action; a new flight begins with a glance; lookBack(null) ends it;
//      glanceTime, glanceEvery and lookBackNear are the body's
//   8. the figure: E.REACTIONS.startle throws the trunk back and the shoulders up and settles; E.ACTIONS.lookBack
//      turns the chest and the arms back about the hips and leaves the legs alone, a mirror of itself to the other
//      side; every joint stays a number
//   9. random input, started and chased at random: every number a number, the same run twice, and step for step the
//      body that was never startled and never looked back
// Usage: node tools/moves/mover-startle.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), EAST = [1, 0], WEST = [-1, 0], NONE = [0, 0], near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
/** open ground 60 cells by 24, with a wall 90 high along row 4 */
const ground = () => new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => r === 4 ? '#'.repeat(60) : '.'.repeat(60)), legend: { '#': 1 }, types: { 1: { h: 90 } } });
const body = (o, at = [200, 200]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o));
const same = (a, b) => a.x === b.x && a.y === b.y && a.z === b.z && a.vx === b.vx && a.vy === b.vy && a.vz === b.vz && a.facing === b.facing && a.onGround === b.onGround;

console.log('1. asked for nothing, it is what it was');
{
  const map = ground(), m = body(); for (let i = 0; i < 240; i++) m.update(DT, map, { move: EAST, jumpPressed: i === 60, jump: i >= 60 && i < 90 });
  const rs = m.rigState();
  check('a body whose game calls neither: startled, startledBy, lookingBack and looksBack are not set, and its rig state has no word of them', !m.startled && !m.startledBy && !m.lookingBack && !m.looksBack && !('startle' in rs) && !('startleFrom' in rs) && !('lookBack' in rs));
}

console.log('2. the start');
{
  const map = ground(), m = body(), bang = { x: 200, y: 260 }; m.update(DT, map, {});
  const took = m.startle(bang), t0 = m.startled, by0 = m.startledBy; let n = 0; while (m.startled > 0 && n < 500) { m.update(DT, map, {}); n++; }
  check('startle() takes, startled is its half second and startledBy what it was', took === true && near(t0, .5) && by0 === bang, `startled ${t0}`);
  check('it counts down to 0 in half a second, and startledBy is null again', (n === 60 || n === 61) && m.startled === 0 && m.startledBy === null, `${n} steps`);
  // its legs go on: standing, running, and through a jump, with a start a second, as a twin never startled
  const runs = [['standing', () => ({})], ['running', () => ({ move: EAST })], ['in and out of jumps', i => ({ move: EAST, sprint: i % 300 > 150, jumpPressed: i % 97 === 40, jump: i % 97 >= 40 && i % 97 < 70 })]].map(([name, ctl]) => {
    const a = body(), b = body(); let ok = true, took = 0;
    for (let i = 0; i < 720; i++) { const c = ctl(i); a.update(DT, map, c); b.update(DT, map, Object.assign({}, c)); if (i % 120 === 30 && a.startle({ x: a.x + 30, y: a.y - 40 })) took++; if (!same(a, b)) ok = false; }
    return { name, ok, took };
  });
  check('its legs go on: standing, running and through jumps it moves step for step as a body that was not startled', runs.every(r => r.ok && r.took >= 3), runs.map(r => `${r.name}: ${r.took} starts`).join('; '));
}

console.log('3. the rig\'s words');
{
  const map = ground(), at = (from, o) => { const m = body(); m.update(DT, map, {}); m.startle(from, o); return [m, m.rigState()]; };
  const R = { x: 200, y: 260 }, L = { x: 200, y: 140 }, B = { x: 120, y: 200 }, A = { x: 280, y: 200 };
  const [, r] = at(R), [, l] = at(L), [, b] = at(B), [, a] = at(A);
  check('startle says how much, while it lasts', r.startle === .8 && l.startle === .8, `${r.startle}`);
  check('startleFrom: to its right +, to its left -, behind it a half turn, ahead none', near(r.startleFrom, Math.PI / 2, 1e-6) && near(l.startleFrom, -Math.PI / 2, 1e-6) && near(Math.abs(b.startleFrom), Math.PI, 1e-6) && !('startleFrom' in a), `${f2(r.startleFrom)}, ${f2(l.startleFrom)}, ${f2(b.startleFrom)}`);
  check('lookAt is the thing itself', r.lookAt === R && b.lookAt === B && a.lookAt === A);
  const [mp, p] = at([200, 260]), [, p3] = at([200, 260, 5]), [, w] = at(Math.PI / 2), [, none] = at(null), [, undef] = at();
  check('a point is looked at at its head\'s height, or at the height given', Array.isArray(p.lookAt) && p.lookAt[0] === 200 && p.lookAt[1] === 260 && near(p.lookAt[2], mp.z + mp.h * .8) && p3.lookAt[2] === 5 && near(p.startleFrom, Math.PI / 2, 1e-6), `${p.lookAt}`);
  check('the way to it, a world angle: the same start, and its head turns that way', near(w.startleFrom, Math.PI / 2, 1e-6) && w.lookAt && near(w.lookAt.yaw, Math.PI / 2, 1e-6) && w.lookAt.pitch === 0);
  check('from nowhere: a start with no side and nothing to look at', none.startle === .8 && !('startleFrom' in none) && !('lookAt' in none) && undef.startle === .8 && !('lookAt' in undef));
  { const m = body(), coin = { x: 0, y: 0 }; m.update(DT, map, {}); m.startle(R); check('a game\'s own lookAt wins', m.rigState({ lookAt: coin }).lookAt === coin && m.rigState({ lookAt: null }).lookAt === null); }
  { const m = body(); m.update(DT, map, {}); m.startle(R); for (let i = 0; i < 70; i++) m.update(DT, map, {}); const rs = m.rigState(); check('when it is over the words are gone', !('startle' in rs) && !('startleFrom' in rs) && !('lookAt' in rs)); }
}

console.log('4. its numbers');
{
  const map = ground(), mk = o => { const m = body(o); m.update(DT, map, {}); return m; }, T = { x: 200, y: 260 };
  { const m = mk(); m.startle(T, { k: .3 }); const a = m.rigState().startle; const n = mk(); n.startle(T, { k: 5 }); check('k in the call, held to 1', a === .3 && n.rigState().startle === 1); }
  { const m = mk({ startleTime: 1 }); m.startle(T); const a = m.startled; const n = mk(); n.startle(T, { time: .25 }); check('startleTime on the body, time in the call', near(a, 1) && near(n.startled, .25)); }
  { const m = mk(); m.startle(T, { k: .6 }); for (let i = 0; i < 30; i++) m.update(DT, map, {}); const left = m.startled, weak = m.startle(T, { k: .6 }), weaker = m.startle(T, { k: .2 }), same2 = m.startled, strong = m.startle(T, { k: .9 });
    check('while one lasts a second as strong or weaker does not take, a stronger one does and starts it over', weak === false && weaker === false && near(same2, left) && strong === true && near(m.startled, .5) && m.rigState().startle === .9, `${f2(left)} left, then ${f2(m.startled)}`); }
  { const m = mk(); m.startle(T); for (let i = 0; i < 62; i++) m.update(DT, map, {}); check('once it is over the same start takes again', m.startled === 0 && m.startle(T) === true && near(m.startled, .5)); }
  { const m = mk(); check('nothing of none: k 0 and time 0 do not take', m.startle(T, { k: 0 }) === false && m.startle(T, { time: 0 }) === false && !m.startled); }
}

console.log('5. when it takes');
{
  const map = ground(), T = { x: 200, y: 260 };
  { const m = body(); let air = false, took = false; for (let i = 0; i < 60; i++) { m.update(DT, map, { jumpPressed: i === 5, jump: i >= 5 && i < 30 }); if (i === 25) { air = !m.onGround; took = m.startle(T); } } check('in the air it takes', air && took === true); }
  { const m = body(); for (let i = 0; i < 30; i++) m.update(DT, map, { crouch: true }); check('crouched it takes', !!m.crouch && m.startle(T) === true); }
  { const m = body(); for (let i = 0; i < 20; i++) m.update(DT, map, { move: EAST }); m.play('roll'); m.update(DT, map, { move: EAST }); const acting = !!m.action; check('in an action it does not', acting && m.startle(T) === false && !m.startled); }
  { const m = body(); m.update(DT, map, {}); m.knock({ x: 100, y: 200 }); m.update(DT, map, {}); check('knocked it does not', (m.stun > 0 || m.downed) && m.startle(T) === false && !m.startled); }
}

console.log('6. looking back');
{
  const map = ground();
  /** it runs east from x 200 and the thing follows off px behind it, dy to its right; what looksBack was, step by step */
  const flee = ({ o, dy = 12, back = 60, steps = 600, ctl = () => ({ move: EAST }), cross } = {}) => {
    const m = body(o), tw = body(o), T = { x: 200 - back, y: 200 + dy, r: 5 }, R = { m, T, log: [], sameAs: true, words: true };
    R.ret = m.lookBack(T);
    for (let i = 0; i < steps; i++) {
      const c = ctl(i); T.x = m.x - back; if (cross && i === cross) T.y = 200 - dy;
      m.update(DT, map, c); tw.update(DT, map, Object.assign({}, c)); if (!same(m, tw)) R.sameAs = false;
      const rs = m.rigState(); R.log.push(m.looksBack || 0);
      if (m.looksBack ? !(rs.lookBack === m.looksBack && rs.lookAt === T) : ('lookBack' in rs || 'lookAt' in rs)) R.words = false;
    }
    R.runs = []; for (let i = 0, s = 0; i <= R.log.length; i++) if (i === R.log.length || R.log[i] !== R.log[s]) { R.runs.push([R.log[s], i - s]); s = i; }
    return R;
  };
  const r = flee(), l = flee({ dy: -12 });
  check('lookBack(thing) gives the thing back, and lookingBack is it', r.ret === r.T && r.m.lookingBack === r.T);
  check('running from it, it glances back at once', r.runs[0][0] === 0 && r.runs[0][1] <= 30 && r.runs[1][0] === 1, `after ${r.runs[0][1]} steps, as soon as it is at a run`);
  check('a glance is glanceTime long (.7 s) and the next is glanceEvery after it (1.3 s)', r.runs[1][1] === 84 && r.runs[2][0] === 0 && r.runs[2][1] === 156 && r.runs[3][0] === 1 && r.runs[3][1] === 84, r.runs.slice(1, 5).map(q => `${q[0] ? 'back' : 'ahead'} ${q[1]}`).join(', '));
  check('over the shoulder the thing is on: 1 to its right, -1 to its left', r.log.every(v => v === 0 || v === 1) && l.log.every(v => v === 0 || v === -1) && l.runs[1][0] === -1);
  { const c = flee({ cross: 60 }); check('a glance keeps its shoulder when the thing crosses behind it, and the next is over the other', c.runs[1][0] === 1 && c.runs[1][1] === 84 && c.runs[3][0] === -1, c.runs.slice(1, 4).map(q => q.join(' for ')).join(', ')); }
  check('the rig\'s state says lookBack, 1 or -1, and lookAt, the thing, during a glance and neither between', r.words && l.words);
  check('it runs on, step for step as a body that does not look back', r.sameAs && l.sameAs);
  { const s = flee({ ctl: () => ({ move: EAST, sprint: true }) }); check('at a sprint too', s.sameAs && s.runs[1][0] === 1 && s.runs[1][1] === 84); }
}

console.log('7. when it glances');
{
  const map = ground(), glances = ({ at = [200, 200], T, ctl, steps = 300, o, each }) => { const m = body(o, at); m.lookBack(T); let n = 0, first = -1; for (let i = 0; i < steps; i++) { if (each) each(i, m, T); m.update(DT, map, ctl(i, m)); if (m.looksBack) { n++; if (first < 0) first = i; } } return { n, first, m }; };
  const behind = m => ({ x: m ? m.x - 60 : 140, y: 212, r: 5 });
  check('standing it does not glance', glances({ T: behind(), ctl: () => ({}) }).n === 0);
  check('going toward the thing it does not', glances({ T: { x: 500, y: 212 }, ctl: () => ({ move: EAST }) }).n === 0);
  check('with the thing beside it, or ahead and to a side, it does not: a turn of the head that way is the game\'s lookAt', glances({ T: { x: 200, y: 100 }, ctl: () => ({ move: EAST }), each: (i, m, T) => { T.x = m.x; } }).n === 0 && glances({ T: { x: 200, y: 260 }, ctl: () => ({ move: EAST }), each: (i, m, T) => { T.x = m.x + 30; } }).n === 0);
  { const far = glances({ T: { x: -200, y: 212 }, ctl: () => ({ move: EAST }), steps: 120 }), nearer = glances({ T: { x: -200, y: 212 }, ctl: () => ({ move: EAST }), steps: 120, o: { lookBackNear: 1000 } }); check('beyond lookBackNear (300) it does not; lookBackNear is the body\'s', far.n === 0 && nearer.n > 60, `${far.n} and ${nearer.n} steps`); }
  { const T = { x: 140, y: 212 }, g = glances({ T, ctl: i => ({ move: EAST, jumpPressed: i === 40, jump: i >= 40 && i < 70 }), each: (i, m) => { T.x = m.x - 60; }, steps: 100 }); const m = g.m; check('in the air it does not: a jump ends a glance', g.first >= 0 && g.first < 30); }
  { const T = { x: 140, y: 212 }; const m = body(); m.lookBack(T); let air = 0, bad = 0; for (let i = 0; i < 100; i++) { T.x = m.x - 60; m.update(DT, map, { move: EAST, jumpPressed: i === 40, jump: i >= 40 && i < 70 }); if (!m.onGround) { air++; if (m.looksBack) bad++; } } check('and none begins in it', air > 20 && bad === 0, `${air} steps in the air`); }
  { const T = { x: 140, y: 212 }; const m = body(); m.lookBack(T); let act = 0, bad = 0; let was1 = 0; for (let i = 0; i < 120; i++) { T.x = m.x - 60; const was = !!m.action; m.update(DT, map, { move: EAST }); if (i === 30) { was1 = m.looksBack; m.play('roll'); } if (was && m.action) { act++; if (m.looksBack) bad++; } } check('nor in an action: a roll ends a glance on its first step', was1 === 1 && act > 20 && bad === 0, `${act} steps of a roll`); }
  { // it flees east for a second and a half, stands for a second, and flees again
    const T = { x: 140, y: 212 }, m = body(); m.lookBack(T); const on = [];
    for (let i = 0; i < 540; i++) { const away = i < 180 || i >= 300; T.x = m.x - 60; m.update(DT, map, away ? { move: EAST } : {}); on.push(m.looksBack ? 1 : 0); }
    const stop = on.lastIndexOf(1, 299), again = on.indexOf(1, 300); check('stopped, the glance is over; a new flight begins with a glance, wherever the last one was', stop < 215 && again >= 300 && again < 312, `the last glance of the first flight ended at step ${stop}, the stick at 300, glancing from ${again}`); }
  { const T = { x: 140, y: 212 }, m = body(); m.lookBack(T); for (let i = 0; i < 40; i++) { T.x = m.x - 60; m.update(DT, map, { move: EAST }); } const was = m.looksBack, ret = m.lookBack(null); let n = 0; for (let i = 0; i < 300; i++) { T.x = m.x - 60; m.update(DT, map, { move: EAST }); if (m.looksBack) n++; } check('lookBack(null) ends it at once', was === 1 && ret === null && m.lookingBack === null && n === 0 && !('lookBack' in m.rigState())); }
  { const T = { x: 140, y: 212 }, m = body({ glanceTime: .25, glanceEvery: .5 }); m.lookBack(T); const log = []; for (let i = 0; i < 400; i++) { T.x = m.x - 60; m.update(DT, map, { move: EAST }); log.push(m.looksBack ? 1 : 0); } const a = log.indexOf(1), b = log.indexOf(0, a), c = log.indexOf(1, b); check('glanceTime and glanceEvery are the body\'s', b - a === 30 && c - b === 60, `${b - a} steps back, ${c - b} ahead`); }
}

console.log('8. the figure');
{
  const base = { x: 0, y: 0, z: 0, facing: 0, speed: 0, ground: true, frame: true }, num = rig => Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite)), dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const R = E.REACTIONS.startle, A = E.ACTIONS.lookBack;
  check('E.REACTIONS.startle is there: the shoulders up, the trunk thrown back, played once', !!R && R.tuck >= .8 && R.lean < 0 && R.hold > 0 && !R.keep);
  // a start from ahead, on a figure that stands: at its extreme a few frames in, and settled again a second later
  { const a = new E.Humanoid({ seed: 7 }), b = new E.Humanoid({ seed: 7 }); for (let i = 0; i < 60; i++) { a.update(DT, base); b.update(DT, base); }
    let far = 0, back = 0, ok = true; for (let i = 0; i < 150; i++) { a.update(DT, Object.assign({}, base, i < 60 ? { startle: 1 } : {})); b.update(DT, base); const d = a.J.head[0] - b.J.head[0]; if (i < 14) back = Math.min(back, d); if (i < 14) far = Math.max(far, dist(a.J.head, b.J.head)); if (!num(a)) ok = false; }
    const end = dist(a.J.head, b.J.head), feet = dist(a.J.footL, b.J.footL) + dist(a.J.footR, b.J.footR);
    check('it throws the head and the trunk back from what is ahead of it within a few frames', far > 1 && back < -.8, `the head ${f1(-back)} back, ${f1(far)} from where it was`);
    check('and settles: a second later it stands as it stood, its feet where they were', end < .25 && feet < .05 && ok, `the head ${f2(end)} off`); }
  check('E.ACTIONS.lookBack is there, an action of the upper body that stays while the word is said', !!A && A.mask === 'upper' && A.stay === true && typeof A.word === 'function' && A.word(0) === null);
  { const fig = side => { const rig = new E.Humanoid({ seed: 7 }), st = Object.assign({ x: 0, y: 0, z: 0, facing: 0, speed: 0, ground: true }, side ? { lookBack: side } : {}); for (let i = 0; i < 60; i++) rig.update(DT, st); return rig; };
    const a = fig(0), r = fig(1), l = fig(-1), c = a.J.hipC[1];
    check('the chest is turned back toward that shoulder: the near shoulder back, the far one forward, the hands with them', r.J.shR[0] < a.J.shR[0] - 1 && r.J.shL[0] > a.J.shL[0] + 1 && dist(r.J.handR, a.J.handR) > 1.5 && dist(r.J.handL, a.J.handL) > 1.5, `right shoulder ${f1(a.J.shR[0] - r.J.shR[0])} back, left ${f1(r.J.shL[0] - a.J.shL[0])} forward`);
    check('its legs are its own', ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'].every(j => dist(a.J[j], r.J[j]) < 1e-9));
    check('every part keeps its length: the turn is a turn', near(dist(r.J.shL, r.J.shR), dist(a.J.shL, a.J.shR), 1e-6) && near(dist(r.J.shR, r.J.elbowR), dist(a.J.shR, a.J.elbowR), 1e-6) && near(dist(r.J.elbowL, r.J.handL), dist(a.J.elbowL, a.J.handL), 1e-6));
    check('over the other shoulder it turns the other way as far', near(r.J.shR[0] - a.J.shR[0], l.J.shL[0] - a.J.shL[0], .35) && l.J.shL[0] < a.J.shL[0] - 1 && l.J.shR[0] > a.J.shR[0] + 1, `${f1(a.J.shL[0] - l.J.shL[0])} back`);
    check('every joint is a number', num(a) && num(r) && num(l)); }
}

console.log('9. random input, started and chased at random');
{
  const run = (seed, calls) => {
    const map = ground(), m = body({}, [300, 200]), rig = new E.Humanoid({ seed: 7 }), W = { x: 100, y: 240, r: 5 }, out = []; let s = seed, c = {}, bad = 0, starts = 0, glances = 0;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 24000; i++) {
      if (i % 70 === 0) { const g = rnd() * 6.283, away = Math.atan2(m.y - W.y, m.x - W.x), aim = rnd() < .5 ? away + (rnd() - .5) : g; c = { move: rnd() < .1 ? [0, 0] : [Math.cos(aim), Math.sin(aim)], sprint: rnd() < .3, jumpPressed: rnd() < .12, jump: rnd() < .5, crouch: rnd() < .08 }; } else c.jumpPressed = false;
      const wa = Math.atan2(m.y - W.y, m.x - W.x); W.x += Math.cos(wa) * 60 * DT; W.y += Math.sin(wa) * 60 * DT;   // (it comes after the body)
      const r1 = rnd(), r2 = rnd(), r3 = rnd(), r4 = rnd();
      if (calls) { if (r1 < .004) { if (m.startle(r2 < .3 ? null : r2 < .6 ? r3 * 6.283 : { x: m.x + (r3 - .5) * 200, y: m.y + (r4 - .5) * 200 }, { k: .3 + r4 * .7 })) starts++; } if (i % 1500 === 0) m.lookBack(i % 3000 === 0 ? W : null); }
      if (r1 > .998) m.knock({ x: m.x + 10, y: m.y }); if (m.inHazard) m.respawn();
      m.update(DT, map, c); const rs = m.rigState({ frame: true }); rig.update(DT, rs); if (m.looksBack) glances++;
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      out.push(m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing);
    }
    return { bad, starts, glances, out };
  };
  const a = run(9, true), b = run(9, true), plain = run(9, false), c = run(31, true);
  check('every number stays a number, the figure\'s joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('it was startled and it glanced back', a.starts > 30 && c.starts > 30 && a.glances > 300 && c.glances > 300, `${a.starts} and ${c.starts} starts, ${a.glances} and ${c.glances} steps of glances`);
  check('the same run twice is the same run', a.out.length === b.out.length && a.out.every((v, i) => v === b.out[i]));
  { const k = a.out.findIndex((v, i) => v !== plain.out[i]); check('and it is, step for step, the body that was never startled and never looked back', k < 0 && plain.starts === 0 && plain.glances === 0, k < 0 ? '24000 steps' : `differs at step ${Math.floor(k / 7)}`); }
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-startle: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-startle: all passed');
