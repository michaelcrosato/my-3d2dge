/* =============================================================================
 * THE THROW: a foe that can be had, taken by the collar, up over his head and away (docs/HANDOFF-HANDS.md, A2; DESIGN.md, Hands: finishers and the throw)
 *   the grab   the press on a foe that can be had (23-executions.js EXE_press) begins one grab (the engine's 'seize'; for one that lies or has its back to him the first beat of what he would finish it
 *              with; the action THR_grab): the button let go of by its end, he finishes it; still down, he lifts it (tapOrHold, 17-hands.js), so neither waits for the other.
 *              Let go of in the first beat of the lift, with its collar in his hand still, it was a slow tap, and he finishes it
 *   the lift   the engine's 'heave', and then he walks with it (the action THR_carry): at TUNE.foeCarry of his run, for TUNE.foeGrip seconds at the most, then it tears itself free. What is shot at him
 *              meanwhile strikes the one he holds up (takes: 20-hero.js), and nothing else does: from the press on it is his (noHit), and no fire of its own, no bolt still on its way and no friend's blow has it die in his hands.
 *              A roll, a flask or a heavy blow has him drop it. THR_may says which may be had: not over THR.mass, no boss, nothing under the floor
 *   the throw  the button let go of, or a skill's press: 'hurl', to where he aims (THR_aim): the cursor; on a pad or the keys alone the best there is where he points (its pack, a keg, an edge), and
 *              with the stick let go the thickest of its pack. TUNE.foeThrow far, half of that for a heavy one. While he holds it up a ring on the floor shows where it comes down, and whoever and
 *              whatever would answer has a ring of its own (THR_meets)
 *   the flight THR_fling(by, m, o): the ground's (flingFoe, 30-foe-acts.js) with the act 'hurled' and numbers of its own (THR_HITS): it goes through its pack, they go down like pins, and it is dead where it comes
 *              down, on the wall, or in the keg it breaks (a skeleton comes apart into its bones: m.lies { bones }; a slime is a splat). A hero's throw no blow reaches till then (THR_meeting:
 *              he goes on fighting, and his own next swing would be the end of it). o: to [x, y] or ang and far (how far); up; pair ('hurl', 'boot': the engine's picture of its flight); from: how far into that picture it is
 *              let go of; hits: rows of numbers over THR_HITS;  spare: true: it does not come to harm by it. For the kick of a finisher too (23a-finishers.js), and a Brute's throw
 *   Homeward   a first heave can skip off open ground (41b-return.js). It catches in these same hands, entering THR_lift at 'up' (caught). That second throw is ordinary.
 *   the sign   where there is something to throw it at, a bar under the key over its head fills and the key jumps: held, it goes up. Words once: a tip, from the third depth on, when he has finished three
 *   a friend   of this device's, standing beside him and doing nothing, may be had too (THR_friend): the button held down lifts him, let go he flies there and comes down as off a launch pad, on whoever stands there. Any
 *              press of his own lets him down. Not in versus, nor in a shared world on 52in1 (another device's hero is that device's to move)
 * Not in versus, not with ?moves=off, never the autopilot's but in a show (h.bot.show). Private names start with THR_. Its words are lines (23b-throw.lines.json: hurl.*, tip.hurl.*).
 * ============================================================================= */
/** mass: the heaviest he lifts, and light: up to which it goes the whole way; up: how fast it leaves his hands upward; near: the shortest throw past his width */
const THR = { mass: 2.5, light: 1.5, up: 62, near: 20 };
/** what a thrown body does by what it meets (FOE_FLING's rows: 30-foe-acts.js): it goes on through nine of its pack, and ends (life: a share of its own) on the first thing that stops it */
const THR_HITS = { wall: { own: 0, life: 1, stun: .9, keep: -.12 }, thing: { own: 0, life: 1, stun: .5, hit: 1, kb: 60, keep: -.15 }, foe: { own: 0, hit: 1, kb: 235, up: 88, daze: .6, most: 9, keep: .93, heavy: -.2 }, floor: { own: 0, life: 1, stun: .7, round: 27, hit: .7, kb: 175, up: 72, keep: .3 } };
/** may hero h take foe m up over his head */
const THR_may = (h, m) => !MOV.off && !PTY.vs && TUNE.foeGrip > 0 && !holdNot(m, h, { act: 'aloft', mass: THR.mass });
const THR_speed = m => (m.mass || 1) > THR.light ? 1.2 : 1.45;
const THR_reach = m => TUNE.foeThrow * ((m.mass || 1) > THR.light ? .5 : 1);
// in his grip, where the engine's action has it; and up over his head, where his hands are
const THR_WORN = { blob: () => ({ squash: .22, squint: true, flap: .4 }), crawler: (m, u) => ({ curl: .5, hurt: 1, fang: 1 }), eye: () => ({ charge: 0 }) };
const THR_HAD = { rank: 6, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true }, THR_LIMP = (K, now) => (m, u) => (u < .45 ? REG.foeActs.reeling.wear[K](m, 0) : now(m, u));   // (as it reeled till his hand is on it: it does not start up into his arms)
def('foeActs', 'grabbed', Object.assign({ wear: Object.assign({ rig: () => ({ hurt: true, expr: 'wince' }) }, THR_WORN) }, THR_HAD));
def('foeActs', 'collared', Object.assign({ wear: { rig: () => ({ hurt: true, expr: 'wince' }), blob: THR_LIMP('blob', THR_WORN.blob), crawler: THR_LIMP('crawler', THR_WORN.crawler), eye: THR_LIMP('eye', THR_WORN.eye) } }, THR_HAD));   // (the grab itself: u is how far it is)
def('foeActs', 'aloft', { rank: 6, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true, at: (m, by) => THR_over(m, by), wear: Object.assign({ rig: () => ({ borne: 'over', down: 1, hurt: true, expr: 'wince' }) }, THR_WORN) });
/** foe m over by's head, as the engine has it there: { x, y, z, facing, his: by's own words meanwhile, its }. The lift ends there and the throw begins there, for each of the three bodies (EXE_measured) */
const THR_aloft = (m, by, o) => EXE_measured(m, () => E.aloft(by, m, Object.assign({ facing: by.facing }, o)), by);
function THR_over(m, by) { const q = THR_aloft(m, by, EXE_lump(m)); return [q.x, q.y, q.z, q.facing]; }
/** by's own words while he holds m up */
const THR_hands = (h, m) => Object.assign({ expr: 'angry' }, THR_aloft(m, h, EXE_lump(m)).his);
/** Centre the weight on the actual palms. The shoulder and the hip rest on either one. Account for the turn of the wrists as well as the turn of the body.
 */
function THR_palms(m, h) {
  const q = THR_aloft(m, h, EXE_lump(m)), s = q.his, R = h.rig.hand('R'), L0 = h.rig.hand('L');
  const a = q.x - (s.handLX + s.handRX) * .5, b = q.y - (s.handLY + s.handRY) * .5;
  const tilt = m.rig ? clamp(E.angDiff(q.facing, Math.atan2(R[1] - L0[1], R[0] - L0[0])), -.48, .48) : 0, c = Math.cos(tilt), w = Math.sin(tilt);
  return [(L0[0] + R[0]) * .5 + a * c - b * w, (L0[1] + R[1]) * .5 + a * w + b * c,
    q.z + (L0[2] + R[2] - s.handLZ - s.handRZ) * .5, q.facing + tilt];
}
/** Take the weight on the wrists until the last beat, when the arc of the throw takes over. */
function THR_send(m, h, a) {
  const [x, y, z, angle] = THR_palms(m, h), k = clamp((.3 - a.u) * 10, 0, 1);
  const face = E.lerpAng(m.facing, angle, k);
  if (a.rig) a.rig.facing = face;   // the paired action says a facing of its own over the foe's
  return [lerp(m.x, x, k), lerp(m.y, y, k), lerp(m.z, z, k), face];
}
// The engine bends the Wanderer's hands to his load through the hurl. For the other two, carry the same arc,
// measured from their own overhead grip, right into their arms. A fixed hold here left the book's hands on empty air.
function THR_swing(h, m, s) {
  if (m.act?.by === h) m.act.at = THR_send;
  if (h.rig instanceof E.Humanoid || !s.hold) return;
  const q = THR_aloft(m, h, m.team === 'hero' ? null : EXE_lump(m)), [x, z, w, d] = q.his.hold;
  const ahead = x + (m.x - q.x) * Math.cos(h.facing) + (m.y - q.y) * Math.sin(h.facing);
  s.hold = [ahead, z + m.z - q.z, m.rig ? Math.max(1, w - 1.2) : w, d]; s.returnCast = clamp(s.pairU / .3, .001, 1);
}

/** what action A tells the figure of the one in his grip */
function THR_told(m, A) { const a = m.act; if (a && (a.name === 'grabbed' || a.name === 'collared')) { a.rig = m.build === 'rig' ? EXE_words(A.otherState()) : null; a.u = A.u; } }

/* ---------- the grab, the lift, the throw ---------- */
/** is h a player's hero of another device, on the host: his own copy says whether it was a tap or a hold (tapOrHold), with what he finishes it (98-net.js netExecute), when and where he throws (netFile, below) */
const THR_far = h => ED.net === 'host' && !!h.net && !h.bot;
/** dir: the way it is laid, told by another copy (its player's view chose it: EXE_aside) */
function THR_grab(h, m, dir = EXE_aside(h, m)) {
  if (ED.net === 'client') netDid('THR_grab' /* not words */, h, h.aim, [NET.idOf(m), netR1(m.x), netR1(m.y), netR2(dir)]);
  MOV.applied = true; const lies = EXE_lies(m), way = m.build !== 'rig' ? 'seize' : lies ? 'pin' : EXE_turned(h, m) ? 'takedown' : 'seize', only = way === 'seize' ? null : way === 'pin' ? 'step' : 'reach', A = EXE_measured(m, () => new E.Action(way, Object.assign({ body: h, other: m, floor: 0, dir, speed: 1.1 }, lies ? { lie: lies } : EXE_knelt(m) ? { knees: true } : null, EXE_lump(m)))), said = HND_said(h), T = EXE_tied(h, [m]);
  if (A.rigState().air) { sfxAt('hnd_whoosh', h, { vol: .4, pitch: 1.6 }); P.dust(h.x, h.y, 0, 5, { speed: 40 }); }
  const act = tapOrHold(h, { beat: { secs: A.beats[0][1] / 1.1 + (only ? 0 : .05), face: A.facing, rig: A.rigState(), update(dt, k, act2) { if (!only || A.beat === only) T.go(A, dt); act2.rig = A.rigState(); act2.z = h.z; act2.face = h.facing; h.inv = Math.max(h.inv, .08); THR_told(m, A); if (A.beat === 'strike' && !act2.took) { act2.took = true; sfxAt('hnd_grip', h, { vol: .9 }); m.flash = .05; } return m.alive; } },
    say: said, tap: () => { if (!THR_far(h)) exeStart(h, m, 'finish'); }, hold: () => THR_lift(h, m), stop: () => letGoFoe(m, { stun: .3 }), act: { name: 'THR_grab' /* not words */, holds: m, placed: true, leash: T.leash, clear: true, frail: false, interrupt: false, unsaid: true, z: h.z } });
  if (!holdFoe(m, h, { act: 'collared', lies, rig: {}, noHit: true })) { endAction(h); exeStart(h, m, 'finish'); return null; }
  if (EXE_hand(h)) h.slotQ = null;   // (the blow he cut short may have another queued. Only a fresh press after the grab can throw what he lifts)
  m.reelT = Math.max(m.reelT || 0, game.time + 1); THR_told(m, A); return act;   // (it reels on for as long as he has it)
}
/** On a phone this button changes its name as the catch closes. Say the one under the finger now. */
function THR_prompt(h, m) {
  const verb = TX('hurl.verb');
  const line = heroInput(h).lastDevice === 'touch' ? TX('hurl.prompt.touch', { verb: CAPS(verb), monster: m.name }) : TX('hurl.prompt', { monster: m.name });
  return [line, verb, null];
}
/** foe m, whom he has by the collar, goes up over his head; he walks with it, and lets fly */
function THR_lift(h, m, caught = false) {
  const heavy = (m.mass || 1) > THR.light, lump = EXE_lump(m); let A = caught ? null : EXE_measured(m, () => new E.Action('heave', Object.assign({ body: h, other: m, speed: heavy ? 1.1 : 1.35 }, lump)), h), T = EXE_tied(h, [m]), go = false, out = false, tug = .35, grip = TUNE.foeGrip, up = 0;
  if (!caught) sfxAt('hnd_heave', h, { pitch: h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1, vol: .8 });
  return startAction(h, { name: 'THR_carry' /* not words */, holds: m, part: caught ? 'up' : 'heave' /* not words */, slots: true, placed: !caught, clear: !caught, cancel: true, moveK: caught ? TUNE.foeCarry * (heavy ? .7 : 1) : 0, face: caught ? null : A.facing, z: h.z, unsaid: true, grip: 1, to: null, rig: caught ? THR_hands(h, m) : A.rigState(), leash(dx, dy) { if (this.part !== 'up' && !out) T.leash(dx, dy); },
    aims() { return this.to || THR_aim(h, m); }, use() { return this.part === 'hurl' || out || (caught && !useDown(h)) ? null : THR_prompt(h, m); },
    takes(hit, amt) { return this.part === 'hurl' ? amt : THR_screens(m, hit, amt); },
    update(dt) {
      this.t += dt; if (!out && (!m.alive || !m.act || m.act.by !== h)) return false;
      if (this.part === 'heave' && A.beat === 'seize' && !useDown(h) && !THR_far(h)) { exeStart(h, m, 'finish'); return h.act !== this; }   // (let go of as late as this, with its collar in his hand still, it was a tap: some people press so long)
      if (THR_far(h) ? this.told || (up = useDown(h) ? 0 : up + dt) > .5 : !useDown(h) || h.slotQ) { go = true; h.slotQ = null; }   // (a hero from another copy: that copy says when and where, THR_hurl below; the key alone where its word is lost)
      if (this.part === 'heave') {
        T.go(A, dt); this.rig = A.rigState(); this.z = h.z; this.face = h.facing; h.inv = Math.max(h.inv, .08); THR_told(m, A);
        if (A.beat === 'recover' || A.done) { this.part = 'up'; this.placed = this.clear = false; this.z = 0; this.face = null; this.moveK = TUNE.foeCarry * (heavy ? .7 : 1); foeAct(m, { name: 'aloft', by: h, u: 1, noHit: true }); this.rig = THR_hands(h, m); }
        return true;
      }
      if (this.part === 'up') {
        if (h.potionT > 0) return false;   // (the flask needs a hand)
        grip -= dt; this.grip = clamp(grip / TUNE.foeGrip, 0, 1); rumbleGrip(h, this.grip); this.rig = THR_hands(h, m); if ((tug -= dt) <= 0) { tug = .35 + .5 * this.grip; sfxAt('hnd_struggle', m, { vol: .55 }); if (m.rig) m.rig.kick(2.5); else if (m.blob) m.blob.kick(4); }
        if (beastSwells(m, h, this.grip)) return false; if (grip <= 0) { const a = h.facing + Math.PI; sfxAt('hnd_slip', m); letGoFoe(m, { vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, vz: 90, stun: .25, why: 'force' /* not words */ }); m.reelT = 0; return false; }   // (it has torn itself free)
        if (!go) return true;
        this.part = 'hurl'; this.to = this.told || THR_aim(h, m); if (ED.net === 'client') netDid('THR_hurl' /* not words */, h, h.aim, [netR1(this.to[0]), netR1(this.to[1])]); this.placed = this.clear = true; this.moveK = 0; A = EXE_measured(m, () => new E.Action('hurl', Object.assign({ body: h, other: m, at: { x: this.to[0], y: this.to[1] }, speed: THR_speed(m) }, lump)), h); T = EXE_tied(h, [m]); foeAct(m, { name: 'grabbed', by: h, rig: {}, noHit: true });
        sfxAt('hnd_heave', h, { pitch: (h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1) * 1.15, vol: .9 });
      }
      T.go(A, dt); this.rig = A.rigState(); this.z = h.z; this.face = h.facing;
      if (!out) THR_swing(h, m, this.rig);
      if (!out) { THR_told(m, A); h.inv = Math.max(h.inv, .05); if (A.left) { out = true; const from = A.otherState().pairedU; this.holds = null; const flight = THR_fling(h, m, { to: this.to, pair: 'hurl' /* not words */, from }); this.free = true; if (flight && !caught) RTN_away(h, m, flight); } }
      return !A.done;
    },
    end() { if (!out && m.alive && m.exeBy !== h) letGoFoe(m, { stun: .35 }); } });   // (exeBy: he finishes it out of his hands)
}
/** The one he holds up takes the shot in his stead, from the step he catches it. */
function THR_screens(m, hit, amt) {
  if (!m.alive || !m.act || !(hit.tags || []).includes('proj')) return amt;
  THR_meeting(m.act, () => dealDamage(m, Object.assign({}, hit, { kb: 0, up: 0 })));
  P.impact(m.x, m.y, m.z + 2, 6, '#fff2c4'); sfxAt('hnd_body_body', m, { vol: .7, pitch: 1.3 }); return 0;
}
/** where in the engine's pictures a body thrown so lies (its pair's own beats) */
const THR_LAID = { hurl: .723, boot: .747 };
function THR_fling(by, m, o) {
  const far = o.far || THR_reach(m), to = o.to || [m.x + Math.cos(o.ang) * far, m.y + Math.sin(o.ang) * far], hits = {}; for (const k in THR_HITS) hits[k] = Object.assign({}, THR_HITS[k], o.spare ? { life: 0, own: 0 } : null, o.hits && o.hits[k]);
  if (by.team === 'hero' && o.ang === undefined && Math.hypot(m.x - by.x, m.y - by.y) < 16) { const a0 = Math.atan2(to[1] - by.y, to[0] - by.x), s = (m.y - by.y) * Math.cos(a0) - (m.x - by.x) * Math.sin(a0); m.x += Math.sin(a0) * s * .6; m.y -= Math.cos(a0) * s * .6; }   // (it lay across him: out over his head, not along the wall beside him)
  m.lies = m.build !== 'rig' ? null : m.rig.o.skeleton ? { dieBy: 'blown' /* not words */, bones: true } : { paired: o.pair || 'hurl' }; const f0 = m.facing, a = flingFoe(m, { by, to, up: o.up || THR.up, how: o.how, act: 'hurled', noHit: !!heroOf(by), spin: 0, hits, pair: o.pair || 'hurl', from: o.from || .3 }); if (!a) return null;
  a.ice = !!m.st.freeze; a.f0 = f0; a.f1 = Math.atan2(to[1] - m.y, to[0] - m.x) + Math.PI; sfxAt('hnd_whoosh', m, { vol: .9 }); return a;
}
/** the ground's own flight, which this one is but for its picture: what it meets, what stops it, how it comes down (30-foe-acts.js) */
const THR_flies = () => REG.foeActs.thrown;
/** fn(), a step of that flight: what it meets there hurts it, and nothing else does while a hero's throw is in the air (noHit). He goes on fighting as he lets go, and his next swing, made as it leaves his hands, was the end of it
 *  before it came anywhere; a foe's throw his blade may meet (struck, below). (And while he holds it up, what is shot at him) */
function THR_meeting(a, fn) { const was = a.noHit; a.noHit = false; try { return fn(); } finally { a.noHit = was; } }
def('foeActs', 'hurled', { rank: 4, noMind: true, noTarget: true,
  end(why, m, a) { THR_flies().end(why, m, a); if (why === 'fell' && a.noHit && !m.untargetable) m.untargetable = m.THR_void = true; if (why !== 'fell' && why !== 'dead') m.lies = null; else if (a.ice && !m.gone) shatterFoe(ED.L, m); else if (why === 'dead') EXE_bursts(m); },   // (what has gone over the edge is the dark's: his next swing has it no more. One that was solid ice flies apart where it strikes, and a slime is a splat there)
  update(dt, m, a) {
    if (a.RTN && RTN_step(a.RTN, dt)) return true;
    if (!a.down) { if (m.build === 'rig') { m.facing = E.lerpAng(a.f0, a.f1, Math.min(1, a.u * 1.4)); a.rig = { paired: a.pair, pairedU: lerp(a.from, THR_LAID[a.pair] || .74, a.u) }; } else m.facing += dt * 15; }
    return THR_meeting(a, () => THR_flies().update(dt, m, a));
  },
  land(m, a) {
    if (!a.down) {
      const L0 = ED.L, pad = !a.RTN_missed && ((L0 && L0.MKB_pads) || []).find(p => Math.hypot(p.x - m.x, p.y - m.y) < p.r + 3); if (pad) { const by = a.thrower; endFoeAct(m, 'pad' /* not words */); m.air = false; m.z = 0; MKB_launchFoe(m, pad, L0); m.flungBy = by; return; }   // (on a launch pad: away it goes again, and its crash is the pad's)
      const tag = ED.L && ED.L.map ? ED.L.map.floorAt(m.x, m.y) : null; if (tag === 'deep' || tag === 'lava') { THR_sinks(m, a, tag); return; }
      // Homeward gets the first bounce. A thrown Eye can still bowl on the second flight. A missed
      // catch drops straight down, with no horizontal speed to start a roll or launch again.
      if (a.RTN && RTN_floor(m, a)) return;
      if (!a.RTN_missed && beastRolls(m, a)) return;
      a.rig = { paired: a.pair, pairedU: 1 }; sfxBody(m, { hard: .9 });
    }
    THR_meeting(a, () => THR_flies().land(m, a));
  },
  struck(hit, m, a) {   // (thrown at him by a foe, his blade meets it: back it goes, and it is his throw now)
    const by = a.thrower, h = heroOf(hit.src); if (a.down || !h || !by || by.team !== 'foe' || !m.alive || hit.proc) return; P.impact(m.x, m.y, m.z + 8, 9, '#ffffff'); game.freeze(.05); shake(3); sfxAt('hnd_parry', m, { vol: .8 }); sfxAt('hnd_body_body', m);
    THR_fling(h, m, { to: [by.x, by.y], up: 55, from: a.from, hits: { foe: { hit: 2.2, daze: 1.3 } } });
  },
  wear: { rig: () => ({ down: 1, hurt: true, expr: 'wince' }), blob: () => ({ squash: .24, squint: true, flap: 0 }), crawler: () => ({ curl: 1, hurt: 1 }), eye: () => ({ charge: 0 }), worm: () => ({ jaw: 1 }) } });
BUS.on('crashed', e => { const m = e.m; if (m && e.into === 'wall' && m.lies && m.lies.paired && m.build === 'rig' && !m.EXE_x) { m.lies = { dieBy: 'wall' }; m.facing = e.ang + Math.PI; } });   // (against a wall: it slides down it and sits)
/** thrown into deep water it goes under with a splash, and into lava with a burst of fire: gone, and its thrower's */
function THR_sinks(m, a, tag) {
  const x = m.x, y = m.y; a.down = true; m.vx *= .2; m.vy *= .2; THR_sinkFx(tag, x, y, a.thrower);
  foeTold('crashed', { m, by: a.thrower, into: tag === 'deep' ? 'water' : 'floor', who: null, ang: Math.atan2(m.vy, m.vx), speed: 180 }); killUnit(m, { src: a.thrower, amount: m.hp, el: tag === 'lava' ? 'fire' : 'phys', tags: ['fall', 'body'], noGore: true }); m.gone = true;
}
/** how that looks and sounds (one of NET_MAKERS: every copy sees it; shown: the hero whose own copy has had it) */
function THR_sinkFx(tag, x, y, shown = null) {
  if (shown && ED.net === 'client' && NET_making && shown === netOwn()) return;
  if (tag === 'deep') { for (let i = 0; i < 18; i++) { const q = Math.random() * TAU, v = 20 + Math.random() * 55; P.add({ kind: 'bit', x, y, z: 2, vx: Math.cos(q) * v, vy: Math.sin(q) * v, vz: 60 + Math.random() * 90, g: 380, max: .8, size: Math.random() < .4 ? 2 : 1, color: MOV_WATER[i % 3] }); } P.ring(x, y, 3, 26, '#bfe8ff', .5); P.ring(x, y, 2, 14, '#e0f4ff', .7); sfxAt('hnd_body_water', { x, y }); shake(2); }
  else { P.fire(x, y, 3, 9, { size: 4, speed: 50 }); P.sparks(x, y, 4, 14, null, { color: '#ff9a3a', hot: '#fff0a0' }); P.ring(x, y, 3, 26, '#ff9a4a', .4); sfxAt('hnd_fire', { x, y }); shake(3); }
}

/* ---------- where it goes ---------- */
/** where hero h would send foe m now: [x, y], as far as it goes, and no further than the first wall */
function THR_aim(h, m) {
  const inp = heroInput(h), far = THR_reach(m), near = THR.near + h.r, points = h.bot || h.net || inp.aimSource === 'mouse' || (inp.aimSource === 'pad' && inp.padAim); let x = h.tx, y = h.ty;
  if (!points) { const s = MOV_stick(h), push = Math.hypot(s[0], s[1]) > .3, a = push ? Math.atan2(s[1], s[0]) : h.aim, t = THR_best(h, m, a, push ? .6 : Math.PI, far); if (t) { x = t[0]; y = t[1]; } else { x = h.x + Math.cos(a) * far * .8; y = h.y + Math.sin(a) * far * .8; } }
  const a = Math.atan2(y - h.y, x - h.x), d = clamp(Math.hypot(x - h.x, y - h.y), near, far), M = ED.L && ED.L.map, c = Math.cos(a), s = Math.sin(a); if (M) for (let q = near; q < d; q += 5) if (M.heightAt(h.x + c * q, h.y + s * q) > 24) return [h.x + c * q, h.y + s * q, 'wall' /* not words */]; return [h.x + c * d, h.y + s * d];
}
/** the best there is to throw foe m at, within w of the way a: the thickest of its pack, or a thing that answers */
function THR_best(h, m, a, w, far) {
  let best = null, bv = 0; const see = ED.L && ED.L.map, ok = (x, y) => { const d = Math.hypot(x - h.x, y - h.y); return d > 26 && d < far + 12 && Math.abs(E.angDiff(a, Math.atan2(y - h.y, x - h.x))) < w && (!see || see.los(h.x, h.y, x, y)); };
  for (const q of ED.foes) { if (q === m || !aimable(q) || !ok(q.x, q.y)) continue; const c = botCrowd(q.x, q.y, 30), v = c.n - Math.hypot(q.x - h.x, q.y - h.y) / 200 - (w < 1 ? Math.abs(E.angDiff(a, Math.atan2(q.y - h.y, q.x - h.x))) : 0); if (v > bv) { bv = v; best = [lerp(q.x, c.x, .5), lerp(q.y, c.y, .5)]; } }
  if (ED.L) for (const t of ED.L.things) { const k = t.dead || t.hidden || t.fuse >= 0 ? 0 : t.takes || (t.hittable && (EXE_TAKES[t.kind] || EXE_NONE)[0]) || 0; if (!k || !ok(t.x, t.y) || Math.hypot(t.x - h.x, t.y - h.y) < 40) continue; const v = k * .6 + botCrowd(t.x, t.y, 34).n - .4; if (v > bv) { bv = v; best = [t.x, t.y]; } }
  return best;
}
/** The last wind-up pose of this pair, facing forward. Keep that measurement while his turn and speed stay the same.
 * A shot from Codex's hand starts considerably higher than one from the Wanderer's. */
const THR_casts = new WeakMap();
function THR_from(h, m, a) {
  const turn = E.angDiff(a, h.facing), dt = (game.o.step || 1 / 120) * THR_speed(m) * (statusSpeed(h) || 1);
  const act = h.act, old = act && THR_casts.get(act);
  if (old && old.m === m && old.dt === dt && Math.abs(turn - old.turn) < .001) return old;
  const figure = q => ({ x: 0, y: 0, z: 0, facing: 0, r: q.r, mass: q.mass, rig: q.rig, h: q.h, head: q.head, scale: q.scale, character: q.character });
  const body = figure(h), other = figure(m); body.facing = turn;
  const A = EXE_measured(other, () => new E.Action('hurl', Object.assign({ body, other, dir: 0 }, EXE_lump(other))), body);
  A.update((Math.ceil(A.beats[0][1] / dt) - 1) * dt);
  const pose = { m, dt, turn, x: other.x, y: other.y * (Math.hypot(other.x, other.y) < 16 ? .4 : 1), z: Math.max(.5, other.z) };
  if (act) THR_casts.set(act, pose); return pose;
}
/** Trace the first flight against the room as it stands now. Do not call the combat callbacks
 * or advance any live body. The landing hits a wider circle than a body in flight. */
function THR_meets(h, m, at) {
  const foes = [], things = [], marks = { foes, things }, L0 = ED.L, f = THR_HITS.foe;
  const end = { x: at[0], y: at[1] }, friend = m.team === 'hero', rad = friend ? MKB_LAND : THR_HITS.floor.round;
  const inLane = q => Math.hypot(q.x - at[0], q.y - at[1]) <= rad + (q.r || 6) + 6 || (!friend && EXE_on(h, end, q, rad + (q.r || 6)));
  const pack = ED.foes.filter(q => q !== m && q.alive && !(q.spawnT > 0) && !q.untargetable && !foeSpared(q, !friend) && inLane(q));
  const props = (L0?.things || []).filter(t => !t.dead && (t.solid || t.hittable || t.takes || t.kind === 'MKB_pad') && inLane(t));
  const mark = t => { if (!t.hidden && !things.includes(t) && things.length < 6 && (t.takes || t.kind === 'MKB_pad' || (t.hittable && EXE_TAKES[t.kind]))) things.push(t); };
  const floor = (x, y) => {
    for (const u of pack) if (foes.length < f.most && !foes.includes(u) && d2(u.x, u.y, x, y) <= (rad + u.r) ** 2) foes.push(u);
    for (const t of props) if (t.hittable && d2(t.x, t.y, x, y) <= (rad + (t.r || 6)) ** 2) mark(t);
    return marks;
  };
  if (friend) return floor(at[0], at[1]);   // a friend lands as from a launch pad
  if (!L0?.map || !(pack.length || props.length)) return marks;
  const a = Math.atan2(at[1] - h.y, at[0] - h.x), A = THR_from(h, m, a), c = Math.cos(a), s = Math.sin(a);
  const p = { x: h.x + A.x * c - A.y * s, y: h.y + A.x * s + A.y * c, z: A.z, r: m.r, vz: THR.up };
  if (foeWall(p.x, p.y, p.z)) { p.x = h.x; p.y = h.y; }
  const T = foeAirTime(p.vz, p.z), dt = game.o.step || 1 / 120;
  p.vx = (at[0] - p.x) / T; p.vy = (at[1] - p.y) / T;
  // End even an unusually long preview. Four seconds covers the highest hands at minimum gravity.
  const last = Math.min(4, T + dt) / dt;
  for (let k = 0; k < last; k++) {
    const on = foeFallsOn(p, dt, props);
    if (on) { if (on.who) mark(on.who); return marks; }
    const sp = Math.hypot(p.vx, p.vy);
    if (sp >= 30) {
      const ux = p.vx / sp, uy = p.vy / sp, d = p.r + 2.5;
      if (foeWall(p.x + ux * d, p.y + uy * d, p.z)) return marks;
      const t = foeThing(p, ux, uy, 3, props);
      if (t) { mark(t); return marks; }
      for (const q of props) if (!q.solid && q.hittable && !foeOver(p, q) && d2(q.x, q.y, p.x, p.y) <= (p.r + (q.r || 6)) ** 2) mark(q);
      for (const u of pack) if (foes.length < f.most && !foes.includes(u) && d2(u.x, u.y, p.x, p.y) <= (p.r + 2 + u.r) ** 2 && foeInReach(p.z, u)) {
        foes.push(u); const keep = foeKeeps(m, u, f); p.vx *= keep; p.vy *= keep;
      }
    }
    foeArc(p, dt);
    if (p.z > 0) continue;
    const pad = (L0.MKB_pads || []).find(q => Math.hypot(q.x - p.x, q.y - p.y) < q.r + 3);
    if (pad) { mark(pad); return marks; }
    const tag = L0.map.floorAt(p.x, p.y);
    if (tag === 'deep' || tag === 'lava' || tag === 'pit') return marks;
    if (BHD_willRoll(m) && (h.net || !hasPower(h, 'homeward'))) return marks;   // no floor burst before a roll
    return floor(p.x, p.y);
  }
  return marks;
}
const THR_CARRIES = { THR_carry: true, THR_friend: true };
// the ring on the floor where it will come down, and one under whoever and whatever would answer: for the player who holds it up
BUS.on('draw', ({ r }) => {
  if (MOV.off || UI_bare()) return;
  for (const h of viewHeroes(r)) {
    const a = h && h.act; if (!a || !THR_CARRIES[a.name] || a.part === 'hurl' || !a.holds || (h.bot && !h.bot.manual) || h.dead) continue; const m = a.holds, at = a.aims(), p = game.reduceMotion ? 1 : 1 + .12 * Math.sin(game.time * 7), M = THR_meets(h, m, at), wall = at[2] === 'wall', col = '#ffd36a';
    r.decal(() => {
      for (const q of M.foes) r.groundRing(q.x, q.y, (q.r + 3) * (2 - p), '#ff8a4a', .8);
      r.groundRing(at[0], at[1], (m.r + 5) * p, col, .85); r.groundRing(at[0], at[1], (m.r + 1.5) * p, col, .5); if (wall) r.groundDisc(at[0], at[1], m.r + 3, '#ff8a4a', .35);
      for (const t of M.things) { r.groundDisc(t.x, t.y, (t.r || 6) + 5, '#ffb04a', .28 + .14 * Math.sin(game.time * 9)); r.groundRing(t.x, t.y, (t.r || 6) + 5, '#fff2c4', .9); }
    }, { emissive: .6 });
    for (const t of M.things) L.add(t.x, t.y, 14, 46, .8, { color: '#ffb04a' });
  }
});

/* ---------- how he learns of it: a sign, and once a tip ---------- */
/** hero h would take foe m now: is there anything to throw it at (looked for five times a second), and is it time to say so in words. Without words the key over its head says it: EXE_key's bar */
function THR_offer(h, m) {
  if (h.THR_lookT > game.time && h.THR_lookM === m) return; h.THR_lookT = game.time + .2; h.THR_lookM = m; h.THR_goal = THR_may(h, m) && (m.st.freeze || !!THR_best(h, m, h.aim, Math.PI, THR_reach(m)));
  if (h.THR_goal && !EXE.told.hurl && EXE.done >= 3 && ED.mode === 'level' && ED.depth >= 3 && EXE_learns(h)) { EXE.told.hurl = true; tip('hurl', CAPS(TXS('tip.hurl.hold.mouse', 'tip.hurl.hold.pad', ['tip.hurl.hold.touch', { verb: TX('execution.verb.finish') }], 'tip.hurl.go')), '#ffb04a'); }   // (not in the first two depths, where there is enough to read)
}
BUS.on('execute', e => { if (e.h && e.kind === 'finish' && EXE_learns(e.h)) EXE.done = (EXE.done || 0) + 1; });

/* ---------- a show's autopilot ---------- */
/** in a show (h.bot.show) one in three is thrown, where there is a pack to throw it at; true: he has taken it so */
function THR_show(h, t) {
  const B = h.bot; if (!B.show || t.kind !== 'finish' || !THR_may(h, t.m) || h.act || !((B.thrN = (B.thrN || 0) + 1) % 3 === 0) || !THR_best(h, t.m, h.aim, Math.PI, THR_reach(t.m))) return false;
  if (!THR_grab(h, t.m)) return false; B.thrT = 1; botDid('hurl' /* not words */); return true;
}
def('shows', 'hurl', { step(h, I, B, dt) {
  const a = h.act, on = a && (a.name === 'THR_grab' /* not words */ || a.name === 'THR_carry' /* not words */) && a.holds; if (!on) return false; const at = THR_best(h, a.holds, h.aim, Math.PI, THR_reach(a.holds)); I.aimAt = at || [h.x + Math.cos(h.facing) * 60, h.y + Math.sin(h.facing) * 60]; B.thrT -= dt; I._d.interact = B.thrT > 0; return true;
} });
/* ---------- a friend ---------- */
/** the use each hero of the party is to the others, in every place they come to: last of all that asks for the button, and only of one who stands there */
function THR_friendUses() {
  const L0 = ED.L; if (MOV.off || PTY.vs || ED.net || !L0 || ED.heroes.length < 2) return; const has = f => HND_of(L0).uses.some(u => u.of === f && u.id === 'lift' /* not words */);   // (asked of the level's own list: whatever empties that, he is on it again)
  for (const f of ED.heroes) { if (has(f)) continue; addUse(L0, { of: f, id: 'lift' /* not words */, rank: -1, fight: true, r: 5, text: () => TX('hurl.friend', { name: seatName(f) }), verb: () => TX('hurl.verb.lift'), can: (h, u) => FRD_empty(h) && FRD_empty(f) && THR_stands(f) && (!h.act || h.act.atUse === u) && ED.heroes.includes(f) && !THR_else(h), hold: () => ({ secs: .3, sound: null, act: { cancel: true }, done: h => THR_friend(h, f) }) }); }
}
/** is there something else his button is for where h stands: the town's own (its folk, its doors, its waystone: 90-scenes.js, which asks after these), or the way down, which he waits on */
function THR_else(h) { const L0 = ED.L, e = L0.exit; return (ED.mode === 'town' && !!townUse(L0, h)) || !!(e && e.open && Math.hypot(e.x - h.x, e.y - h.y) < 14); }
/** does hero f stand there, on the floor, his hands empty */
const THR_stands = f => f.alive && !f.dead && !f.act && !(f.z > .5) && f.dodgeT <= 0 && !(f.potionT > 0) && Math.hypot(f.vx, f.vy) < 8;
/** any button of his own, but for the stick */
const THR_presses = f => { const I = heroInput(f); if (f.slotQ || f.dodgeQ > 0) { f.slotQ = null; f.dodgeQ = 0; return true; } return ['dodge' /* not words */, 'interact', 'potion' /* not words */, ...SLOT_ACTS].some(a => I.pressed(a)); };
function THR_friend(h, f) {
  if (!THR_stands(f) || PTY.vs || ED.net) return; MOV.applied = true; let A = EXE_measured(f, () => new E.Action('heave', { body: h, other: f, speed: 1.15 }), h), T = EXE_tied(h, [f]), go = false, out = false;
  const borne = startAction(f, { name: 'THR_borne' /* not words */, placed: true, tall: true, cancel: false, interrupt: false, moveK: 0, z: f.z, face: f.facing, rig: { hurt: false }, off: false, update() { if (THR_presses(f)) this.off = true; return !this.off && !!h.act && h.act.holds === f; }, end() { if (out) return; THR_down(h, f); } }), words = s => { const q = EXE_words(s); borne.rig = Object.assign(q, { expr: 'smile' }); borne.z = f.z; borne.face = f.facing; };
  sfxAt('hnd_heave', h, { vol: .8 });
  startAction(h, { name: 'THR_friend' /* not words */, holds: f, part: 'heave' /* not words */, slots: true, placed: true, cancel: true, moveK: 0, face: A.facing, z: 0, unsaid: true, to: null, rig: A.rigState(), leash(dx, dy) { if (this.part !== 'up' && !out) T.leash(dx, dy); }, aims() { return this.to || THR_land(h, f); }, use: () => [TX('hurl.friend.go', { name: seatName(f) }), TX('hurl.verb'), null],
    update(dt) {
      if (!out && f.act !== borne) return false; if (!useDown(h) || h.slotQ) { go = true; h.slotQ = null; }
      if (this.part === 'heave') { T.go(A, dt); this.rig = A.rigState(); this.face = h.facing; words(A.otherState()); if (A.beat !== 'recover' && !A.done) return true; this.part = 'up'; this.placed = false; this.face = null; this.moveK = TUNE.foeCarry; }
      if (this.part === 'up') {
        const q = THR_aloft(f, h); f.x = q.x; f.y = q.y; f.z = q.z; f.facing = q.facing; f.vx = f.vy = 0; words({ borne: 'over', down: 1 }); this.rig = Object.assign({ expr: 'smile' }, q.his);
        if (h.potionT > 0) return false; if (!go) return true; this.part = 'hurl'; this.to = THR_land(h, f); this.placed = true; this.moveK = 0; A = EXE_measured(f, () => new E.Action('hurl', { body: h, other: f, at: { x: this.to[0], y: this.to[1] }, speed: 1.3 }), h); T = EXE_tied(h, [f]); sfxAt('hnd_heave', h, { pitch: 1.15 });
      }
      T.go(A, dt); this.rig = A.rigState(); this.face = h.facing; if (!out) { THR_swing(h, f, this.rig); words(A.otherState()); if (A.left) { out = true; this.holds = null; this.free = true; THR_away(h, f, this.to); } } return !A.done;
    },
    end() { if (!out && f.act === borne) endAction(f); } });
}
/** would one screen hold them all with friend f at (x, y) (86-party.js) */
const THR_onScreen = (f, x, y) => { if (PTY.view !== 'same') return true; const b = PTY_box(ED.heroes.filter(q => q !== f && !q.dead).map(q => [q.x, q.y]).concat([[x, y]])), R = PTY_room(); return b[0] <= R[0] && b[1] <= R[1]; };
/** he is let down beside whoever held him */
function THR_down(h, f) { f.z = 0; f.vx = f.vy = f.vz = 0; const a = h.facing || 0, L0 = ED.L; for (const da of [0, .8, -.8, 1.6, -1.6, Math.PI]) { const x = h.x + Math.cos(a + da) * 12, y = h.y + Math.sin(a + da) * 12; if (!L0 || (botWalkable(L0, x, y) && THR_onScreen(f, x, y))) { f.x = x; f.y = y; break; } } f.inv = Math.max(f.inv, .3); f.rig.kick(-3); }
/** where h would throw friend f: as a foe, but always onto open floor, and where one screen holds them all still */
function THR_land(h, f) { const t = THR_aim(h, f), d = Math.hypot(t[0] - h.x, t[1] - h.y), c = (t[0] - h.x) / (d || 1), s = (t[1] - h.y) / (d || 1); for (let q = d; q > 14; q -= 4) if (EXE_open(ED.L, h.x + c * q, h.y + s * q, 5) && THR_onScreen(f, h.x + c * q, h.y + s * q)) return [h.x + c * q, h.y + s * q]; return [h.x, h.y]; }
/** friend f on his way to (to): over in an arc, his blade out, and down with a crash (MKB_padLand: a launch pad's own) */
function THR_away(h, f, to) {
  const x0 = f.x, y0 = f.y, z0 = Math.max(f.z, 10), d = Math.hypot(to[0] - x0, to[1] - y0), T = clamp(d / 190, .42, .75), H = 18 + d * .16, ang = Math.atan2(to[1] - y0, to[0] - x0); sfxAt('hnd_whoosh', f, { vol: .9 }); BUS.emit('friendThrown' /* not words */, { h, f });
  startAction(f, { name: 'THR_flown' /* not words */, placed: true, collide: false, cancel: false, interrupt: false, moveK: 0, face: ang, z: z0, rig: { air: true }, ghost: seatColor(f),
    update(dt) {
      this.t += dt; f.inv = Math.max(f.inv, .15); const u = clamp(this.t / T, 0, 1);
      if (u < 1) { f.x = lerp(x0, to[0], u); f.y = lerp(y0, to[1], u); f.vx = f.vy = 0; this.z = z0 * (1 - u) + H * 4 * u * (1 - u); this.rig = u < .5 ? { air: true, expr: 'shout', attack: E.move('spin', u / .5, 'active') } : { air: u < .9, expr: 'shout', attack: u < .72 ? E.move('plunge', (u - .5) / .22, 'wind') : E.move('plunge', (u - .72) / .28) }; return true; }
      if (!this.landed) { this.landed = true; this.collide = undefined; this.ghost = null; this.z = f.z = 0; MKB_padLand({ x: to[0], y: to[1], flash: 0, col: seatColor(f) }, f); }
      this.rig = { pose: 'crouch', expr: 'angry', attack: E.move('plunge', clamp((this.t - T) / .3, 0, 1), 'recover') }; return this.t < T + .3;
    }, end() { f.z = 0; } });
}
BUS.on('step', () => { if (ED.heroes.length > 1) THR_friendUses(); }, 'global');

/* ---------- a shared world ---------- */
/** foe g[0] of the host's, put where hero h's own copy had it (g[1], g[2]) as he laid hands on it; null: not to be had */
function THR_told0(h, g) {
  const m = NET.get('foe', g[0]), x = netNum(g[1]), y = netNum(g[2]); if (!netHaves(h, m, EXE_reach(h, 'finish', m), x, y) || !netReeled(h, m) || !THR_may(h, m) || (h.act && !h.act.free && h.act.cancel === false)) return null;
  if (Math.hypot(m.x - x, m.y - y) < 90 && ED.L.map.los(m.x, m.y, x, y)) { m.x = x; m.y = y; collideUnit(m); } return m;
}
netFile({ makers: { THR_sinkFx: [() => THR_sinkFx, f => { THR_sinkFx = f; }] }, did: {
  THR_grab: { go(h, g) { const m = THR_told0(h, g); return !!m && !!netAs(h, () => THR_grab(h, m, netNum(g[3], angTo(h, m)))); }, missed(h, g) { netMissed(NET.get('foe', g[0])); } },
  THR_hurl: { go(h, g) { const a = h.act; if (!a || a.name !== 'THR_carry' /* not words */ || a.part === 'hurl') return false; a.told = [netNum(g[0], h.x), netNum(g[1], h.y)]; return true; } }
} });
/* for tests and tools */
window.__edThrow = { THR, HITS: THR_HITS, may: THR_may, grab: THR_grab, lift: THR_lift, fling: THR_fling, aim: THR_aim, meets: THR_meets };
