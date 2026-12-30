/* =============================================================================
 * PILLARS AND SILK (DESIGN.md, Hands: pillars and silk). Heavy things that answer the use button held (17-hands.js), the engine's words topple and haul (section 34).
 *
 * 1. The placer 'weights'. In the Sundered Bridges an old road stands on end by the brink. Elsewhere a pillar where a Brute might run, two in the ring where a boss charges. A free
 *    approach, never at the price of the way on foot. A charge into it (HVY_charge, the wall checks in 31, 33 and 35, the King's last dash in 36) is still a crash, with its
 *    chance to climb. And he can run a giant he is riding into it (HLD_meets). By hand a short hold: he digs in, it gives and rocks back, he drives it past its balance. The first
 *    heave wakes the neighbours. A blow or letting go before the second loses it. He stumbles on a pace, but can roll or strike at once.
 *    HVY_pillar: st 0 upright, 1 going over, 2 flat. dir away from who pushed, or along the rush itself. What it will hit is marked on the floor. A closed door or a wall stops it.
 *    Whoever is there when it lands takes one blow, its breaker too. Where it reaches the far bank, the fallen drums are a walkable span (changeFloor), elsewhere broken stone.
 * 2. HVY_silk. Before the Brood Mother's own wake distance (90-scenes), a loose end of what she hangs by. Two pulls, down with all his weight. Whoever else runs on to her nest
 *    wakes her as before. Let go early and she springs back up in the first beat of her old entrance. Hold until it parts: she lands on her back, spent (the very same opening
 *    as when she runs into a wall, 35a). No ride in Settings, no silk. Never a new way of doing harm to a boss asleep and out of reach.
 *
 * The host decides the crash, the floor, her waking and her place. The use is his own on every device and the height comes with her body, as in her ordinary drop. The placer's
 * switches are those of 17, a show asks for 'weights' (and for her ride, 'giants'). Knobs in Physics & world. Tests and films: window.__edHeavy. Private names start with HVY_.
 * ============================================================================= */
const HVY = { r: 7, tall: 64, stand: 15.4, tip: .18, fall: .43, ring: '#ffc468', spark: '#fff3be', silk: '#c7fbff', high: 95 };
const HVY_axes = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const HVY_point = (t, a, d, s = 0) => [t.x + Math.cos(a) * d - Math.sin(a) * s, t.y + Math.sin(a) * d + Math.cos(a) * s];
const HVY_cell = t => ({ cx: Math.floor(t.x / T16), cy: Math.floor(t.y / T16) });
const HVY_firm = (L0, x, y) => botWalkable(L0, x, y) && !MOV_solidAt(L0, x, y, 5);
const HVY_near = (t, q, n) => d2(t.x, t.y, q.x, q.y) < n * n;
const HVY_body = (t, h) => h === t.use.who && useAt(h) === t.use;
const HVY_warn = t => { makeNoise({ x: t.x, y: t.y, z: 7, loud: EXE.noise.finish }); RST_noise(t.x, t.y, EXE.noise.finish, 220); };
const HVY_pitch = h => h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1;

/* ---------- the places ---------- */
/** A full step between a solid pillar and the old takeoffs. The far bank of a fallen one may be beside a ring, never on it. */
const HVY_clear = (L0, p, r = 33) => !(L0.WYS || []).some(q => q.ends.some(e => HVY_near(e.from, p, r))) && !(L0.HK_rings || []).some(q => HVY_near(q, p, r));
/** A place by the lip with a firm cell on the far bank. The wider the gap and the further round on foot the better. No old bridge, chain, line, art or captive under it. */
function HVY_bank(L0, R, from) {
  const m = L0.map, w = m.w, tags = m.floorTags, ways = MOV_plan(L0), lines = [...ways.ropes, ...ways.cables].flatMap(q => [q.a, q.b]), list = [];
  const safe = (i, p) => from[i] >= 0 && !tags[i] && !L0.things.some(q => !q.dead && (q.solid || q.use || q.kind === 'MKB_pad') && HVY_near(p, q, (q.r || 5) + 13))
    && lines.every(([x, y]) => !HVY_near(p, { x, y }, 20)) && !L0.runes.some(q => HVY_near(p, q, q.r + 10));
  for (const [x, y, i] of MOV_rims(L0, from)) {
    const p = { x: (x + .5) * T16, y: (y + .5) * T16 };
    if (!safe(i, p) || !HVY_clear(L0, p) || L0.props.some(q => !q.hidden && !q.z && HVY_near(p, q, 10)) || ED.foes.some(q => HVY_near(p, q, q.r + 12))) continue;
    for (const [dx, dy] of HVY_axes) {
      const s = dx + dy * w, back = { x: p.x - dx * T16, y: p.y - dy * T16 };
      if (!safe(i - s, back) || !HVY_clear(L0, back, 20) || tags[i + s] !== 'pit' || !HVY_firm(L0, back.x, back.y)) continue;
      let n = 1; while (n <= 6 && tags[i + s * n] === 'pit' && !m.cells[i + s * n]) n++;
      const j = i + n * s, to = { x: p.x + dx * T16 * n, y: p.y + dy * T16 * n };
      if (n < 2 || n > 6 || !safe(j, to) || !HVY_clear(L0, to, 15) || !HVY_firm(L0, to.x, to.y)) continue;
      const open = [1, -1].every(k => m.walkable(x + k * dy, y - k * dx) && m.walkable(x + k * dy - dx, y - k * dx - dy));
      if (!open) continue;
      const crowded = (L0.mkaLeaps || []).some(q => HVY_near(p, { x: q.mx, y: q.my }, 35)) || [i - dx * w + dy, i + dx * w - dy].some(k => ['bridge', 'span'].includes(tags[k]));
      const score = from[j] - from[i] + n * 2 + (dx ? 12 : 0) + R() - (crowded ? 30 : 0);
      list.push({ ...p, dir: Math.atan2(dy, dx), tall: n * T16, score });
    }
  }
  return list.sort((a, b) => b.score - a.score)[0];
}
/** One pace of room all the way round a pillar in a charging lane. Prefer a pack within its length and leave room for a run-up. */
function HVY_lane(L0, R, m, from, side, close = false) {
  let best = null, score = -Infinity;
  const ring = !!m.boss, c = ring ? L0.rooms[0] : null, x0 = ring ? Math.floor(c.ix) + side * 5 : Math.floor(m.x / T16), y0 = ring ? Math.floor(c.iy) : Math.floor(m.y / T16);
  for (let x = x0 - 5; x <= x0 + 5; x++) for (let y = y0 - 5; y <= y0 + 5; y++) {
    const p = { x: (x + .5) * T16, y: (y + .5) * T16 }, d = Math.hypot(m.x - p.x, m.y - p.y);
    if (x < 1 || y < 1 || x >= L0.w - 1 || y >= L0.h - 1 || from[y * L0.w + x] < 0 || d < (ring ? 68 : 32) || d > (ring ? 192 : 104) || !L0.map.los(m.x, m.y, p.x, p.y)) continue;
    if (!HVY_clear(L0, p)) continue;
    if (!TRS_free(L0, p.x, p.y, 8)) {
      if (!close || ![null, 'slabs'].includes(L0.map.floorTags[y * L0.w + x]) || HVY_near(p, L0.start, 48) || HVY_near(p, L0.exit, 48) || L0.torches.some(q => HVY_near(p, q, 15)) || L0.props.some(q => !q.hidden && !q.z && HVY_near(p, q, 11))) continue;
    }
    if (ED.foes.some(q => HVY_near(p, q, q.r + 11)) || L0.things.some(q => !q.dead && (q.solid || q.use) && HVY_near(p, q, (q.r || 5) + (close ? 13 : 21)))) continue;
    if (!HVY_axes.every(([dx, dy]) => HVY_firm(L0, p.x + dx * T16, p.y + dy * T16))) continue;
    if (![-1, 1].every(k => [-1, 1].every(j => L0.map.walkable(x + k, y + j)))) continue;
    const a = angTo(m, p); if (!close && !HVY_firm(L0, ...HVY_point(p, a, 28))) continue;
    const value = R() - (ring ? Math.hypot(x - x0, y - y0) : Math.abs(56 - d) / 16 - ED.foes.filter(q => HVY_near(q, p, 62)).length);
    if (value > score) { score = value; best = { ...p, dir: a, tall: HVY.tall }; }
  }
  return best;
}
def('placers', 'weights', { last: 2, dressed: true, place(L0, R) {
  if (PTY.vs || L0.depth < 3 || !L0.exit) return;
  const b = ED.boss, mother = b && b.kind === 'broodmother', charge = b && (mother || (b.bossDef.phases || []).some(p => (p.patterns || []).some(id => ['charge', 'scuttle', 'inferno'].includes(id))));
  if (mother) HVY_nest(L0, b);
  const brute = R.shuffle(ED.foes.filter(m => m.kind === 'brute' && !m.boss)), gap = L0.depth === 3 || (L0.mechs || []).includes('chasm');
  if (!charge && !brute.length && !gap) return;
  const from = MKB_bfs(L0, L0.start.x, L0.start.y), put = p => p && HVY_pillar(L0, p.x, p.y, p.dir, p.tall);
  if (gap) put(HVY_bank(L0, R, from));
  if (charge) for (const side of [-1, 1]) put(HVY_lane(L0, R, b, from, side));
  for (const close of [false, true]) for (const m of brute) if (put(HVY_lane(L0, R, m, from, 0, close))) return;
} });

/* ---------- stone ---------- */
/** The far edge of a face takes the weight. There must be room to approach the near face. Snap only a push aimed straight down a row of empty cells. */
function HVY_dir(t, h) {
  const a = angTo(h, t), axis = Math.round(a * 2 / Math.PI) * Math.PI / 2;
  return Math.abs(axis - a) < .47 && ED.L.map.floorAt(...HVY_point(t, axis, T16)) === 'pit' ? axis : a;
}
function HVY_pillar(L0, x, y, dir = 0, tall = HVY.tall) {
  const t = addThing(L0, { kind: 'HVY_pillar' /* not words */, x, y, r: HVY.r, top: tall, tall, dir, st: 0, fall: 0, lean: 0, length: tall, span: 0, solid: true, hittable: false, keep: true, mapColor: HVY.ring,
    update(dt) { HVY_step(t, dt); }, draw(r) { HVY_draw(t, r); } });
  (L0.HVY || (L0.HVY = [])).push(t);
  addUse(L0, { thing: t, fight: true, r: 10, saysHold: true, text: () => TX('heavy.pillar'), verb: () => TX('heavy.push'),
    can(h) { if (t.st || MOV.off || PTY.vs) return false; const p = HVY_point(t, HVY_dir(t, h), -HVY.stand); return HVY_body(t, h) || (HVY_firm(L0, ...p) && ED.L.map.los(h.x, h.y, ...p)); }, hold: h => HVY_shove(t, h) });
  return t;
}
/** Step up to a load, then plant both feet. Keep collision and the lip checks: if the floor goes from under his boots he loses his hold. */
function HVY_set(h, p, dt) {
  const d = Math.hypot(p[0] - h.x, p[1] - h.y), k = d > .01 ? Math.min(1, dt * 125 / d) : 1;
  h.x = lerp(h.x, p[0], k); h.y = lerp(h.y, p[1], k); h.vx = h.vy = 0;
}
/** The first heave lets it rock back. The second goes straight through into the stumble (topple, 1 to 2). */
function HVY_shove(t, h) {
  const a = HVY_dir(t, h), p = HVY_point(t, a, -HVY.stand); let rocked = 0;
  return { secs: TUNE.pillarPush, ring: 0, bare: true, act: { face: a, fresh: true },
    rig(q, u, k) { const v = k < .58 ? k / .58 : (k - .58) / .42; return { topple: Math.max(.001, v), strain: .32 + .66 * k, stow: true, expr: v > .6 ? 'shout' : 'angry' }; },
    tick(q, u, k, dt) {
      HVY_set(h, p, dt); if (ED.net === 'client') { t.NET_own = 0; return; }
      t.dir = a;
      if (k < .12 || k < .61 && rocked || rocked === 2) return;
      rocked++; sfxAt('hnd_stone_grind', t, { pitch: 1.2 }); sfxAt('hnd_heave', h, { pitch: HVY_pitch(h), vol: .7 });
      TRS_quiet(() => { P.dust(h.x, h.y, 0, 3, { speed: 21 }); P.bits(t.x, t.y, 12, 4, ['#676177', '#dba866']); });
      if (ED.net !== 'client') HVY_warn(t);
    },
    done() {
      if (t.st) return; if (ED.net === 'client') t.NET_own = 0;
      HVY_drive(t, null, a, h);
      startAction(h, { name: 'HVY_after' /* not words */, face: a, cancel: 'skill', moveK: 0, fresh: true, rig: { topple: 1, stow: true },
        update(dt) { this.t += dt; const v = this.t / HVY.fall; if (v >= 1) return false;
          this.rig = { topple: 1 + v, stow: true, expr: v < .6 ? 'shout' : 'wince' };
          HVY_set(h, HVY_point(t, a, 6 * E.ease.inOut(clamp((v - .24) / .5, 0, 1)) - HVY.stand), dt); return true; } });
    },
    stop() { if (ED.net === 'client') t.NET_own = 0; if (t.lean > .025 && !t.st) sfxAt('hnd_body_stone', t, { vol: .5 }); }
  };
}
/** What a charge meets. Test the lane as well as his front (the Mother swerves), and let the pattern's existing wall crash handle the body. */
function HVY_charge(m, a) {
  const posts = ED.L && ED.L.HVY; if (!posts || MOV.off || PTY.vs) return false;
  for (const t of posts) if (!t.st && HVY_near(t, m, t.r + m.r + 4) && ED.L.things.includes(t)) {
    const dx = t.x - m.x, dy = t.y - m.y;
    if (dx * Math.cos(a) + dy * Math.sin(a) > 0 && Math.abs(dx * Math.sin(a) - dy * Math.cos(a)) <= t.r + m.r && ED.L.map.los(t.x, t.y, m.x, m.y)) {
      HVY_drive(t, m, a, AI.target(m)); return true;
    }
  }
  return false;
}
/** How far stone can fall before rock breaks it. Leave a grate's cell to the grate even while it is open. */
function HVY_reach(t, a) {
  const m = ED.L.map;
  for (let d = 8; d <= t.tall; d += 2) {
    const [x, y] = HVY_point(t, a, d), i = MKB_idx(ED.L, x, y);
    if (i < 0 || m.cells[i] || (m.blocked[i] && m.floorTags[i] !== 'pit')) return d - 2;
  }
  return t.tall;
}
/** Going. The only time its direction can change while he is working is if somebody beats him to it. */
function HVY_drive(t, m, a, h) {
  if (t.st || ED.net === 'client') return;
  MOV.applied = true; t.st = 1; t.by = h; t.driver = m; t.solid = false; t.mapColor = null; t.dir = a; t.length = HVY_reach(t, a); t.lean = HVY.tip;
  sfxAt('hnd_pillar_go', t, { far: 1.6 }); shake(2); HVY_warn(t);
  handsEvent('broke', { what: 'pillar', of: 'stone', thing: t, by: h });
}
/** Only straight across, from firm rock to firm rock. Send the count: a floor is changed on a client only in the host's word, even for the one who pushed. */
function HVY_span(t) {
  const m = ED.L.map, a = Math.round(t.dir * 2 / Math.PI) * Math.PI / 2;
  if (Math.abs(a - t.dir) > .07 || !botWalkable(ED.L, t.x, t.y)) return 0;
  for (let i = 1; i * T16 <= t.length; i++) {
    const [x, y] = HVY_point(t, a, i * T16);
    if (m.floorAt(x, y) !== 'pit') return i > 1 && HVY_firm(ED.L, x, y) ? i - 1 : 0;
  }
  return 0;
}
function HVY_cross(t) {
  if (!t.span) return;
  const { cx, cy } = HVY_cell(t), dx = Math.round(Math.cos(t.dir)), dy = Math.round(Math.sin(t.dir));
  changeFloor(ED.L, Array.from({ length: t.span }, (_, i) => ({ cx: cx + dx * (i + 1), cy: cy + dy * (i + 1), tag: 'span' /* not words */ })), { force: true, paint: false });
}
/** Only the floor under it, once. His charge gets the first drum on his own head. A fallen pillar never hurts somebody through a wall. */
function HVY_crush(t) {
  const a = t.dir, c = Math.cos(a), s = Math.sin(a), by = t.by || nearestHero(t.x, t.y);
  const under = m => {
    const x = m.x - t.x, y = m.y - t.y, f = x * c + y * s, r = m.r || 4;
    return !m.dead && !(m.z > 11) && (m === t.driver && HVY_near(t, m, t.r + r + 12) || (f >= -r && f <= t.length + r && Math.abs(y * c - x * s) <= t.r + r)) && ED.L.map.los(t.x, t.y, m.x, m.y);
  };
  if (by && TUNE.pillarHit > 0) {
    const hit = m => heroHit(by, TUNE.pillarHit, { tags: ['body', 'aoe'], kb: m === t.driver ? 0 : 135, extra: { ang: a, fells: m !== t.driver && !m.boss } });
    for (const m of ED.foes) if (m.alive && !m.dormant && !m.untargetable && under(m)) dealDamage(m, hit(m));
    for (const p of ED.L.things.slice()) if (p.hittable && under(p)) hitThing(p, hit(p));
  }
  if (TUNE.pillarHurt > 0) for (const q of ED.heroes) if (q.alive && !actPlaced(q.act) && !heroDodges(q, 0) && under(q)) dealDamage(q, { src: null, by, amount: q.maxHp * TUNE.pillarHurt / 100, el: 'phys', kb: 150, ang: a, knockdown: true });
}
/** Where it came down: the sound and a row of grit at the broken joints. */
function HVY_thud(x, y, a, d) {
  sfxAt('hnd_pillar_land', { x, y }, { vol: 1.1, far: 1.6 }); shake(6); game.freeze(.054);
  TRS_quiet(() => { for (let i = 0; i <= d; i += 12) { const [u, v] = HVY_point({ x, y }, a, i);
    P.dust(u, v, 2, 4, { speed: 68, size: 1.4 }); P.bits(u, v, 5, 3, ['#c7b993', '#777086', '#42394c']); } });
  P.ring(x + d * Math.cos(a), y + d * Math.sin(a), 5, 22, HVY.spark, .27);
}
const HVY_rise = (k, from, to) => E.ease.inOut(clamp((k - from) / (to - from), 0, 1));
function HVY_step(t, dt) {
  if (t.st === 2) return;
  if (!t.st) {
    const k = t.use.k;
    t.lean = k > 0 ? .108 * HVY_rise(k, .23, .47) - .093 * HVY_rise(k, .47, .68) + .165 * HVY_rise(k, .68, 1) : approach(t.lean, 0, dt * .85);
    return;
  }
  t.fall = Math.min(1, t.fall + dt / HVY.fall);
  t.lean = lerp(HVY.tip, Math.PI / 2, t.fall ** 2.35);
  if (t.fall < 1 || ED.net === 'client') return;
  t.st = 2; t.length = Math.min(t.length, HVY_reach(t, t.dir)); t.span = HVY_span(t);
  HVY_cross(t); HVY_crush(t); HVY_thud(t.x, t.y, t.dir, t.length); t.by = t.driver = null;
}

/* ---------- the two hands, the loose end and the Mother ---------- */
/** Before the centre of the arena, on the way in. Keep her normal wake distance (130), with room for the whole reach of the prompt on this side of it. */
function HVY_nest(L0, m) {
  for (const d of [158, 166, 176, 186]) for (const side of [-16, 18, -24, 24, 0]) {
    const x = m.x + side, y = m.y + d, p = { x, y }, landing = { x: x + 29, y: y - 16 };
    if (!EXE_open(L0, x, y, 12) || !EXE_open(L0, landing.x, landing.y, m.r + 6) || !L0.map.los(m.x, m.y, x, y) || L0.things.some(t => t.use && HVY_near(t, p, 24))) continue;
    const t = L0.HVY_silk = addThing(L0, { kind: 'HVY_silk' /* not words */, x, y, r: 3, top: 0, landing, keep: true, solid: false, hittable: false, st: 0, k: 0, mapColor: HVY.silk,
      update() {
        if (!m.dormant && !m.HVY_from && !(t.st === 2 && m.act && m.act.name === 'spent') || !m.alive) t.st = 1;
        if (t.st) t.mapColor = null;
      }, draw(r) { HVY_drawSilk(t, r); } });
    // A swing may give way to the silk, as to the stone. An actual fight still costs him the offer.
    addUse(L0, { thing: t, r: 12, fight: true, saysHold: true, text: () => TX('heavy.silk'), verb: () => TX('heavy.haul'),
      can: h => !t.st && m.alive && m.dormant && TUNE.rideGrip > 0 && BRD_on() && (HVY_body(t, h) || !inFight(h)), hold: h => HVY_pull(t, h, m) });
    return t;
  }
}
/** Two distinct catches, a slip between. On the second she rolls in the sling and drops the last arm's length all at once. */
function HVY_drop(k) {
  const one = HVY_rise(k, .15, .43), two = HVY_rise(k, .59, .87), slip = HVY_rise(k, .44, .56), fall = clamp((k - .76) / .24, 0, 1);
  return { along: .75 * one - .08 * slip + .33 * two, lift: HVY.high - 44 * one + 8 * slip - 17 * two - 42 * fall * fall };
}
function HVY_pull(t, h, m) {
  const a = angTo(t, t.landing), p = HVY_point(t, a, -(h.character === 'dan' ? 7 : h.character === 'codex' ? 5.5 : 2.8)); let beat = 0;
  return { secs: TUNE.silkPull, bare: true, ring: 0, act: { face: a, fresh: true },
    rig(q, u, k) { return { haul: Math.max(.001, (k - .13) * 1.8), strain: .4 + .42 * k, stow: true, expr: k > .61 ? 'shout' : 'angry' }; },
    tick(q, u, k, dt) {
      HVY_set(h, p, dt);
      if (ED.net === 'client') { t.NET_own = 0; return; }
      if (!m.HVY_from) m.HVY_from = { x: m.x, y: m.y, facing: m.facing, t };
      t.k = k;
      if (!beat && k > .11 || beat === 1 && k > .64) {
        beat++; sfxAt('hnd_rope', h, { pitch: 1 + beat * .15 }); sfxAt('hnd_heave', h, { pitch: HVY_pitch(h) });
        TRS_quiet(() => P.dust(h.x, h.y, 0, 4, { speed: 24 })); shake(beat);
        if (beat === 1) handsEvent('pulled', { h, what: 'thread', done: false, thing: t });
      }
    },
    done() {
      if (ED.net === 'client') { t.NET_own = 0; return; } if (!m.dormant || !m.alive) return;
      m.x = t.landing.x; m.y = t.landing.y; m.z = m.bstLift = 0; m.vx = m.vy = 0; m.HVY_from = null;
      m.facing = angTo(m, h); m.bst.introDone = m.bst.landed = true; m.bosWoke = true; m.untargetable = false; t.st = 2;
      wakeBoss(m, true); HVY_landed(m); BRD_spends(m); BRD_thread(t.x, t.y, 24);
      handsEvent('pulled', { h, what: 'thread', done: true, thing: t }); game.freeze(.06);
    },
    stop() {
      if (ED.net === 'client') { t.NET_own = 0; return; } if (!m.alive || t.st === 2) return;
      t.st = 3; if (m.dormant) wakeBoss(m); sfxAt('hnd_slip', h, { pitch: 1.35 }); BRD_thread(t.x, t.y, 18);
    }
  };
}
/** Her body, with the same lift as her own drop (33-beasts.js BST_broodTick). On a miss, the first shaking beat of the drop is her climb back to her old place. */
function HVY_lift(m, b, lift) {
  const f = m.HVY_from, t = f.t, q = HVY_drop(t.k), back = m.dormant ? 0 : HVY_rise(b.intro, 0, .36), k = q.along * (1 - back);
  m.x = lerp(f.x, t.landing.x, k); m.y = lerp(f.y, t.landing.y, k); m.facing = f.facing + E.angDiff(f.facing, angTo(t.landing, t)) * k;
  if (back === 1) m.HVY_from = null;
  return lerp(q.lift, lift, back);
}
/** The same eight legs as her fall from a ride. The kick ends with that first opening, even if no one climbs. */
function HVY_mother(m, pose) {
  const t = ED.L && ED.L.HVY_silk; if (!t) return pose;
  const fold = t.st === 2 && m.act && m.act.name === 'spent' ? 1 - HVY_rise(m.act.u, .56, .88) : (m.dormant && t.k > 0 || t.st === 3) ? 1 - HVY_rise(m.bstLift || 0, 6, 47) : 0;
  return fold > 0 ? { ...pose, splay: 0, flip: fold, kick: fold, hurt: fold, fang: .85 } : pose;
}

// This landing is already the opening to climb. The bar names her. Her usual entrance band would hide the hands
// just as the view comes down with her. Let the depth card run out as it would at the start of her roar.
function HVY_landed(m) {
  m.introT = 0; m.bosWoke = true;
  if (UI.card && UI.cardT > .35) UI.cardT = .35;
}
// A stroke already waiting yields to the newer press. Do it as he takes hold, never as another copy asks how he holds it (netStub).
BUS.on('use', ({ h, u, what }) => {
  if (what !== 'hold' || u.thing?.kind !== 'HVY_silk') return;
  h.slotQ = null;
  // The first pull can happen while the depth is still introducing itself.
  if (HUD_reading()) UI.cardT = 0;
}, 'global');
// The landing replaced her own entrance. A viewer who receives the wake before the thing's record must not play a second roar over the rider.
BUS.on('bossWake', ({ m }) => {
  if (ED.net === 'client' && m.kind === 'broodmother' && m.act && m.act.name === 'spent' && ED.L.HVY_silk) HVY_landed(m);
}, 'global');

/* ---------- what can be read from the other bank ---------- */
/** Each drum is an octagon. Project the vertices about the far foot. Its fissure, inset gold bands and the arrows cut into the stone go over with it.
 *  Where the road settles into the floor, draw the paving itself under the walkers. */
const HVY_oct = [[1, -.48], [1, .48], [.48, 1], [-.48, 1], [-1, .48], [-1, -.48], [-.48, -1], [.48, -1]];
function HVY_stone(g, r, t, cover) {
  const a = t.dir, u = t.lean, c = Math.cos(u), s = Math.sin(u), tall = MOV_tall(r.view), h = t.tall, gl = HVY.ring, lit = t.st || t.use.who || Math.sin(game.time * 3) > .55;
  const at = (d, x, y) => r.w(...HVY_point(t, a, t.r + (x - t.r) * c + d * s, y), ((t.r - x) * s + d * c) * tall);
  const ring = (d, w) => HVY_oct.map(([x, y]) => at(d, x * w, y * w));
  const front = (p, q, b) => (q[0] - p[0]) * (b[1] - p[1]) > (q[1] - p[1]) * (b[0] - p[0]);
  const stone = ['#6e6179', '#b39980', '#40384f', '#20182c'], iron = ['#b27b4b', '#f3ca80', '#70432c', '#2d1b24'];
  const face = (z, end, w, col, split) => {
    const lo = ring(z, w), hi = ring(end, w);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, p = lo[i], q = lo[j], b = hi[j], d = hi[i];
      if (!front(p, q, b)) continue;
      const tone = q[1] - p[1] < -.6 ? 2 : 0;
      px.poly(g, [p, q, b, d], col[tone]); px.line(g, ...p, ...q, col[3]); px.line(g, ...d, ...b, col[1]);
      px.line(g, ...p, ...d, col[tone === 0 ? 2 : 3]);
      if (col === stone && end - z > 8) for (let l = 0; l < 4; l++) {
        const u = E.hash2(i + l, z | 0), v = E.hash2(l, (end * 2) | 0);
        px.dot(g, lerp(lerp(p[0], q[0], v), lerp(d[0], b[0], v), u), lerp(lerp(p[1], q[1], v), lerp(d[1], b[1], v), u), l ? col[2] : col[1]);
      }
      if (!split) continue;
      const dot = (v, k) => [lerp(lerp(p[0], q[0], v), lerp(d[0], b[0], v), k), lerp(lerp(p[1], q[1], v), lerp(d[1], b[1], v), k)];
      if (i % 2) { px.line(g, ...dot(.5, .12), ...dot(.5, .87), col[3]); continue; }
      const crack = [[.41, 1], [.64, .75], [.32, .62], [.78, .29], [.47, .18], [.62, 0]].map(l => dot(...l));
      for (let j = 1; j < crack.length; j++) { px.line(g, ...crack[j - 1], ...crack[j], '#291726', 2); px.line(g, ...crack[j - 1], ...crack[j], lit ? gl : '#ed8a45'); }
      px.line(g, ...crack[2], ...dot(.05, .44), gl); px.dot(g, ...crack[3], HVY.spark);
    }
    if (front(hi[0], hi[2], hi[4])) px.poly(g, hi, col[0]);
  };
  face(0, 4, 8.8, stone); face(4, 6, 8, iron);
  const n = Math.max(2, Math.round(h / 18)), block = (h - 13) / n;
  for (let i = 0; i < n; i++) {
    const z = 6 + i * block, drum = () => face(z, z + block, i % 2 ? 6.8 : 7, stone, i < 2);
    if (cover && z < 36) px.blend(g, 1 - cover, 'normal' /* not words */, drum); else drum();
  }
  face(h - 7, h - 5, 7.8, iron); face(h - 5, h - 2, 9, stone); face(h - 2, h, 8, stone);
  const rim = ring(h, 7); if (front(rim[0], rim[2], rim[4])) {
    px.poly(g, rim, '#483748'); px.poly(g, ring(h, 5), lit ? gl : iron[0]); px.poly(g, ring(h, 3.7), '#44374a'); px.poly(g, ring(h, 1.8), HVY.spark);
  }
}
function HVY_road(g, r, t) {
  const n = Math.round(t.length / 8), held = t.span > 0;
  for (let i = 0; i < n; i++) {
    const w = held ? 8 : 4 + 3 * E.hash2(i, 7), k = held ? 0 : (E.hash2(i, 8) - .5) * 9;
    const p = (d, s, z = 0) => r.w(...HVY_point(t, t.dir, i * 8 + d, k + s), z);
    if (held && r.view.isSide) {   // (the top is a single pixel edge on. Keep the full depth of each drum and its light trim visible above the cut)
      const a = p(0, 0, 1), b = p(8, 0, 1), c = p(8, 0, -8), d = p(0, 0, -8);
      px.poly(g, [a, b, c, d], i % 2 ? '#85778b' : '#a29499'); px.line(g, ...a, ...d, '#453450'); px.line(g, ...d, ...c, '#2b2036');
      px.line(g, ...a, ...b, '#e5c792', 2); px.line(g, ...p(1, 0, -1), ...p(1, 0, -5), '#c4b3ac'); px.dot(g, ...p(5, 0, -4), '#68566a');
      continue;
    }
    const q = [p(0, -w), p(8, -w), p(8, w), p(0, w)];
    if (held) for (const j of [-1, 1]) {
      const a = p(0, j * w), b = p(8, j * w), c = p(8, j * w, -8), d = p(0, j * w, -8);
      px.poly(g, [a, b, c, d], i % 2 ? '#584355' : '#655265'); px.line(g, ...a, ...d, '#372438'); px.line(g, ...d, ...c, '#241c32');
      px.line(g, ...p(1, j * w, -1.5), ...p(7, j * w, -1.5), HVY.ring);
    }
    px.poly(g, q.map(u => [u[0], u[1] + 2]), '#262233'); px.poly(g, q, i % 2 ? '#726d80' : '#837b84');
    px.line(g, ...p(0, -w), ...p(0, w), '#41394b'); px.line(g, ...p(1, -w), ...p(1, w), '#ab9d8e');
    px.line(g, ...p(1, -w), ...p(8, -w), held ? HVY.ring : '#473d56'); px.line(g, ...p(1, w), ...p(8, w), held ? '#d28a4f' : '#362639');
    px.line(g, ...p(0, 1), ...p(4, -2), '#483a4c'); px.line(g, ...p(4, -2), ...p(7, 2), '#483a4c');
  }
}
function HVY_draw(t, r) {
  const { x, y } = t;
  if (!r.visible(x, y, 0, t.tall + 14, (t.tall + 14) * MOV_tall(r.view), t.tall + 14)) return;
  if (t.st === 2) {
    const road = g => HVY_road(g, r, t);
    if (r.view.isSide && t.span) r.queue(x, y, 0, road, { gives: true, top: 4, bias: -1, emissive: .24 }); else r.decal(road);
    return;
  }
  const v = r.view, heroes = viewHeroes(r), h = heroes.find(q => q && (useOf(q) === t.use || HVY_body(t, q)));
  const a = t.st || !h ? t.dir : HVY_dir(t, h), len = t.st ? t.length : h ? HVY_reach(t, a) : t.tall;
  // A load within reach belongs on this side view's line through the whole fall. Farther afield it gives way as scenery does.
  const here = v.isSide && r.cut !== null && heroes.some(q => {
    if (!q) return false;
    const d = t.st ? clamp((q.x - x) * Math.cos(a) + (q.y - y) * Math.sin(a), 0, len) : 0;
    return d2(q.x, q.y, ...HVY_point(t, a, d)) < 34 * 34;
  }) && r.shows(x, y, 0);
  const onLine = d => here ? Math.min(d, r.cut - 1) : d;
  r.shadow(x, y, 10, .48);
  if (t.st || h || ED.L.map.floorAt(...HVY_point(t, a, 16)) === 'pit') {
    const signs = g => {
      const mark = t.st ? '#ff8750' : HVY.ring, p = (x, y) => r.w(...HVY_point(t, a, x, r.view.isSide ? 0 : y), r.view.isSide ? 5 + y * .7 : .2);
      if (h || t.st) px.polyDither(g, [p(3, -7), p(len, -7), p(len, 7), p(3, 7)], '#442839', .45, r.ix, r.iy);
      for (let i = 16; i <= len; i += 14) for (const j of [-1, 1]) px.line(g, ...p(i - 4, j * 4), ...p(i, 0), mark);
    };
    if (r.view.isSide) r.queue(x, onLine(y), 0, signs, { gives: true, bias: -1, emissive: .5 }); else r.decal(signs, { emissive: .5 });
  }
  const [u, w] = HVY_point(t, t.dir, t.st ? (t.length * .5) * Math.sin(t.lean) : 0);
  // Seen past its edge, the near shoulder and knuckles lie over the stone. End on, show him through just the drums that hide him.
  // Measure across the picture in world units so zooming in changes neither. The stone itself masks the light from walls behind it.
  const at = v.order(u, onLine(w)); let bias = -.4, cover = 0;
  for (const q of heroes) if (q && HVY_near(t, q, 32) && v.order(q.x, q.y) < at + bias) {
    const apart = Math.abs(v.p(q.x - u, q.y - w, 0)[0]) / v.scale;
    if (apart > t.r && (HVY_body(t, q) || t.st && q.act && q.act.name === 'HVY_after')) bias = v.order(q.x, q.y) - at - .04;
    else cover = Math.max(cover, .34 * (1 - HVY_rise(apart, 11, 18)));
  }
  // A player knocked back well out of pushing range can vanish behind the upper
  // drums. Project the whole height and keep the figure clear on both screens.
  let back = 0;
  if (!t.st && !v.isSide) for (const q of ED.heroes) {
    if (!q.alive || q.dead || HVY_near(t, q, 32) || v.order(q.x, q.y) >= at + bias) continue;
    const [dx, dy] = v.p(q.x - u, q.y - w, 0), apart = Math.abs(dx) / v.scale;
    const above = (q.z || 0) + dy / (v.bz * MOV_tall(v));
    if (apart >= 18 || above > t.tall + 8) continue;
    back = Math.max(back, (1 - HVY_rise(apart, 11, 18)) * (1 - HVY_rise(above, t.tall, t.tall + 8)));
    bias = v.order(q.x, q.y) - at - .04;
  }
  const paint = g => HVY_stone(g, r, t, cover);
  r.queue(u, onLine(w), 0, back ? g => px.blend(g, 1 - .65 * back, 'normal' /* not words */, () => paint(g)) : paint,
    { gives: true, solid: true, hides: cover > 0, bias, top: t.tall });
  if (!t.st) { L.add(x, y, 11, 28, .42, { color: '#ffae44' }); HNB_glint(r, x, y, t.tall * MOV_tall(r.view), game.time + x); }
}
/** The loop at rest. Pulled, the strand runs through the actual gauntlets or claws, up through a fork of the web and on to her sac. */
function HVY_drawSilk(t, r) {
  const m = ED.boss; if (!m || !m.dormant || !TUNE.rideGrip || t.st || !BRD_on()) return;
  const h = t.use.who, k = t.use.k, z = MOV_tall(r.view), x = t.x, y = t.y;
  const rest = [x + 1.4 * Math.sin(game.time * 2), y, 20 + .8 * Math.sin(game.time * 3)], points = h && h.rig ? [h.rig.hand('L'), h.rig.hand('R')].sort((a, b) => a[2] - b[2]) : [];
  const floor = points.length ? points[0] : rest, top = points.length ? points[1] : rest;
  const f = p => r.w(p[0], p[1], p[2] * z), loop = f(floor), high = f(top), knot = f([x, y - 4, 48]), sac = r.w(m.x, m.y, m.bstLift + 8);
  // The loose end wraps over the hands, even with his back to us. On the side cut the waiting loop can otherwise hide behind his head.
  const near = h || r.view.isSide && viewHeroes(r).find(q => q && useOf(q) === t.use);
  const bias = .4 + (near ? Math.max(0, r.view.order(near.x, near.y) - r.view.order(x, y)) : 0);
  if (k > 0) L.add(m.x, m.y, m.bstLift + 6, 85, Math.min(.85, k * 1.6), { color: '#b9e2ff' });
  L.add(x, y, 14, 32, .37, { color: HVY.silk });
  r.queue(x, y, 5, g => {
    const edge = '#201129', silk = (a, b, w = 1, colour = HVY.silk) => { px.line(g, ...a, ...b, edge, w + 2); px.line(g, ...a, ...b, colour, w); };
    const last = f([x - 2, y, 3]), droop = h ? k * 4 : 0;
    let lastKnot = knot; for (let j = 0; j < 3; j++) {
      const u = (j + 1) * .25, p = [lerp(knot[0], sac[0], u), lerp(knot[1], sac[1], u) + (4 - droop) * Math.sin(u * Math.PI)];
      silk(lastKnot, p); lastKnot = p; px.disc(g, ...p, 1.3, '#c7fbff');
    }
    silk(lastKnot, sac); silk(high, knot, 2, h ? HVY.spark : '#ffd677'); silk(loop, high, 1, HVY.ring);
    const knotAt = [knot[0], knot[1] + .4], R = r.view.zoom || 1;
    const jewel = u => [[0, -5], [3.2, -1], [2.1, 2], [0, 4], [-2.1, 2], [-3.2, -1]].map(([dx, dy]) => [knotAt[0] + dx * R * u, knotAt[1] + dy * R * u]);
    px.poly(g, jewel(1.45), edge); px.poly(g, jewel(1), '#ec7949'); px.poly(g, jewel(.57), '#ffdc7e'); px.dot(g, knot[0] - R, knot[1] - R, HVY.spark);
    if (!h) {
      const V = (r.view.zoom || 1) * 1.3;
      for (const i of [-1, 1]) { const p = [loop[0] + 4 * V * i, loop[1] + 6 * V]; silk(loop, p, 2, '#ffc25e'); silk(p, [loop[0], loop[1] + 10 * V], 2, '#ffc25e'); }
      px.disc(g, ...loop, 2 * V, HVY.spark); px.dot(g, ...loop, '#ffffff');
      px.disc(g, loop[0], loop[1] + 6 * V, 2 * V, '#b94b53'); px.dot(g, loop[0], loop[1] + 5 * V, '#ffe693');
    } else {
      silk(loop, last);
      for (const [u, v] of [loop, high]) { px.disc(g, u, v, R * 2.15, edge); px.disc(g, u, v, R * 1.6, HVY.ring); px.dot(g, u - .3, v - .4, HVY.spark); }
    }
  }, { gives: true, top: 42, emissive: .32, bias });
  if (!h) HNB_glint(r, rest[0], rest[1], rest[2] * z, game.time);
}

/* ---------- the other two bodies ---------- */
/** Codex braces the spine and drives both iron covers against the stone, leaves flying. Dan digs a hind claw in, leads with one shoulder, then catches himself with a long step. */
def('moves', 'topple', { entry: 'topple', state: { topple: .65, strain: .7 }, rank: 4, gives: 'none', much: () => 1, rate: [15, 10], instead: ['push', 'hold', 'pose', 'lean', 'crouch'], like: { pose: 'block' },
  codex(x, t, s) {
    const over = clamp(x - 1, 0, 1), push = x < 1 ? HVY_rise(x, .23, .74) : 1 - HVY_rise(x, 1.13, 1.83), out = Math.sin(over * Math.PI), pull = 1 - push;
    return { z: 17.6 - 3 * pull + 3.6 * out, at: [-5 + 5 * push + 4 * out, 0], tilt: [.18 + .55 * push + .16 * out, -.12 * push], turn: -.16 * push, bound: 1,
      hands: [8.5 + 2.2 * push + 2 * out, 4.2 + 7 * out, 20 - 3 * push + 4 * out], palm: [1, -.2, .3], quill: [1, .2, .3], gripL: .86, gripR: .86,
      nod: .42 * push - .3 * out, shut: .6 + .36 * push - .7 * out, mask: [-2, -.6 * push, 1 - push], leaves: [1 + 5 * push, 2, 1], shake: .25 * (s.strain || 0) };
  },
  dan(x, t, s) {
    const over = clamp(x - 1, 0, 1), push = x < 1 ? HVY_rise(x, .23, .72) : 1 - HVY_rise(x, 1.13, 1.86), out = Math.sin(over * Math.PI), claw = 8 + 2 * push + 1.2 * out;
    return { z: 7.7 + push * 2.5 + 1.4 * out, at: [-4 + 3.7 * push + 4 * out, -1], tilt: [.44 + .36 * push + .33 * out, .18 * push], turn: -.26 * push,
      L: [claw, 4.1 + 5 * out, 18.8 - 2.5 * push, -64, 10], R: [claw, 4.5 + 3 * out, 14.5 - 2.5 * push + 4 * out, -62, 11], jaw: .18 + .75 * push, nod: .37 * push,
      footL: [3 + 2 * out, 5, 4 * out], footR: [-6 - 1.8 * push + 2 * out, 6, 0], heel: 32 + 22 * push, tail: [3 - 5 * push, -5 * push, 2], heave: push, shake: .3 * (s.strain || 0) };
  }
});

netFile({ local: { thing: ['HVY_pillar.lean', 'HVY_pillar.fall'] }, makers: { HVY_thud: [() => HVY_thud, f => { HVY_thud = f; }] }, things: {
  HVY_pillar: { read: t => [t.st, netR2(t.dir), t.span, t.length], put(t, v) {
    t.dir = netNum(v[1]); if (!v[0] || t.st === 2) return;
    t.st = v[0]; t.length = clamp(netNum(v[3]), 0, t.tall); t.solid = false; t.mapColor = null;
    if (t.st === 2) { t.lean = Math.PI / 2; t.span = clamp(v[2] | 0, 0, 5); HVY_cross(t); }
  }, step: HVY_step },
  HVY_silk: { read: t => [t.st, netR2(t.k)], put(t, v) { t.st = v[0]; t.k = netNum(v[1]); if (t.st) t.mapColor = null; }, step: null }
} });
window.__edHeavy = { pillar: HVY_pillar, drive: HVY_drive, charge: HVY_charge, span: HVY_span, dir: HVY_dir, point: HVY_point, nest: HVY_nest };
