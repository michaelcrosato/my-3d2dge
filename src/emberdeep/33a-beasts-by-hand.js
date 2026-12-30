/* =============================================================================
 * BEASTS BY HAND: whoever has no person's body, slimes, imp, bat, bloater, wisp, spiders, burrower and eye (BHD_is), is struck, laid flat, slain, finished, lifted and thrown as what it is (docs/HANDOFF-HANDS.md, B9; what a
 * person's body does: 30-foe-falls.js, by whose rules and in whose words all this goes). A four-legged one has its own part (34-fangs.js), a boss too (35a-boss-rides.js). With the moves off none of it.
 *
 * 1. WHAT THEIR BODIES CAN SAY  the words of a row of foeWears, or of an act's wear (30-foe-acts.js, 2), besides those there; 0 to 1 but where it says else. With none on, a body is drawn as it was, to the dot.
 *      blob     lean [x, y] over the ground, and it lags behind a change of pace and wobbles back by itself; roll (radians: turned over on the screen), turn (round its axis), flat (a cake of itself), sag, drape (over two hands), spiky,
 *               boil, out (its wings spread), limp, run (its feet, in the air), wane (smaller), pale (its own fire); eyes: 'shut', 'x', 'wince', 'wide', 'dizzy', 'sunk'; mouth: 'o'
 *      wisp     dim (nearly out), gut (it gutters), tear [x, y] (torn that way), star (lightning), wane, pale, lift (so far over its spot)
 *      crawler, worm, eye   their rigs' own (33-beasts.js); a worm's lay says where each of its segments is (BHD_topple, BHD_along0, BHD_column)
 *
 * 2. HOW ONE DIES  its m.lies says it in a person's words (beastDiesBy: dieBy, from, el, thrown, ice, char) and has a way of its own besides (way: BHD_way, by its kind and that): a row of BHD_WAYS, whose comment says what one can have. By the
 *    blow (BHD_how): a cut, a hole, from above, a great one or a blast, and by fire, frost, storm, or worn away. As a finisher leaves it (leaves: { crawler: 'pinned' }, 23a-finishers.js) or as it was thrown comes before that. It goes on by itself
 *    (beastLies), meets walls and floor (BHD_moves), falls where there is a void under it, and is one kept picture as soon as it is still (L0.still), darkened as the dead are, for TUNE.corpseTime; what ran out of it lies under it (BHD_goo).
 *      bloater       it bursts at the end of its way, whichever that is (boom: so many seconds; MON_burst, once): let go of it goes round the room like a balloon, a great blow has it off like a ball, in the ice it goes off even if the ice breaks first
 *      mire slime    a puddle at once, whatever slew it, till the last of it is slain: two spring out of it (MON_split, 31-monsters.js)
 *      in the ice    it stands as it was caught; struck again it is lumps of ice (BHD_lumps), and one caught in the air breaks where it comes down
 *
 * 3. STRUCK  beastFlinch: jelly leans the way of the blow, a spider is knocked over its feet, a worm's neck whips aside, a wisp streams, its face says so. A blow heavy for its weight lays it flat, by a person's rule, whatever flies too, and it gets
 *    up its own way (BHD_floorWear). A spider about to spring, crouched or reared, is off its balance: a blow with any weight in it has it over on its back (the act 'flipped'), and there his blows are worth TUNE.flipHit. (One that springs by
 *    itself lands on its feet: foeLands, 30-monsters-core.js)
 *
 * 4. SENT OFF LIKE A BALL  the act 'bowled': a bloater that swells, by any real shove, or by a boot before that, its fuse running: it bursts on whom it meets, or when that is out; an eye that is down, by any blow: through whoever is in its way,
 *    each once (TUNE.bowlHit), off walls, and it is up again where it comes to rest. Over a void it has its wings again. A blow on one that rolls sends it on
 *
 * 5. IN HIS HANDS, AND THROWN  what each wears as it reels, is had by him and flies (BHD_dress: the acts of 23-executions.js and 23b-throw.js). A bloater held up swells, has its ring for the last third of his grip, and at the end of that goes off
 *    in his hands (beastSwells). A thrown one does where it ends what is in it, TUNE.throwEnds of his blow (BHD_ENDS): a wisp and an imp go off, a slime sticks, silk holds; an eye rolls on, and is done for as it comes to rest (beastRolls)
 *
 * 6. A SHARED WORLD  a death's way travels with the going (foeLiesSay, by its number in BHD_IDS: a new way goes at the end), an act by its kind and how far it is; the rest each copy works out, with dice of its own that take none of the game's
 *    (BHD_dice), and what has to be the same everywhere from m.ph. A bloater's warning follows this copy's body (BHD_warn), one held shows how much grip is left (BHD_gripRing). What is the host's alone: what a burst, a throw's end and a roll do
 *
 * Tests: tools/hands/beasts.mjs, beasts-pressed.mjs, beasts-wire.mjs. Pictures: node tools/move-film.mjs beasts. Private names start with BHD_; beast... are what the other parts call.
 * ============================================================================= */
const BHD = {
  spring: 210, damp: 8.5,     // the jelly's crown: how stiff it stands up again, and how soon it is still
  lag: .05, most: .95         // how far it lags behind a change of pace (parts of its radius for a unit a second), and leans at the most
};
/** is foe m one of these: a body that is no person's and no beast's on four legs (34-fangs.js has those), and no boss's */
const BHD_BODIES = new Set(['blob', 'crawler', 'worm', 'eye', 'wisp']), BHD_is = m => !MOV.off && !!m.arch && BHD_BODIES.has(m.build) && !m.boss && !m.arch.bossBody;

/* ---------- 1. jelly: what E.Blob's ball is told besides ---------- */
const BHD_WORDS = { flat: [15, 5], sag: [7, 6], drape: [9, 12], spiky: [40, 14], boil: [9, 6], out: [12, 5], limp: [8, 8], run: [14, 8], wane: [30, 6], pale: [12, 6] };   // (how fast each comes and goes, by the second)
/** blob b of foe m gets its jelly: a crown that lags behind its foot, and the words above (foeWears' blob: lean [x, y], roll, flat, sag, drape, spiky, boil, out, limp, run, eyes, mouth). With none of them on it is drawn as it was, to the dot */
function BHD_jelly(m) {
  if (MOV.off) return; const b = m.blob, J = b.J = { x: 0, y: 0, vx: 0, vy: 0, px: 0, py: 0, roll: 0, turn: 0, eyes: null, mouth: null, on: false }, upd = b.update, draw = b.draw; for (const k in BHD_WORDS) J[k] = 0;
  b.update = function (dt, s = {}) {
    upd.call(this, dt, s); const L0 = s.lean || BHD_UP, K = BHD.spring, D = BHD.damp, ax = m.vx - J.px, ay = m.vy - J.py; J.px = m.vx; J.py = m.vy; if (Math.abs(ax) + Math.abs(ay) > 4) { J.vx -= clamp(ax, -160, 160) * BHD.lag; J.vy -= clamp(ay, -160, 160) * BHD.lag; }
    for (let t = Math.min(dt, .1); t > 1e-6; t -= .012) { const q = Math.min(t, .012); J.vx += ((L0[0] - J.x) * K - J.vx * D) * q; J.vy += ((L0[1] - J.y) * K - J.vy * D) * q; J.x += J.vx * q; J.y += J.vy * q; }
    const l = Math.hypot(J.x, J.y); if (l > BHD.most) { J.x *= BHD.most / l; J.y *= BHD.most / l; J.vx *= .5; J.vy *= .5; }
    let on = l > .06; for (const k in BHD_WORDS) { const to = s[k] || 0; if (J[k] !== to) J[k] = approach(J[k], to, dt * BHD_WORDS[k][to > J[k] ? 0 : 1]); if (J[k] > .01) on = true; }
    if (s.roll !== undefined) J.roll = s.roll; else if (J.roll) { J.roll = Math.atan2(Math.sin(J.roll), Math.cos(J.roll)); J.roll = approach(J.roll, 0, dt * 14); }
    J.turn = s.turn || 0; J.eyes = s.eyes || null; J.mouth = s.mouth || null; J.on = on || !!J.roll || !!J.turn || !!J.eyes || !!J.mouth;
  };
  b.draw = function (g, ox, oy, view) { if (J.on && !this.hang) BHD_paint(this, g, ox, oy, view); else draw.call(this, g, ox, oy, view); };
}
const BHD_UP = [0, 0], BHD_NONE = { x: 0, y: 0, roll: 0, flat: 0, sag: 0, drape: 0, spiky: 0, boil: 0, wane: 0 };
/** where blob b is on the screen, its foot at (ox, oy): cx, cy its middle, rx, ry how wide and how tall it is to either side; at(u, v) the point u (-1 its left side, 1 its right) and v (-1 its crown, 1 its foot) of it, leant, flattened
 *  and sagging as it is; on(u, v) the same of what sits on it and goes over with it (roll): its eyes, its ears, its feet */
function BHD_frame(b, ox, oy, view0) {
  const view = b.o.charView !== false ? E.charView(view0) : view0, J = b.J || BHD_NONE, R = b.o.R * b.scale * (1 - J.wane), sc = view.scale, sp = Math.sin(view.pitch), cp = Math.cos(view.pitch) * view.zBoost, a = 1 - b.sq * .55, bb = 1 + b.sq, f = J.flat, sg = J.sag, dr = J.drape;
  const c = view.p(0, 0, R * bb); let rx = R * a * sc, ry = R * sc * Math.sqrt((a * sp) ** 2 + (bb * cp) ** 2), cx = ox + c[0], cy = oy + c[1];
  if (f > 0) { const k = E.ease.outQuad(f), w = 1.6, q = view.p(0, 0, R * .2); rx = lerp(rx, w * R * sc, k); ry = lerp(ry, R * sc * Math.sqrt((w * lerp(sp, Math.sin(view0.pitch), k)) ** 2 + (.22 * cp) ** 2), k); cy = lerp(cy, oy + q[1], k); }
  if (sg > 0) { const was = ry; rx *= 1 + .2 * sg; ry *= 1 - .3 * sg; cy += (was - ry) * .92; }
  const [lx, ly] = view.p(J.x * R, J.y * R, 0), up = 1 - f, cr = Math.cos(J.roll), sr = Math.sin(J.roll), bent = lx || ly;
  const at = (u, v) => { const t = clamp((1 - v) / 2, 0, 1.1), k = bent ? t * Math.sqrt(t) * up : 0, w = sg ? 1 + sg * .34 * v : 1; return [cx + u * rx * w + lx * k, cy + v * ry + ly * k * .8 + (dr ? dr * ry * (1.05 * u * u - .25) : 0)]; };
  return { cx, cy, rx, ry, R, sc, view, at, on: J.roll ? (u, v) => at(u * cr - v * sr, u * sr + v * cr) : at };
}
/** the ring of its outline, a list of points: k of the way out (px: so many dots less) */
function BHD_ring(b, F, dots = 0) {
  const J = b.J, n = J.spiky > .05 ? 22 : 26, t = b.t, out = []; for (let i = 0; i < n; i++) {
    const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); let k = 1; if (J.spiky > .05) k += J.spiky * ((i % 2 ? .34 : -.12) + .1 * Math.sin(i * 2.4 + Math.floor(t * 24) * 1.7)); if (J.boil > .02) k += J.boil * (.07 * Math.sin(a * 5 + t * 21) + .06 * Math.sin(a * 3 - t * 27));
    const p = F.at(c * k, s * k); if (dots) { const dx = p[0] - F.cx, dy = p[1] - F.cy, l = Math.hypot(dx, dy) || 1, q = Math.max(0, 1 - dots / l); p[0] = F.cx + dx * q + .4; p[1] = F.cy + dy * q - .7; } out.push(p);
  } return out;
}
/** blob b as E.Blob draws it (the engine's section 12), but turned over, pushed over, flattened, sagging, in spikes, on the boil or hung over two hands, with a face for it. sharp: the ellipses are as good as the ring wherever that is one */
function BHD_paint(b, g, ox, oy, view0) {
  const J = b.J, o = b.o, C = J.pale > .02 ? BHD_paled(b.C, J.pale) : b.C, F = BHD_frame(b, ox, oy, view0), { cx, cy, rx, ry, at, on, view, sc } = F, t = b.t, tb = E.tones(C.base), ext = C.ext || C.dk, lit = view.p(b.look[0], b.look[1], 0), lxs = clamp(lit[0], -1, 1), ly = lit[1];
  const ct = Math.cos(J.turn), V = (sd, L0) => L0.map(([u, v]) => on(sd * u * (J.turn ? .25 + .75 * Math.abs(ct) : 1), v)), wide = Math.max(1, Math.round(sc));
  // behind it: its wings, its ears, its tail; its feet where they run in the air
  const over = Math.cos(J.roll) < .2;
  if (o.wings) {
    const fold = Math.min(1, (b.flap === undefined ? 1 : b.flap) * 2), f = Math.sin(b.flapP === undefined ? t * 14 : b.flapP) * .5 + .5, wt = E.tones(C.wing || C.dk), s = .7 + (.9 + f * .5) * fold, up = (1.2 - f * 1.3) * fold - .3 * (1 - fold);
    const free = [[.6, -.2], [.6 + .55 * s, -.2 - up], [.6 + s, -.2 - up * .6 + .2], [.6 + .8 * s, .15], [.6 + .5 * s, -.05], [.6 + .3 * s, .2]], mix = (A0, B, k) => A0.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
    for (const sd of [-1, 1]) {
      let L0 = free; if (J.out > 0) L0 = mix(L0, BHD_WING.out, J.out); if (J.limp > 0) L0 = mix(L0, sd < 0 ? BHD_WING.broke : BHD_WING.limp, J.limp); let P0 = V(sd, L0);
      px.poly(g, P0, wt.sh); px.line(g, ...P0[0], ...P0[1], wt.lt); if (J.out > .5) px.line(g, ...P0[1], ...P0[2], wt.lt);
    }
  }
  if (o.ears === 'cat') for (const sd of [-1, 1]) { px.poly(g, V(sd, [[.25, -.48], [.72, -1.3], [.85, -.48]]), C.dk); px.poly(g, V(sd, [[.4, -.55], [.67, -1.05], [.7, -.55]]), C.inner || '#f5a3b8'); }
  if (o.tail) { const w = Math.sin(t * (J.run > .1 ? 19 : 5)) * .3, p = on(-.8, .3), q = on(-1.38, -.2 + w); px.line(g, ...p, ...q, C.dk, wide); px.disc(g, q[0], q[1], Math.max(1, rx * .16), C.base); }
  const legs = (sd, k) => { const a = t * 17 + sd * 1.57, w = over ? .62 : .45, p = on(sd * (w + .2 * k * Math.cos(a)), .84 + .4 * k * (.6 + .4 * Math.sin(a))), q = on(sd * w * .85, .62); if (k > .1) px.line(g, ...q, ...p, ext, wide + 1); px.ell(g, p[0], p[1], Math.max(1.2, rx * .26), Math.max(.9, ry * .17), ext); };
  if (o.feet && over) for (const sd of [-1, 1]) legs(sd, J.run);
  // the ball of it: two ellipses, as the engine has them, or the ring of what it is by now
  const bent = J.x * J.x + J.y * J.y > .004 && J.flat < .9, ring = bent || J.sag > .01 || J.drape > .01 || J.spiky > .05 || J.boil > .02, spot = (u, v, w, h, c) => { const p = at(u, v); px.ell(g, p[0], p[1], Math.max(1, rx * w), Math.max(.6, ry * h), c); };
  if (ring) { px.poly(g, BHD_ring(b, F), C.dk); px.poly(g, BHD_ring(b, F, 1.5), C.base); } else { px.ell(g, cx, cy, rx, ry, C.dk); px.ell(g, cx + .5, cy - .8, Math.max(1, rx - 1.2), Math.max(1, ry - 1.3), C.base); }
  spot(-.15, .35, .7 - .1 * J.drape, .3 - .12 * J.drape, tb.sh); spot(.3, -.42, .38 - .1 * J.sag, .28, C.lt); { const p = at(.45, -.6); px.rect(g, p[0], p[1], 2, 1, C.spec); }
  if (J.boil > .3) for (let i = 0; i < 4; i++) { const q = (t * 1.9 + i * .27) % 1, p = at(.62 * Math.sin(i * 2.4 + 1), .55 - 1.3 * q), w = Math.max(1, rx * (.09 + .07 * q)); px.disc(g, p[0], p[1], w, q > .82 ? C.spec : tb.lt); px.dot(g, p[0] - w * .4, p[1] - w * .4, C.spec); }
  if (o.feet && !over) for (const sd of [-1, 1]) { if (J.run > .1) { legs(sd, J.run * .6); continue; } const st = Math.sin(t * 9 + sd) * (b.walk || 0), p = on(sd * .45, .9); px.ell(g, p[0] + st, p[1], Math.max(1.2, rx * .28), Math.max(.8, ry * .16), ext); }
  if (o.horns) for (const sd of [-1, 1]) { const P0 = V(sd, [[.3, -.66], [.75, -1.42], [.65, -.62]]); px.poly(g, P0, C.horn || '#e8dcc0'); const q = on(sd * .71, -1.3); px.dot(g, q[0], q[1], '#ffffff'); }
  // its face: before the eye in every view; over the top of it as it goes over
  const look = J.eyes || (b.squint ? 'shut' /* not words */ : null), big = rx > 7; let my = 0, mx = 0;
  for (const s of [-1, 1]) { let u = lxs * .25 + s * .36; if (J.turn) { const a = Math.asin(clamp(u, -1, 1)) + J.turn; if (Math.cos(a) < .15) continue; u = Math.sin(a) * .8; } const p = on(u, -.12 + (look === 'sunk' /* not words */ ? .12 + .16 * s : 0)); BHD_eye(g, look, Math.round(p[0]), Math.round(p[1]), s, look === 'x' /* not words */ ? rx > 10 : big, C, lit[0], ly, t); }
  if ((o.mouth || J.mouth) && ct > .3) { const p = on(lxs * .25, -.12 + Math.max(.35, 3 / ry)); mx = Math.round(p[0]); my = Math.round(p[1]); if (J.mouth === 'o') { px.disc(g, mx, my + 1, big ? 1.6 : 1, C.pupil); if (big) px.dot(g, mx, my + 2, '#c8506a'); } else { px.rect(g, mx - 1, my, 3, 1, C.pupil); if (o.mouth === 'fangs') { px.dot(g, mx - 1, my + 1, '#ffffff'); px.dot(g, mx + 1, my + 1, '#ffffff'); } } }
}
/** its colours on their way to light (it goes up in its own fire) */
const BHD_paled = (C, k) => { const o = {}; for (const q in C) o[q] = typeof C[q] === 'string' && C[q][0] === '#' ? E.mix(C[q], q === 'dk' ? '#ff9a3a' : '#fff0b0', k * .75) : C[q]; return o; };
const BHD_WING = { out: [[.6, 0], [1.5, -.5], [2.7, -.1], [2.3, .32], [1.6, .12], [1, .5]], limp: [[.6, -.1], [1.15, .1], [1.6, .75], [1.2, .7], [1, .95], [.75, .6]], broke: [[.6, -.1], [1.5, -.55], [1.9, .1], [1.55, .3], [1.25, 0], [.95, .5]] };   // (spread on the floor; hanging; the one that broke, crooked)
/** one of a blob's eyes at (X, Y), s its side: as it looks, or 'shut', 'x' dead, 'wince' (> <), 'wide' afraid, 'dizzy' going round, 'sunk' one lower than the other */
function BHD_eye(g, how, X, Y, s, big, C, lx, ly, t) {
  if (how === 'shut') { px.rect(g, X - 1, Y, big ? 3 : 2, 1, C.pupil); return; }
  if (how === 'x') { const k = big ? 2 : 1; for (let i = -k; i <= k; i++) { px.dot(g, X + i, Y + i, C.pupil); px.dot(g, X + i, Y - i, C.pupil); } return; }
  if (how === 'wince') { const k = big ? 2 : 1; for (let i = -k; i <= k; i++) px.rect(g, X + s * (Math.abs(i) - 1), Y + i, 1 + (big ? 1 : 0), 1, C.pupil); return; }
  if (how === 'wide') { px.rect(g, X - (big ? 2 : 1), Y - 2, big ? 5 : 3, big ? 5 : 4, C.eye); px.rect(g, X + Math.round(clamp(lx, -1, 1) * (big ? 1 : .6)), Y + (ly > .4 ? 1 : 0), big ? 2 : 1, big ? 2 : 1, C.pupil); return; }
  px.rect(g, X - 1, Y - 1, big ? 3 : 2, big ? 4 : 3, C.eye);
  if (how === 'dizzy') { const a = t * 7 + s; px.rect(g, X + Math.round(Math.cos(a) * (big ? 1 : .5)), Y + Math.round(Math.sin(a) * (big ? 1.4 : .8)), big ? 2 : 1, 1, C.pupil); return; }
  px.rect(g, X + (lx >= 0 ? (big ? 1 : 0) : -1 + (big ? 1 : 0)), Y + (ly > .4 ? 1 : 0), big ? 2 : 1, 2, C.pupil);
}
/** foe m, a blob, is struck by a blow that goes that way (ang), kb hard: its crown goes with it, and it wobbles back. (What the shove does to its pace pulls the other way: that is let go of here) */
function BHD_wobble(m, ang, kb) { const J = m.blob && m.blob.J; if (!J) return; const v = clamp(3.5 + kb * .045, 4, 13); J.px = m.vx; J.py = m.vy; J.vx += Math.cos(ang) * v; J.vy += Math.sin(ang) * v; }

/* ---------- 2. a wisp: a flame with nothing to burn ---------- */
/** a wisp's body, for whoever asks foeWears for it (words, 0 to 1 unless it says else): dim (how nearly it is out), gut (it gutters: high and low by turns), tear [x, y] (torn that way over the ground, in units), star (lightning has it), wane (small), pale, lift (so far, in units, over its spot: in two hands) */
function BHD_wispBody(m) {
  if (MOV.off) return; m.noGore = true; const W = m.wisp = { dim: 0, gut: 0, star: 0, wane: 0, pale: 0, lift: 0, x: 0, y: 0, tx: 0, ty: 0, t: m.ph || 0, on: false };
  m.body = { kind: 'wisp', kick() {}, jolt(a, v) { W.x += Math.cos(a) * v * .9; W.y += Math.sin(a) * v * .9; },
    update(dt, q) {
      const s = q.alive || !q.lies ? foeWears(q) : BHD_lieWords(q), T = s.tear || BHD_UP; W.t += dt; for (const k of ['dim', 'gut', 'star', 'wane', 'pale', 'lift']) W[k] = approach(W[k], s[k] || 0, dt * (k === 'star' ? 30 : k === 'lift' ? 40 : 6));
      const k = Math.min(1, dt * 9); W.x = lerp(W.x, T[0], k); W.y = lerp(W.y, T[1], k); W.on = !q.alive || W.dim > .02 || W.gut > .02 || W.star > .02 || W.wane > .02 || W.pale > .02 || Math.abs(W.x) + Math.abs(W.y) > .6;
    }, draw() {} };
}
/** a wisp that something ails, or that goes out: a drop of light with its tail where the wind of the blow has it. g at (ox, oy); k: how large it is by its own doing */
function BHD_flame(g, ox, oy, m, r, k) {
  const W = m.wisp, e = EL(m.el === 'phys' ? 'void' : m.el), zm = r.view.zoom || 1, t = W.t, flick = 1 + W.gut * (.34 * Math.sin(t * 19) + .22 * Math.sin(t * 31 + 1)), S = Math.max(.12, (1 - .72 * W.dim) * (1 - .5 * W.wane) * flick) * k * zm, [lx, ly] = E.charView(r.view).p(W.x, W.y, 0), far = Math.hypot(lx, ly), hot = E.mix(E.mix(e.light, e.color, clamp(W.dim * 1.3, 0, 1)), '#ffffff', W.pale * .8), body = E.mix(E.mix(e.color, e.dark, W.dim * .8), e.light, W.pale * .6); if (W.lift) oy += r.view.p(0, 0, W.lift)[1];
  px.glow(g, 1); if (ailIce(m) < 1 && S > .2) r.glowDisc(g, ox + lx * .2, oy + ly * .2, 7 * S * (1 + W.pale * .5), e.dark, .55 * (1 - .6 * W.dim));
  if (W.star > .2) { for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + Math.floor(t * 26) * .7, l = (i % 2 ? 9 : 6) * S * W.star; px.line(g, ox, oy, ox + Math.cos(a) * l, oy + Math.sin(a) * l * .8, i % 2 ? '#ffe45a' : e.light); } }
  if (far > 2) { const n = 5, wx = -ly / far, wy = lx / far; for (let i = n; i > 0; i--) { const u = i / n, w = Math.sin(t * 23 + i * 1.3) * 2.2 * u * zm, R = 3 * S * (1 - u * .82); px.disc(g, ox + lx * u + wx * w, oy + ly * u + wy * w - u * 1.5 * zm, Math.max(.4, R), u > .6 ? e.dark : body); } }
  else if (W.gut > .2 || W.dim > .2) for (let i = 1; i < 4; i++) px.disc(g, ox + Math.sin(t * 9 + i) * 1.1 * zm, oy - i * 1.9 * S, Math.max(.4, 2.4 * S * (1 - i * .24)), body);   // (low, it burns as a flame does, upward)
  px.disc(g, ox, oy, 3.2 * S, m.flash > 0 ? '#ffffff' : body); px.disc(g, ox - .5, oy - .5, 1.8 * S, hot);
  if (W.dim < .5) for (let i = 0; i < 3; i++) { const an = t * 4 + i * TAU / 3; px.dot(g, ox + Math.cos(an) * 6 * S, oy + Math.sin(an) * 3 * S, e.light); }
}

/* ---------- 3. what a body does that goes by itself, dead or knocked about ---------- */
const BHD_SLIPS = 170;   // (how fast a body slips off a wall it came down on: units a second)
/** a step of it: its arc (g), what of its fall it bounces back with (e) and of its pace off a wall (w), what slows it on the floor (f: units a second, each second), low: how high its middle is as it lies. What it met: 'floor' as it comes down, 'wall', 'dark' where there is no floor, or '' */
function BHD_moves(m, dt, { g = 520, e = 0, w = .4, f = 480, low = 0, drag = .8 } = {}) {
  let met = ''; const M = ED.L && ED.L.map, v = Math.hypot(m.vx, m.vy);
  if (m.z > low + .01 || m.vz > 0) { m.vz = (m.vz || 0) - g * TUNE.gravity * dt; m.z += m.vz * dt; if (m.z <= low) { const hit = m.vz; m.z = low; m.vz = hit < -50 ? -hit * e : 0; if (m.vz < 26) m.vz = 0; m.vx *= drag; m.vy *= drag; met = 'floor' /* not words */; if (foeOverVoid(m)) return 'dark'; } }
  else if (v > 0) { const k = Math.max(0, v - f * dt) / v; m.vx *= k; m.vy *= k; }
  if (M && v > 24) for (const [ax, ay] of [[m.vx, 0], [0, m.vy]]) { const s = Math.abs(ax + ay); if (s < 6) continue; const r = (m.r + 1.5 + s * dt) / s; if (!foeWall(m.x + ax * r, m.y + ay * r, m.z)) continue; if (ax) m.vx *= -w; else m.vy *= -w; met = 'wall' /* not words */; }
  m.x += m.vx * dt; m.y += m.vy * dt; const x = m.x, y = m.y; collideUnit(m); const dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy);
  if (d > v * dt + 1) { const k = Math.min(1, BHD_SLIPS * dt / d); m.x = x + dx * k; m.y = y + dy * k; } return met;   // (what comes down on a low wall slips off it: it was put beside it in one step)
}
/** as good as still, and on the floor */
const BHD_rests = (m, low = 0) => m.z <= low + .05 && !(m.vz > 0) && Math.hypot(m.vx, m.vy) < 2;

/* ---------- 4. how they die ---------- */
/** the blows that come from above, by how they are made (E.MOVES): the blade down through it, a heel, a leap onto it */
const BHD_down = s => !!s && ((s.plane === 'side' && s.a1 <= -1 && s.blade !== 0) || (!!s.kick && s.z0 - s.z1 > 1));
/** what struck foe m, as a beast's body has it: 'down' on it, 'cut' along, 'hole' through (a thrust, whatever flies), 'blunt' */
function BHD_how(hit) {
  const T = hit.tags || [], h = heroOf(hit.src), at = h && h.act && h.act.rig && h.act.rig.attack, s = at && at.spec; if (hit.pins || T.includes('stomp') || (T.includes('body') && T.includes('aoe'))) return 'down';
  if (T.includes('proj')) return 'hole'; if (!T.includes('melee')) return T.includes('aoe') && !(hit.kb > 60) ? 'down' : 'blunt'; if (BHD_down(s)) return 'down'; return s && (s.kick || s.blade === 0 || s.hand === 'L') ? 'blunt' : s && s.r1 !== undefined ? 'hole' : 'cut';
}
/** how beast m dies of hit (st: what ailed it): m.lies, in a person's own words (30-foe-falls.js, 1), so that it travels with its going as theirs does: 'stiff' in the ice, 'blown' by a blast, 'flat' from above, the side it was struck on, 'burnt', 'heap' by the storm,
 *  'knees' worn away; thrown: by a great blow; cut, holed: by what. The rest is each body's own (BHD_way). A mimic, a wolf and whoever ends some other way: null */
function beastDiesBy(m, hit = {}, st = {}) {
  if (!BHD_is(m) || m.MON_decoy) return null; const el = hit.el || 'phys', T = hit.tags || [], dot = T.includes('dot'), mass = m.mass || 1, L0 = Object.assign(m.lies || {}, { from: foeFrom(m, hit), el }); if (L0.dieBy) return L0; MOV.applied = true;
  const how = BHD_how(hit), blast = T.includes('blast') || (T.includes('aoe') && (hit.up || 0) >= 60), big = hit.ang !== undefined && (FAL_throws(hit) || FAL_fells(hit, mass) || ((hit.dmg || 0) > m.maxHp * .9 && (hit.kb || 0) > 60));
  L0.dieBy = st.freeze || (el === 'frost' && !dot) ? 'stiff' : blast && mass < 3 ? 'blown' : how === 'down' && !dot ? 'flat' : big ? E.lieBy(L0.from) : el === 'fire' ? 'burnt' : el === 'storm' ? 'heap' : el !== 'phys' || dot ? 'knees' : E.lieBy(L0.from);
  if (L0.dieBy === 'stiff') L0.ice = true; if (el === 'fire') L0.char = true; if (big && L0.dieBy === E.lieBy(L0.from)) L0.thrown = true; if (how === 'cut') L0.cut = true; if (how === 'hole') L0.holed = true; if ((m.act && m.act.name === 'hurled') || (m.build === 'worm' && m.z > 4)) L0.hurled = L0.thrown = true; return L0;   // (a worm in the air has left its hole: it comes down as one thrown does)
}
/** which way it goes, by its kind and that word: the same on every copy */
function BHD_way(m, L0) {
  if (L0.as) return L0.as; const by = L0.dieBy, hard = by === 'blown' || !!L0.thrown, B = m.build, k = m.kind; if (k === 'mireslime' && (m.MON_tier || 0) < 2) return 'splat'; if (L0.ice) return 'ice'; if (BHD_WAYS[m.BHD_left]) return m.BHD_left; if (L0.hurled) return B === 'crawler' || k === 'bat' ? 'flung' : B === 'eye' ? 'rolls' : B === 'worm' ? 'hauled' : B === 'wisp' || k === 'imp' ? 'flares' : k === 'bloater' ? 'swells' : 'splat';   // (as a finisher leaves it; thrown to its death. A mire slime is not dead yet: what springs out of it goes on, and its skull lies there)
  const T = B === 'crawler' ? { hard: 'flung', flat: 'crushed', burnt: 'curls', heap: 'rigid', knees: 'sinks', side: 'turns' } : B === 'eye' ? { hard: 'rolls', flat: 'pops', burnt: 'shrinks', heap: 'pops', knees: 'closes', side: L0.holed ? 'pops' : 'rolls' }
    : B === 'worm' ? { hard: 'hauled', flat: 'driven', burnt: 'topples', heap: 'topples', knees: 'withdraws', side: 'topples' } : B === 'wisp' ? { hard: 'snuffed', flat: 'snuffed', burnt: 'flares', heap: 'flares', knees: 'gutters', side: 'gutters' }
    : k === 'bat' ? { hard: 'flung', flat: 'slapped', burnt: 'spins', heap: 'slapped', knees: 'spins', side: 'spins' } : k === 'imp' ? { hard: 'flung', flat: 'slapped', burnt: 'flares', heap: 'jolts', knees: 'tumbles', side: 'tumbles' }
    : k === 'bloater' ? { hard: 'ball', flat: 'swells', burnt: 'swells', heap: 'swells', knees: 'swells', side: 'balloon' } : { hard: 'bursts', flat: 'splat', burnt: 'boils', heap: 'fizzes', knees: 'melts', side: L0.cut ? 'halves' : 'melts' };
  return T[hard ? 'hard' : by === 'flat' || by === 'burnt' || by === 'heap' || by === 'knees' ? by : 'side'];
}
/** the way it was struck, over the floor */
const BHD_along = m => (m.facing || 0) + ((m.lies && m.lies.from) || 0) + Math.PI;
/** a slain beast's pace as it goes, once foeDie has thrown it (hit is null on another copy, which was told its pace): by the way it goes, and no further than the screen */
function BHD_sent(m, hit) {
  // (its kbT stays: a body goes over the edge of a drop, and is not put back on it as it comes down)
  const L0 = m.lies, way = L0.way = BHD_way(m, L0), a = BHD_along(m), w = Math.sqrt(m.mass || 1), go = (v, up) => { m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; m.vz = up; if (up) m.z = Math.max(m.z, .5); }; L0.t = 0; L0.a = a; m.kbT = 1; if (m.kind === 'bloater' && L0.boom === undefined) L0.boom = L0.thrown && way === 'swells' ? .04 : BHD_WAYS[way].boom || .6; if (!hit) return; const kb = clamp((hit.kb || 0) / w, 0, 260); if (L0.hurled) { if (way === 'flung' || way === 'hauled') go(58, 74); else if (way === 'rolls') go(120, 40); else go(0, 0); return; }   // (it has had its flight)
  if (way === 'flung' || way === 'bursts') go(clamp(kb * .75, 90, 165), 125 + Math.min(60, (hit.up || 0) * .5)); else if (way === 'rolls') go(clamp(60 + kb * .55, 70, 185), L0.thrown || L0.dieBy === 'blown' ? 95 : 34); else if (way === 'hauled') go(clamp(kb * .4, 40, 95), 190);
  else if (way === 'turns' || way === 'tumbles') go(clamp(kb * .75, 34, 78), 96); else if (way === 'spins') go(clamp(kb * .5, 18, 60), 0); else if (way === 'halves') go(clamp(kb * .3, 0, 30), 0); else if (way === 'ball') go(clamp(kb * .9, 130, 210), 110); else if (way === 'balloon') go(170, 60); else if (way !== 'ice') go(0, 0); else { m.vx *= .4; m.vy *= .4; m.vz = 0; }
}
/** how a worm lies that has no hold on itself. BHD_topple(way, u, stiff): what of it is out of its hole goes over that way, u of the way down (over 1: it lies), limp from the tip or stiff as a pole; BHD_along0(m, way, o): the whole of it along the floor, its
 *  middle where m is, bend: how crooked, hang: how far its ends hang (in the air), head: its head is where m is and the rest behind it; BHD_column(m, z): straight up out of where it is, its head so high */
const BHD_topple = (way, u, stiff) => (sg, gap) => {
  const n = sg.length, out = new Array(n).fill(null); let b = 0; while (b + 1 < n && sg[b + 1].z > 0) b++; if (!b && sg[0].z <= 0) return out; const c = Math.cos(way), s = Math.sin(way); let P0 = out[b] = [sg[b].x, sg[b].y, Math.max(0, sg[b].z)];
  for (let k = b - 1, i = 1; k >= 0; k--, i++) { const f = 1.62 * E.ease.inQuad(clamp(u * (stiff ? 1 : 1.35) - (stiff ? 0 : .35 * (1 - i / (b || 1))), 0, 1)), side = stiff ? 0 : .22 * Math.sin(i * .9) * Math.min(1, u); P0 = out[k] = [P0[0] + gap * (Math.sin(f) * c - side * s), P0[1] + gap * (Math.sin(f) * s + side * c), Math.max(sg[k].r * .78, P0[2] + gap * Math.cos(f))]; } return out;
};
const BHD_along0 = (m, way, { bend = 0, hang = 0, wave = 0, t = 0, head = false } = {}) => (sg, gap) => { const n = sg.length, c = Math.cos(way), s = Math.sin(way), mid = (n - 1) / 2; return sg.map((q, k) => { const d = ((head ? 0 : mid) - k) * gap, p = q.r * (bend * 1.5 * Math.sin(k * .95 + (m.ph || 0)) + wave * Math.sin(t * 17 - k * .9)); return [m.x + c * d - s * p, m.y + s * d + c * p, Math.max(q.r * .78, (m.z || 0) + q.r * .78 - hang * ((k - mid) / mid) ** 2)]; }); };
const BHD_column = (m, z) => (sg, gap) => sg.map((q, k) => [m.x, m.y, z - k * gap]);

/** each way of going: go(m, L0, dt, t) a step of it, say(m, L0, t) what its body is told then (foeWears' words for its kind), lies: from when on it may lie still (one kept picture), goo: from when there is something of it on the floor (BHD_goo), body: until when there is a
 *  body; done(m, L0) as it comes down for the first time */
const BHD_WAYS = {
  // jelly
  splat: { goo: .06, body: .07, lies: .3, say: () => ({ flat: 1, eyes: 'x', flap: 0 }), start(m) { sfxAt('monSplat', m, { vol: .7 }); BHD_drops(m, 9, 70); m.z = 0; } },
  halves: { goo: .52, body: .56, lies: .9, go(m, L0, dt, t) { BHD_moves(m, dt); if (t - dt < .3 && t >= .3) { sfxAt('hnd_body_soft', m, { vol: .7, pitch: 1.5 }); BHD_drops(m, 5, 40); } }, start(m) { sfxAt('monSplat', m, { vol: .55, pitch: 1.5 }); BHD_drops(m, 6, 90, BHD_along(m)); }, draw: (m, r, g, ox, oy, view) => BHD_drawHalves(m, g, ox, oy, view) },
  bursts: { goo: 0, body: 0, lies: 1.2, start(m, L0) { sfxAt('monSplat', m, { vol: .9, pitch: .85 }); BHD_globs(m, L0); BHD_drops(m, 12, 120); }, go: (m, L0, dt) => BHD_globsStep(m, L0, dt) },
  boils: { goo: .72, body: .78, lies: 1.1, crust: true, say: (m, L0, t) => ({ boil: 1, squash: .12 * Math.sin(t * 34), eyes: t < .5 ? 'wince' : 'x', wane: clamp(t / .78, 0, 1) * .55 }), start(m) { sfxAt('hnd_fire', m, { vol: .5, pitch: 1.3 }); sfxAt('bst_squelch', m, { vol: .5, pitch: 1.6 }); }, go(m, L0, dt, t) { BHD_moves(m, dt); if (t < .9 && BHD_dice() < dt * 26) TRS_quiet(() => P.smoke(m.x + BHD_pm(5), m.y + BHD_pm(3), 4 + BHD_dice() * 6, 1, { size: 2.2, color: '#b8b0b8', dark: '#6a6470', light: '#f0ecf0' })); } },
  fizzes: { goo: .5, body: .56, lies: 1, say: (m, L0, t) => (t < .3 ? { spiky: 1, eyes: 'wide', mouth: 'o', squash: .3 * Math.sin(t * 62) } : { flat: 1, eyes: 'x', flap: 0 }), start(m) { sfxAt('zap', m, { vol: .4 }); }, go(m, L0, dt, t) { BHD_moves(m, dt); if (t < 1.1 && BHD_dice() < dt * (t < .3 ? 34 : 9)) TRS_quiet(() => P.sparks(m.x + BHD_pm(6), m.y + BHD_pm(4), t < .3 ? 6 : 1, 3, null, { color: '#ffe45a', hot: '#ffffff' })); } },
  melts: { goo: .5, body: .62, lies: 1, say: (m, L0, t) => ({ sag: 1, flat: t > .3 ? 1 : 0, eyes: t < .22 ? 'wince' : t < .42 ? 'sunk' : 'x', limp: 1, flap: 0, lean: t < .12 ? [Math.cos(L0.a) * .8, Math.sin(L0.a) * .8] : undefined }), start(m) { sfxAt('bst_squelch', m, { vol: .5, pitch: 1.2 }); BHD_drops(m, 5, 45); }, go: (m, L0, dt) => { BHD_moves(m, dt); } },
  // a ball with limbs: over and over, and down on its back
  tumbles: { lies: 1.1, low: 0, start: (m, L0) => BHD_turns(m, L0, 1), say: (m, L0, t) => ({ roll: BHD_rolled(L0), run: L0.down ? clamp(1 - (t - L0.down) * 2.2, 0, 1) : 1, eyes: L0.down ? 'x' : 'wide', mouth: L0.down ? null : 'o', out: 1, flap: 0 }), go(m, L0, dt) { if (BHD_moves(m, dt, { e: .34, f: 260 }) === 'floor' && !L0.down) BHD_landed(m, L0, .45); } },
  flung: { lies: 1.5, start: (m, L0) => BHD_turns(m, L0, 2), say: (m, L0, t) => (m.build === 'crawler' ? { over: t > .12 ? 1 : 0, kick: L0.down ? clamp(.8 - (t - L0.down) * 1.4, 0, 1) : .9, curl: L0.down ? clamp((t - L0.down - .35) * 1.6, 0, 1) : 0, fang: 1 } : BHD_WAYS.tumbles.say(m, L0, t)), go(m, L0, dt) { if (!L0.down) m.facing += dt * 13; if (BHD_moves(m, dt, { e: .38, f: 210, w: .5 }) === 'floor' && !L0.down) BHD_landed(m, L0, .8); } },
  slapped: { lies: .8, start(m, L0) { m.vz = -340; m.z = Math.max(m.z, 1); L0.s = 1; }, say: (m, L0, t) => ({ flat: L0.down ? clamp(1.25 - (t - L0.down) * 3, .42, 1) : 0, out: 1, flap: 0, eyes: L0.down ? 'x' : 'wide', run: L0.down ? clamp(1 - (t - L0.down) * 3, 0, 1) : 1 }), go(m, L0, dt) { if (BHD_moves(m, dt, { f: 700 }) === 'floor' && !L0.down) { BHD_landed(m, L0, .7); TRS_quiet(() => P.ring(m.x, m.y, 2, 16, '#e8dcc8', .25)); } } },
  jolts: { lies: 1.2, start(m, L0) { L0.s = m.ph > Math.PI ? 1 : -1; sfxAt('zap', m, { vol: .4 }); }, say: (m, L0, t) => (t < .34 ? { spiky: 1, eyes: 'wide', mouth: 'o', run: 1, squash: .3 * Math.sin(t * 62) } : { roll: L0.s * Math.PI * E.ease.inQuad(clamp((t - .34) / .22, 0, 1)), eyes: 'x', run: clamp(1.4 - t, 0, 1) * .5, flap: 0 }), go(m, L0, dt, t) { BHD_moves(m, dt); if (t - dt < .54 && t >= .54) BHD_landed(m, L0, .3); } },
  spins: { lies: 1.2, start(m, L0) { L0.s = m.ph > Math.PI ? 1 : -1; if (m.z < 7) { m.vz = 80; m.z = Math.max(m.z, .5); } }, say: (m, L0, t) => ({ out: 1, limp: L0.down ? 0 : .35, flap: 0, turn: L0.down ? 0 : L0.s * t * 17, roll: L0.down ? Math.PI : .3 * Math.sin(t * 17), eyes: L0.down ? 'x' : 'dizzy', squash: L0.down && t - L0.down < .1 ? -.3 : 0 }),
    go(m, L0, dt, t) { const c = Math.cos(t * 9 * L0.s + L0.a), n = Math.sin(t * 9 * L0.s + L0.a); if (!L0.down) { m.x += c * 26 * dt; m.y += n * 26 * dt; if (m.vz < -46) m.vz = -46; } if (BHD_moves(m, dt, { g: L0.char ? 420 : 300, f: 420 }) === 'floor' && !L0.down) BHD_landed(m, L0, .3); } },
  flares: { body: .5, goo: .42, crust: true, lies: .8, say: (m, L0, t) => ({ boil: 1, squash: .3, eyes: 'wide', mouth: 'o', run: 1, pale: 1, wane: t < .16 ? 0 : clamp((t - .16) * 5, 0, 1), star: m.lies.el === 'storm' ? 1 : 0 }), start: (m, L0) => BHD_flash(m, L0), go(m, L0, dt, t) { if (m.build !== 'wisp') BHD_moves(m, dt); else if (t > .7) { m.gone = true; return; } if (t < .45 && L0.el !== 'storm' && BHD_dice() < dt * 34) BHD_flames(m, m.x + BHD_pm(5), m.y + BHD_pm(3), (m.z || 0) + 2 + BHD_dice() * 8, 1, 2.4, 14); } },
  // a bloater: whichever way, it bursts at the end of it (MON_burst, 31-monsters.js)
  swells: { boom: .6, say: (m, L0, t) => ({ squash: .12 * Math.sin(t * 40), eyes: 'wide', mouth: 'o' }), go: (m, L0, dt) => { m.vx = m.vy = 0; m.z = Math.max(0, m.z - 80 * dt); } },
  ball: { boom: 1.05, start: (m, L0) => BHD_turns(m, L0, 1), say: (m, L0) => ({ roll: BHD_rolled(L0), run: 1, eyes: 'wide', mouth: 'o' }), go: (m, L0, dt) => { L0.gone0 = (L0.gone0 || 0) + Math.hypot(m.vx, m.vy) * dt; const met = BHD_moves(m, dt, { e: .5, f: 60, w: .6 }); if (met === 'floor') sfxAt('hnd_body_soft', m, { vol: .5, pitch: 1.3 }); if (L0.t > .12 && Math.hypot(m.vx, m.vy) > 60) eachEnemy('hero', m.x, m.y, m.r + 3, u => { if (u !== m) L0.boom = 0; }); } },
  balloon: { boom: 1.15, start(m, L0) { sfxAt('bhd_pfft', m); L0.s = m.ph > Math.PI ? 1 : -1; }, say: (m, L0, t) => ({ roll: L0.roll || 0, squash: .22 + .1 * Math.sin(t * 44), eyes: 'wince', mouth: 'o', run: 1, wane: clamp(t / 1.15, 0, 1) * .3 }), go: (m, L0, dt, t) => BHD_balloon(m, L0, dt, t) },
  // an eye
  rolls: { lies: 1.6, low: m => BHD_R(m), say: (m, L0, t) => { const v = Math.hypot(m.vx, m.vy), way = Math.atan2(m.vy, m.vx), D = game.view; return { rolls: v > 6 ? [way, v] : null, limp: 1, dull: t > .3, look: v > 6 ? null : [m.x + D.dx * 40, m.y + D.dy * 40, m.z + (D.dz + .25) * 40] }; }, start(m) { sfxAt('bst_squelch', m, { vol: .5, pitch: .9 }); BHD_drops(m, 7, 60); },
    go(m, L0, dt) { const met = BHD_moves(m, dt, { e: .46, f: 62, w: .62, low: BHD_R(m), drag: .9 }); if (met === 'floor') { sfxAt('hnd_body_soft', m, { vol: L0.down ? .3 : .6, pitch: 1.25 }); if (!L0.down) { L0.down = L0.t; TRS_quiet(() => P.dust(m.x, m.y, 0, 4, { speed: 26 })); } } else if (L0.down) sfxRun(L0, 'bhd_roll', Math.hypot(m.vx, m.vy) * dt, 15, clamp(Math.hypot(m.vx, m.vy) / 160, 0, 1), m); } },
  pops: { goo: .16, lies: .9, say: (m, L0, t) => ({ popped: t > .09 ? 1 : 0, wide: 1, limp: 1, dull: t > .09, look: null }), start(m) { m.vz = 0; }, go(m, L0, dt, t) { if (t >= .09 && t - dt < .09) { sfxAt('monSplat', m, { vol: .8, pitch: 1.2 }); TRS_quiet(() => { P.bits(m.x, m.y, m.z, 16, ['#c84a6a', '#f0e2d4', '#8a2a44']); P.ring(m.x, m.y, 3, 20, '#c84a6a', .3); }); } BHD_moves(m, dt, { g: 620, f: 500 }); } },
  closes: { lies: 1.7, low: m => BHD_R(m), say: (m, L0, t) => ({ limp: 1, shut: clamp(t * 1.4, 0, 1), look: [m.x + Math.cos(m.ph) * 30, m.y + Math.sin(m.ph) * 30, m.z - 30] }), go(m, L0, dt) { if (BHD_moves(m, dt, { g: 90, f: 300, low: BHD_R(m), e: .2 }) === 'floor' && !L0.down) BHD_landed(m, L0, .3); } },
  shrinks: { lies: 1.3, low: m => BHD_R(m) * .62, say: (m, L0, t) => ({ limp: 1, shut: 1, shakes: t < .6 ? 1 : 0, small: clamp(t / .7, 0, 1) * .38, look: null }), start(m) { sfxAt('hnd_fire', m, { vol: .5, pitch: 1.2 }); }, go(m, L0, dt) { if (BHD_moves(m, dt, { e: .3, f: 260, low: BHD_R(m) * .62 }) === 'floor' && !L0.down) BHD_landed(m, L0, .4); } },
  // a spider
  turns: { goo: .3, lies: 2, start: (m, L0) => BHD_turns(m, L0, 1), say: (m, L0, t) => ({ over: 1, kick: t < .95 ? 1 : clamp(1 - (t - .95) * 1.6, 0, 1), curl: clamp((t - .8) * 1.15, 0, 1), fang: t < 1 ? 1 : .3 }), go(m, L0, dt) { if (BHD_moves(m, dt, { f: 260 }) === 'floor' && !L0.down) BHD_landed(m, L0, .35); } },
  pinned: { goo: .12, lies: 1.2, say: (m, L0, t) => ({ over: 1, flip: 1, kick: t < .45 ? 1 - t * 1.4 : 0, curl: clamp((t - .12) * 1.7, 0, 1), fang: 1 }), go(m, L0, dt) { BHD_moves(m, dt, { f: 900 }); } },
  crushed: { goo: .02, lies: .9, say: (m, L0, t) => ({ splay: 1, stiff: t < .3 ? .25 : 0, fang: 1, flat: true }), start(m) { sfxAt('monSplat', m, { vol: .6, pitch: 1.4 }); BHD_drops(m, 10, 70); }, go(m, L0, dt) { BHD_moves(m, dt, { f: 900 }); m.vx = m.vy = 0; } },
  curls: { lies: 1.3, say: (m, L0, t) => ({ over: 1, curl: clamp(t * 3, 0, 1), kick: t < .3 ? 1 : 0 }), start(m) { sfxAt('hnd_fire', m, { vol: .5, pitch: 1.3 }); }, go(m, L0, dt) { BHD_moves(m, dt, { f: 300 }); } },
  rigid: { lies: 1.2, say: (m, L0, t) => ({ stiff: 1, over: t > .42 ? 1 : 0, fang: 1 }), start(m) { sfxAt('zap', m, { vol: .4 }); }, go(m, L0, dt, t) { BHD_moves(m, dt, { f: 300 }); if (t - dt < .6 && t >= .6) BHD_landed(m, L0, .3); } },
  sinks: { goo: .6, lies: 1.7, say: (m, L0, t) => ({ crouch: 1, splay: clamp(t * 1.6, 0, .75) * (t < .9 ? 1 : 0), curl: t < .9 ? 0 : clamp((t - .9) * 1.6, 0, .9), over: t > .85 ? 1 : 0 }), go(m, L0, dt) { BHD_moves(m, dt, { f: 400 }); } },
  // a worm
  topples: { goo: .5, lies: 1.6, start(m, L0) { L0.hz = m.hz; sfxAt('bst_hiss', m, { vol: .4, pitch: .6 }); }, say: (m, L0, t) => ({ hz: L0.hz, jaw: t < .9 ? .9 : .5, writhe: L0.dieBy === 'heap' && t < .35 ? 1.4 : t > .45 && t < .9 ? .35 * (.9 - t) : 0, sway: null, facing: L0.a, lay: BHD_topple(L0.a, clamp((t - (L0.dieBy === 'heap' ? .34 : .05)) / .44, 0, 1.2), L0.dieBy === 'heap' || L0.dieBy === 'burnt') }), go(m, L0, dt, t) { m.vx = m.vy = 0; m.z = Math.max(0, m.z - 80 * dt); const at = L0.dieBy === 'heap' ? .76 : .47; if (t - dt < at && t >= at) { L0.down = t; sfxBody(m, { hard: .5 }); TRS_quiet(() => { for (const d of [8, 15, 22]) P.dust(m.x + Math.cos(L0.a) * d, m.y + Math.sin(L0.a) * d, 0, 2, { speed: 28 }); }); } } },
  hauled: { goo: .7, lies: 1.7, start(m, L0) { L0.hz = 12; sfxAt('hnd_earth', m); TRS_quiet(() => { P.bits(m.x, m.y, 2, 16, ['#6a5a4a', '#8a7a64', '#4a3a2a']); P.dust(m.x, m.y, 0, 9, { speed: 60, color: '#8a7a64' }); }); shake(1.5); }, say: (m, L0, t) => ({ hz: 12, jaw: L0.down ? .55 : 1, writhe: 0, sway: null, facing: L0.a + (L0.turn || 0), lay: BHD_along0(m, L0.a + (L0.turn || 0), { bend: L0.down ? .9 : .5, hang: L0.down ? 0 : 7, wave: L0.down ? clamp(.5 - (t - L0.down), 0, .5) : .8, t }) }), go(m, L0, dt) { if (!L0.down) L0.turn = (L0.turn || 0) + dt * 3.4 * (m.ph > Math.PI ? 1 : -1); if (BHD_moves(m, dt, { f: 300 }) === 'floor' && !L0.down) BHD_landed(m, L0, .9); } },
  slammed: { goo: .3, lies: .9, start(m, L0) { L0.a = m.facing; }, say: (m, L0, t) => ({ hz: 12, jaw: clamp(1 - t, .5, 1), writhe: 0, sway: null, facing: L0.a, lay: BHD_along0(m, L0.a, { bend: .8, wave: clamp(.35 - t, 0, .35), t, head: true }) }), go(m, L0, dt) { m.vx = m.vy = 0; m.z = 0; } },
  driven: { body: .5, lies: .6, start(m, L0) { L0.hz = Math.max(4, m.hz); sfxAt('hnd_earth', m, { pitch: .8 }); sfxBody(m, { hard: .8 }); TRS_quiet(() => { P.ring(m.x, m.y, 3, 24, '#c8b89a', .3); P.dust(m.x, m.y, 0, 10, { speed: 60, color: '#8a7a64' }); P.bits(m.x, m.y, 2, 10, ['#6a5a4a', '#8a7a64', '#4a3a2a']); }); shake(2); }, say: (m, L0, t) => ({ hz: -14, jaw: 0, sway: null, writhe: 0, lay: BHD_column(m, lerp(L0.hz, -16, E.ease.inQuad(clamp(t / .2, 0, 1)))) }), go(m, L0, dt, t) { m.vx = m.vy = 0; if (t > .5) m.gone = true; } },
  withdraws: { body: 1.5, lies: 1.7, start(m, L0) { L0.hz = Math.max(2, m.hz); sfxAt('bst_hiss', m, { vol: .4, pitch: .5 }); }, say: (m, L0, t) => ({ hz: -14, jaw: .5 + .5 * Math.sin(t * 9), sway: null, writhe: .3, lay: BHD_column(m, lerp(L0.hz, -16, E.ease.inOut(clamp(t / 1.2, 0, 1)))) }), go(m, L0, dt, t) { m.vx = m.vy = 0; if (t < 1.1 && BHD_dice() < dt * 12) TRS_quiet(() => P.bits(m.x + BHD_pm(5), m.y + BHD_pm(3), 1, 1, ['#6a5a4a', '#8a7a64'])); if (t > 1.45) m.gone = true; } },
  // a wisp
  gutters: { body: 1.05, lies: 1.1, say: (m, L0, t) => ({ gut: 1, dim: clamp(t * 1.05, 0, 1), tear: [Math.cos(L0.a) * 9 * Math.max(0, 1 - t * 2.4), Math.sin(L0.a) * 9 * Math.max(0, 1 - t * 2.4)] }), start: m => sfxAt('bhd_snuff', m, { vol: .5, pitch: 1.2 }), go(m, L0, dt, t) { m.vx *= Math.exp(-5 * dt); m.vy *= Math.exp(-5 * dt); m.x += m.vx * dt; m.y += m.vy * dt; m.z = Math.max(3, m.z - (10 + 26 * t) * dt); if (t > .55 && BHD_dice() < dt * 20) BHD_wick(m); if (t > 1.05) m.gone = true; } },
  snuffed: { body: .34, lies: 1, say: (m, L0, t) => ({ dim: clamp(t * 3, 0, 1), tear: [Math.cos(L0.a) * 26, Math.sin(L0.a) * 26] }), start(m, L0) { sfxAt('bhd_snuff', m); TRS_quiet(() => { const e = EL(m.el === 'phys' ? 'void' : m.el); for (let i = 0; i < 7; i++) { const a = L0.a + BHD_pm(.5), v = 60 + BHD_dice() * 90; P.add({ kind: 'ember', x: m.x, y: m.y, z: m.z, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 10 + BHD_dice() * 30, drag: 3, max: .6, color: i % 2 ? e.color : e.light }); } }); }, go(m, L0, dt, t) { m.x += Math.cos(L0.a) * 60 * dt * Math.max(0, 1 - t * 3); m.y += Math.sin(L0.a) * 60 * dt * Math.max(0, 1 - t * 3); m.z = Math.max(3, m.z - 30 * dt); if (t > .15 && t < .8 && BHD_dice() < dt * 26) BHD_wick(m); if (t > .85) m.gone = true; } },
  pinched: { body: .1, lies: 1, say: () => ({ dim: 1 }), start: () => {}, go(m, L0, dt, t) { m.vx = m.vy = m.vz = 0; if (t > .06 && t < .75 && BHD_dice() < dt * 30) BHD_wick(m); if (t > .85) m.gone = true; } },
  // any of them, in the ice: as it was caught. What was in the air breaks where it comes down
  ice: { lies: .1, low: m => (m.build === 'eye' ? BHD_R(m) : 0), start(m, L0) { L0.from0 = m.z; TRS_quiet(() => P.glints(m.x, m.y, 10, 6, '#e8fbff', 10)); sfxAt('hnd_ice_take', m, { vol: .7 }); }, go(m, L0, dt) { const low = m.build === 'eye' ? BHD_R(m) : 0; if (BHD_moves(m, dt, { f: 130, low, e: 0 }) === 'floor' && L0.from0 > 9 && m.build !== 'eye' && ED.net !== 'client') foeShatter(m, {}); } }
};
/** their names, in the order that says them over the wire (foeLiesSay, 30-foe-falls.js) */
const BHD_IDS = Object.keys(BHD_WAYS);
/** the dice of all this, which take none of the game's (TRS_quiet, 54-treasure.js) */
const BHD_dice = () => TRS_DICE(), BHD_pm = v => (BHD_dice() - .5) * 2 * v;
/** how thick an eye's ball is */
const BHD_R = m => m.body.rig.o.R * m.body.rig.o.size;
/** it goes over so many times and a half as it flies: which way over on the screen, and how long until it comes down */
function BHD_turns(m, L0, n) { const g = 520 * TUNE.gravity, vz = m.vz || 0, z = m.z || 0; L0.s = game.view.p(Math.cos(L0.a), Math.sin(L0.a), 0)[0] >= 0 ? 1 : -1; L0.turns = 2 * n - 1; L0.T = Math.max(.2, (vz + Math.sqrt(vz * vz + 2 * g * z)) / g); }
const BHD_rolled = L0 => L0.s * Math.PI * (L0.gone0 !== undefined ? L0.gone0 / 24 : L0.turns * clamp(L0.t / L0.T, 0, 1));
function BHD_landed(m, L0, hard) { L0.down = L0.t; sfxBody(m, { hard }); TRS_quiet(() => P.dust(m.x, m.y, 0, 4, { speed: 34 })); }
/** drops of it, that fly and are gone (along a: that way) */
function BHD_drops(m, n, v, a = null) { const c = BHD_colors(m); TRS_quiet(() => { for (let i = 0; i < n; i++) { const q = a === null ? BHD_dice() * TAU : a + BHD_pm(.9), k = v * (.4 + .6 * BHD_dice()); P.add({ kind: 'bit', x: m.x, y: m.y, z: (m.z || 0) + 5, vx: Math.cos(q) * k, vy: Math.sin(q) * k, vz: 50 + BHD_dice() * 80, g: 420, max: .7, size: BHD_dice() < .4 ? 2 : 1, color: [c.base, c.lt, c.dk][i % 3] }); } }); }
/** a curl of smoke off a wick */
const BHD_wick = m => TRS_quiet(() => P.add({ kind: 'dust', x: m.x + BHD_pm(1), y: m.y + BHD_pm(1), z: m.z + 2, vx: BHD_pm(5), vy: BHD_pm(5), vz: 26, g: -8, drag: 1.2, max: .8, size: 1.4, color: '#6a5a80' }));
/** flames off it: fire, and a wisp's in its own colour */
function BHD_flames(m, x, y, z, n, size, speed) { const e = m.build === 'wisp' && m.el !== 'fire' && EL(m.el === 'phys' ? 'void' : m.el); if (e && n === 1 && BHD_dice() < .5) return; TRS_quiet(() => (e ? P.smoke(x, y, z, n, { size: size * .8, speed, color: e.color, dark: e.dark, light: e.light }) : P.fire(x, y, z, n, { size, speed }))); }
function BHD_flash(m, L0) { const e = L0.el === 'storm' ? EL('storm') : m.build === 'wisp' ? EL(m.el === 'phys' ? 'void' : m.el) : EL('fire'), z = (m.z || 0) + 6; sfxAt(L0.el === 'storm' ? 'zap' : 'hnd_fire', m, { vol: .6 }); if (L0.el === 'storm') { TRS_quiet(() => { P.ring(m.x, m.y, 3, 22, e.color, .25); P.sparks(m.x, m.y, z, 14, null, { color: e.color, hot: e.light }); }); return; } BHD_flames(m, m.x, m.y, z, 5, 3.2, 30); TRS_quiet(() => { P.ring(m.x, m.y, 3, 26, e.color, .3); P.sparks(m.x, m.y, (m.z || 0) + 6, 10, null, { color: e.color, hot: e.light }); }); }
/** where a let-go balloon is off its straight way after t seconds: how fast, which way: loops that change their mind. No dice in it, so that every copy has it take the same way */
function BHD_balloonAt(m, L0, t) { const p = m.ph || 0, a = L0.a + L0.s * (5.2 * t + 1.9 * Math.sin(t * 6.1 + p) - 1.9 * Math.sin(p) + 1.1 * Math.sin(t * 13 + p * 2)); return [225 * (1 - .3 * t), a]; }
function BHD_balloon(m, L0, dt, t) {
  const [v, a] = BHD_balloonAt(m, L0, t), el = m.MON_bel || 'venom'; m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; m.vz = 0; const z = 9 + 7 * Math.sin(t * 11 + (m.ph || 0)); m.z = Math.max(1, lerp(m.z, z, Math.min(1, dt * 9))); if (BHD_moves(m, dt, { g: 0, w: .9 }) === 'wall') { L0.a = L0.a * 2 - a + Math.PI * .8; sfxAt('hnd_body_soft', m, { vol: .5, pitch: 1.5 }); }
  L0.roll = (L0.roll || 0) + dt * (game.view.p(m.vx, m.vy, 0)[0] >= 0 ? -9 : 9);   // (as it turns back its face turns back from where it was, without a jump)
  if (BHD_dice() < dt * 46) TRS_quiet(() => { const e = EL(el); P.add({ kind: 'dust', x: m.x - Math.cos(a) * 8, y: m.y - Math.sin(a) * 8, z: m.z + 6, vx: -Math.cos(a) * 60 + BHD_pm(20), vy: -Math.sin(a) * 60 + BHD_pm(20), vz: BHD_pm(14), drag: 3, max: .5, size: 1.6 + BHD_dice(), color: BHD_dice() < .5 ? e.color : e.light }); });
}
/* ---------- 5. the slain, a step at a time, and as they are drawn ---------- */
/** beast m is slain, on every copy: how it goes from here (hit: null on another copy: its pace came with the word) */
function beastFalls(m, hit) {
  const L0 = m.lies; if (!L0 || !BHD_is(m)) return false; BHD_sent(m, hit); const W = BHD_WAYS[L0.way]; if (W.start) W.start(m, L0);
  if (m.kind === 'bloater' && !m.MON_selfBurst && !m.gone) { m.MON_dying = true; m.MON_swell = Math.max(.3, m.MON_swell || 0); if (L0.ice) m.MON_bel = 'frost'; }   // (its onDie is the host's alone. The picture swells on every copy)
  return true;
}
/** what a slain beast's body is told (foeWears' words for its kind, 30-foe-acts.js) */
function BHD_lieWords(m) { const L0 = m.lies, W = BHD_WAYS[L0.way]; return W && W.say ? W.say(m, L0, L0.t || 0) : m.build === 'worm' ? { hz: m.hz, jaw: .4 } : {}; }
/** one step of a slain beast (30-monsters-core.js updateCorpses). Once it is still nothing of it is worked out again; one that is to burst yet (boom) is not still */
function beastLies(m, dt) {
  const L0 = m.lies; if (!L0.way) { if (!beastFalls(m, null)) return; } const W = BHD_WAYS[L0.way]; if (m.EXE_flat !== undefined && L0.way !== 'splat' && L0.way !== 'ice') { L0.way = 'splat'; L0.t = 0; L0.boots = m.EXE_flat; } if (L0.still || m.gone) return;
  if (L0.dark !== undefined) { L0.dark += dt; m.z = L0.z0 - L0.dark * L0.dark * 260; m.fade = clamp(1 - L0.dark * 2.2, 0, 1); if (L0.dark > .46) m.gone = true; return; }
  const t = L0.t = (L0.t || 0) + dt, low = typeof W.low === 'function' ? W.low(m) : 0; if (L0.bones) FAL_bonesStep(m, dt); else if (W.go) W.go(m, L0, dt, t); if (m.gone) return; if (m.z <= low + .05 && (m.build !== 'wisp' || L0.ice) && foeOverVoid(m)) { L0.dark = 0; L0.z0 = m.z; if (L0.ring) L0.ring.cancelled = true; return; }   // (a wisp burns out where it hangs, but one in the ice falls like a stone)
  const boom = L0.boom === undefined ? W.boom : L0.boom; if (boom !== undefined && t >= boom) { if (L0.ring) L0.ring.cancelled = true; if (ED.net !== 'client') MON_burst(m, L0.src || null); else m.gone = true; return; } if (L0.bones) return;   // (the ice broke first: its pieces fly, the fuse runs all the same)
  if (!(W.body !== undefined && t > W.body) && (!OPT.lod || isVisible(m))) { const w = BHD_lieWords(m); if (L0.ice) { /* (as it was caught) */ } else if (m.blob) m.blob.update(dt, w); else if (m.body && m.body.update) { if (L0.way === 'crushed') { const R = m.body.rig; R.sq = -.35; R.sqV = 0; } m.body.update(dt, m); } }
  if (m.build !== 'wisp' && !L0.ice) BHD_fumes(m, L0, dt, t); if (W.lies !== undefined && boom === undefined && t > W.lies + (L0.down || 0) * .5 && BHD_rests(m, low) && !(L0.parts && L0.parts.some(p => !p.lies))) { L0.still = true; L0.key = {}; }
}
/** what is seen on it as it dies and a while after, by what killed it: as on a person's body (FAL_dies, 30-foe-falls.js), and no larger than it is */
function BHD_fumes(m, L0, dt, t) {
  if (!L0.char && (L0.el === 'phys' || L0.el === 'fire')) return; const R = (m.r || 5) * (m.scale || 1), at = n => BHD_dice() < dt * n, x = m.x + BHD_pm(R * .8), y = m.y + BHD_pm(R * .55), z = (m.z || 0) + (t < .6 ? BHD_dice() * R * 1.6 : 1 + BHD_dice() * 3);
  TRS_quiet(() => {
    if (L0.char) { if (t < .9 && at(9)) P.fire(x, y, z, 1, { size: 1.5, speed: 7 }); if (t > .7 && t < 2.6 && at(4)) P.smoke(x, y, 3, 1, { size: 1.8, color: '#4a4048', dark: '#1a1418', light: '#6a6068' }); }
    else if (L0.el === 'storm') { if (t < 1.2 && at(t < .3 ? 26 : 7)) P.sparks(x, y, z, 2, null, { color: '#ffe45a', hot: '#ffffff' }); } else if (L0.el === 'venom') { if (t < 2 && at(8)) P.add({ kind: 'dust', x, y, z: 2, vz: 9, g: -5, drag: 3, max: .5, size: 1.1, color: '#8ae04a' }); }
    else if (L0.el === 'void' && t < 1.6 && at(12)) P.add({ kind: 'ember', x, y, z, vz: 24, drag: 1.5, max: .7, color: '#b070ff' });
  });
}
/** the two halves of a slime that a blade went through: the crown slides off along the blow, plops down beside, and both run out */
function BHD_drawHalves(m, g, ox, oy, view0) {
  const b = m.blob, L0 = m.lies, t = L0.t, C = b.C, tb = E.tones(C.base), F = BHD_frame(b, ox, oy, view0), { rx, ry, cx, cy, view, sc, R } = F, u = clamp((t - .05) / .25, 0, 1), run = clamp((t - .36) / .24, 0, 1), side = view.p(Math.cos(L0.a), Math.sin(L0.a), 0), l = Math.hypot(side[0], side[1]) || 1, n = 12, tilt = .24 * (side[0] >= 0 ? 1 : -1);
  const arc = (a0, a1, X, Y, w, h) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n); return [X + Math.cos(a) * w, Y + Math.sin(a) * h]; }), piece = (P0, X, Y) => { px.poly(g, P0, C.dk); px.poly(g, P0.map(p => [X + (p[0] - X) * (1 - 1.4 / rx) + .4, Y + (p[1] - Y) * (1 - 1.6 / ry) - .5]), C.base); };
  // what stands: from the cut down
  const lowH = ry * (1 - .62 * run), lowW = rx * (1 + .42 * run), ly = cy + ry - lowH, wob = Math.sin(t * 36) * Math.exp(-t * 9) * 1.4; { const P0 = arc(-tilt, Math.PI - tilt, cx + wob, ly, lowW, lowH); piece(P0, cx + wob, ly + lowH * .4); px.ell(g, cx + wob, ly + 1, lowW * .5, lowH * .26, tb.sh); const top = arc(0, TAU, cx + wob, ly, lowW * .97, Math.max(1.5, ry * .2 * (1 - run))); px.poly(g, top.map(p => [p[0], p[1] + (p[0] - cx) * -tilt * .5]), C.dk); px.poly(g, top.map(p => [cx + wob + (p[0] - cx - wob) * .86, p[1] + (p[0] - cx) * -tilt * .43]), tb.lt); }
  // and its crown, on its way
  const d = E.ease.outQuad(u) * R * 2.05 * sc, X = cx + side[0] / l * d, fall = E.ease.inQuad(clamp((u - .25) / .75, 0, 1)), Y = lerp(cy - ry * .08, oy + side[1] / l * d * .9 - 1, fall), sq = u >= 1 ? 1 - .4 * Math.exp(-(t - .3) * 14) : 1, w = rx * .98 * (1 + .45 * run) * (2 - sq), h = ry * .92 * sq * (1 - .72 * run), T = tilt * (1 + u * 1.6 * (1 - fall));
  const P1 = arc(Math.PI - T, TAU - T, X, Y, w, h); piece(P1, X, Y - h * .4); px.ell(g, X + w * .3, Y - h * .55, Math.max(1, w * .34), Math.max(.7, h * .24), C.lt); px.rect(g, X + w * .42, Y - h * .68, 2, 1, C.spec);
  for (const s of [-1, 1]) BHD_eye(g, t < .2 ? 'wide' : 'x', Math.round(X + s * w * .36), Math.round(Y - h * .3), s, rx > 7, C, 0, 0, b.t);
}
/** a slime bursts: globs of it, each on a way of its own, and where it comes down it stays */
function BHD_globs(m, L0) {
  const R = m.blob ? m.blob.o.R * m.blob.scale : m.r, n = 9, v0 = Math.hypot(m.vx, m.vy), out = L0.parts = []; let seed = Math.floor((m.ph || 0) * 1e4) + 1; const dice = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (dice of its own, begun from its ph: every copy has the same)
  for (let i = 0; i < n; i++) { const a = i * 2.4 + dice(), k = 34 + dice() * 74, on = .35 + dice() * .75; out.push({ x: m.x + Math.cos(a) * R * .5, y: m.y + Math.sin(a) * R * .5, z: (m.z || 0) + R * (.5 + dice()), vx: Math.cos(a) * k + Math.cos(L0.a) * v0 * on, vy: Math.sin(a) * k + Math.sin(L0.a) * v0 * on, vz: 80 + dice() * 130, w: R * (.2 + dice() * .26), lies: false }); } m.vx = m.vy = m.vz = m.z = 0;
}
function BHD_globsStep(m, L0, dt) {
  const M = ED.L && ED.L.map; let on = false; for (const p of L0.parts) {
    if (p.lies) continue; on = true; p.vz -= 520 * dt; const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt; if (M && foeWall(nx, ny, p.z)) { p.vx = p.vy = 0; if (!p.stuck) { p.stuck = true; p.vz = Math.min(0, p.vz); sfxAt('bst_squelch', p, { vol: .25, pitch: 1.8 }); } p.vz = Math.max(p.vz, -46); } else { p.x = nx; p.y = ny; } p.z += p.vz * dt;   // (against a wall it sticks, and slides down it)
    if (p.z <= 0) { p.z = 0; p.lies = true; p.t = L0.t; if (M && M.floorAt && M.floorAt(p.x, p.y) === 'pit') p.lost = true; else L0.pic = null; }
  } if (!on && !L0.ran) { L0.ran = true; L0.pic = null; }
}
/** the colours beast m is of, for what is left of it on the floor */
const BHD_ICHOR = { webspinner: '#c8d870', burrower: '#c8a060', eye: '#c84a6a' };
function BHD_colors(m) { if (m.blob) return m.blob.C; const c = BHD_ICHOR[m.kind] || (m.build === 'wisp' ? EL(m.el === 'phys' ? 'void' : m.el).color : '#9ad84a'); return m.BHD_c || (m.BHD_c = { base: E.shade(c, -.25), lt: c, dk: E.shade(c, -.6), spec: E.shade(c, .5) }); }
/** what is on the floor of beast m, as it lies there: a pool with a ragged edge, one for each place it ran to, its drops, and what does not run lying in it (horns, ears, wings, a skull). Painted once and kept; u: how far it has run by now */
function BHD_goo(m, r, alpha, u) {
  const L0 = m.lies, view = r.view, q = Math.ceil(clamp(u, .2, 1) * 5) / 5, id = view.id + view.yawDeg + '|' + view.scale + '|' + q; let K = L0.pic; if (!K || K.id !== id) K = L0.pic = BHD_gooPic(m, view, q, id); if (!K.cv) return;
  r.decal(g => { const [X, Y] = r.w(m.x, m.y, 0); g.globalAlpha = alpha; g.drawImage(K.cv, Math.round(X) - K.x, Math.round(Y) - K.y); g.globalAlpha = 1; });
}
function BHD_gooPic(m, view, u, id) {
  const L0 = m.lies, W = BHD_WAYS[L0.way], b = m.blob, C0 = BHD_colors(m), crust = !!W.crust, C = crust ? { dk: '#120c10', base: '#2c2024', lt: '#5a4038', spec: '#ff8a3a' } : C0, sc = view.scale, S = b ? b.o.R * b.scale : m.r * (m.scale || 1), small = m.build !== 'blob', R0 = S * (crust ? .8 : small ? 1.05 : 1), n0 = i => { const v = Math.sin((i + 1) * 12.9898 + (m.ph || 0) * 78.233) * 43758.5453; return v - Math.floor(v); };
  const spots = [], add = (x, y, k, i) => spots.push([x, y, k, i]); if (L0.way === 'bursts') { add(0, 0, .75, 0); (L0.parts || []).forEach((p, i) => { if (p.lies && !p.lost) add(p.x - m.x, p.y - m.y, p.w / R0 * 1.25, i + 1); }); } else if (L0.way === 'halves') { add(0, 0, 1.05, 0); add(Math.cos(L0.a) * S * 2, Math.sin(L0.a) * S * 2, .95, 1); } else add(0, 0, crust ? .95 : 1.12, 0);
  const far = Math.max(...spots.map(p => Math.hypot(p[0], p[1]) + p[2] * R0 * 2.4)) + 3, w = Math.ceil(far * sc * 2) + 6, h = Math.ceil(far * sc * 2 * Math.max(.3, Math.abs(Math.sin(view.pitch)))) + 14, cv = E.mkCanvas(w, h), g = E.ctx2d(cv), X = w >> 1, Y = (h >> 1) + 3, at = (x, y) => { const p = view.p(x, y, 0); return [X + p[0], Y + p[1]]; }, run = .55 + .45 * u;
  const edge = (i, a, big) => { let v = .93 + .05 * Math.sin(a * 3 + i * 2 + m.ph) + .04 * Math.sin(a * 8 + i); if (big) for (let j = 0; j < 7; j++) { const c = (j + .95 * n0(j + i * 40)) * TAU / 7, d = E.angDiff(a, c) / (.1 + .13 * n0(j + 25 + i * 40)); v += (crust ? .22 : .1 + .55 * n0(j + 9 + i * 40) * n0(j + 17 + i * 40)) / (1 + d * d * d * d); } return v; };
  const ring = ([x, y, k, i], f, out = 0, up = 0) => { const n = k > .6 ? 44 : 14, c = at(x, y); return Array.from({ length: n }, (_, j) => { const a = j * TAU / n, d = R0 * k * run * f * edge(i, a, k > .6), p = at(x + Math.cos(a) * d, y + Math.sin(a) * d), dx = p[0] - c[0], dy = p[1] - c[1], l = Math.hypot(dx, dy) || 1; return [p[0] + dx / l * out, p[1] + dy / l * out - up]; }); };
  for (const p of spots) px.poly(g, ring(p, 1, 1.2), '#140c1c'); for (const p of spots) px.poly(g, ring(p, 1), C.dk); for (const p of spots) px.poly(g, ring(p, p[2] > .6 ? .84 : .72, 0, 1), C.base);
  for (const [x, y, k, i] of spots) if (k > .6) {
    for (let j = 0; j < (crust ? 4 : 7); j++) { const a = j * TAU / 7 + n0(j + 20 + i * 9), d = R0 * k * run * (1.45 + .85 * n0(j + 30 + i * 9)), p = at(x + Math.cos(a) * d, y + Math.sin(a) * d), v = (.5 + .8 * n0(j + 40)) * sc; px.ell(g, p[0], p[1], v + 1, v * .6 + 1, '#140c1c'); px.ell(g, p[0], p[1], v, Math.max(.6, v * .6), j % 2 ? C.base : C.dk); }
    const c = at(x, y); if (!crust) for (const [a, d] of [[3.6, .55], [4.1, .7], [4.6, .62], [5.3, .5]]) px.rect(g, c[0] + Math.cos(a) * R0 * k * d * sc, c[1] + Math.sin(a) * R0 * k * d * .5 * sc, Math.max(1, Math.round(sc)), 1, C.lt); else for (let j = 0; j < 5; j++) { const a = j * 1.3 + n0(j), p = at(x + Math.cos(a) * R0 * .6, y + Math.sin(a) * R0 * .6), e = at(x + Math.cos(a + .5) * R0 * .15, y + Math.sin(a + .5) * R0 * .15); px.line(g, p[0], p[1], e[0], e[1], j % 2 ? C.dk : C.lt); }
  }
  const o = b && b.o, bit = (x, y, col, l) => { const p = at(x * R0, y * R0), e = [p[0] + (x < 0 ? -l : l) * sc, p[1] - .9 * sc]; px.poly(g, [[p[0] - 1.3 * sc, p[1] + 1], [e[0], e[1]], [p[0] + 1.3 * sc, p[1] + 1.2 * sc]], '#140c1c'); px.poly(g, [[p[0] - 1 * sc, p[1]], [e[0], e[1]], [p[0] + 1 * sc, p[1] + .8 * sc]], col); };
  if (typeof L0.boots === 'number') for (const s of [-1, 1]) { const f = L0.boots, p = at(-Math.sin(f) * 2.3 * s, Math.cos(f) * 2.3 * s); px.ell(g, p[0], p[1], 1.9 * sc, 1.1 * sc, C.dk); }
  if (o && o.wings && !crust) for (const s of [-1, 1]) { const wt = E.tones(C0.wing || C0.dk), c = at(0, 0), p = (x, y) => [c[0] + s * x * R0 * sc, c[1] + y * R0 * sc]; px.poly(g, [p(.7, -.1), p(1.7, -.75), p(2.5, -.15), p(2, .25), p(1.4, .1), p(.9, .5)], wt.sh); px.line(g, ...p(.7, -.1), ...p(1.7, -.75), wt.lt); }
  if (o && o.horns) { bit(-.75, -.25, C0.horn || '#e8dcc0', 3.2); bit(.7, .35, C0.horn || '#e8dcc0', 3.2); } if (o && o.ears && !crust) { bit(-.75, -.3, C0.dk, 3.4); bit(.8, -.25, C0.dk, 3.4); }
  if (m.kind === 'mireslime' && !m.MON_tier) { const c = at(R0 * .1, R0 * .1), k = R0 * .24 * sc; px.disc(g, c[0], c[1] - 2, k + 1, '#140c1c'); px.disc(g, c[0], c[1] - 2, k, '#d8cfb4'); px.rect(g, c[0] - k * .5, c[1] - 2 + k * .6, k, Math.max(1, k * .5), '#c8bfa4'); px.disc(g, c[0] - k * .4, c[1] - 2, Math.max(.6, k * .22), '#2a2018'); px.disc(g, c[0] + k * .4, c[1] - 2, Math.max(.6, k * .22), '#2a2018'); }
  return { id, cv, x: X, y: Y };
}
/** a slain beast, whichever way it went: darkened as the dead are (FAL_dim), under whoever stands, one kept picture once it is still */
function beastLiesDraw(m, r, alpha) {
  const L0 = m.lies, W = BHD_WAYS[L0.way]; if (!W || m.gone) return; if (L0.dark !== undefined) alpha *= m.fade === undefined ? 1 : m.fade; const t = L0.t || 0, s = m.scale || 1, view = r.view, lies = L0.still, fl = m.flash > 0, [col, k0] = L0.ice ? ['#000000', 0] : FAL_dim(m), k = m.build === 'wisp' ? 0 : k0;
  if (W.goo !== undefined && t >= W.goo && m.build !== 'wisp' && !foeInWater(m.x, m.y)) BHD_goo(m, r, alpha, (t - W.goo) / .22);
  for (const p of L0.parts || []) if (!p.lies && !L0.melts && r.visible(p.x, p.y, p.z)) { const C = BHD_colors(m); r.shadow(p.x, p.y, p.w, .3 * alpha); r.queue(p.x, p.y, p.z, g => { const [X, Y] = r.w(p.x, p.y, p.z), q = p.w * view.scale, a = clamp(Math.abs(p.vz) / 260, 0, .5); px.ell(g, X, Y, q * (1 - a * .5) + 1, q * (1 + a) + 1, '#140c1c'); px.ell(g, X, Y, q * (1 - a * .5), q * (1 + a), C.dk); px.ell(g, X - .4, Y - .6, Math.max(.6, q * .7), Math.max(.6, q * .7 * (1 + a)), C.base); px.dot(g, X + q * .3, Y - q * .4, C.spec || C.lt); }); }
  if (W.body !== undefined && t > W.body) return; if (m.build === 'wisp') { r.actor(m.x, m.y, m.z, (g, ox, oy) => ailThrough(m, () => BHD_flame(g, ox, oy, m, r, 1)), { rim: false, alpha, emissive: L0.ice ? false : 1, outline: L0.ice, outlineColor: L0.ice ? FAL.frost : undefined }); return; }
  const n = Math.ceil(26 * s * view.scale), o = { own: true, flash: fl ? FLASH : undefined, flashMix: .3, alpha, outline: OPT.outlines !== false && !PERF.low, outlineColor: L0.ice ? FAL.frost : undefined, rim: !!L0.ice, top: foeVeils(m), bias: -1, every: fl ? 1 : lies || L0.ice ? 1e9 : 1, key: L0.key || (L0.ice ? L0 : m) };
  if (!(L0.way === 'crushed' || (W.goo !== undefined && t >= W.goo && m.build === 'blob'))) r.shadow(m.x, m.y, (m.body && m.body.shadow || m.r + 1) * (m.build === 'worm' ? .01 : 1) * (m.z > 0 ? Math.max(.4, 1 - m.z * .02) : 1), .45 * alpha);
  const paint = W.draw ? (g, ox, oy) => W.draw(m, r, g, ox, oy, view) : m.blob ? (g, ox, oy) => { m.blob.draw(g, ox, oy, view); if (m.drawExtra) m.drawExtra(g, ox, oy, view); } : m.build === 'worm' ? null : (g, ox, oy) => m.body.rig.draw(g, ox, oy, view);
  if (paint) { r.actor(m.x, m.y, m.z, (g, ox, oy) => ailThrough(m, () => { paint(g, ox, oy); if (k > .01) FAL_dark(g, ox - n, oy - n * 1.4, 2 * n, Math.ceil(2.4 * n), col, k); }), o); if (L0.ice) BHD_iced(m, r); return; }
  // a worm: one picture of all of it as it lies; until then each of its parts by itself, before and behind whoever stands among them
  const rig = m.body.rig; if (!lies || L0.ice) { rig.draw(r, m, alpha, k > .01 ? [col, k] : null); return; }
  r.actor(m.x, m.y, 0, (g, ox, oy) => { const [X, Y] = r.w(m.x, m.y, 0), q = Object.create(r, { w: { value: (x, y, z) => { const p = r.w(x, y, z); return [p[0] - Math.round(X) + ox, p[1] - Math.round(Y) + oy]; } } }); rig.whole(g, q); if (k > .01) FAL_dark(g, ox - 2 * n, oy - 2 * n, 4 * n, 4 * n, col, k); }, Object.assign(o, { margin: 90 })); rig.holesDraw(r, alpha);
}
/** the slab and the shards about one that stands dead in its ice, as about one that lives (30-foe-ails.js) */
function BHD_iced(m, r) { const F = AIL_frame(m, r), back = [], fore = []; if (!F) return; AIL_crust(m, r, F, back, fore); const o = F.o; r.queue(o[0], o[1], o[2], g => { for (const f of back) f(g); }, { bias: -1.03 }); r.queue(o[0], o[1], o[2], g => { for (const f of fore) f(g); }, { bias: -.97 }); }
/** a beast of ice is struck: it is lumps of ice, as a person's body is (FAL_lumps, 30-foe-falls.js, whose bones and lumps these are) */
function BHD_lumps(m, ang) {
  const S = (m.r || 5) * (m.scale || 1), n = clamp(Math.round(S * 1.1), 3, 9), q = (a, b) => a + BHD_dice() * (b - a), out = []; for (let i = 0; i < n; i++) { const t = i * 2.4 + q(0, 1), d = S * q(.1, .8), v = q(22, 74), on = ang === null ? 0 : q(8, 52); out.push({ kind: 'ice', x: m.x + Math.cos(t) * d, y: m.y + Math.sin(t) * d, z: (m.z || 0) + S * q(.2, 1.4), l: S * q(.28, .5), yaw: q(0, TAU), tip: 0, w: S * q(.2, .36), s: Array.from({ length: 8 }, () => q(.62, 1.12)), vx: Math.cos(t) * v + (ang === null ? 0 : Math.cos(ang) * on), vy: Math.sin(t) * v + (ang === null ? 0 : Math.sin(ang) * on), vz: q(40, 130), wy: q(-8, 8), wt: 0 }); }
  Object.assign(m.lies, { ice: false, bones: true, parts: out, busy: true, key: null, melts: 5.2, broke: m.deadT, still: false }); m.vx = m.vy = m.vz = m.z = 0;
}
/** a bloater slain (its onDie, 31-monsters.js): the ring of its burst goes where it goes, and it bursts at the end of its way. src: who has it to his name */
function BHD_bloats(m, src) {
  const L0 = m.lies; L0.src = src; L0.ring = BHD_warn(m, L0.boom); sfx('monSwell', { vol: .4, pitch: 1.6 });
}
/** the slain one's warning. Send the monster itself: a pair of getters sent as plain numbers stayed where the blow fell */
function BHD_warn(m, dur) {
  if (!m || m.kind !== 'bloater' || m.gone || !(dur > 0)) return;
  return FX.telegraph({ shape: 'circle', x: m.x, y: m.y, r: MON_BURST_R * m.scale, dur, follow: { alive: true, get x() { return m.x; }, get y() { return m.y; } } });
}
/* ---------- 6. struck, knocked down, and sent off like a ball ---------- */
/** beast m flinches from a blow that goes that way (ang), kb hard: jelly wobbles over, a spider is knocked over its own feet, a worm's neck whips aside, an eye is jerked round, a wisp streams. Its face says so for a moment (m.BHD_hit). A worm that the blow drags out of its hole lies on the floor from its neck back till it dives (m.BHD_out): where it breaks the ground is another place then, and its holes throw dice, so play has changed */
function beastFlinch(m, ang, kb) { if (!BHD_is(m) || !m.alive || m.st.freeze) return; m.BHD_hit = ED.t; const k = clamp((kb || 0) / 90, .35, 2); if (m.build === 'worm' && (kb || 0) > 20 && m.ai.state !== 'dive') { m.BHD_out = true; MOV.applied = true; } if (m.blob) BHD_wobble(m, ang, kb || 30); else if (m.body && m.body.jolt) m.body.jolt(ang, m.build === 'crawler' ? 46 * k * m.body.rig.o.size : m.build === 'eye' ? .55 + .4 * k : m.build === 'worm' ? 4 + 4 * k : 12 * k); }
BUS.on('hit', e => { const m = e.tgt, h = e.hit; if (MOV.off || m.team !== 'foe' || (h.tags || []).includes('dot')) return; beastFlinch(m, h.ang !== undefined ? h.ang : h.src && h.src.x !== undefined ? angTo(h.src, m) : m.facing + Math.PI, h.kb); }, 'global');
const BHD_smarts = m => Math.abs(ED.t - (m.BHD_hit === undefined ? -9 : m.BHD_hit)) < .2;   // (either way: the world's clock begins anew as he comes back from home)
def('foeWears', 'smarts', { rank: 45, when: m => BHD_is(m) && m.alive && !m.act && BHD_smarts(m), blob: () => ({ eyes: 'wince' }), eye: () => ({ wide: 1 }), wisp: () => ({ gut: 1 }) });
/** how long beast m, launched, has been over in the air, as a share of its flight (each copy by what it sees): 0 to 1 */
function BHD_aloft(m) { let F = m.BHD_air; const g = 520 * TUNE.gravity, vz = m.vz || 0; if (!F || vz > F.vz + 60 || !(Math.abs(ED.t - F.at) < .3)) F = m.BHD_air = { t0: ED.t, T: Math.max(.2, (vz + Math.sqrt(Math.max(0, vz * vz + 2 * g * (m.z || 0)))) / g), s: game.view.p(m.vx, m.vy, 0)[0] >= 0 ? 1 : -1 }; F.vz = vz; F.at = ED.t; return clamp((ED.t - F.t0) / F.T, 0, 1); }
/** over and over through the air, its limbs going */
const BHD_TOSSED = { blob: m => { const u = BHD_aloft(m); return m.blob.o.feet || m.blob.o.wings ? { roll: m.BHD_air.s * TAU * u * (m.BHD_air.T > .6 ? 1 : .5), run: 1, eyes: 'wide', mouth: 'o', out: .8, flap: .4 } : { eyes: 'wide', mouth: 'o', squash: .2 * Math.cos(u * 9), lean: [clamp(-m.vx / 160, -.7, .7), clamp(-m.vy / 160, -.7, .7)] }; },
  crawler: m => ({ over: BHD_aloft(m) > .15 ? 1 : 0, kick: 1, fang: 1 }), eye: m => ({ rolls: [Math.atan2(m.vy, m.vx), Math.max(90, Math.hypot(m.vx, m.vy))], limp: .6, wide: 1 }), wisp: m => ({ gut: 1, dim: .3, tear: [-m.vx * .09, -m.vy * .09] }), worm: m => ({ hz: 12, jaw: 1, sway: null, lay: BHD_along0(m, Math.atan2(m.vy, m.vx) + ED.t * 9, { bend: .5, hang: 6, wave: .9, t: ED.t }) }) };
def('foeWears', 'tossed', { rank: 15, when: m => m.air && !m.act && BHD_is(m) && !m.st.freeze, ...BHD_TOSSED }); for (const K of ['blob', 'crawler', 'eye', 'wisp', 'worm']) { const W = REG.foeActs.launched.wear; W[K] = m => (BHD_is(m) ? BHD_TOSSED[K](m) : null); }

/** which way a beast goes over that lies so (lie: 30-foe-falls.js, by the side it was struck on) */
const BHD_layWay = (m, lie) => (m.facing || 0) + (lie === 'face' ? 0 : lie === 'left' ? -Math.PI / 2 : lie === 'right' ? Math.PI / 2 : Math.PI);
/** how a beast is on the floor, laid there by a blow heavy for its weight (the act 'floored', 30-foe-falls.js, by the same rule as a person), u of the way through: to .5 it is down, to 1 it gets up. Jelly is a flat cake of itself, and draws itself up again; an imp stands
 *  on its horns, which are stuck, and its feet run; a bat beats the floor with its wings; a bloater lies on its side and rolls to and fro; a spider has its legs in the air; a worm lies along the floor from its hole; an eye rolls about, a wisp is an ember */
function BHD_floorWear(m, u, a) {
  const w = clamp((u - .5) * 2, 0, 1), up = u >= .5, t = ED.t + (m.ph || 0), s = (m.ph || 0) > Math.PI ? 1 : -1, lie = FAL_lie(m, a);
  if (m.build === 'blob') {
    if (m.kind === 'imp') return { roll: s * Math.PI * (up ? 1 - E.ease.inOut(clamp(w * 1.5 - .3, 0, 1)) : E.ease.outQuad(clamp(u / .16, 0, 1))), run: up ? 1 - w : 1, eyes: up ? 'dizzy' : 'wide', mouth: 'o', squash: up ? .3 * Math.sin(Math.PI * clamp(w * 1.5 - .3, 0, 1)) : 0, lean: up || u < .16 ? undefined : [.3 * Math.cos(t * 13), .3 * Math.sin(t * 13)] };
    if (m.kind === 'bat') return { roll: s * Math.PI * (up ? 1 - E.ease.inOut(w) : clamp(u / .14, 0, 1)), out: up ? 1 - w : .72 + .28 * Math.sin(t * 21), flap: up ? w : 0, run: 1, eyes: up ? 'shut' : 'dizzy' };
    if (m.kind === 'bloater') return { roll: s * (up ? 1.4 * (1 - E.ease.inOut(w)) : 1.4 * clamp(u / .16, 0, 1) + .35 * Math.sin(t * 5)), run: up ? 1 - w : 1, eyes: 'wide', mouth: 'o' };
    return { flat: u < .4 ? 1 : 0, sag: up ? 0 : .3, eyes: u < .26 ? 'x' : u < .55 ? 'dizzy' : 'shut', squash: up ? .34 * Math.sin(Math.PI * clamp(w * 1.4, 0, 1)) : 0, limp: up ? 0 : 1, flap: up ? w : 0 };
  }
  if (m.build === 'crawler') return up ? { over: w > .3 ? 0 : 1, kick: w < .5 ? 1 : 0, crouch: w > .5 ? 1 - w : 0, fang: .6 } : { over: 1, kick: 1, curl: 0, fang: 1, hurt: 0 };
  if (m.build === 'worm') return { hz: m.hz, jaw: .55 + .3 * Math.sin(t * 7), sway: null, writhe: up ? 0 : .5, lay: up && w > .55 ? undefined : BHD_topple(BHD_layWay(m, lie), up ? 1.2 * (1 - w) : clamp(u / .2, 0, 1.2), false) };
  if (m.build === 'eye') return { limp: up ? 1 - w : 1, dizzy: up ? 1 - w : 1, shut: up ? .5 * (1 - w) : .3, look: null, charge: 0, rolls: !up && Math.hypot(m.vx, m.vy) > 14 ? [Math.atan2(m.vy, m.vx), Math.hypot(m.vx, m.vy)] : null };
  return { dim: up ? .85 * (1 - w) : .85, gut: 1 - w * .6 };
}
/** a spider about to spring, reared up or down on its hind legs, is off its balance: a blow with any weight in it turns it over, and there it lies longer, open: what strikes it then is worth TUNE.flipHit. (hit has struck foe m: foeReact) True: it did */
const BHD_poised = m => m.build === 'crawler' && !!m.ai && !m.act && (m.ai.state === 'crouch' || m.ai.spit > 0 || (m.bp && m.bp.rear > .5)), BHD_openTo = m => !!m.act && m.act.name === 'flipped' && m.act.u < .55;
function beastFlips(m, hit) {
  if (!BHD_is(m) || m.air || !((hit.kb || 0) > 24 || hit.up) || !(TUNE.flipHit > 0) || !m.BHD_was || !foeMay(m)) return false; const ang = hit.ang !== undefined ? hit.ang : angTo(hit.src || m, m), a = foeAct(m, { name: 'flipped', rig: { lie: E.lieBy(foeFrom(m, hit)) }, c: 0, len: FAL_len('back') + TUNE.floorTime + .85 }); if (!a) return false; MOV.applied = true; foeTold('felled', { m, by: hit.src || foeCredit(m) });
  m.vx = Math.cos(ang) * 58; m.vy = Math.sin(ang) * 58; m.vz = 96 / Math.sqrt(m.mass || 1); m.z = Math.max(m.z, .5); m.air = true; BHD_flipFx(m); return true;
}
def('foeActs', 'flipped', Object.assign({}, REG.foeActs.floored));   // (as the floor has it: its kind says that it lies open, on every copy)
BUS.on('spawn', e => { const m = e.m; if (BHD_is(m) && m.build === 'crawler') MON_guard(m, (hit, amt) => (BHD_openTo(m) && heroOf(hit.src) ? amt * TUNE.flipHit : amt)); }, 'global');
/** how that looks and sounds, on every copy (one of NET_MAKERS) */
function BHD_flipFx(m) { sfxAt('bst_hiss', m, { pitch: 1.7, vol: .7 }); sfxAt('hnd_body_soft', m, { pitch: 1.4, vol: .6 }); game.freeze(.045); shake(1.6); TRS_quiet(() => { P.ring(m.x, m.y, 3, 20, '#ffe070', .28); P.dust(m.x, m.y, 0, 5, { speed: 40 }); }); }

/** a round body sent off like a ball: the act 'bowled'. A bloater goes with its fuse running and bursts on whom it meets, or when that is out; an eye goes through whoever stands in its way like a bowl, each once, and comes to rest. ang, v: which way and how fast; by: whose doing */
function BHD_bowl(m, ang, v, by, indirect = false, landing = false) {
  const bloat = m.kind === 'bloater', u0 = bloat && m.ai.swell !== undefined ? clamp(m.ai.swell / 1.05, 0, .9) : 0, a = foeAct(m, { name: 'bowled', indirect, way: ang, v, v0: v, u: bloat ? u0 : 0, fuse: bloat ? Math.max(.55, 1.05 * (1 - u0) + .2) : 0, thrower: by, met: new Set([m]), vz: 70, u0 }); if (!a) return null;
  MOV.applied = true; m.flungBy = by; m.vx = Math.cos(ang) * v; m.vy = Math.sin(ang) * v; if (bloat) { a.ring = FX.telegraph({ shape: 'circle', x: m.x, y: m.y, r: MON_BURST_R * m.scale, dur: a.fuse, owner: m, follow: m }); sfxAt('monSwell', m, { vol: .6, pitch: 1.3 }); } sfxAt('kick', m, { vol: .7 }); sfxAt('hnd_whoosh', m, { vol: .5, pitch: 1.2 });
  // Changing from a flight to a roll is the contact with the ground, not a second launch.
  if (landing) { a.last = true; foeTold('crashed', { m, by, ang, speed: v, into: 'floor', indirect }); }
  else foeTold('hurled', { m, by, ang, speed: v, indirect });
  return a;
}
def('foeActs', 'bowled', { rank: 4, noMind: true, noFall: true, noFlinch: true,
  update(own, m, a, dt) {
    const bloat = m.kind === 'bloater', low = 0, by = a.thrower, near = m.r + 3; if (!(m.z > 1) && foeOverVoid(m)) { if (a.last) return BHD_spent(m, by); if (m.canFly) endFoeAct(m, 'flew' /* not words */); m.kbT = Math.max(m.kbT, .1); return false; }   // (over a drop there is no floor to roll on: what has wings has them again, a thrown eye is done for, and the rest fall)
    a.vz -= 520 * TUNE.gravity * dt; m.z += a.vz * dt; if (m.z <= low) { m.z = low; if (a.vz < -60) { a.vz *= -.45; sfxAt('hnd_body_soft', m, { vol: .4, pitch: 1.3 }); } else a.vz = 0; } a.v = Math.max(0, a.v - (bloat ? 46 : 74) * dt * (m.traction === undefined ? 1 : m.traction));
    let c = Math.cos(a.way), s = Math.sin(a.way); const r = m.r + 2 + a.v * dt, wx = foeWall(m.x + Math.sign(c) * r, m.y, m.z), wy = foeWall(m.x, m.y + Math.sign(s) * r, m.z), t = foeThing(m, c, s, 2);
    if ((wx && Math.abs(c) > .2) || (wy && Math.abs(s) > .2) || t) {
      const ang = a.way, speed = a.v, indirect = a.indirect;
      if (t && t.hittable && !a.met.has(t)) {
        a.met.add(t); hitThing(t, bodyHit({ src: by, amount: flungHit(by, .9), el: 'phys', kb: 60, ang, indirect }));
        if (bloat) { BHD_pops(m, by); return true; }
      }
      if (t) { const q = Math.atan2(m.y - t.y, m.x - t.x); a.way = 2 * q - a.way + Math.PI; }
      else { if (wx) c = -c; if (wy) s = -s; a.way = Math.atan2(s, c); }
      a.v *= .72; BHD_bumpFx(m);
      // A hard bounce has the same threshold as bowling over a foe. No extra damage or second thud.
      if (speed > 48) foeTold('crashed', { m, by, into: t ? 'thing' : 'wall', who: t || null, ang, speed, indirect });
      if (!m.alive || m.act !== a) return false;
      c = Math.cos(a.way); s = Math.sin(a.way);
    }
    m.vx = c * a.v; m.vy = s * a.v; m.kbT = Math.max(m.kbT, .05); let popped = false;
    if (a.v > 48) eachEnemy('hero', m.x, m.y, near, q => {
      if (popped || a.met.has(q) || Math.abs((q.z || 0) - m.z) > 16) return; a.met.add(q); const to = E.lerpAng(a.way, Math.atan2(q.y - m.y, q.x - m.x), .55); if (bloat) { popped = true; return; }
      foeCrash(m, { into: 'foe', who: q, by, shown: by, ang: to, speed: a.v, hit: { src: by, indirect: a.indirect, amount: flungHit(by, TUNE.bowlHit), el: 'phys', kb: 190, up: 80, stun: .4, ang: to, tags: ['body'] } }); a.v *= q.boss || (q.mass || 1) > 2.5 ? .4 : .9;
    });
    if (popped) { BHD_pops(m, by); return true; } if (bloat) { a.u = Math.min(1, a.u + dt / a.fuse * (1 - a.u0)); m.MON_swell = .35 + .9 * a.u; if (a.u >= 1) BHD_pops(m, by); return true; } a.u = clamp(1 - a.v / a.v0, 0, 1); if (a.v > 16) return true; return a.last ? BHD_spent(m, by) : false;
  },
  struck(hit, m, a) { if (!hit || !((hit.kb || 0) > 40) || hit.ang === undefined) return; a.way = hit.ang; a.v = Math.max(a.v, BHD_speed(hit)); a.vz = Math.max(a.vz, 60); a.met = new Set([m]); const h = heroOf(hit.src); a.indirect = !h || HPW_after(hit); if (h) a.thrower = m.flungBy = h; sfxAt('kick', m, { vol: .5 }); },   // (kicked on)
  end(why, m, a) { if (a.ring) a.ring.cancelled = true; m.flungBy = null; if (!m.alive || why === 'fell' || why === 'dead' || why === 'flew') return; m.MON_swell = 0; if (m.kind !== 'bloater') { foeFloor(m, { lie: 'back', landed: true }); if (m.act) m.act.len *= .6; } },
  wear: { blob: m => ({ roll: BHD_rollBy(m), run: 1, eyes: 'wide', mouth: 'o', out: .6, flap: 0 }), eye: m => ({ rolls: [Math.atan2(m.vy, m.vx), Math.hypot(m.vx, m.vy)], limp: .7, wide: 1, charge: 0, look: null }), crawler: () => ({ curl: 1, hurt: 1 }) },
  show(dt, m) { const v = Math.hypot(m.vx, m.vy); m.BHD_d = (m.BHD_d || 0) + v * dt * (game.view.p(m.vx, m.vy, 0)[0] >= 0 ? 1 : -1); if (!(m.z > 1)) { sfxRun(m, 'bhd_roll', v * dt, 15, clamp(v / 200, 0, 1)); if (BHD_dice() < dt * 14) TRS_quiet(() => P.dust(m.x, m.y, 0, 1, { speed: 22 })); } } });
/** a thrown eye has rolled as far as it goes */
function BHD_spent(m, by) { m.BHD_left = 'rolls'; killUnit(m, { src: heroOf(by) || by, amount: m.hp, el: 'phys', tags: ['body'] }); return true; }
/** how far a ball has rolled by now, as a turn on the screen (each copy by the way it sees it go: show) */
const BHD_rollBy = m => (m.BHD_d || 0) / Math.max(5, m.r * 1.15), BHD_speed = hit => clamp(105 + (hit.kb || 0) * .62, 130, 265);
/** it bursts, to by's name (MON_burst, 31-monsters.js) */
function BHD_pops(m, by) { m.MON_selfBurst = true; killUnit(m, { indirect: !!m.act?.indirect, src: heroOf(by) || by || null, el: m.MON_bel, amount: 0, tags: ['burst'] }); }
function BHD_bumpFx(m) { sfxAt('hnd_body_wall', m, { vol: .6, pitch: 1.3 }); shake(1.2); TRS_quiet(() => P.dust(m.x, m.y, 4, 4, { speed: 34 })); }
/** hit has struck beast m, which stands no longer where it stood (foeReact): is it a ball's turn? A bloater, by any real shove once it swells, by a boot before; an eye, wherever it is down on the floor. True: off it goes */
function beastBowls(m, hit) {
  if (!BHD_is(m) || !m.alive || m.hp <= 0 || !m.arch.stagger && m.arch.stagger !== undefined || (m.act && m.act.rank >= 4) || m.st.freeze || hit.ang === undefined || !(TUNE.bowlHit > 0)) return false; const kb = hit.kb || 0, by = heroOf(hit.src); if (!by || (hit.tags || []).includes('dot')) return false;
  if (m.kind === 'bloater' ? !(kb >= (m.BHD_swelled ? 45 : 125)) : !(m.kind === 'eye' && kb >= 45 && (m.act ? m.act.rank === 3 : m.z < 9 && !(m.floorT > game.time)))) return false; return !!BHD_bowl(m, hit.ang, BHD_speed(hit), by, HPW_after(hit));
}
/** foe m is struck: what it was about, before the blow has it let go of that (foeReact) */
function beastBraced(m) { m.BHD_was = BHD_poised(m); m.BHD_swelled = m.kind === 'bloater' && m.ai.swell !== undefined; }
/** the same, once the shove has been: over it goes, or off, or flat. True: this has it, and the falls need not (foeFelled) */
const beastAnswers = (m, hit) => !MOV.off && (beastBowls(m, hit) || beastFlips(m, hit));
netFile({ makers: { BHD_warn: [() => BHD_warn, f => { BHD_warn = f; }], BHD_flipFx: [() => BHD_flipFx, f => { BHD_flipFx = f; }], BHD_bumpFx: [() => BHD_bumpFx, f => { BHD_bumpFx = f; }], BHD_splashFx: [() => BHD_splashFx, f => { BHD_splashFx = f; }], BHD_novaFx: [() => BHD_novaFx, f => { BHD_novaFx = f; }] }, local: { foe: ['BHD_hit' /* not words */, 'BHD_out' /* not words */, 'BHD_air' /* not words */, 'BHD_d' /* not words */, 'BHD_c' /* not words */, 'BHD_flung' /* not words */, 'BHD_left' /* not words */, 'BHD_was' /* not words */, 'BHD_swelled' /* not words */, 'wisp', 'ai.low'] } });   // (ai.low: a wisp that comes up to its height again out of an act)
/* ---------- 7. nearly done for, in his hands, and thrown ---------- */
/** what a beast wears in an act that another part has made (name; rows: by its body, as there), with the moves on: with them off it is as it was */
function BHD_dress(name, rows) { const W = REG.foeActs[name].wear; for (const K in rows) { const was = W[K], own = rows[K]; W[K] = (m, u, a) => (BHD_is(m) ? own(m, u, a || m.act) : was ? was(m, u, a) : null); } }
/** round and round, slowly, as one that hardly stands */
const BHD_lolls = (t, k, v = 2.7) => [Math.cos(t * v) * k, Math.sin(t * v) * k];
BHD_dress('reeling', {
  blob: (m, u) => EXE_woozy(m, u, t => (m.kind === 'bat' ? { limp: 1, roll: .34 * Math.sin(t * 3.1), eyes: 'dizzy', mouth: 'o', flap: .25 + .25 * Math.sin(t * 15), squash: -.14 + .12 * Math.abs(Math.sin(t * 5)) } : m.kind === 'imp' ? { lean: BHD_lolls(t, .42, 3.4), eyes: 'dizzy', mouth: 'o', squash: -.16, flap: .1 }
    : m.kind === 'bloater' ? { lean: BHD_lolls(t, .34), boil: .55, eyes: 'dizzy', squash: .08 * Math.sin(t * 8) } : { sag: .9, lean: BHD_lolls(t, .5), eyes: 'sunk', squash: .07 * Math.sin(t * 5), flap: 0 })),
  crawler: (m, u) => EXE_woozy(m, u, t => ({ splay: .66 + .22 * Math.sin(t * 4.2), crouch: 1, hurt: 1, fang: .5 })), worm: (m, u) => EXE_woozy(m, u, t => ({ hz: Math.min(m.hz, 11), jaw: .55 + .3 * Math.sin(t * 5), sway: [Math.cos(t * 3.1) * 8, Math.sin(t * 3.1) * 8, -4.5] })),
  eye: (m, u) => EXE_woozy(m, u, t => ({ limp: 1, dizzy: 1, shut: .32 + .12 * Math.sin(t * 2), charge: 0, look: [m.x + Math.cos(t * 2.4) * 30, m.y + Math.sin(t * 2.4) * 30, m.z + 18] })), wisp: (m, u) => (u < .9 ? { dim: .5 + .1 * Math.sin(ED.t * 3 + m.ph), gut: 1 } : { gut: .5 })
});
/** where the two hands are that have beast m, off its middle: [left, right], each [x, y, z]; null where nobody's are known */
function BHD_hands(m, a) { const by = a && a.by, R = by && by.rig; if (!R || !R.hand || !(by.team === 'hero' || isVisible(by))) return null; const q = ['L', 'R'].map(k => { const p = R.hand(k); return [p[0] - m.x, p[1] - m.y, p[2] - (m.z || 0)]; }); return q.some(p => Math.hypot(p[0], p[1], p[2]) > 15) ? null : q; }   // (a hand that is not on it yet has nothing of it)
/** in his hands: a slime sags over them, a bat beats its wings, a spider is held by two of its legs, belly up; what has feet runs */
const BHD_HAD = {
  blob: (m, u, a) => { const t = ED.t + (m.ph || 0); return m.kind === 'bat' ? { out: .3 + .3 * Math.sin(t * 27), flap: 1, eyes: 'wide', mouth: 'o', squash: .12 * Math.sin(t * 13), lean: [.35 * Math.cos(t * 11), .35 * Math.sin(t * 9)] } : m.kind === 'imp' ? { run: 1, eyes: 'wide', mouth: 'o', flap: .5, lean: [.4 * Math.cos(t * 9), .4 * Math.sin(t * 7)] }
    : m.kind === 'bloater' ? { run: 1, boil: .35 + .5 * clamp(m.MON_swell || 0, 0, 1), eyes: 'wide', mouth: 'o', lean: [.2 * Math.cos(t * 6), .2 * Math.sin(t * 5)] } : { drape: 1, sag: .3, eyes: 'wide', mouth: 'o', squash: .08 * Math.sin(t * 7), limp: 1, flap: 0 }; },
  crawler: (m, u, a) => ({ over: 1, kick: 1, fang: 1, grip: BHD_hands(m, a) }), eye: m => ({ limp: 1, wide: 1, charge: 0, lift: m.z > 14 ? BHD_R(m) * .8 : 0, look: [m.x + Math.cos(ED.t * 8) * 30, m.y + Math.sin(ED.t * 8) * 30, m.z + 12 * Math.sin(ED.t * 5)] }),
  worm: (m, u, a) => ({ hz: Math.max(m.hz, 11), jaw: .6 + .4 * Math.sin(ED.t * 9), sway: null, writhe: m.z > 4 ? 0 : .6, lay: m.z > 4 ? BHD_along0(m, ((a && a.by && a.by.facing) || 0) + Math.PI / 2, { bend: .25, hang: 7, wave: .55, t: ED.t }) : undefined }), wisp: m => ({ gut: 1, dim: .2, lift: m.z > 14 ? 4 : 0 })
};
BHD_dress('grabbed', BHD_HAD); BHD_dress('aloft', BHD_HAD); BHD_dress('hurled', BHD_TOSSED); BHD_dress('thrown', BHD_TOSSED);
BHD_dress('collared', Object.fromEntries(Object.keys(BHD_HAD).map(K => [K, (m, u, a) => (u < .45 ? REG.foeActs.reeling.wear[K](m, 0) : BHD_HAD[K](m, u, a))])));   // (as it reeled till his hand is on it)
/** what comes out of a thrown beast where its flight ends, TUNE.throwEnds of his blow (0: a body is a body): a wisp and an imp go off, a spider's silk holds whoever is there, a slime's own self sticks to them; an eye rolls on. How a bloater ends is its own affair */
const BHD_ENDS = {
  wisp: (m, h) => BHD_nova(m, h, m.el === 'phys' ? 'void' : m.el, 34), imp: (m, h) => BHD_nova(m, h, m.el === 'phys' ? 'fire' : m.el, 30), slime: (m, h) => BHD_sticks(m, h, 26, 'slow', 2.6), mireslime: (m, h) => BHD_sticks(m, h, 30, 'slow', 3),
  webspinner(m, h) { BHD_sticks(m, h, 26, 'stun', .9); BST_webPatch(m.x, m.y, 11); }
};
/** it goes off: whoever stands within r of it takes that, with what the element does to a body (at once: they are on their way off already, bowled over by its fall) */
function BHD_nova(m, h, el, r) { hitCircle('hero', m.x, m.y, r, u => (u === m ? null : Object.assign(heroHit(h, TUNE.throwEnds, { el, tags: ['aoe'] }), { kb: 60, statusChance: 1, ang: Math.atan2(u.y - m.y, u.x - m.x) }))); BHD_novaFx(m.x, m.y, r, el); }
/** how that looks and sounds (one of NET_MAKERS) */
function BHD_novaFx(x, y, r, el) { const e = EL(el); TRS_quiet(() => { P.ring(x, y, 4, r + 4, e.light, .3); P.ring(x, y, 2, r * .7, e.color, .4); elBurst(x, y, 7, el, 16); }); sfxAt({ fire: 'hnd_fire', storm: 'zap', frost: 'freeze', venom: 'monSplat' }[el] || 'sks_implode' /* not words */, { x, y }, { vol: .7 }); shake(2); }
function BHD_sticks(m, h, r, st, secs) { for (const u of ED.foes) if (u !== m && u.alive && !u.boss && Math.hypot(u.x - m.x, u.y - m.y) < r + u.r) { applyStatus(u, st, st === 'slow' ? .55 : 0, h); if (u.st[st]) u.st[st].t = Math.max(u.st[st].t, secs); if (st === 'stun') u.stunT = Math.max(u.stunT, secs); } const c = BHD_colors(m); BHD_splashFx(m.x, m.y, r, c.base, c.lt, c.dk); }
/** a splash of it, over so much of the floor (one of NET_MAKERS) */
function BHD_splashFx(x, y, r, base, lt, dk) { TRS_quiet(() => { P.ring(x, y, 4, r, lt, .32); for (let i = 0; i < 26; i++) { const a = i * TAU / 26 + BHD_pm(.12), v = r * (1.6 + BHD_dice() * 1.6); P.add({ kind: 'bit', x, y, z: 4, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 70 + BHD_dice() * 70, g: 420, max: .75, size: BHD_dice() < .5 ? 2 : 1, color: [base, lt, dk][i % 3] }); } }); sfxAt('monSplat', { x, y }, { vol: .8, pitch: .85 }); }
BUS.on('hurled', e => { const m = e.m; if (m) m.BHD_flung = m.act && m.act.name === 'hurled' && TUNE.throwEnds > 0 ? heroOf(e.by) || null : null; }, 'global');
BUS.on('crashed', e => {
  const m = e.m, h = m && m.BHD_flung; if (ED.net === 'client' || !h || !BHD_is(m)) return; MOV.applied = true;
  if (e.into === 'foe') { const id = m.el !== 'phys' && EL(m.el).status, u = e.who; if (id && u && u.alive && !u.boss) applyStatus(u, id, m.dmg * .5, h); return; }   // (what it is made of, it strikes with)
  m.BHD_flung = null; const f = BHD_ENDS[m.kind]; if (f && !(m.lies ? m.lies.ice : m.st.freeze)) f(m, h);   // (dead of it already, as most are)
}, 'global');
EXE_moves('exeSnuff', [['reach', .2], ['strike', .07], ['recover', .34]], A => ({ him: [[0, null], [.8, [-A.big - 6, 0, 0, 0], E.ease.outQuad], [3, [-A.big - 6, 0, 0, 0]]], it: c => [0, 0, 8.5 * E.ease.outQuad(clamp(c * 1.3, 0, 1)), A.f1] }),
  (A, c) => { const u = clamp(c, 0, 1), v = clamp((c - 2) / 1, 0, 1); return [{ hold: v > .72 ? null : [A.big + 6, 9.5, c < 1 ? lerp(3, 9, E.ease.outQuad(Math.min(1, u * 1.5))) : lerp(9, .7, clamp((c - 1) * 2.4, 0, 1)), 5], crouch: c < 2.2, expr: c < 1 ? 'angry' : 'smile' }, {}]; });
/** a wisp: his two hands come round the last of it, and clap shut. A thread of smoke between his fingers */
def('finishers', 'snuff', { pair: 'exeSnuff', bodies: ['wisp'], quick: 1.25, clean: true, leaves: { wisp: 'pinched' }, sounds: [['hnd_clap', 1, .85], ['bhd_snuff', 1]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }), wear: { wisp: (m, u) => ({ dim: .45 + .2 * Math.sin(ED.t * 30), gut: 1, pale: u > .22 && u < .4 ? .6 : 0 }) } });
/** a hurled eye has come down (the act 'hurled', land: 23b-throw.js): on it rolls, through whoever is in its way, and is done for as it comes to rest. True: it is a ball now */
const BHD_willRoll = m => m.kind === 'eye' && BHD_is(m) && !m.st.freeze && TUNE.throwEnds > 0 && TUNE.bowlHit > 0;
function beastRolls(m, a) { const h = heroOf(a.thrower); if (!h || !BHD_willRoll(m)) return false; const v = Math.hypot(m.vx, m.vy), way = Math.atan2(m.vy, m.vx); a.noHit = false; endFoeAct(m, 'ball' /* not words */); m.air = false; m.z = 0; return !!BHD_bowl(m, way, clamp(v * .8, 130, 210), h, !!a.indirect, true); }
/** the grip is the clock for this warning: how far the last third is spent, on the body itself (also on another player's copy) */
function BHD_gripRing(m, a) {
  const f = a.ring = FX.telegraph({ shape: 'circle', x: m.x, y: m.y, r: MON_BURST_R * m.scale, dur: .35 * TUNE.foeGrip, owner: m, follow: m }), step = f.update;
  f.update = () => { f.t = f.dur * clamp(((m.MON_swell || 0) - .8) / .35, 0, 1); return m.act === a && step(0); };
  sfxAt('monSwell', m, { vol: .6 });
}
/** a bloater held up: it swells the longer he has it, and at the end of his grip it goes off in his hands (THR_carry, 23b-throw.js, each step; k: the grip he has left, 1 to 0). True: it has */
function beastSwells(m, h, k) {
  if (!BHD_is(m) || m.kind !== 'bloater') return false; const a = m.act, was = m.MON_swell || 0; m.MON_swell = clamp(1.15 - k, .15, 1.15); if (a && !a.end) a.end = () => { if (a.ring) a.ring.cancelled = true; if (m.alive) m.MON_swell = 0; };   // (this time in his hands is over: dropped it is calm again, and lifted anew it has a ring anew)
  if (k < .35 && a && !a.ring) BHD_gripRing(m, a); if (Math.floor(was * 6) !== Math.floor(m.MON_swell * 6)) sfxAt('monSwell', m, { vol: .25, pitch: 1 + m.MON_swell });
  if (k > 0 || ED.net === 'client') return false; m.MON_selfBurst = true; killUnit(m, { src: null, el: m.MON_bel, amount: 0, tags: ['burst'] }); return true;
}
/** drops off a slime that hangs over two hands (the act 'aloft': each copy by what it sees) */
REG.foeActs.aloft.show = (dt, m, a) => {
  if (!BHD_is(m) || !m.blob) return;
  if (a.net && m.kind === 'bloater' && m.MON_swell > .8 && !a.ring) netMake(() => BHD_gripRing(m, a));
  if (m.blob.o.feet || m.blob.o.wings || BHD_dice() > dt * 9) return; const c = BHD_colors(m); TRS_quiet(() => P.add({ kind: 'bit', x: m.x + BHD_pm(m.r), y: m.y + BHD_pm(m.r), z: m.z - 1, vz: -8, g: 300, max: .8, size: BHD_dice() < .4 ? 2 : 1, color: BHD_dice() < .5 ? c.base : c.lt })); };

A.define('bhd_pfft', [{ wave: 'saw', freq: 290, to: 120, dur: 1.05, vol: .07, vib: [38, .3], hold: true }, { wave: 'square', freq: 150, to: 74, dur: 1.05, vol: .045, vib: [31, .34], hold: true }, { wave: 'noise', freq: 2600, to: 900, dur: 1.1, vol: .13, attack: .02, q: 1.3 }]);   // a bloater let go of: the air goes out of it
A.define('bhd_snuff', [{ wave: 'noise', freq: 1900, to: 380, dur: .2, vol: .2, attack: .012, q: .8 }, { wave: 'sine', freq: 620, to: 190, dur: .22, vol: .07 }, { wave: 'triangle', freq: 1240, to: 520, dur: .14, vol: .03 }]);   // a flame blown out
A.define('bhd_roll', [{ wave: 'noise', freq: 520, to: 420, dur: .09, vol: .12, q: 1.6, attack: .02 }, { wave: 'sine', freq: 96, to: 84, dur: .09, vol: .08, attack: .015 }]);   // a wet ball over stone

window.__edBeasts = { BHD, is: BHD_is, wobble: BHD_wobble, WAYS: BHD_WAYS, way: BHD_way, how: BHD_how, dies: beastDiesBy, bowl: BHD_bowl, poised: BHD_poised, flinch: beastFlinch, pops: BHD_pops };
