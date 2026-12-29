/* =============================================================================
 * TWO UNIQUES, powers worn in the hands. Their stats follow the other uniques (41-loot.js); only the wearer can set one going (hasPower, 40-loot-core.js).
 *
 * HOMEWARD. Heave a foe (23b-throw.js): it kicks up once off open ground and comes back, for one more throw. Hold use to aim, or let the catch run straight into that throw.
 *   A shield taken from a Bulwark (31a-taken-shield.js) comes back in a curve, its marks still on it. RTN_away remembers the hand at release; RTN_step follows its own flight
 *   clock, using the outward throw's set of things it met. A wall catches it; a roll or another use of the hands forfeits the catch. Only a heave: ice still shatters, a keg
 *   goes off, an eye rolls on from the second throw, a friend comes down where he asked. A thing in the air never sets out a second copy of itself.
 *
 * BLOODKNOT. Stab a boss from its back to start a bleed (knotBleed of the blow's status power). A wound already there, even one a friend gave it, keeps its time and its owner.
 *   While it bleeds, your grip on this boss holds exactly where it was. The engine wears it in a buck (E.Ride, section 31), the game in a lash, a collision, a bolt or the ice
 *   (34a-holds.js). Leave that movement, the damage and what actually ends the ride alone. A knot winds over the wrist and through the grip marks while it holds.
 * ============================================================================= */

def('powers', 'bloodknot', { hands: true, name: TX('item.power.bloodknot.name'), noun: true, slots: [], desc: TX('item.power.bloodknot.desc'),
  install() { BUS.on('hit', RTN_wound, 'global'); } });
def('uniques', 'bloodknot', { hands: true, name: TX('item.unique.bloodknot.name'), base: 'amulet', power: 'bloodknot', minIlvl: 5, gem: '#ec3558',
  stats: [['life', 20], ['incMelee', 25], ['statusDmg', 30]], flavor: TX('item.unique.bloodknot.flavor') });

/* ---------- the rider's knot ---------- */
function RTN_wound({ tgt: m, src, hit, dmg }) {
  if (!m?.boss || !(m.hp > 0) || m.st.bleed || m.act?.name !== 'ridden' || !(dmg > 0 && hit.statusPower > 0 && TUNE.knotBleed > 0)) return;
  const p = m.act.pair;
  if (!p || !p.his || p.far || p.h !== src || !hit.tags?.includes('ride' /* not words */) || !hit.tags.includes('melee') || isProcHit(hit) || !hasPower(src, 'bloodknot')) return;
  applyStatus(m, 'bleed', hit.statusPower * TUNE.knotBleed, src);
}
/** A bleeding Brute is still a Brute. The rider's own copy spends the grip. The host alone makes the wound
 * (RTN_wound), and a client's copy of that wound has time but no damage power (netStPut). */
function RTN_bound(p) {
  const h = p.h;
  return p.m.boss && p.m.st.bleed?.t > 0 && p.his && p.its && !p.far && p.E0.phase === 'on' &&
    (ED.net !== 'client' || h === netOwn()) && BLT_wearer(h) && h.powers.includes('bloodknot');
}
/** Keep the wear the ride began with, including this player's settings. No grip is restored even on the first step. */
function RTN_bind(p, dt) {
  const R = p.E0, q = p.RTN;
  if (!RTN_bound(p)) { if (q) { R.o.wear = q.wear; p.RTN = null; } return; }
  if (q) { q.t += dt; return; }
  MOV.applied = true; p.RTN = { t: 0, wear: R.o.wear }; R.o.wear = 0;
  const [x, y, z] = RTN_wrist(p.h, game.view);
  sfxAt('hnd_grip', p.h, { pitch: 1.32, vol: .8 }); P.sparks(x, y, z, 8, p.way, { color: '#ff4963', hot: '#ffe3bd' });
}
function RTN_wrist(h, v) {
  const [x, y, z] = h.rig.hand('L');
  return [x, y, MOV_drawZ(h, v) + (z - h.z) * MOV_tall(v)];
}
/** Two turns of the same thread, the first over the wrist, the second hooked under the neck. One end pulls straight as the boss tosses its head. */
function RTN_knot(r, p) {
  const { h, m, RTN: q } = p, v = r.view, [x, y, z] = RTN_wrist(h, v), a = E.backOf(m, p.E0.onto, { seat: p.seat });
  const k = clamp(q.t * 5, 0, 1), b = game.reduceMotion ? 0 : .5 + .5 * Math.sin(q.t * 11), c = Math.cos(p.way), s = Math.sin(p.way), t = MOV_tall(v), end = [a.x, a.y, (a.z + 1) * (m.rig ? t : 1)];
  const turn = (u, d) => {
    const w = u * TAU + d * Math.PI, width = 3.2 + .5 * b, f = width * Math.sin(w), l = width * Math.cos(w);
    return d ? [lerp(x, end[0], u) + f * s, lerp(y, end[1], u) - f * c, lerp(z, end[2], u) - 2 * t * Math.sin(u * Math.PI)] : [x + c * l - s * f, y + s * l + c * f, z + t * (l * .65 - f * .58)];
  };
  r.queue(x, y, z, g => {
    for (const d of [0, 1]) for (const w of [2.8, 1.3]) {
      let prev = r.w(...turn(0, d));
      for (let i = 1; i <= 16 * k; i++) {
        const next = r.w(...turn(i / 16, d));
        px.line(g, ...prev, ...next, w > 2 ? '#56112b' : (i % 8 < 2 ? '#ffd9ac' : '#ff395b'), w * (v.zoom || 1)); prev = next;
      }
    }
    const [u, w] = r.w(x, y, z); px.disc(g, u, w, (1.2 + b) * (v.zoom || 1), '#fff1ce');
  }, { bias: 7, emissive: .8 });
}
/** The thread closes round the same three marks. A short tail shrinks away with the wound. */
function RTN_stitch(g, X, Y, p) {
  const f = clamp(p.m.st.bleed.t / REG.statuses.bleed.dur, 0, 1), n = Math.round(10 * f);
  px.rect(g, X - 10, Y, 20, 3, '#290f1e'); px.rect(g, X - n, Y + 1, 2 * n, 1, '#ff4963');
  for (let i = -1; i <= 1; i += 2) { const x = X + i * 3; px.line(g, x - 1, Y - 4, x, Y + 1, '#ae1c44'); px.line(g, x + 1, Y - 5, x, Y, '#ffede0'); }
}

/* ---------- what comes back ---------- */
def('powers', 'homeward', { hands: true, name: TX('item.power.homeward.name'), noun: true, slots: [], desc: TX('item.power.homeward.desc') });
def('uniques', 'homeward', { hands: true, name: TX('item.unique.homeward.name'), base: 'gauntlets', power: 'homeward', minIlvl: 3,
  stats: [['incPhys', 25], ['moveSpeed', 6], ['lifeOnHit', 2]], look: { colors: { glove: '#51dbd1' } }, flavor: TX('item.unique.homeward.flavor') });

/** The flight belongs to the thing, even after its thrower's action is through. Keep the thrower's hands free for a skill, a roll or another use. */
function RTN_away(h, obj, a) {
  if (!hasPower(h, 'homeward') || h.net || (obj !== a && (a.ice || !(TUNE.foeGrip > 0)))) return;
  a.RTN = { h, obj, a, shield: obj === a, launch: h.act, back: false, trail: [] };
}
function RTN_free(f) {
  const { h } = f;
  return hasPower(h, 'homeward') && isHero(h) && !h.dead && !h.net && !h.st.freeze && !h.st.stun && !heroDodges(h, 0) && !(h.potionT > 0 || h.hurtT > 0) &&
    !DLV_carry(h) && (f.shield ? !h.SHD_on && !h.HNA_l : TUNE.foeGrip > 0) && (f.catcher ? h.act === f.catcher : !h.act || h.act === f.launch);
}
// Ask the flights themselves. A hand freed by a blow, a change of equipment or the loss of its target is free even before the next step of that flight.
function RTN_pending(h) {
  if (!hasPower(h, 'homeward')) return false;
  const seeks = f => f?.h === h && RTN_free(f);
  return ED.foes.some(m => m.alive && seeks(m.act?.RTN)) || ED.L?.things?.some(t => !t.dead && seeks(t.RTN));
}
/** The first crash still bowls the pack over. The same set follows the body out and home, including anyone struck by THAT impact. */
function RTN_floor(m, a) {
  if (m.st.freeze || !RTN_turn(a.RTN)) return false;
  const h = a.thrower, n = a.hits.floor;
  a.down = a.placed = a.noPush = a.noFall = true; m.air = true; m.vz = 0;
  sfxBody(m, { hard: .9 });
  foeCrash(m, { into: 'floor', by: h, shown: h, round: [n.round, u => {
    if (a.met.has(u)) return null;
    a.met.add(u); return { src: h, amount: flungHit(h, n.hit), el: 'phys', kb: n.kb, up: n.up, ang: angTo(m, u), tags: ['aoe', 'body'] };
  }] });
  return true;
}
/** The shield comes round in a low crescent. A heavier body pitches up off the ground and turns over once on its way to the hands. */
function RTN_turn(f) {
  if (!RTN_free(f)) return false;
  const { obj: m, h, shield } = f, d = Math.hypot(m.x - h.x, m.y - h.y), dir = angTo(h, m);
  Object.assign(f, { back: true, dir, x: m.x, y: m.y, z: m.z, roll: m.roll, face: m.facing, t: 0, u: 0, T: Math.max(.34, d / TUNE.homewardPace),
    sweep: 0, rise: shield ? 4 : 14 });
  const side = Math.min(d * .19, 26) * (shield ? 1 : -.55);
  for (const l of [side, -side, side / 2, -side / 2]) if (RTN_lane(f, d, l)) { f.sweep = l; break; }
  if (shield) { f.lay = m.lay; f.until = Math.round((m.roll + f.T * 20) / TAU) * TAU; }
  MOV.applied = true; sfxAt('hnd_whoosh', m, { pitch: 1.6, vol: .8 }); P.ring(m.x, m.y, 2, 16, '#61fff0', .24);
  return true;
}
// Prefer a crescent to the open side of a doorway. A lane chosen now is no promise: test every step of it again.
function RTN_lane(f, d, l) {
  const n = Math.ceil(d / 5), c = Math.cos(f.dir), s = Math.sin(f.dir);
  for (let i = 1; i < n; i++) {
    const u = i / n, k = u * u * (2 - u), bend = 4 * u * (1 - u), x = f.x - c * d * k - s * bend * l, y = f.y - s * d * k + c * bend * l;
    if (foeWall(x, y, lerp(f.z, f.h.head * (f.shield ? .68 : 1), u) + bend * f.rise)) return false;
  }
  return true;
}
/** Centre the weight on the actual palms. The shoulder and the hip rest on either one. Account for the turn of the wrists as well as the turn of the body.
 * A shield has just the one grip. Its mark is the hand itself. */
function RTN_over(m, h) {
  const q = THR_aloft(m, h, EXE_lump(m)), s = q.his, R = h.rig.hand('R'), L0 = h.rig.hand('L');
  const a = q.x - (s.handLX + s.handRX) * .5, b = q.y - (s.handLY + s.handRY) * .5;
  const tilt = m.rig ? clamp(E.angDiff(q.facing, Math.atan2(R[1] - L0[1], R[0] - L0[0])), -.48, .48) : 0, c = Math.cos(tilt), w = Math.sin(tilt);
  return [(L0[0] + R[0]) * .5 + a * c - b * w, (L0[1] + R[1]) * .5 + a * w + b * c,
    q.z + (L0[2] + R[2] - s.handLZ - s.handRZ) * .5, q.facing + tilt];
}
/** Take the weight on the wrists until the last beat, when the arc of the throw takes over. */
function RTN_send(m, h, a) {
  const [x, y, z, angle] = RTN_over(m, h), k = clamp((.3 - a.u) * 10, 0, 1);
  const face = E.lerpAng(m.facing, angle, k);
  if (a.rig) a.rig.facing = face;   // the paired action says a facing of its own over the foe's
  return [lerp(m.x, x, k), lerp(m.y, y, k), lerp(m.z, z, k), face];
}
/** The returning arc has a moving end. It can follow his run and his turn, but never cut a corner of a wall or cross a closed gate. */
function RTN_step(f, dt) {
  const { obj: m, h, a, shield } = f;
  if (!f.back) {
    if (!RTN_free(f)) a.RTN = null;
    else if (shield) m.lay = .76 + .12 * Math.cos(m.t * 13);   // flat, it disappeared edge-on in profile
    return false;
  }
  if (!RTN_free(f)) return RTN_miss(f); if (!(dt > 0)) return true;
  const u = f.u = Math.min(1, (f.t += dt) / f.T), reach = clamp(1 - (f.T - f.t) / .31, 0, 1), bend = 4 * u * (1 - u);
  if (reach <= .6) f.dir = Math.atan2(f.y - h.y, f.x - h.x);
  if (reach > 0 && !f.catcher) RTN_offer(f);
  f.reach = reach;
  const goal = shield ? h.rig.hand('L') : RTN_over(m, h), c = Math.cos(f.dir), s = Math.sin(f.dir);
  const k = E.ease.inOut(clamp((reach - .28) / .6, 0, 1)), e = u * u * (2 - u);
  const x = lerp(f.x, lerp(h.x, goal[0], k), e) - s * f.sweep * bend, y = lerp(f.y, lerp(h.y, goal[1], k), e) + c * f.sweep * bend;
  const z = lerp(f.z, lerp(shield ? h.head * .68 : h.head + 2, goal[2], k), u) + f.rise * bend;
  if (shield) {
    const turn = E.ease.inOut(clamp((u - .64) / .36, 0, 1));
    m.roll = lerp(f.roll, f.until, u + u * u * (1 - u)); m.lay = lerp(f.lay, .2, turn) - .18 * bend * (1 - turn); m.yaw = E.lerpAng(f.dir, h.facing - .78, turn);
  } else {
    m.facing = E.lerpAng(f.face, E.lerpAng(f.dir + Math.PI / 2, goal[3], k), E.ease.inOut(clamp(u * 1.25, 0, 1)));
    a.rig = u < .75 ? { down: 1, hurt: true, tumble: clamp(u * 1.34, .001, 1) } : { down: 1, hurt: true, borne: 'over' };
  }
  if (!RTN_path(f, x, y, z, dt)) return true;
  f.trail.push([x, y, z, u]); if (f.trail.length > 13) f.trail.shift();
  if (u >= 1) RTN_catch(f);
  return true;
}
/** Sample the line as the shield and the heave do on their way out. The body's own flight handles a hard stop, including a keg struck on the way back. */
function RTN_path(f, x, y, z, dt) {
  const { obj: m, a, shield } = f, M = ED.L.map, dx = x - m.x, dy = y - m.y, dz = z - m.z, d = Math.hypot(dx, dy), n = Math.max(1, Math.ceil(d / 3)), ang = Math.atan2(dy, dx);
  if (d > Math.max(12, TUNE.homewardPace * dt * 3)) { RTN_miss(f); return false; }
  for (let i = 0; i < n; i++) {
    m.vx = dx / dt; m.vy = dy / dt; m.vz = dz / dt;
    const nx = m.x + dx / n, ny = m.y + dy / n, nz = m.z + dz / n;
    if (!shield) {
      THR_meeting(a, () => foeFlight(m, a, dt / n));
      if (!m.alive || m.act !== a) { RTN_done(f); return false; }
      if (m.vx * dx + m.vy * dy < 0) { RTN_miss(f); return false; }
    }
    if (foeWall(nx, ny, nz) || (shield && ED.L.things.some(t => t.solid && !t.dead && t.kind !== 'keg' && Math.hypot(nx - t.x, ny - t.y) < (t.r || 5) + 4))) {
      sfxAt('clang', m, { pitch: .9 }); P.sparks(m.x, m.y, m.z, 7, ang + Math.PI, { color: '#61fff0' }); RTN_miss(f); return false;
    }
    m.x = nx; m.y = ny; m.z = nz;
    if (shield) SHD_hits(m, ang);
  }
  return true;
}
/** A missed catch leaves the shield spent and sends the body down from where it was. No second shock wave. Never take a fresh action out of his hands. */
function RTN_done(f) { f.a.RTN = null; if (f.catcher && f.h.act === f.catcher) endAction(f.h); }
function RTN_miss(f) {
  const { obj: m, a } = f; RTN_done(f);
  if (f.shield) SHD_spent(m, ED.L.map);
  else if (m.act === a) {
    a.RTN_missed = true; a.down = a.placed = a.noPush = a.noFall = false; a.hits.floor.round = 0;
    m.vx = m.vy = m.vz = 0; m.air = true; a.f0 = a.f1 = m.facing;
  }
  return true;
}

/* ---------- meet it with a hand ---------- */
function RTN_offer(f) {
  const { h, shield, obj: m } = f;
  f.catcher = startAction(h, { name: 'RTN_catch' /* not words */, RTN: f, cancel: 'skill' /* not words */, moveK: 1, moveCancel: false, face: f.dir, rig: {}, yielded: 0,
    takes(hit, amt) { return this.holds && m.act?.by === h ? THR_screens(m, hit, amt) : amt; },
    // The catch alone has the button up. There is still time to hold it through the dip and aim the next throw.
    use() {
      if (shield) return null; if (f.caught && useDown(h)) return THR_prompt(h, m);
      const verb = TX('return.verb');
      return [heroInput(h).lastDevice === 'touch' ? TX('return.hold.touch', { verb: CAPS(verb) }) : TX('return.hold'), verb, null];
    },
    update(dt) {
      this.t += dt;
      if (!f.caught) {
        if (f.a.RTN !== f || !RTN_free(f) || (shield ? m.dead || m.st !== 3 : !m.alive || m.act !== f.a)) return false;
        this.face = f.dir; this.rig = RTN_pose(f, .56 * f.reach); return true;
      }
      if (shield ? h.SHD_on !== m : !m.alive || m.act?.by !== h || h.potionT > 0) return false;
      const u = this.yielded = Math.min(1, this.yielded + dt / (shield ? .18 : .22));
      this.rig = RTN_pose(f, .56 + .44 * u);
      if (!shield) {
        const to = THR_aim(h, m);
        this.face = E.approachAng(this.face, Math.atan2(to[1] - h.y, to[0] - h.x), dt * 14);
        if (Math.hypot(h.vx, h.vy) < 5) RTN_heel(h, this.rig, this.face, E.angDiff(f.start, this.face));
        if (h.rig instanceof E.Humanoid) { if (u > .77) Object.assign(this.rig, THR_hands(h, m)); }
        else if (u > .51) this.rig.hold = THR_hands(h, m).hold;
      }
      if (u < 1) return true;
      if (shield) return false;
      this.holds = null; THR_lift(h, m, true); return true;
    },
    end() { if (this.holds && m.act?.by === h) letGoFoe(m, { stun: .35 }); }
  });
}
function RTN_catch(f) {
  const { obj: m, h, catcher: a, shield } = f;
  if (!a || h.act !== a || !RTN_free(f)) return RTN_miss(f);
  if (shield) {
    m.vx = m.vy = m.vz = 0; SHD_wears(h, m); a.free = true; a.cancel = true;
  } else {
    if (!holdFoe(m, h, { act: 'aloft', at: RTN_over, noHit: true, u: 1 })) return RTN_miss(f);
    a.holds = m; a.slots = a.cancel = true; a.moveK = TUNE.foeCarry;
  }
  f.caught = true; f.a.RTN = null; a.face = f.start = h.facing; a.rig = RTN_pose(f, .56);
  for (const hand of shield ? ['L'] : ['L', 'R']) {
    const [x, y, z] = h.rig.hand(hand), up = z * MOV_tall(game.view);
    P.impact(x, y, up, 5, '#aafff2'); P.sparks(x, y, up, 6, f.dir, { color: '#1fe6df', hot: '#f6fff0' });
  }
  h.rig.kick(shield ? 2 : -4); P.dust(h.x, h.y, 0, 6, { speed: 36 }); sfxAt(shield ? 'hnd_blade_shield' : 'hnd_grip', h, { pitch: .88 }); game.freeze(.025); shake(shield ? 1 : 2);
}
/* ---------- three ways of taking the weight ---------- */
function RTN_pose(f, x) {
  const v = clamp(x, .001, .999), expr = x < .56 ? 'angry' : 'shout';
  return f.shield ? { returnShield: v, expr } : { returnGrip: v, expr, stow: true };
}
// As in a swing on the Silk Hook, each pivot is made on one sole while the other advances. Mirror the steps when he turns the other way.
function RTN_sole(turn, side, wide) {
  const k = Math.sign(turn), [x, y, z] = HK_plant(Math.abs(turn) / TAU, side * k, side * .8, side * wide * k);
  return [x, y * k, z];
}
function RTN_heel(h, s, face, turn) {
  if (Math.abs(turn) < .02) return;
  s.returnTurn = turn;
  if (!(h.rig instanceof E.Humanoid)) return;
  const c = Math.cos(face), q = Math.sin(face);
  for (const side of [-1, 1]) {
    const [x, y, z] = RTN_sole(turn, side, 2.1);
    Object.assign(s, E.contact(side > 0 ? 'footR' : 'footL', [h.x + x * c - y * q, h.y + x * q + y * c, z]));
  }
}
// The engine bends the Wanderer's hands to his load through the hurl. For the other two, carry the same arc,
// measured from their own overhead grip, right into their arms. A fixed hold here left the book's hands on empty air.
function RTN_swing(h, m, s) {
  if (m.act?.by === h) m.act.at = RTN_send;
  if (h.rig instanceof E.Humanoid || !s.hold) return;
  const q = THR_aloft(m, h, EXE_lump(m)), [x, z, w, d] = q.his.hold;
  const ahead = x + (m.x - q.x) * Math.cos(h.facing) + (m.y - q.y) * Math.sin(h.facing);
  s.hold = [ahead, z + m.z - q.z, m.rig ? Math.max(1, w - 1.2) : w, d]; s.returnCast = clamp(s.pairU / .3, .001, 1);
}
// Codex almost closes on the backswing, Dan sinks below the crossing blades and pushes the weight up with its whole back.
def('moves', 'homeward_send', { word: 'returnCast', entry: 'pair', state: { pair: 'hurl', pairU: .14, returnCast: .46, hold: [-10, 33, 3, 6] }, vs: { hold: [-10, 33, 3, 6] },
  rank: 4.1, rate: [22, 24], gives: 'none', like: { reach: true },
  codex(x) {
    const load = Math.sin(x * Math.PI), drive = E.ease.inOut(clamp((x - .53) * 2, 0, 1));
    return { quick: 5, z: 20 - 5 * load, at: [-4 * load + drive * 3, 0], tilt: [-.62 * load + drive * .48, .1 * load], shut: .76 * load - .2 * drive, leaves: [4 * load, 9, 1], nod: .26 * load };
  },
  dan(x, t, s) {
    const k = Math.sin(x * Math.PI), l = clamp((s.hold?.[0] || 0) / 12, -1, 1);
    return { z: 16.5 - 3.5 * k, at: [l * 3, 0], tilt: [.48 * l, .1 * k], nod: .36 * k, jaw: .4 + .6 * k, tail: [3 + 5 * Math.max(l, 0), 5 * k, .9] };
  } });
// Both soles down. Reach up into the descending body and let its weight come through the bent knees before straightening.
E.gesture('returnGrip', { rank: 'move', word: v => v, legs: true, fade: .04, out: .06,
  beats: [['bend', .19], ['spread', .16], ['take', .21], ['dip', .15], ['up', .29]],
  poses: {
    bend: { hips: [-.09, .04, -.23], bend: [.24, .1, .19], head: [-.27, -.18], handL: [-.33, .8, -.38], handR: [-.25, .68, -.44] },
    spread: { hips: [-.03, 0, -.14], bend: [.03, .02, .06], head: [-.56, 0], handL: [.5, .66, .4], handR: [.47, .61, .23] },
    take: { hips: [.04, 0, -.045], bend: [.05, .02, -.06], head: [-.44, .1], handL: [.49, .02, .86], handR: [.52, -.04, .8] },
    dip: { hips: [-.13, 0, -.24], bend: [-.15, -.03, -.06], head: [.18, .11], handL: [.12, .05, .98], handR: [.18, .07, .97], face: 'shout' },
    up: { hips: [0, 0, -.02], bend: [-.04, 0, 0], head: [-.14, 0], handL: [.04, .01, .98], handR: [.05, -.01, .94] }
  } });
// A folio claps shut under the weight and opens again. Dan catches between the crossed scythes. The tail whips up as the hocks sink.
def('moves', 'homeward_lift', { word: 'returnGrip', entry: 'returnGrip', state: { returnGrip: .56, stow: true }, secs: .25, rank: 4, rate: [24, 17], gives: 'all', like: { reach: true },
  codex: [
    [0, { quick: 5, z: 18, tilt: [.2, .12], shut: .36, hands: [1, 11, 15], gripL: .7, nod: -.12, halo: [0, 2, .1], leaves: [1, 3, 0] }],
    [.27, { quick: 5, z: 19, tilt: [-.15, .08], shut: -.5, hands: [5, 18, 22], gripL: 0, nod: -.35, halo: [4, 4, .4], leaves: [4, 8, 1] }],
    [.56, { quick: 5, z: 23, tilt: [-.42, -.08], shut: -.28, hands: [6, 4, 41], gripL: 0, nod: -.48, halo: [1, 7, .1], leaves: [1, 8, -1] }],
    [.73, { quick: 5, z: 14, tilt: [-.51, -.12], shut: .83, hands: [-2, 4.6, 35], gripL: 1, nod: .16, halo: [4, 13, -.8], leaves: [8, 15, 3] }, E.ease.outQuad],
    [1, { quick: 5, z: 20, tilt: [-.1, 0], shut: .14, hands: [1.1, 4.8, 43], gripL: .85, nod: -.13, halo: [1, 2, 0], leaves: [1, 4, .1] }]],
  dan(x, t, s) {
    const P = rowAt([
    [0, { z: 10, at: [-2, 0], tilt: [.58, .16], arms: [-2, 7, -4, -45, 65], nod: -.18, jaw: .3, tail: [3, 5, .6] }],
    [.27, { z: 10, at: [-1, 0], tilt: [.32, .04], arms: [5, 7, 3, 25, 22], nod: -.56, jaw: .7, tail: [0, 6, .4] }],
    [.56, { z: 15, at: [1, 0], tilt: [.07, -.06], arms: [4, -2, 11, 12, -34], nod: -.47, jaw: .9, tail: [-3, 3, .4] }],
    [.73, { z: 10, at: [-2, 0], tilt: [-.25, -.1], arms: [2, -2.6, 10, 4, -36], nod: .1, jaw: 1, tail: [10, -6, 1] }, E.ease.outQuad],
    [1, { z: 15, at: [-1, 0], tilt: [-.07, 0], hands: [.86, 2.3, 37.2, 4, -74], nod: -.24, jaw: .35, tail: [2, 0, .4] }]], x);
    if (!s.returnTurn) return P;
    const [f, d, z] = RTN_sole(s.returnTurn, -1, 3.7);
    return Object.assign({}, P, { footL: [f, -d, z], footR: RTN_sole(s.returnTurn, 1, 3.7) });
  } });

// The shield meets one open hand. Its pull turns the shoulder. The other arm and the blade swing wide for balance.
E.gesture('returnShield', { rank: 'move', word: v => v, legs: true, fade: .035, out: .11,
  beats: [['load', .22], ['reach', .34], ['give', .17], ['guard', .27]],
  poses: {
    load: { hips: [-.1, .03, -.17], bend: [-.15, .19, -.68], head: [-.04, .45], handL: [-.43, .67, .21], handR: [.62, .38, -.38], blade: [.4, .8, .2] },
    reach: { hips: [.08, -.04, -.12], bend: [.33, -.13, .52], head: [.09, -.41], handL: [.97, .18, .15], handR: [-.52, .75, -.16], blade: [-.62, .74, .34] },
    give: { hips: [-.13, .05, -.28], bend: [-.16, .18, -.26], head: [-.31, .4], handL: [.83, .32, .16], handR: [.42, .56, -.35], blade: [.21, .9, -.2] },
    guard: { hips: [-.03, 0, -.09], bend: [.15, -.08, .21], head: [.04, -.17], handL: [.72, .03, -.28], handR: [-.22, .64, -.43], blade: [.14, .8, .44] }
  } });
def('moves', 'homeward_shield', { word: 'returnShield', entry: 'returnShield', state: { returnShield: .56 }, secs: .25, rank: 4, rate: [22, 13], gives: 'all', like: { pose: 'block' },
  codex: [
    [0, { quick: 5, z: 19, turn: -.54, tilt: [.14, -.2], shut: .7, L: [3, 9, 15], gripL: .55, R: [9, 6, 22], palm: [.8, .2, .1] }],
    [.56, { quick: 5, z: 22, turn: .47, tilt: [.3, -.51], shut: -.47, L: [16, 5, 25], gripL: 0, R: [-7, 14, 14], palm: [.9, .1, .4] }],
    [.73, { quick: 5, z: 17, turn: -.56, tilt: [-.33, .2], shut: .51, L: [3, 14, 25], gripL: 1, R: [9, 6, 25], palm: [.9, -.2, .4] }, E.ease.outQuad],
    [1, { quick: 5, z: 20, turn: .06, tilt: [.03, 0], shut: .06, L: [9, 3.5, 20], gripL: 1, R: [5, 8, 17], palm: [.7, .5, .4] }]],
  dan: [
    [0, { z: 10, tilt: [.72, .13], turn: -.41, armL: [-3, 3, -2, 56, 39], armR: [6, 7, -3, -23, 43], jaw: .28, tail: [1, 5, 1] }],
    [.56, { z: 13, tilt: [.85, -.21], turn: .42, armL: [10, 2, 1, 41, -14], armR: [-5, 7, -5, 4, 60], jaw: .81, tail: [7, 9, .54] }],
    [.73, { z: 9.8, tilt: [.06, .4], turn: -.65, armL: [2, 5, 3, 61, 28], armR: [7, 7, -3, -12, 31], jaw: 1, tail: [1, -10, 1] }, E.ease.outQuad],
    [1, { z: 13, tilt: [.48, .01], turn: .06, armL: [6.5, 1.5, -.5, 34, -30], armR: [3, 4, -5, -27, 41], jaw: .25, tail: [2, 0, .4] }]] });

/** The side view normally tips each figure independently towards the eye. A body laid across the arms turned half a radian farther than the palms.
 * As with a passenger on a shoulder, show both figures exactly as posed, just for this hold. Restore even if the renderer bails out. */
function RTN_frame(a, rig, draw) {
  const at = a.at || a.holds?.act?.at;
  if ((!a.RTN?.back && at !== RTN_over && at !== RTN_send) || !(rig instanceof E.Humanoid)) return draw;
  return (...args) => {
    const o = rig.o, had = Object.hasOwn(o, 'cheat'), old = o.cheat;
    o.cheat = 0;
    try { return draw(...args); } finally { if (had) o.cheat = old; else delete o.cheat; }
  };
}
/** A steep view puts the monster's bar across the palms. Lift that one bar, in its thrower's view, just while the two meet. */
function RTN_bar(m, r, x, y, width) {
  const a = m.act, h = a.RTN?.back ? a.RTN.h : a.by;
  if (!h || MOV_tall(r.view) <= 1.01) return y;
  if (!a.RTN?.back && a.at !== RTN_over && a.at !== RTN_send && !(h.act?.name === 'THR_carry' /* not words */ && h.act.holds === m && hasPower(h, 'homeward'))) return y;
  if (!viewHeroes(r).includes(h)) return y;
  const [ox, oy] = r.w(h.x, h.y, MOV_drawZ(h, r.view)), v = E.charView(r.view), gap = 10 * (r.view.zoom || 1);
  let top = y, near = false;
  for (const side of ['L', 'R']) {
    const [u, w] = v.p(...h.rig.worldOffset(h.rig.J['hand' + side]));
    if (Math.abs(x - ox - u) <= width / 2 + gap && Math.abs(y - oy - w) <= gap) near = true;
    top = Math.min(top, oy + w - gap);
  }
  return near ? top : y;
}
/** A fork of green light follows the actual path. The tip in a steep view goes up with a body, with the shield only as it rises to the hand. */
function RTN_swift(r, f) {
  if (!f?.back || !f.trail.length || !r.visible(f.obj.x, f.obj.y, f.obj.z, 55, 55, 70)) return;
  const v = r.view, t = MOV_tall(v), z = v.zoom || 1, pts = f.trail, n = pts.length, tip = pts[n - 1], c = Math.cos(f.dir), s = Math.sin(f.dir);
  r.queue(...tip.slice(0, 3), g => {
    for (const d of [-1, 1]) {
      let prev;
      for (let i = 0; i < n; i++) {
        const [x, y, h, u] = pts[i], w = (i + 1) / n, a = d * (game.reduceMotion ? .5 : Math.cos(11 * u)), k = f.shield ? lerp(1, t, u) : t;
        const p = r.w(x - s * a * 4, y + c * a * 4, (h + (f.shield ? 0 : 3) + a * 2.5) * k);
        if (prev) px.line(g, ...prev, ...p, w > .82 ? '#fffaea' : d > 0 ? '#63ffef' : '#0bb8c8', z * (1 + w)); prev = p;
      }
    }
  }, { emissive: .83, bias: -.1 });
}
BUS.on('draw', ({ r }) => {
  if (MOV.off || !ED.L || !ED.heroes.some(h => hasPower(h, 'homeward'))) return;
  for (const h of ED.heroes) if (h.act?.RTN) RTN_cuffs(r, h, h.act);
  for (const m of ED.foes) if (m.act?.RTN) RTN_swift(r, m.act.RTN);
  for (const t of ED.L.things || []) if (t.RTN) RTN_swift(r, t.RTN);
}, 'global');

/** The two forks close round the wrists and break as the elbows give. */
function RTN_cuffs(r, h, a) {
  const f = a.RTN, w = clamp(f.reach * 3, 0, 1) * (1 - a.yielded), v = r.view, z = v.zoom || 1;
  if (!(w > 0)) return;
  const side = f.shield ? ['L'] : ['L', 'R'];
  for (const hand of side) {
    const [x, y, raw] = h.rig.hand(hand), up = raw * MOV_tall(v), c = hand === 'L' ? '#67fff2' : '#fff09a';
    r.queue(x, y, up, g => {
      const [u, l] = r.w(x, y, up), span = (f.caught ? 4 + 4 * a.yielded : 3) * z * w;
      for (const j of [-1, 1]) {
        px.line(g, u + j * span, l, u, l + span * .74, '#136571', 2 * z);
        px.line(g, u + j * span, l, u, l - span * .74, c, z);
      }
      px.disc(g, u, l, w * z * 1.5, '#f5fff4');
    }, { emissive: .86, bias: 4 });
  }
}
// A depth left waiting behind a portal has no returning shield that can claim the hand the next time he arrives.
BUS.on('levelEnd', () => { for (const t of ED.L?.things || []) if (t.RTN && t.st === 3) SHD_spent(t, ED.L.map); }, 'global');
