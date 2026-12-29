/* =============================================================================
 * A BAR IN THE HUB (DESIGN.md, Turning floors). The three gears in the works mesh. One bar therefore turns all three and there is only one drive to be had. The first gear is empty, to try it there.
 *   By either end of either bar: press for one shove, hold to walk round with it. The side he comes to says which way, or push the stick along the wheel as he takes hold. Gold for faster, blue for back.
 *   Let go, the train coasts back to its old speed. Run the last steps (any direction held) and the clutch kicks out: on this gear alone whoever has feet on it goes flying with the turn. A friend keeps his own feet, and his roll. The kick belongs to the bar, so winding the first, unguarded one cannot empty the next room.
 *   The bar and the tread its driver uses are on the fixed drum. They work a ratchet: the floor goes on without them. His hands, and his feet inside and outside the bend, are the capstan's (engine section 34).
 *   WHL.extra is how much faster their rims go and WHL.travel how far ahead of the clock they are (signed, one of each for all three, 52a-shapes.js). Only the host sends a body flying. The bars, drive and last kick
 *   are one small record for the whole train, a use each on the axles it turns on. Off with the moves, placers or gears off, in races, in versus and for the bots.
 *   tools/hands/gears.mjs, tools/films/gears.mjs. Private names start with WHL_. Its words are lines (48e-heavy-gears.lines.json).
 * ============================================================================= */
const WHL_K = { arm: 33, reach: 7.6, high: 13.4, span: 4.2, load: .19, first: .18, wind: .56, run: .22, out: .17, pitch: Math.PI / 2 };
const WHL_on = () => !MOV.off && !MOV.noPlace && !PTY.vs && TUNE.gearSpeed > 0 && TUNE.gearWind > 0;
def('placers', 'gears', { place(L0) {
  if (!WHL_on() || !L0.plan || !L0.plan.gears) return;
  const gears = L0.things.filter(t => t.kind === 'WLD_wheel'), hub = gears[0]; if (!hub) return;
  // Its middle is a corner of four bare cells: the well here is painted on the floor. Nothing already placed is moved for an axle.
  const cells = [-1, 0].flatMap(a => [-1, 0].map(b => ({ cx: hub.x / T16 + a, cy: hub.y / T16 + b, block: true })));
  if (MOV_solidAt(L0, hub.x, hub.y, 15) || ED.foes.some(m => Math.hypot(m.x - hub.x, m.y - hub.y) < 15 + m.r) || !changeFloor(L0, cells, { rooms: true, paint: false })) return;
  WLD_axle(L0, hub.x, hub.y, { way: hub.way, rad: hub.rad, ph: hub.ph });
  const S = L0.WHL = addThing(L0, { kind: 'WHL_train' /* not words */, solid: false, hittable: false, x: hub.x, y: hub.y, r: 0, wheels: gears, axles: [], by: null, i: -1, travel: 0, extra: 0, k: 0, kick: 0, flash: 0, trails: [], update(dt) { WHL_step(this, dt); }, draw(r) { for (const t of this.axles) if (r.visible(t.x, t.y, 0, 110, 110, 110)) WHL_draw(t, r); if (this.flash > 0) WHL_trails(this, r); } });
  for (const [i, g] of gears.entries()) {
    const t = L0.things.find(q => q.kind === 'WLD_axle' && g.x === q.x && g.y === q.y); S.axles.push(t); t.WHL = { i, angle: .35 + i * .26 };
    const back = h => WHL_choice(t, h).dir !== t.g.way;
    addUse(L0, { thing: t, r: 24, fight: true, bot: () => false, can: h => WHL_on() && HND_hand(h) && !S.by && !S.axles.some(q => q.use.who && q.use.who !== h) && !(h.potionT > 0) && !(h.z > 1) && !h.dead && h.alive && !h.st.freeze && !h.st.stun && !heroDodges(h, 0),
      text: h => TX(back(h) ? 'gears.reverse' : 'gears.forward'), verb: h => TX(back(h) ? 'gears.back' : 'gears.wind'), press: h => WHL_walk(t, h) });
  }
} });
/** The nearest grip, from the side of the load he stands on. A push along the tangent names the other side too, without asking him to steer a circle on the pad. */
function WHL_choice(t, h) {
  const a = angTo(t, h), bar = Math.round((a - t.WHL.angle) / WHL_K.pitch) * WHL_K.pitch, b = t.WHL.angle + bar, [dx, dy] = MOV_stick(h), p = dy * Math.cos(b) - dx * Math.sin(b), side = Math.sin(b - a);
  return { bar, dir: Math.abs(p) > .55 ? Math.sign(p) : Math.abs(side) < .04 ? t.g.way : Math.sign(side) };
}
/** The grip, and either hand on it (side -1 or 1). His body is back from the bar along its tangent, never on the axle. */
function WHL_point(t, a, dir, side = 0) {
  const r = WHL_K.arm - dir * side * WHL_K.span, c = Math.cos(a), s = Math.sin(a), d = side ? 0 : WHL_K.reach * dir;
  return [t.x + c * r + s * d, t.y + s * r - c * d, side ? WHL_K.high : 0];
}
const WHL_legal = (L0, h, x, y) => EXE_open(L0, x, y, h.r) && !MOV_solidAt(L0, x, y, h.r);
function WHL_walk(t, h) {
  const K = WHL_K, S = t.lv.WHL, { dir, bar } = WHL_choice(t, h), a0 = t.WHL.angle + bar, [x, y] = WHL_point(t, a0, dir), i = t.WHL.i, way = dir * t.g.way;
  if (!WHL_legal(t.lv, h, x, y)) return false;
  const f0 = h.facing, pose = a0 + dir * K.pitch, r0 = Math.hypot(h.x - t.x, h.y - t.y), b0 = angTo(t, h), b1 = Math.atan2(y - t.y, x - t.x), r1 = Math.hypot(x - t.x, y - t.y);
  const reach = clamp(Math.max(Math.abs(E.angDiff(f0, pose)) / 16, Math.hypot(x - h.x, y - h.y) / 114), .11, .32), set = reach + K.load;
  let up = false, out = 0, run = 0, go = 0, walked = 0, caught = false, rolled = 0;
  const take = startAction(h, { name: 'WHL_walk' /* not words */, atUse: t.use, cancel: true, placed: true, moveK: 0, face: f0, dir, rig: { stow: true, gait: true }, ring: 0, part: 'reach' /* not words */,
    use: () => [TX(TUNE.gearThrow > 0 ? 'gears.run' : way < 0 ? 'gears.reverse' : 'gears.forward'), TX(way < 0 ? 'gears.back' : 'gears.wind'), null],
    update(dt) {
      if (S.by !== h || !WHL_on() || t.lv !== ED.L || !h.alive || h.dead || uiBusy(h) || !HND_hand(h) || h.potionT > 0 || h.st.freeze || h.st.stun || Math.hypot(h.vx, h.vy) > 70) return false;
      this.t += dt; if (!useDown(h)) up = true;
      const grip = clamp(this.t / reach, 0, 1), walk = this.t - set, press = E.ease.inOut(clamp((this.t - reach) / K.load, 0, 1)), turn = E.ease.outQuad(clamp(walk / K.wind, 0, 1));
      if (out) {
        out += dt; this.free = out > .075; this.rig = { gait: true, stow: true, lean: .34 * (1 - out / K.out), expr: 'shout' };
        return out < K.out;
      }
      if (!caught && grip >= 1) { caught = true; sfxAt('hnd_grip', h); }
      if (walk > 0) {
        if (!go) { rolled = S.extra; sfxAt('hnd_heave', h, { pitch: h.character === 'dan' ? .65 : h.character === 'codex' ? 1.5 : 1 }); P.dust(h.x, h.y, 0, 4); }
        const fast = !up && Math.hypot(...MOV_stick(h)) > .6;
        run = approach(run, fast ? 1 : 0, dt / K.run);
        const speed = (39 + 47 * run) * turn, da = dir * speed * dt / K.arm;
        t.WHL.angle += da; walked += Math.abs(da); go = speed; S.k = this.k = turn * (.5 + .5 * run);
        S.extra = lerp(rolled, way * (TUNE.gearSpeed + TUNE.gearWind * (.5 + .5 * run)) - TUNE.gearSpeed, turn);
        rumbleGrip(h, 1 - S.k);
        sfxRun(this, 'hnd_crank', speed * dt, 10, S.k, t);
      }
      const a = t.WHL.angle + bar, angle = a + dir * K.pitch, mix = E.ease.inOut(grip), b = E.lerpAng(b0, b1, mix) + a - a0, r = lerp(r0, r1, mix), nx = t.x + Math.cos(b) * r, ny = t.y + Math.sin(b) * r;
      if (!WHL_legal(t.lv, h, nx, ny)) return false;
      const vx = dt ? (nx - h.x) / dt : 0, vy = dt ? (ny - h.y) / dt : 0;
      h.vx = h.vy = 0; h.drift = null; h.x = nx; h.y = ny; this.face = h.facing = E.lerpAng(f0, angle, mix);
      const strain = press * (1 - .68 * turn) + .35 * run * turn, skid = Math.sin(press * Math.PI);
      this.part = grip < 1 ? 'reach' : walk <= 0 ? 'load' : run > .6 ? 'run' : 'walk';
      this.rig = { gait: true, frame: true, stow: true, capstan: grip > .24, strain, expr: strain > .72 ? 'shout' : 'angry', vx, vy, whlWay: dir, whlStep: walked, whlSkid: skid };
      // The Wanderer's weight pulls his shoulders down and back off the grip. Hold the two points themselves, even as he starts round the bend.
      if (h.rig instanceof E.Humanoid && grip > .4) for (const side of [-1, 1]) Object.assign(this.rig, E.contact(side < 0 ? 'handL' : 'handR', WHL_point(t, a, dir, side), E.ease.inOut((grip - .4) / .6)));
      // A heel scrapes back while he loads it, then catches. The fingers stay where they were.
      if (skid > .01 && h.rig instanceof E.Humanoid) {
        const foot = h.rig.worldOffset([-6.5, 3.2, 0]); Object.assign(this.rig, E.contact('footR', [h.x + foot[0], h.y + foot[1], 0], skid));
      }
      this.angle = a; this.grip = grip;
      if ((up && walk >= K.first) || (!up && this.k >= 1 && TUNE.gearThrow > 0)) {
        this.part = 'off'; this.placed = false; out = dt; if (!up) { asWorld(() => WHL_fling(S, h, dir), t.use); this.ghost = '#ffd46a'; }
        h.vx = Math.cos(angle) * go * .65; h.vy = Math.sin(angle) * go * .65;
      }
      return true;
    },
    end() { if (S.by === h) { S.by = null; S.k = 0; } h.HND_key = null; } });
  h.vx = h.vy = 0; S.by = h; S.i = i; S.k = 0; return !!take;
}
/** One release. A body already up, down a pit or held in somebody else's hands is not on the wheel. A great weight flies lower. The game's own flight owns what it hits and how it lands. */
function WHL_fling(S, h, dir) {
  const g = S.wheels[S.i]; S.kick = (S.kick + 1) % 100; WHL_clack(S, g);
  if (ED.net === 'client') return;
  for (const m of ED.foes) {
    if (m.air || m.canFly || (m.z || 0) >= 2.2 || m.exeBy || (m.act && m.act.placed) || holdNot(m, h, { act: 'thrown', mass: 98 })) continue;
    const d = Math.hypot(m.x - g.x, m.y - g.y); if (d >= g.rad - 2) continue;
    const ang = angTo(g, m) + dir * Math.PI / 2, k = .55 + .45 * d / g.rad, w = Math.sqrt(Math.max(1, m.mass || 1));
    if (flingFoe(m, { by: h, speed: TUNE.gearThrow * k, ang, up: 109 * k / w, spin: dir * 12 })) { m.drift = null; P.sparks(m.x, m.y, 3, 4, ang + Math.PI, { color: '#ffbb62', hot: '#fff4c4' }); }
  }
}
function WHL_clack(S, g) {
  S.trails = ED.foes.filter(m => m.alive && !m.canFly && !m.boss && Math.hypot(m.x - g.x, m.y - g.y) < g.rad + 6).slice(0, 24).map(m => ({ m, dots: [] }));
  S.flash = .34; P.ring(g.x, g.y, 24, g.rad, '#fff0bf', .32); P.sparks(g.x, g.y, 13, 13, null, { color: '#ffb544', hot: '#fff7cf' });
  sfxAt('hnd_gate_land', g, { pitch: 1.3 }); sfxAt('hnd_whoosh', g, { pitch: .64 }); shake(3); game.freeze(.046);
}
function WHL_step(S, dt) {
  const h = S.by, H = PTY.all || ED.heroes;
  if (h && (!h.alive || h.dead || !H.includes(h) || useAt(h) !== S.axles[S.i].use)) { S.by = null; S.k = 0; }
  if (S.flash > 0) {
    S.flash = Math.max(0, S.flash - dt); if (!S.flash) S.trails.length = 0;
    for (const q of S.trails) { const m = q.m; if (!m.air || !m.alive || m.act?.name !== 'thrown') continue;
      if (q.last === undefined || q.last - S.flash > .018) { q.last = S.flash; q.dots.push([m.x, m.y, (m.z || 0) + 3]); if (q.dots.length > 7) q.dots.shift(); }
    }
  }
  if (!S.by || !S.by.act.placed || !(S.k > 0)) S.extra = approach(S.extra, 0, dt * 530);
  if (!TUNE.gearSpeed) S.extra = 0;
  S.travel += S.extra * dt;
}

/* ---------- three bodies at work. Codex's loose sheets stream out as its spine goes in. Dan hooks the scythes over the shaft and walks the two arcs, bending from the hocks. ---------- */
function WHL_foot(s, sd) {
  const K = WHL_K, dir = s.whlWay, u = ((s.whlStep || 0) * K.arm / 20 + (sd < 0 ? 0 : .5)) % 1, lift = clamp((u - .55) / .45, 0, 1), a = (.275 + E.ease.inOut(lift) - u) * 20 / K.arm;
  const c = Math.cos(a), b = Math.sin(a), r = K.arm - dir * sd * 4.5, d = K.reach + 2 + (sd > 0 ? 2.6 * (s.whlSkid || 0) : 0);
  return [K.reach - d * c + r * b, sd * dir * (K.arm - r * c - d * b), Math.sin(lift * Math.PI) * 3.6];
}
def('moves', 'gear_walk', { word: 'capstan', entry: 'capstan', when: s => s.whlWay && s.capstan, state: { capstan: true, whlWay: 1, whlStep: .24, gait: true, strain: .8, stow: true }, rate: [9, 8], rank: 2, like: { pose: 'crouch' },
  codex(x, t, s, rig) {
    const k = s.strain || 0, r = Math.min(1, Math.hypot(s.vx || 0, s.vy || 0) / 80), w = Math.sin(31 * t) * k, turn = clamp(rig.turn * .045, -.4, .4);
    const hand = d => { const p = codexTurn([WHL_K.reach, WHL_K.span * d, WHL_K.high], turn, 0, 0); return [p[0], p[1] * d, p[2]]; };
    return { L: hand(-1), R: hand(1), gripL: 1, gripR: 1, quill: [-.64, .52, .84], palm: [.54, .16, -.72], shut: -.25 - .4 * k, wide: .6 * k, z: 17.5 - k * 3 + .2 * w, at: [-2 + k - 1.3 * (s.whlSkid || 0), 0], tilt: [.33 + .39 * k, -.16 * s.whlWay * r], mask: [-1, 0, -1], nod: .32 - .42 * r, leaves: [1 + r * 4, 1 + r * 5, r * 2], halo: [r, 1 + r * 2, .38] };
  },
  dan(x, t, s) {
    const k = s.strain || 0, w = Math.sin(t * 28) * k, d = s.whlWay;
    return { z: 10.4 - 2.6 * k, at: [-4 + 1.7 * k, 0], tilt: [.86 + .22 * k, -.08 * d], hands: [WHL_K.reach, WHL_K.span, WHL_K.high, -44, 23], nod: .4 + .2 * k, jaw: .28 + k * .6, tail: [1 + 3 * k + .5 * w, 4 * d, .4], footL: WHL_foot(s, -1), footR: WHL_foot(s, 1), heel: 42 };
  } });

/* ---------- The foot ring, a driver’s grip in each quarter and a ratchet tooth that lights on each stroke. The runner's colours are on the gear he can throw a pack from. ---------- */
function WHL_draw(t, r) {
  const S = t.lv.WHL, i = t.WHL.i, K = WHL_K, a = t.WHL.angle, here = S.i === i, k = here ? S.k : 0, hit = here ? S.flash / .34 : 0;
  const h = viewHeroes(r).find(q => q && useOf(q) === t.use), want = h && WHL_choice(t, h), by = t.use.who, hand = by && (by.act?.dir || by.rigState?.whlWay), dir = want ? want.dir : hand || t.g.way * (S.extra < 0 ? -1 : 1), col = dir === t.g.way ? '#ffbd4b' : '#71e7ff';
  const z = K.high * MOV_tall(r.view), zm = r.view.zoom || 1, on = (b, d, u = 0) => r.w(t.x + Math.cos(b) * d, t.y + Math.sin(b) * d, u);
  const side = r.view.id === 'side', cut = side && sideLine(r), seen = side && Math.abs(t.y - cut) < 54, depth = y => seen ? Math.min(y, cut - 2) : y;
  if (side) WHL_side(t, r, depth(t.y), k, col);
  else r.decal(g => {
    r.groundRing(t.x, t.y, K.arm + 6, '#1c1720', .95);
    r.groundRing(t.x, t.y, K.arm - 5, '#6d573e', .99);
    if (k) { const lead = a - TAU * k * dir; r.groundArc(t.x, t.y, K.arm + 4, K.arm + 6, Math.min(a, lead), Math.max(a, lead), col, .86); }
    for (let n = 0; n < 24; n++) {
      const b = TAU * n / 24, load = ((dir * (a - b)) % TAU + TAU) % TAU < k * TAU, u = on(b, K.arm + 3), v = on(b, K.arm + 6);
      px.glow(g, load ? .9 : 0); px.line(g, u[0], u[1], v[0], v[1], load ? col : n % 3 === 0 ? '#d9a461' : '#806444', n % 3 === 0 ? 2 : 1);
    }
    if (want || k || hit) {
      const start = want ? a + want.bar : a;
      px.glow(g, 1);
      for (let n = 0; n < (want ? 3 : 12); n++) {
        const b = start + dir * (want ? .13 + .21 * n : TAU * n / 12), d = want ? K.arm + 11 : t.g.rad * (.74 + .1 * hit), tip = on(b + dir * 4 / d, d);
        for (const f of [-3, 3]) { const p = on(b - dir * 2 / d, d + f); px.line(g, p[0], p[1], tip[0], tip[1], hit > .2 ? '#fff8ce' : col, zm * 1.5); }
      }
    }
    px.glow(g, 0);
  }, { bias: .08 });
  for (let j = 0; j < 4; j++) {
    const b = a + K.pitch * j, c = Math.cos(b), s = Math.sin(b), hot = !!want && Math.cos(b - a - want.bar) > .99;
    const at = d => on(b, d, z), ends = [side ? 0 : 9, 21, 26, 40];
    for (let q = 1; q < ends.length; q++) {
      const d = ends[q - 1], e = ends[q], mid = (d + e) / 2;
      r.queue(t.x + c * mid, depth(t.y + s * mid), 0, g => {
        const line = (lo, hi, u, color, w) => { const p = at(lo), v = at(hi); px.line(g, p[0], p[1] + u * zm, v[0], v[1] + u * zm, color, Math.max(1, w * zm)); };
        line(d, e, .5, '#191320', 5); line(d, e, 0, q === 3 ? '#7a331f' : '#765339', 3); line(d, e, -1, q === 3 ? '#df8350' : '#d4893b', 1);
        if (q === 3) {
          for (const l of [26, 39]) { line(l - 1, l + 1, 0, '#35242b', 5); line(l - 1, l + 1, -.5, '#e4b158', 3); line(l - 1, l + 1, -1, '#fff0b5', 1); }
          const p = at(40); px.glow(g, .9); px.disc(g, p[0], p[1], 1.6 * zm, hot || k ? col : '#ffd363'); if (hot || k || hit) r.glowDisc(g, p[0], p[1], (4 + 3 * k + 9 * hit) * zm, col, .32); px.glow(g, 0);
        }
      }, { gives: true });
    }
  }
}
/** In section: the drum tapers to its cap; a small wheel turns in its side and the teeth go by below it. The crossbars stay in his hands when he crosses the cut. */
function WHL_side(t, r, depth, k, col) {
  // Count and phase from the wheel itself. Its axle has the radius and direction alone.
  const wheel = t.lv.WHL.wheels[t.WHL.i], n = wheel.n, a = WLD_angle(wheel), s = r.view.zoom || 1, [x, y] = r.w(t.x, t.y, 0), d = wheel.rad;
  r.queue(t.x, depth, 0, g => {
    const high = (y - r.w(t.x, t.y, WHL_K.high * MOV_tall(r.view))[1]) / s;
    const box = (u, v, w, h, c) => px.rect(g, x + u * s, y - v * s, w * s, h * s, c), band = (w, v, h, c) => box(-w, v, 2 * w, h, c);
    band(d, 2, 5, '#201820'); band(d - 1, 1, 2, '#826041');
    for (let i = 0; i < n; i++) { const b = a + TAU * i / n; if (Math.sin(b) > 0) box(d * Math.cos(b) - 2, 2, 4, 4, k ? col : '#e6b369'); }
    band(7, high + 3, high - 7, '#241923'); band(5, high + 2, high - 8, '#d39945'); band(2, high + 1, high - 9, '#ffe0a0');
    band(16, 13, 13, '#241923'); band(14, 12, 11, '#753b27'); band(12, 11, 9, '#b77035'); band(8, 11, 9, '#d59a4a');
    for (const q of [3, 13]) { band(17, q + 1, 3, '#352332'); band(16, q, 2, '#da9e51'); band(15, q + 1, 1, '#ffdc88'); }
    px.disc(g, x, y - 7 * s, 6 * s, '#352332');
    for (let i = 0; i < 6; i++) { const b = -a * 3 + TAU * i / 6; px.line(g, x, y - 7 * s, x + 5 * Math.cos(b) * s, y + (5 * Math.sin(b) - 7) * s, k ? col : '#c88b42', 2 * s); }
    px.disc(g, x, y - 7 * s, 2 * s, '#fff4cb');
  }, { gives: true });
}
// The short wake of a flung body follows its actual arc, stopping even at a low wall. It is drawn over the floor, behind the one who left it.
function WHL_trails(S, r) {
  const v = r.view.zoom || 1, col = S.extra < 0 ? '#6adbff' : '#ffb745', light = Math.min(1, S.flash * 6);
  for (const { m, dots } of S.trails) {
    if (dots.length < 2 || !r.visible(m.x, m.y, m.z, 65, 65, 65)) continue;
    r.queue(m.x, m.y, 0, g => {
      let p = r.w(...dots[0]); px.glow(g, .84);
      px.blend(g, .65 * light, 'add', () => {
        for (let j = 1; j < dots.length; j++) { const q = r.w(...dots[j]); px.line(g, p[0], p[1], q[0], q[1], j === dots.length - 1 ? '#fff5bf' : col, Math.max(1, v * j / 2)); p = q; }
      }); px.glow(g, 0);
    }, { bias: -.2 });
  }
}
netFile({ things: { WHL_train: {
  read: S => [Math.round(S.travel * 10), Math.round(S.extra), S.i, Math.round(S.k * 100), S.kick, ...S.axles.map(t => Math.round(t.WHL.angle * 1000))],
  put(S, v) {
    if (S.by && S.by === netOwn()) return;
    S.travel = v[0] / 10; S.extra = v[1]; S.i = v[2]; S.k = v[3] / 100;
    if (S.kick !== v[4] && S.i >= 0 && !S.flash && (100 + v[4] - S.kick) % 100 < 50) WHL_clack(S, S.wheels[S.i]); S.kick = v[4]; for (const [i, t] of S.axles.entries()) t.WHL.angle = v[5 + i] / 1000;
  }
} }, local: { thing: ['WHL_train.flash' /* not words */] } });
window.__edGears = { K: WHL_K, choice: WHL_choice, point: WHL_point, train: () => ED.L && ED.L.WHL };
