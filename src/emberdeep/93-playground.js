/* =============================================================================
 * THE PLAYGROUND (Gallery > PLAYGROUND, or #playground): every move a hero can make, with Emberdeep's own heroes in it,
 * to try in the hands. It answers two questions. For Emberdeep: does a new animation beat the one the game plays now?
 * The same hero is here as the game plays him and as the new moves would. For a builder of another game on the engine:
 * what can a character do, and what captured movement is there to play? (The Gallery's CLIPS reel plays every clip.)
 *   TWO PLACES   the top-down yard (scene 'playground': 86 x 38 cells, an Emberdeep world, enterWorld) and the side
 *                course (scene 'playside': E.Platformer on a PlatformMap). #playground, #playground/side; a hero and a
 *                version after the place: #playground/yard/codex/game; and after those a station of the yard, to stand
 *                at its reset point, facing it: #playground/yard/wanderer/new/vault (YARD_SPOTS); a station of the
 *                side course after its hero: #playground/side/wanderer/hill (SIDE_SPOTS). In code:
 *                game.go('playground', { place, hero, version, station }).
 *   THE HEROES   every playable character (18-characters.js), in his own body as the game builds it from his save (a
 *                copy: nothing done here is saved). N (d-pad right, the touch bar's HERO) takes the next.
 *   TWO VERSIONS G (d-pad down, the touch bar's GAME / NEW), in the yard:
 *     game       the game's own hero code: updateHero and worldStep (20-hero.js, 90-scenes.js), with the game's keys,
 *                skills, dodge, potion and swimming, and training dummies by the slime pen to swing at. What the game
 *                does not do (a jump, a climb, a crate, the yard's things) he does not do here either
 *     new        the same body moved by E.Mover's analog body (engine section 17q) with the natural gait (section 11):
 *                his speed by the stick, weight, every move the engine has (the jumps and their tricks, ledges, poles,
 *                rails, a rope, swimming, wading, crawling, crates, a lock; and three the page switches on by place,
 *                where their stations stand: climbing any wall at the cliff, the glide over the east field, a crouch
 *                that sneaks in the long grass), and the yard's things to use (a chest, a
 *                herb, a lever, a villager, a bench, a tree, a rod, a bow, a spin cut), some of them captured
 *                (src/mocap/sets/yard.js). The side course is the new version only: Emberdeep is not played from the side.
 *                Its body has every move E.Platformer has; those that would take a move from its older stations the
 *                page switches on by place too, east of the wall jump's shaft: momentum over the hill, an air jump,
 *                a dash and the wall cling each at its own station (sideSwitches).
 *   A BODY THAT LACKS A MOVE   Codex's and Dan's bodies keep the rig states every body keeps (the BODY CONTRACT,
 *                18-characters.js) and pass over the rest. What the yard asks of a person's hands (the things to use,
 *                the bow, the captured clips) is the Wanderer's alone: with the others the use button is the sword.
 *   KEYS         the version's own: the game's in game (Settings > Controls), the engine's third-person ones in new
 *                (WASD or the stick, Space jump, C crouch, E use: talk, open, pick up, throw (a pad's Y), J what his
 *                hands have ready (X), L roll, F pull or block, Shift sprint, Q or Alt walk, R lock, V view; a quick
 *                full turn of the stick twirls, as T and the right mouse button do: no face button is the twirl's
 *                alone; the right stick is an open wheel's, else it aims the drawn bow, as the mouse does, else it
 *                turns the view, as [ and ] do: THE RIGHT STICK'S ORDER, below). Esc or Options opens the game's pause panel with the playground's rows (the hero, the
 *                version, the other place, start over, Keys & help, Settings, back to the Gallery). A touch screen has
 *                the version's buttons, and a bar: MENU, HERO, GAME / NEW, and in the yard VIEW. The new version's
 *                are eight and, for a person's body, a ninth in their corner (the plan's F6): THINGS opens the wheel
 *                of his things beside the buttons (a tap on an entry readies it; a second tap of the button is the
 *                wheel of his gestures, a third or a tap beside a wheel closes it). With the touch assists on
 *                (Settings; on at first) sprint is the stick pushed to its rim, and the SPRINT button shows only as
 *                the rod's CAST and REEL; with them off it is there as a button.
 *   ONE READIED THING   in the new version a person's hands have one thing ready at a time (docs/HANDOFF-MOVES.md, F1 and
 *                F2): the sword or the bow, or neither (put away: the blade at his hip, his hands free), changed by the
 *                quick slots and never by a move: the d-pad's four on a pad and the number keys 1 to 4 (the engine's
 *                E.Input.slots: up or 1 the sword, right or 2 the bow, down or 3 put away, left or 4 an empty slot).
 *                The attack button (X, J, the left click) does what the thing does: a tap its light use (a cut of the
 *                combo; an arrow, nocked on the press), held its charged one (the spin cut wound up; the bow drawn for
 *                as long as it is held, in game time, his steps slowed). Put away, the press draws it again and uses
 *                it. Two wheels show the engine's E.Wheel: the first slot's button held is the things', the third's
 *                the gestures' (a wave, a cheer, standing easy, a knee), picked by the right stick, the mouse or the
 *                number keys while he moves on. The hero's and the version's switches are N and G, on a pad R3 and
 *                the touchpad's click (the d-pad is the slots'), and rows of the menu on any pad.
 *   THE SCREEN   Emberdeep's own HUD parts (D262): the place label top left, the level card on the way in, the notice
 *                feed for N and G, at the foot the title legend's band (the body's actions, a key and a word each, the
 *                word changing while a state lasts: CLIMB hanging, THROW holding), the game's prompt over it for what
 *                the use button would do or how to do the move of the station he is at, the stations' signs the
 *                Lantern Quarter's wooden plates; Keys & help lists every control of the place and version.
 *   FROM ABOVE   in a steep view (Top-down) the engine draws figures and shapes taller than the world (E.charView): what
 *                he holds or hangs from is drawn on his figure's scale (D263): the bars and the rope's frame as tall as the
 *                figures, and he as tall over the ground from the moment he takes them until he lands; from a ledge's
 *                lip his figure is drawn down (by the figure itself where its hands are told the lip, the engine's section
 *                11j; else MOV_drawZ, PGH.holdZ and holdK), with no shadow under him; what he carries on his scale, what is in
 *                his hand through his figure's view (yardDraw's bodyPt, atShape, heldZ).
 * Its words are lines (93-playground.lines.json: playground.*, DESIGN.md, Words). What the hero did rises as a word, so a
 * move can be checked on a filmstrip. window.__ed.PG is its handle for a test or a console: PG.state(), PG.hero(id),
 * PG.version(v), PG.station, PG.prompt, PG.said, PG.spots and PG.spot(id) (a station's reset point, and him put there: the
 * stations of the place he is in), PG.ready(what), and in the yard PG.inYard.mover, PG.inYard.rig, PG.inYard.ready, on
 * the side course PG.onSide.hero.
 * ============================================================================= */
const PG = (() => {
const T = 16;
/** a word of the playground's (93-playground.lines.json: playground.<id>), in the pixel font's capitals */
const W = (id, v) => CAPS(TX('playground.' + id, v));
// the captured moves the yard plays (src/mocap/sets/yard.js: twenty clips cut with tools/anim-set.mjs, inlined before
// Emberdeep's parts). A person's body is driven with them in the new version (RC: its clip player, null for a body
// without them); the villager is driven with them always
const CLIPS = typeof Mocap !== 'undefined' && window.MOCAP && window.MOCAP.YARD || null;
let RC = null;
// the engine's fidgets that have a word (fidget.<id>)
const FIDGETS = ['glance', 'stretch', 'tap', 'sit', 'doze'];
// someone to talk to: a villager with no sword, who stands with his arms folded, waves as the hero comes near, and has a line to say
const VRIG = { size: 1, outfit: 'shirt', hair: 'short', sleeves: 'long', weapon: null, hat: { style: 'cap', color: '#3f6a4a' },
  colors: { skin: '#e8b890', hair: '#8a6a3a', cloth: '#b06a3a', pants: '#4a4a36', boot: '#5a3a24', belt: '#3a2a20' } };
const VILL_LINES = ['line_1', 'line_2', 'line_3'];
// someone to take down: a sentry at his post in the yard's east strip, his back to where the hero comes from. A figure of
// the engine's alone, never driven by a captured clip: the takedown's own state lays him down and gets him up
const SRIG = { size: 1, outfit: 'tunic', hair: 'short', sleeves: 'long', armor: true, weapon: 'staff', hat: 'helmet',
  colors: { skin: '#d8a880', hair: '#3a2a20', cloth: '#6a4a8a', pants: '#3a3448', boot: '#2a2420', belt: '#c8a040' } };   // (what he has to say: villager.<id>, one after another)
const SLIME = { R: 7, mouth: true, colors: { dk: '#26703a', base: '#52c46a', lt: '#c8ffd0' } };
// two held poses of this page's own (E.Humanoid.pose), for using things: 'reach', a half kneel with the free hand out to
// a lid, a lever or a latch (rig.reachLow 0..1 takes the hand down to the ground, to pick something up), and 'aloft',
// what it found held high in that hand. The sword hand stays back and low, out of the way. rig.reachK and rig.aloftK
// (0..1, 1 when left out) are how far into each it is: the page eases them, for a softer start than a pose's own blend
E.Humanoid.pose('reach', (J, w, rig) => {
  w *= rig.reachK === undefined ? 1 : rig.reachK;
  const o = rig.o, lo = E.clamp(rig.reachLow || 0, 0, 1), L = (a, b) => a + (b - a) * lo, sh = o.shoulderHalf, hh = o.hipHalf, hd = o.neck + o.headR;
  const a = L(.41, .64), hz = o.hipZ * L(.74, .41), hx = L(1.2, .4), sx = hx + Math.sin(a) * o.torso, sz = hz + Math.cos(a) * o.torso, ah = a + L(0, .12);
  const P = { hipC: [hx, 0, hz], hipL: [hx, -hh, hz], hipR: [hx, hh, hz], shC: [sx, 0, sz], shL: [sx + .8, -sh * .97, sz - .2], shR: [sx - .8, sh * .97, sz + .2],
    head: [sx + Math.sin(ah) * hd, 0, sz + Math.cos(ah) * hd], handL: [L(10.5, 9), -1.6, L(11.5, 2)], elbowL: [L(8, 8.2), -4.6, L(14, 7)],
    handR: [L(-.5, -1), L(5, 5.2), L(9.5, 5.5)], elbowR: [L(1, .5), L(5.4, 5.6), L(13.6, 9.2)],
    footL: [L(4.6, 4.2), -2.1, 0], kneeL: [L(6.2, 6.4), -2.4, L(4.6, 4.2)], footR: [L(-3.2, -9.4), 2.1, L(.6, 1.5)], kneeR: [L(1.5, -3.8), 2.3, L(3.2, .9)] };   // (low: down on that knee, the shin along the ground)
  for (const k in P) if (J[k]) J[k] = E.V3.lerp(J[k], P[k], w);
  if (J.bladeDir) J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [-.72, .3, -.62], w));
});
// and a third, 'touch': a hand out at chest height, to a lever (what he does when the page has no captured reach to play)
E.Humanoid.pose('touch', (J, w, rig) => {
  w *= rig.touchK === undefined ? 1 : rig.touchK;
  const o = rig.o, sh = o.shoulderHalf, top = o.hipZ + o.torso, hd = o.neck + o.headR;
  const P = { shC: [1.3, 0, top - .25], shL: [2.3, -sh * .95, top - .35], shR: [.3, sh * .95, top - .15], head: [2.3, 0, top - .3 + hd], handL: [8.4, -3.6, 17.5], elbowL: [4.4, -5.4, 15.2],
    handR: [-1.2, sh + 1.6, 11.4], elbowR: [-1.6, sh + 1.2, 15.4] };
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
  if (J.bladeDir) J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [-.6, .35, -.72], w));   // (the sword down and back, clear of the lever)
});
// and 'seat': sat on a bench, hands in his lap (what he does when the page has no captured sitting to play; rig.seatK 0..1)
E.Humanoid.pose('seat', (J, w, rig) => {
  w *= rig.seatK === undefined ? 1 : rig.seatK;
  const o = rig.o, sh = o.shoulderHalf, hh = o.hipHalf, hd = o.neck + o.headR, a = .19, br = .12 * Math.sin(rig.t * 1.7), sx = -3.5 + Math.sin(a) * o.torso, sz = 6.9 + Math.cos(a) * o.torso + br;
  const P = { hipC: [-3.5, 0, 6.9], hipL: [-3.5, -hh, 6.9], hipR: [-3.5, hh, 6.9], kneeL: [2.4, -3, 6], kneeR: [2.4, 3, 6], footL: [2.4, -2.9, 0], footR: [2.4, 3.3, 0],
    shC: [sx, 0, sz], shL: [sx, -sh * .97, sz], shR: [sx, sh * .97, sz], head: [sx + Math.sin(a) * hd, 0, sz + Math.cos(a) * hd],
    handL: [.3, -2.1, 9.1], elbowL: [sx - 1.6, -sh - 1.3, sz - o.armUpper * .86], handR: [.3, 2.1, 9.1], elbowR: [sx - 1.6, sh + 1.3, sz - o.armUpper * .86] };
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
});
// and 'coil': wound up for a spin cut: knees bent, the chest turned away and the sword drawn back low behind him, his
// free hand out in front (rig.coilK 0..1: how far he is wound, which is how long the sword button has been held)
E.Humanoid.pose('coil', (J, w, rig) => {
  const k = E.clamp(rig.coilK === undefined ? 1 : rig.coilK, 0, 1); w *= k; if (w <= 0) return;
  const o = rig.o, sh = o.shoulderHalf, top = J.shC ? J.shC[2] : o.hipZ + o.torso, tw = .8, c = Math.cos(tw), n = Math.sin(tw), dz = 1.7, V = E.V3;
  const P = { shL: [sh * n + .9, -sh * c, top - dz], shR: [-sh * n + .9, sh * c, top - dz], handR: [-6.2, 4.6, 9.2 - dz * .4], elbowR: [-4.6, 6.4, 13 - dz], handL: [5.2, -1.2, 13.2 - dz], elbowL: [3.4, -4.9, 12.2 - dz] };
  for (const q in P) if (J[q]) J[q] = V.lerp(J[q], P[q], w);
  for (const q of ['hipC', 'hipL', 'hipR', 'shC', 'head']) if (J[q]) J[q] = [J[q][0] + (q === 'head' || q === 'shC' ? .9 : .2) * w, J[q][1], J[q][2] - dz * w];   // (he sinks into his knees and leans in a little)
  if (J.bladeDir) J.bladeDir = V.norm(V.lerp(J.bladeDir, [-.86, .46, .2], w));   // (the blade trails behind him, level, ready to come round)
});
// and 'bow': the bow raised, an arrow nocked and the string drawn back to his face (what his arms do when the page has
// no captured draw to play; rig.bowP 0..1: how far through it, 0 hands at his waist, .3 nocked, 1 full draw; rig.bowW its weight)
const BOW_KEYS = [[0, [.5, -4.1, 11.3], [.7, 3.7, 11.6], 0], [.3, [8.4, -1.7, 18.4], [7.5, .1, 18.8], .12], [.53, [9.6, .1, 18.8], [5.2, 3.3, 19.4], .45], [.77, [10, 1.3, 18.7], [.2, 5.1, 19], .8], [1, [10.1, 1.7, 18.5], [-3.2, 5.3, 18.5], 1]];   // (how far, left hand, right hand, how far the chest has turned)
E.Humanoid.pose('bow', (J, w, rig) => {
  w *= rig.bowW === undefined ? 1 : rig.bowW;
  const p = E.clamp(rig.bowP === undefined ? 1 : rig.bowP, 0, 1), o = rig.o, sh = o.shoulderHalf, top = J.shC ? J.shC[2] : o.hipZ + o.torso;
  let i = 1; while (i < BOW_KEYS.length - 1 && BOW_KEYS[i][0] < p) i++;
  const A = BOW_KEYS[i - 1], B = BOW_KEYS[i], u = (p - A[0]) / (B[0] - A[0]), hl = E.V3.lerp(A[1], B[1], u), hr = E.V3.lerp(A[2], B[2], u), tw = (A[3] + (B[3] - A[3]) * u) * .62, c = Math.cos(tw), n = Math.sin(tw), eb = E.clamp((p - .3) / .5, 0, 1);
  const sl = [sh * n, -sh * c, top], sr = [-sh * n, sh * c, top];           // (the chest turns its left shoulder to the target as the string comes back)
  const P = { shL: sl, shR: sr, handL: hl, handR: hr, elbowL: [(sl[0] + hl[0]) / 2 - .4, (sl[1] + hl[1]) / 2 - 1.6, (sl[2] + hl[2]) / 2 - 1.4], elbowR: [(sr[0] + hr[0]) / 2 - 1.2 - 2.4 * eb, (sr[1] + hr[1]) / 2 + 2.2 - 3 * eb, (sr[2] + hr[2]) / 2 - .4 - 1.2 * eb] };   // (the string arm's elbow goes back behind the hand as it draws, and stays there while he steps)
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
  if (J.head) J.head = E.V3.lerp(J.head, [J.head[0] - .3 * tw, J.head[1] + .5 * tw, J.head[2]], w);
});
// what he holds in the yard: his sword, and in his left hand a bow while it is what he has ready (rig.bow: { up 0..1 how
// far it is raised to aim, out 0..1 how far it is in his hand at all, k 0..1 how far it is drawn, a: the way it points in
// the rig's own frame (radians), nock: an arrow is on the string })
E.Humanoid.weapon('swordbow', { length: rig => rig.o.bladeLen, rest: E.Humanoid.weapons.sword.rest, blade: true, draw(w) {
  E.Humanoid.weapons.sword.draw(w);
  const ck = w.rig.coilK || 0, J = w.rig.J, H = J.handR, G = J.handL;
  if (ck > .08 && H && J.bladeDir) {                                    // winding up for a spin cut: a light runs up the blade, and at the tip it flares
    const L = w.rig.o.bladeLen, at = w.Sp(E.V3.add(H, E.V3.mul(J.bladeDir, L * (.15 + .85 * ck)))), full = ck >= 1, fl = full && Math.sin(w.rig.t * 30) > -.3;
    w.push(at[2] + .05, () => { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) E.px.dot(w.g, at[0] + dx, at[1] + dy, full ? (fl ? '#ffffff' : '#ffd84a') : '#e8a020'); E.px.dot(w.g, at[0], at[1], full && !fl ? '#ffffff' : '#ffe680');
      if (fl) for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) E.px.dot(w.g, at[0] + dx, at[1] + dy, '#ffd84a'); });
  }
  const A = w.rig.axe;                                                  // the axe: in his hand, or on its way there from where it was stuck (rig.axe: { k 0..1 how far it is his, G, d, e: where it was stuck, in his own frame })
  if (A && A.k > 0 && H && J.elbowR) {
    const V = E.V3, k = A.k * A.k * (3 - 2 * A.k), I = axeInHand(J), Gx = V.lerp(A.G, H, k), d = V.norm(V.lerp(A.d, I.d, k)), e = V.norm(V.lerp(A.e, I.e, k)), mid = w.Sp(V.add(Gx, V.mul(d, AXE_L * .6)));
    w.push(mid[2] + .04, () => drawAxe(w.g, w.Sp, Gx, d, e, w.u));
  }
  const R = w.rig.rod;                                                  // the rod: in his hands, or on its way there from its rest (rig.rod: { k 0..1 how far it is his; G, d: where it rests, in his own frame; lag: where its tip still points; end: where the line ends, or null when the float hangs from the tip; sag; fish })
  if (R && R.k > 0 && G) {
    const V = E.V3, k = R.k * R.k * (3 - 2 * R.k), a = rodAngle(G) + (w.rig.rodSway || 0), lag = R.lag === null || R.lag === undefined ? a : R.lag, pts = ROD_S.map(s => V.lerp(V.add(R.G, V.mul(R.d, ROD_L * s)), rodPoint(G, a, lag, s), k)), tip = pts[pts.length - 1], mid = w.Sp(pts[4]);
    const end = R.end || [tip[0], tip[1], tip[2] - 6];
    w.push(mid[2] + .04, () => { drawRod(w.g, w.Sp, pts, w.u); drawLine(w.g, w.Sp, tip, end, R.end && !R.own ? R.sag || 0 : 0); if (!R.end || R.own) { const e = w.Sp(end); drawFloat(w.g, e[0], e[1], R.fish); } });
  }
  const B = w.rig.bow, up = B ? Math.max(B.up, B.out || 0) : 0; if (!B || up <= .03 || !G || !H) return;   // (out, or carried in his left hand while it is what he has ready: B.out)
  const V = E.V3, g = w.g, a = [Math.cos(B.a), Math.sin(B.a), 0], s = up * up * (3 - 2 * up), th = (7.2 - .8 * B.k) * s, tb = (1.5 + 1.7 * B.k) * s;
  const at = (f, z) => [G[0] + a[0] * f, G[1] + a[1] * f, G[2] + z], T1 = at(-tb, th), T2 = at(-tb, -th), M1 = at(.55 * s, th * .55), M2 = at(.55 * s, -th * .55), S0 = at(-tb, 0);
  const far = Math.hypot(H[0] - G[0], H[1] - G[1], H[2] - G[2]), hk = B.nock ? E.clamp((far - 1.5) / 2, 0, 1) : 0, N = V.lerp(S0, H, hk);   // (the string's middle: in his fingers while an arrow is on it)
  const d = V.sub(G, N), dl = Math.hypot(d[0], d[1], d[2]), dir = dl > 1.2 ? V.mul(d, 1 / dl) : a, tip = V.add(N, V.mul(dir, 13.5 * s));
  const q = pt => w.Sp(pt), g0 = q(G), t1 = q(T1), t2 = q(T2), m1 = q(M1), m2 = q(M2), nn = q(N), tp = q(tip), fl = q(V.add(N, V.mul(dir, 1.4)));
  w.push(g0[2] + .02, () => {
    E.px.line(g, t1[0], t1[1], nn[0], nn[1], '#efe6c8'); E.px.line(g, nn[0], nn[1], t2[0], t2[1], '#efe6c8');            // the string
    for (const [A, Bq] of [[t1, m1], [m1, g0], [g0, m2], [m2, t2]]) { E.px.line(g, A[0] + 1, A[1], Bq[0] + 1, Bq[1], '#5a3620'); E.px.line(g, A[0], A[1], Bq[0], Bq[1], '#a8743a'); }   // the bow: two limbs, bent back at the tips
    if (B.nock) { E.px.line(g, nn[0], nn[1], tp[0], tp[1], '#e6d6a8'); E.px.line(g, nn[0], nn[1], fl[0], fl[1], '#c8453a'); E.px.dot(g, tp[0], tp[1], '#ffffff'); }   // the arrow: shaft, feathers, head
  });
} });
// and 'chop': an axe swung at a tree: wound up beside his head, chest turned to that side, then down in front at chest
// height (what he does when the page has no captured chopping to play; rig.chopS 0..1: how far into the blow, 0 wound up,
// 1 struck; rig.chopK its weight; rig.chopW 0..1: how far he has gathered himself for the next blow, the axe drawn that
// last bit higher and further back while he waits wound up, so the wait is not a stand-still)
E.Humanoid.pose('chop', (J, w, rig) => {
  w *= rig.chopK === undefined ? 1 : rig.chopK; if (w <= 0) return;
  const s = E.clamp(rig.chopS || 0, 0, 1), o = rig.o, sh = o.shoulderHalf, top = J.shC ? J.shC[2] : o.hipZ + o.torso, hd = o.neck + o.headR, L = (a, b) => a + (b - a) * s, arc = Math.sin(Math.PI * s);
  const gw = E.clamp(rig.chopW || 0, 0, 1) * (1 - s);
  const tw = L(.55, -.12) + .13 * gw, c = Math.cos(tw), n = Math.sin(tw), ln = L(-1.3, 1.2) - .7 * gw, dz = L(0, .5) - .3 * gw;
  const P = { shC: [ln, 0, top - dz], shL: [ln + sh * n, -sh * c, top - dz], shR: [ln - sh * n, sh * c, top - dz], head: [ln * 1.5, 0, top - dz + hd],
    handR: [L(.4, 9.5) + 2.6 * arc - 1.5 * gw, L(8.8, 1.8), L(24.6, 14.9) + 1.6 * arc + 1.3 * gw], elbowR: [L(.3, 4.3) + 1.2 * arc - .9 * gw, L(6.7, 2.3), L(19.6, 15.9) + .6 * arc + .9 * gw],
    handL: [L(3.3, -2), L(-6.7, -8.3), L(12.3, 10)], elbowL: [L(.2, -2.6), -sh - 1.9, L(13.4, 13.9)] };
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
});
// and 'fish': a rod in both hands. rig.fishS 0..1: how far it is drawn back over his right shoulder, for a cast or to
// hook a fish (0: held out in front of his chest); rig.fishRk 0..1: how far he is into reeling in (the rod up at his
// shoulder in his left hand, the right turning the reel: rig.fishR, radians); rig.fishK its weight (what he does when
// the page has no captured fishing to play)
E.Humanoid.pose('fish', (J, w, rig) => {
  w *= rig.fishK === undefined ? 1 : rig.fishK; if (w <= 0) return;
  const s = E.clamp(rig.fishS || 0, 0, 1), rk = E.clamp(rig.fishRk || 0, 0, 1) * (1 - s), a = rig.fishR || 0, o = rig.o, sh = o.shoulderHalf, top = J.shC ? J.shC[2] : o.hipZ + o.torso, hd = o.neck + o.headR, arc = Math.sin(Math.PI * s);
  const L3 = (A, B, C) => E.V3.lerp(E.V3.lerp(A, B, s), C, rk);         // (held out, drawn back, reeling)
  const tw = .5 * s, c = Math.cos(tw), n = Math.sin(tw), ln = -.7 - 2.5 * s - 2.2 * rk, dz = .6 * s;
  const hR = L3([6.5, -.5, 16.8], [-3.6, 3.6, 23.3], [4.6 + .5 * Math.cos(a), -.2, 17.6 + 1.5 * Math.sin(a)]), hL = L3([7.1, -2, 15.6], [-2, 3.3, 24.3], [4.6, -1.8, 18]);
  hR[0] += 2.4 * arc; hR[2] += 2.2 * arc; hL[0] += 2.4 * arc; hL[2] += 2.2 * arc;   // (up over his head on the way back and on the way out)
  const P = { shC: [ln, 0, top - dz], shL: [ln + sh * n, -sh * c, top - dz], shR: [ln - sh * n, sh * c, top - dz], head: [ln * 1.3, 0, top - dz + hd], handR: hR, handL: hL,
    elbowR: L3([2.7, 1.5, 18.1], [-.3, 6, 21], [1.3, 2.9, 17]), elbowL: L3([2.2, -4.6, 15.8], [1.5, -1.5, 22.5], [1.2, -5, 16]) };
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
});
// the rod: ROD_L long from his grip (his left hand) to its tip. In his hands it points out ahead and up while they are
// in front of him, and back over his shoulder when they are drawn back (rodAngle: how far up from straight ahead, in his
// own frame, by where the grip is); its tip trails that a little, so it bends and whips (rodPoint: the point s of the
// way along it, 0 the grip and 1 the tip, when it points a at the grip and its tip still lag)
const ROD_L = 30;
const rodAngle = G => (40 + 85 * E.clamp((7 - G[0]) / 9, 0, 1) - 15 * E.clamp((15.5 - G[2]) / 3, 0, 1)) * Math.PI / 180;
const rodPoint = (G, a, lag, s) => { const q = s > 0 ? a + (lag - a) * s * Math.sqrt(s) : a; return [G[0] + Math.cos(q) * ROD_L * s, G[1], G[2] + Math.sin(q) * ROD_L * s]; };
const ROD_S = [-.1, 0, .17, .34, .5, .67, .84, 1];                      // (where along it the rod is drawn through)
const drawRod = (g, S, pts, u = 1) => {                                 // (S: a point to the screen; pts: the points of ROD_S)
  const q = pts.map(p => S(p)), wd = Math.max(1, Math.round(u * .6));
  for (let i = 1; i < q.length; i++) E.px.line(g, q[i - 1][0], q[i - 1][1], q[i][0], q[i][1], i <= 3 ? '#6b4a2a' : '#c9a66b', i <= 2 ? wd : 1);
  E.px.rect(g, Math.round(q[1][0]) - 1, Math.round(q[1][1]) + 1, 2, 2, '#9aa0b0');   // (its reel, under the grip)
};
const drawFloat = (g, x, y, fish) => {                                  // the float on the end of the line, and under it the fish, if one is on
  x = Math.round(x); y = Math.round(y); E.px.rect(g, x - 1, y - 2, 2, 2, '#e04040'); E.px.rect(g, x - 1, y, 2, 1, '#ffffff');
  if (fish) { E.px.rect(g, x - 1, y + 2, 2, 5, '#b9c7dc'); E.px.rect(g, x, y + 2, 1, 5, '#e6eef8'); E.px.dot(g, x - 1, y + 3, '#30384a'); E.px.rect(g, x - (fish === 2 ? 1 : 3), y + 7, 4, 1, '#8fa0bc'); }
};
const drawLine = (g, S, A, B, sag) => {                                 // the line, from the rod's tip to the float: it hangs slack by sag
  let a = S(A); for (let i = 1; i <= 8; i++) { const t = i / 8, b = S([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t - sag * 4 * t * (1 - t)]); E.px.line(g, a[0], a[1], b[0], b[1], '#f4f8ff'); a = b; }
};
// the axe: its haft runs AXE_L from his grip to the head, and the bit stands out from the head on one side. AXE_STRIKE
// is where his hand is, in his own frame, as a blow lands (the captured blow's and the page's own), and AXE_TILT how far
// the haft then points up from level. In his hand the haft trails his forearm: nearly in line with it as the blow
// lands, cocked back over his shoulder when the arm is up (axeInHand: the haft's way and the bit's, in his own frame)
const AXE_L = 9, AXE_STRIKE = [9.5, 1.8, 14.9], AXE_TILT = .26;
const axeInHand = J => { const f = E.V3.sub(J.handR, J.elbowR), th = Math.atan2(f[2], f[0]), ph = th + AXE_TILT + .19 + .79 * E.clamp((th + .19) / 1.76, 0, 1);
  return { d: [Math.cos(ph), 0, Math.sin(ph)], e: [Math.sin(ph), 0, -Math.cos(ph)] }; };
const drawAxe = (g, S, G, d, e, u = 1) => {                           // (S: a point to the screen; G: the grip; d: the way the haft runs; e: the way the bit faces)
  const V = E.V3, at = (t, k = 0) => { const q = S(V.add(G, V.add(V.mul(d, t), V.mul(e, k)))); return [q[0], q[1]]; };
  const butt = at(-2.4), top = at(AXE_L + 1.2), p0 = at(AXE_L - .7, -.7), p1 = at(AXE_L + .7, -.7), b0 = at(AXE_L - 2.4, 3.7), b1 = at(AXE_L + 2, 3.7);
  E.px.line(g, butt[0], butt[1], top[0], top[1], '#5a3620', Math.max(2, Math.round(u * .8))); E.px.line(g, butt[0], butt[1], top[0], top[1], '#a8743a');
  E.px.poly(g, [p0, b0, b1, p1], '#8a94a4'); E.px.line(g, p0[0], p0[1], p1[0], p1[1], '#5a626e'); E.px.line(g, b0[0], b0[1], b1[0], b1[1], '#f2f6fa');
};
E.Humanoid.pose('aloft', (J, w, rig) => {
  w *= rig.aloftK === undefined ? 1 : rig.aloftK;
  const o = rig.o, sh = o.shoulderHalf, arm = o.armUpper + o.armLower, top = J.shC ? J.shC[2] : o.hipZ + o.torso, k = .5 + .5 * Math.sin(rig.t * 5);
  const P = { handL: [.9, -sh - 1.5, top + arm * (.94 + .012 * k)], elbowL: [.5, -sh - 1.6, top + arm * .48], handR: [.6, sh + 2.4, top - arm * .78], elbowR: [-.4, sh + 2, top - arm * .42] };
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
  if (J.head) J.head = E.V3.lerp(J.head, [J.head[0] - .5, J.head[1] - .4, J.head[2] + .15], w);   // (his chin up to it)
  if (J.bladeDir) J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [.25, .5, -.83], w));
});
// two actions of this page's own (E.ACTIONS, the engine's section 11c), for the bench to play beside the engine's until
// the engine has poses of its own for it: one of each kind a body can be doing. pgDrink is one arm's: a flask to his
// mouth with the left hand, and he walks on under it; a crouch ends it, and its swig is the moment it does something
// (pgSip: the yard mends a heart). pgKneel is the whole body's: down on a knee, a breath there, up; he stands to it,
// and a push of the stick or a jump ends it
const beatK = (A, into, out) => A.beat === into ? E.ease.inOut(A.u) : A.beat === out ? 1 - E.ease.inOut(A.u) : 1;   // (0..1: how far in its pose an action of three beats is)
E.ACTIONS.pgDrink = { beats: [['lift', .28], ['swig', .6], ['lower', .28]], mask: 'arm', side: -1, until: 'crouch', on: { swig: A => pgSip(A.body) },
  pose(J, w, rig, A) {
    const L = A.side < 0, y = L ? -1 : 1, sh = J[L ? 'shL' : 'shR'], hd = J.head, k = beatK(A, 'lift', 'lower') * w, tip = A.beat === 'swig' ? Math.sin(A.u * Math.PI) : 0;
    if (!sh || !hd) return;
    const P = { hand: [hd[0] + rig.o.headR * .95, y * .7, hd[2] - rig.o.headR * .5 + tip * .9], elbow: [sh[0] + 2.6, sh[1] + y * 3, sh[2] - 2.4 + tip * 1.5] };
    for (const q in P) { const j = q + (L ? 'L' : 'R'); if (J[j]) J[j] = E.V3.lerp(J[j], P[q], k); }
  } };
E.ACTIONS.pgKneel = { beats: [['down', .36], ['rest', .9], ['up', .36]], until: 'move jump',
  pose(J, w, rig, A) {
    const k = beatK(A, 'down', 'up') * w, o = rig.o, sh = o.shoulderHalf, hh = o.hipHalf, hd = o.neck + o.headR, a = .1 + (A.beat === 'rest' ? .025 * Math.sin(A.u * Math.PI) : 0);
    const hz = o.hipZ * .54, hx = .5, sx = hx + Math.sin(a) * o.torso, sz = hz + Math.cos(a) * o.torso;
    const P = { hipC: [hx, 0, hz], hipL: [hx, -hh, hz], hipR: [hx, hh, hz], shC: [sx, 0, sz], shL: [sx, -sh * .97, sz], shR: [sx, sh * .97, sz], head: [sx + Math.sin(a + .3) * hd, 0, sz + Math.cos(a + .3) * hd],
      footL: [4.6, -2.1, 0], kneeL: [5.4, -2.3, hz * .96], footR: [-6.2, 2.1, .9], kneeR: [-.4, 2.3, .9],   // (the left foot forward and flat, the right knee on the ground and its shin along it)
      handL: [5.2, -2.7, hz + 1.3], elbowL: [sx + 1.2, -sh - 1.3, sz - o.armUpper * .82], handR: [.4, sh + 1.1, hz - 2.2], elbowR: [sx - .9, sh + 1.5, sz - o.armUpper * .86] };
    for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], k);
  } };
// and two more for several at once (the plan's B3: actions whose masks share no joint go on side by side). pgLamp is the left
// arm's and stays: a lantern held out before him until a crouch, or the bench's play on it again, puts it away (the yard
// draws the lantern in his hand). pgWave is the right arm's: a wave over his head, while the left holds the lamp and he walks
E.ACTIONS.pgLamp = { beats: [['raise', .3], ['held', .4]], mask: 'armL', stay: true, until: 'crouch',
  pose(J, w, rig, A) {
    const sh = J.shL, k = (A.beat === 'raise' ? E.ease.inOut(A.u) : 1) * w; if (!sh) return;
    const P = { handL: [sh[0] + rig.o.armUpper * 1.25, sh[1] - .6, sh[2] - rig.o.armUpper * .5], elbowL: [sh[0] + rig.o.armUpper * .45, sh[1] - 1.9, sh[2] - rig.o.armUpper * .9] };
    for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], k);
  } };
E.ACTIONS.pgWave = { beats: [['up', .22], ['wave', .9], ['down', .22]], mask: 'armR', rank: 'gesture',
  pose(J, w, rig, A) {
    const sh = J.shR, k = beatK(A, 'up', 'down') * w, sw = A.beat === 'wave' ? Math.sin(A.u * Math.PI * 6) : 0; if (!sh) return;
    const P = { handR: [sh[0] + .8, sh[1] + 2.2 + sw * 2.4, sh[2] + rig.o.armUpper * 1.5], elbowR: [sh[0] + .4, sh[1] + 3.4, sh[2] + rig.o.armUpper * .35] };
    for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], k);
  } };

/* ---- the words on screen: what the hero just did (a word that rises) and what it is doing now ---- */
const feed = { word: '', t: 0, now: [], last: {}, quiet: false };
const say = (w, quiet = false) => { feed.word = w; feed.t = 1.3; feed.quiet = quiet; };   // (quiet: an idle fidget's word, small and grey; a move's is big)
const splash = (x, y, n) => { rod.rings.push({ x, y, t: 0 });           // the float into the water, or out of it: a ring and a few drops
  for (let i = 0; i < n; i++) game.particles.add({ kind: 'bit', x, y, z: 1, vx: (Math.random() - .5) * 26, vy: (Math.random() - .5) * 26, vz: 30 + Math.random() * 40, g: 300, drag: 1, max: .3 + Math.random() * .25, size: 1, color: i % 2 ? '#d8f6ff' : '#ffffff' }); };
// a state that turns on says its word once, and is listed while it lasts
const flag = (on, key, word) => { if (on && !feed.last[key]) say(word); feed.last[key] = !!on; if (on) feed.now.push(word); };
const TRICKS = ['double', 'triple', 'long', 'backflip', 'turnflip', 'slam', 'dive', 'slide', 'rollout', 'wallkick'];   // (the engine's tricks that have a word: trick.<id>)
// the moves every hero has, read from its state each step (the side's Platformer and the yard's Mover share the names)
function watchCommon(h, knocked = h.downed || h.stun > 0) {   // (knocked: the side course's body says so itself: a wall jump and a leap off a wall take the stick from him for a moment by the same stun a knock does)
  if (h.trick && h.trick !== feed.last.trick && TRICKS.includes(h.trick)) say(W('trick.' + h.trick));
  feed.last.trick = h.trick;
  if (h.stomped) say(h.stompN > 1 ? W('say.stomps', { count: NUM(h.stompN) }) : h.stomped === 'slam' ? W('say.pound_stomp') : W('say.stomp'));
  if (h.twirled) say(h.twirled === 'jump' ? W('say.spin_jump') : h.twirled === 'lift' ? W('say.twirl_lift') : W('say.twirl'));
  if (h.threw) say(W('say.throw'));
  flag(h.holding, 'holding', W('now.carrying'));
  flag(h.hanging, 'hanging', W('now.hanging'));
  flag(h.swimming, 'swimming', W('now.swimming'));
  flag(h.wading > .5, 'wading', W('now.wading'));
  flag(h.swinging, 'swinging', W('now.swinging'));
  flag(h.teetering, 'teetering', W('now.teetering'));
  flag(h.pushing, 'pushing', W('now.leaning'));
  flag(h.falling > .5, 'falling', W('now.flailing'));
  flag(knocked, 'hurt', W('now.knocked_back'));
  const fw = FIDGETS.includes(h.fidget) ? W('fidget.' + h.fidget) : null;   // (a fidget of the engine's with no word: none shown)
  if (fw && h.fidget !== feed.last.fidget) say(fw, true);
  feed.last.fidget = h.fidget; if (fw) feed.now.push(fw);
}
/* ---- the hero, the version and the place: the playground's choice (kept while the page is open) ---- */
const PS = { id: null, version: 'new', place: 'yard', real: null, view: null, station: null, hud: [], lip: null, flown: false, over: [], ready: 'sword', away: false, stow: 'hip' };   // (view: the view the page had when the side course took its own, given back as it leaves; lip: the height of the lip he hangs from, kept while he pulls himself up from it; flown: he has taken the bars or the rope, and not yet landed: the yard's hold, below; station: the sign of the station he is at, for its how-to: stationAt; hud: the boxes the HUD's words took last frame, in its frame, [x0, y0, x1, y1]: no plate under them)
// (hud: the screen the band and the keys took last frame, [x0, y0, x1, y1]: the signs keep clear of it)   // (real: the hero the page had when it came in, given back as it leaves)
let PGH = null;   // the hero here, ED.hero while the playground is open: a copy of his save
/** is a body a person's (E.Humanoid)? The yard's poses, its captured clips and its bow, axe and rod are a person's */
const person = b => b instanceof E.Humanoid;
/* ---- the tools to judge motion by (docs/HANDOFF-MOVES.md, B12's first three). In both places: slow motion, and time
 * stopped and gone through a step at a time. In the yard's new version: the sheet, one move in the yard's four views
 * side by side at the game's own size (the engine's split screen with a view to each: game.splitScreen's views). Each
 * has a key (, . and /), a button of the touch bar whose word is what its next press does, and a line under the place's
 * label while it is on; the two that need no second press have a row of the menu too, which is where a pad finds them.
 * They are kept from the yard to the side course and over a start again (but for the stop), and end with the
 * playground ---- */
const TOOLS = { slow: false, held: false, go: false, steps: 0, sheet: false, keep: false, bones: 0, ring: false, shade: false };   // (bones: 0 off, 1 the skeleton and its lines, 2 the skeleton alone)
const SLOW_K = .3;   // (the Gallery's slow motion)
/** the game's speed as the tools have it, set where it differs: stopped (and whole for the one step asked for), slow, or
 *  its own again */
function toolSpeed() { const k = TOOLS.held ? (TOOLS.go ? 1 : 0) : TOOLS.slow ? SLOW_K : 1; if (SLOW.raw !== k) slowMoReset(k); }
/** the slow motion's key: slow, and back; while time is stopped it lets it run again, as slow as it was */
function toolSlow() { if (TOOLS.held) toolsRun(); else { TOOLS.slow = !TOOLS.slow; toolSpeed(); } sfx('select'); }
/** the step's key: the first press stops time, each later one lets one step of the game through (1/120 s, whole,
 *  whatever the slow motion: playKeys counts it and stops time again). Held down, the steps come twenty a second */
function toolStep() { if (TOOLS.held) TOOLS.go = true; else { TOOLS.held = true; TOOLS.go = false; TOOLS.steps = 0; sfx('select'); } toolSpeed(); }
/** the sheet on or off: the yard's four views side by side, each camera on him (sheetCams). The yard's new version
 *  alone: the moves to judge are its body's */
function toolSheet(on = !TOOLS.sheet) {
  if (on && (PS.place !== 'yard' || PS.version !== 'new')) { notify(W('tool.views_note'), '#bfe2ff', 2.5); return; }
  if (on && TOOLS.ring) toolRing(false);   // (the sheet shows the four at once: the ring gives way)
  TOOLS.sheet = on; game.splitScreen(on ? 4 : 0, { views: VIEW_IDS, layout: 'grid' }); game.cam.snap = true; if (on) sheetCams(true); sfx('select');
}
/* ---- the camera ring (docs/HANDOFF-MOVES.md, the bigger playground's second tool): O sends the yard's view round its
 * four (isometric, three-quarter, top-down, the brawler's), one every RING.every seconds of the game's time, and each
 * time round it has turned an eighth of a turn; B draws him as a black shape. On the figure eight drawn in the south
 * field, with the ring on and the stick let go, he runs the eight by himself (sprint held, he sprints it; the walk key,
 * he walks it), so the hands are free to judge. A move that reads in one view only is not done. The yard's, in both
 * versions (the side course has one view); the run is the new version's. ---- */
const RING = { t: 0, n: 0, view: null, yaw: 0, every: 2.5, u: 0, auto: false }, EIGHT = { x: 36 * T + 8, y: 32.5 * T, r: 44 };
/** a point of the figure eight, by how far round it (0..2, and on: the east loop first, north from the crossing and
 *  round by the east, then the west loop the same way from the crossing, so its way never breaks) */
const eightAt = u => { const R = EIGHT.r, k = ((u % 2) + 2) % 2, a = k < 1 ? Math.PI + k * 2 * Math.PI : -(k - 1) * 2 * Math.PI; return [EIGHT.x + (k < 1 ? R : -R) + R * Math.cos(a), EIGHT.y + R * Math.sin(a)]; };
/** the ring on or off. On, the view it had and its turn are kept, to be put back as it goes off */
function toolRing(on = !TOOLS.ring) {
  if (on && PS.place !== 'yard') { notify(W('tool.ring_note'), '#bfe2ff', 2.5); return; }
  if (on === TOOLS.ring) return;
  if (on) { if (TOOLS.sheet) toolSheet(false); RING.view = game.baseView.id; RING.yaw = game.yaw || 0; RING.t = 0; RING.n = Math.max(0, VIEW_IDS.indexOf(RING.view)); RING.auto = false; }
  else if (RING.view) { game.setView(RING.view); game.rotateView(RING.yaw - (game.yaw || 0)); RING.view = null; RING.auto = false; }
  TOOLS.ring = on; sfx('select');
}
/** a step of the ring: the next view when its time is up, and an eighth of a turn each time the four have been round */
function ringStep(dt) {
  if (!TOOLS.ring || PS.place !== 'yard' || !(dt > 0)) return;
  if ((RING.t += dt) < RING.every) return;
  RING.t = 0; RING.n++; game.setView(VIEW_IDS[RING.n % VIEW_IDS.length]); if (RING.n % VIEW_IDS.length === 0) game.rotateView(45);
}
/** the ring's run of the eight: what the yard's body is told this step while the ring is on, he is on the eight's
 *  ground and the stick is let go (null otherwise): a direction on the ground toward a point of the eight a little
 *  ahead of him, at a run, a sprint with its button held or a walk with the walk key */
function ringRun(I) {
  const mv = I.move(), near = Math.abs(mover.x - EIGHT.x) < 2 * EIGHT.r + 28 && Math.abs(mover.y - EIGHT.y) < EIGHT.r + 28;
  if (!TOOLS.ring || !near || Math.hypot(mv[0], mv[1]) > .2 || mover.crawling) { RING.auto = false; return null; }
  if (!RING.auto) { RING.auto = true; let best = 1e9; for (let i = 0; i < 200; i++) { const p = eightAt(i / 100), d = Math.hypot(p[0] - mover.x, p[1] - mover.y); if (d < best) { best = d; RING.u = i / 100; } } }   // (taken up where he stands nearest it)
  let p = eightAt(RING.u); for (let i = 0; i < 60 && Math.hypot(p[0] - mover.x, p[1] - mover.y) < 18; i++) p = eightAt(RING.u += .01);
  const dx = p[0] - mover.x, dy = p[1] - mover.y, d = Math.hypot(dx, dy) || 1, k = I.down('walk') ? .45 : 1;
  return { move: [dx / d * k, dy / d * k], sprint: I.down('sprint') ? 1 : 0, jump: I.down('jump'), jumpPressed: I.pressed('jump') };
}
/** the ring's line under the place's label while it is on: the view it shows and how far it has turned */
const ringLine = () => TOOLS.ring && PS.place === 'yard' ? W('tool.ring', { view: CAPS(game.view.label || game.view.id), yaw: Math.round((((game.yaw || 0) % 360) + 360) % 360) }) : null;
/** him drawn as a black shape, or in his own colours again */
function toolShade(on = !TOOLS.shade) { TOOLS.shade = on; sfx('select'); }
/** over a figure just drawn into an actor's own picture (r.actor's g, never the screen's: SHADE.screen is the frame's own,
 *  as each place's draw says it): every pixel of it black. shadeDraw: the same as a hero's drawExtra (20-hero.js drawHero) */
const SHADE = { screen: null };
const shadeOver = g => { if (!TOOLS.shade || !SHADE.screen || g === SHADE.screen || !g.canvas) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#000000'; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); };
const shadeDraw = g => shadeOver(g);
/* ---- starting again at once (the plan's bigger playground, its third tool): Y puts him back at the reset point of the station he is at, or was
 * last at, as START says he starts there: his breath (full, half, spent), his hearts (3, 2, 1: on the last he limps), his hands (empty, or a pot
 * lifted), and how he arrives (standing, or going the way the station faces at a walk, a run or a sprint until the stick is touched). Each is set
 * from the menu's START AS rows and none is played for. START.last: the last station he was at that has a reset point; go: his arrival, while it
 * lasts ({ a: the way, t: how long }); pot: the tool's own pot (the yard's three stay at their station) ---- */
const START = { breath: 0, hearts: 0, hands: 0, pace: 0, last: null, go: null, pot: null };
const START_N = { breath: 3, hearts: 3, hands: 2, pace: 4 }, START_BREATH = [1, .5, 0], START_PACE = [0, .45, 1, 1];
/** a START AS row's words: what it sets and to what */
const startRow = k => W('starts.' + k + '.' + START[k]);
/** the next choice of one of the four (k: 'breath', 'hearts', 'hands' or 'pace'), or the choice i */
function startAs(k, i) { if (!(k in START_N)) return; START[k] = i === undefined ? (START[k] + 1) % START_N[k] : E.clamp(i | 0, 0, START_N[k] - 1); sfx('select'); }
/** under the place's label, what he starts with that is not as a visit begins (the yard's new version) */
const startLine = () => { if (PS.place !== 'yard' || PS.version !== 'new') return null; const on = Object.keys(START_N).filter(k => START[k] > 0); return on.length ? W('tool.start', { how: on.map(startRow).join(', ') }) : null; };
/** back to the reset point of the station he is at, or was last at, as START says. -> true when he was put there */
function startAgain() {
  if (ED.mode !== 'playground') return false;
  const id = PS.station && spotOf(PS.station) ? PS.station : START.last;
  if (!id || !toSpot(id)) { notify(W('tool.again_note'), '#bfe2ff', 2.5); return false; }
  sfx('select'); START.go = null; START.last = id;
  if (PS.place !== 'yard') return true;   // (the side course: the reset point alone)
  if (START.pot && START.hands !== 1) START.pot.gone = 1e9;   // (the tool's pot is his only while he is started with it)
  mover.stamina = mover.staminaMax * START_BREATH[START.breath]; hp.n = 3 - START.hearts; if (hp.n <= 1) mover.limp = 1;
  if (START.hands === 1 && START.pot) { const q = START.pot, f = mover.facing; Object.assign(q, { x: mover.x + Math.cos(f) * 11, y: mover.y + Math.sin(f) * 11, z: mover.z, vx: 0, vy: 0, vz: 0, gone: 0, thrown: null, heldBy: null, landed: false }); mover.take(q); }
  if (START.pace > 0) { const a = mover.facing, v = [0, mover.run * .45, mover.run, mover.sprintSpeed][START.pace]; START.go = { a, t: 0 };   // (and he is at that pace on the step he is put there, his hands free: no run-up to play)
    if (!mover.holding) { mover.vx = Math.cos(a) * v; mover.vy = Math.sin(a) * v; if (START.pace === 3) mover.sprintK = 1; } }
  return true;
}
/** a step of the tool: the station to go back to is kept, his arrival's time counted, and the tool's pot, once broken, stays gone */
function startStep(dt) {
  if (PS.station && spotOf(PS.station)) START.last = PS.station;
  if (START.go) START.go.t += dt;
  const q = START.pot; if (q && q.gone > 0 && q.gone < 1e8) q.gone = 1e9;
}
/** his arrival: what the yard's body is told this step while it lasts (null otherwise): the way the station faces, at the pace chosen. The
 *  jump and the crouch are the player's all the while; a touch of the stick, four seconds, a hold, the water or a stop against something ends it */
function startRun(I) {
  const G = START.go; if (!G) return null; const mv = I.move();
  if (Math.hypot(mv[0], mv[1]) > .2 || G.t > 4 || mover.swimming || mover.hanging || mover.onLadder || mover.onPole || mover.downed || (G.t > .6 && !mover.lifting && mover.onGround && Math.hypot(mover.vx, mover.vy) < 6)) { START.go = null; return null; }
  const k = START_PACE[START.pace];
  return { move: [Math.cos(G.a) * k, Math.sin(G.a) * k], sprint: START.pace === 3 ? 1 : 0, jump: I.down('jump'), jumpPressed: I.pressed('jump'), crouch: I.down('crouch') };
}
/** time runs again, as slow as it was (the stop taken off: a way out of the place is a fade of the game's, in game time) */
function toolsRun() { TOOLS.held = TOOLS.go = false; toolSpeed(); }
/** the tools as a place comes in (the sheet again where it was on, time running) and as it goes (the game's own speed,
 *  one screen; all of them off where the playground itself is left: TOOLS.keep is the menu's, for a place of its own) */
function toolsEnter() { TOOLS.held = TOOLS.go = TOOLS.keep = false; TOOLS.steps = 0; ACTS.hold = null; RING.auto = false; if (PS.place !== 'yard') { TOOLS.ring = false; RING.view = null; } if (PS.place !== 'yard' || PS.version !== 'new') TOOLS.sheet = false; toolSpeed(); if (TOOLS.sheet) { game.splitScreen(4, { views: VIEW_IDS, layout: 'grid' }); sheetCams(true); } }
function toolsExit() { if (TOOLS.ring) toolRing(false); if (!TOOLS.keep) { TOOLS.slow = TOOLS.sheet = TOOLS.shade = false; TOOLS.bones = 0; } TOOLS.held = TOOLS.go = false; game.splitScreen(0); slowMoReset(1); }
/** what of a view of the sheet nothing stands over, [x0, y0, x1, y1] on the screen: the view, less the phone's edges,
 *  the touch bar across its top and the grid of touch buttons (its side or its top, whichever costs the view less) */
function sheetClear(v) {
  const F = UI.frame; let x0 = Math.max(v.x, F.l), y0 = Math.max(v.y, F.t), x1 = Math.min(v.x + v.w, game.W - F.r), y1 = Math.min(v.y + v.h, game.H - F.b);
  if (!TOUCH.el) return [x0, y0, x1, y1];
  if (F.barB > y0 && F.barB < y1 && F.barL < x1) y0 = F.barB;
  if (F.actT > 0 && F.actT < y1 && F.actL < x1 && F.actR > x0) {
    const side = F.actL - x0 > x1 - F.actR ? [x0, F.actL] : [F.actR, x1];   // (beside the grid: the wider side of it)
    if ((side[1] - side[0]) * (y1 - y0) >= (x1 - x0) * (F.actT - y0)) [x0, x1] = side; else y1 = F.actT;
  }
  return [x0, y0, x1, y1];
}
/** each view of the sheet looks at him, and he stands in the middle of what is clear of it. Where the yard's one camera
 *  follows six tenths of his height, a view of the sheet follows all of it: a quarter of the screen is too low to
 *  keep a jump off a hill's top in the picture otherwise, and a move judged is a move seen whole. And where the yard's
 *  camera eases after him, a view of the sheet holds him still and lets the yard go by: easing, the four trailed a
 *  slide down the hill by a third of their height, and time stopped on it showed three of them his head alone */
function sheetCams(snap) {
  for (const v of game.viewports) {
    const c = sheetClear(v); v.focus(mover.x, mover.y, 16 + Math.max(0, mover.z));
    v.cam.offset = [Math.round((c[0] + c[2]) / 2 - v.x - v.w / 2), Math.round((c[1] + c[3]) / 2 - v.y - v.h / 2)]; v.cam.smooth = 0; if (snap) v.cam.snap = true;
  }
}
/** the line under the place's label while a tool is on: time stopped and the steps gone through since (and how long
 *  they are), else the slow motion's share of full speed; null with neither */
const toolLine = () => TOOLS.held ? W('tool.held', { n: TOOLS.steps, ms: Math.round(TOOLS.steps * 1000 / 120) }) : TOOLS.slow ? W('tool.slow', { percent: Math.round(SLOW_K * 100) }) : null;
/* ---- the bench: any action of the engine's on the yard's body (docs/HANDOFF-MOVES.md, B2: what it asks of the
 * playground). The semicolon chooses one of E.ACTIONS (the engine's and any a game has added, by the engine's own
 * names), the apostrophe plays it on him, the backslash shows it a moment at a time. One that leaves the way to the
 * body's own step (a pose over it: hero.play's doing) plays wherever he stands free; one that moves the body along a
 * way of its own plays where the place gives it what it needs (ACT_PLACE: a ledge before him, an edge, a low wall, the
 * cliff under his hands, the sentry's back), and says what it needs where it does not. While one plays, a line under the
 * place's label names it, its beat and how far through the whole it is; with time stopped that is a move read a step
 * at a time. A moment is one of an action with a pose, held on the figure through the state's own words (act, actBeat,
 * actU: the start, the middle and the end of each beat in turn, then none) while he walks and the view turns under
 * it. The yard's new version alone; a button of the touch bar plays, and three rows of the menu do all three, which is
 * where a pad finds them ---- */
const ACTS = { i: 0, hold: null, no: null, at: -9 };   // (i: the one chosen; hold: the moment held; no: the line of the last refusal, until one plays; at: when it was last chosen, by the page's clock)
// the engine's reactions on the bench too (what #422 asks of the playground: the plan's B4), after the actions: one entry for each of
// E.REACTIONS (hurt, headHit, brace, jolt, land), named react and its name. Played, it is a call on his figure (rig.react: only to be seen), from
// the side chosen, and harder at each play: a flinch, a stagger, the whole of it. The bench's third control takes the next side
const REACT = { from: 0, hard: -1 }, REACT_FROM = [0, Math.PI / 2, -Math.PI, -Math.PI / 2], REACT_HARD = [.3, .6, 1];   // (from: ahead, his right, behind, his left, each from the way he faces; hard: the one last played, -1 before the first)
const reactNames = () => Object.keys(E.REACTIONS || {}).map(n => 'react' + n[0].toUpperCase() + n.slice(1));
/** the reaction a name of the bench's stands for ('reactHurt': 'hurt'), or null: an action */
const reactOf = name => { const i = reactNames().indexOf(name); return i < 0 ? null : Object.keys(E.REACTIONS)[i]; };
const actNames = () => [...Object.keys(E.ACTIONS), ...reactNames()];
/** play the reaction chosen on his figure, from the side chosen, the next harder each time. -> { name, from, hard }, or null with a
 *  notice: his figure has none (a body that is no person's) */
function reactPlay(id) {
  const no = () => { REACT.hard = -1; ACTS.no = 'tool.react_note'; notify(W('tool.react_note'), '#bfe2ff', 2.5); return null; };
  const hard = yrig && typeof yrig.react === 'function' ? REACT_HARD.map((k, i) => (REACT.hard + 1 + i) % REACT_HARD.length).find(i => yrig.react(reactOf(id), { k: REACT_HARD[i], from: REACT_FROM[REACT.from] })) : undefined;   // (one that answers no light touch, as a landing, goes on to the next harder)
  if (hard === undefined) return no();
  REACT.hard = hard; ACTS.hold = ACTS.no = null; if (mover) { mover.idle = 0; mover.fidget = null; }   // (it wakes him: a body left alone sits down and dozes, and lying it shows none)
  notify(W('tool.react', { name: id, from: W('reacts.from.' + REACT.from), hard: W('reacts.hard.' + hard) }), '#bfe2ff', 2); sfx('select');
  return { name: id, from: REACT.from, hard };
}
/** the next side a reaction comes from: ahead, his right, behind, his left. The next play begins light again */
function reactTurn() { REACT.from = (REACT.from + 1) % REACT_FROM.length; REACT.hard = -1; ACTS.at = game.real; notify(W('row.react_from', { from: W('reacts.from.' + REACT.from) }), '#bfe2ff', 2); sfx('select'); }
/** the action the bench has chosen, by the engine's name */
const actName = () => { const n = actNames(); return n[ACTS.i % n.length]; };
/** on to the next of them (the moment held is let go: it was the last one's) */
function actNext() { ACTS.i = (ACTS.i + 1) % actNames().length; ACTS.hold = null; ACTS.at = game.real; sfx('select'); }   // (its name on the bench's line for a moment, at once: a notice of the feed would wait its turn behind the last ones)
// what the place gives a move of the body where he stands, by its name: the options it plays with, or null where the
// place has none of it. The far side of a low wall is found as the engine's own run at one finds it
const ACT_PLACE = {
  roll: () => mover.onGround ? { dir: mover.facing, map } : null,
  getUp: () => mover.onGround ? {} : null,
  climbUp: () => { const to = mover.onGround && map.ledge(mover, mover.facing, { rise: 82 }); return to ? { to, map } : null; },
  hopDown: () => { const dr = mover.onGround && map.drop(mover, mover.facing); return dr ? { to: dr, map } : null; },
  climbJump: () => mover.wall ? { rise: 24, map } : null,
  takedown: () => mover.onGround && takeable() ? { other: sentry, aerial: mover.z > sentry.z + 20 } : null,
  vault: () => {
    const L = mover.onGround && map.ledge(mover, mover.facing, { rise: mover.vault }), st = E.HEIGHTS.step; if (!L) return null;
    for (let k = 2, c = Math.cos(L.facing), s = Math.sin(L.facing); k <= 30; k++) {
      const x = L.edge[0] + c * k, y = L.edge[1] + s * k; if (map.heightAt(x, y) > mover.z + st) continue;
      const tx = x + c * (mover.r + 1), ty = y + s * (mover.r + 1), g = map.groundAt(tx, ty, mover.r, mover.z + st);
      return g <= mover.z + st && map.standable(tx, ty, g, mover.r) ? { to: { x: tx, y: ty, z: g }, top: L.z, map } : null;
    }
    return null;
  }
};
const ACT_NEEDS = { climbUp: 'ledge', hopDown: 'edge', vault: 'wall', climbJump: 'cliff', takedown: 'sentry' };   // (the moves whose place has a line of its own, tool.act_needs.<what>; any other wants the ground under him)
/** play the chosen action on him now. -> the E.Action, or null with a notice of why not: he is busy with a thing or a
 *  move, what he is doing does not give way, or the place has not what a move of the body needs */
function actPlay() {
  if (PS.place !== 'yard' || PS.version !== 'new') { ACTS.no = 'tool.act_note'; notify(W('tool.act_note'), '#bfe2ff', 2.5); return null; }
  if (reactOf(actName())) return reactPlay(actName());
  const name = actName(), e = E.ACTIONS[name], no = id => { ACTS.no = id; notify(W(id, { name }), '#bfe2ff', 2.5); return null; };
  if (find || mover.holding || (mover.action && !mover.action.done)) return no('tool.act_busy');
  ACTS.hold = ACTS.no = null; let A = null;
  { const on = !e.at && (e.stay || e.loop) && mover.does(name); if (on) { on.cancel(); sfx('select'); return on; } }   // (one that stays or goes round, played again: put away)
  if (!e.at) A = mover.play(name);
  else {
    let o = null; try { o = name in ACT_PLACE ? ACT_PLACE[name]() : mover.onGround ? { map } : null; if (o) A = mover.play(name, o); } catch (err) { o = null; }   // (a move this page has no place for, played bare: the engine says what it lacks by throwing)
    if (!o) { const what = ACT_NEEDS[name]; ACTS.no = what ? 'tool.act_needs.' + what : 'tool.act_needs'; notify(what ? W('tool.act_needs.' + what, { name }) : W('tool.act_needs', { name }), '#bfe2ff', 2.5); return null; }
  }
  if (!A) return no('tool.act_busy');
  sfx('select'); return A;
}
/** the next moment of the chosen action held on his figure: each beat's start, middle and end in turn, then none. Of
 *  an action with a pose alone: a move of the body has no picture apart from the body's way (time stopped and stepped
 *  through shows it) */
function actMoment() {
  if (PS.place !== 'yard' || PS.version !== 'new') { notify(W('tool.act_note'), '#bfe2ff', 2.5); return; }
  if (reactOf(actName())) return reactTurn();   // (a reaction has no moment to hold: the control is its side's)
  const name = actName(), e = E.ACTIONS[name]; if (!e.pose) { ACTS.no = 'tool.act_no_pose'; notify(W('tool.act_no_pose', { name }), '#bfe2ff', 2.5); return; }
  const k = ACTS.hold ? ACTS.hold.k + 1 : 0; for (const A of actsOn()) if (A !== mover.action) A.cancel();
  ACTS.hold = k < e.beats.length * 3 ? { k, name, beat: e.beats[Math.floor(k / 3)][0], u: k % 3 / 2 } : null; sfx('select');
}
/** the swig of pgDrink, told by the action as that beat begins: in the yard, with a heart gone, it mends one */
function pgSip(body) { if (body === mover && PS.place === 'yard' && hp.n > 0 && hp.n < 3) { hp.n++; hp.t = .8; say(W('say.mended')); sfx('pickup'); } }
/** the bench's words of the figure's state while a moment is held (the yard's rigState takes them), else null */
const actState = () => ACTS.hold && E.ACTIONS[ACTS.hold.name] ? { act: ACTS.hold.name, actBeat: ACTS.hold.beat, actU: ACTS.hold.u, actSide: E.ACTIONS[ACTS.hold.name].side } : null;
/** every action on him now: his body's move if it is in one, then all he is doing beside it, in the table's order (several
 *  at once, where their masks share no joint: the plan's B3, mover.does) */
const actsOn = () => !mover ? [] : [mover.action && !mover.action.done ? mover.action : null, ...actNames().map(n => mover.does(n))].filter(Boolean);
/** the bench's line under the place's label: each action that plays on him (its beat, and how far through the whole it
 *  is), or the moment held, or for a moment the one just chosen; null with none of these */
function actLine() {
  if (PS.place !== 'yard' || PS.version !== 'new' || !mover) return null;
  const on = actsOn().filter(A => E.ACTIONS[A.name] === A.spec);
  if (on.length) return on.map(A => W('tool.act_on', { name: A.name, beat: A.beat, percent: Math.round((A.o.reverse ? 1 - A.u : A.u) * 100) })).join(' + ');
  return ACTS.hold ? W('tool.act_hold', { name: ACTS.hold.name, beat: ACTS.hold.beat, percent: Math.round(ACTS.hold.u * 100) }) : game.real - ACTS.at < 2.5 ? W('tool.act', { name: actName() }) : null;
}
/* ---- the skeleton, and what poses the figure (docs/HANDOFF-MOVES.md, B12: the next of its tools). X draws the
 * figure's skeleton over it, in the colours of the engine's own rig.debug (the left limbs dim, the right bright, the
 * trunk yellow, a white dot a joint), and under the place's label says what poses him this step: how far through
 * his stride he is (the gait's phase), and his layers with their weights, layer by layer (rig.layers(): the engine's
 * own names, E.Humanoid.LAYERS, which are no words). In both places and both versions, for a figure that is a
 * person's (the others have no such skeleton); in the sheet it is over him in every view. A second press leaves the
 * skeleton alone, without its lines, and a third takes it away. Under the layers, three numbers
 * that need no pixels (bonesStep): how far his worst limb is from its true length, how far a foot is under the ground,
 * and how long after a press his weight first shifted. The touch bar's BONES, and a row of the menu. What the engine
 * does not publish yet is not drawn or measured: the contacts and the locked feet come with the plan's B7 and B8 ---- */
const BONE_LINES = [['hipL', 'kneeL', '#2aa6c0'], ['kneeL', 'footL', '#2aa6c0'], ['hipR', 'kneeR', '#46f0ff'], ['kneeR', 'footR', '#46f0ff'], ['shL', 'elbowL', '#b04a98'], ['elbowL', 'handL', '#b04a98'],
  ['shR', 'elbowR', '#ff5ad1'], ['elbowR', 'handR', '#ff5ad1'], ['hipL', 'hipR', '#ffe45a'], ['shL', 'shR', '#ffe45a'], ['hipC', 'shC', '#ffe45a'], ['shC', 'head', '#ffe45a']];
/** the figure the tools judge here: the side course's, or the yard's (the hero's own in either version) */
const toolRig = () => PS.place === 'side' ? rig : yrig;
/** the skeleton's next state (the key's, the button's, the row's): on with its lines, then the skeleton alone (the lines
 *  are six rows of the label, and in the sheet they lie over the first view), then off; a body that is no person's says
 *  it has none */
function toolBones() {
  if (!TOOLS.bones && !person(toolRig())) { notify(W('tool.bones_note'), '#bfe2ff', 2.5); return; }
  if (!TOOLS.bones) Object.assign(MEAS, { limbs: 0, tl: 0, under: 0, tu: 0, press: null, watch: null });
  TOOLS.bones = (TOOLS.bones + 1) % 3; sfx('select');
}
/** draw a figure's skeleton into g: R the figure, at(p) the screen point of a point of its own frame (a joint) */
function bonesDraw(g, R, at) {
  const J = R.J, P = {}; if (!J) return;
  for (const [a, b] of BONE_LINES) for (const k of [a, b]) if (J[k] && !P[k]) P[k] = at(J[k]);
  for (const [a, b, c] of BONE_LINES) if (P[a] && P[b]) px.line(g, P[a][0], P[a][1], P[b][0], P[b][1], c);
  for (const k in P) px.dot(g, P[k][0], P[k][1], '#ffffff');
  if (R.o.weapon && J.handR && J.bladeDir) { const a = P.handR || at(J.handR), b = at(E.V3.add(J.handR, E.V3.mul(J.bladeDir, R.o.bladeLen))); px.line(g, a[0], a[1], b[0], b[1], '#ffffff'); }
}
const bonesW = w => w >= .995 && w < 1.005 ? '1' : w.toFixed(2).replace(/^0/, '');   // (a weight as the label writes it: 1, .63, 1.20)
// three numbers that need no pixels (the plan's B12: its checks), measured each step while the skeleton is on: how far the
// worst of his limbs is from its true length (limbs: units; each of the two bones of an arm or a leg against the figure's
// own lengths), how far a foot is under the ground he stands on (under: units, in the yard's new version, on his feet),
// each held at its worst for a second so that a spike can be read; and how long after a press his weight first shifted
// (press: { a: the action, ms }): the time in the game from a move's button, or the stick pushed from a stand, to the
// first step on which his hips or his chest have moved, his feet have left where they were or his speed has changed
const MEAS = { limbs: 0, tl: 0, under: 0, tu: 0, press: null, watch: null, push: 0 };
const LIMBS = [['hipL', 'kneeL', 'footL', 'legUpper', 'legLower'], ['hipR', 'kneeR', 'footR', 'legUpper', 'legLower'], ['shL', 'elbowL', 'handL', 'armUpper', 'armLower'], ['shR', 'elbowR', 'handR', 'armUpper', 'armLower']];
const PRESSES = { yard: ['jump', 'dodge', 'attack', 'crouch'], game: ['s0', 's1', 'dodge'], side: ['jump', 'attack', 'dash'] };
/** the measures' step (playKeys', with the keys: so it reads the figure as the step before left it). The figure is the
 *  place's (toolRig), the body its own; the ground under his feet is read in the yard's new version, off a ride and a seat */
function bonesStep(dt, I) {
  const R = toolRig(), B = PS.place === 'side' ? hero : mover; if (!TOOLS.bones || !B || !person(R) || !R.J || !(dt > 0)) return;
  const J = R.J, far = (a, b) => Math.hypot(J[a][0] - J[b][0], J[a][1] - J[b][1], J[a][2] - J[b][2]), ground = PS.place === 'yard' && PS.version === 'new' && !B.riding && !sitO[1] ? yardGround : null;
  let limbs = 0, under = 0;
  for (const [a, b, c, u, l] of LIMBS) if (J[a] && J[b] && J[c]) limbs = Math.max(limbs, Math.abs(far(a, b) - R.o[u]), Math.abs(far(b, c) - R.o[l]));
  if (ground && B.onGround && !B.action) for (const k of ['footL', 'footR']) { const o = R.worldOffset(J[k]); under = Math.max(under, ground(R.x + o[0], R.y + o[1]) - (R.z + o[2])); }
  if (limbs >= MEAS.limbs || (MEAS.tl -= dt) <= 0) { MEAS.limbs = limbs; MEAS.tl = 1; }
  if (under >= MEAS.under || (MEAS.tu -= dt) <= 0) { MEAS.under = under; MEAS.tu = 1; }
  const sp = Math.hypot(B.vx || 0, B.vy || 0), mv = I.move(), push = Math.hypot(mv[0], mv[1]), keys = PRESSES[PS.place === 'side' ? 'side' : PS.version === 'game' ? 'game' : 'yard'];
  const a = keys.find(q => I.pressed(q)) || (push > .5 && MEAS.push <= .5 && sp < 4 ? 'move' : null), w = MEAS.watch; MEAS.push = push;
  if (a) MEAS.watch = { a, t: 0, hip: J.hipC.slice(), sh: J.shC.slice(), z: B.z || 0, sp };
  else if (w) {
    const moved = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); w.t += dt;
    if (moved(J.hipC, w.hip) > .5 || moved(J.shC, w.sh) > .5 || Math.abs((B.z || 0) - w.z) > .5 || Math.abs(sp - w.sp) > 5) { MEAS.press = { a: w.a, ms: Math.round(w.t * 1000) }; MEAS.watch = null; }
    else if (w.t > .75) MEAS.watch = null;   // (nothing of him moved for it: a press that did nothing where he stands)
  }
}
/** the skeleton's lines under the place's label: his stride, then each layer that has something on, its names and
 *  their weights (the engine's names, not words), then the measures (bonesStep); [] with the tool off or a body that
 *  is no person's */
function bonesLines() {
  const R = TOOLS.bones === 1 ? toolRig() : null; if (!R || !person(R) || !R.layers) return [];
  const by = {}; for (const q of R.layers()) (by[q.layer] = by[q.layer] || []).push(q.name + ' ' + bonesW(q.w));
  const fit = PS.place === 'yard' && PS.version === 'new' ? W('tool.bones_fit', { limbs: MEAS.limbs.toFixed(2), under: MEAS.under.toFixed(1) }) : W('tool.bones_limbs', { limbs: MEAS.limbs.toFixed(2) });
  return [W('tool.bones', { percent: Math.round(((R.phase / (Math.PI * 2)) % 1 + 1) % 1 * 100) })].concat(E.Humanoid.LAYERS.filter(l => by[l]).map(l => CAPS(l + ': ' + by[l].join(', '))), fit, MEAS.press ? W('tool.bones_press', { ms: MEAS.press.ms }) : []);
}
/** the sheet's views named, each at the top of what is clear of it, the one the moves go by in gold (hud: the yard's,
 *  once over the four) */
function sheetNames(r) {
  r.overlay(g => { const f = HUD_in(g, r), F = UI.frame; try {
    if (UI.hideHud) return;
    for (const v of game.viewports) {
      const c = sheetClear(v), lab = !v.i && PS.hud[0] ? PS.hud[0][3] + 1 : 0, name = CAPS(v.view ? v.view.label : game.view.label);
      UI_say(g, name, c[0] - F.l + 4, Math.max(c[1] - F.t + 3, lab), v.view && v.view.id === game.baseView.id ? GOLD : '#c8c0d8', { font: 'tiny', shadow: '#05040a', outline: false });
    }
  } finally { HUD_out(g); } });
}
/* ---- what his hands have ready (docs/HANDOFF-MOVES.md, F1 and F2). One thing at a time: PS.ready, 'sword' or 'bow', and
 * PS.away, true while it is put away (the blade at his hip, no bow in his hand: the attack button draws it again and uses
 * it on the same press). A person's alone: the other bodies have one blow, and it is the attack button's. The quick slots
 * change it (slot1 to slot4 of the new version's keys: the d-pad's up, right, down and left, the number keys 1 to 4), and
 * the touch bar's button takes the next. Readying a thing never uses it, and nothing here is a move ---- */
const SLOT_THINGS = ['sword', 'bow', 'away', null];   // (what each slot readies: the third puts away, the fourth is empty)
const GESTURES = [['wave', 1.7], ['cheer', 1.3], ['hips', 0], ['kneel', 0], ['point', -1], ['shrug', -1], ['no', -1], ['handsUp', -1]];   // (the gestures' wheel: a held pose of the engine's each, and how long he holds it; 0: until he moves. -1: one of the engine's gestures (E.GESTURES, its section 11f: the plan's H1), played as its action, so he walks on under it)
// their pictures, nine pixels square: on the slots at the top of the screen and on the wheels
const THING_ART = (() => { const S = (rows, c) => E.sprite(rows, c), wood = { b: '#a8743a', s: '#efe6c8' }, man = { o: '#e8b890', c: '#e8e0f8' };
  return { sword: S(['.......ww', '......wW.', '.....wW..', '....wW...', '.h.wW....', '..hW.....', '..bh.....', '.b..h....', 'b........'], { w: '#f2f6fa', W: '#8a94a4', h: '#c9a66b', b: '#5a3620' }),
    bow: S(['...bbs...', '..b..s...', '.b...s...', '.b...s...', '.b...s...', '.b...s...', '.b...s...', '..b..s...', '...bbs...'], wood),
    away: S(['..o.o.o..', '..o.o.o..', 'o.o.o.o..', 'o.ooooo.o', 'o.ooooooo', '.ooooooo.', '.ooooooo.', '..ooooo..', '..ooooo..'], man),
    wave: S(['....o..c.', '....o.c..', '...ccc...', '..c.c....', '..c.c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    cheer: S(['.c..o..c.', '.c..o..c.', '..ccccc..', '....c....', '....c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    hips: S(['....o....', '....o....', '..ccccc..', '.c..c..c.', '..c.c.c..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    kneel: S(['....o....', '....o....', '...ccc...', '..c.c.c..', '....c....', '....cc...', '...c..c..', '...c..cc.', '..cc.....'], man),
    point: S(['....o....', '....o....', '...cccccc', '..c.c....', '..c.c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    shrug: S(['....o....', '....o....', '..ccccc..', '.c..c..c.', 'c...c...c', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    no: S(['.c.ooo.c.', 'c..ooo..c', '.c.ooo.c.', '....c....', '..ccccc..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    handsUp: S(['c...o...c', 'c...o...c', 'ccccccccc', '....c....', '....c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man) }; })();
/** what the attack button would use now: the thing a person has ready, the sword for any other body */
const thing = () => person(yrig) ? PS.ready : 'sword';
/** what the slots show as his: 'sword', 'bow', or 'away' with his hands free (null: a body with no slots) */
const readied = () => !person(yrig) ? null : PS.away ? 'away' : PS.ready;
/** ready a thing ('sword', 'bow') or put it away ('away'): the slots', the things' wheel's and the touch bar's. Its word
 *  rises; nothing is used */
function setReady(what) {
  if (!person(yrig)) return;
  if (what === 'away' && readied() === 'away') { PS.stow = PS.stow === 'back' ? 'hip' : 'back'; say(W('say.stow.' + PS.stow)); sfx('select'); return; }   // (put away again: where it is kept, his hip or his back)
  if (what === readied()) return;
  if (what === 'away') PS.away = true; else { PS.ready = what; PS.away = false; }
  coil.on = coil.armed = false; if (blade.busy && what !== 'sword') blade.cancel();   // (a cut half made is not finished with a bow)
  if (bladeAway() !== !!mover.sheathed) (bladeAway() ? mover.sheathe() : mover.unsheathe());   // (by his own hand, where his body can: bladeStep has the rest)
  say(W('say.ready.' + what)); sfx('select');
}
/** his blade is away: put away, or the bow is what he has ready */
const bladeAway = () => person(yrig) && (PS.away || PS.ready === 'bow');
/** where his blade is, each step (the plan's F11; the engine's section 19k: hero.sheathe and hero.unsheathe, actions of his right arm that
 *  his legs go on under). setReady plays them; this keeps the body's word (mover.sheathed, which his figure is drawn by) to what the yard
 *  holds wherever no action could say it: a body just made, a right hand that is full, a draw cut short. now: at once, whatever his hand is
 *  at, for what needs that hand on the same press: a cut, a block, a gesture. PS.stow, 'hip' or 'back', is where it is kept: the figure's own
 *  option, written here as it changes */
function bladeStep(now) {
  if (!mover || !yrig || !yrig.o) return;
  const where = person(yrig) && PS.stow === 'back' ? 'back' : undefined; if (yrig.o.stow !== where) yrig.o.stow = where;
  const want = bladeAway(), A = mover.does('sheathe'), B = mover.does('unsheathe'), wrong = want ? B : A, right = want ? A : B;
  if (wrong) wrong.cancel();                                            // (the other of the two is playing: it gives way)
  if (now && right) right.cancel();
  if (want !== !!mover.sheathed && (now || !right)) mover.sheathed = want;
}
// the two wheels (the engine's E.Wheel, made as the yard opens: their words are lines): the things' on the first slot's
// button held, the gestures' on the third's. gest: the gesture he is making ({ id, t, dur }), or null
let wheels = null, gest = null, stowTap = false;
const gestWord = id => W('gesture.' + (id === 'handsUp' ? 'hands_up' : id));   // (a gesture's name on the wheel and over him: a line's id has no capitals)
function makeWheels() {
  const art = id => (g, x, y) => px.sprite(g, THING_ART[id], x - 4, y - 4), keys = ['slot1', 'slot2', 'slot3', 'slot4'], look = { pick: GOLD, bg: '#1c1830', border: '#8a7aa8', sound: false };
  return { things: new E.Wheel(game, ['sword', 'bow', 'away'].map(id => ({ id, label: W('thing.' + id), icon: art(id) })), Object.assign({ hold: 'slot1', keys, title: W('wheel.things'), current: () => ['sword', 'bow', 'away'].indexOf(readied()) }, look)),
    gestures: new E.Wheel(game, GESTURES.map(([id]) => ({ id, label: gestWord(id), icon: art(id) })), Object.assign({ hold: 'slot3', keys, title: W('wheel.gestures') }, look)) };
}
const hideWheels = () => { if (wheels) { wheels.things.hide(); wheels.gestures.hide(); } };
/** a gesture from the wheel: a held pose where he stands, for its time or until he moves (nothing while his hands or his
 *  feet are busy) */
function startGesture(id) {
  if (!mover.onGround || find || hardT > 0 || blade.busy || guard || bow.st || !bladeFree()) return;
  bladeStep(true);   // (a hand still putting the blade away, or drawing it, is wanted now: the blade is where it was going)
  if (E.GESTURES[id]) {   // (one of the engine's: an action of his body's. One that stays, picked again, is let go)
    const on = mover.does(id); if (on && E.ACTIONS[id].stay) { on.cancel(); sfx('select'); return; }
    if (!mover.play(id)) return;
    gest = null; upF = mover.facing; say(gestWord(id)); sfx('select'); return;
  }
  gestQuit(); gest = { id, t: 0, dur: (GESTURES.find(q => q[0] === id) || [0, 1.5])[1] }; say(gestWord(id)); sfx('select');
}
/** the engine's gesture he is making (its name), or null; gestQuit lets go of it */
const gestOn = () => (mover && gestNames().find(n => mover.does(n))) || null;
function gestQuit() { for (const n of gestNames()) { const A = mover && mover.does(n); if (A) A.cancel(); } }
const gestNames = () => Object.keys(E.GESTURES).filter(n => E.ACTIONS[n] && E.ACTIONS[n].rank === 'gesture');   // (a table of another rank is no gesture of the wheel's: the hand to hand's four are work, and his hands being full does not end them)
let upF = 0;   // (the way he faced as his hands went up: he keeps his face that way and backs off under them)
/** what his point is at: the place of the sign of the station he is at, at his own shoulder's height (a level arm reads in every
 *  view; up at a sign over his head it reads as a hand put up), or null: straight ahead */
function pointAt() { const s = PS.place === 'yard' && PS.station && YARD_SIGNS.find(q => q[3] === PS.station); return s ? [s[0], s[1], mover.z + (yrig.J && yrig.J.head ? yrig.J.head[2] * (yrig.o.size || 1) : 24)] : null; }
/** the quick slots and the two wheels, each step of the new version (a person's): a slot's press readies its thing on the
 *  press (the tap: rule 1 of feel); its button held on opens a wheel, which takes the slots' presses for its own entries
 *  until it is let go, while he moves on by the stick. One wheel at a time */
function readyStep(I) {
  if (!wheels || !person(yrig)) return;
  const A = wheels.things, B = wheels.gestures; let got = null, made = null;
  if (B.open) made = B.update(); else { got = A.update(); if (!A.open) made = B.update(); }
  if (got) setReady(got.id);
  if (made) startGesture(made.id);
  SLOT_THINGS.forEach((t, i) => { if (!I.pressed('slot' + (i + 1))) return; if (t === 'away' && readied() === 'away') stowTap = true; else if (t) setReady(t); else { say(W('say.slot_empty'), true); sfx('bump'); } });
  if (stowTap) { if (A.open || B.open) stowTap = false; else if (!I.down('slot3')) { stowTap = false; setReady('away'); } }   // (the third slot tapped while the blade is away moves it, hip or back, as the tap ends: held on, it is the gestures' wheel, and the blade stays where it is)
  if (I.pressed('pgReady')) {                                          // the touch button: the wheel of his things, at a second tap the wheel of his gestures, at a third neither
    if (A.open) { A.hide(); wheelBeside(B); B.show(); } else if (B.open) B.hide(); else { wheelBeside(A); A.show(); }
    sfx('select');
  } else if (!A.open && !B.open && !byTouch()) A.x = A.y = B.x = B.y = 'center';   // (held open by a key or a pad's button, a wheel stands in the screen's middle)
}
/** by touch a wheel stands beside the buttons, in the thumb's reach: left of them (right, for a left hand's layout) where
 *  the screen has the room, else over them; never under them, where a button would take its taps */
function wheelBeside(w) {
  const a = TOUCH.el && TOUCH.el.querySelector('.ed-touch-actions'), rc = canvas.getBoundingClientRect(), sc = game.screen;
  w.x = w.y = 'center'; if (!a || !(rc.width > 0 && rc.height > 0)) return;
  const q = a.getBoundingClientRect(), sx = v => (v - rc.left) / rc.width * sc.W, sy = v => (v - rc.top) / rc.height * sc.H, left = CONTROL.handed === 'left';
  const e = w.items.map((it, i) => w.entryAt(i)), mx = e.reduce((n, p) => n + p[0], 0) / e.length, my = e.reduce((n, p) => n + p[1], 0) / e.length;
  const m = Math.max(...e.map(p => Math.hypot(p[0] - mx, p[1] - my))) + 26 * sc.W / rc.width + 3;   // (how far it reaches from its middle: its ring, and an entry's own half, a thumb's and a little)
  const room = left ? sc.W - sx(q.right) : sx(q.left);
  if (room >= 2 * m + sc.W * .3) { w.x = left ? sx(q.right) + m : sx(q.left) - m; w.y = sy((q.top + q.bottom) / 2); }   // (beside them, clear of the stick's third of the screen)
  else { w.x = sx((q.left + q.right) / 2); w.y = sy(q.top) - m; }
}
/* SPRINT AT THE STICK'S RIM (the plan's F6), each step of the new version: by touch with the assists on, the stick pushed
 * past nine tenths holds the sprint action as its button would (not with the rod out: there the button is the cast).
 * Told to end (the yard left), it lets go */
let rimOn = false, rimI = null;   // (rimI: the input whose sprint it holds)
function rimStep(I, end) {
  const rim = !end && rimSprints() && !find && I.stickOn && Math.hypot(I.stick[0], I.stick[1]) > .9;
  if (rim !== rimOn) { rimOn = rim; (rimI = I || rimI).hold('sprint', rim); }
}
/* THE RIGHT STICK'S ORDER (the plan's F4), each step of the new version. An open wheel has it (the wheel reads it
 * itself). Else, the bow drawn, it aims, and so does the mouse where it aimed last (game.aimAngle: aimA, the way the
 * arrow will go, or null: the way he faces; a mouse left lying over the yard since before the draw, no button of it
 * down, aims nothing: the keys' player shoots the way he faces, as before). Else a push of it to a side turns the view
 * a step, the keys' own turn ([ and ]): a tap of the game's camLeft or camRight, which the scene reads on the next step;
 * held, it turns on. A push begun for a wheel or an aim turns nothing until the stick has been back in the middle */
let aimA = null, aimT = null, stickFree = true;   // (aimT: when this draw began, by the input's clock)
function stickStep(I) {
  const open = !!wheels && (wheels.things.open || wheels.gestures.open), drawn = bow.st === 'draw';
  aimT = drawn ? aimT === null ? I.clock : aimT : null;
  aimA = !open && drawn && person(yrig) ? game.aimAngle(mover, { since: aimT }) : null;
  const turn = I.down('pgTurnL') ? 'L' : I.down('pgTurnR') ? 'R' : '';
  if (open || drawn) stickFree = false;
  else if (!turn) stickFree = true;
  else if (stickFree && I.repeat('pgTurn' + turn, .45, .3)) I.tap(turn === 'L' ? 'camLeft' : 'camRight');   // (at once, then after a moment, then on)
}
/** the hero for the playground: the character's own, from his save (a copy: nothing done here is saved). In the new
 *  version a person's sword hand can also hold a bow, an axe and a rod (the 'swordbow' weapon draws them), and he plays
 *  the yard's captured clips */
function heroFor(id) {
  const h = loadHeroOrNew(id), b = h.rig;
  if ((PS.version === 'new' || PS.place === 'side') && person(b)) {
    if (b.o.weapon === 'sword') b.o.weapon = 'swordbow';
    if (CLIPS && characterOf(h).clips !== false) Mocap.drive(b, CLIPS);
  }
  return h;
}
/** the hero id in the playground, where the last one stood, and his body for the place's code (rig on the side course,
 *  yrig in the yard) and its clip player (RC) */
function setHero(id) {
  const was = PGH, h = heroFor(CHARACTERS[id] ? id : CHAR.selected);
  if (was) { h.x = was.x; h.y = was.y; h.z = was.z || 0; h.facing = h.aim = was.facing; }
  PS.id = h.character; PGH = ED.hero = h;
  RC = (PS.version === 'new' || PS.place === 'side') && person(h.rig) && CLIPS && characterOf(h).clips !== false ? h.rig.clips : null;
  if (PS.place === 'side') rig = h.rig;
  else { yrig = h.rig; yrig.bow = bow; yrig.coilK = 0; find = null; PS.lip = null; PS.flown = false; gest = null; hideWheels(); }
}
/** the next hero (the playable characters in their order) */
function nextHero() { const ids = Object.keys(CHARACTERS), i = ids.indexOf(PS.id); setHero(ids[(i + 1) % ids.length]); sfx('select'); pgNote(); }
/** the yard's other version, from where he stands: the game's hero code on open ground (he climbs nothing), with the
 *  training dummies, or a fresh E.Mover where the game's hero was. The side course has the new version only */
function setVersion(v) {
  if (PS.place !== 'yard') { notify(W('version.side_note'), '#bfe2ff', 2.5); return; }
  if (v === PS.version) return;
  if (TOOLS.sheet) toolSheet(false);   // (the sheet is the new version's)
  handQuit(); for (const t of [...pots, ...carries, ...slimes]) if (t.heldBy) { t.heldBy = null; t.thrown = null; }   // (what he held is let go where it is)
  const at = v === 'game' ? groundNear(mover.x, mover.y) : [PGH.x, PGH.y], f = v === 'game' ? mover.facing : PGH.facing;
  PS.version = v; PGH.x = at[0]; PGH.y = at[1]; PGH.z = 0; PGH.facing = f;
  find = null; lockOn = false; guard = false; Object.assign(bow, { st: null, up: 0, out: 0, k: 0, pk: 0, p: 0, fp: 0, nock: false }); arrows = []; coil.on = coil.armed = false; hardT = 0; if (useBtn) useBtn.update(0, mover, null);   // (the use button lets go of what it had: the other version has its own)
  setHero(PS.id);
  mover = makeMover(at[0], at[1], f);
  ED.foes.length = 0; ED.corpses.length = 0; if (v === 'game') dummies();
  game.input.use(v === 'game' ? gameInput() : NEW_INPUT); syncTouchControls(true);
  pgNote(); sfx('confirm');
}
/** a place's way in (the yard's and the side course's enter): the mode, the hero the address or the last visit names,
 *  the version, the keys and the touch bar */
function playEnter(place, data = {}) {
  PS.place = place; ED.mode = 'playground'; UI.closeAll(); BUS.clear('level');
  PS.real = ED.hero || null; PGH = null;
  if (data.version === 'game' || data.version === 'new') PS.version = data.version;
  setHero(data.hero && CHARACTERS[data.hero] ? data.hero : PS.id || CHAR.selected);
  game.input.use(place === 'side' ? SIDE_INPUT : PS.version === 'game' ? gameInput() : NEW_INPUT); syncTouchControls(true);
  PS.station = null; showCard(W('place.' + place), W('title'), null, 2.6);   // (the game's level card, as a depth's: the place, PLAYGROUND over it; the hero and the version are the label's)
  toolsEnter();   // (the tools to judge by: the slow motion and the sheet as they were, time running)
}
/** and its way out: the hero the page had, and the player's own keys again, as the game applies them (61-controls.js
 *  applyControls: the keys chosen in Settings > Controls, the keyboard's halves, and the touch layer set again) */
function playExit() { toolsExit(); ED.hero = PS.real; PS.real = null; PGH = null; RC = null; applyControls(false); }
/** the playground's own keys, in either place and version: the menu (Esc, Options, the bar's MENU: the game's pause
 *  panel with the playground's rows, pauseRows), the next hero, the other version. -> true when this step is done with */
function playKeys(dt) {
  const I = game.input;
  if (TOOLS.go && dt > 0) { TOOLS.go = false; TOOLS.steps++; toolSpeed(); }   // (this is the step that was asked for: after it time stands again)
  bonesStep(dt, I); ringStep(dt);
  if (PGH && PS.place === 'yard') { if (TOOLS.shade && !PGH.drawExtra) PGH.drawExtra = shadeDraw; else if (!TOOLS.shade && PGH.drawExtra === shadeDraw) PGH.drawExtra = undefined; }   // (the black shape on the hero the world draws: his drawExtra, while no move of the game's has one of its own on him)
  if (I.pressed('pause')) { hideWheels(); UI.open('pause'); return true; }   // (a wheel open as the menu comes up closes with no pick)
  if (I.pressed('pgHero')) nextHero();
  if (I.pressed('pgVersion')) setVersion(PS.version === 'new' ? 'game' : 'new');
  if (I.pressed('pgSlow')) toolSlow();
  if (I.repeat('pgStep', .35, .05)) toolStep();
  if (I.pressed('pgViews')) toolSheet();
  if (I.pressed('pgActNext')) actNext();
  if (I.pressed('pgAct')) actPlay();
  if (I.pressed('pgActMoment')) actMoment();
  if (I.pressed('pgBones')) toolBones();
  if (I.pressed('pgRing')) toolRing();
  if (I.pressed('pgShade')) toolShade();
  if (I.pressed('pgAgain')) startAgain();
  if (PS.sub && !UI.isOpen('pause')) PS.sub = null;   // (the menu shut: its next opening is its own rows again)
  if (TOUCH.el) { touchWord('pgSlow', toolWord('slow')); touchWord('pgStep', toolWord('stop')); touchWord('pgViews', toolWord('views4')); touchWord('pgBones', toolWord('bones')); }   // (a tool's button says what its next press does)
  return false;
}
/** a tool's word now, for its button, its legend slot and its row: what its next press does ('slow': slow, normal or,
 *  time stopped, run; 'stop': stop or step; 'views4': 4 views or 1 view; 'bones': bones, no lines or no bones) */
const toolWord = id => id === 'slow' ? (TOOLS.held ? 'run' : TOOLS.slow ? 'normal' : 'slow') : id === 'stop' ? (TOOLS.held ? 'step' : 'stop') : id === 'bones' ? ['bones', 'bones_only', 'bones_off'][TOOLS.bones] : TOOLS.sheet ? 'view1' : 'views4';
// the keys. Each version's are its own, and the playground's two are in every one: N or R3 the next hero, G or the
// touchpad's click the other version (a pad with no touchpad has the menu's rows; in the game version R3 is also the
// portal and the touchpad the map: neither does anything here). They left the d-pad for the quick slots (F2): its right
// and its down walked the hero on the side course and switched him too. pgReady has no key: it is the touch bar's button
// that takes the next thing to hand. The tools to judge by have the comma (slow motion), the full stop (stop, then a
// step a press) and the slash (the four views): three keys in a row that nothing here used, and no button of a pad, which
// has none left (its menu's rows). The bench has the three keys to their right on the row above: the semicolon (the
// next action), the apostrophe (play it) and the backslash (a moment of it); the brackets beside them are the camera's
// turn. The skeleton has X, which neither version used. Emberdeep reads its camera, sound and HUD keys in every scene (90-scenes.js), so
// the new version and the side course keep those of them that fit (the side course turns no view)
const PG_KEYS = { pgHero: ['KeyN', 'Pad11'], pgVersion: ['KeyG', 'Pad17'], pgReady: [], pgSlow: ['Comma'], pgStep: ['Period'], pgViews: ['Slash'], pgActNext: ['Semicolon'], pgAct: ['Quote'], pgActMoment: ['Backslash'], pgBones: ['KeyX'], pgRing: ['KeyO'], pgShade: ['KeyB'], pgAgain: ['KeyY'] };
const keep = ids => Object.fromEntries(ids.map(a => [a, INPUT[a]]));
const MENU_KEYS = ['menuUp', 'menuDown', 'menuLeft', 'menuRight', 'click', 'rclick', 'alt', 'pagePrev', 'pageNext', 'panelPrev', 'panelNext', 'camIn', 'camOut', 'camReset', 'mute', 'hud'];
/** the game version's: the player's own (00-core.js INPUT with the keys chosen in Settings > Controls, as 61-controls.js
 *  applyControls builds them) and the playground's two. Made each time the version is turned to: the player may have
 *  chosen other keys since */
const gameInput = () => { const m = Object.assign({}, INPUT, PG_KEYS); for (const [a] of CONTROL_ACTIONS) m[a] = actionCodes(a); return m; };
/** the new version's: the engine's third-person ones with its quick slots (E.Input.slots: the d-pad's four are slot1 to
 *  slot4, beside the number keys 1 to 4, and no moves; the game's own menu keys keep the d-pad in a panel), less the use,
 *  the map and the block, which the yard does its own way; the yard's twirl, pull, walk and lock, the game's menus,
 *  camera, sound and HUD keys (V and the pad's Create change the view), and the playground's. Esc or Options goes back:
 *  ○ is a move here */
const NEW_INPUT = (({ interact, use, map: m, block, ...k }) => Object.assign(keep(MENU_KEYS), k, { jump: k.jump, crouch: k.crouch, attack: k.attack, dodge: k.dodge, sprint: k.sprint, slot1: k.slot1, slot2: k.slot2, slot3: k.slot3, slot4: k.slot4,
  interact: ['KeyE', 'Pad3'], twirl: ['KeyT', 'Mouse2'], pull: ['KeyF', 'KeyK', 'Pad4'],
  walk: ['AltLeft', 'KeyQ'], lock: ['KeyR', 'Pad6'], camView: ['KeyV', 'Pad8'], camLeft: INPUT.camLeft, camRight: INPUT.camRight, pgTurnL: ['PadRAxisLeft'], pgTurnR: ['PadRAxisRight'], pause: ['Escape', 'Pad9'], cancel: ['Escape'] }, PG_KEYS))(E.Input.slots(E.Input.THIRDPERSON));   // (pgTurnL, pgTurnR: the right stick pushed to a side, which turns the view: stickStep)
/** the side course's: the engine's platformer ones and the twirl (V too: there is no view to change from the side) */
const SIDE_INPUT = (({ skill, ...k }) => Object.assign(keep(MENU_KEYS), k, { jump: k.jump, attack: [...k.attack, 'KeyE', 'Pad3'], dash: k.dash, camView: [], camLeft: [], camRight: [], twirl: ['KeyT', 'KeyV', 'Mouse2'], pause: ['Escape', 'Pad9'], cancel: ['Escape'] }, PG_KEYS))(E.Input.PLATFORMER);
/** what the touch layer (61-controls.js syncTouchControls) shows here: the version's buttons (null: the game's own)
 *  and the bar (BACK, HERO, GAME / NEW, and the view in the yard), and a key that changes with them */
function touchSet() {
  const bar = [['pause', TX('controls.button.menu')], ['pgHero', TX('playground.button.hero')]];
  if (PS.place === 'yard') bar.push(['pgVersion', TX('playground.button.' + (PS.version === 'new' ? 'game' : 'new'))], ['camView', TX('playground.button.view')]);
  bar.push(['pgSlow', TX('playground.button.' + toolWord('slow'))], ['pgStep', TX('playground.button.' + toolWord('stop'))], ['pgBones', TX('playground.button.' + toolWord('bones'))]);   // (the tools to judge by: their words change in place, playKeys)
  if (PS.place === 'yard' && PS.version === 'new') bar.push(['pgViews', TX('playground.button.' + toolWord('views4'))], ['pgAct', TX('playground.button.act')]);   // (and the bench's: play the action chosen, which the menu's row chooses)
  const slots = PS.place === 'yard' && PS.version === 'new' && !!PGH && person(PGH.rig);   // (a person's quick slots by touch: a ninth button, in the corner, that opens the wheel of his things)
  const acts = PS.place === 'side' ? [['jump', 'jump'], ['attack', 'grab'], ['dash', hero && hero.dash > 0 ? 'dash' : 'dive'], ['twirl', 'twirl']]   // (the dash button dives, and dashes where the body has a dash of its own: the dash's station)
    : PS.version === 'game' ? null : [['pull', 'block'], ['lock', 'lock'], ['interact', 'use'], ['crouch', 'crouch'], ['dodge', 'roll'], ['sprint', 'sprint'], ['attack', 'sword'], ['jump', 'jump']].concat(slots ? [['pgReady', 'things']] : []);
  return { acts: acts && acts.map(([a, id]) => [a, TX('playground.button.' + id)]), bar, key: PS.place + ':' + PS.version + (slots ? ':slots' : '') };
}
/** a touch button's word where he stands (the new version's: the use button says what it does, the sprint button what
 *  the trigger does with the rod or the bow, the pull button whether it blocks); the layer keeps its place */
function touchWord(a, id) {
  const b = TOUCH.el && TOUCH.el.querySelector('[data-act="' + a + '"]');
  if (b && b.dataset.pgw !== id) { b.dataset.pgw = id; b.textContent = TX('playground.button.' + id); touchFit(b); }
}
/** a touch button there or not, its place kept (hidden under a finger, it is let go) */
function touchShown(a, on) {
  const b = TOUCH.el && TOUCH.el.querySelector('[data-act="' + a + '"]'), want = on ? '' : 'hidden';
  if (!b || b.style.visibility === want) return;
  b.style.visibility = want; if (!on && b.classList.contains('on')) { b.classList.remove('on'); game.input.release('Act:' + a); }
}

/* ---- the HUD (D262): Emberdeep's own parts. Top left the game's place label (the place in gold; the hero and the
 * version in grey, the switches' keys in its brackets where the foot has no legend), his hearts and breath top right
 * (under the touch bar), the word of the move just made, the level card on the way into a place; at the foot the
 * title legend's band (the body's actions and the playground's keys, a key and a word each from the live bindings of the
 * device in use, in slots that keep their places), with the game's interaction prompt over it, or how to do the move of
 * the station he is at. The "as in the game" version keeps the game's own HUD under its label. Every word a line
 * (93-playground.lines.json); by touch no legend (the buttons name themselves); H hides it all, as it hides the game's */
const HINTS = {
  yard: [[['move'], ['jump', 'jump'], ['interact', 'use'], ['attack', 'sword'], ['dodge', 'roll'], ['crouch', 'crouch'], ['sprint', 'sprint']],
    [['pgHero', 'hero'], ['pgVersion', 'version'], ['camView', 'view'], ['pgSlow', 'slow'], ['pgStep', 'stop'], ['pgViews', 'views4'], ['pgAct', 'act'], ['pgBones', 'bones'], ['pause', 'menu']]],
  side: [[['move'], ['jump', 'jump'], ['attack', 'grab'], ['dash', 'dive'], ['down', 'crouch']], [['pgHero', 'hero'], ['pgSlow', 'slow'], ['pgStep', 'stop'], ['pgBones', 'bones'], ['pause', 'menu']]]
};
// a slot's words, the widest of which sets its width (so a word that changes moves nothing beside it)
const HINT_WORDS = { slow: ['slow', 'normal', 'run'], stop: ['stop', 'step'], views4: ['views4', 'view1'], bones: ['bones', 'bones_only', 'bones_off'], jump: ['jump', 'climb', 'let_go'], crouch: ['crouch', 'drop', 'roll'], use: ['use', 'throw', 'reel', 'put_down', 'give', 'take_back'], sword: ['sword', 'throw', 'bow'], grab: ['grab', 'throw'], sprint: ['sprint', 'cast'], dive: ['dive', 'dash'] };
/** a slot's word now: what its button does while a state lasts (hanging, holding a thing, on a rope, a pole or the bars,
 *  fishing), else its own; never for a moment in the air */
function hintWord(a, id) {
  if (a === 'pgSlow' || a === 'pgStep' || a === 'pgViews' || a === 'pgBones') return toolWord(id);   // (a tool's key: what its next press does)
  const B = PS.place === 'side' ? hero : mover; if (!B) return id;
  if ((B.hanging || B.wall) && a === 'jump') return 'climb';
  if ((B.hanging || B.wall) && (a === 'crouch' || a === 'down')) return 'drop';
  if ((B.onRail || B.onRope || B.onBars || B.onPole || B.swinging || B.gliding) && a === 'jump') return 'let_go';
  if (PS.place === 'side') {   // (the east stations: on a ladder jump lets go; where the body has a dash of its own the dash button dashes; where it has momentum down rolls)
    if (B.climbing && a === 'jump') return 'let_go';
    if (B.dash > 0 && a === 'dash') return 'dash';
    if (sideWas.rolls && a === 'down') return 'roll';
  }
  if (B.holding && (a === 'interact' || a === 'attack')) return a === 'interact' && PS.place === 'yard' && inReach() === vill ? 'give' : a === 'interact' && B.holding.carry === 'hand' ? 'put_down' : 'throw';
  if (PS.place === 'yard' && a === 'interact' && vill && vill.has && inReach() === vill && handy()) return 'take_back';
  if (PS.place === 'yard' && find && find.what === ROD && find.ph === 1) { if (a === 'interact') return 'reel'; if (a === 'sprint') return 'cast'; }
  if (PS.place === 'yard' && a === 'attack' && thing() === 'bow') return 'bow';   // (the attack button is what his hands have ready)
  return id;
}
/** a key as the title legend names it: its label for the device in use, the short one for a long name */
const hintKey = (a, dev) => { const l = keyLabel(a, false, dev); return l.length > 6 ? keyLabel(a, true, dev) : l; };
/** by touch with the touch assists on (Settings; on at first), in the yard's new version: sprint is the stick pushed to
 *  its rim, and the SPRINT button shows only for the rod. With the assists off the button is there, as before: a touch
 *  screen adds to how the yard plays and changes nothing of it (docs/CONTROLS.md; the plan's F6) */
const rimSprints = () => PS.place === 'yard' && PS.version === 'new' && !!game.input.assist;
/** the touch button's own word for an action, in capitals (the version's buttons: touchSet), or the stick's way */
function touchWordOf(a) {
  if (a === 'up' || a === 'down') return W('touch.' + a);
  if (a === 'sprint' && rimSprints()) return W('touch.rim');
  const s = touchSet(), hit = s.acts && s.acts.find(q => q[0] === a);
  return hit ? CAPS(hit[1]) : '';
}
/** a line's {key:action} tags as the prompt names keys: in brackets ('[C]', a pad's '[B]'), by touch the touch button's
 *  own word ('[CROUCH]'); a key the device has none for is left out with its brackets */
function keysIn(s) {
  const dev = ctlDevice(), touch = dev === 'touch';
  return ISO_RUN(String(s).replace(/\{key:(\w+)\}/g, (t, a) => { const k = touch ? touchWordOf(a) : keyLabel(a, false, dev); return k ? '[' + ISO(k) + ']' : ''; }));
}
/** the legend at the foot: the title's band, two rows of a key and a word (more where a long language needs them), each
 *  in its slot, a word that has changed in gold. -> the band's top (H: none: by touch, and in the game version) */
function pgLegend(g, W0, H) {
  const dev = ctlDevice(); if (dev === 'touch' || (PS.place === 'yard' && PS.version === 'game')) return H;
  const f = UI_tf({ align: 'center', outline: false }), gap = E.font.width('   ', f), room = W0 - 12, rows = [];
  const unit = (a, id) => a === 'move' ? ISO_RUN(CAPS(TX(dev === 'gamepad' ? 'title.legend.left_stick' : 'title.legend.move')).replace(/\{key:(\w+)\}/g, (t, b) => ISO(hintKey(b, dev))))
    : hintKey(a, dev) ? ISO_RUN(ISO(hintKey(a, dev)) + ' ' + W('hint.' + id)) : '';
  for (const line of HINTS[PS.place]) {
    let cur = [], w = 0;
    for (const [a, id] of line) {
      const now = id ? hintWord(a, id) : null, txt = unit(a, now); if (!txt) continue;
      const u = { txt, lit: !!id && now !== id, w: Math.max(...(HINT_WORDS[id] || [id]).map(i => E.font.width(unit(a, i), f))) };
      if (cur.length && w + gap + u.w > room) { rows.push(cur); cur = []; w = 0; }
      w += (cur.length ? gap : 0) + u.w; cur.push(u);
    }
    if (cur.length) rows.push(cur);
  }
  const lh = UI_lh(f.font ? 7 : 9, f), bh = rows.length * lh + (f.font ? 7 : 5), top = H - bh, rtl = E.lang.dir === 'rtl';
  px.blend(g, .7, 'normal', () => px.rect(g, 0, top, W0, bh + UI.frame.b, '#05040a')); PS.hud.push([0, top, W0, H]);
  rows.forEach((row, i) => {
    let x = Math.round(W0 / 2 - (row.reduce((s, u) => s + u.w, 0) + gap * (row.length - 1)) / 2);
    for (const u of rtl ? row.slice().reverse() : row) { UI_say(g, u.txt, x + u.w / 2, top + 4 + i * lh, u.lit ? GOLD : '#b8b0d0', f); x += u.w + gap; }
  });
  return top;
}
/** what the use button would do now, the prompt's line id (prompt.*), or null */
function usePrompt() {
  if (PS.place === 'side') return hero.holding ? 'side.throw' : crates.some(c => !c.heldBy && Math.abs(c.x - hero.x) < 20 && Math.abs(c.z - hero.z) < 12) ? 'side.crate' : null;
  if (mover.holding) return inReach() === vill ? 'give' : mover.holding.carry === 'hand' ? 'put_down' : 'throw';
  if (find) return find.what === ROD && find.ph === 1 ? (find.s === 'out' ? 'reel' : 'cast') : find.what === bench && find.ph === 1 ? 'stand' : null;
  const T = useBtn && useBtn.thing; return T ? (T === vill && vill.has && handy() ? 'take_back' : (useHow.get(T) || LOOSE).id) : null;   // (the one thing the button has: E.Use; the villager with the lantern in his hand, and near enough: it is taken back)
}
// the stations whose move a line teaches (howto.<place>.<id>, and .1, .2... where it has several, shown in turn)
const HOWTO = { yard: { monkey_bars: 1, raft: 1, rope_swing: 3, ledge_jump: 1, lift: 1, zip_line: 1, poles: 1, beam: 1, crates: 1, slimes: 5, shallows: 1, steps: 1, vault: 1, terrace: 1, roof: 3, bank: 3, cliff: 2, glide: 2, fan: 1, bonk: 4, grass: 1, drops: 4, hills: 3, slide: 5, lip: 1, rink: 3, icehill: 1, mud: 1, oil: 1, gap: 1, climbdown: 1, takedown: 2, blocks: 1, grip: 4, ladders: 3, measure: 3, ring: 3, kerb: 2, wire: 2, coals: 3, log: 3, gestures: 3, drill: 3, beams: 5, dive: 3, carry: 4, wind: 3, belt: 2, current: 2, sidle: 3, squeeze: 2 },
  side: { jumps: 1, ledge: 1, pound_it: 1, carry: 4, swim: 1, rope_bars: 1, swing_up: 1, wall_jump: 1, ladder: 3, hill: 2, dip: 2, ice: 1, belt: 1, airjump: 1, dash: 2, cling: 1 } };
/** the station he is at: the nearest sign within three and a half cells, kept until another is a third nearer or he
 *  is five cells off it (so two near ones never flicker); null where none is near */
function stationAt(list, x, y) {
  const reach = s => s[4] || 3.5 * T, far = s => Math.hypot(s[0] - x, s[1] - y) / reach(s);   // (far: how far he is from a sign, in its own reaches)
  let best = null, bd = 1e9; for (const s of list) { const d = far(s); if (d < bd) { bd = d; best = s; } }
  const cur = PS.station && list.find(s => s[3] === PS.station), cd = cur ? far(cur) : 1e9;
  if (cur && cd < 1.43 && !(best !== cur && bd < cd * .67)) return PS.station;   // (kept to five cells where a sign reaches 3.5)
  return (PS.station = best && bd < 1 ? best[3] : null);
}
/** true when the device in use has a key, a button or (by touch) a touch button for every {key:action} a line names */
function keysWhole(s) {
  const dev = ctlDevice(), touch = dev === 'touch';
  return [...String(s).matchAll(/\{key:(\w+)\}/g)].every(m => touch ? touchWordOf(m[1]) : keyLabel(m[1], false, dev));
}
/** a station's how-to lines here, on the device in use. One that names a key the device has none for is left out, so
 *  none is shown with a hole in it (the twirl's key on a pad, where the turn of the stick is a line of its own) */
function howtoOf(id) {
  const n = HOWTO[PS.place][id] || 0, at = 'playground.howto.' + PS.place + '.' + id;
  return (n > 1 ? Array.from({ length: n }, (q, i) => TX(at + '.' + (i + 1))) : n ? [TX(at)] : []).filter(keysWhole);
}
/** how to do the move of the station he is at (a line with its keys; a station's several take turns), or null */
function stationLine() {
  const side = PS.place === 'side', afloat = !side && !!mover.swimming && inCells(STREAM, mover);   // (afloat in the channel his station is its current, though the rope's sign hangs nearer over the same water: the rope is the air's)
  const id = afloat ? (PS.station = 'current') : stationAt(side ? SIDE_SIGNS : YARD_SIGNS, side ? hero.x : mover.x, side ? 0 : mover.y), lines = id ? howtoOf(id) : [];
  return lines.length ? lines[Math.floor((game.time || 0) / 3.2) % lines.length] : null;
}
/** the prompt over the legend: what the use button would do, as the game's prompt says it ('[E] Open the chest'; by
 *  touch the verb alone), else how to do the station's move; above the touch buttons by touch. -> its top */
function pgPrompt(g, W0, H, top) {
  const id = usePrompt(), how = id ? null : stationLine(); if (!id && !how) return top;
  const s = id ? promptText(TX('playground.prompt.' + id)) : keysIn(how), F = UI.frame, lh = UI_lh(10), f = { align: 'center', shadow: '#05040a', outline: '#0c0818' };
  const side = TOUCH.el && F.actL > 0, w0 = side ? F.actL - 4 : W0, R = E.font.width(s) <= w0 - 12 ? [s] : E.font.wrap(s, w0 - 12).slice(0, 2), y = top - 3 - R.length * lh, cx = Math.round(w0 / 2);   // (by touch: the room left of the touch buttons, at the foot)
  R.forEach((l, i) => UI_say(g, l, cx, y + i * lh, id ? '#ffffff' : '#e8e0f8', f));
  PS.hud.push([cx - w0 / 2, y - 2, cx + w0 / 2, top]);
  return y;
}
/** the place label, the game's (HUD_place's look): the place in gold, the hero and the version in grey; in the game
 *  version, which has no legend, the switches' keys in brackets (by touch none: the bar has HERO and GAME / NEW); and
 *  under them, while a tool to judge by is on, its line (toolLine, the bench's actLine, the skeleton's bonesLines) */
function pgLabel(g, W0) {
  const C = CHARACTERS[PS.id], hero0 = CAPS((PGH && PGH.name) || (C ? C.name : '')), ver = W('version.' + (PS.place === 'side' ? 'new' : PS.version));
  const keys = PS.place === 'yard' && PS.version === 'game' && ctlDevice() !== 'touch', F = UI.frame;
  const gold = W('place.' + PS.place), grey = keys ? keysIn(CAPS(TX('playground.label.keys', { hero: hero0, version: ver }))) : CAPS(TX('playground.label.line', { hero: hero0, version: ver }));
  const wide = t => Math.min(E.font.width(t), E.font.width(t, { font: 'tiny' })), bar = TOUCH.el && F.barB > 0, under = bar && Math.max(wide(gold), wide(grey)) > F.barL - 15;   // (beside the touch bar where it fits, else on the row under it)
  const room = (bar && !under ? F.barL - 10 : W0 - 46) - 5, y0 = under ? HUD_under() + 1 : 0, fit = t => Object.assign({ shadow: '#05040a', outline: false }, E.font.width(t) <= room ? {} : { font: 'tiny' });   // (the game's: the normal font, the tiny one where a longer language's line will not fit)
  UI_say(g, gold, 5, 4 + y0, GOLD, fit(gold));
  UI_say(g, grey, 5, 13 + UI_up() + y0, '#c8c0d8', fit(grey));
  const tools = [toolLine(), ringLine(), startLine(), actLine(), ...bonesLines()].filter(Boolean), lh = 9 + UI_up();   // (the tools to judge by, while they are on: time's, the bench's, then the skeleton's)
  tools.forEach((t, i) => UI_say(g, t, 5, 13 + UI_up() + y0 + (i + 1) * lh, '#bfe2ff', fit(t)));
  return [0, 0, 5 + Math.max(E.font.width(gold, fit(gold)), E.font.width(grey, fit(grey)), ...tools.map(t => E.font.width(t, fit(t)))) + 3, 22 + UI_up() + tools.length * lh + y0];
}
/** the quick slots, top right under his hearts: what each readies, the one that is his now framed in gold. On a pad a
 *  cross, as the d-pad's four lie; by the keys a row, each over its number key. A person's, in the new version; by
 *  touch none (the bar's button says what he has). -> the box it took, or null */
function pgSlots(g, W0, y0) {
  const dev = ctlDevice(), now = readied(); if (!now || dev === 'touch') return null;
  const pad = dev === 'gamepad', C = 11, at = pad ? [[12, 0], [24, 12], [12, 24], [0, 12]] : [[0, 0], [12, 0], [24, 0], [36, 0]], w = pad ? 35 : 47, h = pad ? 35 : 17, x0 = W0 - 5 - w;
  SLOT_THINGS.forEach((t, i) => {
    const x = x0 + at[i][0], y = y0 + at[i][1], lit = t === now;
    px.blend(g, .7, 'normal', () => px.rect(g, x, y, C, C, '#05040a'));
    for (const [dx, dy, dw, dh] of [[0, 0, C, 1], [0, C - 1, C, 1], [0, 0, 1, C], [C - 1, 0, 1, C]]) px.rect(g, x + dx, y + dy, dw, dh, lit ? GOLD : '#5a5270');
    if (t) px.sprite(g, THING_ART[t], x + 1, y + 1); else px.rect(g, x + 5, y + 5, 1, 1, '#5a5270');
    if (!pad) E.font.text(g, keyLabel('slot' + (i + 1), true, dev), x + 6, y + C + 1, lit ? GOLD : '#b8b0d0', { font: 'tiny', align: 'center', outline: false });
  });
  return [x0 - 1, y0 - 1, W0, y0 + h + 1];
}
/** the hero and the version, a line of the game's notice feed (on N and G) */
const pgNote = () => notify(CAPS(TX('playground.label.line', { hero: CAPS((PGH && PGH.name) || CHARACTERS[PS.id].name), version: W('version.' + (PS.place === 'side' ? 'new' : PS.version)) })), '#e8e0f8', 2);
function pgHud(r, hp0) {
  r.overlay(g => { const f = HUD_in(g, r); try {
    if (UI.hideHud) { PS.hud = []; return; }
    const W0 = f.W, H = f.H, own = PS.place === 'side' || PS.version === 'new';   // (own: the playground draws the foot; else the game's HUD does)
    PS.hud = [pgLabel(g, W0)];
    if (hp0) {   // his hearts and his breath, top right (under the touch bar by touch)
      const x0 = W0 - 32, y0 = 5 + (TOUCH.el ? HUD_under() : 0);
      for (let i = 0; i < 3; i++) { const x = x0 + i * 9, c = i < hp0.n ? (hp0.t > 0 && Math.sin(hp0.t * 40) > 0 ? '#ffffff' : '#e8485a') : '#4a3a48'; px.rect(g, x, y0, 2, 2, c); px.rect(g, x + 3, y0, 2, 2, c); px.rect(g, x, y0 + 1, 5, 2, c); px.rect(g, x + 1, y0 + 3, 3, 1, c); px.rect(g, x + 2, y0 + 4, 1, 1, c); }
      if (mover && mover.stamina < mover.staminaMax) E.ui.bar(g, x0, y0 + 7, 26, 3, mover.stamina / mover.staminaMax, mover.panting ? '#e05a4a' : '#7ad870');
      const sb = pgSlots(g, W0, y0 + 14); if (sb) PS.hud.push(sb);   // (what his hands have ready, under them)
    }
    if (feed.t > 0) { const big = !feed.quiet && E.font.width(feed.word) * 2 <= W0 - 16; E.font.text(g, feed.word, W0 / 2, 30 + UI_up() + (TOUCH.el ? HUD_under() : 0) - Math.round((1.3 - feed.t) * 8), feed.quiet ? '#b8b0d0' : '#ffffff', { align: 'center', scale: big ? 2 : 1, outline: '#0c0818' }); }   // (a move's word big, an idle fidget's small and grey)
    if (!own) return;
    UI.overBar = pgPrompt(g, W0, H, pgLegend(g, W0, H)) - 2;   // (the level card keeps over the prompt, as the game's does)
    if (UI.card && UI.cardT > 0 && !UI.modal) drawLevelCard(g, W0, H, Math.round(W0 / 2), UI.card);
  } finally { HUD_out(g); } });
}
/* ---- the signs: the Lantern Quarter's wooden plates (QTR_plate), in the world, full near the hero and fading with
 * distance (a sign's words: sign.<id>) ---- */
function signs(r, list, at) {
  const F = UI.frame, under = (cx, top, hw) => PS.hud.some(b => cx + hw > b[0] + F.l && cx - hw < b[2] + F.l && top + 9 > b[1] + F.t && top - 1 < b[3] + F.t);   // (a plate the HUD's words cover, last frame's, is not drawn)
  // (nor one over him: his figure's box, about. In the yard he is the hero the world draws; on the side course the
  // course's own body, whose feet the caller gives: at.feet)
  const o = at.feet !== undefined ? r.w(at.x, at.y, at.feet) : PGH && r.w(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)), low = at.feet === undefined && PGH && PGH.rig.lowered || 0, k = r.view.scale / 1.5, hx = 9 * k, hy = 50 * k;
  PS.over = [];   // (the plates left out this frame for being over him: PG.platesOverHim, for a test)
  const onHim = (cx, top, hw) => !!o && cx + hw > o[0] - hx && cx - hw < o[0] + hx && top + 9 > o[1] + low - hy && top - 1 < o[1] + low + 2;
  for (const [x, y, z, id] of list) {
    const a = E.clamp(1.25 - Math.hypot(x - at.x, y - at.y) / T / 9, .35, 1), t = W('sign.' + id);
    r.queue(x, y + .3, z + 3, g => { const q = r.w(x, y + .4, z + 2.6), hw = Math.ceil(E.font.width(t, { font: 'tiny' }) / 2) + 3; if (onHim(q[0], q[1] - 3, hw)) PS.over.push(id); else if (!under(q[0], q[1] - 3, hw)) px.blend(g, a, 'normal', () => QTR_plate(r, g, x, y + .4, z + 2.6, t)); }, { bias: .003 });
  }
}
/* ---- Esc and Start: the game's pause panel, its rows the playground's (60-ui-core.js pauseItems asks for them) ---- */
function pauseRows() {
  const other = PS.place === 'yard' ? 'side' : 'yard', go = place => { UI.closeAll(); toolsRun(); TOOLS.keep = true; game.go(place === 'side' ? 'playside' : 'playground', { place, hero: PS.id, version: PS.version }); };   // (keep: the tools to judge by go with him; time runs: the way to a place is the game's own fade, which stopped time would never end)
  const bar = ctlDevice() === 'touch' && !!TOUCH.el;   // (by touch the bar has a button for each tool that has a row here but four, the bench's two, the camera ring and the black shape: the rows of those it has are left out, and the menu fits a phone on its side, whose two columns hold fourteen)
  if (PS.sub === 'start') return [[W('starts.back'), () => { PS.sub = null; UI.focus = Math.max(0, pauseRows().findIndex(r => r[0] === W('row.start'))); }], ...Object.keys(START_N).map(k => [startRow(k), () => startAs(k)]),   // (START AS: the four he starts a station with, each row its next choice at a press, and the start itself)
    [W('starts.again'), () => { UI.closeAll(); startAgain(); }]];
  return [[CAPS(TX('pause.resume')), () => UI.close('pause')],
    [W('row.hero', { name: CAPS((PGH && PGH.name) || CHARACTERS[PS.id].name) }), () => nextHero()],
    PS.place === 'yard' ? [W('version.' + (PS.version === 'new' ? 'game' : 'new')), () => setVersion(PS.version === 'new' ? 'game' : 'new')] : null,   // (what a press does, as FULL SCREEN's row says)
    [W('place.' + other), () => go(other)],
    [W('row.start_over'), () => go(PS.place)],
    bar ? null : [W('row.' + toolWord('slow')), () => toolSlow()],   // (the tools to judge by that need no second press: what a press does)
    bar ? null : [W('row.' + toolWord('bones')), () => toolBones()],
    PS.place === 'yard' && PS.version === 'new' && !bar ? [W('row.' + toolWord('views4')), () => toolSheet()] : null,
    PS.place === 'yard' ? [W(TOOLS.ring ? 'row.ring_off' : 'row.ring'), () => { UI.closeAll(); toolRing(); }] : null,   // (the camera ring and the black shape: no button of the bar's, so a phone finds them here)
    [W(TOOLS.shade ? 'row.shade_off' : 'row.shade'), () => { UI.closeAll(); toolShade(); }],
    ...(PS.place === 'yard' && PS.version === 'new' ? [[W('row.act', { name: actName() }), () => actNext()],   // (the bench: the action chosen, and on to the next; played, and a moment of it, each with the menu shut to see it)
      bar ? null : [W('row.act_play'), () => { UI.closeAll(); actPlay(); }], reactOf(actName()) ? [W('row.react_from', { from: W('reacts.from.' + REACT.from) }), () => actMoment()] : [W('row.act_moment'), () => { UI.closeAll(); actMoment(); }]] : []),   // (a reaction chosen: the third row is the side it comes from, the next at a press, the menu left open)
    PS.place === 'yard' && PS.version === 'new' ? [W('row.start'), () => { PS.sub = 'start'; UI.focus = 1; }] : null,   // (starting again at once: what he starts a station with, and the start; Y is the start by the keys)
    [W('row.controls'), () => UI.open('settings', { tab: 'help' })],
    [CAPS(TX('pause.settings')), () => UI.open('settings')],
    FS.can() ? [CAPS(FS.on() ? TX('pause.fullscreen_off') : TX('pause.fullscreen')), () => FS.toggle()] : null,
    [W('row.gallery'), () => { UI.closeAll(); toolsRun(); game.go('gallery', { reel: 'playground', item: PS.place }); }]].filter(Boolean);
}
/* ---- Settings, Keys & help: the playground's controls first, for the place and version in use (64-menu.js helpPage
 * asks for them), each row its keys for the device in use; the game's own rows only in the game version ---- */
const HELP = {
  yard: [['move', [['move', ['up', 'left', 'down', 'right']], ['walk', ['walk']], ['sprint', ['sprint']], ['crouch', ['crouch']], ['roll', ['dodge']]]],
    ['jumps', [['jump', ['jump']], ['double', ['jump']], ['triple', ['jump']], ['long', ['crouch', 'jump']], ['backflip', ['crouch', 'jump']], ['sideflip', ['jump']], ['wallkick', ['jump']], ['pound', ['crouch']], ['dive', ['dodge']]]],
    ['fight', [['sword', ['attack']], ['spin', ['attack']], ['block', ['pull']], ['lock', ['lock']], ['bow', ['attack']], ['aim', []], ['twirl', ['twirl']]]],
    ['hands', [['ready_sword', ['slot1']], ['ready_bow', ['slot2']], ['put_away', ['slot3']], ['wheel_things', ['slot1']], ['wheel_gestures', ['slot3']]]],
    ['things', [['use', ['interact']], ['pull', ['pull']], ['fish', ['sprint', 'interact']]]],
    ['playground', [['hero', ['pgHero']], ['version', ['pgVersion']], ['view', ['camView']], ['turn', ['camLeft', 'camRight']], ['slow', ['pgSlow']], ['step', ['pgStep']], ['views', ['pgViews']], ['act', ['pgAct']], ['act_next', ['pgActNext']], ['act_moment', ['pgActMoment']], ['bones', ['pgBones']], ['ring', ['pgRing']], ['shade', ['pgShade']], ['again', ['pgAgain']], ['menu', ['pause']]]]],
  side: [['move', [['move', ['left', 'right']], ['side.crouch', ['down']], ['side.ladder', ['up']], ['side.roll', ['down']], ['side.charge', ['down', 'jump']]]],
    ['jumps', [['jump', ['jump']], ['side.double', ['jump']], ['side.walljump', ['jump']], ['side.pound', ['down']], ['side.dive', ['dash']], ['side.drop', ['down', 'jump']], ['side.airjump', ['jump']], ['side.dash', ['dash']], ['side.cling', ['jump']]]],
    ['things', [['side.grab', ['attack']], ['side.swing', ['up']], ['twirl', ['twirl']]]],
    ['playground', [['hero', ['pgHero']], ['slow', ['pgSlow']], ['step', ['pgStep']], ['bones', ['pgBones']], ['shade', ['pgShade']], ['again', ['pgAgain']], ['menu', ['pause']]]]],
  game: [['playground', [['hero', ['pgHero']], ['version', ['pgVersion']], ['slow', ['pgSlow']], ['step', ['pgStep']], ['bones', ['pgBones']], ['ring', ['pgRing']], ['shade', ['pgShade']], ['menu', ['pause']]]]]
};
/** the groups Keys & help shows here: [[title, [[what, keys]]]] (keys: the labels for the device in use, a stick's
 *  name on a pad for moving; a pad has no button for the tools to judge by: the slow motion, the four views, the
 *  bench and the skeleton are rows of its menu, and the step is left out) */
function helpGroups() {
  const pad = ctlDevice() === 'gamepad', set = PS.place === 'side' ? HELP.side : PS.version === 'game' ? HELP.game : HELP.yard;
  return set.map(([gid, rows]) => [TX('playground.help.group.' + gid), rows.filter(([id]) => !(pad && id === 'step')).map(([id, acts]) => [TX('playground.help.' + id),
    pad && id === 'move' ? TX('playground.help.stick') : pad && id === 'walk' ? TX('playground.help.stick_little') : pad && id === 'turn' ? TX('playground.help.rstick') : pad && (id === 'slow' || id === 'views' || id === 'bones' || id.startsWith('act')) ? TX('playground.help.in_menu') : acts.map(a => keyLabel(a)).filter(Boolean).join(id === 'move' || id === 'turn' ? ' ' : ' + ')])]);   // (a pad walks by the stick pushed a little)
}

/* =====================================================================================
 * SIDE COURSE: E.Platformer with every move on. The course is painted on a grid (column, row from the bottom) and
 * turned into PlatformMap rows; the ground's top is row 3 (z 64). Its east 87 columns (131 on, past the wall jump's
 * shaft) were added for docs/HANDOFF-MOVES.md's A9: a ladder and planks, a hill and a dip, ice, a belt, two gaps and
 * the end wall, each a station with an address (SIDE_SPOTS), on a plateau three rows over the ground from the dip on.
 * ===================================================================================== */
const SW = 221, SH = 22, GROUND = 4, GZ = GROUND * T, PLAT = GZ + 3 * T;   // (PLAT: the top of the plateau east of the dip)
// the belt: its columns and what it carries a body at (a tile's carry: units a second, east). 60: his speed grows by 7.5
// a step, so against it there is a step on which his own speed is exactly the belt's, and he runs on through it (the
// engine once took that step for a wall's stop: the plan's 0.23)
const BELT = { c0: 185, c1: 192, carry: 60 };
const SIDE_TYPES = {
  1: { style: 'ground', side: '#6a5034' }, 2: { style: 'stone', side: '#6a6488' }, 3: { kind: 'water', side: '#3a7ad8' },
  4: { kind: 'rope', side: '#c8a060' }, 5: { kind: 'bars', side: '#a8a8c0' }, 6: { crumble: .35, respawn: 2, style: 'brick', side: '#b07a4a' },
  7: { bounce: 470, style: 'bonus', side: '#e05a5a' }, 8: { style: 'wood', side: '#8a6a4a' },
  // the east stations' tiles: a ladder, a plank (one way: up through it, and down through it on down and jump), the
  // slopes (from and to are a slope's heights at its west and its east end: the ramp's two, two cells to a row, and
  // the hill's, one cell to a row up and down), ice (a tile's friction) and the belt (a tile's carry)
  9: { kind: 'ladder', side: '#c8a060' }, 10: { kind: 'oneway', side: '#8a6a4a' },
  11: { kind: 'slope', from: 0, to: .5, side: '#6a5034' }, 12: { kind: 'slope', from: .5, to: 1, side: '#6a5034' }, 13: { kind: 'slope', from: 0, to: 1, side: '#6a5034' }, 14: { kind: 'slope', from: 1, to: 0, side: '#6a5034' },
  15: { friction: .15, style: 'metal', side: '#9fd4ee' }, 16: { carry: BELT.carry, style: 'metal', side: '#5a5e6c' } };
const SIDE_LEGEND = { '#': 1, S: 2, w: 3, r: 4, b: 5, x: 6, s: 7, '=': 8, H: 9, o: 10, 1: 11, 2: 12, 3: 13, 4: 14, i: 15, '>': 16 };
function sideRows() {
  const g = Array.from({ length: SH }, () => Array(SW).fill('.'));
  const fill = (c0, c1, r0, r1, ch) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (r >= 0 && r < SH && c >= 0 && c < SW) g[r][c] = ch; };
  fill(0, SW - 1, 0, GROUND - 1, '#');                                  // the ground
  fill(0, 0, 0, SH - 1, 'S'); fill(SW - 1, SW - 1, 0, SH - 1, 'S');     // the two ends
  fill(22, 25, 4, 6, 'S');                                              // JUMPS: a pedestal to teeter on
  fill(32, 40, 4, 8, 'S');                                              // LEDGE: a wall 80 high to catch the top of
  fill(41, 50, 8, 8, 'x');                                              // POUND: a bridge that gives way...
  fill(51, 55, 4, 8, 'S');                                              // ...to a block, and a drop to the slimes
  fill(74, 89, 1, 3, 'w');                                              // SWIM: the pool
  fill(93, 106, 1, 3, '.');                                             // BARS: a dry pit under monkey bars...
  fill(92, 107, 8, 8, 'b');
  fill(90, 92, 13, 13, '='); fill(91, 91, 5, 12, 'r');                  // ...and a rope down from a beam
  fill(110, 120, 1, 3, '.');                                            // SWING: a wider pit under the hook
  fill(123, 124, 4, 17, 'S'); fill(129, 130, 4, 19, 'S');               // WALL JUMP: a shaft...
  fill(126, 126, 3, 3, 's');                                            // ...with a spring at its foot
  // east of the shaft (A9), each station's ground as one block:
  fill(131, 131, 4, 19, 'H');                                           // LADDER: up the shaft's east face to its top (the way down from the wall jump, and back up)...
  for (const r of [6, 9, 12, 15, 18]) fill(132, 135, r, r, 'o');        // ...and planks beside it, a jump apart (48)
  for (let k = 0; k < 4; k++) {                                         // HILL: up one cell to a row for four rows, a long top, and down again
    const a = 140 + k, d = 159 - k;
    fill(a, a, 4 + k, 4 + k, '3'); fill(a + 1, d - 1, 4 + k, 4 + k, '#'); fill(d, d, 4 + k, 4 + k, '4');
  }
  for (let k = 0; k < 3; k++) { const a = 166 + 2 * k; fill(a, a, 4 + k, 4 + k, '1'); fill(a + 1, a + 1, 4 + k, 4 + k, '2'); fill(a + 2, SW - 2, 4 + k, 4 + k, '#'); }   // DIP: six flat cells, then the ramp up to the plateau (a roll off the hill is spent on it)
  fill(175, 182, 6, 6, 'i');                                            // ICE: eight cells of the plateau's top
  fill(BELT.c0, BELT.c1, 6, 6, '>');                                    // BELT: eight more
  fill(197, 202, 4, 6, '.');                                            // AIR JUMP: a gap six cells wide, more than a jump
  fill(209, 211, 4, 6, '.');                                            // DASH: a gap three cells wide (48), its far side level with the near one: a dash flies level for 57 units, so begun in the last cell before the edge it lands beyond, and begun sooner he catches the far lip and climbs out...
  fill(208, 212, 9, 9, 'S');                                            // ...under a roof two rows over the plateau, which a jump meets
  return g.reverse().map(row => row.join(''));
}
// (signs a little over the ground: the side view draws 1.5 pixels a unit, so a tall one would sit off the screen)
const SIDE_SIGNS = [[12 * T, 0, 112, 'jumps'], [30 * T, 0, 112, 'ledge'], [46 * T, 0, 160, 'pound_it'], [64 * T, 0, 112, 'carry'],
  [81 * T, 0, 104, 'swim'], [96 * T, 0, 112, 'rope_bars'], [112 * T, 0, 112, 'swing_up'], [126 * T + 8, 0, 112, 'wall_jump'],
  [134 * T, 0, 124, 'ladder'], [150 * T, 0, 176, 'hill'], [163 * T, 0, 112, 'dip'], [177 * T + 8, 0, 160, 'ice'], [187 * T + 8, 0, 160, 'belt'], [199 * T, 0, 160, 'airjump'], [209 * T + 8, 0, 172, 'dash'], [218 * T, 0, 160, 'cling']];
// a station's reset point on the course, [x, 0, z, the way he faces (1 east, -1 west)]: where its address stands him
// (#playground/side/<hero>/<station>), at rest and facing the station, and where PG.spot(id) puts him again. The shape
// is the yard's (YARD_SPOTS), and no station of the course has the name of one of the yard's
const SIDE_SPOTS = { ladder: [133 * T + 8, 0, GZ, -1], hill: [150 * T, 0, GZ + 4 * T, 1], dip: [163 * T, 0, GZ, 1], ice: [174 * T + 8, 0, PLAT, 1], belt: [184 * T + 8, 0, PLAT, 1],
  airjump: [196 * T, 0, PLAT, 1], dash: [206 * T + 8, 0, PLAT, 1], cling: [216 * T + 8, 0, PLAT, 1] };
// where each of the body's switches is on (x from, to), set each step by the page as the yard's are (sideSwitches).
// Each is one switch on the whole body, and on everywhere it would take a move from the older stations: with momentum
// down is its roll and its charge, so the long jump and the backflip are gone; with a dash of its own the dive moves
// from the dash button to down and dash; an air jump would be a second jump over every pit of the course; and the
// cling would hold him where the wall jump's shaft has him slide
const SIDE_ON = { momentum: [140 * T - 8, 172 * T + 8], airJumps: [194 * T, 206 * T], dash: [206 * T, 215 * T], wallCling: [215 * T, SW * T] };
const DASH = 260;   // the dash's speed where it is on (dashTime is the engine's own .22 s: 57 units, over the low gap's 48)
let level, hero, rig, crates, goons, hook, swingCool = 0, sideT = 0, sideWas = null;
/** the course's body: E.Platformer with every move the older stations show, at a place ([x, 0, z, the way he faces]: the
 *  start, or a station's reset point). A fresh one for each visit and each reset */
function sideBody(at) {
  const b = new E.Platformer({ x: at[0], z: at[2], w: 9, h: 28, run: 100, jump: 300, crouch: true, ledge: true, wallJump: true, acrobatics: true, lively: true, grab: true, hitSides: true, twirlSpin: true, gripSlip: true, kickOff: true, rungs: 8, plunge: true, breakfall: true });   // (twirlSpin: a quick full turn of the stick twirls, the engine's own count: the plan's F5; gripSlip, kickOff: a hit on a hold is a hand off before it is a fall, and a kick off a hang says so: E3; rungs: how far apart its ladder's rungs are, for his hands and feet to find them when the figure has that pose: E4; plunge: into water feet first, in a dive or flat on his belly, by how he met it: E5)
  b.facing = at[3]; sideWas = { coy: 0, through: 0, rolls: false };   // (what the page keeps of his last step, for the words: sideWords; rolls: he is where down rolls, for the legend)
  return b;
}
/** the body's switches by place, set each step before it moves (D270's way, the yard's):
 *    momentum   over the hill, the dip and the ramp. Kept on while a roll or a charge lasts, wherever it takes him: the
 *               engine ends a roll only in its momentum step, so with the switch off he would roll on for good, half
 *               his height
 *    airJumps   one, round its gap: the engine gives the jump on the ground, so he has it wherever he flies from there
 *    dash       round the low gap, and while a dash lasts (.22 s): switched off in a dash he would hang still in the air
 *    wallCling  before the east wall, and while he clings
 *  (Until the engine's 0.21 to 0.25 were mended the page went round them here: momentum off for a body stood on a
 *  slope with the stick up it, and his crouch off on a ladder's top. Both are gone: the body does those itself) */
function sideSwitches() {
  const x = hero.x, on = z => x > z[0] && x < z[1];
  sideWas.rolls = on(SIDE_ON.momentum) || !!hero.rolling || hero.charge > 0;
  hero.momentum = sideWas.rolls;
  hero.airJumps = on(SIDE_ON.airJumps) ? 1 : 0;
  hero.dash = on(SIDE_ON.dash) || hero.dashing > 0 ? DASH : 0;
  hero.wallCling = on(SIDE_ON.wallCling) || !!hero.clinging;
}
/** what he stands on, where it has a word (the ice, the belt). Said before the moves' words are, so that a move made as he
 *  comes onto one (a dive's slide) keeps the word that rises */
function sideUnder() {
  const u = hero.onGround ? level.types[level.cell(...level.toCell(hero.x, hero.z - .5))] : null;   // (the tile under his feet)
  flag(!!u && u.friction < 1, 'ice', W('now.on_ice')); flag(!!u && !!u.carry, 'belt', W('now.on_belt'));
}
/** the east stations' words, read from his state after the step (was: what he was doing before it) */
function sideWords(dt, was) {
  flag(hero.climbing && !hero.onRope, 'onLadder', W('now.on_ladder')); flag(!!hero.slipHand, 'oneHand', W('now.one_hand'));
  flag(hero.drop > 0, 'dropping', W('say.drop_through'));
  if (hero.onGround) { if (hero.landed && hero.onOneWay && Math.abs(hero.z - sideWas.through) < .5) say(W('say.up_through')); sideWas.through = 0; }   // (a plank landed on after rising through it: through is the top of the highest he has risen into)
  else if (hero.vz > 0) for (const c of level.cellsTouching(hero, 'oneway')) sideWas.through = Math.max(sideWas.through, (c.cz + 1) * T);
  flag(hero.momentum && hero.onGround && !hero.rolling && Math.abs(hero.vx) > hero.run * 1.2, 'fast', W('now.past_a_run'));
  flag(!!hero.rolling, 'rolling', W('now.rolling')); flag(hero.charge > 0, 'charging', W('now.charging'));
  if (hero.rolling && !was.rolling && was.charge > 0) say(W('say.charged_dash'));
  // a jump made in the air and off nothing (no ledge, rope, bars, swing, wall or water, and past the moment after an edge
  // in which a jump is still the ground's: the engine's coyote time) is the air jump
  if (hero.jumped) { if (was.air && !was.held && !was.wall && !(sideWas.coy > 0) && !hero.sprung) say(W('say.air_jump')); sideWas.coy = 0; }
  flag(hero.dashing > 0, 'dashing', W('say.dash')); flag(!!hero.clinging, 'clinging', W('now.clinging'));
  if (hero.jumped && was.clinging) say(W('say.wall_leap'));
}
const side = {
  // seen from the side, a view the course takes in its own enter and not by the scene's view field: the engine sets
  // that one before enter is called, when the view the page had (the player's own: V, Settings > Graphics) can no
  // longer be read. It is kept here and put back on the way out, so the Gallery, the yard and the game are not left edge-on
  enter(data) {
    PS.view = game.baseView; game.setView('side');
    level = new E.PlatformMap({ rows: sideRows(), legend: SIDE_LEGEND, types: SIDE_TYPES });
    hero = sideBody(spotOf((data || {}).station, 'side') || [4 * T, 0, GZ, 1]);   // (a station's reset point, by its address; else the start)
    playEnter('side', data);   // (his body: rig, the hero's own; the keys, the touch bar)
    crates = [58, 61].map(c => ({ x: c * T + 8, z: GZ, w: 12, h: 12, vx: 0, vz: 0 }));
    goons = [[1040, 26], [1120, -32]].map(([x, vx]) => ({ x, z: GZ, w: 14, h: 12, vx, x0: 63 * T, x1: 73 * T, home: x, dead: 0, spin: 0, kick: 0, blob: new E.Blob(SLIME) }));
    hook = { x: 115 * T + 8, z: 12 * T + 8 };
    game.cam.bounds = v => level.bounds(v); game.follow(hero, { z: 24, lead: 20 }); game.setZoom(1);
    L.enabled = false; if (gpu) gpu.enabled = false;   // (a course by day: Emberdeep's lights are its depths')
    feed.last = {}; sideT = 0;   // (the place's name is the level card's: playEnter)
  },
  exit() { game.cam.bounds = null; L.enabled = !OPT.fullLight; if (PS.view) { game.setView(PS.view); PS.view = null; } playExit(); },
  update(dt) {
    if (updateUI(dt) || ED.mode !== 'playground') return;   // (a panel up, or the scene left)
    if (playKeys(dt)) return;
    const I = game.input; feed.t = Math.max(0, feed.t - dt); feed.now = []; sideT += dt;
    level.update(dt);                                                    // crumbling tiles, and their return
    for (const g of goons) {                                             // the slimes walk their beat
      if (g.dead > 0) { g.dead -= dt; if (g.dead <= 0) Object.assign(g, { x: g.home, spin: 0 }); continue; }
      if (g.spin > 0) { g.spin -= dt; g.x = Math.max(g.x0, Math.min(g.x1, g.x + g.kick * dt)); g.kick *= Math.max(0, 1 - 3 * dt); }
      else { g.x += g.vx * dt; if (g.x < g.x0 || g.x > g.x1) { g.vx = -g.vx; g.x = Math.max(g.x0, Math.min(g.x1, g.x)); } }
      g.blob.update(dt, { walk: g.spin > 0 ? 0 : 1, squash: g.spin > 0 ? .3 : 0, look: [Math.sign(hero.x - g.x), 0], squint: g.spin > 0 });
    }
    if (I.pressed('attack')) {                                           // hands: throw what it holds, or take the nearest crate
      if (hero.holding) { hero.toss(I.down('up') ? { up: true } : undefined); sfx('whoosh'); }
      else for (const c of crates.slice().sort((a, b) => Math.abs(a.x - hero.x) - Math.abs(b.x - hero.x))) if (hero.take(c)) { sfx('pickup'); break; }
    }
    swingCool = Math.max(0, swingCool - dt);                             // the hook: up in the air near it takes hold
    if (!hero.swinging && !hero.onGround && swingCool <= 0 && I.down('up') && Math.hypot(hero.x - hook.x, hero.z + hero.h - hook.z) < 110) hero.swingFrom(hook.x, hook.z);
    if (hero.swinging) swingCool = .35;
    sideSwitches();                                                      // the body's switches by place: the east stations' moves, each where its station stands
    const was = { air: !hero.onGround, held: !!(hero.hanging || hero.climbUp || hero.clinging || hero.onRope || hero.onBars || hero.swinging || hero.swimming || hero.climbing), wall: hero.hitWall, rolling: !!hero.rolling, charge: hero.charge || 0, clinging: !!hero.clinging };
    sideWas.coy = hero.onGround ? hero.coyote : sideWas.coy - dt;
    hero.update(dt, level, I, crates);
    for (const c of crates) if (!c.heldBy) {                             // the crates' fall and flight are the page's
      c.vz = Math.max(-520, c.vz - 900 * dt); if (c.onGround) c.vx *= Math.max(0, 1 - 10 * dt);
      level.move(c, dt);
      if (c.thrown) { for (const g of goons) if (g.dead <= 0 && E.overlapBox(c, g)) squash(g); if (c.onGround) c.thrown = null; }
    }
    for (const g of goons) if (g.dead <= 0) {                            // a stomp, a twirl, or the slime's knock
      if (hero.stomp(g)) squash(g);
      else if (hero.twirlHit(g)) { g.spin = 1.2; g.kick = Math.sign(g.x - hero.x || 1) * 140; sfx('swing'); }
      else if (g.spin <= 0 && !hero.invulnerable && !hero.twirling && E.overlapBox(hero, g)) { hero.knock(g); sfx('hurt'); }
    }
    rig.update(dt, hero.rigState({ gait: true, frame: true, ...(hero.ground ? null : { ground: x => { const h = level.groundBelow(x, hero.z + 12); return h === null ? hero.z : h; } }) }));          // (the natural walk and run here too, as in the yard; and a change of move keeps its motion, the engine's section 11d: a turn about comes round)
    sideUnder(); watchCommon(hero, !!hero.downed || (hero.stun > 0 && hero.invulnerable));   // (a knock is a hit's stun: the body's invulnerable says so, and is not true of the moment after a wall jump)
    flag(hero.onRope, 'onRope', W('now.on_rope')); flag(hero.onBars, 'onBars', W('now.monkey_bars')); flag(hero.wallSliding, 'wallSliding', W('now.wall_slide'));
    flag(hero.crouching, 'crouching', W('now.crouching')); flag(hero.looking, 'looking', W('now.looking_up'));
    if (hero.landedHard) say(W('say.hard_landing'));
    sideWords(dt, was);
    if (byTouch() && TOUCH.el) touchWord('dash', hero.dash > 0 ? 'dash' : 'dive');   // (by touch the dash button says what it does where he stands)
  },
  draw(r) {
    r.sky(['#151a36', '#2c2652', '#553260']);
    level.draw(r);
    signs(r, SIDE_SIGNS, { x: hero.x, y: 0, feet: hero.z });
    r.queue(hook.x, 0, hook.z, g => { const [x, y] = r.w(hook.x, 0, hook.z); E.px.disc(g, x, y, 3, '#e8e8f0'); E.px.disc(g, x, y, 1.5, '#5a5a70'); });
    beltDraw(r);
    if (hero.swinging) { const S = hero.swinging; r.overlay(g => { const a = r.w(S.x, 0, S.z), b = r.w(hero.x, 0, hero.z + hero.h); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); }); }
    if (TOOLS.bones && person(rig)) r.overlay(g => { const at = r.w(hero.x, 0, hero.z); PS.bonesN = (PS.bonesN || 0) + 1; bonesDraw(g, rig, p => { const o = rig.worldOffset(p), q = r.view.p(o[0], o[1], o[2]); return [at[0] + q[0], at[1] + q[1]]; }); });   // (his skeleton over him, from where his figure is drawn: the tool's)
    for (const c of crates) r.queue(c.x, 0, c.z, g => crateSide(r, g, c));
    for (const gn of goons) if (gn.dead <= 0) r.actor(gn.x, 0, gn.z, (g, ox, oy) => gn.blob.draw(g, ox, oy, r.view));
    SHADE.screen = r.ctx;
    r.actor(hero.x, 0, hero.z, (g, ox, oy) => { rig.draw(g, ox, oy, r.view); shadeOver(g); }, { alpha: hero.invulnerable && !hero.downed ? .6 : 1 });
    level.drawWater(r);
    pgHud(r, null);
    drawPanels(r);
  }
};
const squash = g => { g.dead = 2; sfx('stomp'); };
// the belt runs: marks along its top, a cell apart, going east at what it carries a body at, and a roller at each end
// (its tiles are the map's, drawn once; what moves is the page's to draw)
function beltDraw(r) {
  const x0 = BELT.c0 * T, x1 = (BELT.c1 + 1) * T;
  r.queue((x0 + x1) / 2, 0, PLAT - 1, g => {
    for (let x = x0 + (sideT * BELT.carry) % T; x < x1 - 3; x += T) { const [sx, sy] = r.w(x, 0, PLAT); E.px.rect(g, Math.round(sx), Math.round(sy) + 1, 4, 1, '#e8c860'); }
    for (const x of [x0 + 4, x1 - 4]) { const [sx, sy] = r.w(x, 0, PLAT - 5); E.px.disc(g, sx, sy, 3, '#8a8e9c'); E.px.disc(g, sx, sy, 1, '#2a2c36'); }
  });
}
function crateSide(r, g, c) {
  const [x0, y0] = r.w(c.x - c.w / 2, 0, c.z + c.h), [x1, y1] = r.w(c.x + c.w / 2, 0, c.z);
  const X = Math.round(x0), Y = Math.round(y0), W = Math.round(x1 - x0), H = Math.round(y1 - y0);
  g.fillStyle = '#b08040'; g.fillRect(X, Y, W, H);
  g.fillStyle = '#6e4a22'; g.fillRect(X, Y, W, 1); g.fillRect(X, Y + H - 1, W, 1); g.fillRect(X, Y, 1, H); g.fillRect(X + W - 1, Y, 1, H);
  for (let i = 1; i < W - 1; i++) g.fillRect(X + i, Y + Math.round(i * (H - 1) / (W - 1)), 1, 1);
}

/* =====================================================================================
 * TOP-DOWN YARD: E.Mover with every move on, in a walled yard (86 x 38 cells, north at the top: ten columns were
 * added east of the tower for the stations of docs/HANDOFF-MOVES.md's Part A, twelve more east of those, the bigger
 * playground's first ground, with the drop garden against their north wall, and twenty-eight east of those again, the
 * field: the slide against its north wall, and east of that the icy slope, the rink, the mud and the oil; and ten rows
 * were added south of it all, the south field, for the bigger playground's tools: the measured wall). The page draws
 * what the engine leaves to a game: the poles, the bars and the zip line with their posts, and the rope's frame.
 * ===================================================================================== */
const YW = 86, YH = 38;
const GRIP = { ice: .15, mud: .6, oil: .05 };   // how well the yard's slippery floors hold a foot, by their tag (the map's friction table, the plan's D4: 1 holds as ground does)
const ON_A_HILL = { balance: false, teeter: false };   // (what of the lively body is off while he stands on a slope: the yard's update says why)
/** a cell of a hill (the engine's slopes, section 13c): grass over earth, its top at h, rising from h0 toward the side
 *  `to` ('n', 'e', 's', 'w'); with no side a level top. walked: a slope he walks however steep (the type's slide: false,
 *  section 17x), where the yard's body would sit down and slide on one steeper than it can stand on */
const hill = (h, h0, to, walked) => Object.assign({ h, top: '#5a7a3a', roof: 'grass', side: '#6a5a40', face: 'rock' }, to ? { slope: to } : null, h0 ? { h0 } : null, walked ? { slide: false } : null);
/** a cell of the icy slope: ice over rock, as slippery as the rink's floor (the type's friction: the engine's grip,
 *  section 13d); h, h0 and to as a hill's */
const icy = (h, h0, to) => Object.assign({ h, top: '#cfe8f2', roof: 'plain', side: '#8fa8b4', face: 'rock', friction: GRIP.ice }, to ? { slope: to } : null, h0 ? { h0 } : null);
const YARD_TYPES = {
  1: { h: 64, top: '#3a3448', side: '#5a5068', face: 'stone', roof: 'plain', cut: true, cutH: 6 },   // the yard's wall (low on the camera's side)
  2: { h: 16, top: '#8a7a5a', side: '#6a5a40', face: 'stone' },                    // knee-high blocks
  3: { h: 52, top: '#76689a', side: '#544870', face: 'brick' },                    // ledges to hang from
  4: { h: 100, top: '#6a5a7a', side: '#4a3a5a', face: 'stone' },                   // the tower
  5: { h: 24, top: '#a08060', side: '#705030', face: 'timber' },                   // a beam one cell wide
  6: { h: 3, top: '#9a8c74', side: '#6e6250', face: 'stone' }, 7: { h: 6, top: '#9a8c74', side: '#6e6250', face: 'stone' },
  8: { h: 9, top: '#a4967c', side: '#6e6250', face: 'stone' },   // (6 to 8: broad stone steps, a quarter of his leg high each: lower than the raft's deck, so nothing else in the yard becomes a step)
  9: { h: 46, top: '#8f8a78', side: '#646052', face: 'stone' },                    // a terrace to hop down from: a drop his own jump would land hurt from (38 or more at his numbers) and no deeper than his hop (hopMax, 48)
  10: { h: 20, top: '#7f9a58', side: '#7a5f3e', face: 'rock' },                    // a low bank over the water: within a swimmer's reach (swimReach, 26), so a jump press climbs out onto it
  11: { h: 100, top: '#7d776c', side: '#5b554c', face: 'rock' },                   // the cliff: rock as high as the tower's roof, and so past the highest ledge he climbs (climbMax, 82): from the ground only free climbing goes up it (from the terrace, 46, its top is a ledge within his reach, as the roof's is)
  12: { h: 84, top: '#4a4458', side: '#6a6078', face: 'stone' },                 // a buttress against the yard's north wall, to dive into: too high for its top to be caught after the bonk (a lip is caught within 36 of his feet, and a jump and a dive take them 38 up)
  13: { h: 12, top: '#b8a888', side: '#7c6e58', face: 'stone' }, 14: { h: 24, top: '#b0a080', side: '#766850', face: 'stone' }, 15: { h: 48, top: '#a89878', side: '#70624c', face: 'stone' },
  16: { h: 68, top: '#a09070', side: '#6a5c46', face: 'stone' }, 17: { h: 80, top: '#988868', side: '#645640', face: 'stone' },   // (13 to 17: the drop garden's tops, ever higher: 12, 24, 48, 68 and 80. The fourth is 68 and not 64: a landing is 1, a hand to the ground or a roll, from a fall worth 64, and a run off a top of 64 is worth 63.95 by the step he leaves it on: .9999, and neither came. 68 is over it and under the fall that hurts, 72)
  18: hill(16, 0, 'e', true), 19: hill(32, 16, 'e', true), 20: hill(32), 21: hill(32, 16, 'w', true), 22: hill(16, 0, 'w', true),   // (18 to 22: a long hill, the plan's D1: up two cells to a level top, 32, and down its far side: 16 a cell, a grade of 1)
  23: hill(8, 0, 'e', true), 24: hill(16, 8, 'e', true), 25: hill(24, 16, 'e', true), 26: hill(32, 24, 'e', true), 27: hill(32, 0, 'e', true),   // (23 to 26: a gentle ramp to the same height in four cells, a grade of a half; 27: a steep one beside it, the whole 32 in one cell, a grade of 2. All of D1's are walked, as they were before the slide: its station is his feet on a slope, and its long hill is steeper than he would stand on)
  28: hill(96), 29: hill(96, 64, 'n'), 30: hill(64, 32, 'n'), 31: hill(32, 0, 'n'), 32: hill(16, 0, 's'),   // (28 to 31: the slide, the plan's D3: a top of 96 and a hill down from it southward in three cells, each falling 32, a grade of 2: over the steepest he stands on, .8, so he sits and slides; 32: the lip, a rise of 16 in one cell that ends in a drop)
  33: { h: 32, top: '#e4f0f4', roof: 'speckle', side: '#8fa8b4', face: 'rock' }, 34: icy(32, 24, 'n'), 35: icy(24, 16, 'n'), 36: icy(16, 8, 'n'), 37: icy(8, 0, 'n'),   // (33 to 37: the icy slope, the plan's D4: a snowy top of 32, which holds as ground does, and ice down from it southward in four cells, each falling 8: a grade of a half, which he walks on any other ground; on ice the steepest he stands on is .8 of its grip, so here he sits and slides)
  38: { h: 64, top: '#a09a86', side: '#6c6656', face: 'stone' },   // (38: the two towers the ladders stand against, the plan's E4: 64 high, over the highest lip a jump of his catches from the ground, so the ladder is the way up)
  39: { h: 3, top: '#b4a890', side: '#7a705c', face: 'stone' }, 40: { h: 16, top: '#b4a890', side: '#7a705c', face: 'stone' }, 41: { h: 40, top: '#b4a890', side: '#7a705c', face: 'stone' }, 42: { h: 68, top: '#b4a890', side: '#7a705c', face: 'stone' }, 43: { h: 84, top: '#b4a890', side: '#7a705c', face: 'stone' },   // (39 to 43: the measured wall's five heights, MEASURES, one stone)
  44: { h: 6, top: '#aca08a', side: '#74695a', face: 'stone' },
  45: { h: 30, top: '#8f8f9a', roof: 'speckle', side: '#63636e', face: 'rock' } };   // (45: the rock in the windy strip, the plan's G4: as tall as his chest and more, so its lee is out of the wind)   // (44: the kerb, the plan's G1: 6 high, over the 3 he walks up and under the 10 a sprint trips up onto, the engine's curb)
const YARD_LEGEND = { '#': 1, k: 2, L: 3, H: 4, b: 5, 1: 6, 2: 7, 3: 8, T: 9, B: 10, R: 11, W: 12, 4: 13, 5: 14, 6: 15, 7: 16, 8: 17, e: 18, E: 19, M: 20, D: 21, d: 22, p: 23, q: 24, r: 25, s: 26, S: 27, A: 28, u: 29, v: 30, w: 31, l: 32, I: 33, a: 34, c: 35, f: 36, h: 37, J: 38, j: 39, K: 40, n: 41, N: 42, O: 43, x: 44, Y: 45, i: { floor: 'ice' }, m: { floor: 'mud' }, o: { floor: 'oil' }, P: { floor: 'paved' }, '^': { floor: 'hot' }, '~': { floor: 'deep', block: true }, '-': { floor: 'water' }, ',': { floor: 'sand' }, g: { floor: 'tall' }, '>': { floor: 'belt' }, '@': 'hero' };
// the measured wall (the plan's bigger playground, the first of its three tools): five heights side by side, [its first column, its height, its
// letter], each what one way up is for at the yard's body's numbers: a step he walks up (3, his step); a height a jump at a run lands on (16, the
// knee-high blocks': over a block one cell deep it is the vault); one a jump catches at his chest and pulls up onto with no hang (40); the highest a
// jump at a run catches by its hands, to hang and then climb (68); and a lip out of reach (84: a jump from a stand beside the wall catches up to 80).
// Measured on the yard's own body, a height at a time (tools: none; the pull request says how). Each face has a rule, marked every four units
const MEASURE_ROW = 32, MEASURES = [[14, 3, 'j'], [16, 16, 'K'], [18, 40, 'n'], [20, 68, 'N'], [22, 84, 'O']];
for (const [, h] of MEASURES) E.SHAPES['pgRule' + h] = { parts: [['box', 'bone', [0, 0, 0], [5, .8, h]],
  ...Array.from({ length: Math.floor(h / 4) }, (_, i) => { const z = 4 * (i + 1), long = z % 16 === 0; return ['box', long ? 'iron' : 'walnut', [long ? 0 : -1, .5, z - .5], [long ? 5 : 3, .5, 1]]; })] };   // (a pale board up the face with a mark every 4 and a longer, darker one every 16: written facing south, as a shape is. Pale, where its first board was the ladders' wood and read as one of them)
function yardRows() {
  const g = Array.from({ length: YH }, () => Array(YW).fill('.'));
  const fill = (c0, r0, c1, r1, ch) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (r >= 0 && r < YH && c >= 0 && c < YW) g[r][c] = ch; };
  fill(1, 1, 14, 12, ','); fill(2, 2, 13, 11, '~');                     // the pond and its shore (north-west)
  fill(13, 2, 13, 11, '-'); fill(12, 2, 12, 7, '-');                    // its east edge is shallow: he wades there, knee deep, before he swims
  fill(4, 1, 9, 1, 'B');                                                // a low bank on its north shore (20 high), to climb out onto
  fill(4, 12, 12, 19, ','); fill(6, 12, 10, 18, '~');                   // a channel south of it, to swing across
  fill(17, 2, 21, 5, 'L');                                              // a ledge to catch (52 high)
  fill(27, 2, 33, 6, 'H');                                              // the tower (100): the lift goes up, the zip line comes down
  fill(14, 20, 23, 20, 'b');                                            // the beam
  fill(25, 17, 26, 17, 'k'); fill(13, 23, 13, 24, 'k');                 // knee-high blocks to vault
  fill(17, 25, 19, 26, 'L');                                            // a ledge by the crates
  [1, 2, 3, 3, 2, 1].forEach((ch, i) => fill(28 + i, 9, 28 + i, 10, String(ch)));   // steps south of the tower: up to a low terrace and down its far side, to walk over
  fill(34, 4, 37, 7, 'T');                                              // a terrace against the tower's east side (46 high), to hop down from; and what he comes down onto from the roof's east edge, lowered to hang from it first
  fill(34, 2, 42, 3, 'R'); fill(38, 4, 42, 6, 'R');                     // the cliff: rock east of the tower and the terrace, its top level with the roof. Its south face (five cells wide, at y 112) is the one he climbs: it faces the camera in every view of the yard, with open ground before it (a bay behind a spur, as it was first built, hid the climb in the isometric view)
  fill(44, 1, 44, 1, 'W'); fill(43, 1, 43, 1, 'L');                     // a buttress in the north-east corner, at the end of a clear run north: the wall a sprint, a long jump and a dive bonk off (the plan's C6), and west of it a lower one (52) whose lip a jump at it catches: there the catch wins
  fill(35, 11, 38, 14, 'g');                                            // a patch of long grass south of the terrace: a crouch sneaks in it (the floor tag 'tall')
  DROPS.forEach(([c0, ch]) => fill(c0, 1, c0 + 1, 3, ch));                // the drop garden, against the north wall of the east strip: five tops, each two cells by three, rising westward from its east end
  fill(48, 11, 48, 13, 'e'); fill(49, 11, 49, 13, 'E'); fill(50, 11, 52, 13, 'M'); fill(53, 11, 53, 13, 'D'); fill(54, 11, 54, 13, 'd');   // the hills, in the east strip south of the drop garden (the plan's D1): a long hill three cells wide, up two cells to a level top and down its far side, with a clear run at it from the west
  ['p', 'q', 'r', 's'].forEach((ch, i) => fill(48 + i, 16, 48 + i, 17, ch)); fill(51, 18, 51, 19, 'S'); fill(52, 16, 53, 19, 'M');   // and south of it a gentle ramp, four cells long, with a steep one beside it, one cell long, to the same top: the gentle one's south flank rises from the floor beside the way to the steep one
  fill(60, 1, 68, 2, 'A'); ['u', 'v', 'w'].forEach((ch, i) => fill(60, 3 + i, 68, 3 + i, ch));   // the slide, in the field east of the strip, against its north wall (the plan's D3): a top nine cells wide and the hill down from it to the south, three cells long; from its foot the west five columns have ten cells and more of flat ground to slide out on
  fill(65, 9, 68, 9, 'l');                                              // and its east four have the lip, three cells from the foot: a rise that ends in a drop
  fill(58, 1, 59, 2, '6');                                              // the way up, west of the top: a stone step half its height (48, the garden's stone), a climb onto it and a climb from it
  fill(72, 1, 74, 2, 'I'); ['a', 'c', 'f', 'h'].forEach((ch, i) => fill(72, 3 + i, 74, 3 + i, ch));   // slippery ground, east of the slide (the plan's D4): the icy slope, a snowy top and four cells of ice down from it to the south, three wide
  fill(71, 7, 82, 18, 'i');                                             // at its foot the rink: twelve cells of ice by twelve, a post in its middle (RINK) clear of the slope's way out onto it, and two columns of grass between it and the yard's east wall: what slides off the ice sitting stops on them
  fill(71, 20, 82, 22, 'm');                                            // a strip of mud along its south side, a cell of grass between: what slides off the rink stops in it
  fill(65, 21, 69, 25, 'o');                                            // and a small patch of oil in the open, south of the lip's landing, a clear run at it from the west (five cells by five: at a run he is on it a second, which is what a turn needs to put him down)
  fill(58, 17, 62, 17, '6');                                            // a wall to hang from in the field, south of the slide's way out (the plan's E3: the garden's stone, 48 high, five cells long and one thick): a climb onto it from either side, a slow step off its south edge into a hang, and along that face the weight swings (WEIGHT)
  fill(32, 22, 33, 24, 'J'); fill(38, 22, 39, 24, 'J');                 // two towers in the open south-east of the tree, four cells between them (the plan's E4, what #394 asks): a ladder up the east face of the west one, room on its top to walk on, and a ladder facing it on the east one, for the leap across (LADDERS). East of column 30, which is the zip line's way down: a tower under it would stop a rider
  fill(52, 23, 53, 25, 'M');                                            // an island of the hills' own height three cells south of the ramps' top (the plan's A9): a gap a jump of his own does not cross, and the engine's help does; and a top to climb down from
  fill(45, 20, 51, 26, '1'); fill(46, 21, 50, 25, 'P');                 // a paved court west of it, a tile to a cell, inside a curb of the stone steps' lowest stone (3 high: he steps over it, and no block goes up a step, so the stone blocks stay in their court): where the blocks stand, which move a whole tile at a push
  fill(COALS.c0, COALS.r0, COALS.c1, COALS.r1, '^'); fill(POOL.c0 - 1, POOL.r0 - 1, POOL.c1 + 1, POOL.r1 + 1, ','); fill(POOL.c0, POOL.r0, POOL.c1, POOL.r1, '~');   // the coals and the pool, at the south field's west end (the plan's G5): the bed to cross from the west, the pool in its ring of sand south of it
  fill(KERB.c0, KERB.r0, KERB.c1, KERB.r1, 'x');                          // the kerb, in the south field east of the eight (the plan's G1): a low flat across a straight he sprints along from the west
  MEASURES.forEach(([c0, , ch]) => fill(c0, MEASURE_ROW, c0 + 1, MEASURE_ROW, ch));   // the measured wall, in the south field (the bigger playground's first tool): five heights side by side, each two cells long and one thick, a run at it from the south
  fill(NARROW.c0, NARROW.row, NARROW.c1, NARROW.row, 'N'); fill(NARROW.c0, NARROW.row + 1, NARROW.c0, NARROW.row + 1, 'n'); fill(NARROW.c1, NARROW.row + 1, NARROW.c1, NARROW.row + 1, 'n');   // narrow places, in the south field (the plan's H7): a wall with a top at either end of its south face, for the shelf between them
  fill(GALE.rock[0], GALE.rock[1], GALE.rock[0], GALE.rock[2], 'Y'); fill(YBELT.c0, YBELT.r0, YBELT.c1, YBELT.r1, '>');   // what moves him, in the north-east corner (the plan's G4): a rock in the windy strip, and south of the strip a belt, eight cells by two
  fill(0, 0, YW - 1, 0, '#'); fill(0, YH - 1, YW - 1, YH - 1, '#'); fill(0, 0, 0, YH - 1, '#'); fill(YW - 1, 0, YW - 1, YH - 1, '#');
  g[18][16] = '@';                                                      // the start: in the open, between the poles and the beam
  return g.map(row => row.join(''));
}
const C = n => n * T + 8;   // a cell's middle
const TREE = { x: C(31) + 8, y: C(17) };   // where the tree to chop stands
const FISH = { x: C(1) + 2, y: C(10.5), face: 0 };   // where he stands to fish: the pond's west shore, the water before him
const ROD = { x: FISH.x + 5, y: FISH.y - 14, h: 14 };   // and where the rod waits, stuck in the sand at the water's edge
const SHALLOW = { base: '#58aee0', dark: '#4a9fd6', light: '#d8f6ff' };   // the shallows' water: paler than the deep
const POLES = [{ x: C(18), y: C(15), z: 0, h: 48, r: 2 }, { x: C(21), y: C(15), z: 0, h: 64, r: 2 }, { x: C(24), y: C(15), z: 0, h: 80, r: 2 }];
// the yard's ladders (the plan's E4; the engine's section 19b: the body's ladders list): one up each tower's inner face, facing each other. Each stands 4 out from its
// wall, on stand-offs, so the two are 56 apart, the leap #394 built them for (the towers' faces are whole cells, 64 apart). The list makes nothing solid and draws nothing: the yard draws them (pgLadder)
// the swinging log (what the plan's G7 asks of the playground; the engine's section 19f: the yard's new body is made with breakfall). In the south
// field, between the measured wall and the eight: a log hung by two ropes from a beam on two posts, swinging east and west across the ground
// between them (LOG: a pendulum's arc, shallow, as the hang wall's weight goes). A body it meets it throws down the way it is going
// (mover.knock(way, { down: true })), once a pass. Thrown down he lands on his back, lies and gets up; jump or the roll button pressed as he lands
// is the roll back onto his feet (mover.breakfell: the yard says so, with a thump and dust)
const LOG = { x: C(27), y: C(32), z: 9, reach: 30, period: 2.8, top: 70, half: 14, post: 20 };
E.SHAPES.pgLog = { parts: [['box', 'oak', [0, 0, -4], [8, LOG.half * 2, 8]], ['box', 'walnut', [0, -LOG.half - .4, -3], [6, .8, 6]], ['box', 'walnut', [0, LOG.half + .4, -3], [6, .8, 6]]] };   // the log, lying north and south (its ends darker)
E.SHAPES.pgLogPost = { parts: [['cyl', 'oak', [0, 0, 0], 2.4, LOG.top + 2]] };   // a post of its frame
E.SHAPES.pgLogBeam = { parts: [['box', 'oak', [0, 0, 0], [3, LOG.post * 2 + 6, 3]]] };   // and the beam across their tops
/** the log's swing, and its hit: where it is this step, and a knockdown the way it goes for a body it meets, once a pass (on: it is on him still) */
function logStep(dt) {
  const K = LOG, w = log, L = K.top - K.z; w.t += dt;
  const ph = w.t * Math.PI * 2 / K.period, dx = K.reach * Math.sin(ph); w.way = Math.cos(ph) >= 0 ? 1 : -1;
  w.x = K.x + dx; w.z = K.top - Math.sqrt(L * L - dx * dx);
  const near = Math.abs(mover.x - w.x) < 9 && Math.abs(mover.y - K.y) < K.half + 4 && mover.z < w.z + 5 && mover.z + 28 > w.z - 4;
  if (near && !w.on) { w.on = true; if (mover.knock(w.way > 0 ? 0 : Math.PI, { down: true })) { w.hits++; sfx('thud'); game.shake(2); } }
  else if (!near && Math.abs(mover.x - w.x) > 15) w.on = false;
  if (mover.breakfell) { log.rolls++; say(W('say.breakfall')); sfx('land'); game.particles.dust(mover.x, mover.y, mover.z + 1, 6, { speed: 34 }); }   // (the roll out of a knockdown, wherever he was thrown down: the engine's cue)
}
// the drill (what the plan's G8 asks of the playground; the engine's section 19g: the yard's new body is made with hitSides). In the south field's east
// end, a marked ground (DRILL) and a second sentry, who walks round whoever stands on it and strikes with his staff every so often: a light hit, a
// harder one, and one that throws him down, in turn (mover.knock(sentry, { weight })). The body keeps the way it faces, so as the sentry goes round
// the blows come from ahead, a side and behind, and his figure answers each by its side and weight (the plan's B4: the yard's figure has frame on).
// A hero at a run takes the light one whatever the turn (with stumble, the plan's G1, he stumbles on and keeps running). Past DRILL.keep from the
// ground's middle the sentry goes to the outside of him, so the next blow sends him back in; two and a half cells past the marks he lets him go
// and walks back to his post at the ground's north edge. No blow here costs a heart
const DRILL = { x: C(75.5), y: C(29), w: 4.5 * T, h: 2.5 * T, r: 20, reach: 27, lap: 7, every: 1.9, pace: 135, keep: 24 }, DRILL_WEIGHTS = ['flinch', 'stagger', 'down'];
const DRIG = { size: 1, outfit: 'tunic', hair: 'short', sleeves: 'long', armor: true, weapon: 'staff', hat: 'helmet', colors: { skin: '#c89870', hair: '#2a2420', cloth: '#8a4a3a', pants: '#40343a', boot: '#2a2420', belt: '#c8a040' } };
const drillPost = () => [DRILL.x, DRILL.y - DRILL.h - 9];
/** the drill's sentry, each step: round the hero while he is on the ground, a blow when it is time and he is in reach; else back to his post.
 *  still: the yard as in the game, where he only stands his post */
function drillStep(dt, still) {
  const K = DRILL, d = drill, m = d.on ? 2.5 * T : 0, on = !still && Math.abs(mover.x - K.x) < K.w + m && Math.abs(mover.y - K.y) < K.h + m && mover.z < 14, [px, py] = drillPost();   // (m: once he is at him, two and a half cells past the marks: a blow that throws the hero over them is not the end of it)
  if (on) { const far = Math.hypot(mover.x - K.x, mover.y - K.y); d.a += far > K.keep ? E.clamp(E.angDiff(d.a, Math.atan2(mover.y - K.y, mover.x - K.x)), -dt * 5, dt * 5) : dt * Math.PI * 2 / K.lap; }   // (round him; far from the middle, to the outside of him)
  const tx = on ? mover.x + Math.cos(d.a) * K.r : px, ty = on ? mover.y + Math.sin(d.a) * K.r : py, dx = tx - d.x, dy = ty - d.y, l = Math.hypot(dx, dy), sp = dt > 0 ? Math.min(K.pace, l / dt) : 0;
  const vx = l > .01 ? dx / l * sp : 0, vy = l > .01 ? dy / l * sp : 0; d.x += vx * dt; d.y += vy * dt; d.on = on;
  const away = still ? 1e9 : Math.hypot(mover.x - d.x, mover.y - d.y);
  d.facing = on ? Math.atan2(mover.y - d.y, mover.x - d.x) : l > 1 ? Math.atan2(vy, vx) : Math.PI / 2;   // (his face to the hero as he goes round him; at his post, to the ground)
  if (d.att.update(dt) === 'active' && on && away < K.reach) {   // the blow lands: the next weight of the three
    const fast = mover.onGround && Math.hypot(mover.vx, mover.vy) > mover.run * .6, w = fast ? 'flinch' : DRILL_WEIGHTS[d.n % 3];   // (a runner: the light one, and the turn stays where it was)
    if (mover.knock(d, { weight: w })) { if (!fast) d.n++; d.hits[w]++; d.last = w; d.word = W('say.hit.' + w); sfx(w === 'flinch' ? 'bump' : 'thud'); if (w === 'down') game.shake(2); }
  }
  d.cool -= dt;
  if (on && d.cool <= 0 && !d.att.busy && away < K.reach - 3 && away > 8 && mover.onGround && !mover.downed && !(mover.stun > 0) && !mover.action) { d.att.start(); d.cool = K.every; }
  d.rig.update(dt, { x: d.x, y: d.y, z: 0, vx, vy, facing: d.facing, gait: true, attack: d.att.state });
}
// the beams (what the plan's D6 asks of the playground; the engine's section 19h: the yard's new body is made with clearance, so he is as tall as
// his stance and minds what is over his head). Along the south wall east of the wire, four beams across a lane he comes down from the west, each
// lower than the last (BEAMS.list: [x, the height of its underside]). 40 is over his head: a jump under it meets it and he drops straight down. 26:
// he ducks under it at the pace he had. 16: he goes down on hands and knees, crawls through, and gets up by himself on the far side. 8: lower than
// he can go, a wall to him. Each is a solid of the map's above the ground, on two posts; its south post stands against the yard's wall, and the
// way round is by the north. The yard says DUCKING and HEAD BUMP (BEAMS.bumps counts them)
const BEAMS = { y: C(35), len: 34, thick: 4, list: [[C(73.5), 40], [C(76.5), 26], [C(79.5), 16], [C(82.5), 8]], bumps: 0, was: 0 };
E.SHAPES.pgBeam = { parts: [['box', 'oak', [0, 0, 0], [4, BEAMS.len, BEAMS.thick]]] };   // a beam lying north and south
for (const [, h] of BEAMS.list) E.SHAPES['pgBeamPost' + h] = { parts: [['cyl', 'oak', [0, 0, 0], 2, h + BEAMS.thick]] };   // and a post for each end of it
// the pond's depth (what the plan's E8 asks of the playground; the engine's sections 13e and 19i: the yard's new body is made with swimUnder). The
// yard's deep water is POND.deep under its surface, the pond, the channel south of it and the coals' pool alike, and toward the pond's east shore,
// where he wades, its bed comes up in two shelves (POND.shelves: [the depth, [column, first row, last row]...]): under the surface each is a wall
// to him as high as the step up. Afloat, crouch held takes him under and down to the bed, jump held up, a jump press is a kick upward, and let go
// he rises by himself. The yard says UNDER WATER, and marks the surface with a ring where he goes under and where he comes up (pondStep)
const POND = { deep: 40, shelves: [[26, [10, 2, 7], [11, 8, 11]], [14, [11, 2, 7], [12, 8, 11]]], was: 0, dives: 0 };
function pondStep() {
  const u = mover.underwater || 0;
  if (u > 1 && !(POND.was > 1)) { POND.dives++; splash(mover.x, mover.y, 3); sfx('bump'); }
  if (!(u > 0) && POND.was > 1 && mover.swimming) { splash(mover.x, mover.y, 6); sfx('land'); }
  POND.was = u;
}
// the lantern and the boulder (what the plan's F10 asks of the playground; the engine's section 19j: a thing says how it is carried). On the open
// ground east of the pond, clear of the slimes, who would knock them out of his hands (CARRY): a lantern (carry: 'hand'), taken on the move and carried in one hand at his side with every gait and the jump
// left free, and a boulder (carry: 'arms'), which he stops to lift, holds against his belly and walks slowly with. The use button takes each. With
// the lantern in his hand it sets it down (mover.putDown: crouch no longer does) and the attack button throws it; the boulder either button
// heaves, and crouch sets it down. Each lies where it comes to rest (a thrown thing that would land in the water the engine puts back on the shore),
// and the station's reset point puts both back at their places. The villager, a few steps east, takes the lantern from his hand and gives it back
// (handing, below). Each of the three stands between two of the poles' columns (the poles are four rows
// south, and up to 80 high): in the views that look north no pole is in front of him or of them
const CARRY = [{ id: 'lantern', at: [22.5, 11], r: 3, h: 8, carry: 'hand', shape: 'pgLantern' }, { id: 'boulder', at: [20, 11], r: 9, h: 14, carry: 'arms', shape: 'pgBoulder' }];
E.SHAPES.pgLantern = { parts: [['cyl', 'iron', [0, 0, 0], 2, 1], ['cyl', 'flame', [0, 0, 1], 1.4, 4], ['cyl', 'iron', [0, 0, 5], 2.2, 1], ['box', 'iron', [0, 0, 6], [.8, .8, 2]]] };   // a lantern: a flame between two iron plates, a ring to hold it by
E.SHAPES.pgBoulder = { parts: [['cyl', 'granite', [0, 0, 0], 8.5, 6, { r2: 9 }], ['cyl', 'granite', [0, 0, 6], 9, 4, { r2: 7.5 }], ['cyl', 'granite', [0, 0, 10], 7.5, 4, { r2: 4 }]] };   // a boulder: three rounds of stone
/** the lantern and the boulder, each step: one in his hands goes with him (the engine's); a loose one falls, slides and comes to rest */
// what moves him (what the plan's G4 asks of the playground, #444; the engine's sections 13f and 19n: the yard's new body is made with forces).
// In the yard's north-east corner, east of the icy slope: a windy strip three rows deep (GALE), where while he is on it a gust blows from the
// east for 2.2 seconds in every five (long enough to blow him five cells back from the reset point, and not into the wall at the strip's west end; the map's wind is one for the whole map, and only his body minds it: the yard sets it by
// where he is, as the engine says a game does), with a rock near its east end, across two of its three rows, to stand behind; and south of the strip a belt
// (YBELT: eight cells by two of the floor 'belt', which the map's carry table has going east at 50). In the channel south of the pond the
// water runs south at 30 (STREAM: each of its cells, by map.setCarry). The band says which has him, and the yard draws each: streaks on the
// gust, marks that travel on the belt and on the stream
const GALE = { c0: 75, c1: 84, r0: 1, r1: 3, v: [-180, 0], calm: .6, on: 2.2, off: 2.8, t: 0, blowing: false, gusts: 0, rock: [83, 2, 3] }, YBELT = { c0: 76, c1: 83, r0: 5, r1: 6, v: [50, 0] }, STREAM = { c0: 6, c1: 10, r0: 13, r1: 18, v: [0, 30] };
// Narrow places, in the south field between the ring's eight and the gestures' ground (NARROW; the engine's sidle, the plan's H7). A wall 68 high
// runs east and west, and at either end of its south face a top 40 high stands against it, a cell square. Between the two tops a stone shelf 8 deep
// runs along the face at their height (a solid of the map's): too narrow to walk, so he turns his back to the wall and shuffles along it. South of
// it two stones stand 7 apart, shoulder high and 40 long (two more solids): the gap between them is narrower than his shoulders, and he turns
// sideways to go through. The gap runs north and south, so the views that look from the south see him in it from its mouth: run east and west,
// the near stone hid all of him but his outline. Each sign stands by its thing, where it does not reach another's ground: the ring's sign and
// the gestures' reach this field too (the gap's stands over its far mouth, a little west, clear of the gestures' plate)
const NARROW = { c0: 39, c1: 45, row: 27, shelf: { deep: 8, top: 40 }, gap: { x: C(43.75), y: 32 * T, wide: 7, len: 40, deep: 16, top: 30 } };
Object.assign(NARROW.shelf, { x0: (NARROW.c0 + 1) * T, x1: NARROW.c1 * T, y: (NARROW.row + 1) * T });   // (the shelf's two ends, and the wall's face it runs along)
E.SHAPES.pgShelf = { parts: [['box', 'granite', [0, 0, 0], [NARROW.shelf.x1 - NARROW.shelf.x0, NARROW.shelf.deep, NARROW.shelf.top]]] };
E.SHAPES.pgSlab = { parts: [['box', 'granite', [0, 0, 0], [NARROW.gap.deep, NARROW.gap.len, NARROW.gap.top]]] };
const BELTWAY = { a: '#5c6070', b: '#525666', size: 8 };   // the belt's two plates
const inCells = (K, b) => b.x >= K.c0 * T && b.x < (K.c1 + 1) * T && b.y >= K.r0 * T && b.y < (K.r1 + 1) * T;
/** the gusts, each step: on the windy strip the map's wind is the gust's while one blows, and still air between; off the strip, still air */
function galeStep(dt) {
  const G = GALE, on = PS.version === 'new' && inCells(G, mover); let blow = false;
  if (on) { G.t += dt; blow = (G.t + G.off - G.calm) % (G.on + G.off) >= G.off; } else G.t = 0;   // (a moment of calm as he comes onto it, then a gust)
  if (blow === G.blowing) return;
  G.blowing = blow; map.wind = blow ? G.v : null; if (blow) { G.gusts++; sfx('whoosh'); }
}
// a thing given and taken (the plan's H2; the engine's section 11h: E.handOver). With the lantern in his hand, before the villager and within
// HAND_REACH of him, the use button gives it to him; with empty hands there it takes it back. From the press until the taker's hand is back
// the lantern is the yard's own (handing: { to, L, A, B, passed, t }): it is in the giver's hand until the hands have met (the engine's pass),
// crosses to the taker's over a tenth of a second, and is in the taker's from then. A pair cut short before they met leaves it the giver's.
// vill.has: he holds it, at his side, as the hero does (his figure is told carryHand). The engine moves no thing: all of this is the game's,
// and so is where the two stand: until their hands meet the hero is eased to an arm and a half from him (handGap), where the hands do meet.
// handSettle: for a third of a second after the hero has it again, the lantern goes from his hand's own place to where his body carries it
const HAND_REACH = 20;
let handing = null, handSettle = 0;
const handGap = () => 1.45 * (yrig.o.armUpper + yrig.o.armLower) * (yrig.o.size || 1);
const handy = () => !!vill && Math.hypot(mover.x - vill.x, mover.y - vill.y) < HAND_REACH && Math.abs(mover.z - vill.z) < 4;
const handAt = (rig, at) => { const o = rig.worldOffset(rig.J.handR); return [at.x + o[0], at.y + o[1], (at.z || 0) + o[2] + .8]; };   // (its foot just over the fist, as the body's own carry draws it)
function handStart(to) {
  const L = to === vill ? mover.holding : vill.has; if (!L || handing || !handy()) return false;
  const P = to === vill ? E.handOver(mover, vill.rig, { pass: () => handPass() }) : E.handOver(vill.rig, mover, { pass: () => handPass() }); if (!P) return false;
  L.heldBy = vill; L.thrown = null; vill.has = null; handing = { to, L, A: P[0], B: P[1], passed: false, t: 0 };   // (heldBy: his body lets go of what the game has taken, and nothing else picks it up)
  mover.facing = Math.atan2(vill.y - mover.y, vill.x - mover.x); return true;
}
/** a thing changing hands, or in the villager's, is let go of (a reset point, another version of the hero): it falls where it is */
function handQuit() { handSettle = 0; if (handing) { const H = handing; handing = null; if (!H.A.done) H.A.cancel(); if (!H.B.done) H.B.cancel(); } if (vill) vill.has = null; }
function handPass() { if (!handing) return; handing.passed = true; say(W(handing.to === vill ? 'say.handed' : 'say.taken_back')); sfx('pickup'); }
/** the lantern's place while it is the yard's (each step, after both figures' own): in a hand, or on its way across */
function handStep(dt) {
  if (!vill) return;
  if (!handing) {
    if (vill.has) { const p = handAt(vill.rig, vill); Object.assign(vill.has, { x: p[0], y: p[1], z: p[2] }); }
    const T = mover.holding; if (handSettle > 0 && T && T.carry === 'hand') { handSettle -= dt; const p = handAt(yrig, mover), u = E.clamp(1 - handSettle / .33, 0, 1), k = u * u * (3 - 2 * u); Object.assign(T, { x: p[0] + (T.x - p[0]) * k, y: p[1] + (T.y - p[1]) * k, z: p[2] + (T.z - p[2]) * k }); } else handSettle = 0;   // (drawn so: his body puts it in its place again on its next step)
    return;
  }
  const H = handing, L = H.L, mine = [yrig, mover], his = [vill.rig, vill], giver = H.to === vill ? mine : his, taker = H.to === vill ? his : mine;
  const a = handAt(giver[0], giver[1]), b = handAt(taker[0], taker[1]); if (H.passed) H.t = Math.min(1, H.t + dt / .1);
  const k = H.t * H.t * (3 - 2 * H.t); Object.assign(L, { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, z: a[2] + (b[2] - a[2]) * k });
  const back = !H.passed && (H.A.done || H.B.done), over = H.passed && (H.B.done || H.B.beat === 'rest'); if (!back && !over) return;   // (over as the taker's hand starts back to its side: it comes to rest holding it)
  handing = null; const mineNow = (H.to === vill) === back;   // (cut short before the hands met it is the giver's still; else the taker's)
  if (!mineNow) { vill.has = L; return; }
  L.heldBy = null; L.vx = L.vy = L.vz = 0; const f = mover.facing; if (mover.take(L, 12)) { mover.facing = f; handSettle = .33; } else if (L.onGround !== undefined) L.onGround = false;   // (his body has it again, facing as he did: its take turns to a thing; a hand that cannot hold it now lets it fall where it is)
}
function carryStep(dt) {
  if (reachFor) { const q = reachFor; q.t -= dt; if (mover.holding || q.what.heldBy || q.what.gone > 0 || q.t <= 0) reachFor = null; else if (mover.take(q.what)) { sfx('pickup'); reachFor = null; } }   // (a press of the use button on a thing not yet in reach)
  for (const p of carries) { if (p.heldBy) continue; p.update(dt, map); if (p.crashed) sfx(p.carry === 'arms' ? 'thud' : 'bump'); }
}
// the coals, the brazier and the pool (what the plan's G5 asks of the playground; the engine's section 19e: the yard's new body is made with
// hotGround). At the south field's west end: a bed of coals six cells long and three wide to cross from the west (COALS: a floor tagged 'hot': his
// feet on it, a foot snaps up and he hops, foot to foot, and a jump clears it); south-east of it, off the line he crosses on, a brazier (BRAZIER: a
// touch of it sets him on fire for three seconds, mover.burning, and he runs and cannot stop); and south of the bed a pool of deep water in a ring
// of sand, a second's run from the brazier, which puts him out. The engine hurts nobody: what a hop costs here is a tick and sparks, and no heart
const COALS = { c0: 4, c1: 9, r0: 29, r1: 31, stings: 0, t: 0, was: false }, BRAZIER = { x: C(11.5), y: C(33), r: 5.5, secs: 3 }, POOL = { c0: 6, c1: 7, r0: 34, r1: 35 };
const EMBER = { base: '#3b2620', dark: '#23140f', light: '#f0702a' };   // the coals: dark, with live embers
E.SHAPES.pgBrazier = { parts: [['cyl', 'iron', [0, 0, 0], 2, 7], ['cyl', 'iron', [0, 0, 7], BRAZIER.r, 4], ['cyl', 'flame', [0, 0, 11], BRAZIER.r - 1.3, 1.5]] };   // a brazier: an iron bowl of fire on a foot
/** a step of the coals' station: the tick and the sparks of a hop (mover.stung, the engine's cue), the brazier's touch, the flames he trails while he burns and the steam where the water puts him out */
function coalsStep(dt) {
  const m = mover; if (m.stung) { COALS.stings++; sfx('hit'); game.particles.fire(m.x, m.y, m.z + 1, 4, { speed: 30 }); }
  if (!m.burning && !m.swimming && m.z < 16 && Math.hypot(m.x - BRAZIER.x, m.y - BRAZIER.y) < BRAZIER.r + m.r + 3) { m.burning = BRAZIER.secs; sfx('whoosh'); }
  const on = !!m.burning; if (on && (COALS.t += dt) > .07) { COALS.t = 0; game.particles.fire(m.x, m.y, m.z + 14, 2, { speed: 22 }); }
  if (!on && COALS.was && m.swimming) { game.particles.smoke(m.x, m.y, m.z + 6, 6); sfx('land'); }   // (put out: the engine has water end it)
  COALS.was = on;
}
// the kerb and the wire (what the plan's G1 asks of the playground; the engine's section 19d: the yard's new body is made with stumble). In the
// south field, east of the eight: a straight to sprint along eastward, a kerb across it (KERB: a low stone flat, six cells long, 6 high) and, a
// stumble's length past its far end, a wire across the same straight (WIRE: pegged a hand above the grass). The kerb is the engine's own rule: met
// at a sprint he trips up onto it and goes on, at a run it stops him. The wire is the page's: crossed on his feet faster than a walk it trips him
// (mover.trip(), the game's own call); a walk steps over it and a jump clears it
const KERB = { c0: 56, c1: 61, r0: 30, r1: 35, h: 6 }, WIRE = { x: 67 * T, y0: 30 * T, y1: 36 * T, z: 5, pace: 50, t: 0, px: null };
E.SHAPES.pgPeg = { parts: [['cyl', 'oak', [0, 0, 0], 1.3, WIRE.z + 2]] };   // a peg of the wire's, at each end of it
/** a step of the wire: the yard's body crossing it on his feet, faster than a walk, is tripped the way he goes (his stumble is the engine's) */
function wireStep(dt) {
  WIRE.t = Math.max(0, WIRE.t - dt); const px = WIRE.px, m = mover; WIRE.px = m.x;
  if (px === null || (px - WIRE.x) * (m.x - WIRE.x) >= 0 || m.y <= WIRE.y0 || m.y >= WIRE.y1 || !m.onGround || m.z > 2 || Math.hypot(m.vx, m.vy) <= WIRE.pace) return;
  if (m.trip()) WIRE.t = .5;   // (it twangs)
}
const LADDER_H = 64, LADDERS = [{ x: 34 * T + 4, y: C(23), h: LADDER_H, face: 0 }, { x: 38 * T - 4, y: C(23), h: LADDER_H, face: Math.PI }];
E.SHAPES.pgLadder = { parts: [['box', 'oak', [-5, 0, 0], [1.6, 1.6, LADDER_H + 5]], ['box', 'oak', [5, 0, 0], [1.6, 1.6, LADDER_H + 5]], ['box', 'oak', [-5, -2.4, LADDER_H - 3], [1.4, 4.8, 1.4]], ['box', 'oak', [5, -2.4, LADDER_H - 3], [1.4, 4.8, 1.4]],
  ...Array.from({ length: LADDER_H / 8 }, (_, i) => ['box', 'oak', [0, 0, 8 * (i + 1) - .7], [10, 1.2, 1.4]])] };   // (written facing south, as a shape is: two rails a little over the top, a stand-off from each to the wall behind, and a rung every 8, where the engine has his hands and feet)
const RAILS = [{ x: C(14), y: C(6), z: 50, x2: C(1), y2: C(6), z2: 50 },                   // monkey bars over the pond
  { x: C(30), y: C(5), z: 150, x2: C(30), y2: C(25), z2: 34, slide: true }];               // the zip line off the tower
const PIV = { x: C(8), y: C(15), z: 140 };   // the rope's top, over the channel
const RINK = { x: 77 * T, y: 13 * T };   // the rink's middle, where its post stands
const ROPE = { min: 40, max: 100 };   // how short the rope swing's rope reels in and how long it pays out (the Mover's swinging.len): its top is 140 up and his hands 33 over his feet, so reeled in he hangs 67 up, and paid out his feet clear the water
const POST = { x: C(55), y: C(17.5), facing: -Math.PI / 2 };   // the sentry's post: east of the ramps' top, looking north, his back to the south
const SHOVE_GRID = { grid: T };   // (the Mover's shove beside a stone block: whole steps of a cell)
const PAVE = { a: '#8f8a80', b: '#848076', size: T };   // the paved patch's two stones, a tile to a cell
const ICE = { base: '#cfe8f2', dark: '#b2d4e4', light: '#f6fdff' }, MUD = { base: '#5c4a34', dark: '#473826', light: '#70603f' }, OIL = { base: '#2b2733', dark: '#1b1922', light: '#5b4c7c' };   // the slippery floors: ice scored with pale lines, mud, and oil with a sheen
// the drop garden (the plan's C2, and the bigger playground's table): tops of 12, 24, 48, 68 and 80 over flat ground, to
// step, hop and run off, [its west column, its letter]. They are stairs too: from the east end a jump takes each. Its
// ground is the strip south of it, DROP_X0 on east: no sail opens there (a press in the air is the landing's own)
const DROPS = [[54, '4'], [52, '5'], [50, '6'], [48, '7'], [46, '8']], DROP_X0 = 45 * T;
// where he climbs any wall (the Mover's climbAny): round the cliff's rock, by place. climbAny is one
// switch on the whole body, and with it on a jump at a wall takes hold of it where it would kick off, so everywhere
// else in the yard it is off and the wall kick is the yard's
const CLIFF = { x0: 38 * T - 12, y0: 2 * T - 12, x1: 43 * T + 8, y1: 7 * T + 20 }, WALL_REACH = 30;   // (WALL_REACH: how far over his feet his hands hold a wall he climbs, for where his figure is drawn in a steep view: the engine's own 30, which he hangs under a lip and from which a jump press pulls him up onto a wall's top, so a hold turns into a lip with no jump of his figure)
// where a jump press in the air opens the glide (the Mover's glide): the field east of the terrace and the cliff's top
// over it, whose south edge he leaps from. By place too: with it on, a press in the air a little early for a wall kick, or after
// letting go of a rope, a pole or the bars, would open the sail in the rest of the yard. And the fan in that field: the
// updraft over it is the Mover's lift, a speed upward for as long as he glides within r of it, fading out toward top
const GLIDE_X = 38 * T, FAN = { x: C(41), y: C(10.5), r: 26, top: 170, lift: 64 };
// the long grass: where a crouch sneaks. The Mover sneaks in a crouch only without its crawl, and the yard's body crawls,
// so the page switches crawl off while his feet are on the patch's floor ('tall'). Its floor is a darker grass, and its
// tufts (a place and a height each, set out from the map as the yard opens) are the page's to draw, to his thighs, and in a
// steep view as tall beside him as in any other (MOV_tall, as the bars are)
const TALL = { base: '#3f8a45', dark: '#2f6e38', light: '#57a85a' };
let tufts = [];
const YARD_SIGNS = [[C(7), C(6), 76, 'monkey_bars'], [C(7), C(9), 18, 'raft'], [C(8), C(15), 156, 'rope_swing', 5 * T], [C(19), C(6), 64, 'ledge_jump'],
  [C(25), C(7), 28, 'lift'], [C(30), C(12), 134, 'zip_line'], [C(21), C(16), 96, 'poles'], [C(18), C(21), 36, 'beam'],
  [C(23), C(22), 34, 'crates'], [C(7), C(21), 30, 'slimes'], [C(15), C(16), 46, 'chest'], [C(19), C(17), 38, 'herb'], [C(15), C(8), 36, 'lever'], [C(13), C(1), 30, 'shallows'], [C(27), C(11), 44, 'talk'], [C(30), C(13), 32, 'bench'], [TREE.x, TREE.y, 64, 'tree'], [ROD.x + 6, ROD.y, 44, 'rod'], [C(30.5), C(9.5), 46, 'steps'], [C(25.5), C(17), 30, 'vault'], [C(35.5), C(6), 62, 'terrace'], [C(32.5), C(5), 118, 'roof'], [C(4.5), C(1), 36, 'bank'], [C(40), 7 * T + 6, 70, 'cliff'], [C(41), C(5), 122, 'glide'], [FAN.x, FAN.y, 44, 'fan'], [C(43.5), C(3), 106, 'bonk'], [C(36.5), C(12.5), 30, 'grass'], [C(50.5), C(5), 30, 'drops', 7 * T], [C(51), C(14.5), 46, 'hills', 7 * T], [C(62), C(6.5), 50, 'slide', 7 * T], [C(67), C(6.5), 50, 'lip', 6 * T],
  [C(72), RINK.y, 46, 'rink', 9 * T], [C(73), C(4.5), 50, 'icehill'], [C(76.5), C(21), 30, 'mud', 5 * T], [C(67), C(23), 30, 'oil', 6 * T],
  [C(52.5), C(20), 50, 'gap'], [C(52.5), C(24.5), 50, 'climbdown', 2.5 * T], [POST.x, POST.y, 44, 'takedown', 5 * T], [C(48), C(23), 34, 'blocks', 5 * T], [C(58), 17 * T + 8, 62, 'grip', 5 * T], [C(35.5), C(23), 92, 'ladders', 5 * T], [C(18.5), C(MEASURE_ROW), 104, 'measure', 7 * T], [EIGHT.x, EIGHT.y, 60, 'ring', 7 * T], [C(54.5), C(29), 40, 'kerb', 7 * T], [C(67), C(29), 40, 'wire', 7 * T], [C(6.5), C(28), 40, 'coals', 6 * T], [LOG.x, 30 * T, 84, 'log', 7 * T], [C(46.5), C(30), 40, 'gestures', 4 * T], [DRILL.x, DRILL.y, 48, 'drill', 5.5 * T], [C(76.5), C(35.5), 64, 'beams', 6.5 * T], [C(3.5), C(5.5), 30, 'dive', 3 * T], [C(21.5), C(11), 30, 'carry', 3.5 * T], [C(79.5), C(2), 44, 'wind', 5 * T], [C(78), C(6), 26, 'belt', 5 * T], [C(5.5), C(13), 30, 'current', 2.5 * T], [C(NARROW.c0 + 2), C(NARROW.row), 78, 'sidle', 4 * T], [NARROW.gap.x - 18, NARROW.gap.y - NARROW.gap.len / 2, 42, 'squeeze', 4 * T]];   // (the rink's plate stands at its west edge, where he comes onto it)
// (the bonk's plate stands over the cliff's top, 100: lower than that, the cliff's rows south of it cover its first
// letter from above)
// (a fifth number is a station's own reach, where it is wider than a sign's 3.5 cells: the drop garden is ten cells long)
// a station's reset point, [x, y, z, the way he faces]: where its address stands him (#playground/yard/<hero>/<version>/
// <station>), at rest and facing the station, and where PG.spot(id) puts him again. A tool opens a station by it
const YARD_SPOTS = { vault: [C(25.5), C(19.5), 0, -Math.PI / 2], terrace: [C(35.5), C(4.5), 46, Math.PI / 2],
  roof: [C(32), C(5), 100, 0], bank: [C(2.5), C(1), 0, 0], cliff: [C(40), 9 * T, 0, -Math.PI / 2],
  glide: [C(41), C(3), 100, Math.PI / 2], bonk: [C(44), C(5), 0, -Math.PI / 2], grass: [C(36.5), C(15.5), 0, -Math.PI / 2],
  drops: [C(50.5), C(6.5), 0, -Math.PI / 2], hills: [C(45.5), C(12), 0, 0],
  slide: [C(62), C(1.5), 96, Math.PI / 2], lip: [C(66.5), C(1.5), 96, Math.PI / 2],   // (the slide's two: on its top, the hill before him)
  rink: [C(64.5), RINK.y + 2 * T, 0, 0], icehill: [C(73), C(1.5), 32, Math.PI / 2], mud: [C(76.5), C(24.5), 0, -Math.PI / 2], oil: [C(62), C(23), 0, 0],
  rope_swing: [C(4), C(15), 0, 0], gap: [C(52.5), C(18.5), 32, Math.PI / 2], climbdown: [C(52.5), C(24), 32, Math.PI / 2], takedown: [POST.x, C(20.5), 0, -Math.PI / 2], blocks: [C(43.5), C(22), 0, 0], grip: [C(60), C(15.5), 0, Math.PI / 2], ladders: [34 * T + 24, C(23), 0, Math.PI], measure: [C(18.5), C(MEASURE_ROW + 3), 0, -Math.PI / 2], ring: [EIGHT.x, EIGHT.y, 0, -Math.PI / 2], kerb: [C(50.5), 33 * T, 0, 0], wire: [C(62.5), 33 * T, 0, 0], coals: [C(2), C(30), 0, 0], log: [LOG.x + 14, C(35), 0, -Math.PI / 2], gestures: [C(48.5), C(28.5), 0, Math.PI / 2], drill: [DRILL.x, DRILL.y, 0, Math.PI / 2], beams: [C(70.5), BEAMS.y, 0, 0], dive: [C(1), C(5.5), 0, 0], carry: [C(22.5), C(13), 0, -Math.PI / 2], wind: [C(80.5), C(2), 0, 0], belt: [C(75), 6 * T, 0, 0], current: [C(5), C(13.5), 0, 0], sidle: [C(NARROW.c0), NARROW.shelf.y + 5, NARROW.shelf.top, 0], squeeze: [NARROW.gap.x, NARROW.gap.y + NARROW.gap.len / 2 + 14, 0, -Math.PI / 2] };   // (the wind's: in the strip, facing the gust, the rock two cells ahead and room behind him to be blown back over through a whole gust; the belt's: a step west of its west end; the current's: on the channel's west shore, near its head)   // (the gestures': south-east of its sign, facing west, so the sign is ahead and to his right hand)   // (A9's five: on the channel's west shore, the rope ahead over the water; on the ramps' top, the gap before him; on the island, a step from its south edge; behind the sentry; west of a stone block, its court's curb between)   // (the slippery ground's four: a run west of the rink, its post ahead and a little to his left; on the icy slope's top; south of the mud; a run west of the oil)   // (the ladders': a step east of the west tower's ladder, facing it)
E.SHAPES.pgRaft = { parts: [['box', 'oak', [0, 0, 0], [40, 30, 4]]] };
E.SHAPES.pgBlock = { parts: [['box', 'granite', [0, 0, 0], [15, 15, 13]]] };   // a stone block to push a whole tile at a time
E.SHAPES.pgPost = { parts: [['cyl', 'oak', [0, 0, 0], 2.6, 30], ['cyl', 'iron', [0, 0, 30], 3.2, 1.5]] };   // the rink's post, to turn round
// the weight that swings along the hang wall's south face (the plan's E3: something that hits him on his hold). A sandbag
// on a rope from a mast on the wall's top: it goes to and fro along the face at the height of his chest as he hangs,
// 36 each way from the wall's middle, once round in 4.4 seconds. So in the middle of the wall it passes him every 2.2
// seconds, inside the three a grip needs to rest, and its second hit takes him off; at an end of its swing it comes
// once a round, and he holds on every time, by one hand and then the other. It touches nothing on the ground or on the top
const WEIGHT = { x: C(60), y: 18 * T + 5, z: 34, reach: 36, period: 4.4, top: 136, mast: [C(60), 17 * T + 8, 48] };
E.SHAPES.pgMast = { parts: [['cyl', 'oak', [0, 0, 0], 2.2, 90], ['box', 'oak', [0, 6.5, 86], [3, 17, 3]]] };   // its mast, an arm out over the face
E.SHAPES.pgBenchBack = { parts: [['box', 'oak', [0, 0, 0], [26, 3.5, 5]]] };   // a bench: what is solid of it is its back half (he sits with his legs over the front)
E.SHAPES.pgBench = { parts: [['box', 'oak', [0, 1.75, 3.6], [26, 7, 1.4]], ['mirror', 'x', ['box', 'granite', [9.5, 1.75, 0], [3, 6, 3.6]]]] };   // (and what is drawn of it: a plank on two stones)
// a tree to chop down: what is solid of it is its trunk (treeTrunk), and felled, its stump; what is drawn is the tree
// (yardTree) and, as it goes over, the tree tipped about the cut (treeFall: tip degrees over, toward dir degrees)
const TREE_PARTS = z => [['cyl', 'bark', [0, 0, z], 3.4, 9, { r2: 3.25 }], ['use', 'tree', [0, 0, z + 8], { h: 46, seed: 3 }]];   // (the engine's tree on a longer trunk: its crown clear of where the axe bites)
E.SHAPES.pgTrunk = { parts: [['cyl', 'bark', [0, 0, 0], 3.2, 36]] };
E.SHAPES.pgTree = { parts: TREE_PARTS(0) };
E.SHAPES.pgStump = { parts: [['cyl', 'bark', [0, 0, 0], 3.5, 5, { r2: 3.1 }], ['cyl', 'oak', [0, 0, 5], 2.6, .3]] };
E.SHAPES.pgTreeFall = { params: { tip: 0, dir: 0 }, make: ({ tip, dir }) => [['group', [0, 0, 5], [0, tip, dir], [['group', [0, 0, 0], -dir, TREE_PARTS(-5)]]]] };
E.SHAPES.pgLever = { parts: [['box', 'granite', [0, 0, 0], [6, 6, 8]], ['box', 'iron', [0, 0, 8], [3, 3, 1]]] };
E.SHAPES.pgLift = { parts: [['box', 'iron', [0, 0, 0], [30, 30, 6]]] };
E.SHAPES.pgChestOpen = { parts: [['box', 'oak', [0, 0, 0], [16, 10, 8]], ['mirror', 'x', ['box', 'iron', [5.5, 0, 0], [1.5, 11, 8.5]]], ['box', 'gold', [0, .5, 7.4], [11, 7, 1.2]],   // the engine's chest with its lid thrown back
  ['box', 'oak', [0, -6, 7], [16, 2.5, 9]], ['mirror', 'x', ['box', 'iron', [5.5, -6, 7], [1.5, 3.2, 9.4]]]] };
const FALLEN = { x: 0, y: 0 };   // (what he is 'using' while he is out of hearts: the fall, the lying there and the getting up)
const yardGround = (x, y) => { const h = map.heightAt(x, y), a = map.slopeAt(mover.x, mover.y), b = map.slopeAt(x, y); return Math.abs(h - mover.z) <= (a[0] || a[1] || b[0] || b[1] ? 32 : mover.step + .01) ? h : mover.z; };   // (what his feet stand on: he steps up and down the yard's steps a foot at a time; a foot never reaches for ground the body itself would not step onto, like the bench's back beside him; but on a hill the slope goes on under him, and a foot with it, as far as the yard's highest ramp goes)
let landing = null;   // (the yard's last landing: { land, roll, hurt })
let map, mover, yrig, raft, lift, pots, carries, reachFor = null, slimes, sentry, drill, blocks, weight, log, blade, yt = 0, yswingCool = 0, yswingOff = false, guard = false, guardT = 0, lockOn = false, boxes, chest, herb, lever, vill, bench, tree, axe, rod, sitO = [0, 0], raftT = 0, raftV = 1, hp = { n: 3, t: 0 }, find = null, hardT = 0, wasDown = false, beaten = 0, cheerT = 0, cheerP = 0, bow = null, arrows = [], coil = null;
// the way to the camera on the ground (where he turns to show what he found)
// the tree and where he stands to chop it: on its south-west, his axe arm to the camera, so that it falls away to the
// north-east. CHOP.d and CHOP.face put the bit a little way into the trunk as a blow lands; the axe is left stuck there
// (axeTrunk), where his hand lets go of it, and in the stump's top once the tree is down (axeStump)
const CHOP = (() => { const side = Math.PI * .75, fc = AXE_STRIKE[0] + AXE_L * Math.cos(AXE_TILT) + 3.7 * Math.sin(AXE_TILT) + 3.2 - 1.1, d = Math.hypot(fc, AXE_STRIKE[1]), face = side + Math.PI - Math.atan2(AXE_STRIKE[1], fc);
  const x = TREE.x + Math.cos(side) * d, y = TREE.y + Math.sin(side) * d, c = Math.cos(face), n = Math.sin(face), W = p => [p[0] * c - p[1] * n, p[0] * n + p[1] * c, p[2]], G = W(AXE_STRIKE);
  const a2 = -.5, ux = Math.cos(side), uy = Math.sin(side), d2 = [-ux * Math.cos(a2), -uy * Math.cos(a2), Math.sin(a2)];   // (in the stump: the haft up and out toward where he stood, the bit down in the wood)
  return { side, d, face, x, y, fall: side + Math.PI, axeTrunk: { G: [x + G[0], y + G[1], G[2]], d: W([Math.cos(AXE_TILT), 0, Math.sin(AXE_TILT)]), e: W([Math.sin(AXE_TILT), 0, -Math.cos(AXE_TILT)]) },
    axeStump: { G: [TREE.x - d2[0] * AXE_L, TREE.y - d2[1] * AXE_L, 6.6 - d2[2] * AXE_L], d: d2, e: [-ux * Math.sin(a2), -uy * Math.sin(a2), -Math.cos(a2)] } }; })();
const toCamera = () => { const g = game.view.screenDirToGround(0, 1); return Math.atan2(g[1], g[0]); };
// the lift: two seconds at the foot, two going up, two at the top, two coming down
const ease = u => u * u * (3 - 2 * u), liftZ = t => { const p = t % 8; return 94 * (p < 2 ? 0 : p < 4 ? ease((p - 2) / 2) : p < 6 ? 1 : 1 - ease((p - 6) / 2)); };
// the sword is free when its hands are: not carrying, gliding, hanging, climbing, swimming, crawling, knocked or mid-action
const bladeFree = () => !(mover.holding || mover.lifting || mover.gliding || mover.hanging || mover.onPole || mover.onRail || mover.swinging || mover.swimming || mover.crawling || mover.crouch || mover.action || mover.wall || mover.stun > 0 || mover.downed || mover.trick || mover.bonking);
// what the use button would use from where he stands, in front of him and within his reach (null: nothing, and it is his hands or the sword)
// what his hands can pick up: the pots and the slimes knocked dizzy
const loose = () => [...pots.filter(p => !p.gone), ...carries.filter(c => !c.heldBy || c.heldBy === mover), ...slimes.filter(s => s.dead <= 0 && s.dizzy > 0)];   // (what the villager holds, or a hand to hand has, is not lying loose)
// THE USE BUTTON (the engine's E.Use, made as the yard opens; the plan's F3): the one thing in front of him, by a set
// order (a seat, a person, a fixture, a pickup) and then the nearest, and kept to while he shifts, so the prompt
// never flickers between two things. useHow: how each of the yard's own things is used (its kind, its reach where it
// has its own, its prompt's line prompt.<id>); the pots and the dizzy slimes are LOOSE, picked up from any side. The
// map's solids and bodies are not the page's to write a kind on, so the button asks here (E.Use's how)
let useBtn = null, useHow = new Map();
// the way down from a top (the plan's A9: the engine's climb up played backwards, section 17b): the edge before him as
// the use button's thing, set as he comes to one (downAt) with the ledge he would climb back up by and the foot of it
const DOWN = { x: 0, y: 0, z: 0, to: null, from: null };
const LOOSE = { kind: 'pickup', range: 11, arc: Math.PI, id: 'pick_up' };
function makeUse() {
  useHow = new Map([[chest, { kind: 'fixture', id: 'open' }], [herb, { kind: 'pickup', id: 'herb' }], [lever, { kind: 'fixture', id: 'lever' }], [vill, { kind: 'person', range: 26, id: 'talk' }],
    [bench, { kind: 'seat', range: 17, id: 'sit' }], [tree, { kind: 'fixture', range: 24, id: 'chop' }], [ROD, { kind: 'fixture', range: 17, id: 'rod' }],
    [sentry, { kind: 'person', range: 44, id: 'takedown' }], [DOWN, { kind: 'fixture', range: 12, id: 'climb_down' }]]);
  return new E.Use(game, { dz: Infinity, how: t => useHow.get(t) || LOOSE });   // (dz: the yard's things are used from the ground they stand on, as before)
}
/** the edge he could climb down from: standing on a top of the east strip or the field, within a step or two of a drop
 *  of 28 to 82 (deeper than a hop he would take anyway, no deeper than the ledge he can climb) the way he faces, by the
 *  nearest of the four ways. Sets DOWN (the edge, the ledge back up, its foot) and answers it, or null */
function downAt() {
  if (mover.x < DROP_X0 || mover.z < 28) return null;
  const a = Math.round(mover.facing / (Math.PI / 2)) * (Math.PI / 2), dr = map.drop(mover, a, { reach: 9 });
  if (!dr || dr.fall < 28 || dr.fall > 82) return null;
  const from = { x: dr.x, y: dr.y, z: dr.z, r: mover.r }, to = map.ledge(from, a + Math.PI, { rise: 82 });
  if (!to || Math.abs(to.z - mover.z) > 3 || Math.hypot(to.x - mover.x, to.y - mover.y) > 14) return null;
  return Object.assign(DOWN, { x: to.edge ? to.edge[0] : to.x, y: to.edge ? to.edge[1] : to.y, z: mover.z, to, from });
}
/** can the sentry be taken down from where the hero stands? From behind him on his own ground, within arm's reach and
 *  a step; or from a top over him (the ramps' top beside his post), a leap away */
function takeable() {
  const S = sentry; if (S.lie > 0 || S.up) return false;
  const dx = mover.x - S.x, dy = mover.y - S.y, d = Math.hypot(dx, dy);
  if (mover.z > S.z + 20) return d < 46;
  return Math.abs(mover.z - S.z) < 4 && d < 30 && Math.abs(E.angDiff(S.facing + Math.PI, Math.atan2(dy, dx))) < 1.1;
}
/** what the use button could take where he stands: the yard's things that have a use now (a person's free hands: all
 *  of them; another body: what lies loose). null with his hands full, in the air, or busy with a thing */
function usable() {
  if (find || handing || !mover.onGround) return null;
  if (mover.holding) return mover.holding.carry === 'hand' && !mover.lifting && person(yrig) && handy() ? [vill] : null;   // (a light thing in his hand: the villager, to give it to)
  const out = [];
  if (bladeFree() && !blade.busy && person(yrig)) {
    if (chest.shape === 'chest') out.push(chest);
    if (herb.gone <= 0) out.push(herb);
    out.push(lever, vill);
    if (mover.y > bench.seatY + 1) out.push(bench);
    if (tree.up && tree.grow >= 1) out.push(tree);
    out.push(ROD);
    if (takeable()) out.push(sentry);
    if (downAt()) out.push(DOWN);
  }
  return out.concat(loose());
}
/** the thing of the yard's own the use button would work now (the chest, the lever, the villager...), or null */
const inReach = () => { const t = useBtn && useBtn.thing; return t && useHow.has(t) ? t : null; };
// by touch a button says what it does where he stands (the new version's: touchWord)
const byTouch = () => /touch/.test(game.input.lastDevice || '');
const touchWords = () => {
  if (!byTouch() || !TOUCH.el) return;
  const fishing = find && find.what === ROD && find.ph === 1, pick = !mover.holding && loose().some(t => Math.hypot(t.x - mover.x, t.y - mover.y) < t.r + mover.r + 8);
  touchWord('attack', mover.holding ? 'throw' : thing());
  if (person(yrig) && wheels) touchWord('pgReady', wheels.things.open ? 'gestures' : wheels.gestures.open ? 'close' : 'things');   // (what its next tap does)
  touchWord('interact', mover.holding ? (inReach() === vill ? 'give' : mover.holding.carry === 'hand' ? 'put_down' : 'throw') : fishing ? 'pull' : inReach() ? (inReach() === vill && vill.has && handy() ? 'take_back' : 'use') : pick || (useBtn && useBtn.thing) ? 'grab' : 'use');
  touchWord('sprint', fishing ? (find.s === 'out' ? 'reel' : 'cast') : mover.swinging ? 'reel' : 'sprint');
  touchShown('sprint', fishing || !!mover.swinging || !rimSprints());
  touchWord('lock', lockOn ? 'unlock' : 'lock');
  touchWord('pull', mover.swinging ? 'pay_out' : mover.shoving || mover.pulling || [...boxes, ...blocks].some(b => Math.abs(b.px - mover.x) < b.hx + mover.r + 4 && Math.abs(b.py - mover.y) < b.hy + mover.r + 4) ? 'pull' : 'block');
};
/** the villager: his eyes follow the hero, he turns to him and waves as he comes near, and talks when spoken to */
function villStep(dt) {      const dv = Math.hypot(mover.x - vill.x, mover.y - vill.y), talking = !!find && find.what === vill;
      if (vill.home === null) vill.home = vill.facing = toCamera() + .5;
      if (dv < 7.5 && dv > .01) { const k = (7.5 - dv) / dv; mover.x += (mover.x - vill.x) * k; mover.y += (mover.y - vill.y) * k; }   // (he stands his ground)
      if (handing && !handing.passed && dv > 7.5 && mover.onGround) {   // (a thing changing hands: until the hands meet the hero is eased to where they do, at a walk's pace, over ground of his own height)
        const k = E.clamp(handGap() - dv, -50 * dt, 50 * dt) / dv, nx = mover.x + (mover.x - vill.x) * k, ny = mover.y + (mover.y - vill.y) * k;
        if (Math.abs(map.groundAt(nx, ny, mover.r, mover.z) - mover.z) < 2) { mover.x = nx; mover.y = ny; }
      }
      if (dv > 76) vill.met = false;
      vill.near = talking || (dv < 34 && !mover.lock && !guard && !blade.state);   // (close to him the sword is put away at his hip: no blade pointed at someone he talks to)
      if (!vill.met && dv < 40 && mover.onGround) { vill.met = true; vill.waveT = 1.5; if (CLIPS) vill.rig.clips.play('Wave_Hello', { speed: 1.5, fade: .2, out: .3 }); }   // (not words: captured clips' names)
      vill.waveT = Math.max(0, vill.waveT - dt);
      vill.facing = E.approachAng(vill.facing, dv < 60 || talking ? Math.atan2(mover.y - vill.y, mover.x - vill.x) : vill.home, dt * (talking ? 8 : 4));
      vill.rig.update(dt, Object.assign({ x: vill.x, y: vill.y, z: 0, vx: 0, vy: 0, facing: vill.facing, gait: true, lookAt: dv < 90 ? mover : null }, vill.has ? { carryHand: 1 } : null,
        CLIPS ? { clip: talking && find.t < 2.6 ? ['Idle_Talking', { fade: .25, out: .3 }] : ['Idle_FoldArms_Loop', { fade: .35, out: .3 }] } : { pose: vill.waveT > 0 || (talking && find.t < .9) ? 'wave' : 'hips' }));
    }
/** the sentry: he stands his post; taken down (the engine's paired takedown moves him and says his figure's state,
 *  action.otherState()), he lies a moment and gets up again (the engine's getUp), to be taken down again */
/** the weight's swing, and its hit: where it is this step (a pendulum's arc from the mast's arm, shallow), and a knock
 *  the way it goes for a body it meets at his chest's height, once a pass (on: it is on him still) */
function weightStep(dt) {
  const K = WEIGHT, w = weight, L = K.top - K.z; w.t += dt;
  const ph = w.t * Math.PI * 2 / K.period, dx = K.reach * Math.sin(ph); w.way = Math.cos(ph) >= 0 ? 1 : -1;
  w.x = K.x + dx; w.z = K.top - Math.sqrt(L * L - dx * dx);
  const near = Math.abs(mover.x - w.x) < 9 && Math.abs(mover.y - w.y) < 9 && Math.abs(mover.z + 20 - w.z) < 12;
  if (near && !w.on) { w.on = true; if (mover.knock(w.way > 0 ? 0 : Math.PI)) { w.hits++; sfx('thud'); } }
  else if (!near && Math.abs(mover.x - w.x) > 15) w.on = false;
}
function sentryStep(dt) {
  const S = sentry, A = PS.version === 'new' && mover.action && mover.action.name === 'takedown' && mover.action.other === S ? mover.action : null;
  if (A) { if (A.beat === 'drop' && !S.hit) { S.hit = true; sfx('thud'); game.shake(2); } S.lie = 2.2; S.rig.update(dt, A.otherState()); return; }
  S.hit = false;
  if (S.lie > 0) { if ((S.lie -= dt) <= 0) S.up = new E.Action('getUp', { body: S }); S.rig.update(dt, { x: S.x, y: S.y, z: S.z, vx: 0, vy: 0, facing: S.facing, down: 1 }); return; }
  if (S.up) { if (S.up.update(dt)) { S.rig.update(dt, S.up.rigState()); return; } S.up = null; }
  const dv = Math.hypot(mover.x - S.x, mover.y - S.y);
  if (dv < 7.5 && dv > .01 && Math.abs(mover.z - S.z) < 20) { const k = (7.5 - dv) / dv; mover.x += (mover.x - S.x) * k; mover.y += (mover.y - S.y) * k; }   // (he stands his ground, as the villager does)
  S.rig.update(dt, { x: S.x, y: S.y, z: S.z, vx: 0, vy: 0, facing: S.facing, gait: true });
}
/* ---- the yard's two versions on one map: the new version's body, open ground for the game's hero, his dummies, and
 * the yard as Emberdeep's world ---- */
/** the new version's body: E.Mover's analog body with every move, the yard's poles and rails, and what it notices. A
 *  fresh one for each visit and each switch: a version comes in from where the other stood */
function makeMover(x, y, f, z = 0) {
  const m = new E.Mover({ x, y, z, r: 5, vault: 16, acrobatics: true, grab: true, lively: true, hitSides: true, clearance: true, crouchSlide: true, forces: true, rollOn: true, swingDive: true, sidle: true, swim: ['deep'], swimUnder: true, ledge: true, shove: true, staminaMax: 100, poles: POLES, rails: RAILS, analog: true, crawl: true, wade: ['water'], cut: .45, bonk: true, airSteer: true, landBySpeed: true, twirlSpin: true, walkOff: true, hillSlide: true, traction: true, brace: true, gripSlip: true, kickOff: true, plunge: true, stumble: true, hotGround: true, breakfall: true });   // (cut: a jump as high as its button is held, a tap a hop: the plan's C5; bonk: a wall met flat out throws him back and sits him down: C6; airSteer: in the air he keeps his speed and steers by what he committed to: C3; landBySpeed: a landing as hard as the speed he met the ground with, on one curve: C2; twirlSpin: a quick full turn of the stick twirls, the engine's own count: F5; walkOff: it says when it has gone off an edge with no jump, offEdge: C4; hillSlide: on ground too steep to stand on he sits down and slides: D3; traction: he minds the grip of the ground under him, the map's table GRIP and the icy slope's types: D4; brace: it says how hard the floor it rides pushes it, the lift and the raft: D5; clearance: he minds what is over his head, and ducks, crawls or is stopped by it: D6; crouchSlide: crouch pressed at a sprint drops him onto a hip, feet first, and he comes up running: H6; forces: the map's wind, its belt and its current move him, and he braces against them: G4; rollOn: the roll he lands a long drop in keeps the speed he came down with, and he is running as it ends: C9; swingDive: flung off the rope he flies as a dive, his chest to where his flight goes: A3; sidle: on a shelf too narrow to walk he turns his back to the wall and shuffles along it, and into a gap too narrow for his shoulders he turns sideways and goes through: H7)
  m.facing = f || 0; m.ladders = LADDERS; WIRE.px = null;   // (ladders: the plan's E4, the engine's section 19b)
  m.step = m.stepDown = 3;   // (he walks up one of the stone steps, and down one without falling; the engine's own step is 2)
  // (vault: 16, where the engine's own is 14: the knee-high blocks are 16 high, so a running jump at one is the vault they
  // were built for. Nothing else in the yard has a top between 14 and 16, so nothing else changes)
  m.tire.climb = 36; m.tire.climbJump = 30;   // (the cliff's own cost, where the engine's is 9 a second and 14 a leap: he climbs nowhere else, and at the engine's the yard's breath of 100 would last four cliffs. At these one climb of it takes most of his breath: a long way round or a wait on the wall, and it runs out and he lets go. On the ground it is back in three seconds)
  m.lift = b => Math.hypot(b.x - FAN.x, b.y - FAN.y) < FAN.r ? FAN.lift * E.clamp((FAN.top - b.z) / 40, 0, 1) : 0;   // (the fan's updraft: what a glider rises at over it)
  m.notice = () => { const N = [vill, lever, bench]; if (!(sentry.lie > 0 || sentry.up)) N.push(sentry); if (tree.up) N.push(tree); if (rod.k <= 0) N.push(ROD); if (chest.shape === 'chest') N.push(chest); if (herb.gone <= 0) N.push(herb); for (const s of slimes) if (s.dead <= 0) N.push(s); for (const p of pots) if (p.gone <= 0 && p !== m.holding) N.push(p); return N; };   // what he gives a look as he comes by: his head turns to the nearest of these in front
  return m;
}
const spotsOf = place => place === 'side' ? SIDE_SPOTS : YARD_SPOTS;   // (a place's stations that have an address: the two places share no name)
const spotOf = (id, place = PS.place) => typeof id === 'string' && Object.hasOwn(spotsOf(place), id) ? spotsOf(place)[id] : null;   // (a station's reset point by its name, in a place: the one he is in, when none is given; a name that is none there, 'constructor' too, has none)
/** his body put at a station's reset point of the place he is in (YARD_SPOTS: the new version's body; SIDE_SPOTS: the
 *  course's), at rest and facing the station: what he held is let go and what he was doing is over. -> true when he was
 *  put there (on the side course, or in the yard's new version, at a station of that place) */
function toSpot(id) {
  const s = spotOf(id); if (!s || ED.mode !== 'playground') return false;
  if (PS.place === 'side') {
    for (const c of crates) if (c.heldBy) Object.assign(c, { heldBy: null, thrown: null, solid: undefined });   // (a crate he held falls where it is, solid again)
    hero = sideBody(s); swingCool = 0; game.follow(hero, { z: 24, lead: 20 });
    if (rig && rig.snap) rig.snap(hero.rigState());   // (his figure with it, in the pose of a stand there and nothing left of what it was doing: the plan's B2)
    return true;
  }
  if (PS.version !== 'new') return false;
  handQuit(); for (const t of [...pots, ...carries, ...slimes]) if (t.heldBy) { t.heldBy = null; t.thrown = null; }
  GALE.t = 0; if (GALE.blowing) { GALE.blowing = false; map.wind = null; }   // (a gust is over, and the strip's calm begins again)
  if (id === 'carry') for (const p of carries) Object.assign(p, { x: p.home[0], y: p.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null });   // (and that station's two things are back at their places)
  find = null; lockOn = false; guard = false; hardT = 0; coil.on = coil.armed = false; hp = { n: 3, t: 0 }; if (RC && RC.playing) RC.stop(0);   // (out of hearts and lying there too: he is whole again and the fall's clip lets go of him)
  Object.assign(bow, { st: null, up: 0, k: 0, pk: 0, p: 0, fp: 0, nock: false }); arrows = []; gest = null; hideWheels();   // (what he has ready stays his: a reset point is a place, not a new visit)
  mover = makeMover(s[0], s[1], s[3], s[2]);
  if (yrig && yrig.snap) yrig.snap(mover.rigState());   // (his figure with it, in the pose of a stand there and nothing left of what it was doing: the plan's B2, rig.snap. A body that is no person's has none)
  return true;
}
/** the open floor nearest (x, y) at the ground's level, clear of the yard's things: where the game's hero can stand. He
 *  climbs nothing (deep water is his to swim; the steps, the ledges and the beam are walls to him) */
function groundNear(x, y) {
  const free = (px, py) => {
    const cx = Math.floor(px / T), cy = Math.floor(py / T); if (cx < 1 || cy < 1 || cx >= map.w - 1 || cy >= map.h - 1) return false;
    const i = cy * map.w + cx; if (map.cells[i] !== 0 || map.blocked[i] || map.floorTags[i] === 'deep') return false;
    return !map.solids.some(s => Math.abs(s.px - px) < (s.hx || 6) + 7 && Math.abs(s.py - py) < (s.hy || 6) + 7);
  };
  if (free(x, y)) return [x, y];
  for (let r = 4; r < 420; r += 4) for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (free(px, py)) return [px, py]; }
  return [C(16), C(18)];
}
/** the game version's training dummies (92-gallery.js's), where the new version's slimes hop: something for his skills
 *  to strike, that never strikes back */
function dummies() {
  for (const [cx, cy] of [[5, 22], [8, 24], [10, 21]]) { const m = spawnMonster('dummy', C(cx), C(cy), { instant: true }); if (m) { m.homeX = m.x; m.homeY = m.y; m.noLoot = true; m.facing = -Math.PI / 2; } }
}
/** the yard as Emberdeep's world (enterWorld): the game's hero code and the new version's E.Mover stand on one map, the
 *  yard's things drawn over it (yardDraw), in daylight */
function yardStage(at) {
  const w = map.w, h = map.h;
  const L0 = { kind: 'playground', rec: { depth: 1, seed: 1, pool: [] }, depth: 1, name: TX('playground.title'), theme: null, hue: 0, w, h, cells: Array.from(map.cells), tags: Array.from(map.floorTags),
    rooms: [{ x: 1, y: 1, w: w - 2, h: h - 2, cx: w / 2, cy: h / 2 }], things: [], props: [], torches: [], runes: [], mechs: [], seen: new Uint8Array(w * h).fill(1), t: 0, ambient: .92,
    start: { x: at.x, y: at.y }, pal: CRYPT, map, drawOver: r => yardDraw(r), noHud: false };
  L0.flow = new E.FlowField(map); L0.randomFloor = (R, o) => randomFloor(L0, R, o);
  return L0;
}
/** the yard's camera bounds: the map's (the engine leaves room for what stands 48 high), with more room above while the
 *  new version's body stands higher than that. The tower's roof, the cliff and the slide's top are 96 and 100 high
 *  against the north wall: in the views that look from the south he was over the top of the screen there */
const yardBounds = v => { const b = map.bounds(v), z = PS.version === 'new' && mover ? mover.z + 44 : 0; if (z > 48) b.y0 += v.p(0, 0, z)[1] - v.p(0, 0, 48)[1]; return b; };
/** the game version's step: the game's own hero code moves him on the yard (worldStep: his keys, his skills, the dodge,
 *  the potion, swimming); the villager greets him as he does the other, and the new version takes up where he stands */
function gameStep(dt) {
  worldStep(dt, { canAct: true });
  const h = ED.hero; if (!h) return;
  mover.x = h.x; mover.y = h.y; mover.z = 0; mover.facing = h.facing;   // (on the ground, as the game's hero is: a station's address may have made it on a roof)
  villStep(dt); sentryStep(dt); drillStep(dt, true);
}
/** the bench is long and sorts by its middle: beside it, he is put in front of it or behind it by which side he is on
 *  (drawHero's bias: h.drawBias) */
function benchBias(r) {
  if (!(Math.abs(mover.x - bench.x) < 20 && Math.abs(mover.y - bench.seatY) < 14 && mover.z < 8)) return 0;
  const own = r.view.order(mover.x + sitO[0], mover.y + sitO[1], mover.z), bo = r.view.order(bench.px, bench.py, bench.z);
  return mover.y > bench.y ? Math.max(0, bo + .004 - own) : Math.min(0, bo - .004 - own);
}
const yard = {
  enter(data) {
    map = new E.TileMap({ rows: yardRows(), legend: YARD_LEGEND, types: YARD_TYPES,
      floorTex: (x, y, tag) => tag === 'deep' ? E.tex.water(x, y) : tag === 'water' ? E.tex.water(x, y, SHALLOW) : tag === 'sand' ? E.tex.dirt(x, y) : tag === 'tall' ? E.tex.grass(x, y, TALL) : tag === 'ice' ? E.tex.water(x, y, ICE) : tag === 'mud' ? E.tex.dirt(x, y, MUD) : tag === 'oil' ? E.tex.dirt(x, y, OIL) : tag === 'hot' ? E.tex.dirt(x, y, EMBER) : tag === 'paved' ? E.tex.checker(x, y, PAVE) : tag === 'belt' ? E.tex.checker(x, y, BELTWAY) : E.tex.grass(x, y),
      friction: GRIP, depth: { deep: POND.deep }, carry: { belt: YBELT.v },
      chunks: true });   // (chunks: its floor is baked in squares as the camera comes to them, as the engine bakes a big map's by itself. At 84 columns and more the four views' whole floors are 79 MB, over the 64 a map keeps: side by side, each frame would bake one of them anew)
    for (const [d, ...cols] of POND.shelves) for (const [cx, r0, r1] of cols) for (let cy = r0; cy <= r1; cy++) map.setDepth(cx, cy, d); POND.was = POND.dives = 0;   // (the pond's bed comes up in two shelves toward its east shore: the plan's E8)
    for (let cy = STREAM.r0; cy <= STREAM.r1; cy++) for (let cx = STREAM.c0; cx <= STREAM.c1; cx++) map.setCarry(cx, cy, STREAM.v); Object.assign(GALE, { t: 0, blowing: false, gusts: 0 });   // (the channel's water runs south, by the cell: the plan's G4)
    tufts = []; map.floorTags.forEach((tag, i) => { if (tag === 'tall') for (let k = 0; k < 3; k++) { const cx = i % map.w, cy = Math.floor(i / map.w); tufts.push([cx * T + 2 + E.hash2(cx * 3 + k, cy) * 12, cy * T + 2 + E.hash2(cx, cy * 3 + k + 9) * 12, 8 + E.hash2(cx + k, cy + 5) * 4]); } });
    const sp = spotOf((data || {}).station, 'yard'), at = sp ? { x: sp[0], y: sp[1] } : map.find('hero');   // (a station's reset point, by its address; else the start)
    mover = makeMover(at.x, at.y, sp ? sp[3] : 0, sp ? sp[2] : 0);
    blade = new E.Combo(['slash', new E.Attack('backslash', { a1: 2.2, z1: -3 }), new E.Attack('spin', { z0: -12, z1: -12 }), new E.Attack('spin', { z0: -9, z1: -9, reach: 11, wind: .07, active: .36, recover: .3 })], { window: .32 });   // the Wanderer's own three cuts (Emberdeep's), and a fourth that is never chained into: the wound-up spin cut
    raft = map.solid('pgRaft', C(7), C(9), 0); lift = map.solid('pgLift', C(26) - 8, C(4), 0); map.solid('pgPost', RINK.x, RINK.y, 0); map.solid('pgBrazier', BRAZIER.x, BRAZIER.y, 0); COALS.stings = 0; COALS.was = false;
    chest = map.solid('chest', C(15), C(16), 0); chest.shutT = 0; herb = { x: C(19), y: C(17), gone: 0 }; find = null; hp = { n: 3, t: 0 };
    map.solid('pgLever', C(15), C(8), 0); lever = { x: C(15), y: C(8), h: 16, on: true, k: 1 }; raftT = 0; raftV = 1;
    bench = map.solid('pgBenchBack', C(30), C(13) - 1.75, 0); bench.shape = 'pgBench'; bench.seatY = C(13); sitO = [0, 0];   // a bench to sit on (seatY: the middle of its plank)   // a lever on the pond's shore: it stops the raft and starts it
    tree = Object.assign(map.solid('pgTrunk', TREE.x, TREE.y, 0), { up: true, hits: 0, shake: 0, fall: null, grow: 1, back: 0, h: 34 }); axe = { k: 0, stump: 0 }; rod = { k: 0, lag: null, tip: null, w: 0, pk: 0, fl: null, rings: [], n: 0 };   // a tree to chop (hits: blows taken; fall: on its way over; grow: 0..1 as it comes back) and its axe (k: 0..1 in his hand; stump: 0..1 stuck in the stump, not the trunk)
    vill = { x: C(27), y: C(11), z: 0, h: 26, facing: null, home: null, rig: new E.Humanoid(VRIG), met: false, waveT: 0, line: -1, has: null }; handing = null; if (CLIPS) Mocap.drive(vill.rig, CLIPS);
    boxes = [[20, 23], [23, 22], [26, 24]].map(([cx, cy]) => Object.assign(map.solid('crate', C(cx), C(cy), 0, { scale: 1.6 }), { pushable: true }));
    blocks = [[47, 22], [49, 24]].map(([cx, cy]) => Object.assign(map.solid('pgBlock', C(cx), C(cy), 0), { pushable: true }));   // two stone blocks on the paved patch, each on a tile's middle
    sentry = { x: POST.x, y: POST.y, z: 0, r: 5, h: 26, facing: POST.facing, rig: new E.Humanoid(SRIG), lie: 0, up: null, hit: false };
    weight = { t: 0, x: WEIGHT.x, y: WEIGHT.y, z: WEIGHT.z, way: 1, on: false, hits: 0 };
    drill = { x: drillPost()[0], y: drillPost()[1], z: 0, facing: Math.PI / 2, rig: new E.Humanoid(DRIG), att: new E.Attack('slash'), a: -Math.PI / 2, cool: 1.1, n: 0, on: false, last: null, word: null, hits: { flinch: 0, stagger: 0, down: 0 } };   // (the drill's sentry, at his post: the plan's G8)
    { const S = NARROW.shelf, G = NARROW.gap; map.solid('pgShelf', (S.x0 + S.x1) / 2, S.y + S.deep / 2, 0); for (const j of [-1, 1]) map.solid('pgSlab', G.x + j * (G.wide + G.deep) / 2, G.y, 0); }   // (the shelf on the wall's south face, and the two stones side by side with the gap between them: the plan's H7)
    BEAMS.bumps = BEAMS.was = 0; for (const [x, h] of BEAMS.list) { map.solid('pgBeam', x, BEAMS.y, h); for (const j of [-1, 1]) map.solid('pgBeamPost' + h, x, BEAMS.y + j * (BEAMS.len / 2 + 2), 0); }   // (the four beams, each on its two posts: the plan's D6)
    log = { t: 0, x: LOG.x, z: LOG.z, way: 1, on: false, hits: 0, rolls: 0 }; map.solid('pgLogPost', LOG.x, LOG.y - LOG.post, 0); map.solid('pgLogPost', LOG.x, LOG.y + LOG.post, 0);   // (the swinging log and its frame's two posts: the plan's G7)
    pots = [[3, 24], [6, 25], [10, 25]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 5, gravity: 700, friction: 6 }), { h: 10, home: [C(cx), C(cy)], gone: 0 }));
    reachFor = null; carries = CARRY.map(c => Object.assign(new E.Body({ x: C(c.at[0]), y: C(c.at[1]), r: c.r, gravity: 700, friction: 6 }), { h: c.h, carry: c.carry, id: c.id, shape: c.shape, home: [C(c.at[0]), C(c.at[1])] }));   // (the lantern and the boulder: the plan's F10)
    START.pot = Object.assign(new E.Body({ x: C(2), y: C(2), r: 5, gravity: 700, friction: 6 }), { h: 10, home: [C(2), C(2)], gone: 1e9 }); pots.push(START.pot); START.go = null; START.last = null;   // (the tool's own pot, gone until he is started with it in his hands: starting again at once)
    slimes = [[4, 21], [8, 23], [11, 21]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 6, gravity: 700, friction: 5 }),
      { h: 12, home: [C(cx), C(cy)], hop: Math.random(), dead: 0, dizzy: 0, blob: new E.Blob(SLIME) }));
    yt = 0; guard = false; guardT = 0; lockOn = false; hardT = 0; wasDown = false; beaten = 0; cheerT = cheerP = 0; landing = null;
    bow = { st: null, up: 0, out: 0, k: 0, pk: 0, p: 0, fp: 0, a: -.45, t: 0, cool: 0, nock: false, rf: 0, rel: false }; arrows = []; coil = { on: false, armed: false, t: 0, k: 0, pw: 0, ring: 0, rx: 0, ry: 0, rr: 0 };   // the bow (st: 'draw', 'loose' or 'down'; p: hands up and an arrow nocked, 0...3; k: the draw; pk: the draw he had as his fingers opened; rel: the button is let go, and the arrow flies as soon as it can; out: in his hand at all)
    PS.ready = 'sword'; PS.away = false; PS.stow = 'hip'; gest = null; wheels = makeWheels(); useBtn = makeUse();   // (each visit begins with the sword in his hand)
    enterWorld(yardStage(at));   // the yard as Emberdeep's world: the game's hero code and the new version's E.Mover on one map
    game.cam.bounds = yardBounds;   // (the world's own bounds, with room above for a body on a high top)
    playEnter('yard', data);   // (his body: yrig, the hero's own; the version, the keys, the touch bar)
    if (PS.version === 'game') { const g = groundNear(at.x, at.y); PGH.x = g[0]; PGH.y = g[1]; dummies(); } else { PGH.x = at.x; PGH.y = at.y; }
    PGH.facing = PGH.aim = sp ? sp[3] : 0;
    feed.last = {};   // (the place's name is the level card's: playEnter)
  },
  exit() { ED.foes.length = 0; rimStep(null, true); playExit(); },
  update(dt) {
    if (updateUI(dt) || ED.mode !== 'playground') return;   // (a panel up, or the scene left)
    if (playKeys(dt)) return;
    const I = game.input; yt += dt; feed.t = Math.max(0, feed.t - dt); feed.now = [];
    raftV = E.approach(raftV, lever.on ? 1 : 0, dt * 1.5); raftT += dt * raftV; lever.k = E.approach(lever.k, lever.on ? 1 : -1, dt * 9);   // (the raft slows to a stop and gets going again, as the lever says)
    map.moveSolid(raft, C(7) + 56 * Math.sin(raftT * .45), raft.py, 0);   // before the bodies: what stands on them goes with them
    map.moveSolid(lift, lift.px, lift.py, liftZ(yt));
    if (PS.version === 'game') { gameStep(dt); return; }   // the game's own hero code: the rest is the new version's
    readyStep(I);                                                       // the quick slots and their wheels: what his hands have ready
    useBtn.update(dt, mover, usable());                                 // the use button: the one thing in front of him (read below, and by the prompt)
    stickStep(I);                                                       // the right stick: a wheel's, else the bow's aim, else the view's turn
    for (const s of slimes) {                                           // the slimes hop about their pen
      if (s.dead > 0) { s.dead -= dt; if (s.dead <= 0) Object.assign(s, { x: s.home[0], y: s.home[1], z: 0, vx: 0, vy: 0, vz: 0, dizzy: 0 }); continue; }
      if (s.heldBy) { s.blob.update(dt, { squash: .2, squint: true }); continue; }
      s.dizzy = Math.max(0, s.dizzy - dt); s.hop -= dt;
      if (s.hop <= 0 && s.onGround && s.dizzy <= 0) {
        const a = Math.random() * Math.PI * 2, back = Math.hypot(s.x - s.home[0], s.y - s.home[1]) > 40 ? Math.atan2(s.home[1] - s.y, s.home[0] - s.x) : a;
        s.vx = Math.cos(back) * 40; s.vy = Math.sin(back) * 40; s.jump(150); s.hop = 1 + Math.random() * 1.5;
      }
      s.update(dt, map);
      if (s.thrown && s.landed) s.thrown = null;
      s.blob.update(dt, { walk: s.onGround ? 0 : 1, squash: s.landed ? -.4 : 0, squint: s.dizzy > 0, look: [Math.sign(mover.x - s.x), Math.sign(mover.y - s.y)] });
    }
    if (chest.shutT > 0 && !find && (chest.shutT -= dt) <= 0) chest.shape = 'chest';   // the chest shuts again after a while, to be opened again
    if (herb.gone > 0 && !find) herb.gone -= dt;                        // (and the herb grows back)
    mover.limp = E.approach(mover.limp, hp.n <= 1 ? 1 : 0, dt * 2.5); if (hp.t > 0) hp.t -= dt;   // on his last heart he limps
    if (tree.shake > 0) tree.shake -= dt;
    if (tree.fall) {                                                    // the tree on its way over: slow at first, then fast; it lands, bounces once and lies there, then is cleared away
      const f = tree.fall, cx = TREE.x + Math.cos(CHOP.fall) * 42, cy = TREE.y + Math.sin(CHOP.fall) * 42; f.t += dt;
      if (f.landed < 2) { f.w += (f.landed ? 520 : 30 + 330 * Math.sin(f.a * Math.PI / 180)) * dt; f.a += f.w * dt;
        if (f.a >= 80) { f.a = 80; if (f.landed || f.w < 60) { f.landed = 2; f.w = 0; } else { f.landed = 1; f.w *= -.3; sfx('thud'); game.shake(3); game.particles.dust(cx, cy, 2, 12, { speed: 46 });
          for (let i = 0; i < 14; i++) game.particles.add({ kind: 'bit', x: cx + (Math.random() - .5) * 26, y: cy + (Math.random() - .5) * 26, z: 6 + Math.random() * 12, vx: (Math.random() - .5) * 50, vy: (Math.random() - .5) * 50, vz: 30 + Math.random() * 50, g: 150, drag: 2, max: .7 + Math.random() * .6, size: 1, color: ['#3f8a45', '#57a85a', '#2f6e38'][i % 3] }); } } }
      else if ((f.rest += dt) > 1.75) { tree.fall = null; tree.back = 8; }
    }
    else if (!tree.up && !find && (tree.back -= dt) <= 0 && Math.hypot(mover.x - TREE.x, mover.y - TREE.y) > 150) { tree.up = true; tree.hits = 0; tree.grow = .25; tree.shape = 'pgTrunk'; map.moveSolid(tree); map.version++; }   // (and it grows back while he is away)
    if (tree.up && tree.grow < 1) tree.grow = Math.min(1, tree.grow + dt * .7);
    axe.k = E.approach(axe.k, find && find.what === tree && find.ph === 1 ? 1 : 0, dt * 5); axe.stump = tree.up ? 1 - tree.grow : 1;
    rod.k = E.approach(rod.k, find && find.what === ROD && find.ph === 1 ? 1 : 0, dt * 5);   // the rod: his while he fishes
    if (rod.fl && !(find && find.what === ROD && find.ph === 1)) rod.fl = null;
    for (const g of rod.rings) g.t += dt; if (rod.rings.length && rod.rings[0].t > .9) rod.rings.shift();
    if (rod.fl) {                                                       // the float: out through the air to where the cast sends it, riding the water (it dips at a bite), or back to the rod's tip
      const fl = rod.fl; fl.t += dt;
      if (fl.st === 'fly' || fl.st === 'back') {
        const u = Math.min(1, fl.t / fl.T), e = fl.st === 'back' ? (rod.bob || [fl.x0, fl.y0, 20]) : [fl.x1, fl.y1, .6];
        fl.x = fl.x0 + (e[0] - fl.x0) * u; fl.y = fl.y0 + (e[1] - fl.y0) * u; fl.z = fl.z0 + (e[2] - fl.z0) * u + fl.h * 4 * u * (1 - u);
        if (u >= 1) { if (fl.st === 'fly') { fl.st = 'water'; fl.t = 0; fl.wait = 1.6 + Math.random() * 2.6; fl.bite = 0; splash(fl.x, fl.y, 4); sfx('bump'); } else { fl.st = 'hang'; if (fl.fish) { say(W('say.a_fish')); sfx('powerup'); } } }
      } else if (fl.st === 'water') { fl.z = .6 + Math.sin(fl.t * 5) * .25 - (fl.bite > 0 ? 1.5 + Math.sin(fl.t * 24) * .4 : 0); if (fl.bite > 0 && Math.floor(fl.t * 5) !== Math.floor((fl.t - dt) * 5)) rod.rings.push({ x: fl.x, y: fl.y, t: 0 }); }
    }
    if (find) {                                                         // using something: at the chest he kneels in to the lid and lifts it, then turns to the camera with what was inside held high; at the herb he goes down on a knee and picks it
      const F = find, t0 = F.t, low = F.what === herb, lev = F.what === lever, tk = F.what === vill, T = F.what, hx = T.hx || 0, hy = T.hy || 0; F.t += dt;
      if (F.what === FALLEN) {                                          // out of hearts: the blow throws him back, he sags, falls flat on his back and lies there; then he gets up, mended (a jump press gets him up sooner)
        const K = RC; mover.idle = 0; mover.fidget = null; mover.mercy = Math.max(mover.mercy, .3); F.walk = null;
        if (mover.swimming) { find = null; hp.n = 3; hp.t = .8; if (K && K.playing) K.stop(.15); }   // (knocked into deep water: it wakes him)
        else if (!K) { if (F.t > .5 && !mover.downed) { find = null; hp.n = 3; hp.t = .8; say(W('say.up_again')); sfx('powerup'); mover.mercy = 1.2; } }   // (the page without the captured moves: the engine's own fall onto his back, a longer lie and its get-up)
        else if (F.ph === 0) { if (F.t > .2 && mover.onGround && !(mover.stun > 0)) { F.ph = 1; F.t = 0; say(W('say.down')); K.play('Death01', { at: .25, fade: .12, hold: true }); } }   // (not words: captured clips' names)
        else if (F.ph === 1) { if (F.t >= 3.5 || (F.t > 1.7 && I.pressed('jump'))) { F.ph = 2; F.t = 0; hp.n = 3; hp.t = .8; say(W('say.up_again')); sfx('powerup'); K.play('LayToIdle', { speed: 1.2, fade: .24, out: .16 }); } }   // (not words: captured clips' names)
        else if (F.t >= 1.17 || !K.is('LayToIdle')) { find = null; mover.mercy = 1.2; }   // (not words: captured clips' names)
      }
      else if (mover.stun > 0 || mover.downed || !mover.onGround || mover.action) find = null;   // (knocked out of it)
      else if (F.what === bench) {                                      // the bench: he walks to his place in front of it, turns his back to it and sits down, and sits until the stick or a button gets him up
        const K = RC, m = I.move(), px = F.sx, py = bench.seatY + 5.3, dx = px - mover.x, dy = py - mover.y, d = Math.hypot(dx, dy), FRONT = Math.PI / 2;
        mover.idle = 0; mover.fidget = null; F.walk = null;
        if (F.ph === 0) {
          if (d > 1.2 && !F.there) { const k = E.clamp(d / 16, .2, .55) / d; F.walk = [dx * k, dy * k]; }   // (on his own feet, slower as he comes to it)
          else {                                                        // there: the last of the way and his back to it
            F.there = true; mover.vx = mover.vy = 0; if (d > .02) { const k = Math.min(d, 14 * dt) / d; mover.x += dx * k; mover.y += dy * k; }
            mover.facing = E.approachAng(mover.facing, FRONT, dt * 9);
            if (d < .3 && Math.abs(E.angDiff(mover.facing, FRONT)) < .1) { F.ph = 1; F.t = 0; say(W('say.sitting')); if (K) K.play('Sitting_Enter', { fade: .15, hold: true }); }   // (not words: captured clips' names)
          }
          if (F.ph === 0 && F.t > 2.5) find = null;                     // (something in his way)
        }
        else if (F.ph === 1) {                                          // down onto it, and at rest
          mover.vx = mover.vy = 0; mover.facing = FRONT;
          if (K && K.is('Sitting_Enter') && K.done) K.play('Sitting_Idle_Loop', { fade: .25 });   // (not words: captured clips' names)
          if (F.t > .9 && (Math.hypot(m[0], m[1]) > .5 || I.pressed('jump') || I.pressed('attack') || I.pressed('interact') || I.pressed('dodge'))) { F.ph = 2; F.t = 0; say(W('say.up')); if (K) K.play('Sitting_Exit', { fade: .15, out: .25 }); }   // (not words: captured clips' names)
        }
        else { mover.vx = mover.vy = 0; mover.facing = FRONT; if (F.t >= (K ? .98 : .5)) find = null; }   // and up again
        yrig.seatK = F.ph === 1 ? ease(E.clamp(F.t / .55, 0, 1)) : F.ph === 2 ? 1 - ease(E.clamp(F.t / .45, 0, 1)) : 0;
      }
      else if (F.what === tree) {                                       // the tree: he goes round to where the axe is stuck in it, pulls it out and chops; four blows and it comes down. The stick stops him
        const K = RC, m = I.move(), dx = CHOP.x - mover.x, dy = CHOP.y - mover.y, d = Math.hypot(dx, dy);
        mover.idle = 0; mover.fidget = null; F.walk = null;
        if (F.ph === 0) {
          if (d > 1.2 && !F.there) {                                    // (on his own feet, and round the trunk if he is on its other side)
            const th = Math.atan2(mover.y - TREE.y, mover.x - TREE.x), df = E.angDiff(th, CHOP.side), far = Math.abs(df) > .5 && d > 8, ta = th + E.clamp(df, -.8, .8), R = CHOP.d + 2;
            const tx = far ? TREE.x + Math.cos(ta) * R - mover.x : dx, ty = far ? TREE.y + Math.sin(ta) * R - mover.y : dy, tl = Math.hypot(tx, ty) || 1, k = (far ? .55 : E.clamp(d / 16, .2, .55)) / tl; F.walk = [tx * k, ty * k];
          } else {                                                      // there: the last of the way, and square to it
            F.there = true; mover.vx = mover.vy = 0; if (d > .02) { const k = Math.min(d, 14 * dt) / d; mover.x += dx * k; mover.y += dy * k; }
            mover.facing = E.approachAng(mover.facing, CHOP.face, dt * 9);
            if (d < .3 && Math.abs(E.angDiff(mover.facing, CHOP.face)) < .08) { F.ph = 1; F.t = 0; F.c = .26; F.hit = false; say(W('say.chopping'));
              if (K) K.play('TreeChopping_Loop', { at: .26, speed: 1.12, fade: .18, out: .3, cues: [[.16, () => { if (find && find.what === tree) find.hit = true; }]] }); }   // (from the end of a blow: his hand goes to the axe where it is stuck, and up it comes) (not words: captured clips' names)
          }
          if (F.ph === 0 && F.t > 4) find = null;                       // (something in his way)
        }
        else if (F.ph === 1) {
          mover.vx = mover.vy = 0; mover.facing = CHOP.face;
          if (!K) { const c0 = F.c; F.c = (F.c + dt * 1.12) % .97; if (c0 < .16 && F.c >= .16) F.hit = true; const c = F.c, sm = u => u * u * (3 - 2 * u);   // (the page without the captured moves: its own blow, on the same clock)
            yrig.chopS = c < .09 ? 0 : c < .17 ? sm((c - .09) / .08) : c < .38 ? 1 : c < .63 ? 1 - sm((c - .38) / .25) : 0; yrig.chopW = c >= .63 ? sm((c - .63) / .43) : c < .09 ? 1 : 0; yrig.chopK = ease(E.clamp(F.t / .2, 0, 1)); }
          if (F.hit) {                                                  // a blow lands: the tree shudders, chips fly from the cut and a few leaves come down
            F.hit = false; tree.hits++; tree.shake = .26; sfx('bump'); game.shake(1); const cx = TREE.x + Math.cos(CHOP.side) * 3.2, cy = TREE.y + Math.sin(CHOP.side) * 3.2;
            for (let i = 0; i < 5; i++) game.particles.add({ kind: 'bit', x: cx, y: cy, z: 15 + Math.random() * 3, vx: Math.cos(CHOP.side) * (15 + Math.random() * 45) + (Math.random() - .5) * 40, vy: Math.sin(CHOP.side) * (15 + Math.random() * 45) + (Math.random() - .5) * 40, vz: 20 + Math.random() * 60, g: 420, bounce: .3, drag: 1, max: .45 + Math.random() * .3, size: 1, color: i % 2 ? '#e8cf9a' : '#c9a66b' });
            for (let i = 0; i < 4; i++) game.particles.add({ kind: 'bit', x: TREE.x + (Math.random() - .5) * 28, y: TREE.y + (Math.random() - .5) * 28, z: 32 + Math.random() * 14, vx: (Math.random() - .5) * 14, vy: (Math.random() - .5) * 14, vz: -4, g: 34, drag: 1.5, max: 1 + Math.random() * .6, size: 1, color: i % 2 ? '#3f8a45' : '#57a85a' });
            if (tree.hits >= 4) { tree.up = false; tree.fall = { a: 3, w: 16, t: 0, landed: 0, rest: 0 }; tree.shape = 'pgStump'; map.moveSolid(tree); map.version++; say(W('say.timber')); F.ph = 2; F.t = 0; if (K) K.stop(.34); }
          }
          if (F.ph === 1 && F.t > .5 && (Math.hypot(m[0], m[1]) > .5 || I.pressed('jump') || I.pressed('dodge'))) { F.ph = 2; F.t = 0; if (K) K.stop(.22); }
        }
        else { mover.vx = mover.vy = 0; if (!K) yrig.chopK = 1 - ease(E.clamp(F.t / .25, 0, 1)); if (F.t >= .3) find = null; }   // (and the axe is left where it belongs: in the trunk, or in the stump)
      }
      else if (F.what === ROD) {                                        // the rod: he steps to his place on the shore and takes it. The trigger draws it back over his shoulder, as far as it is squeezed; let go and he casts, as far as it was drawn. With the float out the trigger reels it in, as fast as it is squeezed, and the use button pulls it out: with a fish on, if the float was down
        const K = RC, m = I.move(), dx = FISH.x - mover.x, dy = FISH.y - mover.y, d = Math.hypot(dx, dy), v = I.value('sprint'), sm = u => { u = E.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
        const hold = () => { if (K) K.play('Fishing_Cast', { at: 1.66, speed: 0, hold: true, fade: .28, out: .3 }); F.ct = 1.66; };   // (the rod held out in front of him: the end of the captured cast, held) (not words: captured clips' names)
        mover.idle = 0; mover.fidget = null; F.walk = null;
        if (F.ph === 0) {
          if (d > 1.2 && !F.there) { const k = E.clamp(d / 16, .2, .55) / d; F.walk = [dx * k, dy * k]; }
          else {
            F.there = true; mover.vx = mover.vy = 0; if (d > .02) { const k = Math.min(d, 14 * dt) / d; mover.x += dx * k; mover.y += dy * k; }
            mover.facing = E.approachAng(mover.facing, FISH.face, dt * 9);
            if (d < .3 && Math.abs(E.angDiff(mover.facing, FISH.face)) < .08) { F.ph = 1; F.t = 0; F.s = 'ready'; F.reel = 0; F.ra = 0; F.jt = 0; rod.w = rod.pk = 0; rod.fl = null; say(W('say.fishing')); hold(); }
          }
          if (F.ph === 0 && F.t > 4) find = null;                       // (something in his way)
        }
        else if (F.ph === 1) {
          mover.vx = mover.vy = 0; mover.facing = FISH.face; const fl = rod.fl;
          if (F.s === 'ready') {                                        // the trigger's travel is how far the rod is drawn back: the captured cast, held at that place in it and run backwards as he draws
            if (F.slack && v < .08) F.slack = false;                         // (after reeling in, the trigger has to come up before it draws the rod back: the reel's squeeze is not the next cast's)
            const want = F.slack ? 0 : E.clamp((v - .1) / .85, 0, 1); rod.w = E.approach(rod.w, want, dt * (want > rod.w ? 1.5 : 3.2)); rod.pk = Math.max(rod.w, rod.pk - dt * 1.4); F.ct = 1.66 - .41 * rod.w;
            if (v < .08 && rod.pk >= .2) { F.s = 'cast'; F.pw = rod.pk; F.thrown = false; rod.w = rod.pk = 0; sfx('whoosh'); }   // let go: the cast
          }
          else if (F.s === 'cast') {                                    // forward it goes, and the float leaves the tip as the rod comes over: further the further it was drawn
            F.ct = Math.min(1.72, F.ct + dt * 1.3);
            if (!F.thrown && F.ct >= 1.43) { F.thrown = true; const a = rod.bob || rod.tip || [mover.x + 20, mover.y, 30], pw = F.pw;
              rod.fl = { st: 'fly', x0: a[0], y0: a[1], z0: a[2], x1: FISH.x + 30 + 44 * pw, y1: FISH.y + (Math.random() - .5) * 6, x: a[0], y: a[1], z: a[2], t: 0, T: .42 + .3 * pw, h: 7 + 11 * pw, wait: 0, bite: 0, fish: false }; say(pw > .9 ? W('say.long_cast') : W('say.cast')); }
            if (F.ct >= 1.72 && F.thrown) F.s = 'out';
          }
          else if (F.s === 'out') {
            const reel = !!fl && fl.st === 'water' && v > .1; F.reel = E.approach(F.reel, reel ? 1 : 0, dt * 5);
            if (reel) {                                                 // the trigger reels in: the float comes back across the water as fast as it is squeezed
              F.ra += dt * (4 + 14 * v); fl.x -= (10 + 46 * v) * dt; fl.bite = 0;
              if (K && !K.is('Fishing_Reel')) K.play('Fishing_Reel', { fade: .22, out: .25 }); if (K && K.is('Fishing_Reel')) K.speed = .5 + 1.6 * v;   // (not words: captured clips' names)
              if (fl.x <= FISH.x + 15) { rod.fl = { st: 'back', x0: fl.x, y0: fl.y, z0: fl.z, x: fl.x, y: fl.y, z: fl.z, t: 0, T: .3, h: 3, fish: false }; splash(fl.x, fl.y, 2); F.s = 'ready'; F.slack = true; hold(); }
            } else {
              if (K && K.is('Fishing_Reel')) hold(); F.ct = 1.72;   // (not words: captured clips' names)
              if (fl && fl.st === 'water') {                            // (left alone, sooner or later the float goes down: a bite, for about a second)
                if (fl.bite > 0) { if ((fl.bite -= dt) <= 0) { fl.bite = 0; fl.wait = 2 + Math.random() * 2.5; } }
                else if ((fl.wait -= dt) <= 0) { fl.bite = .95; say(W('say.bite')); sfx('pickup'); splash(fl.x, fl.y, 2); }
              }
            }
            if (F.s === 'out' && fl && fl.st === 'water' && I.pressed('interact')) {   // the use button: he pulls the rod up and back, and out comes the float
              F.s = 'catch'; F.jt = .3; F.got = fl.bite > 0; F.lifted = false; sfx('whoosh'); if (K) K.play('Fishing_Catch', { at: .3, speed: 0, hold: true, fade: .1, out: .3 }); }   // (not words: captured clips' names)
          }
          else if (F.s === 'catch') {
            F.jt += dt * 1.15;
            if (!F.lifted && F.jt >= .58 && fl) { F.lifted = true; splash(fl.x, fl.y, F.got ? 7 : 3); rod.fl = { st: 'back', x0: fl.x, y0: fl.y, z0: fl.z, x: fl.x, y: fl.y, z: fl.z, t: 0, T: .5, h: 12, fish: F.got }; if (!F.got) say(W('say.nothing')); }
            if (F.jt >= 2.02) { if (F.got) { rod.n++; say(W('say.fish', { count: rod.n })); sfx('pickup'); } rod.fl = null; F.s = 'ready'; hold(); }   // (into his bag it goes, and the rod is ready again)
          }
          if (K && dt > 0) { if (K.is('Fishing_Cast')) K.speed = (F.ct - K.time) / dt; else if (K.is('Fishing_Catch')) K.speed = (Math.min(F.jt, K.dur - .01) - K.time) / dt; }   // (the captured cast and catch are not played but held at their place: the trigger's, or this count's) (not words: captured clips' names)
          if (F.s !== 'out') F.reel = E.approach(F.reel, 0, dt * 5);   // (his reeling hand comes off the reel, it does not jump off)
          const j = F.jt; yrig.fishS = F.s === 'catch' ? .9 * (j < .42 ? 0 : j < .8 ? sm((j - .42) / .38) : j < 1.25 ? 1 : 1 - sm((j - 1.25) / .43)) : 1 - sm((F.ct - 1.25) / .38);   // (the page without the captured moves: its own arms, on the same counts)
          yrig.rodSway = (F.s === 'ready' || F.s === 'out' ? .05 * Math.sin(F.t * 1.9) * (1 - rod.w) : 0) - (fl && fl.st === 'water' && fl.bite > 0 ? .13 + .05 * Math.sin(F.t * 40) : 0);   // (the rod is never quite still in his hands, and at a bite its tip dips and trembles)
          yrig.fishRk = F.reel; yrig.fishR = F.ra; yrig.fishK = ease(E.clamp(F.t / .25, 0, 1));
          if ((F.s === 'ready' || F.s === 'out') && F.t > .5 && (Math.hypot(m[0], m[1]) > .5 || I.pressed('jump') || I.pressed('dodge'))) { F.ph = 2; F.t = 0; rod.fl = null; if (K) K.stop(.25); }   // the stick: he puts the rod back and goes
        }
        else { mover.vx = mover.vy = 0; yrig.fishK = 1 - ease(E.clamp(F.t / .3, 0, 1)); if (F.t >= .35) find = null; }
      }
      else {
        const ex = E.clamp(mover.x, T.x - hx, T.x + hx), ey = E.clamp(mover.y, T.y - hy, T.y + hy), d = Math.hypot(ex - mover.x, ey - mover.y);
        const arm = lev ? 9.3 : tk ? 20 : 9.5;
        if (tk && F.t < .45) {                                          // talking: he steps in to arm's length beside the villager, never straight between him and the camera, so that the one does not hide the other
          const cam = toCamera(), a0 = Math.atan2(mover.y - T.y, mover.x - T.x), off = E.angDiff(cam, a0), a = Math.abs(off) < .75 ? cam + (off < 0 ? -.75 : .75) : a0;
          const tx = T.x + Math.cos(a) * arm, ty = T.y + Math.sin(a) * arm, dd = Math.hypot(tx - mover.x, ty - mover.y);
          if (dd > .2) { const k = Math.min(dd, Math.max(F.sp, 60) * dt) / dd; mover.x += (tx - mover.x) * k; mover.y += (ty - mover.y) * k; }
        }
        else if (tk) {}
        else if (F.t < .25 && d > arm) { const k = Math.min(d - arm, F.sp * dt) / d; mover.x += (ex - mover.x) * k; mover.y += (ey - mover.y) * k; }   // (a short step in, to arm's length: from a run he goes down into it as he comes)
        else if (F.t < .25 && (low || lev) && d < (lev ? 8.9 : 8.5)) { const k = Math.min((lev ? 8.9 : 8.5) - d, 50 * dt); mover.x -= Math.cos(mover.facing) * k; mover.y -= Math.sin(mover.facing) * k; }   // (or back, off what is at his feet)
        mover.vx = mover.vy = 0; mover.facing = E.approachAng(mover.facing, low || lev || tk || F.t < .62 ? Math.atan2(T.y - mover.y, T.x - mover.x) + (lev ? .4 : 0) : toCamera(), dt * 11);   // (at the lever a little side on, so that it is his free hand that comes to it)
        if (tk) {                                                       // talking: he stands and listens, nods at the end; the stick walks him out of it
          const m = I.move(); mover.idle = 0; mover.fidget = null;
          if (t0 < 2.5 && F.t >= 2.5 && RC) RC.play('Head Nod', { fade: .2, out: .3 });   // (not words: captured clips' names)
          if (F.t >= 3.4 || (F.t > .6 && Math.hypot(m[0], m[1]) > .5)) find = null;
        }
        else if (lev) {                                                 // the lever: a hand out to it at chest height, and over it goes
          if (t0 < .42 && F.t >= .42) { lever.on = !lever.on; say(lever.on ? W('say.raft_go') : W('say.raft_stop')); sfx('clang'); }
          yrig.touchK = ease(E.clamp(Math.min(F.t / .3, (1.05 - F.t) / .3), 0, 1));
          if (F.t >= 1.05) find = null;
        }
        else if (t0 < .34 && F.t >= .34) { if (low) { herb.gone = 7; say(hp.n < 3 ? W('say.mended') : W('say.herb')); hp.n = 3; hp.t = .8; sfx('pickup'); } else { chest.shape = 'pgChestOpen'; chest.shutT = 9; sfx('thud'); } }
        if (!low && !lev && !tk && t0 < .62 && F.t >= .62) { say(W('say.gem')); sfx('powerup'); }
        if (!lev && !tk) yrig.reachLow = low ? 1 : 0; yrig.reachK = ease(E.clamp(low ? Math.min(F.t / .26, (.74 - F.t) / .2) : F.t / .26, 0, 1)); yrig.aloftK = ease(E.clamp(Math.min((F.t - .62) / .3, (1.8 - F.t) / .16), 0, 1));
        if (!lev && !tk && F.t >= (low ? .74 : 1.8)) find = null;
      }
    }
    else if (I.pressed('interact')) {                                   // the use button: open the chest or pick the herb in front of it, throw what it holds, or take the nearest pot or dizzy slime
      const what = inReach(), hands = what === vill && (mover.holding || (vill.has && handy()));   // (the lantern in his hand or the villager's: the press is theirs, hand to hand)
      if (hands) handStart(mover.holding ? vill : mover);
      else if (what === vill) { vill.line = (vill.line + 1) % VILL_LINES.length; say(W('say.talking')); if (RC) RC.play('Idle Listening', { fade: .3, out: .3, until: null }); }   // (he listens: captured, where the page has it. until: null: pressed at a run he is still slowing as it starts, and with the frame on a clip of the whole body lets go of a body that moves; the talk holds him for its time) (not words: captured clips' names)
      if (what === lever && RC) RC.play('Interact', { speed: 1.5, fade: .1, out: .22, until: null });   // (the captured reach, where the page has it; until: null as the listening has it, a line up) (not words: captured clips' names)
      if (what === DOWN) { mover.play('climbUp', { to: DOWN.to, from: DOWN.from, reverse: true }); say(W('say.climb_down')); sfx('bump'); }   // the way down: the climb up played backwards (he turns his back to the drop, lowers himself to hang and lets go to its foot)
      else if (what === sentry) { mover.play('takedown', { other: sentry, aerial: mover.z > sentry.z + 20 }); say(W('say.takedown')); sfx('whoosh'); }   // the takedown: from behind on his own ground, or a leap down onto him from the top over his post
      else if (what && !hands) find = { t: 0, what, sp: E.clamp(Math.hypot(mover.vx, mover.vy), 50, 95), ph: 0, sx: E.clamp(mover.x, bench.x - 8, bench.x + 8) };   // (ph, sx: the bench's, how far into sitting he is and his place on it)
      else if (hands) { /* (given, or taken back: handStart's) */ }
      else if (mover.holding) { if (mover.holding.carry === 'hand') { mover.putDown(); sfx('select'); } else { mover.toss(); sfx('whoosh'); } }   // (a light thing is set down, the attack button throws it; anything else is thrown)
      else {
        const near = loose().sort((a, b) => (b === useBtn.thing) - (a === useBtn.thing) || Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y));   // (the one the prompt names first, then the nearest)
        let got = false; for (const t of near) if (mover.take(t)) { sfx('pickup'); got = true; break; }
        if (!got && useBtn && useBtn.thing && near[0] === useBtn.thing) reachFor = { what: near[0], t: .3 };   // (at a run the prompt leads him by a moment, the engine's E.Use: a press on it is kept until his hands reach the thing)
      }
    }
    else if (I.pressed('attack')) {                                     // the attack button: what he carries, thrown; else what his hands have ready, drawn again on this press if it was put away
      if (mover.holding) { mover.toss(); sfx('whoosh'); }
      else {
        PS.away = false; gest = null; bladeStep(true);
        if (thing() === 'sword' && bladeFree()) { if (blade.step >= 2 && (!blade.busy || blade.current.phase === 'recover')) blade.cancel(); if (blade.press()) coil.armed = true; }   // (a cut: the next of three, the first again after the third; held, it winds up a spin. The bow's press is read with the bow, below)
      }
    }
    if (!find && I.pressed('dodge')) {                                  // the roll button: a dive in the air, and off the ground from a run, as the engine's dive() goes; slower than a run, a roll
      const m = I.move(), g = Math.hypot(m[0], m[1]) > .3 ? game.view.screenDirToGround(m[0], m[1]) : null, way = g ? Math.atan2(g[1], g[0]) : undefined, sp = Math.hypot(mover.vx, mover.vy);
      if (!mover.onGround) { if (mover.downed) mover.dodge(way); else mover.dive(); }   // (thrown down and in the air it is the try at a breakfall, the way the stick is pushed: the plan's G7, the engine's dodge())
      else if (!(sp > mover.run * .8 && !mover.lock && !mover.holding && mover.dive(way))) mover.dodge(way, 34 + Math.max(0, sp - 50) * .4);   // (both go the way the stick is pushed. Locked onto a slime, or carrying, the button is his roll at any speed)
    }
    yswingCool = Math.max(0, yswingCool - dt);                          // the rope: in the air under its top, it takes hold
    if (mover.onGround || mover.swimming) yswingOff = false;           // (once he has let go, the rope is not his again until his feet have touched down: a hop off it does not take it back)
    if (!mover.swinging && !mover.onGround && yswingCool <= 0 && !yswingOff) {
      const d = Math.hypot(mover.x - PIV.x, mover.y - PIV.y), hz = mover.z + 33;
      if (d < 24 && hz > PIV.z - 110 && hz < PIV.z - 20) mover.swingFrom(PIV.x, PIV.y, PIV.z);
    }
    if (mover.swinging) { yswingCool = .4; yswingOff = true; mover.swinging.len = I.down('sprint') ? ROPE.min : I.down('pull') ? ROPE.max : 0; }   // (on the rope the sprint button reels it in and the pull button pays it out, at the engine's swingReel; neither, and it keeps its length)
    {                                                                   // lock held (by touch a tap holds it, and another lets go): its face kept to the nearest slime (the one it has, while that one is near)
      lockOn = byTouch() ? lockOn !== I.pressed('lock') : I.down('lock');
      const ok = s => s && s.dead <= 0 && !s.heldBy && Math.hypot(s.x - mover.x, s.y - mover.y) < 190, T = lockOn && !mover.holding && E.targets(mover, slimes.filter(ok), { range: 150, dz: 80 })[0];
      mover.lock = lockOn && !mover.holding ? (ok(mover.lock) ? mover.lock : T ? T.target : null) : null;
      if (byTouch() && !mover.lock) lockOn = false;                     // (no slime near to face: the tap lets go by itself)
      if (!mover.lock && aimA !== null) mover.lock = { x: mover.x + Math.cos(aimA) * 200, y: mover.y + Math.sin(aimA) * 200, z: mover.z, aim: true };
      if (!mover.lock && mover.does('handsUp')) mover.lock = { x: mover.x + Math.cos(upF) * 200, y: mover.y + Math.sin(upF) * 200, z: mover.z, aim: true };   // (his hands up: his face kept the way it was, so the stick pulled back backs him off)   // (the bow aimed by the right stick or the mouse: his face is kept that way as he steps, as a lock keeps it; a point, not a thing)
    }
    {                                                                   // the bow, while it is what his hands have ready: the attack button nocks an arrow on the press and draws for as long as it is held, in game time (F1: the triggers are the sprint's and the lock's again); let go, the arrow flies, so a tap is a light shot and a hold a hard one. Locked on, it flies at what he is locked on; else where the right stick or the mouse aims it (stickStep's aimA), and with no aim the way he faces
      const B = bow, K = RC, has = person(yrig) && PS.ready === 'bow' && !PS.away, free = !(mover.holding || mover.lifting || mover.gliding || mover.hanging || mover.onPole || mover.onRail || mover.swinging || mover.swimming || mover.crawling || mover.wall || mover.downed || find);
      const can = has && !find && hardT <= 0 && mover.onGround && bladeFree() && !blade.busy && !guard && !mover.shoving && !mover.pulling && !mover.hurt && !(cheerP > 0) && !gest;
      B.out = E.approach(B.out, has && free ? 1 : 0, dt * 6);             // (in his left hand while it is ready and his hands are his own)
      if (B.st && K && !K.is('Bow Pull Back') && !K.is('Bow Release')) { B.st = null; B.k = B.p = 0; }   // (another captured move has the body: a hard landing, a fall) (not words: captured clips' names)
      if (B.st === 'draw' && !can) B.st = 'down';                         // (put away, or his hands are wanted elsewhere: the bow comes down and nothing flies)
      if ((!B.st || B.st === 'down') && can && I.pressed('attack') && B.cool <= 0) {   // the press: the bow comes up and an arrow goes on the string
        if (!B.st) { B.k = B.pk = 0; B.p = B.t < .8 && B.up > .5 ? .12 : 0; if (K) K.play('Bow Pull Back', { speed: 0, hold: true, mask: 'upper', fade: .12, out: .18 }); }   // (not words: captured clips' names)
        B.st = 'draw'; B.nock = true; B.rel = false;
      }
      if (B.st === 'draw') {
        if (!I.down('attack')) B.rel = true;                              // let go: it flies as soon as the arrow is on the string and a little way back
        B.p = E.approach(B.p, .3, dt * (B.rel ? 3.2 : 1.6));
        const want = B.rel ? Math.max(B.pk, .3) : 1; B.k = B.p < .3 ? 0 : E.approach(B.k, want, dt * (B.rel ? 3.4 : 1.15)); B.pk = Math.max(B.k, B.pk);   // (held, a full draw takes about a second from the press)
        if (B.rel && B.p >= .3 && B.k >= want - .001) {                    // loosed: the arrow leaves at the speed of the draw, at what he is locked on or the way he faces
          const pw = B.pk, G = yrig.J.handL || [8, 0, 18], c = Math.cos(B.rf), n = Math.sin(B.rf), x = mover.x + G[0] * c - G[1] * n, y = mover.y + G[0] * n + G[1] * c, z = mover.z + G[2];
          const T = mover.lock && !mover.lock.aim ? mover.lock : null, sp = 170 + 230 * pw, th = T ? Math.atan2(T.y - y, T.x - x) : aimA !== null ? aimA : mover.facing, far = T ? Math.max(1, Math.hypot(T.x - x, T.y - y)) : 0, tt = far / sp;
          arrows.push({ x, y, z, vx: Math.cos(th) * sp, vy: Math.sin(th) * sp, vz: T ? ((T.z || 0) + 5 - z) / tt + 80 * tt : 14 - 20 * (1 - pw), pw, life: 1.5, stuck: 0, d: [Math.cos(th), Math.sin(th), 0] });
          B.st = 'loose'; B.t = 0; B.nock = false; B.cool = .22; B.k = 0;
          if (K) K.play('Bow Release', { mask: 'upper', speed: 1.3, fade: .04, out: .25 });   // (not words: captured clips' names)
          sfx('whoosh'); say(pw > .9 ? W('say.full_draw') : W('say.arrow'));
        }
      } else if (B.st === 'down') {
        B.k = E.approach(B.k, 0, dt * 4); if (B.k <= 0) B.p = E.approach(B.p, 0, dt * 2.2);
        if (B.p <= .02) { B.st = null; B.nock = false; if (K && K.is('Bow Pull Back')) K.stop(.15); }   // (not words: captured clips' names)
      } else if (B.st === 'loose' && B.t > .4) B.st = null;
      B.t += dt; B.cool = Math.max(0, B.cool - dt); B.up = E.approach(B.up, B.st ? 1 : 0, dt * (B.st ? 9 : 5)); if (B.up <= 0) B.nock = false;
      if (K && K.is('Bow Pull Back') && dt > 0) K.speed = ((B.p + .7 * B.k) * (K.dur - .01) - K.time) / dt;   // (the captured draw is not played but held at the draw's place in it) (not words: captured clips' names)
      B.fp = B.st === 'loose' ? B.fp : E.approach(B.fp, B.p + .7 * B.k, dt * (B.st ? 6 : 3.5)); yrig.bowP = B.fp; yrig.bowW = B.up;   // (without the captured draw his arms follow the same count, eased: after the shot the string hand stays by his face a moment, then both come down)
      const J = yrig.J, far = J.handL && J.handR ? Math.hypot(J.handL[0] - J.handR[0], J.handL[1] - J.handR[1]) : 0;   // which way the bow points, in his own frame: from the string hand to the bow hand once they are apart
      if (B.st === 'draw' && far > 4) B.a = E.approachAng(B.a, Math.atan2(J.handL[1] - J.handR[1], J.handL[0] - J.handR[0]), dt * 2.5);
      B.rf = mover.facing - B.a * B.up * B.up * (3 - 2 * B.up);           // (and he stands turned by that much, so the arrow points at what he faces)
    }
    for (const a of arrows) {                                             // arrows in flight: they drop a little, stick where they land, and fell a slime (a weak shot only knocks it dizzy)
      a.life -= dt; if (a.stuck) continue;
      a.x += a.vx * dt; a.y += a.vy * dt; a.z += a.vz * dt; a.vz -= 160 * dt; a.d = E.V3.norm([a.vx, a.vy, a.vz]);
      for (const sl of slimes) if (sl.dead <= 0 && !sl.heldBy && Math.hypot(a.x - sl.x, a.y - sl.y) < 8 && a.z - sl.z > -3 && a.z - sl.z < 14) {
        if (a.pw > .55 || sl.dizzy > 0) { sl.dead = 2; sfx('stomp'); } else { const h = Math.hypot(a.vx, a.vy) || 1; sl.vx = a.vx / h * 60; sl.vy = a.vy / h * 60; sl.jump(120); sl.dizzy = 3; sfx('hit'); }
        a.life = 0; break;
      }
      if (a.life > 0 && a.z <= map.heightAt(a.x, a.y) + .6) { a.stuck = 1; a.life = Math.min(a.life, 1.2); a.z = Math.max(a.z, map.heightAt(a.x - a.d[0] * 3, a.y - a.d[1] * 3) + .6); }
    }
    arrows = arrows.filter(a => a.life > 0);
    hardT = Math.max(0, hardT - dt);
    mover.climbAny = !!mover.wall || (mover.x > CLIFF.x0 && mover.x < CLIFF.x1 && mover.y > CLIFF.y0 && mover.y < CLIFF.y1);   // (he climbs at the cliff alone, and goes on climbing wherever a wall he holds takes him)
    mover.glide = mover.x >= GLIDE_X && (mover.x < DROP_X0 || mover.gliding);   // (and the sail opens over the east field alone, short of the drop garden; open, it flies on wherever he steers it)
    { const sl = map.slopeAt(mover.x, mover.y); mover.lively = sl[0] || sl[1] ? ON_A_HILL : true; }   // (on a slope he neither balances nor teeters: the engine's rule for a beam and an edge takes the uphill side of a slope for a drop, since no ground within his step is there, and his arms would go out on every walk across a hill. The rule is the body's, TM's, section 17g: this goes when it knows a slope)
    mover.shove = blocks.some(b => Math.abs(b.px - mover.x) < b.hx + mover.r + 6 && Math.abs(b.py - mover.y) < b.hy + mover.r + 6) ? SHOVE_GRID : true;   // (beside a stone block he pushes and pulls in whole tiles, the Mover's shove: { grid }; a crate goes as far as he pushes it. A step once begun is finished whatever this says next)
    mover.crawl = map.floorAt(mover.x, mover.y) !== 'tall';              // (and in the long grass a crouch sneaks: everywhere else in the yard it crawls)
    rimStep(I);                                                         // by touch, sprint at the stick's rim
    { const aim = bow.st === 'draw' || bow.st === 'loose', m = aim && I.move(), gd = aim && game.view.screenDirToGround(m[0], m[1]), f = 1 - .45 * bow.k;   // (aiming he steps, slower the further the string is back, and does not sprint)
      const ring = !find && !(hardT > 0) && !aim ? ringRun(I) || startRun(I) : (RING.auto = false, START.go = null, null);   // (the camera ring's run of the eight, the stick let go; or his arrival at a station he was put back at, the bigger playground's third tool)
      mover.update(dt, map, ring ? ring : find || hardT > 0 ? { move: find && find.walk || [0, 0], jump: I.down('jump'), jumpPressed: !!find && find.what === FALLEN && mover.downed && find.t > 2 && I.pressed('jump') } : aim ? { move: [gd[0] * f, gd[1] * f], sprint: 0, jump: I.down('jump'), jumpPressed: I.pressed('jump') } : I); }    // (his hands are in the chest, or he has just come down hard: the stick waits)
    wireStep(dt); coalsStep(dt); startStep(dt); { const on = mover.stumbling > 0; if (on && !PS.stumbling) { PS.stumble = mover.stumbled || 'trip'; sfx(PS.stumble === 'landing' ? 'land' : 'bump'); game.particles.dust(mover.x, mover.y, mover.z + 1, 5, { speed: 30 }); } PS.stumbling = on; }   // (the wire; and a stumble's first step, the engine's section 19d: what began it, a scuff and a little dust, until its pose is drawn)
    if (RC) {                                                           // the captured moves (RC: his body's clip player plays them over its own animation)
      const K = RC;
      if (mover.hurt && !mover.downed && !mover.swimming && !mover.action && !mover.trick && !mover.holding && !(mover.stun > 0)) {            // down from high (the tower): he lands on one knee with a hand to the ground, takes the weight, and gets up
        K.play('Land_Three_Point', { at: .55, fade: .05, out: .3, until: null }); hardT = .38; mover.vx *= .3; mover.vy *= .3; game.shake(2); sfx('thud');   // (until: null: he lands still moving, and with the frame on a clip of the whole body lets go of a body that moves; the two lines under this one end it) (not words: captured clips' names)
      } else if (K.is('Land_Three_Point') && (!mover.onGround || mover.stun > 0 || mover.action || mover.trick || (hardT <= 0 && Math.hypot(mover.vx, mover.vy) > 14))) K.stop(.16);   // (the stick again: up and off) (not words: captured clips' names)
      else if (K.is('Land_Three_Point') && K.time > 1.02 && K.w >= 1) K.stop(.32);   // (the weight taken: he gets up) (not words: captured clips' names)
      const up = mover.downed && mover.action && mover.action.name === 'getUp';
      if (mover.downed && !wasDown) K.play('Death_B', { at: .4, speed: 1.4, fade: .07, hold: true });   // thrown down: off his feet, through the air and flat onto his back (not words: captured clips' names)
      else if (up && !K.is('LayToIdle')) K.play('LayToIdle', { speed: 1.5 * (mover.action.o.speed || 1), fade: .24, out: .16 });   // and up again, in the time the body takes to stand (not words: captured clips' names)
      else if (!mover.downed && (K.is('Death_B') || (K.is('LayToIdle') && (!mover.onGround || mover.stun > 0)))) K.stop(.14);   // (into the water, or hit again) (not words: captured clips' names)
      if (K.is('Interact') && !(find && find.what === lever)) K.stop(.15);   // (not words: captured clips' names)
      if (K.is('TreeChopping_Loop') && !(find && find.what === tree && find.ph === 1)) K.stop(.2);   // (not words: captured clips' names)
      if ((K.is('Fishing_Cast') || K.is('Fishing_Reel') || K.is('Fishing_Catch')) && !(find && find.what === ROD && find.ph === 1)) K.stop(.22);   // (not words: captured clips' names)
      if ((K.is('Idle Listening') || K.is('Head Nod')) && !(find && find.what === vill)) K.stop(.25);   // (not words: captured clips' names)
      if ((K.is('Sitting_Enter') || K.is('Sitting_Idle_Loop') || K.is('Sitting_Exit')) && !(find && find.what === bench)) K.stop(.2);   // (not words: captured clips' names)
      if (K.playing) { mover.idle = 0; mover.fidget = null; }           // (a captured move is something to do: he does not start to stretch or look about in the middle of it)
      if (K.is('Victory') && (!mover.onGround || mover.stun > 0 || mover.downed || mover.action || blade.busy || guard || find)) K.stop(.1);   // (not words: captured clips' names)
    }
    wasDown = mover.downed;
    villStep(dt); sentryStep(dt); weightStep(dt); logStep(dt); drillStep(dt);
    for (const s of slimes) { if (s.dead > 0 && !s.out) beaten++; s.out = s.dead > 0; }   // three slimes beaten without taking a hit: a cheer
    if (beaten >= 3) { beaten = 0; cheerT = .35; }
    if (cheerT > 0 && (cheerT -= dt) <= 0 && mover.onGround && !find && !blade.busy && bladeFree()) {
      say(W('say.three')); sfx('powerup');
      if (RC) RC.play('Victory', { until: 'move', blade: true, cues: [[.53, () => sfx('jump')], [1.18, () => sfx('land')]] });   // (up off his feet with his sword in the air; the stick takes him out of it) (not words: captured clips' names)
      else cheerP = 1.1;
    }
    cheerP = Math.hypot(mover.vx, mover.vy) > 14 || !mover.onGround || mover.stun > 0 || blade.busy || find ? 0 : Math.max(0, cheerP - dt);
    if (mover.inHazard) mover.respawn();
    if (blade.busy && !bladeFree()) blade.cancel();
    guard = !find && I.down('pull') && mover.onGround && !mover.shoving && !mover.pulling && !blade.busy && bladeFree() && thing() === 'sword';   // the pull button away from a crate: the sword held up across him, a block (the sword's: with the bow ready it is the pull alone)
    if (guard) { PS.away = false; gest = null; }                         // (put away, it is drawn to block)
    bladeStep(guard);
    if (gestOn() && (guard || blade.busy || find || bow.st || mover.holding)) gestQuit();   // (and one of the engine's gestures gives way to what his hands are asked for)
    if (gestOn()) { mover.idle = 0; mover.fidget = null; }               // (and while he makes one he is not left alone: no fidget begins under it)
    if (gest) { gest.t += dt; mover.idle = 0; mover.fidget = null;      // a gesture lasts its time, or until he moves or something else takes him
      if (Math.hypot(mover.vx, mover.vy) > 14 || !mover.onGround || mover.stun > 0 || mover.downed || mover.action || mover.holding || blade.busy || find || bow.st || (gest.dur > 0 && gest.t >= gest.dur)) gest = null; }
    { const Cc = coil, ok = mover.onGround && bladeFree() && !guard && !find && !bow.st && hardT <= 0 && !mover.holding && !mover.shoving && !mover.pulling;   // the sword button held on after a cut: he winds up for a spin cut, deeper the longer it is held
      if (!I.down('attack') || !ok) {
        if (Cc.on && ok && Cc.k >= .3 && !blade.busy) {                 // let go: the spin, as wide as he was wound (a full wind-up fells what it reaches)
          Cc.pw = Cc.k; blade.step = 3; blade.idle = 0; blade.current.spec.reach = 8 + 3.5 * Cc.k; blade.current.start(); Cc.ring = .3; Cc.rx = mover.x; Cc.ry = mover.y; Cc.rr = 24 + 14 * Cc.k;
          say(Cc.k >= 1 ? W('say.great_spin') : W('say.spin_cut'));
        }
        Cc.on = Cc.armed = false; Cc.t = 0;
      } else if (Cc.armed && !blade.busy) { if (!Cc.on) { Cc.on = true; Cc.t = 0; } Cc.t += dt; if (Cc.k < 1 && Cc.t >= .95) { say(W('say.wound_up')); sfx('pickup'); } }
      Cc.k = Cc.on ? E.clamp((Cc.t - .1) / .85, 0, 1) : 0; Cc.ring = Math.max(0, Cc.ring - dt);
      yrig.coilK = E.approach(yrig.coilK || 0, Cc.on ? .35 + .65 * Cc.k : 0, dt * (Cc.on ? 2.6 : 7));
      if (Cc.on) { const sp = Math.hypot(mover.vx, mover.vy); if (sp > 38) { mover.vx *= 38 / sp; mover.vy *= 38 / sp; } }   // (wound up he walks)
    }
    guardT = guard ? guardT + dt : 0;                                    // (how long it has been up: a block raised just in time is a parry)
    if (guard) { const sp = Math.hypot(mover.vx, mover.vy); if (sp > 42) { mover.vx *= 42 / sp; mover.vy *= 42 / sp; } }   // (behind his guard he walks)
    if (blade.update(dt) === 'active') {                                 // each cut begins: its sound, and from a stand or a walk a short step into it (as his cuts push him in Emberdeep)
      sfx('swing');
      if (mover.onGround && Math.hypot(mover.vx, mover.vy) < 40) { mover.vx += Math.cos(mover.facing) * 45; mover.vy += Math.sin(mover.facing) * 45; }
    }
    blade.hits(slimes, sl => {                                          // a cut lands on a slime in front of it (the third, the spin, all round)
      if (sl.dead > 0 || sl.heldBy || Math.abs(sl.z - mover.z) > 18) return false;
      const d = Math.hypot(sl.x - mover.x, sl.y - mover.y); return d < (blade.step === 3 ? coil.rr : 30) && (blade.step >= 2 || d < 8 || Math.abs(E.angDiff(mover.facing, Math.atan2(sl.y - mover.y, sl.x - mover.x))) < 1.3);
    }, sl => { const a = Math.atan2(sl.y - mover.y, sl.x - mover.x); if (sl.dizzy > 0 || blade.step === 2 || (blade.step === 3 && coil.pw >= 1)) { sl.dead = 2; sfx('stomp'); } else { sl.vx = Math.cos(a) * 60; sl.vy = Math.sin(a) * 60; sl.jump(120); sl.dizzy = 3; sfx('hit'); } });
    carryStep(dt); galeStep(dt);
    for (const p of pots) {                                             // pots: carried, thrown, broken, back again
      if (p.gone > 0) { p.gone -= dt; if (p.gone <= 0) Object.assign(p, { x: p.home[0], y: p.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null }); continue; }
      if (p.heldBy) continue;
      p.update(dt, map);
      if (p.thrown || p.crashed) {                                      // (crashed: the one step its flight ends, when the engine has already taken thrown off it)
        for (const s of slimes) if (s.dead <= 0 && Math.hypot(p.x - s.x, p.y - s.y) < 11 && Math.abs(p.z - s.z) < 14) { s.dead = 2; p.gone = 2; sfx('stomp'); }
        if ((p.landed || p.crashed) && p.gone <= 0) { p.gone = 2; sfx('bump'); }
      }
    }
    for (const s of slimes) if (s.dead <= 0 && !s.heldBy) {             // a stomp, a twirl, or the slime's knock
      if (mover.stomp(s)) { s.dead = 2; sfx('stomp'); }
      else if (mover.twirlHit(s)) { const a = Math.atan2(s.y - mover.y, s.x - mover.x); s.vx = Math.cos(a) * 120; s.vy = Math.sin(a) * 120; s.jump(170); s.dizzy = 3; sfx('swing'); }
      else if (s.dizzy <= 0 && !mover.invulnerable && !mover.twirling && Math.hypot(mover.x - s.x, mover.y - s.y) < mover.r + s.r && Math.abs(mover.z - s.z) < 12) {
        const a = Math.atan2(s.y - mover.y, s.x - mover.x);
        if (guard && Math.abs(E.angDiff(mover.facing, a)) < 1.25) {      // met on his guard from the front: it bounces off, and off a block raised just in time it is left dizzy
          s.vx = Math.cos(a) * 80; s.vy = Math.sin(a) * 80; s.jump(110); mover.vx -= Math.cos(a) * 30; mover.vy -= Math.sin(a) * 30;
          if (guardT < .3) { s.dizzy = 3; say(W('say.parry')); sfx('hit'); } else { say(W('say.blocked')); sfx('bump'); }
        } else if (hp.n <= 1) { mover.knock(s, RC ? undefined : { down: true, lie: 1.8 }); beaten = 0; hp.n = 0; hp.t = .8; sfx('hurt'); game.shake(3); find = { what: FALLEN, t: 0, ph: 0 }; }   // (hit on his last heart: he is out, and comes round mended)
        else { mover.knock(s, Math.abs(E.angDiff(mover.facing, a)) > 2 ? { down: true } : undefined); beaten = 0; hp.n = Math.max(1, hp.n - 1); hp.t = .8; sfx('hurt'); }   // (caught from behind he is thrown onto his back, and gets up)
      }
    }
    touchWords();
    const st = mover.rigState(Object.assign({ frame: true }, mover.riding ? null : { ground: yardGround }, (find && find.what === vill) || handing ? { lookAt: vill } : mover.lock && !mover.lock.aim ? { lookAt: mover.lock } : mover.does('point') ? { lookAt: pointAt() } : {}, blade.state ? { attack: blade.state } : null, guard ? { pose: 'block' } : null, coil.on && !blade.state ? { pose: 'coil' } : null, gest ? { pose: gest.id } : null, find ? (find.what === vill || find.what === FALLEN ? null : find.what === tree ? (RC || !find.ph ? null : { pose: 'chop' }) : find.what === ROD ? (RC || !find.ph ? null : { pose: 'fish' }) : find.what === bench ? (RC || !find.ph ? null : { pose: 'seat' }) : find.what === lever ? (RC ? null : { pose: 'touch' }) : { pose: find.what === herb || find.t < .62 ? 'reach' : 'aloft' }) : null, cheerP > 0 ? { pose: 'cheer' } : null, bow.up > 0 ? (RC ? { facing: bow.rf } : { pose: 'bow', facing: bow.rf }) : null, (vill.near && !blade.state && !guard) || (find && (find.what === bench || find.what === tree || find.what === ROD) && find.ph) || axe.k > .02 || rod.k > .02 || bow.up > .05 || gest || gestOn() || handing ? { sheathe: true } : null, mover.wading > .02 && yrig.downW > 0 ? { wade: mover.wading * mover.wadeDepth * (1 - .7 * Math.min(1, yrig.downW)) } : null, sitO[1] ? { x: mover.x + sitO[0], y: mover.y + sitO[1] } : null, mover.doing ? null : actState())); yrig.update(dt, st); handStep(dt); if (st.kickOff > .5 && !PS.kicked) say(W('say.kick_off')); PS.kicked = st.kickOff > 0; PS.rails = !!st.climbSlide; if (mover.flopped) { sfx('stomp'); game.shake(1.5); }   // (a belly flop's slap: the engine says the step, the plan's E5)   // (the kick off a hang, as the body says it: the plan's E3)   // (flat on his back in the shallows he lies on the bottom, not under it: he is drawn only a little way into the water)
    if (mover.landed) landing = { land: st.land || 0, roll: mover.rolling > 0 || !!(mover.action && mover.action.name === 'roll'), hurt: !!mover.hurt };   // (how he landed last, for a tool: how hard, 0 to 1.5, and whether he rolled out of it or it hurt)
    if (rod.k > 0 && yrig.J && yrig.J.handL) { const G = yrig.J.handL, a = rodAngle(G) + (yrig.rodSway || 0); rod.lag = rod.lag === null ? a : rod.lag + (a - rod.lag) * Math.min(1, dt * 12);   // the rod's tip trails its butt (it bends in the cast), and the float flies from where the tip is
      const o = yrig.worldOffset(rodPoint(G, a, rod.lag, 1)); rod.tip = [yrig.x + o[0], yrig.y + o[1], yrig.z + o[2]];
      const T = rod.tip, len = rod.fl && rod.fl.fish && (rod.fl.st === 'hang' || rod.fl.st === 'back') ? 13 : 6; let b = rod.bob;   // and what hangs from the tip swings on its line: it trails as the rod goes back, and a fish dangles in to him
      if (!b || rod.k < 1 || Math.hypot(b[0] - T[0], b[1] - T[1], b[2] - T[2]) > len * 3) b = rod.bob = [T[0], T[1], T[2] - len, 0, 0, 0];
      if (dt > 0) { const dm = Math.max(0, 1 - 2.5 * dt); b[5] -= 420 * dt; for (let i = 0; i < 3; i++) { b[3 + i] *= dm; b[i] += b[3 + i] * dt; }
        const dx = b[0] - T[0], dy = b[1] - T[1], dz = b[2] - T[2], d = Math.hypot(dx, dy, dz);
        if (d > len) { const q = len / d, n = [T[0] + dx * q, T[1] + dy * q, T[2] + dz * q]; for (let i = 0; i < 3; i++) { b[3 + i] = E.clamp(b[3 + i] + (n[i] - b[i]) / dt, -220, 220); b[i] = n[i]; } } }
    } else { rod.lag = null; rod.tip = null; rod.bob = null; yrig.rodSway = 0; }
    { const hz = yrig.J.hipC ? yrig.J.hipC[2] : yrig.o.hipZ, k = find && find.what === bench && find.ph ? E.clamp((yrig.o.hipZ - .3 - hz) / (yrig.o.hipZ - 7.2), 0, 1) : 0; sitO = [0, k * (bench.seatY + 3.5 - mover.y)]; }   // (as his hips go down he is drawn that much further back, onto the plank: his body stays in front of what is solid of it)   // (locked on, his eyes are on it too; a cut of the sword is the page's)
    { const h = PGH; h.x = mover.x + sitO[0]; h.y = mover.y + sitO[1]; h.z = mover.z; h.vx = mover.vx; h.vy = mover.vy; h.facing = h.aim = mover.facing; h.rigState = st;   // the hero the world draws (drawHero), where the new version's body is
      h.fade = mover.invulnerable && !mover.downed && !(find && find.what === FALLEN) ? .6 : undefined;
      // what his hands hold: in a steep view his figure is drawn at its own scale there (MOV_drawZ), eased in as he takes
      // hold. A lip is the world's, drawn flat: his figure hangs down from it, so that his hands come to it, and eases out as
      // he lets go. The bars and the rope are the yard's, drawn as tall as the figures (drawRail, drawFrame): his figure
      // stands that tall over the ground under him, from the moment he takes them until he lands again. The zip line runs
      // from the tower, the world's, and is left as it is. The cliff is the world's too: on it his hands are the hold
      if (mover.hanging) PS.lip = mover.hanging.top; else if (!(mover.action && mover.action.name === 'climbUp')) PS.lip = null;   // (pulling himself up onto the top, he climbs from the lip he held)
      if ((mover.onRail && !mover.onRail.slide) || (mover.swinging && !mover.onGround)) PS.flown = true; else if (mover.onGround || mover.swimming || mover.hanging || mover.onPole || mover.onRail) PS.flown = false;
      if (mover.wall && mover.wall.top - mover.z <= WALL_REACH) PS.lip = mover.wall.top;   // (and on a wall he climbs, once his hands are at its top, that is the lip he pulls up from)
      const hz = PS.lip !== null ? yrig.contacts && yrig.contacts.length ? null : PS.lip : mover.wall ? mover.z + WALL_REACH : PS.flown ? map.groundAt(mover.x, mover.y, mover.r, mover.z) : null;   // (a figure whose hands are told the lip is drawn on it by itself: the engine's section 11j; h.lipZ: that lip, for his shadow. lower on a wall his hands are the hold, a reach over his feet: his figure is drawn down from them, so they stay on the rock)
      if (hz !== null) h.holdZ = hz; h.holdK = E.approach(h.holdK || 0, hz !== null ? 1 : 0, dt / (hz !== null ? .12 : .2)); if (!(h.holdK > 0)) h.holdZ = undefined; h.lipZ = hz !== null ? undefined : PS.lip !== null ? PS.lip : st.air && st.shimmy !== undefined ? mover.z + st.hangZ : undefined; }   // (and from the jump that will catch one, as his figure is lowered)
    game.focus(mover.x, mover.y, 16 + Math.max(0, mover.z) * .6); if (TOOLS.sheet) sheetCams();
    const wet = feed.last.swimming, held = feed.last.wall;              // (afloat until this step: a climb that begins now is the climb out onto a bank; on the cliff until this step: let go with no breath left, he lost his grip)
    watchCommon(mover);
    const m = mover, act = m.action ? m.action.name : null;
    if (act !== feed.last.act && (act === 'vault' || act === 'hopDown' || (act === 'climbUp' && wet))) say(W(act === 'vault' ? 'say.vault' : act === 'hopDown' ? 'say.hop_down' : 'say.climbed_out'));   // (an action of the body's that has a word, as it begins)
    feed.last.act = act;
    flag(m.onPole && !m.perched, 'onPole', W('now.climbing_pole')); flag(m.perched, 'perched', W('now.perched'));
    if (m.bonked) { say(W('say.bonk')); sfx('bump'); game.shake(2); }   // (a dive met by a wall in its flight)
    if (m.headHit > BEAMS.was) { BEAMS.bumps++; say(W('say.head_bump')); sfx('bump'); } BEAMS.was = m.headHit || 0;   // (his head met a ceiling: a jump under a beam, or standing up under one)
    flag(m.ducking > .2 && m.onGround, 'ducking', W('now.ducking')); flag(m.rolling > 0, 'rollingOn', W('now.rolling_on')); flag(!!m.sidling, 'sidling', W('now.sidling')); flag(!!m.squeezing, 'squeezing', W('now.squeezing')); flag(st.dive !== undefined && !m.onGround && !m.trick && !m.action && !m.swimming, 'ropeDive', W('now.rope_dive'));   // (the plan's C9 and A3: the roll out of a landing that keeps its speed, and the dive he is flung off the rope in, which the body tells only its figure)
    flag(!!m.hipSliding, 'hipSliding', W('now.crouch_slide'));
    flag(GALE.blowing && m.forceBy === 'wind' && m.force > .2 && !(m.lee > .5), 'gale', W('now.wind')); flag(GALE.blowing && m.lee > .5, 'lee', W('now.lee')); flag(m.onGround && !m.swimming && inCells(YBELT, m), 'beltway', W('now.on_belt')); flag(!!m.swimming && inCells(STREAM, m), 'stream', W('now.current'));   // (what moves him: the plan's G4; by where he is, not by what the body says pushes it: washed ashore, its first dry step says a belt's jolt)
    pondStep(); flag(m.underwater > 1, 'underwater', W('now.underwater')); flag(!!m.holding && m.holding.carry === 'hand', 'carryHand', W('now.carry.hand')); flag(!!m.holding && m.holding.carry === 'arms', 'carryArms', W('now.carry.arms'));
    flag(m.gliding, 'gliding', W('now.gliding')); flag(m.gliding && m.z < FAN.top && Math.hypot(m.x - FAN.x, m.y - FAN.y) < FAN.r, 'updraft', W('now.updraft'));   // (over the fan, not by his speed upward: a sail opened on the way up of his jump is no updraft)
    flag(!!m.wall, 'wall', W('now.climbing_wall')); if (held && !m.wall && !m.action && m.exhausted) { say(W('say.lost_grip')); sfx('bump'); }
    flag(m.onRail && !m.onRail.slide, 'onRail', W('now.monkey_bars')); flag(m.onRail && m.onRail.slide, 'onLine', W('now.zip_line'));
    flag(m.riding === raft, 'raft', W('now.on_raft')); flag(m.riding === lift, 'lift', W('now.on_lift'));
    flag(m.shoving && !m.pulling, 'shoving', W('now.pushing_crate')); flag(m.pulling, 'pulling', W('now.pulling_crate'));
    flag(m.bracing > .2, 'bracing', W('now.bracing')); flag(!!m.slipHand, 'oneHand', W('now.one_hand')); flag(!!m.onLadder && !PS.rails, 'onLadder', W('now.on_ladder')); flag(!!m.onLadder && !!PS.rails, 'ladderSlide', W('now.ladder_slide')); flag(!!m.plunging, 'plunging', W('now.plunge.' + (m.plunging || 'feet'))); flag(!!m.hotFoot, 'hotFoot', W('now.hot_foot')); flag(!!m.burning, 'burning', W('now.burning')); flag(m.stumbling > 0, 'stumbling', W('now.stumble.' + (PS.stumble || 'trip'))); flag(m.sliding, 'sliding', W('now.sliding')); flag(m.onGround && m.grip === GRIP.ice && !m.sliding, 'ice', W('now.on_ice')); flag(m.slip > .3 && !(m.slipped > 0), 'slipping', W('now.slipping')); flag(m.slipped > 0, 'slipped', W('now.slipped'));
    flag(m.balancing, 'balancing', W('now.balancing')); flag(m.panting, 'panting', W('now.out_of_breath')); flag(hp.n === 1, 'limping', W('now.limping')); flag(hp.n <= 0, 'out', W('now.out_cold')); flag(!!find && find.what === tree && find.ph === 1, 'chopping', W('now.chopping')); flag(!!find && find.what === ROD && find.ph === 1, 'fishing', W('now.fishing'));
    flag(m.crawling && Math.hypot(m.vx, m.vy) > 4, 'crawling', W('now.crawling')); flag(m.crouch && !m.crawl && m.onGround && Math.hypot(m.vx, m.vy) > 4, 'sneaking', W('now.sneaking')); flag(m.sprintK > .5 && m.onGround, 'sprinting', W('now.sprinting')); flag(!!m.lock, 'locked', W('now.locked_on')); flag(bow.st === 'draw' && bow.p >= .3, 'aiming', W('now.bow')); flag(coil.on && coil.k > .15, 'coiling', W('now.winding_up'));
    if (drill.word) { say(drill.word); drill.word = null; }   // (the drill's blow names its weight, over the words a knock and a stumble have of their own: said last)
  },
  draw(r) {
    ED.L.noHud = PS.version === 'new';   // (the new version's HUD is the playground's own parts; the game version keeps the game's)
    if (PS.version === 'new') PGH.drawBias = benchBias(r);
    if (!r.viewport) yardHud(r);   // (before the world: its overlay is drawn first, so the panels, their dim and the notices go over it. The sheet's four views: once over them all, hud)
    worldDraw(r);
  },
  /** the sheet's (the engine's split screen draws the scene once a view, then this once over them all): the
   *  playground's HUD, each view's name, and what the game draws once over a split (88-split.js SPL_hud: the panels,
   *  the notices, the talk) */
  hud(r) { yardHud(r); sheetNames(r); SPL_hud(r); }
};
/** the yard's HUD: the playground's parts, and a wheel held open over them and under the panels */
function yardHud(r) {
  pgHud(r, PS.version === 'new' ? hp : null);
  if (PS.version === 'new' && wheels && !UI.hideHud) { wheels.things.draw(r); wheels.gestures.draw(r); }
}
/** the yard's things, over Emberdeep's world (its drawOver): what stands in the yard, and what he holds or sends off */
function yardDraw(r) {
    // in a steep view (Top-down) the engine draws figures and shapes from a lower angle than the world (E.charView, r.shape):
    // a unit of height is some 3.5 times taller on them. So what the yard draws itself is drawn as what it belongs to is:
    // bodyPt, a point of his body (a hand, what is in it), through his figure's own view, from where he is drawn; atShape,
    // a point of a thing standing in the yard (the axe in the tree, the lever's handle, the rod in its rest), as a shape there
    // is drawn, from its foot; heldZ, what he carries or sends flying, on his scale, from his feet or the ground under it
    const tall = MOV_tall(r.view), cv = E.charView(r.view), sv = r.view.pitchDeg >= 70 ? cv : r.view;
    const bodyPt = (p, dz = 0) => { const o = r.w(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)), q = (yrig.o.charView !== false ? cv : r.view).p(p[0] - yrig.x, p[1] - yrig.y, p[2] + dz - yrig.z); return [Math.round(o[0]) + q[0], Math.round(o[1] + (yrig.lowered || 0)) + q[1]]; };
    const atShape = (bx, by, bz = 0) => { const o = r.w(bx, by, bz); return p => { const q = sv.p(p[0] - bx, p[1] - by, p[2] - bz); return [o[0] + q[0], o[1] + q[1]]; }; };
    const heldZ = b => { if (!b.heldBy && !b.thrown) return b.z; const g = b.heldBy ? b.heldBy.z : map.groundAt(b.x, b.y, 0, b.z); return g + (b.z - g) * tall; };
    for (const s of map.solids) if (s !== tree || !tree.up) r.shape(s.shape, s.px, s.py, s.z, s.o);
    {                                                                   // the tree: standing (it shudders at a blow, and shows the cut), growing back, or on its way over; and its axe, stuck in it
      const sk = tree.shake > 0 ? Math.sin(tree.shake * 52) * 1.3 * tree.shake / .26 : 0, ux = Math.cos(CHOP.side), uy = Math.sin(CHOP.side);
      if (tree.up) r.shape('pgTree', TREE.x - ux * sk, TREE.y - uy * sk, 0, tree.grow < 1 ? { scale: Math.round(tree.grow * 16) / 16 } : undefined);
      else if (tree.fall && (tree.fall.rest < 1.3 || Math.floor(tree.fall.rest * 22) % 2)) r.shape('pgTreeFall', TREE.x, TREE.y, 0, { params: { tip: Math.round(tree.fall.a / 2) * 2, dir: Math.round(CHOP.fall * 180 / Math.PI) } });
      if (tree.up && tree.hits > 0) r.queue(TREE.x + ux * 3.4, TREE.y + uy * 3.4, 14, g => { const h = tree.hits, Ts = atShape(TREE.x - ux * sk, TREE.y - uy * sk), q = (k, z) => Ts([TREE.x + ux * k - ux * sk, TREE.y + uy * k - uy * sk, z]);   // the cut: a pale wedge in the trunk, deeper with each blow
        E.px.poly(g, [q(3.3, 16.2 + .5 * h), q(3.3, 13.4 - .3 * h), q(2.6 - .75 * h, 14.2)], '#e8cf9a'); const a = q(3.3, 13.4 - .3 * h), b = q(2.6 - .75 * h, 14.2); E.px.line(g, a[0], a[1], b[0], b[1], '#b8925a'); }, { bias: .03 });
      if (axe.k < 1) { const A = CHOP.axeTrunk, B = CHOP.axeStump, V = E.V3, k = axe.stump, G = V.lerp(A.G, B.G, k), d = V.norm(V.lerp(A.d, B.d, k)), e = V.norm(V.lerp(A.e, B.e, k));
        if (tree.up && tree.grow >= 1) { G[0] -= ux * sk; G[1] -= uy * sk; }
        const loose = axe.k > 0;                                         // (on its way to his hand it is his: the figure draws it, from there to his grip)
        if (loose) { const o = yrig.worldOffset([1, 0, 0]), ol = Math.hypot(o[0], o[1]) || 1, c = o[0] / ol, n = o[1] / ol, L = (p, at) => { const x = p[0] - (at ? yrig.x : 0), y = p[1] - (at ? yrig.y : 0); return [(x * c + y * n) / ol, (-x * n + y * c) / ol, p[2] - (at ? yrig.z : 0)]; };
          yrig.axe = { k: axe.k, G: L(G, true), d: V.norm(L(d)), e: V.norm(L(e)) }; }
        else { yrig.axe = null; r.queue(G[0], G[1], G[2], g => { const Ts = atShape(TREE.x - (tree.up && tree.grow >= 1 ? ux * sk : 0), TREE.y - (tree.up && tree.grow >= 1 ? uy * sk : 0)), a = Ts(G), b = Ts([G[0], G[1], G[2] + 1]); drawAxe(g, Ts, G, d, e, Math.hypot(b[0] - a[0], b[1] - a[1])); }, { bias: .04 }); }   // (as the trunk or the stump is drawn: from its foot)
      } else yrig.axe = { k: 1, G: [0, 0, 0], d: [1, 0, 0], e: [0, 0, -1] };
    }
    {                                                                   // the rod: in its rest at the water's edge (a forked stick holds it, leaning out), or his; the float in the air or on the water, and the rings round it
      const V = E.V3, RG = [ROD.x, ROD.y, .5], RD = V.norm([.42, 0, .9]), fl = rod.fl, W = p => r.w(p[0], p[1], p[2]), Ws = atShape(ROD.x, ROD.y);   // (Ws: the rod in its rest and its fork stand as a shape does, from their foot)
      r.queue(ROD.x + 3.4, ROD.y, 0, g => { const a = Ws([ROD.x + 3.4, ROD.y, 0]), b = Ws([ROD.x + 3.4, ROD.y, 6]), c1 = Ws([ROD.x + 2.6, ROD.y - .8, 8.2]), c2 = Ws([ROD.x + 4.4, ROD.y + .8, 8.2]);
        E.px.line(g, a[0], a[1], b[0], b[1], '#5a4024', 2); E.px.line(g, b[0], b[1], c1[0], c1[1], '#5a4024'); E.px.line(g, b[0], b[1], c2[0], c2[1], '#5a4024'); }, { bias: .02 });
      if (rod.k > 0) { const o = yrig.worldOffset([1, 0, 0]), ol = Math.hypot(o[0], o[1]) || 1, c = o[0] / ol, n = o[1] / ol, L = (p, at) => { const x = p[0] - (at ? yrig.x : 0), y = p[1] - (at ? yrig.y : 0); return [(x * c + y * n) / ol, (-x * n + y * c) / ol, (p[2] - (at ? yrig.z : 0)) / ol]; };
        yrig.rod = { k: rod.k, G: L(RG, true), d: V.norm(L(RD)), lag: rod.lag, own: !(fl && fl.st !== 'hang'), end: fl && fl.st !== 'hang' ? L([fl.x, fl.y, fl.z + .8], true) : rod.bob && rod.k >= 1 ? L(rod.bob, true) : null, sag: fl && fl.st === 'water' ? 5 - 3.5 * (find && find.reel || 0) : 1, fish: fl && fl.fish ? 1 + (Math.floor(yrig.t * 9) & 1) : 0 }; }
      else { yrig.rod = null; r.queue(ROD.x + 4, ROD.y, 6, g => { const a = Ws(RG), b = Ws([RG[0], RG[1], RG[2] + 1]), pts = ROD_S.map(s => V.add(RG, V.mul(RD, ROD_L * s))), tip = pts[pts.length - 1], e = [tip[0], tip[1], tip[2] - 6];
        drawRod(g, Ws, pts, Math.hypot(b[0] - a[0], b[1] - a[1])); drawLine(g, Ws, tip, e, 0); const q = Ws(e); drawFloat(g, q[0], q[1], false); }, { bias: .04 }); }
      if (fl && fl.st !== 'hang') r.queue(fl.x, fl.y, Math.max(0, fl.z), g => { const q = W([fl.x, fl.y, fl.z + .8]); drawFloat(g, q[0], q[1], fl.st === 'back' && fl.fish ? 1 + (Math.floor(yrig.t * 9) & 1) : 0); }, { bias: .06 });
      for (const k of rod.rings) r.queue(k.x, k.y, 0, g => { const R = 1.5 + 10 * k.t, col = k.t < .3 ? '#ffffff' : k.t < .6 ? '#d8f6ff' : '#8ec8f0'; let a = W([k.x + R, k.y, .1]);
        for (let i = 1; i <= 10; i++) { const t = i / 10 * Math.PI * 2, b = W([k.x + Math.cos(t) * R, k.y + Math.sin(t) * R, .1]); if (i % 2 || k.t < .45) E.px.line(g, a[0], a[1], b[0], b[1], col); a = b; } }, { bias: .01 });
    }
    for (const p of POLES) r.queue(p.x, p.y, p.z, g => r.box(g, p.x - 2, p.y - 2, p.z, p.x + 2, p.y + 2, p.z + p.h, '#e0bc78', '#8a6a3a'));
    {                                                                   // the fan: a grate in the ground with its blades turning, and streaks of air rising over it for as high as it lifts
      const F = FAN, Wd = (x, y, z) => r.w(x, y, z);
      r.queue(F.x, F.y, 0, g => {
        for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, q = Wd(F.x + Math.cos(a) * 13, F.y + Math.sin(a) * 13, .4); E.px.dot(g, q[0], q[1], '#3c3848'); }
        for (let i = 0; i < 3; i++) { const a = yt * 7 + i * Math.PI / 3, p = Wd(F.x + Math.cos(a) * 11, F.y + Math.sin(a) * 11, .4), q = Wd(F.x - Math.cos(a) * 11, F.y - Math.sin(a) * 11, .4); E.px.line(g, p[0], p[1], q[0], q[1], '#8a8698'); }
      }, { bias: -.02 });
      for (let i = 0; i < 7; i++) { const a = i * 2.4, k = F.r * (.2 + .06 * ((i * 7) % 10)), u = (yt * .8 + i / 7) % 1, x = F.x + Math.cos(a) * k, y = F.y + Math.sin(a) * k, z = 4 + u * 120;
        r.queue(x, y, z, g => { const p = Wd(x, y, z), q = Wd(x, y, z + 8); px.blend(g, .7 * (1 - u), 'normal', () => E.px.line(g, p[0], p[1], q[0], q[1], '#e8f6ff')); }); }
    }
    for (const [x, y, h] of tufts) r.queue(x, y, 0, g => {              // the long grass: three blades a tuft, swaying; each sorted with what stands in it, so those before him cover his legs
      const a = r.w(x, y, 0), sw = Math.sin(yt * 1.6 + x * .3 + y * .2) * 1.1;
      for (let i = -1; i <= 1; i++) { const b = r.w(x + i * 2.4 + sw, y, (h - Math.abs(i) * 3) * tall); E.px.line(g, a[0] + i, a[1], b[0], b[1], i ? '#3f8a45' : '#7ccf62'); }
    });
    if (PS.version === 'new' && mover.gliding) r.queue(mover.x, mover.y, mover.z + 40, g => {   // the sail he glides under: the engine draws none (its rig hangs by its hands), so the page does, over those hands
      const c = Math.cos(mover.facing), n = Math.sin(mover.facing), P = (f, w, z) => bodyPt([mover.x + c * f - n * w, mover.y + n * f + c * w, mover.z + z]);   // (through his figure's view, as what his hands hold is: bodyPt)
      const q = [P(9, -17, 43), P(9, 17, 43), P(-7, 15, 37), P(-7, -15, 37)], h = P(0, 0, 30);
      for (const t of [q[0], q[1]]) E.px.line(g, t[0], t[1], h[0], h[1], '#3a2a20');
      E.px.poly(g, q, '#d8603a'); E.px.line(g, q[0][0], q[0][1], q[1][0], q[1][1], '#f4a070');
    });
    for (const R of RAILS) drawRail(r, R);
    drawFrame(r);
    for (const p of carries) r.shape(p.shape, p.x, p.y, heldZ(p));   // (the lantern and the boulder, where the body has them: in his hand, against his belly)
    for (const p of pots) if (p.gone <= 0) r.shape('pot', p.x, p.y, heldZ(p));   // (carried or thrown, on his scale: over his head where his hands are)
    if (coil.ring > 0) { const u = 1 - coil.ring / .3, R = coil.rr * (.45 + .55 * Math.sqrt(u)), z = map.heightAt(coil.rx, coil.ry) + .6, n = 30;   // the spin cut's sweep: a ring that runs out over the ground to as far as it reaches
      r.queue(coil.rx, coil.ry, z, g => { for (let i = 0; i < n; i++) { if (u > .5 && i % 2) continue; const a = i / n * Math.PI * 2, q = r.w(coil.rx + Math.cos(a) * R, coil.ry + Math.sin(a) * R, z); E.px.dot(g, q[0], q[1], u < .6 ? '#ffffff' : '#fff3a8'); if (u < .5) E.px.dot(g, q[0] + 1, q[1], '#fff3a8'); } }, { bias: -.02 }); }
    for (const a of arrows) r.queue(a.x, a.y, a.z, g => { const gz = map.groundAt(a.x, a.y, 0, a.z), A = (x, y, z) => r.w(x, y, gz + (z - gz) * tall), p0 = A(a.x - a.d[0] * 11, a.y - a.d[1] * 11, a.z - a.d[2] * 11), p1 = A(a.x, a.y, a.z), p2 = A(a.x - a.d[0] * 9.6, a.y - a.d[1] * 9.6, a.z - a.d[2] * 9.6);   // arrows, in the air and stuck where they landed (off his bow on his scale, down to the ground's)
      E.px.line(g, p0[0], p0[1], p1[0], p1[1], '#e6d6a8'); E.px.line(g, p0[0], p0[1], p2[0], p2[1], '#c8453a'); E.px.dot(g, p1[0], p1[1], '#ffffff'); });
    if (PS.version === 'new') for (const s of slimes) if (s.dead <= 0) r.actor(s.x, s.y, heldZ(s), (g, ox, oy) => s.blob.draw(g, ox, oy, r.view));
    r.actor(vill.x, vill.y, 0, (g, ox, oy) => vill.rig.draw(g, ox, oy, r.view));
    r.actor(sentry.x, sentry.y, sentry.z, (g, ox, oy) => sentry.rig.draw(g, ox, oy, r.view));
    r.actor(drill.x, drill.y, 0, (g, ox, oy) => drill.rig.draw(g, ox, oy, r.view));   // (the drill's sentry, and the ground he keeps: its four sides marked on the grass)
    if (PS.version === 'new') {   // what moves him (the plan's G4): marks that travel east on the belt and south on the stream, and the gust's streaks over its strip
      const mark = (g, p, q, c) => { const a = r.w(p[0], p[1], p[2] || 0), b = r.w(q[0], q[1], q[2] || 0); E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), c); };
      const B = YBELT, bx = B.c0 * T, bw = (B.c1 + 1 - B.c0) * T, by = (B.r0 + B.r1 + 1) * T / 2;
      if (r.visible(bx + bw / 2, by, 0, bw, 3 * T, 8)) r.decal(g => { if (g._info) return; for (let k = 0; k < bw / 16; k++) { const x = bx + 4 + (k * 16 + yt * B.v[0]) % (bw - 8); mark(g, [x - 3, by - 6], [x + 2, by], '#b2b8c8'); mark(g, [x + 2, by], [x - 3, by + 6], '#b2b8c8'); } });
      const S = STREAM, sx = S.c0 * T, sw = (S.c1 + 1 - S.c0) * T, sy = S.r0 * T, sl = (S.r1 + 1 - S.r0) * T;
      if (r.visible(sx + sw / 2, sy + sl / 2, 0, sw, sl, 8)) r.decal(g => { if (g._info) return; for (let k = 0; k < 9; k++) { const x = sx + 6 + (k * 29) % (sw - 12), y = sy + 2 + (k * 41 + yt * S.v[1]) % (sl - 8); mark(g, [x, y], [x, y + 4], '#e2f4ff'); } });
      const G = GALE, gx = G.c0 * T, gw = (G.c1 + 1 - G.c0) * T, gy = G.r0 * T, gh = (G.r1 + 1 - G.r0) * T;
      if (G.blowing && r.visible(gx + gw / 2, gy + gh / 2, 0, gw, gh, 40)) r.overlay(g => { for (let k = 0; k < 14; k++) { const x = gx + gw - 10 - (k * 53 + yt * 260) % (gw - 12), y = gy + 3 + (k * 37) % (gh - 6), z = 5 + (k * 7) % 24; mark(g, [x, y, z], [x + 7 + k % 3 * 2, y, z], '#f2f9ff'); } });
    }
    if (r.visible(DRILL.x, DRILL.y, 0, 2 * DRILL.w + 8, 2 * DRILL.h + 8, 8)) r.decal(g => { if (g._info) return; const K = DRILL, P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => r.w(K.x + i * K.w, K.y + j * K.h, 0)); for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), '#e8e2cc'); } });
    {                                                                   // the weight: its mast on the hang wall's top, an arm out over the face, the rope and the sandbag (drawn as what stands in the yard is, from the ground under it)
      const K = WEIGHT, [mx, my, mz] = K.mast; r.shape('pgMast', mx, my, mz);
      for (const l of LADDERS) r.shape('pgLadder', l.x, l.y, 0, { facing: l.face });   // (and the ladders, each against its tower)
      if (r.visible(WIRE.x, (WIRE.y0 + WIRE.y1) / 2, 0, 16, WIRE.y1 - WIRE.y0, 16)) { r.shape('pgPeg', WIRE.x, WIRE.y0 + 2, 0); r.shape('pgPeg', WIRE.x, WIRE.y1 - 2, 0);   // (and the wire between its pegs: it twangs when it has tripped him)
        r.queue(WIRE.x, (WIRE.y0 + WIRE.y1) / 2, WIRE.z, g => { const k = WIRE.t > 0 ? Math.sin(WIRE.t * 60) * 3 * WIRE.t / .5 : 0, a = r.w(WIRE.x, WIRE.y0 + 2, WIRE.z), b = r.w(WIRE.x + k, (WIRE.y0 + WIRE.y1) / 2, WIRE.z), c = r.w(WIRE.x, WIRE.y1 - 2, WIRE.z);
          E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), '#e8e2cc'); E.px.line(g, Math.round(b[0]), Math.round(b[1]), Math.round(c[0]), Math.round(c[1]), '#e8e2cc'); }); }
      SHADE.screen = r.ctx;
      if (r.visible(EIGHT.x, EIGHT.y, 0, 4 * EIGHT.r, 4 * EIGHT.r, 4 * EIGHT.r)) r.decal(g => { if (g._info) return; for (let i = 0; i < 100; i += 2) { const a = eightAt(i / 50), b = eightAt((i + 1) / 50), p = r.w(a[0], a[1], 0), q = r.w(b[0], b[1], 0); E.px.line(g, Math.round(p[0]), Math.round(p[1]), Math.round(q[0]), Math.round(q[1]), '#e6edc0'); } });   // (the camera ring's figure eight, dashed on the south field's grass)
      for (const [c0, h] of MEASURES) if (h >= 4) r.shape('pgRule' + h, c0 * T + 4, (MEASURE_ROW + 1) * T + .5, 0, { shadow: false });   // (and the measured wall's rules, one on each face he comes at)
      if (r.visible(LOG.x, LOG.y, 0, 2 * LOG.reach + 16, 2 * LOG.post + 16, LOG.top + 8)) {   // (the swinging log: its beam, the log, and the two ropes it hangs by; its posts are the map's)
        r.shape('pgLogBeam', LOG.x, LOG.y, LOG.top); r.shape('pgLog', log.x, LOG.y, log.z);
        for (const dy of [-LOG.half + 4, LOG.half - 4]) r.queue(log.x, LOG.y + dy, log.z + 5, g => { const a = r.w(LOG.x, LOG.y + dy, LOG.top), b = r.w(log.x, LOG.y + dy, log.z + 4); E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), '#d8c890'); }, { bias: .01 });
      }
      r.queue(weight.x, weight.y + .5, weight.z, g => { const top = atShape(mx, my, mz)([K.x, K.y, K.top]), b = atShape(weight.x, weight.y, 0)([weight.x, weight.y, weight.z]), k = r.view.scale / 1.5;
        E.px.line(g, top[0], top[1], b[0], b[1] - 5 * k, '#d8c890'); E.px.disc(g, b[0], b[1], 5.5 * k, '#6a5238'); E.px.disc(g, b[0] - 1.2 * k, b[1] - 1.4 * k, 3.6 * k, '#8e7250'); E.px.disc(g, b[0] - 2 * k, b[1] - 2.4 * k, 1.4 * k, '#b89a6c'); }, { bias: .01 });
    }
    if (find && find.what === vill && find.t > .25 && find.t < 2.9) r.textAt(vill.x, vill.y, 44, W('villager.' + VILL_LINES[vill.line]), '#ffffff');   // (what he says, where his sign was)
    if (mover.swinging) {                                               // the rope, from its top to the hand
      const S = mover.swinging, h = yrig.hand('R'), H = h ? (Array.isArray(h) ? h : [h.x, h.y, h.z]) : [mover.x, mover.y, mover.z + 33];
      r.overlay(g => { const a = r.w(S.x, S.y, S.z * tall), b = bodyPt(H); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); });   // (from its top as the frame draws it: drawFrame)
    }
    if (person(yrig) && yrig.J && yrig.J.handL && mover.does('pgLamp')) r.queue(mover.x, mover.y + .6, mover.z, g => {   // the lantern of pgLamp, hanging from his left hand (the bench's: the plan's B3)
      const o = yrig.worldOffset(yrig.J.handL), [x, y] = bodyPt([yrig.x + o[0], yrig.y + o[1], yrig.z + o[2]]), k = r.view.scale / 1.5;
      E.px.line(g, x, y, x, y + 2 * k, '#3a3020'); E.px.disc(g, x, y + 4.2 * k, 2.6 * k, '#3a3020'); E.px.disc(g, x, y + 4.2 * k, 1.8 * k, '#ffc850'); E.px.disc(g, x, y + 4 * k, .9 * k, '#fff2c0'); }, { bias: .02 });
    if (TOOLS.bones && person(yrig)) r.overlay(g => { PS.bonesN = (PS.bonesN || 0) + 1; bonesDraw(g, yrig, p => { const o = yrig.worldOffset(p); return bodyPt([yrig.x + o[0], yrig.y + o[1], yrig.z + o[2]]); }); });   // (his skeleton over him, where his figure is drawn: the tool's)
    const sprig = (g, x, y) => { E.px.rect(g, x, y - 4, 1, 4, '#2f7a3a'); E.px.rect(g, x - 2, y - 3, 2, 1, '#48a850'); E.px.rect(g, x + 1, y - 2, 2, 1, '#48a850'); E.px.rect(g, x - 1, y - 7, 3, 3, '#f0d048'); E.px.dot(g, x, y - 6, '#fff6c0'); };
    r.queue(lever.x, lever.y, 9, g => {                                   // the lever's handle, over to one side or the other, with a red knob
      const a = .5 * lever.k, Ls = atShape(lever.x, lever.y), p = Ls([lever.x, lever.y, 9]), q = Ls([lever.x + 9 * Math.sin(a), lever.y, 9 + 9 * Math.cos(a)]);   // (on top of its box, as the box is drawn)
      E.px.line(g, Math.round(p[0]), Math.round(p[1]), Math.round(q[0]), Math.round(q[1]), '#c8ccd8'); E.px.disc(g, Math.round(q[0]), Math.round(q[1]), 2, lever.on ? '#e04838' : '#8a3a34'); E.px.dot(g, Math.round(q[0]) - 1, Math.round(q[1]) - 1, '#ffb0a0');
    }, { bias: .03 });
    if (herb.gone <= 0) r.queue(herb.x, herb.y, 0, g => { const [sx, sy] = r.w(herb.x, herb.y, 0); sprig(g, Math.round(sx), Math.round(sy)); });   // the herb, growing
    if (find && find.what === herb && find.t >= .34) {                  // and picked, in his hand
      const h = yrig.hand('L'); r.queue(mover.x, mover.y, mover.z, g => { const [sx, sy] = bodyPt(h); sprig(g, Math.round(sx), Math.round(sy) + 2); }, { bias: .02 });
    }
    if (find && find.what === chest && find.t > .5) {                   // what he found: a gem, out of the chest in his hand and then held up, with a glint
      const h = yrig.hand('L'), k = E.clamp((find.t - .5) / .12, 0, 1);
      r.queue(mover.x, mover.y, mover.z, g => {
        const [sx, sy] = bodyPt(h, 2.5 * k), x = Math.round(sx), y = Math.round(sy) - 3;
        for (const [dy, hw, c] of [[0, 0, '#c8fff0'], [1, 1, '#8af0d8'], [2, 2, '#4ad0b8'], [3, 2, '#2aa894'], [4, 1, '#1c8474'], [5, 0, '#14605a']]) E.px.rect(g, x - hw, y + dy, hw * 2 + 1, 1, c);
        E.px.dot(g, x - 1, y + 1, '#ffffff');
        if (find.t > .62 && Math.sin(find.t * 16) > 0) { E.px.rect(g, x - 5, y - 2, 2, 1, '#fff6c0'); E.px.rect(g, x + 4, y - 2, 2, 1, '#fff6c0'); E.px.rect(g, x, y - 5, 1, 2, '#fff6c0'); }
      }, { bias: .02 });
    }
    if (mover.lock && !mover.lock.aim) r.marker(mover.lock.x, mover.lock.y, (mover.lock.z || 0) + 18);                 // what it is locked onto
    if (PS.version !== 'game') signs(r, find && find.what === vill && find.t > .25 && find.t < 2.9 ? YARD_SIGNS.filter(s => s[3] !== 'talk') : YARD_SIGNS, mover);   // (his line takes his sign's place while he says it; as in the game, no signs: they name what the game's hero does not do)
}
const post = (r, x, y, z0, z1) => r.queue(x, y, z0, g => r.box(g, x - 2, y - 2, z0, x + 2, y + 2, z1, '#8a7a68', '#5a4a3a'));
// a rail or a line: in short pieces, each sorted where it is; bars are two rails and their rungs, a zip line one cable
function drawRail(r, R) {
  const up = R.slide ? 1 : MOV_tall(r.view), g0 = map.heightAt(R.x, R.y), g1 = map.heightAt(R.x2, R.y2);   // (in a steep view bars stand on their posts as tall as the figures: their heights over the ground times up; a zip line runs from the tower, the world's, as the world draws it)
  const N = 12, P = t => { const g = g0 + (g1 - g0) * t; return [R.x + (R.x2 - R.x) * t, R.y + (R.y2 - R.y) * t, g + (R.z + (R.z2 - R.z) * t - g) * up]; };
  const len = Math.hypot(R.x2 - R.x, R.y2 - R.y) || 1, nx = -(R.y2 - R.y) / len * 3, ny = (R.x2 - R.x) / len * 3;
  for (let i = 0; i < N; i++) {
    const A = P(i / N), B = P((i + 1) / N), M = P((i + .5) / N);
    r.queue(M[0], M[1], M[2], g => {
      if (R.slide) { const a = r.w(...A), b = r.w(...B); E.px.line(g, a[0], a[1], b[0], b[1], '#dcdcec'); return; }
      for (const s of [-1, 1]) { const a = r.w(A[0] + nx * s, A[1] + ny * s, A[2]), b = r.w(B[0] + nx * s, B[1] + ny * s, B[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#b8a890'); }
      const a = r.w(A[0] - nx, A[1] - ny, A[2]), b = r.w(A[0] + nx, A[1] + ny, A[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#8a7a68');
    });
  }
  post(r, R.x, R.y, g0, g0 + (R.z + 4 - g0) * up); post(r, R.x2, R.y2, g1, g1 + (R.z2 + 4 - g1) * up);
}
// the rope's frame over the channel: two posts, a crossbar, and the rope with its ring (to the hand while it swings)
function drawFrame(r) {
  const xa = C(4), xb = C(12), y = PIV.y, z = PIV.z, up = MOV_tall(r.view);   // (in a steep view as tall as the figures, as the bars are: drawRail)
  post(r, xa, y, 0, (z + 4) * up); post(r, xb, y, 0, (z + 4) * up);
  r.queue(PIV.x, y, z, g => { const a = r.w(xa, y, (z + 2) * up), b = r.w(xb, y, (z + 2) * up); E.px.line(g, a[0], a[1], b[0], b[1], '#8a7a68'); });
  if (!mover.swinging) r.queue(PIV.x, y, z - 60, g => { const a = r.w(PIV.x, y, z * up), b = r.w(PIV.x, y, (z - 70) * up); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); E.px.disc(g, b[0], b[1] + 2, 2, '#e8c860'); });
}

/* ---- for a test or a console (window.__ed.PG): the state, the hero and the version by hand, each place's own ---- */
return {
  yard, side,
  state: () => ({ place: PS.place, hero: PS.id, version: PS.version }),
  hero: id => { if (ED.mode === 'playground') setHero(id); },
  version: v => { if (ED.mode === 'playground') setVersion(v); },
  touch: touchSet,
  /** the pause panel's rows here (60-ui-core.js pauseItems) and Keys & help's groups (64-menu.js helpPage) */
  pauseRows, helpGroups,
  /** the station he is at (its how-to's) and the prompt's id now: for a test */
  get station() { return PS.station; }, get prompt() { return ED.mode === 'playground' ? usePrompt() : null; },
  /** the word that rose last and is still up, as the screen shows it ('': none): what he just did, for a test */
  get said() { return feed.t > 0 ? feed.word : ''; },
  /** the stations that have an address in the place he is in (the yard's in the yard, the course's on the side course:
   *  no name is in both), each its reset point [x, y, z, the way he faces] (on the course y is 0 and the way 1 east or
   *  -1 west), and his body put at one, at rest (true when it was): for a test or a console */
  get spots() { return spotsOf(PS.place); }, spot: toSpot,
  /** the stations whose sign was left out of the last frame for being over him (a plate is never drawn across his figure) */
  get platesOverHim() { return (PS.over || []).slice(); },
  /** a station's how-to lines in this place as the prompt shows them, on the device in use: for a test */
  howto: id => ED.mode === 'playground' ? howtoOf(id).map(keysIn) : [],
  get inYard() { return { mover, rig: yrig, map, raft, lift, pots, slimes, sentry, blocks, weight, blade, guard, use: useBtn, chest, herb, lever, vill, bench, tree, axe, CHOP, rod, FISH, ROD, find, bow, arrows, coil, hp, FALLEN, ready: readied(), gesture: gest ? gest.id : gestOn(), wheels, landing }; },
  /** the tools to judge by: which are on, and the steps gone through since time was stopped; and one pressed by hand
   *  ('slow', 'step', 'views', 'bones', 'ring', 'shade'), as its key would: for a test or a console */
  get tools() { return { slow: TOOLS.slow, held: TOOLS.held, steps: TOOLS.steps, sheet: TOOLS.sheet, bones: TOOLS.bones, ring: TOOLS.ring, shade: TOOLS.shade }; },
  tool: id => { if (ED.mode !== 'playground') return; if (id === 'slow') toolSlow(); else if (id === 'step') toolStep(); else if (id === 'views') toolSheet(); else if (id === 'bones') toolBones(); else if (id === 'ring') toolRing(); else if (id === 'shade') toolShade(); },
  /** the kerb and the wire (the plan's G1): the kerb's ground ({ x0, x1, y0, y1, h }), the wire ({ x, y0, y1, pace: the speed over which it trips, t: over 0 while it twangs }), and what began his
   *  last stumble (by: 'curb', 'landing' or 'trip', as the body said it): for a test */
  /** starting again at once: what he starts a station with (breath, hearts, hands, pace: each the number of its choice), the station Y goes back to (last), whether his arrival still runs him
   *  (going), and its line under the label: for a test. again() is Y; startAs(k, i) sets one of the four (its next choice with no i) */
  get start() { return { breath: START.breath, hearts: START.hearts, hands: START.hands, pace: START.pace, last: START.last, going: !!START.go, line: startLine(), sub: PS.sub || null }; }, again: startAgain, startAs,
  /** the coals' station (the plan's G5): the bed's ground and the pool's ({ x0, x1, y0, y1 } each), the brazier ({ x, y, r, secs }), how many hops the coals have cost him this visit (stings), the
   *  foot he has snatched up (hotFoot: -1, 1 or 0) and whether he burns: for a test */
  /** the swinging log (the plan's G7): its swing ({ x, y, z, reach, period, half: half its length }), where it is now and which way it goes ({ t, x, z, way, on }, the yard's own: a test sets t),
   *  how many times it has thrown him down this visit (hits) and how many knockdowns he has rolled out of (rolls): for a test */
  get log() { return { at: LOG, now: log, hits: log ? log.hits : 0, rolls: log ? log.rolls : 0 }; },
  /** the drill (the plan's G8): its ground and numbers, its sentry as he is, where his post is */
  get drill() { return { at: DRILL, now: drill, post: drillPost(), weights: DRILL_WEIGHTS }; },
  /** the beams (the plan's D6): the lane's line, each beam's place and the height of its underside, and how often his head has met one */
  get beams() { return { at: BEAMS, list: BEAMS.list, bumps: BEAMS.bumps }; },
  /** the pond's depth (the plan's E8): how deep the yard's deep water is, its shelves, and how often he has gone under */
  /** what moves him (the plan's G4): { gale: the windy strip (blowing, gusts, t, v, rock, its cells), belt, stream: each with its cells and its speed, wind: the map's now } */
  /** the narrow places (the plan's H7): the shelf's ends, depth and height, and the gap's middle, width, length and height */
  get narrow() { return { shelf: Object.assign({}, NARROW.shelf), gap: Object.assign({}, NARROW.gap) }; },
  get forces() { return { gale: Object.assign({}, GALE), belt: Object.assign({}, YBELT), stream: Object.assign({}, STREAM), wind: map && map.wind ? map.wind.slice() : null }; },
  get pond() { return { deep: POND.deep, shelves: POND.shelves, dives: POND.dives }; },
  /** the lantern and the boulder (the plan's F10): the two things, each a body with its carry and its home */
  get carry() { return { things: carries, lantern: carries && carries[0], boulder: carries && carries[1] }; },
  /** the lantern hand to hand (the plan's H2): { reach, has: the villager holds it, on: a pair is playing, to: 'vill' or 'hero', passed, give, take: the two actions' names and beats } */
  get hand() { const H = handing; return { reach: HAND_REACH, has: !!(vill && vill.has), on: !!H, to: H ? (H.to === vill ? 'vill' : 'hero') : null, passed: !!(H && H.passed), give: H ? H.A.name + ' ' + H.A.beat : null, take: H ? H.B.name + ' ' + H.B.beat : null }; },
  get coals() { const box = (c0, r0, c1, r1) => ({ x0: c0 * T, x1: (c1 + 1) * T, y0: r0 * T, y1: (r1 + 1) * T }); return { bed: box(COALS.c0, COALS.r0, COALS.c1, COALS.r1), pool: box(POOL.c0, POOL.r0, POOL.c1, POOL.r1), brazier: { x: BRAZIER.x, y: BRAZIER.y, r: BRAZIER.r, secs: BRAZIER.secs }, stings: COALS.stings, hotFoot: (PS.place === 'yard' && mover && mover.hotFoot) || 0, burning: !!(PS.place === 'yard' && mover && mover.burning) }; },
  get kerb() { return { x0: KERB.c0 * T, x1: (KERB.c1 + 1) * T, y0: KERB.r0 * T, y1: (KERB.r1 + 1) * T, h: KERB.h, wire: { x: WIRE.x, y0: WIRE.y0, y1: WIRE.y1, pace: WIRE.pace, t: WIRE.t }, by: PS.stumble || null }; },
  /** the camera ring as it stands: how many views it has shown since it came on (n), the view and the turn (degrees) it shows now, whether it is
   *  running him round the eight (auto) and how far round (u, 0..2), its line under the label, whether the yard's hero is drawn black (shaded); and the eight itself ({ x, y, r }, at(u) a point of it): for a test */
  get ring() { return { on: TOOLS.ring, n: RING.n, view: game.baseView.id, yaw: game.yaw || 0, auto: RING.auto, u: RING.u, every: RING.every, line: ringLine(), shaded: !!PGH && PGH.drawExtra === shadeDraw, eight: { x: EIGHT.x, y: EIGHT.y, r: EIGHT.r, at: eightAt } }; },
  /** the skeleton's lines as the label has them now (his stride, a line a layer, then the measures), how many times its
   *  bones have been drawn since the playground came in (once a frame, and once a view of the sheet), and the measures
   *  themselves: limbs and under (units, each the worst of the last second) and press ({ a, ms }: the last press that
   *  moved him, and how long it took), null before one: for a test */
  get bones() { return { lines: bonesLines(), drawn: PS.bonesN || 0, limbs: MEAS.limbs, under: MEAS.under, press: MEAS.press && { a: MEAS.press.a, ms: MEAS.press.ms } }; },
  /** the bench: the action chosen and all there are to choose from (the engine's names), the one on him now (on: its
   *  name, beat and 0..1 through the whole), all: the names of every one on him, and the moment held ({ name, beat, u }), each null with none; no: the line
   *  of the last refusal ('tool.act_busy', 'tool.act_needs.wall', ...), null once one plays; and the bench
   *  worked by hand, as its keys would: act('next'), act('play') -> the E.Action or null, act('moment'), or a name to
   *  choose that one */
  get acts() { const A = mover && (mover.action && !mover.action.done ? mover.action : mover.doing && !mover.doing.done ? mover.doing : null); return { name: actName(), names: actNames(), on: A ? { name: A.name, beat: A.beat, u: A.u } : null, all: actsOn().map(A => A.name), hold: ACTS.hold ? { name: ACTS.hold.name, beat: ACTS.hold.beat, u: ACTS.hold.u } : null, no: ACTS.no, react: reactOf(actName()), from: REACT.from, hard: REACT.hard }; },
  act: id => { if (ED.mode !== 'playground') return null; if (id === 'next') actNext(); else if (id === 'play') return actPlay(); else if (id === 'moment') actMoment(); else if (actNames().includes(id)) { ACTS.i = actNames().indexOf(id); ACTS.hold = null; } return null; },
  /** what a person's hands have ready put by hand ('sword', 'bow', 'away'), as a slot's press would: for a test */
  ready: what => { if (ED.mode === 'playground' && PS.place === 'yard' && PS.version === 'new' && ['sword', 'bow', 'away'].includes(what)) setReady(what); },
  /** make a gesture of the wheel's, as a pick on it does (a test's and a tool's): 'wave', 'cheer', 'hips', 'kneel', 'point', 'shrug', 'no', 'handsUp'. Hands up picked again lets go. Returns what he is then making, or null */
  gesture: id => { if (ED.mode !== 'playground' || PS.place !== 'yard' || PS.version !== 'new' || !person(yrig) || !GESTURES.some(q => q[0] === id)) return null; startGesture(id); return gest ? gest.id : gestOn(); },
  get onSide() { return { hero, rig, level, crates, goons, hook }; }
};
})();
