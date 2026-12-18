// The acrobatics suite (engine/my-3d2dge.js, section 16c: E.Platformer's acrobatics, and the Humanoid's flips): the jumps
// a run strings together, each scripted on a body with no browser, at the engine's own 120 steps a second.
//   1. off by default: the same inputs on a body without acrobatics do none of it, and its rig state has no new key
//   2. the jump chain: a jump on landing is higher (the second, then the third with a somersault); a pause ends it
//   3. the long jump: low and far; the backflip: high, backward, facing kept; the turn flip: high, out of a skid
//   4. the ground pound: a tuck that hangs, a fast drop, slammed on landing; it breaks a crumbling tile at once
//   5. the dive: forward and flat into a belly slide in a half-height box, under a low ceiling, out of it with a jump
//      (the roll out), into a wall (bonked); it stands again where there is room and crawls out where there is none
//   6. each move switched off by name; with a dash of the body's own (down + dash dives); with momentum (down is its roll)
//   7. the figure: every joint a number, nothing far under the floor, a flip turns the body over once and lands upright
//   8. random input on a map with everything in it (water, a rope, bars, ice, a belt, springs, crumbling tiles, a slope,
//      one-ways, a ladder): no error, no number that isn't one, the box one of its two heights, never stuck in a move
//   9. ladders: up and down held together grab one without an error (an older fault the random input found)
// Usage: node tools/moves/acrobatics.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, T = 16, FLOOR = T, f1 = v => (+v).toFixed(1);
const TYPES = { 1: { style: 'stone' }, 2: { kind: 'water' }, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 5: { friction: .15 }, 6: { carry: 50 }, 7: { bounce: 470 }, 8: { crumble: .35, respawn: 1.6 }, 9: { kind: 'slope', dir: -1 }, 10: { kind: 'oneway' }, 11: { kind: 'ladder' } };
const LEGEND = { '#': 1, w: 2, r: 3, b: 4, i: 5, c: 6, s: 7, x: 8, '/': 9, '-': 10, H: 11, '@': 'hero' };
const flat = (n = 64, tall = 10) => [...Array(tall).fill(' '.repeat(n)), '    @' + ' '.repeat(n - 5), '#'.repeat(n)];
const HERO = { w: 9, h: 28, run: 95, jump: 300 };

/** run a script: go(i, hero) is step i's intent. Gives what was seen: the tricks in order, the highest feet, where the
 *  first jump left and the last landing came, the lowest joint, the joints that were not numbers */
function run({ rows = flat(), o = {}, go, steps, each }) {
  const map = new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at = map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at.x, z: at.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: true });
  const R = { hero, rig, map, seen: [], apex: -1e9, x0: null, x1: null, low: 1e9, nan: 0, fast: 0, slams: 0, bonks: 0, hs: new Set(), keys: new Set(), upside: false, start: at };
  for (let i = 0; i < steps; i++) {
    hero.update(DT, map, go(i, hero) || {}); map.update(DT);
    const rs = hero.rigState(); rig.update(DT, rs); for (const k in rs) R.keys.add(k);
    if (hero.trick && R.seen[R.seen.length - 1] !== hero.trick) R.seen.push(hero.trick);
    if (hero.slammed) R.slams++; if (hero.bonked) R.bonks++; if (hero.skidding) R.skid = true;
    R.apex = Math.max(R.apex, hero.z - FLOOR); R.fast = Math.max(R.fast, -hero.vz); R.hs.add(hero.h);
    if (hero.jumped && R.x0 === null) R.x0 = hero.x; if (R.x0 !== null && hero.landed) R.x1 = hero.x;
    const J = rig.J; if (J.head[2] < J.hipC[2]) R.upside = true;
    for (const k in J) { const q = J[k]; if (!q) continue; if (q.some(v => !Number.isFinite(v))) R.nan++; else if (k !== 'bladeDir') R.low = Math.min(R.low, q[2]); }
    if (each) each(i, hero, rig, rs, R);
  }
  R.far = R.x0 === null ? 0 : (R.x1 === null ? hero.x : R.x1) - R.x0;
  return R;
}
const on = { acrobatics: true }, at = (i, n) => i === n;
// the scripts (a press is one step long, as game.input's pressed() is)
const S = {
  jump: i => ({ x: 1, jump: i >= 60, jumpPressed: at(i, 60) }),   // a plain running jump, to measure the others against
  hop: i => ({ jump: i >= 30, jumpPressed: at(i, 30) }),   // a plain standing jump
  chain: (i, h) => ({ x: 1, jump: true, jumpPressed: at(i, 60) || (i > 60 && h.onGround && h._t !== i && !!(h._t = i)) }),   // jump again on each landing
  long: i => ({ x: 1, down: i >= 70 && i < 75, jump: i >= 73, jumpPressed: at(i, 73) }),
  back: i => ({ down: i >= 30 && i < 45, jump: i >= 40, jumpPressed: at(i, 40) }),
  turn: i => ({ x: i < 70 ? 1 : -1, jump: i >= 74, jumpPressed: at(i, 74) }),
  slam: i => ({ x: i < 90 ? 1 : 0, jump: i >= 50 && i < 90, jumpPressed: at(i, 50), down: i >= 85 && i < 100 }),
  dive: i => ({ x: i < 120 ? 1 : 0, jump: i >= 50 && i < 80, jumpPressed: at(i, 50), dash: at(i, 80) }),
  roll: i => ({ x: 1, dash: at(i, 60), jump: i >= 110, jumpPressed: at(i, 110) })
};

console.log('1. off by default');
{
  let tricks = 0; const keys = new Set();
  for (const k in S) { const R = run({ go: S[k], steps: 420 }); tricks += R.seen.length + R.slams + R.bonks + (R.hero.jumpN ? 1 : 0); for (const q of R.keys) keys.add(q); }
  const extra = ['flip', 'tuck', 'aerial', 'spin', 'dive', 'slide', 'slam', 'leap', 'reach', 'skid'].filter(k => keys.has(k));
  check('a body without acrobatics does none of the moves', tricks === 0, tricks + ' seen');
  check('its rig state has none of their keys', !extra.length, extra.join(', '));
}

console.log('2. the jump chain');
const plain = run({ o: on, go: S.jump, steps: 300 }), hop = run({ o: on, go: S.hop, steps: 200 });
{
  const ap = [0, 0, 0, 0]; let flips = 0, reach = 0;
  const R = run({ o: on, go: S.chain, steps: 420, each: (i, h, rig, rs) => { if (h.jumpN) ap[h.jumpN] = Math.max(ap[h.jumpN], h.z - FLOOR); if (h.trick === 'triple' && rs.flip > 0) flips++; if (h.trick === 'double' && rs.reach) reach++; } });
  check('three jumps in a row: the second is a double, the third a triple', R.seen.join(' ') === 'double triple', R.seen.join(' '));
  check('each is higher than the last', ap[1] > 50 && ap[2] > ap[1] * 1.2 && ap[3] > ap[2] * 1.2, ap.slice(1).map(f1).join(' < '));
  check('the second reaches up and the third somersaults', reach > 20 && flips > 20, reach + ' steps reaching, ' + flips + ' turning');
  let n = 0; const P = run({ o: on, steps: 520, go: (i, h) => ({ x: 1, jump: true, jumpPressed: at(i, 60) || at(i, 220) || at(i, 380) }), each: (i, h) => { n = Math.max(n, h.jumpN || 0); } });
  check('a pause on the ground ends the chain', n === 1 && !P.seen.length, 'jump ' + n + ', ' + (P.seen.join(' ') || 'no trick'));
  const St = run({ o: on, steps: 420, go: (i, h) => ({ jump: true, jumpPressed: at(i, 60) || (i > 60 && h.onGround && h._t !== i && !!(h._t = i)) }) });
  check('standing still it stops at the double (the triple needs a run)', St.seen.includes('double') && !St.seen.includes('triple'), St.seen.join(' '));
}

console.log('3. the long jump, the backflip and the turn flip');
{
  const L = run({ o: on, go: S.long, steps: 240 });
  check('down then jump at a run is a long jump', L.seen[0] === 'long', L.seen.join(' '));
  check('it goes lower and much farther than a running jump', L.apex < plain.apex * .8 && L.far > plain.far * 1.3, `${f1(L.apex)} high and ${f1(L.far)} far, against ${f1(plain.apex)} and ${f1(plain.far)}`);
  const B = run({ o: on, go: S.back, steps: 260 });
  check('down then jump standing still is a backflip', B.seen[0] === 'backflip', B.seen.join(' '));
  check('it goes higher than a jump, backward, facing kept', B.apex > hop.apex * 1.4 && B.hero.x < B.start.x - 20 && B.hero.facing === 1 && B.upside, `${f1(B.apex)} high against ${f1(hop.apex)}, ${f1(B.start.x - B.hero.x)} back`);
  const Tn = run({ o: on, go: S.turn, steps: 280 });
  check('a jump out of a turn at speed is a turn flip', Tn.skid && Tn.seen[0] === 'turnflip', (Tn.skid ? 'skidded, ' : 'no skid, ') + Tn.seen.join(' '));
  check('it goes higher than a jump, the new way', Tn.apex > hop.apex * 1.3 && Tn.hero.facing === -1 && Tn.hero.x < Tn.x0, `${f1(Tn.apex)} high, ${f1(Tn.x0 - Tn.hero.x)} back the other way`);
}

console.log('4. the ground pound');
{
  let hang = 0; const R = run({ o: on, go: S.slam, steps: 260, each: (i, h) => { if (h.trick === 'slam' && !h.onGround && h.vz > -60) hang++; } });
  check('down in the air is a ground pound: it hangs, then drops faster than a fall', R.seen.includes('slam') && hang > 15 && R.fast > R.hero.maxFall * 1.2, `hung ${hang} steps, fell at ${f1(R.fast)} (a fall's fastest is ${R.hero.maxFall})`);
  check('slammed is true for the one step it lands', R.slams === 1, R.slams + ' steps');
  check('it ends standing', R.hero.onGround && !R.hero.trick && R.hero.h === HERO.h, 'trick ' + R.hero.trick + ', height ' + R.hero.h);
  const rows = [...Array(8).fill(' '.repeat(24)), '   @                    ', '####xxxxxxxx############', ...Array(4).fill('#' + ' '.repeat(22) + '#'), '#'.repeat(24)], top = 6 * T;   // (the crumbling tiles' top)
  const gone = go => { let on0 = null, off = null; const R = run({ rows, o: on, go, steps: 240, each: (i, h) => { if (on0 === null && h.onGround && h.x > 4 * T + 5 && (go === stroll || h.slammed)) on0 = i; if (on0 !== null && off === null && h.z < top - .5) off = i; } }); return on0 === null || off === null ? -1 : off - on0; };
  const stroll = i => ({ x: i < 26 ? 1 : 0 }), pound = i => ({ x: i < 26 ? 1 : 0, jump: i >= 26 && i < 60, jumpPressed: at(i, 26), down: i >= 60 && i < 70 });
  const slow = gone(stroll), quick = gone(pound);
  check('a crumbling tile holds a moment under a walk and breaks at once under a ground pound', slow > 30 && quick >= 0 && quick < 10, `it gives way ${slow} steps after a walk onto it, ${quick} after the pound`);
  const Bn = run({ o: on, steps: 330, go: i => Object.assign(S.slam(i), i >= 150 ? { jump: true, jumpPressed: true } : null), each: (i, h, rig, rs, R) => { if (i === 150) R.apex = -1e9; } });
  check('a jump as it recovers goes higher than a jump', Bn.apex > hop.apex * 1.25, `${f1(Bn.apex)} against ${f1(hop.apex)}`);
}

console.log('5. the dive, the slide and the roll out');
{
  const D = run({ o: on, go: S.dive, steps: 300 });
  check('the dash button in the air is a dive into a belly slide', D.seen.join(' ') === 'dive slide', D.seen.join(' '));
  check('the slide is half as tall, and it stands again at the end', D.hs.has(HERO.h / 2) && D.hero.h === HERO.h && !D.hero.crouching && !D.hero.trick, [...D.hs].join(' and ') + ', then ' + D.hero.h);
  const G = run({ o: on, go: S.roll, steps: 300 });
  check('on the ground the button dives too, and a jump out of the slide is a roll out', G.seen.join(' ') === 'dive slide rollout' && G.hero.h === HERO.h, G.seen.join(' '));
  const low = ['                                        ', '                                        ', '                                        ', '                 ##########             ', '   @                                    ', '#'.repeat(40)];
  let under = 0, tall = 0; const U = run({ rows: low, o: on, steps: 1100, go: i => ({ x: i < 500 ? 1 : i < 700 ? 0 : -1, dash: at(i, 205) }), each: (i, h) => { if (h.x > 17 * T && h.x < 27 * T) { under++; if (h.h !== HERO.h / 2) tall++; } } });
  check('a slide goes under a ceiling too low to stand under, and it stays down there', under > 300 && tall === 0, under + ' steps under it, ' + tall + ' at full height');
  check('it crawls out and stands where there is room', U.hero.h === HERO.h && !U.hero.crouching && U.hero.x < 17 * T, 'height ' + U.hero.h + ' at x ' + f1(U.hero.x));
  const wall = [...Array(9).fill(' '.repeat(12) + '#   '), '   @        #   ', '#'.repeat(16)];
  let stun = 0; const W = run({ rows: wall, o: on, steps: 200, go: i => ({ x: 1, jump: i >= 50 && i < 80, jumpPressed: at(i, 50), dash: at(i, 80) }), each: (i, h) => { if (h.bonked) stun = h.stun; } });
  check('a dive into a wall is bonked: it bounces back, stunned a moment', W.bonks === 1 && stun > .1 && W.hero.h === HERO.h, W.bonks + ' bonk, stunned ' + stun.toFixed(2) + ' s');
}

console.log('6. switched off by name, with a dash, with momentum');
{
  const not = (k, go, steps = 420) => run({ o: { acrobatics: { [k]: false } }, go, steps });
  const off = { chain: not('chain', S.chain).seen, long: not('long', S.long).seen, backflip: not('backflip', S.back).seen, turnflip: not('turnflip', S.turn).seen, slam: not('slam', S.slam).seen, dive: not('dive', S.dive).seen };
  const bad = Object.keys(off).filter(k => off[k].some(t => (k === 'chain' ? ['double', 'triple'] : k === 'dive' ? ['dive', 'slide', 'rollout'] : [k]).includes(t)));
  check('{ name: false } leaves that move out and keeps the others', !bad.length && not('dive', S.chain).seen.includes('triple') && not('chain', S.dive).seen.includes('dive'), bad.join(', '));
  let dashed = 0; const Dn = run({ o: { acrobatics: true, dash: 220 }, go: S.dive, steps: 300, each: (i, h) => { if (h.dashing > 0) dashed++; } });
  const Dd = run({ o: { acrobatics: true, dash: 220 }, go: i => Object.assign(S.dive(i), { down: i >= 78 && i < 84 }), steps: 300 });
  check('a body with a dash keeps it on the button, and dives with down held', dashed > 5 && !Dn.seen.includes('dive') && Dd.seen.includes('dive'), `dashing ${dashed} steps; with down: ${Dd.seen.join(' ')}`);
  const M = run({ o: { acrobatics: true, momentum: true }, go: S.long, steps: 240 }), Mb = run({ o: { acrobatics: true, momentum: true }, go: S.back, steps: 260 }), Mc = run({ o: { acrobatics: true, momentum: true }, go: S.chain, steps: 520 });
  check('with momentum, down stays its roll (no long jump or backflip) and the chain still works', !M.seen.includes('long') && !Mb.seen.includes('backflip') && Mc.seen.includes('double'), [M.seen.join(' ') || '-', Mb.seen.join(' ') || '-', Mc.seen.join(' ')].join(' | '));
}

console.log('7. the figure');
{
  let nan = 0, low = 1e9, lowIn = ''; const flips = {};
  for (const k in S) {
    const R = run({ o: on, go: S[k], steps: 420, each: (i, h, rig, rs) => { if (rs.flip) { const F = flips[k] = flips[k] || { min: 2, max: -2, spin: 0, up: false }; F.min = Math.min(F.min, rs.flip); F.max = Math.max(F.max, rs.flip); F.spin = Math.max(F.spin, Math.abs(rs.spin || 0)); } } });
    nan += R.nan; if (R.low < low) { low = R.low; lowIn = k; } if (flips[k]) flips[k].up = R.upside;
    const J = R.rig.J; if (!(J.head[2] > J.hipC[2] + 8)) check(k + ' ends upright', false, 'head at ' + f1(J.head[2]) + ', hips at ' + f1(J.hipC[2]));
  }
  check('every joint is a number through every move', nan === 0, nan + ' were not');
  check('nothing goes far under the floor', low > -4, 'the lowest joint is ' + f1(low) + ' (in ' + lowIn + ')');
  check('the backflip turns backward, the triple and the roll out forward, the turn flip with a twist, each upside down on the way', flips.back && flips.back.min < -.5 && flips.back.max < 0 && flips.back.up && flips.turn && flips.turn.max > .5 && flips.turn.spin > 1 && flips.turn.up && flips.chain && flips.chain.max > .5 && flips.chain.up && !flips.chain.spin && flips.roll && flips.roll.max > .5 && flips.roll.up, Object.keys(flips).map(k => `${k} ${f1(flips[k].min)} to ${f1(flips[k].max)}${flips[k].spin ? ', twist ' + f1(flips[k].spin) : ''}`).join('; '));
  const rig = new E.Humanoid({ build: 'heroic' }); let bad = 0;
  for (let i = 0; i < 400; i++) { rig.update(DT, { air: true, vz: 100 - i, flip: -((i % 100) / 100) || -.001, tuck: (i % 7) / 6, aerial: i % 2 === 0, spin: i / 40 }); for (const k in rig.J) if (rig.J[k] && rig.J[k].some(v => !Number.isFinite(v))) bad++; }
  check('a rig takes flip below 0, tuck, aerial and spin from any game', bad === 0, bad + ' joints were not numbers');
}

console.log('8. random input on a map with everything in it');
{
  const rows = [
    '########################################', '#......................................#', '#....bbbbb.............r...............#', '#......................r......---......#',
    '#..........####........r...............#', '#......................r.......H.......#', '#...---............#####.......H..###..#', '#..............................H.......#',
    '#.@......##..........xxxx......H.....###', '#######..##...####.........#####ss######', '#wwwwww..##.................############', '#wwwwww..iiiiiiii..cccc.../.############',
    '########################################'].map(r => r.replace(/\./g, ' '));
  const TRICKS = new Set([null, undefined, 'double', 'triple', 'long', 'backflip', 'turnflip', 'slam', 'dive', 'slide', 'rollout']), tally = {}; let fails = 0, runs = 0;
  const sets = { all: { acrobatics: true }, crouch: { acrobatics: true, crouch: true, ledge: true, wallCling: true }, dash: { acrobatics: true, dash: 220, airJumps: 1, wallJump: true, crouch: true }, momentum: { acrobatics: true, momentum: true }, some: { acrobatics: { dive: false, slam: false }, crouch: true } };
  for (const [name, o] of Object.entries(sets)) for (let seed0 = 1; seed0 <= 3; seed0++) {
    let seed = seed0 * 7919; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const map = new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at0 = map.find('hero'), hero = new E.Platformer(Object.assign({ x: at0.x, z: at0.z }, HERO, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', cape: seed0 % 2 === 0 });
    let cur = {}, held = 0, stuck = 0, last = null, why = null; runs++;
    for (let i = 0; i < 12000 && !why; i++) {
      if (--held <= 0) { held = 3 + Math.floor(rnd() * 30); const r = rnd(); cur = { x: r < .45 ? 1 : r < .8 ? -1 : 0, down: rnd() < .3, up: rnd() < .15, jump: rnd() < .5, jumpPressed: rnd() < .6, dash: rnd() < .25, first: true }; }
      const c = { x: cur.x, down: cur.down, up: cur.up, jump: cur.jump, jumpPressed: cur.jumpPressed && cur.first, dash: cur.dash && cur.first }; cur.first = false;
      if (i % 1500 === 1499) hero.knock(rnd() < .5 ? -1 : 1);   // a hit, now and then
      if (hero.z < -30) { hero.x = at0.x; hero.z = at0.z; hero.vx = hero.vz = 0; }
      let rs;
      try { hero.update(DT, map, c); map.update(DT); rs = hero.rigState(); rig.update(DT, rs); } catch (e) { why = 'an error: ' + e.message + ' with ' + JSON.stringify(c); break; }
      if (hero.trick) tally[hero.trick] = (tally[hero.trick] || 0) + 1;
      if (![hero.x, hero.z, hero.vx, hero.vz].every(Number.isFinite)) why = 'the body is not at a number';
      else if (Object.values(rig.J).some(q => q && q.some(v => !Number.isFinite(v)))) why = 'a joint is not a number, with ' + JSON.stringify(rs);
      else if (!TRICKS.has(hero.trick)) why = 'an unknown trick: ' + hero.trick;
      else if (hero.h !== HERO.h && hero.h !== HERO.h / 2) why = 'a height of ' + hero.h;
      else if (o.acrobatics !== true && (hero.trick === 'dive' || hero.trick === 'slam' || hero.trick === 'slide')) why = 'a move that is off: ' + hero.trick;
      stuck = hero.trick && hero.trick === last ? stuck + 1 : 0; last = hero.trick; if (stuck > 120 * 12) why = 'stuck in ' + hero.trick;
      if (why) why += ' (step ' + i + ')';
    }
    if (why) { fails++; check(`${name}, seed ${seed0}`, false, why); }
  }
  const all = ['double', 'triple', 'long', 'backflip', 'turnflip', 'slam', 'dive', 'slide', 'rollout'], missing = all.filter(t => !tally[t]);
  check(`${runs} runs of 12,000 steps held`, fails === 0, fails ? fails + ' failed' : '');
  check('and every move came up in them', !missing.length, missing.length ? 'never seen: ' + missing.join(', ') : all.map(t => t + ' ' + tally[t]).join(', '));
}

console.log('9. ladders with up and down held together');
for (const ed of ['full', 'agent']) {
  const L = ed === 'full' ? E : load('agent', { modules: [], console: { log() {}, warn() {}, error() {} } });
  const rows = ['          ', '    H     ', '    H     ', '    H     ', '  @ H     ', '##########'], map = new L.PlatformMap({ rows, legend: LEGEND, types: TYPES }), p = map.find('hero');
  const hero = new L.Platformer(Object.assign({ x: p.x, z: p.z }, HERO)); let err = '', under = 0;
  try { for (let i = 0; i < 600; i++) { hero.update(DT, map, { x: i < 40 ? 1 : 0, up: i % 3 !== 0, down: true }); if (hero.z < FLOOR - .01) under++; } } catch (e) { err = e.message; }
  check(`the ${ed} engine: no error, and never pushed into the floor`, !err && under === 0, err || under + ' steps under the floor');
}

check('the engine gave no warning', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nacrobatics test FAILED (${problems.length}):\n  ${problems.join('\n  ')}` : '\nacrobatics test passed');
process.exit(problems.length ? 1 : 0);
