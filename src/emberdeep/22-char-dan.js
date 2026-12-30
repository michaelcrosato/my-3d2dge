/* =============================================================================
 * DAN, THE BROOD-SCYTHE: a playable character (18-characters.js; the recipe is docs/CHARACTERS.md)
 * Brief: a thing the deep grew to harvest the deep. It stalks on reverse-kneed legs and three-taloned feet, its forearms
 * end in two long scythes of bone, a crown of horns and a ridge of spines run down its back, and clusters of egg sacs
 * hang from its hips. Every kill ripens one; a ripe brood hatches into broodlings or bursts in a void blast.
 * Silhouette: two pale crescents, a horned crown, a heavy tail. Motion: a low predator's stalk that rears up to strike.
 * Palette: violet-grey chitin with lit plates, ivory bone, purple sacs that glow as they ripen.
 * The body (DanRig) keeps the body contract; its skills and the brood are below it. Its words are lines
 * (22-char-dan.lines.json: character.dan.*, skill.dan_*.*, dan.*; DESIGN.md, Words).
 * ============================================================================= */
const DAN_COL = {
  chitin: '#7c739a', under: '#4e4566', plate: '#c0b6d2', dark: '#2a2430', line: '#221b2e', vein: '#8e48c6', sac: '#4a2a5e', ripe: '#a050d8', glow: '#e4bcff',
  bone: '#e2d7c0', horn: '#cfc2a6', eye: '#f6dcff', maw: '#1a1020', tendril: '#8a6a9a', blood: '#c0304a'
};
const DAN_SACS = 6;   // three on each hip: the brood when every one is ripe
/** the bones that keep their length (the character sheet measures them): legs with a hock, arms, the tail */
const DAN_BONES = [['hipL', 'kneeL'], ['kneeL', 'hockL'], ['hockL', 'footL'], ['hipR', 'kneeR'], ['kneeR', 'hockR'], ['hockR', 'footR'],
  ['shL', 'elbowL'], ['elbowL', 'handL'], ['shR', 'elbowR'], ['elbowR', 'handR'], ['handL', 'tipL'], ['handR', 'tipR'], ['hipC', 'shC']];
/** a cut's path, as three places the wrist passes through (from the shoulder: forward, out to its own side, up), each
 *  with the blade's pitch and how far it turns out: wound back, at full reach, swept through. One scythe cuts across the
 *  body; both together are raised high and come down crossed (the scissor) */
const DAN_CUT = [[[-2.5, 6, 6.5], 62, 122], [[6.8, 5.2, .5], 2, 28], [[7, -3.2, -4.6], -28, -62]];
const DAN_SCISSOR = [[[-1.5, 5, 9], 78, 70], [[6, 4.5, 5], 24, 12], [[8, -1.8, -4.5], -42, -38]];

/** what a row's pose may say of it (18-characters.js, one row a move) */
const DAN_NAMES = new Set(['hands', 'L', 'R', 'arms', 'armL', 'armR', 'feet', 'footL', 'footR', 'knees', 'heel', 'z', 'at', 'tilt', 'turn', 'roll', 'over', 'nod', 'look', 'jaw', 'tail', 'heave', 'shake', 'dark', 'idle']);
/** Dan's body. Local frame: f forward, r right, z up, the feet on the floor at z 0. About 1.25x the Wanderer: its
 *  head is near his height, the crown and the raised scythes over it. Every pose is a weight eased toward its state,
 *  and the whole body answers each one: the shoulders turn into a cut, the spine throws its weight behind it, the head
 *  leads a turn and the tail trails it */
class DanRig {
  constructor(hero) {
    this.hero = hero; this.names = DAN_NAMES;
    this.o = { size: 1, weapon: 'scythe', bladeLen: 15, hunch: 0, lean: 0 };
    this.C = { metal: DAN_COL.bone, metalDk: '#8f8472', hilt: DAN_COL.vein, chitin: DAN_COL.chitin };
    this.t = Math.random() * 10; this.phase = 0; this.facing = 0; this.spin = 0; this.x = this.y = this.z = 0;
    this.W = { run: 0, low: 0, fall: 0, die: 0, rear: 0, cheer: 0, hatch: 0, guard: 0, wave: 0, hurt: 0, air: 0, impale: 0, whirl: 0, drink: 0, wound: 0, ready: 0, both: 0, cutR: 0, cutL: 0, stab: 0,
      sit: 0, doze: 0, hold: 0, toss: 0, swim: 0, hang: 0, swing: 0, reach: 0 };   // (the last row: the hero's moves whose rows' names cannot tell them, 24-moves.js)
    this.gripZ = 36; this.lipZ = 34; this.ropeA = 0;   // (how high over its feet it holds a rope: the BODY CONTRACT; the last lip's height it hung from, and the angle it swung at)
    this.lookY = this.lookVY = this.lookP = this.lookVP = 0; this.headYaw = 0; this.jaw = this.heave = this.dark = 0;   // (its head's turn to a lookAt, eased; how far its rows have its maw open, its flanks heaving, its eyes shut)
    this.swimPh = 0; this.swimBk = 0;   // (its swimming: the legs' and the tail's clock, and how far it lies back from a bank ahead)
    this.hold = [8, 0, 5, 12]; this.tossP = 0;   // (a keg in its arms: the last hold it was given, [ahead, up, half width, height], and how far through the heave)
    this.swR = this.swL = this.vR = this.vL = 0; this.recoil = 0; this.ripe = 0;
    this.turn = 0; this.rise = 0; this.spinV = 0; this.flinch = 1; this.own = null; this.ownT = 0; this.lastF = null; this.lastZ = 0; this.wasHurt = false;
    this.J = {}; this.state = {}; this.trail = [];
    this.update(0, {});
  }
  kick(v) { this.recoil = clamp(this.recoil + v * .2, -2.5, 2.5); }
  worldOffset(p) { const a = this.facing + this.spin, c = Math.cos(a), s = Math.sin(a), k = this.o.size; return [(p[0] * c - p[1] * s) * k, (p[0] * s + p[1] * c) * k, p[2] * k]; }
  _at(p) { const w = this.worldOffset(p); return [this.x + w[0], this.y + w[1], this.z + w[2]]; }
  hand(side = 'R') { return this._at(this.J['hand' + side] || this.J.handR); }
  head() { return this._at(this.J.head); }
  tip(side = 'R') { return this._at(side === 'L' ? this.J.tipL : this.J.tipR); }
  update(dt, s = {}) {
    if (rowStill(this, s, dt)) return;   // (frozen: held as it was caught)
    this.t += dt; this.state = s; this.x = s.x || 0; this.y = s.y || 0; this.z = s.z || 0; this.facing = s.facing || 0;
    const h = this.hero, W = this.W, told = s, st = s.attack, spec = st && st.spec, hw = s.dan || null, slow = dt / Math.sqrt(s.mass || 1);
    s = rowStep(this, 'dan', s, dt, !!(st || hw), h && h.potionT > 0 ? 'both' : '', slow).s;   // (its moves, one row each: 18-characters.js; the state it is posed by has lost what they take out of it. It drinks hunched over both its scythes)
    const sp = Math.max(Math.hypot(s.vx || 0, s.vy || 0), (s.run || 0) * 84), go = (w, to, rate) => { W[w] = approach(W[w], to, slow * rate); };   // (slow: the step as a body of its mass lives it, the engine's section 11m)
    // how long a state of its own has held (the burst curls in over its brood before it lets go: the blast is at .28 s)
    if (hw !== this.own) { this.own = hw; this.ownT = 0; } else this.ownT += dt;
    const curl = hw === 'burst' && this.ownT < .2, blast = hw === 'burst' && !curl;
    // the weights: where each pose is going, eased so a new state never snaps the body
    const ease = (k, to, up, down) => go(k, to, to > W[k] ? up : down);
    ease('run', Math.min(1, sp / 84), 5, 5);
    ease('low', s.dash ? 1 : curl ? .8 : s.pose === 'crouch' || s.pose === 'kneel' || hw === 'coil' ? .55 : 0, 14, 7);
    ease('fall', s.pose === 'die' || s.down ? 1 : 0, s.down ? 5 : 2.2, 3);
    ease('die', s.pose === 'die' ? 1 : 0, 2.2, 3);
    ease('rear', s.pose === 'cast' || s.pose === 'cheer' || hw === 'roar' || blast ? 1 : 0, blast ? 16 : 7, 4);
    ease('cheer', s.pose === 'cheer' || hw === 'roar' || blast ? 1 : 0, blast ? 16 : 6, 4);
    ease('hatch', hw === 'hatch' ? 1 : 0, 10, 5);
    ease('guard', s.stance === 'guard' || s.pose === 'block' || s.pose === 'guard' ? 1 : 0, 9, 6);
    ease('ready', s.stance === 'ready' ? 1 : 0, 6, 4);
    ease('wave', s.pose === 'wave' ? 1 : 0, 7, 5);
    ease('hurt', s.hurt ? 1 : 0, 16, 7);
    ease('air', s.air || hw === 'pounce' ? 1 : 0, 9, 7);
    ease('impale', hw === 'impale' ? 1 : 0, 18, 6);
    ease('whirl', spec && spec.spin && st.phase !== 'recover' ? 1 : 0, 14, 6);   // (held out through the turns, folded back in as it recovers)
    ease('drink', h && h.potionT > 0 ? 1 : 0, 8, 5);
    ease('wound', h && h.maxHp && !h.dead ? clamp(1 - h.hp / h.maxHp / .35, 0, 1) : 0, 2, 4);
    // the hero's moves its rows' names cannot tell (24-moves.js; the BODY CONTRACT): a weight each, eased in and out; an action, a
    // roll or a blow empties them at once (a skill leaves from the scythes: D174)
    const busy = !!(st || hw || s.dash || s.hurt || s.down || s.pose === 'cast'), mv = (k, to, up, down) => ease(k, to, up, busy ? 30 : down);
    mv('sit', s.sit ? 1 : 0, 2.2, 3); mv('doze', s.sit && s.doze ? 1 : 0, 1.2, 3); mv('swim', s.swim ? 1 : 0, 6, 6);
    // over the void: hanging by its scythes from a lip, on a rope or a line, reaching for one
    mv('hang', s.hang ? 1 : 0, 12, 8); mv('swing', s.swing !== undefined && s.swing !== null ? 1 : 0, 14, 8); mv('reach', s.reach ? 1 : 0, 12, 10);
    if (s.hang) this.lipZ = +s.hangZ || 0; if (s.swing !== undefined && s.swing !== null) this.ropeA = +s.swing;
    // a keg in its arms (24-moves.js: hold, then toss): carried on the crossed flats of its scythes over its crown, and
    // heaved with both arms; kept to the last hold given as it eases out, emptied at once by an action once it is gone
    // (as the other moves: a skill pressed during the heave leaves from where it would without it, D174). The heave
    // starts where a whole hold has the wrists over the crown (_pose), so from one it comes in at once and only its swing
    // moves them; from anything else (a sheet's row straight from standing) it eases in
    mv('hold', s.hold && s.hold.length ? 1 : 0, 14, 9); mv('toss', s.toss > 0 ? 1 : 0, W.hold > .95 ? 60 : 20, 7);
    if (s.hold && s.hold.length) this.hold = s.hold; if (s.toss > 0) this.tossP = +s.toss;
    // afloat (swim): the clock of its strokes, and clear of a bank near it (room: its snout first, then its feet), as the
    // Humanoid lies (engine section 17g)
    this.swimPh += dt * (3 + 7 * clamp(+s.stroke || 0, 0, 1));
    { const R = s.swim && s.room, nA = R && R[0] !== undefined ? 15 - R[0] : -99, nB = R && R[1] !== undefined ? 12 - R[1] : -99; this.swimBk = approach(this.swimBk, nA > 0 ? -nA : nB > 0 ? Math.min(nB, -nA) : 0, dt * 60); }
    // its head turns to a lookAt and eases back, on a spring with no overshoot (the Humanoid's way: section 11b)
    { const k = 13, e = Math.exp(-k * dt), turn = (x, v, to) => { const d = x - to, c = v + k * d; return [to + (d + c * dt) * e, (v - c * k * dt) * e]; };
      [this.lookY, this.lookVY] = turn(this.lookY, this.lookVY, MOV_lookYaw(this, s)); [this.lookP, this.lookVP] = turn(this.lookP, this.lookVP, MOV_lookPitch(this, s)); }
    if (s.hurt && !this.wasHurt) this.flinch = -this.flinch;   // each blow turns it the other way
    this.wasHurt = !!s.hurt;
    // the scythes: wind-up draws one back and up, the strike sweeps it across and down, the recovery brings it home
    const which = spec ? (spec.hand === 'both' || spec.danBoth ? 'both' : spec.hand === 'L' ? 'L' : 'R') : null;
    const sw = st ? (st.phase === 'wind' ? -E.ease.outQuad(st.u) : st.phase === 'active' ? -1 + 2 * E.ease.outCubic(st.u) : 1 - E.ease.inOut(st.u)) : 0;
    // each scythe follows its swing on a critically damped spring: it gathers speed and settles, never jumps a frame
    const spring = (x, v, to) => { const K = 900; v += ((to - x) * K - v * 2 * Math.sqrt(K)) * dt; return [x + v * dt, v]; };
    [this.swR, this.vR] = spring(this.swR, this.vR, which === 'R' || which === 'both' ? sw : 0);
    [this.swL, this.vL] = spring(this.swL, this.vL, which === 'L' || which === 'both' ? sw : 0);
    ease('both', which === 'both' ? 1 : 0, 14, 5);
    // on the cut's path through the strike: the wrist does not pass through its rest on the way (each arm its own, so
    // the next cut of a chain starts from rest, not from the reach of the last)
    for (const k of ['R', 'L']) ease('cut' + k, st && st.phase === 'active' && !(spec && spec.spin) && (which === k || which === 'both') ? 1 : 0, 40, 9);
    // the whirl: a full turn of the body for each turn of the move, slowing into the last of it (the turns fill the
    // strike: an ease that spent them in its first half left the body standing with its scythes out while the cuts landed)
    const spin0 = this.spin;
    if (spec && spec.spin && st.phase === 'active') this.spin = -(1 - Math.pow(1 - st.u, 1.6)) * TAU * (spec.spin > 1 ? spec.spin : 1);
    else this.spin = E.approachAng(this.spin, 0, dt * 18);
    // what the body trails behind it: how fast it turns and spins (the tail swings wide, the head leads), and whether it
    // is rising or coming down in the air
    if (dt > 0) {
      const k = Math.min(1, dt * 10);
      this.turn = lerp(this.turn, this.lastF === null ? 0 : clamp(E.angDiff(this.lastF, this.facing) / dt, -14, 14), k);
      this.spinV = lerp(this.spinV, clamp(E.angDiff(spin0, this.spin) / dt, -40, 40), k);
      this.rise = lerp(this.rise, clamp((this.z - this.lastZ) / dt, -160, 160), Math.min(1, dt * 12));
    }
    this.lastF = this.facing; this.lastZ = this.z;
    ease('stab', W.air > 0 && this.rise < -45 ? Math.pow(clamp(1 - this.z / 9, 0, 1), 2) : 0, 14, 8);   // coming down, close to the floor: the blades already on their way
    this.recoil *= Math.exp(-dt * 9);
    this.ripe = approach(this.ripe, h ? (h.brood || 0) : 0, dt * 4);
    this.phase += dt * (1.2 + sp / 6.5) * (W.run > .05 ? 1 : .35);   // the gait clock (the hero's footsteps read it)
    this._pose();
    this.events = E.eventsOf(this, dt, told);   // (what it did in this step: engine section 11l)
  }
  /** build every joint from the weights */
  _pose() {
    const W = this.W, t = this.t, V = E.V3, run = W.run, low = W.low, fall = W.fall, live = 1 - fall, rear = W.rear * live, roar = W.cheer * live, ph = this.phase;
    const sR = clamp(this.swR, -1.15, 1.15), sL = clamp(this.swL, -1.15, 1.15), whirl = W.whirl, air = W.air, hatch = W.hatch, stand = (1 - run) * live;
    const breath = Math.sin(t * 2.1) * (.35 + W.wound * .5) * (1 - run), bob = Math.abs(Math.cos(ph)) * .9 * run;
    const drive = (sR + sL) * (1 - whirl) * live;                 // the cut's weight through the body: drawn back (-), thrown forward (+)
    const shake = Math.sin(t * 41) * roar + Math.sin(t * 53) * hatch * .7, flex = Math.sin(t * 10) * roar;   // a roar trembles and its scythes beat; the hatching shivers
    const down = clamp(.5 - this.rise / 90, 0, 1);                // in the air: 0 as it rises (stretched out), 1 as it comes down (gathered to strike)
    const sit = W.sit * live, dz = W.doze * sit;   // (the hero's moves)
    // its rows (18-characters.js): the idle's (U) under all it does, the rest (O) over it. more(k, i): what the idle's add to a part of it, its i-th number;
    // said(v, k, i, by): a part of it, v, where they have it go (by: what turns the row's number into the part's)
    const { under: U, over: O } = this.rows, more = (k, i) => { let n = 0; for (const m of U) { const a = m.P.add && m.P.add[k]; if (a) n += (i === undefined ? a : a[i]) * m.w; } return n * live; };
    const said = (v, k, i, by = 1) => { for (const m of U) { const a = m.P[k]; if (a !== undefined) v = lerp(v, by * (i === undefined ? a : a[i]), m.w * live); } return v; }, sways = P => P.idle || (P.add && P.add.idle);
    let posed = 0; for (const m of U) if (!sways(m.P)) posed += m.w * live; for (const m of O) if (!sways(m.P)) posed += m.w; const hv = said(0, 'heave') + more('heave'), heave = Math.sin(t * 6) * hv;
    // a keg (hold, toss): over its crown once it is up (ov), bent down to it while it is low (bend), the heave's swing (tw2)
    const kh = this.hold, kup = kh[1] / (((this.hero && this.hero.head) || 34) + 4), ov = clamp((kup - .55) / .2, 0, 1), hold = W.hold * live, bend = hold * (1 - ov) * clamp(1 - (kh[1] + kh[3] * .5) / 20, 0, 1);
    const tp = this.tossP, te2 = 1 - (1 - tp) * (1 - tp), toss = W.toss * live, swim = W.swim * live, kick = this.swimPh, tw2 = Math.sin(Math.min(1, te2 * 1.15) * Math.PI * .5) * toss;
    // over the void (hang, swing): the wrists stay where they hold and the body hangs from them: from a lip near upright, its
    // shoulders 10 under it (under a lip near its chin just below it, the head over it), from a rope swung under it by its angle
    const hang = W.hang * live, swing = W.swing * live, lipSh = Math.max(13, Math.min(this.lipZ - 1.5, 24.5)), ra = this.ropeA, rs = Math.sin(ra), rc = Math.cos(ra), dangle = Math.max(hang, swing);
    const calm = stand * (1 - clamp(rear + Math.abs(drive) + low + W.guard + W.hurt + W.drink + air + hatch + whirl + posed + sit + hold + swim + dangle, 0, 1));
    // the shoulders turn about the spine: into a cut, against the stride, away from a blow (+ brings the right one forward)
    let tw = said(((sR - sL) * .5 * (1 - whirl) + Math.sin(ph) * .2 * run + Math.sin(t * .6) * .06 * calm + W.hurt * .32 * this.flinch) * live, 'turn') + more('turn');
    const hipZ0 = (said(13 - 5 * low + 1.5 * rear + bob + breath * .4 - W.hurt * .8 - W.wound * 1.2 + this.recoil * .4 - .7 * Math.max(0, drive) + .5 * Math.max(0, -drive) - .8 * whirl - 1.6 * hatch, 'z') + more('z') + .5 * heave - 5.5 * bend + .6 * hold * ov - 1.2 * tw2) * live + 4.2 * fall;
    let hipZ = lerp(lerp(lerp(lerp(hipZ0, 5.2 + breath * .3 - .5 * dz, sit), 1.4 + .5 * Math.sin(t * 2.6), swim), lipSh - 9.2, hang), this.gripZ - 19 * rc, swing);   // sitting: down on its hocks; afloat: flat on the water, half in it; hanging: under its hands
    let hipF = lerp(lerp(said(-1 - low + .8 * drive + 1.4 * W.impale * live, 'at', 0) - 1.5 * sit + more('at', 0) + (this.swimBk - 1) * swim, -1.6 + .4 * Math.sin(t * 2.1), hang), 19 * rs, swing);
    const sway0 = (Math.sin(ph) * .45 * run + Math.sin(t * .6 + 1) * .35 * calm + shake * .3 * hatch + more('at', 1)) * live;
    // the spine: a fixed length from the hips, tilted forward in the stalk, flat when low, upright when it rears, thrown
    // back in the roar and over its blades when it impales
    let tilt = ((lerp(lerp(said(29 + 9 * run + 40 * low - 27 * rear - 9 * roar - 10 * W.hurt + 9 * W.wound + 8 * W.drink + 7 * drive + 30 * W.impale + air * (16 - 24 * down) + 10 * hatch + shake * 1.1, 'tilt', 0, 1 / E.DEG) + more('tilt', 0) / E.DEG + 42 * bend - 14 * hold * ov * (1 - tw2) + 34 * tw2, 6 + 10 * dz, sit), 72, swim) * (1 - dangle) + 9 * hang * (1 - swing) - ra / E.DEG * swing) * live + 84 * fall) * E.DEG;   // (the heave's lean follows its swing, not its weight)   // fallen: flat on the floor; sitting: its chest up
    let pitch = (said(-.35 * low + .55 * rear * lerp(.6, 1, W.cheer) + .3 * roar + .45 * W.hurt - .5 * W.drink - .25 * W.wound - .2 * Math.max(0, drive) + .15 * Math.max(0, -drive) - .4 * W.impale + air * (.3 - .55 * down), 'nod', undefined, -1) - more('nod') - .7 * dz + .25 * swim + .35 * dangle + this.lookP) * live - .55 * fall;   // the head's tilt (up is +)
    // the head turns into a turn before the body has finished it, and looks about when it stands idle
    let yaw = (said(clamp(this.turn * .05, -.5, .5) + Math.sin(t * .45 + 2) * Math.sin(t * .17) * .3 * calm, 'look') + more('look') + this.lookY) * live + .5 * W.die * fall;
    // its moves' rows, over all of that: where each has a part of it go, and what it adds (18-characters.js, one row a move)
    let aside = said(0, 'at', 1), lean = said(0, 'tilt', 1) + more('tilt', 1), roll = 0, heels = 0, quiver = 0, blow = 0, knees = [1 - .7 * fall - swim, .25 + fall + .5 * swim, .3 - .25 * fall - 1.3 * swim + .4 * dangle]; this.jaw = said(0, 'jaw') + more('jaw'); this.dark = 0;
    for (const m of U.concat(O)) {
      const over = m.M.rank > 0, o = m.P, w = over ? m.w : m.w * live, A = o.add || {}, n = (q, i) => (q === undefined ? undefined : i === undefined ? q : q[i]), put = (v, k, i, sg = 1) => { const to = n(o[k], i), by = n(A[k], i); return (to === undefined ? v : lerp(v, sg * to, w)) + (by === undefined ? 0 : sg * by * w); };
      if (over) { hipZ = put(hipZ, 'z'); hipF = put(hipF, 'at', 0); aside = put(aside, 'at', 1); tilt = put(tilt, 'tilt', 0); lean = put(lean, 'tilt', 1); tw = put(tw, 'turn'); pitch = put(pitch, 'nod', undefined, -1); yaw = put(yaw, 'look'); this.jaw = put(this.jaw, 'jaw'); blow = put(blow, 'heave'); }   // (the idle's are in the sums above, under what the body does)
      roll = put(roll, 'roll'); heels += E.angDiff(0, (o.over || 0) + (A.over || 0)) * w; quiver = put(quiver, 'shake'); this.dark = put(this.dark, 'dark');
      if (o.knees) knees = V.lerp(knees, o.knees, w); if (A.knees) knees = V.add(knees, V.mul(A.knees, w));
    }
    const pant = Math.sin(t * 6) * blow, J = { hipC: [hipF, sway0 + aside, hipZ + .5 * pant] }; this.heave = Math.max(hv, blow);
    J.shC = [J.hipC[0] + 9.4 * Math.sin(tilt) * Math.cos(lean), aside - sway0 * .4 + 9.4 * Math.sin(lean), J.hipC[2] + 9.4 * Math.cos(tilt) * Math.cos(lean) + breath * .5 + .35 * (heave + pant)];
    this.headYaw = yaw;   // (where its head is turned now: the BODY CONTRACT's headYaw)
    J.neck = V.add(J.shC, [2.2, 0, 2 + 2 * swim]);   // (afloat its head and crown held up out of the water)
    const hd = [Math.cos(pitch) * Math.cos(yaw), Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch)], up = [-Math.sin(pitch) * Math.cos(yaw), -Math.sin(pitch) * Math.sin(yaw), Math.cos(pitch)];
    J.head = V.add(J.neck, [2.6 * hd[0] + 1.2 * low, 2.6 * hd[1], 2.2 + 2.6 * hd[2] - 1.2 * low + shake * .25 - 1.8 * dz]);
    J.snout = V.add(J.head, V.add(V.mul(hd, 4.6), V.mul(up, -1.1)));
    J.crest = V.add(J.head, V.add(V.mul(hd, -2.4), V.mul(up, 6.5 + 1.5 * W.cheer)));
    this.hd = hd; this.up = up; this.hs = [-Math.sin(yaw), Math.cos(yaw), 0];
    // legs: hip, knee forward, hock back, the foot planted (reverse knees solved with two-bone IK to the hock). A stride
    // reaches forward flat-footed and pushes off the toes; in the air they trail behind, then swing under it to land
    for (const sd of [-1, 1]) {
      const k = sd < 0 ? 'L' : 'R', p = ph + (sd > 0 ? Math.PI : 0), stride = 6 * run, spread = 4.4 + 1.2 * low + .9 * rear + 1.2 * W.impale + .6 * whirl + .5 * hatch;
      let foot = [.5 + Math.sin(p) * stride - low * .8 + 3 * sit + more('foot' + k, 0), sd * (spread + .6 * sit + more('foot' + k, 1)), Math.max(0, Math.cos(p)) * 3.2 * run + more('foot' + k, 2)];   // (seated, the feet forward)
      const stood = (m, w) => { const o = m.P, f = o['foot' + k] || o.feet; if (f) foot = V.lerp(foot, [f[0], sd * f[1], f[2]], w); if (o.add) for (const a of [m.M.rank > 0 ? o.add['foot' + k] : null, o.add.feet]) if (a) foot = V.add(foot, [a[0] * w, sd * a[1] * w, a[2] * w]); if (this.z >= 0) foot[2] = Math.max(foot[2], -this.z); };   // (a row's: where it stands, or its feet off the floor, never through it)
      for (const m of U) stood(m, m.w * live);
      const hip = [J.hipC[0] - sd * 3.2 * Math.sin(tw * .3), J.hipC[1] + sd * 3.2, J.hipC[2]];
      foot = V.lerp(foot, [lerp(-5.5, 3.5, down), sd * lerp(3, 4.2, down), hipZ - lerp(10.5, 7.5, down)], air);
      foot = V.lerp(foot, [J.hipC[0] - 1.5 - sd * 1.6 * W.die, sd * (8 - (sd < 0 ? 2.5 * W.die : 0)), 0], fall);   // splayed when it falls (dead, one leg drawn in)
      const beat = Math.sin(kick + (sd > 0 ? Math.PI : 0));
      foot = V.lerp(foot, [J.hipC[0] - 14.5 + 1.8 * beat, sd * 3.8, -2.6 + 1.5 * beat], swim);   // afloat: trailing under the water, kicking in turn
      if (dangle > 0) { const g = t * 4.2 + (sd > 0 ? Math.PI : 0), dn = [-1.8 + 1.5 * Math.sin(g), sd * 3.4, -14.2 + 1.1 * Math.cos(g)], sn = rs * swing, cs = 1 - (1 - rc) * swing; foot = V.lerp(foot, [J.hipC[0] + dn[0] * cs - dn[2] * sn, dn[1], J.hipC[2] + dn[2] * cs + dn[0] * sn], dangle); if (this.z >= 0) foot[2] = Math.max(foot[2], 0); }   // hanging: the legs loose under it, treading the air
      for (const m of O) stood(m, m.w);
      let ma = lerp(lerp(said(33 + 22 * low + 12 * run * Math.sin(p) - 8 * rear - 6 * W.impale, 'heel') + more('heel') + 54 * sit, -76 + 12 * beat, swim), 12 - 30 * ra * swing, dangle); for (const m of O) { const o = m.P, A = o.add; if (o.heel !== undefined) ma = lerp(ma, o.heel, m.w); if (A && A.heel) ma += A.heel * m.w; } ma *= E.DEG;
      const hockT = V.add(foot, [-5.5 * Math.sin(ma), sd * .2, 5.5 * Math.cos(ma)]);   // the long foot bone: one length, flatter when it crouches or reaches, upright as it pushes off
      const [knee, hock] = E.ik3(hip, hockT, 6.8, 6.4, [knees[0], sd * knees[1], knees[2]]);   // (fallen, the knees splay out to the sides instead of standing over its back)
      J['hip' + k] = hip; J['knee' + k] = knee; J['hock' + k] = hock; J['foot' + k] = V.add(hock, V.sub(foot, hockT));
    }
    // arms: the wrist (where the scythe grows) goes where the poses blend it, the elbow is solved by IK so the arm keeps
    // its length, and each blade's direction blends as two angles (its pitch and how far it turns out to the side), so
    // a blade never flips through the middle when two poses point opposite ways
    for (const sd of [-1, 1]) {
      const k = sd < 0 ? 'L' : 'R', sh = V.add(J.shC, [-.5 + sd * 4.8 * Math.sin(tw), sd * 4.8 * Math.cos(tw), .4]), sw = sd > 0 ? sR : sL;
      const gait = sd * Math.sin(ph) * run;   // each arm swings against its own leg
      let wr = [3.2 + 1.6 * gait, sd * 3, -7.2 + .35 * breath - .5 * Math.abs(gait)], pi = -65 + 7 * gait + Math.sin(t * 1.3 + sd) * 2.5 * calm, ya = 17;   // at rest the blades hang forward, their tips near the floor
      const pose = (w, p, y, k2) => { if (k2 <= 0) return; wr = V.lerp(wr, [w[0], sd * w[1], w[2]], k2); pi = lerp(pi, p, k2); ya = lerp(ya, y, k2); };
      const fromSh = p => [p[0] - sh[0], sd * (p[1] - sh[1]), p[2] - sh[2]];   // (a point of the frame's own, from its feet: as pose() takes it)
      let mid = 0;   // (how far a wrist is on its way into a row's place or out of it: 1 in the middle)
      const row = (m, live) => {   // a row's: from the shoulder (arms), or where a hand holds something, from the feet (hands); a blow of its own takes them back (l, r)
        const o = m.P, w = (sd < 0 ? m.l : m.r) * live, a = o['arm' + k] || o.arms, h = o[k] || o.hands, A = o.add;
        if (a) pose(a, a[3], a[4], w * (a[5] === undefined ? 1 : a[5])); if (h) pose(fromSh([h[0], sd * h[1], h[2]]), h[3] === undefined ? pi : h[3], h[4] === undefined ? ya : h[4], w); if (a || h) mid = Math.max(mid * (1 - w), 4 * w * (1 - w));
        if (A) for (const b of [A['arm' + k] || A.arms, A[k] || A.hands]) if (b) { wr = V.add(wr, [b[0] * w, sd * b[1] * w, b[2] * w]); pi += (b[3] || 0) * w; ya += (b[4] || 0) * w; }
      };
      pose([1.2, 4.4, -6.2], -50, 34, run * .55);                        // running: carried lower and wider, clear of the legs
      pose([4, 3.2, -5.5], -37, 18, W.ready * .7);                       // ready: tips raised forward
      pose([1, 8.5, 3.5 + sd * .8], 36 + sd * 5, 50, rear);              // reared: spread wide, the tips up and forward
      pose([-.6, 6.3, 6.6 + sd * (.6 + flex * .7) + shake * .3], 64 + shake * 3 + sd * flex * 5, 100, roar);   // the roar: flung up and back like wings, the elbows bent, beating
      pose([-2.6, 6.4, -2.2 + shake * .3], 4, 152, hatch);               // hatching: swept back, clear of the sacs
      pose([6.5, -.5, -1], 41, -70, W.guard);                            // crossed in front
      pose([-3.5, 3.2, -4], 9, 171, low * (1 - hatch));                  // swept back along the body
      pose([8, 3, .5], -14, 9, air * (1 - down));                        // reaching forward as it leaps
      pose([2.5, 5.2, 8], 58, 104, air * down);                          // drawn back overhead as it comes down
      pose([7.2, 2.2, -5.2], -78, -4, Math.max(W.impale, W.stab * air * .7));    // driven down into a foe (they start down as the floor comes up)
      pose([1.5, 10.5, -1.5 + sd * 1.3], -6 + sd * 7, 87, whirl);        // held out flat for the whirl, one a little above the other
      pose([4.5, 1.5, -3.5], -51, 10, W.drink * .8);                     // hunched over the draught
      pose([2.2, 4.6, -3.2], -28, 44, W.hurt * .7);                      // a flinch: jerked up to cover
      if (sd > 0) pose([2.5, 5.5, 9.5], 60, 70 + 15 * Math.sin(t * 7), W.wave);   // a slow wave of one scythe
      // the hero's moves (24-moves.js): the idle's rows, then those no row's names can tell
      for (const m of U) row(m, live); mid = 0;
      pose([5.5, 3.6, -7.5], -70, 12, sit);                              // sitting: rested on the floor before it
      pose([5 + .8 * Math.sin(kick + (sd > 0 ? Math.PI : 0)), 4.2, 1.6], -14, 163, swim);   // afloat: folded, mantis-wise, the wrists up by the jaw, the blades back along its flanks
      // a keg: low, the wrists at its sides, the blades down along them; up, the forearms raised and the blades crossed
      // flat over the crown under it; the heave flings both forward and down (24-moves.js; the hands it is drawn at)
      if (hold > 0) {
        const fx = kh[0], uz = kh[1], kw = Math.min(kh[2] + .6, 5.4), wrist = V.lerp([fx, sd * kw, uz + kh[3] * .45], [fx + .4, sd * 2.2, uz - .3], ov);
        pose(fromSh(wrist), lerp(-62, 4, ov), lerp(12, -74, ov), hold);
      }
      if (toss > 0) {   // (the heave: swung ahead and down from where the hold has the wrists over the crown, the hold's grip let go along the swing)
        const a = lerp(1.6, -.45, te2), top = fromSh([kh[0] + .4, sd * 2.2, kh[1] - .3]), arc = [.5 + Math.cos(a) * 11, 2.6, Math.sin(a) * 11], arc0 = [.5 + Math.cos(1.6) * 11, 2.6, Math.sin(1.6) * 11];
        pose(V.add(arc, V.mul(V.sub(top, arc0), 1 - te2)), lerp(4, -34, te2), lerp(-74, 14, te2), toss);
      }
      // over the void: the wrists at the lip with the blades hooked flat over it, or up at the rope with the blades crossed
      // over it, whatever the body does under them
      if (W.reach > 0) pose(fromSh([1.5, sd * 3.2, this.gripZ - 2]), 62, 8, W.reach * live);
      if (hang > 0) pose(fromSh([3.6, sd * 4.6, this.lipZ + 1]), 3, 6, hang);
      if (swing > 0) pose(fromSh([0, sd * 1.5, this.gripZ]), 34, -62, swing);
      // the cut: the wrist travels an arc through three places (DAN_CUT, DAN_SCISSOR), so the blade reaches out at the
      // middle of the strike instead of dropping through its rest
      const a = Math.max(sd > 0 ? W.cutR : W.cutL, Math.min(1, Math.abs(sw) * 1.4)) * (1 - whirl);
      if (a > 0) {
        const q = [sw * (sw - 1) / 2, 1 - sw * sw, sw * (sw + 1) / 2], at = f => lerp(q[0] * f(DAN_CUT[0]) + q[1] * f(DAN_CUT[1]) + q[2] * f(DAN_CUT[2]), q[0] * f(DAN_SCISSOR[0]) + q[1] * f(DAN_SCISSOR[1]) + q[2] * f(DAN_SCISSOR[2]), W.both);
        pose([at(c => c[0][0]), at(c => c[0][1]), at(c => c[0][2])], at(c => c[1]), at(c => c[2]), a);
      }
      pose([3.5, 8.6, -3], -3, 78, fall);                                // fallen: the scythes splayed on the floor
      if (sd < 0) pose([6.5, 1.5, -2.5], -4, -34, fall * W.die);         // dead: one folded under it
      for (const m of O) row(m, 1);                                      // its moves' rows, last
      const near = Math.hypot(wr[0], wr[1], wr[2]); if (dangle > 0 && near < 2) wr = near > .01 ? V.mul(wr, 2 / near) : [2, 0, 0];   // (swinging up to what it holds, a wrist may pass by the shoulder itself, where no elbow fits)
      else if (mid > 0 && near < 4) wr = [wr[0] + Math.sqrt(16 - near * near) * mid, wr[1], wr[2]];   // (a row's, brought up over its head, goes round it, ahead: the elbow would leap from under the arm to over it)
      const [el, hand] = E.ik3(sh, V.add(sh, wr), 6.4, 5.6, [-.6, sd * .8, -.25]);
      let P = pi * E.DEG; const Y = ya * E.DEG, L = this.o.bladeLen, lo = -1 - this.z;
      if (hand[2] + L * Math.sin(P) < lo) P = Math.asin(clamp((lo - hand[2]) / L, -1, 1));   // a tip stops in the floor, a little way in
      const d = [Math.cos(P) * Math.cos(Y), sd * Math.cos(P) * Math.sin(Y), Math.sin(P)];
      J['sh' + k] = sh; J['elbow' + k] = el; J['hand' + k] = hand; J['dir' + k] = d;
      J['tip' + k] = V.add(hand, V.mul(d, L));
    }
    J.bladeDir = J.dirR;
    // the tail: five segments down to the floor, swaying against the hips; low it streams back, reared it props, it
    // lifts as a counterweight over an impaling blow, and it trails wide behind a turn or the whirl
    const sway = (1 + run) * live, root = V.add(J.hipC, [-3, 0, -.5]), drag = clamp(this.turn * .07 + this.spinV * .05, -1.1, 1.1) * live;
    J.tail0 = root; const lash = more('tail', 2);   // (read as 'tail' + (i - 1), in the drawing)
    let curl = 0, fx = root[0], fy = root[1]; for (const m of O) if (m.P.tail?.[3]) curl += m.P.tail[3] * m.w;
    for (let i = 1; i <= 5; i++) {
      const lat = Math.sin(t * 1.9 - i * .7 + ph * .5) * .38 * i * sway + drag * i * i * .2 - tw * i * .5 + Math.sin(t * 9 - i * .8) * i * .6 * lash + .42 * i * i * sit + Math.sin(kick * .8 - i * .9) * i * .95 * swim, drop = i * (1.9 - .9 * low - .2 * rear - 1.5 * W.impale * live - .5 * roar - .7 * air * (1 - down));   // (seated, curled round to one side; at a drop, lashing; afloat, sculling)
      const p = [root[0] - i * (3.1 + .5 * low) * (1 - .3 * sit), root[1] + lat, lerp(Math.max(1, root[2] - drop), root[2] - .3 - i * .7, swim)];
      if (dangle > 0) { const dn = [-.8 * i + .5 * Math.sin(t * 2.4 - i * .6) * i * .5, 0, -3 * i], sn = rs * swing, cs = 1 - (1 - rc) * swing, q = [root[0] + dn[0] * cs - dn[2] * sn * .8, root[1] + lat * .5, root[2] + dn[2] * cs + dn[0] * sn]; if (this.z >= 0) q[2] = Math.max(q[2], .6); for (let k = 0; k < 3; k++) p[k] = lerp(p[k], q[k], dangle); }   // (hanging: the tail straight down under it)
      for (const m of U.concat(O)) { const over = m.M.rank > 0, w = over ? m.w : m.w * live, A = m.P.add && m.P.add.tail; for (const T of [m.P.tail, A]) if (T) { if (T[0]) p[2] = Math.max(1 - this.z, p[2] + T[0] * Math.pow(i / 5, 1.3) * w); p[1] += (T[1] * i * i / 25 + (over || T !== A ? Math.sin(t * 9 - i * .8) * i * .6 * T[2] : 0)) * w; } }   // (what the idle's add of a lash is in the sway above)
      if (curl) {   // (e.g. its back to a door: turn each link from the last, a little further round each time, keeping its length and the sway)
        const a = curl * (1 + .12 * (i - 1)), c = Math.cos(a), s = Math.sin(a), q = J['tail' + (i - 1)], dx = p[0] - fx, dy = p[1] - fy;
        fx = p[0]; fy = p[1]; p[0] = q[0] + dx * c + dy * s; p[1] = q[1] + dy * c - dx * s;
      }
      J['tail' + i] = p;
    }
    if (roll || heels) {   // the whole of it turned about its hips: over ahead, then to its right about the way it faces. Where a limb would go into the floor all of it rests on that limb, its bones as long as they are; the tail and the blades' tips lie along it
      const c = J.hipC, co = Math.cos(heels), so = Math.sin(heels), cr = Math.cos(roll), sr = Math.sin(roll), turn = q => { const f = q[0] * co + q[2] * so, z = q[2] * co - q[0] * so; return [f, q[1] * cr + z * sr, z * cr - q[1] * sr]; }, low = this.state.leapIn > .56 ? -1e3 : .4 - this.z; let up = 0;   // (over a waystone's open ring there is no floor: he goes down through it, 58-way-down.js)
      for (const k in J) if (/^(dir|bladeDir)/.test(k)) J[k] = turn(J[k]); else { J[k] = V.add(c, turn(V.sub(J[k], c))); if (!/^t(ail|ip)/.test(k)) up = Math.max(up, low - J[k][2]); }
      for (const k in J) if (!/^(dir|bladeDir)/.test(k)) J[k] = [J[k][0], J[k][1], J[k][2] + up];
      for (const k in J) if (/^tail/.test(k)) J[k][2] = Math.max(J[k][2], low);
      for (const k of ['L', 'R']) { const h = J['hand' + k], q = J['tip' + k], n = Math.hypot(q[0] - h[0], q[1] - h[1]); if (q[2] < low && n > .01) { const L = this.o.bladeLen, d = Math.sqrt(Math.max(0, L * L - (low - h[2]) ** 2)) / n; J['tip' + k] = [h[0] + (q[0] - h[0]) * d, h[1] + (q[1] - h[1]) * d, low]; J['dir' + k] = V.mul(V.sub(J['tip' + k], h), 1 / L); } }
      J.bladeDir = J.dirR;
      this.hd = turn(this.hd); this.up = turn(this.up); this.hs = turn(this.hs);
    }
    if (quiver > 0) { let i = 0; for (const k in J) if (!/^(dir|bladeDir|foot)/.test(k)) J[k] = [J[k][0], J[k][1] + quiver * Math.sin(t * 74 + i++ * .4), J[k][2]]; }
    const floor = (roll || heels) && this.z > 0 ? -this.z : 0; if (fall > 0) for (const k in J) if (!/^dir|^bladeDir/.test(k) && J[k][2] < floor) J[k] = [J[k][0], J[k][1], floor];   // nothing sinks into the floor (turning over in the air, that is as far down as it is high)
    this.bones = DAN_BONES;
    this.J = J;
  }
  draw(g, ox, oy, sourceView) {
    const view = E.charView ? E.charView(sourceView) : sourceView, J = this.J, k = this.o.size * (view.scale || 1);   // (a zoomed view's scale carries the zoom)
    this.lastView = view;   // (rigScreen and held items project with it)
    const V = E.V3, S = p => { const w = this.worldOffset(p), s = view.p(w[0], w[1], w[2]); return [ox + s[0], oy + s[1], view.depth(w[0], w[1], w[2])]; };
    const C = DAN_COL, ch = E.tones(C.chitin), un = E.tones(C.under), pl = E.tones(C.plate), bn = E.tones(C.bone), hn = E.tones(C.horn), vn = E.tones(C.vein), LN = C.line, parts = [];
    const add = (d, f, u) => parts.push({ d, f, u });   // (u: under the water it swims in, its middle at least)
    const wet = this.W.swim > .5, sunk = (a, b) => wet && a[2] + b[2] < -.8;
    const W1 = Math.max(1, Math.round(k * .8)), O = Math.max(1, Math.round(k * .5));   // a line's width, and the contour's: 1 px at game scale
    const dim = T => ({ base: T.sh, lt: T.base, sh: T.deep, deep: T.deep, hi: T.lt });   // a tone down: the far side, and what sits under something
    // a limb: a tapered quad between two points with round ends. A contour in its own deepest tone goes down first, a
    // pixel wider, so the part stands off whatever it crosses; then its color, a shaded underside and a lit line along
    // the top (the light falls from above, a little to the left)
    const cap = (a, b, ra, rb, T, o = {}) => {
      const A = S(a), B = S(b), dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, r0 = ra * k, r1 = rb * k, d = o.d === undefined ? (A[2] + B[2]) / 2 + (o.bias || 0) : o.d;
      const quad = (f0, f1, e = 0) => [[A[0] + nx * (r0 * f0 + e), A[1] + ny * (r0 * f0 + e)], [B[0] + nx * (r1 * f0 + e), B[1] + ny * (r1 * f0 + e)], [B[0] + nx * (r1 * f1 - e), B[1] + ny * (r1 * f1 - e)], [A[0] + nx * (r0 * f1 - e), A[1] + ny * (r0 * f1 - e)]];
      if (o.line !== false) add(o.under === undefined ? d - .02 : o.under, () => { const c = o.line || T.deep; px.poly(g, quad(1, -1, O), c); px.disc(g, A[0], A[1], r0 + O, c); px.disc(g, B[0], B[1], r1 + O, c); }, o.u || sunk(a, b));
      add(d, () => {
        px.poly(g, quad(1, -1), T.base); px.disc(g, A[0], A[1], r0, T.base); px.disc(g, B[0], B[1], r1, T.base);
        const lu = nx * -.4 - ny > 0 ? 1 : -1;   // the side the light falls on
        if (o.shade !== false) { if (Math.min(r0, r1) >= 2.2) px.poly(g, quad(-lu * .15, -lu), T.sh); else px.line(g, A[0] - nx * r0 * .75 * lu, A[1] - ny * r0 * .75 * lu, B[0] - nx * r1 * .75 * lu, B[1] - ny * r1 * .75 * lu, T.sh); }
        if (o.lit !== false && l > 2) px.line(g, A[0] + nx * r0 * .6 * lu, A[1] + ny * r0 * .6 * lu, B[0] + nx * r1 * .6 * lu, B[1] + ny * r1 * .6 * lu, T.lt);
      }, o.u || sunk(a, b));
    };
    // a spike: a triangle from two base points to a tip, contoured, a lit edge
    const spike = (a, b, tip, T, d) => {
      const A = S(a), B = S(b), P = S(tip), cx = (A[0] + B[0] + P[0]) / 3, cy = (A[1] + B[1] + P[1]) / 3, out = q => { const x = q[0] - cx, y = q[1] - cy, m = Math.hypot(x, y) || 1; return [q[0] + x / m * O, q[1] + y / m * O]; };
      add((d === undefined ? Math.max(A[2], B[2]) : d), () => { px.poly(g, [out(A), out(P), out(B)], T.deep); px.poly(g, [[A[0], A[1]], [P[0], P[1]], [B[0], B[1]]], T.base); px.line(g, (A[0] + P[0]) / 2, (A[1] + P[1]) / 2, P[0], P[1], T.hi); });
    };
    // far-side limbs a tone darker: which side of the body is nearer the camera
    const nearR = S(J.shR)[2] > S(J.shL)[2], near = sd => (sd > 0) === nearR, tone = (sd, T = ch) => near(sd) ? T : dim(T);
    // the tail, thick to thin, a bone spike on each segment
    for (let i = 1; i <= 5; i++) {
      const a = J['tail' + (i - 1)], b = J['tail' + i], r0 = 2.7 - i * .42, r1 = 2.7 - (i + 1) * .42;
      cap(a, b, Math.max(.6, r0), Math.max(.45, r1), i < 3 ? ch : dim(ch));
      if (i < 5) { const m = V.lerp(a, b, .5); spike(V.add(m, [.9, 0, r0 * .5]), V.add(m, [-.9, 0, r0 * .5]), V.add(m, [-1.6, 0, 3 - i * .3]), hn, S(m)[2] + .03); }
    }
    // legs: the thigh under its plate, the shin, the long foot bone and three talons
    for (const sd of [-1, 1]) {
      const K = sd < 0 ? 'L' : 'R', T = tone(sd), U = dim(T), hip = J['hip' + K], kn = J['knee' + K], hk = J['hock' + K], ft = J['foot' + K];
      cap(hip, kn, 2.3, 1.6, T, { u: wet }); cap(kn, hk, 1.5, 1.05, U, { u: wet }); cap(hk, ft, 1, .8, U, { u: wet });   // (afloat, the legs under the water)
      cap(V.lerp(hip, kn, .1), V.lerp(hip, kn, .62), 1.5, 1.05, tone(sd, pl), { line: false, bias: .02, u: wet });   // the thigh's plate
      const F = S(ft), H = S(hk);
      add(F[2] + .02, () => {
        for (const [df, dr] of [[3, -1.5], [3.7, 0], [3, 1.5]]) { const tq = S(V.add(ft, [df, sd * dr * .9, -.4])); px.line(g, F[0], F[1], tq[0], tq[1], LN, W1 + 2 * O); }
        for (const [df, dr] of [[3, -1.5], [3.7, 0], [3, 1.5]]) { const tq = S(V.add(ft, [df, sd * dr * .9, -.4])); px.line(g, F[0], F[1], tq[0], tq[1], bn.base, W1); px.dot(g, tq[0], tq[1], bn.hi); }
        const sp = S(V.add(hk, [-1.8, 0, -.4])); px.line(g, H[0], H[1], sp[0], sp[1], bn.sh, W1);   // the spur behind the hock
      }, wet);
    }
    // the abdomen and the egg sacs on each hip (the ripe ones swell and glow)
    const hipC = J.hipC, shC = J.shC;
    cap(V.add(hipC, [-1.8, 0, -.5]), V.add(hipC, [.9, 0, .5]), 3.2, 3.5, un);
    const ripe = this.ripe;
    for (let i = 0; i < DAN_SACS; i++) {
      const sd = i % 2 ? 1 : -1, j = i >> 1, c = V.add(hipC, [-1.2 + j * 1.5, sd * (4.4 + (j === 1 ? .9 : 0)), -1.6 + (j === 1 ? 1.4 : 0) - j * .3]);
      const P = S(c), full = clamp(ripe - i, 0, 1), r = (1.25 + .55 * full) * k * (1 + .14 * Math.sin(this.t * 6 + i) * this.heave), pulse = full > 0 ? .5 + .5 * Math.sin(this.t * 3 + i) : 0;
      add(P[2] + .03, () => {
        if (full > .5) px.disc(g, P[0], P[1], r + O, LN);
        px.disc(g, P[0], P[1], r, full > .5 ? E.mix(C.sac, C.ripe, full) : C.sac);
        if (full > .5) px.disc(g, P[0] - r * .3, P[1] - r * .35, r * .45, C.glow); else px.dot(g, P[0] - r * .4, P[1] - r * .45, vn.lt);
        if (full > .5) px.blend(g, .25 + .2 * pulse, 'add', () => px.disc(g, P[0], P[1], r * 1.4, C.ripe));
      });
    }
    // the torso: the thorax from the hips to the chest, a darker belly in front, and three plates of carapace down its
    // back, each lapping the next (their contours are the seams), a bone spine swept back from every one
    const u = V.norm(V.sub(shC, hipC)), bk = [-u[2], 0, u[0]], along = (f, b = 0, s = 0) => V.add(V.lerp(hipC, shC, f), [bk[0] * b, s, bk[2] * b]);
    cap(along(.18), along(1), 3, 3.5, ch);
    cap(along(.25, -1.7), along(.9, -1.9), 2, 2.3, un, { line: false, lit: false });                    // the belly
    { const a = S(along(.3, -3.4)), b = S(along(.85, -3.9)); add(Math.min(a[2], b[2]) + .2, () => px.line(g, a[0], a[1], b[0], b[1], vn.base)); }   // the vein up the belly
    for (let i = 0; i < 3; i++) {
      const f0 = .1 + i * .3, f1 = f0 + .34, r = 2.5 + i * .3;
      cap(along(f0, 1.5), along(f1, 1.7), r, r + .2, pl, { bias: i * .01 });
      { const b = along(f0 + .2, 1.2 + r), len = 2.6 + i * .7; spike(V.add(b, V.mul(u, 1.3)), V.add(b, V.mul(u, -1.1)), V.add(b, V.add(V.mul(bk, len), V.mul(u, -1.6))), hn, S(b)[2] - .05); }   // its dorsal spine
    }
    for (const sd of [-1, 1]) { const sh = J[sd < 0 ? 'shL' : 'shR']; cap(V.add(sh, [-.3, 0, .9]), V.add(sh, [.5, sd * .9, -.2]), 1.7, 1.3, tone(sd, pl), { line: false, shade: false, bias: .03 }); }   // the shoulders' plates
    // the arms and the scythes: bone crescents bowing out from the body, a bright cutting edge
    for (const sd of [-1, 1]) {
      const K = sd < 0 ? 'L' : 'R', T = tone(sd), sh = J['sh' + K], el = J['elbow' + K], wr = J['hand' + K], tp = J['tip' + K];
      cap(sh, el, 1.75, 1.35, T); cap(el, wr, 1.35, 1.55, T);
      cap(V.lerp(el, wr, .3), V.lerp(el, wr, .9), 1, 1.15, tone(sd, pl), { line: false, bias: .02 });   // the forearm's plate
      if (this.state.ironBeat && sd > 0) continue;   // (folded inside the wrist while it has the haft of the hammer)
      if (this.state.silkLine && (sd < 0 || this.state.silkLine.length > 5)) continue;   // (on the Silk Hook its own scythe flies at the end of the line)
      const Wp = S(wr), Tp = S(tp), mid = S(V.lerp(wr, tp, .5)), body = S(shC);
      add(Math.max(Wp[2], Tp[2]) + .03, () => {
        const dx = Tp[0] - Wp[0], dy = Tp[1] - Wp[1], l = Math.hypot(dx, dy) || 1; let nx = -dy / l, ny = dx / l;
        if ((mid[0] - body[0]) * nx + (mid[1] - body[1]) * ny < 0) { nx = -nx; ny = -ny; }   // bow outward, away from the body
        const bow = l * .2, out = [], inn = [], oo = [], oi = [];
        for (let i = 0; i <= 8; i++) {
          const f = i / 8, cx = Wp[0] + dx * f + nx * bow * 4 * f * (1 - f), cy = Wp[1] + dy * f + ny * bow * 4 * f * (1 - f), w = (1.7 * k) * (1 - f) + .3;
          out.push([cx + nx * w, cy + ny * w]); inn.push([cx - nx * w * .35, cy - ny * w * .35]);
          oo.push([cx + nx * (w + O), cy + ny * (w + O)]); oi.push([cx - nx * (w * .35 + O), cy - ny * (w * .35 + O)]);
        }
        px.poly(g, oo.concat(oi.slice().reverse()), LN); px.line(g, oo[8][0], oo[8][1], Tp[0] + dx / l * O, Tp[1] + dy / l * O, LN);
        px.poly(g, out.concat(inn.slice().reverse()), bn.base);
        for (let i = 1; i < out.length; i++) px.line(g, out[i - 1][0], out[i - 1][1], out[i][0], out[i][1], bn.sh);
        for (let i = 1; i < inn.length; i++) px.line(g, inn[i - 1][0], inn[i - 1][1], inn[i][0], inn[i][1], bn.hi);
        px.disc(g, Wp[0], Wp[1], 1.3 * k, T.base); px.dot(g, Wp[0] - 1, Wp[1] - 1, T.lt);   // the knuckle the blade grows from
      });
    }
    // the head: a long skull under a pale brow plate, a jaw that drops when it roars, a crown of bone horns, violet eyes
    // on whichever sides the camera sees, tendrils under the jaw
    const Hh = S(J.head), hd = this.hd, up = this.up, hs = this.hs, roar = this.W.cheer, open = .15 + .85 * Math.max(roar, this.W.rear * .5, this.W.hurt * .6, this.jaw);   // (panting, its maw hangs open)
    const at = (f, v, s = 0) => V.add(J.head, [hd[0] * f + up[0] * v + hs[0] * s, hd[1] * f + up[1] * v + hs[1] * s, hd[2] * f + up[2] * v]);
    const dH = Hh[2];
    { const a = S(at(.6, -.6)), b = S(at(4.4, -1)), c = S(at(3.6, -1.6 - open * 1.9)); add(dH - .06, () => px.poly(g, [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]], C.maw)); }   // the maw, behind the jaw
    cap(at(-.4, -1.3), at(3.5, -1.6 - open * 1.9), 1.05, .65, dim(ch), { under: dH - .08, d: dH - .04, shade: false });   // the jaw
    cap(at(-1.5, .2), at(4.1, -.7), 2.35, 1.25, ch, { under: dH - .07, d: dH });                                              // the skull
    cap(at(-2, 1.2), at(2.6, .75), 1.55, .85, pl, { line: false, shade: false, d: dH + .02 });                                     // the brow plate
    for (const sd of [-1.5, 0, 1.5]) {   // the crown: three horns sweeping up and back, the middle one tallest
      const top = sd ? at(-3.6, 5 + roar, sd * 1.5) : J.crest;
      spike(at(.3, 1.5, sd * .75), at(-1.7, 1.3, sd * .75), top, sd ? hn : bn, dH + (sd ? .03 : .04) + (S(at(-1, 2, sd))[2] - dH) * .5);
    }
    add(dH + .08, () => {
      for (const sd of [-1, 1]) {   // the eyes: lit, with a glow of their own
        const e = S(at(2, .45, sd * 1.45)); if (e[2] < dH - .25) continue;
        const r = Math.max(1, Math.round(k * .6));
        px.rect(g, e[0] - (r >> 1) - 1, e[1] - (r >> 1), r + 2 + (k > 1.5 ? 1 : 0), r, C.vein);
        if (!(this.W.doze > .6 || this.dark > .6)) px.rect(g, e[0] - (r >> 1), e[1] - (r >> 1), r + (k > 1.5 ? 1 : 0), r, C.eye);   // (dozing, its eyes dim)
      }
      const wig = this.t * 6, fan = .5 + .6 * roar + .5 * this.W.rear;   // the tendrils of the maw (they fan out when it roars)
      for (let i = -1; i <= 1; i++) { const a = S(at(3, -1.7 - open, i * .6)), b = S(at(3.4 + Math.sin(wig + i) * .4, -3.7 - open - fan * 1.4, i * (.9 + fan))); px.line(g, a[0], a[1], b[0], b[1], this.W.drink > .3 ? C.blood : C.tendril); }
    });
    parts.sort((a, b) => a.d - b.d);
    // afloat, what is under the water shows faintly through it, beneath all that is above (as the Humanoid's: engine
    // section 17i)
    if (wet) px.blend(g, .3, 'normal', () => { for (const p of parts) if (p.u) p.f(); });
    for (const p of parts) if (!p.u) p.f();
  }
  /** the scythes' trails: whichever blade is sweeping leaves a crescent of light, bent round the body between one step
   *  and the next (a fast turn drew straight chords) */
  drawSmear(r, colors) {
    const s = this.state, st = s.attack, active = st && st.phase === 'active';
    if (!active && !(s.dan === 'pounce' || s.dan === 'impale')) { this.trail.length = 0; return; }
    const spec = st && st.spec, both = !spec || spec.hand === 'both' || spec.danBoth || spec.spin, sides = both ? ['L', 'R'] : [spec.hand === 'L' ? 'L' : 'R'];
    if (viewOnce(r, this)) { this.trail.unshift({ x: this.x, y: this.y, tips: sides.map(sd => this.tip(sd)) }); this.trail.length = Math.min(6, this.trail.length); }   // (a point a frame, not one a split's view)
    const cols = Array.isArray(colors) ? colors : ['#ffffff', '#f0e4ff', '#c890ff', '#7a3aa8'];
    for (let i = 1; i < this.trail.length; i++) for (let j = 0; j < sides.length; j++) {
      const A = this.trail[i - 1], B = this.trail[i], a = A.tips[j], b = B.tips[j]; if (!a || !b || Math.hypot(a[0] - b[0], a[1] - b[1]) > 60) continue;
      // each end as an angle and a reach about where the body stood then; the points between are turned, not cut across
      const a0 = Math.atan2(a[1] - A.y, a[0] - A.x), a1 = a0 + E.angDiff(a0, Math.atan2(b[1] - B.y, b[0] - B.x)), r0 = Math.hypot(a[0] - A.x, a[1] - A.y), r1 = Math.hypot(b[0] - B.x, b[1] - B.y), n = Math.max(1, Math.min(6, Math.ceil(Math.abs(a1 - a0) / .22)));
      const at = f => { const an = lerp(a0, a1, f), rr = lerp(r0, r1, f); return [lerp(A.x, B.x, f) + Math.cos(an) * rr, lerp(A.y, B.y, f) + Math.sin(an) * rr, lerp(a[2], b[2], f)]; };
      for (let m = 0; m < n; m++) { const p = at(m / n), q = at((m + 1) / n); r.queue(p[0], p[1], p[2], g => px.line(g, ...r.w(...p), ...r.w(...q), cols[Math.min(cols.length - 1, i - 1)], i < 3 ? 2 : 1), { emissive: true }); }
    }
  }
  drawPortrait(g, x, y, size = 40) { this.draw(g, x + size / 2, y + size * 1.25, new E.View('portrait', 'Dan' /* not words */, 0, 15, size / 34)); }
}

/* =============================================================================
 * THE BROOD: six egg sacs on its hips. Every kill Dan makes ripens one (h.brood, 0..6); Hatch spends them as
 * broodlings, Brood Burst as a void blast. Kills by its broodlings do not ripen more (the brood feeds on its hunt).
 * ============================================================================= */
const DAN_isMe = h => !!(h && isHero(h) && h.character === 'dan');
function DAN_ripen(h, n = 1) {
  const was = h.brood || 0; h.brood = Math.min(DAN_SACS, was + n); if (h.brood === was) return;
  sfx('bloop', { pitch: 1.3 + h.brood * .08, vol: .4 }); P.glints(h.x, h.y, 10, 4, DAN_COL.glow, 8);
  if (h.brood === DAN_SACS) { P.text(h.x, h.y, 40, CAPS(TX('dan.brood_ripe')), DAN_COL.glow); sfx('chime', { pitch: .8, vol: .3 }); }
}
BUS.on('kill', e => { const h = heroOf(e.src); if (DAN_isMe(h) && e.src === h && !(e.hit && e.hit.brood)) DAN_ripen(h); });
BUS.on('heroDie', ({ h }) => { if (h && h.character === 'dan') h.brood = 0; });
// the brood on the HUD: six eggs over the skill bar's right end, lit as they ripen
BUS.on('draw', ({ r }) => {
  for (const h of HUD_heroes(r)) DAN_broodHud(h, r);
});
function DAN_broodHud(h, r) {
  if (!DAN_isMe(h) || UI.hideHud || ED.mode === 'gallery') return;
  HUD_pass(r, h, (g, f) => {
    const half = HUD_tight(r), x = f.W - (half ? 40 : 92), y = f.H - (half ? 54 : 45) - UI_up(UI_tf());   // (half a screen: over the ember orb, where the points' line doesn't reach; higher by its word's taller row)
    for (let i = 0; i < DAN_SACS; i++) { const lit = i < h.brood, cx = x + i * 7; px.ell(g, cx, y, 2.5, 3.2, lit ? DAN_COL.ripe : '#3a2c46'); px.dot(g, cx - 1, y - 1, lit ? DAN_COL.glow : '#5a4a66'); }
    const bf = UI_tf({ align: 'center' }); UI_say(g, CAPS(TX('dan.hud.brood')), x + 17, y + (bf.font ? 6 : 5), DAN_COL.glow, bf);   // (the normal font on a TV)
  });
}

/* ---------- the broodlings: hatched from the sacs, they skitter to the nearest foe and bite, then burst ---------- */
const DAN_BROOD = { speed: 118, life: 7, bite: .55, reach: 8 };
function DAN_broodling(h, ctx, x, y, a) {
  const vol = ctx.rune === 'volatile', b = { kind: 'broodling', team: 'hero', alive: true, targetable: false, x, y, z: 0, vx: Math.cos(a) * 140, vy: Math.sin(a) * 140, r: 2.5,
    facing: a, t: 0, life: DAN_BROOD.life + Math.random(), cool: .3 + Math.random() * .3, tgt: null, owner: h, ctx, ph: Math.random() * 6,
    update(dt) { return DAN_broodStep(this, dt); }, draw(r) { DAN_broodDraw(this, r); } };
  b.vol = vol; ED.allies.push(b); return b;
}
function DAN_broodStep(b, dt) {
  const h = b.owner; b.t += dt; b.cool -= dt; b.ph += dt * 18;
  if (!h || !h.alive || !isHero(h)) b.life = Math.min(b.life, b.t);   // it dies with the one that hatched it (or once he is no hero of the world)
  if (b.t >= b.life) { DAN_broodPop(b); return false; }
  if (!b.tgt || !b.tgt.alive || (b.t * 3 | 0) !== b.tt) { b.tt = b.t * 3 | 0; b.tgt = nearestEnemy('hero', b.x, b.y, 150); }
  let want = [0, 0];
  if (b.tgt) {
    const dx = b.tgt.x - b.x, dy = b.tgt.y - b.y, d = Math.hypot(dx, dy) || 1, stand = (b.tgt.r || 4) + b.r + 1;
    b.facing = E.approachAng(b.facing, Math.atan2(dy, dx), dt * 16);
    if (d > stand) want = [dx / d * DAN_BROOD.speed, dy / d * DAN_BROOD.speed];
    else if (b.cool <= 0) {   // a bite: a lunge onto the foe and a void sting
      b.cool = DAN_BROOD.bite; b.vx += Math.cos(b.facing) * 60; b.vy += Math.sin(b.facing) * 60; b.z = 2.5;
      dealDamage(b.tgt, b.ctx.hit(.45, { el: 'void', tags: ['summon', 'melee'], kb: 30, extra: { ang: b.facing, brood: true } }));
      P.sparks(b.tgt.x, b.tgt.y, 8, 4, b.facing, { color: DAN_COL.ripe, hot: DAN_COL.glow }); sfx('hit', { vol: .2, pitch: 1.7 });
    }
  } else if (h) { const dx = h.x - b.x, dy = h.y - b.y, d = Math.hypot(dx, dy); if (d > 22) want = [dx / d * DAN_BROOD.speed * .8, dy / d * DAN_BROOD.speed * .8]; }
  b.vx = approach(b.vx, want[0], 700 * dt); b.vy = approach(b.vy, want[1], 700 * dt);
  b.x += b.vx * dt; b.y += b.vy * dt; collideUnit(b); b.z = Math.max(0, b.z - dt * 20);
  return true;
}
function DAN_broodPop(b) {
  const big = b.vol, ctx = b.ctx;
  FX.nova({ team: 'hero', src: b.owner, x: b.x, y: b.y, r0: 2, r1: big ? 30 : 16, dur: .22, el: 'void', color: DAN_COL.ripe, tags: ['summon', 'aoe'], hit: ctx.hit(big ? 1.1 : .5, { el: 'void', kb: 60, extra: { brood: true } }) });
  P.bits(b.x, b.y, 4, 6, [DAN_COL.sac, DAN_COL.ripe, DAN_COL.glow]); sfx('bloop', { pitch: .8, vol: .3 });
}
function DAN_broodDraw(b, r) {
  const fade = Math.min(1, b.t * 5, (b.life - b.t) * 3);
  r.shadow(b.x, b.y, 2.6, .45);
  r.actor(b.x, b.y, b.z, (g, ox, oy) => {
    const v = r.view, k = v.scale || 1, P = (f, rr, z) => { const c = Math.cos(b.facing), s = Math.sin(b.facing), p = v.p(f * c - rr * s, f * s + rr * c, z); return [ox + p[0], oy + p[1]]; };
    for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) {   // six legs, twitching in the gait
      const f0 = 1 - i * 1.2, wig = Math.sin(b.ph + i * 2 + (sd > 0 ? 3 : 0)) * .8, a = P(f0, sd * 1.2, 1.4), e = P(f0 + .8 + wig, sd * 3.2, 0);
      px.line(g, a[0], a[1], e[0], e[1], '#2a2430');
    }
    const c = P(0, 0, 1.8), hd = P(2.2, 0, 1.6);
    px.ell(g, c[0], c[1], 2.6 * k, 1.8 * k, DAN_COL.sac); px.disc(g, c[0] - .5, c[1] - .6, 1.1 * k, DAN_COL.ripe); px.dot(g, c[0] - .8, c[1] - 1, DAN_COL.glow);
    px.disc(g, hd[0], hd[1], 1.1 * k, '#3a2c46');
    for (const sd of [-1, 1]) { const m = P(3.6, sd * .9, 1.4); px.line(g, hd[0], hd[1], m[0], m[1], DAN_COL.bone); }   // mandibles
  }, { alpha: fade });
}

/* ---------- its skills: the scythes, the pounce, the whirl, and the brood's two ways out ---------- */
const DAN_MOVE = (base, over) => Object.assign({ name: base, hitAt: .35, wind: .07, active: .1, recover: .2 }, E.MOVES[base] || E.MOVES.slash, over);
const DAN_REAP = [DAN_MOVE('slash', { name: 'dan_cut', hand: 'R', wind: .08, recover: .22 }), DAN_MOVE('backslash', { name: 'dan_cut2', hand: 'L', wind: .07, recover: .22 }),
  DAN_MOVE('overhead', { name: 'dan_scissor', hand: 'both', danBoth: true, wind: .13, active: .12, recover: .32 })];
const DAN_HIT = { dan_cut: { range: 32, half: 1.3, dmg: 1, kb: 80 }, dan_cut2: { range: 32, half: 1.3, dmg: 1, kb: 80 }, dan_scissor: { range: 36, half: 1.7, dmg: 1.7, kb: 220, big: true },
  dan_drive: { range: 50, half: .36, dmg: 1.7, kb: 180, big: true, push: 190 }, dan_tail: { range: 34, half: Math.PI, dmg: 1.7, kb: 230, big: true, push: 0 } };
// the last of the three with the stick held (24b-step-and-blade.js): toward the foe both scythes driven through the line, away from it its tail once round as it springs back; their words are 24c-step-bodies.js'
const DAN_WAYS = { on: DAN_MOVE('thrust', { name: 'dan_drive', hand: 'both', danBoth: true, wind: .11, active: .11, recover: .3, hitAt: .3 }), off: DAN_MOVE('spin', { name: 'dan_tail', hand: 'both', danBoth: true, wind: .09, active: .24, recover: .28, hitAt: .1, stays: true }) };
const DAN_WHIRL = { name: 'dan_whirl', hand: 'both', spin: 2, wind: .12, active: .6, recover: .25 };
/** a cut landing: bone sparks and a violet sting, heavier for the big ones */
function DAN_cutFx(h, u, big) {
  const a = angTo(h, u), x = lerp(h.x, u.x, .7), y = lerp(h.y, u.y, .7);
  game.freeze(big ? .06 : .035); shake(big ? 3.5 : 2); P.sparks(x, y, 12, big ? 12 : 7, a, { color: DAN_COL.bone, hot: '#ffffff' }); P.impact(x, y, 13, big ? 9 : 6, DAN_COL.glow);
  sfx(big ? 'crack' : 'slash2', { vol: .55 }); sfx('hit', { vol: .45 });
}
/** icons: a scythe crescent, eggs, claws (16 x 16 at scale s) */
const DAN_ICON = {
  scythe(g, x, y, s, flip) { for (let i = 0; i <= 10; i++) { const u = i / 10, a = (flip ? 1 : -1) * (.6 + u * 1.9), rr = 6.5 * s; px.rect(g, x + 8 * s + Math.cos(a) * rr * (flip ? -1 : 1), y + 9 * s + Math.sin(a) * rr * .9, Math.max(1, s * (1.6 - u)), Math.max(1, s * (1.6 - u)), i > 7 ? '#ffffff' : DAN_COL.bone); } },
  eggs(g, x, y, s, n = 3) { for (let i = 0; i < n; i++) { const cx = x + (4 + i * 4) * s, cy = y + (10 - (i % 2) * 3) * s; px.ell(g, cx, cy, 2 * s, 2.6 * s, DAN_COL.ripe); px.dot(g, cx - s * .6, cy - s, DAN_COL.glow); } }
};

def('skills', 'dan_reap', {
  name: TX('skill.dan_reap.name'), kind: 'basic', tags: ['melee', 'attack'], el: 'phys', cost: 0, gen: 6, unlock: 1, color: '#4a3a5a', character: 'dan', third: true,
  runes: [{ id: 'rend', name: TX('skill.dan_reap.rune.rend.name'), desc: TX('skill.dan_reap.rune.rend.desc') }, { id: 'gorge', name: TX('skill.dan_reap.rune.gorge.name'), desc: TX('skill.dan_reap.rune.gorge.desc') }],
  desc: (rank, rune) => TX('skill.dan_reap.desc') +
    (rune === 'rend' ? ' ' + TX('skill.dan_reap.rune.rend.desc_short') : rune === 'gorge' ? ' ' + TX('skill.dan_reap.rune.gorge.desc_short') : ''),
  icon: (g, x, y, s) => { DAN_ICON.scythe(g, x, y, s, false); DAN_ICON.scythe(g, x - 2 * s, y - s, s, true); },
  combo: null,
  cast(h, ctx) {
    const self = this, own = STB_basic(h, ctx); if (own) return own; h.facing = h.aim;   // (at one who lies open to it, or out of a sprint: a blow of its own, 24b-step-and-blade.js)
    const combo = comboResume(self, ctx.rune || '', () => new E.Combo(DAN_REAP.map(m => new E.Attack(m)), { window: .32 }), h), third = STB_third(h, combo, DAN_WAYS);
    combo.press();
    const act = swingAction(h, combo, { name: 'dan_reap', range: spec => (DAN_HIT[spec.name] || DAN_HIT.dan_cut).range * (spec.name === 'dan_scissor' ? ctx.area : 1), half: spec => (DAN_HIT[spec.name] || DAN_HIT.dan_cut).half, push: 60,
      hit: (u, spec) => { const b = DAN_HIT[(spec || combo.current.spec).name] || DAN_HIT.dan_cut; return ctx.hit(b.dmg, { kb: b.kb, extra: { ang: angTo(h, u), heavy: b.big, status: ctx.rune === 'rend' ? 'bleed' : undefined, statusChance: ctx.rune === 'rend' ? 1 : undefined } }); },
      tick(a, dt) { const st = a.rig.attack, n = st && st.spec.name; a.rig.thirdOn = n === 'dan_drive' ? STB_u(st, .28, .58) : undefined; a.rig.thirdOff = n === 'dan_tail' ? STB_u(st, .28, .72) : undefined; STB_hop(h, a, dt); if (n === 'dan_drive') STB_skids(h, a); },
      onHit: u => { const big = combo.current && !!DAN_HIT[combo.current.spec.name].big; DAN_cutFx(h, u, big); if (big && ctx.rune === 'gorge') h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .02); },
      onStrike(a) { const n = combo.current.spec.name, p = DAN_HIT[n].push; a.set.clear(); if (n === 'dan_scissor') { h.vx += Math.cos(h.facing) * 70; h.vy += Math.sin(h.facing) * 70; } else if (p !== undefined) { h.vx += Math.cos(h.facing) * (p - 60); h.vy += Math.sin(h.facing) * (p - 60); if (p) SKM_streak(h.x, h.y, 11, h.facing, 5, DAN_COL.glow); else P.ring(h.x, h.y, 5, 32, DAN_COL.bone, .28); } } });
    act.combo = combo; act.end = () => comboLeft(self, h); if (third) STB_faces(h, act);
    return act;
  },
  again: (h, act, ctx) => STB_again(h, act, DAN_WAYS, ctx.held)
});

def('skills', 'dan_pounce', {
  name: TX('skill.dan_pounce.name'), kind: 'mobility', tags: ['melee', 'attack', 'movement'], el: 'phys', cost: 10, cd: 4, unlock: 1, color: '#3a2a4a', character: 'dan',
  runes: [{ id: 'rake', name: TX('skill.dan_pounce.rune.rake.name'), desc: TX('skill.dan_pounce.rune.rake.desc') }, { id: 'stalk', name: TX('skill.dan_pounce.rune.stalk.name'), desc: TX('skill.dan_pounce.rune.stalk.desc') }],
  desc: (rank, rune) => TX('skill.dan_pounce.desc') +
    (rune === 'rake' ? ' ' + TX('skill.dan_pounce.rune.rake.desc_short') : rune === 'stalk' ? ' ' + TX('skill.dan_pounce.rune.stalk.desc_short') : ''),
  icon: (g, x, y, s) => { for (let i = 0; i <= 8; i++) { const u = i / 8; px.rect(g, x + (2 + u * 10) * s, y + (13 - Math.sin(u * Math.PI) * 9) * s, Math.max(1, s), Math.max(1, s), i > 5 ? '#ffffff' : '#a898b8'); } DAN_ICON.scythe(g, x + 3 * s, y + 2 * s, s * .8, false); },
  cast(h, ctx) {
    const stalk = ctx.rune === 'stalk', maxD = (100 + ctx.rank * 3) * (stalk ? 1.33 : 1), a = Math.atan2(ctx.ty - h.y, ctx.tx - h.x);
    if (stalk) h.cds.dan_pounce = Math.max(0, (h.cds.dan_pounce || 0) - 1.5);
    let d = clamp(Math.hypot(ctx.tx - h.x, ctx.ty - h.y), 0, maxD);
    while (d > 0 && !SKM_open(h.x + Math.cos(a) * d, h.y + Math.sin(a) * d)) d -= 4;   // land on open floor
    const F = .3 + d / 500, H = 14 + d * .12, COIL = .12, LAND = .38, set = new Set();
    let phase = 'coil', pt = 0, sx = 0, sy = 0, lx = 0, ly = 0;
    h.facing = a;
    const land = () => {
      const R = (ctx.rune === 'rake' ? 30 : 18) * ctx.area, under = nearestEnemy('hero', h.x + Math.cos(a) * 9, h.y + Math.sin(a) * 9, 13);   // (under: the one it comes down on goes to the floor beneath it, whatever its weight up to a knight's: fells, pins, 30-foe-falls.js)
      hitCone('hero', h.x, h.y, a, 26, 1.1, u => ctx.hit(2.2, { kb: 120, extra: { ang: angTo(h, u), stun: .55, fells: u === under ? 1.6 : undefined, pins: u === under } }), set);
      hitCircle('hero', h.x, h.y, R, u => ctx.hit(ctx.rune === 'rake' ? 1.1 : .7, { kb: 140, extra: { ang: angTo(h, u), status: ctx.rune === 'rake' ? 'bleed' : undefined, statusChance: ctx.rune === 'rake' ? 1 : undefined } }), set);
      game.freeze(.07); shake(5); sfx('crack', { vol: .7 }); sfx('thud'); h.rig.kick(-6);
      SKM_dustRing(h.x, h.y, 16, 90); P.ring(h.x, h.y, 4, R + 14, DAN_COL.glow, .4); P.impact(h.x + Math.cos(a) * 9, h.y + Math.sin(a) * 9, 3, 9, DAN_COL.glow);
      FX.scorch(h.x + Math.cos(a) * 8, h.y + Math.sin(a) * 8, 10, '#1a1016', 2.5);
    };
    return SKM_act(h, { name: 'dan_pounce', moveK: 0, face: a, cancel: false, interrupt: false, speed: h.atkMul, rig: { dan: 'coil' },
      update(dt) {
        pt += dt; this.t += dt;
        if (phase === 'coil') { if (pt >= COIL) { phase = 'fly'; pt = 0; sx = lx = h.x; sy = ly = h.y; this.rig = { dan: 'pounce', air: true }; h.rig.kick(6); sfx('whoosh', { vol: .8, pitch: .8 }); SKM_dustRing(h.x, h.y, 10, 50); } return true; }
        if (phase === 'fly') {
          const u = Math.min(1, pt / F), tx = sx + Math.cos(a) * d * u, ty = sy + Math.sin(a) * d * u;
          h.x += tx - lx; h.y += ty - ly; lx = tx; ly = ty; h.vx = h.vy = 0;   // moved by the delta, so walls still stop it
          this.z = 4 * H * u * (1 - u) + 1; h.inv = Math.max(h.inv, .12); this.ghost = u > .4 ? DAN_COL.ripe : null;
          if (u >= 1) { phase = 'land'; pt = 0; this.z = 0; this.ghost = null; this.rig = { dan: 'impale' }; this.cancel = true; land(); }
          return true;
        }
        if (pt > .22) this.rig = { dan: null }; this.free = pt > .2;
        return pt < LAND;
      } });
  }
});

def('skills', 'dan_whirl', {
  name: TX('skill.dan_whirl.name'), kind: 'core', tags: ['melee', 'attack', 'aoe'], el: 'phys', cost: 14, unlock: 1, color: '#3a3a5a', character: 'dan',
  runes: [{ id: 'vortex', name: TX('skill.dan_whirl.rune.vortex.name'), desc: TX('skill.dan_whirl.rune.vortex.desc') }, { id: 'harvest', name: TX('skill.dan_whirl.rune.harvest.name'), desc: TX('skill.dan_whirl.rune.harvest.desc') }],
  desc: (rank, rune) => TX('skill.dan_whirl.desc') + (rune === 'vortex' ? ' ' + TX('skill.dan_whirl.rune.vortex.desc_short') : rune === 'harvest' ? ' ' + TX('skill.dan_whirl.rune.harvest.desc_short') : ''),
  icon: (g, x, y, s) => { for (let i = 0; i < 18; i++) { const a = i * .55, rr = 1.5 + i * .33; px.rect(g, x + (8 + Math.cos(a) * rr) * s, y + (8 + Math.sin(a) * rr * .8) * s, Math.max(1, s), Math.max(1, s), i > 12 ? '#ffffff' : DAN_COL.bone); } },
  cast(h, ctx) {
    const R = 34 * ctx.area, atk = new E.Attack(DAN_WHIRL); atk.start(); h.facing = h.aim;
    let tick = 0, n = 0;
    const kill = e => { if (ctx.rune === 'harvest' && e.src === h && act === h.act) DAN_ripen(h); };
    BUS.on('kill', kill);
    const act = SKM_act(h, { name: 'dan_whirl', moveK: .45, face: null, interrupt: false, speed: h.atkMul, rig: { attack: null },
      update(dt) {
        atk.update(dt); this.rig.attack = atk.state; const st = atk.state;
        if (st && st.phase === 'active' && (tick -= dt) <= 0 && n < 4) {
          tick = DAN_WHIRL.active / 4; n++;
          hitCircle('hero', h.x, h.y, R, u => { DAN_cutFx(h, u, false); return ctx.hit(.6, { kb: 70, extra: { ang: angTo(h, u) + .9 } }); });
          sfx('whoosh', { vol: .45, pitch: 1 + n * .08 });
          if (ctx.rune === 'vortex') eachEnemy('hero', h.x, h.y, R * 2.2, u => { if (u.boss || VS_still(u)) return; const a2 = angTo(u, h), d = Math.hypot(h.x - u.x, h.y - u.y); if (d > R * .5) { u.x += Math.cos(a2) * 6; u.y += Math.sin(a2) * 6; } });
        }
        this.free = !st || st.phase === 'recover';
        return atk.busy;
      },
      end() { BUS.off('kill', kill); },
      draw(r) { const st = atk.state; if (!st || st.phase !== 'active') return; r.decal(() => r.groundRing(h.x, h.y, R * .8, DAN_COL.bone, .35), { emissive: .4 }); } });
    return act;
  }
});

/** A kill may ripen the brood while the press is buffered. Keep trying, but count only
 * the press itself, or the first attempt of a press that waited for another action. */
function DAN_empty(h, ctx) {
  if (ctx.held) return null;
  const q = h.slotQ;
  if (q && q.i === ctx.slot) { if (q.said) return null; q.said = true; }
  else if (h.act || !heroInput(h).pressed(SLOT_ACTS[ctx.slot])) return null;
  heroNote(h, CAPS(TX('dan.no_brood')), DAN_COL.glow, 1.2);
  return null;
}
def('skills', 'dan_hatch', {
  name: TX('skill.dan_hatch.name'), kind: 'core', tags: ['spell', 'summon'], el: 'void', cost: 6, cd: 1.5, unlock: 1, color: '#4a2a5a', character: 'dan', bot: { ready: h => (h.brood || 0) > 0 },
  runes: [{ id: 'swarm', name: TX('skill.dan_hatch.rune.swarm.name'), desc: TX('skill.dan_hatch.rune.swarm.desc') }, { id: 'volatile', name: TX('skill.dan_hatch.rune.volatile.name'), desc: TX('skill.dan_hatch.rune.volatile.desc') }],
  desc: (rank, rune) => TX('skill.dan_hatch.desc') +
    (rune === 'swarm' ? ' ' + TX('skill.dan_hatch.rune.swarm.desc_short') : rune === 'volatile' ? ' ' + TX('skill.dan_hatch.rune.volatile.desc_short') : ''),
  icon: (g, x, y, s) => { DAN_ICON.eggs(g, x, y, s, 3); px.line(g, x + 6 * s, y + 4 * s, x + 9 * s, y + 8 * s, '#ffffff'); },
  cast(h, ctx) {
    const n = (h.brood || 0) + (ctx.rune === 'swarm' ? 2 : 0);
    if (!(h.brood > 0)) return DAN_empty(h, ctx);
    h.facing = h.aim; let done = false;
    return SKM_act(h, { name: 'dan_hatch', moveK: .3, cancel: true, rig: { dan: 'hatch' }, dur: .45,
      update(dt) {
        this.t += dt;
        if (!done && this.t > .22) {
          done = true; h.brood = 0; sfx('bloop', { pitch: .7, vol: .6 }); sfx('crack', { vol: .4, pitch: 1.4 });
          for (let i = 0; i < n; i++) { const a = h.facing + Math.PI + (i - (n - 1) / 2) * .55, side = i % 2 ? 1 : -1, x = h.x + Math.cos(h.facing + side * 1.7) * 5, y = h.y + Math.sin(h.facing + side * 1.7) * 5; DAN_broodling(h, ctx, x, y, a + Math.PI); P.bits(x, y, 6, 4, [DAN_COL.sac, DAN_COL.ripe]); }
          P.ring(h.x, h.y, 3, 26, DAN_COL.ripe, .35);
        }
        this.free = this.t > .3;
        return this.t < this.dur;
      } });
  }
});

def('skills', 'dan_frenzy', {
  name: TX('skill.dan_frenzy.name'), kind: 'core', tags: ['buff'], el: 'phys', cost: 18, cd: 10, unlock: 1, color: '#5a2a3a', character: 'dan',
  runes: [{ id: 'bloodlust', name: TX('skill.dan_frenzy.rune.bloodlust.name'), desc: TX('skill.dan_frenzy.rune.bloodlust.desc') }, { id: 'howl', name: TX('skill.dan_frenzy.rune.howl.name'), desc: TX('skill.dan_frenzy.rune.howl.desc') }],
  desc: (rank, rune) => TX('skill.dan_frenzy.desc', { attack_speed: pct(30 + rank * 5) }) +
    (rune === 'bloodlust' ? ' ' + TX('skill.dan_frenzy.rune.bloodlust.desc_short') : rune === 'howl' ? ' ' + TX('skill.dan_frenzy.rune.howl.desc_short') : ''),
  icon: (g, x, y, s) => { for (const [dx, dy] of [[-4, -1], [0, -2], [4, -1]]) px.line(g, x + 8 * s, y + 11 * s, x + (8 + dx) * s, y + (5 + dy) * s, '#ff6a7a', Math.max(1, s)); px.disc(g, x + 8 * s, y + 11 * s, 2.5 * s, DAN_COL.blood); },
  cast(h, ctx) {
    let done = false;
    return SKM_act(h, { name: 'dan_frenzy', moveK: .2, cancel: true, rig: { dan: 'roar' }, dur: .55,
      update(dt) {
        this.t += dt;
        if (!done && this.t > .15) {
          done = true; sfx('roar', { vol: .7, pitch: 1.2 }); shake(3); P.ring(h.x, h.y, 4, 40, DAN_COL.blood, .45);
          h.buffs = h.buffs.filter(b => b.id !== 'dan_frenzy');
          h.buffs.push({ id: 'dan_frenzy', name: TX('skill.dan_frenzy.name'), color: DAN_COL.blood, glyph: 'up', t: ctx.rune === 'bloodlust' ? 9 : 6, stats: { atkSpeed: 30 + ctx.rank * 5, moveSpeed: 15, leech: 3 } });
          computeStats(h);
          if (ctx.rune === 'howl') hitCircle('hero', h.x, h.y, 46 * ctx.area, u => ctx.hit(.2, { kb: 90, extra: { ang: angTo(h, u), stun: .9 } }));
        }
        this.free = this.t > .4;
        return this.t < this.dur;
      } });
  }
});

def('skills', 'dan_burst', {
  name: TX('skill.dan_burst.name'), kind: 'ultimate', tags: ['spell', 'aoe'], el: 'void', cost: 20, cd: 8, unlock: 1, color: '#3a1a4a', character: 'dan', bot: { ready: h => (h.brood || 0) >= 2 },
  runes: [{ id: 'venom', name: TX('skill.dan_burst.rune.venom.name'), desc: TX('skill.dan_burst.rune.venom.desc') }, { id: 'rupture', name: TX('skill.dan_burst.rune.rupture.name'), desc: TX('skill.dan_burst.rune.rupture.desc') }],
  desc: (rank, rune) => TX('skill.dan_burst.desc') +
    (rune === 'venom' ? ' ' + TX('skill.dan_burst.rune.venom.desc_short') : rune === 'rupture' ? ' ' + TX('skill.dan_burst.rune.rupture.desc_short') : ''),
  icon: (g, x, y, s) => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; px.line(g, x + 8 * s, y + 8 * s, x + (8 + Math.cos(a) * 6.5) * s, y + (8 + Math.sin(a) * 6.5) * s, i % 2 ? DAN_COL.glow : DAN_COL.ripe, Math.max(1, s)); } px.disc(g, x + 8 * s, y + 8 * s, 2.5 * s, '#ffffff'); },
  cast(h, ctx) {
    const n = h.brood || 0;
    if (n <= 0) return DAN_empty(h, ctx);
    let done = false;
    return SKM_act(h, { name: 'dan_burst', moveK: .1, cancel: false, rig: { dan: 'burst' }, dur: .6,
      update(dt) {
        this.t += dt;
        if (!done && this.t > .28) {
          done = true; h.brood = 0;
          const R = (40 + 8 * n) * ctx.area, k = (.9 + .4 * n) * (ctx.rune === 'rupture' ? 1.4 : 1);
          FX.nova({ team: 'hero', src: h, x: h.x, y: h.y, r0: 6, r1: R, dur: .38, el: 'void', color: DAN_COL.ripe, hit: ctx.hit(k, { el: 'void', kb: 220, extra: { up: 90 } }) });
          for (let i = 0; i < n; i++) { const a = i / n * TAU + Math.random() * .4, d = R * (.35 + Math.random() * .35); P.bits(h.x + Math.cos(a) * d, h.y + Math.sin(a) * d, 6, 6, [DAN_COL.sac, DAN_COL.ripe, DAN_COL.glow]); }
          if (ctx.rune === 'venom') FX.area({ team: 'hero', src: h, x: h.x, y: h.y, r: R * .6, dur: 3, tick: .5, el: 'venom', hit: ctx.hit(.25, { el: 'venom', tags: ['aoe', 'dot'] }) });
          game.freeze(.08); shake(7); game.flash(DAN_COL.ripe, .12, .35); sfx('roar', { vol: .5, pitch: 1.6 }); sfx('bloop', { pitch: .5, vol: .7 }); h.rig.kick(-5);
        }
        this.free = this.t > .45;
        return this.t < this.dur;
      } });
  }
});

/* ---------- the character ---------- */
def('characters', 'dan', {
  name: TX('character.dan.name'), title: TX('character.dan.title'), color: '#c890ff',
  desc: TX('character.dan.desc'),
  style: TX('character.dan.style'),
  skills: ['dan_reap', 'dan_pounce', 'dan_whirl', 'dan_hatch', 'dan_frenzy', 'dan_burst'],
  speed: 90, acceleration: 1300, dodgeTime: .24, dodgeSpeed: 270,
  mass: .7,   // (what its acceleration and its dodge say beside the Wanderer's: .6 and .8)
  moves: ['ledge', 'climbUp', 'hopDown', 'vault', 'roll', 'getUp', 'takedown', 'grab', 'setDown', 'swim', 'swimUnder', 'rails', 'swing', 'glide', 'bonk', 'guard', 'kneel'],   // (what it has a pose or a stand-in for)
  head: 34, r: 5,   // (its hitbox is slimmer than its silhouette, like Codex's: a looming body that rolls out of a boss's blows)
  stats(h, add) { add('life', 30); add('lifeOnKill', 2); add('atkSpeed', 8); },
  init(h) { h.brood = 0; },
  prime(h) { h.brood = DAN_SACS; },   // a ripe brood for the gallery, Tools' unlimited resources and the tests
  kit(h) {   // the scythes are its own forearms; the starting gear is named for the carapace it grows (lines kept by id: nameId)
    h.gear.weapon.nameId = 'character.dan.kit.weapon'; h.gear.chest.nameId = 'character.dan.kit.chest'; h.gear.boots.nameId = 'character.dan.kit.boots'; h.gear.cloak.nameId = 'character.dan.kit.cloak';
  },
  rig: h => new DanRig(h),
  ghostFields: ['brood'],   // its ripe sacs show on its ghost in a 52in1 ghost race too (98-hub.js)
  ownLayers: true,   // it skitters low for the dodge, hunches over the draught and sags when wounded on its own
  dropIn(h, from) {   // it drops in curled, lands in a crouch and roars
    return startAction(h, { name: 'dropin', cancel: false, moveK: 0, rig: { air: true }, zz: from, vz: 0,
      update(dt) {
        if (this.zz > 0) { this.vz -= 520 * dt; this.zz = Math.max(0, this.zz + this.vz * dt); this.z = this.zz; if (this.zz <= 0) { this.land = .7; P.dust(h.x, h.y, 0, 16, { speed: 80 }); P.ring(h.x, h.y, 4, 32, DAN_COL.glow, .35); shake(5); sfx('thud'); sfx('crack', { vol: .5, pitch: .7 }); h.rig.kick(-8); } return true; }
        // the landing holds it as long as the Wanderer's crouch; the roar after it is a follow-through: moving ends it
        this.z = 0; this.land -= dt; this.rig = this.land > .35 ? { dan: 'coil' } : { dan: 'roar' };
        if (this.land < .35 && !this.roared) { this.roared = true; this.free = true; this.cancel = true; sfx('roar', { vol: .45 }); }
        return this.land > 0;
      } });
  },
  titlePose(t) {   // the title's 12 s: it stalks, whets its scythes, coils, then rears and roars
    const k = t % 12;
    if (k >= 3.2 && k < 5.6) { const j = Math.floor((k - 3.2) / .6), x = ((k - 3.2) % .6) / .6, spec = DAN_REAP[j % 2], tot = spec.wind + spec.active + spec.recover, q = x * tot;
      return { attack: q < spec.wind ? { spec, phase: 'wind', u: q / spec.wind } : q < spec.wind + spec.active ? { spec, phase: 'active', u: (q - spec.wind) / spec.active } : { spec, phase: 'recover', u: (q - spec.wind - spec.active) / spec.recover } }; }
    if (k >= 6.2 && k < 7.2) return { dan: 'coil' };
    if (k >= 9.6 && k < 11.4) return { dan: 'roar' };
    return { stance: k > 7.2 && k < 9.6 ? 'ready' : null };
  },
  preview(h, part) { h.brood = part === 3 ? 6 : 2; return { dan: part === 3 ? 'roar' : null }; },
  titleZoom: [.82, 1.25],
  dollHeight: 40,
  menuNotes: () => [TX('character.dan.menu_notes_1', { hatch: TX('skill.dan_hatch.name'), burst: TX('skill.dan_burst.name') }), TX('character.dan.menu_notes_2')]
});
