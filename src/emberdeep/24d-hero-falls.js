/* =============================================================================
 * THE HEROES' FALLS: thrown down by the way he was struck, and up again from there on his hands; slain, he goes down by what slew him; raised, he gets up as he lay. All three heroes: the
 * Wanderer by the engine's words (section 25: lie, splat, getUp, dieBy, tumble), Codex and Dan by poses of their own (below). What a foe does of it is 30-foe-falls.js. ?moves=off: as before.
 *
 *   heroKnocked(h, t)      his knockdown (20-hero.js knockDown): a blow from in front lays him on his back, from behind on his face, from a side on the other; he no longer turns to it first. The hop, how
 *                          long he lies (t) and gets up, when he may roll out of it and that nothing hurts him meanwhile are as they were. Shoved into a wall he goes down that, and sits
 *   heroDiesBy(h, hit, st) as he is slain (heroDie): h.lies = { dieBy, from, el, thrown, ice, char, paired }, by the foes' rule (FAL_word): fire burnt, frost stiff, storm a heap, venom, void, blood
 *                          and whatever wears him down to his knees, a blast blown away, else by the side; a great blow (over 200, a boss's, half his life) sends him over in the air. Whoever kills him with
 *                          a picture of its own has said h.lies before the blow, as for a foe
 *   heroLies(h, dt)        one step of him as he lies slain: his way over the floor and the words his body is told. heroDies: what is seen on him meanwhile (it burns, sparks, his pages go)
 *   heroLay(h)             the side of him that is under him now: 'back', 'face', 'left', 'right', 'seat' (heroUp and a friend who raises him, 86-party.js, have him get up from there)
 *   heroUp(h, lie)         he gets up off the floor where he lies: revived where he fell, or back in town. A step takes his body back
 *   heroStruck(h, rs)      a blow that leaves him on his feet shows the side it came from, and its weight (the engine's hitFrom and hitK)
 * The panel that says he is dead stops the world: it waits until he lies (deathPanelDue). In a shared world how he died goes with his numbers (netVitPack), so every screen shows the same death.
 * Private names start with HFL_. No words.
 * ============================================================================= */
/** he is knocked down for t seconds and gets up again (knockDown, 20-hero.js: the moves on) */
function heroKnocked(h, t) {
  const from = h.hitA === undefined ? 0 : E.angDiff(h.facing, h.hitA), by = E.lieBy(from); let lie = by, up = null, z = 0, vz = MOV_hop(h), wall = -1; MOV.applied = true; HFL_bare(h);
  handsEvent('felled', Object.assign({ h }, by === 'back' ? null : { lie: by }));
  startAction(h, { name: 'down', felled: true, cancel: false, moveK: 0, face: h.facing, z: 0, rig: { down: 1, lie, hurt: true, hitK: 1, hitFrom: from }, update(dt) {
    this.t += dt; this.cancel = this.t >= t * .6; h.inv = Math.max(h.inv, .2); if (vz || z > 0) { vz -= 520 * TUNE.gravity * dt; z = Math.max(0, z + vz * dt); if (!z) vz = 0; this.z = z; }
    if (wall >= 0) wall += dt; else if (!up) { const v = Math.hypot(h.vx, h.vy), at = v > 90 && FAL_wall(h, h.vx / v, h.vy / v); if (at) { wall = 0; lie = 'seat'; h.x = at.x; h.y = at.y; h.vx = h.vy = 0; this.face = h.facing = at.ang + Math.PI; sfxBody(h, { into: 'wall', hard: .7 }); shake(2.5); P.dust(h.x + Math.cos(at.ang) * 4, h.y + Math.sin(at.ang) * 4, 12, 6, { speed: 34 }); } }
    if (this.t < t) { this.rig = wall >= 0 ? { splat: clamp(wall / Math.max(.35, t), .001, 1), hurt: false } : { down: 1, lie, hurt: z > 0, hitK: 1, hitFrom: from }; return true; }   // (in the air he flinches; down, flat)
    if (!up) { up = new E.Action('getUp', { body: h, speed: 1.8, lie }); up.update(.22 / 1.8); }   // (he already lies flat: from its 'sit')
    const going = up.update(dt); this.rig = up.rigState(); if (!going) { MOV_mercy(h); handsEvent('risen', { h, how: 'hand' }); } return going;
  } });
}
/** a captured clip that is on him lets go at once: what follows begins with him as he was seen a step ago (96-hero-clips.js) */
function HFL_bare(h) { if (h.HCL) { h.HCL = null; if (h.rig) h.rig.mocap = null; } if (h.rig && h.rig.mocapW) h.rig.mocapW = 0; }

/* ---------- slain ---------- */
/** how he dies of hit, st: what ailed him (killUnit); hit.lies: as another copy says it (98-net.js). Sends him on his way too */
function heroDiesBy(h, hit = {}, st = {}) {
  if (MOV.off) { h.lies = null; return; } MOV.applied = true; HFL_bare(h); const said = h.lies && !h.lies.t ? h.lies : null, pair = h.act && h.act.rig && h.act.rig.paired, el = hit.el || 'phys', L0 = h.lies = said || (pair ? { paired: pair } : {});
  if (Array.isArray(hit.lies)) { foeLiesPut(h, hit.lies, true); HFL_sent(h, h.lies, h.lies.thrown); return; }
  const aimed = !!hit.src || hit.ang !== undefined, from = L0.from = aimed ? foeFrom(h, hit) : 0; L0.el = el; if (aimed) h.hitA = h.facing + from; if (!(L0.paired || L0.dieBy || L0.lie)) { L0.dieBy = FAL_word(hit, st || {}, from, 1); L0.ice = L0.dieBy === 'stiff'; L0.char = el === 'fire'; }
  HFL_sent(h, L0, aimed && (L0.dieBy === 'blown' || (L0.dieBy === E.lieBy(from) && ((hit.kb || 0) >= 200 || hit.knockdown || !!(hit.src && hit.src.boss) || (hit.dmg || hit.amount || 0) >= h.maxHp * .5))));
}
/** the way the blow sends him as he dies of it (big: off his feet), the same on every copy */
function HFL_sent(h, L0, big) {
  L0.t = 0; L0.lay = undefined; L0.thrown = false; if (h.z > 1) return; const v = big ? 92 : L0.dieBy && L0.dieBy === E.lieBy(L0.from) ? 46 : 0, a = h.facing + L0.from + Math.PI; h.vx = Math.cos(a) * v; h.vy = Math.sin(a) * v;   // (slain in the air he comes down as he was going)
  if (big && !HFL_wet(h) && MOV_hop(h) > 0) { h.z = Math.max(h.z || 0, .5); h.vz = L0.dieBy === 'blown' ? 118 : 134; L0.thrown = true; }   // (half a second of flight: he turns over in it. Not toward a wall he would clear)
}
/** one step of him slain: where it takes him, and the words his body is told (null: with the moves off he dies as he did) */
function heroLies(h, dt) {
  const L0 = h.lies; if (!L0) return null; const air = h.z > 0, v = Math.hypot(h.vx, h.vy); for (const e of h.rig.events || []) if (e.type === 'beat') { if (e.beat === 'lies' && L0.lay === undefined) L0.lay = h.deadT; else if (e.beat === 'lands' && !L0.fell) { L0.fell = true; if (!L0.thrown) { sfxBody(h, { hard: .5 }); P.dust(h.x, h.y, 0, 4, { speed: 34 }); } } }
  if (L0.t === 0 && L0.thrown && L0.dieBy !== 'blown') { const g = 520 * TUNE.gravity, T = (h.vz + Math.sqrt(Math.max(0, h.vz * h.vz + 2 * g * h.z))) / g; if (T >= .42) { L0.T = T; L0.over = FAL.other[L0.dieBy]; } }
  if (v > 0) {
    const at = v > 80 && L0.wall === undefined && !L0.ice && !L0.paired ? FAL_wall(h, h.vx / v, h.vy / v) : null;
    if (at) { L0.wall = 0; L0.from = 0; h.facing = at.ang + Math.PI; h.x = at.x; h.y = at.y; h.vx = h.vy = 0; h.vz = Math.min(0, h.vz || 0); sfxBody(h, { into: 'wall', hard: .8 }); shake(3); P.dust(h.x + Math.cos(at.ang) * 4, h.y + Math.sin(at.ang) * 4, 12, 7, { speed: 34 }); }
    else { h.x += h.vx * dt; h.y += h.vy * dt; collideUnit(h); if (!air) { const k = Math.max(0, v - 420 * dt) / v; h.vx *= k; h.vy *= k; } }
  }
  heroDies(h, dt); if (L0.wall !== undefined) L0.wall += dt; const s = FAL_words(L0, air); if (L0.lay === undefined && (L0.wall > .9 || (!(h.rig instanceof E.Humanoid) && L0.t > (L0.T || 0) + 1.3))) L0.lay = h.deadT; return s;   // (sat at a wall's foot; and a body of its own tells no beats)
}
/** what is seen on him as he dies, on every screen: what a foe shows (FAL_dies), and Codex's pages, that go up out of the book as it falls open */
function heroDies(h, dt) {
  const L0 = h.lies; if (!L0 || MOV_drowned(h)) return; FAL_dies(h, L0, dt); if (h.character === 'codex' && L0.dieBy !== 'stiff' && L0.t < .75) { const n = L0.dieBy === 'blown' ? 34 : L0.dieBy === 'knees' ? 6 : 20; if (Math.random() < dt * n) HFL_page(h, L0.char); } L0.t += dt;
}
/** one page of the book goes: up, over and over, and down to lie on the floor a while (burnt: it is out before it lands) */
function HFL_page(h, burnt) {
  const a = Math.random() * TAU, v = 14 + Math.random() * 30, w = 5 + Math.random() * 5, at = Math.random() * TAU; let x = h.x + Math.cos(a) * 5, y = h.y + Math.sin(a) * 5, z = (h.z || 0) + 8 + Math.random() * 10, vx = Math.cos(a) * v, vy = Math.sin(a) * v, vz = 62 + Math.random() * 46, t = 0, yaw = a, down = false; const life = burnt ? .5 + Math.random() * .5 : 3.4 + Math.random() * 1.4;
  FX.visual(life, (r, u) => {
    const k = down ? 1 : Math.cos(t * w + at), n = Math.cos(yaw), m = Math.sin(yaw), al = clamp((1 - u) * 5, 0, 1); r.queue(x, y, z, g => { const p = (i, j) => r.w(x + n * i - m * j * .8, y + m * i + n * j * .8, z + (down ? 0 : j * .8 * Math.sin(t * w + at))), c = burnt && u > .4 ? '#6a4a34' : k < 0 ? '#c9b78e' : '#fff0c9'; px.blend(g, al, 'normal', () => { px.poly(g, [p(-1.9, -2.4), p(1.9, -2.4), p(1.9, 2.4), p(-1.9, 2.4)], c); if (!burnt && k > .2) { const A = p(-1, -1), B = p(1, -1), C = p(-1, .6), D = p(1, .6); px.line(g, A[0], A[1], B[0], B[1], '#8a7650'); px.line(g, C[0], C[1], D[0], D[1], '#8a7650'); } }); }, { bias: down ? -1 : 0 });
    if (burnt) L.add(x, y, z, 14, .5 * al, { color: '#ff9a3a' });
  }, (f, dt) => { if (down) return; t += dt; vz = Math.max(-17, vz - 190 * dt); vx *= Math.exp(-2.2 * dt); vy *= Math.exp(-2.2 * dt); x += (vx + Math.cos(t * w * .5 + at) * 13) * dt; y += (vy + Math.sin(t * w * .5 + at) * 13) * dt; z += vz * dt; yaw += dt * 2.2; if (burnt && Math.random() < dt * 14) P.fire(x, y, z, 1, { size: 1, speed: 4 }); if (z <= .3) { z = .3; down = true; } });
}
netFile({ alone: { HFL_page: true } });   // (every copy sees its own pages go: heroDies)
/** is he in deep water now (then he lies in it: MOV_drowned) */
const HFL_wet = h => !!MOV_drowned(Object.assign(Object.create(h), { dead: true }));
/** a figure's side that is under it, read off its joints: 'back', 'face', 'left', 'right', or 'seat' where its trunk is upright */
function HFL_side(rig) {
  const V = E.V3, J = rig.J, up = V.norm(V.sub(J.shC, J.hipC)), right = V.norm(V.sub(J.shR, J.shL)); if (up[2] > .62) return 'seat'; const n = right[0] * up[1] - right[1] * up[0]; return n > .5 ? 'back' : n < -.5 ? 'face' : right[2] < 0 ? 'right' : 'left';
}
const HFL_AS = { burnt: 'face', knees: 'left', heap: 'face', stiff: 'back', wall: 'seat', blown: 'back' };   // (a body of its own, by the word it died by)
function heroLay(h) { const L0 = h.lies; if (!L0 || !h.rig || !h.rig.J) return 'back'; if (L0.wall !== undefined) return 'seat'; return h.rig instanceof E.Humanoid ? HFL_side(h.rig) : L0.T ? L0.over : L0.lie || HFL_AS[L0.dieBy] || L0.dieBy || 'back'; }
/** he gets up where he lies, from that side of him; a step, a roll, a blow of his own takes his body back at once */
function heroUp(h, lie = 'back') {
  const up = new E.Action('getUp', { body: h, speed: 1.2, lie }); startAction(h, { name: 'gets_up', free: true, cancel: true, moveK: 1, rig: up.rigState(), update(dt) { const on = up.update(dt); this.rig = up.rigState(); if (!on) handsEvent('risen', { h, how: 'hand' }); return on; } });
}
/** how he is drawn as he lies slain: darkened by what slew him ([colour, how far]), or null */
function heroCharred(h) { const L0 = h.dead && h.lies; return !L0 ? null : L0.char ? ['#1c100c', .5 * clamp(L0.t / 1.1, 0, 1)] : L0.ice ? ['#c4eeff', .42] : null; }
{ const base = reviveHero; reviveHero = function (h) { const lie = h && h.dead && h.lies ? heroLay(h) : null; base(h); if (h) { h.lies = null; h.HFL_up = lie; } }; }   // (he gets up on his next step, unless he drops in from above or a friend raises him)
/** the first step after he is revived (updateHero) */
function heroRises(h) { const lie = h.HFL_up; if (!lie) return; h.HFL_up = null; if (!h.act && !((h.z || 0) > 1) && !MOV.off) heroUp(h, lie); }
// the panel stops the world: it waits until he lies
{ const base = deathPanelDue; deathPanelDue = h => base(h) && !(h.lies && h.lies.lay === undefined && h.deadT < 3.4); }

/* ---------- struck, and still on his feet ---------- */
/** does he keep his front where it is as he is struck, so that the blow shows from its own side (with the moves off he turns to it) */
function heroFronts(h) { if (MOV.off || h.hitA === undefined) return false; MOV.applied = true; return true; }
/** the side a blow came from and its weight, while he flinches: a scratch turns his shoulder, a heavy one throws his trunk over (rs: what his body is told) */
function heroStruck(h, rs) { if (MOV.off || !rs.hurt || (h.act && h.act.rig) || h.hitA === undefined) return; MOV.applied = true; rs.hitFrom = E.angDiff(h.facing, h.hitA); rs.hitK = clamp((h.hitN || .4) * clamp(h.hitT / .3, 0, 1), .05, 1); }

/** in the gallery: he dies so, lies there, and gets up again from the side that is under him */
const HFL_show = (by, lie, more) => t => { const u = t % 4.2; return u < .4 ? {} : u < 2.9 ? Object.assign({ pose: 'die', dieBy: by, hitFrom: 0, hurt: u < .5, expr: 'wince' }, more && more(u - .4)) : u < 3.9 ? { getUp: clamp(u - 2.9, .001, 1), lie } : {}; };
/* ---------- the deaths of the bodies of their own ----------
 * Codex is a book: struck down it falls open on its back and its pages go up out of it; Dan is a beast: his legs fold. By t, the seconds since the word came; the Wanderer has the engine's (section 25) */
/** is it dying by this word, and not in the air over it or at a wall yet */
const HFL_by = by => s => (s.pose === 'die' && s.dieBy === by && !s.tumble && !s.splat ? 1 : 0);
/** a row for one of the words: codex and dan are keys along the seconds, or (t, s, rig) => a pose */
const HFL_row = (by, id, codex, dan, more) => def('moves', id, Object.assign({ when: HFL_by(by), entry: 'dieBy', gallery: HFL_show(by, by === 'back' || by === 'stiff' ? 'back' : by === 'knees' ? 'left' : 'face'), state: { pose: 'die', dieBy: by }, secs: 1.4, vs: { pose: 'die' }, instead: ['hurt', 'down'], gives: 'arms', rate: [18, 5], rank: 11, like: { pose: 'die' },
  codex: (x, t, s, rig, m) => HFL_pose(codex, t, s, rig, m), dan: (x, t, s, rig, m) => HFL_pose(dan, t, s, rig, m) }, more));
/** its pose t seconds in; a body that lay there already when it was slain (or has come down out of a tumble) is at the end of it at once */
function HFL_pose(P, t, s, rig, m) { if (m.from === undefined) m.from = rig.J.hipC[2] < 8 ? 1.2 : 0; return typeof P === 'function' ? P(t + m.from, s, rig) : rowAt(P, t + m.from); }
const HFL_Q = { quick: 4, gripL: .3, gripR: .3, look: 0, cock: 0 }, HFL_in = E.ease.inQuad, HFL_out = E.ease.outQuad;
// struck down from in front: thrown open, its pages burst up out of it, and it drops on its back, open; Dan goes back on his haunches, his legs fold, and he is down over them on his side
const HFL_CX_BACK = { ...HFL_Q, z: 4.4, at: [-5, 0], tilt: [-1.55, .08], shut: -.12, wide: .2, L: [6, 14, 1.3], R: [-1, 15, 1.3], quill: [.9, .42, .02], palm: [.95, -.2, -.05], mask: [0, 0, 0], nod: -1.2, look: .8, cock: .5, halo: [.5, 0, -1.5], leaves: [9, 0, -12], shed: 1, dark: 1 };
HFL_row('back', 'die_back', [[0, { ...HFL_Q, z: 21, at: [-2, 0], tilt: [-.45, .1], shut: -.3, wide: .5, L: [-2, 13, 27], R: [-2, 13, 23], quill: [-.2, .5, .8], palm: [-.2, -.7, .6], gripL: 0, mask: [1, 0, 0], nod: -.4, cock: .2, halo: [3, 9, .5], leaves: [6, 8, 3], shed: 0, dark: 0 }],
  [.3, { ...HFL_Q, z: 22.5, at: [-4, 0], tilt: [-.3, .2], shut: -.42, wide: .9, L: [-3, 15, 27], R: [-3, 15, 21], quill: [-.3, .7, .6], palm: [-.2, -.8, .5], gripL: 0, mask: [1.5, 0, 1], nod: -.7, cock: .4, halo: [5, 5, 1], leaves: [13, 7, 9], shed: 0, dark: 0 }, HFL_out],
  [.6, { ...HFL_CX_BACK, tilt: [-1.45, .2], L: [2, 15, 6], R: [-4, 15, 5], leaves: [13, 3, 2], shed: .2, dark: .7 }, HFL_in], [.7, { ...HFL_CX_BACK, z: 7, tilt: [-1.35, .12], L: [4, 14, 2], leaves: [12, 1, -4], shed: .6 }, HFL_out], [.86, HFL_CX_BACK, HFL_in]],
  [[0, { z: 14.5, at: [-3, 0], tilt: [-.15, .1], turn: 0, roll: 0, armL: [-1, 8, 6, 50, 80], armR: [-1, 8, 4, 40, 80], footL: [1, 6, 0], footR: [1, 6, 0], heel: 20, knees: [.6, 1, .3], nod: -.9, look: .1, jaw: 1, tail: [4, 0, 0], dark: 0 }],
    [.28, { z: 9, at: [-5, 0], tilt: [.1, .15], turn: 0, roll: 0, armL: [0, 8, 2, 20, 80], armR: [1, 8, 0, 10, 80], footL: [4, 6.5, 0], footR: [4, 6.5, 0], heel: 16, knees: [.5, 1, .3], nod: -.6, look: .2, jaw: 1, tail: [1, 3, 0], dark: 0 }, HFL_out],
    [.58, { z: 5, at: [-3, 1], tilt: [.7, .5], turn: .15, roll: .3, armL: [5, 5, -3, -25, 30], armR: [4, 7, -4, -30, 30], footL: [5, 5, 1], footR: [2, 7, 0], heel: 40, knees: [.6, .8, .2], nod: .2, look: 0, jaw: .8, tail: [0, 5, 0], dark: .3 }, HFL_in],
    [.8, { z: 4.4, at: [-2, 2], tilt: [.75, .1], turn: .2, roll: 1.2, armL: [6, 1, -3, -28, -10], armR: [7, 0, -3, -8, -4], footL: [5, 3.4, 3], footR: [-2, 3, 1], heel: 60, knees: [1, 0, .2], nod: .5, look: -.2, jaw: .5, tail: [2, 6, 0], dark: .8 }, HFL_in],
    [1, { z: 4.2, at: [-2, 2], tilt: [.62, 0], turn: .2, roll: 1.36, armL: [6, -1, -4, -30, -20], armR: [7, -1, -3, -6, -4], footL: [5, 3, 3], footR: [-3, 2, 1], heel: 60, knees: [1, 0, .2], nod: .35, look: -.2, jaw: .35, tail: [3, 6, 0], dark: 1 }, HFL_out]]);
// burnt: it claps itself shut on the flames, again and again, and falls shut on its face; Dan beats at them with both arms, rears, and is down with his legs drawn up under him
HFL_row('burnt', 'die_burnt', (t, s, rig) => { const k = Math.sin(t * 24), n = Math.sin(t * 11), u = clamp((t - .62) / .42, 0, 1), d = u * u, b = t > 1.04 ? Math.max(0, Math.sin((t - 1.04) * 16)) * Math.exp(-(t - 1.04) * 9) : 0, h = 1 - clamp((t - .5) / .3, 0, 1);
  return { quick: 3, z: 19 - 13.6 * d + 5 * b, at: [3 * d, 0], tilt: [.15 + 1.4 * d - .2 * b, .2 * n * h], turn: .4 * n * h, shut: Math.min(1, .5 + .5 * k * h + .5 * (1 - h)), wide: 0, L: [6.5 + 3 * d, 5 + 4 * Math.max(0, k) * h, 25 - 24 * d], R: [6.5 - 4 * d, 5 + 4 * Math.max(0, -k) * h + 4 * d, 24 - 23 * d], quill: [.2 - .6 * d, .5 + .3 * d, .8 * (1 - d) + .03], palm: [.4, .5, .7 * (1 - d) - .05], gripL: .2, gripR: .3, nod: -.35 + .8 * d, look: .5 * n * h, cock: .25 * n * h + .3 * d, mask: [-.5 * d, 1.2 * d, .5 - 1.5 * d], halo: [1 - .6 * d, 7 * h, .2 * n * h - 1.5 * d], leaves: [4 + 5 * h, 9 * h, 5 * h - 6 * d], shed: d > .8 ? 1 : 0, dark: d, shake: .25 * h }; },
  (t, s, rig) => { const k = Math.sin(t * 22), n = Math.sin(t * 10), L = .5 + .5 * k, R = 1 - L, u = clamp((t - .6) / .45, 0, 1), d = u * u, h = 1 - clamp((t - .5) / .25, 0, 1), up = clamp((t - .34) / .2, 0, 1) * (1 - d), a = q => [3 + 2 * q, 6.5 - 5 * q, 6 - 6 * q, 70 - 40 * q, 60 - 110 * q];
    return { ...rowMix({ armL: a(R), armR: a(L) }, { armL: [4, 5.5, -3, -6, 30], armR: [6, 5, -3.4, -8, 8] }, d), z: 13.5 + 2 * up - 10 * d, at: [2 * d, 0], tilt: [.35 - .45 * up + 1.1 * d, .22 * n * h], turn: .4 * n * h, feet: [-2 * d + .5, 5.5 - 1.4 * d, 0], heel: 33 + 45 * d, knees: [.8, .7 - .3 * d, .2], nod: -.6 - .3 * up + 1 * d, look: .6 * n * h + .4 * d, jaw: 1 - .7 * d, tail: [4 * (1 - d), 4 * n * h + 5 * d, 1.2 * h], dark: d > .7 ? 1 : 0, shake: .2 * h }; });
// worn away (venom, void, a wound that bleeds): it closes, slowly, its hands folded on the cover, sinks and tips over, shut: the book is at its end; Dan goes down on one leg, on the other, and lays his head on his arms, his tail about him
HFL_row('knees', 'die_worn', [[0, { ...HFL_Q, quick: 1.4, z: 18, at: [0, 0], tilt: [.2, .05], shut: .15, wide: 0, L: [6, 5, 17], R: [6, 6, 15], quill: [.3, .4, -.6], palm: [.2, .7, -.3], mask: [1, 0, -1], nod: .5, cock: .15, halo: [0, .4, .3], leaves: [2, 1.5, -3], shed: 0, dark: 0 }],
  [.35, { ...HFL_Q, quick: 1.4, z: 13, at: [1, 0], tilt: [.32, -.1], shut: .45, wide: 0, L: [7, 3, 15], R: [7, 3.5, 13], quill: [.2, -.2, -.8], palm: [.2, .8, -.2], mask: [1, 0, -2], nod: .75, cock: -.2, halo: [-1, .2, .5], leaves: [1, .8, -7], shed: 0, dark: .1 }],
  [.8, { ...HFL_Q, quick: 1.4, z: 8.6, at: [1, 0], tilt: [.12, .1], shut: .97, wide: 0, L: [6.5, 2, 9], R: [6.5, 1, 8], quill: [.1, -.7, -.5], palm: [.1, .9, -.2], mask: [1.5, 0, -4], nod: .95, cock: .1, halo: [-2, .1, .2], leaves: [0, .3, -12], shed: .5, dark: .5 }, E.ease.inOut],
  [1.02, { ...HFL_Q, quick: 1.4, z: 8.2, at: [1, .5], tilt: [.1, .3], shut: 1, wide: 0, L: [7, 0, 7], R: [6.5, 4, 6], quill: [.4, -.7, -.3], palm: [.4, .8, -.2], mask: [2, 1, -4], nod: 1, cock: .3, halo: [-2, .05, -.4], leaves: [1, .1, -13], shed: .9, dark: .8 }],
  [1.3, { ...HFL_Q, quick: 2.4, z: 4.4, at: [0, 3], tilt: [.1, 1.5], shut: 1, wide: 0, L: [7, -4, 1.4], R: [6, 14, 1.4], quill: [.9, .4, .03], palm: [.7, .7, -.05], mask: [1.5, 2, -1], nod: .3, look: -.2, cock: .2, halo: [-1, 0, -1.5], leaves: [3, 0, -13], shed: 1, dark: 1 }, HFL_in]],
  [[0, { z: 12, at: [0, 0], tilt: [.65, .05], turn: 0, armL: [4.5, 4.5, -8.2, -64, 26], armR: [4.5, 4.5, -8.2, -64, 26], footL: [0, 5, 0], footR: [0, 5, 0], heel: 38, knees: [.9, .5, .1], nod: .7, look: .1, jaw: .4, tail: [0, 0, .3], heave: .8, dark: 0 }],
    [.32, { z: 8.6, at: [0, -1], tilt: [.75, -.28], turn: 0, armL: [6, 4, -7.5, -52, 26], armR: [5, 5, -7, -55, 26], footL: [4, 5, 0], footR: [-6, 4.5, 0], heel: 50, knees: [.9, .5, .1], nod: .5, look: -.2, jaw: .6, tail: [-1, 2, 0], heave: 1, dark: 0 }, HFL_in],
    [.5, { z: 8.2, at: [0, -1], tilt: [.6, -.2], turn: 0, armL: [6, 4, -7.2, -50, 26], armR: [5, 5, -7, -52, 26], footL: [4, 5, 0], footR: [-6, 4.5, 0], heel: 50, knees: [.9, .5, .1], nod: -.15, look: -.3, jaw: .8, tail: [-1, 3, 0], heave: 1, dark: 0 }],
    [.85, { z: 5, at: [1, 0], tilt: [1.15, 0], turn: 0, armL: [8, 1.5, -5, -20, -40], armR: [7.5, 2.5, -5.6, -22, -46], footL: [-5, 5, 0], footR: [-5, 5, 0], heel: 70, knees: [.8, .6, .1], nod: .35, look: 0, jaw: .35, tail: [-1, 6, 0], heave: .5, dark: .4 }, HFL_in],
    [1.2, { z: 4.2, at: [1.5, 0], tilt: [1.32, .06], turn: .12, armL: [8.4, .5, -4.4, -6, -52], armR: [7.8, 1.5, -5, -8, -58], footL: [-5.5, 4.6, 0], footR: [-5.5, 4.6, 0], heel: 80, knees: [.8, .5, .1], nod: .5, look: .5, jaw: .15, tail: [-1, 9, 0], heave: 0, dark: 1 }, HFL_out]]);
// frozen: as it was, not a leaf stirring, over like a slab; Dan the same, his legs stiff under him
HFL_row('stiff', 'die_stiff', (t, s, rig) => { const v = Math.sin(s.hitFrom || 0) > .5 ? -1 : 1, u = clamp((t - .34) / .4, 0, 1), d = u * u, b = t > .74 ? Math.max(0, Math.sin((t - .74) * 17)) * Math.exp(-(t - .74) * 10) : 0, q = t < .34 ? .35 * Math.sin(t * 74) * t : 0;
  return { quick: 6, z: 20 - 15.6 * d + 3 * b, at: [q - 2 * d, 0], tilt: [-1.5 * d + .22 * b, .1 * d * v], turn: 0, shut: .12, wide: 0, L: [4 - 8 * d, 9.5, 20 - 14 * d], R: [5 - 8 * d, 9.5, 20 - 13 * d], quill: [.5 - .4 * d, .2, .8], palm: [.7 - .6 * d, 0, .5], gripL: .4, gripR: .8, nod: -.1 - 1.2 * d, look: 0, cock: .1, mask: [0, 0, 0], halo: [0, 0, -1.4 * d], leaves: [0, 0, -9 * d], shed: 0, dark: 1 }; },
  (t, s, rig) => { const v = Math.sin(s.hitFrom || 0) > .5 ? -1 : 1, u = clamp((t - .34) / .46, 0, 1), d = u * u, b = t > .8 ? Math.max(0, Math.sin((t - .8) * 17)) * Math.exp(-(t - .8) * 10) : 0, q = t < .34 ? .4 * Math.sin(t * 74) * t : 0;
    const P = { z: 13.2 - 7.4 * d + 2 * b, at: [q, 5 * d], tilt: [.42, 0], roll: 1.5 * d - .16 * b, armL: [3.4, 5.5, -5, -40, 40], armR: [5, 5, -3.5, -24, 36], footL: [2, 4.8, 0], footR: [-1.5, 4.8, 0], heel: 33, knees: [.9, .4, 0], nod: -.05, look: 0, jaw: .5, tail: [0, 1, 0], dark: 1 }; return v < 0 ? rowOver(P) : P; });
// struck by lightning: it is thrown open, every page on end; then what held it together is gone, and it drops in a heap: the folio, the hands, the mask on top. Dan's legs go from under him
/** the jolt: every joint out and in again, seven times a second (held out, where the player asks for less motion) */
const HFL_jolt = t => (game.reduceMotion ? .5 : .5 + .5 * clamp(1.7 * Math.sin(t * 42), -1, 1)), HFL_joltC = t => { const j = HFL_jolt(t), q = j * 2 - 1; return { ...HFL_Q, quick: 6, z: 21 + 1.5 * j, at: [0, 0], tilt: [-.3 + .25 * j, .22 * q], shut: -.38, wide: 1.1 - .3 * j, L: [2 + 3 * j, 15 - 2 * j, 28 - 6 * j], R: [4 - 3 * j, 15 - 3 * j, 21 + 8 * j], quill: [.2, .4 * q, 1], palm: [.1, -.8, .8], gripL: 0, gripR: .4, mask: [-1.5, 1.2 * q, 1.5], nod: -.45, cock: .3 * q, halo: [3.5 - 2 * j, 14, .4 * q], leaves: [7 - 5 * j, 9, 3], shed: 0, dark: 0, shake: .35 }; },
  HFL_joltD = t => { const j = HFL_jolt(t), q = j * 2 - 1, f = [.5 - 1.5 * j, 7.5, 0]; return { z: 15.5 - 1.5 * j, at: [0, 0], tilt: [-.1 + .3 * j, .2 * q], turn: .25 * q, armL: [1, 9, 5 - 4 * j, 52 - 28 * j, 75], armR: [1, 9, 1 + 4 * j, 24 + 28 * j, 75], footL: f, footR: f, heel: 20, knees: [1, .3, 0], nod: -.75 + .3 * j, look: .35 * q, jaw: .9, tail: [9, 3 * q, 1], dark: 0, shake: .35 }; };
const HFL_dropC = [[.3, HFL_joltC(.3)], [.38, { ...HFL_Q, quick: 6, z: 21, at: [0, 0], tilt: [0, 0], shut: -.2, wide: .5, L: [3, 12, 22], R: [3, 12, 20], quill: [.2, .2, .9], palm: [.2, -.4, .8], mask: [0, 0, 1], nod: 0, halo: [2, 3, 0], leaves: [6, 3, 6], shed: 0, dark: 1, shake: 0 }], [.55, { ...HFL_Q, quick: 6, z: 7, at: [0, 0], tilt: [.3, .2], shut: .1, wide: .3, L: [4, 9, 2], R: [2, 10, 2], quill: [.8, .5, .1], palm: [.8, -.2, -.1], mask: [0, 1, -3], nod: .5, cock: .5, halo: [1, 0, -.9], leaves: [5, 1, -4], shed: .3, dark: 1, shake: 0 }, HFL_in],
    [.63, { ...HFL_Q, quick: 5, z: 8, at: [0, 0], tilt: [.5, .3], shut: .2, wide: .2, L: [5, 8, 1.6], R: [1, 10, 1.6], quill: [.8, .6, .05], palm: [.9, -.2, -.05], mask: [1, 2, -4], nod: .7, cock: .7, halo: [1, 0, -1.3], leaves: [6, .4, -8], shed: .7, dark: 1, shake: 0 }], [.85, { ...HFL_Q, quick: 5, z: 5.4, at: [1, 0], tilt: [1.2, .3], shut: .3, wide: .1, L: [8, 8, 1.3], R: [-2, 10, 1.3], quill: [-.5, .85, .03], palm: [.9, -.4, -.05], mask: [2, 3, -2], nod: .8, look: .3, cock: .9, halo: [.6, 0, -1.5], leaves: [7, 0, -12], shed: 1, dark: 1, shake: 0 }, HFL_in]],
  HFL_dropD = [[.3, HFL_joltD(.3)], [.38, { z: 14.5, at: [0, 0], tilt: [.2, 0], turn: 0, armL: [2, 8, 2, 20, 70], armR: [2, 8, 2, 20, 70], footL: [0, 6, 0], footR: [0, 6, 0], heel: 33, knees: [1, .3, 0], nod: 0, look: 0, jaw: .8, tail: [4, 0, 0], dark: 1, shake: 0 }], [.56, { z: 5, at: [-1, 0], tilt: [.5, .1], turn: 0, armL: [2, 8.5, 1, 14, 70], armR: [2, 8.5, 1, 14, 70], footL: [3, 8, 0], footR: [3, 8, 0], heel: 14, knees: [.2, 1, .2], nod: .9, look: .3, jaw: .6, tail: [3, 2, 0], dark: 1, shake: 0 }, HFL_in],
    [.64, { z: 6, at: [-1, 0], tilt: [.7, .1], turn: 0, armL: [3, 8, -3, -14, 60], armR: [3, 8, -3, -14, 60], footL: [3, 8, 0], footR: [3, 8, 0], heel: 14, knees: [.2, 1, .2], nod: 1, look: .4, jaw: .5, tail: [1, 3, 0], dark: 1, shake: 0 }], [.88, { z: 3.6, at: [0, 0], tilt: [1.36, .12], turn: .1, armL: [7, 6, -2.4, -4, 60], armR: [3, 8, -2.6, -5, 80], footL: [2, 8.4, 0], footR: [2, 8.4, 0], heel: 12, knees: [.1, 1, .1], nod: .6, look: .9, jaw: .3, tail: [0, 5, 0], dark: 1, shake: 0 }, HFL_in]];
HFL_row('heap', 'die_heap', t => (t < .3 ? HFL_joltC(t) : rowAt(HFL_dropC, t)), t => (t < .3 ? HFL_joltD(t) : rowAt(HFL_dropD, t)));
// blown away: it turns over and over about its own length for as long as it is moved, and comes to rest on its back or its face
const HFL_blown = (t, s, rig, m) => { const v = Math.hypot((rig.x || 0) - (m.x === undefined ? rig.x || 0 : m.x), (rig.y || 0) - (m.y === undefined ? rig.y || 0 : m.y)); m.x = rig.x; m.y = rig.y; const dt = Math.max(0, t - (m.t || 0)); m.t = t; const air = !!(s.air || s.z > 1); if (m.a === undefined) { m.a = 0; m.way = Math.sin(s.hitFrom || .4) >= 0 ? 1 : -1; }
  if (air || v > .06) m.a += air ? dt * 11 : v / 5; else if (m.end === undefined) { m.end = Math.ceil(m.a / Math.PI - .15) * Math.PI; } if (m.end !== undefined) m.a = approach(m.a, m.end, dt * 9); m.k = air ? 1 : approach(m.k === undefined ? 1 : m.k, m.end !== undefined ? 0 : .6, dt * 4); return m.a * m.way; };
HFL_row('blown', 'die_blown', null, null, { gallery: HFL_show('blown', 'back', t => { const z = 118 * t - 260 * t * t; return z > 0 ? { z, air: true, hurt: true } : null; }),
  codex(x, t, s, rig, m) { const a = HFL_blown(t, s, rig, m), k = m.k, c = Math.cos(a), b = Math.abs(Math.sin(t * 13)); return { quick: 5, z: 5.2 + 9 * k * (s.air ? 1 : .35) + 3 * Math.abs(Math.sin(a)) * (s.air ? 0 : 1), at: [0, 0], tilt: [-1.5 * (c >= 0 ? 1 : -1) * (.75 + .25 * Math.abs(c)), 1.2 * Math.sin(a)], shut: -.35 * k + .25 * b * k, wide: .9 * k + .1, L: [3 - 4 * k, 14, 1.4 + 9 * k + 4 * c * k], R: [-2 - 2 * k, 14, 1.4 + 9 * k - 4 * c * k], quill: [.6, .7, .3 * k], palm: [.6, -.6, .3 * k], gripL: 0, gripR: .3, nod: -.6 * c, look: .4, cock: .5, mask: [2 * k, 2 * Math.sin(a) * k, 1], halo: [4 * k, 8 * k, a * k - 1.5 * (1 - k)], leaves: [13 * k + 3, 9 * k, 6 * k - 10 * (1 - k)], shed: k < .3 ? 1 : 0, dark: k < .5 ? 1 : 0 }; },
  dan(x, t, s, rig, m) { const a = HFL_blown(t, s, rig, m), k = m.k, w = .5 + .5 * Math.sin(t * 17); return { z: 5 + 7 * k * (s.air ? 1 : .35), at: [0, 0], tilt: [1.15, 0], roll: a, turn: .2 * Math.sin(a) * k, armL: [3 + 2 * w * k, 7.5, 2 * k - 2, 10 * k - 10, 60], armR: [3 - 2 * w * k, 7.5, 2 * k - 2, 14 * k - 12, 70], footL: [-6 + 5 * w * k, 6, 1 + 3 * k], footR: [-6 - 4 * w * k, 6, 1 + 3 * k], heel: 60, knees: [.6, .7, .2], nod: .4 - .8 * k, look: .4 * Math.sin(a) * k, jaw: .3 + .6 * k, tail: [6 * k, 5 * Math.sin(a), k], dark: k < .5 ? 1 : 0 }; } });
// (to the face or a side, thrown over, down a wall: as when they are only laid flat, for good: lie_face, lie_side, tumble, splat, 24a-stand-ins.js)
/* ---------- and up again ---------- */
/** the get-up as the engine's action tells it: how many of its beats are behind it (lie, sit, kneel, stand: 0 to 4), from however it lies */
const HFL_up = s => (s.getUp > 0 ? 4 * s.getUp : s.act === 'getUp' && s.lie !== undefined && s.actN ? Math.max(.001, s.actN % 1e6) : 0);
/** how a body of key lies, as its rows have it: 'back', 'face', 'left', 'right', 'seat' */
const HFL_lies = (key, lie) => { const M = REG.moves; return lie === 'face' ? M.lie_face[key] : lie === 'right' ? M.lie_side[key] : lie === 'left' ? rowOver(M.lie_side[key]) : lie === 'seat' ? M.splat[key](1) : key === 'codex' ? HFL_CX_BACK : M.lie_face[key]; };
// Codex pushes itself off the floor by its hands, onto its spine, and beats its covers once, like wings: up, its pages whirled in after it. Dan plants his scythes, gets his feet under him and heaves himself up between them
def('moves', 'get_up_by', { when: HFL_up, entry: 'getUp', state: { act: 'getUp', actN: 1000001.5, down: .5, lie: 'face' }, secs: .2, vs: { down: 1, lie: 'face' }, gallery: t => { const u = t % 3, lie = ['back', 'face', 'left', 'right'][Math.floor(t / 3) % 4]; return u < .2 ? {} : u < 1.5 ? { down: 1, lie } : u < 2.5 ? { getUp: clamp(u - 1.5, .001, 1), lie } : {}; }, instead: ['down', 'pose', 'sit', 'hurt'], gives: 'arms', much: x => clamp(4 - x, 0, 1), rate: [30, 9], rank: 9.5, like: { pose: 'kneel' },
  codex(x, t, s) { const F = HFL_lies('codex', s.lie), k = (F.tilt[0] || 0) * .45, n = (F.tilt[1] || 0) * .4;
    return rowAt([[0, F], [1, { ...HFL_Q, quick: 3, z: 8.6, at: [0, 0], tilt: [k, n], turn: 0, shut: .5, wide: 0, L: [5, 10, 1.6], R: [4, 10, 1.6], quill: [.8, .5, .1], palm: [.7, -.3, -.6], gripL: .1, mask: [0, 0, -2], nod: .5, halo: [0, 2, 0], leaves: [2, 2, -6], shed: .4, dark: .3 }, E.ease.inOut],
      [2, { ...HFL_Q, quick: 4, z: 13.5, at: [0, 0], tilt: [k * .3 + .1, 0], turn: 0, shut: -.38, wide: .8, L: [1, 15, 7], R: [1, 15, 7], quill: [.3, .9, .2], palm: [.1, -.9, -.2], gripL: 0, mask: [0, 0, 0], nod: .1, halo: [2, 5, 0], leaves: [9, 8, 1], shed: 0, dark: 0 }, HFL_out],
      [3, { ...HFL_Q, quick: 4, z: 22, at: [0, 0], tilt: [-.05, 0], turn: 0, shut: .4, wide: 0, L: [5, 9, 15], R: [5, 9, 15], quill: [.5, .2, .7], palm: [.8, 0, -.4], mask: [0, 0, .5], nod: -.1, halo: [1, 4, 0], leaves: [2, 6, 3], shed: 0, dark: 0 }, E.ease.inOut]], x); },
  dan(x, t, s) { const F = HFL_lies('dan', s.lie), r = F.roll || 0, g = [6.5, 5.5, -7.8, -66, 24];
    return rowAt([[0, Object.assign({ roll: 0, turn: 0, at: [0, 0], knees: [.8, .6, .1], heel: 60 }, F)], [1, { z: 6, at: [1, 0], tilt: [1.05, 0], turn: 0, roll: r * .3, armL: g, armR: g, feet: [0, 5.5, 0], footL: [0, 5.5, 0], footR: [0, 5.5, 0], heel: 60, knees: [.9, .5, .1], nod: -.2, look: .4, jaw: .4, tail: [1, 3, .4], dark: 0 }, E.ease.inOut],
      [2, { z: 9.5, at: [.5, 0], tilt: [.85, 0], turn: 0, roll: 0, armL: [5.5, 6, -8.4, -72, 22], armR: [5.5, 6, -8.4, -72, 22], feet: [0, 5, 0], footL: [2, 5, 0], footR: [-2, 5, 0], heel: 40, knees: [1, .4, 0], nod: -.5, look: -.5, jaw: .7, tail: [3, -3, .8], dark: 0 }],
      [3, { z: 13, at: [0, 0], tilt: [.42, 0], turn: 0, roll: 0, armL: [3, 5, -8, -70, 20], armR: [3, 5, -8, -70, 20], feet: [0, 4.6, 0], footL: [0, 4.6, 0], footR: [0, 4.6, 0], heel: 33, knees: [1, .2, 0], nod: -.2, look: .4, jaw: .3, tail: [1, 0, .4], dark: 0 }, E.ease.inOut]], x); } });
