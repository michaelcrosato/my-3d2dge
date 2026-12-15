/* =============================================================================
 * THE HERO'S MOVES (Part G of docs/HANDOFF-52IN1.md; D172, D173, D175, D178): what the engine's roaming hero (E.Mover, engine
 * sections 17e to 17p) learned, brought to Emberdeep's hero as rig-state keys his bodies draw: the Wanderer through the
 * Humanoid's own poses (section 17g), Codex and Dan in their own rigs (21-codex.js, 22-char-dan.js). Emberdeep keeps its
 * controller: no E.Mover ever holds him, and a move that needs a behaviour is an ordinary hero action (G-2 on).
 * G-1, lively (poses: none of it draws a random number or moves him; but a skill leaves from his hand, so a cast in the
 * moment after a body pose leaves from where the pose has it: D174):
 *   teeter    stopped at a pit's edge (a level with pits, slower than 12 a second, the drop within 2 of his width), he
 *             sways and wheels his arms, looking down it (teeter: 1 the drop ahead, -1 behind, held past a turn by a
 *             margin; a new side waits .2 s for the old to ease out; expr 'shout')
 *   balance   walking a one-lane bridge (a pit each side of him, across the way he goes), or stood with a drop each
 *             side, arms out, eyes on his feet
 *   pant      winded (from the moment his last roll is spent until every one is back: his rolls stand for his breath)
 *             and standing for .4 s: bent over, hands on his knees, until they are back and .8 s at least (moving, an
 *             action or a hit ends it)
 *   look at   his head turns to the nearest foe within 90 that has not seen him and that he can see (map.los), in town
 *             to a townsperson within 40, once it has been there .3 s
 *   idling    left alone in a depth (a 36 s round from 3 s): a glance about (3), a stretch (13, every other round),
 *             the blade check (20-hero.js: every 9 s) and a foot tapped (22); in town a glance (3), hands on hips (6,
 *             as before), a stretch (12), a foot tapped (14), then from 22 s he sits down where there is room ahead of
 *             him (the cell his width and 7 ahead walkable, nothing solid on it, no townsperson within 24) and from
 *             36 s dozes off; with no room the hips, the stretch and the tap go round again. Turning away (more than
 *             half a radian) or a townsperson coming within 24 of him seated starts his idling over
 * The body's poses (all but the look) wait for calm: half a second since his last action, roll or hit, no foe that knows
 * of him within 200, and no flask at his lips. The hook is MOV_lively(h, rs, dt, town, mlen, busy), from updateHero
 * (20-hero.js) every step he is alive: it writes keys into his rig state rs and nothing else (never his place, speed,
 * facing or a world list); busy (an action or a roll) and a flinch send none and start every hold over. The bodies
 * answer every key (the BODY CONTRACT, 18-characters.js: stretch, tap, sit, doze, teeter, balance, pant, lookAt, and
 * headYaw back); checkRig holds every body to them, and a ghost in a 52in1 ghost race wears them (MOV_ghost, 98-hub.js's
 * frame field g). MOV_capeFree: 20-hero.js's cape settling waits while a pose bends a body.
 * G-2, knocked off his feet and kegs in hand (behaviours: MOV.applied turns true the first time one changes play):
 *   knock     a crushing blow (20-hero.js knockDown) throws him off his feet: a short hop (MOV_hop: TUNE.knockHop up,
 *             with the shove the blow gave) landing on his back; the time he lies and the get-up keep their lengths,
 *             and once he stands he blinks, untouchable for TUNE.hurtInv (MOV_mercy, MOV_alpha: drawHero's alpha; a
 *             steady .7 where the player asks for less motion). No hop where the shove heads for a drop within 40 (in
 *             the air the engine would let him over it; the catch at a lip is G-4's); toward deep water he is thrown
 *             in, and swims. An action that keeps him off the floor (noDown: the swim) takes the blow as a flinch
 *   carry     an unlit powder keg in reach (his width, its own and 8) and nothing else to do (an item by it only
 *             interact picks up comes first): the prompt "Lift the keg" (interact; the touch Use button). MOV_lift: the
 *             keg leaves the floor (held: no longer solid, hittable or drawn as a thing; its place his) and he lifts it
 *             over his head in .3 s (rig hold), then walks with it at TUNE.carrySpeed. A roll, a flask, a hit that ends
 *             an action (a heavy one, a knockdown), any other action or leaving the level sets it down ahead of him
 *             (MOV_setDown), unlit, but a hit's: the 'hurt' listener lights it, on a fuse longer than his mercy
 *   throw     interact ("Throw the keg") or any skill's press (the press goes to the keg: no skill, no ember, no 'skill'
 *             event): a .24 s heave (rig toss) toward his aim (MOV_aim: the mouse's ground point, the right stick's;
 *             else the assist's foe or the crowd), 38 and his width to TUNE.kegThrow away (MOV_landAt: past its own
 *             blast's reach on him; a ring on the floor shows where while he holds it up); the keg leaves his hands at .4
 *             of it and flies (MOV.flying) on an arc, bursting on the first foe it meets (over one nearer him than
 *             that: its blast takes it), on a wall, or where it lands (its own blast, the keg's: credited to him;
 *             MOV.tossKills counts the foes it slays, and those of the kegs it sets off); over a pit it falls, in deep
 *             water it is put out (MOV_fly). Its own blast reaches him only where a wall stops it short; the kegs it
 *             sets off by him are kegs, and theirs do
 *   The autopilot never lifts a keg (no prompt for a bot): the balance runs stay comparable; but a clip's show
 *   (h.bot.show, 93-autopilot.js botKeg) lifts one beside him with a crowd 40 to 110 away and throws it at them.
 * G-3, swimming (MOV.applied turns true as his width first reaches over deep water, or a foe's way is turned by it):
 *   the way in   deep water (floor tagged 'deep', blocked to every walker: the Drowned Aqueduct's canals) is open to him
 *             alone: updateHero collides him with MOV_wet(L0), the level's map with its deep cells open; he walks, rolls,
 *             leaps or is knocked into it. Once his middle is over it, off his roll and on its level, MOV_swim starts
 *             (what he was doing ends; a keg in his hands is set down on the last open floor he stood on, h.MOV_safe;
 *             thrown in by a blow he has the mercy he would have had on his feet)
 *   afloat    the action MOV_swim (rig swim, afloat, stroke, room): he goes where he steers at TUNE.swimSpeed of his run,
 *             slower to gather way (traction .35) and to turn (6.4 rad/s), his body along his way; no skill and no roll
 *             (a press is refused, not kept: "No skills or rolls while swimming", once a second at most), no footsteps
 *             and no shadow; the flask works; a blow is a flinch; he climbs out wherever the bank is, and walks on. Its
 *             flags, read by 20-hero.js: noDown, noShadow, quiet (and collide: false, G-4's: an action that owns his
 *             place). A foe's storm hit still runs through the water, and it puts out his burning (47-mechanics-b.js).
 *             Slain afloat he lies in the water (MOV_drowned)
 *   the foes  cannot follow: the level's flow field leads to the last open floor he stood on while he swims (or flies
 *             over a gap: MOV_ground, 90-scenes.js), so they gather at that bank. The autopilot never heads into deep
 *             water, and knocked in it makes for the nearest bank (93-autopilot.js botThink)
 *   MOV.canals() the level's canals (connected deep cells), each with the crossing that saves the most walking (MOV_canals)
 * The bodies hold and toss (the Humanoid's own 17g poses; CodexRig's and DanRig's own: the BODY CONTRACT) and the keg is
 * drawn at their hands (MOV_kegAt: hands on its sides while low, under it over his head); a ghost carries one too
 * (MOV_ghost code 4). They swim too: the Humanoid afloat (section 17i: his limbs seen through the water, its rings), Codex
 * skimming nose down, Dan flat on the water (a ghost: code 1); Codex's and Dan's wake is MOV_swim's. Its words are lines
 * (24-moves.lines.json: move.*, and the tips tip.keg.carry and tip.swim.water).
 * ?moves=off (or __ed.MOV.off = true) makes every hook do nothing: the game exactly as before Part G, the gallery's
 * POSES reel without the moves' rows (tests and filmstrip comparisons use it). MOV.stage(name) puts the hero where a
 * move shows ('teeter', 'pant', 'knock', 'carry', 'throw', 'swim': filmstrips, clips, tests).
 * Private names start with MOV_.
 * ============================================================================= */
const MOV = {
  /** true: every move's hook does nothing (?moves=off, or set by a test): the game as it was before Part G */
  off: qs.get('moves') === 'off',
  /** true once a move has changed play this run (a test compares two runs until then): a knockdown's hop or mercy, a keg
   *  lifted, his width over deep water, the foes' way turned while he is over blocked floor. G-1's lively moves never set
   *  it: they are poses (a cast in the moment after one is D174's) */
  applied: false,
  /** thrown kegs in the air: { k, h, x0, y0, z0, x1, y1, t, T, x, y, z, lx, ly } (MOV_fly) */
  flying: [],
  /** the keg a hit just made him set down ({ k, t: game.time }): the 'hurt' listener lights it */
  dropped: null,
  /** true while a thrown keg's blast goes off (its own, or that of a keg it set off: MOV_wrap); tossKills: the foes such
   *  blasts slew (the keg-toss moment) */
  tossing: false, tossKills: 0,
  /** how many times he has been told that a skill or a roll pressed afloat was refused (MOV_swim; a test reads it) */
  refused: 0,
  /** the hero's alpha this frame (MOV_alpha: his mercy's blink), and keg k lifted by h (MOV_lift): for tests and tools */
  alpha: h => MOV_alpha(h), lift: (h, k) => MOV_lift(h, k),
  /** this level's canals, the best crossing first (MOV_canals); swim(h): start h swimming where he is (MOV_swim) */
  canals: () => MOV_canals(ED.L), swim: h => MOV_swim(h),
  /** put the hero where a move shows on this level and start it: 'teeter' (stood at the nearest pit's edge, facing the
   *  drop), 'pant' (his rolls spent), 'knock' (a crushing blow from ahead, no damage: under DEV.god too), 'carry' (by
   *  the nearest unlit keg, lifting it), 'throw' (that, then thrown at once at the nearest crowd 40 to TUNE.kegThrow
   *  away, else ahead of him), 'swim' (in the water off the near bank of the level's best crossing, facing the far one:
   *  MOV.canals()[0]). -> true, or false where the level has none (no pits, no keg, no canal to cross) or no hero */
  stage(name) {
    const h = ED.hero, L0 = ED.L; if (!h || !h.alive || h.dead || !L0 || !L0.map) return false;
    if (name === 'pant') { if (h.act) endAction(h); h.dodges = 0; h.dodgeRe = Math.max(h.dodgeRe, TUNE.dodgeRecharge); h.vx = h.vy = 0; return true; }
    if (name === 'teeter') {
      const e = MOV_edge(L0, h.x, h.y); if (!e) return false;
      if (h.act) endAction(h);
      h.x = e[0]; h.y = e[1]; h.vx = h.vy = 0; h.facing = h.aim = e[2]; h.idleT = 0; game.cam.snap = true;
      return true;
    }
    if (name === 'knock') {   // (the blow's reaction alone: a shove from ahead and the knockdown, as heroReact gives them)
      if (h.act) endAction(h); h.inv = 0; h.vx = h.vy = 0;
      h.react({ src: { x: h.x + Math.cos(h.facing) * 12, y: h.y + Math.sin(h.facing) * 12, team: 'foe' }, kb: 200, dmg: 0, amount: 0, knockdown: true });
      return !!(h.act && h.act.name === 'down');
    }
    if (name === 'carry' || name === 'throw') {
      if (MOV.off) return false;
      let k = null, bd = 1e9; for (const t of L0.things) if (MOV_kegFree(t)) { const d = Math.hypot(t.x - h.x, t.y - h.y); if (d < bd) { bd = d; k = t; } }
      if (!k) return false;
      if (h.act) endAction(h); h.dodgeT = 0;
      // stood beside it (his width and its own and 2 off its side nearest him, on open floor), facing it
      const a0 = Math.atan2(h.y - k.y, h.x - k.x), d0 = h.r + k.r + 2; let spot = null;
      for (const da of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) { const a = a0 + da, x = k.x + Math.cos(a) * d0, y = k.y + Math.sin(a) * d0; if (botWalkable(L0, x, y) && !MOV_solidAt(L0, x, y, h.r, k)) { spot = [x, y]; break; } }
      if (!spot) return false;
      h.x = spot[0]; h.y = spot[1]; h.vx = h.vy = 0; h.facing = h.aim = Math.atan2(k.y - h.y, k.x - h.x); game.cam.snap = true;
      if (!MOV_lift(h, k)) return false;
      if (name === 'throw') { const c = MOV_crowd(h); h.act.throwAt = c ? [c.x, c.y] : [h.x + Math.cos(h.facing) * 70, h.y + Math.sin(h.facing) * 70]; }
      return true;
    }
    if (name === 'swim') {
      const c = MOV.off ? null : MOV_canals(L0)[0]; if (!c) return false;
      if (h.act) endAction(h); h.dodgeT = 0;
      h.x = c.near[0]; h.y = c.near[1]; h.MOV_safe = [h.x, h.y]; h.MOV_safeL = L0; h.vx = h.vy = 0; h.facing = h.aim = Math.atan2(c.far[1] - h.y, c.far[0] - h.x); game.cam.snap = true;
      h.x = c.water[0]; h.y = c.water[1]; return MOV_swim(h);
    }
    return false;
  }
};
/** is the world point (x, y) over a pit (the void, a chasm's rift): pit-tagged floor with no wall (46-mechanics-a.js's
 *  test, which its block keeps to itself) */
function MOV_pit(L0, x, y) {
  const m = L0.map, T = m.T || 16, cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (cx < 0 || cy < 0 || cx >= m.w || cy >= m.h || !m.floorTags) return false;
  const i = cy * m.w + cx; return m.floorTags[i] === 'pit' && m.cells[i] === 0;
}
/** the pit's edge nearest (x, y) on open floor, with two cells of pit beyond it: [x, y, the facing toward the drop] a
 *  body's width from the lip, or null (MOV.stage('teeter')) */
function MOV_edge(L0, x, y) {
  const m = L0.map, T = m.T || 16, h = ED.hero, r = (h && h.r) || 4.5; let best = null, bd = 1e9;
  for (let cy = 0; cy < m.h; cy++) for (let cx = 0; cx < m.w; cx++) {
    if (!m.walkable(cx, cy) || (m.floorTags && m.floorTags[cy * m.w + cx])) continue;   // (plain floor: never a bridge, a rail or lava)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const px0 = (cx + .5) * T, py0 = (cy + .5) * T;
      if (!MOV_pit(L0, px0 + dx * T, py0 + dy * T) || !MOV_pit(L0, px0 + dx * 2 * T, py0 + dy * 2 * T)) continue;
      const d = Math.hypot(px0 - x, py0 - y); if (d < bd) { bd = d; best = [px0 + dx * (T / 2 - r - .5), py0 + dy * (T / 2 - r - .5), Math.atan2(dy, dx)]; }
    }
  }
  return best;
}
const MOV_RING = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)]);   // (17g's ring: eight ways round him)
const MOV_CALM_T = .5, MOV_CALM_R = 200;   // (calm: seconds since his last action, roll or hit, and no foe that knows of him nearer)
/**
 * The lively reactions (G-1): each step he is not dead, keys for his body in rs, the first that applies: teeter,
 * balance, pant; else the head turned to whoever is near (look at) over the idling's body keys (see the header). town:
 * he is in Emberhold; mlen: how far the stick is pushed; busy: an action or a roll has him (no keys, and every hold and
 * the calm start over). Nothing in play reads what it writes but a hand a skill fires from (D174)
 */
function MOV_lively(h, rs, dt, town, mlen, busy) {
  const T = h.MOV_t || (h.MOV_t = { te: 0, bal: 0, pa: 0, pant: 0, q: 0, lk: 0, side: 0, gap: 0, teOff: 9, wind: false });   // (how long each reaction's moment has held; the calm; the teeter's side; winded)
  if (h.dodges <= 0) T.wind = true; else if (h.dodges >= h.maxDodge) T.wind = false;   // (winded: from the moment his last roll is spent until every one is back)
  if (MOV.off || ED.mode === 'gallery' || busy || h.hurtT > 0 || rs.pose === 'cheer') { T.te = T.bal = T.pa = T.pant = T.q = T.lk = T.gap = 0; T.teOff = 9; return; }   // (an action, a roll, a flinch, a cheer: nothing, and every hold starts over)
  T.q += dt;
  const L0 = ED.L, map = L0 && L0.map, sp = Math.hypot(h.vx, h.vy), pits = !town && !!(map && L0.mkaPit && map.floorTags);
  // calm: a moment since his last action, roll or hit, and no foe that knows of him near. The body's poses wait for it
  // (a skill leaves from the hand: a pose in a fight would move it), and for the flask to leave his hand; his head never
  let calm = T.q >= MOV_CALM_T;
  if (calm && !town) for (const m of ED.foes) if (m.alive && m.ai && m.ai.aware && Math.hypot(m.x - h.x, m.y - h.y) < MOV_CALM_R) { calm = false; break; }
  const body = calm && !(h.potionT > 0);
  // teeter: stopped (or pushing into the lip: the collision holds him) with the drop within 2 of his width; a drop each
  // side of him (a one-lane bridge's) is a balance
  let tx = 0, ty = 0, tn = 0;
  if (pits && sp < 12) for (const [c, s] of MOV_RING) if (MOV_pit(L0, h.x + c * (h.r + 2), h.y + s * (h.r + 2))) { tx += c; ty += s; tn++; }
  const across = tn > 0 && Math.hypot(tx, ty) < .01;
  T.te = tn > 0 && !across ? T.te + dt : 0;
  if (T.te > .05 && body) {
    const d = Math.hypot(tx, ty), dx = tx / d, dy = ty / d, dot = dx * Math.cos(h.facing) + dy * Math.sin(h.facing);
    // the side (1: the drop ahead, -1: behind) holds a little past the turn, so a wavering aim does not flip it; a new
    // side waits .2 s, sent nothing, while his body eases out of the old one (a body takes a side the step it is told)
    const want = T.teOff > .3 || !T.side ? (dot >= -.2 ? 1 : -1) : T.side > 0 ? (dot < -.35 ? -1 : 1) : (dot > -.05 ? 1 : -1);
    if (T.side && want !== T.side && T.teOff <= .3) T.gap = .2;
    T.side = want; T.teOff = 0;
    rs.lookAt = [h.x + dx * 16, h.y + dy * 16, -14]; rs.expr = 'shout'; rs.pose = null;
    if (T.gap > 0) T.gap -= dt; else rs.teeter = T.side;
    return;
  }
  T.teOff += dt; T.gap = 0;
  // balance: walking with a pit on each side of him across his way, and floor under him (a one-lane bridge), or stood on one
  let beam = false;
  if (pits && sp > 3) { const k = (8 + h.r) / sp, px0 = -h.vy * k, py0 = h.vx * k; beam = MOV_pit(L0, h.x + px0, h.y + py0) && MOV_pit(L0, h.x - px0, h.y - py0) && !MOV_pit(L0, h.x, h.y); }
  T.bal = beam || across ? T.bal + dt : 0;
  if (T.bal > .08 && body) { rs.balance = true; rs.lookAt = { yaw: 0, pitch: -.32 }; rs.pose = null; return; }
  // out of breath: winded (his rolls stand for his breath) and standing for .4 s; once on, it lasts until every roll is
  // back and .8 s at least (moving, an action or a hit ends it)
  const still = sp < 30 && mlen < .1;
  T.pa = T.wind && still ? T.pa + dt : 0;
  if (!still || !body) T.pant = 0;
  else if (T.pant > 0 || T.pa > .4) { T.pant += dt; if (T.pant > .8 && !T.wind) T.pant = 0; }
  if (T.pant > 0) { rs.pant = true; rs.pose = null; return; }
  // idling: his own clock (a turn of more than half a radian starts it over), on the idle time 20-hero.js keeps
  if (h.idleT < (h.MOV_it || 0) || h.MOV_f === undefined) { h.MOV_i0 = 0; h.MOV_f = h.facing; }
  h.MOV_it = h.idleT;
  if (h.idleT > 0 && Math.abs(E.angDiff(h.MOV_f, h.facing)) > .5) { h.MOV_i0 = h.idleT; h.MOV_f = h.facing; }
  const npcs = town ? (L0 && L0.npcs) || [] : [], near = (x, y, r) => npcs.some(n => Math.hypot(n.x - x, n.y - y) < r);
  if (town && T.sat && near(h.x, h.y, 24)) h.MOV_i0 = h.idleT;   // (seated, a townsperson coming up to him: he gets up and starts over)
  T.sat = false;
  const t = h.idleT - (h.MOV_i0 || 0), env = u => E.ease.inOut(clamp(u * 3.2, 0, 1)) * (1 - E.ease.inOut(clamp(u * 3.2 - 2.2, 0, 1)));   // (17g's: in, held, out)
  let glance = null, doze = false;
  if (!rs.pose || (town && rs.pose === 'hips')) {   // (never over the blade check's pose)
    let c = -1, n = 0;
    if (town) {
      c = t;
      if (t >= 22) {
        const f = h.facing, ax = h.x + Math.cos(f) * (h.r + 7), ay = h.y + Math.sin(f) * (h.r + 7), T0 = (map && map.T) || 16;
        const room = !!map && map.walkable(Math.floor(ax / T0), Math.floor(ay / T0)) && !(L0.things || []).some(o => o.solid && !o.dead && Math.hypot(o.x - ax, o.y - ay) < (o.r || 5) + 3) && !near(h.x, h.y, 24) && !near(ax, ay, 24);   // (out of the townsfolk's way)
        if (room && body) { rs.sit = T.sat = true; rs.pose = null; if (t >= 36) rs.doze = doze = true; c = -1; }
        else c = (t - 22) % 18 + 6;   // (no room: the hips, the stretch and the tap go round again)
      }
    } else if (t >= 3) { c = t % 36; n = Math.floor(t / 36); }   // (a depth: a 36 s round, its rests about the blade check's, 20-hero.js: every 9 s)
    if (c >= 3 && c < 5.5) { const u = (c - 3) / 2.5; glance = { yaw: .9 * Math.sin(TAU * u) * env(u), pitch: 0 }; }
    else if (body && (town ? c >= 12 && c < 13.4 : n % 2 === 0 && c >= 13 && c < 14.4)) { rs.stretch = env((c - (town ? 12 : 13)) / 1.4); rs.pose = null; }   // (a depth: every other round)
    else if (body && (town ? c >= 14 && c < 18 : c >= 22 && c < 24)) { if (town) rs.pose = 'hips'; rs.tap = true; }   // (a depth: no hands on hips, a pose that would move the hand a skill leaves from)
  }
  // look at: the nearest foe that has not seen him, in town the nearest townsperson, that he can see, for .3 s (one that
  // passes by in a step does not nudge his head); else the glance
  let look = null, best = town ? 40 : 90;
  const seen = (x, y) => !map || map.los(h.x, h.y, x, y);
  if (town) { for (const p of npcs) { const d = Math.hypot(p.x - h.x, p.y - h.y); if (d < best && seen(p.x, p.y)) { best = d; look = p; } } if (look) look = [look.x, look.y, (look.z || 0) + 22]; }
  else { for (const m of ED.foes) { if (!m.alive || m.untargetable || m.spawnT > 0 || !m.ai || m.ai.aware) continue; const d = Math.hypot(m.x - h.x, m.y - h.y); if (d < best && seen(m.x, m.y)) { best = d; look = m; } } if (look) look = [look.x, look.y, (look.z || 0) + (look.head || 20) * (look.scale || 1) * .85]; }
  T.lk = look ? T.lk + dt : 0; if (T.lk < .3) look = null;
  if (!doze && (look || glance)) rs.lookAt = look || glance;
}
/** may 20-hero.js's settleCape draw this body's cape toward hanging this step (the hero's, a ghost's, the gallery's)? Not
 *  while a pose of the moves bends it (teeter, a stretch, sitting, out of breath, a keg, a swim) or for .8 s after: the
 *  Humanoid turns the cape with the body for the drawing, and the settling, fighting that, flicks it up. o keeps the
 *  time (MOV_bent).
 *  Afloat it lays the cape along his back instead (rig's): the cloth moves as if he stood, so one that streamed behind
 *  his run stood straight up over the water once he lay in it. Only for the drawing: the Humanoid puts the cloth back
 *  before its next step (engine section 17g), and the weight never outlasts its own swim's */
function MOV_capeFree(o, rs, dt, rig) {
  const k = o.MOV_lay = MOV.off ? 0 : approach(o.MOV_lay || 0, rs && rs.swim ? 1 : 0, dt * (rs && rs.swim ? 4.5 : 9));
  if (k > 0 && rig && rig.capeL && rig.o.cape) {
    const fx = Math.cos(rig.facing), fy = Math.sin(rig.facing), seg = (rig.o.cape.seg || 2.4) * rig.o.size;
    for (const ch of [rig.capeL, rig.capeR]) for (let i = 1; i < ch.length; i++) { const n = ch[i], a = ch[0], s = i * seg; n.x = lerp(n.x, a.x - fx * .97 * s, k); n.y = lerp(n.y, a.y - fy * .97 * s, k); n.z = lerp(n.z, Math.max(a.z - .25 * s, rig.z + .5) + .5 * Math.sin(rig.t * 5 - i), k); }
  }
  o.MOV_bent = rs && (rs.teeter || rs.pant || rs.sit || rs.stretch || rs.hold || rs.swim) ? 0 : (o.MOV_bent === undefined ? 9 : o.MOV_bent) + dt;
  return MOV.off || o.MOV_bent >= .8;
}
/** where a custom body's head turns for state s's lookAt (section 11b's: a world point [x, y, z], a thing { x, y, z },
 *  a ground direction [dx, dy], { yaw, pitch } or 'camera'), from its facing base: radians, + toward its right hand,
 *  at most 1.25 either way (0 with none). For something behind it, it keeps to the shoulder it is turned over
 *  (rig.MOV_side, as section 11b does) until the thing is clearly on the other side. CodexRig and DanRig turn their
 *  heads by it (and report it as headYaw): call it once a step */
function MOV_lookYaw(rig, s, base = rig.facing || 0) {
  const L = s && s.lookAt; if (!L) { rig.MOV_side = 0; return 0; }
  let a = null; const head = () => MOV_head(rig);
  if (L === 'camera') { const v = rig.lastView; if (v && isFinite(v.fx) && isFinite(v.fy)) a = Math.atan2(v.fy, v.fx); }
  else if (Array.isArray(L)) { if (L.length > 2) { const p = head(); a = Math.atan2(+L[1] - p[1], +L[0] - p[0]); } else a = Math.atan2(+L[1] || 0, +L[0] || 0); }
  else if (L.yaw !== undefined || L.pitch !== undefined) { rig.MOV_side = 0; return clamp(+L.yaw || 0, -1.25, 1.25); }
  else if (isFinite(+L.x) && isFinite(+L.y)) { const p = head(); a = Math.atan2(+L.y - p[1], +L.x - p[0]); }
  let y = a === null || !isFinite(a) ? 0 : E.angDiff(base, a);
  if (Math.abs(y) > 2.6) { const sd = rig.MOV_side || (Math.abs(rig.headYaw || 0) > .2 ? Math.sign(rig.headYaw) : Math.sign(y) || 1); rig.MOV_side = sd; y = sd * Math.abs(y); }   // (behind: over the shoulder it is already turned to)
  else rig.MOV_side = 0;
  return clamp(y, -1.25, 1.25);
}
/** a body's head in the world, or its feet before it has been posed (MOV_lookYaw, MOV_lookPitch) */
function MOV_head(rig) { return rig.J && rig.J.head ? rig.head() : [rig.x || 0, rig.y || 0, rig.z || 0]; }
/** how far a custom body's head tips for state s's lookAt: radians, + up (at most .7 up and .6 down; 0 with none) */
function MOV_lookPitch(rig, s) {
  const L = s && s.lookAt; if (!L || L === 'camera') return 0;
  if (!Array.isArray(L) && (L.yaw !== undefined || L.pitch !== undefined)) return clamp(+L.pitch || 0, -.6, .7);
  const tz = Array.isArray(L) ? (L.length > 2 ? +L[2] : null) : +L.z || 0; if (tz === null || !isFinite(tz)) return 0;
  const p = MOV_head(rig), tx = Array.isArray(L) ? +L[0] : +L.x, ty = Array.isArray(L) ? +L[1] : +L.y, d = Math.hypot(tx - p[0], ty - p[1]);
  return isFinite(d) ? clamp(Math.atan2(tz - p[2], Math.max(d, 2)), -.6, .7) : 0;
}
/** the ghost frame's field g (98-hub.js hubFrame: a 52in1 ghost race) for rig state rs: 0, or [code, value] for the
 *  move he is in. Codes (the brief's, Part G section 6.3; 2 and 3 come with G-4): 1 swimming (value: the stroke), 4 a keg in his hands (value:
 *  the heave's progress, 0 to 1, while he throws it; under 0 while he lifts it, -1 on the floor to 0 over his head),
 *  5 teeter (+1 or -1), 6 pant, 7 sit (value 1: dozing), 8 balance. (9, the brief's knockdown, is not needed: the frame
 *  carries down as dn, the hop as z, the flinch as hu.) head: his height (the lift's share of it). The keys it carries
 *  leave the frame's own list (MOV_GHOSTED) */
function MOV_ghost(rs, head = 26) {
  if (!rs || MOV.off) return 0;
  if (rs.swim) return [1, Math.round(clamp(+rs.stroke || 0, 0, 1) * 100) / 100];
  if (rs.hold && rs.hold.length) return [4, rs.toss > 0 ? Math.round(clamp(rs.toss, 0, 1) * 100) / 100 : Math.round((clamp(rs.hold[1] / (head + 4), 0, 1) - 1) * 100) / 100];
  if (rs.teeter) return [5, rs.teeter < 0 ? -1 : 1];
  if (rs.balance) return [8];
  if (rs.pant) return [6];
  if (rs.sit) return rs.doze ? [7, 1] : [7];
  return 0;
}
const MOV_GHOSTED = new Set(['teeter', 'balance', 'pant', 'sit', 'doze', 'hold', 'toss', 'swim', 'afloat', 'stroke', 'room']);
/** a frame's g as rig-state keys for the ghost's body (only these, only numbers: it came from another copy); {} for 0
 *  or a code this build does not know. head: the ghost's character's height (a keg's lift); at: where it is and faces
 *  ({ x, y, facing }: how near the banks are to a swimmer, MOV_room, read off this copy's own level) */
function MOV_unghost(g, head = 26, at = null) {
  if (MOV.off || !Array.isArray(g) || !Number.isInteger(g[0])) return {};
  const v = typeof g[1] === 'number' && isFinite(g[1]) ? g[1] : 0;
  if (g[0] === 4) { const e = v < 0 ? clamp(1 + v, 0, 1) : 1, up = (+head > 0 ? +head : 26) + 4; return v > 0 ? { hold: [.5, up, MOV_KEG.hw, MOV_KEG.th], toss: clamp(v, 0, 1) } : { hold: [lerp(8, .5, e), up * e, MOV_KEG.hw, MOV_KEG.th] }; }
  if (g[0] === 1) return { swim: true, afloat: true, stroke: clamp(v, 0, 1), room: at ? MOV_room(ED.L, at.x, at.y, at.facing) : undefined };
  return g[0] === 5 ? { teeter: v < 0 ? -1 : 1, expr: 'shout' } : g[0] === 6 ? { pant: true } : g[0] === 7 ? { sit: true, doze: v === 1 } : g[0] === 8 ? { balance: true } : {};
}

/* ---------- G-2: knocked off his feet ---------- */
/** the knockdown's hop (20-hero.js knockDown): its upward speed, TUNE.knockHop (70: up 4.7, in the air about .27 s);
 *  0 with the moves off (he falls where he stands, as before Part G), and 0 where the shove would carry him toward
 *  a pit or a wall low enough to hop within MOV_HOP_CLEAR of him: off the floor the engine's collision lets a body over
 *  both (engine section 9, collide), and the catch at a lip is G-4's. Until then a blow by a drop knocks him down where
 *  he stands, as before. Deep water is open to him (MOV_wet): thrown in, he swims */
function MOV_hop(h) {
  if (MOV.off || !(TUNE.knockHop > 0)) return 0;
  const L0 = ED.L, m = L0 && L0.map && MOV_wet(L0);
  if (h && m) {
    const sp = Math.hypot(h.vx || 0, h.vy || 0), a = sp > 1 ? Math.atan2(h.vy, h.vx) : (h.hitA !== undefined ? h.hitA : h.facing || 0) + Math.PI, T = m.T || 16;   // (the shove's way: his speed from the blow, else away from it)
    const step = E.HEIGHTS.step, top = TUNE.knockHop * TUNE.knockHop / (1040 * (TUNE.gravity || 1)) + step;   // (the hop's peak and the step a body clears; a wall that low he walks onto anyway)
    for (let d = 0; d <= MOV_HOP_CLEAR; d += 4) for (const s of [-1, 0, 1]) {   // (his width either side of the way)
      const x = h.x + Math.cos(a) * d - Math.sin(a) * s * (h.r || 4.5), y = h.y + Math.sin(a) * d + Math.cos(a) * s * (h.r || 4.5), cx = Math.floor(x / T), cy = Math.floor(y / T);
      if (cx < 0 || cy < 0 || cx >= m.w || cy >= m.h) continue;
      const ht = m.height(cx, cy); if ((ht === 0 && m.blocked && m.blocked[cy * m.w + cx]) || (ht > step && ht <= top)) return 0;
    }
  }
  MOV.applied = true; return TUNE.knockHop;
}
const MOV_HOP_CLEAR = 40;   // (how far along the shove the floor must be open for the hop: the shove's reach and a margin)
/** back on his feet after a knockdown: untouchable for TUNE.hurtInv more, blinking meanwhile (h.blinkUntil, MOV_alpha) */
function MOV_mercy(h) { if (MOV.off || !h || !(TUNE.hurtInv > 0)) return; MOV.applied = true; h.inv = Math.max(h.inv, TUNE.hurtInv); h.blinkUntil = game.time + TUNE.hurtInv; }
/** the hero's alpha (20-hero.js drawHero; Blink's own fade wins while it runs): 1, or while his mercy lasts a blink, .4
 *  and 1 twelve times a second (a steady .7 where the player asks for less motion) */
function MOV_alpha(h) {
  if (MOV.off || !h || !(h.blinkUntil > game.time) || !(h.inv > 0)) return 1;
  return game.reduceMotion ? .7 : Math.floor(game.time * 12) & 1 ? .4 : 1;
}

/* ---------- G-2: kegs in hand ---------- */
/** a keg in his hands: its height and half its width (world units), the lift's grab (his hands reach it) and its whole
 *  length, the throw's heave, and when in the heave it leaves his hands (s); near: the shortest throw past his width
 *  (a keg's blast reaches 34 and his width: makeKeg, 45-mechanics-core.js) */
const MOV_KEG = { th: 12, hw: 5, grab: .1, lift: .3, toss: .24, out: .4, near: 38 };
const MOV_KEG_COL = ['#8a3a2a', '#7a4a2a', '#8a5a32'];   // (makeKeg's own colours, by its v: 45-mechanics-core.js)
/** can a keg be lifted: an unlit powder keg on the floor, not held, not flying, not gone */
const MOV_kegFree = k => !!k && k.kind === 'keg' && !k.dead && !(k.fuse >= 0) && !k.heldBy && !k.MOV_fly;
/** the keg he could lift now (within his width, its own and 8), the nearest; or null */
function MOV_kegNear(h, extra = 8) {
  const L0 = ED.L; let best = null, bd = 1e9; if (!L0 || !L0.things) return null;
  for (const k of L0.things) if (MOV_kegFree(k)) { const d = Math.hypot(k.x - h.x, k.y - h.y); if (d < h.r + k.r + extra && d < bd) { bd = d; best = k; } }
  return best;
}
/** a solid thing (but skip) within r of (x, y) */
const MOV_solidAt = (L0, x, y, r, skip) => (L0.things || []).some(t => t !== skip && t.solid && !t.dead && Math.hypot(t.x - x, t.y - y) < r + (t.r || 5));
/** the crowd to throw at: the most foes within 40 of one of them, 40 to TUNE.kegThrow from him (ties: the nearest), as
 *  { x, y, n } (their middle), or null. n0: the fewest that make one */
function MOV_crowd(h, n0 = 1) {
  let best = null;
  for (const m of ED.foes) {
    if (!m.alive || m.untargetable || m.spawnT > 0) continue;
    const d = Math.hypot(m.x - h.x, m.y - h.y); if (d < 40 || d > TUNE.kegThrow) continue;
    const c = botCrowd(m.x, m.y, 40); if (c.n < n0) continue;
    if (!best || c.n > best.n || (c.n === best.n && d < best.d)) best = { x: c.x, y: c.y, n: c.n, d };
  }
  return best;
}
/** a keg's update wrapped once, its behaviour unchanged: thrown (MOV_thrown), its own blast goes off with MOV.tossing
 *  true (the kills it makes are counted), and the kegs that blast lights are thrown ones too (wrapped, MOV_thrown: what
 *  his throw set off is his throw's, as the player sees it) */
function MOV_wrap(k) {
  if (k.MOV_w) return; k.MOV_w = true;
  const up0 = k.update;
  k.update = function (dt, L1) {
    if (!this.MOV_thrown || this.fuse < 0) return up0.call(this, dt, L1);
    const L0 = ED.L, unlit = this.fuse - dt <= 0 && L0 ? L0.things.filter(t => t !== this && t.kind === 'keg' && !t.dead && !(t.fuse >= 0)) : null;   // (it blows this step: the kegs still unlit)
    const was = MOV.tossing; MOV.tossing = true;
    try { return up0.call(this, dt, L1); } finally {
      MOV.tossing = was;
      if (unlit) for (const t of unlit) if (t.fuse >= 0) { t.MOV_thrown = true; MOV_wrap(t); }
    }
  };
}
/**
 * He lifts keg k (MOV_lift(h, k) -> true once begun): the action MOV_carry. The keg is his: held (k.heldBy), no longer
 * solid, hittable or drawn as a thing (k.hidden), its place his hands'. The lift (.3 s): his hands reach it on the floor
 * (.1 s), then bring it up over his head (rig hold: [ahead, up, half its width, its height] from his feet); he walks with
 * it at TUNE.carrySpeed of his run. A throw (act.throwAt, or a skill's press parked in h.slotQ: MOV_fly) once it is up.
 * Its end, any way but the throw (a roll, a flask, a hit, another action, his death), sets the keg down (MOV_setDown)
 */
function MOV_lift(h, k) {
  if (MOV.off || !h || !h.alive || h.dead || !MOV_kegFree(k) || !ED.L) return false;
  MOV.applied = true; MOV_wrap(k);
  k.heldBy = h; k.solid = false; k.hittable = false; k.hidden = true;
  const K = MOV_KEG, ang = Math.atan2(k.y - h.y, k.x - h.x), d0 = clamp(Math.hypot(k.x - h.x, k.y - h.y), h.r + 2, 16), up = (h.head || 26) + 4;
  return !!startAction(h, { name: 'MOV_carry' /* not words */, keg: k, kx: k.x, ky: k.y, cancel: true, moveK: 0, face: ang, toss: -1, lift: 0, out: false, throwAt: null,
    rig: { hold: [d0, 0, K.hw, K.th] },
    update(dt) {
      this.t += dt;
      if (h.potionT > 0 && this.toss < 0) return false;   // (the flask needs a hand: he sets it down)
      if (this.toss < 0) {
        const e = this.lift = E.ease.inOut(clamp((this.t - K.grab) / (K.lift - K.grab), 0, 1)), up0 = this.t < K.lift;
        this.moveK = up0 ? 0 : TUNE.carrySpeed; this.face = up0 ? ang : null;
        this.rig = { hold: [lerp(d0, .5, e), up * e, K.hw, K.th] };
        const q = h.slotQ;   // (a skill pressed: the press goes to the keg)
        if (!up0 && (this.throwAt || q)) {
          if (q) h.slotQ = null;
          this.at = this.throwAt || MOV_aim(h); this.toss = 0; this.moveK = .3; this.face = Math.atan2(this.at[1] - h.y, this.at[0] - h.x);
        }
      }
      if (this.toss >= 0) {
        this.toss = Math.min(1, this.toss + dt / K.toss);
        this.rig = { hold: [.5, up, K.hw, K.th], toss: this.toss };
        if (!this.out && this.toss >= K.out) { this.out = true; MOV_fly(h, this.keg, this.at); this.keg = null; }
        if (this.toss >= 1) return false;
      }
      if (this.keg) { const p = this.t < K.grab ? [this.kx, this.ky] : MOV_kegAt(h.rig, this.rig, h.head); this.keg.x = p[0]; this.keg.y = p[1]; }   // (its place: his hands')
      return true;
    },
    end() { if (this.keg) MOV_setDown(h, this.keg); this.keg = null; },
    draw(r) { if (this.keg) MOV_drawHeld(r, h, this); }
  });
}
/** keg k, held by h, put back on the floor unlit: ahead of him (his width and 6), else beside or behind him, else at his
 *  feet; into the dark where he stands over the void, on the last open floor he stood on where he is in deep water. It is
 *  a thing again (solid, hittable, drawn). MOV.dropped knows it, for the hit that may have done it ('hurt' below) */
function MOV_setDown(h, k) {
  if (!k || k.dead) return;
  const L0 = ED.L; k.heldBy = null; k.MOV_fly = false; k.hidden = false; k.solid = true; k.hittable = true;
  if (L0 && L0.map && MOV_pit(L0, h.x, h.y)) { k.dead = true; return; }   // (over the void: gone into the dark)
  let x = h.x, y = h.y; const safe = L0 && L0.map && MOV_deep(L0, x, y) ? MOV_dry(h) : null;
  if (safe) { x = safe[0]; y = safe[1]; } else for (const da of [0, 1.57, -1.57, Math.PI]) { const a = h.facing + da, qx = h.x + Math.cos(a) * (h.r + 6), qy = h.y + Math.sin(a) * (h.r + 6); if (L0 && botWalkable(L0, qx, qy) && !MOV_solidAt(L0, qx, qy, k.r, k)) { x = qx; y = qy; break; } }
  k.x = x; k.y = y; MOV.dropped = { k, t: game.time };
}
/** where a throw goes: the mouse's ground point, or the right stick's aim (h.tx, h.ty, 20-hero.js heroAim); with
 *  neither (touch, a pad's left stick alone, the keyboard) the foe the aim assist has ahead of him, else the crowd
 *  MOV_crowd finds (most foes, 40 to TUNE.kegThrow away), else 60 ahead of him (heroAim's own) */
function MOV_aim(h) {
  const inp = h.bot ? h.bot.input : game.input;
  if (h.bot || inp.aimSource === 'mouse' || (inp.aimSource === 'pad' && inp.padAim)) return [h.tx, h.ty];
  const assist = inp.lastDevice === 'touch' ? inp.assist : CONTROL.aimAssist;
  if (assist && nearestEnemy('hero', h.x + Math.cos(h.aim) * 40, h.y + Math.sin(h.aim) * 40, 70)) return [h.tx, h.ty];   // (heroAim's assist: the foe it chose)
  const c = MOV_crowd(h); return c ? [c.x, c.y] : [h.tx, h.ty];
}
/** where a keg thrown toward at lands if nothing stops it: [x, y, how far], at the most TUNE.kegThrow from him and at the
 *  least MOV_KEG.near and his width (outside its own blast's reach on him: a throw at a foe at arm's length flies over
 *  it, MOV_flights, and its blast takes the foe); 60 ahead of him without at */
function MOV_landAt(h, at) {
  const tx = at ? at[0] : h.x + Math.cos(h.facing) * 60, ty = at ? at[1] : h.y + Math.sin(h.facing) * 60;
  const a = Math.atan2(ty - h.y, tx - h.x), d = clamp(Math.hypot(tx - h.x, ty - h.y), MOV_KEG.near + (h.r || 4.5), Math.max(TUNE.kegThrow, MOV_KEG.near + (h.r || 4.5)));
  return [h.x + Math.cos(a) * d, h.y + Math.sin(a) * d, d];
}
/** the keg leaves his hands toward (at[0], at[1]): its flight from where his hands hold it to where it lands
 *  (MOV_landAt), on an arc 48 high over its middle, in .25 to .55 s */
function MOV_fly(h, k, at) {
  if (!k || k.dead) return;
  const p = MOV_kegAt(h.rig, h.act ? h.act.rig : { hold: [.5, (h.head || 26) + 4, MOV_KEG.hw, MOV_KEG.th] }, h.head), [x1, y1, d] = MOV_landAt(h, at);
  k.heldBy = null; k.MOV_fly = true; k.MOV_thrown = true; k.hidden = true; k.solid = false; k.hittable = false; k.x = p[0]; k.y = p[1];
  MOV.flying.push({ k, h, x0: p[0], y0: p[1], z0: p[2], x1, y1, t: 0, T: clamp(d / 220, .25, .55), x: p[0], y: p[1], z: p[2], lx: p[0], ly: p[1], spin: h.facing });
  sfx('whoosh', { vol: .6, pitch: .8 });
}
/** the thrown kegs, each step: along its arc; it bursts on the first foe it meets past its own blast's reach on him
 *  (within the foe's width and 5, under its head: nearer him it flies over), on a wall (at its last open point: a wall
 *  at arm's length bursts it in his face) or where it lands; over a pit it falls, in deep water it is put out */
function MOV_flights(dt) {
  const L0 = ED.L, F = MOV.flying; if (!F.length) return;
  for (let i = F.length - 1; i >= 0; i--) {
    const f = F[i], k = f.k;
    if (!L0 || !L0.map || k.dead || (L0.things && !L0.things.includes(k))) { F.splice(i, 1); continue; }   // (another level, or gone)
    f.t += dt; const u = Math.min(1, f.t / f.T);
    f.lx = f.x; f.ly = f.y; f.x = lerp(f.x0, f.x1, u); f.y = lerp(f.y0, f.y1, u); f.z = lerp(f.z0, 0, u) + 48 * u * (1 - u); k.x = f.x; k.y = f.y;
    let at = null; const far = !f.h || Math.hypot(f.x - f.h.x, f.y - f.h.y) >= MOV_KEG.near + (f.h.r || 4.5);   // (inside its own blast's reach on him it flies over a foe: a throw in melee lands past it, MOV_landAt)
    if (L0.map.heightAt(f.x, f.y) > f.z) at = [f.lx, f.ly];   // (a wall: where it last flew free)
    else if (far) for (const m of ED.foes) if (m.alive && !m.untargetable && !(m.spawnT > 0) && Math.hypot(m.x - f.x, m.y - f.y) < (m.r || 5) + 5 && f.z < (m.z || 0) + (m.head || 20) * (m.scale || 1)) { at = [f.x, f.y]; break; }
    if (!at && u >= 1) {
      if (MOV_pit(L0, f.x, f.y)) { k.dead = true; F.splice(i, 1); P.dust(f.x, f.y, 0, 4, { speed: 20 }); continue; }   // (over the void: it falls)
      if (MOV_deep(L0, f.x, f.y)) { k.dead = true; F.splice(i, 1); P.ring(f.x, f.y, 2, 14, '#8fd8ff', .4); sfx('bloop'); continue; }   // (in deep water: put out)
      at = [f.x, f.y];
    }
    if (!at) continue;
    F.splice(i, 1); MOV_burst(f, at[0], at[1]);
  }
}
/** a thrown keg bursts at (x, y): its own fuse at once (it blows next step, its blast credited to him: lit as his hit
 *  lights a keg, so a moment's count of the kegs he set off sees it too, 91-reel.js REEL_mine) */
function MOV_burst(f, x, y) {
  const k = f.k; k.x = x; k.y = y; k.MOV_fly = false; k.hidden = false; k.solid = false; k.hittable = false;
  if (k.onHit && k.fuse < 0) k.onHit({ src: f.h, amount: 0, tags: ['toss'] });
  k.fuse = .01; k.src = f.h;
}
/** where a held keg sits (its bottom's middle, a world point), for a body posed with state s (hold, toss): between its
 *  hands; while low on its sides (the hands at its middle), over the head on them, in the heave between them */
function MOV_kegAt(rig, s, head = 26) {
  const L = rig.hand('L'), R = rig.hand('R'), hd = s && s.hold, th = hd ? hd[3] : MOV_KEG.th;
  const over = hd ? clamp((hd[1] / (head + 4) - .55) / .2, 0, 1) : 1, tp = s && s.toss ? clamp(s.toss / .3, 0, 1) : 0;
  return [(L[0] + R[0]) / 2, (L[1] + R[1]) / 2, (L[2] + R[2]) / 2 - th * lerp(.45 * (1 - over), .5, tp)];
}
/** a keg drawn at a world point (its bottom's middle), as makeKeg draws one (45-mechanics-core.js): its colour v */
function MOV_drawKeg(r, x, y, z, v) {
  r.prop('barrel', x, y, z, { color: MOV_KEG_COL[v | 0] || MOV_KEG_COL[2], size: 1.1 });
  r.queue(x, y, z, g => { const [px0, py0] = r.w(x, y, z + 16 * (E.style.propSize || 1) * (r.view.zoom || 1) / Math.max(.5, r.view.scale)); px.dot(g, px0, py0 - 1, '#e8d8a0'); px.dot(g, px0 + 1, py0 - 2, '#e8d8a0'); }, { bias: .01 });
}
/** the keg in his hands (the carry's draw): on the floor until his hands reach it, then at them */
function MOV_drawHeld(r, h, a) {
  const k = a.keg; if (!k || k.dead) return;
  const g = clamp((a.t - MOV_KEG.grab + .04) / .08, 0, 1), p = MOV_kegAt(h.rig, a.rig, h.head);
  MOV_drawKeg(r, lerp(a.kx, p[0], g), lerp(a.ky, p[1], g), Math.max(0, p[2] * g), k.v);
}
/** a keg in a ghost's hands (98-hub.js hubGhostPaint: its own canvas, its feet at (ox, oy)), for its state s -> the
 *  rectangle it painted [x, y, w, h] in that canvas, or null (none held, or past the heave's release) */
function MOV_paintHeld(g, rig, ox, oy, view, s, head = 26) {
  if (MOV.off || !s || !s.hold || s.toss >= MOV_KEG.out) return null;
  const p = MOV_kegAt(rig, s, head), o = [p[0] - rig.x, p[1] - rig.y, p[2] - (rig.z || 0)], v = view.p(o[0], o[1], o[2]), zm = view.zoom || 1;
  const pr = E.prop('barrel', { color: MOV_KEG_COL[2], size: 1.1 * zm }); if (!pr) return null;
  const spr = pr.frames[0], x = Math.round(ox + v[0]) - Math.floor(spr.w / 2), y = Math.round(oy + v[1]) - spr.h; px.sprite(g, spr, x, y, false);
  return [x, y, spr.w, spr.h];
}

/* ---------- G-3: swimming ---------- */
/** is the world point (x, y) over deep water: floor tagged 'deep', no wall */
function MOV_deep(L0, x, y) {
  const m = L0 && L0.map; if (!m || !m.floorTags) return false;
  const T = m.T || 16, cx = Math.floor(x / T), cy = Math.floor(y / T); if (cx < 0 || cy < 0 || cx >= m.w || cy >= m.h) return false;
  const i = cy * m.w + cx; return m.floorTags[i] === 'deep' && m.cells[i] === 0;
}
/** the map as the hero meets it (20-hero.js's collision; the flow field of a plan that swims): L0.map, or where it has
 *  deep water the same map with its deep cells open floor, kept till the map changes (map.version: water dug or drained
 *  while a level is played goes through map.setFloor or map.block, DESIGN.md). With the moves off, L0.map */
function MOV_wet(L0) {
  const m = L0 && L0.map; if (MOV.off || !m || !m.blocked || !m.floorTags) return m;
  let W = L0.MOV_w;
  if (!W || W.src !== m || W.v !== m.version) {
    let n = 0; const b = Uint8Array.from(m.blocked), tags = m.floorTags;
    for (let i = 0; i < b.length; i++) if (b[i] && tags[i] === 'deep' && m.cells[i] === 0) { b[i] = 0; n++; }
    W = L0.MOV_w = { src: m, v: m.version, n, m: n ? Object.assign(Object.create(m), { blocked: b }) : m };
  }
  return W.m;
}
/** the last open floor he stood on in this level ([x, y]: h.MOV_safe, the step listener's), or null */
const MOV_dry = h => (h.MOV_safe && h.MOV_safeL === ED.L ? h.MOV_safe : null);
/** where the level's paths lead while he is played (90-scenes.js): to him, or while he is over blocked floor (swimming,
 *  or flying over a gap) to the last open floor he stood on: a flow field aimed at blocked floor reaches nobody, and
 *  every foe would steer straight at him, into walls and banks */
const MOV_g = [0, 0];
function MOV_ground(h) {
  const m = ED.L && ED.L.map, s = MOV.off ? null : MOV_dry(h); MOV_g[0] = h.x; MOV_g[1] = h.y;
  if (!s || !m || !m.walkable) return MOV_g;
  const T = m.T || 16; if (m.walkable(Math.floor(h.x / T), Math.floor(h.y / T))) return MOV_g;
  MOV.applied = true; return s;
}
/** how near the banks are to a swimmer at (x, y) facing f: [ahead, behind], from 4 to 26 along his facing (undefined:
 *  further): the Humanoid lies clear of them (rig state room, engine section 17i) */
function MOV_room(L0, x, y, f) {
  const c = Math.cos(f), s = Math.sin(f), near = k => { for (let d = 4; d <= 26; d++) if (!MOV_deep(L0, x + c * d * k, y + s * d * k)) return d; return undefined; };
  return [near(1), near(-1)];
}
/** the actions that hold him in the water or (G-4) over the void: none of them gives way to the swim */
const MOV_OWN = new Set(['MOV_swim' /* not words */]), MOV_FLY = new Set(['MKB_launch' /* not words */, 'dropin']);   // (MOV_FLY: an arc or a fall that comes down by itself)
const MOV_WATER = ['#bfe8ff', '#e0f4ff', '#5ab0e8'];   // (drops and rings: the Drowned Aqueduct's own water, 47-mechanics-b.js)
let MOV_noT = -9, MOV_inT = -9;   // (game.time of the last refusal told, and of the last splash)
/** a ring, drops and a splash where he goes in (k 1) or climbs out (k under 1); one that follows at once is quiet */
function MOV_splash(h, k) {
  P.ring(h.x, h.y, 2, 8 + 10 * k, MOV_WATER[0], .4);
  if (Math.abs(game.time - MOV_inT) < .4) return; MOV_inT = game.time;
  P.bits(h.x, h.y, 1, Math.round(7 * k), MOV_WATER); sfx('bloop', { vol: .35 + .65 * k, pitch: k < 1 ? 1.35 : 1 });
}
/**
 * He swims (the step listener starts it once his middle is over deep water): the action MOV_swim, until it is not. He
 * steers as ashore, at TUNE.swimSpeed of his run, slower to gather way and to turn; every skill and roll pressed is
 * refused (its press dropped, so nothing goes off as he climbs out). -> true once begun; false where the water is not
 * deep, with the moves off, or for a hero who cannot
 */
function MOV_swim(h) {
  if (MOV.off || !h || !h.alive || h.dead || !MOV_deep(ED.L, h.x, h.y)) return false;
  MOV.applied = true;
  const thrown = !!(h.act && h.act.name === 'down'), wake = !(h.rig instanceof E.Humanoid);   // (the Humanoid's afloat drawing has rings of its own)
  h.vx *= .6; h.vy *= .6;
  const act = startAction(h, { name: 'MOV_swim' /* not words */, cancel: false, interrupt: false, noDown: true, noShadow: true, quiet: true, moveK: 1, face: h.facing, stroke: 0, wakeT: 0,
    rig: { swim: true, afloat: true, stroke: 0, room: MOV_room(ED.L, h.x, h.y, h.facing) },
    update(dt) {
      this.t += dt;
      if (h.slotQ || h.dodgeQ > 0) {
        h.slotQ = null; h.dodgeQ = 0;
        if (!h.bot && game.time - MOV_noT >= 1) { MOV_noT = game.time; MOV.refused++; notify(CAPS(TX('move.swim.refused')), '#8fe3ff', 1.4); }
      }
      if (MOV.off || !MOV_deep(ED.L, h.x, h.y)) return false;
      h.speedK = (h.speedK === undefined ? 1 : h.speedK) * TUNE.swimSpeed; h.traction = Math.min(h.traction === undefined ? 1 : h.traction, .35);   // (updateHero clears both every step)
      const v = Math.hypot(h.vx, h.vy), top = characterOf(h).speed * TUNE.heroRun * h.speedMul * TUNE.swimSpeed;
      if (v > 4) this.face = E.approachAng(this.face, Math.atan2(h.vy, h.vx), 6.4 * dt);   // (16 a second ashore, .4 of it afloat: the Mover's)
      this.stroke = approach(this.stroke, clamp(v / (top || 1), 0, 1), dt * 4);
      this.rig = { swim: true, afloat: true, stroke: this.stroke, room: MOV_room(ED.L, h.x, h.y, h.facing) };
      if (wake && (this.wakeT -= dt) <= 0) { this.wakeT = v > 12 ? .24 : .7; const c = Math.cos(h.facing) * 3, s = Math.sin(h.facing) * 3; P.ring(h.x - c, h.y - s, 3, v > 12 ? 13 : 10, MOV_WATER[0], .6); }
      return true;
    },
    end() { if (h.alive && !h.dead && !MOV_deep(ED.L, h.x, h.y)) MOV_splash(h, .4); }
  });
  if (thrown) MOV_mercy(h);
  MOV_splash(h, 1);
  return !!act;
}
/** slain in deep water (updateHero's dead branch): what his body is told over the fall's own state, and the share of time
 *  it moves at (k); null ashore. The Wanderer lies in the water as he swam and goes still (his fall would stand him up on
 *  it first); Codex's and Dan's bodies fall from their swims, and float */
function MOV_drowned(h) {
  if (MOV.off || h.z > 1 || !MOV_deep(ED.L, h.x, h.y)) return null;
  const rig = { swim: true, afloat: true, stroke: 0, room: MOV_room(ED.L, h.x, h.y, h.facing) };
  return h.rig instanceof E.Humanoid ? { k: Math.max(.08, 1 - h.deadT / 1.4), rig: Object.assign(rig, { pose: null, hurt: h.deadT < .25 }) } : { k: 1, rig };
}
/** each step, where the level has deep water or none: the last open floor he stands on (h.MOV_safe), and into the water
 *  once his middle is over it, off his roll and down on its level */
function MOV_waters(h) {
  const L0 = ED.L, m = L0 && L0.map; if (!m || !m.walkable) return;
  const T = m.T || 16;
  if (m.walkable(Math.floor(h.x / T), Math.floor(h.y / T))) { if (h.MOV_safeL !== L0 || !h.MOV_safe) { h.MOV_safe = [0, 0]; h.MOV_safeL = L0; } h.MOV_safe[0] = h.x; h.MOV_safe[1] = h.y; }
  if (MOV_wet(L0) === m) return;
  if (!MOV.applied && !(h.z > 2)) { const r = h.r || 4.5; for (let cy = Math.floor((h.y - r) / T); cy <= Math.floor((h.y + r) / T); cy++) for (let cx = Math.floor((h.x - r) / T); cx <= Math.floor((h.x + r) / T); cx++) if (MOV_deep(L0, (cx + .5) * T, (cy + .5) * T) && Math.hypot(h.x - clamp(h.x, cx * T, cx * T + T), h.y - clamp(h.y, cy * T, cy * T + T)) < r) MOV.applied = true; }   // (his width over the water: the bank would have held him back before)
  const a = h.act;
  if (h.z < 1 && h.dodgeT <= 0 && !(a && (MOV_OWN.has(a.name) || MOV_FLY.has(a.name))) && MOV_deep(L0, h.x, h.y) && MOV_swim(h) && !h.bot) tip('swim', CAPS(TX('tip.swim.water')), MOV_WATER[0]);   // (once: the save keeps it)
}
/**
 * The level's canals (connected deep cells), each with its best crossing, the one that saves the most walking first:
 * [{ near, far (a bank cell's middle each side, [x, y]), water (off the near bank, in), cells (how many to swim), gain (cells
 * of walking round it saves: 999 with no way round), n (the canal's cells), id }]. A crossing goes straight across, along a
 * row or a column; read once a level (kept till its map changes)
 */
function MOV_canals(L0) {
  const m = L0 && L0.map; if (!m || !m.floorTags || !m.walkable) return [];
  const C = L0.MOV_cn; if (C && C.src === m && C.v === m.version) return C.list;
  const W = m.w, H = m.h, T = m.T || 16, deep = i => m.floorTags[i] === 'deep' && m.cells[i] === 0, lab = new Int32Array(W * H), size = [0], best = [], mid = i => [(i % W + .5) * T, (Math.floor(i / W) + .5) * T];
  for (let s = 0; s < W * H; s++) {
    if (lab[s] || !deep(s)) continue;
    const id = size.length, q = [s]; lab[s] = id; size.push(0); best.push(null);
    for (let k = 0; k < q.length; k++) { const c = q[k], cx = c % W; size[id]++; for (const j of [cx > 0 ? c - 1 : -1, cx < W - 1 ? c + 1 : -1, c - W, c + W]) if (j >= 0 && j < W * H && !lab[j] && deep(j)) { lab[j] = id; q.push(j); } }
  }
  const F = size.length > 1 ? new E.FlowField(m) : null;
  if (F) for (let cy = 0; cy < H; cy++) for (let cx = 0; cx < W; cx++) {
    if (!m.walkable(cx, cy)) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let n = 0; const at = k => (cy + dy * k) * W + cx + dx * k, inside = k => cx + dx * k >= 0 && cx + dx * k < W && cy + dy * k >= 0 && cy + dy * k < H;
      while (inside(n + 1) && deep(at(n + 1))) n++;
      if (!n || n > 12 || !inside(n + 1) || !m.walkable(cx + dx * (n + 1), cy + dy * (n + 1))) continue;
      const a = at(0), b = at(n + 1), id = lab[at(1)]; F.update(...mid(a)); const d = F.d[b], gain = d >= 1e9 ? 999 : d - n - 1, was = best[id - 1];
      if (gain > 0 && (!was || gain > was.gain || (gain === was.gain && n < was.cells))) best[id - 1] = { near: mid(a), far: mid(b), water: mid(at(1)), cells: n, gain, n: size[id], id };
    }
  }
  const list = best.filter(Boolean).sort((a, b) => b.gain - a.gain || a.id - b.id); L0.MOV_cn = { src: m, v: m.version, list }; return list;
}

// the thrown kegs' flight, his way into deep water, and the prompts: lift a keg in reach, throw the one he holds (never for a bot; an execution's
// prompt, set in its own earlier 'step', comes first, and so does an item to pick up: 90-scenes.js pickupPrompt, an item
// only interact picks up). The tip: asked for once a level until he has had it (it waits out a card: one call, not one
// a step)
let MOV_told = false;
BUS.on('step', e => {
  if (MOV.off) return;
  MOV_flights(e.dt);
  const h = ED.hero; if (h && h.alive && !h.dead) MOV_waters(h);
  if (!h || !h.alive || h.dead || ED.mode !== 'level' || UI.prompt || UI.modal) return;
  if (h.bot) { botKeg(h); return; }   // (the autopilot's show: 93-autopilot.js)
  const a = h.act;
  if (a && a.name === 'MOV_carry') {
    if (a.toss < 0 && a.t >= MOV_KEG.lift && !a.throwAt) { UI.prompt = '{key:interact} ' + TX('move.prompt.throw'); UI.promptVerb = TX('move.verb.throw'); UI.promptFn = () => { a.throwAt = MOV_aim(h); }; }
    return;
  }
  if (!heroFree(h)) return;
  const k = MOV_kegNear(h); if (!k) return;
  pickupPrompt(h); if (UI.prompt) return;   // (an item by the keg: its prompt, and interact picks it up first)
  if (!MOV_told) { MOV_told = true; tip('keg', CAPS(TX('tip.keg.carry')), '#ffd36a'); }   // (once: the save keeps it)
  UI.prompt = '{key:interact} ' + TX('move.prompt.lift'); UI.promptVerb = TX('move.verb.lift'); UI.promptFn = () => MOV_lift(h, k);
}, 'global');
// the gallery's keg in his hands, the kegs in flight, and where the keg he holds up would land (a ring on the floor, for
// the player: on a pad or a touch screen nothing else shows it, and a throw past its range falls short)
BUS.on('draw', e => {
  if (MOV.off) return;
  const r = e.r, h = ED.hero;   // (the keg he carries draws with him: the action's draw, called by drawHero)
  const a = h && h.act;
  if (a && a.name === 'MOV_carry' && !h.bot && !h.dead && ED.mode === 'level' && a.keg && a.toss < 0 && a.t >= MOV_KEG.lift && !UI.hideHud) {
    const [x, y] = MOV_landAt(h, a.throwAt || MOV_aim(h)), p = game.reduceMotion ? 1 : 1 + .15 * Math.sin(game.time * 6);   // (a keg's width, breathing; still where the player asks for less motion)
    r.decal(() => { r.groundRing(x, y, 7 * p, '#ffd36a', .75); r.groundRing(x, y, 2.5, '#ffd36a', .55); }, { emissive: .5 });
  }
  if (h && ED.mode === 'gallery' && h.rigState && h.rigState.hold && !(h.rigState.toss >= MOV_KEG.out) && h.rig) {   // (the POSES reel's carry and throw: on the floor ahead until his hands have it; gone where a throw lets go)
    const s = h.rigState, p = MOV_kegAt(h.rig, s, h.head), g = clamp(s.hold[1] / ((h.head || 26) + 4) / .15, 0, 1), f = s.facing || 0;
    MOV_drawKeg(r, lerp(h.x + Math.cos(f) * s.hold[0], p[0], g), lerp(h.y + Math.sin(f) * s.hold[0], p[1], g), Math.max(0, p[2] * g), 2);
  }
  for (const f of MOV.flying) if (!f.k.dead) MOV_drawKeg(r, f.x, f.y, Math.max(0, f.z), f.k.v);
}, 'global');
// a hit that made him set a keg down lights it (any hit lights a keg), on a fuse longer than his mercy after that hit
// (TUNE.hurtInv and a quarter second: MOV_DROP_FUSE): its blast takes those about him, and him only if he stays by it;
// a knockdown's never (he lies untouchable longer). A thrown keg's own blast counts its kills
const MOV_DROP_FUSE = .25;
BUS.on('hurt', e => { const d = MOV.dropped; if (d && e.tgt === ED.hero && d.t === game.time && !d.k.dead && d.k.fuse < 0) { d.k.fuse = Math.max(0, TUNE.hurtInv) + MOV_DROP_FUSE; d.k.src = e.tgt; } MOV.dropped = null; }, 'global');
BUS.on('kill', e => { if (MOV.tossing && e.tgt && e.tgt.team === 'foe') MOV.tossKills++; }, 'global');
BUS.on('levelStart', () => { MOV.flying.length = 0; MOV.dropped = null; MOV_told = false; }, 'global');
// leaving a level (the town portal, the waystone, a descent) with a keg in his hands or in the air: it is set down where
// he stands, or where it flew, unlit, in the level that is kept (90-scenes.js levelScene's exit; the town scene drops his
// action without its end)
BUS.on('levelEnd', () => {
  const h = ED.hero; if (h && h.act && h.act.name === 'MOV_carry') endAction(h);
  const L0 = ED.L; for (const f of MOV.flying) { const k = f.k; if (!k || k.dead) continue; k.MOV_fly = k.MOV_thrown = false; k.hidden = false; k.solid = k.hittable = true; if (!L0 || !L0.map || !botWalkable(L0, k.x, k.y)) k.dead = true; }   // (over a pit, water or a wall: gone)
  MOV.flying.length = 0; MOV.dropped = null;
}, 'global');
