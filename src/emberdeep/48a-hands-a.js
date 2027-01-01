/* =============================================================================
 * THE BLADE, THE LIGHT, THE TIDE AND THE WIND: what his hands find in the depths' own elements (docs/HANDOFF-HANDS.md, B4; DESIGN.md, Hands: the light, the tide and the rune)
 * Each is a depth's element taken in his hands, and works wherever that element is, in any theme, layout and pair of them. A placer (17-hands.js, 1) looks for what the mechanics have put there and hangs a use on it, so nothing here
 * touches a level's own random numbers. All three heroes do all of it. No tip says a word of it: a blade of light stands over the place that wants one (HNA_ghost), a spark runs up what can be taken (HNA_spark), and the button's own line.
 *
 * 1. THE BLADE DRIVEN IN: HNA_drive(h, D), one action. A tap: a leap with the blade up in both hands and down with all his weight, in within .32 s (.47 from the furthest). Kept down, he stands with it raised to the sky while it gathers
 *    (D.wind), 1.2 s at the most, and it comes down as he lets go. A roll or a heavy blow breaks it off while he stands so; in the air nothing does, and as it comes down nothing reaches him; .1 s after it is in he is his player's again.
 *    The sign over the place goes into his hands as he presses (HNA_takesSign, HNA_lightBlade): a sword of light along his own blade, down into the floor with it; held up it stands over his head from whichever side, longer as it gathers.
 *      a rune circle   (46-mechanics-a.js' wards) whoever stands round it, as far as HNA_holdsTo(w) from its middle and with only floor between, is on his knees from the press on (the foe act 'bound'), drawn into it, and thrown off it; held, it
 *                      draws in those further off as well. Its sign burns for exactly those (HNA_in). He may spring into it from HNA_C.leap off its rim: a pack lasts a second and a half by his blade, and he who has never seen the sign has to
 *                      have the offer that long (tools/hands/light-rune.mjs plays it so). w.spent: the seconds until it gives anybody anything again (HNA_runeStrikes sets it, the mechanic counts it down). With HNA_CROWD in it and he close
 *                      by, it is worth more than a foe that reels: its use comes first (17-hands.js: first); from further off it waits behind whatever is at his feet
 *      a nest          as it gapes (HNA_gapes) it bursts whatever it has left, by its own onHit, and its brood dies with it; shut it takes the blow. Held over it, the blade has it open within the second
 *      a pylon         from HNA_PY.from of a charge on: it gives up all of it through the floor (HNA_earths), and each charged one it is linked to after it. Held, it takes in more first
 *    For another thing to drive it into: addUse(L, { thing, fight: true, press: h => HNA_drive(h, { h, u, x, y, strike(act, k) { ... } }) }).
 * 2. THE LIGHT IN HIS LEFT HAND: a thing (HNA_light) for each lantern on a post of the dark's and each fire of warm light, there from the start (its home), so nothing is born as he takes one: st says where it is. It is no action: h.HNA_l is
 *    what he carries, and he runs, rolls, strikes, casts and drives his blade with it; the engine sends it to his belt where both hands are wanted (section 30) or the flask has that one, and it burns on there. What this part draws in a hand goes
 *    through HNA_onHim: a steep view draws a body taller than its place in the world. The light it gives is one like any other (L.add), so the
 *    dark's own rule (47-mechanics-b.js MKB_lightAt) Exposes whom it falls on. HNA_takes(h, t), HNA_lets(h, t, at) (at: thrown there; null: set down, or hung back in its bare place), HNA_knocked(h, ang).
 *    The button: a tap sets it down (he bends to it), held it is drawn back (a ring shows where it would burst), let go it flies, from the top of his arm's way over. While he has it that use comes after everything else he could use (rank -1), and its line stands for five seconds only;
 *    the word on a touch screen's button is what letting go does: Set down, and Throw from when the ring shows. People hammer that button in a fight, for whoever is on its knees: a press of a run that has done something already neither takes a light nor sets his down (HNA_presses).
 *    What a flame touches as he goes (HNA_kindles): a cold lantern, a keg's fuse, a web, and any thing with a kindle(h) of its own; a brand burns foes, by itself and with his blade.
 * 3. THE GUST RIDDEN: HNA_gale(h, a, push) -> [the way, x, y] or null: may a roll the way a, the stick held, be a ride, and where would he come down. It changes nothing and draws no number. HNA_ride(h, plan) rides it, over their heads, as long
 *    as the stick is held that way, and comes down on a knee and a fist (hnaLand), which he has for an eighth of a second whatever his player holds. Where it would carry him the wind lifts off the floor at his feet (HNA_liftDraw), for everybody
 *    and on every screen. Where the game has a table of what a dodge becomes (def('dodges'), 24b-step-and-blade.js) it is a row of that; else the roll itself begins it.
 * 4. THE SLUICE: a wheel by each long canal of a drowned depth, near the way (HNA_sluice, HNA_wheelAt), st 0 full, 1 drained, 2 the water comes back. HNA_runsDry(L, s) and HNA_washes(L, s, t) change the floor on every copy, by the same lines; the water that sinks and comes is drawn
 *    by the tide's own hand (47-mechanics-b.js: S.held are the cells it has from here, S.want where the tide goes: 0 out and held, .5 to its height). His hands: HNA_windRig, by the engine's word winch where it has one.
 * 5. THE SHOW and 6. A SHARED WORLD: at the end. A show's autopilot with a crowd on its heels makes for a rune circle, throws the light it has, and rolls into a gust. His own copy does each at once (a use's begin tells itself; a throw and a ride have words of their own: netFile did); blows, floor, loot and what a flame lights are the host's.
 *
 * __edLight (window) is the tests' and films' handle. Its numbers a player may change are knobs (01-tune.js, Hands: light, tide and rune); the rest stand by the system they belong to. tools/hands/light-*.mjs, tools/films/light.mjs.
 * Private names start with HNA_. Its words are lines (48a-hands-a.lines.json: light.*).
 * ============================================================================= */
/** the colours of the rune circles (46-mechanics-a.js has them inside its own block) */
const HNA_TEAL = { deep: '#15383f', sh: '#2f7f82', base: '#6fd6cc', lt: '#bff6ff', hi: '#ffffff' };
const HNA_man = h => h.rig instanceof E.Humanoid;
/** nothing but his action moves him this step */
const HNA_still = h => { h.vx = h.vy = 0; h.traction = 0; h.drift = null; };
/** is there no rock between a and b: over a low wall (12) he leaps, and reaches */
const HNA_clear = (a, b) => !!ED.L && ED.L.map.ray({ x: a.x, y: a.y }, { x: b.x, y: b.y }, { eye: 14, target: 14 }).clear;
/** his own copy of a shared world has shown it already (a maker the host's word plays again) */
const HNA_mine = h => !!h && ED.net === 'client' && NET_making > 0 && h === netOwn();
/** fn's effects, of hero h's doing, on every copy: the host's as the world's, his own copy's at once (HNA_mine passes over the host's word of it there) */
const HNA_seen = (h, fn) => (ED.net === 'host' ? asWorld(fn) : ED.net ? netAs(h, fn) : fn());

/* ---------- 1. THE BLADE DRIVEN IN ---------- */
/** gather, leap, down: how long till he is off the floor, over it, and the blade is in (s); high: how high he springs; stay, out: on his knee over it, and up again; free: how long after the blow he is his player's again;
 *  back: how long before he springs off what bursts under him; most: how long he can stand with it raised (s); lift: how high he springs from there; reach: how far before his feet the point goes in;
 *  far: from how far off a spring is a long one, how much longer it takes and how much higher it goes for each unit past that */
const HNA_DRIVE = { gather: .05, leap: .2, down: .07, stay: .2, back: .14, out: .16, free: .1, high: 13, lift: 5, most: 1.2, reach: 9.5, far: [16, .0025, .22] };
const HNA_ALL = HNA_DRIVE.gather + HNA_DRIVE.leap + HNA_DRIVE.down + HNA_DRIVE.stay + HNA_DRIVE.out;
/** where hero h stands to have his point at (x, y): behind it on the way he comes from, else the nearest way round to that where there is floor (on: what he drives it into, which is no obstacle): [x, y, facing] */
function HNA_stand(h, x, y, reach = HNA_DRIVE.reach, on = null) {
  const d = Math.hypot(x - h.x, y - h.y), a = d > 5 ? Math.atan2(y - h.y, x - h.x) : h.facing;
  for (const da of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.3, -2.3, Math.PI]) { const X = x - Math.cos(a + da) * reach, Y = y - Math.sin(a + da) * reach; if (botWalkable(ED.L, X, Y) && !MOV_solidAt(ED.L, X, Y, 3, on)) return [X, Y, a + da]; }
  return [h.x, h.y, a];
}
/**
 * He drives his blade in: a spring, both hands on the hilt over his head, and down with all his weight; tapped it is in after .32 s. Kept down he lands with it still raised over the place and stands so while whatever
 * it is gathers (D.wind), till he lets go or it is full. D: { u: the use, x, y: where the point goes in, z: how high he kneels by then, reach, away: how far from there he steps back to, holds: may it be held up,
 * begin(act), wind(act, k, dt), strike(act, k), stop(act): it came to nothing }. A roll or a heavy blow breaks it off while he stands with the blade up; in the air nothing does (nor what stands on the floor: he goes over it, and over a
 * pit), and coming down nothing reaches him
 */
function HNA_drive(h, D) {
  const K = HNA_DRIVE, L0 = ED.L, x0 = h.x, y0 = h.y, z0 = h.z || 0, [X, Y, face] = HNA_stand(h, D.x, D.y, D.reach, D.u && D.u.thing), top = D.z || 0, far = Math.max(0, Math.hypot(X - x0, Y - y0) - K.far[0]), long = K.leap + far * K.far[1], off = K.gather + K.leap; let part = 'leap', t = 0, k = 0, struck = false;
  const word = s => ({ hnaDrive: clamp(s / HNA_ALL, .001, .999) }), fall = high => { const u = clamp(t / K.down, 0, 1); act.z = top + (high - top) * (1 - u * u); };
  const act = startAction(h, { name: 'HNA_drive' /* not words */, atUse: D.u, k: 0, D, cancel: false, interrupt: false, noDown: true, placed: true, collide: false, quiet: true, moveK: 0, face, z: z0, holds: [], rig: word(.001), use: () => (struck || !D.u ? null : HND_line(h, D.u)),   // (the button stays under a finger that keeps it down)
    update(dt) {
      this.t += dt; t += dt; HNA_still(h); if (ED.L !== L0) return false;
      if (part === 'leap') {   // (up and over to it in one spring)
        const u = clamp((t - K.gather) / long, 0, 1), go = E.ease.inOutSine(u); h.x = lerp(x0, X, go); h.y = lerp(y0, Y, go); this.z = lerp(z0, top, u) + (K.high + far * K.far[2] - top * .4) * Math.sin(u * Math.PI * .5); this.rig = word(t < K.gather ? t : K.gather + u * K.leap);
        if (D.wind) D.wind(this, 0, dt); if (t < K.gather + long) return true;
        t = 0; if (D.holds && HNA_down(h)) { part = 'land'; this.high = this.z; } else { part = 'down'; this.high = this.z; HNA_commit(h, this); }
        return true;
      }
      if (part === 'land') { fall(this.high); this.rig = { hnaHigh: .001 }; if (D.wind) D.wind(this, 0, dt); if (t >= K.down) { part = 'high'; t = 0; this.collide = undefined; this.cancel = this.interrupt = true; this.noDown = false; P.dust(h.x, h.y, 0, 5, { speed: 30 }); h.rig.kick(-3); } return true; }
      if (part === 'high') {   // (the blade up, and it gathers)
        k = this.k = clamp(t / K.most, 0, 1); this.rig = { hnaHigh: Math.max(.001, k), expr: k > .5 ? 'shout' : 'angry' }; if (D.wind) D.wind(this, k, dt);
        if (k < 1 && HNA_down(h)) return true; part = 'lift'; t = 0; this.collide = false; HNA_commit(h, this); return true;
      }
      if (part === 'lift') { const u = clamp(t / .05, 0, 1); this.z = top + K.lift * E.ease.outQuad(u); this.rig = word(off - .02 + .02 * u); if (t >= .05) { part = 'down'; t = 0; this.high = this.z; } return true; }
      if (part === 'down') {
        h.x = X; h.y = Y; fall(this.high); this.rig = word(off + Math.min(t, K.down)); if (t < K.down) return true;
        struck = true; part = 'stay'; t = 0; this.collide = undefined; this.z = top; this.k = 0; this.holds = []; h.rig.kick(-6); D.strike(this, k); return true;
      }
      this.rig = word(off + K.down + t); this.cancel = true; h.inv = Math.max(h.inv, t < K.free ? .05 : 0); const wait = D.away ? K.back : K.stay, u = clamp((t - wait) / K.out, 0, 1); if (t >= (D.away ? wait + K.out : K.free)) { this.free = true; this.atUse = null; }
      if (D.away) { const q = Math.max(0, D.away - (D.reach || K.reach)) * E.ease.outQuad(u); h.x = X - Math.cos(face) * q; h.y = Y - Math.sin(face) * q; } this.z = top * (1 - u * u) + (D.away ? 5 * Math.sin(u * Math.PI) : 0);
      const st = D.away || t < K.stay ? null : MOV_stick(h); return t < K.stay + K.out && !(st && Math.hypot(st[0], st[1]) > .3);   // (the stick has him up at once)
    },
    end() { this.holds = []; if (!struck && D.stop) D.stop(this); }
  });
  if (D.begin) D.begin(act); return true;
}
/** from here on it comes down: nothing breaks it off, and nothing reaches him till it is in */
function HNA_commit(h, act) { act.cancel = false; act.interrupt = false; act.noDown = true; h.inv = Math.max(h.inv, .2); }
/** is the button he raised it with still down */
const HNA_down = h => useDown(h);

/** both hands on the hilt, the blade point down: gathered at his hip, up over his head with his knees under him, driven in before him as he comes down on one knee, held there, and out (hnaDrive: how far through) */
E.gesture('hnaDrive', { word: v => Math.min(.9999, +v || 0), rank: 'move', legs: true, fade: .03, out: .1, beats: [['gather', .05], ['up', .15], ['hang', .05], ['down', .07], ['held', .2], ['out', .16]], poses: {
  gather: { hips: [.02, 0, -.26], footR: [-.14, .08, 0], bend: [.46, 0, 0], handL: ['palms', .15, 0, -.5], handR: ['palms', .15, 0, -.2], blade: [.5, 0, -.8], head: [0, -.15], ease: 'outQuad' },
  up: { hips: [.06, 0, .04], footL: [.34, .04, .46], kneeL: [1, -.25, .7], footR: [-.52, .06, .3], kneeR: [.7, .2, -.6], bend: [-.36, 0, 0], handL: ['over', .5, 0, .3], handR: ['over', .45, 0, .46], blade: [.55, 0, -.84], head: [0, -.3], face: 'shout', ease: 'outQuad' }, hang: 'up',
  down: { hips: [.02, 0, -.34], footL: [.5, .16, 0], kneeL: [1, -.4, .6], footR: [-.46, .1, 0], kneeR: [1, .3, -.3], bend: [.6, 0, 0], handL: [.93, -.32, -.16], handR: [.93, -.3, 0], blade: [.62, 0, -.8], head: [0, -.5], face: 'angry', ease: 'inQuad' },
  held: { hips: [0, 0, -.4], footL: [.5, .16, 0], kneeL: [1, -.4, .6], footR: [-.5, .1, 0], kneeR: [1, .3, -.3], bend: [.42, 0, 0], handL: [.92, -.32, -.2], handR: [.92, -.3, -.04], blade: [.42, 0, -.9], head: [0, -.12], face: 'angry', ease: 'outQuad' }, out: {} } });
/** on his feet with it raised to the sky, so that it stands clear of him from whichever side, and it draws at him (hnaHigh: how much has gathered) */
E.gesture('hnaHigh', { word: v => ({ beat: 'gathers', u: (+v * 4) % 1, all: .5 }), rank: 'move', legs: true, fade: .06, out: .05, beats: [['raised', .1], ['gathers', .3]], poses: {
  raised: { hips: [.02, 0, -.13], footL: [.4, .18, 0], kneeL: [1, -.35, .3], footR: [-.38, .2, 0], kneeR: [1, .35, .2], bend: [-.2, 0, 0], handL: ['over', -.05, 0, .28], handR: ['over', -.05, 0, .5], elbows: [0, 1, .3], blade: [-.06, 0, 1], head: [0, .3], face: 'shout' }, gathers: 'raised' },
  sway: { gathers: { times: 2, bend: [.05, .03, 0], hips: [0, .012, .012] } } });

// Codex takes its quill in both hands and falls on it shut, and bursts open as it goes in; Dan rears up and drives both scythes in crossed
{
  const CUP = { z: 32, tilt: [-.4, 0], shut: .95, wide: 0, R: [4.5, .6, 43], L: [4.5, .6, 48], quill: [.3, 0, -.95], palm: [.25, 0, -.97], gripL: 1, gripR: 1, nod: .35, leaves: [-6, 0, 0], halo: [-1, 4, 0], quick: 4 }, CIN = { z: 14.5, at: [1.5, 0], tilt: [.8, 0], shut: .9, wide: 0, R: [9.5, .5, 9.5], L: [9.5, .5, 14.5], quill: [0, 0, -1], palm: [0, 0, -1], gripL: 1, gripR: 1, nod: .5, leaves: [-6, 0, 0], quick: 9 };
  const DUP = { z: 17, at: [-1, 0], tilt: [-.25, 0], R: [5, 2, 37, -62, -14], L: [5, 2, 37, -62, -14], footL: [6, 3.6, 7], footR: [-3, 4, 4], nod: -.35, jaw: .9, tail: [9, 0, .5] }, DIN = { z: 8.5, at: [1, 0], tilt: [1.02, 0], R: [9.5, 1.6, 10, -84, -10], L: [9.5, 1.6, 10, -84, -10], footL: [4, 6, 0], footR: [-3, 6.4, 0], nod: .5, jaw: 1, tail: [8, 0, 1] };
  def('moves', 'drive_in', { word: 'hnaDrive', state: { hnaDrive: .47 }, secs: .3, rate: [40, 10], rank: 5, gives: 'all', like: { pose: 'crouch' },
    codex: [[0, { z: 20 }], [.08, { z: 15, tilt: [.4, 0], shut: .6, R: [6, 2, 15], L: [6, 2, 20], quill: [.1, 0, -1], palm: [0, 0, -1], gripL: .8, nod: .4, quick: 4 }], [.29, CUP, E.ease.outQuad], [.37, CUP], [.47, CIN, E.ease.inQuad], [.56, { z: 17, at: [1.5, 0], tilt: [.45, 0], shut: -.42, wide: 1.1, R: [9.5, .5, 9.5], L: [9.5, .5, 14.5], quill: [0, 0, -1], palm: [0, 0, -1], gripL: 1, nod: .2, leaves: [10, 9, 3], halo: [4, 9, 0], quick: 5 }, E.ease.outQuad], [.77, { z: 17, at: [1.5, 0], tilt: [.4, 0], shut: -.2, wide: .6, R: [9.5, .5, 9.5], L: [9.5, .5, 14.5], quill: [0, 0, -1], palm: [0, 0, -1], gripL: 1, nod: .15, leaves: [5, 4, 2] }], [1, { z: 20 }]],
    dan: [[0, { z: 13 }], [.08, { z: 8, tilt: [.9, 0], arms: [3, 4, -6, -50, 20], nod: .3, jaw: .3, tail: [2, 0, 0] }], [.29, DUP, E.ease.outQuad], [.37, DUP], [.47, DIN, E.ease.inQuad], [.77, Object.assign({}, DIN, { z: 9, jaw: .8, tail: [6, 0, .6] })], [1, { z: 13 }]] });
  def('moves', 'blade_high', { word: 'hnaHigh', state: { hnaHigh: .5 }, secs: .4, rate: [20, 14], rank: 5, gives: 'all', much: () => 1, like: { pose: 'cheer' },
    codex: (x, t) => Object.assign({}, CUP, { z: 23 + 1.5 * x, tilt: [-.2, 0], R: [3.5, .6, 44 + 1.5 * x], L: [3.5, .6, 39 + 1.5 * x], quill: [0, 0, 1], palm: [0, 0, 1], leaves: [-6 + 12 * x, 3 + 8 * x, 2 * x], halo: [2 * x, 4 + 8 * x, 0], shake: .15 + .35 * x, shut: .95 - .5 * x }),
    dan: (x, t) => Object.assign({}, DUP, { z: 13.5, footL: [3.5, 5.6, 0], footR: [-3.5, 6, 0], R: [4.4, 2.4, 31.2, -62, -14], L: [4.4, 2.4, 31.2, -62, -14], shake: .15 + .35 * x, tail: [8 + 3 * x, 0, 1 + x] }) });
}

/* ---- the sword of light: over the place it is the sign, and it is in his hands from the press on ---- */
/** a point p of hero h's body on the screen, as he is drawn: steep views draw a body taller than its place in the world, and one that is aloft higher (24-moves.js MOV_drawZ) */
const HNA_onHim = (r, h, p) => { const g = h.rig, v = r.view, s = r.w(h.x, h.y, MOV_drawZ(h, v)), q = (g.o.charView !== false ? E.charView(v) : v).p(p[0] - g.x, p[1] - g.y, p[2] - g.z); return [s[0] + q[0], s[1] + q[1]]; };
/** a sword of light on the screen from its pommel O over its guard N to its point T, a strong, zm: the zoom */
function HNA_sword(g, O, N, T, zm, a, C = HNA_TEAL) {
  const dx = T[0] - N[0], dy = T[1] - N[1], d = Math.hypot(dx, dy); if (d < 1 || a < .04) return; const ux = dx / d, uy = dy / d, W = Math.max(1.1, 1.6 * zm), G = 4.4 * zm, e = Math.min(3.4 * zm, d * .45), q = (k, s) => [N[0] + ux * k - uy * s, N[1] + uy * k + ux * s];
  const body = (o, blade, hilt) => { px.poly(g, [q(0, W + o), q(d - e, W + o), q(d + o * 1.5, 0), q(d - e, -W - o), q(0, -W - o)], blade); px.poly(g, [q(-.9 * zm - o, G + o), q(.9 * zm + o, G + o), q(.9 * zm + o, -G - o), q(-.9 * zm - o, -G - o)], hilt); px.line(g, N[0], N[1], O[0] - ux * o, O[1] - uy * o, hilt, Math.round(1.6 * zm) + 2 * o); };
  px.glow(g, 1); for (const [k, b] of [[3.4, .16], [2, .22]]) px.blend(g, a * b, 'add', () => px.poly(g, [q(-k * zm, (1.6 + k) * zm), q(d - e, (1.6 + k) * zm), q(d + k * 1.6 * zm, 0), q(d - e, -(1.6 + k) * zm), q(-k * zm, -(1.6 + k) * zm)], C.base));
  px.blend(g, a, 'normal', () => { body(1, '#0c2a30', '#0c2a30'); body(0, C.lt, '#ffe9a8'); px.line(g, ...q(1, 0), ...q(d - 1.5, 0), C.hi, Math.max(1, Math.round(.8 * zm))); });
}
/** where it is in the world, by the words of his body alone (hnaDrive, hnaHigh), so that every screen has it: { A: his hand, n: the way it points, len, a: how strong, up: how far it has gathered, t: the seconds of the drive }, or null. Along his blade as that comes
 *  down, and into the floor with it; held up it stands to the sky and grows as it gathers. Dan, who has two blades, holds it between them. tap, high: how long it is; out: when it goes, and how fast */
const HNA_LIT = { tap: 17, high: [20, 17], hilt: 5, fly: .17, out: [.38, .2] };
function HNA_bladeLine(h) {
  const S = h.rigState, K = HNA_LIT, x = S ? +S.hnaDrive || 0 : 0, up = S ? +S.hnaHigh || 0 : 0; if ((!x && !up) || h.dead) return null; const g = h.rig, t = x * HNA_ALL, two = !!(g.J && g.J.tipL), mid = (p, q) => E.V3.lerp(p, q, .5), A = two ? mid(g.hand('R'), g.hand('L')) : g.hand('R'), B = two ? mid(g.tip('R'), g.tip('L')) : g.tip();
  const a = x ? clamp(1 - (t - K.out[0]) / K.out[1], 0, 1) : 1; if (!A || !B || a <= 0) return null; let n = E.V3.norm(E.V3.sub(B, A)), len = up ? K.high[0] + K.high[1] * up : K.tap; if (up && (two || n[2] < .5)) n = [0, 0, 1];
  if (n[2] < -.05) len = Math.min(len, Math.max(0, (A[2] - (h.act && h.act.D && h.act.D.z ? h.act.D.z * .6 : 0)) / -n[2]));   // (what is in the floor, or in a nest, is not drawn)
  return { A, n, len, a, up, t };
}
/** and its picture: from the sign's place into his hands as he springs (D: where that was; another's copy has none, and it grows in his hands) */
function HNA_lightBlade(h, r) {
  const K = HNA_LIT, W = r.visible(h.x, h.y, h.z || 0, 30, 70, 30) ? HNA_bladeLine(h) : null; if (!W) return; const { A, n, len, up, t } = W, D = h.act && h.act.D, zm = r.view.zoom || 1, along = k => [A[0] + n[0] * k, A[1] + n[1] * k, A[2] + n[2] * k], mine = !!(D && D.sign), a = W.a * (up || mine ? 1 : clamp(t / K.fly, 0, 1));
  let O = HNA_onHim(r, h, along(-K.hilt)), N = HNA_onHim(r, h, along(1)), T = HNA_onHim(r, h, along(len));
  if (!up && mine && t < K.fly) { const q = E.ease.inOut(clamp(t / K.fly, 0, 1)), tl = MOV_tall(r.view), at = z => r.w(D.sx, D.sy, z * tl), v = (p, w) => [lerp(p[0], w[0], q), lerp(p[1], w[1], q)]; T = v(at(D.sz), T); N = v(at(D.sz + 17), N); O = v(at(D.sz + 23), O); }
  r.queue(h.x, h.y, (h.z || 0) + 12, g => { HNA_sword(g, O, N, T, zm, a); if (up > .02) { const [X, Y] = T, w = (2 + 4 * up + Math.sin(game.time * 40)) * zm; px.glow(g, 1); px.line(g, X - w, Y, X + w, Y, HNA_TEAL.hi); px.line(g, X, Y - w * 1.6, X, Y + w * .6, HNA_TEAL.hi); } }, { emissive: true, bias: 3 });
  const m = along(len * .6); L.add(m[0], m[1], Math.max(4, m[2]), 44 + 40 * up, (.5 + .4 * up) * a, { color: HNA_TEAL.base });
}
/** the sign over a place is taken, by whoever drives his blade in there (o: whose sign it was, z: how high its point was as it was drawn last) */
const HNA_takesSign = (D, o, x, y, z = 6) => { D.sign = o.sign > .3; D.sx = x; D.sy = y; D.sz = z; o.sign = 0; };

/* ---- the rune circle: whoever stands round it is held to the floor, drawn into it, and thrown off it ---- */
/** edge: how far past its rim a foe is as good as in it; leap: from how far off the rim he may spring into it. A pack lasts a second and a half by his blade: he who sees the sign for the first time has to have that long, so it is
 *  his from where he runs at them, and not first in their midst; close: so near it comes before a foe to be had; more: how much further the held blade draws, by the end of it, and wide: how much wider than its rim that goes off; most: so many at once */
const HNA_C = { edge: 13, leap: 60, close: 30, more: .5, wide: .6, most: 24 };
/** how far from its middle circle w has hold of a foe: TUNE.runePull of its own width past its rim; k: held up, how far it has gathered */
const HNA_holdsTo = (w, k = 0) => w.r * (1 + TUNE.runePull * (1 + HNA_C.more * k)) + HNA_C.edge;
/** could circle w have foe m, d from its middle: it is here, and nothing but floor between the two. (A boss it cannot draw in: he has to stand in it) */
const HNA_could = (w, m, d) => m.alive && !(m.spawnT > 0) && !m.untargetable && !m.dormant && (d < w.r + HNA_C.edge || (!m.boss && ED.L.map.los(w.x, w.y, m.x, m.y)));
/** how many it would have now, those its sign burns for (a boss is as good as a crowd). Worked out once a step */
function HNA_in(w) {
  if (w.HNA_t === game.time) return w.HNA_n; const R0 = HNA_holdsTo(w); let n = 0; for (const m of ED.foes) { const q = d2(m.x, m.y, w.x, w.y); if (q < R0 * R0 && HNA_could(w, m, Math.sqrt(q))) n += m.boss ? HNA_CROWD : 1; } w.HNA_t = game.time; return (w.HNA_n = n);
}
/** the circle takes hold of all of them, and as it winds of those further off too */
function HNA_runeTakes(w, act, k) {
  const h = act.D.h, R0 = HNA_holdsTo(w, k); if (ED.net === 'client') return;
  for (const m of ED.foes) { if (m.boss || (m.act && (m.act.rank >= 5 || m.act.name === 'bound')) || act.holds.length >= HNA_C.most) continue; const d = Math.hypot(m.x - w.x, m.y - w.y); if (d > R0 || !HNA_could(w, m, d)) continue; act.holds.push(m); if (foeAct(m, { name: 'bound', by: h, wx: w.x, wy: w.y })) act.had = (act.had || 0) + 1; else act.holds.pop(); }
}
/** how far from its middle they are held: he comes down in the midst of them, and is seen */
const HNA_HELD = 21;
/** held to the floor by the circle's light, on both knees, those round it drawn in, those in its middle put out to its ring */
def('foeActs', 'bound', { rank: 5, noMind: true, noPush: true, noFlinch: true, update(dt, m, a) {
  const dx = a.wx - m.x, dy = a.wy - m.y, d = Math.hypot(dx, dy) || 1, v = d > HNA_HELD ? Math.min(190, (d - HNA_HELD) * 8) / Math.max(1, (m.mass || 1) * .7) : d < HNA_HELD - 4 ? -60 : 0; m.vx = dx / d * v; m.vy = dy / d * v; a.u = Math.min(1, a.t / .14); if (m.canFly && m.z > 0) m.z = Math.max(0, m.z - 130 * dt); return true; },
  wear: { rig: () => ({ pose: 'kneel', hurt: true, expr: 'wince' }), near: () => ({ pose: null, hurt: false, hnaBound: 1, expr: 'wince' }), blob: () => ({ squash: -.5, squint: true, flap: 0 }), crawler: () => ({ crouch: 1, hurt: 1, rear: 0, lunge: 0 }), worm: () => ({ sway: 0, writhe: 1 }), eye: () => ({ charge: 0 }) } });
/** borne down on both knees, the hands on the floor, straining against it (hnaBound) */
E.gesture('hnaBound', { word: v => (v ? {} : null), rank: 'hit', legs: true, fade: .03, out: .06, loop: true, keep: 'strain', beats: [['down', .09], ['strain', .5]], poses: {
  down: { kneel: 'both', hips: [-.05, 0, -.08], bend: [.95, 0, 0], handL: ['floor', .25, .3, 0], handR: ['floor', .3, .25, 0], head: [0, -.5], face: 'wince', ease: 'inQuad' }, strain: 'down' }, sway: { strain: { times: 2, bend: [.12, .12, 0], hips: [0, .02, .03] } } });

const HNA_runeUse = w => ({ thing: w, fight: true, sight: false, text: TX('light.prompt.drive'), verb: TX('light.verb.drive'), bot: () => HNA_in(w) >= HNA_CROWD,
  near: (h, more) => { const d = Math.hypot(h.x - w.x, h.y - w.y) - w.r; return d < HNA_C.leap + more && (d < 6 || HNA_clear(h, w)) ? Math.max(0, d) * (d < HNA_C.close ? .1 : 1) : null; },   // (from afar it waits behind whatever is at his feet)
  first: h => Math.hypot(h.x - w.x, h.y - w.y) < w.r + HNA_C.close && HNA_in(w) >= HNA_CROWD, can: h => !(w.spent > 0) && (HNA_in(w) > 0 || (!!h.act && h.act.atUse === w.use)), press: h => HNA_runeDrive(h, w) });
/** so many in it, and it is worth more than any one of them: its sign burns, and the button is the circle's before it is a foe's (17-hands.js: first) */
const HNA_CROWD = 3;
function HNA_runeDrive(h, w) {
  return HNA_drive(h, { h, u: w.use, x: w.x, y: w.y, holds: true,
    begin(act) { HNA_takesSign(act.D, w, w.x, w.y, w.signZ); HNA_runeTakes(w, act, 0); HNA_seen(h, () => HNA_runeWakes(w.x, w.y, w.r, h)); },
    wind(act, k, dt) { w.wind = Math.max(w.wind || 0, .15 + k); w.windT = game.time; HNA_runeTakes(w, act, k); if (k > 0 && Math.floor((k - dt / HNA_DRIVE.most) * 6) !== Math.floor(k * 6)) sfxAt('charge', w, { vol: .3, pitch: .8 + k * 1.4 }); },
    strike(act, k) { HNA_runeStrikes(h, w, k, act); }, stop() { w.wind = 0; } });
}
function HNA_runeStrikes(h, w, k, act) {
  const R0 = w.r * (1 + HNA_C.wide * k) + HNA_C.edge - 4, n = Math.max(HNA_in(w), act.had || 0); w.spent = TUNE.runeRest; w.wind = 0; handsEvent('driven', { h, what: 'rune', n, thing: w });
  HNA_seen(h, () => HNA_runeBlast(w.x, w.y, R0, k, h)); if (ED.net === 'client') return;
  const had = ED.foes.filter(m => m.act && m.act.name === 'bound' && m.act.by === h), met = new Set(); for (const m of had) endFoeAct(m, 'blast');
  const all = [], mul = TUNE.runeHit * (1 + .08 * Math.min(8, Math.max(0, n - 1))) * (1 + .6 * k);
  const hit = u => { met.add(u); const q = heroHit(h, mul, { tags: ['aoe', 'rune'], kb: 240, extra: { up: u.boss ? 0 : 125 + 45 * Math.random(), ang: Math.atan2(u.y - w.y, u.x - w.x), stun: .6, noNumber: !u.boss } }); if (!u.boss) all.push(q); return q; };
  hitCircle('hero', w.x, w.y, R0, hit); for (const m of had) if (m.alive && !met.has(m)) dealDamage(m, hit(m));   // (one too heavy to be drawn all the way in by then has it too: it was held)
  const sum = Math.round(all.reduce((a, q) => a + (q.dmg || 0), 0)); if (sum > 0) asWorld(() => HNA_runeSum(w.x, w.y, sum));
}
/** what it took from the lot of them, in one number: eight in a pile are none (a maker). Another copy hears of each of them by itself, and shows none of those (m.NET_sumT: 98-net.js, netFoeHurt) */
let HNA_runeSum = (x, y, n) => { if (OPT.numbers) P.text(x, y, 46 * MOV_tall(game.view), fmt(n), HNA_TEAL.lt, { scale: 2, bounce: true }); };
BUS.on('step', () => { if (ED.net === 'client') for (const m of ED.foes) { const a = m.act, by = a && a.name === 'bound' && a.by; if (by && by.rigState && by.rigState.hnaDrive) m.NET_sumT = game.time + .4; } }, 'global');
/** is foe m held by circle w? (On another copy its act says whose doing that is, and not which circle's: there it is the nearest) */
const HNA_heldBy = (w, m) => { const a = m.act; if (!a || a.name !== 'bound') return false; if (a.wx !== undefined) return a.wx === w.x && a.wy === w.y; const d = Math.hypot(m.x - w.x, m.y - w.y); return d < HNA_holdsTo(w, 1) && !ED.L.mkaWards.some(q => Math.hypot(m.x - q.x, m.y - q.y) < d); };
/** the circle has taken hold: it flares, and closes on them (a maker: 98-net.js) */
let HNA_runeWakes = (x, y, r0, by) => { if (HNA_mine(by)) return; sfxAt('hnd_breath_in', { x, y }, { pitch: .8 }); sfxAt('chime', { x, y }, { vol: .4, pitch: .55 }); FX.visual(.26, (r, u) => { r.decal(() => { r.groundRing(x, y, r0 * (1.25 - .3 * u), HNA_TEAL.hi, .9 * (1 - u)); r.groundRing(x, y, lerp(HNA_holdsTo({ r: r0 }), r0 * .75, E.ease.outQuad(u)), HNA_TEAL.lt, .8 * (1 - u * u)); }, { emissive: 1 }); L.add(x, y, 10, r0 * 2.6, .9 * (1 - u), { color: HNA_TEAL.base }); }); };
/** the blade is in: the floor flares, cracks of light run from the slot to the rim, a column stands up out of every glyph, and whoever knelt there is in the air (a maker) */
let HNA_runeBlast = (x, y, R0, k, by) => {
  if (HNA_mine(by)) return; const C = HNA_TEAL, seed = Math.floor(x * 7 + y * 13), rays = [];
  for (let i = 0; i < 9; i++) { let a = i / 9 * TAU + E.hash2(seed, i) * .5, d = 3; const pts = [[x + Math.cos(a) * d, y + Math.sin(a) * d]]; while (d < R0 - 3) { d = Math.min(R0 - 1, d + 4 + 5 * E.hash2(seed + i, d | 0)); a += (E.hash2(seed + i * 3, (d * 2) | 0) - .5) * .5; pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } rays.push(pts); }
  sfxAt('hnd_blade_stone', { x, y }, { pitch: .7 }); sfxAt('boom', { x, y }, { vol: .55, pitch: 1.25 }); sfxAt('chime', { x, y }, { vol: .5, pitch: .5 }); shake(5 + 3 * k); game.freeze(.03); game.after(.1, () => game.freeze(.075));   // (time stops once more with them in the air, and he is seen in the midst of them)
  if (ED.heroes.length < 2) game.flash('#bff6ff', .05, .14);
  P.ring(x, y, 5, R0 + 24, C.lt, .4); P.ring(x, y, 3, R0 + 6, C.hi, .28); P.bits(x, y, 2, 16, ['#8a8498', '#5d566f', C.base]); P.dust(x, y, 0, 12, { speed: 90 });
  for (let i = 0; i < 22; i++) { const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * R0; P.add({ kind: 'ember', x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, z: 1 + Math.random() * 4, vx: Math.cos(a) * 14, vy: Math.sin(a) * 14, vz: 50 + Math.random() * 90, drag: 1.4, max: .7 + Math.random() * .5, color: Math.random() < .4 ? C.hi : C.base }); }
  FX.visual(1.1, (r, u, f) => {
    const t = f.t, a = clamp(1 - t / .14, 0, 1), b = clamp(1 - t / 1.1, 0, 1), zm = r.view.zoom || 1;
    r.decal(g => {
      if (a > 0) { r.groundDisc(x, y, R0, C.lt, .5 * a); r.groundDisc(x, y, R0 * .55, C.hi, .4 * a); } r.groundRing(x, y, R0, C.lt, .8 * b);
      for (const pts of rays) for (let i = 1; i < pts.length; i++) { const p = r.w(...pts[i - 1], 0), q = r.w(...pts[i], 0), on = clamp(t / .1 * pts.length - i, 0, 1); if (on > 0) px.blend(g, b * on, 'normal', () => px.line(g, p[0], p[1], q[0], q[1], b > .5 ? C.hi : C.base, Math.max(1, Math.round((b > .66 ? 2 : 1) * zm)))); }
    }, { emissive: 1 });
    if (t < .42) for (let i = 0; i < 12; i++) { const v = clamp(t / .42 - (i % 3) * .05, 0, 1), an = i / 12 * TAU + seed; HNA_shaft(r, x + Math.cos(an) * R0 * .92, y + Math.sin(an) * R0 * .92, 50 * E.ease.outCubic(v), 1.3 * (1 - v), v > 0 ? 1 - v : 0); }
    if (t < .2) HNA_shaft(r, x, y, 110 * E.ease.outCubic(t / .2), 2.2 * (1 - t / .2), .8 * (1 - t / .2));
    L.add(x, y, 14, R0 * 3, .95 * b * b, { color: C.base });
  });
};
/** a shaft of light standing on (x, y): h tall, w wide at its foot, a strong */
function HNA_shaft(r, x, y, h, w, a, C = HNA_TEAL) {
  if (a < .04 || !r.visible(x, y, 0, 20, h + 20, 20)) return;
  r.queue(x, y, 0, g => { const zm = r.view.zoom || 1, [X, Y] = r.w(x, y, 0), [, T] = r.w(x, y, h), W = Math.max(1, w * zm); px.glow(g, 1); px.blend(g, a * .45, 'add', () => px.poly(g, [[X - W * 1.8, Y], [X - W * .7, T], [X + W * .7, T], [X + W * 1.8, Y]], C.base)); px.blend(g, a, 'add', () => px.poly(g, [[X - W * .8, Y], [X, T], [X + W * .8, Y]], C.lt)); }, { emissive: true, bias: .3 });
}
/** it has its light again */
function HNA_runeBack(w) { sfxAt('chime', w, { vol: .3, pitch: .9 }); P.ring(w.x, w.y, 4, w.r + 3, HNA_TEAL.lt, .5); P.glints(w.x, w.y, 6, 6, HNA_TEAL.lt, w.r); }

/** the sign: a slot in its middle, and over it a blade of light that shows what wants to be done, faint while one or two stand in it, burning once there are three */
function HNA_slotDraw(w, r) {
  const C = HNA_TEAL, t = game.time, zm = r.view.zoom || 1, in1 = HNA_in(w), want = w.use.who ? 0 : in1 >= HNA_CROWD ? 1 : in1 > 0 ? .45 : 0; if (viewFirst(r)) { w.sign = approach(w.sign || 0, want, 1 / 60 * 5); if (!(game.time - (w.windT || -9) < .1)) w.wind = approach(w.wind || 0, 0, 1 / 60 * 6); } const s = w.sign || 0, wd = Math.max(w.wind || 0, w.use.k > 0 ? .15 + w.use.k : 0);
  r.decal(g => { const A = r.w(w.x - 4.4, w.y, 0), B = r.w(w.x, w.y - 1.5, 0), D = r.w(w.x + 4.4, w.y, 0), F = r.w(w.x, w.y + 1.5, 0); px.poly(g, [A, B, D, F], '#071318'); for (const [p, q] of [[A, B], [B, D], [D, F], [F, A]]) px.line(g, p[0], p[1], q[0], q[1], s > .5 ? C.hi : C.base);
    if (wd > 0) { r.groundDisc(w.x, w.y, w.r * (1 - .25 * wd), C.lt, .16 + .3 * wd); r.groundRing(w.x, w.y, HNA_holdsTo(w, Math.max(0, wd - .15)), C.lt, .8); } }, { emissive: .9 });
  for (const m of ED.foes) if (HNA_heldBy(w, m) && r.visible(m.x, m.y, 0, 20, 40, 20)) HNA_threads(w, m, r);
  if (s < .04) return; const c = (t / 1.2) % 1, down = c < .5 ? 0 : c < .58 ? E.ease.inQuad((c - .5) / .08) : 1, a = s * (c < .1 ? c / .1 : c > .84 ? (1 - c) / .16 : 1), near = Math.min(...ED.heroes.map(q => (q.alive ? Math.hypot(q.x - w.x, q.y - w.y) : 99))), over = 27 * clamp((17 - near) / 8, 0, 1), z = over + lerp(11 + 3 * E.ease.outQuad(Math.min(1, c * 2)), over > 0 ? 3 : -5, down);   // (it rises, comes down into the slot, and is there again; over the head of one who stands in the way of it)
  w.signZ = z; HNA_ghost(r, w.x, w.y, z, a, s > .9); if (s > .5 && c > .22 && c < .58) { const v = (c - .22) / .36; r.decal(() => r.groundRing(w.x, w.y, lerp(HNA_holdsTo(w), w.r * .4, E.ease.inQuad(v)), C.lt, .85 * (s - .5) * 2 * Math.sin(v * Math.PI)), { emissive: 1 }); }   // (and what stands round it is drawn in: a ring runs in from as far as it reaches as the blade comes down)
  if (down > 0 && c < .84 && !over) { const v = (c - .5) / .34; r.decal(() => { r.groundRing(w.x, w.y, 3 + 15 * v, C.hi, s * (1 - v)); r.groundRing(w.x, w.y, 2 + 13 * v, C.lt, s * .8 * (1 - v)); }, { emissive: 1 }); }
}
/** its blade lights up as the third of them comes within its reach, and is heard, a sword drawn (once in a while, and where a hero is near enough to see it) */
BUS.on('step', () => { const L0 = ED.L; if (!L0 || !L0.mkaWards || MOV.off) return; for (const w of L0.mkaWards) { const hot = !!w.use && !(w.spent > 0) && !w.use.who && ED.heroes.some(h => HND_plays(h) && h.alive && d2(h.x, h.y, w.x, w.y) < 170 * 170) && HNA_in(w) >= HNA_CROWD; if (hot && !w.HNA_hot && !((w.HNA_rang || -9) > game.time - 5)) { w.HNA_rang = game.time; sfxAt('hnd_blade_out', w, { vol: .7, pitch: .72 }); } w.HNA_hot = hot; } }, 'global');
/** a blade of light, point down, its point z over the floor at (x, y); what is under the floor is not drawn */
function HNA_ghost(r, x, y, z, a, hot, len = 17, C = HNA_TEAL) {
  if (a < .04) return; const tl = MOV_tall(r.view);
  r.queue(x, y, 0, g => {
    const zm = r.view.zoom || 1, p = q => r.w(x, y, Math.max(0, q) * tl), tip = p(z), neck = p(z + len), top = p(z + len + 6), X = Math.round(tip[0]), W = Math.max(1, Math.round(1.6 * zm)), e = Math.round(4.6 * zm), T = Math.round(tip[1]), N = Math.round(neck[1]), O = Math.round(top[1]); if (N >= T) return;
    const body = (d, blade, hilt) => { px.poly(g, [[X - W - d, N], [X + W + d, N], [X + W + d, T - 3 * zm], [X, T + d], [X - W - d, T - 3 * zm]], blade); px.rect(g, X - e - d, N - 1 - d, 2 * e + 1 + 2 * d, 2 + 2 * d, hilt); px.rect(g, X - 1 - d, O - d, 2 + 2 * d, N - O + d, hilt); };
    px.glow(g, 1); r.glowDisc(g, X, (T + N) / 2, 11 * zm, C.base, (hot ? .34 : .16) * a); px.blend(g, a, 'normal', () => { body(1, '#0c2a30', '#0c2a30'); body(0, C.lt, '#ffe9a8'); px.line(g, X, N + 1, X, T - 2, C.hi); px.rect(g, X - 1, O - 1, 2, 2, C.hi); });
  }, { emissive: true, bias: .6 });
}
/** what the circle holds a foe down by: light from its rim over the foe's back, two threads to one in it, and one, taut, to one that is still being drawn there */
function HNA_threads(w, m, r) {
  const a0 = Math.atan2(m.y - w.y, m.x - w.x), z = (m.head || 20) * .42 * (m.scale || 1) + (m.z || 0), out = Math.hypot(m.x - w.x, m.y - w.y) > w.r * 1.25;
  r.queue(m.x, m.y, z, g => { px.glow(g, 1); const [X, Y] = r.w(m.x, m.y, z); for (const da of out ? [0] : [-.45, .5]) { const [x, y] = r.w(w.x + Math.cos(a0 + da) * w.r * .92, w.y + Math.sin(a0 + da) * w.r * .92, 0); px.blend(g, .55, 'add', () => px.line(g, x, y, X, Y, HNA_TEAL.base, 2)); zig(g, x, y, X, Y, HNA_TEAL.lt, 1, 1.6, (m.x * 3 + da * 9) | 0); } }, { emissive: true, bias: .4 });
}
/** a spent circle: its glyphs burnt out, and the light coming back round it, a spark at the head of it */
function HNA_spentDraw(w, r) {
  const u = clamp(1 - w.spent / Math.max(.1, TUNE.runeRest), 0, 1), C = HNA_TEAL, a0 = -Math.PI / 2, a1 = a0 + TAU * u, x = w.x + Math.cos(a1) * w.r * .89, y = w.y + Math.sin(a1) * w.r * .89; w.sign = 0; w.wind = 0;
  r.decal(() => { r.groundArc(w.x, w.y, w.r * .74, w.r + 2.4, a1, a0 + TAU, '#15131c', .82); r.groundRing(w.x, w.y, w.r, '#39424c', .7); r.groundDisc(w.x, w.y, 6, '#0a0c12', .6); for (let i = 0; i < 5; i++) { const b = i * TAU / 5 + w.x; r.groundDisc(w.x + Math.cos(b) * 7, w.y + Math.sin(b) * 7, 1.6, '#0a0c12', .5); } }, { emissive: 0 });
  r.decal(() => { r.groundDisc(x, y, 3.4, C.base, .4); r.groundDisc(x, y, 1.6, C.hi, .95); }, { emissive: 1 }); L.add(x, y, 4, 26, .6, { color: C.base }); L.add(w.x, w.y, 4, w.r + 14, .06 + .3 * u, { color: C.sh });
}
def('placers', 'runes', { place(L0) { for (const w of L0.mkaWards || []) addUse(L0, HNA_runeUse(w)); } });

/* ---- the nest: into its mouth ---- */
/** does it gape: it bursts inward, whatever it has left; shut it only takes the blow */
const HNA_gapes = n => n.open > .2 || n.birth > 0 || !!n.NET_o;
const HNA_nestUse = n => ({ thing: n, fight: true, sight: false, size: n.r + 13, text: TX('light.prompt.drive'), verb: TX('light.verb.drive'), bot: () => HNA_gapes(n), can: () => !n.dead, press: h => HNA_nestDrive(h, n) });
function HNA_nestDrive(h, n) {
  return HNA_drive(h, { h, u: n.use, x: n.x, y: n.y, z: n.H * .4, reach: n.r + h.r + .2, away: n.r + h.r + 3, holds: true,
    begin(act) { HNA_takesSign(act.D, n, n.x, n.y, n.H + 5); if (ED.net !== 'client') n.cd = Math.min(n.cd, .3); },   // (it smells him over it, and opens: whoever holds the blade up has his moment)
    wind(act, k) { n.sqV += Math.sin(game.time * 38) * (2 + 6 * k); if (k > 0 && HNA_gapes(n)) act.D.open = true; }, strike(act, k) { HNA_nestStrikes(h, n, k); } });
}
function HNA_nestStrikes(h, n, k) {
  if (n.dead) return; const wide = HNA_gapes(n), kids = (n.kids || []).filter(m => m.alive), hit = (scale, o, ang) => heroHit(h, TUNE.nestHit * scale, { tags: [o.kb ? 'aoe' : 'melee', 'rune'], kb: o.kb || 0, extra: Object.assign({ ang }, o.x) }), at = Math.atan2(n.y - h.y, n.x - h.x);
  handsEvent('driven', { h, what: 'nest', n: kids.length, thing: n }); n.sqV = wide ? -16 : -8; n.sign = 0; HNA_seen(h, () => HNA_nestTorn(n.x, n.y, n.H, wide ? kids.map(m => [netR1(m.x), netR1(m.y)]) : null, h)); if (ED.net === 'client') return;
  if (!wide) { hitThing(n, hit(1 + .5 * k, {}, at)); n.cd = Math.max(n.cd, 3); return; }
  n.cd = 9; n.birth = 0; game.after(HNA_DRIVE.back, () => {   // (it draws itself together about the blade, and bursts)
    if (n.dead) return; n.hp = Math.min(n.hp, 1); hitThing(n, hit(1, {}, at));
    hitCircle('hero', n.x, n.y, 44, u => hit(.6, { kb: 150, x: { up: 90 } }, Math.atan2(u.y - n.y, u.x - n.x)));
    kids.forEach((m, i) => game.after(.05 + .07 * i, () => { if (m.alive && ED.foes.includes(m)) dealDamage(m, hit(1, { kb: 60, x: { amount: m.hp * 4 + 1, up: 80, noNumber: true } }, Math.atan2(m.y - n.y, m.x - n.x))); }));   // (the brood with it, one after another)
  });
}
/** the blade in a nest: it draws itself together about it, and a thread of it runs out to each of its brood (kids: where they stand); null: shut, and the blade only sticks. A maker */
let HNA_nestTorn = (x, y, H, kids, by) => {
  if (HNA_mine(by)) return; sfxAt('hnd_blade_in', { x, y }, { pitch: .75 }); shake(3); game.freeze(.05); P.bits(x, y, H, 10, ['#9a2e4a', '#c85a6e', '#6a1a34', '#f0a0a8']); if (!kids) { sfxAt('hnd_growl', { x, y }, { pitch: 1.7, vol: .5 }); return; }
  const T = HNA_DRIVE.back; sfxAt('hnd_breath_in', { x, y }, { pitch: 1.5 }); game.after(T, () => { sfxAt('hnd_body_soft', { x, y }, { pitch: .6 }); P.ring(x, y, 5, 52, '#f0e070', .32); });
  FX.visual(.9, (r, u, f) => {
    const t = f.t, v = clamp(t / T, 0, 1), a = clamp(1 - Math.max(0, t - T) / .7, 0, 1);
    if (t < T) { r.decal(() => { for (let i = 0; i < 3; i++) { const q = clamp(1.25 - v - i * .22, 0, 1); if (q > 0 && q < 1) r.groundRing(x, y, 8 + 44 * q, i % 2 ? '#ff8a9a' : '#ffe0a0', .9 * (1 - q)); } }, { emissive: .9 }); L.add(x, y, H + 4, 60 + 40 * v, .3 + .5 * v, { color: '#f0e070' }); return; }
    r.decal(g => { kids.forEach(([kx, ky], i) => { const s = t - T - .07 * i, q = clamp(s / .06, 0, 1), b = clamp(1 - (s - .06) / .35, 0, 1); if (q <= 0 || b <= 0) return; const [X0, Y0] = r.w(x, y, 0), [X1, Y1] = r.w(lerp(x, kx, q), lerp(y, ky, q), 0); px.blend(g, b, 'normal', () => { px.line(g, X0, Y0, X1, Y1, '#c8304a', 3); px.line(g, X0, Y0, X1, Y1, '#f0e070', 1); }); }); }, { emissive: .8 });
    L.add(x, y, 10, 90, .8 * a * a, { color: '#ffb070' });
  });
};
/** a blade of light over its mouth as it opens: now */
function HNA_nestSign(n, r) {
  if (!n.use || n.dead || n.use.who) return; const h = nearestHero(n.x, n.y), near = h && Math.hypot(h.x - n.x, h.y - n.y) < 70; if (viewFirst(r)) n.sign = approach(n.sign || 0, near && HNA_gapes(n) ? 1 : 0, .12);
  if (n.sign > .04) { const c = (game.time / .5) % 1; HNA_ghost(r, n.x, n.y, n.H + 7 - 8 * E.ease.inQuad(c), n.sign * (c > .85 ? (1 - c) / .15 : 1), true); }
}
def('placers', 'nests', { place(L0) { for (const n of L0.mkaNests || []) addUse(L0, HNA_nestUse(n)); } });

/* ---- the pylon: at its foot, and all it holds goes through the floor ---- */
/** charged so far a blade is worth it; reach: how far its charge goes through the floor, and what each part of a whole charge adds; next: how long till a linked one goes (s); drink: how much more it takes in while the blade is held up (a second) */
const HNA_PY = { from: .3, reach: 46, more: 54, next: .13, drink: .5 }, HNA_VOLT = { arc: '#b890ff', storm: '#ffe45a', hot: '#fff6c0' };
const HNA_pylonUse = p => ({ thing: p, fight: true, sight: false, size: p.r + 14, text: TX('light.prompt.drive'), verb: TX('light.verb.drive'), bot: () => p.charge > .5 && !!nearestEnemy('hero', p.x, p.y, 60), can: h => p.charge >= HNA_PY.from || (!!h.act && h.act.atUse === p.use), press: h => HNA_pylonDrive(h, p) });
function HNA_pylonDrive(h, p) {
  const a = Math.atan2(h.y - p.y, h.x - p.x), f = 8.5;
  return HNA_drive(h, { h, u: p.use, x: p.x + Math.cos(a) * f, y: p.y + Math.sin(a) * f, holds: true, begin(act) { HNA_takesSign(act.D, p, p.x + Math.cos(a) * 10, p.y + Math.sin(a) * 10, 6); },
    wind(act, k, dt) { if (k > 0) { p.charge = Math.min(1, p.charge + HNA_PY.drink * dt); p.wob = Math.max(p.wob, k); act.D.lit = k; } }, strike() { HNA_pylonStrikes(h, p); } });
}
function HNA_pylonStrikes(h, p) { handsEvent('driven', { h, what: 'pylon', n: 1 + p.links.filter(q => q.charge >= HNA_PY.from).length, thing: p }); HNA_earths(h, p, new Set(), h.x, h.y); }
/** pylon p gives up all it holds through the floor about it, and each charged one it is linked to after it (gone: those that have) */
function HNA_earths(h, p, gone, bx, by) {
  const k = p.charge; gone.add(p); if (k < .05) return; const R0 = HNA_PY.reach + HNA_PY.more * k, at = [];
  if (ED.net !== 'client') {
    const hit = u => heroHit(h, TUNE.pylonHit * (.5 + k), { el: 'storm', tags: ['aoe', 'rune'], kb: 90, extra: { up: u.boss ? 0 : 70 + 60 * k, ang: Math.atan2(u.y - p.y, u.x - p.x), stun: .5 + .5 * k, statusChance: 1 } });
    eachEnemy('hero', p.x, p.y, R0, u => { at.push([netR1(u.x), netR1(u.y)]); dealDamage(u, hit(u)); }); eachThing(p.x, p.y, R0, t => { if (t.kind !== 'pylon') hitThing(t, hit(t)); });   // (what is in the floor charges no pylon: it would never be over)
    p.charge = 0;
  } else { p.NET_own = game.time + .8; p.charge = 0; }
  p.flash = .15; p.wob = 1; p.sign = 0; HNA_seen(h, () => HNA_earthed(p.x, p.y, R0, k, at.slice(0, 24), bx, by, h));
  for (const q of p.links) if (!gone.has(q) && q.charge >= HNA_PY.from) { gone.add(q); game.after(HNA_PY.next, () => { if (ED.L && ED.L.things.includes(q)) HNA_earths(h, q, gone, p.x, p.y); }); }
}
/** the charge of a pylon in the floor: roots of lightning out to R0, a bolt up through each who stood there (at), and one from the blade (bx, by) or from the pylon before it. A maker */
let HNA_earthed = (x, y, R0, k, at, bx, by, who) => {
  if (HNA_mine(who)) return; const V = HNA_VOLT, seed = Math.floor(x * 3 + y * 7), roots = [];
  for (let i = 0; i < 10; i++) { let a = i / 10 * TAU + E.hash2(seed, i) * .5, d = 5; const pts = [[x, y]]; while (d < R0) { d = Math.min(R0, d + 7 + 6 * E.hash2(seed + i, d | 0)); a += (E.hash2(seed + i * 5, (d * 2) | 0) - .5) * .45; pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } roots.push(pts); }
  sfxAt('zap', { x, y }, { vol: .8, pitch: .7 }); sfxAt('boom', { x, y }, { vol: .35 + .3 * k, pitch: 1.5 }); sfxAt('hnd_blade_stone', { x, y }, { pitch: .85, vol: .7 }); shake(3 + 3 * k); game.freeze(.03 + .05 * k); P.ring(x, y, 4, R0 + 8, V.hot, .3); P.sparks(x, y, 4, 14, null, { color: V.storm, hot: '#ffffff' });
  FX.visual(.55, (r, u, f) => {
    const t = f.t, go = clamp(t / .12, 0, 1), b = clamp(1 - t / .55, 0, 1), zm = r.view.zoom || 1;
    r.decal(g => {
      if (t < .1) r.groundDisc(x, y, R0 * go, V.arc, .3 * (1 - t / .1)); r.groundRing(x, y, R0 * go, V.storm, .8 * b);
      roots.forEach((pts, i) => { for (let j = 1; j < pts.length * go; j++) { const [X0, Y0] = r.w(pts[j - 1][0], pts[j - 1][1], 0), [X1, Y1] = r.w(pts[j][0], pts[j][1], 0); px.blend(g, b, 'normal', () => { zig(g, X0, Y0, X1, Y1, V.arc, Math.max(2, Math.round(3 * zm * b)), 2.4, seed + i); zig(g, X0, Y0, X1, Y1, b > .5 ? '#ffffff' : V.storm, 1, 2, seed + i); }); } });
    }, { emissive: 1 });
    if (t < .3) for (const [ux, uy] of at) r.queue(ux, uy, 0, g => { const [X0, Y0] = r.w(ux, uy, 0), [X1, Y1] = r.w(ux, uy, 30); px.glow(g, 1); px.blend(g, 1 - t / .3, 'normal', () => { zig(g, X0, Y0, X1, Y1, V.arc, 3, 3, (ux * 5) | 0); zig(g, X0, Y0, X1, Y1, '#ffffff', 1, 3, (ux * 5) | 0); }); }, { emissive: true, bias: .6 });
    if (t < .22) r.queue((x + bx) / 2, (y + by) / 2, 6, g => { const [X0, Y0] = r.w(bx, by, 5), [X1, Y1] = r.w(x, y, 20); px.glow(g, 1); zig(g, X0, Y0, X1, Y1, V.arc, 3, 5, seed + 1); zig(g, X0, Y0, X1, Y1, '#ffffff', 1, 4, seed + 1); }, { emissive: true, bias: .6 });
    L.add(x, y, 16, R0 * 2, 1.1 * b * b, { color: '#d8c0ff' });
  });
};
/** a charged pylon's sign: the blade of light at its foot, on the side of whoever is near */
function HNA_pylonSign(p, r) {
  if (!p.use || p.use.who) return; const h = nearestHero(p.x, p.y), d = h ? Math.hypot(h.x - p.x, h.y - p.y) : 999; if (viewFirst(r)) p.sign = approach(p.sign || 0, p.charge >= HNA_PY.from && d < 44 ? 1 : 0, .1);
  if (p.sign > .04 && h) { const a = Math.atan2(h.y - p.y, h.x - p.x), c = (game.time / .9) % 1; HNA_ghost(r, p.x + Math.cos(a) * 10, p.y + Math.sin(a) * 10, 9 - 13 * E.ease.inQuad(c), p.sign * (c > .85 ? (1 - c) / .15 : .9), p.charge > .6, 14); }
}
def('placers', 'pylons', { place(L0) { for (const p of L0.mkaPylons || []) addUse(L0, HNA_pylonUse(p)); } });
BUS.on('draw', ({ r }) => { const L0 = ED.L; if (!L0 || MOV.off) return; for (const h of ED.heroes) if (h.rigState && (h.rigState.hnaDrive || h.rigState.hnaHigh)) HNA_lightBlade(h, r); for (const n of L0.mkaNests || []) if (r.visible(n.x, n.y, 0, 30, 60, 30)) HNA_nestSign(n, r); for (const p of L0.mkaPylons || []) if (r.visible(p.x, p.y, 0, 30, 60, 30)) HNA_pylonSign(p, r); }, 'global');

/* ---------- 2. THE LIGHT IN HIS LEFT HAND ---------- */
/** what may be carried: the lantern of a post in the dark, and a brand out of any warm fire. burn: how long one lasts in his hand (s); back: how long till its place has another; pool, last: the fire it breaks into, how wide and how long (s); hit: the blow of
 *  its breaking (x TUNE.lightHit); off: what the engine has him hold (section 30); glow: [reach, and how much more of it while it is whole, strength, and how much more] */
const HNA_LIGHTS = { lantern: { off: 'postlamp', burn: () => TUNE.lanternBurn, back: 20, pool: 27, last: 4.5, hit: 1, glow: [44, 88, .55, .78], tall: 11, color: '#ffb060' }, torch: { off: 'torch', burn: () => TUNE.brandBurn, back: 9, pool: 19, last: 2.6, hit: .7, glow: [40, 62, .5, .55], tall: 5, color: '#ff9a4a' } };
/** grab: how long his hand is on its way to it (s), and take: how long he brings it to him, till it hangs from his hand by the engine's hold (HNA_brought); tap: a press shorter than this sets it down; cock: when his arm begins to go back (a tap is over by then, and nothing has moved), and how long that takes; still: how long he stands before he holds it up; high: how much further it reaches then; go: how long the throw's arm takes, lead: how far into that it leaves his hand; down: how long he bends to set it down; near: how near one is to be taken, past his edge and its own: an arm's length, for he takes it on the run; far, arc: the shortest throw, how high it flies;
 *  heavy: the share of his life a blow takes that knocks it out of his hand; touch: how near a flame lights (a cold lantern from twice as far); said: how long the word on throwing stands (s); again: a press of the use button that comes so soon after the last is one of a run (as HLD_K's: 34a-holds.js) */
const HNA_L = { grab: .1, take: .19, tap: .17, cock: [.08, .16], still: .55, high: 1.16, go: .3, lead: .085, down: .32, near: 14, far: 22, arc: 20, heavy: .11, touch: 7, said: 5, again: .45 };
/** which fires have a brand in them to be had: those of warm light in a bowl, a drum or on a stand */
const HNA_FIRES = { brazier: 11, firedrum: 14, torch: 0 }, HNA_warm = c => { const v = parseInt((c || '#000000').slice(1), 16); return (v >> 16 & 255) > 200 && (v & 255) < 150; };
/** a light that can be carried, at home in `home` (a post of the dark's, or a fire of the level's): st 3 at home, 1 in a hand (by), 2 in the air (fl: its flight), 0 on the floor, 4 gone, and another comes (back) */
function HNA_light(what, home, z) {
  return { kind: 'HNA_light' /* not words */, what, home, x: home.x, y: home.y, z, hz: z, r: 2, st: 3, fuel: 0, by: null, fl: null, back: 0, up: 0, cock: -1, grab: 0, t: 0, ph: (home.x * 7 + home.y * 3) % 9, mapColor: null, update(dt) { HNA_lightStep(this, dt); }, draw(r) { HNA_lightDraw(this, r); } };
}
const HNA_K = t => HNA_LIGHTS[t.what];
/** may it be taken from where it is: a post's lantern while it burns, a brand as long as its fire stands there */
const HNA_isLit = t => t.st === 3 ? (t.what === 'lantern' ? t.home.fuel > .06 : !!ED.L && ED.L.torches.includes(t.home)) : t.st === 0 && t.fuel > .02;
/** where its flame is */
function HNA_flameAt(t) {
  const h = t.by; if (t.st !== 1 || !h) return [t.x, t.y, t.z + (t.what === 'lantern' ? 5 : 4)];
  if (t.grab > 0) return HNA_homeAt(t); const f = HNA_man(h) && t.lent && h.rig.flame && h.rig.flame(); if (f) return f; const q = h.rig.hand('L'), u = HNA_brought(t), p = u < 1 ? HNA_homeAt(t) : q, z = t.what === 'lantern' ? -5 : 6; return [lerp(p[0], q[0], u), lerp(p[1], q[1], u), lerp(p[2], q[2], u) + z * u];
}
/** how far he has brought it from its place to his hand, 0 to 1 (t.lent: it is there). The engine takes a hand that a point still has for a busy one, and would bring a new thing up out of his belt: until that point has let go it is drawn here, on its way */
const HNA_brought = t => (t.grab > 0 ? 0 : t.lent ? 1 : E.ease.inOutSine(clamp((t.t - HNA_L.grab) / HNA_L.take, 0, 1)));
/** where his hand finds it: at home, or where it lies */
const HNA_homeAt = t => (t.from ? t.from : [t.x, t.y, t.z + 4]);
/** hero h takes it, on the run: his left hand alone has to do with it */
function HNA_takes(h, t) {
  const home = t.st === 3; if (!HNA_isLit(t) || h.HNA_l) return false; const H0 = t.home, a = Math.atan2(h.y - H0.y, h.x - H0.x);
  t.from = !home ? [t.x, t.y, 4] : t.what === 'lantern' ? [H0.x + Math.cos(H0.arm) * 6, H0.y + Math.sin(H0.arm) * 6, 24] : [H0.x + Math.cos(a) * 5, H0.y + Math.sin(a) * 5, t.hz + 5];
  if (home) { t.fuel = t.what === 'lantern' ? H0.fuel : 1; if (t.what === 'lantern') { H0.fuel = 0; H0.swv += 6; } }
  t.st = 1; t.by = h; h.HNA_l = t; t.fl = null; t.cock = -1; t.goes = null; t.up = 0; t.grab = HNA_L.grab; t.t = 0; t.lent = false; t.mapColor = HNA_K(t).color; sfxAt('hnd_grip', t, { pitch: 1.2 }); if (t.what === 'torch' && home) { sfxAt('hnd_fire', t, { vol: .5, pitch: 1.3 }); P.fire(t.from[0], t.from[1], t.from[2], 4, { size: 2.2, speed: 16 }); }
}
/** it is out of his hand: he has it no more */
function HNA_free(t) { const h = t.by; if (h && h.HNA_l === t) h.HNA_l = null; t.by = null; t.cock = -1; t.goes = null; t.grab = 0; t.mapColor = t.st === 4 ? null : HNA_K(t).color; }
/** it flies from p to (x, y) (hard: thrown, it breaks where it comes down; home: back to its place) */
function HNA_fly(t, p, x, y, o) { const d = Math.hypot(x - p[0], y - p[1]); t.fl = { x0: p[0], y0: p[1], z0: p[2], x1: x, y1: y, t: 0, T: o.T || clamp(d / 205, .22, .62), arc: o.arc === undefined ? 6 : o.arc, hard: !!o.hard, home: !!o.home, by: t.by || o.by || null, lx: p[0], ly: p[1] }; t.st = 2; t.x = p[0]; t.y = p[1]; t.z = p[2]; HNA_free(t); }
/** where a throw toward at comes down: [x, y] */
function HNA_landAt(h, at) { const a = Math.atan2(at[1] - h.y, at[0] - h.x), d = clamp(Math.hypot(at[0] - h.x, at[1] - h.y), HNA_L.far, Math.max(HNA_L.far, TUNE.lightThrow)); return [h.x + Math.cos(a) * d, h.y + Math.sin(a) * d]; }
/** where it leaves from: his hand; by a wall that hand is over the rock, and it leaves from himself (or it would end there in its first step) */
const HNA_leaves = (h, t) => { const p = HNA_flameAt(t).slice(), m = ED.L.map; if (m.solidAt(p[0], p[1]) || !m.los(h.x, h.y, p[0], p[1])) { p[0] = h.x; p[1] = h.y; } return p; };
/** h lets go of what he carries: thrown toward at, or set down at his side (null), on its own bare place if he stands by that */
function HNA_lets(h, t, at) {
  const p = HNA_leaves(h, t), L0 = ED.L; if (t.what === 'lantern') p[2] -= 4; p[2] = Math.max(2, p[2]);
  if (at) {
    const [x, y] = HNA_landAt(h, at); HNA_fly(t, p, x, y, { hard: true, arc: HNA_L.arc + Math.hypot(x - h.x, y - h.y) * .12 }); if (!(h.HNA_go > 0)) h.HNA_go = HNA_L.go;
    handsEvent('hurled', { thing: t, by: h, ang: Math.atan2(y - t.y, x - t.x) }); sfxAt('hnd_whoosh', h, { pitch: 1.15 }); return;
  }
  if (Math.hypot(t.home.x - h.x, t.home.y - h.y) < 24) { HNA_fly(t, p, t.home.x + (t.what === 'lantern' ? Math.cos(t.home.arm) * 6 : 0), t.home.y + (t.what === 'lantern' ? Math.sin(t.home.arm) * 6 : 0), { home: true, arc: 4 }); h.HNA_dn = HNA_L.down; h.HNA_dnAt = [t.fl.x1, t.fl.y1, t.hz + 5]; return; }
  let x = h.x, y = h.y; for (const da of [-.9, -1.6, .9, 0, 1.6, Math.PI]) { const a = h.facing + da, qx = h.x + Math.cos(a) * 9, qy = h.y + Math.sin(a) * 9; if (botWalkable(L0, qx, qy) && !MOV_solidAt(L0, qx, qy, 3)) { x = qx; y = qy; break; } } HNA_fly(t, p, x, y, { T: .16, arc: 0 }); h.HNA_dn = HNA_L.down; h.HNA_dnAt = null;
}
/** a blow has knocked it out of his hand: it comes to lie further off, still burning */
function HNA_knocked(h, ang) {
  const t = h.HNA_l, L0 = ED.L; if (!t || t.st !== 1) return; const p = HNA_leaves(h, t); let x = h.x, y = h.y; for (const d of [34, 26, 18, 10]) for (const da of [0, .5, -.5, 1, -1]) { const qx = h.x + Math.cos(ang + da) * d, qy = h.y + Math.sin(ang + da) * d; if (x === h.x && y === h.y && botWalkable(L0, qx, qy) && L0.map.los(h.x, h.y, qx, qy)) { x = qx; y = qy; } }
  HNA_fly(t, p, x, y, { arc: 16, T: .42 }); sfxAt('hnd_slip', h, {}); sfxAt('clang', h, { vol: .3, pitch: 1.5 });
}
/** how far its light reaches and how strong it is, as it burns down */
const HNA_reach = t => { const [a, b, i, j] = HNA_K(t).glow, f = clamp(t.fuel, 0, 1), k = (1 + (HNA_L.high - 1) * t.up); return [(a + b * Math.sqrt(f)) * k, i + j * f]; };
function HNA_lightStep(t, dt) {
  const L0 = ED.L, K = HNA_K(t); t.t += dt; if (t.st === 3) return;
  if (t.st === 4) { if (ED.net !== 'client' && (t.back -= dt) <= 0) HNA_home(t, 0); return; }
  t.fuel = Math.max(0, t.fuel - dt / Math.max(1, K.burn())); if (t.fuel < .12 && Math.random() < dt * 5) { const f = HNA_flameAt(t); P.add({ kind: 'ember', x: f[0], y: f[1], z: f[2], vz: 14, max: .7, color: '#ff8a3a' }); }
  if (t.fuel <= 0 && ED.net !== 'client') { HNA_out(t); return; }
  if (t.st === 2) { if (t.fl || ED.net !== 'client') HNA_flies(t, dt); return; } if (t.st === 0) return;   // (another's, on a client: where its record says)
  const h = t.by; if (!h || !h.alive || h.dead || !ED.heroes.includes(h) || h.HNA_l !== t) { if (h && h.HNA_l === t) h.HNA_l = null; t.st = 0; t.z = 0; HNA_free(t); return; }
  t.x = h.x; t.y = h.y; t.z = h.z || 0; t.grab = Math.max(0, t.grab - dt); if (t.what === 'torch' && (h.z || 0) < 2 && MOV_deep(L0, h.x, h.y)) { if (ED.net !== 'client') HNA_out(t); return; }   // (a brand is out in the water)
  const calm = h.idleT > HNA_L.still && t.lent; t.up = approach(t.up, calm ? 1 : 0, dt * (calm ? 3 : 6)); if (t.cock >= 0) HNA_cocked(h, t, dt); if (t.st === 1 && t.grab <= 0) HNA_kindles(h, t, dt);
}
/** hero h has pressed the use button, now, for whatever it was: the run of presses that this is one of, each less than HNA_L.again after the one before. { at: when the last came, did: has one of them been taken, by whatever takes a press (a foe on its knees, a thing at his feet, a light),
 *  keeps: the press that is down would set his light down, and must not }. What comes of a press in a run that has done something was not meant: he who hammers it by a brazier had the brand in his hand and on the floor four times a second. In a run that has had nothing to do yet it was: he pressed too soon, and again */
function HNA_presses(h) { let R = h.HNA_run; if (!R || !(game.time - R.at < HNA_L.again)) R = h.HNA_run = { at: 0, did: false, keeps: false }; R.at = game.time; return R; }
/** each step, for a hero whose keys a player here has: has he pressed it, and has something taken the press since */
function HNA_runs(h) { const K = h.bot || h.net ? null : heroKeys(h), R = h.HNA_run; if (!K) return; if (K.pressed('interact')) HNA_presses(h); else if (R && !R.did && !K.buffered('interact', 9)) R.did = true; }
/** he has drawn it back: it goes where he aims as he lets go, once his arm is back and at the top of its way over; a short press sets it down, but not one of a run (HNA_presses). (Another player's hero: his own copy says which it was: NET_DID, HNA_let) */
function HNA_cocked(h, t, dt) {
  const K = HNA_L, lets = at => { if (ED.net) netAs(null, () => HNA_lets(h, t, at)); else HNA_lets(h, t, at); t.NET_own = game.time + 1; }; if (t.goes) { if ((t.goes[0] -= dt) <= 0) lets(t.goes[1]); return; }
  t.cock += dt; if (ED.net === 'client' && h !== netOwn()) return; if (useDown(h) || (ED.net === 'host' && h.net && !h.bot && (t.late = (t.late || 0) + dt) < .5)) { if (useDown(h)) t.late = 0; return; }
  const thrown = t.cock > K.tap; if (thrown && t.cock < K.cock[0] + K.cock[1]) return; const at = thrown ? MOV_aim(h) : null, keeps = !thrown && !!h.HNA_run && h.HNA_run.keeps; if (ED.net === 'client') netDid('HNA_let' /* not words */, h, h.aim, at ? [1, netR1(at[0]), netR1(at[1])] : [keeps ? 2 : 0]);
  if (keeps) { t.cock = -1; return; } if (!at) { lets(null); return; } h.HNA_go = K.go;
  // The arm advances in this very step (the step listener below). Start its release clock with it.
  if (dt >= K.lead) lets(at); else t.goes = [K.lead - dt, at];
}
/** what its flame touches as he goes: a cold lantern catches, a keg's fuse, a web, and any thing with a kindle(h) of its own (a dead camp's fire); a brand burns foes too */
function HNA_kindles(h, t, dt) {
  if ((t.touch = (t.touch || 0) - dt) > 0) return; t.touch = .1; const f = HNA_flameAt(t), L0 = ED.L, hot = t.what === 'torch';
  for (const q of L0.things) {
    if (q === t || q.dead || (q.kind !== 'MKB_lantern' && q.kind !== 'keg' && !q.kindle)) continue; const d = Math.min(Math.hypot(q.x - f[0], q.y - f[1]), Math.hypot(q.x - h.x, q.y - h.y) - h.r + 4), post = q.kind === 'MKB_lantern'; if (d > HNA_L.touch * (post ? 2 : 1) + (q.r || 4)) continue;
    if (post) { if (HNA_bare(q)) continue; if (q.fuel < .5 && ED.net !== 'client') HNA_seen(h, () => HNA_catches(q)); else if (q.fuel > .5) t.fuel = Math.min(1, t.fuel + .12); }
    else if (ED.net !== 'client') { if (q.kindle) q.kindle(h); else if (hot && q.fuse < 0 && !q.heldBy) { q.fuse = 1.1; q.src = h; sfxAt('charge', q, { vol: .3, pitch: 2.5 }); P.sparks(q.x, q.y, 16, 6, null, { color: '#ffd36a', hot: '#ffffff' }); } }
  }
  if (!hot || ED.net === 'client') return; BST_ignite(f[0], f[1], h); BST_ignite(h.x, h.y, h);
  eachEnemy('hero', f[0], f[1], 7, m => { if ((m.HNA_sg || 0) > game.time) return; m.HNA_sg = game.time + .7; dealDamage(m, heroHit(h, TUNE.lightHit * .14, { el: 'fire', tags: ['fire'], extra: { statusChance: 1, noNumber: true } })); });
}
/** a blow of his with a brand in his other hand sets whom it strikes alight */
BUS.on('hit', e => { const h = e.src, t = h && h.HNA_l; if (!t || t.what !== 'torch' || !e.tgt || !e.tgt.alive || e.tgt.team !== 'foe' || !e.hit || !(e.hit.tags || []).includes('melee') || (e.tgt.HNA_sg || 0) > game.time) return; e.tgt.HNA_sg = game.time + .5; applyStatus(e.tgt, 'burn', (e.dmg || e.hit.amount || 1) * .5, h); P.fire(e.tgt.x, e.tgt.y, (e.tgt.head || 20) * .5, 3, { size: 2.2, speed: 14 }); }, 'global');
BUS.on('hurt', e => { const h = e.tgt; if (ED.net !== 'client' && h && h.HNA_l && e.dmg > h.maxHp * HNA_L.heavy) HNA_knocked(h, e.hit && e.hit.ang !== undefined ? e.hit.ang : h.facing + Math.PI); }, 'global');
/** a cold lantern has caught from his (a maker) */
let HNA_catches = q => { MKB_flare(q, true); };
/** a step of its flight: a wall, a foe it is thrown at, the floor, water, the dark under the floor */
function HNA_flies(t, dt) {
  const f = t.fl, L0 = ED.L; if (!f) { t.st = 0; t.z = 0; return; } f.t += dt; const u = Math.min(1, f.t / f.T), x = lerp(f.x0, f.x1, u), y = lerp(f.y0, f.y1, u), z = lerp(f.z0, f.home ? t.hz : 0, u) + 4 * f.arc * u * (1 - u); let at = null;
  if (!f.home) { if (L0.map.heightAt(x, y) > z + 2) at = [f.lx, f.ly]; else if (f.hard && Math.hypot(x - f.x0, y - f.y0) > 14 && ED.foes.some(m => m.alive && !m.untargetable && !(m.spawnT > 0) && !(m.act && m.act.noHit) && Math.hypot(m.x - x, m.y - y) < (m.r || 5) + 4 && z < (m.z || 0) + (m.head || 20) * (m.scale || 1))) at = [x, y]; }
  t.x = x; t.y = y; t.z = z; f.lx = x; f.ly = y; if (!at && u < 1) return; if (at) [t.x, t.y] = at; const h = f.by; t.fl = null; t.z = 0;
  if (f.home) { HNA_home(t, t.fuel); return; }
  if (MOV_pit(L0, t.x, t.y)) { HNA_seen(h, () => HNA_sinks(t.x, t.y, h)); HNA_gone(t); return; } if (MOV_deep(L0, t.x, t.y)) { P.ring(t.x, t.y, 2, 14, '#8fd8ff', .4); sfxAt('hnd_body_water', t, { vol: .5, pitch: 1.5 }); HNA_out(t); return; }
  RST_noise(t.x, t.y, RST.clatter, 0); if (f.hard) HNA_breaks(t, h); else { t.st = 0; sfxAt(t.what === 'lantern' ? 'clang' : 'hnd_body_wood', t, { vol: .25, pitch: 1.5 }); P.dust(t.x, t.y, 0, 3, { speed: 14 }); }
}
/** it is gone: its place has another after a while */
function HNA_gone(t) { HNA_free(t); t.st = 4; t.fuel = 0; t.fl = null; t.back = HNA_K(t).back; t.mapColor = null; }
/** burnt down, or out in the water: a wisp of smoke */
function HNA_out(t) { const f = HNA_flameAt(t); P.smoke(f[0], f[1], f[2], 4, { size: 2.5, color: '#4a4448', dark: '#2a2428', light: '#6a6468' }); sfxAt(MKB_SND.gutter, t, {}); HNA_gone(t); }
/** back in its place, with so much left in it */
function HNA_home(t, fuel) { HNA_free(t); t.st = 3; t.fl = null; t.fuel = 0; t.x = t.home.x; t.y = t.home.y; t.z = t.hz; t.mapColor = null; if (t.what === 'lantern' && fuel > 0) { t.home.fuel = fuel; t.home.flare = .6; t.home.swv += 5; sfxAt('clang', t, { vol: .3, pitch: 1.4 }); } }
/** is it bare, the post its lantern was taken from */
const HNA_bare = p => !!p.HNA_l && p.HNA_l.st !== 3;
/** thrown, it breaks: a pool of fire and light, whose it is */
function HNA_breaks(t, h) {
  const K = HNA_K(t), x = t.x, y = t.y, who = h || nearestHero(x, y); HNA_gone(t); HNA_seen(who, () => HNA_shatters(x, y, K.pool, K.last, t.what, who)); if (ED.net === 'client' || !who) return;
  if (t.what === 'lantern') handsEvent('broke', { what: 'bottle', of: 'glass', by: who, thing: t, x, y }); for (const q of ED.L.things) if (q.kind === 'MKB_lantern' && !q.dead && !HNA_bare(q) && q.fuel < .5 && Math.hypot(q.x - x, q.y - y) < K.pool + 8) HNA_seen(who, () => HNA_catches(q));
  hitCircle('hero', x, y, K.pool * .85, u => heroHit(who, TUNE.lightHit * K.hit, { el: 'fire', tags: ['aoe', 'fire'], kb: 90, extra: { up: 50, ang: Math.atan2(u.y - y, u.x - x), statusChance: 1 } })); for (let i = 0; i < 9; i++) { const a = i * .7, d = i ? K.pool * .6 : 0; BST_ignite(x + Math.cos(a) * d, y + Math.sin(a) * d, who); }
  FX.area({ team: 'hero', src: who, x, y, r: K.pool, dur: K.last, tick: .4, el: 'fire', light: false, hit: heroHit(who, TUNE.lightHit * .22 * K.hit, { el: 'fire', tags: ['aoe', 'dot'] }) });
}
/** the breaking of it, and the light its fire gives for as long as it burns: as wide as the lantern's own was (a maker) */
let HNA_shatters = (x, y, R0, last, what, by) => {
  if (HNA_mine(by)) return; if (what === 'lantern') { sfxAt('hnd_burst_glass', { x, y }, {}); P.bits(x, y, 5, 12, ['#ffe0a0', '#c8a060', '#6a5a4a']); } sfxAt('hnd_fire', { x, y }, { pitch: .9 }); shake(what === 'lantern' ? 2.5 : 1.5); game.freeze(.03); P.fire(x, y, 4, what === 'lantern' ? 16 : 10, { size: 3, speed: 46 }); P.ring(x, y, 4, R0 + 12, '#ffd070', .35); P.sparks(x, y, 6, 12, null, { color: '#ffb050', hot: '#fff4c0' });
  const big = what === 'lantern' ? 142 : 100, ph = x + y; FX.visual(last, (r, u, f) => { const k = clamp((1 - u) * 3, 0, 1) * (1 + .5 * clamp(1 - f.t / .25, 0, 1)); L.add(x, y, 14, big * (.75 + .25 * k), 1.35 * k * flicker(game.time * 1.3 + ph), { color: '#ff9a4a', shadow: true }); if (r.visible(x, y, 0, 40, 40, 40)) HNA_tongues(r, x, y, R0 * .8, k, f.t, ph); });
};
/** gone over the edge: its light sinks into the dark (a maker) */
let HNA_sinks = (x, y, by) => { if (HNA_mine(by)) return; sfxAt('hnd_whoosh', { x, y }, { vol: .5, pitch: .7 }); FX.visual(1, (r, u) => { L.add(x, y, 2, 70 * (1 - u) + 10, .8 * (1 - u) * (1 - u), { color: '#ff9a4a' }); r.queue(x, y, 0, g => { const [X, Y] = r.w(x, y, -90 * u * u); px.glow(g, 1); px.blend(g, 1 - u, 'normal', () => px.disc(g, X, Y, Math.max(1, 2.4 * (1 - u) * (r.view.zoom || 1)), '#ffb050')); }, { emissive: true, bias: -4 }); }); };
/** flames standing all over a pool of fire */
function HNA_tongues(r, x, y, R0, k, t, ph) {
  for (let i = 0; i < 11; i++) { const a = i * 2.4 + ph, d = R0 * Math.sqrt((i + .5) / 11), px0 = x + Math.cos(a) * d, py0 = y + Math.sin(a) * d, h = k * (6 + 4 * Math.sin(t * 11 + i * 2.1) + 3 * Math.sin(t * 17 + i)) * (1.15 - .5 * d / R0); if (h > 1) r.queue(px0, py0, 0, g => { const s = r.view.scale; HNA_flame(g, ...r.w(px0, py0, .5), h * s, 2.1 * s, t * 7 + i); }, { emissive: true, bias: .1 }); }
}
/** a flame on the screen: its foot at (x, y), h high, w wide */
function HNA_flame(g, x, y, h, w, t, C = ['#ff7a2a', '#ffd36a', '#fff4c0']) { const s = Math.sin(t) * w * .5; px.glow(g, 1); px.poly(g, [[x - w, y], [x + s, y - h], [x + w, y]], C[0]); px.poly(g, [[x - w * .55, y], [x + s * .6, y - h * .66], [x + w * .55, y]], C[1]); px.poly(g, [[x - w * .25, y], [x + s * .3, y - h * .36], [x + w * .25, y]], C[2]); }

/* ---- how it looks: at home, on the floor, in the air, in a hand that is no Humanoid's (his own the engine draws: section 30) ---- */
/** a lantern hanging from the point (x, y) of the screen, k: units to pixels, turned by tl (r: with its halo; null: none, inside a figure) */
function HNA_lampDraw(g, r, x, y, k, lit, t, tl = 0) {
  const I = MKB_DK.iron, F = MKB_DK.flame, c = Math.cos(tl), s = Math.sin(tl), Q = (a, b) => [x + (a * c - b * s) * k, y + (a * s + b * c) * k];
  if (lit) px.glow(g, 1); px.line(g, x, y, ...Q(0, 1), I.lt); px.poly(g, [Q(-3.2, 3), Q(3.2, 3), Q(1.7, .8), Q(-1.7, .8)], I.sh); px.line(g, ...Q(-1.6, 1), ...Q(1.6, 1), I.lt); px.poly(g, [Q(-2.7, 3), Q(2.7, 3), Q(2.7, 9.4), Q(-2.7, 9.4)], lit ? F.base : '#23202e');
  if (lit) { const q = 3 + Math.sin(t * 13) * .7; px.poly(g, [Q(-1.9, 3.6), Q(1.9, 3.6), Q(1.9, 8.8), Q(-1.9, 8.8)], F.lt); px.poly(g, [Q(-1.3, 8.4), Q(Math.sin(t * 9) * .5, 7.4 - q), Q(1.3, 8.4)], '#ff8a2a'); px.poly(g, [Q(-.6, 8.5), Q(Math.sin(t * 9) * .3, 8.2 - q * .7), Q(.6, 8.5)], '#fff4c0'); if (r) r.glowDisc(g, ...Q(0, 6), 7 * k, '#ffb050', .3); }
  for (const b of [-2.7, 2.7]) px.line(g, ...Q(b, 3), ...Q(b, 9.4), I.deep); px.poly(g, [Q(-3.2, 9.4), Q(3.2, 9.4), Q(2, 11), Q(-2, 11)], I.sh);
}
/** the post's own lantern, as he has it in his hand (the engine's is half as big) */
E.Humanoid.off('postlamp', { kind: 'light', length: 9, flame: 6, hangs: true, color: '#5c5062', rest: { hand: [.52, .46, -.16], swing: .15, run: { hand: [.46, .56, -.06] } }, back: { at: [.3, 1.05, -.1] },
  draw(w) { const a = w.on(0), b = w.on(6), tl = Math.atan2(a[0] - b[0], Math.max(.1, b[1] - a[1])); w.push((a[2] + b[2]) / 2 + .4, () => { HNA_lampDraw(w.g, null, a[0], a[1], w.u * .92, w.flame !== false, w.rig.t, clamp(tl, -.9, .9)); px.glow(w.g, 0); }); } });
/** a brand from its butt a to its burning end b (points of the screen), k: units to pixels */
function HNA_brandDraw(g, a, b, k, lit, t) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = [lerp(a[0], b[0], .72), lerp(a[1], b[1], .72)], w = Math.max(1, Math.round(1.3 * k)); px.line(g, a[0], a[1], b[0], b[1], '#3a2416', w + 1); px.line(g, a[0], a[1], q[0], q[1], '#8a5a32', w); px.line(g, q[0], q[1], b[0], b[1], lit ? '#ff9a3a' : '#2a1c14', w + 1); if (lit) { px.glow(g, 1); HNA_flame(g, b[0], b[1] + k * .8, 7.5 * k, 2 * k, t * 9); px.glow(g, 0); } }
function HNA_lightDraw(t, r) {
  if (t.st === 4) return; if (t.st === 3) { if (t.what === 'torch') HNA_handlesDraw(t, r); else if (t.home.fuel > .06) { const p = t.home, h = nearestHero(p.x, p.y); if (h && !h.HNA_l && Math.hypot(h.x - p.x, h.y - p.y) < 60) HNA_spark(r, p.x + Math.cos(p.arm) * 6, p.y + Math.sin(p.arm) * 6, 30, game.time + t.ph, 1.7); } return; }
  const h = t.by, f = HNA_flameAt(t), [R0, i0] = HNA_reach(t), fl = flicker(game.time * 1.1 + t.ph) * (t.fuel < .12 && Math.sin(game.time * 31 + t.ph) > .2 ? .45 : 1), zm = r.view.zoom || 1, T = game.time; L.add(f[0], f[1], f[2] + 2, R0, i0 * fl, { color: HNA_K(t).color, shadow: true });
  if (t.st === 1) {
    if (t.cock > HNA_L.tap && !(h.net && ED.net === 'client') && !UI_bare()) { const [x, y] = HNA_landAt(h, MOV_aim(h)); r.decal(() => { r.groundRing(x, y, HNA_K(t).pool, '#ffb050', .7); r.groundRing(x, y, 3, '#fff0c0', .9); for (let n = 1; n < 8; n++) r.groundDisc(lerp(h.x, x, n / 8), lerp(h.y, y, n / 8), .9, '#ffd070', .5); }, { emissive: .7 }); }
    if (HNA_man(h) && t.lent) { if (t.what === 'lantern' && h.rig.flame && h.rig.flame()) { const [x, y] = t.px = HNA_onHim(r, h, f); r.queue(f[0], f[1], f[2], g => r.glowDisc(g, x, y, 7 * zm, '#ffb050', .3), { emissive: true, bias: .4 }); } return; }   // (the engine has it in his hand, or at his belt)
    const u = HNA_brought(t), q = h.rig.hand('L'), p = HNA_homeAt(t), lamp = t.what === 'lantern', on = d => { const b = HNA_onHim(r, h, [q[0], q[1], q[2] + d]); if (u >= 1) return b; const a = r.w(p[0], p[1], p[2] + (lamp ? 5 : d)); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };   // (u: on its way there from its place)
    if (lamp) { const c = t.px = on(0); r.queue(f[0], f[1], f[2], g => HNA_lampDraw(g, r, ...c, zm * lerp(1.2, 1, u), true, T, Math.sin(h.rig.phase || 0) * .2), { emissive: true, bias: .8 }); } else if (!(t.grab > 0)) { const a = on(-2), b = on(6); t.px = on(0); r.queue(f[0], f[1], f[2], g => HNA_brandDraw(g, a, b, zm, true, T), { emissive: true, bias: .8 }); } return;
  }
  if (!r.visible(t.x, t.y, t.z, 30, 60, 30)) return; const tall = MOV_tall(r.view); r.shadow(t.x, t.y, 3.4, .45);
  if (t.what === 'lantern') r.queue(t.x, t.y, t.z, g => { const [x, y] = r.w(t.x, t.y, t.z * tall), spin = t.fl ? Math.sin(t.fl.t * 14) * (t.fl.hard ? .9 : .3) : 0; HNA_lampDraw(g, r, x, y - 11 * zm, zm, true, T + t.ph, spin); }, { emissive: true, bias: .1 });
  else r.queue(t.x, t.y, t.z, g => { const a = t.fl && t.fl.hard ? t.fl.t * 22 : .5, c = Math.cos(a) * 5, s = Math.sin(a) * 5; if (t.fl) { const [x, y] = r.w(t.x, t.y, t.z * tall + 3); HNA_brandDraw(g, [x - c * zm, y + s * zm], [x + c * zm, y - s * zm], zm, true, T); } else HNA_brandDraw(g, r.w(t.x - 3.5, t.y - 3.5, .5), r.w(t.x + 2.5, t.y + 2.5, 1), zm, true, T + t.ph); }, { emissive: true, bias: .1 });
}
/** the brands in a fire: their butts lean out of the bowl to either side of whoever looks, bound with cloth, and now and then a spark runs up one: it wants to be taken */
function HNA_handlesDraw(t, r) {
  const b = t.home; if (!r.visible(b.x, b.y, 0, 20, 40, 20) || !HNA_isLit(t)) return; const v = r.view, a0 = Math.atan2(v.fy, v.fx), zm = v.zoom || 1, z = t.hz, tall = MOV_tall(v), T = game.time + t.ph, near = nearestHero(b.x, b.y), at = (a, d, up) => r.w(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d, z + up * tall), w = Math.max(1, Math.round(1.6 * zm));
  r.queue(b.x, b.y, z, g => { for (const [da, d, up] of [[-.95, 9.5, 7], [.7, 8.5, 5.5]]) { const a = a0 + da, p = at(a, 2.4, 0), q = at(a, d, up), c = [lerp(p[0], q[0], .62), lerp(p[1], q[1], .62)]; px.line(g, p[0], p[1], q[0], q[1], '#1c100a', w + 2); px.line(g, p[0], p[1], q[0], q[1], '#7a4e2c', w); px.line(g, c[0], c[1], q[0], q[1], '#b08a5e', w); px.dot(g, q[0], q[1], '#e0c090'); } }, { bias: .3 });
  if (near && Math.hypot(near.x - b.x, near.y - b.y) < 70) { const u = clamp((T / 1.8 % 1) / .3, 0, 1), a = a0 - .95; if (u < 1) HNA_spark(r, b.x + Math.cos(a) * lerp(3, 9.5, u), b.y + Math.sin(a) * lerp(3, 9.5, u), z + 7 * tall * u + 1, .11 * u, 1); }
}

/* ---- his left arm, and the other bodies' ---- */
/** hnaLamp, what his arm does with it: to 1 held up, 1 to 2 drawn back, 2 to 3 thrown, over 3 just lifted off its place and brought to where he carries it, 4 to 5 set down; hnaFrom: how far it was held up as he began on either. The words of his
 *  state (20-hero.js), and what the engine has him hold: while he drinks, that hand is at his mouth, and it hangs at his belt */
function HNA_lampRig(h, s) {
  const t = h.HNA_l, K = HNA_L, has = !!t && t.st === 1, reach = p => { if (!s.handL && !s.attack) Object.assign(s, E.contact('handL', p)); };
  if (h.HNA_go > 0) s.hnaLamp = 2 + clamp(1 - h.HNA_go / K.go, .001, .999); else if (!has && h.HNA_dn > 0) { if (!h.HNA_dnAt) { s.hnaLamp = 4 + clamp(1 - h.HNA_dn / K.down, .001, .999); s.hnaFrom = h.HNA_up || 0; } else if (h.HNA_dn > K.down - .2) reach(h.HNA_dnAt); }
  if (!has) return; if (t.grab > 0) { reach(HNA_homeAt(t)); return; } if (t.t >= K.grab + K.take) t.lent = true; const up = E.ease.inOut(t.up), back = clamp((t.cock - K.cock[0]) / K.cock[1], 0, 1);
  h.HNA_up = up; if (HNA_man(h) && !t.lent) { s.hnaLamp = 3.5; return; } if (!(h.HNA_go > 0)) { if (back > 0) { s.hnaLamp = 1 + back; s.hnaFrom = up; } else s.hnaLamp = Math.max(.001, up); }
  s.off = HNA_K(t).off; if (heroLeftShare(h, 'flask') > .25) { const m = h.rig.head(); reach([m[0] + Math.cos(h.facing) * 2.5, m[1] + Math.sin(h.facing) * 2.5, m[2] - 1.5]); }
}
/** the upper half of him turned about his hips by a (his left shoulder back under 0, forward over it) and leant ahead by l, his other arm and his blade with it */
function HNA_turns(J, a, l) {
  const c = Math.cos(a), n = Math.sin(a), H = J.hipC; for (const k of ['shC', 'shL', 'shR', 'head', 'elbowL', 'handL', 'elbowR', 'handR']) if (J[k]) { const x = J[k][0] - H[0], y = J[k][1] - H[1], z = Math.max(0, J[k][2] - H[2]); J[k] = [H[0] + x * c - y * n + l * z, H[1] + x * n + y * c, J[k][2] - Math.abs(l) * z * .3]; }
  if (J.bladeDir) J.bladeDir = [J.bladeDir[0] * c - J.bladeDir[1] * n, J.bladeDir[0] * n + J.bladeDir[1] * c, J.bladeDir[2]];
}
def('leftArm', 'light', { rank: 30, rate: [14, 7], state: HNA_lampRig, want: (h, s) => { const x = +s.hnaLamp || 0; return s.swim || s.hang || s.hold || s.swing || h.dodgeT > 0 ? null : x > 4 ? 1 - Math.pow(x - 4, 3) : x > 3 ? 1 : x > 2 ? 1 - Math.pow(x - 2, 4) : x > 1 ? 1 : x > .02 ? Math.min(1, x * 4) : 0; },
  pose(h, s, J, o) {
    const x = +s.hnaLamp || 0, k = o.size || 1, arm = Math.hypot(...E.V3.sub(J.elbowL, J.shL)) * 2, v = clamp(x - 1, 0, 1), u = clamp(x - 2, 0, 1), d = x > 4 ? clamp(x - 4, 0, 1) : 0, Q = E.ease, mix = E.V3.lerp;
    // (his shoulder goes back with it, and comes round into the throw; he bends to set it down)
    if (!s.attack && x > 1 && !(x > 3 && x < 4)) { if (d) HNA_turns(J, .25 * Math.sin(d * Math.PI), .42 * Math.sin(Math.min(1, d * 1.25) * Math.PI)); else HNA_turns(J, x <= 2 ? -.62 * Q.inOut(v) : lerp(-.62, .75, Q.outQuad(Math.min(1, u / .5))) * (1 - Q.inOut(clamp((u - .6) / .4, 0, 1))), x <= 2 ? -.14 * v : lerp(-.14, .26, Math.min(1, u / .45)) * (1 - clamp((u - .6) / .4, 0, 1))); }
    const S = J.shL, at = (a, b, c) => [S[0] + a * k, S[1] - b * k, S[2] + c * k], q = E.Humanoid.offs[HNA_K(h.HNA_l || { what: 'lantern' }).off].rest.hand, side = [S[0] + q[0] * arm, S[1] - q[1] * arm, S[2] + q[2] * arm], held = f => mix(side, at(6.2, 2.4, s.off === 'torch' ? 4.5 : 7.2), f);   // (from where the engine has it at his side, up)
    if (d) return [mix(held(+s.hnaFrom || 0), at(6.5, 4, -10.5), Q.outQuad(Math.min(1, d / .45))), [-.3, -1, .2]]; if (x <= 1 || x > 3) return [held(x > 3 ? 0 : x), [-.3, -1, -.7]];
    const back = at(-6.2, 4.6, 4.2), high = at(1.5, 3, 9), out = at(9.4, -2.4, .5); return [x <= 2 ? mix(held(s.hnaFrom === undefined ? 1 : +s.hnaFrom), back, Q.inOut(v)) : u < .3 ? mix(back, high, Q.inQuad(u / .3)) : mix(high, out, Q.outQuad(Math.min(1, (u - .3) / .35))), x <= 2 ? mix([-.3, -1, -.7], [-.6, -1, .3], v) : [-.3, -1, -.1]];
  } });
{
  const keys = (rest, high, back, over, out, low) => (x, t, s) => { const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), from = s && s.hnaFrom !== undefined ? +s.hnaFrom : 1; return { L: x > 4 ? mix(mix(rest, high, from * (1 - (x - 4))), low, Math.sin(clamp(x - 4, 0, 1) * Math.PI)) : x <= 1 ? mix(rest, high, x) : x <= 2 ? mix(mix(rest, high, from), back, E.ease.inOut(x - 1)) : x < 2.3 ? mix(back, over, (x - 2) / .3) : mix(over, out, Math.min(1, (x - 2.3) / .35)) }; };
  def('moves', 'light_up', { word: 'hnaLamp', state: { hnaLamp: .9 }, vs: { hnaLamp: .001 }, secs: .4, rate: [16, 8], rank: 2, gives: 'hand', much: () => 1, like: v => (v > .4 ? { pose: 'wave' /* not words */ } : {}),
    codex: keys([7, 7.5, 24], [7.5, 7, 34], [-6, 9, 33], [2, 8, 40], [12, 3, 27], [9, 7, 9]), dan: keys([7, 6.5, 19, -10, 30], [8, 6, 27, 10, 25], [-5, 8, 27, 40, 60], [2, 7, 33, 10, 30], [11, 3, 20, -30, 10], [9.5, 6, 6, -50, 20]) });
}

/* ---- where they are to be had ---- */
/** what the button does with light t: take it, or, in his own hand, set it down or throw it. In his hand it comes after everything else he could use, and is offered while he draws it back as well (or a touch screen's button would go from under the finger). Its word is what letting go
 *  now would do, as a finisher's is: the tap's, till it is held back and the ring shows */
const HNA_lightUse = t => ({ thing: t, sight: false, fight: true, get rank() { return t.st === 1 ? -1 : 0; },
  near(h, more) { if (t.st === 1) return t.by === h ? 0 : null; if (h.HNA_l) return null; const d = Math.hypot(t.x - h.x, t.y - h.y) - (t.st === 3 ? t.home.r || 4 : 2); return d < h.r + HNA_L.near + more && (d < 7 || HNA_clear(h, t)) ? Math.max(0, d) : null; },
  can: h => (t.st === 1 ? t.by === h : HNA_isLit(t) && !h.HNA_l && !(h.act && !h.act.free && h.act.holds)),
  text: h => (t.st === 1 ? (t.t < HNA_L.said ? TX('light.prompt.throw') : '') : TX(t.what === 'lantern' ? 'light.prompt.lantern' : 'light.prompt.brand')), verb: () => TX(t.st !== 1 ? 'light.verb.take' : t.cock > HNA_L.tap ? 'light.verb.throw' : 'light.verb.down'),
  press(h) { const R = HNA_presses(h), ran = R.did && !h.net; R.did = true; if (t.st !== 1) return ran ? false : HNA_takes(h, t); if (t.cock >= 0) return false; t.cock = 0; t.late = 0; R.keeps = ran; }, bot: h => t.st !== 1 && !((h.bot.HNA_next || 0) > game.time) });
def('placers', 'lanterns', { place(L0) { for (const p of L0.things.filter(q => q.kind === 'MKB_lantern' && !q.dead)) { const t = addThing(L0, HNA_light('lantern', p, 17)); p.HNA_l = t; addUse(L0, HNA_lightUse(t)); } } });
/** the way from where he lands to the waystone, as he who knows it runs it: a point every six units, n at the most: [x, y, the way there] */
function HNA_wayOf(L0, n = 400) {
  const F = new E.FlowField(L0.map), out = []; if (!L0.exit) return out; F.update(L0.exit.x, L0.exit.y); for (let x = L0.start.x, y = L0.start.y, k = 0; k < n && Math.hypot(x - L0.exit.x, y - L0.exit.y) > 8; k++) { const q = F.dir(x, y, L0.exit.x, L0.exit.y); if (!q[0] && !q[1]) break; x += q[0] * 6; y += q[1] * 6; out.push([x, y, q]); }
  return out;
}
/** the first depth has two fires for his first minute, close enough to the way that a brand is in reach of who runs it: one where he sets out, some ten strides from where he lands, so that he sees it while he stands there; and one where the first of them will be
 *  at him, for there he stays a while. None is added where one stands so already. (Of the two sides of the way the one lower on the screen first: the depth's title stands over what is above him) */
function HNA_firstFires(L0) {
  const th = L0.theme || {}, kind = th.torch || 'brazier', color = th.light || '#ff9a4a'; if (L0.depth !== 1 || !L0.exit || HNA_FIRES[kind] === undefined || !HNA_warm(color)) return; const way = HNA_wayOf(L0, 60); if (way.length < 18) return;
  const free = (x, y) => [0, 1, 2, 3, 4, 5, 6, 7].every(k => botWalkable(L0, x + Math.cos(k * TAU / 8) * 13, y + Math.sin(k * TAU / 8) * 13)) && !L0.map.floorAt(x, y) && !L0.things.some(t => !t.dead && !t.mark && Math.hypot(t.x - x, t.y - y) < Math.min(t.r || 5, 34) + 14) && !L0.props.some(p => !((p.z || 0) > 0) && !p.hidden && Math.hypot(p.x - x, p.y - y) < 13);
  const stands = (from, to) => L0.torches.some(b => HNA_FIRES[b.kind] !== undefined && HNA_warm(b.color) && way.slice(from, to).some(p => Math.hypot(p[0] - b.x, p[1] - b.y) < 19)), seen = way.findIndex(([x, y], k) => k > 8 && ED.foes.filter(m => Math.hypot(m.x - x, m.y - y) < 80).length > 2);   // (they know of him from some eighty off, and run at him as he runs at them)
  for (const [at, from, to] of [[10, 7, 17], [clamp((seen < 0 ? 18 : seen) + 5, 20, 46), 0, 0]]) {
    if (at >= way.length - 3 || stands(from || at - 7, to || at + 8)) continue; let done = false;
    for (const k of way.map((_, k) => k).filter(k => Math.abs(k - at) < 9 && k > 6).sort((a, b) => Math.abs(a - at) - Math.abs(b - at))) for (const off of [13, 15, 17, 20]) for (const s of [1, -1]) { if (done) continue; const [x, y, q] = way[k], low = q[0] < q[1] ? -s : s, X = Math.round(x - q[1] * off * low), Y = Math.round(y + q[0] * off * low); if (Math.hypot(X - L0.start.x, Y - L0.start.y) > 40 && way.every(p => Math.hypot(p[0] - X, p[1] - Y) > 11.5) && free(X, Y) && L0.map.los(x, y, X, Y)) { L0.torches.push({ x: X, y: Y, t: 3, kind, color, r: 4.5, solid: true, radius: th.lightR, i: th.lightI }); done = true; } }
  }
}
/** fire b of the level's has a brand in it to be had */
const HNA_brand = (L0, b) => addUse(L0, HNA_lightUse(addThing(L0, HNA_light('torch', b, HNA_FIRES[b.kind]))));
/** a brazier of warm fire at (x, y), and a brand in it, where a part needs one (as the depth is built) */
function HNA_fire(L0, x, y) { const b = { x, y, t: E.hash2(x, y) * 9, kind: 'brazier' /* not words */, color: '#ff9a4a', r: 4.5, solid: true, radius: 96, i: 1.1 }; L0.torches.push(b); HNA_brand(L0, b); }
def('placers', 'brands', { proving: true, place(L0) { HNA_firstFires(L0); for (const b of L0.torches || []) if (HNA_FIRES[b.kind] !== undefined && HNA_warm(b.color)) HNA_brand(L0, b); } });
BUS.on('step', e => { for (const h of ED.heroes) { HNA_runs(h); if (h.HNA_go > 0) h.HNA_go = Math.max(0, h.HNA_go - e.dt); if (h.HNA_dn > 0) h.HNA_dn = Math.max(0, h.HNA_dn - e.dt); if (h.HNA_l && (!ED.L || !ED.L.things.includes(h.HNA_l) || h.HNA_l.by !== h)) h.HNA_l = null; } }, 'global');
BUS.on('levelEnd', () => { for (const h of ED.heroes) if (h.HNA_l) { h.HNA_l.st = 0; HNA_free(h.HNA_l); } }, 'global');

/* ---------- 3. THE GUST RIDDEN ---------- */
/** gust: how strong it has to blow; along: how far off its way he may roll (the cosine); high: over their heads; up, down: how long he rises and comes down (s); fast: how fast it carries him; far: at the most; room: at the least; land: how wide he comes down; let: how far he still goes once the stick is let go;
 *  slide: how fast he slides as he touches, and for how long; free: how long after the touch he is his player's again; all: the whole of the landing (hnaLand: its last .17 s in the air, the knee and the fist, and up) */
const HNA_R = { gust: .5, along: .64, high: 27, up: .17, down: .17, fast: 262, far: 236, room: 54, land: 36, let: 30, slide: [74, .16], free: .15, all: .49 };
/** the lane of wind hero h stands in: { ln, u: how far down it, o: how far off its middle, a: its way }, or null */
function HNA_laneOf(h) {
  const L0 = ED.L, G = L0 && L0.mkaWind; if (!G) return null; const cx = Math.floor(h.x / 16), cy = Math.floor(h.y / 16), l = cx < 0 || cy < 0 || cx >= L0.w || cy >= L0.h ? 0 : G.lane[cy * L0.w + cx], ln = l ? L0.mkaLanes[l - 1] : null;
  return ln && { ln, u: (h.x - ln.x) * ln.dir[0] + (h.y - ln.y) * ln.dir[1], o: (h.x - ln.x) * ln.ax + (h.y - ln.y) * ln.ay, a: Math.atan2(ln.dir[1], ln.dir[0]) };
}
/** could he come down at (x, y): floor, and nothing solid on it */
const HNA_floor = (x, y) => botWalkable(ED.L, x, y) && !MOV_solidAt(ED.L, x, y, 5);
/** may hero h ride the gust, and where to: his roll goes the way a gives, the stick held (push). [the way he goes, x, y: where he comes down at the furthest], or null. It changes nothing and draws no number */
function HNA_gale(h, a, push) {
  if (!push || PTY.vs || !HND_plays(h) || !mayPlace('gale' /* not words */)) return null; const w = HNA_laneOf(h); if (!w || w.ln.gust < HNA_R.gust || Math.cos(a - w.a) < HNA_R.along) return null;
  const { ln, u } = w, o = clamp(w.o, -11, 11); for (let d = Math.min(HNA_R.far, ln.len - u - 9); d >= HNA_R.room; d -= 6) { const x = ln.x + ln.dir[0] * (u + d) + ln.ax * o, y = ln.y + ln.dir[1] * (u + d) + ln.ay * o; if (HNA_floor(x, y)) return [Math.round(w.a * 1000) / 1000, Math.round(x), Math.round(y)]; }
  return null;
}
/** he rides it there, as long as the stick is held that way: over their heads, and down among them (an attack pressed brings him down at once). He comes down boots first, onto a knee and a fist, slides a little, and is off again: the stick held all the while gets
 *  him up, but no sooner than he has landed */
function HNA_ride(h, [a, x1, y1]) {
  const K = HNA_R, x0 = h.x, y0 = h.y, D = Math.max(1, Math.hypot(x1 - x0, y1 - y0)), dx = (x1 - x0) / D, dy = (y1 - y0) / D, L0 = ED.L, land = t => ({ hnaLand: clamp(t / K.all, .001, .999) }); let went = 0, end = D, shut = false, down = 0, low = 0; h.dodgeT = 0; MOV.applied = true;
  const act = startAction(h, { name: 'HNA_ride' /* not words */, cancel: false, collide: false, placed: true, noDown: true, quiet: true, moveK: 0, face: a, z: 0, dodges: .3, through: true, rig: { hnaRide: .001 },
    update(dt) {
      this.t += dt; HNA_still(h); if (ED.L !== L0) return false;
      if (down > 0) { down += dt; this.rig = land(K.down + down); const v = K.slide[0] * Math.max(0, 1 - down / K.slide[1]) * dt; if (v && HNA_floor(h.x + dx * v, h.y + dy * v)) { h.x += dx * v; h.y += dy * v; if (Math.random() < dt * 30) P.dust(h.x, h.y, 0, 1, { speed: 14, color: '#dfeaf4' }); } if (down > K.free) this.free = this.cancel = true; return down < K.all - K.down; }
      h.inv = Math.max(h.inv, .12); const st = MOV_stick(h), on = st[0] * dx + st[1] * dy > .35 && !h.slotQ;
      if (!shut && this.t > K.up && !on) { shut = true; for (let d = went + K.let; d < end; d += 5) if (HNA_floor(x0 + dx * d, y0 + dy * d)) { end = d; break; } }
      went = Math.min(end, went + K.fast * Math.min(1, .45 + this.t * 5) * dt); h.x = x0 + dx * went; h.y = y0 + dy * went; const up = Math.min(1, this.t / K.up); low = approach(low, 1 - clamp((end - went) / (K.fast * K.down), 0, 1), dt / (.55 * K.down));   // (low: how far he has come down, never in a leap, however soon the stick was let go)
      this.z = K.high * E.ease.outQuad(up) * (1 - low * low); this.rig = low > 0 ? land(low * K.down) : { hnaRide: Math.max(.001, this.t % 100) }; if (Math.random() < dt * 40) P.dust(h.x - dx * 8 + (Math.random() - .5) * 14, h.y - dy * 8 + (Math.random() - .5) * 14, this.z * Math.random(), 1, { speed: 8, vx: dx * 90, vy: dy * 90, color: '#dfeaf4' });
      if (went < end || low < 1) return true; this.z = 0; this.collide = undefined; down = .001; this.dodges = 0; h.rig.kick(-7); HNA_landsRide(h, a); return true;
    } });
  sfxAt('hnd_whoosh', h, { pitch: .75 }); sfxAt('hnd_breath_in', h, { pitch: 1.3, vol: .6 }); P.dust(h.x, h.y, 0, 10, { speed: 50, color: '#dfeaf4' }); P.ring(h.x, h.y, 3, 22, '#e8f4ff', .3); return act;
}
function HNA_landsRide(h, a) {
  handsEvent('landed', { h, k: .8 }); HNA_seen(h, () => HNA_touches(h.x, h.y, a, h)); if (ED.net === 'client') return;
  hitCircle('hero', h.x, h.y, HNA_R.land, u => heroHit(h, TUNE.galeHit, { tags: ['aoe', 'wind'], kb: 190, extra: { up: u.boss ? 0 : 110, stun: .4, ang: Math.atan2(u.y - h.y + Math.sin(a) * 14, u.x - h.x + Math.cos(a) * 14) } }));
}
/** he comes down out of the wind, and it bursts out from under him (time stops as his fist is down, not as he touches). A maker */
let HNA_touches = (x, y, a, by) => { if (HNA_mine(by)) return; sfxAt('hnd_body_stone', { x, y }, { pitch: .8 }); sfxAt('hnd_whoosh', { x, y }, { pitch: .6 }); shake(4); game.after(.035, () => game.freeze(.055)); P.ring(x, y, 4, HNA_R.land + 8, '#e8f4ff', .35); P.ring(x, y, 3, HNA_R.land - 8, '#ffffff', .25); for (let i = 0; i < 18; i++) { const b = i / 18 * TAU; P.dust(x + Math.cos(b) * 7, y + Math.sin(b) * 7, 0, 1, { speed: 4, vx: Math.cos(b) * 110 + Math.cos(a) * 40, vy: Math.sin(b) * 110 + Math.sin(a) * 40, color: '#dfeaf4' }); } };
/** flat on the wind, his arms out and his legs trailing (hnaRide: the seconds of it) */
const HNA_GLIDE = { hips: [.1, 0, .05], footL: [-.55, .12, .5], kneeL: [.2, -.2, -1], footR: [-.7, .14, .62], kneeR: [.2, .2, -1], bend: [.95, 0, 0], handL: [.06, .98, .3], handR: [.06, .98, .24], blade: [-.7, .7, .1], head: [0, -.75], face: 'shout', ease: 'outQuad' };
E.gesture('hnaRide', { word: v => ({ beat: 'glide', u: +v % 1, all: 1 }), rank: 'move', legs: true, fade: .1, out: .1, beats: [['open', .1], ['glide', 1]], poses: { open: HNA_GLIDE, glide: 'open' },
  sway: { glide: { times: 2, bend: [.05, .08, 0], hips: [0, .02, .03], handL: [0, 0, .06], handR: [0, 0, .06] } } });
def('moves', 'gust_ride', { word: 'hnaRide', state: { hnaRide: .5, z: 20 }, vs: { z: 20 }, secs: .4, rate: [12, 10], rank: 5, gives: 'all', much: () => 1, like: { air: true, flail: true },
  codex: (x, t) => ({ z: 19 + .8 * Math.sin(t * 9), at: [2, 0], tilt: [1.05, .1 * Math.sin(t * 6)], shut: -.45, wide: 1.5, L: [2, 15 + Math.sin(t * 9), 22], R: [2, 15 - Math.sin(t * 9), 22], quill: [-.8, .5, .1], palm: [.2, 0, .98], nod: -.5, halo: [6, 9, .4], leaves: [9 + 2 * Math.sin(t * 11), 8, 4], quick: 3 }),
  dan: (x, t) => ({ z: 14, at: [1, 0], tilt: [1.15, .1 * Math.sin(t * 6)], L: [3, 13 + Math.sin(t * 8), 18, 10, 85], R: [3, 13 - Math.sin(t * 8), 18, 10, 85], footL: [-9, 4, 12], footR: [-11, 4, 10], nod: -.5, jaw: .8, tail: [10, 0, 1.4 * Math.sin(t * 7)] }) });
/** down off the wind (hnaLand: how far through; .17 s in he touches): out of the glide his legs swing under him and his arms fling wide, onto one knee and a fist with the blade out behind him, held there a moment, and up */
E.gesture('hnaLand', { word: v => Math.min(.9999, +v || 0), rank: 'move', legs: true, fade: .02, out: .08, beats: [['glide', .01], ['swing', .13], ['hit', .07], ['held', .15], ['up', .13]], poses: { glide: HNA_GLIDE,
  swing: { hips: [-.06, 0, -.04], footL: [.42, .12, .1], kneeL: [1, -.2, .5], footR: [.18, .16, .2], kneeR: [1, .25, .5], bend: [-.12, 0, 0], handL: [-.3, .86, .5], handR: [-.3, .86, .46], blade: [-.4, .8, .45], head: [0, -.25], face: 'shout', ease: 'inOut' },
  hit: { hips: [.06, 0, -.52], footL: [.42, .14, 0], kneeL: [1, -.45, .8], footR: [-.5, .16, 0], kneeR: [1, .25, -.4], bend: [.62, 0, 0], handL: ['floor', .62, .02, 0], handR: [-.6, .62, .36], blade: [-.58, .5, .64], head: [0, .3], face: 'angry', ease: 'inQuad' },
  held: { hips: [.05, 0, -.48], footL: [.42, .14, 0], kneeL: [1, -.45, .8], footR: [-.5, .16, 0], kneeR: [1, .25, -.4], bend: [.55, 0, 0], handL: ['floor', .62, .02, 0], handR: [-.64, .6, .48], blade: [-.52, .46, .72], head: [0, .42], face: 'angry', ease: 'outQuad' }, up: {} } });
// Codex stands up on its pages, slams shut on the floor with both hands flat on it, and falls open; Dan comes down on all fours, both scythes in the ground and his tail over him
def('moves', 'gust_land', { word: 'hnaLand', state: { hnaLand: .5 }, secs: .3, rate: [30, 10], rank: 5, gives: 'all', like: { pose: 'crouch' },
  codex: [[0, { z: 19, at: [2, 0], tilt: [1.05, 0], shut: -.45, wide: 1.5, L: [2, 15, 22], R: [2, 15, 22], quill: [-.8, .5, .1], palm: [.2, 0, .98], nod: -.5, leaves: [9, 8, 4], quick: 3 }], [.33, { z: 21, at: [-1, 0], tilt: [-.35, 0], shut: -.7, wide: 1.7, L: [-2, 15, 30], R: [-2, 15, 30], quill: [-.4, .5, .75], palm: [.5, 0, .8], nod: -.2, leaves: [14, 12, 5], halo: [5, 9, .4], quick: 4 }, E.ease.outQuad],
    [.43, { z: 7, at: [1.5, 0], tilt: [1, 0], shut: 1, wide: 0, L: [9.5, 8, 2], R: [9.5, 8, 2], quill: [-.6, .5, .6], palm: [.1, 0, -1], nod: .5, leaves: [-7, 0, 0], halo: [-2, 3, 0], quick: 9 }, E.ease.inQuad], [.74, { z: 8.5, at: [1.5, 0], tilt: [.9, 0], shut: .5, wide: .3, L: [9.5, 8, 2.5], R: [9.5, 8, 2.5], quill: [-.6, .5, .6], palm: [.1, 0, -1], nod: .1, leaves: [4, 6, 3], quick: 4 }], [1, { z: 20 }]],
  dan: [[0, { z: 14, at: [1, 0], tilt: [1.15, 0], L: [3, 13, 18, 10, 85], R: [3, 13, 18, 10, 85], footL: [-9, 4, 12], footR: [-11, 4, 10], nod: -.5, jaw: .8, tail: [10, 0, 0] }], [.33, { z: 16, at: [-1, 0], tilt: [-.1, 0], L: [-1, 11, 27, 40, 60], R: [-1, 11, 27, 40, 60], footL: [6, 5, 5], footR: [3, 5, 7], nod: -.2, jaw: 1, tail: [12, 0, .4] }, E.ease.outQuad],
    [.43, { z: 7.6, at: [1.5, 0], tilt: [.95, 0], L: [9.5, 6.5, 6, -82, -12], R: [9.5, 6.5, 6, -82, -12], footL: [2, 7.2, 0], footR: [-3.5, 7.2, 0], nod: .1, jaw: 1, tail: [13, 0, .6] }, E.ease.inQuad], [.74, { z: 8.4, at: [1.5, 0], tilt: [.85, 0], L: [9.5, 6.5, 6.5, -82, -12], R: [9.5, 6.5, 6.5, -82, -12], footL: [2, 7.2, 0], footR: [-3.5, 7.2, 0], nod: -.2, jaw: .8, tail: [10, 0, .3] }], [1, { z: 13 }]] });
/** wherever he stands in a gust that would carry him he is shown it, whoever he is and on every screen: the wind lifts off the floor at his feet and arcs up and away down the lane (HNA_liftDraw), as the chasm shows a leap. A cape fills besides, and is a sail between his hands
 *  while he rides */
const HNA_SAIL = new WeakMap();   // (a figure -> its cape as it was)
function HNA_capes(dt) {
  for (const h of PTY.all || ED.heroes) {
    const may = MOV.off || !h.alive || h.act || h.dodgeT > 0 || (h.z || 0) > 2 ? null : HNA_laneOf(h), go = may && HNA_gale(h, may.a, true); if (go) h.HNA_way = may.a; h.HNA_lift = approach(h.HNA_lift || 0, go ? 1 : 0, dt * 5);
    const g = h.rig; if (!HNA_man(h) || !g.o.cape || !g.capeL) continue; const rides = !!(h.rigState && (h.rigState.hnaRide || h.rigState.hnaLand)) && (h.z || 0) > 2, was = HNA_SAIL.get(g), full = h.HNA_full = approach(h.HNA_full || 0, rides ? 1 : go ? .3 + .5 * (may.ln.gust - HNA_R.gust) : 0, dt * (rides ? 9 : 3));
    if (full <= 0) { if (was) { g.o.cape = was; HNA_SAIL.delete(g); } continue; } const O = was || g.o.cape; if (!was) HNA_SAIL.set(g, O); g.o.cape = Object.assign({}, O, { width: O.width + 10 * full, seg: O.seg + .6 * full });
    const J = g.J, c = Math.cos(g.facing), n = Math.sin(g.facing), z = g.o.size, T = game.time * 17; for (const [ch, s] of [[g.capeL, -1], [g.capeR, 1]]) {
      const S = s < 0 ? J.shL : J.shR, H = rides ? (s < 0 ? J.handL : J.handR) : null; for (let i = 1; i < ch.length; i++) { const u = i / (ch.length - 1), f = Math.sin(T + i * 1.4 + s) * u, p = H ? [S[0] + (H[0] - S[0]) * u * .8 - 7 * u, S[1] + (H[1] - S[1]) * u * .85, S[2] + (H[2] - S[2]) * u + .9 * f + 1.5 * u] : [S[0] - 3.4 - 3 * u, S[1] + s * (1 + 9 * u + f), S[2] - 1 - 4.5 * u + 1.6 * f]; HNA_pull(ch[i], g.x + (p[0] * c - p[1] * n) * z, g.y + (p[0] * n + p[1] * c) * z, g.z + p[2] * z, rides ? .8 : Math.min(.75, full * 1.7)); } }
  }
}
/** the wind that would carry him: three streaks of it that leave the floor by his feet, one after another, and rise ahead of him to where he would fly */
function HNA_liftDraw(h, r) {
  const k = h.HNA_lift, c = Math.cos(h.HNA_way), n = Math.sin(h.HNA_way), tl = MOV_tall(r.view), w = Math.max(1, Math.round(1.6 * (r.view.zoom || 1))), at = (u, o) => r.w(h.x + c * (4 + u) - n * o, h.y + n * (4 + u) + c * o, (1 + HNA_R.high * Math.pow(Math.min(1, u / 46), 1.5)) * tl); if (!r.visible(h.x + c * 26, h.y + n * 26, 0, 50, 80, 50)) return;
  for (const [i, o] of [[0, 0], [1, -8], [2, 8], [3, 0]]) {   // (in the chasm's own blue for a leap: 46-mechanics-a.js)
    const u = ((game.time * 1.6 + i * .5) % 1) * 74, a = k * Math.min(1, Math.sin(clamp(u / 74, 0, 1) * Math.PI) * 1.8); if (a < .06) continue;
    r.queue(h.x + c * u - n * o, h.y + n * u + c * o, 6, g => { px.glow(g, 1); for (let q = 0; q < 5; q++) { const e = Math.max(0, u - q * 5), f = Math.max(0, u - (q + 1) * 5), b = a * (1 - q * .17); if (e <= f) continue; const A = at(e, o), B = at(f, o); px.blend(g, b * .75, 'normal', () => px.line(g, A[0], A[1] + w, B[0], B[1] + w, '#10202a', w)); px.blend(g, b, 'normal', () => px.line(g, A[0], A[1], B[0], B[1], q > 1 ? '#8fdcea' : q ? '#bff6ff' : '#ffffff', q ? w : w + 1)); } }, { emissive: true, bias: .4 });
  }
}
BUS.on('draw', ({ r }) => { if (ED.L && ED.L.mkaLanes) for (const h of ED.heroes) if (h.HNA_lift > .05 && !h.dead) HNA_liftDraw(h, r); }, 'global');
/** a point of the cloth drawn toward (x, y, z) */
function HNA_pull(q, x, y, z, k) { q.x += (x - q.x) * k; q.y += (y - q.y) * k; q.z += (z - q.z) * k; q.px = q.x; q.py = q.y; q.pz = q.z; }
BUS.on('step', e => { if (ED.L && (ED.L.mkaLanes || (PTY.all || ED.heroes).some(h => h.HNA_lift > 0 || HNA_SAIL.has(h.rig)))) HNA_capes(e.dt); }, 'global');
/** he comes down in the midst of them, and is seen: on his knee he is drawn over whoever stands between him and the eye */
BUS.on('step', () => { for (const h of PTY.all || ED.heroes) { const on = !!h.rigState && h.rigState.hnaLand > .34; if (on !== !!h.HNA_over) { h.HNA_over = on; h.drawBias = on ? 26 : 0; } } }, 'global');
/** what a roll down the wind becomes: a row of the dodges' own table where the game has one (24b-step-and-blade.js; n: how many numbers its plan is, or another device's is thrown away as it comes); else the roll itself, as it begins */
if (REG.dodges) def('dodges', 'gale', { rank: 35, n: 3, may: (h, [, x, y]) => Math.hypot(x - h.x, y - h.y) < HNA_R.far + 60 && HNA_floor(x, y), plan: HNA_gale, go: HNA_ride });
else BUS.on('dodge', ({ h }) => { if (h.net && !h.bot) return; const st = MOV_stick(h), p = HNA_gale(h, h.dodgeDir, Math.hypot(st[0], st[1]) > .1); if (!p) return; if (ED.net === 'client') netDid('HNA_ride' /* not words */, h, p[0], p); netAs(ED.net ? h : null, () => HNA_ride(h, p)); }, 'global');

/* ---------- 4. THE SLUICE ---------- */
/** least: a canal of so many cells has a wheel; some, near: where none of those stands so near the way from the landing to the waystone, the best of the shorter ones has one, down to so many cells; off: how far it keeps from that way; rim, high, stand: the wheel's reach from its hub, how high that is, how far before it he stands (the engine's word winch, by: 'wheel', has these: section 34); rounds: how often it goes round; wave: how fast the water comes back (u/s);
 *  sink: how long it takes to run out (s); kick: the blow at the pawl, and when it lands */
const HNA_S = { least: 8, some: 4, near: 60, off: 12, rim: 7, high: 15, stand: 7.6, rounds: 1.4, wave: 250, sink: 1.1, kick: [.34, .12] };
/** the canals of a drowned level, each a list of cells (what lies in one line across a ford is one) */
function HNA_canals(L0, least = HNA_S.least) {
  const S = L0.MKB_fl, W = L0.w, left = new Set(S ? S.deep : []), out = [];
  for (const s of [...left]) { if (!left.has(s)) continue; const q = [s]; left.delete(s); for (let k = 0; k < q.length; k++) { const c = q[k], x = c % W; for (let d = 1; d < 4; d++) for (const j of [x >= d ? c - d : -1, x < W - d ? c + d : -1, c - W * d, c + W * d]) if (left.has(j)) { left.delete(j); q.push(j); } } if (q.length >= least) out.push(q); }
  return out;
}
/** does (x, y) lie where he would swim over: on a canal's best crossing (24-moves.js, MOV_canals), or a step and a half before either bank of it? */
function HNA_crossings(L0) {
  const S = MOV_canals(L0).map(({ near: a, far: b }) => { const w = a[0] === b[0] ? [12, 24] : [24, 12]; return [Math.min(a[0], b[0]) - w[0], Math.min(a[1], b[1]) - w[1], Math.max(a[0], b[0]) + w[0], Math.max(a[1], b[1]) + w[1]]; });
  return (x, y) => S.some(q => x > q[0] && y > q[1] && x < q[2] && y < q[3]);
}
/** How far from the wheel to the adventurer's path? Compare squares first. Measure contenders
 * for the minimum (including near ties) in exactly the units the old ordering used. */
function HNA_offWay(way, x, y) {
  if (!way.length) return 99;
  let best = Infinity, dx = 0, dy = 0;
  for (const p of way) {
    const a = p[0] - x, b = p[1] - y, d = a * a + b * b;
    if (d < best - 1e-6 || (d <= best + 1e-6 && Math.hypot(a, b) < Math.hypot(dx, dy))) { dx = a; dy = b; best = d; }
  }
  return Math.hypot(dx, dy);
}
/** where a canal's wheel stands: on the bank by the water, open floor all round, off whatever stands there and off every crossing (over: HNA_crossings), as near the way (HNA_wayOf) as may be and not on it, and turned so that he who works it stands before it as a player looks (east of it or south), whichever side the
 *  water is: [x, y, the way its front looks, x, y: where its gate goes into the canal, the way that looks, how far from the way it is], or null */
function HNA_wheelAt(L0, cells, way, over) {
  const W = L0.w, m = L0.map, mid = i => [(i % W + .5) * T16, (((i / W) | 0) + .5) * T16], set = new Set(cells); let best = null, bs = 1e9;
  const free = (cx, cy) => { const tg = m.floorTags[cy * W + cx]; return cx > 0 && cy > 0 && cx < W - 1 && cy < L0.h - 1 && m.cell(cx, cy) === 0 && !m.blocked[cy * W + cx] && (!tg || tg === 'water') && !(L0.mkaWind && L0.mkaWind.lane[cy * W + cx]); };
  for (const i of cells) for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {   // (dx, dy: from the water to the bank)
    const cx = i % W + dx, cy = ((i / W) | 0) + dy, face = dx + dy > 0, [fx, fy] = face ? [dx, dy] : [Math.abs(dy), Math.abs(dx)]; if (set.has(cy * W + cx)) continue; let ok = true;
    for (let k = -1; k < 2 && ok; k++) for (let q = 0; q < (face ? 3 : 2) && ok; q++) ok = free(cx + dx * q + dy * k, cy + dy * q + dx * k); if (!ok || (!face && !free(cx + 2 * fx, cy + 2 * fy))) continue;
    const [x0, y0] = mid(cy * W + cx), x = x0 - dx * (face ? 5.5 : 1.5), y = y0 - dy * (face ? 5.5 : 1.5), off = HNA_offWay(way, x, y), d = off + (face ? 0 : 20); if (d >= bs || off < HNA_S.off || over(x, y) || Math.hypot(x - L0.start.x, y - L0.start.y) < 44 || (L0.exit && Math.hypot(x - L0.exit.x, y - L0.exit.y) < 48)) continue;
    if (L0.things.some(t => !t.dead && !t.mark && HND_within(t.x - x, t.y - y, Math.min(t.r || 5, 34) + 15)) || L0.torches.some(b => HND_within(b.x - x, b.y - y, 18)) || L0.props.some(q => !((q.z || 0) > 0) && !q.hidden && HND_within(q.x - x, q.y - y, 14))) continue; bs = d; best = [x, y, Math.atan2(fy, fx), x0 - dx * 9, y0 - dy * 9, Math.atan2(-dy, -dx), off];
  }
  return best;
}
/** st: 0 the canal is full, 1 it is drained, 2 the water comes back (t: since when, by: whose doing). cells: its deep ones, all: with the shallows along them, which run dry with it (deep, was: which are which, and how early the tide has them). bed: where something lies in it, and whether it has been had (paid) */
function HNA_sluice(L0, at, cells, bed) {
  const S = L0.MKB_fl, W = L0.w, deep = new Set(cells), all = cells.slice(), was = new Map(); for (const i of cells) for (const j of [i - 1, i + 1, i - W, i + W, i - W - 1, i - W + 1, i + W - 1, i + W + 1]) if (!was.has(j) && S.own[j] === 1 && S.v[j] < MKB_FL.low && L0.map.floorTags[j] === 'water') { was.set(j, S.v[j]); all.push(j); }
  return { kind: 'HNA_sluice' /* not words */, x: at[0], y: at[1], a: at[2], gate: at.slice(3, 6), cells, all, deep, was, bed, paid: false, r: 4, solid: true, hittable: false, keep: true, st: 0, t: 0, by: null, wash: 0, ph: (at[0] + at[1]) % 7, mapColor: '#8ac8ff', update(dt, L1) { HNA_sluiceStep(this, dt, L1 || ED.L); }, draw(r) { HNA_sluiceDraw(this, r); } };
}
/** how often its wheel has gone round now */
const HNA_turned = s => (s.st === 0 ? HNA_S.rounds * Math.max((s.use && s.use.k) || 0, (s.use && s.use.at) || 0) : s.st === 1 ? HNA_S.rounds : HNA_S.rounds * Math.pow(Math.max(0, 1 - s.t / .7), 2));
/** some of a canal's cells as they are now: drained, a bed to walk on and dry stones along it; or deep water again, and shallow */
const HNA_floorAs = (L0, s, cells, dry) => cells.map(i => (s.deep.has(i) ? { cx: i % L0.w, cy: (i / L0.w) | 0, tag: dry ? 'bed' /* not words */ : 'deep', block: !dry } : { cx: i % L0.w, cy: (i / L0.w) | 0, tag: dry ? null : 'water', block: false }));
/** the canal of sluice s runs dry, on every copy (the host's as it is wound, another's by its record): the floor of it at once, and its water, drawn over that by the tide's own hand, sinks away */
function HNA_runsDry(L0, s) {
  const S = L0.MKB_fl; if (s.st === 1) return true; HNA_waterTiles(L0, s); if (!changeFloor(L0, HNA_floorAs(L0, s, s.all, true), { force: true })) return false; s.st = 1; s.t = 0; if (!S.held) S.held = new Set();
  for (const i of s.all) { if (!S.held.has(i)) { S.held.add(i); S.band.push(i); } S.v[i] = 9; S.vis[i] = 1; S.wet[i] = 1; } S.dirty = true; S.want = 0;
  sfxAt('hnd_stone_grind', s, { pitch: 1.2 }); sfxAt(MKB_SND.tide, s, {}); shake(3); game.after(.15, () => sfxAt('hnd_body_water', s, { pitch: .5 })); return true;
}
/** the pawl is off: the water comes back, from the wheel on along the canal */
function HNA_comesBack(L0, s, h) { if (s.st !== 1) return; s.st = 2; s.t = 0; s.by = h; s.wash = 0; s.hit = null; L0.MKB_fl.want = .5; sfxAt('hnd_windlass_back', s, {}); sfxAt('hnd_gate_land', s, { pitch: 1.2 }); game.after(.12, () => { sfxAt(MKB_SND.tide, s, { vol: 1.4 }); sfxAt('boom', s, { vol: .4, pitch: .6 }); }); shake(5); }
/** as far as its front has come after t seconds: what it has passed is water again. The cells it has just reached */
function HNA_washes(L0, s, t) {
  const S = L0.MKB_fl, W = L0.w, was = s.wash, R0 = s.wash = Math.max(was, t * HNA_S.wave), now = s.all.filter(i => { const d = Math.hypot((i % W + .5) * T16 - s.x, (((i / W) | 0) + .5) * T16 - s.y); return d <= R0 && (d > was || !was); }); if (!now.length) return now;
  changeFloor(L0, HNA_floorAs(L0, s, now, false), { paint: false, force: true }); for (const i of now) { S.vis[i] = 1; if (s.was.has(i)) S.v[i] = s.was.get(i); } S.dirty = true; return now;
}
function HNA_sluiceStep(s, dt, L0) {
  const S = L0 && L0.MKB_fl; if (!S) return; s.t += dt; if (s.st === 1) { if (s.t < HNA_S.sink) for (const i of s.all) if (S.vis[i] > 0) S.vis[i] = Math.min(1, S.vis[i] + dt * (MKB_FL.surge - 1 / HNA_S.sink)); if (s.t < HNA_S.sink + .3) HNA_drainFx(L0, s, dt); return; }
  if (s.st !== 2) return; const far = Math.max(...s.all.map(i => Math.hypot((i % L0.w + .5) * T16 - s.x, (((i / L0.w) | 0) + .5) * T16 - s.y))); if (ED.net !== 'client') for (const i of HNA_washes(L0, s, s.t)) HNA_sweeps(L0, s, i); HNA_waveFx(L0, s, dt); if (s.t * HNA_S.wave > far + 40) { s.st = 0; s.t = 0; s.by = null; if (s.use) s.use.at = s.use.k = 0; }
}
/** whoever stands on cell i as the water comes: struck, carried along and thrown out on the nearer bank */
function HNA_sweeps(L0, s, i) {
  const W = L0.w, cx = i % W, cy = (i / W) | 0, x = (cx + .5) * T16, y = (cy + .5) * T16, set = s.deep, h = s.by || nearestHero(x, y); let bx = 0, by = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = 1; k < 3; k++) if (!set.has((cy + dy * k) * W + cx + dx * k) && L0.map.walkable(cx + dx * k, cy + dy * k)) { bx += dx / k; by += dy / k; break; }
  const d = Math.hypot(x - s.x, y - s.y) || 1, ang = Math.atan2(by * 1.2 + (y - s.y) / d * .7, bx * 1.2 + (x - s.x) / d * .7);
  if (h) for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && !(s.hit || (s.hit = new Set())).has(m) && Math.floor(m.x / T16) === cx && Math.floor(m.y / T16) === cy && (m.z || 0) < 12 && !m.canFly) { s.hit.add(m); dealDamage(m, heroHit(h, TUNE.sluiceHit, { tags: ['aoe', 'water'], kb: 210, extra: { up: m.boss ? 0 : 150, ang, stun: .5 } })); }
}
/** what lies in the bed once it is dry: a little of everything, for each hero, once */
function HNA_bedLoot(L0, s) {
  if (s.paid || ED.net === 'client') return; s.paid = true; const [x, y] = s.bed, d = L0.depth || ED.depth || 1; for (const h of lootHeroes()) { const gf = (h && h.stats.goldFind) || 0, mf = (h && h.stats.magicFind) || 0; for (let i = 0; i < 3; i++) dropLoot('gold', x, y, { n: Math.max(1, Math.round((4 + rnd() * 6) * SCALE.gold(d) * (1 + gf / 100) * DIFF.loot)) }, h); dropLoot('item', x, y, { item: makeItem({ ilvl: d + 1, rarity: rollRarity(d + 1, rnd, mf, .3) }) }, h); }
}
/** the look of a canal's water, cell by cell, before it is ever let out: what the tide's hand draws of it then (47-mechanics-b.js MKB_tideAtlas) */
function HNA_waterTiles(L0, s) {
  const S = L0.MKB_fl, tex = L0.map.floorTex; if (!S.atlas) S.atlas = { cv: null, at: new Map() }; if (!tex || S.atlas.at.has(s.all[0])) return; const n = s.all.length, cols = Math.ceil(Math.sqrt(n)), cv = E.mkCanvas(cols * 16, Math.ceil(n / cols) * 16), g = E.ctx2d(cv), img = g.createImageData(cv.width, cv.height), d = img.data;
  s.all.forEach((i, k) => { const tx = (k % cols) * 16, ty = ((k / cols) | 0) * 16, x0 = (i % L0.w) * T16, y0 = ((i / L0.w) | 0) * T16, tag = s.deep.has(i) ? 'deep' : 'water'; for (let b = 0; b < 16; b++) for (let a = 0; a < 16; a++) { const c = tex(x0 + a + .5, y0 + b + .5, tag) || [20, 40, 74], o = ((ty + b) * cv.width + tx + a) * 4; for (let q = 0; q < 3; q++) d[o + q] = clamp(c[q], 0, 255); d[o + 3] = 255; } S.atlas.at.set(i, [tx, ty, cv]); }); g.putImageData(img, 0, 0);
}
/** a drained canal's floor (47-mechanics-b.js MKB_floodTex asks): its kerb, the wall down from it, and the mud and puddles of its bed. e: how far the point is from the bank */
function HNA_bedTex(orig, x, y, e) {
  const b = orig(x, y, null) || [90, 84, 96]; if (e < 2.4) { const k = e < .9 ? 1.34 : 1.14; return [b[0] * k + 8, b[1] * k + 8, b[2] * k + 10, b[3]]; }
  const g = E.hash2(x | 0, y | 0); if (e < 6.4) { const k = .3 + (e - 2.4) * .045, n = E.hash2((x * .35) | 0, (y * .35) | 0) * 9; return [b[0] * k + n * .3, b[1] * k * 1.12 + n, b[2] * k * 1.05 + n * .6, b[3]]; }   // (the wall down from it, green with slime)
  const n = E.noise2(x * .11 + 5, y * .11 - 9), pool = E.noise2(x * .055 - 3, y * .055 + 8) + (n - .5) * .3, k = (.62 + .24 * n) * (.68 + .32 * Math.min(1, (e - 6.4) / 4.5));
  if (pool > .66) return pool > .7 ? [44 + 26 * n, 84 + 34 * n, 112 + 38 * n, b[3]] : [b[0] * .4, b[1] * .46, b[2] * .5, b[3]];   // (a puddle, and its dark rim)
  return g < .025 ? [74, 118, 66, b[3]] : g > .985 ? [214, 204, 178, b[3]] : [b[0] * k * .86 + 30, b[1] * k * .8 + 23, b[2] * k * .62 + 11, b[3]];   // (mud over the stones, weed, a shell)
}
/** the water runs out: it draws toward the wheel in swirls */
function HNA_drainFx(L0, s, dt) { const u = s.t / HNA_S.sink, W = L0.w; if (Math.random() < dt * 30 * (1.2 - u)) { const i = s.all[(Math.random() * s.all.length) | 0], x = (i % W + Math.random()) * T16, y = (((i / W) | 0) + Math.random()) * T16, a = Math.atan2(s.y - y, s.x - x); P.add({ kind: 'dust', x, y, z: 1, vx: Math.cos(a) * 70, vy: Math.sin(a) * 70, vz: 4, max: .5, size: 1.8, color: Math.random() < .5 ? '#bfe4f4' : '#6aa8d0' }); } }
/** the wave: a crest of foam and spray where its front is */
function HNA_waveFx(L0, s, dt) {
  const W = L0.w, R0 = s.t * HNA_S.wave; for (const i of s.all) { const x = (i % W + .5) * T16, y = (((i / W) | 0) + .5) * T16, d = Math.hypot(x - s.x, y - s.y); if (Math.abs(d - R0) > 12) continue; const c = (x - s.x) / (d || 1), n = (y - s.y) / (d || 1);
    for (let k = 0; k < 2; k++) P.add({ kind: 'bit', x: x + (Math.random() - .5) * 15, y: y + (Math.random() - .5) * 15, z: 2 + Math.random() * 7, vx: c * (60 + Math.random() * 90), vy: n * (60 + Math.random() * 90), vz: 60 + Math.random() * 90, g: 330, max: .7, size: Math.random() < .4 ? 2 : 1, color: ['#e0f4ff', '#9fd4f0', '#5aa0d0'][(Math.random() * 3) | 0] }); if (Math.random() < .28) P.add({ kind: 'dust', x, y, z: 4, vx: c * 90, vy: n * 90, vz: 18, max: .45, size: 2.8, color: '#a8d4ea' }); }
}
/** how his hands are on the wheel after so many rounds: the engine's word, where it has it (section 34) and he is a man; else a hand after the other on the rim, by the points of it */
const HNA_wheelWord = h => HNA_man(h) && !!E.ACTIONS.winch;
function HNA_windRig(h, s, n) {
  if (HNA_wheelWord(h)) return { winch: Math.max(.001, n), winchBy: 'wheel' /* not words */, strain: .35 + .25 * Math.sin(n * TAU * 3), stow: true, expr: 'angry' };
  const f = s.a + Math.PI, rx = -Math.sin(f), ry = Math.cos(f), at = (q, out) => { const R0 = HNA_S.rim + 1.2 + (out > 0 ? 1.4 * out : 0); return [s.x + Math.cos(s.a) * (1.2 + 2.5 * out) + rx * Math.cos(q) * R0, s.y + Math.sin(s.a) * (1.2 + 2.5 * out) + ry * Math.cos(q) * R0, HNA_S.high + Math.sin(q) * R0]; };
  const hand = (p, q0, q1) => { const g = .66, u = ((p % 1) + 1) % 1; return u < g ? at(lerp(q0, q1, u / g), 0) : at(lerp(q1, q0, E.ease.inOut((u - g) / (1 - g))), Math.sin((u - g) / (1 - g) * Math.PI)); };
  return Object.assign({ expr: 'angry' }, E.contact('handR', hand(n * 3, 1.15, -.95)), E.contact('handL', hand(n * 3 + .5, Math.PI + .95, Math.PI - 1.15)));
}
/** what the button does at it: held, it is wound open, and what is wound stays a while; drained, a kick at the pawl lets the water in again (in a fight too, while somebody stands in the bed) */
const HNA_sluiceUse = s => ({ thing: s, x: s.x + Math.cos(s.a) * HNA_S.stand, y: s.y + Math.sin(s.a) * HNA_S.stand, sight: false, size: 12, get fight() { return s.st === 1 && HNA_onBed(s); }, text: () => TX(s.st ? 'light.prompt.flood' : 'light.prompt.drain'), verb: () => TX(s.st ? 'light.verb.flood' : 'light.verb.drain'), can: () => s.st < 2, bot: h => (s.st ? HNA_onBed(s) : true),
  get press() { return s.st === 1 ? h => HNA_kicks(h, s) : undefined; },
  get hold() { return s.st === 0 ? { secs: TUNE.sluiceTime, keep: true, back: .3, ring: 0, bare: true, rig: (h, u, k) => HNA_windRig(h, s, k * HNA_S.rounds), tick(h, u, k, dt) { HNA_winds(h, s, k, dt); }, done(h) { if (ED.net !== 'client') { if (HNA_runsDry(ED.L, s)) { handsEvent('opened', { what: 'gate', how: 'windlass', by: h, thing: s }); const L0 = ED.L; game.after(HNA_S.sink * .7, () => { if (ED.L === L0) HNA_bedLoot(L0, s); }); } } } } : undefined; } });
/** does a foe stand in its bed */
const HNA_onBed = s => { const W = ED.L.w; if (s.HNA_t !== game.time) { s.HNA_t = game.time; s.HNA_b = ED.foes.some(m => m.alive && !(m.spawnT > 0) && s.deep.has(Math.floor(m.y / T16) * W + Math.floor(m.x / T16))); } return s.HNA_b; };
function HNA_winds(h, s, k, dt) {
  const x = s.x + Math.cos(s.a) * HNA_S.stand, y = s.y + Math.sin(s.a) * HNA_S.stand, d = Math.hypot(x - h.x, y - h.y); if (d > .3) { const m = Math.min(d, 60 * dt); h.x += (x - h.x) / d * m; h.y += (y - h.y) / d * m; }   // (he steps up to it)
  if (sfxRun(s, 'hnd_crank', k * HNA_S.rounds * 44, 5, .4 + .5 * k)) handsEvent('turned', { what: 'wheel', k, thing: s, h }); if (Math.random() < dt * 12) P.add({ kind: 'dust', x: s.x - Math.cos(s.a) * 8 + (Math.random() - .5) * 12, y: s.y - Math.sin(s.a) * 8 + (Math.random() - .5) * 12, z: 1, vz: 10, max: .5, size: 1.6, color: '#bfe4f4' });
}
/** his boot on the pawl */
function HNA_kicks(h, s) {
  const [T, hit] = HNA_S.kick, L0 = ED.L, face = s.a + Math.PI, atk = new E.Attack('boot', { wind: hit, active: .06, recover: T - hit - .06 }), x0 = h.x, y0 = h.y, X = s.x + Math.cos(s.a) * 10.5, Y = s.y + Math.sin(s.a) * 10.5; let done = false; atk.start();
  return !!startAction(h, { name: 'HNA_kick' /* not words */, atUse: s.use, cancel: 'skill', moveK: 0, face, rig: { attack: atk.state }, update(dt) {
    this.t += dt; atk.update(dt); this.rig = atk.state ? { attack: atk.state, expr: 'angry' } : {}; const u = Math.min(1, this.t / hit); h.x = lerp(x0, X, u); h.y = lerp(y0, Y, u);
    if (!done && this.t >= hit) { done = true; h.rig.kick(-4); sfxAt('hnd_lock', s, { pitch: .8 }); handsEvent('turned', { what: 'wheel', k: 0, thing: s }); if (ED.net !== 'client') asWorld(() => HNA_comesBack(L0, s, h)); this.atUse = null; this.free = true; } return this.t < T;
  } });
}
/** the wheel on its two posts on the bank, and the gate it raises over the kerb, a chain between them. In a steep view all of it is as tall as he is drawn (24-moves.js MOV_tall), or his hands would be over the rim */
function HNA_sluiceDraw(s, r) {
  const { x, y, a } = s; if (!r.visible(x, y, 0, 40, 60, 40)) return; const n = HNA_turned(s), c = Math.cos(a), q = Math.sin(a), tx = q, ty = -c, zm = r.view.zoom || 1, tl = MOV_tall(r.view), W = ['#2a1a12', '#5a3c26', '#8a6038', '#b88a54'], I = MKB_DK.iron, up = clamp(n / HNA_S.rounds, 0, 1), H = HNA_S.high, R0 = HNA_S.rim, [gx, gy, ga] = s.gate, ux = -Math.sin(ga), uy = Math.cos(ga), px1 = Math.max(1, Math.round(zm)), at = (X, Y, z) => r.w(X, Y, z * tl);
  r.shadow(x, y, 9, .45);
  r.queue(gx, gy, 0, g => {   // (the gate: an iron plate between two short rails, in the kerb)
    const P1 = (k, z) => at(gx + ux * k, gy + uy * k, z), z0 = up * 8 - 2, b = [P1(-6.4, z0), P1(6.4, z0), P1(6.4, z0 + 9), P1(-6.4, z0 + 9)]; px.poly(g, b, I.base); for (const k of [-4.2, 0, 4.2]) { const u = P1(k, z0 + .4), v = P1(k, z0 + 8.6); px.line(g, u[0], u[1], v[0], v[1], I.deep, px1); } px.line(g, ...b[2], ...b[3], I.hi); px.line(g, ...b[0], ...b[1], I.deep);
    for (const k of [-7.4, 7.4]) { const u = P1(k, 0), v = P1(k, 17); px.line(g, u[0], u[1], v[0], v[1], I.deep, Math.max(2, Math.round(3 * zm))); px.line(g, u[0], u[1], v[0], v[1], I.sh, px1); px.disc(g, v[0], v[1], 1.5 * zm, I.lt); }
    const e = P1(0, z0 + 9), h = at(x, y, H); for (let k = 0; k < 9; k++) px.dot(g, lerp(e[0], h[0], k / 9), lerp(e[1], h[1], k / 9), k % 2 ? I.lt : I.deep);
  });
  r.queue(x, y, 0, g => {
    for (const k of [-10.4, 10.4]) { const X = x + tx * k, Y = y + ty * k; r.box(g, X - 1.5, Y - 1.5, 0, X + 1.5, Y + 1.5, 18 * tl, W[2], W[1]); } const l = at(x - tx * 11.6, y - ty * 11.6, 18.4), m = at(x + tx * 11.6, y + ty * 11.6, 18.4); px.line(g, l[0], l[1], m[0], m[1], W[0], Math.max(2, Math.round(3.4 * zm))); px.line(g, l[0], l[1] - 1, m[0], m[1] - 1, W[2], Math.max(1, Math.round(1.6 * zm))); });
  r.queue(x + c * 1.4, y + q * 1.4, H, g => {
    const P1 = (w, R1) => HNA_rimAt(s, w, R1, r), ring = (R1, col, w) => { let p = null; for (let i = 0; i <= 20; i++) { const v = P1(i / 20 * TAU, R1); if (p) px.line(g, p[0], p[1], v[0], v[1], col, w); p = v; } }, w0 = -n * TAU, C = P1(0, 0);
    for (let i = 0; i < 6; i++) { const w = w0 + i * TAU / 6, e = P1(w, R0 + 2.8), f = P1(w, R0 + .4); px.line(g, C[0], C[1], f[0], f[1], W[0], Math.max(2, Math.round(2.6 * zm))); px.line(g, C[0], C[1], f[0], f[1], W[2], Math.max(1, Math.round(1.2 * zm))); px.line(g, f[0], f[1], e[0], e[1], W[0], Math.max(2, Math.round(2.8 * zm))); px.line(g, f[0], f[1], e[0], e[1], i ? W[3] : '#f0d49a', Math.max(1, Math.round(1.4 * zm))); }
    ring(R0, W[0], Math.max(2, Math.round(3.4 * zm))); ring(R0, W[2], Math.max(1, Math.round(1.8 * zm))); ring(R0 + .3, W[3], 1); px.disc(g, C[0], C[1], 2.2 * zm, I.deep); px.disc(g, C[0], C[1], 1.4 * zm, I.lt); px.dot(g, C[0] - 1, C[1] - 1, I.hi);
  }, { bias: .1 });
  const h = nearestHero(x, y); if (s.st < 2 && s.use && !s.use.who && h && Math.hypot(h.x - x, h.y - y) < 80) HNA_spark(r, x + c * 1.4 + tx * 6, y + q * 1.4 + ty * 6, (H + 7.5) * tl, game.time + s.ph, 1.9);
  if (s.st === 0 && !s.paid) { const [bx, by] = s.bed, t = game.time + s.ph; if (r.visible(bx, by, 0, 10, 10, 10)) { r.decal(() => { r.groundDisc(bx, by, 4 + Math.sin(t * 2), '#ffe08a', .16); r.groundDisc(bx, by, 2.2, '#fff4c0', .18); }, { emissive: .5 }); HNA_spark(r, bx + 3 * Math.sin(Math.floor(t / 1.3) * 2.4), by + 3 * Math.cos(Math.floor(t / 1.3) * 1.7), 0, t, 1.3); } }   // (a glimmer of gold under the water)
}
/** the point of the screen of its wheel, R1 from the hub (0: the hub) at angle w, as it is drawn */
const HNA_rimAt = (s, w, R1, r) => { const c = Math.cos(s.a), q = Math.sin(s.a), l = Math.cos(w) * R1; return r.w(s.x + c * 1.4 + q * l, s.y + q * 1.4 - c * l, (HNA_S.high + Math.sin(w) * R1) * MOV_tall(r.view)); };
/** a spark of light at (x, y, z), once every so many seconds: here is something for his hands */
function HNA_spark(r, x, y, z, t, every) { const c = (t / every) % 1; if (c > .22) return; const u = c / .22, n = Math.max(1, Math.round((u < .5 ? 1 + 5 * u : 1 + 5 * (1 - u)) * (r.view.zoom || 1))); r.queue(x, y, z, g => { const [X, Y] = r.w(x, y, z); px.glow(g, 1); px.line(g, X - n, Y, X + n, Y, '#fff4c0'); px.line(g, X, Y - n, X, Y + n, '#fff4c0'); px.dot(g, X, Y, '#ffffff'); }, { emissive: true, bias: 1 }); }
def('placers', 'sluices', { dressed: true, place(L0, R) {
  const all = HNA_canals(L0, HNA_S.some); if (!all.length) return; const way = HNA_wayOf(L0), over = HNA_crossings(L0), W = L0.w, at = all.map(cells => [cells, HNA_wheelAt(L0, cells, way, over)]).filter(q => q[1]), put = at.filter(q => q[0].length >= HNA_S.least), cost = q => Math.max(0, q[1][6] - HNA_S.near / 2) - 9 * q[0].length;
  if (!put.some(q => q[1][6] < HNA_S.near)) { const more = at.filter(q => q[0].length < HNA_S.least).sort((a, b) => cost(a) - cost(b))[0]; if (more && (!put.length || more[1][6] < HNA_S.near)) put.push(more); }
  for (const [cells, spot] of put) {
    const lies = cells.filter(i => Math.hypot((i % W + .5) * T16 - spot[0], (((i / W) | 0) + .5) * T16 - spot[1]) > 40), i = (lies.length ? lies : cells)[Math.floor(R() * (lies.length || cells.length))], s = addThing(L0, HNA_sluice(L0, spot, cells, [(i % W + .5) * T16, (((i / W) | 0) + .5) * T16])); addUse(L0, HNA_sluiceUse(s));
  }
} });

/* ---------- 5. THE SHOW (17-hands.js, 6) ----------
 * What an autopilot of a show does with them beside the button, which it presses by itself (each use's bot): a light it carries it throws at the thickest of them, some seconds after it took it; in a gust with the wind behind it, it rolls;
 * with a crowd on its heels it makes for the middle of a rune circle near by, and there the button is offered */
/** where that circle is (one that has its use: a staged clip's may have none), for two and a half seconds at the most, and not again for some time: [the way there], or null */
function HNA_lures(h, B) {
  const W = ED.L.mkaWards, T = game.time; if (!W || h.act || h.dodgeT > 0 || (B.HNA_lure || 0) > T) return null; let n = 0; for (const m of ED.foes) if (m.alive && m.ai && m.ai.aware && !m.untargetable && Math.hypot(m.x - h.x, m.y - h.y) < 110) n += m.boss ? HNA_CROWD : 1; if (n < HNA_CROWD) return null;
  let best = null, bd = 120; for (const w of W) { const d = Math.hypot(w.x - h.x, w.y - h.y); if (d < bd && w.use && !(w.spent > 0) && ED.L.map.los(h.x, h.y, w.x, w.y)) { bd = d; best = w; } } if (!best || HNA_in(best) >= HNA_CROWD) return null;
  if (!((B.HNA_luring || 0) > T - .5)) { B.HNA_lured = T; B.HNA_was = null; } B.HNA_luring = T; if (T - B.HNA_lured > 2.5) { B.HNA_lure = T + 6; return null; } if (bd < 7) return [0, 0];
  const was = B.HNA_was || (B.HNA_was = [h.x, h.y, T, 0, 0]), a = Math.atan2(best.y - h.y, best.x - h.x); if (T - was[2] > .16) { if (Math.hypot(h.x - was[0], h.y - was[1]) < 4) { was[3] = T + .3; was[4] = was[4] > 0 ? -1.25 : 1.25; } was[0] = h.x; was[1] = h.y; was[2] = T; }   // (a pillar of the circle's stands in his way: round it)
  const go = a + (was[3] > T ? was[4] : 0); return [Math.cos(go), Math.sin(go)];
}
def('shows', 'light', { step(h, I, B, dt) {
  const t = h.HNA_l, c = t ? MOV_crowd(h) : null;
  if (t && t.cock >= 0) { if (c) I.aimAt = [c.x, c.y]; if (t.cock < .34) I._d.interact = true; else B.HNA_next = game.time + 14; return true; }
  if (t) { if (c && t.t > 2.2 && !h.act && h.dodgeT <= 0 && useOf(h) === t.use) { I.aimAt = [c.x, c.y]; I.press('interact'); I._d.interact = true; return true; } return false; }
  const to = HNA_lures(h, B); if (to) { const on = !!(to[0] || to[1]), m = on ? null : nearestEnemy('hero', h.x, h.y, 90); I.worldMove = to; I.aimAt = m ? [m.x, m.y] : [h.x + to[0] * 40, h.y + to[1] * 40]; return true; }   // (there he stands and lets them come)
  const w = h.act || h.dodgeT > 0 || h.dodges < 1 || (B.HNA_blown || 0) > game.time ? null : HNA_laneOf(h); if (!w || !HNA_gale(h, w.a, true)) return false; B.HNA_blown = game.time + 5; I.worldMove = [Math.cos(w.a), Math.sin(w.a)]; I.press('dodge'); botDid('gale' /* not words */); return true;
} });

netFile({ things: {
  // a light: where it is, whose, how much of it is left, and how far he who has it has drawn it back
  HNA_light: { lerp: true, read: t => [netR1(t.x), netR1(t.y), t.st, netR1(t.z), Math.ceil(t.fuel * 20) / 20, t.by ? 1 + t.by.pid : 0, t.cock >= 0 ? .1 + Math.round(t.cock * 10) / 10 : 0],
    put(t, r) {
      const by = r[2] === 1 && r[5] ? netHero(r[5] - 1) : null; if (Math.abs(t.fuel - r[4]) > .06) t.fuel = r[4];
      if (by) { if (t.by !== by) { if (t.by) HNA_free(t); if (by.HNA_l && by.HNA_l !== t) HNA_free(by.HNA_l); t.st = 1; t.by = by; by.HNA_l = t; t.fl = null; t.grab = 0; t.t = 0; t.lent = false; t.up = 0; t.mapColor = HNA_K(t).color; } if (by !== netOwn()) t.cock = r[6] ? r[6] - .1 : -1; return; }
      if (t.by) HNA_free(t); t.st = r[2] === 1 ? 0 : r[2]; t.fl = null; t.x = r[0]; t.y = r[1]; t.z = r[3]; t.mapColor = t.st > 2 ? null : HNA_K(t).color; },
    step(t, dt) { HNA_lightStep(t, dt); } },
  HNA_sluice: { read: s => [s.st, s.paid ? 1 : 0, s.st === 2 ? Math.round(s.t * 100) / 100 : 0], put(s, r) { const L0 = ED.L; s.paid = !!r[1]; if (r[0] === 1 && s.st === 0) HNA_runsDry(L0, s); if (r[0] === 2) { if (s.st === 0) HNA_runsDry(L0, s); if (s.st === 1) HNA_comesBack(L0, s, null); } if (s.st === 2) { HNA_washes(L0, s, r[0] === 2 ? r[2] : 99); if (r[0] === 0) { s.st = 0; s.t = 0; } } }, step(s, dt, L0) { HNA_sluiceStep(s, dt, L0); } }
}, makers: { HNA_runeWakes: [() => HNA_runeWakes, f => { HNA_runeWakes = f; }], HNA_runeBlast: [() => HNA_runeBlast, f => { HNA_runeBlast = f; }], HNA_runeSum: [() => HNA_runeSum, f => { HNA_runeSum = f; }], HNA_nestTorn: [() => HNA_nestTorn, f => { HNA_nestTorn = f; }], HNA_earthed: [() => HNA_earthed, f => { HNA_earthed = f; }],
  HNA_catches: [() => HNA_catches, f => { HNA_catches = f; }], HNA_shatters: [() => HNA_shatters, f => { HNA_shatters = f; }], HNA_sinks: [() => HNA_sinks, f => { HNA_sinks = f; }], HNA_touches: [() => HNA_touches, f => { HNA_touches = f; }] },
  did: { HNA_let: { go(h, g) { const t = h.HNA_l; if (!t || t.st !== 1) return false; t.cock = -1; if (g[0] === 2) return true; netAs(null, () => HNA_lets(h, t, g[0] && Number.isFinite(g[1]) && Number.isFinite(g[2]) ? [g[1], g[2]] : null)); return true; } },
    HNA_ride: { go: (h, g) => g.length > 2 && g.every(Number.isFinite) && Math.hypot(g[1] - h.x, g[2] - h.y) < HNA_R.far + 60 && HNA_floor(g[1], g[2]) && (!h.act || h.act.cancel !== false) && !!HNA_ride(h, g) } } });

/** for tests and tools */
window.__edLight = { make: HNA_light, S: HNA_S, canals: HNA_canals, runsDry: HNA_runsDry, comesBack: HNA_comesBack, R: HNA_R, gale: HNA_gale, ride: HNA_ride, laneOf: HNA_laneOf, DRIVE: HNA_DRIVE, PY: HNA_PY, CROWD: HNA_CROWD, C: HNA_C, holdsTo: HNA_holdsTo, heldBy: HNA_heldBy, bladeLine: HNA_bladeLine, onHim: HNA_onHim, rimAt: HNA_rimAt, drive: HNA_drive, runeDrive: HNA_runeDrive, inRune: HNA_in, gapes: HNA_gapes, LIGHTS: HNA_LIGHTS, L: HNA_L, takes: HNA_takes, lets: HNA_lets, knocked: HNA_knocked, flameAt: HNA_flameAt, lights: () => (ED.L ? ED.L.things.filter(t => t.kind === 'HNA_light') : []) };
