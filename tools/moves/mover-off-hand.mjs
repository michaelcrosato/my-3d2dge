// The other hand, the body's half (engine/my-3d2dge.js: E.Mover's rules of section 30): a guard behind a shield and the rush
// behind it, a gun raised and loaded, an aim out of cover, and a seat that lets its rider fight or turns with his aim. The
// figure's half is off-hand's. Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. told none of it, a body guards, aims, hides and rides as it did, number for number, and has no word of it (against main's own bodies:
//      node tools/figure-same.mjs --part bodies)
//   2. behind a shield (guardPose: 'shield'): the rig's word is its own, crouched too, then with no crawl, and with its blade
//      put away; two blows in one showing are two (guardN); parryBy goes with a parry
//   3. the rush (guardRush): sprint held and the stick pushed, at the sprint's speed, the way it faces, which the stick bends; a
//      blow does not slow it; rushTime ends it, and a new press starts the next; a wall met head-on ends it, and rushed says so for
//      a step, a bonk or no bonk; at a slant it slides along; none from a seat
//   4. a gun (aimPose: 'gun') says aimGun in aimBow's place; a body that loads (reload, span) does not aim, and the cues come once
//   5. out of cover (coverAim): drawn behind the wall, out past the end its aim is nearer to, loosed only when it is out, and
//      back; over a low wall it sees over; no aim where the wall goes on, or without the switch
//   6. a seat that fights: it aims there, turned to the mark, its seat facing as it did; the reins let go of for an aim and by the
//      one hand for a blow, by the left for the shield, by both for a parry and a loading, and held again; without the word there is
//      no aim on a seat
//   7. a seat that turns: to what is aimed at, as fast as it says, the solid with it; else to the stick; both hands stay on its gun
//   8. random input with all of it on: every number a number, never in a wall, the same run twice
// Usage: node tools/moves/mover-off-hand.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e, EAST = [1, 0], SOUTH = [0, 1], NORTH = [0, -1], off = (a, b) => Math.abs(((b - a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI);
/** open ground 40 cells by 24 (16 units a cell): a wall 90 high along row 4 (y 64 to 80), and along row 14 (y 224 to 240) one
 *  from column 10 to 19 (x 160 to 320), a pillar two wide (x 64 to 96) and a low one, o.low high (20), from column 24 to 33 (x 384 to 544) */
const yard = ({ low = 20 } = {}) => new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => r === 4 ? '#'.repeat(40) : r === 14 ? '....##....' + '#'.repeat(10) + '....' + 'l'.repeat(10) + '.'.repeat(6) : '.'.repeat(40)), legend: { '#': 1, l: 2 }, types: { 1: { h: 90 }, 2: { h: low } } });
const body = (o, at = [200, 160]) => new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o));
/** n steps of c, an intent or i => one; each(i) after every one */
const go = (m, map, n, c = {}, each = () => {}) => { for (let i = 0; i < n; i++) { m.update(DT, map, typeof c === 'function' ? c(i) : c); each(i); } return m; };
const speed = m => Math.hypot(m.vx, m.vy);

console.log('1. told none of it');
{
  const told = { guardRush: false, coverAim: false, parryBy: undefined, coverOut: 14, rushTime: 1.2, rushTurn: 2.6 }, run = o => {
    const map = yard(), m = body(Object.assign({ guard: true, aim: true, cover: true }, o), [170, 262]), seat = E.seat(Object.assign({ at: [200, 330, 14], legs: 7, astride: true, hands: [[208, 327, 20], [208, 333, 20]] }, o ? { fights: false, turns: false } : {})), out = [], R = E.rng(5);
    for (let i = 0; i < 1500; i++) { m.aimAt = i % 400 < 200 ? [100, 100, 10] : null; const c = i < 90 ? { move: NORTH } : i < 300 ? { move: i % 60 < 20 ? EAST : [0, 0], aim: i % 90 > 40 } : i < 500 ? { move: SOUTH, block: true, sprint: i % 80 > 40, crouch: i > 420 } : i < 900 ? { block: i % 70 < 50, aim: i % 110 > 60, move: [R() - .5, R() - .5], jumpPressed: i % 97 === 0 } : { aim: i % 100 > 50, move: EAST };
      if (i === 900) { m.place(200, 318, 0); m.sit(seat); } m.update(DT, map, c); if (i % 130 === 60) m.knock({ x: m.x + 10, y: m.y }, { weight: .6 }); out.push(m.x, m.y, m.z, m.vx, m.vy, m.facing, m.stun, JSON.stringify(m.rigState())); }
    return { sig: out.join(), m, words: out.filter(q => typeof q === 'string').join('') };
  }, a = run(), b = run(told);
  check('a body told none of it, and one told no, are the same step for step', a.sig === b.sig);
  // two things main's body does that a rule of this section once changed for everyone
  { const m = body({ guard: true, crawl: true }), map = yard(); go(m, map, 60, { block: true }); m.update(DT, map, { block: true, crouch: true, move: EAST }); check('a body with another guard crawls from the step it crouches', m.crawling === true && m.rigState().crouch === false); }
  { const m = body({ aim: true }, [300, 352]), map = yard(), L = []; go(m, map, 90, { aim: true }); m.sit(E.seat({ at: [300, 340, 9], legs: 7, hands: [[306, 337, 16], [306, 343, 16]] })); go(m, map, 30, {}, () => L.push(m.rigState().aimBow || 0)); check('and a drawn bow comes down on a plain seat, step by step, both its hands wanted or not', L[0] > .7 && L[29] < .3 && L[29] > 0 && L.every((v, i) => !i || L[i - 1] - v < .05), `${f2(L[0])} to ${f2(L[29])}`); }
  check('and nothing of it is said', !/guardN|parryBy|aimGun|leanOut|leanUp|fights|aimTurn/.test(a.words) && /aimBow/.test(a.words) && /"pose":"block"/.test(a.words) && /"cover":"tall"/.test(a.words) && /"seatHold"/.test(a.words) && a.m.rushing === undefined);
}

console.log('2. behind a shield');
{
  const map = yard(), m = body({ guard: true, guardPose: 'shield', crawl: true, parryBy: 'hands' }); go(m, map, 60, { block: true }); check('its word is the shield\'s', m.guarding && m.rigState().pose === 'shield' && m.rigState().sprint === false);
  const plain = body({ guard: true, crawl: true }); go(m, map, 40, { block: true, crouch: true }); go(plain, map, 100, { block: true, crouch: true }); check('it holds it crouched, where another guard goes down', m.guarding && m.crouch && m.rigState().crouch === true && !plain.guarding);
  go(m, map, 40, { block: true, crouch: true, move: EAST }); check('and steps there with no crawl', m.guarding && !m.crawling && m.rigState().crawl === undefined && speed(m) > 5, f1(speed(m))); go(m, map, 60, {}); go(m, map, 40, { crouch: true, move: EAST }); check('the guard down, it crawls as ever', m.crawling === true);
  go(m, map, 60, {}); m.sheathed = true; go(m, map, 60, { block: true }); check('with its blade put away it is the shield\'s still', m.rigState().pose === 'shield');
  const foe = { x: m.x + Math.cos(m.facing) * 12, y: m.y + Math.sin(m.facing) * 12 }, rig = new E.Humanoid({ off: 'shield', seed: 2 }), j = []; for (let i = 0; i < 120; i++) { if (i === 30 || i === 48) m.knock(foe, { weight: .8 }); m.update(DT, map, { block: true }); rig.update(DT, m.rigState({ gait: true })); j.push(rig.J.handL[0]); }
  const dips = j.filter((v, i) => i > 1 && i < 118 && v < j[i - 1] && v < j[i + 1] && v < j[25] - 1.5).length; check('two blows .15 s apart are two on the figure', dips === 2, `${dips}`);
  go(m, map, 60, {}); go(m, map, 12, { block: true }); m.knock(foe, { weight: .6 }); go(m, map, 2, { block: true }); check('a parry says what it was with', m.rigState().parry > 0 && m.rigState().parryBy === 'hands');
}

console.log('3. the rush');
{
  const ON = { guard: true, guardPose: 'shield', guardRush: true }, C = { block: true, sprint: true, move: EAST }, start = (o = {}, at) => { const m = body(Object.assign({}, ON, o), at), map = yard(); m.facing = 0; go(m, map, 40, { block: true }); return { m, map }; };
  const fast = (() => { const m = body(); go(m, yard(), 90, { move: EAST, sprint: true }); return speed(m); })();
  { const { m, map } = start(); let top = 0, n = 0, said = 0; go(m, map, 300, C, () => { top = Math.max(top, speed(m)); if (m.rushing > 0) { n++; const s = m.rigState(); if (s.sprint === true && s.pose === 'shield') said++; } }); check('sprint and the stick behind the shield: at its sprint, for 1.2 s, the figure told', near(top, fast, .5) && near(n * DT, 1.2, .03) && said >= n - 1, `${f1(top)} a second for ${f2(n * DT)} s`); check('then it is over, and does not begin again while sprint is held', !m.rushing && speed(m) < m.run * .6 + 1, f1(speed(m))); go(m, map, 4, { block: true, move: EAST }); go(m, map, 10, C); check('a new press is a new one', m.rushing > 0); }
  { const { m, map } = start({ guardRush: false }); go(m, map, 60, C); check('without the switch, none', !m.rushing && speed(m) < m.run * .6); const q = start({ guardPose: 'block' }); go(q.m, q.map, 60, C); check('nor behind another guard', !q.m.rushing); const r = start(); go(r.m, r.map, 60, { block: true, sprint: true }); check('nor with the stick let go', !r.m.rushing); go(r.m, r.map, 60, { ...C, crouch: true }); check('nor crouched', !r.m.rushing); }
  { const { m, map } = start(); go(m, map, 60, { ...C, move: SOUTH }); const half = m.facing; check('the stick bends its way, no faster than 2.6 radians a second', near(half, 60 * DT * 2.6, .05), f2(half)); }
  { const { m, map } = start(); go(m, map, 30, C); const v = speed(m), got = m.knock({ x: m.x + 10, y: m.y }, { weight: 1 }), x = m.x; go(m, map, 30, C); check('a blow on the shield is stopped, and does not slow it', got === false && speed(m) >= v && m.x - x > 25, `${f1(m.x - x)} on in .25 s`); }
  { const { m, map } = start({}, [200, 130]); m.facing = -PI / 2; let said = 0, hit = 0; go(m, map, 140, { ...C, move: NORTH }, () => { if (m.rushed) said++; if (m.rigState().guardHit) hit++; }); check('a wall ends it, said for one step and felt through the arm', said === 1 && hit > 20 && !m.rushing && m.y > 80, `at ${f1(m.y)}`); }
  { const out = []; for (const deg of [10, 20, 45]) { const a = -deg * PI / 180, way = [Math.cos(a), Math.sin(a)], { m, map } = start({ bonk: true }, [100, 85 + 40 * Math.sin(-a)]); m.facing = a; let said = 0, touched = 0; const x = m.x; go(m, map, 130, { ...C, move: way }, () => { if (m.rushed) said++; if (m.hitWall) touched++; }); if (said || !touched || !(m.rushing > 1) || m.x - x < 80) out.push(`${deg} degrees: ${said} said, ${f1(m.x - x)} on`); } check('met at a slant it slides along, as a sprint does', !out.length, out.join('; ')); }
  { const { m, map } = start({ bonk: true }, [200, 130]); m.facing = -PI / 2; let said = 0, bonks = 0, down = 0; go(m, map, 140, { ...C, move: NORTH }, () => { if (m.rushed) said++; if (m.bonked || m.bonking) bonks++; if (!m.guarding) down++; }); check('with bonk too the wall is a blow on the shield: he keeps his feet and his guard', said === 1 && !bonks && !down); }
  { const { m, map } = start({}, [200, 85.5]); m.facing = -PI / 2; let said = 0, n = 0; go(m, map, 120, { ...C, move: NORTH }, () => { if (m.rushed) said++; if (m.rushing > 0) n++; }); check('begun with his shield to a wall it gets nowhere, and is over with no crash', said === 0 && n < 30, `${n} steps`); }
  { const { m, map } = start({ aim: true }, [200, 205]), seat = E.seat({ at: [200, 194, 9], legs: 7, fights: true }); m.sit(seat); go(m, map, 60); let n = 0; go(m, map, 60, C, () => { if (m.rushing > 0) n++; }); check('and none on a seat', m.seated === seat && m.guarding && n === 0); }
}

console.log('4. a gun');
{
  const map = yard(), m = body({ aim: true, aimPose: 'gun' }); go(m, map, 5); m.aimAt = [300, 160, 20]; go(m, map, 60, { aim: true }); const s = m.rigState(); check('raised, it says aimGun and no aimBow', s.aimGun > .4 && s.aimBow === undefined); let shot = 0, kick = 0; go(m, map, 40, {}, () => { if (m.loosed) shot++; if (m.rigState().aimLoose) kick++; }); check('let go, one shot, and its kick is told', shot === 1 && kick > 20);
  go(m, map, 90, {}); const cues = []; m.play('reload', { on: { in: () => cues.push('in'), out: () => cues.push('out') } }); let n = 0, sp = 0; while (m.does('reload') && n < 400) { m.update(DT, map, { aim: true, move: EAST }); n++; if (m.aiming) sp = -1; else if (sp >= 0) sp = Math.max(sp, speed(m)); } check('it loads in 1.08 s on the move, each cue once, and aims at nothing meanwhile', near(n * DT, 1.08, .03) && cues.join() === 'out,in' && sp > m.run * .7 && sp < m.run * .8, `${f2(n * DT)} s, ${cues}, ${f1(sp)} a second`);
  go(m, map, 40, {}); m.play('reload'); go(m, map, 20); go(m, map, 3, { jumpPressed: true, jump: true }); check('a jump ends it', !m.does('reload')); go(m, map, 120); const c2 = []; m.play('span', { on: { bolt: () => c2.push(1) } }); go(m, map, 150); check('a crossbow is spanned in 1.12 s', c2.length === 1 && !m.does('span')); m.play('span'); go(m, map, 30); go(m, map, 6, { move: EAST }); check('and the stick ends that', !m.does('span'));
}

console.log('5. out of cover');
{
  const ON = { cover: true, aim: true, coverAim: true }, hide = (o, at, low) => { const map = yard({ low }), m = body(Object.assign({}, ON, o), at); m.facing = -PI / 2; go(m, map, 70, { move: NORTH }); go(m, map, 30); return { m, map }; };
  const shoot = (G, at, held = 90) => { const { m, map } = G, L = []; m.aimAt = at; go(m, map, 260, i => (i < held ? { aim: true } : {}), i => { const s = m.rigState(); L.push({ i, loosed: m.loosed, out: s.leanOut || 0, up: s.leanUp || 0, cv: m.inCover, pk: m.peeking, at: m.peekAt && m.peekAt.slice(), f: m.facing, y: m.y, x: m.x, bow: s.aimBow || 0, nock: m.nocked, peek: s.peek }); }); return L; };
  const L = shoot(hide({}, [172, 252]), [120, 100, 10]), k = L.findIndex(l => l.loosed), first = L.findIndex(l => Math.abs(l.out) > .05);
  check('at a wall\'s end it draws, leans out, looses and is back, in cover all the while', k > 0 && L.every(l => l.cv === 'tall') && Math.abs(L[k].out) > .85 && L[L.length - 1].out === 0 && L.filter(l => l.loosed).length === 1, `loosed on step ${k}, ${f2(L[k].out)} out`);
  check('the arrow is on before he is out, and he is back .3 s after the shot', first > 20 && L[first].nock && Math.abs(L[k + 40].out) < .05, `out from step ${first}, ${f2(L[k + 40].out)} at ${k + 40}`);
  check('from past the wall\'s end, facing what he aims at', L[k].at && L[k].at[0] < 160 && off(L[k].f, Math.atan2(100 - L[k].y, 120 - L[k].x)) < .15, L[k].at && L[k].at.map(f1).join(', ')); check('the wall\'s peek gives way to it', L.every(l => l.peek === undefined || l.out === 0));
  const tap = shoot(hide({}, [172, 252]), [120, 100, 10], 3), t = tap.findIndex(l => l.loosed); check('a tap waits till he is out as well', t > 0 && Math.abs(tap[t].out) >= .8, `step ${t}`);
  const right = shoot(hide({}, [308, 252]), [380, 100, 10]), r = right.findIndex(l => l.loosed); check('past the other end the same, to its other side', r > 0 && right[r].out * L[k].out < 0 && right[r].at[0] > 320);
  const two = x => { const P = shoot(hide({}, [80, 252]), [x, 100, 10]), q = P.find(l => l.loosed); return q ? q.at[0] - q.x : 0; }; check('behind a pillar, out at the end his aim is nearer to', two(20) < -7 && two(140) > 7, `${f1(two(20))}, ${f1(two(140))}`);
  const mid = shoot(hide({}, [240, 252]), [240, 100, 10]); check('in the middle of a tall one there is no aim', !mid.some(l => l.loosed || l.bow)); const no = shoot(hide({ coverAim: false }, [172, 252]), [120, 100, 10]); check('nor without the switch', !no.some(l => l.loosed || l.bow));
  const O = shoot(hide({}, [464, 252]), [464, 100, 10]), o = O.findIndex(l => l.loosed); check('over a low one: up, loosed, and down', o > 0 && O[o].up > .85 && O[o].cv === 'low' && O[O.length - 1].up === 0 && O[o].at[1] < 246, o > 0 ? f2(O[o].up) : 'no shot'); const hi = shoot(hide({}, [464, 252], 24), [464, 100, 10]); check('not over one higher than his chest', hi[50].cv === 'low' && !hi.some(l => l.up > 0));
}

console.log('6. a seat that fights');
{
  const map = yard(), mk = (more, o) => { const seat = E.seat(Object.assign({ at: [300, 340, 14], legs: 7, astride: true, hands: [[308, 337, 20], [308, 343, 20]] }, more)), m = body(Object.assign({ aim: true }, o), [300, 352]); m.sit(seat); go(m, map, 60); return { m, seat }; };
  const no = mk({}); no.m.aimAt = [300, 200, 10]; go(no.m, map, 60, { aim: true }); check('without the word there is no aim on it', !no.m.aiming && no.m.rigState().fights === undefined && no.m.rigState().seatHold === 3);
  const { m, seat } = mk({ fights: true }); check('with it the figure is told, and he has the reins till he wants his hands', m.rigState().fights === true && m.rigState().seatHold === 3);
  m.aimAt = [300, 200, 10]; let shot = null; go(m, map, 100, i => (i < 80 ? { aim: true } : {}), () => { if (m.loosed) shot = [m.aimYaw, m.loosed]; }); const s = m.rigState({ frame: true }); check('he aims from it, both hands off the reins', shot && near(off(shot[0], -PI / 2), 0, .01) && s.aimBow > .3 && s.seatHold === undefined && s.handL === undefined, shot && f2(shot[1])); check('turned to the mark, the seat as it was', near(s.aimTurn, -PI / 2, .02) && m.facing === 0 && m.seated === seat, f2(s.aimTurn)); go(m, map, 150); check('and has them again', m.rigState().seatHold === 3 && !m.rigState().aimTurn);
  const back = mk({ fights: true }).m; back.aimAt = [100, 341, 10]; go(back, map, 90, { aim: true }); check('behind him he turns by his left, where the bow arm goes', back.rigState().aimTurn < -2, f2(back.rigState().aimTurn));
  const A = new E.Attack('slash'); A.start(); const b = m.rigState({ attack: A.state, frame: true }), two = m.rigState({ attack: E.move('shieldbash', .5), frame: true }); check('for a blow the right hand lets go, for one of the left or of both, both', b.seatHold === 1 && b.handR === undefined && b.handL === 1 && two.seatHold === undefined && two.handL === undefined && m.rigState({ attack: E.move('scissor', .5) }).seatHold === undefined);
  { const K = mk({ fights: true }, { guard: true, guardPose: 'shield', aimPose: 'gun' }).m, rig = new E.Humanoid({ off: 'shield', seed: 3 }), see = (n, c) => { go(K, map, n, c, () => rig.update(DT, K.rigState({ frame: true, gait: true }))); const q = K.rigState({ frame: true }), t = rig.tip('L'); return [q, (t[0] - K.x) * Math.cos(K.facing) + (t[1] - K.y) * Math.sin(K.facing)]; }, ride = see(60, {}), up = see(40, { block: true });
    check('the block held, his left hand lets go of the rein and the shield comes up before him', ride[0].seatHold === 3 && ride[1] < 0 && K.guarding && up[0].seatHold === 2 && up[0].handL === undefined && up[0].handR === 1 && up[1] > 5, `from ${f1(ride[1])} to ${f1(up[1])} ahead`);
    go(K, map, 40); go(K, map, 10, { block: true }); K.knock({ x: K.x + Math.cos(K.facing) * 12, y: K.y + Math.sin(K.facing) * 12 }, { weight: .5 }); go(K, map, 4, { block: true }); const p = K.rigState({ frame: true }); check('for a parry both do', K.seated && p.parry > 0 && p.seatHold === undefined && p.handR === undefined); go(K, map, 60);
    const cue = []; check('a gun is loaded from it, a crossbow is not (that wants his feet)', !!K.play('reload', { on: { in: () => cue.push(1) } }) && K.play('span') === null); go(K, map, 20); check('with both hands', K.rigState({ frame: true }).seatHold === undefined && K.rigState().act === 'reload'); go(K, map, 140); check('and the reins are his again', cue.length === 1 && K.rigState({ frame: true }).seatHold === 3);
    const plain = mk({}, { aimPose: 'gun' }).m; check('on a seat that does not fight both stay on them', plain.play('reload') === null); }
}

console.log('7. a seat that turns');
{
  E.SHAPES.t_gun = { about: 'a gun on a post, for this suite', mats: { a: 'iron' }, parts: [['box', 'a', [0, 0, 0], [8, 12, 8]]] };
  const mk = (more, at = [0, -4, 9]) => { const map = yard(), sol = map.solid('t_gun', 300, 340), seat = E.seat(Object.assign({ on: sol, at, turns: true }, more)), m = body({ aim: true }, [300, 356]); m.sit(seat); go(m, map, 60); return { m, map, sol, seat }; };
  const G = mk(), f0 = G.m.facing; let most = 0, was = f0; G.m.aimAt = [400, 340, 10]; go(G.m, G.map, 120, {}, () => { most = Math.max(most, off(was, G.m.facing) / DT); was = G.m.facing; }); check('it turns to what he aims at, at 2.4 radians a second, the solid and he with it', near(f0, PI / 2) && off(G.m.facing, Math.atan2(340 - G.m.y, 400 - G.m.x)) < .02 && near(most, 2.4, .01) && off(G.sol.o.facing, G.m.facing) < 1e-6 && G.m.seated === G.seat, `${f2(f0)} to ${f2(G.m.facing)}, ${f2(most)} a second`);
  check('and says how fast', G.seat.turning === 0); G.m.aimAt = null; go(G.m, G.map, 30, { move: NORTH }); check('with nothing to aim at the stick turns it', G.seat.turning < -2 && G.m.facing < -.4, f2(G.m.facing)); const slow = mk({ turns: .5 }); slow.m.aimAt = [400, 340, 10]; go(slow.m, slow.map, 60, {}); check('as slowly as it is told', near(PI / 2 - slow.m.facing, .25, .01), f2(PI / 2 - slow.m.facing));
  const own = mk({ hands: [[3, 5, 12], [-3, 5, 12]] }); own.m.aimAt = [300, 200, 10]; let shots = 0; go(own.m, own.map, 90, i => (i < 60 ? { aim: true } : {}), () => { if (own.m.loosed) shots++; }); const s = own.m.rigState(); check('both hands on its gun stay there, and the shot is told', shots === 1 && s.aimBow === undefined && s.seatHold === 3);
  const lone = (() => { const map = yard(), seat = E.seat({ at: [300, 340, 9], facing: 0, turns: true }), m = body({ aim: true }, [300, 352]); m.sit(seat); go(m, map, 60); m.aimAt = [300, 100, 9]; go(m, map, 120); return m; })(); check('one on no solid turns itself', off(lone.facing, -PI / 2) < .02);
}

console.log('8. at random');
{
  const run = seed => {
    const R = E.rng(seed), pick = a => a[Math.floor(R() * a.length)], map = yard(), sol = map.solid('t_gun', 260, 330), seats = [E.seat({ at: [200, 330, 14], legs: 7, astride: true, fights: true, hands: [[208, 327, 20], [208, 333, 20]] }), E.seat({ on: sol, at: [0, -4, 9], turns: true, fights: true })], m = body({ guard: true, guardPose: 'shield', guardRush: true, aim: true, aimPose: pick(['bow', 'gun']), cover: true, coverAim: true, crawl: true, analog: R() < .5 }, [200, 260]), rig = new E.Humanoid({ seed, off: pick(['shield', 'torch', 'blade']), weapon: pick(['sword', 'bow', 'rifle']), lefty: R() < .3 }), out = [], bad = []; let c = {}, A = new E.Attack('offslash');
    for (let i = 0; i < 2400; i++) {
      if (i % 24 === 0) { const a = R() * 2 * PI; c = { move: R() < .7 ? [Math.cos(a), Math.sin(a)] : [0, 0], sprint: R() < .4, block: R() < .45, aim: R() < .45, crouch: R() < .15 }; m.aimAt = R() < .6 ? [R() * 640, R() * 380, R() * 30] : null; if (R() < .1) m.sit(pick(seats)); if (R() < .05) m.stand(); if (R() < .08) m.play(pick(['reload', 'span'])); if (R() < .2) A.start(); }
      m.update(DT, map, { ...c, jumpPressed: R() < .004 }); A.update(DT); if (R() < .01) m.knock({ x: m.x + (R() - .5) * 20, y: m.y + (R() - .5) * 20 }, { weight: R() }); const s = m.rigState(A.busy ? { attack: A.state } : {}); rig.update(DT, s);
      if (![m.x, m.y, m.z, m.facing, m.vx, m.vy].every(Number.isFinite) || !Object.values(s).every(v => typeof v !== 'number' || Number.isFinite(v)) || !Object.values(rig.J).every(p => p.every(Number.isFinite))) { bad.push(`step ${i}: a number that is none`); break; } if (!m.seated && !m.action && map.heightAt(m.x, m.y) > m.z + 2) { bad.push(`step ${i}: in a wall at ${f1(m.x)}, ${f1(m.y)}`); break; }
      out.push(m.x + m.y * 3 + rig.J.handL[2] * 7 + m.facing);
    } return { bad, sig: out.join(), m };
  };
  const bad = []; let same = true; for (let k = 1; k <= 12; k++) { const a = run(k); bad.push(...a.bad.map(b => `run ${k}, ${b}`)); if (k <= 3 && run(k).sig !== a.sig) same = false; }
  check('12 runs of 20 s with all of it on: all numbers, never in a wall', !bad.length, bad.slice(0, 4).join('; ')); check('the same run twice', same); check('no warning from the engine', !warns.length, warns.slice(0, 3).join(' | '));
}

console.log(problems.length ? `\nmover-off-hand: FAILED ${problems.length}\n  ${problems.join('\n  ')}` : '\nmover-off-hand: all passed');
process.exit(problems.length ? 1 : 0);
