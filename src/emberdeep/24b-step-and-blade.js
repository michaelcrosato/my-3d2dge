/* =============================================================================
 * THE STEP AND THE BLADE (docs/HANDOFF-HANDS.md, A3; the engine's section 27): the buttons he has, with more in them. Nothing here is a button, a skill or a
 * line to read: what he already presses does what the moment asks for.
 *   1 the dodge     answers the room. Rolled at a low wall he goes over it on one hand; into a tall one that leaves him no room to roll, with a pack close at his
 *                   back, it is a foot on the stone and a backflip over their heads, down behind them; along ice it is a slide on one hip, his blade out, through
 *                   the pack like a ball through pins, as far as the ice goes: the stick pulled back digs a heel in, a short one ends at a wall as a roll does, and
 *                   a long one ends there hard. With the stick let go it is a hop back from what he faces, his face to it, and no further than there is floor
 *                   behind him. Each is the roll it stands for: it costs one, tells 'dodge', shields him, and a blow it carries him through is a perfect dodge. A
 *                   skill pressed in the flight goes off as he is down, and his basic attack is the blow he lands with
 *   2 the third     blow of his chain goes where the stick says: toward the foe it runs the line through; away it is a parting cut and a hop out of reach;
 *                   let go it is the one it always was
 *   3 a riposte     a perfect dodge leaves whoever struck open (a mark over it): the basic attack pressed then is a lunge at it, from wherever he is, through whoever
 *                   stands between, that breaks its stance: one with a man's body reels, and can be finished. Pointing at another he strikes at that one, and one
 *                   who strikes from afar is thrown back out with the blow
 *   4 up swinging   a skill pressed while he lies is a low sweep round him as he rises, that takes the nearest off their feet. It spends nothing
 *   5 a dive        a skill pressed on a launch pad's arc, on a rope or a line: he folds and dives, blade first, where he aims (a ring on the floor says where)
 *   6 a sprint      two seconds of a clear run, with nobody near who knows of him, and he leans into it; the basic attack pressed out of it is the running cut, low
 *                   through whoever stands ahead, along a slanting wall and up before a square one, and by a great one's side
 * A PRESS, AND A BUTTON KEPT DOWN  Most who play keep the attack down or press it without end, the stick held all the while. So whatever goes on (his chain and its third
 *   blow, a slide, a hop, the blow out of a step back) goes on for them as for one who presses once and in time, and whatever carries him off or goes for somebody else (the
 *   lunge, the running cut, a dive, the sweep) comes of a press made there and then: a skill's ctx.held says there was none (25-skills-core.js), h.act.since when he was flung up
 * WHO HAS IT  Whoever is played by hand, all three heroes; a show's autopilot (never a clip's or a moment's, unless its spec asks: hands: ['step']). Every other
 *   autopilot rolls and strikes as it always did (STB_on), and a sprint is a hand's alone. In versus as anywhere, but that a rival's blow opens nobody (a perfect
 *   dodge is a monster's blow passed) and that nobody sprints where a rival may see him. With ?moves=off nobody has any of it.
 *
 * A DODGE OF YOUR OWN (the wind that carries him, a table slid over) is a row, asked in the order of rank as the button is pressed:
 *     def('dodges', 'gale', { rank: 25, n: 3, plan: (h, a, push) => [a, x, y] or null, go(h, [a, x, y]) { STB_act(h, { name, update(dt) { ... } }); } });
 *   plan   is it this one, now? a: the way the stick goes (push false: let go, and a is where he aims). It changes nothing and draws no number, and answers plain
 *          numbers, eight at most, the first of them the way he will go (an angle): they are what the other copies of a shared world are told, and go() has to do the
 *          same from them on each
 *   n      how many numbers those are: a plan off the wire with one too few is none.  may(h, plan)  could he be doing that where he stands: asked of what another copy says
 *   go     begins it, best by STB_act, whose action is a dodge for the rest of the game by its flags (20-hero.js): dodges (how many seconds it still is one: over .1 a
 *          blow passed is a perfect dodge, over 0 what a roll breaks breaks) and through (no foe is shoved by him: he goes between them)
 *
 * ONLINE  His own copy does it at once and says which it was: a dodge its plan (98-net.js, netDid 6), a basic attack what it is made of (h.STB_how: 'on' and 'off' the
 *   third blow's ways, 'open' with whom, 'run', 'step'), the sweep, the dive and the falling cut by names of their own (netFile, at the end). The host's hero of him does
 *   that one and no other, and the others are told as they are told his casts. That he sprints is in his input frame.
 * Its pictures: the engine's (stepBack, overWall, wallFlip, slideOn, dashCut, lance, skycut, risesweep) and blows of the game's own as rows of numbers (E.BLOWS: partcut,
 * icecut, divecut); Codex's and Dan's in 24c-step-bodies.js. MOV.stage('step_back'), 'over_wall', 'wall_flip', 'slide', 'dash_cut', 'third_on', 'third_off', 'rise_sweep', 'riposte', 'dive' and 'plunge' put him where one shows. No words but
 * the knobs' (01-tune.js) and the reel's. Private names start with STB_.
 * ============================================================================= */
/** how far off a wall answers a dodge (his edge to its face): a low one he runs at, a tall one; how high a low one is at the most; how little of his roll a tall one has to leave him, and how near
 *  somebody has to be at his back, for him to go up it; how fast he runs at a low one and slides; how much ice ahead makes a slide, and how long a one has to have been for a wall to throw him
 *  back; how far a dive, a riposte and the running cut go; how near a foe that knows of him ends a clear run */
const STB = { near: 50, tall: 34, low: 16, room: 16, back: 40, run: 310, slide: 330, ice: 40, crash: 110, dive: 130, reach: 170, cut: 78, calm: 200 };
const STB_BLUE = '#62d8ff', STB_ICE = ['#ffffff', '#dff8ff', '#9fdfff'];   // (a dodge leaves blue afterimages, whichever it is)
/** has hero h what is in this part: the header's WHO HAS IT */
const STB_on = h => {
  if (MOV.off) return false; if (HND_hand(h)) return true; if (!h.bot || !h.bot.show) return false;
  if (!ED.staged) return true; const w = ED.staged.S && ED.staged.S.hands; return w === true || (Array.isArray(w) && w.includes('step'));
};
const STB_r = v => Math.round(v * 100) / 100, STB_man = h => h.rig instanceof E.Humanoid;
/** does hero h strike from afar (his basic attack flies): what takes him in among them is no end to stand in for him */
const STB_afar = h => (REG.skills[characterOf(h).skills[0]].tags || []).includes('proj');
/** his basic attack's hits, whatever he strikes with here: his weapon, its element, his rank in it */
function STB_ctx(h) { const id = characterOf(h).skills[0], i = h.slots.indexOf(id); return skillCtx(h, id, Math.max(0, i)); }
/** how far through its whole a blow is (st: an E.Attack's state): its wind-up up to a, its strike up to b, its recovery to 1: what Codex's and Dan's rows go by (24c), .001 at the least */
const STB_u = (st, a, b) => (st ? Math.max(.001, st.phase === 'wind' ? a * st.u : st.phase === 'active' ? a + (b - a) * st.u : b + (1 - b) * st.u) : 1);
/** the way he faces as his body goes round once, k of it done: the Wanderer's rows turn him themselves */
const STB_turns = (h, k) => (STB_man(h) ? null : { facing: h.facing - TAU * E.ease.outQuad(clamp(k, 0, 1)) });
/** nothing but his action moves him this step */
const STB_still = h => { h.vx = h.vy = 0; h.traction = 0; h.drift = null; };
/** he goes d units along (c, s) in this step of dt (his action's: 20-hero.js), by his speed: so walls, lips and whatever stands solid stop him as they would */
function STB_go(h, c, s, d, dt) { STB_still(h); const k = dt > 0 ? d / dt * ((h.act && h.act.speed) || 1) : 0; h.vx = c * k; h.vy = s * k; }
/** the screen shakes and time stops a moment, as long as ever in slow motion (the stop counts in the world's time): not for what another device's player does */
function STB_jolt(h, by, stop) { if (h.net && !h.bot) return; if (by) shake(by); if (stop) game.freeze(stop * clamp(game.timeScale, .2, 1)); }

/** what of these is seen and heard beyond his own body, at (x, y), a: the way, k: how hard (0 to 1): 'land' he comes down, 'plant' his foot on the stone, 'grip' his hand on it, 'bonk' flat against it, 'sole' his feet to it, 'slide' he goes along the
 *  ice (its spray, its sound and its two scratches follow him), 'heel' he digs one in, 'cut' the falling cut in the floor, 'rise' the sweep's ring, 'dive' where a dive lands. A maker (98-net.js): the host's tells every copy, and his own shows it as he does it */
let STB_shows = (h, what, x, y, a = 0, k = 1) => {
  if (!h || (ED.net === 'client' && NET_making && h === netOwn())) return; const c = Math.cos(a), s = Math.sin(a), el = heroElement(h);
  if (what === 'land') { P.dust(x, y, 0, 4 + Math.round(8 * k), { speed: 40 + 40 * k }); sfxBody(h, { hard: .3 * k }); }
  else if (what === 'grip') { sfxAt('hnd_grip', h, { vol: .7 }); P.dust(x, y, 11, 3, { speed: 18 }); }
  else if (what === 'plant') { sfxAt('hnd_body_wall', h, { vol: .55, pitch: 1.3 }); P.bits(x, y, 9, 6, SKM_ROCK); P.dust(x + c * 3, y + s * 3, 8, 4, { speed: 24 }); }
  else if (what === 'bonk') { sfxBody(h, { hard: k, into: 'wall' }); P.impact(x + c * 7, y + s * 7, 9, 9, '#dff8ff'); P.bits(x + c * 7, y + s * 7, 10, 9, STB_ICE); P.dust(x + c * 5, y + s * 5, 4, 6, { speed: 40 }); }
  else if (what === 'sole') { sfxAt('hnd_body_wall', h, { vol: .4, pitch: 1.5 }); P.bits(x + c * 14, y + s * 14, 4, 6, STB_ICE); P.dust(x + c * 12, y + s * 12, 1, 4, { speed: 30 }); }
  else if (what === 'heel') { sfxAt('hnd_slip', h, { vol: .45, pitch: 1.4 }); P.bits(x + c * 10, y + s * 10, 2, 8, STB_ICE); P.dust(x + c * 9, y + s * 9, 0, 6, { speed: 46 }); }
  else if (what === 'slide') STB_trail(h);
  else if (what === 'cut') { sfxAt('slash2', h, { vol: .7 }); const u = x + c * 14, v = y + s * 14; SKM_crack(u, v, { ang: a, spread: 1.6, n: 5, r: 20, el }); SKM_dustRing(u, v, 9, 60); }
  else if (what === 'rise') { sfxAt('skmWhirl', h, { vol: .9 }); P.ring(x, y, 5, 30, '#dff8ff', .28); SKM_dustRing(x, y, 14, 80); }
  else if (what === 'dive') {
    const u = x + c * 6, v = y + s * 6; sfxAt('skmSlam', h, {}); sfxBody(h, { hard: .7 }); SKM_crack(u, v, { n: 8, r: 32, el }); SKM_dustRing(x, y, 20, 105); P.bits(u, v, 2, 14, SKM_ROCK); P.ring(x, y, 4, 46, '#e8f4ff', .35); SKM_upSparks(u, v, 2, 8); SKM_flare(x, y, 10, 80, '#dff0ff', .22, 1); FX.scorch(u, v, 12, '#1a1016', 2.5);
  }
};
const STB_show = (h, ...a) => (ED.net === 'host' ? asWorld(() => STB_shows(h, ...a)) : STB_shows(h, ...a));
/** the element of what hero h strikes with */
const heroElement = h => { const c = STB_ctx(h); return (c && c.el) || 'phys'; };

/* ---------- 1. the dodge ---------- */
REG.dodges = {};
const STB_ROWS = [];   // (def('dodges', ...), the highest rank first)
REG_ON.dodges = D => { const was = STB_ROWS.findIndex(q => q.id === D.id); if (was >= 0) STB_ROWS.splice(was, 1); let i = 0; while (i < STB_ROWS.length && STB_ROWS[i].rank >= D.rank) i++; STB_ROWS.splice(i, 0, D); };
/** hero h's dodge, pressed (20-hero.js): begun as what the room makes of it -> the way he goes, or null: the roll it always was. push: the stick is held (else a is where he aims); told: what
 *  another device's player says it was there (98-net.js); was: the action he breaks off for it, if he was in one */
function STB_dodge(h, a, push, told, was) {
  h.STB_plan = null; let D = null, p = null;
  if (h.net && !h.bot) { const g = told && told.g; D = g && Object.hasOwn(REG.dodges, g[0]) && !MOV.off ? REG.dodges[g[0]] : null; p = D && g.slice(1); if (D) { while (p.length > D.n && p[p.length - 1] === null) p.pop(); if (p.length !== D.n || !p.every(Number.isFinite) || (D.may && !D.may(h, p))) D = null; } }   // (all its numbers and no more: one left out would put him nowhere)
  else if (STB_on(h)) for (const q of STB_ROWS) { p = q.plan(h, a, push, was); if (p) { D = q; break; } }
  if (!D) return null;
  MOV.applied = true; h.STB_plan = [D.id, ...p]; STB_did(h, D.id); D.go(h, p); return p[0];
}
/** what a show's autopilot has shown (93-autopilot.js botDid) */
const STB_did = (h, what) => { if (h.bot) botDid(what); };
/** the actions of these that are dodges, by name: all another copy knows of one (98-net.js netStub) */
const STB_DODGES = new Set(['STB_vault', 'STB_flip', 'STB_slide', 'STB_step']);   // (not words)
/** the action of a dodge that is no roll: untouchable while dodges says so (and a moment more), through whoever stands in his way; a roll and a skill pressed meanwhile wait for its end (cancel) */
function STB_act(h, o) {
  const act = startAction(h, Object.assign({ cancel: false, interrupt: false, noDown: true, quiet: true, through: true, placed: true, dodges: .27, moveK: 0, face: h.facing, z: 0, ghost: STB_BLUE, rig: {} }, o));
  h.inv = Math.max(h.inv, .2); return act;
}
/** what waits to begin with hero h as soon as his action lets it: 'dodge', a slot's number, or null: a press of his own, or, of another device's player, what his copy there has begun already (98-net.js, NET_do) */
function STB_waits(h) { if (!h.net || h.bot) return h.dodgeQ > 0 ? 'dodge' : h.slotQ ? h.slotQ.i : null; const d = h.NET_do && h.NET_do[0]; return !d || d.w !== null || d.k > 6 ? null : d.k === 6 ? 'dodge' : d.k; }
/** t seconds into a dodge that lasts till end: what its flag dodges says, fresh for its first moments as a roll's is; and nothing reaches him */
function STB_dodging(h, act, t, end) { act.dodges = t < end ? Math.max(.05, .27 - t) : 0; if (t < end) h.inv = Math.max(h.inv, .08); }
/** he comes down, k hard (0 to 1): dust and a thud, and whoever stands within R of it is rocked back, unhurt */
function STB_lands(h, k, R = 14) {
  STB_show(h, 'land', h.x, h.y, 0, k); h.rig.kick(-3 - 3 * k); handsEvent('landed', { h, k }); if (R > 0) eachEnemy('hero', h.x, h.y, R, u => { if (u.team !== 'foe' || u.boss || (u.mass || 1) >= 2.5) return; knock(u, angTo(h, u), 120, 0); u.stunT = Math.max(u.stunT || 0, .3); });
}
/** may a body of his width stand at (x, y): open floor no roll would end over, nothing solid on it */
const STB_floor = (h, x, y, r = h.r || 4.5) => { const L0 = ED.L, M = L0.map; return M.standable(x, y, 0, r) && botWalkable(L0, x, y) && !MOV_solidAt(L0, x, y, r); };
/** how far of d units along (c, s) he may go on floor that bears him: to the last spot before a drop, deep water or lava, that he does not see when he goes backwards. All of it where he stands on none himself */
function STB_free(h, c, s, d) { const L0 = ED.L; if (!botWalkable(L0, h.x, h.y)) return d; let k = 0; while (k < d) { k = Math.min(d, k + 3); if (!botWalkable(L0, h.x + c * (k + 4), h.y + s * (k + 4))) return Math.max(0, k - 3); } return d; }
/** how far the plain roll would take him along a: a body like his sent that way for as long, stopped by what stops him (a slant only turns it) */
function STB_rolls(h, a) {
  const C = characterOf(h), D = C.dodgeSpeed * TUNE.dodgeSpeed * h.speedMul * C.dodgeTime * TUNE.dodgeTime / 1.2, n = Math.ceil(D / 5), p = { x: h.x, y: h.y, z: 2.2, r: h.r || 4.5, team: 'hero' }, map = MOV_wet(ED.L);
  for (let i = 0; i < n; i++) { p.x += Math.cos(a) * D / n; p.y += Math.sin(a) * D / n; collideUnit(p, map); } return Math.hypot(p.x - h.x, p.y - h.y);
}
/** hero h's action over the wall or in the air is cut short: firm floor under him, where he is if that is one, else at (x, y) */
function STB_firm(h, act, x, y) { if (!STB_floor(h, h.x, h.y)) { h.x = x; h.y = y; } h.z = act.z = 0; }
/** nothing solid (a keg, a pylon) on his way for d units along a: he would run into it before he came to the wall */
function STB_clear(h, a, d) { for (let e = 6; e < d; e += 6) if (MOV_solidAt(ED.L, h.x + Math.cos(a) * e, h.y + Math.sin(a) * e, 3)) return false; return true; }
/** what each hero comes down with where his basic attack is pressed in the air: [the blow (a move that is held up till he lands), its reach and half its arc]; one who has none has his skill go off as he lands */
const STB_FALLS = { wanderer: () => [STB_SKYCUT, 32, 1.15], dan: () => [DAN_REAP[2], 34, 1.3] };
/** he flies in act, left seconds from the floor: a press of his basic attack is taken for the blow he comes down with */
function STB_falls(h, act, left) {
  if (act.cut || !h.slotQ || h.slots[h.slotQ.i] !== characterOf(h).skills[0] || left < .06 || !STB_FALLS[h.character]) return; h.slotQ = null; STB_cuts(h); if (ED.net === 'client') netDid('stb_cut', h, h.aim, []);
}
function STB_cuts(h) {
  const act = h.act, F = act && act.falls && !act.cut && STB_FALLS[h.character]; if (!F) return false;
  const [spec, reach, half] = F(); act.cut = { atk: new E.Attack(spec), reach, half, set: new Set() }; act.cut.atk.start(); act.cut.atk.hold('active'); sfx('skmChop', { vol: .5, pitch: 1.3 }); return true;
}
/** a step of that blow: down, it strikes, and goes on into its recovery. True while there is something left of it */
function STB_cutStep(h, act, dt, down) {
  const C = act.cut; if (!C) return false; const A = C.atk;
  if (down && !C.struck) {
    C.struck = true; A.hold(); A.follow(); const ctx = STB_ctx(h), f = h.facing = act.face = h.aim; STB_jolt(h, 3.5, .05); STB_show(h, 'cut', h.x, h.y, f); HPW_sweep(h);
    hitCone('hero', h.x, h.y, f, C.reach, C.half, u => { const ang = angTo(h, u); SKM_impact(u, ang, 1.7, ctx.el, 'hit'); return SKM_hit(ctx, u, 1.6, { kb: 170, up: 60, stun: .4, ang }); }, C.set);
  }
  A.update(dt); act.rig = Object.assign({}, act.rig, { attack: A.state }); return A.busy;
}

/** the low wall he would come to along a: { d (his middle to its face), top, x, y (where he comes down beyond it) }, or null: none within reach, a tall one, one met at too flat an angle, or no
 *  floor beyond it */
function STB_over(h, a) {
  const M = ED.L.map, r = h.r || 4.5, c = Math.cos(a), s = Math.sin(a), W = M.wall(h, a, { reach: r + STB.near }); if (!W || W.top < 6 || W.top > STB.low || -(c * W.nx + s * W.ny) < .5) return null;
  const high = d => M.heightAt(h.x + c * d, h.y + s * d); let d = 0, e = 0; while (d < r + STB.near + 2 && high(d) < 5) d++;
  for (e = d; e < d + 38 && high(e) >= 5; e++) if (high(e) > STB.low) return null; if (high(e) >= 5) return null;
  for (let k = e + r + 1; k < e + r + 14; k += 2) { const x = h.x + c * k, y = h.y + s * k; if (STB_floor(h, x, y)) return STB_clear(h, a, d - r) ? { d, top: W.top, x, y } : null; }
  return null;
}
const STB_far = (h, x, y, n) => Math.hypot(x - h.x, y - h.y) < n;   // (what another device says is held to what could be)
def('dodges', 'vault', { rank: 30, n: 5, may: (h, [, x, y, top, d]) => STB_far(h, x, y, 130) && top > 0 && top <= STB.low && d >= 0 && d <= 130 && STB_floor(h, x, y),
  plan(h, a, push) { const w = push && STB_plays() ? STB_over(h, a) : null; return w && [STB_r(a), STB_r(w.x), STB_r(w.y), w.top, STB_r(Math.max(0, w.d - (h.r || 4.5) - 6))]; },
  go(h, [a, x, y, top, d]) {   // (d: how far he runs at it first)
    const c = Math.cos(a), s = Math.sin(a), x0 = h.x, y0 = h.y, T = d / STB.run, run = profileRun(h); let A = null, done = false, over = false;
    STB_act(h, { name: 'STB_vault' /* not words */, collide: false, falls: true, face: a, rig: { sprint: true, vx: c * STB.run, vy: s * STB.run },
      update(dt) {
        this.t += dt; MOV_hold(h); STB_dodging(h, this, this.t, T + .42);
        if (this.t < T) { const u = this.t / T; h.x = x0 + c * d * u; h.y = y0 + s * d * u; return true; }
        if (!A) { h.x = x0 + c * d; h.y = y0 + s * d; A = new E.Action('vault', { body: h, to: { x, y, z: 0 }, top, map: ED.L.map, speed: 1.2 }); STB_show(h, 'grip', h.x + c * 8, h.y + s * 8); }
        const on = A.update(dt), air = on && A.beat !== 'land', st = A.rigState({ frame: true }); delete st.frame; this.z = h.z; this.rig = st; STB_falls(h, this, (A.duration - A.t));
        // At the start of the fall he may still be above the last few inches of wall. The wave must start on clear
        // floor, before the blade comes down or a queued skill takes over.
        if (!air && !over && (!on || !ED.L.map.solidAt(h.x, h.y))) { over = true; handsEvent('vaulted', { h, how: 'vault', ang: a }); }
        if (this.cut) { this.face = E.approachAng(this.face, h.aim, dt * 14); if (STB_cutStep(h, this, dt, !on)) { if (!on && !done) { done = true; this.z = h.z = 0; STB_lands(h, .4, 0); } if (done) { this.cancel = true; this.free = this.cut.atk.phase === 'recover' && this.cut.atk.u > .35; } return true; } return false; }
        if (!air && h.z < 2) this.cancel = 'skill' /* not words */;   // (the engine's last beat is the whole of his fall: what waits goes off as he is down, not out of the air)
        if (on) return true;
        done = true; this.z = 0; STB_lands(h, .35); const m = MOV_stick(h); if (m[0] * c + m[1] * s > .3) { h.vx = c * run; h.vy = s * run; } return false;   // (the stick still held, he is running as he comes down)
      },
      end() { if (!done) { done = true; STB_firm(h, this, x, y); } } });
  } });
/** how fast hero h runs */
const profileRun = h => characterOf(h).speed * TUNE.heroRun * (h.speedMul || 1);
/** do walls and ice answer here: in a depth and in the Proving Grounds (Emberhold's low walls are gardens) */
const STB_plays = () => ED.mode === 'level' || ED.mode === 'proving';

// into a tall wall that leaves him no room to roll, with somebody close at his back: up it by a foot, and over them
def('dodges', 'wall_flip', { rank: 40, n: 7, may: (h, [, x, y, nx, ny, top, d]) => STB_far(h, x, y, 60) && Math.abs(Math.hypot(nx, ny) - 1) < .1 && top >= 20 && top <= 1e3 && d > 0 && d <= 110,
  plan(h, a, push) {
    if (!push || !STB_plays()) return null; const r = h.r || 4.5, c = Math.cos(a), s = Math.sin(a), W = ED.L.map.wall(h, a, { reach: r + STB.tall }); if (!W || W.top < 24 || -(c * W.nx + s * W.ny) < .7) return null;
    let far = 0, near = 1e9; const see = u => {   // (whoever stands on the way back from the wall: how far out the last of them is, and how near him the first)
      const dx = u.x - W.x, dy = u.y - W.y, out = dx * W.nx + dy * W.ny, off = Math.abs(dy * W.nx - dx * W.ny); if (out > 4 && out < 80 && off < 30 + out * .3 && !u.dormant) { far = Math.max(far, out + (u.r || 5)); near = Math.min(near, Math.hypot(u.x - h.x, u.y - h.y) - (u.r || 5)); } };
    eachEnemy('hero', h.x, h.y, 90, see); for (const q of rivalsOf(h)) see(q); if (!far || near > STB.back || STB_rolls(h, a) > STB.room) return null;   // (one who has a way to roll rolls, and is out of it: over them he would be among them again)
    const foot = [W.x + W.nx * (r + .5), W.y + W.ny * (r + .5)], want = clamp(far + r + 8, 56, 100), ok = d => d >= 34 && STB_floor(h, foot[0] + W.nx * d, foot[1] + W.ny * d) && ED.L.map.los(foot[0] + W.nx * 4, foot[1] + W.ny * 4, foot[0] + W.nx * d, foot[1] + W.ny * d);   // (nothing solid under his way: he never goes over a second wall, into another room)
    for (const k of [0, 6, 12, -6, -12, -20, -30, -44]) if (want + k <= 104 && ok(want + k)) return [STB_r(a), STB_r(W.x), STB_r(W.y), W.nx, W.ny, W.top, STB_r(want + k)]; return null;
  },
  go(h, [a, x, y, nx, ny, top, d]) {
    h.facing = a; const A = new E.Action('wallFlip', { body: h, map: ED.L.map, wall: { x, y, nx, ny, top }, dist: d, speed: 1.2 }), end = A.end, pose = () => Object.assign(A.rigState(), STB_man(h) ? null : { wallFlip: clamp(A.t / A.duration, .001, 1) }); let was = '', done = false;   // (a man wears the engine's action itself, the two others its word)
    STB_act(h, { name: 'STB_flip' /* not words */, collide: false, falls: true, face: Math.atan2(-ny, -nx), rig: pose(),
      update(dt) {
        this.t += dt; MOV_hold(h); const on = A.update(dt), b = A.beat; this.z = h.z; this.rig = pose(); this.dodges = b === 'land' || !on ? 0 : this.t < .4 ? .2 : .05; this.noShadow = false;
        if (b !== was) {
          was = b;
          if (b === 'plant') { STB_show(h, 'plant', x, y, Math.atan2(ny, nx)); STB_jolt(h, 1.5, .025); }
          else if (b === 'over') { sfx('whoosh', { vol: .8, pitch: 1.2 }); h.rig.kick(4); handsEvent('vaulted', { h, how: 'kick', ang: Math.atan2(ny, nx) }); }
          else if (b === 'land') { this.ghost = null; done = true; this.z = h.z = 0; STB_lands(h, .7, this.cut ? 0 : 16); }
        }
        STB_falls(h, this, done ? 0 : A.duration * .83 - A.t);
        if (this.cut) { const busy = STB_cutStep(h, this, dt, done); if (done) { this.cancel = true; this.free = this.cut.atk.phase === 'recover' && this.cut.atk.u > .35; } return done ? busy : true; }
        if (done) { this.cancel = 'skill' /* not words */; this.free = A.beat === 'land' && A.u > .35; } return on;
      },
      end() { if (!done) { done = true; STB_firm(h, this, end.x, end.y); } } });
  } });

/** how much ice lies along a from hero h, unbroken, from no further than a step ahead of him */
function STB_ice(h, a) { const M = ED.L.map, c = Math.cos(a), s = Math.sin(a), on = d => M.floorAt(h.x + c * d, h.y + s * d) === 'ice'; let d = 0; while (d < 24 && !on(d)) d += 4; const d0 = d; while (d < 200 && on(d)) d += 4; return d - d0; }
/** how square on he meets wall W (map.wall's) going along (c, s): 1 dead on, 0 along it; and the way along its face, on the side he is going to */
const STB_into = (W, c, s) => -(c * W.nx + s * W.ny), STB_along = (W, c, s) => { const q = Math.atan2(W.nx, -W.ny); return Math.cos(q) * c + Math.sin(q) * s >= 0 ? q : q + Math.PI; };
/** what stopped hero h, going along a: { nx, ny, wall: true }, { thing }, or { edge: true } (the brink, a bank) */
function STB_met(h, a) {
  const r = h.r || 4.5, W = ED.L.map.wall(h, a, { reach: r + 7 }); if (W) return { wall: true, nx: W.nx, ny: W.ny };
  const x = h.x + Math.cos(a) * 5, y = h.y + Math.sin(a) * 5; for (const t of ED.L.things) if (t.solid && !t.dead && Math.hypot(t.x - x, t.y - y) < r + (t.r || 5) + 3) return { thing: t }; return { edge: true };
}
// along ice: down on one hip, the blade out, through whoever stands there, as far as the ice goes
def('dodges', 'slide', { rank: 20, n: 1, plan: (h, a, push) => push && STB_plays() && STB_ice(h, a) >= STB.ice ? [STB_r(a)] : null,
  go(h, [a0]) {
    let a = a0, c = Math.cos(a), s = Math.sin(a), v = STB.slide, want = 0, went = 0, x0 = h.x, y0 = h.y, iced = false, heel = false; const ctx = STB_ctx(h), met = new Set(), turn = na => { a = na; c = Math.cos(a); s = Math.sin(a); }, man = STB_man(h), stops = () => { STB_jolt(h, 1); STB_show(h, 'sole', h.x, h.y, a); STB_still(h); return false; };   // (stops: his feet to the stone ahead, and he is up: no more than a roll that ends there. Only a long slide throws him back)
    STB_act(h, { name: 'STB_slide' /* not words */, placed: false, face: a, rig: { slideOn: 'hip', hipSlide: true },
      update(dt) {
        this.t += dt; const M = ED.L.map, got = (h.x - x0) * c + (h.y - y0) * s; STB_dodging(h, this, this.t, 9); went += Math.max(0, got);
        if (want > .5 && got < want * .4) {   // (he did not get where he was going: a wall, something solid, the brink)
          const w = STB_met(h, a), into = w.wall ? STB_into(w, c, s) : 1;
          if (w.wall && into > .8) { if (went <= STB.crash) return stops(); STB_bonk(h, a, v); return true; }   // (square on)
          if (w.wall) { turn(STB_along(w, c, s)); v *= .8; sfxAt('hnd_body_wall', h, { vol: .3, pitch: 1.4 }); }   // (a glancing one he goes along)
          else { if (w.thing && !met.has(w.thing) && w.thing.hittable) hitThing(w.thing, ctx.hit(1, { kb: 120, extra: { ang: a } })); STB_jolt(h, 1.5); sfxAt('bump', h, { vol: .5 }); STB_still(h); return false; }
        }
        const ice = M.floorAt(h.x, h.y) === 'ice', m = MOV_stick(h), side = m[1] * c - m[0] * s; iced = iced || ice; if (!heel && this.t > .1 && m[0] * c + m[1] * s < -.6) { heel = true; STB_show(h, 'heel', h.x, h.y, a); }
        v -= (heel ? 1500 : ice ? 45 : iced ? 1100 : 160) * dt; if (v < 130 || this.t > 1.1) { h.vx = c * Math.max(60, v * .7); h.vy = s * Math.max(60, v * .7); return false; }   // (off the end of it, or with the stick pulled back, he digs his heel in, and is up)
        if (!heel && Math.abs(side) > .3) turn(a + Math.sign(side) * 1.5 * dt); this.face = a; if (went <= STB.crash) { const W = M.wall(h, a, { reach: 17 + v * dt }); if (W && STB_into(W, c, s) > .8) return stops(); }
        x0 = h.x; y0 = h.y; want = v * dt; STB_go(h, c, s, want, dt);
        if (man) this.rig = { slideOn: 'hip', hipSlide: true, attack: this.t < .08 ? SKM_st(STB_ICECUT, 'wind', this.t / .08) : SKM_st(STB_ICECUT, 'active', .5 - .5 * Math.cos((this.t - .08) * 10)) };   // (it mows, there and back)
        hitCircle('hero', h.x + c * 6, h.y + s * 6, 13, u => {   // (each once, and thrown to the side it stands on: he goes between them)
          const sd = Math.sign(c * (u.y - h.y) - s * (u.x - h.x)) || (met.size & 1 ? 1 : -1), ka = a + sd * .95; SKM_impact(u, ka, 1.3, ctx.el, 'skmBowl'); v *= .985; if (u.boss || (u.mass || 1) >= 2.5) turn(a - sd * .7);   // (a great one he glances off)
          return SKM_hit(ctx, u, TUNE.slideHit, { kb: 230, up: 70, ang: ka, stun: .35, nojug: true }); }, met);
        const q = STB_waits(h); this.cancel = this.t > .2 && q !== null && h.slots[q] !== characterOf(h).skills[0] ? 'skill' /* not words */ : false; return true;   // (his basic attack is what he does already: kept down or pressed again and again it does not end the slide, it goes off as he is up)
      } });
    STB_show(h, 'slide', h.x, h.y, a);
  } });
/** the two scratches hero h leaves on the ice, fading, and what he throws up as he slides: they follow his body for as long as it lies so */
function STB_trail(h) {
  const way = [[h.x, h.y]]; let on = true, spray = 0;
  FX.visual(3, (r, u) => { if (way.length < 3) return; const al = clamp((1 - u) * 1.6, 0, 1) * .7; r.decal(() => { const g = r.tgt; px.blend(g, al, 'normal', () => { for (const k of [-1.6, 1.9]) for (let i = 3; i < way.length; i += 3) { const [x0, y0] = way[i - 3], [x1, y1] = way[i], l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l * k, ny = (x1 - x0) / l * k; if (r.visible(x1, y1, 0)) px.line(g, ...r.w(x0 + nx, y0 + ny, 0), ...r.w(x1 + nx, y1 + ny, 0), k < 0 ? '#ffffff' : '#cfeeff'); } }); }); }, f => {
    if (!on) return; if (f.t > .15 && !(h.alive && h.rigState && h.rigState.slideOn)) { on = false; return; } const [x0, y0] = way[way.length - 1], d = Math.hypot(h.x - x0, h.y - y0); if (d < .5 || d > 40) return; way.push([h.x, h.y]);
    const c = (h.x - x0) / d, s = (h.y - y0) / d; sfxRun(f, 'hnd_slide', d, 46, .8, h); for (spray += d; spray > 5; spray -= 5) { const q = Math.random() < .5 ? -1 : 1; P.add({ kind: 'dust', x: h.x - s * q * 4, y: h.y + c * q * 4, z: 1, vx: -c * 30 - s * q * 46, vy: -s * 30 + c * q * 46, vz: 26 + Math.random() * 30, g: 120, drag: 2.5, max: .32, size: .8 + Math.random() * .6, color: STB_ICE[Math.random() * 3 | 0] }); }
  });
}
/** flat against the stone at the end of a slide: thrown back off it, shaking his head. Nothing shields him there, and a roll gets him out of it */
function STB_bonk(h, a, v) {
  const c = Math.cos(a), s = Math.sin(a), k = clamp(v / 330, .4, 1); STB_jolt(h, 3 + 2 * k, .06); STB_show(h, 'bonk', h.x, h.y, a, k); handsEvent('crashed', { h, into: 'wall', k, ang: a, speed: v });
  startAction(h, { name: 'STB_bonk' /* not words */, cancel: false, quiet: true, moveK: 0, face: a, rig: { bonk: 'back', hurt: true, hitK: 1, hitFrom: 0, expr: 'wince' },
    update(dt) { this.t += dt; const t = this.t; STB_go(h, -c, -s, t < .16 ? 90 * k * (1 - t / .16) * dt : 0, dt); this.cancel = t > .16; this.free = t > .4; this.rig = t < .3 ? { bonk: 'back', hurt: t < .22, hitK: Math.max(.01, 1 - t / .3), hitFrom: 0, expr: 'wince' } : { bonk: 'shake', expr: 'wince' }; return t < .55; } });
}

// with the stick let go: a hop back from what he faces, his face to it, that a blow may leave at once (off the floor he rolls, as ever). He does not see where he goes: it is no longer than the floor behind
// him, and with none there (a drop, lava) he leans out of it where he stands
def('dodges', 'step_back', { rank: 10, n: 2, may: (h, [, far]) => far >= 0 && far <= 90,
  plan(h, a, push, was) { if (push || (was && was.felled)) return null; const d = STB_r(E.angDiff(0, a + Math.PI)), far = STB_free(h, Math.cos(d), Math.sin(d), TUNE.stepBack); return [d, far < 8 ? 0 : STB_r(far)]; },
  go(h, [d, far]) {
    const c = Math.cos(d), s = Math.sin(d), T = .21, all = .34, lean = !far && STB_man(h); let was = 0;
    STB_act(h, { name: 'STB_step' /* not words */, face: d - Math.PI, rig: lean ? { sway: .001 } : { stepBack: .001 },
      update(dt) {
        this.t += dt; const t = this.t, u = Math.min(1, t / T), k = E.ease.outQuad(u); STB_dodging(h, this, t, T); STB_go(h, c, s, (k - was) * far, dt); was = k;
        this.rig = lean ? { sway: clamp(t / all, .001, 1) } : { stepBack: clamp(t / all, .001, 1), air: t > .05 && t < .16, land: t >= .16 && t < .22 ? .35 : 0 };
        if (t > .16 && !this.down) { this.down = true; this.ghost = null; if (far) { P.dust(h.x, h.y, 0, 5, { speed: 34 }); sfx('step', { vol: .7 }); } }
        if (t > .15 || (t > .06 && Number.isInteger(STB_waits(h)))) this.cancel = 'skill' /* not words */; this.free = t > .24; if (t >= T) { this.placed = false; h.STB_stepT = game.time; } return t < all;   // (a press goes off out of the hop; a key kept down once he is there)
      } });
  } });
/** has he just stepped back (the blow out of it is a thrust that takes the ground again) */
const STB_stepped = h => (!!h.act && h.act.name === 'STB_step' /* not words */) || game.time - (h.STB_stepT === undefined ? -9 : h.STB_stepT) < .22;

/* ---------- 2. the third blow, and what else the basic attack is ---------- */
/** what hero h's basic attack is made of, as he presses it: [] (the one it always was), or [word, whom]: 'open' (one who struck lies open to him), 'run' (at a sprint), 'step' (out of a step back);
 *  third: his chain is at its last blow (STB_ending); held: he presses nothing (a skill's ctx.held). What another copy says wins (h.NET_how: 98-net.js), and h.STB_how is what this one said */
function STB_picks(h, third, held) {
  const told = h.NET_how !== undefined ? h.NET_how : h.net && !h.bot ? [] : null; if (told) return (h.STB_how = MOV.off ? [] : told);
  return (h.STB_how = !STB_on(h) || DLV_carry(h) ? [] : third ? STB_ending(h) : STB_pick(h, held));
}
/** what carries him off, the lunge and the running cut, comes of a press alone: whoever keeps the button down, or has the touch assist strike for him, strikes on where he points */
function STB_pick(h, held) { const O = h.STB_open; return !held && O && O.m.alive && STB_reaches(h, O.m) && STB_means(h, O.m) ? ['open', O.m] : !held && STB_fast(h) && STB_runs(h) ? ['run'] : STB_stepped(h) ? ['step'] : []; }
/** is m, who lies open to him, the one he means: it stands on the side he points to, or nobody stands where he points (or he does not point at all: with the stick let go his aim is the assist's) */
function STB_means(h, m) {
  const I = heroInput(h), s = MOV_stick(h), off = u => Math.abs(E.angDiff(h.aim, angTo(h, u))); if (off(m) < 1.5 || !(I.aimSource === 'mouse' || I.padAim || (I.aimSource === 'bot' && I.aimAt) || Math.hypot(s[0], s[1]) > .1)) return true;
  let other = false; eachEnemy('hero', h.x, h.y, STB.reach, u => { if (u !== m && aimable(u) && off(u) < .5) other = true; }); return !other;
}
/** which way the chain's last blow goes: ['on', the way it strikes], ['off', the way he faces as he leaves, the way he hops], or [] */
function STB_ending(h) {
  const m = MOV_stick(h); if (Math.hypot(m[0], m[1]) < .35) return [];
  const f = nearestEnemy('hero', h.x + Math.cos(h.facing) * 14, h.y + Math.sin(h.facing) * 14, 50), at = f ? angTo(h, f) : h.facing, go = Math.atan2(m[1], m[0]), q = Math.cos(E.angDiff(at, go));
  return q > .5 ? ['on', STB_r(f && Math.abs(E.angDiff(at, h.aim)) < 1.05 ? at : h.aim)] : q < -.35 && f ? ['off', STB_r(at), STB_r(go)] : [];   // (square across it, or away from nobody, the one it always was)
}
/** the chain's last blow as it is to be struck now, asked before the press: combo.moves' last one, swapped (E.Combo: a plain list); W: { on, off }: the moves of this hero's own. True where it is one of these */
function STB_third(h, combo, W) {
  const n = combo.moves.length - 1, was = combo.step === n - 1 ? combo.current : null; if (!combo.STB_last) combo.STB_last = combo.moves[n];
  if (combo.step === n && combo.moves[n].busy) return false;   // (it is being struck: whoever keeps the button down, or presses on, asks again each step, and it is his until it is over)
  const last = !!was && (was.busy ? was.phase === 'recover' : combo.idle <= combo.window), how = last ? STB_picks(h, true)[0] : null; combo.moves[n] = W[how] ? new E.Attack(W[how]) : combo.STB_last; return !!W[how];
}
/** the way it goes, as the stick had it: act faces it, and hops where it is a parting one */
function STB_faces(h, act) { const [w, f, out] = h.STB_how; if (Number.isFinite(f)) act.face = h.facing = f; act.STB_away = w === 'off' && Number.isFinite(out) ? out : undefined; }
/** a press during a chain's own action (a basic skill's again): the next blow, the last one by the stick (W: STB_third; held: ctx.held). 'anew': its action gives way (25-skills-core.js) */
function STB_again(h, act, W, held) {
  if (!act.combo) return act.chains && act.free ? 'anew' /* not words */ : false;   // (out of a lunge, a running cut: the chain begins)
  if (act.free && !held && STB_picks(h, false, held)[0] === 'open') return 'anew' /* not words */;   // (somebody lies open to him: the chain gives way to the lunge)
  if (STB_hopping(act)) return false;   // (a parting blow: he is down from his hop first)
  h.STB_how = []; const third = STB_third(h, act.combo, W); if (!act.combo.press()) return false;
  act.face = h.aim; h.facing = h.aim; act.gained = 0; act.STB_away = act.hopD = undefined; act.hopT = 0; act.hopped = false; if (third) STB_faces(h, act); return true;
}
/** one who has no chain of moves but strikes and strikes (Codex's quills): every third in a row is its last, asked by its cast: 'on', 'off' or '' (STB_ending); id: the skill's */
function STB_count(h, id) {
  const told = h.NET_how !== undefined || (h.net && !h.bot), C = comboOf({ id }, h), n = (game.time - (C.at === undefined ? -9 : C.at) < .62 ? C.n || 0 : 0) + 1; C.at = game.time; C.n = n >= 3 ? 0 : n;
  const how = told ? STB_picks(h)[0] : n >= 3 ? STB_picks(h, true)[0] : ''; if (how === 'off' && !told && !nearestEnemy('hero', h.x, h.y, 42)) h.STB_how = []; return h.STB_how[0] === 'on' || h.STB_how[0] === 'off' ? h.STB_how[0] : '';   // (one who backs off and strikes from afar keeps his third: the clap reaches no further than that)
}
/** the hop of a parting blow, each step of its swing (swingAction's tick): from its strike on, D units the way he pushes, or as far as there is floor for it. It lasts STB_HOPS seconds, and until it is over the stick, held all the
 *  while, does not end his action, nor does the next press */
const STB_HOPS = .24, STB_hopping = act => act.STB_away !== undefined && !(act.hopT >= STB_HOPS);
function STB_hop(h, act, dt, D = 44) {
  const st = act.rig.attack; if (act.STB_away === undefined || !st || st.phase === 'wind') return; const T = STB_HOPS, u0 = act.hopT || 0; if (u0 >= T) return; act.hopT = u0 + dt;
  const k = u => E.ease.outQuad(Math.min(1, u / T)), c = Math.cos(act.STB_away), s = Math.sin(act.STB_away); if (act.hopD === undefined) act.hopD = STB_free(h, c, s, D); const d = (k(act.hopT) - k(u0)) * act.hopD; STB_go(h, c, s, d, dt); if (!act.hopped) { act.hopped = true; P.dust(h.x, h.y, 0, 7, { speed: 46 }); act.ghost = '#bfefff'; } if (act.hopT >= T) { act.ghost = null; P.dust(h.x, h.y, 0, 4, { speed: 30 }); sfx('step', { vol: .6 }); } else act.free = false;
}

/** a thrust skids: the dust under his front foot from its strike (skill's own swing, each step of it), as long as he goes faster than a sole holds, and a puff as it takes hold */
function STB_skids(h, act) {
  const st = act.rig.attack; if (!st || st.phase === 'wind') { act.skid = 0; return; } const v = Math.hypot(h.vx, h.vy), x = h.x + Math.cos(h.facing) * 8, y = h.y + Math.sin(h.facing) * 8; if (act.skid < 0) return;
  if (!act.skid) { act.skid = game.time; P.dust(x, y, 0, 5, { speed: 40 }); } else if (v < 60) { act.skid = -1; P.dust(x, y, 0, 3, { speed: 22 }); } else if (game.time - act.skid > .035) { act.skid = game.time; P.dust(x, y, 0, 1, { speed: 16 }); }
}

/* ---------- 3. a riposte ---------- */
/** foe m, whose blow hero h has just passed, lies open to him for a while (his own clock, in slow motion too) */
function STB_opens(h, m) { if (MOV.off || !(TUNE.openTime > 0) || !m || !m.alive || m.team !== 'foe' || !(STB_on(h) || (h.net && !h.bot))) return; h.STB_open = { m, t: TUNE.openTime }; h.STB_opened = [m, game.time]; }
BUS.on('perfectDodge', e => { if (ED.net !== 'client') STB_opens(e.h, e.hit && e.hit.src); }, 'global');   // (on a client it is the host's word: 98-net.js)
/** can he get at m from where he is: near enough, nothing but floor and air between, and floor before it to stand on */
function STB_reaches(h, m) { const D = Math.hypot(m.x - h.x, m.y - h.y), d = STB_short(h, m, D), a = angTo(h, m); return D < STB.reach + (m.r || 5) && ED.L.map.los(h.x, h.y, m.x, m.y) && aimable(m) && ((d < 6 && botWalkable(ED.L, h.x, h.y)) || STB_floor(h, h.x + Math.cos(a) * d, h.y + Math.sin(a) * d, 3)); }
/** how far he goes to be at m, D away: a blade's length off it */
const STB_short = (h, m, D) => Math.max(0, D - (m.r || 5) - (h.r || 5) - 5);
/** m's stance is broken: its arms fly wide, and one with a man's body reels, to be finished; an elite only at or under TUNE.openElite of its life; a boss not at all */
function STB_breaks(h, m) {
  if (!m.alive) return; m.STB_wide = game.time + .5; handsEvent('guardBroken', { m, by: h }); sfxAt('hnd_guard_break', m); if (m.boss || m.arch.bossBody) return;
  m.stunT = Math.max(m.stunT || 0, .7);
  if (m.rig instanceof E.Humanoid && TUNE.exeLife > 0 && (!m.elite || m.hp <= m.maxHp * TUNE.openElite)) { m.reelT = game.time + TUNE.exeWindow; P.ring(m.x, m.y, 3, 18, '#ffb04a', .35); }
}
def('foeWears', 'flung_wide', { rank: 45, when: m => m.STB_wide > game.time, rig: () => ({ hurt: true, expr: 'shout' }), near: m => ({ thrownOpen: clamp((m.STB_wide - game.time) / .5, .01, 1), hurt: false }), blob: () => ({ squash: -.35, squint: true }) });
/** the lunge at m: coiled, then flat out to it, through whoever stands between, and the blow (STB_LUNGES: what it looks like, a hero each). One who strikes from afar is out again with the blow: it throws him back the way he came */
function STB_lunge(h, ctx, m) {
  h.STB_open = null; h.dodgeT = 0; const me = STB_LUNGES[h.character] || STB_LUNGES.wanderer, met = new Set([m]), WIND = .07, BACK = .22, afar = STB_afar(h), up = botWalkable(ED.L, h.x, h.y) ? 0 : 2.2; let part = 'wind', t = 0, T = .1, x1 = 0, a = angTo(h, m), was = 0, out = 0; h.facing = a;
  const act = STB_act(h, { name: 'STB_lunge' /* not words */, face: a, z: up, dodges: undefined, chains: true, rig: me.rig('wind', 0),   // (up: pressed in a roll over a drop he winds up in the air, and flies from there)
    update(dt) {
      this.t += dt; t += dt; const c = Math.cos(a), s = Math.sin(a);
      if (part === 'wind') {
        STB_still(h); h.inv = Math.max(h.inv, .1); a = this.face = angTo(h, m); this.rig = me.rig('wind', Math.min(1, t / WIND)); if (t < WIND) return true;
        x1 = STB_short(h, m, Math.hypot(m.x - h.x, m.y - h.y)); T = clamp(x1 / 620, .04, .26); part = 'go'; t = 0; this.z = x1 > 24 ? 2.2 : up; sfx('skmDash'); h.rig.kick(3); P.dust(h.x, h.y, 0, 8, { speed: 60 }); return true;   // (over a gap as a roll goes)
      }
      if (part === 'go') {
        const u = Math.min(1, t / T); STB_go(h, c, s, (u - was) * x1, dt); was = u; h.inv = Math.max(h.inv, .1); this.rig = me.rig('go', u); SKM_streak(h.x, h.y, 11, a, 2, STB_BLUE);
        hitCircle('hero', h.x + c * 8, h.y + s * 8, 10, q => { const sd = Math.sign(c * (q.y - h.y) - s * (q.x - h.x)) || 1; SKM_impact(q, a, .9, ctx.el, 'hit'); return SKM_hit(ctx, q, .5, { kb: 170, ang: a + sd * 1.2, stun: .25, nojug: true }); }, met);
        if (u < 1) return true; part = 'hit'; t = was = 0; this.z = 0; this.cancel = true; this.placed = false; if (afar) out = STB_free(h, -c, -s, clamp(x1, 26, 46)); else this.ghost = null;
        if (m.alive && Math.hypot(m.x - h.x, m.y - h.y) < (m.r || 5) + 34) {
          const k = angTo(h, m); STB_jolt(h, 5, .085); SKM_impact(m, k, 2.6, ctx.el, 'slash2'); P.ring(m.x, m.y, 4, 30, '#8fe3ff', .3); SKM_flare(m.x, m.y, 12, 70, '#8fe3ff', .22, 1); me.hit(h, m, k);
          dealDamage(m, SKM_hit(ctx, m, TUNE.openHit, { kb: 40, ang: k, stun: .7, nojug: true })); STB_breaks(h, m);
        } return true;
      }
      this.rig = me.rig('hit', Math.min(1, t / .3)); if (!out) { STB_still(h); this.free = t > .12; return t < .3; }
      const u = E.ease.outQuad(Math.min(1, t / BACK)); STB_go(h, -c, -s, (u - was) * out, dt); was = u; h.inv = Math.max(h.inv, .1); this.free = t >= BACK; if (this.free && this.ghost) { this.ghost = null; P.dust(h.x, h.y, 0, 4, { speed: 30 }); } return t < .3;
    } });
  act.end = () => { h.inv = Math.min(h.inv, .25); }; return act;
}
/** each hero's own: rig(part, u): 'wind' (coiled), 'go' (flat out), 'hit' (home, and out of it); hit(h, m, ang): what it shows as it lands */
const STB_LUNGES = {
  wanderer: { rig: (p, u) => ({ attack: p === 'wind' ? SKM_st(STB_LANCE, 'wind', u) : p === 'go' ? SKM_st(STB_LANCE, 'active', .45 + .5 * u) : SKM_st(STB_LANCE, 'recover', u), expr: 'shout' }), hit() {} },
  codex: { rig: (p, u) => { const st = SKM_st(STB_LANCE, p === 'wind' ? 'wind' : p === 'go' ? 'active' : 'recover', u); return { attack: st, pageDart: STB_u(st, .2, .7) }; }, hit: (h, m) => cxBurst(m.x, m.y, 24, CX.gold) },
  dan: { rig: (p, u) => (p === 'wind' ? { dan: 'coil' } : p === 'go' ? { dan: 'pounce', air: true } : { dan: u < .6 ? 'impale' : null }), hit: (h, m, k) => { DAN_cutFx(h, m, true); } }
};
// one who lies open wears a mark, for him who may take it: a wedge over its head
BUS.on('draw', ({ r }) => {
  if (MOV.off || UI_bare()) return; for (const h of viewHeroes(r)) { const O = h && h.STB_open, m = O && O.m; if (!m || !m.alive || h.dead || h.exeCur || !HND_hand(h)) continue; r.marker(m.x, m.y, (m.z || 0) + (m.head || 28) * (m.boss ? 1 : m.scale || 1) + 4, { color: '#8fe3ff', offscreen: false }); }
}, 'global');

/* ---------- 4. up off the floor swinging ---------- */
/** does he lie, his fall over, free to get up (all that is asked of a knockdown, whatever made it) */
const STB_lies = h => !!h.act && !!h.act.felled && h.act.cancel !== false && !(h.z > 0);
/** a skill pressed while he lies: a low sweep round him as he comes up, that takes whoever stands nearest off its feet. It spends no ember and no roll. True once begun */
function STB_rise(h) {
  if (MOV.off || !STB_lies(h)) return false; MOV.applied = true; STB_did(h, 'rise'); const ctx = STB_ctx(h), atk = new E.Attack(STB_RISE), set = new Set(), pose = st => Object.assign({ attack: st, riseSweep: STB_u(st, .23, .63), expr: 'angry' }, STB_turns(h, st && st.phase === 'active' ? st.u : 0)); atk.start(); h.slotQ = null; if (ED.net === 'client' && h === netOwn()) netDid('stb_rise', h, h.aim, []);
  startAction(h, { name: 'STB_rise' /* not words */, cancel: false, interrupt: false, noDown: true, moveK: 0, face: h.facing, z: 0, rig: pose(atk.state),
    update(dt) {
      this.t += dt; const began = atk.update(dt), st = atk.state; if (this.t < .45) h.inv = Math.max(h.inv, .1); this.rig = pose(st);
      if (began === 'active') { STB_show(h, 'rise', h.x, h.y); STB_jolt(h, 2.5); }
      if (st && st.phase === 'active') hitCircle('hero', h.x, h.y, 27, q => { const ang = angTo(h, q); SKM_impact(q, ang, 1.4, ctx.el, 'hit'); return SKM_hit(ctx, q, TUNE.riseHit, { kb: 170, up: 85, stun: .6, ang, nojug: true }); }, set);
      if (st && st.phase === 'recover' && !this.up) { this.up = true; this.cancel = true; handsEvent('risen', { h, how: 'swing' }); } this.free = !st || (st.phase === 'recover' && st.u > .3); return atk.busy;
    } });
  return true;
}

/* ---------- 5. a fall is a weapon ---------- */
/** may hero h dive from where he is: an action that says so (dives(h): a launch pad's arc, a rope, a line) */
const STB_mayDive = h => { const a = h.act; return !MOV.off && !!a && !!a.dives && a.dives(h) && STB_on(h); };
/** the floor a dive may end on: the piece the level begins on, and those a pad, a rope or a line leads to (never a bit of rock he could not leave again): a byte a cell, made again a while after the floor has changed */
function STB_ground(L0) {
  const M = L0.map, G = L0.STB_ground; if (G && (G.v === M.version || game.time - G.t < .5)) return G.on; const w = L0.w, on = new Uint8Array(w * L0.h), V = L0.MOV, Q = [], put = (x, y) => { const cx = Math.floor(x / T16), cy = Math.floor(y / T16); if (cx > 0 && cy > 0 && cx < w - 1 && cy < L0.h - 1 && !on[cy * w + cx] && botWalkable(L0, (cx + .5) * T16, (cy + .5) * T16)) { on[cy * w + cx] = 1; Q.push(cx, cy); } };
  if (L0.start) put(L0.start.x, L0.start.y); for (const p of L0.MKB_pads || []) put(p.x, p.y); if (V) for (const o of V.ropes.concat(V.cables)) { put(o.a[0], o.a[1]); put(o.b[0], o.b[1]); }
  while (Q.length) { const cy = Q.pop(), cx = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put((cx + a + .5) * T16, (cy + b + .5) * T16); }
  L0.STB_ground = { v: M.version, t: game.time, on }; return on;
}
/** where he would come down: where he aims (the mouse, a stick, else the thickest of them), no further than STB.dive, on open floor with no wall in his way down to it: [x, y], or null */
function STB_diveAt(h) {
  const L0 = ED.L, on = STB_ground(L0), at = MOV_aim(h), a = Math.atan2(at[1] - h.y, at[0] - h.x), D = Math.min(STB.dive, Math.hypot(at[0] - h.x, at[1] - h.y)); let best = null, bd = 1e9;
  for (let d = 0; d <= STB.dive; d += 5) { const x = h.x + Math.cos(a) * d, y = h.y + Math.sin(a) * d, q = Math.abs(d - D); if (q < bd && on[Math.floor(y / T16) * L0.w + Math.floor(x / T16)] && SKM_open(x, y, 5) && STB_floor(h, x, y) && L0.map.ray({ x: h.x, y: h.y, z: h.z }, { x, y, z: 1 }).clear) { bd = q; best = [x, y]; } } return best;
}
/** he folds and dives at (x, y), blade first, out of whatever carries him: he lands as a pad's landing does, there. True once begun */
function STB_dive(h, x, y) {
  const by = h.act; if (!by || !by.dives || !by.dives(h) || !STB_far(h, x, y, STB.dive + 40) || !SKM_open(x, y, 3)) return false; MOV.applied = true; STB_did(h, 'dive'); h.slotQ = null; if (ED.net === 'client' && h === netOwn()) netDid('stb_dive', h, h.aim, [STB_r(x), STB_r(y)]);
  by.done = true; const x0 = h.x, y0 = h.y, z0 = h.z, D = Math.hypot(x - x0, y - y0), a = D > 4 ? Math.atan2(y - y0, x - x0) : h.facing, FOLD = .13, T = clamp(D / 460 + z0 / 420, .13, .36), steep = D < z0 * .55, ctx = STB_ctx(h), spec = steep ? STB_SKEWER : STB_DIVECUT, set = new Set(); let part = 'fold', t = 0;   // (done: a rope's own end would put him back on its lip)
  const pose = (p, u) => { const st = SKM_st(spec, p === 'fold' ? 'wind' : p === 'fall' ? 'active' : 'recover', u); return { air: p !== 'land', attack: st, diveCut: STB_u(st, .3, .6), expr: 'shout' }; };
  STB_act(h, { name: 'STB_dive' /* not words */, collide: false, dodges: undefined, face: a, z: z0, ghost: '#bff6ff', rig: pose('fold', 0),
    update(dt) {
      this.t += dt; t += dt;
      if (part === 'fold') { MOV_hold(h); const u = Math.min(1, t / FOLD); this.z = z0 + 5 * E.ease.outQuad(u); this.rig = pose('fold', u); if (u >= 1) { part = 'fall'; t = 0; sfx('skmDash', { pitch: .8 }); } return true; }
      if (part === 'fall') {
        MOV_hold(h); const u = Math.min(1, t / T), k = u * (.45 + .55 * u); h.x = lerp(x0, x, k); h.y = lerp(y0, y, k); this.z = (z0 + 5) * (1 - Math.pow(u, 1.5)); this.rig = pose('fall', u); SKM_streak(h.x, h.y, this.z + 10, a, 1, '#bff6ff'); if (u < 1) return true;
        part = 'land'; t = 0; h.x = x; h.y = y; this.z = h.z = 0; this.ghost = null; this.done = true; this.collide = undefined; this.placed = false; this.cancel = true; STB_strikes(h, ctx, set, a); return true;
      }
      STB_still(h); const u = Math.min(1, t / .42); this.rig = pose('land', u); this.free = u > .4; return u < 1;
    },
    end() { if (!this.done) { this.done = true; h.x = x; h.y = y; h.z = this.z = 0; } },
    draw(r) { if (part !== 'land') r.decal(() => { const u = part === 'fold' ? 0 : t / T; r.groundRing(x, y, 26 - 14 * u, '#fff2c4', .4 + .4 * u); r.groundDisc(x, y, 5, '#fff2c4', .3 * u); }, { emissive: .6 }); } });
  return true;
}
/** what a dive does where it lands: whoever is under it, and a ring of the rest thrown up */
function STB_strikes(h, ctx, set, a) {
  const R = 20 * ctx.area; hitCircle('hero', h.x, h.y, R, u => { const ang = angTo(h, u); SKM_impact(u, ang, 2.1, ctx.el, null); return SKM_hit(ctx, u, TUNE.diveHit, { kb: 140, up: 130, stun: .6, ang }); }, set);
  FX.nova({ team: 'hero', src: h, x: h.x, y: h.y, r0: R, r1: 48 * ctx.area, dur: .3, el: ctx.el, color: '#e8f4ff', set, tags: ['aoe', 'melee'], hit: ctx.hit(TUNE.diveHit * .5, { kb: 190, extra: { up: 90, stun: .3 } }) });
  STB_jolt(h, 6, .08); h.rig.kick(-7); STB_show(h, 'dive', h.x, h.y, a); handsEvent('landed', { h, k: 1 });
}
// while he may dive, where he would: the ring a keg in his hands has
BUS.on('draw', ({ r }) => {
  if (MOV.off || UI_bare()) return; for (const h of viewHeroes(r)) { if (!h || h.dead || !HND_hand(h) || !STB_mayDive(h)) continue; const at = STB_diveAt(h); if (!at) continue; const p = game.reduceMotion ? 1 : 1 + .14 * Math.sin(game.time * 9); r.decal(() => { r.groundRing(at[0], at[1], 10 * p, '#fff2c4', .8); r.groundRing(at[0], at[1], 3, '#ffd36a', .7); }, { emissive: .6 }); }
}, 'global');

/* ---------- 6. a sprint, and the cut out of it ---------- */
/** hero h's run this step (20-hero.js): how many times as fast he goes: 1, or up to TUNE.sprint once he has run clear for TUNE.sprintAfter seconds. md, mlen: his stick on the ground */
function STB_run(h, dt, md, mlen) {
  const T = h.STB_go || (h.STB_go = { t: 0, k: 0, a: 0, seen: 0, look: 0, near: false, on: false, at: -9 }); let on = false;
  const escort = DLV_carry(h);
  if (escort && !escort.child) { T.on = false; T.t = T.k = 0; return TUNE.delverRun; }
  if (h.net && !h.bot) on = !!(h.net.extra && h.net.extra.s) && !h.act;
  else if (TUNE.sprint > 1 && !MOV.off && HND_hand(h) && (ED.mode === 'level' || ED.mode === 'proving' || ED.mode === 'town')) {
    if ((T.look -= dt) <= 0) { T.look = .1; T.near = ED.foes.some(m => m.alive && !m.dormant && (m.boss || (m.ai && m.ai.aware)) && d2(m.x, m.y, h.x, h.y) < STB.calm * STB.calm) || rivalsOf(h).length > 0; }
    const a = Math.atan2(md[1], md[0]), top = profileRun(h), clear = mlen > .85 && !h.act && !(h.hurtT > 0) && !h.holdZ && Math.abs(E.angDiff(T.a, a)) < 1.3 && (h.dodgeT > 0 || Math.hypot(h.vx, h.vy) > top * .7); T.a = mlen > .3 ? E.approachAng(T.a, a, dt * 5) : a;
    if (!clear) { T.t = 0; T.seen = 0; } else if (T.k > .3) { T.seen = T.near ? T.seen + dt : 0; on = T.seen < 1.6; if (!on) T.t = 0; } else { T.t = T.near ? 0 : T.t + dt; on = T.t >= TUNE.sprintAfter; }   // (once he runs so he may run at them: it lasts a second and a half after he has been seen)
  }
  T.on = on; if (on) T.at = game.time; if (on && T.k <= 0) { MOV.applied = true; sfxAt('whoosh', h, { vol: .3, pitch: .7 }); P.dust(h.x, h.y, 0, 6, { speed: 40 }); }
  T.k = approach(T.k, on ? 1 : 0, dt * (on ? 2.6 : h.act ? 30 : 9)); if (T.k > .5) { T.puff = (T.puff || 0) + dt; if (T.puff > .11) { T.puff = 0; P.add({ kind: 'dust', x: h.x - Math.cos(T.a) * 4, y: h.y - Math.sin(T.a) * 4, z: 1, vx: -Math.cos(T.a) * 26, vy: -Math.sin(T.a) * 26, vz: 14, g: -2, drag: 4, max: .4, size: 1.2, color: '#b9a88f' }); } }
  return 1 + (TUNE.sprint - 1) * T.k;
}
/** is he at a sprint, near enough to its top */
const STB_fast = h => !!h.STB_go && h.STB_go.k > .6;
/** may his attack be the running cut the way he aims: with a wall right before him there is no room for it, and one who strikes from afar (his basic attack flies) runs in at somebody it would reach, never by himself */
function STB_runs(h) {
  const a = h.aim, c = Math.cos(a), s = Math.sin(a), W = ED.L.map.wall(h, a, { reach: STB_HEAD + 16 }); if (W && STB_into(W, c, s) > .8) return false; if (!STB_afar(h)) return true;
  let there = false; eachEnemy('hero', h.x + c * 48, h.y + s * 48, 60, u => { const dx = u.x - h.x, dy = u.y - h.y, d = dx * c + dy * s; if (aimable(u) && d > 0 && d < STB.cut + 15 + (u.r || 5) && Math.abs(dy * c - dx * s) < 14 + (u.r || 5)) there = true; }); return there;
}
/** how far ahead of his middle his head is as he goes low: he comes no nearer to a wall than that */
const STB_HEAD = 18;
/** the running cut: low, his head at his waist, both arms wide, through whoever stands ahead, each struck once and thrown aside, and up out of it at a skid. He sees a wall come: along a slant he goes on, before one square on he is
 *  up sooner; a great one he does not run through, he goes by it */
function STB_dash(h, ctx) {
  const D = STB.cut, met = new Set(), LOW = .06, GO = .24, SKID = .16, UP = .12, all = LOW + GO + SKID + UP, turn = na => { a = na; c = Math.cos(a); s = Math.sin(a); }; let a = h.aim, c = Math.cos(a), s = Math.sin(a), was = 0, x0 = h.x, y0 = h.y, want = 0, stop = false; if (h.STB_go) h.STB_go.k = h.STB_go.t = 0; h.facing = a;
  const at = t => t < LOW ? .06 * t / LOW : t < LOW + GO ? .06 + .8 * (t - LOW) / GO : .86 + .14 * E.ease.outQuad(Math.min(1, (t - LOW - GO) / SKID)), pose = t => { const p = t < LOW ? ['wind', t / LOW] : t < LOW + GO ? ['active', (t - LOW) / GO] : ['recover', (t - LOW - GO) / (SKID + UP)]; return { dashCut: clamp(t / all, .001, 1), attack: SKM_st(STB_DASHCUT, ...p) }; };
  return STB_act(h, { name: 'STB_dash' /* not words */, placed: false, face: a, dodges: undefined, chains: true, rig: pose(0),
    update(dt) {
      const flat = this.t < LOW + GO; if (flat && want > .5 && (h.x - x0) * c + (h.y - y0) * s < want * .4) stop = true;   // (something solid was in his way)
      this.t += dt * (stop && flat ? 3 : 1); const t = this.t, k = at(t); want = (k - was) * D; was = k;   // (with no way left the rest of it goes by at once)
      const W = want > 0 ? ED.L.map.wall(h, a, { reach: STB_HEAD + want + 1 }) : null; if (W && flat && STB_into(W, c, s) < .8) turn(STB_along(W, c, s)); else if (W) { want = clamp(((h.x - W.x) * W.nx + (h.y - W.y) * W.ny) / Math.max(.3, STB_into(W, c, s)) - STB_HEAD, 0, want); stop = true; }
      this.face = a; x0 = h.x; y0 = h.y; STB_go(h, c, s, want, dt); this.rig = pose(t); if (t < LOW + GO) h.inv = Math.max(h.inv, .08);
      if (t >= LOW && !this.gone) { this.gone = true; sfx('skmDash'); P.dust(h.x, h.y, 0, 9, { speed: 60 }); }
      if (t >= LOW && t < LOW + GO + .02) { SKM_streak(h.x, h.y, 8, a, 1, '#e8f4ff'); hitCircle('hero', h.x + c * 5, h.y + s * 5, 15, u => { const sd = Math.sign(c * (u.y - h.y) - s * (u.x - h.x)) || (met.size & 1 ? 1 : -1), ka = a + sd * 1.05; SKM_impact(u, a, 1.5, ctx.el, 'slash2'); if (u.boss || (u.mass || 1) >= 2.5) turn(a - sd * .7); return SKM_hit(ctx, u, TUNE.dashHit, { kb: 170, up: 45, ang: ka, stun: .35, nojug: true }); }, met); }
      if (t >= LOW + GO && !this.slid) { this.slid = true; this.ghost = null; this.through = false; this.cancel = true; P.dust(h.x, h.y, 0, 8, { speed: 40 }); }
      this.free = t > LOW + GO + SKID * .7; return t < all;
    } });
}

/* ---------- the presses, and hero h's own step ---------- */
/** a skill's press that waits (h.slotQ) and is one of these: the sweep he rises with, the dive, asked in updateHero before the skill itself. One made before he fell, or before the pad threw him, is not: it goes off as he
 *  lands, as ever. Another device's player's is none here: his own copy says when he does one (the press that set him off on his shield had the host's hero of him dive). True: it is used up */
function STB_press(h) { if (!STB_on(h) || (h.net && !h.bot) || (h.act && h.slotQ.at < h.act.since)) return false; if (STB_lies(h)) return STB_rise(h); if (STB_mayDive(h)) { const at = STB_diveAt(h); return !!at && STB_dive(h, at[0], at[1]); } return false; }
/** his basic attack where it is none of the chain's (each basic skill's cast asks it first): the action, or null. How the third blow goes is STB_third's */
function STB_basic(h, ctx) { const [how, m] = STB_picks(h, false, ctx.held); if (how) { STB_did(h, how); MOV.applied = true; } if (how === 'open' && m && m.alive) return STB_lunge(h, ctx, m); return how === 'run' ? STB_dash(h, ctx) : null; }
/** each step of his (updateHero), by the world's clock: an opening goes by, as long as he sees it in slow motion too */
function STB_step(h, dt) {
  const O = h.STB_open; if (!O) return; if (!O.m.alive || O.m.exeBy || O.m.reelT > game.time || (O.t -= dt / Math.max(.2, game.timeScale)) <= 0 || !ED.foes.includes(O.m)) { h.STB_open = null; return; }
  if (!h.net && Math.floor(O.t * 12) % 2) O.m.rimT = Math.max(O.m.rimT || 0, 1 / 60);   // (its outline flickers under its mark)
}

/* ---------- the blows of the game's own (the engine's E.BLOWS: rows of numbers, section 27) ---------- */
Object.assign(E.BLOWS, {
  // away from the foe: wound up across him on the front foot, struck flat as both feet leave the floor, down low and wide, a hand to the ground
  STB_partcut: [
    [1, { h: [.04, 0, .64], t: [.42, -.05, -1.15], g: [-.55], n: [.4, 0], R: [.35, -.6, 0], L: [.35, .2, -.45], r: [.34, .18, 0], l: [-.34, .22, 0], b: [-.5, -.85, .15], st: [1, 1] }, E.ease.outQuad, { b: [.4, -.85, .3] }],
    [1.4, { h: [-.02, 0, .92], t: [.12, 0, -.15], g: [0], n: [.25, 0], R: [.85, .2, -.05], L: [.1, .75, 0], r: [.42, .2, .16], l: [.1, .22, .2], b: [.97, .25, 0] }, E.ease.inQuad, { b: [.6, -.8, .1], R: [.75, -.35, 0] }],
    [2, { h: [-.06, .02, 1], t: [-.14, .12, 1.05], g: [.5], n: [.1, 0], R: [.2, 1, .12], L: [.3, .8, .2], r: [.56, .24, .42], l: [.26, .26, .5], b: [-.2, .96, .2] }, E.ease.outQuad],
    [2.3, { h: [-.02, 0, .46], t: [.78, .05, .8], g: [.4], n: [.55, 0], R: [-.35, .95, .3], L: [.55, .35, -.95], r: [.54, .3, 0], l: [-.4, .36, 0], b: [-.6, .75, .3], y: [0, .2], st: [1, 1] }, E.ease.outQuad],
    [2.6, { h: [-.02, 0, .48], t: [.74, .05, .75], g: [.4], n: [.5, 0], R: [-.3, .95, .25], L: [.55, .35, -.9], r: [.54, .3, 0], l: [-.4, .36, 0], b: [-.55, .8, .28], y: [0, .2], st: [1, 1] }],
    [3, { h: [0, 0, .84], t: [.22, 0, .1], g: [0], n: [.25, 0], R: [.3, .5, -.35], L: [.2, .5, -.4], r: [.3, .2, 0], l: [-.24, .22, 0], b: [.6, .6, .3], st: [1, 1] }]],
  // on his right hip along the ice, leant back, the left leg long ahead and the right folded under it: the blade low out to his right, from behind him (the strike's 0) to before him (its 1), a sickle's way through grass
  STB_icecut: [
    [1, { h: [-.1, .04, .25], t: [-.78, .16, .75], g: [.25], n: [-.3, 0], R: [-.3, .9, -.32], L: [.45, .5, .6], l: [.95, .1, .06], r: [.42, .34, .04], b: [-.5, .86, -.06], kr: [.3, 1, .3], kl: [0, .1, 1] }, E.ease.outQuad],
    [1.5, { h: [-.1, .04, .24], t: [-.72, .24, .1], g: [0], n: [-.3, .1], R: [.12, 1, -.3], L: [.2, .8, .45], l: [.97, .1, .06], r: [.42, .36, .04], b: [.35, .94, -.06], kr: [.3, 1, .3], kl: [0, .1, 1] }],
    [2, { h: [-.1, .04, .24], t: [-.64, .22, -.5], g: [-.2], n: [-.25, .1], R: [.62, .72, -.35], L: [-.25, .95, .25], l: [.97, .1, .06], r: [.42, .36, .04], b: [.93, .35, -.06], kr: [.3, 1, .3], kl: [0, .1, 1] }],
    [3, { h: [0, 0, .7], t: [.35, 0, .2], g: [0], n: [.3, 0], R: [.2, .8, -.2], L: [.2, .7, -.4], r: [-.35, .28, 0], l: [.45, .24, 0], b: [.55, .8, .1] }, E.ease.outQuad]],
  // out of the air at somebody: folded over the blade, then one line from his heels to its point; down on one knee behind it, and it is pulled free
  STB_divecut: [
    [1, { h: [0, 0, 1.12], t: [1.05, 0, .2], g: [0], n: [.85, 0], R: [.3, .1, .5], L: [.35, .05, .55], r: [.2, .2, .74], l: [.08, .2, .66], b: [.5, .1, -.85], two: [1], kr: [1, .3, .3], kl: [1, .3, .3], y: [0, -.4] }, E.ease.outQuad],
    [1.35, { h: [-.1, 0, 1.2], t: [2.1, 0, .1], g: [0], n: [2, 0], R: [.12, -.12, 1], L: [.15, 0, .85], r: [-.8, .12, 1.62], l: [-.66, .14, 1.5], b: [.74, 0, -.67], two: [1], y: [0, .3] }, E.ease.outQuad],
    [2, { h: [-.1, 0, 1.1], t: [2.18, 0, .1], g: [0], n: [2.05, 0], R: [.12, -.12, 1], L: [.15, 0, .85], r: [-.86, .12, 1.6], l: [-.72, .14, 1.46], b: [.7, 0, -.72], two: [1], y: [0, .3] }],
    [2.14, { h: [-.02, 0, .38], t: [1.02, 0, 0], g: [0], n: [.8, 0], R: [.62, -.2, -.3], L: [.58, 0, -.16], r: [.36, .34, 0], l: [-.4, .34, 0], b: [.5, 0, -.87], two: [1], kr: [.9, .7, .5], kl: [.8, .9, .3], y: [0, .1], st: [1, 1] }, E.ease.outQuad],
    [2.45, { h: [-.02, 0, .38], t: [1.02, 0, 0], g: [0], n: [.8, 0], R: [.62, -.2, -.3], L: [.58, 0, -.16], r: [.36, .34, 0], l: [-.4, .34, 0], b: [.5, 0, -.87], two: [1], kr: [.9, .7, .5], kl: [.8, .9, .3], y: [0, .1], st: [1, 1] }],
    [2.74, { h: [-.12, 0, .84], t: [-.2, 0, .3], g: [0], n: [0, 0], R: [.45, .3, .5], L: [.25, .65, -.1], r: [.3, .3, 0], l: [-.36, .32, 0], b: [.45, .5, .75], two: [0], y: [0, .2], st: [1, 1] }, E.ease.outQuad],
    [3, { h: [0, 0, .86], t: [.18, 0, .1], g: [0], n: [.2, 0], R: [.35, .5, -.35], L: [.2, .5, -.4], r: [.26, .22, 0], l: [-.24, .22, 0], b: [.7, .5, .4], two: [0], y: [0, 0], st: [1, 0] }]]
});
const STB_PARTCUT = STB_move('partcut', 'backslash', { wind: .07, active: .12, recover: .3, hitAt: .25, stays: true }), STB_ICECUT = STB_move('icecut', 'slash', { wind: .08, active: .4, recover: .16, hitAt: 0 }),
  STB_DIVECUT = STB_move('divecut', 'plunge', { wind: .13, active: .3, recover: .42, hitAt: 0 }), STB_SKEWER = STB_move('skewer', 'skewer', { recover: .42 }), STB_LANCE = STB_move('lance', 'lance', { wind: .09, active: .1, recover: .28, hitAt: .3 }),
  STB_SKYCUT = STB_move('skycut', 'skycut', { wind: .1, active: .1, recover: .26 }), STB_RISE = STB_move('risesweep', 'risesweep'), STB_DASHCUT = STB_move('dashcut', 'dashcut');
/** the Wanderer's third blow with the stick held */
const STB_WAYS = { on: STB_LANCE, off: STB_PARTCUT, names: [STB_LANCE.name, STB_PARTCUT.name] };
/** a move of the engine's (E.MOVES), of, with fields of its own over it (and its own row of E.BLOWS, where it has one), filed there as STB_<id>: so another copy of a shared world finds it by that (98-hub.js hubSpec) */
function STB_move(id, of, over) { const name = 'STB_' /* not words */ + id; return (E.MOVES[name] = Object.assign({ hitAt: .35 }, E.MOVES[of], { name }, E.BLOWS[name] && { body: name }, over)); }

/* ---------- a show, a shared world ---------- */
// what a show's autopilot does of these (93-autopilot.js: asked before it thinks of the fight): what is there for the taking, at once; a dodge the room answers every few seconds; and the third blow by turns
def('shows', 'step', { step(h, I, B, dt) {
  if (!STB_on(h)) return false; const S = B.STB || (B.STB = { t: 2, n: 0, i: 0 }), id = characterOf(h).skills[0], slot = h.slots.indexOf(id), a = h.act, m = nearestEnemy('hero', h.x, h.y, 150), O = h.STB_open; S.t -= dt; if (slot < 0) return false;
  const hit = (u, mv = [0, 0]) => { if (u) I.aimAt = [u.x, u.y]; I.worldMove = mv; I.press(SLOT_ACTS[slot]); return true; }, to = (u, k) => { const d = angTo(h, u); return [Math.cos(d) * k, Math.sin(d) * k]; };
  if (STB_lies(h) || (STB_mayDive(h) && m && a.t > .5)) return hit(m); if (O && !a && STB_reaches(h, O.m)) return hit(O.m);
  const C = a && a.combo, last = C ? C.step === C.moves.length - 2 && C.current.phase === 'recover' : !a && id === 'cx_quill' && comboOf({ id }, h).n === 2 && game.time - comboOf({ id }, h).at < .5; if (last && m && S.i % 3) { const k = S.i % 3 === 1 ? 1 : -1; S.i++; botDid(k > 0 ? 'third_on' : 'third_off'); return hit(m, to(m, k)); }
  if (a || h.dodgeT > 0 || h.dodges < 1 || S.t > 0) return false; S.t = .12;
  for (let i = 0; i < 16; i++) { const w = (S.n + i) / 16 * TAU, D = STB_ROWS.find(q => q.plan(h, w, true)); if (!D || (D.id !== 'wall_flip' && Math.cos(E.angDiff(w, Math.atan2(I.worldMove[1], I.worldMove[0]))) < .4)) continue; S.n += i + 5; S.t = 3.5; I.worldMove = [Math.cos(w), Math.sin(w)]; I.press('dodge'); return true; }
  if (m && Math.hypot(m.x - h.x, m.y - h.y) < 42) { S.t = 3; S.i++; I.worldMove = [0, 0]; I.aimAt = [m.x, m.y]; I.press('dodge'); return true; }
  return false;
} });
/** what his copy says beside a press of his basic attack, and the host beside a cast: how it goes (STB_how), a foe by its number; undefined for the one it always was. And the same heard: h.NET_how for its cast here
 *  (by: whose word it is, 'client': only what he could have: the one who struck him a moment ago, a run he said he was in) */
const STB_says = w => (w && w.length ? w.map(v => (v && typeof v === 'object' ? NET.idOf(v) : v)) : undefined);
function STB_hears(h, w, by) {
  if (!Array.isArray(w) || !['open', 'run', 'step', 'on', 'off'].includes(w[0])) return []; const q = w.slice(0, 3); if (!q.slice(1).every(v => v === null || Number.isFinite(v))) return [];
  if (q[0] === 'open') { q[1] = NET.get('foe', q[1]); q.length = 2; if (!q[1] || !q[1].alive || (by === 'client' && !(h.STB_opened && h.STB_opened[0] === q[1] && game.time - h.STB_opened[1] < TUNE.openTime + 1))) return []; }
  if (q[0] === 'run' && by === 'client' && !(h.STB_go && game.time - h.STB_go.at < .6)) return []; return q;
}
// what his own copy began, by names of their own (98-net.js, NET_DID: the host's hero of him does the same from where he stood), and what the others see of it
netFile({ makers: { STB_shows: [() => STB_shows, f => { STB_shows = f; }] }, did: { stb_rise: { go: h => STB_rise(h) }, stb_dive: { go: (h, g) => Number.isFinite(g[0]) && Number.isFinite(g[1]) && STB_dive(h, g[0], g[1]) }, stb_cut: { go: h => STB_cuts(h) } } });
/* for tests and tools: window.__ed.step */
const STB_tools = { rows: STB_ROWS, dodge: STB_dodge, opens: STB_opens, lunge: (h, m) => STB_lunge(h, STB_ctx(h), m), dash: h => STB_dash(h, STB_ctx(h)), lies: STB_lies, dives: STB_mayDive, diveAt: STB_diveAt, fast: STB_fast, on: STB_on, says: STB_says, hears: STB_hears };
