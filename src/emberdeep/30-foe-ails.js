/* =============================================================================
 * WHAT AILS A FOE, SEEN ON ITS BODY: a fight of twenty is read by who stands how: who is out of it, who is about to be free, who is as dangerous as ever. What a status does is told in
 * 05-elements.js and nothing of it is changed here; this is its picture, for every kind of body, on every copy of a shared world, and what is drawn beside it. The heroes' is 24e-hero-ails.js.
 *
 * 1. THE LANGUAGE
 *      out of it              stunned (or reeling from a crash, a wall, a broken guard): it reels with its arms hanging, stars about its head, three, two, one as it comes to: the last star, and it straightens up.
 *                             Frozen: a statue of ice as it was caught, in a slab of it; in the last of it cracks run up it and it trembles, then it bursts out. Afraid: it runs with its arms up, and where it can run
 *                             no further it cowers. Its guard thrown open (openK): arms wide, its chest bare.
 *      dangerous as ever      whatever eats at it is worn over its walk and steps back for its blow, so that a wind-up is seen as on any other: burning it beats at itself in a mantle of fire; the venom bends it double, the
 *                             more the more there is; bleeding it holds its side, limps and leaves a trail; the chill has it hug itself, and the ice stands as high up it as there are stacks: at the shoulders the next one
 *                             freezes it; the curse sits on its neck and bows it; lightning throws it into an X as it strikes, jerks it once a second and crawls over it.
 *      what the place does    wet, it holds its arms off and shakes itself dry; in silk it wades and pulls; in steam it coughs (the dead grope); in a lantern's light, in the dark, it holds an arm before its eyes; and in the
 *                             second before the ground shakes every one of them stands braced (AIL.quake).
 *    A beast shows the same as far as it is cheap: a slime lies flat, a spider on its back with its legs going, whatever flies comes down (ailFalls). A boss is never out of it: it shows what burns, bleeds and crawls on it
 *    and its stars, and keeps its own body.
 * 2. HOW IT IS MADE
 *      the row 'ails' of foeWears (rank 50, 30-foe-acts.js) says the words, by the kind of body: AIL_rig, AIL_blob, AIL_crawler, AIL_eye. The engine's own (its section 28) for most; two poses of ours for bleeding and the
 *      curse, two for the quake and the silk (E.Humanoid.pose: a sixth of the price). A new picture for a beast is its line there, or a row over this one.
 *      It says nothing while an act has the body (down, held, thrown, finished: AIL_may), and what a foe's mind says of it is not heard while it is stunned or frozen (ailsOut).
 *      In the ice (animFoe) a body costs next to nothing and is drawn from one kept picture (ailKept) until it trembles; ailThrough(m, fn) draws anything of it through the ice.
 *      A crowd: AIL_thins has them posed every second step, over twenty at once every fourth, over forty every sixth, but for the dozen nearest a hero. So a hundred and fifty of them cost no more than as many who are well.
 *      ailLeft(u, id)  how much is left of a status, 1 to 0: the pictures go by that and not by seconds. ailDazed(m) the same of whatever has it reel.
 *      u.AIL           what a copy remembers of a body for its picture alone (AIL_bag). Nothing in play reads it but wet (3).
 *      What drifts off them (AIL_PUFF: embers, bubbles, sparks) has dice of its own, and takes the place of the statuses' own puffs.
 *      Less motion (game.reduceMotion): no jerks and no crawling lightning, one still thread of it; the flames and the stars go slowly.
 * 3. WET  whoever comes out of deep water is wet for AIL.wet seconds, out of the shallows for less, until it has shaken itself dry (ailWet(u): seconds left, of a foe or a hero). Lightning that strikes one that is wet always
 *    shocks it, and leaps from it to the next that is wet within AIL.reach, for TUNE.wetLeap of the blow, up to AIL.leaps of them (AIL_leap; in floodwater the water itself carries it: 47-mechanics-b.js). TUNE.wetLeap 0: neither.
 * On the wire (98-net.js) a status goes with how much is left of a stun, a freeze and a fear; openK and dazeK with the kinds that have them; the rest every copy sees for itself.
 * Not with the moves off (?moves=off). Private names start with AIL_. No words.
 * ============================================================================= */
const AIL = {
  crowd: 20, many: 0, now: 0,   // so many ailing at once are posed less often (AIL_thins); how many ailed a step ago; counted this step
  jerk: .2, again: 1.3, twitch: 1.15,   // lightning: how long it has a body as it strikes, how soon it may again, and how often the body jerks after
  wet: 6, damp: 2.5,   // seconds: out of deep water, out of the shallows
  reach: 56, leaps: 5,   // storm between the wet: how far it leaps, and to how many
  quake: 0,       // the second before the ground shakes: 0 to 1 through it
  water: false, web: false, scan: 0,   // is there any in this place (looked for every second)
  drops: [], arcs: []   // on the floor where one bled or dripped: { x, y, t, r, c, s }; lightning on its way to the next that is wet
};
/** what this copy remembers of unit u for its picture: r, q its stagger (AIL_reels); t, x, y, v how it gets on (AIL_goes); s, z lightning (AIL_struck); h, f the last blow, when and from where; i in the ice; fell off
 *  its wings; d where it last bled; wet; silk, cough: when it was last in them */
const AIL_bag = u => u.AIL || (u.AIL = { r: 0, q: 0, t: -9, x: 0, y: 0, v: 40, s: null, z: -9, h: -9, f: 0, i: false, fell: false, d: null, wet: 0, silk: -9, cough: -9 });
/** how much is left of status id on unit u: 1 as it comes to 0 as it goes, 0 where it has none (k: the host's word for it on another copy) */
function ailLeft(u, id) { const s = u.st[id]; if (!s) return 0; if (s.k !== undefined) return s.k; if (!(s.T >= s.t)) s.T = s.t; return s.T > 0 ? clamp(s.t / s.T, 0, 1) : 1; }
/** is foe m out of the fight by what ails it, stunned or in the ice: nothing its mind had it do (a wind-up, a cast) is seen meanwhile */
const ailsOut = m => !MOV.off && !m.boss && !!(m.st.stun || m.st.freeze);
/** how wet unit u is, in seconds until it is dry */
const ailWet = u => (u.AIL ? u.AIL.wet : 0);
/** may foe m's body say what ails it: nothing has hold of it (its act poses it), and it is no boss, whose own body is the show */
const AIL_may = m => !MOV.off && m.alive && !m.act && !m.boss && !m.arch.bossBody;
/** is there anything to be seen on foe m */
function AIL_any(m) { for (const k in m.st) return true; if (m.stunT > .02 || m.openK > 0 || m.dazeK > 0 || AIL.quake > 0) return true; const B = m.AIL; return !!B && (B.wet > 0 || ED.t - B.silk < .1 || ED.t - B.cough < .3); }
/** how much is left of a stagger that is longer than a flinch (a guard broken, a crash), 1 to 0, once its blow is over; else 0 */
function AIL_reels(m) { const B = AIL_bag(m), t = m.stunT; if (!(t > 0)) { B.r = 0; return 0; } if (!(B.r > 0) || t > B.q + 1e-3) B.r = t; B.q = t; return B.r > .42 && B.r - t > .2 ? t / B.r : 0; }
/** how much is left of what has foe m reel with its hands down: a stun, a long stagger, a wall it ran into (dazeK) */
const ailDazed = m => Math.max(ailLeft(m, 'stun'), AIL_reels(m), m.dazeK || 0);
/** how fast foe m gets anywhere, by the places it was in: one that runs into a corner does not */
function AIL_goes(m) { const B = AIL_bag(m), d = ED.t - B.t; if (d > .4 || d < 0) B.v = 40; else if (d > 0) B.v = lerp(B.v, Math.hypot(m.x - B.x, m.y - B.y) / d, Math.min(1, d * 7)); if (d) { B.t = ED.t; B.x = m.x; B.y = m.y; } return B.v; }
/** has lightning foe m's whole body this moment: as it strikes, and a jerk about once a second after (none for whoever asked for less motion) */
function AIL_struck(m) {
  const s = m.st.shock; if (!s) return false; const B = AIL_bag(m); if (s !== B.s) { B.s = s; if (!(ED.t - B.z < AIL.again)) B.z = ED.t; }
  const t = ED.t - B.z; return t < AIL.jerk || (!game.reduceMotion && t > .6 && (t + (m.ph || 0) * .1) % AIL.twitch < .09);
}
/** the ice on foe m: 1 all of it (it comes up it in a sixth of a second), less as far as a chill's stacks have it up its legs */
function ailIce(m) { if (MOV.off || !m.alive || m.boss) return 0; const f = m.st.freeze; if (f) { ailLeft(m, 'freeze'); return f.k !== undefined ? 1 : clamp(.2 + (f.T - f.t) / .16, 0, 1); } return m.st.chill ? clamp(.08 + .17 * (m.st.chill.n || 1), 0, .94) : 0; }
/** fn(), drawn through the ice foe m is in (a person's body in ice to the knee draws itself so: the rig's skin) */
const ailThrough = (m, fn) => { const k = ailIce(m); return k > 0 && (k === 1 || !(m.rig instanceof E.Humanoid)) ? E.skinned('ice', k === 1 ? 1 : k * .7, fn) : fn(); };
/** of how many frames foe m's picture is drawn anew in one: a statue's not until it trembles or is struck */
const ailKept = m => (ailsOut(m) && m.st.freeze && m.rig && !m.act && ailIce(m) === 1 && ailLeft(m, 'freeze') > .32 && ED.t - AIL_bag(m).h > .3 ? 20 : 1);

/* ---------- a person's body ---------- */
function AIL_rig(m, s) {
  const st = m.st, w = {}, B = AIL_bag(m), busy = !!(s.attack || s.point || s.pose);
  if (st.freeze) { w.frozen = Math.max(.01, ailLeft(m, 'freeze')); w.skin = 'ice'; w.skinK = ailIce(m); w.hurt = ED.t - B.h < .14; if (w.hurt) { w.hitFrom = B.f; w.hitK = .8; } return w; }
  const d = ailDazed(m), out = d > 0 || !!st.fear || m.openK > 0; if (m.openK > 0) { w.thrownOpen = m.openK; w.hurt = false; } else if (d > 0) { w.dizzy = d; if (!(st.stun && m.stunT > 0)) w.hurt = false; }
  if (st.fear) { w.afraid = Math.max(.01, ailLeft(m, 'fear')); if (AIL_goes(m) < 9) w.vx = w.vy = 0; }
  if (!busy && AIL_struck(m)) w.shocked = 1;
  if (st.chill) { w.cold = clamp((st.chill.n || 1) / 5, 0, 1); w.skin = 'ice'; w.skinK = ailIce(m); }
  if (!busy && !out) {   // (one pose of our own at most, and it goes before what the engine lays over a walk)
    const p = AIL.quake > 0 ? 'ailBrace' : ED.t - B.silk < .1 ? 'ailSilk' : st.poison || st.burn || st.chill ? null : st.curse ? 'ailBowed' : st.bleed ? 'ailSore' : null; if (p) { w.pose = p; if (p === 'ailBrace') w.expr = 'shout'; return w; }
  }
  if (st.poison) w.sick = clamp(.12 + .1 * (st.poison.n || 1), 0, 1);
  if (st.vuln && m.MKB_lx >= MKB_DK.lit) w.blinded = 1; if (ED.t - B.cough < .3) { if ((m.arch.tags || []).includes('undead')) w.blinded = 1; else w.coughing = 1; }
  if (B.wet > 0) w.wet = B.wet / AIL.wet; if (st.burn && !out) w.burning = true;
  return w;
}
/* ---------- the others ---------- */
function AIL_blob(m, s) {
  const st = m.st, d = ailDazed(m), t = ED.t, p = m.ph || 0, w = {}; let q = s.squash || 0;
  if (d > 0) return { squash: m.z > 1 ? .1 : -.36 + .05 * Math.sin(t * 5 + p), squint: true, flap: m.z > 1 ? .6 : 0, hang: false, walk: 0 };   // (flat; and one with wings flutters as it comes down)
  if (st.fear) { q += .16 + (game.reduceMotion ? 0 : .05 * Math.sin(t * 44)); w.squint = false; w.look = [Math.cos(m.facing), Math.sin(m.facing)]; }
  if (AIL_struck(m)) q += game.reduceMotion ? .2 : .3 * Math.sin(t * 60);
  if (st.burn) q += .1 * Math.sin(t * 17 + p); if (st.poison) { q -= .12 + .08 * Math.sin(t * 3 + p); w.squint = true; } if (st.curse) { q -= .16; w.squint = true; } if (st.chill) q += .03 * Math.sin(t * 40); if (AIL.quake > 0) q -= .2;
  w.squash = clamp(q, -.42, .4); return w;
}
function AIL_crawler(m) {
  const st = m.st, d = ailDazed(m), t = ED.t; if (d > 0) return { flip: d > .22 ? 1 : 0, curl: .5, crouch: 0, rear: 0, fang: .4, lunge: 0, hurt: 0, dash: 0 };   // (over it goes, and back as it comes to)
  const w = {}; if (st.fear) { w.crouch = .8; w.rear = w.fang = 0; } if (AIL_struck(m)) w.rear = w.hurt = 1; if (st.poison) w.crouch = .5 + .2 * Math.sin(t * 3 + m.ph); if (st.chill) w.crouch = .12 * (st.chill.n || 1); if (st.curse || AIL.quake > 0) w.crouch = .8; return w;
}
function AIL_eye(m) { const d = ailDazed(m), a = ED.t * 5; return d > 0 ? { look: [m.x + Math.cos(a) * 20, m.y + Math.sin(a) * 20, (m.z || 0) + 8 * Math.sin(a * .7)], charge: 0 } : null; }
def('foeWears', 'ails', { rank: 50, when: m => AIL_may(m) && AIL_any(m), rig: AIL_rig, blob: AIL_blob, crawler: AIL_crawler, eye: AIL_eye });

/* ---------- four poses of our own, laid over the walk ---------- */
/** the trunk of J bent ahead by a and to its right by s (radians and a slope), the head moved by d besides, the hips let down by dn; the legs reach their feet again */
function AIL_bend(J, o, a, s, d, dn) {
  const V = E.V3, H = J.hipC, c = Math.cos(a), n = Math.sin(a); for (const j of ['shC', 'shL', 'shR', 'head']) { const q = V.sub(J[j], H); J[j] = [H[0] + q[0] * c + q[2] * n, H[1] + q[1] + q[2] * s, H[2] + q[2] * c - q[0] * n]; }
  J.head = V.add(J.head, d); for (const j of ['hipC', 'hipL', 'hipR', 'shC', 'shL', 'shR', 'head']) J[j] = V.add(J[j], [0, 0, -dn]);
  for (const S of ['L', 'R']) [J['knee' + S], J['foot' + S]] = E.ik3(J['hip' + S], J['foot' + S], o.legUpper, o.legLower, [1, S === 'L' ? -.3 : .3, .35]);
}
/** its hands at L and R, by w of the way from where they were, the elbows bent that way */
function AIL_arms(J, o, w, L, R, el, er) { const V = E.V3; [J.elbowL, J.handL] = E.ik3(J.shL, V.lerp(J.handL, L, w), o.armUpper, o.armLower, el); [J.elbowR, J.handR] = E.ik3(J.shR, V.lerp(J.handR, R, w), o.armUpper, o.armLower, er); }
const AIL_POSE = {
/** bleeding: a hand pressed to its side, bent over it, a limp on that leg */
ailSore(J, w, rig) {
  const V = E.V3, o = rig.o; AIL_bend(J, o, .34 * w, -.3 * w, [1.4 * w, -.8 * w, -1.2 * w], 1.6 * Math.max(0, Math.sin(rig.phase || 0)) * w);
  AIL_arms(J, o, w, V.add(V.lerp(J.hipC, J.shC, .4), [1.9, -1.9, 0]), V.add(J.shR, [2, 2.6, -(o.armUpper + o.armLower) * .86]), [-.6, -1, -.2], [-.5, .6, -.4]); J.bladeDir = V.norm(V.lerp(J.bladeDir, [.5, .4, -.75], w)); rig.expr = rig.expr || 'wince';
},
/** cursed: bowed under what sits on its neck, its head down, its arms hanging with their own weight */
ailBowed(J, w, rig) {
  const V = E.V3, o = rig.o, t = rig.t, A = (o.armUpper + o.armLower) * .96, sw = Math.sin(rig.phase || 0) * .16, to = d => V.add(J[d < 0 ? 'shL' : 'shR'], V.mul(V.norm([.16 + sw * d, d * .12, -1]), A));
  AIL_bend(J, o, (.62 + .05 * Math.sin(t * 2.2)) * w, .06 * Math.sin(t * 1.3) * w, [1.6 * w, 0, -3 * w], o.hipZ * .1 * w); AIL_arms(J, o, w, to(-1), to(1), [-.5, -.7, 0], [-.5, .7, 0]); J.bladeDir = V.norm(V.lerp(J.bladeDir, [.35, .25, -.9], w)); rig.expr = rig.expr || 'wince';
},
/** braced for the ground to shake: low, its feet wide, its arms out to either side, its eyes on the floor */
ailBrace(J, w, rig) {
  const V = E.V3, o = rig.o, A = o.armUpper + o.armLower, q = game.reduceMotion ? 0 : Math.sin(rig.t * 47) * .25; for (const S of ['L', 'R']) J['foot' + S] = [J['foot' + S][0], J['foot' + S][1] + (S === 'L' ? -1 : 1) * 2.4 * w, J['foot' + S][2]];
  AIL_bend(J, o, .3 * w, 0, [1.2 * w, q * w, -1.4 * w], o.hipZ * .24 * w); AIL_arms(J, o, w, V.add(J.shL, [A * .22, -A * .84, -A * .2 + q]), V.add(J.shR, [A * .22, A * .84, -A * .2 - q]), [-.3, -.3, -1], [-.3, .3, -1]); J.bladeDir = V.norm(V.lerp(J.bladeDir, [.5, .8, .2], w));
},
/** in silk: thrown ahead against what holds its legs, one arm hauling and then the other */
ailSilk(J, w, rig) {
  const V = E.V3, o = rig.o, A = o.armUpper + o.armLower, a = rig.t * 4.4, c = Math.sin(a), pull = Math.max(0, Math.sin(a * 2)); AIL_bend(J, o, (.42 + .2 * pull) * w, .1 * c * w, [1.2 * w, 0, -.6 * w], o.hipZ * .1 * w);
  const at = d => V.add(J[d < 0 ? 'shL' : 'shR'], [A * (.42 + .42 * c * d), d * A * .3, A * (-.5 + .42 * c * d)]); AIL_arms(J, o, w, at(-1), at(1), [-.4, -1, -.4], [-.4, 1, -.4]); rig.expr = rig.expr || 'angry';
} };
for (const id in AIL_POSE) E.Humanoid.pose(id, AIL_POSE[id]);

/* ---------- how often they are posed; the ice; off its wings ---------- */
/** of how many steps an ailing foe's body is posed at one; 0: it does not ail, or is in something where every step counts */
function AIL_thins(m) {
  if (m.atk || m.sp || m.air || !AIL_may(m) || !AIL_any(m) || (m.stunT > 0 && !m.st.stun && !AIL_reels(m))) return 0; AIL.now++;
  return AIL.many <= AIL.crowd || foeNear(m) ? 2 : AIL.many > 2 * AIL.crowd ? 6 : 4;
}
/** a step of a foe in the ice with nobody's hands on it: held as it was caught; and the step it is out of it again (AIL_thaws) */
function AIL_statue(m, dt, vis) { AIL_bag(m).i = true; if (m.rig && vis) m.rig.update(Math.min(dt, .1), foeWears(m)); }
function AIL_thaws(m, vis) { m.AIL.i = false; if (m.rig && !vis) m.rig.update(.2, { x: m.x, y: m.y, z: m.z, facing: m.facing }); if (vis) AIL_splinters(m, .35); }   // (one that nobody sees is out of it at once: it does not burst out of it as he comes by later)
/** the ice flies off body u */
function AIL_splinters(u, vol = .5) {
  TRS_quiet(() => { const z = u.z || 0, h = (u.head || 24) * (u.scale || 1); for (let i = 0; i < 9; i++) { const a = i * 2.4 + Math.random(), v = 20 + Math.random() * 40; P.add({ kind: 'bit', x: u.x + Math.cos(a) * 3, y: u.y + Math.sin(a) * 3, z: z + Math.random() * h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 30 + Math.random() * 50, g: 380, max: .55, size: 1.3 + Math.random(), color: FAL_BLUE[1 + i % 3] }); } });
  sfxAt('hnd_ice_break', u, { vol, pitch: 1.2 });
}
/** foe m, stunned or in the ice, and off the floor: it comes down, whatever kept it up (its wings, a leap of its own), and is up again by itself after. Over the void it hangs low */
function ailFalls(m, dt) {
  if (MOV.off || m.boss || !(m.z > 0)) return; const B = AIL_bag(m), low = foeOverVoid(m) ? 8 : m.arch.body === 'wisp' ? 4 : 0; if (m.z <= low) return; MOV.applied = true;
  if (!B.fell) { B.fell = true; m.vz = Math.min(0, m.vz || 0); m.MON_roost = false; const A0 = m.arch.ai, mind = typeof A0 === 'function' ? A0 : REG.ai[A0 || 'melee']; if (mind && mind.stops) mind.stops(m, null); m.tok = false; }
  m.vz -= (m.arch.flies ? 260 : 480) * TUNE.gravity * dt; m.z = Math.max(low, m.z + m.vz * dt); if (m.z > low) return;
  m.vz = 0; m.canFly = !!m.arch.flies; B.fell = false; const b = m.blob || m.body; if (b && b.kick) b.kick(-5); if (!low) { TRS_quiet(() => P.dust(m.x, m.y, 0, 4)); sfxBody(m, { hard: .25 }); }
}

/** what drifts off a body that shows what ails it, in place of the statuses' own puffs (05-elements.js): embers off the fire, the venom's bubbles, a spark; none where the body says it all. True: it did */
const AIL_PUFF = {
  burn: (u, dt) => { if (Math.random() < dt * 5) P.add({ kind: 'ember', x: u.x + (Math.random() - .5) * 8, y: u.y + (Math.random() - .5) * 8, z: (u.z || 0) + 8 + Math.random() * (u.head || 20) * .7, vx: (Math.random() - .5) * 12, vy: (Math.random() - .5) * 12, vz: 26 + Math.random() * 22, drag: .8, max: .7, color: Math.random() < .5 ? '#ffb050' : '#ff7a2a' }); },
  poison: (u, dt) => { if (Math.random() < dt * 3) P.add({ kind: 'dust', x: u.x + (Math.random() - .5) * 7, y: u.y + (Math.random() - .5) * 7, z: (u.z || 0) + (u.head || 20) * (.3 + Math.random() * .5), vz: 12, g: -5, drag: 3, max: .55, size: .9 + Math.random() * .5, color: '#8ae04a' }); },
  shock: (u, dt) => { if (Math.random() < dt * 2.5) P.sparks(u.x, u.y, (u.z || 0) + (u.head || 20) * .6, 2, null, { color: '#ffe45a', hot: '#ffffff' }); },
  stun() {}, chill() {}
};
function ailPuffs(u, id, dt) { if (MOV.off || !AIL_PUFF[id]) return false; MOV.applied = true; TRS_quiet(() => AIL_PUFF[id](u, dt)); return true; }

/* ---------- what is drawn beside the body ----------
 * Points and sizes are the figure's own, as it is drawn (from straight above a person is drawn standing all the same): a frame of it, AIL_frame */
/** unit m on the screen: at(j, h, [ahead, right, up]) -> [x, y]: joint j of a person's body and so far off it in its own frame, or h (0 to 1) of the height of any other; u: a pixel's worth of its size */
function AIL_frame(m, r) {
  const [X, Y] = r.w(m.x, m.y, m.z || 0), s = m.scale || 1, rig = m.rig;
  if (rig) { const v = rig.lastView || E.charView(r.view), u = v.scale * (rig.o && rig.o.size || 1) / 1.41; return { v, u, at(j, h, d) { const q = rig.J[j] || rig.J.shC || rig.J.head, w = rig.worldOffset(d ? E.V3.add(q, d) : q), p = v.p(w[0], w[1], w[2]); return [X + p[0], Y + p[1]]; } }; }
  const v = E.charView(r.view), u = r.view.scale * s / 1.41; if (m.blob) { const f = MON_blobFrame(m.blob, X, Y, r.view); return { v, u, at: (j, h, d) => [f.cx, f.cy + f.ry * (1 - 2 * h) - (d ? d[2] * u * 1.2 : 0)] }; }
  const H = (m.head || 14) * s; return { v, u, at: (j, h, d) => r.w(m.x, m.y, (m.z || 0) + H * h + (d ? d[2] * s : 0)) };
}
/** a tongue of fire: deep, the great ones behind it */
function AIL_tongue(g, x, y, h, w, lean, deep) { px.poly(g, [[x - w, y], [x - w * .75, y - h * .4], [x + lean, y - h], [x + w * .6, y - h * .45], [x + w, y]], deep ? '#d8481c' : '#ff7a2a'); px.poly(g, [[x - w * .6, y], [x - w * .4, y - h * .32], [x + lean * .7, y - h * .68], [x + w * .45, y - h * .3], [x + w * .6, y]], deep ? '#ff8a2e' : '#ffd36a'); if (deep) px.poly(g, [[x - w * .3, y], [x + lean * .4, y - h * .4], [x + w * .3, y]], '#ffd86a'); }
/** all that is drawn about foe m for what ails it, in three lots: behind its body, before it, and what shines */
function AIL_seen(m, r) {
  const st = m.st, ice = !!st.freeze, d = ice ? 0 : ailDazed(m), z = m.z || 0, B = m.AIL, silk = (B && ED.t - B.silk < .1) || (st.slow && m.team === 'hero' && !PTY.vs); if (!(d > 0 || ice || st.burn || st.shock || st.bleed || st.curse || silk)) return;
  const hot = d > 0 || st.burn || st.shock, F = AIL_frame(m, r), lit = hot && foeGlowSeen(m.x, m.y, z + 16), back = [], fore = [], glow = [];
  if (ice && !m.boss) AIL_crust(m, r, F, back, fore); if (st.burn) AIL_fire(m, F, back, glow); if (st.shock && !ice) AIL_arcs(m, F, glow); if (st.bleed && !ice) AIL_wound(m, F, fore); if (st.curse && !m.boss) AIL_shade(m, F, back, fore); if (silk) AIL_strands(m, r, F, fore); if (d > 0) AIL_stars(m, F, d, glow);
  const all = (L0, o) => { if (L0.length) r.queue(m.x, m.y, z, g => { if (o.emissive) px.glow(g, 1); for (const f of L0) f(g); }, o); };
  all(back, { bias: -.03, emissive: st.burn ? lit : false }); all(fore, { bias: .03 }); all(glow, { bias: d > 0 ? .5 : .034, emissive: lit });
}
/** a mantle of fire behind its shoulders, so that the body stays to be read before it, and a small tongue on each of them */
function AIL_fire(m, F, back, glow) {
  const rig = !!m.rig, u = F.u, C = F.at('shC', .5), W = (rig ? 3.6 : (m.r || 5) * .75) * u, away = clamp(-F.v.p(m.vx || 0, m.vy || 0, 0)[0] * .07, -4, 4) * u, T = i => (game.reduceMotion ? 2.2 : 8.5) * ED.t + (m.ph || 0) + i * 1.9;
  if (!m.boss) back.push(g => { for (const [i, dx, k] of rig ? [[0, -1, 1], [1, 1, 1.1], [2, 0, 1.5]] : [[0, -1, .8], [1, 1, .86], [2, 0, 1.1]]) AIL_tongue(g, C[0] + dx * W, C[1] + 5 * u, (15 + 2.6 * Math.sin(T(i)) + 1.4 * Math.sin(T(i) * 2.3)) * k * u, 3.9 * u, away + Math.sin(T(i) * .7) * 2 * u, true); });
  glow.push(g => { for (const [i, q, h] of rig ? [[3, F.at('shL'), 6], [4, F.at('shR'), 5]] : [[3, C, 7]]) AIL_tongue(g, q[0], q[1] + 2 * u, (h + 1.4 * Math.sin(T(i))) * u, 1.9 * u, away * .5 + Math.sin(T(i) * .7) * u); });
}
/** lightning crawls over it, from one joint to another; it stays one still thread for whoever asked for less motion */
const AIL_WIRES = ['head', 'handL', 'handR', 'kneeL', 'kneeR', 'shC', 'hipC'];
function AIL_arcs(m, F, glow) {
  const calm = game.reduceMotion, k = calm ? 0 : Math.floor(ED.t * 11 + (m.ph || 0) * 3); if (!calm && k % 3 === 0) return; const n = calm ? Math.floor((m.ph || 0) * 9) : k, h = i => E.hash2(i, n), u = F.u, wd = m.rig ? 0 : (m.r || 5) * u;
  const a = m.rig ? F.at(AIL_WIRES[n * 5 % 7]) : F.at('', .2 + .6 * h(1)), b = m.rig ? F.at(AIL_WIRES[(n * 5 + 3) % 7]) : F.at('', .1 + .8 * h(2));
  glow.push(g => { let x = a[0] - wd, y = a[1]; for (let i = 1; i <= 4; i++) { const e = i === 4, X = lerp(a[0] - wd, b[0] + wd, i / 4) + (e ? 0 : (h(i * 13) - .5) * 6 * u), Y = lerp(a[1], b[1], i / 4) + (e ? 0 : (h(i * 7 + 1) - .5) * 6 * u); px.line(g, x, y, X, Y, '#ffe45a', Math.max(1, Math.round(1.4 * u))); px.line(g, x, y, X, Y, '#ffffff'); x = X; y = Y; } });
}
/** the wound under its hand, and what runs out of it */
function AIL_wound(m, F, fore) {
  if (m.rig && m.rig.o.skeleton) return; const [x, y] = m.rig ? F.at('handL') : F.at('', .45), c = m.blob || m.character ? AIL_blood(m) : '#a8182a', k = Math.max(1, Math.round(F.u)), f = (ED.t * 1.3 + (m.ph || 0)) % 1;
  fore.push(g => { px.rect(g, x - k, y - k, 3 * k, 2 * k, c); px.rect(g, x, y + k, k, 2 * k, c); px.rect(g, x - k, y - k, k, k, m.blob ? m.blob.C.lt : m.character ? E.shade(c, .35) : '#e84a50'); if (f < .7) px.rect(g, x, y + (3 + 9 * f * f) * k, k, k, c); });
}
/** the curse: a shade that sits on its neck, its claws over its shoulders, two pale eyes */
function AIL_shade(m, F, back, fore) {
  const f = m.facing || 0, t = ED.t, p = m.ph || 0, k = F.u, wv = Math.sin(t * 3 + p), up = .6 * Math.sin(t * 2.2 + p), [X, Y] = m.rig ? F.at('shC', 0, [-2.6, 0, (m.character === 'dan' ? 9 : 3.2) + up]) : F.at('', .95, [0, 0, 2 + up]);
  (Math.cos(f) * F.v.fx + Math.sin(f) * F.v.fy < .2 || !m.rig ? fore : back).push(g => {
    px.poly(g, [[X - 4 * k, Y + k], [X - 3 * k, Y - 4 * k], [X, Y - 6 * k], [X + 3 * k, Y - 4 * k], [X + 4 * k, Y + k], [X + 2.4 * k, Y + 5 * k + wv], [X, Y + 2.6 * k], [X - 2.4 * k, Y + 5 * k - wv]], '#1c0c30'); px.ell(g, X, Y - 1.6 * k, 3 * k, 3.4 * k, '#4a2a78');
    for (const d of [-1, 1]) { px.line(g, X + d * 2.6 * k, Y + k, X + d * 3.6 * k, Y + 5.4 * k, '#4a2a78', Math.max(1, Math.round(1.2 * k))); px.dot(g, X + d * 3.6 * k, Y + 6 * k, '#b48cf0'); }
    for (const d of [-1, 1]) px.rect(g, X + d * 1.5 * k - .5, Y - 2.4 * k, Math.max(1, Math.round(k)), Math.max(1, Math.round(1.4 * k)), '#ecd8ff');
  });
}
/** stars round the head of one that reels, three of them, and they go out one by one: so long yet until it has its senses */
function AIL_stars(m, F, d, glow) {
  const n = Math.ceil(d * 3), C = m.rig ? F.at('head', 0, [0, 0, 6]) : F.at('', 1, [0, 0, 2]), R = Math.max(5, (m.r || 5) * .95) * (m.rig ? 1 : m.scale || 1), q = Math.max(1, Math.round(F.u)), a0 = (game.reduceMotion ? 1.6 : 4) * ED.t + (m.ph || 0);
  glow.push(g => { for (let i = 0; i < n; i++) { const a = a0 + i * TAU / 3, p = F.v.p(Math.cos(a) * R, Math.sin(a) * R, 0), far = Math.cos(a) * F.v.fx + Math.sin(a) * F.v.fy < -.2, x = Math.round(C[0] + p[0]), y = Math.round(C[1] + p[1]), w = far ? 1 : 2, c = far ? '#c89a30' : '#ffe070'; px.rect(g, x - w * q, y, (2 * w + 1) * q, q, c); px.rect(g, x, y - w * q, q, (2 * w + 1) * q, c); if (!far) { px.rect(g, x - q, y - q, 3 * q, 3 * q, c); px.rect(g, x, y, q, q, '#ffffff'); } } });
}
/** the ice it stands in: a slab about its feet with shards of it, and the cracks that run up it as it is about to be free */
const AIL_CRACKS = [['hipC', 'shC'], ['shC', 'head'], ['hipR', 'kneeR'], ['shL', 'elbowL']];
function AIL_crust(m, r, F, back, fore) {
  const R = ((m.r || 5) + 2.2) * (m.scale || 1), sd = Math.floor((m.ph || 0) * 97), z = Math.max(0, m.z || 0), k = ailLeft(m, 'freeze'), u = F.u, h = i => E.hash2(i, sd), ring = (o, q0) => [0, 1, 2, 3, 4, 5, 6].map(i => { const a = i / 7 * TAU + sd, q = R * (.82 + .36 * h(i)) * q0, p = r.w(m.x + Math.cos(a) * q, m.y + Math.sin(a) * q, z); return [p[0], p[1] - o]; });
  back.push(g => { px.poly(g, ring(-1, 1.04), FAL.frost); px.poly(g, ring(0, 1), FAL_BLUE[0]); px.poly(g, ring(2.4 * u, 1), FAL_BLUE[1]); px.poly(g, ring(2.4 * u, .72), FAL_BLUE[2]); });
  fore.push(g => {
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + sd * .7; if (Math.cos(a) * F.v.fx + Math.sin(a) * F.v.fy < -.25) continue; const [x, y] = r.w(m.x + Math.cos(a) * R * .92, m.y + Math.sin(a) * R * .92, z), H = (6 + 7 * h(i + 20)) * u, w = 2 * u, ln = (h(i + 30) - .5) * 4 * u; px.poly(g, [[x - w - 1, y + 1], [x + ln, y - H - 1], [x + w + 1, y + 1]], FAL.frost); px.poly(g, [[x - w, y], [x + ln, y - H], [x + w, y]], FAL_BLUE[1]); px.poly(g, [[x - w, y], [x + ln, y - H], [x - w * .1, y]], FAL_BLUE[3]); }
    if (k < .45 && m.rig) for (let i = 0, n = 1 + Math.floor((.45 - k) / .15); i < Math.min(4, n); i++) { const a = F.at(AIL_CRACKS[i][0]), b = F.at(AIL_CRACKS[i][1]); let [x, y] = a; for (let j = 1; j <= 3; j++) { const X = lerp(a[0], b[0], j / 3) + (h(i * 5 + j + 40) - .5) * 4 * u, Y = lerp(a[1], b[1], j / 3); px.line(g, x, y, X, Y, FAL.frost); x = X; y = Y; } }
  });
}
/** threads of silk from its shins and a hand to the floor about it: they stay where they are stuck until it is past them */
function AIL_strands(m, r, F, fore) {
  const G = 9, cx = Math.floor(m.x / G), cy = Math.floor(m.y / G), J = m.rig ? ['kneeL', 'kneeR', 'footL', 'footR', 'handL'] : null; fore.push(g => { for (let i = 0; i < 5; i++) { const a = J ? F.at(J[i]) : F.at('', .3), q = r.w((cx + E.hash2(cx + i, cy) * 2.6 - .8) * G, (cy + E.hash2(cx, cy + i * 3) * 2.6 - .8) * G, 0), mx = (a[0] + q[0]) / 2, my = (a[1] + q[1]) / 2 + 2 * F.u; px.line(g, a[0], a[1], mx, my, '#cfcbe0'); px.line(g, mx, my, q[0], q[1], '#f4f2fc'); } });
}
/** a mark on the floor where one that bleeds or drips went by: how long it lasts (s), its colour */
function AIL_trail(m, s, c, step) {
  const B = AIL_bag(m), q = B.d; if (q && Math.hypot(m.x - q[0], m.y - q[1]) < step) return; B.d = [m.x, m.y]; const h = i => E.hash2(Math.round(m.x * 7) + i, Math.round(m.y * 5)); AIL.drops.push({ x: m.x + (h(1) - .5) * 5, y: m.y + (h(2) - .5) * 5, t: ED.t, r: h(3) > .6 ? 2 : 1, c, s }); if (AIL.drops.length > 220) AIL.drops.shift();
}
const AIL_blood = m => (m.team === 'hero' ? { codex: '#1a2038', dan: '#7a2a8a' }[m.character] || '#a8182a' : m.rig && m.rig.o.skeleton ? '#b8ac90' : m.blob ? m.blob.C.dk : '#8a1420');   // (Codex bleeds ink)
BUS.on('draw', ({ r }) => {
  if (MOV.off) return; for (const h of viewHeroes(r)) if (h && h.alive && !h.dead && !(h.fade < .5) && h.rig && AIL_any(h)) AIL_seen(h, r);
  for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && !(m.fade < .5) && AIL_any(m) && r.visible(m.x, m.y, m.z || 0, 30, 30, 60)) AIL_seen(m, r);
  const D = AIL.drops; if (D.length) r.decal(() => { const g = r.tgt, zm = r.view.zoom || 1; for (const q of D) { const a = Math.min(1, (q.s - (ED.t - q.t)) / 2); if (a <= 0 || !r.visible(q.x, q.y, 0, 4, 4, 4)) continue; const [x, y] = r.w(q.x, q.y, 0), w = Math.max(1, Math.round(q.r * zm)); px.blend(g, .85 * a, 'normal', () => { px.rect(g, x - (w >> 1), y, w + 1, 1, q.c); if (w > 1) px.rect(g, x - (w >> 1), y - 1, w, 1, q.c); }); } });
}, 'global');

/* ---------- a step of all this ---------- */
BUS.on('step', ({ dt, L: L0 }) => {
  AIL.many = AIL.now; AIL.now = 0; AIL.quake = 0; if (MOV.off || !L0 || !L0.map) return; const Q = L0.bstQuake; if (Q && Q.t > 0 && Q.t < 1.1) AIL.quake = clamp(1 - Q.t / 1.1, .02, 1);
  if (!(ED.t < AIL.scan && AIL.scan - ED.t <= 1)) { AIL.scan = ED.t + 1; const T = L0.map.floorTags; AIL.water = !!T && (T.includes('water') || T.includes('deep')); AIL.web = !!T && T.includes('web'); }
  for (const m of ED.foes) {
    if (!m.alive) continue; if (m.openK > 0) m.openK = Math.max(0, m.openK - dt / AIL_OPEN); if (m.dazeK > 0 && !m.sp && !m.pat && ED.net !== 'client') m.dazeK = 0;
    if (m.st.bleed && !(m.z > 2)) AIL_trail(m, 6, AIL_blood(m), 5.5); if (AIL.water || AIL.web || (m.AIL && m.AIL.wet > 0)) AIL_soaks(m, L0, dt);
  }
  for (const h of PTY.all || ED.heroes) { if (h.st.bleed && !h.dead && !(h.z > 2)) AIL_trail(h, 6, AIL_blood(h), 7); if (AIL.water || AIL.web || (h.AIL && h.AIL.wet > 0)) AIL_soaks(h, L0, dt); }
  const D = AIL.drops; while (D.length && !(ED.t - D[0].t < D[0].s && ED.t >= D[0].t)) D.shift(); AIL_arcsStep();
}, 'global');
BUS.on('levelStart', () => { AIL.drops.length = AIL.arcs.length = 0; AIL.scan = 0; }, 'global');
BUS.on('hit', ({ tgt, hit }) => { if (MOV.off || tgt.team !== 'foe') return; const B = AIL_bag(tgt); B.h = ED.t; B.f = foeFrom(tgt, hit); }, 'global');
BUS.on('kill', e => { if (!MOV.off && e.tgt.team === 'foe' && e.st && e.st.freeze && !e.tgt.rig) AIL_splinters(e.tgt); }, 'global');   // (a beast breaks with its ice; a man lies in it: 30-foe-falls.js)
/** how long a guard broken open stays open (s): the stagger that goes with it (31-monsters.js). foeOpens(m): it is broken now */
const AIL_OPEN = .9, foeOpens = m => { m.openK = 1; };

/* ---------- wet ---------- */
/** unit u, by the floor it is on: wet out of the water, drier with every second (a beast that flies stays dry), and in silk or not */
function AIL_soaks(u, L0, dt) {
  const f = (u.z || 0) < 3 && !u.canFly ? L0.map.floorAt(u.x, u.y) : null, B = AIL_bag(u); if (f === 'web' && !(u.arch && (u.arch.tags || []).includes('spider'))) B.silk = ED.t;
  if (f === 'deep') { B.wet = AIL.wet; return; } if (f === 'water') { B.wet = Math.max(B.wet, AIL.damp); return; } if (!(B.wet > 0)) return; B.wet = Math.max(0, B.wet - dt); if (!(u.st.bleed)) AIL_trail(u, 2.4, '#2a3c58', 7);
  if (u.rig && u.rig.events && u.rig.events.some(e => e.type === 'beat' && e.name === 'wet' && e.beat === 'settle')) { B.wet = 0; TRS_quiet(() => { for (let i = 0; i < 9; i++) { const a = i * .7; P.add({ kind: 'bit', x: u.x, y: u.y, z: 14, vx: Math.cos(a) * 46, vy: Math.sin(a) * 46, vz: 30 + Math.random() * 30, g: 300, max: .5, size: 1, color: '#a8d8f8' }); } }); }   // (shaken off)
}
/** lightning in a unit that is wet: on to the next one that is (h: the hit). In floodwater the water does it by itself */
function AIL_leap(u, h, dmg) {
  const L0 = ED.L, f = L0 && L0.map ? L0.map.floorAt(u.x, u.y) : null; if (!(TUNE.wetLeap > 0) || !(ailWet(u) > 0) || ((f === 'water' || f === 'deep') && L0.MKB_fl)) return; const T = h.tags || [], n = h.AIL_n || 0; if (n >= AIL.leaps || T.includes('dot') || T.includes('floor') || T.includes('MKB_arc')) return;
  const been = h.AIL_been || new Set([u]); been.add(u); let to = null, bd = AIL.reach * AIL.reach; for (const q of u.team === 'foe' ? ED.foes : ED.heroes) { if (q === u || been.has(q) || !q.alive || q.spawnT > 0 || !(ailWet(q) > 0)) continue; const d = d2(u.x, u.y, q.x, q.y); if (d < bd) { bd = d; to = q; } }
  if (!to) return; MOV.applied = true; been.add(to); AIL.arcs.push({ at: ED.t + .06, u, to, src: h.src, amount: dmg * TUNE.wetLeap, n: n + 1, been });
}
BUS.on('hit', e => { if (!MOV.off && e.hit.el === 'storm' && ED.net !== 'client') AIL_leap(e.tgt, e.hit, e.dmg); }, 'global');
function AIL_arcsStep() {
  const A0 = AIL.arcs; for (let i = A0.length - 1; i >= 0; i--) { const a = A0[i]; if (ED.t < a.at) continue; A0.splice(i, 1); if (!a.to.alive) continue; AIL_arcFx(a.u.x, a.u.y, a.to.x, a.to.y); dealDamage(a.to, { src: a.src, amount: a.amount, el: 'storm', kb: 0, var: 0, crit: false, statusChance: 1, AIL_n: a.n, AIL_been: a.been, tags: ['AIL_wet' /* not words */, 'chain'] }); }
}
/** the picture of one leap, for every copy (NET_MAKERS) */
function AIL_arcFx(x0, y0, x1, y1) {
  sfxAt('zap', { x: x1, y: y1 }, { vol: .4 }); const sd = Math.round(x0 * 3 + y1); FX.visual(.22, (r, u) => { if (!r.visible(x1, y1, 0, 60, 60, 60) || u > .85) return; r.queue(x1, y1, 30, g => { const [a, b] = r.w(x0, y0, 14), [c, d] = r.w(x1, y1, 14); px.glow(g, 1); zig(g, a, b, c, d, '#ffe45a', 2, game.reduceMotion ? 0 : 5, sd); zig(g, a, b, c, d, '#ffffff', 1, game.reduceMotion ? 0 : 5, sd); }, { emissive: true, bias: 1 }); });
}
netFile({ makers: { AIL_arcFx: [() => AIL_arcFx, f => { AIL_arcFx = f; }] } });
window.__edAil = { AIL, ailLeft, ailDazed, ailIce, ailWet, ailFalls, foeOpens, bag: AIL_bag, fear: (m, t, h) => SKS_fear(m, t, h) };
