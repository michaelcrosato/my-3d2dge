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
 *                             freezes it; the curse sits on its neck and bows it; lightning throws it into an X as it strikes, jerks it once in every half second and crawls over it.
 *      what the place does    wet, it holds its arms off and shakes itself dry; in silk it wades and pulls; in steam it coughs (the dead grope); in a lantern's light, in the dark, it holds an arm before its eyes; and in the
 *                             second before the ground shakes every one of them stands braced (AIL.quake).
 *    A beast shows the same in its own way: a slime runs flat, stands in spikes under lightning, boils where it burns; a spider is on its back with its legs going, a bat with its wings spread; a worm hangs over the rim of its hole, or ducks into it from what it fears; an eye rolls round in its ball, a wisp burns low; whatever flies comes down (ailFalls). Burning, each has a crown of fire and its face clear. A boss is never out of it: it shows
 *    what burns, bleeds and crawls on it and its stars, and keeps its own body. Where on a body all that is, is AIL_frame's to say: by the joints of a person's, by what a beast's is drawn from (AIL_lump: a new kind of body has its line there).
 * 2. HOW IT IS MADE
 *      the row 'ails' of foeWears (rank 50, 30-foe-acts.js) says the words, by the kind of body: AIL_rig, and AIL_blob, AIL_crawler, AIL_eye, AIL_worm, AIL_wisp for the beasts, each in its own body's words. The engine's own (its section 28) for most; two poses of ours for bleeding and the
 *      curse, two for the quake and the silk (E.Humanoid.pose: a sixth of the price).
 *      It says nothing while an act has the body (down, held, thrown, finished: AIL_may), and what a foe's mind says of it is not heard while it is stunned or frozen (ailsOut).
 *      In the ice (animFoe) a body costs next to nothing and is drawn from one kept picture (ailKept) until it trembles; ailThrough(m, fn) draws anything of it through the ice.
 *      A crowd: AIL_thins has them posed every second step, over twenty at once every fourth, over forty every sixth, over eighty every tenth, but for the dozen nearest a hero; and what is painted beside them is a few
 *      dozen pictures, kept (AIL_print). So a hundred and fifty of them cost no more than as many did when a status was a tint (node tools/bench.mjs --only frames --at crowd).
 *      ailLeft(u, id)  how much is left of a status, 1 to 0: the pictures go by that and not by seconds. ailDazed(m) the same of whatever has it reel.
 *      u.AIL           what a copy remembers of a body (AIL_bag): the poses, wet (3) and a hero's struggles in the ice. AIL_newWorld keeps their ages when ED.t starts again.
 *      What drifts off them (AIL_PUFF: embers, bubbles, sparks) has dice of its own, and takes the place of the statuses' own puffs.
 *      Less motion (game.reduceMotion): no jerks and no crawling lightning, one still thread of it; the flames and the stars go slowly.
 * 3. WET  whoever comes out of deep water is wet for AIL.wet seconds, out of the shallows for less, until it has shaken itself dry (ailWet(u): seconds left, of a foe or a hero). It is seen on it from afar: dark with the water, the paler the
 *    drier it is (statusTint, 05-elements.js). For lightning that strikes one that is wet always shocks it, and leaps from it to the next that is wet within AIL.reach, for TUNE.wetLeap of the blow, up to AIL.leaps of them (AIL_leap; in
 *    floodwater the water itself carries it: 47-mechanics-b.js). TUNE.wetLeap 0: neither; nor in versus.
 * On the wire (98-net.js) a status goes with how much is left of a stun, a freeze and a fear; openK and dazeK with the kinds that have them; the rest every copy sees for itself.
 * Not with the moves off (?moves=off). Private names start with AIL_. No words.
 * ============================================================================= */
const AIL = {
  crowd: 20, many: 0, now: 0,   // so many ailing at once are posed less often (AIL_thins); how many ailed a step ago; counted this step
  jerk: .2, again: 1.3, twitch: .55,   // lightning: how long it has a body as it strikes, how soon it may again, and how often the body jerks after (s)
  wet: 6, damp: 2.5,   // seconds: out of deep water, out of the shallows
  reach: 56, leaps: 5,   // storm between the wet: how far it leaps, and to how many
  quake: 0,       // the second before the ground shakes: 0 to 1 through it
  water: false, web: false, scan: 0,   // is there any in this place (looked for every second)
  drops: [], arcs: []   // on the floor where one bled or dripped: { x, y, t, r, c, s }; lightning on its way to the next that is wet
};
/** what this copy remembers of unit u for its picture: r, q, rt its stagger (AIL_reels); t, x, y, v how it gets on (AIL_goes); s, z lightning (AIL_struck); h, f the last blow, when and from where; i in the ice; fell off
 *  its wings; d where it last bled; wet; pool, silk, cough: when it was last in water, silk, steam; n: how seldom it is posed (AIL_thins) */
const AIL_bag = u => u.AIL || (u.AIL = { r: 0, q: 0, rt: -9, t: -9, x: 0, y: 0, v: 40, s: null, z: -9, h: -9, f: 0, i: false, fell: false, d: null, wet: 0, pool: -9, silk: -9, cough: -9 });
/** how much is left of status id on unit u: 1 as it comes to 0 as it goes, 0 where it has none (k: the host's word for it on another copy) */
function ailLeft(u, id) { const s = u.st[id]; if (!s) return 0; if (s.k !== undefined) return s.k; if (!(s.T >= s.t)) s.T = s.t; return s.T > 0 ? clamp(s.t / s.T, 0, 1) : 1; }
/** is foe m out of the fight by what ails it, stunned or in the ice: nothing its mind had it do (a wind-up, a cast) is seen meanwhile */
const ailsOut = m => !MOV.off && !m.boss && !!(m.st.stun || m.st.freeze);
/** how wet unit u is, in seconds until it is dry; ailDrips(u) the same once it is out of the water again: what is seen of it */
const ailWet = u => (u.AIL ? u.AIL.wet : 0), ailDrips = u => (u.AIL && ED.t - u.AIL.pool > .12 ? u.AIL.wet : 0);
/** may foe m's body say what ails it: nothing has hold of it (its act poses it), and it is no boss, whose own body is the show */
const AIL_may = m => !MOV.off && m.alive && !m.act && !m.boss && !m.arch.bossBody;
/** is foe m one of the many in a great crowd that ails, far off (over eighty at once, all of them): plainer, and posed more seldom */
const AIL_far = m => AIL.many > 2 * AIL.crowd && m.team === 'foe' && (AIL.many > 4 * AIL.crowd || !foeNear(m));
/** is there anything to be seen on foe m */
function AIL_any(m) { for (const k in m.st) return true; if (m.stunT > .02 || m.openK > 0 || m.dazeK > 0 || AIL.quake > 0) return true; const B = m.AIL; return !!B && (ailDrips(m) > 0 || ED.t - B.silk < .1 || ED.t - B.cough < .3); }
/** how much is left of a stagger that is longer than a flinch (a guard broken, a crash), 1 to 0, once its blow is over; else 0 */
function AIL_reels(m) { const B = AIL_bag(m), t = m.stunT, gap = !(ED.t - B.rt < .15); B.rt = ED.t; if (!(t > 0)) { B.r = 0; return 0; } if (!(B.r > 0) || gap || t > B.q + 1e-3) B.r = t; B.q = t; return B.r > .42 && B.r - t > .2 ? t / B.r : 0; }
/** how much is left of what has foe m reel with its hands down: a stun, a long stagger, a wall it ran into (dazeK) */
const ailDazed = m => Math.max(ailLeft(m, 'stun'), AIL_reels(m), m.dazeK || 0);
/** how fast foe m gets anywhere, by the places it was in: one that runs into a corner does not */
function AIL_goes(m) { const B = AIL_bag(m), d = ED.t - B.t; if (d > .4 || d < 0) B.v = 40; else if (d > 0) B.v = lerp(B.v, Math.hypot(m.x - B.x, m.y - B.y) / d, Math.min(1, d * 7)); if (d) { B.t = ED.t; B.x = m.x; B.y = m.y; } return B.v; }
/** has lightning foe m's whole body this moment: as it strikes, and a jerk once in every half second after, each foe at a pace of its own (none for whoever asked for less motion) */
function AIL_struck(m) {
  const s = m.st.shock; if (!s) return false; const B = AIL_bag(m); if (s !== B.s) { B.s = s; if (!(ED.t - B.z < AIL.again)) B.z = ED.t; }
  const t = ED.t - B.z, q = (m.ph || 0) * 1.7 % 1, on = t - AIL.jerk - .2 - .1 * q; return t < AIL.jerk || (!game.reduceMotion && on > 0 && on % (AIL.twitch - .06 * q) < .09);
}
/** the ice on foe m: 1 all of it (it comes up it in a sixth of a second), less as far as a chill's stacks have it up its legs */
function ailIce(m) { if (MOV.off || m.boss) return 0; if (!m.alive) return m.lies && m.lies.ice && !m.rig ? 1 : 0; const f = m.st.freeze; if (f) { ailLeft(m, 'freeze'); return f.k !== undefined ? 1 : clamp(.2 + (f.T - f.t) / .16, 0, 1); } return m.st.chill ? clamp(.08 + .17 * (m.st.chill.n || 1), 0, .94) * (1 - (m.act && m.act.thaws || 0)) : 0; }   // (thaws, 0 to 1: how far a fire has had it off him: 54c-braziers.js)
/** fn(), drawn through the ice foe m is in (a person's body in ice to the knee draws itself so: the rig's skin) */
const ailThrough = (m, fn) => { const k = ailIce(m); return k > 0 && (k === 1 || !(m.rig instanceof E.Humanoid)) ? E.skinned('ice', k === 1 ? 1 : k * .7, fn) : fn(); };
/** of how many frames foe m's picture is drawn anew in one: a statue's not until it trembles or is struck */
const ailKept = m => (ailsOut(m) && m.st.freeze && !m.act && ailIce(m) === 1 && (!m.rig || ailLeft(m, 'freeze') > .32) && ED.t - AIL_bag(m).h > .3 && !(m.z > 0) ? 20 : 1);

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
  if (AIL_far(m)) { const p = w.shocked || w.thrownOpen ? null : w.dizzy ? 'ailReels' : w.afraid ? (w.vx === 0 ? 'ailCowers' : 'ailFlees') : busy ? null : st.poison ? 'ailSick' : st.burn ? 'ailBurns' : st.chill ? 'ailCold' : null; if (p) { w.pose = p; w.dizzy = w.afraid = w.cold = 0; } if (p || !w.shocked) return w; }   // (one of the many who are far off: the same, plainer)
  if (st.poison) w.sick = clamp(.12 + .1 * (st.poison.n || 1), 0, 1);
  if (st.vuln && m.MKB_lx >= MKB_DK.lit) w.blinded = 1; if (ED.t - B.cough < .3) { if ((m.arch.tags || []).includes('undead')) w.blinded = 1; else w.coughing = 1; }
  if (ailDrips(m) > 0) w.wet = B.wet / AIL.wet; if (st.burn && !out) w.burning = true;
  return w;
}
/* ---------- the others: each in its own way (the words are its body's own: 33a-beasts-by-hand.js, 33-beasts.js) ---------- */
/** round and round, k wide, v how fast; and is it at that moment of a shake that dries it (a third of each second and a half, each at a time of its own) */
const AIL_loll = (m, k, v = 2.6) => [Math.cos(ED.t * v + (m.ph || 0)) * k, Math.sin(ED.t * v + (m.ph || 0)) * k], AIL_shakes = m => ailDrips(m) > 0 && !game.reduceMotion && (ED.t + (m.ph || 0)) % 1.5 < .5, AIL_away = (m, k) => [Math.cos(m.facing) * k, Math.sin(m.facing) * k];
/** jelly runs flat where a person would reel, stands up in spikes as lightning has it, boils where it burns, sags with the venom; what has wings lies on its back, what has feet rolls its head and runs from what it fears */
function AIL_blob(m, s) {
  const st = m.st, d = ailDazed(m), t = ED.t, p = m.ph || 0, w = {}, calm = game.reduceMotion, k = m.kind; let q = s.squash || 0;
  if (d > 0) {
    const e = clamp(d * 6, 0, 1), v = { eyes: 'dizzy', squint: false, flap: 0, hang: false, walk: 0, squash: -.1 + .05 * Math.sin(t * 5 + p) }; if (m.z > 1) return Object.assign(v, { squash: .1, flap: .6, limp: .5 });   // (one with wings flutters as it comes down)
    if (k === 'bat') return Object.assign(v, { roll: Math.PI * e, out: .75 * e, run: .25 }); return Object.assign(v, k === 'imp' || k === 'bloater' ? { lean: AIL_loll(m, .44 * e), mouth: 'o' } : { flat: d > .2 ? .5 : 0, sag: .5 * e, lean: AIL_loll(m, .3 * e) });
  }
  if (st.fear) { q += .12 + (calm ? 0 : .05 * Math.sin(t * 44)); w.squint = false; w.look = [Math.cos(m.facing), Math.sin(m.facing)]; w.eyes = 'wide'; w.mouth = 'o'; w.run = 1; w.lean = AIL_away(m, .45); }
  if (st.burn) { q += .1 * Math.sin(t * 17 + p); w.boil = calm ? .3 : .75; w.eyes = 'wince'; } if (st.poison) { q -= .06 + .05 * Math.sin(t * 3 + p); w.sag = clamp(.3 + .12 * (st.poison.n || 1), 0, .8); w.eyes = 'sunk'; } if (st.curse) { q -= .12; w.sag = Math.max(w.sag || 0, .35); w.squint = !w.eyes; }
  if (st.bleed && !w.lean) { w.lean = [.3 * Math.sin(m.facing), -.3 * Math.cos(m.facing)]; w.eyes = w.eyes || 'wince'; } if (st.chill && !calm) { q += .03 * Math.sin(t * 40); if (!w.lean) w.lean = [.1 * Math.sin(t * 46), 0]; } if (AIL.quake > 0) { q -= .2; w.eyes = 'wide'; }
  if (AIL_shakes(m)) { q += .2 * Math.sin(t * 55); w.lean = [.35 * Math.sin(t * 41), .2 * Math.cos(t * 37)]; w.eyes = 'shut'; } if (AIL_struck(m)) { q += calm ? .1 : .25 * Math.sin(t * 60); w.spiky = 1; w.eyes = 'wide'; w.mouth = 'o'; }
  w.squash = clamp(q, -.42, .4); return w;
}
/** a spider goes over, its legs going; stands stiff on all eight as it is struck; dances where it burns */
function AIL_crawler(m) {
  const st = m.st, d = ailDazed(m), t = ED.t, p = m.ph || 0; if (d > 0) return { over: d > .22 ? 1 : 0, kick: .75, curl: 0, crouch: 0, rear: 0, fang: .4, lunge: 0, hurt: 0, dash: 0 };   // (and back as it comes to)
  const w = {}; if (st.fear) { w.crouch = .9; w.rear = w.fang = 0; w.hurt = 1; } if (st.poison) { w.crouch = .5 + .2 * Math.sin(t * 3 + p); w.splay = .3 + .12 * Math.sin(t * 2 + p); } if (st.chill) w.crouch = .12 * (st.chill.n || 1); if (st.curse || AIL.quake > 0) w.crouch = .8; if (st.burn && !game.reduceMotion) { w.crouch = .35 + .35 * Math.sin(t * 21 + p); w.fang = 1; }
  if (st.bleed) w.hurt = 1; if (AIL_shakes(m)) w.crouch = .4 + .4 * Math.sin(t * 34); if (AIL_struck(m)) { w.stiff = w.fang = 1; w.crouch = 0; } return w;
}
/** an eye rolls round in its ball, screws its lid down, is all white with fear; while it gathers its light it keeps that open */
function AIL_eye(m, s) {
  const st = m.st, d = ailDazed(m), t = ED.t, a = t * 2.4 + (m.ph || 0); if (d > 0) return { limp: 1, dizzy: 1, shut: .25 * clamp(d * 5, 0, 1), charge: 0, look: [m.x + Math.cos(a) * 22, m.y + Math.sin(a) * 22, (m.z || 0) + 14] };
  const w = {}, open = !(s.charge > .1); if (st.fear) { w.wide = 1; w.shakes = .7; w.look = [m.x + Math.cos(m.facing) * 40, m.y + Math.sin(m.facing) * 40, m.z]; } if (st.poison) { w.limp = .8; w.shut = .38; } if (st.curse) w.shut = .45; if (st.chill) { w.shut = .3; w.shakes = .4; } if (st.burn) { w.shut = .45 + .2 * Math.sin(t * 9); w.shakes = .5; }
  if (AIL_shakes(m)) w.shut = .5 + .5 * Math.sin(t * 24); if (AIL_struck(m)) { w.shakes = w.wide = 1; w.shut = 0; } if (!open) w.shut = 0; if (game.reduceMotion) w.shakes = 0; return w;
}
/** a worm hangs over the rim of its hole; ducks into it, its eyes over the edge, from what it fears; writhes where it burns; stands up like a pole as it is struck */
function AIL_worm(m, s) {
  const st = m.st, d = ailDazed(m), t = ED.t, R = m.body.rig.o.headR * m.body.rig.o.size, p = m.ph || 0; if (!(m.hz > 0)) return null; if (d > 0) return { lay: BHD_topple(m.facing, 1.15 * clamp(d * 5, 0, 1), false), jaw: .6, sway: null, writhe: 0 };
  if (AIL_struck(m)) return { writhe: game.reduceMotion ? 0 : .9, jaw: 1, sway: null, lay: BHD_column(m, m.hz) }; const w = {}; if (st.fear) { w.hz = Math.min(m.hz, R * .8); w.jaw = 0; w.sway = game.reduceMotion ? null : [.5 * Math.sin(t * 40), .5 * Math.cos(t * 37), 0]; return w; }
  if (st.burn && !game.reduceMotion) { w.writhe = .8; w.jaw = .8; } if (st.poison || st.curse) w.sway = [Math.cos(m.facing) * R * 2.4 + Math.cos(t * 1.8 + p) * R * .6, Math.sin(m.facing) * R * 2.4 + Math.sin(t * 1.8 + p) * R * .6, -R * 1.9]; if ((st.chill || AIL_shakes(m)) && !w.sway && !game.reduceMotion) { const q = s.sway || [0, 0, 0]; w.sway = [q[0] + .7 * Math.sin(t * 45), q[1] + .7 * Math.cos(t * 41), q[2]]; } return w;
}
/** a wisp burns low, or small and pale, or like a star */
function AIL_wisp(m) {
  const st = m.st, d = ailDazed(m); if (d > 0) return { dim: .5 * clamp(d * 4, 0, 1), gut: clamp(d * 4, 0, 1) }; const w = {}; if (st.fear) { w.wane = .45; w.pale = .6; w.gut = .3; w.tear = AIL_away(m, -5); } if (st.poison || st.curse) { w.dim = .35; w.gut = .6; } if (st.chill) w.wane = Math.max(w.wane || 0, .06 * (st.chill.n || 1));
  if (st.burn && m.el !== 'fire') { w.pale = .4; w.gut = .5; } if (ailDrips(m) > 0) { w.dim = .4; w.gut = 1; } if (AIL_struck(m)) w.star = 1; return w;
}
def('foeWears', 'ails', { rank: 50, when: m => AIL_may(m) && AIL_any(m), rig: AIL_rig, blob: AIL_blob, crawler: AIL_crawler, eye: AIL_eye, worm: AIL_worm, wisp: AIL_wisp });

/* ---------- four poses of our own, laid over the walk ---------- */
/** the trunk of J bent ahead by a and to its right by s (radians and a slope), the head moved by d besides, the hips let down by dn; the legs reach their feet again */
function AIL_bend(J, o, a, s, d, dn) {
  const V = E.V3, H = J.hipC, c = Math.cos(a), n = Math.sin(a); for (const j of ['shC', 'shL', 'shR', 'head']) { const q = V.sub(J[j], H); J[j] = [H[0] + q[0] * c + q[2] * n, H[1] + q[1] + q[2] * s, H[2] + q[2] * c - q[0] * n]; }
  J.head = V.add(J.head, d); for (const j of ['hipC', 'hipL', 'hipR', 'shC', 'shL', 'shR', 'head']) J[j] = V.add(J[j], [0, 0, -dn]);
  for (const S of ['L', 'R']) [J['knee' + S], J['foot' + S]] = E.ik3(J['hip' + S], J['foot' + S], o.legUpper, o.legLower, [1, S === 'L' ? -.3 : .3, .35]);
}
/** a point off its shoulder (d: -1 the left, 1 the right): ahead, out and up by the arm's length, k of it turned with the trunk */
function AIL_off(J, o, d, f, out, up, k) { const A = o.armUpper + o.armLower, S = J[d < 0 ? 'shL' : 'shR'], u = k ? E.V3.norm(E.V3.sub(J.shC, J.hipC)) : null, a = k ? Math.atan2(u[0], u[2]) * k : 0, c = Math.cos(a), n = Math.sin(a); return [S[0] + A * (f * c + up * n), S[1] + d * A * out, S[2] + A * (up * c - f * n)]; }
/** its face, and the blade let hang */
function AIL_face(J, rig, w, f) { J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [.4, .3, -.85], w)); if (f) rig.expr = rig.expr || f; }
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
},
/* the engine's own once more, plainer, for the many who are far off in a great crowd (AIL_rig: far): each costs what a body that ails nothing does, a third of the word it stands for */
ailReels(J, w, rig) {
  const o = rig.o, a0 = rig.t * 5, a = a0 + .35 * Math.sin(a0), c = Math.cos(a), n = Math.sin(a), h = o.hipZ * w; for (const j of ['hipC', 'hipL', 'hipR', 'shC', 'shL', 'shR', 'head']) J[j] = [J[j][0] + .14 * c * h, J[j][1] + .24 * n * h, J[j][2]];
  AIL_bend(J, o, (.08 + .56 * c) * w, .62 * n * w, [2 * Math.cos(a - .9) * w, 2.4 * Math.sin(a - .9) * w, -.8 * w], .13 * h); const x = .15 + .5 * Math.cos(a - 1.3), y = .5 * Math.sin(a - 1.3); AIL_arms(J, o, w, AIL_off(J, o, -1, x, .2 - y, -.95, 0), AIL_off(J, o, 1, x, .2 + y, -.95, 0), [-.5, -.8, 0], [-.5, .8, 0]); AIL_face(J, rig, w, 'wince');
},
ailSick(J, w, rig) { const o = rig.o, t = rig.t; AIL_bend(J, o, (.62 + .05 * Math.sin(t * 4.2)) * w, .08 * w, [1.4 * w, .3 * w, -1.6 * w], o.hipZ * .12 * w); AIL_arms(J, o, w, AIL_off(J, o, -1, .3, -.5, -.6, .6), AIL_off(J, o, 1, .44, .1, -.84, .6), [-.4, -1, -.6], [-.4, 1, -.6]); AIL_face(J, rig, w, 'wince'); },
ailCold(J, w, rig) { const o = rig.o, t = rig.t, q = game.reduceMotion ? 0 : Math.sin(t * 56) * .2; AIL_bend(J, o, .18 * w, .05 * q * w, [1.1 * w, q * w, -1.6 * w], o.hipZ * .09 * w); AIL_arms(J, o, w, AIL_off(J, o, -1, .34, -.7, -.5, .2), AIL_off(J, o, 1, .26, -.72, -.36, .2), [.6, -.7, -1], [.6, .7, -1]); AIL_face(J, rig, w); },
ailBurns(J, w, rig) { const o = rig.o, a = rig.t * 9.2, c = Math.sin(a), at = (d, k) => (k > 0 ? AIL_off(J, o, d, .1 + .2 * k, .35, .85, 0) : AIL_off(J, o, d, .4, -.35 * -k + .1, -.2 + .5 * (1 + k), 0)); AIL_bend(J, o, .1 * c * w, .12 * Math.sin(a * .5) * w, [.4 * w, 0, 0], 0); AIL_arms(J, o, w, at(-1, c), at(1, -c), [-.2, -1, .1], [-.2, 1, .1]); AIL_face(J, rig, w, 'shout'); },
ailFlees(J, w, rig) { const o = rig.o, a = Math.sin(rig.t * 15); AIL_bend(J, o, .2 * w, .1 * Math.sin(rig.t * 7.5) * w, [0, 0, 0], o.hipZ * .05 * w); AIL_arms(J, o, w, AIL_off(J, o, -1, .12 - .3 * a, .5, .68, 0), AIL_off(J, o, 1, .12 + .3 * a, .5, .68, 0), [-.3, -1, .1], [-.3, 1, .1]); AIL_face(J, rig, w, 'shout'); },
ailCowers(J, w, rig) { const o = rig.o, q = game.reduceMotion ? 0 : Math.sin(rig.t * 50) * .3; AIL_bend(J, o, .8 * w, 0, [.6 * w, q * w, -2.4 * w], o.hipZ * .52 * w); const h = J.head, R = o.headR, at = d => [h[0] - .2 * R, h[1] + d * .5 * R, h[2] + .9 * R]; AIL_arms(J, o, w, at(-1), at(1), [.7, -1, .1], [.7, 1, .1]); AIL_face(J, rig, w, 'shout'); }
};
for (const id in AIL_POSE) E.Humanoid.pose(id, AIL_POSE[id]);

/* ---------- how often they are posed; the ice; off its wings ---------- */
/** of how many steps an ailing foe's body is posed at one; 0: it does not ail, or is in something where every step counts */
function AIL_thins(m) {
  if (m.atk || m.sp || m.air || !AIL_may(m) || !AIL_any(m) || (m.stunT > 0 && !m.st.stun && !AIL_reels(m))) return 0; AIL.now++; const B = AIL_bag(m), n = AIL.many <= AIL.crowd ? 2 : foeNear(m) ? (AIL.many > 2 * AIL.crowd ? 3 : 2) : AIL.many > 4 * AIL.crowd ? 10 : AIL.many > 2 * AIL.crowd ? 6 : 4;
  if (n !== B.n) { B.n = n; if (n > 2) m.rest = Math.floor((m.ph || 0) * 97) % n; } return n;   // (each at a step of its own, so that no step has them all)
}
/** a step of a foe in the ice with nobody's hands on it: held as it was caught; and the step it is out of it again (AIL_thaws) */
function AIL_statue(m, dt, vis) { const B = AIL_bag(m), k = ailLeft(m, 'freeze'); if (!B.i) B.t = ED.t; B.i = true; if (m.rig && vis && (k < .32 || ED.t - B.h < .7 || ED.t - B.t < .25)) m.rig.update(Math.min(dt, .1), foeWears(m)); }   // (told as it comes, as it is struck and as it trembles: the rest of the time there is nothing to do)
function AIL_thaws(m, vis) { m.AIL.i = false; if (m.rig && !vis) m.rig.update(.2, { x: m.x, y: m.y, z: m.z, facing: m.facing }); if (vis) AIL_splinters(m, .35); }   // (one that nobody sees is out of it at once: it does not burst out of it as he comes by later)
/** the ice flies off body u */
function AIL_splinters(u, vol = .5) {
  TRS_quiet(() => { const z = u.z || 0, h = (u.head || 24) * AIL_size(u); for (let i = 0; i < 9; i++) { const a = i * 2.4 + Math.random(), v = 20 + Math.random() * 40; P.add({ kind: 'bit', x: u.x + Math.cos(a) * 3, y: u.y + Math.sin(a) * 3, z: z + Math.random() * h, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 30 + Math.random() * 50, g: 380, max: .55, size: 1.3 + Math.random(), color: FAL_BLUE[1 + i % 3] }); } });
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
/** how many times its kind's own head and radius unit m's are, where they are asked for by those: a boss's are its own size already (35-bosses-core.js) */
const AIL_size = m => (m.boss ? 1 : m.scale || 1), AIL_eighth = v => Math.max(1, Math.round(v * 8)) / 8;
/** a body that is neither a person's nor a blob, as it stands there now: wide: how far it reaches to either side; at(h, j): the point h (0 to 1) of the way up it, in the world, and j (-1 its tail, 1 its face) of the way along it, for one that
 *  is long. A spider's is its trunk and not its legs, an eye's its ball, a wisp's its light, a worm's as much of its neck as is out of the ground, up to its head: null while nothing of it is */
function AIL_lump(m) {
  const R = m.body && m.body.rig, z = m.z || 0, ball = (x, y, c, q) => ({ wide: q, at: h => [x, y, c + (2 * h - 1) * q] });
  if (m.build === 'eye') return ball(R.x, R.y, R.z, R.o.R * R.o.size); if (m.build === 'wisp') return ball(m.x, m.y, z, 4);
  if (m.build === 'crawler') { const S = R.o.size; return { wide: 5 * S, long: true, near: m.body.big ? 5 * S : 0, at(h, j) { const q = R.L(6 * j - 1.5, 0, 0); return [R.x + q[0], R.y + q[1], R.bz + S * (.6 + 3.2 * (2 * h - 1))]; } }; }
  if (m.build === 'worm') { const N = R.seg, a = N.findIndex(q => q.z > 0 && !q.gone); if (a < 0) return null; let b = a; while (b + 1 < N.length && N[b + 1].z > 0) b++; return { wide: N[a].r, near: N[a].r, at(h) { const k = b - (b - a) * h, p = N[Math.floor(k)], q = N[Math.ceil(k)], w = k % 1; return [lerp(p.x, q.x, w), lerp(p.y, q.y, w), lerp(p.z, q.z, w) + p.r * .6 * h]; } }; }
  const s = AIL_size(m); return { wide: (m.r || 5) * s, at: h => [m.x, m.y, z + (m.head || 14) * s * h] };
}
/** unit m on the screen: at(j, h, [ahead, right, up]) -> [x, y]: joint j of a person's body and so far off it in its own frame; of any other the point h (0 to 1) of the way up it, and j (-1 to 1) to its side, or along it; u: a pixel's
 *  worth of its size; w: how wide one that is no person's is, in the world; o: where in the world it stands (far: its other end, for one that is long), near: how much nearer the eye than that its marks are drawn, and further off what is
 *  behind it, for one whose parts are drawn each by itself. Null: nothing of it is to be seen */
function AIL_frame(m, r) {
  const [X, Y] = r.w(m.x, m.y, m.z || 0), o = [m.x, m.y, m.z || 0], rig = m.rig;
  if (rig) { const v = rig.lastView || E.charView(r.view), u = AIL_eighth(v.scale * (rig.o && rig.o.size || 1) / 1.41); return { v, u, o, near: 0, at(j, h, d) { const q = rig.J[j] || rig.J.shC || rig.J.head, w = rig.worldOffset(d ? E.V3.add(q, d) : q), p = v.p(w[0], w[1], w[2]); return [X + p[0], Y + p[1]]; } }; }
  const v = E.charView(r.view), sc = r.view.scale; if (m.blob) { const u = AIL_eighth(sc * (m.scale || 1) / 1.41), f = MON_blobFrame(m.blob, X, Y, r.view); return { v, u, o, near: 0, w: m.blob.o.R * m.blob.scale, at: (j, h, d) => [f.cx + (+j || 0) * f.rx, f.cy + f.ry * (1 - 2 * h) - (d ? d[2] * u * 1.2 : 0)] }; }
  const Q = AIL_lump(m); if (!Q) return null; const k = m.boss ? clamp(Q.wide / 5, 1, 2.2) : m.scale || 1, ends = m.build === 'worm' ? [Q.at(0), Q.at(1)] : [o];
  return { v, u: AIL_eighth(sc * k / 1.41), o: ends.reduce((p, q) => (r.view.order(...q) > r.view.order(...p) ? q : p)), far: ends.reduce((p, q) => (r.view.order(...q) < r.view.order(...p) ? q : p)), near: Q.near || 0, w: Q.wide, at(j, h, d) { const p = Q.at(h, +j || 0), q = r.w(p[0], p[1], p[2] + (d ? d[2] * k : 0)); return [q[0] + (Q.long ? 0 : (+j || 0) * Q.wide * sc), q[1]]; } };
}
/** a picture painted once and kept: id says all it depends on (it is w by h dots, its origin at ox, oy; paint(g, x, y) paints it about that point), put with its origin at (X, Y) of g. A crowd on fire is a dozen flames */
const AIL_KEPT = new Map();
function AIL_print(g, id, w, h, ox, oy, X, Y, paint) {
  X = Math.round(X); Y = Math.round(Y); if (g._info) { paint(g, X, Y); return; } let c = AIL_KEPT.get(id); if (!c) { if (AIL_KEPT.size > 500) AIL_KEPT.clear(); AIL_KEPT.set(id, c = AIL_painted(Math.ceil(w), Math.ceil(h), Math.round(ox), Math.round(oy), paint)); } if (c.cv) g.drawImage(c.cv, X - c.x, Y - c.y);
}
/** that picture, no larger than what is on it: { cv, x, y: its origin } */
function AIL_painted(w, h, ox, oy, paint) {
  const c = E.mkCanvas(w, h), g = E.ctx2d(c); paint(g, ox, oy); let D = null; try { D = g.getImageData(0, 0, w, h).data; } catch (e) { /* (a page whose canvas may not be read) */ } if (!D || !D.length) return { cv: c, x: ox, y: oy };
  let a = w, b = h, x1 = -1, y1 = -1; for (let i = 3, n = 0; i < D.length; i += 4, n++) if (D[i]) { const x = n % w, y = (n / w) | 0; if (x < a) a = x; if (x > x1) x1 = x; if (y < b) b = y; if (y > y1) y1 = y; } if (x1 < 0) return { cv: null };
  const q = E.mkCanvas(x1 - a + 1, y1 - b + 1); E.ctx2d(q).drawImage(c, -a, -b); return { cv: q, x: ox - a, y: oy - b };
}
/** a tongue of fire: deep, the great ones behind it */
function AIL_tongue(g, x, y, h, w, lean, deep) { px.poly(g, [[x - w, y], [x - w * .75, y - h * .4], [x + lean, y - h], [x + w * .6, y - h * .45], [x + w, y]], deep ? '#d8481c' : '#ff7a2a'); px.poly(g, [[x - w * .6, y], [x - w * .4, y - h * .32], [x + lean * .7, y - h * .68], [x + w * .45, y - h * .3], [x + w * .6, y]], deep ? '#ff8a2e' : '#ffd36a'); if (deep) px.poly(g, [[x - w * .3, y], [x + lean * .4, y - h * .4], [x + w * .3, y]], '#ffd86a'); }
/** all that is drawn about foe m for what ails it, in three lots: behind its body, before it, and what shines */
function AIL_seen(m, r) {
  const st = m.st, ice = !!st.freeze, d = ice || (m.act && m.team === 'foe') ? 0 : ailDazed(m), z = m.z || 0, B = m.AIL, silk = (B && ED.t - B.silk < .1) || (st.slow && m.team === 'hero' && !PTY.vs), wet = ailDrips(m) > 0 && !ice; if (!(d > 0 || ice || st.burn || st.shock || st.bleed || st.curse || silk || wet)) return;
  const hot = d > 0 || st.burn || st.shock, F = AIL_frame(m, r), lit = hot && !AIL_far(m) && foeGlowSeen(m.x, m.y, z + 16), back = [], fore = [], glow = []; if (!F) return;
  if (ice && !m.boss) AIL_crust(m, r, F, back, fore); if (st.burn) AIL_fire(m, F, back, glow); if (st.shock && !ice) AIL_arcs(m, F, glow); if (st.bleed && !ice) AIL_wound(m, F, fore); if (st.curse && !m.boss) AIL_shade(m, F, back, fore); if (silk) AIL_strands(m, r, F, fore); if (wet) AIL_drips(m, F, fore); if (d > 0) AIL_stars(m, F, d, glow);
  const all = (L0, q, o) => { if (L0.length) r.queue(q[0], q[1], q[2], g => { if (o.emissive) px.glow(g, 1); for (const f of L0) f(g); }, o); };
  all(back, F.far || F.o, { bias: -.03 - F.near, emissive: st.burn ? lit : false }); all(fore, F.o, { bias: .03 + F.near }); all(glow, F.o, { bias: (d > 0 ? .5 : .034) + F.near, emissive: lit });
}
/** where small tongues of fire stand on a burning body: on a joint, or so far to its side (or along it) and up it, as AIL_frame has it, and how tall: on a blob and a beast at its two sides, clear of its face; on a boss, which has no
 *  mantle (its own body is the show), more of them, and along a worm's neck */
const AIL_FLAMES = { rig: [['shL', 0, 6], ['shR', 0, 5]], blob: [[-.94, .36, 6], [.94, .36, 5]], other: [[-.8, .4, 6], [.8, .4, 5]], boss: [[-1.1, .9, 7], [-.62, 1, 9], [-.1, .75, 7], [.55, .8, 6]], worm: [[-.85, .74, 6], [.85, .54, 7], [-.85, .3, 6], [.85, .1, 5]] };
/** a mantle of fire behind its shoulders, or on the crown of a body that has none, so that the body stays to be read before it; and AIL_FLAMES: eight pictures of each, one after the other, for each way it runs */
function AIL_fire(m, F, back, glow) {
  const S = AIL_FLAMES, rig = !!m.rig, u = F.u, W = rig ? 3.6 : Math.max(2, Math.round(F.w * F.v.scale / u * .72)), C = rig ? F.at('shC') : F.at(0, m.blob ? .86 : m.build === 'worm' ? .55 : .74), way = 2 * Math.round(clamp(-F.v.p(m.vx || 0, m.vy || 0, 0)[0] * .0175, -1, 1)), n0 = Math.floor(((game.reduceMotion ? .35 : 1.35) * ED.t + (m.ph || 0) / TAU) * 8), n = (n0 % 8 + 8) % 8, T = i => n / 8 * TAU + i * 1.9;
  const tall = i => 15 + 2.6 * Math.sin(T(i)) + 1.4 * Math.sin(2 * T(i) + i);
  if (!m.boss) back.push(g => AIL_print(g, 'fire' /* not words */ + (rig ? 'p' : W) + '|' + u + '|' + n + '|' + way, (2 * W + 16) * u + 4, 38 * u + 4, (W + 8) * u + 2, 32 * u + 2, C[0], C[1], (q, x, y) => { for (const [i, dx, k] of rig ? [[0, -1, 1], [1, 1, 1.1], [2, 0, 1.5]] : [[0, -1, .8], [1, 1, .86], [2, 0, 1.1]]) AIL_tongue(q, x + dx * W * u, y + 5 * u, tall(i) * k * u, 3.9 * u, (2 * way + Math.sin(T(i)) * 2) * u, true); }));
  if (!AIL_far(m)) glow.push(g => (rig ? S.rig : m.blob ? S.blob : m.build === 'worm' ? S.worm : m.boss ? S.boss : S.other).forEach(([j, k, h], i) => { i += 3; const q = F.at(j, k); AIL_print(g, 'tongue' /* not words */ + h + '|' + u + '|' + n + '|' + way + '|' + i, 11 * u + 4, 14 * u + 4, 5.5 * u + 2, 11 * u + 2, q[0], q[1], (c, x, y) => AIL_tongue(c, x, y + 2 * u, (h + 1.4 * Math.sin(T(i))) * u, 1.9 * u, (way + Math.sin(T(i))) * u)); }));
}
/** lightning crawls over it, from one joint to another, never off and on again; it stays one still thread for whoever asked for less motion */
const AIL_WIRES = ['head', 'handL', 'handR', 'kneeL', 'kneeR', 'shC', 'hipC'];
function AIL_arcs(m, F, glow) {
  const calm = game.reduceMotion, k = calm ? 0 : Math.floor(ED.t * 9 + (m.ph || 0) * 3), n = calm ? Math.floor((m.ph || 0) * 9) : k, h = i => E.hash2(i, n), u = F.u;
  const a = m.rig ? F.at(AIL_WIRES[n * 5 % 7]) : F.at(-.95, .2 + .6 * h(1)), b = m.rig ? F.at(AIL_WIRES[(n * 5 + 3) % 7]) : F.at(.95, .1 + .8 * h(2));
  glow.push(g => { let x = a[0], y = a[1]; for (let i = 1; i <= 4; i++) { const e = i === 4, X = lerp(a[0], b[0], i / 4) + (e ? 0 : (h(i * 13) - .5) * 6 * u), Y = lerp(a[1], b[1], i / 4) + (e ? 0 : (h(i * 7 + 1) - .5) * 6 * u); px.line(g, x, y, X, Y, '#ffe45a', Math.max(1, Math.round(1.4 * u))); px.line(g, x, y, X, Y, '#ffffff'); x = X; y = Y; } });
}
/** the wound under its hand, and what runs out of it */
function AIL_wound(m, F, fore) {
  if (m.rig && m.rig.o.skeleton) return; const [x, y] = m.rig ? F.at('handL') : F.at(0, .45), c = m.blob || m.character ? AIL_blood(m) : '#c01a2c', hi = m.blob ? m.blob.C.lt : m.character ? E.shade(c, .4) : '#ff5a5a', k = clamp(Math.round(F.u), 1, 2), f = (ED.t * 1.3 + (m.ph || 0)) % 1;
  fore.push(g => { px.rect(g, x - 2 * k, y - k, 5 * k, 3 * k, c); px.rect(g, x - k, y - 2 * k, 3 * k, k, c); px.rect(g, x - k, y + 2 * k, k, 4 * k, c); px.rect(g, x + k, y + 2 * k, k, 2 * k, c); px.rect(g, x - k, y - k, 2 * k, k, hi); if (f < .7) px.rect(g, x - k, y + (6 + 9 * f * f) * k, k, 2 * k, c); });
}
/** water runs off it, in drops from its hands, its chin and its coat, the fewer the drier it is, and it shines where the light falls on it: on its crown and its shoulders */
function AIL_drips(m, F, fore) {
  const w = clamp(m.AIL.wet / AIL.wet, 0, 1), n = Math.ceil(w * 5), k = Math.max(1, Math.round(F.u * .8)), top = m.rig ? ['head', 'shL', 'shR'].map((j, i) => F.at(j, 0, [0, i ? 0 : -.6, i ? .9 : 1.8])) : [F.at(-.3, .82), F.at(.1, .92)];
  fore.push(g => {
    if (w > .2) for (const [x, y] of top) px.rect(g, x - k, y, 2 * k, k, '#bfe4fa');
    for (let i = 0; i < n; i++) { const T = ED.t * 1.5 + (m.ph || 0) + i * .37, f = T % 1, q = m.rig ? F.at(['handL', 'handR', 'hipL', 'head', 'hipR'][i]) : F.at((i - 2) * .4, .35); px.rect(g, q[0], q[1] + (1 + (m.rig ? 13 : 5) * f * f) * F.u, k, (f > .35 ? 3 : 1) * k, f > .35 ? '#9cd4fa' : '#e4f5ff'); }
  });
}
/** the curse: a shade that sits on its neck, its claws over its shoulders, two pale eyes */
function AIL_shade(m, F, back, fore) {
  const f = m.facing || 0, t = ED.t, p = m.ph || 0, k = F.u, wv = Math.round(Math.sin(t * 3 + p)), up = .6 * Math.sin(t * 2.2 + p), [X, Y] = m.rig ? F.at('shC', 0, [-2.6, 0, (m.character === 'dan' ? 9 : 3.2) + up]) : F.at(0, .95, [0, 0, 2 + up]);
  (Math.cos(f) * F.v.fx + Math.sin(f) * F.v.fy < .2 || !m.rig ? fore : back).push(g => AIL_print(g, 'shade' /* not words */ + k + '|' + wv, 11 * k + 4, 15 * k + 4, 5.5 * k + 2, 7 * k + 2, X, Y, (q, x, y) => {
    px.poly(q, [[x - 4 * k, y + k], [x - 3 * k, y - 4 * k], [x, y - 6 * k], [x + 3 * k, y - 4 * k], [x + 4 * k, y + k], [x + 2.4 * k, y + 5 * k + wv], [x, y + 2.6 * k], [x - 2.4 * k, y + 5 * k - wv]], '#1c0c30'); px.ell(q, x, y - 1.6 * k, 3 * k, 3.4 * k, '#4a2a78');
    for (const d of [-1, 1]) { px.line(q, x + d * 2.6 * k, y + k, x + d * 3.6 * k, y + 5.4 * k, '#4a2a78', Math.max(1, Math.round(1.2 * k))); px.dot(q, x + d * 3.6 * k, y + 6 * k, '#b48cf0'); }
    for (const d of [-1, 1]) px.rect(q, x + d * 1.5 * k - .5, y - 2.4 * k, Math.max(1, Math.round(k)), Math.max(1, Math.round(1.4 * k)), '#ecd8ff');
  }));
}
/** stars round the head of one that reels, three of them, and they go out one by one: so long yet until it has its senses */
function AIL_stars(m, F, d, glow) {
  const n = Math.ceil(d * 3), C = m.rig ? F.at('head', 0, [0, 0, 6]) : F.at(0, 1, [0, 0, 2]), R = Math.max(5, (m.rig ? m.r || 5 : F.w) * .95), q = Math.max(1, Math.round(F.u)), a0 = (game.reduceMotion ? 1.6 : 4) * ED.t + (m.ph || 0);
  glow.push(g => { for (let i = 0; i < n; i++) { const a = a0 + i * TAU / 3, p = F.v.p(Math.cos(a) * R, Math.sin(a) * R, 0), far = Math.cos(a) * F.v.fx + Math.sin(a) * F.v.fy < -.2; AIL_print(g, 'star' /* not words */ + q + (far ? 'f' : ''), 5 * q, 5 * q, 2 * q, 2 * q, C[0] + p[0], C[1] + p[1], (c, x, y) => { const w = far ? 1 : 2, o = far ? '#c89a30' : '#ffe070'; px.rect(c, x - w * q, y, (2 * w + 1) * q, q, o); px.rect(c, x, y - w * q, q, (2 * w + 1) * q, o); if (!far) { px.rect(c, x - q, y - q, 3 * q, 3 * q, o); px.rect(c, x, y, q, q, '#ffffff'); } }); } });
}
/** the ice it stands in: a slab about its feet with shards of it, and the cracks that run up it as it is about to be free */
const AIL_CRACKS = [['hipC', 'shC'], ['shC', 'head'], ['hipR', 'kneeR'], ['shL', 'elbowL']];
function AIL_crust(m, r, F, back, fore) {
  const V = r.view, R = Math.round(((m.r || 5) + 2.2) * (m.scale || 1) * 2) / 2, sd = Math.floor((m.ph || 0) * 97) % 5, z = Math.max(0, m.z || 0), k = ailLeft(m, 'freeze'), u = F.u, h = i => E.hash2(i, sd + 3), S = V.scale * R * 1.25 + 14 * u, hung = !!m.rig && !m.rig.J.footL, id = (hung ? 'h|' : '|') + R + '|' + sd + '|' + V.id + V.yawDeg + '|' + V.scale, [X, Y] = r.w(m.x, m.y, z);
  const ring = (x, y, o, q0) => [0, 1, 2, 3, 4, 5, 6].map(i => { const a = i / 7 * TAU + sd, q = R * (.82 + .36 * h(i)) * q0, p = V.p(Math.cos(a) * q, Math.sin(a) * q, 0); return [x + p[0], y + p[1] - o]; });
  back.push(g => AIL_print(g, 'slab' /* not words */ + id, 2 * S, 2 * S, S, S, X, Y, (c, x, y) => { px.poly(c, ring(x, y, -1, 1.04), FAL.frost); px.poly(c, ring(x, y, 0, 1), FAL_BLUE[0]); px.poly(c, ring(x, y, 2.4 * u, 1), FAL_BLUE[1]); px.poly(c, ring(x, y, 2.4 * u, .72), FAL_BLUE[2]); if (hung) for (let i = 1; i <= 4; i++) { px.poly(c, ring(x, y, (2.4 + 2.6 * i) * u, .74 - .07 * i), i === 4 ? FAL_BLUE[3] : FAL_BLUE[1 + i % 2]); } }));   // (one whose feet hang over the floor stands on a stump of it)
  fore.push(g => {
    AIL_print(g, 'shards' /* not words */ + id, 2 * S, 2 * S, S, S, X, Y, (c, x0, y0) => { for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + sd * .7; if (Math.cos(a) * F.v.fx + Math.sin(a) * F.v.fy < -.25) continue; const p = V.p(Math.cos(a) * R * .92, Math.sin(a) * R * .92, 0), x = x0 + p[0], y = y0 + p[1], H = (6 + 7 * h(i + 20)) * u, w = 2 * u, ln = (h(i + 30) - .5) * 4 * u; px.poly(c, [[x - w - 1, y + 1], [x + ln, y - H - 1], [x + w + 1, y + 1]], FAL.frost); px.poly(c, [[x - w, y], [x + ln, y - H], [x + w, y]], FAL_BLUE[1]); px.poly(c, [[x - w, y], [x + ln, y - H], [x - w * .1, y]], FAL_BLUE[3]); } });
    if (k < .45 && m.rig) for (let i = 0, n = 1 + Math.floor((.45 - k) / .15); i < Math.min(4, n); i++) { const a = F.at(AIL_CRACKS[i][0]), b = F.at(AIL_CRACKS[i][1]); let [x, y] = a; for (let j = 1; j <= 3; j++) { const Q = lerp(a[0], b[0], j / 3) + (h(i * 5 + j + 40) - .5) * 4 * u, W = lerp(a[1], b[1], j / 3); px.line(g, x, y, Q, W, FAL.frost); x = Q; y = W; } }
  });
}
/** threads of silk from its shins and a hand to the floor about it: they stay where they are stuck until it is past them */
function AIL_strands(m, r, F, fore) {
  const G = 9, cx = Math.floor(m.x / G), cy = Math.floor(m.y / G), J = m.rig ? ['kneeL', 'kneeR', 'footL', 'footR', 'handL'] : null; fore.push(g => { for (let i = 0; i < 5; i++) { const a = !J ? F.at(0, .3) : m.rig.J[J[i]] ? F.at(J[i]) : F.at('hipC', 0, [0, i % 2 ? 2.4 : -2.4, i < 2 ? -5 : -9]), q = r.w((cx + E.hash2(cx + i, cy) * 2.6 - .8) * G, (cy + E.hash2(cx, cy + i * 3) * 2.6 - .8) * G, 0), mx = (a[0] + q[0]) / 2, my = (a[1] + q[1]) / 2 + 2 * F.u; px.line(g, a[0], a[1], mx, my, '#cfcbe0'); px.line(g, mx, my, q[0], q[1], '#f4f2fc'); } });
}
/** a mark on the floor where one that bleeds or drips went by: how long it lasts (s), its colour */
function AIL_trail(m, s, c, step) {
  const B = AIL_bag(m), q = B.d; if (q && Math.hypot(m.x - q[0], m.y - q[1]) < step) return; B.d = [m.x, m.y]; const h = i => E.hash2(Math.round(m.x * 7) + i, Math.round(m.y * 5)); AIL.drops.push({ x: m.x + (h(1) - .5) * 5, y: m.y + (h(2) - .5) * 5, t: ED.t, r: s > 3 ? (h(3) > .5 ? 3 : 2) : h(3) > .6 ? 2 : 1, c, s }); if (AIL.drops.length > 220) AIL.drops.shift();
}
const AIL_blood = m => (m.team === 'hero' ? { codex: '#1a2038', dan: '#7a2a8a' }[m.character] || '#a8182a' : m.rig && m.rig.o.skeleton ? '#b8ac90' : m.blob ? m.blob.C.dk : '#a01624');   // (Codex bleeds ink)
BUS.on('draw', ({ r }) => {
  if (MOV.off) return; for (const h of viewHeroes(r)) if (h && h.alive && !h.dead && !(h.fade < .5) && h.rig && AIL_any(h)) AIL_seen(h, r);
  for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && !(m.fade < .5) && AIL_any(m) && r.visible(m.x, m.y, m.z || 0, 30, 30, 60)) AIL_seen(m, r);
  const D = AIL.drops; if (D.length) r.decal(() => { const g = r.tgt, zm = r.view.zoom || 1; for (const q of D) { const a = Math.min(1, (q.s - (ED.t - q.t)) / 2); if (a <= 0 || !r.visible(q.x, q.y, 0, 4, 4, 4)) continue; const [x, y] = r.w(q.x, q.y, 0), w = Math.max(1, Math.round(q.r * zm)); px.blend(g, .85 * a, 'normal', () => { px.rect(g, x - (w >> 1), y, w + 1, 1, q.c); if (w > 1) px.rect(g, x - (w >> 1), y - 1, w, 1, q.c); if (w > 2) px.rect(g, x - (w >> 1) + 1, y + 1, w - 1, 1, q.c); }); } });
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
/** Just before enterWorld sets ED.t to zero. A traveller keeps the time left of what ails him. Foes behind a portal wait exactly as they were.
 *  A fresh depth alone says levelStart, but town, the Proving Grounds and a return through the portal all change the clock and clear the floor. */
function AIL_newWorld() {
  AIL.drops.length = AIL.arcs.length = 0; AIL.scan = AIL.quake = AIL.many = AIL.now = 0;
  if (MOV.off) return;
  const carry = u => {
    const B = u.AIL; if (!B) return; B.d = null;
    for (const k of ['rt', 't', 'z', 'h', 'pool', 'silk', 'cough', 'slipAt', 'tug', 'out']) if (B[k] !== undefined) B[k] -= ED.t;
  };
  ED.heroes.forEach(carry);
  if (ED.savedLevel && ED.savedLevel.L === ED.L) ED.savedLevel.foes.forEach(carry);
}
BUS.on('hit', ({ tgt, hit }) => { if (MOV.off || tgt.team !== 'foe') return; const B = AIL_bag(tgt); B.h = ED.t; B.f = foeFrom(tgt, hit); }, 'global');
BUS.on('kill', e => { if (!MOV.off && e.tgt.team === 'foe' && e.st && e.st.freeze && !e.tgt.rig) AIL_splinters(e.tgt); }, 'global');   // (a beast breaks with its ice; a man lies in it: 30-foe-falls.js)
/** how long a guard broken open stays open (s): the stagger that goes with it (31-monsters.js). foeOpens(m): it is broken now */
const AIL_OPEN = .9, foeOpens = m => { m.openK = 1; };

/* ---------- wet ---------- */
/** unit u, by the floor it is on: wet out of the water, drier with every second (a beast that flies stays dry), and in silk or not */
function AIL_soaks(u, L0, dt) {
  const f = (u.z || 0) < 3 && !u.canFly ? L0.map.floorAt(u.x, u.y) : null, B = AIL_bag(u); if (f === 'web' && !(u.arch && (u.arch.tags || []).includes('spider'))) B.silk = ED.t;
  if (f === 'deep' || f === 'water') { B.pool = ED.t; B.wet = Math.max(B.wet, f === 'deep' ? AIL.wet : AIL.damp); return; } if (!(B.wet > 0)) return; B.wet = Math.max(0, B.wet - dt); if (!(u.st.bleed)) AIL_trail(u, 2.4, '#2a3c58', 7);
  if (u.rig && u.rig.events && u.rig.events.some(e => e.type === 'beat' && e.name === 'wet' && e.beat === 'settle')) { B.wet = 0; TRS_quiet(() => { for (let i = 0; i < 9; i++) { const a = i * .7; P.add({ kind: 'bit', x: u.x, y: u.y, z: 14, vx: Math.cos(a) * 46, vy: Math.sin(a) * 46, vz: 30 + Math.random() * 30, g: 300, max: .5, size: 1, color: '#a8d8f8' }); } }); }   // (shaken off)
}
/** lightning in a unit that is wet: on to the next one that is (h: the hit). In floodwater the water does it by itself */
function AIL_leap(u, h, dmg) {
  const L0 = ED.L, f = L0 && L0.map ? L0.map.floorAt(u.x, u.y) : null; if (!(TUNE.wetLeap > 0) || PTY.vs || !(ailWet(u) > 0) || ((f === 'water' || f === 'deep') && L0.MKB_fl)) return; const T = h.tags || [], n = h.AIL_n || 0; if (n >= AIL.leaps || T.includes('dot') || T.includes('floor') || T.includes('MKB_arc')) return;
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
window.__edAil = { rebounds: (m, hit) => MON_rebounds(m, hit), AIL, ailLeft, ailDazed, ailIce, ailWet, ailFalls, foeOpens, bag: AIL_bag, frame: AIL_frame, fear: (m, t, h) => SKS_fear(m, t, h), roar: m => heroRoared(m) };   // (the tests' and the films' hand in it)
