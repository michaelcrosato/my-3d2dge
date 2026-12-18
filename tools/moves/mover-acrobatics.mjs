// The Mover's acrobatics suite (engine/my-3d2dge.js, section 17e: E.Mover's acrobatics, in the ground views): the jumps
// a run strings together, each scripted on a body with no browser, at the engine's own 120 steps a second.
//   1. off by default: the same inputs on a body without acrobatics do none of it, its rig state has no new key, and a
//      running jump still ends in the body's own landing roll; with it on, a jump on the flat lands on its feet
//   2. the jump chain: a jump on landing is higher (the second, then the third with a somersault); a pause ends it
//   3. the long jump: low and far; the backflip: high, backward, facing kept; the turn flip: high, out of a turn
//   4. the ground pound: a tuck that hangs, a fast drop, slammed on landing, a higher jump out of it
//   5. the dive: forward and flat into a slide on its front, out of it with a jump (the roll out), one a time in the
//      air, the way it is told (an angle, a direction), into a wall (bonked)
//   6. the wall kick: off a face and away, again off the wall across the way, up and out of a shaft; not off a kerb; not
//      where the body climbs any wall (climbAny takes hold instead)
//   7. each move switched off by name
//   8. with the body's own: a glide opens in a leap, a ledge climb ends a trick, respawn() ends one, and the input's
//      actions (crouch, jump, dive) reach the moves as an intent's do
//   9. the figure: every joint a number, nothing far under the floor
//  10. random input on a map with heights, walls, a shaft and deep water: no error, no number that isn't one, never
//      under the ground or out of the map, never stuck in a move; the same seed gives the same run
// Usage: node tools/moves/mover-acrobatics.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1);
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 } };
const LEGEND = { '#': 1, a: 2, b: 3, T: 4, c: 5, '@': 'hero', '~': { floor: 'water', block: true } };
const row = (s, n = 34) => s + '.'.repeat(n - s.length), blank = row('');
const FLAT = [blank, blank, row('..@'), blank, blank];
const WALL1 = [blank, row('..........T'), row('..@.......T'), row('..........T'), blank];       // a wall ahead
const WALLS = [blank, row('....T....T'), row('....T.@..T'), row('....T....T'), blank];         // two walls, four cells apart
const SHAFT = [blank, row('.....T.T'), row('.....T@T'), row('.....T.T'), blank];               // a shaft one cell wide, 100 deep
const KERB = [blank, row('.......b'), row('....@..b'), row('.......b'), blank];                // a block 24 high
const LEDGE = [blank, row('.......####'), row('....@..####'), row('.......####'), blank];               // a ledge 48 up: a jump at it climbs
const NEW_KEYS = ['slam', 'dive', 'slide', 'leap', 'reach', 'skid', 'spin'];   // (flip and tuck are the landing roll's too)
const TRICKS = ['double', 'triple', 'long', 'backflip', 'turnflip', 'slam', 'dive', 'slide', 'rollout', 'wallkick'];

/** run a script: go(i, hero) is step i's intent (or an input). Gives what was seen: the tricks in order, the highest
 *  feet, the fastest fall, the rig state's keys, the lowest joint, the joints that were not numbers */
function run({ rows = FLAT, o = {}, go, steps, each }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 40 };
  const hero = new E.Mover(Object.assign({ x: at.x, y: at.y, r: 5 }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const R = { hero, rig, map, seen: [], apex: 0, fast: 0, slams: 0, bonks: 0, rolls: 0, keys: new Set(), upside: false, low: 1e9, nan: 0, x0: hero.x, n: [], hurtKey: false };
  let last = null, act = null;
  for (let i = 0; i < steps; i++) {
    hero.update(DT, map, go(i, hero) || {});
    const rs = hero.rigState(); rig.update(DT, rs); for (const k in rs) if (rs[k] !== undefined && rs[k] !== false && rs[k] !== null) R.keys.add(k);
    if (hero.trick !== last) { if (hero.trick) R.seen.push(hero.trick); last = hero.trick; }
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a === 'roll') R.rolls++; if (a) R.action = a; act = a; }
    if (hero.slammed) R.slams++; if (hero.bonked) R.bonks++; if (hero.skidding) R.skid = true; if (rs.hurt) R.hurtKey = true;
    if (hero.jumpN && R.n[R.n.length - 1] !== hero.jumpN) R.n.push(hero.jumpN);
    R.apex = Math.max(R.apex, hero.z); R.fast = Math.max(R.fast, -hero.vz);
    const J = rig.J; if (J.head[2] < J.hipC[2]) R.upside = true;
    const up = hero.action ? 0 : hero.z - map.groundAt(hero.x, hero.y, hero.r, hero.z, hero.step);   // (the joints are the figure's own: its feet are at the body's z)
    for (const k in J) { const q = J[k]; if (!q) continue; if (q.some(v => !Number.isFinite(v))) R.nan++; else if (k !== 'bladeDir') R.low = Math.min(R.low, q[2] + up); }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite)) R.bad = (R.bad || 0) + 1;
    if (each) each(i, hero, rig, rs, R);
  }
  R.far = hero.x - R.x0;
  return R;
}
const on = { acrobatics: true }, at = (i, n) => i === n;
// the scripts (a press is one step long, as game.input's pressed() is)
const S = {
  jump: i => ({ move: [1, 0], jumpPressed: at(i, 60) }),   // a plain running jump, to measure the others against
  hop: i => ({ jumpPressed: at(i, 30) }),   // a plain standing jump
  chain: (i, h) => ({ move: [1, 0], jumpPressed: at(i, 60) || (i > 60 && h.onGround && h._t !== i && !!(h._t = i)) }),   // jump again on each landing
  stand: (i, h) => ({ jumpPressed: at(i, 30) || (i > 30 && h.onGround && h._t !== i && !!(h._t = i)) }),   // the same, standing
  late: (i, h) => { if (h.onGround && i > 61 && h._at === undefined) h._at = i; return { move: [1, 0], jumpPressed: at(i, 60) || (h._at !== undefined && i === h._at + 40) }; },   // the second jump a third of a second after landing
  long: i => ({ move: [1, 0], crouch: i >= 80 && i < 84, jumpPressed: at(i, 84) }),
  back: i => ({ crouch: i >= 40 && i < 70, jumpPressed: at(i, 60) }),
  turn: i => ({ move: [i < 90 ? 1 : -1, 0], jumpPressed: at(i, 96) }),
  slam: i => ({ move: [i < 70 ? 1 : 0, 0], jumpPressed: at(i, 60) || at(i, 140), crouch: i >= 85 && i < 90 }),
  dive: i => ({ move: [1, 0], divePressed: at(i, 70), jumpPressed: at(i, 118) }),
  slide: i => ({ move: [1, 0], divePressed: at(i, 70) }),
  airdive: i => ({ move: [1, 0], jumpPressed: at(i, 60), divePressed: at(i, 90) || at(i, 100) }),
  bonk: (i, h) => ({ move: [1, 0], divePressed: h.x > 122 && !h._d && (h._d = true) }),
  kick: i => ({ move: [i < 70 ? 1 : 0, 0], jumpPressed: at(i, 50) || at(i, 64) }),
  kicks: (i, h) => ({ move: [i < 70 ? 1 : 0, 0], jumpPressed: at(i, 50) || (!h.onGround && i > 60 && i < 260 && (h.x > 137.5 || h.x < 86.5) && i % 4 === 0) }),
  shaft: (i, h) => ({ move: [i < 40 ? 1 : 0, 0], jumpPressed: at(i, 30) || (!h.onGround && i > 40 && (h.x > 105.5 || h.x < 102.5) && i % 4 === 0) })
};
const base = { jump: run({ go: S.jump, steps: 220 }), hop: run({ go: S.hop, steps: 160 }) };

console.log('1. off by default');
{
  const names = ['chain', 'long', 'back', 'turn', 'slam', 'dive', 'airdive'], offs = names.map(n => run({ go: S[n], steps: 420 }));
  const wall = run({ rows: WALLS, go: S.kicks, steps: 320 });
  check('a body without acrobatics does none of the moves', [...offs, wall].every(R => !R.seen.length && !R.slams && !R.bonks), offs.map((R, i) => names[i] + ':' + (R.seen.join('/') || '-')).join(' '));
  check('its rig state has none of their keys', [...offs, wall].every(R => !NEW_KEYS.some(k => R.keys.has(k))), [...new Set(offs.flatMap(R => NEW_KEYS.filter(k => R.keys.has(k))))].join(' '));
  check('its dive() does nothing', offs[0].hero.dive() === false && offs[0].hero.trick === null);
  check('its running jump still ends in the landing roll', base.jump.rolls === 1, 'rolls ' + base.jump.rolls);
  const j = run({ o: on, go: S.jump, steps: 220 });
  check('with acrobatics a jump on the flat lands on its feet', j.rolls === 0 && !j.seen.length && Math.abs(j.apex - base.jump.apex) < .01, `rolls ${j.rolls}, apex ${f1(j.apex)} against ${f1(base.jump.apex)}`);
  const drop = run({ rows: [blank, row('cccc'), row('cccc'), row('cccc'), blank], o: { acrobatics: true, x: 24, y: 40, z: 36 }, go: i => ({ move: [1, 0], jumpPressed: at(i, 30) }), steps: 240 });   // off a block 36 high
  check('and a jump that comes down lower than it left still rolls', drop.rolls === 1, 'rolls ' + drop.rolls);
  check('no warning', !warns.length, warns[0]);
}

console.log('2. the jump chain');
{
  const R = run({ o: on, go: S.chain, steps: 420, each: (i, h, rig, rs, R) => { if (h.trick === 'double') R.a2 = Math.max(R.a2 || 0, h.z); if (h.trick === 'triple') { R.a3 = Math.max(R.a3 || 0, h.z); if (rs.flip) R.flipped = true; } } });
  check('a jump on landing is the double, then the triple', R.seen.join(' ').startsWith('double triple'), R.seen.join(' '));
  check('each is higher than the last', R.a2 > base.jump.apex * 1.2 && R.a3 > R.a2 * 1.2, `${f1(base.jump.apex)} ${f1(R.a2)} ${f1(R.a3)}`);
  check('jumpN counts them', R.n.slice(0, 3).join('') === '123', R.n.join(''));
  check('the triple is a somersault: the figure turns over', R.flipped && R.upside);
  check('no landing roll in the chain', R.rolls === 0, 'rolls ' + R.rolls);
  const st = run({ o: on, go: S.stand, steps: 400 });
  check('standing still it goes as far as the double (the triple needs a run)', st.seen.includes('double') && !st.seen.includes('triple'), st.seen.join(' '));
  const late = run({ o: on, go: S.late, steps: 400 });
  check('a pause on the ground ends the chain', !late.seen.length, late.seen.join(' ') || 'no trick');
}

console.log('3. the long jump, the backflip, the turn flip');
{
  const L = run({ o: on, go: S.long, steps: 260, each: (i, h, rig, rs, R) => { if (h.trick === 'long' && R.lx === undefined) R.lx = h.x; if (h.trick === 'long') { R.lx1 = h.x; if (rs.leap) R.leap = true; } } });
  const Jx = (() => { let x0, x1; run({ o: on, go: S.jump, steps: 220, each: (i, h) => { if (!h.onGround) { if (x0 === undefined) x0 = h.x; x1 = h.x; } } }); return x1 - x0; })();
  check('the long jump is lower and farther than a jump', L.seen[0] === 'long' && L.apex < base.jump.apex * .8 && L.lx1 - L.lx > Jx * 1.3, `apex ${f1(L.apex)} against ${f1(base.jump.apex)}, ${f1(L.lx1 - L.lx)} far against ${f1(Jx)}`);
  check('it has its own pose (leap)', !!L.leap);
  const B = run({ o: on, go: S.back, steps: 260, each: (i, h, rig, rs, R) => { if (h.trick === 'backflip') { R.face = h.facing; if (rs.flip < 0) R.back = true; } } });
  check('the backflip is high and goes backward', B.seen[0] === 'backflip' && B.apex > base.hop.apex * 1.5 && B.far < -20, `apex ${f1(B.apex)} against ${f1(base.hop.apex)}, ${f1(B.far)}`);
  check('it keeps its facing and turns over backward', Math.abs(B.face) < .01 && B.back && B.upside, 'facing ' + f1(B.face));
  const T = run({ o: on, go: S.turn, steps: 300, each: (i, h, rig, rs, R) => { if (h.trick === 'turnflip') { R.vx = h.vx; if (rs.spin) R.spin = true; } if (h.skidding) R.sk = true; } });
  check('the turn flip is high and goes the new way', T.seen[0] === 'turnflip' && T.apex > base.jump.apex * 1.4 && T.vx < -30, `apex ${f1(T.apex)}, vx ${f1(T.vx)}`);
  check('it comes out of a skid, twisting', !!T.sk && !!T.spin && T.keys.has('skid'));
  check('none of them rolls on landing', L.rolls + B.rolls + T.rolls === 0);
}

console.log('4. the ground pound');
{
  const R = run({ o: on, go: S.slam, steps: 300, each: (i, h, rig, rs, R) => { if (h.trick === 'slam') { if (h._acPh === 1) { R.hang = (R.hang || 0) + 1; R.hv = Math.max(R.hv || 0, Math.hypot(h.vx, h.vy)); } if (rs.slam) R.pose = true; } if (h.slammed) R.at = i; if (R.at !== undefined && i > R.at) R.up = Math.max(R.up || 0, h.z); } });
  check('a tuck that hangs, then a fast drop', R.seen[0] === 'slam' && R.hang >= 20 && R.hv < .01 && R.fast >= 400, `hung ${R.hang} steps, fell at ${f1(R.fast)}`);
  check('slammed once, on landing, in its own pose', R.slams === 1 && !!R.pose && R.keys.has('slam'), 'slams ' + R.slams);
  check('a jump as it rises is higher', R.up > base.hop.apex * 1.3, `${f1(R.up)} against ${f1(base.hop.apex)}`);
  const low = run({ o: on, go: i => ({ jumpPressed: at(i, 30), crouch: i >= 33 && i < 36 }), steps: 160 });
  check('not this close to the ground', !low.seen.includes('slam'), low.seen.join(' ') || 'no trick');
}

console.log('5. the dive');
{
  const D = run({ o: on, go: S.dive, steps: 320, each: (i, h, rig, rs, R) => { if (h.trick === 'dive') { R.dv = Math.max(R.dv || 0, Math.hypot(h.vx, h.vy)); if (rs.dive !== undefined) R.pose = true; } if (h.trick === 'slide' && rs.slide) R.spose = true; } });
  check('thrown forward, flat out, into a slide, and a jump rolls out of it', D.seen.join(' ') === 'dive slide rollout', D.seen.join(' '));
  check('it is fast and low', D.dv >= D.hero.run * 1.55 && D.apex < base.jump.apex * .6, `speed ${f1(D.dv)}, apex ${f1(D.apex)}`);
  check('the dive and the slide have their poses', !!D.pose && !!D.spose);
  const Sl = run({ o: on, go: S.slide, steps: 320, each: (i, h, rig, rs, R) => { if (h.trick === 'slide') R.n1 = (R.n1 || 0) + 1; } });
  check('left alone the slide slows to a stop and it stands', Sl.seen.join(' ') === 'dive slide' && Sl.hero.trick === null && Sl.n1 > 20 && Sl.n1 < 120, `${Sl.n1} steps`);
  const A = run({ o: on, go: S.airdive, steps: 320 });
  check('in the air: one dive a time off the ground', A.seen.join(' ') === 'dive slide', A.seen.join(' '));
  const way = run({ o: on, go: (i, h) => { if (i === 40) h._r1 = h.dive(Math.PI / 2); return {}; }, steps: 60 }), dir = run({ o: on, go: (i, h) => { if (i === 40) h._r1 = h.dive([-1, 0]); return {}; }, steps: 60 });
  check('dive(angle) and dive([dx, dy]) go the way told', way.hero._r1 === true && way.hero.y - 40 > 8 && Math.abs(way.far) < 1 && dir.hero._r1 === true && dir.far < -8, `${f1(way.hero.y - 40)} down the map, ${f1(dir.far)} along it`);
  const B = run({ rows: WALL1, o: on, go: S.bonk, steps: 220, each: (i, h, rig, rs, R) => { if (h.bonked) R.bv = h.vx; } });
  check('into a wall head on: bonked, knocked back, a flinch', B.bonks === 1 && B.bv < -20 && B.hurtKey, `bonks ${B.bonks}, vx ${f1(B.bv)}`);
}

console.log('6. the wall kick');
{
  const K = run({ rows: WALLS, o: on, go: S.kick, steps: 200, each: (i, h, rig, rs, R) => { if (h.trick === 'wallkick' && R.kv === undefined) { R.kv = [h.vx, h.vz]; R.face = h.facing; } if (h.trick === 'wallkick' && rs.reach) R.pose = true; } });
  check('a jump in the air at a wall kicks off it, up and away', K.seen[0] === 'wallkick' && K.kv[0] < -K.hero.run && K.kv[1] > 150, K.kv ? `vx ${f1(K.kv[0])}, vz ${f1(K.kv[1])}` : 'no kick');
  check('it faces away from the wall, an arm up', Math.abs(Math.abs(K.face) - Math.PI) < .01 && !!K.pose, 'facing ' + f1(K.face));
  const KK = run({ rows: WALLS, o: on, go: S.kicks, steps: 320 });
  check('and again off the wall across the way: higher each time', KK.apex > K.apex + 15, `${f1(KK.apex)} against ${f1(K.apex)}`);
  const Sh = run({ rows: SHAFT, o: on, go: S.shaft, steps: 300, each: (i, h, rig, rs, R) => { if (h.onGround && h.z >= 99) R.top = true; if (h.z > 100 && (h.x > 128 || h.x < 80)) R.out = true; } });
  check('kick by kick up a shaft 100 deep and out over its top', Sh.apex > 100 && (Sh.top || Sh.out), 'apex ' + f1(Sh.apex));
  const kerb = run({ rows: KERB, o: on, go: (i, h) => ({ move: [1, 0], jumpPressed: at(i, 60) || (!h.onGround && h.z > 13 && h.z < 22 && i % 3 === 0) }), steps: 200 });
  check('not off a kerb (a face that ends near its feet)', !kerb.seen.includes('wallkick'), kerb.seen.join(' ') || 'no trick');
  const any = run({ rows: WALLS, o: { acrobatics: true, climbAny: true }, go: S.kick, steps: 120, each: (i, h, rig, rs, R) => { if (h.wall) R.held = true; } });
  check('a body that climbs any wall takes hold instead', !any.seen.includes('wallkick') && !!any.held, any.seen.join(' ') || 'no trick');
  check('no fault in the numbers', !K.bad && !KK.bad && !Sh.bad);
}

console.log('7. each move switched off by name');
{
  const off = (k, rows, go, steps = 420) => run({ rows, o: { acrobatics: { [k]: false } }, go, steps });
  const C = off('chain', FLAT, S.chain), L = off('long', FLAT, S.long), B = off('backflip', FLAT, S.back), T = off('turnflip', FLAT, S.turn), P = off('slam', FLAT, S.slam), D = off('dive', FLAT, S.dive), W = off('wallkick', WALLS, S.kicks, 320);
  check('chain', !C.seen.includes('double') && !C.seen.includes('triple'), C.seen.join(' ') || '-');
  check('long', !L.seen.includes('long'), L.seen.join(' ') || '-');
  check('backflip', !B.seen.includes('backflip'), B.seen.join(' ') || '-');
  check('turnflip', !T.seen.includes('turnflip'), T.seen.join(' ') || '-');
  check('slam', !P.seen.includes('slam') && !P.slams, P.seen.join(' ') || '-');
  check('dive', !D.seen.includes('dive') && D.hero.dive() === false, D.seen.join(' ') || '-');
  check('wallkick', !W.seen.includes('wallkick'), W.seen.join(' ') || '-');
  const rest = run({ o: { acrobatics: { dive: false } }, go: S.chain, steps: 420 });
  check('the others stay', rest.seen.join(' ').startsWith('double triple'), rest.seen.join(' '));
}

console.log("8. with the body's own");
{
  const G = run({ o: { acrobatics: true, glide: true, glideMin: 10 }, go: i => ({ move: [1, 0], crouch: i >= 80 && i < 84, jumpPressed: at(i, 84) || at(i, 104) }), steps: 200, each: (i, h, rig, rs, R) => { if (h.gliding) { R.gl = true; if (h.trick) R.both = true; } } });
  const G2 = run({ o: { acrobatics: true, glide: true, glideMin: 10 }, go: (i, h) => ({ move: [1, 0], jumpPressed: at(i, 60) || (i > 60 && h.onGround && !h._c && (h._c = true)) || at(i, 190) }), steps: 300, each: (i, h, rig, rs, R) => { if (h.gliding) { R.gl = true; if (h.trick) R.both = true; } } });
  check('a glide opens out of a leap, and the trick ends', (G.gl || G2.gl) && !G.both && !G2.both, `long: ${G.gl ? 'glided' : 'no glide'}, double: ${G2.gl ? 'glided' : 'no glide'}`);
  const Le = run({ rows: LEDGE, o: on, go: (i, h) => ({ move: [h.z > 40 ? 0 : 1, 0], jumpPressed: at(i, 30) || (i > 30 && h.onGround && !h.action && !h._c && (h._c = true)) }), steps: 300, each: (i, h, rig, rs, R) => { if (h.action && h.trick) R.both = true; if (h.action && !R.act) R.act = h.action.name; } });
  check('a jump at a ledge is still the climb, and no trick rides on an action', R_ok(Le), `${Le.act || 'no action'}, on top at ${f1(Le.hero.z)}`);
  const Rs = run({ o: on, go: (i, h) => { if (i === 80) h.respawn(); return { move: [1, 0], divePressed: at(i, 70) }; }, steps: 82 });
  check('respawn() ends a trick', Rs.seen[0] === 'dive' && Rs.hero.trick === null && Rs.hero.onGround);
  // an input as game.input gives it: move(), map, down(), pressed()
  const input = (f) => { const st = { i: 0 }; return { st, move: () => f(st.i).move || [0, 0], map: { jump: 1, crouch: 1, sprint: 1, dive: 1 }, down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a] }; };
  const viaInput = (f, steps, rows = FLAT) => { const I = input(f); return run({ rows, o: on, go: i => { I.st.i = i; return I; }, steps }); };
  const iB = viaInput(i => ({ crouch: i >= 40 && i < 44, jump: i >= 60 && i < 64 }), 260), iD = viaInput(i => ({ move: [1, 0], dive: i >= 70 && i < 74 }), 200), iS = viaInput(i => ({ jump: i >= 30 && i < 34, crouch: i >= 60 && i < 64 }), 200);
  check("the input's crouch, jump and dive reach the moves", iB.seen[0] === 'backflip' && iD.seen.join(' ') === 'dive slide' && iS.seen[0] === 'slam' && iS.slams === 1, `${iB.seen[0] || '-'} / ${iD.seen.join(' ') || '-'} / ${iS.seen[0] || '-'}`);
  const none = run({ o: on, go: i => ({ move: [1, 0], dive: i >= 70 && i < 74 }), steps: 120 });
  check('an intent dives with divePressed, not with a field called dive', !none.seen.length);
}
function R_ok(Le) { return Le.act === 'climbUp' && !Le.both && Le.hero.z > 47; }

console.log('9. the figure');
{
  const all = [run({ o: on, go: S.chain, steps: 420 }), run({ o: on, go: S.long, steps: 260 }), run({ o: on, go: S.back, steps: 260 }), run({ o: on, go: S.turn, steps: 300 }), run({ o: on, go: S.slam, steps: 300 }), run({ o: on, go: S.dive, steps: 320 }), run({ rows: WALL1, o: on, go: S.bonk, steps: 220 }), run({ rows: WALLS, o: on, go: S.kicks, steps: 320 })];
  check('every joint a number in every move', all.every(R => !R.nan && !R.bad), 'bad ' + all.reduce((a, R) => a + R.nan, 0));
  check('nothing far under the floor', all.every(R => R.low > -5), 'lowest ' + f1(Math.min(...all.map(R => R.low))));   // (the rig's own hard landing dips a foot 4 under, after the fall from the wall kicks)
}

console.log('10. random input');
{
  const ROWS = [
    row('..................................'), row('..aa....T.T.....###......bb.......'), row('..aa....T.T.....###......bb..~~~..'), row('........T.T..........c.......~~~..'),
    row('..@.....................ccc.......'), row('.....T....T....aaa................'), row('.....T....T....a#a.....T..........'), row('.....T....T....aaa.....T..bbb.....'), row('..................................')];
  const rnd = seed => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const go = (seed, o) => {
    const r = rnd(seed), c = { move: [0, 0] }; let stuck = 0, worst = 0, last = null, since = 0, under = 0, outside = 0, odd = null, resp = 0;
    const R = run({ rows: ROWS, o, steps: 14000, go: (i, h) => {
      if (h.inHazard) { h.respawn(); resp++; }
      if (i % 9 === 0) { const a = r() * 6.2832, m = r(); c.move = m < .15 ? [0, 0] : [Math.cos(a), Math.sin(a)]; c.sprint = r() < .3; }
      c.jumpPressed = r() < .04; c.divePressed = r() < .012; c.crouch = r() < .5 ? (i % 60 < 12 && r() < .7) : false;
      return c;
    }, each: (i, h, rig, rs, R) => {
      if (h.trick && TRICKS.indexOf(h.trick) < 0) odd = h.trick;
      if (h.trick === last && h.trick) { since++; worst = Math.max(worst, since); } else { since = 0; last = h.trick; }
      const gz = R.map.groundAt(h.x, h.y, h.r, h.z, h.step); if (!h.action && !h.wall && h.z < gz - .5) under++;
      if (h.x < 0 || h.y < 0 || h.x > R.map.w * R.map.T || h.y > R.map.h * R.map.T) outside++;
    } });
    return { R, worst, under, outside, odd, resp, end: [R.hero.x, R.hero.y, R.hero.z, R.hero.trick, R.seen.length].join(',') };
  };
  const runs = [11, 23, 37].map(s => go(s, { acrobatics: true })), again = go(11, { acrobatics: true }), more = [5, 9].map(s => go(s, { acrobatics: true, glide: true, stamina: 100 })), any = go(41, { acrobatics: true, climbAny: true });
  const all = [...runs, ...more, any], kinds = new Set(all.flatMap(q => q.R.seen));
  check('no number that is not one', all.every(q => !q.R.bad && !q.R.nan), all.map(q => q.R.bad || 0).join(' '));
  check('never under the ground, never out of the map', all.every(q => !q.under && !q.outside), all.map(q => q.under + '/' + q.outside).join(' '));
  check('only the moves it knows, and never stuck in one', all.every(q => !q.odd && q.worst < 120 * 4), 'longest ' + Math.max(...all.map(q => q.worst)) + ' steps' + (all.find(q => q.odd) ? ', odd: ' + all.find(q => q.odd).odd : ''));
  check('it found most of the moves', TRICKS.filter(k => kinds.has(k)).length >= 8, [...kinds].join(' '));
  check('the same seed gives the same run', runs[0].end === again.end, runs[0].end);
  check('no warning in any of it', !warns.length, warns[0]);
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ${problems.join('\n  ')}` : "\nok: the Mover's acrobatics pass");
process.exit(problems.length ? 1 : 0);
