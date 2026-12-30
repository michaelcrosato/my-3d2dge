/* =============================================================================
 * VARR'S TABLE  (57b, inside the tavern). West stool: sit, then stake. Until the coin goes down a friend may take
 * the other stool instead. A friendly bout costs nothing; against Varr a penniless hero can practise. The wall remembers
 * a win for coin (or any win over him with stakes turned off). h.deeds.arm: how many. Every player's own purse and line.
 * ARM_breath: one chance a breath. Pushing against a set shoulder costs ground and spends that breath; watch the chest
 * come up and catch it as he draws air. Between friends Varr calls the beats, neither side gets the advantage of going
 * first. Section 31's blade lock reckons their weight, on a pair of stands: here the ground that moves is the arc of the
 * hands. ARM_pin: a hinge right through the two elbows. A stool, the feet, the peg in the other hand and the elbow all
 * stay put under a shove. The whole bout is drawn as one in ARM_draw. Off with the moves. No town in a race or a round.
 * Words: arm.*, 57c-arm.lines.json.
 * ============================================================================= */
const ARM_X = 250, ARM_Y = 143, ARM_SEAT = 13, ARM_BOARD = 11, ARM_PAD = 12.4;
const ARM_ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const ARM_wins = h => h.deeds && Number.isSafeInteger(h.deeds.arm) && h.deeds.arm > 0 ? h.deeds.arm : 0;
const ARM_gold = () => Math.max(0, Math.round(TUNE.armStake));
const ARM_sit = h => h.act && h.act.armSeat;
const ARM_people = h => h.alive && !h.dead && h.dodgeT <= 0 && HND_hand(h) && !h.net && !h.picks && (!h.act || h.act.free) && !MOV.off && !PTY.vs && !ED.round && !ED.net;
const ARM_record = a => { const H = ED.heroes.filter(ARM_wins); return H.length ? H[Math.floor(a.time / 4) % H.length] : null; };
const ARM_round = [1.23, 1.06, 1.39, 1.19, 1.44, 1.09, 1.27, 1.16];
/** a watchman's pause for air: the fist loosens as the shoulder comes up, and the sleeve falls back */
function ARM_breath(m) {
  const d = m.span - m.t, open = TUNE.armOpen;
  return { high: ARM_ease((open + .28 - d) / .32) * ARM_ease(d / .17), hot: d > .04 && d <= open + .04, edge: Math.abs((d - .04) / open - .5) * 2 };
}
const ARM_hail = (a, len, way) => { if (TOWN.cheer) TOWN.cheer(ED.L, a.x, a.y, len, way); };
const ARM_nudge = (h, strong) => { const I = heroKeys(h); if (I && I.rumble) I.rumble(strong ? .55 : .15, strong ? .16 : .09); };
/** sit down, or mark the moment the use button went down (heard on the next step, both players together) */
function ARM_use(a, h, i) {
  if (a !== ED.L.arm || MOV.off || PTY.vs || ED.net || ED.round || !HND_hand(h)) return;
  let m = a.match;
  if (m && m.p[i] === h) { if (ARM_sit(h)) m.tap[i] = true; return; }
  if (!ARM_people(h) || (i ? !m || m.phase !== 'sit' || m.p[0] === h || m.p[1] : m)) return;
  MOV.applied = true;
  if (!i) m = a.match = { p: [h, null], tap: [false, false], phase: 'sit', t: 0, k: 0, paid: 0, side: 0, punch: [0, 0], wind: [0, 0], used: [false, false] };
  else { m.p[1] = h; ARM_start(a, m); }
  const x = h.x, y = h.y, dir = i ? -1 : 1, sx = a.x - dir * ARM_SEAT;
  startAction(h, { name: 'armSeat', armSeat: m, keepsPose: true, slots: true, quiet: true, moveK: 0, collide: false, cancel: true, face: i ? Math.PI : 0, rig: {},
    update(dt) {
      this.t += dt;
      if (a.match !== m || a !== ED.L.arm || MOV.off || (this.t > .35 && Math.hypot(...MOV_stick(h)) > .5)) return false;
      const u = ARM_ease(this.t / .32), up = m.phase === 'pin' ? ARM_ease((m.t - .8) / .28) : 0; h.x = lerp(x, sx, u) - dir * 6 * up; h.y = lerp(y, a.y, u); h.vx = h.vy = 0;
      if (m.phase === 'pull' && ((h.slotQ && h.slotQ.i === 0) || heroInput(h).pressed(SLOT_ACTS[0]))) m.tap[i] = true;
      h.slotQ = null;
      this.rig = up > .45 ? { vx: -dir * 26 } : u < .7 ? { vx: (sx - x) * 4, vy: (a.y - y) * 4 } : ARM_state(m, i, ARM_ease((u - .7) / .3)); return true;
    },
    end() {
      if (!ED.L || ED.L.arm !== a) return;
      h.slotQ = null; h.x = a.x - dir * 19; h.y = a.y;
      if (m === a.match) { a.match = null; if (m.tide && !m.down) { m.tide.end('let'); ARM_hail(a, 0, 'clap'); } if (m.p[1]) a.back = 1; }
    }
  });
  sfxAt('hnd_kneel', h, { vol: .5 });
}
/** Gold goes onto the wood on the second press only. Walking off once it is down concedes it, even on a reload. */
function ARM_start(a, m) {
  const h = m.p[0], due = ARM_gold();
  if (!m.p[1]) {
    m.practice = h.gold < due; m.paid = m.practice ? 0 : due;
    if (m.paid) { h.gold -= m.paid; saveGame(); sfxAt('pickup', a, { vol: .45 }); }
  }
  const stand = d => ({ x: a.x - d * ARM_SEAT, y: a.y, z: 0, facing: d > 0 ? 0 : Math.PI, h: 25, r: 5 });
  m.tide = new E.Hold('blades', { by: stand(1), held: stand(-1), ground: 0, time: 18, grab: false });
  m.phase = 'grip'; m.tap.fill(false); m.t = 0; m.first = ARM_wins(h) % ARM_round.length; m.span = ARM_round[m.first];
  ARM_hail(a, 10, 'clap');
}
/** a wrong press gives way. A good one gathers for the first third of the thrust, then drives through the hand */
function ARM_push(a, m, i) {
  if (m.used[i]) return;
  const b = ARM_breath(m), h = m.p[i]; m.used[i] = true;
  m.punch[i] = .31; m.wind[i] = b.hot ? .26 - .09 * b.edge : -.07;
  sfxAt(b.hot ? 'hnd_heave' : 'hnd_slip', h, { pitch: b.hot ? 1.14 - .18 * i : .83, vol: .58 });
  ARM_nudge(h, false);
}
function ARM_pull(a, m, dt) {
  const b = ARM_breath(m);
  if (!m.lit && b.hot) { m.lit = true; sfxAt('hnd_struggle', a, { vol: .55, pitch: 1.3 }); }
  const f = [0, 0]; for (let i = 0; i < 2; i++) {
    if (m.p[i] && m.tap[i]) ARM_push(a, m, i);
    const t = m.punch[i]; if (t > 0) {
      const k = u => ARM_ease((.23 - u) / .23); m.punch[i] = Math.max(0, t - dt); f[i] = (k(t - dt) - k(t)) * m.wind[i] / dt;
      if (t > .16 && t - dt <= .16 && m.wind[i] > 0) { a.hop = .3; sfxAt('hnd_body_wood', a, { vol: .55 }); P.sparks(a.x, a.y, 16, 3, null, { color: '#efac47', hot: '#fff7ce' }); }
    }
  }
  if (!m.p[1] && m.t < m.span - TUNE.armOpen - .09) f[1] += .09 / (m.span - TUNE.armOpen - .09);
  m.tide.o.press = f[0]; m.tide.o.heldPress = f[1]; m.tide.update(dt);
  const p = m.tide.left; m.side = (2 * p - 1) * .84; m.t += dt;
  if (p <= 0 || p >= 1 || (m.t >= m.span && m.k === ARM_round.length - 1)) {
    m.phase = 'pin'; m.won = Math.abs(p - .5) < .001 ? 0 : p > .5 ? 1 : -1; m.at = m.side; m.t = 0; return;
  }
  if (m.t >= m.span) { m.span = ARM_round[(m.first + ++m.k) % ARM_round.length]; m.t = 0; m.lit = false; m.used.fill(false); }
}
function ARM_award(a, m) {
  const h = m.p[0], win = m.won > 0, q = win ? h : m.p[1];
  if (win && !m.p[1] && !m.practice) {
    TWL_deeds(h).arm = ARM_wins(h) + 1; h.gold += m.paid * 2; saveGame();
    P.glints(a.x - 4, a.y, 16, 12, GOLD, 14); if (m.paid) sfxAt('pickup', h, { vol: .7 });
  }
  const result = !m.won ? TX('arm.draw') : m.p[1] ? TX('arm.take', { name: seatName(q) }) : win ? m.practice ? TX('arm.practice_won') : m.paid ? TX('arm.won', { gold: '+' + m.paid }) : TX('arm.won_free') : TX('arm.lost');
  // Two at the table share one verdict. During a story put it by the controls,
  // out of the way of both the speaking guest and the players' hands.
  if (m.p[1]) notify(result, GOLD, ED.L.TVN?.news ? 1.6 : 2);
  else heroNote(h, result, q ? GOLD : '#ffd59c', 2);
  if (m.won) {
    a.hop = .44; sfxAt('hnd_body_wood', a, { pitch: .74 }); sfxAt('ppl_cheer', a, { vol: .66 }); shake(1.3); game.freeze(.033);
    for (const p of m.p) if (p) ARM_nudge(p, true);
    P.dust(a.x + m.won * 5, a.y, ARM_BOARD, 6, { speed: 18 });
  }
  ARM_hail(a, 1.6, 'cheer');
}
function ARM_step(a, dt) {
  a.time += dt; a.hop = Math.max(0, a.hop - dt); a.back = Math.max(0, a.back - dt * 2);
  let m = a.match;
  if (m && m.p.some(h => h && (!ED.heroes.includes(h) || h.dead || ARM_sit(h) !== m || !HND_hand(h)))) { a.match = m = null; ARM_hail(a, 0, 'clap'); }
  if (m) {
    if (m.phase === 'pull') ARM_pull(a, m, dt);
    else {
      m.t += dt;
      if (m.phase === 'sit' && m.tap[0] && m.p[0].act.t >= .36) ARM_start(a, m);
      else if (m.phase === 'grip' && m.t >= .62) { m.phase = 'pull'; m.t = 0; sfxAt('hnd_grip', a); }
      else if (m.phase === 'pin') {
        m.side = lerp(m.at, m.won, ARM_ease(m.t / .16));
        if (m.t >= .16 && !m.down) { m.down = true; ARM_award(a, m); }
        if (m.t >= 1.08) { a.match = null; if (m.p[1]) a.back = 1; }
      }
    }
    if (m.phase !== 'sit') m.tap.fill(false);   // (a fresh press at the first sight of the stake waits for him to sit; a friend can still join him)
  }
  const v = a.varr, ref = m && m.p[1] ? ARM_ease(m.p[1].act.t / .42) : ARM_ease(a.back), rs = ref ? { pose: ref > .9 ? 'cheer' : null, expr: 'smile', vx: ref < .9 ? 36 : 0 } : ARM_state(m, 1, 1);
  v.x = a.x + ARM_SEAT + ref * 15; v.y = a.y - ref * 13; v.facing = Math.PI - ref * .5;
  v.rig.update(dt, Object.assign({ x: v.x, y: v.y, facing: v.facing }, rs));
  const cue = m && m.phase === 'pull' ? ARM_breath(m).high : 0;
  if (!ref) ARM_pin(a, v, 1, m, 1, cue);
  if (m) for (let i = 0; i < 2; i++) { const h = m.p[i]; if (h && h.act) ARM_pin(a, h, i, m, ARM_ease(h.act.t / .32), cue); }
}
/** A brace over the seat, even without a table. He turns his right shoulder in, sets the left hand wide and
 * tucks his chin behind the fist. armLock: from taking a breath to driving his weight through the elbow. */
E.ACTIONS.armLock = { beats: [['brace', 1]], stay: true, rank: 'work', mask: 'upper', stow: true, fade: .14, out: .13, word: v => clamp(v, 0, 1),
  pose(J, w, rig, A) {
    const V = E.V3, o = rig.o, x = A.all, h = J.hipC, lean = .18 + .34 * x, c = Math.cos(lean), s = Math.sin(lean);
    const q = V.sub(J.shC, h), at = J.shC = V.add(h, [q[0] * c + q[2] * s, q[1] - 1.3, q[2] * c - q[0] * s]);
    const across = V.mul([.54, .84, 0], o.shoulderHalf);
    J.shL = V.sub(at, across); J.shR = V.add(at, across);
    J.head = V.add(at, [-.4, 0, o.neck + o.headR * .85 - .4]);
    J.elbowR = V.add(J.shR, V.mul(V.norm([1, .27, -.41]), o.armUpper));
    J.handR = V.add(J.elbowR, V.mul(V.norm([.08 + .38 * x, -.24, 1]), o.armLower));
    [J.elbowL, J.handL] = E.ik3(J.shL, V.add(h, [7, -6.5, 6.1]), o.armUpper, o.armLower, [-1, -1, -.2]);
  } };
/** The special bodies put away their weapons too. A folio grips with a loose gauntlet; the scythe rests against
 * Dan's forearm. The forward knee stays over a planted foot while the tail counterbalances the claw. */
def('moves', 'arm_lock', { word: 'armLock', state: { armLock: .65, seat: 6 }, vs: { seat: 6 }, gives: 'none', rank: 4, like: { pose: 'block' }, rate: [16, 12],
  codex: x => ({ z: 13.4, at: [-1.7 + .7 * x, 0], tilt: [.1 + .52 * x, -.16 * x], shut: .4 + .26 * x, L: [5, 7, 13], R: [10, 1, 17], gripL: 1, gripR: 1, palm: [.4, .1, -.9], quill: [.1, .2, .9], nod: .36 * x, leaves: [1, 1, -2] }),
  dan: x => ({ z: 8.4, at: [-2, 0], tilt: [.04 + .26 * x, .12 * x], feet: [7, 5.2, 0], heel: 17, knees: [1, .3, .5], L: [6, 7, 13, -60, 71], R: [11, 1, 18, 60, 85], nod: .28 * x, jaw: .22 + .42 * x, tail: [1, -5 * x, .6] }) });
function ARM_state(m, i, u) {
  const cue = i && m && m.phase === 'pull' ? ARM_breath(m).high : 0, win = m && m.won * (i ? -1 : 1), up = m && m.down && m.t > .49;
  const t = m && m.punch[i] ? 1 - m.punch[i] / .31 : 1, push = -.65 * ARM_ease(t / .24) + 1.65 * ARM_ease((t - .24) / .34) - ARM_ease((t - .58) / .42);
  const rs = { seat: 6 + 5 * (1 - u), seatBank: m ? m.side * (i ? -1 : 1) * .2 : 0, armLock: u * Math.max(.01, .4 + .5 * push - .32 * cue), expr: up ? win > 0 ? 'smile' : 'wince' : push > 0 ? 'shout' : cue > .35 ? 'surprise' : 'angry' };
  if (up && win > 0) { delete rs.armLock; rs.pose = 'cheer'; }
  return rs;
}
/** The pads are at +/-(-2.4, 3.2). The clasp turns at right angles to their axis. Both forearms are the same
 * length throughout, including at the pin. Do this after BOTH have posed: no lag whichever player's turn came first. */
function ARM_pin(a, u, i, m, sit, cue) {
  const rig = u.rig, J = rig.J, V = E.V3, d = i ? -1 : 1, angle = rig.facing + (rig.spin || 0), k = 1 / Math.hypot(...rig.worldOffset([1, 0, 0])), up = 1 / rig.worldOffset([0, 0, 1])[2], c = Math.cos(angle), s = Math.sin(angle);
  const local = (x, y, z) => { const X = x + a.x - rig.x, Y = y + a.y - rig.y; return [(X * c + Y * s) * k, (Y * c - X * s) * k, (z - rig.z) * up]; };
  const lock = !m || m.phase === 'sit' ? 0 : m.phase === 'grip' ? ARM_ease((m.t - .19) / .36) : m.down ? 1 - ARM_ease((m.t - .36) / .31) : 1;
  const lift = i ? cue : 0, turn = m ? d * m.side : 0, end = m && m.down ? ARM_ease((m.t - .38) / .35) : 0;
  const drag = sit * (1 - end), lean = 2.4 * Math.max(turn, 0) - .9 * lift;
  if (J.tipR) {   // (the chin stays above the grip: bent over as he sits, the crest would be in his own hand)
    const higher = V.mul([-1.55, 0, 1.25], drag);
    for (const j of ['head', 'snout', 'crest', 'neck']) if (J[j]) J[j] = V.add(J[j], higher);
  }
  if (rig instanceof E.Humanoid) {
    const rock = V.mul([lean, .8 * turn, .85 * lift - .18 * lean - 1.5 * Math.abs(turn)], drag);
    for (const j of ['shC', 'shL', 'shR', 'head']) J[j] = V.add(J[j], rock);
  }
  const p = m ? m.side : 0, f = p * 1.49 + (m && m.phase === 'pull' ? Math.sin(a.time * 39) * (game.reduceMotion ? 0 : .017) : 0), shift = Math.sin(f) * 5.45;
  const grip = local(.8 * shift, .6 * shift, ARM_PAD + Math.cos(f) * 5.45), elbow = local(-2.4 * d, 3.2 * d, ARM_PAD);
  const ready = local(-4 * d, 3.2 * d, ARM_PAD + 5.9 + .55 * Math.sin(a.time * 3)), peg = local(-6.5 * d, -6.5 * d, ARM_BOARD + 1.8);
  if (J.elbowR) {
    J.elbowR = V.lerp(J.elbowR, elbow, drag);
    const length = rig.o.armUpper || 7.3, U = V.sub(J.shR, elbow);
    if (V.len(U) > .001) J.shR = V.lerp(J.shR, V.add(elbow, V.mul(V.norm(U), length)), drag);
  }
  J.handR = V.lerp(J.handR, V.lerp(ready, grip, lock), drag); J.handL = V.lerp(J.handL, peg, drag);
  if (J.elbowL) J.elbowL = E.ik3(J.shL, J.handL, rig.o.armUpper || 6, rig.o.armLower || 6, [-1, -1, -.2])[0];
  if (J.tipR) { J.tipR = V.lerp(J.tipR, V.add(J.handR, [-1, 2, -1]), drag); J.tipL = V.lerp(J.tipL, V.add(J.handL, [-4, -5, 1]), drag); }
}
/** The waiting stool, the use that starts a bout, and the press that moves it are the same place. */
function ARM_prompt(a, i) {
  const m = a.match, key = '{key:interact} ';
  if (!m) return key + TX('arm.sit');
  if (!m.p[i]) return key + TX('arm.join');
  if (m.phase === 'sit') return key + (m.p[0].gold < ARM_gold() ? TX('arm.practice') : TX('arm.stake', { gold: ARM_gold() }));
  return key + TX(m.p[1] ? 'arm.watch_pair' : 'arm.watch');
}
TOWN.arm = (L0, add) => {
  if (MOV.off || ED.round || PTY.vs || ED.net) return;
  const v = { x: ARM_X + ARM_SEAT, y: ARM_Y, z: 0, facing: Math.PI, rig: new E.Humanoid({ size: 1.1, seed: 87, build: 'bulky', weapon: null, outfit: 'tunic', hair: 'short', sleeves: 'short', colors: { cloth: '#973234', trim: '#fdd17c', pants: '#384051', boot: '#5c3024', hair: '#361e22', skin: '#d78b64' } }) };
  const a = L0.arm = add({ kind: 'armTable', x: ARM_X, y: ARM_Y, r: 11, solid: true, keep: true, varr: v, time: 0, hop: 0, back: 0, update(dt) { ARM_step(this, dt); }, draw(r) { ARM_draw(this, r); } });
  for (const i of [0, 1]) L0.uses.push({ x: a.x + (i ? ARM_SEAT : -ARM_SEAT), y: a.y, r: 22,
    get label() { return ARM_prompt(a, i); }, get verb() { return TX(a.match ? a.match.p[i] ? a.match.phase === 'sit' ? 'arm.verb.bet' : 'arm.verb.push' : 'arm.verb.join' : 'arm.verb.sit'); },
    can(h) { const m = a.match; return m && m.p[i] === h ? !m.down && !!ARM_sit(h) : ARM_people(h) && (i ? m && m.phase === 'sit' && h !== m.p[0] && h.x >= a.x : !m && h.x <= a.x); }, use: h => ARM_use(a, h, i) });
  L0.uses.push({ x: 307, y: a.y, r: 14, label: '{key:interact} ' + TX('arm.roll'), verb: TX('arm.verb.read'), can: ARM_people,
    use(h) { const q = ARM_record(a); heroNote(h, q ? TX('arm.record', { hero: characterOf(q).name, n: ARM_wins(q) }) : TX('arm.undefeated'), GOLD, 3); } });
  ARM_step(a, 0);
};

/* ---------- the whole of the bout on one table ---------- */
/** Keep the two shoulders and the breathing tell beside the touch buttons. At a short table in
 *  a small room the map itself can be narrower than the screen, so moving the focus alone fails.
 *  Constrain only the horizontal limit, leaving the normal easing and the player's zoom alone. */
function ARM_frame(a, v, b) {
  if (!a.match || !TOUCH.el || SPL.on || ED.heroes.some(h => h.alive && !h.dead && !a.match.p.includes(h))) return;
  const F = UI.frame, W = game.W, room = SPL_clear({ x: F.l, y: F.t, w: W - F.l - F.r, h: game.H - F.t - F.b });
  if (!room) return;
  const x = v.p(a.x, a.y, ARM_PAD)[0] - F.l, half = Math.min((ARM_SEAT + 14) * v.scale + 4, (room[1] - room[0]) / 2);
  const limit = c => clamp(c, x + half - room[1], x - half - room[0]);
  if (b.x1 - b.x0 < W) {
    const c = (b.x0 + b.x1 - W) / 2, shift = limit(c) - c; b.x0 += shift; b.x1 += shift;
  } else { b.x0 = limit(b.x0); b.x1 = limit(b.x1 - W) + W; }
}
/** The feet are at the boards, the two elbows on the red leather. The table uses the same projection as the seated
 * figures, including the height of a shoulder seen from above. No quill, shield or blade through the other face. */
function ARM_draw(a, r) {
  const m = a.match, v = a.varr, K = TOWN.kit, x = a.x, y = a.y, V = E.charView(r.view), z = V.scale;
  if (!r.visible(x, y, 0, 70, 46, 54)) return;
  const q = m && m.phase === 'pull' ? ARM_breath(m) : { hot: false, high: 0 };
  const west = m && m.p[0], east = m && m.p[1] || v;
  r.shadow(x, y, 14, .52); for (const u of [west, east, east !== v && v]) if (u) r.shadow(u.x, u.y, 6, .36);
  L.add(x, y, 14, 52, .56 + q.high * .11, { color: '#ffd5a4' });
  if (west) L.add(x - 27, y - 9, 20, 52, .46, { color: '#ffe6b6' });
  r.actor(x, y, 0, (g, ox, oy) => {
    const W = (dx, dy, h = 0) => { const p = V.p(dx, dy, h); return [ox + p[0], oy + p[1]]; }, rr = { w: W, view: V };
    const box = (...args) => K.obox(rr, g, ...args), post = (...args) => K.cyl(rr, g, ...args);
    for (const d of [-1, 1]) {
      post(d * ARM_SEAT, 0, 0, 6, 4.6, '#69372a', { bands: [1, 4.7], band: '#c5924e', top: '#a44038' });
      for (const e of [-1, 1]) box(6 * d, 8 * e, 0, 9, 1.4, 1.4, 0, null, '#72452d', { grain: 2 });
    }
    box(0, 0, 8, ARM_BOARD, 8.6, 11, 0, '#9f5d38', '#603329', { grain: 2 });
    box(0, 0, ARM_BOARD, 11.2, 8, 5.9, 0, '#712539', '#ba7c43');
    for (const d of [-1, 1]) {
      box(-2.4 * d, 3.2 * d, 11.2, 11.6, 2, 1.9, 0, '#c45b40', '#804427');
      post(-6.5 * d, -6.5 * d, ARM_BOARD, 14.2, 1.2, '#bd7842', { top: '#ffda81' });
      const b = (a.hop > 0 ? Math.sin(a.hop / (a.hop > .3 || (m && m.down) ? .44 : .3) * Math.PI) : 0) * (d > 0 ? 4 : 6);
      const mx = d * 3, my = d * 8.4, mz = ARM_BOARD + b;
      post(mx, my, mz, mz + 3.7, 1.65, '#a86530', { top: '#ffe7ae', bands: [mz + .7, mz + 2.8], band: '#f3bd64' });
      const H = W(mx + d * 1.8, my, mz + 1.9); px.disc(g, H[0], H[1], z, '#c68c48');
    }
    if (m && m.paid) post(0, -8.5, ARM_BOARD, ARM_BOARD + 1.6, 1.5, '#d58930', { top: GOLD });
    const player = u => {
      if (!u) return;
      const rig = u.rig, p = W(u.x - x, u.y - y), o = rig.o, weapon = o.weapon, off = o.off, cheek = o.cheat;
      o.weapon = o.off = null; o.cheat = 0;   // (the cheat turns each to the camera: it would turn the hands too)
      try { rig.draw(g, p[0], p[1], V); if (u.drawExtra) u.drawExtra(g, p[0], p[1], V); }
      finally { o.weapon = weapon; o.off = off; o.cheat = cheek; }
      if (u === v && east === v && !a.back) {
        const J = rig.J, at = j => { const t = rig.worldOffset(j); return W(u.x - x + t[0], u.y - y + t[1], t[2]); };
        const e = at(J.elbowR), w = at(J.handR), cuff = at(E.V3.lerp(J.shR, J.elbowR, .52));
        px.line(g, cuff[0], cuff[1], e[0], e[1], '#743335', 4.6 * z); px.line(g, cuff[0], cuff[1], e[0], e[1], '#c97554', 3.2 * z); px.disc(g, cuff[0], cuff[1], 2.2 * z, '#ffe4ae');
        px.line(g, e[0], e[1], w[0], w[1], '#80312d', 3.85 * z); px.line(g, e[0], e[1], w[0], w[1], '#e9a476', 2.65 * z); px.disc(g, w[0], w[1], 1.8 * z, '#eeb287');
      }
    };
    if (east !== v) player(v);
    player(west); player(east);
    if (m && west && m.tide && m.phase !== 'grip' && (!m.down || m.t < .46)) {
      const [X, Y] = W(...west.rig.hand('R').map((n, i) => n - [x, y, 0][i]));
      px.disc(g, X, Y, z * 2.7, '#361728'); px.disc(g, X, Y, z * 1.75, '#d99b6c');
      for (const d of [-1, 0, 1]) px.line(g, X - 1.5 * z, Y + d * z, X + z, Y - z + d * z, d === 1 ? '#9f593a' : '#ffe7b3');
    }
    if (m && m.won && m.t > .16 && m.t < .34 && !game.reduceMotion) {
      const p = W(4.4 * m.won, 3.3 * m.won, ARM_PAD), out = (m.t - .16) / .18;
      for (let j = 0; j < 6; j++) {
        const a0 = j * Math.PI / 3, dx = Math.cos(a0) * z, dy = Math.sin(a0) * z;
        px.line(g, p[0] + dx * (3 + 6 * out), p[1] + dy * (3 + 6 * out), p[0] + dx * (7 + 2 * out), p[1] + dy * (7 + 2 * out), out > .5 ? '#ffaf48' : '#fff4c5', z);
      }
    }
    if (q.high > 0) {
      const p = W(v.x - x, v.y - y, m.p[1] ? 33 : 29), h = 5 * q.high;
      for (const d of [-1, 1]) {
        const X = p[0] + d * (1 + h) * z;
        px.line(g, X, p[1] + z, X + d * 2 * z, p[1] - 2 * z, q.hot ? '#ffe69a' : '#bb7a42', z);
      }
    }
  }, { own: true, bias: m ? 36 : 4, gives: !m });
  const champ = ARM_record(a);
  r.queue(316, y, 0, g => {
    const p = r.w(316, y, 16 * MOV_tall(r.view)), w = 24, tx = Math.round(p[0]), ty = Math.round(p[1]);
    px.rect(g, tx - w - 1, ty - 9, 2 * w + 2, 19, '#321821'); px.rect(g, tx - w, ty - 8, 2 * w, 16, '#ad6841');
    px.rect(g, tx - w + 1, ty - 7, 2 * w - 2, 14, '#603327'); px.rect(g, tx - w + 2, ty - 6, 2 * w - 4, 12, '#452027');
    const opts = { align: 'center', font: 'tiny', outline: '#341a18' }, ink = champ ? GOLD : '#d4aa75';
    E.font.text(g, champ ? CAPS(characterOf(champ).name) : TX('arm.name'), tx, ty - 6, ink, opts);
    E.font.text(g, champ ? String(ARM_wins(champ)) : TX('arm.title'), tx, ty + 1, '#fff4c6', opts);
    for (const d of [-1, 1]) { px.disc(g, tx + d * (w - 2), ty - 5, 1, ink); px.disc(g, tx + d * (w - 2), ty + 5, 1, ink); }
  }, { gives: true });
  if (UI_bare() || !m || m.phase !== 'pull') return;
  const keys = m.p.filter(h => h && viewHeroes(r).includes(h));
  if (!keys.length) return;
  r.overlay(g => {
    const [xx, yy] = r.w(x, y, 0), X = Math.round(xx), Y = Math.round(yy + V.bz * 33) - 6;
    px.rect(g, X - 20, Y - 2, 41, 5, '#211426'); px.rect(g, X - 19, Y - 1, 39, 3, '#752e29');
    px.rect(g, X - 19, Y - 1, Math.round(39 * m.tide.left), 3, seatColor(west)); px.rect(g, X, Y - 3, 1, 7, GOLD);
    px.disc(g, X + Math.round(m.side * 18), Y, 2, '#fff6d0');
    if (q.hot && keys.some(h => !m.used[m.p.indexOf(h)])) EXE_caps(g, X, Y - 12, keys.filter(h => !m.used[m.p.indexOf(h)]).map(h => ({ h, s: EXE_cap(h), col: GOLD })), 'hand');
  });
}
