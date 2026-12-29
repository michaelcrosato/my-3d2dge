/* =============================================================================
 * FRIENDS  on one screen, in a split, in a shared world. The party's rules are in 86-party.js. The first press, the
 * hold, any interruption and the next press are one use (17-hands.js). No race, versus, clip or moment.
 *   FRD_crawl(f, dt) takes over from the fall on the floor. No attack, roll or skill for the fallen one.
 *   FRD_hold(f) is the hold of PTY_use(f). A single action, helpUp, moves the two bodies. Its clock is the rescuer's,
 *   even where the one being raised has the first turn of the step. Nobody gains life until it is over.
 *   FRD_offer(L) on bossDown gives each standing hero's friends a high five by E.together. On one device a hold still
 *   lifts. A pair that has clapped hands this victory is in L.FRD. The host's record tells the other screens.
 *   Both use section 36's poses, in a frame of their own across the view, with a row for each of the other two
 *   bodies, a shared hand contact and a place for each foot. Private names start with FRD_.
 * ============================================================================= */
const FRD_all = () => PTY.all || ED.heroes;
const FRD_on = () => !MOV.off && !PTY.vs && (!ED.round || (!!ED.net && !ED.round.done)) && !ED.staged && FRD_all().length > 1;
/** With a friend at his feet only a foe he points at has the button first. A cursor has to be over the foe, a stick pushed its way.
 *  Never use the direction he last faced, or whom the aim assist has picked for him. A press interrupted by a hit still belongs to the friend. */
function FRD_wants(h) { return FRD_on() && HND_plays(h) && PTY_fallen(h); }
function FRD_points(h, q) {
  if (h.HND_key?.raise && useDown(h)) return 0;
  const I = heroInput(h), dx = q.x - h.x, dy = q.y - h.y;
  if (I.aimSource === 'mouse' || (I.aimSource === 'bot' && I.aimAt)) {
    const v = game.view, d = v.p(h.tx - q.x, h.ty - q.y), w = (q.r || 5) + 2, gap = Math.hypot(h.tx - q.x, h.ty - q.y);
    if (gap <= w) return 3 - gap / w;
    return !v.isSide && Math.abs(d[0]) < v.scale * w && d[1] < v.scale * 3 && d[1] > v.bz * MOV_tall(v) * ((q.z || 0) + (q.head || 20)) ? 2 - Math.abs(d[0]) / (v.scale * w) : 0;
  }
  const [x, y] = I.aimSource === 'pad' && I.padAim ? [Math.cos(h.aim), Math.sin(h.aim)] : MOV_stick(h), d = Math.hypot(x, y);
  const dot = d > .3 ? (x * dx + y * dy) / (d * Math.hypot(dx, dy) || 1) : 0;
  return dot > .91 ? dot : 0;
}
/** A second foe can stand nearer in the same cone. Take the one directly under the cursor or straight ahead
 *  of the stick. At a tie the list already has the nearer one first. */
function FRD_target(h, near) {
  if (!near.length || !FRD_wants(h)) return near[0]; let best, n = 0;
  for (const q of near) { const k = FRD_points(h, q.target); if (k > n) { n = k; best = q; } }
  return best;
}

/* ---------- on the floor ---------- */
const FRD_ease = (x, lo = 0, hi = 1) => { const t = clamp((x - lo) / (hi - lo), 0, 1); return t * t * (3 - 2 * t); };
const FRD_clear = (L0, x, y, r) => EXE_open(L0, x, y, r) && !MOV_solidAt(L0, x, y, r);
const FRD_visible = (a, b) => !ED.L?.map?.los || ED.L.map.los(a.x, a.y, b.x, b.y);
const FRD_busy = f => FRD_all().some(h => (h.act?.FRD?.f === f && !h.act.over) || (ED.net === 'client' && h.act?.atUse?.of === f && h.rigState?.raiseFriend));
/** The first fall is still the blow's. Once down he turns on one elbow, drags himself towards the nearest friend he sees
 *  and reaches up. His step goes no further than solid floor. No extra controls and no act on a fallen hero. */
function FRD_crawl(f, dt) {
  if (!FRD_on()) return false; if (FRD_busy(f)) return true;
  const l = f.lies; if (!l || f.z > 0 || (l.lay === undefined && f.deadT < 1.25) || MOV_drowned(f)) return false;
  if (l.FRD_back) {
    const back = l.FRD_back, t = clamp((back.t += dt) / back.secs, 0, 1), k = lerp(back.from, .09, E.ease.inQuad(t));
    f.rig.update(dt, f.rigState = { x: f.x, y: f.y, z: 0, facing: f.facing, paired: 'helpUp.face', pairedU: k, takeHand: k, stow: true, expr: 'wince' });
    if (t === 1) { l.FRD_back = null; P.dust(f.x, f.y, 0, 3, { speed: 16 }); } return true;
  }
  let h, d = Infinity; for (const q of FRD_all()) {
    if (q.dead || !q.alive) continue; const n = Math.hypot(f.x - q.x, f.y - q.y); if (n < d && FRD_visible(f, q)) { h = q; d = n; }
  }
  if (!h && !l.FRD) return false;
  const c = l.FRD || (l.FRD = { t: 0, reach: 0, phase: 0, walk: 0 }); c.t += dt;
  if (l.lay === undefined) l.lay = f.deadT; l.ice = false; l.char = false; l.t += dt;
  if (h && d > 1) f.facing = E.approachAng(f.facing, angTo(f, h), dt * 6);
  const face = f.facing, dx = Math.cos(face), dy = Math.sin(face), near = PTY_REACH - 2;
  let speed = d > near && h && Math.abs(E.angDiff(face, angTo(f, h))) < .35 ? Math.min(TUNE.coopCrawl * FRD_ease(c.t, .04, .25), (d - near) / (dt || 1)) : 0;
  const x = f.x + dx * speed * dt, y = f.y + dy * speed * dt;
  if (speed && FRD_clear(ED.L, x, y, f.r)) { f.x = x; f.y = y; c.phase = (c.phase + dt * speed * .68) % TAU; }
  else speed = 0;
  c.walk = approach(c.walk, speed > 0 ? 1 : 0, dt * 6); c.reach = approach(c.reach, FRD_ease(32 - d, 0, 14), dt * 4);
  f.vx = f.vy = f.vz = 0;
  const s = f.rigState = { x: f.x, y: f.y, z: 0, vx: dx * speed, vy: dy * speed, facing: face, down: 1, fallen: true, lie: 'face', expr: 'wince', stow: true, reaching: c.reach, dragPhase: c.phase, dragStep: c.walk };
  f.rig.update(dt, s); return true;
}
def('moves', 'crawl_to_help', { word: 'fallen', state: { fallen: true, down: 1, lie: 'face', reaching: .8 }, vs: { down: 1, lie: 'face' }, rank: 12, gives: 'none', rate: [5, 13], instead: ['down'], like: { down: 1 },
  codex(x, t, s) {
    const p = s.dragPhase || 0, w = s.dragStep || 0, n = w * Math.sin(p), k = w * Math.cos(p), r = s.reaching || 0;
    return { quick: 5, z: 5.4 + Math.abs(n) * .65 + r + .25 * Math.sin(t * 3), at: [1.5 + Math.abs(n), .7 * n], tilt: [1.29 - .28 * r, .13 * n], turn: -.14 * n, shut: .54 + .16 * n, wide: .2,
      L: [9 + 3.5 * n, 9, 1.35 + 3 * Math.max(0, k)], R: [11 - 3.5 * n + 2.6 * r, 8 - 4.5 * r, 1.4 + 3 * Math.max(0, -k) + 10.2 * r],
      quill: [.7, .6, .12], palm: [.7, 0, -.65], gripR: .3 + .5 * w, gripL: .56, nod: -.25 - .54 * r, halo: [-2, .25, -1], mask: [0, 0, -.5], leaves: [2, .4, -6], shed: .72, dark: .4 };
  },
  dan(x, t, s) {
    const p = s.dragPhase || 0, w = s.dragStep || 0, n = w * Math.sin(p), k = w * Math.cos(p), r = s.reaching || 0;
    return { z: 3.6 + Math.abs(k) * .55 + .25 * Math.sin(t * 4), at: [-3.5, n], tilt: [1.32 - .2 * r, -.09 * n], turn: -.15 * n, footL: [-13 - n, 5.5, .4], footR: [-15, 4.6, .4], heel: 80, knees: [0, 1, 0],
      L: [8 + 4 * n, 7, 1.55 + 2.3 * Math.max(0, k), 1, 116], R: [9 - 4 * n + 4 * r, 7 - 4 * r, 1.6 + 2.4 * Math.max(0, -k) + 10.5 * r, 3 + 6 * r, 106 + 40 * r], nod: -.45 - .3 * r, jaw: .32, tail: [-1, .8 * n, .25] };
  } });

/* ---------- one pair, one clock ---------- */
/** Fit the pair across the picture as they take a step. Try both sides when a wall or the edge of a bridge is near.
 *  The floor can change during the move, so each step asks again. Never walk either of them over a gap. */
function FRD_places(h, f, five) {
  const L0 = ED.L, v = game.view.screenDirToGround(1, 0), dx = f.x - h.x, dy = f.y - h.y, d = Math.hypot(dx, dy), a = Math.atan2(v[1], v[0]) + (v[0] * dx + v[1] * dy < 0 ? Math.PI : 0);
  const off = d > 1 ? E.angDiff(a, Math.atan2(dy, dx)) : 0, turn = a + clamp(off, -.42, .42), size = five ? 15 : 24.5, extra = q => q.character === 'dan' ? 3 : q.character === 'codex' ? 1.5 : 0;
  // A keg set down for a rescue can be clear at both ends of the step and in its way a quarter of the way in.
  const fits = (q, x, y, fromX = q.x, fromY = q.y) => {
    const n = Math.max(1, Math.ceil(Math.hypot(x - fromX, y - fromY) / 1.5));
    for (let i = n; i > 0; i--) if (!FRD_clear(L0, lerp(fromX, x, i / n), lerp(fromY, y, i / n), q.r)) return false;
    return true;
  };
  const spans = [size + extra(h) + extra(f), size, 14];
  if (!five && !FRD_clear(L0, f.x, f.y, f.r)) {   // (the bank: step back on dry ground and bring the one who went over the edge onto it)
    for (const span of spans) for (const ang of [a + off, turn, a + off - .55, a + off + .55]) {
      const c = Math.cos(ang), s = Math.sin(ang), x = f.x - span * c, y = f.y - span * s;
      if (fits(h, x, y) && fits(h, x - 3 * c, y - 3 * s) && FRD_clear(L0, x + c * span * 12.5 / size, y + s * span * 12.5 / size, f.r)) return { x, y, ang, c, s, span, bank: true };
    }
  }
  for (const span of spans) for (const way of [turn, a + off, a, a + .85, a - .85, a + off + Math.PI / 2, a + off - Math.PI / 2, a + 1.57, a - 1.57]) {
    const c = Math.cos(way), s = Math.sin(way);
    for (const t of [.5, 0, 1]) {
      const x = h.x + t * (dx - c * span), y = h.y + t * (dy - s * span), u = x + c * span, w = y + s * span;
      if (fits(h, x, y) && (five || fits(h, x - 3 * span * c / size, y - 3 * span * s / size, x, y)) && fits(f, u, w) && fits(f, (x + u) / 2, (y + w) / 2, u, w)) return { x, y, ang: way, c, s, span };
    }
  }
  return null;
}
/** The two of section 36 at their natural size. They walk into the chosen places and use one shared point, down at
 *  the offered hand or high over both heads. The old time, multiplied by coopPull, is the clock of the whole pull. */
function FRD_pair(h, f, five, spot) {
  const d = five ? 15 : 24.5, a = { x: 0, y: 0, z: 0, h: 32, facing: 0 }, b = { ...a, x: d, facing: Math.PI };
  const A = five ? E.together(a, b, 'highFive', { along: [1, 0] }) : new E.Action('helpUp', { body: a, other: b, lie: 'face' });
  const at = q => [q.x, q.y, q.facing];
  return { h, f, a, b, A, d, five, spot, gap: 13.5, feet: [FRD_feet(h), FRD_feet(f)], from: [at(h), at(f)], k: 0, L: ED.L };
}
function FRD_play(p, k) {
  const { h, f, a, b, A, d, five, spot: m } = p;
  if (p.L !== ED.L || !FRD_on() || !FRD_all().includes(f) || !h.alive || h.dead || !m || !FRD_visible(h, f)) return false;
  A.update(Math.max(0, k - p.k) * A.duration); p.k = k;
  const words = [A.rigState(), A.otherState()], meet = FRD_ease(k, 0, five ? .2 : .23), along = m.span / d;
  const to = (q, i, u) => {
    const at = five ? lerp(u.x * along, (m.span + (i ? p.gap : -p.gap)) * .5, FRD_ease(k, .5, .64)) : u.x * along;
    const [x, y, face] = p.from[i], tx = lerp(x, m.x + m.c * at, meet), ty = lerp(y, m.y + m.s * at, meet), ang = face + E.angDiff(face, m.ang + i * Math.PI) * meet;
    return { x: tx, y: ty, facing: ang, ok: FRD_clear(p.L, tx, ty, q.r) };
  };
  const poses = [to(h, 0, a), to(f, 1, b)];
  if (poses[1].ok) p.ashore = true;
  if (!poses[0].ok || (!poses[1].ok && (!m.bank || p.ashore || k > .67))) return false;
  for (let i = 0; i < 2; i++) {
    const q = i ? f : h, s = words[i], t = poses[i]; q.x = t.x; q.y = t.y; q.facing = t.facing;
    q.z = q.vz = q.vx = q.vy = 0; q.drift = null;
    delete s.oneWith; delete s.atWall; delete s.vz;
    s.x = t.x; s.y = t.y; s.z = s.vx = s.vy = 0; s.facing = t.facing; s.stow = true; s.hurt = false;
    for (const hand of ['handL', 'handR']) if (s[hand]) {
      const u = s[hand + 'X'] * along, v = s[hand + 'Y'];
      s[hand + 'X'] = m.x + m.c * u - m.s * v; s[hand + 'Y'] = m.y + m.s * u + m.c * v;
      if (five) s[hand + 'Z'] += Math.max(0, Math.min(h.head, f.head) - 26) * .48 + (Math.min(h.head, f.head) === 26 && Math.max(h.head, f.head) > 26 ? .8 : 0);
    }
    if (!i && !five) {   // (a second hand steadies the forearm as the first lets go)
      const pt = lerp(a.x, b.x, .54) * along;
      s.handL = FRD_ease(k, .58, .745) * (1 - FRD_ease(k, .81, .96));
      s.handLX = m.x + pt * m.c + 3.1 * m.s; s.handLY = m.y + pt * m.s - 3.1 * m.c; s.handLZ = 17.5;
    }
    FRD_step(p, i, q, s);
    if (!s.handL) { delete s.handLX; delete s.handLY; delete s.handLZ; }
    if (!i && ED.net) { s.peerX = poses[1].x; s.peerY = poses[1].y; s.peerF = poses[1].facing; }
    s[five ? 'palmHigh' : i ? 'takeHand' : 'raiseFriend'] = Math.max(.001, k);
  }
  p.words = words; return true;
}
/** Plant the foot on the floor, not in the moving frame of the hips. The rear foot goes first, the other
 *  follows. On a pull the second pair of feet drag, then a knee and a foot come under the rising body.
 *  From the clap they come down together in reach of a lift. Each foothold is in the world until it lifts. */
function FRD_feet(q) {
  const r = q.rig; if (!r.J.footR) return null;
  return ['L', 'R'].map(side => { const v = r.worldOffset(r.J['foot' + side]); return [r.x + v[0], r.y + v[1]]; });
}
function FRD_step(p, i, q, s) {
  const feet = p.feet[i]; if (!feet) return;
  const { spot: m, k, five, d } = p, sign = i ? -1 : 1, dan = !!q.rig.J.hockR, wide = dan ? 5 : 2.25, end = five ? (m.span - sign * p.gap) * .5 : (i ? 12.5 : -3) * m.span / d;
  const point = (x, y) => [m.x + x * m.c - y * m.s - q.x, m.y + x * m.s + y * m.c - q.y];
  s.footing = [];
  for (let j = 0; j < 2; j++) {
    const side = j ? 1 : -1, rest = point(end + sign * (dan ? .8 : 0), sign * side * wide);
    if (i && !five) {
      const u = j ? FRD_ease(k, .31, .49) : FRD_ease(k, .47, .69);
      s.footing.push(...rest, 2.8 * Math.sin(Math.PI * u), u); continue;
    }
    const x = feet[j][0] - q.x, y = feet[j][1] - q.y, post = point((i ? m.span : 0) - sign * side * (five ? 1.5 : 3.9), sign * side * wide);
    const u = j ? FRD_ease(k, 0, .12) : FRD_ease(k, .095, .23), v = five ? FRD_ease(k, .31, .63) : j ? FRD_ease(k, .63, .8) : FRD_ease(k, .78, .97);
    const up = 2.6 * Math.sin(u * Math.PI) + (five ? j ? 4.8 : 3.4 : 2.15) * Math.sin(v * Math.PI);
    s.footing.push(lerp(lerp(x, post[0], u), rest[0], v), lerp(lerp(y, post[1], u), rest[1], v), up, 1);
  }
}
/** His heel folds up as he leans. Dan has another joint between knee and claw. Keep that bone as long as it is. */
function FRD_legs(r, feet) {
  const J = r.J, V = E.V3, axis = r.worldOffset([1, 0, 0]), c = axis[0], sn = axis[1], d = c * c + sn * sn;
  if (!J.footR || !d || !Array.isArray(feet) || feet.length !== 8) return;
  for (const [side, i, n] of [['L', 0, -1], ['R', 4, 1]]) {
    const x = feet[i], y = feet[i + 1], w = clamp(feet[i + 3], 0, 1); if (!w) continue;
    const key = 'foot' + side, hk = 'hock' + side, foot = V.lerp(J[key], [(c * x + sn * y) / d, (c * y - sn * x) / d, feet[i + 2]], w), hip = J['hip' + side];
    const hock = J[hk] ? V.sub(J[hk], J[key]) : null, ankle = hock ? V.add(foot, hock) : foot;
    const [knee, at] = E.ik3(hip, ankle, hock ? 6.8 : r.o.legUpper, hock ? 6.4 : r.o.legLower, [1, n * .39, .22]);
    J['knee' + side] = knee; if (hock) J[hk] = at;
    J[key] = hock ? V.sub(at, hock) : at;
  }
}
/** Three bodies wear the same clasp. Pin the final contact after posing: a gauntlet floats on its own spring and a scythe
 *  has a second joint beyond its wrist. Never let a frame for the other player lag a frame behind. */
function FRD_pin(q) {
  const s = q.rigState; if (!s || !(s.raiseFriend || s.takeHand || s.palmHigh)) return;
  const r = q.rig, J = r.J, V = E.V3;
  FRD_legs(r, s.footing);
  for (const [side, n] of [['L', -1], ['R', 1]]) {
    const key = 'hand' + side, k = FRD_ease(s[key] || 0); if (!k) continue;
    const t = STD_told(s, side, r.o.size); t[1] *= n;
    let to = V.lerp(J[key], t, k); const arm = 'elbow' + side, tip = 'tip' + side;
    if (J[arm]) {
      const a = r.o.armUpper || 6.4, b = r.o.armLower || 5.6, sh = 'sh' + side, delta = V.sub(to, J[sh]), out = V.len(delta) - a - b;
      if (out > -.01) J[sh] = V.add(J[sh], V.mul(V.norm(delta), Math.min(1.2, out + .01)));
      const pole = V.lerp(V.norm(V.sub(J[arm], J[sh])), [-.6, n * .8, -.34], .32);
      [J[arm], to] = E.ik3(J[sh], to, a, b, pole);
    }
    if (J[tip]) {
      const dir = J['dir' + side] = V.norm(V.lerp(J['dir' + side], [-.74, n * .65, .12], k));
      if (side === 'R') J.bladeDir = dir;
      J[tip] = V.add(to, V.mul(dir, r.o.bladeLen));
    }
    J[key] = to;
  }
}
BUS.on('step', () => { for (const q of ED.heroes) { FRD_pin(q); if (q.FRD_retry) FRD_checkRetry(q); } }, 'global');

/* ---------- the hand up ---------- */
/** A pull can put the two a full arm's length further apart. If he lets go there, give that helper the
 *  same reach until they are close again. Walking away, losing sight or another hand taking over ends it. */
const FRD_reach = (h, f) => h.FRD_retry?.f === f && h.FRD_retry.lie === f.lies ? h.FRD_retry.span : PTY_REACH;
function FRD_checkRetry(h) {
  const { f, lie, span } = h.FRD_retry, d = Math.hypot(f.x - h.x, f.y - h.y);
  if (!h.alive || !f.dead || f.lies !== lie || !FRD_all().includes(f) || FRD_busy(f) || d < PTY_REACH || d >= span || !FRD_visible(h, f)) h.FRD_retry = null;
}
function FRD_hold(f) {
  let p;
  return { secs: TUNE.coopRaise * TUNE.coopPull, ring: 0, bare: true, act: { name: 'PTY_raise' /* not words */, cancel: true, placed: true, quiet: true, clear: true },
    can: h => FRD_on() && FRD_visible(h, f) && !ED.L.leaving,
    tick(h, u, k, dt) {
      const a = h.act;
      if (!p) { p = a.FRD = FRD_pair(h, f, false, FRD_places(h, f, false)); h.slotQ = null; MOV.applied = true; }
      if (!FRD_play(p, k)) { h.HND_key = null; endAction(h); return; }
      a.rig = p.words[0]; a.face = h.facing;
      if (f.lies) { f.lies.FRD_back = null; f.lies.ice = false; f.lies.char = false; f.lies.lay = f.deadT; }
      f.rig.update(dt, f.rigState = p.words[1]); if (ED.net === 'client') FRD_pin(f);
      if (k >= .25 && !p.grip) { p.grip = true; const s = p.words[0]; if (s.handR) P.glints(s.handRX, s.handRY, s.handRZ * MOV_tall(game.view), 4, '#fff1a0', 8); sfxAt('hnd_grip', h, { vol: .55 }); }
      if (k >= .39 && !p.pull) { p.pull = true; sfxAt('hnd_heave', h, { vol: .55, pitch: 1.18 }); }
      if (Math.random() < dt * 14) P.glints(f.x, f.y, 4 + Math.random() * 8, 1, seatColor(f), 10);
    },
    stop(h) {   // (a blow or a release after the clasp: let the weight down onto the elbows)
      if (!p?.words || p.L !== ED.L || !f.dead || !f.lies || f.z) return;
      const d = Math.hypot(f.x - h.x, f.y - h.y);
      if (d >= PTY_REACH) h.FRD_retry = { f, lie: f.lies, span: Math.min(d, p.spot.span) + .1 };
      if (p.k > .3) f.lies.FRD_back = { from: p.k, t: 0, secs: .13 + p.k * .19 };
    },
    done(h) { if (ED.net !== 'client') PTY_raise(f, h, true); else if (f.lies) f.lies.FRD_wait = game.time + .5; } };
}

/* The book shuts on the catch, hinges back with it and fans open. The beast drops its long haunches behind one
 * planted claw. The one on the ground always has a second point of support until the hand takes its weight. */
def('moves', 'raise_friend', { word: 'raiseFriend', state: { raiseFriend: .36, pair: 'helpUp.face', pairU: .36 }, gives: 'none', rank: 13, ghost: { keys: ['footing'] }, rate: [20, 10], like: { pose: 'kneel' },
  codex(x) {
    const low = FRD_ease(x, 0, .24) - FRD_ease(x, .38, .7), back = FRD_ease(x, .39, .62) - FRD_ease(x, .63, .95), catchIt = FRD_ease(x, .12, .29) - FRD_ease(x, .74, .93);
    return { z: 20 - 7 * low + 1.6 * back, at: [2.2 * low - 3.6 * back, 0], tilt: [.9 * low - .38 * back, .14 * low], turn: -.22 * low,
      shut: .69 * catchIt - .37 * back, quick: 5, nod: .6 * low - .14 * back, L: [4 - 8 * low - 7 * back, 9 + 4 * back, 20 - 5 * low + 6 * back],
      R: [5 + 6 * low, 8 - 6 * catchIt, 20 - 12 * low], gripR: catchIt, palm: [.8, 0, -.6], quill: [-.2, .88, .3], halo: [1, 1.5, -.65 * low], leaves: [1 + 4 * back, 2, -3 * low] };
  },
  dan(x) {
    const low = FRD_ease(x, 0, .25) - FRD_ease(x, .4, .7), lean = FRD_ease(x, .31, .58) - FRD_ease(x, .63, .94), plant = FRD_ease(x, 0, .2) - FRD_ease(x, .75, .95);
    return { z: 13 - 6 * low - 1.4 * lean, at: [-3 * low - 4 * lean, -.9 * low], tilt: [.46 + .62 * low - .38 * lean, .1 * low], turn: -.23 * low,
      footL: [1 + 3 * plant, 5.5, 0], footR: [1 - 6 * plant, 6, 0], heel: 31 - 15 * low, knees: [1, .7, .35], jaw: .12 + .52 * lean, nod: .68 * low - .23 * lean,
      L: [5 - 8 * lean, 9 + lean * 2, 15 - 10 * low + 5 * lean, -8, 69], R: [7 + 4 * low, 8 - 6 * plant, 14 - 6 * low + 3 * lean, 12, 97], tail: [2 * low, -2.5 * lean, .5] };
  } });
def('moves', 'take_hand', { word: 'takeHand', state: { takeHand: .54, paired: 'helpUp.face', pairedU: .54 }, gives: 'none', rank: 13, ghost: { keys: ['footing'] }, rate: [10, 10], instead: ['down'], like: { pose: 'crouch' },
  codex(x) {
    const up = FRD_ease(x, .35, .76), floor = 1 - up, rise = FRD_ease(x, .51, .73) - FRD_ease(x, .74, 1), open = FRD_ease(x, .62, .82) - FRD_ease(x, .84, 1);
    return { z: 20 - 13.6 * floor + 2.2 * rise, at: [4.5 * floor, 0], quick: 5, tilt: [1.15 * floor - .2 * rise, -.13 * floor], shut: .54 * floor - .35 * open, wide: .25,
      L: [6 + 6 * floor, 8 + 3 * open, 20 - 18.4 * (1 - FRD_ease(x, .47, .8)) + 4 * open], R: [5 + 9 * floor, 8 - 6 * floor, 19 - 10 * floor],
      palm: [.55, -.42, -.75], quill: [.28, .84, .18], gripR: floor, mask: [.75 * floor, 0, -.4 * floor], halo: [open * 5, 1 + open * 4, -floor], leaves: [2 + open * 7, 1 + open * 7, -6 * floor + open * 4], shed: floor, dark: floor * .25, nod: -.38 * floor + .25 * open };
  },
  dan(x) {
    const up = FRD_ease(x, .38, .76), floor = 1 - up, brace = FRD_ease(x, .28, .5) - FRD_ease(x, .59, .82), rise = FRD_ease(x, .51, .74) - FRD_ease(x, .76, .98);
    return { z: 13 - 9 * floor + 1.2 * rise, at: [-.35 * floor - .7 * brace, -.5 * floor], tilt: [.45 + .94 * floor - .34 * brace, -.18 * brace], turn: -.19 * floor,
      footL: [1 - 14 * (1 - FRD_ease(x, .43, .73)), 5.5, .4 * floor + 1.5 * brace], footR: [1 - 15 * (1 - FRD_ease(x, .23, .49)) + 2 * brace, 5, .35 * floor], heel: 32 + 45 * floor, knees: [1, .9, .14],
      L: [6 + 3 * floor, 8, 14 - 12.5 * (1 - FRD_ease(x, .47, .75)), -6, 62], R: [6 + 9 * floor, 8 - 6 * floor, 14 - 6 * floor + 3 * brace, 6, 88], jaw: .12 + .44 * brace, tail: [1 + 4 * rise, -3 * brace, .46], nod: -.43 * floor + .31 * rise };
  } });

/* ---------- the high five ---------- */
/** One per pair and victory. A tap starts it. On a shared device a hold still lifts your friend for the throw.
 *  The other must have their hands free too. Somebody loaded with a lost delver sets them down first. */
const FRD_empty = h => ED.L?.DLV?.carrier !== h;
const FRD_done = (h, f) => ED.L.FRD.some(p => p.includes(h) && p.includes(f));
const FRD_here = h => !h.bot || HND_hand(h);
function FRD_offer(L0, again = false) {
  if (!FRD_on() || (L0.FRD && !again)) return; L0.FRD ||= [];
  for (const f of FRD_all()) {
    if (HND_of(L0).uses.some(u => u.of === f && u.id === 'FRD_five')) continue;
    const ok = (h, u) => L0 === ED.L && FRD_on() && FRD_here(h) && FRD_here(f) && FRD_empty(h) && FRD_empty(f) && !inFight(h) && !inFight(f) && !THR_else(h) && !THR_else(f) && !FRD_done(h, f)
      && THR_stands(f) && (!h.act || h.act.free || HND_blow(h) || useAt(h) === u) && FRD_all().includes(f);
    const lift = ED.net ? null : { beat: { secs: .17, rig: { stance: 'ready' } }, hold: { secs: .13, ring: 0, act: { cancel: true }, done: h => THR_friend(h, f) } };
    addUse(L0, { of: f, id: 'FRD_five' /* not words */, rank: -.5, r: 5, fight: true, text: () => TX('party.five', { name: seatName(f) }), verb: () => TX('party.verb.five'), can: ok, bot: () => false,
      press: (h, u) => FRD_five(h, f, u), ...lift });
  }
}
BUS.on('bossDown', () => { if (ED.L && FRD_on()) { ED.L.FRD = []; FRD_offer(ED.L, true); } }, 'global');
BUS.on('partyJoin', () => { if (ED.L?.FRD) FRD_offer(ED.L, true); }, 'global');
BUS.on('partyLeave', ({ h }) => { if (ED.L?.FRD) ED.L.FRD = ED.L.FRD.filter(p => !p.includes(h)); }, 'global');
function FRD_five(h, f, u) {
  const spot = FRD_places(h, f, true); if (!spot || !u.can(h, u)) return false;
  const p = FRD_pair(h, f, true, spot); MOV.applied = true;
  const join = (q, i) => {
    q.MAN = q.MAN_wish = null; q.slotQ = null;
    const act = startAction(q, { name: 'FRD_five' /* not words */, FRD: p, placed: true, clear: true, alpha: 1, cancel: true, quiet: true, frail: true, moveK: 0, rig: {}, face: q.facing, atUse: i ? null : u,
      update(dt) {
        if (p.over || f.act?.FRD !== p || h.act?.FRD !== p || !f.alive || f.dead) return false;
        if (p.step !== PTY.step) {
          p.step = PTY.step;
          if (!FRD_play(p, Math.min(1, p.k + dt / p.A.duration))) return false;
          if (ED.net === 'client') { f.rig.update(dt, f.rigState = p.words[1]); FRD_pin(f); }
          if (!p.met && p.A.beat === 'clap') {
            p.met = true; if (ED.net !== 'client') p.L.FRD.push([h, f]); const s = p.words[0];
            sfxAt('hnd_clap', h, { vol: 1 }); sfxAt('five', h, { vol: .5 });
            P.glints(s.handRX, s.handRY, s.handRZ * MOV_tall(game.view), 10, '#fff1a0', 14); P.ring(s.handRX, s.handRY, 3, 22, '#ffd460', .32);
            BUS.emit('friendsClap' /* not words */, { h, f });
          }
        }
        this.face = q.facing; this.rig = p.words[i]; this.free = p.k > .62; return p.k < 1;
      },
      end() { p.over = true; MOV_sheathe(q, this, false); if (!i && ED.net === 'client' && f.act?.FRD === p) endAction(f); }
    });
    MOV_sheathe(q, act, true);
  };
  join(h, 0); join(f, 1); return true;
}
/** Codex folds on the low beat, springs wide open above the clasp, and the leaves follow a beat behind.
 *  Dan draws the blade back to the wrist as the hocks uncoil. The tail is last to come down. */
def('moves', 'high_five', { word: 'palmHigh', state: { palmHigh: .46, pair: 'highFive', pairU: .55 }, gives: 'none', rank: 13, ghost: { keys: ['footing'] }, rate: [11, 9], like: { pose: 'cheer' },
  codex(x) {
    const wind = FRD_ease(x, .08, .27) - FRD_ease(x, .27, .4), jump = FRD_ease(x, .29, .44) - FRD_ease(x, .51, .74), land = FRD_ease(x, .57, .69) - FRD_ease(x, .69, .93), fan = FRD_ease(x, .36, .54) - FRD_ease(x, .6, .96);
    return { z: 20 - 8 * wind + 1.5 * jump - 4 * land, quick: 6, at: [-2 * wind, -2 * jump], mask: [0, 0, -2.6 * jump], tilt: [.32 * wind - .27 * jump + .47 * land, -.21 * jump], turn: -.41 * wind + .3 * jump, nod: .32 * wind - .47 * jump,
      R: [5 - 13 * wind + 4 * jump, 8 + 4 * wind - 6 * jump, 21 - 3 * wind + 14 * jump - 5 * land], L: [4 - 11 * jump, 8 + 6 * fan, 21 - 5 * wind + 8 * jump],
      gripR: 1 - jump, palm: [.1, -.7, .7], quill: [-.5, .6, .5], shut: .82 * wind - .53 * jump + .47 * land, wide: fan, halo: [4 * fan, 2 + 7 * fan, .38 * jump], leaves: [5 * fan, 2 + 7 * fan, 6 * fan] };
  },
  dan(x) {
    const wind = FRD_ease(x, .1, .27) - FRD_ease(x, .27, .41), spring = FRD_ease(x, .29, .46) - FRD_ease(x, .48, .67), tuck = FRD_ease(x, .33, .49) - FRD_ease(x, .5, .62), land = FRD_ease(x, .56, .69) - FRD_ease(x, .69, .93);
    return { z: 13 - 5 * wind + 5.5 * spring - 4.5 * land, at: [1.4 * spring - 2 * wind - 2 * land, -spring], tilt: [.48 + .35 * wind - .43 * spring + .53 * land, -.18 * spring], turn: .35 * wind - .26 * spring, jaw: .1 + .67 * spring,
      footL: [1 + 2 * tuck, 6, 2.4 * tuck], footR: [1 - 5 * tuck, 5, 4.6 * tuck], heel: 30 + 20 * tuck - 14 * land, knees: [1, 1, .3], nod: .3 * wind + .12 * spring + .34 * land,
      R: [6 - 12 * wind + 2 * spring, 8 + 3 * wind - 6 * spring, 14 + 5 * wind + 21 * spring - 4 * land, 13, 115], L: [6 - 13 * spring, 8 + 4 * spring, 14 - 4 * wind + 9 * spring, 1, 84],
      tail: [1 - 3 * wind + 5 * land, -4 * spring, .54] };
  } });

/* ---------- the other player's screen ---------- */
/** The hero of this copy predicts a press, the host alone revives. Keep the partner with the guest's hands while
 *  the host hears it and for the last beat, until the raise arrives. A spectator sees both by the host's records. */
function FRD_mine(q) {
  const h = netOwn(); return !!h && (h.act?.FRD?.f === q || !!(q.dead && q.lies?.FRD_wait > game.time));
}
/** A player's own avatar never takes a pose from a host frame. If the OTHER player's hands are doing the work,
 *  their frame carries both places and the one grip. Use its clock, even across dropped frames, not a second timer. */
function FRD_guest(me, dt) {
  if (!FRD_on()) return;
  for (const h of ED.heroes) {
    const s = h.rigState, u = h.act?.atUse; if (h === me || !u || u.of !== me || !s || !(s.palmHigh || s.raiseFriend)) continue;
    const five = !!s.palmHigh;
    if (five ? me.dead || (me.act && !me.act.FRD_reply) || heroDodges(me, 0) : !me.dead) continue;
    if (![s.peerX, s.peerY].every(Number.isFinite) || Math.hypot(s.peerX - h.x, s.peerY - h.y) > 36) continue;
    if (five && !me.act) {
      const a = startAction(me, { name: 'FRD_reply' /* not words */, FRD_reply: true, moveK: 0, placed: true, alpha: 1, quiet: true, cancel: true, frail: true, rig: {},
        update() { return h.act?.atUse === u && !!h.rigState?.palmHigh && FRD_all().includes(h); }, end() { MOV_sheathe(me, this, false); } });
      MOV_sheathe(me, a, true);
    }
    me.x = s.peerX; me.y = s.peerY; me.facing = netNum(s.peerF); me.vx = me.vy = me.z = 0;
    const pose = { x: me.x, y: me.y, z: 0, facing: me.facing, stow: true, expr: five || s.raiseFriend > .4 ? 'smile' : 'wince', paired: five ? 'highFive' : 'helpUp.face', pairedU: s.pairU || 0, palmHigh: s.palmHigh, takeHand: s.raiseFriend };
    if (s.handR) Object.assign(pose, { handR: s.handR, handRX: s.handRX, handRY: s.handRY, handRZ: s.handRZ });
    if (five) {
      me.act.rig = pose; me.act.face = me.facing; me.act.free = s.palmHigh > .62;
      if (!me.act.clapped && s.palmHigh >= .42) { me.act.clapped = true; RMB_feel(heroKeys(me), .29, .075); }
    }
    else if (me.lies) me.lies.ice = me.lies.char = false;
    me.rig.update(dt, me.rigState = pose); FRD_pin(me); break;
  }
}

/* ---------- in the picture ---------- */
/** A speck of light at the waiting hand and a spark where the hands meet. The invitation belongs only in the
 *  rescuer's own view. When the hands meet, everyone sees it. */
BUS.on('draw', ({ r }) => {
  if (!FRD_on()) return;
  const spark = (p, k, c) => {
    const [x, y, z] = p; if (!r.visible(x, y, z, 10, 10, 10)) return;
    const high = z * MOV_tall(r.view);
    r.queue(x, y, high, g => {
      const [u, v] = r.w(x, y, high), a = Math.round(u), b = Math.round(v), n = Math.max(1, Math.round(k * r.view.scale));
      px.line(g, a - n, b, a + n, b, c); px.line(g, a, b - n, a, b + n, c);
      px.dot(g, a, b, '#fffbe2');
    }, { emissive: true, bias: 4, gives: true });
  };
  for (const h of ED.heroes) {
    const s = h.rigState; if (!s || !(s.handR > .96) || !(s.raiseFriend || (s.palmHigh && s.pair))) continue;
    spark(h.rig.hand('R'), s.palmHigh ? 3.5 : 1.65, '#ffb439');
  }
  if (UI_bare() || UI.hideHud || UI.modal) return;
  const seen = new Set();
  for (const h of viewHeroes(r)) {
    if (!h || h.net || h.act?.atUse || !HND_hand(h)) continue;
    const u = useOf(h), f = u?.of; if (!f || seen.has(f)) continue; const pulse = game.reduceMotion ? .5 : .5 + .5 * Math.sin(game.time * 8);
    if (u.raise && f.rigState?.reaching > .5) { seen.add(f); spark(f.rig.hand('R'), 1.1 + pulse, '#ffbd60'); }
    if (u.id === 'FRD_five') {
      seen.add(h); seen.add(f); const x = (h.x + f.x) / 2, y = (h.y + f.y) / 2, z = Math.max(h.head, f.head) + 10;
      spark([x, y, z], 1.4 + pulse, '#ffcc60');
    }
  }
}, 'global');
