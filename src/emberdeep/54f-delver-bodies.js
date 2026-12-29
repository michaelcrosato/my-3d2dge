/* =============================================================================
 * TWO ON THE ROAD (54f-delvers). The engine's two-body actions keep the Wanderer's timing and the traveller's
 * half for everybody. Codex stoops until its mask is level with them and offers the gauntlet. Dan plants both
 * hocks, folds the blade back and takes the load across the shoulder outside the spines. While walking the
 * contact is solved from the two bodies AFTER both have made this step. A turn or a cut cannot leave a hand
 * on the wrong side of the person it holds. Nothing here advances in a draw.
 * ============================================================================= */
const DLV_ease = w => E.ease.inOut(clamp(w, 0, 1));
const DLV_point = (r, key) => E.V3.add([r.x, r.y, r.z], r.worldOffset(r.J[key]));
const DLV_local = (r, pt) => {
  const [x, y, z] = E.V3.sub(pt, [r.x, r.y, r.z]), [c, s] = r.worldOffset([1, 0, 0]), k = c * c + s * s;
  return [(x * c + y * s) / k, (y * c - x * s) / k, z / r.worldOffset([0, 0, 1])[2]];
};
/** Carry the blade with the hand, with its edge turned away. Dan's two lengths, a Wanderer's own or a free gauntlet. */
function DLV_hand(r, side, pt, share = 1, pole) {
  const J = r.J, V = E.V3, sh = J['sh' + side], e = 'elbow' + side, p = 'hand' + side, tip = 'tip' + side, sign = side === 'L' ? -1 : 1;
  const at = V.lerp(J[p], DLV_local(r, pt), share), was = J[p];
  if (!sh) J[p] = at;
  else {
    const a = r.o.armUpper || V.len(V.sub(J[e], sh)), b = r.o.armLower || V.len(V.sub(was, J[e]));
    [J[e], J[p]] = E.ik3(sh, at, a, b, pole || [-.6, sign, -.38]);
    if (J[tip]) J[tip] = V.add(J[p], V.sub(J[tip], was));
  }
  return DLV_point(r, 'hand' + side);
}
/** Two balls of reach. The same point, a little below shoulder level, is in both. This is also where to meet a small hand from the ground. */
function DLV_clasp(d, h, side, want, w) {
  const A = h.rig, B = d.rig, V = E.V3, knuckle = DLV_point(B, 'shR');
  const limit = (p, r, s, q) => {
    const J = r.J, shoulder = J['sh' + s]; if (!shoulder) return p;
    const v = V.sub(p, q), length = Math.hypot(...v), reach = (Math.hypot(...V.sub(J['elbow' + s], shoulder)) + Math.hypot(...V.sub(J['hand' + s], J['elbow' + s]))) * r.o.size - .06;
    return length <= reach ? p : V.add(q, V.mul(v, reach / length));
  };
  let p = want;
  const arm = A.J['sh' + side] && DLV_point(A, 'sh' + side);
  for (let i = 0; i < 3; i++) p = limit(limit(p, A, side, arm), B, 'R', knuckle);
  DLV_hand(A, side, p, w); DLV_hand(B, 'R', p, w); d.contact = { side, at: p, w, other: 'R' };
}
function DLV_leg(d, h, w) {
  const knee = DLV_point(d.rig, 'kneeR'), ankle = DLV_point(d.rig, 'footR'), at = E.V3.lerp(knee, ankle, .14);
  DLV_hand(h.rig, 'L', at, w, [-.7, -1, -.63]); d.contact = { side: 'L', at, w };
}
const DLV_freeHand = new WeakMap();
function DLV_body(h, d, s) {
  if (d.carrier !== h || d.phase !== 'walk') return;
  if (DLV_other(h) || h.dodgeT > 0) return;
  if (!h.act) {
    s.pose = null;
    s.lookAt = d.child && Math.hypot(h.vx, h.vy) < 9 ? [d.x, d.y, d.head * .81] : { yaw: -.35 * Math.max(0, Math.sin(d.t * 2.6)), pitch: d.child ? -.13 : 0 };
  }
  if (s.attack?.spec && (s.attack.spec.hand === 'L' || s.attack.spec.hand === 'both' || s.attack.spec.danBoth)) {
    const spec = s.attack.spec;
    if (!DLV_freeHand.has(spec)) DLV_freeHand.set(spec, Object.assign({}, spec, { hand: 'R', danBoth: false }));
    s.attack = Object.assign({}, s.attack, { spec: DLV_freeHand.get(spec) });
  }
  if (!h.act && h.rig instanceof E.Humanoid && h.potionT > 0) {
    const u = 1 - h.potionT / .8;
    s.drinkRight = DLV_ease(u / .23) * DLV_ease((1 - u) / .21); s.stow = true;
  }
  if (d.child) {
    s.friendLead = 1; if (!h.rig.J.tipR && d.contact && d.contact.side === 'L') Object.assign(s, E.contact('handL', d.contact.at));
  } else Object.assign(s, E.bear(h, d).his);
}
function DLV_pose(d, dt, state) {
  d.state = Object.assign({ x: d.x, y: d.y, z: d.z, facing: d.facing, vx: d.vx, vy: d.vy, stow: true }, state);
  d.rig.update(dt, d.state);
}
function DLV_wait(d, who, afraid) {
  const b = d.blow, s = { expr: d.first && d.t < 2 ? 'smile' : afraid ? 'wince' : null };
  if (who) s.lookAt = { x: who.x, y: who.y, z: (who.z || 0) + (who.head || 20) * .78 };
  if (d.first && d.lie && d.lie !== 'up') {
    if (d.lie === 'seat') s.sit = true; else { s.down = 1; s.lie = d.lie; }
    if (d.lie === 'face') { s.fallen = true; s.reaching = .88 + .12 * Math.sin(d.t * 6); }
  } else if (d.fallen > 0) { s.pose = 'kneel'; s.hurt = true; }
  else if (d.first) { if (d.t < 1) s.pose = 'cheer'; else if (d.t % 4 < 1.5) s.pose = 'wave'; }
  else if (b?.toss) {
    const u = b.t;
    if (u < .31) {
      s.pose = 'kneel';
      const k = DLV_ease(u / .18);
      Object.assign(s, E.contact('handR', [d.x + 6 * Math.cos(d.facing), d.y + 6 * Math.sin(d.facing), 1.4])); s.handR = k;
    } else s.overarm = Math.min(.998, (u - .31) / .53);
  } else if (b) { s.pose = 'block'; s.expr = 'angry'; }
  else if (afraid) s.afraid = 1;
  else s.pose = 'kneel';
  return s;
}
function DLV_shoulder(d, h, q) {
  const r = h.rig;
  if (!r.J.shL) {
    const p = DLV_point(r, 'shC'), w = r.worldOffset([-1.2, -7.7, 1.6]);
    q.x = p[0] + w[0]; q.y = p[1] + w[1]; q.z = p[2] + w[2];
  } else {
    const w = r.worldOffset([-.9, r.J.tipR ? -1.85 : -.95, .62]);
    q.x += w[0]; q.y += w[1]; q.z += w[2];
  }
  return q;
}
function DLV_over(d, h, dt) {
  const q = DLV_shoulder(d, h, E.bear(h, d)), r = h.rig; q.its.borneZ = q.z - h.z;
  d.x = q.x; d.y = q.y; d.z = q.z; d.facing = q.facing;
  const m = d.blow?.m, k = Math.sin((r.phase || 0) + .65), s = Object.assign(q.its, { expr: m ? 'angry' : 'wince', lookAt: { yaw: m ? E.angDiff(d.facing, angTo(d, m)) : .32 * k, pitch: m ? .35 : -.24 } });
  DLV_pose(d, dt, s); DLV_leg(d, h, 1);
}
/** Tovi rounds the outside of the turn. Letting out an arm instead of moving through the bearer keeps the two
 * silhouettes apart. A wall can shorten the stride. A corner that would pull the hand through rock lets go. */
function DLV_lead(L0, d, h, dt) {
  const x = d.x, y = d.y, wide = h.rig.J.tipR ? 12.8 : h.rig.J.shL ? 12.4 : 15.1, a = h.facing - 2.92;
  const angle = E.approachAng(angTo(h, d), a, dt * 12), step = Math.hypot(h.vx, h.vy);
  const close = 8.5 + (wide - 8.5) * DLV_ease(1 - Math.abs(E.angDiff(angle, a)) * .5);
  const gap = Math.max(7.5, Math.min(wide, approach(DLV_far(d, h), close, dt * (67 + step))));
  d.x = h.x + Math.cos(angle) * gap; d.y = h.y + Math.sin(angle) * gap; d.z = 0;
  collideUnit(d);
  if (!HOU_clear(x, y, d.x, d.y) || !L0.map.los(x, y, d.x, d.y)) { d.x = x; d.y = y; }
  if (DLV_far(d, h) > 19 || !L0.map.los(h.x, h.y, d.x, d.y)) { DLV_fall(L0, d); return; }
  d.vx = (d.x - x) / dt; d.vy = (d.y - y) / dt;
  const run = Math.hypot(d.vx, d.vy), on = angTo(d, h), way = run > 8 ? Math.atan2(d.vy, d.vx) : h.facing;
  d.facing = E.approachAng(d.facing, on + clamp(E.angDiff(on, way), -1.22, .72), dt * 18);
  DLV_pose(d, dt, { sprint: run > 58, gait: true, expr: 'smile', lookAt: { yaw: E.angDiff(d.facing, on), pitch: .4 } });
  // An attack can turn his shoulder away before Tovi has rounded him. Take a shorter step, never a longer arm.
  if (h.rig.J.shL) {
    const a = DLV_point(h.rig, 'shL'), b = DLV_point(d.rig, 'shR'), reach = r => ((r.o.armUpper || 4.6) + (r.o.armLower || 4.6)) * r.o.size;
    const l = Math.hypot(a[0] - b[0], a[1] - b[1]), length = (h.rig.J.tipR ? 12 : reach(h.rig)) + reach(d.rig) - .25;
    const flat = Math.sqrt(Math.max(0, length * length - (a[2] - b[2]) ** 2));
    if (l > flat && l > .01) {
      const k = 1 - flat / l, x1 = d.x + (a[0] - b[0]) * k, y1 = d.y + (a[1] - b[1]) * k;
      if (!DLV_safe(L0, x1, y1, d.r) || !HOU_clear(d.x, d.y, x1, y1)) { if (l - flat > 2) { DLV_fall(L0, d); return; } }
      else { d.x = d.rig.x = d.state.x = x1; d.y = d.rig.y = d.state.y = y1; d.vx = (x1 - x) / dt; d.vy = (y1 - y) / dt; }
    }
  }
  const w = E.lead(h, d, { by: 'hand', dt: 0, map: L0.map }).his;
  DLV_clasp(d, h, 'L', w?.handL ? [w.handLX, w.handLY, w.handLZ - 1.8] : E.V3.lerp(h.rig.hand('L'), d.rig.hand('R'), .5), 1);
}
/** Meet the load over the last part of the lift, and let it go over the first part of a set down.
 * In particular, the rim of a book is higher and further out than a man's shoulder. */
function DLV_fit(d, h) {
  const pair = h.rigState.pair;
  const k = pair === 'pickUp.up' ? DLV_ease((d.u - .64) / .29) : pair === 'layDown.feet' ? 1 - DLV_ease(d.u / .19) : 0;
  if (!k) return;
  const q = DLV_shoulder(d, h, E.bear(h, d));
  for (const j of ['x', 'y', 'z']) d.pose[j] = d[j] = lerp(d[j], q[j], k);
}
function DLV_join(d, h) {
  const s = h.rigState, u = d.u; d.contact = null;
  if (d.join) { DLV_clasp(d, h, 'L', E.V3.lerp(h.rig.hand('L'), d.rig.hand('R'), .5), d.join); return; }
  if ((s.pair === 'helpUp' || s.pair === 'helpUp.face') && s.handR > 0) DLV_clasp(d, h, 'R', [s.handRX, s.handRY, s.handRZ], s.handR);
  if ((s.pair === 'hug' || s.pair === 'hug.low') && !(h.rig instanceof E.Humanoid)) {
    const w = DLV_ease((u - .1) / .14) * DLV_ease((1 - u) / .16);
    for (const side of ['L', 'R']) DLV_hand(h.rig, side, DLV_point(d.rig, side === 'R' ? 'shL' : 'shR'), w);
  }
  if (s.pair === 'hug.low' && u > .8) DLV_clasp(d, h, 'L', E.V3.lerp(h.rig.hand('L'), d.rig.hand('R'), .5), DLV_ease((u - .8) / .18));
  if (s.pair === 'pickUp.up') DLV_leg(d, h, DLV_ease((u - .38) / .22));
  if (s.pair === 'layDown.feet') DLV_leg(d, h, 1 - DLV_ease((u - .12) / .4));
}
function DLV_feet(d, r, dt) {
  const h = d.carrier;
  if (h.drinkK > 0) DLV_hand(r, 'R', E.V3.add(r.head(), r.worldOffset([r.o.headR * .9, .65, -1.35])), h.drinkK, [-.2, 1, -.4]);
  HME_plant(d, r, dt, d.phase === 'walk');
}
/** Move one foot at a time through a lift, a turn or the approach to a stool. Ask for the lifted foot's next mark
 * while it is still travelling. The other foot keeps its old mark in the world. Dan bends at the hock as well.
 * Each journey or seat keeps its own pair of footprints so another one can start anywhere. */
function HME_plant(move, r, dt, walking, settled = false) {
  const V = E.V3, J = r.J;
  if (!J.footL || !(dt > 0)) return;
  const K = move.soles || (move.soles = { up: -1, x: r.x, y: r.y, at: ['L', 'R'].map(k => DLV_point(r, 'foot' + k)) });
  const vx = (r.x - K.x) / dt, vy = (r.y - K.y) / dt, v = Math.hypot(vx, vy), time = clamp(7.4 / (v || 1), .054, .106);
  K.x = r.x; K.y = r.y;
  const q = ['L', 'R'].map(k => {
    const p = DLV_point(r, 'foot' + k); p[2] = 0;
    if (walking && v > 12) {
      const o = r.worldOffset([0, (k === 'L' ? -1 : 1) * (J.hockL ? 4.6 : 2.65), 0]), ahead = Math.min(.047, 3.4 / v);
      p[0] = r.x + o[0] + vx * ahead; p[1] = r.y + o[1] + vy * ahead;
    }
    return p;
  });
  if (K.up < 0 && !settled) {
    const gap = q.map((p, i) => V.len(V.sub(p, K.at[i])));
    if (Math.max(...gap) > 1.45) { K.up = gap[0] > gap[1] ? 0 : 1; K.t = 0; }
  }
  const swing = K.up, u = Math.min(1, K.t = (K.t || 0) + dt / time);
  for (const [i, side] of ['L', 'R'].entries()) {
    let p = K.at[i];
    if (i === swing) {
      p = V.lerp(p, q[i], DLV_ease((u - .08) / .84)); p[2] += 2.7 * Math.sin(Math.PI * u);
      if (u === 1) { K.up = -1; K.at[i] = q[i]; }
    }
    const hip = J['hip' + side], knee = 'knee' + side, heel = 'hock' + side, foot = 'foot' + side, goal = DLV_local(r, p), sign = i ? 1 : -1;
    if (J[heel]) {
      const bone = V.sub(J[heel], J[foot]), at = V.add(goal, bone);
      [J[knee], J[heel]] = E.ik3(hip, at, 6.8, 6.4, [1, sign * .18, .25]); J[foot] = V.sub(J[heel], bone);
    } else [J[knee], J[foot]] = E.ik3(hip, goal, r.o.legUpper, r.o.legLower, [1, sign * .28, -.1]);
  }
}

/* ---------- Codex and Dan, one row for each part of the journey. ---------- */
const DLV_pairRow = (id, key, codex, dan) => def('moves', id, { entry: 'pair', state: { pair: key, pairU: .46 }, when: s => (s.pair === key || s.pair === key + '.low' || s.pair === key + '.face') && Math.max(.001, s.pairU || 0), rank: 4, gives: 'none', rate: [14, 13], like: { pose: 'kneel' }, codex, dan });
DLV_pairRow('delver_hug', 'hug', (x, t, s) => {
  const u = DLV_ease(x / .21) * DLV_ease((1 - x) / .16), k = Math.sin(x * Math.PI * 4);
  return { z: 20 - (s.pair === 'hug.low' ? 10 : 6) * u, hands: [6, 8 - 4 * u, 15], shut: .24 * u, tilt: [.36 * u, k * .14 * u], mask: [-.5, 2 * u, 0], palm: [1, .4, .6], quill: [-.8, .6, .3], gripL: .8, gripR: .8, nod: u * .22 };
}, (x, t, s) => {
  const u = DLV_ease(x / .23) * DLV_ease((1 - x) / .2);
  return { z: 13 - (s.pair === 'hug.low' ? 6.7 : 4) * u, tilt: [.44 - .26 * u, .14 * Math.sin(x * Math.PI * 4)], at: [-3.3 * u, 0], hands: [8, 9, 16, 53, 115], jaw: .14, nod: .4 * u, tail: [.8, 4 * u, .4] };
});
DLV_pairRow('delver_rise', 'helpUp', x => {
  const down = DLV_ease(x / .27) * DLV_ease((.78 - x) / .4);
  return { z: 20 - 8 * down, R: [9, 3, 18 - 9 * down], gripR: 1, L: [-2, 11, 17 + 3 * down], shut: .65 * down, tilt: [.6 * down - .17, .2 * down], quick: 3, nod: .47 * down };
}, x => {
  const down = DLV_ease(x / .25) * DLV_ease((.75 - x) / .33);
  return { z: 13 - 5 * down, R: [11, 3, 16 - 10 * down, 66, 73], armL: [-3, 2.4, -6, 0, 120], tilt: [.18 + .66 * down, 0], tail: [2.5 * down, -3, .3], jaw: .53 * down, nod: .3 * down };
});
const DLV_bookLift = x => {
  const down = DLV_ease((x - .06) / .38) * DLV_ease((.76 - x) / .24), load = DLV_ease((x - .44) / .26);
  return { z: 20 - 8 * down - load, tilt: [.36 * down, -.33 * down + .11 * load], quick: 3, L: [8 - 5 * load, 3 + 4 * load, 16 - 8 * down + 3 * load], R: [6, 4 + 5 * load, 17 - 7 * down], gripL: 1, palm: [.6, .25, .75], shut: .8 * down + .2 * load, nod: .48 * down, quill: [0, .5, .86] };
};
const DLV_danLift = x => {
  const down = DLV_ease(x / .46) * DLV_ease((.76 - x) / .25), load = DLV_ease((x - .4) / .3);
  return { z: 13 - 6.2 * down, tilt: [.34 + .51 * down, -.38 * down + .13 * load], at: [-1.3 - down, .7 * load], L: [7, 4, 14 - 7 * down + 4 * load, 26, 112], R: [9 - 6 * load, 5, 15 - 6 * down, 16, 90], jaw: .2 + .55 * down, nod: .26 * down, tail: [4 * down, 3 * load, .42] };
};
DLV_pairRow('delver_up', 'pickUp.up', DLV_bookLift, DLV_danLift);
DLV_pairRow('delver_down', 'layDown.feet', x => DLV_bookLift(1 - x), x => DLV_danLift(1 - x));
def('moves', 'delver_carry', { word: 'carryShoulder', state: { carryShoulder: -1 }, rank: 3.1, rate: [18, 12], gives: 'none', like: { pose: 'block' },
  codex: (x, t) => ({ L: [3, 8, 20], gripL: 1, palm: [.6, .15, .8], shut: .4, add: { z: -1.3, tilt: [.16, .13 + .04 * Math.sin(t * 5)] } }),
  dan: (x, t) => ({ armL: [3, 2, -4, 15, 115], tail: [1, 4, .35], add: { tilt: [.12, .12 + .035 * Math.sin(t * 6)], nod: .1 } }) });
def('moves', 'delver_lead', { word: 'friendLead', state: { friendLead: 1, handL: 1, handLX: 3, handLY: -8, handLZ: 13 }, rank: 2.4, rate: [12, 10], gives: 'none', like: { pose: 'wave' },
  codex: { gripL: .8, palm: [.4, -.6, -.58], add: { tilt: [.12, -.17], z: -2 } },
  dan(x, t, s, r) {
    const point = STD_told(s, 'L', r.o.size) || [-5, 8, 15];
    return { L: [...point, 26, 95], add: { tilt: [-.19, -.12], turn: .61, at: [-.8, 0] }, tail: [2, 5, .34, 1.6], jaw: .08 };
  } });

/** One actor through all three views. Draw a custom body with the nearer limbs of the traveller in front of it.
 * A separate actor under the shoulder disappears behind a book or beneath the hero's own x-ray. */
function DLV_two(h, g, ox, oy, view) {
  const d = DLV_carry(h); if (!d) return false;
  const r = h.rig, part = r instanceof E.Humanoid ? r : {
    x: h.x, y: h.y, z: h.z, near: d.child ? -3.2 : -5.5, draw: (c, x, y, v) => r.draw(c, x, y, v)
  };
  // Turning each face separately to the camera can part the hands in profile, even with the same grip in the world.
  const head = r.o.cheat, other = d.rig.o.cheat;
  if (part === r) r.o.cheat = 0; d.rig.o.cheat = 0;
  try { E.drawTogether(g, ox, oy, view, [part, d.rig]); }
  finally { if (part === r) r.o.cheat = head; d.rig.o.cheat = other; }
  return true;
}

/* ---------- One body in the crowd, its own light on the map. A tightening red arc means there is still time. ---------- */
BUS.on('draw', ({ r }) => {
  const d = ED.L?.DLV; if (!d || d.gone || !HME_ok()) return;
  const tall = MOV_tall(r.view), x = d.x, y = d.y, z = d.z * tall, free = d.phase === 'free', taken = !!d.hunter, a = d.hunter?.act;
  const color = taken ? '#ff8c5c' : DLV_color(d), gone = d.phase === 'home', fade = gone ? 1 - DLV_ease((d.t - .19) / .36) : 1;
  const seen = r.visible(x, y, z, 26, 32, 42);
  if (!seen && !UI_bare() && !UI.hideHud && (taken || free && !d.first)) r.marker(x, y, 10, { color, label: d.person.name });
  if (!seen) return;
  if (d.person.role === 'lighter') L.add(d.x, d.y, d.z + 9, 48, .54 * fade, { color: '#9ef5ef' });
  if (d.z < 2 && !gone) r.shadow(x, y, d.r + 1, .46);
  if (!d.carrier) r.actor(x, y, z, (g, ox, oy) => d.rig.draw(g, ox, oy, r.view), { own: true, alpha: fade, outline: OPT.outlines !== false, xray: free || taken ? HERO_XLINE : null, flash: gone ? '#fff3aa' : undefined, flashMix: gone ? .85 * (1 - fade) : 0 });
  for (const q of d.stones) {
    const u = clamp((q.t - .044) / q.dur, 0, 1), to = [lerp(q.p[0], q.tx, u), lerp(q.p[1], q.ty, u), lerp(q.p[2], q.tz, u) + 24 * u * (1 - u)];
    DLV_stone(r, [q.x, q.y, q.z], to);
  }
  if (d.blow?.toss && d.blow.t > .17 && !d.blow.hit) DLV_stone(r, DLV_point(d.rig, 'handR'));
  if (!free && !taken) return;
  r.decal(() => {
    r.groundRing(x, y, 7.3, color, .8);
    if (a) {
      const k = a.mode === 'run' ? 1 - a.close / TUNE.delverFlee : a.mode === 'lift' ? 1 : a.close / .62;
      r.groundArc(x, y, 8.2, 10, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(k, 0, 1), color, .95);
    }
  }, { emissive: .56 });
  if (!UI_bare() && !UI.hideHud) r.overlay(g => {
    const [sx, sy] = r.w(x, y, Math.max((d.z || 0) + (taken && !free ? 10 : d.head + 6), taken ? 34 : 0) * tall);
    E.font.text(g, d.person.name, sx, sy - 6, color, { font: 'tiny', align: 'center', outline: '#1d0b1a' });
  });
}, 'global');
BUS.on('minimap', ({ g, at, inside }) => {
  const d = ED.L?.DLV; if (!d || d.gone || d.carrier || !HME_ok()) return;
  const p = at(d.x, d.y); if (!inside(p)) return;
  const c = d.hunter ? '#ff5850' : DLV_color(d); px.disc(g, p[0], p[1], 2.7, '#311832'); px.disc(g, p[0], p[1], 1.8, c); px.dot(g, p[0], p[1], '#fff8cd');
}, 'global');

/** From the grip through the short arc, bright enough to read against the paving. */
function DLV_stone(r, p, from) {
  const tall = MOV_tall(r.view), zoom = r.view.zoom || 1;
  r.actor(p[0], p[1], p[2] * tall, (g, ox, oy) => {
    if (from) { const [x, y] = E.charView(r.view).p(...E.V3.sub(from, p)); px.line(g, ox + x, oy + y, ox, oy, '#e5a760', zoom); }
    px.disc(g, ox, oy, 1.95 * zoom, '#77543d'); px.disc(g, ox, oy, 1.48 * zoom, '#ffe196'); px.dot(g, ox - 1, oy - 1, '#fffbd0');
  }, { outline: true, bias: 1, emissive: .4 });
}
