/* =============================================================================
 * THE GALLERY, MOVES: EMBERDEEP'S OWN. The first item runs through the executions as before. Then each finish
 * has its own address (#gallery/moves/finish-wall, finish-tusks, ...), on the body and in the place it needs.
 * We set the stage once, across the screen in the chosen view. After that the pair, the blow, what it sends
 * flying and what answers it are the game's. Picking another item lets both bodies go, even in the midst of it.
 * The fifth field of a move is its part here, absent on the old reel. Words in 92-gallery.lines.json.
 * ============================================================================= */
const GAL_FOE = { fell: 'brute', tread: 'slime', flip: 'crawler', swat: 'bat', punt: 'bloater', blind: 'eye', haul: 'burrower', snuff: 'wisp', scruff: 'wolf', under: 'wolf', tusks: 'boar', silent: 'warden' };
for (const F of Object.values(REG.finishers)) if (!F.boss && F.id !== 'silent') GAL_MOVES.push(GAL_move('finish_' + F.id, F.kind || 'finish', null, { F }));
/** No other hero stands in. The blade, shoulder throw and whirl have a further test in their fits (EXE_by).
 *  Outside a pose the blade is back in his hand. Even with the clips' stand-in on stage it is his own hand that counts. */
function GAL_can(play) {
  if (!play) return true;
  if (MOV.off) return false;
  const F = play.F, h = GAL.own || GAL.hero; if (!F) return true;
  return (!F.who || F.who.includes(h.character)) && !(F.not && F.not.includes(h.character)) &&
    (!['pierce', 'over', 'cut'].includes(F.id) || h.rig instanceof E.Humanoid || (F.id === 'cut' && h.character === 'dan'));
}
// The floor time or the grip may even be zero in a player's game. Borrow only the movement rules for
// this take, never the settings of the screen or of the clock. No write to storage, no wait between the two.
const GAL_TIMES = ['floorTime', 'exeLife', 'foeCarry', 'foeGrip', 'foeThrow', 'holdTime', 'rideGrip', 'ridePace', 'bossLast', 'bossSpent', 'bossDown', 'bossStabs', 'bossFall', 'clingTime', 'gravity'];
function GAL_rules(fn) {
  if (MOV.off) return fn();
  const speed = DIFF.foeSpeed; let keep;
  for (const id of GAL_TIMES) if (TUNE[id] !== TUNE_DEFAULT[id]) { if (!keep) keep = {}; keep[id] = TUNE[id]; TUNE[id] = TUNE_DEFAULT[id]; }
  DIFF.foeSpeed = DIFF_DEFAULT.foeSpeed;
  try { return fn(); } finally { DIFF.foeSpeed = speed; if (keep) Object.assign(TUNE, keep); }
}
// Even those called up from the floor give him no loot or experience. Nothing should interrupt a take.
BUS.on('spawn', ({ m }) => { if (GAL.play) { m.noLoot = true; m.xp = 0; } }, 'global');
/** Fresh take: no carry into the next one of a grip, a sheathed blade, the last death's slow motion or a roll in flight. */
function GAL_clear() {
  const h = GAL.hero; if (!h) return;
  MOV_sheathe(h, GAL, false);
  if (GAL.play) {
    endAction(h);
    if (GAL.mon && GAL.mon.falling) REG.mechanics.chasm.update(ED.L, 1);   // finish a fall still drawn under the floor
    for (const p of HLD.pairs) if (p.h === h) HLD_ends(p, 'gone' /* not words */);
    h.dodgeT = h.dodgeQ = h.hurtT = h.vz = 0; h.slotQ = h.exeCur = h.HND_u = h.drift = null; h.dodges = h.maxDodge;
    slowMoReset(GAL.slow ? .3 : 1);
  }
  GAL.play = null;
}
/** A mark a little to the right or left of the middle and a little behind or before it. */
const GAL_at = (S, k, j = 0) => ({ x: S.c.x + S.sr[0] * k - S.sr[1] * j, y: S.c.y + S.sr[1] * k + S.sr[0] * j });
/** His partner. No mind of its own but a special it has already begun. */
function GAL_foe(S, kind, k, j, own) {
  const q = GAL_at(S, k, j), m = spawnMonster(kind, q.x, q.y, { instant: true, level: 3 });
  m.noLoot = true; m.cool = 99; m.facing = S.face + Math.PI;
  if (!own) m.arch = Object.assign(Object.create(m.arch), { ai(o, dt) { if (o.sp && o.sp.update(dt)) return; o.sp = o.rigState = null; o.vx *= .8; o.vy *= .8; } });
  return m;
}
/** One wall or a trench behind the mark. The face the boots meet is the one the map knows. */
function GAL_bank(S, pit, at) {
  const L0 = ED.L, cells = [], [c, s] = S.sr; L0.GAL_set = true;
  for (let cy = 1; cy < L0.h - 1; cy++) for (let cx = 1; cx < L0.w - 1; cx++) {
    const dx = (cx + .5) * T16 - S.c.x, dy = (cy + .5) * T16 - S.c.y, k = c * dx + s * dy, j = c * dy - s * dx;
    if (k >= at && k < at + (pit ? 58 : 17) && Math.abs(j) <= (pit ? 64 : 29)) cells.push(pit ? { cx, cy, tag: 'pit' } : { cx, cy, wall: 1 });
  }
  changeFloor(L0, cells, { force: true });
}
/** A kneeling foe waits until it is taken, just as in the depths. */
function GAL_reels(m) { m.hp = m.maxHp * .18; m.reelT = game.time + 99; return m; }
function GAL_finish(h, S, play) {
  const silent = S.k === 'silent', hurl = S.k === 'hurl', on = (kind, k, j) => GAL_foe(S, kind, k, j, false);
  const list = play || silent || hurl || MOV.off ? null : GAL_MOVES.filter(p => p[4] && p[4].F && p[2] === 'finish' && GAL_can(p[4]));
  const id = GAL.how = play ? play.F.id : silent ? 'silent' : list ? list[(GAL.fin = (GAL.fin || 0) % list.length + 1) - 1][4].F.id : null;
  const sent = hurl || ['boot', 'works', 'edge', 'swat', 'scruff', 'punt'].includes(id), k = hurl ? -20 : sent ? -9 : silent ? -3 : id === 'wall' ? 2 : 10;
  if (id === 'wall') {
    // E.pairFor needs the whole face behind it. Take the grid axis across the screen and into the picture.
    const [x, y] = S.sr, east = Math.abs(x) > Math.abs(y) + .001;
    S.sr = east ? [Math.sign(x), 0] : [0, Math.sign(y)]; if (game.view.p(...S.sr, 0)[1] > .001) S.sr = S.sr.map(v => -v);
    S.c = { x: ED.L.w * 8 - (east ? 0 : 8), y: ED.L.h * 8 - (east ? 8 : 0) };
    S.face = h.facing = h.aim = Math.atan2(S.sr[1], S.sr[0]);
  }
  const m = GAL.mon = GAL_foe(S, GAL_FOE[id] || (hurl ? 'husk' : 'skeleton'), k, 0, id === 'silent');
  Object.assign(h, GAL_at(S, k - (silent ? 19 : hurl ? 26 : sent ? 28 : 34)));
  if (silent || id === 'back') m.facing = S.face;
  if (id === 'silent') { m.ai.wd.wait = 99; m.ai.wd.sweep = m.facing; }
  else if (silent) {
    const L0 = ED.L, sleep = id === 'sleeper', P0 = RST_pack(L0, [m], 'beds' /* not words */, m.x, m.y, { near: true }); L0.GAL_set = true;
    RST_put(P0, m, sleep ? 'sleeps' : 'drinks', m.x, m.y, m.facing);
    if (sleep) RST_mat(L0, RNG(1), m.x, m.y, m.facing + Math.PI / 2);
    else RST_prop(L0, 'rst:log', m.x, m.y, m.facing);
  } else if (id === 'pin') foeFloor(m, { lie: 'back', by: h });
  else if (id === 'shatter') m.st.freeze = { t: 9, p: 0 };
  else GAL_reels(m);
  if (id === 'heads') GAL_reels(on('husk', k - 13, -13));
  if (id === 'wall' || id === 'edge') GAL_bank(S, id === 'edge', k + (id === 'edge' ? 24 : 15));
  if (id === 'edge') { ED.L.rec.only = []; ED.L.mechs.push('chasm'); S.wait = 1.65; }
  if (id === 'works') { const q = GAL_at(S, k + 52); addThing(ED.L, makeKeg(q.x, q.y)); }
  if (hurl || ['boot', 'swat', 'scruff', 'punt'].includes(id)) for (const [a, b] of [[38, 0], [50, 9], [54, -8]]) on('husk', a, b);
  if (id === 'cut' || id === 'struck' || id === 'fell') on('husk', k + 16, -13);
  S.zoom = sent || id === 'wall' || id === 'heads' ? 2 : 2.5;
}
/** Cast and place the pair. The old single-body entries still have their own block and low wall. */
function GAL_stage(h, S, play) {
  const k = S.k;
  if (!play && !['finish', 'silent', 'hurl', 'hug', 'ride'].includes(k)) return false;
  GAL.play = S; game.cam.snap = true; S.face = h.facing = h.aim = Math.atan2(S.sr[1], S.sr[0]); S.zoom = 2; S.wait = 1.2;
  h.EXE_last = null; ED.L.EXE_seen = new Set();
  if (k === 'hug' || k === 'ride') {
    const rides = k === 'ride', m = GAL.mon = GAL_foe(S, 'brute', rides ? -28 : 12); GAL.held = !GAL.held;
    Object.assign(h, GAL_at(S, rides ? -52 : -26));
    if (rides) { m.facing = S.face; m.hp = m.maxHp *= 9; HLD_dazed(m, 99); for (const [a, b] of [[30, 16], [40, 2], [44, 24], [52, -12]]) GAL_foe(S, 'skeleton', a, b); }
  } else GAL_finish(h, S, play);
  return true;
}
/** Use the actual chooser. A forced id can still be refused for want of room, a body or a weapon. */
function GAL_strike(h, m, k) {
  GAL.fired = 1; EXE.force = GAL.how; try { exeStart(h, m, k); } finally { EXE.force = null; }
}
function GAL_play(h, I, dt) {
  const S = GAL.play, k = S.k, m = GAL.mon, t = GAL.t, p = h.act && h.act.pair;
  if (k === 'finish' || k === 'hurl') EXE_reels();
  if ((k === 'finish' || k === 'silent') && !GAL.fired && t > .7 && m.alive) GAL_strike(h, m, k);
  if (k === 'hurl') { const q = GAL_at(S, 44); I.aimAt = [q.x, q.y]; I._d.interact = t > .7 && t < 2.1; if (!GAL.fired && t > .7 && m.alive) { GAL.fired = 1; THR_grab(h, m); } }
  if (k === 'hug') {
    if (!GAL.fired && t > .6) { GAL.fired = 1; m.sp = HLD_reach(m, 'hug'); }
    if (GAL.fired === 1 && t > 1.36) { GAL.fired = 2; HLD_takes(h, m, 'hug'); }
    if (p && p.shut && GAL.held && !(Math.floor(t * 60) % 9)) I._p.s0 = true;
  }
  if (k === 'ride') {
    if (!GAL.fired && t > .7) { GAL.fired = 1; HLD_ride(h, m); }
    if (p && p.kind === 'ride') {
      const q = p.t < 5.2 ? HLD_botRides(p, dt) : null;
      if (q) { const a = angTo(m, GAL_at(S, -30)); I.worldMove = p.fist || ED.foes.some(o => o !== m && o.alive && Math.hypot(o.x - S.c.x, o.y - S.c.y) < 70) ? q.move : [Math.cos(a), Math.sin(a)]; if (q.attack) I._p.s0 = true; }
      else if (p.t >= 5.2 && !p.off) HLD_leaps(p);
    }
  }
  if (!h.act && GAL.fired && t > (k === 'hug' ? 1.4 : .8)) { if (GAL.doneT === null) GAL.doneT = t; if (t - GAL.doneT > S.wait) galReset(); }
}
function GAL_zoom(S) {
  const room = game.H - 84 - (TOUCH.el ? UI_finger() * (GAL.rows || 1) : 0), height = Math.abs(E.charView(game.view).bz) / game.view.zoom;
  return Math.min(S.zoom, Math.max(.75, room / ((S.high || 48) * height)), game.W / ((S.wide || 124) * game.view.scale / game.view.zoom));
}
function GAL_look(h, m, S) {
  const riding = S.k === 'ride', sent = m && m.act && m.act.name === 'hurled';
  return riding || sent ? [lerp(h.x, m.x, .48), lerp(h.y, m.y, .48), (riding ? 22 : 16) * MOV_tall(game.view)] : [S.c.x, S.c.y, 16 * MOV_tall(game.view)];
}
