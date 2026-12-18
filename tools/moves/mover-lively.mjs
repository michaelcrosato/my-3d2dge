// The Mover's reactions suite (engine/my-3d2dge.js, section 17g: E.Mover's lively, in the ground views): what the body
// shows besides moving, each scripted with no browser, at the engine's own 120 steps a second.
//   1. off by default: a body without lively shows nothing and its rig state has none of the reactions' keys
//   2. push: run head-on at a tall wall, it pushes (pushing: the face); not at a slant, at a low block, at the map's
//      edge, sneaking, or once the stick lets go
//   3. teeter: stopped at the very edge of a drop (teetering: the way to it); not a step back from it, not over a step
//      shallower than dropMin, not while it walks
//   4. balance: along a top one cell wide (balancing); not on a wide top, not standing still, not on the floor
//   5. tired: out of stamina, where it stops it stands panting until most of its breath is back; not while it goes on
//   6. fidget: left alone it glances, stretches, taps, sits and dozes, in that order; no sitting with a wall ahead; any
//      input, an attack or a pose wakes it; fidgetWait
//   7. fall: a long fall flails from half a second on; a jump never does
//   8. none of them with its hands full, in a trick, holding a wall or gliding; each one switched off by name
//   9. the figure: every joint a number; bent over with its hands at its knees; its arms out wide; its hands on the wall
//  10. they move nothing: the same input gives the same run, step for step, with lively and without (plain, with the
//      acrobatic moves, with climbing, gliding and stamina, with its hands)
//  11. random input on a map with heights, walls, beams and deep water: no error, no number that isn't one, what it
//      shows always fits where it is; the same seed gives the same run
// Usage: node tools/moves/mover-lively.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 }, 6: { h: 220 }, 7: { h: 6 } };
const LEGEND = { '#': 1, a: 2, b: 3, T: 4, c: 5, d: 6, e: 7, '@': 'hero', '~': { floor: 'water', block: true } };
const row = (s, n = 34) => s + '.'.repeat(n - s.length), blank = row('');
const FLAT = [blank, blank, row('..@'), blank, blank];
const WALL = [blank, row('.......T'), row('..@....T'), row('.......T'), blank];                 // a wall 100 high, five cells ahead
const LOW = [blank, row('.......a'), row('..@....a'), row('.......a'), blank];                  // a block 12 high: low enough to vault
const ROOF = [blank, row('..ccccc'), row('..ccccc'), row('..ccccc'), blank];                    // a top 36 high, its edge at x 112
const STEP = [blank, row('..eeeee'), row('..eeeee'), row('..eeeee'), blank];                    // a top 6 high: a step, not a drop
const BEAM = [blank, blank, row('..ccccccccccc'), blank, blank];                                // a top 36 high and one cell wide
const BEAMY = [row('...c'), row('...c'), row('...c'), row('...c'), row('...c'), row('...c')];  // the same, the other way
const TOWER = [blank, row('..ddd'), row('..ddd'), row('..ddd'), blank];                          // a top 220 high: a long fall
const LEDGE = [blank, row('.......TTT'), row('..@....TTT'), row('.......TTT'), blank];
const KEYS = ['push', 'teeter', 'pant', 'balance', 'stretch', 'sit', 'doze', 'tap', 'flail', 'spin'];

/** run a script: go(i, hero, R) gives step i's intent; each(i, hero, rs, R) reads the step. R gathers what it showed */
function sim({ rows = FLAT, o = {}, go, steps, each, things = [], extra, make }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 40 };
  if (make) make(map);   // (solids the case puts on the map: a crate, a lift)
  const hero = new E.Mover(Object.assign({ x: at.x, y: at.y, r: 5, lively: true }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const R = { hero, rig, map, things, keys: new Set(), seen: {}, first: {}, last: {}, nan: 0, bad: 0, odd: [], path: [], fid: [], acts: [] };
  const see = (k, i) => { R.seen[k] = (R.seen[k] || 0) + 1; if (R.first[k] === undefined) R.first[k] = i; R.last[k] = i; };
  let act = null, fid = null;
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(DT, map, c);
    for (const t of things) t.update(DT, map, {});
    const rs = hero.rigState(extra ? extra(i, hero) : undefined); rig.update(DT, rs);
    for (const k in rs) if (rs[k] !== undefined && rs[k] !== false && rs[k] !== null) R.keys.add(k);
    if (hero.pushing) see('push', i); if (hero.teetering) see('teeter', i); if (hero.balancing) see('balance', i); if (hero.panting) see('pant', i);
    if (hero.fidget) see(hero.fidget, i); if (hero.falling > .5) see('flail', i);
    if (hero.fidget !== fid) { if (hero.fidget) R.fid.push(hero.fidget + '@' + f1(i * DT)); fid = hero.fidget; }
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a) R.acts.push(a); act = a; }
    // what it shows fits where it is
    const sp = Math.hypot(hero.vx, hero.vy), busy = hero.action || hero.wall || hero.gliding || hero.trick || hero.holding || hero.inHazard;
    if ((hero.pushing || hero.teetering || hero.balancing || hero.panting || hero.fidget) && (!hero.onGround || busy || hero.crouch)) R.odd.push(i + ': a ground reaction in the air, busy or sneaking');
    if (hero.falling > 0 && (hero.onGround || busy)) R.odd.push(i + ': falling on the ground or busy');
    if (hero.teetering && sp >= 3) R.odd.push(i + ': teetering at speed ' + f1(sp));
    if (hero.fidget && (sp >= 3 || hero.idle < (hero.fidgetWait === undefined ? 4 : hero.fidgetWait))) R.odd.push(i + ': a fidget too soon or moving');
    if (hero.pushing && !(hero.pushing.top - hero.z >= 18)) R.odd.push(i + ': pushing at a low face');
    if ((hero.pushing ? 1 : 0) + (hero.teetering ? 1 : 0) + (hero.fidget ? 1 : 0) > 1) R.odd.push(i + ': two reactions that can not go together');
    const n = (rs.push ? 1 : 0) + (rs.teeter ? 1 : 0) + (rs.pant ? 1 : 0) + (rs.balance ? 1 : 0) + (rs.sit ? 1 : 0) + (rs.flail ? 1 : 0); if (n > 1) R.odd.push(i + ': two poses at once');
    const J = rig.J; for (const k in J) { const q = J[k]; if (q && q.some(v => !Number.isFinite(v))) R.nan++; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.idle, hero.falling].every(Number.isFinite)) R.bad++;
    R.path.push(hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.onGround ? 1 : 0, hero.stamina || 0);
    if (each) each(i, hero, rs, R);
  }
  return R;
}
const never = (R, ...ks) => ks.every(k => !R.seen[k]);
const clean = (...Rs) => Rs.every(R => !R.nan && !R.bad && !R.odd.length);
const runAt = (dx, dy, from = 20, to = 1e9) => i => ({ move: i >= from && i < to ? [dx, dy] : [0, 0] });

console.log('1. off by default');
{
  const off = sim({ rows: WALL, o: { lively: false }, go: runAt(1, 0), steps: 600 }), h = off.hero;
  check('a body without lively shows nothing', never(off, 'push', 'teeter', 'balance', 'pant', 'flail') && !h.pushing && !h.teetering && !h.balancing && !h.panting && !h.fidget && h.idle === 0 && h.falling === 0);
  check('its rig state has none of the reactions', !KEYS.some(k => off.keys.has(k)), [...off.keys].join(' '));
  const plain = new E.Mover({ x: 0, y: 0 });
  check('lively is off unless asked for', plain.lively === false && plain.pushing === null && plain.teetering === null && plain.fidget === null);
  const idle = sim({ o: { lively: false }, steps: 120 * 30 });
  check('left alone for half a minute it only stands', never(idle, 'glance', 'stretch', 'tap', 'sit', 'doze') && !KEYS.some(k => idle.keys.has(k)));
}

console.log('2. push');
{
  const P = sim({ rows: WALL, go: runAt(1, 0, 20, 400), steps: 520, each: (i, h, rs, R) => { if (h.pushing && !R.face) { R.face = h.pushing; R.rs = rs; R.at = [h.x, h.y]; } if (i === 460) R.after = !!h.pushing; } });
  const F = P.face || {};
  check('run head-on at a tall wall, it pushes', P.seen.push > 200 && near(P.at[0], 107, .6), `${P.seen.push || 0} steps, from step ${P.first.push}, at x ${P.at ? f1(P.at[0]) : '-'}`);
  check('pushing is the face it pushes at: the wall\'s near side, facing into it', near(F.x, 112, .1) && near(F.nx, -1, .01) && near(F.facing, 0, .01) && F.top === 100, `x ${f1(F.x)}, normal ${F.nx},${F.ny}, top ${F.top}`);
  check('the rig leans in with its hands on the wall, facing it', P.rs && P.rs.push >= 3 && P.rs.push <= 9 && P.rs.facing === F.facing && P.keys.has('push'), P.rs ? `push ${f1(P.rs.push)}` : 'no rig state');
  check('it starts a moment after it meets the wall, and ends when the stick lets go', P.first.push > 100 && P.last.push < 402 && P.after === false, `steps ${P.first.push} to ${P.last.push}`);
  const slant = sim({ rows: WALL, go: runAt(.7, .7), steps: 400 });
  check('at a slant it slides along the wall and does not push', never(slant, 'push') && slant.hero.y > 60, `y ${f1(slant.hero.y)}`);
  const low = sim({ rows: LOW, go: runAt(.5, 0), steps: 500 });
  check('a block low enough to step or vault over is nothing to push at', never(low, 'push'), `x ${f1(low.hero.x)}`);
  const edge = sim({ go: runAt(-1, 0), steps: 400 });
  check('the map\'s edge is nothing to push at', never(edge, 'push') && edge.hero.x < 8, `x ${f1(edge.hero.x)}`);
  const sneak = sim({ rows: WALL, go: i => ({ move: i >= 20 ? [1, 0] : [0, 0], crouch: true }), steps: 700 });
  check('sneaking up to the wall, it does not push', never(sneak, 'push') && sneak.hero.x > 106, `x ${f1(sneak.hero.x)}`);
  const no = sim({ rows: WALL, o: { lively: { push: false } }, go: runAt(1, 0), steps: 500 });
  check('{ push: false } leaves it out', never(no, 'push') && !no.keys.has('push'));
  check('nothing odd in any of it', clean(P, slant, low, edge, sneak, no), [P, slant, low, edge, sneak, no].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('3. teeter');
{
  const up = { x: 80, y: 40, z: 36 }, stopAt = x => (i, h) => ({ move: i >= 20 && h.x < x ? [1, 0] : [0, 0] });
  const T = sim({ rows: ROOF, o: up, go: stopAt(109.5), steps: 500, each: (i, h, rs, R) => { if (h.teetering && !R.t) { R.t = h.teetering.slice(); R.rs = rs; R.x = h.x; } } });
  check('stopped at the very edge of a drop, it teeters', T.seen.teeter > 200 && T.hero.z === 36 && T.hero.onGround && T.x > 110.5, `${T.seen.teeter || 0} steps, at x ${f1(T.x || 0)} (the edge is at 112)`);
  check('teetering is the way to the drop', !!T.t && near(T.t[0], 1, .05) && near(T.t[1], 0, .05), T.t ? T.t.map(f1).join(',') : 'none');
  check('the rig sways out over it, the way it faces', T.rs && T.rs.teeter === 1 && T.keys.has('teeter'));
  const back = sim({ rows: ROOF, o: Object.assign({ facing: Math.PI }, up), go: (i, h) => ({ move: i >= 20 && i < 26 ? [-1, 0] : [0, 0] }), steps: 10 });
  const B = sim({ rows: ROOF, o: { x: 113.5, y: 40, z: 36, facing: Math.PI }, steps: 200, each: (i, h, rs, R) => { if (rs.teeter) R.side = rs.teeter; } });
  check('with its back to the drop, it sways backward', B.seen.teeter > 100 && B.side === -1 && back.hero.onGround, `side ${B.side}`);
  const in3 = sim({ rows: ROOF, o: up, go: stopAt(104), steps: 500 });
  check('a step back from the edge, it only stands', never(in3, 'teeter') && in3.hero.x < 110, `x ${f1(in3.hero.x)}`);
  const walk = sim({ rows: ROOF, o: up, go: runAt(.5, 0), steps: 200, each: (i, h, rs, R) => { if (h.onGround && h.z === 36 && h.teetering) R.walking = true; } });
  check('walking off the edge, it does not teeter on the way', !walk.walking && walk.hero.z < 36);
  const step = sim({ rows: STEP, o: { x: 80, y: 40, z: 6 }, go: stopAt(109.5), steps: 400 });
  check('a step down is not a drop', never(step, 'teeter') && step.hero.z === 6, `x ${f1(step.hero.x)}`);
  const deep = sim({ rows: ROOF, o: Object.assign({ dropMin: 40 }, up), go: stopAt(109.5), steps: 400 });
  check('dropMin says how deep a drop is an edge', never(deep, 'teeter'));
  // a solid raised off the floor, as a lift up its shaft: what it stands on is the solid's top, not the floor far below
  // (heightAt counts a solid only from what reaches it; the drop is read on groundAt, what a body would stand on)
  const lift = map => map.moveSolid(map.solid('crate', 120, 40, 0), 120, 40, 40);   // (a crate 15 by 15, 14 high, its foot at 40: its top 54)
  const mid = sim({ rows: FLAT, make: lift, o: { x: 120, y: 40, z: 54 }, steps: 300 });
  check('standing in the middle of a raised solid, it does not teeter', never(mid, 'teeter') && mid.hero.onGround && mid.hero.z === 54, `z ${f1(mid.hero.z)}, ${mid.seen.teeter || 0} steps teetering`);
  const rim = sim({ rows: FLAT, make: lift, o: { x: 127, y: 40, z: 54 }, steps: 300 });
  check('at the raised solid\'s edge, it teeters', rim.seen.teeter > 200 && rim.hero.z === 54, `${rim.seen.teeter || 0} steps, z ${f1(rim.hero.z)}`);
  const corner = sim({ rows: ROOF, o: { x: 111.5, y: 63.5, z: 36 }, steps: 120, each: (i, h, rs, R) => { if (h.teetering) R.t = h.teetering.slice(); } });
  check('at a corner it is the way out over both drops', !!corner.t && corner.t[0] > .5 && corner.t[1] > .5, corner.t ? corner.t.map(f1).join(',') : 'none');
  const no = sim({ rows: ROOF, o: Object.assign({ lively: { teeter: false } }, up), go: stopAt(109.5), steps: 400 });
  check('{ teeter: false } leaves it out', never(no, 'teeter') && !no.keys.has('teeter'));
  check('nothing odd in any of it', clean(T, B, in3, walk, step, deep, corner, no), [T, B, in3, walk, step, deep, corner, no].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('4. balance');
{
  const on = { x: 44, y: 40, z: 36 };
  const B = sim({ rows: BEAM, o: on, go: runAt(.5, 0, 20, 330), steps: 420, each: (i, h, rs, R) => { if (i === 400) R.still = h.balancing; if (h.balancing && rs.balance) R.rsOk = true; } });
  check('along a top one cell wide, it holds its arms out', B.seen.balance > 250 && B.hero.z === 36 && B.rsOk === true, `${B.seen.balance || 0} steps, from step ${B.first.balance}`);
  check('standing still on it, it lets them down', B.still === false && B.last.balance < 345, `last at step ${B.last.balance}`);
  const run = sim({ rows: BEAM, o: on, go: runAt(1, 0), steps: 200, each: (i, h, rs, R) => { if (h.z === 36 && h.onGround && i > 60 && !h.balancing) R.gap = true; } });
  check('at a run too', run.seen.balance > 100 && !run.gap);
  const y = sim({ rows: BEAMY, o: { x: 56, y: 12, z: 36 }, go: runAt(0, .5, 20, 190), steps: 220 });
  check('a beam that runs the other way is one too', y.seen.balance > 150 && y.hero.z === 36, `${y.seen.balance || 0} steps`);
  const wide = sim({ rows: ROOF, o: { x: 44, y: 40, z: 36 }, go: runAt(.5, 0, 20, 150), steps: 190 });
  check('on a wide top it walks as ever', never(wide, 'balance') && wide.hero.z === 36, `x ${f1(wide.hero.x)}`);
  const side = sim({ rows: ROOF, o: { x: 44, y: 61, z: 36 }, go: runAt(.5, 0, 20, 150), steps: 190 });
  check('and along the edge of one: a drop on one side is no beam', never(side, 'balance') && side.hero.z === 36 && near(side.hero.y, 61, .01));
  const floor = sim({ go: runAt(.5, 0), steps: 300 });
  check('and on the floor', never(floor, 'balance'));
  const no = sim({ rows: BEAM, o: Object.assign({ lively: { balance: false } }, on), go: runAt(.5, 0, 20, 330), steps: 400 });
  check('{ balance: false } leaves it out', never(no, 'balance') && !no.keys.has('balance'));
  check('nothing odd in any of it', clean(B, run, y, wide, side, floor, no), [B, run, y, wide, side, floor, no].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('5. tired');
{
  const sprint = to => i => ({ move: i >= 20 && i < to ? [1, 0] : [0, 0], sprint: i < to }), low = { staminaMax: 100, stamina: 5 };   // (nearly out of breath to start)
  const T = sim({ o: low, go: sprint(1e9), steps: 500, each: (i, h, rs, R) => { if (h.exhausted && R.out === undefined) R.out = i; } });
  check('it runs out of stamina, and running on it does not stop to pant', T.out > 0 && never(T, 'pant'), `out at step ${T.out}`);
  const P = sim({ o: low, go: sprint(230), steps: 760, each: (i, h, rs, R) => { if (h.panting) { R.lo = Math.min(R.lo === undefined ? 1e9 : R.lo, h.stamina); R.hi = Math.max(R.hi || 0, h.stamina); if (rs.pant) R.rsOk = true; } if (h.exhausted && R.out === undefined) R.out = i; if (i === 759) R.end = [h.panting, h.stamina]; } });
  check('where it stops, out of breath, it stands panting', P.out < 230 && P.seen.pant > 80 && P.first.pant >= 230 && P.first.pant < 250 && P.rsOk === true, `out at step ${P.out}, ${P.seen.pant || 0} steps panting from step ${P.first.pant}`);
  check('until most of its breath is back', P.hi >= 59 && P.hi < 60 && P.end[0] === false && P.end[1] === 100, `panting from ${f1(P.lo)} to ${f1(P.hi)} of 100`);
  const S = sim({ o: low, go: i => ({ move: i >= 20 && i < 230 ? [1, 0] : i < 300 ? [.4, 0] : [0, 0], sprint: i < 230 }), steps: 500, each: (i, h, rs, R) => { if (h.panting && i < 300) R.early = true; } });
  check('walking on it does not, and it does once it stands', !S.early && S.first.pant >= 300 && S.first.pant < 320 && S.seen.pant > 20, `from step ${S.first.pant}`);
  const rested = sim({ o: { staminaMax: 100 }, go: i => ({ move: i >= 20 && i < 320 ? [1, 0] : [0, 0], sprint: i < 320 }), steps: 500 });
  check('a sprint that leaves it breath is nothing to pant about', never(rested, 'pant') && !rested.hero.exhausted && rested.hero.stamina === 100);
  const none = sim({ go: sprint(400), steps: 600 });
  check('a body with no stamina never pants', never(none, 'pant'));
  const no = sim({ o: Object.assign({ lively: { tired: false } }, low), go: sprint(230), steps: 640 });
  check('{ tired: false } leaves it out', never(no, 'pant') && !no.keys.has('pant'));
  check('nothing odd in any of it', clean(T, P, S, rested, none, no), [T, P, S, rested, none, no].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('6. fidget');
{
  const F = sim({ steps: 120 * 40 });
  check('left alone it glances round, stretches, taps a foot, sits down and dozes off', F.fid.map(s => s.split('@')[0]).join(' ') === 'glance stretch tap sit doze', F.fid.join(' '));
  check('the first after four seconds, sitting after 21, dozing after 34', near(F.first.glance * DT, 4, .05) && near(F.first.sit * DT, 21, .05) && near(F.first.doze * DT, 34, .05), `${f1(F.first.glance * DT)}, ${f1(F.first.sit * DT)}, ${f1(F.first.doze * DT)} s`);
  check('the rig looks round, stretches, taps, sits and dozes', ['spin', 'stretch', 'tap', 'sit', 'doze'].every(k => F.keys.has(k)), [...F.keys].filter(k => KEYS.includes(k)).join(' '));
  const wallAhead = sim({ rows: WALL, o: { x: 105, y: 40 }, steps: 120 * 40 });
  check('with a wall right ahead there is no room to sit: it goes on fidgeting', never(wallAhead, 'sit', 'doze') && wallAhead.seen.glance > 300 && wallAhead.fid.length >= 6, wallAhead.fid.slice(0, 7).join(' '));
  const lip = sim({ rows: ROOF, o: { x: 104, y: 40, z: 36 }, steps: 120 * 40 });
  check('nor with a drop right ahead', never(lip, 'sit', 'doze') && lip.seen.tap > 300);
  const woke = sim({ steps: 120 * 30, go: i => ({ move: i === 3000 ? [1, 0] : [0, 0] }), each: (i, h, rs, R) => { if (i === 2999) R.before = h.fidget; if (i === 3000) R.at = [h.fidget, h.idle]; if (i === 3000 + 120 * 3) R.later = h.fidget; if (i === 3000 + 120 * 4 + 30) R.again = h.fidget; } });
  check('any input wakes it, and the wait starts over', woke.before === 'sit' && woke.at[0] === null && woke.at[1] === 0 && woke.later === null && woke.again === 'glance', `${woke.before} -> ${woke.at[0]} -> ${woke.later} -> ${woke.again}`);
  const press = sim({ steps: 120 * 6, go: i => ({ move: [0, 0], sprint: i === 600 }), each: (i, h, rs, R) => { if (i === 599) R.before = h.fidget; if (i === 600) R.at = h.fidget; } });
  check('a button held wakes it too', press.before === 'glance' && press.at === null, `${press.before} -> ${press.at}`);
  const atk = new E.Attack('slash'), hit = sim({ steps: 120 * 23, extra: i => (i === 2700 ? { attack: { spec: atk.spec, phase: 'wind', u: 0 } } : undefined), each: (i, h, rs, R) => { if (i === 2699) R.before = h.fidget; if (i === 2700) R.at = [h.fidget, h.idle, !!rs.sit, !!rs.attack]; } });
  check('an attack of the game\'s wakes it, and the rig is not told to sit through it', hit.before === 'sit' && hit.at[0] === null && hit.at[1] === 0 && hit.at[2] === false && hit.at[3] === true, JSON.stringify(hit.at));
  const cheer = sim({ steps: 120 * 6, extra: i => (i === 600 ? { pose: 'cheer' } : undefined), each: (i, h, rs, R) => { if (i === 599) R.before = h.fidget; if (i === 600) R.at = [h.fidget, rs.spin, rs.pose]; } });
  check('so does a pose of the game\'s', cheer.before === 'glance' && cheer.at[0] === null && cheer.at[1] === undefined && cheer.at[2] === 'cheer', JSON.stringify(cheer.at));
  const soon = sim({ o: { fidgetWait: 1 }, steps: 120 * 3 });
  check('fidgetWait is the wait before the first', near(soon.first.glance * DT, 1, .05), `${f1((soon.first.glance || 0) * DT)} s`);
  const sneak = sim({ steps: 120 * 12, go: () => ({ move: [0, 0], crouch: true }) });
  check('sneaking, it keeps still', never(sneak, 'glance', 'stretch', 'tap') && sneak.hero.idle === 0);
  const no = sim({ o: { lively: { fidget: false } }, steps: 120 * 30 });
  check('{ fidget: false } leaves it out', never(no, 'glance', 'stretch', 'tap', 'sit', 'doze') && !no.keys.has('sit') && no.hero.idle > 29);
  check('nothing odd in any of it', clean(F, wallAhead, lip, woke, press, hit, cheer, soon, sneak, no), [F, wallAhead, lip, woke, press, hit, cheer, soon, sneak, no].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('7. fall');
{
  const top = { x: 76, y: 40, z: 220 };
  const F = sim({ rows: TOWER, o: top, go: runAt(1, 0), steps: 300, each: (i, h, rs, R) => { if (rs.flail) { R.fl = Math.max(R.fl || 0, rs.flail); if (R.z === undefined) R.z = h.z; } if (h.falling > 0) R.t = Math.max(R.t || 0, h.falling); if (h.onGround && h.z === 0 && R.down === undefined) { R.down = i; R.after = h.falling; } } });
  check('a long fall flails from half a second on', F.seen.flail > 30 && F.fl > .9 && F.keys.has('flail') && F.t > .75 && F.first.flail * DT > .5, `${F.seen.flail || 0} steps, ${f1(F.t || 0)} s falling, from z ${f1(F.z || 0)}`);
  check('falling is back to 0 the step it lands', F.down > 0 && F.after === 0 && F.last.flail < F.down, `landed at step ${F.down}`);
  const J = sim({ go: i => ({ move: [1, 0], jumpPressed: i === 30 || i === 200 }), steps: 400, each: (i, h, rs, R) => { R.t = Math.max(R.t || 0, h.falling); } });
  check('a jump never does', never(J, 'flail') && J.t > .1 && J.t < .5 && !J.keys.has('flail'), `${f1(J.t)} s at most`);
  const hop = sim({ rows: ROOF, o: { x: 80, y: 40, z: 36 }, go: runAt(1, 0), steps: 300 });
  check('nor a walk off a roof', never(hop, 'flail') && hop.hero.z === 0);
  const no = sim({ rows: TOWER, o: Object.assign({ lively: { fall: false } }, top), go: runAt(1, 0), steps: 300 });
  check('{ fall: false } leaves it out', never(no, 'flail') && !no.keys.has('flail') && no.hero.falling === 0);
  check('nothing odd in any of it', clean(F, J, hop, no), [F, J, hop, no].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('8. none of them while it is busy');
{
  const crate = () => new E.Body({ x: 54, y: 40, z: 0, r: 5, h: 10 });
  const c1 = crate(), carry = sim({ rows: WALL, o: { grab: true }, things: [c1], go: (i, h) => { if (i === 5) h.take(c1); return { move: i >= 90 ? [1, 0] : [0, 0] }; }, steps: 700 });
  check('with its hands full it pushes at nothing, and the rig carries', carry.hero.holding === c1 && never(carry, 'push') && carry.keys.has('hold') && !carry.keys.has('push'), `x ${f1(carry.hero.x)}`);
  const c2 = crate(), idle = sim({ o: { grab: true }, things: [c2], go: (i, h) => { if (i === 5) h.take(c2); }, steps: 120 * 12 });
  check('nor does it fidget, however long it stands', idle.hero.holding === c2 && never(idle, 'glance', 'stretch', 'tap') && idle.hero.idle === 0);
  const c3 = new E.Body({ x: 94, y: 40, z: 36, r: 5, h: 10 }), lip = sim({ rows: ROOF, o: { x: 80, y: 40, z: 36, grab: true }, things: [c3], go: (i, h) => { if (i === 5) h.take(c3); return { move: i >= 90 && h.x < 109.5 ? [1, 0] : [0, 0] }; }, steps: 600 });
  check('nor teeter at an edge', lip.hero.holding === c3 && lip.hero.x > 110.5 && never(lip, 'teeter'), `x ${f1(lip.hero.x)}`);
  const dive = sim({ rows: TOWER, o: { x: 76, y: 40, z: 220, acrobatics: true }, go: (i, h) => { if (i === 60) h.dive(); return { move: [1, 0] }; }, steps: 200, each: (i, h, rs, R) => { if (h.trick === 'dive') R.dived = (R.dived || 0) + 1; if (h.trick && (h.falling > 0 || rs.flail)) R.both = true; } });
  check('a dive off a tower is a dive all the way down, not a flail', dive.dived > 60 && !dive.both, `${dive.dived || 0} steps diving`);
  const hold = sim({ rows: WALL, o: { climbAny: true }, go: i => ({ move: i < 150 ? [1, 0] : [0, 0], jumpPressed: i === 150 }), steps: 120 * 8, each: (i, h, rs, R) => { if (h.wall) R.held = (R.held || 0) + 1; } });
  check('holding a wall it does not push, fidget or fall', hold.held > 700 && hold.last.push < 152 && never(hold, 'glance', 'stretch', 'flail') && hold.hero.falling === 0, `${hold.held || 0} steps on the wall`);
  const glide = sim({ rows: TOWER, o: { x: 76, y: 40, z: 220, glide: true }, go: i => ({ move: [1, 0], jumpPressed: i === 70 }), steps: 400, each: (i, h, rs, R) => { if (h.gliding) R.gl = (R.gl || 0) + 1; if (h.gliding && (h.falling > 0 || rs.flail)) R.both = true; } });
  check('gliding down is not falling', glide.gl > 200 && !glide.both && never(glide, 'flail'), `${glide.gl || 0} steps gliding`);
  const roll = sim({ rows: WALL, go: (i, h) => { if (i === 150) h.dodge([-1, 0]); return { move: i >= 20 ? [1, 0] : [0, 0] }; }, steps: 300, each: (i, h, rs, R) => { if (h.action && h.pushing) R.both = true; if (h.action) R.rolled = true; } });
  check('a dodge away from the wall ends the push', roll.rolled === true && !roll.both && roll.seen.push > 10);
  check('nothing odd in any of it', clean(carry, idle, lip, dive, hold, glide, roll), [carry, idle, lip, dive, hold, glide, roll].map(r => r.odd[0]).filter(Boolean)[0]);
}

console.log('9. the figure');
{
  const pose = (st, n = 240) => { const rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }); for (let i = 0; i < n; i++) rig.update(DT, Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }, st)); return rig.J; };
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const stand = pose({}), stand4 = pose({}, 480), pant = pose({ pant: true }), bal = pose({ balance: true }), walk = pose({ balance: true, vx: 40 }), push = pose({ push: 5, run: .4 });
  check('out of breath it is bent over: its head forward of its feet and lower', pant.head[0] - stand.head[0] > 4 && stand.head[2] - pant.head[2] > 3 && pant.shC[0] > 2, `head ${pant.head.map(f1).join(',')} (standing ${stand.head.map(f1).join(',')})`);
  check('its hands at its knees, its feet where they stood', d(pant.handL, pant.kneeL) < 3 && d(pant.handR, pant.kneeR) < 3 && d(pant.footL, stand.footL) < .01 && d(pant.footR, stand.footR) < .01, `hand to knee ${f1(d(pant.handL, pant.kneeL))} and ${f1(d(pant.handR, pant.kneeR))}`);
  check('on a beam its arms are out wide, at about its shoulders\' height', bal.handR[1] - bal.handL[1] > 24 && Math.abs((bal.handL[2] + bal.handR[2]) / 2 - bal.shC[2]) < 3 && d(bal.head, stand.head) < .01, `hands ${f1(bal.handR[1] - bal.handL[1])} apart, ${f1((bal.handL[2] + bal.handR[2]) / 2)} up (shoulders ${f1(bal.shC[2])})`);
  let lo = 1e9, hi = -1e9; { const rig = new E.Humanoid({ build: 'heroic', seed: 7 }); for (let i = 0; i < 600; i++) { rig.update(DT, { x: 0, y: 0, z: 0, vx: 40, vy: 0, vz: 0, facing: 0, balance: true }); if (i > 120) { const t = rig.J.handL[2] - rig.J.handR[2]; lo = Math.min(lo, t); hi = Math.max(hi, t); } } }
  check('they tip one way and the other as it goes', lo < -2 && hi > 2, `left hand over right by ${f1(lo)} to ${f1(hi)}`);
  check('its legs walk on under them', d(walk.footL, bal.footL) > 1 || d(walk.kneeL, bal.kneeL) > .5);
  check('pushing, its hands are out ahead of its shoulders', push.handL[0] - push.shC[0] > 5 && push.handR[0] - push.shC[0] > 5);
  const all = [stand, pant, bal, walk, push, pose({ pant: true, balance: true, vx: 20 }), pose({ teeter: -1 }), pose({ pant: true }, 3)];
  check('every joint a number in every one', all.every(J => Object.keys(J).every(k => J[k].every(Number.isFinite))));
  const back = (() => { const rig = new E.Humanoid({ build: 'heroic', seed: 7 }); for (let i = 0; i < 240; i++) rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, pant: true }); for (let i = 0; i < 240; i++) rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }); return rig.J; })();
  check('its breath back, it stands as it stood', d(back.head, stand4.head) < .05 && d(back.handL, stand4.handL) < .05 && d(back.kneeR, stand4.kneeR) < .05, `head off by ${d(back.head, stand4.head).toFixed(3)}`);
}

// a plateau 36 high in two halves, a gap between them that two beams cross; a hole, walls and a tower on it, deep water in it; the floor round it
const ROWS = [row('c'.repeat(32)), ...[
  ['cccccccccccc', '....', 'ccccccTTcccccccc'], ['cccc.ccccccc', 'cccc', 'ccccccccccc.cccc'], ['cccc.ccccccc', '....', 'cccccccc..dd.ccc'],
  ['ccccccccTccc', '....', 'cccccccc..dd.ccc'], ['ccccccccTccc', 'cccc', 'ccc~~ccc.....ccc'], ['cccccccccccc', '....', 'ccc~~ccccccccccc']].map(p => row(p.join(''))),
  blank, row('..@.....aa....bb.......#........'), blank];
const rnd = seed => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const UP = { x: 40, y: 40, z: 36 }, TOP = { x: 432, y: 64, z: 220 }, BM = { x: 200, y: 40, z: 36 };   // on the plateau; on the tower; on a beam
const SHORT = { staminaMax: 60, staminaRegen: 10, tire: { climb: 9, climbJump: 14, glide: 6, sprint: 40 } };   // short of breath: a second and a half of sprinting, six to get it back
/** a random run: runs and walks held a while, rests (a moment, some seconds, now and then long enough to sit), jumps,
 *  dives, sneaking, and with hands takes and throws. The same seed and options ask the same of the body at every step,
 *  whatever lively is */
function wander(seed, o, steps = 14000) {
  const r = rnd(seed), things = o.grab ? [new E.Body({ x: 56, y: 24, z: 36, r: 5, h: 10 }), new E.Body({ x: 200, y: 136, r: 5, h: 10 })] : [];
  let hold = 0, rest = 0, c = { move: [0, 0] };
  return sim({ rows: ROWS, o, things, steps, go: (i, h, R) => {
    if (h.inHazard) h.respawn();
    for (const t of things) if (t.inHazard || (!t.heldBy && t.z <= 2 && R.map.floorAt(t.x, t.y) === 'water')) { t.x = 40; t.y = 136; t.z = 0; t.vx = t.vy = t.vz = 0; t.thrown = null; }   // (the game fishes a thing out of the water)
    if (rest > 0) { rest--; return { move: [0, 0] }; }
    if (hold-- <= 0) {
      const a = Math.floor(r() * 8) * Math.PI / 4, m = r(), n = r();
      hold = 6 + Math.floor(r() * 110);
      if (m < .16) { rest = n < .03 ? 120 * 24 : n < .3 ? 120 * 6 : 20 + Math.floor(n * 120); c = { move: [0, 0] }; return c; }
      c = { move: m < .4 ? [Math.round(Math.cos(a)) * .5, Math.round(Math.sin(a)) * .5] : [Math.round(Math.cos(a)), Math.round(Math.sin(a))], sprint: n < .45, crouch: m > .96 };
    }
    const j = r(), dv = r(), k = r(), q = r();
    c.jumpPressed = j < .012; c.divePressed = dv < .004;
    if (things.length) { if (k < .02 && !h.holding) { for (const t of things) if (h.take(t, 40)) break; } else if (k < .024 && h.holding) h.toss(q < .5 ? {} : { dir: q * 12.5664 }); else if (k < .027 && h.holding) h.putDown(); }
    return c;
  } });
}
const shown = Rs => { const t = {}; for (const R of Rs) for (const k in R.seen) t[k] = (t[k] || 0) + R.seen[k]; return t; };

console.log('10. the reactions move nothing');
{
  const sets = [[3, BM], [5, Object.assign({ acrobatics: true }, UP)], [9, Object.assign({ climbAny: true, glide: true }, SHORT, TOP)], [13, Object.assign({ grab: true }, UP)], [17, Object.assign({ acrobatics: true, grab: true, climbAny: true }, SHORT)]];
  const ons = [];
  for (const [seed, o] of sets) {
    const on = wander(seed, Object.assign({ lively: true }, o), 9000), off = wander(seed, Object.assign({ lively: false }, o), 9000); ons.push(on);
    let at = -1; for (let i = 0; i < on.path.length; i++) if (on.path[i] !== off.path[i]) { at = Math.floor(i / 9); break; }
    const n = Object.values(on.seen).reduce((a, b) => a + b, 0), what = Object.keys(o).filter(k => !['x', 'y', 'z', 'staminaRegen', 'tire'].includes(k)).join(', ').replace('staminaMax', 'stamina');
    check(`the same run step for step with lively and without (${what || 'a plain body'})`, at < 0 && on.path.length === off.path.length && on.acts.join() === off.acts.join() && n > 0 && !Object.keys(off.seen).length, at < 0 ? `${n} steps of reactions shown` : `they part at step ${at}`);
  }
  const t = shown(ons);
  check('with reactions of every kind shown along the way', ['push', 'teeter', 'balance', 'pant', 'glance'].every(k => t[k] > 0), Object.keys(t).map(k => `${k} ${t[k]}`).join(', '));
}

console.log('11. random input');
{
  const sets = [[11, UP], [23, Object.assign({ acrobatics: true }, BM)], [37, Object.assign({ climbAny: true, glide: true }, SHORT, TOP)], [41, Object.assign({ grab: true }, SHORT, UP)], [53, Object.assign({ acrobatics: true, climbAny: true, glide: true, grab: true, staminaMax: 50 }, UP)], [67, Object.assign({ fidgetWait: .5 }, SHORT, TOP)], [71, {}], [83, Object.assign({ climbAny: true }, SHORT, BM)]];
  const runs = sets.map(([s, o]) => wander(s, Object.assign({ lively: true }, o))), again = wander(11, Object.assign({ lively: true }, UP)), t = shown(runs);
  check('no number that is not one', runs.every(R => !R.bad && !R.nan), runs.map(R => R.bad + R.nan).join(' '));
  check('what it shows always fits where it is', runs.every(R => !R.odd.length), runs.map(R => R.odd[0]).filter(Boolean)[0]);
  check('it pushed, teetered, balanced, panted, fidgeted, sat and flailed along the way', ['push', 'teeter', 'balance', 'pant', 'glance', 'stretch', 'tap', 'sit', 'flail'].every(k => t[k] > 0), ['push', 'teeter', 'balance', 'pant', 'glance', 'stretch', 'tap', 'sit', 'doze', 'flail'].map(k => `${k} ${t[k] || 0}`).join(', '));
  check('the same seed gives the same run', runs[0].path.length === again.path.length && runs[0].path.every((v, i) => v === again.path[i]) && runs[0].fid.join() === again.fid.join());
  check('no warning in any of it', !warns.length, warns[0]);
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ${problems.join('\n  ')}` : "\nok: the Mover's reactions pass");
process.exit(problems.length ? 1 : 0);
