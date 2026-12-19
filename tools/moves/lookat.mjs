// The look-at suite (engine/my-3d2dge.js, section 11b: a Humanoid's head turned to look at something, state lookAt):
// each case on a rig with no browser, drawn into a surface that only keeps what was drawn.
//   1. a rig nobody asks to look: its joints and its drawing are as they were; a look moves no joint
//   2. where it looks: ahead, to each hand, up and down, a ground direction, { yaw, pitch }, a thing, another rig; the
//      neck's limits; whichever way the body faces, whatever its size; in the side views' world (x and z)
//   3. something behind it: over the shoulder the camera sees, staying on that side until it is clearly on the other
//   4. the turn itself: an ease with a gentle start and no overshoot, the same at any frame rate, and back to rest
//   5. when it lets go: a roll, a flinch, lying down, a crawl, a swim, a motion clip; it keeps looking in a crouch,
//      seated, in the air and on a ladder
//   6. what turns: the head's details, about the top of the neck, and nothing else of the figure, in every view
//   7. through the bodies: a Platformer and a Mover pass lookAt in rigState; a crawl and a dodge roll let the head go
//   8. targets with no place, and random ones: never a number that isn't one, never past the neck's limits
// Usage: node tools/moves/lookat.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const f2 = v => (+v).toFixed(2), f3 = v => (+v).toFixed(3), near = (a, b, e = .02) => Math.abs(a - b) <= e, deg = r => Math.round(r * 180 / Math.PI) + ' deg';
const YAW = 1.25, UP = .7, DOWN = .6;   // the neck's limits (section 11b)
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7 }, o));
/** step a rig n times with state s (60 a second unless told) */
const run = (rig, s, n = 120, dt = 1 / 60) => { for (let i = 0; i < n; i++) rig.update(dt, s); return rig; };
/** a rig that has stood a while and then looked at L for two seconds: where its head ended */
const look = (L, s = {}, o = {}) => { const base = Object.assign({ x: 0, y: 0, z: 0, facing: 0 }, s), r = run(mk(o), base, 60); return run(r, Object.assign({ lookAt: L }, base)); };
const jointsOf = rig => JSON.stringify(rig.J), finiteRig = rig => Number.isFinite(rig.headYaw) && Number.isFinite(rig.headPitch) && Object.values(rig.J).every(p => p.every(Number.isFinite));
/** a drawing surface that only keeps what was drawn: each call with its numbers and the colour set at the time */
const pen = () => { const calls = [], st = {}; return new Proxy(st, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : (...a) => { calls.push({ k, a, c: t.fillStyle }); } }); };
const drawn = (rig, view) => { const g = pen(); rig.draw(g, 200, 200, view); return g.calls; };
const key = c => c.k + '(' + c.a.map(v => typeof v === 'number' ? +v.toFixed(3) : v).join(',') + ')' + c.c;
const VIEWS = Object.keys(E.VIEWS);

console.log('1. a rig nobody asks to look');
{
  const a = mk(), b = mk(), c = mk(); let same = true, still = true, zero = true;
  for (let i = 0; i < 240; i++) {
    const s = { x: i * .5, y: 0, z: 0, facing: .4, vx: 30, vy: 0 };
    a.update(1 / 60, s); b.update(1 / 60, Object.assign({ lookAt: [null, undefined, 0, false][i % 4] }, s)); c.update(1 / 60, Object.assign({ lookAt: i < 120 ? { yaw: 1, pitch: .4 } : null }, s));
    if (jointsOf(a) !== jointsOf(b)) same = false; if (b.headYaw !== 0 || b.headPitch !== 0) zero = false;
    if (jointsOf(a) !== jointsOf(c)) still = false;
  }
  check('with the key missing or empty its joints are the same, step for step, and its head never turns', same && zero);
  check('a look moves no joint: a rig that looks has the joints of one that does not, at every step', still);
  check('after the look ends its head is exactly ahead again', c.headYaw === 0 && c.headPitch === 0, `yaw ${c.headYaw}, pitch ${c.headPitch}`);
  const off = VIEWS.filter(v => drawn(a, E.VIEWS[v]).map(key).join('|') !== drawn(c, E.VIEWS[v]).map(key).join('|'));
  check('and it is drawn as the rig that never looked, call for call, in every view', !off.length, off.length ? 'differs in ' + off.join(', ') : VIEWS.join(', '));
  check('a new rig starts with its head ahead', mk().headYaw === 0 && mk().headPitch === 0);
}

console.log('2. where it looks');
{
  const r0 = run(mk(), { x: 0, y: 0, z: 0, facing: 0 }, 180), hz = r0.J.head[2];
  const ahead = look([100, 0, hz]), right = look([100, 100, hz]), left = look([100, -100, hz]);
  check('a point straight ahead at the height of its head: the head stays ahead', near(ahead.headYaw, 0) && near(ahead.headPitch, 0), `yaw ${f3(ahead.headYaw)}, pitch ${f3(ahead.headPitch)}`);
  check('a point 45 degrees to its right hand turns it 45 degrees that way (+), to its left the other (-)', near(right.headYaw, Math.PI / 4) && near(left.headYaw, -Math.PI / 4) && near(right.headPitch, 0), `${deg(right.headYaw)}, ${deg(left.headYaw)}`);
  check('+ is the side of its right hand', r0.J.handR[1] > 0 && r0.worldOffset([0, 1, 0])[1] > 0, `the right hand is at r ${f2(r0.J.handR[1])}`);
  const up = look([100, 0, 400]), down = look([100, 0, -400]), side = look([0, 100, hz]), other = look([0, -100, hz]);
  check('a point high above tips it up as far as a neck goes (40 degrees), one far below down (34 degrees)', near(up.headPitch, UP, 1e-6) && near(down.headPitch, -DOWN, 1e-6) && near(up.headYaw, 0), `${deg(up.headPitch)}, ${deg(down.headPitch)}`);
  check('a point square to its side turns it as far as a neck goes (72 degrees) and no further', near(side.headYaw, YAW, 1e-6) && near(other.headYaw, -YAW, 1e-6), `${deg(side.headYaw)}, ${deg(other.headYaw)}`);
  const dir = look([1, 1]), dirS = look([0, 1]), dirB = look([3, -3], { facing: -Math.PI / 4 });
  check('a ground direction [dx, dy] turns it that way and leaves it level', near(dir.headYaw, Math.PI / 4, 1e-6) && dir.headPitch === 0 && near(dirS.headYaw, YAW, 1e-6) && near(dirB.headYaw, 0, 1e-6), `${deg(dir.headYaw)}, ${deg(dirS.headYaw)}, ${deg(dirB.headYaw)}`);
  const yp = look({ yaw: .5, pitch: -.3 }), big = look({ yaw: 9, pitch: 9 }), neg = look({ yaw: -9, pitch: -9 }), only = look({ pitch: .2 });
  check('{ yaw, pitch } turns it by those angles', near(yp.headYaw, .5, 1e-6) && near(yp.headPitch, -.3, 1e-6) && near(only.headYaw, 0, 1e-6) && near(only.headPitch, .2, 1e-6), `${f3(yp.headYaw)}, ${f3(yp.headPitch)}`);
  check('and no further than the neck goes', near(big.headYaw, YAW, 1e-6) && near(big.headPitch, UP, 1e-6) && near(neg.headYaw, -YAW, 1e-6) && near(neg.headPitch, -DOWN, 1e-6));
  const pitchTo = (rig, z, d) => Math.atan2(z - rig.J.head[2] * rig.o.size, d);
  const tall = look({ x: 100, y: 0, z: 0, h: 60 }), flat = look({ x: 100, y: 0 }), raised = look({ x: 100, y: 0, z: 30, h: 60 });
  check('a thing with a height is looked at near its top (z + .8 h)', near(tall.headPitch, pitchTo(tall, 48, 100)) && tall.headPitch > .15 && near(raised.headPitch, pitchTo(raised, 78, 100)), `${deg(tall.headPitch)}, and 30 higher ${deg(raised.headPitch)}`);
  check('a thing with none where it stands', near(flat.headPitch, pitchTo(flat, 0, 100)) && flat.headPitch < -.2, deg(flat.headPitch));
  const friend = run(mk({ seed: 3 }), { x: 100, y: 0, z: 0, facing: Math.PI }, 60), giant = run(mk({ seed: 3, size: 2 }), { x: 100, y: 0, z: 0, facing: Math.PI }, 60), above = run(mk({ seed: 3 }), { x: 100, y: 0, z: 40, facing: Math.PI }, 60);
  const atFriend = look(friend), atGiant = look(giant), atAbove = look(above);
  check('another rig is looked at at its head: level for one its own size', near(atFriend.headPitch, 0, .03) && near(atFriend.headYaw, 0, .03), `pitch ${f3(atFriend.headPitch)}`);
  check('up at one twice its size, and at one standing higher', near(atGiant.headPitch, pitchTo(atGiant, giant.J.head[2] * 2, 100), .03) && atGiant.headPitch > .2 && near(atAbove.headPitch, pitchTo(atAbove, 40 + above.J.head[2], 100), .03) && atAbove.headPitch > .3, `${deg(atGiant.headPitch)}, ${deg(atAbove.headPitch)}`);
  const turns = [0, 1.3, 2.7, -2.2, Math.PI].map(f => look([50 + 100 * Math.cos(f + .6), -20 + 100 * Math.sin(f + .6), hz], { x: 50, y: -20, facing: f }).headYaw);
  check('whichever way the body faces, and wherever it stands', turns.every(y => near(y, .6)), turns.map(f3).join(', '));
  const bigOne = look([200, 0, hz * 2], {}, { size: 2 }), bigUp = look([200, 0, hz * 2 + 100], {}, { size: 2 });
  check('at any size (its head is higher, so the same point is lower to it)', near(bigOne.headPitch, 0, .03) && near(bigUp.headPitch, Math.atan2(100, 200), .03), `${f3(bigOne.headPitch)}, ${deg(bigUp.headPitch)}`);
  const star = look({ x: 100, z: 70 }, { y: undefined }), back = look({ x: 100, z: 70 }, { facing: Math.PI, y: undefined });
  check('in the side views\' world (x and z, no y): a star ahead and above', near(star.headYaw, 0) && near(star.headPitch, pitchTo(star, 70, 100)) && star.headPitch > .3, `yaw ${f3(star.headYaw)}, pitch ${deg(star.headPitch)}`);
  check('and behind it, when it faces the other way: over a shoulder', near(Math.abs(back.headYaw), YAW, 1e-6) && back.headPitch > .3, deg(back.headYaw));
  const over = look([0, 0, 300]), under = look([.4, .3, -50]), close = look([3, 3, 300]);
  check('right overhead or underfoot it tips and does not turn', near(over.headYaw, 0, 1e-6) && near(over.headPitch, UP, 1e-6) && near(under.headYaw, 0, 1e-6) && near(under.headPitch, -DOWN, 1e-6) && Math.abs(close.headYaw) < .7, `overhead ${f3(over.headYaw)}, a step to the side ${f3(close.headYaw)}`);
}

console.log('3. something behind it');
{
  const hz = run(mk(), { facing: 0 }, 60).J.head[2];
  const bR = look([-100, 5, hz]), bL = look([-100, -5, hz]);
  check('before it is ever drawn: over the shoulder the thing is nearer', near(bR.headYaw, YAW, 1e-6) && near(bL.headYaw, -YAW, 1e-6), `${deg(bR.headYaw)}, ${deg(bL.headYaw)}`);
  // drawn in the side view, facing right and facing left: the camera sees one hand, then the other
  const sides = [0, Math.PI].map(f => { const r = run(mk(), { x: 0, y: 0, z: 0, facing: f }, 30); drawn(r, E.VIEWS.side); const cam = r._camSide; run(r, { x: 0, y: 0, z: 0, facing: f, lookAt: [-100 * Math.cos(f), 0, hz] }); return { cam, yaw: r.headYaw }; });
  check('once drawn: over the shoulder the camera sees, whichever way it faces', sides[0].cam === -sides[1].cam && sides.every(s => near(s.yaw, s.cam * YAW, 1e-6)), sides.map(s => `camera on its ${s.cam > 0 ? 'right' : 'left'}: ${deg(s.yaw)}`).join(', '));
  // a thing that passes behind it, from its right side round to its left
  const r = run(mk(), { facing: 0 }, 30), at = a => [100 * Math.cos(a), 100 * Math.sin(a), hz]; let lo = 9, hi = -9;
  run(r, { facing: 0, lookAt: at(2.0) }, 60);
  for (let i = 0; i <= 120; i++) { const a = 2.0 + (2 * Math.PI - 2.75 - 2.0) * i / 120; r.update(1 / 60, { facing: 0, lookAt: at(a) }); lo = Math.min(lo, r.headYaw); hi = Math.max(hi, r.headYaw); }   // (to 2.75 radians on the other side: still behind)
  check('a thing passing behind it: the head stays on the side it was', lo > 1.2 && near(r.headYaw, YAW, 1e-3), `between ${deg(lo)} and ${deg(hi)}`);
  let fast = 0, prev = r.headYaw;
  for (let i = 0; i < 90; i++) { r.update(1 / 60, { facing: 0, lookAt: at(-2.0) }); fast = Math.max(fast, Math.abs(r.headYaw - prev)); prev = r.headYaw; }
  check('until the thing is clearly on the other: then it swings round the front, in an ease', near(r.headYaw, -YAW, 1e-3) && fast < .2, `to ${deg(r.headYaw)}, at most ${f3(fast * 60)} radians a second`);
  const l = run(mk(), { facing: 0 }, 30); drawn(l, E.VIEWS.side); run(l, { facing: 0, lookAt: [0, -l._camSide * 100, hz] }, 60); const was = l.headYaw; run(l, { facing: 0, lookAt: [-100, 0, hz] }, 60);
  check('a head already turned from the camera stays on its side for a thing behind', Math.sign(was) === -l._camSide && near(l.headYaw, Math.sign(was) * YAW, 1e-3), `${deg(was)} to ${deg(l.headYaw)}`);
}

console.log('4. the turn itself');
{
  const r = run(mk(), { facing: 0 }, 30), tr = [];
  for (let i = 0; i < 60; i++) { r.update(1 / 60, { facing: 0, lookAt: { yaw: 1, pitch: .5 } }); tr.push(r.headYaw); }
  check('a gentle start: the first sixtieth of a second moves it a fiftieth of the way', tr[0] > 0 && tr[0] < .03 && tr[1] - tr[0] > tr[0], f3(tr[0]));
  check('it never overshoots or goes back on the way there', tr.every((v, i) => v <= 1 && (!i || v >= tr[i - 1])));
  check('most of the way in a third of a second, there in under one', tr[19] > .9 && tr[23] > .95 && tr[59] > .999, `${f3(tr[19])} after .33 s, ${f3(tr[23])} after .4 s`);
  const at = [30, 60, 120, 240].map(hz => { const q = run(mk(), { facing: 0 }, 30); run(q, { facing: 0, lookAt: { yaw: 1, pitch: .5 } }, hz / 2, 1 / hz); return [q.headYaw, q.headPitch]; });
  check('the same turn at 30, 60, 120 and 240 steps a second', at.every(v => near(v[0], at[0][0], 1e-9) && near(v[1], at[0][1], 1e-9)), at.map(v => v[0].toFixed(6)).join(', '));
  const back = []; for (let i = 0; i < 120; i++) { r.update(1 / 60, { facing: 0 }); back.push(r.headYaw); }
  const home = back.findIndex(v => v === 0);
  check('with the key gone it eases back and comes to rest exactly ahead', home > 20 && home < 70 && back.every((v, i) => v >= 0 && (!i || v <= back[i - 1])) && back.slice(home).every(v => v === 0) && r.headPitch === 0, `at rest after ${f2((home + 1) / 60)} s`);
  // a new target in the middle of a turn: the head goes on from where it is, at the speed it has
  const q = run(mk(), { facing: 0 }, 30); run(q, { facing: 0, lookAt: { yaw: 1 } }, 8); const v0 = q.headYaw; q.update(1 / 60, { facing: 0, lookAt: { yaw: 1 } }); const v1 = q.headYaw; q.update(1 / 60, { facing: 0, lookAt: { yaw: -1 } }); const v2 = q.headYaw;
  check('a new target in the middle of a turn: no jump, it slows and comes round', v2 > v1 - .01 && v2 - v1 < v1 - v0 && near(run(q, { facing: 0, lookAt: { yaw: -1 } }, 90).headYaw, -1, 1e-3), `${f3(v0)}, ${f3(v1)}, ${f3(v2)}`);
}

console.log('5. when it lets go');
{
  const L = { yaw: 1, pitch: .3 }, out = {};
  for (const [name, s, lets] of [['a roll', { flip: .5 }, true], ['a flinch', { hurt: true }, true], ['lying down', { down: 1 }, true], ['the pose down', { pose: 'down' }, true], ['a crawl', { crawl: 1 }, true], ['a swim', { swim: 1 }, true],
    ['a crouch', { crouch: true }, false], ['seated', { sit: 1 }, false], ['in the air', { air: true, vz: 80 }, false], ['on a ladder', { climb: true }, false], ['running', { vx: 90 }, false]]) {
    const r = run(mk(), { facing: 0 }, 30); run(r, { facing: 0, lookAt: L }, 60); const before = r.headYaw;
    run(r, Object.assign({ facing: 0, lookAt: L }, s), 90); const during = [r.headYaw, r.headPitch];
    run(r, { facing: 0, lookAt: L }, 120);
    out[name] = { lets, ok: before > .95 && (lets ? near(during[0], 0, .02) && near(during[1], 0, .02) : near(during[0], 1, .02) && near(during[1], .3, .02)) && near(r.headYaw, 1, .02) && finiteRig(r), during };
  }
  const say = lets => Object.keys(out).filter(k => out[k].lets === lets), bad = Object.keys(out).filter(k => !out[k].ok);
  check('the head lets go and comes back after: ' + say(true).join(', '), !bad.some(k => out[k].lets), bad.map(k => `${k}: ${out[k].during.map(f3)}`).join('; '));
  check('it keeps looking: ' + say(false).join(', '), !bad.some(k => !out[k].lets), bad.map(k => `${k}: ${out[k].during.map(f3)}`).join('; '));
  const r = run(mk(), { facing: 0 }, 30); run(r, { facing: 0, lookAt: L }, 60);
  const I = [1, 0, 0, 0, 1, 0, 0, 0, 1]; r.mocapTilt = { body: I, head: I }; run(r, { facing: 0, lookAt: L }, 60); const clip = r.headYaw; drawn(r, E.VIEWS.iso); r.mocapTilt = null; run(r, { facing: 0, lookAt: L }, 60);
  check('while a motion clip turns the head itself', near(clip, 0, .02) && near(r.headYaw, 1, .02), `${f3(clip)}, then ${f3(r.headYaw)}`);
  const half = run(mk(), { facing: 0 }, 30); run(half, { facing: 0, lookAt: L, down: .5 }, 90);
  check('half way down it looks half as far', half.headYaw > .2 && half.headYaw < .8, f3(half.headYaw));
}

console.log('6. what turns');
{
  const S = (f, r, z) => [f, r, z], eq = (a, b, e = 1e-9) => a.every((v, i) => Math.abs(v - b[i]) <= e);
  const rest = run(mk(), { facing: 0 }, 60), R = rest.o.headR, nk = R * .6, H0 = rest.J.head, P0 = rest._offsets(S);
  check('a head that is not turned: its details sit where they did', eq(P0(H0, 1, 2, 3), [H0[0] + 1, H0[1] + 2, H0[2] + 3]) && eq(P0(H0), H0));
  const yawed = look({ yaw: .9 }), H = yawed.J.head, P = yawed._offsets(S), e1 = P(H, R, 0, 0);
  check('turned to the right, the face (a point in front of the head) goes right, about the head\'s own middle', eq(e1, [H[0] + R * Math.cos(.9), H[1] + R * Math.sin(.9), H[2]], 1e-6), e1.map(f2).join(', '));
  const tipped = look({ pitch: .5 }), Ht = tipped.J.head, Pt = tipped._offsets(S), e2 = Pt(Ht, R, 0, 0), top = Pt(Ht, 0, 0, R);
  check('tipped up, the face rises and the crown goes back', e2[2] > Ht[2] + .3 * R && e2[0] < Ht[0] + R && top[0] < Ht[0] - .3 * R && eq([e2[1]], [Ht[1]]), `face ${e2.map(f2)}, crown ${top.map(f2)}`);
  const both = look({ yaw: -.8, pitch: -.4 }), Hb = both.J.head, Pb = both._offsets(S); let rigid = true;
  for (const p of [[R, 0, 0], [0, R, 0], [0, 0, R], [1, -2, 3], [-R, .5 * R, -.2 * R]]) { const q = Pb(Hb, ...p), d = Math.hypot(q[0] - Hb[0], q[1] - Hb[1], q[2] - Hb[2] + nk); if (Math.abs(d - Math.hypot(p[0], p[1], p[2] + nk)) > 1e-9) rigid = false; }
  check('it turns about the top of the neck: that point stays, and every detail keeps its distance from it', eq(Pb(Hb, 0, 0, -nk), [Hb[0], Hb[1], Hb[2] - nk]) && rigid);
  const others = Object.keys(both.J).filter(k => both.J[k] !== Hb), moved = others.filter(k => !eq(Pb(both.J[k], 1, 2, 3), [both.J[k][0] + 1, both.J[k][1] + 2, both.J[k][2] + 3]));
  check('nothing drawn round another joint moves (' + others.length + ' joints)', others.length >= 12 && !moved.length, moved.join(', '));
  // the drawing: what differs between a head ahead and a head turned is all at the head
  const far = [], none = [], reaches = [];
  for (const v of VIEWS) for (const facing of [.4, 2.2, -1.9]) {
    const a = run(mk({ hair: 'short' }), { facing }, 120), b = run(mk({ hair: 'short' }), { facing }, 60); run(b, { facing, lookAt: { yaw: .9, pitch: .3 } }, 60);   // (the same 120 steps: the same breath and blink)
    const ca = drawn(a, E.VIEWS[v]), cb = drawn(b, E.VIEWS[v]), ka = new Set(ca.map(key)), kb = new Set(cb.map(key)), w = a.worldOffset(a.J.head), V = a.lastView, hp = V.p(w[0], w[1], w[2]);   // (lastView: the view the figure was drawn with)
    const diff = [...ca.filter(c => !kb.has(key(c))), ...cb.filter(c => !ka.has(key(c)))], reach = Math.max(...diff.map(c => Math.hypot(c.a[0] + c.a[2] / 2 - 200 - hp[0], c.a[1] + c.a[3] / 2 - 200 - hp[1])), 0);
    if (!diff.length) none.push(v + ' ' + facing); reaches.push(reach / (R * V.scale)); if (reach > 3.2 * R * V.scale + 2) far.push(`${v} ${facing}: ${f2(reach)} px`);
  }
  check('in every view the turned head is drawn differently, and only at the head', !far.length && !none.length, far.concat(none.map(n => 'no change in ' + n)).join('; ') || `nothing changes further than ${f2(Math.max(...reaches))} head radii from the head's middle`);
  // every head there is, turned every way: drawn without an error and without a number that isn't one
  const HEADS = [{ hair: 'short' }, { hair: 'spiky' }, { hair: 'long' }, { hair: 'ponytail' }, { hair: 'bald' }, { hood: true }, { hat: 'cap' }, { hat: 'helmet' }, { hat: 'crown' }, { hat: 'pointed' }, { skeleton: true }, { style: 'classic' }, { build: 'chibi' }, { cape: true, weapon: 'sword' }];
  let n = 0; const wrong = [];
  for (const h of HEADS) for (const v of VIEWS) for (const L of [{ yaw: YAW, pitch: UP }, { yaw: -YAW, pitch: -DOWN }, { yaw: .3, pitch: UP }, { yaw: -YAW }]) {
    try {
      const r = run(mk(h), { facing: 1.1, vx: 20, vy: 30 }, 20); run(r, { facing: 1.1, vx: 20, vy: 30, lookAt: L }, 40); const c = drawn(r, E.VIEWS[v]); n++;
      if (!c.length || c.some(q => !q.a.every(Number.isFinite)) || !finiteRig(r)) wrong.push(JSON.stringify(h) + ' ' + v + ': a number that is not one');
    } catch (e) { wrong.push(JSON.stringify(h) + ' ' + v + ': ' + e.message); }
  }
  check(`every hair, hat and style draws with its head turned (${n} drawings)`, !wrong.length, wrong.slice(0, 3).join('; '));
}

console.log('7. through the bodies');
{
  const W = 40, ground = '#'.repeat(W), rowAt = f => { const a = Array(W).fill(' '); f(a); return a.join(''); };
  const map = new E.PlatformMap({ rows: [...Array(7).fill(' '.repeat(W)), rowAt(a => { a[6] = '@'; }), ground], legend: { '#': 1, '@': 'hero' }, types: { 1: {} } }), at = map.find('hero');
  const hero = new E.Platformer({ x: at.x, z: at.z, w: 9, h: 28, run: 95, jump: 300, crouch: true }), rig = mk(), star = { x: at.x + 120, z: at.z + 70 }, log = [];
  for (let i = 0; i < 900; i++) {
    const c = i < 120 ? {} : i < 480 ? { x: 1 } : i < 540 ? {} : i < 720 ? { down: true, x: 1 } : {};
    hero.update(1 / 120, map, c); const rs = hero.rigState({ lookAt: star }); rig.update(1 / 120, rs);
    log.push({ x: hero.x, yaw: rig.headYaw, pitch: rig.headPitch, crawl: !!rs.crawl, key: rs.lookAt === star, ok: finiteRig(rig) });
  }
  const stood = log[119], past = log[539], crawl = log.filter(l => l.crawl), late = crawl.slice(60), end = log[899];
  check('a Platformer passes lookAt in rigState', log.every(l => l.key && l.ok));
  check('standing, it looks up at a star ahead of it', near(stood.yaw, 0, .05) && stood.pitch > .3, `yaw ${f3(stood.yaw)}, pitch ${deg(stood.pitch)}`);
  check('having run past the star, it looks back at it over a shoulder', past.x > star.x + 60 && near(Math.abs(past.yaw), YAW, .02) && past.pitch > .2, `${f2(past.x - star.x)} px past it, ${deg(past.yaw)}`);
  check('while it crawls the head lets go', crawl.length > 100 && late.every(l => Math.abs(l.yaw) < .05 && Math.abs(l.pitch) < .05), `${crawl.length} steps crawling, at most ${f3(Math.max(...late.map(l => Math.abs(l.yaw))))}`);
  check('and on its feet again it looks back at the star', near(Math.abs(end.yaw), YAW, .02), deg(end.yaw));

  const tmap = new E.TileMap({ rows: Array(9).fill('.'.repeat(24)), legend: {}, types: {} }), mover = new E.Mover({ x: 100, y: 72, r: 5 }), mrig = mk({ seed: 11 }), coin = { x: 100, y: 160, z: 0 }, mlog = [];
  for (let i = 0; i < 600; i++) {
    if (i === 240) mover.dodge(0);
    mover.update(1 / 120, tmap, { move: i < 60 ? [1, 0] : [0, 0] }); const rs = mover.rigState({ lookAt: coin }); mrig.update(1 / 120, rs);
    mlog.push({ yaw: mrig.headYaw, pitch: mrig.headPitch, act: mover.action ? mover.action.name : null, key: rs.lookAt === coin, ok: finiteRig(mrig) });
  }
  const mst = mlog[239], rolling = mlog.filter(l => l.act), mid = rolling.slice(Math.floor(rolling.length * .35), Math.floor(rolling.length * .65)), mend = mlog[599];
  check('a Mover passes lookAt in rigState, in a move it plays too', mlog.every(l => l.key && l.ok) && rolling.length > 20, `${rolling.length} steps of its roll`);
  check('standing, it looks down at a coin on the ground beside it', Math.abs(mst.yaw) > 1 && mst.pitch < -.1, `yaw ${deg(mst.yaw)}, pitch ${deg(mst.pitch)}`);
  check('in the middle of a dodge roll the head lets go, and after it looks again', mid.length > 5 && mid.every(l => Math.abs(l.yaw) < Math.abs(mst.yaw) * .5) && Math.abs(mend.yaw) > .8, `in the roll at most ${f3(Math.max(...mid.map(l => Math.abs(l.yaw))))}, after ${deg(mend.yaw)}`);
  // one figure looks at another that looks back: a guard and the hero
  const guard = mk({ seed: 5 }), h2 = mk({ seed: 6 });
  for (let i = 0; i < 180; i++) { h2.update(1 / 60, { x: 60, y: 40, z: 0, facing: 0, lookAt: guard }); guard.update(1 / 60, { x: 0, y: 0, z: 0, facing: 0, lookAt: h2 }); }
  check('two figures look at each other', near(guard.headYaw, Math.atan2(40, 60), .05) && near(Math.abs(h2.headYaw), YAW, 1e-3) && near(guard.headPitch, 0, .05), `${deg(guard.headYaw)} and ${deg(h2.headYaw)}`);
}

console.log('8. targets with no place, and random ones');
{
  const odd = [[NaN, 1, 2], [1, NaN], [], [5], {}, { x: 'a' }, { yaw: NaN }, { yaw: 'left', pitch: {} }, 'north', true, 7, [Infinity, 0, 0], [Infinity, -Infinity, Infinity], { x: Infinity, y: 2, z: -Infinity }, () => 1, { x: 0, y: 0, z: 0, h: NaN }, { J: {}, o: {} }, { J: { head: [0, 0, NaN] }, o: { size: 1 } }];
  const bad = odd.filter(L => { try { const r = look(L); return !finiteRig(r) || Math.abs(r.headYaw) > YAW + 1e-9 || r.headPitch > UP + 1e-9 || r.headPitch < -DOWN - 1e-9; } catch (e) { return true; } });
  check(`a target with no place leaves the head a number (${odd.length} of them)`, !bad.length, bad.map(L => { try { return JSON.stringify(L) || String(L); } catch (e) { return '?'; } }).join(' '));
  const lost = [{ hair: 'long' }, { hair: 'ponytail' }, { cape: true }].filter(o => { const r = run(mk(o), { facing: .5 }, 60), c = drawn(r, E.VIEWS.iso); return r.x !== 0 || r.y !== 0 || c.some(q => !q.a.every(Number.isFinite)); });
  check('a figure updated with no place (one in a menu) stands at the origin: its cape and long hair are drawn as numbers', !lost.length, lost.map(o => JSON.stringify(o)).join(' '));
  const self = mk(); run(self, { facing: 0 }, 30); for (let i = 0; i < 90; i++) self.update(1 / 60, { facing: 0, lookAt: self });
  check('a rig told to look at itself looks ahead', near(self.headYaw, 0, 1e-6) && near(self.headPitch, 0, .02), `${f3(self.headYaw)}, ${f3(self.headPitch)}`);
  // random states and random targets, at mixed step lengths
  let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, pick = a => a[Math.floor(rnd() * a.length)];
  const r = mk({ hair: 'long', cape: true }), other = mk({ seed: 9 }); let s = { x: 0, y: 0, z: 0, facing: 0 }, L = null, out = 0, nan = 0, fastest = 0, turned = 0, drawnN = 0, t = 0;
  for (let i = 0; i < 12000; i++) {
    const dt = pick([1 / 30, 1 / 60, 1 / 120]);
    if (rnd() < .02) L = pick([null, [rnd() * 400 - 200, rnd() * 400 - 200, rnd() * 120 - 30], [rnd() - .5, rnd() - .5], { yaw: rnd() * 6 - 3, pitch: rnd() * 3 - 1.5 }, { x: rnd() * 300 - 150, y: rnd() * 300 - 150, z: rnd() * 40, h: rnd() * 60 }, other, pick(odd), { x: s.x, y: s.y, z: 200 }]);
    if (rnd() < .03) s = { x: s.x + rnd() * 20 - 10, y: s.y + rnd() * 20 - 10, z: Math.max(0, rnd() * 30 - 15), facing: s.facing + rnd() * 2 - 1, vx: rnd() < .5 ? rnd() * 160 - 80 : 0, vy: rnd() < .5 ? rnd() * 160 - 80 : 0, air: rnd() < .15, crouch: rnd() < .15, hurt: rnd() < .08, flip: rnd() < .08 ? rnd() * 1.6 - .8 : undefined, down: rnd() < .06 ? rnd() : undefined, crawl: rnd() < .06 ? 1 : undefined, swim: rnd() < .06 ? 1 : undefined, climb: rnd() < .06 };
    other.update(dt, { x: 80, y: -30, z: 0, facing: t });
    const y0 = r.headYaw; r.update(dt, Object.assign({ lookAt: L }, s)); t += dt;
    if (!finiteRig(r)) nan++; if (Math.abs(r.headYaw) > YAW + 1e-9 || r.headPitch > UP + 1e-9 || r.headPitch < -DOWN - 1e-9) out++;
    fastest = Math.max(fastest, Math.abs(r.headYaw - y0) / dt); if (Math.abs(r.headYaw) > .3) turned++;
    if (i % 40 === 0) { const c = drawn(r, E.VIEWS[pick(VIEWS)]); drawnN++; if (c.some(q => !q.a.every(Number.isFinite))) nan++; }
  }
  check('12000 random steps: every number is one, the head never past the neck\'s limits', !nan && !out, `${nan} not numbers, ${out} past the limits, turned in ${turned} steps, drawn ${drawnN} times`);
  check('and it never whips round (under 35 radians a second)', fastest < 35 && turned > 2000, `${f2(fastest)} radians a second at most`);
}

check('the engine gave no warning', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nlookat test FAILED (${problems.length}):\n  ${problems.join('\n  ')}` : '\nlookat test passed');
process.exit(problems.length ? 1 : 0);
