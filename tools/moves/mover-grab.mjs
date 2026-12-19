// The Mover's hands suite (engine/my-3d2dge.js, section 17f: E.Mover's grab, in the ground views): picking a body up,
// carrying it, throwing it and setting it down, each scripted with no browser, at the engine's own 120 steps a second.
//   1. off by default: a body without grab takes nothing; with grab and nothing in its hands it moves as one without
//   2. taking: in reach and not out of it, off a low top, not in the air or in an action, not what another carries; it
//      turns to the thing and stands still while the thing rises to ride over its head
//   3. carrying: at holdSpeed, with no sprint; it jumps; no ledge climb, wall hold, glide or trick; no landing roll;
//      its own numbers (run, climb) are its own again after every step
//   4. throwing: ahead with the body's speed added, the way it is told, at a spot (near, far, on a wall's top, a
//      body), short of a spot too far; thrown while it flies, crashed the one step that ends, on the ground or at a wall
//   5. setting down: ahead on the floor, behind when a wall, a drop or deep water is ahead, nowhere without room or in
//      the air; crouch sets it down, unless grab says { down: false }
//   6. letting go: a fall that hurts, deep water, an action played, a dive, respawn(), and the game taking the thing
//   7. a catch: a body flying past in reach is taken out of the air
//   8. a carried mover: it stays in the hands whatever its own step is told, flies when thrown, lets go of its own load
//   9. an input as game.input gives it: screen directions through the view, jump, crouch to set down
//  10. the figure: every joint a number, the hands up at the thing while it is carried
//  11. random input and random takes, throws and set-downs on a map with heights, walls and deep water: no error, no
//      number that isn't one, the thing and its carrier always agree; the same seed gives the same run
// Usage: node tools/moves/mover-grab.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 } };
const LEGEND = { '#': 1, a: 2, b: 3, T: 4, c: 5, '@': 'hero', '~': { floor: 'water', block: true } };
const row = (s, n = 34) => s + '.'.repeat(n - s.length), blank = row('');
const FLAT = [blank, blank, row('..@'), blank, blank];
const WALLC = [blank, row('.......T'), row('..@....T'), row('.......T'), blank];                // a wall 100 high, four cells ahead
const SHELF = [blank, row('...b'), row('..@b'), row('...b'), blank];                              // a block 24 high beside it
const LEDGE = [blank, row('.......####'), row('....@..####'), row('.......####'), blank];        // a ledge 48 up: a jump at it climbs
const BLOCK = [blank, row('.....ccccc'), row('.....ccccc'), row('.....ccccc'), blank];           // a top 36 high to walk off
const TOWER = [blank, row('..TTTT'), row('..TTTT'), row('..TTTT'), blank];                       // a top 100 high: the fall hurts
const WATER = [blank, row('.......~~~'), row('..@....~~~'), row('.......~~~'), blank];           // deep water ahead
const CORR = [row('.....T.T'), row('.....T.T'), row('.....T@T'), row('.....T.T'), row('.....T.T')];   // a corridor one cell wide
const crateAt = (x, y, z = 0) => new E.Body({ x, y, z, r: 5, h: 10 });

/** run a script. things: bodies, or [dx, dy, z] from the hero's start (a crate); go(i, hero, thing, R) may take, toss and
 *  put down, and gives step i's intent (or an input). Things step after the hero, and stop where a throw's flight ends */
function sim({ rows = FLAT, o = {}, things = [[14, 0]], go, steps, each, view }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 40 };
  const hero = new E.Mover(Object.assign({ x: at.x, y: at.y, r: 5, grab: true }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const T = things.map(t => Array.isArray(t) ? crateAt(hero.x + t[0], hero.y + t[1], t[2] || 0) : t);
  const R = { hero, rig, map, things: T, c: T[0], keys: new Set(), nan: 0, bad: 0, crashes: [], landings: 0, threw: 0, tossKey: 0, carry: 0, apex: 0, rolls: 0, acts: [], lift: 0, sprint: false, own: true, x0: hero.x, y0: hero.y };
  let act = null;
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, T[0], R) || {} : {};
    hero.update(DT, map, c, view);
    for (const t of T) { t.update(DT, map, t.ctl || {}); if (t.crashed) { R.crashes.push({ i, t, by: t.crashed, x: t.x, y: t.y, z: t.z, ground: t.onGround }); t.vx = t.vy = 0; } if (t.landed) R.landings++; }
    const rs = hero.rigState(); rig.update(DT, rs); for (const k in rs) if (rs[k] !== undefined && rs[k] !== false && rs[k] !== null) R.keys.add(k);
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a) { R.acts.push(a); if (a === 'roll') R.rolls++; } act = a; }
    if (hero.threw) R.threw++; if (rs.toss) R.tossKey++; if (hero.lifting) R.lift++; if (hero.sprinting) R.sprint = true;
    if (hero.holding && !hero.lifting) R.carry = Math.max(R.carry, Math.hypot(hero.vx, hero.vy));
    if (hero.run !== (o.run || 85) || hero.climb !== (o.climb === undefined ? true : o.climb) || hero.hopMax !== 48 || !!hero.acrobatics !== !!o.acrobatics || !!hero.glide !== !!o.glide || !!hero.climbAny !== !!o.climbAny) R.own = false;
    R.apex = Math.max(R.apex, hero.z);
    const J = rig.J; for (const k in J) { const q = J[k]; if (q && q.some(v => !Number.isFinite(v))) R.nan++; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || T.some(t => ![t.x, t.y, t.z, t.vx, t.vy, t.vz].every(Number.isFinite))) R.bad++;
    if (each) each(i, hero, T[0], rs, R);
  }
  return R;
}
const HZ = 33;   // where a thing rides: the body's height + 1
const over = (h, c, z = HZ) => Math.hypot(c.x - h.x, c.y - h.y) < 1 && near(c.z - h.z, z);
const take = n => (i, h, c) => { if (i === n) h.take(c); };

console.log('1. off by default');
{
  const map = new E.TileMap({ rows: FLAT, legend: LEGEND, types: TYPES }), h = new E.Mover({ x: 40, y: 40 }), c = crateAt(54, 40);
  check('a mover has no hands until it is given them', h.grab === false && h.holding === null && h.lifting === false && h.threw === false);
  check('without grab it takes nothing, throws nothing and sets nothing down', h.take(c) === false && h.toss() === null && h.putDown() === null && !c.heldBy);
  h.update(DT, map, { move: [1, 0] }); const ks = Object.keys(h.rigState());
  check('its rig state has no hold and no toss', !ks.includes('hold') && !ks.includes('toss'), ks.join(' '));
  // the same script on a body with grab (nothing in its hands) and on one without
  const rnd = (() => { let s = 77; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; })(), script = [];
  for (let i = 0, c2 = { move: [0, 0] }; i < 6000; i++) { if (i % 11 === 0) { const a = rnd() * 6.2832; c2 = { move: rnd() < .15 ? [0, 0] : [Math.cos(a), Math.sin(a)], sprint: rnd() < .3, crouch: rnd() < .12 }; } script.push(Object.assign({}, c2, { jumpPressed: rnd() < .04 })); }
  const rows = [row('#######################'), row('#......a....b......~~.#'), row('#..@...a....b..cc..~~.#'), row('#......a.......cc.....#'), row('#...........TT........#'), row('#######################')];
  const A = sim({ rows, things: [[14, 0]], go: (i, hh) => { if (hh.inHazard) hh.respawn(); return Object.assign({}, script[i]); }, steps: 6000 });
  const B = sim({ rows, o: { grab: false }, things: [[14, 0]], go: (i, hh) => { if (hh.inHazard) hh.respawn(); return Object.assign({}, script[i]); }, steps: 6000 });
  const same = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'facing', 'onGround'].every(k => A.hero[k] === B.hero[k]);
  check('with grab and empty hands it moves exactly as without', same && A.acts.join() === B.acts.join() && A.apex === B.apex, `${f1(A.hero.x)},${f1(A.hero.y)} against ${f1(B.hero.x)},${f1(B.hero.y)}; ${A.acts.length} actions`);
}

console.log('2. taking');
{
  const mk = (o, rows = FLAT) => { const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero'); return { map, h: new E.Mover(Object.assign({ x: at.x, y: at.y, grab: true }, o)) }; };
  { const { h } = mk(), c = crateAt(h.x + 24, h.y); check('not a thing out of reach (8 past the two radii)', h.take(c) === false && !c.heldBy && h.holding === null); check('a longer reach takes it', h.take(c, 20) === true && c.heldBy === h && h.holding === c); }
  { const { h } = mk(), c = crateAt(h.x + 14, h.y, 40), d = crateAt(h.x + 14, h.y, 24); check('not a thing over its head; one on a low top beside it, yes', h.take(c) === false && h.take(d) === true); }
  { const { h, map } = mk(), c = crateAt(h.x + 14, h.y); h.update(DT, map, { jumpPressed: true }); h.update(DT, map, {}); const air = h.take(c); for (let i = 0; i < 200; i++) h.update(DT, map, {}); h.dodge(0); const act = h.take(c); check('not in the air, and not in the middle of an action', air === false && act === false && !!h.action); }
  { const { h } = mk(), g = new E.Mover({ x: h.x + 10, y: h.y + 10, grab: true }), c = crateAt(h.x + 14, h.y), d = crateAt(h.x, h.y + 14); check('not what another carries, and not a second thing', g.take(c) === true && h.take(c) === false && h.take(d) === true && h.take(c) === false && h.holding === d); }
  { const { h } = mk({ crouch: true }), c = crateAt(h.x, h.y + 14); h.take(c); check('it turns to the thing, and stands up out of a crouch', near(h.facing, Math.PI / 2, 1e-9) && h.crouch === false, f1(h.facing)); }
  const zs = [], L = sim({ go: (i, h, c) => { if (i === 10) h.take(c); return i >= 10 ? { move: [1, 0] } : {}; }, steps: 60, each: (i, h, c, rs, R) => { if (h.lifting) { zs.push(c.z); R.moved = Math.max(R.moved || 0, Math.abs(h.x - R.x0)); R.holdKey = R.holdKey || !!rs.hold; } } });
  check('lifting takes about .3 seconds, standing still with the stick pushed', L.lift >= 34 && L.lift <= 37 && L.moved < .5, `${L.lift} steps, moved ${f1(L.moved)}`);
  check('the thing rises all the way, never dropping back', zs.length > 30 && zs.every((z, k) => !k || z >= zs[k - 1] - 1e-9) && zs[0] < 4, `${f1(zs[0])} .. ${f1(zs[zs.length - 1])}`);
  check('then it rides over the head: its foot 33 over the feet', over(L.hero, L.c) && L.hero.holding === L.c && L.c.heldBy === L.hero && L.holdKey, f1(L.c.z - L.hero.z));
  const Z = sim({ o: { holdZ: 41 }, go: take(5), steps: 60 });
  check('holdZ sets how high', over(Z.hero, Z.c, 41), f1(Z.c.z));
}

console.log('3. carrying');
{
  const run = i => ({ move: [i > 50 ? 1 : 0, 0], sprint: true });
  const C = sim({ go: (i, h, c) => { if (i === 5) h.take(c); return run(i); }, steps: 300 }), H5 = sim({ o: { holdSpeed: .5 }, go: (i, h, c) => { if (i === 5) h.take(c); return run(i); }, steps: 300 });
  check('with its hands full it runs at holdSpeed (.8 of its run), and does not sprint', near(C.carry, 68, .01) && !C.sprint && near(H5.carry, 42.5, .01), `${f1(C.carry)}, ${f1(H5.carry)} with holdSpeed .5`);
  check('its own numbers are its own again after every step', C.own && H5.own);
  check('the thing rides over the head all the way', over(C.hero, C.c) && C.hero.x - C.x0 > 100, `carried ${f1(C.hero.x - C.x0)}`);
  const jump = hold => sim({ go: (i, h, c) => { if (hold && i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0], jumpPressed: i === 120 }; }, steps: 260 }), J = jump(true), J0 = jump(false);
  check('it jumps as high as ever, and lands on its feet with the thing', J.apex > 33 && over(J.hero, J.c) && J.rolls === 0, `apex ${f1(J.apex)}`);
  check('(the same jump with empty hands ends in the body\'s landing roll)', J0.rolls === 1, J0.acts.join(' '));
  const ledge = hold => sim({ rows: LEDGE, go: (i, h, c) => { if (hold && i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0], jumpPressed: i > 50 && i % 40 === 0 }; }, steps: 400 }), Lg = ledge(true), Lg0 = ledge(false);
  check('a jump at a ledge does not climb it', !Lg.acts.length && Lg.hero.z < 1 && Lg.hero.holding === Lg.c, Lg.acts.join(' ') || 'no action');
  check('(with empty hands it climbs)', Lg0.acts.includes('climbUp') && Lg0.hero.z > 47, Lg0.acts.join(' '));
  const Wl = sim({ rows: WALLC, o: { climbAny: true }, go: (i, h, c) => { if (i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0], jumpPressed: i > 50 && i % 30 === 0 }; }, steps: 400, each: (i, h, c, rs, R) => { if (h.wall) R.wall = true; } });
  check('a body that climbs any wall does not take hold of one', !Wl.wall && Wl.hero.holding === Wl.c && Wl.own);
  const Gl = sim({ o: { glide: true, glideMin: 10 }, go: (i, h, c) => { if (i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0], jumpPressed: i === 100 || i === 125 }; }, steps: 260, each: (i, h, c, rs, R) => { if (h.gliding) R.gl = true; } });
  check('no glide opens', !Gl.gl && Gl.hero.holding === Gl.c);
  const Ac = sim({ o: { acrobatics: true, grab: { down: false } }, go: (i, h, c) => { if (i === 5) h.take(c); return { move: [i > 50 && i < 300 ? 1 : 0, 0], jumpPressed: i === 100 || (i > 100 && i < 300 && h.onGround && i % 3 === 0) || i === 380, crouch: i > 330 && i < 390, divePressed: i === 200 }; }, steps: 460, each: (i, h, c, rs, R) => { if (h.trick || h.jumpN > 1 || h.crouch) R.trick = h.trick || 'n' + h.jumpN; } });
  check('no trick: no chain of jumps, no dive, no backflip out of a crouch', !Ac.trick && Ac.hero.holding === Ac.c && Ac.own, Ac.trick || 'none');
  const off = sim({ rows: BLOCK, o: { x: 100, y: 40, z: 36 }, things: [crateAt(112, 40, 36)], go: (i, h, c) => { if (i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0] }; }, steps: 300, each: (i, h, c, rs, R) => { if (h.fell) R.fell = h.fell; } });
  check('walking off a top 36 high at a run it lands standing, the thing still over its head', near(off.fell, 36, .5) && off.rolls === 0 && over(off.hero, off.c) && off.hero.z === 0, `fell ${f1(off.fell || 0)}, ${off.acts.join(' ') || 'no action'}`);
}

console.log('4. throwing');
{
  const none = sim({ go: (i, h, c, R) => { if (i === 5) R.empty = h.toss(); if (i === 10) h.take(c); if (i === 20) R.early = h.toss(); }, steps: 30 });
  check('nothing to throw with empty hands, or while it still lifts', none.empty === null && none.early === null && none.hero.holding === none.c);
  const T = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) { R.ret = h.toss(); R.v = [c.vx, c.vy, c.vz]; R.th = c.thrown; R.held = c.heldBy; } }, steps: 240, each: (i, h, c, rs, R) => { if (i === 80) R.threwAt = h.threw; if (i === 81) R.threwAfter = h.threw; if (c.thrown) R.flying = (R.flying || 0) + 1; } });
  check('toss() gives the thing back, thrown by the mover, out of its hands', T.ret === T.c && T.th === T.hero && !T.held && T.hero.holding === null);
  check('standing, it leaves at run * 2.1 ahead and jumpSpeed * .4 up', near(T.v[0], 178.5, .01) && near(T.v[1], 0, 1e-9) && near(T.v[2], 88, .01), T.v.map(f1).join(' '));
  check('threw is true for the one step after the throw, and the rig throws for about a quarter second', T.threw === 1 && T.threwAt === true && T.threwAfter === false && T.tossKey >= 27 && T.tossKey <= 30, `${T.threw} step, toss key ${T.tossKey} steps`);
  const cr = T.crashes[0];
  check('it flies, lands ahead, and crashed is the thrower for that one step', T.crashes.length === 1 && cr.by === T.hero && cr.ground && cr.x - T.hero.x > 60 && T.flying > 40 && !T.c.thrown && !T.c.crashed, cr ? `landed ${f1(cr.x - T.hero.x)} ahead after ${T.flying} steps` : 'no crash');
  const M = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 160) { h.toss(); R.v = [c.vx, c.vy, c.vz]; } return { move: [i > 50 ? 1 : 0, 0] }; }, steps: 300 });
  check('at a run, half its own speed goes with the thing', near(M.v[0], 178.5 + 34, .05), f1(M.v[0]));
  const W = sim({ rows: WALLC, go: (i, h, c) => { if (i === 5) h.take(c); if (i === 80) h.toss(); }, steps: 240 }), wc = W.crashes[0];
  check('at a wall its flight ends in the air, at the wall', W.crashes.length === 1 && !wc.ground && wc.z > 5 && near(wc.x, 107, 1) && W.landings === 1, wc ? `at ${f1(wc.x)}, ${f1(wc.z)} up` : 'no crash');
  const D = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) { h.toss({ dir: [0, 1] }); R.v = [c.vx, c.vy]; R.f = h.facing; } }, steps: 100 }), D2 = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) { h.toss({ dir: Math.PI, speed: 60, up: 200 }); R.v = [c.vx, c.vy, c.vz]; } }, steps: 100 });
  check('toss({ dir }) throws that way and turns the mover to it; { speed, up } set the throw', near(D.v[0], 0, 1e-6) && near(D.v[1], 178.5, .01) && near(D.f, Math.PI / 2, 1e-9) && near(D2.v[0], -60, .01) && near(D2.v[2], 200, .01), `${D.v.map(f1).join(' ')} / ${D2.v.map(f1).join(' ')}`);
  const aim = (at, rows = FLAT, o) => sim({ rows, things: [[14, 0], crateAt(130, 70)], go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) { h.toss(Object.assign({ at: typeof at === 'function' ? at(R) : at }, o)); R.v = [c.vx, c.vy, c.vz]; } }, steps: 300 });
  const off = (R, x, y, z) => { const k = R.crashes[0]; return k ? Math.hypot(k.x - x, k.y - y, k.z - z) : 1e9; };
  const A1 = aim([90, 20, 0]), A2 = aim([200, 70, 0]), A3 = aim([120, 40, 100], WALLC), A4 = aim(R => R.things[1]), A5 = aim([420, 40, 0]), A6 = aim([90, 20, 0], FLAT, { up: 150 });
  check('toss({ at }) comes down on a near spot', off(A1, 90, 20, 0) < 3, f1(off(A1, 90, 20, 0)) + ' off');
  check('on a far one, with a higher arc', off(A2, 200, 70, 0) < 4 && A2.v[2] > 100, `${f1(off(A2, 200, 70, 0))} off, ${f1(A2.v[2])} up`);
  check('on the top of a wall 100 high', off(A3, 120, 40, 100) < 4 && A3.crashes[0].ground, f1(off(A3, 120, 40, 100)) + ' off');
  check('on a body it is given', off(A4, 130, 70, 0) < 3 && near(A4.hero.facing, Math.atan2(30, 90), .02), f1(off(A4, 130, 70, 0)) + ' off');
  check('and falls short of a spot too far, never past it', A5.crashes.length === 1 && A5.crashes[0].x > 180 && A5.crashes[0].x < 300, A5.crashes[0] ? 'landed at ' + f1(A5.crashes[0].x) + ' of 420' : 'no crash');
  check('with up given, the aimed throw keeps that arc and still comes down there', near(A6.v[2], 150, .01) && off(A6, 90, 20, 0) < 3, f1(off(A6, 90, 20, 0)) + ' off');
}

console.log('5. setting down');
{
  const P = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) { R.ret = h.putDown(); R.x80 = h.x; } return { move: [1, 0] }; }, steps: 112, each: (i, h, c, rs, R) => { if (i >= 80 && i <= 108) { R.n = (R.n || 0) + (h.lifting ? 1 : 0); R.moved = Math.max(R.moved || 0, Math.abs(h.x - R.x80)); } if (i > 80 && !h.holding && !R.at) R.at = [c.x - h.x, c.z, c.heldBy, c.onGround, h.holding]; } });
  check('putDown() gives the thing back and takes about a quarter second, standing still', P.ret === P.c && P.n >= 27 && P.n <= 30 && P.moved < 2.5, `${P.n} steps, moved ${f1(P.moved)}`);
  check('the thing stands on the floor just ahead, let go, with no landing and no crash', near(P.at[0], 11.5, .01) && P.at[1] === 0 && !P.at[2] && P.at[3] === true && P.at[4] === null && P.landings === 0 && P.crashes.length === 0, `${f1(P.at[0])} ahead`);
  const Cr = sim({ go: (i, h, c) => { if (i === 5) h.take(c); return { crouch: i >= 80 && i < 86 }; }, steps: 130 }), Cn = sim({ o: { grab: { down: false } }, go: (i, h, c) => { if (i === 5) h.take(c); return { crouch: i >= 80 && i < 86 }; }, steps: 130, each: (i, h, c, rs, R) => { if (h.crouch) R.cr = true; } });
  check('crouch sets it down', Cr.hero.holding === null && Cr.c.z === 0 && near(Cr.c.x - Cr.hero.x, 11.5, .01));
  check('not with grab: { down: false }, and it does not crouch with its hands full', Cn.hero.holding === Cn.c && !Cn.cr);
  const Wl = sim({ rows: WALLC, go: (i, h, c) => { if (i === 5) h.take(c); if (i === 260) h.putDown(); return { move: [i > 50 && i < 250 ? 1 : 0, 0] }; }, steps: 300 });
  check('at a wall it goes down behind', Wl.hero.holding === null && Wl.c.x < Wl.hero.x - 10 && Wl.c.z === 0 && Wl.hero.x > 100, `hero at ${f1(Wl.hero.x)}, thing at ${f1(Wl.c.x)}`);
  const Co = sim({ rows: CORR, things: [[0, 14]], go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 120) R.ret = h.putDown(); return { move: [i > 50 && i < 110 ? 1 : 0, 0] }; }, steps: 140 });
  check('with a wall ahead and behind it keeps the thing', Co.ret === null && Co.hero.holding === Co.c && near(Co.hero.facing, 0, .05), `facing ${f1(Co.hero.facing)}`);
  const Ai = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 110) R.ret = h.putDown(); return { jumpPressed: i === 90 }; }, steps: 130 });
  check('not in the air', Ai.ret === null && Ai.hero.holding === Ai.c);
  const Ed = sim({ rows: BLOCK, o: { x: 140, y: 40, z: 36 }, things: [crateAt(128, 40, 36)], go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 120) R.ret = h.putDown(); return { move: [i > 50 && i < 62 ? 1 : 0, 0] }; }, steps: 160 });
  check('not over a drop: at an edge it goes down behind, on the top', Ed.ret === Ed.c && Ed.c.z === 36 && Ed.c.x < Ed.hero.x && Ed.hero.z === 36, `hero at ${f1(Ed.hero.x)}, thing at ${f1(Ed.c.x)}, ${f1(Ed.c.z)} up`);
  const Wa = sim({ rows: WATER, go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 200) R.ret = h.putDown(); return { move: [i > 50 && i < 190 ? 1 : 0, 0] }; }, steps: 240 });
  check('not into deep water: at its edge it goes down behind', Wa.ret === Wa.c && Wa.c.x < Wa.hero.x && Wa.hero.x > 100, `hero at ${f1(Wa.hero.x)}, thing at ${f1(Wa.c.x)}`);
}

console.log('6. letting go');
{
  const Hu = sim({ rows: TOWER, o: { x: 70, y: 40, z: 100 }, things: [crateAt(82, 40, 100)], go: (i, h, c) => { if (i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0] }; }, steps: 320, each: (i, h, c, rs, R) => { if (h.hurt) { R.hurt = true; R.heldAtHurt = h.holding; } } });
  check('a fall that hurts shakes it loose: it drops, not thrown', Hu.hurt && Hu.heldAtHurt === null && !Hu.c.heldBy && Hu.c.z === 0 && Hu.crashes.length === 0 && Hu.landings === 1);
  const Wa = sim({ rows: WATER, go: (i, h, c, R) => { if (h.inHazard) { R.haz = true; R.heldInWater = h.holding; h.respawn(); } if (i === 5) h.take(c); return { move: [i > 50 ? 1 : 0, 0], jumpPressed: i === 150 }; }, steps: 300 });
  check('deep water takes it out of its hands', Wa.haz && Wa.heldInWater === null && !Wa.c.heldBy);
  const Do = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) R.act = h.dodge(0); }, steps: 82 });
  check('an action played (a dodge roll) lets go of it', !!Do.act && Do.hero.holding === null && !Do.c.heldBy && Do.c.vx > 0);
  const Re = sim({ go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) { h.respawn(); R.now = [h.holding, c.heldBy]; } }, steps: 82 });
  check('respawn() lets go of it at once', Re.now[0] === null && !Re.now[1]);
  const Gm = sim({ go: (i, h, c) => { if (i === 5) h.take(c); if (i === 80) c.heldBy = null; }, steps: 200 });
  check('the game takes it with thing.heldBy = null: the hands are free, the thing falls', Gm.hero.holding === null && Gm.hero.lifting === false && Gm.c.z === 0 && Gm.landings === 1);
  const Dv = sim({ o: { acrobatics: true }, go: (i, h, c, R) => { if (i === 5) h.take(c); if (i === 80) R.dived = h.dive(); }, steps: 84, each: (i, h, c, rs, R) => { if (i === 82) R.t = h.trick; } });
  check('a dive it is told to do lets go of it', Dv.dived === true && Dv.hero.holding === null && Dv.t === 'dive');
}

console.log('7. a catch');
{
  const C = sim({ things: [[70, 0, 40]], go: (i, h, c, R) => { if (i === 0) { c.vx = -150; c.vz = 40; c.onGround = false; c.thrown = R; } if (!h.holding && !R.caught && c.thrown && h.take(c)) { R.caught = i; R.zAt = c.z; } }, steps: 140 });
  check('a body flying past in reach is taken out of the air', C.caught > 20 && C.zAt > 3 && C.crashes.length === 0 && !C.c.thrown && over(C.hero, C.c), `caught ${f1(C.zAt || 0)} up at step ${C.caught}`);
}

console.log('8. a carried mover');
{
  const guard = new E.Mover({ x: 54, y: 40 }); guard.ctl = { move: [1, 0], jumpPressed: true, sprint: true };
  const G = sim({ things: [guard], go: (i, h, c, R) => { if (i === 5) R.took = h.take(c); if (i === 100) { c.ctl = {}; h.toss(); } return { move: [i > 50 && i < 100 ? 1 : 0, 0] }; }, steps: 260, each: (i, h, c, rs, R) => { if (i > 45 && i < 100 && !(over(h, c) && !c.action && c.facing === h.facing)) R.loose = i; } });
  check('a mover is taken like any body, and stays in the hands whatever its own step is told', G.took === true && !G.loose, G.loose ? 'loose at step ' + G.loose : 'held');
  check('thrown, it flies on that speed and its flight ends with crashed', G.crashes.length === 1 && G.crashes[0].by === G.hero && G.crashes[0].ground === true && G.crashes[0].x - G.hero.x > 60, G.crashes[0] ? `landed ${f1(G.crashes[0].x - G.hero.x)} away` : 'no crash');
  const g2 = new E.Mover({ x: 54, y: 40, grab: true }), pot = crateAt(54, 54), map = new E.TileMap({ rows: FLAT, legend: LEGEND, types: TYPES }), h = new E.Mover({ x: 40, y: 40, grab: true });
  g2.take(pot); for (let i = 0; i < 60; i++) { g2.update(DT, map, {}); pot.update(DT, map); }
  const had = g2.holding === pot; g2.facing = 0; h.take(g2); g2.update(DT, map, {}); pot.update(DT, map);
  check('a carried mover lets go of what it carried', had && g2.heldBy === h && g2.holding === null && !pot.heldBy);
}

console.log('9. an input');
{
  const input = f => { const st = { i: 0 }; return { st, move: () => f(st.i).move || [0, 0], map: { jump: 1, crouch: 1, sprint: 1 }, down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a] }; };
  const via = (f, steps, o, view) => { const I = input(f); return sim({ o, view, go: (i, h, c) => { if (i === 5) h.take(c); I.st.i = i; return I; }, steps }); };
  const swap = { screenDirToGround: (x, y) => [y, x] };
  const V = via(i => ({ move: [0, i > 50 ? 1 : 0], sprint: true }), 200, {}, swap);
  check('screen directions go through the view, with its hands full as without', V.hero.x - V.x0 > 60 && Math.abs(V.hero.y - V.y0) < 1 && near(V.carry, 68, .01) && V.hero.holding === V.c, `moved ${f1(V.hero.x - V.x0)}, ${f1(V.hero.y - V.y0)}`);
  const Jp = via(i => ({ jump: i >= 80 && i < 84 }), 200), Cr = via(i => ({ crouch: i >= 80 && i < 84 }), 130), Cn = via(i => ({ crouch: i >= 80 && i < 84 }), 130, { grab: { down: false } });
  check("the input's jump jumps and its crouch sets the thing down", Jp.apex > 33 && Jp.hero.holding === Jp.c && Cr.hero.holding === null && Cr.c.z === 0 && Cn.hero.holding === Cn.c && Cn.hero.crouch === false, `apex ${f1(Jp.apex)}`);
}

console.log('10. the figure');
{
  const F = sim({ go: (i, h, c) => { if (i === 5) h.take(c); if (i === 200) h.toss(); if (i === 300) h.take(c, 400); if (i === 400) h.putDown(); return { move: [i > 50 && i < 190 ? 1 : 0, 0], jumpPressed: i === 120 }; }, steps: 460,
    each: (i, h, c, rs, R) => { if (h.holding && !h.lifting && i > 60 && i < 110) { const J = R.rig.J, lo = Math.min(J.handL[2], J.handR[2]); R.hands = Math.min(R.hands === undefined ? 1e9 : R.hands, lo - J.shC[2]); R.gap = Math.max(R.gap || 0, Math.abs(Math.max(J.handL[2], J.handR[2]) - HZ)); } } });
  check('every joint a number through a lift, a carry, a jump, a throw and a set-down', !F.nan && !F.bad, 'bad ' + (F.nan + F.bad));
  check('carrying, both hands are up over the shoulders, at the thing\'s foot', F.hands > 5 && F.gap < 3, `hands ${f1(F.hands)} over the shoulders, ${f1(F.gap)} from the thing`);
  check('the rig state carries hold while it carries and toss after the throw', F.keys.has('hold') && F.keys.has('toss'));
}

console.log('11. random input');
{
  const ROWS = [
    row('..................................'), row('..aa....T.T.....###......bb.......'), row('..aa....T.T.....###......bb..~~~..'), row('........T.T..........c.......~~~..'),
    row('..@.....................ccc.......'), row('.....T....T....aaa................'), row('.....T....T....a#a.....T..........'), row('.....T....T....aaa.....T..bbb.....'), row('..................................')];
  const rnd = seed => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const go = (seed, o) => {
    const r = rnd(seed), c = { move: [0, 0] }, st = { takes: 0, tosses: 0, downs: 0, crashes: 0, odd: 0, under: 0, outside: 0, loose: 0 };
    const things = [[14, 0], [30, 20], [60, -30], [120, 10], new E.Mover({ x: 200, y: 70 })];
    const R = sim({ rows: ROWS, o, things, steps: 12000, go: (i, h, c0, R) => {
      if (h.inHazard) h.respawn();
      for (const t of R.things) if (t.inHazard || (!t.heldBy && t.z <= 2 && R.map.floorAt(t.x, t.y) === 'water')) { t.x = h.lastSafe ? h.lastSafe.x : 40; t.y = h.lastSafe ? h.lastSafe.y : 72; t.z = h.lastSafe ? h.lastSafe.z : 0; t.vx = t.vy = t.vz = 0; t.thrown = null; }   // (the game fishes a thing out of the water)
      if (i % 9 === 0) { const a = r() * 6.2832, m = r(); c.move = m < .15 ? [0, 0] : [Math.cos(a), Math.sin(a)]; c.sprint = r() < .3; }
      c.jumpPressed = r() < .04; c.divePressed = r() < .01; c.crouch = i % 700 < 6 && r() < .5;
      const k = r();
      if (k < .03 && !h.holding) { for (const t of R.things) if (h.take(t, 40)) { st.takes++; break; } }
      else if (k < .04 && h.holding) { const q = r(); if (h.toss(q < .3 ? {} : q < .6 ? { dir: r() * 6.2832 } : { at: [r() * 500, r() * 140, 0] })) st.tosses++; }
      else if (k < .05 && h.holding) { if (h.putDown()) st.downs++; }
      return c;
    }, each: (i, h, c0, rs, R) => {
      const held = R.things.filter(t => t.heldBy === h);
      if (held.length > 1 || (h.holding ? held[0] !== h.holding : held.length) || (h.lifting && !h.holding)) st.odd++;
      if (h.holding && !h.lifting && !over(h, h.holding)) st.loose++;
      for (const t of [h, ...R.things]) { const gz = R.map.groundAt(t.x, t.y, t.r, t.z, t.step); if (!t.action && !t.wall && !t.heldBy && t.z < gz - .5) st.under++; if (t.x < 0 || t.y < 0 || t.x > R.map.w * R.map.T || t.y > R.map.h * R.map.T) st.outside++; }
    } });
    st.crashes = R.crashes.length;
    return { R, st, end: [R.hero.x, R.hero.y, R.hero.z, ...R.things.map(t => t.x + t.y + t.z), st.takes, st.tosses].join(',') };
  };
  const runs = [11, 23, 37].map(s => go(s, {})), again = go(11, {}), more = [...[47, 53, 59, 61, 67, 71].map(s => go(s, {})), go(5, { acrobatics: true }), go(9, { climbAny: true, glide: true, staminaMax: 100 }), go(41, { acrobatics: true, grab: { down: false } })];
  const all = [...runs, ...more], sum = k => all.reduce((a, q) => a + q.st[k], 0);
  check('no number that is not one', all.every(q => !q.R.bad && !q.R.nan), all.map(q => q.R.bad + q.R.nan).join(' '));
  check('the thing and its carrier always agree, and a carried thing is over the head', !sum('odd') && !sum('loose'), `${sum('odd')} / ${sum('loose')}`);
  check('nothing under the ground, nothing out of the map', !sum('under') && !sum('outside'), `${sum('under')} / ${sum('outside')}`);
  check('its own numbers are its own after every step', all.every(q => q.R.own));
  check('it took, threw and set down many times', sum('takes') > 60 && sum('tosses') > 30 && sum('downs') > 5 && sum('crashes') > 30, `${sum('takes')} takes, ${sum('tosses')} throws (${sum('crashes')} flights ended), ${sum('downs')} set down`);
  check('the same seed gives the same run', runs[0].end === again.end, runs[0].end.slice(0, 60));
  check('no warning in any of it', !warns.length, warns[0]);
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ${problems.join('\n  ')}` : "\nok: the Mover's hands pass");
process.exit(problems.length ? 1 : 0);
