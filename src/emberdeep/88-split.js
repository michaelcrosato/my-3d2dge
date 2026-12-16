/* =============================================================================
 * SPLIT SCREEN: two to four heroes on one device, each with a view of his own (DESIGN.md, Several heroes;
 * docs/HANDOFF-52IN1.md, Part I). The engine's section 10j draws the scene once for each view (game.splitScreen; r.viewport
 * says which: { i, x, y, w, h }), then the scene's hud(r) once over the whole screen. While PTY.view is 'split' (the lobby's
 * VIEW) and two heroes or more are in the world:
 *   the views   side by side, one over another or a grid (SPL_layout), on pixels small enough that each holds a whole HUD
 *               where the screen allows (SPL_pixels), each camera on its own hero (SPL_cams). No frame and no leash:
 *               everyone goes his own way (86-party.js has both for one screen)
 *   a view      its hero's HUD, map, boss's bar and level card (SPL_drawHUD; a small view a plate), an arrow to each friend
 *               out of it, and the shakes and flashes of what happens near him (SPL.at)
 *   once        over every view (SPL_hud): the notices, the boss's name, the talk, the panels; with three in a grid the
 *               spare corner has the depth's map and everyone's plate
 * A frame draws the world once a view, so no draw may move it: what a draw counts is counted by the frame's first view
 * (viewFirst, viewOnce) or by the step, and a draw's randomness is not the world's (SPL_begin, SPL_calm). A draw that asks
 * how large the picture is asks viewBox(r); one that marks a place out of it, viewR(r).
 * Private names start with SPL_. On one screen every function here is what the one screen had. Its one word is a line
 * (88-split.lines.json).
 * ============================================================================= */
/** the least view, in game pixels, that holds a whole HUD, and the HUD and the minimap (two less do: the line between two views
 *  and an odd screen's half); the shape of a screen (one side over the other) past which three or four stand in one row */
const SPL_WHOLE = [240, 150], SPL_MAPPED = [260, 180], SPL_LONG = 2.4;
JOIN_CHOICES.find(C => C.id === 'view').options.push(['split', TX('split.view')]);   // (the lobby's VIEW: 85-join.js)

/* ---------- the views ---------- */
/** how n views share a w x h screen: two side by side on a wide one, stacked on a tall one; three and four in a grid, or in
 *  one row (or column) on a screen so long that a grid's would be slits */
function SPL_layout(n, w = game.W, h = game.H) { return n < 3 ? (w >= h ? 'columns' : 'rows') : w / h >= SPL_LONG ? 'columns' : h / w >= SPL_LONG ? 'rows' : 'grid'; }
/** the pixel size S (screen pixels a game pixel: applyPixels, 64-menu.js), smaller in a split where each view is too small at
 *  it for a HUD and its map (three or four for a HUD: their frames cost the most already), but never under least. pw, ph:
 *  the screen's own pixels */
function SPL_pixels(S, pw, ph, least) {
  if (!SPL.on) return S;
  const lay = SPL_layout(SPL.n, pw, ph), c = lay === 'columns' ? SPL.n : lay === 'rows' ? 1 : 2, r = lay === 'rows' ? SPL.n : lay === 'columns' ? 1 : 2, need = SPL.n > 2 ? SPL_WHOLE : SPL_MAPPED;
  return Math.min(S, Math.max(least, Math.floor(Math.min(pw / c / need[0], ph / r / need[1]))));
}
/** the split put on, changed or taken off, as the party and the view it chose say (PTY_camera: a place entered, a seat taken or
 *  left; a window resized, a phone turned) */
function SPL_fit() {
  const n = PTY.view === 'split' && ED.heroes.length > 1 ? ED.heroes.length : 0; if (!n && !SPL.on) return;
  if (n !== SPL.n) { SPL.n = n; SPL.on = n > 0; SPL.quake.fill(0); SPL.flash.fill(null); if (!n) SPL.who.length = 0; }
  applyPixels(); SPL.layout = n ? SPL_layout(n) : null; game.splitScreen(n, { layout: SPL.layout || 'auto' }); SPL_cams(true);   // (another size, another picture: no glide to it)
}
game.screen.listeners.push(() => { if (SPL.on) SPL_fit(); });
/** the zoom z of the player's choice as the views have it: three or four stand one step further out (zoomStep, 90-scenes.js) */
function SPL_zoom(z) { return SPL.n > 2 ? ZOOMS[Math.max(0, ZOOMS.findIndex(q => q >= z - 1e-6) - 1)] : z; }
/** whose view is view i, and which is h's: in seat order, or where touch buttons show the other way round, so that they stand
 *  over player 1's own view (at the foot; at the right but for a left hand) */
const SPL_turned = () => !!TOUCH.el && (SPL.layout === 'rows' || CONTROL.handed !== 'left');
function SPL_heroAt(i) { const H = ED.heroes; return H[SPL_turned() ? H.length - 1 - i : i] || H[0]; }
function SPL_viewOf(h) { const k = heroSeat(h); return SPL_turned() ? ED.heroes.length - 1 - k : k; }
/** how far into view v the phone's edges and the touch buttons reach (UI.frame, where the view has that edge of the screen):
 *  [left, top, right, bottom] */
function SPL_inset(v) { const F = UI.frame; return [v.x <= 0 ? F.l : 0, v.y <= 0 ? F.t : 0, v.x + v.w >= game.W ? F.r : 0, v.y + v.h >= game.H ? F.b : 0]; }
/** what view v has room for, inside them: { i, x, y, w, h, hud, map } */
function SPL_size(v) {
  const [l, t, r, b] = SPL_inset(v), w = v.w - l - r, h = v.h - t - b, holds = need => w >= need[0] - 2 && h >= need[1] - 2;
  return { i: v.i, x: v.x + l, y: v.y + t, w, h, hud: holds(SPL_WHOLE), map: holds(SPL_MAPPED) };
}
/** the part of view S's width that the words in its middle have, [left, right], beside the grid of touch buttons where that
 *  stands in it (player 1's own, on a phone on its side), else null: all of it */
function SPL_clear(S) {
  const F = UI.frame, l = F.actL - S.x, r = F.actR - S.x; if (!TOUCH.el || !(F.actT > 0) || S.y + S.h - F.actT < 40 || r <= 0 || l >= S.w) return null;
  return l > S.w - r ? [0, l - 4] : [r + 4, S.w];
}
/** each view's camera on its hero, standing or fallen, by the rule the one screen's follows player 1 (worldStep), in the middle
 *  of what the view shows clear. snap: at once (a place entered); one that has another hero than before goes to him at once too */
function SPL_cams(snap) {
  if (!SPL.on) return;
  for (const v of game.viewports) {
    const h = SPL_heroAt(v.i), [l, t, r, b] = SPL_inset(v), g = (l || t || r || b) && game.view.inv ? game.view.toGround((r - l) / 2, (b - t) / 2) : [0, 0], k = 16 * TUNE.camLead;
    v.focus(h.x + Math.cos(h.aim) * k + g[0], h.y + Math.sin(h.aim) * k + g[1], 8 + Math.max(0, h.z || 0) * .7);
    v.cam.smooth = game.cam.smooth; if (snap || game.cam.snap || SPL.who[v.i] !== h) v.cam.snap = true; SPL.who[v.i] = h;
  }
}
/** the end of the world's step (worldStep) */
function SPL_step(dt) {
  if (!SPL.on) return;
  const pt = ED.L.portal; if (pt) pt.t = (pt.t || 0) + dt / Math.max(.05, game.timeScale);   // (its opening, in the player's own seconds: drawPortal counts them on one screen)
  SPL_cams();
}
game.hook('input', dt => {
  SPL_calm(); if (!SPL.on) return;
  for (let i = 0; i < SPL.n; i++) { SPL.quake[i] *= Math.exp(-dt * 9); const f = SPL.flash[i]; if (f && (f.t += dt / Math.max(.05, game.timeScale)) >= f.dur) SPL.flash[i] = null; }   // (they fade as the engine's do)
  const z = SPL_zoom(OPT.zoom || 1.25); if (Math.abs(game.zoom - z) > 1e-6) game.setZoom(z);   // (the player's zoom, however he set it)
});

/* ---------- drawing in a view ---------- */
/** is this the first view of the frame (on one screen, always): where a draw counts frames, it counts here */
function viewFirst(r) { return !r.viewport || !r.viewport.i; }
/** is this the first view of the frame that asks for o (on one screen, always): a body that only some views show leaves one
 *  point of its trail a frame */
function viewOnce(r, o) { if (!r.viewport) return true; if (o.SPL_frame === SPL.frame) return false; o.SPL_frame = SPL.frame; return true; }
/** the part of the screen being drawn: [x, y, w, h] */
function viewBox(r) { const v = r.viewport; return v ? [v.x, v.y, v.w, v.h] : [0, 0, r.W, r.H]; }
/** is the mouse over what is being drawn (a label of one view lies hidden under the next: no hover there) */
function viewOver(r) { const v = r.viewport, m = UI.mouse; return !v || (m.x >= v.x && m.x < v.x + v.w && m.y >= v.y && m.y < v.y + v.h); }
/** whose keys ask what is drawn (the loot's labels held up): its view's hero's (null: a bot's); on one screen undefined, anyone's */
function viewKeys(r) { return r.viewport ? heroKeys(SPL_heroAt(r.viewport.i)) : undefined; }
/** the renderer, its picture the view's own, for what it places against the picture's edges (r.marker) */
function viewR(r) {
  const v = r.viewport; if (!v) return r;
  return Object.create(r, { W: { value: v.w }, H: { value: v.h }, w: { value: (x, y, z) => { const q = r.w(x, y, z); return [q[0] - v.x, q[1] - v.y]; } },
    overlay: { value: fn => r.overlay(g => { g.save(); g.translate(v.x, v.y); try { fn(g); } finally { g.restore(); px.reset(g); } }) } });
}
/** fn(g) over the whole screen, once every view is drawn (a tooltip does not end at a view's edge) */
function SPL_late(r, fn) { if (r.viewport) SPL.late.push(fn); else r.overlay(fn); }
/** what stands outside the view is not drawn (the engine's own test is the whole screen's), nor the map's walls out of it */
{ const all = game.r.visible, queue = game.r.queue;
  game.r.visible = function (x, y, z = 0, mx = 60, up = 30, down = 90) {
    const v = this.viewport; if (!v) return all.call(this, x, y, z, mx, up, down);
    const q = this.w(x, y, z); return q[0] > v.x - mx && q[0] < v.x + v.w + mx && q[1] > v.y - up && q[1] < v.y + v.h + down;
  };
  game.r.queue = function (x, y, z, fn, o) {   // (a wall of the map: an occluder with its top and nothing else. The town's houses and the worm say no top)
    if (this.viewport && o && o.occluder && o.top !== undefined && !o.box && !o.bias && !this.visible(x, y, z, 50, 40, 110)) return;
    queue.call(this, x, y, z, fn, o);
  };
}
/** the canvas's light is worked out for the view's own part of the picture (the engine works out the whole of it, once a view) */
{ const all = L.render;
  L.render = function (r) {
    const v = r.viewport; if (!v) return all.call(this, r);
    const V = game.viewports, g = r.ctx, part = Object.create(r, { bw: { value: Math.max(...V.map(q => q.w)) }, bh: { value: Math.max(...V.map(q => q.h)) }, ix: { value: r.ix + v.x }, iy: { value: r.iy + v.y } });   // (one size for every view: its buffers are kept)
    g.save(); g.translate(v.x, v.y); try { all.call(this, part); } finally { g.restore(); }
  };
}
/** a view's draw begins (worldDraw): the frame's randomness is its own from the first view on, and the view shakes */
function SPL_begin(r) {
  const v = r.viewport, q = SPL.quake[v.i], t = game.real;
  if (viewFirst(r)) { SPL.frame++; SPL.late.length = PTY.plates.length = 0; if (!SPL.rand) { SPL.rand = Math.random; Math.random = SPL.loose; } }
  if (q > .05) { r.ix += Math.round((Math.sin(t * 83) + Math.sin(t * 57.3)) * .5 * q); r.iy += Math.round((Math.sin(t * 71) + Math.sin(t * 49.7)) * .5 * q); }   // (as the engine shakes one screen)
}
/** the frame is drawn: the world's randomness again (and before any step, had a draw failed) */
function SPL_calm() { if (SPL.rand) { Math.random = SPL.rand; SPL.rand = null; } }
/** a view's draw ends: its flash, over its HUD */
function SPL_end(r) {
  const v = r.viewport, f = SPL.flash[v.i]; if (f) r.overlay(g => px.blend(g, (1 - f.t / f.dur) * f.k, 'normal', () => px.rect(g, v.x, v.y, v.w, v.h, f.color)));
}

/* ---------- shakes and flashes: each view's own ---------- */
/** how near what happens now is to h: 1 beside him, 0 out of his sight, 1 for what is the level's own */
function SPL_near(h) { const u = SPL.at; return !u || typeof u.x !== 'number' ? 1 : clamp(1.4 - Math.hypot(u.x - h.x, u.y - h.y) / 200, 0, 1); }
{ const shake0 = game.shake, flash0 = game.flash.bind(game);   // (shake0: 01-tune.js's, which scales it)
  game.shake = n => {
    if (!SPL.on) return shake0(n); if (game.reduceMotion) return;
    for (let i = 0; i < SPL.n; i++) SPL.quake[i] = Math.min(10, SPL.quake[i] + n * TUNE.shake * clamp(game.settings.shake, 0, 1) * SPL_near(SPL_heroAt(i)));
  };
  game.flash = (color = '#ffffff', dur = .12, k = 1) => {
    if (!SPL.on) return flash0(color, dur, k);
    for (let i = 0; i < SPL.n; i++) { const u = k * clamp(game.settings.flashes, 0, 1) * SPL_near(SPL_heroAt(i)); if (u > .02) SPL.flash[i] = { color, t: 0, dur: game.reduceMotion ? dur * .4 : dur, k: u }; }
  };
}
/** whose hands feel a shake (97-rumble.js): everyone's on one screen; in a split, theirs who are near it */
function SPL_shaken() { return SPL.on ? ED.heroes.filter(h => SPL_near(h) > .25).map(heroKeys).filter(Boolean) : playerKeys(); }

/* ---------- player 1's mouse ---------- */
/** where h's camera is, as r.ix and r.iy say it on one screen: a world point's place on the picture less this is its place on
 *  the screen. Null while the mouse is over another's view */
function SPL_camera(h) {
  if (!SPL.on) return [game.r.ix, game.r.iy];
  const v = game.viewports[SPL_viewOf(h)], m = UI.mouse; return m.x >= v.x && m.x < v.x + v.w && m.y >= v.y && m.y < v.y + v.h ? SPL_offset(v) : null;
}
const SPL_offset = v => [Math.floor(v.cam.x - v.x), Math.floor(v.cam.y - v.y)];
/** the ground under h's mouse, through his own view's camera, wherever on the screen it points (over another's view he aims
 *  that way). Null where there is none */
function SPL_mouseGround(h) {
  const m = heroKeys(h).mouse, v = game.viewports[SPL_viewOf(h)]; if (!m.active || !v || v.cam.x === undefined) return null;
  const p = UI_hud(m.cx, m.cy), o = SPL_offset(v); return game.view.toGround(p[0] + o[0], p[1] + o[1]);
}
/** does any view show unit m (with room round it: isVisible, 30-monsters-core.js) */
function SPL_sees(m) { const s = game.view.p(m.x, m.y, 0); return game.viewports.some(v => { const x = s[0] - v.cam.x, y = s[1] - v.cam.y; return x > -80 && x < v.w + 80 && y > -60 && y < v.h + 140; }); }

/* ---------- a view's HUD ---------- */
/** draw inside the view's frame: HUD_in (60-ui-core.js), whose HUD_out ends it */
function SPL_in(g, r) {
  const { x, y, w, h } = SPL_size(r.viewport); g.save(); g.translate(x, y); UI.hotO = [x, y];
  return Object.create(r, { W: { value: w }, H: { value: h }, w: { value: (a, b, z) => { const q = r.w(a, b, z); return [q[0] - x, q[1] - y]; } } });
}
/** the HUD of the view's hero: whole, in the sections one screen has, or where the view is too small for it his plate in its
 *  corner (his prompt then over his head: 86-party.js). Player 1's also has his own quick lines */
function SPL_drawHUD(r) {
  const S = SPL_size(r.viewport), h = SPL_heroAt(S.i);
  r.overlay(g => {
    UI.hudPass = SPL.inView = true; const f = HUD_in(g, r);
    try {
      const c = Object.assign(HUD_of(f, h, HUD_narrow(r)), { view: S, dy: SPL_down(S), clear: SPL_clear(S) });
      if (SPL_underCard(S.x + 5, S.y + c.dy + 4, SPL.nameW, 22 + 2 * UI_up())) c.leftW = SPL.nameW;   // (the card names the depth and the place itself)
      else { if (c.dy) { g.save(); g.translate(0, c.dy); UI.hotO[1] += c.dy; } HUD_place(g, f, h, c); if (c.dy) { g.restore(); px.reset(g); UI.hotO[1] -= c.dy; } SPL.nameW = c.leftW; }
      if (S.hud) { HUD_vitals(g, f, h, c); HUD_buffs(g, f, h, c); } else { const hh = PTY_plateH(), y = f.H - hh - 4; if (!SPL_underCard(S.x + 4, S.y + y, PTY_right() - 4, hh)) { PTY_plate(g, 4, y, hh, h); PTY.plates.push({ h, x: S.x + 4, y: S.y + y, hh, over: false }); } UI.barTop = y; UI.overBar = c.over = y - 12; UI.promptShown = false; c.byy = 26 + UI_up(); }
      HUD_world(g, f, h, c); SPL_friends(g, f, h, S); if (S.hud) HUD_prompt(g, f, h, c);
      if (!heroSeat(h) && !UI.modal) NT_drawQuick(g, c.clear ? Math.round((c.clear[0] + c.clear[1]) / 2) : c.cx, f.H);
      HUD_card(g, f, h, c);
    } finally { HUD_out(g); UI.hudPass = SPL.inView = false; }
  });
}
/** how far down view S's place names stand: under the touch buttons, where those reach over them (a phone upright, its grid's
 *  top right view) */
function SPL_down(S) { return UI.frame.barL < S.x + (PTY.vs ? 24 : 110) ? HUD_under() : 0; }
/** an arrow at the edge of h's view (S, f its frame) to each friend it doesn't show, in his colour, his name by it, clear of the
 *  HUD's rows at either end, of the minimap and, in the Proving Grounds, of what is everyone's between the views' tops */
function SPL_friends(g, f, h, S) {
  const top = 30, foot = S.hud ? 66 : 38; if ((heroKeys(h) || PTY_NONE).down('map')) return;   // (his large map shows them)
  const F = UI.frame, T = ED.mode === 'proving' && S.y <= F.t ? SPL_feed(game.W - F.l - F.r) : null, under = x => Math.max(S.map && x > f.W - 90 ? 66 + HUD_under() : 0, T && Math.abs(S.x - F.l + x - T.x) < T.w / 2 ? T.y + 6 : 0); const put = [];   // (put: where the arrows before stand: one that would cover another goes under it)
  for (const q of ED.heroes) {
    const [x, y] = f.w(q.x, q.y, (q.z || 0) + 12); if (q === h || (x > 0 && x < f.W && y > 0 && y < f.H)) continue;
    const cx = f.W / 2, cy = (top + f.H - foot) / 2, dx = x - cx, dy = y - cy, k = Math.min((cx - 9) / Math.abs(dx || 1e-3), (f.H - foot - top) / 2 / Math.abs(dy || 1e-3)), K = SPL_clear(S), ax = K && cy + dy * k > UI.frame.actT - S.y - 12 ? clamp(cx + dx * k, K[0] + 9, K[1] - 9) : cx + dx * k, ay = put.reduce((y, p) => Math.abs(ax - p[0]) < 24 && Math.abs(y - p[1]) < 9 ? p[1] + 10 : y, Math.max(cy + dy * k, under(ax))), a = Math.atan2(dy, dx), c = q.dead ? '#ff6a5a' : seatColor(q), o = UI_tf({ align: 'center', outline: '#0c0818' });
    put.push([ax, ay]); const tri = (s, col) => px.poly(g, [[ax + Math.cos(a) * 6 * s, ay + Math.sin(a) * 6 * s], [ax + Math.cos(a + 2.4) * 5 * s, ay + Math.sin(a + 2.4) * 5 * s], [ax + Math.cos(a - 2.4) * 5 * s, ay + Math.sin(a - 2.4) * 5 * s]], col);
    tri(1.35, '#0c0818'); tri(1, c); UI_say(g, seatName(q), clamp(ax - Math.cos(a) * 12, 8, f.W - 8), ay - Math.sin(a) * 12 - 3 - UI_nm(seatName(q), o), c, o);
  }
}
/** the level card for a view (o: its HUD_of, o.view SPL_size's), its rules naming its player's keys (o.I: none a bot's): its
 *  rows are laid out for the view it stands in, and kept. low: the view is too low for the one screen's large name over its
 *  rows. top: right under the touch buttons where no minimap stands between, so it ends above those of the skills (and under
 *  the place's names, where they reach into its middle) */
function SPL_card(card, o) {
  const S = o.view, V = card.views || (card.views = []), c = V[S.i] || (V[S.i] = Object.assign({}, card)), under = S.map || !HUD_under() ? 0 : HUD_under() + 14 + UI_up(); c.low = S.h < 200; c.I = o.I || undefined;
  c.top = under && o.dy && 5 + o.leftW + 4 > o.cx - E.font.width(card.sub || '') / 2 ? under + 22 + 2 * UI_up() : under; return c;
}
/** does the level card stand once over every view: where a view has not the rows its rules need, being low, or with taller
 *  letters narrow or shared with the touch buttons (its {key:} tags then name player 1's keys) */
const SPL_cardOver = () => SPL.on && (E.lang.big || !!TOUCH.el) && game.viewports.some(v => { const S = SPL_size(v); return S.h < 200 || (E.lang.big && (S.w < 240 || !!SPL_clear(S))); });
/** is it up now (its spare corner's plates wait under it) */
const SPL_cardUp = () => SPL_cardOver() && !!UI.card && UI.cardT > 0 && !UI.modal && !UI.hideHud;
/** the box of the card that stands once over every view, this one or versus', on the screen [x0, y0, x1, y1] (last frame's),
 *  or null: a view's words that it would stand over wait until it has gone (UI_say) */
function SPL_once() { const b = UI.cardBox, F = UI.frame; return b && (PTY.vs ? UI.card && UI.cardT > 0 && !UI.modal : SPL_cardUp()) ? [F.l + b.x0, F.t + b.y0, F.l + b.x1, F.t + b.y1] : null; }
/** would the level card once over them cover part of this box of the screen: a low view's plate, its place's names (the card
 *  says them itself), which wait whole */
function SPL_underCard(x, y, w, h) { const b = !PTY.vs && SPL_once(); return !!b && x < b[2] && x + w > b[0] && y < b[3] && y + h > b[1]; }
/** versus' card once over every view (VS_over): no higher than top, its rows ending above foot */
function SPL_cardOnce(g, f, top, foot) {
  const over = UI.overBar, c = UI.card.once || (UI.card.once = Object.assign({}, UI.card)); c.top = top; UI.overBar = foot;
  try { drawLevelCard(g, f.W, f.H, Math.round(f.W / 2), c); } finally { UI.overBar = over; }
}
/** the minimap's image at one size and turn (key): a view's, one held large, the spare corner's, a few kept */
function SPL_map(L0, key) {
  const M = L0.SPL_maps || (L0.SPL_maps = new Map()); let c = M.get(key); if (!c) { if (M.size > 5) M.delete(M.keys().next().value); M.set(key, c = {}); }
  return c;
}

/* ---------- once over every view ---------- */
/** the column in the middle of the screen where views stand side by side, for what is everyone's: { x its middle, w, y }, under
 *  the maps and the names at the views' tops (in versus no place is named there, only whose view it is, and a tenth wave's
 *  boss has his bar). Null for a stack: the one screen's own places, the top view's */
function SPL_top(W) {
  if (SPL.layout === 'rows') return null; const beside = HUD_under() ? 2 * (UI.frame.barL - 4 - W / 2) : Infinity, fits = beside >= 200;   // (beside: the width that keeps clear of the touch buttons at the top; too little, it goes under them)
  const B = ED.boss, y = SPL_size(game.viewports[0]).map ? 62 : PTY.vs ? 15 + UI_up() + (B && B.alive && !B.dormant ? 14 : 0) : 42;
  const under = !PTY.vs && game.viewports.some(v => v.y <= 0 && SPL_down(SPL_size(v))) ? HUD_under() + 27 + 2 * UI_up() : 0;   // (a view's names pushed down by the touch buttons: what is everyone's starts under them)
  return { x: Math.round(W / 2), w: clamp(Math.min(W - 80, fits ? beside : 360), 110, 360), y: Math.max(under, y + (fits ? 0 : HUD_under())) };
}
/** the notices' place in it: under the wave's line in the Proving Grounds, and versus' clock and scores */
function SPL_feed(W) { const T = SPL_top(W); if (T) T.y += (ED.mode === 'proving' ? UI_lh(11) : 0) + (PTY.vs ? 11 + UI_up() + (UI.vsDown || 0) : 0); return T; }
/** each scene's hud(r) (99-start.js): what is everyone's, over the views */
function SPL_hud(r) {
  SPL_spare(r); if (!UI.hideHud) BOS_drawCard(r);
  if (ED.mode === 'proving') { const T = SPL_top(r.W); PROVE_line(r, T ? T.y : 4); VS_over(r); }
  for (const fn of SPL.late) r.overlay(fn);
  if (SPL_cardUp() && !PTY.vs) HUD_pass(r, null, (g, f) => { const T = SPL_top(f.W); SPL_cardOnce(g, f, T ? SPL_feed(f.W).y + 14 + UI_up() : 44 + 2 * UI_up(), f.H - 40); });
  worldOver(r); r.overlay(SPL_calm);
}
/** three views in a grid leave a corner: the place's map, everyone on it, and a plate for each */
function SPL_spare(r) {
  if (SPL.n !== 3 || SPL.layout !== 'grid') return;
  const [, a, b] = game.viewports, L0 = ED.L, S = standing(), at = S.length ? S : ED.heroes, mid = { x: at.reduce((s, h) => s + h.x, 0) / at.length, y: at.reduce((s, h) => s + h.y, 0) / at.length };
  const [, , ir, ib] = SPL_inset({ x: a.x, y: b.y, w: a.w, h: b.h }), W = a.w - ir, H = b.h - ib;   // (clear of the phone's edges, and of the touch buttons at its foot)
  r.overlay(g => {
    UI.hudPass = true; g.save(); g.translate(a.x, b.y); UI.hotO = [a.x, b.y];
    try {
      const hh = PTY_plateH(), side = W >= 2 * PTY_plateW, bare = UI.hideHud || (SPL_cardUp() && !PTY.vs), x = side && !bare ? PTY_plateW + 8 : 0, foot = side || bare ? 0 : SPL.n * (hh + 4);   // (the map beside the plates, or over them)
      px.rect(g, 0, 0, a.w, b.h, '#08060e'); drawMinimap(g, r, L0, null, mid, [x, 0, W - x, H - foot]); if (bare) return;
      ED.heroes.forEach((h, k) => { const y = H - (SPL.n - k) * (hh + 4); PTY_plate(g, 4, y, hh, h); PTY.plates.push({ h, x: a.x + 4, y: b.y + y, hh, over: false }); });
    } finally { HUD_out(g); UI.hudPass = false; }
  });
}
