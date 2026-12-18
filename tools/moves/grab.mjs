// The grab suite (engine/my-3d2dge.js, section 16c: E.Platformer's grab, and the Humanoid's poses for it): picking a
// thing up, carrying it, throwing it and setting it down, each scripted on a body with no browser, at the engine's own
// 120 steps a second. The things are plain boxes a game would move itself (here: gravity and the level's own move).
//   1. off by default: a body without grab takes nothing; one with it that never takes moves exactly as a plain one
//   2. take: in reach, on the ground, hands free; not out of reach, in the air, stunned, twice, or under a low roof
//   3. carry: it stands still while it lifts; the thing ends over its head and rides there; it runs slower, and jumps
//   4. toss: ahead, straight up, at a speed of the game's own; not while it still lifts; the thing is solid again
//   5. putDown: ahead on the ground, behind when a wall is ahead, nowhere in the air; the down key does it too
//   6. letting go: a knock, water, a ladder, a ledge caught: the thing drops, and nothing holds it any more
//   7. hands full: no trick and no crouch while it holds, and no fidget
//   8. a body picked up: it does nothing in its holder's hands; thrown, it flies on its speed and crashes once
//   9. the figure: every joint a number, the hands on the thing, nothing under the ground
//  10. random input and random takes, throws and put downs with every move on: no error, and the books always balance
// Usage: node tools/moves/grab.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, T = 16, SEC = 120, f1 = v => (+v).toFixed(1);
const TYPES = { 1: { style: 'stone' }, 2: { kind: 'water' }, 3: { kind: 'rope' }, 4: { kind: 'bars' }, 5: { friction: .15 }, 9: { kind: 'slope', dir: -1 }, 10: { kind: 'oneway' }, 11: { kind: 'ladder' } };
const LEGEND = { '#': 1, w: 2, r: 3, b: 4, i: 5, '/': 9, '-': 10, H: 11, '@': 'hero' };
const HERO = { w: 10, h: 30, run: 100, jump: 300 }, SIZE = 1.25, W = 40;
const row = f => { const a = Array(W).fill(' '); f(a); return a.join(''); }, air = n => Array(n).fill(' '.repeat(W)), ground = '#'.repeat(W);
const FLAT = [...air(9), row(a => { a[3] = '@'; }), ground];
const WALL = [...Array(9).fill(row(a => { a[8] = '#'; })), row(a => { a[3] = '@'; a[8] = '#'; }), ground];   // a wall at column 8 (x = 128)
const ROOF = [...air(6), row(a => { for (let c = 4; c < 12; c++) a[c] = '#'; }), ...air(2), row(a => { a[3] = '@'; }), ground];   // a roof 48 over the ground from x = 64
const LOW = [...air(8), row(a => { for (let c = 4; c < 12; c++) a[c] = '#'; }), row(a => { a[3] = '@'; }), ground];   // a roof 32 over the ground from x = 64
const POOL = [...air(9), row(a => { a[3] = '@'; }), '#'.repeat(8) + 'w'.repeat(10) + '#'.repeat(W - 18), '#'.repeat(8) + 'w'.repeat(10) + '#'.repeat(W - 18), '#'.repeat(8) + 'w'.repeat(10) + '#'.repeat(W - 18), ground];
const LADDER = [...air(4), ...Array(5).fill(row(a => { a[8] = 'H'; })), row(a => { a[8] = 'H'; a[3] = '@'; }), ground];
const STEP = [...air(5), row(a => { for (let c = 9; c < W; c++) a[c] = '#'; }), ...Array(3).fill(row(a => { for (let c = 9; c < W; c++) a[c] = '#'; })), row(a => { a[3] = '@'; for (let c = 9; c < W; c++) a[c] = '#'; }), ground];   // a ledge 5 tiles up at x = 144
const box = (x, o) => Object.assign({ x, z: T, w: 12, h: 12, vx: 0, vz: 0 }, o);

/** run a script: go(i, hero, things) is step i's intent (and where the script takes and throws), each(i, hero, things,
 *  rs, rig) looks at the step. things: boxes, or bodies with their own update */
function run({ rows = FLAT, o = {}, things = [box(80)], go = () => ({}), steps, each, rigO }) {
  const map = new E.PlatformMap({ rows, legend: LEGEND, types: TYPES }), at = map.find('hero');
  const hero = new E.Platformer(Object.assign({ x: at.x, z: at.z, grab: true }, HERO, o)), rig = new E.Humanoid(Object.assign({ size: SIZE, build: 'heroic', hair: 'ponytail', cape: true }, rigO));
  const R = { hero, rig, map, things, nan: 0, low: 1e9, keys: {} };
  for (let i = 0; i < steps; i++) {
    hero.update(DT, map, go(i, hero, things) || {}, things.filter(t => t.solid !== false && !(t instanceof E.Platformer))); map.update(DT);
    for (const t of things) {
      if (t instanceof E.Platformer) t.update(DT, map, t.ctl || {});
      else if (!t.heldBy) { t.vz = Math.max(-520, t.vz - 900 * DT); if (t.onGround) t.vx *= Math.max(0, 1 - 10 * DT); map.move(t, DT, things.filter(s => s !== t && s.solid !== false && !(s instanceof E.Platformer))); }
    }
    const rs = hero.rigState(); rig.update(DT, rs);
    for (const k in rs) if (rs[k] && !(k in R.keys)) R.keys[k] = i;
    for (const k in rig.J) { const q = rig.J[k]; if (!q) continue; if (q.some(v => !Number.isFinite(v))) R.nan++; else if ((rs.hold || rs.toss) && k !== 'bladeDir') R.low = Math.min(R.low, q[2]); }
    if (each) each(i, hero, things, rs, rig, R);
  }
  return R;
}
// the usual opening: walk up to the first thing, take it at step 60, hold still until it is up (step 120)
const fetch = (i, h, th) => { if (i < 60) return { x: Math.abs(th[0].x - h.x) > 13 ? Math.sign(th[0].x - h.x) : 0 }; if (i === 60) h.take(th[0]); return i < 120 ? {} : null; };

console.log('1. off by default');
{
  const plain = run({ o: { grab: undefined }, steps: 2 * SEC, go: (i, h, th) => { if (i === 60) h._took = h.take(th[0]); return { x: i < 60 && Math.abs(th[0].x - h.x) > 13 ? 1 : 0 }; } });
  check('a body without grab takes nothing', plain.hero._took === false && !plain.hero.holding && !plain.things[0].heldBy && !('hold' in plain.keys));
  let rnd = 7; const rand = () => (rnd = (rnd * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const ALL = { crouch: true, ledge: true, wallCling: true, wallJump: true, dash: 240, acrobatics: true, lively: true, airJumps: 1 }, script = [];
  for (let i = 0, c = {}; i < 60 * SEC; i++) { if (i % 9 === 0) c = { x: [-1, 0, 1, 1][rand() * 4 | 0], jump: rand() < .4, up: rand() < .15, down: rand() < .15, dash: rand() < .05 }; script.push(Object.assign({ jumpPressed: c.jump && i % 9 === 0 }, c)); }
  let diff = null;
  for (const [name, rows] of [['flat', FLAT], ['a wall', WALL], ['a pool', POOL], ['a ladder', LADDER], ['a ledge', STEP]]) {
    const a = run({ rows, o: Object.assign({ grab: undefined }, ALL), things: [], steps: script.length, go: i => script[i] }).hero, b = run({ rows, o: Object.assign({}, ALL), things: [], steps: script.length, go: i => script[i] }).hero;
    if (a.x !== b.x || a.z !== b.z || a.vx !== b.vx || a.vz !== b.vz) diff = `${name}: ${a.x},${a.z} against ${b.x},${b.z}`;
  }
  check('with grab on and nothing taken it moves exactly as a plain body (5 maps, a minute each)', !diff, diff);
}

console.log('2. take');
{
  const tries = {};
  const t = (name, o, when = 60, expect = false) => { const R = run(Object.assign({ steps: when + 2 }, o, { go: (i, h, th) => { const c = o.go ? o.go(i, h, th) : {}; if (i === when) tries[name] = h.take(th[0]); return c; } })); return R; };
  let R = t('reach', { go: (i, h, th) => ({ x: Math.abs(th[0].x - h.x) > 13 ? 1 : 0 }) });
  check('in reach on the ground it takes hold', tries.reach === true && R.hero.holding === R.things[0] && R.things[0].heldBy === R.hero && R.hero.lifting === true);
  check('the thing is not solid while it is held', R.things[0].solid === false);
  R = t('behind', { things: [box(40)], go: () => ({ x: 0 }) }, 20);
  check('a thing behind it: it turns to it', tries.behind === true && R.hero.facing === -1, `facing ${R.hero.facing}`);
  t('far', { things: [box(140)] }); check('not out of reach', tries.far === false);
  t('air', { go: (i, h, th) => ({ x: Math.abs(th[0].x - h.x) > 13 ? 1 : 0, jump: i >= 50, jumpPressed: i === 50 }) }); check('not in the air', tries.air === false);
  t('stun', { go: (i, h, th) => { if (i === 58) h.knock(-1, 0, 0, .5); return { x: Math.abs(th[0].x - h.x) > 13 ? 1 : 0 }; } }); check('not while it is stunned', tries.stun === false);
  t('high', { things: [box(62, { z: T + 26 })], go: () => ({}) }, 2); check('not a thing over its head', tries.high === false);
  t('roof', { rows: LOW, things: [box(86)], go: (i, h, th) => ({ x: Math.abs(th[0].x - h.x) > 13 ? 1 : 0 }) }); check('not where there is no room over its head', tries.roof === false);
  R = run({ things: [box(80), box(96)], steps: 130, go: (i, h, th) => { const c = fetch(i, h, th); if (i === 125) tries.twice = h.take(th[1]); return c || {}; } });
  check('not a second thing while it holds one', tries.twice === false && R.hero.holding === R.things[0]);
  const other = new E.Platformer(Object.assign({ x: 100, z: T, grab: true }, HERO)); R = run({ things: [box(80)], steps: 64, go: (i, h, th) => { if (i === 0) { th[0].heldBy = other; } if (i === 60) tries.theirs = h.take(th[0]); return { x: i < 60 && Math.abs(th[0].x - h.x) > 13 ? 1 : 0 }; } });
  check('not a thing another body holds', tries.theirs === false);
  check('nor itself, nor nothing', R.hero.take(R.hero) === false && R.hero.take(null) === false);
}

console.log('3. carry');
{
  let moved = 0, liftEnd = -1, x0 = null, top = [], sp = 0, zMax = 0, over = 0;
  const R = run({ steps: 5 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: 1, jump: i > 400 && i < 430, jumpPressed: i === 400 }, each: (i, h, th) => {
    if (i === 60) x0 = h.x; if (i > 60 && h.lifting) moved = Math.max(moved, Math.abs(h.x - x0)); if (i > 60 && !h.lifting && liftEnd < 0) liftEnd = i;
    if (i > 130) { top.push(th[0].z - h.z); over = Math.max(over, Math.abs(th[0].x - h.x)); } if (i > 300 && i < 400) sp = Math.max(sp, Math.abs(h.vx)); zMax = Math.max(zMax, h.z);
  } });
  check('it stands still while it lifts', moved < .5 && liftEnd > 80 && liftEnd < 110, `moved ${f1(moved)}, lifted in ${liftEnd - 60} steps`);
  check('the thing ends over its head and rides there', Math.min(...top) > HERO.h && Math.max(...top) < HERO.h * 1.5 && over < 1.5, `${f1(Math.min(...top))}..${f1(Math.max(...top))} over its feet, ${f1(over)} off its middle`);
  check('it runs at holdSpeed (.8 of its run)', Math.abs(sp - 80) < 1, `top speed ${f1(sp)}`);
  check('and it still jumps', zMax > T + 30 && R.hero.holding === R.things[0], `rose ${f1(zMax - T)}`);
  const Rq = run({ o: { holdSpeed: .5, holdZ: 50 }, steps: 3 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: 1 } });
  check('holdSpeed and holdZ are the game\'s to set', Math.abs(Math.abs(Rq.hero.vx) - 50) < 1 && Math.abs(Rq.things[0].z - Rq.hero.z - 50) < .01, `speed ${f1(Rq.hero.vx)}, ${f1(Rq.things[0].z - Rq.hero.z)} up`);
  const Rr = run({ rows: ROOF, things: [box(40)], steps: 4 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: i < 300 ? 1 : 0 } });
  check('under a low roof it rides lower, never in the stone', Rr.hero.holding && Rr.hero.x > 70 && Rr.things[0].z + 12 <= T + 48 + .01, `thing top at ${f1(Rr.things[0].z + 12)}, the roof at ${T + 48}`);
}

console.log('4. toss');
{
  let early, thing, v, threw = [], solidAt = -1, keyAt = -1;
  let R = run({ steps: 4 * SEC, go: (i, h, th) => { if (i === 70) early = h.toss(); const c = fetch(i, h, th); if (c) return c; if (i === 200) { thing = h.toss(); v = [thing.vx, thing.vz]; } return { x: i < 200 ? 1 : 0 }; }, each: (i, h, th, rs) => { if (h.threw) threw.push(i); if (i > 200 && solidAt < 0 && th[0].solid !== false) solidAt = i; if (rs.toss && keyAt < 0) keyAt = i; } });
  check('not while it still lifts', early === null);
  check('ahead: the thing leaves at tossSpeed and a little up, thrown by the body', thing === R.things[0] && v[0] > 200 && v[1] > 100 && thing.thrown === R.hero && !thing.heldBy && !R.hero.holding, `speed ${v && v.map(f1)}`);
  check('threw is true for one step, and the rig throws', threw.length === 1 && threw[0] === 200 && keyAt === 200, `threw at ${threw}, the pose from ${keyAt}`);
  check('the thing is solid again once it is clear of the body', solidAt > 200 && solidAt < 215, `at step ${solidAt}`);
  check('it lands well ahead', R.things[0].x - R.hero.x > 80 && R.things[0].onGround, `${f1(R.things[0].x - R.hero.x)} ahead`);
  const still = run({ steps: 2 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 130) h._v = h.toss().vx; return {}; } }).hero._v;
  check('a running throw goes faster than a standing one', v[0] > still + 30, `${f1(v[0])} against ${f1(still)}`);
  let up; R = run({ steps: 3 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 140) { const t = h.toss(); up = [t.vx, t.vz]; } return { up: i < 140 }; } });
  check('with up held it goes straight up', Math.abs(up[0]) < 1 && up[1] > 300, `speed ${up.map(f1)}`);
  R = run({ steps: 2 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 130) { const t = h.toss({ up: true }); up = [t.vx, t.vz]; } if (i === 131) { h._again = h.toss(); } return {}; } });
  check('or with { up: true }; and with nothing in its hands it throws nothing', Math.abs(up[0]) < 1 && up[1] > 300 && R.hero._again === null);
  R = run({ steps: 2 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 130) { const t = h.toss({ vx: -33, vz: 7 }); up = [t.vx, t.vz]; } return {}; } });
  check('or at a speed of the game\'s own', up[0] === -33 && up[1] === 7);
  let caught = -1; R = run({ steps: 5 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 140) h.toss({ up: true }); if (i > 170 && !h.holding && th[0].vz < 0 && h.take(th[0])) caught = i; return {}; } });
  check('thrown up, it can be caught as it comes down', caught > 200 && R.hero.holding === R.things[0] && !R.things[0].thrown, `at step ${caught}`);
}

console.log('5. putDown');
{
  let got, R = run({ steps: 3 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 200) got = h.putDown(); return { x: i < 200 ? 1 : 0 }; } });
  const th = R.things[0], d = th.x - R.hero.x;
  check('on the ground it sets the thing down just ahead', got === th && !R.hero.holding && !th.heldBy && Math.abs(th.z - T) < .01 && d > 10 && d < 14 && th.solid !== false, `${f1(d)} ahead, at ${f1(th.z)}`);
  R = run({ rows: WALL, steps: 3 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 300) got = h.putDown(); return { x: i < 300 ? 1 : 0 }; } });
  check('behind it when a wall is ahead', got === R.things[0] && R.things[0].x < R.hero.x - 10 && R.hero.x > 118, `hero at ${f1(R.hero.x)}, the thing at ${f1(R.things[0].x)}`);
  R = run({ steps: 2 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 150) got = h.putDown(); return { jump: i >= 135, jumpPressed: i === 135 }; } });
  check('nowhere in the air', got === null && R.hero.holding === R.things[0]);
  const PIT = [...Array(9).fill(row(a => { a[2] = a[4] = '#'; })), row(a => { a[2] = a[4] = '#'; a[3] = '@'; }), ground];
  R = run({ rows: PIT, things: [box(56, { solid: false })], steps: 2 * SEC, go: (i, h, th) => { if (i === 30) h.take(th[0]); if (i === 100) got = h.putDown(); return {}; } });
  check('nor where there is no room on either side', got === null && R.hero.holding === R.things[0]);
  R = run({ things: [box(80), box(0)], steps: 3 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 150) { th[1].x = h.x + 12; th[1].z = T; got = h.putDown(); } return {}; } });
  check('behind it when another solid stands ahead', got === R.things[0] && R.things[0].x < R.hero.x - 10 && R.things[1].x > R.hero.x, `the thing at ${f1(R.things[0].x)}, the hero at ${f1(R.hero.x)}`);
  R = run({ things: [box(80), box(200, { w: 40, h: 16 })], steps: 5 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 470) got = h.putDown(); return { x: h.x < 196 ? 1 : 0, jump: h.x > 150 && h.x < 185, jumpPressed: h.x > 150 && h.x < 185 && h.onGround }; } });
  check('standing on a solid of the game\'s it sets the thing down on that', got === R.things[0] && R.hero.ground === R.things[1] && Math.abs(R.things[0].z - (T + 16)) < .5, `hero at ${f1(R.hero.x)}, ${f1(R.hero.z)}; the thing at ${f1(R.things[0].x)}, ${f1(R.things[0].z)}`);
  R = run({ steps: 3 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: i < 200 ? 1 : 0, down: i >= 200 && i < 204 } });
  check('the down key sets it down too', !R.hero.holding && Math.abs(R.things[0].z - T) < .01 && !R.hero.crouching);
  R = run({ o: { grab: { down: false } }, steps: 3 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: i < 200 ? 1 : 0, down: i >= 200 && i < 204 } });
  check('unless grab is { down: false }', R.hero.holding === R.things[0]);
}

console.log('6. letting go');
{
  let R = run({ steps: 3 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 200) h.knock(-1); return { x: i < 200 ? 1 : 0 }; } });
  check('a knock: the thing drops', !R.hero.holding && !R.things[0].heldBy && !R.things[0].thrown && R.things[0].onGround && R.things[0].solid !== false);
  R = run({ rows: POOL, things: [box(60)], steps: 6 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: 1 } });
  check('water: it swims, and lets go', R.hero.swimming && !R.hero.holding && !R.things[0].heldBy);
  R = run({ rows: LADDER, things: [box(70)], steps: 4 * SEC, go: (i, h, th) => fetch(i, h, th) || (Math.abs(h.x - 136) > 3 && !h.climbing ? { x: Math.sign(136 - h.x) } : { up: true }) });
  check('a ladder: it climbs, and lets go', R.hero.z > T + 20 && !R.hero.holding && !R.things[0].heldBy, `climbed to ${f1(R.hero.z)}`);
  let hung = false; R = run({ rows: STEP, o: { ledge: true, jump: 340 }, things: [box(70)], steps: 5 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: 1, jump: h.x > 118, jumpPressed: h.x > 118 && h.onGround }, each: (i, h) => { if (h.hanging || h.climbUp) hung = true; } });
  check('a ledge caught: it hangs, and lets go', hung && !R.hero.holding && !R.things[0].heldBy);
  R = run({ steps: 3 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 200) th[0].heldBy = null; return { x: 1 }; } });
  check('the game takes it away (heldBy cleared): it holds nothing, and the thing is solid again', !R.hero.holding && R.things[0].solid !== false);
}

console.log('7. hands full');
{
  let trick = false, crouch = false, R = run({ o: { acrobatics: true, crouch: true }, steps: 5 * SEC, go: (i, h, th) => fetch(i, h, th) || { x: i % 240 < 120 ? 1 : -1, jump: i % 60 < 20, jumpPressed: i % 60 === 0, down: i % 90 > 80 && !h.onGround, dash: i % 77 === 0 }, each: (i, h) => { if (i > 120 && h.holding) { if (h.trick) trick = true; if (h.crouching) crouch = true; } } });
  check('no trick and no crouch while it holds', !trick && !crouch && R.hero.holding === R.things[0]);
  let fid = false; R = run({ o: { lively: true, fidgetWait: 1 }, steps: 12 * SEC, go: (i, h, th) => fetch(i, h, th) || {}, each: (i, h) => { if (i > 120 && (h.fidget || h.looking)) fid = true; } });
  check('and no fidget', !fid && R.hero.holding === R.things[0]);
  let after = false; R = run({ o: { acrobatics: true }, steps: 5 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 150) h.toss(); return i > 200 ? { down: i < 215, jump: i >= 212, jumpPressed: i === 212 } : {}; }, each: (i, h) => { if (h.trick === 'backflip') after = true; } });
  check('its tricks are back once its hands are free', after);
}

console.log('8. a body picked up');
{
  const foe = () => { const f = new E.Platformer({ x: 80, z: T, w: 10, h: 14, run: 60, jump: 200 }); f.ctl = { x: 1, jump: true, jumpPressed: true }; return f; };
  let own = 0, crashed = [], vxs = [], by = null, R = run({ things: [foe()], steps: 4 * SEC, go: (i, h, th) => { if (i === 0) th[0].ctl = {}; if (i === 61) th[0].ctl = { x: 1, jump: true, jumpPressed: true }; const c = fetch(i, h, th); if (c) return c; if (i === 200) { h.toss(); th[0].ctl = {}; } return { x: i < 200 ? 1 : 0 }; }, each: (i, h, th) => {
    const f = th[0]; if (i > 125 && i < 200) own = Math.max(own, Math.abs(f.x - h.x), Math.abs(f.z - h.z - HERO.h * 1.3 - 1)); if (f.crashed) { crashed.push(i); by = f.crashed; } if (i > 201 && f.thrown) vxs.push(f.vx);
  } });
  check('in its holder\'s hands it does nothing of its own', R.hero.holding === null && own < 1.5, `${f1(own)} off its holder`);
  check('thrown, it flies on its speed with no input', vxs.length > 20 && Math.min(...vxs) > 200, `${vxs.length} steps in the air at ${f1(Math.min(...vxs))} or more`);
  check('and crashes once, where it lands: crashed is the thrower for that one step', crashed.length === 1 && by === R.hero && !R.things[0].thrown && R.things[0].onGround, `at step ${crashed}`);
  crashed = []; let cx = 0; R = run({ rows: WALL, things: [foe()], steps: 3 * SEC, go: (i, h, th) => { th[0].ctl = {}; const c = fetch(i, h, th); if (c) return c; if (i === 130) h.toss(); return {}; }, each: (i, h, th) => { if (th[0].crashed) { crashed.push(i); cx = th[0].x; } } });
  check('or at the wall it meets', crashed.length === 1 && cx > 118 && cx < 124 && R.things[0].z <= T + 40, `at step ${crashed}, x ${f1(cx)}`);
  const f2 = foe(), b2 = box(100); f2.grab = true; R = run({ things: [f2, b2], steps: 2 * SEC, go: (i, h, th) => { th[0].ctl = {}; if (i === 5) { th[1].x = th[0].x + 9; th[0]._t = th[0].take(th[1]); } return fetch(i, h, th) || {}; } });
  check('a body picked up lets go of what it held', f2._t === true && R.hero.holding === f2 && !f2.holding && !b2.heldBy);
}

console.log('9. the figure');
{
  const worst = { nan: 0, low: 1e9, hand: 0, side: 0 };
  const scenes = [
    { steps: 5 * SEC, go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 420) h.toss(); if (i === 520 && !h.holding) h.take(th[0]); return { x: i < 300 ? 1 : 0, jump: i > 200 && i < 220, jumpPressed: i === 200 }; } },
    { steps: 4 * SEC, things: [box(80, { w: 6, h: 6 })], go: (i, h, th) => fetch(i, h, th) || { x: i < 260 ? -1 : 0, down: i > 300 && i < 304 } },
    { steps: 4 * SEC, things: [box(80, { w: 22, h: 18 })], go: (i, h, th) => { const c = fetch(i, h, th); if (c) return c; if (i === 300) h.toss({ up: true }); return { x: 1 }; } },
  ];
  for (const sc of scenes) {
    const R = run(Object.assign({}, sc, { each: (i, h, th, rs, rig) => {
      if (!rs.hold || h.lifting || i < 140) return;
      const J = rig.J, bottom = (th[0].z - h.z) / SIZE, mid = (th[0].x - h.x) * h.facing / SIZE, half = th[0].w / 2 / SIZE;
      for (const k of ['handL', 'handR']) { worst.hand = Math.max(worst.hand, Math.abs(J[k][2] - bottom)); worst.side = Math.max(worst.side, Math.abs(J[k][0] - mid) - half); }
    } }));
    worst.nan += R.nan; worst.low = Math.min(worst.low, R.low);
  }
  check('every joint is a number, lifting, carrying, throwing and setting down', worst.nan === 0, `${worst.nan} were not`);
  check('nothing goes under the ground', worst.low > -.6, `lowest joint ${f1(worst.low)}`);
  check('carrying, the hands are under the thing', worst.hand < 2.5 && worst.side < 1, `${f1(worst.hand)} from its underside, ${f1(worst.side)} past its edge`);
}

console.log('10. random input, random takes, throws and put downs');
{
  const BIG = [...air(6), row(a => { for (let c = 20; c < 26; c++) a[c] = '-'; a[30] = 'H'; }), row(a => { a[30] = 'H'; }), row(a => { a[30] = 'H'; a[12] = '#'; }), row(a => { a[3] = '@'; a[12] = '#'; a[30] = 'H'; }), '#'.repeat(14) + 'ww' + '#'.repeat(W - 16), ground];
  const ALL = { crouch: true, ledge: true, wallCling: true, wallJump: true, dash: 240, acrobatics: true, lively: true, airJumps: 1, swim: true };
  let rnd = 99, err = null, did = { take: 0, toss: 0, put: 0, crash: 0 }, bad = null; const rand = () => (rnd = (rnd * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (let n = 0; n < 6 && !err && !bad; n++) {
    const foe = new E.Platformer({ x: 300, z: T * 2, w: 10, h: 14, run: 50, jump: 220, grab: n % 2 === 0 }), things = [box(90, { z: T * 2 }), box(200, { z: T * 2, w: 8, h: 8 }), box(420, { z: T * 2, w: 16, h: 10 }), foe];
    let c = {};
    try {
      const map = run({ rows: BIG, steps: 0, things: [] }).map; run({ rows: BIG, o: ALL, things, steps: 60 * SEC, go: (i, h, th) => {
        if (i % 11 === 0) c = { x: [-1, 0, 1, 1][rand() * 4 | 0], jump: rand() < .35, up: rand() < .12, down: rand() < .12, dash: rand() < .05 };
        if (i % 13 === 0) foe.ctl = { x: [-1, 0, 1][rand() * 3 | 0], jump: rand() < .2, jumpPressed: rand() < .1 };
        const r = rand();
        if (r < .06) { for (const t of th) if (h.take(t)) { did.take++; break; } } else if (r < .075) { if (h.toss(rand() < .3 ? { up: true } : {})) did.toss++; } else if (r < .085) { if (h.putDown()) did.put++; } else if (r < .087) h.knock(rand() < .5 ? 1 : -1);
        if (i % 240 === 0 && h.onGround && !h.holding) { const t = th[(i / 240) % th.length]; if (!t.heldBy && map.kind(Math.floor((h.x + h.facing * 13) / T), Math.floor((h.z + 4) / T)) !== 'solid') { t.x = h.x + h.facing * 13; t.z = h.z + .5; t.vx = t.vz = 0; } }   // (a thing turns up by the hero now and then, as from a game's spawner)
        if (rand() < .004 && foe.grab) foe.take(th[1]);
        return Object.assign({ jumpPressed: c.jump && i % 11 === 0 }, c);
      }, each: (i, h, th) => {
        if (foe.crashed) did.crash++;
        const held = th.filter(t => t.heldBy === h);
        if (held.length > 1 || (h.holding ? held[0] !== h.holding : held.length)) bad = bad || `step ${i}: the hero holds ${h.holding ? 'one thing' : 'nothing'} and ${held.length} say it holds them`;
        for (const t of th) {
          if (![t.x, t.z, t.vx, t.vz].every(Number.isFinite)) bad = bad || `step ${i}: a thing is at ${t.x}, ${t.z}`;
          if (t.heldBy && t.solid !== false) bad = bad || `step ${i}: a held thing is solid`;
          // (a thing let go of is solid again the step after it clears the body that held it: hence the margin)
          if (!t.heldBy && t.solid === false && !(t instanceof E.Platformer) && Math.abs(t.x - h.x) * 2 > h.w + t.w + 16 && Math.abs(t.x - foe.x) * 2 > foe.w + t.w + 16) bad = bad || `step ${i}: a thing nobody holds, clear of every body, is not solid`;
        }
        if (![h.x, h.z, h.vx, h.vz].every(Number.isFinite)) bad = bad || `step ${i}: the hero is at ${h.x}, ${h.z}`;
      } });
    } catch (e) { err = e.stack.split('\n').slice(0, 3).join(' | '); }
  }
  check('6 runs of a minute with every move on: no error', !err, err);
  check('the books balance at every step: one holder a thing, held things not solid, free ones solid again', !bad, bad);
  check('and it all came up: takes, throws, put downs, a thrown body crashing', did.take > 20 && did.toss > 10 && did.put > 3 && did.crash > 0, JSON.stringify(did));
  check('no warning from the engine anywhere in the suite', !warns.length, warns.slice(0, 3).join(' | '));
}

if (problems.length) { console.error(`\ngrab test FAILED (${problems.length}):\n  - ` + problems.join('\n  - ')); process.exit(1); }
console.log('\ngrab test passed');
