/* =============================================================================
 * WHAT COMES BACK WITH HIM  (the eight in 54e-lost.js). The home he left, for this depth. A portal is still
 * the same visit, even if he brings somebody up in the meantime. Each hero takes his own gifts. On a bridge
 * the mason's pegs hold for the others too, and a door has only one fuse (48b-hands-b.js and 48e-heavy-doors.js).
 * The cook serves her dish at the bar, for the same price and on the same terms as a bowl of stew (57b-tavern.js).
 * Nothing runs in a round or an exhibition. Knobs under Back in Emberhold. Tests: tools/hands/keepsakes.mjs.
 * ============================================================================= */
const HME_share = (h, id) => {
  const L0 = ED.L, A = L0 && L0.HME_away, p = A && A.get(h);
  return p && (p.mask & (1 << id)) && HME_ok() && !ED.staged ? p : null;
};
const HME_with = (h, id) => !!HME_share(h, id);
BUS.on('levelStart', ({ L: L0 }) => {
  if (!L0 || L0.kind !== 'level' || !HME_ok() || ED.staged || !mayPlace('delvers') || L0.HME_away) return;
  for (const h of ED.heroes) {
    const mask = HME_bits(h); if (!mask) continue;
    const A = L0.HME_away || (L0.HME_away = new Map());
    A.set(h, { mask, bell: false, bolts: 0, rest: 0, pins: 0, shot: null });
    if (HME_with(h, 5) && TUNE.toviRun > 0) {
      MOV.applied = true;
      A.get(h).run = LOT_buff(h, 'HME_race' /* not words */, TX('kept.race'), HME_cast[5].color, TUNE.toviSecs, { moveSpeed: TUNE.toviRun });
      P.glints(h.x, h.y, 3, 8, HME_cast[5].color, 10);
    }
  }
}, 'global');

// It is a race from the landing, never through a portal into another room.
BUS.on('levelEnd', ({ L: l }) => {
  if (!l || !l.HME_away) return;
  for (const [h, p] of l.HME_away) {
    p.shot = null; if (!p.run) continue;
    const i = h.buffs.indexOf(p.run); if (i >= 0) { h.buffs.splice(i, 1); computeStats(h); }
    p.run = null;
  }
}, 'global');

/** Penn. Two chalk strokes and a brass tack. He knows where the hoard is, never whether the lid will bite. The marks
 * belong to the map and give away no cells, patrols or secret entrances. The next unopened chest takes the free mark. */
function HME_marks(L0, h, put) {
  if (!HME_with(h, 1) || !TUNE.pennMarks) return;
  let n = 0;
  for (const t of L0.things) if (t.kind === 'TRS_chest' && t.mapColor && !t.st && !t.dead && !t.hidden) {
    put(t); if (++n >= TUNE.pennMarks) break;
  }
}
BUS.on('minimap', ({ g, at, inside, big, mid }) => {
  HME_marks(ED.L, mid, t => {
    const [x, y] = at(t.x, t.y), d = big ? 3 : 1;
    if (!inside([x - d, y - d]) || !inside([x + d, y + d])) return;
    for (const k of [-1, 1]) px.line(g, x - d, y - k * d, x + d, y + k * d, '#ffe7bb');
    px.dot(g, x, y, '#ec7a25');
  });
}, 'global');

/** Gant. Peg the first bridge that would give. A deliberate cut at either end still parts the rope. */
function HME_pins(B, h) {
  const p = HME_share(h, 2); if (!p || p.pins >= TUNE.gantSpans || !HND_hand(h)) return false;
  MOV.applied = true; p.pins++; B.HME_pin = true; B.strain = 0;
  for (const a of B.posts) P.glints(a.x, a.y, 7, 4, '#ffce72', 5);
  sfxAt('hnd_lock', B, { pitch: .78 }); return true;
}

/** Sere will not take the decision to light a fuse, break a chest or wake a pack. If her usual place behind
 * the hero is blocked, loose from closer over his shoulder. If the shot itself is blocked she waits. A later
 * obstruction (including a target change) stops the arrow without harming it, even in a frame where the mark dies. */
function HME_lane(x, y, m, r, z) {
  const vx = m.x - x, vy = m.y - y, len = vx * vx + vy * vy || 1;
  const across = t => {
    if (z > t.top + (t.hitStep ? r : 6)) return false;
    if (t.hitStep) return t.hitStep(x, y, m.x, m.y, r);
    const u = clamp(((t.x - x) * vx + (t.y - y) * vy) / len, 0, 1);
    return d2(t.x, t.y, x + u * vx, y + u * vy) <= (r + (t.r || 6)) ** 2;
  };
  return !ED.L.things.some(t => t.hittable && !t.dead && across(t)) && !FAL.ice.some(t => !t.dead && across(t));
}
function HME_shoot(h, p, m) {
  const a = angTo(h, m), c = Math.cos(a), s = Math.sin(a), L0 = ED.L, r = 3, z = 13;
  if (!HME_lane(h.x, h.y, m, r, z)) return;
  let d = 26;
  while (d >= 2 && (!L0.map.los(h.x - d * c, h.y - d * s, h.x, h.y) || L0.map.solidAt(h.x - d * c, h.y - d * s) || !HME_lane(h.x - d * c, h.y - d * s, h, r, z))) d -= 4;
  const x = h.x - Math.max(0, d) * c, y = h.y - Math.max(0, d) * s, tags = ['proj', 'proc'], color = HME_cast[3].color;
  MOV.applied = true; p.bolts++; p.rest = TUNE.serePause;
  p.shot = FX.bolt({ src: h, team: 'hero', x, y, z, ang: a, speed: 270, life: .54, r, tags, el: 'phys', look: { kind: 'arrow', color, core: '#fff2ce' },
    accepts: q => q === m && !q.dormant && !RST_still(q) && !q.untargetable && !q.act?.noTarget,
    hit: heroHit(h, TUNE.sereBolt, { tags, extra: { noClatter: true } }) });
  P.glints(x, y, z, 4, color, 5); sfxAt('hnd_whoosh', { x, y }, { pitch: 1.45, vol: .48 });
}
BUS.on('step', ({ L: L0, dt }) => {
  if (!L0 || !L0.HME_away || !TUNE.sereBolt) return;
  for (const h of ED.heroes) {
    const p = HME_share(h, 3);
    if (!p || !h.alive || h.dead || !HND_hand(h)) continue;
    if (!inFight(h)) { p.rest = Math.max(0, p.rest - dt); continue; }
    if (p.rest > 0) { p.rest = TUNE.serePause; continue; }
    let mark = null, d = HND_K.fight ** 2;
    for (const m of ED.foes) {
      if (!m.alive || m.dormant || m.untargetable || m.spawnT > 0 || m.introT > 0 || RST_still(m) || (m.act && (m.act.noHit || m.act.noTarget)) || !(m.boss || m.ai?.aware)) continue;
      const q = d2(h.x, h.y, m.x, m.y); if (q < d && L0.map.los(h.x, h.y, m.x, m.y)) { d = q; mark = m; }
    }
    if (mark) HME_shoot(h, p, mark);
  }
}, 'global');

/** Tarn. One peal on the first blow that leaves him alive and low on life. No extra damage or invulnerability.
 * The bronze ring and the reach of the blow are the same circle. */
BUS.on('hit', ({ tgt: h }) => {
  if (!h || h.team !== 'hero' || !(h.hp > 0 && h.hp < h.maxHp * TUNE.tarnLife / 100) || !TUNE.tarnBell) return;
  const p = HME_share(h, 7); if (!p || p.bell || !HND_hand(h)) return;
  p.bell = true; MOV.applied = true;
  const r = HND_K.fight;
  for (const m of ED.foes) if (m.alive && !m.boss && !m.dormant && m.ai?.aware && d2(h.x, h.y, m.x, m.y) < r * r && ED.L.map.los(h.x, h.y, m.x, m.y)) knock(m, angTo(h, m), TUNE.tarnBell);
  sfxAt('chime', h, { pitch: .64 }); P.ring(h.x, h.y, 4, r, '#f5b350', .38); P.ring(h.x, h.y, 2, r * .8, '#fff1b4', .53);
}, 'global');

/** Vey. A point of hot glass just off the belt. It lights the room, but it is no substitute for a torch in the Maw. */
BUS.on('draw', ({ r }) => {
  const L0 = ED.L; if (!L0 || !L0.HME_away || !HME_ok()) return;
  for (const p of L0.HME_away.values()) {
    const arrow = p.shot; if (!arrow || arrow.ended || arrow.t >= arrow.life || !r.visible(arrow.x, arrow.y, arrow.z)) continue;
    const { x, y, z, ang } = arrow;
    r.queue(x, y, z, g => {
      const q = (d, k) => r.w(x - d * Math.cos(ang), y - d * Math.sin(ang), z + k);
      const s = r.view.zoom || 1, a = q(0, 0), b = q(15, 0);
      px.line(g, ...b, ...a, '#47142b', 2 * s); px.line(g, ...b, ...a, '#fff1c8', s);
      const ux = b[0] - a[0], uy = b[1] - a[1], v = 2.4 * s / Math.max(1, Math.hypot(ux, uy));
      for (const d of [-1, 1]) px.line(g, ...q(10, 0), b[0] + d * uy * v, b[1] - d * ux * v, '#d83164', s * 1.7);
      px.disc(g, ...a, 1.3 * s, '#fff4bd');
    }, { emissive: .25 });
  }
  if (TUNE.veyLamp) for (const h of ED.heroes) if (h.alive && !h.dead && HME_with(h, 6)) {
    const a = h.facing + 2, x = h.x + Math.cos(a) * 4, y = h.y + Math.sin(a) * 4, z = ((h.z || 0) + 11) * MOV_tall(r.view);
    L.add(x, y, z, TUNE.veyLamp, .7, { color: '#ffb64c' });
    if (r.visible(x, y, z)) r.queue(x, y, z, g => {
      const [u, v] = r.w(x, y, z), k = r.view.zoom || 1;
      px.disc(g, u, v, 1.5 * k, '#aa5428'); px.dot(g, u, v, '#fff5b2');
    }, { emissive: true });
  }
  for (const t of L0.things) if (t.HME_pin && !t.st && !t.dead) for (const q of t.posts) if (r.visible(q.x, q.y, 4)) r.queue(q.x, q.y, 4, g => {
    const [x, y] = r.w(q.x, q.y, HNB_BR.post * MOV_tall(r.view)), s = r.view.zoom || 1;
    px.line(g, x - 2 * s, y, x + 2 * s, y, '#ffd46a', 2 * s); px.dot(g, x, y - s, '#ffffd3');
  }, { gives: true, emissive: .4 });
}, 'global');

Object.assign(window.__edLost, { marks: HME_marks, with: HME_with });
