/* =============================================================================
 * WAYS OVER THE VOID (DESIGN.md: Hands, the hook). An old, broken aqueduct. Along one wall its steps are worn bright. Where three bars are left across the gap, his hands can take him over.
 *
 * PLACING. Both ends already lead to the waystone on foot. Nothing is dug out, blocked, moved or added to the level's stream of dice. The ways lie where there is a chasm (depths 3, 13 and the mixes), never on a
 * bridge or in a round. Wide gaps first for the bars (one crossing at 13). The shortest way to a pack, a straight run on either bank and a view from the side all count. A room of one's own can ask for a crossing
 * with WYS_lay(L0, 'wall' | 'bars' | 'ring', { x, y }, { x, y }, side): two points on the banks, side 1 a wall on the right, -1 on the left. It goes both ways. A ring at either end takes the hook (28e-hook.js).
 *
 * A WALL: run straight at the steps or press use where they start. He kicks up off the wall and out at who waits by it. THE BARS: press use and he swings across, once right round the last. Keep hold and let go for a
 * plunge when he gets there. Only where it is safe to come down (STB_dive, the very same as from a rope). Tap for the crossing alone. No new button. A hand or the show's own presses only.
 * E.Action (section 35) places him, told the actual height and the face. Each action keeps his place until he is safe on a bank. Resolution in the top view is by MOV_tall as it is for his own hands.
 * Knobs: Ways over the void, the plunge's own under The step and the blade. Private names start with WYS_. window.__edWays is for tests and films.
 * ============================================================================= */
const WYS = { reach: 16, wall: 8, high: 46, gap: 34, run: 153, hold: .22, brass: '#edaf5e', light: '#fff4bd', cold: '#84e2f6' };
const WYS_on = () => !MOV.off && !MOV.noPlace && !ED.round && !PTY.vs;
const WYS_pos = (x, y) => ({ x: (x + .5) * T16, y: (y + .5) * T16 });
const WYS_point = (v, d, j = 0) => ({ x: v.from.x + v.c * d - v.s * j, y: v.from.y + v.s * d + v.c * j });
/** A flight from either bank. Its wall and bars are one and the same pieces of stone and iron either way. */
function WYS_lay(L0, kind, a, b, side = -1) {
  const d = HK_far(a, b), c = (b.x - a.x) / d, s = (b.y - a.y) / d, bars = kind === 'bars';
  if (!WYS_on() || !(d >= 32) || !EXE_open(L0, a.x, a.y, 5) || !EXE_open(L0, b.x, b.y, 5)) return null;
  const Q = { kind, ends: [], d, bars: [] }, radius = Math.min(d * .22, 48);
  if (bars) for (const f of [radius, d * .5, d - radius]) Q.bars.push([a.x + c * f, a.y + s * f, WYS.high]);
  for (const k of [1, -1]) {
    const from = k > 0 ? a : b, to = k > 0 ? b : a;
    if (kind === 'ring') {
      (L0.HK_rings || (L0.HK_rings = [])).push({ x: to.x, y: to.y, z: 30, from });
      continue;
    }
    const v = { kind, from, to, d, c: c * k, s: s * k, side: side * k, bars: k > 0 ? Q.bars : Q.bars.slice().reverse(), a: angTo(from, to) };
    v.use = addUse(L0, { ...from, id: 'WYS_across' /* not words */, many: true, fight: true, rank: 1, r: WYS.reach - 5,
      can: h => WYS_can(h, v), text: () => bars ? TX('ways.bars') : TX('ways.wall'), verb: () => bars ? TX('ways.bars.verb') : TX('ways.wall.verb'), press: h => WYS_go(h, v) });
    Q.ends.push(v);
  }
  if (Q.ends.length) (L0.WYS || (L0.WYS = [])).push(Q);
  return Q;
}
/** Every row of dark cells with a bank on both sides. The score keeps ways clear of a landing pad or a book, and favours two islands that are far apart on foot. */
function WYS_find(L0, skew = false) {
  const V = MOV_plan(L0), ends = [...V.ropes, ...V.cables].flatMap(q => [q.a, q.b]);
  const near = p => ends.some(([x, y]) => Math.hypot(p.x - x, p.y - y) < 31), clutter = p => L0.props.some(t => !t.hidden && /tree|statue|pillar|flag|banner/.test(t.name) && HK_far(p, t) < 18)
    || L0.things.some(t => t.kind === 'deco' && !t.hidden && HK_far(t, p) < 14);
  const m = L0.map, w = m.w, ground = MKB_bfs(L0, L0.start.x, L0.start.y), fromEnd = MKB_bfs(L0, L0.exit.x, L0.exit.y), tags = m.floorTags, spots = new Map(), out = [];
  const firm = (x, y) => {
    const i = x + y * w;
    if (x < 1 || x >= w - 1 || y < 1 || y >= L0.h - 1 || ground[i] < 0 || fromEnd[i] < 0 || (tags[i] && tags[i] !== 'slabs') || !m.walkable(x, y)) return null;
    if (spots.has(i)) return spots.get(i);
    const p = WYS_pos(x, y), clear = !near(p) && !L0.things.some(t => !t.dead && (t.solid || t.use || t.kind === 'MKB_pad')
      && HK_far(t, p) < (t.r || 5) + (t.kind === 'ART_tome' ? 48 : t.kind === 'HOU_stray' ? HOU.call + 28 : t.kind === 'MKB_pad' || t.kind === 'keg' ? 16 : t.use ? Math.max(14, (t.use.r || 10) + 6) : 9))
      && !L0.runes.some(t => HK_far(t, p) < (t.r || 0) + 7) && HK_far(L0.start, p) > 38 && HK_far(L0.exit, p) > 38;
    spots.set(i, clear ? p : null); return clear ? p : null;
  };
  const rim = MOV_rims(L0, ground);
  if (skew) {   // No two free spots in a straight row. Ask the same question along an oblique line (a rare small mix, or an island with both its points taken).
    const spots = rim.map(([x, y]) => firm(x, y)).filter(Boolean);
    for (let i = 0; i < spots.length; i++) for (let j = i + 1; j < spots.length; j++) {
      const p = spots[i], q = spots[j], len = HK_far(p, q), n = len / T16;
      if (n < 3 || n > 16 || Math.abs(p.x - q.x) < 16) continue;
      const g = MOV_gap(L0, p.x, p.y, q.x, q.y);
      if (!g || g.d < len - 31 || !HK_width(p, q, 6) || !HK_width(q, p, 6)) continue;
      const a = p.x < q.x ? p : q, b = a === p ? q : p, dx = (b.x - a.x) / len, dy = (b.y - a.y) / len;
      out.push({ a, b, n, dx, dy, side: -1, pack: 0, score: dx * 15 + +!clutter(a) * 4 + +!clutter(b) * 4 });
    }
    return out;
  }
  for (const [x, y, i] of rim) for (const [dx, dy] of [[1, 0], [0, 1]]) {
    const dir = dx + w * dy;
    if (tags[i + dir] !== 'pit') continue;
    const a = firm(x, y); if (!a) continue;
    let n = 1, bare = true, rock = false;
    while (n < 16 && tags[i + n * dir] === 'pit') {
      const j = i + n * dir; if (m.cells[j]) break;
      const side = j - dx * w - dy;
      if (tags[side] !== 'pit') bare = false; if (m.cells[side]) rock = true;
      n++;
    }
    const b = firm(x + n * dx, y + n * dy);
    if (n < 2 || !b || !HK_width(a, b, 6) || !HK_width(b, a, 6)) continue;
    const back = !!firm(x - dx, y - dy), onward = !!firm(x + (n + 1) * dx, y + (n + 1) * dy), j = i + n * dir, run = +back + +onward,
      near = Math.min(ground[i] + fromEnd[i], ground[j] + fromEnd[j]), saved = Math.max(0, Math.abs(ground[i] - ground[j]) - n);
    const pack = ED.foes.filter(t => t.alive && !t.boss && (HK_far(t, a) < 47 || HK_far(t, b) < 47)).length;
    out.push({ a, b, n, dx, dy, side: dx ? -1 : 1, pack, run, bare: bare || rock, score: dx * 13 + run * 5 - (clutter(a) + clutter(b)) * 12 + Math.min(4, pack) * 2 + Math.min(saved, 36) * .22 - near * .12 });
  }
  return out;
}
function WYS_place(L0) {
  const spires = L0.depth === 13;
  if (!WYS_on() || !L0.start || !L0.exit || !L0.map.floorTags || (!spires && !L0.mechs.includes('chasm'))) return;
  const q = WYS_find(L0), used = []; let more = null;
  const where = (kind, lo, hi, want, skew = false) => {
    const ranked = [];
    for (const p of skew ? (more || (more = WYS_find(L0, true))) : q) {
      if (p.n < lo || p.n > hi) continue;
      const apart = Math.min(500, ...used.flatMap(v => [HK_far(v.a, p.a), HK_far(v.b, p.a), HK_far(v.a, p.b), HK_far(v.b, p.b)]));
      if (apart < (skew ? 30 : 46)) continue;
      const k = p.score + Math.min(apart, 140) * .1 - Math.abs(p.n - want) * 3 + (kind === 'wall' && p.bare ? 9 : 0) + (kind === 'bars' ? 8 * Math.min(3, p.pack) : 0);
      ranked.push({ k, p });
    }
    for (const { p } of ranked.sort((a, b) => b.k - a.k)) if (WYS_lay(L0, kind, p.a, p.b, p.side)) { used.push(p); return true; }
    return false;
  };
  if (spires) where('bars', 8, 16, 12) || where('bars', 8, 16, 12, true);
  where('wall', 4, 8, 6) || where('wall', 3, 10, 5) || where('wall', 3, 10, 6, true) || where('wall', 2, 12, 4);
  where('ring', 5, 10, 8) || where('ring', 3, 10, 6) || where('ring', 3, 10.9, 7, true) ||
    // A single usable gap: a wall can have the rings too. They stay over the dark and take no use button.
    used.some(p => p.n <= 11.25 && WYS_lay(L0, 'ring', p.a, p.b));
}
def('placers', 'crossings', { last: true, dressed: true, place: WYS_place });

/* ---------- the crossing ---------- */
function WYS_can(h, v) {
  if (!WYS_on() || !h.alive || h.dead || heroDodges(h, 0) || h.z > 2 || !ED.L || !ED.L.map || uiBusy(h)) return false;
  if (h.act && !h.act.free && !HND_blow(h)) return false;
  return HK_far(h, v.from) < WYS.reach + 2 && HK_width(h, v.to, h.r) && EXE_open(ED.L, v.to.x, v.to.y, h.r) && (ED.heroes.length < 2 || THR_onScreen(h, v.to.x, v.to.y));
}
/** A foe standing by a step or in reach of the kick off the last one. There is one blow in it for each, even on the way back down. */
function WYS_strike(h, v, hit, last) {
  if (!WYS_on() || TUNE.wayKick <= 0) return;
  for (const m of ED.foes) {
    if (!aimable(m) || HK_far(h, m) > (last ? 21 : 15) + m.r || !HNA_clear(h, m)) continue;
    // A foe waiting on the far lip may have met his foot one step earlier on the run. The sweep still reaches
    // it as he kicks off, without charging it for a second kick. An empty kick leaves the blow to his blade.
    if (last) HPW_sweep(h); if (hit.has(m) || !m.alive) continue;
    hit.add(m); const a = angTo(h, m), damage = heroHit(h, TUNE.wayKick, { tags: ['melee', 'attack'], kb: 170, extra: { ang: a, up: 70 } });
    dealDamage(m, damage); sfxAt('hnd_body_body', m, { vol: .78 }); P.impact(m.x, m.y, 12, 9, WYS.brass); game.freeze(.038); shake(2.5);
  }
}
function WYS_blow(u) {
  const n = Math.sin(u * Math.PI);
  return { air: true, attack: E.move('flyingkick', u < .25 ? u * 4 : u < .8 ? (u - .25) / .55 : (u - .8) * 5, u < .25 ? 'wind' : u < .8 ? 'active' : 'recover'), wayKick: n, expr: 'shout', gait: true };
}
/** The action places his hips. The two other bodies already know how to swing, by the hands. Recover the fixed grip from the arc and tell them that instead. */
function WYS_bar(h, s, a) {
  if (!s.bar) return;
  const turn = s.bar, k = s.barHold === undefined ? 1 : s.barHold;
  s.wayBar = turn;
  if (h.rig instanceof E.Humanoid) return;
  const r = s.barR || 17, d = r * Math.sin(turn) * k;
  h.x -= Math.cos(a) * d; h.y -= Math.sin(a) * d; h.z += (r * Math.cos(turn) + 11.6 - (h.rig.gripZ || 34)) * k;
  if (k > .13) { s.swing = h.character === 'codex' ? E.angDiff(0, turn * k) : turn * k; s.air = false; s.vx = s.vy = s.vz = 0; }
}
/** First choose where he may come down, then towards a body in the pack, still on that bank. The very last test is made again by STB_dive. */
function WYS_plunge(h, v) {
  let at = v.to, best = 40;
  if (!EXE_open(ED.L, at.x, at.y, h.r)) return false;
  const on = STB_ground(ED.L);
  for (const m of ED.foes) {
    if (!aimable(m)) continue;
    const d = HK_far(m, v.to); if (d >= best || !on[Math.floor(m.y / T16) * ED.L.w + Math.floor(m.x / T16)] || !EXE_open(ED.L, m.x, m.y, h.r)) continue;
    if (!HNA_clear(v.to, m) || !HK_width(h, m, h.r) || (ED.heroes.length > 1 && !THR_onScreen(h, m.x, m.y))) continue;
    best = d; at = m;
  }
  return STB_dive(h, at.x, at.y);
}
function WYS_go(h, v) {
  if (!WYS_can(h, v)) return false;
  const L0 = ED.L, bars = v.kind === 'bars', by = { x: h.x, y: h.y, z: 0, r: h.r, facing: v.a }, from = { x: h.x, y: h.y }, to = v.to, wall = WYS_point(v, v.d * .5, WYS.wall * v.side);
  wall.nx = v.s * v.side; wall.ny = -v.c * v.side;
  const E0 = bars ? new E.Action('bars', { body: by, bars: v.bars, to, pace: 10.5 }) : new E.Action('wallRun', { body: by, to, wall, pace: WYS.run, rise: 10 });
  MOV.applied = true;
  const met = new Set(); let beat = '', step = -1, off = 0, held = false;
  const A = startAction(h, { name: bars ? 'WYS_bars' /* not words */ : 'WYS_wall' /* not words */, v, from, to, quiet: true, through: true, noShadow: true, noDown: true, moveK: 0, cancel: false, interrupt: false, collide: false, face: v.a, unsaid: true, z: 0, rig: { air: true }, atUse: v.use,
    // Retain the very button he pressed on a phone. Removing its DOM target releases it, even with his thumb still there.
    use: () => bars ? [null, TX('ways.bars.verb'), null] : null,
    dives: () => bars && beat === 'over' && h.z >= 6,
    update(dt) {
      if (L0 !== ED.L || !h.alive || !WYS_on()) return false;
      this.t += dt; MOV_hold(h);
      const go = E0.update(dt), s = E0.rigState({ gait: true });
      h.x = by.x; h.y = by.y; h.z = by.z;
      if (beat !== E0.beat) {
        beat = this.beat = E0.beat;
        if (bars && /^bar/.test(beat)) {
          const i = +beat.slice(3) - 1, b = v.bars[i]; this.bar = i;
          h.rig.kick(-2); sfxAt('hnd_grip', h, { pitch: .93 + .18 * i }); P.glints(b[0], b[1], b[2], 4, WYS.light, 8);
        } else if (beat === 'over' || beat === 'off' || /^fly/.test(beat)) { if (!bars && beat === 'off') handsEvent('vaulted', { h, how: 'kick', ang: v.a }); off = 0; sfxAt('hnd_whoosh', h, { vol: .72, pitch: 1.25 }); }
      }
      if (bars) {
        if (useDown(h)) { if (this.t >= WYS.hold) held = true; } else if (held) this.plunge = true;
        if (beat === 'leap' && !s.bar) s.reach = true;
        WYS_bar(h, s, v.a);
      } else {
        const d = (by.x - v.from.x) * v.c + (by.y - v.from.y) * v.s;
        if (beat === 'run') {
          s.wayWall = v.side; s.wallStride = d / 19;
          const i = Math.floor(d / 19);
          if (step !== i) {
            step = i; const p = WYS_point(v, d, v.side * WYS.wall); P.bits(p.x, p.y, h.z + 3, 4, ['#b6a58a', '#82645b', WYS.brass]); sfxAt('hnd_body_wall', h, { pitch: 1.3 + (i % 2) * .15, vol: .42 });
          }
        } else if (beat === 'off') { off += dt; Object.assign(s, WYS_blow(clamp(off / .2, 0, 1))); }
        if (beat === 'run' || beat === 'off') WYS_strike(h, v, met, beat === 'off');
      }
      this.z = h.z; this.face = s.facing === undefined ? v.a : s.facing;
      s.x = h.x; s.y = h.y; s.z = h.z; this.rig = s;
      if (this.plunge && this.dives() && WYS_plunge(h, v)) { if (h.act) h.act.WYS_plunge = true; return true; }
      if (go) return true;
      this.done = true; h.x = to.x; h.y = to.y; h.z = this.z = 0; HK_bank(h, from, to);
      HK_land(h, .85); h.rig.kick(-4); handsEvent('landed', { h, k: .72 }); return false;
    },
    end() {
      if (!this.done && ED.L === L0) { E0.cancel(); HK_bank(h, from, to); }
      MOV_sheathe(h, this, false);
    } });
  if (bars) MOV_sheathe(h, A, true);
  h.vx = h.vy = 0; sfxAt('hnd_whoosh', h, { vol: .65 }); P.dust(h.x, h.y, 0, 4, { speed: 28 }); return true;
}
/** A run into the bright steps is its own press. The stick must be pointing down them before he reaches the brink. Neither standing there nor a roll, a shove or an attack kept down sends him off. */
BUS.on('step', ({ dt }) => {
  const L0 = ED.L, Q = L0 && L0.WYS;
  if (!Q || !WYS_on()) return;
  for (const h of ED.heroes) {
    if (!HND_hand(h) || !heroFree(h) || h.hurtT > 0 || h.potionT > 0 || uiBusy(h)) { h.WYS_run = null; continue; }
    const [x, y] = MOV_stick(h);
    let go = false;
    for (const q of Q) if (q.kind === 'wall') for (const v of q.ends) {
      const along = (h.x - v.from.x) * v.c + (h.y - v.from.y) * v.s, side = (h.y - v.from.y) * v.c - (h.x - v.from.x) * v.s;
      if (along < -44 || along > 6 || Math.abs(side) > 13 || x * v.c + y * v.s < .64 || Math.abs(y * v.c - x * v.s) > .42) continue;
      const k = h.WYS_run, moved = h.vx * v.c + h.vy * v.s > 32;
      if (!k || k.v !== v) { if (along < -5 || moved) h.WYS_run = { v, t: 0 }; else continue; }
      go = true; if (moved) h.WYS_run.t += dt;
      if (along > -5 && h.WYS_run.t >= .065 && WYS_go(h, v)) { h.WYS_run = null; break; }
    }
    if (!go) h.WYS_run = null;
  }
}, 'global');
/* ---------- the picture ---------- */
/** The whole figure on screen about the point it is drawn at. At the top of the wheel even the feet, hocks and tail can be above the head. */
function WYS_box(r, C, x = 0, y = 0, b = { l: Infinity, r: -Infinity, t: Infinity, b: -Infinity }) {
  for (const j of ['head', 'crest', 'hipC', 'shC', 'handL', 'handR', 'elbowL', 'elbowR', 'footL', 'footR', 'kneeL', 'kneeR', 'hockL', 'hockR', 'tipL', 'tipR', 'tail5']) if (r.J[j]) {
    const [u, v] = C.p(...r.worldOffset(r.J[j]));
    b.l = Math.min(b.l, u + x); b.r = Math.max(b.r, u + x); b.t = Math.min(b.t, v + y); b.b = Math.max(b.b, v + y);
  }
  return b;
}
/** The ordinary outline fits a 256 square, the feet at (128, 200). At close zoom a turn over the grip, even a claw cast out, reaches beyond it.
 *  Shift the anchor just enough to fit the body (both bodies on a giant), undo the shift inside its picture in whole pixels and keep the original depth. */
function WYS_actor(r, u, z, draw, o) {
  const a = u.act, v = r.view;
  if (a && !MOV.off && (a.RTN || a.at || a.holds)) draw = RTN_frame(a, u.rig, draw);   // (41b-return.js: a load and the hands under it turn together)
  // A giant and rider can be taller than the whole image. Even at ordinary zoom the King's blade reaches past the side as he goes over.
  if (u.boss && !MOV.off && (v.zoom >= 1.5 || a?.spec?.both)) {
    o.large = true;
    // The King's feet may be in the next row as he falls under his rider. A wall
    // between them cannot hide the rider's own picture. Keep its position and order.
    const who = v.isSide && r.cut !== null && u.y > r.cut && a?.spec?.both && HLD_whom(u);
    if (who && viewHeroes(r).includes(who)) {
      const [dx, dy] = v.p(0, u.y - r.cut, 0);
      o.bias = (o.bias || 0) + v.order(u.x, u.y, z) - v.order(u.x, r.cut, z);
      return r.actor(u.x, r.cut, z, (g, x, y) => draw(g, x + dx, y + dy), o);
    }
    return r.actor(u.x, u.y, z, draw, o);
  }
  if (!a || v.zoom < 1.5 || !u.rig.J || !u.rig.worldOffset || MOV.off) return r.actor(u.x, u.y, z, draw, o);
  const pair = a.pair, h = pair && pair.his && pair.kind === 'ride' && (pair.hooked || pair.m.kind === 'brute') && pair.h;
  if (!h && !a.WYS_plunge && !a.WYS_land && !['WYS_bars', 'WYS_wall', 'HK_cast', 'HK_saved'].includes(a.name)) return r.actor(u.x, u.y, z, draw, o);   // (not words: names of actions)
  const C = E.charView(v), b = WYS_box(u.rig, C);
  if (h && h !== u && !HLD_apart(pair, v) && h.rig.J && h.rig.worldOffset) {
    const [x, y] = C.p(h.x - u.x, h.y - u.y, h.z - (u.z || 0)); WYS_box(h.rig, C, x, y, b);
  }
  const dx = Math.round(Math.max(b.r - 108, Math.min(0, b.l + 108))), dy = Math.round(a.name === 'WYS_bars' ? (b.t + b.b) * .5 + 70 : Math.max(b.b - 46, Math.min(0, b.t + (h && h.character === 'codex' ? 145 : 166))));
  if (!dx && !dy) return r.actor(u.x, u.y, z, draw, o);
  const w = dx / (v.ax * v.ax + v.ay * v.ay), x = u.x + w * v.ax, y = u.y + w * v.ay, up = z + dy / v.bz;
  o.bias = (o.bias || 0) + v.order(u.x, u.y, z) - v.order(x, y, up);
  return r.actor(x, y, up, (g, ox, oy) => draw(g, ox - dx, oy - dy), o);
}
/** Lend a solo camera a quicker follow for this step alone. A split has a separate lag in each view, set in SPL_cams. */
let WYS_lag = null;
function WYS_restore() { if (WYS_lag !== null) { game.cam.smooth = WYS_lag; WYS_lag = null; } }
game.hook('input', WYS_restore); game.hook('enter', WYS_restore);
/** At close quarters the top of the arc can be a pair of boots or the end of Dan's tail. Make room as he leaves the second bar, before the full turn.
 *  Measure heights at the scale of a figure, never the ground's. Give a rider the same room while gathering himself for the leap from the line. */
function WYS_look(h, at) {
  const a = h.act; if (!a || MOV.off || ED.round || (PTY.frame.length && !SPL.on) || a.BRD_cam) return at;
  const bars = a.name === 'WYS_bars', rider = a.pair && a.pair.hooked, cast = a.name === 'HK_cast' && a.marks && a.marks[0], line = cast && ['heavy', 'ring', 'lip'].includes(cast.kind);
  if (!bars && !rider && !line && !a.WYS_plunge && !a.WYS_land && a.name !== 'WYS_wall') return at;
  const v = game.view, C = E.charView(v), V = SPL.on ? game.viewports[SPL_viewOf(h)] : null, k = -C.bz, half = (V ? V.h : game.H) / (2 * k);
  const tight = clamp((95 - (V ? V.w : game.W) / (2 * v.scale)) / 45, 0, 1), short = clamp((68 - half) / 26, 0, 1);
  const turn = bars && (a.beat === 'fly2' || (a.beat === 'bar3' && a.rig.wayBar < Math.PI * 1.25)), to = line ? (cast.to || cast.p) : bars ? a.to : null;
  const ahead = to ? clamp(-v.p(to.x - h.x, to.y - h.y, 0)[1] * .42 / k, 0, 30) : 0;
  const high = bars ? WYS.high + (turn ? 47 : 36 + Math.min(ahead, 8)) : rider ? 82 : a.WYS_plunge ? 66 : line ? (cast.kind === 'ring' ? 73 : 67) + ahead : 50;
  const need = Math.max(0, high - half), close = clamp(need / 12, 0, 1), come = line ? E.ease.inOut(clamp(a.t / HK.wind, 0, 1)) : bars ? E.ease.outQuad(clamp(a.t / (half < 36 ? .023 : .045), 0, 1)) : 1;
  const lag = Math.min(game.cam.smooth, lerp(.2, .045, Math.max(tight, short)));
  if (V) a.WYS_smooth = lag; else if (lag < game.cam.smooth) { WYS_lag = game.cam.smooth; game.cam.smooth = lag; }
  if (tight && (bars || rider || a.WYS_land)) { at[0] = lerp(at[0], h.x, tight); at[1] = lerp(at[1], h.y, tight); }
  if (need > 0) {
    const up = v.p(at[0] - h.x, at[1] - h.y, at[2])[1]; let want = Math.max(need, -up / k);
    // A very short picture must leave the floor behind as the body turns. Keep both edges of the figure in the frame, even when the root is at his wrists.
    if (half < 60 && h.rig.J && h.rig.worldOffset) {
      const z = MOV_drawZ(h, v) * v.bz / C.bz, b = WYS_box(h.rig, C), top = z - b.t / k + 9, bottom = z - b.b / k;
      const rise = bars && a.beat === 'leap' ? Math.max(0, 24 - h.z) : 0;
      if (rider) want = Math.min(want, z + 22);   // (he runs round the bent back before going up)
      want = clamp(want, top - half, Math.max(top - half, bottom + half - (h.character === 'wanderer' && bars ? 19 : 15) + rise));
    }
    at[2] += (up + k * want) * close * come / -v.bz;
  }
  return at;
}
/** A staged approach on either side, the last swing played to the ground. */
function WYS_stage(h, L0, kind, which = 0) {
  const q = (L0.WYS || []).find(q => q.kind === kind);
  if (!q || !WYS_on()) return false;
  const v = q.ends[which === 1 ? 1 : 0]; MOV_put(h, v.from.x, v.from.y, v.a); return WYS_go(h, v);
}
def('shows', 'crossings', { step(h, I, B) {
  const q = ED.L && ED.L.WYS;
  if (!q || !WYS_on()) return false;
  if (h.act && h.act.v && h.act.v.kind === 'bars') { I._d.interact = h.act.bar !== 2; return true; }
  const u = useOf(h);
  if (h.act || !u || u.id !== 'WYS_across' || B.WYS_last === u) return false;
  const v = q.flatMap(p => p.ends).find(p => p.use === u);
  if (!v) return false;
  B.WYS_last = q.find(p => p.ends.includes(v)).ends.find(p => p !== v).use;
  I.press('interact'); I._d.interact = true; botDid(v.kind); return true;
} });

/* ---------- three bodies ---------- */
def('moves', 'wall_run', { word: 'wayWall', state: { wayWall: 1, wallRun: 1, wallStride: .24, vx: 145, z: 11, air: true }, vs: { vx: 145, air: true }, side: true, rank: 4, rate: [16, 10], secs: .32, gives: 'none', instead: ['hurt', 'air'], like: { air: true, dash: true },
  stage: { name: 'wall_run' /* not words */, depth: 3, act: 'WYS_wall' /* not words */, secs: 1.45, begin: (h, L0, way) => WYS_stage(h, L0, 'wall', way) },
  gallery: t => ({ wayWall: 1, wallRun: 1, wallStride: t * 8, vx: 145, z: 9 + 2 * Math.sin(t * 7), air: true }),
  codex(x, t, s) {
    const p = (s.wallStride || 0) % 2, lift = p > 1 ? Math.sin((p - 1) * Math.PI) : 0;
    return { z: 12 + 1.6 * Math.sin(TAU * p), at: [.5, -3], tilt: [.68, -.84], turn: -.1, shut: .82, quick: 5, R: [9.5 - (p < 1 ? p : 2 - p) * 19, 5.5 - 4 * lift, 4 + 7 * lift], L: [3, 14, 14], palm: [1, 0, -.1], quill: [-1, -.15, .12], mask: [-2, 0, 3], nod: .14, leaves: [4, 8, 2], halo: [1, 5, 1], bound: 1 };
  },
  dan(x, t, s) {
    const p = (s.wallStride || 0) % 2, foot = q => q < 1 ? [9.5 - 19 * q, 5.5, 2] : [-9.5 + 19 * (q - 1), 2.5, 3 + 4 * Math.sin((q - 1) * Math.PI)];
    return { z: 10, at: [1, -2], tilt: [.9, -.74], armR: [5, 8, 0, 5, 9], armL: [-3, 7, -4, -12, 34], footR: foot(p), footL: foot((p + 1) % 2).map((v, i) => i === 1 ? -v : v), heel: 41, nod: -.3, jaw: .2, tail: [5, -7, .6] };
  }
});
def('moves', 'bar_wheel', { word: 'wayBar', state: { wayBar: 1.5, bar: 1.5, swing: 1.5, z: 16 }, rank: 4.1, rate: [20, 10], secs: .3, gives: 'none', instead: ['hurt'], like: x => ({ swing: x }),
  stage: { name: 'bars' /* not words */, depth: 13, act: 'WYS_bars' /* not words */, secs: 3.3, begin: (h, L0, way) => WYS_stage(h, L0, 'bars', way) },
  gallery: t => { const a = Math.sin(t * 2.8) * 1.22 + .01; return { wayBar: a, bar: a, swing: a, z: 11 }; },
  codex: x => ({ nod: -.23, gripL: 1, gripR: 1, shut: .65 + .27 * Math.cos(x), leaves: [4, 9, 3], halo: [3, 9, .8], quick: 5, bound: 1 }),
  dan: x => ({ jaw: .4, tail: [4, 2, 1], heel: 35 + 28 * Math.sin(x) })
});
def('moves', 'wall_kick_off', { word: 'wayKick', state: { wayKick: 1, attack: E.move('flyingkick', .5, 'active'), air: true, z: 9 }, rank: 5, rate: [17, 11], secs: .17, gives: 'none', instead: ['hurt', 'air', 'attack'], like: { air: true, dash: true },
  codex: x => ({ quick: 5, tilt: [-.6 * x, -.47], shut: .62, gripL: 1, gripR: 1, hands: [14, 4, 11], leaves: [3, 11, 5] }),
  dan: x => ({ z: 9, tilt: [-.5 * x, -.32], feet: [12, 3, 8], heel: 55, armL: [-6, 8, -4, -10, 29], armR: [3, 7, 1, 30, 4], jaw: .75, tail: [8, -3, 1] })
});

/* ---------- what stands there ---------- */
/** The cut face and its footing. Each slab sorted on its own. From behind it the runner is seen through the worn stone. */
function WYS_face(r, v) {
  const tall = MOV_tall(r.view), s = r.view.zoom || 1, n = Math.max(4, Math.round((v.d - 14) / 13)), w = (v.d - 14) / n, side = v.side, front = (v.c * r.view.fy - v.s * r.view.fx) * side > .1;
  const point = (d, z, j = 0) => { const p = WYS_point(v, d, side * (WYS.wall + j)); return r.w(p.x, p.y, z * tall); };
  // The same voussoir corners on either side of a seam. A continuous arch carries the dark underside from bank to bank.
  const arch = i => -16 + 20 * Math.pow(Math.max(0, Math.sin(Math.PI * i / n)), .62), high = 25, pale = ED.depth === 13;
  const stone = pale ? ['#9a8990', '#a99593', '#cabbac', '#f2d8ae', '#5d4e68'] : ['#51495f', '#5f5369', '#807186', '#b59da6', '#292038'];
  for (let i = 0; i < n; i++) {
    const a = 7 + i * w, b = a + w, d = (a + b) * .5, p = WYS_point(v, d, side * WYS.wall), hi = arch(i), lo = arch(i + 1), u = (i + .5) / n;
    const light = .58 + .21 * Math.cos(game.time * 4 - 9 * u), up = 7 + Math.sin(Math.PI * u) * 11;
    r.queue(p.x, p.y, 8, g => {
      const at = point, line = (v0, v1, c, k = 1) => px.line(g, ...v0, ...v1, c, Math.max(1, k * s));
      px.blend(g, front ? .53 : .96, 'normal', () => {
        px.poly(g, [at(a, hi), at(b, lo), at(b, high), at(a, high)], stone[i % 2]);
        px.poly(g, [at(a, hi), at(b, lo), at(b, lo + 3), at(a, hi + 3)], stone[4]);
        line(at(a, hi + 3.5), at(b, lo + 3.5), stone[2]);
        line(at(a, hi), at(a, high - 1), stone[4]);
        line(at(a + 1, hi + 4), at(a + 1, high - 4), stone[2]);
        line(at(a, high - 3), at(b, high - 3), stone[4], 1.8);
        line(at(a, high - 2), at(b, high - 2), stone[2]);
        if (i % 2) { line(at(a, 12), at(d, 15), stone[4]); line(at(d, 15), at(d + 1, 17), stone[4]); }
        px.poly(g, [at(a, high), at(b, high), at(b, high, 5), at(a, high, 5)], stone[2]);
        line(at(a, high), at(b, high), stone[3]);
        line(at(a, high), at(a, high, 5), stone[4]);
        px.disc(g, ...at(d, high - 1.5), 1.4 * s, '#624352'); px.disc(g, ...at(d, high - 1.1), .8 * s, WYS.brass);
      });
      // Pairs of worn footmarks, each a sole and a heel. No solid rule across the gap that could be mistaken for a walkable bridge.
      const tilt = i % 2 ? -1 : 1, from = at(d - 3, up - tilt * .9), to = at(d + 1, up + tilt * .75);
      line(from, to, '#543b48', 3.1); px.disc(g, ...at(d + 3.4, up + tilt * 1.6), 1.3 * s, '#543b48');
      px.blend(g, light, 'add', () => { line(from, to, WYS.brass, 2); px.disc(g, ...at(d + 3.4, up + tilt * 1.6), s, WYS.light); });
    }, { gives: true, emissive: .25 });
  }
}
/** Three iron bars hung from the rock above on lengths of chain. The player sees the bright grips from the side even when he looks along the shaft. */
function WYS_bars(r, q) {
  const tall = MOV_tall(r.view), v = q.ends[0], s = r.view.zoom || 1;
  for (const [x, y, z] of q.bars) {
    const world = (j, h) => [x - v.s * j, y + v.c * j, h * tall], p = (j, h) => r.w(...world(j, h));
    for (const j of [-14, 14]) {
      const pt = world(j, z);
      r.queue(...pt, g => {
        const a = p(j, z), b = p(j, z + 36);
        px.line(g, ...a, ...b, '#241f32', 2 * s); px.line(g, ...a, ...b, '#918394', s);
        for (let n = 1; n <= 5; n++) { const [cx, cy] = p(j, z + n * 6); px.line(g, cx - s, cy, cx + s, cy, n % 2 ? '#d4ba9f' : '#595267', s); }
        px.disc(g, ...a, 3.5 * s, '#231e30'); px.disc(g, ...a, 2.6 * s, '#d79850'); px.disc(g, a[0] - s, a[1] - s, 1.3 * s, WYS.light);
      }, { gives: true, emissive: .6 });
    }
    r.queue(...world(0, z), g => {
      const a = p(-14, z), b = p(14, z); px.line(g, ...a, ...b, '#221e33', 4 * s); px.line(g, ...a, ...b, '#b98a63', 2.4 * s); px.line(g, ...p(-10, z), ...p(10, z), WYS.cold, 1.7 * s);
      for (const j of [-9, -6, 6, 9]) px.disc(g, ...p(j, z), 1.4 * s, WYS.light);
      px.line(g, ...p(-6, z + .6), ...p(6, z + .6), '#ffffff', s);
    }, { gives: true, emissive: .9 });
  }
}
/** A bronze shoe at the takeoff. The chevrons shine in the direction he should go. */
function WYS_sign(r, v) {
  const p = v.from, bars = v.kind === 'bars', near = viewHeroes(r).some(h => h && useOf(h) === v.use);
  r.decal(() => {
    r.groundDisc(p.x, p.y, 7, '#352d45', .74);
    r.groundRing(p.x, p.y, 6.6, bars ? WYS.cold : WYS.brass, near ? .92 : .62);
  }, { emissive: .68 });
  const s = r.view.zoom || 1;
  r.queue(p.x, p.y, 2, g => {
    for (let i = 0; i < 3; i++) {
      const d = i * 6 - 4, z = i * i * (bars ? 2 : .95) + 1 + (game.reduceMotion ? 0 : .7 * Math.sin(game.time * 5 - i));
      const at = (t, q) => { const m = WYS_point(v, d + t, q); return r.w(m.x, m.y, z + (q ? 0 : 1.5)); };
      for (const k of [-1, 1]) px.line(g, ...at(0, k * 2.4), ...at(3, 0), near ? '#ffffff' : bars ? WYS.cold : WYS.light, s);
    }
  }, { gives: true, emissive: 1 });
}
BUS.on('draw', ({ r }) => {
  const Q = ED.L && ED.L.WYS;
  if (!Q || !WYS_on()) return;
  for (const q of Q) {
    const v = q.ends[0], mid = WYS_point(v, v.d * .5);
    if (!r.visible(mid.x, mid.y, 0, v.d, v.d, 94)) continue;
    if (v.kind === 'wall') WYS_face(r, v); else WYS_bars(r, q);
    for (const a of q.ends) WYS_sign(r, a);
  }
}, 'global');
window.__edWays = { K: WYS, candidates: WYS_find, lay: WYS_lay, go: WYS_go, can: WYS_can, stage: WYS_stage };
