/* =============================================================================
 * THE WAY DOWN, AND IN: the leap into the waystone, the fall into the next depth and how each theme lands him, the step through a town
 * portal, and the line of light whoever is gone and there again goes by (docs/HANDOFF-HANDS.md, B5; DESIGN.md, The way down)
 *
 * 1. THE LEAP. DWN_ring opens the stone's ring while he stands on it (the crystal over it lifts out of his way, light comes up the shaft); .7 s of it
 *   (90-scenes.js), or a press of the use key, and he goes: DWN_allIn(heroes, { x, y }, then). He steps back to the rim, gathers, leaps up, turns over and goes in
 *   blade first, his cape after him (DWN_leap: DWN_K.leap seconds). Of a party one goes after another in the same time. then() is called once, as the last is in.
 *   Whatever else ends so uses the same leap: a clip's waystone, a moment won by it (SCN_ascend: 91-attract.js). One whom nothing takes away afterwards (a round that
 *   is over goes no deeper) is gone for good while L.leaving says so, and falls back out of the light a second later where it does not: nobody is left invisible.
 *   What he has done down there is said at the foot of the picture while he leaps (L.cleared, 90-scenes.js); the notices, which stand where he turns over, step aside and wait (60-ui-core.js NT_clear). In the dive no
 *   floor holds a body up (22-char-dan.js), and once he is gone nothing of him is drawn, his outline through a wall and his name neither (DWN_gone).
 * 2. THE FALL goes on where the leap ended: one somersault over the two depths. dropIn(h, from, { way: true }) (90-scenes.js) plays it: DWN_drop. It is as long as the
 *   fall and the crouch it replaces, to the step, whatever the theme (tools/hands/descent.mjs holds each of them to that): it is met thirty times an evening.
 *   A PRESS SHORTENS IT (any skill, a roll, the use key, the portal's): in the leap he is in at once, in the fall he comes down faster, and the skill or the roll goes off as he lands: once K.seen seconds of the landing
 *   have been seen at their own pace. The stick ends it at K.hold of it. Neither has him while he is off the floor (up on a gear, a slab) or turned over, and cut short he goes on from where he is, as fast as he slid.
 *   The camera looks a little ahead of him (D.eye; camUp, 90-scenes.js, which every camera asks) and goes as much faster as a press makes him (DWN_quick), or he would land under the foot of the picture.
 * 3. A LANDING is def('landings', <the theme's id>, { ... }); a theme without one lands him as the crypt does. All may be left out but the three poses:
 *     touch (.58)      how far through the whole his feet are down, 0 to 1
 *     way(D)           once, as he begins to fall: the way he comes. D is the drop (below); D.a: the way he faces, D.run: how far from his place he comes down (DWN_clear: what the floor has room for)
 *     at(D, u, x, k)   each step: where he is then, { x, y, z }, any of them (u: 0 to 1 through the whole; x: through the fall; k: through the landing). Left out: he falls straight down on
 *                      his place. At u 1 he is on his place whatever it says. The camera asks it for a moment to come, so it changes nothing; and where it has him on the floor (z 1 or less) he may be left to his player
 *     step(D, dt, u, x, k)   each step, for what flies about (particles, a sound on its way), to the landing's end, though he may have gone on before it (D.over): say where by D.x, D.y, not by where he is
 *     touches(D)       as his feet are down: its sounds, dust, shake
 *     draw(r, q)       what stands there with him, falls round him and is left of it: one picture for the fall (q.k 0, q.x01: 0 to 1), the landing (q.k: 0 to 1; q.t: the seconds since he
 *                      touched) and after (q.fade: 0 to 1 through stays, 1 second without it), whether he has gone on or not. q: x, y (his place), a, run (D.run), land (the landing's seconds), R(i): numbers of its
 *                      own, 0 to 1, the same in every frame. It draws from q alone, so that another player's screen has it too
 *     shaft            a colour of its own for the light he falls in, or null: none;  hush: true: not a sound all the way down, the depth's song and its sting neither: the song begins as he touches (DWN_song)
 *     wanderer, codex, dan   the pose along the landing: keys [[k, pose, ease], ...], or (k, t, s, rig) => a pose. The Wanderer's are DWN_person's numbers, the others' a row's (18-characters.js)
 *     fall: { wanderer, codex, dan }   the same along the fall, where he does not come down head first and turn over; turn: x => radians, how far over he is then (the Wanderer's)
 *     turns: k => radians the way he faces is off D.a (he goes round, or what carries him turns);  rolls: k => 0 to 1, the roll he comes in with
 *   D: { h, x, y (his place), a, from (his height as he begins), t, u, S (the landing), hurry, ... } and whatever a landing keeps on it.
 *   Its set pieces are pictures: nothing here is a thing of the level, stops anybody or draws from the level's numbers.
 * 4. A PORTAL: DWN_through(h, portal, then): he steps in sideways to the eye, a hand first, then the shoulder; DWN_partyOut(portal, shut) the same out of it, one after another, blinking (the stick ends that at
 *   once); shut: it draws in behind them. It opens round them, from the floor to over their heads (DWN_oval). The key he went in with is often still down as he comes out: he comes out on the side it takes him to, and it
 *   does not take him again until he has left it (DWN_taker, h.DWN_shy). While the town welcomes him it takes him only once he has stopped in it: the stone and the merchants may lie on its other side.
 * 5. THE LINE: whoever goes and is there again (Blink, the Echo, a boss that teleports, a rival back in versus) is drawn into a line of light and out of it: thin, 0 (himself) to 1 (gone), a word of a
 *   hero's rig state, and for a monster what fade leaves of it while it blinks (DWN_thinOf). DWN_appear(h) is a hero's arrival by it.
 *
 * What a body wears of all this are five moves (def('moves', ...): leap_in, fall_in, landing, through, emerges), so ghosts, another player's screen, the gallery and the character test have
 * them. On those screens the ring's rim and the portal's edge hide what is past them there too (DWN_look: his own drawing's, 98-hub.js's).
 * With ?moves=off he cheers on the stone and drops in as before (90-scenes.js dropIn0). MOV.applied stays as it is: the way in is no move of a fight, and a test that compares a run with
 * the moves on and off begins once he is down (tools/ed-moves-test.mjs, inert).
 * Private names start with DWN_. Its words are lines (58-way-down.lines.json: two entries of the gallery's POSES reel); its tests are tools/hands/descent, descent-seen, descent-wire, portal, vanish and newgame.
 * ============================================================================= */
REG.landings = {};
/** leap: the leap's seconds, for one or a whole party; gap: how much later the next of a party goes, at the most; rim: how far from the ring's middle he leaps from; hole: the ring's
 *  own half width; up: how high his middle comes over the floor; high: how much further than its height the fall begins, for it goes on at the speed he went in with; rest: the crouch the
 *  drop-in ended with (the landing's share is taken from both); hold: how much of a landing is seen before the stick ends it; press: how much faster a press makes it; seen: the seconds of a
 *  landing that keep their own pace all the same, so that what he comes down in is seen before the skill goes off; lead: how many seconds ahead of him the camera looks at the end of a fall; share: how much of
 *  its lift one of a party who does not hurry leaves the view, while a friend does; back: how long after he went in nothing may come of it; burst: how long the ring a boss's fall wakes stands open by itself;
 *  step, out: a portal's step in or out, and the blinking after; stays: how long he has stood in the town's when it takes him in the middle of his welcome; line: a rival's way back by the line of light; town: the leap from the town's stone */
const DWN_K = { leap: .7, gap: .13, rim: 13, hole: 11.5, up: 34, high: 1.3, rest: .335, hold: .55, press: 2.4, seen: .13, lead: .1, share: .5, back: 1.1, burst: 1.3, step: .26, out: .4, stays: .4, line: .62, town: .52 };
const DWN_LIGHT = '#6fd6cc', DWN_WHITE = '#e4fffa';
const DWN_on = () => !MOV.off, DWN_all = () => PTY.all || ED.heroes;   // (DWN_all: a client's step has its own hero alone in the world: 98-net.js netClient)

/* ---------- a person's body, posed by numbers ----------
 * The Wanderer's: DWN_person(J, rig, P) puts the joints of an E.Humanoid of any build where a row of numbers says. P: h where his hips are [ahead, right, up], by their height as he stands;
 * t his trunk [leant ahead, to his right, its shoulders turned to his right, the left one ahead], radians; n his head over his shoulders [ahead, to his right], radians; R, L a hand from its shoulder [ahead of the chest, out to its side, up the
 * back], by the arm's length; r, l a foot [ahead, out to its side, up] from where he stands, by the leg's; b the way his blade points; k the way his knees go (ahead, and a little out). over: radians he is turned
 * over, head first, about his middle: every joint with him, so his cape hangs, and in a fall streams, from where his shoulders really are */
const DWN_V = E.V3, DWN_cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const DWN_STAND = { h: [0, 0, .97], t: [.06, 0, 0], n: [.08, 0], R: [.1, .3, -.9], L: [.1, .3, -.9], r: [.08, .22, 0], l: [-.06, .22, 0], b: [.35, .45, -.8], k: [1, .25, .35] };
const DWN_mix = (A, B, w) => { const P = Object.assign({}, A); for (const k in B) P[k] = k in A && Array.isArray(B[k]) ? B[k].map((v, i) => lerp(A[k][i], v, w)) : w >= .5 ? B[k] : A[k]; return P; };
/** a pose at x of a row of keys [[x, pose, ease], ...]; what a key leaves out is as he stands */
function DWN_key(K, x) {
  if (typeof K === 'function') K = K(x); if (!Array.isArray(K)) return Object.assign({}, DWN_STAND, K);
  let i = 0; while (i < K.length - 1 && x > K[i + 1][0]) i++; const a = Object.assign({}, DWN_STAND, K[i][1]), N = K[i + 1]; if (!N || x <= K[i][0]) return a;
  return DWN_mix(a, Object.assign({}, DWN_STAND, N[1]), (N[2] || E.ease.inOut)((x - K[i][0]) / (N[0] - K[i][0])));
}
function DWN_person(J, rig, P, over = 0) {
  const V = DWN_V, o = rig.o, [a, s, w] = P.t, u = [Math.sin(a) * Math.cos(s), Math.sin(s), Math.cos(a) * Math.cos(s)], r0 = V.norm(V.sub([0, 1, 0], V.mul(u, u[1]))), r = V.sub(V.mul(r0, Math.cos(w)), V.mul(DWN_cross(r0, u), Math.sin(w))), f = DWN_cross(r, u);
  const at = (p, d, k) => V.add(p, V.mul(d, k)), H = V.mul(P.h, o.hipZ), hw = w * .35, hr = [-Math.sin(hw), Math.cos(hw), 0], S = at(H, u, o.torso), hd = [Math.sin(a * .55 + P.n[0]) * Math.cos(P.n[1]), Math.sin(P.n[1] + s * .6), Math.cos(a * .55 + P.n[0]) * Math.cos(P.n[1])];
  J.hipC = H; J.hipL = at(H, hr, -o.hipHalf); J.hipR = at(H, hr, o.hipHalf); J.shC = S; J.shL = at(S, r, -o.shoulderHalf); J.shR = at(S, r, o.shoulderHalf); J.head = at(S, hd, o.neck + o.headR); J.bladeDir = V.norm(P.b);
  const A = o.armUpper + o.armLower, G = o.legUpper + o.legLower, low = over ? -99 : .4;
  for (const [n, d] of [['L', -1], ['R', 1]]) {
    const q = P[n], by = v => [0, 1, 2].map(i => f[i] * v[0] + r[i] * v[1] * d + u[i] * v[2]), sh = J['sh' + n], g = V.add(sh, V.mul(by(q), A)); g[2] = Math.max(Math.min(low, sh[2]), g[2]);
    let e = E.ik3(sh, g, o.armUpper, o.armLower, by([-.4, 1, -.8])); if (e[0][2] < low) e = E.ik3(sh, g, o.armUpper, o.armLower, by([-.2, 1, 1])); [J['elbow' + n], J['hand' + n]] = e;
    const l = P[d < 0 ? 'l' : 'r'], foot = [l[0] * G, l[1] * G * d, over ? l[2] * G : Math.max(0, l[2] * G)], kn = P[d < 0 ? 'kl' : 'kr'] || P.k; [J['knee' + n], J['foot' + n]] = E.ik3(J['hip' + n], foot, o.legUpper, o.legLower, [kn[0], kn[1] * d, kn[2]]);
  }
  if (over) {
    const M = (o.hipZ + o.torso + o.neck + 2 * o.headR) / 2, c = Math.cos(over), n = Math.sin(over), m = [c, 0, n, 0, 1, 0, -n, 0, c], turn = (p, q) => [p[0] * c + (p[2] - q) * n, p[1], q - p[0] * n + (p[2] - q) * c];
    for (const k in J) if (J[k] && J[k].length === 3) J[k] = turn(J[k], k === 'bladeDir' ? 0 : M); rig.mocapTilt = { body: m, head: m };
  }
}

/* ---------- 1. the leap ---------- */
// how far over he is, how high and how far on his way at x of the leap (0 to 1)
const DWN_row = (K, x) => { let i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; const [a, p] = K[i], [b, q, e] = K[i + 1], u = clamp((x - a) / (b - a), 0, 1); return lerp(p, q, e ? e(u) : u); };
const DWN_OVER = [[0, 0], [.26, 0], [.38, .12], [.56, 1.35, E.ease.inQuad], [.74, 2.85, E.ease.outQuad], [1, Math.PI]];
const DWN_RISE = [[0, 0], [.26, 0], [.55, 1, E.ease.outQuad], [1, -1.15, E.ease.inQuad]];
const DWN_IN = [[0, 1], [.26, 1], [.72, 0, E.ease.inOut], [1, 0]];
const DWN_LEAP = {
  wanderer: [[0, DWN_STAND], [.18, { h: [-.12, 0, .56], t: [.72, 0, .2], n: [-.15, 0], R: [-.8, .3, -.3], L: [-.62, .4, -.42], r: [.14, .22, 0], l: [-.16, .2, 0], b: [-.8, .4, .25] }, E.ease.outQuad], [.25, { h: [-.12, 0, .53], t: [.76, 0, .22], n: [-.2, 0], R: [-.84, .28, -.26], L: [-.66, .4, -.38], r: [.14, .22, 0], l: [-.16, .2, 0], b: [-.8, .36, .3] }],
    [.4, { h: [.02, 0, 1.06], t: [.05, 0, 0], n: [-.3, 0], R: [.22, .16, .96], L: [.3, .22, .9], r: [-.16, .12, .02], l: [.2, .14, .34], b: [.1, .1, 1] }, E.ease.outQuad], [.56, { h: [-.02, 0, 1], t: [1.05, 0, 0], n: [.3, 0], R: [.2, .1, .97], L: [.26, .14, .94], r: [.02, .1, .02], l: [.06, .1, .04], b: [.75, .02, .65] }],
    [.76, { h: [0, 0, 1.06], t: [.02, 0, 0], n: [.1, 0], R: [.05, -.18, .99], L: [.08, -.2, .96], r: [-.03, .07, -.04], l: [.03, .07, -.04], b: [.02, 0, 1] }], [1, { h: [0, 0, 1.06], t: [0, 0, 0], n: [.1, 0], R: [.04, -.2, .99], L: [.06, -.22, .97], r: [-.02, .06, -.06], l: [.02, .06, -.06], b: [0, 0, 1] }]],
  codex: [[0, { quick: 3, z: 20, shut: 0, tilt: [0, 0], L: [5, 10, 20], R: [5, 10, 20], quill: [.5, .5, .6], palm: [.7, -.1, .4], gripL: 0, gripR: .6, nod: 0, wide: 0, leaves: [0, 2, 0] }], [.18, { quick: 3, z: 13, shut: .3, tilt: [.42, 0], L: [-5, 9, 13], R: [-7, 8, 17], quill: [-.7, .4, .2], palm: [-.4, .2, .3], gripL: .6, gripR: 1, nod: .35, wide: 0, leaves: [-2, 2, -1] }, E.ease.outQuad],
    [.26, { quick: 3, z: 12.4, shut: .35, tilt: [.46, 0], L: [-5, 9, 12.5], R: [-7.5, 8, 17.5], quill: [-.75, .35, .25], palm: [-.4, .2, .3], gripL: .6, gripR: 1, nod: .3, wide: 0, leaves: [-2, 2, -1] }], [.42, { quick: 4, z: 20, shut: .94, tilt: [0, 0], L: [2, 5, 13], R: [1.5, 1.4, 37], quill: [.05, .02, 1], palm: [0, .2, -.9], gripL: .7, gripR: 1, nod: -.2, wide: 0, leaves: [-4, 5, 0] }],
    [1, { quick: 4, z: 20, shut: 1, tilt: [0, 0], L: [1.5, 4.4, 12], R: [1, .8, 38.5], quill: [0, 0, 1], palm: [0, .2, -.9], gripL: .8, gripR: 1, nod: 0, wide: 0, leaves: [-5, 7, 1] }]],
  dan: [[0, { z: 13, at: [0, 0], tilt: [.5, 0], arms: [4, 4.5, -6, -40, 30], footL: [0, 5, 0], footR: [0, 5, 0], heel: 33, nod: 0, jaw: 0, tail: [0, 0, 0] }], [.18, { z: 7, at: [-2, 0], tilt: [1.02, 0], arms: [-3.5, 6, -1, -10, 150], footL: [1, 5.4, 0], footR: [-1, 5.4, 0], heel: 50, nod: -.55, jaw: .35, tail: [3, 0, .2] }, E.ease.outQuad],
    [.26, { z: 6.4, at: [-2.4, 0], tilt: [1.06, 0], arms: [-4, 6, -.5, -8, 152], footL: [1, 5.4, 0], footR: [-1, 5.4, 0], heel: 52, nod: -.6, jaw: .4, tail: [4, 0, .3] }], [.42, { z: 13, at: [0, 0], tilt: [.12, 0], arms: [5, 2.4, 9.4, 62, 6], footL: [-3, 3.8, -2], footR: [-1, 3.8, -4], heel: 80, nod: -.3, jaw: .9, tail: [-4, 0, .3] }],
    [1, { z: 13, at: [0, 0], tilt: [.04, 0], arms: [3.4, .6, 10.4, 84, 2], footL: [-2.4, 2.8, -5], footR: [-1.6, 2.8, -6], heel: 88, nod: -.1, jaw: .5, tail: [-6, 0, .2] }]]
};
/** does the autopilot play him (a scripted hand is a player's: h.bot.manual) */
const DWN_auto = h => !!h.bot && !h.bot.manual;
/** A grab can plant him inside a ring for longer than the whole wait. Start counting when
 * he can walk again. A foe he can walk with, a rescue, a pilot and the old game keep their rules. */
function DWN_gripped(h) {
  const a = h.act;
  return !!a && DWN_on() && EXE_hand(h) && (a.name === 'execute' || !!(a.placed && a.name?.startsWith('THR_' /* not words */)));
}
/** The host tells guests who has yet to join the others by the same test that takes them down. */
function DWN_onStone(h, L0) {
  return Math.hypot(L0.exit.x - h.x, L0.exit.y - h.y) < 12 && !HLD_in(h) && !DWN_gripped(h) && !OPN_fights(h, L0);
}
/** has his player asked for less of it: a skill or a roll pressed since from (it waits, and goes off as he is free), or the use key */
function DWN_pressed(h, from) { const K = !DWN_auto(h) && heroInput(h); return !!K && ((h.slotQ && h.slotQ.at >= from) || (h.dodgeQ > 0 && h.dodgeQT >= from) || K.pressed('interact') || K.pressed('confirm')); }
/** hero h leaps into the ring at `at`. o: wait (s: he gathers so long first, the ones before him go), secs, seat and of (his place round the rim, in a party), done() as he is in */
function DWN_leap(h, at, o = {}) {
  const K = DWN_K, secs = o.secs || K.leap, dx = at.x - h.x, dy = at.y - h.y, d = Math.hypot(dx, dy), a = o.of > 1 ? (o.seat + .5) / o.of * TAU : d > 2.5 ? Math.atan2(dy, dx) : h.facing;
  const c = Math.cos(a), n = Math.sin(a), x0 = h.x, y0 = h.y, t0 = game.time, L0 = ED.L; let t = -(o.wait || 0), said = 0, fast = false, gone = 0;
  h.vx = h.vy = 0; h.dodgeT = 0;
  return startAction(h, { name: 'leapin', placed: true, cancel: false, interrupt: false, noDown: true, quiet: true, moveK: 0, face: a, z: 0, rig: { leapIn: .001 }, update(dt) {
    this.t += dt; h.vx = h.vy = 0; h.traction = 0; h.drift = null; h.inv = Math.max(h.inv, .2); if (!fast && DWN_pressed(h, t0)) { fast = true; t = Math.max(t, 0); }
    t += dt * (fast ? K.press : 1); const x = clamp(t / secs, 0, 1), s = DWN_row(DWN_IN, x) * K.rim, q = E.ease.outQuad(clamp(this.t / .12, 0, 1)), z = DWN_row(DWN_RISE, x);
    h.x = lerp(x0, at.x - c * s, x > .26 ? 1 : q); h.y = lerp(y0, at.y - n * s, x > .26 ? 1 : q); this.z = z * K.up;
    if (x < 1) this.rig = { leapIn: Math.max(x, .001), expr: x > .26 && x < .6 ? 'shout' : null, air: x > .3 };
    if (x > .26 && said < 1) { said = 1; h.rig.kick(4); P.dust(h.x, h.y, 0, 6, { speed: 34 }); sfxAt('whoosh', h, { vol: .6, pitch: 1.15 }); }
    if (x > .9 && said < 2) { said = 2; at.flare = 1; P.ring(at.x, at.y, 3, 26, '#bff6ff', .35); sfxAt('warp', h, { vol: .5, pitch: 1.3 }); for (let i = 0; i < 9; i++) P.add({ kind: 'ember', x: at.x + (Math.random() - .5) * 14, y: at.y + (Math.random() - .5) * 14, z: 2, vz: 70 + Math.random() * 90, drag: 1.4, max: .7, color: Math.random() < .5 ? DWN_WHITE : DWN_LIGHT }); }
    if (x < 1) return true;
    if (!gone) { this.rig = { leapIn: 1 }; h.x = at.x; h.y = at.y; this.z = 0; if (o.done) o.done(); }
    gone += dt; if (ED.L !== L0 || L0.leaving || gone < K.back) return true;   // (gone: the next depth takes him, or a round or a clip that is over keeps him)
    dropIn(h, 120, { way: true }); return true;   // (and where nothing does he is back: out of the light he went into)
  }, end() { h.z = this.z = 0; } });
}
/** the heroes `on` the stone at `at` go in, one after another, and then() once, as the last is in: no later than secs after the first began. at: the ring, L.exit */
function DWN_allIn(on, at, then, secs = DWN_K.leap) {
  const n = on.length, K = DWN_K, L0 = ED.L; let left = n, went = false; const go = () => { if (went || ED.L !== L0) return; went = true; then(); };
  if (!DWN_on() || !at) { for (const h of on) startAction(h, { name: 'ascend', cancel: false, moveK: 0, rig: { pose: 'cheer' }, update(dt) { this.t += dt; P.glints(h.x, h.y, 10 + this.t * 30, 1, '#bff6ff', 14); return this.t < .8; } }); game.after(.7, go); return; }
  const gap = n > 1 ? Math.min(K.gap, secs * .5 / (n - 1)) : 0;
  on.forEach((h, k) => DWN_leap(h, at, { wait: gap * k, secs: secs - gap * (n - 1), seat: k, of: n, done: () => { if (--left <= 0) go(); } })); game.after(secs, go);
}

/* ---------- the ring, open ---------- */
/** each step (DWN_ring): how far the stone's ring is open (e.way: half where some of a party are still to come), the flash as somebody goes in (e.flare), the crystal over it drawn in as he leaps
 *  (e.sink), and how long the ring a boss's fall has woken still stands open by itself (e.burst). Every copy of a shared world works it out for itself */
BUS.on('step', ({ dt, L: L0 }) => { if (!L0 || !DWN_on()) return; if (L0.exit) DWN_ring(L0, L0.exit, dt); if (L0.DWN_way) DWN_ring(L0, L0.DWN_way, dt); }, 'global');
function DWN_ring(L0, e, dt) {
  const S = DWN_all().filter(h => h.alive && !h.dead), on = e.open ? S.filter(h => Math.hypot(e.x - h.x, e.y - h.y) < 12 || (h.act && h.act.name === 'leapin')).length : 0;
  if (e.open && e.wokeShut && !(ED.round && ED.round.done)) { e.burst = DWN_K.burst; DWN_burst(e); } e.wokeShut = !e.open; e.burst = Math.max(0, (e.burst || 0) - dt);
  e.way = approach(e.way || 0, (L0.leaving && on) || e === L0.DWN_way ? 1 : e.burst > 0 ? 1 : on ? (on >= S.length ? 1 : .45) : 0, dt * (e.burst > 0 || e === L0.DWN_way ? 7 : on ? 3.2 : 1.6)); if (e.burst > DWN_K.burst - .5) e.flare = 1.5;
  e.flare = Math.max(0, (e.flare || 0) - dt * 2.6); e.sink = approach(e.sink || 0, S.some(h => h.act && h.act.name === 'leapin' && h.rigState && h.rigState.leapIn > .2) ? .94 : 0, dt * 6);
  if (on && !e.wasOn) sfxAt('hnd_stone_grind', e, { vol: .5, pitch: 1.25 }); e.wasOn = !!on;
  if (e.way > .05 && Math.random() < dt * 34 * e.way) { const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * DWN_K.hole * e.way; P.add({ kind: 'ember', x: e.x + Math.cos(a) * d, y: e.y + Math.sin(a) * d, z: 0, vz: 40 + Math.random() * 60, drag: .8, max: .9, color: Math.random() < .4 ? DWN_WHITE : DWN_LIGHT }); }
}
/** from the town's stone down to a depth, h having chosen it (60-ui-core.js, its panel): the ring opens in the paving beside him and he leaps in as at any waystone, a little quicker; whoever of his party stands near goes
 *  in with him. With no open floor for it, the plain way */
function DWN_from(depth, h) {
  const L0 = ED.L, W = L0 && L0.waystone, K = DWN_K; if (!DWN_on() || ED.mode !== 'town' || !h || !h.alive || h.dead || !W || L0.DWN_way || standing().some(q => q.act && q.act.pt)) { descend(depth); return; }
  let best = null, bd = 9; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, x = h.x + Math.cos(a) * K.rim, y = h.y + Math.sin(a) * K.rim, d = Math.abs(E.angDiff(h.facing, a)); if (d < bd && Math.hypot(x - W.x, y - W.y) > 27 && [0, 1, 2, 3, 4, 5, 6, 7].every(j => botWalkable(L0, x + Math.cos(j * .785) * 11, y + Math.sin(j * .785) * 11)) && !MOV_solidAt(L0, x, y, 9)) { bd = d; best = { x, y, open: true, way: .2 }; } }
  if (!best) { descend(depth); return; } L0.DWN_way = best; sfx('portal'); DWN_allIn(standing().filter(q => q === h || Math.hypot(q.x - best.x, q.y - best.y) < 34), best, () => descend(depth), K.town);
}
/** a boss has fallen and its ring breaks open: the floor heaves, slabs of it fly, and the light stands up out of it as high as the picture before it settles */
function DWN_burst(e) {
  shake(6); sfxAt('hnd_pillar_go', e, { vol: .8, pitch: .8 }); sfxAt('hnd_stone_grind', e, { vol: .9, pitch: .8 }); sfxAt('warp', e, { vol: .5, pitch: .7 }); P.ring(e.x, e.y, 6, 70, '#bff6ff', .6); P.ring(e.x, e.y, 3, 40, '#6fd6cc', .45);
  for (let i = 0; i < 26; i++) { const a = i / 26 * TAU + Math.random() * .2, v = 50 + Math.random() * 90; P.add({ kind: 'bit', x: e.x + Math.cos(a) * 11, y: e.y + Math.sin(a) * 11, z: 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 90 + Math.random() * 130, g: 420, bounce: .35, max: .9 + Math.random() * .5, size: 1 + Math.round(Math.random() * 1.6), color: ['#8a8298', '#5a5468', '#a8f0e8'][i % 3] }); }
  DWN_dust(e.x, e.y, 14, 120, { size: 2, max: .6 });
}
/** a color as dark as a share of it lies on what is behind (added): each made once */
const DWN_dims = new Map(), DWN_dim = (c, a) => { const n = Math.round(clamp(a, 0, 1) * 255), k = c + n; let v = DWN_dims.get(k); if (!v) { if (DWN_dims.size > 4000) DWN_dims.clear(); DWN_dims.set(k, v = E.mix('#000000', c, n / 255)); } return v; };
/** a column of light that stands on the floor at (x, y) of the screen: half its half width, its foot as round as the ground lies, up to yt; al: how strong; fades: thinner as it climbs. Soft at its sides, widths one
 *  in another, laid on whole in colours near black: what is thin enough is lost where a layer's share is rounded */
function DWN_column(g, view, x, y, yt, half, al, color, fades) {
  const n = fades ? 14 : 1, sp = Math.hypot(view.bx, view.by) / Math.hypot(view.ax, view.ay); px.glow(g, 1);
  px.blend(g, 1, 'add', () => { for (const [q, c, v] of [[1, color, .45], [.84, color, .6], [.66, color, .8], [.46, color, 1], [.24, DWN_WHITE, 1]]) {
    const w = Math.max(.5, half * q), at = j => Math.round(lerp(y, yt, j / n)); for (let j = 0; j < n; j++) {
      const u = fades ? 1 - (j + .5) / n : 1, col = DWN_dim(c, al * v * u * Math.sqrt(u)); if (j) { px.rect(g, Math.round(x - w), at(j + 1), Math.max(1, Math.round(2 * w)), at(j) - at(j + 1), col); continue; }
      const P0 = [[x - w, at(1)], [x + w, at(1)]]; for (let i = 0; i <= 9; i++) P0.push([x + Math.cos(i / 9 * Math.PI) * w, y + Math.sin(i / 9 * Math.PI) * w * sp]); px.poly(g, P0, col);
    }
  } });
}
/** the shaft under an open ring and the light that comes up it (e: L.exit, k: how far it is open, 0 to 1). The hole's far wall shows in every view; the light stands behind him and, fainter, before him */
function DWN_shaft(r, e, k) {
  const R = DWN_K.hole * k, t = game.time, f = e.flare || 0, i = r.view.inv; if (R < 1 || !i) return;
  r.decal(g => {
    px.poly(g, r.groundPts(e.x, e.y, R + 1.6, 26), '#123c42'); px.poly(g, r.groundPts(e.x, e.y, R, 26), '#0a2a34');
    const [cx, cy] = r.w(e.x, e.y, 0), inside = (x, y) => { const X = x - cx, Y = y - cy; return Math.hypot(i[0] * X + i[1] * Y, i[2] * X + i[3] * Y) < R - .6; };
    for (let j = 1; j <= 5; j++) {   // (rings of light on the shaft's wall, each deeper; only what the near rim leaves of them)
      const u = ((j / 5 + t * .9) % 1), z = -34 * (1 - u), P0 = r.groundPts(e.x, e.y, R - .5, 64, z), c = u > .7 ? '#bff6ef' : u > .35 ? '#5fc8c0' : '#2c7f84'; px.blend(g, .35 + .6 * u, 'add', () => { for (const p of P0) if (inside(p[0], p[1])) px.dot(g, p[0], p[1], c); });
    }
    const w = Math.min(1, .5 + .5 * f + .12 * Math.sin(t * 7)); for (const [q, c, al] of [[.82, '#1f8a8a', .22], [.58, '#3fb8b2', .26], [.32, '#c8fff6', .34]]) px.blend(g, al * w, 'add', () => px.poly(g, r.groundPts(e.x, e.y, R * q, 20), c));
    r.groundRing(e.x, e.y, R + .4, '#dcfffa', .9);
  }, { emissive: .9 });
  const beam = al => g => { const [x, y] = r.w(e.x, e.y, 0), [, yt] = r.w(e.x, e.y, (64 + 60 * f) * k); DWN_column(g, r.view, x, y, yt, R * r.view.scale * .96, al * (1 + 1.5 * f), DWN_LIGHT, true); };
  r.queue(e.x, e.y, 0, beam(.05 * k), { emissive: true, bias: -9 }); r.queue(e.x, e.y, 0, beam(.012 * k), { emissive: true, bias: 9 });
  L.add(e.x, e.y, 4, 70 + 60 * f, (.5 + .9 * f) * k, { color: DWN_LIGHT });
}

/* ---------- 2. the fall, and the landings ---------- */
// the fall's own way, shared by all who do not say otherwise: still head first as he went in, a tuck, and out of it with his feet under him
const DWN_TURN = [[0, Math.PI], [.3, 3.3], [.56, 5.1, E.ease.inOut], [.78, TAU, E.ease.outQuad], [1, TAU]];
const DWN_DIVE = DWN_LEAP.wanderer[DWN_LEAP.wanderer.length - 1][1];
const DWN_FALL = {
  wanderer: [[0, DWN_DIVE], [.26, DWN_DIVE], [.54, { h: [-.05, 0, .92], t: [1.05, 0, 0], n: [.5, 0], R: [.62, .1, -.42], L: [.6, .1, -.42], r: [.34, .16, .5], l: [.3, .16, .46], b: [.4, .85, .2] }], [.78, { h: [0, 0, 1], t: [.02, 0, .3], n: [.4, 0], R: [-.25, .45, .86], L: [.55, .5, .1], r: [.3, .2, .34], l: [-.16, .18, .1], b: [-.5, .3, .8] }], [1, { h: [0, 0, .98], t: [.2, 0, .5], n: [.45, 0], R: [-.45, .5, .74], L: [.7, .3, -.3], r: [.26, .22, .16], l: [-.2, .2, .02], b: [-.7, .35, .6] }]],
  codex: x => { const k = clamp((x - .5) / .3, 0, 1), u = x < .26 ? 0 : clamp((x - .26) / .5, 0, 1); return { quick: 4, over: x > .76 ? 0 : Math.PI + Math.PI * E.ease.inOut(u), z: 20, shut: 1 - 1.15 * E.ease.inOut(k), wide: .9 * k, tilt: [0, 0], L: [1.5 + 2 * k, 4.4 + 10 * k, 12 + 16 * k], R: [1 + 2 * k, .8 + 13 * k, 38.5 - 12 * k], quill: [.1 * k, .7 * k, 1 - .3 * k], palm: [0, -.6 * k, .7 * k], gripL: .8 - .8 * k, gripR: 1, nod: .3 * k, leaves: [-5 + 9 * k, 7, 3 * k] }; },
  dan: x => { const k = clamp((x - .5) / .3, 0, 1), u = x < .26 ? 0 : clamp((x - .26) / .5, 0, 1), e = E.ease.inOut(k); return { over: x > .76 ? 0 : Math.PI + Math.PI * E.ease.inOut(u), z: 13, at: [0, 0], tilt: [.04 + .3 * e, 0], arms: [3.4 - e, .6 + 8.4 * e, 10.4 - 5 * e, 84 - 50 * e, 2 + 70 * e], footL: [-2.4 + 4 * e, 2.8 + 2.2 * e, -5 + 4 * e], footR: [-1.6 + 1 * e, 2.8 + 2.4 * e, -6 + 5 * e], heel: 88 - 50 * e, nod: .3 * e, jaw: .5 + .4 * e, tail: [-6 + 13 * e, 0, .4] }; }
};
/** the drop's seconds from a height: what the fall and the crouch it stands for took (90-scenes.js dropIn0) */
const DWN_secs = from => Math.sqrt(2 * from / 520) + DWN_K.rest;
const DWN_landing = L0 => REG.landings[(L0 && L0.theme && L0.theme.id) || 'crypt'] || REG.landings.crypt;
/** the song of depth L0 as he comes into it (fall: by the way down): at once, or, where its landing is hushed, as he touches: until then nothing is heard, whatever was playing above */
function DWN_song(L0, fall = false) { if (fall && DWN_on() && DWN_landing(L0).hush) { L0.DWN_hush = true; A.music(null); game.after(2, () => { if (ED.L === L0 && L0.DWN_hush) DWN_song(L0); }); } else { L0.DWN_hush = false; playSong(L0.theme.music || 'deep'); } }
/** the words that say where he comes down, for whoever draws him: which landing, his place, the way he faces there, and how far he slides or runs to it (so another player's screen stands the same set piece there) */
const DWN_place = D => ({ landAs: D.S.id, dropX: D.x, dropY: D.y, dropA: D.a, dropR: D.run || 0 });
/** where the drop D is t seconds in: u, x and k as a landing's at() has them, q: what that says, z: how high he is */
function DWN_where(D, t) { const S = D.S, u = Math.min(1, t / D.T), x = Math.min(1, u / D.ut), k = clamp((u - D.ut) / (1 - D.ut), 0, 1), q = u < 1 && S.at ? S.at(D, u, x, k) : null; return { u, x, k, q, z: q && q.z !== undefined ? q.z : k > 0 ? 0 : D.from * DWN_K.high * (1 - .4 * x - .6 * x * x) }; }
/** hero h comes down into a depth from `from` units up as its theme lands him, on the spot he stands on. o.as: another theme's landing */
function DWN_drop(h, from = 150, o = {}) {
  const L0 = ED.L, S = o.as ? REG.landings[o.as] || REG.landings.crypt : DWN_landing(L0), T = DWN_secs(from), t0 = game.time, D = { h, S, x: h.x, y: h.y, hx: h.x, hy: h.y, a: h.facing, from, T, ut: S.touch === undefined ? .58 : S.touch, t: 0, u: 0, hurry: false, touched: false, L: L0, own: true }, ut = D.ut, seen = Math.min(DWN_K.hold, DWN_K.seen / (T * (1 - ut)));
  if (S.way) S.way(D); h.facing = h.aim = D.a; h.inv = 1.4; if (!S.hush) sfxAt('whoosh', h, { vol: .35, pitch: .7 });
  const act = startAction(h, { name: 'dropin', drop: D, cancel: false, interrupt: false, moveK: 0, face: D.a, z: from * DWN_K.high, rig: Object.assign({ fallIn: .001, air: true }, DWN_place(D)), update(dt) {
    this.t += dt; h.vx = h.vy = 0; h.traction = 0; h.drift = null; h.inv = Math.max(h.inv, .2); if (!D.hurry && DWN_pressed(h, t0)) D.hurry = true;
    D.x += h.x - D.hx; D.y += h.y - D.hy;   // (whoever moves him meanwhile, a correction of a shared world, a test, moves his place)
    const K = DWN_K, went = dt * (D.hurry && (D.u < ut || D.u > ut + seen * (1 - ut)) ? K.press : 1), px0 = h.x, py0 = h.y;   // (a press: faster, but for what of the landing has to be seen)
    D.t += went; const { u, x, k, q, z } = DWN_where(D, D.t); D.u = u; D.eye = DWN_where(D, D.t + K.lead * x * x).z; this.z = z;
    h.x = q && q.x !== undefined ? q.x : D.x; h.y = q && q.y !== undefined ? q.y : D.y; D.hx = h.x; D.hy = h.y; if (k > 0 && went > 0) { D.vx = (h.x - px0) / went; D.vy = (h.y - py0) / went; }
    if (S.step) S.step(D, dt, u, x, k); D.k = k;
    if (k > 0 && !D.touched) { D.touched = true; if (S.touches) S.touches(D); if (S.draw) DWN_left(D); if (L0.DWN_hush) DWN_song(L0); }
    this.rig = Object.assign(DWN_place(D), k > 0 ? { landIn: Math.max(k, .001) } : { fallIn: Math.max(x, .001), air: true }, S.rolls && k > 0 && S.rolls(k) && !characterOf(h).ownLayers ? { landIn: undefined, dropK: k, flip: S.rolls(k), crouch: true } : null);   // (dropK: the landing goes on under the roll, for whoever draws it)
    if (S.turns) this.face = D.a + S.turns(k);
    if ((k >= K.hold && !DWN_auto(h) || D.hurry && k > seen) && this.z <= 1 && !(S.rolls && S.rolls(k))) this.free = this.cancel = true;   // (seen, and his feet on the floor: the stick, a skill or a roll has him now. The autopilot stays for the whole of it, as it did)
    if (D.home && this.free) { openTownPortal(h); return true; }   // (his portal home, asked for on the way)
    return u < 1;
  }, end() {   // (cut short he goes on from where he is, as fast as he slid; only what throws him off his feet up on a gear or a slab puts him down on his place)
    const up = this.z > 1; h.z = this.z = 0; if (!D.touched || ED.L !== L0) return; if (D.u < 1 && !up) { h.vx = D.vx; h.vy = D.vy; } else { h.x = D.x; h.y = D.y; }
  } });
  if (h.rig.snap) h.rig.snap({ x: h.x, y: h.y, z: act.z, facing: D.a, air: true, fallIn: .001, landAs: S.id });   // (as if he had been falling so all along: his cape too)
  return act;
}
/** the camera keeps pace with a fall that a press has made faster. It follows him by its own lag (TUNE.camSmooth), so one who comes down faster drops out of the foot of the picture before it is there, and nobody sees him land:
 *  while he hurries it catches up as much sooner as he falls faster, and for a moment longer, until he stands in the middle again. Every camera goes by game.cam.smooth: one hero's, a party's, a split's */
let DWN_quick = 0;
BUS.on('step', ({ dt }) => {
  if ((ED.net ? ED.heroes.slice(0, 1) : ED.heroes).some(h => h.act && h.act.drop && h.act.drop.hurry)) DWN_quick = .2; else if (DWN_quick > 0) DWN_quick -= dt; else return;
  game.cam.smooth = TUNE.camSmooth / (DWN_quick > 0 ? DWN_K.press : 1);
}, 'global');
game.hook('enter', () => { if (DWN_quick > 0) { DWN_quick = 0; game.cam.smooth = TUNE.camSmooth; } });
const DWN_over = x => { const a = DWN_row(DWN_TURN, x); return a > TAU - .01 ? 0 : a; };
/** a landing's set piece from his touching down on, until it has faded (S.stays): L.DWN_left, pictures alone. It goes by his clock while he is in it (D.k: a press makes both faster), and on by itself, its last stones
 *  and its sounds too, where he has gone on before it was over. One picture (S.draw) for the fall, the landing and after; what it is drawn from: */
const DWN_seed = (x, y) => { const s = (Math.floor(x) * 31 + Math.floor(y) * 17) % 9973; return i => E.hash2(i, s); };
function DWN_left(D) { const l = D.L.DWN_left || (D.L.DWN_left = []); l.push({ S: D.S, D, x: D.x, y: D.y, a: D.a, run: D.run, land: D.T * (1 - D.ut), t: 0, R: DWN_seed(D.x, D.y) }); if (l.length > 8) l.shift(); }
/** another player's hero on this screen: his landing's dust, sounds and set piece, from what his body is told (his action there is a name alone: 98-net.js) */
BUS.on('step', ({ dt, L: L0 }) => { if (L0 && ED.net) for (const h of DWN_all()) {
  const s = h.rigState, a = h.act; if ((a && a.drop) || !s || !(s.fallIn > 0 || s.landIn > 0 || s.dropK > 0) || s.dropX === undefined) { h.DWN_d = null; continue; }
  const S = REG.landings[s.landAs] || REG.landings.crypt, T = DWN_secs(90), D = h.DWN_d || (h.DWN_d = { h, S, x: s.dropX, y: s.dropY, a: s.dropA || 0, run: s.dropR || 0, from: 90, T, ut: S.touch === undefined ? .58 : S.touch, touched: false, L: L0, own: false }), k = +s.landIn || +s.dropK || 0, x = k > 0 ? 1 : +s.fallIn || 0;
  if (S.step) S.step(D, dt, k > 0 ? D.ut + (1 - D.ut) * k : D.ut * x, x, k); D.k = k; if (k > 0 && !D.touched) { D.touched = true; if (S.touches) S.touches(D); if (S.draw) DWN_left(D); }
} }, 'global');
const DWN_shake = (D, n) => { if (D.own) shake(n); };
/** is its hero in the drop D still (another player's: his body says so) */
const DWN_in = D => D.own ? !!(D.h.act && D.h.act.drop === D) : D.h.DWN_d === D && DWN_all().includes(D.h);
BUS.on('step', ({ dt, L: L0 }) => { const l = L0 && L0.DWN_left; if (l) for (let i = l.length - 1; i >= 0; i--) {
  const e = l[i], D = e.D, was = e.t; if (DWN_in(D)) e.t = Math.max(was, D.k * e.land); else { D.over = true; e.t += dt; if (was < e.land && e.S.step) { const k = Math.min(1, e.t / e.land); e.S.step(D, dt, D.ut + (1 - D.ut) * k, 1, k); } }
  if (e.t > (e.S.stays || 1)) l.splice(i, 1);
} }, 'global');
BUS.on('draw', ({ r, L: L0 }) => { for (const m of (L0 && L0.DWN_left) || []) if (r.visible(m.x, m.y, 0, 110, 110, 110)) m.S.draw(r, { x: m.x, y: m.y, a: m.a, run: m.run, land: m.land, x01: 1, k: clamp(m.t / m.land, .001, 1), t: m.t, fade: clamp(m.t / (m.S.stays || 1), 0, 1), R: m.R, z: 0 }); }, 'global');
/** the light he falls in: a shaft of it from over the picture down to the floor under him, going out once he is down (q: DWN_look's) */
function DWN_beam(r, q, color) {
  const al = q.k > 0 ? Math.max(0, 1 - q.k * 1.8) : Math.min(1, .5 + q.x01), zm = r.view.zoom || 1, w = 11 * zm * (q.k > 0 ? 1 - .7 * q.k : 1); if (al <= .02) return;
  const draw = a => g => { const [x, y] = r.w(q.hx, q.hy, 0); DWN_column(g, r.view, x, y, 0, w, a * al, color, false); };
  r.queue(q.hx, q.hy, 0, draw(.055), { emissive: true, bias: -6 }); r.queue(q.hx, q.hy, 0, draw(.013), { emissive: true, bias: 6 });
  r.decal(() => { r.groundDisc(q.hx, q.hy, 12, color, .3 * al); r.groundRing(q.hx, q.hy, 13, DWN_WHITE, .5 * al); }, { emissive: .8 * al }); L.add(q.hx, q.hy, 6, 70, .9 * al, { color });
}

/** dust thrown outward in a ring, off his feet and out of his picture at once */
function DWN_dust(x, y, n, speed, o = {}) { for (let i = 0; i < n; i++) { const a = (i + Math.random() * .6) / n * TAU, v = speed * (.75 + Math.random() * .5); P.add(Object.assign({ kind: 'dust', x: x + Math.cos(a) * 7, y: y + Math.sin(a) * 7, z: 1, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 10 + Math.random() * 14, drag: 5, max: .34 + Math.random() * .2, size: 1.5, color: '#a89c94' }, o)); } }
/** how far the floor is open from (x, y) along a, up to far; DWN_clear: of eight ways the one with the most of it behind (back) and none too little ahead, the way he faces by custom first */
function DWN_room(L0, x, y, a, far) { for (let d = 6; d <= far; d += 5) if (!botWalkable(L0, x + Math.cos(a) * d, y + Math.sin(a) * d) || !botWalkable(L0, x + Math.cos(a) * d - Math.sin(a) * 5, y + Math.sin(a) * d + Math.cos(a) * 5) || !botWalkable(L0, x + Math.cos(a) * d + Math.sin(a) * 5, y + Math.sin(a) * d - Math.cos(a) * 5) || MOV_solidAt(L0, x + Math.cos(a) * d, y + Math.sin(a) * d, 6)) return d - 5; return far; }
function DWN_clear(D, back) { let best = D.a, bd = -1; for (const da of [0, .785, -.785, 1.571, -1.571, 2.356, -2.356, 3.142]) { const a = D.a + da, d = DWN_room(D.L, D.x, D.y, a + Math.PI, back); if (d > bd + .5) { bd = d; best = a; } if (d >= back) break; } D.a = best; D.room = Math.max(0, bd); }
/** a set piece's own frame: at(f, s, z) => its point on the screen, f along the way he faces, s to its right, from his place */
const DWN_frame = (r, q) => { const c = Math.cos(q.a), n = Math.sin(q.a); return (f, s, z = 0) => r.w(q.x + c * f - n * s, q.y + n * f + c * s, z); };
/** the point of the world so far ahead of his place and to its right */
const DWN_off = (D, f, s = 0) => [D.x + Math.cos(D.a) * f - Math.sin(D.a) * s, D.y + Math.sin(D.a) * f + Math.cos(D.a) * s];
const DWN_bump = u => Math.sin(Math.PI * clamp(u, 0, 1));
const DWN_CX = { quick: 2, z: 20, shut: 0, wide: 0, tilt: [0, 0], L: [4, 9, 17], R: [4, 9, 17], quill: [.5, .5, .6], palm: [.5, 0, .3], gripL: 0, gripR: .5, nod: 0, leaves: [0, 2, 0] };
const DWN_DN = { z: 13, at: [0, 0], tilt: [.5, 0], arms: [4, 4.5, -6, -40, 30], footL: [0, 5, 0], footR: [0, 5, 0], heel: 33, nod: 0, jaw: .1, tail: [0, 0, 0] };

/* ---------- the twelve, by theme ---------- */
def('landings', 'crypt', {   // on one knee and a hand, the stone cracked under him
  touches(D) { const { h, x, y } = D; DWN_dust(x, y, 12, 96); P.bits(x, y, 1, 9, ['#8a8298', '#5a5468', '#3a3448']); P.ring(x, y, 4, 36, '#bff6ff', .35); DWN_shake(D, 5); h.rig.kick(-7); sfxAt('thud', h, { vol: .8 }); sfxAt('hnd_body_stone', h); sfxAt('hnd_blade_stone', h, { vol: .5, pitch: .9 }); },
  stays: 1.5, draw(r, q) {   // (cracks run out from under his hand, lit from below for a moment)
    if (!q.k) return; const u = q.fade, hot = clamp(1 - u * 3.4, 0, 1), grow = Math.min(1, q.t * 14);
    r.decal(g => { for (let i = 0; i < 7; i++) { let a = q.a + (i + q.R(i) * .7) / 7 * TAU, x = q.x, y = q.y; const n = 3 + Math.floor(q.R(i + 9) * 2); for (let j = 0; j < n; j++) { const l = (4 + 4 * q.R(i * 5 + j)) * grow, x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l, p = r.w(x, y), w = r.w(x1, y1); px.blend(g, (1 - u) * .85, 'normal', () => px.line(g, p[0], p[1], w[0], w[1], '#17121f')); if (hot > 0) px.blend(g, hot, 'add', () => px.line(g, p[0], p[1], w[0], w[1], j ? '#2f7f82' : '#8ff0e6')); x = x1; y = y1; a += (q.R(i * 3 + j + 40) - .5) * 1.3; } } }, { emissive: .7 * (1 - u) });
  },
  wanderer: (() => { const D0 = { h: [-.14, .02, .37], t: [.96, .05, .42], n: [.32, 0], R: [-.66, .74, .36], L: [.52, .2, -1.05], r: [.4, .3, 0], l: [-.5, .24, .05], b: [-.78, .55, .38], kl: [1, .3, -.4] }; return [[0, { h: [-.06, 0, .62], t: [.62, 0, .2], n: [.3, 0], R: [-.2, .9, .5], L: [.45, .4, -.7], r: [.34, .26, 0], l: [-.34, .22, .02], b: [-.4, .8, .5] }], [.14, D0, E.ease.outQuad], [.5, Object.assign({}, D0, { n: [-.15, 0] })], [1, DWN_STAND]]; })(),
  codex: [[0, { quick: 6, z: 14, shut: -.2, wide: .8, tilt: [.2, 0], L: [8, 7, 8], R: [-4, 14, 24], quill: [-.6, .7, .4], palm: [.2, .1, -.9], gripL: 0, gripR: 1, nod: .4, leaves: [6, 5, 0] }], [.16, { quick: 6, z: 10.5, shut: .05, wide: .5, tilt: [.62, .1], L: [11, 6, 1], R: [-7, 13, 27], quill: [-.6, .6, .55], palm: [.1, 0, -1], gripL: 0, gripR: 1, nod: .1, leaves: [10, 7, -2] }, E.ease.outQuad], [.5, { quick: 4, z: 11.5, shut: 0, wide: .6, tilt: [.5, .1], L: [11, 6, 1], R: [-6, 13, 27], quill: [-.6, .6, .55], palm: [.1, 0, -1], gripL: 0, gripR: 1, nod: -.3, leaves: [6, 5, 0] }], [1, DWN_CX]],
  dan: [[0, { z: 10, at: [0, 0], tilt: [.6, 0], arms: [6, 6, 0, 0, 40], footL: [2, 6, 0], footR: [-2, 6, 0], heel: 40, nod: .2, jaw: .7, tail: [6, 0, .3] }], [.16, { z: 4.8, at: [0, 0], tilt: [1.02, 0], arms: [7, 5.4, -9, -70, 14], footL: [4, 7.4, 0], footR: [-1, 7.4, 0], heel: 58, nod: .1, jaw: .4, tail: [3, 0, .2] }, E.ease.outQuad], [.52, { z: 5.6, at: [0, 0], tilt: [.9, 0], arms: [7, 5.4, -8.6, -70, 14], footL: [4, 7.4, 0], footR: [-1, 7.4, 0], heel: 56, nod: -.75, jaw: 1, tail: [5, 0, .7] }], [1, DWN_DN]]
});
// a loose flagstone: how far it is tipped (his end down, + ) and how high it lies at its middle, k into the landing
const DWN_TIP = [[0, .05], [.12, .3, E.ease.outQuad], [.36, -.2, E.ease.inOut], [.56, .1, E.ease.inOut], [.74, 0, E.ease.inQuad], [1, 0]], DWN_LIE = [[0, 3.8], [.56, 3.4], [.74, .3, E.ease.inQuad], [1, 0]];
def('landings', 'ruins', {   // on the end of a loose slab, that tips under him and claps down flat
  touch: .56, way(D) { DWN_clear(D, 14); }, at: (D, u, x, k) => k > 0 ? { z: Math.max(0, DWN_row(DWN_LIE, k) - 5 * Math.sin(DWN_row(DWN_TIP, k)) + 1.2 * (1 - k)) } : { z: 4 + (D.from * DWN_K.high - 4) * (1 - .4 * x - .6 * x * x) },
  touches(D) { const { h, x, y } = D; DWN_dust(x, y, 7, 80, { color: '#bfae8c', size: 1.2 }); DWN_shake(D, 3); h.rig.kick(-5); sfxAt('hnd_stone_grind', h, { vol: .8, pitch: 1.5 }); sfxAt('hnd_body_stone', h, { vol: .7 }); D.clap = false; },
  step(D, dt, u, x, k) { if (k > .72 && !D.clap) { D.clap = true; const [cx, cy] = DWN_off(D, 5); DWN_shake(D, 4); sfxAt('hnd_body_stone', D.h, { pitch: .8 }); sfxAt('thud', D.h, { vol: .6 }); for (let i = 0; i < 14; i++) { const s = (i / 14 - .5) * 30, e = i % 2 ? 13 : -13, [px0, py0] = DWN_off(D, 5 + (i % 4 < 2 ? s : e), i % 4 < 2 ? e : s); const a = Math.atan2(py0 - cy, px0 - cx); P.add({ kind: 'dust', x: px0, y: py0, z: 1, vx: Math.cos(a) * 46, vy: Math.sin(a) * 46, vz: 14, drag: 4, max: .3 + Math.random() * .2, size: 1.2, color: '#bfae8c' }); } } },
  stays: 1.8, draw(r, q) {
    const W = DWN_frame(r, q), tip = q.k ? DWN_row(DWN_TIP, q.k) : .05, lie = q.k ? DWN_row(DWN_LIE, q.k) : 3.8, c = WLD_tn(ED.L, '#a89a7c'), H = 13, B = 12, th = 3 * (1 - .8 * clamp((q.k - .7) * 4, 0, 1)), al = 1 - clamp((q.fade - .45) / .55, 0, 1), z = f => lie + (f - 5) * Math.sin(tip);
    const P0 = [[5 - H, -B], [5 + H - 2, -B + 1], [5 + H, B - 2], [5 - H + 3, B]], top = P0.map(([f, s]) => W(f, s, z(f) + .4)), low = P0.map(([f, s]) => W(f, s, Math.max(0, z(f) - th))); if (al <= 0) return;
    if (lie > .5) r.decal(() => px.polyDither(r.tgt, P0.map(([f, s]) => W(f - 1, s, 0)), '#0c0a10', .45, r.ix, r.iy));
    r.queue(q.x, q.y, 0, g => px.blend(g, al, 'normal', () => {
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if ((top[j][0] - top[i][0]) < 0) px.poly(g, [top[i], top[j], low[j], low[i]], i % 2 ? c.deep : c.sh); }
      px.poly(g, top, c.base); const l = (a, b, k0) => px.line(g, ...W(a[0], a[1], z(a[0]) + .5), ...W(b[0], b[1], z(b[0]) + .5), k0); l([5 - H, -B], [5 + H - 2, -B + 1], c.lt); l([5 - H, -B], [5 - H + 3, B], c.lt); l([5 - 4, -B + 1], [5 + 1, 0], c.sh); l([5 + 1, 0], [5 - 2, B - 1], c.sh); l([5 + 1, 0], [5 + H - 3, -4], c.sh);
    }), { bias: -3 });
  },
  fall: { wanderer: [[0, DWN_DIVE], [.26, DWN_DIVE], [.54, DWN_FALL.wanderer[2][1]], [.8, { h: [0, 0, 1], t: [.05, 0, 0], n: [.4, 0], R: [.05, .8, .5], L: [.1, .8, .5], r: [.16, .3, .12], l: [-.1, .28, .04], b: [.1, .8, .6] }], [1, { h: [-.04, 0, .92], t: [.1, 0, 0], n: [.4, 0], R: [.1, .85, .35], L: [.1, .85, .35], r: [.24, .32, .06], l: [-.22, .3, 0], b: [.1, .85, .5] }]] },
  wanderer: [[0, { h: [-.05, 0, .72], t: [.3, 0, 0], n: [.2, 0], R: [.15, .9, .2], L: [.15, .9, .2], r: [.32, .34, .1], l: [-.26, .32, 0], b: [.1, .9, .35] }], [.14, { h: [-.1, 0, .56], t: [.72, 0, .15], n: [.1, 0], R: [-.15, .8, .55], L: [.4, .85, .1], r: [.36, .36, .14], l: [-.3, .34, 0], b: [-.1, .7, .7] }, E.ease.outQuad], [.36, { h: [.08, 0, .74], t: [-.3, .1, -.2], n: [-.1, .1], R: [.5, .75, .3], L: [-.35, .8, .5], r: [.3, .36, 0], l: [-.3, .32, .06], b: [.5, .7, .5] }], [.56, { h: [-.04, 0, .74], t: [.3, -.06, .1], n: [.15, 0], R: [.1, .95, .1], L: [.2, .9, .15], r: [.3, .34, .04], l: [-.28, .32, 0], b: [.15, .9, .3] }], [.76, { h: [-.06, 0, .62], t: [.36, 0, 0], n: [.1, 0], R: [.2, .85, -.2], L: [.25, .8, -.2], r: [.26, .34, 0], l: [-.24, .32, 0], b: [.3, .8, 0] }, E.ease.inQuad], [1, DWN_STAND]],
  codex: k => { const t = DWN_row(DWN_TIP, k), f = clamp((k - .74) / .26, 0, 1); return rowMix({ quick: 5, z: 13 + 2 * k, tilt: [.2 + 1.5 * t, 0], shut: -.1, wide: .7, L: [2 - 14 * t, 15, 17 + 18 * t], R: [2 + 14 * t, 15, 17 - 12 * t], quill: [.1, .95, .3], palm: [0, -.8, .5], gripL: 0, gripR: 1, nod: .2, look: 0, leaves: [6, 5, 0] }, DWN_CX, E.ease.inOut(f)); },
  dan: k => { const t = DWN_row(DWN_TIP, k), f = clamp((k - .74) / .26, 0, 1); return rowMix({ z: 7.5, at: [-1, 0], tilt: [.9 - 1.2 * t, 0], arms: [7, 7, -6.5 + 6 * t, -56, 40], footL: [3, 7.2, 0], footR: [-3, 7.2, 0], heel: 46, nod: -.3 + t, jaw: .6, tail: [8 - 18 * t, 0, .6] }, DWN_DN, E.ease.inOut(f)); }
});
// the blade's way round him: how far of a whole turn at k
const DWN_ROUND = [[0, 0], [.08, .03], [.55, .92, E.ease.inOut], [.7, 1, E.ease.outQuad], [1, 1]];
def('landings', 'forge', {   // low, his blade drawn round him through the iron: a ring of sparks
  touches(D) { const { h, x, y } = D; DWN_dust(x, y, 7, 80, { color: '#5a5058' }); DWN_shake(D, 4); h.rig.kick(-5); sfxAt('hnd_body_wall', h, { vol: .7 }); sfxAt('hnd_blade_stone', h, { vol: .9 }); sfxAt('hnd_fire', h, { vol: .6, pitch: 1.2 }); D.sung = 0; },
  step(D, dt, u, x, k) { if (k <= 0 || k > .72) return; const h = D.h, a = D.a + 1.3 - DWN_row(DWN_ROUND, k) * TAU, R = 17, sx = D.x + Math.cos(a) * R, sy = D.y + Math.sin(a) * R; for (let i = 0; i < 3; i++) if (Math.random() < dt * 90) P.add({ kind: 'spark', x: sx, y: sy, z: 1, vx: Math.cos(a - .5 - Math.random()) * (60 + Math.random() * 110), vy: Math.sin(a - .5 - Math.random()) * (60 + Math.random() * 110), vz: 40 + Math.random() * 110, g: 340, bounce: .3, max: .3 + Math.random() * .3, color: '#ff9a3a', size: Math.random() < .3 ? 2 : 1 }); L.add(sx, sy, 4, 54, 1.1, { color: '#ff9a4a' }); if (k > .3 && !D.sung) { D.sung = 1; sfxAt('hnd_slide', h, { vol: .8, pitch: 1.6 }); } },
  stays: 1.3, draw(r, q) {
    if (!q.k) return; const n = 44, R = 17, done = DWN_row(DWN_ROUND, q.k), land = q.land;
    r.decal(g => { for (let i = 0; i < n; i++) { const u = (i + .5) / n; if (u > done) break; let lo = 0, hi = 1; for (let j = 0; j < 9; j++) { const m = (lo + hi) / 2; if (DWN_row(DWN_ROUND, m) < u) lo = m; else hi = m; } const age = q.t - lo * land, a = q.a + 1.3 - u * TAU, a2 = a - TAU / n, f = clamp(1 - age / 1.05, 0, 1); if (f <= 0) continue;   // (white where the blade is, then yellow, red, and out)
      const c = age < .05 ? '#fffbe0' : age < .16 ? '#ffd060' : age < .4 ? '#ff8a2a' : age < .7 ? '#c8401a' : '#5a1c14', p = r.w(q.x + Math.cos(a) * R, q.y + Math.sin(a) * R), w = r.w(q.x + Math.cos(a2) * R, q.y + Math.sin(a2) * R); px.blend(g, Math.min(1, f * 1.6), 'normal', () => px.line(g, p[0], p[1], w[0], w[1], c, age < .3 ? 2 : 1)); } }, { emissive: 1 - q.fade });
    if (q.fade < .6) L.add(q.x, q.y, 3, 60, .9 * (1 - q.fade / .6), { color: '#ff8a3a' });
  },
  turns: k => -DWN_row(DWN_ROUND, k) * TAU,
  wanderer: [[0, { h: [-.02, 0, .6], t: [.5, 0, -.3], n: [.1, 0], R: [.35, .9, -.3], L: [-.4, .7, .2], r: [.2, .36, 0], l: [-.26, .4, 0], b: [.3, .92, -.34] }], [.1, { h: [0, .05, .42], t: [.72, .1, -.5], n: [.05, 0], R: [.3, .95, -.42], L: [-.6, .72, .3], r: [.2, .46, 0], l: [-.24, .5, 0], b: [.25, .94, -.3] }, E.ease.outQuad], [.62, { h: [0, .05, .42], t: [.7, .1, -.5], n: [0, 0], R: [.3, .95, -.42], L: [-.6, .72, .4], r: [.2, .46, 0], l: [-.24, .5, 0], b: [.25, .94, -.3] }], [.76, { h: [-.04, 0, .55], t: [.45, 0, -.7], n: [-.1, 0], R: [-.3, .9, .25], L: [.3, .7, -.1], r: [.24, .4, 0], l: [-.24, .42, 0], b: [-.5, .8, .4] }, E.ease.outQuad], [1, DWN_STAND]],
  codex: k => { const f = clamp((k - .74) / .26, 0, 1); return rowMix({ quick: 6, z: 11.5, tilt: [.3, .3], shut: .2, wide: .2, L: [-6, 11, 22], R: [6, 13, 4.5], quill: [.3, .8, -.5], palm: [-.3, -.7, .5], gripL: 0, gripR: 1, nod: .1, leaves: [8, 14, -2] }, DWN_CX, E.ease.inOut(f)); },
  dan: k => { const f = clamp((k - .74) / .26, 0, 1); return rowMix({ z: 7, at: [0, 0], tilt: [.85, 0], arms: [3, 9.5, -8, -36, 84], footL: [3, 7, 0], footR: [-3, 7, 0], heel: 46, nod: -.5, jaw: .9, tail: [6, 0, .5] }, DWN_DN, E.ease.inOut(f)); }
});
def('landings', 'frost', {   // down at a run on the ice, and into a skid that ends where he stands
  touch: .5, way(D) { DWN_clear(D, 36); D.run = Math.min(34, D.room); }, at(D, u, x, k) { const s = k > 0 ? D.run * (1 - E.ease.outQuad(Math.min(1, k / .86))) : D.run + 26 * (1 - x), [px0, py0] = DWN_off(D, -s); return { x: px0, y: py0 }; },
  touches(D) { const h = D.h; DWN_shake(D, 3); h.rig.kick(-5); sfxAt('hnd_body_stone', h, { vol: .6, pitch: 1.3 }); sfxAt('hnd_slide', h, { pitch: 1.35 }); sfxAt('hnd_ice_break', h, { vol: .45, pitch: 1.3 }); for (let i = 0; i < 12; i++) { const a = D.a + (Math.random() - .5) * 2.6; P.add({ kind: 'bit', x: h.x + Math.cos(a) * 5, y: h.y + Math.sin(a) * 5, z: 1, vx: Math.cos(a) * (40 + Math.random() * 90), vy: Math.sin(a) * (40 + Math.random() * 90), vz: 50 + Math.random() * 90, g: 380, bounce: .3, max: .5 + Math.random() * .2, size: 1 + Math.round(Math.random()), color: Math.random() < .5 ? '#ffffff' : '#a8dcf8' }); } },
  step(D, dt, u, x, k) { if (k <= 0 || k > .8 || D.over) return; const h = D.h, v = 1 - k / .86; for (const side of [-1, 1]) if (Math.random() < dt * 95 * v) { const a = D.a + side * (.5 + Math.random() * .7), s = 60 + Math.random() * 90 * v, puff = Math.random() < .3; P.add({ kind: puff ? 'dust' : 'bit', x: h.x + Math.cos(D.a) * 6 - Math.sin(D.a) * side * 5, y: h.y + Math.sin(D.a) * 6 + Math.cos(D.a) * side * 5, z: 1, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: puff ? 12 : 30 + Math.random() * 60 * v, g: puff ? 10 : 260, drag: 1.5, max: .36 + Math.random() * .2, size: 1 + (puff ? 0 : Math.round(Math.random())), color: Math.random() < .6 ? '#ffffff' : '#bfe4f8' }); } },   // (a bow wave of it, to either side)
  stays: 1.6, draw(r, q) {
    if (!q.k || !q.run) return; const to = q.run * E.ease.outQuad(Math.min(1, q.k / .86)), W = DWN_frame(r, q), al = 1 - clamp((q.fade - .4) / .6, 0, 1);
    r.decal(g => { for (const s of [-2.6, 2.8]) { const n = 14; for (let i = 0; i < n; i++) { const a = -q.run + q.run * i / n, b = -q.run + q.run * (i + 1) / n; if (a > -q.run + to) break; const w = s + Math.sin(a * .35 + s) * .8; px.blend(g, al * .8, 'normal', () => { px.line(g, ...W(a, w), ...W(b, w), '#f4fcff'); px.line(g, ...W(a, w + .9), ...W(b, w + .9), '#5a86b0'); }); } } }, { emissive: .25 * al });
  },
  fall: { wanderer: [[0, DWN_DIVE], [.24, DWN_DIVE], [.52, DWN_FALL.wanderer[2][1]], [.8, { h: [0, 0, .98], t: [-.05, 0, .5], n: [.2, 0], R: [-.3, .6, .6], L: [.5, .5, .1], r: [.45, .16, .2], l: [-.1, .2, .1], b: [-.4, .6, .6] }], [1, { h: [-.04, 0, .85], t: [-.1, 0, .8], n: [.2, 0], R: [-.2, .7, .5], L: [-.2, .6, -.3], r: [.6, .14, .1], l: [-.1, .26, .04], b: [-.2, .7, .6] }]] },
  wanderer: [[0, { h: [-.08, 0, .7], t: [-.12, 0, .9], n: [.2, 0], R: [.1, .7, .5], L: [-.3, .6, -.6], r: [.66, .12, .04], l: [-.14, .3, 0], b: [.1, .7, .7] }], [.16, { h: [-.22, 0, .42], t: [-.28, 0, 1.1], n: [.3, 0], R: [.25, .72, .58], L: [-.36, .52, -.86], r: [.82, .12, .02], l: [-.08, .42, .02], b: [.3, .6, .75], kl: [.4, 1, .3] }, E.ease.outQuad], [.62, { h: [-.2, 0, .44], t: [-.22, 0, 1.1], n: [.3, 0], R: [.2, .78, .5], L: [-.36, .52, -.84], r: [.8, .12, .02], l: [-.08, .42, .02], b: [.25, .7, .65], kl: [.4, 1, .3] }], [.82, { h: [-.02, 0, .66], t: [.3, 0, .5], n: [.1, 0], R: [.3, .8, .1], L: [-.1, .7, -.2], r: [.4, .22, 0], l: [-.16, .32, 0], b: [.4, .8, .1] }], [1, DWN_STAND]],
  codex: k => { const f = clamp((k - .7) / .3, 0, 1); return rowMix({ quick: 6, z: 7.6 + .4 * Math.sin(k * 60), at: [-2, 0], tilt: [-1.06, .1], turn: -.5 * k, shut: .06, wide: .2, L: [-9, 11, 7], R: [-9, 10, 1.6], quill: [-.95, .25, .1], palm: [-.8, -.4, .3], gripL: .2, gripR: 1, nod: .8, leaves: [-3, 3, 4] }, DWN_CX, E.ease.inOut(f)); },
  dan: k => { const f = clamp((k - .7) / .3, 0, 1); return rowMix({ z: 7, at: [-2, 0], tilt: [.45, -.24], turn: .7, armL: [5, 8.5, 2, 14, 60], armR: [-3, 7, -9, -66, 110], footL: [6, 6.4, 0], footR: [4, 7.4, 0], heel: 22, nod: -.1, look: -.5, jaw: .7, tail: [4, -8, .6] }, DWN_DN, E.ease.inOut(f)); }
});
// the puffball: how high its crown is and how wide it bulges, k into the landing; it bursts at .3
const DWN_PUFF = [[0, 1], [.12, .5, E.ease.outQuad], [.2, .42], [.3, .8, E.ease.outQuad], [1, .8]];
def('landings', 'fungal', {   // into a puffball as wide as he is tall: it gives, and bursts
  touch: .5, at: (D, u, x, k) => { const top = 19; return k <= 0 ? { z: top + (D.from * DWN_K.high - top) * (1 - .4 * x - .6 * x * x) } : k < .3 ? { z: top * DWN_row(DWN_PUFF, k) } : { z: Math.max(0, 15 * (1 - Math.pow((k - .3) / .26, 2)) + 9 * DWN_bump((k - .3) / .26)) }; },
  touches(D) { const h = D.h; h.rig.kick(-6); sfxAt('hnd_body_soft', h); sfxAt('bloop', h, { vol: .6, pitch: .7 }); D.burst = D.down = false; },
  step(D, dt, u, x, k) {
    const h = D.h; if (k >= .3 && !D.burst) { D.burst = true; DWN_shake(D, 3); h.rig.kick(6); sfxAt('hnd_breath_out', h, { pitch: .7 }); sfxAt('hnd_body_soft', h, { pitch: 1.5 }); P.ring(D.x, D.y, 6, 38, '#d8f0a0', .45); for (let i = 0; i < 40; i++) { const a = Math.random() * TAU, v = 20 + Math.random() * 74; P.add({ kind: Math.random() < .35 ? 'smoke' : 'ember', x: D.x + Math.cos(a) * 7, y: D.y + Math.sin(a) * 7, z: 3 + Math.random() * 12, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 10 + Math.random() * 40, g: 22, drag: 2.4, max: .7 + Math.random() * .7, size: 2.4, color: Math.random() < .5 ? '#c8e070' : '#e8d8a0', dark: '#6a7a3a', light: '#f0ffc0' }); } }
    if (k > .56 && !D.down) { D.down = true; h.rig.kick(-3); sfxAt('hnd_body_soft', h, { vol: .5 }); DWN_dust(D.x, D.y, 6, 46, { color: '#c8d890' }); }
  },
  stays: 1.4, draw(r, q) {
    const c = WLD_tn(ED.L, '#c8b088'), sp = WLD_c(ED.L, '#a8e060'), h = q.k ? DWN_row(DWN_PUFF, q.k) : 1, gone = q.k >= .3, al = 1 - clamp((q.fade - .5) / .5, 0, 1), zm = r.view.zoom || 1;
    r.queue(q.x, q.y, 0, g => { const [x, y] = r.w(q.x, q.y, 0), s = r.view.scale;
      if (gone) { px.blend(g, al, 'normal', () => { px.ell(g, x, y, 13 * s, 6.4 * s, c.deep); px.ell(g, x, y - s, 11 * s, 5 * s, c.sh); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + q.R(i), l = 13 + 4 * q.R(i + 20), p = r.w(q.x + Math.cos(a) * l, q.y + Math.sin(a) * l, 3 + 3 * q.R(i + 9)), u0 = r.w(q.x + Math.cos(a - .28) * 11, q.y + Math.sin(a - .28) * 11), u1 = r.w(q.x + Math.cos(a + .28) * 11, q.y + Math.sin(a + .28) * 11); px.poly(g, [u0, p, u1], i % 2 ? c.base : c.lt); } }); return; }
      const [, yt] = r.w(q.x, q.y, 20 * h), rx = 12.5 * s * (1 + (1 - h) * .5), ry = Math.hypot(12.5 * s * Math.sin(r.view.pitch) * (1 + (1 - h) * .3), (y - yt) / 2), cy = (y + yt) / 2; px.ell(g, x, y, rx * .8, 5 * s, c.deep); px.ell(g, x, cy, rx, ry, c.sh); px.ell(g, x - rx * .1, cy - ry * .08, rx * .88, ry * .88, c.base); px.ell(g, x - rx * .28, cy - ry * .34, rx * .5, ry * .42, c.lt);
      for (let i = 0; i < 8; i++) { const a = q.R(i) * TAU, d = .25 + .6 * q.R(i + 30); px.disc(g, x + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d * .9, Math.max(1, (1 + 1.2 * q.R(i + 60)) * zm), i % 3 ? c.sh : sp); }
    }, { bias: q.k ? -2 : -1 }); if (!gone) r.shadow(q.x, q.y, 13, .5);
  },
  wanderer: [[0, { h: [-.02, 0, .7], t: [.1, 0, 0], n: [.4, 0], R: [.1, .7, .7], L: [.1, .75, .65], r: [.3, .26, .14], l: [.1, .28, .1], b: [.1, .6, .75] }], [.14, { h: [-.12, 0, .5], t: [-.32, 0, 0], n: [.35, 0], R: [.3, .62, .78], L: [.35, .66, .72], r: [.56, .28, .34], l: [.46, .3, .24], b: [.2, .4, .9] }, E.ease.outQuad], [.3, { h: [-.12, 0, .52], t: [-.3, 0, 0], n: [.4, 0], R: [.25, .66, .74], L: [.3, .7, .68], r: [.56, .28, .32], l: [.46, .3, .24], b: [.2, .4, .9] }], [.42, { h: [0, 0, 1], t: [-.12, 0, 0], n: [.1, 0], R: [.05, .95, .3], L: [.05, .95, .3], r: [.24, .3, .22], l: [-.02, .3, .12], b: [.1, .9, .4] }, E.ease.outQuad], [.6, { h: [-.06, 0, .54], t: [.55, 0, 0], n: [.2, 0], R: [.15, .85, .1], L: [.2, .8, 0], r: [.22, .34, 0], l: [-.16, .32, 0], b: [.3, .85, .1] }, E.ease.inQuad], [1, DWN_STAND]],
  codex: [[0, Object.assign({}, DWN_CX, { quick: 5, z: 18, wide: .8, shut: -.2, L: [3, 14, 27], R: [3, 14, 26], tilt: [-.1, 0], nod: .3 })], [.14, Object.assign({}, DWN_CX, { quick: 5, z: 12, tilt: [-.5, 0], shut: .2, wide: .3, L: [2, 13, 26], R: [2, 13, 26], palm: [0, -.6, .8], nod: .5, leaves: [2, 3, 6] })], [.3, Object.assign({}, DWN_CX, { quick: 6, z: 12.5, tilt: [-.45, 0], shut: .96, wide: 0, L: [5, 5, 18], R: [5, 5, 18], nod: .4, leaves: [-4, 6, 2] }), E.ease.inQuad], [.44, Object.assign({}, DWN_CX, { quick: 5, z: 25, tilt: [.1, 0], shut: .9, L: [4, 6, 24], R: [4, 6, 24], leaves: [-3, 8, 4] })], [.66, Object.assign({}, DWN_CX, { quick: 4, z: 16, tilt: [.25, 0], shut: -.25, wide: .9, L: [4, 15, 20], R: [4, 15, 20], palm: [.2, -.8, .4], leaves: [12, 6, 0] })], [1, DWN_CX]],
  dan: [[0, { z: 12, at: [0, 0], tilt: [.4, 0], arms: [3, 8.5, 4, 30, 70], footL: [2, 6, -1], footR: [-1, 6, -2], heel: 50, nod: .3, jaw: .6, tail: [6, 0, .4] }], [.14, { z: 9, at: [-2, 0], tilt: [-.1, 0], arms: [4, 8, 6, 44, 60], footL: [7, 5.4, 3], footR: [6, 5.6, 2], heel: 10, nod: .6, jaw: .9, tail: [8, 0, .6] }], [.3, { z: 9, at: [-2, 0], tilt: [0, 0], arms: [6, 7, 4, 30, 40], footL: [7, 5.4, 3], footR: [6, 5.6, 2], heel: 10, nod: .5, jaw: .6, tail: [8, 0, .6] }], [.44, { z: 15, at: [0, 0], tilt: [.2, 0], arms: [2, 10, 4, 24, 84], footL: [2, 6, 2], footR: [0, 6, 1], heel: 40, nod: -.2, jaw: 1, tail: [4, 0, .8] }], [.62, { z: 6.4, at: [0, 0], tilt: [.9, 0], arms: [6, 7, -7, -50, 40], footL: [3, 7, 0], footR: [-2, 7, 0], heel: 50, nod: .2, look: .4, jaw: .3, tail: [3, 0, .4] }], [.8, { z: 9, at: [0, 0], tilt: [.7, 0], arms: [5, 6, -6, -46, 36], footL: [2, 6, 0], footR: [-1, 6, 0], heel: 40, nod: .1, look: -.5, jaw: .2, tail: [2, 0, .4] }], [1, DWN_DN]]
});
def('landings', 'mine', {   // down a rope out of the shaft above, one hand on it and his blade out, the last bit let go
  touch: .8, turn: x => DWN_row([[0, Math.PI], [.14, 3.3], [.34, TAU, E.ease.inOut], [1, TAU]], x) % TAU, at: (D, u, x, k) => k > 0 ? null : { z: x < .3 ? lerp(D.from * DWN_K.high, 116, x / .3) : x < .93 ? 116 - 104 * E.ease.outQuad((x - .3) / .63) * .985 - 1.6 : Math.max(0, 12 * (1 - Math.pow((x - .93) / .07, 2))) },
  step(D, dt, u, x, k) { const h = D.h; if (x > .3 && !D.took) { D.took = true; h.rig.kick(5); DWN_shake(D, 2); sfxAt('hnd_rope', h); } if (x > .34 && x < .93 && k <= 0) { if (Math.random() < dt * 30) P.add({ kind: 'dust', x: h.x + Math.cos(D.a) * 3, y: h.y + Math.sin(D.a) * 3, z: h.z + 24, vx: (Math.random() - .5) * 10, vy: (Math.random() - .5) * 10, vz: 20, drag: 1, max: .4, size: .9, color: '#c8b890' }); if (!D.runs) { D.runs = true; sfxAt('hnd_slide', h, { vol: .7, pitch: 1.2 }); } } },
  touches(D) { const { h, x, y } = D; DWN_dust(x, y, 9, 74, { color: '#8a7560' }); DWN_shake(D, 3); h.rig.kick(-5); sfxAt('hnd_body_wood', h, { vol: .8 }); },
  stays: 1.3, shaft: '#c8a060', draw(r, q) {
    const up = q.k ? E.ease.inQuad(clamp(q.fade * 1.15, 0, 1)) * 150 : 0, sway = q.k ? Math.sin(q.t * 9) * 5 * (1 - q.fade) : 0, tl = MOV_tall(r.view), zm = r.view.zoom || 1, on = !q.k && q.x01 > .3 ? q.z + 24 : 0, c = Math.cos(q.a) * 3, n = Math.sin(q.a) * 3;
    r.queue(q.x + c, q.y + n, 0, g => { let p = null; for (let z = up; z <= 260; z += 6) { const s = sway * Math.sin(Math.min(1, (260 - z) / 260) * 2.2) + (on ? 0 : 0), w = r.w(q.x + c - n / 3 * s, q.y + n + c / 3 * s, z * (z < 60 ? 1 + (tl - 1) * Math.min(1, z / 60) : tl)); if (w[1] < -8 && p && p[1] < -8) break; if (p) { px.line(g, p[0], p[1], w[0], w[1], '#4a3420', Math.max(1, Math.round(1.7 * zm))); if ((z / 6) % 2) px.line(g, p[0], p[1], w[0], w[1], '#d8b880'); else px.line(g, p[0], p[1], w[0], w[1], '#a88050'); } p = w; } }, { bias: -.4 });
    if (up < 2) r.decal(() => { r.groundRing(q.x + c, q.y + n, 4.2, '#a88050', 1); r.groundRing(q.x + c, q.y + n, 3, '#d8b880', 1); });
  },
  fall: { wanderer: [[0, DWN_DIVE], [.12, DWN_DIVE], [.3, { h: [0, 0, 1], t: [.4, 0, 0], n: [.2, 0], R: [-.2, .8, .3], L: [.4, .02, .92], r: [.2, .1, .3], l: [.3, .06, .1], b: [-.2, .9, .3] }], [.4, { h: [-.05, 0, .98], t: [-.12, 0, -.25], n: [.3, 0], R: [-.25, .9, -.05], L: [.42, -.3, .88], r: [.16, .02, .16], l: [.3, -.08, .04], b: [-.35, .9, -.1] }, E.ease.outQuad], [.9, { h: [-.05, 0, .98], t: [-.1, 0, -.25], n: [.5, 0], R: [-.2, .92, .05], L: [.42, -.3, .88], r: [.16, .02, .2], l: [.3, -.08, .06], b: [-.3, .9, .1] }], [1, { h: [0, 0, .96], t: [.12, 0, 0], n: [.5, 0], R: [-.1, .9, .3], L: [.4, .3, .7], r: [.2, .2, .1], l: [-.08, .2, .02], b: [-.2, .85, .4] }]],
    codex: x => { const g = clamp((x - .2) / .14, 0, 1); return { quick: 4, over: x > .34 ? 0 : Math.PI + Math.PI * E.ease.inOut(clamp(x / .34, 0, 1)), z: 20, shut: 1 - .8 * g, wide: .3 * g, tilt: [-.12 * g, 0], L: [2 + 1.4 * g, 4.4 - 2.4 * g, 12 + 24 * g], R: [1 + 2.4 * g, .8 + 1.2 * g, 38.5 - 8 * g], quill: [.05 + .3 * g, .75 * g, 1 - .3 * g], palm: [.6 * g, .1, .6], gripL: 1, gripR: 1, nod: .4 * g, leaves: [-4 + 3 * g, 6, 7 * g] }; },
    dan: x => { const g = clamp((x - .2) / .14, 0, 1); return { over: x > .34 ? 0 : Math.PI + Math.PI * E.ease.inOut(clamp(x / .34, 0, 1)), z: 13, at: [-1 * g, 0], tilt: [.04 + .1 * g, 0], arms: [3.4 + 2.6 * g, .6 + .6 * g, 10.4 - 2 * g, 84 - 30 * g, 2 - 40 * g], footL: [-2.4 + 6 * g, 2.8 - 1.6 * g, -5 + 7 * g], footR: [-1.6 + 5 * g, 2.8 - 1.8 * g, -6 + 6 * g], heel: 88 - 60 * g, nod: .5 * g, jaw: .5, tail: [-6 + 12 * g, 3 * g, .5] }; } },
  wanderer: [[0, { h: [-.04, 0, .8], t: [.2, 0, 0], n: [.4, 0], R: [-.1, .92, .2], L: [.35, .5, .3], r: [.24, .26, 0], l: [-.18, .24, 0], b: [-.2, .9, .3] }], [.3, { h: [-.1, 0, .48], t: [.66, 0, .3], n: [.1, 0], R: [-.45, .85, .1], L: [.45, .4, -.6], r: [.3, .3, 0], l: [-.32, .26, .02], b: [-.6, .75, .15] }, E.ease.outQuad], [1, DWN_STAND]],
  codex: [[0, Object.assign({}, DWN_CX, { quick: 5, z: 15, tilt: [.15, 0], wide: .4 })], [.3, Object.assign({}, DWN_CX, { quick: 4, z: 13, tilt: [.35, 0], L: [5, 11, 12], R: [5, 11, 12], nod: .2, wide: .5, leaves: [6, 4, 0] })], [1, DWN_CX]],
  dan: [[0, { z: 10, at: [0, 0], tilt: [.6, 0], arms: [5, 6, -4, -30, 40], footL: [2, 6, 0], footR: [-1, 6, 0], heel: 42, nod: 0, jaw: .4, tail: [6, 0, .3] }], [.3, { z: 6.6, at: [0, 0], tilt: [.95, 0], arms: [6, 6, -7.5, -56, 24], footL: [3, 6.6, 0], footR: [-2, 6.6, 0], heel: 52, nod: -.3, jaw: .3, tail: [4, 0, .3] }], [1, DWN_DN]]
});
// the great gear he comes down on: it turns to his left; he is on its rim from GEAR.a0 to the way he steps off, GEAR.r from its middle, GEAR.z up
const DWN_GEAR = { R: 21, r: 13, z: 12, a: 1.9, off: 25 };
def('landings', 'clockwork', {   // on the rim of a gear that turns, and off it with the turn, a step down
  touch: .46, way(D) { DWN_clear(D, 40); const G = DWN_GEAR; D.gx = D.x - Math.cos(D.a) * G.off; D.gy = D.y - Math.sin(D.a) * G.off; }, at(D, u, x, k) { const G = DWN_GEAR, on = Math.min(1, k / .56), w = D.a + G.a * (1 - on), gx = D.gx + Math.cos(w) * G.r, gy = D.gy + Math.sin(w) * G.r; if (k <= 0) return { x: gx, y: gy, z: G.z + (D.from * DWN_K.high - G.z) * (1 - .4 * x - .6 * x * x) }; if (k < .56) return { x: gx, y: gy, z: G.z }; const s = clamp((k - .56) / .26, 0, 1); return { x: lerp(gx, D.x, s), y: lerp(gy, D.y, s), z: Math.max(0, G.z * (1 - s * s) + 3 * DWN_bump(s)) }; },
  turns: k => k < .56 ? DWN_GEAR.a * (1 - Math.min(1, k / .56)) : 0,   // (the way he faces goes round with it)
  touches(D) { const h = D.h; DWN_shake(D, 3); h.rig.kick(-5); sfxAt('clang', h, { vol: .7, pitch: .7 }); sfxAt('hnd_crank', h); P.sparks(h.x, h.y, 12, 5, null, { color: '#ffcf6a' }); D.tick = 0; D.down = false; },
  step(D, dt, u, x, k) { if (k <= 0) return; if (k < .6 && k > (D.tick + 1) * .11) { D.tick++; sfxAt('hnd_crank', D.h, { vol: .7, pitch: 1 + D.tick * .05 }); } if (k > .82 && !D.down) { D.down = true; D.h.rig.kick(-3); sfxAt('hnd_body_wall', D.h, { vol: .6 }); DWN_dust(D.x, D.y, 6, 50, { color: '#a08a6a' }); } },
  stays: 1.5, draw(r, q) {
    const G = DWN_GEAR, br = WLD_tn(ED.L, '#c89a48'), ir = WLD_tn(ED.L, '#6a5a44'), gx = q.x - Math.cos(q.a) * G.off, gy = q.y - Math.sin(q.a) * G.off, turn = q.k ? -(G.a / .56) * q.t / q.land : -(q.x01 - 1) * 1.4, sink = q.k ? E.ease.inQuad(clamp((q.fade - .3) / .5, 0, 1)) * (G.z + 4) : 0, z = G.z - .5 - sink, n = 14; if (z < -3) return;
    const pts = (R0, R1, a, h) => WLD_gearPts(n, R0, R1, a, (u, v) => r.w(gx + u, gy + v, h)); r.shadow(gx, gy, G.R, .45 * clamp(z / 8, 0, 1));
    r.queue(gx, gy, 0, g => {
      const post = (h0, h1, w, c) => { const [x, y0] = r.w(gx, gy, h0), [, y1] = r.w(gx, gy, h1); px.rect(g, x - w, y1, 2 * w, Math.max(0, y0 - y1), c); }; if (z > 1) post(0, z, 2 * (r.view.zoom || 1), ir.sh);
      for (let h = Math.max(0, z - 3); h <= z; h += .5) px.poly(g, pts(G.R * .84, G.R, turn, h), h > z - .4 ? br.base : br.deep);   // (its rim's thickness, then its face)
      if (z < 0) return; px.poly(g, r.groundPts(gx, gy, G.R * .76, 26, z), br.lt); px.poly(g, r.groundPts(gx, gy, G.R * .7, 26, z), br.base); for (let i = 0; i < 5; i++) { const a = turn + i / 5 * TAU, b = a + .8, p = (w, R0) => r.w(gx + Math.cos(w) * R0, gy + Math.sin(w) * R0, z); px.poly(g, [p(a, G.R * .26), p(a, G.R * .58), p((a + b) / 2, G.R * .62), p(b, G.R * .58), p(b, G.R * .26)], '#1c1820'); } px.poly(g, r.groundPts(gx, gy, G.R * .2, 14, z), br.lt); px.poly(g, r.groundPts(gx, gy, G.R * .1, 10, z), ir.sh);
    }, { bias: -8 });
  },
  wanderer: [[0, { h: [-.04, 0, .66], t: [.4, 0, 0], n: [.2, 0], R: [.05, .9, .3], L: [.2, .85, .2], r: [.22, .34, 0], l: [-.2, .3, 0], b: [.05, .85, .5] }], [.12, { h: [-.1, 0, .5], t: [.62, .1, 0], n: [.1, 0], R: [-.1, .95, .3], L: [.3, .9, -.1], r: [.26, .36, 0], l: [-.24, .34, 0], b: [-.1, .85, .5] }, E.ease.outQuad], [.42, { h: [-.04, .05, .7], t: [.25, .14, 0], n: [.1, .1], R: [0, .95, .15], L: [.1, .95, .35], r: [.18, .3, 0], l: [-.2, .26, 0], b: [.1, .95, .2] }], [.62, { h: [.05, 0, .96], t: [.2, 0, 0], n: [.35, 0], R: [-.15, .8, -.1], L: [.3, .7, .1], r: [.46, .16, -.04], l: [-.22, .18, .2], b: [-.1, .85, -.2] }], [.82, { h: [-.02, 0, .74], t: [.3, 0, 0], n: [.2, 0], R: [.05, .7, -.5], L: [.1, .75, -.3], r: [.3, .22, 0], l: [-.2, .22, .04], b: [.2, .8, -.4] }], [1, DWN_STAND]],
  codex: k => { const f = clamp((k - .8) / .2, 0, 1), a = clamp(k / .56, 0, 1), s = DWN_bump((k - .56) / .26); return rowMix({ quick: 4, z: 15 + 3 * a + 4 * s, tilt: [.12 + .3 * s, -.16 * (1 - a)], shut: -.05, wide: .55 + .5 * s, L: [2, 13, 20 + 4 * s], R: [2, 13, 20 + 4 * s], quill: [.1, .9, .4], palm: [.1, -.7, .5], gripL: 0, gripR: 1, nod: .25, leaves: [4, 6, 0] }, DWN_CX, f); },
  dan: k => { const f = clamp((k - .8) / .2, 0, 1), a = clamp(k / .56, 0, 1), s = DWN_bump((k - .56) / .26); return rowMix({ z: 7.5 + 3 * a + 3 * s, at: [0, 0], tilt: [.8 - .2 * a, .1 * (1 - a)], arms: [5, 7.5, -4 + 3 * s, -34, 56], footL: [2 + 3 * s, 6, 2 * s], footR: [-1 - 3 * s, 6, 1 * s], heel: 44, nod: .1, jaw: .3 + .3 * s, tail: [6 * s + 2, 8 * (1 - a), .4] }, DWN_DN, f); }
});
def('landings', 'abyss', {   // let down out of the dark as a feather is, and not a sound
  touch: .84, turn: x => DWN_row([[0, Math.PI], [.42, TAU, E.ease.inOut], [1, TAU]], x) % TAU, at: (D, u, x, k) => k > 0 ? null : { z: D.from * .92 * Math.pow(1 - x, 1.7) + 1.5 * Math.sin(x * 7) * (1 - x) },
  hush: true, stays: 1.8, shaft: '#7a5ad8', draw(r, q) {   // (rings go out over the floor, as over still water)
    if (!q.k) return; const c = WLD_c(ED.L, '#b48aff'); r.decal(() => { for (let i = 0; i < 3; i++) { const u = (q.t - i * .2) / 1.2; if (u > 0 && u < 1) { r.groundRing(q.x, q.y, 5 + 40 * E.ease.outQuad(u), c, .75 * (1 - u) * (1 - u)); r.groundRing(q.x, q.y, 4.2 + 40 * E.ease.outQuad(u), '#0a0614', .6 * (1 - u)); } } }, { emissive: .6 * (1 - q.fade) });
  },
  fall: { wanderer: [[0, DWN_DIVE], [.12, DWN_DIVE], [.42, { h: [0, 0, 1], t: [.3, 0, 0], n: [.5, 0], R: [.1, .8, .3], L: [.1, .8, .3], r: [.16, .14, .2], l: [.04, .12, .06], b: [.1, .8, .5] }], [.7, { h: [0, 0, 1.03], t: [-.1, 0, 0], n: [.2, 0], R: [-.05, .92, .12], L: [-.05, .92, .12], r: [.1, .1, .14], l: [-.06, .1, -.03], b: [0, .92, .3] }], [1, { h: [0, 0, 1.05], t: [-.04, 0, 0], n: [.5, 0], R: [.02, .8, -.35], L: [.02, .8, -.35], r: [.08, .1, .05], l: [-.03, .1, 0], b: [.1, .8, -.5] }]],
    codex: x => { const s = Math.sin(x * 11) * (1 - x), k = clamp((x - .2) / .3, 0, 1); return { quick: 1.4, over: x > .42 ? 0 : Math.PI + Math.PI * E.ease.inOut(clamp(x / .42, 0, 1)), z: 20, at: [0, 9 * s], tilt: [.05, -.7 * s], shut: 1 - 1.05 * k, wide: .5 * k, L: [2, 5 + 7 * k, 14 + 6 * k], R: [2, 3 + 9 * k, 36 - 16 * k], quill: [.2 * k, .7 * k, 1 - 1.3 * k], palm: [0, -.5 * k, -.3 * k], gripL: 0, gripR: .4, nod: .45 * k, dark: .4 * k, leaves: [2 * k, 1.2, 3 * k] }; },   // (as a leaf comes down, from side to side)
    dan: x => { const k = clamp((x - .15) / .35, 0, 1), e = E.ease.inOut(k); return { over: x > .42 ? 0 : Math.PI + Math.PI * E.ease.inOut(clamp(x / .42, 0, 1)), z: 13, at: [0, 0], tilt: [.04 + .5 * e, 0], arms: [3 + e, .6 + 9.4 * e, 10 - 7 * e, 80 - 70 * e, 2 + 80 * e], footL: [-2 + 7 * e, 2.8 + 6 * e, -5 + 4 * e], footR: [-2 - 3 * e, 2.8 + 6 * e, -6 + 5 * e], heel: 88 - 30 * e, nod: .4 * e, jaw: 0, tail: [-6 + 10 * e, 5 * Math.sin(x * 6), 0] }; } },
  wanderer: [[0, { h: [0, 0, 1.03], t: [0, 0, 0], n: [.5, 0], R: [.05, .7, -.5], L: [.05, .7, -.5], r: [.08, .12, 0], l: [-.04, .12, 0], b: [.15, .75, -.6] }], [1, Object.assign({}, DWN_STAND, { n: [.2, 0] })]],
  codex: [[0, Object.assign({}, DWN_CX, { quick: 1.2, wide: .4, nod: .4, dark: .3, L: [3, 11, 18], R: [3, 11, 18] })], [1, Object.assign({}, DWN_CX, { dark: 0 })]],
  dan: [[0, { z: 9, at: [0, 0], tilt: [.75, 0], arms: [5, 9, -3, -20, 70], footL: [4, 8, 0], footR: [-3, 8, 0], heel: 50, nod: .1, jaw: 0, tail: [3, 0, 0] }], [1, DWN_DN]]
});
/** a bone of a heap, as the wind has it: drawn at (x, y) of the screen, turned by a, l long; i: which kind (every fourth a skull) */
function DWN_bone(g, x, y, a, l, i, c) {
  if (i % 4 === 0) { px.disc(g, x, y, l * .52, c.sh); px.disc(g, x - .5, y - .5, l * .44, c.base); px.dot(g, x - l * .12, y - l * .16, c.hi); px.rect(g, x - l * .24, y, Math.max(1, l * .16), Math.max(1, l * .18), c.deep); px.rect(g, x + l * .1, y, Math.max(1, l * .16), Math.max(1, l * .18), c.deep); return; }
  const X = Math.cos(a) * l * .5, Y = Math.sin(a) * l * .4, w = Math.max(1, Math.round(l * .16)); px.line(g, x - X, y - Y + 1, x + X, y + Y + 1, c.deep, w); px.line(g, x - X, y - Y, x + X, y + Y, c.base, w); for (const s of [-1, 1]) { px.dot(g, x + X * s, y + Y * s - 1, c.hi); px.dot(g, x + X * s + s, y + Y * s + 1, c.sh); }
}
const DWN_BONES = 26;
def('landings', 'ossuary', {   // through a heap of bones, that scatters
  touch: .54, at: (D, u, x, k) => k <= 0 || k > .16 ? null : { z: 0 },
  touches(D) { const { h, x, y } = D; DWN_shake(D, 5); h.rig.kick(-7); sfxAt('hnd_bones', h); sfxAt('hnd_bones', h, { pitch: .8, vol: .9 }); sfxAt('thud', h, { vol: .6 }); sfxAt('hnd_burst_clay', h, { vol: .5 }); DWN_dust(x, y, 10, 84, { color: '#cfc4a4' }); P.ring(x, y, 4, 32, '#e8dcc0', .3); D.last = false; }, step(D, dt, u, x, k) { if (k > .5 && !D.last) { D.last = true; sfxAt('hnd_bones', D.h, { vol: .5, pitch: 1.25 }); } },
  stays: 1.6, draw(r, q) {
    const c = WLD_tn(ED.L, '#d8ceb4'), zm = r.view.zoom || 1, t = q.k ? q.t : 0, al = 1 - clamp((q.fade - .55) / .45, 0, 1); if (!q.k) r.shadow(q.x, q.y, 14, .5);
    for (let i = 0; i < DWN_BONES; i++) {   // (each on a way of its own from where it lay in the heap: up, down, one bounce, and still)
      const w = i * 2.39996, lay = i / DWN_BONES, d0 = 12.5 * Math.sqrt(1 - lay), z0 = 1 + 11 * lay, v = 34 + 64 * q.R(i), vz = 60 + 90 * q.R(i + 50), g0 = 420; let z = z0, T = t, d = d0, land = (vz + Math.sqrt(vz * vz + 2 * g0 * z0)) / g0;
      if (T > land) { const T2 = Math.min(T - land, .3), v2 = vz * .34; d += v * land + v * .45 * T2; z = Math.max(0, v2 * T2 - g0 / 2 * T2 * T2); } else { d += v * T; z = z0 + vz * T - g0 / 2 * T * T; }
      const bx = q.x + Math.cos(w) * d, by = q.y + Math.sin(w) * d, a = q.R(i + 90) * 3 + (T < land + .3 ? T * (6 + 9 * q.R(i + 70)) * (i % 2 ? 1 : -1) : 0); r.queue(bx, by, Math.max(0, z), g => { const [x, y] = r.w(bx, by, Math.max(0, z)); px.blend(g, al, 'normal', () => DWN_bone(g, x, y - 1, a, (4.4 + 2.4 * q.R(i + 30)) * zm, i, c)); }, { bias: q.k ? 0 : -1 });
    }
  },
  wanderer: [[0, { h: [-.04, 0, .6], t: [.5, 0, 0], n: [.4, 0], R: [.2, .85, .5], L: [.4, .5, .6], r: [.24, .42, 0], l: [-.16, .4, 0], b: [.2, .6, .8] }], [.14, { h: [-.1, 0, .4], t: [.6, 0, .2], n: [.5, 0], R: [.05, .95, .45], L: [.45, .15, .5], r: [.28, .5, 0], l: [-.16, .5, 0], b: [.1, .7, .75] }, E.ease.outQuad], [.5, { h: [-.08, 0, .46], t: [.45, 0, .2], n: [.05, 0], R: [.05, .95, .4], L: [.4, .45, .2], r: [.28, .48, 0], l: [-.16, .48, 0], b: [.1, .75, .7] }], [1, DWN_STAND]],
  codex: [[0, Object.assign({}, DWN_CX, { quick: 6, z: 13, tilt: [.2, 0], shut: .5, L: [8, 5, 20], R: [8, 6, 17], nod: .4 })], [.16, Object.assign({}, DWN_CX, { quick: 6, z: 10.5, tilt: [.1, 0], shut: -.4, wide: 1.1, L: [6, 16, 26], R: [6, 16, 24], quill: [.2, .9, .4], palm: [.4, -.8, .4], nod: -.2, leaves: [14, 9, 2] }), E.ease.outQuad], [.55, Object.assign({}, DWN_CX, { quick: 3, z: 14, tilt: [.1, 0], shut: -.2, wide: .7, L: [5, 14, 22], R: [5, 14, 21], leaves: [8, 6, 0] })], [1, DWN_CX]],
  dan: [[0, { z: 9, at: [0, 0], tilt: [.7, 0], arms: [6, 7, 1, 6, 50], footL: [3, 7, 0], footR: [-2, 7, 0], heel: 44, nod: .3, jaw: .8, tail: [7, 0, .4] }], [.16, { z: 5.4, at: [0, 0], tilt: [.98, 0], arms: [7, 9, -5, -34, 64], footL: [5, 8, 0], footR: [-3, 8, 0], heel: 56, nod: .35, jaw: 1, tail: [8, 0, .6] }, E.ease.outQuad], [.34, { z: 6, at: [1, 0], tilt: [1, 0], arms: [7, 8.4, -5.4, -36, 60], footL: [5, 8, 0], footR: [-3, 8, 0], heel: 54, nod: .5, look: .4, jaw: 0, tail: [4, 0, .3] }], [.6, { z: 8, at: [0, 0], tilt: [.8, 0], arms: [6, 7, -6, -42, 44], footL: [3, 7, 0], footR: [-2, 7, 0], heel: 44, nod: -.2, look: 0, jaw: .5, tail: [3, 0, .3] }], [1, DWN_DN]]
});
def('landings', 'sky', {   // feet first out of the bottom of a cloud, his cape a sail, and down on his toes
  touch: .7, turn: () => 0, at: (D, u, x, k) => k > 0 ? null : { z: x < .34 ? lerp(D.from * DWN_K.high, 92, x / .34) : 92 * Math.pow(1 - (x - .34) / .66, 1.35) },
  touches(D) { const { h, x, y } = D; h.rig.kick(-3); sfxAt('hnd_body_soft', h, { vol: .5, pitch: 1.2 }); sfxAt('hnd_whoosh', h, { vol: .6, pitch: 1.2 }); P.ring(x, y, 5, 44, '#ffffff', .5); DWN_dust(x, y, 12, 110, { color: '#f0f6ff', drag: 4 }); },
  step(D, dt, u, x, k) { const h = D.h; if (x > .3 && !D.out) { D.out = true; sfxAt('hnd_whoosh', h, { vol: .8 }); for (let i = 0; i < 12; i++) { const a = Math.random() * TAU; P.add({ kind: 'dust', x: h.x + Math.cos(a) * 8, y: h.y + Math.sin(a) * 8, z: 84 + Math.random() * 10, vx: Math.cos(a) * 30, vy: Math.sin(a) * 30, vz: -50 * Math.random(), drag: 2, max: .6, size: 2.2, color: '#ffffff' }); } } if (x > .34 && k <= 0 && Math.random() < dt * 40) P.add({ kind: 'dust', x: h.x + (Math.random() - .5) * 8, y: h.y + (Math.random() - .5) * 8, z: h.z + 16 + Math.random() * 14, vz: 26, drag: 1.4, max: .5, size: 1.6, color: '#f4faff' }); },
  stays: 1.2, shaft: '#fff0c0', draw(r, q) {
    const tl = MOV_tall(r.view), s = r.view.scale, open = q.k ? .5 + q.fade : clamp((q.x01 - .4) * .8, 0, .5), al = (q.k ? .4 * (1 - q.fade) : clamp(q.x01 * 6, 0, 1) * (1 - 1.2 * open)), z = 88 + (q.k ? 0 : 4 * Math.sin(q.x01 * 5)); if (al <= 0) return;
    r.queue(q.x, q.y, 0, g => px.blend(g, .92 * al, 'normal', () => { for (const [dx, dz, w, h, c] of [[-13, 0, 13, 6, '#b8cbe8'], [13, 1, 14, 6, '#b8cbe8'], [0, 3, 17, 8, '#c8d8f0'], [-9, 6, 12, 7, '#e4eefc'], [10, 7, 12, 7, '#e4eefc'], [0, 10, 14, 8, '#ffffff'], [-19, 5, 8, 4, '#e4eefc'], [20, 6, 7, 4, '#ffffff']]) { const [x, y] = r.w(q.x, q.y, (z + dz) * tl), k = dx * (1 + open * 1.4); px.ell(g, x + k * s, y, w * s * (1 - open * .4), h * s * (1 - open * .3), c); } }), { emissive: true, bias: 30 });   // (before him: he drops out of its belly)
  },
  fall: { wanderer: [[0, { h: [0, 0, 1.04], t: [0, 0, 0], n: [.2, 0], R: [0, .3, .95], L: [0, .3, .95], r: [.03, .06, 0], l: [-.03, .06, 0], b: [0, .2, 1] }], [.5, { h: [0, 0, 1.04], t: [.02, 0, 0], n: [.35, 0], R: [-.05, .72, .72], L: [-.05, .72, .72], r: [.03, .06, 0], l: [-.03, .06, 0], b: [-.05, .6, .8] }], [1, { h: [0, 0, 1], t: [.08, 0, 0], n: [.45, 0], R: [-.05, .92, .42], L: [-.05, .92, .42], r: [.1, .1, .02], l: [-.06, .1, 0], b: [-.05, .9, .5] }]],
    codex: x => { const k = clamp((x - .3) / .25, 0, 1); return { quick: 3, z: 20, tilt: [-.05, .12 * Math.sin(x * 9) * k], shut: .9 - 1.3 * k, wide: 1.3 * k, L: [1, 5 + 12 * k, 30 + 2 * k], R: [1, 5 + 12 * k, 30 + 2 * k], quill: [0, .8 * k, 1 - .6 * k], palm: [0, -.8 * k, .8], gripL: 0, gripR: .8, nod: .4 * k, leaves: [4 * k, 3, 9 * k] }; },   // (its covers wide, a sail)
    dan: x => { const k = clamp((x - .3) / .25, 0, 1); return { z: 13, at: [0, 0], tilt: [.2 + .3 * k, 0], arms: [1, 3 + 8 * k, 10 - 4 * k, 70 - 40 * k, 10 + 74 * k], footL: [1 + 3 * k, 3 + 3 * k, -5 + 3 * k], footR: [-1 - 2 * k, 3 + 3 * k, -6 + 4 * k], heel: 70 - 20 * k, nod: .4 * k, jaw: .4, tail: [9 * k, 0, .5] }; } },
  wanderer: [[0, { h: [0, 0, .98], t: [.1, 0, 0], n: [.4, 0], R: [-.05, .95, .3], L: [-.05, .95, .3], r: [.1, .12, 0], l: [-.06, .12, 0], b: [-.05, .92, .4] }], [.3, { h: [-.04, 0, .7], t: [.4, 0, 0], n: [.2, 0], R: [-.2, .95, .02], L: [-.2, .95, .02], r: [.2, .16, 0], l: [-.12, .16, 0], b: [-.25, .95, .1] }, E.ease.outQuad], [1, DWN_STAND]],
  codex: [[0, Object.assign({}, DWN_CX, { quick: 3, z: 20, wide: 1.1, shut: -.35, L: [2, 16, 24], R: [2, 16, 24], leaves: [6, 3, 4] })], [.35, Object.assign({}, DWN_CX, { quick: 3, z: 15.5, wide: .8, shut: -.1, tilt: [.2, 0], L: [2, 15, 15], R: [2, 15, 15], nod: .2, leaves: [6, 3, 1] })], [1, DWN_CX]],
  dan: [[0, { z: 12, at: [0, 0], tilt: [.5, 0], arms: [2, 10, 4, 24, 82], footL: [3, 6, 0], footR: [-2, 6, 0], heel: 42, nod: .3, jaw: .4, tail: [8, 0, .4] }], [.3, { z: 7.4, at: [0, 0], tilt: [.85, 0], arms: [2, 10, -3, -14, 86], footL: [4, 7, 0], footR: [-3, 7, 0], heel: 50, nod: 0, jaw: .2, tail: [4, 0, .2] }], [1, DWN_DN]]
});
def('landings', 'aqueduct', {   // into standing water: a crown of it thrown up round him, and shaken off
  touches(D) { const { h, x, y } = D; DWN_shake(D, 4); h.rig.kick(-7); sfxAt('hnd_body_water', h); sfxAt('hnd_body_water', h, { pitch: .7, vol: .7 }); sfxAt('thud', h, { vol: .4 }); for (let i = 0; i < 26; i++) { const a = Math.random() * TAU, v = 30 + Math.random() * 80; P.add({ kind: 'bit', x: x + Math.cos(a) * 8, y: y + Math.sin(a) * 8, z: 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 90 + Math.random() * 130, g: 440, max: .6 + Math.random() * .3, size: Math.random() < .4 ? 2 : 1, color: Math.random() < .5 ? '#dff4ff' : '#7fc4ee', hot: '#ffffff' }); } D.shook = 0; },
  step(D, dt, u, x, k) { if (k > .5 && k < .86 && !D.over && Math.random() < dt * 90) { const h = D.h, a = Math.random() * TAU; P.add({ kind: 'bit', x: h.x, y: h.y, z: 14 + Math.random() * 10, vx: Math.cos(a) * 90, vy: Math.sin(a) * 90, vz: 30 + Math.random() * 40, g: 380, max: .35, size: 1, color: '#cfeeff' }); if (!D.shook) { D.shook = 1; sfxAt('hnd_struggle', h, { vol: .4, pitch: 1.4 }); } } },
  stays: 1.8, draw(r, q) {
    const c = WLD_tn(ED.L, '#4a8ac0'), al = 1 - clamp((q.fade - .45) / .55, 0, 1), n = 18, H = q.k ? DWN_bump(.12 + q.t / .4) : 0;
    r.decal(g => { px.blend(g, al * .9, 'normal', () => { px.poly(g, r.groundPts(q.x, q.y, 19, 26), c.deep); px.poly(g, r.groundPts(q.x, q.y, 17.4, 26), c.sh); px.poly(g, r.groundPts(q.x - 1.5, q.y - 1, 12, 22), c.base); }); if (q.k) for (let i = 0; i < 3; i++) { const u = (q.t - i * .16) / .8; if (u > 0 && u < 1) r.groundRing(q.x, q.y, 4 + 15 * u, '#dff4ff', .9 * (1 - u) * al); } else r.groundRing(q.x, q.y, 6 + 10 * ((game.time * .8) % 1), '#a8d8f4', .5); });
    if (H > .03) for (const back of [true, false]) r.queue(q.x, q.y, 0, g => {   // (the crown: a sheet of it all round him with a ragged rim, thrown outward as it falls; its far half first)
      const R0 = 10 + 9 * q.t, rim = i => (i % 2 ? .52 + .2 * q.R(i) : .85 + .5 * q.R(i)) * 15 * H, at = (i, f) => { const a = i / n * TAU, R1 = R0 + 4.5 * f; return r.w(q.x + Math.cos(a) * R1, q.y + Math.sin(a) * R1, rim(i % n) * f); };
      for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU, far = Math.cos(a) * r.view.fx + Math.sin(a) * r.view.fy < 0; if (far !== back) continue; const p = at(i, 0), w = at(i + 1, 0), t0 = at(i, 1), t1 = at(i + 1, 1), m0 = at(i, .5), m1 = at(i + 1, .5); px.blend(g, back ? .8 : .5, 'normal', () => { px.poly(g, [p, w, t1, t0], i % 2 ? c.lt : c.base); px.poly(g, [p, w, m1, m0], c.lt); }); px.blend(g, .95, 'normal', () => { px.line(g, t0[0], t0[1], t1[0], t1[1], '#f4fcff'); if (i % 2 === 0) px.rect(g, t0[0] - 1, t0[1] - 2 - 3 * H, 2, 2, '#ffffff'); }); }
    }, { bias: back ? -7 : 7 });
  },
  wanderer: k => { const q = k > .46 && k < .86 ? Math.sin((k - .46) / .4 * TAU * 2.5) * DWN_bump((k - .46) / .4) : 0, P0 = DWN_key([[0, { h: [-.04, 0, .56], t: [.4, 0, 0], n: [.4, 0], R: [.1, .8, .6], L: [.15, .8, .6], r: [.24, .32, 0], l: [-.16, .3, 0], b: [.1, .7, .75] }], [.14, { h: [-.12, 0, .36], t: [.82, 0, 0], n: [.4, 0], R: [-.3, .85, .55], L: [-.3, .85, .55], r: [.3, .4, 0], l: [-.2, .38, 0], b: [-.35, .7, .65] }, E.ease.outQuad], [.42, { h: [-.1, 0, .44], t: [.7, 0, 0], n: [.35, 0], R: [-.2, .9, .2], L: [-.2, .9, .2], r: [.3, .38, 0], l: [-.2, .36, 0], b: [-.3, .85, .3] }], [.6, { h: [-.06, 0, .8], t: [.4, 0, 0], n: [.5, 0], R: [.05, .7, -.5], L: [.05, .7, -.5], r: [.14, .3, 0], l: [-.12, .28, 0], b: [.1, .7, -.6] }], [.84, { h: [-.04, 0, .86], t: [.3, 0, 0], n: [.4, 0], R: [.05, .65, -.55], L: [.05, .65, -.55], r: [.14, .28, 0], l: [-.1, .26, 0], b: [.1, .7, -.6] }], [1, DWN_STAND]], k); P0.t = [P0.t[0], P0.t[1], P0.t[2] + .85 * q]; P0.n = [P0.n[0], P0.n[1] + .35 * q]; return P0; },   // (shaken off him, head last)
  codex: k => { const q = k > .4 && k < .86 ? Math.sin((k - .4) / .46 * TAU * 3) * DWN_bump((k - .4) / .46) : 0; return Object.assign(rowAt([[0, Object.assign({}, DWN_CX, { quick: 6, z: 14, shut: .3, tilt: [.1, 0] })], [.14, Object.assign({}, DWN_CX, { quick: 6, z: 9, shut: -.3, wide: .9, tilt: [.3, 0], L: [3, 15, 24], R: [3, 15, 24], palm: [0, -.7, .7], leaves: [10, 8, 4] })], [.42, Object.assign({}, DWN_CX, { quick: 4, z: 15, shut: .3, tilt: [.35, 0], L: [4, 10, 12], R: [4, 10, 12], nod: .5 })], [.84, Object.assign({}, DWN_CX, { quick: 4, z: 18, shut: .1, tilt: [.2, 0], nod: .3 })], [1, DWN_CX]], k), { cock: .5 * q, turn: .5 * q, add: { shut: .3 * Math.abs(q) } }); },
  dan: k => { const q = k > .36 && k < .9 ? Math.sin((k - .36) / .54 * TAU * 3.5) * DWN_bump((k - .36) / .54) : 0; return Object.assign(rowAt([[0, { z: 9, at: [0, 0], tilt: [.6, 0], arms: [5, 7, 2, 10, 60], footL: [2, 7, 0], footR: [-2, 7, 0], heel: 44, nod: .2, jaw: .7, tail: [6, 0, .4] }], [.14, { z: 4.8, at: [0, 0], tilt: [1, 0], arms: [6, 8, -7, -50, 50], footL: [4, 8, 0], footR: [-2, 8, 0], heel: 56, nod: .4, jaw: .5, tail: [6, 0, .4] }], [.36, { z: 9.5, at: [0, 0], tilt: [.85, 0], arms: [4, 5, -7, -56, 24], footL: [2, 6, 0], footR: [-2, 6, 0], heel: 42, nod: .5, jaw: .1, tail: [4, 0, .6] }], [.88, { z: 11, at: [0, 0], tilt: [.75, 0], arms: [4, 5, -6, -46, 26], footL: [1, 5.6, 0], footR: [-1, 5.6, 0], heel: 38, nod: .3, jaw: .1, tail: [3, 0, .6] }], [1, DWN_DN]], k), { roll: .3 * q, look: .9 * q, dark: k > .36 && k < .86 ? .8 : 0 }); }   // (as a dog does, from the head back)
});
const DWN_ROCKS = 6;
def('landings', 'cavern', {   // out from under a fall of rock: down, over his shoulder and up, and it comes down where he was
  touch: .5, way(D) { DWN_clear(D, 40); D.run = Math.min(34, D.room); }, at(D, u, x, k) { const s = k > 0 ? D.run * (1 - E.ease.outQuad(Math.min(1, k / .66))) : D.run, [px0, py0] = DWN_off(D, -s); return { x: px0, y: py0 }; },
  touches(D) { const h = D.h; DWN_shake(D, 3); h.rig.kick(-5); sfxAt('hnd_body_stone', h, { vol: .8 }); sfxAt('hnd_pillar_go', h, { vol: .6 }); DWN_dust(h.x, h.y, 6, 80, { color: '#8a7c6c' }); D.hit = 0; },
  step(D, dt, u, x, k) { if (k <= 0) return; const t = D.since = (D.since || 0) + dt; for (let i = D.hit; i < DWN_ROCKS; i++) { if (t < .1 + i * .055) break; D.hit = i + 1; const [rx, ry] = DWN_off(D, -D.run + (E.hash2(i, 5) - .5) * 20, (E.hash2(i, 11) - .5) * 22); DWN_shake(D, i ? 2 : 4); sfxAt(i % 2 ? 'hnd_earth' : 'hnd_pillar_land', { x: rx, y: ry }, { vol: i ? .5 : .6, pitch: 1 + .1 * i }); if (i % 2 === 0) DWN_dust(rx, ry, 5, 90, { color: '#8a7c6c', size: 1.5, max: .36 }); P.bits(rx, ry, 2, 6, ['#8a7c6c', '#5e5448', '#a89a86']); } },
  stays: 2.2, shaft: '#d8b890', draw(r, q) {
    const c = WLD_tn(ED.L, '#7e7264'), run = q.run === undefined ? 34 : q.run, al = 1 - clamp((q.fade - .6) / .4, 0, 1), zm = r.view.zoom || 1, W = (f, s) => [q.x + Math.cos(q.a) * f - Math.sin(q.a) * s, q.y + Math.sin(q.a) * f + Math.cos(q.a) * s]; if (al <= 0) return;
    for (let i = 0; i < DWN_ROCKS; i++) { const T = .1 + i * .055, t = q.k ? q.t : (q.x01 - 1) * .5, [rx, ry] = W(-run + (E.hash2(i, 5) - .5) * 20, (E.hash2(i, 11) - .5) * 22), z = t >= T ? 0 : Math.min(400, 150 * (T - t) + 700 * (T - t) * (T - t)), R = (5.4 + 3.6 * E.hash2(i, 3)) * zm; if (z > 180) continue; r.shadow(rx, ry, R / zm, .5 * clamp(1 - z / 180, 0, 1) * al);
      r.queue(rx, ry, z, g => { const [x, y] = r.w(rx, ry, z * MOV_tall(r.view)), P1 = []; for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + i, d = R * (.8 + .34 * E.hash2(i, j + 20)); P1.push([x + Math.cos(a) * d, y - R * .62 + Math.sin(a) * d * .82]); } px.blend(g, al, 'normal', () => { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) px.poly(g, P1.map(p => [p[0] + dx, p[1] + dy]), '#1a1420'); px.poly(g, P1, c.sh); px.poly(g, P1.map(p => [lerp(x - R * .16, p[0], .74), lerp(y - R * .8, p[1], .7)]), c.base); px.poly(g, P1.slice(4, 8).map(p => [lerp(x - R * .3, p[0], .5), lerp(y - R * .95, p[1], .4)]), c.lt); }); });
    }
  },
  rolls: k => k < .56 ? clamp(k / .54, .001, .999) : 0,   // (over the shoulder: the roll he dodges with)
  wanderer: [[0, { h: [0, 0, .6], t: [.8, 0, 0], n: [.5, 0], R: [.4, .5, -.3], L: [.5, .5, -.5], r: [.2, .2, 0], l: [-.2, .2, 0], b: [.3, .9, .1] }], [.56, { h: [0, 0, .5], t: [.7, 0, 0], n: [.3, 0], R: [.2, .7, -.4], L: [.4, .6, -.6], r: [.3, .26, 0], l: [-.2, .24, 0], b: [.2, .95, 0] }], [.76, { h: [-.02, .04, .7], t: [.3, .1, -.9], n: [-.1, .3], R: [-.3, .8, .05], L: [.3, .8, .1], r: [.3, .3, 0], l: [-.26, .28, 0], b: [-.3, .85, .3] }, E.ease.outQuad], [1, DWN_STAND]],
  codex: k => { const a = clamp(k / .56, 0, 1), f = clamp((k - .76) / .24, 0, 1), b = clamp((k - .5) / .2, 0, 1); return rowMix({ quick: 6, over: a < 1 ? TAU * E.ease.inOut(a) : 0, z: 15 - 4 * DWN_bump(a), shut: .92 - 1.1 * b, wide: .5 * b, tilt: [.2, .1 * b], L: [3, 6 + 8 * b, 16 + 4 * b], R: [3, 6 + 8 * b, 16], look: -.9 * b, turn: -.6 * b, nod: -.2 * b, gripR: 1, quill: [.3, .7, .4], leaves: [-4 + 10 * b, 9, 0] }, DWN_CX, E.ease.inOut(f)); },
  dan: k => { const a = clamp(k / .56, 0, 1), f = clamp((k - .76) / .24, 0, 1), b = clamp((k - .5) / .2, 0, 1), s = Math.sin(a * Math.PI); return rowMix({ z: 7 + 6 * s, at: [0, 0], tilt: [1.05 - .4 * b, 0], arms: [8 - 6 * a, 5, -4 - 4 * a, -30 - 20 * a, 20 + 40 * b], footL: [-8 + 10 * a, 5, 3 * s], footR: [-6 + 5 * a, 5.6, 4 * s], heel: 60 - 20 * a, nod: -.3, look: -1 * b, turn: -.7 * b, jaw: .3 + .6 * b, tail: [6 * s + 3, 6 * b, .7] }, DWN_DN, E.ease.inOut(f)); }   // (it bounds out of it, and hisses back at it)
});

/* ---------- 4. a portal: he steps in, and out ---------- */
/** Room for both feet, not just the centre of the oval. Test the tiles a hero's circle
 * actually meets so a straight path along a wall remains a good way through. */
function DWN_footing(L0, x, y, r) {
  const t = L0.map.T || T16;
  for (let j = Math.floor((y - r) / t); j <= Math.floor((y + r) / t); j++) for (let i = Math.floor((x - r) / t); i <= Math.floor((x + r) / t); i++) {
    const dx = x - clamp(x, i * t, (i + 1) * t), dy = y - clamp(y, j * t, (j + 1) * t);
    if (dx * dx + dy * dy < r * r - 1e-6 && !PTY_open(L0, (i + .5) * t, (j + .5) * t)) return false;
  }
  return !MOV_solidAt(L0, x, y, r);
}
/** The usual stride ahead first. Turn the same stride around a wall, pit or post before
 * taking a shorter step. No camera or dice decide where the party will come back. */
function DWN_portalSpot(L0, h) {
  const r = h.r || 5;
  for (const reach of [18, 14, 10]) {
    for (let i = 0; i < 16; i++) {
      const a = h.facing + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 8, dx = Math.cos(a), dy = Math.sin(a);
      const x = h.x + dx * reach, y = h.y + dy * reach;
      if (!DWN_footing(L0, x, y, r) || (L0.exit && d2(x, y, L0.exit.x, L0.exit.y) < 21 * 21)) continue;
      let open = true;
      for (let k = 2; k < reach; k += 2) if (!DWN_footing(L0, h.x + dx * k, h.y + dy * k, r)) { open = false; break; }
      if (open) return { x, y, t: 0 };
    }
  }
  return null;
}
/** How far his feet can go that way. Leave the waystone for a deliberate step. */
function DWN_portalRoom(L0, pt, dx, dy) {
  let far = 0;
  for (let d = 1; d <= 21; d++) {
    const x = pt.x + dx * d, y = pt.y + dy * d;
    if (!DWN_footing(L0, x, y, 5) || (L0.exit && d2(x, y, L0.exit.x, L0.exit.y) < 13 * 13)) break;
    far = d;
  }
  return far;
}
/** the side of portal pt he goes in or comes out by: s, -1 or 1 along the picture's own right (u, over the ground), the one he is on, or where there is room; far: how much */
function DWN_side(pt, x, y, L0) {
  const v = game.view, l = Math.hypot(v.ax, v.ay) || 1, u = [v.ax / l, v.ay / l], d = (x - pt.x) * u[0] + (y - pt.y) * u[1];
  const room = q => DWN_portalRoom(L0, pt, u[0] * q, u[1] * q);
  let s = d < -1 ? -1 : 1, far = room(s);
  if (far < 15) { const other = room(-s); if (other > far) { s = -s; far = other; } }
  // A narrow bridge may have no room in either screen direction. Step along it instead.
  if (far < 6) {
    const angle = Math.atan2(u[1], u[0]);
    for (const turn of [1, -1, 2, -2, 3, -3]) {
      const a = angle + turn * Math.PI / 4, reach = DWN_portalRoom(L0, pt, Math.cos(a), Math.sin(a));
      if (reach >= 6) return { s, u: [s * Math.cos(a), s * Math.sin(a)], far: reach };
    }
  }
  return { s, u, far };
}
/** hero h goes in at portal pt, then then() */
function DWN_through(h, pt, then) {
  const L0 = ED.L, K = DWN_K, { s, u, far } = DWN_side(pt, h.x, h.y, L0), x0 = h.x, y0 = h.y, t0 = game.time, a = Math.atan2(-u[1] * s, -u[0] * s); let t = 0, went = false; h.vx = h.vy = 0; h.dodgeT = 0;
  startAction(h, { name: 'portalin', placed: true, cancel: false, interrupt: false, noDown: true, quiet: true, moveK: 0, face: a, pt, side: s, rig: { through: .001 }, update(dt) {
    this.t += dt; t += dt * (DWN_pressed(h, t0) ? 2 : 1); h.vx = h.vy = 0; h.traction = 0; h.drift = null; h.inv = Math.max(h.inv, .3); const x = clamp(t / K.step, 0, 1), d = lerp(clamp(far, 4, 11), -15, E.ease.inOut(clamp((x - .22) / .78, 0, 1))) * s, q = E.ease.outQuad(clamp(x / .3, 0, 1));
    h.x = lerp(x0, pt.x + u[0] * d, q); h.y = lerp(y0, pt.y + u[1] * d, q); this.rig = { through: Math.max(x, .001) };
    if (x >= 1 && !went) { went = true; if (ED.L === L0) then(); }
    return t < K.step + 1.2;   // (gone: the place it leads to takes him; and where nothing does he is back where he was)
  }, end() { if (ED.L === L0) { h.x = x0; h.y = y0; } } });
}
/** where hero h's stick points, on the ground */
function DWN_stick(h) { const K = heroInput(h); if (!K) return [0, 0]; if (K.worldMove) return K.worldMove; const m = K.move(); return game.view.screenDirToGround(m[0], m[1]); }
/** hero h comes out of portal pt: sideways to the eye, as he went in, then to where he stands now (own: his own place, a seat's round player 1's), else a step from the portal, on the side he walks to where the key he
 *  went in with is still down: it takes him on, not back in. wait: s, for the next of a party */
function DWN_out(h, pt, o = {}) {
  const L0 = ED.L, m = DWN_stick(h), at = DWN_side(pt, o.own ? h.x : pt.x + m[0] * 9, o.own ? h.y : pt.y + m[1] * 9, L0), { s, u } = at, step = at.far < 6 ? 0 : Math.min(at.far, 16), ex = pt.x + u[0] * step * s, ey = pt.y + u[1] * step * s, x1 = o.own ? h.x : ex, y1 = o.own ? h.y : ey, K = DWN_K, a = Math.atan2(u[1] * s, u[0] * s), far = Math.hypot(x1 - ex, y1 - ey), walk = far / 90, b = Math.atan2(y1 - ey, x1 - ex);
  let t = -(o.wait || 0), said = false; h.inv = Math.max(h.inv, 1); h.facing = h.aim = a; h.x = pt.x; h.y = pt.y; h.DWN_shy = true;
  startAction(h, { name: 'portalout', placed: true, arrives: true, cancel: false, interrupt: false, noDown: true, quiet: true, moveK: 0, face: a, pt, side: s, rig: { through: .999 }, update(dt) {
    this.t += dt; t += dt; h.vx = h.vy = 0; h.traction = 0; const k = clamp(t / K.step, 0, 1), w = far > 1 ? clamp((t - K.step) / walk, 0, 1) : 1, d = lerp(-9, step, k * (1.6 - .6 * k)) * s;
    if (t > 0 && !said) { said = true; P.ring(pt.x, pt.y, 3, 22, '#8ab4ff', .45); P.glints(pt.x, pt.y, 12, 8, '#bff6ff', 16); sfxAt('warp', h, { vol: .3, pitch: 1.25 }); }
    if (k < 1) { h.x = pt.x + u[0] * d; h.y = pt.y + u[1] * d; this.rig = { through: Math.max(.999 - k, .001), expr: 'wince' }; return true; }
    this.pt = null; h.x = lerp(ex, x1, w); h.y = lerp(ey, y1, w); if (w < 1) { this.face = b; this.rig = { vx: Math.cos(b) * 90, vy: Math.sin(b) * 90, expr: 'wince' }; return true; }
    const e = clamp((t - K.step - walk) / K.out, 0, 1); this.rig = { emerges: Math.max(1 - e, .001), expr: 'wince' }; this.free = this.cancel = true; return e < 1;   // (a hand up against the light, blinking: his to end)
  }, end() { if (this.pt) { h.x = x1; h.y = y1; } } });
}
/** a party (every hero, player 1 first) comes out of it, one after another; it draws in behind them where `shut` */
function DWN_partyOut(pt, shut) { const H = ED.heroes; H.forEach((h, k) => DWN_out(h, pt, { own: k > 0, wait: k * .16 })); if (shut) ED.L.DWN_shut = { x: pt.x, y: pt.y, t: .55 + (H.length - 1) * .16 }; }
/** who walks into portal pt now, within d of it: the nearest standing hero whom it has not just let out (h.DWN_shy). One who has come out of it is not taken again until he has left it: out of its reach with the
 *  stick at rest, or well away; for the key that took him in is often still down. Nor, while the town is glad of him (56b-town-life.js), one who only runs through it on his way: who wants to go back stops in it */
function DWN_taker(pt, d) {
  const W = ED.L.TWL, glad = !!(W && W.C && W.C.on); let best = null;
  for (const h of standing()) {
    const q = Math.hypot(h.x - pt.x, h.y - pt.y);
    if (q < d && DWN_gripped(h)) h.DWN_shy = true;   // he was pulled through it. Wait for him to leave it as on arrival.
    if (!h.DWN_shy && !HLD_in(h) && q < d && !(glad && !(h.DWN_stays >= DWN_K.stays))) { d = q; best = h; }
  }
  return best;
}
BUS.on('step', ({ dt, L: L0 }) => { for (const h of ED.heroes) h.DWN_stays = L0 && L0.portal && Math.hypot(h.vx, h.vy) < 12 && Math.hypot(h.x - L0.portal.x, h.y - L0.portal.y) < 10 ? (h.DWN_stays || 0) + dt : 0; }, 'global');
BUS.on('step', ({ L: L0 }) => { for (const h of ED.heroes) if (h.DWN_shy && !(h.act && h.act.pt)) { const p = L0 && L0.portal, d = p ? Math.hypot(h.x - p.x, h.y - p.y) : 99; if (d > 26 || (d > 12 && Math.hypot(...DWN_stick(h)) < .1)) h.DWN_shy = false; } }, 'global');
/** the oval of portal pt on the picture: [the x and the y of its middle, its size: it is 12 of them high from there, 7 wide]. It hangs a little over the floor, grow (0 to 1) of its own size; round whoever steps through it opens
 *  from the floor to over his head (Codex, who floats, would come out of thin air above it), and closes again behind him */
function DWN_oval(r, pt, grow = 1) {
  const [x, y] = r.w(pt.x, pt.y, 14 * grow), s = (r.view.zoom || 1) * grow; let k = 0, tall = 0; for (const h of ED.heroes) { const a = h.act && h.act.pt; if (!a || Math.hypot(a.x - pt.x, a.y - pt.y) > 1 || !h.rigState) continue; k = Math.max(k, clamp((+h.rigState.through || 0) * 3, 0, 1)); const J = h.rig && h.rig.J; tall = Math.max(tall, (h.head || 26) + 3, J && J.head ? J.head[2] + 8 : 0); }
  if (!(k > 0)) return [x, y, s]; k = E.ease.inOut(k); const [, y0] = r.w(pt.x, pt.y, 0), [, y1] = r.w(pt.x, pt.y, tall * MOV_tall(r.view)); return [x, lerp(y, (y0 + y1) / 2, k), lerp(s, Math.max(s, (y0 - y1) / 2 / 11), k)];
}
/** a portal that has done its work draws in and is gone: L.DWN_shut */
BUS.on('step', ({ dt, L: L0 }) => { const q = L0 && L0.DWN_shut; if (q && (q.t -= dt) <= 0) L0.DWN_shut = null; }, 'global');
BUS.on('draw', ({ r, L: L0 }) => { const e = L0 && L0.DWN_way; if (e) DWN_shaft(r, e, E.ease.inOut(e.way)); }, 'global');
BUS.on('draw', ({ r, L: L0 }) => { const q = L0 && L0.DWN_shut; if (q) drawPortal({ x: q.x, y: q.y, t: q.t }, r, false); }, 'global');

/* ---------- 5. the line of light ---------- */
/** the view a body is drawn in while it is drawn into the line: narrower with k (0 to 1), and taller */
function DWN_thin(view, k) { const v = E.charView(view), V = Object.create(v), n = 1 - .93 * Math.pow(k, 1.4); V.ax = v.ax * n; V.ay = v.ay * n; V.bx = v.bx * n; V.by = v.by * n; V.bz = v.bz * (1 + .42 * k * k); V.scale = v.scale * (1 - .62 * k * k); return V; }
/** how much of it a monster or an illusion is drawn into: what its fade leaves of it, while it blinks (not the dark's fade, nor an illusion's shimmer) */
const DWN_thinOf = m => DWN_on() && m.alive && m.fade !== undefined && (m.MON_bl || m.bosVanish || m.thins) ? clamp(1 - m.fade, 0, 1) : 0;
/** the line itself at (x, y, z), k: as DWN_thin's; tall: how high whoever it is stands. It stands on the floor as he goes into it, and is drawn up out of sight after him */
function DWN_line(r, x, y, z, k, color, tall = 26) {
  if (k <= .12) return; const up = E.ease.inQuad(clamp((k - .72) / .28, 0, 1)), H = tall * (1.1 + 1.6 * k), z0 = z + H * .9 * up, z1 = z + H, a = Math.min(1, (k - .12) * 2.2);
  r.queue(x, y, 0, g => { const tl = MOV_tall(r.view), [x0, y0] = r.w(x, y, z0 * tl), [, y1] = r.w(x, y, z1 * tl), n = 6, zm = Math.max(1, Math.round(r.view.zoom || 1)); px.glow(g, 1);
    px.blend(g, 1, 'add', () => { for (const [w, c, b] of [[4 * zm + 1, color, .3], [2 * zm + 1, color, .7], [zm, '#ffffff', 1]]) for (let i = 0; i < n; i++) { const p = Math.round(lerp(y0, y1, i / n)), q = Math.round(lerp(y0, y1, (i + 1) / n)); px.rect(g, Math.round(x0 - w / 2), q, w, p - q, DWN_dim(c, a * b * (1 - .85 * i / n))); } }); }, { emissive: true, bias: 1 });
  L.add(x, y, z + 12, 46, .9 * a * (1 - up), { color });
}
/** hero h is there: out of the line of light, on the spot he stands on (a rival back in versus), the same for every hero */
function DWN_appear(h, color = DWN_LIGHT) {
  const secs = DWN_K.line; h.vx = h.vy = 0; sfxAt('warp', h, { vol: .5, pitch: 1.1 });
  startAction(h, { name: 'dropin', arrives: true, placed: true, cancel: false, interrupt: false, moveK: 0, lineC: color, rig: { thin: 1 }, update(dt) {
    this.t += dt; h.vx = h.vy = 0; const x = clamp(this.t / secs, 0, 1), k = 1 - E.ease.outQuad(clamp(x / .62, 0, 1)); h.inv = Math.max(h.inv, .2);
    if (x > .4 && !this.said) { this.said = true; P.ring(h.x, h.y, 3, 26, color, .35); P.glints(h.x, h.y, 14, 8, DWN_WHITE, 14); h.rig.kick(4); }
    this.rig = k > .002 ? { thin: k, pose: 'crouch' } : { pose: x < .85 ? 'crouch' : null, expr: 'angry' }; if (x > .8 && !DWN_auto(h)) this.free = this.cancel = true; return x < 1;
  } });
}

/* ---------- the moves his body wears of it (18-characters.js, one row a move), and the Wanderer's own poses of them ---------- */
E.ACTIONS.leapIn = { word: v => ({ all: clamp(v, 1e-4, .9999) }), beats: [['gather', .26], ['spring', .3], ['dive', .44]], rank: 'move', fade: .05, out: .08, pose(J, w, rig, A) { DWN_person(J, rig, DWN_key(DWN_LEAP.wanderer, A.all), DWN_row(DWN_OVER, A.all)); } };
E.ACTIONS.fallIn = { word: v => ({ all: clamp(v, 1e-4, .9999) }), beats: [['falls', 1]], rank: 'move', fade: .001, out: .03, pose(J, w, rig, A) { const S = REG.landings[A.s.landAs] || REG.landings.crypt; DWN_person(J, rig, DWN_key(S.fall && S.fall.wanderer || DWN_FALL.wanderer, A.all), (S.turn || DWN_over)(A.all)); } };
E.ACTIONS.landIn = { word: v => ({ all: clamp(v, 1e-4, .9999) }), beats: [['lands', 1]], rank: 'move', fade: .02, out: .12, instead: ['air'], pose(J, w, rig, A) { const S = REG.landings[A.s.landAs] || REG.landings.crypt, K = S.wanderer; DWN_person(J, rig, DWN_key(typeof K === 'function' ? K(A.all, rig.t, A.s, rig) : K, A.all), 0); } };
// a step through a portal, x how far in he is: a hand ahead of him into the light, then the shoulder after it, the blade kept back; and out of it the same way round. Then a hand up against the light
const DWN_THRU = {
  wanderer: [[0, Object.assign({}, DWN_STAND, { t: [.12, 0, .4] })], [.32, { h: [.04, 0, .92], t: [.2, 0, 1.05], n: [.05, 0], L: [.12, .97, .14], R: [-.1, .72, -.55], r: [-.3, .1, .02], l: [.4, .1, .06], b: [-.85, .1, -.35] }, E.ease.outQuad], [.7, { h: [.12, 0, .9], t: [.3, 0, 1.25], n: [0, 0], L: [.1, .98, .1], R: [-.1, .75, -.5], r: [.34, .1, .12], l: [-.12, .1, 0], b: [-.9, .1, -.25] }], [1, { h: [.12, 0, .94], t: [.2, 0, 1], n: [.05, 0], L: [.2, .9, 0], R: [-.1, .7, -.6], r: [.36, .1, 0], l: [-.34, .1, .1], b: [-.3, .3, -.9] }]],
  codex: [[0, Object.assign({}, DWN_CX, { quick: 3 })], [.32, Object.assign({}, DWN_CX, { quick: 5, tilt: [.2, 0], shut: .55, L: [16, 3, 22], R: [-4, 6, 18], quill: [-.7, .2, .5], palm: [1, 0, .2], gripR: 1, turn: .3, leaves: [-3, 1, 0] })], [1, Object.assign({}, DWN_CX, { quick: 5, tilt: [.35, 0], shut: .8, L: [17, 2, 22], R: [-6, 5, 18], quill: [-.8, .1, .4], palm: [1, 0, .2], gripR: 1, turn: .2, leaves: [-6, 0, 0] })]],
  dan: [[0, DWN_DN], [.32, { z: 11, at: [1, 0], tilt: [.8, 0], armL: [9, 2.4, 0, 6, 6], armR: [2, 5, -6, -50, 40], footL: [4, 4, 1.5], footR: [-4, 4.4, 0], heel: 40, nod: -.4, jaw: .1, tail: [-3, 0, .2] }], [1, { z: 11, at: [3, 0], tilt: [.95, 0], armL: [9, 2, -1, 0, 4], armR: [4, 5, -6, -50, 40], footL: [-3, 4, 0], footR: [5, 4.4, 1.5], heel: 44, nod: -.5, jaw: .1, tail: [-6, 0, .2] }]]
};
const DWN_EMERGE = {
  wanderer: x => { const s = Math.min(1, x * 2.2); return DWN_mix(DWN_STAND, { h: [-.03, 0, .94], t: [-.06, .04, .12], n: [.3, -.12], L: [.6, -.12, .62], R: [.06, .34, -.86], r: [.1, .22, 0], l: [-.1, .24, 0], b: [.3, .5, -.78], k: [1, .25, .35] }, E.ease.inOut(s)); },
  codex: x => rowMix(DWN_CX, Object.assign({}, DWN_CX, { shut: .3, L: [7, -1, 34], palm: [.4, .2, .8], nod: .35, look: -.3, dark: .7 }), E.ease.inOut(Math.min(1, x * 2.2))),
  dan: x => rowMix(DWN_DN, Object.assign({}, DWN_DN, { armL: [7, -1.5, 5, 40, -50], nod: .3, look: -.4, dark: .8, jaw: .2 }), E.ease.inOut(Math.min(1, x * 2.2)))
};
E.ACTIONS.through = { word: v => ({ all: clamp(v, 1e-4, .9999) }), beats: [['through', 1]], rank: 'move', fade: .07, out: .08, pose(J, w, rig, A) { DWN_person(J, rig, DWN_key(DWN_THRU.wanderer, A.all)); } };
E.ACTIONS.emerges = { word: v => ({ all: clamp(v, 1e-4, .9999) }), beats: [['blinks', 1]], rank: 'move', fade: .08, out: .12, pose(J, w, rig, A) { DWN_person(J, rig, DWN_EMERGE.wanderer(A.all)); } };
const DWN_as = (s, key, x, t, rig, fall) => { const S = REG.landings[s.landAs] || REG.landings.crypt, K = fall ? (S.fall && S.fall[key]) || DWN_FALL[key] : S[key]; return typeof K === 'function' ? K(x, t, s, rig) : K; };
/** the POSES reel's leap (its ring under him: DWN_look), and the twelve landings one after another, each with its set piece */
const DWN_showLeap = t => { const x = clamp((t % 2) / (DWN_K.leap * 1.4), 0, 1); return x < 1 ? { leapIn: Math.max(x, .001), air: x > .3, z: DWN_row(DWN_RISE, x) * DWN_K.up } : { leapIn: t % 2 < 1.5 ? 1 : 0 }; };
function DWN_showLand(t) {
  const ids = Object.keys(REG.landings), S = REG.landings[ids[Math.floor(t / 2.2) % ids.length]], h = ED.hero, u = clamp(t % 2.2 / 1.6, 0, 1), ut = S.touch === undefined ? .58 : S.touch, x = Math.min(1, u / ut), k = clamp((u - ut) / (1 - ut), 0, 1), a = Math.PI / 2;
  if (u >= 1) return {}; const D = { S, x: h.x, y: h.y, a, from: 60, run: 0, gx: h.x, gy: h.y }, q = S.at ? S.at(D, u, x, k) : null; return Object.assign({ landAs: S.id, dropX: h.x, dropY: h.y, dropA: a, dropR: 0, facing: a + (S.turns && k > 0 ? S.turns(k) : 0), z: q && q.z !== undefined ? q.z : k > 0 ? 0 : 60 * DWN_K.high * (1 - .4 * x - .6 * x * x) }, k > 0 ? { landIn: k } : { fallIn: Math.max(x, .001), air: true });
}
def('moves', 'leap_in', { word: 'leapIn', state: { leapIn: .3, air: true, z: 14 }, vs: { air: true, z: 14 }, secs: .2, instead: ['air'], gives: 'none', much: () => 1, rate: [24, 30], rank: 12, like: { dash: true, air: true }, gallery: DWN_showLeap,
  codex: x => Object.assign({ over: DWN_row(DWN_OVER, x) }, rowAt(DWN_LEAP.codex, x)), dan: x => Object.assign({ over: DWN_row(DWN_OVER, x) }, rowAt(DWN_LEAP.dan, x)) });
def('moves', 'fall_in', { word: 'fallIn', state: { fallIn: .9, landAs: 'crypt', air: true, z: 14 }, vs: { air: true, z: 14 }, secs: .2, instead: ['air'], gives: 'none', much: () => 1, rate: [60, 30], rank: 12, like: { air: true },
  codex: (x, t, s, rig) => DWN_as(s, 'codex', x, t, rig, true), dan: (x, t, s, rig) => DWN_as(s, 'dan', x, t, rig, true) });
def('moves', 'through', { word: 'through', state: { through: .5 }, secs: .2, gives: 'hands', much: () => 1, rate: [40, 9], rank: 12, like: { pose: 'cast' }, codex: x => rowAt(DWN_THRU.codex, x), dan: x => rowAt(DWN_THRU.dan, x) });
def('moves', 'emerges', { word: 'emerges', state: { emerges: .5 }, secs: .2, gives: 'hands', much: () => 1, rate: [16, 9], rank: 12, like: { pose: 'cast' }, codex: x => DWN_EMERGE.codex(x), dan: x => DWN_EMERGE.dan(x) });
def('moves', 'landing', { word: 'landIn', state: { landIn: .3, landAs: 'crypt' }, secs: .2, gallery: DWN_showLand, gives: 'hands', much: () => 1, rate: [40, 9], rank: 12, like: { pose: 'crouch' },
  codex: (x, t, s, rig) => DWN_as(s, 'codex', x, t, rig, false), dan: (x, t, s, rig) => DWN_as(s, 'dan', x, t, rig, false) });

/** the page's handle for tests and tools (__ed.DWN): the numbers, the calls */
const DWN = { K: DWN_K, leap: DWN_leap, allIn: DWN_allIn, drop: DWN_drop, secs: DWN_secs, through: DWN_through, partyOut: DWN_partyOut, appear: DWN_appear, look: DWN_look, from: DWN_from, thinOf: DWN_thinOf, gone: h => DWN_gone(h), shows: h => DWN_shows(h), on: DWN_on };

/* ---------- how he is drawn meanwhile ---------- */
/** what of a body is under the ring's near rim (it goes down through a ring of half width R in the floor at its own place) is rubbed out of its picture, column by column: g its own canvas, its feet at (ox, oy), z the height it is drawn at */
function DWN_under(g, ox, oy, view, z, R) {
  const i = view.inv; if (!i) return; const y0 = oy - view.bz * z, a = i[1] * i[1] + i[3] * i[3], b = i[0] * i[1] + i[2] * i[3], c = i[0] * i[0] + i[2] * i[2], w = Math.ceil(70 * Math.max(1, view.scale / 1.77));
  for (let X = -w; X <= w; X++) { const q = b * b * X * X - a * (c * X * X - R * R), Y = q < 0 ? 0 : (-b * X + Math.sqrt(q)) / a, y = Math.round(y0 + Y); g.clearRect(Math.round(ox) + X, y, 1, 260 - Math.min(259, Math.max(0, y))); }
}
/** is hero h gone into the light, his picture and whatever goes with it (his ring on the floor and his name, in a party): 20-hero.js, 86-party.js */
const DWN_gone = h => { const W = DWN_look(h, game.view); return !!W && W.alpha === 0; };
/** how much of hero h a mirror shows, 0 to 1 (the ice under him: 46-mechanics-a.js): less of one who goes into the light, none of one who is gone */
const DWN_shows = h => { const s = DWN_on() && h.rigState; return s ? clamp(1 - Math.max(((+s.leapIn || 0) - .7) * 5, (+s.through || 0) * 1.2, (+s.thin || 0) * 1.2), 0, 1) : 1; };
/** a small light on hero h where he is seen, k: how strong. Light falls on the floor alone: high over it he is lit by what lies at the point of the floor behind his picture */
function DWN_lit(h, view, k) { if (!(k > 0)) return; const p = view.p(h.x, h.y, (h.z || 0) + 14), g = view.toGround(p[0], p[1]); if (g) L.add(g[0], g[1], 10, 38, k, { color: '#c8fff4' }); }
/** what the way down, a portal or the line of light make of hero h's picture this frame, from what his body is told alone (its own hero's, another player's, a ghost's): null, or { view (to draw his body
 *  in), cut(g, ox, oy, z), mix and color (whitened by the light), alpha, bare: no shadow under him }. draw: r, and the set pieces, the light he falls in and the light on him are drawn too */
function DWN_look(h, view, r = null) {
  const s = h.rigState; if (!s || !DWN_on() || h.dead) return null; const x = +s.leapIn || 0, f = +s.fallIn || 0, k = +s.landIn || +s.dropK || 0;
  const thin = +s.thin || 0, at = h.act && h.act.pt;
  if (thin > 0) { const c = (h.act && h.act.lineC) || DWN_LIGHT; if (r) DWN_line(r, h.x, h.y, h.z || 0, Math.min(1, thin), c); return { view: DWN_thin(view, Math.min(1, thin)), cut: null, mix: clamp(thin * 1.7 - .15, 0, 1), color: E.mix(c, '#ffffff', .75), alpha: thin > .93 ? 0 : 1, bare: thin > .6 }; }
  if (at && s.through >= 1) return { view, cut: null, mix: 0, color: DWN_WHITE, alpha: 0, bare: true };
  if (at && s.through) { if (r) r.queue(at.x, at.y, 0, g => { const [px0, py0, o] = DWN_oval(r, at), hh = Math.round(13 * o), X = Math.round(px0), Y = Math.round(py0); px.glow(g, 1); px.blend(g, .85, 'normal', () => { px.rect(g, X - 1, Y - hh + 4, 3, 2 * hh - 8, '#bcd8ff'); px.rect(g, X, Y - hh, 1, 2 * hh, '#ffffff'); }); }, { emissive: true, bias: 12 });   // (the edge of the light he crosses)
    const d = Math.round(view.p(at.x - h.x, at.y - h.y, 0)[0]), sg = h.act.side; return { view, cut: (g, ox, oy) => { const X = Math.round(ox) + d; if (sg > 0) g.clearRect(X - 200, 0, 200, 600); else g.clearRect(X + 1, 0, 600, 600); }, mix: .16, color: '#bcd4ff', alpha: 1, bare: d * sg > 0 }; }   // (what is past the middle of it is in the light)
  if (r && x > 0 && ED.mode === 'gallery') DWN_shaft(r, { x: h.x, y: h.y, flare: clamp((x - .85) * 6, 0, 1) }, E.ease.inOut(clamp(x * 6, 0, 1)));   // (no waystone there)
  if (x >= 1) return { view, cut: null, mix: 0, color: DWN_WHITE, alpha: 0, bare: true };
  if (r) DWN_lit(h, view, clamp((x - .26) * 8, 0, 1));   // (the ring's light lies on the floor under him: in a dark depth he would turn over in the black)
  if (x > .6) return { view, cut: (g, ox, oy, z) => DWN_under(g, ox, oy, view, z, DWN_K.hole), mix: clamp((x - .74) * 2.6, 0, .6), color: DWN_WHITE, alpha: 1, bare: x > .7 };
  if (r && (f || k)) {
    const S = REG.landings[s.landAs] || REG.landings.crypt, at0 = s.dropX !== undefined, q = { x: at0 ? s.dropX : h.x, y: at0 ? s.dropY : h.y, a: at0 ? s.dropA : h.facing, run: +s.dropR || 0, x01: f || 1, k, land: .46, t: k * .46, fade: 0, z: h.z || 0, hx: h.x, hy: h.y, R: DWN_seed(at0 ? s.dropX : h.x, at0 ? s.dropY : h.y) };
    if (S.shaft !== null) DWN_beam(r, q, S.shaft || DWN_LIGHT); if (S.draw && (f || ED.mode === 'gallery')) S.draw(r, q);   // (from his touching down on it is the level's, which outlives the landing: DWN_left)
    if (!f) return null; DWN_lit(h, view, 1);
    return { view, cut: null, mix: .3 * clamp(1 - f * 2.2, 0, 1), color: DWN_WHITE, alpha: 1 };
  }
  return null;
}
