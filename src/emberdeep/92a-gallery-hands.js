/* =============================================================================
 * THE GALLERY, MOVES: EMBERDEEP'S OWN. The first item runs through the executions as before. Then each finish
 * has its own address (#gallery/moves/finish-wall, finish-tusks, ...), on the body and in the place it needs.
 * We set the stage once, across the screen in the chosen view. After that the pair, the blow, what it sends
 * flying and what answers it are the game's. Picking another item lets both bodies go, even in the midst of it.
 * The fifth field of a move is its part here, absent on the old reel. Words in 92-gallery.lines.json.
 * ============================================================================= */
const GAL_FOE = { fell: 'brute', tread: 'slime', flip: 'crawler', swat: 'bat', punt: 'bloater', blind: 'eye', haul: 'burrower', snuff: 'wisp', scruff: 'wolf', under: 'wolf', tusks: 'boar', silent: 'warden' };
for (const k of ['jaws', 'clings', 'bitten', 'tongue', 'last_ride', 'buck']) GAL_MOVES.push(GAL_move(k, k, null, {}));
const GAL_rides = k => k === 'ride' || k === 'last_ride' || k === 'buck';
const GAL_long = k => GAL_rides(k) || k === 'giant';
// One last blow from each place the rider can reach. The four composed giants share a leap but
// nothing else about their ends: armour, souls, boils and arms come away in the course of the ride.
for (const body of ['cinderking', 'broodmother', 'wyrm', 'boneking', 'colossus', 'fleshtitan', 'reaver']) {
  for (const from of ['finish', 'ride', 'down']) GAL_MOVES.push(GAL_move(from + '_' + body, 'giant', null, { body, from }));
}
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
  const speed = DIFF.foeSpeed, h = GAL.hero, before = h.onBeforeHit, god = DEV.god, still = DEV.freezeFoes; let keep;
  for (const id of GAL_TIMES) if (TUNE[id] !== TUNE_DEFAULT[id]) { if (!keep) keep = {}; keep[id] = TUNE[id]; TUNE[id] = TUNE_DEFAULT[id]; }
  DIFF.foeSpeed = DIFF_DEFAULT.foeSpeed; DEV.freezeFoes = false;
  // The one blow the hero must take lands even in a veteran's best kit. Here it can cost only one.
  if (GAL.play && GAL.play.hold) { DEV.god = false; h.onBeforeHit = () => 1; }
  try { return fn(); } finally { h.onBeforeHit = before; DEV.god = god; DEV.freezeFoes = still; DIFF.foeSpeed = speed; if (keep) Object.assign(TUNE, keep); }
}
// Even those called up from the floor give him no loot or experience. Nothing should interrupt a take.
BUS.on('spawn', ({ m }) => { if (GAL.play) { m.noLoot = true; m.xp = 0; } }, 'global');
/** Fresh take: no carry into the next one of a grip, a sheathed blade, the last death's slow motion or a roll in flight. */
function GAL_clear() {
  const h = GAL.hero; if (!h) return;
  MOV_sheathe(h, GAL, false);
  if (GAL.play) {
    if (GAL.play.bounds) game.cam.bounds = GAL.play.bounds;
    endAction(h);
    if (GAL.mon && GAL.mon.falling) REG.mechanics.chasm.update(ED.L, 1);   // finish a fall still drawn under the floor
    for (const p of HLD.pairs) if (p.h === h) HLD_ends(p, 'gone' /* not words */);
    h.dodgeT = h.dodgeQ = h.hurtT = h.hitT = h.flash = h.vz = 0; h.slotQ = h.exeCur = h.HND_u = h.drift = null; h.dodges = h.maxDodge;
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
  if (id === 'heads') GAL_reels(on('husk', k - 21));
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
  if (k === 'giant') GAL_giant(h, S, play);
  else if (['hug', 'jaws', 'clings', 'bitten', 'tongue'].includes(k) && !MOV.off) GAL_hold(h, S);
  else if (GAL_rides(k) || k === 'hug') {
    const rides = GAL_rides(k), m = GAL.mon = GAL_foe(S, 'brute', rides ? -28 : 12);
    Object.assign(h, GAL_at(S, rides ? -52 : -26));
    if (rides) { m.facing = S.face; m.maxHp = 1e9; m.hp = k === 'last_ride' ? 1 : m.maxHp; HLD_dazed(m, 99); S.high = 70; for (const [a, b] of [[30, 16], [40, 2], [44, 24], [52, -12]]) GAL_foe(S, 'skeleton', a, b); }
  } else GAL_finish(h, S, play);
  GAL_lastFrame(h, S);
  GAL.last = k;
  return true;
}
/** Use the actual chooser. A forced id can still be refused for want of room, a body or a weapon. */
function GAL_strike(h, m, k) {
  GAL.fired = 1; EXE.force = GAL.how; try { exeStart(h, m, k); } finally { EXE.force = null; }
}
function GAL_play(h, I, dt) {
  const S = GAL.play, k = S.k, m = GAL.mon, t = GAL.t, p = h.act && h.act.pair;
  if (k === 'giant') GAL_climb(h, m, S, I, dt);
  if (k === 'finish' || k === 'hurl') EXE_reels();
  if ((k === 'finish' || k === 'silent') && !GAL.fired && t > .7 && m.alive) GAL_strike(h, m, k);
  if (k === 'hurl') { const q = GAL_at(S, 44); I.aimAt = [q.x, q.y]; I._d.interact = t > .7 && t < 2.1; if (!GAL.fired && t > .7 && m.alive) { GAL.fired = 1; THR_grab(h, m); } }
  if (S.hold && GAL_caught(h, m, S, I, dt)) return;
  if (k === 'hug' && MOV.off && t > 1.36) GAL.fired = 1;
  if (GAL_rides(k)) {
    if (!GAL.fired && t > .7) { GAL.fired = 1; HLD_ride(h, m); }
    if (p && p.kind === 'ride' && k === 'last_ride') { if (p.swings && !p.fist) I._d.s0 = true; }
    else if (p && p.kind === 'ride' && k === 'ride') {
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
  if (m && m.boss) {
    const v = game.view, tall = MOV_tall(v), head = (h.head || 26) * tall, y = MOV_drawZ(h, v);
    const crown = m.rig ? m.head * tall : Math.max(m.hz || 0, (m.z || 0) + 18), up = Math.max(y + head, crown);
    return [lerp(h.x, m.x, .48), lerp(h.y, m.y, .48), Math.max(up * .49, y * .72 + head * .16)];
  }
  const riding = GAL_rides(S.k), sent = m && m.act && m.act.name === 'hurled';
  if (S.hold) return [lerp(S.c.x, h.x, .48), lerp(S.c.y, h.y, .48), 17 * MOV_tall(game.view)];
  return riding || sent ? [lerp(h.x, m.x, .48), lerp(h.y, m.y, .48), (riding ? 22 : 16) * MOV_tall(game.view)] : [S.c.x, S.c.y, 16 * MOV_tall(game.view)];
}

/** Their entrance belongs to Bosses. Here start in the last phase, facing him or with a back exposed.
 *  Give a saved hero's strongest weapon room for all three stabs. The last blow is the same execution
 *  whether a blade, a fall or a flame cost a giant the rest of its life (BRD_takes, 35a-boss-rides.js). */
function GAL_giant(h, S, { body, from }) {
  const riding = from !== 'finish' && from !== 'jaws', a = riding ? -48 : 22, point = GAL_at(S, a), face = S.face + (riding ? 0 : Math.PI);
  const key = REG.bosses[body] ? body : 'gal:' + body, m = GAL.mon = spawnBoss(galBossId(key), point.x, point.y, { dormant: true, level: 3, noScars: true });
  const phase = m.bossDef.phases.length - 1;
  Object.assign(m, { noLoot: true, xp: 0, level: 0, patT: 99, introT: 0, bosWoke: true, woke: true, dormant: false, phase, bosPh: phase, untargetable: false, facing: face });
  m.BRD.had = phase; m.ai.aware = true; m.hp = m.maxHp = 1e9;
  if (m.bst) { m.bst.introDone = true; m.bst.intro = -1; }
  if (body === 'wyrm') { m.hz = riding ? 14 : 32; m.body.rig.reset(m.x, m.y, m.hz, m.facing, 'line'); }
  Object.assign(h, GAL_at(S, a - (riding ? 32 : 46))); S.giant = from;
  S.high = m.rig ? 107 : body === 'wyrm' ? 112 : riding ? 74 : 110; S.wide = 160; S.zoom = 1.55;
  const throne = ED.L.things.find(q => q.kind === 'throne');
  if (throne) {
    Object.assign(throne, GAL_at(S, riding ? -112 : 65, -24));
    // Let the blade leave his crown before the column burns through it. Only this copy owes that fire.
    const B = m.bossDef;
    m.bossDef = Object.assign(Object.create(B), { onDie() { m.bosOwnDeath = true; S.burn = B.onDie; } });
  }
  if (from === 'jaws') { m.pat = REG.patterns.wyrmjaws.start(m); return; }
  if (riding) BRD_spends(m);
  else { m.hp = 1; m.BRD.last = true; BRD_atLast(m); }
}
/** Up from the floor, through a lurch, or down the whole way. Lean with each fist. Release the attack
 *  between stabs: the coup from the saddle waits for the last lurch, the one on foot until both feet land. */
function GAL_climb(h, m, S, I, dt) {
  if (S.burn && (!h.act || h.act.x && h.act.x.rested)) { S.burn(m); S.burn = null; }
  if (GAL.t < .75 || !m.alive || GAL.fired > 1) return;
  const p = h.act && h.act.pair, end = () => { GAL_strike(h, m, 'finish'); GAL.fired = 2; };
  if (S.giant === 'finish') { end(); return; }
  if (!GAL.fired) { HLD_ride(h, m); GAL.fired = 1; return; }
  if (!p) return;
  if (p.kind === 'atop') { if (h.act.landed && (S.feet = (S.feet || 0) + dt) > .25) end(); return; }
  if (p.E0.phase !== 'on') return;
  if (p.fist) { const a = p.way + p.fist.side * Math.PI / 2; I.worldMove = [Math.cos(a), Math.sin(a)]; return; }
  if (S.giant === 'ride' && p.wounds && p.swings) { end(); return; }
  I._d.s0 = !p.wounds || S.giant === 'down';
}

/** The holds. The real wind-up, pounce or kick connects first, then the bodies have one another.
 *  In a hold that can end either way play the escape and the fall alternately. */
function GAL_hold(h, S) {
  const k = S.k, to = d => Object.assign(h, GAL_at(S, d)); S.hold = true; S.high = 64;
  GAL.held = GAL.last !== k || !GAL.held;
  if (k === 'jaws') { GAL_giant(h, S, { body: 'wyrm', from: 'jaws' }); return; }
  if (k === 'hug') { GAL.mon = GAL_foe(S, 'brute', 12); to(-26); return; }
  if (k === 'bitten') {
    const q = GAL_at(S, 18); to(1); S.lid = TRS_putChest(q.x, q.y, 'bites', S.face + Math.PI); return;
  }
  if (k === 'clings') {
    const m = GAL.mon = GAL_foe(S, 'crawler', -56, 0, true); to(-8); m.facing = S.face;
    Object.assign(m.ai, { aware: true, state: 'crouch', t: .65, ang: S.face, cling: true });
    FX.telegraph({ shape: 'line', x: m.x, y: m.y, ang: S.face, len: 56, w: 9, dur: .65, owner: m, color: HLD_COLOR[0] });
  } else {
    const m = GAL.mon = GAL_foe(S, 'mimic', 34, 0, true); to(-38);
    Object.assign(m.ai, { aware: true, state: 'lash', t: .8, way: m.facing });
    FX.telegraph({ shape: 'line', x: m.x, y: m.y, ang: m.facing, len: 92, w: 8, dur: .8, owner: m });
  }
}
/** While the winding blow has yet to land, hold the take. The struggling stick changes side on a beat,
 *  not on a frame: at three tenths speed every shove still counts once. */
function GAL_caught(h, m, S, I, dt) {
  const k = S.k, t = GAL.t, p = h.act && h.act.pair;
  if (k === 'bitten') {
    I.aimAt = [S.lid.x, S.lid.y];
    if (t > .65 && !GAL.fired) { GAL.fired = 1; TRS_boot(h, S.lid, S.lid.use); }
  } else if (k === 'clings' || k === 'tongue') {
    const clings = k === 'clings';
    if (!GAL.fired) h.inv = 0;
    if (clings || GAL.fired) { const d = clings ? 60 : -60; I.aimAt = [h.x + S.sr[0] * d, h.y + S.sr[1] * d]; }
    if (clings ? m.act && m.act.name === 'clings' && m.act.t > .82 : m.ai.got && m.ai.stuck > .23) {
      I._p.dodge = true; I.worldMove = clings ? S.sr : S.sr.map(v => -v); GAL.fired = 1;
    }
  } else {
    if (k === 'hug' && !S.wind && t > .52) { S.wind = true; m.sp = HLD_reach(m, 'hug'); }
    if (!p && !GAL.fired) h.inv = 0;
    if (p && p.kind === 'hold') {
      GAL.fired = 1;
      if (GAL.held && p.E0.phase === 'held') {
        const side = Math.floor((S.tug = (S.tug || 0) + dt) / .14) % 2 ? -1 : 1;
        I.worldMove = S.sr.map(v => side * v);
      }
    }
  }
  if (!GAL.fired && t > 3) galReset();
  return !GAL.fired || h.dodgeT > 0;
}

/** The stage is the space BETWEEN the two bands. In a steep view count the figure's own height, even on
 *  a mount whose back stands at the floor's scale. As the camera trails a leap and then its landing,
 *  cut off only the part of its lag that would take the crown or the heels across the bands. */
function GAL_lastFrame(h, S) {
  S.bounds = game.cam.bounds;
  game.cam.bounds = (v, H) => {
    const b = S.bounds(v, H), c = game.cam, m = GAL.mon; if (c.snap || c.y === undefined || !h.rigState) return b;
    const V = E.charView(v), R = h.rig, y = v.p(h.x, h.y, MOV_drawZ(h, v))[1], at = q => y + V.p(q[0] - R.x, q[1] - R.y, q[2] - R.z)[1];
    const high = Math.min(at(R.head()) - 14, at(R.hand('L')) - 7, at(R.hand('R')) - 7), low = Math.max(y + 6, m && m.alive ? v.p(m.x, m.y, m.z || 0)[1] + 4 : y);
    const top = high - (GAL.roof || 32), bottom = low + (GAL.foot || 42) - H, next = Math.min(top, Math.max(bottom, c.y));
    if ((next - c.y) * c.vy < 0) c.vy = 0;
    c.y = next; return b;
  };
}
