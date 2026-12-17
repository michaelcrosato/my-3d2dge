/* =====================================================================================
 * MOVES PLAYGROUND, a Temporary lab (src/labs.json): every move the heroes learned in v0.122.0 to v0.143.0, switched
 * on at once and yours to play. No kit or game turns them on yet; this page is where to feel them in the hands.
 *   SIDE COURSE (E.Platformer, the side view): the acrobatics (a chain of jumps, a long jump, a backflip, a turn flip,
 *   a ground pound, a dive), the lively reactions (leaning on a wall, teetering, looking up, fidgeting, flailing in a
 *   long fall, a wall slide, the head), hands (pick up, carry, throw), stomps and twirls on slimes that knock you
 *   back, a ledge, a crumbling bridge, a pool, a rope, monkey bars, a swing hook and a shaft to wall-jump up.
 *   TOP-DOWN YARD (E.Mover, iso, three-quarter or overhead): the same jump family and a dive, hands, the lively
 *   reactions (a beam to balance on, a wall to lean on, running out of breath), swimming, a ledge to hang from and
 *   shimmy round, stomps and twirls, a raft and a lift that carry it, crates to push and pull, a rope to swing from,
 *   poles to climb and perch on, monkey bars and a zip line.
 * KEYS, side: arrows or WASD move, Z (or Space) jumps, X grabs and throws, Shift dives, E twirls; down crouches (in the
 *   air: a ground pound; at a run, then jump: a long jump; standing, then jump: a backflip); up at the hook swings.
 * KEYS, yard: WASD or arrows move, Space jumps, C crouches (in the air: a ground pound), J grabs and throws, L rolls
 *   (in the air: a dive), E twirls, F held pulls a crate, Shift sprints, V changes the view, [ and ] turn it.
 *   The yard's hero is analog (Mover analog: true, crawl: true): a pad's stick sets his speed from a creep to a run, the
 *   right trigger's travel his sprint; on keys Q or left Alt held walks. Crouched and moving he crawls on hands and knees.
 *   R (a pad's left trigger) held locks him onto the nearest slime: he keeps his face to it, sword ready, and the
 *   stick sidesteps, backs away or circles it (mover.lock).
 *   J away from a pot is his sword (three cuts), or at the chest and the herb his hands: he kneels in and opens the
 *   lid, holds up what was inside, picks the herb off the ground (the page's own poses, 'reach' and 'aloft'). F held
 *   away from a crate is a block. A slime that catches him from behind throws him onto his back, and he gets up.
 *   He has three hearts in the yard: a slime's knock takes one, and on the last he limps (mover.limp), favouring his
 *   left leg with a hand to the thigh, slower, and cannot sprint. Hit on the last he is out: he sags, falls flat on
 *   his back, lies there and gets up mended (a jump press gets him up sooner). Picking the herb mends him.
 *   J at the lever on the pond's east shore: a hand out to it at chest height, and it stops the raft or starts it.
 *   The pond's east edge is shallow (floor 'shallows', the Mover's wade): he wades in knee deep, his knees lifted high
 *   and his arms out, slower and with no sprint, his legs showing through the water; further out he swims.
 *   J at the villager by the tower's lift is a talk: the villager waves as he comes near, turns to him and has a line
 *   to say; he listens and nods. Near the villager his sword hangs at his hip (the rig state's sheathe).
 *   J in front of the bench by the villager is a rest: he walks to the plank on his own feet, turns, sits down and
 *   stays sitting, sword at his hip, until the stick, a jump, a cut or a dodge gets him up again.
 *   J held on after a cut winds him up for a spin cut: he sinks into his knees and draws the sword back behind him,
 *   further the longer it is held, a light running up the blade to its tip (the page's own pose, 'coil'). Letting go
 *   spins him round with the blade out, as wide as he was wound: fully wound it fells every slime it reaches, less
 *   than that it knocks them dizzy, hardly wound it is nothing. Wound up he walks (yard.coil).
 *   R held and Shift (a pad's two triggers) is his bow: the lock held, a touch of the right trigger brings the bow up
 *   with an arrow on the string, and how far the trigger is squeezed is how far the string is drawn (on keys Shift
 *   is a full draw). Letting the trigger go looses the arrow, harder the further it was drawn; letting the lock go
 *   lets the bow down with nothing shot. Aiming he steps slowly and cannot sprint (yard.bow, yard.arrows).
 *   Captured moves (yrig.clips, when the page loads the clip player and src/moves.clips.js after the engine): a fall
 *   from the tower ends on one knee with a hand to the ground, the throw onto his back and the get-up are captured
 *   movement, three slimes beaten without a hit are cheered with a leap, sword in the air, and the reach to the
 *   lever is captured too, and so are the villager's folded arms, wave and talk, his own listening and nod and the
 *   sitting down, sitting and getting up, and the bow's draw (held at the trigger's place in it, not played) and
 *   release. Without them he plays the engine's own landing, fall, get-up and cheer and the page's own reach
 *   ('touch'), seat ('seat') and draw ('bow'), and the villager the engine's 'wave' and 'hips'.
 * Esc (a pad's Options) opens the menu: the other place, or back to the title. Deep links: #side, #yard. Every action
 * has a pad button and a touch button. By touch the stick's push is his speed, LOCK is a tap on and a tap off (so the same
 * thumb can hold SPRINT to draw the bow), and the buttons say what they do where he stands: USE by the chest, CAST with
 * the rod. The words on screen say what the hero just did, so a move can be checked.
 * ===================================================================================== */
(() => {
'use strict';
const E = My3D2dge, T = 16;
const game = new E.Game({ canvas: 'screen', res: 'snes', expand: true, view: 'side', bg: '#0b0a12',
  menu: { items: [['Side course', () => game.go('side')], ['Top-down yard', () => game.go('yard')], ['Title', () => game.go('title')]] } });
const sfx = name => game.audio.sfx(name);
// two sounds of the yard's own: something heavy coming down (a felled tree, a lid, a landing from the tower), and the lever's iron
game.audio.define('thud', [{ wave: 'noise', freq: 320, to: 60, dur: .26, vol: .5, filter: 'lowpass' }, { wave: 'sine', freq: 92, to: 40, dur: .22, vol: .5 }]);
game.audio.define('clang', [{ wave: 'triangle', freq: 1180, to: 1140, dur: .28, vol: .2 }, { wave: 'square', freq: 466, to: 440, dur: .12, vol: .12 }]);
// the hero: Emberdeep's Wanderer in his classic look (src/emberdeep/20-hero.js's HERO_LOOK, copied: a lab stands alone)
const RIG = { size: 1, outfit: 'tunic', hair: 'short', sleeves: 'short', weapon: 'swordbow', bladeLen: 11, cape: { len: 6, width: 5, seg: 2.5 },
  colors: { skin: '#f1c7a0', hair: '#2e2230', cloth: '#2f8f86', pants: '#3b3552', boot: '#6a4128', belt: '#e0a84a', cape: '#c8452f', capeIn: '#7a2622', metal: '#dce8f1', metalDk: '#7f93ab', hilt: '#e8b04e', glove: null, trim: null } };
// the captured moves the yard plays, when the page loads them after the engine (src/mocap/readable.js, src/mocap/mocap.js and
// src/moves.clips.js: twenty clips cut with tools/anim-set.mjs). Without them he plays the page's own poses and the engine's
const CLIPS = globalThis.Mocap && globalThis.MOCAP && globalThis.MOCAP.YARD || null;
// someone to talk to: a villager with no sword, who stands with his arms folded, waves as the hero comes near, and has a line to say
const VRIG = { size: 1, outfit: 'shirt', hair: 'short', sleeves: 'long', weapon: null, hat: { style: 'cap', color: '#3f6a4a' },
  colors: { skin: '#e8b890', hair: '#8a6a3a', cloth: '#b06a3a', pants: '#4a4a36', boot: '#5a3a24', belt: '#3a2a20' } };
const VILL_LINES = ['THE LEVER STOPS THE RAFT', 'THE CHEST HOLDS A GEM', 'KEEP THE SLIMES IN FRONT OF YOU'];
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
// what he holds in the yard: his sword, and in his left hand a bow while he aims (rig.bow: { up 0..1 how far it is out,
// k 0..1 how far it is drawn, a: the way it points in the rig's own frame (radians), nock: an arrow is on the string })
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
  const B = w.rig.bow; if (!B || B.up <= .03 || !G || !H) return;
  const V = E.V3, g = w.g, a = [Math.cos(B.a), Math.sin(B.a), 0], s = B.up * B.up * (3 - 2 * B.up), th = (7.2 - .8 * B.k) * s, tb = (1.5 + 1.7 * B.k) * s;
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

/* ---- the words on screen: what the hero just did (a word that rises) and what it is doing now ---- */
const feed = { word: '', t: 0, now: [], last: {} };
const say = w => { feed.word = w; feed.t = 1.3; };
const splash = (x, y, n) => { rod.rings.push({ x, y, t: 0 });           // the float into the water, or out of it: a ring and a few drops
  for (let i = 0; i < n; i++) game.particles.add({ kind: 'bit', x, y, z: 1, vx: (Math.random() - .5) * 26, vy: (Math.random() - .5) * 26, vz: 30 + Math.random() * 40, g: 300, drag: 1, max: .3 + Math.random() * .25, size: 1, color: i % 2 ? '#d8f6ff' : '#ffffff' }); };
const label = a => game.input.label(a);
// a state that turns on says its word once, and is listed while it lasts
const flag = (on, key, word) => { if (on && !feed.last[key]) say(word); feed.last[key] = !!on; if (on) feed.now.push(word); };
const TRICKS = { double: 'DOUBLE JUMP', triple: 'TRIPLE JUMP', long: 'LONG JUMP', backflip: 'BACKFLIP', turnflip: 'TURN FLIP', slam: 'GROUND POUND',
  dive: 'DIVE', slide: 'BELLY SLIDE', rollout: 'ROLL OUT', wallkick: 'WALL KICK' };
// the moves every hero has, read from its state each step (the side's Platformer and the yard's Mover share the names)
function watchCommon(h) {
  if (h.trick && h.trick !== feed.last.trick) say(TRICKS[h.trick] || h.trick.toUpperCase());
  feed.last.trick = h.trick;
  if (h.stomped) say(h.stompN > 1 ? 'STOMP x' + h.stompN : h.stomped === 'slam' ? 'POUND STOMP' : 'STOMP');
  if (h.twirled) say(h.twirled === 'jump' ? 'SPIN JUMP' : h.twirled === 'lift' ? 'TWIRL (LIFT)' : 'TWIRL');
  if (h.threw) say('THROW');
  flag(h.holding, 'holding', 'CARRYING');
  flag(h.hanging, 'hanging', 'HANGING FROM A LEDGE');
  flag(h.swimming, 'swimming', 'SWIMMING');
  flag(h.wading > .5, 'wading', 'WADING');
  flag(h.swinging, 'swinging', 'SWINGING');
  flag(h.teetering, 'teetering', 'TEETERING');
  flag(h.pushing, 'pushing', 'LEANING ON THE WALL');
  flag(h.falling > .5, 'falling', 'FLAILING');
  flag(h.downed || h.stun > 0, 'hurt', 'KNOCKED BACK');
  if (h.fidget && h.fidget !== feed.last.fidget) say(h.fidget.toUpperCase());
  feed.last.fidget = h.fidget; if (h.fidget) feed.now.push(h.fidget.toUpperCase());
}
// the place's name, what the hero does now, the word for what it just did, and the controls, flowed into rows that fit
// the screen (an upright phone is narrow); by touch the buttons name themselves, so the rows are left out
// where the top right corner ends: left of the menu button while it stays there in play (a touch screen), else the edge
const cornerX = () => { const c = game.cornerArea({ pinned: true }); return c && c.y0 < 40 ? Math.floor(c.x0) - 4 : game.W; };
function hud(r, title, controls) {
  r.text(title, 4, 4, '#ffd27a', { outline: true });
  if (feed.now.length) r.text(E.font.wrap(feed.now.join(' · '), r.W - 8)[0], 4, 14, '#bfe2ff', { outline: true });
  if (feed.t > 0) r.text(feed.word, r.W / 2, Math.round(30 - (1.3 - feed.t) * 8), '#ffffff', { align: 'center', scale: feed.word.length * 12 > r.W ? 1 : 2, outline: true });
  if (/touch/.test(game.input.lastDevice || '')) return;
  const rows = [''];
  for (const c of controls) { const row = rows[rows.length - 1], next = row ? row + '   ' + c : c; if (row && E.font.width(next) > r.W - 8) rows.push(c); else rows[rows.length - 1] = next; }
  rows.forEach((l, i) => r.text(l, 4, r.H - 10 * (rows.length - i) - 2, '#d8d0e8', { outline: true }));
}
const signs = (r, list) => { for (const [x, y, z, s] of list) r.textAt(x, y, z, s, '#ffe6a8'); };

/* =====================================================================================
 * TITLE
 * ===================================================================================== */
let menu = null;
const title = {
  view: 'side', res: 'snes', input: 'PLATFORMER',
  enter() { menu = new E.Menu(game, ['SIDE COURSE', 'TOP-DOWN YARD'], { x: 'center', y: 112, onPick: i => game.go(i ? 'yard' : 'side') }); },
  update(dt) { menu.update(dt); },
  draw(r) {
    r.sky(['#151a36', '#2c2652', '#553260']);
    r.text('MOVES PLAYGROUND', r.W / 2, 34, '#ffd27a', { align: 'center', scale: E.font.width('MOVES PLAYGROUND') * 2 > r.W - 8 ? 1 : 2, outline: true });
    E.font.wrap('Every move the heroes learned, switched on and yours to play.', r.W - 16)
      .forEach((l, i) => r.text(l, r.W / 2, 60 + 12 * i, '#e8e0f4', { align: 'center', outline: true }));
    menu.draw(r);
    r.text(E.versionLabel(), r.W / 2, r.H - 12, '#9a90b0', { align: 'center' });
  }
};

/* =====================================================================================
 * SIDE COURSE: E.Platformer with every move on. The course is painted on a grid (column, row from the bottom) and
 * turned into PlatformMap rows; the ground's top is row 3 (z 64).
 * ===================================================================================== */
const SW = 134, SH = 22, GROUND = 4, GZ = GROUND * T;
const SIDE_TYPES = {
  1: { style: 'ground', side: '#6a5034' }, 2: { style: 'stone', side: '#6a6488' }, 3: { kind: 'water', side: '#3a7ad8' },
  4: { kind: 'rope', side: '#c8a060' }, 5: { kind: 'bars', side: '#a8a8c0' }, 6: { crumble: .35, respawn: 2, style: 'brick', side: '#b07a4a' },
  7: { bounce: 470, style: 'bonus', side: '#e05a5a' }, 8: { style: 'wood', side: '#8a6a4a' } };
const SIDE_LEGEND = { '#': 1, S: 2, w: 3, r: 4, b: 5, x: 6, s: 7, '=': 8 };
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
  return g.reverse().map(row => row.join(''));
}
// (signs a little over the ground: the side view draws 1.5 pixels a unit, so a tall one would sit off the screen)
const SIDE_SIGNS = [[12 * T, 0, 112, 'JUMPS'], [30 * T, 0, 112, 'LEDGE'], [46 * T, 0, 160, 'POUND IT'], [64 * T, 0, 112, 'CARRY · STOMP · TWIRL'],
  [81 * T, 0, 104, 'SWIM'], [96 * T, 0, 112, 'ROPE · BARS'], [112 * T, 0, 112, 'SWING (UP)'], [126 * T + 8, 0, 112, 'WALL JUMP']];
let level, hero, rig, crates, goons, hook, swingCool = 0;
const side = {
  view: 'side', res: 'snes', pausable: true, touch: { buttons: ['jump', 'attack', 'dash', 'twirl'], labels: { attack: 'GRAB', dash: 'DIVE' } },
  input: (({ skill, ...k }) => Object.assign(k, { twirl: ['KeyE', 'KeyV', 'Mouse2', 'Pad3'] }))(E.Input.PLATFORMER),
  enter() {
    level = new E.PlatformMap({ rows: sideRows(), legend: SIDE_LEGEND, types: SIDE_TYPES });
    hero = new E.Platformer({ x: 4 * T, z: GZ, w: 9, h: 28, run: 100, jump: 300, crouch: true, ledge: true, wallJump: true, acrobatics: true, lively: true, grab: true });
    rig = new E.Humanoid(RIG);
    crates = [58, 61].map(c => ({ x: c * T + 8, z: GZ, w: 12, h: 12, vx: 0, vz: 0 }));
    goons = [[1040, 26], [1120, -32]].map(([x, vx]) => ({ x, z: GZ, w: 14, h: 12, vx, x0: 63 * T, x1: 73 * T, home: x, dead: 0, spin: 0, kick: 0, blob: new E.Blob(SLIME) }));
    hook = { x: 115 * T + 8, z: 12 * T + 8 };
    game.cam.bounds = v => level.bounds(v); game.follow(hero, { z: 24, lead: 20 });
    feed.last = {}; say('SIDE COURSE');
  },
  exit() { game.cam.bounds = null; },
  update(dt) {
    const I = game.input; feed.t = Math.max(0, feed.t - dt); feed.now = [];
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
    rig.update(dt, hero.rigState({ gait: true }));                       // (the natural walk and run here too, as in the yard)
    watchCommon(hero);
    flag(hero.onRope, 'onRope', 'ON THE ROPE'); flag(hero.onBars, 'onBars', 'MONKEY BARS'); flag(hero.wallSliding, 'wallSliding', 'WALL SLIDE');
    flag(hero.crouching, 'crouching', 'CROUCHING'); flag(hero.looking, 'looking', 'LOOKING UP');
    if (hero.landedHard) say('HARD LANDING');
  },
  draw(r) {
    r.sky(['#151a36', '#2c2652', '#553260']);
    level.draw(r);
    signs(r, SIDE_SIGNS);
    r.queue(hook.x, 0, hook.z, g => { const [x, y] = r.w(hook.x, 0, hook.z); E.px.disc(g, x, y, 3, '#e8e8f0'); E.px.disc(g, x, y, 1.5, '#5a5a70'); });
    if (hero.swinging) { const S = hero.swinging; r.overlay(g => { const a = r.w(S.x, 0, S.z), b = r.w(hero.x, 0, hero.z + hero.h); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); }); }
    for (const c of crates) r.queue(c.x, 0, c.z, g => crateSide(r, g, c));
    for (const gn of goons) if (gn.dead <= 0) r.actor(gn.x, 0, gn.z, (g, ox, oy) => gn.blob.draw(g, ox, oy, r.view));
    r.actor(hero.x, 0, hero.z, (g, ox, oy) => rig.draw(g, ox, oy, r.view), { alpha: hero.invulnerable && !hero.downed ? .6 : 1 });
    level.drawWater(r);
    hud(r, 'SIDE COURSE', [label('jump') + ' jump', label('attack') + ' grab/throw', label('dash') + ' dive', label('twirl') + ' twirl',
      label('down') + ' crouch (air: pound)', label('up') + ' at the hook: swing', label('pause') + ' menu']);
  }
};
const squash = g => { g.dead = 2; sfx('stomp'); };
function crateSide(r, g, c) {
  const [x0, y0] = r.w(c.x - c.w / 2, 0, c.z + c.h), [x1, y1] = r.w(c.x + c.w / 2, 0, c.z);
  const X = Math.round(x0), Y = Math.round(y0), W = Math.round(x1 - x0), H = Math.round(y1 - y0);
  g.fillStyle = '#b08040'; g.fillRect(X, Y, W, H);
  g.fillStyle = '#6e4a22'; g.fillRect(X, Y, W, 1); g.fillRect(X, Y + H - 1, W, 1); g.fillRect(X, Y, 1, H); g.fillRect(X + W - 1, Y, 1, H);
  for (let i = 1; i < W - 1; i++) g.fillRect(X + i, Y + Math.round(i * (H - 1) / (W - 1)), 1, 1);
}

/* =====================================================================================
 * TOP-DOWN YARD: E.Mover with every move on, in a walled yard (36 x 28 cells, north at the top). The page draws
 * what the engine leaves to a game: the poles, the bars and the zip line with their posts, and the rope's frame.
 * ===================================================================================== */
const YW = 36, YH = 28;
const YARD_TYPES = {
  1: { h: 64, top: '#3a3448', side: '#5a5068', face: 'stone', roof: 'plain', cut: true, cutH: 6 },   // the yard's wall (low on the camera's side)
  2: { h: 16, top: '#8a7a5a', side: '#6a5a40', face: 'stone' },                    // knee-high blocks
  3: { h: 52, top: '#76689a', side: '#544870', face: 'brick' },                    // ledges to hang from
  4: { h: 100, top: '#6a5a7a', side: '#4a3a5a', face: 'stone' },                   // the tower
  5: { h: 24, top: '#a08060', side: '#705030', face: 'timber' },                   // a beam one cell wide
  6: { h: 3, top: '#9a8c74', side: '#6e6250', face: 'stone' }, 7: { h: 6, top: '#9a8c74', side: '#6e6250', face: 'stone' },
  8: { h: 9, top: '#a4967c', side: '#6e6250', face: 'stone' } };   // (6 to 8: broad stone steps, a quarter of his leg high each: lower than the raft's deck, so nothing else in the yard becomes a step)
const YARD_LEGEND = { '#': 1, k: 2, L: 3, H: 4, b: 5, 1: 6, 2: 7, 3: 8, '~': { floor: 'water', block: true }, '-': { floor: 'shallows' }, ',': { floor: 'sand' }, '@': 'hero' };
function yardRows() {
  const g = Array.from({ length: YH }, () => Array(YW).fill('.'));
  const fill = (c0, r0, c1, r1, ch) => { for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) if (r >= 0 && r < YH && c >= 0 && c < YW) g[r][c] = ch; };
  fill(1, 1, 14, 12, ','); fill(2, 2, 13, 11, '~');                     // the pond and its shore (north-west)
  fill(13, 2, 13, 11, '-'); fill(12, 2, 12, 7, '-');                    // its east edge is shallow: he wades there, knee deep, before he swims
  fill(4, 12, 12, 19, ','); fill(6, 12, 10, 18, '~');                   // a channel south of it, to swing across
  fill(17, 2, 21, 5, 'L');                                              // a ledge to catch (52 high)
  fill(27, 2, 33, 6, 'H');                                              // the tower (100): the lift goes up, the zip line comes down
  fill(14, 20, 23, 20, 'b');                                            // the beam
  fill(25, 17, 26, 17, 'k'); fill(13, 23, 13, 24, 'k');                 // knee-high blocks to vault
  fill(17, 25, 19, 26, 'L');                                            // a ledge by the crates
  [1, 2, 3, 3, 2, 1].forEach((ch, i) => fill(28 + i, 9, 28 + i, 10, String(ch)));   // steps south of the tower: up to a low terrace and down its far side, to walk over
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
const RAILS = [{ x: C(14), y: C(6), z: 50, x2: C(1), y2: C(6), z2: 50 },                   // monkey bars over the pond
  { x: C(30), y: C(5), z: 150, x2: C(30), y2: C(25), z2: 34, slide: true }];               // the zip line off the tower
const PIV = { x: C(8), y: C(15), z: 140 };   // the rope's top, over the channel
const YARD_SIGNS = [[C(7), C(6), 76, 'MONKEY BARS'], [C(7), C(9), 18, 'RAFT'], [C(8), C(15), 156, 'ROPE SWING'], [C(19), C(6), 64, 'LEDGE: RUN AND JUMP'],
  [C(25), C(7), 28, 'LIFT'], [C(30), C(12), 134, 'ZIP LINE'], [C(21), C(16), 96, 'POLES'], [C(18), C(21), 36, 'BEAM'],
  [C(23), C(22), 34, 'CRATES: PUSH, PULL'], [C(7), C(21), 30, 'SLIMES · POTS'], [C(15), C(16), 46, 'CHEST'], [C(19), C(17), 38, 'HERB'], [C(15), C(8), 36, 'LEVER'], [C(13), C(1), 30, 'SHALLOWS'], [C(27), C(11), 44, 'TALK'], [C(30), C(13), 32, 'BENCH'], [TREE.x, TREE.y, 64, 'TREE: CHOP'], [ROD.x + 6, ROD.y, 44, 'ROD: FISH'], [C(30.5), C(9.5), 46, 'STEPS']];
E.SHAPES.raft = { parts: [['box', 'oak', [0, 0, 0], [40, 30, 4]]] };
E.SHAPES.benchBack = { parts: [['box', 'oak', [0, 0, 0], [26, 3.5, 5]]] };   // a bench: what is solid of it is its back half (he sits with his legs over the front)
E.SHAPES.bench = { parts: [['box', 'oak', [0, 1.75, 3.6], [26, 7, 1.4]], ['mirror', 'x', ['box', 'granite', [9.5, 1.75, 0], [3, 6, 3.6]]]] };   // (and what is drawn of it: a plank on two stones)
// a tree to chop down: what is solid of it is its trunk (treeTrunk), and felled, its stump; what is drawn is the tree
// (yardTree) and, as it goes over, the tree tipped about the cut (treeFall: tip degrees over, toward dir degrees)
const TREE_PARTS = z => [['cyl', 'bark', [0, 0, z], 3.4, 9, { r2: 3.25 }], ['use', 'tree', [0, 0, z + 8], { h: 46, seed: 3 }]];   // (the engine's tree on a longer trunk: its crown clear of where the axe bites)
E.SHAPES.treeTrunk = { parts: [['cyl', 'bark', [0, 0, 0], 3.2, 36]] };
E.SHAPES.yardTree = { parts: TREE_PARTS(0) };
E.SHAPES.stump = { parts: [['cyl', 'bark', [0, 0, 0], 3.5, 5, { r2: 3.1 }], ['cyl', 'oak', [0, 0, 5], 2.6, .3]] };
E.SHAPES.treeFall = { params: { tip: 0, dir: 0 }, make: ({ tip, dir }) => [['group', [0, 0, 5], [0, tip, dir], [['group', [0, 0, 0], -dir, TREE_PARTS(-5)]]]] };
E.SHAPES.leverBase = { parts: [['box', 'granite', [0, 0, 0], [6, 6, 8]], ['box', 'iron', [0, 0, 8], [3, 3, 1]]] };
E.SHAPES.lift = { parts: [['box', 'iron', [0, 0, 0], [30, 30, 6]]] };
E.SHAPES.chestOpen = { parts: [['box', 'oak', [0, 0, 0], [16, 10, 8]], ['mirror', 'x', ['box', 'iron', [5.5, 0, 0], [1.5, 11, 8.5]]], ['box', 'gold', [0, .5, 7.4], [11, 7, 1.2]],   // the engine's chest with its lid thrown back
  ['box', 'oak', [0, -6, 7], [16, 2.5, 9]], ['mirror', 'x', ['box', 'iron', [5.5, -6, 7], [1.5, 3.2, 9.4]]]] };
const FALLEN = { x: 0, y: 0 };   // (what he is 'using' while he is out of hearts: the fall, the lying there and the getting up)
const yardGround = (x, y) => { const h = map.heightAt(x, y); return Math.abs(h - mover.z) <= mover.step + .01 ? h : mover.z; };   // (what his feet stand on: he steps up and down the yard's steps a foot at a time; a foot never reaches for ground the body itself would not step onto, like the bench's back beside him)
let map, mover, yrig, raft, lift, pots, slimes, blade, yt = 0, yswingCool = 0, guard = false, guardT = 0, lockOn = false, boxes, chest, herb, lever, vill, bench, tree, axe, rod, sitO = [0, 0], raftT = 0, raftV = 1, hp = { n: 3, t: 0 }, find = null, hardT = 0, wasDown = false, beaten = 0, cheerT = 0, cheerP = 0, bow = null, arrows = [], coil = null;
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
// the sword is free when its hands are: not carrying, hanging, climbing, swimming, crawling, knocked or mid-action
const bladeFree = () => !(mover.holding || mover.lifting || mover.hanging || mover.onPole || mover.onRail || mover.swinging || mover.swimming || mover.crawling || mover.crouch || mover.action || mover.wall || mover.stun > 0 || mover.downed || mover.trick);
// what the use button would use from where he stands, in front of him and within his reach (null: nothing, and it is his hands or the sword)
const inReach = () => {
  const use = (T, R = 15) => { const hx = T.hx || 0, hy = T.hy || 0, d = Math.hypot(E.clamp(mover.x, T.x - hx, T.x + hx) - mover.x, E.clamp(mover.y, T.y - hy, T.y + hy) - mover.y);
    return d < R + .16 * Math.hypot(mover.vx, mover.vy) && Math.abs(E.angDiff(mover.facing, Math.atan2(T.y - mover.y, T.x - mover.x))) < 1.4; };
  return mover.holding || !mover.onGround || !bladeFree() || blade.busy ? null : chest.shape === 'chest' && use(chest) ? chest : herb.gone <= 0 && use(herb) ? herb : use(lever) ? lever : use(vill, 26) ? vill : mover.y > bench.seatY + 1 && use(bench, 17) ? bench : tree.up && tree.grow >= 1 && use(tree, 24) ? tree : use(ROD, 17) ? ROD : null;
};
// what his hands can pick up: the pots and the slimes knocked dizzy
const loose = () => [...pots.filter(p => !p.gone), ...slimes.filter(s => s.dead <= 0 && s.dizzy > 0)];
// by touch a button says what it does where he stands
const byTouch = () => /touch/.test(game.input.lastDevice || '');
const touchWords = () => {
  if (!byTouch()) return;
  const I = game.input, fishing = find && find.what === ROD && find.ph === 1, pick = !mover.holding && loose().some(t => Math.hypot(t.x - mover.x, t.y - mover.y) < t.r + mover.r + 8);
  I.touchSet('attack', mover.holding ? 'THROW' : fishing ? 'PULL' : find ? null : inReach() ? 'USE' : pick ? 'GRAB' : null);
  I.touchSet('sprint', fishing ? (find.s === 'out' ? 'REEL' : 'CAST') : lockOn ? 'BOW' : null);
  I.touchSet('lock', lockOn ? 'UNLOCK' : null);
  I.touchSet('pull', mover.shoving || mover.pulling || boxes.some(b => Math.abs(b.px - mover.x) < b.hx + mover.r + 4 && Math.abs(b.py - mover.y) < b.hy + mover.r + 4) ? null : 'BLOCK');
};
const yard = {
  view: 'iso', views: ['iso', 'threequarter', 'overhead'], res: 'ps1', pausable: true, camera: { zoom: [.75, 2], rotate: true, tall: 1.4 },
  touch: { buttons: ['pull', 'lock', 'twirl', 'crouch', 'dodge', 'sprint', 'attack', 'jump'], layout: 'grid', labels: { attack: 'SWORD', dodge: 'ROLL' } },   // two columns under the right thumb, the screen held either way; the last row nearest it
  input: (({ interact, use, map: m, block, ...k }) => Object.assign(k, { twirl: ['KeyE', 'Mouse2', 'Pad3'], pull: ['KeyF', 'KeyK', 'Pad4'], view: ['KeyV', 'Pad8'],
    turnl: ['BracketLeft'], turnr: ['BracketRight'], walk: ['AltLeft', 'KeyQ'], lock: ['KeyR', 'Pad6'] }))(E.Input.THIRDPERSON),   // (walk: a key's half push of the stick; lock: held, it faces the nearest slime)
  enter() {
    map = new E.TileMap({ rows: yardRows(), legend: YARD_LEGEND, types: YARD_TYPES,
      floorTex: (x, y, tag) => tag === 'water' ? E.tex.water(x, y) : tag === 'shallows' ? E.tex.water(x, y, SHALLOW) : tag === 'sand' ? E.tex.dirt(x, y) : E.tex.grass(x, y) });
    const at = map.find('hero');
    mover = new E.Mover({ x: at.x, y: at.y, r: 5, acrobatics: true, grab: true, lively: true, swim: true, ledge: true, shove: true, staminaMax: 100, poles: POLES, rails: RAILS, analog: true, crawl: true, wade: true });
    mover.step = mover.stepDown = 3;   // (he walks up one of the stone steps, and down one without falling; the engine's own step is 2)
    mover.notice = () => { const L = [vill, lever, bench]; if (tree.up) L.push(tree); if (rod.k <= 0) L.push(ROD); if (chest.shape === 'chest') L.push(chest); if (herb.gone <= 0) L.push(herb); for (const s of slimes) if (s.dead <= 0) L.push(s); for (const p of pots) if (p.gone <= 0 && p !== mover.holding) L.push(p); return L; };   // what he gives a look as he comes by: his head turns to the nearest of these in front of him
    yrig = new E.Humanoid(RIG); if (CLIPS) Mocap.drive(yrig, CLIPS);   // (yrig.clips plays the captured moves by name)
    blade = new E.Combo(['slash', new E.Attack('backslash', { a1: 2.2, z1: -3 }), new E.Attack('spin', { z0: -12, z1: -12 }), new E.Attack('spin', { z0: -9, z1: -9, reach: 11, wind: .07, active: .36, recover: .3 })], { window: .32 });   // the Wanderer's own three cuts (Emberdeep's), and a fourth that is never chained into: the wound-up spin cut
    raft = map.solid('raft', C(7), C(9), 0); lift = map.solid('lift', C(26) - 8, C(4), 0);
    chest = map.solid('chest', C(15), C(16), 0); chest.shutT = 0; herb = { x: C(19), y: C(17), gone: 0 }; find = null; hp = { n: 3, t: 0 };
    map.solid('leverBase', C(15), C(8), 0); lever = { x: C(15), y: C(8), h: 16, on: true, k: 1 }; raftT = 0; raftV = 1;
    bench = map.solid('benchBack', C(30), C(13) - 1.75, 0); bench.shape = 'bench'; bench.seatY = C(13); sitO = [0, 0];   // a bench to sit on (seatY: the middle of its plank)   // a lever on the pond's shore: it stops the raft and starts it
    tree = Object.assign(map.solid('treeTrunk', TREE.x, TREE.y, 0), { up: true, hits: 0, shake: 0, fall: null, grow: 1, back: 0, h: 34 }); axe = { k: 0, stump: 0 }; rod = { k: 0, lag: null, tip: null, w: 0, pk: 0, fl: null, rings: [], n: 0 };   // a tree to chop (hits: blows taken; fall: on its way over; grow: 0..1 as it comes back) and its axe (k: 0..1 in his hand; stump: 0..1 stuck in the stump, not the trunk)
    vill = { x: C(27), y: C(11), z: 0, h: 26, facing: null, home: null, rig: new E.Humanoid(VRIG), met: false, waveT: 0, line: -1 }; if (CLIPS) Mocap.drive(vill.rig, CLIPS);
    boxes = [[20, 23], [23, 22], [26, 24]].map(([cx, cy]) => Object.assign(map.solid('crate', C(cx), C(cy), 0, { scale: 1.6 }), { pushable: true }));
    pots = [[3, 24], [6, 25], [10, 25]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 5, gravity: 700, friction: 6 }), { h: 10, home: [C(cx), C(cy)], gone: 0 }));
    slimes = [[4, 21], [8, 23], [11, 21]].map(([cx, cy]) => Object.assign(new E.Body({ x: C(cx), y: C(cy), r: 6, gravity: 700, friction: 5 }),
      { h: 12, home: [C(cx), C(cy)], hop: Math.random(), dead: 0, dizzy: 0, blob: new E.Blob(SLIME) }));
    yt = 0; guard = false; guardT = 0; lockOn = false; hardT = 0; wasDown = false; beaten = 0; cheerT = cheerP = 0; game.follow(mover, { z: 16 });
    bow = yrig.bow = { st: null, up: 0, k: 0, pk: 0, p: 0, fp: 0, a: -.45, t: 0, cool: 0, nock: false, rf: 0 }; arrows = []; coil = { on: false, armed: false, t: 0, k: 0, pw: 0, ring: 0, rx: 0, ry: 0, rr: 0 }; yrig.coilK = 0;   // the bow (st: 'draw', 'loose' or 'down'; p: hands up and an arrow nocked, 0...3; k: the draw; pk: the draw he had as his fingers opened)
    feed.last = {}; say('TOP-DOWN YARD');
  },
  update(dt) {
    const I = game.input; yt += dt; feed.t = Math.max(0, feed.t - dt); feed.now = [];
    if (I.pressed('view')) game.nextView();
    if (I.pressed('turnl')) game.rotateView(-45); if (I.pressed('turnr')) game.rotateView(45);
    raftV = E.approach(raftV, lever.on ? 1 : 0, dt * 1.5); raftT += dt * raftV; lever.k = E.approach(lever.k, lever.on ? 1 : -1, dt * 9);   // (the raft slows to a stop and gets going again, as the lever says)
    map.moveSolid(raft, C(7) + 56 * Math.sin(raftT * .45), raft.py, 0);   // before the bodies: what stands on them goes with them
    map.moveSolid(lift, lift.px, lift.py, liftZ(yt));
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
    else if (!tree.up && !find && (tree.back -= dt) <= 0 && Math.hypot(mover.x - TREE.x, mover.y - TREE.y) > 150) { tree.up = true; tree.hits = 0; tree.grow = .25; tree.shape = 'treeTrunk'; map.moveSolid(tree); map.version++; }   // (and it grows back while he is away)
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
        if (u >= 1) { if (fl.st === 'fly') { fl.st = 'water'; fl.t = 0; fl.wait = 1.6 + Math.random() * 2.6; fl.bite = 0; splash(fl.x, fl.y, 4); sfx('bump'); } else { fl.st = 'hang'; if (fl.fish) { say('A FISH'); sfx('powerup'); } } }
      } else if (fl.st === 'water') { fl.z = .6 + Math.sin(fl.t * 5) * .25 - (fl.bite > 0 ? 1.5 + Math.sin(fl.t * 24) * .4 : 0); if (fl.bite > 0 && Math.floor(fl.t * 5) !== Math.floor((fl.t - dt) * 5)) rod.rings.push({ x: fl.x, y: fl.y, t: 0 }); }
    }
    if (find) {                                                         // using something: at the chest he kneels in to the lid and lifts it, then turns to the camera with what was inside held high; at the herb he goes down on a knee and picks it
      const F = find, t0 = F.t, low = F.what === herb, lev = F.what === lever, tk = F.what === vill, T = F.what, hx = T.hx || 0, hy = T.hy || 0; F.t += dt;
      if (F.what === FALLEN) {                                          // out of hearts: the blow throws him back, he sags, falls flat on his back and lies there; then he gets up, mended (a jump press gets him up sooner)
        const K = CLIPS && yrig.clips; mover.idle = 0; mover.fidget = null; mover.mercy = Math.max(mover.mercy, .3); F.walk = null;
        if (mover.swimming) { find = null; hp.n = 3; hp.t = .8; if (K && K.playing) K.stop(.15); }   // (knocked into deep water: it wakes him)
        else if (!K) { if (F.t > .5 && !mover.downed) { find = null; hp.n = 3; hp.t = .8; say('UP AGAIN'); sfx('powerup'); mover.mercy = 1.2; } }   // (the page without the captured moves: the engine's own fall onto his back, a longer lie and its get-up)
        else if (F.ph === 0) { if (F.t > .2 && mover.onGround && !(mover.stun > 0)) { F.ph = 1; F.t = 0; say('DOWN'); K.play('Death01', { at: .25, fade: .12, hold: true }); } }
        else if (F.ph === 1) { if (F.t >= 3.5 || (F.t > 1.7 && I.pressed('jump'))) { F.ph = 2; F.t = 0; hp.n = 3; hp.t = .8; say('UP AGAIN'); sfx('powerup'); K.play('LayToIdle', { speed: 1.2, fade: .24, out: .16 }); } }
        else if (F.t >= 1.17 || !K.is('LayToIdle')) { find = null; mover.mercy = 1.2; }
      }
      else if (mover.stun > 0 || mover.downed || !mover.onGround || mover.action) find = null;   // (knocked out of it)
      else if (F.what === bench) {                                      // the bench: he walks to his place in front of it, turns his back to it and sits down, and sits until the stick or a button gets him up
        const K = CLIPS && yrig.clips, m = I.move(), px = F.sx, py = bench.seatY + 5.3, dx = px - mover.x, dy = py - mover.y, d = Math.hypot(dx, dy), FRONT = Math.PI / 2;
        mover.idle = 0; mover.fidget = null; F.walk = null;
        if (F.ph === 0) {
          if (d > 1.2 && !F.there) { const k = E.clamp(d / 16, .2, .55) / d; F.walk = [dx * k, dy * k]; }   // (on his own feet, slower as he comes to it)
          else {                                                        // there: the last of the way and his back to it
            F.there = true; mover.vx = mover.vy = 0; if (d > .02) { const k = Math.min(d, 14 * dt) / d; mover.x += dx * k; mover.y += dy * k; }
            mover.facing = E.approachAng(mover.facing, FRONT, dt * 9);
            if (d < .3 && Math.abs(E.angDiff(mover.facing, FRONT)) < .1) { F.ph = 1; F.t = 0; say('SITTING'); if (K) K.play('Sitting_Enter', { fade: .15, hold: true }); }
          }
          if (F.ph === 0 && F.t > 2.5) find = null;                     // (something in his way)
        }
        else if (F.ph === 1) {                                          // down onto it, and at rest
          mover.vx = mover.vy = 0; mover.facing = FRONT;
          if (K && K.is('Sitting_Enter') && K.done) K.play('Sitting_Idle_Loop', { fade: .25 });
          if (F.t > .9 && (Math.hypot(m[0], m[1]) > .5 || I.pressed('jump') || I.pressed('attack') || I.pressed('dodge'))) { F.ph = 2; F.t = 0; say('UP'); if (K) K.play('Sitting_Exit', { fade: .15, out: .25 }); }
        }
        else { mover.vx = mover.vy = 0; mover.facing = FRONT; if (F.t >= (K ? .98 : .5)) find = null; }   // and up again
        yrig.seatK = F.ph === 1 ? ease(E.clamp(F.t / .55, 0, 1)) : F.ph === 2 ? 1 - ease(E.clamp(F.t / .45, 0, 1)) : 0;
      }
      else if (F.what === tree) {                                       // the tree: he goes round to where the axe is stuck in it, pulls it out and chops; four blows and it comes down. The stick stops him
        const K = CLIPS && yrig.clips, m = I.move(), dx = CHOP.x - mover.x, dy = CHOP.y - mover.y, d = Math.hypot(dx, dy);
        mover.idle = 0; mover.fidget = null; F.walk = null;
        if (F.ph === 0) {
          if (d > 1.2 && !F.there) {                                    // (on his own feet, and round the trunk if he is on its other side)
            const th = Math.atan2(mover.y - TREE.y, mover.x - TREE.x), df = E.angDiff(th, CHOP.side), far = Math.abs(df) > .5 && d > 8, ta = th + E.clamp(df, -.8, .8), R = CHOP.d + 2;
            const tx = far ? TREE.x + Math.cos(ta) * R - mover.x : dx, ty = far ? TREE.y + Math.sin(ta) * R - mover.y : dy, tl = Math.hypot(tx, ty) || 1, k = (far ? .55 : E.clamp(d / 16, .2, .55)) / tl; F.walk = [tx * k, ty * k];
          } else {                                                      // there: the last of the way, and square to it
            F.there = true; mover.vx = mover.vy = 0; if (d > .02) { const k = Math.min(d, 14 * dt) / d; mover.x += dx * k; mover.y += dy * k; }
            mover.facing = E.approachAng(mover.facing, CHOP.face, dt * 9);
            if (d < .3 && Math.abs(E.angDiff(mover.facing, CHOP.face)) < .08) { F.ph = 1; F.t = 0; F.c = .26; F.hit = false; say('CHOPPING');
              if (K) K.play('TreeChopping_Loop', { at: .26, speed: 1.12, fade: .18, out: .3, cues: [[.16, () => { if (find && find.what === tree) find.hit = true; }]] }); }   // (from the end of a blow: his hand goes to the axe where it is stuck, and up it comes)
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
            if (tree.hits >= 4) { tree.up = false; tree.fall = { a: 3, w: 16, t: 0, landed: 0, rest: 0 }; tree.shape = 'stump'; map.moveSolid(tree); map.version++; say('TIMBER'); F.ph = 2; F.t = 0; if (K) K.stop(.34); }
          }
          if (F.ph === 1 && F.t > .5 && (Math.hypot(m[0], m[1]) > .5 || I.pressed('jump') || I.pressed('dodge'))) { F.ph = 2; F.t = 0; if (K) K.stop(.22); }
        }
        else { mover.vx = mover.vy = 0; if (!K) yrig.chopK = 1 - ease(E.clamp(F.t / .25, 0, 1)); if (F.t >= .3) find = null; }   // (and the axe is left where it belongs: in the trunk, or in the stump)
      }
      else if (F.what === ROD) {                                        // the rod: he steps to his place on the shore and takes it. The trigger draws it back over his shoulder, as far as it is squeezed; let go and he casts, as far as it was drawn. With the float out the trigger reels it in, as fast as it is squeezed, and the use button pulls it out: with a fish on, if the float was down
        const K = CLIPS && yrig.clips, m = I.move(), dx = FISH.x - mover.x, dy = FISH.y - mover.y, d = Math.hypot(dx, dy), v = I.value('sprint'), sm = u => { u = E.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
        const hold = () => { if (K) K.play('Fishing_Cast', { at: 1.66, speed: 0, hold: true, fade: .28, out: .3 }); F.ct = 1.66; };   // (the rod held out in front of him: the end of the captured cast, held)
        mover.idle = 0; mover.fidget = null; F.walk = null;
        if (F.ph === 0) {
          if (d > 1.2 && !F.there) { const k = E.clamp(d / 16, .2, .55) / d; F.walk = [dx * k, dy * k]; }
          else {
            F.there = true; mover.vx = mover.vy = 0; if (d > .02) { const k = Math.min(d, 14 * dt) / d; mover.x += dx * k; mover.y += dy * k; }
            mover.facing = E.approachAng(mover.facing, FISH.face, dt * 9);
            if (d < .3 && Math.abs(E.angDiff(mover.facing, FISH.face)) < .08) { F.ph = 1; F.t = 0; F.s = 'ready'; F.reel = 0; F.ra = 0; F.jt = 0; rod.w = rod.pk = 0; rod.fl = null; say('FISHING'); hold(); }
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
              rod.fl = { st: 'fly', x0: a[0], y0: a[1], z0: a[2], x1: FISH.x + 30 + 44 * pw, y1: FISH.y + (Math.random() - .5) * 6, x: a[0], y: a[1], z: a[2], t: 0, T: .42 + .3 * pw, h: 7 + 11 * pw, wait: 0, bite: 0, fish: false }; say(pw > .9 ? 'A LONG CAST' : 'CAST'); }
            if (F.ct >= 1.72 && F.thrown) F.s = 'out';
          }
          else if (F.s === 'out') {
            const reel = !!fl && fl.st === 'water' && v > .1; F.reel = E.approach(F.reel, reel ? 1 : 0, dt * 5);
            if (reel) {                                                 // the trigger reels in: the float comes back across the water as fast as it is squeezed
              F.ra += dt * (4 + 14 * v); fl.x -= (10 + 46 * v) * dt; fl.bite = 0;
              if (K && !K.is('Fishing_Reel')) K.play('Fishing_Reel', { fade: .22, out: .25 }); if (K && K.is('Fishing_Reel')) K.speed = .5 + 1.6 * v;
              if (fl.x <= FISH.x + 15) { rod.fl = { st: 'back', x0: fl.x, y0: fl.y, z0: fl.z, x: fl.x, y: fl.y, z: fl.z, t: 0, T: .3, h: 3, fish: false }; splash(fl.x, fl.y, 2); F.s = 'ready'; F.slack = true; hold(); }
            } else {
              if (K && K.is('Fishing_Reel')) hold(); F.ct = 1.72;
              if (fl && fl.st === 'water') {                            // (left alone, sooner or later the float goes down: a bite, for about a second)
                if (fl.bite > 0) { if ((fl.bite -= dt) <= 0) { fl.bite = 0; fl.wait = 2 + Math.random() * 2.5; } }
                else if ((fl.wait -= dt) <= 0) { fl.bite = .95; say('A BITE'); sfx('pickup'); splash(fl.x, fl.y, 2); }
              }
            }
            if (F.s === 'out' && fl && fl.st === 'water' && I.pressed('attack')) {   // the use button: he pulls the rod up and back, and out comes the float
              F.s = 'catch'; F.jt = .3; F.got = fl.bite > 0; F.lifted = false; sfx('whoosh'); if (K) K.play('Fishing_Catch', { at: .3, speed: 0, hold: true, fade: .1, out: .3 }); }
          }
          else if (F.s === 'catch') {
            F.jt += dt * 1.15;
            if (!F.lifted && F.jt >= .58 && fl) { F.lifted = true; splash(fl.x, fl.y, F.got ? 7 : 3); rod.fl = { st: 'back', x0: fl.x, y0: fl.y, z0: fl.z, x: fl.x, y: fl.y, z: fl.z, t: 0, T: .5, h: 12, fish: F.got }; if (!F.got) say('NOTHING ON IT'); }
            if (F.jt >= 2.02) { if (F.got) { rod.n++; say(rod.n > 1 ? rod.n + ' FISH' : 'ONE FISH'); sfx('pickup'); } rod.fl = null; F.s = 'ready'; hold(); }   // (into his bag it goes, and the rod is ready again)
          }
          if (K && dt > 0) { if (K.is('Fishing_Cast')) K.speed = (F.ct - K.time) / dt; else if (K.is('Fishing_Catch')) K.speed = (Math.min(F.jt, K.dur - .01) - K.time) / dt; }   // (the captured cast and catch are not played but held at their place: the trigger's, or this count's)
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
        if (F.t < .25 && d > arm) { const k = Math.min(d - arm, F.sp * dt) / d; mover.x += (ex - mover.x) * k; mover.y += (ey - mover.y) * k; }   // (a short step in, to arm's length: from a run he goes down into it as he comes)
        else if (F.t < .25 && (low || lev || tk) && d < (lev ? 8.9 : tk ? 17 : 8.5)) { const k = Math.min((lev ? 8.9 : tk ? 17 : 8.5) - d, 50 * dt); mover.x -= Math.cos(mover.facing) * k; mover.y -= Math.sin(mover.facing) * k; }   // (or back, off what is at his feet)
        mover.vx = mover.vy = 0; mover.facing = E.approachAng(mover.facing, low || lev || tk || F.t < .62 ? Math.atan2(T.y - mover.y, T.x - mover.x) + (lev ? .4 : 0) : toCamera(), dt * 11);   // (at the lever a little side on, so that it is his free hand that comes to it)
        if (tk) {                                                       // talking: he stands and listens, nods at the end; the stick walks him out of it
          const m = I.move(); mover.idle = 0; mover.fidget = null;
          if (t0 < 2.5 && F.t >= 2.5 && CLIPS) yrig.clips.play('Head Nod', { fade: .2, out: .3 });
          if (F.t >= 3.4 || (F.t > .6 && Math.hypot(m[0], m[1]) > .5)) find = null;
        }
        else if (lev) {                                                 // the lever: a hand out to it at chest height, and over it goes
          if (t0 < .42 && F.t >= .42) { lever.on = !lever.on; say(lever.on ? 'RAFT: GO' : 'RAFT: STOP'); sfx('clang'); }
          yrig.touchK = ease(E.clamp(Math.min(F.t / .3, (1.05 - F.t) / .3), 0, 1));
          if (F.t >= 1.05) find = null;
        }
        else if (t0 < .34 && F.t >= .34) { if (low) { herb.gone = 7; say(hp.n < 3 ? 'MENDED' : 'PICKED A HERB'); hp.n = 3; hp.t = .8; sfx('pickup'); } else { chest.shape = 'chestOpen'; chest.shutT = 9; sfx('thud'); } }
        if (!low && !lev && !tk && t0 < .62 && F.t >= .62) { say('FOUND A GEM'); sfx('powerup'); }
        if (!lev && !tk) yrig.reachLow = low ? 1 : 0; yrig.reachK = ease(E.clamp(low ? Math.min(F.t / .26, (.74 - F.t) / .2) : F.t / .26, 0, 1)); yrig.aloftK = ease(E.clamp(Math.min((F.t - .62) / .3, (1.8 - F.t) / .16), 0, 1));
        if (!lev && !tk && F.t >= (low ? .74 : 1.8)) find = null;
      }
    }
    else if (I.pressed('attack')) {                                     // hands: open the chest or pick the herb in front of it, throw what it holds, or take the nearest pot or dizzy slime
      const what = inReach();
      if (what === vill) { vill.line = (vill.line + 1) % VILL_LINES.length; say('TALKING'); if (CLIPS) yrig.clips.play('Idle Listening', { fade: .3, out: .3 }); }   // (he listens: captured, where the page has it)
      if (what === lever && CLIPS) yrig.clips.play('Interact', { speed: 1.5, fade: .1, out: .22 });   // (the captured reach, where the page has it)
      if (what) find = { t: 0, what, sp: E.clamp(Math.hypot(mover.vx, mover.vy), 50, 95), ph: 0, sx: E.clamp(mover.x, bench.x - 8, bench.x + 8) };   // (ph, sx: the bench's, how far into sitting he is and his place on it)
      else if (mover.holding) { mover.toss(); sfx('whoosh'); }
      else {
        const near = loose().sort((a, b) => Math.hypot(a.x - mover.x, a.y - mover.y) - Math.hypot(b.x - mover.x, b.y - mover.y));
        let took = false; for (const t of near) if (mover.take(t)) { sfx('pickup'); took = true; break; }
        if (!took && bladeFree()) { if (blade.step >= 2 && (!blade.busy || blade.current.phase === 'recover')) blade.cancel(); if (blade.press()) coil.armed = true; }                        // nothing in reach of its hands: the sword (press again as a cut ends for the next of three)
      }
    }
    if (!find && I.pressed('dodge')) {                                  // a roll on the ground, a dive in the air
      if (!mover.onGround) mover.dive();
      else {                                                            // (the roll goes the way the stick is pushed: sideways or back from a slime it is locked on; and further from a run)
        const m = I.move(), g = Math.hypot(m[0], m[1]) > .3 ? game.view.screenDirToGround(m[0], m[1]) : null;
        mover.dodge(g ? Math.atan2(g[1], g[0]) : undefined, 34 + Math.max(0, Math.hypot(mover.vx, mover.vy) - 50) * .4);
      }
    }
    yswingCool = Math.max(0, yswingCool - dt);                          // the rope: in the air under its top, it takes hold
    if (!mover.swinging && !mover.onGround && yswingCool <= 0) {
      const d = Math.hypot(mover.x - PIV.x, mover.y - PIV.y), hz = mover.z + 33;
      if (d < 24 && hz > PIV.z - 110 && hz < PIV.z - 20) mover.swingFrom(PIV.x, PIV.y, PIV.z);
    }
    if (mover.swinging) yswingCool = .4;
    {                                                                   // lock held (by touch a tap holds it, and another lets go): its face kept to the nearest slime (the one it has, while that one is near)
      lockOn = byTouch() ? lockOn !== I.pressed('lock') : I.down('lock');
      const ok = s => s && s.dead <= 0 && !s.heldBy && Math.hypot(s.x - mover.x, s.y - mover.y) < 190, T = lockOn && !mover.holding && E.targets(mover, slimes.filter(ok), { range: 150, dz: 80 })[0];
      mover.lock = lockOn && !mover.holding ? (ok(mover.lock) ? mover.lock : T ? T.target : null) : null;
      if (byTouch() && !mover.lock) lockOn = false;                     // (no slime near to face: the tap lets go by itself)
    }
    {                                                                   // the bow: with lock held, the sprint trigger's travel is the draw (a key draws all the way); let go and the arrow flies
      const B = bow, K = CLIPS && yrig.clips, can = lockOn && !find && hardT <= 0 && mover.onGround && bladeFree() && !blade.busy && !guard && !mover.shoving && !mover.pulling && !mover.hurt && !(cheerP > 0) && !coil.on;
      const v = can ? I.value('sprint') : 0;
      if (B.st && K && !K.is('Bow Pull Back') && !K.is('Bow Release')) { B.st = null; B.k = B.p = 0; }   // (another captured move has the body: a hard landing, a fall)
      if (B.st === 'draw' && !can) B.st = 'down';                         // (lock let go, or his hands are wanted elsewhere: the bow comes down and nothing flies)
      else if (B.st === 'draw' && v < .08) {
        if (B.pk < .25) B.st = 'down';                                    // (hardly drawn: let down)
        else {                                                            // loosed: the arrow leaves at the speed of the draw, at what he is locked on or the way he faces
          const pw = B.pk, G = yrig.J.handL || [8, 0, 18], c = Math.cos(B.rf), n = Math.sin(B.rf), x = mover.x + G[0] * c - G[1] * n, y = mover.y + G[0] * n + G[1] * c, z = mover.z + G[2];
          const T = mover.lock, sp = 170 + 230 * pw, th = T ? Math.atan2(T.y - y, T.x - x) : mover.facing, far = T ? Math.max(1, Math.hypot(T.x - x, T.y - y)) : 0, tt = far / sp;
          arrows.push({ x, y, z, vx: Math.cos(th) * sp, vy: Math.sin(th) * sp, vz: T ? ((T.z || 0) + 5 - z) / tt + 80 * tt : 14 - 20 * (1 - pw), pw, life: 1.5, stuck: 0, d: [Math.cos(th), Math.sin(th), 0] });
          B.st = 'loose'; B.t = 0; B.nock = false; B.cool = .3; B.k = 0;
          if (K) K.play('Bow Release', { mask: 'upper', speed: 1.3, fade: .04, out: .25 });
          sfx('whoosh'); say(pw > .9 ? 'FULL DRAW' : 'ARROW');
        }
      }
      if ((!B.st || B.st === 'down') && can && v > .1 && B.cool <= 0) {   // the trigger touched: the bow comes up and an arrow goes on the string
        if (!B.st) { B.k = B.pk = 0; B.p = B.t < .8 && B.up > .5 ? .12 : 0; if (K) K.play('Bow Pull Back', { speed: 0, hold: true, mask: 'upper', fade: .12, out: .18 }); }
        B.st = 'draw'; B.nock = true;
      }
      if (B.st === 'draw') {
        B.p = E.approach(B.p, .3, dt * 1.6);
        const want = E.clamp((v - .1) / .85, 0, 1); B.k = B.p < .3 ? 0 : E.approach(B.k, want, dt * (want > B.k ? 1.7 : 3)); B.pk = Math.max(B.k, B.pk - dt * 1.5);
      } else if (B.st === 'down') {
        B.k = E.approach(B.k, 0, dt * 4); if (B.k <= 0) B.p = E.approach(B.p, 0, dt * 2.2);
        if (B.p <= .02) { B.st = null; B.nock = false; if (K && K.is('Bow Pull Back')) K.stop(.15); }
      } else if (B.st === 'loose' && B.t > .4) B.st = null;
      B.t += dt; B.cool = Math.max(0, B.cool - dt); B.up = E.approach(B.up, B.st ? 1 : 0, dt * (B.st ? 9 : 5)); if (B.up <= 0) B.nock = false;
      if (K && K.is('Bow Pull Back') && dt > 0) K.speed = ((B.p + .7 * B.k) * (K.dur - .01) - K.time) / dt;   // (the captured draw is not played but held at the trigger's place in it)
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
    { const aim = bow.st === 'draw' || bow.st === 'loose', m = aim && I.move(), gd = aim && game.view.screenDirToGround(m[0], m[1]), f = 1 - .45 * bow.k;   // (aiming he steps, slower the further the string is back, and the trigger is the bow's, not a sprint)
      mover.update(dt, map, find || hardT > 0 ? { move: find && find.walk || [0, 0], jumpPressed: !!find && find.what === FALLEN && mover.downed && find.t > 2 && I.pressed('jump') } : aim ? { move: [gd[0] * f, gd[1] * f], sprint: 0, jumpPressed: I.pressed('jump') } : I); }    // (his hands are in the chest, or he has just come down hard: the stick waits)
    if (CLIPS) {                                                        // the captured moves (yrig.clips plays them over his own animation)
      const K = yrig.clips;
      if (mover.hurt && !mover.downed && !mover.swimming && !mover.action && !mover.trick && !mover.holding && !(mover.stun > 0)) {            // down from high (the tower): he lands on one knee with a hand to the ground, takes the weight, and gets up
        K.play('Land_Three_Point', { at: .55, fade: .05, out: .3 }); hardT = .38; mover.vx *= .3; mover.vy *= .3; game.shake(2); sfx('thud');
      } else if (K.is('Land_Three_Point') && (!mover.onGround || mover.stun > 0 || mover.action || mover.trick || (hardT <= 0 && Math.hypot(mover.vx, mover.vy) > 14))) K.stop(.16);   // (the stick again: up and off)
      else if (K.is('Land_Three_Point') && K.time > 1.02 && K.w >= 1) K.stop(.32);   // (the weight taken: he gets up)
      const up = mover.downed && mover.action && mover.action.name === 'getUp';
      if (mover.downed && !wasDown) K.play('Death_B', { at: .4, speed: 1.4, fade: .07, hold: true });   // thrown down: off his feet, through the air and flat onto his back
      else if (up && !K.is('LayToIdle')) K.play('LayToIdle', { speed: 1.5 * (mover.action.o.speed || 1), fade: .24, out: .16 });   // and up again, in the time the body takes to stand
      else if (!mover.downed && (K.is('Death_B') || (K.is('LayToIdle') && (!mover.onGround || mover.stun > 0)))) K.stop(.14);   // (into the water, or hit again)
      if (K.is('Interact') && !(find && find.what === lever)) K.stop(.15);
      if (K.is('TreeChopping_Loop') && !(find && find.what === tree && find.ph === 1)) K.stop(.2);
      if ((K.is('Fishing_Cast') || K.is('Fishing_Reel') || K.is('Fishing_Catch')) && !(find && find.what === ROD && find.ph === 1)) K.stop(.22);
      if ((K.is('Idle Listening') || K.is('Head Nod')) && !(find && find.what === vill)) K.stop(.25);
      if ((K.is('Sitting_Enter') || K.is('Sitting_Idle_Loop') || K.is('Sitting_Exit')) && !(find && find.what === bench)) K.stop(.2);
      if (K.playing) { mover.idle = 0; mover.fidget = null; }           // (a captured move is something to do: he does not start to stretch or look about in the middle of it)
      if (K.is('Victory') && (!mover.onGround || mover.stun > 0 || mover.downed || mover.action || blade.busy || guard || find)) K.stop(.1);
    }
    wasDown = mover.downed;
    {                                                                   // the villager: his eyes follow the hero, he turns to him and waves as he comes near, and talks when spoken to
      const dv = Math.hypot(mover.x - vill.x, mover.y - vill.y), talking = !!find && find.what === vill;
      if (vill.home === null) vill.home = vill.facing = toCamera() + .5;
      if (dv < 7.5 && dv > .01) { const k = (7.5 - dv) / dv; mover.x += (mover.x - vill.x) * k; mover.y += (mover.y - vill.y) * k; }   // (he stands his ground)
      if (dv > 76) vill.met = false;
      vill.near = talking || (dv < 34 && !mover.lock && !guard && !blade.state);   // (close to him the sword is put away at his hip: no blade pointed at someone he talks to)
      if (!vill.met && dv < 40 && mover.onGround) { vill.met = true; vill.waveT = 1.5; if (CLIPS) vill.rig.clips.play('Wave_Hello', { speed: 1.5, fade: .2, out: .3 }); }
      vill.waveT = Math.max(0, vill.waveT - dt);
      vill.facing = E.approachAng(vill.facing, dv < 60 || talking ? Math.atan2(mover.y - vill.y, mover.x - vill.x) : vill.home, dt * (talking ? 8 : 4));
      vill.rig.update(dt, Object.assign({ x: vill.x, y: vill.y, z: 0, vx: 0, vy: 0, facing: vill.facing, gait: true, lookAt: dv < 90 ? mover : null },
        CLIPS ? { clip: talking && find.t < 2.6 ? ['Idle_Talking', { fade: .25, out: .3 }] : ['Idle_FoldArms_Loop', { fade: .35, out: .3 }] } : { pose: vill.waveT > 0 || (talking && find.t < .9) ? 'wave' : 'hips' }));
    }
    for (const s of slimes) { if (s.dead > 0 && !s.out) beaten++; s.out = s.dead > 0; }   // three slimes beaten without taking a hit: a cheer
    if (beaten >= 3) { beaten = 0; cheerT = .35; }
    if (cheerT > 0 && (cheerT -= dt) <= 0 && mover.onGround && !find && !blade.busy && bladeFree()) {
      say('THREE IN A ROW'); sfx('powerup');
      if (CLIPS) yrig.clips.play('Victory', { until: 'move', blade: true, cues: [[.53, () => sfx('jump')], [1.18, () => sfx('land')]] });   // (up off his feet with his sword in the air; the stick takes him out of it)
      else cheerP = 1.1;
    }
    cheerP = Math.hypot(mover.vx, mover.vy) > 14 || !mover.onGround || mover.stun > 0 || blade.busy || find ? 0 : Math.max(0, cheerP - dt);
    if (mover.inHazard) mover.respawn();
    if (blade.busy && !bladeFree()) blade.cancel();
    guard = !find && I.down('pull') && mover.onGround && !mover.shoving && !mover.pulling && !blade.busy && bladeFree();   // the pull button away from a crate: the sword held up across him, a block
    { const Cc = coil, ok = mover.onGround && bladeFree() && !guard && !find && !bow.st && hardT <= 0 && !mover.holding && !mover.shoving && !mover.pulling;   // the sword button held on after a cut: he winds up for a spin cut, deeper the longer it is held
      if (!I.down('attack') || !ok) {
        if (Cc.on && ok && Cc.k >= .3 && !blade.busy) {                 // let go: the spin, as wide as he was wound (a full wind-up fells what it reaches)
          Cc.pw = Cc.k; blade.step = 3; blade.idle = 0; blade.current.spec.reach = 8 + 3.5 * Cc.k; blade.current.start(); Cc.ring = .3; Cc.rx = mover.x; Cc.ry = mover.y; Cc.rr = 24 + 14 * Cc.k;
          say(Cc.k >= 1 ? 'GREAT SPIN' : 'SPIN CUT');
        }
        Cc.on = Cc.armed = false; Cc.t = 0;
      } else if (Cc.armed && !blade.busy) { if (!Cc.on) { Cc.on = true; Cc.t = 0; } Cc.t += dt; if (Cc.k < 1 && Cc.t >= .95) { say('WOUND UP'); sfx('pickup'); } }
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
    for (const p of pots) {                                             // pots: carried, thrown, broken, back again
      if (p.gone > 0) { p.gone -= dt; if (p.gone <= 0) Object.assign(p, { x: p.home[0], y: p.home[1], z: 0, vx: 0, vy: 0, vz: 0, thrown: null }); continue; }
      if (p.heldBy) continue;
      p.update(dt, map);
      if (p.thrown) {
        for (const s of slimes) if (s.dead <= 0 && Math.hypot(p.x - s.x, p.y - s.y) < 11 && Math.abs(p.z - s.z) < 14) { s.dead = 2; p.gone = 2; sfx('stomp'); }
        if (p.landed && p.gone <= 0) { p.gone = 2; sfx('bump'); }
      }
    }
    for (const s of slimes) if (s.dead <= 0 && !s.heldBy) {             // a stomp, a twirl, or the slime's knock
      if (mover.stomp(s)) { s.dead = 2; sfx('stomp'); }
      else if (mover.twirlHit(s)) { const a = Math.atan2(s.y - mover.y, s.x - mover.x); s.vx = Math.cos(a) * 120; s.vy = Math.sin(a) * 120; s.jump(170); s.dizzy = 3; sfx('swing'); }
      else if (s.dizzy <= 0 && !mover.invulnerable && !mover.twirling && Math.hypot(mover.x - s.x, mover.y - s.y) < mover.r + s.r && Math.abs(mover.z - s.z) < 12) {
        const a = Math.atan2(s.y - mover.y, s.x - mover.x);
        if (guard && Math.abs(E.angDiff(mover.facing, a)) < 1.25) {      // met on his guard from the front: it bounces off, and off a block raised just in time it is left dizzy
          s.vx = Math.cos(a) * 80; s.vy = Math.sin(a) * 80; s.jump(110); mover.vx -= Math.cos(a) * 30; mover.vy -= Math.sin(a) * 30;
          if (guardT < .3) { s.dizzy = 3; say('PARRY'); sfx('hit'); } else { say('BLOCKED'); sfx('bump'); }
        } else if (hp.n <= 1) { mover.knock(s, CLIPS ? undefined : { down: true, lie: 1.8 }); beaten = 0; hp.n = 0; hp.t = .8; sfx('hurt'); game.shake(3); find = { what: FALLEN, t: 0, ph: 0 }; }   // (hit on his last heart: he is out, and comes round mended)
        else { mover.knock(s, Math.abs(E.angDiff(mover.facing, a)) > 2 ? { down: true } : undefined); beaten = 0; hp.n = Math.max(1, hp.n - 1); hp.t = .8; sfx('hurt'); }   // (caught from behind he is thrown onto his back, and gets up)
      }
    }
    touchWords();
    yrig.update(dt, mover.rigState(Object.assign(mover.riding ? {} : { ground: yardGround }, find && find.what === vill ? { lookAt: vill } : mover.lock ? { lookAt: mover.lock } : {}, blade.state ? { attack: blade.state } : null, guard ? { pose: 'block' } : null, coil.on && !blade.state ? { pose: 'coil' } : null, find ? (find.what === vill || find.what === FALLEN ? null : find.what === tree ? (CLIPS || !find.ph ? null : { pose: 'chop' }) : find.what === ROD ? (CLIPS || !find.ph ? null : { pose: 'fish' }) : find.what === bench ? (CLIPS || !find.ph ? null : { pose: 'seat' }) : find.what === lever ? (CLIPS ? null : { pose: 'touch' }) : { pose: find.what === herb || find.t < .62 ? 'reach' : 'aloft' }) : null, cheerP > 0 ? { pose: 'cheer' } : null, bow.up > 0 ? (CLIPS ? { facing: bow.rf } : { pose: 'bow', facing: bow.rf }) : null, (vill.near && !blade.state && !guard) || (find && (find.what === bench || find.what === tree || find.what === ROD) && find.ph) || axe.k > .02 || rod.k > .02 || bow.up > .05 ? { sheathe: true } : null, mover.wading > .02 && yrig.downW > 0 ? { wade: mover.wading * mover.wadeDepth * (1 - .7 * Math.min(1, yrig.downW)) } : null, sitO[1] ? { x: mover.x + sitO[0], y: mover.y + sitO[1] } : null)));   // (flat on his back in the shallows he lies on the bottom, not under it: he is drawn only a little way into the water)
    if (rod.k > 0 && yrig.J && yrig.J.handL) { const G = yrig.J.handL, a = rodAngle(G) + (yrig.rodSway || 0); rod.lag = rod.lag === null ? a : rod.lag + (a - rod.lag) * Math.min(1, dt * 12);   // the rod's tip trails its butt (it bends in the cast), and the float flies from where the tip is
      const o = yrig.worldOffset(rodPoint(G, a, rod.lag, 1)); rod.tip = [yrig.x + o[0], yrig.y + o[1], yrig.z + o[2]];
      const T = rod.tip, len = rod.fl && rod.fl.fish && (rod.fl.st === 'hang' || rod.fl.st === 'back') ? 13 : 6; let b = rod.bob;   // and what hangs from the tip swings on its line: it trails as the rod goes back, and a fish dangles in to him
      if (!b || rod.k < 1 || Math.hypot(b[0] - T[0], b[1] - T[1], b[2] - T[2]) > len * 3) b = rod.bob = [T[0], T[1], T[2] - len, 0, 0, 0];
      if (dt > 0) { const dm = Math.max(0, 1 - 2.5 * dt); b[5] -= 420 * dt; for (let i = 0; i < 3; i++) { b[3 + i] *= dm; b[i] += b[3 + i] * dt; }
        const dx = b[0] - T[0], dy = b[1] - T[1], dz = b[2] - T[2], d = Math.hypot(dx, dy, dz);
        if (d > len) { const q = len / d, n = [T[0] + dx * q, T[1] + dy * q, T[2] + dz * q]; for (let i = 0; i < 3; i++) { b[3 + i] = E.clamp(b[3 + i] + (n[i] - b[i]) / dt, -220, 220); b[i] = n[i]; } } }
    } else { rod.lag = null; rod.tip = null; rod.bob = null; yrig.rodSway = 0; }
    { const hz = yrig.J.hipC ? yrig.J.hipC[2] : yrig.o.hipZ, k = find && find.what === bench && find.ph ? E.clamp((yrig.o.hipZ - .3 - hz) / (yrig.o.hipZ - 7.2), 0, 1) : 0; sitO = [0, k * (bench.seatY + 3.5 - mover.y)]; }   // (as his hips go down he is drawn that much further back, onto the plank: his body stays in front of what is solid of it)   // (locked on, his eyes are on it too; a cut of the sword is the page's)
    watchCommon(mover);
    const m = mover;
    flag(m.onPole && !m.perched, 'onPole', 'CLIMBING A POLE'); flag(m.perched, 'perched', 'PERCHED');
    flag(m.onRail && !m.onRail.slide, 'onRail', 'MONKEY BARS'); flag(m.onRail && m.onRail.slide, 'onLine', 'ZIP LINE');
    flag(m.riding === raft, 'raft', 'ON THE RAFT'); flag(m.riding === lift, 'lift', 'ON THE LIFT');
    flag(m.shoving && !m.pulling, 'shoving', 'PUSHING A CRATE'); flag(m.pulling, 'pulling', 'PULLING A CRATE');
    flag(m.balancing, 'balancing', 'BALANCING'); flag(m.panting, 'panting', 'OUT OF BREATH'); flag(hp.n === 1, 'limping', 'HURT: LIMPING'); flag(hp.n <= 0, 'out', 'OUT COLD'); flag(!!find && find.what === tree && find.ph === 1, 'chopping', 'CHOPPING'); flag(!!find && find.what === ROD && find.ph === 1, 'fishing', 'FISHING');
    flag(m.crawling && Math.hypot(m.vx, m.vy) > 4, 'crawling', 'CRAWLING'); flag(m.sprintK > .5 && m.onGround, 'sprinting', 'SPRINTING'); flag(!!m.lock, 'locked', 'LOCKED ON'); flag(bow.st === 'draw' && bow.p >= .3, 'aiming', 'BOW'); flag(coil.on && coil.k > .15, 'coiling', 'WINDING UP');
  },
  draw(r) {
    map.drawFloor(r); map.queueWalls(r);
    for (const s of map.solids) if (s !== tree || !tree.up) r.shape(s.shape, s.px, s.py, s.z, s.o);
    {                                                                   // the tree: standing (it shudders at a blow, and shows the cut), growing back, or on its way over; and its axe, stuck in it
      const sk = tree.shake > 0 ? Math.sin(tree.shake * 52) * 1.3 * tree.shake / .26 : 0, ux = Math.cos(CHOP.side), uy = Math.sin(CHOP.side);
      if (tree.up) r.shape('yardTree', TREE.x - ux * sk, TREE.y - uy * sk, 0, tree.grow < 1 ? { scale: Math.round(tree.grow * 16) / 16 } : undefined);
      else if (tree.fall && (tree.fall.rest < 1.3 || Math.floor(tree.fall.rest * 22) % 2)) r.shape('treeFall', TREE.x, TREE.y, 0, { params: { tip: Math.round(tree.fall.a / 2) * 2, dir: Math.round(CHOP.fall * 180 / Math.PI) } });
      if (tree.up && tree.hits > 0) r.queue(TREE.x + ux * 3.4, TREE.y + uy * 3.4, 14, g => { const h = tree.hits, q = (k, z) => { const p = r.w(TREE.x + ux * k - ux * sk, TREE.y + uy * k - uy * sk, z); return [p[0], p[1]]; };   // the cut: a pale wedge in the trunk, deeper with each blow
        E.px.poly(g, [q(3.3, 16.2 + .5 * h), q(3.3, 13.4 - .3 * h), q(2.6 - .75 * h, 14.2)], '#e8cf9a'); const a = q(3.3, 13.4 - .3 * h), b = q(2.6 - .75 * h, 14.2); E.px.line(g, a[0], a[1], b[0], b[1], '#b8925a'); }, { bias: .03 });
      if (axe.k < 1) { const A = CHOP.axeTrunk, B = CHOP.axeStump, V = E.V3, k = axe.stump, G = V.lerp(A.G, B.G, k), d = V.norm(V.lerp(A.d, B.d, k)), e = V.norm(V.lerp(A.e, B.e, k));
        if (tree.up && tree.grow >= 1) { G[0] -= ux * sk; G[1] -= uy * sk; }
        const loose = axe.k > 0;                                         // (on its way to his hand it is his: the figure draws it, from there to his grip)
        if (loose) { const o = yrig.worldOffset([1, 0, 0]), ol = Math.hypot(o[0], o[1]) || 1, c = o[0] / ol, n = o[1] / ol, L = (p, at) => { const x = p[0] - (at ? yrig.x : 0), y = p[1] - (at ? yrig.y : 0); return [(x * c + y * n) / ol, (-x * n + y * c) / ol, p[2] - (at ? yrig.z : 0)]; };
          yrig.axe = { k: axe.k, G: L(G, true), d: V.norm(L(d)), e: V.norm(L(e)) }; }
        else { yrig.axe = null; r.queue(G[0], G[1], G[2], g => { const a = r.w(G[0], G[1], G[2]), b = r.w(G[0], G[1], G[2] + 1); drawAxe(g, p => r.w(p[0], p[1], p[2]), G, d, e, Math.hypot(b[0] - a[0], b[1] - a[1])); }, { bias: .04 }); }
      } else yrig.axe = { k: 1, G: [0, 0, 0], d: [1, 0, 0], e: [0, 0, -1] };
    }
    {                                                                   // the rod: in its rest at the water's edge (a forked stick holds it, leaning out), or his; the float in the air or on the water, and the rings round it
      const V = E.V3, RG = [ROD.x, ROD.y, .5], RD = V.norm([.42, 0, .9]), fl = rod.fl, W = p => r.w(p[0], p[1], p[2]);
      r.queue(ROD.x + 3.4, ROD.y, 0, g => { const a = W([ROD.x + 3.4, ROD.y, 0]), b = W([ROD.x + 3.4, ROD.y, 6]), c1 = W([ROD.x + 2.6, ROD.y - .8, 8.2]), c2 = W([ROD.x + 4.4, ROD.y + .8, 8.2]);
        E.px.line(g, a[0], a[1], b[0], b[1], '#5a4024', 2); E.px.line(g, b[0], b[1], c1[0], c1[1], '#5a4024'); E.px.line(g, b[0], b[1], c2[0], c2[1], '#5a4024'); }, { bias: .02 });
      if (rod.k > 0) { const o = yrig.worldOffset([1, 0, 0]), ol = Math.hypot(o[0], o[1]) || 1, c = o[0] / ol, n = o[1] / ol, L = (p, at) => { const x = p[0] - (at ? yrig.x : 0), y = p[1] - (at ? yrig.y : 0); return [(x * c + y * n) / ol, (-x * n + y * c) / ol, (p[2] - (at ? yrig.z : 0)) / ol]; };
        yrig.rod = { k: rod.k, G: L(RG, true), d: V.norm(L(RD)), lag: rod.lag, own: !(fl && fl.st !== 'hang'), end: fl && fl.st !== 'hang' ? L([fl.x, fl.y, fl.z + .8], true) : rod.bob && rod.k >= 1 ? L(rod.bob, true) : null, sag: fl && fl.st === 'water' ? 5 - 3.5 * (find && find.reel || 0) : 1, fish: fl && fl.fish ? 1 + (Math.floor(yrig.t * 9) & 1) : 0 }; }
      else { yrig.rod = null; r.queue(ROD.x + 4, ROD.y, 6, g => { const a = W(RG), b = W([RG[0], RG[1], RG[2] + 1]), pts = ROD_S.map(s => V.add(RG, V.mul(RD, ROD_L * s))), tip = pts[pts.length - 1], e = [tip[0], tip[1], tip[2] - 6];
        drawRod(g, W, pts, Math.hypot(b[0] - a[0], b[1] - a[1])); drawLine(g, W, tip, e, 0); const q = W(e); drawFloat(g, q[0], q[1], false); }, { bias: .04 }); }
      if (fl && fl.st !== 'hang') r.queue(fl.x, fl.y, Math.max(0, fl.z), g => { const q = W([fl.x, fl.y, fl.z + .8]); drawFloat(g, q[0], q[1], fl.st === 'back' && fl.fish ? 1 + (Math.floor(yrig.t * 9) & 1) : 0); }, { bias: .06 });
      for (const k of rod.rings) r.queue(k.x, k.y, 0, g => { const R = 1.5 + 10 * k.t, col = k.t < .3 ? '#ffffff' : k.t < .6 ? '#d8f6ff' : '#8ec8f0'; let a = W([k.x + R, k.y, .1]);
        for (let i = 1; i <= 10; i++) { const t = i / 10 * Math.PI * 2, b = W([k.x + Math.cos(t) * R, k.y + Math.sin(t) * R, .1]); if (i % 2 || k.t < .45) E.px.line(g, a[0], a[1], b[0], b[1], col); a = b; } }, { bias: .01 });
    }
    for (const p of POLES) r.queue(p.x, p.y, p.z, g => r.box(g, p.x - 2, p.y - 2, p.z, p.x + 2, p.y + 2, p.z + p.h, '#e0bc78', '#8a6a3a'));
    for (const R of RAILS) drawRail(r, R);
    drawFrame(r);
    for (const p of pots) if (p.gone <= 0) r.shape('pot', p.x, p.y, p.z);
    if (coil.ring > 0) { const u = 1 - coil.ring / .3, R = coil.rr * (.45 + .55 * Math.sqrt(u)), z = map.heightAt(coil.rx, coil.ry) + .6, n = 30;   // the spin cut's sweep: a ring that runs out over the ground to as far as it reaches
      r.queue(coil.rx, coil.ry, z, g => { for (let i = 0; i < n; i++) { if (u > .5 && i % 2) continue; const a = i / n * Math.PI * 2, q = r.w(coil.rx + Math.cos(a) * R, coil.ry + Math.sin(a) * R, z); E.px.dot(g, q[0], q[1], u < .6 ? '#ffffff' : '#fff3a8'); if (u < .5) E.px.dot(g, q[0] + 1, q[1], '#fff3a8'); } }, { bias: -.02 }); }
    for (const a of arrows) r.queue(a.x, a.y, a.z, g => { const p0 = r.w(a.x - a.d[0] * 11, a.y - a.d[1] * 11, a.z - a.d[2] * 11), p1 = r.w(a.x, a.y, a.z), p2 = r.w(a.x - a.d[0] * 9.6, a.y - a.d[1] * 9.6, a.z - a.d[2] * 9.6);   // arrows, in the air and stuck where they landed
      E.px.line(g, p0[0], p0[1], p1[0], p1[1], '#e6d6a8'); E.px.line(g, p0[0], p0[1], p2[0], p2[1], '#c8453a'); E.px.dot(g, p1[0], p1[1], '#ffffff'); });
    for (const s of slimes) if (s.dead <= 0) r.actor(s.x, s.y, s.z, (g, ox, oy) => s.blob.draw(g, ox, oy, r.view));
    r.actor(vill.x, vill.y, 0, (g, ox, oy) => vill.rig.draw(g, ox, oy, r.view));
    if (find && find.what === vill && find.t > .25 && find.t < 2.9) r.textAt(vill.x, vill.y, 44, VILL_LINES[vill.line], '#ffffff');   // (what he says, where his sign was)
    // the bench is long and sorts by its middle: beside it, he is put in front of it or behind it by which side he is on
    let benchBias = 0;
    if (Math.abs(mover.x - bench.x) < 20 && Math.abs(mover.y - bench.seatY) < 14 && mover.z < 8) {
      const own = r.view.order(mover.x + sitO[0], mover.y + sitO[1], mover.z), bo = r.view.order(bench.px, bench.py, bench.z);
      if (mover.y > bench.y) benchBias = Math.max(0, bo + .004 - own); else benchBias = Math.min(0, bo - .004 - own);
    }
    r.actor(mover.x + sitO[0], mover.y + sitO[1], mover.z, (g, ox, oy) => yrig.draw(g, ox, oy, r.view), { xray: { actors: true }, alpha: mover.invulnerable && !mover.downed && !(find && find.what === FALLEN) ? .6 : 1, bias: benchBias });
    if (mover.swinging) {                                               // the rope, from its top to the hand
      const S = mover.swinging, h = yrig.hand('R'), H = h ? (Array.isArray(h) ? h : [h.x, h.y, h.z]) : [mover.x, mover.y, mover.z + 33];
      r.overlay(g => { const a = r.w(S.x, S.y, S.z), b = r.w(H[0], H[1], H[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); });
    }
    const sprig = (g, x, y) => { E.px.rect(g, x, y - 4, 1, 4, '#2f7a3a'); E.px.rect(g, x - 2, y - 3, 2, 1, '#48a850'); E.px.rect(g, x + 1, y - 2, 2, 1, '#48a850'); E.px.rect(g, x - 1, y - 7, 3, 3, '#f0d048'); E.px.dot(g, x, y - 6, '#fff6c0'); };
    r.queue(lever.x, lever.y, 9, g => {                                   // the lever's handle, over to one side or the other, with a red knob
      const a = .5 * lever.k, p = r.w(lever.x, lever.y, 9), q = r.w(lever.x + 9 * Math.sin(a), lever.y, 9 + 9 * Math.cos(a));
      E.px.line(g, Math.round(p[0]), Math.round(p[1]), Math.round(q[0]), Math.round(q[1]), '#c8ccd8'); E.px.disc(g, Math.round(q[0]), Math.round(q[1]), 2, lever.on ? '#e04838' : '#8a3a34'); E.px.dot(g, Math.round(q[0]) - 1, Math.round(q[1]) - 1, '#ffb0a0');
    }, { bias: .03 });
    if (herb.gone <= 0) r.queue(herb.x, herb.y, 0, g => { const [sx, sy] = r.w(herb.x, herb.y, 0); sprig(g, Math.round(sx), Math.round(sy)); });   // the herb, growing
    if (find && find.what === herb && find.t >= .34) {                  // and picked, in his hand
      const h = yrig.hand('L'); r.queue(mover.x, mover.y, mover.z, g => { const [sx, sy] = r.w(h[0], h[1], h[2]); sprig(g, Math.round(sx), Math.round(sy) + 2); }, { bias: .02 });
    }
    if (find && find.what === chest && find.t > .5) {                   // what he found: a gem, out of the chest in his hand and then held up, with a glint
      const h = yrig.hand('L'), k = E.clamp((find.t - .5) / .12, 0, 1);
      r.queue(mover.x, mover.y, mover.z, g => {
        const [sx, sy] = r.w(h[0], h[1], h[2] + 2.5 * k), x = Math.round(sx), y = Math.round(sy) - 3;
        for (const [dy, hw, c] of [[0, 0, '#c8fff0'], [1, 1, '#8af0d8'], [2, 2, '#4ad0b8'], [3, 2, '#2aa894'], [4, 1, '#1c8474'], [5, 0, '#14605a']]) E.px.rect(g, x - hw, y + dy, hw * 2 + 1, 1, c);
        E.px.dot(g, x - 1, y + 1, '#ffffff');
        if (find.t > .62 && Math.sin(find.t * 16) > 0) { E.px.rect(g, x - 5, y - 2, 2, 1, '#fff6c0'); E.px.rect(g, x + 4, y - 2, 2, 1, '#fff6c0'); E.px.rect(g, x, y - 5, 1, 2, '#fff6c0'); }
      }, { bias: .02 });
    }
    if (mover.lock) r.marker(mover.lock.x, mover.lock.y, (mover.lock.z || 0) + 18);                 // what it is locked onto
    signs(r, find && find.what === vill && find.t > .25 && find.t < 2.9 ? YARD_SIGNS.filter(s => s[3] !== 'TALK') : YARD_SIGNS);   // (his line takes his sign's place while he says it)
    hud(r, 'TOP-DOWN YARD', ['stick: creep to run', label('walk') + ' hold: walk', label('sprint') + ' sprint (trigger: how hard)', label('jump') + ' jump', label('crouch') + ' crouch, crawl (air: pound)', label('attack') + ' grab/throw, use, or the sword (x3)', label('attack') + ' held on: wind up, let go: spin cut',
      label('dodge') + ' roll/dive', label('twirl') + ' twirl', label('pull') + ' hold: pull a crate, else block', label('lock') + ' hold: face a slime', label('lock') + ' + ' + label('sprint') + ': bow (squeeze: draw, let go: shoot)', label('view') + ' view', label('pause') + ' menu']);
    const cx = cornerX();
    r.overlay(g => { for (let i = 0; i < 3; i++) { const x = cx - 54 + i * 9, y = 13, c = i < hp.n ? (hp.t > 0 && Math.sin(hp.t * 40) > 0 ? '#ffffff' : '#e8485a') : '#4a3a48'; E.px.rect(g, x, y, 2, 2, c); E.px.rect(g, x + 3, y, 2, 2, c); E.px.rect(g, x, y + 1, 5, 2, c); E.px.rect(g, x + 1, y + 3, 3, 1, c); E.px.rect(g, x + 2, y + 4, 1, 1, c); } });   // his hearts
    if (mover.stamina < mover.staminaMax) r.overlay(g => E.ui.bar(g, cx - 54, 6, 48, 4, mover.stamina / mover.staminaMax, mover.panting ? '#e05a4a' : '#7ad870'));
  }
};
const post = (r, x, y, z0, z1) => r.queue(x, y, z0, g => r.box(g, x - 2, y - 2, z0, x + 2, y + 2, z1, '#8a7a68', '#5a4a3a'));
// a rail or a line: in short pieces, each sorted where it is; bars are two rails and their rungs, a zip line one cable
function drawRail(r, R) {
  const N = 12, P = t => [R.x + (R.x2 - R.x) * t, R.y + (R.y2 - R.y) * t, R.z + (R.z2 - R.z) * t];
  const len = Math.hypot(R.x2 - R.x, R.y2 - R.y) || 1, nx = -(R.y2 - R.y) / len * 3, ny = (R.x2 - R.x) / len * 3;
  for (let i = 0; i < N; i++) {
    const A = P(i / N), B = P((i + 1) / N), M = P((i + .5) / N);
    r.queue(M[0], M[1], M[2], g => {
      if (R.slide) { const a = r.w(...A), b = r.w(...B); E.px.line(g, a[0], a[1], b[0], b[1], '#dcdcec'); return; }
      for (const s of [-1, 1]) { const a = r.w(A[0] + nx * s, A[1] + ny * s, A[2]), b = r.w(B[0] + nx * s, B[1] + ny * s, B[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#b8a890'); }
      const a = r.w(A[0] - nx, A[1] - ny, A[2]), b = r.w(A[0] + nx, A[1] + ny, A[2]); E.px.line(g, a[0], a[1], b[0], b[1], '#8a7a68');
    });
  }
  post(r, R.x, R.y, map.heightAt(R.x, R.y), R.z + 4); post(r, R.x2, R.y2, map.heightAt(R.x2, R.y2), R.z2 + 4);
}
// the rope's frame over the channel: two posts, a crossbar, and the rope with its ring (to the hand while it swings)
function drawFrame(r) {
  const xa = C(4), xb = C(12), y = PIV.y, z = PIV.z;
  post(r, xa, y, 0, z + 4); post(r, xb, y, 0, z + 4);
  r.queue(PIV.x, y, z, g => { const a = r.w(xa, y, z + 2), b = r.w(xb, y, z + 2); E.px.line(g, a[0], a[1], b[0], b[1], '#8a7a68'); });
  if (!mover.swinging) r.queue(PIV.x, y, z - 60, g => { const a = r.w(PIV.x, y, z), b = r.w(PIV.x, y, z - 70); E.px.line(g, a[0], a[1], b[0], b[1], '#e8d8a0'); E.px.disc(g, b[0], b[1] + 2, 2, '#e8c860'); });
}

// the deep links: #side and #yard, at the start and when the address changes (there is no location in Node, headless)
const placeOf = hash => /^#yard/.test(hash) ? 'yard' : /^#side/.test(hash) ? 'side' : null;
game.start({ scene: (globalThis.location && placeOf(globalThis.location.hash)) || 'title', scenes: { title, side, yard } });
if (globalThis.addEventListener && globalThis.location) addEventListener('hashchange', () => { const p = placeOf(location.hash); if (p) game.go(p); });
// for a test or a console: the game and what each place holds (__moves.side.hero, __moves.yard.mover); a test steps it
// with game.advance(1 / 120) and drives it with game.input.hold and tap, as the browser check of this page did
globalThis.__moves = { game, get side() { return { hero, level, crates, goons, hook }; }, get yard() { return { mover, rig: yrig, map, raft, lift, pots, slimes, blade, guard, chest, herb, lever, vill, bench, tree, axe, CHOP, rod, FISH, ROD, find, bow, arrows, coil, hp, FALLEN }; } };
})();
