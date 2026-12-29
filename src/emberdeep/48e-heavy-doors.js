/* =============================================================================
 * TIMBER IN THE DEPTHS (B4c, hands). Two decisions on the use button, in a fight too.
 *   Upend. From either long side, at the barracks, on the throne room's carpet, on the approach to a camp. His hands and the top turn about the same far foot (section 34, upend). On edge it stops the
 *   low shots that actually cross its width, on either face. The last one splits it. Strike the wood to send it skidding broadside into the pack instead. Neither a sleeper nor the route to the stone moves to make room for it.
 *   Hold shut. In the hall at the mouth of the barracks, while the iron hangs open, pull the two leaves to and brace them with your back. The powder is on the inside. The sleepers wake and throw themselves against
 *   the door (section 34, holdShut and ram). Each blow throws his shoulders forward. Let go and out they come, one over the other. Hold until the flash and they take it instead. The fuse is spent either way.
 *   The grate (48d-gates.js) bars those same cells for the two leaves too. The lever and the quiet approach to the chest work as before. The ordinary autopilot needs none of it.
 *   L.BWD: the short list a hostile shot asks (10-combat.js). Each copy has the same list, the host alone moves the pack and counts the blows. Tests, films: timber. Private names BWD_; lines timber.*.
 * ============================================================================= */
const BWD_WOOD = ['#633718', '#e3ae67', '#ad6940', '#ffdf98'], BWD_HALF = 17;
const BWD_add = (L0, t) => { (L0.BWD || (L0.BWD = [])).push(t); return addThing(L0, t); };
/** distance in front, and to the right, in the frame of a table or a door */
const BWD_along = (t, x, y) => (x - t.x) * t.c + (y - t.y) * t.s, BWD_across = (t, x, y) => (y - t.y) * t.c - (x - t.x) * t.s;
const BWD_at = (t, a, b = 0) => [t.x + t.c * a - t.s * b, t.y + t.s * a + t.c * b];
/* Where a shot first reaches a standing plank, in fractions of this step. Clip to the thickness of the boards then to their ends.
 * Use the same two edges for both sides. A hero's own shots set the table sliding from anywhere on the face (eachThing in 10-combat). */
function BWD_clip(t, x, y, nx, ny, rad) {
  const d = BWD_along(t, x, y), e = BWD_along(t, nx, ny) - d, w = BWD_across(t, x, y), f = BWD_across(t, nx, ny) - w, R = rad + 1.3, W = t.half + rad;
  let a = 0, b = 1;
  if (Math.abs(e) > .0001) { const r = Math.sign(e) * R; a = Math.max(a, (-r - d) / e); b = Math.min(b, (r - d) / e); } else if (Math.abs(d) > R) return Infinity;
  if (Math.abs(f) > .0001) { const r = Math.sign(f) * W; a = Math.max(a, (-r - w) / f); b = Math.min(b, (r - w) / f); } else if (Math.abs(w) > W) return Infinity;
  return a <= b ? a : Infinity;
}
/** Meet the shot on its way, before the hero behind it. */
function BWD_stops(list, p, nx, ny) {
  const k = p.look.kind || 'bolt'; let best = null, near = 2;
  for (const t of list) {
    if (t.dead || !t.cover || p.z > t.top + p.r || (!t.gate && k !== 'bone' && k !== 'bolt')) continue;
    const a = BWD_clip(t, p.x, p.y, nx, ny, p.r); if (a < near) { near = a; best = t; }
  }
  if (!best) return false;
  const t = best; p.x = lerp(p.x, nx, near); p.y = lerp(p.y, ny, near); p.hitSet.add(t);
  TRS_quiet(() => { P.bits(p.x, p.y, p.z, 5, BWD_WOOD); P.sparks(p.x, p.y, p.z, 4, null, { color: p.look.color }); });
  sfxAt('hnd_plank', p, { pitch: .84 }); if (ED.net !== 'client' && !t.gate) {
    // One shaft stays in the last split, on the side it came from. A second shot shakes the first one loose.
    t.pin = k === 'bone' ? [Math.sign(BWD_along(t, p.x, p.y)) || 1, Math.round(clamp(BWD_across(t, p.x, p.y), -15, 15)), Math.round(clamp(p.z, 2, 13))] : null;
    t.wob = 1; if (++t.hits >= TUNE.tableShots) BWD_break(t);
  }
  return true;
}

/* ---------- a table thrown over ---------- */
function BWD_table(L0, x, y, a) {
  const t = BWD_add(L0, { kind: 'BWD_table' /* not words */, x, y, a, c: Math.cos(a), s: Math.sin(a), r: 8, half: BWD_HALF, solid: false, hittable: false, keep: true, top: 15, st: 0, tilt: 0, wob: 0, hits: 0, v: 0, t: 0,
    hitStep(x0, y0, x1, y1, r) { return BWD_clip(this, x0, y0, x1, y1, r) <= 1; },
    onHit(hit) { BWD_shove(this, hit); }, update(dt) { BWD_tick(this, dt); }, draw(r) { BWD_drawTable(r, this); } });
  addUse(L0, { thing: t, fight: true, text: () => TX('timber.tip'), verb: () => TX('timber.flip'),
    near(h, more) { const d = Math.abs(BWD_along(t, h.x, h.y)), b = Math.abs(BWD_across(t, h.x, h.y)); return d < 25 + more && b < t.half + more ? Math.max(0, d - 10, b - 7) : null; },
    can: h => !t.st && BWD_way(t, h) !== 0, press: h => BWD_tip(t, h) });
  return t;
}
/** all along the edge, and a free stand behind the table: no roll through a wall or out over a pit, not even where a gate has just shut */
function BWD_fits(L0, t, d) {
  for (const b of [0, -8, 8, -16, 16]) if (!botWalkable(L0, ...BWD_at(t, d, b))) return false; return true;
}
function BWD_way(t, h) {
  const d = BWD_along(t, h.x, h.y), sign = d < 0 ? 1 : -1, b = clamp(BWD_across(t, h.x, h.y), -10, 10), L0 = ED.L;
  if (!HNA_clear(h, t) || !botWalkable(L0, ...BWD_at(t, -sign * 15.2, b))) return 0;
  return BWD_fits(L0, t, sign * 9) && BWD_fits(L0, t, sign * 20) ? sign : 0;
}
/** A plain body for section 34 to move. It carries no Mover input or velocity into the game. Only the hero action owns his place, pose and end. */
const BWD_body = h => ({ x: h.x, y: h.y, z: 0, vx: 0, vy: 0, facing: h.facing, rig: h.rig, r: h.r, h: h.head });
function BWD_pose(h, a, b, A) {
  h.x = b.x; h.y = b.y; h.vx = h.vy = 0; h.drift = null; h.facing = a.face = b.facing;
  const s = TWL_words(A); delete s.actN; delete s.act; s.bare = true;
  s.stow = true; s.expr = s.strain > .45 ? 'angry' : null; a.rig = s; return s;
}
// Pick a foot up before taking it forward. Set it down before the other takes the weight.
function BWD_step(x, a, b) {
  const u = clamp((x - a) / (b - a), 0, 1); return [E.ease.inOut(clamp((u - .09) / .82, 0, 1)), u < 1 ? Math.sin(Math.PI * u) : 0];
}
/** The stand at the grip stays put when the table goes over. Count from it to each new foothold, however far this body goes. */
function BWD_feet(h, s, a, t) {
  if (!h.rig.J.footL) return;
  const k = a.k, from = a.stand || (a.stand = { x: h.x, y: h.y, c: t.c, s: t.s });
  if (h.character === 'dan') { s.bwdStep = BWD_along(from, h.x, h.y); return; }
  // The Wanderer already walks it (section 34). Bring his last two steps under him before he ducks so he can rise from there.
  if (k > .6) {
    const [u, v] = BWD_step(k, .72, .85);
    Object.assign(s, E.contact('footR', [...BWD_at(from, lerp(12, s.upendFar - .7, u), 2.2), 2.4 * v]));
  }
  if (k > .75) {
    const [u, v] = BWD_step(k, .85, .99);
    Object.assign(s, E.contact('footL', [...BWD_at(from, lerp(21, s.upendFar + 1.3, u), -2.2), 1.8 * v]));
  }
}
function BWD_tip(t, h) {
  const sign = BWD_way(t, h); if (!sign || t.st) return false;
  const L0 = ED.L, face = sign < 0 ? t.a + Math.PI : t.a, b = BWD_body(h), o = { x: t.x, y: t.y, z: 0, facing: face, wide: t.half * 2 }, A = new E.Action('upend', { body: b, other: o });
  if (A.done) return false; t.a = face; t.c = Math.cos(face); t.s = Math.sin(face); t.st = 1; t.by = h; t.t = 0; t.loose = null;
  const [x, y] = BWD_at(t, -15.2, clamp(BWD_across(t, h.x, h.y), -11, 11)), walk = BWD_turn(t, h, { x, y });
  const act = startAction(h, { name: 'BWD_tip' /* not words */, atUse: t.use, placed: true, cancel: true, moveK: 0, face: b.facing, rig: { stow: true }, k: 0,
    update(dt) {
      if (ED.L !== L0 || t.dead || t.st === 4 || t.st === 0 || (t.st === 1 && !BWD_fits(L0, t, 20))) return false;
      this.t += dt; E.settle(o, dt); const on = A.update(dt), s = BWD_pose(h, this, b, A), was = this.k; this.k = s.upend || 0;
      if (this.k) BWD_feet(h, s, this, t);
      if (walk && A.beat === 'set') walk(s, A.t / A.beats[0][1]);
      if (walk && h.rig instanceof E.Humanoid) { s.frame = true; s.rideX = s.rideY = 0; }   // (these are his steps, not a floor carrying him: section 11i)
      if (was < .12 && this.k >= .12) sfxAt('hnd_grip', h);
      if (was < .25 && this.k >= .25) { sfxAt('hnd_heave', h, { pitch: h.character === 'codex' ? 1.45 : h.character === 'dan' ? .68 : 1 }); TRS_quiet(() => P.dust(h.x, h.y, 0, 5)); }
      if (t.st === 1) { t.tilt = o.tilt || 0; if (o.fell || o.on) asWorld(() => BWD_down(t), t.use); }
      if (this.k > .88) this.free = true; return on;
    },
    end() { if (!A.done) A.cancel(); MOV_sheathe(h, this, false); if (t.st === 1) BWD_loose(t, ED.L === L0); }
  });
  MOV_sheathe(h, act, true); return true;
}
/** Its top is now its face, 18 ahead of where it stood. The feet have gone out behind it. */
function BWD_down(t) {
  [t.x, t.y] = BWD_at(t, 18); t.st = 2; t.cover = t.hittable = true; t.tilt = Math.PI / 2; t.t = 0; t.wob = .65;
  TRS_quiet(() => { for (const d of [-14, 0, 14]) P.dust(...BWD_at(t, 0, d), 0, 4, { speed: 40 }); });
  sfxAt('hnd_plank', t, { pitch: .66 }); shake(1.8); game.freeze(.036);
  if (ED.net !== 'client') { RST_noise(t.x, t.y, 126); handsEvent('crashed', { thing: t, into: 'floor', by: t.by, k: .38 }); }
}
function BWD_shove(t, hit) {
  if (t.st !== 2 || !hit) return; const h = heroOf(hit.src); if (!h || !GAT_reaches(hit, t)) return;
  // A lunge can be beyond the plank by its contact frame. Take the direction of the slash before the angle back to the wood reverses.
  const a = CONE && CONE[4] < Math.PI ? CONE[2] : Number.isFinite(hit.ang) ? hit.ang : angTo(h, t); t.by = h; t.st = 3; t.t = 0; t.met = new Set(); t.v = TUNE.tableSpeed * (Math.cos(a - t.a) >= 0 ? 1 : -1); t.hittable = false;
  sfxAt('hnd_slip', t, { pitch: .75 }); sfxAt('hnd_plank', t); shake(2); game.freeze(.035);
}
/** Keep its whole width on the floor. At the fastest setting no check is more than three units past the last one. */
function BWD_slide(t, dt) {
  const sign = Math.sign(t.v), a = sign < 0 ? t.a + Math.PI : t.a, dist = Math.abs(t.v) * Math.max(0, 1 - 2 * t.t + dt) * dt, L0 = ED.L;
  for (let x = dist; x > 0; x -= 3) {
    const d = sign * Math.min(3, x);
    if (!BWD_fits(L0, t, d + sign * 2)) return BWD_break(t);
    [t.x, t.y] = BWD_at(t, d);
    for (const m of ED.foes) {
      if (!aimable(m) || t.met.has(m) || m.z > t.top || Math.abs(BWD_along(t, m.x, m.y)) > m.r + 2 || Math.abs(BWD_across(t, m.x, m.y)) > t.half + m.r || !HNA_clear(t, m)) continue;
      const h = heroOf(t.by); if (!h) return BWD_break(t); t.met.add(m);
      if (TUNE.tableHit <= 0 || !dealDamage(m, heroHit(h, TUNE.tableHit, { tags: ['aoe', 'body'], kb: 165, extra: { ang: a, fells: true } }))) continue;
      handsEvent('crashed', { thing: t, into: 'foe', who: m, by: h, k: .62, ang: a }); sfxAt('hnd_body_body', m); shake(2.2); game.freeze(.04);
    }
  }
  if (t.t >= .5) BWD_break(t);
}
function BWD_break(t) {
  if (t.st === 4) return; t.st = 4; t.hittable = t.cover = false; t.met = null; t.t = 0; t.v = 0;
  TRS_quiet(() => { for (const d of [-12, 0, 12]) P.bits(...BWD_at(t, 0, d), 8, 8, BWD_WOOD); });
  sfxAt('hnd_burst_wood', t); shake(2); if (ED.net !== 'client') handsEvent('broke', { what: 'table', of: 'wood', by: t.by, thing: t });
}
/** Cut short on the way up. It goes on by its own weight, or settles back for the next press. */
function BWD_loose(t, here) {
  t.by = null;
  if (!here || t.tilt < .01) { t.tilt = t.st = 0; return; }
  t.loose = { tilt: t.tilt, to: t.tilt > .53 && BWD_fits(ED.L, t, 20) ? Math.PI / 2 : 0, time: 0 };
}
function BWD_tick(t, dt) {
  t.t += dt; t.wob = Math.max(0, t.wob - dt * 6);
  if (t.st === 1 && ED.net !== 'client' && t.by && (t.by.dead || !ED.heroes.includes(t.by) || useAt(t.by) !== t.use)) BWD_loose(t, true);
  if (t.loose && t.st === 1) {
    const o = t.loose, u = clamp((o.time += dt) / .18, 0, 1); t.tilt = lerp(o.tilt, o.to, u * u);
    if (u >= 1) { if (o.to && BWD_fits(ED.L, t, 20)) BWD_down(t); else t.st = t.tilt = 0; t.loose = null; }
  }
  if (t.st === 3) {
    if (ED.net !== 'client') BWD_slide(t, dt);
    if (Math.floor(t.t * 36) !== Math.floor((t.t - dt) * 36)) TRS_quiet(() => { for (const d of [-14, 14]) P.dust(...BWD_at(t, 0, d), 1, 2, { speed: 35 }); });
  }
}

/* ---------- the barracks: two oak leaves outside the iron, a powder snake along the lintel ---------- */
function BWD_door(L0, q) {
  const g = q.gate, [c, s] = g.out, t = BWD_add(L0, { kind: 'BWD_door' /* not words */, x: g.x + c * GAT.deep, y: g.y + s * GAT.deep, q, gate: g, a: g.face, c, s, r: 5, top: 27, half: g.half, solid: false, hittable: false, keep: true,
    st: 0, t: 0, k: 0, ajar: 0, hits: 0, ready: true, update(dt) { BWD_doorTick(this, dt); }, draw(r) { BWD_drawDoor(r, this); } });
  // The lever can still turn either way. Nobody can duck under the iron through a braced door, or shut the oak on whoever is already under it.
  g.barsBy = () => t.st === 1; g.dim = () => !!t.st && (t.st === 1 || t.t < .75);
  addUse(L0, { thing: t, fight: true, saysHold: true, text: () => TX('timber.shut'), verb: () => TX('timber.hold'),
    near(h, more) { const d = BWD_along(t, h.x, h.y), b = Math.abs(BWD_across(t, h.x, h.y)); return d > -1 - more && d < 19 + more && b < 12 + more ? Math.hypot(d - 8, b) : null; },
    can: h => t.st === 1 ? t.holder === h : t.st === 0 && g.to && !g.shut && !g.use?.who && g.z >= 22 && HNA_clear(h, t) && t.ready,
    hold: h => BWD_brace(L0, t, h) }); return t;
}
const BWD_DUG = [[5, 6, 0], [1, 5.5, 0]];   // Dan's claws. The Wanderer comes round to the two marks of holdShut.
/** Pivot on one heel as he pulls the leaves in, then set the second. Two quick steps too if he comes to the table from the end of his reach. */
function BWD_turn(t, h, to) {
  const r = h.rig, start = h.facing, dan = h.character === 'dan', brace = t.gate;
  if (!r.J.footL || (!brace && Math.hypot(to.x - h.x, to.y - h.y) < 2 && Math.abs(E.angDiff(start, t.a)) < .4)) return null;
  const stop = brace ? (dan ? BWD_DUG : [[2.64, 2.4], [1.2, 2.88]]) : dan ? [[.5, 4.4], [.5, 4.4]] : [[1.9, 3.12], [-2.4, 3.12]];
  const feet = stop.map(([d, w], i) => {
    const key = i ? 'footR' : 'footL', p = r.worldOffset(r.J[key]), side = i ? w : -w;
    return { key, x: h.x + p[0], y: h.y + p[1], z: p[2], dx: d * t.c - side * t.s, dy: d * t.s + side * t.c };
  });
  // With a foot already in the air, finish that step. Otherwise give the heel he pivots on the most room.
  const room = (f, other) => Math.hypot(to.x + f.dx - other.x, to.y + f.dy - other.y), [l, r0] = feet;
  const lead = Math.abs(l.z - r0.z) > .5 ? (l.z > r0.z ? l : r0) : room(l, r0) > room(r0, l) ? l : r0;
  return (s, u) => {
    s.facing = E.lerpAng(start, t.a, E.ease.inOut(u));
    if (dan) { s[brace ? 'holdShut' : 'upend'] = .001; s.bwdSet = u; }
    for (const f of feet) {
      const [k, v] = f === lead ? BWD_step(u, 0, .5) : BWD_step(u, .5, 1);
      const lift = !brace && !dan && f === lead ? 4.8 : 3;
      Object.assign(s, E.contact(f.key, [lerp(f.x, to.x + f.dx, k), lerp(f.y, to.y + f.dy, k), (1 - k) * f.z + lift * v]));
    }
  };
}
/** Reserve only this hold. The press belongs to whoever got there first, and his own roll, a fall or a lost connection still gives it up. */
function BWD_brace(L0, t, by) {
  const o = { x: t.x + t.c * 1.4, y: t.y + t.s * 1.4, z: 0, facing: t.a }; let A, b, x, y, turn;
  return { secs: TUNE.doorFuse * (HME_with(by, 4) ? 1 - TUNE.kittFuse / 100 : 1), tough: true, bare: true, act: { cancel: true, placed: true, fresh: true }, rig: { stow: true },
    tick(h, u, k, dt) {
      if (!A) {
        t.holder = h; t.cover = true; t.st = 1; t.t = 0; t.hits = 0;
        b = BWD_body(h); x = b.x; y = b.y; [b.x, b.y] = BWD_at(t, 9.6); b.facing = t.a; turn = BWD_turn(t, h, b);
        A = new E.Action('holdShut', { body: b, other: o }); sfxAt('hnd_grip', h);
        if (ED.net !== 'client') { GAT_bars(t.gate, L0, true); BWD_charge(t, h); }
      }
      const a = h.act; t.k = k; E.settle(o, dt);
      if (a.t >= .45 + t.hits * .39 && k < .96 && (ED.net === 'client' || t.q.foes.some(m => m.alive && m.act?.gate === t))) {
        if (E.ram(o, .53 + .15 * (t.hits % 3))) { t.hits++; BWD_bang(t); }
      }
      A.update(dt); t.ajar = o.ajar || 0; const face = h.facing, s = BWD_pose(h, a, b, A), u1 = E.ease.inOut(clamp(a.t / .17, 0, 1));
      h.x = lerp(x, b.x, u1); h.y = lerp(y, b.y, u1); h.facing = E.approachAng(face, t.a, dt * 22); s.bare = true;
      if (a.t > .08) s.holdShut = Math.max(.001, t.ajar); s.strain = clamp((s.strain || 0) + .15 * k, 0, 1);
      if (turn && (a.t < .17 || h.rig instanceof E.Humanoid)) turn(s, Math.min(1, a.t / .17));
    },
    done(h) { if (A) A.cancel(); BWD_finish(L0, t, h, true); },
    stop(h) { if (A) A.cancel(); BWD_finish(L0, t, h, false); }
  };
}
/** The first four in two ranks. They come from their own beds, through the clear aisle, and strike with both hands. The rest wake to the noise as usual. */
function BWD_charge(t, h) {
  const pack = t.q.foes.filter(m => m.alive && RMB_in(t.q, m) && ED.foes.includes(m) && !m.air && !m.fallT && (!m.act || m.act.rank < 2)).sort((p, q) => d2(p.x, p.y, t.x, t.y) - d2(q.x, q.y, t.x, t.y));
  if (!pack.length) return; const first = pack[0]; if (RST_still(first)) RST_wakes(first.RST.P, first, h); else RMB_rouse(first);
  for (const [i, m] of pack.slice(0, 4).entries()) {
    const b = BWD_across(t, m.x, m.y), j = i < 2 ? 0 : 1, firstSide = i & 1 ? BWD_across(t, pack[i - 1].x, pack[i - 1].y) : b;
    foeAct(m, { name: 'BWD_ram' /* not words */, gate: t, x: m.x, y: m.y, side: (firstSide < 0 ? -6 : 6) * (i & 1 ? -1 : 1), row: j, up: m.act && m.act.name === 'startles', wait: .15 * j });
  }
}
def('foeActs', 'BWD_ram' /* not words */, { rank: 2, noMind: true, noPush: true, placed: true,
  update(dt, m, a) {
    const t = a.gate; if (t.st !== 1) return false;
    const run = clamp((a.t - a.wait - .1) / .32, 0, 1), beat = clamp((a.t - .45 - (t.hits - 1) * .39) / .39, 0, 1), drive = Math.pow(Math.abs(beat * 2 - 1), 3), [x, y] = BWD_at(t, -15 - 11 * a.row + drive * 4 + t.ajar * 4, a.side);
    const u = Math.min(1, run * 1.42), [mx, my] = BWD_at(t, -24 - 5 * a.row, a.side), v = clamp((run - .7) / .3, 0, 1);
    m.x = lerp(lerp(a.x, mx, u), x, v); m.y = lerp(lerp(a.y, my, u), y, v); m.facing = E.approachAng(m.facing, t.a, dt * 16); a.u = a.up && run < .25 ? .3 * Math.min(1, a.t / .18) : .3 + .7 * drive;
    return true;
  },
  wear: { rig: (m, u) => u < .3 ? { getUp: Math.max(.001, u / .3), lie: 'back' } : { topple: Math.max(.01, (u - .3) / .7), stow: true, strain: .6, expr: 'angry' } }
});
/** If there is no one left at the door, the first two go down on their faces and the next two fall over them. They have their regular collisions all the way through the doorway. */
def('foeActs', 'BWD_spill' /* not words */, { rank: 2, noMind: true, noPush: true,
  update(dt, m, a) {
    const t = a.gate, d = BWD_along(t, m.x, m.y), [x, y] = BWD_at(t, d < -25 ? -22 : a.row ? 17 : 31, a.side * (d < 0 ? 1 : 1.45));
    const length = Math.hypot(x - m.x, y - m.y), speed = Math.min(148, length * 13) / (length || 1);
    m.vx = (x - m.x) * speed; m.vy = (y - m.y) * speed; m.facing = t.a;
    if (d > -6 || a.t > .55) a.fall = (a.fall || 0) + dt;
    a.u = Math.min(1, (a.fall || 0) / .68); return a.u < 1;
  },
  wear: { rig: (m, u) => u === 0 ? { run: 1, expr: 'shout' } : u < .62 ? { down: 1, lie: 'face', expr: 'wince' } : { getUp: (u - .62) / .38, lie: 'face' } }
});
function BWD_finish(L0, t, h, won) {
  if (t.st !== 1 || h !== t.holder) return; t.st = won ? 3 : 2; t.t = 0; t.holder = null; t.cover = false;
  if (ED.net !== 'client') {
    if (ED.L?.DLV === h) h = h.owner;   // (the keeper braced it for the one who lowered the keeper here)
    const g = t.gate; if (g.z >= GAT.man) GAT_bars(g, L0, false);
    for (const m of t.q.foes) {
      const a = m.act; if (!m.alive || !a || a.gate !== t || a.name !== 'BWD_ram') continue;
      endFoeAct(m); if (ED.L !== L0 || g.shut) { GAT_put(g, m, -1); continue; }
      if (!won) foeAct(m, { name: 'BWD_spill' /* not words */, gate: t, side: a.side, row: a.row });
    }
    if (ED.L !== L0) return;
    if (won) for (const m of ED.foes) {
      if (!aimable(m) || BWD_along(t, m.x, m.y) >= 0 || d2(t.x, t.y, m.x, m.y) > (46 + m.r) ** 2 || !HNA_clear(t, m)) continue;
      dealDamage(m, heroHit(h, TUNE.doorBlast, { el: 'fire', tags: ['aoe', 'blast'], kb: 195, extra: { ang: angTo(t, m), up: 86, fells: true } }));
    }
    handsEvent('opened', { what: 'door', how: won ? 'blast' : 'self', by: h, thing: t });
  }
  BWD_burst(t, won);
}
function BWD_bang(t) {
  const [x, y] = BWD_at(t, 2, t.hits % 2 ? -8 : 8);
  TRS_quiet(() => { P.bits(x, y, 22, 4, BWD_WOOD); P.dust(...BWD_at(t, 12), 0, 6, { speed: 40 }); });
  sfxAt('hnd_body_wall', t); sfxAt('hnd_plank', t, { pitch: .84 + t.hits * .04 }); shake(2.2); game.freeze(.03);
}
function BWD_burst(t, won) {
  TRS_quiet(() => { P.bits(t.x, t.y, 14, 17, BWD_WOOD); if (won) P.explosion(...BWD_at(t, -17), 6, 1.25); else P.dust(t.x, t.y, 0, 12, { speed: 55 }); });
  sfxAt(won ? 'hnd_fire' : 'hnd_burst_wood', t); shake(won ? 5 : 3); game.freeze(won ? .06 : .035);
}
function BWD_doorTick(t, dt) {
  t.t += dt; if (!t.st && ED.net !== 'client') t.ready = t.q.foes.some(m => m.alive && RMB_in(t.q, m));
  if (t.st !== 1) return; const h = t.holder;
  if (ED.net !== 'client' && (!h || !h.alive || h.dead || (ED.L?.DLV !== h && !(PTY.all || ED.heroes).includes(h)) || useAt(h) !== t.use)) { BWD_finish(ED.L, t, h, false); return; }
  if (t.t >= .14 && t.t - dt < .14) { sfxAt('hnd_lock', t); sfxAt('hnd_plank', t); }
  if (Math.floor(t.t * 25) !== Math.floor((t.t - dt) * 25)) TRS_quiet(() => P.sparks(...BWD_at(t, 2, (t.k * 2 - 1) * 14), 33.8 - 6 * t.k, 2, null, { color: '#ff9b3a' }));
}

/* ---------- oak, iron, the cups that go with it and the slow match ----------
 * South is the front of each. There are four planks with a dark line between them, two trestles and a runner between. The near edge rises first, its centre in the grip at z = 10.6. */
E.addAssets({ set: 'bwd', format: 1, shapes: {
  oak: { params: { a: 0, wear: 0 }, mats: { b: '#64361d', w: '#b16b35', l: '#ce8849', i: '#5d6270 metal', g: '#ecb653 metal', c: '#a33030 cloth' },
    make({ a, wear }) {
      const planks = [['box', 'b', [0, -7, 9.5], [34, 14, 1.2]]];
      for (let i = 0; i < 4; i++) planks.push(['box', i & 1 ? 'l' : 'w', [0, -12.25 + 3.5 * i, 10.5], [34, 3.2, 1.5]]);
      for (const side of [-1, 1]) {
        planks.push(['box', 'b', [side * 12, -7, 7.5], [3, 13, 2]], ['box', 'i', [side * 13, -7, 11.9], [2.2, 14.2, .55]]);
        for (const y of [-12.4, -1.6]) planks.push(['box', 'w', [side * 12, y, 0], [2.5, 2.6, 8]], ['box', 'i', [side * 12, y, .5], [2.9, 3, 1.8]], ['ball', 'g', [side * 13, y, 12.45], .72]);
      }
      planks.push(['box', 'b', [0, -7, 4.5], [25, 2, 1.8]], ['box', 'c', [0, -7, 12.01], [8, 14, .36]], ['box', 'g', [0, -7, 12.38], [3.2, 3.2, .45], { rot: 45 }]);
      for (let i = 0; i < wear; i++) planks.push(['box', 'b', [i % 2 ? -7 : 6, -11 + i * 2.4, 12.5], [1.3, 5.2, .6], { rot: i % 2 ? 35 : -48 }]);
      return [['group', [0, a === 90 ? -11 : 7, 0], [-a, 0, 0], planks]];
    } },
  cup: { mats: { g: '#e2ae52 metal', i: '#795635' }, parts: [['cyl', 'g', [0, 0, 0], 1.3, .8], ['cyl', 'g', [0, 0, .6], .54, 1.4], ['cyl', 'g', [0, 0, 1.8], 1.7, 2.1], ['cyl', 'i', [0, 0, 3.9], 1.1, .2]] },
  leaf: { mats: { b: '#593622', w: '#9f5c34', l: '#be7945', i: '#565560 metal', g: '#ffbe50 metal', r: '#c64025' }, parts: [
    ['box', 'b', [0, 0, .5], [15.5, 2.2, 25]], ...[-6, -2, 2, 6].map((d, i) => ['box', i & 1 ? 'w' : 'l', [d, .45, .6], [3.55, 2, 24.7]]),
    ...[3, 18, 23].flatMap(z => [['box', 'i', [0, .3, z], [16.1, 3.5, 1.9]], ['mirror', 'x', ['ball', 'g', [5.8, 2.1, z + 1], .9]]]),
    ['box', 'i', [0, 1.5, 9.6], [4.3, 1.1, 5.8]], ['ball', 'g', [0, 2.5, 13], 1.55], ['box', 'r', [0, -1.9, 7], [8, 2.8, 9]], ['box', 'g', [0, -2, 11], [8.4, 3.2, 1.6]]
  ] }
} });
function BWD_drawTable(r, t) {
  if (t.st === 4 || !r.visible(t.x, t.y, 0, 54, 42, 36)) return;
  const down = t.st >= 2, [x, y] = BWD_at(t, down ? -18 : 0), a = Math.round(t.tilt * 36 / Math.PI) * 5, wear = Math.min(4, Math.ceil(4 * t.hits / Math.max(1, TUNE.tableShots))), z = MOV_tall(r.view), j = Math.sin(t.wob * 16) * t.wob * 1.4;
  const [tx, ty] = a === 90 && !down ? BWD_at(t, 18) : [t.x, t.y], alpha = down && viewHeroes(r).some(h => h && r.view.order(h.x, h.y) <= r.view.order(tx, ty) && d2(h.x, h.y, tx, ty) < 22 ** 2) ? .6 : undefined;
  r.shape('bwd:oak', tx + t.c * j, ty + t.s * j, 0, { facing: t.a, params: { a, wear }, hides: false, alpha, bias: down ? -2 : 0 });
  if (t.pin) {
    const [side, b, high] = t.pin, [fx, fy] = BWD_at(t, side * 1.5 + j, b), [bx, by] = BWD_at(t, side * 13 + j, b + 3);
    r.queue(fx, fy, high, g => {
      const [ax, ay] = r.w(fx, fy, high * z), [dx, dy] = r.w(bx, by, (high + 5 - j) * z);
      px.line(g, ax, ay, dx, dy, '#26131a', 3); px.line(g, ax, ay, dx, dy, '#ffedc8'); px.disc(g, dx, dy, 1.6, '#eee6d0');
    }, { gives: true, bias: 1 });
  }
  if (!t.st) for (const k of [-1, 1]) HNA_spark(r, t.x + t.c * k * 7, t.y + t.s * k * 7, 12.6 * z, game.time + t.x + k, 1.7);
  if (!down || t.st === 2 && t.t < .44) for (const k of [-1, 1]) {   // (the slide has a clock of its own and must never throw the cups a second time)
    const u = t.st ? Math.max(0, t.tilt * .26 - .05) + (down ? t.t : 0) : 0, h = 12.3 + u * (66 - u * 128); if (h < 0) continue;
    const d = 1 + u * 47, b = k * (8 + u * 27); r.shape('bwd:cup', x + t.c * d - t.s * b, y + t.s * d + t.c * b, h * z, { facing: t.a, shadow: false });
  }
}
function BWD_drawDoor(r, t) {
  if (!r.visible(t.x, t.y, 0, 50, 44, 44)) return;
  const held = t.st === 1, shut = held ? E.ease.inOut(clamp(t.t / .16, 0, 1)) : t.st > 1 ? 1 - E.ease.outQuad(Math.min(1, t.t / .22)) : 0, a = lerp(2.94, .94 * t.ajar, shut), z = MOV_tall(r.view);
  for (const sign of [-1, 1]) {
    const [x, y] = BWD_at(t, 8 * Math.sin(a), sign * (t.half - 8 * Math.cos(a)));
    // From the side the two leaves, the attackers and the defender all project onto one line. Sort the wood on its hinges and keep the defender in front of it.
    const v = r.view, bias = v.order(t.x, t.y) - v.order(x, y) - 1;
    r.shape('bwd:leaf', x, y, 0, { facing: t.a + sign * a, hides: false, bias });
    if (!t.st) HNA_spark(r, x, y, 15 * z, game.time + sign, 1.8);
  }
  if (t.st > 1) { if (t.t < .72) L.add(...BWD_at(t, -6), 12, 80, 1 - t.t, { color: '#ffad78' }); return; }
  const k = t.k, [x, y] = BWD_at(t, 2, 28 * k - 14), h = (33.8 - 6 * k) * z;
  r.queue(t.x, t.y, h, g => {
    const p = r.w(x, y, h), q = r.w(...BWD_at(t, 2, 14), 27.8 * z), s = r.view.zoom || 1;
    px.line(g, ...p, ...q, '#301412', 3); px.line(g, ...p, ...q, held ? '#ffaf44' : '#cf763e');
    if (held) { px.glow(g, 1); r.glowDisc(g, p[0], p[1], s * 4, '#ff8e38', .38); px.disc(g, p[0], p[1], 1.3 * s, '#fff8c4'); px.glow(g, 0); }
  }, { gives: true, emissive: held ? 1 : .4, bias: 3 });
  if (held) L.add(...BWD_at(t, -22), 12, 72, .98, { color: '#ffad78' });
}

/* ---------- the other two bodies ---------- */
{
  const f = x => Math.sin(Math.PI * clamp((x - .16) / .46, 0, 1)), low = x => E.ease.inOut(clamp((x - .52) / .35, 0, 1));
  // While it is his, section 34 gives the actual point on the wood. Once it leaves him, both hands fly apart from there, then fold in under his chin.
  const out = (x, to) => {
    const w = E.ease.inOut(clamp((x - .52) / .16, 0, 1)), edge = [10.3, 4.6, 16.8, 67, 98];
    return to.map((v, i) => lerp(edge[i], v, w));
  };
  // Dan sets his leading claw, scrapes backwards under the load, then takes three strides after the wood. His hocks fold as he goes low.
  const claws = (x, ahead) => {
    const [set, lift] = BWD_step(x, .04, .24), [push, rise] = BWD_step(x, .31, .55), [l, up] = BWD_step(x, .55, .77), [r, last] = BWD_step(x, .77, .98);
    const slip = 1.6 * E.ease.inOut(clamp((x - .21) / .1, 0, 1));
    if (ahead === undefined) ahead = 6 * E.ease.inOut(clamp((x - .3) / .22, 0, 1)) + 19 * clamp((x - .52) / .42, 0, 1);   // (a pose without a table: section 34)
    return { footL: [.5 + 4 * set + 18.5 * l - ahead, 4.4 + .8 * set, 2 * lift + 3.6 * up], footR: [.5 - slip + 13 * push + 14.5 * r - ahead, 4.4 + .6 * slip, 3.3 * rise + 2.7 * last], heel: 37 + 12 * low(x) - 9 * rise,
      at: [-1.5 + 1.5 * f(x) - 2.6 * low(x), .55 * (lift + up - rise - last)] };
  };
  const pivot = (s, side, stand) => {
    const key = side < 0 ? 'footL' : 'footR'; if (!s[key]) return stand;
    const t = { x: s.x || 0, y: s.y || 0, c: Math.cos(s.facing || 0), s: Math.sin(s.facing || 0) }, x = s[key + 'X'] || 0, y = s[key + 'Y'] || 0;
    return [BWD_along(t, x, y), side * BWD_across(t, x, y), s[key + 'Z'] || 0];
  };
  def('moves', 'upend', { entry: 'upend', state: { upend: .42, strain: .5 }, rate: [18, 10], rank: 4, gives: 'none', like: { pose: 'crouch' }, instead: ['hold', 'pose', 'push', 'crouch'],
    codex(x, time, s, rig) { const high = f(x), d = low(x), left = STD_told(s, 'L', rig.o.size), right = STD_told(s, 'R', rig.o.size), throwUp = Math.sin(Math.PI * clamp((x - .4) / .34, 0, 1)), hand = out(x, [7 - 3 * d, 5 + 5 * throwUp, 10 + 10 * throwUp - 2 * d]);
      return { z: 12 + 6 * high - 3 * d, at: [2 - 4 * high + d, 0], tilt: [.6 - .85 * high + .22 * d, -.08 * high], nod: .28 - .6 * high, shut: .75 - .55 * high + .2 * d, wide: high, L: left || hand, R: right || hand, palm: [.1, 0, 1], gripL: 1 - throwUp, gripR: 1 - throwUp, quill: [0, 1, .5], leaves: [-3 + 7 * high, 4, 2], halo: [high * 2, 8 * high, -.2], quick: 4 }; },
    dan(x, time, s, rig) { const high = f(x), d = low(x), left = STD_told(s, 'L', rig.o.size), right = STD_told(s, 'R', rig.o.size), arc = Math.sin(Math.PI * clamp((x - .38) / .33, 0, 1)), hand = out(x, [7 - d * 2, 5 + 4 * arc, 10 + 8 * arc - 2 * d, 60 * arc - 18, 102 + 8 * d]);
      if (s.bwdSet) { const u = E.ease.inOut(s.bwdSet); return { z: 13 - 5.5 * u, at: [-1 - .5 * u, 0], tilt: [.5 + .38 * u, 0], footL: pivot(s, -1, [.5, 4.4, 0]), footR: pivot(s, 1, [.5, 4.4, 0]) }; }
      return { z: 7.5 + 3 * high - 1.6 * d, tilt: [.88 - .38 * high - .22 * d, .05 * high], nod: .18 - .32 * high - .21 * d, jaw: .25 + .7 * arc, L: left ? [...left, 18 + 50 * arc, 98] : hand, R: right ? [...right, 18 + 50 * arc, 98] : hand, ...claws(x, s.bwdStep), knees: [1, .45, .3], tail: [3 + 7 * high, 1, high], heave: high }; }
  });
  def('moves', 'holdShut', { entry: 'holdShut', state: { holdShut: .46, rammed: .55 }, rate: [16, 12], rank: 4, gives: 'none', like: { pose: 'block' }, instead: ['hold', 'pose', 'push', 'lean'],
    codex(x, t, s) { const j = +s.rammed || 0, d = Math.min(1, j + .65 * x);
      return { z: 14 + d * 4, at: [-4.5 + x * 6.5, 0], tilt: [-.3 + .86 * d, -.18 * j], nod: -.28 + d * .6, shut: .96 - .45 * j, wide: .5 * j, hands: [-7 + x * 6, 9 + 2 * j, 10 + 5 * d], palm: [-1, 0, .1], quill: [0, 1, .2], leaves: [-3 + 6 * j, 4 + 6 * d, 1], halo: [2 * j, 3 + 6 * d, .26 * d], quick: 5, dark: .8 * j }; },
    dan(x, t, s) { const j = +s.rammed || 0, d = Math.min(1, j + .65 * x), set = E.ease.inOut(s.bwdSet ?? 1), a = .94 * x;
      return { z: 13 - 4 * set + 3 * d, at: [-1 - 2.5 * set + 16 * Math.sin(a), 0], tilt: [.48 - .91 * set + .46 * j - .22 * x, .1 * j], nod: -.2 * set + .65 * j, hands: [2 - 9.5 * set + (8 - d) * Math.tan(a), 8 + d, 9 + d * 4, 38 - 40 * j, 95],
        footL: pivot(s, -1, BWD_DUG[0]), footR: pivot(s, 1, BWD_DUG[1]), heel: 18, jaw: .22 + .75 * j, tail: [5 + .55 * d, 0, .15, -1.58], heave: .8 }; }
  });
}

/* ---------- a camp, the far end of the barracks and the head of the carpet ---------- */
function BWD_camp(L0, fire) {
  for (const a of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) for (const d of [48, 60]) {
    const c = Math.cos(a), s = Math.sin(a), x = fire.x - c * d, y = fire.y - s * d, q = { x, y, c, s };
    if (!BWD_fits(L0, q, 0) || !BWD_fits(L0, q, 20) || !BWD_fits(L0, q, -17) || !L0.map.los(fire.x, fire.y, x, y) || !TRS_free(L0, x, y, 13)) continue;
    if (ED.foes.some(m => d2(m.x, m.y, x, y) < 23 ** 2)) continue;
    return BWD_table(L0, x, y, a);
  }
}
def('placers', 'timber', { dressed: true, last: true, place(L0) {
  if (PTY.vs || !L0.exit || L0.depth < 3) return;
  for (const q of L0.RMB?.rooms || []) {
    if (q.page === 'barracks') {
      if (TUNE.doorBlast && q.gate && q.foes?.length) BWD_door(L0, q);
      if (TUNE.tableShots) BWD_table(L0, ...RMB_at(q, -39, 40), q.side === 'W' ? Math.PI / 2 : 0);
    }
    if (TUNE.tableShots && q.page === 'throne') BWD_table(L0, ...RMB_at(q, 0, 15), q.side === 'W' ? Math.PI : -Math.PI / 2);
  }
  if (!TUNE.tableShots) return;
  const fires = new Set([...(L0.RST?.packs || []).map(p => p.fire).filter(Boolean), ...(L0.TRS?.fires || [])]); for (const f of fires) if (BWD_camp(L0, f)) break;
} });

/* ---------- a shared world ---------- */
netFile({
  local: { thing: ['BWD_table.wob'] },
  things: {
    BWD_table: { read: t => [t.st, netR1(t.x), netR1(t.y), Math.round(t.a * 2 / Math.PI), netR2(t.tilt), t.hits, ...(t.pin || [])], put(t, r) {
      const st = r[0]; if (t.st < 2 && st === 2) BWD_down(t); if (st === 4 && t.st !== 4) BWD_break(t);
      if (t.st !== st) t.t = 0; t.st = st; t.x = r[1]; t.y = r[2]; t.a = r[3] * Math.PI / 2; t.c = Math.cos(t.a); t.s = Math.sin(t.a); t.tilt = r[4]; if (r[5] !== t.hits) t.wob = 1; t.hits = r[5]; t.pin = r.length === 9 ? r.slice(6) : null; t.cover = st === 2 || st === 3; t.hittable = st === 2;
    }, step: BWD_tick },
    BWD_door: { read: t => [t.st, netR2(t.k), netR2(t.ajar), t.hits, t.ready ? 1 : 0], put(t, r) {
      if (r[0] !== t.st) { t.t = 0; if (r[0] > 1) BWD_burst(t, r[0] === 3); }
      t.st = r[0]; t.cover = t.st === 1; t.k = r[1]; t.ajar = r[2]; if (r[3] > t.hits) BWD_bang(t); t.hits = r[3]; t.ready = !!r[4];
    }, step: BWD_doorTick }
  }
});
window.__edTimber = { table: BWD_table, door: BWD_door, at: BWD_at, stops: BWD_stops };
