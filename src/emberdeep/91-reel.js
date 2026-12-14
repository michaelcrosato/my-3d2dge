/* =============================================================================
 * THE REEL: the scenes (91-attract.js runs them). Each clip of the attract mode is a different part of the game, 24 to
 * 32 s, in the order the loop plays them; its id is the take's name a filming tool files it under, kept once published.
 *   def('scene', id, {
 *     at: 'level' | 'town' | 'proving',  depth (a level: the layout of a fresh hero's first visit), visit (1),
 *     data: {} more for the base scene's enter (the town: { arrive: 'quarter' }),
 *     view: 'iso', zoom: 1.25 (the defaults), diff: {} (DIFF over its defaults: the Proving Grounds' loot x4),
 *     hero: { character, level, ilvl, rarity: [lo, hi], skills: [ids] (slotted in order at rank), rank, potions, depth },
 *     stand: (L, h) => [{ x, y, facing }] vetted places, best first (REEL_band); none: where the base put him,
 *     prep: (L, h, c) => {} after he stands (packs made aware, a wave number),
 *     botStep: (c, h, I, dt) => {} each step after the autopilot's thinking: a plan's own presses on its input I,
 *     seed (default hashStr('scene:' + id)), shot: seconds into the clip for a picture of it,
 *     clip: { secs (15 to 32), plan: 'fight' | 'exit' | 'path', path: L => [[x, y, pause, faceX, faceY]],
 *             pace: [[t0, 1], [t1, 0]] (a boss's life over the clip) },
 *     moment: { verb, secs, win, hero, stand, prep, botStep } (Part F: a 52in1 moment) })
 * The heroes' numbers are TUNING.md's ("Clips"). Part G appends its clips at the end, so the takes' numbers stay.
 * ============================================================================= */
/** cells whose path distance from (x, y) is lo to hi cells, on ground the autopilot walks, at most maxR away as the crow
 *  flies and clear of solid things: k of them spread across the list, nearest first, each facing (x, y) */
function REEL_band(L0, x, y, lo, hi, k = 6, maxR = Infinity) {
  const M = L0.map, F = new E.FlowField(M); F.update(x, y);
  const out = [];
  for (let cy = 0; cy < M.h; cy++) for (let cx = 0; cx < M.w; cx++) {
    const i = cy * M.w + cx, d = F.d[i]; if (d < lo || d > hi) continue;
    const px0 = (cx + .5) * T16, py0 = (cy + .5) * T16; if (!botWalkable(L0, px0, py0) || Math.hypot(px0 - x, py0 - y) > maxR) continue;
    if (L0.things.some(t => t.solid && !t.dead && Math.hypot(t.x - px0, t.y - py0) < (t.r || 5) + 7)) continue;
    out.push({ d, i, x: px0, y: py0 });
  }
  out.sort((a, b) => a.d - b.d || a.i - b.i);
  const n = Math.min(k, out.length), pick = [];
  for (let j = 0; j < n; j++) { const q = out[Math.floor(j * out.length / n)]; pick.push({ x: q.x, y: q.y, facing: Math.atan2(y - q.y, x - q.x) }); }
  return pick;
}
/** the live thing of a kind with the most others of its kind within r (ties: the first), or null */
function REEL_cluster(L0, kind, r) {
  const T = L0.things.filter(t => t.kind === kind && !t.dead); let best = null, bn = -1;
  for (const t of T) { const n = T.filter(u => u !== t && Math.hypot(u.x - t.x, u.y - t.y) < r).length; if (n > bn) { bn = n; best = t; } }
  return best;
}
/** the live thing of a kind nearest (x, y), or null */
function REEL_near(L0, kind, x, y) { let best = null, bd = 1e9; for (const t of L0.things) if (t.kind === kind && !t.dead) { const d = Math.hypot(t.x - x, t.y - y); if (d < bd) { bd = d; best = t; } } return best; }
/** the middle of the cell nearest (x, y), within 4 cells, on ground the autopilot walks and clear of solid things (the
 *  townsfolk aside: they walk on), or (x, y) */
function REEL_spot(L0, x, y) {
  const cx0 = Math.floor(x / T16), cy0 = Math.floor(y / T16); let best = null, bd = 1e9;
  for (let cy = cy0 - 4; cy <= cy0 + 4; cy++) for (let cx = cx0 - 4; cx <= cx0 + 4; cx++) {
    const px0 = (cx + .5) * T16, py0 = (cy + .5) * T16, d = Math.hypot(px0 - x, py0 - y);
    if (d >= bd || !botWalkable(L0, px0, py0) || L0.things.some(t => t.solid && !t.dead && t.kind !== 'npcBody' && Math.hypot(t.x - px0, t.y - py0) < (t.r || 5) + 7)) continue;
    best = { x: px0, y: py0 }; bd = d;
  }
  return best || { x, y };
}
/** the n packs nearest (x, y) (or, with r, every pack within r) wake and come (the Wardens keep their own minds) */
function REEL_aware(L0, x, y, n, r) {
  const packs = new Map();
  for (const m of ED.foes) { if (!m.alive || m.boss || (m.ai && m.ai.wd)) continue; const k = m.pack || m, p = packs.get(k) || { d: 1e9, ms: [] }; p.ms.push(m); p.d = Math.min(p.d, Math.hypot(m.x - x, m.y - y)); packs.set(k, p); }
  const list = [...packs.values()].sort((a, b) => a.d - b.d), pick = r ? list.filter(p => p.d <= r) : list.slice(0, n);
  for (const p of pick) for (const m of p.ms) if (m.ai) m.ai.aware = true;
  return pick.length;
}
/** a stand of a boss clip: 7 to 8 cells from the boss, inside his wake range (130) */
const REEL_boss = (L0, h) => { const B = ED.boss; return B ? REEL_band(L0, B.x, B.y, 7, 8, 6, 124) : []; };
/** a clear shot from the hero to (x, y): no live foe on the way (a bolt stops at the first it meets) */
function REEL_clear(h, x, y) {
  const dx = x - h.x, dy = y - h.y, l2 = dx * dx + dy * dy || 1, l = Math.sqrt(l2);
  for (const m of ED.foes) { if (!m.alive) continue; const u = ((m.x - h.x) * dx + (m.y - h.y) * dy) / l2; if (u > 0 && u < 1 - 6 / l && Math.abs((m.x - h.x) * dy - (m.y - h.y) * dx) / l < (m.r || 5) + 4) return false; }
  return true;
}
/** can the hero see (x, y) from where he stands (no wall between)? */
function REEL_sees(L0, h, x, y) {
  const d = Math.hypot(x - h.x, y - h.y), n = Math.ceil(d / 6), M = L0.map;
  for (let i = 1; i < n; i++) { const px0 = h.x + (x - h.x) * i / n, py0 = h.y + (y - h.y) * i / n; if (M.solidCell(Math.floor(px0 / T16), Math.floor(py0 / T16))) return false; }
  return true;
}
/** the clips' heroes: the Wanderer unless named (TUNING.md, "Clips") */
const REEL_W = (level, ilvl, rarity, o) => Object.assign({ character: 'wanderer', level, ilvl, rarity }, o);

// 1. THE POWDER VAULTS (depth 1): kegs, and the hero lighting them with an Ember Bolt as foes pass by one
def('scene', 'powder-vaults', { at: 'level', depth: 1, hero: REEL_W(6, 3, [1, 2]), shot: 10,
  stand: L0 => { const k = REEL_cluster(L0, 'keg', 40); return k ? REEL_band(L0, k.x, k.y, 3, 4) : []; },
  prep(L0, h, c) {
    REEL_aware(L0, h.x, h.y, 2);
    BUS.on('skill', e => { if (e.h === h && e.id === 'ember' && c.keg) { c.shot = c.keg; c.keg = null; c.kegT = .8; c.bolts = (c.bolts || 0) + 1; } }, 'level');
  },
  // a keg in sight within 160, a foe by it and none between: once he can act, the Ember Bolt goes alone (the
  // autopilot's own presses wait that step) until it has, or 1.5 s pass; while it winds up he stands, aimed from the
  // hand that throws it (the bolt leaves from there, and the autopilot would turn him to its own foe)
  botStep(c, h, I, dt) {
    const s = h.slots.indexOf('ember'); if (s < 0) return;
    const L0 = ED.L, hold = k => { const [hx, hy] = h.rig.hand('L'), a = Math.atan2(k.y - hy, k.x - hx); for (const b of SLOT_ACTS) { I._p[b] = false; I._d[b] = false; } I.aimAt = [h.x + Math.cos(a) * 30, h.y + Math.sin(a) * 30]; };
    if (c.shot) { if (h.act && h.act.skill === 'ember' && !c.shot.dead) { hold(c.shot); I._p.dodge = false; I.worldMove = [0, 0]; return; } c.shot = null; }
    if ((c.kegT = (c.kegT || 0) - dt) > 0) return;
    const ok = k => k && !k.dead && !(k.fuse >= 0) && Math.hypot(k.x - h.x, k.y - h.y) <= 160 && REEL_sees(L0, h, k.x, k.y);
    let k = ok(c.keg) ? c.keg : null;
    if (!k) for (const t of L0.things) if (t.kind === 'keg' && ok(t) && REEL_clear(h, t.x, t.y) && ED.foes.some(m => m.alive && Math.hypot(m.x - t.x, m.y - t.y) < 30)) { k = t; break; }
    if (!k) { c.keg = null; return; }
    if (c.keg !== k) { c.keg = k; c.kegAt = c.t; }
    if (c.t - c.kegAt > 1.5) { c.keg = null; c.kegT = .5; return; }
    if ((h.act && !(h.act.free || h.act.cancel === 'skill')) || !REEL_clear(h, k.x, k.y)) return;
    hold(k); I.press(SLOT_ACTS[s]); I._d[SLOT_ACTS[s]] = true;
  },
  clip: { secs: 26, plan: 'fight' } });
// 2. THE LANTERN QUARTER (Emberhold) and the town at work: from the forge (Harrow at his anvil) past the waystone, Cobb's
//    stall and Seren's tower to the archway, up the lane of lamps, a pause at each house's door, and there he stays
/** the town's places the clip walks by: the anvil, the waystone, the stall, the tower (null where one is missing) */
function REEL_town(L0) { const k = kind => REEL_near(L0, kind, 0, 0), o = { anvil: k('anvil'), stone: k('waystone'), stall: k('stall'), tower: k('tower') }; return L0.quarter && o.anvil && o.stone && o.stall && o.tower ? o : null; }
def('scene', 'lantern-quarter', { at: 'town', data: { arrive: 'quarter' }, hero: REEL_W(20, 12, [2, 3]), shot: 8,
  stand: L0 => { const T = REEL_town(L0); if (!T) return []; const p = REEL_spot(L0, T.anvil.x + 64, T.anvil.y); return [{ x: p.x, y: p.y, facing: Math.atan2(T.anvil.y - p.y, T.anvil.x - p.x) }]; },
  clip: { secs: 26, plan: 'path', path(L0) {
    const Q = L0.quarter, T = REEL_town(L0); if (!T) return [];
    const at = (x, y, pause, f) => { const p = REEL_spot(L0, x, y); return f ? [p.x, p.y, pause, f.x, f.y] : [p.x, p.y, pause]; };
    const out = [at(T.anvil.x + 64, T.anvil.y, 2, T.anvil), at(T.stone.x + 10, T.stone.y + 40, .5, T.stone), at(T.stall.x, T.stall.y + 40, 1.5, T.stall), at(T.tower.x + 4, T.tower.y + 116, 1.5, { x: T.tower.x + 4, y: T.tower.y + 64 })];
    for (const p of Q.lane.p) out.push([p[0], p[1], 0]);
    const doors = (L0.uses || []).filter(u => u.house && u.x > Q.oldW * T16).sort((a, b) => a.x - b.x);
    for (const u of doors) out.push([u.x, u.y + 10, 1.5, u.x, u.y - 30]);
    return out;
  } } });
// 3. THE SUNDERED BRIDGES (depth 3): across the islands to the waystone
def('scene', 'sundered-bridges', { at: 'level', depth: 3, hero: REEL_W(10, 5), shot: 12,
  stand: L0 => L0.exit ? REEL_band(L0, L0.exit.x, L0.exit.y, 40, 50) : [],
  clip: { secs: 28, plan: 'exit' } });
// 4. THE MOLTEN THRONE (depth 5): the Cinder King
def('scene', 'molten-throne', { at: 'level', depth: 5, hero: REEL_W(16, 8, [2, 3]), shot: 14, stand: REEL_boss,
  clip: { secs: 32, plan: 'fight', pace: [[4, 1], [24, 0]] } });
// 5. THE PROVING GROUNDS: spells and loot, from wave 3 (42 foes), loot x4: a Blink into the pack, then Frost Nova,
//    Bladestorm, Void Rift and Meteor in turn, all at rank 5 (no Chain Lightning: from afar it took the packs before
//    they came near); a wave follows the last foe's fall at once
def('scene', 'proving-grounds', { at: 'proving', diff: { loot: 4 }, shot: 16,
  hero: REEL_W(20, 10, [2, 3], { skills: ['blade', 'meteor', 'blink', 'frostnova', 'voidrift', 'bladestorm'], rank: 5, depth: 8 }),
  prep() { PROVE.wave = 2; PROVE.next = 0; },   // (wave 3 at its first step)
  botStep() { if (!ED.foes.length) PROVE.next = Math.min(PROVE.next, .2); },
  clip: { secs: 30, plan: 'fight' } });
// 6. THE BROOD WARRENS (depth 7): by the nest nearest the middle, every pack within 240 coming, met with steel alone
//    (Whirlwind, Cleave, Leap, Uppercut, Kick: a bolt from afar took the brood before it came near)
def('scene', 'brood-warrens', { at: 'level', depth: 7, hero: REEL_W(14, 7, [1, 2], { skills: ['blade', 'whirlwind', 'cleave', 'leap', 'uppercut', 'kick'] }), shot: 12,
  stand: L0 => { const n = REEL_near(L0, 'nest', L0.w * T16 / 2, L0.h * T16 / 2); return n ? REEL_band(L0, n.x, n.y, 3, 4) : []; },
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 0, 240); },
  clip: { secs: 26, plan: 'fight' } });
// 7. CODEX in the Stilled Clockworks (depth 9): in a time well, two packs coming
def('scene', 'codex', { at: 'level', depth: 9, hero: { character: 'codex', level: 16, ilvl: 8, rarity: [1, 2] }, shot: 12,
  stand: L0 => { const w = REEL_near(L0, 'MKB_well' /* not words */, L0.start.x, L0.start.y); return w ? REEL_band(L0, w.x, w.y, 1, 2) : []; },
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 2); },
  clip: { secs: 26, plan: 'fight' } });
// 8. THE RIME DEEP (depth 6): a rime crystal struck as a pack gathers round it, freezing it solid
def('scene', 'rime-deep', { at: 'level', depth: 6, hero: REEL_W(12, 6), shot: 10,
  stand: L0 => { const c = REEL_rime(L0); return c ? REEL_band(L0, c.x, c.y, 2, 3) : []; },
  prep(L0, h, c) { const r = REEL_rime(L0); if (r) REEL_aware(L0, r.x, r.y, 1); },
  botStep(c, h, I) {
    for (const k of ED.L.things) {
      if (k.kind !== 'rime' || k.dead || !k.hittable || Math.hypot(k.x - h.x, k.y - h.y) > 30) continue;
      let n = 0; for (const m of ED.foes) if (m.alive && Math.hypot(m.x - k.x, m.y - k.y) < 58) n++;
      if (n >= 3) { for (const a of SLOT_ACTS) { I._p[a] = false; I._d[a] = false; } I.aimAt = [k.x, k.y]; I.press('s0'); I._d.s0 = true; return; }   // (the blow alone)
    }
  },
  clip: { secs: 24, plan: 'fight' } });
/** the rime crystal with a pack nearest it */
function REEL_rime(L0) { let best = null, bd = 1e9; for (const t of L0.things) if (t.kind === 'rime' && !t.dead) for (const m of ED.foes) if (m.alive && !m.boss) { const d = Math.hypot(m.x - t.x, m.y - t.y); if (d < bd) { bd = d; best = t; } } return best; }
// 9. THE WEBBED LAIR (depth 10): the Brood Mother, against thrown blades, a Leap, Frost Nova, a war cry and the Echo
def('scene', 'webbed-lair', { at: 'level', depth: 10, hero: REEL_W(24, 12, [2, 3], { skills: ['blade', 'bladethrow', 'leap', 'frostnova', 'warcry', 'echo'] }), shot: 14, stand: REEL_boss,
  clip: { secs: 32, plan: 'fight', pace: [[4, 1], [24, 0]] } });
// 10. THE HOWLING GALLERIES (depth 4): by the gale vent nearest the start, its pack coming down the wind
def('scene', 'howling-galleries', { at: 'level', depth: 4, hero: REEL_W(10, 5), shot: 10,
  stand: L0 => { const v = REEL_near(L0, 'galevent', L0.start.x, L0.start.y); return v ? REEL_band(L0, v.x, v.y, 2, 3) : []; },
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 1); },
  clip: { secs: 26, plan: 'fight' } });
// 11. DAN in the Crimson Rush (depth 12): from the depth's start, the nearest packs coming
def('scene', 'dan', { at: 'level', depth: 12, hero: { character: 'dan', level: 22, ilvl: 11, rarity: [1, 2] }, shot: 12,
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 2); },
  clip: { secs: 28, plan: 'fight' } });
// 12. THE SHUDDERING DESCENT (depth 15): the Deep Wyrm
def('scene', 'shuddering-descent', { at: 'level', depth: 15, hero: REEL_W(30, 16, [2, 3]), shot: 14, stand: REEL_boss,
  clip: { secs: 32, plan: 'fight', pace: [[4, 1], [24, 0]] } });
