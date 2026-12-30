/* =============================================================================
 * THE SHOW: four fights (91-reel.js), two of them a moment as well. The fighter is the player of one set of
 * buttons (plan 'hands'). He sees the first stroke of a swing, a knee, the key, which shoulder is rising under him.
 * Each moment keeps score in its own level. Each foe hit by a throw counts once, even one hit again when the
 * body lands. The King must be brought down from above. What the host and the player hear of it is in 98-hub.js, the lines in 91-reel.lines.json.
 * ============================================================================= */
function SFG_buttons(h, I, q) {
  I.clear(); I._d = {}; I.worldMove = [0, 0]; I.aimAt = [q.x, q.y]; return Math.hypot(q.x - h.x, q.y - h.y);
}
function SFG_walk(h, I, x, y, stop = 2) {
  const d = Math.hypot(x - h.x, y - h.y);
  if (d > stop) { const l = Math.max(d, 8); I.worldMove = [(x - h.x) / l, (y - h.y) / l]; }
}
/** Pan to the lip as he raises the husk. Keep both in the picture until the falling body is well clear. */
function SFG_frame(c, h, look) {
  if (!c.lift || game.reduceMotion) return;
  const b = c.stand.bank, k = E.ease.inOut(clamp((c.t - c.lift) * 1.6, 0, 1)) * (c.sent ? 1 - E.ease.inOut(clamp((c.t - c.sent - .75) * 1.6, 0, 1)) : 1);
  if (!k) return;
  return [lerp(look[0], (h.x + b.x) / 2 + 6, k), lerp(look[1], b.y, k), Math.max(look[2], 8 + k * 8)];
}
function SFG_guard(L0, group, x, y, id, facing, level = L0.depth) {
  return RMB_foe(L0, group, id, x, y, facing, 'guards' /* not words */, group.pack, { near: 28, level });
}

/* ---------- the Sundered Bridges ---------- */
/** An open stretch of bank facing right with room for a line of javelins. The same lane on every copy, six
 *  starts, and room behind them to step out from under the first blow. */
function SFG_bank(L0) {
  const M = L0.map, T = T16;
  for (let j = 3; j < M.h - 3; j++) for (let i = 10; i < M.w - 3; i++) {
    const x = i * T, y = (j + .5) * T;
    if (!MOV_pit(L0, x + 8, y) || !MOV_pit(L0, x + 24, y) || !botWalkable(L0, x - 8, y)) continue;
    let ok = true;
    for (let k = 0; k < 9 && ok; k++) for (let n = -1; n <= 1; n++) if (!EXE_open(L0, x - (k + .5) * T, y + n * T, 6)) { ok = false; break; }
    if (ok) return { x, y };
  }
  return null;
}
function SFG_stands(L0) {
  const bank = SFG_bank(L0); if (!bank) return [];
  return [[-109, 0], [-115, -8], [-107, 10], [-120, 4], [-113, 12], [-107, -11]].map(([dx, dy]) => ({ x: bank.x + dx, y: bank.y + dy, facing: Math.atan2(-dy, -87 - dx), bank }));
}
/** The line of spears at the brink. In the clip a vanguard comes out at him. In the moment the fight has
 *  reached its turning point already: a foe on its knees before him, two more for a second chance. */
function SFG_pack(L0, h, c) {
  if (!c.stand) return;
  const { x, y } = c.stand.bank, g = { pack: ++spawnPack.n };
  REEL_shoo(x - 55, y, 230);
  const rank = [[-35, 0], [-18, 1], [-8, 7], [-8, -6]];
  if (!c.moment) rank.push([-20, -14], [-34, 15]);
  c.rank = rank.map(([dx, dy], i) => SFG_guard(L0, g, x + dx, y + dy, i % 2 ? 'skeleton' : 'bonethrower', Math.PI));
  L0.torches.push({ x: x - 8, y: y - 17, kind: 'brazier', color: '#ffa458', t: 0, r: 4.5, solid: true, radius: 115, i: 1.2 });
  if (!c.moment) {
    const pal = Object.assign({}, HUSK_COLORS[0], { cloth: '#d87639', cape: '#ffe2a0', pants: '#993c35', skin: '#c3ca94' });
    c.lead = spawnMonster('husk', x - 82, y, { instant: true, level: 15, pal }); c.lead.facing = Math.PI; c.lead.cool = .28;
    return;
  }
  // Two peel off: a knight who closes, and a javelin the lifted husk can take for him.
  for (const [id, dx, dy] of [['bonethrower', -34, -17], ['knight', -13, 18]]) {
    const m = spawnMonster(id, x + dx, y + dy, { instant: true }); m.facing = Math.PI; c.rank.push(m);
  }
  c.spares = [[-87, 0], [-99, 18], [-95, -18]].map(([dx, dy]) => spawnMonster('husk', x + dx, y + dy, { instant: true, level: 7 }));
  // Open from the first step, however long the card waited before GO.
  for (const m of c.spares) { m.facing = Math.PI; m.hp = m.maxHp * TUNE.exeLife; m.reelT = Infinity; }
  SFG_bowled(h, c);
}
/** The flight keeps who it met. On landing the first hit can kill the thrown body itself before the
 *  shock hits the pack. Keep its flight until that crash has finished. A kick has no hand in this. */
function SFG_bowled(h, c) {
  const hit = new Set(); c.bowled = 0;
  BUS.on('step', () => {
    if (!c.ready) { c.ready = true; for (const m of c.spares) m.reelT = game.time + c.S.moment.secs; }
    if (c.flight && c.flight.m.act !== c.flight.a) c.flight = null;   // over the edge without a crash
  }, 'level');
  BUS.on('hurled', e => {
    if (e.h === h && e.by === h && h.act?.name === 'THR_carry' && e.m?.act?.pair === 'hurl') c.flight = { m: e.m, a: e.m.act };
  }, 'level');
  BUS.on('hit', e => {
    const f = c.flight;
    if (!f || e.tgt === f.m || e.tgt.team !== 'foe' || e.src !== h || !e.hit.tags?.includes('body') || e.hit.indirect || ED.round.done) return;
    if ((f.a === f.m.act && f.a.met.has(e.tgt)) || (f.a.down && e.hit.tags.includes('aoe'))) { hit.add(e.tgt); c.bowled = hit.size; }
  }, 'level');
  BUS.on('crashed', e => { if (c.flight && e.m === c.flight.m && e.into !== 'foe') c.flight = null; }, 'level');
}
/** Step back under the first swing. Counter on the opening, take the stunned foe up, run with him
 *  and release beyond the last man. In the moment aim at the densest knot instead. */
function SFG_throw(c, h, I, dt) {
  if (c.free) return;
  if (!c.stand || (!c.moment && (c.t > 8 || c.sent && c.t > c.sent + 1.2))) { h.bot.manual = false; c.free = true; return; }
  const b = c.stand.bank, m = c.lead || h.exeCur?.m || c.spares.find(q => q.alive) || b, a = h.act;
  const d = SFG_buttons(h, I, m);
  if (a?.name === 'THR_grab' || a?.name === 'THR_carry') {
    if (!c.lift) c.lift = c.t; I.aimAt = [b.x + 12, b.y];
    if (a.part === 'hurl') { if (!c.sent) c.sent = c.t; return; }
    I._d.interact = true;
    if (a.part !== 'up') return;
    c.up = (c.up || 0) + dt;
    if (c.moment) {
      const k = c.rank.filter(q => q.alive).map(q => botCrowd(q.x, q.y, 30)).sort((u, v) => v.n - u.n)[0];
      if (k) I.aimAt = [k.x, k.y];
    } else SFG_walk(h, I, b.x - 81, b.y);
    if (c.up > .52) I._d.interact = false;
    return;
  }
  if (c.moment && c.sent && c.t < c.sent + .9) return;
  if (c.sent && !c.moment) { I.aimAt = [b.x, b.y]; SFG_walk(h, I, b.x - 38, b.y); return; }
  if (h.exeCur?.m === m && !a) { c.up = 0; c.sent = null; I.press('interact'); I._d.interact = true; return; }
  if (c.moment || m.reelT > game.time) { if (!a && d > 34) SFG_walk(h, I, m.x, m.y); return; }
  if (h.STB_open && !a && !(h.dodgeT > 0)) { I.press('s0'); return; }
  if (a || h.dodgeT > 0) return;
  if (m.atk?.phase === 'wind' && m.atk.u > .78) I.press('dodge');
  else if (!m.atk && d > 17) SFG_walk(h, I, m.x, m.y, 15);
}

/* ---------- three judgments ---------- */
/** A lock of the Aqueduct. Wall on his left, open floor in the middle, canal to the right. */
function SFG_lock(L0) {
  const room = L0.rooms.find(q => q.kind === 'chamber'), x = room.x * T16, y = room.y * T16;
  return [{ x: x + 66, y: y + 46, facing: Math.PI, wall: x, water: x + room.w * T16, south: y + room.h * T16 }];
}
function SFG_judges(L0, h, c) {
  const { wall: x, water, south } = c.stand;
  REEL_shoo(h.x, h.y, 245);
  const sentry = (u, v, f) => {
    const m = spawnMonster('knight', u, v, { instant: true, level: 20 }); m.facing = f;
    m.hp = m.maxHp * TUNE.exeLife + 2; return m;
  };
  c.watchman = sentry(x + 20, h.y, 0);
  c.middle = [sentry(x + 74, south - 58, Math.PI), sentry(x + 76, south - 42, Math.PI)];
  c.last = SFG_guard(L0, { pack: ++spawnPack.n }, water - 22, h.y + 20, 'knight', Math.PI, 20);
  const g = { pack: ++spawnPack.n };
  for (const [dx, dy] of [[82, 0], [95, 25], [95, -25], [112, 8]]) SFG_guard(L0, g, water + dx, h.y + 16 + dy, 'skeleton', Math.PI);
}
function SFG_judge(c, h, I) {
  if (c.free) return;
  // A quill sometimes catches one of the two first, a broad cut both. Don't take the first
  // offered knee while his partner is still on his feet.
  const live = m => m.alive && !m.exeBy, pair = c.middle.filter(live), next = pair.find(q => !exeKind(h, q));
  const m = live(c.watchman) ? c.watchman : next || pair[0] || (live(c.last) ? c.last : null);
  if (!m || c.t > 14) {
    if (h.act?.name === 'execute') return;
    const x = c.stand.water, y = c.stand.y + 16;
    if (!m && c.t < 14 && h.x < x + 61) {
      SFG_buttons(h, I, { x: x + 80, y }); SFG_walk(h, I, x + 80, y);
      if (!c.rolled && h.x > x - 18 && heroFree(h)) { I.press('dodge'); c.rolled = true; }
      return;
    }
    c.free = true; h.bot.manual = false; return;
  }
  const d = SFG_buttons(h, I, m);
  if (h.act) return;
  if (h.exeCur && (h.exeCur.m === m || (!next && pair.includes(h.exeCur.m)))) { I.press('interact'); return; }
  if (m === c.last && m.hp === m.maxHp) {
    if (h.dodgeT > 0) return;
    if (h.STB_open) I.press('s0');
    else if (m.atk?.phase === 'wind' && m.atk.u > .79) I.press('dodge');
    else if (!m.atk && d > 17) SFG_walk(h, I, m.x, m.y, 15);
    return;
  }
  if (d > 22) SFG_walk(h, I, m.x, m.y, 19);
  else I.press('s0');
}

/* ---------- two rides ---------- */
// The battle opens with the King high on the far side of the dais. Keep his crown in view as the player
// closes the distance. Constrain the lead by the space below the player's feet. The ride takes its own shot.
function SFG_duel(c, h, look) {
  const b = c.boss, v = game.view;
  if (!b?.alive || h.act?.BRD_cam || !v.bz || b.act?.name === 'toppled') return;
  const y = v.p(...look)[1], mid = game.H / 2, crown = v.p(b.x, b.y, (b.z || 0) + b.head * MOV_tall(v))[1] - y + mid;
  const feet = v.p(h.x, h.y, 0)[1] - y + mid, spare = Math.min(game.H - 54, game.H * .73) - feet;
  const raise = Math.min(46 + HUD_under() - crown, spare);
  if (raise > 0) return [look[0], look[1], look[2] - raise / v.bz];
}
/** Approach from one of the flanks. Behind the throne there is a post that can hide the whole climb. */
function SFG_flanks(L0) {
  const b = ED.boss;
  return REEL_band(L0, b.x, b.y, 6, 8, 64, 116).filter(p => REEL_sees(L0, p, b) && Math.abs(p.y - b.y) < 45)
    .sort((p, q) => p.x - q.x || q.y - p.y).filter((p, i, a) => !(i % Math.max(1, Math.floor(a.length / 6)))).slice(0, 6);
}
/** A clip fights from full life. Join the King part way through his first phase for the challenge.
 *  The first point at the grip, two for wounds, the last only on the actual topple. A rider who
 *  can steer him into his own throne gets the whole score that way too. */
function SFG_giant(L0, h, c) {
  REEL_alone(); const b = ED.boss;
  if (!c.moment) {
    c.home = { x: b.x, y: b.y + (b.kind === 'wyrm' ? 68 : 32) };
    if (b.kind === 'wyrm') {
      // Open with the eruption. Restore the full choice on its first stroke, even if nobody climbs.
      const rest = b.patterns; b.patterns = ['wyrmburst'];
      const first = BUS.on('step', () => { if (b.pat || b.act) { b.patterns = rest; BUS.off('step', first); } }, 'level');
    }
    return;
  }
  b.hp = Math.round(b.maxHp * .67); c.climb = 0;
  BUS.on('mounted', e => { if (!ED.round.done && e.h === h && e.on === b) c.climb = Math.max(1, c.climb); }, 'level');
  BUS.on('step', () => {
    if (!ED.round.done && b.BRD?.up === h && b.act?.name === 'ridden' && b.act.pair?.his) c.climb = Math.max(c.climb, 1 + Math.min(b.BRD_n, TUNE.bossStabs - 1));
  }, 'level');
  BUS.on('toppled', e => { if (!ED.round.done && e.m === b && e.by === h) c.climb = TUNE.bossStabs + 1; }, 'level');
}
/** Break the guard with a lunge and a cleave, or a volley of quills. Come alongside, climb and
 *  steer a long arc back across the arena, leaning into each buck. Keep striking as it falls.
 *  The player in a hurry can simply hold attack from the first step and tap once to climb. */
function SFG_ride(c, h, I, dt) {
  const b = c.boss, d = SFG_buttons(h, I, b), p = h.act?.pair;
  if (!b.alive || !h.alive) return;
  if (p?.kind === 'ride') {
    if (p.E0.phase !== 'on') return;
    c.astride = (c.astride || 0) + dt;
    // The King cuts through his own men. On the Wyrm turn hard right, thrust twice, and
    // hold on against the lurch. One last stab if its head missed the pillar.
    const worm = b.kind === 'wyrm';
    let a = c.moment ? p.way - .5 : angTo(b, c.home) - .8;
    if (p.fist || worm) a = p.way + Math.PI / 2 * (p.fist?.side || 1);
    I.worldMove = [Math.cos(a), Math.sin(a)];
    if (c.moment || (worm ? b.BRD_n < 2 || c.astride > 1.65 : c.astride > .48 + 1.18 * b.BRD_n)) I._d.s0 = true;
    return;
  }
  if (p?.kind === 'atop') { I._d.s0 = true; return; }
  if (b.act?.name === 'spent' || b.act?.name === 'last') {
    if (!c.moment && b.act.name === 'spent' && b.act.u < .19) {
      const side = h.x < b.x ? -1 : 1; SFG_walk(h, I, b.x + side * 24, b.y - side * 4); return;
    }
    if (h.HND_u?.of === b || h.exeCur?.m === b) I.press('interact');
    else SFG_walk(h, I, b.x, b.y, b.r + 14);
    return;
  }
  if (c.moment) {
    if (d > b.r + 14) SFG_walk(h, I, b.x, b.y, b.r + 14);
    if (d < b.r + 24 && !b.untargetable) I._d.s0 = true;
    return;
  }
  if (b.kind === 'wyrm' && h.character === 'codex' && c.t < 2.1) {
    if (c.t < 1.48) { SFG_walk(h, I, b.x, b.y, 64); if (!b.untargetable) I._d.s0 = true; }
    else SFG_walk(h, I, c.home.x, c.home.y);
    return;
  }
  // The Wyrm dives out of sight, then erupts under the red circle. Bring it out into the open
  // and roll sideways as the circle locks. Chasing the head underground can strand the rider behind a pillar.
  if (b.kind === 'wyrm' && b.untargetable && c.t > 1.9) {
    SFG_walk(h, I, c.home.x, c.home.y, 6);
    if (b.lastPat === 'wyrmburst' && b.pat?.t > 1.03 && !c.out && heroFree(h) && h.dodges > 0) {
      const a = botSafeDir(h, Math.PI); I.worldMove = [Math.cos(a), Math.sin(a)]; I.press('dodge'); c.out = true;
    }
    return;
  }
  const quill = h.character === 'codex', r = quill ? 39 : b.r + 14;
  if (d > r + 5) SFG_walk(h, I, b.x, b.y, r);
  else if (quill && d < r - 12) I.worldMove = [Math.cos(angTo(b, h)), Math.sin(angTo(b, h))];
  if (b.untargetable || c.t < .6) return;
  if (h.act?.name === 'cleave') c.swept = true;
  if (heroFree(h) || (!quill && !c.swept && h.act?.name === 'blade' && h.act.free)) {
    const wish = quill ? ['cx_seal', 'cx_orbit'] : d > 38 ? ['lunge', 'ember'] : c.swept ? [] : ['cleave'];
    for (const k of wish) {
      const i = h.slots.indexOf(k);
      if (i < 0 || h.cds[k] > 0 || h.ember < skillCost(h, REG.skills[k])) continue;
      I.press(SLOT_ACTS[i]); return;
    }
  }
  if (d < r + (quill ? 70 : 10)) I._d.s0 = true;
}
/** The two short challenges share the counter under the clock with a reminder of the next press.
 *  A phone names the button under the thumb. Once a foe is up it has its own release prompt. */
function SFG_hint(c, win, done) {
  const h = ED.heroes[0], touch = ctlDevice() === 'touch', key = keyLabel('interact', true);
  if (win === 'topple') {
    if (done) return null;
    if (h?.act?.pair?.kind === 'ride') return TX('moment.break_the_crown.stab');
    if (c.boss?.act?.name === 'spent') return touch || !key ? TX('holds.verb.ride') : TX('moment.break_the_crown.ride', { button: key });
    return TX('moment.break_the_crown.strike');
  }
  const goal = +win.slice(7);
  if (!done && (touch || key)) {
    if (h?.act?.name === 'THR_carry' && h.act.part === 'up') return TX('moment.over_the_brink.aim', { button: touch ? TX('hurl.verb') : key });
    if (!c.bowled && !c.flight && !h?.act && h?.exeCur) return TX('moment.over_the_brink.hold', { button: touch ? TX('execution.verb.finish') : key });
  }
  return TX('moment.over_the_brink.progress', { count: Math.min(c.bowled || 0, goal), goal: NUM(goal) });
}
if (!MOV.off) {
  def('scene', 'over-the-brink', { at: 'level', depth: 3, shot: 3.88, zoom: 1.6, hands: ['step'], frame: SFG_frame,
    hero: { character: 'dan', level: 9, ilvl: 4 }, stand: SFG_stands, prep: SFG_pack, botStep: SFG_throw, clip: { secs: 20, plan: 'hands' },
    moment: { verb: 'throw', secs: 12, win: 'bowled:3', hero: REEL_W(7, 4) } });
  def('scene', 'three-judgments', { at: 'level', depth: 14, shot: 3.3, zoom: 1.65, hands: ['step'],
    hero: REEL_W(18, 9), stand: SFG_lock, prep: SFG_judges, botStep: SFG_judge, clip: { secs: 19, plan: 'hands' } });
  def('scene', 'break-the-crown', { at: 'level', depth: 5, shot: 11, zoom: 1.5, hands: ['giants'],
    hero: REEL_W(16, 10), stand: SFG_flanks, prep: SFG_giant, botStep: SFG_ride, clip: { secs: 31, plan: 'hands' },
    moment: { verb: 'climb', secs: 15, win: 'topple', zoom: 1, frame: SFG_duel, hero: REEL_W(7, 5) } });
  def('scene', 'wyrm-rider', { at: 'level', depth: 15, shot: 10.5, zoom: 1.5, hands: ['giants'],
    hero: { character: 'codex', level: 30, ilvl: 20, rarity: [2, 3] }, stand: SFG_flanks, prep: SFG_giant, botStep: SFG_ride, clip: { secs: 31, plan: 'hands' } });
}
