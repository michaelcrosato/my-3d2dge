// The Mover's swimming suite (engine/my-3d2dge.js, section 17i: E.Mover's swim, in the ground views): deep water open
// to a body that swims, each case scripted with no browser, at the engine's own 120 steps a second.
//   1. in and out on foot: it walks into a pond, swims across at the surface and walks out the far side; splash on
//      the step it goes in and the step it comes out; the last safe spot stays ashore; never the hazard
//   2. a body that does not swim is what it was: stopped at the water's edge, in the hazard when it jumps in
//   3. its speed afloat: swimSpeed, swimFast with sprint held, slower to gather way and to turn than ashore
//   4. the other ways in: a jump, a fall from a height (no hurt, no roll, the hardest splash), a roll, a dive, down a
//      wall it climbs
//   5. a jump press afloat: out onto a bank in reach (swimReach), a hop off the surface where there is none, a hold
//      on a wall it climbs (climbAny)
//   6. what it does not do afloat: crouch, dodge, dive, pick up; what it carried is let go at the water's edge
//   7. hits afloat: a flinch with no hop and no knock-down; thrown into the water it comes up flinching
//   8. stamina: tire.swim spends it and out of it the body goes under (inHazard, respawn() puts it ashore); with none
//      set, floating refills it and sprinting afloat spends it
//   9. which water: other tags by name, lava still a hazard, shallow water walked; the map changed under it
//      (setFloor, block) is read at once; two swimmers and a walker on one map
//  10. the figure: every joint a number; level in the water, upright again ashore; drawn in every view with what is
//      under the surface seen through the water, each pixel once, and the surface's alpha put back; 'dither' style;
//      its head stays out of a wall it swims up to, and its feet out of one at its back
//  11. random input and random hits on a map with water, banks, walls and heights: no error, no number that isn't
//      one, afloat only on water, never the hazard; the same seed gives the same run
// Usage: node tools/moves/mover-swim.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 }, 6: { h: 220 } };
const LEGEND = { '#': 1, a: 2, b: 3, T: 4, c: 5, d: 6, '@': 'hero', '~': { floor: 'water', block: true }, s: { floor: 'swamp', block: true }, '^': { floor: 'lava', block: true }, w: { floor: 'water' } };
const row = (s, n = 26) => s + '.'.repeat(n - s.length), blank = row('');
const wide = mid => [blank, row(mid.replace('@', '.')), row(mid.replace('@', '.')), row(mid), row(mid.replace('@', '.')), row(mid.replace('@', '.')), blank];   // five rows of it, the hero in the middle one
const POND = wide('..@..~~~~~~~~~~');     // it starts at (40, 56); water from x 80 to 240, y 16 to 96
const BANK = wide('..@..~~~~~aaa');       // a bank 12 high at x 160
const HIGH = wide('..@..~~~~~ccc');       // a bank 36 high: out of reach from the water
const CLIFF = wide('..@..~~~~~TTT');      // a wall 100 high
const TOWER = wide('dddd~~~~~~..@');      // a top 220 high, x 0 to 64, over the water
const MIXED = wide('..@..sssss~~~~~^^^');  // a swamp, then water, then lava
const SHALLOW = wide('..@..wwwww~~~~~'); // water to wade (a floor tagged, not blocked), then deep water

/** run a script: go(i, hero, R) gives step i's intent (and may call the body's verbs); each(i, hero, rs, R) reads the
 *  step. R.log has every step */
function sim({ rows = POND, o = {}, go, steps, each, things = [], others = [], rigged = true }) {
  const map = new E.TileMap({ rows, legend: LEGEND, types: TYPES }), at = map.spawns.find(s => s.tag === 'hero') || { x: 40, y: 56 };
  const hero = new E.Mover(Object.assign({ x: at.x, y: at.y, r: 5, swim: true }, o)), rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  const R = { hero, rig, map, things, others, log: [], acts: [], nan: 0, err: null };
  let act = null;
  for (let i = 0; i < steps; i++) {
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(DT, map, c);
    for (const t of things) t.update(DT, map, {});
    for (const m of others) m.update(DT, map, m.go ? m.go(i) : {});
    const rs = hero.rigState(); if (rigged) rig.update(DT, rs);
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a) R.acts.push(a); act = a; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.stun, hero.facing, hero.splash].every(Number.isFinite)) R.nan++;
    if (rigged) for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++;
    R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, v: Math.hypot(hero.vx, hero.vy), vz: hero.vz, g: hero.onGround, sw: hero.swimming, sp: hero.splash, haz: hero.inHazard, hurt: hero.hurt, fell: hero.fell, stun: hero.stun, down: hero.downed, act: a, wall: !!hero.wall, crouch: hero.crouch, trick: hero.trick, facing: hero.facing, rs, safe: hero.lastSafe && hero.lastSafe.x, tag: map.floorAt(hero.x, hero.y), st: hero.stamina });
    if (each) each(i, hero, rs, R);
  }
  return R;
}
const first = (R, f) => R.log.find(f), span = (R, f) => R.log.filter(f), last = R => R.log[R.log.length - 1];
const east = { move: [1, 0] }, west = { move: [-1, 0] }, still = {};
/** a drawing surface that keeps each rectangle it is given, with the colour and the alpha it was drawn at */
const pen = (extra = {}) => { const calls = []; return new Proxy(Object.assign({ globalAlpha: 1, fillStyle: '', _info: false, _cover: false, _c: null, fillRect(x, y, w, h) { calls.push({ x, y, w, h, c: this.fillStyle, a: this.globalAlpha }); } }, extra), { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : () => {}, set: (t, k, v) => { t[k] = v; return true; } }); };

console.log('\nMover swimming (engine/my-3d2dge.js, section 17i)\n');

// --- 1. in and out on foot ---
{
  const R = sim({ go: () => east, steps: 1100 }), L = R.log;
  const inAt = first(R, l => l.sw), outAt = L.find(l => l.i > inAt.i && !l.sw), wetSteps = span(R, l => l.sw);
  check('it walks into the pond and is afloat once it is over the water', !!inAt && inAt.x >= 80 && inAt.x < 84 && inAt.tag === 'water', inAt && `afloat at x ${f1(inAt.x)}`);
  check('it swims the whole pond and walks out the far side', !!outAt && outAt.x >= 240 && outAt.x < 244 && last(R).x > 262 && !last(R).sw && last(R).tag !== 'water', outAt && `out at x ${f1(outAt.x)}, it ends at x ${f1(last(R).x)}`);
  check('afloat it stays at the surface: on the water, height 0, never in the air', wetSteps.every(l => l.tag === 'water' && l.z === 0 && l.g), `${wetSteps.length} steps afloat`);
  check('swimming is true on exactly the steps it is over deep water', L.every(l => l.sw === (l.tag === 'water')));
  check('splash is set on the step it goes in and the step it comes out, and on no other', L.filter(l => l.sp > 0).map(l => l.i).join() === [inAt.i, outAt.i].join() && near(inAt.sp, .3) && near(outAt.sp, .4), `in ${f2(inAt.sp)}, out ${f2(outAt.sp)}`);
  check('it is never in the hazard, never hurt, and no action plays', L.every(l => !l.haz && !l.hurt && !l.act));
  const safeWet = wetSteps.map(l => l.safe), ashore = L[inAt.i - 1];
  check('the last safe spot stays ashore while it swims, and follows it again on the far shore', safeWet.every(x => x === ashore.safe) && ashore.safe < 80 && last(R).safe > 240, `ashore at x ${f1(ashore.safe)} all the way across, then x ${f1(last(R).safe)}`);
  check('the rig is told it swims, at the surface: swim, afloat, a stroke as fast as it goes', wetSteps.every(l => l.rs.swim && l.rs.afloat && !l.rs.air && l.rs.vz === 0 && l.rs.stroke >= 0 && l.rs.stroke <= 1.01) && L.filter(l => !l.sw).every(l => !l.rs.swim && !l.rs.afloat));
  check('every number is one', R.nan === 0);
}

// --- 2. a body that does not swim ---
{
  const R = sim({ o: { swim: false }, go: () => east, steps: 600 });
  check('a body that does not swim is stopped at the water\'s edge', last(R).x < 80 && last(R).x > 70 && R.log.every(l => !l.sw && !l.haz && l.sp === 0), `it stands at x ${f1(last(R).x)}`);
  const jumpIn = (i, h, R) => { if (h.x > 62 && R.t === undefined) R.t = i; return { move: [1, 0], sprint: true, jumpPressed: i === R.t }; };   // a running jump from the shore
  const J = sim({ o: { swim: false }, go: jumpIn, steps: 420 });
  check('and a jump into the water is the hazard for it, as before', J.log.some(l => l.haz) && J.log.every(l => !l.sw), `in the hazard from step ${(first(J, l => l.haz) || {}).i}`);
  const S = sim({ go: jumpIn, steps: 200 }), sin = first(S, l => l.sw);
  check('the same jump by a body that swims ends afloat, with a harder splash than walking in', S.log.every(l => !l.haz) && last(S).sw && sin.sp > .6 && sin.x > 100 && S.log[sin.i - 1].z > 0 && !S.acts.length, `it comes down at x ${f1(sin.x)}, splash ${f2(sin.sp)}`);
  check('a map with no floor tags leaves a swimmer what it was', (() => { const map = new E.TileMap({ rows: [blank, blank, blank], legend: LEGEND, types: TYPES }), h = new E.Mover({ x: 40, y: 24, swim: true }); map.floorTags = null; for (let i = 0; i < 240; i++) h.update(DT, map, east); return !h.swimming && h.x > 100; })());
  check('with no map at all it steps without error', (() => { const h = new E.Mover({ x: 40, y: 24, swim: true }); try { for (let i = 0; i < 30; i++) h.update(DT, null, east); } catch (e) { return false; } return !h.swimming; })());
}

// --- 3. its speed afloat ---
{
  const sp = (o, c) => { const R = sim({ o, go: (i, h) => h.swimming ? c : east, steps: 900 }), inAt = first(R, l => l.sw); return R.log[inAt.i + 180].sw ? R.log[inAt.i + 180].v : NaN; };   // its speed a second and a half in
  const slow = sp({}, east), quick = sp({}, { move: [1, 0], sprint: true }), own = sp({ swimSpeed: 30, swimFast: 70 }, east), ownQ = sp({ swimSpeed: 30, swimFast: 70 }, { move: [1, 0], sprint: true }), half = sp({}, { move: [.3, 0] });
  check('it swims at swimSpeed: by default a little under its walk', near(slow, 42.5, .2), `${f1(slow)} a second (it walks at 50 and runs at 85)`);
  check('with sprint held it swims at swimFast: by default half as fast again', near(quick, 63.75, .2), `${f1(quick)} a second`);
  check('swimSpeed and swimFast are the game\'s to set', near(own, 30, .2) && near(ownQ, 70, .2), `${f1(own)} and ${f1(ownQ)}`);
  check('a light push on the stick swims slower', half < slow - 10 && half > 10, `${f1(half)} a second`);
  const A = sim({ go: () => east, steps: 300 }), inAt = first(A, l => l.sw);
  check('the water takes its run from it as it goes in', near(A.log[inAt.i - 1].v, 85, .5) && near(inAt.v, 51, .5) && A.log[inAt.i + 40].v < 43, `${f1(A.log[inAt.i - 1].v)} ashore, ${f1(inAt.v)} on the step it goes in, ${f1(A.log[inAt.i + 40].v)} a third of a second later`);
  const P = sim({ go: (i, h) => !h.swimming || h.x < 150 ? east : i < 500 ? still : east, steps: 520 }), W = sim({ o: { swim: false, x: 8 }, go: () => east, steps: 20 });
  check('it gathers way more slowly in the water than on land', P.log[499].v === 0 && P.log[509].v < W.log[9].v * .5 && P.log[509].v > 10, `ten steps from rest: ${f1(P.log[509].v)} a second afloat, ${f1(W.log[9].v)} ashore`);
  const T = sim({ go: (i, h) => !h.swimming ? east : h.x < 150 ? east : { move: [0, 1] }, steps: 900 }), turnAt = first(T, l => l.sw && l.x >= 150), done = T.log.find(l => l.i > turnAt.i && Math.abs(l.facing - Math.PI / 2) < .05);
  const G = sim({ o: { swim: false, x: 8 }, go: i => i < 100 ? east : { move: [0, 1] }, steps: 300 }), gd = G.log.find(l => l.i >= 100 && Math.abs(l.facing - Math.PI / 2) < .05);
  check('and turns more slowly', !!done && !!gd && done.i - turnAt.i > (gd.i - 100) * 2, done && gd && `a quarter turn takes ${done.i - turnAt.i} steps afloat, ${gd.i - 100} ashore`);
  const D = sim({ go: (i, h) => !h.swimming ? east : h.x < 150 ? east : still, steps: 900 }), stopAt = first(D, l => l.sw && l.x >= 150), rest = D.log.find(l => l.i > stopAt.i && l.v === 0);
  check('left alone it drifts to a stop, and floats where it is', !!rest && rest.i - stopAt.i > 20 && last(D).sw && last(D).x === rest.x, rest && `it drifts ${f1(rest.x - stopAt.x)} in ${rest.i - stopAt.i} steps`);
}

// --- 4. the other ways in ---
{
  const F = sim({ rows: TOWER, o: { x: 40, y: 56, z: 220 }, go: () => east, steps: 500 }), fin = first(F, l => l.sw);
  check('a fall from a height into the water: no hurt, no roll, the hardest splash', !!fin && near(fin.sp, 1) && F.log.every(l => !l.hurt && !l.haz && l.act !== 'roll') && F.log[fin.i - 1].z > 0, fin && `it falls ${f1(Math.max(...F.log.map(l => l.z)))} and is afloat at step ${fin.i}, splash ${f2(fin.sp)}`);
  const N = sim({ rows: TOWER, o: { x: 40, y: 56, z: 220, swim: false }, go: () => east, steps: 500 });
  check('the same fall is the hazard for a body that does not swim', N.log.some(l => l.haz));
  const Ro = sim({ go: (i, h) => { if (i === 60) h.dodge(0, 60); return i < 60 ? east : still; }, steps: 400 }), rin = first(Ro, l => l.sw);
  check('a roll into the water ends there, afloat', Ro.acts.includes('roll') && !!rin && !last(Ro).act && last(Ro).sw && Ro.log.every(l => !l.haz), rin && `it rolls from x ${f1(Ro.log[60].x)} and is afloat at x ${f1(rin.x)}`);
  const Dv = sim({ o: { acrobatics: true }, go: (i, h, R) => { if (h.x > 62 && R.t === undefined) R.t = i; if (i === R.t + 15) R.dove = h.dive(0); return { move: [1, 0], sprint: true, jumpPressed: i === R.t }; }, steps: 200 }), din = first(Dv, l => l.sw);
  check('a dive into the water ends afloat, the trick over', Dv.dove === true && Dv.log.some(l => l.trick === 'dive') && !!din && Dv.log[din.i - 1].trick === 'dive' && Dv.log.filter(l => l.sw).every(l => !l.trick && l.z === 0) && last(Dv).sw && Dv.log.every(l => !l.haz && !l.hurt), din && `it dives in at x ${f1(din.x)}, splash ${f2(din.sp)}`);
  // down a wall it climbs: out of the water onto the cliff, up it, and down again
  const C = sim({ rows: CLIFF, o: { climbAny: true }, go: (i, h, R) => { if (!h.swimming && !h.wall) return east; if (h.swimming) { if (h.x < 152) return east; R.t0 = R.t0 === undefined ? i : R.t0; return i === R.t0 + 5 ? { move: [1, 0], jumpPressed: true } : R.t1 !== undefined ? still : east; } R.t1 = R.t1 === undefined ? i : R.t1; return i < R.t1 + 120 ? { move: [0, -1] } : { move: [0, 1] }; }, steps: 1400 });
  const on = first(C, l => l.wall), top = Math.max(...C.log.map(l => l.z)), back = on && C.log.find(l => l.i > on.i && l.sw);
  check('a jump press at a wall it climbs takes hold of it from the water', !!on && !on.sw && C.log[on.i - 1].sw, on && `it takes hold at step ${on.i}`);
  check('and climbing down the wall into the water it swims again', !!back && top > 20 && last(C).sw && C.log.every(l => !l.haz), back && `it climbs to ${f1(top)} and is afloat again at step ${back.i}`);
}

// --- 5. a jump press afloat ---
{
  const press = (rows, o = {}) => sim({ rows, o, go: (i, h, R) => { if (!h.swimming) return R.t === undefined ? east : still; if (h.x < 153) return east; R.t = R.t === undefined ? i : R.t; return i === R.t + 5 ? { move: [1, 0], jumpPressed: true } : still; }, steps: 1100 });
  const B = press(BANK), up = first(B, l => l.act === 'climbUp');
  check('a jump press at a bank in reach climbs out onto it', !!up && !up.sw && near(last(B).z, 12) && last(B).x > 160 && !last(B).sw && B.log.every(l => !l.haz), up && `it stands on the bank at (${f1(last(B).x)}, ${f1(last(B).z)})`);
  check('and the step it leaves the water has its splash', !!up && up.sp >= .4);
  const H = press(HIGH), hop = first(H, l => !l.sw && l.i > first(H, q => q.sw).i);
  check('a bank past its reach is not climbed: it hops off the surface and comes down afloat', !H.acts.includes('climbUp') && !!hop && Math.max(...H.log.map(l => l.z)) > 5 && Math.max(...H.log.map(l => l.z)) < 14 && last(H).sw && last(H).z === 0, `the hop reaches ${f1(Math.max(...H.log.map(l => l.z)))}`);
  const H2 = press(HIGH, { swimReach: 40 });
  check('swimReach is the game\'s to set: with 40 it climbs the same bank', H2.acts.includes('climbUp') && near(last(H2).z, 36));
  const H3 = press(BANK, { climb: false });
  check('a body that climbs no ledges hops there too', !H3.acts.includes('climbUp') && last(H3).sw);
  const O = sim({ go: (i, h) => !h.swimming && i < 400 ? east : i === 500 ? { jumpPressed: true } : still, steps: 800 }), air = span(O, l => l.i > 500 && !l.sw), sps = span(O, l => l.i >= 500 && l.sp > 0);
  check('in open water a jump press hops: off the surface, back into it, a splash each way', air.length > 20 && air.length < 60 && last(O).sw && sps.length === 2 && sps[0].i === 500 && !sps[0].sw && sps[1].sw && O.log.every(l => !l.haz), `${air.length} steps in the air, splashes at steps ${sps.map(l => l.i).join(' and ')}`);
}

// --- 6. what it does not do afloat ---
{
  const got = {}, R = sim({ o: { acrobatics: true, grab: true }, things: [new E.Body({ x: 74, y: 44, r: 4 })], go: (i, h, R) => { if (i === 300) { got.dodge = h.dodge(0); got.dive = h.dive(0); got.take = h.take(R.things[0], 30); } return h.x < 86 ? east : i < 320 ? { crouch: true } : still; }, steps: 500 });
  const dry = new E.Mover({ x: 62, y: 56, r: 5, grab: true, swim: true }); dry.update(DT, R.map, {});
  check('afloat a dodge, a dive and a pick-up are refused', R.log[300].sw && got.dodge === null && got.dive === false && got.take === false && !R.acts.length && !R.hero.holding && !R.things[0].heldBy, `the box is ${f1(Math.hypot(R.things[0].x - R.log[300].x, R.things[0].y - R.log[300].y))} away`);
  check('the same box from the shore, as far away, is picked up', dry.take(R.things[0], 30) === true && dry.holding === R.things[0]);
  check('and crouch does nothing', span(R, l => l.sw).every(l => !l.crouch && !l.rs.crouch));
  const box = new E.Body({ x: 58, y: 56, r: 4 }), C = sim({ o: { grab: true }, things: [box], go: (i, h) => { if (i === 5) got.lift = h.take(box, 30); if (i === 120) got.held = h.holding; return i < 80 ? still : east; }, steps: 500 });
  const inAt = first(C, l => l.sw);
  check('what it carried is let go at the water\'s edge: its hands are wanted', got.lift === true && got.held === box && !!inAt && !C.hero.holding && !box.heldBy && last(C).sw && C.log.every(l => !l.haz), inAt && `it goes in at step ${inAt.i} and the box comes to rest at x ${f1(box.x)}`);
  const L = sim({ o: { lively: true }, go: (i, h) => h.x < 150 ? east : still, steps: 2400 });
  check('left alone afloat a lively body does not fidget, teeter or lean: it floats', span(L, l => l.sw).every(l => !L.hero.fidget) && !L.hero.fidget && !L.hero.teetering && !L.hero.pushing && !L.hero.panting && last(L).sw);
}

// --- 7. hits afloat ---
{
  const got = {}, K = sim({ go: (i, h) => { if (i === 500) got.hit = h.knock([-1, 0]); return h.x < 150 && i < 500 ? east : i > 500 ? east : still; }, steps: 800 });
  const fl = span(K, l => l.stun > 0), after = K.log.find(l => l.i > 500 && l.stun === 0);
  check('a hit afloat lands: a flinch with no control, shoved along the surface', got.hit === true && fl.length > 20 && fl.every(l => l.sw && l.z === 0 && l.g) && K.log[505].x < K.log[499].x, `${fl.length} steps of flinch, shoved ${f1(K.log[499].x - Math.min(...fl.map(l => l.x)))} back`);
  check('the rig shows the flinch in the water: swim, hurt, a wince', fl.every(l => l.rs.swim && l.rs.hurt && l.rs.expr === 'wince'));
  check('and it has its control back after', !!after && last(K).sw && last(K).x > after.x + 5 && K.log.every(l => !l.haz));
  const D = sim({ go: (i, h) => { if (i === 500) got.down = h.knock([-1, 0], { down: true }); return h.x < 150 && i < 500 ? east : still; }, steps: 800 });
  check('a hard hit afloat is a flinch too: it is not thrown on its back in the water', got.down === true && D.log.every(l => !l.down && !l.act) && span(D, l => l.i > 500).every(l => l.z === 0 && l.sw));
  const T = sim({ go: (i, h) => { if (i === 60) got.thrown = h.knock([1, 0], { down: true, speed: 160 }); return i < 60 ? east : still; }, steps: 500 }), tin = first(T, l => l.sw);
  check('thrown into the water by a hard hit it comes up flinching, not lying', got.thrown === true && !!tin && T.log[tin.i - 1].down && !tin.down && tin.stun >= .2 && span(T, l => l.sw).every(l => !l.down) && last(T).sw && last(T).stun === 0 && T.log.every(l => !l.haz), tin && `in at step ${tin.i}, x ${f1(tin.x)}`);
}

// --- 8. stamina ---
{
  const R = sim({ o: { staminaMax: 100, tire: { swim: 50 } }, go: (i, h) => h.inHazard ? still : east, steps: 700 }), inAt = first(R, l => l.sw), haz = first(R, l => l.haz);
  check('tire.swim spends stamina afloat, and out of it the body goes under: the hazard', !!haz && near((haz.i - inAt.i) * DT, 2, .05) && haz.st === 0 && R.hero.exhausted, haz && `under after ${f2((haz.i - inAt.i) * DT)} s`);
  const safe = R.hero.lastSafe.x; R.hero.respawn();
  check('respawn() puts it back ashore, on its feet', R.hero.x === safe && safe < 80 && !R.hero.swimming && !R.hero.inHazard && R.hero.onGround);
  const F = sim({ o: { staminaMax: 100, stamina: 10 }, go: (i, h) => h.x < 150 ? east : still, steps: 900 });
  check('with no tire.swim floating refills its stamina', last(F).st > 60 && last(F).sw && F.log.every(l => !l.haz), `from 10 to ${f1(last(F).st)}`);
  const S = sim({ o: { staminaMax: 100 }, go: (i, h) => h.swimming ? { move: [1, 0], sprint: true } : east, steps: 600 }), s0 = first(S, l => l.sw), s1 = S.log[s0.i + 240];
  check('sprinting afloat spends stamina as sprinting does', near(s0.st - s1.st, 14, .3), `${f1(s0.st - s1.st)} in 2 s`);
  const X = sim({ o: { staminaMax: 100, stamina: 3, staminaRegen: 0 }, go: (i, h) => h.swimming ? { move: [1, 0], sprint: true } : east, steps: 500 }), x0 = first(X, l => l.sw), spent = X.log.find(l => l.st === 0), sl = span(X, l => l.sw && spent && l.i > spent.i + 60);
  check('out of breath it swims on at swimSpeed, and is not the hazard for it', !!spent && X.log[spent.i - 1].v > 50 && sl.length > 100 && sl.every(l => near(l.v, 42.5, .2)) && X.hero.exhausted && X.log.every(l => !l.haz), spent && `out of breath ${spent.i - x0.i} steps in, then ${f1(last(X).v)} a second`);
}

// --- 9. which water; the map changed under it; several bodies ---
{
  const A = sim({ rows: MIXED, o: { swim: ['swamp'] }, go: () => east, steps: 1200 });
  check('swim: [\'swamp\'] swims the swamp and is stopped at the water', A.log.some(l => l.sw && l.tag === 'swamp') && last(A).x < 160 && last(A).x > 150 && last(A).tag === 'swamp' && A.log.every(l => !l.haz), `it ends afloat at x ${f1(last(A).x)}`);
  const B = sim({ rows: MIXED, go: () => east, steps: 600 });
  check('swim: true is water only: the swamp stops it', last(B).x < 80 && B.log.every(l => !l.sw));
  const C = sim({ rows: MIXED, o: { swim: ['swamp', 'water'] }, go: () => east, steps: 1500 });
  check('both tags swim both, and the lava past them still stops it', C.log.some(l => l.sw && l.tag === 'swamp') && C.log.some(l => l.sw && l.tag === 'water') && last(C).x < 240 && last(C).x > 230 && last(C).sw && C.log.every(l => !l.haz));
  const Lv = sim({ rows: MIXED, o: { swim: ['swamp', 'water'] }, go: (i, h, R) => { if (h.x > 225 && R.t === undefined) R.t = i; return i === R.t ? { move: [1, 0], jumpPressed: true } : east; }, steps: 1500 });
  const lh = first(Lv, l => l.haz);
  check('lava is no water: a hop off the water into it is the hazard', !!lh && !lh.sw && lh.tag === 'lava', lh && `in the hazard at x ${f1(lh.x)}`);
  const Sh = sim({ rows: SHALLOW, go: () => east, steps: 800 }), wade = span(Sh, l => l.x >= 84 && l.x < 156), deep = first(Sh, l => l.sw);
  check('shallow water (tagged, not blocked) is walked, and the deep water past it swum', wade.length > 100 && wade.every(l => !l.sw && l.tag === 'water') && !!deep && deep.x >= 160 && deep.x < 164, deep && `it wades to x ${f1(deep.x)}`);
  // the map changed under it
  const Dr = sim({ go: (i, h, R) => { if (i === 500) for (let cy = 1; cy <= 5; cy++) for (let cx = 5; cx < 15; cx++) R.map.setFloor(cx, cy, 'mud', false); return h.x < 150 ? east : still; }, steps: 700 });
  check('the pond drained under it (map.setFloor): it stands on the floor at once', Dr.log[499].sw && !Dr.log[500].sw && Dr.log[500].sp >= .4 && !last(Dr).sw && Dr.log.every(l => !l.haz));
  const Fl = sim({ rows: [blank, blank, blank, row('..@'), blank, blank, blank], go: (i, h, R) => { if (i === 200) for (let cy = 1; cy <= 5; cy++) for (let cx = 1; cx < 12; cx++) R.map.setFloor(cx, cy, 'water', true); return still; }, steps: 400 });
  check('the floor flooded under it: afloat at once, and not the hazard', !Fl.log[199].sw && Fl.log[200].sw && last(Fl).sw && Fl.log.every(l => !l.haz));
  const Bk = sim({ go: (i, h, R) => { if (i === 500) for (let cy = 1; cy <= 5; cy++) for (let cx = 5; cx < 15; cx++) R.map.block(cx, cy, false); return h.x < 150 ? east : still; }, steps: 700 });
  check('map.block(cx, cy, false) makes the water shallow: it stands', Bk.log[499].sw && !Bk.log[500].sw && !last(Bk).sw);
  // two swimmers and a walker on one map
  const s2 = new E.Mover({ x: 40, y: 40, r: 5, swim: true }), wk = new E.Mover({ x: 40, y: 72, r: 5 }); s2.go = wk.go = () => east;
  const M = sim({ others: [s2, wk], go: () => east, steps: 400 });
  check('two swimmers and a walker on one map: the swimmers swim, the walker is stopped, the map is untouched', last(M).sw && s2.swimming && !wk.swimming && wk.x < 80 && M.map.blocked[3 * M.map.w + 6] === 1 && !M.map._wet && !wk.inHazard);
  const held = new E.Mover({ x: 100, y: 56, r: 5, swim: true }); held.heldBy = {};
  for (let i = 0; i < 10; i++) held.update(DT, M.map, {});
  check('a body carried over the water is not afloat', !held.swimming);
}

// --- 10. the figure ---
{
  const snap = {}, R = sim({ go: (i, h) => east, steps: 1100, each: (i, h, rs, R) => { if (i === 60) snap.dry = R.rig.J.head[2] - R.rig.J.hipC[2]; if (i === 500) { snap.wet = R.rig.J.head[2] - R.rig.J.hipC[2]; snap.hip = R.rig.J.hipC[2]; snap.afl = R.rig._afl; } if (i === 1090) { snap.out = R.rig.J.head[2] - R.rig.J.hipC[2]; snap.hipOut = R.rig.J.hipC[2]; } } });
  check('afloat the figure lies level in the water, its hips under the surface', snap.wet < 5 && snap.hip < 0 && snap.afl === true, `its head ${f1(snap.wet)} over its hips (${f1(snap.dry)} standing), hips at ${f1(snap.hip)}`);
  check('ashore again it stands as it stood', near(snap.out, snap.dry, 1.5) && snap.hipOut > 5, `its head ${f1(snap.out)} over its hips`);
  // a wall near it: the figure lies clear of it, its head first, then its feet
  const wx = (R, k) => R.rig.x + R.rig.worldOffset(R.rig.J[k])[0], track = (i, h, rs, R) => { R.t.push({ i, sw: h.swimming, f: h.facing, x: h.x, head: wx(R, 'head') + R.rig.o.headR, feet: Math.max(wx(R, 'footL'), wx(R, 'footR')), room: rs.room }); };
  const P = sim({ rows: CLIFF, go: () => east, steps: 700, each: (i, h, rs, R) => { (R.t = R.t || []); track(i, h, rs, R); } }), pe = P.t[P.t.length - 1], open = P.t.find(q => q.sw && q.x > 100 && q.x < 110);
  check('swum up to a wall it lies with its head at the wall, not in it', pe.sw && near(pe.x, 155, .1) && pe.head <= 160.5 && pe.head > 156 && pe.room && pe.room[0] === 5, `the wall is at 160, its head reaches ${f1(pe.head)} (${f1(pe.x + 17)} with no wall there)`);
  check('in open water it is told of no wall and lies where it is', !!open && open.room && open.room[0] === undefined && open.room[1] === undefined && near(open.head - open.x, 17, 1.2), open && `its head ${f1(open.head - open.x)} ahead of its middle`);
  const bare = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 }); let bareFeet = 0;   // the same figure, told of no wall
  const Bk = sim({ rows: CLIFF, o: { x: 154, y: 56, facing: Math.PI }, go: () => still, steps: 160, each: (i, h, rs, R) => { (R.t = R.t || []); track(i, h, rs, R); bare.update(DT, Object.assign({}, rs, { room: undefined })); bareFeet = Math.max(bare.x + bare.worldOffset(bare.J.footL)[0], bare.x + bare.worldOffset(bare.J.footR)[0]); } }), be = Bk.t.slice(-60);
  check('afloat with its back to a wall, its feet stay out of it', be.every(q => q.sw && q.feet <= 160.5 && q.room && q.room[1] === 6 && q.room[0] === undefined) && bareFeet > 165, `the wall is at 160, its feet reach ${f1(Math.max(...be.map(q => q.feet)))} (${f1(bareFeet)} told of no wall)`);
  const Tn = sim({ rows: CLIFF, go: i => i < 560 ? east : west, steps: 760, each: (i, h, rs, R) => { (R.t = R.t || []); track(i, h, rs, R); } }), tn = Tn.t.filter(q => q.i >= 560);
  check('turning at the wall to swim away, neither end of it goes into the wall', tn.every(q => q.sw) && Math.max(...tn.map(q => Math.max(q.head, q.feet))) <= 160.5 && tn[tn.length - 1].x < 120, `head and feet reach ${f1(Math.max(...tn.map(q => Math.max(q.head, q.feet))))} at most over the turn`);
  // drawn: a swimmer in mid-stroke, in every view
  const VIEWS = ['iso', 'threequarter', 'topdown', 'brawler', 'side', 'overhead'], res = {};
  const W = sim({ go: (i, h, R) => { if (h.x >= 150) R.t = R.t === undefined ? i : R.t; return R.t === undefined ? east : { move: [Math.cos((i - R.t) / 50), Math.sin((i - R.t) / 50)] }; }, steps: 640 }), D = sim({ o: { swim: false, x: 8 }, go: () => east, steps: 60 });
  let err = null, dbl = 0, late = 0, faint = 0, ringPx = 0, left = 0, dryFaint = 0;
  const RING = '#dceeff';
  for (const v of VIEWS) {
    try {
      const g = pen(); W.rig.draw(g, 100, 100, E.VIEWS[v]);
      // under the surface: alpha .3, not a ring's colour; drawn before anything that is whole
      const under = g.calls.filter(c => c.a < 1 && c.c !== RING), seen = new Set(), whole = g.calls.findIndex(c => c.a === 1); faint += under.length;
      for (const c of under) { const k = c.x + ',' + c.y; if (seen.has(k) || c.w !== 1 || c.h !== 1 || !near(c.a, .3)) dbl++; seen.add(k); }
      if (g.calls.lastIndexOf(under[under.length - 1]) > whole) late++;
      ringPx += g.calls.filter(c => c.a < 1 && c.c === RING).length; if (g.globalAlpha !== 1) left++;
      const d = pen(); D.rig.draw(d, 100, 100, E.VIEWS[v]); dryFaint += d.calls.filter(c => c.a < 1).length;
      res[v] = under.length;
    } catch (e) { err = v + ': ' + e.message; }
  }
  check('a swimmer is drawn in every view without error', !err && W.hero.swimming, err || VIEWS.map(v => `${v} ${res[v]}`).join(', ') + ' pixels under the surface');
  check('what is under the surface is seen through the water: each pixel once, however many parts cross it', faint > 300 && dbl === 0, `${faint} pixels over the six views, ${dbl} drawn twice`);
  check('and it lies under all that is above the water', late === 0);
  check('rings spread over the surface, and the surface\'s own alpha is put back', ringPx > 20 && left === 0, `${ringPx} ring pixels`);
  check('a figure on land is drawn as before: nothing faint', dryFaint === 0);
  const gi = pen({ _info: true, _mat: '#010203' }); W.rig.draw(gi, 100, 100, E.VIEWS.iso);
  check('in the lighting\'s info pass it is drawn whole: no alpha, no rings', gi.calls.length > 50 && gi.calls.every(c => c.a === 1));
  E.style.trans = 'dither';
  const gd = pen(); W.rig.draw(gd, 100, 100, E.VIEWS.threequarter); E.style.trans = 'alpha';
  check('in the \'dither\' style nothing is translucent: every other pixel under the surface instead', gd.calls.length > 50 && gd.calls.every(c => c.a === 1));
  // a classic-style rig swims too (its own draw)
  const cl = new E.Humanoid({ style: 'classic', seed: 3 }); let cerr = null;
  try { for (let i = 0; i < 60; i++) cl.update(DT, W.hero.rigState()); for (const v of VIEWS) cl.draw(pen(), 100, 100, E.VIEWS[v]); } catch (e) { cerr = e.message; }
  check('a classic-style figure swims and draws without error', !cerr && Object.values(cl.J).every(j => j.every(Number.isFinite)), cerr);
}

// --- 11. random input and random hits ---
{
  const ROWS = ['..........................', '..~~~~~~~~....aaa.....TT..', '..~~~~~~~~....aaa..~~~TT..', '..~~~~~~~~bb......~~~~~~..', '..@.~~~~~~bb..cc..~~~~~~..', '....~~~~~~....cc..~~~~~~..', '..aa~~~~~~.........~~~~...', '..aa..........#...........', '..........................'];
  const rnd = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const run = seed => {
    const r = rnd(seed), box = new E.Body({ x: 60, y: 120, r: 4 }); let c = {}, bad = 0, err = null, wetN = 0, hazN = 0, air = 0;
    const R = sim({ rows: ROWS, o: { climbAny: true, glide: true, acrobatics: true, grab: true, lively: true, staminaMax: 100 }, things: [box], steps: 24000, go: (i, h, R) => {
      if (i % 24 === 0) { const a = r() * Math.PI * 2, m = r() < .15 ? 0 : r() < .5 ? .5 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: r() < .3, crouch: r() < .1 }; }
      const q = r(); let jp = q < .02;
      try {
        if (q > .99) h.knock(r() * 6.28, r() < .4 ? { down: true } : {}); else if (q > .985) h.dodge(r() * 6.28); else if (q > .98) h.dive(); else if (q > .975) h.take(box, 12); else if (q > .972) h.toss();
        if (h.inHazard) h.respawn();
      } catch (e) { err = err || e.message; }
      return Object.assign({}, c, { jumpPressed: jp });
    }, each: (i, h, rs, R) => { if (h.swimming) { wetN++; if (R.map.floorAt(h.x, h.y) !== 'water' || h.z >= .5 || h.wall || h.action) bad++; } if (h.inHazard) hazN++; if (!h.onGround) air++; } });
    return { R, bad, err, wetN, hazN, air, sum: R.log.reduce((a, l) => a + l.x * 3 + l.y * 7 + l.z, 0) };
  };
  let A = null, threw = null; try { A = run(12345); } catch (e) { threw = e.stack.split('\n').slice(0, 3).join(' | '); }
  check('24000 random steps with every option on: no error', !threw && !A.err, threw || (A && A.err));
  if (A) {
    check('no number that isn\'t one, in the body or the figure', A.R.nan === 0, `${A.R.nan}`);
    check('it is afloat only over deep water, at the surface, free of walls and actions', A.bad === 0 && A.wetN > 2000, `${A.wetN} steps afloat, ${A.air} in the air`);
    check('water is never the hazard for it', A.hazN === 0, `${A.hazN} steps in the hazard`);
    const B = run(12345), C = run(777);
    check('the same seed gives the same run, another seed another', B.sum === A.sum && C.sum !== A.sum && !C.err && C.bad === 0 && C.R.nan === 0 && C.hazN === 0);
  }
  check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\n${problems.length} problem(s):\n  ${problems.join('\n  ')}\n` : '\nMover swimming: all checks passed.\n');
process.exit(problems.length ? 1 : 0);
