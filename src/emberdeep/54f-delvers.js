/* =============================================================================
 * BACK TO THE STONE   DLV_free(L0, id, h, p) takes over from a rescue at p (including its rig and how it lies).
 * One living person, L0.DLV. Never a monster, drop, follower or quest item. A tap of Use takes them up, another sets
 * them down. A second hero can take the next stretch. The first lift begins with the hand up or the embrace.
 *   DLV_carry(h): whose weight h bears. The hand, unlike the lift, is a layer over a run or a skill. The right can
 *   fight and the left never lets go. A fall, deep water, another's hold or stepping through a portal sets them down
 *   on the last bank. A town portal leaves the whole scene waiting. Only carrying them to a waking stone counts.
 *   On the floor one makes for cover, another fights or throws a stone, the keeper can hold the barracks. The first
 *   pack with a free pair of hands can take them. A blow frees them even on the way out. A party wipe, or a captor
 *   getting away, means looking deeper next time. 54e-lost owns the town's memory. Nobody here loses a life.
 *   The show's own hand takes over after the release. Nothing in a race, versus, a shared round or with moves off.
 *   54f-delver-bodies: the three grips, the steps and the view. Lines: escort.*. Tests and films: delvers.
 * ============================================================================= */
const DLV_carry = h => { const d = ED.L && ED.L.DLV; return d && d.carrier === h && h ? d : null; };
const DLV_far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const DLV_safe = (L0, x, y, r = 3) => botWalkable(L0, x, y) && !MOV_solidAt(L0, x, y, r);
const DLV_able = h => h && h.alive && !h.dead && ED.heroes.includes(h);
const DLV_turn = (d, who, dt) => { if (who && DLV_far(d, who) > 1) d.facing = E.approachAng(d.facing, angTo(d, who), dt * 8); };
const DLV_color = d => E.mix(d.person.color, '#fff8c2', .58);
const DLV_tag = d => ({ name: d.person.name });
/** First choice is the ground desired, then the nearest place on this bank. A bridge may go away under somebody already put down. */
function DLV_land(L0, d, at) {
  const map = L0.map;
  for (const b of [at, d.bank, d.owner, L0.start]) if (b) for (const n of [0, 6, 12, 18, 24, 32]) for (let i = 0; i < (n ? 12 : 1); i++) {
    const a = d.facing + i * Math.PI / 6, x = b.x + n * Math.cos(a), y = b.y + n * Math.sin(a);
    if (DLV_safe(L0, x, y, d.r) && (!n || map.solidAt(b.x, b.y) || map.los(b.x, b.y, x, y))) return { x, y };
  }
  return L0.start;
}
function DLV_free(L0, id, h, p) {
  if (L0 !== ED.L || L0.DLV || !L0.exit || !HME_ok() || !HME_cast[id]) return null;
  MOV.applied = true;
  const person = HME_cast[id], d = L0.DLV = { id, person, child: person.child, owner: h, rig: p.rig || HME_rig(id), facing: p.facing ?? angTo(p, h),
    x: p.x, y: p.y, z: 0, vx: 0, vy: 0, vz: 0, r: person.child ? 3 : 4, head: 26 * person.look.size, alive: true, phase: 'free', t: 0, first: true, lie: p.lie,
    carrier: null, hunter: null, blow: null, rest: 0, grace: TUNE.delverWait, stones: [] };
  const mouse = h && heroKeys(h)?.mouse;
  if (mouse) d.cursor = [mouse.cx, mouse.cy];
  Object.assign(d, DLV_land(L0, d, p)); d.bank = { x: d.x, y: d.y };
  addUse(L0, { thing: d, r: 17, rank: 1, fight: true, bot: () => false, first: h => d.carrier === h,
    can: h => DLV_able(h) && !d.gone && !L0.leaving && HME_ok() && !h.net && !heroDodges(h, 0) && h.z < 1 && statusSpeed(h) > 0 &&
      (!h.act || h.act.free || HND_blow(h)) && (d.carrier ? h === d.carrier && d.phase === 'walk' : d.phase === 'free' && !d.door && !d.drop && useHeld(d.use, h) && !DLV_gate(L0, d, h)),
    text: () => DLV_text(L0, d), verb: () => d.carrier ? d.child ? TX('escort.verb.wait') : TX('escort.verb.down') : d.child ? TX('escort.verb.lead') : TX('escort.verb.lift'),
    press: h => DLV_take(L0, d, h, !!d.carrier) });
  DLV_pose(d, 0, DLV_wait(d, h)); P.glints(d.x, d.y, d.head * .7, 7, DLV_color(d), 12);
  return d;
}
/** The rescuer is still facing the bars. Only a fresh aim at the gate or walking toward it asks to lift it again. */
function DLV_gate(L0, d, h) {
  const s = L0.RSC, g = d.first && s?.id === d.id && s.kind === 'cell' && s.fixture;
  if (!g?.use || useGap(g.use, h) === null || !useCan(g.use, h)) return false;
  const I = heroInput(h), mouse = I.mouse;
  if (I.aimSource === 'mouse' && mouse && d.cursor && Math.hypot(mouse.cx - d.cursor[0], mouse.cy - d.cursor[1]) > 4 && Math.hypot(h.tx - g.x, h.ty - g.y) < 8) return true;
  const [x, y] = I.aimSource === 'pad' && I.padAim ? game.view.screenDirToGround(...I.padAim) : MOV_stick(h), v = Math.hypot(x, y);
  if (v < .35) return false;
  const dot = t => ((t.x - h.x) * x + (t.y - h.y) * y) / ((DLV_far(h, t) || 1) * v);
  return dot(g) > .65 && dot(g) > dot(d) + .12;
}
function DLV_text(L0, d) {
  const p = DLV_tag(d);
  if (!d.carrier) return d.child ? TX('escort.lead', p) : TX('escort.lift', p);
  if (DLV_door(L0, d, d.carrier)) return TX('escort.door', p);
  return d.child ? TX('escort.wait', p) : TX('escort.down', p);
}
function DLV_thanks(d, h) {
  const x = (h.x + d.x) / 2, y = (h.y + d.y) / 2;
  P.add({ kind: 'text', text: '♥' /* not words */, x, y, z: Math.max(d.head, h.head) + 2, vz: 18, g: 4, color: '#ff8591', max: .76, scale: 1 });
  sfxAt('hnd_body_soft', d, { vol: .6, pitch: 1.35 }); P.glints(x, y, d.head * .88, 5, DLV_color(d), 14);
}
/** The bearer may be replaced or moved to another seat without his action's end being called. A person is never left in that hero's hands. */
function DLV_ground(L0, d, at) {
  const p = DLV_land(L0, d, at);
  d.drop = null;
  if (d.phase !== 'free' && d.rig.z > 1) {
    // Released by a shove, start where the shoulder was. Give the falling body room to land beside the bearer
    // where there is floor, and leave it on the last safe bank if the shove went over a lip.
    const safe = DLV_safe(L0, d.x, d.y, d.r) && DLV_far(d, p) < 17 && HOU_clear(d.x, d.y, p.x, p.y);
    d.drop = { x: safe ? d.x : p.x, y: safe ? d.y : p.y, z: DLV_mass(d.rig), t: 0 };
    if (safe) {
      const a = angTo(p, d), x = p.x + Math.cos(a) * 10, y = p.y + Math.sin(a) * 10;
      if (DLV_safe(L0, x, y, d.r) && HOU_clear(p.x, p.y, x, y)) { p.x = x; p.y = y; }
    }
  }
  d.x = (d.drop || p).x; d.y = (d.drop || p).y; d.bank = p; d.z = d.drop ? d.rig.z : 0; d.vx = d.vy = 0;
  d.phase = 'free'; d.t = 0; d.grace = TUNE.delverWait; d.carrier = d.use.by = d.blow = d.shelter = d.contact = null;
  d.use.rank = 0; d.use.who = null;
}
/** The head is below the waist on the shoulder. Drop the middle of the body under gravity while the legs unfold.
 * Putting the root at ground height in the first frame would put the whole head under the floor. */
const DLV_mass = r => (DLV_point(r, 'hipC')[2] + DLV_point(r, 'head')[2]) * .5;
function DLV_down(L0, d, dt) {
  const f = d.drop, u = DLV_ease((f.t += dt) / .2), x = lerp(f.x, d.bank.x, u), y = lerp(f.y, d.bank.y, u);
  if (DLV_safe(L0, x, y, d.r)) { d.x = x; d.y = y; }
  else if (!DLV_safe(L0, d.x, d.y, d.r)) Object.assign(d, DLV_land(L0, d, d.bank));
  DLV_pose(d, dt, { pose: 'kneel', hurt: true, expr: 'wince' });
  const lowest = Math.min(...['handL', 'handR', 'footL', 'footR'].map(k => DLV_point(d.rig, k)[2]));
  const fall = f.z - 260 * TUNE.gravity * f.t * f.t - DLV_mass(d.rig);
  d.z = Math.max(0, d.z + Math.max(-lowest, Math.min(0, fall)));
  if (d.z < .75 && u >= 1) {
    d.z = 0; d.drop = null; d.fallen = .22; d.rig.kick(-2); P.dust(d.x, d.y, 0, 5); sfxAt('hnd_body_soft', d);
  }
  d.rig.z = d.state.z = d.z;
}
function DLV_fall(L0, d) {
  const h = d.carrier;
  if (h && h.act?.delver === d) { endAction(h); return; }
  DLV_ground(L0, d, d.child && DLV_safe(L0, d.x, d.y) ? d : d.bank); d.fallen = .42; d.lie = null;
  if (!d.drop) { P.dust(d.x, d.y, 0, 4, { speed: 24 }); sfxAt('hnd_body_soft', d); }
}
/** A single press pays for both the greeting and the lift. Nobody is drawn across a room: if the nearer bank ends, the feet stop there. */
function DLV_take(L0, d, h, down) {
  if (!useCan(d.use, h) || !useHeld(d.use, h)) return false;
  if (d.hunter) endFoeAct(d.hunter, 'let');
  if (h.act) endAction(h);
  d.doorT = 0; d.toDoor = down && DLV_door(L0, d, h);   // ask the keeper only on a deliberate set down
  if (h.SHD_on) SHD_drops(h.SHD_on);
  if (h.HNA_l) { HNA_lets(h, h.HNA_l, null); h.HNA_dn = 0; }
  d.owner = d.carrier = d.use.by = h; d.use.rank = 1000; d.blow = d.shelter = d.contact = null; d.fallen = d.t = 0; d.soles = null; d.phase = down ? 'down' : 'lift'; h.dodgeQ = 0; h.slotQ = null;
  const body = { x: h.x, y: h.y, z: 0, vx: 0, vy: 0, facing: h.facing, rig: h.rig, r: h.r }, map = L0.map;
  let A, next = 0;
  const lift = () => new E.Action('pickUp', { body, other: d, lie: 'up', map, on: { take: () => sfxAt('hnd_grip', h), lift: () => sfxAt('hnd_heave', h, { vol: .7 }), recover: () => { P.dust(h.x, h.y, 0, 5); h.rig.kick(-2); } } });
  if (!down && d.first) {
    A = d.lie && d.lie !== 'up' ? new E.Action('helpUp', { body, other: d, lie: d.lie, map, on: { clasp: () => sfxAt('hnd_grip', h), pull: () => DLV_thanks(d, h) } }) :
      E.together(body, d, 'hug', { map, along: angTo(h, d), on: { hold: () => DLV_thanks(d, h) } });
    if (A) next = d.child ? 1 : 2;
  }
  if (!A && !d.child) A = down ? new E.Action('layDown', { body, other: d, onto: 'feet', map, on: { lower: () => sfxAt('hnd_kneel', h), leave: () => { P.dust(d.x, d.y, 0, 4); sfxAt('hnd_body_soft', d); } } }) : lift();
  const a = startAction(h, { name: 'DLV_lift' /* not words */, atUse: d.use, delver: d, cancel: false, quiet: true, placed: true, moveK: 0, clear: true, tall: true, rig: { bare: true, stow: true },
    update(dt) {
      this.t += dt; h.vx = h.vy = 0; h.drift = null;
      if (d.gone || d.carrier !== h || !HME_ok()) return false;
      if (A) {
        if (body.rig !== h.rig) { MOV_sheathe(h, this, false); body.rig = h.rig; MOV_sheathe(h, this, true); }
        const more = A.update(dt * (next ? A.name === 'hug' ? d.child ? 2.1 : 3.25 : 2 : down ? 1.7 : 1.75));
        const s = A.rigState(), other = A.otherState();
        if (DLV_safe(L0, body.x, body.y, h.r) && HOU_clear(h.x, h.y, body.x, body.y) && map.los(h.x, h.y, body.x, body.y)) { h.x = body.x; h.y = body.y; }
        this.face = h.facing = s.facing; this.z = s.z || 0; this.rig = Object.assign(s, { x: h.x, y: h.y, bare: true, stow: true });
        d.pose = other; d.u = A.u;
        if (more) return true;
        if (next === 2) { d.lie = null; next = 0; A = lift(); return true; }
      } else {
        const k = clamp(this.t / .21, 0, 1), f = down ? 1 - k : k;
        this.rig = { friendLead: f, stow: true, bare: true }; d.pose = { expr: 'smile' };
        if (k < 1) { d.join = f; return true; }
      }
      this.finished = true; return false;
    },
    end() {
      MOV_sheathe(h, this, false); if (A && !A.done) A.cancel(); d.pose = null; d.join = 0;
      if (d.carrier !== h) return;
      if (!this.finished) { d.toDoor = null; DLV_ground(L0, d, d.z < 3 ? d : h); return; }
      d.first = false; d.lie = null;
      if (down) { DLV_ground(L0, d, d); if (d.child) sfxAt('step', d, { vol: .5 }); }
      else { d.t = 0; d.phase = 'walk'; h.dodgeQ = 0; d.bank = DLV_land(L0, d, h); sfxAt('hnd_grip', h); }
    } });
  MOV_sheathe(h, a, true); return true;
}

/* ---------- The road. A quick shove or a throw from the free side, never a two-handed art or something that takes his feet off the ground. ---------- */
const DLV_other = h => h.act && !h.act.skill && h.act.name !== 'portal';
const DLV_one = S => S.kind === 'basic' || ['ember', 'cleave', 'uppercut', 'bladethrow', 'cx_seal', 'dan_frenzy'].includes(S.id);
function DLV_busy(h, d) {
  if (!(d.warn > 0) && HND_hand(h)) { d.warn = 1.4; heroNote(h, d.child ? TX('escort.hand', DLV_tag(d)) : TX('escort.full', DLV_tag(d)), DLV_color(d), 1.4); sfxAt('cancel', h, { vol: .32 }); }
}
/** A pack that has seen the party can change its mark to the one protecting the traveller. Never call a sleeper off its post. */
function DLV_mark(m, d) {
  const h = d.carrier;
  return h && m.ai?.aware && !m.dormant && !m.boss && !m.atk && !m.act && DLV_able(h) && DLV_far(m, h) < TUNE.delverRange && ED.L.map.los(m.x, m.y, h.x, h.y) ? h : null;
}
/** Where the last step took somebody, after a turn, shove or blow. Keep a safe bank in case the next step takes him into the water. */
function DLV_walk(L0, d, h, dt) {
  if (DLV_other(h) || h.dodgeT > 0 || h.z > 3 || MOV_deep(L0, h.x, h.y)) { DLV_fall(L0, d); return; }
  if (DLV_safe(L0, h.x, h.y, d.r)) d.bank = { x: h.x, y: h.y };
  const e = L0.exit;
  if (e.open && DLV_far(h, e) <= 13 && L0.map.los(h.x, h.y, e.x, e.y)) {
    if (HME_home(L0, d.id, h)) {
      d.phase = 'home'; d.use.dead = true; d.carrier = d.use.by = null; d.t = 0; d.from = [d.x, d.y, d.z]; d.blow = null;
      // The whole local party brought them here. Let everyone read the result, even
      // when a guest delivered them in the middle of the last pack's loot.
      const name = TX('escort.saved', DLV_tag(d));
      if (ED.net) heroNote(h, name, DLV_color(d), 3); else notify(name, DLV_color(d), 3);
      sfxAt('chime', e); P.ring(e.x, e.y, 2, 21, DLV_color(d), .45); P.glints(e.x, e.y, 16, 12, DLV_color(d), 20);
    }
    return;
  }
  if (d.child) DLV_lead(L0, d, h, dt);
  else {
    DLV_over(d, h, dt);
    const m = DLV_enemy(d, 22, f => Math.cos(angTo(h, f) - h.facing) < -.3);
    DLV_fight(d, h, m, dt, true);
  }
}
/** Paired blows. The approaching hand is chosen from the shoulders that are there now, even when the hero is in the middle of a cut. */
function DLV_enemy(d, range, when) {
  let best = null, near = range;
  for (const m of ED.foes) {
    if (!aimable(m) || m.dormant || !(m.ai?.aware || m.boss) || m.act?.noHit || RST_still(m) || m.fallT > 0 || m.air || m.z > 8) continue;
    const gap = DLV_far(m, d) - m.r;
    if (gap < near && (!when || when(m)) && ED.L.map.los(d.x, d.y, m.x, m.y)) { near = gap; best = m; }
  }
  return best;
}
function DLV_hit(d, h, m, p, thrown) {
  if (!DLV_able(h) || !aimable(m) || !TUNE.delverPunch || m.dormant) return;
  const hit = heroHit(h, TUNE.delverPunch, { tags: [thrown ? 'proj' : 'melee'], kb: thrown ? 30 : 72, extra: { ang: angTo(d, m), proc: true, leaves: 1, statusChance: 0 } });
  if (!dealDamage(m, hit)) return;
  P.impact(...p, 5, '#fff4c2'); P.sparks(...p, 5, hit.ang, { color: '#ffaf5b' }); sfxAt('hnd_body_soft', m, { pitch: 1.2 }); shake(1.1); game.freeze(.028);
}
function DLV_fight(d, h, m, dt, up) {
  if (!d.blow && m && d.rest <= 0 && TUNE.delverPunch > 0 && !d.child) {
    const far = DLV_far(d, m) - m.r > 13, canThrow = !up && ['cook', 'archer', 'lighter'].includes(d.person.role);
    if (far && !canThrow && !up) return;
    const gap = s => { const [x, y] = DLV_point(d.rig, s); return Math.hypot(x - m.x, y - m.y); };
    const throwIt = far && canThrow;
    d.blow = { m, t: 0, side: throwIt || gap('shR') < gap('shL') ? 'R' : 'L', toss: throwIt };
  }
  const b = d.blow; if (!b) return;
  b.t += dt; d.rest = TUNE.delverRest;
  if (b.toss) DLV_throw(d, h, b);
  else DLV_punch(d, h, b);
  if (b.t > (b.toss ? .84 : .47)) d.blow = null;
}
function DLV_punch(d, h, b) {
  const m = b.m, r = d.rig, V = E.V3, S = DLV_point(r, 'sh' + b.side), sign = b.side === 'L' ? -1 : 1;
  const wind = DLV_ease(b.t / .14), thrust = DLV_ease((b.t - .13) / .095), loose = DLV_ease((b.t - .24) / .22);
  const back = V.add(S, r.worldOffset([.6, 2 * sign, 2])), toward = [m.x, m.y, clamp(S[2], 2, foeTop(m) - 1)];
  const p = V.lerp(back, toward, thrust), pt = DLV_hand(r, b.side, p, wind * (1 - loose), [-1, sign, -.15]);
  if (b.t < .21 || b.hit) return; b.hit = true;
  if (Math.hypot(pt[0] - m.x, pt[1] - m.y) <= m.r + 2 && pt[2] <= foeTop(m) + 2 && ED.L.map.los(d.x, d.y, m.x, m.y)) DLV_hit(d, h, m, pt, false);
}
/** A chip of the ground, picked up, taken past the ear and released. Its arc ends where the throw went, even if its target moved. */
function DLV_throw(d, h, b) {
  const p = DLV_point(d.rig, 'handR');
  if (b.t < .57 || b.hit) return;
  b.hit = true; const m = b.m;
  d.stones.push({ p, x: p[0], y: p[1], z: p[2], tx: m.x, ty: m.y, tz: Math.min(foeTop(m) * .55, 14), t: 0, dur: Math.max(.08, DLV_far(d, m) / 210), h });
  sfxAt('hnd_whoosh', d, { vol: .45, pitch: 1.45 });
}
function DLV_stones(L0, d, dt) {
  for (let i = d.stones.length - 1; i >= 0; i--) {
    const q = d.stones[i], u = Math.min(1, (q.t += dt) / q.dur), x = lerp(q.p[0], q.tx, u), y = lerp(q.p[1], q.ty, u), z = lerp(q.p[2], q.tz, u) + 24 * u * (1 - u);
    const stops = !L0.map.los(q.x, q.y, x, y) || MOV_solidAt(L0, x, y, 1);
    const m = !stops && ED.foes.find(m => aimable(m) && !m.dormant && !m.act?.noHit && d2(m.x, m.y, x, y) < (m.r + 1) ** 2 && z <= foeTop(m) + 1);
    q.x = x; q.y = y; q.z = z;
    if (m) DLV_hit(d, q.h, m, [x, y, z], true);
    if (m || stops || u >= 1) { d.stones.splice(i, 1); P.bits(x, y, z, 3, ['#bfad84', '#76645e']); }
  }
}

/* ---------- On the floor. A few steps to cover, never a long march to the stone by themselves. ---------- */
function DLV_door(L0, d, p) {
  if (d.person.role !== 'keeper' || !L0.BWD || d.first) return null;
  return L0.BWD.find(t => t.gate && !t.st && !t.use.who && DLV_far(t, p) < 29 && BWD_along(t, p.x, p.y) > 0 && t.use.can(d)) || null;
}
function DLV_shut(L0, d, dt) {
  const t = d.door || d.toDoor; d.toDoor = null;
  if (!t || !d.door && (t.st || t.use.who || !t.use.can(d) || DLV_far(t, d) > 40)) return false;
  if (!d.door) {
    const [x, y] = BWD_at(t, 9.6), gap = Math.hypot(x - d.x, y - d.y);
    if (gap > 9) {
      if ((d.doorT += dt) > .6 || !L0.map.los(d.x, d.y, x, y)) return false;
      d.toDoor = t; d.vx = (x - d.x) * 62 / gap; d.vy = (y - d.y) * 62 / gap; d.x += d.vx * dt; d.y += d.vy * dt;
      collideUnit(d); DLV_turn(d, t, dt); DLV_pose(d, dt, { gait: true, expr: 'angry' }); return true;
    }
    d.door = t; d.blow = d.shelter = null; d.brace = BWD_brace(L0, t); d.act = { t: 0, atUse: t.use }; d.lie = null;
    if (d.hunter) endFoeAct(d.hunter, 'let');
  }
  const a = d.act; a.t += dt;
  d.brace.tick(d, t.use, Math.min(1, a.t / d.brace.secs), dt); DLV_pose(d, dt, a.rig);
  if (a.t >= d.brace.secs || t.holder !== d) DLV_release(d, true);
  return true;
}
function DLV_release(d, won) {
  if (!d.door) return;
  if (won) d.brace.done(d); else d.brace.stop(d);
  d.door = d.brace = d.act = null; d.grace = TUNE.delverWait;
}
/** Look for the safe side of the nearest pillar or an overturned table, within one short dash of the spot where put down. */
function DLV_hide(L0, d, foe) {
  let near = 39, cover = null;
  for (const t of L0.things) {
    if (t.dead || (!t.solid && !t.cover) || t.r < 4 || DLV_far(t, d) > 39) continue;
    const a = angTo(foe, t), r = t.r + d.r + 1.5;
    for (const da of [0, .8, -.8, 1.36, -1.36]) {
      const x = t.x + Math.cos(a + da) * r, y = t.y + Math.sin(a + da) * r, gap = Math.hypot(x - d.x, y - d.y);
      if (gap > near || !DLV_safe(L0, x, y, d.r) || !L0.map.los(d.x, d.y, x, y)) continue;
      cover = { x, y }; near = gap; break;
    }
  }
  return cover;
}
function DLV_floor(L0, d, dt) {
  if (!d.lost && DLV_shut(L0, d, dt)) return;
  if (!botWalkable(L0, d.x, d.y)) DLV_ground(L0, d, d);
  const h = DLV_able(d.owner) ? d.owner : nearestHero(d.x, d.y), m = DLV_enemy(d, HND_K.fight);
  if (h) d.owner = h;
  const hides = d.child || d.person.role === 'cartographer', cower = hides && m;
  if (!d.first && cower && !d.shelter) d.shelter = DLV_hide(L0, d, m) || { x: d.x, y: d.y };
  const q = d.shelter; d.vx = d.vy = 0;
  if (q && DLV_far(d, q) > 1) {
    const x = d.x, y = d.y, k = Math.min(DLV_far(d, q), 42 * dt) / DLV_far(d, q); d.x += (q.x - x) * k; d.y += (q.y - y) * k; collideUnit(d);
    if (!botWalkable(L0, d.x, d.y)) { d.x = x; d.y = y; }
    d.vx = (d.x - x) / dt; d.vy = (d.y - y) / dt;
    if (Math.hypot(d.vx, d.vy) < 4) { q.x = d.x; q.y = d.y; }
    DLV_turn(d, q, dt);
  } else DLV_turn(d, d.first ? h : m || h, dt);
  DLV_pose(d, dt, DLV_wait(d, d.first ? h : m || h, !!cower));
  if (!hides && !d.first && h && !d.fallen && !d.lost) DLV_fight(d, h, m, dt, false);
  DLV_hunt(d);
}

/* ---------- One pair of hands from the pack. During the reach you can still snatch the traveller up. Once taken, a blow frees them. ---------- */
function DLV_hunt(d, last = false) {
  if (d.hunter || d.grace > 0 || !TUNE.delverRange || d.door || d.lost) return;
  const m = DLV_enemy(d, TUNE.delverRange, m => m.rig instanceof E.Humanoid && !m.boss && !m.act && (last || !m.atk) && !m.sp && !m.st?.stun && !m.st?.freeze && !m.st?.fear && !(m.stunT > 0) && !(m.kbT > 0));
  if (!m || !foeAct(m, { name: 'DLV_snatch' /* not words */, d, mode: 'chase', close: 0 })) return;
  d.hunter = m; P.text(m.x, m.y, foeTop(m) + 5, '!', '#ff8754', { bounce: true });
}
function DLV_away(m, a, d, dt) {
  const L0 = ED.L;
  if (!d || d !== L0.DLV || d.hunter !== m || d.gone || d.carrier || d.door || m.st.fear || !TUNE.delverRange) return false;
  if (a.mode === 'run') {
    const h = nearestHero(m.x, m.y) || d.owner;
    const f = h ? angTo(h, m) : m.facing;
    if (!a.way || (a.look -= dt) <= 0) {
      a.look = .24;
      for (const off of [0, .7, -.7, 1.4, -1.4, 2.1, -2.1, Math.PI]) {
        const x = Math.cos(f + off), y = Math.sin(f + off);
        if ([9, 17].every(n => DLV_safe(L0, m.x + n * x, m.y + n * y, m.r))) { a.way = [x, y]; break; }
      }
    }
    if (a.way) { AI.move(m, a.way, dt); AI.face(m, Math.atan2(a.way[1], a.way[0]), dt, 7); }
    a.close += dt;
    if (a.close >= TUNE.delverFlee) { DLV_lost(L0, d); d.gone = true; return false; }
    return true;
  }
  if (a.mode === 'lift') {
    const more = a.A.update(dt * 1.48); if (DLV_safe(L0, a.b.x, a.b.y, m.r)) { m.x = a.b.x; m.y = a.b.y; }
    const s = a.A.rigState(); m.facing = s.facing; a.pose = s; delete s.x; delete s.y; delete s.z;
    d.pose = a.A.otherState(); m.vx = m.vy = 0;
    if (!more) { a.mode = 'run'; a.close = 0; a.pose = d.pose = null; d.phase = 'taken'; }
    return true;
  }
  const gap = DLV_far(m, d);
  if (gap > TUNE.delverRange + 16 || !L0.map.los(m.x, m.y, d.x, d.y) || a.t > 5) return false;
  AI.face(m, angTo(m, d), dt, 8);
  if (gap > m.r + 8) { AI.move(m, [(d.x - m.x) / gap, (d.y - m.y) / gap], dt); a.close = 0; return true; }
  AI.move(m, [0, 0], dt); a.close += dt;
  if (a.close < .62) return true;
  d.phase = 'taken'; d.blow = null; d.vx = d.vy = 0; a.mode = 'lift'; a.b = BWD_body(m);
  // The first step of the lift belongs to the next tick. Stay on the floor until then. An early shoulder pose
  // would still be folded over when the lift puts both feet at ground level.
  d.pose = d.state;
  a.A = new E.Action('pickUp', { body: a.b, other: d, map: L0.map, lie: d.lie || 'up', on: { lift: () => sfxAt('hnd_heave', m, { pitch: .75 }) } });
  if (!d.lost) for (const h of standing()) heroNote(h, TX('escort.stop'), '#ffac70', 1.6);
  return true;
}
def('foeActs', 'DLV_snatch' /* not words */, { rank: 2, noMind: true,
  update: (dt, m, a) => DLV_away(m, a, a.d, dt),
  wear: { rig: (m, u, a) => a.pose || (a.mode === 'run' ? { carryShoulder: -1, stow: true } : { stow: true, expr: 'angry', reach: a.close > .16, crouch: a.close > .34 ? .7 : 0 }) },
  struck(hit, m) { endFoeAct(m, 'hit'); },
  end(why, m, a) {
    const d = a.d; if (!d || d.hunter !== m) return;
    d.hunter = null; if (d.gone) return;
    if (a.A && !a.A.done) a.A.cancel();
    d.grace = TUNE.delverWait;
    if (d.phase === 'taken') {
      d.pose = null; d.first = false; d.lie = null; d.fallen = .48;
      DLV_ground(ED.L, d, d.z > 1 ? m : d);
      if (!d.drop) { P.dust(d.x, d.y, 0, 5); sfxAt('hnd_body_soft', d); }
    }
  }
});
function DLV_lost(L0, d) {
  if (d.lost || !HME_lost(L0, d.id, d.owner)) return;
  d.use.dead = d.lost = true; P.glints(d.x, d.y, 13, 7, DLV_color(d), 14); sfxAt('hnd_slip', d);
  for (const h of ED.heroes) heroNote(h, TX('escort.lost', DLV_tag(d)), '#ffbc8a', 2.8);
}
function DLV_wipe(L0, d) {
  if (!d.lost) { DLV_release(d, false); d.grace = 0; DLV_hunt(d, true); DLV_lost(L0, d); }
}
function DLV_step(L0, d, dt) {
  if (!(dt > 0) || d.gone || !HME_ok()) return;
  d.t += dt; d.grace = Math.max(0, d.grace - dt); d.rest = Math.max(0, d.rest - dt); d.fallen = Math.max(0, (d.fallen || 0) - dt); d.warn = Math.max(0, (d.warn || 0) - dt);
  // A newly opened grate is usable again. Let the traveller speak first during their thanks.
  if (d.first && !d.carrier && d.t >= RMB_CAP.says) d.use.rank = 0;
  DLV_stones(L0, d, dt);
  if (d.phase === 'home') {
    const e = L0.exit, k = DLV_ease(d.t / .55);
    d.x = lerp(d.from[0], e.x, k); d.y = lerp(d.from[1], e.y, k); d.z = lerp(d.from[2], 4, k) + (d.child ? 8 : 4) * Math.sin(k * Math.PI);
    DLV_turn(d, e, dt); DLV_pose(d, dt, k < .11 && !d.child ? { borne: 'shoulder', borneZ: d.z, down: 1 } : { air: k < .58, pose: k >= .46 ? 'cheer' : null, expr: 'smile' });
    if (k >= 1) { d.gone = true; P.glints(e.x, e.y, 5, 9, DLV_color(d), 16); } return;
  }
  if (d.carrier && (!DLV_able(d.carrier) || (d.phase !== 'walk' && d.carrier.act?.delver !== d) || !HND_plays(d.carrier))) DLV_fall(L0, d);
  if (d.hunter && (!d.hunter.alive || d.hunter.act?.d !== d || !ED.foes.includes(d.hunter))) { d.hunter = null; DLV_ground(L0, d, d); }
  if (!standing().length) DLV_wipe(L0, d);
  if (d.phase === 'walk') DLV_walk(L0, d, d.carrier, dt);
  else if (d.drop) DLV_down(L0, d, dt);
  else if (d.phase === 'free') DLV_floor(L0, d, dt);
  else if (d.pose) {
    if (d.carrier) DLV_fit(d, d.carrier);
    DLV_pose(d, dt, d.pose);
    if (d.carrier) DLV_join(d, d.carrier);
  } else if (d.phase === 'taken' && d.hunter?.act?.mode === 'run') DLV_over(d, d.hunter, dt);
  if (d.carrier && !d.carrier.st.freeze) DLV_feet(d, d.carrier.rig, dt);
}
BUS.on('felled', ({ h, m }) => {
  const d = !m && h && DLV_carry(h); if (d) DLV_fall(ED.L, d);
}, 'global');
BUS.on('heroDie', ({ h }) => {
  const L0 = ED.L, d = L0?.DLV; if (!d || d.gone || d.phase === 'home' || !HME_ok()) return;
  if (d.carrier === h) DLV_fall(L0, d);
  if (PTY_lastDown(h)) DLV_wipe(L0, d);
}, 'global');
BUS.on('step', ({ L: L0, dt }) => { if (L0?.DLV) DLV_step(L0, L0.DLV, dt); }, 'global');
BUS.on('levelEnd', ({ L: L0 }) => {
  const d = L0?.DLV; if (!d || d.gone) return;
  DLV_release(d, false); if (d.carrier) DLV_fall(L0, d);
  if (ED.savedLevel?.L === L0) d.grace = Math.max(TUNE.delverWait, 2);
}, 'global');

/* ---------- The show walks the same ground. Give the next press to a stone or a stranded traveller, the other hand to the nearest threat. ---------- */
def('shows', 'escort', { step(h, I, B, dt) {
  const L0 = ED.L, d = L0.DLV;
  if (!d || d.gone || d.lost || d.phase === 'home' || d.owner !== h || !HME_ok() || !B.show) return false;
  if (d.carrier === h && d.phase !== 'walk') { I.worldMove = [0, 0]; return true; }
  if (!d.carrier && useOf(h) === d.use && useCan(d.use, h)) { I.press('interact'); I.worldMove = [0, 0]; I.aimAt = [d.x, d.y]; return true; }
  const target = d.hunter || nearestEnemy('hero', h.x, h.y, 38), fight = target && !target.dormant && L0.map.los(h.x, h.y, target.x, target.y);
  const goal = !d.carrier ? d : L0.exit.open || !ED.boss?.alive ? L0.exit : ED.boss;
  if (!goal || (h.act && !h.act.skill)) return false;
  const v = B.escort?.level === L0 ? B.escort : (B.escort = { level: L0, path: new E.FlowField(HOU_floor(L0)), stuck: 0, x: h.x, y: h.y });
  const gap = DLV_far(h, goal), at = Math.floor(goal.y / T16) * L0.map.w + Math.floor(goal.x / T16);
  if (v.at !== at || v.version !== L0.map.version) { v.path.update(goal.x, goal.y); v.at = at; v.version = L0.map.version; }
  if (DLV_far(v, h) > 6) { v.stuck = 0; v.x = h.x; v.y = h.y; } else v.stuck += dt;
  const a = angTo(h, goal), move = gap < 28 && HOU_clear(h.x, h.y, goal.x, goal.y) ? [Math.cos(a), Math.sin(a)] : v.path.dir(h.x, h.y, goal.x, goal.y);
  if (v.stuck > .6) {
    const w = Math.atan2(move[1], move[0]) + (v.stuck < 1.3 ? 1 : -1) * 1.45;
    move[0] = Math.cos(w); move[1] = Math.sin(w);
    if (v.stuck > 2) v.stuck = 0;
  }
  I.worldMove = gap < 5 ? [0, 0] : move;
  I.aimAt = fight ? [target.x, target.y] : [h.x + move[0] * 15, h.y + move[1] * 15];
  if (fight) {
    const i = h.slots.findIndex(id => id && REG.skills[id]?.kind === 'basic');
    if (i >= 0) I._d[SLOT_ACTS[i]] = true;
  }
  return true;
} });
window.__edDelvers = { free: DLV_free, carrying: DLV_carry, hand: DLV_point, one: DLV_one };
