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
 *     moment: { verb, secs, win, hero, stand, prep, botStep, card } (Part F: a 52in1 moment, below) })
 * The heroes' numbers are TUNING.md's ("Clips"). Part G appends its clips at the end, so the takes' numbers stay.
 * A MOMENT (52in1's round of moments; 98-hub.js plays it): verb (the protocol's: reach, defeat, destroy, survive, throw),
 * secs (3 to 60), win: 'waystone' (0.7 s on it), 'boss' (its fall), 'blasts:N' (N foes slain by kegs he set off),
 * 'tosses:N' (N foes slain by the blasts of kegs he threw and of those they set off: 24-moves.js MOV.tossKills) or
 * 'survive' (standing at the end); its own hero, stand, prep and botStep in place of the clip's; card: true keeps the
 * depth's card its whole time from the 3-2-1 (its tip is how the moment is won), else it is gone by GO. Its id is its
 * hub:moment tag's (the head, in this order), its goal the line moment.<id with _>.goal (91-reel.lines.json), the tag's
 * GOAL word for word. The depth is a fresh hero's first visit (or the scene's own visit), built from the scene's own
 * seed; the round's seed picks his stand among six vetted ones (to reach the waystone, the quietest ways there, far
 * apart, none in a foe's sight at GO and the waystone shown; by a boss, inside its wake range; by the kegs, the three
 * densest clusters, quiet at the start), and the place is the same whichever he stands on, so every round of one moment
 * is as fair as the next: tune its hero (TUNING.md, "Moments"), never the game. Its botStep is the plan a player follows
 * there, for the autopilot to measure it by (REEL_run, REEL_hunt, REEL_lure, REEL_toss, REEL_swim: D171).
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
/** a moment's depth with only its boss: every other foe gone (a fight of its own) */
function REEL_alone() { const B = ED.boss; ED.foes.length = 0; if (B) ED.foes.push(B); }
/** no foe within r of (x, y) (but a boss): a place a moment starts quiet */
function REEL_shoo(x, y, r) { for (let i = ED.foes.length - 1; i >= 0; i--) { const m = ED.foes[i]; if (!m.boss && Math.hypot(m.x - x, m.y - y) < r) ED.foes.splice(i, 1); } }
/** a moment to reach the waystone, as a player runs it (its botStep, the autopilot at the controls): straight for the
 *  waystone along a field of its own, round walls and gaps, easing in over its last steps (ice slides on); the
 *  autopilot's rolls kept, and its blows only at a foe in the way (at arm's length, ahead of him) or while he has come
 *  no closer for over half a second (a doorway held), never a step after a foe elsewhere; held a second, he steps round
 *  it, a side at a time, and past one and a half rolls by; a swing he is in finishes. map: the map his way is read on
 *  (the level's; REEL_swim: its deep water open), and afloat he only steers */
function REEL_run(c, h, I, dt, map = ED.L.map) {
  const L0 = ED.L, e = L0.exit; if (!e) return;
  if (!c.run || c.run.map !== map) { c.run = new E.FlowField(map); c.run.update(e.x, e.y); c.rr = { best: Infinity, t: 0, side: 1 }; }
  const R = c.rr, d = Math.hypot(e.x - h.x, e.y - h.y), pd = c.run.d[Math.floor(h.y / T16) * L0.map.w + Math.floor(h.x / T16)];
  if (pd < R.best) { R.best = pd; R.t = 0; } else if (d > 12) R.t += dt || 0;
  const afloat = !!(h.act && h.act.name === 'MOV_swim');
  if (!afloat && (I._p.dodge || (h.act && !(h.act.free || h.act.cancel === 'skill')))) return;
  let mv = d < 22 ? [(e.x - h.x) / (d || 1), (e.y - h.y) / (d || 1)] : c.run.dir(h.x, h.y, e.x, e.y); const k = d < 16 ? Math.max(.25, d / 16) : 1;
  if (!(mv[0] || mv[1])) return;
  if (afloat) { R.t = 0; I.worldMove = mv; I.aimAt = [h.x + mv[0] * 30 + .01, h.y + mv[1] * 30]; return; }   // (no blow and no roll in the water: 24-moves.js)
  const block = ED.foes.find(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < (m.r || 5) + 14 && (m.x - h.x) * mv[0] + (m.y - h.y) * mv[1] > 0);
  if (block) I.aimAt = [block.x, block.y];
  else if (R.t < .6) { for (const a of SLOT_ACTS) { I._p[a] = false; I._d[a] = false; } I.aimAt = [h.x + mv[0] * 30 + .01, h.y + mv[1] * 30]; }
  if (R.t > 1) {   // held: round it, then past it
    const a = botSafeDir(h, Math.atan2(mv[1], mv[0]) + R.side * 1.2, 30); mv = [Math.cos(a), Math.sin(a)];
    if (R.t > 1.5) { R.t = 0; R.best = pd; R.side = -R.side; if (h.dodges > 0 && h.dodgeT <= 0) { I.worldMove = mv; I.press('dodge'); return; } }
  }
  I.worldMove = [mv[0] * k, mv[1] * k];
}
/** how far round a stand to reach the waystone no foe stands at the start: a foe sees a hero who stands still at 150
 *  (AI.aware, at the shipped sight: the set-up is the same on every copy, whatever a player's own knobs) and an idle one
 *  strolls up to 34 from its post (AI.idle), so one beyond this never finds him while he gets his bearings */
const REEL_QUIET = 190;
/** a moment to reach the waystone's stands: cells lo to hi steps from it on ground the autopilot walks, clear of solid
 *  things, whose shortest way there passes the fewest foes as the depth starts (those within 40 of it and further than
 *  REEL_QUIET from the cell: the prep clears the nearer, REEL_way): the quietest third of them (and every cell as quiet
 *  as the last of it), k taken six cells apart or more (the quietest, then those nearest it; closer only where too few
 *  are), nearest first, each facing the waystone. So the round's seed moves where he starts, not by a step, and the
 *  stands keep together enough that clearing round them leaves the depth most of its foes */
function REEL_ways(L0, lo, hi, k = 6) {
  const e = L0.exit; if (!e) return [];
  const M = L0.map, W = M.w, F = new E.FlowField(M); F.update(e.x, e.y);
  const foes = ED.foes.filter(m => m.alive && !m.boss), out = [];
  for (let cy = 0; cy < M.h; cy++) for (let cx = 0; cx < W; cx++) {
    const i = cy * W + cx, d = F.d[i]; if (d < lo || d > hi) continue;
    const x = (cx + .5) * T16, y = (cy + .5) * T16; if (!botWalkable(L0, x, y) || L0.things.some(t => t.solid && !t.dead && Math.hypot(t.x - x, t.y - y) < (t.r || 5) + 7)) continue;
    const met = new Set(); let j = i;
    for (let n = 0; n < hi + 2 && F.d[j] > 0; n++) {   // (down the field, a step at a time)
      const px0 = (j % W + .5) * T16, py0 = ((j / W | 0) + .5) * T16; for (const m of foes) if (Math.abs(m.x - px0) < 40 && Math.abs(m.y - py0) < 40 && Math.hypot(m.x - px0, m.y - py0) < 40 && Math.hypot(m.x - x, m.y - y) >= REEL_QUIET) met.add(m);
      const jx = j % W, jy = j / W | 0; let nx = -1;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = (jy + dy) * W + jx + dx; if (jx + dx >= 0 && jx + dx < W && jy + dy >= 0 && jy + dy < M.h && F.d[q] < F.d[j] && (nx < 0 || F.d[q] < F.d[nx])) nx = q; }
      if (nx < 0) break; j = nx;
    }
    out.push({ d, i, x, y, n: met.size });
  }
  if (!out.length) return [];
  out.sort((a, b) => a.n - b.n || a.d - b.d || a.i - b.i);
  const most = out[Math.min(out.length, Math.max(k, Math.ceil(out.length / 3))) - 1].n, q0 = out[0], pick = [];
  const calm = out.filter(o => o.n <= most).sort((a, b) => Math.hypot(a.x - q0.x, a.y - q0.y) - Math.hypot(b.x - q0.x, b.y - q0.y) || a.i - b.i);
  for (let gap = 6 * T16; pick.length < Math.min(k, calm.length) && gap >= 1; gap /= 2)
    for (const q of calm) if (pick.length < k && !pick.includes(q) && pick.every(p => Math.hypot(p.x - q.x, p.y - q.y) >= gap)) pick.push(q);
  return pick.sort((a, b) => a.d - b.d || a.i - b.i).map(q => ({ x: q.x, y: q.y, facing: Math.atan2(e.y - q.y, e.x - q.x) }));
}
/** a moment to defeat its boss, as a player fights it (its botStep): the autopilot never gives up on the boss (it sets
 *  aside for 25 s a foe it has chased 9 s without a blow: the Brood Mother out of reach on her web) */
function REEL_hunt(c, h) { if (c.boss && h.bot.ignore) h.bot.ignore.delete(c.boss); }
/** a moment to reach the waystone (its prep): no foe on its rune circle (within 90; they come, from the depth round it)
 *  nor within REEL_QUIET of any of its stands, so none finds him at GO whichever he stands on, and the depth is the same
 *  whichever that is; the waystone known from the start (its cell seen, as by a player who has glimpsed it: the HUD's
 *  arrow at the screen's edge and the minimap show the way from the 3-2-1 on) */
function REEL_way(L0, h, c) {
  const e = L0.exit; if (!e) return;
  REEL_shoo(e.x, e.y, 90); for (const s of (c && c.stands) || []) REEL_shoo(s.x, s.y, REEL_QUIET);
  reveal(L0, e, 2);
}
/** the n densest clusters of a kind (each the thing with the most others within r, none within 2r of one taken) */
function REEL_clusters(L0, kind, r, n) {
  const T = L0.things.filter(t => t.kind === kind && !t.dead), sc = T.map(t => [t, T.filter(u => u !== t && Math.hypot(u.x - t.x, u.y - t.y) < r).length]).sort((a, b) => b[1] - a[1]), out = [];
  for (const [t] of sc) { if (out.length >= n) break; if (!out.some(o => Math.hypot(o.x - t.x, o.y - t.y) < r * 2)) out.push(t); }
  return out;
}
/** a moment's kegs keep who set them off: a keg his hit lit is his, and so is one his kegs' blast lit; one a foe struck
 *  (the game lights it in the hero's name: 45-mechanics-core.js) or one such a keg lit is no one's. While a keg of his
 *  goes up c.heroBlast is true, and the foes its blast slays count (91-attract.js); the kegs play as ever */
function REEL_mine(L0, c) {
  for (const k of L0.things) {
    if (k.kind !== 'keg') continue;
    const hit0 = k.onHit, up0 = k.update;
    k.onHit = function (hit) { if (this.fuse < 0) this.mine = c.heroBlast !== undefined ? c.heroBlast : !!(hit && hit.src && hit.src.team === 'hero'); return hit0.call(this, hit); };
    k.update = function (dt, L1) { const was = c.heroBlast; c.heroBlast = !!this.mine; try { return up0.call(this, dt, L1); } finally { c.heroBlast = was; } };
  }
}
/** the Powder Vaults' moment as a player plays it (its botStep): the cluster he stands by kept between him and the foes
 *  coming (30 units off its far side), no blow of his own but at a foe at arm's length (his own kills count for
 *  nothing); once enough of them stand in it (all he still needs, or most of those coming; one, past 18 s) an Ember
 *  Bolt at a keg of it sets it off (the clip's own shot, its botStep); a cluster gone, the nearest kegs left (two or more
 *  together) */
function REEL_lure(c, h, I, dt) {
  const L0 = ED.L, live = k => !k.dead && !(k.fuse >= 0), kegs = L0.things.filter(t => t.kind === 'keg' && live(t));
  if (!c.lc || !c.lc.some(live)) {
    let t0 = null, bd = 1e9; for (const t of kegs) { const d = Math.hypot(t.x - h.x, t.y - h.y); if (d < bd && kegs.some(u => u !== t && Math.hypot(u.x - t.x, u.y - t.y) < 40)) { bd = d; t0 = t; } }
    c.lc = t0 ? kegs.filter(u => Math.hypot(u.x - t0.x, u.y - t0.y) < 40) : [];
  }
  const K = c.lc.filter(live), kx = K.reduce((a, k) => a + k.x, 0) / (K.length || 1), ky = K.reduce((a, k) => a + k.y, 0) / (K.length || 1);
  const F = ED.foes.filter(m => m.alive && m.team === 'foe' && Math.hypot(m.x - kx, m.y - ky) < 220), win = +String(c.S.moment.win).slice(7);
  const inIt = F.filter(m => K.some(k => Math.hypot(m.x - k.x, m.y - k.y) < 30)).length, need = c.t > 18 ? 1 : Math.max(1, Math.min(win - c.blasts, Math.ceil(F.length * .6)));
  c.kegs = inIt >= need ? K : [];   // (the shot waits for them)
  if (K.length && !I._p.dodge && !(h.act && !(h.act.free || h.act.cancel === 'skill'))) {
    let ax = h.x - kx, ay = h.y - ky;   // (no foe coming: he keeps his side of it)
    if (F.length) { ax = kx - F.reduce((a, m) => a + m.x, 0) / F.length; ay = ky - F.reduce((a, m) => a + m.y, 0) / F.length; }
    const al = Math.hypot(ax, ay) || 1, px0 = kx + ax / al * 30, py0 = ky + ay / al * 30, d = Math.hypot(px0 - h.x, py0 - h.y);
    let mv = [0, 0];
    if (d > 6 && botWalkable(L0, px0, py0)) {
      if (d < 40) mv = [(px0 - h.x) / d, (py0 - h.y) / d];
      else { if (!c.lf || c.lf.map !== L0.map) c.lf = new E.FlowField(L0.map); c.lf.update(px0, py0); mv = c.lf.dir(h.x, h.y, px0, py0); }
    }
    const close = ED.foes.find(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < (m.r || 5) + 12);
    for (const a of SLOT_ACTS) if (a !== 's0' || !close) { I._p[a] = false; I._d[a] = false; }   // (a foe at arm's length: the basic blow only, never a leap away)
    I.worldMove = mv; I.aimAt = close ? [close.x, close.y] : [kx, ky];
  }
  REG.scene['powder-vaults'].botStep(c, h, I, dt);   // (the shot: the clip's own)
}
/** the Powder Vaults' plan: the Ember Bolt he casts at a keg (botStep) is known once it has gone */
function REEL_kegShot(h, c) { BUS.on('skill', e => { if (e.h === h && e.id === 'ember' && c.keg) { c.shot = c.keg; c.keg = null; c.kegT = .8; c.bolts = (c.bolts || 0) + 1; } }, 'level'); }

/** a crowd for a thrown keg from (x, y): the most foes within 40 of one of them (two at least), lo to hi from (x, y), as
 *  { x, y, n } (their middle), or null */
function REEL_crowdFrom(x, y, lo, hi) {
  let best = null;
  for (const m of ED.foes) { if (!m.alive || m.untargetable || m.spawnT > 0) continue; const d = Math.hypot(m.x - x, m.y - y); if (d < lo || d > hi) continue; const c = botCrowd(m.x, m.y, 40); if (c.n >= 2 && (!best || c.n > best.n)) best = c; }
  return best;
}
/** the plan for a keg in hand (the Powder Vaults' clip once, the keg toss's moment throughout; Part G, 24-moves.js): a
 *  keg in his hands is thrown, once it is up, at the crowd 40 to its range away (stepping back from a foe at arm's
 *  length first: out of its reach while he heaves), no roll or skill pressed meanwhile (a roll would set it down); with
 *  none, at keg k, walked to (on a field of its own; no new skill started on the way, but a blow at a foe at arm's
 *  length) and lifted. -> true while it has him (the autopilot's presses held) */
function REEL_kegPlan(c, h, I, k) {
  const L0 = ED.L, a = h.act, stop = () => { for (const b of SLOT_ACTS) { I._p[b] = false; I._d[b] = false; } I._p.dodge = false; };
  if (a && a.name === 'MOV_carry') {
    stop(); I.worldMove = [0, 0];
    if (a.toss >= 0 || a.t < MOV_KEG.lift) return true;
    const close = ED.foes.filter(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 34);
    if (close.length) { let ax = 0, ay = 0; for (const m of close) { ax += h.x - m.x; ay += h.y - m.y; } const l = Math.hypot(ax, ay) || 1, d = botSafeDir(h, Math.atan2(ay / l, ax / l), 24); I.worldMove = [Math.cos(d), Math.sin(d)]; return true; }   // (too close to throw: a step away)
    const cr = MOV_crowd(h, 2) || MOV_crowd(h, 1);
    if (cr) { a.throwAt = [cr.x, cr.y]; c.throws = (c.throws || 0) + 1; return true; }
    const m = ED.foes.filter(q => q.alive && !q.untargetable && Math.hypot(q.x - h.x, q.y - h.y) < 220).sort((p, q) => Math.hypot(p.x - h.x, p.y - h.y) - Math.hypot(q.x - h.x, q.y - h.y))[0];   // (none in range: toward the nearest within 220, round walls; none: he waits with it)
    if (m) { if (!c.kf || c.kf.map !== L0.map) c.kf = new E.FlowField(L0.map); const key = Math.floor(m.x / T16) + ',' + Math.floor(m.y / T16); if (c.kft !== key) { c.kft = key; c.kf.update(m.x, m.y); } I.worldMove = c.kf.dir(h.x, h.y, m.x, m.y); I.aimAt = [m.x, m.y]; }
    return true;
  }
  if (!k) return false;
  if ((a && !a.free) || h.dodgeT > 0) { for (const b of SLOT_ACTS) { I._p[b] = false; I._d[b] = false; } return true; }   // (busy: nothing new started, so he is free for it soon)
  if (Math.hypot(k.x - h.x, k.y - h.y) < h.r + k.r + 7 && heroFree(h)) { stop(); MOV_lift(h, k); return true; }
  const close = ED.foes.find(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < (m.r || 5) + 12);
  for (const b of SLOT_ACTS) if (b !== 's0' || !close) { I._p[b] = false; I._d[b] = false; }   // (on his way, a blow only at a foe at arm's length)
  if (!c.kf || c.kf.map !== L0.map) c.kf = new E.FlowField(L0.map);
  const d = Math.hypot(k.x - h.x, k.y - h.y), key = Math.floor(k.x / T16) + ',' + Math.floor(k.y / T16);
  if (c.kft !== key) { c.kft = key; c.kf.update(k.x, k.y); }
  const mv = d < 24 ? [(k.x - h.x) / d, (k.y - h.y) / d] : c.kf.dir(h.x, h.y, k.x, k.y);
  I.worldMove = mv; I.aimAt = close ? [close.x, close.y] : [k.x, k.y];
  return true;
}
/** the Powder Vaults' clip throws one keg (Part G), once its bolts have done their work (two Ember Bolts cast at kegs,
 *  or from its 12th second) and until its 22nd: once he can act, a keg within 90 of him with a crowd (two foes or more)
 *  40 to 110 from it and no foe within 24 of it is walked to and lifted, then thrown at them (a keg lit meanwhile, or one
 *  not reached in 3 s, gives way to the next). The clip's idea is the bolt lighting kegs as foes pass: the throw adds
 *  to it, after */
function REEL_clipToss(c, h, I, dt) {
  const a = h.act;
  if (a && a.name === 'MOV_carry') return REEL_kegPlan(c, h, I, null);
  if (c.tossed || ((c.bolts || 0) < 2 && c.t < 12) || c.t > 22 || MOV.off) return false;
  if (c.tk && (!MOV_kegFree(c.tk) || (c.tkT = (c.tkT || 0) + dt) > 3)) c.tk = null;
  if (!c.tk) {
    for (const k of ED.L.things) if (MOV_kegFree(k) && Math.hypot(k.x - h.x, k.y - h.y) < 90 && !ED.foes.some(m => m.alive && Math.hypot(m.x - k.x, m.y - k.y) < 24) && REEL_crowdFrom(k.x, k.y, 40, 110)) { c.tk = k; c.tkT = 0; break; }
    if (!c.tk) return false;
  }
  if (REEL_kegPlan(c, h, I, c.tk)) { if (h.act && h.act.name === 'MOV_carry') { c.tossed = true; c.tk = null; } return true; }
  return false;
}
// 1. THE POWDER VAULTS (depth 1): kegs, and the hero lighting them with an Ember Bolt as foes pass by one
def('scene', 'powder-vaults', { at: 'level', depth: 1, hero: REEL_W(6, 3, [1, 2]), shot: 10,
  stand: L0 => { const k = REEL_cluster(L0, 'keg', 40); return k ? REEL_band(L0, k.x, k.y, 3, 4) : []; },
  prep(L0, h, c) { REEL_aware(L0, h.x, h.y, 2); REEL_kegShot(h, c); },
  // a keg in sight within 160, a foe by it and none between: once he can act, the Ember Bolt goes alone (the
  // autopilot's own presses wait that step) until it has, or 1.5 s pass; while it winds up he stands, aimed from the
  // hand that throws it (the bolt leaves from there, and the autopilot would turn him to its own foe)
  botStep(c, h, I, dt) {
    if (!c.moment && REEL_clipToss(c, h, I, dt)) return;   // (the clip: one keg lifted and thrown into a pack, Part G; the moment's lure calls this too, without it)
    const s = h.slots.indexOf('ember'); if (s < 0) return;
    const L0 = ED.L, hold = k => { const [hx, hy] = h.rig.hand('L'), a = Math.atan2(k.y - hy, k.x - hx); for (const b of SLOT_ACTS) { I._p[b] = false; I._d[b] = false; } I.aimAt = [h.x + Math.cos(a) * 30, h.y + Math.sin(a) * 30]; };
    if (c.shot) { if (h.act && h.act.skill === 'ember' && !c.shot.dead) { hold(c.shot); I._p.dodge = false; I.worldMove = [0, 0]; return; } c.shot = null; }
    if ((c.kegT = (c.kegT || 0) - dt) > 0) return;
    const ok = k => k && !k.dead && !(k.fuse >= 0) && Math.hypot(k.x - h.x, k.y - h.y) <= 160 && REEL_sees(L0, h, k.x, k.y);
    let k = ok(c.keg) ? c.keg : null;
    if (!k) for (const t of c.kegs || L0.things) if (t.kind === 'keg' && ok(t) && REEL_clear(h, t.x, t.y) && ED.foes.some(m => m.alive && Math.hypot(m.x - t.x, m.y - t.y) < 30)) { k = t; break; }   // (c.kegs: the moment's, only those, once it is time)
    if (!k) { c.keg = null; return; }
    if (c.keg !== k) { c.keg = k; c.kegAt = c.t; }
    if (c.t - c.kegAt > 1.5) { c.keg = null; c.kegT = .5; return; }
    if ((h.act && !(h.act.free || h.act.cancel === 'skill')) || !REEL_clear(h, k.x, k.y)) return;
    hold(k); I.press(SLOT_ACTS[s]); I._d[SLOT_ACTS[s]] = true;
  },
  clip: { secs: 26, plan: 'fight' },
  // the moment: six foes blown up in 30 s, from a stand by one of the three densest clusters, its three nearest packs coming
  moment: { verb: 'destroy', secs: 30, win: 'blasts:6', hero: REEL_W(3), botStep: REEL_lure, card: true,   // (the depth's card: lure them to the kegs)
    stand: L0 => REEL_clusters(L0, 'keg', 40, 3).flatMap(k => REEL_band(L0, k.x, k.y, 2, 3, 2)),
    // (the three clusters quiet at the start, whichever he stands by: a pack has to be brought to the kegs, the mechanic's
    // own tip, or a strike at GO would take it standing there)
    prep(L0, h, c) { for (const k of REEL_clusters(L0, 'keg', 40, 3)) REEL_shoo(k.x, k.y, 70); REEL_aware(L0, h.x, h.y, 3); REEL_kegShot(h, c); REEL_mine(L0, c); } } });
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
  clip: { secs: 28, plan: 'exit' },
  moment: { verb: 'reach', secs: 30, win: 'waystone', hero: REEL_W(7, 4), prep: REEL_way, botStep: REEL_run,
    stand: L0 => REEL_ways(L0, 52, 64) } });   // (no cell of the depth is further than 63 steps from it)
// 4. THE MOLTEN THRONE (depth 5): the Cinder King
def('scene', 'molten-throne', { at: 'level', depth: 5, hero: REEL_W(16, 8, [2, 3]), shot: 14, stand: REEL_boss,
  clip: { secs: 32, plan: 'fight', pace: [[4, 1], [24, 0]] },
  moment: { verb: 'defeat', secs: 60, win: 'boss', hero: REEL_W(7, 4, [1, 2]), stand: REEL_boss, prep: REEL_alone, botStep: REEL_hunt } });   // (the King wakes at GO: he stands in his wake range)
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
  clip: { secs: 26, plan: 'fight' },
  moment: { verb: 'survive', secs: 30, win: 'survive', hero: REEL_W(9, 0, null, { potions: 2 }),
    stand: L0 => { const n = REEL_near(L0, 'nest', L0.w * T16 / 2, L0.h * T16 / 2); return n ? REEL_band(L0, n.x, n.y, 2, 3) : []; },
    prep(L0, h) { REEL_aware(L0, h.x, h.y, 0, 240); } } });
// 7. CODEX in the Stilled Clockworks (depth 9): in a time well, two packs coming
def('scene', 'codex', { at: 'level', depth: 9, hero: { character: 'codex', level: 16, ilvl: 8, rarity: [1, 2] }, shot: 12,
  stand: L0 => { const w = REEL_near(L0, 'MKB_well' /* not words */, L0.start.x, L0.start.y); return w ? REEL_band(L0, w.x, w.y, 1, 2) : []; },
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 2); },
  clip: { secs: 26, plan: 'fight' } });
// 8. THE RIME DEEP (depth 6): a rime crystal struck as a pack gathers round it, freezing it solid
def('scene', 'rime-deep', { at: 'level', depth: 6, hero: REEL_W(12, 6), shot: 10,
  moment: { verb: 'reach', secs: 25, win: 'waystone', hero: REEL_W(12, 6), prep: REEL_way, botStep: REEL_run,
    stand: L0 => REEL_ways(L0, 26, 34) },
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
  clip: { secs: 32, plan: 'fight', pace: [[4, 1], [24, 0]] },
  moment: { verb: 'defeat', secs: 60, win: 'boss', hero: REEL_W(14, 11, [2, 2]), stand: REEL_boss, prep: REEL_alone, botStep: REEL_hunt } });   // (less life, the same gear: her blows tell)
// 10. THE HOWLING GALLERIES (depth 4): by the gale vent nearest the start, its pack coming down the wind
def('scene', 'howling-galleries', { at: 'level', depth: 4, hero: REEL_W(10, 5), shot: 10,
  stand: L0 => { const v = REEL_near(L0, 'galevent', L0.start.x, L0.start.y); return v ? REEL_band(L0, v.x, v.y, 2, 3) : []; },
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 1); },
  clip: { secs: 26, plan: 'fight' },
  moment: { verb: 'reach', secs: 30, win: 'waystone', hero: REEL_W(8, 4), prep: REEL_way, botStep: REEL_run,
    stand: L0 => REEL_ways(L0, 40, 50) } });
// 11. DAN in the Crimson Rush (depth 12): from the depth's start, the nearest packs coming
def('scene', 'dan', { at: 'level', depth: 12, hero: { character: 'dan', level: 22, ilvl: 11, rarity: [1, 2] }, shot: 12,
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 2); },
  clip: { secs: 28, plan: 'fight' } });
// 12. THE SHUDDERING DESCENT (depth 15): the Deep Wyrm
def('scene', 'shuddering-descent', { at: 'level', depth: 15, hero: REEL_W(30, 16, [2, 3]), shot: 14, stand: REEL_boss,
  clip: { secs: 32, plan: 'fight', pace: [[4, 1], [24, 0]] },
  moment: { verb: 'survive', secs: 30, win: 'survive', hero: REEL_W(17, 9), stand: REEL_boss, prep() {} } });   // (the Wyrm wakes at GO: he stands in its wake range)
// 13. THE KEG TOSS (depth 1; Part G, 24-moves.js): a moment, no clip. By the densest cluster of kegs, made a compact
//     pile of four, and three kegs more about it off the waves' way in, husks come in three waves of four from three
//     sides, 80 to 115 away in sight of the kegs (at GO, at 6 s and at 12 s): six of them blown up by kegs he throws
//     (their blasts and those of the kegs they set off: 24-moves.js MOV_wrap; not a keg his blade or a foe lit: the
//     moment is the throw, the Powder Vaults' is the lure). A keg's blast takes a wave, never two: six asks for two
//     waves at least. He stands by a keg of the pile in front of it toward the first wave, every keg of it behind him
//     (a throw at that wave sets none of his own off), in reach of it (its prompt at GO), facing the first wave
/** the keg toss's cluster: the keg with the most others within 40 (none: null) */
const REEL_tossKeg = L0 => REEL_clusters(L0, 'keg', 40, 1)[0] || null;
/** the keg toss's three wave spots round its cluster k: cells 5 to 9 steps from it, 80 to 115 away and in its sight, the
 *  three furthest apart (the first two, then the one furthest from both) */
function REEL_tossSpots(L0, k) {
  const sp = REEL_band(L0, k.x, k.y, 5, 9, 32).filter(p => { const d = Math.hypot(p.x - k.x, p.y - k.y); return d >= 80 && d <= 115 && REEL_sees(L0, k, p.x, p.y); });
  let a = null, b = null, far = -1;
  for (const p of sp) for (const q of sp) { const d = Math.hypot(p.x - q.x, p.y - q.y); if (d > far) { far = d; a = p; b = q; } }
  if (!a) return sp;
  let c = null, cf = -1; for (const p of sp) { const d = Math.min(Math.hypot(p.x - a.x, p.y - a.y), Math.hypot(p.x - b.x, p.y - b.y)); if (d > cf) { cf = d; c = p; } }
  return c && cf > 30 ? [a, b, c] : [a, b];
}
/** a wave of the keg toss: four husks at spot p, spread, coming (their rolls the wave's own: every round the same) */
function REEL_tossWave(p, n, rise) { for (const m of spawnPack(p.x, p.y, { kind: 'husk', pool: ['husk'], n: 4, instant: !rise, radius: 22, rng: RNG('scene:keg-toss:wave' + n) })) if (m.ai) m.ai.aware = true; }
/** the keg toss's depth kegs about keg k (within 45 of it, but k): its prep takes them away, the pile in their place */
const REEL_tossGone = (k, t) => t.kind === 'keg' && t !== k && !t.dead && Math.hypot(t.x - k.x, t.y - k.y) < 45;
/** the keg toss's pile: keg k and three more laid behind it, away from the first wave's spot w0 (12 back and 9 either
 *  side, then 22 back; further back or wider where there is no room), compact, so that a stand in front of it has every
 *  keg of it behind him: [{ x, y }] the three, not yet placed (its prep places them; its stands reckon with them before) */
function REEL_tossPile(L0, k, w0) {
  const a = w0 ? Math.atan2(w0.y - k.y, w0.x - k.x) : 0, ux = Math.cos(a), uy = Math.sin(a), out = [];
  for (const [f, s] of [[-12, -9], [-12, 9], [-22, 0], [-24, -12], [-24, 12], [-34, 0], [-14, -18], [-14, 18], [-34, -11], [-34, 11]]) {
    if (out.length >= 3) break;
    const x = k.x + ux * f - uy * s, y = k.y + uy * f + ux * s;
    if (!kegRoom(L0, x, y) || !botWalkable(L0, x, y) || out.some(q => Math.hypot(q.x - x, q.y - y) < 11) || L0.things.some(o => o.solid && !o.dead && o !== k && !REEL_tossGone(k, o) && Math.hypot(o.x - x, o.y - y) < (o.r || 5) + 6)) continue;
    out.push({ x, y });
  }
  return out;
}
/** how far ahead of (x, y), toward point w, the furthest of points C lies (0: none ahead of him) */
const REEL_ahead = (C, x, y, w) => { const l = Math.hypot(w.x - x, w.y - y) || 1, ux = (w.x - x) / l, uy = (w.y - y) / l; return Math.max(0, ...C.map(c => (c.x - x) * ux + (c.y - y) * uy)); };
/** would a keg thrown from (x, y) the shortest way (24-moves.js MOV_landAt: 38 and his width), toward w or up to 60
 *  degrees either side of it, burst clear of every keg of C (past a keg's blast on another: 34 and its width, and 1)? */
const REEL_clearArc = (C, x, y, w) => { const a0 = Math.atan2(w.y - y, w.x - x), R = MOV_KEG.near + 4.5; for (let d = -60; d <= 60; d += 10) { const a = a0 + d * E.DEG, lx = x + Math.cos(a) * R, ly = y + Math.sin(a) * R; if (C.some(c => Math.hypot(c.x - lx, c.y - ly) < 40)) return false; } return true; };
/** the keg toss's stands: by a keg of its pile (k and REEL_tossPile's), 14 from the keg's middle on ground the
 *  autopilot walks and clear of every solid thing (a keg in reach at GO: the prompt shows at once), in front of the pile
 *  toward the first wave's spot, every keg of it far enough behind him that a keg he throws at that wave, 60 degrees
 *  either side, sets none off (REEL_clearArc); where fewer than two such stands are, every keg of it behind him, then
 *  lying 6 or 12 ahead at the most, then any on that side; six at most, spread, each facing the first wave's spot (a
 *  throw at GO with no foe in range goes that way: 24-moves.js MOV_aim) */
function REEL_byKegs(L0, k) {
  let out = [];
  const W = REEL_tossSpots(L0, k), w0 = W[0], C = [k].concat(REEL_tossPile(L0, k, w0));
  for (const t of C) for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, x = t.x + Math.cos(a) * 14, y = t.y + Math.sin(a) * 14;
    if (!botWalkable(L0, x, y) || L0.things.some(o => o.solid && !o.dead && o !== k && !REEL_tossGone(k, o) && Math.hypot(o.x - x, o.y - y) < (o.r || 5) + 5.5) || C.some(o => Math.hypot(o.x - x, o.y - y) < 10.5)) continue;
    out.push({ x, y, facing: w0 ? Math.atan2(w0.y - y, w0.x - x) : Math.atan2(y - k.y, x - k.x) || 0, ahead: w0 ? REEL_ahead(C, x, y, w0) : 0, clear: !!w0 && REEL_clearArc(C, x, y, w0) });
  }
  if (w0) for (const lim of [0, .5, 6, 12, -1]) {
    const f = lim < 0 ? out.filter(p => (p.x - k.x) * (w0.x - k.x) + (p.y - k.y) * (w0.y - k.y) > 0) : lim === 0 ? out.filter(p => p.clear) : out.filter(p => p.ahead <= lim);
    if (f.length >= 2) { out = f; break; }
  }
  const pick = [];   // (six spread: each the furthest from those picked, from the one nearest the pile's first keg)
  out.sort((p, q) => Math.hypot(p.x - k.x, p.y - k.y) - Math.hypot(q.x - k.x, q.y - k.y));
  if (out.length) pick.push(out[0]);
  while (pick.length < Math.min(6, out.length)) { let best = null, bd = -1; for (const q of out) { if (pick.includes(q)) continue; const d = Math.min(...pick.map(p => Math.hypot(p.x - q.x, p.y - q.y))); if (d > bd) { bd = d; best = q; } } pick.push(best); }
  return pick.map(p => ({ x: p.x, y: p.y, facing: p.facing }));
}
/** the keg toss's three kegs more, about its pile (the kegs within 40 of k, placed): 44 to 76 from k on open floor, 42
 *  from every keg of the pile and 40 from each other (a keg's blast reaches 34 and a keg's width: one set off takes no
 *  other), off the waves' way in (40 from the line from each spot of W to k: a keg thrown at a wave coming bursts clear
 *  of them), off the stands and clear of a throw from each at the first wave (REEL_clearArc, as the pile is); where too
 *  few fit, the way in is asked less of (30, 20, then none), then the throw from the stands no more */
function REEL_tossMore(L0, k, W, stands) {
  const C = L0.things.filter(t => t.kind === 'keg' && !t.dead && Math.hypot(t.x - k.x, t.y - k.y) < 40), put = [], S = stands || [];
  const seg = (p, x, y) => { const dx = k.x - p.x, dy = k.y - p.y, l2 = dx * dx + dy * dy || 1, u = clamp(((x - p.x) * dx + (y - p.y) * dy) / l2, 0, 1); return Math.hypot(x - p.x - dx * u, y - p.y - dy * u); };
  for (const [way, back] of [[40, 1], [30, 1], [20, 1], [0, 1], [40, 0], [30, 0], [20, 0]]) for (let i = 0; i < 96 && put.length < 3; i++) {
    const an = i * 2.4, r0 = 44 + (i % 5) * 8, x = k.x + Math.cos(an) * r0, y = k.y + Math.sin(an) * r0;
    if (!botWalkable(L0, x, y) || !kegRoom(L0, x, y) || C.some(t => Math.hypot(t.x - x, t.y - y) < 42) || put.some(p => Math.hypot(p.x - x, p.y - y) < 40)) continue;
    if (W.some(p => seg(p, x, y) < way) || S.some(q => Math.hypot(q.x - x, q.y - y) < 14) || (back && W[0] && S.some(q => !REEL_clearArc([{ x, y }], q.x, q.y, W[0])))) continue;
    put.push({ x, y });
  }
  for (const p of put) addThing(L0, makeKeg(p.x, p.y));
  return put.length;
}
/** the keg toss as a player plays it (its botStep): the keg nearest him lifted, walked to if need be, and thrown at the
 *  crowd 40 to its range away (REEL_kegPlan); no keg left within 200: the autopilot fights on */
function REEL_toss(c, h, I) {
  let k = null, bd = 200; for (const t of ED.L.things) if (MOV_kegFree(t)) { const d = Math.hypot(t.x - h.x, t.y - h.y); if (d < bd) { bd = d; k = t; } }
  REEL_kegPlan(c, h, I, k);
}
def('scene', 'keg-toss', { at: 'level', depth: 1,
  moment: { verb: 'throw', secs: 25, win: 'tosses:6', hero: REEL_W(3), botStep: REEL_toss,
    stand: L0 => { const k = REEL_tossKeg(L0); return k ? REEL_byKegs(L0, k) : []; },
    // (the same whichever stand: the pile of four in place of the depth's kegs about it, the depth quiet round it, three
    // kegs more about it off the waves' way, the first wave at its spot and the others on the moment's clock;
    // MOV.tossKills from 0)
    prep(L0, h, c) {
      MOV.tossKills = 0; const k = REEL_tossKeg(L0); if (!k) return;
      const W = REEL_tossSpots(L0, k);   // (before a keg moves: as its stands read them)
      for (const t of L0.things) if (REEL_tossGone(k, t)) t.dead = true;   // (the pile in place of the depth's kegs about k, as its stands reckoned)
      for (const p of REEL_tossPile(L0, k, W[0])) addThing(L0, makeKeg(p.x, p.y));
      REEL_shoo(k.x, k.y, 360);   // (the depth's own packs far off: the waves are the moment)
      if (!W.length) return;
      REEL_tossMore(L0, k, W, c && c.stands);   // (none on a stand: whichever he stands on)
      REEL_tossWave(W[0], 1, false);
      const due = [6, 12]; let n = 1;
      BUS.on('step', () => { if (ED.staged !== c || !ED.round || ED.round.done) return; while (n <= due.length && c.t >= due[n - 1]) { REEL_tossWave(W[n % W.length], n + 1, true); n++; } }, 'level');   // (the moment's clock runs from GO)
    } } });

// 14. THE DROWNED AQUEDUCT (depth 14; Part G, 24-moves.js): swimming. The depth's eleventh visit: its longest canal lies
//     across a wide hall in the open, a pool and two packs at its bank (the clip), and the way from its start to the
//     waystone runs through three halls (the moment)
/** the rooms on the shortest way from the depth's start to its waystone, in order, but the first and the last */
function REEL_halls(L0) {
  const M = L0.map, W = M.w, F = new E.FlowField(M), out = []; F.update(L0.exit.x, L0.exit.y);
  let j = Math.floor(L0.start.y / T16) * W + Math.floor(L0.start.x / T16);
  for (let n = 0; n < W * M.h && F.d[j] > 0 && F.d[j] < 1e9; n++) {
    const cx = j % W, cy = j / W | 0, r = L0.rooms.find(q => cx >= q.x && cx < q.x + q.w && cy >= q.y && cy < q.y + q.h);
    if (r && !out.includes(r)) out.push(r);
    let nx = -1; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = cx + dx, y = cy + dy, q = y * W + x; if (x >= 0 && x < W && y >= 0 && y < M.h && F.d[q] < F.d[j] && (nx < 0 || F.d[q] < F.d[nx])) nx = q; }
    if (nx < 0) break; j = nx;
  }
  return out.slice(1, -1);
}
/** the moment's flood: the cells of every other hall on the way (the first, the third), wall to wall, that deep water
 *  fills (but under a brazier or a solid thing: an islet), so the only way to the waystone is to swim, twice, with a
 *  hall to cross on foot between. Read before it is dug (the stands) and by the prep that digs it */
function REEL_flood(L0) {
  const M = L0.map, W = M.w, cell = o => Math.floor(o.y / T16) * W + Math.floor(o.x / T16), keep = new Set(L0.torches.concat(L0.things.filter(t => t.solid && !t.dead)).map(cell)), out = [];
  REEL_halls(L0).forEach((r, k) => { if (k % 2 === 0) for (let cy = r.y; cy < r.y + r.h; cy++) for (let cx = r.x; cx < r.x + r.w; cx++) { const i = cy * W + cx; if (M.cells[i] === 0 && !keep.has(i)) out.push(i); } });
  return out;
}
/** dig it: the cells deep water (the flood's own, 47-mechanics-b.js: its canals' kerb and colour, no tide over them),
 *  what stood or lay on them gone */
function REEL_dig(L0, cells) {
  const M = L0.map, W = M.w, S = L0.MKB_fl, set = new Set(cells), on = o => set.has(Math.floor(o.y / T16) * W + Math.floor(o.x / T16));
  if (S) { for (const i of cells) { if (S.own[i] !== 2) S.deep.push(i); S.own[i] = 2; S.v[i] = 9; S.vis[i] = S.wet[i] = 0; } S.band = S.band.filter(i => !set.has(i)); S.dirty = true; }
  for (const i of cells) M.setFloor(i % W, i / W | 0, 'deep', true);
  if (L0.props) L0.props = L0.props.filter(p => !on(p));
  for (const t of L0.things) if (on(t)) t.dead = true;
  for (let i = ED.foes.length - 1; i >= 0; i--) if (on(ED.foes[i])) ED.foes.splice(i, 1);
}
/** the foes of the halls on the way that stay dry (the moment's between its two swims: they keep them) */
const REEL_between = L0 => { const R = REEL_halls(L0).filter((r, k) => k % 2 === 1); return ED.foes.filter(m => m.alive && R.some(r => m.x >= r.x * T16 && m.x < (r.x + r.w) * T16 && m.y >= r.y * T16 && m.y < (r.y + r.h) * T16)); };
/** the moment's stands: cells with no dry way to the waystone once the halls are flooded, lo to hi steps from it through
 *  the water, on ground the autopilot walks, clear of solid things and REEL_QUIET at least from every foe of the hall
 *  between (REEL_between: the prep clears no one there): k of them six cells apart or more (closer only where too few
 *  are), the nearest first, each facing the way he goes */
function REEL_banks(L0, lo, hi, k = 6) {
  const e = L0.exit, M = L0.map, W = M.w; if (!e) return [];
  const cells = REEL_flood(L0), b = Uint8Array.from(M.blocked), w = Uint8Array.from(MOV_wet(L0).blocked); for (const i of cells) { b[i] = 1; w[i] = 0; }
  const A = new E.FlowField(Object.assign(Object.create(M), { blocked: b })), B = new E.FlowField(Object.assign(Object.create(M), { blocked: w })); A.update(e.x, e.y); B.update(e.x, e.y);
  const out = [], pick = [], held = REEL_between(L0);
  for (let i = 0; i < W * M.h; i++) {
    const d = B.d[i], x = (i % W + .5) * T16, y = ((i / W | 0) + .5) * T16; if (b[i] || A.d[i] < 1e9 || d < lo || d > hi || !botWalkable(L0, x, y)) continue;
    if (L0.things.some(t => t.solid && !t.dead && Math.hypot(t.x - x, t.y - y) < (t.r || 5) + 7) || held.some(m => Math.hypot(m.x - x, m.y - y) < REEL_QUIET)) continue;
    const f = B.dir(x, y, e.x, e.y); out.push({ d, i, x, y, facing: Math.atan2(f[1], f[0]) });
  }
  out.sort((p, q) => p.d - q.d || p.i - q.i);
  for (let gap = 6 * T16; pick.length < Math.min(k, out.length) && gap >= 1; gap /= 2)
    for (const q of out) if (pick.length < k && !pick.includes(q) && pick.every(p => Math.hypot(p.x - q.x, p.y - q.y) >= gap)) pick.push(q);
  return pick.sort((p, q) => p.d - q.d || p.i - q.i).map(q => ({ x: q.x, y: q.y, facing: q.facing }));
}
/** the moment as a player swims it (its botStep): REEL_run, its way read with the deep water open to him */
function REEL_swim(c, h, I, dt) { REEL_run(c, h, I, dt, MOV_wet(ED.L)); }
/** the longest swim of the level's canals, for a film: { a, b (a bank each side, [x, y]), p, q (the water's cells off
 *  them), n (cells) } straight from p to q through deep water, or null */
function REEL_longSwim(L0) {
  const M = L0.map, W = M.w, deep = (x, y) => MOV_deep(L0, x, y), mid = i => [(i % W + .5) * T16, ((i / W | 0) + .5) * T16], ends = []; let best = null;
  for (let i = 0; i < W * M.h; i++) {
    const [x, y] = mid(i); if (!deep(x, y)) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (botWalkable(L0, x + dx * T16, y + dy * T16)) ends.push({ p: [x, y], a: [x + dx * T16, y + dy * T16], dx, dy });
  }
  for (const s of ends) for (const t of ends) {
    if (s.dx + t.dx || s.dy + t.dy) continue;   // (out on the other side)
    const l = Math.hypot(t.p[0] - s.p[0], t.p[1] - s.p[1]); if (best && l <= best.l + 1e-6) continue;
    let ok = true; for (let u = 4; u < l && ok; u += 4) { const x = lerp(s.p[0], t.p[0], u / l), y = lerp(s.p[1], t.p[1], u / l); ok = deep(x, y); }
    if (ok) best = { a: s.a, b: t.a, p: s.p, q: t.p, l };
  }
  return best && Object.assign(best, { n: Math.round(best.l / T16) + 1 });
}
/** the clip's swim (its botStep from its 11th second): off the fight to the bank he is nearer, in, the canal's length
 *  across to the other bank, and out; then the autopilot fights on. No blow is struck on the way (a foe in it is walked
 *  round: the cheats keep him whole), and a swim that has not ended by the 20th second is let go */
function REEL_clipSwim(c, h, I) {
  const L0 = ED.L, go = (x, y) => { const d = Math.hypot(x - h.x, y - h.y); for (const a of SLOT_ACTS) { I._p[a] = false; I._d[a] = false; } I._p.dodge = false; return d; };
  if (c.swum || c.t < 11 || MOV.off) return;
  if (!c.sw) { const s = REEL_longSwim(L0); if (!s) { c.swum = true; return; } const far = Math.hypot(s.b[0] - h.x, s.b[1] - h.y) < Math.hypot(s.a[0] - h.x, s.a[1] - h.y); c.sw = far ? { way: [s.b, s.q, s.p, s.a], k: 0 } : { way: [s.a, s.p, s.q, s.b], k: 0 }; }
  const S = c.sw, [x, y] = S.way[S.k], d = go(x, y); c.watch.t = 0;   // (no hop toward the autopilot's own goal meanwhile: 91-attract.js SCN_cheats)
  if (c.t > 20 || (S.k === 3 && d < 5 && !MOV_deep(L0, h.x, h.y))) { c.swum = true; return; }
  if (d < 5 && S.k < 3) { S.k++; return REEL_clipSwim(c, h, I); }
  if (h.act && !(h.act.free || h.act.name === 'MOV_swim' || h.act.cancel === 'skill')) { I.worldMove = [0, 0]; return; }   // (the blow he is in ends first)
  let mv = d > .1 ? [(x - h.x) / d, (y - h.y) / d] : [0, 0];
  if (S.k === 0 && d > 22) { if (!c.kf || c.kf.map !== L0.map) c.kf = new E.FlowField(L0.map); c.kf.update(x, y); mv = c.kf.dir(h.x, h.y, x, y); }
  I.worldMove = mv; I.aimAt = [h.x + mv[0] * 30 + .01, h.y + mv[1] * 30];
}
def('scene', 'drowned-aqueduct', { at: 'level', depth: 14, visit: 11, shot: 13,
  hero: REEL_W(18, 9, [1, 2], { skills: ['blade', 'chainlightning', 'cleave', 'frostnova', 'uppercut', 'whirlwind'] }),
  stand: L0 => { const s = REEL_longSwim(L0); return s ? REEL_band(L0, s.a[0], s.a[1], 1, 3) : []; },
  prep(L0, h) { REEL_aware(L0, h.x, h.y, 2); },
  botStep: REEL_clipSwim,
  clip: { secs: 25, plan: 'fight' },
  moment: { verb: 'reach', secs: 40, win: 'waystone', hero: REEL_W(18, 9), botStep: REEL_swim,
    stand: L0 => REEL_banks(L0, 46, 60),
    prep(L0, h, c) { if (!MOV.off) REEL_dig(L0, REEL_flood(L0)); REEL_way(L0, h, c); } } });   // (?moves=off: no swimming, so the halls stay dry)
