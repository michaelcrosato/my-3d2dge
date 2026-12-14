/* =============================================================================
 * THE HERO'S MOVES (Part G of docs/HANDOFF-52IN1.md; D172, D173): what the engine's roaming hero (E.Mover, engine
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
 * ?moves=off (or __ed.MOV.off = true) makes every hook do nothing: the game exactly as before Part G, the gallery's
 * POSES reel without the moves' rows (tests and filmstrip comparisons use it). MOV.stage(name) puts the hero where a
 * move shows ('teeter', 'pant': filmstrips, clips).
 * Private names start with MOV_; no words of its own yet (the gallery's rows are 92-gallery.lines.json's).
 * ============================================================================= */
const MOV = {
  /** true: every move's hook does nothing (?moves=off, or set by a test): the game as it was before Part G */
  off: qs.get('moves') === 'off',
  /** true once a move has changed play this run (a test compares two runs until then); no move of G-1 sets it: they are
   *  poses (a cast in the moment after one is D174's) */
  applied: false,
  /** put the hero where a move shows on this level and start it: 'teeter' (stood at the nearest pit's edge, facing the
   *  drop), 'pant' (his rolls spent). -> true, or false where the level has none (no pits) or no hero */
  stage(name) {
    const h = ED.hero, L0 = ED.L; if (!h || !h.alive || h.dead || !L0 || !L0.map) return false;
    if (name === 'pant') { if (h.act) endAction(h); h.dodges = 0; h.dodgeRe = Math.max(h.dodgeRe, TUNE.dodgeRecharge); h.vx = h.vy = 0; return true; }
    if (name === 'teeter') {
      const e = MOV_edge(L0, h.x, h.y); if (!e) return false;
      if (h.act) endAction(h);
      h.x = e[0]; h.y = e[1]; h.vx = h.vy = 0; h.facing = h.aim = e[2]; h.idleT = 0; game.cam.snap = true;
      return true;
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
 *  while a pose of the moves bends it (teeter, a stretch, sitting, out of breath) or for .8 s after: the Humanoid turns
 *  the cape with the body for the drawing, and the settling, fighting that, flicks it up. o keeps the time (MOV_bent) */
function MOV_capeFree(o, rs, dt) {
  o.MOV_bent = rs && (rs.teeter || rs.pant || rs.sit || rs.stretch) ? 0 : (o.MOV_bent === undefined ? 9 : o.MOV_bent) + dt;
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
 *  move he is in. Codes (the brief's, Part G section 6.3; 1 to 4 and 9 come with G-2 to G-4): 5 teeter (+1 or -1),
 *  6 pant, 7 sit (value 1: dozing), 8 balance. The keys it carries leave the frame's own list (MOV_GHOSTED) */
function MOV_ghost(rs) {
  if (!rs || MOV.off) return 0;
  if (rs.teeter) return [5, rs.teeter < 0 ? -1 : 1];
  if (rs.balance) return [8];
  if (rs.pant) return [6];
  if (rs.sit) return rs.doze ? [7, 1] : [7];
  return 0;
}
const MOV_GHOSTED = new Set(['teeter', 'balance', 'pant', 'sit', 'doze']);
/** a frame's g as rig-state keys for the ghost's body (only these, only numbers: it came from another copy); {} for 0
 *  or a code this build does not know */
function MOV_unghost(g) {
  if (MOV.off || !Array.isArray(g) || !Number.isInteger(g[0])) return {};
  const v = typeof g[1] === 'number' && isFinite(g[1]) ? g[1] : 0;
  return g[0] === 5 ? { teeter: v < 0 ? -1 : 1, expr: 'shout' } : g[0] === 6 ? { pant: true } : g[0] === 7 ? { sit: true, doze: v === 1 } : g[0] === 8 ? { balance: true } : {};
}
