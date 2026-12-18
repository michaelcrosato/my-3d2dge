// The lively suite (engine/my-3d2dge.js, section 16c: E.Platformer's lively, and the Humanoid's poses for it): what the
// body shows besides moving, each reaction scripted on a body with no browser, at the engine's own 120 steps a second.
//   1. off by default: a body without lively reports none of it, and its rig state has no new key
//   2. it never moves the body: the same random input on a lively body and a plain one, compared number for number
//   3. push: held against a wall it stands at; not in the air, not once the input stops
//   4. teeter: stopped with most of its width over a drop, on either side; not in the middle of the ground
//   5. look: up held standing still; a ladder there is climbed instead
//   6. fidgets: glance, stretch, tap, sit and doze, each in its time; any input wakes it, as does an attack of the
//      game's; no room to sit and it never does; fidgetWait moves the first; { fidget: false } leaves them out
//   7. falls: a hop lands softly; a long fall flails, lands hard (once) and crouches; hardFall sets how long
//   8. walls: a body with wallJump slides with a hand on the wall, and its jump off it kicks instead of flinching
//   9. the figure: every joint a number, nothing under the ground, the hands on the wall, the seat on the floor
//  10. random input with every move on, on a map with everything in it: no error, and every reaction comes up
// Usage: node tools/moves/lively.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, T = 16, SEC = 120, f1 = v => (+v).toFixed(1);
const TYPES = { 1: { style: 'stone' }, 2: { kind: 'water' }, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 5: { friction: .15 }, 6: { carry: 50 }, 7: { bounce: 470 }, 8: { crumble: .35, respawn: 1.6 }, 9: { kind: 'slope', dir: -1 }, 10: { kind: 'oneway' }, 11: { kind: 'ladder' } };
const LEGEND = { '#': 1, w: 2, r: 3, b: 4, i: 5, c: 6, s: 7, x: 8, '/': 9, '-': 10, H: 11, '@': 'hero' };
const HERO = { w: 9, h: 28, run: 95, jump: 300 }, W = 40;
const row = f => { const a = Array(W).fill(' '); f(a); return a.join(''); }, air = n => Array(n).fill(' '.repeat(W)), ground = '#'.repeat(W);
const FLAT = [...air(7), row(a => { a[6] = '@'; }), ground];
const WALL = [...Array(7).fill(row(a => { a[12] = '#'; })), row(a => { a[6] = '@'; a[12] = '#'; }), ground];   // a wall at column 12
const LEDGE = [...air(2), row(a => { a[6] = '@'; }), ...Array(6).fill('#'.repeat(13) + ' '.repeat(W - 13)), ground];   // ground to x = 208, then a drop
const TALL = [...air(3), row(a => { a[4] = '@'; }), ...Array(15).fill('#'.repeat(8) + ' '.repeat(W - 8)), ground];   // a drop of 15 tiles
const SHAFT = [...Array(18).fill(row(a => { a[4] = a[12] = '#'; })), row(a => { a[4] = a[12] = '#'; a[6] = '@'; }), ground];
const LADDER = [...air(3), ...Array(4).fill(row(a => { a[6] = 'H'; })), row(a => { a[6] = 'H'; a[5] = '@'; }), ground];
const NAMES = ['pushing', 'teetering', 'looking', 'fidget', 'wallSliding', 'landedHard'], KEYS = ['push', 'teeter', 'look', 'stretch', 'tap', 'sit', 'doze', 'flail', 'wallslide', 'spin', 'land', 'reach', 'expr', 'run'];

/** run a script: go(i, hero) is step i's intent, each(i, hero, rig, rs) looks at the step. Gives the first step each
 *  reaction and each rig key was seen at, the lowest joint and the joints that were not numbers */
function run({ rows = FLAT, o = {}, go = () => ({}), steps, each, extra }) {
  const map = new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at = map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: true });
  const R = { hero, rig, map, at: {}, n: {}, keys: {}, low: 1e9, nan: 0 }, mark = (k, i) => { if (!(k in R.at)) R.at[k] = i; R.n[k] = (R.n[k] || 0) + 1; };
  for (let i = 0; i < steps; i++) {
    hero.update(DT, map, go(i, hero) || {}); map.update(DT);
    const rs = hero.rigState(extra ? extra(i, hero) : undefined); rig.update(DT, rs);
    for (const k of NAMES) if (hero[k]) mark(k === 'fidget' ? hero.fidget : k, i);
    for (const k in rs) if (rs[k] && !(k in R.keys)) R.keys[k] = i;
    const lv = hero.pushing || hero.teetering || hero.looking || hero.fidget || hero.wallSliding || rs.flail || rs.land;
    for (const k in rig.J) { const q = rig.J[k]; if (!q) continue; if (q.some(v => !Number.isFinite(v))) R.nan++; else if (lv && k !== 'bladeDir') R.low = Math.min(R.low, q[2]); }
    if (each) each(i, hero, rig, rs, R);
  }
  return R;
}
const lively = { lively: true }, still = () => ({});

console.log('1. off by default');
{
  const scripts = [[WALL, i => ({ x: 1 })], [FLAT, i => ({ up: i > 30 })], [TALL, i => ({ x: i < 80 ? 1 : 0 })], [FLAT, still]];
  let set = [], keys = [];
  for (const [rows, go] of scripts) { const R = run({ rows, go, steps: 6 * SEC }); set.push(...Object.keys(R.at)); keys.push(...KEYS.filter(k => k in R.keys)); for (const k of NAMES.concat('idle', 'falling')) if (R.hero[k] !== undefined) set.push(k + ' is set'); }
  check('a body without lively reports no reaction', !set.length, set.join(', '));
  check('and its rig state has none of the new keys', !keys.length, keys.join(', '));
}

console.log('2. it never moves the body');
{
  const rows = [
    '########################################', ...Array(9).fill('#                                      #'),
    '#                                      #', '#    bbbbb             r               #', '#                      r      ---      #', '#          ####        r               #',
    '#                      r       H       #', '#   ---            #####       H  ###  #', '#                              H       #', '# @      ##          xxxx      H     ###',
    '#######  ##   ####         #####ss######', '#wwwwww  ##                 ############', '#wwwwww  iiiiiiii  cccc   / ############', '########################################'];
  const SETS = { plain: {}, acrobatics: { acrobatics: true }, 'crouch, ledge, cling': { crouch: true, ledge: true, wallCling: true }, 'dash, wall jump, all moves': { dash: 220, airJumps: 1, wallJump: true, crouch: true, acrobatics: true }, momentum: { momentum: true }, 'high jumps': { jump: 440, airJumps: 3 } };
  const STEPS = 12000, slash = new E.Attack('slash'); let fails = 0, runs = 0; const tally = {};
  for (const [name, o] of Object.entries(SETS)) for (const seed0 of [1, 2]) {
    let seed = seed0 * 7919 + name.length; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const mk = on => { const map = new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at = map.find('hero'); return { map, at, hero: new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, o, on ? { lively: true, fidgetWait: 1 } : null)), rig: new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: seed0 === 2 }) }; };
    const A = mk(false), B = mk(true); let cur = {}, held = 0, why = null; runs++;
    for (let i = 0; i < STEPS && !why; i++) {
      if (--held <= 0) { const r = rnd(), rest = rnd() < .22; held = rest ? 200 + Math.floor(rnd() * 3200) : 3 + Math.floor(rnd() * 40); cur = rest ? { x: 0, up: rnd() < .15, first: true } : { x: r < .45 ? 1 : r < .8 ? -1 : 0, down: rnd() < .25, up: rnd() < .2, jump: rnd() < .5, jumpPressed: rnd() < .6, dash: rnd() < .2, first: true }; }
      const c = { x: cur.x, down: !!cur.down, up: !!cur.up, jump: !!cur.jump, jumpPressed: !!cur.jumpPressed && cur.first, dash: !!cur.dash && cur.first }; cur.first = false;
      const hit = i % 5300 === 5299 ? (rnd() < .5 ? -1 : 1) : 0, extra = i % 9000 > 8980 ? { attack: { spec: slash.spec, phase: 'active', u: .5 } } : i % 7300 > 7250 ? { pose: 'cheer' } : undefined;
      for (const S of [A, B]) {
        const h = S.hero; if (hit) h.knock(hit); if (h.z < -30) { h.x = S.at.x; h.z = S.at.z; h.vx = h.vz = 0; }
        try { h.update(DT, S.map, c); S.map.update(DT); S.rs = h.rigState(extra); S.rig.update(DT, S.rs); } catch (e) { why = 'an error: ' + e.message; }
      }
      const a = A.hero, b = B.hero, key = h => [h.x, h.z, h.vx, h.vz, h.facing, h.h, +h.onGround, h.hitWall, h.trick, +!!h.crouching, +!!h.climbing, h.stun].join(' ');
      if (!why && key(a) !== key(b)) why = 'the lively body moved differently: ' + key(b) + ' against ' + key(a);
      if (!why && Object.values(B.rig.J).some(q => q && q.some(v => !Number.isFinite(v)))) why = 'a joint is not a number, with ' + JSON.stringify(B.rs);
      for (const k of NAMES) if (b[k]) { const n = k === 'fidget' ? b.fidget : k; tally[n] = (tally[n] || 0) + 1; }
      if (B.rs.flail) tally.flail = (tally.flail || 0) + 1;
      if (why) { fails++; check(`${name}, seed ${seed0}`, false, why + ' (step ' + i + ')'); }
    }
  }
  const all = ['pushing', 'teetering', 'looking', 'glance', 'stretch', 'tap', 'sit', 'wallSliding', 'flail'], missing = all.filter(k => !tally[k]);
  check(`${runs} pairs of bodies, ${STEPS.toLocaleString('en-US')} steps each: the lively one moved exactly as the plain one`, fails === 0, fails ? fails + ' differed' : '');
  check('and the reactions came up along the way', !missing.length, missing.length ? 'never seen: ' + missing.join(', ') : all.map(k => k + ' ' + tally[k]).join(', '));
}

console.log('3. push');
{
  const R = run({ rows: WALL, o: lively, steps: 4 * SEC, go: i => ({ x: i < 3 * SEC ? 1 : 0 }), each: (i, h, rig, rs, R) => { if (h.pushing && !h.onGround) R.air = true; if (i === 3 * SEC - 2) { R.rs = rs; R.hand = rig.J.handR[0]; R.sh = rig.J.shR[0]; } if (i === 3 * SEC + 30) R.after = h.pushing; } });
  check('held against a wall it pushes, on the wall\'s side', R.at.pushing > 0 && R.hero.pushing === 0 && R.n.pushing > SEC, `from step ${R.at.pushing}, for ${R.n.pushing} steps`);
  check('its rig state says how far the wall is and works the legs', R.rs && R.rs.push === HERO.w / 2 && R.rs.run > 0, JSON.stringify(R.rs && { push: R.rs.push, run: R.rs.run }));
  check('the hands are on the wall and the shoulders behind it', Math.abs(R.hand - HERO.w / 2) < 1 && R.sh < R.hand - 4, `hand ${f1(R.hand)}, shoulder ${f1(R.sh)}, wall ${HERO.w / 2}`);
  check('it stops when the input does, and never pushes in the air', R.after === 0 && !R.air);
  const J = run({ rows: WALL, o: lively, steps: 3 * SEC, go: i => ({ x: 1, jump: true, jumpPressed: i % 40 === 0 }), each: (i, h, rig, rs, R) => { if (h.pushing && !h.onGround) R.air = true; } });
  check('jumping at the wall is not a push', !J.air);
  const L = run({ rows: WALL, o: lively, steps: 3 * SEC, go: i => ({ x: -1 }) });
  check('a wall on the left: its side is -1', L.at.pushing > 0 && L.hero.pushing === -1, 'pushing ' + L.hero.pushing);
}

console.log('4. teeter');
{
  const edge = 13 * T, put = (x, facing = 1) => (i, h) => { if (i === 20) { h.x = x; h.vx = 0; h.facing = facing; } return {}; };
  const over = run({ rows: LEDGE, o: lively, steps: 2 * SEC, go: put(edge + 1.5), each: (i, h, rig, rs, R) => { if (i === 60) R.rs = rs; } });
  check('stopped with most of its width over the drop, it teeters toward it', over.hero.teetering === 1 && over.hero.onGround && over.rs.teeter === 1, `teetering ${over.hero.teetering}, rig ${over.rs.teeter}`);
  const back = run({ rows: LEDGE, o: lively, steps: 2 * SEC, go: put(edge + 1.5, -1), each: (i, h, rig, rs, R) => { if (i === 60) R.rs = rs; } });
  check('facing away from the drop, the rig is told it is behind', back.hero.teetering === 1 && back.rs.teeter === -1, `teetering ${back.hero.teetering}, rig ${back.rs.teeter}`);
  const safe = run({ rows: LEDGE, o: lively, steps: 2 * SEC, go: put(edge - 3) }), mid = run({ rows: LEDGE, o: lively, steps: 2 * SEC, go: still });
  check('with most of it on the ground it stands as usual', !safe.at.teetering && !mid.at.teetering);
  const walk = run({ rows: LEDGE, o: lively, steps: 2 * SEC, go: (i, h) => { if (i === 20) h.x = edge - 30; return { x: 1 }; } });
  check('walking off the edge is not a teeter', !walk.at.teetering);
  const off = run({ rows: LEDGE, o: { lively: { teeter: false } }, steps: 2 * SEC, go: put(edge + 1.5) });
  check('{ teeter: false } leaves it out', !off.at.teetering);
}

console.log('5. look');
{
  const R = run({ o: lively, steps: 3 * SEC, go: i => ({ up: i > 30 && i < 200 }), each: (i, h, rig, rs, R) => { if (i === 150) { R.rs = rs; R.head = rig.J.head[0]; R.hand = rig.J.handR[2] - rig.J.head[2]; } if (i === 20) R.head0 = rig.J.head[0]; if (i === 260) R.after = h.looking; } });
  check('up held standing still: it looks up, and stops when up is let go', R.at.looking > 30 && R.at.looking < 70 && R.rs.look === true && R.after === false, 'from step ' + R.at.looking);
  check('the head goes back and a hand comes up over the eyes', R.head < R.head0 - 1 && R.hand > 1, `head ${f1(R.head0)} to ${f1(R.head)}, hand ${f1(R.hand)} above the head's middle`);
  const run2 = run({ o: lively, steps: 2 * SEC, go: i => ({ x: 1, up: true }) }), lad = run({ rows: LADDER, o: lively, steps: 1.3 * SEC, go: i => ({ x: i < 12 ? 1 : 0, up: i > 30 }) });
  check('not while running, and a ladder there is climbed instead', !run2.at.looking && !lad.at.looking && lad.hero.climbing && lad.hero.z > 4 * T, 'on the ladder it rose to ' + f1(lad.hero.z));
}

console.log('6. fidgets');
{
  const R = run({ o: lively, steps: 37 * SEC, go: still, each: (i, h, rig, rs, R) => { if (i === 4.6 * SEC) R.spin = rs.spin; if (i === 10.2 * SEC) R.reach = rig.J.handR[2] - rig.J.head[2]; if (i === 15 * SEC) R.tap = rs; if (i === 25 * SEC) { R.hip = rig.J.hipC[2]; R.feet = Math.min(rig.J.footL[2], rig.J.footR[2]); R.fwd = rig.J.footR[0]; } if (i === 36.9 * SEC) { R.shut = rig.blink <= 0; R.dz = rs; } R.idle = h.idle; } });
  const t = k => R.at[k] === undefined ? '-' : f1(R.at[k] / SEC);
  check('left alone it glances, stretches, taps a foot, sits down and dozes off, in that order', R.at.glance < R.at.stretch && R.at.stretch < R.at.tap && R.at.tap < R.at.sit && R.at.sit < R.at.doze, `at ${t('glance')}, ${t('stretch')}, ${t('tap')}, ${t('sit')} and ${t('doze')} seconds`);
  check('the first comes after 4 seconds, and idle counts them', Math.abs(R.at.glance / SEC - 4) < .05 && Math.abs(R.idle - 37) < .1, 'idle ' + f1(R.idle));
  check('the glance turns the body, the stretch lifts the hands over the head, the tap is hands on hips', Math.abs(R.spin) > .3 && R.reach > 3 && R.tap.pose === 'hips' && R.tap.tap === true, `spin ${f1(R.spin)}, hands ${f1(R.reach)} over the head`);
  check('sitting, the seat is on the floor and the feet out ahead on it', R.hip < 4 && R.feet > -.01 && R.feet < 2 && R.fwd > 4, `hips at ${f1(R.hip)}, feet at ${f1(R.feet)}, ${f1(R.fwd)} ahead`);
  check('dozing, the eyes are shut', R.shut && R.dz.sit === true && R.dz.doze === true);
  for (const [what, c] of [['a step', { x: 1 }], ['a jump', { jump: true, jumpPressed: true }], ['down', { down: true }], ['up', { up: true }]]) {
    const K = run({ o: lively, steps: 24 * SEC, go: i => i === 23 * SEC ? c : {}, each: (i, h, rig, rs, R) => { if (i === 23 * SEC - 1) R.before = h.fidget; if (i === 23 * SEC + 1) R.after = [h.fidget, h.idle]; } });
    check(`${what} wakes it`, K.before === 'sit' && K.after[0] === null && K.after[1] < .05, `${K.before} to ${K.after[0]}`);
  }
  const atk = new E.Attack('slash'), A = run({ o: lively, steps: 24 * SEC, go: still, extra: i => i === 23 * SEC ? { attack: { spec: atk.spec, phase: 'wind', u: 0 } } : undefined, each: (i, h, rig, rs, R) => { if (i === 23 * SEC - 1) R.before = h.fidget; if (i === 23 * SEC) R.rs = rs; if (i === 23 * SEC + 1) R.after = h.fidget; } });
  check('an attack of the game\'s wakes it too, and the rig is not told to sit through it', A.before === 'sit' && !A.rs.sit && A.after === null, `${A.before} to ${A.after}`);
  const tight = run({ rows: WALL, o: lively, steps: 60 * SEC, go: (i, h) => { if (i === 20) { h.x = 12 * T - 10; h.facing = 1; } return {}; } });
  check('with a wall just ahead it never sits: it goes round again', !tight.at.sit && !tight.at.doze && tight.n.glance > 3 * SEC, `glancing for ${tight.n.glance} steps`);
  const edge = run({ rows: LEDGE, o: lively, steps: 30 * SEC, go: (i, h) => { if (i === 20) { h.x = 13 * T - 8; h.facing = 1; } return {}; } });
  check('nor with a drop just ahead', !edge.at.sit && !edge.at.teetering && edge.at.tap > 0);
  const soon = run({ o: { lively: true, fidgetWait: 1 }, steps: 3 * SEC, go: still }), off = run({ o: { lively: { fidget: false } }, steps: 30 * SEC, go: still });
  check('fidgetWait moves the first, and { fidget: false } leaves them out', Math.abs(soon.at.glance / SEC - 1) < .05 && !['glance', 'stretch', 'tap', 'sit'].some(k => k in off.at) && off.hero.idle > 29, 'the first at ' + f1(soon.at.glance / SEC) + ' seconds');
  const zero = run({ o: { lively: true, fidgetWait: 0 }, steps: 3 * SEC, go: i => i < SEC ? { x: 1 } : {}, each: (i, h, rig, rs, R) => { if (i < SEC && h.fidget) R.early = i; } });
  check('with no wait at all it still never fidgets on the move', zero.early === undefined && zero.at.glance > SEC, 'the first at ' + f1(zero.at.glance / SEC) + ' seconds, after a second of running');
}

console.log('7. falls');
{
  const hop = run({ o: lively, steps: 2 * SEC, go: i => ({ jump: i >= 30, jumpPressed: i === 30 }) });
  check('a hop neither flails nor lands hard', !('flail' in hop.keys) && !hop.at.landedHard && !('pose' in hop.keys));
  const R = run({ rows: TALL, o: lively, steps: 3.5 * SEC, go: i => ({ x: i < 80 ? 1 : 0 }), each: (i, h, rig, rs, R) => { if (h.landedHard) R.rs = rs; if (rs.flail && h.onGround) R.grounded = true; R.most = Math.max(R.most || 0, h.falling || 0); } });
  check('a long fall flails, and lands hard for one step', R.keys.flail > 0 && R.n.landedHard === 1 && !R.grounded, `flailing from step ${R.keys.flail}, ${f1(R.most)} seconds falling, landed at step ${R.at.landedHard}`);
  check('it lands in a crouch and squashes', R.rs && R.rs.pose === 'crouch' && R.rs.land > 0, JSON.stringify(R.rs && { pose: R.rs.pose, land: R.rs.land }));
  const short = run({ rows: TALL, o: { lively: true, hardFall: 2 }, steps: 3.5 * SEC, go: i => ({ x: i < 80 ? 1 : 0 }) }), off = run({ rows: TALL, o: { lively: { land: false } }, steps: 3.5 * SEC, go: i => ({ x: i < 80 ? 1 : 0 }) });
  check('hardFall sets how long a fall that takes, and { land: false } leaves it all out', !short.at.landedHard && short.keys.flail > 0 && !off.at.landedHard && !('flail' in off.keys) && !('land' in off.keys));
  const mid = run({ rows: LEDGE, o: lively, steps: 3 * SEC, go: (i, h) => { if (i === 20) h.x = 13 * T - 20; return { x: i > 20 && i < 70 ? 1 : 0 }; }, each: (i, h, rig, rs, R) => { if (rs.land) R.land = rs.land; } });
  check('a middling drop squashes by how fast it fell', mid.land > .3 && mid.land < 1 && !mid.at.landedHard, 'land ' + f1(mid.land));
}

console.log('8. walls');
{
  const go = i => ({ x: 1, jump: i > 40 && i < 90, jumpPressed: i === 41 || i === 150 });
  const R = run({ rows: SHAFT, o: { lively: true, wallJump: true }, steps: 3 * SEC, go, each: (i, h, rig, rs, R) => { if (h.wallSliding && R.rs === undefined) R.rs = rs; if (i === 140) { R.hand = rig.J.handR; R.hip = rig.J.hipC[0]; } if (i >= 150 && i < 162) { R.kick = (R.kick || 0) + (rs.reach && rs.hurt === false ? 1 : 0); R.flinch = R.flinch || rs.hurt; } if (h.wallSliding && h.onGround) R.grounded = true; } });
  check('a body with wallJump slides down the wall, on its side', R.at.wallSliding > 90 && R.n.wallSliding > 20 && !R.grounded && R.rs.wallslide === HERO.w / 2, `from step ${R.at.wallSliding}, for ${R.n.wallSliding} steps`);
  check('a hand is high on the wall and the hips are off it', Math.abs(R.hand[0] - HERO.w / 2) < 1 && R.hand[2] > 26 && R.hip < 0, `hand ${f1(R.hand[0])} ahead, ${f1(R.hand[2])} up; hips ${f1(R.hip)}`);
  check('its jump off the wall is a kick, not a flinch', R.kick >= 10 && !R.flinch, R.kick + ' of 12 steps');
  const plain = run({ rows: SHAFT, o: { wallJump: true }, steps: 3 * SEC, go, each: (i, h, rig, rs, R) => { if (i >= 150 && i < 162 && rs.hurt) R.flinch = true; } });
  check('(without lively that jump shows as a flinch, as it always has)', plain.flinch === true);
  const no = run({ rows: SHAFT, o: lively, steps: 3 * SEC, go }), off = run({ rows: SHAFT, o: { lively: { wall: false }, wallJump: true }, steps: 3 * SEC, go });
  check('no slide without wallJump, and { wall: false } leaves it out', !no.at.wallSliding && !off.at.wallSliding && !('wallslide' in off.keys));
}

console.log('9. the figure');
{
  const scenes = { push: { rows: WALL, go: i => ({ x: 1 }), steps: 3 * SEC }, teeter: { rows: LEDGE, go: (i, h) => { if (i === 20) { h.x = 13 * T + 1.5; h.vx = 0; } return {}; }, steps: 4 * SEC }, look: { go: i => ({ up: true }), steps: 2 * SEC }, 'the fidgets': { go: still, steps: 40 * SEC }, 'a long fall': { rows: TALL, go: i => ({ x: i < 80 ? 1 : 0 }), steps: 3.5 * SEC }, 'a wall slide': { rows: SHAFT, o: { lively: true, wallJump: true }, go: i => ({ x: 1, jump: i > 40 && i < 90, jumpPressed: i === 41 || i === 150 }), steps: 3 * SEC } };
  for (const [name, sc] of Object.entries(scenes)) {
    const R = run(Object.assign({ o: lively }, sc));
    check(`${name}: every joint a number, none under the ground`, R.nan === 0 && R.low > -1.5, R.nan ? R.nan + ' not numbers' : 'lowest ' + f1(R.low));
  }
  // any game may ask the rig for the poses itself
  const rig = new E.Humanoid({ build: 'heroic' }), base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }; let bad = [];
  for (const st of [{ push: true }, { push: 8 }, { wallslide: true }, { teeter: 1 }, { teeter: -1 }, { look: true }, { stretch: 1 }, { tap: true }, { sit: true }, { sit: true, doze: true }, { flail: 1, air: true }])
    for (let i = 0; i < 90; i++) { rig.update(DT, Object.assign({}, base, st)); if (Object.values(rig.J).some(q => q && q.some(v => !Number.isFinite(v)))) { bad.push(JSON.stringify(st)); break; } }
  check('asked for by a game of another kind, each pose holds', !bad.length, bad.join(', '));
}

console.log('10. random input with every move on');
{
  const rows = [
    '########################################', ...Array(15).fill('#                                      #'), '#    bbbbb             r               #', '#                      r      ---      #', '#          ####        r               #',
    '#                      r       H       #', '#   ---            #####       H  ###  #', '#                              H       #', '# @      ##          xxxx      H     ###',
    '#######  ##   ####         #####ss######', '#wwwwww  ##                 ############', '#wwwwww  iiiiiiii  cccc   / ############', '########################################'];
  const SETS = { everything: { lively: true, acrobatics: true, crouch: true, ledge: true, wallCling: true }, 'a dash and a wall jump': { lively: true, acrobatics: true, dash: 220, airJumps: 2, wallJump: true, crouch: true, jump: 400 }, momentum: { lively: true, acrobatics: true, momentum: true }, 'some left out': { lively: { fidget: false, push: false }, wallJump: true, jump: 440, airJumps: 3 } };
  let fails = 0, runs = 0; const tally = {};
  for (const [name, o] of Object.entries(SETS)) for (const seed0 of [1, 2, 3]) {
    let seed = seed0 * 104729 + name.length; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const map = new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at = map.find('hero'), hero = new E.Platformer(Object.assign({ x: at.x, z: at.z, fidgetWait: 1 }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: seed0 % 2 === 0 });
    let cur = {}, held = 0, why = null; runs++;
    for (let i = 0; i < 12000 && !why; i++) {
      if (--held <= 0) { const r = rnd(), rest = rnd() < .2; held = rest ? 200 + Math.floor(rnd() * 3000) : 3 + Math.floor(rnd() * 30); cur = rest ? { x: 0, up: rnd() < .2, first: true } : { x: r < .45 ? 1 : r < .8 ? -1 : 0, down: rnd() < .3, up: rnd() < .15, jump: rnd() < .5, jumpPressed: rnd() < .6, dash: rnd() < .25, first: true }; }
      const c = { x: cur.x, down: !!cur.down, up: !!cur.up, jump: !!cur.jump, jumpPressed: !!cur.jumpPressed && cur.first, dash: !!cur.dash && cur.first }; cur.first = false;
      if (i % 4100 === 4099) hero.knock(rnd() < .5 ? -1 : 1);
      if (hero.z < -30) { hero.x = at.x; hero.z = at.z; hero.vx = hero.vz = 0; }
      let rs;
      try { hero.update(DT, map, c); map.update(DT); rs = hero.rigState(); rig.update(DT, rs); } catch (e) { why = 'an error: ' + e.message + ' with ' + JSON.stringify(c); break; }
      for (const k of NAMES) if (hero[k]) { const n = k === 'fidget' ? hero.fidget : k; tally[n] = (tally[n] || 0) + 1; }
      if (rs.flail) tally.flail = (tally.flail || 0) + 1;
      const busy = hero.trick || hero.crouching || hero.swimming || hero.climbing || hero.hanging || hero.onRope || hero.onBars || hero.clinging || hero.rolling;
      if (![hero.x, hero.z, hero.vx, hero.vz].every(Number.isFinite)) why = 'the body is not at a number';
      else if (Object.values(rig.J).some(q => q && q.some(v => !Number.isFinite(v)))) why = 'a joint is not a number, with ' + JSON.stringify(rs);
      else if (busy && (hero.pushing || hero.teetering || hero.looking || hero.fidget || hero.wallSliding)) why = 'a reaction in the middle of another move';
      else if ((hero.pushing || hero.teetering || hero.looking || hero.fidget) && !hero.onGround) why = 'a standing reaction in the air';
      else if (name === 'some left out' && (hero.fidget || hero.pushing)) why = 'a reaction that is off: ' + (hero.fidget || 'pushing');
      if (why) why += ' (step ' + i + ')';
    }
    if (why) { fails++; check(`${name}, seed ${seed0}`, false, why); }
  }
  const all = ['pushing', 'teetering', 'looking', 'glance', 'stretch', 'tap', 'wallSliding', 'flail'], missing = all.filter(k => !tally[k]);
  check(`${runs} runs of 12,000 steps held`, fails === 0, fails ? fails + ' failed' : '');
  check('and the reactions came up in them', !missing.length, missing.length ? 'never seen: ' + missing.join(', ') : all.map(k => k + ' ' + tally[k]).join(', '));
}

check('the engine gave no warning', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nlively test FAILED (${problems.length}):\n  ${problems.join('\n  ')}` : '\nlively test passed');
process.exit(problems.length ? 1 : 0);
