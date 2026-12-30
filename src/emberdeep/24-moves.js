/* =============================================================================
 * THE HERO'S MOVES (Part G of git show c90d6af:docs/HANDOFF-52IN1.md; D172, D173, D175, D178 to D181): what the engine's roaming hero (E.Mover, engine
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
 * headYaw back). Each move is one row (18-characters.js, one row a move; this file's are below, under THE ROWS): checkRig
 * holds every body to them, and a ghost in a 52in1 ghost race wears them (MOV_ghost, 98-hub.js's frame field g). MOV_capeFree: 20-hero.js's cape settling waits while a pose bends a body.
 * G-2, knocked off his feet and kegs in hand (behaviours: MOV.applied turns true the first time one changes play):
 *   knock     a crushing blow (20-hero.js knockDown) throws him off his feet: a short hop (MOV_hop: TUNE.knockHop up,
 *             with the shove the blow gave) landing on his back; the time he lies and the get-up keep their lengths,
 *             and once he stands he blinks, untouchable for TUNE.hurtInv (MOV_mercy, MOV_alpha: drawHero's alpha; a
 *             steady .7 where the player asks for less motion). No hop where the shove heads for a wall low enough to
 *             hop within 40 (in the air the engine would let him over it); over a drop he is thrown too, and catches
 *             the lip (ledge, below); toward deep water he is thrown in, and swims. An action that keeps him off the
 *             floor (noDown: the swim, a lip, a rope, a line) takes the blow as a flinch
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
 *             flags, read by 20-hero.js: noDown, noShadow, quiet (and collide: false, an action that owns his
 *             place: the void's, below). A foe's storm hit still runs through the water, and it puts out his burning (47-mechanics-b.js).
 *             Slain afloat he lies in the water (MOV_drowned)
 *   the foes  cannot follow: the level's flow field leads to the last open floor he stood on while he swims (or flies
 *             over a gap: MOV_ground, 90-scenes.js), so they gather at that bank. The autopilot never heads into deep
 *             water, and knocked in it makes for the nearest bank (93-autopilot.js botThink)
 *   MOV.canals() the level's canals (connected deep cells), each with the crossing that saves the most walking (MOV_canals)
 * G-4, the void (an action over it owns his place, collide: false: his way is worked out, never simulated, so it cannot
 * strand him, and nothing hurts him on it, MOV_hold; cut short by his death or by the level being left, it puts him on firm
 * floor):
 *   ledge     come down on the void (a roll that ends over it, a knockdown's hop, a leap) he catches the lip the collision
 *             would have put him back on (MOV_catch, at 20-hero.js's collision line; MOV_rolledOff as a roll ends) and hangs
 *             there (MOV_hang): he climbs back after TUNE.ledgeWait, at once when he pushes toward the lip or presses a
 *             skill, quicker on a roll, and has his mercy. A fresh push away lets go: he falls into the dark, and stands on
 *             the lip again TUNE.fallCost of his life the poorer. What the floor before him hides of a body under it is
 *             rubbed out of his picture (MOV_hideUnder): the void is the theme's own painting, so nothing else would
 *   rope      over a gap a roll cannot cross, where a chasm runs (MOV_place, MOV_ropes: two to a level at most, placed on
 *             its first step from a stream of its own): "Swing across" (interact) by either lip (MOV_swing); it rests
 *             TUNE.ropeRest after
 *   line      a zip line from island to island, where launch pads are (MOV_cables): "Ride the line" by its high post
 *             (MOV_ride), one way, to TUNE.zipTop; he drops off past the far rim and rolls
 *   roll      out of a launch pad's long flight (MOV_LONG: 47-mechanics-b.js) and off a line, 34 on, where there is room
 *             (MOV_roll, MOV_rollOk)
 *   The autopilot never heads for a rope or a line; a clip's show takes a rope by its way (93-autopilot.js botRope), and its
 *   plans take both (91-reel.js). L.MOV = { ropes, cables } holds a level's, rope.busy and line.busy while someone is on one.
 * The bodies hold and toss (the Humanoid's own 17g poses; CodexRig's and DanRig's own: the BODY CONTRACT) and the keg is
 * drawn at their hands (MOV_kegAt: hands on its sides while low, under it over his head); a ghost carries one too
 * (MOV_ghost code 4). They swim too: the Humanoid afloat (section 17i: his limbs seen through the water, its rings), Codex
 * skimming nose down, Dan flat on the water (a ghost: code 1); Codex's and Dan's wake is MOV_swim's. They hang from a lip
 * and from a rope or a line in poses of their own (hang, hangZ, swing, reach; gripZ: how high a body's hands hold a rope; a
 * ghost: codes 2 and 3). Its words are lines (24-moves.lines.json: move.*, and the tips tip.keg.carry, tip.swim.water,
 * tip.ledge.hang, tip.rope.swing and tip.cable.ride).
 * ?moves=off (or __ed.MOV.off = true) makes every hook do nothing, here and in the parts that came after: no move is there,
 * and nothing that is placed in a depth for hands to find (17-hands.js mayPlace); the gallery's POSES reel goes without the
 * moves' rows (tests and filmstrip comparisons use it). It is not the game from before Part G. What stays: the shapes the
 * levels have now (52-layouts.js: of the planned depths 3, 4, 6 to 9 and 11 to 14 are other levels than they were), one owner
 * of a foe's body and one crash for whatever flies (30-foe-acts.js: a foe launched over the void falls there), a new game that
 * begins in depth 1, and no captured landing or death for the Wanderer. So compare two builds with the moves off in both, and
 * never one without them with an older one. MOV.stage(name) puts the hero where a
 * move shows ('teeter', 'pant', 'knock', 'carry', 'throw', 'swim', 'ledge', 'letgo', 'rope', 'cable', 'roll': filmstrips,
 * clips, tests).
 * Private names start with MOV_.
 * ============================================================================= */
const MOV = {
  /** true: every move's hook does nothing, and nothing is placed for hands (?moves=off, or set by a test; what stays all the same: the header) */
  off: qs.get('moves') === 'off',
  /** true once a move has changed play this run (a test compares two runs until then): a knockdown's hop or mercy, a keg
   *  lifted, his width over deep water, the foes' way turned while he is over blocked floor, a lip caught, a rope or a line
   *  taken, a landing rolled out of (the posts of a level's lines are solid from its first step: a test that compares sets
   *  noPlace). G-1's lively moves never set
   *  it: they are poses (a cast in the moment after one is D174's) */
  applied: false,
  /** thrown kegs in the air: { k, h, x0, y0, z0, x1, y1, t, T, x, y, z, lx, ly } (MOV_fly) */
  flying: [],
  /** the keg a hero just set down ({ k, h: that hero, t: game.time }): the 'hurt' listener lights it if a blow on h did it */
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
  /** this level's ropes and zip lines (MOV_place: L.MOV); swing(h, rope), ride(h, line): h takes one from where he is;
   *  noPlace true (?place=off): a level entered from now on has neither, nor anything new for hands to find (17-hands.js): tests */
  ropes: () => (ED.L && ED.L.MOV || {}).ropes || [], cables: () => (ED.L && ED.L.MOV || {}).cables || [], swing: (h, R0) => MOV_swing(h, R0), ride: (h, C) => MOV_ride(h, C), noPlace: qs.get('place') === 'off',
  /** put the hero where a move shows on this level and start it: 'teeter' (stood at the nearest pit's edge, facing the
   *  drop), 'pant', 'knock', 'carry', 'throw', 'swim', 'ledge', 'letgo', 'rope', 'cable', 'roll' and what other parts bring:
   *  the stages of the moves' rows (stage: 18-characters.js, one row a move; this file's are below, under THE ROWS). way: which
   *  of them, where a stage has several (the side a drop is on, the way-th rope). -> true, or false where the level has none
   *  of it, or no hero */
  stage(name, way) {
    const h = ED.hero, L0 = ED.L; if (!h || !h.alive || h.dead || !L0 || !L0.map) return false;
    const S = MOV_stages(h).find(q => q.name === name); return !!S && !!S.begin(h, L0, way);
  },
  /** every stage there is, with a hero those he has (what the character test plays: name, depth, act, secs, steps, holds) */
  stages: h => MOV_stages(h)
};
/** the stages the rows bring: [{ name, on(s): does state s say the row's word, and the stage's own fields }] */
const MOV_stages = h => ROWS.flatMap(M => (M.stage ? [].concat(M.stage) : []).filter(q => !h || !q.has || q.has(h)).map(q => Object.assign({ name: M.id, on: s => !!s && rowIs(M, s) !== null }, q)));
/** hero h's action ended, his roll over, at (x, y) at rest facing a, the camera there at once: how a stage begins */
function MOV_put(h, x, y, a) { if (h.act) endAction(h); h.dodgeT = 0; h.x = x; h.y = y; h.vx = h.vy = 0; if (a !== undefined) h.facing = h.aim = a; game.cam.snap = true; }
/** is the world point (x, y) over a pit (the void, a chasm's rift): pit-tagged floor with no wall (46-mechanics-a.js's
 *  test, which its block keeps to itself) */
function MOV_pit(L0, x, y) {
  const m = L0.map, T = m.T || 16, cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (cx < 0 || cy < 0 || cx >= m.w || cy >= m.h || !m.floorTags) return false;
  const i = cy * m.w + cx; return m.floorTags[i] === 'pit' && m.cells[i] === 0;
}
/** the pit's edge nearest (x, y) on open floor, with two cells of pit beyond it: [x, y, the facing toward the drop] a
 *  body's width from the lip, or null (MOV.stage('teeter'), 'ledge'); way: only a lip with the drop on that side */
function MOV_edge(L0, x, y, way = null) {
  const m = L0.map, T = m.T || 16, h = ED.hero, r = (h && h.r) || 4.5; let best = null, bd = 1e9;
  for (let cy = 0; cy < m.h; cy++) for (let cx = 0; cx < m.w; cx++) {
    if (!m.walkable(cx, cy) || (m.floorTags && m.floorTags[cy * m.w + cx])) continue;   // (plain floor: never a bridge, a rail or lava)
    for (const [dx, dy] of way ? [way] : [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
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
  const fire = !town && body && !rs.pose && t > .8 ? TRS_beside(h, t) : null; if (fire) { rs.sit = T.sat = true; rs.fireside = .54 + .2 * Math.sin(t * 1.1); rs.lookAt = [fire.x, fire.y, 6]; return; }   // (a camp's fire at his feet, and a friend who sits by it: 54-treasure.js)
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
  o.MOV_bent = rs && (rs.teeter || rs.pant || rs.sit || rs.stretch || rs.hold || rs.swim || rs.leapIn || rs.fallIn || rs.landIn) ? 0 : (o.MOV_bent === undefined ? 9 : o.MOV_bent) + dt;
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
/* ---------- the ghosts: a move whose words do not travel by themselves (18-characters.js, one row a move: ghost, held) ---------- */
/** the ghost frame's field g (98-hub.js hubFrame: a 52in1 ghost race, a shared world's records) for rig state rs: null, or { g: [code, its numbers] of the move he
 *  is in, the highest rank's that has a ghost, keys: what it carries, which the frame then does not send by name }. head: his height (a lift's share of it) */
function MOV_ghost(rs, head = 26) {
  if (!rs || MOV.off) return null;
  for (let i = ROWS.length - 1; i >= 0; i--) { const M = ROWS[i], G = M.ghost; if (!G || rowIs(M, rs) === null) continue; const l = rs[G.keys[0]], v = G.pack ? G.pack(rs, head) : Array.isArray(l) ? l.slice(0, 8).map(n => Math.round((+n || 0) * 100) / 100) : []; if (v) return { g: [G.code || M.id, ...v], keys: G.keys }; }
  return null;
}
/** does some move's g carry this key of the rig state? */
const MOV_ghosted = k => { if (MOV_ghosted.n !== ROWS.length) { MOV_ghosted.n = ROWS.length; MOV_ghosted.keys = new Set(ROWS.flatMap(M => (M.ghost ? M.ghost.keys : []))); } return MOV_ghosted.keys.has(k); };
/** a frame's g as rig-state keys for the ghost's body (only its row's, only numbers: it came from another copy); {} for 0 or a move this build does not
 *  know. head: the ghost's character's height (a keg's lift); at: where it is and faces ({ x, y, facing }) */
function MOV_unghost(g, head = 26, at = null) {
  if (MOV.off || !Array.isArray(g)) return {};
  const M = ROWS.find(q => q.ghost && (q.ghost.code || q.id) === g[0]); if (!M) return {};
  const v = g.slice(1, 9).map(n => (typeof n === 'number' && isFinite(n) ? n : 0)), k = M.ghost.keys[0]; return M.ghost.open ? M.ghost.open(v, head, at) : { [k]: v.length ? v : true };
}
/** the row that says what a body in state s has in its hands (held: the highest rank's that is on), or null. Hands up for something that is not a keg's height have a body in them (23b-throw.js), which is drawn where it is: no keg is painted there */
const MOV_heldRow = s => { for (let i = ROWS.length - 1; i >= 0; i--) if (ROWS[i].held !== undefined && rowIs(ROWS[i], s) !== null && !(ROWS[i].held === MOV_paintKeg && s.hold && s.hold[3] !== MOV_KEG.th)) return ROWS[i]; return null; };
/** has it something in them that the other screens paint? */
const MOV_holds = s => !!(MOV_heldRow(s) || {}).held;
/** what a ghost, or another player's hero in a shared world, has in its hands (98-hub.js hubGhostPaint, 98-net.js: its own canvas, its feet at (ox, oy)), for
 *  its state s -> the rectangle it painted [x, y, w, h] in that canvas, or null. The row that says what it is paints it (held; its o.race is
 *  false in a shared world, where the thing itself may be there) */
function MOV_paintHeld(g, rig, ox, oy, view, s, head = 26) {
  const M = MOV.off || !s ? null : MOV_heldRow(s); if (!M || !M.held) return null;
  const to = p => { const q = view.p(p[0] - rig.x, p[1] - rig.y, p[2] - (rig.z || 0)); return [ox + q[0], oy + q[1]]; }, [x, y] = to(s.hold ? MOV_kegAt(rig, s, head) : rig.hand('R'));
  return M.held(g, x, y, { rig, s, view, zoom: view.zoom || 1, head, v: rowIs(M, s), race: !ED.net, to }) || null;
}

/* ---------- THE ROWS of this file (18-characters.js, one row a move): what the bodies show, the ghosts wear, the gallery's POSES reel plays and MOV.stage
 * begins. The idle's (rank 0) have their poses here; those whose numbers go by a lip, a rope, a keg or the water are the rigs' own (21-codex.js,
 * 22-char-dan.js). Their words are lines of 92-gallery.lines.json ---------- */
def('moves', 'look_about', { word: 'lookAt', look: true, state: { lookAt: { yaw: .9, pitch: 0 } }, gallery: t => ({ lookAt: { yaw: 1.1 * Math.sin(t * 1.2), pitch: .15 * Math.sin(t * .7) } }) });
def('moves', 'stretch', { rank: 0, gives: 'all', rate: 6, state: { stretch: 1 }, gallery: t => ({ stretch: E.ease.inOut(clamp(1.5 - 1.5 * Math.cos(t * 1.4), 0, 1)) }),
  codex: { hands: [0, 10.5, 32.5], quill: [.1, .3, 1], palm: [.1, -.3, 1], gripL: 0, add: { z: 1.2, wide: .7, shut: -.25, nod: -.3, leaves: [0, 1.5, 0] } },   // (both gauntlets high, the covers fanned wide, the mask tipped back)
  dan: { arms: [.5, 7, 9.5, 72, 55], add: { z: 1, tilt: [-30 * E.DEG, 0], nod: -.45 } } });   // (raised high and wide)
def('moves', 'foot_tap', { word: 'tap', rank: 0, gives: 'all', rate: 6, state: { pose: 'hips', tap: true }, vs: { pose: 'hips' }, gallery: { pose: 'hips', tap: true },
  codex: (x, t, s, rig) => ({ R: [3.2, 6.6, 19.4 + 1.4 * Math.max(0, Math.sin(rig.t * 8.5))], quill: [.6, .1, -.8] }),   // (the right gauntlet drums on the cover, the quill turned down out of the way)
  dan: (x, t, s, rig) => ({ idle: 1, arms: [5, -1.2, -1.5, 38, -62, .9], add: { nod: -.1, footR: [.8, 0, Math.max(0, Math.sin(rig.t * 8.5)) * 1.6] } }) });   // (its scythes folded across its chest, a talon tapping)
def('moves', 'sit', { rank: 0, state: { sit: true }, secs: 1, gallery: { sit: true },
  ghost: { code: 7, keys: ['sit', 'doze'], pack: s => (s.doze ? [1] : []), open: v => ({ sit: true, doze: v[0] === 1 }) } });   // (1: dozing)
def('moves', 'doze', { rank: 0, state: { sit: true, doze: true }, secs: 1.5, vs: { sit: true }, gallery: { sit: true, doze: true } });
def('moves', 'teeter', { rank: 0, gives: 'all', rate: { codex: 7, dan: [7, 6] }, state: { teeter: 1, expr: 'shout' }, gallery: { teeter: 1, expr: 'shout', lookAt: { yaw: 0, pitch: -.55 } },
  step(rig, s, dt) { rig.drop = s.teeter ? approach(rig.drop || 1, s.teeter < 0 ? -1 : 1, dt * 6) : rig.drop || 1; rig.wheel = (rig.wheel || 0) + dt * rig.drop; },   // (the drop, 1 ahead, -1 behind, turned over smoothly, and the arms' wheeling with it)
  codex(x, t, s, rig) { const d = rig.drop, a = rig.wheel * 9, k = rig.t; return { L: [4 + 5 * Math.cos(a), 12.5, 25 + 5 * Math.sin(a)], R: [4 + 5 * Math.cos(a + 2.5), 12.5, 25 + 5 * Math.sin(a + 2.5)], palm: [.2, -.6, .7], gripL: 0, add: { tilt: [d * (.3 + .08 * Math.sin(k * 10)), .1 * Math.sin(k * 7)], wide: .25 } }; },   // (it pitches out over the drop, or back from it, its gauntlets wheeling)
  dan(x, t, s, rig) { const d = rig.drop, k = rig.t, arm = a => [1 + 3 * Math.cos(a), 8, 3 + 3 * Math.sin(a), 30 + 25 * Math.sin(a), 70]; return { armR: arm(rig.wheel * 8), armL: arm(rig.wheel * 8 + 2.5), add: { z: 1.2, at: [-1.5 * d, Math.sin(k * 6) * .8], tilt: [(-22 + 6 * Math.sin(k * 7)) * E.DEG, 0], tail: [0, 0, 1] } }; },   // (spread, wheeling, its tail lashing)
  ghost: { code: 5, keys: ['teeter'], pack: s => [s.teeter < 0 ? -1 : 1], open: v => ({ teeter: v[0] < 0 ? -1 : 1, expr: 'shout' }) },
  stage: { depth: 3, secs: 1.2, begin(h, L0) { const e = MOV_edge(L0, h.x, h.y); if (!e) return false; MOV_put(h, e[0], e[1], e[2]); h.idleT = 0; return true; } } });   // (stood at the nearest pit's edge, facing the drop)
def('moves', 'balance', { rank: 0, gives: 'all', rate: 6, state: { balance: true, vx: 30 }, vs: { vx: 30 }, gallery: { balance: true, run: .45, lookAt: { yaw: 0, pitch: -.32 } },
  codex(x, t, s, rig) { const k = Math.sin(rig.t * 1.3) * .2 + Math.sin(rig.t * 2.9) * .06; return { L: [2, 16.5, 25 + k * 10], R: [2, 16.5, 25 - k * 10], palm: [.2, -.6, .7], gripL: 0, add: { tilt: [0, k * .5] } }; },   // (out wide, tipping one way and the other)
  dan(x, t, s, rig) { const k = Math.sin(rig.t * 1.3) * .2 + Math.sin(rig.t * 2.9) * .06; return { armL: [.5, 10.5, -k * 8, -8 - k * 30, 92], armR: [.5, 10.5, k * 8, -8 + k * 30, 92] }; },
  ghost: { code: 8, keys: ['balance'], open: () => ({ balance: true }) } });
def('moves', 'out_of_breath', { word: 'pant', rank: 0, gives: 'all', rate: 4, state: { pant: true }, secs: .8, gallery: { pant: true },
  codex(x, t, s, rig) { const k = rig.t, b = Math.sin(k * 5); return { L: [5.5, 7.5, 16 + .6 * b], R: [5.5, 7.5, 16 + .6 * Math.sin(k * 5 + .4)], add: { z: -3 + .7 * b, tilt: [.28, 0], nod: .35, shut: .12 + .1 * Math.sin(k * 16), leaves: [0, 2, 0] } }; },   // (sagged low, the hands hanging, the covers riffling, the leaves in a hurry)
  dan: (x, t, s, rig) => ({ arms: [3, 3.2, -8.5, -80, 12], add: { z: -1.4, tilt: [15 * E.DEG, 0], nod: .5, heave: 1, jaw: .45 + .25 * Math.sin(rig.t * 6) } }),   // (its scythes hanging, their tips near the floor, its maw open)
  ghost: { code: 6, keys: ['pant'], open: () => ({ pant: true }) },
  stage: { name: 'pant', depth: 1, secs: 1.4, begin(h) {   // (dry for this demonstration, since in play he shakes off a swim before he pants)
    if (h.act) endAction(h); if (h.AIL) h.AIL.wet = 0; h.dodges = 0; h.dodgeRe = Math.max(h.dodgeRe, TUNE.dodgeRecharge); h.vx = h.vy = 0; return true; } } });
// G-2: thrown off his feet (the hop, on his back, up again), a keg carried over his head, and one lifted and thrown
def('moves', 'thrown', { when: s => s.down && s.hurt && s.z > 0, state: { down: 1, hurt: true, z: 8 }, secs: .3,
  gallery: t => { const c = t % 2.6, z = c < .27 ? 70 * c - 260 * c * c : 0; return { down: c < 1.9 ? 1 : 0, hurt: z > 0, z: Math.max(0, z), expr: z > 0 ? 'wince' : null }; },
  stage: { name: 'knock', depth: 1, act: 'down', secs: 1.6, begin(h) {   // (a crushing blow from ahead, no damage, under DEV.god too: a shove and the knockdown, as heroReact gives them)
    if (h.act) endAction(h); h.inv = 0; h.vx = h.vy = 0; h.react({ src: { x: h.x + Math.cos(h.facing) * 12, y: h.y + Math.sin(h.facing) * 12, team: 'foe' }, kb: 200, dmg: 0, amount: 0, knockdown: true }); return !!(h.act && h.act.name === 'down'); } } });
def('moves', 'carry', { word: 'hold', state: { hold: [.5, 30, 5, 12] }, gallery: () => ({ hold: [.5, GAL_up(), 5, 12], run: .45 }), held: MOV_paintKeg,
  // [the heave's progress, 0 to 1, while he throws it; under 0 while he lifts it, -1 on the floor to 0 over his head], and for a thing that is not a keg's size half its width and its height
  ghost: { code: 4, keys: ['hold', 'toss'],
    pack(s, head) { const H = s.hold, v = s.toss > 0 ? Math.round(clamp(s.toss, 0, 1) * 100) / 100 : Math.round((clamp(H[1] / (head + 4), 0, 1) - 1) * 100) / 100; return H[2] === MOV_KEG.hw && H[3] === MOV_KEG.th ? [v] : [v, hubRound(H[2]), hubRound(H[3])]; },
    open([v, hw, th], head) { const e = v < 0 ? clamp(1 + v, 0, 1) : 1, up = (+head > 0 ? +head : 26) + 4, w = [hw > 0 ? Math.min(hw, 20) : MOV_KEG.hw, th > 0 ? Math.min(th, 60) : MOV_KEG.th]; return v > 0 ? { hold: [.5, up, ...w], toss: clamp(v, 0, 1) } : { hold: [lerp(8, .5, e), up * e, ...w] }; } },
  stage: { begin(h, L0) {   // (stood by the nearest unlit keg, his width and its own and 2 off its side nearest him, on open floor, facing it, and lifting it)
    if (MOV.off) return false;
    let k = null, bd = 1e9; for (const t of L0.things) if (MOV_kegFree(t)) { const d = Math.hypot(t.x - h.x, t.y - h.y); if (d < bd) { bd = d; k = t; } }
    if (!k) return false;
    const a0 = Math.atan2(h.y - k.y, h.x - k.x), d0 = h.r + k.r + 2; let spot = null; if (h.act) endAction(h); h.dodgeT = 0;
    for (const da of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) { const a = a0 + da, x = k.x + Math.cos(a) * d0, y = k.y + Math.sin(a) * d0; if (botWalkable(L0, x, y) && !MOV_solidAt(L0, x, y, h.r, k)) { spot = [x, y]; break; } }
    if (!spot) return false;
    MOV_put(h, spot[0], spot[1], Math.atan2(k.y - spot[1], k.x - spot[0])); return MOV_lift(h, k); } } });
def('moves', 'throw', { word: 'toss', state: { hold: [.5, 30, 5, 12], toss: .6 }, secs: .3, vs: { hold: [.5, 30, 5, 12] },
  gallery: t => { const c = t % 2.4, e = E.ease.inOut(clamp((c - .1) / .3, 0, 1)); return c < 1.1 ? { hold: [lerp(9, .5, e), GAL_up() * e, 5, 12] } : c < 1.34 ? { hold: [.5, GAL_up(), 5, 12], toss: (c - 1.1) / .24 } : {}; },
  stage: { depth: 1, act: 'MOV_carry' /* not words */, secs: 1.4, begin(h) {   // (that, then thrown at once at the nearest crowd 40 to TUNE.kegThrow away, else ahead of him)
    if (!MOV.stage('carry')) return false; const c = MOV_crowd(h); h.act.throwAt = c ? [c.x, c.y] : [h.x + Math.cos(h.facing) * 70, h.y + Math.sin(h.facing) * 70]; return true; } } });
// G-3: swimming, going ahead at his stroke; in the gallery on the spot, his strokes quickening and easing (galPool draws the water)
def('moves', 'swim', { state: { swim: true, afloat: true, stroke: .6, vx: 40 }, below: true, sunk: 3, gallery: t => ({ swim: true, afloat: true, stroke: .5 + .4 * Math.sin(t * .9) }),
  ghost: { code: 1, keys: ['swim', 'afloat', 'stroke', 'room'], pack: s => [Math.round(clamp(+s.stroke || 0, 0, 1) * 100) / 100], open: (v, head, at) => ({ swim: true, afloat: true, stroke: clamp(v[0], 0, 1), room: at ? MOV_room(ED.L, at.x, at.y, at.facing) : undefined }) },   // (the stroke; how near the banks are, MOV_room, is read off this copy's own level)
  stage: { begin(h, L0) {   // (in the water off the near bank of the level's best crossing, MOV.canals()[0], facing the far one)
    const c = MOV.off ? null : MOV_canals(L0)[0]; if (!c) return false;
    MOV_put(h, c.near[0], c.near[1], Math.atan2(c.far[1] - c.near[1], c.far[0] - c.near[0])); h.MOV_safe = [h.x, h.y]; h.MOV_safeL = L0; h.x = c.water[0]; h.y = c.water[1]; return MOV_swim(h); } } });
// G-4: the void: hanging at a lip, on a rope, down a line (galGrip draws what he holds), and the roll out of a long landing, which is the engine's
{ const over = (h, L0, way) => {   // (come down 6 past the nearest lip, as a roll that falls short; way [dx, dy]: the side the drop is on)
    const e = MOV.off ? null : MOV_edge(L0, h.x, h.y, way); if (!e) return false;
    if (h.act) endAction(h); h.dodgeT = 0; h.slotQ = null; h.dodgeQ = 0; const c = Math.cos(e[2]), n = Math.sin(e[2]), d = h.r + 6.5; h.MOV_safe = [e[0], e[1]]; h.MOV_safeL = L0;
    MOV_put(h, e[0] + c * d, e[1] + n * d, e[2]); h.z = 0; if (!MOV_catch(h)) { h.x = e[0]; h.y = e[1]; return false; } return true; };
  const line = (kind, begin) => (h, L0, way) => { const V = MOV.off ? null : MOV_place(L0), P0 = V && V[kind][way || 0]; if (!P0) return false; const p = kind === 'ropes' ? P0.a : [P0.a[0] - P0.ux * 9, P0.a[1] - P0.uy * 9]; MOV_put(h, p[0], p[1], P0.ang); P0.rest = P0.at = 0; return begin(h, P0); };   // (the level's first, or the way-th, taken from its near lip, its high post)
  const rope = (s, rig, head) => ({ up: MOV_gripOf(rig, head), on: true, under: 8, what: 'rope (over its place, ' /* not words: checkRig's report */ + MOV_gripOf(rig, head) + ' up: gripZ)' /* not words */ });
  def('moves', 'hang', { state: { hang: true, hangZ: 26 }, secs: .5, grip: s => ({ up: s.hangZ, under: 8, what: 'lip it hangs from (hangZ ' /* not words: checkRig's report */ + s.hangZ + ')' }),
    gallery: t => ({ hang: true, hangZ: GAL_up() - 4, z: 6, expr: 'wince', facing: Math.atan2(-game.view.fy, -game.view.fx) + .5 * Math.sin(t * .6) }),
    ghost: { code: 2, keys: ['hang', 'hangZ'], pack: s => [Math.round(clamp(+s.hangZ || 0, 0, 60) * 10) / 10], open: v => ({ hang: true, hangZ: clamp(v[0], 0, 60) }) },   // (its height over his feet)
    stage: [{ name: 'ledge', depth: 3, act: 'MOV_hang' /* not words */, holds: (h, a) => (a.part === 'hang' ? 0 : null), begin: over },
      { name: 'letgo', depth: 3, act: 'MOV_hang' /* not words */, holds: (h, a) => (a.part === 'hang' ? 0 : null), begin(h, L0, way) { if (!over(h, L0, way)) return false; h.act.letgo = true; return true; } }] });   // (that, and let go of)
  def('moves', 'rope_swing', { when: s => s.swing !== undefined && s.swing !== null, state: { swing: .8 }, secs: .5, grip: rope, gallery: t => ({ swing: .55 * Math.sin(t * 2.4), z: 8 }),
    ghost: { code: 3, keys: ['swing', 'swingMove'], pack(s) { const a = Math.round(clamp(+s.swing || 0, -1.6, 1.6) * 100) / 100; return s.swingMove === false ? [a, 1] : [a]; }, open: v => (v[1] === 1 ? { swing: clamp(v[0], -1.6, 1.6), swingMove: false } : { swing: clamp(v[0], -1.6, 1.6) }) },   // (the angle he hangs at; 1: down a line)
    stage: { name: 'rope', depth: 3, act: 'MOV_rope' /* not words */, holds: (h, a) => (a.part === 'swing' ? a.rope.H - (a.rope.H - 2 - a.grip) * Math.cos(a.rope.th) : null), begin: line('ropes', (h, R0) => MOV_swing(h, R0)) } });
  def('moves', 'zip_line', { when: s => s.swing !== undefined && s.swing !== null && s.swingMove === false, state: { swing: -.3, swingMove: false, vx: 120 }, secs: .5, vs: { vx: 120 }, grip: rope, gallery: t => ({ swing: -.3 + .04 * Math.sin(t * 5), swingMove: false, z: 8, expr: 'shout' }),
    stage: { name: 'cable', depth: 13, act: 'MOV_cable' /* not words */, holds: (h, a) => (a.part === 'slide' ? h.z + a.grip : null), begin: line('cables', (h, C) => MOV_ride(h, C)) } });
  def('moves', 'landing_roll', { stage: { name: 'roll', depth: 13, act: 'MOV_roll' /* not words */, secs: 3.2, steps: 15, begin(h, L0) {   // (the level's longest launch that ends in one)
    let p = null, D = 0; for (const t of L0.MKB_pads || []) { const q = t.to, A = MKB_arc(t, q); if (A.T >= MOV_LONG && A.D > D && MOV_rollOk(L0, q.x, q.y, Math.atan2(q.y - t.y, q.x - t.x))) { D = A.D; p = t; } }
    if (MOV.off || !p) return false; MOV_put(h, p.x, p.y); MKB_launchHero(h, p); return true; } } }); }

/* ---------- G-2: knocked off his feet ---------- */
/** the knockdown's hop (20-hero.js knockDown): its upward speed, TUNE.knockHop (70: up 4.7, in the air about .27 s);
 *  0 with the moves off (he falls where he stands, as before Part G), and 0 where the shove would carry him toward
 *  a wall low enough to hop within MOV_HOP_CLEAR of him: off the floor the engine's collision lets a body over it (engine
 *  section 9, collide). Over a drop he is thrown too, and catches the lip (MOV_catch); deep water is open to him
 *  (MOV_wet): thrown in, he swims */
function MOV_hop(h) {
  if (MOV.off || !(TUNE.knockHop > 0)) return 0;
  const L0 = ED.L, m = L0 && L0.map && MOV_wet(L0);
  if (h && m) {
    const sp = Math.hypot(h.vx || 0, h.vy || 0), a = sp > 1 ? Math.atan2(h.vy, h.vx) : (h.hitA !== undefined ? h.hitA : h.facing || 0) + Math.PI, T = m.T || 16;   // (the shove's way: his speed from the blow, else away from it)
    const step = E.HEIGHTS.step, top = TUNE.knockHop * TUNE.knockHop / (1040 * (TUNE.gravity || 1)) + step;   // (the hop's peak and the step a body clears; a wall that low he walks onto anyway)
    for (let d = 0; d <= MOV_HOP_CLEAR; d += 4) for (const s of [-1, 0, 1]) {   // (his width either side of the way)
      const x = h.x + Math.cos(a) * d - Math.sin(a) * s * (h.r || 4.5), y = h.y + Math.sin(a) * d + Math.cos(a) * s * (h.r || 4.5), cx = Math.floor(x / T), cy = Math.floor(y / T);
      if (cx < 0 || cy < 0 || cx >= m.w || cy >= m.h) continue;
      const ht = m.height(cx, cy); if ((ht === 0 && m.blocked && m.blocked[cy * m.w + cx] && !(L0.mkaPit && m.floorTags && m.floorTags[cy * m.w + cx] === 'pit')) || (ht > step && ht <= top)) return 0;
    }
  }
  MOV.applied = true; return TUNE.knockHop;
}
const MOV_HOP_CLEAR = 40;   // (how far along the shove the floor must be open for the hop: the shove's reach and a margin)
/** back on his feet after a knockdown: untouchable for TUNE.hurtInv more, blinking meanwhile (h.blinkUntil, MOV_alpha) */
function MOV_mercy(h) { if (MOV.off || !h || !(TUNE.hurtInv > 0)) return; MOV.applied = true; h.inv = Math.max(h.inv, TUNE.hurtInv); h.blinkUntil = game.time + TUNE.hurtInv; }
/** the hero's alpha (20-hero.js drawHero; Blink's own fade wins while it runs): 1, or while his mercy lasts a blink, .4
 *  and 1 twelve times a second (a steady .7 where the player asks for less motion); an action's own (alpha: falling into
 *  the dark, MOV_hang) comes first */
function MOV_alpha(h) {
  if (h && h.act && h.act.alpha !== undefined) return h.act.alpha;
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
const MOV_kegFree = (k, caught = false) => !!k && k.kind === 'keg' && !k.dead && (caught === true || !(k.fuse >= 0)) && !k.heldBy && !k.MOV_fly;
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
    if (!aimable(m)) continue;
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
    if (this.HK_pin) return;   // (the Silk Hook has pinched its fuse only while it draws the keg in)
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
function MOV_lift(h, k, caught = false) {
  if (MOV.off || !h || !h.alive || h.dead || !MOV_kegFree(k, caught) || !ED.L) return false;
  MOV.applied = true; MOV_wrap(k);
  k.heldBy = h; k.solid = false; k.hittable = false; k.hidden = true;
  const K = MOV_KEG, ang = Math.atan2(k.y - h.y, k.x - h.x), d0 = clamp(Math.hypot(k.x - h.x, k.y - h.y), h.r + 2, 16), up = (h.head || 26) + 4;
  return !!startAction(h, { name: 'MOV_carry' /* not words */, keg: k, holds: k, slots: true, aims: () => MOV_aim(h), kx: k.x, ky: k.y, cancel: true, moveK: 0, face: ang, toss: -1, lift: 0, out: false, throwAt: null,
    rig: { hold: [d0, 0, K.hw, K.th] }, use() { return this.toss < 0 && this.t >= K.lift && !this.throwAt ? ['{key:interact} ' + TX('move.prompt.throw'), TX('move.verb.throw'), () => { this.throwAt = MOV_aim(h); }] : null; },
    update(dt) {
      this.t += dt;
      if ((this.keg && this.keg.dead) || (h.potionT > 0 && this.toss < 0)) return false;   // (the flask needs a hand: he sets it down)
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
        if (!this.out && this.toss >= K.out) { this.out = true; MOV_fly(h, this.keg, this.at); this.keg = this.holds = null; }
        if (this.toss >= 1) return false;
      }
      if (this.keg) { const p = this.t < K.grab ? [this.kx, this.ky] : MOV_kegAt(h.rig, this.rig, h.head); this.keg.x = p[0]; this.keg.y = p[1]; }   // (its place: his hands')
      return true;
    },
    end() { if (this.keg) MOV_setDown(h, this.keg); this.keg = this.holds = null; },
    draw(r) { if (this.keg) MOV_drawHeld(r, h, this); }
  });
}
/** keg k, held by h, put back on the floor unlit: ahead of him (his width and 6), else beside or behind him, else at his
 *  feet; into the dark where he stands over the void, on the last open floor he stood on where he is in deep water. It is
 *  a thing again (solid, hittable, drawn). MOV.dropped knows it, for the hit that may have done it ('hurt' below) */
function MOV_setDown(h, k) {
  if (!k) return; if (k.dead) { k.heldBy = null; return; }   // (the last of a burning fuse in his hands)
  const L0 = ED.L; k.heldBy = null; k.MOV_fly = false; k.hidden = false; k.solid = true; k.hittable = true;
  if (L0 && L0.map && MOV_pit(L0, h.x, h.y)) { k.dead = true; return; }   // (over the void: gone into the dark)
  let x = h.x, y = h.y; const safe = L0 && L0.map && MOV_deep(L0, x, y) ? MOV_dry(h) : null;
  if (safe) { x = safe[0]; y = safe[1]; } else for (const da of [0, 1.57, -1.57, Math.PI]) { const a = h.facing + da, qx = h.x + Math.cos(a) * (h.r + 6), qy = h.y + Math.sin(a) * (h.r + 6); if (L0 && botWalkable(L0, qx, qy) && !MOV_solidAt(L0, qx, qy, k.r, k)) { x = qx; y = qy; break; } }
  k.x = x; k.y = y; MOV.dropped = { k, h, t: game.time };
}
/** where a throw goes: the mouse's ground point, or the right stick's aim (h.tx, h.ty, 20-hero.js heroAim); with
 *  neither (touch, a pad's left stick alone, the keyboard) the foe the aim assist has ahead of him, else the crowd
 *  MOV_crowd finds (most foes, 40 to TUNE.kegThrow away), else 60 ahead of him (heroAim's own) */
function MOV_aim(h) {
  const inp = heroInput(h);
  if (h.bot || h.net || inp.aimSource === 'mouse' || (inp.aimSource === 'pad' && inp.padAim)) return [h.tx, h.ty];   // (h.net: his own copy has worked it out, 98-net.js)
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
  if (k.fuse >= 0) { k.indirect = false; k.src = h; }   // Throwing a lit keg takes over its fuse.
  k.heldBy = null; k.MOV_fly = true; k.MOV_thrown = true; k.hidden = true; k.solid = false; k.hittable = false; k.x = p[0]; k.y = p[1];
  MOV.flying.push({ k, h, x0: p[0], y0: p[1], z0: p[2], x1, y1, t: 0, T: clamp(d / 220, .25, .55), x: p[0], y: p[1], z: p[2], lx: p[0], ly: p[1], spin: h.facing });
  handsEvent('hurled', { thing: k, by: h, ang: Math.atan2(y1 - k.y, x1 - k.x) });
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
    else if (far) { const met = m => m.alive && !m.untargetable && !(m.spawnT > 0) && !(m.act && m.act.noHit) && Math.hypot(m.x - f.x, m.y - f.y) < (m.r || 5) + 5 && f.z < (m.z || 0) + (m.head || 20) * (m.scale || 1); if (ED.foes.some(met) || rivalsOf(f.h).some(met)) at = [f.x, f.y]; }   // (in versus a rival too: its blast is the keg's own, once, his knock-out its thrower's)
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
  k.fuse = .01; k.indirect = !isHero(f.h); k.src = k.indirect ? foeCredit(f.h) : f.h;   // (a Brute's throw: 31-monsters.js. What it does to its own is the hero's)
}
/** where a held keg sits (its bottom's middle, a world point), for a body posed with state s (hold, toss): between its
 *  hands; while low on its sides (the hands at its middle), over the head on them, in the heave between them */
function MOV_kegAt(rig, s, head = 26) {
  const L = rig.hand('L'), R = rig.hand('R'), hd = s && s.hold, th = hd ? hd[3] : MOV_KEG.th;
  const over = hd ? clamp((hd[1] / (head + 4) - .55) / .2, 0, 1) : 1, tp = s && s.toss ? clamp(s.toss / .3, 0, 1) : 0;
  return [(L[0] + R[0]) / 2, (L[1] + R[1]) / 2, (L[2] + R[2]) / 2 - th * lerp(.45 * (1 - over), .5, tp)];
}
/** a keg drawn at a world point (its bottom's middle), as makeKeg draws one (45-mechanics-core.js): its colour v */
function MOV_drawKeg(r, x, y, z, v, lit = false) {
  r.prop('barrel', x, y, z, { color: MOV_KEG_COL[v | 0] || MOV_KEG_COL[2], size: 1.1 });
  r.queue(x, y, z, g => { const [a, b] = r.w(x, y, z), [w, h] = KEG_size(r.view); KEG_mark(g, Math.round(a), Math.round(b), w, h, lit); }, { bias: .01 });
}
/** the keg in his hands (the carry's draw): on the floor until his hands reach it, then at them */
function MOV_drawHeld(r, h, a) {
  const k = a.keg; if (!k || k.dead) return;
  const g = clamp((a.t - MOV_KEG.grab + .04) / .08, 0, 1), p = MOV_kegAt(h.rig, a.rig, h.head);
  MOV_drawKeg(r, lerp(a.kx, p[0], g), lerp(a.ky, p[1], g), Math.max(0, p[2] * g), k.v, k.fuse >= 0);
}
/** the keg in a ghost's hands (the row's held: 18-characters.js), its foot's middle at (x, y) of that ghost's own canvas; none once the heave has let it go */
function MOV_paintKeg(g, x, y, o) {
  const pr = o.s.toss >= MOV_KEG.out ? null : E.prop('barrel', { color: MOV_KEG_COL[2], size: 1.1 * o.zoom }); if (!pr) return null;
  const spr = pr.frames[0], x0 = Math.round(x) - Math.floor(spr.w / 2), y0 = Math.round(y) - spr.h; px.sprite(g, spr, x0, y0, false); KEG_mark(g, Math.round(x), Math.round(y), spr.w, spr.h, false);
  return [x0, y0 - 4, spr.w, spr.h + 4];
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
 *  hanging, or flying over a gap) or an action over the void has him (a line over another island) to the last open floor he stood on: a flow field aimed at blocked floor reaches nobody, and
 *  every foe would steer straight at him, into walls and banks */
function MOV_ground(h) {
  const m = ED.L && ED.L.map, s = MOV.off ? null : MOV_dry(h), at = h.MOV_at || (h.MOV_at = [0, 0]); at[0] = h.x; at[1] = h.y;   // (an array of his own: with several heroes every one's is read at once)
  if (!s || !m || !m.walkable) return at;
  const T = m.T || 16; if (!(h.act && h.act.collide === false) && m.walkable(Math.floor(h.x / T), Math.floor(h.y / T))) return at;
  MOV.applied = true; return s;
}
/** how near the banks are to a swimmer at (x, y) facing f: [ahead, behind], from 4 to 26 along his facing (undefined:
 *  further): the Humanoid lies clear of them (rig state room, engine section 17i) */
function MOV_room(L0, x, y, f) {
  const c = Math.cos(f), s = Math.sin(f), near = k => { for (let d = 4; d <= 26; d++) if (!MOV_deep(L0, x + c * d * k, y + s * d * k)) return d; return undefined; };
  return [near(1), near(-1)];
}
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
  const thrown = !!(h.act && h.act.felled), wake = !(h.rig instanceof E.Humanoid);   // (the Humanoid's afloat drawing has rings of its own)
  h.vx *= .6; h.vy *= .6;
  const act = startAction(h, { name: 'MOV_swim' /* not words */, swims: true, cancel: false, interrupt: false, noDown: true, noShadow: true, quiet: true, moveK: 1, face: h.facing, stroke: 0, wakeT: 0,
    rig: { swim: true, afloat: true, stroke: 0, room: MOV_room(ED.L, h.x, h.y, h.facing) },
    update(dt) {
      this.t += dt;
      if (h.slotQ || h.dodgeQ > 0) {
        h.slotQ = null; h.dodgeQ = 0;
        if (!h.bot && game.time - MOV_noT >= 1) { MOV_noT = game.time; MOV.refused++; heroNote(h, CAPS(TX('move.swim.refused')), '#8fe3ff', 1.4); }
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
/** a roll that has just ended over the void: he catches the lip in the same step (a skill pressed the moment a roll is over
 *  would begin, and spend its ember, before the collision of the next one found him there), but where another roll waits */
function MOV_rolledOff(h) { if (h.z > 0 && h.z <= 2.2 && h.dodgeT <= 0 && !h.act && !(h.dodgeQ > 0 && h.dodges > 0)) MOV_catch(h); }
/** each step, where the level has deep water or none: the last open floor he stands on (h.MOV_safe), and into the water
 *  once his middle is over it, off his roll and down on its level */
function MOV_waters(h) {
  const L0 = ED.L, m = L0 && L0.map; if (!m || !m.walkable) return;
  const T = m.T || 16;
  if (!(h.act && h.act.collide === false) && m.walkable(Math.floor(h.x / T), Math.floor(h.y / T))) { if (h.MOV_safeL !== L0 || !h.MOV_safe) { h.MOV_safe = [0, 0]; h.MOV_safeL = L0; } h.MOV_safe[0] = h.x; h.MOV_safe[1] = h.y; }
  if (MOV_wet(L0) === m) return;
  if (!MOV.applied && !(h.z > 2)) { const r = h.r || 4.5; for (let cy = Math.floor((h.y - r) / T); cy <= Math.floor((h.y + r) / T); cy++) for (let cx = Math.floor((h.x - r) / T); cx <= Math.floor((h.x + r) / T); cx++) if (MOV_deep(L0, (cx + .5) * T, (cy + .5) * T) && Math.hypot(h.x - clamp(h.x, cx * T, cx * T + T), h.y - clamp(h.y, cy * T, cy * T + T)) < r) MOV.applied = true; }   // (his width over the water: the bank would have held him back before)
  const a = h.act;
  if (h.z < 1 && h.dodgeT <= 0 && !(a && (a.swims || actPlaced(a))) && MOV_deep(L0, h.x, h.y) && MOV_swim(h) && !h.bot && !heroSeat(h)) tip('swim', CAPS(TX('tip.swim.water')), MOV_WATER[0]);   // (once: the save keeps it)
}
/** Walking distance between two banks. On flat ground every dry tile costs one step, in either
 * direction. Lay out the floor just once for the whole level, with a closed rim, and stop each
 * search at the opposite bank. Keep the full field where one could walk up onto something. */
function MOV_bankWalk(m, mid) {
  const w = m.w, h = m.h, stride = w + 2, cell = i => stride + 1 + i + 2 * Math.floor(i / w);
  if (m.slopes || (m.solids && m.solids.length) || (m.types && Object.keys(m.types).some(k => +k > 0 && m.types[k].h <= E.HEIGHTS.step))) {
    const F = new E.FlowField(m); return (a, b) => { F.update(...mid(a)); return F.d[b]; };
  }
  const open = new Uint8Array(stride * (h + 2)), dist = new Int32Array(open.length), queue = new Int32Array(w * h), steps = [1, -1, stride, -stride];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m.walkable(x, y)) open[(y + 1) * stride + x + 1] = 1;
  return (a, b) => {
    const start = cell(a), end = cell(b); dist.fill(-1); dist[start] = 0; queue[0] = start;
    for (let k = 0, n = 1; k < n; k++) {
      const i = queue[k], d = dist[i] + 1;
      for (let j = 0; j < 4; j++) {
        const next = i + steps[j]; if (!open[next] || dist[next] >= 0) continue;
        if (next === end) return d;
        dist[next] = d; queue[n++] = next;
      }
    }
    return 1e9;
  };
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
  const walk = size.length > 1 ? MOV_bankWalk(m, mid) : null;
  if (walk) for (let cy = 0; cy < H; cy++) for (let cx = 0; cx < W; cx++) {
    if (!m.walkable(cx, cy)) continue;
    // Each crossing twice in the old scan. Its west or north end came first and wins the tie.
    for (const step of [1, W]) {
      const a = cy * W + cx, left = step === 1 ? W - cx - 1 : H - cy - 1;
      let n = 0; while (n < left && deep(a + (n + 1) * step)) n++;
      if (!n || n > 12 || n === left) continue;
      const b = a + (n + 1) * step;
      if (!m.walkable(b % W, Math.floor(b / W))) continue;
      const id = lab[a + step], d = walk(a, b), gain = d >= 1e9 ? 999 : d - n - 1, was = best[id - 1];
      if (gain > 0 && (!was || gain > was.gain || (gain === was.gain && n < was.cells))) best[id - 1] = { near: mid(a), far: mid(b), water: mid(a + step), cells: n, gain, n: size[id], id };
    }
  }
  const list = best.filter(Boolean).sort((a, b) => b.gain - a.gain || a.id - b.id); L0.MOV_cn = { src: m, v: m.version, list }; return list;
}

/* ---------- G-4: the void: ledges ---------- */
/** a hang: the fall over the lip (s; longer from afar, at reach a second), how far under it his feet hang (a share of his height: the pit before the camera, or
 *  away from it: up to his chin, or the floor would hide him whole), a fresh push away held this long lets go (s), the
 *  fall (s, and how deep), the furthest lip he can catch (past a roll straight out: a second roll's end), and from where a
 *  stick counts as pushed */
const MOV_LIP = { over: .18, reach: 260, full: 1, chin: .77, away: .3, fall: .45, deep: 80, far: 130, push: .5 };
/** an action over the void holds him: nothing but it moves him this step (his speed, the wind), and nothing hurts him */
function MOV_hold(h) { h.vx = h.vy = 0; h.traction = 0; h.drift = null; h.inv = Math.max(h.inv, .15); }
/** the way the stick (or the autopilot) pushes him, on the ground: [x, y], at most 1 long */
function MOV_stick(h) {
  const inp = heroInput(h); if (inp.worldMove) return inp.worldMove; if (h.picks) return [0, 0];   // (89-feelings.js: it is the wheel's just now)
  const m = inp.move(); return game.view.screenDirToGround(m[0], m[1]);
}
/** where the level's collision would put a body of his width come down at (x, y): the nearest open floor ({ x, y }), or null
 *  (none within MOV_LIP.far, or he needs no moving). Solid things push it too, as they would him */
function MOV_ashore(L0, x, y, r) {
  const p = { x, y, r, z: 0, team: 'hero' };
  for (let i = 0; i < 4; i++) { const x0 = p.x, y0 = p.y; collideUnit(p); if (Math.hypot(p.x - x0, p.y - y0) < .01) break; }
  const d = Math.hypot(p.x - x, p.y - y); return d >= .5 && d <= MOV_LIP.far && botWalkable(L0, p.x, p.y) ? { x: p.x, y: p.y } : null;
}
/**
 * He has come down on the void (20-hero.js's collision line, and the step listener as a roll ends): true when he caught
 * the lip, and the collision is skipped. Off a roll, a knockdown's hop, a leap or a blink that ends there: the lip is the
 * one the collision would have put him back on. Not while an action that is not over yet carries him (a leap in the air,
 * a launch, an execution: cancel false), but for one that only brings him down out of somebody's arms (HLD_drops, 34a-holds.js: the floor he was held over
 * may be gone by then); nor on ground he runs on (the collision stops him at the lip before his middle is over it)
 */
function MOV_catch(h) {
  const L0 = ED.L, a = h.act;
  if (MOV.off || !h.alive || h.dead || h.dodgeT > 0 || h.z > 2.2 || !L0 || !L0.mkaPit || !MOV_pit(L0, h.x, h.y) || (ED.mode !== 'level' && ED.mode !== 'proving')) return false;
  if (a && a.cancel === false && !a.felled && a.name !== 'HLD_drops' /* not words */) return false;
  const to = MOV_ashore(L0, h.x, h.y, h.r || 4.5); return !!to && MOV_hang(h, to);
}
/** the lip between open floor at `to` and (x, y) over the void: { x, y (on the edge), nx, ny (the way out over the drop,
 *  square to a straight lip) } */
function MOV_lip(L0, to, x, y) {
  const T = L0.map.T || 16, dx = x - to.x, dy = y - to.y, l = Math.hypot(dx, dy) || 1; let px0 = to.x, py0 = to.y;
  for (let d = 0; d <= l; d += .25) {
    const qx = to.x + dx * d / l, qy = to.y + dy * d / l;
    if (MOV_pit(L0, qx, qy)) {
      const cx = Math.floor(qx / T), cy = Math.floor(qy / T), sx = cx - Math.floor(px0 / T), sy = cy - Math.floor(py0 / T);
      if (sx && !sy) return { x: (sx > 0 ? cx : cx + 1) * T, y: qy, nx: sx, ny: 0 };
      if (sy && !sx) return { x: qx, y: (sy > 0 ? cy : cy + 1) * T, nx: 0, ny: sy };
      return { x: qx, y: qy, nx: dx / l, ny: dy / l };
    }
    px0 = qx; py0 = qy;
  }
  return { x, y, nx: dx / l, ny: dy / l };
}
/**
 * He hangs by the lip next to open floor at `to` (MOV_hang(h, to) -> true): the action MOV_hang. Over it (.18 s or more), hanging,
 * and up: after TUNE.ledgeWait, at once when he pushes toward the lip, when a skill is pressed (it stays parked and goes
 * off once he is up), quicker when a roll is pressed, as the autopilot does (but where a clip's plan has him linger: h.bot.linger); he ends standing on `to`, with his mercy. A
 * fresh push away from the lip (the stick let go or turned since he caught it, then held away .3 s) lets go: he falls into
 * the dark and stands on `to` again, TUNE.fallCost of his life the poorer, never slain by it. However it is cut short (he
 * dies of a burn, the level is left) he is put on `to`. By a rope bridge that is coming down he hangs from the rock at its
 * end instead (HNB_firm, 48b-hands-b.js), and one who hangs by its planks as they go throws himself over to it from there
 */
function MOV_hang(h, to, hooked = false) {
  const L0 = ED.L, was = h && h.act; if (MOV.off || !L0 || !h || !h.alive || h.dead) return false; to = HNB_firm(L0, h, to);
  if (was && was.name === 'MOV_hang' && !was.done) { if (was.part === 'fall') { was.to.x = to.x; was.to.y = to.y; return true; } was.done = true; }   // (he has let go already: that is where he comes back to)
  const E0 = HNB_edge(L0, to, MOV_lip(L0, to, h.x, h.y)), { nx, ny } = E0, v = game.view, r = h.r || 4.5,   // (HNB_edge: a rope bridge's lip is its planks', 48b-hands-b.js)
     face = Math.atan2(-ny, -nx), K = MOV_LIP;
  const o = h.rig instanceof E.Humanoid ? h.rig.o : null, chin = nx * v.fx + ny * v.fy < -.2, hx = E0.x + nx * r * .8, hy = E0.y + ny * r * .8, x0 = h.x, y0 = h.y, z0 = was && was.done && was.name === 'MOV_hang' ? h.z : Math.max(0, h.z), far = Math.hypot(hx - x0, hy - y0), over = Math.max(K.over, far / K.reach), hop = z0 < 0 ? Math.min(26, 8 + far * .2) : 0;   // (hop: from his hands, up off what goes and across)
  const depth = Math.max((h.head || 26) * (chin ? K.chin : K.full), o ? (o.hipZ + o.torso + 1) * o.size : 0);   // (a Humanoid's hands never go lower than its shoulders: they stay on the lip)
  MOV.applied = true; h.inv = Math.max(h.inv, .15); let part = 'over', t = 0, climb = null, away = 0, fresh = false, quick = false;
  const act = startAction(h, { name: 'MOV_hang' /* not words */, slots: true, cancel: false, interrupt: false, noDown: true, noShadow: true, quiet: true, collide: false, moveK: 0, face, z: z0, to, lip: E0, depth, done: false, letgo: false, alpha: undefined,
    rig: { air: true, hang: false, hangZ: 0 },
    update(dt) {
      this.t += dt; t += dt; MOV_hold(h); this.part = part;
      // His own copy spent that press coming up the lip, so no roll was sent (netInput). Hear the press here alone, even if the automatic climb has just begun: a friend's hook gives way to it.
      if (h.net && !h.bot && !PTY.vs && h.dodges > 0 && h.net.pressed('dodge')) quick = this.ownClimb = true;
      if (part === 'over') {
        const u = Math.min(1, t / over); h.x = lerp(x0, hx, E.ease.outQuad(u)); h.y = lerp(y0, hy, E.ease.outQuad(u)); this.z = lerp(z0, -depth, Math.pow(u, 1.6)) + hop * Math.sin(Math.PI * u);
        this.rig = { hang: u > .3, hangZ: Math.max(0, -this.z), air: u <= .3, expr: 'shout' };
        if (u >= 1) { part = 'hang'; t = 0; MOV_sheathe(h, this, true); P.dust(E0.x, E0.y, 0, 5, { speed: 22 }); h.rig.kick(-3); sfx('thud', { vol: .35, pitch: 1.4 }); }
        return true;
      }
      if (part === 'hang') {
        h.x = hx; h.y = hy; this.z = -depth; this.rig = { hang: true, hangZ: depth, expr: 'wince' };
        const s = MOV_stick(h), out = s[0] * nx + s[1] * ny;
        if (out < K.push * .5) fresh = true;   // (let go of, or turned, since he caught the lip: a push away from here on is meant)
        away = this.letgo || (fresh && !h.bot && out > K.push) ? away + dt : 0;
        if (away > K.away) { part = 'fall'; t = 0; sfx('whoosh', { vol: .6, pitch: .6 }); return true; }
        const roll = quick || h.dodgeQ > 0 || (h.bot && !h.bot.linger); if (roll) { quick = false; h.dodgeQ = 0; }   // (the autopilot comes up as a player in a hurry does)
        if (!away && (roll || out < -K.push || h.slotQ || t >= TUNE.ledgeWait || (this.HK_up && t >= .13))) {
          this.ownClimb = !!(roll || out < -K.push || h.slotQ);   // (a pull from across the gap gives way to his own press, 28e-hook.js)
          part = 'climb'; const speed = roll ? 1.6 : 1;
          climb = new E.Action('climbUp', { body: h, from: { x: hx, y: hy, z: -depth }, to: { x: to.x, y: to.y, z: 0, facing: face, edge: [E0.x, E0.y] }, reach: depth + 1, speed }); climb.update(.28 / speed);   // (its hang beat is behind him)
        }
        return true;
      }
      if (part === 'climb') {
        const going = climb.update(dt); this.rig = climb.rigState(); this.z = h.z; if (climb.beat === 'stand') MOV_sheathe(h, this, false); if (going) return true;
        this.done = true; h.x = to.x; h.y = to.y; this.z = 0; MOV_mercy(h); return false;
      }
      const u = Math.min(1, t / K.fall); this.z = -depth - (K.deep - depth) * u * u; this.alpha = 1 - u; this.rig = { air: true, flail: 1, expr: 'shout' };   // (the fall)
      if (u < 1) return true;
      this.done = true; this.alpha = undefined; h.x = to.x; h.y = to.y; this.z = 0;
      if (!DEV.god && TUNE.fallCost > 0) { const amt = Math.min(h.hp - 1, h.maxHp * TUNE.fallCost); if (amt > 0) { h.hp -= amt; h.flash = .06; damageNumber(h, amt, false, 'phys'); } }
      P.dust(h.x, h.y, 0, 8, { speed: 34 }); sfx('hurt', { vol: .5 }); sfx('thud', { vol: .5 }); MOV_mercy(h); return false;
    },
    end() { if (!this.done) { this.done = true; h.x = to.x; h.y = to.y; h.z = this.z = 0; } h.drawExtra = undefined; MOV_sheathe(h, this, false); }
  });
  h.x = x0; h.y = y0; h.z = z0;   // (whatever he was at has not put him elsewhere as it ended)
  h.drawExtra = (g, ox, oy, view) => { if (h.z < 0 && h.act === act) MOV_hideUnder(g, ox, oy, view, h.x, h.y, MOV_drawZ(h, view), nx, ny); };
  if (hooked) act.HK_up = true;   // (his thread is already bringing him up. Keep the ledge tip for his first real slip)
  else if (!h.bot) MOV_tip(h, 'ledge', TX('tip.ledge.hang'));
  return true;
}
/** how much taller a view draws a body than a height on its ground: 1, but in a steep view (Top-down: it draws bodies from a
 *  lower angle, E.charView) 3.5, where its hands would miss the lip it hangs from, the rope and the line: what hangs is
 *  drawn at its height times this. MOV_drawZ: the height h is drawn at (20-hero.js drawHero): his z, but that over the
 *  void; and while his hands hold something above the floor (h.holdZ: its height, as the playground's lips, rails, line
 *  and rope; h.holdK 0..1: how far he has taken hold, eased by whoever sets it), drawn down from it at his own scale, so
 *  that his hands come to it (93-playground.js) */
const MOV_tall = view => (view.bz ? E.charView(view).bz / view.bz : 1);
const MOV_drawZ = (h, view) => {
  if (h.holdZ !== undefined && h.holdK > 0) { const k = h.holdK * h.holdK * (3 - 2 * h.holdK); return h.z + k * (h.holdZ - h.z) * (1 - MOV_tall(view)); }   // (his feet as far under the hold as his figure draws them)
  const a = h.act; return h.z < 0 || (a && (a.tall === undefined ? a.collide === false : a.tall)) ? h.z * MOV_tall(view) : h.z || HNB_low(h);   // (tall: false, on a beast that paints itself as low as the ground has it: 34a-holds.js. HNB_low: planks that give under him, 48b-hands-b.js)
};
/** a body under the floor's level (hanging at a lip, falling), just drawn at (ox, oy) in its own canvas g: what the floor
 *  before it hides is rubbed out, pixel by pixel (the ground point each looks through is floor, a rope bridge's plank, or the
 *  rock hanging under floor between it and him: 51-themes.js WLD_cliff's ray), from the row its place has on the floor
 *  downward; wide: how far to either side of him he reaches (a cape, a drawn blade: 32); nx, ny the way out over the drop
 *  (the hands on the lip stay: 2 of the floor by the edge hide nothing). The void is the theme's own painting, under the
 *  floor, so nothing else would hide him: in any view, however the lip runs */
function MOV_hideUnder(g, ox, oy, view, x, y, z, nx, ny, wide = 32) {
  const L0 = ED.L; if (!L0 || !L0.map || !view.inv) return;
  const y0 = oy - view.bz * z, w = Math.ceil(wide * view.scale), hi = Math.ceil(oy + 22 * view.scale), i = view.inv, bx = x + nx * 2, by = y + ny * 2;
  const step = Math.hypot(i[1], i[3]), ux = -i[1] / step, uy = -i[3] / step, gl = -step * view.bz, D = WLD_mass(L0), W = L0.map.w, T = L0.map.T || 16;   // (the way from the camera on the ground, and how far a ray goes along it for each unit it sinks)
  const g0 = [], decks = HNB_decks(L0, x, y, w / view.scale + 60), Y0 = Math.floor(y0); for (const X of [-w, w + 1]) for (const Y of [Y0, hi]) { const dy = Y + .5 - y0; g0.push([bx + i[0] * X + i[1] * dy, by + i[2] * X + i[3] * dy]); }   // (the corners of the ground his picture looks through)
  const cl = (k, f, end) => clamp(Math.floor(f(...g0.map(q => q[k])) / T), 0, end - 1), c0 = cl(0, Math.min, W), c1 = cl(0, Math.max, W), r0 = cl(1, Math.min, L0.map.h), r1 = cl(1, Math.max, L0.map.h), cn = c1 - c0 + 1, out = T / 2 * (Math.abs(nx) + Math.abs(ny));
  const meets = new Uint8Array(cn * (r1 - r0 + 1)); for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {   // (its cells from which a ray can meet rock that is not his own: mostly none, and no pixel of the others looks for it, as 51-themes.js WLD_reach)
    const deep = D[r * W + c]; if (!(deep > 0) || ((c + .5) * T - x) * nx + ((r + .5) * T - y) * ny + out <= 4) continue;
    for (let t = 0, end = Math.min(176, deep * gl + 26); t <= end; t += 6) { const p = Math.floor(((c + .5) * T - ux * t) / T) - c0, q = Math.floor(((r + .5) * T - uy * t) / T) - r0; for (let b = q - 1; b <= q + 1; b++) for (let a = p - 1; a <= p + 1; a++) if (a >= 0 && a < cn && b >= 0 && b <= r1 - r0) meets[b * cn + a] = 1; }
  }
  const rock = (gx, gy) => {   // (rock across the void from his lip: his own he hangs before)
    const far = (x - gx) * ux + (y - gy) * uy - 4;
    for (let t = 2; t < far; t += 3) { const qx = gx + ux * t, qy = gy + uy * t; if ((qx - x) * nx + (qy - y) * ny > 4 && D[Math.floor(qy / T) * W + Math.floor(qx / T)] > t / gl) return true; }
    return false;
  };
  let cell = -1, open = false, look = false; for (let Y = Y0; Y <= hi; Y++) {
    let from = null;
    for (let X = -w; X <= w + 1; X++) {
      const dy = Y + .5 - y0, gx = bx + i[0] * X + i[1] * dy, gy = by + i[2] * X + i[3] * dy, cx = Math.floor(gx / T), cy = Math.floor(gy / T), n = cy * W + cx; if (n !== cell) { cell = n; open = HNB_void(L0, cx, cy); look = open && cx >= c0 && cx <= c1 && cy >= r0 && cy <= r1 && meets[(cy - r0) * cn + cx - c0] > 0; }
      const on = X <= w && (!open || (decks.length > 0 && HNB_planked(L0, gx, gy, decks)) || (look && rock(gx, gy)));
      if (on && from === null) from = X; else if (!on && from !== null) { g.clearRect(Math.round(ox) + from, Y, X - from, 1); from = null; }
    }
  }
}

/** a ghost over the void (98-hub.js hubGhostPaint: its own canvas, its feet at (ox, oy)), or another player's hero there (98-net.js), for its state s: the
 *  rope it swings on, from its hands up (this copy's own rope hangs where it was: a ghost takes none), and hanging or falling what the floor hides of it
 *  rubbed out. Only of one who is well under the floor, and never of one with something held up over his head: he stands on it, however his knees give (a throw over
 *  the shoulder has his feet a hair's breadth under it for ten frames, and all of him below them would go) */
function MOV_paintVoid(g, rig, ox, oy, view, s) {
  if (MOV.off || !s) return;
  if (rig.z < -1 && !s.hold) MOV_hideUnder(g, ox, oy, view, rig.x, rig.y, rig.z * MOV_tall(view), -Math.cos(rig.facing), -Math.sin(rig.facing));
  if (s.swing === undefined || s.swingMove === false) return;
  const L1 = rig.hand('L'), R1 = rig.hand('R'), c = Math.cos(rig.facing), n = Math.sin(rig.facing), sn = Math.sin(s.swing), cs = Math.cos(s.swing), zm = view.zoom || 1;
  const at = k => { const v = view.p((L1[0] + R1[0]) / 2 - rig.x - c * sn * k, (L1[1] + R1[1]) / 2 - rig.y - n * sn * k, (L1[2] + R1[2]) / 2 - rig.z + cs * k); return [ox + v[0], oy + v[1]]; };
  for (let k = 0; k < 48; k += 6) px.blend(g, clamp((52 - k) / 30, 0, 1), 'normal', () => px.line(g, ...at(k), ...at(k + 6), '#c8a878', Math.max(1, Math.round(1.3 * zm))));
}

/* ---------- G-4: ropes and zip lines ---------- */
/** a rope: the gaps it crosses, how much further walking round is at the least, a lip spot's way from its edge, how near a press takes it, how near its
 *  lips may stand to a rune and two ropes to each other, how many to a level, the height of its free end, and where it
 *  fades into the dark above. A line: how far apart its rims are, how far its posts stand behind them (the far one past the landing), their heights,
 *  the strap under it, how far past the far rim he lets go, how fast it gathers speed, and how near its ends may stand
 *  to another's */
const MOV_ROPE = { lo: 44, hi: 100, round: 1.6, spot: 6, near: 14, rune: 60, apart: 96, n: 2, end: 25, dark: 96, grip: 32.5 };
const MOV_CABLE = { lo: 120, hi: 260, back: 16, run: 84, z0: 61, z1: 52, strap: 3, off: 10, drop: 22, acc: 220, apart: 96, n: 2, near: 14, rune: 60, pad: 24 };
/** how high over its feet a body's hands hold a rope (rig state swing): its gripZ; a Humanoid's, from its build (engine section
 *  17g: the crown of its head and half an arm); else 1.25 of its height (head) */
function MOV_gripOf(rig, head = 26) {
  const o = rig && rig.o; return (rig && rig.gripZ) || (rig instanceof E.Humanoid ? (o.hipZ + o.torso + o.neck + o.headR * 2 + (o.armUpper + o.armLower) * .55) * o.size : 1.25 * head);
}
const MOV_grip = h => MOV_gripOf(h.rig, h.head);
/** a level's floor read once for the placing (thousands of points and some hundred walks are looked at): { pit(x, y), floor(x,
 *  y) (as MOV_pit, botWalkable), steps(cell) -> the walk from a cell to every other (-1: none; the array is reused) }, kept
 *  till the map changes */
function MOV_read(L0) {
  const m = L0.map, C = L0.MOV_rd; if (C && C.src === m && C.v === m.version) return C;
  const W = m.w, n = W * m.h, T = m.T || 16, P = new Uint8Array(n), F = new Uint8Array(n), D = new Int32Array(n), q = new Int32Array(n), near = [1, -1, W, -W];
  for (let i = 0; i < n; i++) { const t = m.floorTags ? m.floorTags[i] : null; if (m.cells[i] === 0) { if (t === 'pit') P[i] = 1; if (!m.blocked[i]) F[i] = BOT_BAD_FLOOR[t] ? 1 : 2; } }   // (F: 1 open floor a body can cross, 2 floor fit to stand on)
  const X1 = W * T, Y1 = m.h * T, at = (x, y) => (x < 0 || y < 0 || x >= X1 || y >= Y1 ? -1 : ((y / T) | 0) * W + ((x / T) | 0));
  return (L0.MOV_rd = { src: m, v: m.version, at, pit: (x, y) => { const i = at(x, y); return i >= 0 && P[i] === 1; }, floor: (x, y) => { const i = at(x, y); return i >= 0 && F[i] === 2; },
    steps(s) { D.fill(-1); D[s] = 0; q[0] = s; for (let a = 0, b = 1; a < b; a++) { const c = q[a], x = c % W; for (let k = 0; k < 4; k++) { const j = c + near[k]; if (j < 0 || j >= n || D[j] >= 0 || !F[j] || (k === 0 && x === W - 1) || (k === 1 && x === 0)) continue; D[j] = D[c] + 1; q[b++] = j; } } return D; } });
}
/** may a rope's lip or a line's end be at this cell: open floor, no bridge, rail or lava, clear of the braziers, the props
 *  and the things about (46-mechanics-a.js's own test, MKA_free, which its block keeps to itself), R0 from every rune */
function MOV_clear(L0, cx, cy, R0) {
  const m = L0.map, T = m.T || 16; if (!m.walkable(cx, cy)) return false;
  const tag = m.floorTags ? m.floorTags[cy * m.w + cx] : null; if (tag === 'rail' || tag === 'bridge' || tag === 'span' || tag === 'lava') return false;
  const x = (cx + .5) * T, y = (cy + .5) * T, near = (p, d) => Math.abs(p.x - x) < d && Math.abs(p.y - y) < d;
  return !(L0.torches || []).some(b => near(b, 20)) && !L0.things.some(t => !t.dead && !t.mark && near(t, (t.kind === 'ward' ? 6 : t.r || 5) + 12)) && !(L0.props || []).some(p => near(p, 10))
    && !(L0.runes || []).some(q => Math.hypot(q.x - x, q.y - y) < Math.max(R0, q.r + 6));
}
/* The last placer may ask where the lines WILL be, to keep its ends clear of them (48f-ways.js). Keep those same ropes and posts,
 * built by the level's usual rule and stream. Install them when they were always installed: the first step, after the print of the level. */
function MOV_plan(L0) {
  if (L0.MOV) return L0.MOV; if (L0.MOV_plan) return L0.MOV_plan.V;
  const preview = Object.assign({}, L0, { things: L0.things.slice() }), V = MOV_place(preview);
  L0.MOV_plan = { V, extra: preview.things.slice(L0.things.length), version: L0.map.version }; return V;
}
/** the level's ropes and lines (L0.MOV = { ropes, cables }), placed once, on its first step (by then every mechanic, a test
 *  mix's too, and the scenes' props are in it), from a stream of the level's own seed, so a level is otherwise what it was and every copy
 *  of a round has the same. A rope where a chasm runs, a line where launch pads are */
function MOV_place(L0) {
  if (L0.MOV) return L0.MOV;
  const p = L0.MOV_plan;
  if (p) {
    delete L0.MOV_plan;
    if (!MOV.off && !MOV.noPlace && L0.map.version === p.version) { L0.things.push(...p.extra); return (L0.MOV = p.V); }
  }
  const V = L0.MOV = { ropes: [], cables: [] }; if (MOV.off || MOV.noPlace || !L0.map || !L0.map.floorTags || !L0.start || !L0.exit) return V;
  const R = RNG('emberdeep:moves:' + ((L0.rec && L0.rec.seed) || 1)), M = L0.mechs || [];
  if (M.includes('chasm')) MOV_ropes(L0, R, V.ropes);
  if (M.includes('launch')) MOV_cables(L0, R, V.cables);
  return V;
}
/** the cells at the edge of the void that can be walked to (dS: the steps there from the start): [[x, y, its index]], never a bridge's */
function MOV_rims(L0, dS) {
  const m = L0.map, W = m.w, T = m.T || 16, out = [], M = MOV_read(L0), pit = (x, y) => M.pit((x + .5) * T, (y + .5) * T);
  for (let y = 1; y < m.h - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (dS[i] >= 0 && m.floorTags[i] !== 'bridge' && m.floorTags[i] !== 'span' && (pit(x + 1, y) || pit(x - 1, y) || pit(x, y + 1) || pit(x, y - 1))) out.push([x, y, i]); }
  return out;
}
/** ropes over the gaps a roll cannot cross: 44 to 100 units of void (3 to 6 cells) straight from rim to rim, at any angle
 *  (a chasm's leaps are the gaps of 1 and 2), both lips in reach of the start, walking round at least MOV_ROPE.round times
 *  as far, step for step; never in a boss's arena. Those by the way from the start to the waystone first, and those that
 *  save the most walking */
function MOV_ropes(L0, R, out) {
  const m = L0.map, W = m.w, T = m.T || 16, K = MOV_ROPE, dS = MKB_bfs(L0, L0.start.x, L0.start.y), dE = MKB_bfs(L0, L0.exit.x, L0.exit.y), all = dS[Math.floor(L0.exit.y / T) * W + Math.floor(L0.exit.x / T)], list = [];
  const arena = (x, y) => L0.rooms.some(r => r.kind === 'arena' && x >= r.x - 1 && x <= r.x + r.w && y >= r.y - 1 && y <= r.y + r.h), rims = MOV_rims(L0, dS).filter(([x, y]) => !arena(x, y) && MOV_clear(L0, x, y, K.rune));
  for (let i = 0; i < rims.length; i++) {
    let D = null; const [ax, ay, a] = rims[i];
    for (let j = i + 1; j < rims.length; j++) {
      const [bx, by, b] = rims[j], l = Math.hypot(bx - ax, by - ay) * T; if (l < K.lo || l > K.hi + 34) continue;
      const g = MOV_gap(L0, (ax + .5) * T, (ay + .5) * T, (bx + .5) * T, (by + .5) * T); if (!g || g.d < K.lo || g.d > K.hi) continue;
      D = D || MOV_read(L0).steps(a); const st = Math.abs(bx - ax) + Math.abs(by - ay), round = D[b]; if (round < K.round * st) continue;
      const way = Math.min(dS[a] + dE[a], dS[b] + dE[b]) - all;   // (how far off the way to the waystone it hangs)
      list.push({ g, k: way - .6 * Math.min(round - st, 40) + R() * 5 });
    }
  }
  list.sort((p, q) => p.k - q.k);
  for (const { g } of list) {
    if (out.length >= K.n) break;
    const mx = (g.a[0] + g.b[0]) / 2, my = (g.a[1] + g.b[1]) / 2; if (out.some(p => Math.hypot(p.mx - mx, p.my - my) < K.apart)) continue;
    const A = MOV_stand(L0, g.a, -g.ux, -g.uy), B = MOV_stand(L0, g.b, g.ux, g.uy); if (!A || !B) continue;
    const D = Math.hypot(B[0] - A[0], B[1] - A[1]), L1 = (D * D / 4 + 64) / 16;   // (so his feet go from 10 up to 2 and up to 10 again)
    out.push({ a: A, b: B, ang: Math.atan2(g.uy, g.ux), dx: g.ux, dy: g.uy, D, mx: (A[0] + B[0]) / 2, my: (A[1] + B[1]) / 2, gap: g.d, H: 2 + K.grip + L1, grip: 0, th: 0, w: 0, ph: R() * TAU, rest: 0, busy: false, by: null });
    for (const p of [A, B]) addThing(L0, { kind: 'MOV_rope' /* not words */, mark: true, hidden: true, x: p[0], y: p[1], r: 2, solid: false, hittable: false, mapColor: '#d8c8a0' });   // (its lips on the minimap)
  }
}
/** the void straight between two points on floor: { a, b (its edges on the line), d (how wide), ux, uy }, or null where
 *  there is none or there is floor in it */
function MOV_gap(L0, ax, ay, bx, by) {
  const l = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / l, uy = (by - ay) / l, M = MOV_read(L0), pit = d => M.pit(ax + ux * d, ay + uy * d); let s = 0, e = l;
  while (s < l && !pit(s)) s += .5; while (e > s && !pit(e)) e -= .5; if (e <= s) return null;
  for (let d = s; d <= e; d += 2) if (!pit(d)) return null;
  return { a: [ax + ux * s, ay + uy * s], b: [ax + ux * e, ay + uy * e], d: e - s, ux, uy };
}
/** where he stands by the edge point e to take a rope: 6 to 16 back from it along (ux, uy), where nothing pushes him; null: nowhere */
function MOV_stand(L0, e, ux, uy) { for (let d = MOV_ROPE.spot; d <= 16; d += 2) { const p = [e[0] + ux * d, e[1] + uy * d]; if (botWalkable(L0, p[0], p[1]) && !MOV_held(L0, p)) return p; } return null; }
/** would a body standing at p be pushed (a wall, a lip, a solid thing)? */
const MOV_held = (L0, p) => { const q = { x: p[0], y: p[1], r: 5, z: 0 }; L0.map.collide(q); return Math.hypot(q.x - p[0], q.y - p[1]) > .1 || MOV_solidAt(L0, p[0], p[1], 6); };
/** zip lines from rim to rim of two islands (open floor that only a bridge joins to the rest), 120 to 260 apart, walking
 *  round at least twice as far: from a post behind the rim nearer the start by path down to one past the landing on the
 *  other, nothing but floor and void under it, no brazier near it, the run-out open. Not where a pair of launch pads
 *  already goes. Those that lead toward the waystone first, by the way there */
function MOV_cables(L0, R, out) {
  const m = L0.map, W = m.w, H = m.h, T = m.T || 16, K = MOV_CABLE, dS = MKB_bfs(L0, L0.start.x, L0.start.y), dE = MKB_bfs(L0, L0.exit.x, L0.exit.y), isle = new Int32Array(W * H), rims = MOV_rims(L0, dS), list = [];
  const land = i => dS[i] >= 0 && m.floorTags[i] !== 'bridge' && m.floorTags[i] !== 'span', all = dS[Math.floor(L0.exit.y / T) * W + Math.floor(L0.exit.x / T)]; let n = 0;
  for (let s = 0; s < W * H; s++) { if (isle[s] || !land(s)) continue; const q = [s]; isle[s] = ++n; for (let k = 0; k < q.length; k++) for (const j of [q[k] - 1, q[k] + 1, q[k] - W, q[k] + W]) if (j >= 0 && j < W * H && !isle[j] && land(j)) { isle[j] = n; q.push(j); } }
  for (const a of rims) for (const b of rims) {
    if (isle[a[2]] === isle[b[2]] || dS[a[2]] >= dS[b[2]]) continue;   // (a: the rim nearer the start: the line carries him on)
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) * T; if (d < K.lo || d > K.hi) continue;
    list.push({ a, b, d, k: dS[a[2]] + dE[a[2]] - all - .7 * (dE[a[2]] - dE[b[2]]) + R() * 8 });
  }
  list.sort((p, q) => p.k - q.k);
  for (const { a, b } of list) {
    if (out.length >= K.n) break;
    const C = MOV_line(L0, (a[0] + .5) * T, (a[1] + .5) * T, (b[0] + .5) * T, (b[1] + .5) * T); if (!C || C.over < K.lo - 16 || C.over > K.hi || out.some(o => [o.a, o.b].some(p => [C.a, C.b].some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < K.apart)))) continue;
    if (!MOV_clear(L0, Math.floor(C.a[0] / T), Math.floor(C.a[1] / T), K.rune) || !MOV_clear(L0, Math.floor(C.b[0] / T), Math.floor(C.b[1] / T), K.rune)) continue;
    if (L0.things.some(t => t.kind === 'MKB_pad' /* not words */ && (Math.hypot(t.x - C.a[0], t.y - C.a[1]) < K.pad + t.r || Math.hypot(t.x - C.b[0], t.y - C.b[1]) < K.pad + t.r || (t.to && Math.hypot(t.x - C.a[0], t.y - C.a[1]) < 48 && Math.hypot(t.to.x - C.b[0], t.to.y - C.b[1]) < 48)))) continue;
    if (MOV_read(L0).steps(a[2])[b[2]] * T < 2 * C.over) continue;
    MOV_rig(L0, C, out);
  }
}
/** line C joins a level's lines (out), its two posts solid things */
function MOV_rig(L0, C, out) {
  out.push(C); for (const [p, z] of [[C.a, MOV_CABLE.z0], [C.b, MOV_CABLE.z1]]) addThing(L0, { kind: 'MOV_post' /* not words */, x: p[0], y: p[1], r: 3, solid: true, hittable: false, mapColor: '#d8c8a0', top: z + 2, ang: C.ang, draw(r) { MOV_drawPost(this, r); } });
}
/** a line from island point (ax, ay) toward (bx, by) on another: { a, b (its posts: [x, y]), ang, ux, uy, len, rim (from a
 *  to the near rim), far (to the far rim), over (rim to rim), off (where he lets go), at 0, busy false }, or null where
 *  it does not go: a wall or a brazier under it, or no room to land and roll */
function MOV_line(L0, ax, ay, bx, by) {
  const K = MOV_CABLE, m = L0.map, l0 = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / l0, uy = (by - ay) / l0, { floor, pit } = MOV_read(L0);
  let s = 0; while (s < l0 && !pit(ax + ux * s, ay + uy * s)) s += 1;
  let e = l0; while (e > s && !pit(bx - ux * (l0 - e), by - uy * (l0 - e))) e -= 1; if (e <= s) return null;
  const A = [ax + ux * (s - K.back), ay + uy * (s - K.back)], far = e - s + K.back, len = far + K.run, at = d => [A[0] + ux * d, A[1] + uy * d], B = at(len);
  const open = (d, k) => floor(A[0] + ux * d - uy * k, A[1] + uy * d + ux * k);
  for (let d = len + 4; d >= far + 6; d -= 6) if (!open(d, 0) || !open(d, -5) || !open(d, 5)) return null;   // (room to land, roll and stand)
  for (let d = -5; d < K.back - 1; d += 4) if (!open(d, 0) || !open(d, -5) || !open(d, 5)) return null;   // (and by the high post, up to the rim)
  for (let d = 0; d <= len; d += 4) if (m.cell(Math.floor((A[0] + ux * d) / 16), Math.floor((A[1] + uy * d) / 16)) !== 0) return null;
  const seg = (o, d0, d1) => { const t = clamp((o.x - A[0]) * ux + (o.y - A[1]) * uy, d0, d1); return Math.hypot(o.x - A[0] - ux * t, o.y - A[1] - uy * t); };
  if (seg(L0.exit, far, len) < 34 || L0.things.some(t => t.kind === 'MKB_pad' /* not words */ && !t.dead && seg(t, far, len) < t.r + 8)) return null;   // (never onto the waystone, nor onto a pad that would throw him on)
  if ((L0.torches || []).some(b => seg(b, 0, len) < 14) || L0.things.some(t => t.solid && !t.dead && (seg(t, far, len) < (t.r || 5) + 8 || seg(t, 0, K.back) < (t.r || 5) + 10)) || [...(L0.props || []), ...L0.things.filter(t => t.kind === 'deco' && !t.dead)].some(p => !(p.z > 0) && (seg(p, far, len) < 11 || seg(p, 0, K.back) < 9))) return null;   // (nor does he land on a table, or its post stand in one)
  return { a: A, b: B, ang: Math.atan2(uy, ux), ux, uy, len, rim: K.back, far, over: far - K.back, off: far + K.off, at: 0, v: 0, busy: false, by: null };
}
/** both his hands are on a lip, a rope or a line: the Wanderer's blade is put away (in his fist overhead it hung across his
 *  face) until he lets go (on false) */
function MOV_sheathe(h, act, on) {
  if (on && !act.sheath && h.rig instanceof E.Humanoid && h.rig.o.weapon) { act.sheath = { o: h.rig.o, weapon: h.rig.o.weapon }; h.rig.o.weapon = null; }
  else if (!on && act.sheath) { act.sheath.o.weapon = act.sheath.weapon; act.sheath = null; }
}
/** he swings across rope R0 from the lip he stands by to the other (MOV_swing(h, R0) -> true once begun): the action
 *  MOV_rope. The rope comes to his raised hand and he steps off (.25 s), the swing (.5 s and the gap / 180, eased as a
 *  pendulum's), and he lands (.15 s). His way is worked out, never simulated: it always ends on the far lip. Nothing
 *  reaches him on it; then the rope rests TUNE.ropeRest before anyone takes it again. Cut short, he is on the lip nearer him */
function MOV_swing(h, R0) {
  if (MOV.off || !R0 || R0.busy || R0.rest > 0 || !h || !h.alive || h.dead) return false;
  const back = Math.hypot(h.x - R0.b[0], h.y - R0.b[1]) < Math.hypot(h.x - R0.a[0], h.y - R0.a[1]), A = back ? R0.b : R0.a, B = back ? R0.a : R0.b, sg = back ? -1 : 1, ang = R0.ang + (back ? Math.PI : 0), ca = Math.cos(ang), sa = Math.sin(ang);
  const G = MOV_grip(h), L1 = R0.H - 2 - G, top = Math.asin(clamp(R0.D / 2 / L1, 0, .95)), z1 = 2 + L1 * (1 - Math.cos(top)), T = .5 + R0.D / 180, x0 = h.x, y0 = h.y, th0 = R0.th; let part = 'reach', t = 0, half = false;
  MOV.applied = true; R0.busy = true; R0.by = h; R0.w = 0; h.vx = h.vy = 0;
  startAction(h, { name: 'MOV_rope' /* not words */, rope: R0, grip: G, cancel: false, interrupt: false, noDown: true, noShadow: false, quiet: true, collide: false, moveK: 0, face: ang, z: 0, th: -top, done: false, rig: { reach: true, air: true }, dives: () => part === 'swing',   // (a skill pressed on it lets go in a dive: 24b-step-and-blade.js)
    update(dt) {
      this.t += dt; t += dt; MOV_hold(h); this.part = part;
      if (part === 'reach') {
        const u = Math.min(1, t / .25), e = E.ease.inOut(u); h.x = lerp(x0, A[0], e); h.y = lerp(y0, A[1], e); this.z = z1 * E.ease.inQuad(u); R0.th = lerp(th0, -top * sg, E.ease.outQuad(u));
        this.rig = u < .45 ? { reach: true } : { swing: -top * clamp((u - .45) / .55, 0, 1) };
        if (u > .45) { MOV_sheathe(h, this, true); R0.grip = L1 + 2; }
        if (u >= 1) { part = 'swing'; t = 0; sfx('whoosh', { vol: .55, pitch: .8 }); P.dust(A[0], A[1], 0, 5, { speed: 26 }); }
      } else if (part === 'swing') {
        const u = Math.min(1, t / T), th = this.th = -top * Math.cos(Math.PI * u), s = L1 * Math.sin(th); h.x = R0.mx + ca * s; h.y = R0.my + sa * s; this.z = R0.H - L1 * Math.cos(th) - G; R0.th = th * sg;
        this.rig = { swing: th, expr: u > .2 && u < .8 ? 'shout' : null }; this.noShadow = MOV_pit(ED.L, h.x, h.y);
        if (!half && u > .5) { half = true; sfx('whoosh', { vol: .4, pitch: 1.1 }); }
        if (u >= 1) { part = 'land'; t = 0; this.noShadow = false; R0.w = 0; }
      } else {
        const u = Math.min(1, t / .15), w = u / .6; h.x = B[0]; h.y = B[1]; this.z = z1 * (1 - u * u); this.rig = w < 1 ? { swing: top * (1 - w) } : { air: true }; if (w >= 1) { R0.grip = 0; MOV_sheathe(h, this, false); }   // (the body comes in under his hands as he lets go: its angle dropped at once, his feet jumped)
        if (u >= 1) { this.done = true; this.z = 0; if (h.rig.land) h.rig.land(.5); else h.rig.kick(-4); P.dust(B[0], B[1], 0, 8, { speed: 40 }); sfx('thud', { vol: .4, pitch: 1.2 }); return false; }
      }
      return true;
    },
    end() {
      if (!this.done) { const q = Math.hypot(h.x - B[0], h.y - B[1]) < Math.hypot(h.x - A[0], h.y - A[1]) ? B : A; h.x = q[0]; h.y = q[1]; h.z = this.z = 0; }
      this.done = true; MOV_sheathe(h, this, false); R0.busy = false; R0.by = null; R0.grip = 0; R0.rest = TUNE.ropeRest;
    }
  });
  return true;
}
/** the height of line C s from its high post (it sags a little), and the world point there */
const MOV_lineZ = (C, s) => { const u = clamp(s / C.len, 0, 1); return lerp(MOV_CABLE.z0, MOV_CABLE.z1, u) - 12 * u * (1 - u); };
const MOV_lineAt = (C, s) => [C.a[0] + C.ux * s, C.a[1] + C.uy * s, MOV_lineZ(C, s)];
/** he rides line C from its high post (MOV_ride(h, C) -> true once begun): the action MOV_cable. A hop to the handle
 *  (.2 s), down it, faster and faster to TUNE.zipTop, his body trailing from his hands; 10 past the far rim he lets go,
 *  drops and rolls out of it (MOV_roll). Worked out, as a rope's swing is: it always ends on the far side, past the rim.
 *  Nothing reaches him on it, and it goes one way: the handle runs back up by itself. Cut short he is by its high post, or past
 *  its first half where he would have landed */
function MOV_ride(h, C) {
  if (MOV.off || !C || C.busy || C.at > 0 || !h || !h.alive || h.dead) return false;
  const K = MOV_CABLE, G = MOV_grip(h), s0 = 7, feet = s => MOV_lineZ(C, s) - K.strap - G, x0 = h.x, y0 = h.y, off = C.off, zo = feet(off), Td = Math.sqrt(2 * Math.max(4, zo) / 520), land = off + K.drop; let part = 'hop', t = 0, s = s0, v = 40, spark = 0, lean = 0;
  MOV.applied = true; C.busy = true; C.by = h; h.vx = h.vy = 0;
  const at = d => { h.x = C.a[0] + C.ux * d; h.y = C.a[1] + C.uy * d; };
  startAction(h, { name: 'MOV_cable' /* not words */, line: C, grip: G, cancel: false, interrupt: false, noDown: true, noShadow: false, quiet: true, collide: false, moveK: 0, face: C.ang, z: 0, done: false, rig: { reach: true, air: true }, dives: () => part === 'slide' && h.z > 12,
    update(dt) {
      this.t += dt; t += dt; MOV_hold(h); this.part = part;
      if (part === 'hop') {
        const u = Math.min(1, t / .2), e = E.ease.inOut(u); h.x = lerp(x0, C.a[0] + C.ux * s0, e); h.y = lerp(y0, C.a[1] + C.uy * s0, e); this.z = feet(s0) * E.ease.outQuad(u); this.rig = u < .5 ? { reach: true, air: true } : { swing: 0, swingMove: false };
        C.at = s0; if (u > .5) MOV_sheathe(h, this, true); if (u >= 1) { part = 'slide'; t = 0; sfx('whoosh', { vol: .6, pitch: .7 }); P.dust(C.a[0], C.a[1], 0, 5, { speed: 26 }); }
      } else if (part === 'slide') {
        v = Math.min(Math.max(40, TUNE.zipTop), v + K.acc * dt); s = Math.min(off, s + v * dt); at(s); C.at = s; this.z = feet(s); this.rig = { swing: -.3 * Math.min(1, v / TUNE.zipTop), swingMove: false, expr: 'shout' }; this.noShadow = MOV_pit(ED.L, h.x, h.y);
        if ((spark -= dt) <= 0 && dt > 0) { spark = .05; const p = MOV_lineAt(C, s); P.sparks(p[0], p[1], p[2], 1, C.ang + Math.PI, { color: '#ffd36a', hot: '#fff6d0' }); }
        if (s >= off) { part = 'drop'; t = 0; this.noShadow = false; C.busy = false; C.by = null; lean = this.rig.swing; }
      } else {
        const u = Math.min(1, t / Td), w = u / .6; at(lerp(off, land, u)); this.z = zo * (1 - u * u); this.rig = w < 1 ? { swing: lean * (1 - w), swingMove: false } : { air: true }; if (w >= 1) MOV_sheathe(h, this, false);
        if (u >= 1) {
          this.done = true; this.z = h.z = 0; P.dust(h.x, h.y, 0, 10, { speed: 60 }); sfx('thud', { vol: .5, pitch: 1.1 }); shake(1.5);
          if (MOV_rollOk(ED.L, h.x, h.y, C.ang)) { MOV_roll(h, C.ang); return true; }
          h.rig.kick(-5); return false;
        }
      }
      return true;
    },
    end() { if (!this.done) { at(s > C.len * .45 ? land : -8); h.z = this.z = 0; } this.done = true; MOV_sheathe(h, this, false); if (C.by === h) { C.busy = false; C.by = null; } }
  });
  return true;
}

/* ---------- G-4: the landing roll ---------- */
const MOV_LONG = 1.1;   // (a launch in the air this long or more, 240 units at the least, ends in a roll: 47-mechanics-b.js MKB_launchHero)
/** is there room to roll 34 that way from (x, y): open floor (12, 24 and 34 ahead), no solid thing, no brazier, no bench, no table and no launch pad on the way, nor
 *  the waystone at its end (a roll no one pressed takes no one down)? */
function MOV_rollOk(L0, x, y, dir) {
  const c = Math.cos(dir), s = Math.sin(dir), on = (t, r) => { const a = (t.x - x) * c + (t.y - y) * s; return a > 0 && a < 34 + r && Math.abs((t.y - y) * c - (t.x - x) * s) < r + 5; }; if (!L0 || !L0.map) return false;
  if (L0.exit && Math.hypot(L0.exit.x - x - c * 34, L0.exit.y - y - s * 34) < 18) return false;
  return [12, 24, 34].every(d => botWalkable(L0, x + c * d, y + s * d)) && !(L0.things || []).some(t => !t.dead && (t.solid || t.kind === 'deco' || t.kind === 'MKB_pad' /* not words */) && on(t, t.r || 5)) && !(L0.torches || []).some(b => on(b, b.r || 4.5)) && !(L0.props || []).some(p => !(p.z > 0) && on(p, 4));
}
/** he rolls out of a long landing, 34 on toward dir (the action MOV_roll, .43 s: the engine's roll, stopped by walls and lips;
 *  hits miss in its middle, a roll of his own may follow from its rise) */
function MOV_roll(h, dir) {
  if (MOV.off || !h || !h.alive || h.dead || !ED.L) return false;
  MOV.applied = true; h.z = 0; const A = new E.Action('roll', { body: h, dir, dist: 34, map: ED.L.map, speed: 1.4 });
  startAction(h, { name: 'MOV_roll' /* not words */, cancel: false, interrupt: false, quiet: true, moveK: 0, face: dir, z: 0, rig: A.rigState({ dash: true }),
    update(dt) { this.t += dt; const going = A.update(dt); this.cancel = A.canCancel; this.rig = A.rigState({ dash: !A.canCancel }); if (A.invulnerable) h.inv = Math.max(h.inv, .05); return going; } });
  P.dust(h.x, h.y, 0, 8, { speed: 50 }); sfx('whoosh', { vol: .5, pitch: 1.2 });
  return true;
}

/* ---------- G-4: each step, the prompts, the drawing ---------- */
/** the ropes and the lines of a level, each step: placed on its first; a rope let go swings and settles, one at rest
 *  sways, and a line's handle runs back up once its rider is off */
function MOV_voidStep(L0, dt) {
  if (!L0 || !L0.map) return; if (L0.MOV === undefined) { if (ED.mode === 'level') MOV_place(L0); else return; }
  for (const R0 of L0.MOV.ropes) {
    if (R0.busy) continue;
    R0.rest = Math.max(0, R0.rest - dt); R0.w += (-520 / (R0.H - MOV_ROPE.end) * R0.th - 1.4 * R0.w) * dt; R0.th += R0.w * dt;
    if (Math.abs(R0.th) < .004 && Math.abs(R0.w) < .02) R0.th = R0.w = 0;
  }
  for (const C of L0.MOV.cables) if (!C.busy && C.at > 0) C.at = Math.max(0, C.at - 170 * dt);
}
/** the rope's angle as it shows: where it swings, and its sway while it hangs free (3 either way at its end, on the game's clock) */
const MOV_ropeTh = R0 => R0.th + (R0.busy ? 0 : 3 / (R0.H - MOV_ROPE.end) * Math.sin(game.time * 1.1 + R0.ph));
/** the rope or the line he could take from where he stands: { rope } | { line } | null */
function MOV_near(h) {
  const V = ED.L && ED.L.MOV; if (!V || MOV.off) return null;
  const d = p => Math.hypot(p[0] - h.x, p[1] - h.y);
  for (const R0 of V.ropes) if (MOV_ropeFree(R0) && Math.min(d(R0.a), d(R0.b)) < MOV_ROPE.near) return { rope: R0 };
  for (const C of V.cables) if (MOV_lineFree(C) && d(C.a) < MOV_CABLE.near) return { line: C };
  return null;
}
const MOV_ropeFree = R0 => !R0.busy && !(R0.rest > 0) && !R0.dead, MOV_lineFree = C => !C.busy && !(C.at > 0) && !C.dead;
/** the keg, the rope or the line in his reach, a keg first, as a use (17-hands.js: each keeps its own; ref: what another copy of a shared world calls a rope or a line, 98-net.js netUseOf) */
function MOV_useNear(h) { const k = heroFree(h) ? MOV_kegNear(h) : null, n = k || !heroFree(h) ? null : MOV_near(h); return k ? MOV_kegUse(k) : n ? (n.rope ? MOV_ropeUse(n.rope) : MOV_lineUse(n.line)) : null; }
function MOV_kegUse(k) {
  return k.MOV_use || (k.MOV_use = HND_use({ id: 'lift', thing: k, fight: true, text: TX('move.prompt.lift'), verb: TX('move.verb.lift'), tip: ['keg', TX('tip.keg.carry'), '#ffd36a'], can: () => MOV_kegFree(k), press: h => MOV_lift(h, k),
    near: (h, more) => { const d = Math.hypot(k.x - h.x, k.y - h.y); return d < h.r + k.r + 8 + more ? d : null; } }));
}
function MOV_ropeUse(R0) {
  return R0.use || (R0.use = HND_use({ ref: 'r' + ED.L.MOV.ropes.indexOf(R0), x: R0.a[0], y: R0.a[1], fight: true, text: TX('move.prompt.swing'), verb: TX('move.verb.swing'), tip: ['rope', TX('tip.rope.swing')], can: () => MOV_ropeFree(R0), press: h => MOV_swing(h, R0),
    near: (h, more) => { const d = Math.min(Math.hypot(R0.a[0] - h.x, R0.a[1] - h.y), Math.hypot(R0.b[0] - h.x, R0.b[1] - h.y)); return d < MOV_ROPE.near + more ? d : null; } }));
}
function MOV_lineUse(C) {
  return C.use || (C.use = HND_use({ ref: 'l' + ED.L.MOV.cables.indexOf(C), x: C.a[0], y: C.a[1], fight: true, text: TX('move.prompt.ride'), verb: TX('move.verb.ride'), tip: ['cable', TX('tip.cable.ride')], can: () => MOV_lineFree(C), press: h => MOV_ride(h, C),
    near: (h, more) => { const d = Math.hypot(C.a[0] - h.x, C.a[1] - h.y); return d < MOV_CABLE.near + more ? d : null; } }));
}
/** a one-time tip of the moves, player 1's alone, asked for once a level until the save has it (a tip that waits out a card
 *  is one call, not one a step) */
const MOV_told = new Set();
function MOV_tip(h, id, text, color = '#bff6ff') { if (heroSeat(h) || MOV_told.has(id)) return; MOV_told.add(id); tip(id, CAPS(text), color); }
/** a rope: up from its end (its rider's hands: R0.grip) into the dark (faded out above MOV_ROPE.dark), a knot at its end, its strands turning; and the
 *  pale rings at its lips, bright while he is near one */
function MOV_drawRope(R0, r, h) {
  const K = MOV_ROPE, tl = MOV_tall(r.view), th = MOV_ropeTh(R0), L1 = R0.grip || R0.H - K.end, sn = Math.sin(th), cs = Math.cos(th), at = s => [R0.mx + R0.dx * sn * s, R0.my + R0.dy * sn * s, R0.H - cs * s];
  const near = h && !R0.busy && !(R0.rest > 0) ? clamp((110 - Math.min(Math.hypot(h.x - R0.a[0], h.y - R0.a[1]), Math.hypot(h.x - R0.b[0], h.y - R0.b[1]))) / 60, 0, 1) : 0;
  for (const p of [R0.a, R0.b]) if (r.visible(p[0], p[1], 0)) r.decal(() => { r.groundRing(p[0], p[1], 5.5, '#2a2430', .6); r.groundRing(p[0], p[1], 5, '#d8c8a0', .35 + .5 * near); r.groundRing(p[0], p[1], 2.2, '#f4e8c8', .2 + .5 * near); }, { emissive: .25 + .45 * near });
  const e0 = at(L1); if (!r.visible(e0[0], e0[1], e0[2], 60, 120, 60)) return;
  r.queue(e0[0], e0[1], Math.max(0, e0[2] - 22), g => {
    const zm = r.view.zoom || 1, w = Math.max(1, Math.round(1.3 * zm)), P0 = p => r.w(p[0], p[1], p[2] * tl); let a = e0, pa = P0(a), k = 0;
    for (let s = L1 - 4; s > 0; s -= 4, k++) {
      const b = at(s), pb = P0(b), al = clamp((K.dark - b[2]) / 40, 0, 1); if (al <= 0) break;
      px.blend(g, al, 'normal', () => { px.line(g, pa[0] + w, pa[1], pb[0] + w, pb[1], '#3a2c20'); px.line(g, pa[0], pa[1], pb[0], pb[1], k & 1 ? '#c8a878' : '#a88858', w); });
      a = b; pa = pb;
    }
    const [x, y] = P0(e0); px.disc(g, x, y, 1.9 * zm, '#3a2c20'); px.disc(g, x, y, 1.3 * zm, '#c8a878');
  }, { bias: .25 });
}
/** a line: its cable from post to post (drawn in pieces, each in its own place in depth), the handle on it, and the pale
 *  ring by its high post with a glint running down the cable while he is near */
function MOV_drawCable(C, r, h) {
  const n = Math.ceil(C.len / 22), tl = MOV_tall(r.view), zm = r.view.zoom || 1, near = h && !C.busy && !(C.at > 0) ? clamp((110 - Math.hypot(h.x - C.a[0], h.y - C.a[1])) / 60, 0, 1) : 0;
  if (r.visible(C.a[0], C.a[1], 0)) r.decal(() => { r.groundRing(C.a[0], C.a[1], 8.5, '#2a2430', .6); r.groundRing(C.a[0], C.a[1], 8, '#d8c8a0', .35 + .5 * near); }, { emissive: .25 + .45 * near });
  for (let i = 0; i < n; i++) {
    const a = MOV_lineAt(C, C.len * i / n), b = MOV_lineAt(C, C.len * (i + 1) / n), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (!r.visible(mx, my, a[2], 60, 60, 60)) continue;
    r.queue(mx, my, a[2], g => { const p = r.w(a[0], a[1], a[2] * tl), q = r.w(b[0], b[1], b[2] * tl); px.line(g, p[0], p[1] + 1, q[0], q[1] + 1, '#1c1624', Math.max(1, Math.round(zm))); px.line(g, p[0], p[1], q[0], q[1], '#c8b890', Math.max(1, Math.round(.8 * zm))); }, { bias: .2 });
  }
  const s = C.at > 0 ? C.at : 7, p = MOV_lineAt(C, s), cx = -C.uy * 2.6, cy = C.ux * 2.6, zb = p[2] - MOV_CABLE.strap;
  if (r.visible(p[0], p[1], p[2])) r.queue(p[0], p[1], zb, g => {   // (the handle: a wheel on the cable, two straps, a bar)
    const W = (x, y, z) => r.w(x, y, z * tl), a = W(p[0], p[1], p[2]), l = W(p[0] + cx, p[1] + cy, zb), q = W(p[0] - cx, p[1] - cy, zb);
    px.line(g, a[0], a[1], l[0], l[1], '#6a5030'); px.line(g, a[0], a[1], q[0], q[1], '#6a5030'); px.line(g, l[0], l[1] + 1, q[0], q[1] + 1, '#2a2018', Math.max(1, Math.round(zm))); px.line(g, l[0], l[1], q[0], q[1], '#d8a860', Math.max(1, Math.round(zm)));
    px.disc(g, a[0], a[1], 1.9 * zm, '#2a2430'); px.disc(g, a[0], a[1], 1.2 * zm, '#b8c0c8');
  }, { bias: .3 });
  if (near > 0) r.queue(C.a[0], C.a[1], 60, g => px.blend(g, .8 * near, 'add', () => { for (let i = 0; i < 4; i++) { const u = (game.time * .55 + i / 4) % 1, d = MOV_lineAt(C, Math.min(C.far, 170) * u), [x, y] = r.w(d[0], d[1], d[2] * tl); px.rect(g, x - 1, y - 1, 2, 2, '#fff0c0'); } }), { emissive: true, bias: 4 });
}
/** a line's post (its thing's draw): a mast of old timber in a collar of stones, an iron ring at its head; a lantern on the
 *  high one */
function MOV_drawPost(t, r) {
  if (!r.visible(t.x, t.y, 0, 40, 110, 40)) return;
  const high = t.top > MOV_CABLE.z1 + 4, c = Math.cos(t.ang || 0), s = Math.sin(t.ang || 0);
  r.shadow(t.x, t.y, 5, .5);
  r.queue(t.x, t.y, 0, g => {
    const zm = r.view.zoom || 1, tl = MOV_tall(r.view), W = (x, y, z) => r.w(x, y, z * tl), b = W(t.x, t.y, 0), h = W(t.x, t.y, t.top), w = 1.7 * zm;
    for (const [a, q] of [[0, '#4a4454'], [1.3, '#6a6274'], [2.6, '#5a5264'], [3.9, '#746c80'], [5.2, '#3e3848']]) { const p = W(t.x + Math.cos(a) * 3.6, t.y + Math.sin(a) * 3.6, 0); px.disc(g, p[0], p[1], 2 * zm, '#221e2a'); px.disc(g, p[0], p[1] - zm * .5, 1.6 * zm, q); }
    px.poly(g, [[b[0] - w * 1.25 - 1, b[1]], [b[0] + w * 1.25 + 1, b[1]], [h[0] + w + 1, h[1]], [h[0] - w - 1, h[1]]], '#1e1620');
    px.poly(g, [[b[0] - w * 1.25, b[1]], [b[0] + w * 1.25, b[1]], [h[0] + w, h[1]], [h[0] - w, h[1]]], '#6a4c30');
    px.poly(g, [[b[0] - w * 1.25, b[1]], [b[0] - w * .3, b[1]], [h[0] - w * .2, h[1]], [h[0] - w, h[1]]], '#8a6844');
    for (const z of [t.top * .3, t.top * .62]) { const p = W(t.x, t.y, z); px.rect(g, p[0] - w * 1.2 - 1, p[1], w * 2.4 + 2, Math.max(1, Math.round(1.4 * zm)), '#3a3440'); }   // (iron bands)
    const p = W(t.x - c * 9, t.y - s * 9, 0); if (!high) px.line(g, h[0], h[1] + 4 * zm, p[0], p[1], '#4a3828', Math.max(1, Math.round(1.4 * zm)));   // (the far one is stayed against the pull)
    px.disc(g, h[0], h[1], 2.4 * zm, '#2a2430'); px.disc(g, h[0], h[1], 1.5 * zm, '#8a8494');
    if (high) { const l = W(t.x - c * 4, t.y - s * 4, t.top - 13), k = W(t.x - c * 4, t.y - s * 4, t.top - 6), m = W(t.x, t.y, t.top - 6); px.line(g, m[0], m[1], k[0], k[1], '#3a3440', Math.max(1, Math.round(zm))); px.line(g, k[0], k[1], l[0], l[1], '#3a3440'); px.rect(g, l[0] - 1.6 * zm, l[1], 3.2 * zm, 3.6 * zm, '#3a2c20'); px.rect(g, l[0] - .9 * zm, l[1] + .8 * zm, 1.8 * zm, 2 * zm, '#ffe0a0'); }
  }, { solid: true });
  if (high) L.add(t.x - c * 4, t.y - s * 4, t.top - 14, 46, .65 + .06 * Math.sin(game.time * 5 + t.x), { color: '#ffc070' });
}

// the thrown kegs' flight, the ropes' sway and the uses' own step (17-hands.js), once a step, here; what is a hero's own is
// MOV_heroStep's, called for each hero of the world in turn (DESIGN.md, Several heroes): the lip a roll of his ends over,
// the water he stands by or is in, then what the use button does for him now (useOffer: a keg, a rope and a line are uses
// among the others). An execution's prompt, set in its own earlier 'step', comes first
BUS.on('step', e => {
  if (!MOV.off) { MOV_flights(e.dt); MOV_voidStep(ED.L, e.dt); }
  useStep(ED.L, e.dt); for (const h of ED.heroes) MOV_heroStep(h);
}, 'global');
function MOV_heroStep(h) { if (!MOV.off && h.alive && !h.dead) { MOV_rolledOff(h); MOV_waters(h); } useOffer(h); }
// the gallery's keg in his hands, the kegs in flight, and where the keg he holds up would land (a ring on the floor, for
// the player: on a pad or a touch screen nothing else shows it, and a throw past its range falls short)
BUS.on('draw', e => {
  if (MOV.off) return;
  const r = e.r; for (const h of viewHeroes(r)) MOV_heroDraw(h, r);
  for (const f of MOV.flying) if (!f.k.dead) MOV_drawKeg(r, f.x, f.y, Math.max(0, f.z), f.k.v, f.k.fuse >= 0);
  const V = ED.L && ED.L.MOV, H = viewHeroes(r); if (V) { for (const R0 of V.ropes) if (!R0.dead || R0.busy) MOV_drawRope(R0, r, MOV_byEnd(H, R0)); for (const C of V.cables) if (!C.dead || C.busy) MOV_drawCable(C, r, MOV_byEnd(H, C)); }
}, 'global');
/** whose nearness lights a rope's or a line's rings: of the heroes a view shows, the one nearest an end of it */
function MOV_byEnd(H, P) {
  if (H.length < 2) return H[0];
  const d = h => Math.min(Math.hypot(h.x - P.a[0], h.y - P.a[1]), Math.hypot(h.x - P.b[0], h.y - P.b[1]));
  return H.reduce((b, h) => (d(h) < d(b) ? h : b));
}
/** hero h's own part of it (the keg he carries draws with him: the action's draw, called by drawHero) */
function MOV_heroDraw(h, r) {
  const a = h && h.act;
  if (a && a.keg && !h.bot && !h.dead && ED.mode === 'level' && a.toss < 0 && a.t >= MOV_KEG.lift && !UI.hideHud) {
    const [x, y] = MOV_landAt(h, a.throwAt || MOV_aim(h)), p = game.reduceMotion ? 1 : 1 + .15 * Math.sin(game.time * 6);   // (a keg's width, breathing; still where the player asks for less motion)
    r.decal(() => { r.groundRing(x, y, 7 * p, '#ffd36a', .75); r.groundRing(x, y, 2.5, '#ffd36a', .55); }, { emissive: .5 });
  }
  if (h && ED.mode === 'gallery' && h.rigState && h.rigState.hold && (MOV_heldRow(h.rigState) || {}).held === MOV_paintKeg && !(h.rigState.toss >= MOV_KEG.out) && h.rig) {   // (the POSES reel's carry and throw: on the floor ahead until his hands have it; gone where a throw lets go)
    const s = h.rigState, p = MOV_kegAt(h.rig, s, h.head), g = clamp(s.hold[1] / ((h.head || 26) + 4) / .15, 0, 1), f = s.facing || 0;
    MOV_drawKeg(r, lerp(h.x + Math.cos(f) * s.hold[0], p[0], g), lerp(h.y + Math.sin(f) * s.hold[0], p[1], g), Math.max(0, p[2] * g), 2);
  }
}
// a hit that made him set a keg down lights it (any hit lights a keg), on a fuse longer than his mercy after that hit
// (TUNE.hurtInv and a quarter second: MOV_DROP_FUSE): its blast takes those about him, and him only if he stays by it;
// a knockdown's never (he lies untouchable longer). A thrown keg's own blast counts its kills
const MOV_DROP_FUSE = .25;
BUS.on('hurt', e => { const d = MOV.dropped; if (!d || e.tgt !== d.h) return; MOV.dropped = null; if (d.t === game.time && !d.k.dead && d.k.fuse < 0) { d.k.fuse = Math.max(0, TUNE.hurtInv) + MOV_DROP_FUSE; d.k.src = d.h; } }, 'global');   // (a blow on another hero leaves his keg be)
BUS.on('kill', e => { if (MOV.tossing && e.tgt && e.tgt.team === 'foe') MOV.tossKills++; }, 'global');
BUS.on('levelStart', () => { MOV.flying.length = 0; MOV.dropped = null; MOV_told.clear(); }, 'global');
/** a place is left (a depth says so, 'levelEnd'; the town and the Proving Grounds call it: 90-scenes.js): every hero's action ends as
 *  it says (a keg is set down where he stands, a blade put away is in his fist again, on a rope or at a lip he is put on firm floor),
 *  and a keg in the air comes down where it flew, unlit, in the level that is kept (over a pit, water or a wall: gone) */
function MOV_leave() {
  for (const h of ED.heroes) { if (h.act) endAction(h); h.HND_u = h.HND_key = null; }
  const L0 = ED.L; for (const f of MOV.flying) { const k = f.k; if (!k || k.dead) continue; k.MOV_fly = k.MOV_thrown = false; k.hidden = false; k.solid = k.hittable = true; if (!L0 || !L0.map || !botWalkable(L0, k.x, k.y)) k.dead = true; }
  MOV.flying.length = 0; MOV.dropped = null;
}
BUS.on('levelEnd', MOV_leave, 'global');
// floor that is gone (17-hands.js changeFloor) from under a rope's lip or a line's post takes the rope, the line with it; a keg that stood there falls into the dark, and one where a wall
// comes down is pushed aside by it, as a body is
BUS.on('floor', ({ L: L0 }) => {
  for (const k of L0.things) if (MOV_kegFree(k)) { if (MOV_pit(L0, k.x, k.y)) k.dead = true; else if (L0.map.solidAt(k.x, k.y)) { const q = { x: k.x, y: k.y, r: k.r, z: 0 }; L0.map.collide(q); k.x = q.x; k.y = q.y; } }
  const V = L0.MOV, on = p => L0.map.walkable(Math.floor(p[0] / T16), Math.floor(p[1] / T16)); if (!V) return;
  for (const q of V.ropes.concat(V.cables)) if (!q.dead && !(on(q.a) && on(q.b))) { q.dead = true; for (const t of L0.things) if ((t.kind === 'MOV_rope' /* not words */ || t.kind === 'MOV_post' /* not words */) && [q.a, q.b].some(p => p[0] === t.x && p[1] === t.y)) t.dead = true; }
}, 'global');
