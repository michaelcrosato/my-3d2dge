// The Mover's sweep suite (engine/my-3d2dge.js, sections 13 and 17c): the places a free-roaming hero must never end up,
// scripted with no browser. Each case here was found by a sweep of random maps and random input.
//   1. a hop down: onto the spot the map lets it stand on (clear of the ledge's own wall and of a taller wall's foot, with
//      no shove after), and not into deep water
//   2. deep water: a landing with its centre over it is in the hazard, whichever step it crossed the bank in; no landing
//      roll and no dodge start there; climbing down a wall into it, or letting go of the wall at floor level, counts too
//   3. the last safe spot: known from its first step, so a hero that jumps at once can still be put back
//   4. taking hold of a wall (climbAny): in front of the face it holds, never off its end; the map's edge is not a wall
//      to hold, to turn onto or to climb; a turn round an outer corner never ends inside a wall
//   5. the map's push out of a wall, in both editions: a body in the air leaves over blocked floor when that is the near
//      side (water stops walkers, not jumpers); a walker still leaves by the floor
//   6. the sweep: random maps, random input, every option set, three step lengths: never in a wall, out of the map or
//      standing on water unnoticed; no shove but the ones the engine means (a nudge onto the bank, a lunge to a wall, a
//      turn round a corner)
// Usage: node tools/moves/mover-sweep.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const f1 = v => (+v).toFixed(1), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 2: { h: 12 }, 3: { h: 24 }, 4: { h: 100 }, 5: { h: 36 }, 6: { h: 48 } };
const LEGEND = { a: 2, b: 3, T: 4, c: 5, d: 6, '~': { floor: 'water', block: true } };
const row = (s, n = 12) => s + '.'.repeat(n - s.length), blank = row('');
const mk = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const cellAt = (map, b) => map.cell(Math.floor(b.x / map.T), Math.floor(b.y / map.T));
const overWater = (map, b) => { const cx = Math.floor(b.x / map.T), cy = Math.floor(b.y / map.T); return map.cell(cx, cy) === 0 && !!map.blocked[cy * map.w + cx]; };
/** in a wall it could not stand on, or outside the map */
const inWall = (map, b) => { const c = cellAt(map, b); return c < 0 || (c > 0 && map.types[c].h > b.z + 2.01); };
const DTS = [1 / 120, 1 / 60, 1 / 30];

console.log('1. a hop down');
{
  // a top 36 high (columns 0 to 2, its edge at x 48); the hero walks to the edge and jumps. After a hop it stands still, so
  // any move then is a shove
  const hop = (rows, y, DT = 1 / 120, dir = [1, 0]) => {
    const map = mk(rows), h = new E.Mover({ x: 30, y, z: 36 }), R = { map, h, hop: false, wet: 0, hazard: false, wall: 0, shove: 0, stood: null };
    let px = h.x, py = h.y;
    for (let i = 0; i < 3 / DT; i++) {
      const was = !!h.action;
      h.update(DT, map, { move: R.hop ? [0, 0] : dir, jumpPressed: !R.hop && !h.action && h.onGround && h.z > 30 && h.x > 42 });
      if (h.action && h.action.name === 'hopDown') R.hop = true;
      if (R.hop && was && !h.action) R.stood = map.standable(h.x, h.y, h.z, 5);   // (the step the hop ends on)
      else if (R.hop && !h.action) R.shove = Math.max(R.shove, Math.hypot(h.x - px, h.y - py));
      if (!h.action && inWall(map, h)) R.wall++;
      if (!h.action && h.onGround && h.z <= 2 && overWater(map, h) && !h.inHazard) R.wet++;
      if (h.inHazard) { R.hazard = true; break; }
      px = h.x; py = h.y;
    }
    return R;
  };
  const FLOOR = [blank, row('ccc'), row('ccc'), row('ccc'), blank], WATER = [blank, row('ccc~~~~~~~'), row('ccc~~~~~~~'), row('ccc~~~~~~~'), blank];
  const FOOT = [blank, row('ccc'), row('cccT'), row('ccc'), blank];   // a wall 100 high beside the spot a hop from y 30 comes down on
  const STRIP = [blank, row('ccc~~~~~~~'), row('ccc.~~~~~~'), row('ccc~~~~~~~'), blank];   // one cell of floor in the water under the edge
  for (const DT of DTS) {
    const A = hop(FLOOR, 40, DT), B = hop(WATER, 40, DT), C = hop(FOOT, 30, DT), D = hop(FLOOR, 24, DT, [.6, .8]), F = hop(STRIP, 40, DT), n = Math.round(1 / DT);
    check(`at ${n} steps a second: onto open floor it hops down and stands there`, A.hop && !A.hazard && A.h.onGround && near(A.h.z, 0) && A.stood === true && A.shove < .01 && !A.wall, `at ${f1(A.h.x)}, ${f1(A.h.y)}`);
    check(`at ${n}: over deep water there is no hop down: it jumps, and its landing is in the hazard`, !B.hop && B.hazard && !B.wet, `hop ${B.hop}, hazard ${B.hazard}, unnoticed steps on water ${B.wet}`);
    check(`at ${n}: beside the foot of a taller wall it comes down clear of the wall, and nothing shoves it after`, C.hop && C.stood === true && C.shove < .01 && !C.wall && C.h.y <= 27.01, `hop ${C.hop}, stood ${C.stood}, shove ${f1(C.shove)}, at y ${f1(C.h.y)}`);
    check(`at ${n}: leaving the edge at a slant it still hops down, clear of the ledge's own wall`, D.hop && D.stood === true && D.shove < .01 && !D.wall && D.h.x >= 52.9, `hop ${D.hop}, stood ${D.stood}, shove ${f1(D.shove)}, at x ${f1(D.h.x)}`);
    check(`at ${n}: onto one cell of floor in the water it hops down and stands on it`, F.hop && F.stood === true && !F.hazard && !F.wet && F.shove < .01, `hop ${F.hop}, stood ${F.stood}, hazard ${F.hazard}`);
  }
}

console.log('2. deep water');
{
  // a running jump at water, taking off a tenth of a unit later each time, so the landings straddle the bank (x 96): each
  // run ends on the bank or in the hazard, never standing on water
  const SHORE = [blank, row('......~~~~~~'), row('......~~~~~~'), row('......~~~~~~'), blank];
  let crossedAll = 0;
  for (const DT of DTS) {
    let wet = 0, hazard = 0, bank = 0, rolled = 0, crossed = 0;
    for (let k = 0; k < 120; k++) {
      const map = mk(SHORE), h = new E.Mover({ x: 20, y: 40 }), jx = 34 + k * .1; let px = h.x, pz = 0, jumped = false, landed = 0;
      for (let i = 0; i < 2.5 / DT && landed < 6; i++) {
        const press = !jumped && h.onGround && h.x > jx; if (press) jumped = true;
        h.update(DT, map, { move: [landed ? 0 : 1, 0], jumpPressed: press });
        if (h.onGround && h.z <= 2 && overWater(map, h) && !h.inHazard) wet++;
        if (h.inHazard) { hazard++; if (h.action) rolled++; if (pz > 2 && px < 96) crossed++; if (h.dodge(0) !== null) rolled++; break; }
        if (jumped && h.onGround && pz > 0) bank++;
        if (jumped && h.onGround) landed++;
        px = h.x; pz = h.z;
      }
    }
    crossedAll += crossed;
    check(`at ${Math.round(1 / DT)} steps a second: 120 jumps that land around the bank: none stands on the water unnoticed, no roll or dodge starts in it`, !wet && !rolled && hazard > 10 && bank > 10 && hazard + bank === 120, `${hazard} in the hazard (${crossed} crossed the bank in the landing step), ${bank} on the bank, ${wet} unnoticed`);
  }
  check('some of those landings crossed the bank in the very step they came down', crossedAll > 0, `${crossedAll}`);
  // off a top 36 high at a run: onto floor it rolls; into water it does not (the game puts it back)
  const offTop = rows => { const map = mk(rows), h = new E.Mover({ x: 30, y: 40, z: 36 }), R = { roll: false, hazard: false, rollIn: false }; for (let i = 0; i < 300; i++) { h.update(1 / 120, map, { move: [1, 0] }); if (h.action && h.action.name === 'roll') { R.roll = true; if (h.inHazard) R.rollIn = true; } if (h.inHazard) R.hazard = true; } return R; };
  const dry = offTop([blank, row('ccc'), row('ccc'), row('ccc'), blank]), wetT = offTop([blank, row('ccc~~~~~~~'), row('ccc~~~~~~~'), row('ccc~~~~~~~'), blank]);
  check('running off a top: a landing roll on floor, none in water', dry.roll && !dry.hazard && wetT.hazard && !wetT.rollIn && !wetT.roll, `floor: roll ${dry.roll}; water: hazard ${wetT.hazard}, roll ${wetT.roll}`);
  // a wall with water at its foot: climbing down into the water, and letting go just above it
  const POOL = [blank, row('..~T'), row('..~T'), row('..~T'), blank];   // the wall's face at x 48, water under it
  const onWall = () => { const map = mk(POOL), h = new E.Mover({ x: 42, y: 40, z: 30, climbAny: true }); h.onGround = false; h.update(1 / 120, map, { move: [0, 0], jumpPressed: true }); return { map, h }; };
  {
    const { map, h } = onWall(), held = !!h.wall; let at = -1, wet = 0;
    for (let i = 0; i < 400 && at < 0; i++) { h.update(1 / 120, map, { move: [0, 1] }); if (h.onGround && overWater(map, h) && !h.inHazard) wet++; if (h.inHazard) at = i; }
    check('climbing down a wall into deep water is a landing in the hazard, on the step it reaches the water', held && at > 0 && !wet && h.onGround && near(h.z, 0), `held ${held}, hazard after ${at} steps, unnoticed ${wet}`);
  }
  {
    const { map, h } = onWall(); let wet = 0, let2 = false, hz = false;
    for (let i = 0; i < 400 && !hz; i++) { const go = h.wall && h.z < 1.6; h.update(1 / 120, map, { move: [0, 1], crouch: go }); if (go) let2 = true; if (!h.wall && h.onGround && overWater(map, h) && !h.inHazard) wet++; hz = h.inHazard; }
    check('letting go of the wall at floor level over deep water is in the hazard too', let2 && hz && !wet, `let go ${let2}, hazard ${hz}, unnoticed ${wet}`);
  }
}

console.log('3. the last safe spot');
{
  const map = mk([blank, row('....~~~~~~~~'), row('....~~~~~~~~'), row('....~~~~~~~~'), blank]), h = new E.Mover({ x: 52, y: 40 });
  check('none before its first step', h.lastSafe === null);
  h.update(1 / 120, map, { move: [1, 0], jumpPressed: true });
  check('a jump on its very first step: the spot it started on is its last safe one', !!h.lastSafe && near(h.lastSafe.x, 52) && near(h.lastSafe.y, 40) && !h.onGround, h.lastSafe ? `${f1(h.lastSafe.x)}, ${f1(h.lastSafe.y)}` : 'none');
  let hz = false; for (let i = 0; i < 300 && !hz; i++) { h.update(1 / 120, map, { move: [1, 0] }); hz = h.inHazard; }
  h.respawn();
  check('it lands in the water and respawn() puts it back there', hz && near(h.x, 52) && near(h.y, 40) && near(h.z, 0) && !h.inHazard && h.onGround, `${f1(h.x)}, ${f1(h.y)}`);
  const pit = new E.Mover({ x: 100, y: 40 }); pit.update(1 / 120, map, {});
  check('a hero that starts where it cannot stand has no safe spot from that', pit.lastSafe === null || !overWater(map, pit.lastSafe));
}

console.log('4. taking hold of a wall');
{
  // one pillar 100 high: cell (4, 2), x 64 to 80, y 32 to 48
  const PILLAR = [blank, blank, row('....T'), blank, blank, blank], air = o => { const h = new E.Mover(Object.assign({ z: 30, climbAny: true }, o)); h.onGround = false; return h; };
  {
    const map = mk(PILLAR), h = air({ x: 54, y: 52, facing: Math.atan2(-6, 10) }), y0 = h.y;   // it faces the west face near its south end, from past that end
    h.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
    const ahead = h.wall && map.wall(h, h.wall.facing, { reach: 9 });
    check('a hold taken from past a face\'s end: it is in front of the face, a short way along it', !!h.wall && !!ahead && near(h.x, 58) && h.y < 48 && h.y > 45.9 && y0 - h.y < 6.2, h.wall ? `at ${f1(h.x)}, ${f1(h.y)}` : 'no hold');
    let bad = 0; for (let i = 0; i < 240; i++) { h.update(1 / 120, map, { move: [i < 120 ? 1 : -1, 0] }); if (inWall(map, h)) bad++; }
    check('and moving along the face from there never puts it in the wall', !bad && !!h.wall, `${bad} steps`);
  }
  {
    // all the way round the pillar: four faces, four corner turns, never inside it
    const map = mk(PILLAR), h = air({ x: 54, y: 40, facing: 0 }); h.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
    const faces = new Set(); let bad = 0, far = 0, big = 0, px = h.x, py = h.y;
    for (let i = 0; i < 1200; i++) {
      h.update(1 / 120, map, { move: [1, 0] }); if (!h.wall) break; faces.add(Math.round(h.wall.facing * 100));
      if (inWall(map, h)) bad++; if (Math.max(Math.abs(h.x - 72), Math.abs(h.y - 40)) > 8 + 6.6) far++; if (Math.hypot(h.x - px, h.y - py) > 11) big++; px = h.x; py = h.y;
    }
    check('sideways all the way round a pillar: it holds each of the four faces in turn, never inside the pillar or away from it', !!h.wall && faces.size === 4 && !bad && !far && !big, `${faces.size} faces, ${bad} steps inside, ${far} away, ${big} long jumps`);
  }
  {
    // a hold left off its face's end (set by hand): a step toward the face does not turn a corner into the wall
    const map = mk(PILLAR), h = air({ x: 54, y: 40, facing: 0 }); h.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
    h.y = 52; let bad = 0; for (let i = 0; i < 60; i++) { h.update(1 / 120, map, { move: [1, 0] }); if (inWall(map, h)) bad++; h.update(1 / 120, map, { move: [-1, 0] }); if (inWall(map, h)) bad++; }
    check('a hold off its face\'s end never turns a corner into the wall', !bad, `${bad} steps`);
  }
  {
    // the map's edge: in the air beside it, on the ground facing it, and at a slant in the map's corner
    const map = mk(PILLAR), W = map.w * map.T, a = air({ x: 9, y: 40, facing: Math.PI }), b = new E.Mover({ x: 9, y: 40, facing: Math.PI, climbAny: true }), c = air({ x: W - 5, y: 26.9, facing: Math.PI / 4 });
    a.update(1 / 120, map, { move: [0, 0], jumpPressed: true }); b.update(1 / 120, map, {}); b.update(1 / 120, map, { move: [-1, 0], jumpPressed: true }); c.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
    check('the map\'s edge is not a wall to take hold of: in the air, from the ground, or at a slant', !a.wall && !b.wall && !c.wall && c.x <= W - 5 + .01, `${!!a.wall}, ${!!b.wall}, ${!!c.wall}`);
  }
  {
    // a wall along the top of the map: sideways along it to the map's edge, it stops there
    const map = mk([row('TTTTTTTTTTTT'), blank, blank, blank]), W = map.w * map.T, h = air({ x: W - 30, y: 20, facing: -Math.PI / 2 }); h.update(1 / 120, map, { move: [0, 0], jumpPressed: true });
    const held = !!h.wall; let out = 0, edge = 0;
    for (const dir of [1, -1]) for (let i = 0; i < 480; i++) { h.update(1 / 120, map, { move: [dir, 0] }); if (cellAt(map, h) < 0 || h.x > W - 4.99 || h.x < 4.99) out++; if (h.wall && h.wall.top >= 1e8) edge++; }
    check('sideways along a wall to the map\'s edge: it stops there, still on the wall, at either end', held && !!h.wall && !out && !edge, `held ${held}, ${out} steps out, ${edge} holding the edge, at ${f1(h.x)}`);
  }
}

console.log('5. the map\'s push out of a wall');
for (const [ed, EE] of [['the full engine', E], ['the agent edition', load('agent', { modules: [], console: { log() {}, warn() {}, error() {} } })]]) {
  const mk = rows => new EE.TileMap({ rows, legend: LEGEND, types: TYPES }), check0 = check; { const check = (name, ok, detail) => check0(`${ed}: ${name}`, ok, detail);
  const map = mk(['TTTTT', 'T.b~T', 'TTTTT']);   // a block 24 high between floor (west) and water (east)
  const jumper = { x: 47.5, y: 24, z: 5, r: 5 }, walker = { x: 47.5, y: 24, z: 0, r: 5 }, deep = { x: 33, y: 24, z: 5, r: 5 };
  map.collide(jumper); map.collide(walker); map.collide(deep);
  check('a body in the air, just inside the block\'s east side, leaves east over the water (it was pushed west through the block)', near(jumper.x, 53) && near(jumper.y, 24), f1(jumper.x));
  check('a walker in the same spot still leaves by the floor; a jumper nearer the west side leaves west', near(walker.x, 27) && near(deep.x, 27), `${f1(walker.x)}, ${f1(deep.x)}`);
  const map2 = mk(['TTTTT', '.TbT~', 'TTTTT']), j2 = { x: 47, y: 24, z: 5, r: 5 }, w2 = { x: 47, y: 24, z: 0, r: 5 };   // walled in: the nearest open cell
  map2.collide(j2); map2.collide(w2);
  check('walled in on every side: a body in the air goes to the nearest open cell, water or not; a walker to the nearest floor', near(j2.x, 69) && near(w2.x, 11), `${f1(j2.x)}, ${f1(w2.x)}`);
  }
}

console.log('6. the sweep');
{
  let s = 20261212; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const OPTS = [{}, { climbAny: true }, { glide: true, staminaMax: 100 }, { acrobatics: true }, { grab: true }, { acrobatics: true, climbAny: true, glide: true, grab: true }, { climb: false, gapAssist: false, vault: 0, hopMax: 0 }];
  const found = {}, note = (k, d) => { (found[k] = found[k] || []).push(d); }, meant = {};
  let steps = 0, maps = 0;
  for (let m = 0; m < 14; m++) {
    const W = 16, H = 12, rows = [];
    for (let y = 0; y < H; y++) { let r = ''; for (let x = 0; x < W; x++) { const k = rnd(); r += k < .08 ? 'T' : k < .14 ? 'b' : k < .2 ? 'c' : k < .26 ? 'a' : k < .31 ? 'd' : k < .38 ? '~' : '.'; } rows.push(r); }
    const map = mk(rows); let sx = 0, sy = 0, sz = 0, ok = false;
    for (let t = 0; t < 200 && !ok; t++) { sx = rnd() * W * 16; sy = rnd() * H * 16; sz = map.groundAt(sx, sy, 5, 1e9, 2); ok = map.standable(sx, sy, sz, 5); }
    if (!ok) continue;
    maps++;
    for (let k = 0; k < OPTS.length; k++) {
      const o = OPTS[k], DT = DTS[(m + k) % 3], h = new E.Mover(Object.assign({ x: sx, y: sy, z: sz }, o)), crate = o.grab ? new E.Body({ x: sx + 12, y: sy, z: sz, r: 5, h: 10 }) : null, tag = `map ${m}, options ${JSON.stringify(o)}, 1/${Math.round(1 / DT)}`;
      let c = { move: [0, 0] }, hold = 0, px = h.x, py = h.y, pz = h.z, prev = null, pwf = null, air = 9, wet = 0;
      for (let i = 0; i < 3000; i++) {
        if (--hold <= 0) { const a = rnd() * Math.PI * 2, mg = rnd() < .12 ? 0 : rnd() < .3 ? .4 : 1; c = { move: [Math.cos(a) * mg, Math.sin(a) * mg], sprint: rnd() < .35, crouch: rnd() < .12 }; hold = 4 + Math.floor(rnd() * 60 * (1 / 120 / DT)); }
        const ctl = Object.assign({}, c, { jumpPressed: rnd() < .05, divePressed: rnd() < .02 });
        if (rnd() < .004) h.dodge(rnd() * 6.283, 10 + rnd() * 50);
        if (crate) { if (!h.holding && rnd() < .02) h.take(crate, 400); else if (h.holding && rnd() < .01) h.toss(rnd() < .5 ? {} : { dir: rnd() * 6.283 }); }
        try { h.update(DT, map, ctl); if (crate) crate.update(DT, map); } catch (e) { note('an error', tag + ', step ' + i + ': ' + String(e.stack || e).slice(0, 200)); break; }
        steps++;
        if (![h.x, h.y, h.z, h.vx, h.vy, h.vz, h.facing].every(Number.isFinite)) { note('a number that is not one', tag + ', step ' + i); break; }
        const act = h.action ? h.action.name : h.wall ? 'wall' : null, at = `${tag}, step ${i}, at ${f1(h.x)}, ${f1(h.y)}, ${f1(h.z)}`;
        if (!act) {
          if (inWall(map, h)) note(cellAt(map, h) < 0 ? 'out of the map' : 'in a wall', at);
          if (h.onGround && h.z <= 2 && overWater(map, h) && !h.inHazard) { if (++wet >= 2) note('standing on water unnoticed', at); } else wet = 0;
        } else wet = 0;
        if (act === 'wall' && (inWall(map, h) || h.wall.top >= 1e8)) note(h.wall.top >= 1e8 ? 'holding the map\'s edge' : 'holding a wall from inside one', at);
        air = h.onGround === false || pz > 0 ? 0 : air + 1;
        const jump = Math.hypot(h.x - px, h.y - py), lim = 420 * DT + .5, wf = h.wall ? h.wall.facing : null;
        const kind = act === 'wall' ? (prev !== 'wall' ? 'a lunge to a wall' : wf !== pwf ? 'a turn round a corner' : 'on one face') : act;
        const fine = kind === 'a turn round a corner' ? jump <= 11 : kind === 'a lunge to a wall' ? jump <= 13 + lim : h.inHazard || ((!act || act === 'roll') && air <= 2 && jump <= 5.2 + lim);
        if (jump > lim) { if (fine) { const fk = h.inHazard ? 'into the hazard' : act === 'wall' ? kind : 'a nudge onto the bank'; meant[fk] = (meant[fk] || 0) + 1; } else note('a shove (' + (kind || (prev ? 'after ' + prev : 'free')) + ')', at + ': ' + f1(jump) + ' in one step'); }
        if (crate && !crate.heldBy && inWall(map, crate)) note('the crate in a wall or out of the map', at);
        pwf = wf;
        const resp = h.inHazard; if (resp) h.respawn();
        if (crate && !crate.heldBy && crate.z <= 2 && map.floorAt(crate.x, crate.y) === 'water') { crate.x = h.x; crate.y = h.y; crate.z = h.z + 40; crate.vx = crate.vy = crate.vz = 0; crate.thrown = null; }
        px = h.x; py = h.y; pz = h.z; prev = act || (resp ? 'respawn' : null);
      }
    }
  }
  const kinds = Object.keys(found), first = kinds.length ? kinds.map(k => `${k}: ${found[k].length} (${found[k][0]})`).join('; ') : '';
  check(`${steps.toLocaleString('en-US')} random steps on ${maps} maps, seven option sets, three step lengths: nothing out of place`, steps > 250000 && !kinds.length, first || `as meant: ${Object.keys(meant).map(k => meant[k] + ' ' + k).join(', ')}`);
  check('no warning in any of it', !warns.length, warns[0]);
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ${problems.join('\n  ')}` : "\nok: the Mover's sweep passes");
process.exit(problems.length ? 1 : 0);
