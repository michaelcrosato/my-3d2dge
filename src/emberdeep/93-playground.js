/* =============================================================================
 * THE PLAYGROUND (Gallery > PLAYGROUND, or #playground): every move a hero can make, with Emberdeep's own heroes in it,
 * to try in the hands. It answers two questions. For Emberdeep: does a new animation beat the one the game plays now?
 * The same hero is here as the game plays him and as the new moves would. For a builder of another game on the engine:
 * what can a character do, and what captured movement is there to play? (The Gallery's CLIPS reel plays every clip.)
 *   TWO PLACES   the top-down yard (scene 'playground': 86 x 125 cells, an Emberdeep world, enterWorld) and the side
 *                course (scene 'playside': E.Platformer on a PlatformMap). #playground, #playground/side; a hero and a
 *                version after the place: #playground/yard/codex/game; and after those a station of the yard, to stand
 *                at its reset point, facing it: #playground/yard/wanderer/new/vault (YARD_SPOTS); a station of the
 *                side course after its hero: #playground/side/wanderer/hill (SIDE_SPOTS). In code:
 *                game.go('playground', { place, hero, version, station }).
 *   THE CIRCUIT  one way round the yard's north with no menu and no forced stop, some 25 seconds at a sprint (#playground/yard/wanderer/new/circuit):
 *                across the yard, over a fence, off a hill into the pond, ashore, up a ladder to the cliff's top, off that under the sail to the
 *                slide, down it, off its lip and home. Arrows painted on the ground show the way, in the new version alone (CIRCUIT, wayDraw);
 *                nothing times it, counts it or keeps him on it. Every hero goes round it: a body that is no person's does the same moves
 *                at the same pace, its own figure passing over what it has no pose for. A station put across its way fails its check
 *                (tools/ed-playground-test.mjs 26)
 *   THE HEROES   every playable character (18-characters.js), in his own body as the game builds it from his save (a
 *                copy: nothing done here is saved). N (d-pad right, the touch bar's HERO) takes the next.
 *   TWO VERSIONS G (d-pad down, the touch bar's GAME / NEW), in the yard:
 *     game       the game's own hero code: updateHero and worldStep (20-hero.js, 90-scenes.js), with the game's keys,
 *                skills, dodge, potion and swimming, and training dummies by the slime pen to swing at. What the game
 *                does not do (a jump, a climb, a crate, the yard's things) he does not do here either
 *     new        the same body moved by E.Mover's analog body (engine section 17q) with the natural gait (section 11):
 *                his speed by the stick, weight, every move the engine has (the jumps and their tricks, ledges, poles,
 *                rails, a rope, swimming, wading, crawling, crates, a lock, a guard, the aim of a drawn bow; and four the
 *                page switches on by place, where their stations stand: climbing any wall at the cliff, the glide over the
 *                east field, a crouch that sneaks in the long grass, cover at the street's walls and the range's low one), and the yard's things to
 *                use (a chest, a herb, a lever, a villager, a bench, a tree, a rod, a bow, a spin cut), some of them captured
 *                (src/mocap/sets/yard.js); and south of a lane three grounds: a house with things worked by hand and doors,
 *                a street with people in it, a range with marks to shoot at and things to ride (THE SOUTH SIDE, below);
 *                and south of a back lane a cottage, where the everyday moves have their stations (docs/HANDOFF-EVERYDAY.md),
 *                and beside it a farm and a fair, and off a far lane a row of numbered plates and a ring, for the moves of
 *                hands (docs/HANDOFF-HANDS.md): grounds made of stations, a block each (GROUNDS OF STATIONS, below), and so are
 *                the range's other arms, a fifth of them over the range's own cells
 *                The side course is the new version only: Emberdeep is not played from the side.
 *                Its body has every move E.Platformer has; those that would take a move from its older stations the
 *                page switches on by place too, east of the wall jump's shaft: momentum over the hill, an air jump,
 *                a dash and the wall cling each at its own station (sideSwitches).
 *   A BODY THAT LACKS A MOVE   Codex's and Dan's bodies keep the rig states every body keeps (the BODY CONTRACT,
 *                18-characters.js) and pass over the rest. What the yard asks of a person's hands (the things to use,
 *                the bow, the captured clips) is the Wanderer's alone: with the others the use button is the sword.
 *   KEYS         the version's own: the game's in game (Settings > Controls), the engine's third-person ones in new
 *                (WASD or the stick, Space jump, C crouch, E use: talk, open, work, sit, read, kneel, pick up, throw (a
 *                pad's Y), J what his hands have ready (X), L roll, F pull, or guard where there is nothing to pull, Shift sprint, Q or Alt walk, R lock, V view; a quick
 *                full turn of the stick twirls, as T and the right mouse button do: no face button is the twirl's
 *                alone; the right stick is an open wheel's, else it aims the drawn bow, as the mouse does, else it
 *                turns the view, as [ and ] do: THE RIGHT STICK'S ORDER, below; on a ride the stick drives it, sprint goes
 *                faster and walk slower). Esc or Options opens the game's pause panel with the playground's rows (the hero, the
 *                version, the other place, start over, Keys & help, Settings, back to the Gallery). A touch screen has
 *                the version's buttons, and a bar: MENU, HERO, GAME / NEW, and in the yard VIEW. The new version's
 *                are eight and, for a person's body, a ninth in their corner (the plan's F6): THINGS opens the wheel
 *                of his things beside the buttons (a tap on an entry readies it; a second tap of the button is the
 *                wheel of his gestures, a third and a fourth its other pages, a fifth or a tap beside a wheel closes it; a hero who
 *                is no person has the gestures' alone). With the touch assists on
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
 *                the gestures' (a wave, a nod, standing easy, a shrug), picked by the right stick, the mouse or the
 *                number keys while he moves on; it has a page more of what he feels (joy, anger, grief) and one of what he does at
 *                ease (a seat on the bare ground, the dances), which Tab or a pad's L1 turns to while it is open. Codex and Dan have it
 *                too, with what they have a pose for. The hero's and the version's switches are N and G, on a pad R3 and
 *                the touchpad's click (the d-pad is the slots'), and rows of the menu on any pad. What is in no slot
 *                lies on a rack at its station (a ball at the range, a club at the ring, a bell at the fair, a rake on
 *                the farm; a shield, a second blade, a torch, a crossbow, a gun, a staff): the use button takes it, and it is
 *                his until he readies another or hangs it back (THINGS and RACKS). The block button guards with the sword, with
 *                what guards like it, and with his hands free with his fists; and the attack button behind a guard that has a
 *                blow of its own is that blow (ARM).
 *   THE SENSES   what a figure did in a step (the engine's rig.events) is heard and seen, in both places, by one loop (feel): steps,
 *                jumps, landings, the water, a hand that takes hold, and the beats of a bonk, a bumped head and a hop off hot coals.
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
 * stations of the place he is in), PG.circuit (its arrows), PG.ready(what), and in the yard PG.inYard.mover, PG.inYard.rig, PG.inYard.ready, on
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
// what he holds in the yard: his sword, and what else is in his hands with it (inHands)
E.Humanoid.weapon('swordbow', { length: rig => rig.o.bladeLen, rest: E.Humanoid.weapons.sword.rest, blade: true, draw(w) {
  E.Humanoid.weapons.sword.draw(w);
  const ck = w.rig.coilK || 0, J = w.rig.J, H = J.handR, G = J.handL;
  if (ck > .08 && H && J.bladeDir) {                                    // winding up for a spin cut: a light runs up the blade, and at the tip it flares
    const L = w.rig.o.bladeLen, at = w.Sp(E.V3.add(H, E.V3.mul(J.bladeDir, L * (.15 + .85 * ck)))), full = ck >= 1, fl = full && Math.sin(w.rig.t * 30) > -.3;
    w.push(at[2] + .05, () => { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) E.px.dot(w.g, at[0] + dx, at[1] + dy, full ? (fl ? '#ffffff' : '#ffd84a') : '#e8a020'); E.px.dot(w.g, at[0], at[1], full && !fl ? '#ffffff' : '#ffe680');
      if (fl) for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) E.px.dot(w.g, at[0] + dx, at[1] + dy, '#ffd84a'); });
  }
  inHands(w);
} });
/** what else is in his hands, drawn with whatever weapon his figure has (swordbow; a thing's own: yardWeapon): the axe, the rod, a thing off a rack that the page draws (rig.ready: thingStep), his meal */
const inHands = w => {
  const J = w.rig.J, H = J.handR, G = J.handL;
  const A = w.rig.axe;                                                  // the axe: in his hand, or on its way there from where it was stuck (rig.axe: { k 0..1 how far it is his, G, d, e: where it was stuck, in his own frame })
  if (A && A.k > 0 && H && J.elbowR) {
    const V = E.V3, k = A.k * A.k * (3 - 2 * A.k), I = axeInHand(J), Gx = V.lerp(A.G, H, k), d = V.norm(V.lerp(A.d, I.d, k)), e = V.norm(V.lerp(A.e, I.e, k)), mid = w.Sp(V.add(Gx, V.mul(d, AXE_L * .6)));
    w.push(mid[2] + .04, () => drawAxe(w.g, w.Sp, Gx, d, e, w.u));
  }
  const R = w.rig.rod;                                                  // the rod: in his hands, or on its way there from its rest (rig.rod: { k 0..1 how far it is his; G, d: where it rests, in his own frame; lag: where its tip still points; end: where what hangs from the tip hangs, or null: straight down; out: the float is in the air or on the water, and the yard draws it and the line to it; fish }. at: where its tip is drawn, in pixels from his feet: said here, for that line)
  if (R && R.k > 0 && G) {
    const V = E.V3, k = R.k * R.k * (3 - 2 * R.k), a = rodAngle(G) + (w.rig.rodSway || 0), lag = R.lag === null || R.lag === undefined ? a : R.lag, pts = ROD_S.map(s => V.lerp(V.add(R.G, V.mul(R.d, ROD_L * s)), rodPoint(G, a, lag, s), k)), tip = pts[pts.length - 1], mid = w.Sp(pts[4]);
    const O = w.Sp([0, 0, 0]), T1 = w.Sp(tip), e = w.Sp(R.end || [tip[0], tip[1], tip[2] - 6]); R.at = [T1[0] - O[0], T1[1] - O[1]];
    w.push(mid[2] + .04, () => { drawRod(w.g, w.Sp, pts, w.u); if (!R.out) { drawLine(w.g, T1, e); drawFloat(w.g, e[0], e[1], R.fish); } });   // (a cast goes further than a figure's picture is wide: the line in it was cut off short of the float)
  }
  const X = w.rig.ready; if (X && X.k > .02 && H && G) X.D.hand(w, X.k * X.k * (3 - 2 * X.k));   // (a rack's thing that no weapon and no word of the figure's state shows: its own hand(w, k))
  if (w.rig.meal && G) mealDraw(w, G, w.rig.meal);
};
/** a weapon of the figure's (E.Humanoid.weapons) as the yard has it: at a rack's peg in the hand that takes it (atPeg), his own sword at his hip beside it, and with what else may be in his hands. Made the first time it is asked for. -> its name */
const yardWeapon = id => { const name = id === 'swordbow' ? id : 'yard:' + id, B = E.Humanoid.weapons[id]; if (!E.Humanoid.weapons[name]) E.Humanoid.weapon(name, Object.assign({}, B, { draw(w) { swordBeside(w); B.draw.call(this, B.left ? atPegLeft(w, B) : atPeg(w)); inHands(w); } })); return name; };
/** what a weapon's draw is given, with the weapon at a point of his frame (at) and pointing a way (d) */
const heldAt = (w, at, d) => { const J = Object.assign({}, w.J, { handR: at, bladeDir: d }), Q = Object.assign({}, w.Q, { handR: w.Sp(at) }); return Object.assign({}, w, { J, Q, hd: at, bd: d, hand: Q.handR, at: (t, x = 0, y = 0, z = 0) => w.Sp(at, d[0] * t + x, d[1] * t + y, d[2] * t + z) }); };
/** his sword in its place while his hands have another weapon: at his left hip along his body, its point a little behind (as the engine hangs one put by), or across his back where he keeps it there (PS.stow) */
const swordBeside = w => { const V = E.V3, J = w.rig.J; if (!J.hipL || !J.hipC || !J.shC || w.rig.o.weapon === 'swordbow') return; const u = V.norm(V.sub(J.shC, J.hipC)), b = .15 + .4 * Math.abs(u[2]);
  E.Humanoid.weapons.sword.draw(PS.stow === 'back' ? heldAt(w, [J.shC[0] + u[0] * 1.6 - u[2] * 2.9, J.shC[1] + 2.8, J.shC[2] + u[2] * 1.6 + u[0] * 2.9], V.norm([-u[0], -.62, -u[2]])) : heldAt(w, [J.hipL[0] + u[2] * 1.2 + u[0] * .8, J.hipL[1] - 1.3, J.hipL[2] - u[0] * 1.2 + u[2] * .8], V.norm([-u[0] * .8 - u[2] * b, -.12, -u[2] * .8 + u[0] * b]))); };
/** what a weapon off a rack is drawn with (w: what its draw is given) while he takes it or hangs it back (rig.peg: pegStep). The engine puts a weapon by, at his hip, while his hand is at other work; this work is the
 *  weapon's own, so it stays in the hand, and by k (0 to 1) it is as it stands on its peg: upright, the hand where it has hold of it there, low over its grip. As he brings it away it slides to its grip and comes round
 *  to how he carries it, at an even pace (o: how far round that is) */
const atPeg = w => {
  const P = w.rig.peg; if (!P) return w;
  const V = E.V3, J0 = w.rig.J, a = J0.bladeDir, o = Math.acos(E.clamp(a[2], -1, 1)), n = Math.sin(o), d = n < .05 ? [0, 0, 1] : V.add(V.mul(a, Math.sin((1 - P.k) * o) / n), [0, 0, Math.sin(P.k * o) / n]);
  return heldAt(w, V.sub(J0.handR, V.mul(d, P.low * P.k)), d);
};
/** and one that is carried in the left hand (the bow): it lies across its rack, belly up, goes in the right hand as that takes it, and over into the left on the way to how he carries it */
const atPegLeft = (w, B) => {
  const P = w.rig.peg; if (!P) return w; const V = E.V3, J = w.rig.J, C = B.carry, own = v => [v[0], -v[1], v[2]], G = V.lerp(J.handL, V.add(J.handR, [0, 0, -P.low]), P.k), t = V.norm(V.lerp(own(C.dir), [0, 1, 0], P.k)), f = V.norm(V.lerp(own(C.face), [0, 0, 1], P.k));
  return Object.assign({}, w, { G, t, f, k: 0, on: (up, ahead = 0) => w.Sp([0, 1, 2].map(i => G[i] + t[i] * up + f[i] * ahead)), J: Object.assign({}, w.J, { handR: V.lerp(J.handR, V.add(J.handR, [0, 0, -P.low]), P.k), bladeDir: t }) });
};
/** what is on his left arm (E.Humanoid.offs) as the yard has it: at a rack's peg in the hand that takes it, and drawn by his figure from the first (offAt). Made the first time it is asked for. -> its name */
const yardOff = id => { const name = 'yard:' + id, B = E.Humanoid.offs[id]; if (!E.Humanoid.offs[name]) E.Humanoid.off(name, Object.assign({}, B, { draw(w) { const F = offAt(w.rig, B); B.draw.call(F ? Object.assign({}, B, { length: B.length * F.big }) : this, F ? offDrawn(w, F, B) : w); } })); return name; };
/** the same as atPeg, of the left arm's: the engine puts that on his back while its hand is at other work, and this work is the thing's own. Between the peg (k 1), where it is as it stands on the rack, and his arm as he carries it (0):
 *  G its grip (a shield's: its middle), t the way it points, f the way its face looks, in his own frame, big: how much bigger than in his hand it stands on the rack. null: it is where the engine has it */
function offAt(rig, B) {
  const P = rig.peg, V = E.V3, J = rig.J; if (!P || !P.off || !J.shC || !J.handL) return null; const u = V.norm(V.sub(J.shC, J.hipC)), r0 = V.sub(J.shR, J.shL), r = V.norm(V.sub(r0, V.mul(u, V.dot(r0, u)))), a = [r[1] * u[2] - r[2] * u[1], r[2] * u[0] - r[0] * u[2], r[0] * u[1] - r[1] * u[0]];   // (his trunk: up it, to his right, ahead)
  const out = q => [0, 1, 2].map(i => a[i] * q[0] - r[i] * q[1] + u[i] * q[2]), dome = B.kind === 'shield', c = P.way - rig.facing - (rig.spin || 0), front = [Math.cos(c), Math.sin(c), 0], m = dome ? V.lerp(J.handL, J.elbowL, .35) : J.handL, v = V.sub(m, J.shC);
  const f0 = dome ? out(V.norm([V.dot(v, a) + .5, -V.dot(v, r) + .5, 0])) : out([0, 1, 0]), t0 = dome ? u : out(V.norm(B.rest.dir)), t = V.norm(V.lerp(t0, P.off.up, P.k)), f = V.lerp(f0, front, P.k), g = V.norm(V.sub(f, V.mul(t, V.dot(f, t))));   // (as he carries it: the engine's, section 30)
  return { G: V.lerp(dome ? V.add(m, V.mul(g, 1.2)) : m, V.add(J.handL, V.mul(front, P.off.out || 0)), P.k), t, f: g, c: [g[1] * t[2] - g[2] * t[1], g[2] * t[0] - g[0] * t[2], g[0] * t[1] - g[1] * t[0]], big: 1 + (P.off.big - 1) * P.k, k: P.k };
}
/** what its draw is given then: the points on it, and which side of it is seen */
const offDrawn = (w, F, B) => {
  const { G, t, f, c, big } = F, V = E.V3, Q = w.Q, at = (x, y, e = 0) => w.Sp([0, 1, 2].map(i => G[i] + (c[i] * x + t[i] * y) * big + f[i] * e)), m = w.Sp(G), n = w.Sp(V.add(G, f)), z = n[2] - m[2], front = z >= 0, s = front ? 1 : -1, lx = s * (n[0] - m[0]) / w.u, ly = s * (n[1] - m[1]) / w.u, fore = (Q.elbowL[2] + Q.handL[2]) / 2;
  return Object.assign({}, w, { G, t, f, c, k: 0, at, on: q => w.Sp(V.add(G, V.mul(t, q * big))), front, edge: Math.abs(z) < .22, lit: E.clamp(.5 - .42 * lx - .5 * ly + .1 * Math.abs(z), 0, 1), mid: F.k > .5 ? Math.min(m[2], Q.handL[2] - .06) : front ? Math.max(m[2], Q.handL[2] + .06, fore + .06) : Math.min(m[2], Q.handL[2] - .06, fore - .06) });   // (at the peg his hand is on it, and seen there)
};
/** where the fire of what he has in his left hand is, in the world, or null (the engine's flame(), and at a peg where it is drawn) */
const fireAt = () => { const D = person(yrig) ? THINGS[PS.ready] : null, B = D && D.off ? E.Humanoid.offs[D.off] : null, p = B && B.flame && yrig.flame ? yrig.flame() : null, F = p && offAt(yrig, B); if (!F) return p; const o = yrig.worldOffset(E.V3.add(F.G, E.V3.mul(F.t, B.flame * F.big))); return [yrig.x + o[0], yrig.y + o[1], yrig.z + o[2]]; };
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
/** what he drinks from or eats, in his left hand (rig.meal: mealStep). M.flask: a flask, its neck up as he lifts it and round to his mouth as he tips it (M.tip 0..1); else an apple, with a bite out of
 *  it once he has bitten (M.bit): blue and red, which show against his face and his coat. M.k 0..1: how far it is in his hand at all */
const mealDraw = (w, G, M) => {
  const V = E.V3, g = w.g, u = w.u * M.k;
  if (M.flask) {
    const d = V.norm(V.lerp([.2, 0, 1], [-1, 0, -.35], M.tip)), P = q => w.Sp(V.add(G, V.mul(d, q * M.k))), b = P(-1.1), n = P(1.5), t = P(2.5);
    w.push(Math.max(b[2], t[2]) + .3, () => { E.px.line(g, b[0], b[1], t[0], t[1], '#e8dcb0', Math.max(1, Math.round(u))); E.px.line(g, b[0], b[1], n[0], n[1], '#2c5c9c', Math.max(1, Math.round(1.3 * u))); E.px.disc(g, b[0], b[1], 1.25 * u, '#2c5c9c'); E.px.dot(g, b[0] - Math.round(.5 * u), b[1] - Math.round(.5 * u), '#b8e4ff'); });
    return;
  }
  const at = w.Sp([G[0] + .5, G[1], G[2] + 1]), x = Math.round(at[0]), y = Math.round(at[1]), q = Math.max(1, Math.round(.7 * u));
  w.push(at[2] + .3, () => { E.px.disc(g, x, y, 1.45 * u, '#d2322a'); E.px.rect(g, x, y - Math.round(2 * u), 1, q, '#4a3a1c'); if (M.bit) E.px.disc(g, x - q, y - q, .75 * u, '#fff0c4'); else E.px.dot(g, x - q, y - q, '#ffb8a4'); });
};
const drawFloat = (g, x, y, fish) => {                                  // the float on the end of the line, and under it the fish, if one is on
  x = Math.round(x); y = Math.round(y); E.px.rect(g, x - 1, y - 2, 2, 2, '#e04040'); E.px.rect(g, x - 1, y, 2, 1, '#ffffff');
  if (fish) { E.px.rect(g, x - 1, y + 2, 2, 5, '#b9c7dc'); E.px.rect(g, x, y + 2, 1, 5, '#e6eef8'); E.px.dot(g, x - 1, y + 3, '#30384a'); E.px.rect(g, x - (fish === 2 ? 1 : 3), y + 7, 4, 1, '#8fa0bc'); }
};
const drawLine = (g, p, e, sag = 0, edge) => {                          // the line, from the rod's tip to the float, two points of the screen: it hangs slack by sag, pixels; edge: a dark one round it, as a figure's own picture has
  const at = i => { const t = i / 8; return [p[0] + (e[0] - p[0]) * t, p[1] + (e[1] - p[1]) * t + sag * 4 * t * (1 - t)]; };
  for (const [c, D] of [...(edge ? [[edge, [[-1, 0], [1, 0], [0, -1], [0, 1]]]] : []), ['#f4f8ff', [[0, 0]]]]) for (const [dx, dy] of D) for (let i = 1; i <= 8; i++) { const a = at(i - 1), b = at(i); E.px.line(g, a[0] + dx, a[1] + dy, b[0] + dx, b[1] + dy, c); }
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
// an action of this page's own (E.ACTIONS, the engine's section 11c), for the bench to play beside the engine's until
// the engine has a pose of its own for it. pgKneel is the whole body's: down on a knee, a breath there, up; he stands to
// it, and a push of the stick or a jump ends it. (The drink that stood beside it, one arm's, is the engine's now, with a
// bite: section 11n, the plan's H3. The bench plays those with a moment of its own, ACT_ON)
const beatK = (A, into, out) => A.beat === into ? E.ease.inOut(A.u) : A.beat === out ? 1 - E.ease.inOut(A.u) : 1;   // (0..1: how far in its pose an action of three beats is)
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
const feed = { word: '', t: 0, now: [], last: {}, quiet: false, at: null, moved: false, box: null };   // (at, moved, box: where on the screen the word stands: wordDraw)
const say = (w, quiet = false) => { if (w !== feed.word || !(feed.t > 0)) { feed.at = null; feed.moved = false; } feed.word = w; feed.t = 1.3; feed.quiet = quiet; };   // (quiet: an idle fidget's word, small and grey; a move's is big)
const splash = (x, y, n) => { rod.rings.push({ x, y, t: 0 });           // the float into the water, or out of it: a ring and a few drops
  for (let i = 0; i < n; i++) game.particles.add({ kind: 'bit', x, y, z: 1, vx: (Math.random() - .5) * 26, vy: (Math.random() - .5) * 26, vz: 30 + Math.random() * 40, g: 300, drag: 1, max: .3 + Math.random() * .25, size: 1, color: i % 2 ? '#d8f6ff' : '#ffffff' }); };
/* ---- the senses (the plan's B10; the engine's section 11l): what a figure did in a step, rig.events, heard and seen. One loop for both places, read once a
 * step after the figure's own update (feel): a foot that comes down, by how hard it does and on what, with a little dust from a run up on bare ground and at a sprint on grass;
 * a jump; a landing and its dust; the water, in, under and up again, with a ring; a hand that takes hold. body: whose figure it is, his; null: another's, heard
 * from where he is, the fainter the further off (loud: less than 1 for one of a crowd). The words of the moves' rules tell their beats too (CUES): a wall met flat out, a bumped head, a hop off the coals, a fire
 * put out. A body that is no person's tells none of those words (the engine's section 11l), so for it the same cues hang on the body's own flags (cuesOf). The swing of a cut is
 * not here: the step into the cut hangs on the same moment (blade.update) ---- */
const FELT = { n: 0, head: 0, fire: false };   // (how many he has told of since the yard opened, all and of each kind: PG.felt; head, fire: what cuesOf last saw)
const TREAD = { water: .55, sand: .8, lane: .85, track: .85, mud: .6, ice: 1.5, paved: 1.25, cobbles: 1.25, boards: .62, belt: 1.35 }, BARE = ['sand', 'lane', 'track'];   // (a step's pitch by the floor under it, 1 on grass; and the floors that give dust at a run)
const drops = (x, y, z, n) => { for (let i = 0; i < n; i++) game.particles.add({ kind: 'bit', x, y, z: z + 1, vx: (Math.random() - .5) * 30, vy: PS.place === 'side' ? 0 : (Math.random() - .5) * 30, vz: 30 + Math.random() * 40, g: 300, drag: 1, max: .3 + Math.random() * .25, size: 1, color: i % 2 ? '#d8f6ff' : '#ffffff' }); };
const CUES = {
  'bonk back': () => { sfx('bump'); game.shake(2); if (PS.place === 'yard') say(W('say.bonk')); },                        // (a dive or a sprint met by a wall)
  'headHit cover': () => { sfx('bump'); if (PS.place === 'yard') { BEAMS.bumps++; say(W('say.head_bump')); } },            // (his head met what is over it: a jump under a beam, or standing up under one)
  'hotFoot snatch': e => { COALS.stings++; sfx('hit'); game.particles.fire(e.x, e.y, e.z + 1, 4, { speed: 30 }); },        // (a hop off the coals)
  'burning end': e => { if (mover.swimming) { game.particles.smoke(e.x, e.y, e.z + 6, 6); sfx('land'); } }                  // (put out: the engine has water end it)
};
function feel(R, body, loud = 1) {
  const at = body || (PS.place === 'side' ? hero : mover), yardly = PS.place === 'yard';
  for (const e of R.events || []) {
    const near = body ? 1 : E.clamp(1 - Math.hypot(e.x - at.x, yardly ? e.y - at.y : 0) / 150, 0, 1) * loud, k = e.k * near; if (body) { FELT.n++; FELT[e.type] = (FELT[e.type] || 0) + 1; }
    if (e.type === 'beat') { const c = body && CUES[e.name + ' ' + e.beat]; if (c) c(e); continue; }
    if (near <= 0) continue;
    if (e.type === 'step') {
      const on = yardly && e.z < 2 ? map.floorAt(e.x, e.y) : null, wet = e.what === 'wade'; sfx('step', { vol: k * (wet ? 1.8 : 1.2), pitch: wet ? TREAD.water : TREAD[on] || 1 });
      if (wet) drops(e.x, e.y, 3, 2); else if (e.what === 'ground' && k > (BARE.includes(on) ? .6 : .9)) game.particles.dust(e.x, e.y, e.z + .5, 1 + (k > .9), { speed: 16 });
    }
    else if (e.type === 'jump') sfx('jump', { vol: k * .7 });
    else if (e.type === 'land') { sfx('land', { vol: .3 + k }); game.particles.dust(e.x, e.y, e.z + .5, Math.round((2 + 7 * e.k) * near), { speed: 18 + 24 * e.k }); }
    else if (e.type === 'splash') { sfx('whoosh', { vol: .5 + k, pitch: .7 }); if (yardly && rod) splash(e.x, e.y, 3 + Math.round(6 * e.k)); else drops(e.x, e.y, e.z + 8, 5); }
    else if (e.type === 'hold' && e.what !== 'hold' && e.what !== 'contact') sfx('blip', { vol: .6 * near, pitch: .6 });   // (a lip, a rope, a rail, a rung, a block: what he lifts has its own sound, and so has what he sits on)
  }
}
/** the cues of a body that is no person's, whose figure does not tell the words of the moves' rules: by the body's own flags */
function cuesOf(m) {
  if (person(yrig)) return;
  if (m.bonked) CUES['bonk back'](m); if (m.headHit > FELT.head) CUES['headHit cover'](m); if (m.stung) CUES['hotFoot snatch'](m); if (FELT.fire && !m.burning) CUES['burning end'](m);
  FELT.head = m.headHit || 0; FELT.fire = !!m.burning;
}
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
  flag(h.pushing && !h.inCover, 'pushing', W('now.leaning'));
  flag(h.falling > .5, 'falling', W('now.flailing'));
  flag(knocked, 'hurt', W('now.knocked_back'));
  const fw = FIDGETS.includes(h.fidget) ? W('fidget.' + h.fidget) : null;   // (a fidget of the engine's with no word: none shown)
  if (fw && h.fidget !== feed.last.fidget) say(fw, true);
  feed.last.fidget = h.fidget; if (fw) feed.now.push(fw);
}
/* ---- the hero, the version and the place: the playground's choice (kept while the page is open) ---- */
const PS = { id: null, version: 'new', place: 'yard', real: null, view: null, station: null, hud: [], lip: null, flown: false, over: [], ready: 'sword', away: false, stow: 'hip', weapon: null };   // (view: the view the page had when the side course took its own, given back as it leaves; lip: the height of the lip he hangs from, kept while he pulls himself up from it; flown: he has taken the bars or the rope, and not yet landed: the yard's hold, below; station: the sign of the station he is at, for its how-to: stationAt; hud: the boxes the HUD's words took last frame, in its frame, [x0, y0, x1, y1]: no plate under them)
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
 * from the menu's START AS rows and none is played for. Two more rows there say what his body is, at once and at every start: its weight and its
 * size (bodyAs). START.last: the last station he was at that has a reset point; go: his arrival, while it
 * lasts ({ a: the way, t: how long }); pot: the tool's own pot (the yard's three stay at their station) ---- */
const START = { breath: 0, hearts: 0, hands: 0, pace: 0, weight: 0, size: 0, last: null, go: null, pot: null };
const START_N = { breath: 3, hearts: 3, hands: 2, pace: 4, weight: 4, size: 4 }, START_BREATH = [1, .5, 0], START_PACE = [0, .45, 1, 1], START_MASS = [1, .5, 2, 4], START_SIZE = [1, .5, 1.5, 2];
/** what his body is (the plan's B11; the engine's section 11m): the weight and the size chosen, told to the yard's body. One never chosen is never
 *  told, so the body is as it was. k: the one of the two just chosen, which the body he has takes at once */
function bodyAs(m, k) { if (START.weight || k === 'weight') m.mass = START_MASS[START.weight]; if (START.size || k === 'size') m.size = START_SIZE[START.size]; }
/** a START AS row's words: what it sets and to what */
const startRow = k => W('starts.' + k + '.' + START[k]);
/** the next choice of one of the six (k: 'breath', 'hearts', 'hands', 'pace', 'weight' or 'size'), or the choice i. The last two are his at once */
function startAs(k, i) { if (!(k in START_N)) return; START[k] = i === undefined ? (START[k] + 1) % START_N[k] : E.clamp(i | 0, 0, START_N[k] - 1); if (mover && (k === 'weight' || k === 'size')) bodyAs(mover, k); sfx('select'); }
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
 * cliff under his hands, the sentry's back), and says what it needs where it does not. The work of his hands (a button, a wheel,
 * a door: the engine's section 24) wants a thing under them: one is conjured before him for as long as he is at it (ACT_PROP).
 * While one plays, a line under the
 * place's label names it, its beat and how far through the whole it is; with time stopped that is a move read a step
 * at a time. A moment is one of an action with a pose, held on the figure through the state's own words (act, actBeat,
 * actU: the start, the middle and the end of each beat in turn, then none) while he walks and the view turns under
 * it. The yard's new version alone; a button of the touch bar plays, and three rows of the menu do all three, which is
 * where a pad finds them ---- */
const ACTS = { i: 0, hold: null, no: null, at: -9, show: null };   // (i: the one chosen; hold: the moment held; no: the line of the last refusal, until one plays; at: when it was last chosen, by the page's clock; show: one played by the words a button or the stick would give it, actShow)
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
const ACT_NEEDS = { climbUp: 'ledge', hopDown: 'edge', vault: 'wall', climbJump: 'cliff', takedown: 'sentry', opShoulder: 'arms' };   // (the moves whose place has a line of its own, tool.act_needs.<what>; any other wants the ground under him)
// what his hands work on, for the engine's hand work (section 24: its poses are the thing's own points): [the fixture (E.FIXTURES); how far along it the point is that
// stands before him (a door's latch, a crank's handle); how he works it, where that is not hero.operate; what it is placed with; how far clear of it his body stands (.5; a plate is stamped on
// from its edge)]
const ACT_PROP = { opPress: ['button'], opFlip: ['switch'], opPull: ['drawers'], opTurn: ['valve'], opCrank: ['crank', 8], opKey: ['lock', 0, F => mover.operate(F, { key: true })], opRattle: ['lock'], opStamp: ['plate', 0, null, null, -3.5],
  opPush: ['door', 11], opDraw: ['door', 11, null, { opens: 1 }], opSlide: ['slider', 11], opLift: ['hatch'], opPart: ['curtains'], opRoll: ['blind'], rap: ['door', 8, F => mover.rap(F)], reach: ['drawers', 0, F => mover.reach(F.set(1).inside())] };
let prop = null;   // (the thing conjured: { F: the engine's fixture, A: the action on it, t: how long he has been done with it }, or null)
/** a thing for the action name put before him, as big as he is and its front to him, as near as his body leaves room for, and worked. -> the E.Action, or null: no level, free ground
 *  there for it */
function propPlay(name) {
  propOff(); const [id, along = 0, work, own, clear = .5] = ACT_PROP[name], u = mover.size || 1, f = mover.facing, c = Math.cos(f), n = Math.sin(f), o = { facing: f + Math.PI, scale: u };   // (its own length runs to his right)
  for (let d = 6; d < 20; d++) {
    const x = mover.x + (c * d + n * along) * u, y = mover.y + (n * d - c * along) * u, b = E.shapeBox(id, x, y, mover.z, o), dx = mover.x - b.x, dy = mover.y - b.y;
    if (Math.abs(dx * b.c + dy * b.s) < b.hx + mover.r && Math.abs(dy * b.c - dx * b.s) < b.hy + mover.r + clear * u) continue;   // (he stands in it: a little further off)
    if (!map.solidFits({ shape: id, px: x, py: y, z: mover.z, o })) return null;
    const F = map.fixture(id, x, y, mover.z, Object.assign({}, own, o)), did = F.within(mover) && (work ? work(F) : mover.operate(F)), A = did && (mover.action && mover.action.name === name ? mover.action : mover.does(name)); prop = { F, A, t: 0 }; map.version++;
    if (!A) { propOff(); return null; } puff(F); return A;
  }
  return null;
}
const puff = F => game.particles.dust(F.solid.x, F.solid.y, F.solid.z + 2, 8, { speed: 26 });
/** a step of the thing, before his body's: his hand is on what moves. He is done with it: a moment more, and it is gone */
function propStep(dt) { if (!prop) return; prop.F.update(dt, [mover]); if (prop.A.done && (prop.t += dt) > .6) { puff(prop.F); propOff(); } }
/** and gone at once (another action, a reset point, another hero or version, the yard left) */
function propOff() { if (!prop) return; const i = map.solids.indexOf(prop.F.solid); if (i >= 0) map.solids.splice(i, 1); map.version++; if (!prop.A || prop.A.done) { /* (his hand is off it) */ } else prop.A.cancel(); if (mover && mover.riding === prop.F.solid) mover.riding = null; prop = null; }
// three more are a button's or the stick's to show, so the bench gives them what those would: an aim is the real one, the bow or the ball in his hand, drawn for as long as a full draw
// takes and let go (aimRun), and what he had ready is his again after it; the turn in the air is the stick pushed to one side and then the other. ACT_WORDS: the figure's words for a moment of one
// held (u: 0..1 through it), and for the turn while it plays
const ACT_AIMS = { aimBow: 'bow', aimThrow: 'ball' }, ACT_WORDS = { aimBow: u => ({ aimBow: .3 + .7 * u }), aimThrow: u => ({ aimThrow: .3 + .7 * u }), steer: u => ({ steer: 1.2 * Math.sin(u * Math.PI * 2) }) }, AIM_SHOW = 1.3, STEER_SHOW = 1.6;
/** one of those three set going. -> { name }, or null: no person's hands, or he is off his feet */
function actShow(name) {
  if (!person(yrig) || !mover.onGround) return null; const G = ACTS.show = { name, t: 0, was: [PS.ready, PS.away] }; gestQuit(); gest = null; if (blade.busy) blade.cancel();
  if (ACT_AIMS[name]) { PS.ready = ACT_AIMS[name]; PS.away = false; bladeStep(true); } return G;
}
/** over: what he had ready is his again */
function showOff() { const G = ACTS.show; if (!G) return; ACTS.show = null; if (ACT_AIMS[G.name]) { [PS.ready, PS.away] = G.was; if (mover && yrig) bladeStep(true); } }
/** a step of it, and what his body is told while it is an aim (null otherwise): the button held for a full draw and let go, his feet still. The stick, a button, a hit, a hold: it is over */
function aimRun(dt, I) {
  const G = ACTS.show; if (!G) return null; const mv = I.move(), aims = !!ACT_AIMS[G.name]; G.t += dt;
  if (Math.hypot(mv[0], mv[1]) > .3 || PRESSES.yard.some(a => I.pressed(a)) || I.pressed('interact') || mover.stun > 0 || mover.downed || !mover.onGround || mover.action || (aims ? G.t > AIM_SHOW && !mover.aiming : G.t > STEER_SHOW)) { showOff(); return null; }
  return aims ? { move: [0, 0], aim: G.t < AIM_SHOW } : null;
}
/** play the chosen action on him now. -> the E.Action, or null with a notice of why not: he is busy with a thing or a
 *  move, what he is doing does not give way, or the place has not what a move of the body needs */
function actPlay() {
  if (PS.place !== 'yard' || PS.version !== 'new') { ACTS.no = 'tool.act_note'; notify(W('tool.act_note'), '#bfe2ff', 2.5); return null; }
  if (reactOf(actName())) return reactPlay(actName());
  const name = actName(), e = E.ACTIONS[name], no = id => { ACTS.no = id; notify(W(id, { name }), '#bfe2ff', 2.5); return null; };
  if (find || mover.holding || (mover.action && !mover.action.done)) return no('tool.act_busy');
  ACTS.hold = ACTS.no = null; let A = null; showOff();
  { const on = !e.at && (e.stay || e.loop) && mover.does(name); if (on) { on.cancel(); sfx('select'); return on; } }   // (one that stays or goes round, played again: put away)
  const needs = what => { const id = 'tool.act_needs.' + what; ACTS.no = id; notify(W(id, { name }), '#bfe2ff', 2.5); return null; };
  if (ACT_PROP[name]) { if (!mover.onGround) return no('tool.act_needs'); A = propPlay(name); if (!A) return needs('room'); sfx('select'); return A; }   // (the work of his hands: on a thing of the engine's, conjured before him)
  if (name === 'opShoulder') return needs('arms');   // (a door shouldered open wants both arms full and the door: no pose of its own. The cottage has them)
  if (ACT_WORDS[name]) { const G = actShow(name); if (!G) return no('tool.act_busy'); sfx('select'); return G; }
  if ((name === 'sheathe' || name === 'unsheathe') && person(yrig)) { const away = name === 'sheathe'; PS.ready = 'sword'; PS.away = !away; bladeStep(true); setReady(away ? 'away' : 'sword'); return mover.does(name) || no('tool.act_busy'); }   // (where his blade is his slots say: put where the move begins, at once, and then moved by them)
  if (!e.at) A = mover.play(name, ACT_ON[name]);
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
/** the moment of a drink or a bite on the bench (the engine's drink and eat, section 11n: its swig, its bite), told to
 *  the play's own on as that beat begins: in the yard, with a heart gone, it mends one */
const ACT_ON = { drink: { on: { swig: A => pgSip(A.body) } }, eat: { on: { bite: A => pgSip(A.body) } } };
function pgSip(body) { if (body === mover && PS.place === 'yard' && hp.n > 0 && hp.n < 3) { hp.n++; hp.t = .8; say(W('say.mended')); sfx('pickup'); } }
/** the bench's words of the figure's state while a moment is held (the yard's rigState takes them), else null */
const actState = () => ACTS.show && ACTS.show.name === 'steer' ? ACT_WORDS.steer(ACTS.show.t / STEER_SHOW) : ACTS.hold && E.ACTIONS[ACTS.hold.name] ? Object.assign({ act: ACTS.hold.name, actBeat: ACTS.hold.beat, actU: ACTS.hold.u, actSide: E.ACTIONS[ACTS.hold.name].side }, ACT_WORDS[ACTS.hold.name] && ACT_WORDS[ACTS.hold.name](ACTS.hold.name === 'steer' ? ACTS.hold.u / 4 : ACTS.hold.u)) : null;
/** one of the three a button or the stick shows, as the bench says it: { name, beat, u }, or null */
const showNow = () => { const G = ACTS.show; return G ? { name: G.name, beat: E.ACTIONS[G.name].beats[0][0], u: Math.min(1, G.t / (ACT_AIMS[G.name] ? AIM_SHOW : STEER_SHOW)) } : null; };
/** every action on him now: his body's move if it is in one, then all he is doing beside it, in the table's order (several
 *  at once, where their masks share no joint: the plan's B3, mover.does) */
const actsOn = () => !mover ? [] : [mover.action && !mover.action.done ? mover.action : null, ...actNames().map(n => mover.does(n))].filter(Boolean);
/** the bench's line under the place's label: each action that plays on him (its beat, and how far through the whole it
 *  is), or the moment held, or for a moment the one just chosen; null with none of these */
function actLine() {
  if (PS.place !== 'yard' || PS.version !== 'new' || !mover) return null;
  const on = actsOn().filter(A => E.ACTIONS[A.name] === A.spec);
  if (on.length) return on.map(A => W('tool.act_on', { name: A.name, beat: A.beat, percent: Math.round((A.o.reverse ? 1 - A.u : A.u) * 100) })).join(' + ');
  const G = showNow(); if (G) return W('tool.act_on', { name: G.name, beat: G.beat, percent: Math.round(G.u * 100) });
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
/* ---- what his hands have ready (docs/HANDOFF-MOVES.md, F1 and F2; docs/HANDOFF-HANDS.md, G2). One thing at a time: PS.ready, one of THINGS by its id, and
 * PS.away, true while it is put away (the blade at his hip, no bow in his hand: the attack button draws it again and uses
 * it on the same press). A person's alone: the other bodies have one blow, and it is the attack button's. The quick slots
 * change it (slot1 to slot4 of the new version's keys: the d-pad's up, right, down and left, the number keys 1 to 4), and
 * the touch bar's button takes the next. Readying a thing never uses it, and nothing here is a move.
 *   THINGS.<id> = { ... }, one block for each thing, beside its station. Where it comes from, one of two:
 *     slot        the quick slot that readies it, 1 to 4 (it is on the wheel of his things too). The fourth is his fists'
 *     rack, peg   the rack it lies on and which of its pegs (RACKS): his until he readies another, or puts it away, and then it hangs there again
 *   What the attack button does with it, one of three:
 *     cuts        true: the yard's three cuts, and the spin wound up, as with the sword: with his own sword, unless weapon says what his hand has instead (a shield is his sword and a word of state)
 *     aim, fly    aim: the engine's aim (section 19a) with that pose ('bow', 'throw'): the button draws, held, and lets go; fly(pw, m) as it is let go: what flies (pw 0 to 1: how far it was drawn)
 *     press(m)    on the press, at once (where free(m) says he may, which left out is: standing, his hands his own): a tap is a press and no more, and nothing waits to see which it will be; hold(m, s, dt) each step the button is held on, s seconds of it so far;
 *                 let(m, s) as it is let go, and as anything takes it from his hands. m is his body (E.Mover): m.play('sweep'), m.does('sweep').cancel(). A tap is let go on the next step: work that would not be
 *                 seen in so short a time goes on in step(m, dt) and ends there, or in quit (the rake: one stroke, there and back). seat: true: he has it on a bench too (atEase), to hold and to press
 *   How it is seen, any of three:
 *     weapon      an E.Humanoid.weapons id (the engine's, or the page's own): his figure holds that, his sword at his hip beside it. stow: 'back': put away by itself, it is across his back. both: true, it wants both his hands (a bow, a gun):
 *                 his blade is put away first (mover.sheathed), and it goes to his back wherever a hand of his is wanted (the engine's section 30)
 *     off         an E.Humanoid.offs id ('shield', 'blade', 'torch'): that is on his left arm and his own sword in his right. onRack: how it stands at its peg, so that it goes from there onto his arm and back with no leap (grip: where his
 *                 hand has it): { up: the way it points, out: how far before his hand a shield's middle is, big: how much bigger its shape is than what he carries }
 *     state       words of his figure's state while it is his, over his body's own: an object, or m => one or null (handsOwn(): whether his hands are his own at the moment)
 *     hand(w, k)  the page draws it in his hands: w is what a weapon's own draw is given (w.rig.J his joints: w.J has the sword's hand at his hip while the sword is there; w.Sp([x, y, z]) a point of theirs
 *                 on the picture, its third number the depth, w.push(depth, fn), w.g, w.u the pixels to a unit); k 0 to 1, how far it is in his hands at all. It only draws: what the game goes by is read in the steps, off yrig.J. side: the hand that has it (1 the right, where it is left out; -1 the left; 0 both): while that hand is at
 *                 other work the thing is out of it. does: the actions that are its own work, by name (['sweep']), under which it stays. gone(m): true while it is not there to be seen (the ball he has just thrown)
 *   On its rack: shape (an E.SHAPES id, its foot at the peg; turn: radians round from the way the rack faces) or hung(r, x, y, z, tall), which draws it there; grip: how high over the rack's foot his hand
 *     goes to it (6 over the peg); hilt, for one with a weapon: how far up its shape he has it as he carries it (0), so that it goes from its peg into his hand and back with no leap; heap: true, there are more
 *     where it came from (the balls)
 *   shots       how many are in it (a crossbow, a gun): with none left the attack button loads it instead, by the engine's action load ('span', 'reload'), and so does he by himself as soon as he may (loadStep)
 *   chain       its own cuts in place of the yard's three, four of them, the last the wound-up spin's (chainOn). bash: the blow the attack button is from behind the guard (E.MOVES: the ring's shieldman, FROM BEHIND HIS GUARD), saddle: the one it is out of the saddle on his left, where that arm has something to strike with (the torch); else that is his sword's. held: his guard with it (E.Humanoid.pose)
 *   steel: true, there is steel in his right hand while it is his (the row's magnet has him by that)
 *   draw(r, at): what the page draws of it in the world, wherever in the yard he is (the can's water): at(p): a point of his body, or of what he holds, on the screen as his figure is drawn there; what leaves his hand as
 *     particles begins where it is seen, seenAt(p)
 *   howto, using(m): how many lines say how it is worked (playground.howto.thing.<id>.1 and on), and when they are shown in place of the station's
 *   worn: true, it is on his back or about his neck, and not in his hands: they stay his own, and hand(w, k) draws it whatever they do, but for while it is gone(m)
 *   guard: true, the block button is a guard with it, as with the sword. take(m), quit(m): it is his; it is his no more (take before anything else it is told, its first press too; both again as his body is another: a
 *     reset point, the other version). step(m, dt, I): each step while it is his
 *   art: its picture, nine pixels square (E.sprite), on the slots and the wheel
 *   Its words: playground.thing.<id>, its name, which the attack button shows by touch and the band by the keys: 8 letters at the most; playground.prompt.<id>, 'Take the club';
 *     playground.say.ready.<id>, what rises as it becomes his ---- */
const THINGS = {
  sword: { slot: 1, cuts: true, guard: true, steel: true },
  bow: { slot: 2, aim: 'bow', fly: pw => arrowLoose(pw), weapon: 'bow', both: true, rack: 'bow', side: 0, grip: 12, hilt: 12, hung: (r, x, y, z) => bowHung(r, x, y, z) },
  away: { slot: 3 }
};
/** what each quick slot readies, by its number less one (null: an empty slot) */
const slotThings = () => [1, 2, 3, 4].map(n => Object.keys(THINGS).find(id => THINGS[id].slot === n) || null);
// the gestures' wheel, three pages of it: what he says, what he feels (FEELINGS), and what he does for himself, at ease (EASES: the dances, a seat on the bare ground, a knee). The page's button turns it: readyStep. A held pose of the
// engine's each, and how long he holds it; 0: until he moves. -1: one of the engine's actions by that name (E.GESTURES, its sections 11f and 29: the plan's H1 and A5; or any of E.ACTIONS), played on his body, so he walks on under it where the
// action lets him; one that goes on is let go of when it is picked again. A third item: its picture, where THING_ART has none (without one the wheel shows the first letters of its name). Its word is the line playground.gesture.<id>
// A hero who is no person has the wheel too, with what his body has to show (canMake; 24b-feelings.js). At the fair the people answer whatever he makes (THE PEOPLE)
const GESTURES = [['wave', 1.7], ['nod', -1], ['beckon', -1], ['bow', -1], ['point', -1], ['shrug', -1], ['no', -1], ['handsUp', -1], ['salute', -1], ['help', -1], ['toast', -1], ['talk', -1]];
const FEELINGS = [['joy', -1], ['pump', -1], ['laugh', -1], ['applaud', -1], ['anger', -1], ['grief', -1], ['despair', -1], ['cower', -1], ['pray', -1], ['wait', -1]];
const EASES = [['sitDown', -1], ['groove', -1], ['jig', -1], ['whirl', -1], ['hopak', -1], ['kneeSlide', -1], ['kneel', 0], ['hips', 0]], PAGES = [GESTURES, FEELINGS, EASES], ALL_MADE = PAGES.flat();
/** can this body make it: a person all of them; any other what it has a pose or a row for */
const canMake = id => person(yrig) || id === 'kneel' || FEL_can(id, yrig);
// their pictures, nine pixels square: on the slots at the top of the screen and on the wheels
const THING_ART = (() => { const S = (rows, c) => E.sprite(rows, c), wood = { b: '#a8743a', s: '#efe6c8' }, man = { o: '#e8b890', c: '#e8e0f8', s: '#ffd36a', b: '#7ac0f0', m: '#b07a40' };   // (s: a spark, a sound; b: a tear; m: a mug)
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
    nod: S(['...ooo...', '...ooo...', '....o....', '...ccc...', '..c.c.c..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    beckon: S(['....o....', '....o....', '...ccc...', '..c.c.ccc', '..c.c...c', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    bowing: S(['.........', '.oo......', '.oocc....', '...ccc...', '...c.c...', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),   // (the bow, the greeting: the weapon's picture is bow)
    handsUp: S(['c...o...c', 'c...o...c', 'ccccccccc', '....c....', '....c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    salute: S(['....ooc..', '....o.cc.', '..ccccc..', '.c..c....', '.c..c....', '.c..c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    help: S(['s.c...c.s', '...c.c...', '...coc...', '..c.o.c..', '..ccccc..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    toast: S(['......mms', '....o.mm.', '....o.c..', '..cccc...', '.c..c....', '.c..c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    talk: S(['.....sss.', '..o.sssss', '..o..sss.', '.ccccs...', 'c.c..c...', '..c......', '.c.c.....', '.c.c.....', 'cc.cc....'], man),
    joy: S(['c...o...c', '.c..o..c.', '..ccccc..', '....c....', '....c....', '..cc.cc..', '.........', '.........', '..sssss..'], man),
    pump: S(['......cc.', '....o.cc.', '....o.c..', '..cccc...', '.c..c....', '.cc.c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    laugh: S(['s...o...s', '.s..o..s.', '..ccccc..', '.c.ccc.c.', '..cc.cc..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    applaud: S(['.s..c..s.', '...c.c...', '..c.o.c..', '..c.o.c..', '...ccc...', '....c....', '...c.c...', '...c.c...', '..cc.cc..'], man),
    anger: S(['s...o...s', '.s..o..s.', '..ccccc..', '.c..c..c.', 'c...c...c', '....c....', '...c.c...', '..c...c..', '.cc...cc.'], man),
    grief: S(['.........', '...oo....', '...oocc..', '..ccc.b..', '..c.c....', '....c.b..', '...c.c...', '...c.c...', '..cc.cc..'], man),
    despair: S(['.........', '...coc...', '..c.o.c..', '..c.o.c..', '...ccc...', '....c....', '....c....', '...cccc..', '..cc..cc.'], man),
    cower: S(['.........', '.........', '.........', '...ccc...', '..c.o.c..', '..coooc..', '..ccccc..', '..cc.cc..', '.ccc.ccc.'], man),
    pray: S(['.........', '....o....', '....oo...', '...cccc..', '..c.cc...', '..ccc....', '....c....', '...cccc..', '..cc..cc.'], man),
    wait: S(['....o....', '....o....', '..ccccc..', '.c.ccc.c.', '..ccccc..', '....c....', '...c.c...', '...c..c.s', '..cc..ccs'], man),
    sitDown: S(['.........', '.........', '....o....', '....o....', '..ccccc..', '.c..c..c.', '.c..c..c.', '..ccccc..', '.ccc.ccc.'], man),
    groove: S(['..o....c.', '..o...c..', '...ccc...', '..ccc....', '.c..cc...', '.c..cc...', '...c..c..', '...c..c..', '..cc..cc.'], man),
    jig: S(['...o...c.', '...o..c..', '.ccccc...', 'c..c.....', '.c.c.....', '...ccc...', '..c...c..', '..c..c...', '.cc......'], man),
    whirl: S(['...c.c...', '...coc...', '.s..o..s.', 's...c...s', 's...c...s', '.s..c..s.', '..ss.ss..', '...c.c...', '..cc.....'], man),
    hopak: S(['.........', '...o.....', '...o.....', '.ccccc...', '..ccc....', '...c.....', '..cccccc.', '..c....cc', '.cc......'], man),
    kneeSlide: S(['.........', 'c...o...c', '.c..o..c.', '..ccccc..', '....c....', '....c....', '...cc....', 's..ccccc.', '.ss......'], man) }; })();
/** a thing's picture */
const artOf = id => THINGS[id].art || THING_ART[id] || null;
/** a thing's name, as the attack button and the band show it */
const thingName = id => W('thing.' + id);
/** what the attack button would use now: the thing a person has ready, the sword for any other body */
const thing = () => person(yrig) ? PS.ready : 'sword';
/** what the slots show as his: one of THINGS ('away': his hands free), or null: a body with no slots */
const readied = () => !person(yrig) ? null : PS.away ? 'away' : PS.ready;
/** ready one of THINGS, or put away what he has ('away'): the slots', the things' wheel's, the touch bar's and the racks'. Its word
 *  rises (word: another line in its place); nothing is used. now: his blade is where it belongs at once, whatever his hand is at (at a rack his hand has just been at the peg) */
function setReady(what, now, word) {
  if (!person(yrig)) return; ACTS.show = null;                          // (chosen while the bench shows an aim: that is over, and this is what he has, not what he had before it)
  if (what === 'away' && readied() === 'away') { PS.stow = PS.stow === 'back' ? 'hip' : 'back'; say(W('say.stow.' + PS.stow)); sfx('select'); return; }   // (put away again: where it is kept, his hip or his back)
  if (what === readied()) return;
  if (what === 'away') { PS.away = true; if (!THINGS[PS.ready].slot) PS.ready = 'sword'; } else { PS.ready = what; PS.away = false; }   // (a rack's thing put away hangs on its rack again: the next press draws the sword)
  coil.on = coil.armed = false; if (blade.busy && !THINGS[what].cuts) blade.cancel();   // (a cut half made is not finished with a bow)
  if (now) bladeStep(true); else if (bladeAway() !== !!mover.sheathed) (bladeAway() ? mover.sheathe() : mover.unsheathe());   // (by his own hand, where his body can: bladeStep has the rest)
  say(W(word || 'say.ready.' + what)); sfx('select');
}
/** his blade is away: put away, or what he has ready is neither the sword, nor beside it, nor held in its place by one hand (the bow, a gun, the range's ball) */
const bladeAway = () => person(yrig) && (PS.away || !(THINGS[PS.ready].cuts || THINGS[PS.ready].off || (THINGS[PS.ready].weapon && !THINGS[PS.ready].both)));
/** a thing that wants both his hands is in them, or on his back beside a blade that is away */
const inBoth = () => { const D = person(yrig) ? THINGS[PS.ready] : null; return D && D.both && yrig.o.weapon === yardWeapon(D.weapon) ? D : null; };
/** what his figure holds in this step: his own sword, or the thing's weapon (THINGS). One for both hands is not his before the blade is at his hip, and stays on his back till that is out again */
function figureHolds() {
  const D = person(yrig) ? THINGS[PS.ready] : null, now = yrig.o.weapon; if (D && D.both) return mover.sheathed ? yardWeapon(D.weapon) : PS.weapon; if (D && D.weapon && !PS.away) return yardWeapon(D.weapon);
  return mover.sheathed && mover.does('unsheathe') && Object.values(THINGS).some(T => T.both && now === 'yard:' + T.weapon) ? now : PS.weapon;
}
/** where his blade is, each step (the plan's F11; the engine's section 19k: hero.sheathe and hero.unsheathe, actions of his right arm that
 *  his legs go on under). setReady plays them; this keeps the body's word (mover.sheathed, which his figure is drawn by) to what the yard
 *  holds wherever no action could say it: a body just made, a right hand that is full, a draw cut short. now: at once, whatever his hand is
 *  at, for what needs that hand on the same press: a cut, a block, a gesture. PS.stow, 'hip' or 'back', is where it is kept: the figure's own
 *  option, written here as it changes */
function bladeStep(now) {
  if (!mover || !yrig || !yrig.o) return;
  const D = person(yrig) && !PS.away ? THINGS[PS.ready] : null, where = person(yrig) && (PS.stow === 'back' || (D && D.stow === 'back')) ? 'back' : undefined; if (yrig.o.stow !== where) yrig.o.stow = where;
  const want = bladeAway(), A = mover.does('sheathe'), B = mover.does('unsheathe'), wrong = want ? B : A, right = want ? A : B;
  if (wrong) wrong.cancel();                                            // (the other of the two is playing: it gives way)
  if (now && right) right.cancel();
  if (want !== !!mover.sheathed && (now || !right)) mover.sheathed = want;
  if (PS.weapon) { const id = figureHolds(); if (yrig.o.weapon !== id) yrig.o.weapon = id; }
}
// the two wheels (the engine's E.Wheel, made as the yard opens: their words are lines): the things' on the first slot's
// button held, the gestures' on the third's (the gestures' alone for a hero who is no person). Made anew as another hero comes. gest: the held pose he is in ({ id, t, dur }), or null
let wheels = null, gest = null, stowTap = false;
const gestWord = id => W('gesture.' + id.replace(/[A-Z]/g, c => '_' + c.toLowerCase()));   // (a gesture's name on the wheel and over him: a line's id has no capitals: hands_up)
function makeWheels() {
  const art = S => S && ((g, x, y) => px.sprite(g, S, x - 4, y - 4)), keys = ['slot1', 'slot2', 'slot3', 'slot4'], look = { pick: GOLD, bg: '#1c1830', border: '#8a7aa8', sound: false }, own = person(yrig) ? slotThings().filter(Boolean) : [];
  const page = L => L.filter(q => canMake(q[0])).map(([id, , S]) => ({ id, label: gestWord(id), icon: art(S || THING_ART[id === 'bow' ? 'bowing' : id]) })), pages = [...PAGES, GREETS].map(page);   // (the greeting's bow: its own picture; the weapon's is bow)
  return { things: new E.Wheel(game, own.map(id => ({ id, label: thingName(id), icon: art(artOf(id)) })), Object.assign({ hold: 'slot1', keys, title: W('wheel.things'), current: () => own.indexOf(readied()) }, look)),
    gestures: Object.assign(new E.Wheel(game, pages[0], Object.assign({ hold: 'slot3', keys, title: W('wheel.gestures') }, look)), { pages, page: 0 }) };
}
/** the gestures' wheel turned to a page: 0 what he says (GESTURES), 1 what he feels (FEELINGS), 2 what he does at ease (EASES), 3 what two do together (GREETS), which is there, and first, while somebody he can greet is by him; the entries are the page's, and none is lit */
function wheelPage(n) { const w = wheels.gestures; if (w.page === n) return; w.page = n; w.items = w.pages[n]; w.i = -1; w.title = W(['wheel.gestures', 'wheel.feelings', 'wheel.ease', 'wheel.greets'][n]); }
const hideWheels = () => { if (wheels) { wheels.things.hide(); wheels.gestures.hide(); } };
/** a gesture from the wheel: a held pose where he stands, for its time or until he moves (nothing while his hands or his
 *  feet are busy) */
function startGesture(id) {
  if (!mover.onGround || find || hardT > 0 || blade.busy || guard || bow.st || mover.holding || !bladeFree()) return; if (GREETS.some(q => q[0] === id)) { greet(id); return; }
  bladeStep(true);   // (a hand still putting the blade away, or drawing it, is wanted now: the blade is where it was going)
  if (E.GESTURES[id] || playedOnes().includes(id)) {   // (one of the engine's: an action of his body's. One that stays or goes on, picked again, is let go: it gets up off the ground, or plays its last beats, by itself)
    const on = mover.does(id), Q = E.ACTIONS[id]; if (on && Q.stay) { on.cancel(); sfx('select'); return; } if (on && Q.loop === true) { on.finish(); sfx('select'); return; }
    playQuit(); if (!mover.play(id)) return;
    gest = null; upF = mover.facing; say(gestWord(id)); sfx('select'); return;
  }
  playQuit(); gestQuit(); gest = { id, t: 0, dur: (ALL_MADE.find(q => q[0] === id) || [0, 1.5])[1] }; say(gestWord(id)); sfx('select');
}
/** the engine's gesture he is making (its name), or null; gestQuit lets go of it (but: this one he may stay in: his seat on the grass, as he begins to play) */
const gestOn = () => (mover && gestNames().find(n => mover.does(n))) || null;
function gestQuit(but) { for (const n of gestNames()) { const A = n !== but && mover && mover.does(n); if (A) A.cancel(); } }
let gestAll = null;
const gestNames = () => gestAll || (gestAll = [...new Set([...Object.keys(E.GESTURES).filter(n => E.ACTIONS[n] && E.ACTIONS[n].rank === 'gesture'), ...playedOnes()])]);   // (a table of another rank is no gesture of the wheel's: the hand to hand's four are work, and his hands being full does not end them)
const playedOnes = () => ALL_MADE.filter(q => q[1] === -1).map(q => q[0]);   // (the wheel's own that are actions)
/** the music he makes gives way (PLAYED: the fair's instruments): a gesture is of a lower rank, and the wheel's word is what he wants now */
const playQuit = () => { for (const n of PLAYED) { const A = mover && mover.does(n); if (A) A.cancel(); } };
let upF = 0;   // (the way he faced as his hands went up: he keeps his face that way and backs off under them)
/** what his point is at: the place of the sign of the station he is at, at his own shoulder's height (a level arm reads in every
 *  view; up at a sign over his head it reads as a hand put up), or null: straight ahead */
function pointAt() { const s = PS.place === 'yard' && PS.station && YARD_SIGNS.find(q => q[3] === PS.station); return s ? [s[0], s[1], mover.z + (yrig.J && yrig.J.head ? yrig.J.head[2] * (yrig.o.size || 1) : 24)] : null; }
/** the quick slots and the two wheels, each step of the new version: a slot's press readies its thing on the
 *  press (the tap: rule 1 of feel; a person's); its button held on opens a wheel, which takes the slots' presses for its own entries
 *  until it is let go, while he moves on by the stick. One wheel at a time */
function readyStep(I) {
  if (!wheels) return;
  const A = wheels.things, B = wheels.gestures, own = person(yrig), last = PAGES.length - 1, next = () => (B.page > last ? 0 : B.page < last ? B.page + 1 : greetable() ? last + 1 : 0); let got = null, made = null;
  if (B.open) { if (I.pressed('pgPage')) { wheelPage(next()); sfx('select'); } I.suppressCode('Pad4'); }   // (the gestures' wheel open, this button turns its page; on a pad it is the guard's too, which waits meanwhile)
  if (B.open) made = B.update(); else { got = A.update(); if (!A.open) made = B.update(); }
  if (!B.open) wheelPage(greetable() ? last + 1 : 0);                  // (it opens at its first page, or, with somebody by him, at the one for two)
  if (got) setReady(got.id);
  if (made) startGesture(made.id);
  if (own) slotThings().forEach((t, i) => { if (!I.pressed('slot' + (i + 1))) return; if (t === 'away' && (readied() === 'away' || !THINGS[readied()].slot)) stowTap = true; else if (t) setReady(t); else { say(W('say.slot_empty'), true); sfx('bump'); } });
  if (stowTap) { if (A.open || B.open) stowTap = false; else if (!I.down('slot3')) { stowTap = false; setReady('away'); } }   // (the third slot tapped while the blade is away moves it, hip or back, and one tapped with a thing off a rack in his hands puts that away, as the tap ends: held on, it is the gestures' wheel, and all of it stays as it is. The sword and the bow go on the press: the next blow has them back)
  if (I.pressed('pgReady')) {                                          // the touch button: the wheel of his things, at a second tap the wheel of his gestures (at the first for who has none), then its other pages, and then neither
    if (A.open || (!own && !B.open)) { A.hide(); wheelBeside(B); B.show(); } else if (B.open && B.page !== last) { wheelPage(next()); wheelBeside(B); } else if (B.open) B.hide(); else { wheelBeside(A); A.show(); }
    sfx('select');
  } else if (!A.open && !B.open && !byTouch()) A.x = A.y = B.x = B.y = 'center';   // (held open by a key or a pad's button, a wheel stands in the screen's middle)
}
/** the room the open wheel takes on the screen, with the line under it: { w: the wheel, x, y: its middle, r, box }, or null */
function wheelRoom() {
  const w = !wheels ? null : wheels.things.open ? wheels.things : wheels.gestures.open ? wheels.gestures : null; if (!w) return null;
  const e = w.items.map((it, i) => w.entryAt(i)), x = e.reduce((n, p) => n + p[0], 0) / e.length, y = e.reduce((n, p) => n + p[1], 0) / e.length, r = Math.hypot(e[0][0] - x, e[0][1] - y) + 13;
  return { w, x, y, r, box: [x - r, y - r, x + r, y + r + (w === wheels.gestures ? 16 : 0)] };
}
/** under the gestures' wheel, held open by a key or a pad's button: which button turns its page, and what is there (by touch the bar's button says it) */
function wheelTurnDraw(r) {
  const R = wheelRoom(); if (!R || R.w !== wheels.gestures || byTouch()) return;
  const y = R.y + R.r + 5, F = UI.frame, on = feed.t > 0 && feed.box && feed.box[1] + F.t < y + 10 && feed.box[3] + F.t > y - 2;   // (over the wheel where a risen word stands under it)
  r.overlay(g => E.font.text(g, keysIn(TX('playground.wheel.turn.' + R.w.page)), Math.round(R.x), Math.round(on ? R.y - R.r - 12 : y), '#e8e0f8', { align: 'center' }));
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
  const open = !!wheels && (wheels.things.open || wheels.gestures.open), drawn = bow.st === 'draw' || manning();   // (and at the gun on its post)
  aimT = drawn ? aimT === null ? I.clock : aimT : null;
  aimA = !open && drawn && person(yrig) ? game.aimAngle(mover, { since: aimT }) : null;
  const turn = I.down('pgTurnL') ? 'L' : I.down('pgTurnR') ? 'R' : '';
  if (open || drawn) stickFree = false;
  else if (!turn) stickFree = true;
  else if (stickFree && I.repeat('pgTurn' + turn, .45, .3)) I.tap(turn === 'L' ? 'camLeft' : 'camRight');   // (at once, then after a moment, then on)
}
/** the hero for the playground: the character's own, from his save (a copy: nothing done here is saved). In the new
 *  version a person's sword is the yard's own weapon ('swordbow': the sword, the light of a spin wound up on it, and what
 *  else is in his hands, an axe, a rod, a meal), a bow or a gun takes its place while that is his (figureHolds), and he
 *  plays the yard's captured clips */
function heroFor(id) {
  const h = loadHeroOrNew(id), b = h.rig;
  if ((PS.version === 'new' || PS.place === 'side') && person(b)) {
    if (b.o.weapon === 'sword') b.o.weapon = 'swordbow';
    if (CLIPS && characterOf(h).clips !== false) Mocap.drive(b, CLIPS);
  }
  return h;
}
/** his hands still, as another body, another figure or a reset point begins: the cut he is in and what a press would chain onto it, the spin he winds up, its ring and its light, a cheer
 *  about to come. What he has ready stays his (a slot is chosen, not a move). Without this the cut he was in when G or Y was pressed went on in the new body: up, down and a step into it */
function handsStill() { if (blade) blade.cancel(); ARM.stop(); if (coil) Object.assign(coil, { on: false, armed: false, t: 0, k: 0, pw: 0, ring: 0 }); if (yrig) yrig.coilK = 0; hardT = cheerT = cheerP = 0; }
/** the hero id in the playground, where the last one stood, and his body for the place's code (rig on the side course,
 *  yrig in the yard) and its clip player (RC) */
function setHero(id) {
  dropWants(); if (yrig && mover) thingOff();
  const was = PGH, h = heroFor(CHARACTERS[id] ? id : CHAR.selected);
  if (was) { h.x = was.x; h.y = was.y; h.z = was.z || 0; h.facing = h.aim = was.facing; }
  PS.id = h.character; PGH = ED.hero = h; PS.weapon = PS.version === 'new' && person(h.rig) ? h.rig.o.weapon : null;   // (weapon: what his figure holds of its own: bladeStep)
  RC = (PS.version === 'new' || PS.place === 'side') && person(h.rig) && CLIPS && characterOf(h).clips !== false ? h.rig.clips : null;
  if (PS.place === 'side') rig = h.rig;
  else { yrig = h.rig; handsStill(); find = null; PS.lip = null; PS.flown = false; gest = null; if (wheels) wheels = makeWheels(); }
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
  find = null; lockOn = false; guard = false; Object.assign(bow, { st: null, up: 0, out: 0, k: 0, nock: false }); arrows = []; if (useBtn) useBtn.update(0, mover, null);   // (the use button lets go of what it had: the other version has its own)
  setHero(PS.id);
  mover = makeMover(at[0], at[1], f); south('turned', v);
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
  walk: ['AltLeft', 'KeyQ'], lock: ['KeyR', 'Pad6'], pgPage: ['Tab', 'Pad4'], camView: ['KeyV', 'Pad8'], camLeft: INPUT.camLeft, camRight: INPUT.camRight, pgTurnL: ['PadRAxisLeft'], pgTurnR: ['PadRAxisRight'], pause: ['Escape', 'Pad9'], cancel: ['Escape'] }, PG_KEYS))(E.Input.slots(E.Input.THIRDPERSON));   // (pgTurnL, pgTurnR: the right stick pushed to a side, which turns the view: stickStep; pgPage: the other page of the gestures' wheel, while that is open: readyStep)
/** the side course's: the engine's platformer ones and the twirl (V too: there is no view to change from the side) */
const SIDE_INPUT = (({ skill, ...k }) => Object.assign(keep(MENU_KEYS), k, { jump: k.jump, attack: [...k.attack, 'KeyE', 'Pad3'], dash: k.dash, camView: [], camLeft: [], camRight: [], twirl: ['KeyT', 'KeyV', 'Mouse2'], pause: ['Escape', 'Pad9'], cancel: ['Escape'] }, PG_KEYS))(E.Input.PLATFORMER);
/** what the touch layer (61-controls.js syncTouchControls) shows here: the version's buttons (null: the game's own)
 *  and the bar (BACK, HERO, GAME / NEW, and the view in the yard), and a key that changes with them */
function touchSet() {
  const bar = [['pause', TX('controls.button.menu')], ['pgHero', TX('playground.button.hero')]];
  if (PS.place === 'yard') bar.push(['pgVersion', TX('playground.button.' + (PS.version === 'new' ? 'game' : 'new'))], ['camView', TX('playground.button.view')]);
  bar.push(['pgSlow', TX('playground.button.' + toolWord('slow'))], ['pgStep', TX('playground.button.' + toolWord('stop'))], ['pgBones', TX('playground.button.' + toolWord('bones'))]);   // (the tools to judge by: their words change in place, playKeys)
  if (PS.place === 'yard' && PS.version === 'new') bar.push(['pgViews', TX('playground.button.' + toolWord('views4'))], ['pgAct', TX('playground.button.act')]);   // (and the bench's: play the action chosen, which the menu's row chooses)
  const slots = PS.place === 'yard' && PS.version === 'new' && !!PGH && (person(PGH.rig) ? 'things' : 'gestures');   // (the wheels by touch: a ninth button, in the corner, that opens the wheel of a person's things, or that of his gestures for any other)
  const acts = PS.place === 'side' ? [['jump', 'jump'], ['attack', 'grab'], ['dash', hero && hero.dash > 0 ? 'dash' : 'dive'], ['twirl', 'twirl']]   // (the dash button dives, and dashes where the body has a dash of its own: the dash's station)
    : PS.version === 'game' ? null : [['pull', 'block'], ['lock', 'lock'], ['interact', 'use'], ['crouch', 'crouch'], ['dodge', 'roll'], ['sprint', 'sprint'], ['attack', 'sword'], ['jump', 'jump']].concat(slots ? [['pgReady', slots]] : []);
  return { acts: acts && acts.map(([a, id]) => [a, TX('playground.button.' + id)]), bar, key: PS.place + ':' + PS.version + (slots ? ':' + slots : '') };
}
/** a touch button's word where he stands (the new version's: the use button says what it does, the sprint button what
 *  the trigger does with the rod or the bow, the pull button whether it blocks); the layer keeps its place */
function touchWord(a, id) {
  const b = TOUCH.el && TOUCH.el.querySelector('[data-act="' + a + '"]');
  if (b && b.dataset.pgw !== id) { b.dataset.pgw = id; b.textContent = a === 'attack' && id in THINGS ? TX('playground.thing.' + id) : TX('playground.button.' + id); touchFit(b); }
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
const HINT_WORDS = { slow: ['slow', 'normal', 'run'], stop: ['stop', 'step'], views4: ['views4', 'view1'], bones: ['bones', 'bones_only', 'bones_off'], jump: ['jump', 'climb', 'let_go'], crouch: ['crouch', 'drop', 'roll'], use: ['use', 'throw', 'reel', 'put_down', 'give', 'take_back', 'get_up', 'get_off', 'close'], sword: ['sword', 'throw', 'hey'], grab: ['grab', 'throw'], sprint: ['sprint', 'cast'], dive: ['dive', 'dash'] };
/** a slot's word now: what its button does while a state lasts (hanging, holding a thing, on a rope, a pole or the bars,
 *  fishing), else its own; never for a moment in the air */
function hintWord(a, id) {
  if (a === 'pgSlow' || a === 'pgStep' || a === 'pgViews' || a === 'pgBones') return toolWord(id);   // (a tool's key: what its next press does)
  const B = PS.place === 'side' ? hero : mover; if (!B) return id;
  if ((B.hanging || (B.wall && !B.wall.way)) && a === 'jump') return 'climb';
  if ((B.hanging || B.wall) && (a === 'crouch' || a === 'down')) return 'drop';
  if (((B.onRail && !B.onRail.ride) || B.onRope || B.onBars || B.onPole || B.swinging || B.gliding) && a === 'jump') return 'let_go';
  if (PS.place === 'side') {   // (the east stations: on a ladder jump lets go; where the body has a dash of its own the dash button dashes; where it has momentum down rolls)
    if (B.climbing && a === 'jump') return 'let_go';
    if (B.dash > 0 && a === 'dash') return 'dash';
    if (sideWas.rolls && a === 'down') return 'roll';
  }
  if (B.holding && (a === 'attack' || (a === 'interact' && !(held && PS.place === 'yard')))) return a === 'interact' && PS.place === 'yard' && inReach() === vill ? 'give' : a === 'interact' && PS.place === 'yard' && inReach() ? useWord() || 'use' : a === 'interact' && B.holding.carry === 'hand' ? 'put_down' : 'throw';   // (his hands full, a thing of a ground's his free hand or his shoulder works: its own word)
  if (PS.place === 'yard' && a === 'interact' && vill && vill.has && inReach() === vill && handy()) return 'take_back';
  if (PS.place === 'yard' && find && find.what === ROD && find.ph === 1) { if (a === 'interact') return 'reel'; if (a === 'sprint') return 'cast'; }
  if (PS.place === 'yard' && a === 'interact' && useBtn && useWord()) return useWord();
  if (PS.place === 'yard' && a === 'attack') return strikeWord() || thing();   // (the attack button is what his hands have ready, or a ground's own)
  return id;
}
/** the attack button's word while a ground has it for something of its own (its hook strikes), or undefined: lines button.<word> and hint.<word> */
const strikeWord = () => (PS.place === 'yard' && PS.version === 'new' && mover && !mover.holding ? south('strikes') : undefined);
/** a slot's word as it is shown: the name of what he has ready (the attack button's: hintWord), else the hint's own line */
const hintText = (a, id) => a === 'attack' && id !== 'sword' && id in THINGS ? thingName(id) : W('hint.' + id);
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
  if (a === 'attack' && PS.place === 'yard' && PS.version === 'new' && mover) { const w = strikeWord(); return w ? CAPS(TX('playground.button.' + w)) : thingName(thing()); }   // (the button's word is what his hands have ready)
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
    : hintKey(a, dev) ? ISO_RUN(ISO(hintKey(a, dev)) + ' ' + hintText(a, id)) : '';
  for (const line of HINTS[PS.place]) {
    let cur = [], w = 0;
    for (const [a, id] of line) {
      const now = id ? hintWord(a, id) : null, txt = unit(a, now); if (!txt) continue;
      const u = { txt, lit: !!id && now !== id, w: Math.max(...(id === 'sword' ? [...HINT_WORDS.sword, ...Object.keys(THINGS).filter(t => t !== 'sword' && t !== 'away')] : HINT_WORDS[id] || [id]).map(i => E.font.width(unit(a, i), f))) };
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
  if (mover.holding && !held) { const t = inReach(); return t === vill ? 'give' : t ? howOf(t, 'id') : mover.holding.rig ? 'set_him_down' : mover.holding.carry === 'hand' ? 'put_down' : 'throw'; }   // (held: his hands full, before a thing of a ground's that takes what is in them; a door, or a thing his free hand works: a ground's, by usable)
  if (find) return find.what === ROD && find.ph === 1 ? (find.s === 'out' ? 'reel' : 'cast') : find.what === bench && find.ph === 1 ? 'stand' : null;
  const T = useBtn && useBtn.thing; return T ? (T === vill && vill.has && handy() ? 'take_back' : howOf(T, 'id')) : null;   // (the one thing the button has: E.Use; the villager with the lantern in his hand, and near enough: it is taken back)
}
// the stations whose move a line teaches (howto.<place>.<id>, and .1, .2... where it has several, shown in turn)
const HOWTO = { yard: { monkey_bars: 1, raft: 1, rope_swing: 3, ledge_jump: 1, lift: 1, zip_line: 1, poles: 1, beam: 1, crates: 1, slimes: 5, shallows: 1, steps: 1, vault: 1, terrace: 1, roof: 3, bank: 3, cliff: 2, glide: 2, fan: 1, bonk: 4, grass: 1, drops: 4, hills: 3, slide: 5, lip: 1, rink: 3, icehill: 1, mud: 1, oil: 1, gap: 1, climbdown: 1, takedown: 2, blocks: 1, grip: 4, ladders: 3, measure: 3, ring: 3, circuit: 1, kerb: 2, wire: 2, coals: 3, log: 3, gestures: 4, drill: 3, beams: 5, dive: 3, carry: 4, wind: 3, belt: 2, current: 2, sidle: 3, squeeze: 2,
  // the house
  handwork: 3, door: 2, pull: 2, slider: 1, locked: 2, gate: 1, hatch: 2, read: 2, setdown: 3, kneel: 2,
  // the street
  bump: 2, startle: 2, lookback: 3, guard: 3, cover: 4,
  // the range
  aim: 4, cart: 3, horse: 3, boat: 3, seat: 1,
  // the cottage
  meal: 2, table: 2, drawers: 2, cupboard: 2, shelf: 2, candle: 2, hearth: 2, counter: 2, lean: 2, knock: 2, drag: 2, hide: 2, hands: 3, chair: 2, curtains: 2, blind: 2, window: 2, bed: 2, trapdoor: 2, sweep: 2, pump: 2, sneak: 2, stairs: 2
  // (the south side's end)
  },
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
  if (!side && PS.version === 'new' && person(yrig)) { const id = readied(), D = id && THINGS[id]; if (D && D.howto && D.using(mover)) { const L = Array.from({ length: D.howto }, (q, i) => TX('playground.howto.thing.' + id + '.' + (i + 1))).filter(keysWhole); if (L.length) return L[Math.floor((game.time || 0) / 3.2) % L.length]; } }   // (what he is using says itself how it is worked, wherever he is: THINGS, howto)
  const id = afloat ? (PS.station = 'current') : stationAt(side ? SIDE_SIGNS : YARD_SIGNS, side ? hero.x : mover.x, side ? 0 : mover.y), lines = id ? howtoOf(id) : [];
  return lines.length ? lines[Math.floor((game.time || 0) / 3.2) % lines.length] : null;
}
/** the prompt over the legend: what the use button would do, as the game's prompt says it ('[E] Open the chest'; by
 *  touch the verb alone), else how to do the station's move; above the touch buttons by touch. -> its top */
function pgPrompt(g, W0, H, top) {
  const id = usePrompt(), ride = id && PS.place === 'yard' && south('how'), how = id ? null : stationLine(); if (!id && !how) return top;   // (ride: on a thing he drives, how it is driven, over what gets him off it)
  const s = id ? promptText(TX('playground.prompt.' + id)) : keysIn(how), F = UI.frame, lh = UI_lh(10), f = { align: 'center', shadow: '#05040a', outline: '#0c0818' };
  const side = TOUCH.el && F.actL > 0, w0 = side ? F.actL - 4 : W0, rows = t => E.font.width(t) <= w0 - 12 ? [t] : E.font.wrap(t, w0 - 12).slice(0, 2), H0 = ride ? rows(keysIn(TX('playground.' + ride))) : [], R = [...H0, ...rows(s)], y = top - 3 - R.length * lh, cx = Math.round(w0 / 2);   // (by touch: the room left of the touch buttons, at the foot)
  R.forEach((l, i) => UI_say(g, l, cx, y + i * lh, id && i >= H0.length ? '#ffffff' : '#e8e0f8', f));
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
 *  cross, as the d-pad's four lie; by the keys a row, each over its number key. What he has off a rack, which is in none of them,
 *  is a box more: in the cross's middle, or before the row. A person's, in the new version; by
 *  touch none (the bar's button says what he has). -> the box it took, or null */
function pgSlots(g, W0, y0) {
  const dev = ctlDevice(), now = readied(); if (!now || dev === 'touch') return null;
  const pad = dev === 'gamepad', C = 11, at = pad ? [[12, 0], [24, 12], [12, 24], [0, 12], [12, 12]] : [[0, 0], [12, 0], [24, 0], [36, 0], [-14, 0]], w = pad ? 35 : 47, h = pad ? 35 : 17, x0 = W0 - 5 - w, own = !THINGS[now].slot;
  [...slotThings(), ...(own ? [now] : [])].forEach((t, i) => {
    const x = x0 + at[i][0], y = y0 + at[i][1], lit = t === now, S = t && artOf(t);
    px.blend(g, .7, 'normal', () => px.rect(g, x, y, C, C, '#05040a'));
    for (const [dx, dy, dw, dh] of [[0, 0, C, 1], [0, C - 1, C, 1], [0, 0, 1, C], [C - 1, 0, 1, C]]) px.rect(g, x + dx, y + dy, dw, dh, lit ? GOLD : '#5a5270');
    if (S) px.sprite(g, S, x + 1, y + 1); else px.rect(g, x + 5, y + 5, 1, 1, '#5a5270');
    if (!pad && i < 4) E.font.text(g, keyLabel('slot' + (i + 1), true, dev), x + 6, y + C + 1, lit ? GOLD : '#b8b0d0', { font: 'tiny', align: 'center', outline: false });
  });
  return [x0 - (own && !pad ? 15 : 1), y0 - 1, W0, y0 + h + 1];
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
    if (!own) { wordDraw(g, W0, H, 0, []); return; }
    UI.overBar = pgPrompt(g, W0, H, pgLegend(g, W0, H)) - 2;   // (the level card keeps over the prompt, as the game's does)
    const him = HIM.map(b => [b[0] - UI.frame.l, b[1] - UI.frame.t, b[2] - UI.frame.l, b[3] - UI.frame.t]), C = UI.card && UI.cardT > 0 && !UI.modal ? UI.card : null; let title = null;
    if (C) {   // the place's name as it is come into: in its band at the top, or over the prompt where he starts in that. Once he (or his sail) comes into it, or a move is named, it goes (the label at the top left has it too)
      const w = E.font.width(CAPS(C.title || ''), { scale: 2 }) / 2 + 8, box = y => [W0 / 2 - w, y - 14 - UI_up(), W0 / 2 + w, y + 20], y0 = Math.round(Math.max(H * .16, HUD_under() ? HUD_under() + 72 : 0)), y1 = UI.overBar - 26;   // (y0: drawLevelCard's own, under the touch bar)
      if (C.top === undefined) C.top = covered(box(y0), him) > covered(box(y1), him) ? y1 : y0; else if (covered(box(C.top), him) || (feed.t > 0 && !feed.quiet)) UI.cardT = Math.min(UI.cardT, 1 / 3);
      drawLevelCard(g, W0, H, Math.round(W0 / 2), C); title = box(C.top); }
    const wr = PS.place === 'yard' && wheelRoom(), wb = wr ? [[wr.box[0] - UI.frame.l, wr.box[1] - UI.frame.t, wr.box[2] - UI.frame.l, wr.box[3] - UI.frame.t]] : [];   // (nor over an open wheel)
    wordDraw(g, W0, H, UI.overBar, [...him, ...(AIMED ? [[AIMED[0] - UI.frame.l, AIMED[1] - UI.frame.t, AIMED[2] - UI.frame.l, AIMED[3] - UI.frame.t]] : []), ...(title ? [title] : []), ...wb]);
  } finally { HUD_out(g); } });
}
/* ---- what a move is called, big, where it covers nothing of the move: HIM, where he is in each view of this frame, [x0, y0, x1, y1] on the screen: his figure joint by joint as it is drawn (a
 * body that is no person's: about), and his sail ---- */
let HIM = [], AIMED = null;   // (AIMED: what he shoots at from a place of his (shootsAt), one more box that is kept free; null for none)
const grown = (b, p, m = 0) => { b[0] = Math.min(b[0], p[0] - m); b[1] = Math.min(b[1], p[1] - m); b[2] = Math.max(b[2], p[0] + m); b[3] = Math.max(b[3], p[1] + m); return b; };
/** his box in this view: b: his body, rig: its figure; at: a joint of his to the screen; o: the point of the screen under his feet; k: pixels to a unit of his own */
function himBox(b, rig, at, o, k) {
  const J = person(rig) && rig.J && rig.J.head ? rig.J : null; if (!J) return [o[0] - 7 * k, o[1] - 34 * k, o[0] + 7 * k, o[1]];
  const B = [Infinity, Infinity, -Infinity, -Infinity]; for (const q in J) if (q !== 'bladeDir') grown(B, at(J[q]), q === 'head' ? rig.o.headR * k + 2 : 2); if (b.holding && J.handL[2] > J.head[2]) B[1] -= 14 * k; return B;   // (a pot over his head)
}
/** how much of a box the others cover, in pixels */
const covered = (b, list) => list.reduce((n, q) => n + Math.max(0, Math.min(b[2], q[2]) - Math.max(b[0], q[0])) * Math.max(0, Math.min(b[3], q[3]) - Math.max(b[1], q[1])), 0);
/** the move's word: a second and a bit, rising. In its band at the top, else over the prompt (low, its top), else in the middle (first there on the sheet, between the rows of its views): the first
 *  of them where nothing is under it (off: him, the place's name), or the one with least. There it stays, but for the once he comes into it and there is a better */
function wordDraw(g, W0, H, low, off) {
  if (!(feed.t > 0)) { feed.box = null; return; }
  const F = UI.frame, side = TOUCH.el && F.actL > 0, lw = side ? F.actL - 4 : W0, ww = E.font.width(feed.word), up = Math.round((1.3 - feed.t) * 8);   // (lw: by touch, the room left of the buttons at the foot)
  const at = (cx, y, room) => { const big = !feed.quiet && ww * 2 <= room, w = ww * (big ? 2 : 1) / 2 + 3, h = (big ? 14 : 7) + UI_up(); return { cx, y, big, box: [cx - w, y - 12, cx + w, y + h + 2] }; };   // (box: over all of its rise)
  const P = { top: at(W0 / 2, 30 + UI_up() + (TOUCH.el ? HUD_under() : 0), W0 - 16) }; const mid = () => { P.mid = at(W0 / 2, Math.round(H / 2) - 8, W0 - 16); };
  if (AIMED && HIM[0] && !TOOLS.sheet) { const [a, b] = [HIM[0], AIMED].sort((p, q) => p[1] - q[1]), y0 = a[3] - F.t, y1 = b[1] - F.t; if (y1 - y0 > 30) P.gap = at(W0 / 2, Math.round((y0 + y1) / 2) - 3, W0 - 16); }   // (from above he and it are at the picture's two ends, and the room is between them)
  if (low && TOOLS.sheet) mid(); if (low && ww <= lw - 12) P.low = at(lw / 2, low - 18 - UI_up(), lw - 12); if (low && !P.mid) mid();
  const n = k => covered(P[k].box, off), best = Object.keys(P).reduce((a, b) => (n(b) < n(a) ? b : a));
  if (!P[feed.at]) feed.at = best; else if (!feed.moved && n(feed.at) > 0 && !n(best)) { feed.at = best; feed.moved = true; }
  const q = P[feed.at]; feed.box = q.box; PS.hud.push(q.box);
  E.font.text(g, feed.word, q.cx, q.y - up, feed.quiet ? '#b8b0d0' : '#ffffff', { align: 'center', scale: q.big ? 2 : 1, outline: '#0c0818' });   // (a move's word big, an idle fidget's small and grey)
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
  for (const [x, y, z, id, , off] of list) {
    if (off || !r.visible(x, y, z, 64, 14, 14)) continue;                      // (a plate is no wider than that, and most of the yard's are out of sight)
    const a = E.clamp(1.25 - Math.hypot(x - at.x, y - at.y) / T / 9, .35, 1), t = W('sign.' + id);
    r.queue(x, y + .3, z + 3, g => { const q = r.w(x, y + .4, z + 2.6), hw = Math.ceil(E.font.width(t, { font: 'tiny' }) / 2) + 3; if (onHim(q[0], q[1] - 3, hw)) PS.over.push(id); else if (!under(q[0], q[1] - 3, hw)) px.blend(g, a, 'normal', () => QTR_plate(r, g, x, y + .4, z + 2.6, t)); }, { bias: .003 });
  }
}
/* ---- Esc and Start: the game's pause panel, its rows the playground's (60-ui-core.js pauseItems asks for them) ---- */
function pauseRows() {
  const other = PS.place === 'yard' ? 'side' : 'yard', go = place => { UI.closeAll(); toolsRun(); TOOLS.keep = true; game.go(place === 'side' ? 'playside' : 'playground', { place, hero: PS.id, version: PS.version }); };   // (keep: the tools to judge by go with him; time runs: the way to a place is the game's own fade, which stopped time would never end)
  const bar = ctlDevice() === 'touch' && !!TOUCH.el;   // (by touch the bar has a button for each tool that has a row here but four, the bench's two, the camera ring and the black shape: the rows of those it has are left out, and the menu fits a phone on its side, whose two columns hold fourteen)
  if (PS.sub === 'start') return [[W('starts.back'), () => { PS.sub = null; UI.focus = Math.max(0, pauseRows().findIndex(r => r[0] === W('row.start'))); }], ...Object.keys(START_N).map(k => [startRow(k), () => startAs(k)]),   // (START AS: what he starts a station with and what his body is, each row its next choice at a press, and the start itself)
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
    ['jumps', [['jump', ['jump']], ['double', ['jump']], ['triple', ['jump']], ['long', ['crouch', 'jump']], ['backflip', ['crouch', 'jump']], ['sideflip', ['jump']], ['wallkick', ['jump']], ['spinjump', ['twirl', 'jump']], ['pound', ['crouch']], ['dive', ['dodge']]]],
    ['fight', [['sword', ['attack']], ['spin', ['attack']], ['block', ['pull']], ['bash', ['pull', 'attack']], ['rush', ['pull', 'sprint']], ['lock', ['lock']], ['bow', ['attack']], ['aim', []], ['cover', []], ['twirl', ['twirl']]]],
    ['hands', [['ready_sword', ['slot1']], ['ready_bow', ['slot2']], ['put_away', ['slot3']], ['wheel_things', ['slot1']], ['wheel_gestures', ['slot3']], ['wheel_page', ['pgPage']]]],
    ['things', [['use', ['interact']], ['pull', ['pull']], ['fish', ['sprint', 'interact']]]],
    ['playground', [['hero', ['pgHero']], ['version', ['pgVersion']], ['view', ['camView']], ['turn', ['camLeft', 'camRight']], ['slow', ['pgSlow']], ['step', ['pgStep']], ['views', ['pgViews']], ['act', ['pgAct']], ['act_next', ['pgActNext']], ['act_moment', ['pgActMoment']], ['bones', ['pgBones']], ['ring', ['pgRing']], ['shade', ['pgShade']], ['again', ['pgAgain']], ['menu', ['pause']]]]],
  side: [['move', [['move', ['left', 'right']], ['side.crouch', ['down']], ['side.ladder', ['up']], ['side.roll', ['down']], ['side.charge', ['down', 'jump']]]],
    ['jumps', [['jump', ['jump']], ['side.double', ['jump']], ['triple', ['jump']], ['side.long', ['down', 'jump']], ['side.backflip', ['down', 'jump']], ['sideflip', ['jump']], ['side.walljump', ['jump']], ['spinjump', ['twirl', 'jump']], ['side.pound', ['down']], ['side.dive', ['dash']], ['side.drop', ['down', 'jump']], ['side.airjump', ['jump']], ['side.dash', ['dash']], ['side.cling', ['jump']]]],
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
    feel(rig, hero); sideUnder(); watchCommon(hero, !!hero.downed || (hero.stun > 0 && hero.invulnerable));   // (a knock is a hit's stun: the body's invulnerable says so, and is not true of the moment after a wall jump)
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
    if (hero.swinging) { const S = hero.swinging; r.overlay(g => { const a = r.w(S.x, 0, S.z), L = rig.hand('L'), R = rig.hand('R'), b = r.w((L[0] + R[0]) / 2, 0, (L[2] + R[2]) / 2); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); }); }   // (the rope, from its hook to his two fists as the picture has them: the point the swing goes by, his body's top, is no hand's)
    if (TOOLS.bones && person(rig)) r.overlay(g => { const at = r.w(hero.x, 0, hero.z); PS.bonesN = (PS.bonesN || 0) + 1; bonesDraw(g, rig, p => { const o = rig.worldOffset(p), q = r.view.p(o[0], o[1], o[2]); return [at[0] + q[0], at[1] + q[1]]; }); });   // (his skeleton over him, from where his figure is drawn: the tool's)
    for (const c of crates) r.queue(c.x, 0, c.z, g => crateSide(r, g, c));
    for (const gn of goons) if (gn.dead <= 0) r.actor(gn.x, 0, gn.z, (g, ox, oy) => gn.blob.draw(g, ox, oy, r.view));
    SHADE.screen = r.ctx;
    r.actor(hero.x, 0, hero.z, (g, ox, oy) => { rig.draw(g, ox, oy, r.view); shadeOver(g); }, { alpha: hero.invulnerable && !hero.downed ? .6 : 1 });
    level.drawWater(r);
    { const o = r.w(hero.x, 0, hero.z); HIM = [himBox(hero, rig, p => { const w = rig.worldOffset(p), q = r.view.p(w[0], w[1], w[2]); return [o[0] + q[0], o[1] + q[1]]; }, o, r.view.scale)]; }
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
 * TOP-DOWN YARD: E.Mover with every move on, in a walled yard (86 x 125 cells, north at the top: ten columns were
 * added east of the tower for the stations of docs/HANDOFF-MOVES.md's Part A, twelve more east of those, the bigger
 * playground's first ground, with the drop garden against their north wall, and twenty-eight east of those again, the
 * field: the slide against its north wall, and east of that the icy slope, the rink, the mud and the oil; ten rows
 * were added south of it all, the south field, for the bigger playground's tools: the measured wall; and twenty more
 * south of those, the south side: a lane from wall to wall and, off it, the house, the street and the range (GROUNDS),
 * each a section of its own below); and twenty-two more south of those again, a back lane and the cottage, a ground too, where the everyday
 * moves have their stations (docs/HANDOFF-EVERYDAY.md); and twenty-three more, a far lane and two grounds off it, with two beside the cottage: the
 * farm, the fair, the row and the ring, for the moves of hands (docs/HANDOFF-HANDS.md); and twenty-two more south of those, a last lane and off it the gorge, for the ways along that are not
 * on his feet. The page draws what the engine leaves to a game: the poles, the bars and the zip
 * line with their posts, and the rope's frame.
 * ===================================================================================== */
const YW = 86, YH = 125;
// the south side (the plan's bigger playground: its House, Village corner, Reaction lane and Training yard): the yard's old south wall is gone
// but for a stretch of it the beams stand against (BEAMS), a lane two cells wide runs from wall to wall (LANE), and south of it are three
// grounds (their cells: HOUSE, STREET, RANGE), each with a section of its own (THE SOUTH SIDE): the house (hand work, doors, setting down, reading,
// kneeling), the street (people, a start, the guard, cover) and the range (aiming on the move, seats to
// ride). Rows 37 and 40, and the columns between two grounds, are open grass: the way round, and room between two stations'
// signs. Over the lane, at the head of each ground, hangs a board with its name (YARD_SIGNS: no station, so no how-to and no address)
// South of them, where the yard's south wall stood, a back lane runs from wall to wall (BACK) and south of it is the cottage (COTTAGE), a fourth ground
// East of the cottage, along the same lane, are the farm (FARM) and the fair (FAIR); south of all three a far lane runs from wall to wall (FAR), and off it are the row (ROW) and
// the ring (SANDS: RING is the camera's). These four are grounds of stations (newGround and station, under THE SOUTH SIDE). A path joins the two lanes between the cottage and the farm (PATH)
// South of the row and the ring, where the yard's south wall stood once more, a last lane runs from wall to wall (LAST), and the path goes on to it; east of the path, off that lane, is the gorge (GORGE)
const LANE = { r0: 38, r1: 39 }, HOUSE = { c0: 2, r0: 41, c1: 27, r1: 55, wall: 50 }, STREET = { c0: 30, r0: 41, c1: 55, r1: 55 }, RANGE = { c0: 58, r0: 41, c1: 83, r1: 55 }, BACK = { r0: 57, r1: 58 }, COTTAGE = { c0: 2, r0: 59, c1: 41, r1: 78 }, FAR = { r0: 80, r1: 81 }, PATH = { c0: 42, c1: 43 }, LAST = { r0: 102, r1: 103 },
  FARM = { c0: 45, r0: 59, c1: 64, r1: 78 }, FAIR = { c0: 67, r0: 59, c1: 84, r1: 78 }, ROW = { c0: 2, r0: 82, c1: 41, r1: 101 }, SANDS = { c0: 44, r0: 82, c1: 84, r1: 101 }, GORGE = { c0: 44, r0: 104, c1: 84, r1: 123 }, GROUNDS = { house: {}, street: {}, range: {}, cottage: {}, farm: {}, fair: {}, row: {}, ring: {}, ways: {}, gorge: {}, company: {} };
/** is a wall of the house (its type: HOUSE.wall) before one of its rooms as the camera looks, so that it is drawn low? A cutaway wall is cut where any
 *  floor lies behind it, and round a house in the open there is grass behind every wall of it: all would be low, and none left to make a house. Here it is
 *  the rooms' floor alone ('boards') that counts, beside the cell or past its corner, so the two walls at the back stand */
const indoors = (cx, cy, view) => { const bx = -Math.round(view.fx), by = -Math.round(view.fy); return [[bx, 0], [0, by], [bx, by]].some(([i, j]) => (i || j) && map.floorAt(C(cx + i), C(cy + j)) === 'boards'); };
/** a hook of the grounds' (THE SOUTH SIDE, below, lists them) called on each that has it, in turn, until one answers something; -> that answer, or
 *  undefined. southAll: what each of them answers, in one list: their lists of it joined, or their words of state */
const south = (hook, ...a) => { for (const k in GROUNDS) { const f = GROUNDS[k][hook], v = f && f(...a); if (v) return v; } return undefined; };
const southAll = (hook, ...a) => Object.keys(GROUNDS).flatMap(k => GROUNDS[k][hook] && GROUNDS[k][hook](...a) || []);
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
  45: { h: 30, top: '#8f8f9a', roof: 'speckle', side: '#63636e', face: 'rock' },   // (45: the rock in the windy strip, the plan's G4: as tall as his chest and more, so its lee is out of the wind)   // (44: the kerb, the plan's G1: 6 high, over the 3 he walks up and under the 10 a sprint trips up onto, the engine's curb)
  46: { h: 116, top: '#7d776c', side: '#5b554c', face: 'rock' },   // (46: the cliff's back rim, CIRCUIT: the cliff's rock, knee high over its top)
  // the house (50 to 59; its letters C F G Q)
  50: { h: 34, top: '#8a6a4a', side: '#c8b088', face: 'timber', cut: true, cutH: 5 },   // a wall of the house: a little over his head, and low where a room of it lies behind (indoors)
  // the street (60 to 69; its letters U V X Z)
  60: { h: 22, top: '#b0a694', side: '#7e7464', face: 'stone' }, 61: { h: 40, top: '#b0a694', side: '#7e7464', face: 'stone' },   // a low wall and a tall one, for cover
  // the range (70 to 79; its letters t y z 9)
  70: { h: 12, top: '#a8875c', side: '#73552f', face: 'plank' },   // the bank he shoots from
  71: { h: 12, slope: 'e', top: '#a8875c', side: '#73552f', face: 'plank', slide: false }, 72: { h: 16, top: '#d0b45c', side: '#a88a3c', face: 'straw' },   // (its ramp, one cell, rising to it from the west; and the low wall of straw behind the marks)
  // the farm (80 to 89; its letter ;)
  // the fair (90 to 99; its letters + / ")
  90: { h: 12, top: '#b98f5c', side: '#8f3038', face: 'plank', roof: 'pgBoards' }, 91: { h: 12, slope: 'e', top: '#b98f5c', side: '#8f3038', face: 'plank', roof: 'pgBoards', slide: false },   // the stage, its front painted red, and its ramp, one cell, rising to it from the west
  // the row (100 to 109; its letter %)
  // the ring (110 to 119; its letter *)
  // the gorge (120 to 129; its letters ] [ { | })
  120: { h: 84, top: '#7d8a5c', roof: 'grass', side: '#6a5a48', face: 'rock' }, 121: { h: 96, top: '#8a7f6e', side: '#6a6056', face: 'rock' }, 122: { h: 50, top: '#8a6238', side: '#4a3a5a', face: 'stone', roof: 'pgBoards' }, 123: { h: 84, top: '#b98f5c', side: '#8a5e36', face: 'plank', cut: true, cutH: 3 },   // the bluff's low end, its lip as high as the measured wall's last: over what a jump of his catches (some 70), and under the 87 that two steps up it bring his hands to; its high end and the two rocks, out of reach for him alone; the floor of the room in the old tower; and the two walls of the court's shaft, the near one low (shaftNear)
  // (the south side's end)
};
const YARD_LEGEND = { '#': 1, k: 2, L: 3, H: 4, b: 5, 1: 6, 2: 7, 3: 8, T: 9, B: 10, R: 11, W: 12, 4: 13, 5: 14, 6: 15, 7: 16, 8: 17, e: 18, E: 19, M: 20, D: 21, d: 22, p: 23, q: 24, r: 25, s: 26, S: 27, A: 28, u: 29, v: 30, w: 31, l: 32, I: 33, a: 34, c: 35, f: 36, h: 37, J: 38, j: 39, K: 40, n: 41, N: 42, O: 43, x: 44, Y: 45, 0: 46, i: { floor: 'ice' }, m: { floor: 'mud' }, o: { floor: 'oil' }, P: { floor: 'paved' }, '^': { floor: 'hot' }, '~': { floor: 'deep', block: true }, '-': { floor: 'water' }, ',': { floor: 'sand' }, g: { floor: 'tall' }, '>': { floor: 'belt' }, '=': { floor: 'lane' }, '@': 'hero',
  // the house
  C: 50, F: { floor: 'boards' },
  // the street
  U: 60, V: 61, X: { floor: 'cobbles' },
  // the range
  t: 70, z: 71, 9: 72, y: { floor: 'track' },
  // the farm
  ';': { floor: 'tilled' },
  // the fair
  '+': 90, '/': 91, '"': { floor: 'green' },
  // the row
  '%': { floor: 'slabs' },
  // the ring
  '*': { floor: 'arena' },
  // the gorge
  ']': 120, '[': 121, '{': 122, '|': 123, '}': { floor: 'court' }
  // (the south side's end. Letters nobody has yet: G Q Z ! $ & ' ( ) : < ? _ `)
};
const SHALLOW = { base: '#58aee0', dark: '#4a9fd6', light: '#d8f6ff' };   // the shallows' water: paler than the deep
// the yard's floors by their tag, each a colour by the point; a tag that has none, and no tag, is grass (the map's floorTex)
const YARD_FLOORS = { deep: (x, y) => E.tex.water(x, y), water: (x, y) => E.tex.water(x, y, SHALLOW), sand: (x, y) => E.tex.dirt(x, y), tall: (x, y) => E.tex.grass(x, y, TALL), ice: (x, y) => E.tex.water(x, y, ICE), mud: (x, y) => E.tex.dirt(x, y, MUD), oil: (x, y) => E.tex.dirt(x, y, OIL),
  hot: (x, y) => E.tex.dirt(x, y, EMBER), paved: (x, y) => E.tex.checker(x, y, PAVE), belt: (x, y) => E.tex.checker(x, y, BELTWAY), lane: (x, y) => E.tex.dirt(x, y, LANE_DIRT),
  // the house
  boards: (x, y) => E.tex.planks(x, y),
  // the street
  cobbles: (x, y) => E.tex.flagstone(x, y, COBBLES, 8),
  // the range
  track: (x, y) => E.tex.dirt(x, y, TRACK),
  // the farm
  tilled: (x, y) => tilledFloor(x, y),
  // the fair
  green: (x, y) => greenFloor(x, y),
  // the row
  slabs: (x, y) => rowFloor(x, y),
  // the ring
  arena: (x, y) => ringFloor(x, y),
  // the gorge
  court: (x, y) => courtFloor(x, y)
  // (the south side's end)
};
const LANE_DIRT = { base: '#a98a5c', dark: '#8f7349', light: '#c4a878' }, COBBLES = { stones: ['#8d8778', '#989282', '#837d6f'], mortar: '#6a6558', hi: '#a8a292', lo: '#746e61', speck: '#79735f' }, TRACK = { base: '#8f7a5a', dark: '#776448', light: '#a8926e' };   // the south side's floors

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
  fill(57, 1, 59, 2, '6');                                              // the way up, west of the top: a stone step half its height (48, the garden's stone), a climb onto it and a climb from it (three cells long: the first, the circuit's, is under his feet as he comes down to it under the sail)
  fill(26, 13, 26, 14, 'k');                                            // the circuit's fence (CIRCUIT): one more knee-high block, across the line from the yard's middle to the circuit's hill
  fill(14, 10, 15, 12, 'M'); fill(16, 10, 16, 12, 'D'); fill(17, 10, 17, 12, 'd');   // the circuit's own hill (CIRCUIT): two cells up, westward, to a crest as high as the hills', at the pond's south-east corner: what is run up and leapt off into the moat
  fill(34, 1, 42, 1, '0');                                              // and a rim along the cliff's back: he comes up from the terrace running north at it, two cells off, and went over it, down behind the rock where no view shows him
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
  fill(1, LANE.r0, YW - 2, LANE.r1, '='); fill(70, 37, 83, 37, '#');   // the south side: the lane from wall to wall, and the stretch of the old south wall the beams stand against, so that the way round them is by the north still (past the last of them a gap lets him out to the lane)
  fill(1, BACK.r0, YW - 2, BACK.r1, '=');                               // the back lane, where the yard's south wall stood
  fill(1, FAR.r0, YW - 2, FAR.r1, '='); fill(PATH.c0, BACK.r1 + 1, PATH.c1, FAR.r0 - 1, '=');   // the far lane, and the path to it
  fill(1, LAST.r0, YW - 2, LAST.r1, '='); fill(PATH.c0, FAR.r1 + 1, PATH.c1, LAST.r0 - 1, '=');   // the last lane, and the path on to it
  south('rows', fill);                                                    // and its grounds, each by its own section
  fill(0, 0, YW - 1, 0, '#'); fill(0, YH - 1, YW - 1, YH - 1, '#'); fill(0, 0, 0, YH - 1, '#'); fill(YW - 1, 0, YW - 1, YH - 1, '#');
  g[18][16] = '@';                                                      // the start: in the open, between the poles and the beam
  return g.map(row => row.join(''));
}
const C = n => n * T + 8;   // a cell's middle
const TREE = { x: C(31) + 8, y: C(17) };   // where the tree to chop stands
const FISH = { x: C(1) + 2, y: C(10.5), face: 0 };   // where he stands to fish: the pond's west shore, the water before him
const ROD = { x: FISH.x + 5, y: FISH.y - 14, h: 14 };   // and where the rod waits, stuck in the sand at the water's edge
const POLES = [{ x: C(18), y: C(15), z: 0, h: 48, r: 2 }, { x: C(21), y: C(15), z: 0, h: 64, r: 2 }, { x: C(24), y: C(15), z: 0, h: 80, r: 2 }];
// the yard's ladders (the plan's E4; the engine's section 19b: the body's ladders list): one up each tower's inner face, facing each other. Each stands 4 out from its
// wall, on stand-offs, so the two are 56 apart, the leap #394 built them for (the towers' faces are whole cells, 64 apart). The list makes nothing solid and draws nothing: the yard draws them (pgLadder<height>)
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
  if (near && !w.on) { w.on = true; if (mover.knock(w.way > 0 ? 0 : Math.PI, { down: true, unblockable: true })) { w.hits++; sfx('thud'); game.shake(2); } }
  else if (!near && Math.abs(mover.x - w.x) > 15) w.on = false;
  if (mover.breakfell) { log.rolls++; say(W('say.breakfall')); }   // (the roll out of a knockdown, wherever he was thrown down: the engine's cue. Its thump and dust are the landing's: feel)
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
const BEAMS = { y: C(35), len: 34, thick: 4, list: [[C(73.5), 40], [C(76.5), 26], [C(79.5), 16], [C(82.5), 8]], bumps: 0 };
E.SHAPES.pgBeam = { parts: [['box', 'oak', [0, 0, 0], [4, BEAMS.len, BEAMS.thick]]] };   // a beam lying north and south
for (const [, h] of BEAMS.list) E.SHAPES['pgBeamPost' + h] = { parts: [['cyl', 'oak', [0, 0, 0], 2, h + BEAMS.thick]] };   // and a post for each end of it
// the pond's depth (what the plan's E8 asks of the playground; the engine's sections 13e and 19i: the yard's new body is made with swimUnder). The
// yard's deep water is POND.deep under its surface, the pond, the channel south of it and the coals' pool alike, and toward the pond's east shore,
// where he wades, its bed comes up in two shelves (POND.shelves: [the depth, [column, first row, last row]...]): under the surface each is a wall
// to him as high as the step up. Afloat, crouch held takes him under and down to the bed, jump held up, a jump press is a kick upward, and let go
// he rises by himself. The yard says UNDER WATER, and marks the surface with a ring where he goes in, where he goes under and where he comes up (feel)
const POND = { deep: 40, shelves: [[26, [10, 2, 7], [11, 8, 11]], [14, [11, 2, 7], [12, 8, 11]]], dives: 0 };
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
// reach of him (handReach), the use button gives it to him; with empty hands there it takes it back. From the press until the taker's hand is back
// the lantern is the yard's own (handing: { to, L, A, B, passed, t }): it is in the giver's hand until the hands have met (the engine's pass, and
// the one hand at the other), crosses to the taker's over a tenth of a second, and is in the taker's from then. A pair cut short before they met leaves it the giver's.
// vill.has: he holds it, at his side, as the hero does (his figure is told carryHand). The engine moves no thing: all of this is the game's,
// and so is where the two stand: until their hands meet the hero is eased to where both reach the point between them (handGap: near three quarters
// of his arm and of the villager's, each by its owner's size), and there he is still in reach to have it back, whatever his size.
// handSettle: for a third of a second after the hero has it again, the lantern goes from his hand's own place to where his body carries it
let handing = null, handSettle = 0;
const armOf = rig => (rig.o.armUpper + rig.o.armLower) * (rig.o.size || 1), handGap = () => .725 * (armOf(yrig) + armOf(vill.rig));
const handReach = () => (person(yrig) ? Math.max(20, 1.5 * handGap()) : 20);   // (half as far again as they stand: 20 at his own size and under it, 25 and 30 over it)
const handy = () => !!vill && Math.hypot(mover.x - vill.x, mover.y - vill.y) < handReach() && Math.abs(mover.z - vill.z) < 4;
const handAt = (rig, at) => { const o = rig.worldOffset(rig.J.handR); return [at.x + o[0], at.y + o[1], (at.z || 0) + o[2] + .8]; };   // (its foot just over the fist, as the body's own carry draws it)
function handStart(to) {
  const L = to === vill ? mover.holding : vill.has; if (!L || handing || !handy()) return false;
  const P = to === vill ? E.handOver(mover, vill.rig, { pass: () => handPass() }) : E.handOver(vill.rig, mover, { pass: () => handPass() }); if (!P) return false;
  L.heldBy = vill; L.thrown = null; vill.has = null; handing = { to, L, A: P[0], B: P[1], passed: false, t: 0 };   // (heldBy: his body lets go of what the game has taken, and nothing else picks it up)
  vill.waveT = 0; if (CLIPS && vill.rig.clips.is('Wave_Hello')) vill.rig.clips.stop(.1);   // (still waving, he leaves off: a captured wave leans him back, and his hand would come late) (not words: a captured clip's name)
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
  const a = handAt(giver[0], giver[1]), b = handAt(taker[0], taker[1]); if (H.passed && (H.t > 0 || Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1.5 || H.B.beat !== 'take')) H.t = Math.min(1, H.t + dt / .1);   // (or his hand is drawn back already: no later than that)
  const k = H.t * H.t * (3 - 2 * H.t); Object.assign(L, { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, z: a[2] + (b[2] - a[2]) * k });
  const back = !H.passed && (H.A.done || H.B.done), over = H.passed && (H.B.done || H.B.beat === 'rest'); if (!back && !over) return;   // (over as the taker's hand starts back to its side: it comes to rest holding it)
  handing = null; const mineNow = (H.to === vill) === back;   // (cut short before the hands met it is the giver's still; else the taker's)
  if (!mineNow) { vill.has = L; return; }
  L.heldBy = null; L.vx = L.vy = L.vz = 0; const f = mover.facing; if (mover.take(L, 12)) { mover.facing = f; handSettle = .33; } else if (L.onGround !== undefined) L.onGround = false;   // (his body has it again, facing as he did: its take turns to a thing; a hand that cannot hold it now lets it fall where it is)
}
function carryStep(dt) {
  if (reachFor) { const q = reachFor; q.t -= dt; if (mover.holding || q.what.heldBy || q.what.gone > 0 || q.t <= 0) reachFor = null; else if (mover.take(q.what)) { sfx('pickup'); reachFor = null; }
    else { const dx = q.what.x - mover.x, dy = q.what.y - mover.y, d = Math.hypot(dx, dy) || 1, st = pushed(); if (!st) q.stick = false; if (d > wantFar() || !mover.onGround || mover.action || (st && !q.stick) || (!st && !stepTo([q.what.x, q.what.y]))) reachFor = null; } }   // (a press of the use button on a thing not yet in reach: a step or two to it, unless the stick takes him elsewhere)
  for (const p of carries) { if (p.heldBy) continue; p.update(dt, map); if (p.crashed) sfx(p.carry === 'arms' ? 'thud' : 'bump'); }
}
// the coals, the brazier and the pool (what the plan's G5 asks of the playground; the engine's section 19e: the yard's new body is made with
// hotGround). At the south field's west end: a bed of coals six cells long and three wide to cross from the west (COALS: a floor tagged 'hot': his
// feet on it, a foot snaps up and he hops, foot to foot, and a jump clears it); south-east of it, off the line he crosses on, a brazier (BRAZIER: a
// touch of it sets him on fire for three seconds, mover.burning, and he runs and cannot stop); and south of the bed a pool of deep water in a ring
// of sand, a second's run from the brazier, which puts him out. The engine hurts nobody: what a hop costs here is a tick and sparks, and no heart
const COALS = { c0: 4, c1: 9, r0: 29, r1: 31, stings: 0, t: 0 }, BRAZIER = { x: C(11.5), y: C(33), r: 5.5, secs: 3 }, POOL = { c0: 6, c1: 7, r0: 34, r1: 35 };
const EMBER = { base: '#3b2620', dark: '#23140f', light: '#f0702a' };   // the coals: dark, with live embers
E.SHAPES.pgBrazier = { parts: [['cyl', 'iron', [0, 0, 0], 2, 7], ['cyl', 'iron', [0, 0, 7], BRAZIER.r, 4], ['cyl', 'flame', [0, 0, 11], BRAZIER.r - 1.3, 1.5]] };   // a brazier: an iron bowl of fire on a foot
/** a step of the coals' station: the brazier's touch and the flames he trails while he burns (the tick and the sparks of a hop, and the steam where the water puts him out, are feel's) */
function coalsStep(dt) {
  const m = mover;
  if (!m.burning && !m.swimming && m.z < 16 && Math.hypot(m.x - BRAZIER.x, m.y - BRAZIER.y) < BRAZIER.r + m.r + 3) { m.burning = BRAZIER.secs; sfx('whoosh'); }
  const on = !!m.burning; if (on && (COALS.t += dt) > .07) { COALS.t = 0; game.particles.fire(m.x, m.y, m.z + 14, 2, { speed: 22 }); }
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
const LADDER_H = 64, LADDERS = [{ x: 34 * T + 4, y: C(23), h: LADDER_H, face: 0 }, { x: 38 * T - 4, y: C(23), h: LADDER_H, face: Math.PI }, { x: C(34), y: 8 * T + 4, h: 46, face: Math.PI / 2 }];   // (the third is the circuit's: up the terrace's south face, west of where he hops down from it)
/** the shape of a ladder so high (pgLadder<height>), made once */
const ladderMade = h => { if (!E.SHAPES['pgLadder' + h]) E.SHAPES['pgLadder' + h] = { parts: [['box', 'oak', [-5, 0, 0], [1.6, 1.6, h + 5]], ['box', 'oak', [5, 0, 0], [1.6, 1.6, h + 5]], ['box', 'oak', [-5, -2.4, h - 3], [1.4, 4.8, 1.4]], ['box', 'oak', [5, -2.4, h - 3], [1.4, 4.8, 1.4]],
  ...Array.from({ length: Math.floor(h / 8) }, (_, i) => ['box', 'oak', [0, 0, 8 * (i + 1) - .7], [10, 1.2, 1.4]])] }; };
for (const l of LADDERS) ladderMade(l.h);   // (written facing south, as a shape is: two rails a little over the top, a stand-off from each to the wall behind, and a rung every 8, where the engine has his hands and feet)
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
// ground is the strip south of it, DROP_X0 on east: no sail opens there (a press in the air is the landing's own), but for a leap off the cliff's top (offCliff)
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
let tufts = [], offCliff = false;   // (offCliff: the last ground he stood on was the cliff's top)

// THE CIRCUIT (the plan's bigger playground): one way round through the yard's north, with no menu, no load and no forced stop. Across the yard and over
// a fence; up a hill and off its crest into the pond; ashore where it is shallow; along to a ladder, up it and up onto the cliff's top; off the east end of
// that under the sail, to the stone step; along the slide's top, down it and off its lip; and home over the long hill. Nothing keeps him on it, counts
// it or times it. What shows the way is paint: CIRCUIT's arrows, each a line of points on the ground ([column, row]) with its head past the last, one
// where he cannot tell from the last where to go next (wayDraw; in the new version alone). The one ashore
// runs on well past the hill, whose crest hides its first half in the Brawler view: with its head alone past it, it read as the hill arrow's other end. Four things stand in the yard for it alone: the fence, the
// hill at the pond's corner, the rim along the cliff's back (yardRows) and the ladder up the terrace (LADDERS)
const CIRCUIT = [[[42, 18.7], [39.6, 17.9]], [[33.8, 15.5], [31.3, 14.7]], [[17.9, 11.8], [14.6, 11.2]],   // across the yard, to the fence; up the hill and off it
  [[14.4, 7], [19.4, 7.4]], [[24.4, 8.8], [26.9, 9.2]], [[34.6, 7.2], [34.8, 5]],   // ashore; along to the ladder; from the terrace up
  [[38.6, 2.5], [41.4, 2.5]], [[57.1, 2], [57.6, 2]], [[62.4, 2.2], [66.4, 2.2], [66.4, 3.7]],   // off the end of the cliff's top; from the step up; along the slide's top and down it
  [[64.4, 12.8], [61.8, 12.6]], [[46.8, 13.2], [45.4, 15.2]]].map(m => m.map(([c, r]) => [c * T, r * T]));   // and west, home
let way = null;   // (the arrows as they are painted, [{ x, y, z, P }]: wayMake, the first time they are drawn)
/** the circuit's arrows, each a band 5 wide and a head 14 wide. One on the flat is one piece. One on a top or a slope is cut at the edges of the cells it runs
 *  over, a piece a cell (x, y, z: the cell's middle and its top there; P: the shapes on it, their points [x, y, z]), since what lies on a cell must come after that cell and before whoever stands on it */
function wayMake() {
  const out = [], H = (x, y) => map.heightAt(x, y), cut = (P, i, at, s) => P.flatMap((p, k) => { const q = P[(k + 1) % P.length], a = (p[i] - at) * s, b = (q[i] - at) * s; return (a >= 0 ? [p] : []).concat(a * b < 0 ? [p.map((v, j) => v + (q[j] - v) * a / (a - b))] : []); });   // (a shape cut off at a line: what is on its s side)
  for (const M of CIRCUIT) {
    const S = M.map(([x, y], i) => { const e = i === M.length - 1, p = e ? M[i - 1] : [x, y], [x1, y1] = e ? [x, y] : M[i + 1], l = Math.hypot(x1 - p[0], y1 - p[1]), c = (x1 - p[0]) / l, n = (y1 - p[1]) / l, k = e ? 7 : 2.5;   // (a band from each point to the next, and the head from the last)
      return e ? [[x - n * k, y + c * k], [x + c * 9, y + n * 9], [x + n * k, y - c * k]] : [[x - n * k, y + c * k], [x1 - n * k, y1 + c * k], [x1 + n * k, y1 - c * k], [x + n * k, y - c * k]]; });
    if (M.every(([x, y]) => H(x, y) < .5)) { out.push({ x: M[0][0], y: M[0][1], z: 0, P: S.map(p => p.map(([x, y]) => [x, y, 0])) }); continue; }
    const at = k => { const v = S.flat().map(p => Math.floor(p[k] / T)); return [Math.min(...v), Math.max(...v)]; }, [c0, c1] = at(0), [r0, r1] = at(1);
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const x = c * T, y = r * T, P = S.map(p => cut(cut(cut(cut(p, 0, x, 1), 0, x + T, -1), 1, y, 1), 1, y + T, -1)).filter(p => p.length > 2);
      if (P.length) out.push({ x: x + 8, y: y + 8, z: H(x + 8, y + 8), P: P.map(p => p.map(([u, v]) => [u, v, H(Math.min(u, x + T - .01), Math.min(v, y + T - .01))])) });
    }
  }
  return out;
}
/** the circuit's arrows, pale over a dark edge, lying on whatever is under them */
function wayDraw(r) {
  for (const A of way = way || wayMake()) {
    if (!r.visible(A.x, A.y, A.z, 70, 60, 60)) continue;
    const f = g => { for (const [d, col] of [[1, '#3c4a30'], [0, '#f2e8c0']]) for (const p of A.P) E.px.poly(g, p.map(q => { const [X, Y] = r.w(...q); return [Math.round(X), Math.round(Y) + d]; }), col); };
    if (A.z > .5) r.queue(A.x, A.y, A.z - .9, f, { noInfo: true, bias: -T }); else r.decal(f);   // (just over its own cell, as the renderer lifts what stands on one, and no further)
  }
}

/* =====================================================================================
 * THE SOUTH SIDE: the grounds south of the lane (GROUNDS), each a section of its own: its places, its shapes (E.SHAPES) and its state, and
 * what the yard calls on it, by name, where it has one (south). The house, the street, the range and the cottage say each hook for themselves; the farm, the fair, the row and the ring are
 * made of stations, a block each (GROUNDS OF STATIONS, next):
 *   rows(fill)          its walls and floors into the yard's map, by the legend's letters: fill(c0, r0, c1, r1, letter)
 *   enter()             the yard opens: its things placed (map.solid, map.fixture), its state new, and how each thing of its own is used (useHow.set)
 *   reset(id)           he has just been put at the reset point id: what that station needs back in its place
 *   step(dt, I)         each step of the new version, before his body's: what moves is moved, what is worked is worked, what he rides is driven
 *   after(dt, I)        each step, after his body's: people bumped, blows struck, what he has just done
 *   still(dt)           each step of the yard as in the game: what stands there only stands
 *   held()              the thing he is busy with that the use button ends (a seat he is on, a book he reads), else null
 *   usable(out, free, full)  pushes onto out what the use button could take now; free: a person's hands, and nothing in them; full: a person's hands
 *                       with a thing in them (what a free hand or a shoulder still works: the engine's HANDS FULL)
 *   use(thing)          the use button pressed on a thing: true when it was this ground's, and done
 *   targets()           what the lock button may face him to, beside the slimes: the same objects each time ({ x, y, z, h })
 *   mark(way)           the mark his arrow goes for as he aims that way (radians; null: the way he faces), a thing ({ x, y, z, h }), or null
 *   struck(arrow)       an arrow in its flight: true when it has met a thing of this ground's (which then says what becomes of it)
 *   strikes()           the attack button is this ground's just now (a dance's shout: its step has taken the press, I.suppress('attack')): the word it is to say, a line button.<word> and hint.<word>
 *   people()            who stands and walks there ({ x, y, z }): a ride stops for them
 *   parked()            what stands there for people to walk round, though it is driven about ({ x, y, a, v, sol: its solid })
 *   goods()             what it has to carry and to throw (E.Body)
 *   notice()            what his head turns to as he comes by
 *   hooks()             what his hook can bite there (THE HOOK, in the gorge)
 *   state()             words of his figure's state, over the body's own ({ lookAt }), or null. Every ground is asked, wherever he is, and their words are laid together, a later ground's over
 *                       an earlier's (their order: GROUNDS), so on a seat a station's own hold over the range's { sheathe: true }
 *   how()               while he is busy with a thing the use button ends: the line that says how it is worked (its id), kept over the prompt, or null
 *   bias(r)             how much nearer the camera he is drawn than where he stands (he sits in the middle of what he rides), or 0
 *   words(mover)        the band's words and the risen ones (flag, say)
 *   draw(r)             what the map's solids do not draw
 *   info()              for a test: PG.ground('house')
 * Each ground's rows in the yard's lists stand under its own comment there: YARD_TYPES (its numbers: 50s, 60s, 70s), YARD_LEGEND, YARD_FLOORS,
 * HOWTO, YARD_SIGNS, YARD_SPOTS
 * ===================================================================================== */

/* ---- grounds of stations: the farm, the fair, the row and the ring (docs/HANDOFF-HANDS.md, G2). Whoever builds there writes one block a station and touches no list:
 *   station('ring', 'thrower', {      a station of the ring's, in the ring's section, under the line that names your package
 *     spot: [x, y, z, way],           its reset point: where its address (#playground/yard/<hero>/new/thrower), Y and PG.spot stand him, facing it, two steps off what the use button works there (some 34): its
 *                                     prompt would stand in the place of the how-to he comes to read
 *     sign: [x, y, high, reach],      its plate, and how near he is when its how-to lines show (3.5 cells where reach is left out). The row is S.plate: write to it and the plate goes with a thing that moves; S.plate[5] = true: it is not drawn
 *     howto: 2,                       how many how-to lines it has
 *     enter() { }, reset(id) { }, step(dt, I) { }, usable(out, free, full) { }, use(t) { }, draw(r) { }, info() { } ...   any hook of the list above, for this station alone
 *   });
 * Its words are lines (93-playground.lines.json): playground.sign.thrower (24 letters at the most), playground.howto.yard.thrower.1 and .2 (one alone: playground.howto.yard.thrower), and what
 * it says and asks (say.*, now.*, prompt.*). Two builders at once: each package has a line of its own at the end of its ground's section, to write under, and it names the line of the words after
 * which its own go, in each of that file's three lists (where that one is not in max, after the last before it that is)
 * WHAT A HOOK ANSWERS  Those that do (enter, reset, step, after, still, usable, words, draw) are called on the ground and on every station, whatever they give back. Those that are asked
 *   (held, use, mark, struck, strikes, how, bias) go on to the first that answers. state()'s answers are laid together (with the other grounds' too: on foot, on a seat, on a knee), the lists (targets, people, parked, goods, notice, hooks) joined, and
 *   info() stands under the station's name: PG.ground('ring').thrower
 * ASLEEP  Further than NEAR from its cells a ground sleeps: rows, enter and reset are called, and draw while it is on the screen, and nothing else, so what is in it is not stepped,
 *   posed or asked. busy() true keeps it awake: a thing of it in his hands, a ride of it under him. sleep() is called once as it falls asleep (a sound that goes on, a thing in flight)
 * AS IN THE GAME  still(dt) is called in place of step and after: what stands there only stands, but for what a foot on it does (the row's plates). turned(v), awake or not, as the yard opens in a
 *   version and as G turns it to the other ('new', 'game'): what stands there in one of them alone
 * ---- */
const NEAR = 13 * T, STATIONS = [], NONE = [], DOES = ['enter', 'reset', 'turned', 'usable', 'words', 'after'], ASKS = ['held', 'use', 'mark', 'struck', 'strikes', 'how', 'bias'], JOINS = ['targets', 'people', 'parked', 'goods', 'notice', 'hooks'];
/** a ground of stations: K its cells ({ c0, r0, c1, r1 }), own the hooks that are the ground's own (its walls and floors, what stands there for no station). GROUNDS[id] is made of them */
function newGround(id, K, own) {
  const all = [own], by = {}, of = h => by[h] || (by[h] = all.filter(q => q[h])), run = (h, a) => { for (const q of of(h)) q[h](...a); }, G = GROUNDS[id];
  const near = () => (mover.x > K.c0 * T - NEAR && mover.x < (K.c1 + 1) * T + NEAR && mover.y > K.r0 * T - NEAR && mover.y < (K.r1 + 1) * T + NEAR) || of('busy').some(q => q.busy());
  const wake = () => { const was = G.awake; G.awake = near(); if (was && !G.awake) run('sleep', NONE); return G.awake; };
  Object.assign(G, { cells: K, awake: false, add: (name, S) => { all.push(S); S.id = name; for (const h in by) delete by[h]; },
    rows: fill => run('rows', [fill]), step: (dt, I) => { if (wake()) run('step', [dt, I]); }, still: dt => { if (wake()) run('still', [dt]); }, draw: r => { if (onScreen(r, K)) run('draw', [r]); },
    sleep: () => { if (G.awake) { G.awake = false; run('sleep', NONE); } },   // (as the yard is left)
    state: () => { let s = null; if (G.awake) for (const q of of('state')) { const v = q.state(); if (v) s = Object.assign(s || {}, v); } return s; },
    info: () => { const o = { awake: G.awake }; for (const q of of('info')) if (q.id) o[q.id] = q.info(); else Object.assign(o, q.info()); return o; } });
  for (const h of DOES) G[h] = (...a) => { if (G.awake || h === 'enter' || h === 'reset' || h === 'turned') run(h, a); };
  for (const h of ASKS) G[h] = (...a) => { if (G.awake) for (const q of of(h)) { const v = q[h](...a); if (v) return v; } return undefined; };
  for (const h of JOINS) G[h] = () => (G.awake ? of(h).flatMap(q => q[h]() || NONE) : NONE);
}
/** a station of a ground: its block, as above. Its reset point, its plate and its how-to lines are put with the others' (after YARD_SPOTS). -> S */
function station(ground, id, S) { S.ground = ground; GROUNDS[ground].add(id, S); if (S.howto) HOWTO.yard[id] = S.howto; STATIONS.push(S); return S; }
/** is any of a ground's cells on the screen (or in the viewport being drawn), with what stands on them */
function onScreen(r, K) {
  const x0 = K.c0 * T, x1 = (K.c1 + 1) * T, y0 = K.r0 * T, y1 = (K.r1 + 1) * T, P = [r.w(x0, y0), r.w(x1, y0), r.w(x1, y1), r.w(x0, y1)], v = r.viewport || { x: 0, y: 0, w: r.bw, h: r.bh }, X = P.map(p => p[0]), Y = P.map(p => p[1]);
  return Math.min(...X) < v.x + v.w + 30 && Math.max(...X) > v.x - 30 && Math.min(...Y) < v.y + v.h + 90 && Math.max(...Y) > v.y - 30;
}
/* WALKED UP TO  The last steps (THE LAST STEPS, below), for whatever a station has. A prompt comes up further off than his hands reach, and a press on it is never lost: goDo takes him
 * the rest of the way at a walk, straight at it, and does it there. Whether that would end well canGoDo says beforehand, for the station's usable: what is on the far side of a fence, a wall or a table is near him
 * and out of his reach (the trough, a step beyond the paddock's fence), and a prompt for it is a press for nothing. Both are given the same two, each asked of a body b: his, or his as it would stand further on
 *   const to = () => [t.x, t.y], near = b => t.within(b);                                        // where he goes, and is he near enough to do it
 *   usable(out, free) { if (free && canGoDo(to, near)) out.push(t); },
 *   use(q) { if (q !== t) return false; goDo(to, near, () => mover.operate(t)); return true; }   // (a reach of his hand: turnTo(x, y) with it)
 * It ends as its time is up or before a drop (a bump says so), in an action, off his feet, on a seat, or with the stick pushed anew (one held since before the press waits). One at a time: the last asked */
let errand = null;
/** to: b => [x, y], where he goes; can: b => is he near enough (asked at once, and then at every step); then: what he does there; time: how long it may take him */
function goDo(to, can, then, time = 1.4) { errand = null; if (can(mover)) then(); else errand = { to, can, then, t: time, stick: pushed() }; }
let turning = null;
/** he turns to a point as his hand goes to it (called with the reach): over a fifth of a second, not in one step */
const turnTo = (x, y) => { turning = { x, y, t: .3 }; };
function errandStep(dt) {
  if (turning) { mover.facing = E.approachAng(mover.facing, Math.atan2(turning.y - mover.y, turning.x - mover.x), dt * 9); if ((turning.t -= dt) <= 0 || mover.action || !mover.onGround) turning = null; }
  const w = errand; if (!w) return; w.t -= dt; if (!pushed()) w.stick = false;
  if (mover.action || mover.seated || !mover.onGround || (pushed() && !w.stick)) errand = null;
  else if (w.can(mover)) { errand = null; w.then(); } else if (w.t <= 0 || !stepTo(w.to(mover))) { errand = null; sfx('bump'); }
}
/** would goDo end well from where he stands? The same walk gone through ahead of him, by the map alone, in steps shorter than he is wide: straight at it, along what is in his way where that lets him by, until he is
 *  near enough (true), or stopped, before a drop, or out of time. What is further off than the use button reaches, by his size and his speed, is not looked into (each look is a tenth of a step's work). It is asked of him as he would stand
 *  there: a fixture is within reach of a runner from further off (the engine's lead, by his speed), whatever stands in between, and he slows to a walk */
function canGoDo(to, can, time = 1.4) {
  const q = to(mover), m = mover, at = { vx: { value: 0 }, vy: { value: 0 } }; if (can(Object.create(m, at))) return true; if (Math.hypot(q[0] - m.x, q[1] - m.y) > 24 * Math.max(1, m.size || 1) + .2 * Math.hypot(m.vx, m.vy)) return false;
  const b = Object.create(m, { x: { value: m.x, writable: true }, y: { value: m.y, writable: true }, ...at }), c = { x: m.x, y: m.y, z: m.z, r: m.r, step: m.step, h: m.h }, l = Math.min(3, m.r);   // (b: him, further on, for whoever asks; c: his round body, for the map)
  for (let left = STEP_V * time; left > 0; left -= l) {
    const [x, y] = to(b), dx = x - c.x, dy = y - c.y, d = Math.hypot(dx, dy); if (d < .5 || noWay(c, dx / d, dy / d)) return false;
    c.x += dx / d * Math.min(l, d); c.y += dy / d * Math.min(l, d); map.collide(c); if (Math.hypot(c.x - b.x, c.y - b.y) < l * .15) return false;
    b.x = c.x; b.y = c.y; if (can(b)) return true;
  }
  return false;
}
/* A PLACE TO SIT  seatsAt(() => list) is the hooks of a set of seats, for a station to be made of: station('fair', 'benches', Object.assign(seatsAt(() => benches), { sign, spot, howto, enter() { ... } })).
 * Each is an E.seat that newSeat has made (in enter): walked up to and sat on by the use button, and got up from by it, by a jump, and by a push of the stick once he sits */
/** a seat for him: on, the solid it is a part of; o: E.seat's own (at, legs, front, facing, out ...); prompt: the line that offers it (playground.prompt.<prompt>) */
const newSeat = (on, o, prompt = 'sit') => { const S = E.seat(Object.assign({ on, front: true, legs: 8.5 }, o)); useHow.set(S, { kind: 'seat', range: 22, id: () => (sitsOn(S) ? 'get_up' : prompt), word: () => (sitsOn(S) ? 'get_up' : null) }); return S; };
const seatsAt = list => {
  const mine = () => (mover && mover.seated && list().includes(mover.seated) ? mover.seated : null), on = () => mine() && !mover.seating;
  return {
    step() { for (const S of list()) if (S.rider && S.rider !== mover) S.rider = null; if (mine() && !person(yrig) && (!mover.seating || mover.seating === 'walk') && !mover.stand()) mover.respawn(); },   // (a body the yard has put away sits on nothing; and another hero, no person's body, gets up)
    after(dt, I) { const m = I.move(); if (on() && Math.hypot(m[0], m[1]) > .7) { if ((this.pushT = (this.pushT || 0) + dt) > .25) { this.pushT = 0; mover.stand(); } } else this.pushT = 0; },
    busy: () => !!mine(), held() { const S = mine(); return S && mover.seating !== 'out' ? S : null; },
    usable(out, free) { if (free) for (const S of list()) if (!S.rider) out.push(S); },
    use(t) { if (!list().includes(t)) return false; if (mover.seated === t) { if (sitsOn(t)) mover.stand(); } else if (mover.sit(t, { reach: 64 * Math.max(1, mover.size || 1) })) { gest = null; blade.cancel(); sfx('pickup'); } else sfx('bump'); return true; },
    state: () => (mine() ? { sheathe: true } : null),
    bias(r) { const S = PS.version === 'new' && mine(); if (!S || onWay()) return 0; const own = r.view.order(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)); return Math.max(0, r.view.order(S.on.px, S.on.py, 0) + .006 - own); },   // (drawn over what he sits on, as a rider over his ride)
    words() { flag(on(), 'sat', on() ? W('now.sitting') : ''); }
  };
};
/* ---- racks (docs/HANDOFF-HANDS.md: how he readies a thing). What is in no quick slot lies on a rack at its station and is his until he readies another thing. A rack is a place with pegs, and
 * says nothing of what hangs there: a thing says that for itself (THINGS: rack and peg), so whoever brings one writes his own block and no list.
 *   RACKS.arms = { at: [x, y, z], facing, shape: 'pgLongRack', params, pegs: [[along, out, up], ...] }
 *     shape   the rack itself, an E.SHAPES, a solid of the map's: it faces the way of facing (radians; south where it is left out)
 *     pegs    where a thing's shape stands on it or hangs from it, points of the shape's own place: along it (to its left hand, as one stands before it: +x as the shape is written), out toward him, up. A thing is outside the rack's
 *             foot or on its top (as the engine sorts it: one within the foot, lower than the top, goes behind the rack)
 *   At a peg the use button takes its thing (offered where he can get to it, canGoDo: not through a shed): his sword goes to its place, a hand to the peg, and it is his (his own reach, the engine's). What he had off a rack before goes back to its own. With it in
 *   his hands the same button at its peg hangs it back, and his hands are free; so does any slot, wherever he is. As in the game, and for a hero who is no person, all of it hangs there and nothing is offered.
 *   Taken pegs: arms 0 the club, 1 the second blade, 2 the shield, 3 the torch; guns 0 the crossbow, 1 the long gun; stone 0 the staff; music all five (0 a lute, 1 a pipe, 2 the bell, 3 a drum, 4 a horn); stand all three (a lantern, a flag, an umbrella); garden both (a can, a bag of seed); tools 0 the rake; bow 0 and balls 0 the range's
 * ---- */
const RACKS = {};
/** is a thing his now: taken off its rack, or out of its slot, and not put away */
const isHis = id => PS.version === 'new' && person(yrig) && !PS.away && PS.ready === id;
let taking = null;   // (his hand at a peg: the engine's reach, for as long as it lasts)
/** his hand is wanted for a blow or a guard: it leaves the peg, with what is his by then. awaits: it is still on its way to a thing, and an attack pressed now is that thing's, the moment it is his (pressAgain) */
const leavePeg = () => { if (taking && !taking.done) taking.cancel(); }, awaits = () => !!taking && !taking.done && taking.beat === 'in' && !taking.o.back;
/** the racks and what hangs on them, as the yard opens */
function racksEnter() {
  taking = null; for (const id in RACKS) { const K = RACKS[id]; K.sol = map.solid(K.shape, K.at[0], K.at[1], K.at[2] || 0, { facing: K.facing === undefined ? Math.PI / 2 : K.facing, params: K.params }); }
  for (const id in THINGS) { const D = THINGS[id], K = RACKS[D.rack]; if (!K) continue;
    const p = E.pointOn(K.sol, K.pegs[D.peg || 0]); D.at = { x: p[0], y: p[1], z: K.sol.z, up: p[2] - K.sol.z, thing: id }; useHow.set(D.at, { kind: 'pickup', range: 17, id: () => (isHis(id) ? 'hang_back' : id), word: () => (isHis(id) ? 'put_down' : null) }); }
}
/** the attack button of an input pressed anew on the next step, and held on where it is held: what was pressed a moment too soon */
function pressAgain(I) { const c = 'Act:attack', d = I.lastDevice; if (I.held.has(c)) { I.release(c); I.press(c); I.lastDevice = d; } else I.tap('attack'); }   // (a finger holds the button by that code, a key by its own) (not words: an input's code)
/** how high over its rack's foot a thing is taken by */
const gripOf = D => (D.grip === undefined ? D.at.up + 6 : D.grip);
/** is a body near enough to a thing on its peg for its hand to be on it: its arm's length by its size, and no nearer than a table or a basket's corner lets it come; and not from under a bank too high for it */
const byPeg = D => b => Math.hypot(D.at.x - b.x, D.at.y - b.y) < 6.8 + 6.5 * (b.size || 1) && D.at.z + gripOf(D) - b.z < 8 + 20 * (b.size || 1);
/** the peg nearest him of each rack near him, of those he can get to, for the use button (free: a person's hands, nothing in them): a heap is offered while it is not his, and nothing asks him to put one of it back */
function racksUsable(out, free) {
  if (!free || (taking && !taking.done && taking.beat !== 'out')) return; const near = {};   // (his hand coming away from one peg may go to the next)
  for (const id in THINGS) { const D = THINGS[id], t = D.at; if (!t || (D.heap && isHis(id))) continue; const d = Math.hypot(t.x - mover.x, t.y - mover.y); if (!(near[D.rack] && near[D.rack].d <= d) && canGoDo(() => [t.x, t.y], byPeg(D))) near[D.rack] = { d, at: t }; }
  for (const k in near) out.push(near[k].at);
}
/** the use button at a peg: true when it was one, and done */
function racksUse(t) {
  const id = t && t.thing, D = id && THINGS[id]; if (!D || D.at !== t) return false;
  const back = isHis(id), at = () => [t.x, t.y, t.z + gripOf(D)];
  goDo(() => [t.x, t.y], byPeg(D), () => {
    if (blade.busy) blade.cancel(); gestQuit(); gest = null; leavePeg(); turnTo(t.x, t.y);
    taking = mover.reach(at, { thing: id, back, side: D.side < 0 ? -1 : 1, on: { take: A => { if (back) { PS.ready = 'sword'; setReady('away', true, 'say.put_back'); } else { setReady(id, true); if (A.o.press) pressAgain(A.o.press); } } } }); if (!taking) sfx('bump');
  }); return true;
}
/** what hangs on the racks: each thing at its peg while it is nobody's, on the figures' scale in a steep view, as the rack is drawn */
function racksDraw(r) {
  const tall = MOV_tall(r.view);
  for (const id in THINGS) { const D = THINGS[id], K = D.at && RACKS[D.rack]; if (!K || !(D.shape || D.hung) || isHis(id) || (D.both && PS.away && PS.ready === id && PS.version === 'new') || !r.visible(D.at.x, D.at.y, D.at.z, 60, 60, 60)) continue;
    if (D.hung) { D.hung(r, D.at.x, D.at.y, D.at.z, tall); continue; }
    r.shape(D.shape, D.at.x, D.at.y, D.at.z + D.at.up * tall, { facing: (K.facing === undefined ? Math.PI / 2 : K.facing) + (D.turn || 0), shadow: false }); }
}

/* ---- the house: hand work (the plan's F7), doors (F8), setting down (F9), reading and examining (H4), kneeling to work (H5) ---- */
// Four rooms off a passage that runs from the lane to the garden behind the house (HOUSE). Its north and west walls stand up behind the rooms and its south
// front is drawn low, so he works at what stands against the north and the west walls, in front of it as the camera looks, and comes to the doors of the front from the garden:
//   the workshop    west of the passage. Seven things worked by hand, each with something of its own that answers: the button rings the bell, the switch
//                   lights the lamp, the valve fills the tub, the crank hoists the sack in three windings (held, it goes on), the drawer has the key in it,
//                   the lock on its post opens the safe, and the floor plate puffs the grate
//   the doors       into the workshop from the garden one to push, or to burst at a sprint; into it from the passage one that slides; into the study one
//                   that opens toward him, to pull; into the store one that is locked, for the drawer's key. A fenced corner of the garden has a gate, and in it a hatch over a cellar
//   the study       a book on a stand, which he takes and reads, walking too (a line of it at a time over him), and an idol he holds up and turns
//   the store       a parcel, a jug and a cask, and a table (16 high) and a shelf (24) to set them down on: the cask, in both arms, is too heavy for the shelf.
//                   Before either with his hands full the use button is the setting down, whatever it is elsewhere (held: surface)
//   the garden      a traveller who is hurt, a cold fire and a locked coffer: he goes down on a knee to each and works until it is done (a bar over him). The
//                   stick gets him up, and what was done stays done; each is to be done again a while after
// The study and the store are one way round (no door between them), and the passage is open at both ends: nobody is shut out for want of a key. A door is
// any body's to open, a person's or not (the rest is a person's); as in the game, where the hero has no hand for one, they all stand open
const HM = { push: [96, 792], slide: [200, 752], pull: [288, 792], locked: [352, 792], gate: [328, 854], hatch: [380, 852], hurt: [214, 852], fire: [158, 856], coffer: [270, 856], table: [374, 714], shelf: [412, 711], plate: [166, 750], grate: [166, 733], bell: [49, 724], lamp: [49, 766], drawers: [134, 711] };
const HOUSE_PAGES = 3, HOUSE_GEAR = [{ id: 'parcel', at: [374, 741], r: 5, h: 8, shape: 'pgParcel' }, { id: 'jug', at: [395, 741], r: 3, h: 8, carry: 'hand', shape: 'pgJug' }, { id: 'cask', at: [417, 741], r: 6, h: 12, carry: 'arms', shape: 'pgCask' }];   // (what the store has to carry: over his head, in one hand, in both arms: the engine's carry, section 19j)
const HOUSE_WORK = [{ id: 'hurt', at: HM.hurt, r: 4, secs: 3, back: 12 }, { id: 'fire', at: HM.fire, r: 6, secs: 2, back: 14 }, { id: 'coffer', at: HM.coffer, hx: 8, hy: 5, secs: 2.6, back: 9 }];   // (what he kneels to: how far it reaches, the seconds of work in it, and how long after it is done it is to be done again)
const TRIG = Object.assign({}, VRIG, { outfit: 'tunic', hat: null, colors: { skin: '#e0a878', hair: '#b0522a', cloth: '#5a7aa8', pants: '#5a4a3a', boot: '#3a2a20', belt: '#2a2420' } });   // the traveller who is hurt
E.SHAPES.pgTub = { params: { w: 0, on: 0 }, mats: { w: '#58aee0', f: '#bfe6ff' }, foot: [-8, -8, 8, 8], make: ({ w, on }) => [['lathe', 'oak', [0, 0, 0], [[7, 0], [8, 9], [6.8, 9], [6.2, 1.5]]], ['cyl', 'iron', [0, 0, 3], 7.9, .9], ['cyl', w ? 'w' : 'walnut', [0, 0, 1 + 1.6 * w], 6.5, .5],   // a tub under a spout from the wall: w: how full, in quarters; on: the water runs
  ['box', 'iron', [0, -7, 18], [2.4, 7, 2.4]], ...(on ? [['cyl', 'f', [0, -2.6, 1 + 1.6 * w], 1, 17 - 1.6 * w]] : [])] };
E.SHAPES.pgHoist = { params: { t: 0 }, foot: [-5, -4, 5, 5], make: ({ t }) => [['box', 'oak', [0, -4, 0], [3, 3, 42]], ['box', 'oak', [0, .5, 40], [3, 12, 3]], ['cyl', 'iron', [-1, 3, 37.5], 1.8, 2, { rot: [0, 90, 0] }], ['cyl', 'burlap', [0, 3, 12 + 22 * t], .5, 26 - 22 * t],   // a post with an arm, and a sack on its rope: t: how far up it has been wound
  ['ball', 'burlap', [0, 3, 6 + 22 * t], 5, { sz: 1.1 }], ['cyl', 'walnut', [0, 3, 10.6 + 22 * t], 1.6, 1.2], ['box', 'burlap', [13, -1, 17], [.8, .8, 26], { rot: [0, -30, 0] }]] };
E.SHAPES.pgSafe = { params: { t: 0 }, foot: [-7, -4, 7, 4], make: ({ t }) => [['box', 'iron', [0, -.5, 0], [14, 7, 17]], ['box', '#15121c', [0, 3, 2], [10, .4, 12]], ...(t > .4 ? [['box', 'gold', [-1.5, 3.4, 2], [5, 1.2, 2.4]], ['box', 'gold', [1.8, 3.4, 2], [2.6, 1.2, 4.4]]] : []),   // the safe beside the lock: t: its door, open
  ['group', [-5.5, 3.4, 0], 115 * t, [['box', 'steel', [5.5, .4, 1.5], [11, 1, 13]], ['cyl', 'gold', [8, 1, 8], 1.4, .8, { rot: [-90, 0, 0] }]]]] };
E.SHAPES.pgGrate = { parts: [['box', 'iron', [0, 0, 0], [15, 11, .5]], ['row', 5, [2.6, 0, 0], ['box', '#15121c', [0, 0, .5], [1.2, 9, .1]]]] };   // the grate in the floor the plate blows through
E.SHAPES.pgBell = { params: { a: 0 }, make: ({ a }) => [['box', 'walnut', [0, 0, 30], [2.4, 2.4, 2.4]], ['box', 'walnut', [0, 3.5, 31], [2, 6, 1.4]], ['group', [0, 5, 31], [0, a, 0], [['cyl', 'gold', [0, 0, -6.4], 3.4, 4.2, { r2: 1.7 }], ['cyl', 'gold', [0, 0, -2.4], 1.6, 1.4], ['ball', 'iron', [0, 0, -6.8], 1]]]] };   // the bell on the wall: a: how far over it has swung, in degrees
const lampShape = on => ({ mats: { g: on ? { color: '#ffd878', glow: 1 } : '#5a6270' }, ...(on ? { lights: [[0, 4.5, 26, '#ffc860', 60]] } : null), parts: [['box', 'iron', [0, .5, 25], [2.4, 1.4, 6]], ['box', 'iron', [0, 2.6, 30], [1.4, 5, 1.2]], ['cyl', 'iron', [0, 4.6, 29.4], 2.6, 1.2], ['cyl', 'g', [0, 4.6, 24.4], 2.3, 5], ['cyl', 'iron', [0, 4.6, 23.4], 2.6, 1]] });
E.SHAPES.pgLampOff = lampShape(false); E.SHAPES.pgLampOn = lampShape(true);   // the lamp on the wall
E.SHAPES.pgIronDoor = { foot: [0, -1, 16, 1], parts: [['box', 'walnut', [8, 0, 0], [16, 2, 30]], ['mirror', 'y', ['row', 3, [0, 0, 10], ['box', 'iron', [8, 1.2, 3.5], [16, .6, 2.2]]]], ['mirror', 'y', ['box', 'gold', [13.4, 1.6, 8.5], [4, .8, 7]]], ['mirror', 'y', ['box', '#15121c', [13.4, 2.1, 10], [1.2, .4, 2.6]]], ['mirror', 'y', ['box', 'iron', [13.6, 1.8, 16], [1.5, 1.4, 1.5]]]] };   // the locked door: banded with iron, a keyhole in a gold plate on each face
E.FIXTURES.pgIronDoor = Object.assign({}, E.FIXTURES.door, { hand: [13.6, 0, 16.5], keyhole: [13.4, 0, 11] });
E.SHAPES.pgFence = { params: { n: 1 }, make: ({ n }) => [['row', n, [16, 0, 0], ['use', 'fence', [0, 0, 0]]]] };   // a run of the engine's fence, n lengths of it, placed by its middle
E.SHAPES.pgStand = { params: { book: 1 }, foot: [-5, -3.5, 5, 4], mats: { p: '#f2e8cc', c: '#8a3030' }, make: ({ book }) => [['cyl', 'walnut', [0, 0, 0], 4, 1.4], ['cyl', 'walnut', [0, 0, 1.4], 1.3, 12], ['group', [0, 0, 13.4], [24, 0, 0], [['box', 'walnut', [0, 0, 0], [12, 8, 1.2]], ['box', 'walnut', [0, 4, .6], [12, .8, 1.6]],   // a reading stand, its top tipped to the reader, and the book open on it
  ...(book ? [['box', 'c', [0, 0, 1.2], [11, 7, .5]], ['mirror', 'x', ['box', 'p', [2.6, 0, 1.7], [4.8, 6.2, .8]]], ['mirror', 'x', ['row', 4, [0, 1.3, 0], ['box', '#9a8a70', [2.6, 0, 2.5], [3.4, .4, .1]]]]] : [])]]] };
const IDOL = [['cyl', 'i', [0, 0, 0], 2.1, 1], ['cyl', 'i', [0, 0, 1], 1.3, 2.6, { r2: 1.8 }], ['ball', 'i', [0, 0, 5.2], 1.8], ['mirror', 'x', ['box', 'i', [2, 0, 2.2], [.9, .9, 2.4]]], ['mirror', 'x', ['box', 'e', [.8, 1.5, 5], [.8, .6, .8]]]];   // (a little gold idol with red eyes)
E.SHAPES.pgIdol = { mats: { i: 'gold', e: '#d83040' }, parts: IDOL };
E.SHAPES.pgPlinth = { params: { idol: 1 }, foot: [-4.5, -4.5, 4.5, 4.5], mats: { i: 'gold', e: '#d83040' }, make: ({ idol }) => [['box', 'granite', [0, 0, 0], [9, 9, 2]], ['cyl', 'granite', [0, 0, 2], 3.2, 9], ['box', 'granite', [0, 0, 11], [8, 8, 1.6]], ...(idol ? [['group', [0, 0, 12.6], 0, IDOL]] : [])] };
Object.assign(E.FIXTURES, { pgStand: { way: 'press', hand: [0, 2.5, 16], range: 12, hold: .05, params: () => ({ book: hs && hs.out === 'book' ? 0 : 1 }) }, pgPlinth: { way: 'press', hand: [0, 1, 15.5], range: 12, hold: .05, params: () => ({ idol: hs && hs.out === 'idol' ? 0 : 1 }) } });   // (both taken by hand: worked as a button is, by what is on them; what each shows is what is not in his hands)
E.SHAPES.pgTable = { parts: [['box', 'oak', [0, 0, 13.5], [40, 14, 2.5]], ['mirror', 'xy', ['box', 'oak', [17.5, 4.8, 0], [2.4, 2.4, 13.5]]]] };   // the store's table, 16 high, with room for the parcel in its middle and the cask beside it
E.SHAPES.pgRack = { parts: [['box', 'birch', [0, 0, 22.4], [30, 11, 1.6]], ['box', 'birch', [0, 0, 10.5], [28, 10, 1.4]], ['mirror', 'xy', ['box', 'walnut', [14, 4.6, 0], [1.8, 1.8, 22.4]]], ['use', 'jar', [-8, 0, 11.9], { scale: .8 }], ['use', 'sack', [6, 0, 11.9], { scale: .6 }]] };   // and its shelf, 24 high, with something on the board under it
E.SHAPES.pgParcel = { mats: { p: '#c8a070', s: '#b8402e' }, parts: [['box', 'p', [0, 0, 0], [10, 8, 8]], ['box', 's', [0, 0, -.05], [1.4, 8.3, 8.3]], ['box', 's', [0, 0, -.05], [10.3, 1.4, 8.3]], ['ball', 's', [0, 0, 8.6], 1.3]] };   // a parcel tied with a red string
E.SHAPES.pgJug = { mats: { c: '#4a7ab0' }, parts: [['lathe', 'c', [0, 0, 0], [[1.6, 0], [2.9, 2.4], [2.6, 4.6], [1.3, 6], [1.7, 7.6]]], ['box', 'c', [3, 0, 3], [.9, .9, 3.2]]] };   // a blue jug
E.SHAPES.pgCask = { parts: [['lathe', 'oak', [0, 0, 0], [[4.8, 0], [6, 4], [6, 8], [4.8, 12]]], ['cyl', 'iron', [0, 0, 2.4], 5.8, 1], ['cyl', 'iron', [0, 0, 8.6], 5.9, 1], ['cyl', 'oak', [0, 0, 11], 4.6, .6]] };   // a cask
E.SHAPES.pgCoffer = { params: { t: 0 }, foot: [-8, -5, 8, 5], make: ({ t }) => [['box', 'walnut', [0, 0, 0], [16, 10, 7]], ['mirror', 'x', ['box', 'iron', [6, 0, 0], [1.6, 10.6, 7.3]]], ['box', 'iron', [0, 0, 0], [16.4, 10.4, 1]], ...(t ? [['box', 'gold', [0, 0, 6.6], [13, 7, 1]], ['ball', '#e04868', [-3, 1, 7.8], 1.3], ['ball', '#48c0e0', [3, 0, 7.8], 1.3]] : [['box', 'gold', [0, 5.3, 3.6], [3.4, 1.2, 4]], ['box', '#15121c', [0, 6, 4.6], [1, .3, 1.6]]]),   // the locked coffer: t: its lid, up
  ['group', [0, -5, 7], [100 * t, 0, 0], [['box', 'walnut', [0, 5, 0], [16, 10, 2.6]], ['mirror', 'x', ['box', 'iron', [6, 5, 0], [1.6, 10.6, 3]]]]]] };
E.SHAPES.pgCellar = { parts: [['box', '#0b0912', [0, 0, .62], [13, 13, .1]], ['mirror', 'x', ['box', 'oak', [3, 3.2, .74], [1.2, 6.4, .1]]], ['row', 3, [0, -2.2, 0], ['box', 'oak', [0, 5.2, .76], [6, .9, .1]]]] };   // what is under the hatch's lid: the dark, and the top of a ladder
let hs = null;   // the house as it stands: F its things worked by hand, by name, D the names of its doors, gear, works, and what he is doing with them (out: 'book' or 'idol', off its stand and in his hands)
const doorNames = ['push', 'slide', 'pull', 'locked', 'gate'];
/** which face of a swinging door his side is on: 1 its front, -1 its back; and whether working it now is a pull (the leaf goes toward him) or a push (the engine's rule, section 24: A door) */
const doorFace = F => { const a = E.pointOn(F.solid, [0, 0, 0]), b = E.pointOn(F.solid, [0, 1, 0]); return (mover.x - a[0]) * (b[0] - a[0]) + (mover.y - a[1]) * (b[1] - a[1]) < 0 ? -1 : 1; };
const doorPulls = F => { const f = doorFace(F), opens = F.to < .5, way = !opens || F.at > .02 ? F.swung : F.opens || -f; return (opens ? way : -way) === f; };
/* THE LAST STEPS  a prompt comes up as he runs at a thing, further off than his hands reach (his speed adds to the use button's reach), and a press on it
 * is never lost: he takes the last steps himself, at a walk, and then does it. What he is on his way to is hs.want in the house, cs.want in the cottage and
 * k.want in its kitchen, rideWant at the range, reachFor for a loose thing; each ends as its time is up, in an action, or with the stick pushed anew */
/** how far off he sets out for a thing at all: as far as any prompt shows at a sprint, by his size */
const wantFar = () => 44 * Math.max(1, mover.size || 1);
/** is there no going on that way (c, n: its cosine and sine) for a body b: a drop of `most` or deep water before it */
const noWay = (b, c, n, most = 8) => { const x = b.x + c * (b.r + 2), y = b.y + n * (b.r + 2), g = map.groundAt(x, y, 0, b.z); return b.z - g >= most || (g < 1 && map.floorAt(x, y) === 'deep'); };
const STEP_V = 55;   // (how fast he goes: a walk)
/** one step of the way there: false, and none taken, with no going on that way */
function stepTo([x, y], most = 8) {
  const dx = x - mover.x, dy = y - mover.y, d = Math.hypot(dx, dy) || 1; if (noWay(mover, dx / d, dy / d, most)) return false;
  mover.vx = dx / d * STEP_V; mover.vy = dy / d * STEP_V; return true;
}
/** he is on his way to nothing, and the bench's thing and its aim are gone: put back at a station, another hero, the other version */
const dropWants = () => { propOff(); showOff(); reachFor = rideWant = errand = turning = taking = null; if (hs) hs.want = null; if (cs) { cs.want = null; if (cs.k) cs.k.want = null; } };
/** can he work it: from where he stands (the engine's within), or from a step or two nearer (he takes them: hs.want). The prompt comes up as he walks at a thing, for his speed adds to his reach, and must not go out again as he stops */
const standIn = (F, up = 0) => {                                          // (up: as if he stood that much higher: overHead)
  const m = up ? Object.create(mover, { z: { value: mover.z + up } }) : mover; if (F.within(m)) return true;
  const dx = F.x - m.x, dy = F.y - m.y, d = Math.hypot(dx, dy), k = 1 - (14 * Math.min(1, m.size || 1) - (F.way === 'crank' || F.way === 'stamp' ? 3.5 : F.way === 'turn' ? 2.5 : 1.5)) / d;   // (as near as the engine's reach, 14 of his own units, asks, and a little nearer)
  return d < 21 && k > 0 && F.within(Object.create(m, { x: { value: m.x + dx * k }, y: { value: m.y + dy * k } }));
};
/** with his hands full could he work it at all (the engine's HANDS FULL, section 24)? With a light thing in one hand, all but a wheel and a lid; with both
 *  arms full, or a thing over his head, a door he would push. Empty-handed, anything */
const fullOk = F => { const H = mover.holding; if (!H) return true; if (mover.lifting) return false; return H.carry === 'hand' ? F.way !== 'turn' && F.way !== 'lift' && F.way !== 'part' : F.way === 'swing' && !F.locked && !doorPulls(F); };   // (a locked door is tried by a hand, which full arms have not)
/** half his size, some of them are over his head (the engine's reach goes by his size): offered all the same, and he is told */
const overHead = F => mover.size < 1 && !standIn(F) && standIn(F, 6);
/** the prompt's line for a thing worked by hand, as it stands (prompt.<id>) */
const workLine = F => {
  const n = hs.name.get(F), k = hs.key, open = F.to > .5;
  if (n === 'lock') return k ? (F.locked ? 'turn_key' : 'turn_back') : 'try_lock';
  if (n === 'locked' && F.locked) return k ? 'turn_key' : 'try_door';
  if (n === 'slide') return open ? 'slide_shut' : 'slide_open';
  if (n === 'hatch') return open ? 'lid_shut' : 'lid_open';
  if (doorNames.includes(n)) return (doorPulls(F) ? 'pull_' : 'push_') + (open ? 'shut' : 'open');
  return { button: 'press', switch: 'flip', valve: open ? 'valve_shut' : 'valve_open', crank: F.dir < 0 || F.to >= 1 ? (F.to <= 0 ? 'crank_up' : 'crank_down') : 'crank_up', drawers: open ? 'drawer_shut' : 'drawer_open', plate: 'stamp', book: 'read', idol: 'examine' }[n];
};
/** a point of a thing standing in the yard (world units) on the screen, as a shape is drawn: from its foot (bx, by, bz), in a steep view from the figures' own lower angle (yardDraw's atShape) */
const onShape = (r, b, p) => { const v = r.view.pitchDeg >= 70 ? E.charView(r.view) : r.view, o = r.w(b[0], b[1], b[2] || 0), q = v.p(p[0] - b[0], p[1] - b[1], p[2] - (b[2] || 0)); return [Math.round(o[0] + q[0]), Math.round(o[1] + q[1])]; };
/** and a point of his figure (its own place: ahead, right, up, as its joints are), from where he is drawn (yardDraw's bodyPt) */
const onHero = (r, p) => { const w = yrig.worldOffset(p), o = r.w(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)), q = (yrig.o.charView !== false ? E.charView(r.view) : r.view).p(w[0], w[1], w[2]); return [Math.round(o[0]) + q[0], Math.round(o[1] + (yrig.lowered || 0)) + q[1]]; };
/** the table or the shelf he would set what he carries on: before him, in his reach and with room on it (the engine's own rule, section 19y), or a few steps on (he walks up to it first, hs.want); or null */
function surfaceAhead() {
  for (const u of mover.holding ? [0, 4, 8] : []) { const p = mover.setDownSpot(u); if (p) return hs.tops.find(t => Math.abs(p[0] - t.x) <= t.hx && Math.abs(p[1] - t.y) <= t.hy) || null; }
  return null;
}
/** and sets it there */
const setIt = () => { if (mover.putDown()) { say(W('say.set_down')); sfx('select'); } };
/** is the stick pushed (a step he is told to take goes on under one held since before it) */
const pushed = () => Math.hypot(hs.stick[0], hs.stick[1]) > .5;
/** his hand on a thing: worked, with the key where he has it, at once or after a step nearer */
function workIt(F) {
  if (F.within(mover)) mover.operate(F, hs.key ? { key: true } : undefined);
  else hs.want = { F, t: .9, stick: pushed() };
}
/** down on a knee at a piece of work, from where he can reach it (workNear: how near; the traveller lies long, and nobody walks onto him), and on with what he had done of it */
const workNear = w => (w.id === 'hurt' ? 23 : 18) + Math.max(0, mover.r - 5), workAtIt = w => { hs.from = w.done; if (mover.kneelAt(w, { time: w.secs - w.done })) hs.at = w; };
/** a piece of work done: the traveller gets up (he is on his feet, and it is said so, once he is: step), the fire burns, the coffer is open */
function workDone(w) {
  w.done = w.secs; w.t = 0; if (w.id !== 'hurt') say(W('say.work.' + w.id));
  if (w.id === 'hurt') { w.up = new E.Action('getUp', { body: { x: w.x, y: w.y + w.fy, z: 0, facing: w.facing } }); sfx('powerup'); }
  else if (w.id === 'fire') { w.sol.shape = 'ed:campfire'; map.moveSolid(w.sol); sfx('whoosh'); game.particles.fire(w.x, w.y, 4, 4, { speed: 14 }); }
  else { sfx('chime'); game.particles.sparks ? game.particles.sparks(w.x, w.y, 10, 8) : null; }
}
/** and it is to be done again: he lies there, the fire is cold, the coffer is shut and locked */
function workAgain(w) { w.done = 0; w.t = 0; if (w.id === 'hurt') { w.up = null; w.wave = 0; } if (w.id === 'fire') { w.sol.shape = 'ed:ashes'; map.moveSolid(w.sol); } }
/** the house's things back as they were: those of a station (its reset point), or all */
function houseBack(id) {
  const F = hs.F, all = !id;
  if (all || id === 'handwork') { for (const k of ['button', 'switch', 'valve', 'crank', 'drawers', 'lock', 'plate']) F[k].set(0); F.lock.locked = true; F.crank.dir = F.valve.dir = 1; hs.key = false; hs.keyT = 0; hs.tub = 0; }
  for (const [s, ...ds] of [['door', 'push'], ['pull', 'pull'], ['slider', 'slide'], ['locked', 'locked'], ['gate', 'gate', 'hatch'], ['hatch', 'hatch']]) if (all || s === id) for (const d of ds) F[d].set(0);
  if (all || id === 'locked') F.locked.locked = true;
  if (all || id === 'setdown') for (const g of hs.gear) Object.assign(g, { x: g.home[0], y: g.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null, heldBy: null });
  if (all || id === 'kneel') hs.works.forEach(workAgain);
  hs.out = hs.next = hs.want = null; hs.turn = 0;
}
Object.assign(GROUNDS.house, {
  rows(fill) {
    const { c0, c1 } = HOUSE; fill(c0, 43, c1, 49, 'C'); fill(c0 + 1, 44, 11, 48, 'F'); fill(13, 43, 15, 49, 'F'); fill(17, 44, 20, 48, 'F'); fill(22, 44, c1 - 1, 48, 'F');   // the walls, and in them the workshop, the passage (open at both ends), the study and the store
    fill(6, 49, 6, 49, 'F'); fill(12, 47, 12, 47, 'F'); fill(18, 49, 18, 49, 'F'); fill(22, 49, 22, 49, 'F'); fill(21, 46, 21, 47, 'F');   // its doorways: to push, to slide, to pull, the locked one; and the open way from the study to the store
    fill(13, 40, 15, 42, '=');                                            // the path in from the lane
  },
  enter() {
    const S = Math.PI / 2, F = {};
    F.valve = map.fixture('valve', 78, 712, 0, { facing: S }); F.crank = map.fixture('crank', 108, 710, 0, { facing: S }); F.drawers = map.fixture('drawers', ...HM.drawers, 0, { facing: S }); F.lock = map.fixture('lock', 157, 711, 0, { facing: S });
    F.button = map.fixture('button', 54, HM.bell[1], 0, { facing: 0 }); F.switch = map.fixture('switch', 53, HM.lamp[1], 0, { facing: 0 }); F.plate = map.fixture('plate', ...HM.plate, 0, { facing: S });
    F.push = map.fixture('door', ...HM.push); F.slide = map.fixture('slider', ...HM.slide, 0, { facing: Math.PI }); F.pull = map.fixture('door', ...HM.pull, 0, { opens: 1 }); F.locked = map.fixture('pgIronDoor', ...HM.locked, 0, { locked: true });
    F.gate = map.fixture('gate', ...HM.gate, 0, { facing: Math.PI }); F.hatch = map.fixture('hatch', ...HM.hatch, 0, { facing: S }); hs = { F };
    F.book = map.fixture('pgStand', 284, 712, 0, { facing: S }); F.idol = map.fixture('pgPlinth', 324, 712, 0, { facing: S });
    map.solid('bookcase', 304, 709, 0); map.solid('pgGrate', ...HM.grate, 0);
    for (const [x, y, n, a] of [[376, 838, 6, S], [376, 886, 6, S], [424, 862, 3, 0], [328, 846, 1, 0], [328, 878, 1, 0]]) map.solid('pgFence', x, y, 0, { params: { n }, facing: a });   // the fenced corner: its north, south and east sides, and a length either side of its gate
    const tub = map.solid('pgTub', 59, 714, 0), hoist = map.solid('pgHoist', 92, 709, 0), safe = map.solid('pgSafe', 176, 709, 0), table = map.solid('pgTable', ...HM.table, 0), rack = map.solid('pgRack', ...HM.shelf, 0);
    Object.assign(hs, { name: new Map(Object.entries(F).map(([k, f]) => [f, k])), things: Object.values(F), tops: [table, rack], safe, tubS: tub, hoist, tub: 0, safeK: 0, bell: 0, key: false, keyT: 0, t: 0, out: null, next: null, want: null, stick: [0, 0], turn: 0, page: 0, open: null,
      gear: HOUSE_GEAR.map(g => Object.assign(new E.Body({ x: g.at[0], y: g.at[1], r: g.r, gravity: 700, friction: 6 }), { h: g.h, carry: g.carry, id: g.id, shape: g.shape, home: g.at })),
      works: HOUSE_WORK.map(w => Object.assign({ x: w.at[0], y: w.at[1], z: 0, h: 8, done: 0, t: 0 }, w)) });
    const [hurt, fire, coffer] = hs.works; Object.assign(hurt, { fy: 8, facing: S, rig: new E.Humanoid(TRIG), up: null, wave: 0 }); fire.sol = map.solid('ed:ashes', fire.x, fire.y, 0); coffer.sol = map.solid('pgCoffer', coffer.x, coffer.y, 0);
    for (const f of hs.things) useHow.set(f, { kind: 'fixture', range: 21, id: f === F.book ? () => (hs.out === 'book' ? 'put_back' : 'read') : workLine, word: f === F.book ? () => (hs.out === 'book' ? 'close' : null) : null });   // (range: those out of his reach are not offered: usable asks each, standIn)
    for (const g of hs.gear) useHow.set(g, Object.assign({}, LOOSE, { range: 15 }));
    for (const w of hs.works) useHow.set(w, { kind: 'fixture', range: 14, arc: 1.2, id: () => (mover.kneeling === w ? 'get_up' : 'work.' + w.id), word: () => (mover.kneeling === w ? 'get_up' : null) });
    hs.lies = { x: hurt.x, y: hurt.y + hurt.fy, z: 0 }; hs.sights = [hurt, ...[F.book, F.idol].map(f => ({ x: f.x, y: f.y, z: 0, h: 16 }))];   // (what he gives a look as he comes by)
    for (const t of hs.tops) useHow.set(t, { kind: 'fixture', id: 'set_down', word: 'put_down' });
  },
  reset(id) { houseBack(id); for (const w of hs.works) if (w.up === 1 && id !== 'kneel') w.t = 0; },
  step(dt, I) {
    const F = hs.F, m = mover, was = {}; hs.t += dt; hs.stick = I.move(); for (const w of hs.works) if (w.done >= w.secs) w.t += dt;
    if (!hs.open && !inCells({ c0: HOUSE.c0 - 12, c1: HOUSE.c1 + 12, r0: HOUSE.r0 - 12, r1: HOUSE.r1 + 3 }, m) && !hs.gear.some(g => g.heldBy || !g.onGround)) return;   // (a dozen cells off and more, the house stands still: nothing in it moves with nobody by)
    if (hs.open) { for (const d of doorNames) if (Math.hypot(m.x - F[d].solid.px, m.y - F[d].solid.py) > 40) F[d].set(hs.open[d]); hs.open = null; }   // (back from the yard as in the game, where the doors all stood open: each as it was left, but for one he stands by)
    for (const d of doorNames) was[d] = F[d].at;
    for (const f of hs.things) if (f.user && f.user !== m) f.user = null;   // (the body that had it in hand is gone: he was put at a reset point, or is another hero's)
    for (const g of hs.gear) if (g.heldBy && g.heldBy !== m) { g.heldBy = null; g.thrown = null; }
    if (hs.want) {                                                       // the step or two to a thing he was told to work, or straight on to a top to set his load on (the way surfaceAhead asked), from a little too far off; the stick, pushed anew, takes him elsewhere
      if (!pushed()) hs.want.stick = false; const w = hs.want, q = w.F || w.gear || w.work || { x: m.x + Math.cos(m.facing) * 9, y: m.y + Math.sin(m.facing) * 9 }, dx = q.x - m.x, dy = q.y - m.y, d = Math.hypot(dx, dy) || 1, off = !m.onGround || m.action || d > wantFar() || (pushed() && !w.stick);
      w.t -= dt; if (off || w.t <= 0 || (w.gear && m.holding)) hs.want = null;
      else if (w.gear && m.take(w.gear)) { hs.want = null; sfx('pickup'); }
      else if (w.work && d < workNear(w.work)) { hs.want = null; workAtIt(w.work); }
      else if (w.F ? w.F.within(m) : w.top && m.setDownSpot()) { hs.want = null; if (w.F) workIt(w.F); else setIt(); }
      else if (!stepTo([q.x, q.y])) hs.want = null; }
    for (const f of hs.things) f.update(dt, f === F.plate ? [m, ...hs.gear] : [m]);   // (before the bodies: a hand is on what moves; a door takes a shoulder at a sprint, and the plate whoever stands on it)
    if (m.operating === F.crank && I.down('interact')) m.operate(F.crank);   // (the button held: he winds on)
    for (const f of hs.things) if (f.refused) { say(W('say.locked')); sfx('clang'); }
    for (const d of doorNames) { const f = F[d];
      if (f.barged) { say(W('say.burst')); sfx('crack'); game.shake(2); const p = E.pointOn(f.solid, [8, 0, 8]); game.particles.dust(p[0], p[1], 4, 8, { speed: 50 }); }
      else if (f.worked) { if (d === 'locked' && f.to < .5) { say(W('say.unlocked')); sfx('pickup'); } else sfx(d === 'slide' ? 'whoosh' : d === 'gate' ? 'clang' : 'bump'); }
      if (f.at !== was[d] && (f.at === 0 || f.at === 1)) sfx('thud'); }
    if (F.button.worked) { hs.bell = 1.6; say(W('say.bell')); sfx('chime'); }
    if (F.switch.changed) { say(W(F.switch.on ? 'say.lamp_on' : 'say.lamp_off')); sfx('select'); }
    if (F.valve.worked) { say(W(F.valve.to > .5 ? 'say.water_on' : 'say.water_off')); sfx('bump'); }
    if (F.crank.worked) sfx('clang'); if (F.crank.at === 1 && hs.up !== 1) say(W('say.hoisted')); hs.up = F.crank.at;
    if (F.drawers.worked) sfx('bump'); if (F.drawers.at === 1 && !hs.key) { hs.key = true; hs.keyT = .7; say(W('say.key')); sfx('pickup'); }   // (the drawer out: the key in it is his)
    if (F.lock.worked) { say(W(F.lock.locked ? 'say.locked_up' : 'say.unlocked')); sfx('pickup'); }
    if (F.hatch.worked) sfx('bump'); if (F.hatch.changed) { sfx('thud'); if (F.hatch.on) { say(W('say.cellar')); game.particles.dust(F.hatch.solid.px, F.hatch.solid.py, 2, 10, { speed: 24 }); } }
    if (F.plate.changed && F.plate.on) { say(W('say.puff')); sfx('whoosh'); game.particles.smoke(HM.grate[0], HM.grate[1], 2, 9); }
    hs.bell = Math.max(0, hs.bell - dt); hs.keyT = Math.max(0, hs.keyT - dt); hs.tub = E.approach(hs.tub, F.valve.at > .3 ? 4 : 0, dt * (F.valve.at > .3 ? 1.6 : .7)); hs.safeK = E.approach(hs.safeK, F.lock.on ? 1 : 0, dt * 4);
    const put = (s, p) => { const k = JSON.stringify(p); if (s.as !== k) { s.as = k; map.moveSolid(s, undefined, undefined, undefined, { params: p }); } };   // (a shape is drawn anew only when what it shows has changed)
    put(hs.tubS, { w: Math.round(hs.tub), on: F.valve.at > .3 ? 1 : 0 }); put(hs.hoist, { t: Math.round(F.crank.at * 12) / 12 }); put(hs.safe, { t: Math.round(hs.safeK * 4) / 4 });
    for (const g of hs.gear) { if (g.heldBy) continue; g.update(dt, map); if (g.crashed) sfx(g.carry === 'arms' ? 'thud' : 'bump'); }
    for (const w of hs.works) {
      if (w.done >= w.secs && w.t > w.back && m.kneeling !== w && Math.hypot(m.x - w.x, m.y - w.y) > 40) workAgain(w);   // (again after a while, and not under his nose)
      if (w.id === 'coffer') { w.k = E.approach(w.k || 0, w.done >= w.secs ? 1 : 0, dt * 4); put(w.sol, { t: Math.round(w.k * 5) / 5 }); }
    }
    const h = hs.works[0], a = Math.atan2(m.y - h.y, m.x - h.x), near = Math.hypot(m.x - h.x, m.y - h.y);   // the traveller: he lies there; helped, he gets up, waves and thanks him
    if (h.done < h.secs) h.rig.update(dt, { x: h.x, y: h.y + h.fy, z: 0, vx: 0, vy: 0, facing: h.facing, down: 1, lookAt: near < 40 ? m : null });
    else if (h.up && h.up !== 1) { if (h.up.update(dt)) h.rig.update(dt, h.up.rigState()); else { h.up = 1; h.wave = 1.6; if (near < 120) say(W('say.work.hurt')); } }
    if (h.up === 1) { h.wave = Math.max(0, h.wave - dt); if (near < 60) h.facing = E.approachAng(h.facing, a, dt * 5); h.rig.update(dt, { x: h.x, y: h.y + h.fy, z: 0, vx: 0, vy: 0, facing: h.facing, gait: true, lookAt: near < 80 ? m : null, ...(h.wave > 0 ? { pose: 'wave' } : null) }); }
  },
  after(dt, I) {
    const m = mover, F = hs.F, mv = I.move(), still = Math.hypot(mv[0], mv[1]) < .3, K = m.kneeling && hs.works.includes(m.kneeling) ? m.kneeling : null;
    if (K) { K.done = Math.min(K.secs, hs.from + (m.worked || 0));   // (what is done stays done: hs.from, what it had when he went down to it)
      const ex = E.clamp(m.x, K.x - (K.hx || 0), K.x + (K.hx || 0)) - m.x, ey = E.clamp(m.y, K.y - (K.hy || 0), K.y + (K.hy || 0)) - m.y, d = Math.hypot(ex, ey), off = d - (K.r || 0) - 6.5 * (m.size || 1); if (off > .1) { const k = Math.min(off, 40 * dt) / d; m.x += ex * k; m.y += ey * k; } }   // (and he goes down close enough to it for his hands)
    if (K || hs.out || hs.name.has(m.operating)) { m.idle = 0; m.fidget = null; }                    // (he is busy: no stretching or looking about)
    if (m.workDone && hs.at) { workDone(hs.at); hs.at = null; } else if (!K) hs.at = null;
    const h = hs.works[0], hy = E.clamp(m.y, h.y - 6, h.y + h.fy + 4), dx = m.x - h.x, dy = m.y - (h.up ? h.y + h.fy : hy), d = Math.hypot(dx, dy); if (d < 9 && d > .01 && m.z < 10 && !K) { m.x += dx / d * (9 - d); m.y += dy / d * (9 - d); }   // (nobody walks over him, as long as he lies)
    // the book and the idol: his hand goes to it (the engine's, as to a button), it is his, and he turns to the camera with it; then he reads, or holds it up
    for (const id of ['book', 'idol']) if (F[id].worked && !hs.out) { hs.out = hs.next = id; hs.turn = .45; sfx('pickup'); }
    if (hs.next && !m.operating) { const A = m.play(hs.next === 'book' ? 'read' : 'examine'); if (A) { hs.page = 0; say(W(hs.next === 'book' ? 'say.reading' : 'say.examining')); } else hs.out = null; hs.next = null; }
    if (hs.turn > 0) { hs.turn = still && hs.out ? hs.turn - dt : 0; if (hs.turn > 0) m.facing = E.approachAng(m.facing, toCamera() + .5, dt * 9); }
    if (hs.out && !hs.next && !m.does(hs.out === 'book' ? 'read' : 'examine')) { hs.out = null; sfx('select'); }   // (put back: closed, looked at, or let go of for a jump, a crouch, a blow)
    if (hs.out === 'book' && !hs.next) { if (blade.busy || find) m.does('read').cancel(); hs.page += dt; }
  },
  still(dt) {
    const F = hs.F; if (!hs.open) { hs.open = {}; for (const d of doorNames) { hs.open[d] = F[d].to; F[d].set(1); } }   // (as in the game his hands open no door: they stand open)
    const h = hs.works[0]; h.rig.update(dt, h.up === 1 ? { x: h.x, y: h.y + h.fy, z: 0, vx: 0, vy: 0, facing: h.facing, gait: true } : { x: h.x, y: h.y + h.fy, z: 0, vx: 0, vy: 0, facing: h.facing, down: 1 });
  },
  held() {
    const m = mover; if (m.kneeling && hs.works.includes(m.kneeling)) return m.kneeling;
    if (hs.out === 'book' && !hs.next) return hs.F.book;
    return hs.want && hs.want.top && m.holding ? hs.want.top : surfaceAhead();
  },
  usable(out, free, full) {   // (full: his hands hold a thing: what a free hand or a shoulder still works, fullOk)
    const m = mover; if (!inCells(HOUSE, m) && !inCells({ c0: HOUSE.c0, c1: HOUSE.c1, r0: 56, r1: 56 }, m)) return;
    if (m.operating && hs.name.has(m.operating)) { out.push(m.operating); return; }   // (what he has in hand stays the button's: a crank is held on)
    const F = hs.F, any = (bladeFree() || full) && !blade.busy; if (hs.out) return;
    if (any) for (const d of doorNames) if ((standIn(F[d]) || overHead(F[d])) && fullOk(F[d])) out.push(F[d]);   // (a door is any body's to open)
    if (free || (full && m.holding.carry === 'hand')) for (const f of hs.things) if (!doorNames.includes(hs.name.get(f)) && !(full && (f === F.book || f === F.idol)) && (standIn(f) || overHead(f)) && fullOk(f)) out.push(f);   // (the book and the idol want both his hands)
    if (full) return;
    if (free) for (const w of hs.works) if (w.done < w.secs) out.push(w);
    for (const g of hs.gear) if (!g.heldBy) out.push(g);
  },
  use(t) {
    const m = mover;
    if (hs.tops.includes(t)) { if (m.setDownSpot()) setIt(); else hs.want = { top: t, t: .4, stick: pushed() }; return true; }
    if (hs.gear.includes(t)) { if (m.take(t)) sfx('pickup'); else hs.want = { gear: t, t: .9, stick: pushed() }; return true; }
    if (hs.works.includes(t)) { if (m.kneeling) m.kneelAt(null); else if (Math.hypot(t.x - m.x, t.y - m.y) < workNear(t)) workAtIt(t); else hs.want = { work: t, t: .9, stick: pushed() }; return true; }   // (a step or two nearer first)
    if (t === hs.F.book && hs.out === 'book') { const A = m.does('read'); if (A) A.cancel(); return true; }
    if (hs.name.has(t)) { if (overHead(t)) { say(W('say.too_high')); sfx('bump'); } else if (!m.operating) workIt(t); return true; }
    return false;
  },
  people: () => [hs.lies],
  goods: () => hs.gear,
  notice: () => hs.sights,
  state: () => (mover.operating || mover.kneeling || hs.out || (mover.holding && inCells(HOUSE, mover)) ? { sheathe: true } : null),   // (both hands are asked for: the sword is at his hip)
  words(m) { flag(!!m.kneeling, 'kneeling', W('now.kneeling')); },
  draw(r) {
    if (!r.visible(C(14), C(48), 0, 27 * T, 16 * T, 60)) return;
    const F = hs.F, tall = MOV_tall(r.view);
    r.shape('pgBell', ...HM.bell, 0, { facing: 0, shadow: false, params: { a: hs.bell > 0 ? Math.round(26 * Math.sin(hs.bell * 22) * Math.min(1, hs.bell) / 4) * 4 : 0 } });
    r.shape(F.switch.on ? 'pgLampOn' : 'pgLampOff', ...HM.lamp, 0, { facing: 0, shadow: false });
    if (F.hatch.at > .05) { r.shape('pgCellar', F.hatch.solid.px, F.hatch.solid.py, 0, { shadow: false }); if (F.hatch.at > .8 && hs.t % 3.4 > .3) { const ex = F.hatch.solid.px + Math.sin(hs.t * .7) * 2; r.queue(ex, F.hatch.solid.py + 1, 1, g => { for (const d of [-1, 1]) { const q = onShape(r, [F.hatch.solid.px, F.hatch.solid.py], [ex + d * 1.6, F.hatch.solid.py - 3.4, 1]); E.px.dot(g, q[0], q[1], '#ffe060'); } }, { bias: .02 }); } }   // (somebody lives down there: two eyes, which blink)
    if (!hs.key && F.drawers.at > .1 || hs.keyT > 0) {                  // the key: in the drawer as it comes out, and up out of it to him
      const s = F.drawers.solid, u = hs.key ? 1 - hs.keyT / .7 : 0, e = u * u * (3 - 2 * u), p = E.pointOn(s, [0, 3.6 + 4.6 * F.drawers.at, 17.4]), q = [p[0] + (mover.x - p[0]) * e, p[1] + (mover.y - p[1]) * e, p[2] + 7 * Math.sin(u * 2.4)];
      r.queue(q[0], q[1] + 3, q[2], g => { const [x, y] = onShape(r, [s.px, s.py], q); E.px.rect(g, x - 3, y - 1, 3, 3, '#ffd84a'); E.px.dot(g, x - 2, y, '#7a5418'); E.px.rect(g, x, y, 5, 1, '#ffd84a'); E.px.rect(g, x + 3, y + 1, 1, 1, '#d8a030'); E.px.rect(g, x + 4, y + 1, 1, 2, '#d8a030'); if (u > 0) E.px.dot(g, x - 2, y - 2, '#ffffff'); }, { bias: .06 });
    }
    for (const g of hs.gear) { const on = !g.heldBy && !g.thrown && !hs.tops.some(t => Math.abs(g.x - t.x) < t.hx + 2 && Math.abs(g.y - t.y) < t.hy + 2), z0 = g.heldBy ? g.heldBy.z : on ? g.z : 0; r.shape(g.shape, g.x, g.y, z0 + (g.z - z0) * tall); }   // (in his hands, or on the table or the shelf, on the figures' scale in a steep view, as those are drawn: heldZ)
    const h = hs.works[0]; r.actor(h.x, h.y + h.fy, 0, (g, ox, oy) => h.rig.draw(g, ox, oy, r.view));
    if (h.wave > 0) r.textAt(h.x, h.y + h.fy, 44, W('traveller.thanks'), '#ffffff');
    const K = mover.kneeling && hs.works.includes(mover.kneeling) ? mover.kneeling : null;
    if (K && PS.version === 'new') r.overlay(g => { const [x, y] = r.w(mover.x, mover.y, 27 * tall); E.ui.bar(g, Math.round(x) - 14, Math.round(y), 28, 4, K.done / K.secs, '#ffd060'); });   // how far the work has come
    if (hs.out && person(yrig) && yrig.J && yrig.J.handL && PS.version === 'new') {   // what is in his hands: the book between the two of them, or the idol in the one
      const J = yrig.J, cam = E.angDiff(toCamera(), mover.facing), front = Math.abs(cam) < 1.7;
      if (hs.out === 'book' && !hs.next) r.queue(mover.x, mover.y, mover.z, g => {
        const L = J.handL, R = J.handR, M = [(L[0] + R[0]) / 2 + .6, (L[1] + R[1]) / 2, (L[2] + R[2]) / 2 - .8], up = (p, f, z) => onHero(r, [p[0] + f, p[1], p[2] + z]);
        for (const [p, c] of [[L, '#f2e8cc'], [R, '#fff8e4']]) { const a = up(p, -.6, -2.2), b = up(M, -.6, -2.6), d = up(M, 2.2, 3.2), e = up(p, 2.2, 3.8); E.px.poly(g, [up(p, -1, -2.8), up(M, -1, -3.2), up(M, 2.6, 3.6), up(p, 2.6, 4.4)], '#8a3030'); E.px.poly(g, [a, b, d, e], c); for (const k of [.3, .55, .8]) { const s = [a[0] + (e[0] - a[0]) * k, a[1] + (e[1] - a[1]) * k], t = [b[0] + (d[0] - b[0]) * k, b[1] + (d[1] - b[1]) * k]; E.px.line(g, s[0] + (t[0] - s[0]) * .2, s[1] + (t[1] - s[1]) * .2, s[0] + (t[0] - s[0]) * .8, s[1] + (t[1] - s[1]) * .8, '#a89878'); } }
      }, { bias: front ? .03 : -.03 });
      if (hs.out === 'idol') { const A = mover.does('examine'), H = A && A.beat === 'turn' ? Math.sin(A.beatT !== undefined ? A.beatT * 4.5 : hs.t * 4.5) : 0; r.queue(mover.x, mover.y, mover.z, g => { const [x, y] = onHero(r, [J.handR[0], J.handR[1], J.handR[2] - 1.8]).map(Math.round), w = Math.abs(H) > .7 ? 1 : 2;
        E.px.rect(g, x - w, y - 1, 2 * w + 1, 2, '#c08a28'); E.px.rect(g, x - 1, y - 4, 3, 3, '#f0c040'); E.px.rect(g, x - w, y - 8, 2 * w + 1, 4, '#f0c040'); E.px.rect(g, x - w, y - 8, 1, 4, '#fff0a0'); if (H > -.7) E.px.dot(g, x - 1 + Math.round(H), y - 6, '#d83040'); if (H < .7) E.px.dot(g, x + 1 + Math.round(H), y - 6, '#d83040'); if (Math.sin(hs.t * 11) > .6) E.px.dot(g, x + 3, y - 9, '#ffffff'); }, { bias: front ? .04 : -.03 }); }
    }
    if (hs.out === 'book' && !hs.next && PS.version === 'new' && hs.page > .4) r.textAt(mover.x, mover.y, 46 * tall, W('page.' + (1 + Math.floor((hs.page - .4) / 3) % HOUSE_PAGES)), '#fff6d8');   // and what he reads, a line at a time
  },
  info() { const F = hs.F; return { things: Object.fromEntries(Object.entries(F).map(([k, f]) => [k, { at: f.at, to: f.to, on: f.on, locked: !!f.locked, x: f.x, y: f.y }])), key: hs.key, tub: hs.tub, safe: hs.safeK, bell: hs.bell, out: hs.next ? null : hs.out, works: hs.works.map(w => ({ id: w.id, x: w.x, y: w.y, done: w.done, secs: w.secs })), gear: hs.gear.map(g => ({ id: g.id, x: g.x, y: g.y, z: g.z, held: !!g.heldBy })), up: hs.works[0].up === 1, tops: hs.tops.map(t => ({ x: t.x, y: t.y, top: t.top })) }; }
});

/* ---- the street: people to bump (the plan's G3), a start and a look back (G2), a blow on the guard (G6), cover (H8) ----
 * From the lane a cobbled street runs east and west with people walking round it (CROWD): he bumps past them. South of it, west to east, three
 * places and a dog: a sparring partner on a patch of sand, whose blows are for the guard (SPAR), a small cannon that shoots past whoever stands on
 * its marked ground (CANNON), and two walls, a low one and a tall one, with a lookout behind them who throws tomatoes at what he sees (LOOKOUT);
 * the dog sleeps by its kennel in the south-west corner and runs after who wakes it (HOUND). Each minds its own place, so no two act on him at
 * once but by his own doing: the dog he leads through the crowd. Nothing here costs a heart */
// the people: eight of them, round and round the street, east along its south side and west along its north (hw: half a straight's length,
// ry: how far each side is from the middle). Bumped (mover.bump), one stops, says a word and looks after him; where he stands in somebody's way, he is walked round
const CROWD = { x: 43 * T, y: 44 * T, hw: 150, ry: 18, pace: 27, says: 4 };
const FOLK = [
  { outfit: 'tunic', hair: 'long', sleeves: 'long', colors: { skin: '#e8b890', hair: '#a8582c', cloth: '#4a7a9a', pants: '#3a3a4e', boot: '#4a3020', belt: '#d0a040' } },
  { outfit: 'shirt', hair: 'short', sleeves: 'short', hat: { style: 'cap', color: '#8a3a34' }, colors: { skin: '#c89068', hair: '#2a2018', cloth: '#d0b478', pants: '#5a4632', boot: '#2e2420', belt: '#3a2a20' } },
  { outfit: 'robe', hair: 'bald', sleeves: 'long', colors: { skin: '#e0b088', hair: '#c8c0b0', cloth: '#7a6248', pants: '#5a4632', boot: '#4a3020', belt: '#d8cfae' } },
  { outfit: 'tunic', hair: 'ponytail', sleeves: 'short', colors: { skin: '#8a5a3c', hair: '#1e1814', cloth: '#b0506a', pants: '#4a3448', boot: '#2a2024', belt: '#e0c070' } },
  { outfit: 'coat', hair: 'short', sleeves: 'long', hat: { style: 'band', color: '#d8b040' }, colors: { skin: '#e8c09a', hair: '#e0c070', cloth: '#5a6a3c', coat: '#4c5c34', pants: '#4a4036', boot: '#3a2a20', belt: '#2e2620' } },
  { outfit: 'shirt', hair: 'spiky', sleeves: 'long', colors: { skin: '#d8a47c', hair: '#6a4a8a', cloth: '#e0dcd0', pants: '#7a3f34', boot: '#3a2a24', belt: '#2a2420' } },
  { outfit: 'robe', hair: 'long', sleeves: 'long', hat: { style: 'cap', color: '#4a6a8a' }, colors: { skin: '#e8c8a8', hair: '#d8d0c8', cloth: '#6a4a7a', pants: '#3a3040', boot: '#2a2024', belt: '#c8b080' } },
  { outfit: 'shirt', hair: 'bald', sleeves: 'short', colors: { skin: '#7a4e34', hair: '#1e1814', cloth: '#c87a3a', pants: '#3e4a5a', boot: '#2a2420', belt: '#1e1814' } }];
const crowdLong = 4 * CROWD.hw + Math.PI * 2 * CROWD.ry;
/** a point s along the people's way round: [x, y, the way it goes] */
function crowdAt(s) {
  const K = CROWD, L = 2 * K.hw, a = Math.PI * K.ry; s = ((s % crowdLong) + crowdLong) % crowdLong;
  if (s < L) return [K.x - K.hw + s, K.y + K.ry, 0];
  if (s < L + a) { const h = Math.PI / 2 - (s - L) / K.ry; return [K.x + K.hw + Math.cos(h) * K.ry, K.y + Math.sin(h) * K.ry, h - Math.PI / 2]; }
  if (s < 2 * L + a) return [K.x + K.hw - (s - L - a), K.y - K.ry, Math.PI];
  const h = -Math.PI / 2 - (s - 2 * L - a) / K.ry; return [K.x - K.hw + Math.cos(h) * K.ry, K.y + Math.sin(h) * K.ry, h - Math.PI / 2];
}
// the sparring partner: in front of him he squares up, and strikes every so often: two blows of a stagger's weight and a heavy one, in turn, each wound up for
// all to see, his blade flashing SPAR.lead before it lands (the parry's time: the engine's parryTime is .3). A blow the guard stops throws his arm back;
// parried he reels, and a cut then floors him; a cut at any other time he turns aside. He keeps to his patch of sand (its cells), and leaves alone who is off it
const SPAR = { x: 520, y: 49 * T, c0: 31, r0: 47, c1: 37, r1: 50, face: 0, keep: 21, reach: 29, pace: 42, every: 1.25, lead: .37, reel: 2.8 };
const SPRIG = { size: 1.08, outfit: 'tunic', hair: 'short', sleeves: 'long', armor: true, weapon: 'sword', hat: { style: 'band', color: '#c83a30' }, colors: { skin: '#d8a880', hair: '#6a3a20', cloth: '#c8b48a', pants: '#5a4a38', boot: '#3a2a20', belt: '#8a3a2a', metal: '#c8a878', hilt: '#6a4a2a' } };
// the cannon: while somebody stands on its marked ground (x, y, and half its width and depth: w, h) it turns to him, its fuse burns, and it shoots past him, miss to one side of where he will be
const CANNON = { x: 664, y: 47 * T + 2, z: 11, mark: { x: 664, y: 51 * T, w: 30, h: 22 }, miss: 15, speed: 260, g: 200, fuse: .75, every: 1.7, hear: 100 };
// the dog: asleep by its kennel until somebody comes within wake of it; it barks, and runs after him, faster while he is far (pace: [near, far]); it goes home when he is off its ground (the street's cells), when it has had enough (secs), or when it has caught him: it only wants to play
const HOUND = { x: 521, y: 873, wake: 36, pace: [80, 112], secs: 14, play: 2.4, kennel: [503, 862] };
// the lookout: he looks south over the walls, turning a little from side to side (sweep), as far as range and fov wide; what he sees for a moment he throws a tomato at
const LOOKOUT = { x: 816, y: 47 * T + 4, range: 100, fov: 2.2, sweep: .3, after: .7, every: 1.3, speed: 175, g: 380 }, COVERS = { c0: 44, r0: 46, c1: 56, r1: 56 };
const OUTLOOK = { size: 1, outfit: 'shirt', hair: 'spiky', sleeves: 'short', weapon: null, colors: { skin: '#e0b088', hair: '#c8702c', cloth: '#3f7a5a', pants: '#5a4632', boot: '#3a2a20', belt: '#2a2018' } };
E.SHAPES.pgCannon = { mats: { b: 'bronze', w: 'walnut', i: 'iron' }, parts: [['box', 'w', [0, -3, 2.5], [5, 15, 3]], ['mirror', 'x', ['group', [4.6, 1.5, 4.2], [0, 90, 0], [['cyl', 'w', [0, 0, -.9], 4.2, 1.8], ['cyl', 'i', [0, 0, -1.3], 1.3, 2.6]]]],
  ['group', [0, -4.5, 8.6], [-84, 0, 0], [['lathe', 'b', [0, 0, 0], [[0, -1.6], [1.4, -1.2], [1.6, 0], [3.7, .4], [3.8, 2.4], [3.2, 3], [2.7, 11.5], [3.3, 12.2], [3.3, 14], [1.9, 14], [1.9, 11]]]]]] };   // a small bronze cannon on two wheels, its mouth to the front
E.SHAPES.pgKennel = { mats: { w: 'oak', r: 'shingle' }, parts: [['box', 'w', [0, 0, 0], [13, 14, 8]], ['prism', 'r', [0, 0, 8], [[-8.5, 0], [8.5, 0], [0, 6.5]], 16, { axis: 'y' }], ['box', '#1c1410', [0, 6.9, 0], [6.5, .5, 6.5]]] };   // the dog's house, its door in front
E.SHAPES.pgBasket = { parts: [['cyl', 'birch', [0, 0, 0], 4, 5, { r2: 5 }], ...[[-2, 1, 5], [2, 1.4, 5], [0, -2, 5], [.2, .4, 6.6]].map(p => ['ball', '#c83228', p, 2.1])] };   // the lookout's tomatoes
A.define('pg_bark', [{ wave: 'saw', freq: 520, to: 240, dur: .09, vol: .2 }, { wave: 'noise', freq: 1500, to: 500, dur: .08, vol: .2, filter: 'bandpass' }]);
A.define('pg_splat', [{ wave: 'noise', freq: 900, to: 240, dur: .11, vol: .34, filter: 'lowpass' }, { wave: 'sine', freq: 240, to: 90, dur: .08, vol: .24 }]);
// 'pgDizzy', a held pose of this page's own: reeling on his feet, the trunk going round over his hips, his head after it, his arms hanging and the blade at the ground
E.Humanoid.pose('pgDizzy', (J, w, rig) => {
  const o = rig.o, sh = o.shoulderHalf, a = rig.t * 4.2, c = Math.cos(a), n = Math.sin(a), hz = o.hipZ - 1, sx = 1.1 + 1.5 * c, sy = 1.9 * n, sz = hz + o.torso - .5, hd = o.neck + o.headR;
  const P = { hipC: [-.4 * c, -.5 * n, hz], hipL: [-.4 * c, -.5 * n - o.hipHalf, hz], hipR: [-.4 * c, -.5 * n + o.hipHalf, hz], shC: [sx, sy, sz], shL: [sx + .3, sy - sh, sz - .5 + .5 * n], shR: [sx - .3, sy + sh, sz - .5 - .5 * n],
    head: [sx + .9 + 1.3 * Math.cos(a - .6), sy + 1.6 * Math.sin(a - .6), sz + hd - 1.1], handL: [sx + 1.6, sy - sh - 1.7, sz - 10], elbowL: [sx - .4, sy - sh - 1.8, sz - 5], handR: [sx + 1.2, sy + sh + 1.9, sz - 10], elbowR: [sx - .6, sy + sh + 2, sz - 5] };
  for (const q in P) if (J[q]) J[q] = E.V3.lerp(J[q], P[q], w);
  if (J.bladeDir) J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [.45, .3, -.85], w));
});
let road = null;   // the street's state: folk, spar, gun, ball, dog, look, toms (tomatoes in flight), splats, word (said last this step)
/** the people, each step: on round the street, a gap kept to the one ahead; round him where he stands in the way, and round a ride that does; stopped a moment by a bump */
function folkStep(dt, still) {
  const K = CROWD, n = road.folk.length, slow = Math.hypot(mover.vx, mover.vy) < 22 || mover.downed || mover.stun > 0;
  const stands = still || mover.seated || !slow || mover.z >= 20 ? [] : [{ x: mover.x, y: mover.y, r: 13 }]; if (!still) for (const R of southAll('parked')) if (Math.abs(R.v) < 22) stands.push(R);   // (what stands in their way: he, at r off it, and the rides, by how long and how wide each is)
  road.folk.forEach((p, i) => {
    const gap = (((road.folk[(i + 1) % n].s - p.s) % crowdLong) + crowdLong) % crowdLong, h0 = crowdAt(p.s)[2], c = Math.cos(h0), s = Math.sin(h0);
    let B = null; for (const q of stands) {                              // (the nearest in his way: len, how far it reaches before and behind, wide: how far off its middle he goes by)
      const dx = q.x - p.x, dy = q.y - p.y, ahead = dx * c + dy * s, side = dy * c - dx * s, a = q.sol ? q.a - h0 : 0, ca = Math.abs(Math.cos(a)), sa = Math.abs(Math.sin(a)), len = q.sol ? q.sol.hy * ca + q.sol.hx * sa : 0, wide = q.r || q.sol.hy * sa + q.sol.hx * ca + 7;
      if (ahead > -9 - len && ahead < 26 + len && Math.abs(side) < wide && (!B || ahead < B.ahead)) B = { ahead, side, len, wide };
    }
    if (!B) p.way = 0; else if (!p.way) p.way = B.side <= 0 ? 1 : -1;     // (round it on the side it is not on)
    p.off = E.approach(p.off, B ? p.off + B.side + p.way * B.wide : 0, dt * 30); p.hey = Math.max(0, p.hey - dt);
    p.s += dt * (still || p.hey > .8 || gap < 22 || (B && B.ahead < 14 + B.len && B.ahead > 0 && Math.abs(B.side) < B.wide - 4) ? 0 : K.pace * (gap > crowdLong / n * 1.1 ? 1.2 : 1) * (B ? .7 : 1));
    const [x, y, h] = crowdAt(p.s), nx = x - Math.sin(h) * p.off, ny = y + Math.cos(h) * p.off; if (dt > 0) { p.vx = (nx - p.x) / dt; p.vy = (ny - p.y) / dt; } p.x = nx; p.y = ny;
    p.facing = E.approachAng(p.facing, h, dt * 6); p.due += dt; if (dt > 0 && (i + road.n) & 1) return;   // (their figures go by twos, every other step: a screen shows no more)
    p.rig.update(p.due, Object.assign({ x: p.x, y: p.y, z: 0, vx: p.vx, vy: p.vy, facing: p.facing, gait: true, frame: true }, p.hey > 0 ? { lookAt: mover } : null)); p.due = 0; feel(p.rig, null, .45);
  });
  road.n++;
}
/** one of the people made to mind him, from a side (world units): stopped a moment, a word, a look after him */
function hail(p, x, y, k) { p.hey = 1.5; p.says = p.words++ % CROWD.says; p.rig.react('hurt', { from: E.angDiff(p.facing, Math.atan2(y - p.y, x - p.x)), k }); sfx('bump'); }
/** what he has sent flying (an arrow, a ball, a pot, whatever he threw) meets somebody of the street: who it is, or null. One of the people says a word, the lookout
 *  loses sight of him a moment, the sparring partner turns it aside; and it drops, whatever it was */
function meets(q) {
  const S = road.spar, O = road.look, p = [...road.folk, O, S].find(p => Math.hypot(q.x - p.x, q.y - p.y) < 7 && q.z > 1 && q.z < 31 && !(p === S && (S.lie || S.up))); if (!p) return null;
  if (p === S) { if (!S.att.busy && !S.dizzy) S.turned = .3; sfx('clang'); game.particles.sparks(q.x, q.y, q.z, 4); }
  else if (p === O) { O.see = 0; O.cool = 2.6; O.hey = 1.3; O.att.cancel(); O.rig.react('hurt', { from: 0, k: .6 }); sfx('bump'); }
  else hail(p, q.x - q.vx, q.y - q.vy, .5);
  q.vx *= -.18; q.vy *= -.18; q.vz = 30; return p;
}
/** the sparring partner, each step */
function sparStep(dt, still) {
  const K = SPAR, S = road.spar, dx = mover.x - S.x, dy = mover.y - S.y, d = Math.hypot(dx, dy) || 1, m = S.on ? 14 : 2, on = !still && mover.z < 14 && mover.x > K.c0 * T - m && mover.x < (K.c1 + 1) * T + m && mover.y > K.r0 * T - m && mover.y < (K.r1 + 1) * T + m, ready = mover.onGround && !mover.downed && !(mover.stun > 0) && !mover.action;
  S.on = on; S.flash = Math.max(0, S.flash - dt); S.thrown = Math.max(0, S.thrown - dt); S.dizzy = Math.max(0, S.dizzy - dt); S.turned = Math.max(0, S.turned - dt);
  if (!still && d < 8 && Math.abs(mover.z) < 20 && !S.lie) { mover.x = S.x + dx / d * 8; mover.y = S.y + dy / d * 8; }   // (he stands his ground)
  if (S.lie > 0) { if ((S.lie -= dt) <= 0) S.up = new E.Action('getUp', { body: S }); S.rig.update(dt, { x: S.x, y: S.y, z: 0, vx: 0, vy: 0, facing: S.facing, down: 1 }); return; }
  if (S.up) { if (S.up.update(dt)) { S.rig.update(dt, S.up.rigState()); return; } S.up = null; S.cool = .7; }
  const free = !S.att.busy && !S.dizzy && !S.thrown, tx = on ? mover.x - dx / d * K.keep : K.x, ty = on ? mover.y - dy / d * K.keep : K.y;   // (to a sword's length from him, on his own patch)
  const gx = E.clamp(tx, K.c0 * T + 6, (K.c1 + 1) * T - 6) - S.x, gy = E.clamp(ty, K.r0 * T + 6, (K.r1 + 1) * T - 6) - S.y, g = Math.hypot(gx, gy), sp = free && g > 1.5 && dt > 0 ? Math.min(K.pace, g / dt) : 0; let vx = sp ? gx / g * sp : 0, vy = sp ? gy / g * sp : 0;
  if (S.thrown) { vx = -Math.cos(S.facing) * S.push; vy = -Math.sin(S.facing) * S.push; S.push = E.approach(S.push, 0, 260 * dt); }   // (a blow stopped: back on his heels)
  S.x += vx * dt; S.y += vy * dt;
  if (free || S.att.phase === 'wind') S.facing = E.approachAng(S.facing, on ? Math.atan2(dy, dx) : K.face, dt * 7);
  if (free && on) { S.cool -= dt; if (S.cool <= 0 && d < K.reach - 2 && ready) { S.att = S.n % 3 === 2 ? S.heavy : S.light; S.att.start(); S.cool = K.every; S.flashed = false; } } else if (!on) S.cool = Math.max(S.cool, .6);
  if (S.att.busy) {
    const P = S.att.spec, left = P.wind + P.active * P.hitAt - S.att.t; if (S.att.phase === 'wind' && !S.flashed && left <= K.lead) { S.flashed = true; S.flash = .18; sfx('blip'); }   // (the flash: the moment to press)
    const began = S.att.update(dt); if (began === 'active') { sfx('swing'); S.met = S.past = false; }
    if (began === 'recover' && !S.met && game.time - STEP.t < .9) { if (!S.past) S.n++; if (S.att === S.heavy) { S.dizzy = K.reel * .7; S.att.cancel(); road.word = 'say.overreached'; sfx('hit'); } else road.word = 'say.stepped'; }   // (stepped out of: the heavy one leaves him open, as a parry does)
    S.att.hits([mover], m => E.inArc(S, S.facing, m, K.reach, 1.1, 14), () => {
      const heavy = S.att === S.heavy, hit = mover.knock(S, { weight: heavy ? 'down' : 'stagger' }), a = S.facing, ix = S.x + Math.cos(a) * K.keep * .6, iy = S.y + Math.sin(a) * K.keep * .6; S.n++; S.past = true; S.met = !!hit || mover.blocked === S;
      if (!hit && mover.blocked === S) {
        S.att.cancel(); game.particles.sparks(ix, iy, 18, mover.parried ? 12 : 6, a + Math.PI); sfx('clang'); S.thrown = .28; S.push = mover.parried ? 70 : 40;
        if (mover.parried) { S.parried++; S.dizzy = K.reel; road.word = 'say.parry'; game.freeze(.05); sfx('hit'); } else { S.blocked++; road.word = 'say.blocked'; if (heavy) { game.shake(1); game.particles.dust(mover.x, mover.y, 1, 5, { speed: 26 }); } }
      } else if (hit) { S.hits++; road.word = heavy ? 'say.hit.down' : 'say.hit.stagger'; sfx('thud'); if (heavy) game.shake(2); }
    });
  }
  S.rig.update(dt, Object.assign({ x: S.x, y: S.y, z: 0, vx, vy, facing: S.facing, gait: true, frame: true, attack: S.att.state }, S.thrown ? { hurt: true, hitFrom: 0, hitK: S.dizzy ? .7 : .4 } : S.dizzy ? { pose: 'pgDizzy' } : S.turned ? { pose: 'block' } : on ? { stance: 'ready' } : null));
  feel(S.rig, null);
}
/** the cannon, each step: turned to whoever stands on the marks, its fuse, its shot; and the ball, past him and away */
function cannonStep(dt, still) {
  const K = CANNON, G = road.gun, M = K.mark, on = !still && person(yrig) && Math.abs(mover.x - M.x) < M.w && Math.abs(mover.y - M.y) < M.h && mover.z < 14 && !mover.downed; G.on = on;
  G.cool = Math.max(0, G.cool - dt); G.kick = E.approach(G.kick, 0, dt * 14);
  if (on || G.fuse > 0) G.a = E.approachAng(G.a, Math.atan2(mover.y - K.y, mover.x - K.x), dt * 2.4); else G.a = E.approachAng(G.a, Math.PI / 2, dt);
  G.a = E.clamp(G.a, Math.PI / 2 - .7, Math.PI / 2 + .7);
  if (on && !(G.fuse > 0) && G.cool <= 0 && !road.ball) G.fuse = K.fuse;
  const c = Math.cos(G.a), n = Math.sin(G.a);
  if (G.fuse > 0) {
    if (Math.random() < dt * 40) game.particles.sparks(K.x - c * 4, K.y - n * 4, 13, 1, null, { speed: .2 });
    if ((G.fuse -= dt) <= 0) {                                         // fired: past where he will be, to the side he is not moving to
      const x = K.x + c * 14, y = K.y + n * 14, far = Math.max(20, Math.hypot(mover.x - x, mover.y - y)), tt = far / K.speed, hx = mover.x + mover.vx * tt, hy = mover.y + mover.vy * tt, a = Math.atan2(hy - y, hx - x);
      const across = mover.vy * Math.cos(a) - mover.vx * Math.sin(a); G.side = Math.abs(across) > 12 ? -Math.sign(across) : -G.side;
      const px0 = hx - Math.sin(a) * G.side * K.miss, py0 = hy + Math.cos(a) * G.side * K.miss, b = Math.atan2(py0 - y, px0 - x);
      road.ball = { x, y, z: K.z, h: 2, vx: Math.cos(b) * K.speed, vy: Math.sin(b) * K.speed, vz: (19 - K.z) / tt + K.g * tt / 2, t: 0, n: 0, was: -1, aim: on };
      G.fuse = 0; G.cool = K.every; G.kick = 3.5; G.shots++; sfx('explode'); shake(2); game.particles.smoke(x, y, K.z, 7, { size: 4 }); game.particles.fire(x, y, K.z, 4, { speed: 26, size: 3 });
      if (!on && person(yrig) && Math.hypot(mover.x - K.x, mover.y - K.y) < K.hear) mover.startle(G.s, { k: .7 });   // (off the marks it is the bang alone)
    }
  }
  { const f = Math.round(G.a * 20) / 20, q = G.kick; if (f !== G.s.o.facing || q !== G.drawn) { G.drawn = q; map.moveSolid(G.s, K.x - c * q, K.y - n * q, 0, { facing: f }); } }
  const B = road.ball; if (!B) return;
  B.t += dt; B.x += B.vx * dt; B.y += B.vy * dt; B.z += B.vz * dt; B.vz -= K.g * dt;
  const rx = B.x - mover.x, ry = B.y - mover.y, v = Math.hypot(B.vx, B.vy) || 1, along = (rx * B.vx + ry * B.vy) / v;
  if (B.was < 0 && along >= 0 && B.n === 0 && person(yrig) && Math.abs(rx * B.vy - ry * B.vx) / v < 28 && Math.abs(B.z - mover.z - 16) < 20) { if (mover.startle(B, { k: 1 })) G.starts++; sfx('whoosh'); }   // (level with him: the near miss)
  B.was = along;
  if (B.z <= 2 && B.vz < 0) { B.z = 2; if (B.n < 3) { B.n++; game.particles.dust(B.x, B.y, 1, 4, { speed: 24 }); sfx('bump'); B.vz = B.n < 3 ? -B.vz * .45 : 0; B.vx *= .45; B.vy *= .45; } else B.vz = 0; }   // (three bounces, and it lies)
  if (B.t > 1.6) { game.particles.dust(B.x, B.y, 2, 3); road.ball = null; }
}
/** the dog, each step */
function houndStep(dt, still) {
  const K = HOUND, D = road.dog, dx = mover.x - D.x, dy = mover.y - D.y, d = Math.hypot(dx, dy) || 1, on = !still && mover.z < 20 && !mover.swimming, ground = inCells({ c0: STREET.c0 - 1, r0: LANE.r0, c1: STREET.c1 + 1, r1: STREET.r1 + 1 }, mover);
  const bark = () => { D.bark = .22; D.next = 1 + Math.random() * .6; sfx('pg_bark'); }, go = st => { D.st = st; D.t = 0; };
  D.t += dt; D.bark = Math.max(0, D.bark - dt); D.next -= dt; let sp = 0, way = D.facing;
  if (D.st === 'sleep') { if (d > K.wake + 24) D.armed = true; if (on && D.armed && d < K.wake) { D.armed = false; D.woken++; go('wake'); bark(); if (person(yrig)) mover.startle(D, { k: .9 }); } }   // (a sudden noise close by: he starts)
  else if (D.st === 'wake') { way = Math.atan2(dy, dx); if (D.t > .45) go('chase'); }
  else if (D.st === 'chase') {
    way = Math.atan2(dy, dx); if (!on || !ground || D.t > K.secs) { go('home'); bark(); } else if (d < 15) { go('play'); D.caught++; bark(); }
    else { sp = E.lerp(K.pace[0], K.pace[1], E.clamp((d - 34) / 40, 0, 1)) * Math.min(1, D.t * 3); if (D.next <= 0) bark(); }
  }
  else if (D.st === 'play') { way = Math.atan2(dy, dx); if (D.next <= .35) bark(); if (d < 12) { D.x -= dx / d * (12 - d); D.y -= dy / d * (12 - d); } if (D.t > K.play || !on) go('home'); else if (d > 34) go('chase'); }
  else { const hx = K.x - D.x, hy = K.y - D.y, h = Math.hypot(hx, hy); way = Math.atan2(hy, hx); sp = 62; if (h < 3) { D.x = K.x; D.y = K.y; go('sleep'); sp = 0; } else if (D.t > 12) { D.x = K.x; D.y = K.y; } }
  D.facing = E.approachAng(D.facing, D.st === 'sleep' ? .35 : way, dt * 9); D.v = E.approach(D.v, sp, dt * 420); D.ph += dt * D.v * .2;
  if (D.v > 0) { const a = D.v > 0 && sp ? way : D.facing; D.x += Math.cos(a) * D.v * dt; D.y += Math.sin(a) * D.v * dt; map.collide(D); }
  D.lie = E.approach(D.lie, D.st === 'sleep' ? 1 : 0, dt * (D.st === 'sleep' ? 2 : 6)); D.sit = E.approach(D.sit, D.st === 'play' ? 1 : 0, dt * 5);
  const after = !still && D.st === 'chase' && person(yrig) ? D : null; if ((mover.lookingBack || null) !== after) mover.lookBack(after);   // (what he runs from: he glances back at it as he goes)
}
/** the dog's figure: a back, a chest and a head in the round, four legs of two parts, ears, a tail (the beasts' own brushes: 33-beasts.js) */
function houndDraw(g, ox, oy, view) {
  const D = road.dog, t = E.tones('#b8793c'), pale = E.tones('#e8cfa0'), dark = E.tones('#5a3420'), u = view.scale, c = Math.cos(D.facing), s = Math.sin(D.facing), L = E.lerp, li = D.lie, si = D.sit * (1 - li), run = Math.min(1, D.v / 60), parts = [];
  const W = p => [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]], S = p => { const q = W(p); return BST_p(view, ox, oy, q[0], q[1], q[2]); }, add = (p, fn, up = 0) => parts.push([S(p)[2] + up, fn]);
  const ball = (p, r, tn, sz = 1) => { const q = W(p), e = BST_ell(view, ox, oy, q, [r, 0, 0], [0, r, 0], [0, 0, r * sz]); add(p, () => BST_ball(g, e, tn)); };
  const leap = run * Math.sin(D.ph) * 1.2, breath = Math.sin(D.ph * .2 + (road.t || 0) * 2.2) * .2;
  const rump = [L(-5, -3.5, si), 0, L(L(9, 4.4, si), 3.2, li) - leap * .5], chest = [L(4.5, 3.4, si), 0, L(L(9.3, 10.4, si), 3.4, li) + leap * .5 + breath], mid = [(rump[0] + chest[0]) / 2, 0, (rump[2] + chest[2]) / 2], ax = [chest[0] - rump[0], 0, chest[2] - rump[2]], al = Math.hypot(ax[0], ax[2]);
  const open = D.bark > 0 ? 1 : 0, head = [L(chest[0] + 5.4, chest[0] + 7, li), 0, L(chest[2] + 5.2 + open * 1.2, 3.1, li)], nose = [head[0] + 4.6, 0, head[2] - 1 + open * 1.6], wag = D.st === 'play' ? Math.sin((road.t || 0) * 22) * 3.4 : D.st === 'sleep' ? 0 : Math.sin((road.t || 0) * 12) * 1.2;
  { const A = W([ax[0] / al * (al / 2 + 3), 0, ax[2] / al * (al / 2 + 3)]), B = W([0, 3, 0]), U = W([-ax[2] / al * 3.1, 0, ax[0] / al * 3.1]), e = BST_ell(view, ox, oy, W(mid), A, B, U); add(mid, () => BST_ball(g, e, t)); }
  ball(chest, 3.7, t); ball(rump, 3.3, t); ball([chest[0] + 2.2, 0, chest[2] - 1], 2.4, pale);
  for (const d of [-1, 1]) for (const f of [0, 1]) {                   // (f 1: the forelegs; they and the hind ones swing turn about, a pair together, as a dog gallops)
    const at = f ? chest : rump, h = [at[0] + (f ? .6 : -.4), d * 2.2, at[2] - 1.6], ph = D.ph + (f ? 0 : 2.4) + d * .35, sw = Math.sin(ph) * 6 * run, up = Math.max(0, Math.cos(ph)) * 3.4 * run;
    const stand = [h[0] + sw + (f ? .4 : -.6), d * 2.3, up], lying = f ? [chest[0] + 7.5, d * 2.4, .7] : [rump[0] + 4.5, d * 4, .7], sitting = f ? [chest[0] + 1.2, d * 2, 0] : [rump[0] + 4.8, d * 3.4, .4], to = [0, 1, 2].map(i => L(L(stand[i], sitting[i], si), lying[i], li));
    const knee = [(h[0] + to[0]) / 2 + (f ? -.8 : 1.6 - 3 * run * (sw < 0 ? 1 : 0)) * (1 - li), (h[1] + to[1]) / 2, (h[2] + to[2]) / 2 + (li > .5 ? .6 : 0)], A = S(h), B = S(knee), C0 = S(to);
    add(knee, () => { BST_limb(g, A, B, 1.5 * u, 1.1 * u, t); BST_limb(g, B, C0, 1.05 * u, .85 * u, t); BST_limb(g, C0, S([to[0] + 1.1, to[1], to[2] + .2]), .9 * u, .8 * u, pale); }, d * .01);
  }
  { const a = [rump[0] - 2.6, 0, rump[2] + 1.6], b = [a[0] - 3.2, wag * .5, a[2] + L(2.4, -1, li)], e = [b[0] - 1.6, wag, b[2] + L(2.6, -.8, li)], A = S(a), B = S(b), C0 = S(e); add(b, () => { BST_limb(g, A, B, 1.1 * u, .9 * u, t); BST_limb(g, B, C0, .9 * u, .6 * u, pale); }); }
  { const A = S([chest[0] + 1.6, 0, chest[2] + 1.4]), B = S(head); add([chest[0] + 3, 0, chest[2] + 3], () => { BST_limb(g, A, B, 2.2 * u, 1.9 * u, t); const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; px.rect(g, m[0] - 2 * u, m[1], 4 * u, Math.max(1, u), '#c83a30'); }); }   // (the neck, a red collar round it)
  ball(head, 3.1, t); { const A = S(head), B = S(nose), J = S([nose[0] - .6, 0, nose[2] - 1.6 - open * 1.6]); add(nose, () => { if (open) BST_limb(g, A, J, 1.2 * u, .8 * u, dark); BST_limb(g, A, B, 1.8 * u, 1.2 * u, pale); px.rect(g, B[0] - .5, B[1] - 1, 2, 2, '#2a1a14'); }, .3); }
  for (const d of [-1, 1]) {
    const A = S([head[0] - .8, d * 2.2, head[2] + 2]), B = S([head[0] - 1.6 - run, d * 3.7, head[2] - .8 + run * 2]); add([head[0] - .8, d * 3, head[2] + 1], () => BST_limb(g, A, B, 1.2 * u, 1 * u, dark), .1);
    const q = W([head[0], 0, head[2]]), E0 = BST_surf(view, ox, oy, q, W([3.2, 0, 0]), W([0, 3.2, 0]), [0, 0, 3.2], .74, d * .52, .42); if (E0[2] && li < .6) parts.push([1e6, () => px.rect(g, E0[0] - .5, E0[1] - .5, 1, Math.max(1, Math.round(u)), '#1a1014')]);
  }
  parts.sort((a, b) => a[0] - b[0]); for (const q of parts) q[1]();
}
/** is he at the range's gun, or before it? The lookout stands sixty units off, and leaves him alone there: a tomato spoils the press that gets him into its saddle, and has him out of it. One that was in the air as he came splashes, and no more */
const byGun = () => Math.hypot(mover.x - SWIVEL.x, mover.y - SWIVEL.y) < SWIVEL.peace;
/** what the lookout sees of him: his body over the walls' tops (E.sees), or, as he peeks, his head where it is */
function spied() {
  const O = road.look, K = LOOKOUT; if (mover.downed || mover.z > 40 || byGun()) return false;
  if (E.sees(O, mover, { map, range: K.range, fov: K.fov }).exposure > .3) return true;
  const P = mover.peeking && mover.peekAt; return !!P && Math.hypot(P[0] - O.x, P[1] - O.y) < K.range && map.ray(O, { x: P[0], y: P[1], z: P[2] }, { eye: 30, target: 0 }).clear;
}
/** the lookout, each step, and what he has thrown */
function lookoutStep(dt, still) {
  const K = LOOKOUT, O = road.look, sees = !still && spied(); O.sees = sees; O.hey = Math.max(0, O.hey - dt); O.see = E.approach(O.see, sees ? 1 : 0, dt / (sees ? K.after : .8)); O.cool = Math.max(0, O.cool - dt);
  const dx = mover.x - O.x, dy = mover.y - O.y, rest = Math.PI / 2 + (still ? 0 : K.sweep * Math.sin(road.t * .7));
  O.facing = E.approachAng(O.facing, O.see > .2 ? E.clamp(Math.atan2(dy, dx), .3, Math.PI - .3) : rest, dt * (O.see > .2 ? 7 : 1.5));
  if (sees && O.see >= 1 && O.cool <= 0 && !O.att.busy) { O.att.start(); O.cool = K.every; }
  if (O.att.update(dt) === 'active') {
    const P = mover.peeking && mover.peekAt, x = O.x + Math.cos(O.facing) * 7, y = O.y + Math.sin(O.facing) * 7, z = 27, t0 = Math.hypot(dx, dy) / K.speed, tx = P ? P[0] : mover.x + mover.vx * t0 * .7, ty = P ? P[1] : mover.y + mover.vy * t0 * .7, tz = P ? P[2] - 1 : mover.z + (mover.crouch ? 12 : 21), tt = Math.max(.12, Math.hypot(tx - x, ty - y) / K.speed);
    road.toms.push({ x, y, z, vx: (tx - x) / tt, vy: (ty - y) / tt, vz: (tz - z) / tt + K.g * tt / 2, t: 0 }); O.thrown++; sfx('swing');
  }
  O.rig.update(dt, { x: O.x, y: O.y, z: 0, vx: 0, vy: 0, facing: O.facing, gait: true, attack: O.att.state, lookAt: O.see > .2 ? mover : null });
  const splat = (q, z) => { q.gone = true; sfx('pg_splat'); for (let i = 0; i < 9; i++) game.particles.add({ kind: 'bit', x: q.x, y: q.y, z: Math.max(1, z), vx: (Math.random() - .5) * 70, vy: (Math.random() - .5) * 70, vz: 20 + Math.random() * 60, g: 300, drag: 1, max: .4 + Math.random() * .3, size: 1 + (i % 3 === 0), color: ['#d83a2c', '#a8201c', '#f07a50'][i % 3] }); };
  for (const q of road.toms) {
    q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vz -= K.g * dt; const h = map.heightAt(q.x, q.y), P = mover.peeking && mover.peekAt;
    const onHim = q.z > mover.z && q.z < mover.z + (mover.crouch ? 18 : 31) && Math.hypot(q.x - mover.x, q.y - mover.y) < 7, onHead = P && Math.hypot(q.x - P[0], q.y - P[1], q.z - P[2]) < 7;
    if (onHim || onHead) { const hit = byGun() || mover.knock(Math.atan2(q.vy, q.vx), { weight: 'flinch' }); if (hit || mover.blocked) { splat(q, q.z); if (hit) { O.hits++; road.word = 'say.splat'; } else road.word = mover.parried ? 'say.parry' : 'say.blocked'; } }
    if (!q.gone && h > q.z && h > 4) splat(q, h); else if (!q.gone && q.z <= h + .5) { splat(q, h + 1); road.splats.push({ x: q.x, y: q.y, t: 0 }); }
  }
  road.toms = road.toms.filter(q => !q.gone && q.t < 3); for (const q of road.splats) q.t += dt; road.splats = road.splats.filter(q => q.t < 3);
}
/** is he near enough for the street to be lived in (and drawn)? Past that nothing of it moves, and costs nothing */
const roadNear = () => mover.x > STREET.c0 * T - 330 && mover.x < (STREET.c1 + 1) * T + 330 && mover.y > STREET.r0 * T - 330;
Object.assign(GROUNDS.street, {
  rows(fill) {
    fill(31, 42, 54, 45, 'X');                                          // the cobbled street
    fill(SPAR.c0, SPAR.r0, SPAR.c1, SPAR.r1, ',');                                        // the sparring partner's sand
    fill(45, 50, 49, 50, 'U'); fill(52, 50, 55, 50, 'V');               // the two walls, the low one and the tall one, a gap between
  },
  enter() {
    map.solid('well', C(44.5), 41 * T + 4, 0); for (const x of [32, 53]) map.solid('lamppost', C(x), 41 * T + 8, 0); map.solid('pgKennel', HOUND.kennel[0], HOUND.kennel[1], 0, { facing: 0 }); map.solid('pgBasket', LOOKOUT.x + 13, LOOKOUT.y - 3, 0);
    road = { t: 0, n: 0, word: null, toms: [], splats: [], ball: null,
      folk: FOLK.map((o, i) => { const s = crowdLong * (i + .35) / FOLK.length, [x, y, h] = crowdAt(s); return { x, y, z: 0, r: 5, h: 26, s, off: 0, way: 0, facing: h, vx: 0, vy: 0, hey: 0, says: 0, words: 0, bumps: 0, due: 0, rig: new E.Humanoid(Object.assign({ size: 1, weapon: null }, o)) }; }),
      spar: { x: SPAR.x, y: SPAR.y, z: 0, r: 5, h: 26, facing: SPAR.face, rig: new E.Humanoid(SPRIG), light: new E.Attack('slash', { wind: .55, active: .1, recover: .4 }), heavy: new E.Attack('overhead', { wind: .9, active: .1, recover: .5 }), n: 0, cool: 2.2, flash: 0, thrown: 0, push: 0, dizzy: 0, turned: 0, lie: 0, up: null, on: false, hits: 0, blocked: 0, parried: 0, floored: 0 },
      gun: { s: map.solid('pgCannon', CANNON.x, CANNON.y, 0, { facing: Math.PI / 2 }), a: Math.PI / 2, fuse: 0, cool: .5, kick: 0, side: 1, shots: 0, starts: 0, on: false },
      dog: { x: HOUND.x, y: HOUND.y, z: 0, r: 5, h: 14, step: 2, facing: .35, st: 'sleep', t: 0, v: 0, ph: 0, lie: 1, sit: 0, bark: 0, next: 0, armed: true, woken: 0, caught: 0 },
      look: { x: LOOKOUT.x, y: LOOKOUT.y, z: 0, r: 5, h: 26, facing: Math.PI / 2, rig: new E.Humanoid(OUTLOOK), att: new E.Attack('throw'), see: 0, sees: false, cool: 0, hey: 0, thrown: 0, hits: 0 } };
    road.spar.att = road.spar.light; folkStep(0, true); sparStep(0, true); lookoutStep(0, true);
  },
  reset(id) {
    const { spar: S, gun: G, dog: D, look: O } = road;
    if (id === 'guard') { S.att.cancel(); Object.assign(S, { x: SPAR.x, y: SPAR.y, facing: SPAR.face, n: 0, cool: 2.2, thrown: 0, dizzy: 0, turned: 0, lie: 0, up: null }); }
    if (id === 'startle') Object.assign(G, { fuse: 0, cool: .5 });
    road.ball = null; Object.assign(D, { x: HOUND.x, y: HOUND.y, facing: .35, st: 'sleep', t: 0, v: 0, lie: 1, sit: 0, armed: true });
    if (id === 'cover') { Object.assign(O, { see: 0, cool: 0 }); O.att.cancel(); road.toms = []; }
  },
  step(dt) {
    mover.coverAfter = person(yrig) && inCells(COVERS, mover) ? .25 : Infinity; mover.coverArc = .9;   // (cover is for the two walls' own ground, and a person's body: he does not sit down behind the well. coverArc: in the isometric view a single key goes 45 degrees to either wall, and that takes it too)
    if (!roadNear()) { if (mover.lookingBack) mover.lookBack(null); return; }
    road.t += dt; folkStep(dt); sparStep(dt); cannonStep(dt); houndStep(dt); lookoutStep(dt);
  },
  after() {
    if (!roadNear()) return;
    for (const p of road.folk) if (mover.bump(p)) { p.bumps++; hail(p, mover.x, mover.y, .45); }
    for (const t of [...pots, ...carries, ...southAll('goods')]) if (t.thrown && t.met !== t.thrown) { if (meets(t)) t.met = t.thrown; } else if (!t.thrown) t.met = null;   // (what he throws at them)
    const S = road.spar; blade.hits([S], () => !S.lie && !S.up && Math.hypot(S.x - mover.x, S.y - mover.y) < (blade.step === 3 ? coil.rr : 30) && (blade.step >= 2 || Math.abs(E.angDiff(mover.facing, Math.atan2(S.y - mover.y, S.x - mover.x))) < 1.3), () => {   // (his own cut at the sparring partner: reeling he is floored by it, else it is turned aside)
      if (S.dizzy > 0) { S.dizzy = S.thrown = 0; S.lie = 1.5; S.floored++; S.facing = Math.atan2(mover.y - S.y, mover.x - S.x); road.word = 'say.floored'; sfx('stomp'); game.shake(2); game.particles.dust(S.x, S.y, 1, 7, { speed: 34 }); }
      else { if (!S.att.busy) S.turned = .3; sfx('clang'); game.particles.sparks((S.x + mover.x) / 2, (S.y + mover.y) / 2, 17, 4); }
    });
  },
  still(dt) { if (!roadNear()) return; road.t += dt; road.ball = null; road.toms = []; folkStep(dt, true); sparStep(dt, true); cannonStep(dt, true); houndStep(dt, true); lookoutStep(dt, true); },
  targets: () => road.lock || (road.lock = [road.spar]),
  people: () => road.all || (road.all = [...road.folk, road.spar, road.dog, road.look]),
  struck(a) { if (a.ball === 2 || a.met || !roadNear() || !meets(a)) return false; if (a.ball) a.ball = 2; a.met = true; a.life = Math.min(a.life, 1.1); return true; },
  notice: () => [...road.folk, road.dog, road.look, road.gun.s],
  state: () => (!blade.state && !guard && !coil.on && !mover.lock && road.folk.some(p => Math.hypot(p.x - mover.x, p.y - mover.y) < 30) ? { sheathe: true } : null),   // (among people the sword is at his hip)
  words(m) {
    const is = (on, key, id) => flag(on, key, on ? W(id) : '');         // (a word is looked up while it is so)
    road.past = !!m.bumping && (road.past || road.folk.includes(m.bumped)); is(road.past, 'bumping', 'now.bumping');   // (a door burst with his shoulder turns it in too, and has a word of its own)
    is(m.startled > 0, 'startled', 'now.startled'); is(!!m.looksBack, 'looksBack', 'now.looking_back');
    is(m.inCover === 'low', 'coverLow', 'now.cover.low'); is(m.inCover === 'tall', 'coverTall', 'now.cover.tall'); is(m.peeking === 'over', 'peekOver', 'now.peek.over'); is(m.peeking === 'left' || m.peeking === 'right', 'peekOut', 'now.peek.out');
    if (road.word) { say(W(road.word)); road.word = null; }              // (a blow's word over those a knock has of its own)
  },
  draw(r) {
    if (!road || !r.visible(688, 776, 0, 330, 260, 260)) return;
    const live = PS.version === 'new', up = MOV_tall(r.view), onFig = (p, at) => { const o = r.w(p.x, p.y, 0), q = E.charView(r.view).p(at[0] - p.x, at[1] - p.y, at[2]); return [Math.round(o[0] + q[0]), Math.round(o[1] + q[1])]; }, who = (p, fig) => { r.shadow(p.x, p.y, 4.5, .4); r.actor(p.x, p.y, 0, (g, ox, oy) => fig(g, ox, oy)); };
    const O = road.look, S = road.spar, M = CANNON.mark, B = road.ball;
    if (live && r.visible(LOOKOUT.x, LOOKOUT.y + 60, 0, 160, 120, 60)) r.sightCone(O, { map, range: LOOKOUT.range, fov: LOOKOUT.fov, eye: 20, color: O.see >= 1 ? '#ff6a4a' : O.see > .05 ? '#ffc050' : '#ffe9a0', alpha: .2 });   // (what he sees, on the ground. eye: lower than his own, so that it is dark behind the low wall too, where a body that is down is hid)
    if (r.visible(M.x, M.y, 0, 60, 40, 8)) r.decal(g => { const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => r.w(M.x + i * M.w, M.y + j * M.h, 0)); for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), '#e8e2cc'); } });   // (the cannon's marked ground)
    for (const q of road.splats) r.decal(g => { const a = r.w(q.x, q.y, 0); px.blend(g, Math.min(1, 3 - q.t), 'normal', () => { px.ell(g, a[0], a[1], 4, 2.4, '#a8201c'); px.ell(g, a[0] - 1, a[1], 2, 1.2, '#d83a2c'); }); });
    for (const p of road.folk) who(p, (g, ox, oy) => p.rig.draw(g, ox, oy, r.view));
    who(S, (g, ox, oy) => S.rig.draw(g, ox, oy, r.view)); who(O, (g, ox, oy) => O.rig.draw(g, ox, oy, r.view));
    { const D = road.dog; r.shadow(D.x, D.y, 6, .4); r.actor(D.x, D.y, 0, (g, ox, oy) => houndDraw(g, ox, oy, E.charView(r.view))); }
    if (S.flash > 0 && S.rig.tip) { const at = S.rig.tip(), k = S.flash / .18, q = onFig(S, at), n = Math.round(3 + 6 * Math.sin(Math.PI * k)), m = n >> 1; r.overlay(g => { for (const [i, j, l] of [[1, 0, n], [0, 1, n], [.7, .7, m], [.7, -.7, m]]) px.line(g, q[0] - i * l, q[1] - j * l, q[0] + i * l, q[1] + j * l, '#fff3a8'); px.disc(g, q[0], q[1], 2, '#ffffff'); }); }   // (the flash at his blade's tip: press now)
    if (S.dizzy > 0 && !S.thrown) for (let i = 0; i < 3; i++) { const a = road.t * 5 + i * Math.PI * 2 / 3, x = S.x + Math.cos(a) * 7, y = S.y + Math.sin(a) * 7; r.queue(x, y, 33, g => { const [X, Y] = onFig(S, [x, y, 33]); px.rect(g, X - 1, Y, 3, 1, '#ffd84a'); px.rect(g, X, Y - 1, 1, 3, '#ffd84a'); px.dot(g, X, Y, '#ffffff'); }, { bias: .2 }); }
    if (B) { r.shadow(B.x, B.y, 2.6, .45); r.queue(B.x, B.y, B.z, g => { const a = r.w(B.x, B.y, B.z), b = r.w(B.x - B.vx * .03, B.y - B.vy * .03, B.z), k = r.view.scale; if (!B.n) px.blend(g, .45, 'normal', () => px.line(g, b[0], b[1], a[0], a[1], '#ffffff', 2)); px.disc(g, a[0], a[1], 2.8 * k, '#16141c'); px.disc(g, a[0] - .6, a[1] - .6, 1.9 * k, '#3c3a48'); px.dot(g, a[0] - k, a[1] - k, '#b8b8c8'); }, { bias: .05 }); }
    for (const q of road.toms) { r.shadow(q.x, q.y, 2, .4); r.queue(q.x, q.y, q.z, g => { const a = r.w(q.x, q.y, q.z), k = r.view.scale; px.disc(g, a[0], a[1], 2.5 * k, '#6a1412'); px.disc(g, a[0], a[1], 1.9 * k, '#d83a2c'); px.dot(g, a[0] - 1, a[1] - 1, '#ffb090'); px.rect(g, a[0] - 1, a[1] - 2.4 * k, 3, 1, '#4a8a3a'); }, { bias: .05 }); }
    if (!live) return;
    if (O.hey > 0) r.textAt(O.x, O.y, 46 * up, W('street.hey_1'), '#ffffff'); else if (O.see > .05) r.textAt(O.x, O.y, 46 * up, O.see >= 1 ? '!' : '?', O.see >= 1 ? '#ff6a4a' : '#ffe080', { scale: 2 });   // (he has seen something; he has seen him)
    for (const p of road.folk) if (p.hey > 0) r.textAt(p.x, p.y, 42 * up, W('street.hey_' + (p.says + 1)), '#ffffff');
    if (road.dog.bark > 0) r.textAt(road.dog.x, road.dog.y, 26 * up, W('street.woof'), '#ffe9a0');
  },
  info() {
    const { folk, spar: S, gun: G, dog: D, look: O } = road;
    return { crowd: Object.assign({}, CROWD), folk: folk.map(p => ({ x: p.x, y: p.y, hey: p.hey, bumps: p.bumps, vx: p.vx, vy: p.vy })), spar: { x: S.x, y: S.y, n: S.n, hits: S.hits, blocked: S.blocked, parried: S.parried, floored: S.floored, dizzy: S.dizzy, lie: S.lie, on: S.on, phase: S.att.phase, heavy: S.att === S.heavy, flashed: !!S.flashed, flash: S.flash },
      cannon: { x: CANNON.x, y: CANNON.y, mark: Object.assign({}, CANNON.mark), a: G.a, on: G.on, fuse: G.fuse, shots: G.shots, starts: G.starts, ball: road.ball && [road.ball.x, road.ball.y, road.ball.z] }, dog: { x: D.x, y: D.y, st: D.st, v: D.v, woken: D.woken, caught: D.caught, home: [HOUND.x, HOUND.y], wake: HOUND.wake },
      lookout: { x: O.x, y: O.y, sees: O.sees, see: O.see, thrown: O.thrown, hits: O.hits, range: LOOKOUT.range, air: road.toms.length } };
  }
});

/* ---- the range: aiming on the move (the plan's F13), seats to ride (F14) ---- */
// The bow's lane, in the west half. He stands on a bank of planks 12 high (BANK: a ramp at its west end, or a jump) and walks along it; before him,
// three cells north, stand three marks: one on a mast, over him; one at his chest; one at his feet (MARKS: how high the middle of each is). The yard's
// bow runs on the engine's aim (aim: true, its section 19a), and the range says what he aims at (mark). With no way given, by a keyboard alone, it is
// the nearest mark, and that one for as long as the string is back, so he can walk by it with his face to it; given a way, by the mouse or the right
// stick, the mark that lies it. So it is on the bank and the grass round it (SHOOT); anywhere else he aims as he does all over the yard. A bow hangs on
// a rack at the bank's west end (what the second slot readies, by one button), and at its east end stands a basket of balls: one in his hand
// (THINGS.ball) is the attack button's, as the bow is, and the engine's aim cocks his arm for it (aim: 'throw'). It stays his until he readies
// something else. Both are racks (RACKS.bow, RACKS.balls). Behind the marks a low wall of straw stops what goes by
const MARKS = [[62, 66], [65, 33], [68, 7]].map(([c, z]) => ({ x: C(c), y: 44 * T + 8, mid: z, r: z < 10 ? 6.5 : 8 })), BANK = { c0: 60, r0: 47, c1: 69, r1: 48, h: 12 }, SHOOT = { c0: 57, r0: 44, c1: 71, r1: 49 };
const ringsAt = (z, r) => [['bone', r, 2], ['wool', r * .72, 2.6], ['bone', r * .46, 3.1], ['gold', r * .22, 3.6]].map(([m, q, d]) => ['cyl', m, [0, 0, z], q, d, { rot: [-90, 0, 0], seg: 12 }]);   // (a mark's face, south: rings, each a little further out)
for (const m of MARKS) E.SHAPES['pgMark' + m.mid] = { parts: [...(m.mid > 10 ? [['cyl', 'oak', [0, -1.4, 0], m.mid > 40 ? 2 : 1.6, m.mid], ['mirror', 'x', ['box', 'oak', [0, -1.4, 0], [m.mid > 40 ? 12 : 9, 2, 1.6]]]] : [['box', 'oak', [0, -2.4, 0], [3, 2, 7]]]), ...ringsAt(m.mid, m.r)], foot: [-3, -3, 3, 2] };
E.SHAPES.pgBowRack = { parts: [['box', 'walnut', [0, 0, 0], [10, 5, 1.6]], ['mirror', 'x', ['box', 'walnut', [3.5, 0, 1.6], [1.6, 1.6, 10]]], ['box', 'walnut', [0, 0, 10], [10, 1.6, 1.6]]] };   // (the bow itself is drawn on it while it is not his)
E.SHAPES.pgBalls = { parts: [['lathe', 'straw', [0, 0, 0], [[0, 0], [4, 0], [5, 6], [4.2, 6], [3.6, 3], [0, 3]]], ['ring', 4, 2.1, ['ball', 'wool', [0, 0, 5.4], 1.9]], ['ball', 'wool', [0, 0, 7.4], 1.9]] };
// The seats, on the dirt south of the bank and in the east half: a horse, a cart, a boat on a pond and a bench on its shore (the engine's section
// 19z: hero.sit, hero.stand, and E.seat for the use button, which gets him on and off; a jump press gets him off too). The engine has him on the
// seat, his hands on what they hold, thrown back as the ride gathers speed and leaning into its turns; what the stick does while he sits is the
// yard's (rideStep): pushed a way, the ride comes round to it and goes there, with the sprint button faster. They go wherever the ground is level
// and free (map.solidFits: not through a wall, a thing or a person, nor up a step), so the lane is a road; the boat keeps to its pond.
//   RIDES   each is a solid of the map. home: where it stands and is put back, and the way it faces; high: how high its sign hangs, which goes with it;
//           at, legs, astride, hands, facing, out: its seat's, as E.seat takes them; range: how near he has to be; go and fast, its speeds; acc and
//           brake; turn: how fast it comes round, radians a second, and spin: the share of that it has standing still; back: how fast it backs (0: it
//           turns on the spot instead); water: it keeps to the pond; still: it goes nowhere; now: the band's word
//   parts   he sits in the middle of it, so it is drawn in pieces, each with the way off the middle it stands on (in the shape's own frame): one on
//           the camera's side of him is drawn over him, the others under (rideOrder)
//   cart    a stove at its back drives it, a bar before the seat steers it. It cannot turn where it stands: the stick pulled back, it brakes, then backs
//           round
//   horse   he sits astride. Its gait is a walk with the walk key or a light push, a trot, and a gallop; its back goes up and down, and he with it
//   boat    he rows it with his back to the way it goes. With no shore by it there is nowhere to stand: he stays in it, and the yard says so
const BAR = t => ['group', [0, 4.2, 9], t * 14, [['cyl', 'iron', [0, 0, 0], .9, 10], ['box', 'walnut', [0, 0, 10], [12, 1.5, 1.5]]]];
const HOOF = { walk: { A: 17, K: 30, s: .62, lag: [0, .5, .25, .75], up: .35, n: 2 }, trot: { A: 25, K: 50, s: .5, lag: [0, .5, .5, 0], up: 1.2, n: 2 }, gallop: { A: 37, K: 78, s: .36, lag: [0, .12, .5, .62], up: 1.9, n: 1 } }, HOOF_N = 8;   // (a gait: how far a leg swings, degrees; how far its knee folds; the share of the round its foot is down; each leg's lag (hind left, hind right, fore left, fore right); how far its back goes up, and how often in a round)
const hoofUp = (g, u) => g ? HOOF[g].up * Math.sin(u * Math.PI * 2 * HOOF[g].n) : 0, hoofSeen = R => hoofUp(R.g, (R.p.f || 0) / HOOF_N);   // (hoofSeen: how far up its back is in the pose of the round it is drawn in, one of HOOF_N: what is on it or tied to it is drawn by that one)
const hoofLeg = (g, u, i) => {   // [the swing, the knee], degrees, of leg i at u of the round
  if (!g) return [i < 2 ? -3 : 2, 0]; const G = HOOF[g], v = (u + G.lag[i]) % 1;
  if (v < G.s) return [G.A * (1 - 2 * v / G.s), 0]; const w = (v - G.s) / (1 - G.s); return [-G.A * Math.cos(w * Math.PI), -G.K * Math.sin(w * Math.PI)]; };
const BOAT_WOOD = { hull: '#8e5a34 noise', rim: '#d8ac6c noise' };
Object.assign(E.SHAPES, {
  pgSettle: { parts: [['box', 'oak', [0, 1, 4], [26, 8, 1.4]], ['mirror', 'x', ['box', 'walnut', [11, 1, 0], [2, 7, 4]]]], foot: [-13, -4, 13, 2] },
  pgSettleBack: { parts: [['row', 2, [0, 0, 4.5], ['box', 'oak', [0, -3.6, 7.6], [26, 1.4, 3]]], ['mirror', 'x', ['box', 'walnut', [11, -4, 0], [2, 1.4, 15]]]] },
  pgCart: { foot: [-9.5, -16, 9.5, 15], params: { w: 0 }, make: ({ w }) => [['box', 'oak', [0, 0, 6.5], [15, 30, 2]], ['mirror', 'x', ['box', 'walnut', [7.6, 0, 7], [1, 31, 2.4]]], ['box', 'walnut', [0, 15, 7], [16, 1.2, 3.4]], ['box', 'walnut', [0, -3.5, 8.5], [12, 6, 6.5]], ['box', 'wool', [0, -3.5, 15], [12.5, 6.5, 1.5]],
    ...[[-1, 9.5], [1, 9.5], [-1, -9.5], [1, -9.5]].flatMap(([i, y]) => [['cyl', 'iron', [i * 8.6 - .9, y, 5.2], 5.2, 1.8, { rot: [0, 90, 0], seg: 14 }], ['group', [i * 9.6, y, 5.2], [w * 22.5, 0, 0], [['box', 'birch', [0, 0, -4], [.7, 1.4, 8]], ['box', 'birch', [0, 0, -.7], [.7, 8, 1.4]]]]])] },
  pgCartStove: { parts: [['cyl', 'iron', [0, -11.4, 8.5], 5.2, 9], ['cyl', 'steel', [0, -11.4, 15], 5.6, 1.2], ['cyl', 'iron', [0, -11.4, 17.5], 5.2, 2.4, { r2: 1.6 }], ['cyl', 'iron', [0, -12, 19], 1.5, 11], ['cyl', 'steel', [0, -12, 29], 2, 1.4], ['box', 'flame', [0, -16.2, 10.4], [4, 1, 3]], ['box', 'walnut', [0, -6.9, 12], [12, 1.2, 10]]] },   // (and the seat's back, before the stove)
  pgCartBar: { params: { t: 0 }, make: ({ t }) => [BAR(t)] },
  pgHorse: { foot: [-5, -12, 5, 13], mats: { coat: '#9a5c34 noise', sock: '#e0d4c0', mane: '#3a2620', hoof: '#2a2226' }, params: { g: '', f: 0 }, make: ({ g, f }) => { const u = f / HOOF_N, up = hoofUp(g, u), z = 15.4 + up;
    return [['lathe', 'coat', [0, -11, z], [[0, 0], [3.2, .6], [4.7, 3.4], [4.2, 10], [4.6, 16], [3.6, 20.4], [0, 21.6]], { rot: [-90, 0, 0], seg: 12 }], ['cyl', 'mane', [0, -10.6, z + 2], 1.5, 11, { r2: .6, rot: [g === 'gallop' ? 118 : g ? 148 : 163, 0, 0] }],
      ['cyl', '#3a5a9a cloth', [0, -5, z], 4.9, 8, { rot: [-90, 0, 0], seg: 12 }], ['box', 'leather', [0, -1.2, z + 4.2], [5, 6.4, 1.4]], ['box', 'leather', [0, -4.6, z + 4.6], [5, 1.3, 2.4]], ['box', 'leather', [0, 2.2, z + 4.6], [2.2, 1.2, 2.2]],
      ...[[-2.5, -8, 0], [2.5, -8, 1], [-2.4, 6.5, 2], [2.4, 6.5, 3]].map(([x, y, i]) => { const [a, k] = hoofLeg(g, u, i); return ['group', [x, y, z - 1.4], [a, 0, 0], [['cyl', 'coat', [0, 0, -7], 1.5, 7.6, { r2: 2.4 }], ['group', [0, 0, -6.8], [k, 0, 0], [['cyl', 'sock', [0, 0, -6], 1.15, 6.2, { r2: 1.4 }], ['cyl', 'hoof', [0, .3, -7.4], 1.8, 1.7, { r2: 1.4 }]]]]]; })]; } },
  pgHorseHead: { mats: { coat: '#9a5c34 noise', mane: '#3a2620', nose: '#6a3c24', rein: '#2a1a14' }, params: { g: '', f: 0 }, make: ({ g, f }) => { const u = f / HOOF_N, up = hoofUp(g, u), n = g ? 4 * Math.sin(u * Math.PI * 2 * HOOF[g].n + 1) : 0, a = (g === 'gallop' ? -48 : -33) + n;
    return [['group', [0, 6.6, 15.6 + up], [a, 0, 0], [['cyl', 'coat', [0, 0, 0], 3.7, 14, { r2: 2.3 }], ['box', 'mane', [0, -2.6, 2], [1.5, 2.6, 13]], ['group', [0, .4, 13.4], [-88, 0, 0], [['cyl', 'coat', [0, 0, -1.6], 2.5, 8, { r2: 1.8 }], ['cyl', 'nose', [0, 0, 6.2], 1.9, 2.6, { r2: 1.6 }], ['cyl', 'rein', [0, 0, 5], 2.15, .9], ['mirror', 'x', ['cyl', 'coat', [1.3, -1.7, 0], .9, 3.4, { r2: .3, rot: [105, 0, 0] }]]]]]]]; } },
  pgBoat: { mats: BOAT_WOOD, foot: [-7, -15, 7, 15], parts: [['prism', 'hull', [0, 0, 0], [[-5.5, -13], [5.5, -13], [6.4, 4], [4, 11], [0, 15], [-4, 11], [-6.4, 4]], 1.6, { axis: 'z' }], ['box', 'oak', [0, 2.5, 5], [12, 4.4, 1.4]], ['box', 'oak', [0, -9, 4], [11, 3.4, 1.2]], ['mirror', 'x', ['row', 2, [0, 2.4, 0], ['box', 'iron', [6.4, -2.5, 6], [.9, .9, 5.4]]]]] },
  pgBoatL: { mats: BOAT_WOOD, parts: [['box', 'hull', [6.3, -4.6, 0], [1.3, 17, 6.6], { rot: -3 }], ['box', 'rim', [6.4, -4.6, 6.6], [1.9, 17.4, 1], { rot: -3 }], ['box', 'hull', [4.9, 7.4, 0], [1.3, 8.4, 7], { rot: 22 }], ['box', 'rim', [5, 7.4, 7], [1.9, 8.8, 1], { rot: 22 }]] },
  pgBoatR: { mats: BOAT_WOOD, parts: [['box', 'hull', [-6.3, -4.6, 0], [1.3, 17, 6.6], { rot: 3 }], ['box', 'rim', [-6.4, -4.6, 6.6], [1.9, 17.4, 1], { rot: 3 }], ['box', 'hull', [-4.9, 7.4, 0], [1.3, 8.4, 7], { rot: -22 }], ['box', 'rim', [-5, 7.4, 7], [1.9, 8.8, 1], { rot: -22 }]] },
  pgBoatBow: { mats: BOAT_WOOD, parts: [['mirror', 'x', ['box', 'hull', [1.9, 12.8, 0], [1.3, 5.4, 7.8], { rot: 45 }]], ['mirror', 'x', ['box', 'rim', [1.9, 12.8, 7.8], [1.8, 5.8, 1], { rot: 45 }]]] },
  pgBoatStern: { mats: BOAT_WOOD, parts: [['box', 'hull', [0, -13, 0], [11.6, 1.3, 6.6]], ['box', 'rim', [0, -13, 6.6], [12.4, 1.9, 1]]] },
  pgBale: { parts: [['box', 'straw', [0, 0, 0], [15, 10, 9]], ['mirror', 'x', ['box', 'leather', [4, 0, -.1], [1, 10.3, 9.3]]]] }
});
const RIDES = [
  { id: 'cart', high: 44, shape: 'pgCart', home: [C(72), C(53.5), 0], at: [0, -2.6, 16.5], legs: 8, hands: [[5, 4.6, 20.6], [-5, 4.6, 20.6]], range: 23, go: 78, fast: 128, acc: 85, brake: 190, turn: 2.1, spin: .16, back: 30, parts: [['pgCartStove', [0, -1]], ['pgCartBar', [0, 1]]], now: 'driving' },
  { id: 'horse', high: 46, shape: 'pgHorse', home: [C(60.5), C(50.6), 0], at: [0, -1.2, 21], legs: 12.5, astride: true, fights: true, hands: [[1.8, 5.6, 25], [-1.8, 5.6, 25]], range: 23, go: 96, fast: 176, acc: 170, brake: 230, turn: 3.1, spin: 1, back: 0, parts: [['pgHorseHead', [0, 1]]], now: 'riding' },
  { id: 'boat', high: 34, shape: 'pgBoat', home: [C(77), 48 * T - 9, 0], at: [0, 2.2, 6.4], facing: Math.PI, legs: 5, hands: [[0, 0, 0], [0, 0, 0]], range: 24, go: 46, fast: 66, acc: 60, brake: 26, turn: 1.15, spin: .55, back: 0, water: true, parts: [['pgBoatL', [1, 0]], ['pgBoatR', [-1, 0]], ['pgBoatBow', [0, 1]], ['pgBoatStern', [0, -1]]], now: 'rowing' },
  { id: 'seat', high: 25, shape: 'pgSettle', home: [C(71), C(46), 0], at: [0, 1.6, 5.4], legs: 5.4, range: 24, out: [0, 13], still: true, front: true, parts: [['pgSettleBack', [0, -1]]], now: 'sitting' }
];
let rideWant = null, rides = [], marks = [], aimed = null, hitAll = 0;
/** onto a ride, or onto the range's bench from as far as its prompt shows (he walks to that) */
const getOn = R => { if (mover.sit(R.seat, R.front ? { reach: 64 * Math.max(1, mover.size || 1) } : undefined)) { gest = null; blade.cancel(); sfx('pickup'); } else { if (mover.z + mover.h < R.seat.z + R.legs) say(W('say.too_high')); sfx('bump'); } };   // (half his size, the saddle is over his head)
const rideOf = S => rides.find(R => R.seat === S), onRide = () => mover && mover.seated ? rideOf(mover.seated) || null : null;
const onWay = () => mover.seating === 'walk' || mover.seating === 'pull' || mover.seating === 'push';   // (on his way to a seat, pulling a chair out or pushing it in: on his feet, not on it)
const sitsOn = S => mover.seated === S && !onWay();   // (on a seat, or getting on or off it, or it going in or out under him)
/** may a ride stand there, turned so? On the ground where it is level and free, and nobody in its way; on the water where all of it is afloat */
function rideFits(R, x, y, a) {
  const s = R.sol, c = Math.cos(a - Math.PI / 2), n = Math.sin(a - Math.PI / 2);
  if (R.water) { for (const i of [-1, 0, 1]) for (const j of [-1, -.5, 0, .5, 1]) { const X = i * (s.hx + .5), Y = j * (s.hy + .5); if (map.floorAt(x + X * c - Y * n, y + X * n + Y * c) !== 'deep') return false; } }
  else if (!map.solidFits(s, x, y, 0, { facing: a })) return false;
  return !rideFolk.some(p => Math.abs((p.z || 0)) < 20 && rideOn(R, x, y, a, p) && (!rideOn(R, R.x, R.y, R.a, p) || Math.hypot(p.x - x, p.y - y) < Math.hypot(p.x - R.x, p.y - R.y)));   // (one who has come up against it himself only keeps it from coming nearer)
}
/** would it touch somebody, standing there, turned so? */
const rideOn = (R, x, y, a, p) => { const dx = p.x - x, dy = p.y - y, c = Math.cos(a - Math.PI / 2), n = Math.sin(a - Math.PI / 2); return Math.abs(dx * c + dy * n) < R.sol.hx + 4 && Math.abs(dy * c - dx * n) < R.sol.hy + 4; };
let rideFolk = [];   // (who it stops for: the yard's people, and any other ground's, as they stand this step)
/** a step of a ride: the stick of whoever sits on it, and where that takes it */
function rideStep(R, dt, I) {
  const on = mover.seated === R.seat && !mover.seating, s = on ? mover.seatStick : [0, 0], push = Math.min(1, Math.hypot(s[0], s[1])) * (on && I.down('walk') ? .42 : 1), was = R.v;
  let want = 0, turn = 0;
  if (push > .12) {
    const d = E.angDiff(R.a, Math.atan2(s[1], s[0])), far = Math.abs(d); R.backs = R.back > 0 && (R.backs ? far > 1.25 : far > 2.2 && R.v < 12);
    want = R.backs ? -R.back * push : (on && I.down('sprint') ? R.fast : R.go) * push * (1 - .62 * Math.min(1, far / 1.5)); if (!R.backs && R.back > 0 && far > 2.2) want = 0;   // (a way behind it: the cart brakes, then backs)
    turn = E.clamp(d * 5, -1, 1) * R.turn * E.clamp(R.spin + Math.abs(R.v) / (R.go * .6), 0, 1) * (1 - .25 * E.clamp(R.v / R.fast, 0, 1));
  } else R.backs = false;
  R.v = E.approach(R.v, want, dt * (Math.abs(want) < Math.abs(R.v) || want * R.v < 0 ? R.brake : R.acc)); R.w = E.approach(R.w, turn, dt * R.turn * 7);
  R.hit = Math.max(0, R.hit - dt);
  if (Math.abs(R.v) > .01 || Math.abs(R.w) > .001) {
    const put = (x, y, a) => rideFits(R, x, y, a) && (R.x = x, R.y = y, R.a = a, true), a = R.a + R.w * dt, dx = Math.cos(R.a) * R.v * dt, dy = Math.sin(R.a) * R.v * dt, x = R.x, y = R.y;
    if (!put(x + dx, y + dy, a)) {                                       // something is in its way: along it where that is free, and round where a step aside gives it the room
      const slid = put(x + dx, y, R.a) ? Math.abs(Math.cos(R.a)) : put(x, y + dy, R.a) ? Math.abs(Math.sin(R.a)) : 0; R.v *= slid > .3 ? 1 - dt * 3 : 0;
      if (!put(R.x, R.y, a)) for (let i = 0; i < 16 && Math.abs(R.w) > .05; i++) { const k = i * Math.PI / 4, q = i < 8 ? .7 : 1.8; if (put(R.x + Math.cos(k) * q, R.y + Math.sin(k) * q, a)) break; }
      if (Math.abs(was) > 46 && !R.v && !(R.hit > 0)) { R.hit = .5; sfx('thud'); game.shake(1.5); game.particles.dust(R.x + Math.cos(R.a) * 14 * Math.sign(was), R.y + Math.sin(R.a) * 14 * Math.sign(was), 2, 5, { speed: 34 }); }
    }
    R.gone += Math.hypot(R.x - x, R.y - y);
  }
  if (on && !R.water) { const V = game.view, x = -Math.sin(R.a) * V.fx + Math.cos(R.a) * V.fy; R.seat.out = [(x < 0 ? 1 : -1) * (R.sol.hx + mover.r + 1.5), R.seat.at[1]]; }   // (he gets off on the side the camera is on, where there is room: not behind it, out of sight. x: how far its right is toward the camera)
  rideLook(R, dt, on, I);
}
/** what shows on a ride of how it goes: the cart's wheels, its bar and its smoke; the horse's gait and its hooves; the boat's oars */
function rideLook(R, dt, on, I) {
  const S = R.seat, v = R.v, sp = Math.abs(v);
  if (R.id === 'cart') {
    R.turned = E.approach(R.turned, E.clamp(R.w / 1.2, -1, 1), dt * 7); const t = Math.round(R.turned * 2); S.hands = [[5, 4.4 + t * 1.2, 20.6], [-5, 4.4 - t * 1.2, 20.6]]; R.bar = t;
    R.puff -= dt * (.6 + sp / 24); if (on && R.puff <= 0) { R.puff = .5; const q = E.pointOn(R.sol, [0, -12, 31]); game.particles.smoke(q[0], q[1], q[2], 1, { size: 2.6, color: '#8a8494' }); }
    R.p = { w: ((Math.round(R.gone * Math.sign(v || 1) / 5.2 / (Math.PI / 8)) % 4) + 4) % 4 };
  } else if (R.id === 'horse') {
    const g = sp < 5 && Math.abs(R.w) < .4 ? '' : sp < 62 ? 'walk' : sp < 124 ? 'trot' : 'gallop'; if (g !== R.g) { R.g = g; if (!g) R.u = 0; }
    if (g) { const G = HOOF[g], u = R.u; R.u += dt * E.clamp(sp * G.s / (2 * 14 * Math.sin(G.A * Math.PI / 180)) * .8, 1.1, 4.4);
      for (let i = 0; i < 4; i++) if (Math.floor(R.u + G.lag[i]) !== Math.floor(u + G.lag[i])) { const q = E.pointOn(R.sol, [i & 1 ? 2.4 : -2.4, i < 2 ? -6 : 9, 0]); sfx('step', { vol: g === 'walk' ? 1 : 1.9, pitch: .42 + .06 * (i & 1) }); if (g === 'gallop' || (g === 'trot' && i & 1)) game.particles.dust(q[0], q[1], 1, g === 'gallop' ? 2 : 1, { speed: 22 }); }   // (a hoof comes down)
      R.u %= 1; }
    const f = Math.floor(R.u * HOOF_N) % HOOF_N; R.p = { g, f }; S.at = [0, -1.2, 21 + hoofUp(g, R.u)];
  } else if (R.id === 'boat') {                                          // a stroke: the hands reach aft, the blades go in, he pulls them to his chest and the boat runs, and they come out and go forward again
    const pull = on && Math.hypot(mover.seatStick[0], mover.seatStick[1]) > .12, u = R.u; if (pull || R.u > 0) { R.u += dt * (on && I.down('sprint') ? 1.15 : .85); if (R.u >= 1) R.u = pull ? R.u - 1 : 0; }
    if (pull && u < .5 && R.u >= .5) { for (const i of [17, -17]) { const q = E.pointOn(R.sol, [i, 4, 0]); if (map.floorAt(q[0], q[1]) === 'deep') splash(q[0], q[1], 3); } sfx('whoosh', { vol: .7, pitch: .7 }); }
    R.k = E.approach(R.k, R.u > 0 ? 1 : 0, dt * 4); const ph = R.u * Math.PI * 2, y = -4 + 2.9 * Math.cos(ph) * R.k, z = 11.4 - 1.3 * Math.sin(ph) * R.k;   // (from -1.1, his chest, to -6.9, as far as he reaches: y is aft)
    if (on) S.out = shoreBy(R);
    S.hands = [[-2.6, y, z], [2.6, y, z]]; S.at = [0, 2.2, 6.4 + .25 * Math.sin(yt * 1.7)];
  }
}
/** the nearest ground to the boat's seat that he can step out onto, as the seat's out takes it (a point of the boat's own), or undefined */
function shoreBy(R) {
  const p = E.pointOn(R.sol, R.seat.at), s = R.sol;
  for (let d = 12; d <= 19 + mover.r; d += 3) for (let i = 0; i < 16; i++) { const x = p[0] + Math.cos(i * Math.PI / 8) * d, y = p[1] + Math.sin(i * Math.PI / 8) * d, X = (x - s.px) * s.c + (y - s.py) * s.s, Y = -(x - s.px) * s.s + (y - s.py) * s.c; if ((Math.abs(X) > s.hx + mover.r || Math.abs(Y) > s.hy + mover.r) && map.standable(x, y, 0, mover.r)) return [X, Y]; }
}
/** a ride put where it stands now, as it looks now */
const ridePut = R => map.moveSolid(R.sol, R.x, R.y, 0, { facing: R.a, params: R.p });
const rideHome = R => { Object.assign(R, { x: R.home[0], y: R.home[1], a: R.home[2], v: 0, w: 0, u: 0, k: 0, g: '', p: {}, gone: 0, turned: 0, bar: 0, puff: 0, hit: 0, backs: false }); ridePut(R); };
/** is he on it, for the order they are drawn in: in its seat, or getting on or off with his middle in over its side. Until then he stands beside it, and he and its pieces are sorted by where
 *  they stand (the near side of the boat was drawn over a man still on the shore) */
const aboard = R => { if (!R || onRide() !== R || onWay()) return false; if (!mover.seating) return true; const s = R.sol, dx = mover.x - s.x, dy = mover.y - s.y; return Math.abs(dx * s.c + dy * s.s) < s.hx - 1 && Math.abs(dy * s.c - dx * s.s) < s.hy - 1; };
/** the way the pieces of a ride are drawn while he is on it: r.shape's bias that puts one just over him, or just under. Its solid is the yard's to
 *  draw, with everything that is solid; his own bias, over that, is rideBias's (the yard's draw asks it with the bench's) */
const rideOrder = (r, R) => Math.max(r.view.order(R.sol.px, R.sol.py, 0) + .006, r.view.order(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)));
const rideBias = r => { const R = PS.version === 'new' && onRide(); return aboard(R) ? rideOrder(r, R) - r.view.order(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)) : 0; };
// a point of a thing standing on the ground as its shape is drawn (a steep view draws shapes from a lower angle: yardDraw's atShape says the same)
const shapeAt = (r, bx, by, bz = 0) => { const o = r.w(bx, by, bz), v = r.view.pitchDeg >= 70 ? E.charView(r.view) : r.view; return p => { const q = v.p(p[0] - bx, p[1] - by, p[2] - bz); return [Math.round(o[0] + q[0]), Math.round(o[1] + q[1])]; }; };
/** a rider astride, while he is drawn: his hips and his legs sit in the saddle that is drawn, which goes by the horse's poses (hoofSeen), where his chest and his head go up and down with the
 *  seat, smoothly; and the leg on the far side of the horse is behind it, and he is drawn over it, whole: so for a view that sees the horse from a side that leg is folded into his hip. His joints
 *  are back as they were once the view has been (they are his figure's: the next step goes on from them) */
let legs = null;
const ASTRIDE = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], rideLegsBack = () => { if (legs) for (const k of ASTRIDE) if (legs.J[k] === legs.now[k]) legs.J[k] = legs.was[k]; legs = null; };
function rideLegs(r) {
  const J = yrig && yrig.J, R = onRide(); rideLegsBack(); if (!J || !J.kneeL || !R || !R.astride || mover.seating) return;
  const V = r.view, k = (-Math.sin(yrig.facing) * V.fx + Math.cos(yrig.facing) * V.fy) / (Math.hypot(V.fx, V.fy) || 1), far = TOOLS.bones ? null : k > .3 ? 'L' : k < -.3 ? 'R' : null, up = (hoofSeen(R) - (R.seat.at[2] - R.at[2])) / (yrig.o.size || 1);   // (k: how far his right side is toward the camera)
  legs = { J, was: {}, now: {} }; for (const q of ASTRIDE) { legs.was[q] = J[q]; J[q] = legs.now[q] = [J[q][0], J[q][1], J[q][2] + up]; }
  if (far) J['knee' + far] = legs.now['knee' + far] = J['foot' + far] = legs.now['foot' + far] = J.hipC.slice(); r.overlay(rideLegsBack);
}
Object.assign(GROUNDS.range, {
  rows(fill) {
    fill(58, 50, 83, 55, 'y'); fill(60, 43, 70, 43, '9');                 // the dirt to ride on, and the straw behind the marks
    fill(BANK.c0, BANK.r0, BANK.c1, BANK.r1, 't'); fill(BANK.c0 - 1, BANK.r0, BANK.c0 - 1, BANK.r1, 'z');   // the bank, and its ramp
    fill(72, 42, 83, 48, ','); fill(73, 43, 82, 47, '~');                 // the pond, in a ring of sand
  },
  enter() {
    for (const c of [65, 79]) map.solid('pgBale', C(c), C(52), 0, { facing: c > 70 ? 2 : 1.2 });   // two bales to ride round
    marks = MARKS.map(m => { map.solid('pgMark' + m.mid, m.x, m.y, 0); return { x: m.x, y: m.y, z: m.mid - 2, h: 4, r: m.r, mid: m.mid, hits: 0, shake: 0, down: false }; }); aimed = null; hitAll = 0;
    rides = RIDES.map(K => { const R = Object.assign({}, K), sol = R.sol = map.solid(K.shape, K.home[0], K.home[1], 0, { facing: K.home[2], hides: false, bias: .0001 });   // (a bias: sorted whole, for its rider and its parts go by the one point: rideOrder)
      R.seat = E.seat({ on: sol, at: K.at, legs: K.legs, facing: K.facing || 0, astride: !!K.astride, fights: !!K.fights, hands: K.hands, out: K.out, reach: K.front ? undefined : K.range, front: !!K.front }); R.sign = YARD_SIGNS.find(s => s[3] === K.id); rideHome(R);
      useHow.set(R.seat, { kind: 'seat', range: K.range, id: () => sitsOn(R.seat) ? (K.still ? 'get_up' : 'get_off') : K.id, word: () => sitsOn(R.seat) ? (K.still ? 'get_up' : 'get_off') : null }); return R; });
  },
  reset(id) { const R = rides.find(R => R.id === id); if (R) rideHome(R); else if (id === 'aim') { aimed = null; for (const m of marks) m.down = false; } },
  step(dt, I) {
    if (rideWant) {                                                       // the step or two to a ride he was told to get on; the stick, pushed anew, takes him elsewhere
      const w = rideWant, dx = w.R.seat.x - mover.x, dy = w.R.seat.y - mover.y, d = Math.hypot(dx, dy) || 1; w.time -= dt; if (!pushed()) w.stick = false;
      if (mover.seated || mover.action || d > 1.5 * wantFar() || (pushed() && !w.stick)) rideWant = null;
      else if (w.time <= 0) { rideWant = null; sfx('bump'); }
      else if (!mover.onGround) { /* (off the bank's edge on his way: on as he lands) */ }
      else if (d <= w.R.range + mover.r) { rideWant = null; getOn(w.R); }
      else if (!stepTo([w.R.seat.x, w.R.seat.y], BANK.h + 4)) { rideWant = null; sfx('bump'); } }
    rideFolk = [vill, drill, ...(sentry.lie > 0 || sentry.up ? [] : [sentry]), ...southAll('people')];
    for (const R of rides) {
      if (R.seat.rider && R.seat.rider !== mover) R.seat.rider = null;    // (a body the yard has put away, at a reset point or a switch of version, sits on nothing)
      if (!R.still) { rideStep(R, dt, I); ridePut(R); }
      R.sign[0] = R.x; R.sign[1] = R.y; R.sign[2] = mover.seated === R.seat ? -400 : R.high;   // (its sign goes with it, and is put away while he sits on it: he is at its station, and reads its line)
    }
    const R = onRide(); if (R && !person(yrig) && (!mover.seating || mover.seating === 'walk') && !mover.stand()) mover.respawn();   // (another hero, and no person's body: he gets off, or goes no further on his way to it)
    for (const m of marks) m.shake = Math.max(0, m.shake - dt);
  },
  held() { const R = onRide(); return R && mover.seating !== 'out' ? R.seat : null; },
  usable(out, free) { if (free) for (const R of rides) out.push(R.seat); },
  use(t) {
    const R = rideOf(t); if (!R) return false;
    if (mover.seated === t) { if (sitsOn(t) && !mover.stand()) { say(W('say.no_shore')); sfx('bump'); } }   // (on his way to it, a press lets him go on)
    else if (!R.front && Math.hypot(t.x - mover.x, t.y - mover.y) > R.range + mover.r) rideWant = { R, time: 1.4, stick: pushed() };   // (a step or two nearer first: the prompt comes up as he runs at it)
    else getOn(R);
    return true;
  },
  state: () => (mover.seated && !saddleArmed() ? { sheathe: true } : null),   // (no blade in a hand that holds the reins, or lies in his lap)
  how() { const R = onRide(); return R && !R.still && !mover.seating ? R.id === 'horse' ? riderLine() : 'ride.' + R.id : null; },
  bias: rideBias,
  parked: () => rides.filter(R => !R.water && !R.still),
  targets: () => marks,
  mark(way) {
    if (!inCells(SHOOT, mover) || mover.seated || inCells(LOW, mover)) return aimed = null;   // (at the low wall, in a saddle and at the gun on its post there are other marks: LOW, SADDLE, POST)
    if (way === null && mover.aiming && aimed) return aimed;              // (the string is back: he keeps to it)
    const off = m => Math.abs(E.angDiff(way === null ? mover.facing : way, Math.atan2(m.y - mover.y, m.x - mover.x)));
    let best = null, bd = way === null ? 1e9 : .3; for (const m of marks) { const d = way === null ? Math.hypot(m.x - mover.x, m.y - mover.y) + 22 * off(m) : off(m); if (d < bd) { bd = d; best = m; } }   // (by a keyboard alone: the nearest, and of two as near the one he faces more. Pointed: the one the way goes to, within .3 of it; else the way itself)
    return aimed = best;
  },
  struck(a) {
    if (a.ball === 2) return false; const m = marks.find(m => Math.abs(a.x - m.x) < m.r + 1 && Math.abs(a.z - m.mid) < m.r + 1 && Math.abs(a.y - m.y - 1) < 4); if (!m) return false;
    m.hits++; m.shake = .4; m.down = true; a.y = m.y + 3; sfx(a.ball ? 'bump' : 'hit'); if (a.ball) { a.vx *= -.18; a.vy *= -.18; a.vz = 20; a.ball = 2; } else { a.stuck = 1; a.life = 5; }
    say(W(a.pw > .9 ? 'say.bullseye' : 'say.on_mark')); if (marks.every(q => q.down)) { hitAll++; for (const q of marks) q.down = false; say(W('say.all_marks')); sfx('powerup'); }
    return !a.ball;
  },
  notice: () => rides.filter(R => R.id === 'horse' && R.seat.rider !== mover).map(R => Object.assign(R.eye || (R.eye = { z: 14, h: 14 }), { x: R.x + Math.cos(R.a) * 14, y: R.y + Math.sin(R.a) * 14 })),
  words() { const R = onRide(); for (const K of rides) flag(R === K && !mover.seating, 'ride_' + K.id, W('now.' + K.now)); flag(mover.aiming && isHis('ball') && !!mover.nocked, 'cocked', W('now.cocked')); },
  draw(r) {
    rideLegs(r);
    for (const R of rides) {
      if (!r.visible(R.x, R.y, 0, 60, 60, 70)) continue;
      const own = r.view.order(R.sol.px, R.sol.py, 0), on = PS.version === 'new' && aboard(R), at = on ? rideOrder(r, R) : own + .004, c = Math.cos(R.a - Math.PI / 2), n = Math.sin(R.a - Math.PI / 2), l = Math.hypot(r.view.fx, r.view.fy) || 1, S = shapeAt(r, R.x, R.y);
      for (const [id, [x, y]] of R.parts) { const k = ((x * c - y * n) * r.view.fx + (x * n + y * c) * r.view.fy) / l; r.shape(id, R.x, R.y, 0, { facing: R.a, hides: false, shadow: false, bias: at - own + (k > .15 ? .002 + k * .001 : -.002 + k * .001), params: id === 'pgHorseHead' ? R.p : id === 'pgCartBar' ? { t: R.bar } : undefined }); }
      if (R.id === 'horse' && on && !mover.seating) for (const h of ['L', 'R']) r.queue(R.x, R.y, 0, g => { const a = (R.g === 'gallop' ? 48 : 33) * Math.PI / 180, b = a + 88 * Math.PI / 180, p = S(E.pointOn(R.sol, [h === 'L' ? 2 : -2, 6.6 + 13.4 * Math.sin(a) + 5.5 * Math.sin(b), 15.6 + hoofSeen(R) + 13.4 * Math.cos(a) + 5.5 * Math.cos(b)])), q = S(yrig.hand(h)); E.px.line(g, p[0], p[1], q[0], q[1], '#2a1a14'); }, { bias: at - own + .004 });   // (the reins)
      if (R.id === 'boat') for (const i of [0, 1]) { const x = i ? 7 : -7, H = R.seat.hands[i], k = 2.35, B = [x + (x - H[0]) * k, -2.5 + (-2.5 - H[1]) * k, Math.max(.4, 8.2 + (8.2 - H[2]) * k)], side = ((x * c) * r.view.fx + (x * n) * r.view.fy) / l / 7;   // (the oars: from his hands through their locks to the blades)
        r.queue(R.x, R.y, 0, g => { const P = q => S(E.pointOn(R.sol, q)), h = P(H), b = P(B), m = P([x + (B[0] - x) * .68, -2.5 + (B[1] + 2.5) * .68, 8.2 + (B[2] - 8.2) * .68]); E.px.line(g, h[0], h[1], b[0], b[1], '#5a3620', 2); E.px.line(g, h[0], h[1], b[0], b[1], '#c89a60'); E.px.line(g, m[0], m[1], b[0], b[1], '#e0bc88', 3); }, { bias: at - own + (side > .15 ? .006 : on ? -.001 : .003) }); }
    }
    for (const a of arrows) if (a.ball) r.queue(a.x, a.y, a.z, g => { const gz = map.groundAt(a.x, a.y, 0, a.z), p = r.w(a.x, a.y, gz + (a.z - gz) * MOV_tall(r.view)); ballDraw(g, p[0], p[1], r.view.scale / 1.5); });
  },
  info() { return { put: (id, x, y, a) => { const R = rides.find(R => R.id === id); Object.assign(R, { x, y, a, v: 0 }); ridePut(R); }, marks: marks.map(m => ({ x: m.x, y: m.y, mid: m.mid, hits: m.hits })), all: hitAll, aimed: aimed && aimed.mid, bank: BANK, rack: RACKS.bow.sol, basket: RACKS.balls.sol, rides: Object.fromEntries(rides.map(R => [R.id, { x: R.x, y: R.y, a: R.a, v: R.v, g: R.g, u: R.u, home: R.home, seat: R.seat, sol: R.sol }])), on: onRide() ? onRide().id : null }; }
});
// the rack and the basket, on the bank's south edge at either end, where he has the length of it between them
RACKS.bow = { at: [C(BANK.c0) + 2, (BANK.r1 + 1) * T - 4, BANK.h], shape: 'pgBowRack', pegs: [[0, 1.4, 0]] };
RACKS.balls = { at: [C(BANK.c1) - 2, (BANK.r1 + 1) * T - 6, BANK.h], shape: 'pgBalls', pegs: [[0, 0, 6]] };
/** the bow on its rack, while it is not in his hands */
const bowHung = (r, x, y, z) => { const S = shapeAt(r, x, y, z), K = [[-8.5, 5.5], [-6, 10.5], [-2.5, 13], [2.5, 13], [6, 10.5], [8.5, 5.5]].map(([i, k]) => S([x + i, y, z + k])); r.queue(x, y, z, g => { for (const [w, c] of [[3, '#140c1c'], [2, '#d09a54']]) for (let i = 0; i < 5; i++) E.px.line(g, K[i][0], K[i][1], K[i + 1][0], K[i + 1][1], c, w); E.px.line(g, K[0][0], K[0][1], K[5][0], K[5][1], '#fff6dc'); }, { bias: .03 }); };
// a ball to throw, out of the basket: the engine's aim cocks his arm, and in his right hand it is the page's to draw (arrowLoose lets it fly)
THINGS.ball = { rack: 'balls', peg: 0, heap: true, aim: 'throw', fly: pw => arrowLoose(pw, true), gone: () => bow.st === 'loose', hand(w, k) { const H = w.rig.J.handR, at = w.Sp([H[0] + .6, H[1], H[2] + .4]); w.push(at[2] + .06, () => ballDraw(w.g, at[0], at[1], w.u / 1.5 * k)); },
  art: E.sprite(['.........', '...rrr...', '..rpprr..', '.rpprrrr.', '.rprrrrd.', '.rrrrrdd.', '..rrrdd..', '...ddd...', '.........'], { r: '#c8384a', p: '#ffb0a8', d: '#8a2030' }) };
/** a ball: in his hand and in the air */
function ballDraw(g, x, y, k) { x = Math.round(x); y = Math.round(y); E.px.disc(g, x, y, 2.9 * k, '#4a1420'); E.px.disc(g, x, y, 2.1 * k, '#c8384a'); E.px.dot(g, x - 1, y - 1, '#ffb0a8'); }

// ---- A6, arms: the range's (its words after playground.say.ready.club, with the ring's) ----
/* THE RANGE'S OTHER ARMS (the engine's section 30, THE OTHER HAND; docs/HANDOFF-HANDS.md, A6)  Five stations more, a ground of their own (GROUNDS.arms: its cells lie over the range's), round the bank and the marks:
 *   guns       a rack against the bank's south side: a crossbow and a long gun (RACKS.guns). Both are the engine's aim with aim: 'gun', by the same button as the bow: raised on the press, shot as it is let go.
 *              The crossbow's bolt goes flat and far, one to a string; he spans it again by himself as soon as he stands (the stick breaks that off, and it is to be done over). The long gun has five, strikes on the instant
 *              (rayShot), kicks him back, and is loaded as he walks. loadStep is what loads both, and what a press on an empty one is
 *   staff      in a stone of its own (RACKS.stone). A tap casts a spark at the mark, straight and quick. Held, it goes up over him and a light grows at its head, till he lets it go: that one is slow, turns after what it was sent at, and bursts (CAST)
 *   low_wall   a wall as high as his chest (LOW: its lawn), and beyond it, near enough to be in the picture with him from above, five boards that spring up, knaves in red and now and then the miller's daughter (GALLERY). They shoot at who has a quarrel with them (sore), and leave
 *              whoever stands at a sign to read it in peace: a knave's eye glints, and then he shoots, and whoever is behind the wall hears it burst on the stone. The attack button from cover has him up over the top or out past the end with whatever he aims with, and back down (the engine's coverAim)
 *   post_gun   a gun of eight barrels on a post, a saddle behind it (SWIVEL): he sits, it turns with what he aims at, or with the stick (a seat that turns), and it shoots for as long as the attack button is held. It gets hot as it does,
 *              through red to yellow, and then it is jammed for a while: short bursts with a breath between never do that. The street's lookout stands near it, and leaves alone whoever is at it or before it (byGun)
 *   saddle     what there is for a rider (SADDLE): four turnips on canes down the horse's road, to be cut at a gallop, one press each, leaning out on their side (the engine's leanOut) with the hand that has something for them there
 *              (THINGS: saddle); three gongs on the grass south of it, off the cart's way, and hung high, which has them near him on the screen in every view; rung by whatever he aims with, turned in the saddle (the staff has a pose of its own for that: pgWand); and a shield is
 *              held up on a horse as on his feet
 * What he shoots at from a place of his is in the picture with him, in every view (THE PICTURE LEANS).
 * What a shot of any kind meets it asks the grounds for (struck), as an arrow does; so a new thing to shoot at needs nothing here. Codex and Dan take nothing off a rack and sit on nothing;
 * the turnips they cut on foot, and the boards are theirs to dodge */
const LOW = { c0: 55, r0: 41, c1: 58, r1: 48, wall: { c0: 56, c1: 58, r: 45 } }, GALLERY = { x: 920, y: 672, n: 5, gap: 14.5, up: 2.7, eye: .95, shoot: 1.4, speed: 150, sore: 6, lawn: { x0: 850, x1: 954, y0: 691, y1: 796 } }, SWIVEL = { x: 880, y: 732, z: 27, rate: .105, heat: .045, cool: .42, jam: 1.6, peace: 52 };
const SADDLE = { heads: [1128, 1174, 1220, 1266].map(x => [x, 822]), gongs: [1206, 1254, 1302].map(x => [x, 900]), hung: 42.4, high: 15, back: 7, reach: 25, seat: 1.5 };
A.define('pg_shot', [{ wave: 'noise', freq: 1700, to: 170, dur: .24, vol: .27, filter: 'lowpass' }, { wave: 'sine', freq: 150, to: 44, dur: .2, vol: .22 }, { wave: 'noise', freq: 5200, to: 1700, dur: .05, vol: .16 }]);
A.define('pg_rattle', [{ wave: 'noise', freq: 1500, to: 260, dur: .07, vol: .18, filter: 'lowpass' }, { wave: 'square', freq: 190, to: 80, dur: .05, vol: .05 }]);
A.define('pg_twang', [{ wave: 'triangle', freq: 230, to: 118, dur: .16, vol: .2, vib: [44, .3] }, { wave: 'noise', freq: 2600, to: 700, dur: .06, vol: .2 }]);
A.define('pg_gong', [{ wave: 'sine', freq: 236, dur: 1.5, vol: .16 }, { wave: 'triangle', freq: 355, to: 352, dur: 1.1, vol: .09 }, { wave: 'sine', freq: 642, to: 638, dur: .8, vol: .06 }, { wave: 'noise', freq: 2600, to: 900, dur: .05, vol: .12 }]);
A.define('pg_shell', { wave: 'triangle', freq: 2500, to: 2200, dur: .08, vol: .05 });
A.define('pg_ricochet', [{ wave: 'saw', freq: 1900, to: 620, dur: .16, vol: .035, vib: [60, .1] }, { wave: 'noise', freq: 3600, to: 1500, dur: .04, vol: .12 }]);
A.define('pg_gather', [{ wave: 'sine', freq: 180, to: 760, dur: .95, vol: .052, attack: .2, vib: [9, .04], hold: true }, { wave: 'triangle', freq: 90, to: 380, dur: .95, vol: .036, attack: .3, hold: true }]);   // the light at the staff's head grows
A.define('pg_cast', [{ wave: 'sine', freq: 980, to: 300, dur: .16, vol: .14 }, { wave: 'noise', freq: 3000, to: 900, dur: .09, vol: .12 }]);
A.define('pg_boom', [{ wave: 'noise', freq: 900, to: 110, dur: .34, vol: .36, filter: 'lowpass' }, { wave: 'sine', freq: 130, to: 36, dur: .32, vol: .34 }, { wave: 'triangle', freq: 1300, to: 500, dur: .2, vol: .06 }]);
// ---- what is let fly
let shots = [], orbs = [];   // (shots: the streaks of what strikes on the instant, for as long as they are seen; orbs: what a staff has cast)
/** the end of what he shoots with, in the world, where it is as his body has gone on since his figure's last step */
const muzzle = () => { const p = (yrig.tip && yrig.tip()) || (yrig.hand && yrig.hand('R')) || [yrig.x, yrig.y, yrig.z + 18]; return overWall([p[0] + mover.x - yrig.x, p[1] + mover.y - yrig.y, p[2] + mover.z - yrig.z]); };
/** out of cover what he lets fly clears the wall he shoots over: that point, no lower than a hand's breadth over the wall under it and before it */
function overWall(p) { if (!mover.inCover) return p; let z = p[2]; for (let i = 0; i < 5; i++) z = Math.max(z, map.heightAt(p[0], p[1] - 5 * i) + 2.5); return z - p[2] > 14 ? p : [p[0], p[1], z]; }
/** the way from there, its length 1: at what he aims at, where that is a thing, else the way he aims */
function shotWay(p) { const A = mover.aimAt && typeof mover.aimAt === 'object' ? mover.aimAt : null; if (A) return E.V3.norm([A.x - p[0], A.y - p[1], (A.z || 0) + (A.h === undefined ? 5 : A.h * .5) - p[2]]); const a = mover.aimYaw === undefined ? mover.facing : mover.aimYaw, q = mover.aimPitch || 0; return [Math.cos(a) * Math.cos(q), Math.sin(a) * Math.cos(q), Math.sin(q)]; }
/** a shot that is there at once: from p the way w, to what it meets first: a ground's own thing (struck), a slime, a wall or the floor. k: how big its streak is. -> where it ended, and on what ('thing', 'slime', 'wall', 'floor' or null) */
function rayShot(p, w, { far = 360, pw = 1, k = 1 } = {}) {
  const a = { x: p[0], y: p[1], z: p[2], vx: w[0] * 500, vy: w[1] * 500, vz: w[2] * 500, pw, ball: 0, shot: k, life: 1, stuck: 0, d: w }; let on = null;
  for (let i = 0; i < far / 3 && !on; i++) {
    a.x += w[0] * 3; a.y += w[1] * 3; a.z += w[2] * 3; if (south('struck', a)) { on = 'thing'; break; }
    const s = slimes.find(s => s.dead <= 0 && !s.heldBy && Math.hypot(a.x - s.x, a.y - s.y) < 7 && a.z - s.z > -2 && a.z - s.z < 13); if (s) { s.dead = 2; sfx('stomp'); on = 'slime'; } else if (a.z <= map.heightAt(a.x, a.y) + .4) on = a.z > 1.6 ? 'wall' : 'floor';
  }
  if (on === 'wall') { game.particles.sparks(a.x, a.y, seenZ(a.x, a.y, a.z), 5, Math.atan2(-w[1], -w[0])); if (k > .5) sfx('pg_ricochet'); } else if (on === 'floor') game.particles.dust(a.x, a.y, 1, 4, { speed: 26 });
  shots.push({ a: p, b: [a.x, a.y, a.z], t: 0, k }); return { at: [a.x, a.y, a.z], on };
}
/** a point over the ground on the screen, as high as the figures and the shapes are drawn (a steep view draws those taller than the world: MOV_tall); and the height to give a particle so that it is seen there */
const shownAt = (r, x, y, z) => { const g = map.groundAt(x, y, 0, z); return r.w(x, y, g + (z - g) * MOV_tall(r.view)); }, seenZ = (x, y, z) => { const g = map.groundAt(x, y, 0, z); return g + (z - g) * MOV_tall(game.view); };
/** the flash and the smoke at a muzzle, and what falls out beside it */
function muzzleFlash(q, w, k = 1) { const p = [q[0], q[1], seenZ(q[0], q[1], q[2])]; game.particles.impact(p[0] + w[0] * 3, p[1] + w[1] * 3, p[2] + w[2] * 3, 6 * k, '#ffe49a'); game.particles.fire(p[0], p[1], p[2], Math.round(3 * k), { speed: 30, size: 2.4 * k }); puffs(p[0] + w[0] * 5, p[1] + w[1] * 5, { n: Math.round(4 * k), z: q[2] - 1, col: ['#8a8690', '#d8d4dc'], size: 2.2 * k, wide: 1, vx: w[0] * 46, vy: w[1] * 46, up: 5, max: .7 }); }
const shell = (p, side = 1) => { const a = mover.facing + side * 1.7; game.particles.add({ kind: 'bit', x: p[0], y: p[1], z: seenZ(p[0], p[1], p[2]), vx: Math.cos(a) * 34, vy: Math.sin(a) * 34, vz: 80, g: 320, bounce: .4, max: .9, size: 2, color: '#e0b04a' }); game.after(.42, () => sfx('pg_shell')); };
/** what is in the air of the range's own: the streaks fade, and a staff's light goes on, after what it was sent at */
function shotsStep(dt) {
  for (const s of shots) s.t += dt; shots = shots.filter(s => s.t < .09);
  for (const o of orbs) {
    o.t += dt; const T = o.at; if (T && !(T.gone && T.gone())) { const w = E.V3.norm([T.x - o.x, T.y - o.y, (T.z || 0) + (T.h === undefined ? 5 : T.h * .5) - o.z]); o.w = E.V3.norm(E.V3.lerp(o.w, w, Math.min(1, dt * ((o.big ? 5 : 9) + 200 / Math.max(8, Math.hypot(T.x - o.x, T.y - o.y)))))); }   // (the nearer it is the harder it turns: sent off from high over a saddle it does not go over what it was sent at)
    const n = Math.max(1, Math.ceil(o.v * dt / 3)); for (let i = 0; i < n && !o.over; i++) {
      o.x += o.w[0] * o.v * dt / n; o.y += o.w[1] * o.v * dt / n; o.z += o.w[2] * o.v * dt / n; const a = { x: o.x, y: o.y, z: o.z, vx: o.w[0] * 200, vy: o.w[1] * 200, vz: 0, pw: o.pw, ball: 0, spell: o.big ? 2 : 1, life: 1, stuck: 0, d: o.w };
      const s = slimes.find(s => s.dead <= 0 && !s.heldBy && Math.hypot(o.x - s.x, o.y - s.y) < 8 && o.z - s.z < 14); if (s) { s.dead = 2; sfx('stomp'); } if (s || south('struck', a) || o.z <= map.heightAt(o.x, o.y) + 1 || o.t > 2.4) orbEnds(o);
    }
    if (!o.over && Math.random() < dt * (o.big ? 70 : 40)) game.particles.add({ kind: 'ember', x: o.x, y: o.y, z: seenZ(o.x, o.y, o.z), vx: (Math.random() - .5) * 20, vy: (Math.random() - .5) * 20, vz: (Math.random() - .5) * 20, g: 0, max: .5, color: Math.random() < .5 ? '#8ae0ff' : '#e8fbff' });
  }
  orbs = orbs.filter(o => !o.over);
}
/** it is over: a spark, or, grown, a burst that throws over what stands round it */
function orbEnds(o) {
  const z = seenZ(o.x, o.y, o.z); o.over = true; if (!o.big) { game.particles.sparks(o.x, o.y, z, 7, null, { color: '#8ae0ff', hot: '#ffffff' }); sfx('zap', { vol: .5, pitch: 1.5 }); return; }
  sfx('pg_boom'); game.shake(2.4); game.freeze(.05); game.particles.ring(o.x, o.y, 4, 34, '#bff0ff', .35, Math.max(1, o.z - 6)); game.particles.impact(o.x, o.y, z, 12, '#c8f4ff'); game.particles.sparks(o.x, o.y, z, 18, null, { color: '#6ad0ff', hot: '#ffffff' });
  for (const S of ring.straw) { const d = Math.hypot(S.x - o.x, S.y - o.y); if (d < 34 && d > 5) strawHit(S, Math.atan2(S.y - o.y, S.x - o.x), 1.8 * (1 - d / 50)); }
}
function shotsDraw(r) {
  AIMED = null; if (PS.version !== 'new' || !mover) return; const A = mover.aimAt, k = r.view.scale / 1.5, P = shootsAt(); AIMED = P && P.reduce((b, p) => grown(b, shownAt(r, ...p)), [Infinity, Infinity, -Infinity, -Infinity]);
  if ((mover.aiming || manning()) && A && typeof A === 'object' && !Array.isArray(A) && A !== mover.lock) { const q = shapeAt(r, A.x, A.y)([A.x, A.y + 2, (A.z || 0) + (A.h || 8) * .5]), R = Math.round((A.r || 6) * k * (1.15 + .25 * (1 - (mover.drawn || 0)))), l = Math.max(2, Math.round(2.4 * k)); r.overlay(g => { for (const i of [-1, 1]) for (const j of [-1, 1]) { const x = q[0] + i * R, y = q[1] + j * R; for (const [c, d] of [['#1c1420', 1], ['#ffe49a', 0]]) { px.line(g, x + d, y + d, x - i * l + d, y + d, c); px.line(g, x + d, y + d, x + d, y - j * l + d, c); } } }); }   // (what he aims at: four corners about it, that close as he draws)
  { const D = person(yrig) && !PS.away ? THINGS[PS.ready] : null; if (D && D.shots > 1 && (mover.aiming || loadT > 0 || mover.does(D.load) || shots.length)) { const h = onHim(r, 1); r.overlay(g => { for (let i = 0; i < D.shots; i++) { const x = Math.round(h[0] + (i - (D.shots - 1) / 2) * 4 * k), y = Math.round(h[1] - 15 * k); px.rect(g, x - 1, y - 1, 4, 6, '#1c1420'); px.rect(g, x, y, 2, 4, i < D.n ? '#ffd070' : '#5a4a3a'); } }); } }   // (how many he has in it)
  for (const s of shots) r.queue(s.b[0], s.b[1], s.b[2], g => { const a = shownAt(r, s.a[0], s.a[1], s.a[2]), b = shownAt(r, s.b[0], s.b[1], s.b[2]), u = s.t / .09, m = [a[0] + (b[0] - a[0]) * u * .8, a[1] + (b[1] - a[1]) * u * .8]; px.glow(g, 1); px.blend(g, 1 - u, 'normal', () => { if (s.k > .5) px.line(g, m[0], m[1], b[0], b[1], '#ffd070', 2); px.line(g, m[0], m[1], b[0], b[1], '#fffbe0'); }); px.glow(g, 0); }, { bias: .4, emissive: true });
  if (CAST.k > .02 && isHis('staff') && yrig.tip) { const p = yrig.tip(); r.queue(mover.x, mover.y, mover.z, g => { const q = onHero(r, [0, 0, 0]), v = (yrig.o.charView !== false ? E.charView(r.view) : r.view).p(p[0] - yrig.x, p[1] - yrig.y, p[2] - yrig.z); orbDraw(g, [q[0] + v[0], q[1] + v[1]], (1 + 4.4 * CAST.k) * r.view.scale / 1.5); }, { bias: .5, emissive: true }); }   // (at the head of his staff, as it grows)
  for (const o of orbs) { r.shadow(o.x, o.y, o.big ? 5 : 3, .3); r.queue(o.x, o.y, o.z, g => orbDraw(g, shownAt(r, o.x, o.y, o.z), (o.big ? 5.2 : 2.6) * r.view.scale / 1.5, o.w, r), { bias: .3, emissive: true }); }
}
/** a staff's light: at its head as it grows, and on its way (w: the way it goes, for its tail) */
function orbDraw(g, p, R, w, r) {
  const n = 1 + .12 * Math.sin(yt * 34); px.glow(g, 1); px.blend(g, .3, 'add', () => px.disc(g, p[0], p[1], R * 1.9 * n, '#3a9ae0')); if (w && r) for (let i = 4; i > 0; i--) { const q = r.view.p(-w[0] * i * R * .7, -w[1] * i * R * .7, -w[2] * i * R * .7); px.blend(g, .7 - .13 * i, 'normal', () => px.disc(g, p[0] + q[0], p[1] + q[1], R * (1 - i * .17), '#5ac0f4')); }
  px.disc(g, p[0], p[1], R * n, '#7fdcff'); px.disc(g, p[0], p[1], R * .66 * n, '#d4f6ff'); px.disc(g, p[0] - R * .15, p[1] - R * .15, R * .34, '#ffffff'); px.glow(g, 0);
}
// ---- what has to be loaded (THINGS: shots, load; n: how many are in it now)
let loadT = 0;
const LOADED = D => { D.n = D.shots; sfx('hnd_lock'); game.shake(.3); };
/** he loads it, if it is empty and he can. -> whether he does */
function loadNow(D) {
  if (!D.shots || D.n > 0 || mover.aiming || mover.does(D.load)) return false;
  return !!mover.play(D.load, { on: D.load === 'span' ? { hook: () => sfx('hnd_grip', { vol: .6 }), pull: () => sfx('hnd_rope', { pitch: .8 }), bolt: () => { sfx('hnd_lock', { pitch: .8 }); game.after(.2, () => { if (THINGS[PS.ready] === D) LOADED(D); }); } }
    : { out: () => { const p = muzzle(); for (let i = 0; i < 3; i++) shell(p, i ? 1 : -1); sfx('hnd_lid_open', { pitch: 1.5 }); }, in: () => LOADED(D), rack: () => sfx('hnd_lever', { pitch: 1.6, vol: .7 }) } });
}
/** each step, of what is ready: with nothing in it he loads it by himself: on his feet and still a moment for a crossbow, at once for what is loaded walking. And with the last one in it (aimCool: how soon after a shot a
 *  press nocks the next) none is nocked till his arms are down: by then there is nothing to aim with (mover.aim), and the press loads. Without it, tapped at an even pace, it shot on empty */
function loadStep(D, dt) { mover.aimCool = D && D.shots && !(D.n > 1) ? .45 : undefined; if (!D || !D.shots || D.n > 0 || PS.away || mover.aiming || find) { loadT = 0; return; } const still = Math.hypot(mover.vx, mover.vy) < 6 && !pushed() && !mover.seated; loadT = D.load === 'span' && !still ? 0 : loadT + dt; if (loadT > (D.load === 'span' ? .3 : .16)) { loadT = 0; loadNow(D); } }
E.SHAPES.pgGunRack = { foot: [-18, -2.6, 18, 2.6], mats: { w: 'walnut', o: 'oak', i: 'iron' }, parts: [['mirror', 'x', ['box', 'w', [16.4, -.6, 0], [2.6, 3, 20]]], ['mirror', 'x', ['box', 'w', [16.4, 0, 0], [3, 6, 1.8]]], ['box', 'o', [0, 0, 1], [34, 4.6, 1.4]], ['box', 'o', [0, -1, 13.4], [34, 1.8, 2.2]], ['row', 2, [18, 0, 0], ['mirror', 'x', ['box', 'i', [1.7, .8, 14], [.8, 2.2, 1]]]]] };   // a rack for long things: a sill, a rail, a fork for each
RACKS.guns = { at: [1008, 787.6, 0], shape: 'pgGunRack', pegs: [[-9, 2, 2.4], [9, 2, 2.4]] };
E.SHAPES.pgStaffStand = { foot: [-5, -4, 5, 4], mats: { s: 'granite', g: 'gold', m: 'moss' }, parts: [['cyl', 's', [0, 0, 0], 6, 2.2, { seg: 8 }], ['cyl', 's', [0, 0, 2.2], 3.6, 3.6, { r2: 2.6, seg: 8 }], ['ring', 6, 5, ['box', 'g', [0, 0, 2.2], [1.2, 1.2, .5]]], ['box', 'm', [-3, 2.4, 2], [3, 2, .8]]] };   // a stone the staff stands in
RACKS.stone = { at: [1080, 791, 0], shape: 'pgStaffStand', pegs: [[0, 0, 3.4]] };
E.SHAPES.pgCrossbow = { mats: { w: 'oak', d: 'walnut', i: 'steel', s: '#efe6c8' }, parts: [['box', 'w', [0, 0, 0], [2, 1.8, 11.4]], ['box', 'd', [0, -.4, 0], [2.6, 2.4, 3]], ['box', 'i', [0, .4, 10.6], [3, 1.4, 1.6]], ['mirror', 'x', ['box', 'i', [3.1, .4, 10.4], [4.6, 1, 1.2], { rot: [0, 18, 0] }]], ['mirror', 'x', ['box', 's', [2.4, .5, 6.6], [.5, .5, 4.4], { rot: [0, 47, 0] }]], ['ring', 2, .9, ['box', 'i', [0, 0, 12], [.6, .6, 1.8]]]] };
E.SHAPES.pgLongGun = { mats: { w: 'walnut', o: 'oak', i: 'steel', k: 'iron' }, parts: [['box', 'w', [0, -.4, 0], [1.9, 2.8, 4.4]], ['box', 'o', [0, 0, 3.6], [1.7, 1.9, 9]], ['cyl', 'i', [0, .5, 5.4], .85, 12.8], ['box', 'k', [0, .4, 6], [2.2, 2, 2.2]], ['cyl', 'k', [0, .5, 17.6], 1.1, .8]] };
E.SHAPES.pgStaff = { mats: { w: '#7a5a3a planks bw=2', g: 'gold', c: '#7fdcff none glow=1' }, parts: [['cyl', 'w', [0, 0, 0], .9, 18], ['cyl', 'g', [0, 0, 17], 1.4, 1.2], ['ball', 'c', [0, 0, 20], 1.9], ['ring', 3, 1.7, ['box', 'g', [0, 0, 18], [.6, .6, 2.6]]]] };
THINGS.crossbow = { rack: 'guns', peg: 0, steel: true, shape: 'pgCrossbow', grip: 9, hilt: 4, weapon: 'crossbow', both: true, aim: 'gun', shots: 1, load: 'span', n: 1, take() { this.n = this.shots; }, state() { return { empty: !(this.n > 0) }; }, press() { if (!(this.n > 0)) loadNow(this); },
  fly(pw, m) {   // a bolt: flat, fast, and always as hard
    this.n--; const p = muzzle(), w = shotWay(p), sp = 440; arrows.push({ x: p[0], y: p[1], z: p[2], vx: w[0] * sp, vy: w[1] * sp, vz: w[2] * sp + 9, pw: 1, ball: 0, bolt: 1, life: 1.5, stuck: 0, d: w }); sfx('pg_twang'); game.shake(.7); m.vx -= w[0] * 16; m.vy -= w[1] * 16; say(W('say.bolt'));
  },
  art: E.sprite(['...sss...', '.ss.i.ss.', 's...i...s', '.s..i..s.', '..s.w.s..', '...sws...', '....w....', '....w....', '....d....'], { s: '#aeb8c8', i: '#8a94a4', w: '#a8743a', d: '#5a3620' }) };
THINGS.longgun = { rack: 'guns', peg: 1, steel: true, shape: 'pgLongGun', grip: 10, hilt: 4.4, weapon: 'rifle', both: true, aim: 'gun', shots: 5, load: 'reload', n: 5, take() { this.n = this.shots; }, press() { if (!(this.n > 0)) { sfx('hnd_lock', { pitch: 1.7 }); loadNow(this); } },
  fly(pw, m) { this.n--; say(W('say.shot')); const p = muzzle(), w = shotWay(p); rayShot(p, w); muzzleFlash(p, w); sfx('pg_shot'); game.shake(2.1); game.freeze(.03); m.vx -= w[0] * 34; m.vy -= w[1] * 34; },   // (its word before what it hits has one)
  art: E.sprite(['.......ii', '......ii.', '.....ii..', '....ii...', '...oi....', '..oo.....', '.wo......', 'www......', 'ww.......'], { i: '#8a94a4', o: '#a8743a', w: '#6a4426' }) };
// the staff as he keeps it on his back while his hand is wanted, or on a horse: its head up over his shoulder, where a blade's point goes to the hip (which had its light by his boot)
E.Humanoid.weapon('pgStaff', Object.assign({}, E.Humanoid.weapons.staff, { stow: 'back', draw(w) {
  const V = E.V3, J = w.rig.J, off = V.sub(w.J.handR, J.handR), k = Math.min(1, Math.hypot(...off) / 6), e = k * k * (3 - 2 * k), d = w.J.bladeDir;
  E.Humanoid.weapons.staff.draw.call(this, e > 0 && !w.rig.peg ? heldAt(w, V.lerp(J.handR, V.add(w.J.handR, V.mul(d, 9)), e), V.norm(V.lerp(J.bladeDir, V.mul(d, -1), e))) : w);
} }));
// a staff wielded from a seat, over the seat's own pose, which has his legs and leaves him his arms (the state's pgWand; on his feet the engine's cast and point do it): held up over him while the light grows, his trunk half way round to what
// he aims at (aimTurn, as every aim out of a saddle has it), and levelled at that as he lets it go (pgWandOut). His left hand stays down on the reins
E.ACTIONS.pgWand = { beats: [['up', 1]], stay: true, mask: 'upper', fade: .1, out: .2, word: v => (+v > 0 ? {} : null), pose(J, w, rig, A) {
  if (!J.hipC || !J.shR || !J.handL) return; const s = A.s || {}, o = rig.o, V = E.V3, lev = E.clamp(+s.pgWandOut || 0, 0, 1), turn = E.clamp(+s.aimTurn || 0, -2.5, 1.7), a = turn * .55, c = Math.cos(a), n = Math.sin(a), H = J.hipC, arm = o.armUpper + o.armLower, d = [Math.cos(turn), Math.sin(turn), 0], sway = Math.sin(rig.t * 6) * .04;
  for (const j of ['shC', 'shL', 'shR', 'head']) { const x = J[j][0] - H[0], y = J[j][1] - H[1]; J[j] = [H[0] + x * c - y * n, H[1] + x * n + y * c, J[j][2]]; } J.shR = V.add(J.shR, [0, 0, 1.1 * (1 - lev)]);
  const up = V.add(V.mul(d, .42), [0, 0, .84 + sway]), out = V.add(V.mul(d, .97), [0, 0, -.02]); [J.elbowR, J.handR] = E.ik3(J.shR, V.add(J.shR, V.mul(V.norm(V.lerp(up, out, lev)), arm * .95)), o.armUpper, o.armLower, [-d[1] * .5 - d[0] * .3, d[0] * .9, -.7]);
  J.bladeDir = V.norm(V.lerp(V.add(V.mul(d, .2 + sway), [0, 0, 1]), V.add(d, [0, 0, .18]), lev)); [J.elbowL, J.handL] = E.ik3(J.shL, V.add(H, [4.6, -1.2, 2.2]), o.armUpper, o.armLower, [-.4, -1, -.4]);
} };
// the staff: CAST.k is how far the light at its head has grown (0 to 1) while he holds it up; let go of small it is a spark, grown (CAST.big and over) it bursts. lev: seconds it is still levelled after
const CAST = { k: 0, big: .8, lev: 0, hum: false };
THINGS.staff = { rack: 'stone', peg: 0, shape: 'pgStaff', grip: 12, hilt: 9, weapon: 'pgStaff', stow: 'back', aim: 'cast', guard: true, quit() { CAST.k = CAST.lev = 0; CAST.hum = false; },
  fly(pw, m) {
    const big = CAST.k >= CAST.big, p = muzzle(), T = m.aimAt && typeof m.aimAt === 'object' ? m.aimAt : null; orbs.push({ x: p[0], y: p[1], z: p[2], w: big ? E.V3.norm(E.V3.add(shotWay(p), [0, 0, .5])) : shotWay(p), v: big ? 165 : 330, at: T, big, pw: big ? 1 : .6, t: 0 }); CAST.lev = big ? .42 : .24; CAST.k = 0; CAST.hum = false;
    sfx('pg_cast', { pitch: big ? .7 : 1.2 }); if (big) { game.shake(1.4); m.vx -= Math.cos(m.facing) * 40; m.vy -= Math.sin(m.facing) * 40; game.particles.sparks(p[0], p[1], p[2], 8, null, { color: '#8ae0ff', hot: '#ffffff' }); } say(W(big ? 'say.great_bolt' : 'say.spark'));
  },
  step(m, dt) {
    CAST.lev = Math.max(0, CAST.lev - dt); const on = m.aiming && !(CAST.lev > 0) && m.nocked; CAST.k = on ? Math.min(1, CAST.k + dt / 1.05) : CAST.lev > 0 ? 0 : E.approach(CAST.k, 0, dt * 4); if (on && CAST.k > .12 && !CAST.hum) { CAST.hum = true; sfx('pg_gather'); } if (!m.aiming) CAST.hum = false;
    if (on && CAST.k > .15 && Math.random() < dt * 40 * CAST.k) { const p = muzzle(), a = Math.random() * 6.3, R = 9 + 7 * Math.random(); game.particles.add({ kind: 'ember', x: p[0] + Math.cos(a) * R, y: p[1] + Math.sin(a) * R, z: p[2] + (Math.random() - .3) * R, vx: -Math.cos(a) * R * 3, vy: -Math.sin(a) * R * 3, vz: 0, g: 0, max: .3, color: '#9ae6ff' }); }   // (it draws what is in the air to itself)
  },
  state(m) { const out = CAST.lev > 0; return Object.assign({ aimBow: 0, aimLoose: 0 }, m.seated ? (out || m.aiming ? { pgWand: 1, pgWandOut: out ? 1 : 0, sheathe: false } : null) : out ? { point: true } : m.aiming ? { pose: 'cast' } : null); },   // (the aim is the engine's, the bow's arms are not: nothing of them is said while the staff is his, or they came through as the aim died away, and turned it over)
  art: E.sprite(['......ccc', '......cwc', '.....gccc', '....wg...', '...ww....', '..ww.....', '.ww......', 'ww.......', 'w........'], { c: '#7fdcff', w: '#7a5a3a', g: '#e8c050' }) };
// ---- the low wall and its boards
E.SHAPES.pgGallery = { foot: [-39, -4, 39, 4], mats: { o: 'oak', w: 'walnut', r: '#a83a34 planks bw=6', g: 'gold' }, parts: [['box', 'w', [0, 0, 0], [78, 8, 2]], ['box', 'r', [0, 3, 2], [76, 1.6, 6.4]], ['box', 'o', [0, 3, 8.4], [78, 2.6, 1.4]], ['box', 'w', [0, -3, 2], [76, 1.4, 5]], ['mirror', 'x', ['box', 'w', [38, 0, 0], [2.6, 8, 12]]], ['mirror', 'x', ['ball', 'g', [38, 0, 13.4], 1.9]], ['row', 5, [14.5, 0, 0], ['box', 'g', [0, 4, 4.4], [4, .6, 1.8]]]] };   // a long low box, its front painted, for the boards to spring up out of
E.SHAPES.pgBoard = { params: { t: 0, p: 0, e: 0 }, mats: { w: 'birch', f: '#f0c8a0', k: '#2a1c18', r: '#c23a30', b: '#4a7ac0', y: '#e8c050', g: '#5a3a26', i: '#8a94a4', s: '#fff8e0 none glow=1' }, make: ({ t, p, e }) => [['group', [0, 0, 4], [-90 + 90 * t, 0, 0], [
  ['box', 'w', [0, -.5, -3], [2, 1, 6]], ...(p ? [['prism', 'b', [0, 0, 0], [[-5, 0], [5, 0], [3, 8], [-3, 8]], 1.4, { axis: 'y' }], ['cyl', 'f', [0, -.7, 12], 3.4, 1.4, { rot: [-90, 0, 0] }], ['prism', 'y', [0, .1, 0], [[-4, 11], [-3.6, 15], [0, 16.4], [3.6, 15], [4, 11], [3, 13.4], [-3, 13.4]], 1.5, { axis: 'y' }], ['mirror', 'x', ['box', 'k', [1.3, .8, 11.8], [.9, .5, 1.1]]], ['box', 'r', [0, .8, 9.9], [2, .5, .7]], ['box', 'y', [0, .8, 3], [4, .5, 3]]]
    : [['prism', 'r', [0, 0, 0], [[-4.6, 0], [4.6, 0], [5.6, 7], [3, 8.6], [-3, 8.6], [-5.6, 7]], 1.4, { axis: 'y' }], ['cyl', 'f', [0, -.7, 12], 3.5, 1.4, { rot: [-90, 0, 0] }], ['box', 'g', [0, .1, 14.4], [9.4, 1.6, 1.2]], ['box', 'g', [0, .1, 15.2], [5, 1.6, 2.4]], ['box', 'k', [0, .8, 11.9], [6.6, .5, 1.5]], ['mirror', 'x', ['box', e ? 's' : 'f', [1.4, 1.1, 12.1], [e ? 2 : 1.1, .5, e ? 1.6 : .8]]], ['box', 'k', [0, .8, 9.8], [2.6, .5, .7]], ['box', 'i', [3.4, 1.6, 4.6], [1.6, 3.4, 1.6]], ['box', 'g', [3.4, .8, 2.6], [1.4, 1, 2.4]]])]]] };   // a painted board on a hinge (t: how far up): a knave with a pistol, his eyes alight (e) before he shoots, or the miller's daughter (p)
/** what the line under a rider says: at the turnips, and with something to aim with, how that is done; else how the horse is ridden */
const riderLine = () => { const D = person(yrig) && !PS.away ? THINGS[PS.ready] : null, near = LEANT.length && Math.abs(mover.y - 822) < 44 && mover.x > 1090 && mover.x < 1300; return !D || !near ? 'ride.horse' : D.aim ? 'ride.saddle_aim' : D.cuts || D.off ? 'ride.saddle' : 'ride.horse'; };
const saddleArmed = () => { const R = onRide(); return !!R && R.id === 'horse' && !mover.seating && (mover.aiming || !!armState() || ARM.warm > 0 || mover.guarding); };
/* THE PICTURE LEANS  He stands in its middle, and it reaches some sixty units up and down from there in the steep view: not as far as what he shoots at from the low wall's lawn, at the gun or out of the saddle. There it goes over to
 * that side, no further than brings that whole into it and keeps him whole in it too (LEAN: how near its edges the two may come, in pixels: under the lines at its foot nothing is seen), and eases back after. Where a view has both in it
 * already it does not move. The words that rise leave what he shoots at free, as they do him (AIMED). shootsAt: that, as points of the world, their heights a shape's */
const LEAN = { top: 10, foot: 57, side: 26, x: 0, y: 0 };
const shootsAt = () => {
  if (PS.version !== 'new' || !mover || mover.downed) return null; if (inCells(LOW, mover) || manning()) return [-39, 39].flatMap(x => [[GALLERY.x + x, GALLERY.y + 4, 0], [GALLERY.x + x, GALLERY.y, 21]]);
  const H = isHis('hook') ? THINGS.hook.aim2 || (hooking() && THINGS.hook.had) : null; if (H) return [-10, 10].flatMap(x => [[H.x + x, H.y, H.z - 8], [H.x + x, H.y, H.z + 9]]);   // (and what his hook would go for, over a river)
  const T = onRide() && (mover.aiming || riderLine() === 'ride.saddle_aim') ? mover.aimAt : null; return T && T.x !== undefined ? [-10, 10].flatMap(x => [[T.x + x, T.y, (T.z || 0) - 4], [T.x + x, T.y, (T.z || 0) + (T.h || 8) + 5]]) : null;
};
/** each step: how far it leans now, [x, y] on the ground from him */
function pictureLean(dt) {
  const K = LEAN, P = TOOLS.sheet ? null : shootsAt(), v = game.view, up = E.charView(v).bz, to = [0, 0], c = v.p(0, 0, 16 + Math.max(0, mover.z) * .6), z = mover.size || 1, half = [game.W / 2, game.H / 2];
  if (P) {   // (all of it from the picture's middle)
    const Q = P.map(p => { const q = v.p(p[0] - mover.x, p[1] - mover.y, 0); return [q[0] - c[0], q[1] - c[1] + p[2] * up]; }), him = [[-12, 12], [(mover.seated ? 48 : 34) * z * up - c[1], 5 - c[1]]], edge = [[K.side, K.side], [Math.max(K.top, TOUCH.el ? UI.frame.barB + 4 : 0), K.foot - (mover.seated ? 0 : 11)]];   // (by touch a row of buttons lies over its top; on a seat there are two lines at its foot)
    for (const i of [0, 1]) { const a = Math.min(...Q.map(q => q[i])), b = Math.max(...Q.map(q => q[i])), lo = edge[i][0] - half[i], hi = half[i] - edge[i][1], most = him[i][0] - lo, least = him[i][1] - hi; to[i] = E.clamp(a < lo ? a - lo : b > hi ? b - hi : 0, Math.min(least, 0), Math.max(most, 0)); }
  }
  const e = game.cam.snap ? 1 : Math.min(1, dt * 5); K.x += (to[0] - K.x) * e; K.y += (to[1] - K.y) * e; if (!P && Math.abs(K.x) + Math.abs(K.y) < .3) K.x = K.y = 0;
  const a = v.p(1, 0, 0), b = v.p(0, 1, 0), d = a[0] * b[1] - b[0] * a[1] || 1; return [(K.x * b[1] - K.y * b[0]) / d, (K.y * a[0] - K.x * a[1]) / d];
}
GROUNDS.arms = {}; const LEANT = [];   // (LEANT: what a rider may lean out to with a blade: () => a list each)
newGround('arms', { c0: 53, r0: 40, c1: 83, r1: 56 }, {
  rows(fill) { const W0 = LOW.wall; fill(W0.c0, W0.r, W0.c1, W0.r, 'U'); }, sleep() { mover.coverAim = undefined; }
});
station('arms', 'guns', { sign: [1008, 799, 2, 3.6 * T], spot: [1008, 826, 0, -Math.PI / 2], howto: 3, info() { return { crossbow: THINGS.crossbow.n, longgun: THINGS.longgun.n, orbs: orbs.length, cast: CAST.k, shots: shots.length }; } });
station('arms', 'staff', { sign: [1080, 801, 2, 4 * T], spot: [1080, 824, 0, -Math.PI / 2], howto: 2 });
station('arms', 'low_wall', { sign: [954, 742, 14, 5 * T], spot: [C(57), 757, 0, -Math.PI / 2], howto: 4, corks: [],
  enter() { this.sol = map.solid('pgGallery', GALLERY.x, GALLERY.y, 0); Object.assign(this, { corks: [], n: 0, row: 0, downs: 0, hits: 0, wrong: 0, next: 1, seed: 0, sore: 0, boards: Array.from({ length: GALLERY.n }, (_, i) => ({ x: GALLERY.x + (i - 2) * GALLERY.gap, y: GALLERY.y, z: 4, h: 14, r: 6, i, on: false, up: 0, t: 0, p: 0, shot: false, fell: 0, gone() { return !this.on; } })) }); },
  reset(id) { if (id === 'low_wall' || id === 'post_gun') { this.corks = []; this.row = 0; this.next = .8; this.sore = 0; for (const b of this.boards) Object.assign(b, { on: false, shot: false }); } },
  near: () => { const L = GALLERY.lawn; return mover.x > L.x0 && mover.x < L.x1 && mover.y > L.y0 && mover.y < L.y1 && mover.z < 20; },   // (the boards are for whoever stands before them, and let the bank and the road alone)
  step(dt) {
    const G = GALLERY, near = this.near() && !mover.downed; mover.coverAim = inCells(LOW, mover) || undefined; if (inCells(LOW, mover)) { mover.coverAfter = person(yrig) ? .25 : Infinity; mover.coverArc = .9; }
    // whom they shoot at: who has a quarrel with them, being behind the wall or past it, at the gun, or taking aim, and for G.sore seconds after; who stands at a sign to read it is left in peace
    this.sore = near && (mover.inCover || manning() || mover.aiming || mover.y < LOW.wall.r * T) ? G.sore : Math.max(0, near ? this.sore - dt : 0);
    this.next -= dt; if (near && this.next <= 0) { const free = this.boards.filter(b => !b.on && b.up <= 0); if (free.length > 1) { const b = free[Math.floor(E.hash2(this.seed, 3) * free.length) % free.length]; Object.assign(b, { on: true, t: 0, shot: false, p: this.seed % 5 === 3 ? 1 : 0 }); this.seed++; sfx('hnd_plank', { pitch: 1.4, vol: .7 }); } this.next = .55 + 1.1 * E.hash2(this.seed, 9); }
    for (const b of this.boards) {
      b.t += dt; const was = b.up; b.up = E.approach(b.up, b.on ? 1 : 0, dt * (b.on ? 9 : 7)); if (b.on && b.t > G.up) b.on = false; if (!b.on || b.p || b.shot || !this.sore || b.t < G.shoot) continue;
      b.shot = true; const P = mover.peeking && mover.peekAt || null, head = P ? P : [mover.x, mover.y, mover.z + (mover.inCover === 'low' || mover.crouch ? 10 : 20) * (mover.size || 1)], p = [b.x + 3.4, b.y + 4, 10], d = Math.hypot(head[0] - p[0], head[1] - p[1]) || 1, tt = d / G.speed; this.corks.push({ x: p[0], y: p[1], z: p[2], vx: (head[0] - p[0]) / tt, vy: (head[1] - p[1]) / tt, vz: (head[2] - p[2]) / tt + 60 * tt, t: 0 });
      sfx('pg_loose', { pitch: .7 }); game.particles.impact(p[0], p[1], p[2] * MOV_tall(game.view), 5, '#fff0b0'); puffs(p[0], p[1], { n: 3, z: 9, col: ['#8a8690', '#d8d4dc'], size: 1.8, vy: 20 });
    }
    for (const q of this.corks) {
      q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vz -= 120 * dt; const P = mover.peeking && mover.peekAt || null, tall = (mover.inCover === 'low' && !P ? 14 : mover.crouch ? 16 : 30) * (mover.size || 1);
      if (map.heightAt(q.x, q.y) > q.z || q.z <= 0) { q.over = true; game.particles.dust(q.x, q.y, Math.max(1, q.z), 5, { speed: 24 }); sfx('bump', { pitch: 1.6, vol: .7 }); continue; }
      if ((q.z > mover.z && q.z < mover.z + tall && Math.hypot(q.x - mover.x, q.y - mover.y) < 6) || (P && Math.hypot(q.x - P[0], q.y - P[1], q.z - P[2]) < 7)) { q.over = true; const sat = manning(), hit = sat || mover.knock(Math.atan2(q.vy, q.vx), { weight: 'flinch' }); if (sat && yrig.react) yrig.react('hurt', { from: E.angDiff(mover.facing, Math.atan2(-q.vy, -q.vx)), k: .6 }); if (hit) { this.hits++; this.row = 0; say(W('say.corked')); sfx('pg_splat', { pitch: 1.3 }); chips(q.x, q.y, q.z, 7, ['#c23a30', '#f0c8a0', '#ffffff'], { sp: 50 }); } else if (mover.blocked) { say(W(mover.parried ? 'say.parry' : 'say.blocked')); sfx('clang', { pitch: 1.4, vol: .7 }); } }
    }
    this.corks = this.corks.filter(q => !q.over && q.t < 3);
  },
  mark(way) { if (manning() ? pushed() : !inCells(LOW, mover)) return null; const off = b => Math.abs(E.angDiff(way === null || way === undefined ? mover.inCover ? -Math.PI / 2 : mover.facing : way, Math.atan2(b.y - mover.y, b.x - mover.x))); let best = null, bd = way === null || way === undefined ? 1.2 : .2; for (const b of this.boards) { if (!b.on || b.up < .5 || (b.p && !(way || way === 0))) continue; const d = off(b) - (b === this.had ? .3 : 0); if (d < bd) { bd = d; best = b; } } return this.had = best; },   // (by itself a knave alone, the one he has while it is up; pointed at, whoever is pointed at. At the gun the stick has it to itself)
  struck(a) {
    const b = this.boards.find(b => b.up > .6 && b.on && Math.abs(a.x - b.x) < 6.4 && Math.abs(a.y - b.y) < 4 && a.z > 4 && a.z < 21); if (!b) return false;
    b.on = false; b.fell = .2; if (!a.ball) { a.stuck = 1; a.life = .12; } sfx('hnd_plank', { pitch: .8 }); sfx('crack', { vol: .5 }); chips(b.x, b.y + 2, 12, 8, ['#e8d0a0', b.p ? '#4a7ac0' : '#c23a30'], { sp: 60, up: 60 }); game.shake(.8);
    if (b.p) { this.wrong++; this.row = 0; say(W('say.not_her')); sfx('bump'); } else { this.downs++; this.row++; if (this.row % 5 === 0) { say(W('say.knaves_row', { count: this.row })); sfx('powerup'); } else say(W('say.knaves', { count: this.row })); } return true;
  },
  draw(r) {
    for (const b of this.boards) if (b.up > 0) r.shape('pgBoard', b.x, b.y, 0, { params: { t: Math.round(b.up * 6) / 6, p: b.p, e: this.sore && b.on && !b.p && !b.shot && b.t > GALLERY.eye ? 1 : 0 }, shadow: false, bias: -.02 });
    for (const b of this.boards) if (this.sore && b.on && !b.p && !b.shot && b.t > GALLERY.eye && b.t < GALLERY.eye + .2) { const S = shapeAt(r, b.x, b.y), q = S([b.x + 1.4, b.y + 1.5, 16]), n = Math.round(3 + 5 * Math.sin(Math.PI * (b.t - GALLERY.eye) / .2)); r.overlay(g => { px.line(g, q[0] - n, q[1], q[0] + n, q[1], '#fff3a8'); px.line(g, q[0], q[1] - n, q[0], q[1] + n, '#fff3a8'); px.disc(g, q[0], q[1], 1.6, '#ffffff'); }); }   // (the glint: down with you)
    for (const q of this.corks) { r.shadow(q.x, q.y, 2, .4); r.queue(q.x, q.y, q.z, g => { const p = shownAt(r, q.x, q.y, q.z), b = shownAt(r, q.x - q.vx * .03, q.y - q.vy * .03, q.z), k = r.view.scale / 1.5; px.blend(g, .4, 'normal', () => px.line(g, b[0], b[1], p[0], p[1], '#ffffff', 2)); px.disc(g, p[0], p[1], 2.4 * k, '#5a1a14'); px.disc(g, p[0], p[1], 1.7 * k, '#e05040'); px.dot(g, p[0] - 1, p[1] - 1, '#ffd0c0'); }, { bias: .1 }); }
  },
  words(m) { flag(!!m.inCover && inCells(LOW, m), 'low_cover', W('now.cover.low')); }, info() { return { boards: this.boards.map(b => ({ x: b.x, y: b.y, on: b.on, up: b.up, p: b.p, t: b.t })), corks: this.corks.length, downs: this.downs, row: this.row, hits: this.hits, wrong: this.wrong }; } });
// ---- the gun on its post
const PG_BARREL = i => { const a = i * Math.PI / 4; return [Math.cos(a) * 2.5, 0, Math.sin(a) * 2.5]; };
E.SHAPES.pgPostGun = { foot: [-6, -6, 6, 6], params: { h: 0, s: 0 }, mats: { o: 'oak', w: 'walnut', b: 'bronze', i: 'iron', l: 'leather' }, make: ({ h, s }) => { const hot = ['#6a6e7c glaze', '#8a4a3c none glow=.4', '#e0502a none glow=1', '#ffb24a none glow=1', '#fff0b0 none glow=1'][h];
  return [['cyl', 'w', [0, 0, 0], 5.4, 2.4], ['cyl', 'o', [0, 0, 2.4], 2.6, 18.6], ['cyl', 'i', [0, 0, 20], 3.6, 2.4], ['box', 'i', [0, -7, 11.4], [2, 13, 1.8]], ['box', 'w', [0, -13, 11.6], [1.8, 1.8, 2.8]], ['lathe', 'l', [0, -13, 14], [[3, 0], [4.4, .8], [4, 2.2], [0, 2.6]]], ['mirror', 'x', ['box', 'i', [4, -1, 21.6], [1, 2.4, 6.4]]],
    ['group', [0, 0, 27], 0, [['cyl', 'b', [0, -5.4, 0], 4, 6, { rot: [-90, 0, 0] }], ['cyl', 'b', [0, 5.6, 0], 3.9, 1.6, { rot: [-90, 0, 0] }], ['cyl', 'b', [0, 11.4, 0], 3.9, 1.4, { rot: [-90, 0, 0] }], ['cyl', 'i', [0, 0, 0], 1.2, 14, { rot: [-90, 0, 0] }], ...Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + s * Math.PI / 12; return ['cyl', hot, [Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6], .95, 14, { rot: [-90, 0, 0] }]; }), ['mirror', 'x', ['box', 'w', [2.8, -7.6, -1], [1.2, 1.4, 4]]], ['box', 'i', [0, -6.4, 0], [6.4, 1, 1.2]], ['box', 'i', [0, 4, 4.4], [.8, 1, 2]]]]]; } };   // eight barrels in a bundle on an oaken swivel, an arm behind it with a saddle; h: how hot, s: how far the bundle has turned
let swivel = null;   // the gun on its post: { sol, seat, spin, s, heat, jam, cool, n: shots, h }
const manning = () => !!swivel && !!mover && mover.seated === swivel.seat && !mover.seating;
station('arms', 'post_gun', { sign: [SWIVEL.x - 4, SWIVEL.y + 12, 46, 4.5 * T], spot: [SWIVEL.x + 16, SWIVEL.y + 44, 0, -2.05], howto: 3,   // (its sign gives way to the wall's beside it for whoever stands before that)
  enter() { const sol = map.solid('pgPostGun', SWIVEL.x, SWIVEL.y, 0, { facing: -Math.PI / 2, params: { h: 0, s: 0 }, hides: false, bias: .0001 }); swivel = { sol, seat: newSeat(sol, { at: [0, -13, 16.6], legs: 12.4, front: false, reach: 20, turns: 2.6, hands: [[2.8, -7.6, 28], [-2.8, -7.6, 28]], out: [0, -23] }, 'man_gun'), spin: 0, s: 0, heat: 0, jam: 0, cool: 0, n: 0, h: 0, as: '' }; },
  held: () => (mover.seated === swivel.seat && mover.seating !== 'out' ? swivel.seat : null), usable(out, free) { const S = swivel.seat; if (free && canGoDo(() => [S.x, S.y], b => Math.hypot(S.x - b.x, S.y - b.y) < 13 + (b.r || 5))) out.push(S); },
  use(t) { if (t !== swivel.seat) return false; if (mover.seated === t) { if (sitsOn(t)) mover.stand(); } else goDo(() => [t.x, t.y], b => Math.hypot(t.x - b.x, t.y - b.y) < 13 + (b.r || 5), () => { if (mover.sit(t)) { gest = null; blade.cancel(); sfx('hnd_lever', { vol: .6 }); } else { if (mover.z + mover.h < t.z + t.legs) say(W('say.too_high')); sfx('bump'); } }); return true; },
  state: () => (mover.seated === swivel.seat ? { sheathe: true } : null), bias(r) { if (PS.version !== 'new' || mover.seated !== swivel.seat) return 0; const own = r.view.order(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)), at = r.view.order(SWIVEL.x, SWIVEL.y, 0); return Math.sin(swivel.sol.o.facing) * r.view.fy + Math.cos(swivel.sol.o.facing) * r.view.fx < 0 ? Math.max(0, at + .006 - own) : Math.min(0, at - .006 - own); },   // (behind the barrels as they come round toward who looks, before them as they go away)
  step(dt, I) {
    const P = swivel, up = manning(), fire = up && I.down('attack') && !(P.jam > 0); if (P.seat.rider && P.seat.rider !== mover) P.seat.rider = null;
    P.spin = E.approach(P.spin, fire ? 1 : 0, dt * (fire ? 6 : 1.6)); P.s = (P.s + P.spin * dt * 30) % 3; P.cool = Math.max(0, P.cool - dt); if (P.jam > 0) { P.heat = Math.max(0, P.heat - dt / SWIVEL.jam * .9); if (Math.random() < dt * 26) { const p = E.pointOn(P.sol, [0, 8, 31]); puffs(p[0], p[1], { z: p[2], col: STEAM, size: 2, up: 22, wide: 3 }); } if ((P.jam -= dt) <= 0) { sfx('hnd_lever'); P.heat = .1; } } else P.heat = Math.max(0, P.heat - dt * SWIVEL.cool * (fire ? .35 : 1));
    if (fire && P.spin > .55 && P.cool <= 0) {
      P.cool = SWIVEL.rate; P.n++; P.heat += SWIVEL.heat; const a = P.sol.o.facing + (E.hash2(P.n, 5) - .5) * .05, b = E.pointOn(P.sol, [0, 14.4, 27]), T0 = mover.aimAt && typeof mover.aimAt === 'object' ? mover.aimAt : null, far = T0 ? Math.max(20, Math.hypot(T0.x - b[0], T0.y - b[1])) : 150, dz = T0 ? (T0.z || 0) + (T0.h || 10) * .5 - b[2] : 10 - b[2], w = E.V3.norm([Math.cos(a), Math.sin(a), dz / far + (E.hash2(P.n, 8) - .5) * .03]);
      rayShot(b, w, { k: .5, pw: 1 }); game.particles.impact(b[0], b[1], b[2] * MOV_tall(game.view), 5, '#ffe49a'); if (P.n % 2) { const q = E.pointOn(P.sol, [4, -2, 26]); game.particles.add({ kind: 'bit', x: q[0], y: q[1], z: q[2] * MOV_tall(game.view), vx: Math.cos(a + 1.6) * 30, vy: Math.sin(a + 1.6) * 30, vz: 60, g: 320, bounce: .4, max: .8, size: 1, color: '#e0b04a' }); } sfx('pg_rattle', { pitch: .94 + .12 * E.hash2(P.n, 2) }); game.shake(.5);
      if (P.heat >= 1) { P.jam = SWIVEL.jam; P.heat = 1; sfx('pg_hiss'); sfx('hnd_lock', { pitch: .6 }); say(W('say.jammed')); }
    }
    const h = P.jam > 0 ? 4 : P.heat > .78 ? 3 : P.heat > .52 ? 2 : P.heat > .25 ? 1 : 0, s = Math.floor(P.s), as = h + ':' + s; if (as !== P.as) { P.as = as; P.h = h; map.moveSolid(P.sol, undefined, undefined, undefined, { params: { h, s } }); }
    if (!P.seat.rider && Math.abs(E.angDiff(P.sol.o.facing, -Math.PI / 2)) > .02) map.moveSolid(P.sol, undefined, undefined, undefined, { facing: E.approachAng(P.sol.o.facing, -Math.PI / 2, dt * 1.2) });   // (left alone it comes round to the boards again)
  },
  how: () => (manning() ? 'ride.post_gun' : null), words() { flag(manning(), 'manning', W('now.manning')); }, info: () => ({ on: manning(), heat: swivel.heat, jam: swivel.jam, n: swivel.n, a: swivel.sol.o.facing, seat: { x: swivel.seat.x, y: swivel.seat.y } }) });
// ---- for a rider
E.SHAPES.pgCane = { params: { tip: 0, dir: 0, on: 1 }, mats: { b: 'birch', t: '#e8dcc8 noise', p: '#b0508a noise', l: '#5a9a3a', k: '#4a2038' }, make: ({ tip, dir, on }) => [['cyl', 'granite', [0, 0, 0], 2.4, 1.2], ['group', [0, 0, 1], [0, tip, dir], [['group', [0, 0, 0], -dir, [['cyl', 'b', [0, 0, 0], .7, SADDLE.high - 4], ...(on ? [['ball', 't', [0, 0, SADDLE.high - 1], 4, { sz: .95 }], ['ball', 'p', [0, 0, SADDLE.high + 1], 3.8, { sz: .72 }], ['ring', 4, 1, ['box', 'l', [0, 0, SADDLE.high + 3], [.9, 1.6, 4.4], { rot: [18, 0, 0] }]], ['mirror', 'x', ['box', 'k', [1.5, 3.3, SADDLE.high], [1, .8, 1.3]]], ['box', 'k', [0, 3.6, SADDLE.high - 2.2], [2.6, .8, .8]]] : [])]]]]] };   // a turnip with a face on a cane, that gives when it is ridden against
E.SHAPES.pgTurnipHalf = { params: { a: 0 }, mats: { t: '#e8dcc8 noise', p: '#b0508a noise', w: '#fffaf0', l: '#5a9a3a' }, make: ({ a }) => [['group', [0, 0, 2.4], [a, 0, 0], [['lathe', 't', [0, 0, 0], [[.8, -3.8], [2.9, -2.4], [3.9, -.2], [0, -.2]]], ['lathe', 'p', [0, 0, -3.9], [[0, 0], [1.6, .5], [2.7, 1.3], [0, 1.4]]], ['cyl', 'w', [0, 0, -.3], 3.2, .5]]]] };   // half a turnip, over and over as it flies (a: degrees)
E.SHAPES.pgGong = { foot: [-9, -2, 9, 2], params: { a: 0, n: 0 }, mats: { o: 'oak', d: 'walnut', b: 'bronze', g: 'gold', i: 'iron' }, make: ({ a, n }) => [['mirror', 'x', ['box', 'o', [8.4, 0, 0], [2, 2, 53]]], ['mirror', 'x', ['box', 'd', [8.4, 0, 0], [3, 6, 1.8]]], ['mirror', 'x', ['box', 'd', [8.4, 0, 22], [2.6, 2.8, 1.4]]], ['box', 'o', [0, 0, 22.2], [16, 1.4, 1.4]], ['box', 'd', [0, 0, 52], [21, 2.6, 2.2]],
  ['group', [0, 0, 52], [a, 0, 0], [['mirror', 'x', ['box', 'i', [3.4, 0, -3.4], [.6, .6, 3.6]]], ['cyl', n ? 'g' : 'b', [0, -.7, -9.6], 6.6, 1.4, { rot: [-90, 0, 0], seg: 16 }], ['cyl', n ? '#fff0b0' : 'g', [0, -1.1, -9.6], 2.2, 2.2, { rot: [-90, 0, 0], seg: 10 }]]]] };   // a gong hung high in its frame (SADDLE.hung), struck from either side; a: how far it has swung, n: it has been rung in this ride
station('arms', 'saddle', { sign: [1116, 814, 48, 4 * T], spot: [1112, 850, 0, -Math.PI / 2], howto: 4, heads: [], halves: [],
  enter() { Object.assign(this, { halves: [], cut: 0, row: 0, rowT: 0, best: 0, struckN: 0, heads: SADDLE.heads.map(([x, y]) => ({ x, y, px: x, py: y, z: SADDLE.high - 5, h: 9, r: 4, on: true, back: 0, ax: 0, ay: 0, vx: 0, vy: 0 })), gongs: SADDLE.gongs.map(([x, y]) => ({ x, y, z: SADDLE.hung - 3.5, h: 7, r: 7, n: 0, hits: 0, a: 0, w: 0, as: '', sol: map.solid('pgGong', x, y, 0, { params: { a: 0, n: 0 } }) })) }); if (Math.hypot(mover.x - this.spot[0], mover.y - this.spot[1]) < 1) this.reset('saddle'); },   // (come in by its own address, he finds the horse where a reset has it)
  reset(id) { if (id === 'saddle') { const R = rides.find(R => R.id === 'horse'); for (const h of this.heads) h.on = true; if (R) { Object.assign(R, { x: 1066, y: 811, a: 0, v: 0, w: 0 }); ridePut(R); } } },   // (the horse stands ready, at the head of the run)
  split(h, a) { h.on = false; h.back = SADDLE.back; this.cut++; this.row = this.rowT > 0 ? this.row + 1 : 1; this.rowT = 4; this.best = Math.max(this.best, this.row); for (const d of [-1, 1]) this.halves.push({ x: h.x, y: h.y, z: SADDLE.high, vx: Math.cos(a) * 60 - Math.sin(a) * 30 * d, vy: Math.sin(a) * 60 + Math.cos(a) * 30 * d, vz: 120 + 30 * d, f: d * 1.4, w: d * 9, t: 0, n: 0 });
    sfx('hnd_blade_in', { pitch: 1.4 }); sfx('crack', { vol: .6, pitch: 1.3 }); chips(h.x, h.y, SADDLE.high, 12, ['#fffaf0', '#e8dcc8', '#b0508a', '#5a9a3a'], { a, sp: 80, up: 80 }); game.freeze(.035); game.shake(1); h.vx += Math.cos(a) * 9; h.vy += Math.sin(a) * 9; if (this.row >= SADDLE.heads.length) { say(W('say.clean_run')); sfx('powerup'); this.row = 0; } else say(W('say.turnips', { count: this.row })); },
  step(dt) {
    this.rowT = Math.max(0, this.rowT - dt); const R = onRide(), hx = R ? R.x : mover.x, hy = R ? R.y : mover.y, wide = R ? 9 : 5;
    for (const h of this.heads) {
      if (!h.on && (h.back -= dt) <= 0 && Math.hypot(hx - h.x, hy - h.y) > 40) { h.on = true; sfx('pg_loose', { vol: .5 }); } const dx = h.x - hx, dy = h.y - hy, d = Math.hypot(dx, dy); if (d < wide && mover.z < 14) { h.vx += dx / (d || 1) * dt * 90; h.vy += dy / (d || 1) * dt * 90; }   // (ridden against, it gives)
      if (h.ax || h.ay || h.vx || h.vy) { h.vx += (-h.ax * 130 - h.vx * 4) * dt; h.vy += (-h.ay * 130 - h.vy * 4) * dt; h.ax += h.vx * dt; h.ay += h.vy * dt; const l = Math.hypot(h.ax, h.ay); if (l > .9) { h.ax *= .9 / l; h.ay *= .9 / l; } if (l < .012 && Math.hypot(h.vx, h.vy) < .1) h.ax = h.ay = h.vx = h.vy = 0; }
      if (h.on) cutAt(h, 30, () => this.split(h, Math.atan2(h.y - mover.y, h.x - mover.x)));
    }
    ARM.hits(this.heads.filter(h => h.on), h => ARM.at(Object.assign({}, h, { z: 0 }), SADDLE.reach), h => this.split(h, mover.facing));
    for (const m of this.gongs) { m.w += (-m.a * 90 - m.w * 1.6) * dt; m.a += m.w * dt; if (Math.abs(m.a) < .8 && Math.abs(m.w) < 8) m.a = m.w = 0; const a = Math.round(m.a / 6) * 6, as = a + ':' + m.n; if (as !== m.as) { m.as = as; map.moveSolid(m.sol, undefined, undefined, undefined, { params: { a, n: m.n } }); } }
    for (const q of this.halves) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vz -= 420 * dt; q.f += q.w * dt; if (q.z < 2 && q.vz < 0) { q.z = 2; if (q.n++ < 2) { q.vz *= -.4; sfx('bump', { vol: .4, pitch: 1.4 }); } else { q.vz = 0; q.w = 0; } q.vx *= .55; q.vy *= .55; } } this.halves = this.halves.filter(q => q.t < 2.4);
  },
  mark(way) { const R = onRide(); if (!R || R.id !== 'horse') return null; const off = m => Math.abs(E.angDiff(way === null || way === undefined ? mover.facing : way, Math.atan2(m.y - mover.y, m.x - mover.x))); let best = null, bd = 1e9; for (const m of [...this.gongs, ...marks]) { const d = Math.hypot(m.x - mover.x, m.y - mover.y); if (d > 190 || (m.mid && m.y > mover.y - 6) || (way !== null && way !== undefined && off(m) > .3)) continue; const c = d + 40 * off(m) - (m === this.had ? 30 : 0) + (m.n ? 60 : 0); if (c < bd) { bd = c; best = m; } } return this.had = best; },   // (the nearest that is not hit yet, and the one he has for as long as it is near)
  struck(a) {
    if (a.ball === 2) return false; const h = this.heads.find(h => h.on && Math.hypot(a.x - h.x, a.y - h.y) < 5 && Math.abs(a.z - SADDLE.high) < 6); if (h) { this.split(h, Math.atan2(a.vy, a.vx)); if (a.ball) a.ball = 2; return false; }   // (through a turnip, and on)
    const m = this.gongs.find(m => Math.abs(a.x - m.x) < 7.6 && Math.abs(a.y - m.y) < 4 && Math.abs(a.z - SADDLE.hung) < 7.6); if (!m) return false; m.hits++; this.struckN++; m.w += (a.vy > 0 ? 1 : -1) * (a.ball ? 260 : 380); sfx('pg_gong', { pitch: [1, 1.19, 1.41][this.gongs.indexOf(m)] }); game.particles.sparks(m.x, m.y, SADDLE.hung * MOV_tall(game.view), 8, null, { color: '#ffd070' }); game.particles.ring(m.x, m.y, 3, 22, '#ffe49a', .4, SADDLE.hung * MOV_tall(game.view));
    if (a.ball) { a.vx *= -.18; a.vy *= -.18; a.vz = 20; a.ball = 2; } else if (!a.shot && !a.spell) { a.vx *= -.2; a.vy *= -.2; a.vz = 40; a.life = Math.min(a.life, .8); a.y = m.y - Math.sign(a.vy || 1) * -4; }   // (an arrow rings it and falls off it)
    m.n = 1; if (this.gongs.every(q => q.n)) { say(W('say.all_gongs')); sfx('powerup'); game.after(1.6, () => { for (const q of this.gongs) q.n = 0; }); } else say(W(onRide() ? 'say.from_saddle' : 'say.on_mark')); return !a.ball;
  },
  draw(r) { for (const h of this.heads) { if (!r.visible(h.x, h.y, 0, 30, 30, 40)) continue; const l = Math.hypot(h.ax, h.ay), tip = Math.round(l * 180 / Math.PI / 6) * 6, dir = tip ? Math.round(Math.atan2(h.ay, h.ax) * 180 / Math.PI / 22.5) * 22.5 : 0; r.shape('pgCane', h.x, h.y, 0, { params: { tip, dir, on: h.on ? 1 : 0 } }); } for (const q of this.halves) r.shape('pgTurnipHalf', q.x, q.y, Math.max(0, q.z - 2) * MOV_tall(r.view), { facing: Math.round(q.f), params: { a: Math.round(q.f * 1.6) * 45 % 360 }, shadow: false }); },
  words() { flag(mover.seated && ARM.on && ARM.kind === 'saddle', 'lean_cut', W('now.lean_cut')); }, info() { return { heads: this.heads.map(h => ({ x: h.x, y: h.y, on: h.on })), gongs: this.gongs.map(m => ({ x: m.x, y: m.y, hits: m.hits, n: m.n })), cut: this.cut, best: this.best, struck: this.struckN }; } });
LEANT.push(() => { const S = STATIONS.find(S => S.id === 'saddle'); return S.heads.filter(h => h.on); });
/* ---- the cottage: the everyday moves (docs/HANDOFF-EVERYDAY.md), each at a station of its own as it is built ---- */
// A cottage south of the back lane (COTTAGE): three rooms side by side behind a front wall that is drawn low, as the house's is, its north wall standing
// behind them. A doorway into the hall from the lane at the back, and one out of it to the garden at the front; one each way from the hall into the
// rooms. What is in it, room by room, and the plan's item each shows:
//   the kitchen    west: a table laid for two, a chair at each end (A1). He sits on one, and at the laid table he eats his meal by himself, seated:
//                  a bite, a bite and a drink, over and over, his legs the chair's and his arms his own, until he gets up
//   the hall       between the two: the front door to the garden, and by it a jug and a sack (A2). With the jug in one hand his free hand opens the
//                  door; with the sack in both arms he walks into it and his shoulder opens it, and he cannot pull it; with the jug he sits at the table
//   the bedroom    east: a chair standing free by the window (A3): asked to sit from behind it or beside it, he walks round to its front, turns
//                  his back to it and sits down onto it, never through it; he gets up with a step forward
// Along the kitchen's back wall (B2, B3): a chest of three drawers, a cupboard of two leaves and a shelf over his head. At the chest the use key
// opens a drawer with his near hand, his other goes in for what is in it, and it is shut; again, it goes back, and the next drawer down is next. The
// cupboard's leaf is light: one hand and no step back, then the same reach for a cup on its shelf. The shelf: his arm up for its jar
// The kitchen's table has a candle on it, and its back wall a hearth (B6): each lit and put out by his hand, to the wick or down to the logs
// In the bedroom's front corner (C2) a sideboard and a post: he leans, his forearms on the sideboard's top, or a shoulder against the post
// Along the kitchen's front wall a counter (C1): he works at it standing, square to it, his hands kneading dough on its top
// Against the bedroom's back wall, west of the curtains, a wardrobe (E2): its leaf opened, he steps in, and it is shut on him: hidden, no eye sees him (map.sight); out again
// In the garden a sack too heavy to lift (E1): both hands low on it, he leans back and drags it along the ground, walking backward
// The front door, from the garden (D2): shut, the use key knocks, three raps and a step back to wait; nobody comes, and the key then opens it
// On the bedroom's back wall (B4) two windows: curtains, parted wide by both hands at his shoulders and drawn together; a blind, pulled down
// by its hem with one hand over his head, and let up
// Between them (B5) a casement of two leaves, each swung in by one hand on its latch at his chest and shut again, and a sash, lifted by both hands on
// its bottom rail and pulled down; it stays where it is let go of. The wall they are in is too high to climb out over
// In the bedroom's back corner a bed (B7), its head to the wall: he goes to its side, sits on its edge, swings his legs up and lies down along it on his
// back; the use key, or a jump, gets him up the same way, sitting up onto its edge and off it
// In the landing at the top of the hall's stairs a trapdoor (B8) over a ladder down to the hall: lifted with both hands, the way down is open; the stick
// held out over it, he turns round and steps down onto the ladder feet first, and climbing it again he comes up head first over its top
// Against the hall's west wall a broom (C3): taken in both hands, he sweeps the floor as he walks, slowly, side to side; the use key puts it back
// In the garden, east, a hand pump (C4): his hand on the handle's end, a stroke down and up a press, held he pumps on, and water runs from its spout
// The door between the hall and the bedroom (E3), for sneaking: opened a crack to look through, then the rest of its way, and shut behind him;
// crouched at it shut, an ear to it
// In the hall a flight of stairs climbs north along its east side to a landing against the back wall (A4: the core library's stairs, map.stairs, a
// solid a step; he walks up and down it on his feet, the engine's stairs switch on his body)
// A chair is the engine's seat (section 19z: E.seat, on the chair's solid), got onto and off by the use button as the range's bench is; a jump
// press gets him off too. The meal's bites and drinks are the engine's eat and drink (section 11n), played on the body while it sits
const CM = { table: [C(8), C(66)], door: [17 * T, 71.5 * T], jug: [C(19.2), C(69)], sack: [C(15.6), C(69)], chair: [C(27), C(65.5)], stairs: [C(19.5), 66 * T], landing: [C(19), 66 * T - 46], chest: [C(4.5), 62 * T + 4], cupboard: [C(10), 62 * T + 4], shelf: [C(12.5), 62 * T + 3], curtains: [C(24.5), 62 * T], blind: [C(30), 62 * T], window: [C(26.1), 62 * T], sash: [C(28.1), 62 * T], bed: [518, 62 * T + 16], trap: [C(18.25), 66 * T - 46], broom: [15 * T + 3, 64 * T - 4], pump: [35 * T, 74 * T + 12], inner: [21.5 * T, 66 * T], hearth: [C(7.5), 62 * T + 5], counter: [C(10), 71 * T - 5], sideboard: [C(27), 71 * T - 5], post: [33 * T - 3, C(68.5)], heavy: [C(26), C(75)], wardrobe: [C(22.5) + 4, 62 * T + 6] };   // where its things stand (the door: its hinge, its leaf across the doorway east of it; the stairs: the foot of the flight, which climbs north 30 to the landing's edge: its south edge on the top step)
E.SHAPES.pgLoft = { params: { w: 16, d: 8, h: 18 }, mats: { w: 'oak', r: 'walnut' }, make: ({ w, d, h }) => [['box', 'w', [0, 0, 0], [w, d, h - .6]], ['box', 'r', [0, 0, h - .6], [w, d, .6]]] };   // (B8: the landing in four pieces round the trapdoor's gap, no rim over it)
E.SHAPES.pgHatchLadder = { params: { h: 18 }, mats: { w: 'oak' }, make: ({ h }) => [['box', 'w', [-5, 0, 0], [1.4, 1.4, h - .7]], ['box', 'w', [5, 0, 0], [1.4, 1.4, h - .7]], ...Array.from({ length: Math.floor(h / 4) }, (_, i) => ['box', 'w', [0, 0, 4 * (i + 1) - .5], [10, .9, .9]])] };   // (its ladder, no higher than the floor it leads to)
E.SHAPES.pgBroom = { parts: [['cyl', 'walnut', [0, 0, 3], .5, 24], ['box', '#b08a48', [0, 0, 0], [6, 1.6, 4]], ['box', '#8a6a34', [0, 0, 3.6], [6.4, 1.8, .8]]] };   // (C3: a broom stood on its head against a wall, its handle up)
E.SHAPES.pgTrapHole = { parts: [['box', '#0b0912', [0, 0, .62], [14, 14, .1]]] };   // (the way down, dark, over the frame when the trapdoor stands open)
E.SHAPES.pgLanding = { params: { h: 18 }, mats: { w: 'oak', r: 'walnut' }, make: ({ h }) => [['box', 'w', [0, 0, 0], [48, 32, h - .6]], ['box', 'r', [0, 0, h - .6], [48.4, 32.4, .6]]] };   // the landing at the top of the stairs: a floor as high as the flight, boarded (a solid is one box: no rail, or it would be a wall)
E.SHAPES.pgCounter = { about: 'a kitchen counter against a wall, 40 long, 10 deep, its top 14 high', mats: { w: 'oak', t: 'birch' }, parts: [['box', 'w', [0, 0, 0], [40, 10, 13.2]], ['box', 't', [0, .3, 13.2], [40.6, 10.6, .8]]] };   // (C1: worked at standing)
E.SHAPES.pgSideboard = { about: 'a low sideboard against a wall, 24 long, 9 deep, its top 15 high', mats: { w: 'walnut', t: 'oak' }, parts: [['box', 'w', [0, 0, 0], [24, 9, 14.2]], ['box', 't', [0, .3, 14.2], [24.6, 9.6, .8]]] };   // (C2: leant on, the forearms on its top)
E.SHAPES.pgWallPost = { about: 'a timber post against a wall, 6 square, 40 high', mats: { w: 'walnut' }, parts: [['box', 'w', [0, 0, 0], [6, 6, 40]]] };   // (C2: a shoulder against it)
E.SHAPES.pgDough = { about: 'a lump of dough, pressed flat by f (0 to 1)', mats: { d: '#efe2c4 noise' }, params: { f: 0 }, make: ({ f }) => [['ball', 'd', [0, 0, 1], 2.8, { sz: .5 - .22 * f }]] };
E.SHAPES.pgShelfHi = { about: 'a shelf on the kitchen wall, above a body\'s head, on two brackets', mats: { w: 'birch' }, parts: [['box', 'w', [0, 0, 24], [18, 6, 1.2]], ['mirror', 'x', ['box', 'w', [7, -2, 19.5], [1.2, 2, 4.5]]]] };   // (B2: the high shelf: up on his toes for its jar)
E.SHAPES.pgBowl = { mats: { s: '#8a4a26 noise' }, parts: [['lathe', 'clay', [0, 0, 0], [[0, 0], [1.6, 0], [2.8, 1.4], [3, 2.2], [2.5, 2.2], [2.2, 1.4], [0, 1.4]]], ['cyl', 's', [0, 0, 1.4], 2.5, .5]] };   // a bowl of stew
E.SHAPES.pgCup = { parts: [['lathe', 'porcelain', [0, 0, 0], [[0, 0], [1.1, 0], [1.4, 3], [0, 3]]], ['box', 'porcelain', [1.6, 0, 1.6], [.6, .5, 1.6]]] };   // a cup
E.SHAPES.pgLoaf = { mats: { b: '#c8904a noise' }, parts: [['ball', 'b', [0, 0, .9], 2.2, { sz: .55 }]] };   // a loaf
let cs = null;   // the cottage as it stands: its chairs (seats), the meal (when the next bite comes, how many there have been), its front door, what is to carry (gear), and the door as it was left while the game version stood it open (open)
/** the cottage's things back as they were: those of a station (its reset point), or all */
function cottageBack(id) {
  cs.knocked = false;
  if (!id || id === 'hands' || id === 'knock') { cs.door.set(0); for (const g of cs.gear) Object.assign(g, { x: g.home[0], y: g.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null, heldBy: null }); }
  if (!id || id === 'meal') { cs.t = 0; cs.n = 0; }
  { const k = cs.k; k.job = null; k.hand = null; k.want = null; if (!id || ['drawers', 'cupboard', 'shelf'].includes(id)) { k.next = 0; for (const F of [...k.chest, k.leaf, k.leaf2]) F.set(0); } }   // (put at any station, what he had from the kitchen is back in it)
  if (!id || id === 'counter') cs.dough = 0;
  cs.ward.job = null; if (!id || id === 'hide') { const W = cs.ward; W.leaf.set(0); W.leaf2.set(0); }   // (its job ends at any reset: a new body is no one it was walking in)
  if ((!id || id === 'drag') && cs.heavy.draggedBy !== mover) Object.assign(cs.heavy, { x: cs.heavy.home[0], y: cs.heavy.home[1], z: 0, vx: 0, vy: 0, vz: 0, draggedBy: null });
  if (!id || id === 'candle') cs.candle.set(0); if (!id || id === 'hearth') cs.hearth.set(0);
  if (!id || id === 'curtains') cs.curtains.set(0); if (!id || id === 'blind') cs.blind.set(0); if (!id || id === 'window') for (const F of [cs.casL, cs.casR, cs.sash]) F.set(0); if (!id || id === 'trapdoor') cs.trap.set(0); if (!id || id === 'pump') cs.pump.set(0); if (!id || id === 'sneak') cs.inner.set(0);
  if (!id || id === 'meal' || id === 'table') for (const S of cs.seats) if (S.rider !== mover) map.moveSolid(S.on, S.home[0], S.home[1]);   // (the table's chairs in again)
}
/** at the front door from the garden, shut and not knocked at yet: the use key knocks (D2), and then opens it */
const knockFirst = () => cs.door.to < .5 && cs.door.at < .05 && mover.y > cs.door.solid.py + 2 && !cs.knocked && person(yrig) && !mover.holding;
/** is he before the wardrobe's front (at its side its door is in his reach, and there is no way in) */
const beforeWard = () => { const B = cs.ward.body, a = E.pointOn(B, [0, 0, 0]), b = E.pointOn(B, [0, 1, 0]), fx = b[0] - a[0], fy = b[1] - a[1], x = mover.x - a[0], y = mover.y - a[1]; return x * fx + y * fy > B.hy + mover.r - 1.5 && Math.abs(x * fy - y * fx) < B.hx - 2; };
/** the wardrobe at the use key (E2): shut, its leaf opened, in, and shut on him; in it, opened, out, and shut. Each part when the one before is done */
function wardUse() {
  const Wd = cs.ward; if (Wd.job || !person(yrig)) return;
  if (mover.seated === Wd.seat) { if (mover.seating) return; Wd.leaf.work({ to: 1 }); Wd.job = { phase: 'out' }; return; }   // (from inside: the leaf open, by a push from within)
  if (Wd.leaf.to < .5) { if (!Wd.leaf.within(mover) || !beforeWard()) { cs.want = { t: Wd.leaf, time: 1.2, stick: pushed(), to: E.pointOn(Wd.body, [0, Wd.body.hy + mover.r + 4, 0]) }; return; } if (mover.operate(Wd.leaf)) Wd.job = { phase: 'in' }; return; }   // (to: before its front, from its side too)
  if (mover.sit(Wd.seat)) Wd.job = { phase: 'shut' };
}
/** a step of the wardrobe's job: open, then in; in, then shut on him; open from within, then out, then shut */
function wardStep(dt) {
  const Wd = cs.ward; for (const F of [Wd.leaf, Wd.leaf2]) { if (F.user && F.user !== mover) F.user = null; F.update(dt, [mover]); if (F.worked) sfx('bump'); }
  if (Wd.seat.rider && Wd.seat.rider !== mover) Wd.seat.rider = null;
  if (!Wd.leaf2.user && Math.abs(Wd.leaf2.to - Wd.leaf.to) > .01) Wd.leaf2.work({ to: Wd.leaf.to });   // (the other leaf goes with the one his hand is on: the way in is the wardrobe's whole front)
  if (mover.seated === Wd.seat && !mover.seating) mover.hidden = Wd.leaf.at < .05 && Wd.leaf.to < .5;   // (hidden only once the door is shut on him, and seen as soon as it opens)
  if (mover.seated === Wd.seat && !person(yrig) && (!Wd.job || Wd.job.phase !== 'close')) { Wd.leaf.work({ to: 1 }); mover.stand(); Wd.job = { phase: 'close' }; return; }   // (another hero, and no person's body: the door swings open and he steps out)
  const j = Wd.job; if (!j) return; if (!person(yrig) && j.phase !== 'close') { Wd.job = null; return; }
  if (j.phase === 'in' && mover.operating !== Wd.leaf) { if (Wd.leaf.at > .9 && Wd.leaf2.at > .9) { j.phase = 'go'; j.t = 1.2; } else if (Wd.leaf.to < .5) Wd.job = null; return; }   // (its hand off it, the leaf still swinging: wait for it)
  if (j.phase === 'go') {   // (the leaf open: a step to before its middle, then in, backward)
    const q = E.pointOn(Wd.body, [0, 12.5, 0]), dx = q[0] - mover.x, dy = q[1] - mover.y, d = Math.hypot(dx, dy), st = hs.stick || [0, 0]; j.t -= dt;
    if (Math.hypot(st[0], st[1]) > .5) { const g = game.view.screenDirToGround(st[0], st[1]); if (g[0] * dx + g[1] * dy < 0) { Wd.leaf.work({ to: 0 }); Wd.job = null; return; } }   // (the stick away from it: he goes no further, and the door swings to)
    if (d < 1.6 || j.t <= 0) { if (mover.sit(Wd.seat)) j.phase = 'shut'; else Wd.job = null; } else { mover.vx = dx / d * 45; mover.vy = dy / d * 45; } return; }
  if (j.phase === 'shut' && mover.seated === Wd.seat && !mover.seating) { Wd.leaf.work({ to: 0 }); Wd.job = null; say(W('say.hidden')); return; }
  if (j.phase === 'shut' && mover.seated !== Wd.seat) { Wd.job = null; return; }
  if (j.phase === 'out' && Wd.leaf.at > .9 && Wd.leaf2.at > .9) { if (mover.stand()) j.phase = 'close'; else Wd.job = null; return; }
  if (j.phase === 'close' && !mover.seated) { Wd.leaf.work({ to: 0 }); Wd.job = null; }
}
/** where he stands to part the curtains: before their middle (they are worked only from there) */
const curtainsAt = () => E.pointOn(cs.curtains.solid, [0, 11, 0]);
/** the chair he sits on at the table, or null */
const atTable = () => (cs && mover && cs.seats.includes(mover.seated) ? mover.seated : null);
/** a chair of the cottage's he is on, or on his way to (the table's, the bedroom's), or null */
const onChair = () => (cs && mover && (cs.seats.includes(mover.seated) || cs.chair === mover.seated || cs.bed === mover.seated) ? mover.seated : null);   // (a chair, or the bed)
/** C4: water from the pump's spout while his hand works its handle, and a puddle under it */
function pumpWater(r) {
  const F = cs.pump; if (mover.operating !== F || !(F.at !== F.to || (mover.doing && mover.doing.beat === 'turn'))) return;
  const sp = E.pointOn(F.solid, [5.4, 0, 8.6]), S = shapeAt(r, F.solid.px, F.solid.py, F.solid.z);   // (from where the pump's picture is drawn: the spout and the ground under it where it shows them)
  r.queue(sp[0], sp[1], sp[2], g => { const [x0, y0] = S(sp), [x1, y1] = S([sp[0], sp[1], .3]); E.px.line(g, x0, y0, x1, y1, '#7ac0ec', 1); E.px.rect(g, x1 - 2, y1, 5, 1, '#5aa0d8'); E.px.dot(g, x0, y0 + 1, '#c8ecff'); }, { bias: .01 });
}
/** C3: the broom in his hands while he sweeps: its handle through both hands, on down to its head on the floor before him; else against the hall's wall */
function broomHand(r) {
  const A = cs.broomOut && mover.does('sweep'); if (!A || !yrig.J || !yrig.J.handL) { r.shape('pgBroom', ...CM.broom, 0); return; }
  const a = yrig.hand('L'), b = yrig.hand('R'), fz = mover.z + .6, dz = a[2] - b[2], k = dz > .8 ? (b[2] - fz) / dz : -1, c = Math.cos(mover.facing), n = Math.sin(mover.facing);
  const f = k > 0 && k < 6 ? [b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k, fz] : [(a[0] + b[0]) / 2 + c * 8, (a[1] + b[1]) / 2 + n * 8, fz];   // (its head: down the line through both hands, the left over the right, to the floor; while they are about level, as he takes it up, ahead of them)
  const u = [a[0] - f[0], a[1] - f[1], a[2] - f[2]], ul = Math.hypot(...u) || 1, top = [a[0] + u[0] / ul * 3, a[1] + u[1] / ul * 3, a[2] + u[2] / ul * 3], S = shapeAt(r, mover.x, mover.y, mover.z), lo = b;   // (its end a little over the left hand)
  r.queue(lo[0], lo[1], lo[2], g => { const [x0, y0] = S(top), [x1, y1] = S(f); E.px.line(g, x0, y0, x1, y1, '#4a2e1a', 2); E.px.rect(g, x1 - 3, y1 - 1, 7, 3, '#c09a52'); E.px.rect(g, x1 - 3, y1 + 2, 7, 1, '#8a6a34'); E.px.rect(g, x1 - 1, y1 - 2, 3, 1, '#6a4a2a'); }, { bias: .02 });
}
/** a cup or a bit of bread in his left hand while he drinks or eats at the table: a few pixels at the hand (the engine draws no flask and no bread) */
function mealHand(r) {
  const A = atTable() && (mover.does('eat') || mover.does('drink')); if (!A || !yrig.J || !yrig.J.handL) return;
  const h = yrig.hand('L'), S = shapeAt(r, mover.x, mover.y, mover.z), drink = A.name === 'drink', held = drink || A.beat !== 'lower';
  if (held) r.queue(h[0], h[1], h[2], g => { const [x, y] = S(h); if (drink) { E.px.rect(g, x - 1, y - 2, 2, 3, '#ece6dc'); E.px.dot(g, x - 1, y - 2, '#ffffff'); } else { E.px.rect(g, x - 1, y - 1, 3, 2, '#c8904a'); E.px.dot(g, x, y - 1, '#e8b878'); } }, { bias: .03 });
}
const KITCHEN_THINGS = ['spoon', 'cloth', 'candle', 'cup', 'jar'];   // what the chest's three drawers hold, top to bottom, and the cupboard and the high shelf (from: its index)
/** the kitchen's back wall at the use key (B2, B3): a drawer or the cupboard opened by his near hand, his other in for what is there (or to put it back),
 *  and shut; or up to the shelf. t: the chest's top drawer (it stands for all three), the cupboard's leaf, the shelf */
function kitchenUse(t) {
  const k = cs.k; if (k.job || !person(yrig)) return;
  const hs0 = k.hand ? k.hand.side || -1 : 0, free = hs0 ? -hs0 : undefined;   // (the hand that holds what he has from here is not the one that works a handle: the other)
  if (t === k.shelf) {
    if (mover.size < .8) { say(W('say.too_high')); sfx('bump'); return; }   // (half his size, the shelf is over his reach)
    if (!nearShelf()) { k.want = { t, time: .9, stick: pushed() }; return; }   // (close under it first)
    const A = kitchenReach(!!k.hand, 4, () => E.pointOn(k.shelf, [-3, 1, 25.4]), k.hand ? hs0 : -1); if (A) k.job = { phase: 'reach', A, F: null, m: mover }; return;
  }
  const open = k.chest.find(F => F.at > .5 && !(k.hand && k.chest[k.hand.from] === F));
  if (t === k.chest[0] && open) { if (mover.operate(open, { side: free })) k.job = { phase: 'shut', F: open, m: mover }; return; }   // (one left open, a jump between: shut first)
  const from = t === k.leaf ? 3 : k.hand ? k.hand.from : k.next, F = from === 3 ? k.leaf : k.chest[from], at = from === 3 ? () => E.pointOn(k.body, [-3, 2, 10.8]) : () => F.inside();
  if (!F.within(mover)) { k.want = { t, time: .9, stick: pushed() }; return; }   // (a step or two nearer first)
  if (F.at > .9) { k.job = { phase: 'open', F, from, put: !!k.hand, side: k.hand ? hs0 : -E.nearHand(mover, [F.x, F.y, 10]), at, m: mover }; return; }   // (out already: straight in)
  if (!mover.operate(F, { side: free })) return; const D = mover.doing;   // (operate's own action: its side is the hand on it)
  k.job = { phase: 'open', F, from, put: !!k.hand, side: k.hand ? hs0 : -((D && D.side) || E.nearHand(mover, [F.x, F.y, 10])), at, m: mover };
}
/** close enough under the high shelf for his arm to go up to its jar */
const nearShelf = () => { const p = E.pointOn(cs.k.shelf, [-3, 1, 0]); return Math.hypot(p[0] - mover.x, p[1] - mover.y) < 10.5; };
/** the reach in or up: the thing comes into his hand on its beat, or out of it (put); from: KITCHEN_THINGS' index */
function kitchenReach(put, from, at, side) {
  const k = cs.k; return mover.reach(at, { side, on: { take: A => { if (put) { k.hand = null; if (from < 3) k.next = (from + 1) % 3; sfx('select'); } else { k.hand = { what: KITCHEN_THINGS[from], from, side: A.side }; sfx('pickup'); } } } });
}
/** a step of the kitchen's job: each part of it begun when the one before is done (a drawer out, the hand in and out, the drawer shut) */
function kitchenStep(dt, I) {
  const k = cs.k;
  if (!person(yrig) || (k.job && k.job.m !== mover)) { k.job = null; k.want = null; if (!person(yrig)) k.hand = null; }   // (another body: a job begun by the one put away is over; no person's hands hold what he had)
  for (const F of [...k.chest, k.leaf, k.leaf2]) { if (F.user && F.user !== mover) F.user = null; F.update(dt, [mover]); if (F.worked) sfx('bump'); }
  if (k.want) { const q = k.want.t, d = Math.hypot(q.x - mover.x, q.y - mover.y) || 1; k.want.time -= dt;
    const st = Math.hypot(...I.move()) > .5; if (!st) k.want.stick = false;   // (a stick held since the press waits; pushed anew, it takes him elsewhere)
    if (!mover.onGround || mover.action || k.job || k.want.time <= 0 || (st && !k.want.stick)) k.want = null;
    else if (q === k.shelf ? nearShelf() : q.within(mover)) { k.want = null; kitchenUse(q); } else if (!stepTo(q === k.shelf ? E.pointOn(k.shelf, [-3, 9, 0]) : [q.x, q.y])) k.want = null; }   // (under the shelf: before it, its jar over him)
  const j = k.job; if (!j || (j.A && !j.A.done) || (!j.A && j.F && mover.operating === j.F)) return;   // (the hand at it: a reach is an action, operate's is the thing it works)
  if (j.phase === 'open') { if (j.F.at < .9) { k.job = null; return; } j.phase = 'reach'; j.A = kitchenReach(j.put, j.from, j.at, j.side); if (!j.A) k.job = null; return; }   // (out: his other hand in)
  if (j.phase === 'reach' && j.F) { j.phase = 'shut'; j.A = null; if (!mover.operate(j.F, { side: k.hand ? -(k.hand.side || -1) : undefined })) k.job = null; return; }   // (and the drawer, or the leaf, shut: by the hand that holds nothing)
  k.job = null;
}
/** what he has from the kitchen, in his hand: a few pixels at it (the engine draws no spoon) */
function kitchenHand(r) {
  const k = cs.k, H = k.hand; if (!H || !yrig.J || !yrig.J.handL) return;
  const A = mover.does('reach'), side = A ? A.side : k.hand.side || 1; if (A) k.hand.side = A.side;
  const h = yrig.hand(side < 0 ? 'L' : 'R'), S = shapeAt(r, mover.x, mover.y, mover.z);
  if (H.what === 'cup' || H.what === 'jar') { const z = mover.z + (h[2] - (H.what === 'cup' ? 2.5 : 3.5) - mover.z) * MOV_tall(r.view); r.shape(H.what === 'cup' ? 'pgCup' : 'jar', h[0], h[1], z, H.what === 'jar' ? { scale: .45 } : undefined); return; }   // (the cup and the jar as they stood, in his hand)
  r.queue(h[0], h[1], h[2], g => { const [x, y] = S(h), X = Math.round(x), Y = Math.round(y), P = (dx, dy, w, hh, c) => E.px.rect(g, X + dx, Y + dy, w, hh, c);
    if (H.what === 'spoon') { P(0, -3, 1, 4, '#b8bcc8'); P(-1, -4, 2, 1, '#d8dce8'); } else if (H.what === 'cloth') { P(-1, -1, 3, 3, '#e8e0d0'); P(0, 0, 1, 1, '#c84838'); }
    else { P(0, -3, 1, 4, '#f0e6c8'); E.px.dot(g, X, Y - 4, '#ffb030'); } }, { bias: .002 });
}
Object.assign(GROUNDS.cottage, {
  rows(fill) {
    fill(2, 61, 33, 71, 'C'); fill(3, 62, 13, 70, 'F'); fill(15, 62, 20, 70, 'F'); fill(22, 62, 32, 70, 'F');   // its walls, and in them the kitchen, the hall and the bedroom
    fill(17, 61, 17, 61, 'F'); fill(17, 71, 17, 71, 'F'); fill(14, 66, 14, 66, 'F'); fill(21, 66, 21, 66, 'F');   // its doorways: from the lane, to the garden, into the kitchen, into the bedroom
    fill(16, 59, 18, 60, '=');                                            // the path in from the back lane
  },
  enter() {
    const [tx, ty] = CM.table; map.solid('table', tx, ty, 0);
    const F = map.stairs(...CM.stairs, 0, { facing: -Math.PI / 2, n: 6 }), lh = F.top, [lx, ly] = CM.landing, [trx, try_] = CM.trap;   // (the landing: 48 by 32, its west part round the trapdoor's gap, 16 square)
    for (const [x0, x1, y0, y1] of [[lx - 24, trx - 8, ly - 16, ly + 16], [trx + 8, lx + 24, ly - 16, ly + 16], [trx - 8, trx + 8, ly - 16, try_ - 8], [trx - 8, trx + 8, try_ + 8, ly + 16]]) map.solid('pgLoft', (x0 + x1) / 2, (y0 + y1) / 2, 0, { params: { w: x1 - x0, d: y1 - y0, h: lh } });
    // the two chairs, one at each end, each facing the table (a solid faces the way its shape's own y goes, and so does who sits on it: section 19z)
    cs = { seats: [[tx - 19, 0], [tx + 19, Math.PI]].map(([x, a]) => { const sol = map.solid('chair', x, ty, 0, { facing: a }); return Object.assign(E.seat({ on: sol, at: [0, 0, 8.5], legs: 8.5, out: [12, 0], tuck: true }), { home: [x, ty] }); }), t: 0, n: 0 };   // (B1: chairs at a table, pulled out by their backs, and in under him)
    for (const S of cs.seats) useHow.set(S, { kind: 'seat', range: 22, id: () => (sitsOn(S) ? 'get_up' : 'sit_table'), word: () => (sitsOn(S) ? 'get_up' : null) });
    cs.pump = map.fixture('pump', ...CM.pump, 0, { facing: Math.PI }); useHow.set(cs.pump, { kind: 'fixture', range: 21, id: 'pump' });   // (C4: a hand pump in the garden, its handle toward the west and its spout toward the south, where the cameras see it run)
    cs.broom = { x: CM.broom[0], y: CM.broom[1], z: 0 }; cs.broomOut = false; useHow.set(cs.broom, { kind: 'pickup', range: 20, id: () => (cs.broomOut ? 'put_broom' : 'take_broom') });   // (C3: the broom against the hall's west wall)
    cs.trap = map.fixture('hatch', trx, try_, lh - .6, { facing: 0, hole: true, reach: 30 });   // (reach: over the hole to its lid, standing up, from the landing to its east)   // (B8: a trapdoor in the landing, hinged on its west edge: lifted from the landing to its east, it opens the way down)
    cs.trapLad = { x: trx + 7, y: try_, z: 0, h: lh, face: Math.PI, own: true, over: false }; if (!LADDERS.some(l => l.own)) LADDERS.push(cs.trapLad); else Object.assign(LADDERS.find(l => l.own), cs.trapLad), cs.trapLad = LADDERS.find(l => l.own);   // (its ladder in the gap, against its east side: down feet first, up head first)
    useHow.set(cs.trap, { kind: 'fixture', get range() { return cs.trap.to > .5 ? 32 : 21; }, get arc() { return cs.trap.to > .5 && mover && !mover.onLadder ? Math.PI : undefined; }, id: () => (cs.trap.to > .5 ? 'lid_shut' : 'lid_open') });   // (open, its lid is over the hole's far side: offered from as far as he reaches it)   // the flight up to the landing, as high as its last step
    const free = cs.chair = E.seat({ on: map.solid('chair', ...CM.chair, 0, { facing: Math.PI / 2 }), at: [0, 0, 8.5], legs: 8.5, front: true });   // the chair standing free in the bedroom, facing south: sat on from its front
    useHow.set(free, { kind: 'seat', range: 22, id: () => (sitsOn(free) ? 'get_up' : 'sit_chair'), word: () => (sitsOn(free) ? 'get_up' : null) });
    cs.bed = E.seat({ on: map.solid('bed', ...CM.bed, 0, { facing: Math.PI / 2 }), at: [0, 1, 7.5], legs: 7, lie: true });   // (B7: the bed against the bedroom's back wall, its head to it: lain on from its side)
    useHow.set(cs.bed, { kind: 'seat', range: 30, id: () => (sitsOn(cs.bed) ? 'get_up' : 'lie_down'), word: () => (sitsOn(cs.bed) ? 'get_up' : null) });
    const door = cs.door = map.fixture('door', ...CM.door); cs.open = null;   // the front door: pushed open from the hall, pulled from the garden
    cs.inner = map.fixture('door', ...CM.inner, 0, { facing: Math.PI });   // (E3: the door between the hall and the bedroom, hinged at the doorway's north post, shut as the front door is)
    useHow.set(cs.inner, { kind: 'fixture', range: 26, id: () => (mover.does('listen') ? 'stop_listen' : cs.inner.to < .05 ? (mover.crouch ? 'listen' : 'door_crack') : (doorPulls(cs.inner) ? 'pull_' : 'push_') + (cs.inner.to > .5 ? 'shut' : 'open')) });
    useHow.set(door, { kind: 'fixture', range: 21, id: () => (knockFirst() ? 'knock' : (doorPulls(door) ? 'pull_' : 'push_') + (door.to > .5 ? 'shut' : 'open')) });   // (D2: from the garden, shut, a knock first)
    const k = cs.k = { job: null, next: 0, hand: null };   // the kitchen's back wall (B2, B3): the chest's three drawers, the cupboard, the high shelf; job: what his hands are about; hand: what he has from them
    k.chest = [map.fixture('drawers', ...CM.chest, 0, { facing: Math.PI / 2 })]; for (const n of [1, 2]) k.chest.push(new E.Fixture(k.chest[0].solid, { map, drawer: n }));
    k.body = map.solid('cupboardBody', ...CM.cupboard, 0, { facing: Math.PI / 2 }); k.leaf = map.fixture('cupboard', CM.cupboard[0] - 8, CM.cupboard[1] + 4, 0, { facing: Math.PI / 2 }); k.leaf2 = map.fixture('cupboard', CM.cupboard[0] + 8, CM.cupboard[1] + 4, 0, { facing: Math.PI / 2, flip: true });
    k.shelf = map.solid('pgShelfHi', ...CM.shelf, 0);
    cs.sideboard = map.solid('pgSideboard', ...CM.sideboard, 0, { facing: -Math.PI / 2 }); cs.post = map.solid('pgWallPost', ...CM.post, 0);   // (C2: leant on)
    useHow.set(cs.sideboard, { kind: 'pickup', range: 20, id: () => (mover.leaning === cs.sideboard ? 'stop_lean' : 'lean_top') });
    useHow.set(cs.post, { kind: 'pickup', range: 16, id: () => (mover.leaning === cs.post ? 'stop_lean' : 'lean_wall') });
    cs.candle = map.fixture('candle', tx, ty + 4, 12, { facing: Math.PI / 2 }); cs.hearth = map.fixture('hearth', ...CM.hearth, 0, { facing: Math.PI / 2 });   // (B6: on the table, toward its south edge; against the back wall, facing into the room, its fire seen from before it)
    { const W = cs.ward = { body: map.solid('wardrobeBody', ...CM.wardrobe, 0, { facing: Math.PI / 2 }) }, hp = s => E.pointOn(W.body, [s * 9, 6, 0]);   // (E2: against the back wall, its front to the room)
      W.leaf = map.fixture('wardrobe', ...hp(-1).slice(0, 2), 0, { facing: Math.PI / 2 }); W.leaf2 = map.fixture('wardrobe', ...hp(1).slice(0, 2), 0, { facing: Math.PI / 2, flip: true });
      W.seat = E.seat({ on: W.body, at: [0, 0, 7], legs: 7, out: [0, 15], inside: true, front: true, keep: true, reach: 40 }); W.job = null;   // (walked up to its front, and backed into it; a jump gets him out of no shut wardrobe: the use key does)
      useHow.set(W.leaf, { kind: 'fixture', range: 22, id: () => (mover.seated === W.seat ? 'come_out' : 'hide') }); }
    cs.heavy = Object.assign(new E.Body({ x: CM.heavy[0], y: CM.heavy[1], r: 7, gravity: 700, friction: 12 }), { h: 12, home: CM.heavy.slice() });   // (E1: dragged, never lifted)
    useHow.set(cs.heavy, { kind: 'pickup', range: 20, id: () => (mover.dragging === cs.heavy ? 'let_go' : 'drag') });
    cs.counter = map.solid('pgCounter', ...CM.counter, 0, { facing: -Math.PI / 2 }); cs.dough = 0;   // (C1: its front to the room; dough: 0 a lump, 1 kneaded)
    useHow.set(cs.counter, { kind: 'pickup', range: 20, id: () => (mover.working === cs.counter ? 'stop_work' : 'work.knead') });
    useHow.set(cs.candle, { kind: 'fixture', range: 21, id: () => (cs.candle.on ? 'out_candle' : 'light_candle') });
    useHow.set(cs.hearth, { kind: 'fixture', range: 21, id: () => (cs.hearth.on ? 'out_fire' : 'light_fire') });
    cs.curtains = map.fixture('curtains', ...CM.curtains, 0, { facing: Math.PI / 2 }); cs.blind = map.fixture('blind', ...CM.blind, 0, { facing: Math.PI / 2 });   // (B4: on the bedroom's back wall)
    cs.casL = map.fixture('casement', CM.window[0] - 8, CM.window[1] + .6, 0, { facing: Math.PI / 2 }); cs.casR = map.fixture('casement', CM.window[0] + 8, CM.window[1] + .6, 0, { facing: Math.PI / 2, flip: true }); cs.sash = map.fixture('sash', ...CM.sash, 0, { facing: Math.PI / 2 });   // (B5: between them, a casement's two leaves and a sash)
    useHow.set(cs.curtains, { kind: 'fixture', range: 21, id: () => (cs.curtains.to > .5 ? 'curtains_shut' : 'curtains_open') });
    useHow.set(cs.blind, { kind: 'fixture', range: 21, id: () => (cs.blind.to > .5 ? 'blind_up' : 'blind_down') });
    for (const F of [cs.casL, cs.casR]) useHow.set(F, { kind: 'fixture', range: 21, id: () => (F.to > .5 ? 'casement_shut' : 'casement_open') });
    useHow.set(cs.sash, { kind: 'fixture', range: 21, id: () => (cs.sash.to > .5 ? 'sash_down' : 'sash_up') });
    useHow.set(k.chest[0], { kind: 'fixture', range: 21, id: () => (k.hand && k.hand.from < 3 ? 'put_back' : 'take_drawer') });
    useHow.set(k.leaf, { kind: 'fixture', range: 21, id: () => (k.hand && k.hand.from === 3 ? 'put_back' : 'take_cup') });
    useHow.set(k.shelf, { kind: 'pickup', range: 20, id: () => (k.hand && k.hand.from === 4 ? 'put_back' : 'take_jar') });
    cs.gear = [{ id: 'jug', at: CM.jug, r: 3, h: 8, carry: 'hand', shape: 'pgJug' }, { id: 'sack', at: CM.sack, r: 5.5, h: 11, carry: 'arms', shape: 'sack' }].map(g => Object.assign(new E.Body({ x: g.at[0], y: g.at[1], r: g.r, gravity: 700, friction: 6 }), { h: g.h, carry: g.carry, id: g.id, shape: g.shape, home: g.at }));
    for (const g of cs.gear) useHow.set(g, Object.assign({}, LOOSE, { range: 15 }));
  },
  reset(id) { cottageBack(id); cs.want = null; },
  step(dt, I) {
    for (const S of [...cs.seats, cs.chair, cs.bed]) if (S.rider && S.rider !== mover) S.rider = null;   // (a body the yard has put away sits on nothing)
    if (onChair() && !person(yrig) && (!mover.seating || mover.seating === 'walk' || mover.seating === 'pull') && !mover.stand()) mover.respawn();
    if (mover.dragging && !person(yrig)) mover.drag(null);   // (and no person's body drags the sack)   // (another hero, and no person's body: he gets up, or goes no further on his way to it)
    if (cs.open !== null) { if (Math.hypot(mover.x - cs.door.solid.px, mover.y - cs.door.solid.py) > 40) cs.door.set(cs.open); if (cs.innerOpen !== undefined && Math.hypot(mover.x - cs.inner.solid.px, mover.y - cs.inner.solid.py) > 40) cs.inner.set(cs.innerOpen); cs.open = null; cs.innerOpen = undefined; }   // (back from the game version, where it stood open: as it was left, but with him by it)
    if (cs.door.user && cs.door.user !== mover) cs.door.user = null;
    if (cs.knocked && (cs.door.at > .5 || Math.hypot(mover.x - cs.door.solid.px, mover.y - cs.door.solid.py) > 48)) cs.knocked = false;   // (knocked: until it is opened, or he walks off)
    for (const g of cs.gear) if (g.heldBy && g.heldBy !== mover) { g.heldBy = null; g.thrown = null; }
    if (cs.want) {                                                        // the step or two to the door or a thing he was told to take, from a little too far off; the stick, pushed anew, takes him elsewhere
      const w = cs.want, q = w.t, dx = q.x - mover.x, dy = q.y - mover.y, d = Math.hypot(dx, dy) || 1, pushed = Math.hypot(...I.move()) > .5; w.time -= dt; if (!pushed) w.stick = false;   // (a stick held since the press waits)
      if (!mover.onGround || mover.action || d > wantFar() || w.time <= 0 || (pushed && !w.stick)) cs.want = null;
      else if (q.kind === 'fixture' ? q.within(mover) && (q !== cs.ward.leaf || beforeWard()) : false) { cs.want = null; if ((q === cs.door && knockFirst()) || q === cs.ward.leaf || q === cs.inner) GROUNDS.cottage.use(q); else mover.operate(q); }   // (the knock, and the wardrobe's own job, by the use key's own way)   // (at the front door from the garden: the knock)   // (the door, a window's, the candle, the hearth)
      else if (w.drag ? mover.drag(q) : q.kind !== 'fixture' && mover.take(q)) { cs.want = null; sfx('pickup'); }   // (the heavy sack: hold of it, to drag)
      else if (!stepTo(w.to || [q.x, q.y])) cs.want = null; }   // (to: a spot of its own to stand at, the curtains' middle)
    kitchenStep(dt, I);                                                   // (the chest, the cupboard and the shelf: before his body, as the door)
    if (mover.operating === cs.pump && I.down('interact')) mover.operate(cs.pump);   // (C4: the button held: he pumps on, stroke after stroke)
    if (cs.broomOut && (!person(yrig) || blade.busy || find)) { const A = mover.does('sweep'); if (A) A.cancel(); }   // (no person's body sweeps; a blow or a find puts the broom down)
    if (cs.broomOut && !mover.does('sweep')) cs.broomOut = false;   // (C3: let go of the sweep, a jump or a crouch, the broom is back against the wall)
    Object.assign(cs.broom, cs.broomOut ? { x: mover.x, y: mover.y } : { x: CM.broom[0], y: CM.broom[1] });   // (in his hands it goes with him: the use key puts it back from anywhere)
    if (cs.trap.user && cs.trap.user !== mover) cs.trap.user = null; cs.trap.update(dt, [mover]); cs.trapLad.over = cs.trap.on; if (cs.trap.worked) sfx('bump'); if (cs.trap.changed) sfx('thud');   // (B8: the trapdoor, and its ladder leading up through it only while it is open)
    if (cs.pump.user && cs.pump.user !== mover) cs.pump.to = cs.pump.at;   // (its hand gone with a body put away: the handle stops where it was left)
    for (const F of [cs.curtains, cs.blind, cs.casL, cs.casR, cs.sash, cs.pump, cs.candle, cs.hearth]) { if (F.user && F.user !== mover) F.user = null; F.update(dt, [mover]); if (F.worked) sfx(F === cs.hearth && F.to > .5 ? 'whoosh' : 'select'); }   // (the bedroom's windows, the candle, the hearth)
    if (mover.working === cs.counter && Math.floor(mover.worked / .45) !== cs.push) { cs.push = Math.floor(mover.worked / .45); if (mover.worked > 0) sfx('step'); } if (mover.working === cs.counter) cs.atCtr = true; else if (!mover.workDone) cs.atCtr = false;   // (the counter's own work: a knee's in the house is not the dough's)
    if (mover.workDone && cs.atCtr && cs.dough < 1) { cs.atCtr = false; cs.dough = 1; say(W('say.kneaded')); sfx('pickup'); }   // (C1: each push of the dough heard, twice a turn of his hands; kneaded)
    cs.door.update(dt, [mover]);                                          // (before his body: a hand or a shoulder is on it)
    if (cs.inner.user && cs.inner.user !== mover) cs.inner.user = null; cs.inner.update(dt, [mover]); if (cs.inner.worked) sfx(cs.inner.to > .05 && cs.inner.to < .5 ? 'select' : 'bump');   // (E3: a crack is a quiet click)
    if (cs.door.worked) sfx('bump'); if (cs.door.barged) { say(W('say.burst')); sfx('crack'); game.shake(2); }
    for (const g of cs.gear) { if (g.heldBy) continue; g.update(dt, map); if (g.crashed) sfx(g.carry === 'arms' ? 'thud' : 'bump'); }
    wardStep(dt);
    if (cs.heavy.draggedBy && cs.heavy.draggedBy !== mover) cs.heavy.draggedBy = null; if (!cs.heavy.draggedBy) cs.heavy.update(dt, map);   // (E1: on its own it lies where it was left)
    if (mover.dragging === cs.heavy && Math.hypot(mover.vx, mover.vy) > 5) { cs.scrape = (cs.scrape || 0) - dt; if (cs.scrape <= 0) { cs.scrape = .35; sfx('step'); } }   // (dragged: it scrapes along)
  },
  after(dt) {
    { const Wd = cs.ward; if (mover.seated === Wd.seat && !mover.seating) mover.hidden = Wd.leaf.at < .05 && Wd.leaf.to < .5; }   // (E2: and after his body's step too, where the seat's swing ends and says hidden: hidden only while the door is shut)
    if (mover.doing && mover.doing.name === 'opShoulder' && mover.doing.beat === 'push' && !cs.shoved) { cs.shoved = true; say(W('say.shouldered')); } else if (!mover.doing || mover.doing.name !== 'opShoulder') cs.shoved = false;   // (both arms full, his shoulder opens the door)
    const S = atTable(); if (!S || mover.seating || mover.holding) { cs.t = .7; return; }   // (the first bite a breath after he has sat down; with the jug in his hand he only sits)
    mover.idle = 0; mover.fidget = null;                                  // (he is at his meal: no stretching or looking about)
    if (mover.doing) return; cs.t -= dt; if (cs.t > 0) return;
    if (mover.play(cs.n % 3 === 2 ? 'drink' : 'eat', { side: -1 })) { cs.n++; cs.t = .45; }   // (a bite, a bite and a drink, over and over)
  },
  held() { if (cs.heavy && mover.dragging === cs.heavy) return cs.heavy; if (cs.broomOut) return cs.broom; const S = onChair(); return S && mover.seating !== 'out' ? S : null; },   // (E1: dragging the sack, the button is its, whatever lies nearer; C3: sweeping, the broom's, wherever he is)
  usable(out, free, full) {   // (full: his hands hold a thing: the door if a free hand or his shoulder works it, and with a light thing the chairs)
    if (cs.door.user === mover || mover.operating === cs.door) { out.push(cs.door); return; }   // (the door he is at stays the button's while his hand or his shoulder is on it)
    if (mover.dragging === cs.heavy) { out.push(cs.heavy); return; }
    if (cs.broomOut) { out.push(cs.broom); return; }   // (C3: sweeping, wherever he takes it, the button puts the broom back)   // (E1: dragging it, wherever he takes it, the button lets go and is nothing else's)
    if (!inCells(COTTAGE, mover) || mover.squeezing) return;   // (squeezed in behind the furniture, he has no hand to give)
    const d = cs.door, light = full && mover.holding.carry === 'hand'; if ((standIn(d) || d.within(mover)) && fullOk(d) && (free || full || bladeFree())) out.push(d);
    const k = cs.k, J = k.job; if (J || k.want) { out.push(J ? (J.F === k.leaf ? k.leaf : J.F ? k.chest[0] : k.shelf) : k.want.t); return; }   // (his hands at the kitchen's things: they stay the button's)
    if (k.hand) { out.push(k.hand.from < 3 ? k.chest[0] : k.hand.from === 3 ? k.leaf : k.shelf); return; }   // (what he has from them: only where it goes back)
    const atCandle = Math.abs(mover.x - cs.candle.x) < 9 && mover.y > cs.candle.y && mover.y - cs.candle.y < 24;   // (at the table's side before the candle: a step from it)
    if (atCandle && free && mover.operating !== cs.candle && !cs.candle.within(mover) && !standIn(cs.candle)) out.push(cs.candle);   // (offered from a step off: he takes it, cs.want)
    { const F = cs.inner, d = Math.hypot(mover.x - F.x, mover.y - F.y), mid = E.pointOn(F.solid, [8, 0, 0]), dm = Math.hypot(mover.x - mid[0], mover.y - mid[1]); if (mover.operating === F || mover.does('listen') || (F.to < .05 && mover.crouch && dm < 11 && !mover.holding) || ((standIn(F) || F.within(mover) || (F.to > .05 && F.to < .5 && d < 26)) && fullOk(F) && (free || full))) out.push(F); }   // (an ear to it only at it; ajar, from a step off; open, from where he reaches it)   // (E3: the inner door: a crack, the rest of its way, shut; crouched at it shut, an ear to it)
    { const F = cs.trap; if (mover.operating === F || (!mover.onLadder && mover.z > cs.trapLad.h - 2 && mover.x > F.solid.px + 8 && F.within(mover) && fullOk(F) && free)) out.push(F); }   // (from the landing's east piece, where the ladder leaves him: never by a step toward it over the hole)   // (B8: worked from the landing, with both hands)
    for (const F of [cs.curtains, cs.blind, cs.casL, cs.casR, cs.sash, cs.pump, cs.candle, cs.hearth]) if (mover.operating === F || (((standIn(F) && (F !== cs.pump || mover.x < CM.pump[0] + 2)) || F.within(mover) || (F === cs.curtains && Math.hypot(mover.x - curtainsAt()[0], mover.y - curtainsAt()[1]) < 16)) && fullOk(F) && (free || full))) out.push(F);   // (the curtains from near their middle too: he steps there)   // (with a light thing in his hand, the blind; the curtains want both)
    if (mover.working === cs.counter || (free && Math.hypot(mover.x - cs.counter.x, mover.y - cs.counter.y) < 22)) out.push(cs.counter);
    if (free && Math.hypot(mover.x - cs.broom.x, mover.y - cs.broom.y) < 22) out.push(cs.broom);   // (C3: the broom, in both hands)   // (C1: the counter, worked with both hands)
    { const W = cs.ward; if (W.job || mover.seated === W.seat || (free && (standIn(W.leaf) || W.leaf.within(mover) || Math.hypot(mover.x - W.leaf.x, mover.y - W.leaf.y) < 20))) out.push(W.leaf); }   // (E2: the wardrobe, to hide in and come out of)
    if (mover.dragging === cs.heavy || (free && Math.hypot(mover.x - cs.heavy.x, mover.y - cs.heavy.y) < 22)) out.push(cs.heavy);   // (E1: the sack, dragged with both hands)
    for (const L of [cs.sideboard, cs.post]) if (mover.leaning === L || (free && (L === cs.post || (L.top <= mover.h * .6 && L.top >= mover.h * .3)) && Math.hypot(mover.x - L.x, mover.y - L.y) < 20)) out.push(L);   // (C2: leant on, his hands free)
    if (free) { if (standIn(k.chest[0])) out.push(k.chest[0]); if (standIn(k.leaf)) out.push(k.leaf); out.push(k.shelf); }
    if (free || light) for (const S of [...cs.seats, cs.chair]) if (!(atCandle && cs.seats.includes(S))) out.push(S);
    if (free || mover.seated === cs.bed) out.push(cs.bed);   // (B7: lain on with his hands free)   // (at the table's side, before the candle, the candle is his: not the chairs at its ends)
    if (!full) for (const g of cs.gear) if (!g.heldBy) out.push(g);
  },
  use(t) {
    if (t === cs.door && knockFirst()) { if (mover.rap(t, { on: { rap1: () => sfx('bump'), rap2: () => sfx('bump'), rap3: () => sfx('bump'), back: () => { cs.knocked = true; say(W('say.nobody_home')); } } })) blade.cancel(); else cs.want = { t, time: .9, stick: pushed() }; return true; }   // (D2: three raps and a step back; then the key opens it)
    if (t === cs.door) { if (mover.operating === t) return true; if (t.within(mover)) mover.operate(t); else cs.want = { t, time: .9, stick: pushed() }; return true; }   // (a step or two nearer first, as the house's)
    if (cs.gear.includes(t)) { if (mover.take(t)) sfx('pickup'); else cs.want = { t, time: .9, stick: pushed() }; return true; }
    if (t === cs.k.chest[0] || t === cs.k.leaf || t === cs.k.shelf) { kitchenUse(t); return true; }
    if (t === cs.ward.leaf) { wardUse(); return true; }   // (E2: in, or out)
    if (t === cs.broom) { if (cs.broomOut) { const A = mover.does('sweep'); if (A) A.cancel(); cs.broomOut = false; sfx('select'); } else if (mover.play('sweep')) { cs.broomOut = true; blade.cancel(); sfx('pickup'); } return true; }   // (C3: taken, he sweeps as he walks; again, back against the wall)
    if (t === cs.heavy) { if (mover.dragging === t) mover.drag(null); else if (mover.drag(t)) { blade.cancel(); sfx('pickup'); } else cs.want = { t, time: .9, stick: pushed(), drag: true }; return true; }   // (E1: hold of it, or let go)
    if (t === cs.sideboard || t === cs.post) { if (mover.leaning === t) mover.leanOn(null); else if (mover.leanOn(t, t === cs.post ? { wall: true } : undefined)) blade.cancel(); return true; }   // (C2: leant on till he moves)
    if (t === cs.inner) { const L = mover.does('listen'); if (L) { L.cancel(); return true; } if (mover.operating === t) return true; if (t.to < .05 && mover.crouch) { const P = E.pointOn(t.solid, [8, 0, 0]); mover.facing = Math.atan2(P[1] - mover.y, P[0] - mover.x); mover.play('listen'); return true; } const o = t.to < .05 ? { crack: true } : t.to > .5 ? { to: 0 } : {}; if (t.within(mover)) mover.operate(t, o); else cs.want = { t, time: .8, stick: pushed() }; return true; }   // (E3)
    if (t === cs.trap) { if (mover.operating !== t && t.within(mover)) mover.operate(t); return true; }   // (B8: worked where he stands, or not at all)
    if (t === cs.curtains || t === cs.blind || t === cs.casL || t === cs.casR || t === cs.sash || t === cs.pump || t === cs.candle || t === cs.hearth) { if (mover.operating === t) return true; if (t.within(mover)) mover.operate(t); else cs.want = { t, time: .8, stick: pushed(), to: t === cs.curtains ? curtainsAt() : null }; return true; }   // (a step or two nearer first, as the door: before the curtains' middle)
    if (t === cs.counter) { if (mover.working === t) mover.workAt(null); else if (mover.workAt(t, { time: 2.4 })) { cs.dough = 0; blade.cancel(); } return true; }   // (C1: up to it, square, and the dough kneaded)
    if (!cs.seats.includes(t) && t !== cs.chair && t !== cs.bed) return false;
    if (mover.seated === t) { if (sitsOn(t)) mover.stand(); }   // (on his way to it, a press lets him go on)
    else if (mover.sit(t, { reach: 64 * Math.max(1, mover.size || 1) })) { gest = null; blade.cancel(); sfx('pickup'); }   // (reach: from as far as its prompt shows, at a sprint: he walks to it)
    else sfx('bump');   // (busy with something else)
    return true;
  },
  state: () => (onChair() || cs.k.hand || cs.k.job || mover.leaning || mover.working || mover.dragging || cs.broomOut ? { sheathe: true } : null),   // (seated, a thing from the kitchen in his hand or his hands at it, at the counter, leaning: the sword at his hip)
  bias(r) { const S = PS.version === 'new' && onChair(); if (!S || onWay()) return 0; const own = r.view.order(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)); return Math.max(0, r.view.order(S.on.px, S.on.py, 0) + .006 - own); },   // (he sits in the chair: drawn over it, as a rider over his ride)
  words() { flag(!!mover.hidden, 'hidden', W('now.hidden')); flag(!!atTable() && !mover.seating, 'meal', W('now.meal')); flag(cs.chair === mover.seated && !mover.seating, 'chair', W('now.sitting')); flag(cs.bed === mover.seated && !mover.seating, 'bed', W('now.lying')); },
  still() { if (cs.open === null) { cs.open = cs.door.to; cs.door.set(1); cs.innerOpen = cs.inner.to; cs.inner.set(1); } },   // (and the inner door: E3)   // (as in the game, where his hands open no door, it stands open)
  goods: () => cs.gear,
  draw(r) {
    { const L = cs.trapLad; r.shape('pgHatchLadder', L.x, L.y, 0, { facing: L.face, params: { h: L.h } }); if (!map.solids.includes(cs.trap.solid)) { cs.trap.draw(r); r.shape('pgTrapHole', cs.trap.solid.px, cs.trap.solid.py, cs.trap.solid.z, { shadow: false }); } }   // (B8: the trapdoor's ladder, and the trapdoor open: its solid is out of the map, so the yard's own loop draws it not)
    const tall = MOV_tall(r.view); { const h = cs.heavy; if (r.visible(h.x, h.y, 0, 30, 30, 30)) r.shape('sack', h.x, h.y, h.z * tall, { scale: 1.35 }); } for (const g of cs.gear) if (r.visible(g.x, g.y, 0, 30, 30, 30)) { const z0 = g.heldBy ? g.heldBy.z : g.z; r.shape(g.shape, g.x, g.y, z0 + (g.z - z0) * tall); }   // (E1: the heavy sack, where it lies or is dragged; then the jug and the sack, wherever they are: in his hands, carried off, thrown; on the figures' scale in a steep view)
    if (cs.broomOut) broomHand(r);   // (C3: the broom in his hands, wherever he takes it)
    pumpWater(r);   // (C4: the garden's pump is out of the house: its water is drawn before the house's own gate)
    const [tx, ty] = CM.table; if (!r.visible(C(17), C(66), 0, 30 * T, 14 * T, 40)) return;
    const S = atTable(), mine = S ? cs.seats.indexOf(S) : -1, cup = mine >= 0 && mover.does('drink');
    const z12 = 12 * MOV_tall(r.view); for (const i of [0, 1]) { const d = i ? 1 : -1; r.shape('pgBowl', tx + d * 6, ty, z12); r.shape('pgLoaf', tx + d * 7, ty - 4, z12); if (!(cup && i === mine)) r.shape('pgCup', tx + d * 7.5, ty + 4.5, z12); }   // (the meal at each place, on the table's top at the view's scale; his cup is in his hand while he drinks)
    mealHand(r); kitchenHand(r); if (!cs.broomOut) broomHand(r);
    const k = cs.k, tl = MOV_tall(r.view); if (!(k.hand && k.hand.from === 4)) { const p = E.pointOn(k.shelf, [-3, 0, 25.2]); r.shape('jar', p[0], p[1], p[2] * tl, { scale: .6 }); }   // (the jar on the high shelf, and the cup on the cupboard's: at their height on the view's scale, as the solids under them)
    if (!(k.hand && k.hand.from === 3)) { const p = E.pointOn(k.body, [-3, 1, 10.8]); r.shape('pgCup', p[0], p[1], p[2] * tl); }
    { const c = cs.counter, w = mover.working === c, f = w ? .5 + .5 * Math.sin(game.time * 11) : cs.dough ? .15 : 0, p = E.pointOn(c, [0, 3, 14]); r.shape('pgDough', p[0], p[1], p[2] * MOV_tall(r.view), { params: { f: Math.round(f * 4) / 4 } }); }   // (the dough on the counter: pressed under his hands as he works)
  },
  info() { return { ward: cs.ward, heavy: cs.heavy, sideboard: cs.sideboard, post: cs.post, counter: cs.counter, dough: cs.dough, candle: cs.candle, hearth: cs.hearth, curtains: cs.curtains, blind: cs.blind, casL: cs.casL, casR: cs.casR, sash: cs.sash, bed: cs.bed, trap: cs.trap, trapLad: cs.trapLad, broom: cs.broom, broomOut: cs.broomOut, pump: cs.pump, inner: cs.inner, k: cs.k, seats: cs.seats, chair: cs.chair, table: CM.table, stairs: CM.stairs, at: atTable() ? cs.seats.indexOf(atTable()) : -1, n: cs.n, door: cs.door, gear: Object.fromEntries(cs.gear.map(g => [g.id, g])) }; }
});

/* ---- the farm (docs/HANDOFF-HANDS.md, G2): tools, beasts and what grows ----
 * East of the cottage, off the back lane (FARM: 20 cells by 20). Its gate and a path lead south into a yard of trodden earth. What stands there, and stays:
 *   the shed      along the north, its long front to the south (SHED: the middle of its front). On it hangs the rack for tools: RACKS.tools, nine pegs a foot apart, the rake on the first
 *   the plot      tilled earth, eight cells by six (PLOT), a furrow a cell running east and west. Its two west columns are planted, the other six are bare: thirty-six beds that are sown and watered (THE GARDEN, below), and
 *                 for whoever else works them
 *   the shelf     north of the trough: RACKS.garden, two pegs, a can and a bag of seed
 *   the paddock   grass in a fence, nine cells by ten (PADDOCK), its way in two cells wide in the west side. Nothing is in it
 *   the trough    of water, before the paddock's north fence (TROUGH): a drip falls in it, and whatever touches the water sends rings over it (ripple(x, y))
 *   the tree      in the north-east (APPLE): only its trunk is solid; its crown begins 24 up, its apples are in it
 * OPEN for stations: the trodden yard between shed and plot (cells 46 to 56 by 63 to 66), the grass south of the plot (46 to 54 by 75 to 78), the paddock, and the ground round the tree but for the shelf's (57 to 60 by 61 to 63)
 * ---- */
const SHED = { x: 783, y: 1008, w: 128, d: 34 }, PLOT = { c0: 46, r0: 68, c1: 53, r1: 73 }, PADDOCK = { c0: 56, r0: 68, c1: 64, r1: 77, way: [72, 73] }, TROUGH = { x: 968, y: 1062, hx: 16, hy: 4.6, top: 7.4 }, APPLE = { x: 1010, y: 1000 };
const EARTH = { ridge: ['#8a6040', '#94694a', '#7f5638'], lit: '#b08058', furrow: '#573a26', crumb: '#6b4830' };
/** the plot's floor: a furrow a cell, its earth thrown up into a ridge beside it, crumbled; and where it ends, grass */
function tilledFloor(x, y) {
  const K = PLOT, x0 = K.c0 * T, x1 = (K.c1 + 1) * T, y0 = K.r0 * T, y1 = (K.r1 + 1) * T, n = E.noise2(x * .16 + 3, y * .16), e = Math.min(x - x0, x1 - x, y - y0, y1 - y);
  if (e < 1.5 + 3 * n) return E.tex.grass(x, y);
  const wave = 1.3 * (E.noise2(x * .05, Math.floor(y / T) * 7) - .5) * 2, v = ((y + wave) % T + T) % T, k = E.hash2(Math.floor(x / 2), Math.floor(y / 2));
  return E.hex(v < 4.2 ? (k > .86 ? EARTH.crumb : EARTH.furrow) : v < 5.6 ? EARTH.crumb : v > 7.4 && v < 9.4 && k > .3 ? EARTH.lit : v > 13.6 ? EARTH.crumb : EARTH.ridge[(E.noise2(x * .3, y * .3) * 2.99) | 0]);
}
E.SHAPES.pgShed = { foot: [-64, -34, 64, 0], mats: { w: 'birch', p: 'walnut', r: 'shingle', d: 'oak' }, parts: [['box', 'w', [0, -17, 0], [126, 33, 28]], ['mirror', 'x', ['box', 'p', [62.6, -.8, 0], [3, 3, 29]]], ['box', 'p', [0, -.2, 26.4], [127, 1.6, 2.4]],
  ['box', 'p', [-52, .2, 0], [20, 1, 24.5]], ['box', 'd', [-52, .9, 0], [16.4, 1.2, 22.6]], ['box', 'p', [-52, 1.5, 6], [15, .8, 1.8]], ['box', 'p', [-52, 1.5, 15.4], [15, .8, 1.8]], ['ball', 'iron', [-46, 2, 11.5], .9],
  ['prism', 'r', [0, 0, 0], [[-39, 26.5], [6, 26.5], [6, 28], [-16.5, 45], [-39, 28]], 134, { axis: 'x' }], ['box', 'p', [0, -16.5, 44], [135, 2.4, 1.8]]] };   // a long shed: a plank wall between posts, a door in its west end, a shingled roof that hangs over its front
E.SHAPES.pgToolRack = { foot: [-52, -1.4, 52, 1.4], mats: { w: 'walnut', p: 'iron' }, parts: [['box', 'w', [0, -.4, 19.5], [104, 1.4, 2.4]], ['box', 'w', [0, -.4, 6], [104, 1.4, 2]], ['box', 'w', [0, .8, 0], [104, 3.4, 1.4]], ['row', 10, [12, 0, 0], ['box', 'p', [0, 1.1, 20.2], [.8, 2.2, .8]]]] };   // its rack: two rails and a sill, and a peg either side of each tool
E.SHAPES.pgRake = { mats: { w: 'birch', h: 'walnut', i: 'iron' }, parts: [['cyl', 'w', [0, 0, 0], .75, 28], ['box', 'h', [0, 0, 27.4], [11, 1.4, 1.6]], ['row', 6, [1.9, 0, 0], ['box', 'i', [0, .9, 25.2], [.7, .8, 2.8]]]] };   // a rake, its head up
E.SHAPES.pgTrough = { foot: [-19, -6.6, 19, 6.6], mats: { w: 'oak', d: 'walnut', a: '#2f78b4' }, parts: [['mirror', 'y', ['box', 'w', [0, 5.8, 0], [37, 1.7, 8.6]]], ['mirror', 'x', ['box', 'w', [17.8, 0, 0], [1.8, 11.4, 8.6]]], ['box', 'a', [0, 0, 5], [34, 10, 2.2]], ['mirror', 'x', ['box', 'd', [11, 0, 0], [2, 13.6, 7.2]]],
  ['box', 'd', [21.4, -1, 0], [2.4, 2.4, 19]], ['box', 'w', [17.4, -1, 15.6], [9, 2, 2]]] };   // the trough, and beside it a post with a spout over the water
E.SHAPES.pgAppleTree = { foot: [-3.6, -3.4, 3.6, 3.4], mats: { b: 'bark', r: '#d23a2c glaze' }, parts: [['cyl', 'b', [0, 0, 0], 4, 14, { r2: 3.4 }], ['use', 'tree', [0, 0, 8], { h: 50, seed: 6 }], ...[[9, 7, 36], [-8, 9, 41], [2, 13, 45], [13, -2, 46], [-13, 2, 48], [5, 11, 36], [-3, 14, 38], [12, 7, 52], [-9, 10, 53]].map(p => ['ball', 'r', p, 1.5])] };
E.SHAPES.pgGatePost = { params: { of: '' }, mats: { w: 'oak', s: 'granite', g: 'gold', r: 'wool', t: 'straw', i: 'steel' }, make: ({ of }) => [['box', 's', [0, 0, 0], [6, 6, 4]], ['box', 'w', [0, 0, 4], [3.6, 3.6, 42]], ['box', 'w', [0, 0, 46], [5, 5, 1.6]],
  ...(of === 'farm' ? [['lathe', 't', [0, 0, 47.6], [[1.8, 0], [1.2, 3], [2.8, 8], [.6, 9]]], ['cyl', 'r', [0, 0, 50.4], 1.7, 1]] : of === 'fair' ? [['ball', 'g', [0, 0, 50], 2.6]] : of === 'ring' ? [['cyl', 'i', [0, 2.6, 33.5], 4.4, 1.4, { rot: [-90, 0, 0] }], ['ball', 'g', [0, 4, 33.5], 1.4], ['ball', 'g', [0, 0, 49.4], 1.9]] : [['box', 'i', [0, 0, 47.6], [4.4, 4.4, 1]], ['box', 'flame', [0, 0, 48.6], [3, 3, 4]], ['cyl', 'i', [0, 0, 52.6], 3.2, 2, { r2: .4 }]])] };   // a post of a ground's gate, with something of the ground's own at its top: a sheaf, a gilt ball, a shield, a lamp
E.SHAPES.pgGateBeam = { params: { w: 44 }, mats: { w: 'oak' }, make: ({ w }) => [['box', 'w', [0, 0, 0], [w, 3, 3.4]], ['mirror', 'x', ['box', 'w', [w / 2 - 5, 0, -5], [1.8, 2, 9], { rot: [0, 45, 0] }]], ['mirror', 'x', ['box', 'iron', [10, 1.6, -3], [.8, .8, 4]]]] };
/** the gate over the way into a ground of stations: two posts, a beam, its name on a board under it, and in one line what is to be found there. Its address stands him in it, his face to the ground. of: what is on its posts */
const gate = (ground, id, x, y, wide = 44) => station(ground, id, { spot: [x, y + 22, 0, Math.PI / 2], sign: [x, y + 3, 33, 1.5 * T], howto: 1,
  enter() { for (const d of [-1, 1]) map.solid('pgGatePost', x + d * wide / 2, y, 0, { params: { of: ground } }); }, draw(r) { r.shape('pgGateBeam', x, y, 42 * MOV_tall(r.view), { params: { w: wide }, shadow: false, bias: .01 }); } });
RACKS.tools = { at: [SHED.x + 10, SHED.y + 1.6, 0], shape: 'pgToolRack', pegs: [-48, -36, -24, -12, 0, 12, 24, 36, 48].map(x => [x, 1.8, 1.4]) };
let farm = null;   // the farm as it stands: { rings: on the trough's water, [{ x, y, t }], drip: seconds to the next drop, dips, knocks: how often a hand has been in it, and a body against it }
/** a ring on the trough's water, from a point of it (what falls in it, a hand, a muzzle), and a few drops off it */
function ripple(x, y, n = 3) { const K = TROUGH; x = E.clamp(x, K.x - K.hx, K.x + K.hx); y = E.clamp(y, K.y - K.hy, K.y + K.hy); farm.rings.push({ x, y, t: 0 }); if (n) drops(x, y, K.top, n); }
newGround('farm', FARM, {
  rows(fill) {
    fill(53, 59, 54, 62, '='); fill(46, 63, 56, 66, '='); fill(PLOT.c0, PLOT.r0, PLOT.c1, PLOT.r1, ';');   // the path in, the trodden yard, the plot
  },
  enter() {
    farm = { rings: [], drip: 1, dips: 0, knocks: 0 }; map.solid('pgShed', SHED.x, SHED.y, 0); map.solid('pgAppleTree', APPLE.x, APPLE.y, 0);
    const P = PADDOCK, x0 = P.c0 * T, x1 = (P.c1 + 1) * T, y0 = P.r0 * T, y1 = (P.r1 + 1) * T, w0 = P.way[0] * T, w1 = (P.way[1] + 1) * T, side = (x, a, b) => map.solid('pgFence', x, (a + b) / 2, 0, { params: { n: (b - a) / T }, facing: 0 });
    for (const y of [y0, y1]) map.solid('pgFence', (x0 + x1) / 2, y, 0, { params: { n: (x1 - x0) / T } }); side(x1, y0, y1); side(x0, y0, w0); side(x0, w1, y1);
    map.solid('pgBale', 1022, 1108, 0, { facing: 1.2 }); map.solid('cart', 896, 1062, 0, { facing: 2.7 }); map.solid('barrel', 894, 1000, 0); map.solid('sack', 907, 1007, 0);
  },
  draw(r) {
    for (let q = PLOT.r0; q <= PLOT.r1; q++) for (const c of [0, 1]) if (q & 1 || !c) r.shape(q < PLOT.r0 + 3 ? 'emberdeep:cabbage' : 'emberdeep:crop-pumpkin', C(PLOT.c0 + c) + 3 - 5 * (q & 1), q * T + 10, 0, { scale: Math.round((.62 + .2 * E.hash2(c, q) + cropUp(farm.crops[(q - PLOT.r0) * 2 + c])) * 8) / 8, facing: Math.floor(E.hash2(q, c) * 6) });   // what is planted
  },
  info: () => ({ shed: SHED, plot: PLOT, paddock: PADDOCK, trough: Object.assign({}, TROUGH), apple: APPLE, rings: farm.rings.length, dips: farm.dips, knocks: farm.knocks })
});
gate('farm', 'farm', C(53.5), 955);
// the trough: the use button dips a hand in it, wherever along it he stands, and rings run over the water and lap back off its sides; whoever comes up against it, any hero in both versions, sets it slopping.
// A drip off its spout keeps it from lying still
station('farm', 'trough', { sign: [TROUGH.x, TROUGH.y + 10, 28, 3.5 * T], spot: [TROUGH.x, TROUGH.y - 36, 0, Math.PI / 2], howto: 2,   // (from the north: between it and the paddock's fence there is a step and no more)
  enter() { this.sol = map.solid('pgTrough', TROUGH.x, TROUGH.y, 0); this.by = false; useHow.set(this.sol, { kind: 'pickup', range: 14, id: () => (isHis('can') ? 'fill' : 'dip') }); },
  to(b) { const K = TROUGH; return [E.clamp(b.x, K.x - K.hx + 3, K.x + K.hx - 3), K.y + E.clamp(b.y - K.y, -3, 3)]; }, near(b) { const K = TROUGH; return Math.max(Math.abs(b.y - K.y) - 6.6, Math.abs(b.x - K.x) - 19) < 3 + 4.5 * (b.size || 1); },   // (the water nearest a body; and is it so near the rim that its hand is in it)
  usable(out, free) { if (free && canGoDo(this.to, this.near)) out.push(this.sol); },
  use(t) {
    if (t !== this.sol) return false; const m = mover;
    goDo(this.to, this.near, () => {
      const [x, y] = this.to(m), at = [x, y, TROUGH.top]; turnTo(x, y); if (isHis('can')) { if (!m.play('pgFill', { at: [x, y, TROUGH.top + 4], side: 1 })) sfx('bump'); return; }   // (THE GARDEN: the can is held under)
      if (!m.reach(at, { on: { take: () => { farm.dips++; ripple(at[0], at[1], 6); sfx('whoosh', { vol: .6, pitch: 1.3 }); say(W('say.dip')); } } })) sfx('bump');
    }); return true;
  },
  step(dt) { this.still(dt); },
  still(dt) {
    const K = TROUGH, m = mover, by = m.z < 6 && Math.max(Math.abs(m.y - K.y) - 6.6, Math.abs(m.x - K.x) - 19) < (m.r || 5) + 1; if (by && !this.by) { farm.knocks++; ripple(m.x, m.y, 2); } this.by = by;
    farm.drip -= dt; if (farm.drip <= 0) { farm.drip = 1.7 + Math.random() * .8; ripple(TROUGH.x + 13, TROUGH.y - 1, 0); } for (const q of farm.rings) q.t += dt; farm.rings = farm.rings.filter(q => q.t < 1.6);
  },
  draw(r) {
    const K = TROUGH, S = shapeAt(r, K.x, K.y), z = K.top, d = farm.drip, V = r.view.pitchDeg >= 70 ? E.charView(r.view) : r.view, q = 1.2 / Math.tan(V.pitchDeg * Math.PI / 180) / (Math.hypot(V.fx, V.fy) || 1), ex = V.fx * q, ey = V.fy * q; if (!r.visible(K.x, K.y, 0, 50, 40, 40)) return;   // (ex, ey: how much of the water the near rim hides, 1.2 over it)
    r.queue(K.x, K.y, 0, g => {                                         // (the rings, and each again off the side it has met: over the water as the trough is drawn, and nothing past its rim or behind it)
      for (const q of farm.rings) for (const [cx, cy] of [[q.x, q.y], [2 * (K.x - K.hx) - q.x, q.y], [2 * (K.x + K.hx) - q.x, q.y]]) { const R = 1 + 17 * q.t, c = q.t < .35 ? '#ffffff' : q.t < .8 ? '#c4e8fa' : '#86c4ea';
        for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * .8; if (Math.max(Math.abs(x - K.x), Math.abs(x + ex - K.x)) > K.hx || Math.max(Math.abs(y - K.y), Math.abs(y + ey - K.y)) > K.hy || (q.t > 1 && i % 2)) continue; const p = S([x, y, z]); px.dot(g, p[0], p[1], c); } }
      if (d < .22) { const p = S([K.x + 13, K.y - 1, z + 8.4 * Math.min(1, d / .2)]); px.rect(g, p[0], p[1] - 1, 1, 2, '#e8f8ff'); }   // (the drop on its way)
    }, { bias: .02 });
  } });
// the rack for tools on the shed's front: a sign of its own, before the rake's peg
station('farm', 'tools', { sign: [SHED.x - 34, SHED.y + 4, 46, 3.5 * T], spot: [SHED.x - 38, SHED.y + 36, 0, -Math.PI / 2], howto: 2 });
// the rake, off the shed: the attack button rakes as he walks, side to side (the engine's sweep), and the earth of the plot comes up behind it: held, for as long as it is; tapped, one stroke, there and back
/** where the rake is, in his figure's own frame: [its end, its head]. u 1: raking, down the line of both hands to the ground before him; 0: upright beside him, its head up, his right hand round it; between: on its way
 *  over from the one to the other, turned about that hand */
const rakeAt = (J, u) => {
  const V = E.V3, a = J.handL, b = J.handR, dz = a[2] - b[2], up = [[b[0] + 1.5, b[1] + .8, Math.max(.4, b[2] - 11)], [b[0] - .6, b[1] + .4, b[2] + 16]]; if (u <= 0 || dz <= .8) return up;
  const n = b[2] / dz, foot = n < 6 ? [b[0] + (b[0] - a[0]) * n, b[1] + (b[1] - a[1]) * n, .6] : [b[0] + 9, b[1], .6], down = [V.add(a, V.mul(V.norm(V.sub(a, foot)), 5)), foot]; if (u >= 1) return down;
  const l = (p, q) => V.len(V.sub(q, p)), p = V.norm(V.sub(up[1], b)), q = V.norm(V.sub(foot, b)), o = Math.acos(E.clamp(V.dot(p, q), -1, 1)), k = Math.sin(o) || 1, d = V.norm(V.add(V.mul(p, Math.sin((1 - u) * o) / k), V.mul(q, Math.sin(u * o) / k)));
  return [V.sub(b, V.mul(d, E.lerp(l(b, up[0]), l(b, down[0]), u))), V.add(b, V.mul(d, E.lerp(l(b, up[1]), l(b, foot), u)))];
};
THINGS.rake = { rack: 'tools', peg: 0, shape: 'pgRake', grip: 15, side: 0, does: ['sweep'],
  s: 0, rest: 0, down: 0,   // (s: how long he has been at it; rest: what is left yet of a stroke that was tapped; down: how far it is down on the ground, 0 to 1)
  press(m) { this.rest = 0; if (!m.does('sweep')) { m.play('sweep'); this.s = this.n = this.dust = 0; } },
  hold(m, s, dt) { this.press(m); this.rake(m, dt); },
  let(m) { this.rest = Math.max(0, .9 - this.s); if (!this.rest) this.stop(m); },
  step(m, dt) {
    if (this.rest) { this.rest = m.does('sweep') && bladeFree() ? Math.max(0, this.rest - dt) : 0; if (this.rest) this.rake(m, dt); else this.stop(m); }
    this.down = E.approach(this.down, m.does('sweep') ? 1 : 0, dt * 6);
  },
  quit(m) { this.rest = this.down = 0; this.stop(m); }, stop(m) { const A = m.does('sweep'); if (A) A.cancel(); },
  rake(m, dt) {
    this.s += dt; const n = Math.floor(this.s / .45); if (n !== this.n) { this.n = n; sfx('step', { vol: 1.4, pitch: .7 }); }
    if ((this.dust -= dt) < 0) { this.dust = .15; const o = yrig.worldOffset(rakeAt(yrig.J, 1)[1]), x = m.x + o[0], y = m.y + o[1], on = map.floorAt(x, y); if (on === 'tilled' || on === 'lane') game.particles.dust(x, y, 1, 1, { speed: 14 }); }
  },
  hand(w, k) {
    const V = E.V3, J = w.rig.J, on = this.down > .5, g = w.g, m = V.lerp(J.handL, J.handR, .5), [top, foot] = rakeAt(J, ease(this.down)).map(p => V.lerp(m, p, k));
    const d = V.norm(V.sub(foot, top)), s = V.norm([-d[1], d[0], .001]), f = V.norm([d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]]), P = q => w.Sp(q), t = P(top), h = P(foot), l = P(V.add(foot, V.mul(s, 5.2))), q = P(V.sub(foot, V.mul(s, 5.2)));
    w.push((t[2] + h[2]) / 2 + (on ? .4 : .1), () => { px.line(g, t[0], t[1], h[0], h[1], '#6b4a2c', 2); px.line(g, t[0], t[1], h[0], h[1], '#c89c64'); px.line(g, l[0], l[1], q[0], q[1], '#5e3c26', 2);
      for (let i = -2; i <= 2; i++) { const u = V.add(foot, V.mul(s, i * 2.3)), v = P(V.add(u, V.mul(f, f[2] > 0 ? -2.6 : 2.6))), p = P(u); px.line(g, p[0], p[1], v[0], v[1], '#8a92a0'); } });
  },
  art: E.sprite(['i.i.i.i..', 'i.i.i.i..', 'wwwwwww..', '...bb....', '....b....', '....bb...', '.....b...', '.....bb..', '......b..'], { i: '#b8c0cc', w: '#7a5230', b: '#c89c64' }) };
// ---- A5, what grows: a can, a bag of seed and the plot's bare beds (its words after playground.say.ring) ----
/* THE GARDEN  A shelf north of the trough (RACKS.garden) with a watering can and a bag of seed on it, and the plot's six bare columns: thirty-six beds, a cell each (farm.beds; bedAt(x, y): the one there, or null).
 *     the bag       the attack button throws a handful, held one after another as he walks: it falls in an arc before him, over four beds or so, another flower each throw (BLOOMS)
 *     the can       the attack button pours, held for as long as there is water in it (nine seconds: THINGS.can.water, 1 to 0; a small gauge stands over him), and he sweeps it from side to side as he walks.
 *                   At the trough the use button fills it. What is planted in the two other columns takes water too, and swells with it
 *     a bed         { c, r, x, y, seed: 0 or which of BLOOMS, wet: 0 to 1, grow: 0 to 1, dry: how long its seed has lain dry, age: how long it has flowered }. Seed and water together are up at once and in flower in four seconds,
 *                   each with a note of its own, one higher than the last where they come one upon another. They stand for eighty seconds and are gone; all thirty-six at once are a sight
 *     the birds     five blue tits, on the shed's roof. Seed that lies dry for five seconds is theirs, and so is any that falls beside the beds: they come down for it, peck it up, and are off again as he comes near
 * For whoever else works the plot (A7): a bed is its own to change; bare is seed 0, wet 0, grow 0 */
const BEDS = { c0: PLOT.c0 + 2, c1: PLOT.c1, stand: 80, up: 4.2, dry: 5 };
const BLOOMS = [null, { p: '#ffc83a', d: '#e08a1c', m: '#6a3c18', h: 15, r: 3 }, { p: '#ee4a3c', d: '#b02430', m: '#2a1420', h: 10, r: 2.4 }, { p: '#6a94ff', d: '#3c5cc8', m: '#eef4ff', h: 9, r: 2.2 }, { p: '#f28ac0', d: '#c04e8c', m: '#ffe08a', h: 11, r: 2.4, cup: true }, { p: '#ffffff', d: '#c8d0e0', m: '#f0c040', h: 8, r: 2.3 }];   // (p, d, m: a petal, its shade, the middle; h: how high it stands; cup: a tulip's, shut)
/** the bed at a point of the ground, or null */
const bedAt = (x, y) => { const c = Math.floor(x / T), r = Math.floor(y / T); return c < BEDS.c0 || c > BEDS.c1 || r < PLOT.r0 || r > PLOT.r1 ? null : farm.beds[(r - PLOT.r0) * (BEDS.c1 - BEDS.c0 + 1) + c - BEDS.c0]; };
/** where a point of his body, or of what he holds, is seen, as a point of the world. In a steep view his figure is drawn from lower down than the world is (yardDraw's bodyPt), so what leaves his hand on its own begins there, and its heights go by MOV_tall */
const seenAt = p => { const v = game.view, c = E.charView(v), x = p[0] - mover.x, y = p[1] - mover.y, g = c === v || !v.inv ? [x, y] : v.toGround(c.ax * x + c.ay * y, c.bx * x + c.by * y); return [mover.x + g[0], mover.y + g[1], mover.z + (p[2] - mover.z) * MOV_tall(v)]; };
RACKS.garden = { at: [942, 984, 0], shape: 'pgPotting', pegs: [[-11, 1, 11.6], [11, 1, 11.6]] };
E.SHAPES.pgPotting = { foot: [-22, -5.5, 22, 5.5], mats: { w: 'oak', d: 'walnut', p: '#b8653a', s: '#8a6040' }, parts: [['mirror', 'x', ['mirror', 'y', ['box', 'd', [19.6, 4, 0], [2.2, 2.2, 10.4]]]], ['box', 'w', [0, 0, 10.2], [44, 11, 1.4]], ['box', 'w', [0, 0, 3], [40, 8, 1]],
  ...[-12, -4].map(x => ['group', [x, 0, 4], 0, [['cyl', 'p', [0, 0, 0], 2.1, 3.8, { r2: 2.8 }], ['cyl', 's', [0, 0, 3.4], 2.3, .6]]]), ['cyl', 'p', [9, 0, 4], 2.4, 1.6, { r2: 2.7 }], ['cyl', 'p', [9, 0, 5.4], 2.4, 1.6, { r2: 2.7 }]] };   // a potting shelf, pots on the board under it (nothing stands up at its back: the engine sorts what is on it by its top)
E.SHAPES.pgCan = { mats: { c: '#4f86a8 glaze', d: '#2c4a66', l: '#8fc0d8 glaze' }, parts: [['cyl', 'c', [0, 0, 0], 3, 5.6, { r2: 2.7 }], ['cyl', 'd', [0, 0, 5.3], 2.3, .5], ['cyl', 'l', [3.6, 0, 1.2], .8, 6.2, { rot: [0, 42, 0] }], ['cyl', 'l', [7.6, 0, 5.6], 1.5, .9, { rot: [0, 42, 0] }], ['box', 'l', [-3.6, 0, 1.6], [.8, .9, 6.4]], ['box', 'l', [-1.4, 0, 7.8], [5.2, .9, .8]]] };
E.SHAPES.pgSeedBag = { mats: { b: '#c8a873 cloth', l: '#e9d28c', t: '#7a5630' }, parts: [['lathe', 'b', [0, 0, 0], [[2.6, 0], [3.6, 1.6], [3.4, 4], [2.4, 6], [3, 7.6]]], ['cyl', 'l', [0, 0, 7], 2.3, .8], ['cyl', 't', [0, 0, 5.4], 2.6, .7], ['box', 't', [3.4, 0, 1], [.6, 1, 5]]] };
E.ACTIONS.pgFill = { beats: [['in', .3], ['under', .85], ['out', .25]], mask: 'arm', walk: 0, rank: 'work', until: 'move jump crouch', contacts: [{ limb: 'hand', on: ['under'], at: A => { const b = A.body; return A.o.at || [b.x + Math.cos(b.facing) * 10, b.y + Math.sin(b.facing) * 10, (b.z || 0) + 6]; } }] };   // his hand with the can in it goes down to the water and is held there (on the bench, told no water: before him)
A.define('pg_glug', [{ wave: 'sine', freq: 330, to: 720, dur: .09, vol: .24 }, { wave: 'sine', freq: 420, to: 860, dur: .08, vol: .18, delay: .11 }]); A.define('pg_hollow', [{ wave: 'triangle', freq: 330, dur: .12, vol: .14 }, { wave: 'sine', freq: 660, dur: .06, vol: .06 }]);
A.define('pg_pop', { wave: 'sine', freq: 430, to: 980, dur: .055, vol: .24 }); A.define('pg_seed', { wave: 'noise', freq: 5200, dur: .16, vol: .1, q: .8 }); A.define('pg_bloom', [{ wave: 'mus_lute1', freq: 'D5', dur: .5, vol: .3 }, { wave: 'sine', freq: 1174.7, dur: .16, vol: .05 }]);
A.define('pg_chirp', [{ wave: 'sine', freq: 3900, to: 4700, dur: .05, vol: .05 }, { wave: 'sine', freq: 4500, to: 3500, dur: .06, vol: .05, delay: .08 }]); A.define('pg_flutter', [0, .05, .1, .15].map(q => ({ wave: 'noise', freq: 1400, to: 700, dur: .045, vol: .1 - q * .3, delay: q, q: 1 })));
const BLOOM_UP = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2, 3];   // (one note after another, a scale of five up)
THINGS.can = { rack: 'garden', peg: 0, shape: 'pgCan', grip: 16, side: 0, does: ['pour'], water: 1, show: 0, ends: false, under: false, run: null, stream: null,
  state: () => (handsOwn() ? { heldR: 'can' } : null),
  press(m) { this.ends = false; if (!m.does('pour')) { m.play('pour', { loop: true }); if (this.water <= 0) { sfx('pg_hollow'); say(W('say.can_empty')); } } },
  let() { this.ends = true; },   // (one sweep of it at the least)
  step(m, dt) {
    const A = m.does('pour'), F = m.does('pgFill'), out = !!A && (A.beat === 'out' || A.beat === 'back'); this.show = A || F ? 1.2 : Math.max(0, this.show - dt); if (A && out && (this.ends || this.water <= 0)) { A.finish(); if (this.water <= 0 && !this.ends) { sfx('pg_hollow'); say(W('say.can_empty')); } this.ends = false; }
    this.flow(m, dt, out && this.water > 0);
    if (F && F.beat === 'under') { const q = F.o.at; if (!this.under) { this.under = true; this.glug = 0; } if ((this.glug -= dt) <= 0) { this.glug = .2; ripple(q[0], q[1], 3); sfx('pg_glug', { pitch: .8 + .6 * this.water }); } const was = this.water; this.water = Math.min(1, this.water + dt / .75); if (was < 1 && this.water >= 1) say(W('say.filled')); } else this.under = false;
  },
  /** the water that runs: from the spout to the ground before him, what it falls on, and its sound */
  flow(m, dt, on) {
    const s = on && yrig.heldAt ? yrig.heldAt('spout') : null; if (!s) { this.stream = null; if (this.run) { this.run.stop(.12); this.run = null; } return; }
    this.water = Math.max(0, this.water - dt / 9); if (!this.run) this.run = sfx({ wave: 'noise', freq: 2300, dur: 1, vol: .07, q: .7 }, { loop: true, pan: 0 });
    const f = m.facing, z = map.groundAt(s[0], s[1], 0, s[2]), l = 4 + 5 * (m.size || 1), x = s[0] + Math.cos(f) * l, y = s[1] + Math.sin(f) * l; this.stream = [s, [x, y, z]]; if (Math.random() < dt * 26) drops(x + (Math.random() - .5) * 7, y + (Math.random() - .5) * 7, z, 1);
    const k = Math.max(.8, m.size || 1), wet = dt * .62 * k * k; for (const [i, j] of [[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]]) { const b = bedAt(x + i * k, y + j * k); if (b) b.wet = Math.min(1, b.wet + wet); const c = cropAt(x + i * k, y + j * k); if (c && c.wet < 1) { c.wet = Math.min(1, c.wet + wet); if (c.wet >= 1) { c.t = 0; sfx('pg_pop', { pitch: .8 }); game.particles.bits(c.x, c.y, 8, 5, ['#8fd86a', '#4aa84a']); } } }
  },
  quit(m) { for (const n of ['pour', 'pgFill']) { const A = m.does(n); if (A) A.cancel(); } this.flow(m, 0, false); this.ends = false; },
  /** the water, from the spout as his figure is drawn to the ground it falls on: five threads of it, drops of light running down them; and over him how much there is left */
  draw(r, at) {
    const m = mover, up = MOV_tall(r.view); if (this.stream) {
      const [s, e] = this.stream, S0 = at(s), g0 = r.w(s[0], s[1], e[2]), D = [S0[0] - g0[0], S0[1] - g0[1]], k = Math.min(1, this.water * 8 + .25), c = Math.cos(m.facing + Math.PI / 2) * 1.9, n = Math.sin(m.facing + Math.PI / 2) * 1.9;   // (D: how far on the screen the spout is off the ground under it)
      for (let i = -2; i <= 2; i++) { if (k < 1 && (i & 1)) continue; const P = u => { const w = i * (.2 + .8 * u), q = r.w(E.lerp(s[0], e[0], u) + c * w, E.lerp(s[1], e[1], u) + n * w, e[2]); return [q[0] + D[0] * (1 - u), q[1] + D[1] * (1 - u * u)]; };
        r.queue(E.lerp(s[0], e[0], .5) + c * i, E.lerp(s[1], e[1], .5) + n * i, m.z, g => { for (let q = 0; q < 6; q++) { const u0 = Math.max(0, (q - 1 + (yt * 5 + i * .37) % 1) / 5), u1 = Math.min(1, (q - 1 + (yt * 5 + i * .37) % 1) / 5 + .13); if (u1 <= 0) continue; const A = P(u0), B = P(u1); px.line(g, A[0], A[1], B[0], B[1], q & 1 ? '#e8f8ff' : '#7cc4f0'); } }, { bias: .3 }); }
    }
    if (this.show > 0 && !UI.hideHud) r.overlay(g => { const p = r.w(m.x, m.y, m.z + 44 * (m.size || 1) * up), x = Math.round(p[0]) - 8, y = Math.round(p[1]); px.rect(g, x - 1, y - 1, 18, 5, '#0c1420'); px.rect(g, x, y, 16, 3, '#2a3a50'); const w = Math.round(16 * this.water); if (w) { px.rect(g, x, y, w, 3, '#58b4f0'); px.rect(g, x, y, w, 1, '#c4ecff'); } });
  },
  art: E.sprite(['...ddd...', '..d...d..', '.ccccc..l', '.ccccc.ll', '.cccccl..', '.ccccc...', '.ccccc...', '.ddddd...', '.........'], { c: '#5a94b8', d: '#2c4a66', l: '#a8d4e8' }) };
THINGS.seedbag = { rack: 'garden', peg: 1, shape: 'pgSeedBag', grip: 16, side: 0, does: ['scatter'], kind: 0, told: -9,
  state: () => (handsOwn() ? { heldR: 'bag' } : null),   // (at the hip away from the hand that throws)
  press(m) { if (!m.does('scatter')) m.play('scatter', { loop: true, on: { flies: () => this.throw(m) } }); }, let(m) { const A = m.does('scatter'); if (A) A.finish(); },
  /** a handful: what lies in the arc before him is sown, further off a moment later; and what falls on no bed lies there for the birds */
  throw(m) {
    const k = Math.max(.75, m.size || 1); this.kind = 1 + this.kind % 5; sfx('pg_seed'); let sown = 0;
    for (const b of farm.beds) { const dx = b.x - m.x, dy = b.y - m.y, d = Math.hypot(dx, dy); if (d < 7 * k || d > 44 * k || Math.abs(E.angDiff(m.facing, Math.atan2(dy, dx))) > 1.15) continue; if (!b.seed) { b.seed = this.kind; b.dry = 0; b.fall = .1 + d / 130; sown++; } }
    if (!sown) for (let i = 0; i < 4; i++) { const a = m.facing + (i - 1.5) * .5, d = (20 + 16 * Math.random()) * k, x = m.x + Math.cos(a) * d, y = m.y + Math.sin(a) * d; if (inCells(FARM, { x, y }) && !bedAt(x, y) && map.groundAt(x, y, 0, 40) < 1) { farm.crumbs.push({ x, y, t: 0, pecks: 0 }); if (farm.crumbs.length > 24) farm.crumbs.shift(); } }
    else { farm.sown += sown; if (yt - this.told > 6) say(W('say.sown')); this.told = yt; }
  },
  step(m, dt) { const A = m.does('scatter'); if (!A || A.beat !== 'cast' || !yrig.hand) return; const H = yrig.hand('R'), h = seenAt(H), k = MOV_tall(game.view), a = Math.atan2(H[1] - m.y, H[0] - m.x); for (let i = 0; i < 2; i++) { const v = 50 + Math.random() * 70, q = a + (Math.random() - .5) * .5; game.particles.add({ kind: 'bit', x: h[0], y: h[1], z: h[2], vx: Math.cos(q) * v, vy: Math.sin(q) * v, vz: (20 + Math.random() * 30) * k, g: 210 * k, drag: .4, max: .5 + Math.random() * .2, size: 1, color: i ? '#f4e4a8' : BLOOMS[this.kind].p }); } },
  quit(m) { const A = m.does('scatter'); if (A) A.cancel(); },
  art: E.sprite(['..ttttt..', '..lllll..', '...ttt...', '..bbbbb..', '.bbbbbbb.', '.bbgbgbb.', '.bbbgbbb.', '.bbbgbbb.', '..bbbbb..'], { t: '#7a5630', l: '#f4e4a8', b: '#c8a873', g: '#4a9a3c' }) };
/** what is planted in the two columns beside the beds, at a point, or null: { x, y, wet, t: since it had its fill } */
const cropAt = (x, y) => { const c = Math.floor(x / T) - PLOT.c0, r = Math.floor(y / T); return (c === 0 || c === 1) && r >= PLOT.r0 && r <= PLOT.r1 ? farm.crops[(r - PLOT.r0) * 2 + c] : null; };
/** how much bigger a crop stands for the water it has had: it leaps up, and stays so for a while */
const cropUp = c => { if (!c || c.wet < 1) return 0; const u = c.t; return u < .5 ? .55 * Math.sin(u / .5 * Math.PI * .75) / Math.sin(Math.PI * .75) * (1 + .35 * Math.sin(u / .5 * Math.PI)) : .55 * E.clamp((50 - u) / 6, 0, 1); };
/** a bed, a step: dry seed waits, wet seed grows, a flower stands its time */
function bedStep(b, dt) {
  if (b.fall > 0) b.fall -= dt; b.wet = Math.max(0, b.wet - dt * (b.seed && b.grow < 1 ? .01 : .035)); if (!b.seed) return;
  if (b.grow <= 0 && b.wet < .35) { b.dry += dt; return; }
  if (b.grow < 1) { const was = b.grow; b.grow = Math.min(1, b.grow + dt / BEDS.up); if (was <= 0) { sfx('pg_pop', { vol: .5, pitch: 1.5 }); game.particles.bits(b.x, b.y, 1, 3, ['#8fd86a', EARTH.lit]); } if (was < .75 && b.grow >= .75) bloom(b); return; }
  if ((b.age += dt) > BEDS.stand + 3 * E.hash2(b.c, b.r)) { b.seed = b.grow = b.age = b.dry = 0; b.n++; game.particles.bits(b.x, b.y, 5, 3, ['#b89a5c', '#8a7040']); }
}
/** it opens: a note, a step higher than the last where that is not long ago */
function bloom(b) {
  const F = farm; F.run = F.since < .9 ? F.run + 1 : 0; F.since = 0; F.blooms++; sfx('pg_bloom', { pitch: BLOOM_UP[F.run % BLOOM_UP.length], vary: 0, vol: .8 }); const K = BLOOMS[b.seed]; game.particles.ring(b.x, b.y, 2, 10, K.p, .3, 6); for (let i = 0; i < 5; i++) game.particles.add({ kind: 'bit', x: b.x, y: b.y, z: K.h, vx: (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, vz: 20 + Math.random() * 25, g: 60, drag: 2, max: .7 + Math.random() * .4, size: 1, color: i & 1 ? K.p : '#ffffff' });
  const n = F.beds.filter(q => q.grow >= .75).length; if (n === F.beds.length) { say(W('say.all_in_flower')); sfx('secret', { vol: .6 }); for (const q of F.beds) if ((q.c + q.r) % 3 === 0) game.particles.ring(q.x, q.y, 2, 16, BLOOMS[q.seed].p, .6, 8); } else if (F.run === 0) say(W('say.in_flower'));
}
const PERCH = [[748, 991.5, 45.6], [772, 991.5, 45.6], [781, 991.5, 45.6], [806, 991.5, 45.6], [828, 991.5, 45.6]];   // (along the shed's ridge)
/** a bird sets off for a point: how long it takes is by how far it is */
function flyTo(b, x, y, z, st) { b.st = 'fly'; b.next = st; b.from = [b.x, b.y, b.z]; b.to = [x, y, z]; b.t = 0; b.way = Math.atan2(y - b.y, x - b.x); b.d = E.clamp(Math.hypot(x - b.x, y - b.y) / 105, .45, 2.4); }
/** the birds, a step. What draws them down: seed that has lain dry, and what lies beside the beds */
function birdsStep(dt) {
  const F = farm, v = Math.hypot(PGH.vx || 0, PGH.vy || 0), food = [...F.beds.filter(b => b.seed && b.grow <= 0 && b.dry > BEDS.dry), ...F.crumbs.filter(c => (c.t += dt) > 1.6)];
  F.birds.forEach((b, i) => {
    b.t += dt; const down = b.st === 'peck' || b.st === 'hop', d = Math.hypot(PGH.x - b.x, PGH.y - b.y);
    if (b.wary > 0) b.wary -= dt; if ((down || (b.st === 'fly' && b.next === 'peck' && b.t > .4 * b.d)) && d < 24 + .2 * v) { flyTo(b, ...PERCH[i], 'sit'); b.wary = 2.6 + .5 * i; b.food = null; F.shooed++; sfx('pg_flutter', { vol: .8, pitch: 1 + .1 * i }); if (F.shooed % 2) sfx('pg_chirp', { pitch: 1.1 }); return; }
    if (b.st === 'fly') { const u = Math.min(1, b.t / b.d), e = ease(u); b.x = E.lerp(b.from[0], b.to[0], e); b.y = E.lerp(b.from[1], b.to[1], e); b.z = E.lerp(b.from[2], b.to[2], e) + 20 * Math.sin(u * Math.PI); if (u >= 1) { b.st = b.next; b.t = 0; b.z = b.to[2]; } return; }
    const free = food.filter(f => !F.birds.some(o => o !== b && o.food === f && f.seed !== undefined)), gone = !b.food || !food.includes(b.food);
    if (b.st === 'sit') { if (food.length && b.wary <= 0 && b.t > .3 + .35 * i) { const f = free[i % Math.max(1, free.length)] || food[i % food.length], a = i * 2.3; b.food = f; flyTo(b, f.x + Math.cos(a) * 4, f.y + Math.sin(a) * 4, 0, 'peck'); if (!i) sfx('pg_chirp'); } else if (b.t > 3 + 2.2 * i) { b.t = 0; b.way += Math.PI; if (Math.random() < .5) sfx('pg_chirp', { vol: .5, pitch: .9 + .2 * Math.random() }); } return; }
    if (down && gone) { b.food = free[0] || null; if (!b.food) { if (b.t > .5) flyTo(b, ...PERCH[i], 'sit'); return; } }
    if (b.st === 'peck' && b.t > .62) { const f = b.food; f.pecks = (f.pecks || 0) + 1; F.pecks++; if (f.pecks >= 3) { f.pecks = 0; if (f.seed) { f.seed = f.dry = 0; } else F.crumbs = F.crumbs.filter(c => c !== f); b.food = null; } const q = b.food || free[0] || f, a = Math.random() * 6.3; b.st = 'hop'; b.t = 0; b.from = [b.x, b.y, 0]; b.to = [q.x + Math.cos(a) * 4.5, q.y + Math.sin(a) * 4.5, 0]; b.way = Math.atan2(b.to[1] - b.y, b.to[0] - b.x); }
    else if (b.st === 'hop') { const u = Math.min(1, b.t / .22); b.x = E.lerp(b.from[0], b.to[0], u); b.y = E.lerp(b.from[1], b.to[1], u); b.z = 3 * Math.sin(u * Math.PI); if (u >= 1) { b.st = 'peck'; b.t = 0; b.z = 0; } }
  });
}
/** in a steep view the shed is drawn from lower down than the world, about its foot: by how many pixels its ridge is off where a point of the world as high would be */
const ridgeOff = r => { const v = r.view, c = v.pitchDeg >= 70 ? E.charView(v) : v, [, y, z] = PERCH[0]; return r.w(SHED.x, SHED.y, 0)[1] + c.p(0, y - SHED.y, z)[1] - r.w(SHED.x, y, z * MOV_tall(v))[1]; };
/** a bird: pecking, looking about, or on the wing. off: ridgeOff's, all of it up there and none on the ground */
function birdDraw(r, b, tall, off) {
  if (!r.visible(b.x, b.y, b.z, 12, 12, 12)) return; if (b.st !== 'sit') r.shadow(b.x, b.y, 1.8, .3 / (1 + b.z / 30));
  r.queue(b.x, b.y, b.z * tall, g => {
    const p = r.w(b.x, b.y, b.z * tall), x = Math.round(p[0]), y = Math.round(p[1] + off * Math.min(1, b.z / PERCH[0][2])), q = r.view.groundDirToScreen(Math.cos(b.way), Math.sin(b.way)), s = q[0] < 0 ? -1 : 1, D = '#1c2440', B = '#6a9ad8', H = '#3a68b8', W = '#ffe27a', R = (dx, dy, w, h, c) => px.rect(g, s > 0 ? x + dx : x - dx - w + 1, y + dy, w, h, c);
    if (b.st === 'fly') { const f = Math.sin(b.t * 34) > 0; R(-2, -4, 5, 3, D); R(-1, -4, 3, 2, B); R(2, -5, 2, 2, H); R(4, -4, 1, 1, '#e0a83c'); R(-4, -3, 2, 1, H); if (f) { R(-1, -7, 2, 3, D); R(0, -6, 1, 2, W); } else { R(-1, -2, 3, 2, D); R(0, -2, 1, 1, W); } return; }
    const k = b.st === 'peck' && (b.t * 1000 | 0) % 310 > 150; R(-3, -4, 6, 4, D); R(-2, -4, 4, 3, B); R(-1, -2, 3, 1, W); R(-4, -4, 2, 1, H); if (k) { R(2, -3, 3, 3, D); R(2, -3, 2, 2, H); R(4, -1, 1, 1, '#e0a83c'); } else { R(1, -7, 3, 4, D); R(1, -6, 2, 2, H); R(1, -5, 2, 1, '#ffffff'); R(4, -5, 1, 1, '#e0a83c'); } R(-1, 0, 1, 1, '#c07a3a'); R(1, 0, 1, 1, '#c07a3a');
  }, { bias: b.z > 24 ? 36 : .03 });   // (up on the ridge, or higher than that: over the whole roof, whose front half comes after the ridge in a steep view)
}
const FLOWERS = new Map();
/** a flower in full bloom, kept as a picture: kind (of BLOOMS), h pixels high, its head lean to one side (-1, 0, 1), its leaves on the side s. The same as bedDraw draws one that is on its way */
function flowerPic(kind, h, lean, s) {
  const key = kind + ':' + h + ':' + lean + ':' + s, was = FLOWERS.get(key); if (was) return was; const K = BLOOMS[kind], H = h + 5, C = [], X = 5 + lean, Y = H - 1 - h, m = Math.round(h * .45), G = Array.from({ length: H }, () => Array(11).fill('.')), Q = {};
  const dot = (x, y, c) => { if (x < 0 || x > 10 || y < 0 || y >= H) return; let i = C.indexOf(c); if (i < 0) { i = C.length; C.push(c); } G[y][x] = 'abcdefghij'[i]; }, box = (x, y, w, hh, c) => { for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) dot(x + i, y + j, c); };
  for (let y = 0; y <= h; y++) dot(y > m ? X : 5, H - 1 - y, y > m ? '#3f8f3c' : '#2a6a30'); for (const [i, j] of [[0, 1], [1, 0], [2, 0], [3, -1]]) { dot(5 + s * i, H - 1 - m + j, '#58b04a'); dot(5 - s * i, H - 3 + j, '#4aa042'); }
  if (K.cup) { box(X - 1, Y - 3, 3, 4, K.p); box(X - 1, Y, 3, 1, K.d); for (const i of [-2, 0, 2]) dot(X + i, Y - 3, K.d); } else { const R = Math.round(K.r); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (i * i + j * j <= R * R + R * .8) dot(X + i, Y + j, K.d); box(X - R + 1, Y - R, 2 * R - 1, 2 * R, K.p); box(X - R, Y - R + 1, 2 * R + 1, Math.max(1, 2 * R - 2), K.p); if (R > 2) box(X - 1, Y - 1, 3, 2, K.m); else dot(X, Y, K.m); }
  C.forEach((c, i) => { Q['abcdefghij'[i]] = c; }); const pic = E.sprite(G.map(r => r.join('')), Q); FLOWERS.set(key, pic); return pic;
}
/** what stands in a bed: three of a kind, which sway, and lean from him as he goes through them */
function bedDraw(r, b, tall) {
  if (!b.seed || b.fall > 0 || !r.visible(b.x, b.y, 0, 16, 16, 24)) return; const K = BLOOMS[b.seed], g0 = b.grow; if (g0 <= 0) return;
  for (let i = 0; i < 3; i++) {
    const x = b.x + [-4.4, 4.2, .4][i] + 2 * (E.hash2(b.c + i, b.r + b.n) - .5), y = b.y + [-2.6, -1.2, 4][i] + 2 * (E.hash2(b.r, b.c * 3 + i) - .5), h = K.h * (.86 + .28 * E.hash2(b.c * 5 + i, b.r)) * ease(Math.min(1, g0 * 1.3)) * tall, dx = x - PGH.x, dy = y - PGH.y, d = Math.hypot(dx, dy) || 1, low = PGH.z < 8 ? Math.max(0, 1 - d / 11) : 0, sw = .7 * Math.sin(yt * 1.7 + b.c + i * 2) * h / 12, lx = dx / d * low * 6 + sw, ly = dy / d * low * 6, old = b.age > BEDS.stand - 3 ? 1 : 0;
    if (g0 >= 1 && !low && !old) { const f = r.w(x, y, 0), t = r.w(x, y, h); const pic = flowerPic(b.seed, E.clamp(Math.round(f[1] - t[1]), 4, 30), Math.round(E.clamp(sw * 1.3, -1, 1)), i & 1 ? 1 : -1); r.queue(x, y, 0, g => px.sprite(g, pic, Math.round(f[0]) - 5, Math.round(f[1]) + 1 - pic.h)); continue; }   // (in full bloom, and nobody among them)
    r.queue(x, y, 0, g => {
      const a = r.w(x, y, 0), m = r.w(x + lx * .35, y + ly * .35, h * .55), t = r.w(x + lx, y + ly, h * (1 - .35 * low)), X = Math.round(t[0]), Y = Math.round(t[1]), G = old ? '#9a8a4a' : '#3f8f3c'; px.line(g, a[0], a[1], m[0], m[1], '#2a6a30'); px.line(g, m[0], m[1], t[0], t[1], G);
      if (g0 > .22) { const s = i & 1 ? 1 : -1, l = g0 > .5 ? 3 : 2; px.line(g, m[0], m[1] + 1, m[0] + s * l, m[1] - 1, '#58b04a'); px.line(g, a[0], a[1] - 1, a[0] - s * l, a[1] - 3, '#4aa042'); }
      const o = E.clamp((g0 - .75) * 6, 0, 1.25); if (g0 < .75) { if (g0 > .45) px.rect(g, X, Y - 1, 1, 2, K.d); return; } const R = Math.max(1, Math.round(K.r * (o > 1 ? 2.25 - o : o)));   // (it opens past its size, and back)
      if (K.cup) { px.rect(g, X - 1, Y - 3, 3, 4, K.p); px.rect(g, X - 1, Y, 3, 1, K.d); px.dot(g, X - 2, Y - 3, K.d); px.dot(g, X + 2, Y - 3, K.d); px.dot(g, X, Y - 3, K.d); return; }
      px.disc(g, X, Y, R, K.d); px.rect(g, X - R + 1, Y - R, 2 * R - 1, 2 * R, K.p); px.rect(g, X - R, Y - R + 1, 2 * R + 1, Math.max(1, 2 * R - 2), K.p); px.rect(g, X - (R > 2 ? 1 : 0), Y - (R > 2 ? 1 : 0), R > 2 ? 3 : 1, R > 2 ? 2 : 1, K.m);
    });
  }
}
station('farm', 'garden', { sign: [942, 988, 27, 2.5 * T], spot: [942, 1019, 0, -Math.PI / 2], howto: 2 });
station('farm', 'beds', { sign: [808, 1082, 30, 4 * T], spot: [816, 1064, 0, Math.PI / 2], howto: 3,
  enter() {
    farm.beds = []; for (let q = PLOT.r0; q <= PLOT.r1; q++) for (let c = BEDS.c0; c <= BEDS.c1; c++) farm.beds.push({ c, r: q, x: C(c), y: C(q), seed: 0, wet: 0, grow: 0, dry: 0, age: 0, fall: 0, n: 0 });
    farm.crops = []; for (let q = PLOT.r0; q <= PLOT.r1; q++) for (const c of [0, 1]) farm.crops.push({ x: C(PLOT.c0 + c), y: C(q), wet: 0, t: 0 });
    Object.assign(farm, { crumbs: [], sown: 0, blooms: 0, run: 0, since: 9, shooed: 0, pecks: 0, flies: [], birds: PERCH.map(([x, y, z], i) => ({ x, y, z, st: 'sit', next: null, t: i * .7, way: i & 1 ? 0 : Math.PI, wary: 0, food: null, d: 1, from: null, to: null })) }); THINGS.can.water = 1;
  },
  reset() { for (const b of farm.beds) b.seed = b.wet = b.grow = b.dry = b.age = 0; farm.crumbs = []; },
  step(dt) { this.still(dt); },
  still(dt) {
    const F = farm; F.since += dt; for (const b of F.beds) bedStep(b, dt); for (const c of F.crops) if (c.wet >= 1) { if ((c.t += dt) > 50) c.wet = 0; } else c.wet = Math.max(0, c.wet - dt * .05); birdsStep(dt);
    const open = F.beds.filter(b => b.grow >= 1), n = Math.min(5, Math.floor(open.length / 4)); if (F.flies.length > n) F.flies.pop(); else if (F.flies.length < n) { const b = open[(Math.random() * open.length) | 0]; F.flies.push({ x: b.x - 60, y: b.y - 50, z: 40, to: b, t: 0, k: F.flies.length }); }
    for (const f of F.flies) { if ((f.t += dt) > 2.4 + f.k * .4 && open.length) { f.t = 0; f.to = open[(Math.random() * open.length) | 0]; } const k = 1 - Math.exp(-1.6 * dt); f.x += (f.to.x - f.x) * k; f.y += (f.to.y - f.y) * k; f.z += (BLOOMS[f.to.seed || 1].h + 4 - f.z) * k; }   // (butterflies, from one flower to another)
  },
  draw(r) {
    const F = farm, tall = MOV_tall(r.view), off = ridgeOff(r); for (const b of F.birds) birdDraw(r, b, tall, off); if (!r.visible(C(50), C(70), 0, 220, 200, 60)) return;   // (their roof is further north than the plot)
    for (const b of F.beds) { if (b.wet > .03 && r.visible(b.x, b.y, 0, 14, 14, 4)) r.decal(g => px.blend(g, .5 * Math.min(1, b.wet * 1.4), 'normal', () => px.poly(g, Array.from({ length: 10 }, (_, i) => { const R = (7.2 + 1.6 * E.hash2(b.c + i * 3, b.r)) * Math.min(1, .45 + b.wet * .8), a = i / 10 * Math.PI * 2; return r.w(b.x + Math.cos(a) * R, b.y + Math.sin(a) * R, 0); }), '#2c1810')));   // (wet earth)
      if (b.seed && b.fall <= 0 && b.grow < .3) r.decal(g => { for (let i = 0; i < 6; i++) { const q = r.w(b.x + 11 * (E.hash2(b.c + i, b.r + b.n) - .5), b.y + 11 * (E.hash2(b.r + i * 2, b.c) - .5), 0); px.dot(g, q[0], q[1], '#f4e4a8'); px.dot(g, q[0], q[1] + 1, '#3a2418'); } }); bedDraw(r, b, tall); }
    for (const c of F.crumbs) r.decal(g => { for (let i = 0; i < 4 - c.pecks; i++) { const q = r.w(c.x + 5 * (E.hash2(c.x + i, c.y) - .5), c.y + 5 * (E.hash2(c.y, c.x + i) - .5), 0); px.dot(g, q[0], q[1], '#f4e4a8'); } });
    for (const f of F.flies) { const x = f.x + 7 * Math.sin(yt * 2.1 + f.k * 2), y = f.y + 5 * Math.cos(yt * 1.7 + f.k), z = (f.z + 3 * Math.sin(yt * 3.3 + f.k)) * tall, c = ['#ffd84a', '#ff9ac8', '#a8d8ff', '#ffffff', '#ffb060'][f.k]; r.queue(x, y, z, g => { const p = r.w(x, y, z), w = Math.sin(yt * 19 + f.k * 3) > 0 ? 2 : 1, X = Math.round(p[0]), Y = Math.round(p[1]); px.rect(g, X - w, Y - 2, w, 2, c); px.rect(g, X + 1, Y - 2, w, 2, c); px.rect(g, X, Y - 2, 1, 3, '#3a2418'); }, { bias: .05 }); }
  },
  info: () => ({ beds: farm.beds, crops: farm.crops, water: THINGS.can.water, pouring: !!THINGS.can.stream, crumbs: farm.crumbs.length, birds: farm.birds.map(b => ({ st: b.st, x: b.x, y: b.y, z: b.z })), sown: farm.sown, blooms: farm.blooms, shooed: farm.shooed, pecks: farm.pecks, butterflies: farm.flies.length }) });
// ---- A7, tools and beasts: its stations, things and beasts under this line (its words after playground.say.dip) ----

/* ---- the fair (docs/HANDOFF-HANDS.md, G2): feelings, dances and music ----
 * At the back lane's east end (FAIR: 18 cells by 20). Its gate and a cobbled way lead down the west side to a green with a stage at its head:
 *   the stage     ten cells by four, 12 high (STAGE), a ramp at its west end; its back, to the north, is a curtain. Its boards are ten, a cell wide each and as deep as the stage, and
 *                 light with the tune (below); six footlights along its front beat with it
 *   the green     mown in stripes, twelve cells by seven (GREEN), flags on lines over it, and at its south side two benches that look at the stage. The fair's people stand about it (THE PEOPLE, below)
 *   the rack      a table under a red cloth at the stage's east end: RACKS.music, five pegs, all taken: a lute, a pipe, the bell, a drum, a horn
 *   the stand     west of the cobbled way, by the gate: RACKS.stand, three pegs, what is held high (THE STAND, below)
 * THE TUNE  While he is at the fair a tune of its own plays there (72-music.js), whatever the yard had (nothing, where the page was opened at an address), and as he leaves the yard has its own again. tune() says where it
 *   is, for who dances or plays to it: { on, beat (counted from its start), u (0 to 1 through this beat), bpm }. What the boards show is the tune's own notes, each by its height, and in white the ones he plays himself
 * OPEN for stations: the south half of the green (from 1134 down: the people keep to the north half, but where they are called), and the ground east of the benches
 * ---- */
const STAGE = { c0: 71, r0: 61, c1: 80, r1: 64, h: 12 }, GREEN = { c0: 70, r0: 67, c1: 81, r1: 73 };
const MOWN = [{ base: '#5cb450', dark: '#4ea044', light: '#78cc64' }, { base: '#4fa246', dark: '#43903c', light: '#66b958' }];
/** the green's floor: mown in stripes a cell and a half wide, daisies left along its edge */
function greenFloor(x, y) {
  const K = GREEN, e = Math.min(x - K.c0 * T, (K.c1 + 1) * T - x, y - K.r0 * T, (K.r1 + 1) * T - y), i = Math.floor((x - K.c0 * T) / 24) & 1, h = E.hash2(Math.floor(x / 2), Math.floor(y / 2));
  if (e < 1.6) return E.hex('#e9ecd8'); if (e < 7 && h > .9) return E.hex(h > .95 ? '#fff6c8' : '#ffffff');
  return E.tex.grass(x, y, Object.assign({ flower: MOWN[i].light, flower2: MOWN[i].light }, MOWN[i]));
}
E.MATERIALS.pgBoards = { color: '#b98f5c', pattern: 'planks', roof: (wx, wy, t) => { const u = ((wx % T) + T) % T, b = Math.floor(wx / T), v = ((wy + b * 11) % 40 + 40) % 40, n = E.noise2(wx * .8, wy * .05 + b * 5); return u < 1 ? t.deep : v < 1 ? t.sh : v > 2 && v < 3.2 && (Math.abs(u - 4) < .7 || Math.abs(u - 13) < .7) ? t.deep : u < 2 || n > .74 ? t.sh : n < .2 ? t.lt : null; } };   // the stage's top: ten boards, a cell wide each, long in the grain, nailed at their joints
E.SHAPES.pgCurtain = { foot: [-82, -2, 82, 2], mats: { p: 'walnut', r: '#a82f3c cloth fold=5', c: '#e8d8b0 cloth fold=5', g: 'gold' }, parts: [['mirror', 'x', ['box', 'p', [81, 0, 0], [3, 3, 50]]], ['mirror', 'x', ['ball', 'g', [81, 0, 52], 2.4]], ['box', 'p', [0, 0, 47], [164, 2.4, 2.6]],
  ['row', 8, [20, 0, 0], ['box', 'r', [-5, .6, 2], [10, 1.6, 45]]], ['row', 8, [20, 0, 0], ['box', 'c', [5, .6, 2], [10, 1.6, 45]]], ['row', 16, [10, 0, 0], ['prism', 'g', [0, 1.8, 0], [[-5, 47], [5, 47], [0, 41]], .8, { axis: 'y' }]]] };   // the stage's back: a striped curtain between two posts, a gilt fringe along its top
E.SHAPES.pgFoot = { params: { on: 0 }, make: ({ on }) => [['cyl', 'gold', [0, 0, 0], 2.6, 1.3], ['cyl', 'iron', [0, 0, 1.3], 1.3, .8], ['ball', on ? '#fff0a0 none glow=1' : '#cfb070 glaze', [0, 0, 4], 2.3]] };   // a footlight: a glass globe on a gilt foot, lit or not
E.SHAPES.pgPole = { mats: { w: 'birch', g: 'gold' }, parts: [['cyl', 'granite', [0, 0, 0], 3, 2], ['cyl', 'w', [0, 0, 2], 1.3, 44], ['ball', 'g', [0, 0, 47], 2]] };
E.SHAPES.pgCloth = { foot: [-29, -6, 29, 6], mats: { r: '#a82f3c cloth fold=3', g: 'gold', w: 'oak' }, parts: [['box', 'r', [0, 0, .6], [57, 11, 10]], ['box', 'r', [0, 0, 10.6], [58, 12, .8]], ['row', 14, [4, 0, 0], ['prism', 'g', [0, 6, 0], [[-2, 10.6], [2, 10.6], [0, 7.8]], .6, { axis: 'y' }]]] };   // the rack: a table under a red cloth
E.SHAPES.pgHandBell = { mats: { g: 'gold', w: 'walnut' }, parts: [['lathe', 'g', [0, 0, 0], [[3.1, 0], [2.7, .8], [2, 2.2], [1.6, 3.8], [.6, 4.6], [0, 4.6]]], ['cyl', 'w', [0, 0, 4.4], .8, 3.6]] };
RACKS.music = { at: [1330, 1046, 0], shape: 'pgCloth', pegs: [-24, -12, 0, 12, 24].map(x => [x, .5, 11.4]) };
const POLES4 = [[1132, 1194], [1300, 1194]], FLAGS = ['#d8403c', '#f0c040', '#3f8ad0', '#f4ecd8', '#4aa858'];
let fair = null;   // the fair as it stands: { step: the tune's step the boards have, glow: how bright each of the ten is and tone: which of the tune's voices lit it, foot: the footlights' beat, was: the song the yard had, own: the tune is the fair's now }
/** where the fair's tune is, for whoever dances or plays to it: { on: it plays, beat (counted from its start), u: 0 to 1 through this one, bpm } */
const tune = () => { const P = game.audio.pos; return { on: !!(fair && fair.own && P.playing), beat: Math.floor(P.beat), u: P.beat % 1, bpm: P.bpm }; };
const EARSHOT = { c0: FAIR.c0 - 4, r0: FAIR.r0 - 3, c1: FAIR.c1, r1: FAIR.r1 + 4 }, SCALE = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }, TONES = ['#ffd84a', '#e85a7a', '#58d8d0', '#fff8e0'];   // (TONES: the melody's, the bass's, the third voice's; his own)
/** the tune begun as he comes within earshot of the fair, and what the yard had put back as he leaves; and what of it the boards and the footlights show: a board for each note as it begins, by its height
 *  among the voice's own (low at the west end), and the lights a beat */
function tuneStep(dt) {
  const M = game.audio, S = REG.songs.fair, F = fair; if (inCells(EARSHOT, mover)) { if (!F.own) { F.own = true; F.was = M.song ? M.song.src : null; M.music(S, { fade: 1.2 }); } } else tuneOff();
  F.glow = F.glow.map(k => Math.max(0, k - dt * 1.9)); F.foot = Math.max(0, F.foot - dt * 2.6); const P = M.pos; if (!F.own || !P.playing || !M.song) return;
  const at = Math.floor(P.step); if (at === F.step) return; F.step = at; if (at % 4 === 0) F.foot = 1; F.beat = Math.floor(at / 4);
  const H = S.parts[doing()], own = H ? H.in : []; if (F.show.flash > .9) F.glow = F.glow.map((k, b) => { F.tone[b] = 3; return Math.max(k, .8); });   // (own: the parts he plays; and all of them light as he strikes one in time)
  M.song.tracks.forEach((t, i) => { const his = own.includes(t.name); if (i > 2 && !his) return; const m = /^([A-G])[#b]?(\d)$/.exec(t.tokens[at % t.tokens.length]); if (!m) return; const b = (SCALE[m[1]] + 7 * m[2] + [4, 1, 6][i % 3]) % 10; if (his || F.tone[b] !== 3 || F.glow[b] < .4) { F.glow[b] = i === 2 ? Math.max(F.glow[b], .55) : 1; F.tone[b] = his ? 3 : i % 3; } });
}
function tuneOff() { const F = fair, M = game.audio; if (!F || !F.own) return; F.own = false; F.step = -1; if (M.song && M.song.src === REG.songs.fair) M.music(F.was, { fade: 1.2 }); }
/** a line of little flags hung between two points [x, y, z], n of them, on the figures' scale in a steep view; four to a piece, so that each sorts where it hangs */
function flagsDraw(r, a, b, n, seed) {
  const tall = MOV_tall(r.view), at = u => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (a[2] + (b[2] - a[2]) * u - 9 * 4 * u * (1 - u)) * tall], q = (u, dz = 0, dx = 0) => { const p = at(u), w = r.w(p[0] + dx, p[1], p[2] - dz * tall); return [Math.round(w[0]), Math.round(w[1])]; }, W = fair.sky.wind;   // (W: the wind the flag brings, THE STAND: it blows to the east)
  for (let i = 0; i < n; i += 4) { const m = at((i + 2) / n); if (!r.visible(m[0], m[1], m[2], 60, 40, 40)) continue;
    r.queue(m[0], m[1], m[2], g => { for (let k = i; k < Math.min(n, i + 4); k++) { const u = k / n, v = (k + 1) / n, A = q(u), B = q(v), l = q(u + .22 / n), o = q(v - .22 / n), sw = (1.2 + .6 * W) * Math.sin(fair.sky.ph + k * .8 + seed), e = q((u + v) / 2, 6 - 2.4 * W, 4.5 * W); px.line(g, A[0], A[1], B[0], B[1], '#e8dcc0'); px.poly(g, [l, o, [e[0] + sw, e[1]]], FLAGS[(k + seed) % 5]); } }); }
}
newGround('fair', FAIR, {
  rows(fill) {
    const S = STAGE, G = GREEN; fill(67, 59, 68, 66, 'X'); fill(69, 65, 83, 66, 'X'); fill(S.c0, S.r0, S.c1, S.r1, '+'); fill(S.c0 - 1, S.r0 + 1, S.c0 - 1, S.r0 + 2, '/'); fill(G.c0, G.r0, G.c1, G.r1, '"');   // the cobbled way, down and along the stage's front; the stage and its ramp; the green
  },
  enter() {
    fair = { step: -1, glow: Array(10).fill(0), tone: Array(10).fill(0), foot: 0, was: null, own: false };
    map.solid('pgCurtain', (STAGE.c0 + 5) * T, STAGE.r0 * T - 2.2, 0); for (const [x, y] of POLES4) map.solid('pgPole', x, y, 0);
    map.solid('emberdeep:tent-small-closed', 1086, 1142, 0, { facing: .5, scale: 1.7 }); map.solid('emberdeep:table-medium-decorated-a', 1340, 1108, 0); map.solid('emberdeep:barrel-small-stack', 1342, 1152, 0, { facing: Math.PI });
  },
  step(dt) { tuneStep(dt); }, still(dt) { tuneStep(dt); }, sleep() { tuneOff(); },
  draw(r) {
    const S = STAGE, x0 = S.c0 * T, x1 = (S.c1 + 1) * T, y1 = (S.r1 + 1) * T, top = [[x0 - 1, S.r0 * T - 2, 50], [x1 + 1, S.r0 * T - 2, 50]], pole = POLES4.map(([x, y]) => [x, y, 46]);
    fair.glow.forEach((k, i) => { if (k < .06) return; const x = x0 + i * T, c = TONES[fair.tone[i]];   // (a lit board, a cell of it at a time, just over its own cell: whoever stands on it comes after)
      for (let q = S.r0; q <= S.r1; q++) r.queue(x + 8, q * T + 8, S.h - .9, g => { const P = [[x + 1, q * T], [x + 15, q * T], [x + 15, q * T + T], [x + 1, q * T + T]].map(p => r.w(p[0], p[1], S.h)); px.blend(g, .85 * k, 'normal', () => px.poly(g, P, c)); }, { noInfo: true, bias: -T }); });
    for (let i = 0; i < 6; i++) r.shape('pgFoot', x0 + 13 + i * 26.8, y1 - 3, S.h, { params: { on: fair.sky.dusk > .4 || (fair.foot > .35 && (fair.beat + i) % 2 === 0) ? 1 : 0 }, shadow: false });
    flagsDraw(r, top[0], pole[0], 20, 0); flagsDraw(r, top[1], pole[1], 20, 2); flagsDraw(r, pole[0], pole[1], 16, 4);
  },
  info: () => ({ stage: STAGE, green: GREEN, glow: fair.glow.slice(), foot: fair.foot, tune: tune() })
});
gate('fair', 'fair', C(67.5), 955);
// the stage: up its ramp, and he dances (THE PEOPLE, below, have the button); its boards light under the tune
station('fair', 'stage', { sign: [(STAGE.c0 + 5) * T, STAGE.r0 * T + 24, 52, 6.5 * T], spot: [(STAGE.c0 + 5) * T, 1060, 0, -Math.PI / 2], howto: 2, info: () => ({ tune: tune() }) });
// the benches: he sits and looks at the stage
station('fair', 'fair_bench', Object.assign(seatsAt(() => fair.seats), { sign: [1216, 1216, 24, 4 * T], spot: [1168, 1181, 0, Math.PI / 2], howto: 1,
  enter() { fair.seats = [1168, 1264].map(x => newSeat(map.solid('bench', x, 1212, 0, { facing: -Math.PI / 2 }), { at: [0, 0, 8.5] })); } }));
// the rack for instruments: the red table's sign
station('fair', 'music', { sign: [RACKS.music.at[0], RACKS.music.at[1] + 2, 26, 3.5 * T], spot: [RACKS.music.at[0], RACKS.music.at[1] + 34, 0, -Math.PI / 2], howto: 2 });
// the bell, off the red table: a press rings it over his head (his arm's wave), held it rings on
THINGS.bell = { rack: 'music', peg: 2, shape: 'pgHandBell', grip: 15,
  press(m) { m.play('pgWave'); this.n = -1; }, hold(m, s) { if (!m.does('pgWave')) { m.play('pgWave'); this.n = -1; } },
  step(m) { const A = m.does('pgWave'), n = A && A.beat === 'wave' ? Math.floor((A.u * A.duration - .22) / .9 * 6) : -1; if (n >= 0 && n !== this.n) { sfx('pg_bell', { vol: n % 2 ? .7 : 1 }); if (!n) say(W('say.ring')); } this.n = n; },
  hand(w, k) {
    const V = E.V3, J = w.rig.J, H = J.handR, d = V.norm(V.sub(H, J.elbowR)), up = d[2] > .3, a = up ? V.norm(V.add(d, [0, .5 * Math.sin(w.rig.t * 40), 0])) : [.1, 0, -1], at = q => w.Sp(V.add(H, V.mul(a, q * k))), g = w.g, u = w.u * k, A = at(1.2), B = at(3), D = at(6.4), nx = -(D[1] - A[1]), ny = D[0] - A[0], l = Math.hypot(nx, ny) || 1, e = (p, r) => [[p[0] + nx / l * r, p[1] + ny / l * r], [p[0] - nx / l * r, p[1] - ny / l * r]];
    w.push(D[2] + .3, () => { const h = at(-1); px.line(g, h[0], h[1], A[0], A[1], '#5e3c26', Math.max(1, Math.round(u))); const [a0, a1] = e(A, .9 * u), [b0, b1] = e(B, 1.7 * u), [c0, c1] = e(D, 2.9 * u); px.poly(g, [a0, b0, c0, c1, b1, a1], '#8a6018'); const n = q => [q[0] - (q[0] - D[0]) * .3, q[1]]; px.poly(g, [n(a0), n(b0), n(c0), n(c1), n(b1), n(a1)], '#e8b83c'); px.line(g, c0[0], c0[1], c1[0], c1[1], '#ffe690'); px.dot(g, B[0], B[1], '#fff6c8'); });
  },
  art: E.sprite(['....w....', '....w....', '...ggg...', '...yyg...', '..gyygg..', '..gyygg..', '.ggyyggg.', '.ddddddd.', '....d....'], { w: '#7a5230', g: '#d0a038', y: '#ffe690', d: '#8a6018' }) };
A.define('pg_bell', [{ wave: 'triangle', freq: 1860, dur: .5, vol: .16 }, { wave: 'sine', freq: 2790, dur: .34, vol: .1 }, { wave: 'sine', freq: 5010, dur: .1, vol: .05 }]);
// ---- A5, feelings, dances and music: its stations and instruments under this line (its words after playground.say.ring) ----
/* THE INSTRUMENTS  a lute, a pipe, a drum and a horn beside the bell on the red table (THINGS, below). Each is worn as somebody wears it, the lute on his back (it swings round under his arm to be played, and back), and is
 *   played by the engine's action of its name (its section 29), as he stands, walks, sits on a bench or on the grass. What is heard is the tune itself (72-music.js: musicPart): his is one of its own parts, laid on its beat, so whoever plays plays along; and where no tune is, he plays that part alone.
 *     the attack button   a tap: he plays on for two bars (left: the beats he has yet to play, counted down as they go by, whether a tune is on or not and whichever); held, for as long as it is held; pressed while he plays,
 *                         a stroke more of it, over all the strings (stroke): on the beat the people clap with it
 *   The horn is no part of the tune: a tap is one call, in tune with it, that the whole fair turns to; held, he calls again and again, and pressed anew he takes a breath and calls anew
 * THE PEOPLE  seven on the green and a dancer on the stage (GUESTS), with their own business till he gives them another: two pairs that talk, a child that cannot stand still, one who waits, one on the grass. Bumped they say so.
 *     they answer         whatever he makes of the gestures' wheel, each in his own time (ANSWERS): a bow with a bow, laughter with laughter, a call for help by running to him, a point with a look where he points; and
 *                         while he sits on the grass some sit down as well
 *     THE SHOW            he plays or dances (doing), and they come before the stage, or turn to him where he is, and warm to it: fair.show.k, 0 to 1. They sway, then clap along, then dance what he dances. It grows by itself, slowly,
 *                         faster on the boards of the stage, by something new, and most by a stroke on the beat; at the top it is ENCORE, with paper and flowers, and there is a second one to be had. When he stops they clap as much as it was worth.
 *                         A ring on the ground round him closes on each beat, which is when to press. He is to be seen in it, and they are: on the stage the camera leans toward them (THE PICTURE OF IT, below); on the grass whoever stands between him
 *                         and the eye steps to one side (aside), and if he plays there sitting, some sit and listen
 *     DANCES              on the stage the use button dances: the engine's four, one after another, a press each, on the tune's beat; beside the dancer, with her, hand in hand (danceWith: E.together), with nothing else in his hands. The same button
 *                         ends that wherever in it they are (danceEnds): each steps back from the other, face to face, and bows, she stands a moment and goes home. The stick has him off at once, and she bows alone. The attack
 *                         button is a stroke in all of them: everybody shouts. Codex and Dan dance what they have a dance for, and with her too (24b-feelings.js)
 *     how they go         on their feet (guestStep): round what is in their way (wayRound), up the stage's front with a hop, through a thing only when there is no getting by it. Nobody is ever put anywhere. They go with him as far as the fair is heard
 * As in the game they stand about their business, and nothing here is offered */
const PLAYED = ['lute', 'pipe', 'drum', 'horn'], DANCES = ['groove', 'jig', 'whirl', 'hopak'];
E.SHAPES.pgLute = { mats: { b: '#a85f28 glaze', f: '#e2ab62', n: '#5e3416', s: 'walnut' }, parts: [['box', 's', [0, -1.6, 0], [5, 3, 1.2]], ['group', [0, -.6, .6], [15, 0, 0], [['ball', 'b', [0, -.3, 4], 3.5, { sz: 1.2 }], ['cyl', 'f', [0, 1, 4], 3.2, .8, { rot: [-90, 0, 0] }], ['ball', '#3a1d10', [0, 1.9, 4.9], .95], ['box', 'n', [0, .9, 7.2], [1.4, 1.2, 8.4]], ['box', 'n', [0, .2, 15.2], [2.3, 1.1, 2.6], { rot: [50, 0, 0] }]]]] };   // a lute stood on the table, its face to him
E.SHAPES.pgPipe = { mats: { p: '#c9a25c glaze', q: '#e8c878', s: 'walnut' }, parts: [['box', 's', [0, 0, 0], [5, 3.4, 1.6]], ['group', [0, 0, 1], [6, 18, 0], [['cyl', 'p', [0, 0, 0], .95, 13], ['cyl', 'q', [0, 0, 12.4], 1.35, 1.8], ['ball', '#5a3414', [0, .9, 5], .45], ['ball', '#5a3414', [0, .9, 7], .45], ['ball', '#5a3414', [0, .9, 9], .45]]]] };
E.SHAPES.pgDrum = { mats: { r: '#a83328', g: 'gold', s: '#f4e8cc', b: '#ecd9a4' }, parts: [['cyl', 'g', [0, 0, 0], 4.9, 1], ['cyl', 'r', [0, 0, 1], 4.5, 4.6], ['ring', 8, 4.5, ['box', '#f0dca8', [0, 0, 1], [.7, .7, 4.6], { rot: [0, 14, 0] }]], ['cyl', 'g', [0, 0, 5.6], 4.9, 1], ['cyl', 's', [0, 0, 6.5], 4.3, .4], ['cyl', 'b', [-3, .4, 7.3], .5, 6.4, { rot: [0, 84, 24] }], ['cyl', 'b', [-3, -.6, 7.5], .5, 6.4, { rot: [0, 84, -20] }]] };   // a drum with its two sticks on it
E.SHAPES.pgHorn = { mats: { h: '#efe0bc glaze', g: 'gold', s: 'walnut' }, parts: [['box', 's', [-1.6, 0, 0], [1.4, 3, 3]], ['box', 's', [2.4, 0, 0], [1.4, 3, 3.6]], ['cyl', 'g', [-6.2, 0, 4.6], .7, 1.6, { rot: [0, 104, 0] }], ['cyl', 'h', [-4.8, 0, 4.2], .8, 4, { r2: 1.3, rot: [0, 98, 0] }], ['cyl', 'h', [-1.2, 0, 3.8], 1.3, 4, { r2: 2, rot: [0, 78, 0] }], ['cyl', 'h', [2.4, 0, 4.6], 2, 3.4, { r2: 2.7, rot: [0, 56, 0] }], ['cyl', 'g', [5, 0, 6.4], 2.8, 1.2, { r2: 3.1, rot: [0, 50, 0] }]] };
// the lute on its strap: on his back, or before him as he plays (rig.luteK, 0 to 1, eased by the lute's own step), and between the two it swings round his right side, under his arm, its neck up. One thing all the way, the engine's own
// drawing of it: turned about his spine, and so that before him it is where his hands have it. (Played, it is held in the place of the engine's lute: the play's thing)
E.Humanoid.thing('pgLuteBack', { draw(w) {
  const V = E.V3, { J, o } = w, s = E.clamp(w.rig.luteK || 0, 0, 1), R = o.torsoW * .5, a = Math.PI * (1 - s), c = Math.cos(a), n = Math.sin(a), q = 2 * s - 1, strap = (f, k) => w.rod(V.add(J.shL, w.by(1.4 * f, 1, .6)), V.add(J.hipR, w.by((R + .3) * f, -.6, 1.2)), .55, '#7a4a28', k);
  if (s < .55) strap(1, 1.6); else strap(-1, .3); if (s >= 1) { E.Humanoid.things.lute.draw(w); return; }
  const H = Object.create(w), out = 1 + .45 * n; H.side = 1; H.by = (f, r, u) => w.by(f * out * c - r * q * n, f * out * n + r * q * c, u);   // (out: his side is further from the spine than his belly is)
  const at = V.lerp(J.hipC, J.shC, .36), C = V.add(at, H.by(R + 2.6, 1.3, 0)), part = v => [w.by(1, 0, 0), w.by(0, 1, 0), w.by(0, 0, 1)].map(e => V.dot(v, e));   // (part: ahead, to his right, up)
  const b = part(V.sub(V.add(J.shL, w.by(-3, -1.6, 5.5)), V.add(at, w.by(-R - 2.6, 1.3, 0)))), f = V.lerp([2.4, -8, 4], part(V.sub(J.handL, V.add(at, w.by(R + 2.6, 1.3, 0)))), s * s), l = V.lerp(V.norm([-b[0], b[1], b[2]]), V.norm(f), s);   // (its neck, by the way it looks: over his left shoulder from his back, along that arm from his belly)
  H.other = V.add(C, V.mul(V.norm(w.by(l[0] * c - l[1] * q * n, l[0] * n + l[1] * q * c, l[2])), 9)); if (s < .9) H.m = null; E.Humanoid.things.lute.draw(H); } });
/** the beats that go by in a second: the music's, or as many of his own where there is none */
const beatsNow = () => { const P = game.audio.pos; return (P.playing && P.bpm > 0 ? P.bpm : 114) / 60; };
/** is his right hand his own, but for the peg it is at: what he holds in it is seen, on a bench too */
const inRight = () => (handsOwn() || atEase()) && !handWork(1).some(A => A !== taking);
/** a note rising from where he plays */
const noteUp = (n = 1, c) => { const k = MOV_tall(game.view) * (mover.size || 1); for (let i = 0; i < n; i++) { const a = mover.facing + (Math.random() - .5) * 2.4; game.particles.add({ kind: 'text', text: '♪', x: mover.x + Math.cos(a) * 6, y: mover.y + Math.sin(a) * 6, z: mover.z + (22 + Math.random() * 6) * k, vx: Math.cos(a) * 9, vy: Math.sin(a) * 9, vz: (17 + Math.random() * 8) * k, g: 0, drag: .6, max: 1.1 + Math.random() * .4, color: c || TONES[(Math.random() * 3) | 0] }); } };   // (not words: a note)
/** one of the four, on the table's peg: cue: the engine's name for the moment each beat of it sounds; o: how it is worn and what it is (THINGS) */
const instrument = (id, peg, cue, o) => { THINGS[id] = Object.assign({ rack: 'music', peg, side: 0, seat: true, does: [id], left: 0, n: 0, since: 9, tuned: false, call: null,
  take() { this.tuned = false; yrig.luteK = 0; },
  press(m) {
    const A = m.does(id), again = !!A && id === 'horn'; this.left = again || id === 'horn' ? 0 : 8; if (A && !again) { stroke(id); return; } if (again && (A.beat === 'lift' || A.beat === 'breath' || this.since < .5)) return;   // (a horn pressed again before its call has well begun is that call)
    gest = null; gestQuit('sitDown'); this.n = 0; musicPart(id, 'soon');
    if (!m.play(id, { loop: true, begin: again ? .2 : 0, thing: this.worn, on: { [cue]: A => this.note(A), end: () => this.hush() } })) { sfx('bump'); this.hush(); } },
  hold() { if (id !== 'horn') this.left = Math.max(this.left, 2); },   // (let go of, he plays the bar out)
  step(m, dt) { if (!this.tuned) this.tuned = musicReady(id); this.left -= dt * beatsNow(); this.since += dt; const A = m.does(id); if (A && !(pressing && pressing.D === this) && this.left <= 0 && (id !== 'horn' || A.beat === 'blow')) A.finish(); if (this.goes) this.goes(!!A, dt); },   // (a call is blown out)
  note() {   // (a beat of it: its part is let in with the first, or played by itself where the music that is on has none for it)
    this.since = 0; if (id === 'horn') { this.call = musicCall(); if (fair && fair.own) hornHeard(); noteUp(3, '#ffe690'); return; }
    if (!musicPart(id, true)) musicSolo(id, this.n, 60 / (game.audio.pos.bpm || 108)); this.n++; noteUp(1); },
  hush() { musicPart(id, false); if (this.call) { this.call.stop(.12); this.call = null; } },
  quit(m) { const A = m.does(id); if (A) A.cancel(); this.hush(); } }, o); };
instrument('lute', 0, 'beat', { shape: 'pgLute', grip: 16, worn: 'pgLuteBack', state: m => (m.does('toast') ? { heldL: 'pgLuteBack' } : { heldR: 'pgLuteBack' }),   // (it stays on his back while his right hand has a mug)
  goes(on, dt) { yrig.luteK = E.approach(yrig.luteK || 0, on ? 1 : 0, dt / (on ? .24 : .3)); },   // (round to the front of him as he takes it up, and home again as his hands leave it)
  art: E.sprite(['.......kk', '......kk.', '.....k...', '..wwk....', '.wwwww...', 'wwwdww...', 'wwwwww...', '.wwww....', '..ww.....'], { k: '#5e3416', w: '#e2ab62', d: '#3a1d10' }) });
instrument('pipe', 1, 'note', { shape: 'pgPipe', grip: 17, state: m => (m.does('pipe') || !inRight() ? null : { heldR: 'pipe' }),
  art: E.sprite(['......yyy', '......yyy', '.....py..', '....pd...', '...pp....', '..pd.....', '.pp......', 'pp.......', 'p........'], { p: '#c9a25c', y: '#e8c878', d: '#5a3414' }) });
instrument('drum', 3, 'beat', { shape: 'pgDrum', grip: 17, state: m => (m.does('drum') || !inRight() ? null : { heldR: 'drum' }),
  art: E.sprite(['.b.....b.', '..b...b..', '...b.b...', '.wwwwwww.', 'ggggggggg', '.rwrrrwr.', '.rrwrwrr.', '.rrrwrrr.', '..ggggg..'], { b: '#ecd9a4', w: '#f4e8cc', g: '#d8a440', r: '#a83328' }) });
instrument('horn', 4, 'note', { shape: 'pgHorn', grip: 16, state: m => (m.does('horn') || !inRight() ? null : { heldR: 'horn' }),
  art: E.sprite(['......ggg', '.....hhgg', '....hhhhg', '...hhhh..', '..hhh....', '.hhh.....', '.hh......', 'gh.......', 'g........'], { g: '#e0a83c', h: '#efe0bc' }) });

/** where a press falls against the tune's beat: true within BEAT_NEAR seconds of one, false off it, null where no tune is */
const BEAT_NEAR = .14, onBeat = () => { const Q = tune(), u = Q.u > .5 ? 1 - Q.u : Q.u; return Q.on ? u * 60 / Q.bpm <= BEAT_NEAR : null; };
/** a stroke more, by the button, while he plays an instrument (id) or dances (null) */
function stroke(id) {
  const ok = onBeat(), S = fair.show, here = fair.own && S.here; if (id) musicFlourish(id, ok === false ? .2 : 1); else if (ok === false) sfx('bump', { vol: .6 }); if (ok === null) { noteUp(3); return; }
  S.flash = ok ? 1 : 0; S.missed = ok ? 0 : .35; if (!ok) { S.run = 0; S.k = Math.max(0, S.k - .03); return; }
  S.run++; S.strokes++; if (here) S.k = Math.min(1, S.k + (S.k < .5 ? .07 : .05)); noteUp(id ? 4 : 2, '#fff3a8'); { const [x, y, w] = beatMid(); game.particles.ring(x, y, 8 + w, 26 + w, '#ffe690', .32, mover.z); }
  if (S.run === 4) say(W('say.in_time')); if (here && (S.run % 4 === 0 || !id)) { hear('ppl_hey', .55); for (const p of fair.people) if (!p.round && Math.random() < .7) p.up = .42; } else if (here) hear('ppl_claps', .9);   // (up: they leap with it)
}
/** a sound of the people's, from where they stand: the fainter the further he is from them */
const hear = (name, vol = 1, o) => { const k = E.clamp(1.2 - Math.hypot(mover.x - 1216, mover.y - 1100) / 240, 0, 1); if (k > .05) sfx(name, Object.assign({ vol: vol * k, vary: .05 }, o)); };

const LOOKS = (outfit, hair, sleeves, colors, o) => Object.assign({ outfit, hair, sleeves, weapon: null, colors: Object.assign({ pants: '#4a4036', boot: '#3a2a20', belt: '#2a2018' }, colors) }, o);
// home: where one stands when nothing is on (all of them on the green's north half: its south half is left to other stations), and the way he faces; seat: his place before the stage; act: what he is at there (two who talk, turn about: to); stage: up on it
const GUESTS = [
  { home: [1140, 1093, .4], seat: [1158, 1086], act: 'talk', to: 1, rig: LOOKS('shirt', 'short', 'short', { skin: '#d8a47c', hair: '#6a4a2a', cloth: '#d8c088', pants: '#5a4632' }, { size: 1.02, hat: { style: 'cap', color: '#d8b050' } }) },
  { home: [1158, 1101, .4 + Math.PI], seat: [1181, 1098], act: 'talk', to: 0, rig: LOOKS('robe', 'long', 'long', { skin: '#e8c0a0', hair: '#8a4a28', cloth: '#5a7a4a', belt: '#e0c070' }) },
  { home: [1187, 1127, -.6], seat: [1203, 1080], act: 'jig', rig: LOOKS('tunic', 'spiky', 'short', { skin: '#e8b890', hair: '#d8902c', cloth: '#3f7ab8', pants: '#7a5a3a' }, { size: .76 }) },
  { home: [1268, 1105, -.35], seat: [1252, 1086], act: 'talk', to: 4, rig: LOOKS('shirt', 'bald', 'long', { skin: '#c89068', hair: '#2a2018', cloth: '#efe8dc', pants: '#5a5468', belt: '#b8483a' }, { build: 'bulky', hat: { style: 'cap', color: '#f4f0e4' } }) },
  { home: [1286, 1098, -.35 + Math.PI], seat: [1273, 1096], act: 'talk', to: 3, rig: LOOKS('coat', 'long', 'long', { skin: '#8a5a3c', hair: '#1e1814', cloth: '#c8a050', coat: '#7a3a5a', pants: '#3a3048' }) },
  { home: [1301, 1125, Math.PI], seat: [1228, 1100], act: 'wait', rig: LOOKS('coat', 'short', 'long', { skin: '#e0b088', hair: '#c8c0b0', cloth: '#8a8a94', coat: '#4a5a78', pants: '#34344a' }, { hat: { style: 'band', color: '#a83a34' } }) },
  { home: [1264, 1129, -2.7], seat: [1298, 1084], act: 'sitDown', rig: LOOKS('tunic', 'ponytail', 'short', { skin: '#e8c8a8', hair: '#3a2a20', cloth: '#b8506a', pants: '#4a3448', belt: '#e0c070' }, { size: .94 }) },
  { home: [1258, 1018, Math.PI / 2], seat: [1258, 1018], act: 'groove', stage: true, rig: LOOKS('robe', 'ponytail', 'short', { skin: '#e0a880', hair: '#1e1418', cloth: '#d84a3a', belt: '#ffd36a', pants: '#b83a30', boot: '#7a2420' }) }
];
// what they do as he makes one of the wheel's: acts: one of these each, in turn; hear: what is heard of them; come: so many of them run to him, for so long; look: they look where he points, and not at him
const ANSWERS = {
  wave: { acts: ['wave'] }, nod: { acts: ['nod'] }, beckon: { acts: ['nod'], come: 4, secs: 5 }, bow: { acts: ['bow', 'nod', 'bow'] }, point: { acts: [null, 'point', null], look: true, hear: 'ppl_ooh' }, shrug: { acts: ['shrug'] }, no: { acts: ['shrug', 'no', 'nod'] },
  handsUp: { acts: ['handsUp', 'shrug', 'handsUp'], hear: 'ppl_ooh' }, salute: { acts: ['salute'] }, help: { acts: ['help', 'shrug'], come: 3, secs: 6, hear: 'ppl_ooh' }, toast: { acts: ['toast'], hear: 'ppl_cheer' }, talk: { acts: ['attend'], come: 5, secs: 9 },
  joy: { acts: ['joy', 'pump', 'applaud'], hear: 'ppl_cheer' }, pump: { acts: ['pump', 'applaud'], hear: 'ppl_cheer' }, laugh: { acts: ['laugh'], hear: 'ppl_laugh' }, applaud: { acts: ['applaud'], hear: 'claps' }, anger: { acts: ['cower', 'handsUp', 'shrug'], hear: 'ppl_ooh' },
  grief: { acts: ['feelFor', 'feelFor', 'nod'], hear: 'ppl_aww', come: 1, secs: 4 }, despair: { acts: ['feelFor'], hear: 'ppl_aww', come: 2, secs: 4 }, cower: { acts: ['shrug', 'point', 'attend'], hear: 'ppl_aww' }, pray: { acts: ['feelFor', 'pray', 'feelFor'] }, wait: { acts: ['shrug', 'wait'] },
  kneel: { acts: ['bow', 'applaud'] }, hips: { acts: ['nod', 'wave'] }, kneeSlide: { acts: ['joy', 'applaud', 'pump'], hear: 'ppl_cheer' }, sitDown: { acts: [null, 'wave', null] }
};
/** the fair's people as the yard opens, and the show they are given */
function peopleEnter() {
  fair.people = GUESTS.map((G, i) => ({ G, i, x: G.home[0], y: G.home[1], z: G.stage ? STAGE.h : 0, r: 4.5, h: 32 * (G.rig.size || 1), step: 3, vz: 0, vx: 0, vy: 0, facing: G.home[2], rig: new E.Humanoid(Object.assign({ seed: 700 + i }, G.rig)), act: null, ans: null, near: 0, going: false, look: null, lookT: 0, hey: 0, says: 0, words: i, bumps: 0, due: 0, up: 0, stuck: 0, least: 1e9, thru: false, side: 0, sideT: 0, stay: 0, blows: 0, turn: i % 2, keen: (i * 37 % 17) / 17 * .22 - .11, round: null }));
  fair.her = fair.people.find(p => p.G.stage); fair.show = { k: 0, on: 0, idle: 9, what: null, kinds: [], run: 0, strokes: 0, best: 0, encores: 0, flash: 0, missed: 0, here: false, beat: -1, last: 0, since: 99, ringK: 0 }; fair.lean = 0; fair.leans = false; fair.made = null; fair.flowers = []; fair.n = 0; fair.hear = null; fair.push = 0; fair.sky = skyNew();
  for (const p of fair.people) { p.horn = { on: { note: () => { if (p.blows++ % 2 === 0 && !doing()) musicCall(E.clamp(1.1 - Math.hypot(mover.x - p.x, mover.y - p.y) / 200, 0, .45)); } } }; guestPose(p, 0); }   // (the one who blows a horn in the parade: a soft call in tune, every other time)
}
/** the dance for two while they are at it (E.together's action), or null: no longer once they have let go of each other, as they step back and bow */
const two = () => { const R = fair && fair.her && fair.her.round; return R && !R.done && !R.parted && R.beat !== 'part' ? R : null; };
/** what he performs now: an instrument's or a dance's name, 'round' (with her), or null */
const doing = () => (two() ? 'round' : PLAYED.find(n => mover.does(n)) || DANCES.find(n => mover.does(n)) || null);
/** the middle of what the beat goes round: his feet, or the ring the two of them dance in */
const beatMid = () => { const p = two() ? fair.her : mover; return [(mover.x + p.x) / 2, (mover.y + p.y) / 2, p === mover ? 0 : 7 * bigness()]; };   // ([x, y, how much wider the ring is])
const onStage = b => b.z > STAGE.h - 1.5 && inCells({ c0: STAGE.c0 - 1, r0: STAGE.r0, c1: STAGE.c1, r1: STAGE.r1 }, b);
/** one of the people begins a thing: a gesture of the engine's, on his own body; what he was at gives way, but that somebody who sits on the grass gets up first (false until he has) */
function guestDoes(p, name, o) {
  const A = p.act; if (A && !A.done) { if (A.name === name) return true; if (A.name === 'sitDown' || A.name === 'pray') { A.finish(); return false; } A.cancel(); }
  p.act = name ? new E.Action(name, Object.assign({ body: p }, o)) : null; return true;
}
/** how high one of them leaps at a shout */
const hopOf = p => (p.up > 0 && !p.going ? 5 * Math.sin(Math.PI * (1 - p.up / .42)) * (p.rig.o.size || 1) : 0);
/** his figure, or her in the dance for two: as he goes, by what he is at */
function guestPose(p, dt) {
  const st = { x: p.x, y: p.y, z: p.z + hopOf(p), vx: p.vx, vy: p.vy, facing: p.facing, gait: true, frame: true }; if (p.look && !p.round) st.lookAt = p.look; if (p.wet > .05) st.wet = Math.min(1, p.wet); if (p.lamp > .05) { st.heldR = 'lantern'; st.carryHigh = ease(p.lamp) * .8; }
  if (p.vz && p.z > p.floor + 1.5) { st.air = true; st.vz = p.vz; }   // (off a step, or up one)
  if (p.round) p.rig.update(dt, p.round.otherState({ gait: true, frame: true })); else if (p.act && p.act.update(dt)) p.rig.update(dt, p.act.rigState(st)); else { p.act = null; p.rig.update(dt, st); }
}
/** he has made one of the wheel's: they answer, each a moment after another */
function answer(id) {
  const Q = ANSWERS[id], S = fair.show; if (!Q) return; const bows = id === 'bow' && S.since < 5 && S.last > .25, acts = bows ? ['applaud', 'joy', 'applaud', 'pump'] : Q.acts, N = fair.people.filter(p => !p.round && Math.hypot(p.x - mover.x, p.y - mover.y) < 190).sort((a, b) => Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y));
  N.forEach((p, n) => { p.ans = { name: acts[n % acts.length], t: .28 + .1 * n + Math.random() * .14 }; p.lookT = 2.6; p.look = Q.look ? { x: mover.x + Math.cos(mover.facing) * 90, y: mover.y + Math.sin(mover.facing) * 90, z: 30 } : null; if (Q.come && n < Q.come && !p.G.stage) { p.near = Q.secs; p.at = n; } });
  if (N.length && (Q.hear || bows)) fair.hear = { name: bows ? 'ppl_cheer' : Q.hear, t: .42, n: Q.hear === 'claps' ? 7 : 1 }; fair.answered = (fair.answered || 0) + (N.length ? 1 : 0);
}
/** the horn: whoever hears it turns to him and throws his arms up */
function hornHeard() { const S = fair.show; for (const p of fair.people) if (!p.round) { p.lookT = 2; p.look = null; p.ans = { name: p.i % 3 ? 'pump' : 'joy', t: 1.05 + Math.random() * .2 }; } fair.hear = { name: 'ppl_cheer', t: 1.1, n: 1 }; if (S.here) S.k = Math.min(1, S.k + .1); }
/** how much further off they stand from one who is bigger than a man */
const bigness = () => Math.max(1, .8 * (mover.size || 1));
/** a show on the grass: nobody stands before him as the camera looks, so that he and what he plays are seen. [x, y] for one of them: where he stands, or, near and before him, a step or two to the side of that */
function aside(p) {
  const c = toCamera(), x = p.x - mover.x, y = p.y - mover.y, on = x * Math.cos(c) + y * Math.sin(c), off = y * Math.cos(c) - x * Math.sin(c), k = bigness(); if (on < 3 || on > 48 * k || Math.abs(off) > 21 * k) return [p.x, p.y];
  const to = 30 * k * (Math.abs(off) < 1 ? (p.i % 2 ? 1 : -1) : Math.sign(off)), go = Math.max(on, 14 * k); return [mover.x + Math.cos(c) * go - Math.sin(c) * to, mover.y + Math.sin(c) * go + Math.cos(c) * to];
}
/** where one of them is to be now: [x, y, the way he faces there or null for him, how fast], and what he is at once he is there. still: as in the game */
function guestPlan(p, still) {
  const G = p.G, S = fair.show, K = S.k + p.keen, home = [...G.home, 40], dance = DANCES.includes(S.what) ? S.what : 'groove';
  if (still) return [home, G.act]; if (p.stay > 0) return [[p.x, p.y, null, 40], 'attend']; const W = skyPlan(p); if (W) return W;
  if (p.near > 0) { const a = toCamera() + Math.PI + [-1.2, 1.2, 0, -2.1, 2.1][p.at % 5], R = 21 * bigness(); return [[mover.x + Math.cos(a) * R, mover.y + Math.sin(a) * R, null, 96], 'attend']; }   // (behind him and to his sides, as the camera looks: nobody stands before him)
  if (S.on > 0 || S.idle < 2.4) {   // (a show is on, or has only just been)
    const up = onStage(mover), k = 26 * bigness(), by = !G.stage || !doing() || !up ? G.home[0] : 1288 - mover.x > k / 2 && (p.x >= mover.x || mover.x < G.home[0] - 14) ? E.clamp(mover.x + k, G.home[0], 1288) : mover.x - k;   // (by: she keeps beside him on the boards, on the side she is on where that has the room)
    const at = G.stage ? [by, G.home[1], up ? Math.PI / 2 : null, 40] : up ? [...G.seat, null, 62] : [...aside(p), null, 44], sat = !up && !G.stage && p.i % 2 === 0 && mover.does('sitDown') && K < .72;   // (sat: he plays on the grass, and some of them sit there and listen till it takes them off their feet)
    return [at, G.stage || (K > .72 && S.on) ? (p.i % 3 === 2 ? 'jig' : dance) : sat ? 'sitDown' : K > .32 && S.on ? 'clapAlong' : 'swayAlong'];
  }
  if (mover.does('sitDown') && !G.stage && p.i % 2 === 0 && Math.hypot(p.x - mover.x, p.y - mover.y) < 90) return [[p.x, p.y, null, 40], 'sitDown'];
  return [home, G.act === 'talk' && p.turn !== G.to % 2 ? 'attend' : G.stage ? (tune().on ? 'swayAlong' : 'wait') : G.act];
}
/** the way to go for the way a: that, or round what stands there, by the side begun on, for as long as it is in the way */
function wayRound(p, a, dt) {
  const open = b => !map.collide({ x: p.x + Math.cos(b) * 9, y: p.y + Math.sin(b) * 9, z: p.z, r: p.r, h: p.h, step: p.step }); if (open(a)) { if ((p.sideT -= dt) <= 0) p.side = 0; return a; }
  p.sideT = .7; for (const s of p.side ? [p.side, -p.side] : [1, -1]) for (const q of [.4, .8, 1.2, 1.6, 2]) if (open(a + s * q)) { p.side = s; return a + s * q; } return a;
}
const TIMES = ['hey', 'near', 'up', 'stay'];
/** one of them, a step: on his way to where he is to be, or there and at it; and what he answers */
function guestStep(p, dt, still) {
  const S = fair.show, me = mover, d0 = Math.hypot(me.x - p.x, me.y - p.y); for (const k of TIMES) p[k] = Math.max(0, p[k] - dt); if ((p.lookT -= dt) <= 0) p.look = null; if (!S.here) p.near = 0;   // (they go with him as far as the fair is heard, and turn back there)
  if (p.round) { if (!p.round.done) return; p.round = p.act = null; p.vx = p.vy = 0; p.stay = .4; }   // (they have parted: she stands a moment before she goes home)
  const [[x, y, way, pace], act] = guestPlan(p, still), dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy), sits = p.act && !p.act.done && (p.act.name === 'sitDown' || p.act.name === 'pray'), far = d > (p.going ? 2.5 : 8), march = fair.sky.band.includes(p);
  if (p.ans && (p.ans.t -= dt) <= 0) { if (p.ans.name === null || guestDoes(p, p.ans.name)) { p.busy = p.ans.name; p.ans = null; } }   // (one who sits gets up first)
  if (p.busy && (!p.act || p.act.done || p.act.name !== p.busy || (E.ACTIONS[p.busy].loop === true && p.act.t > 2.6))) { if (p.act && !p.act.done && p.act.name === p.busy) p.act.finish(); if (!p.act || p.act.done || p.act.name !== p.busy) p.busy = null; }
  p.going = far && !(sits && !guestDoes(p, null)); let vx = 0, vy = 0; const flies = p.vz !== 0, low = flies ? p.z + 1 : p.z + p.step;   // (low: the highest floor he may be on, from where he is)
  if (p.going) {
    const sp = Math.min(pace, d * 6 + 8), a0 = Math.atan2(dy, dx), step = map.groundAt(p.x + Math.cos(a0) * 8, p.y + Math.sin(a0) * 8, 0, p.z + 14) - p.z, up = !flies && step > 8 && map.groundAt(x, y, 0, p.z + 14) > p.z + 6;   // (a step as high as the stage, and up there he is to be: a leap. The ramp is none)
    if (up) { p.vz = Math.sqrt(1040 * (step + 5)); p.z += .2; } const a = up || p.vz || p.thru ? a0 : wayRound(p, a0, dt); vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
    if (d < p.least - .5) { p.least = d; p.stuck = 0; } else if ((p.stuck += dt) > 1.6) { p.thru = true; p.stuck = 0; }   // (no nearer for so long: he goes through whatever it is, rather than walk on the spot)
    if (!p.busy) { if (march) guestDoes(p, act, act === 'horn' ? p.horn : undefined); else if (p.act) guestDoes(p, null); }   // (they play and clap as they march)
  } else { p.least = 1e9; p.stuck = 0; p.thru = false; }
  const U = fair.sky.under, roof = U.indexOf(p) >= 0 && U.indexOf(p) < 3;   // (who stands under the umbrella with him, close, and is not crowded out from there)
  for (const q of fair.people) if (q !== p && !(roof && U.indexOf(q) > 2)) { const ex = p.x - q.x, ey = p.y - q.y, e = Math.hypot(ex, ey); if (e < 11 && e > .01 && Math.abs(p.z - q.z) < 8 && !q.round) { const k = (11 - e) * 5; vx += ex / e * k; vy += ey / e * k; } }   // (room for each)
  const off = (roof ? 8 : 12) * bigness(); if (!still && d0 < off && d0 > .01 && Math.abs(me.z - p.z) < 14) { const k = (off - d0) * 6; vx += (p.x - me.x) / d0 * k; vy += (p.y - me.y) / d0 * k; }
  if (vx || vy) {
    const X = p.x, Y = p.y; p.x += vx * dt; p.y += vy * dt; if (!p.thru) map.collide(p); const q = Math.hypot(p.x - X, p.y - Y), most = 200 * dt; if (q > most) { p.x = X + (p.x - X) * most / q; p.y = Y + (p.y - Y) * most / q; } if (p.going && q < 5 * dt) p.stuck += dt * 2;   // (what he stood in lets him out at a run, not in one step; and held where he is by it, he has had enough of that three times as soon)
  }
  p.vx = p.going ? vx : 0; p.vy = p.going ? vy : 0; const floor = p.floor = map.groundAt(p.x, p.y, 3, low); if (p.vz > 0 || p.z > floor + .1) { p.vz -= 520 * dt; p.z += p.vz * dt; if (p.vz <= 0 && p.z <= floor) { p.z = floor; p.vz = 0; } } else { p.vz = 0; p.z = E.approach(p.z, floor, dt * 90); }
  const to = p.going ? Math.atan2(vy, vx) : p.lookT > 0 && !p.look && d0 < 190 ? Math.atan2(me.y - p.y, me.x - p.x) : p.look ? Math.atan2(p.look.y - p.y, p.look.x - p.x) : way === null || way === undefined ? Math.atan2(me.y - p.y, me.x - p.x) : way; if (!sits || p.lookT <= 0) p.facing = E.approachAng(p.facing, to, dt * (p.going ? 9 : 5));
  if (!p.going && !p.busy) { if (p.G.act === 'jig' && act === 'jig' && !S.on && !still) guestDoes(p, (yt * .37 + p.i) % 1 < .6 ? 'jig' : 'swayAlong'); else guestDoes(p, act, act === 'horn' ? p.horn : act === 'swayAlong' && p.i & 1 ? { begin: 1 } : undefined); }
}
/* THE PICTURE OF IT  In most views his audience is below the picture while he stands on the stage. So while he performs there, and for as long as they clap after it, the camera leans toward the green, eased (fair.lean, 0 to 1): so far that
 *   their places are in the picture, feet and all, over the band at the foot of the screen, and no further than leaves him in it, head and all; not at all where the screen is tall enough. The yard has no other use for game.cam.offset
 *   (the sheet's four views have cameras of their own) */
const SEATS = GUESTS.filter(G => !G.stage).map(G => G.seat);
/** how far that is now, in pixels of the screen: [to the right, up is below 0] */
function leanTo() {
  const v = game.view, W = game.screen.W, H = game.screen.H, F = UI.frame, o = v.p(mover.x, mover.y, 16 + Math.max(0, mover.z) * .6), P = SEATS.map(q => v.p(q[0], q[1])), X = P.map(q => q[0] - o[0] + W / 2), foot = Math.max(...P.map(q => q[1])) - o[1] + H / 2 + 3, l = F.l + 12, r = W - F.r - 12, a = Math.min(...X), b = Math.max(...X);
  const head = v.p(mover.x, mover.y, mover.z)[1] - o[1] + H / 2 + E.charView(v).bz * 35 * (mover.size || 1), up = Math.min(0, Math.max(H - F.b - (byTouch() ? 6 : 26) - foot, F.t + 12 - head)), side = a < l && b > r ? (l + r - a - b) / 2 : a < l ? l - a : b > r ? r - b : 0;
  return [E.clamp(side, l + 30 - W / 2, r - 30 - W / 2), up];
}
function leanStep(dt) {
  const F = fair, S = F.show, on = !!F.own && onStage(mover) && (S.on > 0 || S.since < 3) && !TOOLS.sheet; F.lean = E.approach(F.lean, on ? 1 : 0, dt * (on ? 1.1 : 1.3)); if (!(F.lean > 0)) { leanOff(); return; }
  const q = leanTo(), k = ease(F.lean); F.leans = true; game.cam.offset = [q[0] * k, q[1] * k];
}
function leanOff() { if (fair && fair.leans) { game.cam.offset = null; fair.leans = false; fair.lean = 0; } }
/** the show, a step: what he does, how they like it, and when it is over */
function showStep(dt) {
  const S = fair.show, now = fair.own ? doing() : null; S.here = inCells(EARSHOT, mover); S.flash = Math.max(0, S.flash - dt * 2.4); S.missed = Math.max(0, S.missed - dt); S.since += dt; S.ringK = E.approach(S.ringK, now && tune().on && !(now === 'round' && two().beat === 'meet') ? 1 : 0, dt * 4);
  if (now && S.here) {
    if (now !== S.what && now !== 'horn') { S.what = now; if (!S.kinds.includes(now)) { S.kinds.push(now); if (S.kinds.length > 1) S.k = Math.min(1, S.k + .1); } }
    S.on += dt; S.idle = 0; S.k = Math.min(1, S.k + dt * (onStage(mover) ? .05 : .026) * (S.k < .5 ? 1 : .3)); S.best = Math.max(S.best, S.k);
    if (S.k >= 1) { S.k = .55; S.encores++; encore(); }
  } else if (S.on) { if ((S.idle += dt) > .7) { S.last = S.best; S.since = 0; if (S.on > 2.5) thanks(S.best); Object.assign(S, { on: 0, best: 0, what: null, kinds: [], run: 0 }); } }
  else { S.idle += dt; S.k = Math.max(0, S.k - dt * .12); }
  const Q = tune(); if (!Q.on) return; const next = Math.floor(Q.beat + Q.u + .32);   // (their claps are laid on the music's own clock, a third of a beat ahead, as its notes are: so they are heard with it on any device)
  if (next !== S.beat) { S.beat = next; const n = fair.people.filter(p => p.act && !p.act.done && p.act.name === 'clapAlong').length; if (n > 1) hear('ppl_claps', .3 + .1 * n, { step: next * 4 }); if (S.on && S.k > .6 && next % 16 === 0) hear('ppl_hey', .4, { step: next * 4 }); }
}
/** it is over: they clap as much as it was worth */
function thanks(k) {
  const acts = k > .8 ? ['joy', 'applaud', 'pump', 'applaud'] : k > .4 ? ['applaud'] : ['nod', 'applaud', 'nod']; for (const p of fair.people) if (!p.round) { p.ans = { name: acts[p.i % acts.length], t: .1 + Math.random() * .3 }; p.lookT = 3; }
  if (k > .4) hear('ppl_cheer', .5 + .5 * k); fair.hear = { name: 'claps', t: .25, n: k > .4 ? 8 : 3 }; if (k > .4) for (let i = 0; i < Math.round(k * 5); i++) flower(i);
}
/** the best there is: they shout for more, and it rains paper */
function encore() {
  say(W('say.encore')); hear('ppl_cheer', 1); sfx('secret', { vol: .5 }); shake(1); for (let i = 0; i < 6; i++) flower(i);
  for (const p of fair.people) if (!p.round) { p.ans = { name: ['joy', 'pump', 'joy', 'help'][p.i % 4], t: Math.random() * .25 }; if (p.i % 2 === 0) p.cry = 1.5; }
  for (let i = 0; i < 46; i++) game.particles.add({ kind: 'bit', x: mover.x + (Math.random() - .5) * 90, y: mover.y + (Math.random() - .5) * 60, z: mover.z + (48 + Math.random() * 30) * MOV_tall(game.view), vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, vz: 6 + Math.random() * 20, g: 34, drag: 2.2, max: 1.8 + Math.random() * 1.2, size: 1 + (i & 1), color: FLAGS[i % 5] });
}
/** a flower thrown to him, out of the crowd */
function flower(i) { const p = fair.people[i % 7], a = Math.random() * 6.3, x = mover.x + Math.cos(a) * (9 + Math.random() * 12), y = mover.y + Math.sin(a) * (7 + Math.random() * 9), t = .8 + Math.random() * .25, z = map.groundAt(x, y, 0, mover.z + 2); fair.flowers.push({ x: p.x, y: p.y, z: p.z + 22, vx: (x - p.x) / t, vy: (y - p.y) / t, vz: (z - p.z - 22) / t + 110 * t, to: z, t: 0, w: -.1 * i, c: ['#ff6a8a', '#ffd84a', '#ffffff', '#c08aff'][i % 4] }); }
/** the dance on: the next of the four his body has, from where he is in them */
function danceOn() { const L = DANCES.filter(canMake), on = L.findIndex(n => mover.does(n)); startGesture(L[(on + 1) % L.length]); }
/** with her, hand in hand: in the middle of the boards, with room for it. What he held up is down first, but for the lantern's dusk: that they may dance in */
function danceWith(p) {
  const x = E.clamp((mover.x + p.x) / 2, (STAGE.c0 + 1.4) * T, (STAGE.c1 - .4) * T), y = E.clamp((mover.y + p.y) / 2, (STAGE.r0 + 1.5) * T, (STAGE.r1 - .3) * T); playQuit(); gestQuit(); gest = null; if (blade.busy) blade.cancel(); bladeStep(true); if (p.act) p.act.cancel(); p.act = null;
  const R = E.together(mover, p, 'round', Object.assign({ at: [x, y] }, person(yrig) ? null : { gap: 19 })); if (!R) { sfx('bump'); return; } const D = THINGS[readied()]; if (D && D.up && readied() !== 'lantern') D.up = false;
  p.round = R; p.ans = p.busy = null; p.vz = 0; fair.push = 0; say(W('say.dance_with')); hear('ppl_cheer', .5);
}
/** they let go of each other's hands, wherever in the dance they are: a step back each, face to face, and a bow (the engine's own parting, at once: its section 29). By the stick (bows: false) he is off at once, and she bows to him alone.
 *  Asked before they have come together, it is only called off */
function danceEnds(bows) { const p = fair.her, R = two(); fair.push = 0; if (!R) return; p.ans = p.busy = null; R.finish(true); if (!bows && !R.done) R.part(); }
/** put elsewhere, or as in the game: the dance for two is over at once, for both */
const partNow = () => { const p = fair && fair.her, R = p && p.round; if (R) { p.round = p.act = null; if (!R.done) R.cancel(); } };
const FLOOR = { x: 0, y: 0, z: STAGE.h };   // (the boards under him, for the use button: after anything else that is there)
/** may he dance: a person with his hands free, or any other on his feet with nothing on */
const mayDance = free => (person(yrig) ? free || DANCES.some(n => mover.does(n)) : mover.onGround && !mover.action && !blade.busy && !guard) && !mover.seated && !mover.holding;
station('fair', 'crowd', { sign: [1216, 1130, 42, 3 * T], spot: [1216, 1106, 0, Math.PI / 2], howto: 3,
  enter() { peopleEnter(); useHow.set(FLOOR, { kind: 'floor', range: 40, arc: Math.PI, id: () => (DANCES.some(n => mover.does(n)) ? 'dance_next' : 'dance'), word: 'dance' }); useHow.set(fair.her, { kind: 'person', range: 15, id: () => (two() ? 'dance_part' : 'dance_with'), word: () => (two() ? 'let_go' : 'dance') }); },
  reset: partNow, turned: partNow,
  sleep() { for (const p of fair.people) { p.ans = p.busy = null; p.near = 0; } fair.show.on = 0; leanOff(); if (this.plate) this.plate[5] = false; },
  step(dt, I) {
    const F = fair, S = F.show, R = F.her.round, dances = R ? !!two() && R.beat !== 'meet' : DANCES.some(n => mover.does(n)); showStep(dt); leanStep(dt); if (this.plate) this.plate[5] = S.on > 0 || S.since < 3; FLOOR.x = mover.x; FLOOR.y = mover.y; FLOOR.z = mover.z;
    if (dances && I.pressed('attack')) { stroke(null); I.suppress('attack'); }   // (while he dances the button is a stroke, and draws nothing)
    if (R && !R.done && !R.parted) { const m = I.move(); F.push = Math.hypot(m[0], m[1]) > .6 ? F.push + dt : 0; if (F.push > .22 || I.pressed('jump')) { if (two()) danceEnds(false); else R.part(); } }   // (the stick lets go of her at once, and out of his own bow too)
    const g = gest ? gest.id : gestOn(); if (g !== F.made) { F.made = g; if (g && !DANCES.includes(g)) answer(g); }
    if (F.hear && (F.hear.t -= dt) <= 0) { const H = F.hear; hear(H.name === 'claps' ? 'ppl_claps' : H.name, .8); if (--H.n > 0) H.t = .13 + Math.random() * .1; else F.hear = null; }
    this.folk(dt, false);
  },
  still(dt) { const S = fair.show; S.on = 0; S.k = 0; fair.hear = null; leanOff(); this.folk(dt, true); },
  folk(dt, still) {
    const F = fair; F.n++; F.talkT = (F.talkT || 0) + dt; if (F.talkT > 5.2) { F.talkT = 0; for (const p of F.people) p.turn = 1 - p.turn; }
    for (const p of F.people) { guestStep(p, dt, still); p.due += dt; p.cry = Math.max(0, (p.cry || 0) - dt); if ((p.i + F.n) % (Math.hypot(p.x - PGH.x, p.y - PGH.y) < 300 ? 2 : 10)) continue; if (!p.round) guestPose(p, p.due); p.due = 0; if (!p.round) feel(p.rig, null, .3); }   // (their figures go by twos, every other step; far from him every tenth. By how far, not by what is on the screen: a session replays the same undrawn)
    for (const q of F.flowers) { if ((q.w += dt) < 0) continue; if (q.z > q.to || q.vz > 0) { q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.vz -= 220 * dt; if (q.z <= q.to && q.vz < 0) { q.z = q.to; } } else q.t += dt; } if (F.flowers.length && F.flowers[0].t > 9) F.flowers.shift();
  },
  after(dt) {
    const F = fair, R = F.her.round; if (R) { if (R.parted) R.update(dt); if (!R.done) guestPose(F.her, dt); }   // (parted: he has gone, and her half of it is still to do)
    for (const p of F.people) if (!p.round && !p.near && !F.sky.under.includes(p) && !F.sky.band.includes(p) && mover.bump(p)) {   // (whoever has come to him, or goes with him, does not mind)
      p.bumps++; p.hey = 1.5; p.says = p.words++ % CROWD.says; p.rig.react('hurt', { from: E.angDiff(p.facing, Math.atan2(mover.y - p.y, mover.x - p.x)), k: .45 }); sfx('bump'); }
  },
  busy: () => !!fair.her && !!fair.her.round,
  held: () => (two() ? fair.her : null), strikes: () => (two() ? two().beat !== 'meet' : DANCES.some(n => mover.does(n))) ? 'hey' : null,
  how: () => (fair.show.strokes > 3 ? null : two() || DANCES.some(n => mover.does(n)) ? 'howto.yard.stage.2' : PLAYED.some(n => mover.does(n)) ? 'howto.yard.music.2' : null),   // (over the prompt till he has the way of it)
  usable(out, free) { if (!onStage(mover) || !mayDance(free)) return; out.push(FLOOR); if (Math.abs(fair.her.z - mover.z) < 3) out.push(fair.her); },
  use(t) { if (t === FLOOR) { danceOn(); return true; } if (t !== fair.her) return false; if (two()) danceEnds(true); else if (!t.round) goDo(() => [t.x, t.y], b => Math.hypot(b.x - t.x, b.y - t.y) < 26, () => danceWith(t)); return true; },
  people: () => fair.people, notice: () => fair.people,
  state: () => (person(yrig) && !blade.state && !guard && !coil.on && !mover.lock && fair.people.some(p => Math.hypot(p.x - mover.x, p.y - mover.y) < 34) ? { sheathe: true } : null),   // (among people the sword is at his hip)
  words() { const R = !!two(), n = !R && DANCES.find(q => mover.does(q)), P = PLAYED.find(q => mover.does(q)); flag(R || !!n, 'dancing', R || n ? W('now.dancing') : ''); flag(!!P, 'playing', P ? W('now.playing') : ''); },
  draw(r) {
    const F = fair, S = F.show, up = MOV_tall(r.view), live = PS.version === 'new';
    for (const p of F.people) { if (!r.visible(p.x, p.y, p.z, 40, 40, 50)) continue; if (live && S.on > 0) { const q = r.w(p.x, p.y, p.z), k = r.view.scale; HIM.push([q[0] - 5 * k, q[1] - 26 * k, q[0] + 5 * k, q[1]]); }   // (a move's word stands clear of his audience too: wordDraw)
      const g0 = map.groundAt(p.x, p.y, 3, p.z + 1); r.shadow(p.x, p.y, 4.5 * (p.rig.o.size || 1), .4, undefined, g0); r.actor(p.x, p.y, p.z + hopOf(p) * up, (g, ox, oy) => p.rig.draw(g, ox, oy, r.view), p.round ? { xray: HERO_XRAY } : undefined); }   // (hand in hand they are as one: neither shows through the other, both show through who stands before them)
    for (const q of F.flowers) if (q.w >= 0 && (q.t < 7.5 || Math.floor(q.t * 8) % 2)) r.queue(q.x, q.y, q.z, g => { const a = r.w(q.x, q.y, q.z), x = Math.round(a[0]), y = Math.round(a[1]); px.rect(g, x, y - 2, 1, 3, '#2f7a3a'); px.dot(g, x + 1, y - 1, '#48a850'); px.rect(g, x - 2, y - 5, 5, 3, '#2a1420'); px.rect(g, x - 1, y - 6, 3, 5, '#2a1420'); px.rect(g, x - 1, y - 4, 3, 1, q.c); px.rect(g, x, y - 5, 1, 3, q.c); px.dot(g, x, y - 4, '#8a4a10'); }, { bias: .02 });
    if (!live) return;
    if (S.ringK > .02 && !UI.hideHud) { const u = tune().u, [X, Y, w] = beatMid(), R = (8 + 12 * (1 - u)) * Math.max(.7, mover.size || 1) + w, z = mover.z + .3, hit = S.flash > .3, c = S.missed > 0 ? '#8a7aa8' : u < .14 || hit ? '#fffbe0' : '#ffd36a', n = 30, at = i => [X + Math.cos(i / n * Math.PI * 2) * R, Y + Math.sin(i / n * Math.PI * 2) * R];   // (the beat: a ring that closes on him, and is at his feet when it is time)
      for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1); r.queue((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z, g => { const p = r.w(a[0], a[1], z), q = r.w(b[0], b[1], z); px.blend(g, S.ringK * (.35 + .65 * u), 'normal', () => { px.line(g, p[0], p[1] + 1, q[0], q[1] + 1, '#5a3620'); px.line(g, p[0], p[1], q[0], q[1], c, hit ? 2 : 1); }); }, { noInfo: true, bias: .5 }); } }   // (a piece of it at a time, each over the board it lies on)
    for (const p of F.people) if (p.hey > 0 || p.cry > 0) r.textAt(p.x, p.y, p.z + 42 * up * (p.rig.o.size || 1), p.hey > 0 ? W('street.hey_' + (p.says + 1)) : W('fair.cry_' + (1 + (p.i >> 1) % 3)), p.hey > 0 ? '#ffffff' : '#ffe690');
  },
  info: () => ({ people: fair.people.map(p => ({ x: p.x, y: p.y, z: p.z, going: p.going, act: p.act && !p.act.done ? p.act.name : null, near: p.near, lamp: p.lamp || 0, size: p.rig.o.size || 1, bumps: p.bumps, facing: p.facing, round: !!p.round && !!two(), parts: !!p.round && !two(), wet: p.wet || 0 })), her: fair.people.indexOf(fair.her), show: Object.assign({}, fair.show, { kinds: fair.show.kinds.slice() }), doing: doing(), lean: fair.leans ? game.cam.offset.slice() : null, sign: !STATIONS.find(s => s.id === 'crowd').plate[5], flowers: fair.flowers.length, answered: fair.answered || 0, answers: Object.keys(ANSWERS) }) });
/* THE STAND  what is held high: a lantern, a flag and an umbrella in a rack beside the way in (RACKS.stand). In his hand they hang at his side; the attack button holds one up over his head, and takes it down again, at whatever pace he goes.
 *   Up, at the fair, each has what it is for (fair.sky, each 0 to 1, eased; skyStep):
 *     the lantern     dusk: the light goes (the game's own ambient), the footlights, the boards and small lamps among the flags shine, fireflies come out of the green, and everybody lights a lantern of his own
 *     the flag        a wind gets up in the flags, and the people fall in behind him, in a line where there is ground for one (lineBehind), and go where he goes (sky.trail), up on the stage too, as far as the fair goes: one drums and one
 *                     blows a horn as they march, and the rest clap over their heads
 *     the umbrella    rain: there is room under it for three, who come running, and round them stand the rest, their arms over their heads, and get wet
 *   Down again, or away from the fair, it is over: they walk home. The dance for two has both his hands: what he holds is out of them for as long, and of the three the lantern's dusk alone stays, for them to dance in */
RACKS.stand = { at: [1052, 1004, 0], facing: 0, shape: 'pgStand', pegs: [-15, 0, 15].map(x => [x, 1.6, 2.6]) };
E.SHAPES.pgStand = { foot: [-24, -5, 24, 5], mats: { w: 'oak', d: 'walnut' }, parts: [['box', 'w', [0, 0, 0], [46, 9, 2.6]], ['mirror', 'x', ['box', 'd', [22, -2.6, 0], [2.4, 2.4, 25]]], ['box', 'd', [0, -2.6, 21], [46, 2, 2.4]], ['box', 'd', [0, -2.6, 10], [46, 1.6, 1.8]], ['row', 4, [15, 0, 0], ['box', 'd', [0, -1.4, 21.4], [1.2, 2.6, 1.4]]]] };
E.SHAPES.pgLantern = { mats: { i: 'iron', g: { color: '#ffc860', glow: 1 } }, parts: [['cyl', 'walnut', [0, 0, 0], .7, 19], ['box', 'walnut', [1.6, 0, 18], [4.6, 1, 1]], ['cyl', 'i', [3, 0, 15.6], 1.1, 1.9, { r2: .5 }], ['cyl', 'g', [3, 0, 12], 1.9, 3.7], ['cyl', 'i', [3, 0, 11.2], 2.2, .9]] };
E.SHAPES.pgFlagFurled = { mats: { w: 'birch', c: '#c8452f cloth fold=2', g: 'gold' }, parts: [['cyl', 'w', [0, 0, 0], .8, 25], ['cyl', 'c', [0, 0, 11], 2, 11.6, { r2: 1.2 }], ['cyl', 'g', [0, 0, 16], 1.95, .8], ['ball', 'g', [0, 0, 26], 1.3]] };
E.SHAPES.pgUmbrellaShut = { mats: { w: 'walnut', c: '#c8404a cloth fold=2', p: '#f2e6d0' }, parts: [['cyl', 'w', [0, 0, 0], .6, 20], ['cyl', 'c', [0, 0, 4], .8, 13, { r2: 2.1 }], ['cyl', 'p', [0, 0, 8.6], 1.6, 1.4, { r2: 1.8 }], ['ball', 'gold', [0, 0, 20.4], .8]] };
// the umbrella shut: a stick down from his hand, its cloth rolled round it
E.Humanoid.thing('pgUmbrellaShut', { draw(w) { const V = E.V3, h = w.hand, d = V.norm(w.by(.22, 0, -1)), at = q => V.add(h, V.mul(d, q)); w.rod(at(-2), V.add(at(-2.6), w.by(1.2, 0, 0)), .6, '#7a4e2a', .2); w.rod(at(-2.2), at(10.6), .5, '#7a4e2a', .2); w.rod(at(2), at(4.4), 1.5, '#c8404a', .3); w.rod(at(4.4), at(7), 1.25, '#c8404a', .3); w.rod(at(7), at(9), .8, '#c8404a', .3); w.dot(at(3.4), 1.1, '#f2e6d0', .5); w.dot(at(10.8), .5, '#f0c850', .4); } });
/** one of the three: held: how the figure has it in its hand (the engine's E.Humanoid.things), and low where it is another thing till he holds it up; k: how far up it is, eased */
const heldHigh = (id, peg, held, o) => { THINGS[id] = Object.assign({ rack: 'stand', peg, grip: 14, seat: true, up: false, k: 0, gap: 0,
  take() { this.up = false; this.k = this.gap = 0; }, quit() { this.up = false; }, step(m, dt) { this.k = E.approach(this.k, this.up ? 1 : 0, dt * 5); this.gap = inRight() ? 0 : this.gap + dt; },   // (gap: how long that hand has been at something else)
  press() { this.up = !this.up; sfx('whoosh', { vol: .7, pitch: this.up ? 1.2 : .85 }); if (this.low) sfx('pg_open', { pitch: this.up ? 1 : .8, vol: this.up ? 1 : .6 }); if (!this.up || !(fair && fair.own)) say(W(this.up ? 'say.held_high' : 'say.taken_down')); },
  state() { return inRight() ? { heldR: this.low && this.k < .35 ? this.low : held, carryHigh: this.up ? 1 : 0 } : null; } }, o); };
A.define('pg_open', [{ wave: 'noise', freq: 900, to: 260, dur: .16, vol: .16, q: 1.2 }, { wave: 'triangle', freq: 210, to: 90, dur: .09, vol: .14, delay: .07 }]);   // the cloth as it springs open
heldHigh('lantern', 0, 'lantern', { shape: 'pgLantern', art: E.sprite(['...www...', '..w...w..', '....i....', '...iii...', '..iyyyi..', '..iyhyi..', '..iyyyi..', '...iii...', '.........'], { w: '#a8743a', i: '#6a6a84', y: '#ffc850', h: '#fffbe0' }) });
heldHigh('flag', 1, 'flag', { shape: 'pgFlagFurled', art: E.sprite(['.g.......', '.wrrrrr..', '.wrrrrrr.', '.wrrrrr..', '.wrrrrrr.', '.w.......', '.w.......', '.w.......', '.w.......'], { g: '#f0c850', w: '#c8a878', r: '#d8503a' }) });
heldHigh('umbrella', 2, 'umbrella', { low: 'pgUmbrellaShut', shape: 'pgUmbrellaShut', art: E.sprite(['....g....', '..rrwrr..', '.rrwwwrr.', 'rrrwwwrrr', 'r.w.k.w.r', '....k....', '....k....', '....k.k..', '....kk...'], { g: '#f0c850', r: '#d8505a', w: '#f2e6d0', k: '#8a5e34' }) });
/** is it up, over his head: also while that hand is at something else for a moment (a second: he pulls himself up onto the stage, and the parade does not break up over it), and the lantern for as long as he has both her hands (danceWith) */
const isUp = id => { const D = THINGS[id]; return isHis(id) && D.up && (D.gap < 1 || (id === 'lantern' && !!mover.action && mover.action.name === 'round')); };
// somebody who is getting wet: bent under his own two arms
E.gesture('pgDrenched', { beats: [['held', .5]], loop: true, fade: .15, out: .25, walk: 0, stow: true, poses: { held: { hips: [-.04, 0, -.14], bend: [.38, 0, 0], shrug: 1, hands: ['head', .3, .1, .55], elbows: [.2, 1, .1], head: [0, -.1], face: 'wince' } }, sway: { held: { times: 1, hips: [0, .02, 0] } } });
/** the sky at rest */
const skyNew = () => ({ dusk: 0, rain: 0, wind: 0, ph: 0, hiss: null, drums: false, band: [], under: [], trail: [], said: {} });
/** how they fall in as the flag goes up, before he has gone a step: a line behind him, points five apart, [x, y, z] each: straight back from him for as long as there is ground, and round what stands in its way by the nearer side */
function lineBehind() {
  let a = mover.facing + Math.PI, { x, y, z } = mover; const L = [[x, y, z]], open = (b, l) => { const X = x + Math.cos(b) * l, Y = y + Math.sin(b) * l; return !map.collide({ x: X, y: Y, z, r: 6, h: 32, step: 3 }) && Math.abs(map.groundAt(X, Y, 0, z + 3) - z) < 3; };
  while (L.length < 38) { const q = [0, .3, -.3, .6, -.6, 1, -1, 1.5, -1.5, 2.2, -2.2].find(q => [5, 13, 21].every(l => open(a + q, l))); if (q) a += q; x += Math.cos(a) * 5; y += Math.sin(a) * 5; L.push([x, y, z]); } return L;
}
/** the sky over the fair, a step: what is up brings it on, and it goes when that is down */
function skyStep(dt, still) {
  const Y = fair.sky, here = !still && inCells(EARSHOT, mover), was = { ...Y }, to = (k, id, up, down) => { const on = here && isUp(id); Y[k] = E.approach(Y[k], on ? 1 : 0, dt * (on ? up : down)); return on; };
  const dusk = to('dusk', 'lantern', .8, 1), flag = to('wind', 'flag', 1.4, 1), rain = to('rain', 'umbrella', .9, .8); Y.ph += dt * (2.1 + 5 * Y.wind);
  const e = ease(Y.dusk); if (Y.dusk > 0 || was.dusk > 0 || Y.rain > 0 || was.rain > 0) { L.ambient = E.lerp(ED.L.ambient, .27, e) * (1 - .2 * ease(Y.rain)); PGH.lightI = e > 0 ? E.lerp(.85, .24, e) : undefined; }   // (lightI: the light every hero has round him: most of it is the lantern's now)
  if (dusk && !Y.said.dusk) { say(W('say.dusk')); fair.hear = { name: 'ppl_ooh', t: .5, n: 1 }; for (const p of fair.people) if (!p.round) { p.look = { x: p.x - 20, y: p.y - 40, z: 90 }; p.lookT = 1.8; } } Y.said.dusk = dusk;
  if (!rain) Y.under = [];
  if (rain && !Y.said.rain) { say(W('say.rain')); fair.hear = { name: 'ppl_ooh', t: .4, n: 1 }; Y.under = fair.people.filter(p => !p.G.stage && !p.round).sort((a, b) => Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y)); } Y.said.rain = rain;
  if (flag && !Y.said.flag) { say(W('say.parade')); fair.hear = { name: 'ppl_cheer', t: .2, n: 1 }; Y.trail = lineBehind(); Y.band = fair.people.filter(p => !p.round).sort((a, b) => Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y)); }
  if (!flag && Y.said.flag) { Y.band = []; for (const p of fair.people) if (!p.round) { p.ans = { name: here ? 'applaud' : 'wave', t: .2 + Math.random() * .4 }; p.lookT = 2.4; } } Y.said.flag = flag;
  if (flag) { const q = Y.trail[0]; if (Math.hypot(mover.x - q[0], mover.y - q[1]) > 5) { Y.trail.unshift([mover.x, mover.y, mover.z]); if (Y.trail.length > 40) Y.trail.pop(); } if (Math.random() < dt * 7 * Y.wind) game.particles.add({ kind: 'bit', x: mover.x - 120, y: mover.y + (Math.random() - .5) * 200, z: 8 + Math.random() * 40, vx: 95, vy: 8 * Math.sin(yt), vz: 6, g: 8, drag: .1, max: 2.6, size: 1, color: ['#7ccf62', '#f4ecd8', '#e8b84c'][(Math.random() * 3) | 0] }); }
  const band = flag && !doing() && Y.band.some(p => p.act && !p.act.done && p.act.name === 'drum'); if (band !== Y.drums) { Y.drums = band; if (!PLAYED.some(n => mover.does(n))) musicPart('drum', band); }   // (the drum somebody beats in the parade is heard)
  if (rain !== !!Y.hiss) { if (rain) Y.hiss = sfx({ wave: 'noise', freq: 2900, dur: 1, vol: .05, q: .4 }, { loop: true, pan: 0 }); else { Y.hiss.stop(.8); Y.hiss = null; } }
  for (const p of fair.people) { p.lamp = E.approach(p.lamp || 0, Y.dusk > .35 + .07 * p.i ? 1 : 0, dt * 2); p.wet = E.approach(p.wet || 0, rain && Y.under.indexOf(p) > 2 || (rain && p.G.stage) ? 1 : 0, dt * (rain ? .5 : .16)); }
}
/** over at once: he is away, or it is as in the game */
function skyOff() { const Y = fair && fair.sky; if (!Y) return; if (Y.dusk > 0 || Y.rain > 0) { L.ambient = ED.L.ambient; PGH.lightI = undefined; } if (Y.hiss) Y.hiss.stop(.1); if (Y.drums) musicPart('drum', false); fair.sky = skyNew(); for (const p of fair.people || []) p.lamp = 0; }
/** a point so far back along the way he went: [x, y, the way it goes there] */
function trailAt(far) { const Q = fair.sky.trail; let [x, y] = [mover.x, mover.y], left = far; for (const q of Q) { const d = Math.hypot(q[0] - x, q[1] - y); if (d >= left && d > 0) return [x + (q[0] - x) * left / d, y + (q[1] - y) * left / d, Math.atan2(y - q[1], x - q[0])]; left -= d; x = q[0]; y = q[1]; } return [x, y, null]; }
/** what the sky has them do, or null: [where to, what they are at there] (guestPlan) */
function skyPlan(p) {
  const Y = fair.sky, i = Y.said.flag ? Y.band.indexOf(p) : -1;
  if (i >= 0) { const [x, y, way] = trailAt((17 * i + 19) * Math.max(1, bigness() * .8)); return [[x, y, way, 118], i === 1 ? 'drum' : i === 4 ? 'horn' : 'clapAlong']; }
  const u = Y.said.rain ? Y.under.indexOf(p) : -1; if (Y.said.rain && p.G.stage) return [[...p.G.home, 40], 'whirl'];   // (she likes it)
  if (u >= 0) { const c = toCamera() + Math.PI, a = u < 3 ? c + [0, 1.5, -1.5][u] : c + [.7, -.7, 2.2, -2.2][(u - 3) % 4], R = (u < 3 ? 9.5 : 27) * bigness(); return [[mover.x + Math.cos(a) * R, mover.y + Math.sin(a) * R, u < 3 ? toCamera() : null, 104], u < 3 ? 'attend' : 'pgDrenched']; }
  return null;
}
/** the rain, drop by drop, each by a number of its own: down to the ground, or to the umbrella over him, and what springs up where it lands */
function rainDraw(r) {
  const k = fair.sky.rain; if (k <= 0) return; const cx = Math.round(mover.x / 32) * 32, cy = Math.round(mover.y / 32) * 32, up = MOV_tall(r.view), roof = mover.z + 38 * (mover.size || 1);
  r.overlay(g => { for (let i = 0; i < 300 * k; i++) {
    const p = .42 + .2 * E.hash2(i, 3), n = Math.floor(yt / p + E.hash2(i, 7)), u = yt / p + E.hash2(i, 7) - n, x = cx + (E.hash2(i, n * 2) - .5) * 380, y = cy + (E.hash2(n, i + 50) - .5) * 330, dry = Math.hypot(x - mover.x, y - mover.y) < 10 * (mover.size || 1), z0 = dry ? roof : map.heightAt(x, y);
    if (u < .62) { const z = z0 + (1 - u / .62) * 120, a = r.w(x - 1.2, y, (z + 13) * up), b = r.w(x, y, z * up); px.blend(g, .5, 'normal', () => px.line(g, a[0], a[1], b[0], b[1], '#c8dcf4')); }
    else if (u < .85) { const q = r.w(x, y, z0 * (dry ? up : 1)), s = (u - .62) / .23, X = Math.round(q[0]), Y = Math.round(q[1]); px.blend(g, .8 * (1 - s), 'normal', () => { px.dot(g, X - 1 - Math.round(2 * s), Y - 1 - Math.round(1.5 * s), '#e8f4ff'); px.dot(g, X + 1 + Math.round(2 * s), Y - 1 - Math.round(1.5 * s), '#e8f4ff'); }); }
  } });
}
/** what shines at dusk: small lamps among the flags, the footlights, the lanterns they all hold, and fireflies over the green */
function duskDraw(r, lines) {
  const k = ease(fair.sky.dusk), S = STAGE; if (k <= .02) return; const tall = MOV_tall(r.view);
  for (const [a, b, n] of lines) for (let i = 1; i < n; i += 2) { const u = i / n, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u, z = (a[2] + (b[2] - a[2]) * u - 36 * u * (1 - u)) * tall - 3; if (!r.visible(x, y, z, 20, 20, 20)) continue; const c = ['#ffd890', '#ffb0a0', '#a8e0ff', '#ffe8b0'][i % 4]; L.add(x, y, z, 24, .26 * k, { color: c }); r.queue(x, y, z, g => { const p = r.w(x, y, z); px.disc(g, p[0], p[1], 1, c); px.dot(g, p[0], p[1], '#fffbe8'); }, { emissive: true, bias: .1 }); }
  for (let i = 0; i < 6; i++) L.add(S.c0 * T + 13 + i * 26.8, (S.r1 + 1) * T - 6, S.h + 8, 40, .45 * k, { color: '#ffd890' });
  for (let i = 0; i < 18; i++) { const t = yt * (.25 + .1 * E.hash2(i, 1)), x = GREEN.c0 * T + 12 * T * (.5 + .5 * Math.sin(t + i * 2.4)), y = GREEN.r0 * T + 7.5 * T * (.5 + .5 * Math.sin(t * 1.3 + i * 1.7)), z = 8 + 9 * (.5 + .5 * Math.sin(t * 2.1 + i)), on = Math.sin(yt * 2.2 + i * 1.9) > -.2; if (on && r.visible(x, y, z, 10, 10, 10)) r.queue(x, y, z, g => { const p = r.w(x, y, z); px.blend(g, k, 'normal', () => { px.dot(g, p[0], p[1], '#e8ff9a'); px.blend(g, .4 * k, 'normal', () => { px.dot(g, p[0] - 1, p[1], '#b8f060'); px.dot(g, p[0] + 1, p[1], '#b8f060'); px.dot(g, p[0], p[1] - 1, '#b8f060'); px.dot(g, p[0], p[1] + 1, '#b8f060'); }); }); }, { emissive: true }); }
  for (const p of fair.people) if (p.lamp > .5 && p.rig.heldAt) { const f = p.rig.heldAt('flame'); if (f) L.add(f[0], f[1], f[2], 36, .38 * k, { color: '#ffb860' }); }
  const f = isHis('lantern') && yrig && yrig.heldAt ? yrig.heldAt('flame') : null, q = beatMid(); if (f) L.add(f[0], f[1], f[2], 78, .72 * k, { color: '#ffc070' }); else if (two()) L.add(q[0], q[1], mover.z + 26, 70, .6 * k, { color: '#ffd890' });   // (and on the two who dance fall all the lights there are)
}
station('fair', 'stand', { sign: [1056, 1006, 34, 3 * T], spot: [1090, 1004, 0, Math.PI], howto: 2, step(dt) { skyStep(dt, false); }, still(dt) { skyStep(dt, true); }, sleep: skyOff, turned: skyOff,
  draw(r) { const y = STAGE.r0 * T - 2, top = [[STAGE.c0 * T - 1, y, 50], [(STAGE.c1 + 1) * T + 1, y, 50]], pole = POLES4.map(([x, y]) => [x, y, 46]); duskDraw(r, [[top[0], pole[0], 20], [top[1], pole[1], 20], [pole[0], pole[1], 16]]); rainDraw(r); },
  info: () => ({ sky: { dusk: fair.sky.dusk, rain: fair.sky.rain, wind: fair.sky.wind }, up: ['lantern', 'flag', 'umbrella'].filter(isUp), band: fair.sky.band.map(p => p.i), under: fair.sky.under.map(p => p.i), ambient: L.ambient }) });
// ---- A12, the fair's games: its stations under this line (its words after playground.howto.yard.stage.2) ----

/* ---- the row (docs/HANDOFF-HANDS.md, G2): what ails him ----
 * Off the far lane, south of the cottage (ROW: 40 cells by 20). A paved strip, three cells wide, that goes east, round and back: in it fourteen numbered plates, seven along each way, five
 * cells from one to the next, 1 to 7 from the west along the north way and 8 to 14 from the east back along the south way (PLATE(n): { n, x, y, thing: [x, y] }). Each is 28 wide: he stands on it
 * with room to turn, and it lights under any foot. What does something to him stands behind its plate, at thing: 36 north of its middle, off the paving, 36 to either side of it are its own, and 40 behind
 * it for the first seven, 56 for the others, up to the bushes: the first seven's things hide no plate, and one behind the others that is over 50 high hides a little of the north way in the isometric view
 * ---- */
const PLATES = Array.from({ length: 14 }, (_, i) => { const x = C(i < 7 ? 6 + 5 * i : 36 - 5 * (i - 7)), y = C(i < 7 ? 87 : 96); return { n: i + 1, x, y, thing: [x, y - 36] }; }), PLATE = n => PLATES[n - 1];
/** the plate a point is nearest to: the one of its five cells along, of the way it is on or beside */
const plateBy = (x, y) => { const i = E.clamp(Math.round((x - PLATES[0].x) / (5 * T)), 0, 6); return PLATES[y < (PLATES[0].y + PLATES[13].y) / 2 ? i : 13 - i]; };
const SLABS = { stones: ['#a9a294', '#b3ac9d', '#a09a8c'], mortar: '#7d776a', hi: '#c4bdac', lo: '#8d8779', speck: '#958f80' }, STRIPS = [[3, 86, 40, 88], [3, 95, 40, 97], [3, 86, 5, 97], [38, 86, 40, 97], [23, 82, 24, 86]];
const DIGITS = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001', '111100111001111', '111100111101111', '111001010010010', '111101111101111', '111101111001111'];   // (3 by 5, a row after another)
/** is a point of a plate's face, from its middle, on its number? */
const onDigit = (n, dx, dy) => { const s = String(n), k = 2.7, w = s.length * 4 - 1, i = Math.floor(dx / k + w / 2), j = Math.floor(dy / k + 2.5); if (i < 0 || i >= w || j < 0 || j > 4 || i % 4 === 3) return false; return DIGITS[+s[i >> 2]][j * 3 + i % 4] === '1'; };
/** how far a point is inside a plate's edge (28 wide, its corners cut), less than 0 outside */
const inPlate = (P, x, y) => { const dx = Math.abs(x - P.x), dy = Math.abs(y - P.y); return Math.min(14 - dx, 14 - dy, (22 - dx - dy) * .71); };
/** the row's floor: paving with a kerb along its edge, and in it the plates, their numbers let into them */
function rowFloor(x, y) {
  const inside = (u, v) => STRIPS.some(([a, b, c, d]) => u >= a * T && u < (c + 1) * T && v >= b * T && v < (d + 1) * T);
  const P = plateBy(x, y), e = inPlate(P, x, y); if (e > 0) return E.hex(e < 1.5 ? '#54504a' : e < 3 ? '#c8a050' : onDigit(P.n, x - P.x, y - P.y) ? '#4a463f' : E.hash2(Math.floor(x / 2), Math.floor(y / 2)) > .88 ? '#c9c2b2' : '#d6cfbe');
  if (![[3, 0], [-3, 0], [0, 3], [0, -3]].every(([i, j]) => inside(x + i, y + j)) && y > (FAR.r1 + 1) * T + 3) return E.hex((Math.floor((x + y) / 8) & 1) ? '#857e70' : '#918a7b');
  return E.tex.flagstone(x, y, SLABS, 16);
}
let row = null;   // the row as it stands: { k: how bright each plate is, on: the plate he is on, or null, by, hero: the body, and whose, it has seen last }
/** what plate n does: a station of the row's (station), its reset point and its sign where the row has them, and two hooks more: on(P) as a foot comes onto the plate, whoever's and in both versions, and
 *  off(P) as it leaves, by whatever way: on his feet, put somewhere else, out of the yard. Another hero in his place, or the other version, is an off and then an on. So what on begins off ends. While he is on it row.on is P. The other hooks are any station's: enter() to put its thing at P.thing, step(dt), state() for what it does to his figure, usable and use to get out of it.
 *  (Its sign reaches as far as any, 3.5 cells: with 4 it would take the gate's how-to and the plates' own from who comes in between two of them) */
const plate = (n, id, S) => { const P = PLATE(n); return P.S = station('row', id, Object.assign({ sign: [P.thing[0], P.thing[1] + 6, 40], spot: [P.x, P.y + 20, 0, -Math.PI / 2] }, S)); };
/** he is off the plate he was on, if he was on one, and it is told */
const plateLeft = () => { const P = row.on; row.on = null; if (P && P.S && P.S.off) P.S.off(P); };
/** the plate under him lights, with a note of its own, higher from each to the next, and the last one goes dark after him */
function platesStep(dt) {
  if (row.by !== mover || row.hero !== PS.id) { plateLeft(); row.by = mover; row.hero = PS.id; }   // (another body stands where he stood)
  const q = plateBy(mover.x, mover.y), P = mover.z < 3 && !mover.swimming && inPlate(q, mover.x, mover.y) > -1.5 ? q : null;
  if (P !== row.on) { plateLeft(); row.on = P; if (P) { sfx('pg_plate', { pitch: Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31][P.n - 1] / 12) }); if (P.S && P.S.on) P.S.on(P); } }
  row.k = row.k.map((k, i) => E.approach(k, P && P.n === i + 1 ? 1 : 0, dt * (P && P.n === i + 1 ? 8 : 1.8)));
}
A.define('pg_plate', [{ wave: 'triangle', freq: 330, dur: .34, vol: .2 }, { wave: 'sine', freq: 660, dur: .5, vol: .1 }]);
newGround('row', ROW, {
  rows(fill) { for (const [a, b, c, d] of STRIPS) fill(a, b, c, d, '%'); },
  enter() {
    row = { k: PLATES.map(() => 0), on: null }; for (let i = 0; i < 6; i++) map.solid('bush', C(8.5 + 5 * i), 1437, 0, { params: { r: 6.5 } });
    for (const x of [36, 668]) for (const y of [1382, 1562]) map.solid('lamppost', x, y, 0);
  },
  step(dt) { platesStep(dt); }, still(dt) { platesStep(dt); }, sleep() { plateLeft(); row.k = row.k.map(() => 0); },
  draw(r) {
    row.k.forEach((k0, i) => { const P = PLATES[i], k = k0 * (1 - (P.S && P.S.over ? P.S.over() : 0)); if (k < .02) return; const at = (R, c, z = 0) => [[-R, -c], [-c, -R], [c, -R], [R, -c], [R, c], [c, R], [-c, R], [-R, c]].map(([x, y]) => r.w(P.x + x, P.y + y, z)), e = k * k * (3 - 2 * k), tall = MOV_tall(r.view);   // (lit: its face warm, its number dark in it, its rim white, and light standing up off the rim a little way)
      r.decal(g => { px.blend(g, .62 * e, 'normal', () => px.poly(g, at(11.4, 5.4), '#ffe08a')); const O = at(13, 7.6); px.blend(g, e, 'normal', () => O.forEach((p, j) => { const q = O[(j + 1) % 8]; px.line(g, p[0], p[1], q[0], q[1], '#fffbe0', 2); })); }, { emissive: .7 * e });
      for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4 + .39, x = P.x + Math.cos(a) * 13.6, y = P.y + Math.sin(a) * 13.6; r.queue(x, y, 0, g => { for (const [h, c] of [[5, .5], [10, .28], [15, .14]]) { const b = r.w(x, y, (h - 5) * e * tall), t = r.w(x, y, h * e * tall); px.blend(g, c * e, 'normal', () => px.line(g, b[0], b[1], t[0], t[1], '#fff0b0', 2)); } }); } });
  },
  info: () => ({ plates: PLATES.map(P => ({ n: P.n, x: P.x, y: P.y, thing: P.thing })), k: row.k.slice(), on: row.on ? row.on.n : 0 })
});
gate('row', 'row', C(23.5), 1319);
// the plates themselves: over the bush across from the way in
station('row', 'plates', { sign: [C(23.5), 1441, 24, 3 * T], spot: [C(23.5), 1402, 0, Math.PI / 2], howto: 2 });
// ---- A4, what ails him: its plates under this line, plate(n, id, { ... }) each (its words after playground.howto.yard.plates.2) ----
/* WHAT AILS HIM (the engine's section 28: mover.ail, ails, ailing, freed, struggled)  Beside each of the fourteen plates stands a thing that does something to whoever steps on it, and its sign says how he gets out of
 * it: trap(n, id, wind, { ... }). Each winds up first, to be seen and heard, for `wind` seconds from the foot, so that who runs over a plate is past it; then it strikes, once, and is ready again when he has left the
 * plate, or REST seconds after it is over with him where he stays. A cut he makes on a plate meanwhile goes for the thing beside it, where that can be cut (4, 5, 6), whichever way he came (goesFor). None of it costs a heart. Codex and Dan have it too, each in its own way (24a-stand-ins.js)
 *    1 coil         shocked, and for twice as long while he is wet (13)
 *    2 lamp         blinded: its beam follows him, and has his eyes from ahead and from either side. Only a back turned to it is out of it (LAMP.eyes)
 *    3 magnet       hung by the steel in his hand (THINGS: steel), the rest of him swinging under it (pgHung): with that put away there is nothing to hold, and he drops
 *    4 bell         deafened, by the ring as it runs out over the ground, for less the further off he has got. A cut rings it too
 *    5 scarecrow    afraid of it, as it wakes. Cut down before its arms are up, it was only straw
 *    6 web          held fast by eight threads: one tears at every press, and at every throw of the stick to its other side
 *    7 whirligig    dizzy: the plate goes round under him, faster and faster, and throws him off
 *    8 vent         frozen, on the way he had: the stick from side to side, or any button, cracks it sooner. And cold after
 *    9 mire         sucked in, his legs gone to the knee: the stick from side to side rocks him out of it, and every button sinks him deeper (MIRE)
 *   10 mushroom     sick, till he stands still and it comes up
 *   11 gas          coughing, in the cloud. The wheel on the pipe shuts it (the engine's valve: section 24)
 *   12 toadstools   entranced: he goes round after the light in their ring, and falls asleep in it. Every button is a step nearer to waking
 *   13 spring       wet, and cold: shaken off where he stands still, or dried at the fire
 *   14 fire         hot, where he stays; and the use button warms his hands at it (the engine's warm: section 11f), which takes cold and wet from him
 *   the stone face, between 7 and 8   turned to stone (petrified), if he moves while its eyes are open (STARE)
 *   the perch, between 14 and 1       tottering, on a stone's brink, off a sack that swings over it (BRINK)
 * What each word of E.AILMENTS is called while he has it is the band's (ailWords), wherever he got it; what is heard and seen of him as he has it hangs on his figure's beats (CUES) */
const REST = 1.8, whole = () => !!(mover.ailing && mover.ailing.whole), voice = () => ({ codex: 1.45, dan: .62 })[PS.id] || 1;
// what ails him here and nowhere else: held up by what he has in his hand (floats: how high his feet come, by how long that is: the magnet's strike); the mire, whose strength the page says at every step; the ring's spell and its sleep,
// which a press takes a piece of
E.AILMENTS.pgHung = { rank: 15.2, time: 2.8, whole: true, drops: true, floats: 5, state: { pose: 'pgHung' } };
E.AILMENTS.pgMired = { rank: 11.4, time: Infinity, whole: true, holds: true, drops: true, state: 'stuck' };
E.AILMENTS.pgSpell = { rank: 6.4, time: 2.7, pace: .5, turn: .8, jump: false, hands: false, goes: 1, hit: 1, struggle: .2, state: 'entranced' };
E.AILMENTS.pgDoze = { rank: 14.4, time: 4.2, whole: true, drops: true, hit: 1, after: .5, struggle: .17, state: 'asleep' };
/** a plate whose thing winds up under a foot and then strikes whoever is still there. S: the station's hooks (plate), and strike(); wound() as it begins to wind, if it says so; cut() for a thing that can be cut (while
 *  stands() says so): a cut goes for it (goesFor); over() for one that covers its plate, 0 to 1: the light in that is hid. Of itself it has: P its plate, sol the thing, k how far it is wound up (0 to 1), foot: is there one on it, set: is it ready, t: seconds since it struck, n: how often it has */
const trap = (n, id, wind, S) => {
  const { enter, step, cut, stands } = S; return plate(n, id, Object.assign({ howto: 2, info() { return { k: this.k, foot: this.foot, set: this.set, n: this.n, has: this.has }; } }, S, { P: PLATE(n), k: 0, foot: false, set: true, t: 9, n: 0, rest: 0, has: false, by: null,
    enter() { Object.assign(this, { k: 0, foot: false, set: true, t: 9, n: 0, rest: 0, has: false, by: null }); if (enter) enter.call(this, this.P.thing[0], this.P.thing[1]); },
    on() { this.foot = PS.version === 'new'; }, off() { this.foot = false; }, still() { this.k = 0; this.foot = false; },
    step(dt, I) {
      this.t += dt; if (this.by !== mover) { this.by = mover; this.has = false; }   // (another body in his place, off a reset or the other version, has none of it)
      if (this.foot && this.set && !whole() && !mover.downed) { if (!this.k && this.wound) this.wound(); this.k = Math.min(1, this.k + dt / wind); if (this.k >= 1) { this.set = false; this.t = this.rest = 0; this.n++; this.strike(); } }
      else { this.k = E.approach(this.k, 0, dt * 2.5); if (!this.set && (this.foot ? !mover.ailing && (this.rest += dt) > REST : this.t > .6)) this.set = true; }
      if (cut && (!stands || stands.call(this))) goesFor(this.sol, 31, () => cut.call(this), this.foot && this.set && this.k > 0, dt); if (step) step.call(this, dt, I);
    } }));
};
/** a cut of his on a thing that stands there ({ px, py }: a solid), from as far as `far`: as the straw men are met by one. sure: it has the thing in any case, as the blade is through at the latest */
const cutAt = (s, far, fn, sure) => blade.active && blade.hits([s], () => (sure && blade.current.u > .75) || (Math.hypot(s.px - mover.x, s.py - mover.y) < (blade.step === 3 ? Math.max(far, coil.rr) : far) && (blade.step >= 2 || Math.abs(E.angDiff(mover.facing, Math.atan2(s.py - mover.y, s.px - mover.x))) < 1.3)), fn);
/** the same of a plate's thing. on: his foot is on the plate and it winds up. A press then is meant for it, wherever on the plate he stands and whichever way he came: he whips round to it and is with it in a stride as he cuts, and the cut has it */
function goesFor(s, far, fn, on, dt) {
  const go = v => { if (on && mover.onGround) { const dx = s.px - mover.x, dy = s.py - mover.y, d = Math.hypot(dx, dy) || 1, q = Math.min(v, Math.max(0, d - far + 5) / dt); mover.vx = dx / d * q; mover.vy = dy / d * q; } };
  if (on && blade.busy && blade.step < 3 && blade.current.phase !== 'recover') { mover.facing = E.approachAng(mover.facing, Math.atan2(s.py - mover.y, s.px - mover.x), dt * 26); go(190); }
  cutAt(s, far, () => { go(0); fn(); }, on);   // (and there he stands)
}
// drawn by the page: S, a point of the world to the screen as a shape there stands (shapeAt). A line through points; the points of a part of a circle; how far round the camera is
const strung = (g, S, P, c, w) => { for (let i = 1; i < P.length; i++) { const a = S(P[i - 1]), b = S(P[i]); px.line(g, a[0], a[1], b[0], b[1], c, w); } };
const arcOf = (x, y, z, R, a0 = 0, a1 = Math.PI * 2, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * R, y + Math.sin(a) * R, z]; });
const eyeWay = r => Math.atan2(r.view.fy, r.view.fx);
/** his chest, his head and his feet on the screen as his figure is drawn (up: how high on him, 0 to 1; a body that is no person's by its height, BODY_H) */
const BODY_H = { codex: 41, dan: 35 }, onHim = (r, up = .6) => { const J = person(yrig) && yrig.J && yrig.J.shC ? yrig.J : null; if (J) return onHero(r, up > .8 ? J.head : up > .3 ? E.V3.lerp(J.hipC, J.shC, .7) : [(J.footL[0] + J.footR[0]) / 2, 0, 0]); const p = r.w(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)); return [p[0], p[1] - (BODY_H[PS.id] || 30) * up * r.view.scale * (mover.size || 1)]; };
/** a stroke of lightning between two points of the screen, another each thirtieth of a second (one and the same where the player asks for less motion) */
function bolt(g, a, b, seed = 0, w = 2) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, n = Math.max(3, Math.round(l / 8)), q = game.reduceMotion ? 1 : Math.floor(yt * 30), P = Array.from({ length: n + 1 }, (_, i) => { const o = i % n ? (E.hash2(i * 7 + seed, q) - .5) * Math.min(13, l * .4) : 0; return [a[0] + dx * i / n - dy / l * o, a[1] + dy * i / n + dx / l * o]; });
  px.glow(g, 1); for (const [c, k] of [['#4aa8f0', w], ['#e8fbff', Math.max(1, w - 1)]]) for (let i = 1; i <= n; i++) px.line(g, P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], c, k); px.glow(g, 0);
}
/** puffs that drift the way (vx, vy): mist, gas, spores, steam. o: n, z (how high on a figure or a shape, as here in every call), col: [their colour, the light on them], size, up: how fast they rise, wide: how far off (x, y) they begin, max: how long they last */
function puffs(x, y, { n = 1, z = 6, col, size = 3, up = 12, wide = 4, vx = 0, vy = 0, max = .9 }) { for (let i = 0; i < n; i++) game.particles.add({ kind: 'smoke', x: x + (Math.random() - .5) * 2 * wide, y: y + (Math.random() - .5) * 2 * wide, z: z * MOV_tall(game.view) + Math.random() * 3, vx: vx + (Math.random() - .5) * 14, vy: vy + (Math.random() - .5) * 14, vz: up * (.6 + Math.random() * .8), g: -3, drag: 1.6, max: max * (.7 + Math.random() * .6), size: size * (.7 + Math.random() * .6), color: col[0], dark: col[0], light: col[1] }); }
/** bits that fly off (x, y, z), every way or the way a: chips of ice, threads, straw, drops */
function chips(x, y, z, n, cols, { sp = 60, up = 60, a = null, max = .6, size = 1 } = {}) { for (let i = 0; i < n; i++) { const b = a === null ? Math.random() * Math.PI * 2 : a + (Math.random() - .5) * 1.4, v = sp * (.4 + Math.random() * .8); game.particles.add({ kind: 'bit', x, y, z: z * MOV_tall(game.view) + Math.random() * 4, vx: Math.cos(b) * v, vy: Math.sin(b) * v, vz: up * (.4 + Math.random()), g: 300, drag: 1, bounce: .3, max: max * (.6 + Math.random() * .8), size: i % 4 ? size : size + 1, color: cols[i % cols.length] }); } }
const MIST = ['#cfeefc', '#ffffff'], GAS = ['#c8c23c', '#f0ec8c'], SPORE = ['#7cae3a', '#c4e67a'], STEAM = ['#e8e2da', '#ffffff'];
A.define('pg_hum', [{ wave: 'saw', freq: 90, to: 320, dur: .52, vol: .028, attack: .1, vib: [30, .1], hold: true }, { wave: 'square', freq: 1400, to: 3200, dur: .5, vol: .012, attack: .2, vib: [47, .3], hold: true }]);   // the coil winds up
A.define('pg_toll', [{ wave: 'sine', freq: 196, dur: 1.9, vol: .16 }, { wave: 'triangle', freq: 392, to: 389, dur: 1.4, vol: .085 }, { wave: 'sine', freq: 587, to: 584, dur: 1.1, vol: .06 }, { wave: 'triangle', freq: 1046, dur: .4, vol: .05 }, { wave: 'noise', freq: 1800, to: 600, dur: .05, vol: .16 }]);   // the great bell
A.define('pg_ears', { wave: 'sine', freq: 3900, to: 3700, dur: 1.5, vol: .02, attack: .05, hold: true });   // and what is left of it in his ears
A.define('pg_caw', [{ wave: 'saw', freq: 760, to: 520, dur: .14, vol: .07, vib: [38, .2] }, { wave: 'saw', freq: 700, to: 460, dur: .18, vol: .07, delay: .17, vib: [36, .2] }]);
A.define('pg_hiss', { wave: 'noise', freq: 4200, to: 6400, dur: .5, vol: .07, attack: .08, q: .8 });
A.define('pg_puff', [{ wave: 'noise', freq: 900, to: 260, dur: .22, vol: .2, filter: 'lowpass' }, { wave: 'sine', freq: 180, to: 420, dur: .12, vol: .14 }]);   // the mushroom
A.define('pg_mire', [{ wave: 'noise', freq: 1100, to: 520, dur: .1, vol: .1, q: 1.6 }, { wave: 'sine', freq: 130, to: 310, dur: .12, vol: .24 }, { wave: 'sine', freq: 170, to: 380, dur: .1, vol: .16, delay: .11 }]);   // the mire: he goes in, or comes out (pitch 1.6)
A.define('pg_cough', [{ wave: 'noise', freq: 1500, to: 700, dur: .09, vol: .2, q: 1.2 }, { wave: 'saw', freq: 210, to: 130, dur: .08, vol: .05 }]);
A.define('pg_heave', [{ wave: 'saw', freq: 150, to: 84, dur: .3, vol: .06, vib: [14, .3] }, { wave: 'noise', freq: 700, to: 300, dur: .26, vol: .14, attack: .05, q: 1.5 }]);
A.define('pg_note', [{ wave: 'triangle', freq: 1046, dur: .5, vol: .09 }, { wave: 'sine', freq: 2093, dur: .3, vol: .05 }]);   // the toadstools' tune
A.define('pg_snap', [{ wave: 'noise', freq: 2400, to: 4800, dur: .05, vol: .16, q: 1.4 }, { wave: 'triangle', freq: 620, to: 210, dur: .1, vol: .07 }]);   // a thread
A.define('pg_loose', [{ wave: 'sine', freq: 240, to: 760, dur: .09, vol: .18 }, { wave: 'triangle', freq: 520, to: 1500, dur: .07, vol: .05 }]);   // something lets go
A.define('pg_whirr', { wave: 'triangle', freq: 170, to: 620, dur: .85, vol: .05, attack: .2, vib: [19, .12], hold: true });   // the plate goes round
// what is heard and seen of him as he has it: his figure's own beats (the engine's section 28, CUES), read by the yard's one loop (feel). What a body that tells none does is told by what ails it (ailStep)
const breath = (e, c = MIST) => { const J = yrig.J && yrig.J.head, o = J ? yrig.worldOffset([J[0] + 4, J[1], J[2] - 1]) : [Math.cos(mover.facing) * 5, Math.sin(mover.facing) * 5, 24]; puffs(mover.x + o[0], mover.y + o[1], { z: mover.z + o[2], col: c, size: 1.5, up: 5, wide: .5, vx: Math.cos(mover.facing) * 16, vy: Math.sin(mover.facing) * 16, max: .7 }); };
const heaved = () => { const a = mover.facing; sfx('pg_heave', { pitch: voice() }); for (let i = 0; i < 9; i++) game.particles.add({ kind: 'bit', x: mover.x + Math.cos(a) * 9, y: mover.y + Math.sin(a) * 9, z: mover.z + 11, vx: Math.cos(a) * (20 + Math.random() * 30) + (Math.random() - .5) * 18, vy: Math.sin(a) * (20 + Math.random() * 30) + (Math.random() - .5) * 18, vz: 10 + Math.random() * 25, g: 280, drag: 1, max: .5 + Math.random() * .3, size: i % 3 ? 1 : 2, color: ['#9ccc4a', '#6fa030', '#d8f08c'][i % 3] }); };
const shaken = () => { sfx('whoosh', { vol: .7, pitch: 1.5 }); for (let i = 0; i < 3; i++) game.after(.09 + i * .2, () => { if (mover && ED.mode === 'playground') { drops(mover.x, mover.y, mover.z + 16, 7); chips(mover.x, mover.y, mover.z + 14, 6, ['#d8f6ff', '#ffffff', '#8ecff0'], { sp: 80, up: 40, max: .4 }); } }); };
Object.assign(CUES, {
  'cold breath': breath, 'coughing cough': () => sfx('pg_cough', { pitch: voice() }), 'coughing cough2': () => sfx('pg_cough', { pitch: .92 * voice(), vol: .9 }), 'coughing cough3': e => { sfx('pg_cough', { pitch: .8 * voice() }); breath(e, GAS); },
  'sick heave': () => { heaved(); AILED.heaves++; }, 'sick again': () => { heaved(); AILED.heaves++; }, 'wet shake': () => { shaken(); AILED.shakes++; }, 'hot fling': () => drops(mover.x + Math.cos(mover.facing) * 8, mover.y + Math.sin(mover.facing) * 8, mover.z + 18, 4),
  'stuck wrench': () => sfx('hnd_struggle', { vol: .7 }), 'breakOut burst': () => { sfx('hnd_ice_break'); game.shake(1); chips(mover.x, mover.y, mover.z + 6, 22, ['#ffffff', '#c0ecfb', '#7cc4ea', '#3f86c4'], { sp: 90, up: 90, max: .8 }); }, 'tearFree torn': () => sfx('pg_snap', { pitch: .7 }), 'wakeUp start': () => sfx('blip', { pitch: .7 })
});
const AILED = { heaves: 0, shakes: 0, had: null, stood: 0, hush: 0, told: false };   // (told: a word of it is in the band; what the figure's beats have told since it began: heaves, shakes; had: what ailed him in the step before; stood: how long he has stood still with it)
const AIL_WORDS = { petrified: 'stone', frozen: 'frozen', shocked: 'shocked', lifted: 'lifted', pgHung: 'lifted', asleep: 'asleep', pgDoze: 'asleep', tottering: 'tottering', thrownOpen: 'open', stuck: 'stuck', pgMired: 'mired', dizzy: 'dizzy', afraid: 'afraid', deafened: 'deafened', blinded: 'blinded', entranced: 'entranced', pgSpell: 'entranced', sick: 'sick', coughing: 'coughing', cold: 'cold', hot: 'hot', wet: 'wet' };
/** what ails him, in the band and as it takes him (now.ail.<word>), wherever he got it: every one he has, the highest last */
function ailWords(m) { if (!m.ailing && !AILED.told) return; const on = new Set(m.ailing ? Object.keys(AIL_WORDS).filter(n => m.ails(n) > 0).map(n => AIL_WORDS[n]) : []); AILED.told = on.size > 0; for (const w of new Set(Object.values(AIL_WORDS))) if (on.has(w) || feed.last['ail_' + w]) flag(on.has(w), 'ail_' + w, W('now.ail.' + w)); }
/** each step he has something: how long he has stood still with it, the sparks and the drops of it, and for a body that tells no beats its coughs and heaves; and a body that is no person's is drawn through the ice or the stone */
function ailStep(dt) {
  const m = mover, A = m.ailing, name = A && A.name, still = Math.hypot(m.vx, m.vy) < 6 && m.onGround; if (name !== AILED.had) { AILED.had = name; AILED.heaves = AILED.shakes = AILED.stood = 0; }
  if (!person(yrig) && !yrig.pgSkin) { const own = yrig.draw, R = yrig; R.pgSkin = true; R.draw = function (...a) { const s = PGH && PGH.rig === R && PGH.rigState, k = s && s.skin; return k ? E.skinned(k, s.skinK === undefined ? 1 : s.skinK, () => own.apply(this, a)) : own.apply(this, a); }; }
  if (!A) return; if (A.whole && RC && RC.playing) RC.stop(.05);   // (a captured clip lets go of him)
  const was = AILED.stood, at = (a, b = 1e9) => was % b < a && was % b + dt >= a; AILED.stood = still ? was + dt : 0;
  if (m.ails('shocked') && Math.random() < dt * 34) game.particles.sparks(m.x, m.y, m.z + 4 + Math.random() * 22, 1, null, { color: '#6ac8ff', hot: '#ffffff' });
  if (m.ails('wet') && Math.random() < dt * 9) game.particles.add({ kind: 'bit', x: m.x + (Math.random() - .5) * 9, y: m.y + (Math.random() - .5) * 9, z: m.z + 6 + Math.random() * 12, g: 260, max: .4, size: 1, color: '#bfe8ff' });
  if (!person(yrig)) { if (name === 'sick' && (at(1.2, 2.4) || at(1.6, 2.4))) CUES['sick heave'](); if (name === 'wet' && at(1.3, 2.4)) CUES['wet shake'](); if (name === 'coughing') { AILED.hush -= dt; if (AILED.hush <= 0) { AILED.hush = .5 + Math.random() * .3; sfx('pg_cough', { pitch: voice() }); } } }
}
E.SHAPES.pgCoil = { foot: [-7, -7, 7, 7], mats: { s: 'granite', w: 'walnut', c: 'copper', k: 'steel' }, parts: [['box', 'w', [0, 0, 0], [16, 16, 3]], ['box', 's', [0, 0, 3], [11.6, 11.6, 3]], ['cyl', '#2e2a34', [0, 0, 6], 3.2, 23], ['row', 7, [0, 0, 3.1], ['cyl', 'c', [0, 0, 15.6], 4.9, 1.7]], ['lathe', 'k', [0, 0, 28.4], [[1.4, 0], [1.4, 1.8], [5, 2.8], [6.3, 5], [5, 7.2], [0, 8.4]]], ['mirror', 'x', ['box', 'k', [6.6, 0, 3], [1.4, 3, 2]]]] };   // a coil of copper round a post, a steel cap on it
trap(1, 'coil', .5, {
  enter(x, y) { this.hot = 0; this.sol = map.solid('pgCoil', x, y, 0); }, wound() { sfx('pg_hum'); },
  strike() { const wet = mover.ails('wet') > 0; mover.ail('shocked', wet ? 1.5 : .75); this.hot = .34; sfx('zap'); game.freeze(.05); game.shake(1.8); game.particles.sparks(mover.x, mover.y, mover.z + 16 * MOV_tall(game.view), 12, null, { color: '#6ac8ff', hot: '#ffffff' }); if (wet) drops(mover.x, mover.y, mover.z + 12, 8); },
  step(dt) { this.hot = Math.max(0, this.hot - dt); if (this.t < 1.6 && this.t > .7 && this.n && Math.random() < dt * 9) puffs(mover.x, mover.y, { z: mover.z + 30, col: ['#6a6470', '#a49cac'], size: 1.6, up: 14, wide: 1.5, max: .6 }); },   // (and his hair smokes)
  draw(r) {
    const [x, y] = this.P.thing, S = shapeAt(r, x, y), n = this.hot > 0 ? 7 : Math.ceil(this.k * 7 - .01), e = eyeWay(r); if (!r.visible(x, y, 0, 60, 60, 60) || !(n > 0)) return;
    r.queue(x, y, 0, g => { px.glow(g, 1); for (let i = 0; i < n; i++) strung(g, S, arcOf(x, y, 7.2 + 3.1 * i, 5.2, e - 1.5, e + 1.5, 8), i === n - 1 ? '#ffffff' : '#7fdcff', 1); px.glow(g, 0); const c = S([x, y, 33]); if (this.k > .35 || this.hot > 0) for (let i = 0; i < 2; i++) { const a = E.hash2(i, Math.floor(yt * 14)) * 6.28, p = S([x + Math.cos(a) * 13, y + Math.sin(a) * 13, 33 + 8 * Math.sin(a * 3)]); bolt(g, c, p, i * 31, 1); } }, { bias: .04 });
    if (this.hot > .06) r.queue(PGH.x, PGH.y, mover.z + 30, g => { const a = S([x, y, 33]), b = onHim(r, .7), f = onHim(r, 0); bolt(g, a, b, 3, 3); bolt(g, b, f, 9, 2); }, { bias: .5, emissive: true });
  } });
const LAMP = { r: 96, turn: 2.6, z: 31, eyes: 2 };   // (eyes: how far from it his face may be and still have it, radians: who walks the row has it at his side, 1.57)
E.SHAPES.pgBeacon = { foot: [-4, -4, 4, 4], mats: { i: 'iron', s: 'granite' }, parts: [['cyl', 's', [0, 0, 0], 5, 2.6], ['cyl', 'i', [0, 0, 2.6], 1.5, 22], ['cyl', 'i', [0, 0, 24], 3, 1.6], ['mirror', 'x', ['box', 'i', [5.8, 0, 25], [1.2, 2, 8]]], ['box', 'i', [0, 0, 24.6], [12.6, 2, 1.4]]] };   // a lamp's post, and a fork for the lamp
E.SHAPES.pgBeaconHead = { params: { on: 0 }, mats: { i: 'iron', s: 'steel' }, make: ({ on }) => [['cyl', 'i', [0, -5.4, 0], 3, 6.4, { r2: 5.2, rot: [-90, 0, 0] }], ['cyl', 's', [0, 1, 0], 5.7, 1.6, { rot: [-90, 0, 0] }], ['cyl', on ? '#fffbe0 none glow=1' : '#6a6a5c glaze', [0, 2.4, 0], 4.6, .6, { rot: [-90, 0, 0] }]] };   // the lamp, its glass to the front: lit, or its shutter down
trap(2, 'lamp', .42, {
  enter(x, y) { Object.assign(this, { lit: 0, a: Math.PI / 2, left: 0 }); this.sol = map.solid('pgBeacon', x, y, 0); }, wound() { sfx('hnd_lock'); }, strike() { this.left = 6; sfx('blip', { pitch: 1.6 }); },
  step(dt) {
    const [x, y] = this.P.thing, dx = mover.x - x, dy = mover.y - y, d = Math.hypot(dx, dy), way = Math.atan2(dy, dx); if (this.foot && this.left > 0) this.left = 6; this.left = d < LAMP.r ? Math.max(0, this.left - dt) : 0; const on = this.left > 0;
    if (!on && this.lit === 1) sfx('hnd_lock', { pitch: .8 }); this.lit = E.approach(this.lit, on ? 1 : 0, dt * (on ? 7 : 4)); if (on || this.k > 0) this.a = E.approachAng(this.a, way, dt * LAMP.turn);
    this.has = this.lit > .5 && Math.abs(E.angDiff(this.a, way)) < .16 && mover.z < 30 && Math.abs(E.angDiff(mover.facing, way + Math.PI)) < LAMP.eyes; if (this.has) mover.ail('blinded', { time: .6, from: this.sol });   // (it has him, and his back is not to it)
  },
  draw(r) {
    const [x, y] = this.P.thing, tall = MOV_tall(r.view), a = Math.round(this.a / (Math.PI / 12)) * (Math.PI / 12), c = Math.cos(this.a), n = Math.sin(this.a), k = this.lit; if (!r.visible(x, y, 0, 110, 110, 60)) return; r.shape('pgBeaconHead', x, y, LAMP.z * tall, { facing: a, params: { on: k > .3 || this.k > 0 ? 1 : 0 }, shadow: false, bias: .03 });
    if (k < .05) return; const S = shapeAt(r, x, y), d = Math.min(LAMP.r, Math.hypot(mover.x - x, mover.y - y)) + 16, w = 2 + d * .15, L = q => S([x + c * 5 - n * q, y + n * 5 + c * q, LAMP.z]), F = (q, e = 0) => r.w(x + c * (d + e) - n * q, y + n * (d + e) + c * q, 0), f = r.w(x + c * d, y + n * d, 0);
    r.decal(g => px.blend(g, .22 * k, 'normal', () => px.poly(g, arcOf(x + c * (d - 6), y + n * (d - 6), 0, w * 1.1, 0, Math.PI * 2, 18).map(p => r.w(p[0], p[1], 0)), '#ffe890')), { emissive: .4 * k });
    r.queue(x + c * d * .5, y + n * d * .5, 12, g => { px.glow(g, .6); for (const [q, o, c] of [[1, .2, '#ffe98a'], [.62, .2, '#fff0a8'], [.28, .26, '#fffbe0']]) px.blend(g, o * k, 'normal', () => px.poly(g, [L(-4 * q), L(4 * q), F(w * q), F(0, w * .7 * q), F(-w * q)], c)); px.glow(g, 0); }, { bias: .3, emissive: true });
  } });
E.SHAPES.pgCrane = { foot: [-5, -5, 5, 5], params: { on: 0 }, mats: { w: 'oak', d: 'walnut', s: 'granite', i: 'iron', m: '#c23a30 glaze', t: 'steel' }, make: ({ on }) => [['box', 's', [0, 0, 0], [12, 12, 4]], ['box', 'w', [0, 0, 4], [4, 4, 58]], ['box', 'w', [0, 15, 60], [3.4, 46, 3.4]], ['box', 'd', [0, 7.5, 47.5], [2, 2, 18], { rot: [-48, 0, 0] }], ['box', 'i', [0, -7, 57], [6, 7, 6]], ['cyl', 'i', [0, 36, 56], .7, 5],
  ['mirror', 'x', ['box', 'm', [4.3, 36, 47.6], [3.6, 5.4, 6.4]]], ['mirror', 'x', ['box', on ? '#dff6ff none glow=1' : 't', [4.3, 36, 44.4], [3.8, 5.6, 3.2]]], ['box', 'm', [0, 36, 53.4], [12.2, 5.4, 3.8]]] };   // a crane, and at the end of its arm a great red magnet, over the plate
// he hangs from what the magnet has: his fist straight up after the blade (at rig.hung.h over his feet, or lower with a long thing in it), that shoulder drawn up, his other arm out for balance and his legs treading air; all of him swings from
// that fist, wide as he is snatched up (t: the seconds since) and then slower. With a second blade both his arms are up
E.Humanoid.pose('pgHung', (J, w, rig) => {
  const o = rig.o, V = E.V3, U = rig.hung || { h: 30, t: 9 }, sh = o.shoulderHalf, hh = o.hipHalf, top = o.hipZ + o.torso, hd = o.neck + o.headR, big = .07 + .3 * Math.exp(-2.6 * U.t), a = big * Math.sin(U.t * 5.2 + .6), b = .8 * big * Math.sin(U.t * 5.2 - .7), t = U.t * (5 + 5 * Math.exp(-1.6 * U.t)), k = Math.sin(t), q = Math.sin(t - .8);
  const fist = [.7, U.two ? 3 : 1, U.h], lift = E.clamp((U.h - top - 7) * .7, 0, 1.6), shR = [.4, sh * .8, top + lift], shL = [-.3, -sh * .92, top + (U.two ? lift : -.9)], [eR, hR] = E.ik3(shR, fist, o.armUpper, o.armLower, [-.2, 1, -.3]), [eL, hL] = U.two ? E.ik3(shL, [.7, -3, U.h], o.armUpper, o.armLower, [-.2, -1, -.3]) : E.ik3(shL, [2.4 + 1.3 * q, -sh - 7, top - 2.6 + 1.6 * k], o.armUpper, o.armLower, [-.6, -.3, -1]);
  const P = { shC: [0, .2, top + lift * .4], shR, shL, head: [1.1, U.two ? 0 : -1.1, top + hd - .3], elbowR: eR, handR: hR, elbowL: eL, handL: hL, hipC: [-.5, 0, o.hipZ - .2], hipL: [-.5, -hh, o.hipZ - .4], hipR: [-.5, hh, o.hipZ], kneeL: [1.5 + 1.9 * k, -hh - .5, o.hipZ * .52], kneeR: [1.5 - 1.9 * k, hh + .5, o.hipZ * .53], footL: [-1.6 + 2.8 * q, -hh - .6, .6 + .9 * Math.abs(q)], footR: [-1.6 - 2.8 * q, hh + .6, .6 + .9 * Math.abs(q)] };
  for (const j in P) if (J[j]) { const v = V.sub(P[j], hR), x = v[0] * Math.cos(a) - v[2] * Math.sin(a), z = v[0] * Math.sin(a) + v[2] * Math.cos(a), y = v[1] * Math.cos(b) - z * Math.sin(b); J[j] = V.lerp(J[j], [hR[0] + x, hR[1] + y, hR[2] + v[1] * Math.sin(b) + z * Math.cos(b)], w); }
  if (J.bladeDir) J.bladeDir = V.norm(V.lerp(J.bladeDir, [-.05, U.two ? .1 : -.07, 1], w));
});
E.SHAPES.pgShoe = { mats: { i: 'steel' }, parts: [['mirror', 'x', ['box', 'i', [2, 0, 0], [1.2, 5, 1.2]]], ['box', 'i', [0, -2.4, 0], [5.2, 1.4, 1.2]]] };   // a horseshoe, for the magnet to play with
trap(3, 'magnet', .4, {
  sign: [PLATE(3).thing[0], PLATE(3).thing[1] + 6, 70], howto: 4,
  enter(x, y) { this.has = false; this.sol = map.solid('pgCrane', x, y, 0); this.iron = [[-19, 6, .4, [-7.4, 1, 42]], [17, -7, 2.2, [1, -6, 45]], [15, 13, 1.1, [7.6, -1, 41]]].map(([a, b, f, to], i) => ({ x: this.P.x + a, y: this.P.y + b, x0: this.P.x + a, y0: this.P.y + b, z: 0, v: 0, up: 0, f, i, to })); },   // (to: where on it each hangs: to either side and behind, clear of the blade)
  steel: () => !person(yrig) || (!PS.away && !!THINGS[PS.ready].steel),   // (has he steel in his hand, for it to hold? No person's body always has)
  ail: () => (person(yrig) ? 'pgHung' : 'lifted'),   // (Codex and Dan are lifted, each in its own way)
  bias(r) {   // (asked before he is drawn, in every view: from above a shape stands taller and further up the screen than its place on the ground, the magnet with it, and he is drawn up there, his blade's end between its poles)
    const T = MOV_tall(r.view), U = yrig && yrig.hung; if (!this.has || !person(yrig) || !U || !(T > 1.01) || !(PGH.holdK > 0)) return 0; const z0 = PGH.holdZ = map.groundAt(mover.x, mover.y, mover.r, mover.z), to = shapeAt(r, ...this.P.thing)([this.P.x, this.P.y, 46.5]), v = E.charView(r.view), o = r.w(this.P.x, this.P.y, z0 + E.AILMENTS.pgHung.floats * (mover.size || 1) * T)[1] + v.p(0, 0, (U.h + U.l) * (mover.size || 1))[1];
    PGH.holdZ = z0 + (o - to[1]) / (r.view.bz * (T - 1)); return 0;
  },
  wound() { sfx('pg_hum', { pitch: .6 }); },
  strike() { if (!this.steel()) { say(W('say.no_steel')); sfx('hnd_slip'); return; } const T = person(yrig) && yrig.tip && yrig.tip(), H = T && yrig.hand('R'), z = mover.size || 1, l = H ? Math.hypot(T[0] - H[0], T[1] - H[1], T[2] - H[2]) / z : 11, h = E.clamp(42 / z - l, 12, 30.2);
    yrig.hung = { h, l, t: 0, two: isHis('blades') }; E.AILMENTS.pgHung.floats = Math.max(1, 46.5 / z - h - l); this.has = mover.ail(this.ail(), { time: 2.8, from: this.sol }); sfx('clang', { pitch: .8 }); game.shake(1); },   // (l: how far it is from his fist to its end: that goes up between the poles)
  step(dt) {
    const P = this.P, on = this.k > .3 || this.has; if (this.has && !mover.ails(this.ail())) this.has = false; if (this.has && !this.steel()) { this.has = false; mover.ail(this.ail(), null); say(W('say.no_steel')); sfx('hnd_slip'); }
    if (this.has) { PS.flown = true; if (yrig.hung) yrig.hung.t += dt; mover.x += (P.x - mover.x) * Math.min(1, dt * 5); mover.y += (P.y - mover.y) * Math.min(1, dt * 5); }
    for (const q of this.iron) {                                        // (the horseshoes leap up to it and hang there, and drop as it lets go)
      if (on) { q.v = 0; const u = q.up; q.up = Math.min(1, q.up + dt * (1.6 + q.i * .5) * (1 + 3 * u)); if (u < 1 && q.up === 1) sfx('clang', { vol: .45, pitch: 1.7 + q.i * .2 }); const e = q.up * q.up; q.x = q.x0 + (P.x + q.to[0] - q.x0) * e; q.y = q.y0 + (P.y + q.to[1] - q.y0) * e; q.z = 43 * e; }
      else if (q.up > 0) { q.v += 520 * dt; q.z -= q.v * dt; q.x += (q.x0 - q.x) * Math.min(1, dt * 7); q.y += (q.y0 - q.y) * Math.min(1, dt * 7); if (q.z <= 0) { q.z = 0; q.up = 0; q.v = 0; sfx('bump', { vol: .4, pitch: 1.8 }); game.particles.dust(q.x, q.y, 1, 2, { speed: 14 }); } }
    }
    if (this.sol.o.params === undefined || !!this.sol.o.params.on !== on) map.moveSolid(this.sol, undefined, undefined, undefined, { params: { on: on ? 1 : 0 } });
  },
  draw(r) {
    const P = this.P, k = Math.max(this.k, this.has ? 1 : 0); if (!r.visible(P.x, P.y, 0, 60, 60, 80)) return; if (this.has) { const c = shapeAt(r, ...P.thing)([P.x, P.y, 46]), u = r.view.scale; HIM.push([c[0] - 11 * u, c[1] - 11 * u, c[0] + 11 * u, c[1] + 16 * u]); }   // (no word over what holds him)
    for (const q of this.iron) if (!(q.up > 0)) r.shape('pgShoe', q.x, q.y, 0, { facing: q.f }); else r.queue(q.x, q.y, 40, g => {   // (in the air: from where it lay to the magnet as that is drawn, turning over)
      const S = shapeAt(r, ...P.thing), e = q.z / 43, a = r.w(q.x0, q.y0, 0), b = S([P.x + q.to[0], P.y + q.to[1], q.to[2]]), X = a[0] + (b[0] - a[0]) * e, Y = a[1] + (b[1] - a[1]) * e, t = q.f + 5 * e, k = r.view.scale * 2.4, c = Math.cos(t) * k, n = Math.sin(t) * k, L = (u, v) => [X + u * c - v * n, Y + u * n + v * c], Q = [L(-1, 1), L(-1, -.7), L(1, -.7), L(1, 1)]; for (const [w, l] of [[3, '#2c2e3a'], [1, '#d4dae6']]) for (let i = 1; i < 4; i++) px.line(g, Q[i - 1][0], Q[i - 1][1], Q[i][0], Q[i][1], l, w); }, { bias: q.to[1] < -3 ? -.5 : .5 });
    if (k > .1) r.queue(P.x, P.y, 60, g => { const S = shapeAt(r, ...P.thing); px.glow(g, .8); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (yt * 1.9 + i / 3) % 1, z = 43 - 15 * u, w = 2.4 + 4.6 * u; px.blend(g, .9 * k * (1 - u), 'normal', () => strung(g, S, [-1, -.5, 0, .5, 1].map(q => [P.x + d * (5 + 3 * u) + q * w, P.y + 3, z - 2.6 * (1 - q * q)]), d < 0 ? '#ff8a78' : '#8ad0ff')); } px.glow(g, 0); }, { emissive: true, bias: -.4 });   // (what pulls, under either pole)
  } });
E.SHAPES.pgBellGate = { foot: [-19, -3, 19, 3], params: { a: 0 }, mats: { w: 'oak', d: 'walnut', b: 'bronze', i: 'iron' }, make: ({ a }) => [['mirror', 'x', ['box', 'w', [17, 0, 0], [3.6, 4, 40]]], ['mirror', 'x', ['box', 'd', [17, 0, 0], [5, 9, 2.4]]], ['box', 'w', [0, 0, 38], [42, 4.4, 3.8]], ['box', 'd', [0, 0, 41.8], [46, 6.4, 1.6]],
  ['group', [0, 0, 37.6], [a, 0, 0], [['cyl', 'i', [0, 0, -4], 1.1, 4], ['lathe', 'b', [0, 0, -20], [[8.8, 0], [8.4, 1.4], [6.9, 4], [5.6, 9], [4.8, 13], [2.6, 15.6], [0, 16.4]]], ['ball', 'i', [0, 0, -20.6], 2]]]] };   // a great bell in a gate of its own, swung by a degrees
trap(4, 'bell', .42, {
  sign: [PLATE(4).thing[0], PLATE(4).thing[1] + 6, 50],
  enter(x, y) { Object.assign(this, { a: 0, w: 0, wave: 9, hit: false, drawn: 0 }); this.sol = map.solid('pgBellGate', x, y, 0, { params: { a: 0 } }); },
  wound() { sfx('hnd_rope', { vol: .7 }); }, strike() { this.w = 330; this.due = true; }, cut() { this.w = 240; this.ring(); },
  ring() { this.wave = 0; this.met = false; sfx('pg_toll'); game.shake(1.3); const [x, y] = this.P.thing; game.particles.dust(x, y, 1, 6, { speed: 40 }); },
  step(dt) {
    const [x, y] = this.P.thing; if (this.k > 0 && this.set) this.a = E.approach(this.a, -30 * this.k, dt * 110); else { this.w += (-this.a * 62 - this.w * 1.1) * dt; this.a += this.w * dt; if (Math.abs(this.a) < .5 && Math.abs(this.w) < 6) this.a = this.w = 0; }   // (drawn back as he stands there; let go, it swings)
    if (this.due && this.a > 6) { this.due = false; this.ring(); }
    this.wave += dt; const R = 150 * this.wave, d = Math.hypot(mover.x - x, mover.y - y); if (R < 115 && !this.met && R > d) { this.met = true; if (mover.ail('deafened', { time: 2 * (1 - d / 170), from: this.sol })) sfx('pg_ears', { vol: 1 - d / 140 }); }   // (the ring runs out over the ground, and has him as it comes to him)
    const a = Math.round(this.a / 5) * 5; if (a !== this.drawn) { this.drawn = a; map.moveSolid(this.sol, undefined, undefined, undefined, { params: { a } }); }
  },
  draw(r) { const [x, y] = this.P.thing, R = 150 * this.wave; if (R < 115) r.decal(g => { for (const q of [0, 9, 17]) if (R > q + 4) r.groundRing(x, y, R - q, q ? '#ffd890' : '#fffbe0', (1 - R / 125) * (1 - q / 30), 0); }, { emissive: .5 }); } });
E.SHAPES.pgScarecrow = { foot: [-2.4, -2.4, 2.4, 2.4], params: { up: 0 }, mats: { w: 'walnut', c: '#5a4a6a cloth fold=3', s: 'straw', p: '#d9822b noise', h: '#3a2e28 cloth', k: '#1c1210', f: '#ffd23a none glow=1' }, make: ({ up }) => {   // a scarecrow, a pumpkin for a head: hanging there, or awake; cut down, a heap (up: -1)
  if (up < 0) return [['cyl', 'w', [0, 0, 0], 1.3, 9], ['rock', 's', [4, 3, 1], 5, { sz: .5, seed: 3 }], ['box', 'c', [2, 3, 1.6], [14, 9, 2.4], { rot: 18 }], ['ball', 'p', [-7, 6, 3.4], 3.8, { sz: .86 }], ['cyl', 'h', [-12, 2, 0], 4.6, .8]];
  const arm = up ? [0, -46, 0] : [0, 20, 0]; return [['cyl', 'w', [0, 0, 0], 1.3, 24], ['lathe', 'c', [0, 0, 6.6], [[5.6, 0], [4.6, 5], [3.7, 11], [4.3, 15.6], [2, 17.6]]], ['ring', 9, 4.8, ['cyl', 's', [0, 0, 4], .7, 3.6]], ['cyl', 'w', [0, 0, 12.6], 4.2, 1.2],
    ...[0, 180].map(z => ['group', [z ? -3.4 : 3.4, 0, 21.4], [0, 0, z], [['group', [0, 0, 0], arm, [['cyl', 'c', [0, 0, 0], 2.1, 10, { r2: 2.8, rot: [0, 90, 0] }], ['ring', 4, .7, ['cyl', 's', [10, 0, 0], .55, 4.6, { rot: [0, 90, 0] }]]]]]]),
    ['group', [0, .6, 24], [up ? 6 : -34, 0, 0], [['ball', 'p', [0, 0, 4], 4.4, { sz: .9 }], ['mirror', 'x', ['box', up ? 'f' : 'k', [1.7, 3.6, 4], [1.6, 1.4, 1.7]]], ['box', up ? 'f' : 'k', [0, 3.6, 1.6], [4.4, 1.4, up ? 1.6 : .7]], ['cyl', 'h', [0, 0, 7], 6.4, .8], ['cyl', 'h', [0, 0, 7.6], 3.2, 5, { r2: 1 }]]]]; } };
const CROW = E.sprite(['..kk...', 'ykkkk..', '..kkkkk', '..kkkk.', '...y...'], { k: '#1e1a26', y: '#e0a030' }), CROW_UP = E.sprite(['k.....k', 'kk...kk', '.kkkkk.', '..kkky.', '...k...'], { k: '#1e1a26', y: '#e0a030' }), CROW_DN = E.sprite(['.......', '..kkky.', '.kkkkk.', 'kk.k.kk', 'k.....k'], { k: '#1e1a26', y: '#e0a030' });
trap(5, 'scarecrow', .5, {
  sign: [PLATE(5).thing[0], PLATE(5).thing[1] + 6, 46],
  enter(x, y) { Object.assign(this, { up: 0, down: 0, awake: 0 }); this.sol = map.solid('pgScarecrow', x, y, 0, { params: { up: 0 }, shadow: false }); this.crows = [[-11, 24], [10, 24], [2, 41]].map(([d, z], i) => ({ d, z, i, t: 0, fly: false, a: [2.6, .4, 4.9][i] })); },
  pose(up) { if (up !== this.up) { this.up = up; map.moveSolid(this.sol, undefined, undefined, undefined, { params: { up } }); } },
  wound() { sfx('hnd_lid_lift', { pitch: .7 }); },
  strike() { if (this.down > 0) return; this.awake = 2.4; this.pose(1); sfx('pg_caw'); sfx('monScreech', { vol: .5 }); game.shake(1.4); for (const c of this.crows) if (!c.fly) { c.fly = true; c.t = 0; } mover.ail('afraid', { time: 2.4, from: this.sol }); },
  stands() { return !(this.down > 0); },
  cut() { const [x, y] = this.P.thing, a = Math.atan2(y - mover.y, x - mover.x), early = this.set || this.awake <= 0; this.down = 7; this.awake = 0; this.set = false; this.k = this.t = 0; this.pose(-1); sfx('thud', { pitch: 1.3 }); sfx('swing', { vol: .5 }); chips(x, y, 14, 18, ['#e8c868', '#c8a040', '#fff0b0', '#d9822b'], { a, sp: 70, up: 70 }); for (const c of this.crows) if (!c.fly) { c.fly = true; c.t = 0; } if (early || mover.ails('afraid')) { mover.ail('afraid', null); say(W('say.only_straw')); } },
  step(dt) {
    const [x, y] = this.P.thing; if (this.down > 0) { this.k = 0; this.set = false; if ((this.down -= dt) <= 0) { this.set = true; this.pose(0); game.particles.dust(x, y, 1, 5, { speed: 24 }); sfx('pg_loose'); } } else { this.awake = Math.max(0, this.awake - dt); if (this.awake <= 0 && this.up > 0) this.pose(0); }
    for (const c of this.crows) if (c.fly && (c.t += dt) > 7 && !this.awake && !(this.down > 0)) c.fly = false;   // (and the crows come back to it)
  },
  draw(r) {
    const [x, y] = this.P.thing, S = shapeAt(r, x, y), j = this.k > 0 && this.up === 0 ? Math.round(Math.sin(yt * 60)) : 0; if (!r.visible(x, y, 0, 130, 130, 90)) return; r.shadow(x, y, 7, .4);
    for (const c of this.crows) { const u = c.fly ? c.t : 0; if (c.fly && u > 2.2) { if (u < 6) continue; } const v = c.fly ? (u < 3 ? u : (7 - u) * 1.4) : 0, q = c.fly ? [x + c.d + Math.cos(c.a) * 62 * v, y + Math.sin(c.a) * 62 * v, c.z + 34 * v + 3 * Math.sin(v * 9)] : [x + c.d, y, c.z];
      r.queue(q[0], q[1] + .5, q[2], g => { const p = c.fly ? r.w(q[0], q[1], q[2] * MOV_tall(r.view)) : S(q); px.sprite(g, c.fly ? (Math.floor(yt * 11 + c.i) & 1 ? CROW_UP : CROW_DN) : CROW, Math.round(p[0]) - 3 + j, Math.round(p[1]) - 5, Math.cos(c.a) * r.view.p(1, 0, 0)[0] > 0 && c.fly); }, { bias: .1 }); }
  } });

// the web: eight threads hold him, each from a place on him to a stake or to the ground round the plate, and they go one after another (GONE: in which order)
const THREADS = Array.from({ length: 8 }, (_, i) => { const P = PLATE(6), a = (i * 45 + 22) * Math.PI / 180; return a > Math.PI && i !== 6 ? [P.x + (Math.cos(a) < 0 ? -17 : 17), P.thing[1], 20 + 8 * (i & 1)] : [P.x + Math.cos(a) * 20, P.y + Math.sin(a) * 20, 0]; }), GONE = [3, 6, 1, 4, 7, 2, 5, 0];
E.SHAPES.pgWebPosts = { foot: [-19, -2.4, 19, 2.4], mats: { w: 'birch', d: 'walnut' }, parts: [['cyl', 'w', [-17, 0, 0], 2, 35, { r2: 1.4 }], ['cyl', 'w', [17, 0, 0], 2, 33, { r2: 1.4 }], ['box', 'd', [0, 0, 32], [37, 1.4, 1.4], { rot: [0, 3, 0] }], ['cyl', 'w', [17, 0, 24], .9, 8, { r2: .3, rot: [0, 58, 0] }], ['cyl', 'w', [-17, 0, 27], .9, 7, { r2: .3, rot: [0, -50, 0] }]] };   // two dead stakes and a bough across, for a web to hang between
trap(6, 'web', .44, {
  enter(x, y) { Object.assign(this, { has: false, torn: 0, left: 8, snaps: [], fly: 9 }); this.sol = map.solid('pgWebPosts', x, y, 0); },
  wound() { sfx('bst_skitter', { vol: .6 }); }, strike() { if (this.torn > 0 || !mover.ail('stuck', { time: 7 })) return; this.has = true; this.left = 8; this.fly = 0; sfx('hnd_whoosh', { pitch: 1.5, vol: .7 }); sfx('hnd_grip'); },
  step(dt) {
    this.fly += dt; if (this.torn > 0) { this.set = false; this.k = 0; if ((this.torn -= dt) <= 0) this.set = true; } for (const s of this.snaps) s.t += dt; this.snaps = this.snaps.filter(s => s.t < .3);
    if (this.has) {
      const q = mover.ails('stuck'), n = Math.ceil(q * 8 - .01); while (this.left > n) { const i = GONE[8 - this.left]; this.left--; this.snaps.push({ i, t: 0 }); sfx('pg_snap', { pitch: .9 + .1 * (8 - this.left) }); const p = THREADS[i]; chips((p[0] + mover.x) / 2, (p[1] + mover.y) / 2, 10, 3, ['#ffffff', '#dfe6f4'], { sp: 34, up: 30, max: .5 }); }
      if (!(q > 0)) { this.has = false; this.torn = 2.5; if (mover.freedBy === 'struggle') say(W('say.broke_free')); }
    }
  },
  stands() { return !this.has && !(this.torn > 0); }, cut() { this.torn = 6; const [x, y] = this.P.thing; sfx('pg_snap', { pitch: .6 }); chips(x, y, 16, 14, ['#ffffff', '#dfe6f4'], { sp: 50, up: 40 }); },   // (a cut has the web down before it has him)
  draw(r) {
    const [x, y] = this.P.thing, S = shapeAt(r, x, y), whole = !(this.torn > 0), t = yt; if (!r.visible(x, y, 0, 60, 60, 60)) return; const at = (a, R) => [x + Math.cos(a) * R * 1.04, y + .4, 17.5 + Math.sin(a) * R * .86 + (whole ? .4 * Math.sin(t * 3 + a) : 0)];
    r.queue(x, y, 0, g => { px.blend(g, .85, 'normal', () => {
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .16; if (whole || i % 3 === 0) strung(g, S, [whole ? [x, y + .4, 17.5] : at(a, 9), at(a, 15.5)], '#e8eefc'); if (whole) for (const R of [4, 7.6, 11.4]) strung(g, S, [at(a, R), at(a + Math.PI / 5, R)], '#f8fbff'); }
    }); }, { bias: .02 });
    const sp = this.has || !whole ? [x + 9, y + 1, 30] : [x + 1.5 * Math.sin(t * 1.3), y + 1, 17.5 + (this.k > 0 ? 3 * Math.sin(t * 40) * this.k : 1.2 * Math.sin(t * .9))]; r.queue(x, y, 0, g => { const p = S(sp), X = Math.round(p[0]), Y = Math.round(p[1]); for (const d of [-1, 1]) for (const k of [-2, 0, 2]) { px.line(g, X, Y, X + d * 3, Y + k - 1, '#1c1420'); px.dot(g, X + d * 4, Y + k + 1, '#1c1420'); } px.disc(g, X, Y, 1.6, '#2c2030'); px.dot(g, X, Y - 1, '#c83a4a'); }, { bias: .06 });   // (and who made it)
    const him = i => onHim(r, [.95, .2, .6, .1, .7, .35, .85, .5][i]), end = p => p[2] ? S(p) : r.w(p[0], p[1], 0), near = p => (p[0] - mover.x) * r.view.fx + (p[1] - mover.y) * r.view.fy > 0 ? .45 : -.45;
    if (this.has) { for (const i of GONE.slice(8 - this.left)) { const p = THREADS[i], u = Math.min(1, this.fly / .12); r.queue(mover.x, mover.y, mover.z, g => { const a = him(i), b = end(p), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 1.2]; if (u < 1) { const o = S(sp); px.line(g, o[0], o[1], o[0] + (a[0] - o[0]) * u, o[1] + (a[1] - o[1]) * u, '#ffffff', 2); return; } px.line(g, a[0], a[1], m[0], m[1], '#ffffff'); px.line(g, m[0], m[1], b[0], b[1], '#dfe8f8'); if (i & 1) px.line(g, a[0], a[1] + 1, m[0], m[1] + 1, '#c4d0e8'); }, { bias: near(p) }); }
      if (person(yrig) && yrig.J.handL) r.queue(mover.x, mover.y, mover.z, g => { const J = yrig.J, L = (a, b) => { const p = onHero(r, a), q = onHero(r, b); px.line(g, p[0], p[1], q[0], q[1], '#f4f8ff'); }; if (this.left > 5) L(J.shL, J.hipR); if (this.left > 3) L(J.shR, J.hipL); if (this.left > 1) L(J.kneeL, J.kneeR); }, { bias: .5 }); }
    for (const s of this.snaps) r.queue(mover.x, mover.y, mover.z, g => { const p = THREADS[s.i], b = end(p), a = him(s.i), u = 1 - s.t / .3, w = Math.sin(s.t * 50) * 4 * u; px.blend(g, u, 'normal', () => { px.line(g, b[0], b[1], b[0] + (a[0] - b[0]) * .45 * u + w, b[1] + (a[1] - b[1]) * .45 * u, '#ffffff'); px.line(g, a[0], a[1], a[0] + (b[0] - a[0]) * .3 * u, a[1] + (b[1] - a[1]) * .3 * u + 3 * (1 - u), '#ffffff'); }); }, { bias: near(THREADS[s.i]) });
  } });
E.SHAPES.pgWhirl = { foot: [-4, -4, 4, 4], params: { a: 0 }, mats: { w: 'walnut', s: 'granite', r: '#d8403c glaze', c: '#f4ecd8 glaze', g: 'gold' }, make: ({ a }) => [['cyl', 's', [0, 0, 0], 5, 2.6], ['cyl', 'w', [0, 0, 2.6], 1.5, 26], ['group', [0, 0, 27], a, [['cyl', 'g', [0, 0, 0], 2.4, 2.4], ...[0, 1, 2, 3].flatMap(i => [['group', [0, 0, 1], i * 90, [['box', 'w', [5.6, 0, 0], [9, 1, 1]], ['ball', i & 1 ? 'r' : 'c', [11, 0, .6], 2.9]]]])]], ['ball', 'g', [0, 0, 31], 1.7]] };   // a whirligig: four cups on a post, that go round with the plate
trap(7, 'whirl', .95, {
  enter(x, y) { Object.assign(this, { a: 0, w: 0, drawn: 0 }); this.sol = map.solid('pgWhirl', x, y, 0, { shadow: false }); }, wound() { sfx('pg_whirr'); },
  strike() { const a = Math.atan2(mover.y - this.P.y, mover.x - this.P.x), b = Math.hypot(mover.x - this.P.x, mover.y - this.P.y) > 3 ? a : mover.facing + Math.PI / 2; mover.ail('dizzy', { time: 2.6 }); mover.vx += Math.cos(b) * 85; mover.vy += Math.sin(b) * 85; sfx('hnd_whoosh', { pitch: 1.3 }); game.particles.dust(mover.x, mover.y, 1, 8, { speed: 40 }); },
  step(dt) {
    const on = this.foot && this.set && this.k > 0; this.w = on ? 1.5 + 14 * this.k * this.k : E.approach(this.w, 0, dt * 9); this.a += this.w * dt; if (on && mover.onGround && !mover.action) { const n = this.w * dt, x = mover.x - this.P.x, y = mover.y - this.P.y, c = Math.cos(n), s = Math.sin(n); mover.facing += n; mover.x = this.P.x + x * c - y * s; mover.y = this.P.y + x * s + y * c; }   // (he goes round with it, wherever on it he stands)
    if (this.w > 9 && Math.random() < dt * 30) { const a = Math.random() * 6.28; game.particles.dust(this.P.x + Math.cos(a) * 14, this.P.y + Math.sin(a) * 14, 1, 1, { speed: 20 }); }
    const a = Math.round(this.a * 180 / Math.PI / 15) * 15 % 90; if (a !== this.drawn) { this.drawn = a; map.moveSolid(this.sol, undefined, undefined, undefined, { params: { a } }); }
    if (mover.freed === 'dizzy' && mover.freedBy === 'struggle') say(W('say.shook_off'));
  },
  draw(r) { const { x, y } = this.P; r.shadow(...this.P.thing, 6, .4); if (this.w < .2 || !r.visible(x, y, 0, 40, 40, 10)) return; const k = Math.min(1, this.w / 5); r.decal(g => px.blend(g, .9 * k, 'normal', () => { for (let i = 0; i < 12; i++) { const a = this.a + i * Math.PI / 6, P = [...arcOf(x, y, 0, 13.6, a, a + Math.PI / 6, 3), ...arcOf(x, y, 0, 9.4, a + Math.PI / 6 - .5, a - .5, 3)].map(p => r.w(p[0], p[1], 0)); px.poly(g, P, i & 1 ? '#d8403c' : '#fff6e2'); } })); } });   // (its rim, striped, going round)
E.SHAPES.pgVent = { foot: [-10, -9, 10, 4], mats: { s: 'granite', p: 'steel', n: 'snow', c: 'ice', k: '#141c28' }, parts: [['box', 's', [0, -3, 0], [20, 13, 6]], ['box', 'n', [0, -3.4, 6], [18, 10, 1]], ['cyl', 'p', [0, -4, 6.6], 5.2, 8], ['ball', 'p', [0, -4, 15.4], 5.6], ['cyl', 'p', [0, -3, 15.6], 5, 10, { r2: 7.2, rot: [-102, 0, 0] }], ['cyl', 'n', [0, 5.6, 13.8], 7.6, 1.8, { rot: [-102, 0, 0] }], ['cyl', 'k', [0, 7.2, 13.4], 5.8, .5, { rot: [-102, 0, 0] }], ...[[-5, 5.4, 4.6], [-1.6, 6.4, 3], [2.4, 5.6, 5], [5.4, 4.8, 3.4]].map(([x, h, z]) => ['cyl', 'c', [x, 7, z], .2, h, { r2: 1.3 }])] };   // a pipe's mouth, white with frost, icicles on its lip
trap(8, 'vent', .42, {
  enter(x, y) { this.chill = 0; this.sol = map.solid('pgVent', x, y, 0); }, wound() { sfx('pg_hiss'); },
  strike() { const [x, y] = this.P.thing; this.has = mover.ail('frozen', { time: 2.8 }); sfx('hnd_ice_take'); game.shake(1); puffs(x, y + 10, { n: 16, z: 11, col: MIST, size: 3.4, wide: 5, vy: 74, up: 6, max: .8 }); chips(mover.x, mover.y, mover.z + 8, 10, ['#ffffff', '#c0ecfb'], { sp: 60 }); },
  step(dt) {
    const [x, y] = this.P.thing; if (this.k > 0 && this.set && Math.random() < dt * 40 * (.4 + this.k)) puffs(x, y + 9, { z: 12, col: MIST, size: 1.6 + 1.6 * this.k, wide: 3, vy: 26 + 30 * this.k, up: 6, max: .5 }); else if (Math.random() < dt * 1.6) puffs(x, y + 9, { z: 10, col: MIST, size: 1.4, wide: 3, vy: 9, up: -3, max: 1.1 });
    if (this.has && mover.struggled) { sfx('crack', { vol: .7, pitch: 1.3 }); chips(mover.x, mover.y, mover.z + 12, 6, ['#ffffff', '#c0ecfb', '#7cc4ea'], { sp: 60, up: 60 }); }
    if (this.has && !mover.ails('frozen')) { this.has = false; if (mover.freedBy === 'struggle') say(W('say.out_of_ice')); this.chill = .8; } if (this.chill > 0 && (this.chill -= dt) <= 0 && !mover.ails('hot')) mover.ail('cold', { time: 5, k: .8 });   // (and a breath later he feels it)
  } });
// the mire: how deep he is in it is what the page says (deep, 0 to 1), and the figure strains by it, his legs in it to the knee and drawn out a bit at each pull (sunk: units; what of them is under is gone: dips). Each throw of the stick to its other side rocks him up by MIRE.rock; a button, and time, take him down; out of the top of it he comes with a pop
const MIRE = { rock: .17, press: .07, sink: .035, most: 9 }, MUD_IN = ['#5a4028', '#7a5a38', '#3e2a1a'];
E.SHAPES.pgMireLog = { foot: [-1, -1, 1, 1], mats: { b: 'bark', o: 'oak', m: 'moss' }, parts: [['cyl', 'b', [-13, 3, 1.6], 3.4, 17, { rot: [0, 78, 0], r2: 2.8 }], ['cyl', 'o', [3.6, 3, 5.1], 2.5, .4, { rot: [0, 78, 0] }], ['box', 'm', [-8, 3, 5], [8, 3, 1], { rot: [0, -12, 0] }], ['cyl', 'b', [-5, 4, 4], .9, 7, { rot: [-24, 20, 0], r2: .3 }]] };   // a drowned log
trap(9, 'mire', .42, {
  enter(x, y) { Object.assign(this, { has: false, deep: 0, sunk: 0, sa: null, pull: false, in: 0, pool: 0 }); map.solid('pgMireLog', x + 4, y - 2, 0, { facing: 1.7 }); },
  wound() { sfx('pg_mire', { pitch: 1.2, vol: .7 }); }, strike() { Object.assign(this, { has: true, deep: .8, sa: null, in: 0 }); mover.vx = mover.vy = 0; mover.ail('pgMired', { k: this.deep }); sfx('pg_mire', { pitch: .8 }); chips(mover.x, mover.y, 1, 10, MUD_IN, { sp: 46, up: 60 }); },
  out() { this.has = false; mover.ail('pgMired', null); mover.vz = 150; mover.onGround = false; mover.vy = 46; sfx('pg_mire', { pitch: 1.7 }); sfx('pg_loose'); chips(mover.x, mover.y, 1, 18, MUD_IN, { sp: 80, up: 100, max: .8 }); this.t = 0; },
  step(dt, I) {
    this.pull = false; this.pool = E.approach(this.pool, this.has ? 1 : this.k > 0 && this.set ? .7 * this.k : 0, dt * (this.has ? 5 : 2)); this.sunk = E.approach(this.sunk, this.has ? 1 + 7 * this.deep : 0, dt * 60); if (!this.has) return; if (!mover.ails('pgMired')) { this.has = false; return; } this.in += dt;
    const m = I.move(), l = Math.hypot(m[0], m[1]), was = this.deep; if (l > .5) { const a = Math.atan2(m[1], m[0]); if (this.sa === null) this.sa = a; else if (Math.abs(E.angDiff(this.sa, a)) > 2) { this.sa = a; this.pull = true; this.deep -= MIRE.rock; } }
    if (['jump', 'attack', 'dodge', 'interact', 'pull'].some(a => I.pressed(a))) { this.deep += MIRE.press; sfx('pg_mire', { pitch: .7, vol: .6 }); } this.deep = Math.min(1, this.deep + MIRE.sink * dt);
    if (this.pull) { sfx('hnd_struggle', { vol: .8, pitch: .8 }); chips(mover.x, mover.y, 1, 5, MUD_IN, { sp: 50, up: 50 }); } else if (Math.floor(this.in * 1.7) !== Math.floor((this.in - dt) * 1.7)) sfx('pg_mire', { pitch: .9 + .3 * was, vol: .35 });
    if (this.deep <= 0) { this.out(); say(W('say.out_of_mire')); } else if (this.in > MIRE.most) { this.out(); say(W('say.spat_out')); } else mover.ail('pgMired', { k: Math.max(.05, this.deep) });
  },
  state() { return this.has ? Object.assign({ wade: this.sunk, sheathe: true }, this.pull ? { struggled: true } : null) : null; },   // (what his right hand has he puts by meanwhile: he wants both arms, and it would hang in the mud)
  low() { return this.sunk * (PS.id === 'dan' ? .72 : .55); }, words() { if (this.has && !person(yrig)) PGH.z = mover.z - this.low(); },   // (a body that has no word for it is drawn lower by so much)
  over() { return this.pool; },   // (and the plate's light is under it)
  /** his legs on the screen, a leg each: { up: the parts of it over the mud, under: those in it, [[a point, a point, how thick], ...], at: where it goes in, R: how wide the mud stands up round it }. A body that is no person's is in one hole, as
   *  wide as it stands, and what hangs down past its near rim is not seen (deep: how far, in pixels) */
  dips(r) {
    const u = r.view.scale * (mover.size || 1), S = p => onHero(r, p); if (!person(yrig)) { const at = r.w(mover.x, mover.y, 0); return [{ up: [], under: [], at, R: (PS.id === 'dan' ? 7.6 : 5) * (mover.size || 1), deep: r.w(mover.x, mover.y, -this.low() * MOV_tall(r.view))[1] - at[1] + (PS.id === 'dan' ? 5 : 8) * u / 1.5 }]; }
    const J = yrig.J, z = this.sunk / (mover.size || 1), V = E.V3, W = yrig.o.limbW / 2; return ['L', 'R'].map(s => {
      const P = [J['hip' + s], J['knee' + s], J['foot' + s]], up = [], under = []; let at = null; for (let i = 0; i < 2; i++) { const a = P[i], b = P[i + 1], w = (i ? 1.25 : 1.5) * W * u, D = p => S([p[0], p[1], p[2] - z]); if (a[2] > z && b[2] > z) up.push([D(a), D(b), w]); else if (a[2] <= z) under.push([D(a), D(b), w]); else { const m = V.lerp(a, b, (a[2] - z) / (a[2] - b[2])); at = D(m); up.push([D(a), at, w]); under.push([at, D(b), w]); } }
      return { up, under, at, R: 3.3 * (mover.size || 1) };
    });
  },
  draw(r) {
    const { x, y } = this.P, [u, v] = this.P.thing, t = yt; if (!r.visible(u, v, 0, 60, 70, 20)) return; const blob = (cx, cy, R, c, sd, deep = .8) => arcOf(cx, cy, 0, 1, 0, Math.PI * 2, 20).slice(0, 20).map((p, i) => { const a = i * Math.PI / 10, q = R * (1 + .12 * Math.sin(a * 3 + sd) + .06 * Math.sin(a * 5 + sd * 2)); return r.w(cx + Math.cos(a) * q * 1.15, cy + Math.sin(a) * q * deep, 0); }), his = R => blob(this.has ? mover.x : x, this.has ? mover.y : y, R, '', 2, 1.05);   // (his: the pool that comes up under him, over all of the plate)
    for (const [a, b, s] of [[-17, 3, 1.2], [-12, -8, 1.5], [18, -6, 1.4], [21, 4, 1.1]]) r.shape('grass', u + a, v + b, 0, { scale: s, shadow: false });
    r.decal(g => { for (const [R, c] of [[17, '#4a3422'], [15, '#6a4c30'], [9, '#5a4028']]) px.poly(g, blob(u, v + 3, R, c, 1), c); if (this.pool > .03) { const q = this.has ? 1 : this.pool; for (const [R, c] of [[17.5 * q, '#4a3422'], [15.5 * q, '#6a4c30']]) px.poly(g, his(R), c); }
      for (let i = 0; i < 5; i++) { const s = (t * .45 + i * .37) % 1, inn = this.has && i > 1, a = i * 2.4 + Math.floor(t * .45 + i * .37) * 1.7, bx = (inn ? mover.x : u) + Math.cos(a) * 9, by = (inn ? mover.y : v + 3) + Math.sin(a) * 6, p = r.w(bx, by, 0), R = 2.2 * r.view.scale / 1.5; if (s < .7) { px.ell(g, p[0], p[1], R * s * 1.4, R * s, '#8a6844'); px.dot(g, p[0] - 1, p[1] - 1, '#c8a880'); } else if (s < .8) px.dot(g, p[0], p[1] - 2, '#8a6844'); } });   // (its bubbles)
    if (!this.has || !(this.sunk > .5)) return; const L = this.dips(r), far = (q, a, b) => { const X = b[0] - a[0], Y = b[1] - a[1], k = E.clamp(((q[0] - a[0]) * X + (q[1] - a[1]) * Y) / (X * X + Y * Y || 1), 0, 1); return Math.hypot(a[0] + X * k - q[0], a[1] + Y * k - q[1]); }, mud = his(15.5), inMud = (x, y) => { let on = false; for (let i = 0, j = 19; i < 20; j = i++) { const a = mud[i], b = mud[j]; if (a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; };
    // round each leg the mud stands up in a ring: its far side behind him; its near side over him, and before it nothing but mud: what of his legs is under it is painted out, pixel by pixel, but where another part of him stands before that
    const heap = (g, near) => { for (const l of L) { if (!l.at) continue; const put = (x, y, c) => { if (!near || !L.some(m => m.up.some(q => far([x, y], q[0], q[1]) < q[2] + .4 && (m !== l || y < l.at[1])))) px.dot(g, x, y, c); };
      if (near) for (const [a, b, w] of l.under) for (let y = Math.floor(Math.min(a[1], b[1]) - w); y <= Math.max(a[1], b[1]) + w + 2; y++) for (let x = Math.floor(Math.min(a[0], b[0]) - w - 2); x <= Math.max(a[0], b[0]) + w + 2; x++) if (y > l.at[1] && far([x, y], a, b) < w + 1.6 && inMud(x, y)) put(x, y, '#6a4c30');
      if (near && l.deep) { const ax = l.R * r.view.scale * 1.25, ay = ax * Math.max(.34, Math.abs(r.view.by) / r.view.scale * .8); for (let x = Math.ceil(l.at[0] - ax); x <= l.at[0] + ax; x++) { const y0 = l.at[1] + ay * Math.sqrt(Math.max(0, 1 - ((x - l.at[0]) / ax) ** 2)); for (let y = Math.floor(y0); y <= y0 + Math.max(2, l.deep - ay); y++) if (inMud(x, y)) put(x, y, '#6a4c30'); } }
      const k = r.view.scale, ax = l.R * k * (1.25 + .1 * Math.sin(yt * 5)), ay = ax * Math.max(.34, Math.abs(r.view.by) / r.view.scale * .8), hi = 1.1 * k; for (let i = 0; i <= 26; i++) { const t = Math.PI * i / 26 + (near ? 0 : Math.PI), x = l.at[0] + Math.cos(t) * ax, y = l.at[1] + Math.sin(t) * ay, h = Math.round(hi * (.8 + .5 * Math.sin(i * 1.7 + l.R * 9))); for (let j = -1; j <= h; j++) put(Math.round(x), Math.round(y) - j, j < 0 ? '#3e2a1a' : j === h ? '#a07c52' : near ? '#7a5a38' : '#5a4028'); } } };
    r.queue(mover.x, mover.y, 0, g => heap(g, false), { bias: -.4 }); r.queue(mover.x, mover.y, 0, g => heap(g, true), { bias: .6 });
  } });
E.SHAPES.pgShroom = { foot: [-5, -5, 5, 5], params: { s: 0 }, mats: { t: '#efe4c8 noise', c: '#a8327a glaze', g: '#e8b8d0', d: '#fff6ee' }, make: ({ s }) => { const R = 11 + 1.1 * s, h = 17 + .9 * s, H = 9.5 + 1.5 * s; return [['lathe', 't', [0, 0, 0], [[5.4, 0], [4, 4], [3.4, 10], [4, h]]], ['cyl', 'g', [0, 0, h - 1.4], R - .8, 1.6], ['lathe', 'c', [0, 0, h], [[R, 0], [R + .4, 1.6], [R * .82, H * .6], [R * .46, H * .9], [0, H]]], ...[[.2, .74], [1.5, .8], [2.7, .7], [3.9, .82], [5.1, .72], [.9, .34], [3.3, .36], [5, .3]].map(([a, q]) => ['ball', 'd', [Math.cos(a) * R * q, Math.sin(a) * R * q, h + H * (1 - q * q) * .92 + .2], 1.7 + .12 * s])]; } };   // a toadstool as tall as his chest (s: how far it has swollen; below 0 it has let go of its breath)
trap(10, 'mushroom', .5, {
  enter(x, y) { Object.assign(this, { s: 0, sag: 0 }); this.sol = map.solid('pgShroom', x, y, 0, { params: { s: 0 } }); }, wound() { sfx('pg_mire', { pitch: 1.5, vol: .5 }); },
  strike() { const [x, y] = this.P.thing; this.sag = 1.6; mover.ail('sick', { time: 7 }); sfx('pg_puff'); game.shake(.8); puffs(x, y + 6, { n: 18, z: 18, col: SPORE, size: 3.6, wide: 8, vy: 52, up: 9, max: 1.3 }); chips(x, y + 4, 22, 14, ['#d8f08c', '#9ccc4a'], { a: Math.PI / 2, sp: 60, up: 40 }); },
  step(dt) {
    this.sag = Math.max(0, this.sag - dt); const s = this.k > 0 && this.set ? Math.round(this.k * 4 + .5 * Math.sin(yt * 50) * this.k) : this.sag > 0 ? -Math.ceil(this.sag * 2) : 0; if (s !== this.s) { this.s = s; map.moveSolid(this.sol, undefined, undefined, undefined, { params: { s } }); }
    if (mover.ails('sick') && AILED.heaves >= 2) { mover.ail('sick', null); say(W('say.better_out')); sfx('hnd_breath_out'); }
  } });
E.SHAPES.pgGasPipe = { foot: [-4, -4, 4, 4], mats: { r: 'rusted', i: 'iron', k: '#1c1a14' }, parts: [['cyl', 'i', [0, 0, 0], 4.4, 2], ['cyl', 'r', [0, 0, 2], 2.8, 9], ['ball', 'r', [0, 0, 11.6], 3.2], ['cyl', 'r', [0, 0, 11.6], 2.8, 7.4, { rot: [-90, 0, 0] }], ['cyl', 'i', [0, 6, 11.6], 3.6, 1.8, { rot: [-90, 0, 0] }], ['cyl', 'k', [0, 7.6, 11.6], 2.2, .4, { rot: [-90, 0, 0] }], ['cyl', 'r', [0, -.4, 4], 1.7, 17, { rot: [0, 90, 0] }], ['cyl', 'i', [7, -.4, 4], 2.5, 1.6, { rot: [0, 90, 0] }]] };   // a rusted pipe up out of the ground, its mouth to the plate, and a branch of it to the wheel
trap(11, 'gas', .3, {
  spot: [PLATE(11).x - 4, PLATE(11).y + 21, 0, -Math.PI / 2],
  enter(x, y) { Object.assign(this, { cloud: 0, shut: 0 }); this.sol = map.solid('pgGasPipe', x - 7, y, 0); this.wheel = map.fixture('valve', x + 12, y - .4, 0, { facing: Math.PI / 2, at: 1 }); useHow.set(this.wheel, { kind: 'fixture', range: 21, id: () => (this.wheel.on ? 'shut_gas' : 'open_gas') }); },
  reset(id) { if (id === 'gas') { this.wheel.set(1); this.cloud = 0; } },
  to() { return [this.wheel.x, this.wheel.y]; }, usable(out, free) { const F = this.wheel; if (mover.operating === F || (free && canGoDo(() => this.to(), b => F.within(b)))) out.push(F); },
  use(t) { const F = this.wheel; if (t !== F) return false; if (mover.operating !== F) goDo(() => this.to(), b => F.within(b), () => { blade.cancel(); if (!mover.operate(F)) sfx('bump'); }); return true; },
  wound() { if (this.wheel.on) sfx('pg_hiss', { pitch: .8 }); }, strike() {},
  step(dt) {
    const F = this.wheel, [x, y] = this.P.thing, P = this.P; if (F.user && F.user !== mover) F.user = null; F.update(dt); if (F.changed) { sfx(F.on ? 'pg_hiss' : 'hnd_lock'); if (!F.on) { this.shut = 0; say(W('say.shut_off')); } } if (F.user === mover && Math.floor(F.at * 9) !== this.tick) { this.tick = Math.floor(F.at * 9); sfx('hnd_crank', { vol: .6 }); }
    if (!F.on) { this.k = Math.min(this.k, .2); if ((this.shut += dt) > 20 && Math.hypot(mover.x - x, mover.y - y) > 110) F.work({ dir: 1 }); }   // (shut, it holds till he has gone; then the pressure has it open again)
    this.cloud = E.approach(this.cloud, this.foot && F.on ? 1 : 0, dt * (this.foot ? 1 : .8)); if (Math.random() < dt * (F.on ? 2.5 + 26 * this.cloud : 0)) { const g = this.cloud > .1; puffs(x - 7, y + 9, { z: 10, col: GAS, size: g ? 3.4 : 1.6, wide: g ? 4 : 1, vx: g ? 5 : 0, vy: g ? 30 : 10, up: g ? 4 : 7, max: g ? 1.5 : .8 }); }
    if (this.cloud > .5 && Math.hypot(mover.x - P.x, mover.y - P.y) < 27) mover.ail('coughing', { time: 1.4 });
  },
  draw(r) { const P = this.P; if (this.cloud < .05 || !r.visible(P.x, P.y, 0, 50, 50, 40)) return; for (let i = 0; i < 6; i++) { const a = i * 1.05 + yt * .35, R = 15 + 5 * Math.sin(yt * .7 + i * 2), x = P.x + Math.cos(a) * R, y = P.y + Math.sin(a) * R * .8; r.queue(x, y, 6, g => { const p = r.w(x, y, 7 + 3 * Math.sin(yt + i)), q = (6 + 2 * Math.sin(yt * 1.3 + i)) * r.view.scale / 1.5 * this.cloud; px.blend(g, .3 * this.cloud, 'normal', () => { px.disc(g, p[0], p[1], q * 1.5, GAS[0]); px.disc(g, p[0] - q * .3, p[1] - q * .4, q, GAS[1]); }); }); } } });   // (the cloud over the plate)
E.SHAPES.pgToad = { params: { on: 0 }, mats: { t: '#f0e6cc', c: '#e0483a glaze', d: '#fff6ee' }, make: ({ on }) => [['cyl', 't', [0, 0, 0], .9, 3.4], ['lathe', on ? '#ffb46a none glow=1' : 'c', [0, 0, 3], [[2.8, 0], [2.6, .9], [1.4, 2.1], [0, 2.5]]], ['ball', 'd', [1, 1, 4.6], .55], ['ball', 'd', [-1.1, .6, 4.5], .5]] };
const TOADS = Array.from({ length: 8 }, (_, i) => { const P = PLATE(12), a = -Math.PI / 2 + i * Math.PI / 4; return [P.x + Math.cos(a) * 20, P.y + Math.sin(a) * 19]; }), CHIME = [0, 4, 7, 12, 9, 7, 4, 0];
E.SHAPES.pgStumpRing = { foot: [-6, -6, 6, 6], mats: { b: 'bark', o: 'oak', r: '#e0483a glaze', t: '#f0e6cc', m: 'moss' }, parts: [['lathe', 'b', [0, 0, 0], [[9, 0], [7, 2.4], [6.2, 8]]], ['cyl', 'o', [0, 0, 8], 5.6, .4], ['ring', 5, 7, ['cyl', 'b', [0, 0, 0], 2, 2.6, { r2: .4 }]], ['cyl', 't', [-3, 1, 8.2], 1.3, 4], ['lathe', 'r', [-3, 1, 11.8], [[4, 0], [3.6, 1.4], [1.8, 3], [0, 3.5]]], ['cyl', 't', [3, -1, 8.2], 1, 2.6], ['lathe', 'r', [3, -1, 10.4], [[2.8, 0], [2.4, 1], [0, 2.4]]], ['ball', 't', [-4.4, 3, 13.8], .7], ['ball', 't', [-1.6, 3.4, 13.4], .6], ['box', 'm', [1, 4, 6.4], [6, 3, 1.4]]] };   // an old stump they have sprung from
trap(12, 'toadstools', .8, {
  sign: [PLATE(12).thing[0], PLATE(12).thing[1] + 4, 30],
  enter(x, y) { Object.assign(this, { lit: 0, w: null, a: 0, zed: 0 }); map.solid('pgStumpRing', x, y, 0); },
  strike() { this.a = Math.atan2(mover.y - this.P.y, mover.x - this.P.x) || 0; this.w = { x: 0, y: 0, r: 1 }; this.go(0); mover.ail('pgSpell', { from: this.w }); sfx('sks_appear', { vol: .7 }); game.particles.glints(this.w.x, this.w.y, 12, 6, '#ffe0a0'); },
  go(dt) { this.a += 2.5 * dt; const R = Math.min(1, mover.ails('pgSpell') * 4 + (dt ? 0 : 1)); this.w.x = this.P.x + Math.cos(this.a + .9) * 15 * R; this.w.y = this.P.y + Math.sin(this.a + .9) * 14 * R; },   // (round the ring, and at the last into its middle)
  step(dt) {
    const n = this.w ? 8 : Math.min(8, Math.ceil(this.k * 8 - .01)); if (n > this.lit && this.k > 0) sfx('pg_note', { pitch: Math.pow(2, CHIME[n - 1] / 12) }); this.lit = n; if (mover.freed === 'pgDoze' && mover.freedBy !== 'time') say(W('say.awake')); if (!this.w) return;
    if (mover.ails('pgSpell')) { this.go(dt); if (Math.floor(this.a / .8) !== Math.floor((this.a - 2.5 * dt) / .8)) sfx('pg_note', { pitch: Math.pow(2, CHIME[Math.floor(this.a / .8) & 7] / 12) * .5, vol: .7 }); if (Math.random() < dt * 14) game.particles.add({ kind: 'ember', x: this.w.x, y: this.w.y, z: 12, vz: -6, max: .8, color: '#ffd27a' }); return; }
    if (mover.freed === 'pgSpell') { this.w = null; if (mover.freedBy === 'time' && Math.hypot(mover.x - this.P.x, mover.y - this.P.y) < 30) { mover.ail('pgDoze'); sfx('hnd_breath_out', { vol: .7 }); } else if (mover.freedBy === 'struggle') say(W('say.broke_free')); } else this.w = null;
  },
  draw(r) {
    const { x, y } = this.P, w = this.w; if (!r.visible(x, y, 0, 50, 50, 40)) return; TOADS.forEach(([u, v], i) => { r.shape('pgToad', u, v, 0, { facing: i * .8, params: { on: i < this.lit ? 1 : 0 } }); if (i < this.lit) r.decal(g => px.blend(g, .3, 'add', () => px.poly(g, arcOf(u, v, 0, 6, 0, Math.PI * 2, 12).map(p => r.w(p[0], p[1], 0)), '#ffb060')), { emissive: .5 }); });
    if (w) r.queue(w.x, w.y, 13, g => { const p = r.w(w.x, w.y, (13 + 2 * Math.sin(yt * 5)) * MOV_tall(r.view)), k = r.view.scale / 1.5; px.glow(g, 1); px.blend(g, .3, 'add', () => px.disc(g, p[0], p[1], 6 * k, '#ffc860')); px.blend(g, .5, 'add', () => px.disc(g, p[0], p[1], 3.6 * k, '#ffe0a0')); px.disc(g, p[0], p[1], 1.7 * k, '#ffffff'); px.glow(g, 0); }, { emissive: true, bias: .1 });
  } });
E.SHAPES.pgColdSpring = { foot: [-12, -9, 12, 9], params: { j: 0 }, mats: { s: 'granite', b: 'sandstone', m: 'moss', a: '#3f94cc', k: '#22405a', z: 'bronze' }, make: ({ j }) => [['lathe', 'b', [0, 1, 0], [[11.4, 0], [12, 2], [11.6, 7], [9.8, 7.4], [9.6, 5]], { sq: .74 }], ['cyl', 'a', [0, 1, 4.4], 9.8, 1.2, { sq: .74 }], ['box', 's', [0, -7, 0], [15, 5, 25]], ['prism', 's', [0, -7, 25], [[-8, 0], [8, 0], [0, 5]], 5.4, { axis: 'y' }], ['box', 'm', [-4, -4.6, 18], [6, 1, 4]], ['box', 'm', [5, -4.6, 6], [4, 1, 6]],
  ['ball', 'z', [0, -4, 17.4], 4, { sz: 1.05 }], ['mirror', 'x', ['ball', 'z', [3.2, -3.6, 21], 1.5]], ['mirror', 'x', ['ball', j ? '#dff6ff none glow=1' : 'k', [1.6, -.7, 18.8], .8]], ['cyl', 'k', [0, -.8, 15.8], j ? 1.9 : 1.2, .8, { rot: [-90, 0, 0] }]] };   // a cold spring: a bronze bear's head on a slab, over a basin
trap(13, 'spring', .44, {
  enter(x, y) { Object.assign(this, { jet: 0, wet: 0, drip: 0 }); this.sol = map.solid('pgColdSpring', x, y, 0, { params: { j: 0 } }); }, wound() { sfx('pg_mire', { pitch: 1.3, vol: .8 }); },
  strike() { this.jet = .85; this.wet = 0; mover.ail('hot', null); if (mover.burning) mover.burning = 0; mover.ail('wet', { time: 9 }); mover.vy += 40; sfx('hnd_body_water'); drops(mover.x, mover.y, mover.z + 16, 16); game.shake(.8); },
  step(dt) {
    const j = this.jet > 0 || (this.k > .4 && this.set) ? 1 : 0; if (j !== (this.sol.o.params || {}).j) map.moveSolid(this.sol, undefined, undefined, undefined, { params: { j } }); if (this.jet > 0) { this.jet -= dt; if (Math.random() < dt * 60) drops(mover.x + (Math.random() - .5) * 8, mover.y, mover.z + 18, 2); }
    if (!mover.ails('wet')) { this.wet = 0; return; } const was = this.wet; this.wet += dt; if (AILED.shakes >= 1 || dryBy(dt)) { mover.ail('wet', null); mover.ail('cold', null); say(W(AILED.shakes ? 'say.shaken_dry' : 'say.warm_again')); this.wet = 0; } else if (was < 3.2 && this.wet >= 3.2) mover.ail('cold', { time: 5, k: .7 });   // (run about wet, he is cold with it)
  },
  draw(r) {
    const [x, y] = this.P.thing, S = shapeAt(r, x, y), t = yt; if (!r.visible(x, y, 0, 50, 60, 50)) return; r.queue(x, y, 0, g => { for (let i = 0; i < 2; i++) { const u = (t * .7 + i * .5) % 1; strung(g, S, arcOf(x, y + 1, 5.8, 1 + 7 * u, 0, Math.PI * 2, 14).map(p => [p[0], y + 1 + (p[1] - y - 1) * .74, p[2]]), u < .5 ? '#d8f4ff' : '#8ecff0'); } if (this.jet <= 0) { const a = S([x, y + 1, 15.4]), b = S([x, y + 2.4 + .4 * Math.sin(t * 9), 6]); px.line(g, a[0], a[1], b[0], b[1], '#c8ecff'); } }, { bias: .03 });
    if (this.jet > .05) r.queue(mover.x, mover.y - 4, 14, g => { const a = S([x, y + 1, 15.8]), b = onHim(r, .7), n = 9, u1 = Math.min(1, (.85 - this.jet) / .12), P = Array.from({ length: n + 1 }, (_, i) => { const u = i / n * u1; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 26 * u * (1 - u) + Math.sin(t * 40 + i) * .8]; }); for (const [c, w] of [['#4a9fd6', 4], ['#8fd0f4', 3], ['#f2fcff', 1]]) for (let i = 1; i <= n; i++) px.line(g, P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], c, w); }, { bias: .3 });
  } });
/** by the fire he dries, and gets warm: true as he has stood near it (or held his hands to it) long enough */
const dryBy = dt => { const [x, y] = PLATE(14).thing, near = Math.hypot(mover.x - x, mover.y - y) < 40, W0 = !!mover.does('warm'); AILED.dry = near ? (AILED.dry || 0) + dt * (W0 ? 1.8 : 1) : 0; if (near && Math.random() < dt * 8) puffs(mover.x, mover.y, { z: mover.z + 14, col: STEAM, size: 1.8, up: 16, wide: 4, max: .7 }); return AILED.dry > 2; };
E.SHAPES.pgFireBasket = { foot: [-6, -6, 6, 6], mats: { i: 'iron', c: '#2a1c1a', e: '#ff7a2a none glow=1', s: 'granite' }, flames: [[0, 0, 11, 13, 17], [-3.4, 1.6, 10, 7, 10], [3.6, 1, 10, 7, 11]], parts: [['cyl', 's', [0, 0, 0], 8.4, 2], ['ring', 3, 5, ['box', 'i', [0, 0, 1.6], [1.4, 1.4, 7]]], ['lathe', 'i', [0, 0, 6], [[4.4, 0], [7, 4.6], [7.6, 5]]], ['ring', 9, 7.4, ['box', 'i', [0, 0, 9], [1, 1, 4.4]]], ['ring', 24, 7.6, ['box', 'i', [0, 0, 13], [1, 2.1, 1.1]]], ['cyl', 'c', [0, 0, 9.4], 6.2, 1.4], ['ring', 5, 3.4, ['ball', 'e', [0, 0, 11], 1.7]]] };   // a basket of coals on three legs, burning
trap(14, 'fire', 1.25, {
  enter(x, y) { Object.assign(this, { mine: false, snug: 0 }); this.sol = map.solid('pgFireBasket', x, y, 0); useHow.set(this.sol, { kind: 'fixture', range: 24, id: () => (mover.does('warm') ? 'stand' : 'warm_hands'), word: () => (mover.does('warm') ? 'get_up' : null) }); },
  near(b) { return Math.hypot(this.sol.px - b.x, this.sol.py - b.y) < 11 + 7 * (b.size || 1); }, held() { return mover.does('warm') ? this.sol : null; },
  usable(out, free) { if (free && canGoDo(() => [this.sol.px, this.sol.py], b => this.near(b))) out.push(this.sol); },
  use(t) { if (t !== this.sol) return false; const A = mover.does('warm'); if (A) { A.cancel(); return true; } goDo(() => [t.px, t.py], b => this.near(b), () => { turnTo(t.px, t.py); blade.cancel(); if (mover.play('warm')) { this.snug = 0; sfx('hnd_fire', { vol: .5 }); } else sfx('bump'); }); return true; },
  wound() { sfx('hnd_fire', { vol: .7 }); }, strike() { const [x, y] = this.P.thing; mover.ail('hot', { time: 6 }); mover.ail('cold', null); mover.ail('wet', null); sfx('hnd_fire'); game.particles.fire(x, y + 4, 12, 9, { speed: 30, size: 4 }); },
  step(dt) {
    const [x, y] = this.P.thing, on = !!mover.does('warm'); if (this.k > .15 && this.set && Math.random() < dt * 24 * this.k) game.particles.fire(x + (Math.random() - .5) * 8, y + 3, 12 + 6 * this.k, 1, { speed: 12, size: 2 + 3 * this.k }); if (Math.random() < dt * 5) game.particles.add({ kind: 'ember', x: x + (Math.random() - .5) * 8, y, z: 16, vx: (Math.random() - .5) * 8, vz: 26, g: -6, max: 1.1, color: '#ff9a40' });
    if (on) { mover.idle = 0; this.snug += dt; if (this.snug > 1.1 && !this.mine) { this.mine = true; if (mover.ails('cold') || mover.ails('wet')) puffs(mover.x, mover.y, { n: 8, z: mover.z + 12, col: STEAM, size: 2.2, up: 18, wide: 6 }); mover.ail('cold', null); mover.ail('wet', null); say(W('say.warm_again')); } } else this.mine = false;
  } });
// Two more stand on the ways between the plates, for what is left of the table. The stone face, between 7 and 8: its eyes open and shut (STARE: shut, the lids on their way up, open: seconds), and what moves on the paving before it while they are
// open is a statue for a while. Standing still he is a stone among stones. From one end of its ground to the other without being caught is past it
const STARE = { x: 598, y: 1472, x0: 604, x1: 660, y0: 1436, y1: 1508, shut: 1.5, lift: .4, open: 1.25, time: 2.4 };
E.SHAPES.pgStare = { foot: [-13, -7, 13, 7], params: { e: 0 }, mats: { s: 'granite', d: '#3c3a44', m: 'moss', r: '#ff5a2a none glow=1', y: '#ffe08a none glow=1', l: '#8b8692 noise' }, make: ({ e }) => [['box', 's', [0, 0, 0], [28, 16, 4]], ['prism', 's', [0, -1, 0], [[-9, 4], [9, 4], [11, 12], [10.4, 26], [8.4, 38], [-8.4, 38], [-10.4, 26], [-11, 12]], 11, { axis: 'y' }], ['mirror', 'x', ['box', 's', [11.4, -1, 14], [2.4, 6, 13]]],
  ['box', 'd', [0, 4.9, 20.4], [18, 1, 6.6]], ['box', 'l', [0, 5.8, 26.6], [20.4, 4.6, 4.4]], ['prism', 'l', [0, 6.8, 0], [[-1.5, 27], [1.5, 27], [2.9, 14.6], [-2.9, 14.6]], 4.4, { axis: 'y' }], ['box', 'l', [0, 5.6, 4.6], [13, 3, 3.4]], ['box', 's', [0, 5.4, 11], [11, 2.4, 1.7]], ['box', e > 1 ? 'r' : 'd', [0, 5, 9.4], [9.6, 2, 1.6]], ['box', 's', [0, 5.4, 7.8], [9.6, 2.4, 1.6]],
  ['mirror', 'x', ['box', e > 1 ? 'y' : 's', [5.7, 5.6, 20.8], [5, 1.2, 5.4]]], ...(e ? [['mirror', 'x', ['box', 'r', [5.7, 6.4, e > 1 ? 21.8 : 22], [e > 1 ? 2.2 : 5, .8, e > 1 ? 3 : 1.6]]]] : [['mirror', 'x', ['box', 'd', [5.7, 6.2, 21.4], [5, .7, 1.1]]]]), ['box', 'm', [-4, -2, 37.6], [9, 8, 1.4]], ['box', 'm', [8, 6, 4], [7, 4, 2]]] };   // a great stone head, long in the nose: its eyes shut (e 0), its lids on their way up (1), open (2)
station('row', 'stare', { sign: [STARE.x + 26, STARE.y, 52, 4 * T], spot: [632, 1412, 0, Math.PI / 2], howto: 2, t: 0, e: 0,
  enter() { Object.assign(this, { t: 0, e: 0, from: 0, met: false, past: 0, caught: 0, spare: 0 }); this.sol = map.solid('pgStare', STARE.x, STARE.y, 0, { facing: 0, params: { e: 0 } }); }, reset(id) { if (id === 'stare') { this.t = 0; this.from = 0; } },
  set(e) { if (e !== this.e) { this.e = e; map.moveSolid(this.sol, undefined, undefined, undefined, { params: { e } }); } }, still() { this.set(0); },
  on: () => mover.z < 12 && mover.x > STARE.x0 && mover.x < STARE.x1 && mover.y > STARE.y0 && mover.y < STARE.y1,
  step(dt) {
    const K = STARE, near = Math.hypot(mover.x - K.x, mover.y - K.y) < 130, on = this.on(), was = this.e, side = mover.x < K.x0 || mover.x > K.x1 ? 0 : mover.y <= K.y0 ? -1 : mover.y >= K.y1 ? 1 : 0; this.spare = Math.max(0, this.spare - dt);
    if (near || this.t > 0) { this.t += dt; if (this.t > K.shut + K.lift + K.open) this.t = 0; } this.set(this.t < K.shut ? 0 : this.t < K.shut + K.lift ? 1 : 2); if (this.e !== was) sfx(this.e === 1 ? 'hnd_stone_grind' : this.e ? 'blip' : 'hnd_lock', { vol: near ? .7 : .2, pitch: this.e === 1 ? 1.5 : .6 });
    if (this.e === 2 && on && !mover.ailing && !(this.spare > 0) && !mover.downed && (Math.hypot(mover.vx, mover.vy) > 7 || !mover.onGround || blade.busy || mover.action)) { mover.ail('petrified', { time: K.time }); this.caught++; this.met = true; this.spare = K.time + .9; sfx('hnd_stone_grind'); sfx('hnd_blade_stone'); game.shake(1.2); game.particles.dust(mover.x, mover.y, 2, 8, { speed: 22, color: '#b3afa6' }); }
    if (mover.freed === 'petrified') { sfx('hnd_pillar_land', { vol: .4, pitch: 1.8 }); chips(mover.x, mover.y, mover.z + 10, 18, ['#b3afa6', '#85827f', '#dedad0'], { sp: 60, up: 60 }); }
    if (side) { if (this.from && this.from !== side && !this.met) { this.past++; say(W('say.past_it')); sfx('chime', { vol: .8 }); } this.from = side; this.met = false; } else if (!on && (mover.x < K.x0 - 12 || mover.x > K.x1 + 12)) this.from = 0;   // (from one end of its ground to the other)
  },
  draw(r) { const K = STARE, k = this.e === 2 ? 1 : this.e ? .35 : 0; if (!k || !r.visible(632, K.y, 0, 60, 70, 10)) return; r.decal(g => { const P = [[K.x + 7, K.y - 9], [K.x1 - 8, K.y0], [K.x1 - 8, K.y1], [K.x + 7, K.y + 9]].map(p => r.w(p[0], p[1], 0)); px.blend(g, .24 * k, 'normal', () => px.poly(g, P, '#ff5a2a')); px.blend(g, .7 * k, 'normal', () => { for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; px.line(g, a[0], a[1], b[0], b[1], '#ffb08a'); } }); }, { emissive: .3 * k }); },   // (its stare, on the paving)
  info() { return { eyes: this.e, past: this.past, caught: this.caught, at: STARE }; } });
// And the perch, between 14 and 1: a stone to stand on, and a sack that swings over it. What it strikes it shoves to the stone's edge, and he hangs there on one foot, his arms going (the engine's totter, on only here): the stick away from the drop has him
// back, and with none he goes over. How many swings he has stood is counted
const BRINK = { x: 63, y: 1472, r: 14.5, h: 14, top: 82, z: 38, reach: 36, period: 3.4, post: 40 };
E.SHAPES.pgPerch = { foot: [-14.5, -14.5, 14.5, 14.5], mats: { s: 'sandstone', d: 'granite', m: 'moss' }, parts: [['box', 'd', [0, 0, 0], [29, 29, 4]], ['box', 's', [0, 0, 4], [26, 26, 6.6]], ['box', 'd', [0, 0, 10.6], [29, 29, 3.4]], ['box', 'm', [-9, 14, 3], [8, 1.6, 5]], ['box', 'm', [14, -6, 6], [1.6, 7, 6]]] };
E.SHAPES.pgSack = { mats: { b: '#a07a50 noise', d: '#5a3a26' }, parts: [['ball', 'b', [0, 0, 0], 6.4, { sz: 1.22 }], ['cyl', 'b', [0, 0, 6.6], 2.9, 2.6, { r2: 1.6 }], ['cyl', 'd', [0, 0, 8.4], 2, 1.4], ['cyl', 'b', [0, 0, 9.6], 1.6, 2.4, { r2: 2.8 }]] };
E.SHAPES.pgGallows = { foot: [-3, -3, 3, 3], mats: { w: 'oak', d: 'walnut' }, parts: [['box', 'd', [0, 0, 0], [8, 8, 3]], ['box', 'w', [0, 0, 3], [4, 4, BRINK.top + 1]], ['box', 'w', [11, 0, BRINK.top], [32, 3.6, 3.6]], ['box', 'd', [6, 0, BRINK.top - 13], [2, 2, 17], { rot: [0, 45, 0] }]] };   // a post, and an arm out over the stone
station('row', 'perch', { sign: [BRINK.post + 6, BRINK.y + 5, 60, 4 * T], spot: [72, 1428, 0, Math.PI / 2], howto: 2,
  enter() { const K = BRINK; Object.assign(this, { t: 0, y: K.y, z: K.z, way: 1, met: false, n: 0, best: 0, hits: 0, saved: 0 }); this.sol = map.solid('pgPerch', K.x, K.y, 0); map.solid('pgGallows', K.post, K.y, 0); },
  up: () => mover.onGround && mover.z > BRINK.h - 2 && mover.z < BRINK.h + 3 && Math.abs(mover.x - BRINK.x) < BRINK.r + 4 && Math.abs(mover.y - BRINK.y) < BRINK.r + 4,
  still(dt) { this.swing(dt); }, swing(dt) { const K = BRINK, L = K.top - K.z, ph = (this.t += dt) * Math.PI * 2 / K.period, d = K.reach * Math.sin(ph), was = this.way; this.way = Math.cos(ph) >= 0 ? 1 : -1; this.y = K.y + d; this.z = K.top - Math.sqrt(L * L - d * d); return was !== this.way; },
  step(dt) {
    const K = BRINK, turned = this.swing(dt), up = this.up(), near = Math.abs(mover.x - K.x) < 60 && Math.abs(mover.y - K.y) < 60; if (!!mover.totter !== near) { mover.totter = near; mover.totterTime = .85; } if (turned) { if (near) sfx('hnd_rope', { vol: .35, pitch: .8 }); if (this.met && up) { this.n++; this.best = Math.max(this.best, this.n); say(W('say.swings', { count: this.n })); sfx('pickup', { pitch: .9 + .06 * Math.min(8, this.n) }); } this.met = false; }
    if (!up && !mover.ails('tottering') && mover.onGround && mover.z < 4) this.n = 0;
    const hit = Math.abs(this.y - mover.y) < 9 && Math.abs(K.x - mover.x) < 10 && mover.z + 4 < this.z + 7 && mover.z + (mover.crouch ? 15 : 27) > this.z - 7;
    if (hit && !this.met && !mover.downed) { this.met = true; this.hits++; if (mover.knock(this.way > 0 ? Math.PI / 2 : -Math.PI / 2, { weight: 'stagger' })) { sfx('thud', { pitch: 1.2 }); game.shake(.8); mover.mercy = 0; } else if (mover.blocked) sfx('bump'); }
    if (mover.freed === 'tottering' && mover.freedBy === 'struggle') { this.saved++; say(W('say.saved')); sfx('hnd_grip'); }
  },
  draw(r) { const K = BRINK; if (!r.visible(K.x, K.y, 0, 60, 60, 90)) return; const S = shapeAt(r, K.post, K.y); r.shadow(K.x, this.y, 5, .35, undefined, Math.abs(this.y - K.y) < K.r ? K.h : 0);
    r.queue(K.x, this.y, this.z, g => { const a = S([K.x, K.y, K.top]), b = S([K.x, this.y, this.z + 11]); px.line(g, a[0] + 1, a[1], b[0] + 1, b[1], '#8a7440'); px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); }, { bias: .09 }); r.shape('pgSack', K.x, this.y, this.z * MOV_tall(r.view), { facing: Math.PI / 2, shadow: false, bias: .1 }); },
  sleep() { mover.totter = false; }, info() { return { n: this.n, best: this.best, hits: this.hits, saved: this.saved, at: BRINK, y: this.y }; } });
/** what is drawn on him of what he has, wherever he got it: the stars round a reeling head, a sleeper's breath, the ice about his feet */
function ailDraw(r) {
  const m = mover; if (PS.version !== 'new' || !m || !m.ailing) return; const k = r.view.scale / 1.5 * Math.min(1.3, m.size || 1), dz = m.ails('dizzy'), sl = Math.max(m.ails('asleep'), m.ails('pgDoze')), ice = m.ails('frozen');
  if (dz) for (let i = 0; i < 3; i++) { const a = yt * 5 + i * Math.PI * 2 / 3, nr = Math.cos(a) * r.view.fx + Math.sin(a) * r.view.fy; r.queue(m.x, m.y, m.z, g => { const h = onHim(r, 1), X = Math.round(h[0] + Math.sin(a - eyeWay(r)) * 9 * k), Y = Math.round(h[1] - 6 * k + nr * 2.6 * k); px.rect(g, X - 1, Y, 3, 1, '#ffd84a'); px.rect(g, X, Y - 1, 1, 3, '#ffd84a'); px.dot(g, X, Y, '#ffffff'); }, { bias: nr > 0 ? .5 : -.5 }); }
  if (sl && sl < .8) for (let i = 0; i < 3; i++) { const u = (yt * .45 + i / 3) % 1; r.overlay(g => { const h = onHim(r, person(yrig) ? 1 : .35); px.blend(g, 1 - u * u, 'normal', () => E.font.text(g, 'z', Math.round(h[0] + (6 + 11 * u + 2 * Math.sin(u * 9)) * k), Math.round(h[1] - (8 + 22 * u) * k), '#ffffff', { scale: u > .5 ? 2 : 1, outline: '#2a3450' })); }); }   // (not words: a sleeper's z)
  if (ice) { const n = ice > .66 ? 5 : ice > .33 ? 4 : 3; for (let i = 0; i < n; i++) { const a = i * 1.26 + .4; r.shape('crystal', m.x + Math.cos(a) * 6.4, m.y + Math.sin(a) * 6.4, m.z, { scale: .34 + .1 * (i & 1), facing: Math.round(a * 4) / 4, mats: { c: 'ice', a: 'ice', b: 'ice' }, shadow: false }); } }
}

/* ---- the ring (docs/HANDOFF-HANDS.md, G2): fighting ----
 * Off the far lane, in the yard's south-east corner (SANDS: 41 cells by 20; RING is the camera's). Its gate and a short way lead to:
 *   the ring       raked sand, 176 across (PIT: its middle, r to its kerb), a kerb round it too low to stop anybody. Two pale lines in its middle, 30 apart, are where two who fight take their places
 *   the rack       along the north, west of the way in, its front to the south: RACKS.arms, eight pegs, 12 apart, the club on the first
 *   two straw men  in the ring's west half (STRAW). strawMan(x, y, way) makes another anywhere: struck, it leans away and sways back; strawHit(S, way, k) strikes one from code
 * OPEN for stations, the ring's own middle and east half aside (PLACES: the middle of each, and how far it is free round that):
 *   west (45 to 49 by 87 to 97)   northeast (63 to 70 by 84 to 89)   east (64 to 72 by 90 to 97)   far (74 to 83 by 84 to 97)
 *   lane    a straight of beaten earth along the south, 38 cells by 2, for whatever needs a run
 * ---- */
const PIT = { x: C(56.5), y: C(91.5), r: 88 }, STRAW = [[PIT.x - 46, PIT.y - 34], [PIT.x - 46, PIT.y + 34]], RUN = { c0: 45, r0: 99, c1: 83, r1: 100 };
const PLACES = { west: { x: C(47), y: C(92), r: 40 }, northeast: { x: C(66.5), y: C(86.5), r: 44 }, east: { x: C(68), y: C(93.5), r: 56 }, far: { x: C(78.5), y: C(90.5), r: 72 }, lane: { x0: RUN.c0 * T, x1: (RUN.c1 + 1) * T, y: (RUN.r0 + 1) * T } };
const RAKED = { base: '#dcc08a', dark: '#cbab72', light: '#ecd5a4', line: '#c09c62' };
/** the ring's floor: sand raked in rounds, trodden out in the middle, the two lines, and the earth worn bare round the kerb */
function ringFloor(x, y) {
  const dx = x - PIT.x, dy = y - PIT.y, d = Math.hypot(dx, dy), n = E.noise2(x * .13, y * .13), R = PIT.r;
  if (d > R + 7) return d < R + 10 + 8 * n ? E.tex.dirt(x, y, LANE_DIRT) : E.tex.grass(x, y);
  if (Math.abs(Math.abs(dx) - 15) < 1.4 && Math.abs(dy) < 12) return E.hex(n > .75 ? RAKED.light : '#fff8e6');
  if (d > 34 + 26 * n && d < R - 1 && (d + 2 * n) % 8 < 1.3) return E.hex(RAKED.line);
  return E.tex.dirt(x, y, RAKED);
}
E.SHAPES.pgKerb = { params: { r: 88 }, mats: { s: 'sandstone', d: 'granite' }, make: ({ r }) => [['ring', 32, r + 3.4, ['box', 's', [0, 0, 0], [6.6, 2 * Math.PI * (r + 3.4) / 32 - .9, 2.2]]]] };   // the ring's kerb, thirty-two stones: he walks over it
E.SHAPES.pgLongRack = { foot: [-50, -4, 50, 2], mats: { w: 'oak', d: 'walnut', i: 'iron' }, parts: [['row', 3, [48, 0, 0], ['box', 'd', [0, -1, 0], [3, 3, 25]]], ['mirror', 'x', ['box', 'd', [48, 0, 0], [3, 9, 2]]], ['box', 'w', [0, .4, 18.6], [99, 1.6, 2.4]], ['box', 'w', [0, -.6, 23.6], [101, 3, 2]], ['box', 'w', [0, .6, 2], [99, 6.4, 1.4]], ['row', 9, [12, 0, 0], ['box', 'i', [0, 1.8, 19.4], [.9, 1.8, .9]]]] };   // the long rack: three posts, a sill the things stand on, a rail they lean at
E.SHAPES.pgClub = { mats: { w: '#8a5a34 planks bw=2', g: 'leather', i: 'iron' }, parts: [['lathe', 'w', [0, 0, 0], [[.8, 0], [1, 4], [1.5, 9], [2.2, 14], [1.9, 16.4], [.6, 17]]], ['cyl', 'g', [0, 0, 1], 1.15, 4], ['ring', 4, 1.7, ['ball', 'i', [0, 0, 12.6], .7]]] };   // a club, its thick end up
E.SHAPES.pgBanner = { params: { c: '#a82f3c cloth fold=3' }, mats: { w: 'walnut', g: 'gold' }, make: ({ c }) => c ? [['cyl', 'granite', [0, 0, 0], 3.2, 2.4], ['cyl', 'w', [0, 0, 2.4], 1.2, 44], ['ball', 'g', [0, 0, 47.6], 1.9], ['box', 'w', [0, .8, 42], [15, 1.4, 1.4]], ['prism', c, [0, 1.6, 0], [[-6.4, 42], [6.4, 42], [6.4, 20], [0, 25], [-6.4, 20]], .8, { axis: 'y' }], ['prism', 'g', [0, 2.2, 0], [[-2.4, 34], [0, 30.6], [2.4, 34], [0, 37.4]], .6, { axis: 'y' }]] : [['cyl', 'granite', [0, 0, 0], 3.2, 2.4], ['cyl', 'w', [0, 0, 2.4], 1.6, 6], ['ball', 'g', [0, 0, 10], 2.4]] };   // a banner; with no colour a low post alone, where one would stand between the ring and who looks at it
RACKS.arms = { at: [C(49), 1350, 0], shape: 'pgLongRack', pegs: [-42, -30, -18, -6, 6, 18, 30, 42].map(x => [x, 2.4, 3.4]) };
E.SHAPES.pgStraw = { foot: [-2.6, -2.6, 2.6, 2.6], params: { tip: 0, dir: 0 }, mats: { w: 'oak', s: 'straw', b: 'burlap', k: '#2a1c14', r: 'wool', c: 'linen' }, make: ({ tip, dir }) => [['box', 'walnut', [0, 0, 0], [15, 2.6, 1.6]], ['box', 'walnut', [0, 0, 0], [2.6, 15, 1.8]], ['group', [0, 0, 1], [0, tip, dir], [['group', [0, 0, 0], -dir, [
  ['cyl', 'w', [0, 0, 0], 1.3, 12], ['ring', 7, 3.4, ['cyl', 's', [0, 0, 7.4], .9, 4, { r2: 1.5 }]], ['lathe', 'b', [0, 0, 0], [[3, 9.6], [4.5, 11], [4.9, 15.4], [4.6, 19], [2.4, 21.6]]], ['cyl', 'leather', [0, 0, 12.4], 4.9, 1.2],
  ['box', 'w', [0, 0, 17.8], [24, 1.6, 1.6]], ['mirror', 'x', ['cyl', 'b', [3.6, 0, 18.6], 1.8, 5.6, { rot: [0, 90, 0] }]], ['mirror', 'x', ['cyl', 's', [9, 0, 18.6], 1.3, 3.4, { r2: 2, rot: [0, 90, 0] }]],
  ['cyl', 'r', [0, 4.2, 15.4], 2.9, .9, { rot: [-90, 0, 0] }], ['cyl', 'c', [0, 4.4, 15.4], 1.5, 1.1, { rot: [-90, 0, 0] }], ['cyl', 's', [0, 0, 20.8], 2, 1.8, { r2: 2.7 }], ['ball', 'c', [0, 0, 25.4], 3.5], ['mirror', 'x', ['box', 'k', [1.3, 3.1, 25.2], [.9, .6, 1.2]]], ['box', 'r', [0, 3.2, 23.4], [2.4, .5, .5]],
  ['ring', 5, 1.1, ['cyl', 's', [0, 0, 28], .7, 2.6, { r2: .2, rot: [0, 28, 0] }]]]]]]] };   // a straw man: stuffed sacking on a post with an arm across, a red mark on his chest; tip: how far he leans, in degrees, toward dir (degrees, in his own frame), his boards staying where they are
let ring = null;   // the ring as it stands: { straw: its straw men }
/** a straw man stood at a place, his face to way (radians): solid, and struck by whatever strikes at him (strawStep, the blade's cuts, what flies, a twirl). -> { x, y, tip, hits, last: the way he was struck last, sol } */
function strawMan(x, y, way = 0) { const S = { x, y, z: 0, r: 4, h: 28, way, ax: 0, ay: 0, vx: 0, vy: 0, tip: 0, hits: 0, last: 0, as: '', sol: map.solid('pgStraw', x, y, 0, { facing: way, params: { tip: 0, dir: 0 } }) }; ring.straw.push(S); return S; }
/** one struck the way a (radians), k as hard as a cut (1): he leans that way, sways back and to and fro, and loses some straw */
function strawHit(S, a, k = 1) {
  S.vx += Math.cos(a) * 5.4 * k; S.vy += Math.sin(a) * 5.4 * k; S.hits++; S.last = a; sfx('thud', { vol: .5 + .3 * k, pitch: 1.5 }); sfx('swing', { vol: .5, pitch: 1.4 });
  for (let i = 0; i < 5 + 4 * k; i++) game.particles.add({ kind: 'bit', x: S.x, y: S.y, z: 12 + Math.random() * 12, vx: Math.cos(a) * 40 * k + (Math.random() - .5) * 60, vy: Math.sin(a) * 40 * k + (Math.random() - .5) * 60, vz: 20 + Math.random() * 50, g: 170, drag: 2, max: .5 + Math.random() * .4, size: 1, color: ['#e8c868', '#c8a040', '#fff0b0'][i % 3] });
}
/** the straw men's sway: a post's, stiff and soon still. A lean is one of ten, toward one of sixteen ways, so that a man has few pictures to be drawn from */
function strawStep(dt) {
  for (const S of ring.straw) {
    if (S.ax || S.ay || S.vx || S.vy) { S.vx += (-S.ax * 150 - S.vx * 5.5) * dt; S.vy += (-S.ay * 150 - S.vy * 5.5) * dt; S.ax += S.vx * dt; S.ay += S.vy * dt; const l = Math.hypot(S.ax, S.ay); if (l > .62) { S.ax *= .62 / l; S.ay *= .62 / l; S.vx *= .5; S.vy *= .5; } if (l < .012 && Math.hypot(S.vx, S.vy) < .15) S.ax = S.ay = S.vx = S.vy = 0; }
    const l = Math.hypot(S.ax, S.ay), tip = Math.round(l * 180 / Math.PI / 3.6) * 3.6, dir = tip ? Math.round(((Math.atan2(S.ay, S.ax) - S.way) * 180 / Math.PI + 90) / 22.5) * 22.5 : 0, as = tip + ':' + dir; S.tip = tip; if (as !== S.as) { S.as = as; map.moveSolid(S.sol, undefined, undefined, undefined, { params: { tip, dir } }); }
  }
}
/** the straw men there, or away: as in the game two of its own training dummies stand in their places (dummies), for its skills to strike */
function strawIn(on) { for (const S of ring.straw) { const i = map.solids.indexOf(S.sol); if (on && i < 0) map.solids.push(S.sol); else if (!on && i >= 0) map.solids.splice(i, 1); } map.version++; }
newGround('ring', SANDS, {
  rows(fill) { fill(50, 85, 63, 98, '*'); fill(56, 82, 57, 85, '='); fill(RUN.c0, RUN.r0, RUN.c1, RUN.r1, 'y'); },
  enter() { ring = { straw: [] }; for (const [i, j, c] of [[-1, -1, '#a82f3c cloth fold=3'], [1, -1, '#2f5fa0 cloth fold=3'], [-1, 1, '#2f5fa0 cloth fold=3'], [1, 1, '']]) map.solid('pgBanner', PIT.x + i * 78, PIT.y + j * 72, 0, { params: { c } }); },
  draw(r) { r.shape('pgKerb', PIT.x, PIT.y, 0, { shadow: false, charView: false, bias: -1000 }); },
  info: () => ({ pit: PIT, places: PLACES, straw: ring.straw.map(s => ({ x: s.x, y: s.y, tip: s.tip, hits: s.hits })) })
});
gate('ring', 'sand_ring', C(56.5), 1319);
station('ring', 'straw', { sign: [STRAW[0][0], STRAW[0][1] - 2, 38, 5 * T], spot: [STRAW[0][0] + 26, STRAW[0][1], 0, Math.PI], howto: 2,
  enter() { for (const [x, y] of STRAW) strawMan(x, y, 0); }, turned(v) { strawIn(v === 'new'); },
  step(dt) { strawStep(dt); }, targets: () => ring.straw,
  after() {
    blade.hits(ring.straw, S => Math.abs(mover.z) < 16 && Math.hypot(S.x - mover.x, S.y - mover.y) < (blade.step === 3 ? coil.rr : 30) && (blade.step >= 2 || Math.abs(E.angDiff(mover.facing, Math.atan2(S.y - mover.y, S.x - mover.x))) < 1.3),
      S => { const a = Math.atan2(S.y - mover.y, S.x - mover.x); strawHit(S, a + [.5, -.5, .8, 0][blade.step], blade.step === 3 ? 1.2 + coil.pw : blade.step === 2 ? 1.35 : 1); game.shake(.8); });   // (his own cuts: the first and the second from either side, the third harder, the wound-up spin hardest)
    for (const S of ring.straw) if (mover.twirlHit(S)) strawHit(S, Math.atan2(S.y - mover.y, S.x - mover.x), .8);
    for (const t of [...pots, ...carries, ...southAll('goods')]) if (t.thrown && t.met !== t.thrown) for (const S of ring.straw) if (Math.hypot(t.x - S.x, t.y - S.y) < 5 + (t.r || 4) && t.z < 30) { strawHit(S, Math.atan2(t.vy, t.vx), t.carry === 'arms' ? 1.8 : 1); t.met = t.thrown; t.vx *= -.2; t.vy *= -.2; }   // (and what he throws)
  },
  struck(a) { if (a.met || a.ball === 2) return false; const S = ring.straw.find(S => Math.hypot(a.x - S.x, a.y - S.y) < 5 && a.z > 2 && a.z < 30); if (!S) return false; strawHit(S, Math.atan2(a.vy, a.vx), a.ball ? .9 : .5 + .4 * a.pw); if (a.ball) { a.ball = 2; a.vx *= -.18; a.vy *= -.18; a.vz = 20; } else { a.stuck = 1; a.life = 3; } return true; }
});
// the long rack: the sign of the rack itself, and on its first peg a club: his three cuts and the spin, and the guard, with a stick in place of the blade
station('ring', 'arms', { sign: [C(49), 1354, 38, 4 * T], spot: [C(49) - 42, 1386, 0, -Math.PI / 2], howto: 2 });
E.Humanoid.weapon('pgClub', { length: 12, rest: [.5, .3, -.8], blade: true, draw(w) {
  const { g, J, Q, Sp, u } = w, H = J.handR, d = J.bladeDir, at = q => Sp(H, d[0] * q, d[1] * q, d[2] * q), P = [-2.4, 0, 3, 7, 11, 13].map(at), R = [.55, .6, .8, 1.35, 1.75, 1.2], n = (P[5][1] - P[0][1]) || .001, m = P[5][0] - P[0][0], l = Math.hypot(n, m) || 1, nx = -n / l, ny = m / l;
  w.push((Q.handR[2] + P[4][2]) / 2, () => { const side = (k, e = 0) => P.map((p, i) => [p[0] + nx * k * (R[i] * u + e), p[1] + ny * k * (R[i] * u + e)]); px.poly(g, [...side(1), ...side(-1).reverse()], '#5e3a20'); px.poly(g, [...side(.9, -.5), ...side(-.1).reverse()], '#9a6a3c'); px.disc(g, P[4][0], P[4][1], R[4] * u, '#7d5230'); px.disc(g, P[4][0] - .5 * u, P[4][1] - .5 * u, u, '#b08050'); for (const i of [3, 4]) px.dot(g, P[i][0], P[i][1], '#c8ccd8'); });
} });
THINGS.club = { rack: 'arms', peg: 0, shape: 'pgClub', grip: 14, hilt: 2.4, cuts: true, guard: true, weapon: 'pgClub',
  art: E.sprite(['......bb.', '.....blbb', '....blbdb', '....bbdb.', '...bbdb..', '..bbb....', '..bb.....', '.gg......', 'gg.......'], { b: '#8a5a34', l: '#c08a54', d: '#5e3a20', g: '#4a2e1c' }) };
// ---- A1, grabs and throws: its stations under this line (its words after playground.sign.sand_ring) ----
// ---- A2, finishing blows: its stations under this line (its words after playground.howto.yard.straw.2) ----
// ---- A3, strikes and fists: its stations and THINGS.fists under this line (its words after playground.howto.yard.arms.2) ----
// On the ring's ground (SANDS) what he cuts with strikes the engine's blows (its section 27, hero.strike): by how he stands, at a run, crouched, in the air, wound up; elsewhere in the yard it is the
// yard's own three and its spin. The attack button asks ringCut first. In the ring and on the sparring partner's sand the roll button is the quick step (stepsHere): out of the heavy blow, and the
// partner has overreached (sparStep reads STEP.t). The fourth slot has his fists, anywhere in the yard
const ALLEY = { x: C(81), y: C(96), straw: [C(91.5), C(90.5), C(89.5)].flatMap(y => [[C(81) - 12, y], [C(81) + 12, y]]) }, GATE = { x: C(77), y: PLACES.lane.y, wing: 8.6 }, STEP = { t: -9, cut: -9 };
const BLOWS = { cut: 1, backcut: 1, roundcut: 1.2, cleave: 2, lance: 1.7, launcher: 1.4, skycut: 1.7, skewer: 1.9, lead: .6, straight: .8, swing: 1, wheelkick: 1.5, wallop: 2.1, boot: 1.6, legsweep: .9, skykick: 1.4, risesweep: 1.2 };   // how hard each is on a straw man (strawHit's k)
const TOLD = ['cleave', 'lance', 'launcher', 'skycut', 'skewer', 'wheelkick', 'wallop', 'boot', 'legsweep', 'skykick', 'risesweep'];   // (the ones that say what they are, as they strike: say.blow.<id>)
const onSand = () => person(yrig) && mover.x > SANDS.c0 * T && mover.x < (SANDS.c1 + 1) * T && mover.y > SANDS.r0 * T && mover.y < (SANDS.r1 + 1) * T, inAlley = () => Math.abs(mover.x - ALLEY.x) < 9 && mover.y > ALLEY.straw[4][1] - 30 && mover.y < ALLEY.y + 14;
/** is the roll button his quick step here */
const stepsHere = () => person(yrig) && mover.onGround && !mover.holding && !mover.downed && (road.spar.on || Math.hypot(mover.x - PIT.x, mover.y - PIT.y) < PIT.r);
/** nothing has his hands or his feet: what a blow of the engine's needs that is struck crouched and in the air too */
const strikesFree = () => !(mover.holding || mover.lifting || mover.gliding || mover.hanging || mover.onPole || mover.onRail || mover.onLadder || mover.swinging || mover.swimming || mover.wall || mover.stun > 0 || mover.bonking || mover.inCover || mover.kneeling || mover.working || mover.dragging || mover.seated || mover.operating || find);
/** the attack button on the ring's ground with a blade or a club in his hand: true where the press is the ring's: a blow of the engine's (or it waits for the charge). One that comes while the last is still on is
 *  kept, and goes off as that one lets him (five_cuts' step), so he may press as fast as he likes: none falls through to the yard's own cuts */
function ringCut() {
  if (!onSand() || !strikesFree()) return false; if (inAlley() && mover.sprinting && mover.dashCut(mover.facing)) { say(W('say.dash_cut')); return true; }
  if (!ringBlow()) STEP.cut = game.time; return true;
}
/** the blow itself, by how he stands now: null where he is not done with the last */
function ringBlow() { if (blade.busy || coil.on) return null; const run = mover.sprinting, A = mover.strike({ armed: true }); if (A) { STEP.cut = -9; if (!run) coil.armed = true; } return A; }   // (held on at a sprint it is the charge, and no wind-up)
/** each step, after his body's: what his blow, his dash or his shoulder meets, and the word of a blow as it strikes */
function blowsStep() {
  const B = mover.blow, p = B ? B.phase : null, id = B ? B.spec.name : ''; if (p === 'active' && STEP.was !== p) { sfx('swing', { pitch: BLOWS[id] > 1.6 ? .8 : BLOWS[id] < 1 ? 1.3 : 1 }); if (TOLD.includes(id)) say(W('say.blow.' + id)); } STEP.was = p;
  for (const S of ring.straw) { const a = Math.atan2(S.y - mover.y, S.x - mover.x); if (mover.strikes(S)) { strawHit(S, a + (id === 'cut' || id === 'swing' ? .5 : id === 'backcut' ? -.5 : 0), BLOWS[id] || 1); game.shake(.8 * (BLOWS[id] || 1)); } if (mover.dashHit(S)) strawHit(S, mover.facing + (S.x > mover.x ? .7 : -.7), 1.4); if (mover.charged(S)) { strawHit(S, mover.facing, 2.2); game.shake(2); } }
  for (const s of slimes) if (s.dead <= 0 && !s.heldBy && mover.strikes(s)) { const a = Math.atan2(s.y - mover.y, s.x - mover.x); if (s.dizzy > 0 || BLOWS[id] > 1.4) { s.dead = 2; sfx('stomp'); } else { s.vx = Math.cos(a) * 60; s.vy = Math.sin(a) * 60; s.jump(120); s.dizzy = 3; sfx('hit'); } }
}
THINGS.fists = { slot: 4, free: strikesFree, wound: 0,
  press(m) { this.wound = 0; m.strike({ armed: false }); }, hold(m, s, dt) { if (!m.blow && m.onGround) this.wound = Math.min(1, this.wound + dt / .6); },   // (held on, the next is wound up: over his shoulder, and all of him behind it)
  let(m) { if (this.wound > .5 && strikesFree() && !m.blow) m.strike({ armed: false, held: true }); this.wound = 0; }, state() { return this.wound > .08 ? { coil: this.wound } : null; },
  art: E.sprite(['.........', '..cccc...', '.cccccc..', '.cdcdcdc.', '.cdcdcdc.', '.ccccccc.', '..cccccc.', '...cccc..', '...oooo..'], { c: '#e8b890', d: '#b07a58', o: '#a8743a' }) };
station('ring', 'five_cuts', { sign: [STRAW[1][0], STRAW[1][1] - 2, 38, 4 * T], spot: [STRAW[1][0] + 34, STRAW[1][1], 0, Math.PI], howto: 5, step() { mover.bonk = !mover.blow; if (game.time - STEP.cut < .3 && onSand() && strikesFree()) ringBlow(); }, after() { blowsStep(); } });   // (bonk: a lunge that ends at a straw man is no wall met flat out)
station('ring', 'fists', { sign: [PLACES.east.x + 14, PLACES.east.y - 2, 38, 4 * T], spot: [PLACES.east.x - 20, PLACES.east.y, 0, 0], howto: 2, enter() { strawMan(PLACES.east.x + 14, PLACES.east.y, Math.PI / 2); } });
// the sparring partner's heavy blow, stepped out of: its sign at the south edge of his sand (the street's: SPAR, sparStep)
station('ring', 'quick_step', { sign: [SPAR.x + 44, (SPAR.r1 + 1) * T + 2, 34, 3 * T], spot: [SPAR.x + 44, (SPAR.r1 + 1) * T - 14, 0, Math.PI], howto: 2 });
station('ring', 'dash', { sign: [ALLEY.x + 26, C(93), 38, 4.5 * T], spot: [ALLEY.x, ALLEY.y, 0, -Math.PI / 2], howto: 1, enter() { for (const [x, y] of ALLEY.straw) strawMan(x, y, Math.PI / 2); } });
E.SHAPES.pgJamb = { foot: [-3, -3, 3, 3], mats: { w: 'oak', s: 'granite' }, parts: [['box', 's', [0, 0, 0], [8, 8, 4]], ['box', 'w', [0, 0, 4], [5, 5, 32]]] };   // a doorpost on its stone
E.SHAPES.pgLintel = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [5, 27, 4]]] };
/** a door in its frame across the end of the lane, a cell wide; burst open it swings to again by itself */
station('ring', 'charge', { sign: [PLACES.lane.x0 + 60, PLACES.lane.y - 20, 38, 5 * T], spot: [PLACES.lane.x0 + 24, PLACES.lane.y, 0, 0], howto: 2,
  enter() { const G = GATE; for (const d of [-1, 1]) map.solid('pgJamb', G.x, G.y + d * (G.wing + 3), 0); this.door = map.fixture('door', G.x, G.y + 8, 0, { facing: 0 }); useHow.set(this.door, { kind: 'fixture', id: d => (d.on ? 'push_shut' : 'push_open') }); this.open = 0; },
  step(dt) {
    const D = this.door, near = Math.hypot(mover.x - GATE.x, mover.y - GATE.y) < 24; mover.charge = onSand() && Math.abs(mover.y - PLACES.lane.y) < 26; D.update(dt, [mover]);
    if (D.barged) { say(W('say.burst')); sfx('crack'); game.shake(3); game.particles.dust(GATE.x + 6, GATE.y, 6, 10, { speed: 60 }); } this.open = D.on && !near ? this.open + dt : 0; if (this.open > 1.6) D.work({ to: 0 });
  },
  usable(out, free) { if (free && this.door.within(mover)) out.push(this.door); }, use(t) { if (t !== this.door) return false; mover.operate(t); return true; },
  draw(r) { this.door.draw(r); r.shape('pgLintel', GATE.x, GATE.y, 36); }, words(m) { flag(!!m.charging, 'shoulder', W('now.shoulder')); }, info() { return { x: GATE.x, y: GATE.y, at: this.door.at, on: this.door.on }; } });
// ---- A6, arms: what hangs on the long rack, and its stations, under this line (its words after playground.say.ready.club) ----
/* THE LEFT ARM'S ARMS (the engine's section 30; docs/HANDOFF-HANDS.md, A6)  Three more on the long rack, each on his left arm with his own sword in his right (THINGS: off), and each with a guard of its own to open with:
 *   the shield        his cuts are the sword's. The block button has him down behind it; sprint with it, and he runs behind it, and what he runs into goes over (the engine's guardRush)
 *   the second blade  three cuts, right, left and both at once (chain)
 *   the torch         a cut, the fire put at a face, and a sweep of it low across the shins; and what is straw burns: a man of it stands alight, is a black post, and a new one is put up (strawFire)
 * FROM BEHIND HIS GUARD  With one of them held up (the block button), the attack button is a blow of its own that opens another's guard (THINGS: bash; ARM): the shield is driven into him, the two blades come together round his, the
 *   fire goes over his shield's rim. It is no cut of the three, and he stays on his guard under it. In a saddle the attack button is a cut leant out low, on the side where there is something to cut (the range's turnips), or the bash
 *   of what is on his arm. armPress has the button first: true where it was one of these. Whoever stands there to be struck asks ARM.hits(list, test, fn), as he does the blade's
 * THE SHIELDMAN  in the ring's middle, a tall shield on his arm (SHIELDMAN). A cut glances off it and throws the blade back; cuts one on another wear his guard down till it breaks, and so does every blow from behind a guard at once.
 *   Then he stands open, his arms flung wide, and three cuts floor him. He strikes too: two light blows and a heavy one in turn, his blade flashing as long before it lands as the street's partner's does: guarded, it is thrown back;
 *   parried, he stands open; struck first, as he winds up, he is open too. He strikes at who has a quarrel with him: who cuts, raises a guard, runs behind his shield or steps up to him (near), and for `sore` seconds after; whoever stands off to
 *   read his sign he only watches from behind his shield. The hero's own guard has an end here as well (guardMax): the longest behind the shield. He is a body of the engine's (E.Mover) with a guard, a stagger and a fall of
 *   its own: what is said above is its rules. Codex and Dan open him by a parry, or by a cut as he winds up */
const ARM = { A: null, on: false, kind: '', side: 1, warm: 0, next: false, moves: {},
  /** a blow is begun: id, one of E.MOVES; kind: 'bash' from behind his guard, 'saddle' from a seat; side: which way he leans out for that (1 to his right). One from behind his guard is done before the next. At a gallop the turnips come
   *  one every quarter of a second, and a cut lasts .4: from the saddle a press while his arm comes back begins the next at once, and one sooner than that as soon as this one has struck (next: armStep) */
  go(id, kind, side = 0) {
    const B = this.on ? this.A : null, A = this.moves[id] || (this.moves[id] = new E.Attack(id)); if (B && B.busy) { if (kind !== 'saddle' || this.kind !== kind) return true; if (B.phase !== 'recover') return this.next = true; B.cancel(); }
    if (!A.start()) return false; Object.assign(this, { A, on: true, kind, side, warm: 1.4, next: false }); return true;
  },
  /** who of a list it strikes: test(it), fn(it), each once a blow */
  hits(list, test, fn) { return this.on && this.A ? this.A.hits(list, test, fn) : 0; },
  /** is one within its reach (far): before him, or from the saddle on the side he leans to */
  at(q, far) { return Math.hypot(q.x - mover.x, q.y - mover.y) < far && Math.abs((q.z || 0) - mover.z) < 18 && (this.kind === 'saddle' ? !this.side || E.nearHand(mover, [q.x, q.y]) === this.side : Math.abs(E.angDiff(mover.facing, Math.atan2(q.y - mover.y, q.x - mover.x))) < 1.15); },
  stop() { if (this.A) this.A.cancel(); this.on = this.next = false; } };
/** the words of his figure's state that such a blow, or a blade thrown back, brings: over what his thing says (thingState) */
const armState = () => (ARM.on && ARM.A.state ? Object.assign({ attack: ARM.A.state }, ARM.kind === 'saddle' && ARM.side ? { leanOut: ARM.side } : null) : blade.recoiling > 0 ? { recoil: blade.recoiling } : null);
/** the attack button, before anything else has it: true where the press was a blow from behind his guard, one out of the saddle, or the gun's he sits at */
function armPress() {
  if (!person(yrig) || PS.away || noHands()) return !!mover.seated && !!mover.seated.turns; const D = THINGS[PS.ready], S = mover.seated; if (S) {
    if (!S.fights || mover.seating || D.aim) return !!S.turns || !!S.fights; if (!D.cuts && !D.off) return false;
    if (mover.guarding && D.bash) return ARM.go(D.bash, 'bash'); const T = nearestTo(LEANT.flatMap(f => f()), 46), side = T ? E.nearHand(mover, [T.x, T.y]) : 1; return ARM.go(side < 0 && D.saddle || 'slash', 'saddle', side);
  }
  return !!D.bash && mover.guarding && bladeFree() && !blade.busy && ARM.go(D.bash, 'bash');
}
/** the nearest to him of a list, no further than far, or null */
const nearestTo = (list, far) => { let b = null, bd = far; for (const q of list) { const d = Math.hypot(q.x - mover.x, q.y - mover.y); if (d < bd) { bd = d; b = q; } } return b; };
/** each step, after his body's: the blow goes on, and a step goes with it as it is driven home; and the rush behind his shield is heard */
function armStep(dt) {
  ARM.warm = Math.max(0, ARM.warm - dt); if (mover.rushing > 0 !== !!ARM.rush) { ARM.rush = mover.rushing > 0; if (ARM.rush) { sfx('hnd_whoosh', { pitch: .8 }); game.particles.dust(mover.x, mover.y, 1, 6, { speed: 34 }); say(W('say.rush')); } } if (mover.rushed) { sfx('hnd_blade_shield', { pitch: .6 }); sfx('thud'); game.shake(3); game.particles.dust(mover.x + Math.cos(mover.facing) * 10, mover.y + Math.sin(mover.facing) * 10, 4, 10, { speed: 40 }); }
  { const D = person(yrig) && !PS.away ? THINGS[PS.ready] : null, G = D && D.held; mover.guardPose = !G ? undefined : ARM.on && G !== 'shield' ? 'block' : G; }   // (his guard is his thing's own; a blow out of it goes by the engine's, which gives way to one)
  if (ARM.on || mover.rushing > .1) { const S = road.spar, a = mover.facing, at = (q, far) => ARM.at(q, far), fly = (s, v) => { s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v; s.jump(170); s.dizzy = 3; sfx('hit'); game.shake(1); };
    ARM.hits([S], () => !S.lie && !S.up && at(S, 29), () => { S.att.cancel(); S.dizzy = SPAR.reel; S.thrown = .28; S.push = 90; road.word = 'say.opened'; sfx('hnd_guard_break'); game.shake(1.6); game.freeze(.05); game.particles.sparks((S.x + mover.x) / 2, (S.y + mover.y) / 2, 18, 12, a); });   // (the street's partner too, who has only his sword: he reels as from a parry)
    ARM.hits(slimes, s => !(s.dead > 0) && !s.heldBy && at(s, 28), s => fly(s, 150));
    if (mover.rushing > .1) { for (const s of slimes) if (!(s.dead > 0) && !s.heldBy && !(s.dizzy > 2.6) && at(s, 14)) fly(s, 190); if (!S.lie && !S.up && at(S, 14)) { S.att.cancel(); S.dizzy = S.thrown = 0; S.lie = 1.5; S.floored++; S.facing = a + Math.PI; road.word = 'say.bowled'; sfx('hnd_body_body', { pitch: .7 }); sfx('stomp'); game.shake(3.2); game.freeze(.07); game.particles.dust(S.x, S.y, 1, 12, { speed: 52 }); } } }
  shotsStep(dt); if (!ARM.on) return; if ((ARM.kind === 'bash' && !mover.seated && (!bladeFree() || !mover.onGround)) || (mover.seated && (mover.seating || noHands())) || !person(yrig)) { ARM.stop(); return; }
  if (ARM.A.update(dt) === 'active') { sfx(ARM.kind === 'bash' ? 'hnd_whoosh' : 'swing'); if (ARM.kind === 'bash' && !mover.seated) { mover.vx += Math.cos(mover.facing) * 75; mover.vy += Math.sin(mover.facing) * 75; } } if (!ARM.A.busy) ARM.on = false; else if (ARM.next && ARM.A.phase === 'recover') { ARM.next = false; armPress(); }
}
/** a chain of cuts that is a thing's own, in place of the yard's three while it is his: on as it is taken, off as it is let go (THINGS: chain) */
let ownCuts = null;
const chainOn = D => { if (ownCuts) return; ownCuts = blade; blade = D.cutsOf || (D.cutsOf = new E.Combo([...D.chain, new E.Attack('spin', { z0: -9, z1: -9, reach: 11, wind: .07, active: .36, recover: .3 })], { window: .34 })); }, chainOff = () => { if (!ownCuts) return; blade.cancel(); blade = ownCuts; ownCuts = null; };
/** the press of one that has: the next of its three, the first again after the third; held on, it winds up the spin */
const chainPress = () => { if (blade.step >= 2 && (!blade.busy || blade.current.phase === 'recover')) blade.cancel(); if (blade.press()) coil.armed = true; };
// the two guards that are not the sword's own: the blades crossed before his chest ('pgCross'), and the sword across him with the fire held up and out at whoever comes ('pgFireUp')
const guardAs = (id, P0, way) => E.Humanoid.pose(id, (J, w, rig) => {
  const o = rig.o, V = E.V3, sh = o.shoulderHalf, dz = 1.5, hx = .3, top = J.shC ? J.shC[2] - dz : o.hipZ + o.torso - dz, hd = o.neck + o.headR, P = Object.assign({ shC: [hx + 1.4, 0, top], head: [hx + 2.4, 0, top + hd] }, P0(top, sh));
  for (const q in P) if (J[q]) J[q] = V.lerp(J[q], P[q], w); for (const q of ['hipC', 'hipL', 'hipR']) if (J[q]) J[q] = [J[q][0] + hx * w, J[q][1], J[q][2] - dz * w]; if (J.bladeDir) J.bladeDir = V.norm(V.lerp(J.bladeDir, way, w));
});
guardAs('pgCross', (z, sh) => ({ shL: [1.9, -sh, z], shR: [1.9, sh, z], elbowR: [4.7, sh + .5, z - 4.5], handR: [7, sh - 2.1, z - .6], elbowL: [5, -sh - .5, z - 4.4], handL: [7.8, -sh + 2.1, z - 1] }), [.24, -.56, .79]);
guardAs('pgFireUp', (z, sh) => ({ shL: [2.7, -sh * .9, z], shR: [.7, sh, z], elbowR: [2.2, 5.6, z - 5.1], handR: [6.4, 3.2, z - 4.8], elbowL: [6, -5.4, z - 4], handL: [9.4, -6.8, z - .6] }), [.4, -.8, .42]);
E.SHAPES.pgRackShield = { mats: { i: 'steel', f: '#a83a30 planks bw=3', g: 'gold' }, parts: [['cyl', 'i', [0, 0, 9.4], 5.6, 1.6, { rot: [-90, 0, 0], seg: 16 }], ['cyl', 'f', [0, .9, 9.4], 4.6, 1.2, { rot: [-90, 0, 0], seg: 16 }], ['ball', 'g', [0, 2.2, 9.4], 1.5, { sz: 1 }]] };
E.SHAPES.pgRackBlade = { mats: { s: 'steel', g: 'gold', l: 'leather' }, parts: [['prism', 's', [0, 0, 0], [[0, 0], [1, 2.4], [1, 9.6], [-1, 9.6], [-1, 2.4]], .8, { axis: 'y' }], ['box', 'g', [0, 0, 9.6], [4.6, 1.3, 1.2]], ['cyl', 'l', [0, 0, 10.8], .75, 3], ['ball', 'g', [0, 0, 14.4], 1]] };
E.SHAPES.pgRackTorch = { mats: { w: '#8a5a32 noise', k: '#3a2a24 noise', r: 'burlap' }, parts: [['cyl', 'w', [0, 0, 0], .95, 11], ['cyl', 'k', [0, 0, 10.6], 1.9, 4.4, { r2: 1.6 }], ['cyl', 'r', [0, 0, 11.6], 2.05, 1]] };
THINGS.blades = { rack: 'arms', peg: 1, side: -1, steel: true, shape: 'pgRackBlade', grip: 15.4, off: 'blade', onRack: { up: [0, 0, -1], big: 1.2 }, guard: true, bash: 'scissor', chain: ['slash', 'offslash', 'scissor'], held: 'pgCross', take() { chainOn(this); sfx('hnd_blade_out', { pitch: 1.2 }); }, quit() { chainOff(); }, press() { chainPress(); },
  art: E.sprite(['w.......w', 'mw.....wm', '.mw...wm.', '..mw.wm..', '...mwm...', '..hwmwh..', '.hhm.whh.', '.bh...hb.', 'b.......b'], { w: '#f2f6fa', m: '#8a94a4', h: '#c9a66b', b: '#5a3620' }) };
THINGS.shield = { rack: 'arms', peg: 2, side: -1, steel: true, shape: 'pgRackShield', grip: 13, off: 'shield', onRack: { up: [0, 0, 1], out: -.6, big: 1.2 }, cuts: true, guard: true, bash: 'shieldbash', held: 'shield', take(m) { m.guardRush = true; sfx('hnd_blade_shield', { pitch: 1.3, vol: .7 }); }, quit(m) { if (m) m.guardRush = false; },
  art: E.sprite(['.iiiiiii.', 'irrrirrri', 'irrrirrri', 'irrgggrri', 'iiigggiii', 'irrgggrri', '.irrirri.', '..iriri..', '...iii...'], { i: '#aeb8c8', r: '#a83a30', g: '#e8c050' }) };
THINGS.torch = { rack: 'arms', peg: 3, side: -1, steel: true, shape: 'pgRackTorch', grip: 9, off: 'torch', onRack: { up: [0, 0, 1], big: 1.5 }, guard: true, bash: 'torchthrust', saddle: 'torchthrust', chain: ['slash', 'torchthrust', 'torchsweep'], press() { chainPress(); }, quit() { chainOff(); }, held: 'pgFireUp',
  take() { chainOn(this); sfx('hnd_fire'); game.after(.05, () => { const f = yrig && isHis('torch') && fireAt(); if (f) { const z = seenZ(f[0], f[1], f[2]); game.particles.sparks(f[0], f[1], z, 8, null, { color: '#ffb050' }); game.particles.fire(f[0], f[1], z, 4, { speed: 22, size: 2.4 }); } }); },
  step(m, dt) { const f = fireAt(); if (f && Math.random() < dt * (blade.busy || ARM.on ? 34 : 4)) game.particles.add({ kind: 'ember', x: f[0], y: f[1], z: seenZ(f[0], f[1], f[2]), vx: (Math.random() - .5) * 16, vy: (Math.random() - .5) * 16, vz: 24, g: -10, max: .7, color: '#ffa040' }); },   // (its flame is his figure's to draw)
  art: E.sprite(['....y....', '...yo....', '..yowy...', '..oywyo..', '...oyo...', '....k....', '....w....', '....w....', '....w....'], { y: '#ffd35a', o: '#ff8a24', w: '#8a5a32', k: '#3a2a24' }) };
// ---- what is straw burns
E.SHAPES.pgStrawBurnt = { foot: [-2.6, -2.6, 2.6, 2.6], params: { tip: 0, dir: 0 }, mats: { k: '#241c1e noise', g: '#4a4044 noise', e: '#e0501a none glow=.8' }, make: ({ tip, dir }) => [['box', 'g', [0, 0, 0], [15, 2.6, 1.6]], ['box', 'g', [0, 0, 0], [2.6, 15, 1.8]], ['group', [0, 0, 1], [0, tip, dir], [['group', [0, 0, 0], -dir, [['cyl', 'k', [0, 0, 0], 1.3, 21], ['box', 'k', [-1, 0, 17.8], [17, 1.5, 1.5]], ['ball', 'k', [0, 0, 22], 1.9], ['ball', 'e', [1, .8, 10], .8], ['ball', 'e', [-.8, .9, 15], .7]]]]]] };   // what is left of him: a black post, two embers in it
E.SHAPES.pgStrawAlight = Object.assign({}, E.SHAPES.pgStraw, { flames: [[0, 2, 9, 13, 17], [-5, 2.4, 17, 8, 12], [5, 2.2, 16, 8, 13], [0, 2.6, 22, 9, 15]] });
const BURN = { secs: 3.6, bare: 5 };
/** the straw men that are alight (fire: seconds so far; the post stands bare for BURN.bare after BURN.secs of it), each step: the fire goes up over him, and is over */
function strawFire(dt) {
  const f = isHis('torch') && yrig.flame && ((blade.busy && blade.active && blade.step > 0) || (ARM.on && ARM.A.active)) ? yrig.flame() : null;
  for (const S of ring.straw) {
    if (f && !(S.fire > 0) && Math.hypot(f[0] - S.x, f[1] - S.y) < 8.5 && f[2] < 32) { S.fire = .001; S.sol.shape = 'pgStrawAlight'; map.version++; ring.burnt = (ring.burnt || 0) + 1; sfx('hnd_fire'); sfx('bst_burn', { vol: .6 }); say(W('say.alight')); } if (!(S.fire > 0)) continue; const was = S.fire, u = (S.fire += dt) / BURN.secs, k = Math.min(1, u * 4) * (u > .8 ? Math.max(0, (1 - u) * 5) : 1);
    if (u < 1 && Math.random() < dt * 22 * k) game.particles.add({ kind: 'ember', x: S.x + (Math.random() - .5) * 11, y: S.y + 2, z: (10 + 20 * Math.random()) * MOV_tall(game.view), vx: (Math.random() - .5) * 14, vz: 34, g: -10, max: .9, color: Math.random() < .5 ? '#ffb040' : '#ff7a2a' }); if (Math.random() < dt * (u < 1 ? 9 : 4)) puffs(S.x, S.y, { z: 26, col: ['#3a3438', '#6a6268'], size: 2.6, up: 34, wide: 3, max: 1.2 });
    if (was < BURN.secs * .62 && S.fire >= BURN.secs * .62) { S.sol.shape = 'pgStrawBurnt'; map.version++; chips(S.x, S.y, 16, 14, ['#e8a040', '#3a2a24', '#c86a20'], { sp: 40, up: 50 }); }
    if (S.fire > BURN.secs + BURN.bare) { S.fire = 0; S.sol.shape = 'pgStraw'; map.version++; sfx('pg_loose'); sfx('hnd_plank', { vol: .6 }); game.particles.dust(S.x, S.y, 1, 8, { speed: 34 }); chips(S.x, S.y, 10, 10, ['#e8c868', '#fff0b0'], { sp: 40, up: 60 }); }
  }
}
// ---- the shieldman
const SHIELDMAN = { x: PIT.x + 42, y: PIT.y, keep: 24, reach: 31, every: 1.35, lead: .37, need: 3, open: 1.7, far: 96, wear: 4, near: 34, sore: 6 };
const SHIELD_RIG = { size: 1.06, outfit: 'tunic', hair: 'short', sleeves: 'long', armor: true, weapon: 'sword', off: 'kite', hat: { style: 'helmet', color: '#9aa4b4' }, colors: { skin: '#d8a880', hair: '#4a3424', cloth: '#33588f', pants: '#4a4a5a', boot: '#3a2a20', belt: '#d0a85a', metal: '#9aa4b4', hilt: '#6a4a2a', field: '#33588f', trim: '#e8c868' } };
let foe = null;   // the shieldman: { m: his body, rig, att, light, heavy, n, cool, left: cuts he can still take while he is open, was: was he open the step before, flash, flashed, floored, opened, blocked, parried, hits, word }
/** is his guard gone for the while: his arms flung wide, or the fire has his eyes */
const foeOpen = () => foe.m.ails('thrownOpen') > 0 || foe.m.ails('blinded') > 0, foeDown = () => foe.m.downed || (!!foe.m.action && foe.m.action.name === 'getUp');
/** he is thrown open, by whom, for how long */
function foeOpens(word, secs = SHIELDMAN.open) { const F = foe; F.att.cancel(); if (!F.m.ails('thrownOpen')) F.m.ail('thrownOpen', { time: secs }); F.opened++; F.left = SHIELDMAN.need; F.word = word; sfx('hnd_guard_break'); game.shake(1.6); game.freeze(.05); const a = F.m.facing; game.particles.sparks(F.m.x + Math.cos(a) * 9, F.m.y + Math.sin(a) * 9, 18 * MOV_tall(game.view), 14, a, { color: '#ffe49a', hot: '#ffffff' }); }
/** a blow reaches him: hard (0 to 1), whole: one that no guard of his holds */
function foeStruck(hard, whole, from = mover) {
  const F = foe, m = F.m; F.sore = SHIELDMAN.sore; if (foeDown()) return; const a = Math.atan2(m.y - from.y, m.x - from.x), front = Math.abs(E.angDiff(m.facing, a + Math.PI)) < 1.3; m.mercy = 0;
  if (foeOpen()) {                                                       // open: it lands
    F.left--; m.stun = 0; F.landed++; const down = F.left <= 0; m.ail(null); m.knock(a, down ? { down: true, lie: 1.1, speed: 96 } : { weight: 'stagger', speed: 28, up: 40 }); if (!down) game.after(.12, () => { if (foe === F && !foeDown() && F.left > 0) m.ail('thrownOpen', { time: Math.max(.7, F.openT) }); });
    sfx('hnd_body_body', { pitch: down ? .8 : 1.1 }); sfx(down ? 'stomp' : 'thud'); game.freeze(down ? .08 : .045); game.shake(down ? 3 : 1.4); game.particles.impact(m.x - Math.cos(a) * 5, m.y - Math.sin(a) * 5, 17 * MOV_tall(game.view), down ? 9 : 6, '#fff0b0'); if (down) { F.floored++; F.word = 'say.floored'; game.particles.dust(m.x, m.y, 1, 9, { speed: 40 }); }
  } else if (F.att.busy && F.att.phase === 'wind') { foeOpens('say.beaten_to_it', 1.3); m.vx += Math.cos(a) * 40; m.vy += Math.sin(a) * 40; }   // (struck as he winds up)
  else if (!front || F.bare > 0) { m.stun = 0; m.knock(a, { weight: 'stagger', speed: 44, up: 40 }); sfx('thud'); game.shake(1); F.left = SHIELDMAN.need - 1; m.ail('thrownOpen', { time: 1 }); F.word = 'say.round_it'; }   // (from behind him, or his side, or his shield is off his arm: THE HOOK)
  else {                                                                // on his shield
    F.blocked++; const x = m.x - Math.cos(a) * 9, y = m.y - Math.sin(a) * 9; m.guarding = true; const held = !m.knock(from, { weight: .3 + .5 * hard, guard: whole ? 99 : hard }); if (held && m.guardBroken) foeOpens(whole ? 'say.opened' : 'say.worn_down');
    else { const left = m.guardLeft === undefined ? 1 : m.guardLeft / SHIELDMAN.wear; sfx('hnd_blade_shield', { pitch: .8 + .4 * left }); game.particles.sparks(x, y, 17 * MOV_tall(game.view), 7, a + Math.PI, { color: left > .6 ? '#fff6d0' : left > .3 ? '#ffc060' : '#ff7a30', hot: '#ffffff' }); game.shake(.7); F.word = 'say.glanced'; }   // (the sparks go from white to red as his guard wears)
  }
}
const ringFight = () => foe && mover.z < 12 && Math.hypot(mover.x - PIT.x, mover.y - PIT.y) < PIT.r + 6 && mover.x > PIT.x - (foe.on ? 14 : 4) && Math.hypot(mover.x - foe.m.x, mover.y - foe.m.y) < SHIELDMAN.far;
station('ring', 'shieldman', { sign: [PIT.x + 30, PIT.y - 24, 50, 4 * T], spot: [PIT.x - 2, PIT.y + 2, 0, 0], howto: 4,
  enter() {
    const K = SHIELDMAN, m = new E.Mover({ x: K.x, y: K.y, z: 0, r: 5, walk: 40, run: 46, guard: true, guardPose: 'shield', guardMax: K.wear, guardWait: 1.8, guardMend: 1.4, guardOpen: K.open, guardPace: .8, hitSides: true, falls: true, analog: true, grab: false, vault: 0, jumpSpeed: 0 }); m.facing = Math.PI;
    foe = { m, x: K.x, y: K.y, z: 0, r: 5, h: 28, rig: new E.Humanoid(SHIELD_RIG), light: new E.Attack('slash', { wind: .62, active: .1, recover: .42 }), heavy: new E.Attack('overhead', { wind: .95, active: .1, recover: .55 }), att: null, n: 0, cool: 1.4, left: K.need, openT: 0, flash: 0, flashed: false, on: false, sore: 0, rushT: 0, landed: 0, floored: 0, opened: 0, blocked: 0, parried: 0, hits: 0, stopped: 0, word: null }; foe.att = foe.light; foe.rig.update(0, m.rigState());
  },
  reset(id) { if (id === 'shieldman') { const F = foe, K = SHIELDMAN; F.att.cancel(); F.m.lastSafe = { x: K.x, y: K.y, z: 0 }; Object.assign(F.m.respawn(), { facing: Math.PI, guardLeft: K.wear }); F.rig.snap(F.m.rigState()); Object.assign(F, { n: 0, cool: 1.4, left: K.need, sore: 0, word: null, bare: 0, kite: null }); F.rig.o.off = 'kite'; } },   // (on his feet at his place, his guard whole, though he lay on the ground)
  sleep() { if (mover) mover.guardMax = mover.guardMend = mover.guardWait = undefined; }, still(dt) { foe.att.cancel(); this.body(dt, { move: [0, 0] }); },
  /** his body and his figure, a step on */
  body(dt, ctl) { const F = foe, m = F.m; m.update(dt, map, ctl); const dx = m.x - PIT.x, dy = m.y - PIT.y, d = Math.hypot(dx, dy); if (d > PIT.r - 8) { m.x = PIT.x + dx / d * (PIT.r - 8); m.y = PIT.y + dy / d * (PIT.r - 8); } F.x = m.x; F.y = m.y; F.z = m.z; F.rig.update(dt, m.rigState(Object.assign({ frame: true }, F.att.state ? { attack: F.att.state } : null, F.att.recoiling > 0 ? { recoil: F.att.recoiling } : null, F.on && !foeDown() ? { lookAt: mover } : null))); feel(F.rig, null); },
  step(dt) {
    const K = SHIELDMAN, F = foe, m = F.m, dx = mover.x - m.x, dy = mover.y - m.y, d = Math.hypot(dx, dy) || 1, sees = ringFight() && !mover.seated; F.sore = !sees ? 0 : d < K.near || mover.guarding || mover.rushing > 0 || blade.busy || ARM.on ? K.sore : Math.max(0, F.sore - dt);
    const on = F.on = sees && !mover.downed && F.sore > 0, down = foeDown(), open = foeOpen(), busy = F.att.busy; F.flash = Math.max(0, F.flash - dt); F.rushT = Math.max(0, F.rushT - dt); F.openT = Math.max(m.ails('thrownOpen') * K.open, m.ails('blinded') * 2);
    { const f = ringFight(); mover.guardMax = f ? (isHis('shield') ? 8 : 4) : undefined; mover.guardMend = f ? .3 : undefined; mover.guardWait = f ? 1.2 : undefined; }   // (here his own guard has an end, and is slow to mend)
    if (mover.guardBroken && mover.blocked === F) { say(W('say.guard_broken')); sfx('hnd_guard_break'); game.shake(2.4); }
    if (d < 9 && mover.z < 16 && !down) { const k = (9 - d) / d; mover.x += dx * k; mover.y += dy * k; }
    m.lock = sees && !down ? mover : null; const ready = mover.onGround && !mover.downed && !(mover.stun > 0) && !mover.action;
    let go = [0, 0]; if (!down && !open && !busy) { const q = 3 * Math.sin(yt * 1.1), tx = on ? mover.x - dx / d * K.keep - dy / d * q : K.x, ty = on ? mover.y - dy / d * K.keep + dx / d * q : K.y, gx = tx - m.x, gy = ty - m.y, g = Math.hypot(gx, gy); if (g > 2) go = [gx / g * Math.min(1, g / 14), gy / g * Math.min(1, g / 14)]; }
    if (on && !down && !open && !busy) { F.cool -= dt; if (F.cool <= 0 && d < K.reach - 3 && ready) { F.att = F.n % 3 === 2 ? F.heavy : F.light; F.att.start(); F.cool = K.every; F.flashed = false; sfx('hnd_heave', { vol: .4 }); } } else if (!on) F.cool = Math.max(F.cool, .8); if ((down || open) && busy) F.att.cancel();
    if (F.att.busy) {
      const P = F.att.spec, left = P.wind + P.active * P.hitAt - F.att.t; if (F.att.phase === 'wind' && !F.flashed && left <= K.lead) { F.flashed = true; F.flash = .18; sfx('blip'); }
      if (F.att.update(dt) === 'active') { sfx('swing'); m.vx += Math.cos(m.facing) * 30; m.vy += Math.sin(m.facing) * 30; }
      F.att.hits([mover], q => E.inArc(m, m.facing, q, K.reach, 1.1, 14), () => {
        const big = F.att === F.heavy, hit = mover.knock(F, { weight: big ? 'down' : 'stagger' }), a = m.facing; F.n++;
        if (!hit && mover.blocked === F) { game.particles.sparks(m.x + Math.cos(a) * 15, m.y + Math.sin(a) * 15, 18 * MOV_tall(game.view), mover.parried ? 14 : 7, a + Math.PI); if (mover.parried) { F.parried++; F.att.cancel(); sfx('hnd_parry'); foeOpens('say.parry', 1.9); } else { F.stopped++; F.att.recoil(.4); sfx(isHis('shield') ? 'hnd_blade_shield' : 'hnd_blades'); game.shake(big ? 1.6 : .8); F.word = 'say.blocked'; if (big) game.particles.dust(mover.x, mover.y, 1, 5, { speed: 26 }); } }
        else if (hit) { F.hits++; F.word = big ? 'say.hit.down' : 'say.hit.stagger'; sfx('thud'); if (big) game.shake(2); } });
    }
    this.body(dt, { move: go, block: !down && !open && !F.att.busy && sees && !(F.bare > 0) });
  },
  after() {
    kiteStep(1 / 120); const F = foe, m = F.m, at = far => Math.hypot(m.x - mover.x, m.y - mover.y) < far && Math.abs(mover.z - m.z) < 18, way = () => Math.abs(E.angDiff(mover.facing, Math.atan2(m.y - mover.y, m.x - mover.x)));
    blade.hits([F], () => !foeDown() && at(blade.step === 3 ? coil.rr : foeOpen() ? 33 : 30) && (blade.step === 3 || way() < 1.3), () => { const spun = blade.step === 3, whole = spun && coil.pw >= .8, open = foeOpen(), wind = F.att.busy && F.att.phase === 'wind', two = isHis('blades') && blade.step === 2; foeStruck(spun ? 2 : 1, whole || two); if (!open && !wind && !whole && !two && !foeOpen()) blade.recoil(); });   // (off his shield the blade is thrown back; the third of two blades comes in round it)
    ARM.hits([F], () => !foeDown() && ARM.at(m, ARM.A.spec.name === 'shieldbash' ? 27 : 32), () => { if (ARM.A.spec.name === 'torchthrust' && !foeOpen()) { F.att.cancel(); m.ail('blinded', { time: 2, from: mover }); F.left = SHIELDMAN.need; F.opened++; F.word = 'say.fire_in_eyes'; sfx('hnd_fire'); game.shake(1.2); game.freeze(.04); game.particles.fire(m.x, m.y, 24 * MOV_tall(game.view), 6, { speed: 30, size: 2.4 }); } else { const a = mover.facing, open = foeOpen(); foeStruck(1, true); if (!open) { const v = 11 * Math.max(0, 28 - Math.hypot(m.x - mover.x, m.y - mover.y)); m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; } } });   // (he reels back a good step and no further: the three cuts are to be had from where one stands)
    if (mover.rushing > .1 && !(F.rushT > 0) && !foeDown() && at(14) && way() < 1.2) { F.rushT = 1; F.att.cancel(); m.ail(null); m.stun = m.mercy = 0; m.knock(mover, { down: true, unblockable: true, lie: 1.1 }); F.floored++; F.word = 'say.bowled'; mover.vx *= .35; mover.vy *= .35; sfx('hnd_body_body', { pitch: .7 }); sfx('stomp'); game.shake(3.2); game.freeze(.07); game.particles.dust(m.x, m.y, 2, 12, { speed: 52 }); }
    { const B = mover.blow; if (B && !foeDown() && mover.strikes(F)) { const whole = !!B.spec.falls || B.spec.wind >= .2, open = foeOpen(); foeStruck(1.2, whole); if (!open && !whole && !foeOpen()) B.recoil(); } }   // (and a blow of the engine's own, where he strikes one: its section 27. A heavy one goes through his guard)
    ARM.hits(ring.straw, S => ARM.at(S, 28), S => { strawHit(S, mover.facing, 1.7); game.shake(1.4); });
    if (mover.rushing > .1) for (const S of ring.straw) if (!(S.rushed > yt) && Math.hypot(S.x - mover.x, S.y - mover.y) < 13) { S.rushed = yt + 1; strawHit(S, mover.facing, 2.4); game.shake(2); }
  },
  targets: () => (foe && ringFight() ? [foe] : []), people: () => (foe ? [foe] : []),
  struck(a) { const F = foe, m = F.m; if (a.ball === 2 || a.met || foeDown() || Math.hypot(a.x - m.x, a.y - m.y) > 7 || a.z > 32 || a.z < 1) return false; const w = Math.atan2(a.vy, a.vx), open = foeOpen(), from = { x: m.x - Math.cos(w) * 30, y: m.y - Math.sin(w) * 30 }; foeStruck(a.spell === 2 ? 3 : a.shot || a.bolt ? 1.5 : .8, a.spell === 2, from); if (!open && !a.spell) { a.met = true; a.vx *= -.18; a.vy *= -.18; a.vz = 40; a.life = Math.min(a.life, 1); if (a.ball) a.ball = 2; } else { a.stuck = 1; a.life = .05; } return true; },
  words(m) { const is = (on, key, id) => flag(on, key, on ? W(id) : ''); is(m.guarding && !(m.rushing > 0) && isHis('shield'), 'behindShield', 'now.behind_shield'); is(m.rushing > 0, 'rushing', 'now.rushing'); if (foe.word) { say(W(foe.word)); foe.word = null; } },
  draw(r) {
    const F = foe, m = F.m; if (!F || !r.visible(m.x, m.y, 0, 60, 60, 70)) return; r.shadow(m.x, m.y, 5, .4); r.actor(m.x, m.y, m.z, (g, ox, oy) => F.rig.draw(g, ox, oy, r.view)); const onFig = at => { const o = r.w(m.x, m.y, 0), q = E.charView(r.view).p(at[0] - m.x, at[1] - m.y, at[2]); return [Math.round(o[0] + q[0]), Math.round(o[1] + q[1])]; };
    if (F.kite) r.shape('pgKite', F.kite.x, F.kite.y, F.kite.z * MOV_tall(r.view), { facing: Math.round(F.kite.a * 4) / 4, shadow: F.kite.z < 1 });
    if (F.flash > 0 && F.rig.tip) { const k = F.flash / .18, q = onFig(F.rig.tip()), n = Math.round(3 + 6 * Math.sin(Math.PI * k)), h = n >> 1; r.overlay(g => { for (const [i, j, l] of [[1, 0, n], [0, 1, n], [.7, .7, h], [.7, -.7, h]]) px.line(g, q[0] - i * l, q[1] - j * l, q[0] + i * l, q[1] + j * l, '#fff3a8'); px.disc(g, q[0], q[1], 2, '#ffffff'); }); }   // (press now)
    if (foeOpen() && !foeDown() && F.left > 0) { const q = onFig([m.x, m.y, 40]); r.overlay(g => { for (let i = 0; i < SHIELDMAN.need; i++) { const x = q[0] + (i - (SHIELDMAN.need - 1) / 2) * 6, full = i < F.left; px.poly(g, [[x, q[1] - 3], [x + 3, q[1]], [x, q[1] + 3], [x - 3, q[1]]], '#2a1a10'); px.poly(g, [[x, q[1] - 2], [x + 2, q[1]], [x, q[1] + 2], [x - 2, q[1]]], full ? '#ffd84a' : '#5a4a3a'); } }); }   // (how many cuts he has left to take)
  },
  info() { const F = foe; return { x: F.m.x, y: F.m.y, on: F.on, open: foeOpen(), down: foeDown(), left: F.left, opened: F.opened, floored: F.floored, blocked: F.blocked, parried: F.parried, stopped: F.stopped, hits: F.hits, landed: F.landed, guard: F.m.guardLeft, phase: F.att.phase, heavy: F.att === F.heavy, flash: F.flash, blind: F.m.ails('blinded') > 0 }; } });
// the straw men alight: a torch's work, wherever one of them stands
station('ring', 'straw_fire', { step(dt) { strawFire(dt); }, reset() { for (const S of ring.straw) if (S.fire > 0) S.fire = BURN.secs + BURN.bare; }, busy: () => ring.straw.some(S => S.fire > 0), info: () => ({ alight: ring.straw.filter(S => S.fire > 0 && S.fire < BURN.secs).length, burnt: ring.burnt || 0 }) });
LEANT.push(() => (foe && !foeDown() ? [foe] : []), () => ring.straw);
// ---- B1, wrestling: its stations under this line (its words after playground.prompt.club) ----

/* GORGE BLOCK */
// ---- A9, other ways along than on his feet: the gorge, and what the older yard has of it (its words after playground.say.on_plate) ----
/* THE WAYS (the engine's section 35, WAYS; docs/HANDOFF-HANDS.md, A9)  Along a wall and up it, on a rail and a board, round a bar, down a rope, flat on his belly, by a hook on a line. Two grounds: GORGE, south of the last lane, and 'ways', whose
 * cells lie over the older yard's own (as the arms' over the range's), for what stands there.
 *   the gorge     a river from the west, its cliffs to the north, a stone jetty across it. It is one way round, and each part of it leads into the next: along the bluff over the pool, off that wall onto the one round the corner and down on the south bank
 *                 (wall_run); from the point over the river by three bars and onto the jetty (far_bars); back along the north bank, two steps up the bluff's low end (two_steps), west along its top, and down the long rail (rail) to the court. East of the
 *                 jetty the river is crossed by the hook (hook); before the two rocks waits a friend (THE COMPANY). South of it all is the court (THE COURT)
 *   the old yard  two bars over the pond, from the ledge's top (high_bars); the rope down the tower's south face and the shutters on the way (rope: THE TOWER'S ROOM); a rack by the rink with a board, a sledge and a pair of skates (THE RUNNERS); the
 *                 last beam, eight high, which he goes under on his belly; and on the cliff a leap aside
 * WHERE EACH IS HIS  A rule of the engine's changes what a jump at a wall is, so each is on by place, where its station stands, and off in the rest of the yard: waysHere says so at every step, before his body's
 * THE LIGHTS  What shows the way is a string of small lights along it, in the air where he goes if he goes well: lights(id, [[x, y, z: how high his feet are there]], o). Each he goes through has a note, one higher than the last; all of them in one go is said and sounded; and a
 *   while after the last he took they are all there again. They ask for nothing and time nothing
 * Whoever is no person goes these ways too with the body he has, and is offered nothing to take in his hands */
const WALLS = { c0: 51, r0: 104, c1: 65, r1: 117 }, LOWEST = { c0: 80, r0: 33, c1: 84, r1: 36 }, onCliff = m => m.x > CLIFF.x0 && m.x < CLIFF.x1 && m.y > CLIFF.y0 && m.y < CLIFF.y1;   // (the bluff with the pool in its corner, and the ground either side of that; the lane under the last beam, from a run's length before it)
/** what his body has where he is, of the ways that a wall, a beam and a jump would be something else for elsewhere */
function waysHere(dt) {
  const m = mover, on = !!(m.wall && m.wall.way), here = inCells(WALLS, m); m.wallRun = here; m.wallSlide = on || here || inCells(SHAFT, m) ? 60 : 0; m.climbAside = !on && onCliff(m); m.bellyCrawl = inCells(LOWEST, m);
  if (here && m.onGround && m.z < 2 && m.x > 930 && m.x < 1000 && m.vx < -.8 * m.run && Math.abs(m.vy) < 40 && m.y > 1738 && m.y < 1752) m.y = Math.max(1738, m.y - 60 * dt);   // (coming at the pool a step too far out for the wall he is drawn in to it: whoever runs straight along it is meant to have it)
}
let LIT = [];   // the strings of lights
/** a string of lights, made where the yard opens. o: { back: how long after the last one taken they are all there again (4), wide: how near he goes by one to have it (11, by his size), tall: and how far over it or under it (14) } */
const lights = (id, P, o) => { const S = Object.assign({ id, P: P.map(p => ({ x: p[0], y: p[1], z: p[2], got: false, k: 1 })), n: 0, t: 0, all: 0, back: 4, wide: 11, tall: 14 }, o); LIT = LIT.filter(q => q.id !== id); LIT.push(S); return S; };
function lightsStep(dt) {
  for (const S of LIT) {
    if (S.n && (S.t += dt) > (S.n === S.P.length ? 2.2 : S.back)) { S.n = 0; for (const L of S.P) L.got = false; }
    const k = mover.size || 1; for (const L of S.P) { L.k = E.approach(L.k, L.got ? 0 : 1, dt * (L.got ? 6 : 2)); if (L.got || L.k < .5 || Math.hypot(mover.x - L.x, mover.y - L.y) > S.wide * k || Math.abs(mover.z - L.z) > S.tall * k) continue;
      L.got = true; S.n++; S.t = 0; const all = S.n === S.P.length, tall = MOV_tall(game.view), g = map.groundAt(L.x, L.y, 0, L.z + 4); sfx('pg_bloom', { pitch: BLOOM_UP[Math.min(S.n, BLOOM_UP.length) - 1] }); game.particles.ring(L.x, L.y, 2, all ? 26 : 12, '#ffe49a', .35, L.z + 15 * tall);
      for (let i = 0; i < 5; i++) game.particles.add({ kind: 'spark', x: L.x, y: L.y, z: L.z + 15 * tall, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 60, vz: 20 + Math.random() * 40, g: 120, max: .4, color: i % 2 ? '#fff6d0' : '#ffd060' });
      if (all) { S.all++; say(W('say.all_lights')); sfx('powerup'); } }
  }
}
/** the lights as they hang: a small star that turns, a little over where his feet would be, at the height of his chest as his figure is drawn */
function lightsDraw(r) {
  const cv = E.charView(r.view), up = cv.p(0, 0, 15), k = r.view.scale / 1.5;
  for (const S of LIT) for (const [i, L] of S.P.entries()) { if (!(L.k > .05) || !r.visible(L.x, L.y, L.z + 15, 14, 14, 20)) continue;
    r.queue(L.x, L.y, L.z, g => { const o = r.w(L.x, L.y, L.z), x = Math.round(o[0] + up[0]), y = Math.round(o[1] + up[1] + Math.sin(yt * 3 + i) * 1.2), u = Math.sin(yt * 4 + i * 1.7), a = Math.max(1, Math.round((3 + u) * k * L.k)), b = Math.max(1, Math.round((3 - u) * k * L.k)); r.glowDisc(g, x, y, 8 * k * L.k, '#ffd060', .16);
      px.line(g, x - b, y, x + b, y, '#ffd060'); px.line(g, x, y - a, x, y + a, '#ffe9a0'); px.rect(g, x - 1, y - 1, 3, 3, '#fff6d8'); px.dot(g, x, y, '#ffffff'); }, { bias: .01, noInfo: true }); }
}
// ---- what he goes round and what he rides: the bars and the long rail (own: this block's to draw)
const HIGH = [[246, 56, 100], [168, 56, 100]], FARBARS = [[970, 1824, 50], [1050, 1824, 50], [1130, 1824, 50]], LONGRAIL = { x: 796, y: 1844, z: 109, x2: 1006, y2: 1872, z2: 14, ride: true, own: true };
for (const [x, y, z] of [...HIGH, ...FARBARS]) RAILS.push({ x, y: y - 14, z, x2: x, y2: y + 14, z2: z, bar: true, own: true });
RAILS.push(LONGRAIL);
E.SHAPES.pgBarPost = { params: { h: 50 }, mats: { w: 'walnut', i: 'iron' }, make: ({ h }) => [['cyl', 'i', [0, 0, 0], 2.4, 1.6], ['cyl', 'w', [0, 0, 0], 1.6, h + 2], ['box', 'i', [0, 0, h - 2], [4.2, 3, 4.6]]] };   // a post of a bar's frame, an iron cap where the bar goes in
E.SHAPES.pgRailPost = { params: { h: 50 }, mats: { w: 'oak', i: 'iron' }, make: ({ h }) => [['cyl', 'i', [0, 0, 0], 2.6, 1.4], ['cyl', 'w', [0, 0, 0], 1.7, h - 2], ['box', 'i', [0, 0, h - 2.4], [5, 2.6, 1.6]]] };
/** a bar across his way: two posts and the bar between, at the height it has for his hands in every view (so his figure, which the engine draws on it, is) */
function barDraw(r, R, k = 0) {
  if (!r.visible(R.x, (R.y + R.y2) / 2, 0, 20, 30, R.z + 20)) return; const z0 = map.heightAt(R.x, R.y);
  for (const [y, s] of [[R.y, -1], [R.y2, 1]]) r.shape('pgBarPost', R.x, y + s * 1.4, 0, { params: { h: R.z }, charView: false, shadow: z0 >= 0 });
  r.queue(R.x, (R.y + R.y2) / 2, R.z, g => { const a = r.w(R.x, R.y, R.z), b = r.w(R.x, R.y2, R.z), m = r.w(R.x, (R.y + R.y2) / 2, R.z + k); for (const [w, c, d] of [[4, '#1c1a26', 0], [2, '#b8c2cc', 0], [1, '#f2f8ff', -1]]) { px.line(g, a[0], a[1] + d, m[0], m[1] + d, c, w); px.line(g, m[0], m[1] + d, b[0], b[1] + d, c, w); } }, { bias: .01 });
}
/** the long rail: an iron pipe on its posts, in pieces, each sorted where it is */
function railDraw(r, R) {
  const n = 14, P = t => [R.x + (R.x2 - R.x) * t, R.y + (R.y2 - R.y) * t, R.z + (R.z2 - R.z) * t];
  const on = PS.version === 'new' && mover && mover.onRail === R;   // (under his feet it is under him, also where he has one foot far ahead)
  for (let i = 0; i < n; i++) { const a = P(i / n), b = P((i + 1) / n), m = P((i + .5) / n), his = on && Math.hypot(m[0] - mover.x, m[1] - mover.y) < 26, q0 = his ? [mover.x, mover.y, mover.z] : [m[0], m[1], m[2] - 2]; if (r.visible(m[0], m[1], m[2], 20, 20, 20)) r.queue(...q0, g => { const p = r.w(...a), q = r.w(...b); px.line(g, p[0], p[1] + 1, q[0], q[1] + 1, '#1c1a26', 4); px.line(g, p[0], p[1], q[0], q[1], '#8d98a6', 2); px.line(g, p[0], p[1] - 1, q[0], q[1] - 1, '#eef4fa'); }, { bias: his ? -.4 : -.02 }); }
}
/* THE RUNNERS  A rack between the foot of the slide's hill and the rink (RACKS.runners): a board, a sledge and a pair of skates. A ladder up the hill's east flank, behind it, goes to the top (HILLADDER).
 *   board, sledge  taken, they go up on his back, and up a ladder and a ledge with him. The attack button throws the one he has under his feet, wherever he stands, and the same button has it back up; from there on the hill is what drives him (the engine's
 *                  underfoot: hero.underfoot). Met with a wall flat out he is off it and on the ground, the water has him off it too, and a thing he works or sits on
 *   skates         round his neck; on his feet by themselves as he comes onto the ice, and off as he leaves it. The attack button on them is a spin on the spot, faster as he draws his arms in
 * worn (a THINGS' field): it is on his back and not in his hands: they stay his own, and it is seen whatever they do, but for while it is under his feet (gone) */
const onSlide = m => !!m.underfoot, NOOK = [1116, 128], HILLADDER = { x: 1108, y: 40, h: 96, face: 0, own: true };
LADDERS.push(HILLADDER); ladderMade(HILLADDER.h);
RACKS.runners = { at: [...NOOK, 0], shape: 'pgRunnerRack', pegs: [[-11, 3.2, 1.6], [1, 3.2, 1.6], [12, 3, 13.4]] };
E.SHAPES.pgRunnerRack = { foot: [-18, -3, 18, 2.6], mats: { w: 'oak', d: 'walnut', i: 'iron' }, parts: [['mirror', 'x', ['box', 'd', [16.4, -.6, 0], [2.8, 3, 27]]], ['box', 'w', [0, -.6, 23.4], [35, 2, 2.6]], ['box', 'w', [0, .6, 0], [35, 5, 1.6]], ['box', 'i', [12, 1.4, 21], [6, 2.4, 1]]] };   // a rack: a sill to stand things on, a rail to lean them at, an iron to hang a pair by
E.SHAPES.pgBoardUp = { mats: { w: '#c8743a planks bw=3', d: '#5e3c26', s: 'gold' }, parts: [['prism', 'w', [0, 0, 0], [[-2.6, 2], [-1.6, .5], [1.6, .5], [2.6, 2], [2.6, 19], [1.6, 20.6], [-1.6, 20.6], [-2.6, 19]], 1.2, { axis: 'y' }], ['box', 'd', [0, .8, 5], [4.6, .6, 1.4]], ['box', 'd', [0, .8, 15], [4.6, .6, 1.4]], ['box', 's', [0, .9, 9.6], [2, .5, 2]]] };   // a board stood on its tail
E.SHAPES.pgSledgeUp = { mats: { w: 'birch', r: '#8a3a30', i: 'steel' }, parts: [['mirror', 'x', ['box', 'r', [3.4, .6, 0], [1.2, 2.4, 18.6]]], ['mirror', 'x', ['box', 'i', [3.4, 2, 0], [.8, .6, 19.4]]], ['row', 3, [0, 0, 5.4], ['box', 'w', [0, -.6, 1.6], [7.8, 1, 3.6]]], ['box', 'r', [0, -.2, 18], [7.8, 1.4, 1.2]]] };   // a sledge on its end, its runners to the front
E.SHAPES.pgSkates = { mats: { l: 'leather', i: 'steel', s: 'linen' }, parts: [['mirror', 'x', ['group', [2, .4, 0], [0, 0, 0], [['box', 'l', [0, 0, 2], [2.4, 3.6, 2]], ['box', 'l', [0, -.8, 4], [2.2, 2, 2.6]], ['box', 'i', [0, .4, .2], [.7, 5, 1.8]]]]], ['mirror', 'x', ['box', 's', [1.2, 0, 6.2], [.6, .6, 3], { rot: [0, -28, 0] }]]] };   // a pair of skates hung by their laces
/** where a thing on his back is drawn from: P(x, y, z): x to his right, y up his back, z out behind it, from between his shoulder blades */
const onBack = w => { const V = E.V3, J = w.rig.J, u = V.norm(V.sub(J.shC, J.hipC)), r0 = V.sub(J.shR, J.shL), r = V.norm(V.sub(r0, V.mul(u, V.dot(r0, u)))), a = [r[1] * u[2] - r[2] * u[1], r[2] * u[0] - r[0] * u[2], r[0] * u[1] - r[1] * u[0]], C = V.lerp(J.hipC, J.shC, .75); return (x, y, z) => w.Sp([0, 1, 2].map(i => C[i] + r[i] * x + u[i] * y - a[i] * z)); };
/** a flat thing on his back: its outline (points of onBack's), its colours; ribs: lines over it, [[x, y, x, y, colour, width], ...] */
const plateOnBack = (w, k, out, face, edge, z, ribs = []) => {
  const P = onBack(w), at = (x, y, e) => P(x * k, y * k, z + e), Q = out.map(p => at(p[0], p[1], .9)), B = out.map(p => at(p[0], p[1], 0)), m = Q.reduce((a, q) => a + q[2], 0) / Q.length; w.push(m, () => { px.poly(w.g, B, edge); px.poly(w.g, Q, edge); const c = Q.reduce((a, q) => [a[0] + q[0] / Q.length, a[1] + q[1] / Q.length], [0, 0]); px.poly(w.g, Q.map(q => [q[0] + Math.sign(c[0] - q[0]) * .7, q[1] + Math.sign(c[1] - q[1]) * .7]), face); for (const [x0, y0, x1, y1, col, W] of ribs) { const a = at(x0, y0, 1), b = at(x1, y1, 1); px.line(w.g, a[0], a[1], b[0], b[1], col, W || 1); } });
};
/** a thing he goes down a hill on: what it is (the engine's name of it), and the rest of a THINGS' block */
const runner = (id, peg, o) => { THINGS[id] = Object.assign({ rack: 'runners', peg, worn: true, howto: 2, using: m => onSlide(m) || (m.z > 24 && m.onGround && m.y < 60 && m.x > 940 && m.x < 1210), was: 0, gone: onSlide, free: m => onSlide(m) || (m.onGround && !m.underfoot && bladeFree()),
  press(m) { if (onSlide(m)) this.upAgain(m); else { if (blade.busy) blade.cancel(); m.underfoot = id; this.t = 0; say(W('say.on.' + id)); sfx('hnd_plank', { pitch: 1.2 }); game.particles.dust(m.x, m.y, m.z + 1, 5, { speed: 26 }); } },
  upAgain(m) { m.underfoot = null; say(W('say.off.' + id)); sfx('pickup'); },
  step(m, dt) {
    if (!onSlide(m)) return; this.t += dt; this.was = Math.max(Math.hypot(m.vx, m.vy), this.was - dt * 400); if (m.rideHit > 105) { const a = m.facing; m.underfoot = null; this.falls = (this.falls || 0) + 1; m.knock(a, { down: true, unblockable: true }); say(W('say.wiped_out')); sfx('hnd_body_wall'); game.shake(2.6); game.particles.dust(m.x, m.y, m.z + 4, 9, { speed: 44 }); return; }
    if (m.swimming || m.action || m.seated || m.downed || m.holding || m.hanging) { m.underfoot = null; return; }
    if (m.onGround && this.was > 70) { this.dust = (this.dust || 0) - dt * this.was; if (this.dust < 0) { this.dust = 11; const ice = m.grip < .5; game.particles.add({ kind: 'dust', x: m.x - m.vx * .03, y: m.y - m.vy * .03, z: m.z + 1, vx: (Math.random() - .5) * 20, vy: (Math.random() - .5) * 20, vz: 14, max: .4, size: 2, color: ice ? '#eaf8ff' : '#b8a888' }); } }
    if ((this.hiss = (this.hiss || 0) - dt) < 0 && m.onGround && this.was > 24) { this.hiss = .16; sfx('hnd_slide', { vol: E.clamp(this.was / 420, .06, .4), pitch: .9 + this.was / 500 }); }
  },
  quit(m) { if (onSlide(m)) m.underfoot = null; } }, o); };
runner('board', 0, { howto: 3, shape: 'pgBoardUp', grip: 12, hand(w, k) { plateOnBack(w, k, [[-2.6, -9], [-1.6, -10.4], [1.6, -10.4], [2.6, -9], [2.6, 8.4], [1.6, 9.8], [-1.6, 9.8], [-2.6, 8.4]], '#c8743a', '#5e3420', 2.2, [[-1.4, -8, -1.4, 8, '#e09a58'], [-2, -5, 2, -5, '#5e3c26', 2], [-2, 4.6, 2, 4.6, '#5e3c26', 2]]); },
  art: E.sprite(['.......oo', '......oOo', '.....oOb.', '....oOo..', '...oOo...', '..bOo....', '.oOo.....', 'oOo......', 'oo.......'], { o: '#8a4a24', O: '#d8844a', b: '#5e3c26' }) });
runner('sledge', 1, { shape: 'pgSledgeUp', grip: 12, hand(w, k) { plateOnBack(w, k, [[-3.8, -8], [3.8, -8], [3.8, 8.4], [-3.8, 8.4]], '#c49a62', '#5e3a22', 2.4, [[-3.4, -8.6, -3.4, 9.6, '#a8483a', 2], [3.4, -8.6, 3.4, 9.6, '#a8483a', 2], [-3, -3, 3, -3, '#8a6236'], [-3, 2.6, 3, 2.6, '#8a6236']]); },
  art: E.sprite(['.........', '..bbbbbb.', '..wwwwww.', 'r.r....r.', 'r.r....rr', '.rr....r.', '..iiiiiii', '.i.......', '.........'], { b: '#c49a62', w: '#8a6236', r: '#a8483a', i: '#b8c2cc' }) });
runner('skates', 2, { using: onSlide, shape: 'pgSkates', grip: 16, free: m => m.onGround && onSlide(m) || bladeFree(),
  press(m) { if (!onSlide(m)) { say(W('say.no_ice'), true); sfx('bump'); return; } if (this.spin > 0) return; this.spin = 1.15; this.a = 0; this.spun = (this.spun || 0) + 1; m.vx *= .25; m.vy *= .25; say(W('say.pirouette')); sfx('hnd_whoosh', { pitch: 1.3 }); },
  quit(m) { this.spin = 0; if (onSlide(m)) m.underfoot = null; },
  state(m) { return this.spin > 0 && onSlide(m) ? { facing: m.facing + this.a, skatePush: 0, skateLean: 0, skateBrake: 0 } : null; },
  hand(w, k) { const P = onBack(w), g = w.g; for (const s of [-1, 1]) { const a = P(s * 2.4 * k, 5, -4.2), b = P(s * 3 * k, .6, -4.6), c = P(s * 3 * k + 1.6, -.6, -5.4); w.push(b[2] + .2, () => { px.line(g, a[0], a[1], b[0], b[1], '#e8e0cc'); px.disc(g, b[0], b[1], 1.6 * w.u, '#6a4028'); px.line(g, b[0] - 1.4 * w.u, b[1] + 1.9 * w.u, c[0] + 1.2 * w.u, b[1] + 1.9 * w.u, '#dce8f1', 1); }); } },
  art: E.sprite(['..s...s..', '..s...s..', '.ll..ll..', '.ll..ll..', '.llll.lll', '.llll.lll', '.........', 'iiiiiiii.', '........i'], { s: '#e8e0cc', l: '#8a5236', i: '#c8d4e0' }) });
{ const D = THINGS.skates, step = D.step; D.step = function (m, dt, I) {   // (on the ice they are on his feet, off it round his neck)
  if (m.onGround && !m.action && !m.seated && !m.downed && !m.holding) { const ice = m.grip > 0 && m.grip <= GRIP.ice + .01; if (ice && !onSlide(m)) { m.underfoot = 'skates'; say(W('say.on.skates')); sfx('hnd_blade_out', { pitch: 1.4, vol: .6 }); } else if (!ice && onSlide(m)) { m.underfoot = null; this.spin = 0; say(W('say.off.skates')); sfx('hnd_blade_in', { pitch: 1.4, vol: .5 }); } }
  if (this.spin > 0) { this.spin -= dt; if (!onSlide(m) || !m.onGround) this.spin = 0; else { const u = 1 - this.spin / 1.15; this.a = Math.PI * 6 * (u * u * (3 - 2 * u)); if (Math.random() < .3) game.particles.add({ kind: 'bit', x: m.x, y: m.y, z: m.z + .6, vx: (Math.random() - .5) * 50, vy: (Math.random() - .5) * 50, vz: 16, g: 160, max: .35, size: 1, color: '#eaf8ff' }); } }
  step.call(this, m, dt, I); }; }
/* THE TOWER'S ROOM  Two cells side by side behind the old tower's south face, a floor halfway up it, no deeper than a cell, so that he is seen in it past the wall east of it: a loading door in the south face, shut by two leaves. A rope is tied over the edge above it (ROPE2: the ring it is tied to, and where it goes over). The use button at the ring
 * takes him down it, backward over the edge; the stick lets it run and takes it in, a jump press is a bound off the wall; and one made with the leaves before his feet is the kick that has him in through them (the engine's ropeKick, its kickedIn the step they
 * burst). In there hangs the rope of the tower's bell. The leaves hang in their place again a while after he has gone.
 *   What stands in for the wall and the roof there is solid shapes (the roof's slab is his floor up there, as good as the tower's own); with him inside, the slab, the lintel and the wall before him are drawn low, as a house's front is */
const ROPE2 = { x: 464, y: 112, z: 100, len: 91, ring: [464, 103] }, LOFT = { x: 464, x0: 448, x1: 480, y0: 96, y1: 112, z: 50, top: 88 }, STONE2 = '#4a3a5a bricks bw=8 bh=6', LEDGE2 = '#5f516e speck';
const inLoft = b => b.x > LOFT.x0 - 2 && b.x < LOFT.x1 + 2 && b.y > LOFT.y0 - 2 && b.y < LOFT.y1 + 1 && b.z > LOFT.z - 6 && b.z < 92;
E.SHAPES.pgLoftSlab = { params: { on: 1 }, mats: { t: LEDGE2, s: STONE2 }, make: ({ on }) => on ? [['box', 's', [0, 0, 0], [32, 16, 5.4]], ['box', 't', [0, 0, 5.4], [32, 16, .6]]] : [['box', 's', [0, -7.6, 0], [32, .8, 1]]] };   // the piece of the roof over the room
E.SHAPES.pgLoftJamb = { params: { h: 44 }, mats: { s: STONE2 }, make: ({ h }) => [['box', 's', [0, 0, 0], [6, 4, h]]] };
E.SHAPES.pgLoftLintel = { params: { on: 1 }, mats: { s: STONE2, w: 'walnut' }, make: ({ on }) => on ? [['box', 's', [0, 0, 1.6], [20, 4, 4.4]], ['box', 'w', [0, .6, 0], [20, 4, 1.8]]] : [['box', 'w', [0, .6, 0], [20, 1, .6]]] };
E.SHAPES.pgLeaves = { mats: { w: 'oak', d: 'walnut', i: 'iron' }, parts: [['mirror', 'x', ['box', 'w', [5, 0, 0], [9.6, 2, 38]]], ['mirror', 'x', ['box', 'd', [5, 1.1, 5], [9.2, .6, 2.4]]], ['mirror', 'x', ['box', 'd', [5, 1.1, 30], [9.2, .6, 2.4]]], ['mirror', 'x', ['box', 'i', [1.4, 1.6, 18], [1, .8, 4]]]] };   // the two leaves of the loading door
E.SHAPES.pgLoftSill = { mats: { w: 'walnut' }, parts: [['box', 'w', [0, 1, 0], [24, 5, 1.8]]] };
E.SHAPES.pgTieRing = { mats: { i: 'iron', w: 'oak' }, parts: [['box', 'i', [0, 0, 0], [5, 5, 1.2]], ['cyl', 'w', [0, 0, 1.2], 1.5, 7], ['cyl', 'i', [0, 0, 5.6], 2.3, 1.4]] };   // what the rope is tied to
E.SHAPES.pgBellPull = { params: { t: 0 }, mats: { r: '#d8b050 cloth', k: 'wool' }, make: ({ t }) => [['cyl', 'r', [0, 0, 19 - 5 * t], .5, 26 + 5 * t], ['ball', 'k', [0, 0, 18 - 5 * t], 1.5], ['cyl', 'k', [0, 0, 13.6 - 5 * t], 1.1, 3.4, { r2: .5 }]] };   // the bell's rope, a tassel at its end
newGround('ways', { c0: 1, r0: 1, c1: 84, r1: 36 }, { rows(fill) { fill(28, 6, 29, 6, '{'); }, enter() { LIT = []; companyNew(); } });   // (the first of these grounds: the lights and the company are made with it)
// down the tower on a rope, and in through its loading door
station('ways', 'rope', { spot: [464, 64, 100, Math.PI / 2], sign: [464, 100, 128, 3 * T], howto: 3,
  enter() {
    const K = LOFT, put = (id, x, y, z, params) => map.solid(id, x, y, z, Object.assign({ hides: false }, params ? { params } : null)); this.slab = put('pgLoftSlab', 464, 104, 94, { on: 1 }); this.lintel = put('pgLoftLintel', 464, 110, K.top, { on: 1 }); this.jambs = [451, 477].map(x => put('pgLoftJamb', x, 110, K.z, { h: 44 }));
    this.leaves = put('pgLeaves', 464, 110, K.z); this.shut = true; this.go = false; this.t = 0; this.in = 0; this.kicks = 0; this.rung = 0; this.pull = 0; this.low = false; this.ring = map.solid('pgTieRing', ...ROPE2.ring, 100); this.bell = { x: 473, y: 101, z: K.z, h: 20 };
    useHow.set(this.ring, { kind: 'fixture', range: 20, id: 'rope_down' }); useHow.set(this.bell, { kind: 'fixture', range: 18, id: 'ring_tower' });
  },
  reset(id) { if (id === 'rope') { this.leaf(true); this.t = 0; } },
  /** the leaves in their place, or gone from it */
  leaf(on) { if (on === this.shut) return; this.shut = on; const i = map.solids.indexOf(this.leaves); if (on && i < 0) map.solids.push(this.leaves); else if (!on && i >= 0) map.solids.splice(i, 1); map.version++; },
  usable(out, free) { if (!free) return; if (mover.z > 98 && Math.abs(mover.x - 464) < 40 && mover.y > 60 && mover.y < 112) out.push(this.ring); if (inLoft(mover)) out.push(this.bell); },
  use(t) {
    if (t === this.ring) { goDo(() => [464, 100], b => Math.hypot(b.x - 464, b.y - 100) < 9, () => { bladeStep(true); if (mover.ropeDown({ x: 464, y: 110, z: 100, len: ROPE2.len, out: [0, 1] })) { say(W('say.over_the_edge')); sfx('hnd_rope'); } else sfx('bump'); }); return true; }
    if (t !== this.bell) return false; const b = this.bell, at = () => [b.x, b.y, b.z + 19 - 5 * this.pull]; goDo(() => [b.x, b.y], q => Math.hypot(q.x - b.x, q.y - b.y) < 9 + 4 * (q.size || 1), () => { turnTo(b.x, b.y); if (!mover.reach(at, { on: { take: () => { this.pull = 1; this.rung++; this.dong = 2.4; sfx('pg_toll'); say(W('say.tower_bell')); game.shake(1.6); for (let i = 0; i < 3; i++) game.after(.02 + i * .34, () => game.particles.ring(464, 96, 6, 90 + 30 * i, '#fff0c0', .8, 106)); } } })) sfx('bump'); }); return true;
  },
  /** is the loading door before his feet, as he hangs on the rope */
  atDoor() { return !!mover.roping && Math.abs(mover.x - 464) < 9 && mover.z > LOFT.z - 6 && mover.z < LOFT.z + 17; },
  step(dt, I) {
    const m = mover, near = Math.hypot(m.x - 464, m.y - 112) < 130; if (this.atDoor() && this.shut && !this.go && I.pressed('jump')) { I.suppress('jump'); this.go = true; }   // (pressed with the door anywhere before him: his feet come level with its middle first)
    if (this.go) { if (!this.atDoor() || !this.shut) this.go = false; else { m.z = E.approach(m.z, LOFT.z + 2, dt * 80); if (Math.abs(m.z - LOFT.z - 2) < .3 && m.ropeKick()) { this.go = false; say(W('say.kick_in')); sfx('hnd_whoosh'); } } }
    this.pull = E.approach(this.pull, 0, dt * 1.6); this.in = E.approach(this.in, inLoft(m) ? 1 : 0, dt * 6); const low = inLoft(m); if (low !== this.low) { this.low = low; map.moveSolid(this.slab, undefined, undefined, undefined, { params: { on: low ? 0 : 1 } }); map.moveSolid(this.lintel, undefined, undefined, undefined, { params: { on: low ? 0 : 1 } }); }
    if (this.fly > 0) { this.fly -= dt; if (m.y < 107) { m.vy = Math.max(m.vy, -30); if (m.onGround) this.fly = 0; } }   // (in, and no further than the room is deep: he comes down on his feet in it, not against its wall)
    if (!this.shut && !near && (this.t += dt) > 3) this.leaf(true); if (near) this.t = 0;
  },
  after() {
    const m = mover; if (m.roping && !this.on) this.on = true; if (this.on && !m.roping) { this.on = false; if (m.onGround && m.z < 4) say(W('say.down_the_rope')); }
    if (!m.kickedIn || !m.roping || !this.shut) return; m.wall = null; Object.assign(m, { x: 464, vx: 0, vy: -130, vz: 26 }); this.fly = .4; this.leaf(false); this.kicks++; sfx('hnd_burst_wood'); game.shake(3); game.freeze(.05); const tall = MOV_tall(game.view);
    for (let i = 0; i < 18; i++) game.particles.add({ kind: 'bit', x: 455 + Math.random() * 18, y: 110, z: LOFT.z + 4 + Math.random() * 30, vx: (Math.random() - .5) * 90, vy: (i % 3 ? -1 : 1) * (20 + Math.random() * 90), vz: 10 + Math.random() * 70, g: 320, bounce: .3, drag: 1, max: .6 + Math.random() * .5, size: i % 4 ? 1 : 2, color: ['#8a5a36', '#c89c64', '#5e3c26'][i % 3] });
    game.particles.dust(464, 106, LOFT.z + 10, 8, { speed: 40 }); say(W('say.through_the_door')); if (tall) game.particles.ring(464, 112, 3, 20, '#ffe0a0', .25, LOFT.z + 16);
  },
  words(m) { flag(!!m.roping, 'roping', W('now.on_rope')); },
  draw(r) {
    const m = mover, R = m.roping && PS.version === 'new' ? m.roping : null, K = ROPE2; r.shape('pgLoftSill', 464, 113, LOFT.z - 1.6, { shadow: false, charView: false });
    if (this.low) r.shape('pgBellPull', this.bell.x, this.bell.y, LOFT.z, { params: { t: Math.round(this.pull * 4) / 4 }, shadow: false });
    const aside = 9 * this.in, top = [K.ring[0], K.ring[1], 106], lip = [K.x - aside, K.y + .6, 100.6], foot = [K.x - aside, K.y + 1.4, K.z - K.len], o = { color: '#d8b888', width: 1.5 * r.view.scale / 1.5 }; E.cord(r, top, lip, o);
    if (R) { const h = yrig.hand('R'); E.cord(r, lip, yrig, o); E.cord(r, yrig, [yrig, 'R'], o); if (h[2] > foot[2] + 4) E.cord(r, [yrig, 'R'], [h[0] * .3 + foot[0] * .7, Math.max(foot[1], h[1] - 2), Math.max(foot[2], h[2] - 26)], o); } else E.cord(r, lip, foot, Object.assign({ bias: .3 }, o));
    if (!this.shut) for (const s of [-1, 1]) r.shape('pgLeafSwung', 464 + s * 9.6, 109, LOFT.z, { facing: Math.PI / 2 + (s < 0 ? -1.7 : Math.PI + 1.7), shadow: false, charView: false, hides: false, bias: -.2 });
  },
  info() { return { shut: this.shut, kicks: this.kicks, rung: this.rung, in: this.low, door: LOFT, tie: ROPE2, at: this.atDoor() }; } });
E.SHAPES.pgLeafSwung = { mats: { w: 'oak', d: 'walnut' }, parts: [['box', 'w', [4.6, 0, 0], [9.2, 1.8, 26]], ['box', 'd', [4.6, 1, 5], [9, .6, 2.2]], ['box', 'w', [2.4, 0, 26], [4, 1.8, 9]]] };   // a leaf of it, kicked in: hung from its post, a piece gone
// two bars high over the pond, leapt at off the ledge's west end: about the one and on to the other, and from that a long way down into the water
station('ways', 'high_bars', { spot: [336, 56, 52, Math.PI], sign: [300, 58, 92, 4 * T], howto: 3,
  enter() { lights('high_bars', [[246, 56, 104], [207, 56, 106], [168, 56, 104], [126, 56, 106], [92, 56, 74], [72, 56, 34]], { wide: 15 }); },
  draw(r) { for (const R of RAILS) if (R.bar && R.x < 400) barDraw(r, R, barBend(R)); } });
/** how far a bar gives under him, by how fast he goes round it, at its middle */
const barBend = R => (PS.version === 'new' && mover && mover.onRail === R && mover.barTurn !== null ? -2.2 * Math.max(0, Math.cos(mover.barTurn)) - .6 : 0);
// the runners' corner
station('ways', 'runners', { spot: [NOOK[0], NOOK[1] + 38, 0, -Math.PI / 2], sign: [NOOK[0], NOOK[1] + 3, 40, 3 * T], howto: 3 });
/* ---- the gorge ---- */
/** a post of the long rail, so far along it (u: 0 to 1): [x, y, the floor there, how tall] */
const railFootAt = (u, R = LONGRAIL) => { const x = R.x + (R.x2 - R.x) * u, y = R.y + (R.y2 - R.y) * u, g = map.heightAt(x, y); return [x, y, g, Math.round(R.z + (R.z2 - R.z) * u - g - .6)]; };
// its ground: the bluff along the north, its high end round the corner to the south, the pool in that corner, the river east from it, a stone jetty across, the two rocks; and the floor of the court, south of it all
newGround('gorge', GORGE, {
  rows(fill) {
    fill(58, 106, 65, 107, ']'); fill(48, 106, 57, 107, '['); fill(48, 108, 50, 115, '[');   // the bluff: its low end, its high end, and that one's arm south
    fill(51, 108, 57, 111, '~'); fill(51, 112, 54, 115, '~'); fill(59, 112, 74, 115, '~'); fill(78, 112, 82, 115, '~');   // the pool; and the river, east from the point and the jetty
    fill(69, 105, 71, 107, '['); fill(78, 105, 80, 107, '[');            // the two rocks, further apart than any jump of his
    fill(75, 112, 77, 115, 'P'); fill(66, 104, 67, 111, '='); fill(68, 111, 82, 111, '=');   // the jetty, and the way in to it and on to the hook's post
    fill(COURT.c0, COURT.r0, COURT.c1, COURT.r1, '}'); fill(56, 121, 58, 122, '~'); fill(72, 121, 74, 122, '~');   // the court, with its two pools: under the low roof, and under the third jump
    fill(68, SHAFT.r0 - 1, 71, SHAFT.r1, '|'); fill(SHAFT.c0, SHAFT.r0, SHAFT.c1, SHAFT.r1, '}');   // and the shaft, open to the south
  },
  enter() { for (const u of [.52, 1]) { const [x, y, g, h] = railFootAt(u); map.solid('pgRailPost', x, y, g, { params: { h } }); } },   // (none in the pool, before the wall he runs along, and the first, up where he hops on, is in nobody's way)
  draw(r) { const [x, y, g, h] = railFootAt(0); r.shape('pgRailPost', x, y, g, { params: { h } }); railDraw(r, LONGRAIL); for (const R of RAILS) if (R.bar && R.x > 400) barDraw(r, R, barBend(R)); },
  info: () => ({ walls: WALLS, bars: FARBARS, rail: LONGRAIL, lights: Object.fromEntries(LIT.map(S => [S.id, { n: S.n, of: S.P.length, all: S.all, at: S.P.map(L => [L.x, L.y, L.z, L.got]) }])) })
});
gate('gorge', 'gorge', C(66.5), GORGE.r0 * T + 11);
// along the bluff's face over the pool, off it onto the one round the corner, and down on the south bank
station('gorge', 'wall_run', { spot: [990, 1740, 0, Math.PI], sign: [950, 1734, 60, 5 * T], howto: 4,
  enter() { lights('wall_run', [[908, 1734, 14], [886, 1734, 19], [864, 1735, 20], [842, 1757, 30], [823, 1786, 26], [822, 1812, 26], [822, 1838, 20]], { wide: 17, tall: 26, back: 5 }); this.n = 0; this.was = 0; },
  after() { const m = mover, w = m.wallRunning, W = m.wall; if (w && W !== this.W) { this.n = this.W && this.air < 1.2 ? this.n + 1 : 1; this.W = W; if (this.n === 2) { say(W2('say.wall_to_wall')); sfx('powerup', { vol: .5 }); } } this.air = w ? 0 : (this.air || 0) + 1 / 120; if (m.onGround || m.swimming) { this.W = null; this.n = 0; } },
  info() { return { n: this.n }; } });
const W2 = W;   // (the page's words, where a field of a body's is W)
station('gorge', 'two_steps', { spot: [1038, 1788, 0, -Math.PI / 2], sign: [1038, 1736, 62, 4 * T], howto: 2, enter() { lights('two_steps', [[1038, 1736, 28], [1038, 1734, 50], [1038, 1712, 88]], { wide: 26 }); } });
station('gorge', 'rail', { spot: [776, 1842, 96, .12], sign: [790, 1834, 132, 4 * T], howto: 3,
  enter() { const R = LONGRAIL, on = (u, up = 0) => [R.x + (R.x2 - R.x) * u, R.y + (R.y2 - R.y) * u, R.z + (R.z2 - R.z) * u + up]; lights('rail', [on(.12), on(.26), on(.4), on(.52, 18), on(.64, 26), on(.76, 22), on(.94), on(1.1, 2)], { wide: 16, back: 5 }); this.n = 0; },
  after(dt) { const m = mover, on = m.onRail === LONGRAIL; if (on && !this.on) { this.n++; sfx('hnd_blade_stone', { vol: .7 }); } this.on = on; if (!on) return; const v = Math.hypot(m.vx, m.vy); if ((this.hiss = (this.hiss || 0) - dt) < 0 && v > 20) { this.hiss = .12; sfx('hnd_slide', { vol: E.clamp(v / 380, .1, .6), pitch: .8 + v / 300 }); }
    if (v > 60 && Math.random() < v / 700) game.particles.add({ kind: 'spark', x: m.x - m.vx * .02, y: m.y, z: m.z + .5, vx: -m.vx * .2 + (Math.random() - .5) * 40, vy: (Math.random() - .5) * 40, vz: 20 + Math.random() * 40, g: 240, max: .3, color: Math.random() < .5 ? '#ffd060' : '#fff6d0' }); },
  words(m) { flag(m.onRail === LONGRAIL, 'on_rail', W('now.on_rail')); } });
station('gorge', 'far_bars', { spot: [898, 1824, 0, 0], sign: [934, 1808, 44, 3 * T], howto: 3,
  enter() { lights('far_bars', [[970, 1824, 56], [1010, 1824, 60], [1050, 1824, 56], [1090, 1824, 60], [1130, 1824, 56], [1172, 1824, 54], [1204, 1824, 26]], { wide: 15, back: 5 }); } });
/** the words for what he is at on these ways, for a run of them anywhere */
function wayWords(m) {
  const w = m.wall && m.wall.way; flag(w === 'run', 'wallRun', W('now.wall_run')); flag(w === 'up', 'wallUp', W('now.two_steps')); flag(w === 'slide', 'wallSlide', W('now.wall_slide')); flag(m.barTurn !== null, 'onBar', W('now.round_bar')); flag(!!m.prone, 'prone', W('now.on_belly'));
  const u = m.underfoot; flag(u === 'board' && Math.hypot(m.vx, m.vy) > 30, 'boards', W('now.on_board')); flag(u === 'sledge' && Math.hypot(m.vx, m.vy) > 30, 'sledges', W('now.on_sledge')); flag(u === 'skates' && Math.hypot(m.vx, m.vy) > 20, 'skates', W('now.on_skates'));
}
/* THE COURT  South of the river, nine bells, and each hangs where one jump of his alone will have it: that is each jump's reason, seen in the thing and not told. A jump reaches the first; a low roof over the water leaves room for the long one and no other; the
 * third of three in a run goes high enough over the pool; from the top of a plinth there is no room but to go over backward; before a wall, out of the turn; up a shaft from face to face; a pad that wants to be come down on hard; a paper hoop that takes
 * him stretched out flat; four chimes round him that want him whirling. A bell rung is lit; nine lit, and the court plays its tune, and then they are dark again.
 *   BELLS  { id: its station, at: [x, y, z: how high it hangs], spot, reach (its sign's), free: what hangs there is rung by its own rule (the pad, the hoop, the chimes) and not by being touched }
 *   courtRing(i, k): bell i struck, k as hard as a head at the top of a jump (1) */
const COURT = { c0: 52, r0: 118, c1: 83, r1: 123 }, SHAFT = { c0: 69, r0: 119, c1: 70, r1: 120, wall: 123 }, PLINTH = [944, 1904], HOOP = { x: 1262, y: 1926, z: 20, r: 12 }, PAD = { x: 1200, y: 1922, top: 96 }, CHIMES = { x: 1318, y: 1932, z: 50, r: 13 }, MARKS3 = [1026, 1081, 1144];
const BELLS = [
  { id: 'jump_up', at: [864, 1912, 57], spot: [864, 1950, 0, -Math.PI / 2] },
  { id: 'long_jump', at: [922, 1952, 41], spot: [848, 1952, 0, 0] },
  { id: 'back_flip', at: [944, 1922, 106], post: [15, 0], spot: [944, 1944, 0, -Math.PI / 2] },
  { id: 'side_flip', at: [1020, 1912, 83], spot: [992, 1912, 0, 0] },
  { id: 'three_jumps', at: [1178, 1956, 87], spot: [984, 1956, 0, 0], sign: [1022, 1960] },
  { id: 'wall_kick', at: [1120, 1918, 112], spot: [1120, 1962, 0, -Math.PI / 2] },
  { id: 'pound', at: [1200, 1898, 100], spot: [1200, 1956, 0, -Math.PI / 2], free: true },
  { id: 'hoop', at: [1262, 1920, 52], spot: [1262, 1972, 0, -Math.PI / 2], free: true },
  { id: 'spin_jump', at: [1318, 1932, 62], spot: [1318, 1968, 0, -Math.PI / 2], free: true }
];
const LOWROOF = [916, 934], shaftNear = (s, v) => v.fx * s > .3;   // (the low roof's two beams; and is that wall of the shaft, -1 the west one, between him in it and the camera)
const COURT_TUNE = [0, 2, 4, 7, 4, 7, 8, 7, 4, 2, 4, 0], COURT_UP = [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8, 2, 9 / 4], FLAG = { stones: ['#b9b09a', '#c3baa4', '#aea58f'], mortar: '#8a8270', hi: '#d2cab6', lo: '#9a917e', speck: '#a79e8a' }, PAINT = { a: '#e8dcb0', b: '#c8583a', c: '#4a7aa8' };
let court = null;   // the court as it stands: { bells: each { a: how far it hangs aside, w: how fast that goes, lit, n: how often rung }, all: how often the nine were, tune: seconds into it, or -1, puck, hoop, chimes }
/** the court's floor: pale flags, and what is painted on them: a ring under the first bell, three bars where the three jumps begin, two feet on the plinth's near side, a circle about the pad and one under the chimes */
function courtFloor(x, y) {
  const d = (p, q) => Math.hypot(x - p, y - q), on = (a, r, w = 1.4) => Math.abs(a - r) < w, far = x > MARKS3[0] - 6 && x < 1216 && Math.abs(y - 1956) < 13;
  if (on(d(864, 1912), 13)) return E.hex(PAINT.b); if (on(d(CHIMES.x, CHIMES.y), 17)) return E.hex(PAINT.c); if (on(d(PAD.x, PAD.y), 15)) return E.hex(PAINT.b);
  if (far && MARKS3.some(m => Math.abs(x - m) < 2.4)) return E.hex(PAINT.b); if (far && Math.abs(Math.abs(y - 1956) - 12) < 1 && x < 1152) return E.hex(PAINT.a); if (Math.abs(y - 1952) < 1 && x > 866 && x < 890) return E.hex(PAINT.a);
  return E.tex.flagstone(x, y, FLAG, 16);
}
E.SHAPES.pgPlinth = { mats: { s: 'sandstone', t: 'marble' }, parts: [['box', 's', [0, 0, 0], [20, 20, 18.4]], ['box', 't', [0, 0, 18.4], [21.4, 21.4, 1.6]]] };   // (twenty high: over what he vaults, so he stands on it)
E.SHAPES.pgStopWall = { mats: { s: 'sandstone', t: 'marble' }, parts: [['box', 's', [0, 0, 0], [7, 30, 38]], ['box', 't', [0, 0, 38], [8.4, 31.4, 2]]] };
E.SHAPES.pgTrellis = { params: { h: 84 }, mats: { w: 'birch', d: 'oak' }, make: ({ h }) => [...[-23, -8, 8, 23].map(y => ['box', 'd', [0, y, 0], [2, 2, h]]), ...Array.from({ length: Math.floor(h / 14) }, (_, i) => ['box', 'w', [0, 0, 7 + 14 * i], [1.4, 48, 1.4]]), ['box', 'd', [0, 0, h - 1.6], [3, 49, 1.8]]] };   // what is drawn of the shaft's near wall, as the camera looks: an open frame, so that he is seen behind it
E.SHAPES.pgPergolaTop = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [4, 36, 4]]] };   // the low roof's two beams, and the posts they lie on
E.SHAPES.pgPergolaPost = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [3, 3, 55]]] };
E.SHAPES.pgStriker = { params: { p: 0, lit: 0 }, mats: { w: 'walnut', b: '#c8583a', g: 'gold', c: 'linen', i: 'iron' }, make: ({ p, lit }) => [['box', 'i', [0, 0, 0], [14, 6, 3]], ['box', 'w', [0, 0, 3], [9, 3, 92]], ['box', 'c', [0, 1.6, 6], [3.4, .6, 86]], ...[22, 44, 66].map((z, i) => ['box', i > 1 ? 'b' : 'g', [3, 1.8, z], [2, .5, 1.6]]), ['box', 'b', [0, 2.2, 7 + p * 80], [6.4, 1.4, 4]], ['box', lit ? 'g' : 'w', [0, 0, 95], [11, 4, 1.8]]] };   // the high striker: a mast with a slot, and the block that is driven up it (p: how far up, 0 to 1)
E.SHAPES.pgPad = { params: { d: 0 }, mats: { b: '#c8583a planks bw=2', i: 'iron' }, make: ({ d }) => [['cyl', 'i', [0, 0, 0], 11, 1.4], ['cyl', 'b', [0, 0, 1.4], 9.4, 2.4 - 1.8 * d]] };
/** a bell struck: it swings, it sounds its own note, and it is lit; the ninth has the court play */
function courtRing(i, k = 1, way = 0) {
  const K = court, B = K.bells[i], S = BELLS[i], fresh = !B.lit; B.w += 7 * k * (way < 0 ? -1 : 1); B.n++; B.hush = .45; B.lit = 1; sfx('pg_bell', { pitch: COURT_UP[i] * .75 }); { const t = MOV_tall(game.view), [x, y, z] = S.at; game.particles.ring(x, y, 3, 18, '#ffe49a', .35, z - 30 + 30 * t); }
  const lit = K.bells.filter(b => b.lit).length; if (fresh && lit === BELLS.length) { K.all++; K.tune = 0; K.note = -1; } else if (fresh) say(W('say.bells', { n: lit, of: BELLS.length }));
}
/** is he at a bell: his head and his hands reach it as he goes by */
const atBell = (m, [x, y, z]) => { const s = m.size || 1; return Math.hypot(m.x - x, m.y - y) < 5 + 5.5 * s && z > m.z + 4 * s && z < m.z + 34 * s; };
function courtStep(dt) {
  const K = court, m = mover; K.bells.forEach((b, i) => {
    b.hush = Math.max(0, b.hush - dt); b.w += (-b.a * 70 - b.w * 1.5) * dt; b.a = E.clamp(b.a + b.w * dt, -1, 1); if (Math.abs(b.a) < .01 && Math.abs(b.w) < .05) b.a = b.w = 0;
    if (!BELLS[i].free && !b.hush && atBell(m, BELLS[i].at) && !m.swimming) courtRing(i, 1, m.vx || m.vy);
  });
  if (K.tune >= 0) { K.tune += dt; const n = Math.floor(K.tune / .17); if (n !== K.note && n < COURT_TUNE.length) { K.note = n; const i = COURT_TUNE[n]; sfx('pg_bell', { pitch: COURT_UP[i] * .75 }); K.bells[i].w += 5; K.bells[i].hop = 1; if (!n) { say(W('say.all_bells')); sfx('powerup', { vol: .5 }); } } if (K.tune > 3.6) { K.tune = -1; for (const b of K.bells) b.lit = 0; } }
  // the pad and its mast: what comes down on it drives the block up, a slam all the way
  const P = K.puck, on = Math.hypot(m.x - PAD.x, m.y - PAD.y) < 10 + (m.r || 5) * .5 && m.z < 6; P.d = E.approach(P.d, on && m.onGround ? 1 : 0, dt * 8);
  if (on && m.landed && P.v <= 0 && P.p < .06) { const hard = !!m.slammed; P.v = hard ? 2.42 : 1.35 + .5 * E.clamp(m.land || .3, 0, 1); P.hard = hard; sfx(hard ? 'hnd_body_wood' : 'hnd_plank', { pitch: hard ? .7 : 1 }); if (hard) { game.shake(2.4); game.particles.dust(PAD.x, PAD.y, 2, 10, { speed: 46 }); } }
  if (P.v || P.p) { P.v -= 2.7 * dt; P.p += P.v * dt; if (P.p >= 1 && P.v > 0) { P.p = 1; P.v = -.2; courtRing(6, 1.4); game.shake(1); } if (P.p <= 0) { P.p = 0; if (P.v < -.4) { P.v *= -.28; sfx('hnd_plank', { vol: .4, pitch: 1.3 }); } else { P.v = 0; if (!P.hard && P.told === undefined) P.told = 1; } } }
  // the paper hoop: whole, it is a drum's skin to whoever walks at it; a dive goes through
  const H = K.hoop, dy = m.y - HOOP.y, dives = m.trick === 'dive' || m.trick === 'slide'; if (!H.on && (H.t -= dt) <= 0 && Math.hypot(m.x - HOOP.x, dy) > 40) H.on = true;
  if (H.on && Math.abs(m.x - HOOP.x) < HOOP.r + 2) {
    if (dives && Math.abs(dy) < 7) { H.on = false; H.t = 4; H.n++; courtRing(7, 1.2); sfx('hnd_page', { pitch: .7, vol: 1.2 }); const t = MOV_tall(game.view); for (let i = 0; i < 22; i++) game.particles.add({ kind: 'bit', x: HOOP.x + (Math.random() - .5) * 20, y: HOOP.y, z: (HOOP.z + (Math.random() - .5) * 18) * (t > 1.5 ? 1.6 : 1), vx: (Math.random() - .5) * 90, vy: Math.sign(m.vy || -1) * (20 + Math.random() * 80), vz: 20 + Math.random() * 50, g: 90, drag: 2.4, max: .9 + Math.random() * .6, size: 1, color: ['#fff6e0', '#ffd8c0', '#e86a4a'][i % 3] }); }
    else if (!dives && Math.abs(dy) < 7 && m.z < 34) { const s = dy < 0 ? -1 : 1; m.y = HOOP.y + s * 7; if (m.vy * s < 0) { if (Math.abs(m.vy) > 30 && !(H.boing > 0)) { H.boing = .4; sfx('mus_drum', { vol: .7 }); } m.vy *= -.35; } }
  } H.boing = Math.max(0, H.boing - dt);
  // the chimes: a whirl in the air among them has all four
  const C = K.chimes; C.w += (-C.a * 60 - C.w * 1.1) * dt; C.a += C.w * dt; C.hush = Math.max(0, C.hush - dt); C.t = Math.max(0, C.t - dt); if (m.twirling && !m.onGround && !C.hush && Math.hypot(m.x - CHIMES.x, m.y - CHIMES.y) < 15 && m.z > 6) { C.hush = 1; C.w += 6; C.t = 1.4; courtRing(8, 1); for (let i = 1; i < 4; i++) game.after(i * .09, () => sfx('pg_bell', { pitch: [1.6, 2, 2.4][i - 1], vol: .7 })); }
}
/** a bell on its gallows, drawn by hand: the post and the arm from the ground up to where the bell is seen, which is over the head of whoever stands there as his figure is drawn, in every view */
function bellDraw(r, S, b) {
  const [x, y, z] = S.at; if (!r.visible(x, y, 0, 40, 40, z + 40)) return; const cv = E.charView(r.view), u = r.view.scale / 1.5, up = cv.p(0, 0, 30), seen = (dx, dy) => { const o = r.w(x + dx, y + dy, z - 30); return [o[0] + up[0], o[1] + up[1]]; }, [px0, py0] = S.post || [0, -13], foot = r.w(x + px0, y + py0, 0), top = seen(px0, py0), arm = seen(0, 1);
  if (S.id !== 'wall_kick' && S.id !== 'long_jump') r.queue(x + px0, y + py0, 0, g => { const X = Math.round(foot[0]), Y = Math.round(foot[1]), T0 = Math.round(top[1] - 11 * u); px.rect(g, X - 2, T0, 5, Y - T0, '#2a1c14'); px.rect(g, X - 1, T0, 3, Y - T0, '#7a5230'); px.rect(g, X - 1, T0, 1, Y - T0, '#a87844'); px.rect(g, X - 3, Y - 3, 7, 4, '#4a4a56'); px.line(g, X, T0 + 1, Math.round(arm[0]), Math.round(arm[1] - 10 * u), '#2a1c14', 4); px.line(g, X, T0 + 1, Math.round(arm[0]), Math.round(arm[1] - 10 * u), '#8a5e36', 2); });
  r.queue(x, y, z - 30, g => { const p = seen(0, 0), a = b.a, c = Math.cos(a), n = Math.sin(a), hx = p[0], hy = p[1] - 9 * u, P = (i, j) => [hx + (i * c - j * n) * u, hy + (i * n + j * c) * u], lit = b.lit, hi = lit ? '#fff2b8' : '#e8c878', mid = lit ? '#ffce54' : '#b88a3c', lo = lit ? '#d8923a' : '#7a5a2c';
    if (lit) r.glowDisc(g, hx, hy + 6 * u, 15 * u, '#ffd060', .28); const q = [[-1.6, 1], [1.6, 1], [3.4, 5], [4, 9.4], [5.6, 12], [-5.6, 12], [-4, 9.4], [-3.4, 5]].map(v => P(...v)); px.poly(g, q.map((v, i) => [v[0] + (i < 2 ? 0 : i < 5 ? 1 : i < 7 ? -1 : -1), v[1] + (i === 4 || i === 5 ? 1 : 0)]), '#2a1c14'); px.poly(g, q, mid); px.poly(g, [[-1.4, 1.4], [0, 1.4], [-1.2, 9.6], [-3.6, 9.6], [-3, 5]].map(v => P(...v)), hi); px.poly(g, [[1.8, 3], [3, 5.4], [3.8, 9.6], [2, 9.6]].map(v => P(...v)), lo);
    const k = P(0, 13.4), l = P(-5.4, 11.4), m = P(5.4, 11.4); px.line(g, l[0], l[1], m[0], m[1], lo); px.disc(g, k[0], k[1], 1.6 * u, '#4a3420'); const h = P(0, 0); px.line(g, h[0], h[1] - 2 * u, h[0], h[1] + u, '#4a4a56'); }, { bias: .02 });
}
/** the hoop in its frame, with its paper or the rags of it; and the four chimes on their wheel */
function hoopDraw(r) {
  const K = court.hoop, { x, y, z, r: R } = HOOP; if (!r.visible(x, y, 0, 40, 40, 60)) return; const cv = r.view.pitchDeg >= 70 ? E.charView(r.view) : r.view, S = (dx, dz) => { const o = r.w(x, y, 0), q = cv.p(dx, 0, dz); return [o[0] + q[0], o[1] + q[1]]; }, shake = K.boing > 0 ? Math.sin(K.boing * 60) * 1.4 * K.boing : 0;
  r.queue(x, y, 0, g => { const ring = k => Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return S(Math.cos(a) * (R + 2) * k, z + Math.sin(a) * (R + 2) * k); });
    for (const s of [-1, 1]) { const a = S(s * (R + 4), 0), b = S(s * (R + 4), z + 6), c = S(s * (R + 1), z + 2); px.line(g, a[0], a[1], b[0], b[1], '#2a1c14', 4); px.line(g, a[0], a[1], b[0], b[1], '#a87844', 2); px.line(g, b[0], b[1] + 3, c[0], c[1], '#7a5230', 2); }
    if (K.on) { px.blend(g, .93, 'normal', () => px.poly(g, ring(.96), '#fbf0d8')); const m = S(shake * 2, z); px.disc(g, m[0], m[1], 6.4 * r.view.scale / 1.5, '#e86a4a'); px.disc(g, m[0], m[1], 4 * r.view.scale / 1.5, '#fbf0d8'); px.disc(g, m[0], m[1], 1.8 * r.view.scale / 1.5, '#e86a4a'); }
    else { const q = ring(.98), i0 = ring(.62); for (let i = 0; i < 20; i += 1) if (E.hash2(i, 5) > .3) px.poly(g, [q[i], q[(i + 1) % 20], i0[(i + (E.hash2(i, 9) > .5 ? 1 : 0)) % 20]], i % 2 ? '#fbf0d8' : '#e8d8b8'); }
    const q = ring(1); for (const [w, c] of [[4, '#2a1c14'], [2, '#d85a3a']]) for (let i = 0; i < 20; i++) px.line(g, q[i][0], q[i][1], q[(i + 1) % 20][0], q[(i + 1) % 20][1], c, w); }, { bias: .01 });
}
function chimesDraw(r) {
  const K = court.chimes, { x, y, z, r: R } = CHIMES; if (!r.visible(x, y, 0, 40, 40, 90)) return; const cv = E.charView(r.view), up = cv.p(0, 0, 34), at = (dx, dy, dz) => { const o = r.w(x + dx, y + dy, 26), q = cv.p(0, 0, 10 + dz); return [o[0] + q[0], o[1] + q[1]]; }, foot = r.w(x, y - 22, 0), top = at(0, -22, 24), lit = court.bells[8].lit;
  r.queue(x, y - 22, 0, g => { const X = Math.round(foot[0]), Y = Math.round(foot[1]), T0 = Math.round(top[1]); px.rect(g, X - 2, T0, 5, Y - T0, '#2a1c14'); px.rect(g, X - 1, T0, 3, Y - T0, '#7a5230'); px.rect(g, X - 1, T0, 1, Y - T0, '#a87844'); px.rect(g, X - 3, Y - 3, 7, 4, '#4a4a56'); });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .6 + K.a * .8, dx = Math.cos(a) * R, dy = Math.sin(a) * R; r.queue(x + dx, y + dy, 26, g => { const sw = K.a * 5 * (i % 2 ? 1 : -1), p = at(dx, dy, 22), q = at(dx, dy, 14 - i * 2.4), c = at(0, 0, 25), h = top; px.line(g, h[0], h[1] + 1, c[0], c[1], '#5a3a22', 2); px.line(g, c[0], c[1], p[0], p[1], '#7a5230', 2); if (lit) r.glowDisc(g, q[0], q[1], 9, '#ffd060', .2); px.line(g, p[0], p[1], q[0] + sw * .3, q[1] - 4, '#d8ccb0'); px.line(g, q[0] + sw * .3, q[1] - 4, q[0] + sw, q[1] + 5, '#2a2a36', 4); px.line(g, q[0] + sw * .3, q[1] - 4, q[0] + sw, q[1] + 5, lit ? '#ffe49a' : ['#b8c4d0', '#c8d4e0', '#a8b4c4', '#d8e4ee'][i], 2); }, { bias: .01 }); }
}
for (const [i, B] of BELLS.entries()) station('gorge', B.id, Object.assign({ spot: B.spot, sign: [...(B.sign || [B.at[0], B.at[1] + 4]), B.at[2] + (B.id === 'hoop' ? 6 : 26), B.id === 'three_jumps' ? 4 * T : 3.2 * T], howto: B.id === 'jump_up' ? 1 : 2 }, i ? null : {
  enter() {
    court = { bells: BELLS.map(() => ({ a: 0, w: 0, lit: 0, n: 0, hush: 0 })), all: 0, tune: -1, note: -1, puck: { p: 0, v: 0, d: 0, hard: false }, hoop: { on: true, t: 0, n: 0, boing: 0 }, chimes: { a: 0, w: 0, hush: 0, t: 0 } };
    const own = { charView: false }; map.solid('pgPlinth', ...PLINTH, 0, own); map.solid('pgStopWall', 1063, 1912, 0, own); for (const x of LOWROOF) map.solid('pgPergolaTop', x, 1952, 54, { hides: false, charView: false });   // (all of it on the ground's own scale from straight above, as he is in the air)
  },
  step(dt) { courtStep(dt); }, busy: () => court.tune >= 0,
  draw(r) {
    BELLS.forEach((B, k) => { if (B.id !== 'hoop' && B.id !== 'spin_jump') bellDraw(r, B, court.bells[k]); }); hoopDraw(r); chimesDraw(r); for (const x of LOWROOF) for (const s of [-1, 1]) r.shape('pgPergolaPost', x, 1952 + s * 17.5, 0, { charView: false });
    for (const s of [-1, 1]) if (shaftNear(s, r.view)) r.shape('pgTrellis', 1120 + s * 17, 1912, 0, { charView: false, hides: false, shadow: false });
    r.shape('pgStriker', PAD.x, PAD.y - 22, 0, { params: { p: Math.round(court.puck.p * 40) / 40, lit: court.bells[6].lit }, charView: false }); r.shape('pgPad', PAD.x, PAD.y, 0, { params: { d: Math.round(court.puck.d * 3) / 3 }, shadow: false });
  },
  info: () => ({ bells: court.bells.map((b, k) => ({ id: BELLS[k].id, at: BELLS[k].at, lit: b.lit, n: b.n })), all: court.all, tune: court.tune, puck: Object.assign({}, court.puck), hoop: Object.assign({}, court.hoop) })
}));
/* THE HOOK  A hook on a line, off its post by the river's east end (RACKS.hooks). While it is his the attack button throws it at what lies the way he faces (or the way the mouse or the right stick aims), and a small mark shows beforehand what that would be. What comes of it is
 * the thing's own, not the player's to choose: a light thing comes to him, he goes to what will not come.
 *   hooks()  a hook of the grounds' and the stations' (THE SOUTH SIDE): what it can bite there, the same objects each time: { x, y, z: where it bites; by: 'yank' (jerked at, or torn to him), 'reel' (it draws him there), to: [x, y, z] (where he lands), other: the
 *            body it has, lump: that is a thing; bite(A), strike(A), end(A): what the ground makes of it (late: once his hands are his again); away(on): it stands on the map as a solid, which the hook would meet: off it for the throw, and back }. The pots and what else can be carried, the slimes, the straw men and the shieldman's shield are here (hookMarks)
 * At its station: a crate over the river, which comes across and bursts at his feet; a bell that he rings from the far bank with a jerk; and a ring on a gallows either side, which has him over the water, to and fro */
const HOOKLEN = 118, RINGS = [{ x: 1300, y: 1868, z: 47, to: [1300, 1886, 0], post: [11, 0] }, { x: 1322, y: 1780, z: 47, to: [1322, 1760, 0], post: [11, 0] }, { x: 952, y: 1722, z: 104, to: [952, 1712, 96], post: [9, 0], own: 'high' }], FARBELL = { x: 1338, y: 1872, z: 38 }, FARCRATE = [1266, 1876];
E.SHAPES.pgHookPost = { mats: { w: 'oak', d: 'walnut', i: 'iron' }, foot: [-5, -4, 5, 3], parts: [['box', 'd', [0, -1, 0], [8, 6, 2.4]], ['box', 'w', [0, -1.6, 2.4], [3.6, 3.6, 24]], ['box', 'd', [0, -1.6, 26.4], [6, 5, 1.6]], ['box', 'i', [0, 1, 20], [1, 4, 1]]] };
E.SHAPES.pgHookHung = { mats: { r: '#d8c49a cloth', i: 'steel' }, parts: [['ring', 10, 3.2, ['cyl', 'r', [0, 0, -5], .8, 1.6]], ['cyl', 'r', [0, 0, -3.4], .5, 4], ['box', 'i', [0, .8, -9.6], [1, 1, 4]], ['mirror', 'x', ['box', 'i', [1.7, .8, -9.4], [1, 1, 2.6], { rot: [0, -24, 0] }]]] };   // a coil of line over a peg, the hook under it
E.SHAPES.pgRingGallows = { params: { h: 47, px: 0, py: 11 }, mats: { w: 'oak', d: 'walnut', i: 'steel' }, make: ({ h, px, py }) => [['cyl', 'd', [px, py, 0], 2.8, 2], ['cyl', 'w', [px, py, 0], 1.8, h + 8], ['box', 'w', [px / 2, py / 2, h + 5], [Math.abs(px) + 4, Math.abs(py) + 2.4, 2.4]], ['cyl', 'i', [0, 0, h + 2.4], .5, 3], ['cyl', 'i', [0, 1, h - 1.4], 3.2, 1.6, { rot: [-90, 0, 0] }], ['cyl', '#2a2a36', [0, 1.9, h - 1.4], 1.9, .4, { rot: [-90, 0, 0] }]] };
E.SHAPES.pgKite = { mats: { f: '#33588f', t: '#e8c868', i: 'iron' }, parts: [['prism', 'f', [0, 0, 0], [[-4.2, 13], [0, 14.6], [4.2, 13], [4.2, 7], [0, 0], [-4.2, 7]], 1.4, { axis: 'y' }], ['box', 't', [0, .9, 1.8], [1.2, .5, 11.8]], ['box', 't', [0, .9, 8.6], [8, .5, 1.2]]] };
E.SHAPES.pgBellPost = { mats: { w: 'oak', d: 'walnut' }, parts: [['box', 'd', [0, 0, 0], [5, 5, 2]], ['box', 'w', [0, 0, 2], [2.6, 2.6, 50]]] };
E.SHAPES.pgBellBeam = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [25, 3, 3]]] };
RACKS.hooks = { at: [1352, 1748, 0], shape: 'pgHookPost', pegs: [[0, 2.8, 19.4]] };
/** the hook's own throw, while he is at it (the engine's action), or null */
const hooking = () => (mover && mover.action && !mover.action.done && mover.action.name === 'hook' ? mover.action : null);
const HELD = { x: 0, y: 0, z: 0 };   // (what the hook has bitten is held by the line: nothing else picks it up, and its own step leaves it alone)
/** a thing that comes to him, and into his hands or before his feet: a body of the yard's (o.b) */
const fetched = (b, o) => Object.assign({ b, other: b, lump: true, by: 'yank', get x() { return b.x; }, get y() { return b.y; }, get z() { return b.z + (b.h || 10) / 2; }, bite() { b.heldBy = HELD; b.thrown = null; HELD.z = map.groundAt(b.x, b.y, 0, b.z); }, end() { if (b.heldBy === HELD) b.heldBy = null; b.vx = b.vy = b.vz = 0; if (b.onGround !== undefined) b.onGround = false; } }, o);
let marks2 = new Map();   // (the hook's marks of the yard's own things, each made once)
const markOf = (b, make) => { let q = marks2.get(b); if (!q) marks2.set(b, q = make()); return q; };
/** all that the hook can bite just now */
function hookMarks() {
  const out = southAll('hooks'), own = m => m && !m.heldBy;
  for (const p of [...pots, ...carries, ...southAll('goods')]) if (own(p) && !(p.gone > 0) && !(p.mass > 1.5)) out.push(markOf(p, () => fetched(p, { late: true, end() { if (p.heldBy === HELD) p.heldBy = null; p.vx = p.vy = p.vz = 0; if (mover.take(p, 16)) say(W('say.fetched')); else p.onGround = false; } })));
  for (const s of slimes) if (own(s) && !(s.dead > 0)) out.push(markOf(s, () => fetched(s, { strike() { s.dizzy = 3; sfx('hit'); }, end() { if (s.heldBy === HELD) s.heldBy = null; s.vx = s.vy = 0; s.vz = 0; s.onGround = false; s.dizzy = 3; sfx('hnd_body_soft'); say(W('say.come_here')); } })));
  for (const S of ring.straw) out.push(markOf(S, () => ({ other: S, lump: true, by: 'reel', get x() { return S.x; }, get y() { return S.y; }, z: 16, end() { strawHit(S, mover.facing, 2.2); game.shake(1.6); sfx('hnd_body_soft'); } })));
  if (foe && !(foe.bare > 0) && !foeDown()) out.push(markOf(foe, () => ({ by: 'yank', get x() { return foe.m.x + Math.cos(foe.m.facing) * 6; }, get y() { return foe.m.y + Math.sin(foe.m.facing) * 6; }, z: 17, strike() { shieldTorn(); } })));
  return out;
}
/** the shieldman's shield torn off his arm: it goes over to who pulled, and lies there; he has none for a while, and nothing to stop a cut with */
function shieldTorn() {
  const F = foe, m = F.m; if (F.bare > 0) return; F.bare = 9; F.rig.o.off = null; F.sore = SHIELDMAN.sore; foeOpens('say.shield_gone', 2.4); sfx('hnd_guard_break', { pitch: .8 }); const a = Math.atan2(mover.y - m.y, mover.x - m.x), far = Math.max(12, Math.hypot(mover.x - m.x, mover.y - m.y) - 14);
  F.kite = { x: m.x + Math.cos(a) * 6, y: m.y + Math.sin(a) * 6, z: 12, vx: Math.cos(a) * far / .46, vy: Math.sin(a) * far / .46, vz: 74, a: 0, w: 14, t: 0 };
}
function kiteStep(dt) {
  const F = foe; if (!F) return; if (F.bare > 0 && (F.bare -= dt) <= 0) { F.bare = 0; F.rig.o.off = 'kite'; if (F.kite) game.particles.dust(F.kite.x, F.kite.y, 2, 6, { speed: 20 }); F.kite = null; sfx('hnd_blade_shield', { vol: .5 }); }
  const k = F.kite; if (!k) return; k.t += dt; if (k.z > 0 || k.vz > 0) { k.x += k.vx * dt; k.y += k.vy * dt; k.z += k.vz * dt; k.vz -= 380 * dt; k.a += k.w * dt; if (k.z <= 0) { k.z = 0; if (k.vz < -60) { k.vz *= -.3; k.vx *= .4; k.vy *= .4; k.w *= .5; sfx('hnd_blade_shield', { pitch: 1.3, vol: .7 }); } else { k.vz = k.vx = k.vy = k.w = 0; } } }
}
THINGS.hook = { rack: 'hooks', peg: 0, shape: 'pgHookHung', grip: 18, side: -1, does: ['hook'], aim2: null, tried: 0,
  then: null, take(m) { m.hookLen = HOOKLEN * Math.max(1, m.size || 1); }, quit() { this.aim2 = null; if (this.then) { const q = this.then; this.then = null; q.end(); } },
  /** what a throw would go for now: the nearest of what lies the way he aims */
  best(m) { const way = game.aimAngle(m, { since: game.input.clock - 2 }), a = way === null ? m.facing : way, k = Math.max(1, m.size || 1); let b = null, bd = 1e9; for (const q of hookMarks()) { const dx = q.x - m.x, dy = q.y - m.y, dz = q.z - m.z - 16, d = Math.hypot(dx, dy), off = Math.abs(E.angDiff(a, Math.atan2(dy, dx))); if (d < 20 * k || off > .75 || Math.hypot(d, dz) > HOOKLEN * k - 3) continue; const c = d * .5 + 70 * off; if (c < bd) { bd = c; b = q; } } return b; },
  press(m) {
    const q = this.best(m); this.tried++; blade.cancel(); gest = null; const at = q ? q.other || [q.x, q.y, q.z] : [m.x + Math.cos(m.facing) * 92, m.y + Math.sin(m.facing) * 92, m.z + 15], on = { throw: () => sfx('hnd_whoosh', { pitch: 1.25 }), back: () => { if (q) { sfx('bump'); if (q.away) q.away(false); } } };
    if (q) Object.assign(on, { bite: A => { sfx('hnd_blade_stone', { pitch: 1.5, vol: .6 }); if (q.bite) q.bite(A); }, strike: A => { sfx(q.by === 'reel' ? 'hnd_rope' : 'hnd_heave'); if (q.strike) q.strike(A); }, recover: A => { if (A.by === 'miss' || !q.end) return; if (q.late) this.then = q; else q.end(A); } });
    if (q && q.away) q.away(true);
    const A = m.hook(at, Object.assign({ by: q ? q.by : 'miss', on }, q && q.lump ? { lump: true } : null, q && q.to ? { to: q.to } : null)); if (!A) { sfx('bump'); return; } this.had = q; sfx('hnd_rope', { vol: .5, pitch: 1.3 });
  },
  step(m) { if (this.then && !hooking()) { const q = this.then; this.then = null; q.end(); }   // (into his hands, once they have let go of the line)
    this.aim2 = hooking() || m.action || !m.onGround ? null : this.best(m); },
  hand(w, k) { const J = w.rig.J, g = w.g, V = E.V3, h = J.handL, hip = V.lerp(J.hipL, J.hipC, -.35), P = (p, a, b, c) => w.Sp([p[0] + a, p[1] + b, p[2] + c]); if (w.rig.x !== undefined && hooking()) return;
    const c = P(hip, .6, -1.2, -1.4); w.push(c[2] + .3, () => { for (const [R, col] of [[3.2, '#8a7448'], [2.6, '#e0cc9c']]) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, b = (i + 1) / 12 * 6.283; px.line(g, c[0] + Math.cos(a) * R * .8 * w.u, c[1] + Math.sin(a) * R * w.u, c[0] + Math.cos(b) * R * .8 * w.u, c[1] + Math.sin(b) * R * w.u, col); } });
    const a = P(h, 0, 0, 0), b = P(h, .6, 0, -5 * k); w.push(a[2] + .2, () => { px.line(g, a[0], a[1], b[0], b[1], '#e0cc9c'); px.rect(g, b[0] - 1, b[1] - 1, 3, 3, '#2a3440'); px.rect(g, b[0] - 1, b[1] - 1, 2, 2, '#dce8f1'); px.dot(g, b[0] - 2, b[1], '#dce8f1'); px.dot(g, b[0] + 2, b[1] - 1, '#8a96a4'); }); },
  draw(r) {
    if (mover.hooked) E.drawHook(r, yrig, mover.hooked); const q = this.aim2; if (!q) return; const tall = MOV_tall(r.view), g0 = map.groundAt(q.x, q.y, 0, q.z), o = q.lump && q.other && q.other.x !== undefined ? r.w(q.x, q.y, g0 + (q.z - g0) * tall) : r.w(q.x, q.y, q.z), u = r.view.scale / 1.5, s = (7 + 1.4 * Math.sin(yt * 7)) * u;
    r.overlay(g => { for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = Math.round(o[0] + i * s), y = Math.round(o[1] + j * s); for (const [c, e] of [['#1c1a26', 1], ['#ffd84a', 0]]) { px.line(g, x, y + e, x - i * 4, y + e, c); px.line(g, x + e, y, x + e, y - j * 4, c); } } });
  },
  art: E.sprite(['....ss...', '...s..s..', '......s..', '.....s...', '.....s...', '.....s.i.', 'i....s..i', 'ii...i.ii', '.iiiii...'], { s: '#d8c49a', i: '#b8c6d4' }) };
station('gorge', 'hook', { spot: [1318, 1766, 0, .1], sign: [1346, 1752, 46, 4.5 * T], howto: 3,
  enter() {
    marks2 = new Map(); this.crate = { x: FARCRATE[0], y: FARCRATE[1], z: 0, r: 7, h: 14, home: FARCRATE, gone: 0, heldBy: null }; this.sol = map.solid('crate', ...FARCRATE, 0, { scale: 1.2 }); this.bell = { a: 0, w: 0, n: 0 }; this.over = 0; this.opened = 0;
    const K = this.crate; this.list = [Object.assign(fetched(K, { away: on => this.gone(on), bite: () => { K.heldBy = HELD; HELD.z = 0; }, end: () => { K.heldBy = null; K.gone = 6; this.opened++; sfx('hnd_burst_wood'); game.shake(2); say(W(hp.n < 3 ? 'say.crate_mends' : 'say.crate_open')); if (hp.n < 3) { hp.n = 3; hp.t = .8; } this.bits(K); } })),
      { x: FARBELL.x, y: FARBELL.y, z: FARBELL.z, by: 'yank', strike: () => { this.bell.w += 9; this.bell.n++; sfx('pg_toll', { pitch: 1.5 }); say(W('say.far_bell')); game.particles.ring(FARBELL.x, FARBELL.y, 4, 26, '#ffe49a', .4, FARBELL.z); } },
      ...RINGS.map(R => ({ x: R.x, y: R.y, z: R.z, by: 'reel', to: R.to, end: () => { this.over++; say(W('say.across')); sfx('land'); } }))];
  },
  /** the crate away from where it stands on the map, or there */
  gone(on) { const i = map.solids.indexOf(this.sol); if (on && i >= 0) map.solids.splice(i, 1); else if (!on && i < 0) map.solids.push(this.sol); map.version++; },
  bits(K) { for (let i = 0; i < 16; i++) game.particles.add({ kind: 'bit', x: K.x, y: K.y, z: 5, vx: (Math.random() - .5) * 130, vy: (Math.random() - .5) * 130, vz: 40 + Math.random() * 90, g: 320, bounce: .35, drag: 1.2, max: .8 + Math.random() * .5, size: i % 3 ? 1 : 2, color: ['#9a6a3a', '#c89c64', '#5e3c26'][i % 3] }); for (let i = 0; i < 6; i++) game.particles.add({ kind: 'bit', x: K.x, y: K.y, z: 6, vx: (Math.random() - .5) * 80, vy: (Math.random() - .5) * 80, vz: 60 + Math.random() * 60, g: 300, bounce: .5, drag: 1.4, max: 1.6, size: 2, color: i % 2 ? '#d23a2c' : '#e8583a' }); game.particles.dust(K.x, K.y, 2, 8, { speed: 34 }); },
  hooks() { return this.list.filter(q => q.b !== this.crate || !(this.crate.gone > 0 || this.crate.heldBy)); },
  step(dt) { const K = this.crate, B = this.bell; if (K.gone > 0 && (K.gone -= dt) <= 0) { Object.assign(K, { x: K.home[0], y: K.home[1], z: 0 }); this.gone(false); } B.w += (-B.a * 60 - B.w * 1.3) * dt; B.a += B.w * dt; if (Math.abs(B.a) < .01 && Math.abs(B.w) < .05) B.a = B.w = 0; if (!hooking()) { if (K.heldBy === HELD) { K.heldBy = null; K.gone = 2; } else if (!(K.gone > 0) && !map.solids.includes(this.sol)) this.gone(false); } },   // (a throw cut short: it is there again)
  draw(r) {
    for (const R of RINGS) r.shape('pgRingGallows', R.x, R.y, R.own ? 96 : 0, { params: { h: R.z - (R.own ? 96 : 0), px: R.post[0], py: R.post[1] }, charView: false });
    const K = this.crate; if (K.heldBy || !(K.gone > 0 || map.solids.includes(this.sol))) r.shape('crate', K.x, K.y, K.z, { scale: 1.2 }); const B = this.bell, F = FARBELL; if (!r.visible(F.x, F.y, 0, 30, 30, 60)) return; const c = r.view.pitchDeg >= 70 ? E.charView(r.view) : r.view, at = (x, z) => { const o = r.w(F.x, F.y, F.z), q = r.view.p(x, 0, z - F.z); return [o[0] + q[0], o[1] + q[1]]; };
    for (const s of [-1, 1]) r.shape('pgBellPost', F.x + s * 9, F.y, 0, { charView: false }); r.shape('pgBellBeam', F.x, F.y, 51, { charView: false, shadow: false }); bellDraw(r, { id: 'long_jump', at: [F.x, F.y, F.z] }, { a: B.a, lit: B.n && B.a ? 1 : 0 });
  },
  info() { return { crate: Object.assign({}, this.crate, { heldBy: !!this.crate.heldBy }), bell: Object.assign({ x: FARBELL.x, y: FARBELL.y }, this.bell), over: this.over, opened: this.opened, rings: RINGS, aim: THINGS.hook.aim2 ? [THINGS.hook.aim2.x, THINGS.hook.aim2.y, THINGS.hook.aim2.by] : null, by: hooking() ? hooking().by : null, shield: foe ? { bare: foe.bare || 0, kite: foe.kite ? [foe.kite.x, foe.kite.y, foe.kite.z] : null } : null }; } });
// ---- A10, friends: who is there to be helped, greeted, led and stood on (its words with A9's) ----
/* THE COMPANY (the engine's section 36, FRIENDS; docs/HANDOFF-HANDS.md, A10)  Four people with a body of their own (somebody: an E.Mover and its figure), and the villager at the bench:
 *   THE TRAVELLER  hurt, on the back lane north of the cottage (hurt_road): on his face, a hand up to whoever comes, and he crawls to him. The use button, tapped, gives him a hand up; held, takes him along: from his feet or his head over the shoulder, from his side in both
 *                  arms, and once he is on his feet, on the back. Then home: in at the cottage's doors, which are opened for them, to the bed. Over a shoulder his sword arm is free, and the road has a slime on it that will not let them by; with both his arms full he
 *                  has to hop over it. The traveller sleeps, and while nobody sees is out on the road again
 *   THE CHILD      lost, at the pond's east shore (lost_child). The use button takes her hand; she trots along beside him, he at a walk's ease; a jump or a blow lets go of her. In sight of the villager she lets go by herself, and runs to him
 *   THE LAD        before the two rocks in the gorge (leg_up). A leg up from him, and from the top a hand down to him; there he is thrown on over his friend's head to the other rock (throw_on), where he lets down the bridge. And he comes running to whoever lies
 *                  out of hearts, anywhere in the yard (fallen: THE BRIAR): the hero crawls on his elbows by the stick, a hand up as his friend is near, and is pulled up and whole again. A jump press gets him up sooner, by himself
 *   THE COOK       at the end of the kitchen's counter, two mugs before her (two_mugs)
 * GREETING  The gestures' wheel has a page for two (GREETS) whenever somebody he can greet is by him (greetable), and it opens there: a high five, a hug, a shake of the hand. greet(id, whom) plays it: both walk to their places, across the view, so that each is seen. The people of the
 *   fair and the street have ways of their own, and are left to them
 * Whoever is no person is nobody's friend here for want of hands: nothing is offered to him, and they wave. As in the game they stand or lie where they are */
const WHO = {
  traveller: { size: 1, outfit: 'tunic', hair: 'ponytail', sleeves: 'long', weapon: null, colors: { skin: '#d8a078', hair: '#6a4a2c', cloth: '#a8783a', pants: '#5a5040', boot: '#4a3020', belt: '#2a2018' } },
  child: { size: .62, outfit: 'tunic', hair: 'ponytail', sleeves: 'short', weapon: null, colors: { skin: '#eebc98', hair: '#c86a32', cloth: '#e0b83a', pants: '#8a5a7a', boot: '#6a4028', belt: '#b84a4a' } },
  lad: { size: 1.02, outfit: 'shirt', hair: 'spiky', sleeves: 'short', weapon: null, hat: { style: 'band', color: '#3f8a5a' }, colors: { skin: '#e0ae84', hair: '#4a3020', cloth: '#6f9ac0', pants: '#6a4a34', boot: '#3a2a20', belt: '#d8a040' } },
  cook: { size: .98, outfit: 'robe', hair: 'long', sleeves: 'long', weapon: null, hat: { style: 'cap', color: '#f2ece0' }, colors: { skin: '#e8bc98', hair: '#8a5a34', cloth: '#7a4a5a', belt: '#f2ece0', boot: '#4a3020' } }
};
/** somebody: { m: his body, rig, id, st: what he is about, t: seconds of it, home, says: a line over him, sayT, ctl: what his body is told this step } */
function somebody(id, x, y, facing, o) { const m = new E.Mover(Object.assign({ x, y, r: 5, walk: 42, run: 80, sprintSpeed: 118, accel: 420, analog: true, grab: false, falls: true, hitSides: true, vault: 0, size: WHO[id].size, landBySpeed: true, gapAssist: false, hopMax: 0 }, o)), rig = new E.Humanoid(Object.assign({ seed: 40 + id.length }, WHO[id])); m.facing = facing; m.rig = rig; const P = { id, m, rig, st: '', t: 0, home: [x, y, facing], says: null, sayT: 0, side: 0, sideT: 0, act: null }; rig.update(0, m.rigState()); return P; }
const told = (P, line, t = 2.2) => { P.says = line; P.sayT = t; }, turnsTo = (P, st) => { P.st = st; P.t = 0; }, apart = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), busyWith = P => !!(P.m.action && !P.m.action.done) || !!(P.act && !P.act.done);
/** the stick for somebody on his way to a point: straight at it, or round what stands in the way (the side he began by, for a while). pace: 0 to 1, of his run; near: how near is there */
function walksTo(P, x, y, pace = 1, near = 3) {
  const m = P.m, dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (d < near) return { move: [0, 0] }; let a = Math.atan2(dy, dx); const open = b => { const q = { x: m.x + Math.cos(b) * 9, y: m.y + Math.sin(b) * 9, z: m.z, r: m.r, h: m.h, step: m.step }, X = q.x, Y = q.y; map.collide(q); return Math.abs(q.x - X) + Math.abs(q.y - Y) < .01 && map.standable(X, Y, map.groundAt(X, Y, m.r * .8, m.z + 2), m.r * .8, m.step, 0); };
  if (!open(a)) { P.sideT = .8; for (const s of P.side ? [P.side, -P.side] : [1, -1]) { const q = [.4, .8, 1.2, 1.6, 2].find(q => open(a + s * q)); if (q !== undefined) { P.side = s; a += s * q; break; } } } else if (P.sideT <= 0) P.side = 0;
  const k = pace * Math.min(1, .25 + d / 20); return { move: [Math.cos(a) * k, Math.sin(a) * k] };
}
/** a step of somebody's body and figure. ctl: his stick; more: words of his state */
function bodyStep(P, dt, ctl, more) { const m = P.m; P.t += dt; P.sayT = Math.max(0, P.sayT - dt); P.sideT -= dt; m.update(dt, map, ctl || { move: [0, 0] }); if (m.inHazard) m.respawn(); P.rig.update(dt, m.rigState(Object.assign({ gait: true, frame: true, lookAt: apart(m, mover) < 90 && !P.blind ? mover : undefined }, more))); feel(P.rig, null); }
/** somebody drawn, and what he says over him (in another's hands or arms, neither shows through the other) */
function bodyDraw(r, P, z) { const m = P.m; if (!r.visible(m.x, m.y, m.z, 40, 40, 60)) return; const at = z === undefined ? m.z : z; if (!m.heldBy && !P.lift) r.shadow(m.x, m.y, 5 * m.size, .4, undefined, map.groundAt(m.x, m.y, m.r * .7, m.z + 1)); r.actor(m.x, m.y, at, (g, ox, oy) => P.rig.draw(g, ox, oy, r.view), m.heldBy || m.ledBy || busyWith(P) ? { xray: HERO_XRAY } : undefined); if (P.sayT > 0 && P.says) r.textAt(m.x, m.y, at + 40 * m.size, W(P.says), '#ffffff'); }
/** he is put where he belongs: at rest, and nothing begun */
function putAt(P, x, y, facing, z = 0) { const m = P.m; if (m.action && !m.action.done) m.action.cancel(); if (m.heldBy) { m.heldBy = null; } Object.assign(m, { x, y, z, vx: 0, vy: 0, vz: 0, facing, onGround: true, downed: false, lying: null, stun: 0, fallen: false, limp: 0, inHazard: false }); m.lastSafe = { x, y, z }; P.lift = 0; P.rig.snap && P.rig.snap(m.rigState()); }
/** is a place out of the picture, with a margin: where somebody may be put with nobody seeing */
const unseen = (x, y) => { const v = game.view, p = v.p(x - mover.x, y - mover.y, 0); return Math.abs(p[0]) > game.W / 2 + 40 || Math.abs(p[1]) > game.H / 2 + 60; };
/** the way that runs across the view, on the ground: two who meet along it are both seen */
const acrossView = () => { const g = game.view.screenDirToGround(1, 0); return Math.atan2(g[1], g[0]); };
let co = null;   // the company as it stands: { traveller, child, lad, cook, slime: the road's, hug: the villager's and the child's, bridge, pull: who holds the use button down, on what }

// ---- greeting: the wheel's page for two
const GREETS = [['five', 'highFive', { c: '#e8b890' }], ['hug', 'hug'], ['shake', 'handshake']];
Object.assign(THING_ART, (() => { const S = (rows, c) => E.sprite(rows, c), man = { o: '#e8b890', c: '#e8e0f8', a: '#c8983a', p: '#d8a078', s: '#ffd36a' }; return {
  five: S(['....s....', '...ccaa..', '.o.c.a.p.', '.occ.aap.', '..cc.aa..', '..c...a..', '..c...a..', '.c.c.a.a.', '.c.c.a.a.'], man), hug: S(['.........', '..oo.pp..', '..oo.pp..', '..ccaaa..', '.cccaaaa.', '..aaccc..', '...c.a...', '..cc.aa..', '..cc.aa..'], man), shake: S(['.o.....p.', '.o.....p.', '.cc...aa.', 'c.cc.aa.a', '.c..co..a', '.c.....a.', '.c.....a.', 'c.c...a.a', 'c.c...a.a'], man) }; })());
/** whom he can greet from where he stands: the nearest of the company on his feet with nothing to do, or the villager; or null */
function greetable() {
  if (!co || PS.version !== 'new' || !person(yrig) || !mover.onGround || mover.holding || mover.leading) return null; const free = P => ['', 'waits', 'up', 'host', 'over', 'top', 'home', 'helped'].includes(P.st) && !busyWith(P) && !P.m.fallen && !P.m.downed;
  const L = [co.traveller, co.child, co.lad, co.cook].filter(free).map(P => P.m); if (!co.hug && !handing && !vill.has) L.push(vill); return L.filter(b => Math.abs((b.z || 0) - mover.z) < 6 && apart(b, mover) < 40 + 6 * Math.max(1, mover.size || 1)).sort((a, b) => apart(a, mover) - apart(b, mover))[0] || null;
}
/** one of the three with somebody: true when they have begun */
function greet(id, whom = greetable()) {
  const G = GREETS.find(q => q[0] === id); if (!G || !whom || mover.action || !bladeFree()) { sfx('bump'); if (G && !whom) say(W('say.nobody_near'), true); return false; }
  if (blade.busy) blade.cancel(); gestQuit(); gest = null; bladeStep(true); const at = whom === vill ? [(mover.x + whom.x * 3) / 4, (mover.y + whom.y * 3) / 4] : undefined;   // (nearer to the villager: he has his place)
  const A = E.together(mover, whom, G[1], { along: acrossView(), at, map, on: id === 'five' ? { clap: () => { sfx('hnd_clap'); game.shake(.8); const p = yrig.hand('R'); if (p) game.particles.sparks(p[0], p[1], seenZ(p[0], p[1], p[2]), 8, null, { color: '#ffe49a' }); say(W('say.five')); } } : id === 'hug' ? { hold: () => { sfx('hnd_body_soft', { vol: .5, pitch: 1.4 }); say(W('say.hug')); hearts(mover, whom); } } : { shake: () => { sfx('hnd_grip'); say(W('say.shake')); } } });
  if (!A) { sfx('bump'); return false; } co.with = { A, whom }; withHim([co.traveller, co.child, co.lad, co.cook].find(P => P.m === whom), A); if (whom === vill && vill.rig.clips) vill.rig.clips.stop(.12); return true;
}
/** two small hearts that go up between two */
const hearts = (a, b) => { for (let i = 0; i < 4; i++) co.hearts.push({ x: (a.x + b.x) / 2 + (i - 1.5) * 3, y: (a.y + b.y) / 2, z: 30 + 3 * i, t: -.12 * i, s: i % 2 ? 1 : -1 }); };
const HEART = E.sprite(['.rr.rr.', 'rppprrr', 'rprrrrr', '.rrrrr.', '..rrr..', '...r...'], { r: '#e84a5a', p: '#ffb0b8' });

// ---- the hurt traveller, and the way home
const ROADSIDE = [500, 930, Math.PI], BEDSIDE = { x: 518, y: 1006, z: 8, foot: [518, 1031], side: [497, 1007] };
/** which way he would be taken along from where the hero stands: 'shoulder' from his feet or his head, 'arms' from his side, 'back' when he is up */
/** somebody is the other of a pair that a body plays: he is busy until it is over (busyWith), and so is the hero, whose hands it has (pairHas) */
function withHim(P, A) { if (P) P.act = A || null; return A; }
const pairHas = () => !!(co && co.held && !co.held.done && !co.held.parted);
const howTaken = P => { if (P.st === 'up') return 'back'; const m = P.m, a = Math.atan2(mover.y - m.y, mover.x - m.x) - m.facing; return Math.abs(Math.sin(a)) > .72 ? 'arms' : 'shoulder'; };
/** is he carried by the hero: how, or '' */
const borneBy = P => (mover && mover.holding === P.m ? P.m.carry : '');
/** over one shoulder: his other arm is his own, to strike with */
const oneArm = () => !!mover && !!co && !mover.lifting && borneBy(co.traveller) === 'shoulder';
const nearBed = () => mover.x > BEDSIDE.x - 40 && mover.x < BEDSIDE.x + 34 && mover.y > 994 && mover.y < 1052 && inCells({ c0: 22, r0: 62, c1: 32, r1: 70 }, mover);
/** the company made anew, as the yard is (by the first of these grounds to be entered) */
function companyNew() {
    co = { hearts: [], zs: [], with: null, held: null, call: null, pull: null, hug: null, traveller: somebody('traveller', ...ROADSIDE), child: somebody('child', 250, 140, Math.PI), lad: somebody('lad', 1116, 1752, Math.PI / 2), cook: somebody('cook', 201, 1112, Math.PI), slime: Object.assign(new E.Body({ x: 380, y: 950, r: 6, gravity: 700, friction: 5 }), { h: 12, home: [380, 950], hop: .5, dead: 0, dizzy: 0, on: false, blob: new E.Blob(SLIME), cuts: 0 }), saved: 0, bed: cs.bed.on, crank: null, bridge: null };
    co.traveller.m.carry = 'shoulder'; turnsTo(co.traveller, 'lies'); turnsTo(co.child, 'lost'); turnsTo(co.lad, 'waits'); turnsTo(co.cook, 'host');
}
newGround('company', { c0: 2, r0: 56, c1: 41, r1: 78 }, { people: () => (co ? [co.traveller, co.cook].filter(P => !P.m.heldBy).map(P => P.m) : [])
});
station('company', 'hurt_road', { spot: [558, 926, 0, Math.PI], sign: [512, 912, 42, 5 * T], howto: 4,
  reset(id) { const P = co.traveller, S = co.slime; co.pull = null; if (P.m.heldBy && P.m.heldBy !== mover) P.m.heldBy = null; if (id === 'hurt_road') { putAt(P, ...ROADSIDE); turnsTo(P, 'lies'); Object.assign(S, { on: false, dead: 0 }); } else if (P.st === 'borne') { P.m.heldBy = null; putAt(P, P.m.x, P.m.y, P.m.facing); turnsTo(P, 'lies'); } },
  busy: () => !!borneBy(co.traveller) || co.traveller.st === 'taken',
  usable(out, free, full) { const P = co.traveller; if (free && ['lies', 'up'].includes(P.st) && !busyWith(P) && apart(P.m, mover) < 60) out.push(P.m); if (full && borneBy(P)) { if (nearBed()) out.push(co.bed); } },
  use(t) {
    const P = co.traveller; if (t === co.bed && borneBy(P)) { this.lay(); return true; } if (t !== P.m) return false; co.pull = { t: 0, how: howTaken(P), P }; return true;   // (tapped or held: the step says which)
  },
  /** he is taken along: how */
  take(how) { const P = co.traveller, m = P.m; m.carry = how; const go = () => { bladeStep(true); mover.shoulderSide = undefined; m.fallen = m.fallen ? mover : false; if (mover.take(m, 34)) { withHim(P, mover.action); turnsTo(P, 'taken'); sfx('hnd_heave', { vol: .7 }); say(W('say.takes.' + how)); told(P, 'folk.taken'); } else sfx('bump'); }; goDo(() => [m.x, m.y], b => Math.hypot(m.x - b.x, m.y - b.y) < 26 + 5 * (b.size || 1), go, 1.6); },
  /** a hand up */
  help() { const P = co.traveller, m = P.m; goDo(() => [m.x, m.y], b => Math.hypot(m.x - b.x, m.y - b.y) < 22 + 5 * (b.size || 1), () => { bladeStep(true); if (withHim(P, mover.play('helpUp', { other: m, map, on: { clasp: () => sfx('hnd_grip'), pull: () => sfx('hnd_heave', { vol: .6 }) } }))) { turnsTo(P, 'helped'); say(W('say.hand_up')); } else sfx('bump'); }, 1.6); },
  /** laid in the bed, from whichever side he is held */
  lay() {
    const P = co.traveller, how = borneBy(P), B = BEDSIDE, to = how === 'arms' ? B.side : B.foot, face = how === 'arms' ? 0 : -Math.PI / 2;
    goDo(() => to, b => Math.hypot(b.x - to[0], b.y - to[1]) < 4, () => { mover.facing = face; mover.vx = mover.vy = 0; if (!mover.putDown()) { sfx('bump'); return; } withHim(P, mover.action); P.laid = { how, k: 0, x: 0, y: 0 }; turnsTo(P, 'laid'); sfx('hnd_kneel'); }, 2.2);
  },
  step(dt, I) {
    const P = co.traveller, Q = co.pull; if (Q) { if (!Q.P || mover.action || mover.holding || !mover.onGround) co.pull = null; else { Q.t += dt; if (Q.t > .26) { co.pull = null; this.take(howTaken(P)); } else if (!I.down('interact')) { co.pull = null; if (P.st === 'up') this.take('back'); else this.help(); } } }
    slimeRoad(dt); for (const F of [cs && cs.door, cs && cs.inner]) if (F && borneBy(P) && Math.hypot(F.x - mover.x, F.y - mover.y) < 60 && F.to < .5 && !F.user) { F.work({ to: 1 }); F.held4 = true; sfx('bump', { vol: .5 }); }   // (he has no hand for a door: his shoulder has it open)
  },
  still(dt) { bodyStep(co.traveller, dt); bodyStep(co.cook, dt); },
  after(dt, I) {
    const P = co.traveller, m = P.m, d = apart(m, mover), how = borneBy(P); let ctl = null, more = null; if (how && P.st !== 'borne') { turnsTo(P, 'borne'); co.rode = 0; } if (P.st === 'borne' && !how && !busyWith(P) && !(mover.action && !mover.action.done)) { turnsTo(P, m.fallen || m.downed ? 'lies' : 'up'); m.limp = m.fallen || m.downed ? 0 : 1; }
    if (P.st === 'lies') { if (!m.fallen && !m.downed) m.fallen = mover; if (m.fallen && m.fallen !== mover) m.fallen = mover; ctl = d < 120 && person(yrig) ? undefined : { move: [0, 0] }; if (P.t > 3 && d < 130 && !(P.sayT > 0)) { P.t = 0; told(P, 'folk.help'); } if (m.y > 962 || m.y < 912) ctl = { move: [0, 0] }; }
    else if (P.st === 'taken' && !(mover.action && !mover.action.done) && !how) turnsTo(P, m.fallen || m.downed ? 'lies' : 'up');
    else if (P.st === 'helped' && !busyWith(P) && P.t > .5) { turnsTo(P, 'up'); m.fallen = false; m.limp = 1; told(P, 'folk.my_leg', 3); }
    else if (P.st === 'up') { m.limp = 1; more = { lookAt: mover }; ctl = d > 34 && d < 140 && P.t < 9 ? walksTo(P, mover.x, mover.y, .22, 24) : { move: [0, 0] }; if (P.t > 11 && !busyWith(P)) { turnsTo(P, 'lies'); m.limp = 0; m.fallen = mover; told(P, 'folk.cannot'); } }
    else if (P.st === 'laid') { const L = P.laid, A = mover.action && !mover.action.done ? mover.action : null, c = A && A.name === 'layDown' ? A.u : 1, B = BEDSIDE; if (L.how === 'back' && !A) { m.fallen = false; turnsTo(P, 'to_bed'); } else if (L.how !== 'back') { L.k = E.approach(L.k, c > .28 ? 1 : 0, dt * 2.6); const k = ease(L.k); P.lift = k; L.x = (B.x - m.x) * k; L.y = (B.y - m.y) * k; more = { x: m.x + L.x, y: m.y + L.y, z: m.z + B.z * k }; if (!A && L.k >= 1) this.asleep(P); } }
    else if (P.st === 'to_bed') { const q = [BEDSIDE.x - 20, BEDSIDE.y + 8]; ctl = walksTo(P, q[0], q[1], .35, 5); if (Math.hypot(m.x - q[0], m.y - q[1]) < 6 || P.t > 3) this.asleep(P); }
    else if (P.st === 'asleep') { if (P.t > 6 && unseen(m.x, m.y) && unseen(ROADSIDE[0], ROADSIDE[1])) { putAt(P, ...ROADSIDE); turnsTo(P, 'lies'); } if (Math.floor(P.t / 1.3) !== Math.floor((P.t - dt) / 1.3) && d < 140) co.zs.push({ x: BEDSIDE.x + 3, y: BEDSIDE.y - 10, z: 16, t: 0 }); }
    if (P.st === 'asleep') { P.t += dt; P.rig.update(dt, { x: BEDSIDE.x, y: BEDSIDE.y, z: BEDSIDE.z, vx: 0, vy: 0, facing: Math.PI / 2, down: 1, lie: 'back', frame: true }); } else bodyStep(P, dt, ctl, Object.assign(more || {}, m.heldBy ? null : null));
    const C = co.cook, cd = apart(C.m, mover); if (!busyWith(C)) C.m.facing = E.approachAng(C.m.facing, cd < 70 ? Math.atan2(mover.y - C.m.y, mover.x - C.m.x) : Math.PI, dt * 5); if (cd < 60 && !C.met) { C.met = true; told(C, 'folk.cook'); } if (cd > 160) C.met = false; { const h = C.home, off = Math.hypot(C.m.x - h[0], C.m.y - h[1]); bodyStep(C, dt, !busyWith(C) && off > 3 ? walksTo(C, h[0], h[1], .5, 2) : null, busyWith(C) || off > 6 ? null : { pose: 'hips' }); }
    for (const z of co.zs) z.t += dt; co.zs = co.zs.filter(z => z.t < 1.9);
  },
  /** he lies in the bed, and it is well */
  asleep(P) { turnsTo(P, 'asleep'); P.lift = 1; Object.assign(P.m, { x: BEDSIDE.x, y: BEDSIDE.y, z: BEDSIDE.z, vx: 0, vy: 0, fallen: false, downed: false, lying: null, limp: 0 }); co.saved++; say(W('say.home_safe')); sfx('powerup'); told(P, 'folk.sleep'); hearts(P.m, P.m); for (const F of [cs.door, cs.inner]) if (F.held4) F.held4 = false; },
  words(m) { const P = co.traveller, how = borneBy(P); flag(!!how, 'bears', how ? W('now.bears.' + how) : ''); },
  draw(r) {
    const P = co.traveller, m = P.m; if (P.st === 'asleep') { r.actor(BEDSIDE.x, BEDSIDE.y, BEDSIDE.z, (g, ox, oy) => P.rig.draw(g, ox, oy, r.view), { bias: 3 }); if (P.sayT > 0) r.textAt(BEDSIDE.x, BEDSIDE.y, 34, W(P.says), '#ffffff'); }
    else if (P.st === 'laid' && P.laid.k > 0) r.actor(m.x + P.laid.x, m.y + P.laid.y, m.z + BEDSIDE.z * ease(P.laid.k), (g, ox, oy) => P.rig.draw(g, ox, oy, r.view), { bias: 3 * P.laid.k }); else bodyDraw(r, P); bodyDraw(r, co.cook);
    const S = co.slime; if (S.on && !(S.dead > 0) && PS.version === 'new') { r.shadow(S.x, S.y, 6, .4, undefined, 0); r.actor(S.x, S.y, S.z, (g, ox, oy) => S.blob.draw(g, ox, oy, r.view)); }
    for (const [x, y] of MUGS) if (!(mugging() && co.with.A.u > .12)) r.shape('pgMug', x, y, 14 * MOV_tall(r.view), { shadow: false }); for (const z of co.zs) r.textAt(z.x + 3 * Math.sin(z.t * 4), z.y, z.z + 12 * z.t, 'Z', z.t < 1.2 ? '#cfe4ff' : '#8aa8c8');   // (not words: a sleeper's sign)
  },
  info() { const P = co.traveller, S = co.slime; return { st: P.st, x: P.m.x, y: P.m.y, z: P.m.z, how: borneBy(P), takes: howTaken(P), saved: co.saved, fallen: !!P.m.fallen, slime: { on: S.on, x: S.x, y: S.y, dead: S.dead, cuts: S.cuts }, bed: BEDSIDE }; } });
/** the slime of the road: it comes out of the grass as they go by, hops at them, and is cut down with the arm he has free, or jumped over */
function slimeRoad(dt) {
  const S = co.slime, P = co.traveller, how = borneBy(P); if (S.dead > 0) { S.dead -= dt; if (S.dead <= 0) S.on = false; return; }
  if (!S.on) { if (how && mover.y < 960 && mover.y > 900 && mover.x < 470 && mover.x > 330 && !S.met) { S.met = true; S.on = true; Object.assign(S, { x: Math.max(296, mover.x - 82), y: 940, z: 0, vx: 0, vy: 0, vz: 0, hop: .3, dizzy: 0 }); sfx('pg_splat', { vol: .5 }); game.particles.dust(S.x, S.y, 2, 6, { speed: 30 }); say(W('say.slime')); told(P, 'folk.look_out'); } if (!how) S.met = false; return; }
  S.dizzy = Math.max(0, S.dizzy - dt); S.hop -= dt; const a = Math.atan2(mover.y - S.y, mover.x - S.x), d = apart(S, mover); if (d > 200) { S.on = false; return; } if (S.hop <= 0 && S.onGround && !S.dizzy) { S.vx = Math.cos(a) * 58; S.vy = Math.sin(a) * 58; S.jump(160); S.hop = .75; sfx('jump', { vol: .25, pitch: .7 }); }
  S.update(dt, map); S.blob.update(dt, { walk: S.onGround ? 0 : 1, squash: S.landed ? -.4 : 0, squint: S.dizzy > 0, look: [Math.sign(mover.x - S.x), Math.sign(mover.y - S.y)] });
}
/** after his body's: his cuts at it, his feet on it, and it at him */
function slimeMeets() {
  const S = co.slime; if (!S.on || S.dead > 0) return; const splat = () => { S.dead = .1; S.cuts++; sfx('pg_splat'); sfx('stomp'); game.shake(1.4); game.freeze(.04); for (let i = 0; i < 12; i++) game.particles.add({ kind: 'bit', x: S.x, y: S.y, z: 5, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 120, vz: 30 + Math.random() * 80, g: 300, drag: 1.4, max: .7, size: i % 3 ? 1 : 2, color: i % 2 ? '#52c46a' : '#26703a' }); say(W('say.slime_down')); };
  blade.hits([S], () => Math.abs(S.z - mover.z) < 18 && apart(S, mover) < 32 && (blade.step >= 2 || apart(S, mover) < 9 || Math.abs(E.angDiff(mover.facing, Math.atan2(S.y - mover.y, S.x - mover.x))) < 1.4), splat); if (S.dead > 0) return; if (mover.stomp(S)) { splat(); return; }
  if (!S.dizzy && !mover.invulnerable && apart(S, mover) < mover.r + S.r && Math.abs(mover.z - S.z) < 12) { const a = Math.atan2(S.y - mover.y, S.x - mover.x); mover.knock(S, { weight: 'flinch' }); S.vx = Math.cos(a) * 90; S.vy = Math.sin(a) * 90; S.jump(120); S.dizzy = 1.1; sfx('hurt', { vol: .6 }); }
}
// ---- two mugs at the end of the kitchen's counter
const MUGS = [[182, 1130], [186, 1133]], mugging = () => !!(co && co.with && co.with.mugs && !co.with.A.done);
E.SHAPES.pgMug = { mats: { c: '#8a5a34 planks bw=1', i: 'iron', f: '#f4e8c8' }, parts: [['cyl', 'c', [0, 0, 0], 1.5, 3], ['cyl', 'i', [0, 0, .5], 1.65, .5], ['cyl', 'f', [0, 0, 3], 1.3, .5], ['box', 'i', [2, 0, .9], [.9, .6, 1.6]]] };
A.define('pg_clink', [{ wave: 'triangle', freq: 1480, dur: .16, vol: .16 }, { wave: 'sine', freq: 2210, dur: .22, vol: .08 }, { wave: 'noise', freq: 3400, to: 1500, dur: .03, vol: .1 }]);
station('company', 'two_mugs', { spot: [176, 1092, 0, .7], sign: [196, 1106, 42, 2.6 * T], howto: 2,
  enter() { this.at = { x: 186, y: 1124, z: 0, h: 14 }; useHow.set(this.at, { kind: 'person', range: 26, id: 'mugs' }); useHow.set(co.traveller.m, { kind: 'person', range: 30, id: () => 'traveller.' + howTaken(co.traveller) }); useHow.set(co.child.m, { kind: 'person', range: 26, id: () => (mover.leading === co.child.m ? 'let_go_hand' : 'take_hand'), word: () => (mover.leading === co.child.m ? 'let_go' : null) }); useHow.set(co.lad.m, { kind: 'person', range: 30, id: () => ladWants() || 'greet_lad' }); useHow.set(co.bed, { kind: 'person', range: 34, id: 'lay_in_bed' }); this.n = 0; },
  usable(out, free) { if (free && !busyWith(co.cook) && canGoDo(() => [178, 1112], b => Math.hypot(b.x - 180, b.y - 1112) < 20)) out.push(this.at); },
  use(t) { if (t !== this.at) return false; goDo(() => [178, 1110], b => Math.hypot(b.x - 180, b.y - 1112) < 24, () => { if (blade.busy) blade.cancel(); gestQuit(); gest = null; bladeStep(true); const A = E.together(mover, co.cook.m, 'clink', { along: acrossView(), map, on: { clink: () => { sfx('pg_clink'); say(W('say.cheers')); told(co.cook, 'folk.cheers'); this.n++; } } }); if (!A) { sfx('bump'); return; } co.with = { A, whom: co.cook.m, mugs: true }; withHim(co.cook, A); }); return true; }, info() { return { n: this.n }; } });
// ---- the villager with somebody: a pair he is in (a greeting, the child in his arms) says his figure's state, and after it he goes back to his place
const VILLHOME = [C(27), C(11)], villPair = () => { const Q = co && (co.hug && !co.hug.done ? co.hug : co.with && co.with.whom === vill && !co.with.A.done ? co.with.A : null); return Q && !Q.parted ? Q : null; };
/** his step, before the yard's own: true while a pair has him */
function villWith(dt) {
  const A = villPair(); if (A) { vill.rig.update(dt, A.otherState()); vill.waveT = 0; vill.met = true; return true; }
  const dx = VILLHOME[0] - vill.x, dy = VILLHOME[1] - vill.y, d = Math.hypot(dx, dy); vill.vx = vill.vy = 0; if (d > .3) { const v = Math.min(34, d / dt); vill.vx = dx / d * v; vill.vy = dy / d * v; vill.x += vill.vx * dt; vill.y += vill.vy * dt; } return false;
}
/** two of the company brought together by themselves (nobody's button): the child and the villager */
const embrace = (P, whom) => withHim(P, E.together(P.m, whom, 'hug', { along: acrossView(), map, on: { hold: () => { sfx('hnd_body_soft', { vol: .5, pitch: 1.4 }); hearts(P.m, whom); } } }));

// ---- the lost child, at the pond's east shore
const PONDSIDE = [250, 142, 2.6], BYHIM = [C(27) + 17, C(11) + 9];
station('ways', 'greet', { spot: [414, 190, 0, 0], sign: [474, 170, 40, 3.4 * T], howto: 3 });
station('ways', 'lost_child', { spot: [292, 152, 0, Math.PI], sign: [262, 126, 34, 4.4 * T], howto: 3,
  side: 0, sideT: 0,
  /** which hand has her: the one toward the eye, or she would walk behind him; changed when it has been the wrong one for a while */
  hand(dt) { const f = mover.facing, v = game.view, k = -Math.sin(f) * v.fx + Math.cos(f) * v.fy, want = Math.abs(k) < .3 ? this.side : k > 0 ? 1 : -1; if (want === this.side || !want) { this.sideT = 0; return; } if ((this.sideT += dt) < .28) return; this.sideT = 0; this.side = want; const m = co.child.m; mover.lead(null); mover.lead(m, { by: 'hand', side: want }); },
  reset(id) { if (id === 'lost_child') { mover.lead(null); putAt(co.child, ...PONDSIDE); turnsTo(co.child, 'lost'); co.hug = null; } },
  sleep() { putAt(co.child, ...PONDSIDE); turnsTo(co.child, 'lost'); co.hug = null; },
  held: () => (mover.leading === co.child.m ? co.child.m : null), busy: () => mover.leading === co.child.m || co.child.st === 'runs',
  usable(out, free) { const P = co.child; if (free && ['lost', 'home'].includes(P.st) && !busyWith(P)) out.push(P.m); },
  use(t) {
    const P = co.child; if (t !== P.m) return false; if (mover.leading === P.m) { mover.lead(null); sfx('select'); return true; } if (P.st === 'home') { goDo(() => [t.x, t.y], b => apart(b, t) < 30, () => greet('five', t)); return true; }
    goDo(() => [t.x, t.y], b => apart(b, t) < 14, () => { if (P.m.action) P.m.action.cancel(); bladeStep(true); gestQuit(); gest = null; { const f = Math.atan2(t.y - mover.y, t.x - mover.x) + 2.4, v = game.view; this.side = -Math.sin(f) * v.fx + Math.cos(f) * v.fy > 0 ? 1 : -1; this.sideT = 0; } if (!mover.lead(t, { by: 'hand', side: this.side })) { sfx('bump'); return; } turnsTo(P, 'led'); say(W('say.takes_hand')); sfx('hnd_grip', { vol: .6 }); told(P, 'folk.thanks_hand'); }, 1.6); return true;
  },
  after(dt) {
    const P = co.child, m = P.m, d = apart(m, mover), dv = Math.hypot(m.x - vill.x, m.y - vill.y); let ctl = null, more = null;
    if (P.st === 'lost') { const cries = m.does('grief'); if (d > 70 && !cries && m.onGround && P.t > .4) m.play('grief'); if (d < 58 && cries) cries.cancel(); if (d < 130 && P.t > 4.5) { P.t = .5; told(P, 'folk.lost', 2.6); } }
    else if (P.st === 'led') { if (mover.leading === m) this.hand(dt); if (mover.leading !== m) { turnsTo(P, 'lost'); told(P, 'folk.wait'); } else if (dv < 74 && !villPair() && !handing) { mover.lead(null); turnsTo(P, 'runs'); told(P, 'folk.papa', 1.6); sfx('jump', { vol: .4, pitch: 1.5 }); } }
    else if (P.st === 'runs') { P.blind = true; ctl = walksTo(P, vill.x, vill.y, 1, 19); if (dv < 21 && m.onGround && !busyWith(P)) { vill.rig.clips && vill.rig.clips.stop(.12); co.hug = embrace(P, vill); turnsTo(P, co.hug ? 'hugs' : 'found'); } else if (P.t > 6) turnsTo(P, 'found'); }
    else if (P.st === 'hugs') { if (!co.hug || co.hug.done) { co.hug = null; turnsTo(P, 'found'); } }
    else if (P.st === 'found') { co.found = (co.found || 0) + 1; say(W('say.found')); sfx('powerup'); co.villSays = { line: 'folk.thanks', t: 3 }; turnsTo(P, 'home'); }
    else if (P.st === 'home') { P.blind = false; ctl = walksTo(P, ...BYHIM, .7, 3); if (P.t > 1.6 && P.t < 1.7 + dt && m.onGround) m.play('joy'); if (P.t > 8 && unseen(m.x, m.y) && unseen(PONDSIDE[0], PONDSIDE[1])) { putAt(P, ...PONDSIDE); turnsTo(P, 'lost'); } }
    bodyStep(P, dt, ctl, more); if (co.villSays && (co.villSays.t -= dt) <= 0) co.villSays = null;
  },
  still(dt) { bodyStep(co.child, dt); },
  words(m) { flag(m.leading === co.child.m, 'leads', W('now.leads')); },
  draw(r) { bodyDraw(r, co.child); if (co.villSays) r.textAt(vill.x, vill.y, 44, W(co.villSays.line), '#ffffff'); },
  info() { const P = co.child; return { st: P.st, x: P.m.x, y: P.m.y, found: co.found || 0, led: mover.leading === P.m, crying: !!P.m.does('grief') }; } });

// ---- the lad before the two rocks: a leg up, a hand down, and one thrown on over the other's head to where the bridge is let down from
const ROCKS = [{ x0: 1104, x1: 1152, y0: 1680, y1: 1728 }, { x0: 1248, x1: 1296, y0: 1680, y1: 1728 }], ROCKTOP = 96, LEG = 1128, LADHOME = [1118, 1760, .9], CRANKAT = [1280, 1692], SPAN = { x0: 1152, x1: 1248, y: 1704, n: 8 }, FLYTO = [1264, 1708];
const onRock = (b, i) => b.z > ROCKTOP - 6 && b.x > ROCKS[i].x0 - 3 && b.x < ROCKS[i].x1 + 3 && b.y > ROCKS[i].y0 - 3 && b.y < ROCKS[i].y1 + 3;
E.SHAPES.pgSpanPlank = { mats: { w: '#a8743a planks bw=3', r: '#d8c49a', d: 'walnut' }, parts: [['box', 'w', [0, 0, 0], [11, 22, 2.4]], ['mirror', 'y', ['box', 'r', [0, 11.4, -.4], [12.4, 1.2, 1.4]]]] };
const RAIL2 = { x: 1256, y: 1720, z: 109, x2: 1234, y2: 1886, z2: 14, ride: true, own: true }; RAILS.push(RAIL2);   // (and from the far rock a second rail, over the jetty to the court)
/** what the lad and the hero would do together from where they stand: a line of the prompt's, or null */
const ladWants = () => { const P = co.lad, m = P.m; if (!['waits', 'below', 'top', 'over'].includes(P.st) || busyWith(P)) return null; const up = onRock(mover, 0), his = onRock(m, 0); return mover.z < 6 && m.z < 6 && P.st === 'waits' && inCells(ROCKFOOT, mover) ? 'leg_up' : up && m.z < 6 ? 'haul_up' : up && his && !co.bridge.n ? 'throw_on' : null; };
const ROCKFOOT = { c0: 66, r0: 106, c1: 74, r1: 111 };
const wallAt = x => map.ledge({ x, y: ROCKS[0].y1 + 8, z: 0, r: 5, h: 32, step: 5 }, -Math.PI / 2, { rise: 100, reach: 12 });
/** the lad at his place again, on the ground, and the bridge up */
function ladHome(top) { const P = co.lad; putAt(P, ...(top ? [1112, 1704, 0, ROCKTOP] : LADHOME)); turnsTo(P, top ? 'top' : 'waits'); co.call = null; const B = co.bridge; while (B.sol.length) { const i = map.solids.indexOf(B.sol.pop()); if (i >= 0) map.solids.splice(i, 1); } B.n = 0; B.k = []; B.up = false; co.crank.set(0); map.version++; }
station('gorge', 'leg_up', { spot: [1150, 1766, 0, Math.PI + .3], sign: [1147, ROCKS[0].y1 + 8, 34, 4 * T], howto: 4,
  enter() { this.edge = { x: LEG, y: ROCKS[0].y1 - 2, z: ROCKTOP, h: 12 }; useHow.set(this.edge, { kind: 'person', range: 34, arc: Math.PI, id: 'haul_up' }); co.crank = map.fixture('windlass', ...CRANKAT, ROCKTOP, { latch: true, rounds: 3 }); co.bridge = { n: 0, k: [], sol: [], up: false }; this.ups = 0; this.hauls = 0; this.throws = 0; },
  reset(id) { if (id === 'leg_up') ladHome(); else if (id === 'throw_on') ladHome(true); }, sleep() { ladHome(); }, busy: () => ['helps', 'comes'].includes(co.lad.st) && !!co.call,
  usable(out, free) { const w = free && ladWants(), P = co.lad; if (!w) { if (free && P.st === 'over' && co.bridge.n >= SPAN.n && Math.abs(P.m.z - mover.z) < 6 && !busyWith(P)) out.push(P.m); return; } if (w === 'haul_up') { this.edge.x = E.clamp(P.m.x, ROCKS[0].x0 + 6, ROCKS[0].x1 - 6); out.push(this.edge); } else out.push(P.m); },
  use(t) {
    const P = co.lad, m = P.m, w = ladWants(); if (t !== m && t !== this.edge) return false; const free = () => { if (blade.busy) blade.cancel(); gestQuit(); gest = null; bladeStep(true); };
    if (w === 'leg_up') { turnsTo(P, 'to_wall'); goDo(() => [LEG + 2, 1753], b => Math.hypot(b.x - LEG - 2, b.y - 1753) < 9 && Math.hypot(m.x - LEG, m.y - 1737) < 4, () => { free(); const to = wallAt(LEG), A = to && m.play('legUp', { other: mover, to, map, on: { step: () => sfx('hnd_grip', { vol: .6 }), heave: () => { sfx('hnd_heave'); say(W('say.leg_up')); }, climb: () => sfx('hnd_climb') } }); if (!A) { sfx('bump'); turnsTo(P, 'waits'); return; } co.held = A; turnsTo(P, 'gives'); this.ups++; }, 3); }
    else if (w === 'haul_up') goDo(() => [this.edge.x, ROCKS[0].y1 - 8], b => Math.abs(b.x - this.edge.x) < 5 && b.y > ROCKS[0].y1 - 14, () => { free(); const to = wallAt(this.edge.x), A = to && withHim(P, mover.play('haulUp', { other: m, to, map, on: { jump: () => sfx('jump', { vol: .5 }), haul: () => { sfx('hnd_heave'); say(W('say.hauled')); } } })); if (!A) { sfx('bump'); return; } turnsTo(P, 'hauled'); this.hauls++; }, 2);
    else if (w === 'throw_on') { turnsTo(P, 'to_throw'); goDo(() => [1135, FLYTO[1]], b => Math.hypot(b.x - 1135, b.y - FLYTO[1]) < 5 && m.x < 1127 && Math.abs(m.y - FLYTO[1]) < 9, () => { free(); const A = withHim(P, mover.play('fling', { other: m, at: FLYTO, map, on: { step: () => sfx('hnd_grip', { vol: .6 }), heave: () => sfx('hnd_heave'), fly: () => { sfx('whoosh'); say(W('say.thrown_on')); told(P, 'folk.whoa', 1.2); }, recover: () => { sfx('land'); game.particles.dust(m.x, m.y, ROCKTOP, 6, { speed: 26 }); } } })); if (!A) { sfx('bump'); turnsTo(P, 'top'); return; } turnsTo(P, 'flies'); this.throws++; }, 3); }
    else if (P.st === 'over') goDo(() => [m.x, m.y], b => apart(b, m) < 30, () => greet('five', m)); else return false; return true;
  },
  still(dt) { bodyStep(co.lad, dt); },
  draw(r) { bridgeDraw(r); co.crank.draw(r); railDraw(r, RAIL2); for (const u of [0, 1]) { const [x, y, g, h] = railFootAt(u, RAIL2); r.shape('pgRailPost', x, y, g, { params: { h } }); } if (!co.call) bodyDraw(r, co.lad); },
  info() { const P = co.lad; return { st: P.st, x: P.m.x, y: P.m.y, z: P.m.z, wants: ladWants(), ups: this.ups, hauls: this.hauls, throws: this.throws, bridge: co.bridge.n, crank: co.crank.at }; } });
station('gorge', 'throw_on', { spot: [1130, 1712, ROCKTOP, 0], sign: [1200, 1698, 128, 4 * T], howto: 3 });
/** the lad about his own business, wherever he is: at the rocks, and on his way to who lies (co.call) */
function ladStep(dt) {
  const P = co.lad, m = P.m, B = co.bridge, near = inCells({ c0: GORGE.c0 - 13, r0: GORGE.r0 - 13, c1: GORGE.c1 + 13, r1: GORGE.r1 + 13 }, mover); if (!near && !co.call) return; let ctl = null, more = null; const low = mover.z < 6 && mover.onGround; co.low = low ? (co.low || 0) + dt : 0;
  co.crank.update(dt); const on = !!B.sol.length && (inSpan(mover) || inSpan(m));
  if (P.st === 'to_wall') { ctl = walksTo(P, LEG, 1737, .8, 1.5); if (Math.hypot(m.x - LEG, m.y - 1737) < 3) m.facing = E.approachAng(m.facing, Math.PI / 2, dt * 12); if (P.t > 3.2 || (P.t > .3 && !errand && !pairHas())) turnsTo(P, 'waits'); }
  else if (P.st === 'gives') { if (!pairHas()) { turnsTo(P, onRock(mover, 0) ? 'below' : 'waits'); if (P.st === 'below') told(P, 'folk.now_me', 2.6); } }
  else if (P.st === 'below') { ctl = walksTo(P, LEG + 1, 1745, .5, 3); more = { lookAt: mover }; if (P.t > 6 && onRock(mover, 0)) { P.t = 2; told(P, 'folk.now_me'); } if (co.low > 1.5) turnsTo(P, 'waits'); }
  else if (P.st === 'hauled') { if (!busyWith(P)) turnsTo(P, onRock(m, 0) ? 'top' : 'below'); }
  else if (P.st === 'top') { ctl = apart(m, mover) < 15 ? walksTo(P, m.x + (m.x - mover.x > 0 && m.x < 1140 ? 9 : m.x > 1116 ? -9 : 9), m.y, .35, 2) : { move: [0, 0] }; if (P.t > 1.2 && P.t < 1.2 + dt * 1.5) told(P, 'folk.throw_me', 2.6); if (co.low > 3) turnsTo(P, 'back'); }
  else if (P.st === 'to_throw') { ctl = walksTo(P, 1116, FLYTO[1], .6, 2.5); if (P.t > 3.4 || (P.t > .3 && !errand)) turnsTo(P, 'top'); }
  else if (P.st === 'flies') { if (!busyWith(P)) turnsTo(P, onRock(m, 1) ? 'over' : m.z > 80 ? 'top' : 'waits'); }
  else if (P.st === 'over') { if (B.n < SPAN.n && co.crank.at < 1) { if (P.t > .5) { m.operate(co.crank); if (!m.operating) ctl = walksTo(P, CRANKAT[0], CRANKAT[1] + 11, .6, 2); } } else { ctl = walksTo(P, 1258, 1700, .5, 3); if (P.t > 7 && apart(m, mover) > 40) { P.t = 3; told(P, 'folk.come_over'); } } if (co.low > 4 && B.n >= SPAN.n) turnsTo(P, 'back'); }
  else if (P.st === 'back') { const r2 = m.z > 80; ctl = r2 ? (m.x > LEG + 14 ? walksTo(P, LEG + 8, SPAN.y, .8, 3) : { move: [0, .8] }) : walksTo(P, LADHOME[0], LADHOME[1], .7, 4); if (!r2 && Math.hypot(m.x - LADHOME[0], m.y - LADHOME[1]) < 6) { turnsTo(P, 'waits'); B.up = true; } else if (P.t > 14) ladHome(); }
  else if (P.st === 'waits') { ctl = walksTo(P, LADHOME[0], LADHOME[1], .6, 4); if (ctl.move[0] === 0 && ctl.move[1] === 0 && !busyWith(P)) { more = { pose: 'hips' }; m.facing = E.approachAng(m.facing, apart(m, mover) < 90 ? Math.atan2(mover.y - m.y, mover.x - m.x) : LADHOME[2], dt * 5); } if (apart(m, mover) < 90 && !P.met) { P.met = true; told(P, 'folk.up_there', 3); } if (apart(m, mover) > 200) P.met = false; if (P.t > 5 && B.n && low && !on) B.up = true; }
  else if (P.st === 'comes') { const d = apart(m, mover); ctl = d > 60 ? Object.assign(walksTo(P, mover.x, mover.y, 1, 17), { sprint: true }) : walksTo(P, mover.x, mover.y, 1, 15); if (mover.fallen && d < 21 && !busyWith(P) && !m.trick) { const A = m.play('helpUp', { other: mover, map, on: { clasp: () => sfx('hnd_grip'), pull: () => { sfx('hnd_heave', { vol: .7 }); if (find && find.what === FALLEN) { find.ph = 2; find.t = 0; hp.n = 3; hp.t = .8; say(W('say.helped_up')); sfx('powerup'); } }, recover: () => told(P, 'folk.there', 2) } }); if (A) { co.held = A; turnsTo(P, 'helps'); } } else if (!find || find.what !== FALLEN || P.t > 12) turnsTo(P, 'leaves'); }
  else if (P.st === 'helps') { if (!pairHas()) turnsTo(P, 'leaves'); }
  else if (P.st === 'leaves') { if (P.t > 1.3) { const w = P.from; ctl = near ? { move: [0, 0] } : walksTo(P, w[0], w[1], 1, 5); if (near) { co.call = null; turnsTo(P, 'waits'); } else if (unseen(m.x, m.y) || P.t > 7) ladHome(); } else ctl = { move: [0, 0] }; }
  // the bridge: a plank for an eighth of the winding, one after another out from the far rock; and up again once nobody needs it
  if (P.st !== 'back' && !B.up) { const n = Math.min(SPAN.n, Math.floor(co.crank.at * SPAN.n + .02)); while (B.n < n) { const w = (SPAN.x1 - SPAN.x0) / SPAN.n, x = SPAN.x1 - w * (B.n + .5); B.sol.push(map.solid('pgSpanPlank', x, SPAN.y, ROCKTOP - 2.4, { hides: false })); B.k.push(0); B.n++; map.version++; sfx('hnd_plank', { pitch: .9 + .03 * B.n }); if (B.n === SPAN.n) { say(W('say.bridge')); sfx('powerup'); turnsTo(P, 'over'); told(P, 'folk.come_over', 2.6); } } }
  else if (B.up && !on) { B.t = (B.t || 0) - dt; if (B.t <= 0) { B.t = .09; const s = B.sol.pop(), i = map.solids.indexOf(s); if (i >= 0) map.solids.splice(i, 1); B.k.pop(); B.n = B.sol.length; map.version++; sfx('hnd_plank', { vol: .5, pitch: 1.2 }); if (!B.n) { B.up = false; co.crank.set(0); } } }
  B.k = B.k.map(k => Math.min(1, k + dt * 7)); bodyStep(P, dt, ctl, more);
}
const inSpan = b => b.z > ROCKTOP - 12 && b.x > SPAN.x0 - 2 && b.x < SPAN.x1 + 2 && Math.abs(b.y - SPAN.y) < 16;
/** a plank as it comes down onto the ropes (lying, it is one of the map's solids) */
function bridgeDraw(r) { const B = co.bridge; for (let i = 0; i < B.n; i++) { const S = B.sol[i], k = B.k[i]; if (k < 1) r.shape('pgSpanPlank', S.px, S.py, ROCKTOP - 2.4 + 9 * (1 - k) * (1 - k), { shadow: false }); } }

// ---- out of hearts: he crawls to whoever comes, and is pulled up
/** the ground from there to him, all of one height and nothing on it */
function wayTo(x, y, z) { const dx = mover.x - x, dy = mover.y - y, n = Math.ceil(Math.hypot(dx, dy) / 7); for (let i = 0; i < n; i++) { const px = x + dx * i / n, py = y + dy * i / n; if (Math.abs(map.groundAt(px, py, 4, mover.z + 5) - z) > 3 || !map.standable(px, py, mover.z, 5, 4, 0)) return false; } return true; }
/** the nearest place out of the picture that has a way to him: [x, y, z], or null */
function wayFrom() { const z = mover.z; for (let d = 90; d < 340; d += 14) for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + .1, x = mover.x + Math.cos(a) * d, y = mover.y + Math.sin(a) * d; if (x > T && y > T && x < YW * T - T && y < YH * T - T && unseen(x, y) && wayTo(x, y, z)) return [x, y, z]; } return null; }
/** he lies out of hearts: the lad comes running, from where he is if that is near, else from out of the picture. False where no way leads there: then he gets up by himself */
function helpComes() {
  const P = co.lad, m = P.m; if (busyWith(P) || pairHas()) return false; const near = m.z < 6 && apart(m, mover) < 240 && P.st === 'waits' && wayTo(m.x, m.y, m.z);
  if (near) P.from = [m.x, m.y]; else { const w = wayFrom(); if (!w) return false; ladHome(); putAt(P, w[0], w[1], Math.atan2(mover.y - w[1], mover.x - w[0]), w[2]); P.from = w; }
  co.call = mover; turnsTo(P, 'comes'); told(P, 'folk.coming', 2); return true;
}
/** a step of the lying there, for a hero who is a person (find.what FALLEN; ph 0: the blow, 1: down on his face and he crawls, 2: pulled up, 3: by himself): true while it is this one's */
function fallenStep(F, dt, I) {
  if (!person(yrig) || !co) return false; mover.mercy = Math.max(mover.mercy, .3);
  if (mover.swimming) { mover.fallen = false; find = null; hp.n = 3; hp.t = .8; }   // (knocked into deep water: it wakes him)
  else if (F.ph === 0) { if (F.t > .2 && mover.onGround && !(mover.stun > 0) && !mover.downed) { F.ph = 1; F.t = 0; F.helped = helpComes(); mover.fallen = F.helped ? co.lad.m : true; blade.cancel(); bladeStep(true); say(W('say.down')); } }
  else if (F.ph === 1) { if ((F.t > 1 && I.pressed('jump')) || F.t > (F.helped ? 11 : 3.6)) { F.ph = 3; F.t = 0; mover.fallen = false; hp.n = 3; hp.t = .8; say(W('say.up_again')); sfx('powerup'); } }   // (a jump press gets him up by himself)
  else if (!pairHas() && !mover.downed && F.t > .3) { find = null; mover.mercy = 1.2; }
  return true;
}
// the briar, to be out of hearts by: each thorn that has him takes one
const BRIAR = { x: 1206, y: 1750, r: 15 };
E.SHAPES.pgBriar = { mats: { l: '#4a8a3e', d: '#2f6230', t: '#e0cda0', b: '#d23a5a' }, make: () => [...Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, q = 3 + (i * 7) % 9; return ['ball', i % 3 ? 'l' : 'd', [Math.cos(a) * q, Math.sin(a) * q * .8, 1.6 + (i % 4)], 3.4 + (i * 5 % 3) * .5]; }), ...Array.from({ length: 12 }, (_, i) => { const a = i * 2.1 + .4, q = 6 + (i * 5) % 7; return ['lathe', 't', [Math.cos(a) * q, Math.sin(a) * q * .8, 4.6 + (i % 3)], [[.8, 0], [.1, 3.8]], { rot: [22 * Math.cos(i), 22 * Math.sin(i * 3), 0] }]; }), ...Array.from({ length: 5 }, (_, i) => ['ball', 'b', [Math.cos(i * 1.9) * 9, Math.sin(i * 1.9) * 7, 5.4], .9])] };
station('gorge', 'fallen', { spot: [1206, 1776, 0, -Math.PI / 2], sign: [BRIAR.x, BRIAR.y - 12, 32, 3 * T], howto: 4, enter() { this.cool = 0; this.n = 0; },
  after(dt) { this.cool -= dt; const m = mover, d = Math.hypot(m.x - BRIAR.x, (m.y - BRIAR.y) * 1.15); if (d < BRIAR.r + (m.r || 5) * .5 && m.z < 7 && this.cool <= 0 && !m.invulnerable && !find && !m.downed && !m.action) { const a = Math.atan2(m.y - BRIAR.y, m.x - BRIAR.x), out = hp.n <= 1; if (m.knock(d > 1 ? a : m.facing + Math.PI, { weight: 'stagger', speed: 90 })) { this.cool = .7; this.n++; heartLost(out); say(W('say.thorns')); } } },
  draw(r) { r.shape('pgBriar', BRIAR.x, BRIAR.y, 0); }, info() { return { x: BRIAR.x, y: BRIAR.y, n: this.n, hearts: hp.n, fallen: !!mover.fallen, ph: find && find.what === FALLEN ? find.ph : null, lad: co.lad.st }; } });
/** the company, each step of the yard, wherever he is: the lad's own business, and what goes up over two who hug */
function friendsStep(dt) { if (!co) return; ladStep(dt); if (co.with && (co.with.A.done || co.with.A.parted)) co.with = null; if (co.held && (co.held.done || co.held.parted)) co.held = null; for (const h of co.hearts) h.t += dt; co.hearts = co.hearts.filter(h => h.t < 1.3); }
function friendsDraw(r) { if (!co) return; if (co.call) bodyDraw(r, co.lad); const t = MOV_tall(r.view); for (const h of co.hearts) if (h.t > 0) r.overlay(g => { const o = r.w(h.x + h.s * Math.sin(h.t * 5) * 2, h.y, (h.z + 16 * h.t) * t); px.blend(g, h.t > 1 ? (1.3 - h.t) / .3 : 1, 'normal', () => px.sprite(g, HEART, Math.round(o[0] - 3), Math.round(o[1] - 3))); }); }
/* GORGE END */

const YARD_SIGNS = [[C(7), C(6), 76, 'monkey_bars'], [C(7), C(9), 18, 'raft'], [C(8), C(15), 156, 'rope_swing', 5 * T], [C(19), C(6), 64, 'ledge_jump'],
  [C(25), C(7), 28, 'lift'], [C(30), C(12), 134, 'zip_line'], [C(21), C(16), 96, 'poles'], [C(18), C(21), 36, 'beam'],
  [C(23), C(22), 34, 'crates'], [C(7), C(21), 30, 'slimes'], [C(15), C(16), 46, 'chest'], [C(19), C(17), 38, 'herb'], [C(17.5), C(8), 36, 'lever'], [C(13), C(1), 30, 'shallows'], [C(27), C(11), 44, 'talk'], [C(30), C(13), 32, 'bench'], [TREE.x, TREE.y, 64, 'tree'], [ROD.x + 6, ROD.y, 44, 'rod'], [C(30.5), C(9.5), 46, 'steps'], [C(25.5), C(17), 30, 'vault'], [C(35.5), C(6), 62, 'terrace'], [C(32.5), C(5), 118, 'roof'], [C(4.5), C(1), 36, 'bank'], [C(40), 7 * T + 6, 70, 'cliff'], [C(41), C(5), 122, 'glide'], [FAN.x, FAN.y, 44, 'fan'], [C(43.5), C(3), 106, 'bonk'], [C(36.5), C(12.5), 30, 'grass'], [C(50.5), C(5), 30, 'drops', 7 * T], [C(51), C(14.5), 46, 'hills', 7 * T], [C(62), C(6.5), 50, 'slide', 7 * T], [C(67), C(6.5), 50, 'lip', 6 * T],
  [C(72), RINK.y, 46, 'rink', 9 * T], [C(73), C(4.5), 50, 'icehill'], [C(76.5), C(21), 30, 'mud', 5 * T], [C(67), C(23), 30, 'oil', 6 * T],
  [C(52.5), C(20), 50, 'gap'], [C(52.5), C(24.5), 50, 'climbdown', 2.5 * T], [POST.x, POST.y, 44, 'takedown', 5 * T], [C(48), C(23), 34, 'blocks', 5 * T], [C(58), 17 * T + 8, 62, 'grip', 5 * T], [C(35.5), C(23), 92, 'ladders', 5 * T], [C(18.5), C(MEASURE_ROW), 104, 'measure', 7 * T], [EIGHT.x, EIGHT.y, 60, 'ring', 7 * T], [C(41), 16.6 * T, 40, 'circuit', 4.5 * T], [C(54.5), C(29), 40, 'kerb', 7 * T], [C(67), C(29), 40, 'wire', 7 * T], [C(6.5), C(28), 40, 'coals', 6 * T], [LOG.x, 30 * T, 84, 'log', 7 * T], [C(46.5), C(30), 40, 'gestures', 4 * T], [DRILL.x, DRILL.y, 48, 'drill', 5.5 * T], [C(76.5), C(35.5), 64, 'beams', 6.5 * T], [C(3.5), C(5.5), 30, 'dive', 3 * T], [C(21.5), C(11), 30, 'carry', 3.5 * T], [C(79.5), C(2), 44, 'wind', 5 * T], [C(78), C(6), 26, 'belt', 5 * T], [C(5.5), C(13), 30, 'current', 2.5 * T], [C(NARROW.c0 + 2), C(NARROW.row), 78, 'sidle', 4 * T], [NARROW.gap.x - 18, NARROW.gap.y - NARROW.gap.len / 2, 42, 'squeeze', 4 * T],
  // the house
  [C(7), 44 * T, 50, 'handwork', 4.5 * T], [C(6), 50 * T, 40, 'door', 6.5 * T], [C(18), 50 * T, 40, 'pull', 2.6 * T], [216, 752, 40, 'slider', 2.6 * T], [C(22), 50 * T, 40, 'locked', 2.6 * T], [HM.gate[0], 862, 30, 'gate', 2.6 * T], [HM.hatch[0] + 12, HM.hatch[1], 30, 'hatch', 3 * T], [C(18.5), 44 * T, 50, 'read', 3.5 * T], [C(24), 44 * T, 50, 'setdown', 5 * T], [HM.hurt[0], HM.hurt[1] - 8, 36, 'kneel', 5 * T],
  [C(14), 38 * T, 44, 'house', T],
  // the street
  [C(42), 38 * T, 44, 'street', T],
  [CROWD.x, CROWD.y, 44, 'bump', 7 * T], [CANNON.x, CANNON.y + 4, 34, 'startle', 5 * T], [HOUND.x - 4, HOUND.y - 8, 34, 'lookback', 6 * T], [SPAR.x + 14, SPAR.y, 52, 'guard', 5 * T], [LOOKOUT.x, LOOKOUT.y + 52, 46, 'cover', 6.5 * T],
  // the range
  [C(70), 38 * T, 44, 'range', T],
  [C(63.6), C(48.2), 34, 'aim', 5 * T], [C(72), C(53.5), 44, 'cart'], [C(60.5), C(50.6), 46, 'horse'], [C(77), 48 * T - 9, 34, 'boat'], [C(71), C(46), 25, 'seat', 3.2 * T],   // (the rides' four go with their rides: the range's step)
  // the cottage
  [C(17), BACK.r0 * T, 44, 'cottage', T],
  [CM.table[0], CM.table[1] - 6, 40, 'meal', 3.5 * T], [CM.table[0] - 28, CM.table[1] - 4, 36, 'table', 3 * T], [CM.chest[0], CM.chest[1] + 10, 40, 'drawers', 3 * T], [CM.cupboard[0], CM.cupboard[1] + 10, 44, 'cupboard', 3 * T], [CM.shelf[0], CM.shelf[1] + 8, 50, 'shelf', 3 * T], [CM.table[0], CM.table[1] + 12, 30, 'candle', 3 * T], [CM.hearth[0], CM.hearth[1] + 9, 30, 'hearth', 3 * T], [CM.counter[0], CM.counter[1] - 6, 34, 'counter', 3 * T], [CM.sideboard[0] + 20, CM.sideboard[1] - 8, 40, 'lean', 3.5 * T], [CM.door[0] + 8, CM.door[1] + 22, 40, 'knock', 3 * T], [CM.heavy[0], CM.heavy[1] - 12, 36, 'drag', 3.5 * T], [CM.wardrobe[0], CM.wardrobe[1] + 12, 48, 'hide', 3 * T], [C(17.5), C(67), 40, 'hands', 3 * T], [CM.chair[0], CM.chair[1] - 4, 36, 'chair', 3.5 * T], [CM.curtains[0], CM.curtains[1] + 8, 46, 'curtains', 3 * T], [CM.blind[0], CM.blind[1] + 8, 46, 'blind', 3 * T], [CM.window[0] + 2, CM.window[1] + 8, 38, 'window', 3.5 * T], [CM.bed[0], CM.window[1] + 8, 34, 'bed', 3.5 * T], [CM.trap[0] + 10, CM.trap[1] - 10, 48, 'trapdoor', 4 * T], [CM.broom[0] + 8, CM.broom[1] - 10, 34, 'sweep', 3 * T], [CM.pump[0], CM.pump[1] - 10, 36, 'pump', 3 * T], [CM.inner[0] + 16, CM.inner[1] + 14, 40, 'sneak', 3 * T], [C(19.5), 65 * T, 50, 'stairs', 4 * T]
  // (the south side's end)
];   // (the rink's plate stands at its west edge, where he comes onto it)
// (the bonk's plate stands over the cliff's top, 100: lower than that, the cliff's rows south of it cover its first
// letter from above)
// (a fifth number is a station's own reach, where it is wider than a sign's 3.5 cells: the drop garden is ten cells long)
// a station's reset point, [x, y, z, the way he faces]: where its address stands him (#playground/yard/<hero>/<version>/
// <station>), at rest and facing the station, and where PG.spot(id) puts him again. A tool opens a station by it
const YARD_SPOTS = { vault: [C(25), C(19.5), 0, -Math.PI / 2],   // (before the block's west cell: two cells behind its east one stands the circuit's fence, and he comes out of the vault running)
  terrace: [C(35.5), C(4.5), 46, Math.PI / 2],
  roof: [C(32), C(5), 100, 0], bank: [C(2.5), C(1), 0, 0], cliff: [C(40), 9 * T, 0, -Math.PI / 2],
  glide: [C(41), C(3), 100, Math.PI / 2], bonk: [C(44), C(5), 0, -Math.PI / 2], grass: [C(36.5), C(15.5), 0, -Math.PI / 2],
  drops: [C(50.5), C(6.5), 0, -Math.PI / 2], hills: [C(45.5), C(12), 0, 0],
  slide: [C(62), C(1.5), 96, Math.PI / 2], lip: [C(66.5), C(1.5), 96, Math.PI / 2],   // (the slide's two: on its top, the hill before him)
  rink: [C(64.5), RINK.y + 2 * T, 0, 0], icehill: [C(73), C(1.5), 32, Math.PI / 2], mud: [C(76.5), C(24.5), 0, -Math.PI / 2], oil: [C(62), C(23), 0, 0],
  rope_swing: [C(4), C(15), 0, 0], gap: [C(52.5), C(18.5), 32, Math.PI / 2], climbdown: [C(52.5), C(24), 32, Math.PI / 2], takedown: [POST.x, C(20.5), 0, -Math.PI / 2], blocks: [C(43.5), C(22), 0, 0], grip: [C(60), C(15.5), 0, Math.PI / 2], ladders: [34 * T + 24, C(23), 0, Math.PI], measure: [C(18.5), C(MEASURE_ROW + 3), 0, -Math.PI / 2], ring: [EIGHT.x, EIGHT.y, 0, -Math.PI / 2], circuit: [C(43), C(19), 0, Math.PI], kerb: [C(50.5), 33 * T, 0, 0], wire: [C(62.5), 33 * T, 0, 0], coals: [C(2), C(30), 0, 0], log: [LOG.x + 14, C(35), 0, -Math.PI / 2], gestures: [C(48.5), C(28.5), 0, Math.PI / 2], drill: [DRILL.x, DRILL.y, 0, Math.PI / 2], beams: [C(70.5), BEAMS.y, 0, 0], dive: [C(1), C(5.5), 0, 0], carry: [C(22.5), C(13), 0, -Math.PI / 2], wind: [C(80.5), C(2), 0, 0], belt: [C(75), 6 * T, 0, 0], current: [C(5), C(13.5), 0, 0], sidle: [C(NARROW.c0), NARROW.shelf.y + 5, NARROW.shelf.top, 0], squeeze: [NARROW.gap.x, NARROW.gap.y + NARROW.gap.len / 2 + 14, 0, -Math.PI / 2],
  // the house
  handwork: [108, 742, 0, -Math.PI / 2], door: [104, 886, 0, -Math.PI / 2], pull: [298, 816, 0, -Math.PI / 2], slider: [228, 760, 0, Math.PI], locked: [362, 816, 0, -Math.PI / 2], gate: [302, 862, 0, 0], hatch: [HM.hatch[0], 880, 0, -Math.PI / 2], read: [290, 738, 0, -Math.PI / 2], setdown: [386, 764, 0, -Math.PI / 2], kneel: [HM.hurt[0] - 20, HM.hurt[1], 0, 0],   // (the house's: in the workshop, the crank before him; a sprint's run south of the door he pushes; before the one he pulls, the one that slides, the locked one; west of the gate; before the hatch's handle; at the book; before the parcel, the jug and the cask, the table and the shelf past them; beside the traveller)
  // the street
  bump: [C(36.5), CROWD.y - CROWD.ry, 0, 0], startle: [CANNON.mark.x, CANNON.mark.y, 0, Math.PI / 2], lookback: [C(37), HOUND.y, 0, Math.PI], guard: [SPAR.x + 34, SPAR.y, 0, Math.PI], cover: [C(49), C(53.5), 0, -Math.PI / 2],   // (the cannon's: on its marks, his back to it; the cover's: a step short of what the lookout sees)
  // the range
  aim: [C(62.6), 48 * T, 12, -Math.PI / 2], cart: [C(72), C(55.8), 0, -Math.PI / 2], horse: [C(60.5), C(53), 0, -Math.PI / 2], boat: [C(77), C(50), 0, -Math.PI / 2], seat: [C(71.5), C(48), 0, -Math.PI / 2],   // (on the bank, the marks before him; and a few steps south of each ride, facing it)
  // the cottage
  meal: [CM.table[0] + 47, CM.table[1], 0, Math.PI],   // (two steps east of the table's east chair, facing it)
  table: [CM.table[0] - 44, CM.table[1], 0, 0],   // (a step behind the table's west chair, facing it and the table: a step nearer, he pulls it out and sits)
  drawers: [CM.chest[0], 64.5 * T, 0, -Math.PI / 2],   // (two steps before the chest, facing it)
  cupboard: [CM.cupboard[0] + 4, 64.5 * T, 0, -Math.PI / 2],   // (two steps before the cupboard, a little to the side its leaf swings clear of)
  shelf: [CM.shelf[0], 64.5 * T, 0, -Math.PI / 2],   // (two steps before the high shelf, facing it)
  candle: [CM.table[0], CM.table[1] + 34, 0, -Math.PI / 2],   // (south of the table, facing it and the candle on it)
  hearth: [CM.hearth[0], CM.hearth[1] + 29, 0, -Math.PI / 2],   // (two steps before the hearth, facing it)
  counter: [CM.counter[0], CM.counter[1] - 30, 0, Math.PI / 2],   // (two steps before the counter, facing it)
  lean: [CM.sideboard[0] + 22, CM.sideboard[1] - 30, 0, Math.PI / 2],   // (between the sideboard and the post, facing the front wall)
  knock: [CM.door[0] + 8, CM.door[1] + 34, 0, -Math.PI / 2],   // (in the garden before the front door, facing it)
  drag: [CM.heavy[0], CM.heavy[1] + 30, 0, -Math.PI / 2],   // (in the garden, two steps from the heavy sack, facing it)
  hide: [CM.wardrobe[0], CM.wardrobe[1] + 36, 0, -Math.PI / 2],   // (before the wardrobe, facing it)
  curtains: [CM.curtains[0], 64 * T, 0, -Math.PI / 2],   // (two steps before the curtained window, facing it)
  blind: [CM.blind[0], 64 * T, 0, -Math.PI / 2],   // (two steps before the window with the blind, facing it)
  window: [CM.window[0] + 2, 64 * T, 0, -Math.PI / 2],   // (two steps before the casement, facing it; the sash to its right)
  bed: [CM.bed[0] - 18, CM.bed[1] + 32, 0, -1.06],   // (beside the bed's foot, facing it: he goes to its side, sits and lies down)
  trapdoor: [CM.trap[0] + 30, CM.trap[1], 18, Math.PI],   // (on the landing, east of the trapdoor, facing it)
  sweep: [CM.broom[0] + 26, CM.broom[1] + 6, 0, Math.PI],   // (in the hall, east of the broom, facing it)
  pump: [CM.pump[0] - 34, CM.pump[1], 0, 0],   // (in the garden, two steps west of the pump's handle, facing it)
  sneak: [CM.inner[0] + 38, CM.inner[1] + 8, 0, Math.PI],   // (in the bedroom, before the shut door to the hall, facing it)
  hands: [C(17.5), C(65.5), 0, Math.PI / 2],   // (in the hall, the front door before him, the jug to his left and the sack to his right)
  chair: [CM.chair[0] + 10, CM.chair[1] - 26, 0, Math.PI / 2],   // (behind the bedroom's chair and to its side, facing it: he goes round it to sit)
  stairs: [C(19.5), 67 * T, 0, -Math.PI / 2]   // (in the hall a step before the flight's foot, facing up it; the jug behind him)
  // (the south side's end)
};   // (the wind's: in the strip, facing the gust, the rock two cells ahead and room behind him to be blown back over through a whole gust; the belt's: a step west of its west end; the current's: on the channel's west shore, near its head)   // (the gestures': south-east of its sign, facing west, so the sign is ahead and to his right hand)   // (A9's five: on the channel's west shore, the rope ahead over the water; on the ramps' top, the gap before him; on the island, a step from its south edge; behind the sentry; west of a stone block, its court's curb between)   // (the slippery ground's four: a run west of the rink, its post ahead and a little to his left; on the icy slope's top; south of the mud; a run west of the oil)   // (the ladders': a step east of the west tower's ladder, facing it)
for (const S of STATIONS) { if (S.sign) YARD_SIGNS.push(S.plate = [S.sign[0], S.sign[1], S.sign[2], S.id, ...S.sign.slice(3)]); if (S.spot) YARD_SPOTS[S.id] = S.spot; }   // (the grounds of stations have theirs in their own blocks: station)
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
let landing = null, sailK = 0;   // (the yard's last landing: { land, roll, hurt }; sailK: how far the sail he glides under is open, 0 to 1)
let map, mover, yrig, raft, lift, pots, carries, reachFor = null, slimes, sentry, drill, blocks, weight, log, blade, yt = 0, yswingCool = 0, yswingOff = false, guard = false, lockOn = false, boxes, chest, herb, lever, vill, bench, tree, axe, rod, sitO = [0, 0], raftT = 0, raftV = 1, hp = { n: 3, t: 0 }, find = null, hardT = 0, wasDown = false, beaten = 0, cheerT = 0, cheerP = 0, bow = null, arrows = [], coil = null;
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
/** what ails him leaves him no hands (the engine's section 28): a press then tears at that, and is no cut, no roll and no reach of his */
const noHands = () => (!!mover.ailing && !mover.ailing.hands) || pairHas() || !!mover.fallen;   // (nor has he any while a friend throws him up a wall, or while he crawls)
// the sword is free when its hands are: not carrying, gliding, hanging, climbing, swimming, crawling, knocked or mid-action, nor on a seat, a knee, in cover or at a thing he works, and nothing ails them
const bladeFree = () => !(noHands() || (mover.holding && !oneArm()) || mover.lifting || mover.gliding || mover.hanging || mover.onPole || (mover.onRail && !mover.onRail.ride) || mover.prone || mover.swinging || mover.swimming || mover.crawling || mover.crouch || mover.action || mover.wall || mover.stun > 0 || mover.downed || mover.trick || mover.bonking || mover.inCover || mover.kneeling || mover.working || mover.leaning || mover.dragging || mover.seated || mover.operating || (cs && cs.broomOut));
// what the use button would use from where he stands, in front of him and within his reach (null: nothing, and it is his hands or the sword)
// what his hands can pick up: the pots and the slimes knocked dizzy
const loose = () => [...pots.filter(p => !p.gone), ...carries.filter(c => !c.heldBy || c.heldBy === mover), ...slimes.filter(s => s.dead <= 0 && s.dizzy > 0)];   // (what the villager holds, or a hand to hand has, is not lying loose)
// THE USE BUTTON (the engine's E.Use, made as the yard opens; the plan's F3): the one thing in front of him, by a set
// order (a seat, a person, a fixture, a pickup) and then the nearest, and kept to while he shifts, so the prompt
// never flickers between two things. useHow: how each of the yard's own things is used (its kind, its reach where it
// has its own, its prompt's line prompt.<id>, and word, its word on the band where that is not USE: hint.<word>, button.<word>; id and
// word may each be a function of the thing); a ground's own things are put in by its enter; the pots and the dizzy slimes are LOOSE, picked up from any side. The
// map's solids and bodies are not the page's to write a kind on, so the button asks here (E.Use's how)
let useBtn = null, useHow = new Map(), held = null;   // (held: the thing he is busy with that the button ends, as usable() last found it: in its reach wherever he is, whichever way he faces)
// the way down from a top (the plan's A9: the engine's climb up played backwards, section 17b): the edge before him as
// the use button's thing, set as he comes to one (downAt) with the ledge he would climb back up by and the foot of it
const DOWN = { x: 0, y: 0, z: 0, to: null, from: null };
const LOOSE = { kind: 'pickup', range: 11, arc: Math.PI, id: 'pick_up' };
function makeUse() {
  useHow = new Map([[chest, { kind: 'fixture', id: 'open' }], [herb, { kind: 'pickup', id: 'herb' }], [lever, { kind: 'fixture', id: 'lever' }], [vill, { kind: 'person', range: 26, id: 'talk' }],
    [bench, { kind: 'seat', range: 17, id: 'sit' }], [tree, { kind: 'fixture', range: 24, id: 'chop' }], [ROD, { kind: 'fixture', range: 17, id: 'rod' }],
    [sentry, { kind: 'person', range: 44, id: 'takedown' }], [DOWN, { kind: 'fixture', range: 12, id: 'climb_down' }]]);
  return new E.Use(game, { dz: Infinity, how: t => { const h = useHow.get(t) || LOOSE; return t === held ? Object.assign({}, h, { range: Infinity, arc: Math.PI }) : h; } });   // (dz: the yard's things are used from the ground they stand on, as before)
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
  held = south('held') || null; if (held) return [held];                    // (what he is busy with that the same button ends: the seat he is on, the book he reads)
  if (find || handing || !mover.onGround || noHands()) return null;
  if (mover.holding) {   // (a light thing in his hand: the villager, to give it to; and his hands full, what the grounds have that a free hand or a shoulder works: the engine's HANDS FULL)
    const out = mover.holding.carry === 'hand' && !mover.lifting && person(yrig) && handy() ? [vill] : []; if (!mover.lifting && person(yrig)) south('usable', out, false, true);
    return out.length ? out : null;
  }
  const out = [], free = bladeFree() && !blade.busy && person(yrig);
  if (free) {
    if (chest.shape === 'chest') out.push(chest);
    if (herb.gone <= 0) out.push(herb);
    out.push(lever, vill);
    if (mover.y > bench.seatY + 1) out.push(bench);
    if (tree.up && tree.grow >= 1) out.push(tree);
    out.push(ROD);
    if (takeable()) out.push(sentry);
    if (downAt()) out.push(DOWN);
  }
  south('usable', out, free); racksUsable(out, free);
  return out.concat(loose());
}
/** the thing of the yard's own the use button would work now (the chest, the lever, the villager...), or null */
const inReach = () => { const t = useBtn && useBtn.thing; return t && useHow.has(t) ? t : null; };
/** a useHow field of the thing it has, by the thing as it is now (id, word: a string, or a function of the thing), or undefined */
const howOf = (t, k) => { const v = (useHow.get(t) || LOOSE)[k]; return typeof v === 'function' ? v(t) : v; };
/** the use button's word on the band and by touch where the thing it has says one of its own (word: 'get_up', 'close'), else null */
const useWord = () => { const t = inReach(); return t ? howOf(t, 'word') || null : null; };
/** is he beside a crate or a stone block, where the pull button takes hold of it and is no guard? */
const atBlock = () => [...boxes, ...blocks].some(b => Math.abs(b.px - mover.x) < b.hx + mover.r + 4 && Math.abs(b.py - mover.y) < b.hy + mover.r + 4);
// by touch a button says what it does where he stands (the new version's: touchWord)
const byTouch = () => /touch/.test(game.input.lastDevice || '');
const touchWords = () => {
  if (!byTouch() || !TOUCH.el) return;
  const fishing = find && find.what === ROD && find.ph === 1, pick = !mover.holding && loose().some(t => Math.hypot(t.x - mover.x, t.y - mover.y) < t.r + mover.r + 8);
  touchWord('attack', mover.holding ? 'throw' : strikeWord() || thing());
  if (wheels) touchWord('pgReady', wheels.things.open ? 'gestures' : wheels.gestures.open ? ['feelings', 'ease', 'close', 'gestures_alone'][wheels.gestures.page] : person(yrig) ? 'things' : 'gestures');   // (what its next tap does)
  touchWord('interact', mover.holding && !held ? (inReach() === vill ? 'give' : inReach() ? useWord() || 'use' : mover.holding.carry === 'hand' ? 'put_down' : 'throw') : fishing ? 'pull' : inReach() ? (inReach() === vill && vill.has && handy() ? 'take_back' : useWord() || 'use') : pick || (useBtn && useBtn.thing) ? 'grab' : 'use');
  touchShown('interact', !!mover.holding || !!fishing || pick || !!(useBtn && useBtn.thing));   // (there while it has something to do, as the game's own is: the touch layer shows it by the game's prompt, which the yard's new version has none of)
  touchWord('sprint', fishing ? (find.s === 'out' ? 'reel' : 'cast') : mover.swinging ? 'reel' : 'sprint');
  touchShown('sprint', fishing || !!mover.swinging || !rimSprints());
  touchWord('lock', lockOn ? 'unlock' : 'lock');
  touchWord('pull', mover.swinging ? 'pay_out' : mover.shoving || mover.pulling || atBlock() ? 'pull' : 'block');
};
/** are his hands his own: nothing he holds, hangs from, climbs, sits on, works or uses has them */
const handsOwn = () => { const m = mover; return !(m.holding || m.lifting || m.gliding || m.hanging || m.onPole || (m.onRail && !m.onRail.ride) || m.prone || m.onLadder || m.swinging || m.swimming || m.crawling || m.wall || m.downed || m.seated || m.operating || m.kneeling || m.does('read') || m.does('examine') || (m.action && m.action.name === 'round') || (cs && cs.broomOut) || find); };
/** sits he at ease: on a bench, his hands his own (no wheel, no reins, no table before him, no bed): what says so may be held and used there (THINGS: seat). canPress: may the attack button be D's now */
const atEase = () => { const S = mover.seated; return !!S && !mover.seating && !!S.front && !(S.hands || S.tuck || S.lie || S.inside || S.astride) && !mover.holding && !mover.operating && !mover.kneeling; };
const canPress = D => (D && D.free ? D.free(mover) : bladeFree() || (!!D && !!D.seat && atEase() && !mover.action));
let pressing = null, hadReady = null, hadBy = null;   // (pressing: { D, m, s }: the button held on since D's press by the body m, s seconds of it; hadReady, hadBy: the thing last told that it is his, and the body it was told of)
const letGo = () => { const P = pressing; pressing = null; if (P && P.D.let) P.D.let(P.m, P.s); };
/** what is his now told so, and what was his before told that it is no more. Asked for at each step and on the attack button's own press, which takes out what was put away and uses it at once: it is told of
 *  before that press, and the press is not let go for it. A new body of his (a reset point) is told of anew: what take() set on the old one went with it */
function tellReady() {
  const id = readied(), D = id ? THINGS[id] : null; if (D === hadReady && (!D || hadBy === mover)) return;
  letGo(); if (hadReady && hadReady.quit) hadReady.quit(hadBy); hadReady = D; hadBy = mover; if (D && D.take) D.take(mover);
}
/** a rack's weapon, or what goes on his left arm, on its way from its peg into his hand, or back (yrig.peg, which atPeg and offAt draw it by; else null): k as his hand goes to the peg, is there and comes away (the engine's reach, by its
 *  beats), all of it on the step it becomes his, and soon none where a blow or a guard breaks the reach off; low: how far over its grip his hand has it there; t: how long yet it is drawn so, for the engine's own way to his hip or his
 *  back dies out in a few steps after the reach has ended; off, way: how it stands on the rack (THINGS: hung there, onRack), and the way that faces */
function pegStep(id, D, dt) {
  const A = D && (D.weapon || D.off) && taking && !taking.done && taking.o.thing === id ? taking : null, P = yrig.peg && yrig.peg.id === id ? yrig.peg : null, t = A ? .2 : P ? P.t - dt : 0; if (!A && !P) { yrig.peg = null; return; }
  const [a, b, c] = A ? A.beats.map(q => q[1]) : [], want = A ? ease(E.clamp(Math.min(A.t / a, (a + b + c - A.t) / c), 0, 1)) : 0, k = P ? E.approach(P.k, want, dt * (A ? 8 : 20)) : want;
  yrig.peg = k > 0 || t > 0 ? { id, k, t, low: gripOf(D) - D.at.up - (D.hilt || 0), off: D.off ? D.onRack : null, way: RACKS[D.rack].facing === undefined ? Math.PI / 2 : RACKS[D.rack].facing } : null;
}
/** what the attack button does with what he has ready, where that is no cut and no aim (THINGS: press, hold, let), and how much of it is in his hands (yrig.ready, which inHands draws). Each step, after his body's */
function thingStep(dt, I) {
  tellReady(); const id = readied(), D = id ? THINGS[id] : null;
  if (pressing) { if (!I.down('attack') || !canPress(pressing.D)) letGo(); else { pressing.s += dt; if (D.hold) D.hold(mover, pressing.s, dt); } }
  if (D && D.step) D.step(mover, dt, I); armStep(dt); loadStep(D, dt); pegStep(id, D, dt);
  const R = yrig.ready || (yrig.ready = { id: null, k: 0, D: null }), busy = s => handWork(s).some(A => A !== taking && !(D.does && D.does.includes(A.name))), on = D && D.worn ? !(D.gone && D.gone(mover)) && !mover.seated : D && D.hand && handsOwn() && !(D.gone && D.gone(mover)) && !(D.side >= 0 || D.side === undefined ? busy(1) : false) && !(D.side <= 0 ? busy(-1) : false);
  if (D && D.hand && R.id !== id) Object.assign(R, { id, D, k: taking && !taking.done ? 1 : 0 });   // (off its peg it is in his hand at once: his hand is there)
  R.k = R.D && R.id === id ? E.approach(R.k, on ? 1 : 0, dt * 9) : 0;
}
/** the words of his figure's state that what he has ready brings (THINGS: state), or null */
function thingState() { const D = THINGS[readied()], off = D && D.off ? { off: yardOff(D.off) } : null, own = !D || !D.state ? null : typeof D.state === 'function' ? D.state(mover) : D.state, A = armState(); return off || own || A ? Object.assign({}, off, own, A) : null; }
/** no more his at once: another hero, another version, the yard left */
function thingOff() { letGo(); if (hadReady && hadReady.quit) hadReady.quit(hadBy); hadReady = hadBy = null; if (yrig) yrig.ready = yrig.peg = null; }
/** what he does that has a hand of his (side -1: the left): work that takes that arm (its mask), or any action that puts that hand to something (its contacts: the wall he vaults, a lever). What he
 *  had in it is away until that is done or broken off. A gesture asks nothing of his hands: he shrugs, and waves, with what is in them */
const handWork = side => actsOn().filter(A => { const e = A.spec, h = side < 0 ? 'handL' : 'handR', m = e.mask === 'arm' ? A.side < 0 ? 'armL' : 'armR' : e.mask;
  return A.rank !== 'gesture' && ((e.contacts || []).some(c => c.limb === h || (c.limb === 'hand' && A.side < 0 === side < 0)) || (A.rank === 'work' && (E.MASKS[m] || []).includes(h))); });
const handBusy = side => handWork(side).length > 0;
/** what is in his left hand as he drinks or eats: a flask, an apple (rig.meal, for the weapon 'swordbow'). At the cottage's table it is the cup and the bread of the table (mealHand) */
function mealStep() {
  const A = person(yrig) && !atTable() ? mover.does('drink') || mover.does('eat') : null, u = A ? A.u : 0, up = (a, b) => ease(E.clamp((u - a) / (b - a), 0, 1));
  yrig.meal = !A ? null : A.name === 'drink' ? { flask: true, k: up(0, .12) - up(.88, 1), tip: up(.14, .3) - up(.72, .86) } : { k: up(0, .1) - up(.84, .94), bit: u > .33 };
}
/** what his aim says, after his body's step (mover.aiming, nocked, drawn), for the rest of the yard: bow.st 'draw' from the press until it is loosed and 'loose' as his arms come down, bow.k the draw, bow.up how far his arms are up with
 *  the bow, bow.out whether it is in his left hand (1) or on his back (0); and what he aims with let fly on the step the body says it is loosed (THINGS: fly) */
function bowStep(dt) {
  const B = bow, m = mover, has = person(yrig) && PS.ready === 'bow' && !PS.away, D = THINGS[thing()];
  if (m.aiming) for (const A of [...handWork(-1), ...handWork(1)]) if (A !== m.action) A.cancel();   // (an aim wants both his hands: a drink is broken off, a lamp put away)
  { const H = has && yrig.hand && yrig.hand('L'), P = H && inBoth() && yrig.tip && yrig.tip(); B.out = P && Math.hypot(P[0] - H[0], P[1] - H[1], P[2] - H[2]) < 5 * (mover.size || 1) ? 1 : 0; }
  if (m.loosed && D.fly && !(D.shots && !(D.n > 0))) D.fly(m.loosed, m);
  B.st = !m.aiming ? null : m.loosed ? 'loose' : B.st !== 'loose' || m.nocked ? 'draw' : B.st;
  B.k = m.drawn || 0; B.nock = has && B.st === 'draw'; B.up = E.approach(B.up, B.st && has ? 1 : 0, dt * (B.st ? 9 : 5));
}
/** an arrow off his bow, at the speed of its draw: at what he aims at, where that is a thing (its arc reckoned to come down on it), else the way he aims */
function arrowLoose(pw, ball) {   // (ball: the range's, thrown from his other hand, slower and higher)
  const H = yrig.hand(ball ? 'R' : 'L'), [x, y, z] = overWall([mover.x + H[0] - yrig.x, mover.y + H[1] - yrig.y, mover.z + H[2] - yrig.z]);   // (from that hand, whatever his size: where his figure has it, and his figure's step comes after this one, so he has gone a little since)
  const T = mover.aimAt && typeof mover.aimAt === 'object' ? mover.aimAt : null, sp = ball ? 120 + 120 * pw : 170 + 230 * pw, th = T ? Math.atan2(T.y - y, T.x - x) : mover.aimYaw, far = T ? Math.max(1, Math.hypot(T.x - x, T.y - y)) : 0, tt = far / sp;
  arrows.push({ x, y, z, vx: Math.cos(th) * sp, vy: Math.sin(th) * sp, vz: T ? ((T.z || 0) + (T.h === undefined ? 5 : T.h * .5) - z) / tt + 80 * tt : ball ? 45 : 14 - 20 * (1 - pw), pw, ball: ball ? 1 : 0, life: 1.5, stuck: 0, d: [Math.cos(th), Math.sin(th), 0] });
  sfx('whoosh'); say(ball ? W('say.ball') : pw > .9 ? W('say.full_draw') : W('say.arrow'));
}
/** a hit has cost him a heart; out: it was his last, and he is down, and comes round mended */
function heartLost(out) { beaten = 0; hp.t = .8; sfx('hurt'); if (out) { hp.n = 0; game.shake(3); find = { what: FALLEN, t: 0, ph: 0 }; } else hp.n = Math.max(1, hp.n - 1); }
/** the villager: his eyes follow the hero, he turns to him and waves as he comes near, and talks when spoken to */
function villStep(dt) {      const dv = Math.hypot(mover.x - vill.x, mover.y - vill.y), talking = !!find && find.what === vill;
      if (vill.home === null) vill.home = vill.facing = toCamera() + .5;
      if (villWith(dt)) return;                                         // (somebody has his hand, or is in his arms: THE COMPANY)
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
      vill.rig.update(dt, Object.assign({ x: vill.x, y: vill.y, z: 0, vx: vill.vx || 0, vy: vill.vy || 0, facing: vill.facing, gait: true, lookAt: dv < 90 ? mover : null }, vill.has ? { carryHand: 1 } : null,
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
  const m = new E.Mover({ x, y, z, vault: 16, acrobatics: true, grab: true, lively: true, hitSides: true, clearance: true, crouchSlide: true, forces: true, rollOn: true, swingDive: true, sidle: true, swim: ['deep'], swimUnder: true, ledge: true, shove: true, staminaMax: 100, poles: POLES, rails: RAILS, analog: true, crawl: true, wade: ['water'], cut: .45, bonk: true, airSteer: true, landBySpeed: true, twirlSpin: true, walkOff: true, hillSlide: true, traction: true, brace: true, gripSlip: true, kickOff: true, plunge: true, stumble: true, hotGround: true, breakfall: true, guard: true, guardButton: 'pull', cover: true, aim: true, setDown: { things: () => [...loose(), ...southAll('goods')] }, riseRunning: true });   // (cut: a jump as high as its button is held, a tap a hop: the plan's C5; bonk: a wall met flat out throws him back and sits him down: C6; airSteer: in the air he keeps his speed and steers by what he committed to: C3; landBySpeed: a landing as hard as the speed he met the ground with, on one curve: C2; twirlSpin: a quick full turn of the stick twirls, the engine's own count: F5; walkOff: it says when it has gone off an edge with no jump, offEdge: C4; hillSlide: on ground too steep to stand on he sits down and slides: D3; traction: he minds the grip of the ground under him, the map's table GRIP and the icy slope's types: D4; brace: it says how hard the floor it rides pushes it, the lift and the raft: D5; clearance: he minds what is over his head, and ducks, crawls or is stopped by it: D6; crouchSlide: crouch pressed at a sprint drops him onto a hip, feet first, and he comes up running: H6; forces: the map's wind, its belt and its current move him, and he braces against them: G4; rollOn: the roll he lands a long drop in keeps the speed he came down with, and he is running as it ends: C9; swingDive: flung off the rope he flies as a dive, his chest to where his flight goes: A3; sidle: on a shelf too narrow to walk he turns his back to the wall and shuffles along it, and into a gap too narrow for his shoulders he turns sideways and goes through: H7; guard: a blow met on his guard from in front is stopped, and one met as it goes up is parried, by the pull button where there is nothing to pull: G6; cover: in the street the stick held into a wall puts his back to it, and past its end or over its top he peeks: H8; aim: the bow drawn on the move, by the attack button while it is what he has ready: F13; setDown: what he carries goes down on a table or a shelf before him, at its height: F9; riseRunning: with the stick held, the end of a vault, a climb up, a roll, a slide or a get-up is already the run: C1. guard and aim the yard switches each step, as his hands have it, and cover by where he is)
  bodyAs(m); m.facing = f || 0; m.ladders = LADDERS; WIRE.px = null;   // (ladders: the plan's E4, the engine's section 19b)
  m.stairs = true;   // (a house's stairs, the engine's switch: he walks up one of the stone steps and the cottage's flight, and down one without falling, step and stepDown 3; the engine's own step is 2)
  // (vault: 16, where the engine's own is 14: the knee-high blocks are 16 high, so a running jump at one is the vault they
  // were built for. Nothing else in the yard has a top between 14 and 16, so nothing else changes)
  m.tire.climb = 36; m.tire.climbJump = 30;   // (the cliff's own cost, where the engine's is 9 a second and 14 a leap: he climbs nowhere else, and at the engine's the yard's breath of 100 would last four cliffs. At these one climb of it takes most of his breath: a long way round or a wait on the wall, and it runs out and he lets go. On the ground it is back in three seconds)
  m.lift = b => Math.hypot(b.x - FAN.x, b.y - FAN.y) < FAN.r ? FAN.lift * E.clamp((FAN.top - b.z) / 40, 0, 1) : 0;   // (the fan's updraft: what a glider rises at over it)
  m.notice = () => { const N = [vill, lever, bench]; if (!(sentry.lie > 0 || sentry.up)) N.push(sentry); if (tree.up) N.push(tree); if (rod.k <= 0) N.push(ROD); if (chest.shape === 'chest') N.push(chest); if (herb.gone <= 0) N.push(herb); for (const s of slimes) if (s.dead <= 0) N.push(s); for (const p of pots) if (p.gone <= 0 && p !== m.holding) N.push(p); return N.concat(southAll('notice')); };   // what he gives a look as he comes by: his head turns to the nearest of these in front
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
  if (PS.version !== 'new') return false; dropWants();
  handQuit(); for (const t of [...pots, ...carries, ...slimes]) if (t.heldBy) { t.heldBy = null; t.thrown = null; }
  GALE.t = 0; if (GALE.blowing) { GALE.blowing = false; map.wind = null; }   // (a gust is over, and the strip's calm begins again)
  if (id === 'carry') for (const p of carries) Object.assign(p, { x: p.home[0], y: p.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null });   // (and that station's two things are back at their places)
  find = null; lockOn = false; guard = false; handsStill(); hp = { n: 3, t: 0 }; if (RC && RC.playing) RC.stop(0);   // (out of hearts and lying there too: he is whole again and the fall's clip lets go of him)
  Object.assign(bow, { st: null, up: 0, k: 0, nock: false }); arrows = []; gest = null; hideWheels();   // (what he has ready stays his: a reset point is a place, not a new visit)
  mover = makeMover(s[0], s[1], s[3], s[2]); south('reset', id);
  if (yrig && yrig.snap) yrig.snap(mover.rigState());   // (his figure with it, in the pose of a stand there and nothing left of what it was doing: the plan's B2, rig.snap. A body that is no person's has none)
  return true;
}
/** the open floor nearest (x, y) at the ground's level, clear of the yard's things: where the game's hero can stand. He
 *  climbs nothing (deep water is his to swim; the steps, the ledges and the beam are walls to him) */
function groundNear(x, y) {
  const free = (px, py) => {
    const cx = Math.floor(px / T), cy = Math.floor(py / T); if (cx < 1 || cy < 1 || cx >= map.w - 1 || cy >= map.h - 1) return false;
    const i = cy * map.w + cx; if (map.cells[i] !== 0 || map.blocked[i] || map.floorTags[i] === 'deep') return false;
    return ![...map.solids, ...(cs && cs.trap ? [cs.trap.solid] : [])].some(s => Math.abs(s.x - px) < (s.hx || 6) + 7 && Math.abs(s.y - py) < (s.hy || 6) + 7);   // (each by its box's middle: a flight's steps stand off the foot they are placed by; and the trapdoor's hole, open or shut)
  };
  if (free(x, y)) return [x, y];
  for (let r = 4; r < 420; r += 4) for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (free(px, py)) return [px, py]; }
  return [C(16), C(18)];
}
/** the game version's training dummies (92-gallery.js's), where the new version's slimes hop and where the ring's straw men stand: something for his skills
 *  to strike, that never strikes back */
function dummies() {
  for (const [x, y] of [...[[5, 22], [8, 24], [10, 21]].map(q => q.map(C)), ...STRAW]) { const m = spawnMonster('dummy', x, y, { instant: true }); if (m) { m.homeX = m.x; m.homeY = m.y; m.noLoot = true; m.facing = -Math.PI / 2; } }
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
  villStep(dt); sentryStep(dt); drillStep(dt, true); south('still', dt);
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
      floorTex: (x, y, tag) => (YARD_FLOORS[tag] || E.tex.grass)(x, y),
      friction: GRIP, depth: { deep: POND.deep }, carry: { belt: YBELT.v },
      chunks: true });   // (chunks: its floor is baked in squares as the camera comes to them, as the engine bakes a big map's by itself. At 84 columns and more the four views' whole floors are 79 MB, over the 64 a map keeps: side by side, each frame would bake one of them anew)
    { const front = map.isFront.bind(map); map.isFront = (cx, cy, view) => (map.cell(cx, cy) === HOUSE.wall ? !view.isTop && view.pitchDeg <= 75 && indoors(cx, cy, view) : map.cell(cx, cy) === SHAFT.wall ? shaftNear(cx < SHAFT.c0 ? -1 : 1, view) : front(cx, cy, view)); }   // (the house stands in the open: indoors says which of its walls are low; and so does the court's shaft)
    for (const [d, ...cols] of POND.shelves) for (const [cx, r0, r1] of cols) for (let cy = r0; cy <= r1; cy++) map.setDepth(cx, cy, d); POND.dives = 0;   // (the pond's bed comes up in two shelves toward its east shore: the plan's E8)
    for (let cy = STREAM.r0; cy <= STREAM.r1; cy++) for (let cx = STREAM.c0; cx <= STREAM.c1; cx++) map.setCarry(cx, cy, STREAM.v); Object.assign(GALE, { t: 0, blowing: false, gusts: 0 });   // (the channel's water runs south, by the cell: the plan's G4)
    tufts = []; map.floorTags.forEach((tag, i) => { if (tag === 'tall') for (let k = 0; k < 3; k++) { const cx = i % map.w, cy = Math.floor(i / map.w); tufts.push([cx * T + 2 + E.hash2(cx * 3 + k, cy) * 12, cy * T + 2 + E.hash2(cx, cy * 3 + k + 9) * 12, 8 + E.hash2(cx + k, cy + 5) * 4]); } });
    const sp = spotOf((data || {}).station, 'yard'), at = sp ? { x: sp[0], y: sp[1] } : map.find('hero');   // (a station's reset point, by its address; else the start)
    mover = makeMover(at.x, at.y, sp ? sp[3] : 0, sp ? sp[2] : 0);
    blade = new E.Combo(['slash', new E.Attack('backslash', { a1: 2.2, z1: -3 }), new E.Attack('spin', { z0: -12, z1: -12 }), new E.Attack('spin', { z0: -9, z1: -9, reach: 11, wind: .07, active: .36, recover: .3 })], { window: .32 });   // the Wanderer's own three cuts (Emberdeep's), and a fourth that is never chained into: the wound-up spin cut
    raft = map.solid('pgRaft', C(7), C(9), 0); lift = map.solid('pgLift', C(26) - 8, C(4), 0); map.solid('pgPost', RINK.x, RINK.y, 0); map.solid('pgBrazier', BRAZIER.x, BRAZIER.y, 0); COALS.stings = 0; Object.assign(FELT, { n: 0, step: 0, jump: 0, land: 0, splash: 0, hold: 0, release: 0, beat: 0, head: 0, fire: false });
    chest = map.solid('chest', C(15), C(16), 0); chest.shutT = 0; herb = { x: C(19), y: C(17), gone: 0 }; find = null; hp = { n: 3, t: 0 };
    map.solid('pgLever', C(17.5), C(8), 0); lever = { x: C(17.5), y: C(8), h: 16, on: true, k: 1 }; raftT = 0; raftV = 1;   // (at the foot of the circuit's hill: nearer the pond its crest hid it, whole in the Brawler view)
    bench = map.solid('pgBenchBack', C(30), C(13) - 1.75, 0); bench.shape = 'pgBench'; bench.o.bias = .0001; bench.seatY = C(13); sitO = [0, 0];   // a bench to sit on (seatY: the middle of its plank; a bias: sorted whole, for its back alone is solid and he sits before it)   // a lever by the pond: it stops the raft and starts it
    tree = Object.assign(map.solid('pgTrunk', TREE.x, TREE.y, 0), { up: true, hits: 0, shake: 0, fall: null, grow: 1, back: 0, h: 34 }); axe = { k: 0, stump: 0 }; rod = { k: 0, lag: null, tip: null, w: 0, pk: 0, fl: null, rings: [], n: 0 };   // a tree to chop (hits: blows taken; fall: on its way over; grow: 0..1 as it comes back) and its axe (k: 0..1 in his hand; stump: 0..1 stuck in the stump, not the trunk)
    vill = { x: C(27), y: C(11), z: 0, h: 26, facing: null, home: null, rig: new E.Humanoid(VRIG), met: false, waveT: 0, line: -1, has: null }; handing = null; if (CLIPS) Mocap.drive(vill.rig, CLIPS);
    boxes = [[20, 23], [23, 22], [26, 24]].map(([cx, cy]) => Object.assign(map.solid('crate', C(cx), C(cy), 0, { scale: 1.6 }), { pushable: true }));
    blocks = [[47, 22], [49, 24]].map(([cx, cy]) => Object.assign(map.solid('pgBlock', C(cx), C(cy), 0), { pushable: true }));   // two stone blocks on the paved patch, each on a tile's middle
    sentry = { x: POST.x, y: POST.y, z: 0, r: 5, h: 26, facing: POST.facing, rig: new E.Humanoid(SRIG), lie: 0, up: null, hit: false };
    weight = { t: 0, x: WEIGHT.x, y: WEIGHT.y, z: WEIGHT.z, way: 1, on: false, hits: 0 };
    drill = { x: drillPost()[0], y: drillPost()[1], z: 0, facing: Math.PI / 2, rig: new E.Humanoid(DRIG), att: new E.Attack('slash'), a: -Math.PI / 2, cool: 1.1, n: 0, on: false, last: null, word: null, hits: { flinch: 0, stagger: 0, down: 0 } };   // (the drill's sentry, at his post: the plan's G8)
    { const S = NARROW.shelf, G = NARROW.gap; map.solid('pgShelf', (S.x0 + S.x1) / 2, S.y + S.deep / 2, 0); for (const j of [-1, 1]) map.solid('pgSlab', G.x + j * (G.wide + G.deep) / 2, G.y, 0); }   // (the shelf on the wall's south face, and the two stones side by side with the gap between them: the plan's H7)
    BEAMS.bumps = 0; for (const [x, h] of BEAMS.list) { map.solid('pgBeam', x, BEAMS.y, h); for (const j of [-1, 1]) map.solid('pgBeamPost' + h, x, BEAMS.y + j * (BEAMS.len / 2 + 2), 0); }   // (the four beams, each on its two posts: the plan's D6)
    log = { t: 0, x: LOG.x, z: LOG.z, way: 1, on: false, hits: 0, rolls: 0 }; map.solid('pgLogPost', LOG.x, LOG.y - LOG.post, 0); map.solid('pgLogPost', LOG.x, LOG.y + LOG.post, 0);   // (the swinging log and its frame's two posts: the plan's G7)
    pots = [[3, 24], [6, 25], [10, 25]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 5, gravity: 700, friction: 6 }), { h: 10, home: [C(cx), C(cy)], gone: 0 }));
    reachFor = null; carries = CARRY.map(c => Object.assign(new E.Body({ x: C(c.at[0]), y: C(c.at[1]), r: c.r, gravity: 700, friction: 6 }), { h: c.h, carry: c.carry, id: c.id, shape: c.shape, home: [C(c.at[0]), C(c.at[1])] }));   // (the lantern and the boulder: the plan's F10)
    START.pot = Object.assign(new E.Body({ x: C(2), y: C(2), r: 5, gravity: 700, friction: 6 }), { h: 10, home: [C(2), C(2)], gone: 1e9 }); pots.push(START.pot); START.go = null; START.last = null;   // (the tool's own pot, gone until he is started with it in his hands: starting again at once)
    slimes = [[4, 21], [8, 23], [11, 21]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 6, gravity: 700, friction: 5 }),
      { h: 12, home: [C(cx), C(cy)], hop: Math.random(), dead: 0, dizzy: 0, blob: new E.Blob(SLIME) }));
    prop = null; ACTS.show = null; yt = 0; guard = false; lockOn = false; hardT = 0; wasDown = false; beaten = 0; cheerT = cheerP = 0; landing = null;
    bow = { st: null, up: 0, out: 0, k: 0, nock: false }; arrows = []; coil = { on: false, armed: false, t: 0, k: 0, pw: 0, ring: 0, rx: 0, ry: 0, rr: 0 };   // what he aims with (bowStep): st 'draw' or 'loose' while he aims, k the draw; and of the bow, up: raised, out: in his hand, nock: an arrow on its string
    PS.ready = 'sword'; PS.away = false; PS.stow = 'hip'; gest = null; wheels = makeWheels(); useBtn = makeUse();   // (each visit begins with the sword in his hand)
    south('enter'); racksEnter();                                       // the south side's grounds: their things placed, and the racks
    enterWorld(yardStage(at));   // the yard as Emberdeep's world: the game's hero code and the new version's E.Mover on one map
    game.cam.bounds = yardBounds;   // (the world's own bounds, with room above for a body on a high top)
    playEnter('yard', data);   // (his body: yrig, the hero's own; the version, the keys, the touch bar)
    south('turned', PS.version); if (PS.version === 'game') { const g = groundNear(at.x, at.y); PGH.x = g[0]; PGH.y = g[1]; dummies(); } else { PGH.x = at.x; PGH.y = at.y; }
    PGH.facing = PGH.aim = sp ? sp[3] : 0;
    feed.last = {};   // (the place's name is the level card's: playEnter)
  },
  exit() { thingOff(); south('sleep'); ED.foes.length = 0; rimStep(null, true); playExit(); },
  update(dt) {
    if (updateUI(dt) || ED.mode !== 'playground') return;   // (a panel up, or the scene left)
    if (playKeys(dt)) return;
    const I = game.input; yt += dt; feed.t = Math.max(0, feed.t - dt); feed.now = [];
    raftV = E.approach(raftV, lever.on ? 1 : 0, dt * 1.5); raftT += dt * raftV; lever.k = E.approach(lever.k, lever.on ? 1 : -1, dt * 9);   // (the raft slows to a stop and gets going again, as the lever says)
    map.moveSolid(raft, C(7) + 56 * Math.sin(raftT * .45), raft.py, 0);   // before the bodies: what stands on them goes with them
    map.moveSolid(lift, lift.px, lift.py, liftZ(yt));
    if (PS.version === 'game') { gameStep(dt); return; }   // the game's own hero code: the rest is the new version's
    south('step', dt, I); ailStep(dt); errandStep(dt); propStep(dt); lightsStep(dt); friendsStep(dt);   // the south side's things before the bodies: what moves, what is worked, what he drives; the last steps to one; and the bench's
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
        if (fallenStep(F, dt, I)) { /* (a person: down on his face, and somebody comes: THE COMPANY) */ }
        else if (mover.swimming) { find = null; hp.n = 3; hp.t = .8; if (K && K.playing) K.stop(.15); }   // (knocked into deep water: it wakes him)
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
    else if (I.pressed('interact') && inReach() && (racksUse(inReach()) || south('use', inReach()))) { /* (a peg of a rack, or a thing of one of the south side's grounds: the ground has done it) */ }
    else if (I.pressed('interact') && !noHands()) {                     // the use button: open the chest or pick the herb in front of it, throw what it holds, or take the nearest pot or dizzy slime
      const what = inReach(), hands = what === vill && (mover.holding || (vill.has && handy()));   // (the lantern in his hand or the villager's: the press is theirs, hand to hand)
      if (hands) handStart(mover.holding ? vill : mover);
      else if (what === vill) { vill.line = (vill.line + 1) % VILL_LINES.length; say(W('say.talking')); if (RC) RC.play('Idle Listening', { fade: .3, out: .3, until: null }); }   // (he listens: captured, where the page has it. until: null: pressed at a run he is still slowing as it starts, and with the frame on a clip of the whole body lets go of a body that moves; the talk holds him for its time) (not words: captured clips' names)
      if (what === lever && RC) RC.play('Interact', { speed: 1.5, fade: .1, out: .22, until: null });   // (the captured reach, where the page has it; until: null as the listening has it, a line up) (not words: captured clips' names)
      if (what === DOWN) { mover.play('climbUp', { to: DOWN.to, from: DOWN.from, reverse: true }); say(W('say.climb_down')); sfx('bump'); }   // the way down: the climb up played backwards (he turns his back to the drop, lowers himself to hang and lets go to its foot)
      else if (what === sentry) { mover.play('takedown', { other: sentry, aerial: mover.z > sentry.z + 20 }); say(W('say.takedown')); sfx('whoosh'); }   // the takedown: from behind on his own ground, or a leap down onto him from the top over his post
      else if (what && !hands) find = { t: 0, what, sp: E.clamp(Math.hypot(mover.vx, mover.vy), 50, 95), ph: 0, sx: E.clamp(mover.x, bench.x - 8, bench.x + 8) };   // (ph, sx: the bench's, how far into sitting he is and his place on it)
      else if (hands) { /* (given, or taken back: handStart's) */ }
      else if (mover.holding) { if (mover.holding.carry === 'hand' || mover.holding.rig) { mover.putDown(); sfx('select'); } else { mover.toss(); sfx('whoosh'); } }   // (a light thing is set down, the attack button throws it; anything else is thrown)
      else {
        const near = loose().sort((a, b) => (b === useBtn.thing) - (a === useBtn.thing) || Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y));   // (the one the prompt names first, then the nearest)
        let got = false; for (const t of near) if (mover.take(t)) { sfx('pickup'); got = true; break; }
        if (!got && useBtn && useBtn.thing && near[0] === useBtn.thing) reachFor = { what: near[0], t: .8, stick: pushed() };   // (at a run the prompt leads him by a moment, the engine's E.Use: a press on it is kept until his hands reach the thing, he taking the last step to it)
      }
    }
    else if (I.pressed('attack')) {                                     // the attack button: what he carries, thrown; else what his hands have ready, drawn again on this press if it was put away
      if (mover.holding && !oneArm()) { if (mover.holding.rig) sfx('bump'); else { mover.toss(); sfx('whoosh'); } }   // (somebody in his arms is not thrown)
      else if (armPress()) { /* (from behind his guard, or out of the saddle, or it loads: FROM BEHIND HIS GUARD) */ }
      else if (awaits()) taking.o.press = I;                            // (three tenths of a second at the most: racksUse)
      else {
        leavePeg(); PS.away = false; gest = null; bladeStep(true); tellReady(); const D = THINGS[thing()];
        if (D.cuts && ringCut()) { /* (on the ring's ground a blow of the engine's, by how he stands) */ }
        else if (D.cuts && bladeFree()) { if (blade.step >= 2 && (!blade.busy || blade.current.phase === 'recover')) blade.cancel(); if (blade.press()) coil.armed = true; }   // (a cut: the next of three, the first again after the third; held, it winds up a spin. The bow's press is read with the bow, below)
        else if (D.press && canPress(D)) { pressing = { D, m: mover, s: 0 }; D.press(mover); }   // (a thing of its own way: THINGS)
      }
    }
    if (!find && !mover.seated && stepsHere() && I.pressed('dodge') && !(mover.ailing && !mover.ailing.jump)) { const m = I.move(), A = mover.quickstep(Math.hypot(m[0], m[1]) > .3 ? game.view.screenDirToGround(m[0], m[1]) : undefined); if (A && A !== true) { STEP.t = game.time; sfx('whoosh', { pitch: 1.3 }); } }   // (in the ring and before the sparring partner: a quick step, his face to it)
    else if (!find && !mover.seated && I.pressed('dodge') && !(mover.ailing && !mover.ailing.jump)) {                                  // the roll button: a dive in the air, and off the ground from a run, as the engine's dive() goes; slower than a run, a roll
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
    {                                                                   // lock held (by touch a tap holds it, and another lets go): its face kept to the nearest slime, or to what a ground has to lock onto (the one it has, while that one is near)
      lockOn = byTouch() ? lockOn !== I.pressed('lock') : I.down('lock');
      const ok = s => s && !(s.dead > 0) && !s.heldBy && Math.hypot(s.x - mover.x, s.y - mover.y) < 190, T = lockOn && !mover.holding && E.targets(mover, [...slimes, ...southAll('targets')].filter(ok), { range: 150, dz: 80 })[0];
      mover.lock = lockOn && !mover.holding ? (ok(mover.lock) ? mover.lock : T ? T.target : null) : null;
      if (byTouch() && !mover.lock) lockOn = false;                     // (nothing near to face: the tap lets go by itself)
      if (!mover.lock && mover.does('handsUp')) mover.lock = { x: mover.x + Math.cos(upF) * 200, y: mover.y + Math.sin(upF) * 200, z: mover.z, aim: true };   // (his hands up: his face kept the way it was, so the stick pulled back backs him off)
    }
    // the bow, while it is what his hands have ready, is the engine's aim (the plan's F13, the engine's section 19a): the attack button nocks an
    // arrow on the press and draws for as long as it is held, in game time, his steps slowed as the string goes back; let go, the arrow flies (arrowLoose),
    // so a tap is a light shot and a hold a hard one. Locked on, he aims at what he is locked on; else at a mark that lies the way he aims (south:
    // the range's); else that way: the right stick's or the mouse's (stickStep's aimA), and with neither the way he faces
    mover.aimPose = THINGS[thing()].aim === 'cast' ? 'bow' : THINGS[thing()].aim || 'bow'; mover.aim = person(yrig) && !!THINGS[PS.ready].aim && !PS.away && !(THINGS[PS.ready].shots && !(THINGS[PS.ready].n > 0) && !mover.aiming) && !manning() && !find && hardT <= 0 && !blade.busy && !mover.hurt && !(cheerP > 0) && !gest && !(cs && cs.broomOut);   // (C3: both hands on the broom, the bow is away and draws nothing)
    mover.aimAt = mover.lock && !mover.lock.aim ? mover.lock : south('mark', aimA) || aimA;
    // and the pull button away from a crate and a block is his guard (the plan's G6, the engine's section 19x), the sword held up across him, or with his hands free his fists: with
    // the bow ready the button is the pull alone (THINGS: guard)
    mover.guard = (!person(yrig) || PS.away || !!THINGS[PS.ready].guard) && !find && !blade.busy && !atBlock() && !(cs && cs.broomOut);   // (C3: both hands on the broom, nothing is guarded)
    mover.cover = !!mover.inCover || inCells(STREET, mover) || inCells(LOW, mover);             // (he takes cover in the street, and behind the range's low wall, alone, where walls stand for it: with it on, the stick held into any wall turns his back to it, so he would lean on none, and turn away from a switch on one as he walked up to it)
    for (const a of arrows) {                                             // arrows in flight: they drop a little, stick where they land, and fell a slime (a weak shot only knocks it dizzy)
      a.life -= dt; if (a.stuck) continue;
      a.x += a.vx * dt; a.y += a.vy * dt; a.z += a.vz * dt; a.vz -= 160 * dt; a.d = E.V3.norm([a.vx, a.vy, a.vz]);
      if (south('struck', a)) continue;                                   // (one of a ground's own things is in its way: the ground says what becomes of it)
      for (const sl of slimes) if (sl.dead <= 0 && !sl.heldBy && Math.hypot(a.x - sl.x, a.y - sl.y) < 8 && a.z - sl.z > -3 && a.z - sl.z < 14) {
        if (a.pw > .55 || sl.dizzy > 0) { sl.dead = 2; sfx('stomp'); } else { const h = Math.hypot(a.vx, a.vy) || 1; sl.vx = a.vx / h * 60; sl.vy = a.vy / h * 60; sl.jump(120); sl.dizzy = 3; sfx('hit'); }
        a.life = 0; break;
      }
      if (a.life > 0 && a.z <= map.heightAt(a.x, a.y) + .6) { a.stuck = 1; a.life = Math.min(a.life, 1.2); a.z = Math.max(a.z, map.heightAt(a.x - a.d[0] * 3, a.y - a.d[1] * 3) + .6); }
    }
    arrows = arrows.filter(a => a.life > 0);
    hardT = Math.max(0, hardT - dt);
    waysHere(dt); mover.climbAny = !!(mover.wall && !mover.wall.way) || onCliff(mover);   // (he climbs at the cliff alone, and goes on climbing wherever a wall he holds takes him)
    if (mover.onGround) offCliff = mover.z > 90 && mover.x < DROP_X0;
    mover.glide = mover.x >= GLIDE_X && ((mover.x < DROP_X0 && mover.y < LANE.r0 * T) || offCliff || mover.gliding);   // (and the sail opens over the east field alone, short of the drop garden and north of the lane, and wherever a leap off the cliff's top takes him: the garden begins two cells past its east end, a quarter of a second at a sprint, and the circuit leaps there. Open, it flies on wherever he steers it)
    { const sl = map.slopeAt(mover.x, mover.y); mover.lively = sl[0] || sl[1] ? ON_A_HILL : true; }   // (on a slope he neither balances nor teeters: the engine's rule for a beam and an edge takes the uphill side of a slope for a drop, since no ground within his step is there, and his arms would go out on every walk across a hill. The rule is the body's, TM's, section 17g: this goes when it knows a slope)
    mover.shove = blocks.some(b => Math.abs(b.px - mover.x) < b.hx + mover.r + 6 && Math.abs(b.py - mover.y) < b.hy + mover.r + 6) ? SHOVE_GRID : true;   // (beside a stone block he pushes and pulls in whole tiles, the Mover's shove: { grid }; a crate goes as far as he pushes it. A step once begun is finished whatever this says next)
    mover.crawl = map.floorAt(mover.x, mover.y) !== 'tall';              // (and in the long grass a crouch sneaks: everywhere else in the yard it crawls)
    rimStep(I);                                                         // by touch, sprint at the stick's rim
    { const ring = aimRun(dt, I) || (!find && !(hardT > 0) && !mover.aiming ? ringRun(I) || startRun(I) : (RING.auto = false, START.go = null, null));   // (the camera ring's run of the eight, the stick let go; or his arrival at a station he was put back at, the bigger playground's third tool)
      mover.update(dt, map, ring ? ring : mover.fallen ? (pushed() ? I : undefined) : find || hardT > 0 ? { move: find && find.walk || [0, 0], jump: I.down('jump'), jumpPressed: !!find && find.what === FALLEN && mover.downed && find.t > 2 && I.pressed('jump') } : I); }    // (his hands are in the chest, or he has just come down hard: the stick waits)
    sailK = mover.gliding ? E.approach(sailK, 1, dt * 5) : 0;
    bowStep(dt); thingStep(dt, I); mealStep(); south('after', dt, I);
    wireStep(dt); coalsStep(dt); startStep(dt); { const on = mover.stumbling > 0; if (on && !PS.stumbling) { PS.stumble = mover.stumbled || 'trip'; sfx(PS.stumble === 'landing' ? 'land' : 'bump'); game.particles.dust(mover.x, mover.y, mover.z + 1, 5, { speed: 30 }); } PS.stumbling = on; }   // (the wire; and a stumble's first step, the engine's section 19d: what began it, a scuff and a little dust, until its pose is drawn)
    if (RC) {                                                           // the captured moves (RC: his body's clip player plays them over its own animation)
      const K = RC;
      if (mover.hurt && !mover.downed && !mover.swimming && !mover.action && !mover.trick && !mover.holding && !(mover.stun > 0)) {            // down from high (the tower): he lands on one knee with a hand to the ground, takes the weight, and gets up
        K.play('Land_Three_Point', { at: .55, fade: .05, out: .3, until: null }); hardT = .38; mover.vx *= .3; mover.vy *= .3; game.shake(2); sfx('thud');   // (until: null: he lands still moving, and with the frame on a clip of the whole body lets go of a body that moves; the two lines under this one end it) (not words: captured clips' names)
      } else if (K.is('Land_Three_Point') && (!mover.onGround || mover.stun > 0 || mover.action || mover.trick || (hardT <= 0 && Math.hypot(mover.vx, mover.vy) > 14))) K.stop(.16);   // (the stick again: up and off) (not words: captured clips' names)
      else if (K.is('Land_Three_Point') && K.time > 1.02 && K.w >= 1) K.stop(.32);   // (the weight taken: he gets up) (not words: captured clips' names)
      const up = mover.downed && mover.action && mover.action.name === 'getUp';
      if (mover.downed && !wasDown) K.play('Death_B', { at: .4, speed: 1.4, fade: .07, hold: true });   // thrown down: off his feet, through the air and flat onto his back (not words: captured clips' names)
      else if (up && !K.is('LayToIdle')) K.play('LayToIdle', { speed: 1.53 / mover.action.duration, fade: .24, out: .16 });   // and up again, in the time the body takes to stand: 1.02 seconds, and longer for a heavier one (not words: captured clips' names)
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
    if (mover.guarding && !guard) leavePeg();                            // (a guard that goes up while his hand is at a peg has the hand)
    guard = mover.guarding;                                              // the sword held up across him; put away, it stays there, and his bare fists are up
    if (guard) gest = null;
    bladeStep(guard);
    if (gestOn() && (guard || blade.busy || find || bow.st || mover.holding)) gestQuit();   // (and one of the engine's gestures gives way to what his hands are asked for)
    if (gestOn()) { mover.idle = 0; mover.fidget = null; }               // (and while he makes one he is not left alone: no fidget begins under it)
    if (gest) { gest.t += dt; mover.idle = 0; mover.fidget = null;      // a gesture lasts its time, or until he moves or something else takes him
      if (Math.hypot(mover.vx, mover.vy) > 14 || !mover.onGround || mover.stun > 0 || mover.downed || mover.action || mover.holding || blade.busy || find || bow.st || (gest.dur > 0 && gest.t >= gest.dur)) gest = null; }
    { const Cc = coil, ok = mover.onGround && bladeFree() && !guard && !find && !bow.st && hardT <= 0 && !mover.holding && !mover.shoving && !mover.pulling;   // the sword button held on after a cut: he winds up for a spin cut, deeper the longer it is held
      if (!I.down('attack') || !ok) {
        if (Cc.on && ok && Cc.k >= .3 && !blade.busy && onSand()) mover.strike({ armed: true, held: true });   // (on the ring's ground: both hands, over his head)
        else if (Cc.on && ok && Cc.k >= .3 && !blade.busy) {            // let go: the spin, as wide as he was wound (a full wind-up fells what it reaches)
          Cc.pw = Cc.k; blade.step = 3; blade.idle = 0; blade.current.spec.reach = 8 + 3.5 * Cc.k; blade.current.start(); Cc.ring = .3; Cc.rx = mover.x; Cc.ry = mover.y; Cc.rr = 24 + 14 * Cc.k;
          say(Cc.k >= 1 ? W('say.great_spin') : W('say.spin_cut'));
        }
        Cc.on = Cc.armed = false; Cc.t = 0;
      } else if (Cc.armed && !blade.busy && !mover.blow && !mover.charging) { if (!Cc.on) { Cc.on = true; Cc.t = 0; } Cc.t += dt; if (Cc.k < 1 && Cc.t >= .95) { say(W('say.wound_up')); sfx('pickup'); } }
      Cc.k = Cc.on ? E.clamp((Cc.t - .1) / .85, 0, 1) : 0; Cc.ring = Math.max(0, Cc.ring - dt);
      yrig.coilK = E.approach(yrig.coilK || 0, Cc.on ? .35 + .65 * Cc.k : 0, dt * (Cc.on ? 2.6 : 7));
      if (Cc.on) { const sp = Math.hypot(mover.vx, mover.vy); if (sp > 38) { mover.vx *= 38 / sp; mover.vy *= 38 / sp; } }   // (wound up he walks)
    }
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
        const a = Math.atan2(s.y - mover.y, s.x - mover.x), out = hp.n <= 1, hit = mover.knock(s, out ? (RC ? undefined : { down: true, lie: 1.8 }) : Math.abs(E.angDiff(mover.facing, a)) > 2 ? { down: true } : undefined);   // (caught from behind he is thrown onto his back, and gets up)
        if (!hit && mover.blocked) {                                    // met on his guard from the front: it bounces off and he slides back a little, and off a block raised just in time it is left dizzy
          s.vx = Math.cos(a) * 80; s.vy = Math.sin(a) * 80; s.jump(110);
          if (mover.parried) { s.dizzy = 3; say(W('say.parry')); sfx('hit'); } else { say(W('say.blocked')); sfx('bump'); }
        } else heartLost(out);
      }
    }
    if (co) slimeMeets();
    touchWords();
    const st = mover.rigState(Object.assign({ frame: true }, inBoth() && !PS.away && !mover.does('sheathe') ? { sheathe: false } : null, mover.riding ? null : { ground: yardGround }, (find && find.what === vill) || handing ? { lookAt: vill } : mover.lock && !mover.lock.aim ? { lookAt: mover.lock } : mover.does('point') ? { lookAt: pointAt() } : {}, blade.state ? { attack: blade.state } : null, coil.on && !blade.state ? { pose: 'coil' } : null, gest ? { pose: gest.id } : null, find ? (find.what === vill || find.what === FALLEN ? null : find.what === tree ? (RC || !find.ph ? null : { pose: 'chop' }) : find.what === ROD ? (RC || !find.ph ? null : { pose: 'fish' }) : find.what === bench ? (RC || !find.ph ? null : { pose: 'seat' }) : find.what === lever ? (RC ? null : { pose: 'touch' }) : { pose: find.what === herb || find.t < .62 ? 'reach' : 'aloft' }) : null, cheerP > 0 ? { pose: 'cheer' } : null, ((vill.near || mover.leading) && !blade.state && !guard) || (find && (find.what === bench || find.what === tree || find.what === ROD) && find.ph) || axe.k > .02 || rod.k > .02 || ((gest || gestOn()) && !inBoth()) || handing || (taking && !taking.done && PS.ready === 'sword') ? { sheathe: true } : null, mover.wading > .02 && yrig.downW > 0 ? { wade: mover.wading * mover.wadeDepth * (1 - .7 * Math.min(1, yrig.downW)) } : null, sitO[1] ? { x: mover.x + sitO[0], y: mover.y + sitO[1] } : null, mover.doing ? null : actState(), thingState(), ...southAll('state'))); yrig.update(dt, st); handStep(dt); if (st.kickOff > .5 && !PS.kicked) say(W('say.kick_off')); PS.kicked = st.kickOff > 0; PS.rails = !!st.climbSlide; if (mover.flopped) { sfx('stomp'); game.shake(1.5); }   // (a belly flop's slap: the engine says the step, the plan's E5)   // (the kick off a hang, as the body says it: the plan's E3)   // (flat on his back in the shallows he lies on the bottom, not under it: he is drawn only a little way into the water)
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
      // stands that tall over the ground under him, from the moment he takes them until he lands again. The zip line goes from
      // the tower's roof to the grass, and is drawn as tall as the figures over the way from its one foot to its other: so is
      // he, for as long as he is on it (railFoot), so that turned across the screen it still runs through his hands. The cliff
      // is the world's: on it his hands are the hold
      if (mover.hanging) PS.lip = mover.hanging.top; else if (!(mover.action && mover.action.name === 'climbUp')) PS.lip = null;   // (pulling himself up onto the top, he climbs from the lip he held)
      if ((mover.onRail && !mover.onRail.slide && !mover.onRail.own) || (mover.swinging && !mover.onGround)) PS.flown = true; else if (mover.onGround || mover.swimming || mover.hanging || mover.onPole || mover.onRail) PS.flown = false;
      if (mover.wall && !mover.wall.way && mover.wall.top - mover.z <= WALL_REACH) PS.lip = mover.wall.top;   // (and on a wall he climbs, once his hands are at its top, that is the lip he pulls up from)
      const hz = PS.lip !== null ? yrig.contacts && yrig.contacts.length ? null : PS.lip : mover.wall && !mover.wall.way ? mover.z + WALL_REACH : mover.onRail && mover.onRail.slide ? railFoot(mover.onRail, railT(mover.onRail)) : PS.flown ? map.groundAt(mover.x, mover.y, mover.r, mover.z) : mover.seated ? 0 : null;   // (a figure whose hands are told the lip is drawn on it by itself: the engine's section 11j; h.lipZ: that lip, for his shadow. lower on a wall his hands are the hold, a reach over his feet: his figure is drawn down from them, so they stay on the rock)
      if (hz !== null) h.holdZ = hz; h.holdK = E.approach(h.holdK || 0, hz !== null ? 1 : 0, dt / (hz !== null ? .12 : .2)); if (!(h.holdK > 0)) h.holdZ = undefined; h.lipZ = hz !== null ? undefined : PS.lip !== null ? PS.lip : st.air && st.shimmy !== undefined ? mover.z + st.hangZ : undefined; }   // (and from the jump that will catch one, as his figure is lowered)
    { const [x, y] = pictureLean(dt); game.focus(mover.x + x, mover.y + y, 16 + Math.max(0, mover.z) * .6); } if (TOOLS.sheet) sheetCams();   // (over him, and where he shoots from a place of his, a way toward that: THE PICTURE LEANS)
    const wet = feed.last.swimming, held = feed.last.wall;              // (afloat until this step: a climb that begins now is the climb out onto a bank; on the cliff until this step: let go with no breath left, he lost his grip)
    watchCommon(mover, mover.downed || (mover.stun > 0 && !whole()));   // (what ails him whole holds him by a stun of its own, and is no knock)
    const m = mover, act = m.action ? m.action.name : null;
    if (act !== feed.last.act && (act === 'vault' || act === 'hopDown' || (act === 'climbUp' && wet))) say(W(act === 'vault' ? 'say.vault' : act === 'hopDown' ? 'say.hop_down' : 'say.climbed_out'));   // (an action of the body's that has a word, as it begins)
    feed.last.act = act;
    flag(m.onPole && !m.perched, 'onPole', W('now.climbing_pole')); flag(m.perched, 'perched', W('now.perched'));
    feel(yrig, mover); cuesOf(m); for (const q of [vill, sentry, drill]) feel(q.rig, null);   // (what he did this step, heard and seen, and the three others near him)
    flag(m.ducking > .2 && m.onGround, 'ducking', W('now.ducking')); flag(m.rolling > 0, 'rollingOn', W('now.rolling_on')); flag(!!m.sidling, 'sidling', W('now.sidling')); flag(!!m.squeezing, 'squeezing', W('now.squeezing')); flag(st.dive !== undefined && !m.onGround && !m.trick && !m.action && !m.swimming, 'ropeDive', W('now.rope_dive'));   // (the plan's C9 and A3: the roll out of a landing that keeps its speed, and the dive he is flung off the rope in, which the body tells only its figure)
    flag(!!m.hipSliding, 'hipSliding', W('now.crouch_slide'));
    flag(GALE.blowing && m.forceBy === 'wind' && m.force > .2 && !(m.lee > .5), 'gale', W('now.wind')); flag(GALE.blowing && m.lee > .5, 'lee', W('now.lee')); flag(m.onGround && !m.swimming && inCells(YBELT, m), 'beltway', W('now.on_belt')); flag(!!m.swimming && inCells(STREAM, m), 'stream', W('now.current'));   // (what moves him: the plan's G4; by where he is, not by what the body says pushes it: washed ashore, its first dry step says a belt's jolt)
    if (m.underwater > 1 && !feed.last.underwater) POND.dives++; flag(m.underwater > 1, 'underwater', W('now.underwater')); flag(!!m.holding && m.holding.carry === 'hand', 'carryHand', W('now.carry.hand')); flag(!!m.holding && m.holding.carry === 'arms', 'carryArms', W('now.carry.arms'));
    flag(m.gliding, 'gliding', W('now.gliding')); flag(m.gliding && m.z < FAN.top && Math.hypot(m.x - FAN.x, m.y - FAN.y) < FAN.r, 'updraft', W('now.updraft'));   // (over the fan, not by his speed upward: a sail opened on the way up of his jump is no updraft)
    flag(!!m.wall && !m.wall.way, 'wall', W('now.climbing_wall')); if (held && !m.wall && !m.action && m.exhausted) { say(W('say.lost_grip')); sfx('bump'); }
    flag(m.onRail && !m.onRail.slide && !m.onRail.own, 'onRail', W('now.monkey_bars')); flag(m.onRail && m.onRail.slide, 'onLine', W('now.zip_line'));
    flag(m.riding === raft, 'raft', W('now.on_raft')); flag(m.riding === lift, 'lift', W('now.on_lift'));
    flag(m.shoving && !m.pulling, 'shoving', W('now.pushing_crate')); flag(m.pulling, 'pulling', W('now.pulling_crate'));
    flag(m.bracing > .2, 'bracing', W('now.bracing')); flag(!!m.slipHand, 'oneHand', W('now.one_hand')); flag(!!m.onLadder && !PS.rails, 'onLadder', W('now.on_ladder')); flag(!!m.onLadder && !!PS.rails, 'ladderSlide', W('now.ladder_slide')); flag(!!m.plunging, 'plunging', W('now.plunge.' + (m.plunging || 'feet'))); flag(!!m.hotFoot, 'hotFoot', W('now.hot_foot')); flag(!!m.burning, 'burning', W('now.burning')); flag(m.stumbling > 0, 'stumbling', W('now.stumble.' + (PS.stumble || 'trip'))); flag(m.sliding, 'sliding', W('now.sliding')); flag(m.onGround && m.grip === GRIP.ice && !m.sliding, 'ice', W('now.on_ice')); flag(m.slip > .3 && !(m.slipped > 0), 'slipping', W('now.slipping')); flag(m.slipped > 0, 'slipped', W('now.slipped'));
    flag(m.balancing, 'balancing', W('now.balancing')); flag(m.panting, 'panting', W('now.out_of_breath')); flag(hp.n === 1, 'limping', W('now.limping')); flag(hp.n <= 0, 'out', W(m.fallen ? 'now.crawls' : 'now.out_cold')); flag(!!find && find.what === tree && find.ph === 1, 'chopping', W('now.chopping')); flag(!!find && find.what === ROD && find.ph === 1, 'fishing', W('now.fishing'));
    flag(m.crawling && Math.hypot(m.vx, m.vy) > 4, 'crawling', W('now.crawling')); flag(m.crouch && !m.crawl && m.onGround && Math.hypot(m.vx, m.vy) > 4, 'sneaking', W('now.sneaking')); flag(m.sprintK > .5 && m.onGround, 'sprinting', W('now.sprinting')); flag(!!m.lock, 'locked', W('now.locked_on')); flag(bow.nock && mover.nocked, 'aiming', W('now.bow')); south('words', m); ailWords(m); wayWords(m); flag(coil.on && coil.k > .15, 'coiling', W('now.winding_up'));
    if (drill.word) { say(drill.word); drill.word = null; }   // (the drill's blow names its weight, over the words a knock and a stumble have of their own: said last)
  },
  draw(r) {
    ED.L.noHud = PS.version === 'new';   // (the new version's HUD is the playground's own parts; the game version keeps the game's)
    if (PS.version === 'new') PGH.drawBias = benchBias(r) || south('bias', r) || 0;
    if (!r.viewport) yardHud(r);   // (before the world: its overlay is drawn first, so the panels, their dim and the notices go over it. The sheet's four views: once over them all, hud)
    const hid = PS.version === 'new' && mover && mover.hidden && !(cs && cs.ward && cs.ward.leaf && cs.ward.leaf.at > .05), hi = hid ? ED.heroes.indexOf(PGH) : -1;   // (E2: hidden inside the wardrobe, he is not drawn)
    if (hi >= 0) { ED.heroes.splice(hi, 1); try { worldDraw(r); } finally { ED.heroes.splice(hi, 0, PGH); } } else worldDraw(r);
  },
  /** the sheet's (the engine's split screen draws the scene once a view, then this once over them all): the
   *  playground's HUD, each view's name, and what the game draws once over a split (88-split.js SPL_hud: the panels,
   *  the notices, the talk) */
  hud(r) { yardHud(r); sheetNames(r); SPL_hud(r); }
};
/** the yard's HUD: the playground's parts, and a wheel held open over them and under the panels */
function yardHud(r) {
  pgHud(r, PS.version === 'new' ? hp : null);
  if (PS.version === 'new' && wheels && !UI.hideHud) { wheels.things.draw(r); wheels.gestures.draw(r); wheelTurnDraw(r); }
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
    let mine = null; if (PS.version === 'new') { const o = r.w(PGH.x, PGH.y, MOV_drawZ(PGH, r.view)); mine = himBox(mover, yrig, p => onHero(r, p), [o[0], o[1] + (yrig.lowered || 0)], r.view.scale * mover.size); if (!r.viewport || !r.viewport.i) HIM = []; HIM.push(mine); }   // (for the words over him: wordDraw)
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
      // where the float is on the screen in this view, one point for the float and for the line's end: leaving the rod's tip, or back at it, as his figure is drawn (in a steep view taller than
      // the world), on the water as the world is, and from the one to the other as it flies
      const FQ = fl && fl.st !== 'hang' ? (() => { const p = [fl.x, fl.y, fl.z + .8], a = bodyPt(p), b = W(p), u = fl.st === 'water' ? 1 : ease(E.clamp(fl.st === 'fly' ? fl.t / fl.T : 1 - fl.t / fl.T, 0, 1)); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; })() : null;
      r.queue(ROD.x + 3.4, ROD.y, 0, g => { const a = Ws([ROD.x + 3.4, ROD.y, 0]), b = Ws([ROD.x + 3.4, ROD.y, 6]), c1 = Ws([ROD.x + 2.6, ROD.y - .8, 8.2]), c2 = Ws([ROD.x + 4.4, ROD.y + .8, 8.2]);
        E.px.line(g, a[0], a[1], b[0], b[1], '#5a4024', 2); E.px.line(g, b[0], b[1], c1[0], c1[1], '#5a4024'); E.px.line(g, b[0], b[1], c2[0], c2[1], '#5a4024'); }, { bias: .02 });
      if (rod.k > 0) { const o = yrig.worldOffset([1, 0, 0]), ol = Math.hypot(o[0], o[1]) || 1, c = o[0] / ol, n = o[1] / ol, L = (p, at) => { const x = p[0] - (at ? yrig.x : 0), y = p[1] - (at ? yrig.y : 0); return [(x * c + y * n) / ol, (-x * n + y * c) / ol, (p[2] - (at ? yrig.z : 0)) / ol]; };
        yrig.rod = { k: rod.k, G: L(RG, true), d: V.norm(L(RD)), lag: rod.lag, out: !!FQ, end: rod.bob && rod.k >= 1 ? L(rod.bob, true) : null, fish: fl && fl.fish ? 1 + (Math.floor(yrig.t * 9) & 1) : 0 }; }
      else { yrig.rod = null; r.queue(ROD.x + 4, ROD.y, 6, g => { const a = Ws(RG), b = Ws([RG[0], RG[1], RG[2] + 1]), pts = ROD_S.map(s => V.add(RG, V.mul(RD, ROD_L * s))), tip = pts[pts.length - 1], e = [tip[0], tip[1], tip[2] - 6];
        drawRod(g, Ws, pts, Math.hypot(b[0] - a[0], b[1] - a[1])); const q = Ws(e); drawLine(g, Ws(tip), q); drawFloat(g, q[0], q[1], false); }, { bias: .04 }); }
      if (FQ && rod.k > 0) r.queue(PGH.x, PGH.y, PGH.z, g => { const t = yrig.rod && yrig.rod.at, q = bodyPt([yrig.x, yrig.y, yrig.z]); if (t) drawLine(g, [q[0] + t[0], q[1] + t[1]], FQ, -cv.bz * (fl.st === 'water' ? 5 - 3.5 * (find && find.reel || 0) : 1), r.outline || '#140c1c'); }, { bias: (PGH.drawBias || 0) + .05 });   // (just after his figure, whose picture says where the rod's tip is)
      if (FQ) r.queue(fl.x, fl.y, Math.max(0, fl.z), g => drawFloat(g, FQ[0], FQ[1], fl.st === 'back' && fl.fish ? 1 + (Math.floor(yrig.t * 9) & 1) : 0), { bias: .06 });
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
    if (PS.version === 'new' && mover.gliding) r.queue(mover.x, mover.y, mover.z + 40, g => {   // the sail he glides under: the engine draws none (its rig hangs by its hands), so the page does, in those hands: a line from each fist to the canopy's corner on its side. It opens out of them as they go up, and it is as big as he is
      const L = yrig.hand('L'), R = yrig.hand('R'), M = L.map((v, i) => (v + R[i]) / 2), k = sailK * sailK * (3 - 2 * sailK), u = (mover.size || 1) * (.25 + .75 * k), o = yrig.worldOffset([1, 0, 0]), ol = Math.hypot(o[0], o[1]) || 1, c = o[0] / ol, n = o[1] / ol;
      const P = (f, w, z) => bodyPt([M[0] + (c * f - n * w) * u, M[1] + (n * f + c * w) * u, M[2] + z * u]);   // (through his figure's view, as what his hands hold is: bodyPt)
      const q = [P(9, -17, 15), P(9, 17, 15), P(-7, 15, 9), P(-7, -15, 9)], l = bodyPt(L), h = bodyPt(R); for (const p of q) grown(mine, p, 2);
      for (const [t, p] of [[q[0], l], [q[3], l], [q[1], h], [q[2], h]]) E.px.line(g, t[0], t[1], p[0], p[1], '#3a2a20');
      E.px.poly(g, q, '#d8603a'); E.px.line(g, q[0][0], q[0][1], q[1][0], q[1][1], '#f4a070');
    });
    for (const R of RAILS) if (!R.own) drawRail(r, R);
    if (PS.version === 'new' && mover.onRail && mover.onRail.slide) r.queue(mover.x, mover.y, mover.z + 40, g => {   // the strap he rides the zip line by: a wheel on the cable where he is, and its two ends, one to each fist (they hang seven units down, by his size: as he catches it his fists come up to them)
      const a = r.w(...railPt(mover.onRail, tall, railT(mover.onRail))), x = Math.round(a[0]), y = Math.round(a[1]), L = 7 * r.view.scale * mover.size;
      for (const h of ['L', 'R']) { const b = bodyPt(yrig.hand(h)), k = Math.min(1, L / (Math.hypot(b[0] - x, b[1] - y) || 1)); E.px.line(g, x, y, Math.round(x + (b[0] - x) * k), Math.round(y + (b[1] - y) * k), '#3a2a20'); }
      E.px.rect(g, x - 1, y - 1, 3, 3, '#3a2a20'); E.px.dot(g, x, y, '#dcdcec'); });
    if (PS.version === 'new' && mover.onRail && mover.onRail.slide && PGH.holdK > .5 && tall > 1.01) { const gz = map.groundAt(mover.x, mover.y, mover.r, mover.z); if (PGH.holdZ > gz + 1) r.shadow(mover.x, mover.y, 5.5, .55, undefined, gz); }   // (his shadow, on the ground under the line: the world leaves it out under a figure that hangs from a lip, 20-hero.js drawHero)
    drawFrame(r);
    for (const p of carries) r.shape(p.shape, p.x, p.y, heldZ(p));   // (the lantern and the boulder, where the body has them: in his hand, against his belly)
    for (const p of pots) if (p.gone <= 0) r.shape('pot', p.x, p.y, heldZ(p));   // (carried or thrown, on his scale: over his head where his hands are)
    if (coil.ring > 0) { const u = 1 - coil.ring / .3, R = coil.rr * (.45 + .55 * Math.sqrt(u)), z = map.heightAt(coil.rx, coil.ry) + .6, n = 30;   // the spin cut's sweep: a ring that runs out over the ground to as far as it reaches
      r.queue(coil.rx, coil.ry, z, g => { for (let i = 0; i < n; i++) { if (u > .5 && i % 2) continue; const a = i / n * Math.PI * 2, q = r.w(coil.rx + Math.cos(a) * R, coil.ry + Math.sin(a) * R, z); E.px.dot(g, q[0], q[1], u < .6 ? '#ffffff' : '#fff3a8'); if (u < .5) E.px.dot(g, q[0] + 1, q[1], '#fff3a8'); } }, { bias: -.02 }); }
    for (const a of arrows) if (!a.ball) r.queue(a.x, a.y, a.z, g => { const gz = map.groundAt(a.x, a.y, 0, a.z), A = (x, y, z) => r.w(x, y, gz + (z - gz) * tall), p0 = A(a.x - a.d[0] * 11, a.y - a.d[1] * 11, a.z - a.d[2] * 11), p1 = A(a.x, a.y, a.z), p2 = A(a.x - a.d[0] * 9.6, a.y - a.d[1] * 9.6, a.z - a.d[2] * 9.6);   // arrows, in the air and stuck where they landed (off his bow on his scale, down to the ground's)
      E.px.line(g, p0[0], p0[1], p1[0], p1[1], '#e6d6a8'); E.px.line(g, p0[0], p0[1], p2[0], p2[1], '#c8453a'); E.px.dot(g, p1[0], p1[1], '#ffffff'); });
    if (PS.version === 'new') for (const s of slimes) if (s.dead <= 0) r.actor(s.x, s.y, heldZ(s), (g, ox, oy) => s.blob.draw(g, ox, oy, r.view));
    r.actor(vill.x, vill.y, 0, (g, ox, oy) => vill.rig.draw(g, ox, oy, r.view), villPair() ? { xray: HERO_XRAY } : undefined);
    r.actor(sentry.x, sentry.y, sentry.z, (g, ox, oy) => sentry.rig.draw(g, ox, oy, r.view));
    r.actor(drill.x, drill.y, 0, (g, ox, oy) => drill.rig.draw(g, ox, oy, r.view));   // (the drill's sentry, and the ground he keeps: its four sides marked on the grass)
    if (PS.version === 'new') wayDraw(r);                              // (the circuit's arrows)
    if (PS.version === 'new') {   // what moves him (the plan's G4): marks that travel east on the belt and south on the stream, and the gust's streaks over its strip
      const mark = (g, p, q, c) => { const a = r.w(p[0], p[1], p[2] || 0), b = r.w(q[0], q[1], q[2] || 0); E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), c); };
      const B = YBELT, bx = B.c0 * T, bw = (B.c1 + 1 - B.c0) * T, by = (B.r0 + B.r1 + 1) * T / 2;
      if (r.visible(bx + bw / 2, by, 0, bw, 3 * T, 8)) r.decal(g => { for (let k = 0; k < bw / 16; k++) { const x = bx + 4 + (k * 16 + yt * B.v[0]) % (bw - 8); mark(g, [x - 3, by - 6], [x + 2, by], '#b2b8c8'); mark(g, [x + 2, by], [x - 3, by + 6], '#b2b8c8'); } });
      const S = STREAM, sx = S.c0 * T, sw = (S.c1 + 1 - S.c0) * T, sy = S.r0 * T, sl = (S.r1 + 1 - S.r0) * T;
      if (r.visible(sx + sw / 2, sy + sl / 2, 0, sw, sl, 8)) r.decal(g => { for (let k = 0; k < 9; k++) { const x = sx + 6 + (k * 29) % (sw - 12), y = sy + 2 + (k * 41 + yt * S.v[1]) % (sl - 8); mark(g, [x, y], [x, y + 4], '#e2f4ff'); } });
      const G = GALE, gx = G.c0 * T, gw = (G.c1 + 1 - G.c0) * T, gy = G.r0 * T, gh = (G.r1 + 1 - G.r0) * T;
      if (G.blowing && r.visible(gx + gw / 2, gy + gh / 2, 0, gw, gh, 40)) r.overlay(g => { for (let k = 0; k < 14; k++) { const x = gx + gw - 10 - (k * 53 + yt * 260) % (gw - 12), y = gy + 3 + (k * 37) % (gh - 6), z = 5 + (k * 7) % 24; mark(g, [x, y, z], [x + 7 + k % 3 * 2, y, z], '#f2f9ff'); } });
    }
    if (r.visible(DRILL.x, DRILL.y, 0, 2 * DRILL.w + 8, 2 * DRILL.h + 8, 8)) r.decal(g => { const K = DRILL, P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => r.w(K.x + i * K.w, K.y + j * K.h, 0)); for (let i = 0; i < 4; i++) { const a = P[i], b = P[(i + 1) % 4]; E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), '#e8e2cc'); } });
    {                                                                   // the weight: its mast on the hang wall's top, an arm out over the face, the rope and the sandbag (drawn as what stands in the yard is, from the ground under it)
      const K = WEIGHT, [mx, my, mz] = K.mast; r.shape('pgMast', mx, my, mz);
      for (const l of LADDERS) if (!l.own) r.shape('pgLadder' + l.h, l.x, l.y, 0, { facing: l.face });   // (and the ladders, each against its tower: the cottage draws its own)
      if (r.visible(WIRE.x, (WIRE.y0 + WIRE.y1) / 2, 0, 16, WIRE.y1 - WIRE.y0, 16)) { r.shape('pgPeg', WIRE.x, WIRE.y0 + 2, 0); r.shape('pgPeg', WIRE.x, WIRE.y1 - 2, 0);   // (and the wire between its pegs: it twangs when it has tripped him)
        r.queue(WIRE.x, (WIRE.y0 + WIRE.y1) / 2, WIRE.z, g => { const k = WIRE.t > 0 ? Math.sin(WIRE.t * 60) * 3 * WIRE.t / .5 : 0, a = r.w(WIRE.x, WIRE.y0 + 2, WIRE.z), b = r.w(WIRE.x + k, (WIRE.y0 + WIRE.y1) / 2, WIRE.z), c = r.w(WIRE.x, WIRE.y1 - 2, WIRE.z);
          E.px.line(g, Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), '#e8e2cc'); E.px.line(g, Math.round(b[0]), Math.round(b[1]), Math.round(c[0]), Math.round(c[1]), '#e8e2cc'); }); }
      SHADE.screen = r.ctx;
      if (r.visible(EIGHT.x, EIGHT.y, 0, 4 * EIGHT.r, 4 * EIGHT.r, 4 * EIGHT.r)) r.decal(g => { for (let i = 0; i < 100; i += 2) { const a = eightAt(i / 50), b = eightAt((i + 1) / 50), p = r.w(a[0], a[1], 0), q = r.w(b[0], b[1], 0); E.px.line(g, Math.round(p[0]), Math.round(p[1]), Math.round(q[0]), Math.round(q[1]), '#e6edc0'); } });   // (the camera ring's figure eight, dashed on the south field's grass)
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
    south('draw', r); racksDraw(r); ailDraw(r); shotsDraw(r);                          // the south side's grounds, what hangs on the racks, what shows on him of what ails him, and what he has let fly
    if (PS.version === 'new') { lightsDraw(r); friendsDraw(r); const D = THINGS[readied()]; if (D && D.draw) D.draw(r, bodyPt); }   // (and what comes of the one that is his: THINGS)
    if (mover.lock && !mover.lock.aim) r.marker(mover.lock.x, mover.lock.y, (mover.lock.z || 0) + 18);                 // what it is locked onto
    if (PS.version !== 'game') signs(r, find && find.what === vill && find.t > .25 && find.t < 2.9 ? YARD_SIGNS.filter(s => s[3] !== 'talk') : YARD_SIGNS, mover);   // (his line takes his sign's place while he says it; as in the game, no signs: they name what the game's hero does not do)
}
/** how far along a rail he hangs from it (0 to 1); the ground it is drawn over t along it, from the foot of its one post to the foot of the other; and a point of it as it is drawn, its height
 *  over that ground times up */
const railT = R => { const dx = R.x2 - R.x, dy = R.y2 - R.y; return E.clamp(((mover.x - R.x) * dx + (mover.y - R.y) * dy) / (dx * dx + dy * dy || 1), 0, 1); };
const railFoot = (R, t) => { const g = map.heightAt(R.x, R.y); return g + (map.heightAt(R.x2, R.y2) - g) * t; };
const railPt = (R, up, t) => { const g = railFoot(R, t); return [R.x + (R.x2 - R.x) * t, R.y + (R.y2 - R.y) * t, g + (R.z + (R.z2 - R.z) * t - g) * up]; };
const post = (r, x, y, z0, z1) => r.queue(x, y, z0, g => r.box(g, x - 2, y - 2, z0, x + 2, y + 2, z1, '#8a7a68', '#5a4a3a'));
// a rail or a line: in short pieces, each sorted where it is; bars are two rails and their rungs, a zip line one cable
function drawRail(r, R) {
  const up = MOV_tall(r.view), g0 = map.heightAt(R.x, R.y), g1 = map.heightAt(R.x2, R.y2);   // (in a steep view they stand on their posts as tall as the figures: their heights over the ground times up. The zip line's ground goes from the roof its one post stands on down to the grass at its other: railFoot, which has its rider on the same scale)
  const N = 12, P = t => railPt(R, up, t);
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
  /** what the last frame had on the screen: him in each view (his sail with him), the move's word over all of its rise and the place's name, each [x0, y0, x1, y1], or null */
  get words() { const F = UI.frame, b = feed.t > 0 ? feed.box : null, C = UI.card && UI.cardT > 0 ? UI.cardBox : null; return { him: HIM.map(q => q.slice()), word: b && [b[0] + F.l, b[1] + F.t, b[2] + F.l, b[3] + F.t], at: b ? feed.at : null, title: C && [C.x0 + F.l, C.y0 + F.t, C.x1 + F.l, C.y1 + F.t], titleT: C ? UI.cardT : 0 }; },
  /** a point of the yard's hero's own frame (a joint of his: PG.inYard.rig.J.handL) on the screen as his figure is drawn, in the frame r (the yard's draw(r)) is drawing: for a test */
  onHero,
  /** what his figure has told of itself since the yard opened (the engine's rig.events): n, all of it, and how many of each kind (step, jump, land, splash, hold, release, beat): for a test */
  get felt() { return Object.assign({}, FELT); },
  /** a ground of the south side ('house', 'street', 'range') as it says itself for a test (its info), or null */
  ground: id => (GROUNDS[id] && GROUNDS[id].info ? GROUNDS[id].info() : null),
  /** a station's how-to lines in this place as the prompt shows them, on the device in use: for a test */
  howto: id => ED.mode === 'playground' ? howtoOf(id).map(keysIn) : [],
  get inYard() { return { mover, rig: yrig, map, raft, lift, pots, slimes, sentry, blocks, weight, blade, guard, use: useBtn, chest, herb, lever, vill, bench, tree, axe, CHOP, rod, FISH, ROD, find, bow, arrows, coil, hp, FALLEN, ready: readied(), gesture: gest ? gest.id : gestOn(), wheels, landing }; },
  /** the tools to judge by: which are on, and the steps gone through since time was stopped; and one pressed by hand
   *  ('slow', 'step', 'views', 'bones', 'ring', 'shade'), as its key would: for a test or a console */
  get tools() { return { slow: TOOLS.slow, held: TOOLS.held, steps: TOOLS.steps, sheet: TOOLS.sheet, bones: TOOLS.bones, ring: TOOLS.ring, shade: TOOLS.shade }; },
  tool: id => { if (ED.mode !== 'playground') return; if (id === 'slow') toolSlow(); else if (id === 'step') toolStep(); else if (id === 'views') toolSheet(); else if (id === 'bones') toolBones(); else if (id === 'ring') toolRing(); else if (id === 'shade') toolShade(); },
  /** the kerb and the wire (the plan's G1): the kerb's ground ({ x0, x1, y0, y1, h }), the wire ({ x, y0, y1, pace: the speed over which it trips, t: over 0 while it twangs }), and what began his
   *  last stumble (by: 'curb', 'landing' or 'trip', as the body said it): for a test */
  /** starting again at once: what he starts a station with (breath, hearts, hands, pace, weight, size: each the number of its choice), the station Y goes back to (last), whether his arrival still runs him
   *  (going), and its line under the label: for a test. again() is Y; startAs(k, i) sets one of the six (its next choice with no i) */
  get start() { return { breath: START.breath, hearts: START.hearts, hands: START.hands, pace: START.pace, weight: START.weight, size: START.size, last: START.last, going: !!START.go, line: startLine(), sub: PS.sub || null }; }, again: startAgain, startAs,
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
  get hand() { const H = handing; return { reach: vill ? handReach() : 0, has: !!(vill && vill.has), on: !!H, to: H ? (H.to === vill ? 'vill' : 'hero') : null, passed: !!(H && H.passed), give: H ? H.A.name + ' ' + H.A.beat : null, take: H ? H.B.name + ' ' + H.B.beat : null }; },
  get coals() { const box = (c0, r0, c1, r1) => ({ x0: c0 * T, x1: (c1 + 1) * T, y0: r0 * T, y1: (r1 + 1) * T }); return { bed: box(COALS.c0, COALS.r0, COALS.c1, COALS.r1), pool: box(POOL.c0, POOL.r0, POOL.c1, POOL.r1), brazier: { x: BRAZIER.x, y: BRAZIER.y, r: BRAZIER.r, secs: BRAZIER.secs }, stings: COALS.stings, hotFoot: (PS.place === 'yard' && mover && mover.hotFoot) || 0, burning: !!(PS.place === 'yard' && mover && mover.burning) }; },
  get kerb() { return { x0: KERB.c0 * T, x1: (KERB.c1 + 1) * T, y0: KERB.r0 * T, y1: (KERB.r1 + 1) * T, h: KERB.h, wire: { x: WIRE.x, y0: WIRE.y0, y1: WIRE.y1, pace: WIRE.pace, t: WIRE.t }, by: PS.stumble || null }; },
  /** the circuit's arrows: each the points of its line on the ground, its head at the last (a check runs him from one to the next) */
  get circuit() { return CIRCUIT; },
  /** the camera ring as it stands: how many views it has shown since it came on (n), the view and the turn (degrees) it shows now, whether it is
   *  running him round the eight (auto) and how far round (u, 0..2), its line under the label, whether the yard's hero is drawn black (shaded); and the eight itself ({ x, y, r }, at(u) a point of it): for a test */
  get ring() { return { on: TOOLS.ring, n: RING.n, view: game.baseView.id, yaw: game.yaw || 0, auto: RING.auto, u: RING.u, every: RING.every, line: ringLine(), shaded: !!PGH && PGH.drawExtra === shadeDraw, eight: { x: EIGHT.x, y: EIGHT.y, r: EIGHT.r, at: eightAt } }; },
  /** the skeleton's lines as the label has them now (his stride, a line a layer, then the measures), how many times its
   *  bones have been drawn since the playground came in (once a frame, and once a view of the sheet), and the measures
   *  themselves: limbs and under (units, each the worst of the last second) and press ({ a, ms }: the last press that
   *  moved him, and how long it took), null before one: for a test */
  get bones() { return { lines: bonesLines(), drawn: PS.bonesN || 0, limbs: MEAS.limbs, under: MEAS.under, press: MEAS.press && { a: MEAS.press.a, ms: MEAS.press.ms } }; },
  /** the bench: the action chosen and all there are to choose from (the engine's names), the one on him now (on: its
   *  name, beat and 0..1 through the whole), all: the names of every one on him, and the moment held ({ name, beat, u }), each null with none; prop: the thing conjured for his hands ({ shape, at: how far its part is, x, y }) or null; no: the line
   *  of the last refusal ('tool.act_busy', 'tool.act_needs.wall', ...), null once one plays; and the bench
   *  worked by hand, as its keys would: act('next'), act('play') -> the E.Action or null, act('moment'), or a name to
   *  choose that one */
  get acts() { const A = mover && (mover.action && !mover.action.done ? mover.action : mover.doing && !mover.doing.done ? mover.doing : null); return { name: actName(), names: actNames(), on: A ? { name: A.name, beat: A.beat, u: A.u } : showNow(), prop: prop ? { shape: prop.F.solid.shape, at: prop.F.at, x: prop.F.x, y: prop.F.y } : null, all: actsOn().map(A => A.name), hold: ACTS.hold ? { name: ACTS.hold.name, beat: ACTS.hold.beat, u: ACTS.hold.u } : null, no: ACTS.no, react: reactOf(actName()), from: REACT.from, hard: REACT.hard }; },
  act: id => { if (ED.mode !== 'playground') return null; if (id === 'next') actNext(); else if (id === 'play') return actPlay(); else if (id === 'moment') actMoment(); else if (actNames().includes(id)) { ACTS.i = actNames().indexOf(id); ACTS.hold = null; } return null; },
  /** what a person's hands have ready put by hand, any of THINGS by its id ('sword', 'bow', 'away', 'club'), as a slot's press would, or his hand at a rack: for a test */
  ready: what => { if (ED.mode === 'playground' && PS.place === 'yard' && PS.version === 'new' && Object.hasOwn(THINGS, what)) setReady(what, !THINGS[what].slot); },
  /** the racks: each with its place and its way ({ x, y, z, facing }) and what hangs there ({ id, x, y, z: the peg, his: it is in his hands, heap, peg }): for a test */
  get racks() { return Object.fromEntries(Object.entries(RACKS).map(([k, K]) => [k, { x: K.sol.px, y: K.sol.py, z: K.sol.z, facing: K.facing === undefined ? Math.PI / 2 : K.facing, pegs: K.pegs.length, things: Object.keys(THINGS).filter(id => THINGS[id].rack === k && THINGS[id].at).map(id => ({ id, x: THINGS[id].at.x, y: THINGS[id].at.y, z: THINGS[id].at.z + THINGS[id].at.up, his: isHis(id), heap: !!THINGS[id].heap, peg: THINGS[id].peg || 0 })) }])); },
  /** what can be ready (THINGS) and the stations of the grounds made of them (station), as their blocks say: for a test. does: what the attack button does with it */
  get things() { return Object.fromEntries(Object.entries(THINGS).map(([id, D]) => [id, { slot: D.slot || 0, rack: D.rack || null, peg: D.peg || 0, pegs: D.rack && RACKS[D.rack] ? RACKS[D.rack].pegs.length : 0, shape: D.shape || null, drawn: !D.rack || !!(D.hung || D.heap || E.SHAPES[D.shape]), art: !!artOf(id), does: D.cuts ? 'cuts' : D.aim ? 'aim' : D.press ? 'press' : '' }])); },
  get stations() { return STATIONS.map(S => ({ id: S.id, ground: S.ground, spot: S.spot || null, sign: S.sign || null, howto: S.howto || 0 })); },
  /** the calls a station is made with (their manuals stand over them), for a test that builds one of its own and holds them to their word: tools/hands/yard.mjs */
  get make() { return { station, plate, newSeat, seatsAt, goDo, canGoDo, THINGS, RACKS }; },
  /** what the wheels hold: the things of the quick slots, and the gestures' three pages, by their names; and what of a rack's thing is in his hands ({ id, k }): for a test */
  get hands() { return { slots: slotThings(), ...Object.fromEntries(['says', 'feels', 'eases'].map((k, i) => [k, PAGES[i].map(q => q[0]).filter(id => !yrig || canMake(id))])), page: wheels ? wheels.gestures.page : 0, inHand: yrig && yrig.ready ? { id: yrig.ready.id, k: yrig.ready.k } : null, fetching: !!(taking && !taking.done) }; },
  /** make a gesture of the wheel's, as a pick on it does (a test's and a tool's): 'wave', 'cheer', 'hips', 'kneel', 'point', 'shrug', 'no', 'handsUp'. Hands up picked again lets go. Returns what he is then making, or null */
  gesture: id => { if (ED.mode !== 'playground' || PS.place !== 'yard' || PS.version !== 'new' || !ALL_MADE.some(q => q[0] === id) || !canMake(id)) return null; startGesture(id); return gest ? gest.id : gestOn(); },
  get onSide() { return { hero, rig, level, crates, goons, hook }; }
};
})();
