/* =============================================================================
 * HOLDS AND RIDES: a foe that takes hold of him, and the back of a foe he takes hold of (docs/HANDOFF-HANDS.md, B1; DESIGN.md, Hands: holds and rides). The Brute has both; whatever else is to have them, a boss, is a row or
 * two of its own (4). What a hold and a ride do to two bodies is the engine's (section 31, E.Hold and E.Ride); here is when they may be, what they cost, what they are worth, how they end, and what a player sees and hears of them.
 *
 * 1. A HOLD: it has him in its arms.
 *    THE WARNING   its arms go wide (S.wind), two arms close on the floor before it in a pink nothing else has (HLD_COLOR), a growl; it lunges, and they shut on him, or on nothing (S.miss: time to strike it). Any dodge saves him, a roll or one
 *                  that is none (heroDodges(h, 0)), and is a perfect one where it is one of a blow.
 *    THE BLOW      a hold is a hit that says so: dealDamage(h, { ..., hold: 'hug' }), which heroReact (20-hero.js) begins where it would knock him down (HLD_takes). So whatever saves him from a hit saves him from it, and whoever wants him held
 *                  deals him one.
 *    IN ITS ARMS   he is off his feet, and nobody's but its: his pack strikes and does nothing. Every press of any button of his tears at it (S.tug), so does the stick thrown from side to side; six are enough, in a second. A button held
 *                  down is one press. An autopilot does it by itself. The sign over them says so with no word: two arrows that go to and fro, nearer as it wears out.
 *    THE END       TUNE.holdTime after its arms shut he is up over its head and down on the floor on his back: S.blow of one of its blows, and the time he lies there. Torn free, he is on his feet and it stands dazed (3), its back open to
 *                  him. A friend's blow, one that stuns it or a heavy one (kb 200) from anybody, frees him the same moment.
 *    WHEN          HLD_may(m, h): one hero at a time in a level is had, by whatever has him (a mimic's tongue too); from 90 at most and in a clear line, so never from off the screen; not in the first minute of a game (depth 1); not one
 *                  whose body is another action's; where new things may stand (mayPlace('holds'): not in a race, a clip, a moment); never in versus, with the moves off, or with TUNE.holdTime at 0.
 *
 * 2. A RIDE: he is up on its shoulders.
 *    THE BUTTON    while it stands dazed, at whatever life, the use button takes him up: a key over its head with an arrow going up, in the green of a ride (HLD_RIDE). When it is on its knees the button is the finisher's as ever, for that is
 *                  what he has fought for and must not become something else under his thumb: a tap fells it. Held on it takes him up instead, by the rule of every use (a tap does it, a hold takes it in hand), and the key's own bar, with an arrow in that green,
 *                  show it (23-executions.js). Its body says which it will be before any key does: reeling on its feet, or down on its knees. Not again for S.rests after a ride.
 *    UP THERE      it goes where he leans, at TUNE.ridePace; let be it blunders on, weaving, and shies from an edge. Its own strike at his knees and at nothing: only what flies and what bursts reaches him, half of it, and it shakes him.
 *    IT LASHES OUT every S.every, and at once when he has stabbed it: a dip that shows to which side, and its fist goes through everybody there (TUNE.rideHit), which is the point of being up there. It throws him to the other side: he
 *                  leans the way the blow goes, where two arrows say so, and it costs him half a notch of the three over his head; let be, one and more: the third throws him, and nobody stays up there for more than six.
 *    HE            any skill's button stabs (TUNE.rideStab). The one that finds it at the life that has a foe on its knees is the end of it: an execution (BUS 'execute', how 'ride'), and it goes down like a tree.
 *    OFF IT        his roll or the use button: a leap, the way he pushes, to where there is floor (HNB_down), into a roll; and it runs on without him (S.bolt). Into a wall: hurt, and dazed again. Over an edge, into water or fire: it is gone, to
 *                  his name. With him on it, it teeters there for S.brink first, two red arrows pointing back: he turns it, leaps, or goes over with it and has the lip. A keg it runs into is lit. A wall shakes him half a notch.
 *
 * 3. DAZED (the foe act 'dazed'; HLD_dazed(m, secs)): on its feet, its head going round, stars about it: a Brute that has charged into a wall, one torn free of, one whose rider has leapt before it met a wall.
 *
 * 4. A FOE OF YOUR OWN (a boss: B1b) is a row in each registry, and a word where its mind decides:
 *      def('holds', 'crush', { kind: 'hug', ... })      kind, grab and then are the engine's names (a hold, the action it begins with, what it ends in); the rest as in the Brute's at the end of this file
 *      if (HLD_may(m, h) && AI.takeTurn(m)) m.sp = HLD_reach(m, 'crush');                                      // a monster's special;
 *      def('patterns', 'crush', { role: 'close', range: [0, 50], start: b => (HLD_may(b, AI.target(b)) ? HLD_reach(b, 'crush') : null) });   // a boss's pattern: the same thing
 *      dealDamage(h, { src: b, amount, kb: 0, hold: 'crush' })                                                 // or a blow of your own that takes hold
 *      def('mounts', 'troll', { open: b => ..., onto: 'back', ... })      by its kind (m.kind) or its boss's id. open: may he climb it now. Dazed and reeling are the Brute's; a boss's: its back turned, a knee down, whatever its own act or
 *                                                    pattern says. onto 'neck', 'astride' or 'back', and seat for a beast of a rig of its own: the engine's words
 *    With no more than the two rows he is held, slammed, climbed, thrown about and thrown (tools/hands/hold-boss.mjs gives the Cinder King both). What is a boss's own way here: a stab hurts and is no end of him, and at an edge he teeters and
 *    shies. What else his back is worth is his own part's to add: it hears mounted, bucked, thrownOff and leaptOff (on: him), and finds the pair on his act (m.act.pair: way, v, fist, E0).
 *    Its act ends with a phase, its death, its going (endFoeAct), and that ends the pair: nothing else is to be thought of. HLD_ends(p, why) is the one way out of both, and each of the two then has its body back, he on open floor.
 *    A body the game draws through foeFigure (30-monsters-core.js) is drawn as one with him by itself (HLD_one), and what it wears (drawExtra) with the part of it that wears it, if that takes a fifth word: 'head' or 'arms' alone. A boss that
 *    paints itself calls HLD_one(m, g, ox, oy, view) first, and does nothing more where that is true. A dress put on with BOS_wrapRig (36-bosses.js) comes along; what it draws along the blade in his hand (the King's fire) it has to leave
 *    out while he has somebody in his arms (HLD_whom(m)).
 *    So that it can be ridden in a shared world its record needs one field more: 'HLD_n' in its net list (98-net.js NET_FOE, or its archetype's net).
 *
 * 5. A SHARED WORLD (98-net.js). Both copies play it, each its own, and one of them is asked: the HOLD is told with the blow (a third kind in the hero's NET_hu) and begins on his copy as far through as it is on the host's; there his own
 *    presses count, and he says which way it went ('HLD_out'); the host waits for that word for HLD_K.hear past the end, then slams him. The RIDE is his: he begins it as any use, his frames say where it is (says), when he stabs and when and
 *    how he is off it ('HLD_stab', 'HLD_off'), and the host's foe is there. The LASH is the host's: it tells by a count in the foe's record (m.HLD_n, its sign the side) and what it hits is hit there. Another player's copy shows the two by
 *    the act's record: whose it is, and the words of both.
 *
 * Never in it: a random number of the game's, a clock but dt's. The autopilot wriggles, and rides only in a show (HLD_botRides). Codex's and Dan's bodies: 34b-hold-bodies.js. Films: node tools/move-film.mjs holds; tests: tools/hands/hug.mjs,
 * ride.mjs, hold-ends.mjs, hold-pressed.mjs, hold-boss.mjs, hold-wire.mjs; window.__edHold. Private names start with HLD_. Its words are lines (34a-holds.lines.json: holds.*).
 * ============================================================================= */
REG.holds = {}; REG.mounts = {};   // (this part's registries: def('holds', ...), def('mounts', ...))
/** the colour of a hold, and of nothing else that is warned of in the deep: [its arms on the floor, its light]; and a ride's */
const HLD_COLOR = ['#ff5ad0', '#ffd0f4'], HLD_RIDE = '#a8f070';
/** pairs: who is in whose arms, or up on whom, now */
const HLD = { pairs: new Set() };
/** how near and in how clear a line a foe has to be that reaches for him; how long the depth a game begins in lets nobody be taken hold of; how long past the end of a hold the host waits for a player of another device to say how it went */
const HLD_K = { near: 90, first: 60, hear: .6 };

/* ---------- 1. the pair ---------- */
/** fn with both of p's bodies measured as the engine's figures of two are (EXE_measured): Codex and Dan by how high they stand */
const HLD_sized = (p, fn) => EXE_measured(p.m, fn, p.h);
/** the figure the engine is to take a body of its own for: its own where it has shoulders (Dan), else nobody's in particular (Codex: a plain one, as high as he floats) */
const HLD_PLAIN = Object.freeze({}), HLD_body = u => (u.rig instanceof E.Humanoid || (u.rig && u.rig.J && u.rig.J.shL) ? undefined : HLD_PLAIN);
/** has nothing else hero h's body: no way of his own, no lip, no rope, nobody's arms */
const HLD_free = h => h.alive && !h.dead && !actPlaced(h.act) && !(h.act && h.act.noDown);
/** does something in this level have hold of a hero, or reach for one, now: one at a time does (a mimic's tongue: 54a-mimic.js) */
const HLD_busy = () => HLD.pairs.size > 0 || ED.foes.some(m => m.alive && ((m.sp && REG.holds[m.sp.hold]) || (m.pat && REG.holds[m.pat.hold]) || (m.ai && m.ai.got) || m.trsLash > 0));
/** is hero h in somebody's arms, or up on somebody: what stands on the floor there is none of his (the waystone, a portal) */
const HLD_in = h => !!(h.act && h.act.pair);
/** may foe m reach for hero h now */
function HLD_may(m, h) {
  if (!mayPlace('holds') || PTY.vs || !(TUNE.holdTime > 0) || !h || !HLD_free(h) || (ED.mode === 'level' && ED.depth <= 1 && (ED.L.t || 0) < HLD_K.first)) return false;
  return Math.hypot(h.x - m.x, h.y - m.y) <= HLD_K.near && MON_los(m, h) && !HLD_busy();
}
/** what the two of them have in common: whose arms, whose back (S: the row), and which of them still is in it (his, its) */
function HLD_pair(kind, S, h, m) { const p = { kind, S, h, m, E0: null, act: null, its: null, his: true, t: 0, over: null }; HLD.pairs.add(p); return p; }
/** what an action of a pair is to everybody else (its flags: 20-hero.js) */
const HLD_ACT = { collide: false, cancel: false, interrupt: false, noDown: true, noShadow: true, quiet: true, slots: true, tall: true, clear: true, unsaid: true, moveK: 0 };
/** his action in it, p.act, and its act, p.its: each lets go of the pair as it ends, however it does. False: one of them is not to be had */
function HLD_binds(p, act, its, step) {
  const { h, m } = p; h.slotQ = null; h.dodgeQ = 0; p.act = startAction(h, Object.assign({ pair: p, holds: m, face: h.facing, z: h.z, rig: { air: true }, update(dt) { this.t += dt; HLD_thaws(p); const on = step(p, dt / (statusSpeed(h) || 1)); return h.act !== this || on; }, end() { if (p.his) { p.his = false; HLD_ends(p, 'gone' /* not words */); } } }, HLD_ACT, act));   // (what goes on from it, a lip caught, is an action of its own)
  p.its = foeAct(m, { name: its, by: h, pair: p, rig: {} }); return !!p.its;
}
/** the one way out of a pair, whatever ends it. Each of the two that is still in it has its body back: he comes down from where he was, on open floor, his blade in his hand; it has its mind again */
function HLD_ends(p, why) {
  if (p.over) return false; p.over = why; HLD.pairs.delete(p); const { h, m, act, its, E0 } = p, z = h.z || 0, his = p.his; p.his = false;
  if (E0 && !E0.over) { const was = [[h, h.act === act && why !== 'sunk'], [m, !!its && why !== 'sunk']].map(([q, on]) => (on ? null : [q, q.x, q.y, q.z])); HLD_sized(p, () => E0.end('let' /* not words */)); for (const w of was) if (w) [, w[0].x, w[0].y, w[0].z] = w; }   // (the engine puts both on open floor: not one whom something else has by now, nor where there is none under them)
  if (its && m.act === its) endFoeAct(m, 'let go' /* not words */); h.z = z; if (his && h.act === act) { endAction(h); if (h.alive && z > 2) HLD_drops(h, z); else h.z = 0; } return true;   // (slain up there, or gone on to something else, he is where he was)
}
/** is there nothing under u that would bear it: the dark, or deep water (in fire anybody stands, and burns) */
const HLD_sunk = u => { const M = ED.L && ED.L.map, t = M && M.floorTags ? M.floorAt(u.x, u.y) : null; return t === 'pit' || t === 'deep'; };
/** he is let go of in the air, z over the floor: down, and on his feet (or into what is there now, as anybody) */
function HLD_drops(h, z) {
  let vz = 0; h.z = z; h.inv = Math.max(h.inv, .4);
  startAction(h, { name: 'HLD_drops' /* not words */, cancel: false, collide: HLD_sunk(h) ? false : undefined, moveK: 0, z, tall: true, rig: { air: true }, update(dt) { vz -= 520 * TUNE.gravity * dt; this.z = z = Math.max(0, z + vz * dt); this.rig = { air: true, vz }; if (z > 0) return true; if (HLD_sunk(h)) return false; P.dust(h.x, h.y, 0, 5, { speed: 30 }); if (h.rig.land) h.rig.land(.4); handsEvent('landed', { h, k: .3 }); return false; } });
}
/** ice, or a blow that stuns, does not have him while somebody has him, or he somebody: his clock would stand still, and the two of them with it. Up there it loosens his hold by a notch */
function HLD_thaws(p) { const s = p.h.st; if (!s.freeze && !s.stun) return; delete s.freeze; delete s.stun; if (p.kind === 'ride' && p.E0.phase === 'on') p.E0.grip = Math.max(0, p.E0.grip - p.S.notch); }
/** what one who is held, or up there, asks for with his buttons and his stick: every press of a skill, of his roll (though he has none left) or of the use button; on: a skill's is held down */
function HLD_asks(p) {
  const h = p.h, I = heroInput(h), q = { move: MOV_stick(h), slot: !!h.slotQ, on: SLOT_ACTS.some(a => I.down(a)), dodge: h.dodgeQ > 0 || (h.dodges <= 0 && I.pressed('dodge')), use: !!p.used }; if (q.dodge) I.consume('dodge'); h.slotQ = null; h.dodgeQ = 0; p.used = false; return q;
}
/** the autopilot has him: it does by itself what a player would press for */
const HLD_bot = h => !!h.bot && !h.bot.manual;
/** the words both of them say this step, and where he is */
function HLD_told(p) {
  const { h, m, E0, act, its } = p, ride = p.kind === 'ride'; if (p.his && h.act === act) { const s = ride ? E0.riderState() : E0.heldState(); if (s) act.rig = s; act.z = h.z; act.face = h.facing; }
  if (its && m.act === its) { const s = ride ? E0.mountState() : E0.byState(); its.rig = s ? EXE_words(s) : {}; if (p.wrung) its.rig.struggled = act.rig.struggled = true; if (!p.his) its.by = null; }   // (its by: who is drawn with it)
}

/* ---------- 2. a hold ---------- */
/** foe m's reach for a hero, for the hold of that id: its special (m.sp), or a boss's pattern: its arms go wide, a colour and a growl of their own, then it lunges and they close, on him or on nothing */
function HLD_reach(m, id) {
  const S = REG.holds[id], met = new Set(), says = w => { Q.rig = m.rigState = w; }; let t = 0, st = 'reach' /* not words */, a = m.facing;
  const tel = FX.telegraph({ shape: 'arc', arms: true, x: m.x, y: m.y, r: S.reach, ang: a, half: S.half, dur: S.wind, owner: m, follow: m, followAng: true, color: HLD_COLOR[0] });
  sfxAt('hnd_growl', m, { pitch: .8 }); sfxAt('hnd_breath_in', m, { pitch: .7 }); MOV.applied = true;
  const Q = { kind: id, hold: id, rig: null, update(dt) {
    t += dt;
    if (st === 'reach') {
      if (t < S.wind - S.lock) a = m.facing = E.approachAng(m.facing, angTo(m, AI.target(m)), dt * S.turn); m.vx *= .8; m.vy *= .8; says({ seizing: 'reach' /* not words */, expr: 'angry' });
      if (t < S.wind) return true; st = 'lunge' /* not words */; t = 0; sfxAt('hnd_whoosh', m, { pitch: .8, vol: .8 }); P.dust(m.x, m.y, 0, 7, { speed: 50 });
    }
    if (st === 'lunge') {
      const v = t < S.lunge[1] ? S.lunge[0] : 0; m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; says({ seizing: 'reach' /* not words */, expr: 'shout' });
      AI.strike(q => Math.hypot(q.x - m.x, q.y - m.y) < S.reach + q.r - 2 && Math.abs(E.angDiff(a, angTo(m, q))) < S.half && !((q.z || 0) > 12), q => {
        const hit = { src: m, amount: m.dmg * S.bite, el: 'phys', kb: 0, ang: a, hold: id }; if (heroDodges(q, 0) && !(q.inv > 0)) { if (q.onDodgedHit) q.onDodgedHit(hit); return; } if (!m.act && dealDamage(q, hit)) onFoeHit(m, q);
      }, met);
      if (m.act) return false; if (t < S.lunge[1] + .04) return true; st = 'miss' /* not words */; t = 0; tel.cancelled = true; sfxAt('hnd_clap', m, { pitch: .5 });
    }
    m.vx *= Math.exp(-9 * dt); m.vy *= Math.exp(-9 * dt); says(t < S.miss - .2 ? { seizing: S.kind, gripLeft: 1, expr: 'angry' } : { expr: 'angry' }); return t < S.miss;
  } };
  return Q;
}
/** hero h has been met by a blow of foe m's that is the hold of that id (hit.hold: heroReact, 20-hero.js): from here on he is in its arms. The pair, or null: he is not to be had */
function HLD_takes(h, m, id) {
  const S = REG.holds[id]; if (MOV.off || !S || !m || !m.alive || !HLD_free(h) || (m.act && m.act.rank >= 5) || [...HLD.pairs].some(p => p.h === h || p.m === m)) return null;
  MOV.applied = true; const p = HLD_pair('hold' /* not words */, S, h, m), G = E.ACTIONS[S.grab].beats, shuts = G.slice(G.findIndex(b => b[0] === 'strike')).reduce((n, b) => n + b[1], 0); p.far = THR_far(h);
  const had = HLD_binds(p, { name: 'HLD_held' /* not words */, rig: { hurt: true }, use: () => [TX('holds.prompt.free'), TX('holds.verb.free'), () => { p.used = true; }] }, 'hugs', HLD_hugs);
  p.E0 = HLD_sized(p, () => new E.Hold(S.kind, { by: m, held: h, map: ED.L && ED.L.map, lump: false, heldRig: HLD_body(h), time: Math.max(.1, TUNE.holdTime - shuts) + (p.far ? HLD_K.hear : 0), then: S.then, tug: S.tug, creep: S.creep, open: 0, shove: S.shove })); if (!had) { HLD_ends(p, 'gone' /* not words */); return null; }
  HLD_sized(p, () => p.E0.update(S.skip)); HLD_told(p); handsEvent('seized', { h, by: m, how: S.kind }); if (ED.depth > 2 && HND_hand(h)) MOV_tip(h, 'held' /* not words */, TX('tip.holds.free'), HLD_COLOR[0]); return p;
}
/** a step of a hold, from the grab to the end of it, by whichever of the two is still in it */
function HLD_hugs(p, dt) {
  if (p.over) return false; const { h, m, S, E0: H, far } = p, q = p.his ? HLD_asks(p) : null, was = H.phase, end = w => HLD_sized(p, () => H.end(w)); p.t += dt; if (p.his) h.inv = Math.max(h.inv, .12);   // (he is the hold's: his pack strikes at the two of them, and nobody is hurt)
  if (q && was !== 'out' && (p.friend || m.st.freeze || m.st.stun)) { if (was === 'grab' && !p.shut) { HLD_ends(p, 'friend' /* not words */); return false; } p.friend = true; end('free' /* not words */); } else if (far && p.word && was === 'held') end(p.word);
  if (q && was === 'held' && p.its) { if (!p.sway) p.way = m.facing; p.sway = (p.sway || 0) + dt; m.facing = p.way + .28 * Math.min(1, p.sway * 4) * Math.sin(p.sway * 10); }   // (it swings him from side to side; what the hold says of where he is goes by that)
  const on = HLD_sized(p, () => H.update(dt, q && !far ? { move: q.move, jumpPressed: q.slot || q.dodge || q.use, struggle: HLD_bot(h) } : null));
  if (H.struck && was === 'grab') { p.shut = true; sfxAt('hnd_grip', h, { pitch: .7 }); sfxAt('hnd_body_body', h, { vol: .7 }); shake(2.5); game.freeze(.04); P.dust(m.x, m.y, 0, 6, { speed: 34 }); }
  if (H.struggled && p.his) { p.pop = .16; sfxAt('hnd_struggle', h, { vol: .8, pitch: 1 + .5 * (1 - H.left) }); P.sparks(h.x, h.y, (h.z || 0) + 14, 3, null, { color: HLD_COLOR[0], hot: HLD_COLOR[1] }); if (m.rig) m.rig.kick(1.6); }
  if (p.pop > 0) p.pop -= dt; p.wrung = false; if (p.his && H.phase === 'held') { rumbleGrip(h, H.left); if ((p.wrings = (H.struggled ? .5 : p.wrings === undefined ? .1 : p.wrings) - dt) <= 0) { p.wrings = .4; p.wrung = true; H.hit(h, m.facing, { weight: .8 }); if (m.rig) m.rig.kick(2.4); P.dust(m.x, m.y, 0, 2, { speed: 22 }); sfxAt('hnd_struggle', m, { vol: .5, pitch: .6 }); } }   // (let be, it wrings him, twice a second)
  if (H.phase === 'out' && !p.out) { p.out = H.why; if (ED.net === 'client' && p.its) netDid('HLD_out' /* not words */, h, h.aim, [p.out]); if (p.out === 'free') HLD_tears(p); else sfxAt('hnd_heave', m, { pitch: .6 }); }
  if (H.struck && p.out && p.out !== 'free') HLD_blow(p); if (p.over) return false; HLD_told(p);
  if (p.his && !H.heldState()) { p.his = false; if (h.alive && h.act === p.act) { h.z = 0; if (p.out !== 'free') HLD_laid(h); else endAction(h); } }   // (the end of it has let him go)
  if (p.its && !H.byState()) { p.its = null; if (p.out === 'free' && m.alive) HLD_dazed(m, S.after); else if (m.act && m.act.pair === p) endFoeAct(m); }
  if (!on) HLD_ends(p, H.over); return p.his;
}
/** he tears himself out of it, or a friend's blow has broken it */
function HLD_tears(p) {
  const { h, m } = p; h.inv = Math.max(h.inv, .5); sfxAt('hnd_heave', h, { pitch: h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1.1 }); sfxAt('hnd_slip', m, { pitch: .7 }); shake(2); P.ring(h.x, h.y, 4, 26, HLD_COLOR[1], .3); P.sparks(h.x, h.y, (h.z || 0) + 14, 12, null, { color: HLD_COLOR[0], hot: '#ffffff' });
  handsEvent('freed', { h, by: m, why: p.friend ? 'friend' : 'force' }); if (p.far && p.friend) NET.event('torn' /* not words */, { p: h.pid });   // (his own copy hears of it at once)
}
/** he did not: down on the floor with him. It costs him little (S.blow of its own blow's): the ground under him, and the time he lies there */
function HLD_blow(p) {
  const { h, m, S } = p, x = h.x, y = h.y; h.inv = 0; P.dust(x, y, 0, 16, { speed: 80, size: 1.6 }); P.ring(x, y, 4, 30, '#fff2c4', .3); P.bits(x, y, 2, 8, SKM_ROCK); MON_cracks(x, y, 18, 1.6); sfx('boom', { vol: .45, pitch: 1.2 }); sfxBody(h, { hard: 1 }); shake(5); game.freeze(.06); if (m.rig) m.rig.kick(-5);
  dealDamage(h, { src: m, amount: m.dmg * S.blow * TUNE.holdHit, el: m.el, kb: 0, ang: m.facing, now: true });   // (now: no roll of another device's player is waited for)
}
/** he lies where the slam has left him, on his back, and gets up again as from any fall (heroKnocked, 24d-hero-falls.js) */
function HLD_laid(h) { h.hitA = h.facing; heroKnocked(h, .45, 'back'); }
/** has a pair's foe its place in it still (asked in place of what his action says: foeKept, 30-foe-acts.js) */
const HLD_keeps = (m, by, a) => a.net || (!!a.pair && a.pair.its === a);
def('foeActs', 'hugs', { rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, placed: true, keeps: HLD_keeps,
  update(dt, m, a, all) { const p = a.pair; if (!p || p.over) return false; if (!p.his) HLD_hugs(p, all); return m.act !== a || !p.over; },
  struck(hit, m, a) { const p = a.pair, by = hit.src; if (p && p.his && ((by && by !== p.h && by !== m && by.team === 'hero') || hit.stun || (hit.kb || 0) >= 200)) p.friend = true; },
  end(why, m, a) { const p = a.pair; if (!p || p.its !== a) return; p.its = null; if (ED.net === 'client' && why === 'lost' && p.his && p.E0.phase !== 'out') p.friend = true; else HLD_ends(p, why); } });   // (another copy's word that it has him no more, before he knew: a friend's doing. He bursts out here too)

/* ---------- 3. dazed ---------- */
/** foe m stands dazed for secs: its head goes round, stars about it, open to any blow, and its back to whoever would climb it */
function HLD_dazed(m, secs) { if (m.act && m.act.pair && m.act.pair.its !== m.act) endFoeAct(m); return foeAct(m, { name: 'dazed', dur: secs }); }   // (what he has just torn himself out of, or leapt off, is over)
def('foeActs', 'dazed', { rank: 2, noMind: true,
  wear: { rig: (m, u) => (u > .86 ? { stance: null, expr: 'angry' } : { dizzy: clamp((.86 - u) * 5, 0, 1), expr: 'wince' }), blob: () => ({ squash: -.12 + .1 * Math.sin(game.time * 6), squint: true }), crawler: () => ({ crouch: 1, hurt: 1, curl: .2 }) },
  show(dt, m) { if (Math.random() < dt * 8) P.glints(m.x + (Math.random() - .5) * 10, m.y + (Math.random() - .5) * 10, (foeTop(m) + 2) * MOV_tall(game.view), 1, '#fff2c4', 4); } });

/* ---------- 4. up on its shoulders ---------- */
/** the row of foe m as something he gets up on, or undefined: by its kind (a boss: by its own id) */
const HLD_mount = m => REG.mounts[(m.boss && m.bossDef && m.bossDef.id) || (m.arch && m.arch.id) || m.kind];
/** may hero h climb foe m now: it is open to it (S.open), and nobody has it or has just come off it */
function HLD_climbs(h, m) {
  const S = HLD_mount(m); return !!S && !MOV.off && !PTY.vs && TUNE.rideGrip > 0 && m.alive && !(m.spawnT > 0) && !m.falling && !m.dormant && !m.untargetable && !((m.z || 0) > 2) && !m.st.freeze && !(m.act && m.act.rank >= 4) && !m.exeBy && !(m.HLD_rest > game.time) && HLD_free(h) && !(h.dodgeT > 0) && S.open(m);
}
/** hero h leaps up onto foe m's shoulders: his action and its act 'ridden', for as long as he is up. The pair, or false */
function HLD_ride(h, m) {
  const S = HLD_mount(m); if (!S || !HLD_climbs(h, m)) return false; MOV.applied = true; const p = Object.assign(HLD_pair('ride' /* not words */, S, h, m), { way: m.facing, v: 0, gait: 0, next: S.first, swings: 0, fist: null, hits: new Map(), off: null, lands: null, bolt: 0, brink: 0, heard: m.HLD_n, hurt: h.NET_hn, far: THR_far(h) }); m.reelT = 0;
  const had = HLD_binds(p, { name: 'HLD_rides' /* not words */, leash(dx, dy) { if (p.its) { m.x += dx; m.y += dy; } }, takes: (hit, amt) => HLD_struck(p, hit, amt), says: () => (p.its && p.E0.phase === 'on' /* not words */ ? [NET.idOf(m), netR1(m.x), netR1(m.y), netR2(p.way), Math.round(p.v), netR2(p.E0.grip)] : null),
    use: () => (p.E0.phase === 'on' /* not words */ ? ['{key:interact} ' + TX('holds.prompt.leap'), TX('holds.verb.leap'), () => { p.used = true; }] : null) }, 'ridden' /* not words */, HLD_ridden);
  p.E0 = HLD_sized(p, () => new E.Ride(h, m, { map: ED.L && ED.L.map, rig: HLD_body(h), onto: S.onto, seat: S.seat, every: 0, gain: 0, stab: 0, stabTime: S.stabTime, wear: p.far ? 0 : S.notch / (.2759 * S.k * TUNE.rideGrip) })); if (!had) { HLD_ends(p, 'gone' /* not words */); return false; }   // (.2759: what the engine's lurch wears at 1, over all of it)
  HLD_told(p); sfxAt('hnd_whoosh', h, { vol: .6, pitch: 1.3 }); P.dust(h.x, h.y, 0, 7, { speed: 44 }); return p;
}
/** the use button on a giant on its knees: he crouches to spring, which both begin with: let go by then it is a tap, and he fells it (23-executions.js); held on, he goes up onto its shoulders for one last ride */
function HLD_springs(h, m) {
  if (ED.net === 'client') netDid('HLD_springs' /* not words */, h, h.aim, [NET.idOf(m), netR1(m.x), netR1(m.y)]);
  const still = () => m.alive && !m.exeBy && !(m.act && m.act.rank >= 4), fells = () => { if (THR_far(h) || !still()) return; m.reelT = Math.max(m.reelT || 0, game.time + .1); exeStart(h, m, 'finish'); }; m.reelT = Math.max(m.reelT || 0, game.time + .6); MOV.applied = true;   // (another device's player says himself with what he finishes it: 98-net.js netExecute)
  return tapOrHold(h, { beat: { secs: .15, face: angTo(h, m), rig: () => ({ pose: 'crouch' /* not words */, crouch: true, expr: 'angry' }), update: () => m.alive }, tap: fells, hold: () => { if (!still() || !HLD_ride(h, m)) fells(); }, act: { frail: false, interrupt: false, unsaid: true } });
}
/** the foes there are that can be climbed have a use of it on them (17-hands.js), added as they are first open to it, on every copy */
BUS.on('step', ({ L: L0 }) => {
  for (const p of HLD.pairs) { const { h, m, its } = p; if ((its && !ED.foes.includes(m)) || (h.act !== p.act && m.act !== its)) HLD_ends(p, 'gone' /* not words */); else if (its && !m.boss && HLD_sunk(m)) { m.flungBy = h; HLD_ends(p, 'sunk'); } }   // (it, or both, put elsewhere with nobody told: a new place, a tool. Or a bridge has gone from under them)
  if (MOV.off || !L0 || PTY.vs) return; for (const m of ED.foes) { const S = !m.HLD_use && m.alive && HLD_mount(m); if (!S || !S.open(m)) continue; MOV.applied = true; const named = m.elite === 2 || m.boss;
    m.HLD_use = addUse(L0, { of: m, id: 'ride' /* not words */, foe: true, r: 16, can: h => HLD_climbs(h, m), text: () => TX(named ? 'holds.prompt.ride_named' : 'holds.prompt.ride', { monster: m.name }), verb: TX('holds.verb.ride'), press: h => (HLD_ride(h, m) ? undefined : false), bot: () => true, tip: ED.depth > 2 ? ['ride' /* not words */, TX('tip.holds.ride'), HLD_RIDE] : undefined }); }
}, 'global');
/** what a blow on one who is up there does (its pack strikes at its knees, and at nothing): only what flies and what bursts reaches him, half of it, and it loosens his hold */
function HLD_struck(p, hit, amt) {
  const T = hit.tags || [], R = p.E0; if (!(T.includes('proj') || T.includes('blast')) || R.phase !== 'on') return 0; R.hit(p.h, hit.src || p.h.facing, { weight: .8 }); return amt * .5;
}
/** a step of the ride: first the mount goes where he leans, its figure with it, then he (the engine's section 31, THE ORDER); by whichever of the two is still in it */
function HLD_ridden(p, dt) {
  if (p.over) return false; const { h, m, S, E0: R, far } = p; p.t += dt;
  if (p.its) { HLD_goes(p, dt); if (p.its) { HLD_told(p); if (p.fist) p.its.rig.attack = p.fist.state; if (p.brink > 0) Object.assign(p.its.rig, { tottering: clamp(1.05 - p.brink / S.brink, .3, 1), totterDir: 0 }); m.vz = 0; animFoe(m, dt * foeClock(m)); p.its.posed = ED.t; } }
  if (!p.his) return false; h.inv = Math.max(h.inv, R.phase === 'on' ? 0 : .1); const q = HLD_asks(p), on = HLD_sized(p, () => R.update(dt, HLD_bot(h) ? HLD_botRides(p, dt) : { move: q.move, attack: !far && (q.slot || q.on) }));
  if (R.landed) { sfxAt('hnd_grip', h, { pitch: .8 }); handsEvent('mounted', { h, on: m }); shake(1.5); P.dust(m.x, m.y, 0, 8, { speed: 40 }); }
  if (R.stabbed && !far && p.its) HLD_stabs(p); if (R.phase === 'on') rumbleGrip(h, R.grip); if (p.over) return false;
  if (ED.net === 'client' && h.NET_hn !== p.hurt) { p.hurt = h.NET_hn; R.hit(h, h.hitA === undefined ? h.facing : h.hitA + Math.PI, { weight: .8 }); }   // (a bolt has met him: the host has said so)
  if ((q.dodge || q.use) && !far && R.phase === 'on') HLD_leaps(p); if (R.phase === 'out' && !p.off) { p.off = R.why; HLD_isOff(p); }
  HLD_told(p); if (!on) HLD_down(p); return on;
}
/** the way he leaps off it, and how far: where he pushes, else behind it, else wherever there is floor to come down on */
function HLD_leaps(p) {
  const { h, m, E0: R } = p, L0 = ED.L, st = MOV_stick(h), own = Math.hypot(st[0], st[1]) > .3 ? Math.atan2(st[1], st[0]) : null, f = p.way + Math.PI, q = L0 && L0.map ? HNB_down(L0, m.x, m.y, [0, .6, -.6, 1.2, -1.2, 1.9, -1.9, 2.6, -2.6, Math.PI].map(a => f + a), 46, m.r + 12, own) : null;
  p.lands = q || { dir: own === null ? f : own, d: 30, roll: false }; HLD_sized(p, () => R.off(p.lands.dir, { dist: p.lands.d }));
}
/** he has left its shoulders, by his own leap or thrown */
function HLD_isOff(p) {
  const { h, m, E0: R } = p, own = p.off === 'off', q = p.lands; if (ED.net === 'client' && p.its) netDid('HLD_off' /* not words */, h, own && q ? q.dir : (R.action && R.action.o && R.action.o.dir) || 0, [p.off, NET.idOf(m), netR1(m.x), netR1(m.y), netR2(p.way), own && q ? netR2(q.dir) : netR2((R.action && R.action.o && R.action.o.dir) || 0), own && q ? q.d : 0, own && q && q.roll ? 1 : 0]);
  handsEvent(own ? 'leaptOff' : 'thrownOff', { h, on: m }); sfxAt('hnd_whoosh', h, { pitch: own ? 1.2 : .9 }); h.inv = Math.max(h.inv, .5); if (!own) { shake(3); sfxAt('hnd_growl', m, { pitch: .7 }); } p.bolt = own ? p.S.bolt : p.S.rest;
}
/** he is down again: into a roll, or, thrown, flat, as the throw has laid him */
function HLD_down(p) {
  const { h, m } = p, s = p.act.rig, lie = s && s.down > 0 ? s.lie || 'back' : null, q = p.lands; p.his = false; h.z = 0; m.HLD_rest = game.time + p.S.rests;
  if (h.act === p.act && h.alive) {
    if (p.off === 'thrown' /* not words */) { h.hitA = h.facing; heroKnocked(h, .4, lie); sfxBody(h, { hard: .8 }); shake(2); P.dust(h.x, h.y, 0, 9, { speed: 50 }); }
    else { handsEvent('landed', { h, k: .5 }); P.dust(h.x, h.y, 0, 7, { speed: 44 }); if (!(q && q.roll && MOV_roll(h, q.dir))) endAction(h); }
  } HLD_through(p);
}
/** one of the two has done with it: with nobody left in it the pair is over */
function HLD_through(p) { if (!p.his && !p.its) HLD_ends(p, p.off || 'gone' /* not words */); }
/** his blade goes into its neck: it hurts, it is what it lashes out at, and the last one is the end of it */
function HLD_stabs(p) {
  const { h, m } = p, el = (h.look && h.look.el) || 'phys', N = E.backOf(m, 'neck' /* not words */, { seat: p.S.seat }), z = (N.z + 3) * MOV_tall(game.view), last = m.hp <= m.maxHp * TUNE.exeLife * (m.elite ? .6 : 1) && !m.boss; if (ED.net === 'client') netDid('HLD_stab' /* not words */, h, h.aim, [NET.idOf(m)]);
  sfxAt('hnd_blade_in', m, {}); sfx('slash2', { vol: .35 }); P.impact(N.x, N.y, z, 5, '#ffe6a0'); P.sparks(N.x, N.y, z, 9, p.way, { color: '#ffd36a' }); if (el !== 'phys') elBurst(N.x, N.y, z, el, 7); game.freeze(.035); shake(2);
  if (last) { HLD_slays(p); return; } dealDamage(m, Object.assign(heroHit(h, TUNE.rideStab, { tags: ['melee', 'ride' /* not words */] }), { kb: 0, ang: p.way })); if (m.alive) p.next = Math.min(p.next, .1); if (m.rig) m.rig.kick(3);
}
/** the last one: it goes down like a tree, and he is off it as it falls */
function HLD_slays(p) {
  const { h, m } = p; m.lies = Object.assign({}, m.lies, { dieBy: 'face', from: Math.PI }); slowMo(.4, .3, 'execute' /* not words */); P.text(h.x, h.y, (h.z || 0) + (h.head || 26) + 8, CAPS(TX('execution.executed')), '#ffb04a'); if (ED.net === 'client') return;   // (the host's to say that it is dead)
  h.hp = Math.min(h.maxHp, h.hp + h.maxHp * TUNE.exeHeal); h.dodges = Math.min(h.maxDodge, h.dodges + 1); makeNoise({ x: m.x, y: m.y, z: 10, loud: EXE.noise.finish }, m); BUS.emit('execute', { h, m, kind: 'finish' /* not words */, how: 'ride' /* not words */ }); killUnit(m, { src: h, amount: m.hp, el: (h.look && h.look.el) || 'phys', tags: ['execute', 'melee'] });
}
/* where it goes */
/** what lies ahead of a body so wide going that way: 'wall', 'pit', 'deep', 'lava', a thing, or null: open floor */
function HLD_ahead(m, a, more = 4) {
  const M = ED.L && ED.L.map; if (!M) return null; const c = Math.cos(a), s = Math.sin(a), d = m.r + more, x = m.x + c * d, y = m.y + s * d; if (foeWall(x, y, 0)) return 'wall' /* not words */; const t = foeThing(m, c, s, more); if (t) return t; const tag = M.floorAt(x, y); return EXE_FALLS[tag] ? tag : M.solidAt(x, y) ? 'wall' /* not words */ : null;
}
/** a step of where it goes: the way he leans at a run; left to itself it blunders on at a walk, weaving, and turns from what would be the end of it; heaving it all but stands. Then its fists, and what it runs into */
function HLD_goes(p, dt) {
  const { m, S, E0: R } = p, up = p.his && R.phase === 'on', bolts = !up && !!p.off; p.gait += dt;
  if ((!up && !bolts) || m.st.freeze || m.st.stun) { m.vx = m.vy = 0; p.v = 0; return; }   // (he is on his way up: it stands there dazed. In ice, or stunned, it stands under him, and he may stab)
  if (bolts && (p.bolt -= dt) <= 0) { HLD_loose(p); return; } if (up) HLD_lashes(p, dt); if (!p.its) return; const heave = up && !!p.fist;
  if (up && p.far) { HLD_follows(p, dt); return; }
  const [sx, sy] = up ? R.steer : [0, 0], led = Math.hypot(sx, sy) > .3; let want = led ? Math.atan2(sy, sx) : p.way + (bolts ? 0 : Math.sin(p.gait * 2.7 + (m.ph || 0)) * .9);
  if (!led && !bolts) for (const d of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) if (!HLD_ahead(m, want + d, 14)) { want += d; break; }
  if (!heave) p.way = E.approachAng(p.way, want, dt * S.turn * (led ? 1 : .6)); p.led = led || bolts; const pace = TUNE.ridePace * (bolts ? (p.off === 'off' ? 1.25 : 0) : heave ? .25 : led ? 1 : .45); p.v = approach(p.v, pace, dt * (heave ? 420 : 260));
  const c = Math.cos(p.way), s = Math.sin(p.way), on = (m.facing = p.way, p.v > 20 || p.brink > 0) ? HLD_ahead(m, p.way) : null; m.vx = c * p.v; m.vy = s * p.v; if (on && HLD_meets(p, on, dt)) return;
  p.brink = Math.max(0, p.brink - dt); m.x += m.vx * dt; m.y += m.vy * dt; collideUnit(m); m.z = 0; HLD_treads(p, dt);
}
/** its feet, and whoever is in their way */
function HLD_treads(p, dt) { const m = p.m; HLD_bowls(p); if (sfxRun(p, 'hnd_body_stone', p.v * dt, 30, clamp(p.v / 120, 0, 1), m)) { P.dust(m.x - Math.cos(p.way) * 4, m.y - Math.sin(p.way) * 4, 0, 3, { speed: 26 }); shake(.7); } }
/** are his hands on it still, though he is on his way off it: it stands for that */
const HLD_clings = p => { const s = p.his && !p.E0.over && p.E0.mountState(); return !!s && !!s.seized; };
/** what it meets ahead: a wall or a thing it runs into, or the end of the floor, where it teeters for a moment before it goes over. True: it goes no further this step */
function HLD_meets(p, on, dt) {
  const { h, m, S } = p, c = Math.cos(p.way), s = Math.sin(p.way);
  if (EXE_FALLS[on]) { p.v = 0; m.vx = m.vy = 0; if (!p.led || p.fist) return true; if (!p.brink) { sfxAt('hnd_growl', m, { pitch: 1.3 }); P.dust(m.x + c * 9, m.y + s * 9, 0, 5, { speed: 24 }); } p.brink += dt; if (p.off ? HLD_clings(p) || p.brink < .22 : p.brink < S.brink) return true; if (!m.boss) HLD_over(p, on); else { p.brink = 0; p.way += Math.PI; } return true; }   // (he leaps: it goes as his boots have left it, never with him. A boss shies from it)
  if (on !== 'wall' && on.hittable) { if (!p.hits.has(on)) { p.hits.set(on, p.t); hitThing(on, bodyHit({ src: h, amount: heroHit(h, 1.5).amount, el: 'phys', kb: 200, ang: p.way })); sfxAt('hnd_body_wood', m, {}); } if (on.dead || !on.solid) return false; if (on.kind === 'keg') { p.v = Math.min(p.v, 14); return true; } }   // (a keg: its fuse is lit, and it stands over it)
  if (p.v < S.crash || p.t - (p.crashT || -9) < .5) return false; p.crashT = p.t; const hard = clamp(p.v / 120, .4, 1.2);
  foeCrash(m, { into: 'wall', by: h, shown: h, ang: p.way, speed: p.v * 2, own: { src: h, amount: heroHit(h, TUNE.rideHit * 1.5 * hard).amount + m.maxHp * (m.boss ? .01 : .06), el: 'phys', kb: 0, ang: p.way + Math.PI, tags: ['body', 'ride' /* not words */] } }); p.v = -30; m.x -= c * 2; m.y -= s * 2; if (!m.alive || !p.its) return true;
  if (!p.his || p.E0.phase === 'out') { HLD_loose(p, true); return true; } p.E0.grip = Math.max(0, p.E0.grip - S.notch * .5); p.next = Math.max(p.next, .5); p.way += Math.PI * (m.ph > 3 ? .8 : -.8); return true;   // (with him on it the wall shakes him too, and it reels round)
}
/** a mount whose rider plays on another device, on the host: it is where his copy has it (his frames: says), and does here to whoever is about, and to itself, what it does there */
function HLD_follows(p, dt) {
  const { h, m, E0: R } = p, q = h.net && h.net.extra && h.net.extra.q; if (!Array.isArray(q) || NET.get('foe', q[0]) !== m) return; const ran = clamp(HUB.now - (h.NET_frame ? h.NET_frame.t : HUB.now), 0, .25) * clamp(netNum(q[4]), 0, 200), x = netNum(q[1], m.x) + Math.cos(netNum(q[3])) * ran, y = netNum(q[2], m.y) + Math.sin(netNum(q[3])) * ran, d = Math.hypot(x - m.x, y - m.y), k = d > 90 ? 0 : 1 - Math.exp(-16 * dt);   // (ran: how far it has run there since he said so)
  p.way = E.approachAng(p.way, netNum(q[3], p.way), dt * 12); m.facing = p.way; p.v = clamp(netNum(q[4]), 0, 1.4 * TUNE.ridePace); R.grip = clamp(netNum(q[5], 1), .02, 1); const on = p.v > 20 ? HLD_ahead(m, p.way) : null; if (on && !EXE_FALLS[on]) HLD_meets(p, on, dt); if (!p.its) return;
  m.vx = Math.cos(p.way) * p.v; m.vy = Math.sin(p.way) * p.v; m.x += (x - m.x) * k; m.y += (y - m.y) * k; collideUnit(m); m.z = 0; HLD_treads(p, dt);
}
/** over the edge, into the water or the fire: it is gone, to his name; he with it, unless he has leapt: then he has the lip, or is thrown clear of the fire with his boots alight */
function HLD_over(p, on) {
  const { h, m } = p, c = Math.cos(p.way), s = Math.sin(p.way), up = p.his && p.E0.phase !== 'out', d = m.r + 6, x = m.x + c * d, y = m.y + s * d; m.flungBy = h; if (ED.net === 'client' && up) netDid('HLD_off' /* not words */, h, p.way, ['over' /* not words */, NET.idOf(m), netR1(m.x), netR1(m.y), netR2(p.way), on]);
  if (up) { const z = h.z, to = MOV_ashore(ED.L, x, y, h.r) || { x: h.x, y: h.y }; HLD_ends(p, 'over' /* not words */); h.x = x; h.y = y; h.z = z; if (h.alive && !(on === 'pit' && MOV_hang(h, to))) { h.x = to.x; h.y = to.y; HLD_drops(h, z); if (on === 'lava') { h.inv = 0; dealDamage(h, { src: null, amount: h.maxHp * .06 + 2, el: 'fire', kb: 0, tags: ['floor'] }); h.inv = .4; } } }
  else { const a = p.its; p.its = null; if (a && m.act === a) endFoeAct(m, 'let go' /* not words */); HLD_through(p); }
  if (ED.net === 'client') return; m.x = x; m.y = y; m.vx = c * 40; m.vy = s * 40; m.kbT = .15; if (on === 'pit') { if (m.act) endFoeAct(m, 'fell'); sfxAt('hnd_growl', m, { pitch: 1.5 }); return; }   // (into the dark by the depth's own rule: MKA_fallCheck)
  THR_sinkFx(on, x, y); BUS.emit('execute', { h, m, kind: 'finish' /* not words */, how: 'ride' /* not words */ }); killUnit(m, { src: h, amount: m.hp, el: on === 'lava' ? 'fire' : 'phys', tags: ['execute', 'fall'] }); m.gone = true;
}
/** its run is over: it has its mind again, or (dazed: it has met a wall) stands there with its head going round */
function HLD_loose(p, dazed = false) { const m = p.m; p.its = null; if (m.alive) { if (dazed) HLD_dazed(m, p.S.daze); else if (m.act && m.act.pair === p) endFoeAct(m); } HLD_through(p); }
/** whoever stands in its way is bowled aside, once a second each */
function HLD_bowls(p) {
  const { h, m } = p; if (p.v < 40) return;
  eachEnemy('hero', m.x, m.y, m.r + 6, u => { if (u === m || u.boss || (u.act && u.act.rank >= 5) || p.t - (p.hits.has(u) ? p.hits.get(u) : -9) < 1) return; p.hits.set(u, p.t); const side = E.angDiff(p.way, angTo(m, u)) > 0 ? 1 : -1; dealDamage(u, Object.assign(heroHit(h, TUNE.rideHit * .5, { tags: ['aoe', 'ride' /* not words */] }), { kb: 190, up: 80, ang: p.way + side * .9, stun: .4 })); P.impact(u.x, u.y, 12, 6, '#fff2c4'); sfx('punch', { vol: .4 }); });
}
/** is there floor to come down on that way from foe m, as far as it throws anybody */
const HLD_soft = (m, a) => [20, 34].every(d => botWalkable(ED.L, m.x + Math.cos(a) * d, m.y + Math.sin(a) * d));
/** its fists: it lashes out for him by itself every so often, at once when he has stabbed it, on the side where there are more of its own; he sees by the dip which way it will throw him. The blow goes through everybody on that side. In a shared world the host says when (m.HLD_n) */
function HLD_lashes(p, dt) {
  const { h, m, S, E0: R } = p, F = p.fist;
  if (F) {
    F.t += dt; const u = F.t / F.T; F.state = u < .36 ? { spec: F.spec, phase: 'wind', u: u / .36 } : u < .56 ? { spec: F.spec, phase: 'active', u: (u - .36) / .2 } : { spec: F.spec, phase: 'recover', u: clamp((u - .56) / .44, 0, 1) };
    if (u >= .36 && !F.went) { F.went = true; if (!p.far) R.grip = Math.max(0, R.grip - S.tire / TUNE.rideGrip); sfxAt('hnd_whoosh', m, { pitch: .7 }); shake(2.5); HLD_sweeps(m.x, m.y, p.way + F.side * .7, S.reach + 6, S.half, F.side, h); handsEvent('bucked', { h, on: m, k: clamp(S.k, 0, 1), left: clamp(R.grip, 0, 1) }); }
    if (F.went && u < .62) hitCone('hero', m.x, m.y, p.way + F.side * .7, S.reach, S.half, q => (q === m ? null : Object.assign(heroHit(h, TUNE.rideHit, { tags: ['melee', 'aoe', 'ride' /* not words */] }), { kb: 235, up: 70, ang: Math.atan2(q.y - m.y, q.x - m.x) + F.side * -.5 })), F.met);
    if (u >= 1) { p.fist = null; p.next = S.every; } return;
  }
  if (ED.net === 'client') { if (m.HLD_n && m.HLD_n !== p.heard && HLD_lash(p, Math.sign(m.HLD_n))) p.heard = m.HLD_n; return; }
  if (p.brink > 0 || (p.next -= dt) > 0) return; let n = 0; eachEnemy('hero', m.x, m.y, S.reach + 6, q => { if (q !== m) n += E.angDiff(p.way, angTo(m, q)) > 0 ? 1 : -1; }); let side = n ? Math.sign(n) : p.swings % 2 ? -1 : 1; if (!HLD_soft(m, p.way - side * Math.PI / 2) && HLD_soft(m, p.way + side * Math.PI / 2)) side = -side;   // (it throws him the other way: never into the fire where it can be helped)
  if (HLD_lash(p, side)) m.HLD_n = side * (Math.abs(m.HLD_n || 0) % 9 + 1);
}
/** one of them, to that side (1: its right), each harder: it throws him square over its other side, so he leans the way the blow goes, and keeps his seat. False: it is at something */
function HLD_lash(p, side) {
  const { m, S, E0: R } = p; if (R.phase !== 'on' || !R.buck(S.k * (1 + .12 * p.swings), { dir: p.way - side * Math.PI / 2 })) return false;
  p.swings++; p.fist = { side, t: 0, T: .85 * Math.sqrt((m.rig && m.rig.o && m.rig.o.size) || 1), met: new Set([m]), went: false, spec: S.swing[side > 0 ? 1 : 0], state: null }; sfxAt('hnd_growl', m, { vol: .8, pitch: 1.05 }); return true;
}
/** the way its fist goes through whoever is there: a crescent over the floor, from behind it round to the front, dust off its end (every copy sees it: one of NET_MAKERS; shown: the rider, whose own copy has) */
function HLD_sweeps(x, y, a, r0, half, side, shown = null) {
  if (shown && ED.net === 'client' && NET_making && shown === netOwn()) return; P.ring(x, y, 8, r0 + 4, '#fff2c4', .22); for (let i = 0; i < 9; i++) { const q = a + (Math.random() * 2 - 1) * half; P.dust(x + Math.cos(q) * r0 * .8, y + Math.sin(q) * r0 * .8, 2, 1, { speed: 40 }); }
  FX.visual(.24, (r, u) => { if (!r.visible(x, y, 0, 60, 60, 20)) return; const k = clamp(u / .55, 0, 1), from = a - side * half, to = from + side * 2 * half * k, back = from + side * 2 * half * clamp((u - .3) / .7, 0, 1), lo = Math.min(back, to), hi = Math.max(back, to), al = (1 - u) * .85; r.decal(() => { r.groundArc(x, y, r0 * .45, r0, lo, hi, '#ffe9b8', al * .55); r.groundArc(x, y, r0 * .78, r0, lo, hi, '#ffffff', al); }, { emissive: .5 }); });
}
def('foeActs', 'ridden', { rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, placed: true, keeps: HLD_keeps,
  update(dt, m, a, all) { const p = a.pair; if (!p || p.over) return false; if (!p.his) { p.t += all; HLD_goes(p, all); if (m.act === a) { HLD_told(p); a.posed = ED.t; animFoe(m, all); } } return m.act !== a || !p.over; },
  end(why, m, a) { const p = a.pair; if (!p || p.its !== a) return; p.its = null; if ((!m.alive || why === 'dead') && p.his && p.E0.phase === 'on') HLD_leaps(p); else if (p.his && p.E0.phase === 'out') { /* (he is off it already, in the air) */ } else HLD_ends(p, why); } });   // (slain under him he leaps clear of it)
/** what an autopilot does up there, in a show: at its pack, else round about; against each lurch; a stab between two; off it before it has him off, or at the brink */
function HLD_botRides(p, dt) {
  const { m, E0: R, fist: F } = p; if (R.phase !== 'on') return null; if (R.grip < .3 || p.brink > .12) { HLD_leaps(p); return null; } if (F) { const a = p.way + F.side * Math.PI / 2; return { move: [Math.cos(a), Math.sin(a)] }; }
  let best = null, bd = 150; for (const q of ED.foes) if (q !== m && q.alive && !(q.spawnT > 0)) { const d = Math.hypot(q.x - m.x, q.y - m.y); if (d < bd) { bd = d; best = q; } } const a = best ? angTo(m, best) : p.way; p.botT = (p.botT || 1.1) - dt; const stab = p.botT <= 0; if (stab) p.botT = 1.6; return { move: [Math.cos(a), Math.sin(a)], attack: stab };
}

/* ---------- 5. how they are seen ---------- */
/** the hero who is drawn with foe m: in its arms, or up on it; undefined: nobody. By their pair, or on another copy of a shared world by its act */
function HLD_whom(m) {
  const a = m.act; if (!a || !m.alive || (a.name !== 'hugs' && a.name !== 'ridden')) return undefined; const p = a.pair, h = p ? (p.his && p.its === a && !p.over ? p.h : null) : a.net ? a.by : null; return h && !h.dead && h.rig ? h : undefined;
}
/** foe m and that hero as one picture: each limb of either before or behind the other's by where it is, a dark line between them. False: there is nobody, and it is drawn alone.
 *  (From A12e on the engine joins two Humanoids that have hold of each other by itself, its section 36, but without what they wear, drawExtra: a Brute's collar and stitches. This draws them once there too, dress and all.
 *  To leave a pair to the engine: false here, and in HLD_joined, where h.rig is a Humanoid) */
function HLD_one(m, g, ox, oy, view) {
  const h = m.act ? HLD_whom(m) : undefined; if (!h) return false; const part = (u, near, draw) => ({ x: u.x, y: u.y, z: u.z || 0, near, draw }), cv = E.charView(view), deep = j => (m.rig && m.rig.J && m.rig.J[j] ? cv.depth(...m.rig.worldOffset(m.rig.J[j])) : 0);
  const X = m.drawExtra, own = !X ? [] : X.length < 5 ? [part(m, deep('head') + 1, X)] : [part(m, deep('head') + 1, (c, x, y, v) => X(c, x, y, v, 'head')), part(m, Math.max(deep('handL'), deep('handR'), deep('elbowL'), deep('elbowR')) + 1, (c, x, y, v) => X(c, x, y, v, 'arms'))];   // (what it wears goes with the part of it that wears it)
  const W = m.rig.bosWorn; if (W) { if (W[0]) own.push(part(m, -99, W[0])); if (W[1]) own.push(part(m, deep('head') + 1, W[1])); }   // (a boss's dress, 36-bosses.js)
  E.drawTogether(g, ox, oy, view, [m.rig, ...own, h.rig instanceof E.Humanoid ? h.rig : part(h, 0, (c, x, y, v) => h.rig.draw(c, x, y, v)), h.drawExtra && part(h, 1, h.drawExtra)]); return true;
}
/** is hero h drawn with the foe who has him, or whom he rides (drawHero leaves him out then) */
function HLD_joined(h, r) {
  const p = h.act && h.act.pair, m = p ? p.m : ED.net === 'client' && h.net ? ED.foes.find(q => q.act && HLD_whom(q) === h) : null; if (!m || HLD_whom(m) !== h) return false; const s = m.scale || 1; return r.visible(m.x, m.y, m.z, 60 * s, 40 * s, 110 * s);
}
/** what is left of the hold on him, over the two of them: two arrows that go to and fro (that is what frees him), nearer as it wears out, and brighter for each tug */
BUS.on('draw', e => {
  if (UI_bare()) return; const r = e.r;
  for (const p of HLD.pairs) {
    const { h, m, E0 } = p; if (p.over || !p.his || p.kind !== 'hold' || E0.phase === 'out' || (E0.phase === 'grab' && !p.shut) || !r.visible(m.x, m.y, m.z, 20, 20, 60)) continue;
    const top = foeCrown(m, r.view) + 6, k = E0.left, u = game.reduceMotion ? 0 : Math.sin(game.time * 16), hot = p.pop > 0;
    r.overlay(g => {
      const [x, y] = r.w((h.x + m.x) / 2, (h.y + m.y) / 2, top), X = Math.round(x), Y = Math.round(y) - 6, w = 7 + Math.round(9 * k);
      for (const s of [-1, 1]) { const q = Math.round(X + s * (w + 2 + (u * s > 0 ? 2 : 0))), c = hot ? '#ffffff' : u * s > 0 ? HLD_COLOR[1] : HLD_COLOR[0]; px.poly(g, [[q + s * 7, Y], [q - s, Y - 6], [q - s, Y + 6]], '#0c0818'); px.poly(g, [[q + s * 5, Y], [q, Y - 4], [q, Y + 4]], c); }
      px.rect(g, X - w, Y - 2, w * 2 + 1, 4, '#0c0818'); px.rect(g, X - w + 1, Y - 1, w * 2 - 1, 2, hot ? '#ffffff' : HLD_COLOR[0]);
    });
  }
});
/** the key that takes him up, over a giant that stands there dazed: a cap like a finisher's (EXE_key), in a colour of its own, an arrow going up over it; and up there his hold on it: three notches, one a lurch, and the way to lean against the next one */
BUS.on('draw', e => {
  if (MOV.off || UI_bare()) return; const r = e.r;
  for (const h of viewHeroes(r)) {
    const u = h && h.HND_u, m = u && u.id === 'ride' /* not words */ && u.of; if (!m || !m.alive || h.dead || h.exeCur || (h.act && !h.act.free && !h.act.skill)) continue; const I = heroKeys(h), key = !I || (h.bot && !h.bot.manual) || ctlDevice(I) === 'touch' ? '' : keyLabel('interact', true, undefined, I), top = foeCrown(m, r.view);
    r.overlay(g => { const [x, y] = r.w(m.x, m.y, top + 5), b = game.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(game.time * 5)) * 3), Y = Math.round(y) - 17 - b; px.poly(g, [[x - 5, Y + 1], [x + 5, Y + 1], [x, Y - 6]], '#0c0818'); px.poly(g, [[x - 3, Y], [x + 3, Y], [x, Y - 4]], HLD_RIDE); if (key) EXE_key(g, x, y - 8, key, HLD_RIDE); });
  }
  for (const p of HLD.pairs) if (p.kind === 'ride' && !p.over && r.visible(p.m.x, p.m.y, p.m.z, 20, 20, 90)) { if (p.fist && p.its && p.m.rig && p.m.rig.drawSmear) p.m.rig.drawSmear(r, CLAW_SMEAR); if (p.his && p.E0.phase === 'on') HLD_ridesign(r, p); }
});
/** what he sees of his own hold on it: the notches, and which way to lean */
function HLD_ridesign(r, p) {
  const { h, m, E0: R } = p, F = p.fist, z = foeCrown(m, r.view) + (OPT.bars && (m.elite || m.hp < m.maxHp) ? 13 : 6), n = Math.ceil(R.grip * 3 - .02);
  r.overlay(g => {
    const [x, y] = r.w(m.x, m.y, z), X = Math.round(x), Y = Math.round(y); for (let i = 0; i < 3; i++) { const x0 = X - 8 + i * 6, on = i < n, part = clamp(R.grip * 3 - i, 0, 1); px.rect(g, x0 - 1, Y - 5, 6, 6, '#0c0818'); px.rect(g, x0, Y - 4, 4, 4, on ? (part < .5 && Math.sin(game.time * 22) > 0 ? '#ffffff' : HLD_RIDE) : '#4a3a3a'); }
    if ((F && F.t / F.T < .84) || p.brink > 0) { const edge = !F, a = edge ? p.way + Math.PI : p.way + F.side * Math.PI / 2, d = r.view.p(Math.cos(a), Math.sin(a), 0), l = Math.hypot(d[0], d[1]) || 1, ux = d[0] / l, uy = d[1] / l, [cx, cy] = r.w(m.x, m.y, (m.head || 40) * .7 * MOV_tall(r.view)), k = 22 + (game.reduceMotion ? 0 : 3 * Math.sin(game.time * 18)), good = edge ? Math.sin(game.time * 26) > 0 : (R.lean * F.side) > .4, c = good ? '#ffffff' : edge ? '#ff6a5a' : HLD_RIDE;
      for (const q of [0, 6]) { const ax = cx + ux * (k + q), ay = cy + uy * (k + q), v = (s, t) => [ax + ux * s - uy * t, ay + uy * s + ux * t]; px.poly(g, [v(6, 0), v(-3, 6), v(-1, 0), v(-3, -6)], '#0c0818'); px.poly(g, [v(4.4, 0), v(-1.6, 4.2), v(-.2, 0), v(-1.6, -4.2)], c); } }
  });
}
/* ---------- filed for a shared world (98-net.js) ---------- */
/** the pair hero h is in, of that kind, while he is in it */
const HLD_of = (h, kind) => { const p = h.act && h.act.pair; return p && p.kind === kind && p.his && !p.over ? p : null; };
/** where his copy has the mount of g (its number, x, y, the way it goes, from g[1] on), told with what he did there: the host has it there too. Its pair, or null */
function HLD_there(h, g) {
  const p = HLD_of(h, 'ride' /* not words */), m = p && p.its && NET.get('foe', g[1]) === p.m ? p.m : null; if (!m) return null; const x = netNum(g[2], m.x), y = netNum(g[3], m.y); if (Math.hypot(x - m.x, y - m.y) < 120) { m.x = x; m.y = y; } p.way = netNum(g[4], p.way); return p;
}
netFile({ makers: { HLD_sweeps: [() => HLD_sweeps, f => { HLD_sweeps = f; }] }, did: {
  HLD_out: { go(h, g) { const p = HLD_of(h, 'hold' /* not words */); if (p && !p.out) p.word = g[0] === 'free' ? 'free' : p.S.then; return true; } },
  HLD_springs: { go(h, g) { const m = NET.get('foe', g[0]), x = netNum(g[1]), y = netNum(g[2]); if (!netHaves(h, m, EXE.range.finish) || !(m.reelT > game.time - .6) || !HLD_mount(m) || (h.act && !h.act.free && h.act.cancel === false)) return false; if (Math.hypot(m.x - x, m.y - y) < 90 && ED.L.map.los(m.x, m.y, x, y)) { m.x = x; m.y = y; collideUnit(m); } return !!netAs(h, () => HLD_springs(h, m)); }, missed(h, g) { netMissed(NET.get('foe', g[0])); } },
  HLD_stab: { go(h, g) { const p = HLD_of(h, 'ride' /* not words */); if (p && p.its && p.E0.phase === 'on' && NET.get('foe', g[0]) === p.m) { p.E0.stab(); netAs(h, () => HLD_stabs(p)); } return true; } },
  HLD_off: { go(h, g) {
    const p = HLD_there(h, g), R = p && p.E0; if (!p || R.phase === 'out') return true; if (R.phase !== 'on') return false; if (g[0] === 'over') { if (typeof g[5] === 'string' && Object.hasOwn(EXE_FALLS, g[5])) netAs(h, () => HLD_over(p, g[5])); return true; }
    const dir = netNum(g[5]), d = clamp(netNum(g[6]), 0, 60); if (g[0] === 'off') { p.lands = { dir, d, roll: !!g[7] }; HLD_sized(p, () => R.off(dir, { dist: d || 30 })); } else HLD_sized(p, () => R.throws(dir)); return true;
  } }
} });
/* for tests and tools */
window.__edHold = { ride: HLD_ride, springs: HLD_springs, one: HLD_whom, climbs: HLD_climbs, HLD, K: HLD_K, REG: { holds: REG.holds, mounts: REG.mounts }, may: HLD_may, takes: HLD_takes, reach: HLD_reach, dazed: HLD_dazed, ends: HLD_ends, busy: HLD_busy };

/* ---------- the rows ---------- */
// wind, lock: how long its arms stand open, and for how long before the end it no longer turns; reach, half, turn: how far, how wide, how fast it turns meanwhile; lunge: [speed, seconds]; miss: how long its arms are shut on nothing; bite, blow: what the grab and the slam cost him, of its own
// blow; skip: so much of the grab has gone by as it has him; after: how long it reels when he has torn himself out
/** a haymaker of its left arm */
const HLD_LEFT = Object.assign({}, E.MOVES.haymaker, { hand: 'L', a0: -2.1, a1: .5, twist: -1.6 });
// open: may he climb it now; onto, seat: the engine's (section 31); turn: how fast it turns, radians a second; first, every: seconds to its first lurch, and between two; k: how hard they are (each harder), notch: what one costs him of his grip who does nothing, and tire: each of them, lean as he may; swing: its blow to the left, and to the right, reach, half: how far and wide;
// crash: from how fast on a wall hurts it; brink: how long it teeters; bolt: how long it runs on when he has leapt; daze: and stands dazed, where a wall has stopped it; rest: how long it stands having thrown him; rests: how long before anybody gets up on it again; stabTime: how long a stab takes
def('mounts', 'brute', { open: m => !!m.act && (m.act.name === 'dazed' || m.act.name === 'reeling'), onto: 'neck', turn: 4.2, first: .7, every: .55, k: .75, notch: .26, tire: .17, swing: [HLD_LEFT, E.MOVES.haymaker], reach: 34, half: 1.5, crash: 55, brink: .5, bolt: .8, daze: 1.4, rest: .5, rests: 5, stabTime: .5 });
def('holds', 'hug', { kind: 'hug', grab: 'bearHug', then: 'slam', wind: .62, lock: .14, reach: 27, half: .85, turn: 4, lunge: [135, .15], miss: .55, bite: .2, blow: .7, tug: .18, creep: .1, skip: .14, shove: 17, after: 1.3 });
