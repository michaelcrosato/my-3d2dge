/* =============================================================================
 * SOMEBODY IN THE DARK (DESIGN.md, Hands: bringing them back). One placer, delvers, after the rooms, the props, the books and the packs at rest.
 *    L.RSC: { id (54e-lost), kind, x, y (where to use), a (which way he faces), person (the room's RMB_captive), use, done }. One at most.
 *    The book's own gate and windlass, down to their sound, prize and BUS 'freed'. Only the one with a name needs to be brought to the stone.
 *    The other six use the same body and the same event. No new wall, gap, solid thing or foe. Everything on the way in is still there on the way out.
 *    The actions are the player's, on the use button. A standing enemy or a blow can cost him his grip. A second player can come and finish the job.
 *    Where the journey has no home (including the wire's rounds) there is no such person. A show may ask for 'delvers'. window.__edRescue for films and tests.
 * ============================================================================= */
const RSC_kinds = ['gibbet', 'beam', 'ice', 'cell', 'camp', 'silk', 'lip', 'chain'];
const RSC_stands = { gibbet: 15, beam: 12, ice: 24, cell: 18, camp: 18, silk: 17, lip: 7, chain: 19 };
const RSC_ease = (x, a, b) => E.ease.inOut(clamp((x - a) / (b - a), 0, 1));
const RSC_at = (s, d = 0, w = 0, z = 0) => [s.x + Math.cos(s.a) * d - Math.sin(s.a) * w, s.y + Math.sin(s.a) * d + Math.cos(s.a) * w, z];
const RSC_stand = s => RSC_at(s, -RSC_stands[s.kind]).slice(0, 2);
const RSC_firm = (L0, x, y) => HVY_firm(L0, x, y) && !['gear', 'span', 'bridge'].includes(L0.map.floorAt(x, y));
const RSC_room = (L0, page) => (L0.RMB?.rooms || []).find(q => q.page === page);

/* ---------- where they wait ---------- */
/** Even in the same depth a later visit may have quite different rooms. Try the room first. In a barracks the middle of the aisle
 *  lets a quiet player through with a sleeping guard at either elbow. The one in chains is a step below the occupied throne. */
function RSC_inside(L0, kind, W) {
  const q = RSC_room(L0, kind === 'camp' ? 'barracks' : kind === 'chain' ? 'throne' : kind);
  if (!q) return null;
  let s;
  if (kind === 'gibbet' || kind === 'cell') {
    const t = q.cage ? q.cage.wind : q.gate;
    s = { kind, x: t.x, y: t.y, a: q.cage ? t.face + Math.PI : Math.atan2(-t.out[1], -t.out[0]), fixture: t, person: q.who };
  } else if (kind === 'camp' && q.beds) {
    const [x, y] = RMB_at(q, 0, 48);
    s = { kind, x, y, a: q.side === 'W' ? Math.PI : -Math.PI / 2, camp: q.foes[0]?.RST?.P };
  } else if (kind === 'chain' && q.seat) {
    const [x, y, a] = q.seat;
    s = { kind, x: x + 27 * Math.cos(a), y: y + 27 * Math.sin(a), a: a + Math.PI, throne: q.seat };
  }
  if (!s) return null;
  s.door = q.door;
  const p = RSC_stand(s);
  return W.off(...p) >= 0 && botWalkable(L0, ...p) && (s.fixture || RSC_firm(L0, ...p) && RSC_firm(L0, s.x, s.y)) ? s : null;
}
/** The usable part of the picture. The hero's stand, the delver and the steps between them must all fit. In particular the lamp lighter's
 *  shoes come to rest on the near bank. An old piece of rope bridge or a gear is never a bank, however firm it is this step. */
function RSC_fits(L0, s) {
  const test = (d, w) => RSC_firm(L0, ...RSC_at(s, d, w));
  if (!test(0, 0) || !test(-RSC_stands[s.kind], 0) || !test(-8, 0)) return false;
  switch (s.kind) {
    case 'lip': return test(-18, 0) && test(0, -5) && test(0, 5);
    case 'beam': return [-20, -10, 0, 9].every(d => test(d, 15)) && test(0, -16);
    case 'chain': return !!s.throne || test(20, 0);
    default: return test(0, -6) && test(0, 6);
  }
}
/** On bare rock, usually in sight of the straight way. Prefer some distance left to run, and the ice itself to its banks.
 *  Try the dearer questions (foot room, line of sight) on the best candidates only. R belongs to this placer alone. */
function RSC_ground(L0, R, W, kind) {
  const m = L0.map, list = [], lip = kind === 'lip', camp = kind === 'camp', silk = kind === 'silk', sleepers = camp ? ED.foes.filter(RST_sleeps) : [];
  if (camp && !sleepers.length) return null;
  const safe = L0.things.filter(t => !t.dead && !t.hidden && (t.use || t.solid || t.kind === 'MKB_pad'));
  const eggs = L0.things.filter(t => t.kind === 'bst_egg' && !t.dead), props = L0.props.filter(q => !q.hidden && !q.z);
  for (let j = 1; j < m.h - 1; j++) for (let i = 1; i < m.w - 1; i++) {
    if (!m.walkable(i, j)) continue;
    const x = (i + .5) * T16, y = (j + .5) * T16, off = W.off(x, y), tag = m.floorTags[j * m.w + i], p = { x, y }, near = (q, r) => d2(x, y, q.x, q.y) < r * r;
    if (off < 0 || tag && !['slabs', 'ice', 'web'].includes(tag) || near(L0.start, 62) || near(L0.exit, 55) || ED.boss && near(ED.boss, 195)) continue;
    if (lip && !HVY_axes.some(([u, v]) => m.floorTags[(j + v) * m.w + i + u] === 'pit')) continue;
    let who;
    if (camp && !(who = sleepers.find(q => near(q, 38) && m.los(q.x, q.y, x, y)))) continue;
    // The first step toward the child mustn't hatch a brood directly underfoot (33-beasts, BST_egg). Keep attacks and alarms in the player's hands.
    if (eggs.some(q => near(q, 48 + RSC_stands[kind]))) continue;
    if (silk && !HVY_axes.every(([dx, dy]) => m.walkable(i + dx, j + dy))) continue;
    if (!HVY_clear(L0, p) || L0.runes.some(q => near(q, q.r + 12)) || safe.some(t => near(t, Math.min(32, t.r || 5) + 21))) continue;
    if (props.some(q => near(q, 9)) || L0.torches.some(q => near(q, 13)) || ED.foes.some(q => near(q, q.r + 9))) continue;
    const wide = kind === 'beam' || silk, room = wide && (props.some(q => near(q, 39)) || safe.some(q => near(q, 39)) || HVY_axes.some(([dx, dy]) => !m.walkable(i + dx * 2, j + dy * 2))) ? -6 : 0;
    const score = room + R() * 2 - Math.abs(off - 4) * .31 - Math.abs(.4 - W.along(x, y)) * 9 + (tag === 'ice' && kind === 'ice' || tag === 'web' && silk ? 3 : 0);
    list.push({ kind, x, y, i, j, score, camp: who?.RST?.P });
  }
  let best = null, top = -Infinity;
  for (const s of list.sort((a, b) => b.score - a.score)) {
    if (s.score < top) break;
    const seen = W.seen(s.x, s.y), v = s.score - (seen ? 0 : 4);
    if (v <= top) continue;
    // Along the diagonal in a wide space. A hanging body, though, follows the actual lip.
    for (const a of lip ? [0, Math.PI / 2, Math.PI, -Math.PI / 2] : kind === 'beam' ? [.3, Math.PI + .3, 0, Math.PI] : [0, Math.PI, -.46, Math.PI - .46, -Math.PI / 2, Math.PI / 2]) {
      s.a = a;
      if (lip && m.floorAt(...RSC_at(s, 16)) !== 'pit' || !RSC_fits(L0, s)) continue;
      // Penn's cap must be visible at the first sight of the load. Prefer the side of the beam facing the hall.
      const value = v - (kind === 'beam' && Math.cos(a) < 0 ? 2 : 0);
      if (value > top) { best = { ...s }; top = value; }
      break;
    }
  }
  return best;
}
// Wait on the same side that the gate bearer leaves free, then take that lane when the bars rise.
const RSC_lane = (s, h) => h && h.x < s.x - 4 ? 1 : -1;
function RSC_place(L0, R) {
  const [id] = HME_missing(L0);
  if (id === undefined || L0.RSC || !L0.exit) return;
  const W = TRS_way(L0), own = RSC_kinds[id];
  let s = RSC_inside(L0, own, W);
  if (!s && own !== 'gibbet' && own !== 'cell') s = RSC_ground(L0, R, W, own);
  // No cell, or no drop at all in this telling of the level. Nobody stays lost for want of one particular room.
  if (!s) s = RSC_inside(L0, 'cell', W) || RSC_inside(L0, 'gibbet', W) || RSC_ground(L0, R, W, 'beam') || RSC_ground(L0, R, W, 'silk');
  if (!s) return;
  const n = s.person || RMB_captive(L0, s.x, s.y, s.a + Math.PI, { who: id });
  n.who = id; n.rig = HME_rig(id); n.S.name = HME_cast[id].name;
  L0.RSC = Object.assign(s, { id, person: n, rig: n.rig, by: null, done: false, k: 0, t: 0, chip: false });
  n.mapColor = '#ffbd65';
  if (s.fixture) {
    n.firstCall = id === 0 ? TX('rescue.cook', { name: n.S.name }) : id === 3 ? TX('rescue.archer', { name: n.S.name }) : null;
    s.use = s.fixture.use;
    if (s.kind === 'gibbet') s.use.saysHold = true;
    else if (s.fixture.out[1]) n.bars[0] = s.x - 10;
    const draw = s.fixture.draw;
    s.fixture.draw = function(r) { draw.call(this, r); if (s.done) RSC_prize(s, L0, r); };
    const text = s.use.text, verb = s.use.verb;
    s.use.text = h => s.done ? text(h) : RSC_text(s);
    if (s.kind === 'cell') s.use.verb = h => s.done ? verb(h) : TX('chamber.verb.cell');
  } else {
    s.use = RSC_use(L0, s);
    RSC_step(s, 0);
  }
  n.update = dt => {
    if (s.done) { n.st = 4; return; }
    if (s.fixture) {
      s.t += dt;
      if (n.bars && !n.st && s.fixture.out[1] && s.use.who) n.bars[0] = s.x + 10 * RSC_lane(s, s.use.who);
      RMB_captiveStep(n, dt, L0);
    }
    else RSC_step(s, dt);
  };
  n.draw = r => { if (s.fixture) RMB_drawCaptive(n, r); else RSC_draw(s, r); RSC_sign(s, r); };
}
def('placers', 'delvers', { last: 2, dressed: true, place: RSC_place,
  start(L0) {
    const s = L0.RSC; if (!s) return;
    BUS.on('draw', ({ r }) => { if (s.done && !s.fixture) RSC_remains(s, r); }, 'level');
    if (s.done) return;
    // A press for a person takes the place of a stroke queued before it. A fresh stroke still lets go.
    BUS.on('use', ({ h, u, what }) => { if (!s.done && u === s.use && what === 'begin') h.slotQ = null; }, 'level');
    if (s.fixture) BUS.on('step', () => { if (!s.done) RSC_iron(s); }, 'level');
    if (s.kind === 'cell') BUS.on('found', e => {
      // Keep to the side of the bearer they came to the bars on, instead of crossing his silhouette on the way out.
      const n = s.person; if (e.thing !== n || !s.fixture.out[1] || !n.to) return;
      for (const off of [14, 10]) {
        const x = s.x + off * RSC_lane(s, e.h);
        if (RSC_firm(L0, x, n.to[1]) && L0.map.los(n.x, n.y, x, n.to[1])) { n.to[0] = x; break; }
      }
    }, 'level');
    BUS.on('freed', e => {
      const n = s.person; if (s.done || e.thing !== n || e.why !== 'friend') return;
      const h = isHero(e.h) ? e.h : nearestHero(n.x, n.y);
      const p = { x: n.x, y: n.y, facing: n.facing, rig: n.rig, lie: s.lie };
      if (!botWalkable(L0, p.x, p.y)) [p.x, p.y] = RSC_stand(s);
      s.done = true; s.by = h; s.held = false; s.h = null; n.st = 2; n.hidden = true; n.mapColor = n.bubble = null;
      if (!s.fixture) s.use.dead = true;
      DLV_free(L0, s.id, h, p);
    }, 'level');
  }
});

/* ---------- the prize ---------- */
/** The iron is drawn before drawDrops. Reserve both figures in the same per-view stack that kept a flying reward off the captive's speech.
 *  Only the label moves. Even while the arms go up it can be read and clicked, in the usual order. */
function RSC_prize(s, L0, r) {
  const d = L0.DLV;
  if (!d || !d.first || d.gone || d.lost || UI_bare() || !r.visible(d.x, d.y, d.z, 40, 65, 35)) return;
  r.overlay(() => {
    const tl = MOV_tall(r.view), w = 15 * (r.view.zoom || 1);
    for (const b of [d, d.carrier || s.by]) {
      if (!b || !HVY_near(b, d, 64)) continue;
      const [x, y] = r.w(b.x, b.y, 0), top = r.w(b.x, b.y, ((b.z || 0) + (b.head || 26) + 9) * tl)[1] - 10;
      LOT_bubbles.push([x - w, top, 2 * w, y - top + 4]);
    }
  });
}

/* ---------- the press ---------- */
const RSC_verbs = { beam: 'rescue.heave', ice: 'rescue.chip', camp: 'rescue.untie', silk: 'rescue.tear', lip: 'rescue.haul', chain: 'rescue.snap' };
const RSC_text = s => TX('rescue.' + s.kind, { name: HME_cast[s.id].name });
/** Never walk through a shut gate, a wall or a gap to the grip. The lip is the last solid tile, not the place out over it where they hang. */
function RSC_reach(L0, s, h) {
  const [x, y] = RSC_stand(s);
  if (Math.hypot(h.x - x, h.y - y) > 27 || !L0.map.los(h.x, h.y, x, y)) return false;
  for (let k = 1; k <= 5; k++) if (!botWalkable(L0, lerp(h.x, x, k / 5), lerp(h.y, y, k / 5))) return false;
  return RSC_fits(L0, s);
}
function RSC_use(L0, s) {
  const u = { x: s.x, y: s.y, size: 7, r: 15, fight: true, beforeLoot: true, saysHold: true,
    can: h => !s.done && !s.ready && RSC_reach(L0, s, h),
    text: () => RSC_text(s), verb: () => TX(RSC_verbs[s.kind]),
    hold: h => RSC_work(s, h) };
  if (s.kind === 'camp') {
    u.beat = { face: s.a, rig: k => RSC_pose(s, .25 * k), update(dt) { const h = s.use.who; if (h) HVY_set(h, RSC_stand(s), dt); } };
    u.press = h => RSC_snap(s, h);
  }
  return addUse(L0, u);
}
/** A quick jerk breaks the rope, and the silence. Waiting with the use button down costs a little more time but keeps the sleeping pack asleep. */
function RSC_snap(s, h) {
  const a = startAction(h, { name: 'RSC_snap' /* not words */, atUse: s.use, cancel: true, fresh: true, frail: true, moveK: 0, face: s.a, quiet: true, ring: 0,
    rig: RSC_pose(s, .25), update(dt) {
      this.t += dt; const k = this.k = Math.min(1, .25 + this.t * 2.5);
      this.rig = RSC_pose(s, k); RSC_tick(s, h, k, dt);
      if (k < 1) return true; s.ready = h; return false;
    }, end() { MOV_sheathe(h, this, false); } });
  MOV_sheathe(h, a, true); h.slotQ = null; s.snap = true; return true;
}
function RSC_work(s, h) {
  const k = s.kind, first = s.chip ? .5 : k === 'camp' ? .25 : 0, t = k === 'camp' ? TUNE.rescueQuiet : k === 'beam' || k === 'lip' ? TUNE.rescueLift : TUNE.rescueBreak * (1 - first);
  const at = u => first + (1 - first) * u;
  return { secs: t, bare: true, ring: 0, act: { face: s.a, quiet: true, fresh: true, placed: true },
    rig: (q, u, f) => RSC_pose(s, at(f)),
    tick(q, u, f, dt) { s.snap = false; RSC_tick(s, h, at(f), dt); },
    done() { s.ready = h; },
    stop() { if (s.k > .25) sfxAt('hnd_slip', h, { pitch: 1.3, vol: .55 }); } };
}
/** The same motion drives the wrists and the load. There is a second little dip at the knees just before he throws his weight back. */
function RSC_beam(k) {
  const lift = clamp((k - .1) / .44, 0, 1), out = RSC_ease(k, .79, 1), held = Math.sin(lift * 2.5) * Math.sin(49 * k);
  const z = 6 + .96 * GAT_along_(GAT_LIFT, lift) + .43 * held * lift;
  return { bear: .001 + lift + out * .95, grip: RSC_ease(k, .06, .16) * (1 - RSC_ease(k, .79, .88)),
    z: lerp(z, 6, out * out), d: lerp(lerp(-12, -6, RSC_ease(k, 0, .15)), -4.4, RSC_ease(k, .27, .5)) - 5 * out };
}
function RSC_lip(k) {
  const catch1 = RSC_ease(k, .1, .33), drag = RSC_ease(k, .28, .82), slip = Math.sin(Math.PI * RSC_ease(k, .48, .62)), over = RSC_ease(k, .6, .94);
  const d = 6.8 - 10 * drag, z = 1.2 + 2.5 * catch1 + 12 * drag - 2 * slip;
  return { d, z, grip: RSC_ease(k, .16, .32) * (1 - RSC_ease(k, .78, .97)), feet: -7 - 8 * over, body: 12 - 14.5 * over, up: -18.5 + 18.5 * drag - 2 * slip };
}
function RSC_knot(s, k) {
  const tear = s.kind === 'silk', turn = Math.sin(Math.PI * k * 5), shift = RSC_ease(k, .34, .67), back = RSC_ease(k, .72, .94);
  const d = tear ? -5 - 2.5 * shift : -6 - 2.6 * shift + .35 * turn, z = tear ? 14.5 + Math.sin(Math.PI * k) * 3 : 9 + 3.5 * shift - back;
  return { d, z, w: 1.4 + (tear ? 6 : 1.6) * shift + 4 * back, twist: tear ? .64 * turn + 4.5 * shift : 1.4 * turn, grip: RSC_ease(k, .1, .28) * (1 - RSC_ease(k, .76, .89)) };
}
function RSC_pose(s, k) {
  const r = { bare: true, stow: true, expr: k < .65 ? 'angry' : 'shout' };
  if (s.kind === 'ice') { r.ironBeat = Math.max(.001, k > .5 ? (k - .5) * 2 : k * 2); return r; }
  const beam = s.kind === 'beam', lip = s.kind === 'lip', b = beam ? RSC_beam(k) : lip ? RSC_lip(k) : RSC_knot(s, k);
  if (beam) { r.bear = b.bear; r.strain = .42 + .44 * k; }
  else if (s.kind === 'silk') { r.pull = 8 + 3 * Math.sin(Math.PI * k); r.strain = .4 + .5 * k; }
  else {
    const knot = s.kind === 'camp';
    r.rescueTug = knot ? Math.max(.001, Math.min(.215, k) + .022 * Math.sin(k * 8) - .15 * RSC_ease(k, .76, 1)) : Math.max(.001, k);
    if (knot) r.expr = null;
  }
  for (const j of [-1, 1]) {
    const p = RSC_at(s, beam ? 0 : b.d, j * (beam ? 4.6 : lip ? 4 : b.w), b.z + (b.twist || 0) * j);
    Object.assign(r, E.contact(j > 0 ? 'handR' : 'handL', p, b.grip));
  }
  return r;
}
function RSC_tick(s, h, k, dt) {
  const held = s.h === h && s.held, old = held ? s.k : 0, what = s.kind;
  if (!held) { sfxAt('hnd_grip', h, { pitch: HVY_pitch(h), vol: .6 }); s.h = h; }
  s.held = true; s.k = k; h.drift = null;
  const d = what === 'beam' ? RSC_beam(k).d : what === 'lip' ? RSC_lip(k).feet : -RSC_stands[what];
  HVY_set(h, RSC_at(s, d), dt);
  const on = p => old < p && k >= p;
  if (what === 'beam' && on(.21) || what === 'lip' && on(.35)) {
    sfxAt('hnd_heave', h, { pitch: HVY_pitch(h), vol: .85 });
    TRS_quiet(() => P.dust(h.x, h.y, 0, 4, { speed: 18 }));
    if (what === 'beam') { sfxAt('hnd_body_wood', s); HVY_warn(s); }
  }
  if (what === 'beam' && on(.98)) {
    sfxAt('hnd_gate_land', s); shake(2); TRS_quiet(() => P.dust(s.x, s.y, 0, 12, { speed: 39 }));
  }
  if (what === 'ice' && (!s.chip && on(.305) || on(.805))) {
    const final = s.chip; s.chip = true; s.flash = 1;
    sfxAt('hnd_ice_break', s, { pitch: final ? .76 : 1.4, vol: final ? .95 : .65 }); shake(final ? 2.7 : 1.4);
    TRS_quiet(() => { P.bits(s.x, s.y, 16, final ? 32 : 9, ['#5894dd', '#a1eaff', '#eafeff']); P.impact(...RSC_at(s, -7, 0, 17), 6, '#adffff'); }); HVY_warn(s);
  }
  if (what === 'silk' && on(.35)) sfxAt('hnd_rope', s, { pitch: 1.3 });
  if (what === 'chain' && on(.37)) sfxAt('hnd_chain', s, { vol: .5 });
  if ((what === 'chain' || what === 'silk' || what === 'camp') && on(.76)) {
    const loud = what === 'chain' || what === 'camp' && s.snap;
    sfxAt(what === 'chain' ? 'hnd_lock' : 'hnd_rope_snap', s, { vol: loud ? 1 : .32, pitch: what === 'silk' ? 1.6 : .82 });
    if (loud) { HVY_warn(s); shake(1.5); }
    TRS_quiet(() => {
      if (what === 'chain') P.sparks(s.x, s.y, 10, 14, null, { color: '#ffc555' });
      else P.bits(s.x, s.y, 13, what === 'silk' ? 18 : 5, what === 'silk' ? ['#e5faff', '#9fa9bd'] : ['#c8924c', '#e5b050']);
    });
  }
}

/* ---------- two bodies on one clock ---------- */
/** He drops his weight into the catch, sinks a second time as it starts to slip, then draws back in one long pull.
 *  In the camp, the same bend over the knot, without the shout. Section 11j has both hands on it. */
E.gesture('rescueTug', { rank: 'move', word: v => v, legs: true, fade: .04, out: .13,
  beats: [['ready', .05], ['low', .16], ['reach', .13], ['brace', .14], ['slip', .08], ['draw', .2], ['back', .09], ['rest', .15]],
  poses: {
    ready: { hips: [0, 0, -.06], bend: [.18, 0, .04], handR: [.46, .16, -.6], handL: [.45, .17, -.46], head: [.15, .05] },
    low: { hips: [-.08, -.05, -.35], bend: [.67, -.09, .15], handR: [.66, .07, -.43], handL: [.59, .2, -.47], head: [.3, .06] },
    reach: { hips: [.12, -.04, -.53], bend: [1.1, .1, .12], handR: [.93, .02, -.36], handL: [.95, .04, -.33], head: [.38, -.18] },
    brace: { hips: [-.04, -.07, -.43], bend: [.72, -.1, -.12], handR: [.84, .12, -.39], handL: [.8, .12, -.29], head: [.19, -.12] },
    slip: { hips: [.05, -.12, -.49], bend: [.94, -.04, -.16], handR: [.91, .07, -.44], handL: [.95, .03, -.38], head: [.28, -.06] },
    draw: { hips: [-.11, -.05, -.13], bend: [.07, -.09, -.12], handR: [.7, .06, -.31], handL: [.69, .13, -.27], head: [.26, .06] },
    back: { hips: [-.04, .02, -.09], bend: [-.24, -.09, -.14], handR: [.41, .12, -.17], handL: [.51, .24, -.03], head: [-.03, -.06] },
    rest: { hips: [0, 0, -.19], bend: [.4, .02, -.11], handR: [.49, .22, -.41], handL: [.67, .21, -.41], head: [.17, -.09] }
  } });
def('moves', 'rescue_tug', { word: 'rescueTug', entry: 'rescueTug', state: { rescueTug: .34 }, rank: 4, rate: [23, 13], gives: 'none', like: { pose: 'crouch' },
  codex(k, t, s) {
    const low = RSC_ease(k, 0, .26) - RSC_ease(k, .56, .78), lean = Math.sin(Math.PI * RSC_ease(k, .59, .98)), slip = Math.sin(Math.PI * RSC_ease(k, .45, .63));
    const hand = [6 + 6 * low, 6, 17 - 12 * low + 4 * lean];
    return { z: 17 - 9 * low - 2 * slip + 4 * lean, at: [-1 + 4 * low - 3 * lean, 0], tilt: [.19 + .71 * low - .54 * lean, .14 * slip], nod: .33 * low, wide: .27 + .44 * low,
      shut: .55 * low + .4 * slip - .3 * lean, leaves: [-3 + 7 * lean, 3 + 5 * slip, 0], halo: [4 * lean, 2 + 5 * slip, -.3 * lean], L: hand, R: hand, gripL: .88, gripR: .95, quick: 5 };
  },
  dan(k) {
    const low = RSC_ease(k, 0, .27) - RSC_ease(k, .58, .86), lean = Math.sin(Math.PI * RSC_ease(k, .73, 1)), slip = Math.sin(Math.PI * RSC_ease(k, .45, .61));
    const hand = [6 + 6 * low, 6, 16 - 13 * low + 3 * lean, 14, 64];
    return { z: 11 - 4 * low - slip + 1.3 * lean, at: [-1.3 + 1.8 * low - 1.2 * lean, .4 * slip], tilt: [.46 + .46 * low - .48 * lean, -.08 * slip], L: hand, R: hand, heave: low, nod: .15 + .18 * low - .3 * lean,
      footL: [3.5, 5.3, 0], footR: [-4.5, 5.4, 0], heel: 32 + 20 * low, jaw: .25 + .5 * lean, tail: [3 + 4 * lean - 4 * low, 2 * slip, 2] };
  }
});
/** On the lip one arm waves at a time. In the pull, hands on opposite bodies share a point from the catch through the slip. */
function RSC_hangs(s, n, r) {
  const k = s.k, b = RSC_lip(k);
  [n.x, n.y, n.z] = RSC_at(s, b.body, 0, b.up);
  if (k < .69) { r.hang = true; r.hangZ = Math.max(1, b.z - n.z); }
  else { r.crouch = 1 - RSC_ease(k, .73, .99); r.lean = 1 - k; }
  for (const j of [-1, 1]) {
    const wave = j < 0 && k === 0 ? Math.max(0, Math.sin(s.t * 4)) * 3.8 : 0;
    Object.assign(r, E.contact(j < 0 ? 'handR' : 'handL', RSC_at(s, b.d, 4 * j, b.z + wave), 1 - RSC_ease(k, .84, .98)));
  }
  r.expr = k < .5 ? 'shout' : 'wince'; s.lie = 'up';
}
function RSC_step(s, dt) {
  const n = s.person, h = s.h;
  s.t += dt;
  if (dt && !s.k && !s.held && !n.bubble && !ED.heroes.some(q => HVY_near(q, s, 420))) return;
  s.flash = Math.max(0, (s.flash || 0) - dt * 6);
  if (s.held && !s.ready && (!ED.heroes.includes(h) || useAt(h) !== s.use)) { s.held = false; s.h = null; }
  if (!s.held) s.k = Math.max(0, s.k - 3.5 * dt);
  const k = s.k, r = { facing: n.facing, frame: true, expr: 'wince' };
  if (s.kind === 'lip') RSC_hangs(s, n, r);
  else if (s.kind === 'beam') {
    const x = n.x, y = n.y, crawl = RSC_ease(k, .27, .86);
    [n.x, n.y] = RSC_at(s, 1 - 21 * crawl, 15); s.lie = 'face';
    Object.assign(r, { crawl: true, prone: 'low', vx: dt ? (n.x - x) / dt : 0, vy: dt ? (n.y - y) / dt : 0, expr: crawl < .1 ? 'wince' : 'shout' });
  } else if (s.kind === 'ice') {
    r.frozen = 1 - RSC_ease(k, .8, .95); r.cold = k > .8 ? .9 : 0;
  } else if (s.kind === 'silk') {
    const sway = (1 - RSC_ease(k, 0, .32)) * Math.sin(s.t * 2.9) * 1.4;
    [n.x, n.y, n.z] = RSC_at(s, 0, sway, (8 + .25 * Math.abs(sway)) * (1 - RSC_ease(k, .72, .96)));
    r.sit = k < .83; r.doze = k < .64; r.expr = k < .64 ? 'asleep' : 'shout'; s.lie = 'up';
  } else {
    r.sit = true; s.lie = 'seat'; r.expr = s.kind === 'camp' ? 'worry' : 'wince';
    const b = RSC_knot(s, k), up = Math.sin(s.t * 2.6) * .5 * (1 - b.grip);
    for (const j of [-1, 1]) Object.assign(r, E.contact(j > 0 ? 'handL' : 'handR', RSC_at(s, b.d + .8, 1.1 * j, b.z + up), 1 - RSC_ease(k, .78, .95)));
  }
  if (n.bubble && ((n.bubble.t -= dt) <= 0 || s.held)) n.bubble = null;
  if (dt && !n.seen && !s.held && (s.id === 1 || s.id === 7) && ED.heroes.some(q => HVY_near(q, n, 105) && ED.L.map.los(q.x, q.y, n.x, n.y))) {
    n.seen = true; RMB_say(n, s.id === 1 ? 'rescue.map' : 'rescue.bell', 2.2);
  }
  n.rig.update(dt, n.rigState = Object.assign(r, { x: n.x, y: n.y, z: n.z }));
  if (s.held && h && useAt(h) === s.use) RSC_hold(s, h);
  if (!s.ready) return;
  // The step of the person, after the hero's step. The hold has ended and the next action belongs to the reunion.
  n.by = s.ready;
  handsEvent('found', { h: n.by, what: 'captive', thing: n });
  handsEvent('freed', { thing: n, by: n.by, why: 'friend' });
}
window.__edRescue = { stand: RSC_stand, at: RSC_at, beam: RSC_beam, lip: RSC_lip, knot: RSC_knot, load: RSC_load, pick: RSC_pick };

/* ---------- what tells you there is somebody there ---------- */
/** A call from the cage can rise behind the little map or right out of the picture. Give it the tavern's
 *  edges, in sight of the speaker only. Leave room below a tip, even on the first frame before it has a box. */
function RSC_speech(r, x, top, w, h) {
  let y = top;
  if (NT.top.length && !NT_card()) {
    const b = NT.rect, F = UI.frame, split = SPL.on && SPL_feed(game.W - F.l - F.r);
    const first = F.t + (split ? split.y : 28 + UI_up() + HUD_under());
    y = Math.max(top, first + UI_lh(10) + 2, b ? b[1] + b[3] - 6 : 0);   // the swipe box includes eight pixels below the lines
  }
  const box = TVN_speech(r, x, y, w, h);
  if (box[1] > top + 8) {   // a line pushed down over the face: speak from the side
    const gap = w / 2 + 6 + 10 * (r.view.zoom || 1);
    for (const side of [1, -1]) {
      const [a, b] = TVN_speech(r, x - side * gap, y, w, h);
      if (side * (x - a - w / 2) >= gap - .5) return [a, b, side];
    }
  }
  return box;
}
E.addAssets({ set: 'rsc', format: 1, shapes: {
  beam: { mats: { d: '#532a20 planks', w: '#92512b planks', g: '#df9651', i: '#47475b metal', b: '#c89a50 metal' }, parts: [
    ['box', 'w', [0, 0, .3], [47, 6.8, 5.6]], ['box', 'd', [0, 2.9, 0], [48, 1.2, 1.8]], ['box', 'g', [0, 2.95, 5.1], [47, .9, .9]],
    ['box', 'd', [-22, 0, .3], [7, 4, 2.8]], ['box', 'w', [22, -1, 3], [6, 2.8, 1.9]],
    ...[-18, -6, 6, 18].flatMap(x => [['box', 'i', [x, 0, -.3], [2.5, 7.8, 6.7]], ['ball', 'b', [x, -3.8, 3], .8], ['ball', 'b', [x, 3.8, 3], .8], ['ball', 'b', [x, 0, 6.6], .8]]) ] },
  block: { mats: { a: '#69546a bricks', b: '#968793 speck amount=.1' }, parts: [
    ['box', 'a', [0, 0, 0], [9, 9, 2.7]], ['box', 'b', [1, -.4, 2.7], [7, 8, 3.2]], ['box', 'a', [-4.8, 3.5, 0], [4.6, 6, 1.7]] ] }
} });
const RSC_line = (g, p, q, c, w = 1) => px.line(g, p[0], p[1], q[0], q[1], c, Math.max(1, Math.round(w)));
const RSC_W = (s, r) => (d, w, z = 0) => { const [x, y] = RSC_at(s, d, w); return r.w(x, y, z * MOV_tall(r.view)); };
/** A figure with both hands up. The same tiny brass badge stands at a dark doorway and over the person inside it.
 *  A light at the actual grip, too: the cook is far out over the dark, the handle on this bank. */
function RSC_badge(r, x, y, z, t, color) {
  const tl = MOV_tall(r.view);
  r.queue(x, y, z * tl, g => {
    const [X, Y] = r.w(x, y, (z + 1.2 * Math.sin(t * 3.8)) * tl), f = r.view.zoom || 1, p = (u, v) => [X + u * f, Y + v * f];
    const triangle = w => [[0, -6], [5.2, -2], [4.6, 2], [0, 6.6], [-4.6, 2], [-5.2, -2]].map(([a, b]) => p(a * w, b * w));
    px.poly(g, triangle(1.23), '#251727'); px.poly(g, triangle(1), '#ffca64'); px.poly(g, triangle(.82), '#512737');
    px.disc(g, ...p(0, -1.7), 1.25 * f, '#fff6cd');
    for (const b of [-1, 1]) RSC_line(g, p(0, 1.4), p(b * 3.1, -1), '#fff4c2', f);
    RSC_line(g, p(0, 1.4), p(0, 3.3), color, 2 * f);
  }, { emissive: .94, bias: 30 });
}
function RSC_sign(s, r) {
  const n = s.person, p = HME_cast[s.id];
  if (s.done || !r.visible(s.x, s.y, 0, 116, 110, 90)) return;
  if (s.door && (s.kind === 'chain' || s.kind === 'camp') && viewHeroes(r).some(h => h && Math.hypot(h.x - s.door[0], h.y - s.door[1]) < 120 && !HVY_near(h, s, 80))) {
    RSC_badge(r, ...s.door, 24, s.t, p.color);
    L.add(...s.door, 14, 38, .47, { color: '#ffe196' });
  }
  const close = viewHeroes(r).some(h => h && (HVY_near(h, s, 165) || HVY_near(h, n, 165)));
  if (!close) return;
  const lit = s.kind === 'lip' ? '#afeefa' : s.kind === 'ice' ? '#8fe9ff' : '#ffcc83';
  L.add(n.x, n.y, Math.max(8, n.z + 14), 55, .52 + .08 * Math.sin(s.t * 4.4), { color: lit });
  if (s.held || s.use.who || n.st || (n.bubble && !UI_bare())) return;
  const z = Math.max(n.z + 33 * n.rig.o.size, 18);
  RSC_badge(r, n.x, n.y, z, s.t, p.color);
  if (UI_bare() || UI.modal || !r.visible(n.x, n.y, n.z)) return;
  r.overlay(g => {
    const [x, y] = r.w(n.x, n.y, z * MOV_tall(r.view)), tf = UI_tf({ align: 'center', outline: '#140e20' });
    E.font.text(g, p.name, x, y - 15 - UI_up(tf) * 2, '#ffe39b', tf);
  });
}
/** The height in the pose is what he tries for. The underside actually rests on the two palms, however soon the elbows lock. */
function RSC_load(s) {
  const b = RSC_beam(s.k), a = [s.x, s.y, b.z];
  if (!s.held || !b.grip) return a;
  const r = s.h.rig;
  return E.V3.lerp(a, E.V3.lerp(r.hand('L'), r.hand('R'), .5), b.grip);
}
function RSC_wood(s, r) {
  const [x, y, z] = RSC_load(s);
  for (const j of [-1, 1]) {
    const [x, y] = RSC_at(s, 0, j * 21);
    r.shape('rsc:block', x, y, 0, { facing: s.a + .13 * j, hides: false });
  }
  r.shape('rsc:beam', x, y, (z - .6) * MOV_tall(r.view), { facing: s.a, hides: false, bias: 2 });
}
/** Forge stroke, now against a frozen seam. Its head is on the dark notch at the impact, the heel follows where each hero's grip actually went. */
function RSC_pick(s) {
  const h = s.h, [x, y] = RSC_at(s, -7), u = s.k > .5 ? (s.k - .5) * 2 : s.k * 2;
  return h && s.held ? TRN_geom({ a: { x, y }, n: s.person }, { h, u }) : null;
}
function RSC_crystal(s, r) {
  const p = RSC_W(s, r), z = r.view.zoom || 1, gone = RSC_ease(s.k, .805, .95);
  const cone = (g, front) => {
    if (gone >= 1) return;
    const high = (d, w, h) => p(d, w, h * (1 - gone)), apex = high(2, 1, 36);
    const vertex = (j, rad, h) => high(Math.cos(j * TAU / 7) * rad, Math.sin(j * TAU / 7) * rad, h);
    for (let j = 0; j < 7; j++) {
      const a = (j + .5) * TAU / 7 + s.a;
      if ((Math.cos(a) * r.view.fx + Math.sin(a) * r.view.fy > 0) !== front) continue;
      const A0 = vertex(j, 10, 0), B0 = vertex(j + 1, 10, 0), c = vertex(j + 1, 8, 25), d = vertex(j, 8, 25);
      px.blend(g, front ? .21 : .72, 'normal', () => {
        px.poly(g, [A0, B0, c], '#52daff'); px.poly(g, [A0, c, d], '#326dc9'); px.poly(g, [c, d, apex], j % 2 ? '#b5faff' : '#63b5ed');
      });
      RSC_line(g, A0, B0, '#a9ffff', z); RSC_line(g, c, apex, '#d6fbff', z);
      if (!front || j % 3) RSC_line(g, A0, d, j % 2 ? '#aaefff' : '#529ada', z);
    }
    if (front && s.chip) {
      const path = [[-7, 0, 17], [-8, -3, 14], [-9, -1.4, 12], [-7, -5, 6], [-8, -3, 1]];
      for (let i = 1; i < path.length; i++) {
        const a = high(...path[i - 1]), b = high(...path[i]);
        RSC_line(g, a, b, '#245378', 2.4 * z); RSC_line(g, a, b, '#d3fbff', z);
      }
      RSC_line(g, high(-7, 0, 17), high(-7, 4, 23), '#edffff', z);
    }
  };
  r.queue(s.x, s.y, 0, g => cone(g, false), { gives: true, bias: -11 });
  r.queue(s.x, s.y, 0, g => cone(g, true), { gives: true, bias: 11, emissive: .4 + s.flash * .5 });
  if (!s.held) HNA_spark(r, ...RSC_at(s, -7, 0, 17.2 * MOV_tall(r.view)), s.t, 1.8);
  else r.queue(s.x, s.y, 0, g => {
    const { grip, head } = RSC_pick(s), u = r.w(...grip), v = r.w(...head), dx = v[0] - u[0], dy = v[1] - u[1], d = Math.hypot(dx, dy) || 1;
    const side = n => [v[0] + n * dy / d * z, v[1] - n * dx / d * z];
    RSC_line(g, u, v, '#291820', 3 * z); RSC_line(g, u, v, '#d68b43', 1.3 * z);
    RSC_line(g, side(-1.8), side(1.9), '#23172a', 4.3 * z); RSC_line(g, side(-1.7), side(1.7), '#606980', 2.8 * z);
    RSC_line(g, side(-1.7), side(1.7), '#c5dcdf', z); px.disc(g, ...v, z, '#eba02f');
  }, { bias: 28 });
}
/** The cocoon hangs by a fork of spun silk. A loop at the front. It comes apart in two skirts stretched between his hands and the crown. */
function RSC_web(s, r) {
  const n = s.person, k = s.k, tl = MOV_tall(r.view), v = r.view.zoom || 1, q = RSC_W(s, r);
  const p = (d, w, z) => { const [x, y] = RSC_at(s, d, w); return r.w(x + n.x - s.x, y + n.y - s.y, (z + n.z) * tl); };
  const split = RSC_ease(k, .38, .78), letGo = RSC_ease(k, .74, .96);
  const strand = (g, a, b, width, color) => { RSC_line(g, a, b, '#443956', width * v + 1.5); RSC_line(g, a, b, color, width * v); };
  r.queue(s.x, s.y, 0, g => {
    const knot = p(0, 0, 17);
    for (const j of [-1, 1]) {
      const e = q(1, 23 * j, 49), u = q(0, 8 * j, 32);
      strand(g, knot, e, 1, '#a1a6ce'); strand(g, u, q(17, j * 20, 28), 1, '#7c83ae');
      strand(g, p(0, 0, -2), p(0, 7 * j, 8), 2.6, '#b2c1db'); strand(g, p(0, 7 * j, 8), knot, 2.2, '#e4eaff');
    }
  }, { gives: true, bias: -8 });
  r.queue(s.x, s.y, 0, g => {
    const loop = p(-5, 0, 6.5);
    for (const j of [-1, 1]) {
      let tip = p(-5, j * 1.4, 6);
      if (s.held) {
        const grip = r.w(...TWL_seen(s.h, s.h.rig.hand(j < 0 ? 'L' : 'R'))), on = RSC_ease(k, .06, .27);
        tip = [lerp(tip[0], grip[0], on), lerp(tip[1], grip[1], on)];
      }
      const tail = [lerp(tip[0], loop[0] + 11 * j * v, letGo), lerp(tip[1], loop[1] + 11 * v, letGo)];
      for (let i = 0; i < 4; i++) {
        const a = p(-2, 6.1 * j, (7.4 - i * 2.3) * (1 - letGo)), loose = p(-5.4, j * (4.9 * split - .5), (5.1 - i * 1.9) * (1 - letGo));
        const b = [lerp(loose[0], tail[0], split * .86), lerp(loose[1], tail[1] + i * v, split * .86)];
        strand(g, a, b, i % 2 ? 1.1 : 1.65, i % 2 ? '#afb7d9' : '#efffff');
      }
      strand(g, p(-2, j * 5, 7 * (1 - letGo)), tail, 1.6, '#e0f1ff');
    }
    if (k < .23) px.disc(g, ...loop, 1.9 * v, '#ffe0a0');
  }, { gives: true, bias: 15, emissive: .17 });
}
function RSC_bindings(s, r) {
  const camp = s.kind === 'camp', p = RSC_W(s, r), v = r.view.zoom || 1, b = RSC_knot(s, s.k), drop = RSC_ease(s.k, .76, .91);
  if (!camp && !s.throne) {
    const [x, y] = RSC_at(s, 24);
    r.shape('rmb:throne', x, y, 0, { facing: s.a + Math.PI, hides: false });
  }
  if (camp) r.shape('rst:mat', s.x, s.y, 0, { facing: s.a, scale: .92, shadow: false, bias: -16 });
  else r.decal(() => {
    for (const [d, w] of [[16, 16], [11, 19], [6, 22]]) {
      const face = [p(d, w), p(d, -w), p(d - 5, -w), p(d - 5, w)];
      px.poly(r.tgt, face, '#59506b'); RSC_line(r.tgt, face[2], face[3], '#272135', 2 * v); RSC_line(r.tgt, face[0], face[1], '#a7979d', v);
      px.poly(r.tgt, [p(d, 6), p(d, -6), p(d - 5, -6), p(d - 5, 6)], '#852b42');
    }
  });
  r.queue(s.x, s.y, 0, g => {
    const wrist = j => {
      const n = s.person, [x, y, z] = TWL_seen(n, n.rig.hand(j < 0 ? 'R' : 'L'));
      return r.w(x, y, z);
    };
    for (const j of [-1, 1]) {
      const end = p(3, j * 4), w = drop === 1 ? end : wrist(j), tip = [lerp(w[0], end[0], drop), lerp(w[1], end[1], drop)];
      const joint = p(b.d, 0, b.z * (1 - drop));
      if (!camp) RMB_chain(g, p(20, j * 8, 4), tip, (3.4 - 2.8 * b.grip) * v, v);
      const light = camp ? '#ffd884' : '#cbd8eb';
      RSC_line(g, tip, joint, '#2e2031', 3 * v); RSC_line(g, tip, joint, light, v);
      px.disc(g, ...tip, 2.1 * v, '#37252e'); px.disc(g, ...tip, 1.3 * v, light);
      if (s.held && !drop && !s.done) {
        const h = s.h, point = r.w(...TWL_seen(h, h.rig.hand(j < 0 ? 'L' : 'R')));
        const grip = [lerp(joint[0], point[0], b.grip), lerp(joint[1], point[1], b.grip)];
        RSC_line(g, joint, grip, '#41232d', 2.4 * v); RSC_line(g, joint, grip, light, v);
      }
    }
    if (!camp && !drop) {
      const [x, y] = p(b.d, 0, b.z), a = 2.5 * v;
      px.rect(g, x - a - 1, y - a - 1, a * 2 + 2, a * 2 + 2, '#2b172a');
      px.rect(g, x - a, y - a, a * 2, a * 2, '#e1953c'); px.rect(g, x - a, y - a, a * 2, v, '#fffa9c'); px.disc(g, x, y, v, '#542537');
    }
  }, { gives: true, bias: 15 });
  if (!s.held && !s.done) HNA_spark(r, ...RSC_at(s, -5, 0, 11 * MOV_tall(r.view)), s.t, 1.4);
}
function RSC_lamp(s, r) {
  const p = RSC_W(s, r), f = r.view.zoom || 1, c = '#9ffff9', [x, y] = RSC_at(s, -7, -11);
  L.add(x, y, 8, 52, .72 + Math.sin(s.t * 5.7) * .14, { color: c });
  r.queue(x, y, 0, g => {
    const lamp = p(-7, -11, 4), q = p(-7, -11, 7), v = p(-7, -11, .3);
    RSC_line(g, v, q, '#301b25', 5 * f); RSC_line(g, v, q, '#c46d32', 3.7 * f);
    px.disc(g, ...lamp, 2.4 * f, c); px.disc(g, ...lamp, 1.4 * f, '#f1ffdc');
    r.glowDisc(g, ...lamp, 7 * f, c, .22);
  }, { gives: true, emissive: .8, bias: 3 });
}
function RSC_remains(s, r) {
  if (!r.visible(s.x, s.y, 0, 64, 72, 52)) return;
  if (s.kind === 'beam') RSC_wood(s, r);
  else if (s.kind === 'lip') RSC_lamp(s, r);
  else if (s.kind === 'camp' || s.kind === 'chain') RSC_bindings(s, r);
}
/** Give the worker's own side cut room for what is in the hands. The other half of a split still sees it in its own place. */
function RSC_draw(s, r) {
  const n = s.person, z = n.z * MOV_tall(r.view), low = n.z < 0;
  if (!r.visible(s.x, s.y, 0, 68, 87, 50)) return;
  if (!low) r.shadow(n.x, n.y, 5 * n.rig.o.size, .48);
  const y = r.view.isSide && r.cut != null && viewHeroes(r).some(h => h && HVY_near(h, s, 35)) ? Math.min(n.y, r.cut - 1) : n.y;
  r.actor(n.x, y, z, (g, ox, oy) => {
    n.rig.draw(g, ox, oy, r.view);
    if (low) MOV_hideUnder(g, ox, oy, r.view, n.x, n.y, z, Math.cos(s.a), Math.sin(s.a), 23);
  }, { own: low, outline: true });
  if (n.bubble) drawNPCWords(n, r);
  if (s.kind === 'beam') RSC_wood(s, r);
  else if (s.kind === 'ice') RSC_crystal(s, r);
  else if (s.kind === 'silk') RSC_web(s, r);
  else if (s.kind === 'lip') RSC_lamp(s, r);
  else RSC_bindings(s, r);
}

/* ---------- an autopilot in a show ---------- */
/** He goes to the handle, not to the cage hanging over the pit. Nothing can be done from a distance or without the right prompt.
 *  The ordinary mind takes over in a fight and if the approach is shut. On the far side of the release it is the escort's turn. */
def('shows', 'rescue', { step(h, I, B, dt) {
  const L0 = ED.L, s = L0.RSC;
  if (!s || s.done || !B.show || !HME_ok() || h !== ED.heroes[0]) return false;
  if (useAt(h) === s.use) { I._d.interact = true; I.worldMove = [0, 0]; return true; }
  if (h.act || h.dodgeT > 0 || inFight(h) || s.use.who) return false;
  // Another show's approach to a book ends at the prompt. Let botHands press for it, or the two walks pull back and forth forever.
  if (useOf(h)?.thing?.kind === 'ART_tome') return false;
  if (s.person.st) { I.worldMove = [0, 0]; return true; }
  if (useOf(h) === s.use && useCan(s.use, h)) {
    I.worldMove = [0, 0]; I.press('interact'); I._d.interact = !!s.use.hold; I.aimAt = [s.x, s.y]; return true;
  }
  const [x, y] = RSC_stand(s), d = Math.hypot(x - h.x, y - h.y);
  const v = B.rescue?.scene === s ? B.rescue : (B.rescue = { scene: s, path: new E.FlowField(HOU_floor(L0)), x: h.x, y: h.y, stuck: 0 });
  if (!v.on || v.version !== L0.map.version) { v.path.update(x, y); v.version = L0.map.version; v.on = true; }
  if (HVY_near(h, v, 5)) v.stuck += dt; else { v.stuck = 0; v.x = h.x; v.y = h.y; }
  if (v.stuck > 2.5 || d < 1) return false;
  const mv = d < 28 && HOU_clear(h.x, h.y, x, y) ? [(x - h.x) / d, (y - h.y) / d] : v.path.dir(h.x, h.y, x, y);
  if (!mv[0] && !mv[1]) return false;
  const a = Math.atan2(mv[1], mv[0]) + (v.stuck < .45 ? 0 : v.stuck < 1.3 ? 1.4 : -1.4);
  I.worldMove = [Math.cos(a), Math.sin(a)]; I.aimAt = [s.x, s.y]; return true;
} });

/* ---------- the last inch ---------- */
/** From one side of the grip to the other. The ordinary contact words lean the bodies in first. After that use the very same wrist and elbow solve as the carry.
 *  In particular the book's gauntlets can dive much lower than the book. On the lip neither arm is stretched past the reach of the shorter one. */
function RSC_hold(s, h) {
  const r = h.rigState, n = s.person;
  if (!r || s.kind === 'ice') return;
  for (const side of ['L', 'R']) {
    const limb = 'hand' + side, w = r[limb], other = side === 'L' ? 'R' : 'L';
    if (!(w > 0)) continue;
    const at = [r[limb + 'X'], r[limb + 'Y'], r[limb + 'Z']];
    const grip = h.rig instanceof E.Humanoid ? h.rig.hand(side) : DLV_hand(h.rig, side, at, w);
    if (s.kind === 'lip') {
      const wrist = DLV_hand(n.rig, other, grip, w);
      DLV_hand(h.rig, side, wrist, w);
    }
  }
  if (s.kind === 'beam' || s.kind === 'lip') RSC_steps(s, h);
}
/** One heel lifted at a time. Dan's heels are hocks, so keep the long foot at the angle of his crouch and solve to its upper end. */
function RSC_steps(s, h) {
  const r = h.rig, J = r.J, V = E.V3, k = s.k, heavy = s.kind === 'beam', w = RSC_ease(k, .01, .09) * (1 - RSC_ease(k, .93, 1));
  if (!J.footR || !w) return;
  for (const j of [-1, 1]) {
    const side = j < 0 ? 'L' : 'R', ankle = 'foot' + side, heel = 'hock' + side, thigh = J['hip' + side], knee = 'knee' + side;
    const [step, lift] = heavy ? (j < 0 ? BWD_step(k, 0, .19) : BWD_step(k, .19, .39)) : [0, 0];
    const [back, up] = heavy ? (j < 0 ? BWD_step(k, .85, 1) : BWD_step(k, .7, .85)) : (j < 0 ? BWD_step(k, .72, .92) : BWD_step(k, .49, .72));
    const d = (heavy ? -12 + 7.4 * step - 5 * back : -7 - 8 * back) - j * (J[heel] ? 3.2 : 1.9), at = RSC_at(s, d, j * (J[heel] ? 5.2 : 2.75), (lift + up) * 3.2);
    const foot = V.lerp(J[ankle], DLV_local(r, at), w), long = J[heel] && V.sub(J[ankle], J[heel]), to = long ? V.sub(foot, long) : foot;
    const a = V.len(V.sub(J[knee], thigh)), b = V.len(V.sub(J[long ? heel : ankle], J[knee]));
    const [K, A0] = E.ik3(thigh, to, a, b, [1, j * .3, .12]);
    J[knee] = K; if (long) J[heel] = A0; J[ankle] = long ? V.add(A0, long) : A0;
  }
}
/** The windlass has a moving handle. The grate has a horizontal iron two units up, and hands reach it wherever along it the rescuer stood. */
function RSC_iron(s) {
  const h = s.use.who, t = s.fixture;
  if (!h || useAt(h) !== s.use) return;
  const k = h.act.k, wind = s.kind === 'gibbet', theta = (t.turn || 0) * TAU;
  const latch = wind ? RSC_ease(k, 0, .11) : RSC_ease(k, 0, .095) * (1 - RSC_ease(k, .53, .61));
  if (!latch) return;
  const along = (h.y - t.y) * Math.cos(s.a) - (h.x - t.x) * Math.sin(s.a);
  for (const j of [-1, 1]) {
    const grip = wind ? RSC_at(s, 4.2 * Math.sin(theta), 2.4 * j, 14 + 4.2 * Math.cos(theta)) : RSC_at(s, 0, along + 5 * j, 2.7 + t.z);
    DLV_hand(h.rig, j < 0 ? 'L' : 'R', grip, latch);
  }
}

/** At close zoom the person in the high cage can start behind the map, or above the screen. As the crank takes
 * the weight, share the frame with that person. The working feet must stay in it too. A split follows only the one
 * turning the crank. The leash of a party on one picture keeps the usual say over its frame. */
function RSC_eye(h, at) {
  const s = ED.L?.RSC;
  if (!s || s.kind !== 'gibbet' || s.done || s.use.who !== h || !h.act || h.act.atUse !== s.use || (PTY.frame.length && !SPL.on) || MOV.off || game.reduceMotion) return at;
  const n = s.person, k = s.person.cage.at, v = game.view, V = SPL.on && game.viewports[SPL_viewOf(h)];
  const w = (V ? V.w : game.W) / 2, half = (V ? V.h : game.H) / 2;
  const [dx, dy] = v.p(n.x - h.x, n.y - h.y, n.z + 32 * n.rig.o.size * MOV_tall(v));
  const [ax, ay] = v.p(at[0] - h.x, at[1] - h.y, at[2]);
  const need = Math.max(Math.abs(dx - ax) - w + 106, ay - dy - half + 60);
  const share = RSC_ease(need, 0, 32) * RSC_ease(k, 0, .13) * (1 - RSC_ease(k, .48, .86));
  if (!share || !v.bz) return at;
  const f = clamp((w - 36) / (Math.abs(dx) || 1), 0, .54), x = lerp(h.x, n.x, f), y = lerp(h.y, n.y, f);
  // A long horizontal reach leaves room for the feet beside the skill bar. In a narrow frame stay above it.
  const margin = v.isSide && !TOUCH.el ? lerp(52, 10, RSC_ease(Math.abs(dx * f), 70, 98)) : 52;
  const up = clamp(dy * .5, Math.min(-8, margin - half), -8), z = (up - v.p(x - h.x, y - h.y, 0)[1]) / v.bz;
  return [lerp(at[0], x, share), lerp(at[1], y, share), lerp(at[2], z, share)];
}
