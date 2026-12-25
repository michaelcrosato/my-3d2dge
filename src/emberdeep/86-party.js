/* =============================================================================
 * THE PARTY: two to four heroes playing one world on one screen (DESIGN.md, Several heroes; git show c90d6af:docs/HANDOFF-52IN1.md, Part H)
 * 19-heroes.js has the list and the helpers; here are the rules only a party has, each doing nothing with one hero:
 *   falls     a fallen hero lies where he fell; a friend beside him holds interact (TUNE.coopRaise) and he gets up with
 *             TUNE.coopRaiseLife of his life. The next depth, the town and the portal raise everyone (90-scenes.js); the
 *             last one's fall is the wipe (PTY_down)
 *   the way   the waystone down waits for every hero who stands, and says whom it waits for
 *   the view  the camera frames everyone (game.cam.frame: PTY.frame, PTY.zoom), out to .75; past that the leash: a step
 *             that would take a hero off the screen goes as far as the screen holds, or along its edge, or not at all.
 *             Whom a launch pad threw out of it is gathered to player 1 after a moment
 *   the HUD   a plate for each hero without a HUD of his own (60-ui-core.js HUD_heroes), a ring under each in his seat's
 *             colour and under the loot that is his, his name over him where two look alike, a guest's prompt over his head
 * Private names start with PTY_. Its words are lines (86-party.lines.json: party.*).
 * ============================================================================= */
/** how near a friend must stand to raise him; the screen's margin round the party (game pixels); how long a hero may be off
 *  the screen before he is gathered (seconds) */
const PTY_REACH = 18, PTY_MARGIN = 40, PTY_STRAY = 2.5;

/* ---------- falls: raising a friend ---------- */
BUS.on('heroFall', ({ h }) => { if (!PTY.vs) notify(CAPS(TX('party.fallen', { name: seatName(h) })), seatColor(h), 3); }, 'global');
/** the nearest fallen hero of the party within d of h, else null (in versus none: a rival is nobody's to raise) */
function PTY_fallen(h, d = PTY_REACH) {
  let best = null; if (PTY.vs) return best; for (const f of PTY.all || ED.heroes) { if (f === h || !f.dead) continue; const q = Math.hypot(f.x - h.x, f.y - h.y); if (q < d) { d = q; best = f; } }
  return best;
}
/** does hero h point at foe m, and not at friend f who lies at his feet: by the cursor, whichever it is nearer to; else by the stick he pushes. (Else the button is the friend's: who runs to raise him and holds it must not heave a husk over his head instead) */
function PTY_points(h, m, f) {
  const I = heroInput(h); if (I.aimSource === 'mouse' || (I.aimSource === 'bot' && I.aimAt)) return Math.hypot(h.tx - m.x, h.ty - m.y) - (m.r || 5) < Math.hypot(h.tx - f.x, h.ty - f.y);
  const own = I.aimSource === 'pad' && !!I.padAim, s = MOV_stick(h); if (!own && Math.hypot(s[0], s[1]) < .3) return false; const a = own ? h.aim : Math.atan2(s[1], s[0]), off = o => Math.abs(E.angDiff(a, angTo(h, o))); return off(m) < .5 && off(m) < off(f) - .2;
}
/** fallen f as a use (17-hands.js; offered before anything else but a foe he points at: useOffer): a friend beside him kneels and holds interact, and f is up when the time
 *  is out. Letting go, any blow, a roll, f raised by another or gone, ends it, and it starts over; two may kneel by him at once */
function PTY_use(f) {
  const down = () => f.dead && (PTY.all || ED.heroes).includes(f);
  return f.PTY_u || (f.PTY_u = HND_use({ of: f, raise: true, many: true, text: () => TX('party.raise', { name: seatName(f) }), verb: () => TX('party.verb.raise'), can: down,
    near: (h, more) => { const d = Math.hypot(f.x - h.x, f.y - h.y); return d < PTY_REACH + more ? d : null; },
    hold: () => ({ secs: TUNE.coopRaise, ring: 0, act: { name: 'PTY_raise' /* not words */, cancel: true }, done: h => PTY_raise(f, h),
      tick(h, u, k, dt) { if (Math.random() < dt * 14) P.glints(f.x, f.y, 4 + Math.random() * 8, 1, seatColor(f), 10); } }) }));
}
/** f gets up, by's doing: TUNE.coopRaiseLife of his life, the potions he had, untouchable for two seconds; on open floor
 *  (where he fell in a pit or deep water: beside whoever raised him) */
function PTY_raise(f, by) {
  if (!f || !f.dead) return false;
  const potions = f.potions, lie = !MOV.off && f.lies ? heroLay(f) : undefined; reviveHero(f); f.potions = potions;   // (lie: he gets up from however he lay, 24d-hero-falls.js)
  f.hp = Math.max(1, f.maxHp * TUNE.coopRaiseLife);
  if (by && !PTY_open(ED.L, f.x, f.y)) PTY_stand(f, by, heroSeat(f));
  f.z = f.vx = f.vy = f.vz = 0; f.inv = 2; f.blinkUntil = game.time + 2;
  const up = new E.Action('getUp', { body: f, speed: 1.6, lie });   // (as a knockdown ends: he sits up, comes to a knee and stands)
  startAction(f, { name: 'PTY_up' /* not words */, cancel: true, moveK: 0, rig: { down: 1, lie }, update(dt) { const on = up.update(dt); this.rig = up.rigState(); return on; } });
  P.ring(f.x, f.y, 3, 34, seatColor(f), .45); P.glints(f.x, f.y, 14, 14, '#fff6d0', 16); sfx('powerup', { vol: .6 }); sfx('chime', { vol: .4 });
  notify(CAPS(TX('party.raised', { name: seatName(f) })), seatColor(f), 2.5);
  BUS.emit('heroRaise', { h: f, by }); return true;
}
/** on the waystone, waiting: each who stands there reads whom it waits for (S: the standing heroes) */
function PTY_waiting(on, S) {
  const line = TX('party.stairs.waiting', { names: E.lang.list(S.filter(q => !on.includes(q)).map(seatName)) });
  for (const h of on) if (heroKeys(h)) heroPrompt(h, line, null, null);
}

/* ---------- the view: the frame and the leash ---------- */
/** the touch buttons' and the phone's share of the screen, as the camera alone keeps the hero clear of them (HUD_layout,
 *  61-controls.js): [left, top, right, bottom], game pixels */
function PTY_inset() { const F = UI.frame; return [F.l, Math.max(F.t, TOUCH.el && game.H > game.W ? F.barB : 0), F.r, F.b]; }
/** points ([x, y] on the ground) as the farthest zoom out would show them: the screen box they fill [width, height] */
function PTY_box(list) {
  const s = PTY.zoom[0] / (game.zoom || 1), v = game.view; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of list) { const q = v.p(x, y, 0); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return [(x1 - x0) * s, (y1 - y0) * s];
}
/** the widest that box may be: the screen less its margins and insets (and a hero's height at the top, as the engine's frame
 *  leaves it) */
function PTY_room() { const [l, t, r, b] = PTY_inset(); return [Math.max(60, game.W - 2 * PTY_MARGIN - l - r), Math.max(60, game.H - 2 * PTY_MARGIN - 16 - t - b)]; }
/** the camera's frame put on (a place entered, a seat taken or left) or, alone again, taken off. glide: the camera slides
 *  there from where it is */
function PTY_camera(glide) {
  const snap = game.cam.snap; SPL_fit();   // (a split's views put on, or taken off: 88-split.js)
  if (ED.heroes.length > 1 && PTY.view === 'same') { PTY_look(); game.cam.frame(PTY.frame, { margin: PTY_MARGIN, zoom: PTY.zoom }); }
  else { PTY.frame.length = 0; game.cam.frame(null); game.setZoom(SPL_zoom(OPT.zoom || 1.25)); }
  if (glide) game.cam.snap = snap;   // (frame() snaps; a scene being entered snaps all the same)
}
/** whom the camera holds now, the list written over in place (the engine reads it every step): each standing hero, a
 *  fallen one while his body still fits; with nobody standing, everyone. Points of their own, so a hero in the air lifts
 *  the view as he does alone and one in a pit never sinks it (of a party that falls into a depth the view goes down with
 *  the first, whom a press has made faster: 58-way-down.js), and two more where part of the screen is not theirs */
function PTY_look() {
  const F = PTY.frame, v = game.view, S = standing(), at = []; PTY.zoom[1] = Math.max(PTY.zoom[0], OPT.zoom || 1.25);
  if (S.length) { at.push(...S); const R = PTY_room(); for (const f of ED.heroes) if (f.dead) { const b = PTY_box(at.concat(f).map(q => [q.x, q.y])); if (b[0] <= R[0] && b[1] <= R[1]) at.push(f); } } else at.push(...ED.heroes);
  let n = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const put = (x, y, z) => { const q = F[n] || (F[n] = { x: 0, y: 0, z: 0 }); q.x = x; q.y = y; q.z = z; n++; };
  for (const h of at) { const D = h.act && h.act.drop, z = camUp(h) * (DWN_quick > 0 && D && !D.hurry ? DWN_K.share : 1), q = v.p(h.x, h.y, z); put(h.x, h.y, z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  const e = at.map(RMS_eye).find(Boolean); if (e) { const k = Math.min(1, 2 * e[2]), m = i => at.reduce((s, h) => s + (i ? h.y : h.x), 0) / at.length, p = [lerp(m(0), e[0], k), lerp(m(1), e[1], k)], B = PTY_box(at.map(h => [h.x, h.y]).concat([p])), R = PTY_room(); if (B[0] <= R[0] && B[1] <= R[1]) put(p[0], p[1], 0); }   // (a wall that is about to fall by one of them: in the picture too, if there is room: 48-rooms.js)
  const [l, t, r, b] = PTY_inset(); if ((l || t || r || b) && v.inv) for (const q of [[x0 - l, y0 - t], [x1 + r, y1 + b]]) { const g = v.toGround(q[0], q[1]); put(g[0], g[1], 0); }
  F.length = n;
}
/** the camera looks at one point (a talk: the two of them above its box), as game.focus does alone; in a split player 1's
 *  view does */
function PTY_lookAt(x, y, z) { if (SPL.on) { game.viewports[SPL_viewOf(ED.heroes[0])].focus(x, y, z); return; } const F = PTY.frame; if (ED.heroes.length < 2 || !F.length) return; F.length = 1; F[0].x = x; F[0].y = y; F[0].z = z; }
/** each hero's place before the step moves him (worldStep) */
function PTY_mark() { if (ED.heroes.length > 1) for (const h of ED.heroes) { h.PTY_x = h.x; h.PTY_y = h.y; } }
const PTY_WAYS = [[.75, .75], [.5, .5], [.25, .25], [0, 1], [1, 0]];   // (the shares of a step, across and down the screen, the leash tries when the whole doesn't fit)
/** on a way of his own, which the leash leaves alone: thrown by a launch pad, dropping in, held by an action that owns his place (20-hero.js actPlaced), but for one that says it may be held (its leash: a finisher) */
const PTY_rides = h => actPlaced(h.act) && !h.act.leash;
/** after the step's last mover (worldStep): the party stays on one screen. Where everyone's step together would spread them
 *  past what the farthest zoom holds (or farther than they already are, once a pad has thrown one out), each goes back
 *  to his mark and then as far as fits: his whole step, a part of a long one, what of it runs along the screen's edge, or
 *  nothing. His mark is a place he could stand, and any other is asked about; where it is not (he is put back on the edge of
 *  a pit he fell in, he blinks through a wall) he is let go. One on a way of his own is not held, but while that keeps him in one place (he hangs by a lip, he finishes a foe) the
 *  others are not let go farther from him either. h.PTY_held: seconds he has been held, running down once he is
 *  not (an autopilot beside him comes to him: 93-autopilot.js). Then the frame, and the gathering */
function PTY_leash(dt) {
  if (ED.heroes.length < 2 || PTY.view !== 'same' || !ED.L || !ED.L.map) return;
  const M = ED.L.map, S = standing().filter(h => !PTY_rides(h) && M.floorAt(h.PTY_x, h.PTY_y) !== 'pit' && !M.solidAt(h.PTY_x, h.PTY_y)), R = PTY_room(), v = game.view;
  const stay = standing().filter(h => PTY_rides(h) && Math.hypot(h.x - h.PTY_x, h.y - h.PTY_y) < .5).map(h => [h.x, h.y]);
  if (S.length + stay.length > 1 && S.length) {
    const at = S.map(h => [h.PTY_x, h.PTY_y]), to = S.map(h => [h.x, h.y]), was = PTY_box(at.concat(stay)), max = [Math.max(R[0], was[0]) + 1e-6, Math.max(R[1], was[1]) + 1e-6], fits = l => { const b = PTY_box(l.concat(stay)); return b[0] <= max[0] && b[1] <= max[1]; };
    if (!fits(to)) {
      const cur = at.slice(), left = new Set(S.keys());
      for (let moved = true; moved && left.size;) { moved = false; for (const i of left) { cur[i] = to[i]; if (fits(cur)) { left.delete(i); moved = true; } else cur[i] = at[i]; } }   // (who follows goes first, whoever leads after him)
      for (const i of left) {
        const h = S[i]; h.PTY_held = Math.min(3, (h.PTY_held || 0) + 2 * dt); const [ax, ay] = at[i], d = v.p(to[i][0] - ax, to[i][1] - ay, 0), L0 = ED.L, long = Math.hypot(d[0], d[1]) > 8; let way = null;
        for (const [kx, ky] of long ? PTY_WAYS : PTY_WAYS.slice(3)) {   // (a blink goes part of its way; a walk along the edge, up and down the screen or across it)
          const g = v.toGround(d[0] * kx, d[1] * ky); if (!g) break;
          const x = ax + g[0], y = ay + g[1]; cur[i] = [x, y];
          if (fits(cur) && (!long || PTY_open(L0, x, y)) && !M.solidAt(x + Math.sign(g[0]) * h.r, y) && !M.solidAt(x, y + Math.sign(g[1]) * h.r) && !MOV_solidAt(L0, x, y, h.r)) { way = [kx, ky]; break; }
          cur[i] = at[i];
        }
        [h.x, h.y] = cur[i]; if (h.act && h.act.leash) h.act.leash(h.x - to[i][0], h.y - to[i][1]);   // (whom he has hold of comes with him)
        const s = way && way[0] !== way[1] ? v.p(h.vx, h.vy, 0) : null, g = s ? v.toGround(s[0] * way[0], s[1] * way[1]) : [0, 0]; h.vx = g[0]; h.vy = g[1];   // (the speed that pushed outward goes)
      }
    }
  }
  // one a launch pad threw off the screen (or who landed out of it any other way) is gathered after a moment: to player 1's
  // side, or while he lies fallen to the first who stands
  const b = PTY_box(S.map(h => [h.x, h.y])), far = S.length > 1 && (b[0] > R[0] + 8 || b[1] > R[1] + 8);
  PTY.apart = far ? PTY.apart + dt : 0;
  if (PTY.apart > PTY_STRAY && !ED.L.leaving) {
    PTY.apart = 0; const lead = S[0];
    for (const h of S.slice(1)) {
      const q = PTY_box([[lead.x, lead.y], [h.x, h.y]]); if (q[0] <= R[0] + 8 && q[1] <= R[1] + 8) continue;
      P.ring(h.x, h.y, 3, 22, seatColor(h), .4); P.glints(h.x, h.y, 12, 8, '#bff6ff', 14); if (h.act) endAction(h);
      PTY_stand(h, lead, heroSeat(h)); h.inv = Math.max(h.inv, 1); dropIn(h, 60); sfx('warp', { vol: .5 });
    }
  }
  for (const h of ED.heroes) if (h.PTY_held > 0) h.PTY_held -= dt;
  PTY_look();
}
game.hook('enter', name => { PTY.apart = 0; if (ED.heroes.length > 1 && (name === 'town' || name === 'level' || name === 'proving')) PTY_camera(); });   // (the engine drops the frame as a scene begins, before this; 19-heroes.js has ended a party elsewhere)

/* ---------- on the floor and over their heads ---------- */
BUS.on('draw', ({ r }) => {
  const H = ED.heroes; if (H.length < 2 || UI_bare()) return;
  for (const h of H) {
    if (DWN_gone(h)) continue; const c = seatColor(h); if (!r.visible(h.x, h.y, 0, 30, 30, 40)) { if (!UI.hideHud && !r.viewport) r.marker(h.x, h.y, 14, { color: h.dead ? '#ff6a5a' : c, label: seatName(h), font: UI_tv() ? 'normal' : 'tiny' }); continue; }   // (off the screen: an arrow at its edge; a split view's: SPL_friends)
    r.decal(() => { r.groundRing(h.x, h.y, 7.5, c, h.dead ? .5 : .95); r.groundRing(h.x, h.y, 6.7, c, h.dead ? .25 : .5); }, { emissive: .45 });
    const on = h.act && h.act.atUse; if (on && on.raise) { const f = on.of, u = clamp(h.act.k, 0, 1); r.decal(() => { r.groundArc(f.x, f.y, 11, 14.5, -Math.PI / 2, -Math.PI / 2 + TAU * u, '#fff2c4', .95); r.groundRing(f.x, f.y, 15, seatColor(f), .8); }, { emissive: .7 }); }   // (how far it has come)
  }
  for (const d of ED.drops) if (d.rest && d.owner && H.includes(d.owner) && (d.kind !== 'item' || labelShown(d, viewKeys(r))) && r.visible(d.x, d.y, 0, 12, 12, 12)) r.decal(() => r.groundRing(d.x, d.y, 5, seatColor(d.owner), .85), { emissive: .4 });   // (whose it is)
  if (UI.hideHud) return;
  const twin = h => H.some(q => q !== h && q.character === h.character), own = HUD_heroes(r), quiet = UI.modal || talk.open;
  r.overlay(g => {
    const put = [];   // (where the guests' lines stand: [left, top, right, bottom])
    for (const h of H) {
      if (DWN_gone(h) || !r.visible(h.x, h.y, h.z || 0, 20, 20, 40)) continue;
      const [x, y] = r.w(h.x, h.y, (h.z || 0) + (h.dead ? 10 : (h.head || 26) + 5)), f = UI_tf({ align: 'center', outline: '#0c0818' }); let top = Math.round(y) - (f.font ? 6 : 8) - UI_up(f);
      if (h.dead) { UI_glyph(g, 'skull', Math.round(x) - 4, top - 2 - (game.reduceMotion ? 0 : Math.round(Math.sin(game.real * 3))), seatColor(h));
        const by = H.find(q => q.act && q.act.atUse && q.act.atUse.raise && q.act.atUse.of === h); if (by) { px.rect(g, Math.round(x) - 9, top + 8, 18, 4, '#0c0818'); px.rect(g, Math.round(x) - 8, top + 9, Math.round(16 * clamp(by.act.k, 0, 1)), 2, '#fff2c4'); }   // (and over him, where a body or a pillar hides the ring)
        top -= 4; }
      else if (twin(h) || (ED.net && h !== H[0])) { E.font.text(g, seatName(h), x, top, seatColor(h), f); top -= f.font ? 2 : 1; }
      const line = !quiet && !own.includes(h) && !h.net && heroKeys(h) && (!r.viewport || h === SPL_heroAt(r.viewport.i)) && !HUD_signs(h) && promptOf(h); if (!line || line === ED.L.cleared) continue;   // (a guest without a HUD of his own; in a split only the view's own hero. Nothing where a sign says it; and what they have done down there is said once, at the foot)
      // (on as many rows as it needs: half the picture wide at the most, or a small view's width; beside the small map, where it would run under that; under the place's names and the elements' icons; and over another guest's, or under it)
      const s = promptText(line, heroKeys(h)), [vx, vy, vw] = viewBox(r), room = Math.max(vw / 2, Math.min(vw - 8, 230)), R = E.font.width(s) <= room ? [s] : E.font.wrap(s, room), w = Math.max(...R.map(l => E.font.width(l))), st = UI_lh(10), F = UI.frame, M = r.viewport ? null : HUD_map(r.W - F.l - F.r); let mid = clamp(Math.round(x), vx + w / 2 + 3, vx + vw - w / 2 - 3), y0 = top - st * R.length;
      if (M && M[2] && y0 < F.t + M[1] + M[3] + 3) mid = Math.min(mid, Math.max(w / 2 + 3, F.l + M[0] - w / 2 - 5)); const l0 = mid - vx - w / 2, least = vy + (l0 < 5 + 16 * (ED.L.mechs || []).length ? 41 + UI_up() * 2 : l0 < (UI.hudLeftW || 0) + 8 ? 23 + UI_up() * 2 : 3), hh = st * R.length; y0 = Math.max(least, y0);
      for (const b of put) if (mid - w / 2 < b[2] + 4 && mid + w / 2 > b[0] - 4 && y0 < b[3] && y0 + hh > b[1]) y0 = b[1] - hh - 2 >= least ? b[1] - hh - 2 : b[3] + 2; put.push([mid - w / 2, y0, mid + w / 2, y0 + hh]); R.forEach((l, i) => E.font.text(g, l, mid, y0 + i * st, '#ffffff', { align: 'center', shadow: '#05040a', outline: '#0c0818' }));
    }
  });
}, 'global');
// the others on the minimap, each in his colour (mid: the hero in its middle, drawMinimap)
BUS.on('minimap', ({ g, at, inside, mid }) => {
  if (ED.heroes.length > 1) for (const h of ED.heroes) { const q = at(h.x, h.y); if (h !== mid && inside(q)) { px.rect(g, q[0] - 1, q[1] - 1, 3, 3, h.dead ? '#3a2030' : '#ffffff'); px.dot(g, q[0], q[1], seatColor(h)); } }
}, 'global');

/* ---------- the plates: every hero without a HUD of his own ---------- */
/** the plates, one over another up the left edge from over player 1's life orb, in the HUD's frame (past a left hand's grid
 *  of touch buttons) */
function PTY_plates(r) {
  const own = HUD_heroes(r), list = ED.heroes.filter(h => !own.includes(h)); PTY.plates.length = 0; if (!list.length) return;
  HUD_pass(r, null, (g, f) => {
    const F = UI.frame, x = TOUCH.el && F.actT > 0 && F.actL - F.l <= f.W / 2 ? F.actR - F.l + 4 : 4, hh = PTY_plateH(); let y = f.H - 48 - hh - 4, most = 0;
    for (const h of list) {   // (a hero standing behind one shows through it)
      const over = ED.heroes.some(q => { const [a, b] = f.w(q.x, q.y, (q.z || 0) + 14); return a > x - 8 && a < x + PTY_plateW + 8 && b > y - 14 && b < y + hh + 16; });
      px.blend(g, over ? .4 : 1, 'normal', () => { most = Math.max(most, PTY_plate(g, x, y, hh, h)); }); PTY.plates.push({ h, x: x + F.l, y: y + F.t, hh, over }); y -= hh + 4;
    }
    for (const p of PTY.plates) PTY_art(g, f, p.x - F.l, p.y - F.t, p.h);   // (over the plate above it too)
    PTY.wide = most;
  });
}
/** a plate's width and height (game pixels): its rows are the normal font's on a TV */
const PTY_plateW = 106;
const PTY_plateH = () => (UI_tv() ? 29 : 26) + UI_up(UI_tf());
/** how far right the plates reach, and a little clear of them: the widest as last drawn (a language's longer LV) */
const PTY_right = () => Math.max(PTY_plateW, PTY.wide) + 8;
/** where the highest plate begins in the HUD's frame f (its foot, with none): what stands at the left over them keeps clear */
function PTY_platesTop(f) { const n = ED.heroes.length - 1; return n > 0 ? f.H - 48 - n * (PTY_plateH() + 4) : f.H; }
/** where a line w wide over the skill bar is centred: the bar's middle, or right of the plates where it would run into them
 *  (c: HUD_of's). Alone, in a half, or in a split's view, the bar's middle */
function PTY_clearOf(c, w) {
  if (c.half || c.view || ED.heroes.length < 2 || c.over > c.H - 52) return c.mid;   // (in the pixel font's HUD it stands under them)
  return Math.max(c.mid, Math.min(PTY_right() + w / 2, c.W - 3 - w / 2));
}
/** where a row of player 1's HUD w wide from y down is centred: the bar's middle, or right of the plates where it would run
 *  under them (a language's longer words, or the bar standing higher under taller ones) */
function PTY_beside(c, w, y) {
  if (c.half || c.view || ED.heroes.length < 2 || y >= c.H - 52 || c.mid - w / 2 >= PTY_right()) return c.mid;
  return Math.max(c.mid, Math.min(PTY_right() + w / 2, c.W - 3 - w / 2));
}
/** where the pictures of his skills begin on h's plate at x: right of his name and his level */
const PTY_skillsAt = (x, h) => x + Math.max(E.font.width(seatName(h)) + 5, E.font.width(CAPS(TX('hud.lv', { level: NUM(h.level) })), UI_tf({ outline: false }))) + 9;
/** over h's plate at (x, y), in the HUD's frame f: the sign of an art he has just read, until he has used it: it flies into its slot, a light goes round that, and his key bounces over it (ART_sign, 28a-arts.js) */
function PTY_art(g, f, x, y, h) { const N = h.ART_new, I = heroKeys(h); if (N && N.slot >= 0 && !h.dead && h.alive) ART_sign(g, f, h, N.slot, PTY_skillsAt(x, h) + N.slot * 12, y + 3, 11, I ? slotKey(N.slot, true, I) : ''); }
/** h's plate at (x, y), hh tall: his stripe, name and level, his six skills with their cooldowns (fallen: a skull and the
 *  word), life and ember, his potions, a mark while points wait, his pages or his brood, and his buffs beside it. Returns its width */
function PTY_plate(g, x, y, hh, h) {
  const c = seatColor(h), f = UI_tf({ outline: false }), name = seatName(h), lv = CAPS(TX('hud.lv', { level: NUM(h.level) })), tv = !f.font, ny = y + (tv ? 2 : 3) - UI_nm(name);   // (ny: his name's row, over his level's)
  const ix = PTY_skillsAt(x, h), col = ix - x - 4, w = Math.max(PTY_plateW, col + 78), by = y + hh - 9, down = h.dead || !h.alive;
  px.blend(g, .82, 'normal', () => px.rect(g, x, y, w, hh, '#0c0818')); px.rect(g, x, y, 2, hh, c); px.rect(g, x + 2, y, w - 2, 1, '#3a3050');
  UI_say(g, name, x + 5, ny, c, { outline: false });
  const [sk, pa] = HUD_points(h); if (sk + pa > 0) UI_say(g, '+', x + 5 + E.font.width(name) + 2, y + (tv ? 2 : 3) - UI_nm('+'), Math.floor(game.real * 2) % 2 ? GOLD : '#e0a040', { outline: false });   // (points wait)
  if (PTY.vs) VS_pips(g, x + 5, y + 11 + (tv ? 1 : 0), h); else UI_say(g, lv, x + 5, y + 11, '#c8b0ff', f);   // (versus: everyone's level is the same, his lives are not)
  if (down) { UI_glyph(g, 'skull', ix, y + 4, '#ff8a7a'); UI_say(g, PTY.vs ? VS_says(h) : CAPS(TX('party.down')), ix + 12, y + (tv ? 4 : 5), '#ff8a7a', f); }
  else for (let i = 0; i < 6; i++) {
    const id = h.slots[i], S = id && REG.skills[id], sx = ix + i * 12, sy = y + 3; px.rect(g, sx, sy, 11, 11, '#1c1830'); if (!S) continue;
    drawSkillIcon(g, id, sx, sy, .67); const cd = h.cds[id], full = S.cd ? skillCd(h, S) : 0;
    if (cd > 0 && full) px.blend(g, .7, 'normal', () => px.rect(g, sx, sy, 11, Math.max(1, Math.round(11 * Math.min(1, cd / full))), '#05040a')); else if (h.ember < skillCost(h, S)) px.blend(g, .5, 'normal', () => px.rect(g, sx, sy, 11, 11, '#101848'));
  }
  const bar = (yy, t, u, a, b) => { px.rect(g, x + 5, yy, w - 44, t, '#2a1420'); const q = Math.round((w - 44) * clamp(u, 0, 1)); if (q > 0) { px.rect(g, x + 5, yy, q, t, a); px.rect(g, x + 5, yy, q, 1, b); } };
  bar(by, 4, down ? 0 : h.hp / h.maxHp, h.st.poison ? '#6ac03a' : '#d8303a', h.st.poison ? '#a8e070' : '#ff8a8a'); bar(by + 5, 2, down ? 0 : h.ember / h.maxEmber, '#e07a2a', '#ffb070');
  for (let i = 0; i < Math.min(6, h.maxPotions); i++) px.rect(g, x + w - 36 + i * 4, by + 1, 3, 3, i < h.potions ? '#e03a4a' : '#3a2838');
  const own = h.character === 'codex' ? [h.manuscript || 0, CX.gold] : h.character === 'dan' ? [h.brood || 0, DAN_COL.glow] : null;   // (the Codex's pages, Dan's brood: a count)
  if (own) UI_say(g, NUM(own[0]), x + w - 3, by - (tv ? 1 : 0) - UI_nm(NUM(own[0]), f), own[0] ? own[1] : '#5a5068', Object.assign({ align: 'right' }, f));
  hot(x, y, w, hh, { tip: () => [{ t: name + '  •  ' + characterOf(h).name, c }, { t: TX('hud.level', { level: NUM(h.level) }), c: '#c8b0ff' }, { t: TX('hud.life', { now: fmt(Math.ceil(h.hp)), max: fmt(h.maxHp) }), c: '#ff8a8a' }, { t: TX('hud.ember', { now: NUM(Math.floor(h.ember)), max: NUM(h.maxEmber) }), c: '#ffb070' }] });
  let bx = x + w + 2; for (const b of h.buffs.slice(0, 4)) { drawTimedIcon(g, bx, y, b.color || '#8affc8', '#141020', b, b.n, () => buffPaint(g, b, bx, y)); bx += 16; }
  return w;
}
