/* =============================================================================
 * THE SILK HOOK (28a-arts.js, 48e-arts-lie.js, DESIGN.md: Hands, the hook). What the Brood Mother hung by. The pose and the drawing of the line are in 28f-hook-bodies.js, the ways over a chasm in 48f-ways.js.
 *
 * A press, never a repeated key. The hook goes where the barb of light stands (HK_marks). A mouse can point past the first in a file. With a stick, aim between two and the one nearer the line wins, even in the back row.
 * A body can move out of reach, a pillar come between, another hand get there first. The hook then comes back empty. The one it bites is never changed for another.
 *   A LIGHT FOE comes to his feet, there to be finished or lifted. Hold until the tug and he swings it once through the others. Let go to send it on the way he looks (THR_fling, the very same flight and crash as a hurl).
 *     Twin Barbs strikes two together on the way. Leash keeps one after a tap, tugging it after him even as he goes on fighting. Neither weight nor the angle of the shot can take him through a wall.
 *   A SHIELD flies off a Bulwark (31a), a KEG into his hands (MOV_carry), a SKULL, a SHARD of rime or a POT too (HK_carry). Throw with use or any skill. There is no free second copy of what he took.
 *   WHAT HE CANNOT PULL draws him to it, both feet first. A giant spent takes him on its back (HLD_ride). A ring carries him onto its bank, a bare lip by the fingertips (MOV_hang).
 *   A FRIEND can turn it down with a dodge. Someone clinging to a lip can be hauled to safety with use even in a co-op round, where there are no books. No other casts in rounds and none against rivals.
 * The hero's action owns the flight, the body in it is a foe act, with one owner like any other (30-foe-acts.js). One new arc each step, in the world's time; the drawing never advances it.
 * Knobs: Ways over the void. Its words: 28e-hook.lines.json. Private names start with HK_. window.__edHook is for tests and films.
 * ============================================================================= */
const HK = { wind: .16, shoot: .065, fly: 740, bite: .066, tug: .27, home: .21, turn: .64, radius: 33, wait: 1.4, fan: .26, mate: .58, mass: 2.5, silk: '#a4e6fa', gold: '#ffca71' };
const HK_up = () => !MOV.off && !PTY.vs && ED.L && ED.L.map && (ED.mode === 'level' || ED.mode === 'proving' || ED.mode === 'gallery' || !!ED.staged || (ED.mode === 'town' && ED.foes.length > 0));
const HK_far = (h, m) => Math.hypot(m.x - h.x, m.y - h.y);
// All bearings share the outermost point of the cast. Reconstructing a diagonal from its direction costs the last bit sometimes.
const HK_reaches = d => d <= TUNE.hookReach + 1e-7;
const HK_clear = (h, q) => HK_reaches(HK_far(h, q)) && HK_lane(h, q);
/** A shot passes between shut bars. Something on the thread cannot. GAT_side measures from the beam, the blocked cells are centred 8 - GAT.deep further in (GAT_stops).
 *  Test the two axes of the doorway and the normal of the line. A diagonal just past the jamb stays free. The floor below can still be water or sky. */
function HK_lane(a, b, r = 0) {
  if (!HNA_clear(a, b)) return false;
  for (const t of ED.L.things) if (t.shut && t.kind === 'GAT_gate' && !t.dead) {
    const x = GAT_side(t, a) + 8 - GAT.deep, y = GAT_off(t, a), u = GAT_side(t, b) + 8 - GAT.deep, v = GAT_off(t, b);
    const d = 8 + r, w = t.half + r;
    if (Math.min(x, u) >= d || Math.max(x, u) <= -d || Math.min(y, v) >= w || Math.max(y, v) <= -w) continue;
    if (Math.abs(x * v - u * y) <= d * Math.abs(v - y) + w * Math.abs(u - x)) return false;
  }
  return true;
}
/** A healthy ally is not a target on an empty floor. A roll, an attack or a push away from the caster says no, even after the hook has left his hand. */
function HK_friend(h, f) {
  if (PTY.vs || h === f || !(PTY.all || ED.heroes).includes(f) || !f.alive || f.dead || heroDodges(f, 0) || f.potionT > 0 || uiBusy(f) || f.dodgeQ > 0 || f.slotQ) return false;
  if (HK_hanging(f)) return true;
  const d = HK_far(h, f);
  if ((f.act && !f.act.free) || f.z > 1 || d < 22) return false;
  const [x, y] = MOV_stick(f), c = (f.x - h.x) / d, n = (f.y - h.y) / d;
  if (x * c + y * n > .35) return false;
  for (let i = 7; i < d - 6; i += 6) if (MOV_pit(ED.L, h.x + i * c, h.y + i * n)) return true;
  let near = 0;
  for (const m of ED.foes) if (aimable(m) && !m.dormant && HK_far(m, f) < m.r + 37 && HNA_clear(f, m) && ++near >= 2) return true;
  return false;
}
// By the time a guest sees the slip and the host sees his tap the automatic climb may have begun. The thread can still take him until his boots clear the edge. His own climb always wins.
const HK_hanging = f => !!f.act && f.act.name === 'MOV_hang' && !f.act.letgo && !f.act.ownClimb && (f.act.NET_stub || f.act.part === 'hang' || f.act.part === 'over' || (f.act.part === 'climb' && f.z < 0));
/** The line can pass over a low thing. A body going with it also needs the width of its shoulders. */
function HK_width(h, p, radius) {
  if (!HK_lane(h, p, radius)) return false;
  const r = radius / (HK_far(h, p) || 1), u = (p.y - h.y) * r, v = (h.x - p.x) * r;
  return [-1, 1].every(k => HNA_clear({ x: h.x + u * k, y: h.y + v * k }, { x: p.x + u * k, y: p.y + v * k }));
}
/** The place nearest to him, on his side of whoever it is, that will take a pair of boots. */
function HK_foot(h, at, a, d = 0, other = h) {
  for (const more of [0, 6, 12]) for (const k of [0, .42, -.42, .9, -.9, 1.6, -1.6]) {
    const x = at.x + Math.cos(a + k) * (d + more), y = at.y + Math.sin(a + k) * (d + more);
    if (EXE_open(ED.L, x, y, other.r || 5) && HNA_clear(at, { x, y }) && HK_width(h, { x, y }, other.r || 5) && (other.team !== 'hero' || ED.heroes.length < 2 || THR_onScreen(other, x, y))) return { x, y };
    if (!d && !more) break;
  }
  return null;
}
/** A bare edge beyond a gap, even where nothing was placed. Find the near face of the opposite bank and room to climb up behind it. */
function HK_lip(h, a) {
  const L0 = ED.L, dx = Math.cos(a), dy = Math.sin(a); let edge = null, end = 0;
  for (let i = 4; i <= TUNE.hookReach; i += 4) {
    const x = h.x + dx * i, y = h.y + dy * i;
    if (MOV_pit(L0, x, y)) { if (!edge) edge = i; end = i; continue; }
    if (!edge) continue;
    if (i - end > 16 || end - edge < 8) return null;
    if (EXE_open(L0, x, y, h.r) && HK_width(h, { x, y }, h.r) && (ED.heroes.length < 2 || THR_onScreen(h, x, y))) return { x, y, z: 2, hookX: h.x + dx * (end + 2), hookY: h.y + dy * (end + 2) };
  }
  return null;
}
function HK_weight(m) {
  if (!aimable(m) || m.falling || m.dormant || m.exeBy || m.MON_decoy || (m.act && (m.act.noHit || m.act.rank >= 5)) || m.z > 34) return null;
  if (!m.SHD_off && m.arch && (m.arch.tags || []).includes('shield') && mayPlace('shields' /* not words */)) return 'shield';
  return (m.boss || m.arch.bossBody || m.elite || m.kind === 'brute' || (m.mass || 1) > HK.mass) ? 'heavy' : 'light';
}
function HK_loose(t, mine) {
  if (t.dead || t.hidden || t.heldBy || t.MOV_fly || (t.HK_pin && t.HK_pin !== (mine && mine.pin))) return null;
  if (t.kind === 'keg') return 'keg';
  if (t.kind === 'rime' && t.grow >= 1) return 'shard';
  if (t.kind === 'TRS_break' && t.B.what === 'pot' && !t.p.hidden) return 'pot';
  return null;
}
/** A mouse can point at the barb itself. The chest, shield or gold ring under the pointer comes before whatever stands on the floor behind it. Test exactly the end that HK_thread draws (28f), in this player's own view. */
function HK_pointer(h, I) {
  if (I.aimSource !== 'mouse' || !I.mouse || !I.mouse.active) return null;
  const o = SPL_camera(h); if (!o) return null;
  const v = game.view, tall = MOV_tall(v), V = SPL.on ? game.viewports[SPL_viewOf(h)] : null, [u, w] = UI_hud(I.mouse.cx, I.mouse.cy);
  const inside = (x, y) => V ? x >= V.x && x < V.x + V.w && y >= V.y && y < V.y + V.h : x >= 0 && x < game.W && y >= 0 && y < game.H;
  if (!inside(u, w)) return null;
  return (p, kind) => {
    const [x, y, z] = HK_at({ p, kind }), [a, b] = v.p(x, y, z * tall), dx = a - o[0], dy = b - o[1];
    if (!inside(dx, dy) || (v.isSide && !game.r.shows(p.x, p.y, p.z || 0, 16, V ? V.cut : undefined))) return Infinity;
    return Math.hypot(dx - u, dy - w) / (v.zoom || 1);
  };
}
/** { kind, p: the very thing, to: where someone will land }. The secondary point can only be a second light body in the same fan. */
function HK_marks(h, a = h.aim, rune = (h.skills.hook || {}).rune) {
  if (!HK_up() || h.dead || !h.alive) return [];
  const I = heroInput(h), pointer = HK_pointer(h, I), point = I.aimSource === 'mouse' || (I.aimSource === 'bot' && !!I.aimAt), L0 = ED.L, marks = [], dir = q => Math.abs(E.angDiff(a, angTo(h, q)));
  const see = (p, kind, r, more) => {
    if (!kind) return;
    const d = HK_far(h, p); if (d < 4 || !HK_reaches(d)) return;
    const angle = dir(p), tip = pointer ? pointer(p, kind) : Infinity, direct = tip < clamp(r, 7, 12), gap = point ? Math.hypot(h.tx - p.x, h.ty - p.y) : Infinity, under = direct || gap < r + 7;
    const mate = kind === 'light' && rune === 'twine' && (pointer || angle <= HK.mate);
    if ((!under && !mate && angle > HK.fan) || !HNA_clear(h, p)) return;
    const score = (direct ? -2 + tip / 32 : under ? -1 + gap / 32 : angle + d / 3800) + (kind === 'friend' && !HK_hanging(p) && !under ? .055 : 0);
    marks.push({ kind, p, angle, score, direct, ...more });
  };
  if (ED.mode !== 'town') for (const f of PTY.all || ED.heroes) if (HK_friend(h, f)) see(f, 'friend' /* not words */, f.r);
  if (!ED.round) {
    for (const m of ED.foes) see(m, HK_weight(m), m.r || 6);
    if (ED.mode !== 'town') for (const t of L0.things) see(t, HK_loose(t), t.r || 5);
    for (const m of ED.corpses) if (m.lies && m.lies.parts) for (const p of m.lies.parts) if (p.kind === 'skull' && !p.gone && p.z < 12) see(p, 'skull' /* not words */, 4, { bones: m });
    for (const p of L0.HK_rings || []) if (!p.dead && HK_far(h, p) > (p.book ? 12 : 25)) see(p, 'ring' /* not words */, 10);
  }
  const options = marks.sort((p, q) => p.score - q.score);
  for (const q of options) {
    if (q.angle > HK.fan && q.score >= 0) continue;
    if (!HK_valid(h, q)) continue;
    if (q.kind !== 'light' || rune !== 'twine') return [q];
    // The second barb fans out from the first. Where a chest was picked on screen the floor under it may be in quite another direction.
    const line = angTo(h, q.p); let b = null, best = Infinity;
    for (const o of options) {
      if (o === q || o.kind !== 'light' || HK_far(o.p, q.p) > 108) continue;
      const gap = q.direct ? Math.abs(E.angDiff(line, angTo(h, o.p))) : o.angle, score = q.direct ? gap + HK_far(h, o.p) / 3800 : o.score;
      if ((score >= 0 && gap > HK.mate) || score >= best || !HK_valid(h, o) || !HK_width(o.p, q.p, 4)) continue;
      best = score; b = o;
    }
    return b ? [q, b] : [q];
  }
  const p = !ED.round && HK_lip(h, a); return p ? [{ kind: 'lip', p, to: p }] : [];
}
/** At the bite test it all again. Resolve the destination before taking anybody off the ground. */
function HK_valid(h, q) {
  const { p, kind } = q, a = angTo(h, p);
  if (!HK_up() || !HK_clear(h, p) || (ED.round && kind !== 'friend')) return false;
  if (kind === 'lip') return EXE_open(ED.L, p.x, p.y, h.r) && HK_width(h, p, h.r);
  if (kind === 'ring') return !p.dead && !!(q.to = HK_foot(h, p, a));
  if (kind === 'friend') return HK_friend(h, p) && !!(q.to = HK_foot(p, h, a, h.r + p.r + 4, p));
  if (kind === 'heavy') return HK_weight(p) === kind && !!(q.to = HK_foot(h, p, a + Math.PI, h.r + p.r + 2));
  if (kind === 'light') return HK_weight(p) === kind && !holdNot(p, h, { act: 'snared', mass: HK.mass }) && !!(q.to = HK_foot(p, h, a, h.r + p.r + 8, p));
  if (kind === 'shield') return HK_weight(p) === kind;
  if (kind === 'skull') return !p.gone && ED.corpses.includes(q.bones);
  return HK_loose(p, q) === kind && ED.L.things.includes(p);
}

/* ---------- the slot ---------- */
def('skills', 'hook', {
  name: TX('skill.hook.name'), kind: 'mobility', tags: ['attack', 'melee', 'movement'], el: 'phys', cost: 10, cd: 3, unlock: 1, color: '#30526b', noAuto: true, noRank: true, art: { lies: TX('art.lies.hook') }, stands: 'husk',
  runes: [{ id: 'twine', name: TX('skill.hook.rune.twine.name'), desc: TX('skill.hook.rune.twine.desc') }, { id: 'tether', name: TX('skill.hook.rune.tether.name'), get desc() { return TX('skill.hook.rune.tether.desc', { time: TUNE.hookTime }); } }],
  desc: (rank, rune) => TX('skill.hook.desc', { dmg: SKM_pct(TUNE.hookHit, rank) }) + (rune === 'twine' ? ' ' + TX('skill.hook.rune.twine.desc_short') : rune === 'tether' ? ' ' + TX('skill.hook.rune.tether.desc_short', { time: TUNE.hookTime }) : ''),
  icon(g, x, y, s) {
    const p = SKM_P(x, y, s);   // three turns of silk and a barb of gold
    for (const [w, c] of [[3, '#141d35'], [1, HK.silk]]) for (const [u, v, a, b] of [[1, 14, 5, 12], [5, 12, 3, 9], [3, 9, 7, 9], [7, 9, 10, 5]]) px.line(g, ...p(u, v), ...p(a, b), c, s * w);
    px.poly(g, [p(4, 5), p(11, 4), p(14, 1), p(14, 9), p(10, 12), p(12, 6), p(8, 6), p(8, 8)], '#bc7237'); px.poly(g, [p(4, 4), p(11, 3), p(15, 0), p(14, 7), p(11, 10), p(12, 5), p(8, 5), p(8, 7)], HK.gold); px.line(g, ...p(7, 4), ...p(13, 3), '#fff6c5', s); px.disc(g, ...p(10, 5), s, '#fffdef');
  },
  bot: { ready: () => false },
  cast(h, ctx) { if (ctx.held || !HK_up() || heroDodges(h, 0) || (h.bot && !h.bot.manual && !h.bot.show)) return null; const marks = HK_marks(h, ctx.aim, ctx.rune); return marks.length ? HK_cast(h, ctx, marks) : null; }
});
/** The waystone wakes as the Mother falls. Neither a straight walk to her book nor that first cast should go through it. */
function HK_clearExit(L0, from, to) {
  const e = L0.exit; if (!e) return true;
  const x = to.x - from.x, y = to.y - from.y, t = clamp(((e.x - from.x) * x + (e.y - from.y) * y) / (x * x + y * y || 1), 0, 1);
  return HK_far(e, to) > 32 && Math.hypot(e.x - from.x - t * x, e.y - from.y - t * y) >= Math.min(20, HK_far(e, from) - .01);
}
/** An unobstructed ring in the light of the book. A turn past the stand, away from the chest, rather than a second fight after a victory. */
function HK_lesson(L0, book) {
  const g = book.facing, b = { x: book.x + 16 * Math.cos(g), y: book.y + 16 * Math.sin(g) };
  for (const d of [104, 88, 72, 56, 40]) for (const da of [0, Math.PI, .48, -.48, 2.7, -2.7, Math.PI / 2, -Math.PI / 2]) {
    const p = { x: b.x + Math.cos(da) * d, y: b.y + Math.sin(da) * d, z: 30, book };
    // Leave room for somebody reading on the other side of the book, even at the shortest reach in Settings.
    const span = HK_far(book, p), room = TUNE.hookReach - 16;
    if (span < 35) continue;
    if (span > room) { p.x = lerp(book.x, p.x, room / span); p.y = lerp(book.y, p.y, room / span); }
    if (!HK_clearExit(L0, b, p) || !EXE_open(L0, p.x, p.y, 7) || !HK_width(b, p, 6) || L0.things.some(t => !t.dead && t.solid && HK_far(t, p) < 23)) continue;
    (L0.HK_rings || (L0.HK_rings = [])).push(p); return p;
  }
}

/* ---------- what the line owns ---------- */
def('foeActs', 'snared', { ...THR_HAD, noHit: true, wear: { ...THR_WORN, rig: (m, u) => ({ hooked: Math.max(.01, u), expr: 'wince', air: false }), worm: () => ({ jaw: .88 }) } });
const HK_mine = (h, q) => q.p.alive && q.p.act && q.p.act === q.had && q.had.by === h;
function HK_hit(ctx, m, a, spare, up = 0) {
  if (ED.net === 'client' || !m.alive || TUNE.hookHit <= 0) return;
  const hit = SKM_hit(ctx, m, TUNE.hookHit, { kb: up ? 196 : 0, ang: a, up, nojug: true, lift: false });
  if (spare) hit.leaves = 1;
  dealDamage(m, hit);
}
/** Knock the others away from the swinging body once, and on the side they met it. Even a hard hit can never take somebody from another pair. */
function HK_bowl(ctx, q, hit, angle) {
  const p = q.p;
  for (const m of ED.foes) {
    if (m === p || !aimable(m) || hit.has(m) || (m.act && m.act.noHit) || HK_far(m, p) > p.r + m.r + 5 || !HNA_clear(p, m)) continue;
    hit.add(m); HK_hit(ctx, m, angle, false, 79); sfxAt('hnd_body_body', p, { vol: .7 }); P.impact(m.x, m.y, 10, 5, HK.gold); shake(1.5); game.freeze(.026);
  }
}
function HK_land(p, k = 1) {
  sfxAt('hnd_body_stone', p, { vol: .63 * k, pitch: 1.22 - .23 * k }); P.dust(p.x, p.y, 0, 7, { speed: 54 }); P.ring(p.x, p.y, 4, 22 * k, HK.silk, .19); shake(1.6 * k);
}
/** The turn has no path through rock. A wall, a change of mind or a blow ends it where it is: a body hurled into a wall uses the hurl's own crash. */
function HK_arc(h, q, angle, radius, z) {
  const x = h.x + Math.cos(angle) * radius, y = h.y + Math.sin(angle) * radius, m = q.p;
  if (!HK_width(h, { x, y }, m.r * .8) || !HNA_clear(m, { x, y })) return false;
  m.x = x; m.y = y; m.z = z; m.facing = angle + Math.PI; q.had.u = .62; return true;
}
/** The two paths meet at the same time and part, one to either side of his boots. With a wall across the join the first barb works alone. */
function HK_meet(h, A, a) {
  if (A.length < 2) return;
  const [p, q] = A, x = (p.x + q.x + h.x) / 3, y = (p.y + q.y + h.y) / 3, join = { x, y };
  if (A.some(w => !HK_width(w.p, join, w.p.r) || !HK_width(h, join, w.p.r))) { A.pop(); return; }
  const side = Math.sign((p.y - q.y) * Math.cos(a) - (p.x - q.x) * Math.sin(a)) || 1;
  for (const w of A) {
    const s = w === p ? side : -side;
    w.mid = { x: x - Math.sin(a) * s * 3, y: y + Math.cos(a) * s * 3 };
    w.to = HK_foot(join, h, a + s * .63, h.r + w.p.r + 9, w.p) || w.to;
  }
}
/** Down at his feet. The reel starts here, never above the dark. A stunned foe from another art loses nothing of the longer opening it already had. */
function HK_kneel(m) {
  if (!m.alive || m.falling || m.act || !exeBody(m)) return;
  m.z = EXE_LOW[m.build] || 0; m.air = false; m.vz = 0; m.reelT = Math.max(m.reelT || 0, game.time + TUNE.exeWindow);
}
function HK_down(h, q, ctx) {
  if (!HK_mine(h, q)) return;
  const m = q.p; m.z = 0; letGoFoe(m, { stun: .25 });
  HK_hit(ctx, m, angTo(h, m), true); HK_land(m);
  if (!m.alive) return;
  if (ctx.rune === 'tether' && !m.act) HK_tether(h, m); else HK_kneel(m);
}
/** Still on the end of the line as the hero goes on fighting. Only its own act lasts. A corner cuts the thread, a ledge holds it short. A real target, vulnerable even while dragged. */
function HK_tether(h, m) {
  const L0 = ED.L, a = holdFoe(m, h, { act: 'trailing', dur: TUNE.hookTime, mass: HK.mass });
  if (!a) { HK_kneel(m); return; }
  a.keeps = () => ED.L === L0 && !h.dead && HK_up() && !ED.round && HK_width(h, m, m.r * .75) && HK_reaches(HK_far(h, m));
  a.update = dt => {
    const d = HK_far(h, m), w = angTo(m, h), k = Math.min(dt * 224, Math.max(0, d - 21)), x = m.x + k * Math.cos(w), y = m.y + k * Math.sin(w);
    if (k > 0 && EXE_open(L0, x, y, m.r)) { m.x = x; m.y = y; } else if (d > 42) return false;
    m.facing = E.approachAng(m.facing, w, dt * 15); m.z = EXE_LOW[m.build] || 0; a.rig = { hooked: 'held', expr: 'wince' }; return true;
  };
  a.end = why => { if (why === 'done') { foeTold('freed', { m, by: h, why: 'let go' /* not words */ }); HK_kneel(m); } };
}
def('foeActs', 'trailing', { ...THR_HAD, noTarget: false, rank: 4, wear: { ...THR_WORN, rig: () => ({ hooked: 'held', expr: 'wince' }), worm: () => ({ jaw: .4 }) } });
/** A cut over a drop uses the nearer dry bank of the same crossing. Never the floor behind a wall, or a point from a different depth. */
function HK_bank(h, from, to) {
  if (!ED.L || !ED.L.map) return;
  const good = p => p && EXE_open(ED.L, p.x, p.y, h.r);
  if (!good(h)) {
    // A closing grate caught him over its sill. Let the floor put him against the nearer face, just as for a walker.
    const edge = MOV_ashore(ED.L, h.x, h.y, h.r);
    const b = (!MOV_pit(ED.L, h.x, h.y) && good(edge) && edge) || [from, to].filter(p => good(p) && HK_lane(h, p)).sort((p, q) => HK_far(p, h) - HK_far(q, h))[0] || edge || (good(from) && from);
    if (b) { h.x = b.x; h.y = b.y; }
  }
  h.z = h.vz = h.vx = h.vy = 0;
}
function HK_start(q) {
  const m = q.p; q.x = m.x; q.y = m.y; q.z = m.z || 0; q.f = m.facing || 0;
}
function HK_yank(h, q, u) {
  const m = q.p, k = E.ease.inOut(u), mid = q.mid;
  let t = k, from = q, to = q.to;
  if (mid) { if (k < .5) { t = k * 2; to = mid; } else { t = k * 2 - 1; from = mid; } }
  m.x = lerp(from.x, to.x, t); m.y = lerp(from.y, to.y, t); m.z = q.z * (1 - k) + 17 * Math.sin(u * Math.PI); m.facing = E.lerpAng(q.f, angTo(m, h), clamp(u * 2.5, 0, 1));
  q.had.u = .02 + .76 * u; q.had.rig = { hooked: q.had.u, expr: 'wince' };
}
/** A stationary target lets him come boots first. A moving one can still duck away: the landing is chosen at the bite. */
function HK_across(h, A, q, ctx, u) {
  const to = q.to, a = A.face, lip = q.kind === 'lip', k = E.ease.inOut(u), x = lerp(A.from.x, to.x, k), y = lerp(A.from.y, to.y, k);
  MOV_hold(h); A.noShadow = true;
  if (!HK_width(h, to, h.r) || !EXE_open(ED.L, to.x, to.y, h.r)) return false;
  const dx = lip ? 12 * Math.cos(a) : 0, dy = lip ? 12 * Math.sin(a) : 0;
  h.x = x - dx * k; h.y = y - dy * k; A.z = h.z = Math.sin(u * Math.PI) * (q.kind === 'ring' ? 27 : 17) + (lip ? 4 * k : 0);
  A.rig = HK_pose('reel', u, h); if (u < 1) return true;
  A.across = true; A.noShadow = false; A.collide = true; A.noDown = false; A.cancel = true;
  if (lip) { MOV_hang(h, to, true); return true; }
  HK_land(h, 1.3); h.rig.kick(-5);
  if (q.kind === 'heavy' && q.p.alive && HK_far(h, q.p) < h.r + q.p.r + 19 && HNA_clear(h, q.p)) {
    if (HLD_open(q.p) && HLD_ride(h, q.p, .1)) return true;
    HK_hit(ctx, q.p, a, false); P.impact(q.p.x, q.p.y, 12, 12, HK.gold); game.freeze(.047);
  }
  return true;
}

/* ---------- a friend, from the lip or the middle of a pack ---------- */
/** The host asks the copy that owns f to play its own flight. Every other picture sees it by the hero record. A roll during the cast refuses it. When already airborne his next press waits for his feet. */
let HK_ferry = (f, h, x, y, seconds) => {
  if (!f || !h || PTY.vs || MOV.off || !ED.L || !f.alive || f.dead || !Number.isFinite(x + y + seconds) || (ED.net === 'client' && f !== netOwn())) return;
  const L0 = ED.L, to = { x, y }, w = f.act, from = HK_hanging(f) ? w.to || to : { x: f.x, y: f.y }, x0 = f.x, y0 = f.y, z0 = f.z || 0, a = Math.atan2(y - y0, x - x0);
  if (HK_hanging(f)) w.done = true;   // (MOV_hang would otherwise put him on his old bank as it ends)
  startAction(f, { name: 'HK_saved' /* not words */, moveK: 0, quiet: true, noShadow: true, collide: false, cancel: false, interrupt: false, noDown: true, face: a, z: z0, rig: { reach: 1 },
    update(dt) {
      this.t += dt; if (L0 !== ED.L || !f.alive || !HK_width(f, to, f.r)) return false;
      const u = clamp(this.t / seconds, 0, 1), k = E.ease.inOut(u);
      MOV_hold(f); f.x = lerp(x0, x, k); f.y = lerp(y0, y, k); this.z = lerp(z0, 0, k) + 24 * Math.sin(Math.PI * u); this.rig = HK_pose('reel', u, f);
      if (u < 1) return true; HK_bank(f, from, to); this.down = true; HK_land(f); f.rig.kick(-3.5); return false;
    }, end() { if (ED.L === L0 && !this.down) HK_bank(f, from, to); } });
};
netFile({ makers: { HK_ferry: [() => HK_ferry, f => { HK_ferry = f; }] } });
/** No round is dealt an art. Somebody clinging to the lip can still be thrown a line by use. It never takes a key meant for a fallen friend. */
BUS.on('step', () => {
  const L0 = ED.L, H = PTY.all || ED.heroes;
  if (!ED.round || H.length < 2 || !HK_up() || !L0.HND) return;
  for (const f of H) {
    if (L0.HND.uses.some(u => u.id === 'HK_save' && u.of === f)) continue;
    addUse(L0, { id: 'HK_save' /* not words */, of: f, fight: true, r: TUNE.hookReach, sight: false, beforeLoot: true,
      text: () => TX('hook.rescue', { name: seatName(f) }), verb: () => TX('hook.verb'),
      can: h => HK_up() && HK_hanging(f) && HK_friend(h, f) && !PTY_fallen(h) && !heroDodges(h, 0) && (!h.act || h.act.free || HND_blow(h)) && HK_valid(h, { p: f, kind: 'friend' /* not words */ }),
      press(h, u) {
        const q = { p: f, kind: 'friend' /* not words */ }; if (!HK_hanging(f) || !HK_valid(h, q)) return false;
        const A = HK_cast(h, { h, aim: angTo(h, f) }, [q]); A.atUse = u; startAction(h, A); return true;
      } });
  }
}, 'global');

/* ---------- leaving the floor, on the line or in his hands ---------- */
/** A lit keg: the wet silk pinches the fuse while it is on the line. Cut, the fuse goes on from that very instant. In his hands too. */
function HK_bind(q) {
  const p = q.p;
  if (q.kind === 'keg' && p.fuse >= 0) { MOV_wrap(p); p.HK_pin = q.pin = {}; }
}
function HK_slips(q) { if (q.pin && q.p.HK_pin === q.pin) delete q.p.HK_pin; }
function HK_lift(h, q) {
  const p = q.p;
  if (q.kind === 'keg') { HK_bind(q); p.solid = p.hittable = false; p.heldBy = h; p.hidden = true; }
  if (q.kind === 'pot') { p.p.hidden = true; p.hittable = false; p.heldBy = h; }
  if (q.kind === 'shard') { p.grow = 0; p.hittable = p.solid = false; P.bits(p.x, p.y, 10, 9, ['#ffffff', '#dff8ff', '#9fdfff']); }
  if (q.kind === 'skull') { p.gone = true; q.bones.lies.key = {}; }
  q.hauled = true;
}
/** Should the line break, leave a pot or keg at its own spot and the head of a crystal (or a skull) in pieces. */
function HK_cut(h, q) {
  const p = q.p; HK_slips(q);
  if (!q.hauled) return;
  if (q.kind === 'keg') { p.heldBy = null; p.hidden = false; p.solid = p.hittable = true; }
  if (q.kind === 'pot') { p.p.hidden = false; p.heldBy = null; p.hittable = true; }
  if (q.kind === 'shard' || q.kind === 'skull') P.bits(h.x, h.y, 15, 8, ['#fff7d7', HK.silk]);
}
/** A pot shatters where it lands, giving up only what it already had. */
function HK_break(h, q, x, y) {
  const t = q.p;
  if (t.dead) return; t.x = x; t.y = y; t.p.hidden = false; t.heldBy = null;
  TRS_breaks(t, { src: h, ang: angTo(h, t) });
}
function HK_pitch(h, q, at, ctx) {
  const a = Math.atan2(at[1] - h.y, at[0] - h.x), [x, y, z] = MOV_kegAt(h.rig, h.act.rig, h.head);
  // The crystal's stump, pot and heap of bones still stand where the hook found them. The throw starts in his hands.
  handsEvent('hurled', { thing: q.p, by: h, x, y, ang: a });
  if (q.kind !== 'pot') { BTR_tell('ball', h, q.kind, x, y, z, a); return; }
  const [x1, y1, d] = MOV_landAt(h, at), t = clamp(d / 258, .22, .62); let p = [x, y, z], done = false;
  FX.visual(t, r => { if (!done) HK_drawObject(r, q.kind, p); }, (v, dt) => {
    if (done) return;
    const u = Math.min(1, (v.t + dt) / t), l = p;
    p = [lerp(x, x1, u), lerp(y, y1, u), z * (1 - u) + 40 * u * (1 - u)];
    if (ED.L.map.heightAt(p[0], p[1]) > p[2]) { done = true; HK_break(h, q, l[0], l[1]); return; }
    const m = ED.foes.find(m => aimable(m) && Math.hypot(m.x - p[0], m.y - p[1]) < m.r + 5 && p[2] < (m.head || 18) + (m.z || 0));
    if (m) HK_hit(ctx, m, a, false, 50);
    if (u >= 1 || m) { done = true; HK_break(h, q, p[0], p[1]); }
  });
}
function HK_carry(h, q, ctx) {
  const k = q.p, L0 = ED.L, up = (h.head || 26) + 4, hold = [.5, up, 4, q.kind === 'pot' ? 9 : 7];
  q.hauled = false; h.slotQ = null;
  if (q.kind === 'keg') {
    k.heldBy = null; k.x = h.x; k.y = h.y; HK_slips(q);
    if (MOV_lift(h, k, true)) { const a = h.act; a.t = MOV_KEG.lift; a.lift = 1; a.face = h.facing; a.rig = { hold: [.5, up, MOV_KEG.hw, MOV_KEG.th] }; }
    else MOV_setDown(h, k);
    return;
  }
  const text = q.kind === 'shard' ? TX('hook.throw.shard') : q.kind === 'skull' ? TX('hook.throw.skull') : TX('hook.throw.pot');
  startAction(h, { name: 'HK_carry' /* not words */, piece: q, slots: true, cancel: true, rig: { hold }, moveK: TUNE.carrySpeed, toss: 0,
    use() { return !this.at ? ['{key:interact} ' + text, TX('move.verb.throw'), () => { this.at = MOV_aim(h); }] : null; },
    update(dt) {
      this.t += dt; if (h.potionT > 0 || ED.L !== L0) return false;
      if (h.slotQ && !this.at) { this.at = MOV_aim(h); h.slotQ = null; }
      if (!this.at) return true;
      this.toss = clamp(this.toss + dt / MOV_KEG.toss, 0, 1); this.face = Math.atan2(this.at[1] - h.y, this.at[0] - h.x); this.rig = { hold, toss: this.toss };
      if (!this.out && this.toss >= MOV_KEG.out) { this.out = true; HK_pitch(h, q, this.at, ctx); sfxAt('hnd_whoosh', h, { vol: .6 }); }
      return this.toss < 1;
    },
    draw(r) { if (!this.out) HK_drawObject(r, q.kind, MOV_kegAt(h.rig, this.rig, h.head)); },
    end() { if (!this.out && L0 === ED.L) { if (q.kind === 'pot') HK_break(h, q, h.x, h.y); else P.bits(h.x, h.y, 12, 8, [HK.silk, '#fff7d7']); } } });
}

/* ---------- the cast ---------- */
/** The point aimed at. For a body the moving end is its chest or the rim of the shield. A bare lip is caught at the edge, not where his boots will come down. */
function HK_at(q) {
  const { p, kind } = q;
  if (q.cargo) return q.cargo;
  if (kind === 'lip') return [p.hookX, p.hookY, 2];
  if (kind === 'ring') return [p.x, p.y, p.z];
  if (kind === 'shield') return [p.x + Math.cos(p.facing) * 4, p.y + Math.sin(p.facing) * 4, (p.z || 0) + 14];
  if (kind === 'light' || kind === 'heavy' || kind === 'friend') {
    const rig = p.rig;
    if (rig && rig.J && rig.J.shC && rig.worldOffset) {
      const c = rig.worldOffset(rig.J.shC); return [p.x + c[0], p.y + c[1], (p.z || 0) + c[2] - 2];
    }
    return [p.x, p.y, (p.z || 0) + clamp((p.head || 20) * .56, 4, 21)];
  }
  return [p.x, p.y, (p.z || 0) + (kind === 'shard' ? 13 : kind === 'skull' ? 2 : 7)];
}
/** Keeping the target and the release separate means a quick tap never becomes a throw because a distant target took longer to reach. */
function HK_cast(h, ctx, marks) {
  const q = marks[0], kind = q.kind, light = kind === 'light', across = kind === 'heavy' || kind === 'ring' || kind === 'lip', loose = ['keg', 'shard', 'pot', 'skull'].includes(kind),
    L0 = ED.L, host = ED.net !== 'client', d = HK_far(h, q.p), fly = clamp(d / HK.fly, .085, .255), tug = across || kind === 'friend' ? clamp(d / 325, .25, .53) : marks.length > 1 ? .42 : HK.tug, met = new Set();
  let a = angTo(h, q.p), part = 'wind', t = 0, cast = false, hit = false, spin = false, aim = null, spool = 0, start = 0, end = null, bit = 0, brace = HK.bite;
  MOV.applied = true;
  if (host && kind === 'keg') HK_bind(q);
  const go = p => { A.part = part = p; t = 0; };
  const back = () => { A.hold = false; go('home'); };
  const aimNow = () => { const I = heroInput(h); return I.aimSource === 'mouse' || h.net || h.bot ? Math.atan2(h.ty - h.y, h.tx - h.x) : h.aim; };
  const out = angle => {
    if (host && HK_mine(h, q)) { THR_fling(h, q.p, { ang: angle, up: 58 }); P.ring(q.p.x, q.p.y, 3, 21, HK.gold, .19); }
    A.holds = []; A.face = angle; h.rig.kick(3); back();
  };
  const line = (pct, slack = 0) => {
    const points = marks.flatMap(HK_at); A.rig.silkLine = [pct, slack, ...points];
  };
  const bite = () => {
    if (!HK_valid(h, q)) return false;
    if (marks.length > 1 && !HK_valid(h, marks[1])) marks.pop();
    A.face = a = angTo(h, q.p); for (const m of marks) HK_start(m);
    if (marks.length > 1) HK_meet(h, marks, a);
    if (light && host) {
      A.holds = marks.map(w => w.p);
      for (const w of marks) { w.had = holdFoe(w.p, h, { act: 'snared', mass: HK.mass }); if (!w.had && w === q) return false; }
      if (marks.length > 1 && !marks[1].had) marks.pop();
    }
    if (loose && host) HK_lift(h, q);
    // One press may still be on its way to the host. Brace on the taut line for the age of the last word from that lip, within the round's dodge grace.
    if (kind === 'friend' && host && q.p.net && !q.p.bot && q.p.NET_frame && HK_hanging(q.p) && q.p.act.part !== 'climb') {
      bit = HUB.now; brace = clamp(bit - q.p.NET_frame.t, HK.bite, HK.bite + TUNE.netGrace);
    }
    if (kind === 'shield' && host && !SHD_offArm(q.p, h, a + Math.PI, 1.3)) return false;
    for (const w of marks) { const p = HK_at(w); sfxAt('hnd_bite', w.p, { pitch: 1.26, vol: .7 }); P.impact(...p, 8, HK.silk); }
    shake(1.25); game.freeze(.032); h.rig.kick(2); return true;
  };
  const A = SKM_act(h, { name: 'HK_cast' /* not words */, part, marks, moveK: 0, face: a, rig: HK_pose('wind', .005, h), hold: light, holds: [], frail: true, unsaid: true,
    update(dt) {
      if (ED.L !== L0 || !h.alive || h.dead || !HK_up()) return false;
      this.t += dt; t += dt; h.vx = h.vy = 0; h.drift = null;
      if (this.release && aim === null) aim = aimNow();
      if (kind === 'friend' && host && (part === 'wind' || part === 'bite') && !HK_friend(h, q.p)) { if (!cast) return false; go('miss'); }
      if (part === 'wind') {
        const wind = HK.wind + HK.shoot, u = Math.min(1, t / wind);
        this.rig = HK_pose('wind', u, h);
        if (t >= HK.wind && !cast) { cast = true; sfxAt('hnd_whoosh', h, { pitch: 1.45 }); }
        if (t >= HK.wind) line(clamp((t - HK.wind) / (HK.shoot + fly), 0, 1), 7 * (1 - clamp((t - wind) / fly, 0, 1)));
        if (t >= wind + fly) { if (!bite()) { sfxAt('hnd_rope_snap', h); go('miss'); } else go('bite'); }
        return true;
      }
      if (part === 'miss') {
        this.rig = HK_pose('pull', .4 + .55 * Math.min(1, t / .15), h); line(Math.max(0, 1 - t / .15), 11); return t < .15;
      }
      if (part === 'bite') {
        // Give the newly heard frame its hero's step. An automatic climb is still a catch, until his feet clear the bank.
        if (brace > HK.bite && (q.p.NET_frame.t >= bit || (q.p.act && q.p.act.part === 'climb'))) brace = clamp(t + dt, HK.bite, brace);
        this.rig = HK_pose('pull', .16 * t / brace, h); line(1);
        if (t < brace) return true;
        this.from = { x: h.x, y: h.y }; this.frail = !across;
        if (across) { this.collide = this.cancel = false; this.noDown = true; }
        sfxAt('hnd_heave', h, { vol: .75, pitch: 1.16 }); h.rig.kick(-3);
        spin = light && !this.release && marks.length === 1;
        if (kind === 'friend' && host) {
          if (!HK_valid(h, q)) { go('miss'); return true; }
          asWorld(() => HK_ferry(q.p, h, q.to.x, q.to.y, tug));
        }
        go('tug'); return true;
      }
      if (part === 'tug') {
        // A gate can come down after the bite. Let go on this side of it, even when carrying a lit keg or two bodies.
        if ((loose || light) && marks.some(w => !HK_lane(h, w.p))) { sfxAt('hnd_rope_snap', h); return false; }
        const u = Math.min(1, t / tug), ease = E.ease.inOut(u);
        this.rig = HK_pose('pull', .16 + .54 * u, h);
        if (across) {
          if (!HK_across(h, this, q, ctx, u)) return false;
          if (h.act !== this) return true;
        } else if (light && host) {
          if (marks.some(w => !HK_mine(h, w))) return false;
          if (spin) {
            const r = lerp(HK_far(h, q), HK.radius, ease), w = a - .18 * Math.sin(Math.PI * u);
            if (!HK_arc(h, q, w, r, lerp(q.z, 4, ease) + 13 * Math.sin(Math.PI * u))) { out(a); return true; }
          } else for (const w of marks) HK_yank(h, w, u);
          if (marks.length > 1 && u >= .5 && !hit) {
            hit = true; const p = q.p; P.impact(p.x, p.y, p.z + 10, 15, HK.gold); sfxAt('hnd_body_body', p); shake(3); game.freeze(.06);
          }
        } else if (loose) {
          const z = (h.head || 26) + 6, f = a, k = lerp(8, .5, ease);
          q.cargo = [lerp(q.x, h.x + k * Math.cos(f), ease), lerp(q.y, h.y + k * Math.sin(f), ease), lerp(q.z + 6, z, ease) + 13 * Math.sin(u * Math.PI)];
          if (u > .55) this.rig = { hold: [lerp(10, .5, ease), z - 2, 4, 9], expr: 'shout' };
        }
        if (kind !== 'shield' || u < .35) line(kind === 'shield' ? 1 - u / .35 : 1, u > .8 ? (u - .8) * 36 : 0);
        if (u < 1) return true;
        if (spin) { go('swing'); sfxAt('hnd_rope', h, { pitch: 1.25 }); return true; }
        if (loose && host) { sfxAt('hnd_grip', h); HK_carry(h, q, ctx); return true; }
        if (light && host) for (const m of marks) HK_down(h, m, ctx);
        this.holds = []; back(); return true;
      }
      if (part === 'swing') {
        const u = Math.min(1, t / HK.turn), w = a + TAU * u;
        if (host) {
          if (!HK_mine(h, q)) return false;
          if (!HK_arc(h, q, w, HK.radius, 4 + 2 * Math.sin(2 * TAU * u))) { out(w + Math.PI / 2); return true; }
          HK_bowl(ctx, q, met, w + Math.PI / 2);
        }
        this.face = w; this.rig = HK_pose('turn', u, h); HK_pivot(h, this.rig, u, w); line(1);
        if (u < 1 || (aim === null && t < HK.turn + HK.wait)) return true;
        if (aim === null) aim = aimNow();
        start = w; end = start + E.angDiff(start, aim); spool = .095 + Math.abs(end - start) * .04; go('sling'); return true;
      }
      if (part === 'sling') {
        const u = Math.min(1, t / spool), w = lerp(start, end, E.ease.inOut(u));
        this.face = w; this.rig = HK_pose('turn', 1 + u, h); line(1);
        if (host && !HK_mine(h, q)) return false;
        if (host && !HK_arc(h, q, w, lerp(HK.radius, 16, u), 4 + u * 7)) { out(aim); return true; }
        if (u >= 1) out(aim); return true;
      }
      const u = Math.min(1, t / HK.home);
      this.free = u > .4; this.rig = across ? { pose: 'crouch', expr: 'angry' } : HK_pose('pull', .7 + .3 * u, h); return u < 1;
    },
    draw(r) { if (q.hauled && q.cargo) HK_drawObject(r, q.kind, q.cargo, q.p, q.p.fuse >= 0); },
    end() {
      if (across && this.from && !this.across && ED.L === L0) HK_bank(h, this.from, q.to);
      for (const w of marks) if (w.had && HK_mine(h, w)) letGoFoe(w.p, { stun: .2, drop: ED.L === L0 && !HK_lane(h, w.p) });
      if (host) HK_cut(h, q);
    } });
  return A;
}
BUS.on('levelEnd', () => {
  for (const h of ED.heroes) if (h.act && ['HK_cast', 'HK_saved', 'HK_carry'].includes(h.act.name)) endAction(h);   // (not words: the names of his actions)
}, 'global');
/** In a show the thread crosses to a ring or takes the one the show points him at. Hold for a cast of the body if it has company. */
def('shows', 'hook', { step(h, I, B) {
  if (MOV.off) return false;
  const A = h.act;
  if (A && A.name === 'HK_carry') { I.press(SLOT_ACTS[0]); return true; }
  const i = h.slots.indexOf('hook'); if (i < 0 || !ART_knows(h, 'hook') || !HK_up()) return false;
  if (A && A.name === 'HK_cast') {
    I._d[SLOT_ACTS[i]] = !!B.HK_spin && A.part !== 'swing';
    if (A.part === 'swing') I.aimAt = THR_best(h, A.marks[0].p, h.aim, Math.PI, TUNE.foeThrow) || [h.x + 80, h.y]; return true;
  }
  if (A || h.cds.hook > 0 || h.ember < skillCost(h, REG.skills.hook)) return false;
  const q = HK_marks(h)[0]; if (!q) return false;
  I.aimAt = [q.p.x, q.p.y]; I.press(SLOT_ACTS[i]); B.HK_spin = q.kind === 'light' && botCrowd(h.x, h.y, 52).n > 0; I._d[SLOT_ACTS[i]] = true; botDid('hook' /* not words */); return true;
} });
window.__edHook = { K: HK, marks: HK_marks, cast: HK_cast, weight: HK_weight, valid: HK_valid, lesson: HK_lesson, lip: HK_lip, at: HK_at, foot: HK_foot, ferry: (...a) => HK_ferry(...a) };
