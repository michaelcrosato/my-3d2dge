/* =============================================================================
 * THE GALLERY, MOVES: EMBERDEEP'S OWN. The first item runs through the executions as before. Then each finish
 * has its own address (#gallery/moves/finish-wall, finish-tusks, ...), on the body and in the place it needs.
 * We set the stage once, across the screen in the chosen view. After that the pair, the blow, what it sends
 * flying and what answers it are the game's. Picking another item lets both bodies go, even in the midst of it.
 * The fifth field of a move is its part here, absent on the old reel. Words in 92-gallery.lines.json.
 * ============================================================================= */
const GAL_FOE = { fell: 'brute', tread: 'slime', flip: 'crawler', swat: 'bat', punt: 'bloater', blind: 'eye', haul: 'burrower', snuff: 'wisp', scruff: 'wolf', under: 'wolf', tusks: 'boar', silent: 'warden' };
for (const k of ['shoulder', 'lead']) GAL_MOVES.push(GAL_move(k, k, null, { escort: true }));
for (const k of ['raise_friend', 'take_hand']) GAL_MOVES.push(GAL_move(k, k, null, { friend: true }));
const GAL_TRIPS = ['cart', 'gust_ride', 'shield_ride'];
for (const k of ['jaws', 'clings', 'bitten', 'tongue', 'last_ride', 'buck', ...GAL_TRIPS]) GAL_MOVES.push(GAL_move(k, k, null, {}));
const GAL_rides = k => k === 'ride' || k === 'last_ride' || k === 'buck';
const GAL_long = k => GAL_rides(k) || k === 'giant' || GAL_TRIPS.includes(k);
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
  if (MOV.off || (play.escort && !HME_ok())) return false;
  const F = play.F, h = GAL.own || GAL.hero; if (!F) return true;
  return (!F.who || F.who.includes(h.character)) && !(F.not && F.not.includes(h.character)) &&
    (!['pierce', 'over', 'cut'].includes(F.id) || h.rig instanceof E.Humanoid || (F.id === 'cut' && h.character === 'dan'));
}
// The floor time or the grip may even be zero in a player's game. Borrow only the movement rules for
// this take, never the settings of the screen or of the clock. No write to storage, no wait between the two.
const GAL_TIMES = ['floorTime', 'exeLife', 'foeCarry', 'foeGrip', 'foeThrow', 'holdTime', 'rideGrip', 'ridePace', 'bossLast', 'bossSpent', 'bossDown', 'bossStabs', 'bossFall', 'clingTime', 'gravity', 'cartSpeed', 'boardFar', 'bossTempo', 'coopCrawl', 'coopRaise', 'coopPull'];
function GAL_rules(fn) {
  if (MOV.off) return fn();
  const speed = DIFF.foeSpeed, h = GAL.hero, before = h.onBeforeHit, push = notes.push, god = DEV.god, still = DEV.freezeFoes; let keep;
  for (const id of GAL_TIMES) if (TUNE[id] !== TUNE_DEFAULT[id]) { if (!keep) keep = {}; keep[id] = TUNE[id]; TUNE[id] = TUNE_DEFAULT[id]; }
  DIFF.foeSpeed = DIFF_DEFAULT.foeSpeed; DEV.freezeFoes = false;
  // The one blow the hero must take lands even in a veteran's best kit. Here it can cost only one.
  if (GAL.play) notes.push = () => notes.length;   // a party's notices belong to a party, never to the next take
  if (GAL.play && GAL.play.hold) { DEV.god = false; h.onBeforeHit = () => 1; }
  try { return fn(); } finally { notes.push = push; h.onBeforeHit = before; DEV.god = god; DEV.freezeFoes = still; DIFF.foeSpeed = speed; if (keep) Object.assign(TUNE, keep); }
}
// Even those called up from the floor give him no loot or experience. Nothing should interrupt a take.
BUS.on('spawn', ({ m }) => { if (GAL.play) { m.noLoot = true; m.xp = 0; } }, 'global');
/** Fresh take: no carry into the next one of a grip, a sheathed blade, the last death's slow motion or a roll in flight. */
function GAL_clear() {
  const h = GAL.hero; if (!h) return;
  MOV_sheathe(h, GAL, false);
  if (GAL.play) {
    if (GAL.play.bounds) game.cam.bounds = GAL.play.bounds;
    if (GAL.play.friend) endAction(GAL.play.friend);
    endAction(h); h.lies = null; h.AIL = null; h.HND_key = h.HND_did = h.FRD_retry = null;
    if (GAL.mon && GAL.mon.falling) REG.mechanics.chasm.update(ED.L, 1);   // finish a fall still drawn under the floor
    for (const p of HLD.pairs) if (p.h === h) HLD_ends(p, 'gone' /* not words */);
    h.dodgeT = h.dodgeQ = h.hurtT = h.hitT = h.flash = h.vz = 0; h.slotQ = h.exeCur = h.HND_u = h.drift = null; h.dodges = h.maxDodge;
    h.MAN = h.MAN_wish = null; h.idleT = 0;
    dressHero(h);   // let go of the last pose's joints and cape, even when the next one begins in ice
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
    if (k >= at && k < at + (pit ? 58 : 17) && Math.abs(j) <= (pit ? 64 : 29)) cells.push(pit ? { cx, cy, tag: 'pit' } : { cx, cy, wall: 2 });   // the high slab stays whole even in cutaway
  }
  changeFloor(L0, cells, { force: true });
}
/** A kneeling foe waits until it is taken, just as in the depths. */
function GAL_reels(m) { m.hp = m.maxHp * .18; m.reelT = game.time + 99; return m; }
function GAL_axis(h, S) {
  // E.pairFor needs the whole face behind it. Take the grid axis across the screen and into the picture.
  const [x, y] = S.sr, east = Math.abs(x) > Math.abs(y) + .001;
  S.sr = east ? [Math.sign(x), 0] : [0, Math.sign(y)]; if (game.view.p(...S.sr, 0)[1] > .001) S.sr = S.sr.map(v => -v);
  S.c = { x: ED.L.w * 8 - (east ? 0 : 8), y: ED.L.h * 8 - (east ? 8 : 0) };
  S.face = h.facing = h.aim = Math.atan2(S.sr[1], S.sr[0]);
}
function GAL_finish(h, S, play) {
  const silent = S.k === 'silent', hurl = S.k === 'hurl', on = (kind, k, j) => GAL_foe(S, kind, k, j, false);
  const list = play || silent || hurl || MOV.off ? null : GAL_MOVES.filter(p => p[4] && p[4].F && p[2] === 'finish' && GAL_can(p[4]));
  const id = GAL.how = play ? play.F.id : silent ? 'silent' : list ? list[(GAL.fin = (GAL.fin || 0) % list.length + 1) - 1][4].F.id : null;
  const sent = hurl || ['boot', 'works', 'edge', 'swat', 'scruff', 'punt'].includes(id), k = hurl ? -20 : sent ? -9 : silent ? -3 : id === 'wall' ? 2 : 10;
  if (id === 'wall') GAL_axis(h, S);
  const m = GAL.mon = GAL_foe(S, GAL_FOE[id] || (hurl ? 'husk' : 'skeleton'), k, 0, id === 'silent');
  Object.assign(h, GAL_at(S, k - (silent ? 19 : hurl ? 26 : sent ? 28 : 34)));
  if (silent || id === 'back') m.facing = S.face;
  if (id === 'silent') { m.ai.wd.wait = 99; m.ai.wd.sweep = m.facing; }
  else if (silent) {
    const L0 = ED.L, sleep = id === 'sleeper', P0 = RST_pack(L0, [m], 'beds' /* not words */, m.x, m.y, { near: true }); L0.GAL_set = true;
    RST_put(P0, m, sleep ? 'sleeps' : 'drinks', m.x, m.y, m.facing);
    if (sleep) RST_mat(L0, RNG(1), m.x, m.y, m.facing + Math.PI / 2);
    else { RST_prop(L0, 'rst:log', m.x, m.y, m.facing); addThing(L0, TRS_fire(GAL_at(S, k + 25, -4), true)); }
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
  // The Husk turns over higher than the grip. Fit the whole arc once, from each hero's own release.
  if (hurl && !MOV.off) { S.high = h.character === 'codex' ? 64 : h.character === 'dan' ? 59 : 51; S.wide = 138; }
}
/** Cast and place the pair. The old single-body entries still have their own block and low wall. */
function GAL_stage(h, S, play) {
  const k = S.k;
  if (!play && !['finish', 'silent', 'hurl', 'hug', 'ride'].includes(k)) return false;
  GAL.play = S; game.cam.snap = true; S.face = h.facing = h.aim = Math.atan2(S.sr[1], S.sr[0]); S.zoom = 2; S.wait = 1.2;
  h.EXE_last = null; ED.L.EXE_seen = new Set();
  if (k === 'giant') GAL_giant(h, S, play);
  else if (play && play.friend) GAL_friends(h, S);
  else if (play && play.escort) GAL_escort(h, S);
  else if (GAL_TRIPS.includes(k)) GAL_road(h, S);
  else if (['hug', 'jaws', 'clings', 'bitten', 'tongue'].includes(k) && !MOV.off) GAL_hold(h, S);
  else if (GAL_rides(k) || k === 'hug') {
    const rides = GAL_rides(k), m = GAL.mon = GAL_foe(S, 'brute', rides ? -28 : 12);
    Object.assign(h, GAL_at(S, rides ? -52 : -26));
    if (rides) { m.facing = S.face; m.maxHp = 1e9; m.hp = k === 'last_ride' ? 1 : m.maxHp; HLD_dazed(m, 99); S.high = 70; for (const [a, b] of [[30, 16], [40, 2], [44, 24], [52, -12]]) GAL_foe(S, 'skeleton', a, b); }
  } else GAL_finish(h, S, play);
  GAL_frame(h, S);
  GAL.last = k;
  return true;
}
/** Use the actual chooser. A forced id can still be refused for want of room, a body or a weapon. */
function GAL_strike(h, m, k) {
  GAL.fired = 1; EXE.force = GAL.how; try { exeStart(h, m, k); } finally { EXE.force = null; }
}
function GAL_play(h, I, dt) {
  const S = GAL.play, k = S.k, m = GAL.mon, t = GAL.t, p = h.act && h.act.pair;
  if (S.friend) return;
  if (S.delver && GAL_carry(h, S, I)) return;
  if (S.trip) GAL_travel(h, S, I);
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
  const v = game.view, touch = TOUCH.el ? UI_finger() * (GAL.rows || 1) : 0, height = Math.abs(E.charView(v).bz) / v.zoom;
  let room = game.H - 84 - touch, high = (S.high || 48) * height;
  if (touch && S.k === 'hurl' && !MOV.off) {
    // On a phone the menu stands above the reels. The nearest of the pack stands nine units towards the eye.
    room -= Math.max(0, HUD_under() + UI.frame.t + UI.frame.b - 10);
    high += Math.abs(v.p(-S.sr[1] * 9, S.sr[0] * 9)[1]) / v.zoom;
  }
  return Math.min(S.zoom, Math.max(.75, room / high), game.W / ((S.wide || 124) * v.scale / v.zoom));
}
function GAL_look(h, m, S) {
  if (S.trip) {
    const lead = h.act && ['HNB_ride' /* not words */, 'HNA_ride' /* not words */, 'SRD_ride' /* not words */].includes(h.act.name) ? S.cart ? S.cart.v * .16 : 34 : 10;
    return [h.x + S.sr[0] * lead, h.y + S.sr[1] * lead, 16 * MOV_tall(game.view) + MOV_drawZ(h, game.view) * .65];
  }
  if (S.friend || S.delver) {
    const q = S.friend || S.delver;
    return [lerp(h.x, q.x, .5), lerp(h.y, q.y, .5), (q.carrier || S.friend ? 19 : 15) * MOV_tall(game.view)];
  }
  if (S.way) return [h.x, h.y, 17 * MOV_tall(game.view) + h.z * .62];
  if (S.pose) return [S.c.x, S.c.y, (S.pose === 'lifted' ? 23 : S.dies ? 13 : h.character === 'codex' ? 20 : 16) * MOV_tall(game.view)];
  if (m && m.boss) {
    const v = game.view, tall = MOV_tall(v), head = (h.head || 26) * tall, y = MOV_drawZ(h, v);
    const crown = m.rig ? m.head * tall : Math.max(m.hz || 0, (m.z || 0) + 18), up = Math.max(y + head, crown);
    return [lerp(h.x, m.x, .48), lerp(h.y, m.y, .48), Math.max(up * .49, y * .72 + head * .16)];
  }
  const riding = GAL_rides(S.k), sent = m && m.act && m.act.name === 'hurled';
  if (S.k === 'hurl' && !MOV.off) {
    // Leave the pack in sight. Rise with the lift, ahead of the flight, only where it would cross the title.
    const v = game.view, above = (game.H / 2 + (game.cam.offset?.[1] || 0) - (GAL.roof || 32)) / -E.charView(v).bz;
    return [S.c.x, S.c.y, Math.max(16, foeTall(m) ? S.high - above : 0) * MOV_tall(v)];
  }
  if (S.hold) return [lerp(S.c.x, h.x, .48), lerp(S.c.y, h.y, .48), 17 * MOV_tall(game.view) + MOV_drawZ(h, game.view) * .64];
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
  if (k === 'hug') { S.high = h.character === 'codex' ? 86 : 74; GAL.mon = GAL_foe(S, 'brute', 12); to(-26); return; }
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

// Draw on the actual renderer: it keeps its place in the queue, so a shadow and its actor must both
// reach that queue. Only the gameplay overlays from this event sit out. The Gallery draws its own next.
function GAL_drawWorld(r, L0) {
  const own = Object.hasOwn(r, 'overlay'), overlay = r.overlay;
  r.overlay = () => {};
  try { BUS.emit('draw', { r, L: L0 }); }
  finally { if (own) r.overlay = overlay; else delete r.overlay; }
}
/** A viewer can turn during any take. A ram about to begin needs a wall facing the new view:
 *  the finisher's chooser will quite rightly refuse one hidden from the camera. */
function GAL_turn() {
  const S = GAL.play;
  if (!GAL.fired && GAL.how === 'wall') { if (!GAL_MOVES[GAL.cur][4]) GAL.fin--; galReset(); return; }
  S.camera = game.baseView.id; S.turn = game.yaw; S.width = game.W; S.height = game.H; GAL.cam = null; game.setZoom(GAL_zoom(S)); game.cam.snap = true;
}
/** The stage is the space between the two bands. In a steep view count the figure's own height, even on
 *  a mount whose back stands at the floor's scale. As the camera trails a leap and then its landing,
 *  cut off only the part of its lag that would take the crown or the heels across the bands. */
function GAL_frame(h, S) {
  S.camera = game.baseView.id; S.turn = game.yaw; S.width = game.W; S.height = game.H; S.bounds = game.cam.bounds;
  game.cam.bounds = (v, H) => {
    const b = S.bounds(v, H), c = game.cam, m = GAL.mon || S.friend || S.delver; if (c.snap || c.y === undefined || !h.rigState) return b;
    const V = E.charView(v), R = h.rig, y = v.p(h.x, h.y, MOV_drawZ(h, v))[1], at = q => y + V.p(q[0] - R.x, q[1] - R.y, q[2] - R.z)[1];
    const thrown = S.k === 'hurl' && foeTall(m) ? WYS_box(m.rig, V, 0, v.p(m.x, m.y, m.z * MOV_tall(v))[1]) : null;
    const high = Math.min(at(R.head()) - (h.character === 'codex' ? 23 : 14), at(R.hand('L')) - 9, at(R.hand('R')) - 9, thrown ? thrown.t - 8 : Infinity);
    const low = Math.max(y + 6, thrown ? thrown.b + 6 : m && m.alive ? v.p(m.x, m.y, m.z || 0)[1] + 4 : y);
    const top = high - (GAL.roof || 32), bottom = low + (GAL.foot || 42) - H, next = Math.min(top, Math.max(bottom, c.y));
    if ((next - c.y) * c.vy < 0) c.vy = 0;
    c.y = next; return b;
  };
}

/* ---------- POSES. Put these on the rows too (18-characters.js). The clock of a pose never deals damage.
 *  The skin, fire, stars, drops of water and web are the ones drawn on him in the depths (AIL_seen). ---------- */
const GAL_AILS = { frozen: 'freeze', burning: 'burn', cold: 'chill', shocked: 'shock', dizzy: 'stun', afraid: 'fear', bowed: 'curse', bleeds: 'bleed', hauls: 'slow', stuck: 'slow', sick: 'poison', blinded: 'vuln' };
const GAL_EXTRA = [], GAL_FALLS = ['tumble', 'splat', 'scramble', 'crumple', 'crawl_to_help'], GAL_GROUND = ['hot_foot', 'slip', 'stumble', 'brace', 'face_arm', 'recoil'];
for (const M of Object.values(REG.moves)) {
  if (M.gallery || !(M.of === 'ailment' || GAL_FALLS.includes(M.id) || GAL_GROUND.includes(M.id))) continue;
  M.gallery = M.of === 'ailment' ? t => GAL_ache(M, t) : t => GAL_mishap(M.id, t);
  GAL_EXTRA.push(GAL_pose(M.id, M.gallery).concat(true));
}
/** A moment before he is caught, the pose and its release. A jolt comes in two pulses, a lifting spell
 *  lets him hang while he tries to swim in air. The last third of a stun or a freeze tells its own time. */
function GAL_ache(M, t) {
  const id = M.id, q = t % 3.6 - .4, u = q / 2.4;
  if (u < 0) return id === 'frozen' && q > -.28 ? { pose: 'guard' } : {};
  if (u >= 1) return u < 1.13 ? id === 'frozen' ? { thrownOpen: (1.13 - u) * 7 } : id === 'lifted' ? { crouch: true, land: (1.13 - u) * 7 } : {} : {};
  const left = Math.max(.01, 1 - u), k = clamp(Math.min(7 * u, 6 * left), .01, 1);
  switch (id) {
    case 'frozen': return { frozen: left, skin: 'ice', skinK: Math.min(1, .18 + q * 6), struggled: Math.abs(q - 1.48) < .05 || Math.abs(q - 1.95) < .05 };
    case 'shocked': return q % 1.2 < .32 ? { shocked: Math.min(1, (.32 - q % 1.2) * 10) } : {};
    case 'lifted': return { lifted: k, z: 17 * E.ease.outQuad(clamp(u * 5, 0, 1)) * (1 - clamp((u - .88) / .12, 0, 1) ** 2) + Math.sin(u * Math.PI * 6) * k };
    case 'cold': return { cold: Math.max(.2, u), skin: 'ice', skinK: .08 + .17 * (1 + Math.floor(4 * u)) };
    case 'tottering': return { tottering: k, totterDir: 0 };
    case 'dizzy': return { dizzy: left };
    case 'thrown_open': return q < .92 ? { thrownOpen: 1 - q / .92 } : {};
    case 'sick': return { sick: Math.min(.9, .2 + u) };
    case 'wet': return { wet: left };
    default: return { [M.word || M.id]: id === 'burning' || k };
  }
}
/** Falling off his feet, scrambling or crawling, then up from the side that is under him. */
function GAL_mishap(id, t) {
  const q = t - .42, step = clamp(q / .6, .001, 1), lie = id === 'splat' ? 'seat' : id === 'crawl_to_help' ? 'face' : 'back';
  if (id === 'recoil') return q < 0 ? { attack: E.move('slash', t / .42, 'wind') } : q < .24 ? { recoil: 1 - q / .24 } : {};
  if (q < 0) return id === 'crumple' ? { z: 28 * (1 - (t / .42) ** 2), air: true } : {};
  if (id === 'crumple') return q < .66 ? { crumple: Math.max(.001, q / .66) } : {};
  if (GAL_GROUND.includes(id)) {
    if (q > 2.1) return {};
    if (id === 'hot_foot') return { hotFoot: Math.floor(q / .17) % 2 ? 1 : -1 };
    if (id === 'brace') return { brace: Math.min(1, 4 * q), braceBy: 'floor', frame: true };
    if (id === 'face_arm') return { brace: .65, braceBy: 'wind', braceDir: Math.PI, faceArm: 1, frame: true };
    return q < .6 ? { [id]: step } : {};
  }
  if (q >= 2.02) return q < 3.02 ? { getUp: Math.max(.001, q - 2.02), lie } : {};
  if (id === 'splat') return q < .25 ? { air: true, hurt: true, z: 8 * E.ease.outQuad(q * 4) } : { splat: clamp((q - .25) / .8, .001, 1), z: Math.max(0, 8 - (q - .25) ** 2 * 160) };
  if (id === 'tumble' && step < 1) return { tumble: step, down: 1, lie, hurt: true, air: true, z: 260 * q * (.6 - q) };
  if (id === 'scramble' && q > .35 && q < 1.75) return { scramble: true, down: 1 };
  if (id === 'crawl_to_help' && q > .38) return { down: 1, lie, fallen: true, stow: true, dragPhase: q * 7, dragStep: clamp(5 - 3 * q, 0, 1), reaching: clamp((q - 1.26) * 2.3, 0, 1) };
  return { down: 1, lie };
}
/** A pose with its own floor. Face three quarters out, keeping the line of a fall across the picture. */
function GAL_reaction(h) {
  const id = GAL_POSES[GAL.cur][3].replace(/-/g, '_'), M = REG.moves[id], dies = M && M.entry === 'dieBy';
  const way = id === 'landing' || id === 'leap_in';
  if (MOV.off || !M || !(way || dies || M.of === 'ailment' || GAL_GROUND.includes(id) || GAL_FALLS.includes(id))) return;
  const S = GAL.play = galSet(); S.pose = id; S.dies = dies; S.way = way; S.face = Math.atan2(S.sr[1], S.sr[0]);
  S.zoom = h.character === 'codex' ? 2.25 : 2.5; S.high = ['tumble', 'crumple', 'lifted', 'die_blown'].includes(id) ? 68 : 48;
  if (way) S.high = 76;
  if (id === 'die_side') GAL.side = !GAL.side;
  if (id === 'splat') { GAL_axis(h, S); GAL_bank(S, false, 18); }
  if (id === 'tottering') GAL_bank(S, true, 13);
  if (id === 'hauls' || id === 'stuck') {
    BST_webPatch(S.c.x + 2, S.c.y - 3, 24, true);
    // Leave the strands in the light on his legs. Behind them a white web would lose the white of the pages.
    const M = ED.L.map, tex = M.floorTex;
    M.floorTex = (x, y, tag) => { const p = tex(x, y, tag); return tag === 'web' && p ? [p[0] * .49, p[1] * .51, p[2] * .62, p[3]] : p; };
  }
  if (id === 'hot_foot' || id === 'slip') {
    const cells = [];
    for (let j = -2; j < 2; j++) for (let i = -2; i < 2; i++) cells.push({ cx: ED.L.w / 2 + i, cy: ED.L.h / 2 + j, tag: id === 'hot_foot' ? 'lava' : 'ice' });
    changeFloor(ED.L, cells, { force: true });
  }
  Object.assign(h, GAL_at(S, id === 'die_blown' ? -24 : 0));
  h.facing = S.face; h.lies = h.AIL = null; game.cam.snap = true; GAL_frame(h, S);
}
/** A real fall without a death, a panel or a change of hero. The ground and the body decide which
 *  side he lies on. It isn't the same for all three even after the very same blow. */
function GAL_drops(h, S, st, dt) {
  const t = GAL.t, by = REG.moves[S.pose].state.dieBy, side = by === 'right', face = S.face + (side ? 1.35 : by === 'blown' ? Math.PI : .3);
  st.facing = h.facing = face;
  if (t < .4) return;
  if (t < 2.9) {
    if (!h.lies) {
      const el = { stiff: 'frost', burnt: 'fire', heap: 'storm', knees: 'venom' }[by];
      heroDiesBy(h, { ang: face + (by === 'face' ? 0 : side ? (GAL.side ? 1 : -1) * Math.PI / 2 : Math.PI), el, tags: by === 'blown' ? ['blast'] : [] });
    }
    if (h.z > 0) { h.vz -= 520 * dt; h.z = Math.max(0, h.z + h.vz * dt); }
    Object.assign(st, heroLies(h, dt), { x: h.x, y: h.y, z: h.z });
    if (h.lies.ice) { st.skin = 'ice'; st.skinK = 1; }
  } else if (!S.lie) { S.lie = heroLay(h); h.lies = null; }
  if (st.getUp) st.lie = S.lie;
}
/** The pose says what the figure does. Move the body across the stage as it goes over and dress
 *  a status with its picture too. No combat clock is running while he is posed. */
function GAL_shows(h, st, dt) {
  const S = GAL.play, id = S.pose, t = GAL.t, q = t - .42; ED.t += dt; updateFx(dt); SPL.at = null;
  if (S.way) return;
  if (S.dies) { GAL_drops(h, S, st, dt); if (t > 4.17) galReset(); return; }
  st.facing = S.face + .81 + Math.sin(t * .87) * .51;
  if (REG.moves[id].of === 'ailment') {
    const live = !!st[REG.moves[id].word || id], key = GAL_AILS[id], B = AIL_bag(h);
    if (live && key) {
      const left = Math.max(.01, 2.8 - t % 3.6);
      h.st[key] = { t: left, T: 2.4, n: id === 'cold' ? Math.min(4, Math.ceil(st.cold * 4)) : 1 };
      ailPuffs(h, key, dt);
    } else if (key && h.st[key]) { delete h.st[key]; if (id === 'frozen') AIL_splinters(h, .45); }
    if (id === 'wet') B.wet = live ? st.wet * AIL.wet : 0;
    if (id === 'tottering' || id === 'frozen' && live) st.facing = S.face + .4;
    return;
  }
  const slide = id === 'scramble', crawl = id === 'crawl_to_help', wall = id === 'splat', tumble = id === 'tumble';
  st.facing = S.face + (wall || tumble || slide ? Math.PI : .22);
  // At impact his head is behind the hips. As the chin comes down, slide the hips back against the stone.
  const x = tumble ? -26 + 52 * clamp(q / .6, 0, 1) : wall ? -18 + 24 * clamp(q / .25, 0, 1) + 5 * E.ease.inOut(clamp((q - .36) / .24, 0, 1)) : slide || crawl ? -10 + 20 * clamp((q - .35) / 1.35, 0, 1) : 0;
  Object.assign(h, GAL_at(S, x)); st.x = h.x; st.y = h.y;
  if (!S.was && q >= (tumble ? .6 : wall ? .25 : 0)) {
    S.was = true;
    if (GAL_FALLS.includes(id)) { P.dust(h.x, h.y, wall ? 9 : 0, 6, { speed: 36 }); sfxBody(h, { into: wall ? 'wall' : 'floor', hard: .6 }); }
  }
  if (t > (GAL_FALLS.includes(id) && id !== 'crumple' ? 3.85 : id === 'crumple' || id === 'recoil' ? 1.8 : 3)) galReset();
}

/* ---------- A RIDE ACROSS THE STAGE: the depth's own rail straight through a pack, a vent over
 *  the heads of the first rank, and the shield on its best ground. No path or walk of a bot. ---------- */
function GAL_road(h, S) {
  const L0 = ED.L, k = S.k, R = RNG('gallery:ride' /* not words */); S.trip = true; S.high = 64; S.wide = 165; S.zoom = 1.7;
  L0.t = 0; L0.GAL_set = true;
  if (k === 'cart') {
    GAL_axis(h, S);
    // A straight on each side of the middle. The station goes at its very end.
    const cell = n => { const p = GAL_at(S, n); return [Math.floor(p.x / T16) + .5, Math.floor(p.y / T16) + .5]; };
    const a = cell(-112), b = cell(0), c = cell(112);
    L0.map.floorTags = new Array(L0.w * L0.h).fill(null);
    L0.plan = { rails: [{ from: a, to: b }, { from: b, to: c }] };
    WLD_track(L0); L0.plan.station = a; HNB_carts(L0, R);
    const cart = S.cart = L0.things.find(t => t.kind === 'HNB_cart');
    S.c = { x: cart.x + S.sr[0] * 112, y: cart.y + S.sr[1] * 112 }; Object.assign(h, GAL_at(S, -130));
    for (const [d, j] of [[-42, 0], [-7, -21], [28, 1], [76, 18]]) GAL_foe(S, 'husk', d, j);
  } else if (k === 'gust_ride') {
    GAL_axis(h, S);
    const q = GAL_at(S, 32);
    L0.plan = { lanes: [{ at: [q.x / T16, q.y / T16], dir: S.sr, len: 16 }] };
    REG.mechanics.gale.place(L0, R); L0.mechs.push('gale');
    const ln = L0.mkaLanes[0]; ln.ph = .09; S.c = { x: ln.x + S.sr[0] * 130, y: ln.y + S.sr[1] * 130 };
    Object.assign(h, GAL_at(S, -104)); h.bot.show = true;
    for (const [d, j] of [[-20, 0], [10, -6], [102, -18], [115, 0], [104, 19]]) GAL_foe(S, 'skeleton', d, j);
  } else {
    const ice = [];
    for (let d = -116; d <= 120; d += 10) for (const j of [-20, -10, 0, 10, 20]) { const p = GAL_at(S, d, j); ice.push({ cx: Math.floor(p.x / T16), cy: Math.floor(p.y / T16), tag: 'ice' }); }
    changeFloor(L0, ice, { force: true });
    Object.assign(h, GAL_at(S, -106));
    for (const d of [-48, -8, 32]) GAL_foe(S, 'skeleton', d);
    GAL_foe(S, 'brute', 102);
  }
}
function GAL_travel(h, S, I) {
  const q = GAL_at(S, 118); I.aimAt = [q.x, q.y];
  if (GAL.t < .58 || GAL.fired && !h.act) return;
  I.worldMove = S.sr;
  if (!GAL.fired) {
    GAL.fired = 1; h.aim = h.facing = S.face;
    if (S.cart) HNB_ride(h, S.cart);
    else if (S.k === 'gust_ride') {
      const G = REG.dodges.gale;
      G.go(h, G.plan(h, S.face, true) || [S.face, q.x, q.y]);   // ?place=off still has the set
    } else startAction(h, SRD_cast(h, Object.assign(skillCtx(h, 'shieldride', 2), { rank: 1, rune: null })));
  }
  if (S.cart && S.cart.rider && S.cart.v > 70) I._d.s0 = true;
}

/* ---------- THE FRIEND AT HIS FEET. Play the real helpUp in either part, from the blow that
 *  takes the knees to the step up. No seat, no second save: the two are visible to the party's
 *  rules only during their own step, as when the heroes on a shared screen take separate turns. ---------- */
function GAL_friends(h, S) {
  const friend = S.friend = makeHero(null, h.character === 'wanderer' ? 'codex' : 'wanderer');
  friend.bot = { manual: true, input: makeBotInput() }; ED.allies.push({ draw: r => drawHero(friend, r) });
  const a = S.rescuer = S.k === 'raise_friend' ? h : friend, b = S.fallen = h === a ? friend : h;
  Object.assign(a, GAL_at(S, -12)); Object.assign(b, GAL_at(S, 15));
  a.facing = a.aim = S.face; b.facing = b.aim = S.face + Math.PI; S.high = 56; S.zoom = 2.25;
}
function GAL_help(S, dt) {
  const a = S.rescuer, b = S.fallen, I = heroInput(a), saved = PTY.all;
  ED.t += dt; ED.L.t += dt; updateFx(dt); for (const q of ED.L.torches) q.t += dt;
  a.speedK = b.speedK = 0; I.aimAt = [b.x, b.y]; heroInput(b).aimAt = [a.x, a.y];
  PTY.all = [a, b];
  try {
    if (!GAL.fired && GAL.t > .34) {
      GAL.fired = 1; b.hp = b.deadT = 0; b.alive = false; b.dead = true;
      heroDiesBy(b, { ang: b.facing }); P.impact(b.x, b.y, 15, 5, '#ffc87a'); sfxBody(b, { hard: .45 });
    }
    // At the clasp he steps back. A press held from within reach stays down through the whole pull.
    if (b.dead && b.lies.FRD && (a.act?.FRD?.f === b || Math.hypot(a.x - b.x, a.y - b.y) < PTY_REACH)) {
      I._d.interact = true; if (!a.act) HND_begin(a, PTY_use(b));
    }
    updateHero(b, dt); updateHero(a, dt); FRD_pin(a); FRD_pin(b);
  } finally { PTY.all = saved; SPL.at = null; }
  if (GAL.fired && !b.dead) {
    I._d.interact = false;
    if (GAL.doneT === null) GAL.doneT = GAL.t;
    if (GAL.t - GAL.doneT > .94) galReset();
  }
}
/** A tired delver or the child. The closed exit is never a rescue. Lift, cross the stage and
 *  let go by the same use, in reach of the same person. DLV_two paints them as one figure. */
function GAL_escort(h, S) {
  const L0 = ED.L; L0.GAL_set = true; L0.exit = Object.assign(GAL_at(S, 100), { open: false });
  Object.assign(h, GAL_at(S, -38)); h.bot.show = true;
  S.delver = DLV_free(L0, S.k === 'lead' ? 5 : 0, h, Object.assign(GAL_at(S, -22), { facing: S.face + Math.PI }));
  S.high = 56; S.zoom = 2.25;
}
function GAL_carry(h, S, I) {
  const d = S.delver, q = GAL_at(S, 76);
  I.aimAt = d.carrier ? [q.x, q.y] : [d.x, d.y];
  if (!GAL.fired && GAL.t > .54 && HND_begin(h, d.use)) GAL.fired = 1;
  if (d.phase === 'walk') {
    if (Math.hypot(q.x - h.x, q.y - h.y) > 46 && d.t < 1.25) { I.worldMove = S.sr; h.speedK = .78; }
    else if (HND_begin(h, d.use)) GAL.fired = 2;
  }
  return GAL.fired < 2 || !!d.carrier;
}
