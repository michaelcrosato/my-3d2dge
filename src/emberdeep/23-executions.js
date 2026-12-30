/* =============================================================================
 * EXECUTIONS AND TAKEDOWNS: a foe near its end goes to its knees, and the use button finishes it, by the place, by what he has in his hand and by
 * what it is (docs/HANDOFF-HANDS.md, A2; DESIGN.md, Hands: finishers and the throw). The engine's pairs (section 26: E.pairFor, E.Action on two bodies).
 *
 * 1. THE REEL. A foe a hero's blow staggers (knockback, a stun) or crits at or under TUNE.exeLife of its life (an elite at 60% of it) can be had for
 *    TUNE.exeWindow seconds: m.reelT, the act 'reeling' (30-foe-acts.js). Its mind stops, its guard is down and it sways on its knees, so the offer is in
 *    its body; a beast shows it as it can (a slime sags, a crawler's legs give, what flies falls to the floor). The one the button would take now (the
 *    nearest in reach that he sees, E.targets) has the key itself over its head, and no line stands at the foot of the screen. Where that would go
 *    out of sight or behind the controls, the arrow beside the key points to the foe instead (EXE_sign). Frozen solid, any foe at
 *    or under TUNE.exeFrozen of its life can be had too, for as long as it is ice. The press cuts a swing or a cast short, as a roll does: a player who holds the attack button down is always in one.
 *    With a player at the controls, blows, shots, burns and aim pass it by for the first TUNE.exeGrace seconds there, even if
 *    it has been laid flat. If it went down out of reach, count from the first offer too. In reach of a guest, allow for the trip
 *    there and back (netKneeDelay). The key still takes it. A body thrown at it still strikes it. The reel itself ends as before.
 * 2. ONE GRAB, TWO ENDS. The press begins the same grab for both (23b-throw.js): let go by its end, and he finishes it; still down, and it goes up over
 *    his head, to be hurled. What is too heavy for that, and what does not know of him ('silent': a Warden, or a person of a pack at rest, from behind; one that sleeps, from
 *    any side: 33a-at-rest.js), is finished at once. A foe on its
 *    knees stays there till his hand has it, and is hauled up by it (the engine's knees: true). Where one of the two would stand right before the other
 *    for whoever looks on, he steps round it as he takes it (EXE_aside).
 * 3. A FINISHER is def('finishers', id, { ... }) (23a-finishers.js has them all), chosen as he presses by the place, the foe and the weapon:
 *      kind       'finish' (left out) or 'silent';  who, not: heroes' ids, only his or never his;  bodies: ['rig'] (a person's: left out), 'blob', 'crawler', 'worm', 'eye'
 *      pair       the entry of E.ACTIONS it plays, on the two of them. It has a beat named strike and one named recover (section 26)
 *      fits(h, m, at)   how it would be done here: { k: how well it fits, the higher the sooner, o: the action's options, and more of your own }, or null. at: what is
 *                 about the two (EXE_about), each thing looked up once: ang, d, arms ('short', 'long', 'great', 'staff', 'bare', or the hero's id), lies, frozen, big, two
 *                 (another that reels, beside it), behind (its back is to him), knees (it is on its knees: the engine's option of that name), aside (he steps round it, for
 *                 one would stand before the other: ang is that way), pair(name) (the engine's answer for that one here, every step of it tried on the level's map), edge, thing, whole (it is
 *                 to be played whole for the foe's own sake: 4)
 *      two        true: it needs the second one that reels (at.two), its o.and
 *      place      true: it uses the place, so it is played whole, and its word stands over him (execution.word.<id>);  whole: true: that alone
 *      boss       true: a boss's own last blow (35b-giants.js), by its kinds: nobody else is ever finished by it
 *      kicks      true: its body is let go of as it leaves his foot, and flies as any thrown one does (23b-throw.js THR_fling: to, far, hits, of fits' answer): it dies on what it meets
 *      speed (1), quick (1.2)   how fast it is played whole, and short;  until: the beat from which a stick that is held ends one played whole (left out: the one after the strike)
 *      strike(x), rest(x), slays(x, v), slain(x, v)   more that happens as the blow lands, as the body has come to rest, just before v dies of it, and just after. x: { h, m, F, A (the action),
 *                 long, at, way, all: them, and more of fits' answer };  clean: true: no blood
 *      his(x, A)  words of a body of its own (Codex's codexPose, Dan's dan), laid over the pair's for him;  lies: { dieBy: 'stiff' }: how the body goes down by itself, where the pair does not lay it
 *      goes(x)    more of it as it goes, each step of his;  late: true: it dies as he is off it, not as the blow lands;  over: true: he is drawn before it all the while
 *      sounds     [[a sound of hnd_*, its volume, its pitch], ...] at the strike (a blade goes in);  shake (4)
 *      wear       a beast's picture meanwhile, by its body: { blob: (m, u) => words }, u the share of the whole;  kinds: ['bat']: those kinds' alone
 *    Never the last one again while another fits, and those before it gladly not (h.EXE_last); the silent ones go by how it rests alone.
 * 4. SHORT BY RULE, LONG BY MERIT. A plain one is his grab and the blow: as it has landed he is his own man again, and the body falls by itself. It is played whole,
 *    slowed a little, for an elite, for the last of a pack, for the first of its kind in a depth and where the place is used; and from the blow on a roll or a skill's
 *    press cuts that short too, and the stick or a key held down as the body falls. The foe dies as the blow lands (its loot, its experience, TUNE.exeHeal of his life and a roll back with it), and its body
 *    plays the rest of the fall as a corpse (EXE_falls), lying as it was left: m.lies { paired } says how (another part may set lies { dieBy, lie } before a blow of its
 *    own; a person's body alone: a slime trodden on or flung to its death says EXE_flat, and is a splat; a burrower thrown down EXE_down). In a shared world it dies as it comes to rest, so that every copy sees the fall by its record.
 *    He is untouchable while it lasts. From the press on the foe is his: the act 'finished' has its body, so nothing moves it off its mark, no blow staggers it, and
 *    what it was about is over. No blow but his reaches it either (noHit), nor on its way from his boot or his hands (23b-throw.js): he goes on fighting, and so do
 *    his friends. A kick cut short from the blow on sends it off there and then (EXE_leaves). What you add here, try with the attack held down, clicked eight times a second, and a
 *    roll at the blow (tools/hands/pressed.mjs).
 *    A pack that stands before the two is seen through as long as it lasts (EXE_clears), and what stands on top of one played whole is shoved off.
 * 5. THE NOISE. An execution carries 110 units, a takedown 40: monsters that hear it (E.hears, halved through a wall) wake with their packs; a mind of its own
 *    (o.hear(k, noise): the Warden's) is told instead.
 * BUS 'execute' { h, m, kind, how: the finisher's id }. The autopilot takes every one it can, by any of them. exeStart(h, m, kind, how): how [twice the finisher's number, and 1 where it is
 * played whole; which way (an angle)], for another copy of a shared world; it stays on the action. With ?moves=off all of it is as it was: the leap, a person's body alone, the line at the foot, the outline that
 * flickers. Private names start with EXE_. Its words are lines (23-executions.lines.json: execution.*, and its tips' tip.silent.*, tip.finish.*).
 * ============================================================================= */
REG.finishers = {};   // (this part's registry: def('finishers', ...))
/** range, noise: by kind; told: the tips asked for; force: a finisher's id tests and films want; kept: how many of the last ones are held back; wait: how long a press made in the middle of a swing waits for its end (s) */
const EXE = { range: { finish: 40, silent: 22 }, noise: { finish: 110, silent: 40 }, told: {}, force: null, kept: 3, wait: .3 };
/** A clip's pilot presses the keys himself. Neither that nor the Gallery's rehearsal spends a lesson or
 *  counts toward the three finishes before the throw tip. A player's own finishes count even in the quiet opening. */
const EXE_learns = h => !ED.demo && ED.mode !== 'gallery' && !HUB.active && HND_hand(h);
/** the bodies that are no person's and can reel (their words: 30-foe-acts.js, 2) */
const EXE_BEASTS = { blob: true, crawler: true, worm: true, eye: true, wisp: true }, EXE_RIG = ['rig'];
/** how foe m's body is built, where it is one that can reel and be finished ('rig': a person's), else null: a flame, a swarm's small fry, a straw dummy. With the moves off a person's alone */
const exeBody = m => m.rig instanceof E.Humanoid ? 'rig' : !MOV.off && EXE_BEASTS[m.build] && (m.mass || 1) >= .5 ? m.build : null;
/** how foe m lies on the floor ('back', 'face', 'left', 'right'), where something has laid it there and it has not got up yet; else null. m.lying says it where the act that has it does (null as it gets up, 'seat' against a wall) */
const EXE_lies = m => (!m.act ? null : RST_sits(m) === 'lies' ? 'left' /* not words */ : m.act.rank === 6 ? m.act.lies || null : m.act.rank !== 3 || m.act.name === 'reeling' ? null : m.lying !== undefined ? (m.lying === 'seat' ? null : m.lying) : (m.lies && m.lies.lie) || 'back');
/** does its own mind carry it off the floor (wings, a slime's hop) */
const EXE_lifts = m => !!m.canFly || m.arch.ai === 'pouncer';
/** what E would do to monster m now: 'silent' (a takedown from behind), 'finish' (an execution) or null */
function exeKind(h, m) {
  if (m.boss) return !MOV.off && m.alive && !m.exeBy && m.act && m.act.name === 'last' ? 'finish' : null;   // (a boss, on its knees at its last: 35a-boss-rides.js)
  if (!m.alive || m.spawnT > 0 || m.exeBy || m.boss || m.arch.bossBody || m.air || (m.act && m.act.rank >= 4) || !exeBody(m)) return null;
  if (MOV.off ? m.canFly || (m.z || 0) > 2 || m.st.freeze : m.falling || m.untargetable || ((m.z || 0) > 2 && !EXE_lifts(m))) return null;
  if ((m.arch.takedown ? !m.alarmed : m.build === 'rig' && RST_still(m)) && (EXE_turned(h, m) || RST_sleeps(m))) return 'silent';   // from its back (more than ~110 degrees off its facing); one that sleeps from any side (33a-at-rest.js)
  return m.reelT > game.time || (m.st.freeze && m.hp <= m.maxHp * TUNE.exeFrozen * (m.elite ? .6 : 1)) ? 'finish' : null;
}
/** is he in the middle of a blow or a cast that the button may cut short, as a roll does (a player's own: the autopilot finishes its swing, as ever). A channel he holds (Whirlwind) ends with it too, as with a roll; its key still down, he goes on spinning after */
const EXE_cuts = h => { const a = h.act; return !MOV.off && !!a.skill && a.cancel === true && (!a.hold || HND_hand(h)) && !(h.z > 2) && !(h.bot && !h.bot.manual); };
/** On the host another device supplies a player's keys even for a pilot (netExtra, 98-net.js). */
const EXE_hand = h => HND_hand(h) && h.net?.extra?.v !== 'b';
const EXE_player = h => h.alive && !h.dead && EXE_hand(h);
const EXE_grants = () => !MOV.off && !PTY.vs && TUNE.exeGrace > 0 && ED.heroes.some(EXE_player);
/** The reach of the use button. Only a player's finish follows the hero's row. A takedown from behind,
 *  a boss at its last and the pilot (including a clip run by its own buttons) keep their own distances. */
function EXE_reach(h, kind = 'finish', m = null) {
  if (m?.boss) return BRD_K.reach;
  if (kind !== 'finish' || MOV.off || PTY.vs || !EXE_hand(h)) return EXE.range[kind];
  return characterOf(h).finishes ?? EXE.range.finish;
}
/** The extra reach is a glide on open ground. Across a rift the grab instead caught the lip and left
 *  the foe alive. Check the lane both for the key and on the host. Ordinary close pairs are unchanged. */
function EXE_within(h, m, reach, slack = 0, d = Math.hypot(m.x - h.x, m.y - h.y)) {
  const r = m.r || 0, L0 = ED.L;
  if (d > reach + r + slack) return false;
  if (m.boss || reach <= EXE.range.finish || d <= EXE.range.finish + r || !L0?.map) return true;
  const n = Math.ceil(3 * d / T16), dx = (m.x - h.x) / n, dy = (m.y - h.y) / n;
  for (let i = 1; i < n; ++i) if (!botWalkable(L0, h.x + dx * i, h.y + dy * i)) return false;
  return !L0.things?.some(t => t.solid && !t.dead && EXE_on(h, m, t, (t.r || 5) + h.r * .7));
}
/** the monster E would take now (the nearest in reach that the hero sees; an execution leaps further than a takedown
 *  creeps): { m, kind }, or null */
function exeTarget(h, was = null) {
  if (!h || !h.alive || h.dead || h.dodgeT > 0 || (h.act && !h.act.free && !EXE_cuts(h)) || h.potionT > 0) return null;
  const L0 = ED.L, old = h.bot && !h.bot.manual && !h.bot.show, reach = EXE_reach(h);
  const near = E.targets(h, ED.foes, { range: ED.boss ? Math.max(reach, BRD_K.reach) : reach, sight: L0 && L0.map, filter(m) {
    const d = Math.hypot(m.x - h.x, m.y - h.y), k = d <= (m.boss ? BRD_K.reach : reach) + m.r ? exeKind(h, m) : null;
    if (!k || (old && (m.boss || m.build !== 'rig' || RST_still(m) || (k === 'finish' && m.st.freeze)))) return false;
    // A blow can still be carrying it out of reach. Don't flash a new sign over a body sliding away
    // faster than he can follow. A sign already up stays for as long as the press can still reach it.
    if (k === 'finish' && !m.boss && m.act?.EXE_grace && was?.m !== m && EXE_hand(h) && d > 0) {
      const away = (m.vx * (m.x - h.x) + m.vy * (m.y - h.y)) / d;
      if (d + away * EXE.wait > reach + m.r) return false;
    }
    return EXE_within(h, m, k === 'finish' && !m.boss ? reach : EXE_reach(h, k, m), 0, d);
  } });
  let q = FRD_target(h, near);   // (over a fallen friend the key moves to the foe he points at, or to his friend)
  // Two bodies can slide past one another in a single frame. Keep the key while he reads it, then
  // follow the same distance rule as other uses. Both choices still have to be in reach and visible.
  if (q && was?.kind === 'finish' && q.target !== was.m && !q.target.boss && !was.m.boss &&
      !MOV.off && TUNE.exeGrace > 0 && EXE_hand(h) && !FRD_wants(h) && exeKind(h, q.target) === 'finish') {
    const held = near.find(p => p.target === was.m);
    if (held && (was.m.act?.EXE_grace || held.d < q.d + HND_K.keep) && exeKind(h, was.m) === 'finish' &&
        FRD_points(h, q.target) <= FRD_points(h, was.m)) q = held;
  }
  return q ? { m: q.target, kind: exeKind(h, q.target) } : null;
}
/** a monster hears a noise of strength k (E.hears): a mind of its own is told, any other wakes with its pack */
function hearNoise(o, noise, k) {
  if (o.hear) { o.hear(k, noise); return; }
  if (o.ai.aware) return;
  o.ai.aware = true; for (const q of ED.foes) if (q.pack && q.pack === o.pack) q.ai.aware = true;
  if (game.time - (AI.alertT || -9) > .6) { AI.alertT = game.time; P.text(o.x, o.y, (o.z || 0) + (o.head || 24) * (o.scale || 1) + 8, '!', '#ff6a5a', { scale: 2 }); sfx('blip', { vol: .5, pitch: .7 }); }
}
/** every monster in earshot of a noise { x, y, z, loud } hears it */
function makeNoise(noise, except) {
  const map = ED.L && ED.L.map; let n = 0;
  for (const o of ED.foes) { if (o === except || !o.alive || o.spawnT > 0) continue; const k = E.hears(o, noise, map); if (k > .05) { hearNoise(o, noise, k); n++; } }
  return n;
}

/* ---------- reeling: a heavy hit near the end of its life opens a foe up ---------- */
BUS.on('hit', e => {
  const m = e.tgt, s = e.src, hit = e.hit;
  if (!m || m.team !== 'foe' || !m.alive || m.hp <= 0 || !s || s.team !== 'hero' || TUNE.exeLife <= 0 || m.boss || m.arch.bossBody || !exeBody(m)) return;
  if (m.hp > m.maxHp * TUNE.exeLife * (m.elite ? .6 : 1) || !((hit.kb || 0) > 20 || hit.stun || hit.crit)) return;
  if (!(m.reelT > game.time)) P.ring(m.x, m.y, 3, 16, '#ffb04a', .3);   // (it starts to reel)
  m.reelT = game.time + TUNE.exeWindow;
});
// 'exeReel', a held pose of this game's own: on both knees, sat back on its heels, the trunk going round over them and the head after it, its arms hanging and what it holds dragged along the floor
E.Humanoid.pose('exeReel' /* not words */, (J, w, rig) => {
  const o = rig.o, sh = o.shoulderHalf, a = rig.t * 3.4, c = Math.cos(a), n = Math.sin(a), hz = o.legUpper * .42 + 1.4, hx = -o.legUpper * .72, sx = hx + 1.8 + 1.3 * c, sy = 2.1 * n, sz = hz + o.torso - .7 - .4 * c, hb = o.hipHalf;
  const T = { hipC: [hx, .3 * n, hz], hipL: [hx, .3 * n - hb, hz], hipR: [hx, .3 * n + hb, hz], kneeL: [hx + o.legUpper * .88, -hb - 1.1, 1.1], kneeR: [hx + o.legUpper * .88, hb + 1.1, 1.1], footL: [hx - 1.2, -hb - .5, .7], footR: [hx - 1.2, hb + .5, .7],
    shC: [sx, sy, sz], shL: [sx + .3, sy - sh, sz - .5 + .7 * n], shR: [sx - .3, sy + sh, sz - .5 - .7 * n], head: [sx + 1.4 + 1.2 * Math.cos(a - .7), sy + 1.7 * Math.sin(a - .7), sz + o.neck + o.headR - 1.5] };
  for (const [k, s] of [['L', -1], ['R', 1]]) { const S = T['sh' + k], H = T['hand' + k] = [S[0] + 2.2 - .5 * c, S[1] + s * 1.6, Math.max(1.6, S[2] - (o.armUpper + o.armLower) * .93)]; T['elbow' + k] = [(S[0] + H[0]) / 2 - .7, (S[1] + H[1]) / 2 + s * .8, (S[2] + H[2]) / 2]; }
  for (const q in T) if (J[q]) J[q] = E.V3.lerp(J[q], T[q], w);
  if (J.bladeDir) J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [.86, .42, -.16], w));
});
/** what its own mind held up comes down out of the air as that stops: so fast a second, to so high over the floor */
const EXE_DROP = 70, EXE_LOW = { eye: 5, wisp: 5 };
/** a beast's words as it reels (fn, by its own clock); over its last tenth none, and it gathers itself */
const EXE_woozy = (m, u, fn) => (u < .9 ? fn(game.time + m.ph) : { hurt: 1 });
def('foeActs', 'reeling', { rank: 3, noMind: true,
  update(dt, m, a) {
    a.u = clamp(1 - (m.reelT - game.time) / TUNE.exeWindow, 0, 1); const low = EXE_LOW[m.build] || 0;
    if (!m.air && m.z > low && EXE_lifts(m)) { m.z = Math.max(low, m.z - EXE_DROP * dt); if (m.z === low) { P.dust(m.x, m.y, 0, 4, { speed: 30 }); sfxAt('hnd_body_soft', m, { vol: .5, pitch: 1.4 }); } }
    return m.reelT > game.time && !m.exeBy;
  },
  wear: { rig: (m, u) => (u < .9 ? { pose: 'exeReel', expr: 'wince' } : { expr: 'wince' }),
    blob: (m, u) => EXE_woozy(m, u, t => ({ squash: -.26 + .1 * Math.sin(t * 5), squint: true, look: [Math.cos(t * 3.4) * 30, Math.sin(t * 3.4) * 30], flap: .35 + .35 * Math.sin(t * 17), walk: 0 })),
    crawler: (m, u) => EXE_woozy(m, u, t => ({ crouch: 1, curl: .34 + .1 * Math.sin(t * 7), hurt: 1, fang: .4 })), worm: (m, u) => EXE_woozy(m, u, t => ({ jaw: .55 + .3 * Math.sin(t * 5), sway: [Math.cos(t * 3.4) * 9, Math.sin(t * 3.4) * 9] })),
    eye: (m, u) => EXE_woozy(m, u, t => ({ charge: 0, look: [m.x + Math.cos(t * 6) * 40, m.y + Math.sin(t * 6) * 40, 20 + 20 * Math.sin(t * 4)] })) } });
/** The protection belongs to one reel, from the step it can first be taken on the floor. A chill or stun
 *  cannot stretch it. Remember what the act said before it so the opening's own signs are left alone. */
function EXE_spare(m, on) {
  const a = m.act; if (!a || a.rank !== 3) return;
  if (on && !a.noHit) { a.EXE_grace = true; a.EXE_hidden = a.noTarget; a.noHit = a.noTarget = true; }
  else if (!on && a.EXE_grace) { a.EXE_grace = false; if (!(m.OPN_t > ED.t)) { a.noHit = false; a.noTarget = a.EXE_hidden; } }
}
/** the reel of every foe that can be had, each step: it goes to its knees as soon as nothing else has its body and it stands on a floor. With the moves off its outline flickers, as it did */
function EXE_reels() {
  if (MOV.off) { for (const m of ED.foes) if (m.reelT > game.time && m.alive && !m.exeBy && Math.floor(game.time * 8) % 2) m.rimT = Math.max(m.rimT || 0, 1 / 60); return; }   // (a glory-kill flash)
  if (ED.net === 'client') return;   // (it comes with the host's word)
  const grace = EXE_grants();
  for (const m of ED.foes) {
    if (!(m.reelT > game.time) || !m.alive || m.exeBy || m.spawnT > 0) {
      if (m.EXE_until !== undefined) { m.EXE_until = undefined; m.EXE_read = false; EXE_spare(m, false); }
      continue;
    }
    const down = !m.air && !m.falling && !m.st.freeze && (!(m.z > 0) || EXE_lifts(m));
    if (down && (!m.act || m.act.rank < 3)) {
      MOV.applied = true; if (foeAct(m, { name: 'reeling' }) && m.build === 'rig') { P.dust(m.x, m.y, 0, 5, { speed: 26 }); sfxAt('hnd_kneel', m, { vol: .7, pitch: clamp(1.15 / (m.rig.o.size || 1), .6, 1.1) }); }
    }
    if (m.act?.rank !== 3 || m.boss || (m.OPN_spared && (!m.OPN_t || m.OPN_t > ED.t))) continue;
    if (grace && down && m.EXE_until === undefined) { m.EXE_until = ED.t + TUNE.exeGrace + netKneeDelay(m); MOV.applied = true; }
    EXE_spare(m, grace && ED.t < m.EXE_until);
  }
}

/* ---------- what is about the two of them, and which finisher that calls for ---------- */
/** the family of what he strikes with: 'short', 'long', 'great', 'staff', 'bare'; a hero with no person's body: his id */
const EXE_arms = h => (!(h.rig instanceof E.Humanoid) ? h.character : h.rig.o.weapon === 'staff' ? 'staff' : !h.rig.o.weapon ? 'bare' : (n => (n <= 9 ? 'short' : n >= 14 ? 'great' : 'long'))(h.rig.o.bladeLen || 11));
/** fn() with foe m as tall as it stands: the engine measures whoever has no person's figure by his r and his h (section 26). h: the hero who has it up over his head, where his is none either (Codex, Dan): so tall that the
 *  engine's hands over a head are where his own are (EXE_OVER), or what they hold leaps from the one place to the other */
function EXE_measured(m, fn, h = null) { const T = []; if (!(m.rig instanceof E.Humanoid)) T.push([m, (m.head || 20) * (m.boss ? 1 : m.scale || 1)]); if (h && !(h.rig instanceof E.Humanoid)) T.push([h, 32 * (characterOf(h).aloft || (h.head || 26) + 4) / EXE_OVER]); if (!T.length) return fn(); const was = T.map(([u]) => u.h); for (const [u, k] of T) u.h = k; try { return fn(); } finally { T.forEach(([u], i) => { if (was[i] === undefined) delete u.h; else u.h = was[i]; }); } }
/** how high over the floor the engine's figure of its own size (32) has both hands over its head */
const EXE_OVER = 29;
/** no person's body: struck, trodden on and thrown by its r and its h */
const EXE_lump = m => (m.rig instanceof E.Humanoid ? null : { lump: true });
/** has foe m its back to hero h */
const EXE_turned = (h, m) => Math.abs(E.angDiff(m.facing, angTo(m, h))) > 1.9;
/** room for a body so wide at (x, y): open floor, and nothing solid on it */
const EXE_open = (L0, x, y, r) => { const q = { x, y, r, z: 0 }; if (!botWalkable(L0, x, y)) return false; L0.map.collide(q); return Math.hypot(q.x - x, q.y - y) < .5 && !MOV_solidAt(L0, x, y, r * .7); };
/** may he stand behind foe m to send it off that way (an angle): the way round to there is open floor */
function EXE_behind(h, m, a) {
  const L0 = ED.L, R0 = m.r + 9, x = m.x - Math.cos(a) * R0, y = m.y - Math.sin(a) * R0; if (!L0 || !L0.map) return true;
  return EXE_open(L0, x, y, h.r - 1) && EXE_open(L0, (x + h.x) / 2, (y + h.y) / 2, h.r - 1.5);
}
/** the way the two are laid (from him to it): straight, but where one of them would stand right before the other for whoever looks on, EXE_ASIDE.near of that line; then he steps round it by so much more, on the side he is on
 *  already or the other, if there is room. (Nobody saw the blow: it was behind his back, or he behind his foe) */
const EXE_ASIDE = { near: .55, by: .8 };
function EXE_aside(h, m) {
  const a = Math.hypot(m.x - h.x, m.y - h.y) > .5 ? angTo(h, m) : h.facing, v = game.view, to = Math.atan2(v.fy, v.fx), over = E.angDiff(to, a), mid = Math.abs(over) < 1.57 ? to : to + Math.PI, off = E.angDiff(mid, a); if (Math.abs(off) > EXE_ASIDE.near) return a;
  for (const s of off < 0 ? [-1, 1] : [1, -1]) if (EXE_behind(h, m, mid + s * EXE_ASIDE.by)) return mid + s * EXE_ASIDE.by; return a;
}
/** the angles about the way from him to it that he may send it off by, the straightest first */
const EXE_FAN = [0, .3, -.3, .6, -.6, .9, -.9, 1.2, -1.2];
/** is foe m, which can be had, on its knees now (over the last of its reel it gathers itself) */
const EXE_knelt = m => m.build === 'rig' && !!m.act && m.act.name === 'reeling' && m.act.u < .9;
/** what is about hero h and foe m as he takes it, for a finisher's fits: way: an angle told already (another copy's), which it keeps to */
function EXE_about(h, m, kind, way) {
  const L0 = ED.L, map = L0 && L0.map, d = Math.hypot(m.x - h.x, m.y - h.y), to = d > .5 ? angTo(h, m) : h.facing, ang = way !== undefined || kind === 'silent' || !d ? to : EXE_aside(h, m), once = {}, one = (k, fn) => (k in once ? once[k] : (once[k] = fn()));
  const from = ang === to ? h : Object.assign(Object.create(h), { x: m.x - Math.cos(ang) * d, y: m.y - Math.sin(ang) * d });   // (he, once he has stepped round it)
  const at = { kind, way, d, ang, map, L0, body: exeBody(m), arms: EXE_arms(h), aside: ang !== to, knees: EXE_knelt(m), lies: EXE_lies(m), frozen: !!m.st.freeze, fan: way === undefined ? EXE_FAN.map(q => ang + q) : [way], big: m.rig instanceof E.Humanoid && (m.rig.o.size || 1) >= 1.3,
    /** its back was to him as he took hold of it */
    behind: EXE_turned(h, m),
    get two() { return one('two', () => (at.body !== 'rig' || at.big || at.lies || at.frozen ? null : ED.foes.filter(q => q !== m && q.rig instanceof E.Humanoid && (q.rig.o.size || 1) < 1.3 && !q.st.freeze && !EXE_lies(q) && exeKind(h, q) === 'finish' && Math.hypot(q.x - m.x, q.y - m.y) < 28 && Math.hypot(q.x - h.x, q.y - h.y) < 54)[0] || null)); },
    get pairs() { return one('pairs', () => (map ? EXE_measured(m, () => E.pairFor(from, m, Object.assign({ map, view: game.view, all: true, reach: m.boss ? 70 : Math.max(70, EXE_reach(h, kind) + m.r) }, at.two ? { and: at.two } : null, at.lies ? { down: true } : null, at.knees ? { knees: true } : null, EXE_lump(m)))) : [])); },
    /** the engine's answer for one of its pairs here, or null: { name, o } */
    pair: name => at.pairs.find(p => p.name === name && !p.tight) || null,
    /** the nearest drop, deep water or lava he could send it into: { a, d, tag }, or null */
    get edge() { return one('edge', () => EXE_edge(h, m, at)); },
    /** the best of the level's things for a body to be sent at: { t, a, d }, or null */
    get thing() { return one('thing', () => EXE_thing(h, m, at)); } };
  return at;
}
const EXE_FALLS = { pit: true, deep: true, lava: true };
function EXE_edge(h, m, at) {
  if (!at.map || !at.map.floorTags || m.canFly) return null; let best = null;
  for (const a of at.fan) for (let d = 4, c = Math.cos(a), s = Math.sin(a); d <= 44 && (!best || d < best.d - 6); d += 4) {
    const x = m.x + c * d, y = m.y + s * d; if (at.map.solidAt(x, y) || MOV_solidAt(at.L0, x, y, m.r * .5)) break; const tag = at.map.floorAt(x, y); if (!EXE_FALLS[tag]) continue;
    if (EXE_FALLS[at.map.floorAt(x + c * 9, y + s * 9)] && EXE_behind(h, m, a)) best = { a, d, tag }; break;
  }
  return best;
}
/** what a body sent at it sets off: how gladly he sends one there, and how near he may stand to it (a kind of another part's says the first itself: takes) */
const EXE_TAKES = { keg: [5, 44], vent: [4, 30], rime: [4, 0], nest: [3.5, 0], pylon: [3.5, 0], MKB_altar: [3, 30], MKB_lantern: [2.5, 0], bst_egg: [2, 0], bst_cocoon: [2, 0] };
function EXE_thing(h, m, at) {
  if (!at.L0 || !at.L0.things || !at.map) return null; let best = null;
  for (const t of at.L0.things) {
    const [k, near] = t.dead || t.hidden || t.fuse >= 0 ? EXE_NONE : t.takes ? [t.takes, 0] : (t.hittable && EXE_TAKES[t.kind]) || EXE_NONE, dx = t.x - m.x, dy = t.y - m.y, d = Math.hypot(dx, dy); if (!k || d < m.r + (t.r || 5) + 8 || d > 96 || Math.hypot(h.x - t.x, h.y - t.y) < near) continue;
    const a = Math.atan2(dy, dx), off = Math.abs(E.angDiff(at.way === undefined ? at.ang : at.way, a)), v = k - off * 1.6 - d / 48; if (off > (at.way === undefined ? 1.25 : .3) || (best && v <= best.v)) continue;
    if (!at.map.los(m.x, m.y, t.x, t.y) || !EXE_behind(h, m, a) || at.L0.things.some(q => q !== t && q.solid && !q.dead && EXE_on(m, t, q, (q.r || 5) + m.r * .6))) continue; best = { t, a, d, v };
  }
  return best;
}
const EXE_NONE = [0, 0];
/** does o lie within r of the way from p to q, short of its end */
const EXE_on = (p, q, o, r) => { const dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, k = ((o.x - p.x) * dx + (o.y - p.y) * dy) / l; return k > 0 && k < l - 4 && Math.abs((o.x - p.x) * dy - (o.y - p.y) * dx) / l < r; };
/** the option that lays finisher F's pair along the way a, from him to it (over his shoulder it comes down behind him: that is the way that pair is told) */
const EXE_along = (F, a) => ({ dir: F.pair === 'shoulderThrow' ? a + Math.PI : a });
/** which finisher: { F, o, k, ... } (fits' own answer, F: the spec). how: [twice its number and more, the way], told by another copy: that one, as it goes here */
function EXE_choose(h, m, at, how) {
  const all = Object.values(REG.finishers), want = EXE.force ? REG.finishers[EXE.force] : how ? all[(how[0] >> 1) - 1] : null, last = h.EXE_last || (h.EXE_last = []);
  const can = F => (F.kind || 'finish') === at.kind && (!F.who || F.who.includes(h.character)) && !(F.not && F.not.includes(h.character)) && (F.bodies || EXE_RIG).includes(at.body) && (!F.kinds || F.kinds.includes(m.kind)), fit = F => { const q = F.fits(h, m, at); return q ? Object.assign({ k: 1 }, q, { F }) : null; };
  if (want) { const q = can(want) && fit(want); if (q) return how ? Object.assign(q, { o: Object.assign({}, q.o, EXE_along(want, at.way)) }) : q; if (how && !want.two && !want.boss && !m.boss) return { F: want, k: 0, o: EXE_along(want, at.way) }; }   // (told, and not to be done quite so here: done all the same. One that needs a second foe, where there is none by now, is another's)
  let best = null, bv = -Infinity; for (const F of all) { const q = can(F) ? fit(F) : null; if (!q) continue; const i = at.kind === 'silent' ? -1 : last.lastIndexOf(F.id), v = q.k - (i < 0 ? 0 : [100, 9, 4][last.length - 1 - i] || 0); if (v > bv) { bv = v; best = q; } }
  if (!best) return { F: REG.finishers[at.kind === 'silent' ? 'silent' : at.body === 'rig' ? 'leap' : 'tread'], k: 0, o: null };   // (nowhere to do anything better: the one that asks for no room)
  if (at.kind !== 'silent') { last.push(best.F.id); if (last.length > EXE.kept) last.shift(); } return best;   // (the silent ones go by how it rests, and are not taken in turn)
}
/** does foe m itself have one played whole coming: an elite, the first of its kind in this depth, or, a person's body, the last of its pack (the beasts' are quick ones) */
function EXE_merit(m) {
  const L0 = ED.L || {}, seen = L0.EXE_seen || (L0.EXE_seen = new Set()), first = !seen.has(m.kind); seen.add(m.kind);
  return m.elite > 0 || first || (m.build === 'rig' && !!m.pack && !ED.foes.some(q => q !== m && q.alive && q.pack === m.pack) && ED.corpses.filter(q => q.pack === m.pack).length > 1);
}

/* ---------- the action: both bodies, one E.Action ---------- */
def('foeActs', 'finished', { rank: 7, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true,
  wear: { blob: (m, u) => EXE_worn(m, 'blob', u), crawler: (m, u) => EXE_worn(m, 'crawler', u), worm: (m, u) => EXE_worn(m, 'worm', u), eye: (m, u) => EXE_worn(m, 'eye', u), wisp: (m, u) => EXE_worn(m, 'wisp', u) } });
/** how a beast looks as it is finished: by the finisher that has it (EXE_F), or, on another copy of a shared world, which knows no more than its kind, by the one its kind is made for */
function EXE_worn(m, body, u) { const F = EXE_wears(m, body); return F && F.wear && F.wear[body] ? F.wear[body](m, u) : { hurt: 1, squint: true }; }
/** by which finisher beast m is being finished: its own copy's (EXE_F), or, on another, the one his body says (a kick), or the one its kind is made for */
function EXE_wears(m, body) {
  if (m.EXE_F) return m.EXE_F; const all = Object.values(REG.finishers).filter(q => q.wear && q.wear[body]), by = m.act && m.act.by, s = by && by.rigState, own = q => !!q.kinds && q.kinds.includes(m.kind);
  return (s && s.pair && all.find(q => q.pair === s.pair && (!q.kinds || own(q)))) || all.find(own) || all.find(q => !q.kinds && !q.place) || null;
}
/** foe m is gone, on another copy of a shared world, in the act it was in as it died: a beast lies as that leaves it (a slime trodden on or flung down is a splat, a burrower lies along the floor). Its own copy says so by itself */
function EXE_leftSo(m) { const a = m.act; if (!a) return; if (a.name === 'finished') { const F = EXE_wears(m, m.build); m.BHD_left = F && F.leaves && F.leaves[m.build]; } if (a.name === 'hurled') EXE_bursts(m); else if (a.name === 'finished' && m.blob && EXE_wears(m, 'blob') === REG.finishers.tread) m.EXE_flat = angTo(a.by && a.by.x !== undefined ? a.by : m, m); else if (a.name === 'finished' && m.build === 'worm') m.EXE_down = true; }
/** the steps of an action of two bodies whose hero the party's leash may hold back (86-party.js): go(A, dt) moves it on, leash(dx, dy) goes into his own action (20-hero.js). By as much as he was
 *  put back so are they, now and for the rest of it: what the action works out goes on as if nobody had held him */
function EXE_tied(h, all) {
  const off = [0, 0], by = k => { for (const o of [h, ...all]) { o.x += off[0] * k; o.y += off[1] * k; } };
  return { leash(dx, dy) { off[0] += dx; off[1] += dy; for (const v of all) { v.x += dx; v.y += dy; } }, go(A, dt) { if (!off[0] && !off[1]) return A.update(dt); by(-1); const on = A.update(dt); by(1); return on; } };
}
/** what action A tells the other's figure, its place left out: that is written by the action */
const EXE_words = s => { delete s.x; delete s.y; delete s.z; return s; };
/** start an execution ('finish') or a takedown ('silent': from its back) of monster m. how: [which finisher and whether whole (0: chosen here), which way], from another copy
 *  of a shared world, which was told it as he began (98-net.js: netDid's 7, netExecute); the action keeps it (act.how) */
function exeStart(h, m, kind, how = null) {
  if (MOV.off) return EXE_before(h, m, kind, how || [0, 0]); if (m.boss) BRD_takes(h, m);   // (off its back, or its belly: 35a-boss-rides.js)
  MOV.applied = true; const told = !!how && how[0] > 1 && how[0] >> 1 <= Object.keys(REG.finishers).length, at = EXE_about(h, m, kind, told ? how[1] : undefined), merit = EXE_merit(m); at.whole = told ? !!(how[0] & 1) : merit; const q = EXE_choose(h, m, at, told ? how : null), F = q.F, long = at.whole || !!F.place || !!F.whole, on = {};
  const A = EXE_measured(m, () => new E.Action(F.pair, Object.assign({ body: h, other: m, floor: 0, speed: long ? F.speed || 1 : F.quick || 1.2, on }, at.knees ? { knees: true } : null, at.aside ? EXE_along(F, at.ang) : null, EXE_lump(m), q.o, F.kicks ? { out: false } : null)));
  const x = Object.assign({}, q, { h, m, F, A, kind, long, at, way: q.o && q.o.dir !== undefined ? q.o.dir : at.ang, all: [m].concat(q.and || []), struck: false, past: false, late: !!ED.net || !!F.late, el: (h.look && h.look.el) || 'phys' }), B = A.beats.map(b => b[0]), i = B.indexOf('strike'), next = B[i + 1], cut = B.indexOf(F.until || next);
  const T = EXE_tied(h, x.all); x.go = dt => T.go(A, dt); on.strike = () => EXE_strike(x); on.recover = () => EXE_rest(x); if (next !== 'recover') on[next] = () => { x.past = true; }; else on.recover = () => { x.past = true; EXE_rest(x); };
  h.slotQ = null; h.dodgeQ = 0; m.exeBy = h; if (A.rigState().air || at.d > 24) { sfxAt('hnd_whoosh', h, { vol: .45, pitch: 1.5 }); P.dust(h.x, h.y, 0, 6, { speed: 40 }); }
  const act = startAction(h, { name: 'execute', holds: m, how: [2 * (Object.keys(REG.finishers).indexOf(F.id) + 1) + (long ? 1 : 0), x.way], x, placed: true, leash: T.leash, tall: !m.boss || !!m.rig, clear: true, moveK: 0, cancel: false, interrupt: false, moveCancel: false, free: false, face: A.facing, z: h.z, rig: EXE_his(x),
    update(dt) {
      const going = x.go(dt); h.inv = Math.max(h.inv, .08); this.rig = EXE_his(x); this.z = h.z; this.face = h.facing; if (m.boss) this.over = h.z > 5 || F.over ? 40 : 0;   // (over: up on a giant he is drawn before it, whichever way it lies. The action moves him: updateHero keeps its height and facing; untouchable to its end, however slowly he goes)
      if (A.left && !x.flung) EXE_kicked(x);   // (off his foot: the ground's own to fly)
      EXE_told(x); if (F.goes) F.goes(x); if (!x.struck || (h.z || 0) > 1.5) return going; if (!long) return !x.past && going;   // (a plain one: as the blow has landed he is his own man)
      this.cancel = this.free = this.fresh = true; if (B.indexOf(A.beat) >= cut) { this.moveCancel = undefined; this.fresh = false; } return going;
    },
    end() { EXE_leaves(x); }
  });
  for (const v of x.all) { v.exeBy = h; v.vx = v.vy = 0; v.reelT = 0; v.EXE_F = F; const a = foeAct(v, { name: 'finished', by: v === m ? h : undefined, rig: {}, noHit: true }); if (v === m) x.held = a; else x.heldToo = a; }   // (after his action has begun: the one before it, a carry, ends with that. Two at once: he holds the first, and the second is the action's. noHit: it is his, and no bolt of a friend's, no fire of its own has it first)
  EXE_told(x); if (long && kind !== 'silent') EXE_room(x); return act;
}
/** room for one that is played whole: whoever stands on top of the two is shoved off them (never hurt, never a boss or what somebody has hold of) */
function EXE_room(x) {
  if (ED.net === 'client') return; const cx = (x.h.x + x.m.x) / 2, cy = (x.h.y + x.m.y) / 2;
  for (const u of ED.foes) { const d = Math.hypot(u.x - cx, u.y - cy); if (d < 30 && !x.all.includes(u) && u.alive && !u.boss && !u.air && !(u.act && u.act.rank >= 4)) knock(u, Math.atan2(u.y - cy, u.x - cx), 150 * (1 - d / 45), 0); }
}
/** his own words now: the pair's, and over them what the finisher has for a body of its own */
const EXE_his = x => (x.F.his ? Object.assign({}, x.A.rigState(), x.F.his(x, x.A)) : x.A.rigState());
/** the words and the share of the whole its victims have of the action, while they live */
function EXE_told(x) {
  const { A, m, held } = x; if (held && m.act === held) { held.rig = m.build === 'rig' ? EXE_words(A.otherState()) : null; held.u = A.u; }
  const v = x.all[1], a = x.heldToo; if (a && v.act === a) { a.rig = EXE_words(A.andState()); a.u = A.u; }
}
const EXE_BLADE = [['hnd_blade_in', 1], ['slash2', .5]];
/** where foe m's chest is now, as its body is posed, standing, bent over or on the floor: [x, y, z], as high as it is drawn */
function EXE_chest(m) {
  const k = MOV_tall(game.view), R = m.rig, J = R && R.J; if (EXE_paged(m) > 0) return [m.x, m.y, ((m.z || 0) + 3) * k]; if (!(R instanceof E.Humanoid) || !J || !J.shC) return [m.x, m.y, ((m.z || 0) + (m.head || 28) * (m.scale || 1) * .55) * k];
  const p = R.worldOffset(E.V3.lerp(J.hipC, J.shC, .75)); return [m.x + p[0], m.y + p[1], ((m.z || 0) + p[2]) * k];
}
/** the blow lands: what it does to them, what is seen, heard and felt of it, and what it gives him */
function EXE_strike(x) {
  const { h, m, F, long, kind, el } = x, [bx, by, z] = EXE_chest(m); x.struck = true;
  for (const v of x.all) { v.flash = .05; const B = v.rig || v.blob || v.body; if (B && B.kick) B.kick(v.blob ? 5 : 3); }
  game.freeze(long ? .05 : .025); shake(long ? F.shake || 4 : 2); if (long && kind !== 'silent') slowMo(.4, .22, 'execute');   // (hit stop runs on the slowed clock: keep it short)
  const w = kind === 'silent' || F.clean ? 0 : long ? 5 : 4; if (w) P.impact(bx, by, z, w, '#ffe6a0'); if (kind !== 'silent') P.sparks(bx, by, z, long ? 12 : 7, x.way, { color: '#ffd36a' }); if (el !== 'phys' && kind !== 'silent') elBurst(bx, by, z, el, 8);   // (a small star: the blow itself is what is to be seen. None for the silent one)
  for (const [n, v, p] of F.sounds || EXE_BLADE) sfxAt(n, m, { vol: (v || 1) * (kind === 'silent' ? .6 : 1), pitch: p || 1 });
  const K = heroKeys(h); if (K) K.rumble(long ? .8 : .45, long ? .18 : .1);   // (his player's pad: a seat's autopilot has none)
  if (F.strike) F.strike(x); EXE_gives(x); if (!x.late && !F.kicks) for (const v of x.all) EXE_slay(x, v);
}
/** what it gives him, and who hears it: the blow has landed */
function EXE_gives(x) {
  const { h, m, kind, F, long } = x; if (!h.alive || h.dead) return;
  h.hp = Math.min(h.maxHp, h.hp + h.maxHp * TUNE.exeHeal * x.all.length); h.dodges = Math.min(h.maxDodge, h.dodges + 1);
  const word = kind === 'silent' ? TX('execution.silent') : F.place && long ? TX('execution.word.' + F.id) : m.elite && !m.boss ? TX('execution.executed') : null; if (word) P.text(h.x, h.y, (h.head || 26) + 10, CAPS(word), kind === 'silent' ? '#8fe3ff' : '#ffb04a');
  makeNoise({ x: m.x, y: m.y, z: 10, loud: EXE.noise[kind] }, m); for (const v of x.all) BUS.emit('execute', { h, m: v, kind, how: F.id });
}
/** foe v dies of it, its body the action's to lay down */
function EXE_slay(x, v = x.m) {
  if (!v.alive) return; const { h, F, el } = x, paired = v.build === 'rig' ? (v === x.m ? x.A.otherState() : x.A.andState()).paired : null; if (F.lies || paired) v.lies = Object.assign({}, v.lies, F.lies || { paired }); if (F.leaves) v.BHD_left = F.leaves[v.build]; if (F.slays) F.slays(x, v);
  killUnit(v, { src: h, amount: v.hp, el, tags: ['execute', 'melee'], noGore: F.clean }); if (v.alive) return;   // (a shared world's client: the host's to say)
  v.exeBy = null; v.vx = v.vy = v.vz = 0; if (paired && !F.lies) { v.EXE_x = x; v.rig.dieT = 1; } if (F.slain) F.slain(x, v);
}
/** it has come to rest: the end of it for a shared world, and what a finisher has for that moment */
function EXE_rest(x) { if (x.rested) return; x.rested = true; if (x.F.rest) x.F.rest(x); if (x.late && !x.F.kicks) for (const v of x.all) EXE_slay(x, v); }
/** the body leaves his foot: the throw's own flight from here, and it dies on what it meets */
function EXE_kicked(x) { const { h, m, A } = x; x.flung = true; m.exeBy = null; x.held = null; THR_fling(h, m, { ang: x.way, to: x.to, pair: 'boot' /* not words */, from: A.u, far: x.far, hits: x.hits }); }
/** he has done with it, by its end or cut short: whoever is not down yet goes on down by himself (a corpse by EXE_falls, one that lives by the act that has its body) */
function EXE_leaves(x) {
  const { A, m, h } = x; if (x.gone) return; x.gone = true; h.inv = Math.max(h.inv, .15);
  if (!x.struck) { A.cancel(); for (const v of x.all) { v.exeBy = null; if (v.act && v.act.name === 'finished') endFoeAct(v, 'let go' /* not words */); if (v.alive) { v.reelT = game.time + .5; v.stunT = Math.max(v.stunT, .4); } } return; }   // (before the blow: he was slain, or taken out of the place)
  if (x.F.kicks && !x.flung && m.alive) { EXE_kicked(x); return; }   // (he is off before it has left his foot, with a press or a roll from the blow on: the kick has landed, and it flies all the same)
  if (!A.done) A.part(); for (const v of x.all) { const a = v === m ? x.held : x.heldToo; if (a && v.act === a) { a.by = null; a.update = dt => { EXE_goesOn(x, dt); EXE_told(x); if (A.done) EXE_rest(x); return v.alive; }; } }
}
/** the action goes on by itself, once a step, moved by whichever of its bodies has its own step first: so the second goes down too where the first is gone */
function EXE_goesOn(x, dt) { if (x.A.done || x.stepT === ED.t) return; x.stepT = ED.t; x.go(dt); }
/** a corpse of a finisher's, each step (30-monsters-core.js updateCorpses): where the action has it and as it says, until it is down. True while it is this one's to pose */
function EXE_falls(m, dt) {
  const x = m.EXE_x, A = x && x.A; if (!A) return false; if (A.parted) EXE_goesOn(x, dt); m.deadT = Math.min(m.deadT, .1);   // (its time as a corpse begins as it lies)
  const s = m === x.m ? A.otherState() : A.andState(); m.rig.update(dt, s); m.lies.paired = s.paired; if (A.done) { m.EXE_x = null; m.z = 0; m.vx = m.vy = m.vz = 0; } return true;
}
/** the same as it lies: as it was left */
const EXE_lying = m => ({ x: m.x, y: m.y, z: m.z, facing: m.facing, paired: m.lies.paired, pairedU: 1 });

/* ---------- as it was before (?moves=off) ---------- */
function EXE_before(h, m, kind, how) {
  const aerial = kind === 'finish', A = new E.Action('takedown', { body: h, other: m, aerial, speed: aerial ? 1.2 : 1 });
  h.inv = Math.max(h.inv, A.duration + .05); h.slotQ = null; h.dodgeQ = 0;
  if (aerial) { sfx('whoosh', { vol: .7 }); P.dust(h.x, h.y, 0, 6, { speed: 40 }); }
  let struck = false, felled = false, held = null;
  const fell = () => { if (felled) return; felled = true; EXE_felled(h, m, kind); };
  const act = startAction(h, { name: 'execute', holds: m, how, moveK: 0, cancel: false, interrupt: false, face: A.facing, z: h.z, rig: A.rigState(),
    update(dt) {
      const going = A.update(dt); h.inv = Math.max(h.inv, .03);
      this.rig = A.rigState(); this.z = h.z; this.face = h.facing;
      if (held && m.act === held && !felled) { held.rig = EXE_words(A.otherState({ expr: 'wince' })); held.u = A.u; }
      if (!struck && A.beat === 'strike') { struck = true; EXE_struck(h, m, kind); }
      if (A.beat === 'recover' || !going) fell();
      return going;
    },
    end() { fell(); if (held && m.act === held) endFoeAct(m, 'let go' /* not words */); m.exeBy = null; }
  });
  m.exeBy = h; m.vx = m.vy = 0; m.reelT = 0; held = foeAct(m, { name: 'finished', by: h, rig: {} }); return act;
}
function EXE_struck(h, m, kind) {
  const z = (m.z || 0) + (m.head || 28) * (m.scale || 1) * .55, el = (h.look && h.look.el) || 'phys';
  m.flash = .1; m.rig.kick(3);
  game.freeze(.04); shake(kind === 'finish' ? 4 : 2); slowMo(.4, .22, 'execute');
  P.impact(m.x, m.y, z, 7, '#ffe6a0'); P.sparks(m.x, m.y, z, 10, angTo(h, m), { color: '#ffd36a' }); if (el !== 'phys') elBurst(m.x, m.y, z, el, 8);
  sfx(kind === 'finish' ? 'slash2' : 'slash', { vol: .8, pitch: kind === 'silent' ? .8 : 1 }); sfx('thud', { vol: .5 });
  const K = heroKeys(h); if (K) K.rumble(kind === 'finish' ? .8 : .45, .18);
}
function EXE_felled(h, m, kind) {
  if (m.alive) { killUnit(m, { src: h, amount: m.hp, el: (h.look && h.look.el) || 'phys', tags: ['execute', 'melee'] }); m.rig.dieT = 1; }   // it lies where the action dropped it: the corpse's topple starts at its end
  if (!h.alive || h.dead) return;
  h.hp = Math.min(h.maxHp, h.hp + h.maxHp * TUNE.exeHeal); h.dodges = Math.min(h.maxDodge, h.dodges + 1);
  P.text(h.x, h.y, (h.head || 26) + 10, CAPS(TX(kind === 'silent' ? 'execution.silent' : 'execution.executed')), kind === 'silent' ? '#8fe3ff' : '#ffb04a');
  makeNoise({ x: m.x, y: m.y, z: 10, loud: EXE.noise[kind] }, m);
  BUS.emit('execute', { h, m, kind });
}

/* ---------- who stands before the two ---------- */
/** foe -> how far it is seen through (0 to 1), and what is left of it then: whoever stands before a hero whose action asks for it (clear: 20-hero.js), or before the one he holds, as the screen has it. A pack about them hid the
 *  best second of the fight. A picture alone: it stands where it stood, and does what it did. Never a boss */
const EXE_veils = new Map(), EXE_VEIL = .24, EXE_veil = m => (EXE_veils.size && EXE_veils.has(m) ? 1 - (1 - EXE_VEIL) * EXE_veils.get(m) : 1);
function EXE_clears(dt) {
  const v = game.view, z = v.zoom || 1, two = MOV.off ? [] : ED.heroes.filter(h => h.act && h.act.clear && h.alive).flatMap(h => [h, h.act.holds || h.act.FRD?.f]).filter(Boolean), before = m => two.some(b => { if (Math.abs(m.x - b.x) > 60 || Math.abs(m.y - b.y) > 60) return false; const p = v.p(m.x - b.x, m.y - b.y, 0), s = m.scale || 1; return p[1] > z && p[1] < 38 * s * z && Math.abs(p[0]) < (9 + (m.r || 5) * s) * z; });
  if (two.length) for (const m of ED.foes) if (m.alive && !m.boss && !two.includes(m) && !(m.act && m.act.rank >= 6) && !EXE_veils.has(m) && before(m)) EXE_veils.set(m, 0);
  for (const [m, k] of EXE_veils) { const q = approach(k, m.alive && two.length && !two.includes(m) && before(m) ? 1 : 0, dt * (two.length ? 9 : 5)); if (q > 0 && ED.foes.includes(m)) EXE_veils.set(m, q); else EXE_veils.delete(m); }
}

/* ---------- each step: the reel, the press, the autopilot, the key over its head ---------- */
BUS.on('step', e => {
  const H = ED.heroes; if (EXE_veils.size || H.some(h => h.act && h.act.clear)) EXE_clears(e.dt);
  const play = H.length && ED.mode !== 'title' && ED.mode !== 'gallery' && (!UI.modal || ED.net);
  if (play) EXE_reels();
  for (const h of H) { const was = h.exeCur; h.exeCur = null; if (play && !uiBusy(h) && !HND_first(h)) EXE_step(h, was); }   // (a use of the depth's that says it comes before any one foe: 17-hands.js, first)
});
/** each hero's own: the one E would take, its prompt, his key (or his autopilot) */
function EXE_step(h, was) {
  const t = h.exeCur = exeTarget(h, was); if (!t) return;
  if (h.bot && !h.bot.manual) { if (THR_show(h, t)) return; exeStart(h, t.m, t.kind); h.exeCur = null; return; }   // the autopilot takes every one it can
  // One chance per reel, shared by the party. It may have fallen out of sight or beside another one
  // whose key was up first. Leaving and returning, or waving the cursor back and forth, buys no more.
  const m = t.m;
  if (m.EXE_until !== undefined && !m.EXE_read && t.kind === 'finish' && EXE_player(h) && TUNE.exeGrace > 0) {
    m.EXE_read = true; m.EXE_until = Math.max(m.EXE_until, ED.t + TUNE.exeGrace + netKneeDelay(m)); EXE_spare(m, true);
  }
  THR_offer(h, t.m); const silent = t.kind === 'silent', named = t.m.elite === 2 || !!t.m.boss;   // (a rare elite's name is its own, and so is a boss's: no article before it)
  if (!EXE.told[t.kind] && EXE_learns(h) && !PTY.vs && !tipHush() && !(silent && (ED.depth || 1) < 3)) {   // (one asleep is had from the first depth on, and nobody is told so: the key over its head says it)
    EXE.told[t.kind] = true; if (silent || !EXE.done) tip(t.kind, silent ? CAPS(TX('tip.silent.behind')) : CAPS(TXS('tip.finish.reels', 'tip.finish.execute')), '#ffb04a'); }
  heroPrompt(h, '{key:interact} ' + TX(silent ? (named ? 'execution.prompt.silent_named' : 'execution.prompt.silent') : named ? 'execution.prompt.finish_named' : 'execution.prompt.finish', { monster: t.m.name }),
    TX(silent ? 'execution.verb.silent' : 'execution.verb.finish'), null);   // (the touch Use button says it; no promptFn: the press is handled here. The line itself is not drawn: the key is over its head, 60-ui-core.js HUD_prompt)
  const inp = [heroKeys(h), h.bot ? heroInput(h) : null].find(I => I && (I.pressed('interact') || (!MOV.off && I.buffered && I.buffered('interact', EXE.wait)))); if (inp) { inp.consume('interact'); EXE_press(h, t); h.exeCur = null; }
}
/** the use button on a foe that can be had: one grab for both, a tap finishes it and a hold takes it up (23b-throw.js), or, where it is too big for that and has a back to climb, takes him up on it (34a-holds.js); at once where it is neither */
function EXE_press(h, t) { if (t.kind !== 'silent' && THR_may(h, t.m)) THR_grab(h, t.m); else if (t.kind !== 'silent' && HLD_climbs(h, t.m)) HLD_springs(h, t.m); else if (MOV.off || !THR_far(h)) exeStart(h, t.m, t.kind); }   // (far: another device's player says himself what he has begun, and with which of them: 98-net.js netExecute. Begun here by his bare press, which may be heard a moment sooner, that word was refused, and his own copy let go of it half a second in)
/** hero h's use key as his own player has it on this screen: what stands on the cap, '' by touch (the button itself: EXE_button), or null: nobody here looks for one (an autopilot's hero, or another device's, which shows its player his own) */
const EXE_cap = h => { const I = h.net ? null : heroKeys(h); return !I || (h.bot && !h.bot.manual) ? null : ctlDevice(I) === 'touch' ? '' : keyLabel('interact', true, undefined, I) || null; };
const EXE_wide = c => c.s ? Math.max(9, E.font.width(c.s) + 4) : 15;
const EXE_span = C => C.reduce((n, c) => n + EXE_wide(c) + 6, -6);   // (6: the two rims, and two between them)
/** the caps over one thing, their middle at (x, y), of all in this view who are offered it: one as it is alone; of several on one screen each has his own, side by side in seat order, rimmed in his seat's colour. A view speaks for its own
 *  heroes alone (viewHeroes): in a split each player sees his own key or none. C: [{ h, s: EXE_cap's, col, hold, more }]; pic: what a touch button has on it (EXE_button) */
function EXE_caps(g, x, y, C, pic) {
  const many = C.length > 1; let at = x - EXE_span(C) / 2;
  for (const c of C) { const w = EXE_wide(c), X = many ? at + w / 2 : x, rim = many ? seatColor(c.h) : null; at += w + 6; if (c.s) EXE_key(g, X, many ? y - 2 : y, c.s, c.col, c.hold, c.more, rim); else EXE_button(g, X, many ? y - 2 : y, c.col, c.hold, pic, c.more, rim); }
}
/** the key that does it, as a cap, its middle at (x, y). hold (0 to 1): held down it does more: a bar under it that fills, and at its end the key goes up with an arrow over it, in the colour of what that is (more). rim: a colour round it (EXE_caps). No key (s is ''): by touch, the button itself (EXE_button) */
function EXE_key(g, x, y, s, col, hold = null, more = '#ffffff', rim = null) {
  if (!s) { EXE_button(g, x, y, col, hold, 'blade' /* not words */, more, rim); return; }
  const up = hold !== null && hold > .72, w = Math.max(9, E.font.width(s) + 4), x0 = Math.round(x - w / 2), y0 = Math.round(y - 5) - (hold === null ? 0 : up ? 5 : 3) + (hold !== null && hold > .12 && !up ? 1 : 0);
  if (hold !== null) { const by = Math.round(y - 5) + (rim ? 10 : 9); px.rect(g, x0 - 1, by, w + 2, 4, '#0c0818'); px.rect(g, x0, by + 1, w, 2, '#5a4a3a'); px.rect(g, x0, by + 1, Math.round(w * clamp((hold - .12) / .6, 0, 1)), 2, up ? more : col); if (up) px.poly(g, [[x - 3, y0 - 3], [x + 3, y0 - 3], [x, y0 - 7]], more); }
  if (rim) { px.rect(g, x0 - 2, y0 - 1, w + 4, 13, rim); px.rect(g, x0 - 1, y0 - 2, w + 2, 15, rim); } px.rect(g, x0 - 1, y0, w + 2, 11, '#0c0818'); px.rect(g, x0, y0 - 1, w, 13, '#0c0818'); px.rect(g, x0, y0 + 1, w, 10, E.shade(col, -.4)); px.rect(g, x0, y0, w, 9, '#fff2d0'); px.rect(g, x0 + 1, y0, w - 2, 1, '#ffffff'); E.font.text(g, s, x0 + Math.round((w - E.font.width(s)) / 2), y0 + 1, '#2a1c14', null);
}
/** the same for whoever plays by touch, who has no key: the Use button itself in small, in the gold it glows in and at its pace, with what it does on it: a blade that goes down, or a hand (pic: 'blade', 'hand'). An empty cap
 *  said nothing. A hold is the cap's: a bar that fills, and up it goes, in the colour of what that is (more) */
const EXE_HAND = ['..xx...', '..xx...', '..xx.x.', '..xxxxx', 'x.xxxxx', 'xxxxxxx', '.xxxxxx', '..xxxx.'];
function EXE_button(g, x, y, col, hold = null, pic = 'blade' /* not words */, more = '#ffffff', rim = null) {
  const up = hold !== null && hold > .72, X = Math.round(x), Y = Math.round(y) - 3 - (up ? 4 : 0) + (hold !== null && hold > .12 && !up ? 2 : 0), k = game.reduceMotion ? .5 : .5 - .5 * Math.cos(game.real / .7 * Math.PI), box = (d, c) => { px.rect(g, X - 7 - d, Y - 5 - d, 15 + 2 * d, 11 + 2 * d, c); px.rect(g, X - 5 - d, Y - 7 - d, 11 + 2 * d, 15 + 2 * d, c); px.rect(g, X - 6 - d, Y - 6 - d, 13 + 2 * d, 13 + 2 * d, c); };
  px.blend(g, .3 * k, 'add', () => box(3, '#ffc46a')); if (rim) box(2, rim); box(1, '#0c0818'); box(0, '#ffc46a'); box(-1, E.mix('#241634', '#7a4c18', k));   // (the page's own button: ed-fresh, emberdeep.template.html)
  if (pic === 'blade') { px.rect(g, X, Y - 5, 1, 2, '#c88a3a'); px.rect(g, X - 2, Y - 3, 5, 1, '#ffd36a'); px.rect(g, X - 1, Y - 2, 1, 6, '#b8c4d8'); px.rect(g, X, Y - 2, 1, 7, '#ffffff'); px.rect(g, X + 1, Y - 2, 1, 6, '#e4ecf6'); }
  else EXE_HAND.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') px.rect(g, X - 3 + i, Y - 4 + j, 1, 1, '#fff2d0'); });
  if (hold !== null) { const by = Math.round(y) + 8; px.rect(g, X - 8, by, 17, 4, '#0c0818'); px.rect(g, X - 7, by + 1, 15, 2, '#5a4a3a'); px.rect(g, X - 7, by + 1, Math.round(15 * clamp((hold - .12) / .6, 0, 1)), 2, up ? more : col); if (up) px.poly(g, [[X - 4, Y - 9], [X + 5, Y - 9], [X + .5, Y - 14]], more); }
}
/** What would cover a key in this view. The touch grid stays at the side on a wide screen. Held
 *  upright it is already outside the HUD's frame. The feed and the buttons are in screen pixels. */
function EXE_signSpace(r, V) {
  const F = UI.frame, { x, y, w, h } = V, M = (!r.viewport || V.map) && HUD_map(w), P = HUD_pan(), B = UI.cardBox;
  const taken = [], under = HUD_under(), down = r.viewport ? SPL_down(V) : 0;
  if (F.actT) taken.push([F.actL - 2, F.actT - 2, F.actR + 2, game.H]);
  if (F.barB) taken.push([F.barL - 2, 0, game.W, F.barB + 2]);
  if (P) taken.push([F.l + P.l, F.t, F.l + P.r, F.t + P.b]);
  if (M && M[2]) taken.push([x + M[0], y, x + M[0] + M[2], y + M[1] + M[3]]);
  taken.push([x, y, x + (UI.hudLeftW || 110) + 10, y + down + 24 + 2 * UI_up()], [x, y, x + 10 + 16 * (ED.L?.mechs || []).length, y + down + 40 + UI_up()]);
  if (ED.boss?.alive && !ED.boss.dormant) taken.push([x, y + (HUD_strip(w, h)?.boss ? 0 : under), x + w, y + under + 30 + UI_up()]);
  if (!r.viewport && ED.heroes.length > HUD_heroes(r).length) {
    const l = F.actT && F.actL - x <= w / 2 ? F.actR : x;
    taken.push([l, y + PTY_platesTop({ H: h }), l + PTY_right(), y + h]);
  }
  if (UI.cardT > 0 && B) taken.push((r.viewport && SPL_once()) || [x + B.x0, y + B.y0, x + B.x1, y + B.y1]);
  if (NT.top.length && !NT_card()) {
    if (NT.rect) { const [l, t, a, b] = NT.rect; taken.push([l, t, l + a, t + b]); }
    else {   // the tip about this very foe, on its first frame before it has a box
      const S = HUD_strip(w, h), T = SPL.on && SPL_feed(game.W - F.l - F.r), t = F.t + (S ? 0 : T ? T.y : 28 + under + UI_up());
      taken.push([S ? x + S.l : T ? F.l + T.x - T.w / 2 : x, t, S ? x + S.r : T ? F.l + T.x + T.w / 2 : x + w, t + (S ? 4 : 5) * UI_lh(10)]);
    }
  }
  if (NT.quick.length && NT.qRect) { const [l, t, a, b] = NT.qRect; taken.push([l, t, l + a, t + b]); }
  return taken;
}
/** A corner can hide the sign behind two edges at once. Slide it in along both axes until one clears
 *  so it follows a running hero round that corner without jumping from one side of a button to the other.
 *  If that would put it over a body or another sign, try the nearest clear edges in this view. */
function EXE_placeSign(taken, fixed, x, y, L, R, T, B, half, up, low) {
  let X = clamp(x, L, R), Y = clamp(y, T, B); const xs = [], ys = [];
  const blocks = taken.map(([l, t, u, v], i) => {
    l -= half + 9; u += half + 9; t -= low + 9; v += up + 11;   // room for the arrow, and two more above for the bounce
    if (i < fixed && X > l && X < u && Y > t && Y < v) {
      const dx = l <= L ? u - X : u >= R ? l - X : 0, dy = t <= T ? v - Y : v >= B ? t - Y : 0;
      if (dx && dy && (l > L || u < R) && (t > T || v < B)) {
        const d = Math.min(Math.abs(dx), Math.abs(dy)); X += Math.sign(dx) * d; Y += Math.sign(dy) * d;
      }
    }
    if (l >= L && l <= R) xs.push(l); if (u >= L && u <= R) xs.push(u);
    if (t >= T && t <= B) ys.push(t); if (v >= T && v <= B) ys.push(v);
    return [l, t, u, v];
  });
  xs.push(X); ys.push(Y);
  let best, least = Infinity, hits = Infinity;
  for (const i of xs) for (const j of ys) {
    const d = (i - X) ** 2 + (j - Y) ** 2;
    if (!hits && d >= least) continue;
    let n = 0;   // on a tiny split keep clear of buttons first, then of bodies
    blocks.forEach(([l, t, u, v], k) => { if (i > l && i < u && j > t && j < v) n += k < fixed ? blocks.length : 1; });
    if (n < hits || (n === hits && d < least)) { best = [i, j]; least = d; hits = n; }
  }
  return best;
}
/** Codex can reach beyond the picture. Keep the whole row of caps together, allowing for the bounce,
 *  the lift arrow and the bar even before they rise. Only a sign that won't fit moves. Leave its box
 *  [left, top, right, bottom] for the next sign and the names and bars drawn after it in this view. */
function EXE_sign(g, r, m, top, C, col, signs) {
  const [x, tip] = r.w(m.x, m.y, top + 5), y = tip - 8, b = game.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(game.time * 5)) * 2);
  const V = SPL_size(r.viewport || { x: 0, y: 0, w: r.W, h: r.H }), taken = EXE_signSpace(r, V);
  if (signs?.length) taken.push(...signs);
  const many = C.length > 1, half = Math.ceil(EXE_span(C) / 2) + 3;
  const up = Math.max(...C.map(c => c.s ? c.hold === null ? (many ? 7 : 6) : 17 : c.hold === null ? 13 : 21)) + (many ? 2 : 0);
  const low = C.some(c => !c.s && c.hold !== null) ? 12 : 8, foot = V.y + V.h - (r.viewport && !V.hud ? PTY_plateH() + 6 : 48 + (UI.chipLift || 0));
  const left = V.x + half + 2, right = V.x + V.w - half - 2, high = V.y + up + 4;
  if (x >= left && x <= right && y >= high && y + 12 <= foot && taken.every(([l, t, u, v]) => x + half <= l || x - half >= u || y + 12 <= t || y - up - 2 >= v)) {
    signs?.push([x - half, y - up - 2, x + half, y + Math.max(11, low)]);
    px.poly(g, [[x - 3, y + 7 - b], [x + 3, y + 7 - b], [x, y + 11 - b]], col); EXE_caps(g, x, y - b, C); return;
  }
  const [a, d] = r.w(m.x, m.y, (top + (m.z || 0)) / 2), k = r.view.scale, fixed = taken.length;
  for (const h of viewHeroes(r)) if (h && !h.dead) {
    const [cx, cy] = r.w(h.x, h.y, MOV_drawZ(h, r.view));
    taken.push([cx - 9 * k, cy + E.charView(r.view).p(0, 0, (h.head || 26) + 5)[1], cx + 9 * k, cy]);
  }
  taken.push([a - 3 * k, d - 2 * k, a + 3 * k, d + 2 * k]);
  const L = left + 8, R = right - 8, T = high + 8, B = Math.max(T, foot - low - 9);
  // As the foe passes a side edge, come down level with it. Otherwise the arrow for one due
  // east of the hero at close zoom points well down the screen.
  const beside = Math.min(d + (up - low) / 2, y + Math.max(L - x, x - R, 0));
  const [X, Y0] = EXE_placeSign(taken, fixed, x, beside, L, R, T, B, half, up, low), Y = Y0 - b;
  // Put the point just past the last cap, aimed at the projected middle of the foe.
  const mid = Y + (low - up) / 2, angle = Math.atan2(d - mid, a - X), dx = Math.cos(angle), dy = Math.sin(angle);
  const edge = 1 / Math.max(Math.abs(dx) / half, Math.abs(dy) * 2 / (low + up)), p = (u, v) => [X + dx * (edge + u) - dy * v, mid + dy * (edge + u) + dx * v];
  const arrow = [p(0, -5), p(0, 5), p(8, 0)];
  if (signs) {
    const ax = arrow.map(q => q[0]), ay = arrow.map(q => q[1] + b);
    signs.push([Math.min(X - half, ...ax), Math.min(Y0 - up, ...ay) - 2, Math.max(X + half, ...ax), Math.max(Y0 + low, ...ay)]);
  }
  px.poly(g, arrow, '#0c0818'); px.poly(g, [p(1, -3), p(1, 3), p(6, 0)], col);
  EXE_caps(g, X, Y, C);
}
BUS.on('draw', ({ r, signs }) => {
  if (UI_bare()) return; const had = new Map();   // (foe -> those of this view who would have it now. No marker under ?noui in a scene)
  for (const h of viewHeroes(r)) { const t = h && !h.net && h.exeCur; if (!t || !t.m.alive || t.m.exeBy) continue; const H = had.get(t.m); if (H) H.push(h); else had.set(t.m, [h]); }
  for (const [m, H] of had) {
    // The first frame still has its head at full height. Follow it down to the kneeling pose.
    const crown = m.act ? foeCrown(m, r.view) : foeTop(m) * (MOV.off ? 1 : MOV_tall(r.view));
    const top = m.rig && m.act?.name === 'reeling' && m.act.EXE_grace ? Math.max(crown, (m.rig.head()[2] + 3) * MOV_tall(r.view)) : crown, C = H.map(h => {
      const kind = h.exeCur.kind, climbs = HLD_climbs(h, m); return { h, s: MOV.off ? null : EXE_cap(h), col: kind === 'silent' ? '#8fe3ff' : '#ff8a4a', more: climbs ? HLD_RIDE : undefined, hold: kind === 'finish' && ((h.THR_goal && h.THR_lookM === m) || climbs) ? (game.reduceMotion ? .5 : (game.time * .75) % 1) : null };
    }), K = C.filter(c => c.s !== null), col = (K[0] || C[0]).col; if (!K.length) { r.marker(m.x, m.y, top + 4, { color: col, offscreen: false }); continue; }   // (an autopilot needs none)
    r.overlay(g => EXE_sign(g, r, m, top, K, col, signs));
  }
});
/* for tests and tools */
window.__edExe = { EXE, veils: EXE_veils, get F() { return REG.finishers; }, kind: exeKind, target: exeTarget, about: EXE_about, choose: EXE_choose, get start() { return exeStart; }, press: EXE_press, body: exeBody, flat: EXE_flatNow, crown: foeCrown, aside: EXE_aside };
