/* =============================================================================
 * HARROW'S YARD. The price and the whole temper are dealt with in the shop, as ever (42-inventory.js, LOT_temper). On closing it the last piece he paid for
 * is on the anvil. He can take up the hammer or walk on. A tap still opens the shop. Hold, then strike (a fresh Use or a skill press) each time it shines white:
 * his best set of three marks on the item gives its wearer that many times TUNE.forgeMark. After two pieces (deeds.iron, saved) the worn weapon may go straight
 * onto the anvil. The price stands there and the first blow pays it. Never pay twice. A roll or the stick gives it all back to Harrow.
 * The straw man beside the rack is the Gallery's dummy on its spring. It knows of nobody. The game's own skills, hits, statuses, powers and numbers go on as in
 * a depth while his feet stay on their spot. Every third blow pops his sack off its peg. Whoever struck it can go on, even as Pip brings it back.
 * One anvil and one post for everybody in the square. No town in a round, no forge in a house, a race, a staged scene, versus or with the moves off.
 * Private names start with TRN_. Its words are lines (57d-forge.lines.json: forge.*).
 * ============================================================================= */
const TRN_marks = it => it && Number.isInteger(it.marks) ? clamp(it.marks, 0, 3) : 0;
const TRN_mark = it => !MOV.off && TRN_marks(it) * TUNE.forgeMark;
statSource((h, add) => { if (!MOV.off) for (const slot of SLOTS) if (h.gear[slot] && h.gear[slot].marks) add('incDmg', TRN_mark(h.gear[slot])); });
const TRN_pieces = h => clamp((h.deeds && +h.deeds.iron) || 0, 0, 2);
const TRN_gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** The panel has already taken payment. Let him come from wherever the smith served him. The piece cools when he leaves. */
function TRN_paid(h, it) {
  const F = ED.L && ED.L.TRN; if (!F || F.busy && F.busy.h === h) return;
  F.paid.set(h, { it, from: Math.max(42, TRN_gap(h, F.a) + 12), offer: true });
}
function TRN_price(h, it) {
  const to = h.maxDepth || 1; if (!it || it.ilvl >= to) return null;
  return { it, to, gold: LOT_COST.temper(it, to), need: LOT_MATCOST.temper(it, to) };
}
/** Once he knows it he need only bring his own weapon. A tap still puts the smith's counter before him. */
function TRN_due(F, h) {
  const p = F.paid.get(h); if (p && LOT_owned(h, p.it)) return p;
  if (TRN_pieces(h) >= 2) { const q = TRN_price(h, h.gear.weapon); if (q && LOT_afford(h, q.gold, q.need, 'smith', true)) return q; }
  return null;
}
function TRN_offer(F, h) {
  const q = TRN_due(F, h); return TX('forge.use') + ' · ' + (q && q.need ? TX('forge.quick', { gold: NUM(q.gold), scrap: NUM(q.need.scrap) }) : TX('forge.offer'));
}
/** An invited hammer is still the smith's until this fresh press. His work is never undone, even by leaving the town. */
function TRN_try(F, h, u) {
  const q = TRN_due(F, h), n = F.n, a = F.a, K = TOWN.kit; if (!q || F.busy || n.busy || n.talking) return;
  const W = F.busy = { h, q, t: 0, u: 0, heat: 0, marks: [], ready: false, period: [.84, .71, .55][TRN_pieces(h)], flash: 0 };
  const ang = Math.atan2(h.y - a.y, h.x - a.x), arc = E.angDiff(ang, -.29), radius = TRN_gap(a, h), walk = Math.max(.12, (Math.abs(radius - 16) + 16 * Math.abs(arc)) / 130), face = Math.PI - .29;
  const items = n.items; K.hush(n, true); n.items = []; n.greetT = n.waveT = 0; n.bubble = null; n.busy = (n0, dt, rs) => TRN_smith(F, W, n0, dt, rs); TWL_soft(n, true);
  if (ED.L.bellows) { ED.L.bellows.handle = null; ED.L.bellows.open = 1; }
  h.slotQ = null; h.facing = h.aim = ang + Math.PI; h.vx = h.vy = 0; MOV.applied = true;
  const act = startAction(h, { name: 'TRN_iron' /* not words */, TRN: W, atUse: u, keepsPose: true, slots: true, moveK: 0, cancel: true, collide: false, placed: true, rig: {}, z: 0,
    use: () => ['{key:interact} ' + TX('forge.white'), TX('forge.hit'), () => { W.tap = true; }],
    update(dt) {
      this.t += dt; const strike = !!(W.tap || h.slotQ); W.tap = false; h.slotQ = null;
      if (!ED.heroes.includes(h) || (this.t > .11 && Math.hypot(...MOV_stick(h)) > .35) || !LOT_owned(h, q.it)) return false;
      const k = E.ease.inOut(clamp(this.t / walk, 0, 1)), r = lerp(radius, 16, k), v = ang + arc * k;
      const x = a.x + r * Math.cos(v), y = a.y + r * Math.sin(v), vx = (x - h.x) / dt, vy = (y - h.y) / dt;
      h.x = x; h.y = y; h.vx = h.vy = 0; h.aim = this.face = k < .94 && vx * vx + vy * vy > 25 ? Math.atan2(vy, vx) : face;
      if (k < 1 || !W.ready) { this.rig = { vx, vy, bare: true }; return this.t < 4; }
      W.t += dt; if (!TRN_beat(F, W, dt, strike)) return false;
      this.rig = { ironBeat: W.u, bare: true, expr: W.swing > 0 && W.swing < .19 ? 'shout' : null, lookAt: { x: a.x, y: a.y, z: 15 } };
      return true;
    },
    end() {
      h.slotQ = null; F.busy = null; MOV_sheathe(h, this, false); n.items = items; n.k = n.S.again; n.sT = undefined; n.greetT = 0; n.vx = n.vy = 0; TWL_free(n);
    }
  });
  MOV_sheathe(h, act, true);
}
/** His shoulder comes up with the heat. The press is judged there, the sound and the mark when the head lands, and the rebound has the hand back up. */
function TRN_beat(F, W, dt, strike) {
  const h = W.h, q = W.q, n = W.marks.length;
  W.flash = Math.max(0, W.flash - dt * 6);
  if (W.swing > 0) {
    const t = W.swing += dt; W.u = t < .125 ? lerp(W.from, .61, (t / .125) ** 2) : .61 + .39 * E.ease.outQuad(clamp((t - .125) / .26, 0, 1));
    if (t >= .125 && !W.landed) {
      W.landed = true; TOWN.kit.signs(F.n, W.hot ? 'nod' : 'no', { keep: 'L', speed: 1.6 }); W.marks.push(W.hot); W.flash = 1; W.heat = W.hot ? 1 : .48; TRN_impact(F.a, h, W.hot);
      if (W.marks.length === 3) {
        const best = Math.max(TRN_marks(q.it), W.marks.filter(Boolean).length); if (best) q.it.marks = best;
        if (LOT_worn(h, q.it)) computeStats(h); LOT_CMP.clear();
        const D = TWL_deeds(h), was = TRN_pieces(h); D.iron = Math.min(2, was + 1); saveGame();
        heroNote(h, best && TRN_mark(q.it) ? TX('forge.mark', { amount: statAmount(TRN_mark(q.it), true) }) : TX('forge.cold'), '#ffd787', 2);
        if (was === 1) heroNote(h, TX('forge.apprentice'), '#ffdc9a', 3);
      }
    }
    if (t > .21 && n < 3) { W.swing = 0; W.heat = .1; W.t = 0; }
    if (n === 3 && t > .4) return false;
    return true;
  }
  const p = W.t / W.period, lift = E.ease.inOut(clamp(p / .51, 0, 1));
  W.u = .05 + .36 * lift + .018 * Math.sin(TAU * p); W.heat = .1 + .9 * Math.max(0, Math.cos(TAU * (p - .63))) ** 1.4;
  if (strike && p > .12) {
    if (q.need && !n) {   // (a fresh order: only a blow can spend the money, never the hold)
      const price = TRN_price(h, h.gear.weapon);
      if (!price || price.it !== q.it || price.gold !== q.gold || price.to !== q.to || !LOT_payAll(h, q.gold, q.need, 'smith')) return false;
      MOV_sheathe(h, h.act, false); LOT_temper(h, q.it, q.to); MOV_sheathe(h, h.act, true); saveGame();
    }
    F.paid.delete(h); W.from = W.u; W.hot = W.heat >= .77; W.swing = .001; W.landed = false;
  }
  return true;
}
function TRN_impact(a, h, hot) {
  const c = hot ? '#ffe88a' : '#ff8438', z = 15 * MOV_tall(game.view);
  P.sparks(a.x, a.y, z, hot ? 14 : 5, null, { color: c, hot: '#ffffe8' }); P.impact(a.x, a.y, z, hot ? 6 : 3, c);
  sfxAt('clang', a, { vol: .75, pitch: hot ? 1.12 : .79 }); if (hot) sfxAt('chime', a, { vol: .34, pitch: 1.25 });
  RMB_feel(heroKeys(h), hot ? .52 : .3, .09); shake(hot ? 1.4 : .6); game.freeze(hot ? .045 : .02);
}
/** Harrow's left hand has the tongs. His free one and his eyebrows say whether that was the heat for it. */
function TRN_smith(F, W, n, dt, rs) {
  const K = TOWN.kit, x = F.a.x - 20, y = F.a.y + 6;
  if (UI.modal || talk.open) { n.vx = n.vy = 0; return; }
  if (!W.ready && !K.stepTo(n, x, y, 132, dt)) { K.setIK(n, null, dt); rs.expr = 'smile'; return; }
  n.facing = E.approachAng(n.facing, -.29, dt * 14); n.vx = n.vy = 0; W.ready = Math.abs(E.angDiff(n.facing, -.29)) < .08;
  const s = W.flash, good = W.hot, k = W.marks.length ? Math.sin(Math.PI * clamp((W.swing ? W.swing - .125 : .09 + W.t) / .43, 0, 1)) : 0;
  rs.lookAt = { x: W.flash > 0 ? W.h.x : F.a.x, y: W.flash > 0 ? W.h.y : F.a.y, z: 15 + s * 6 }; rs.expr = k > .12 ? good ? 'smile' : 'wince' : null;
  K.setIK(n, { L: [6.6, -2.6, 13 + s, 'root'], R: good ? [3.5, 6.2, 14 + k * 13, 'root'] : [4.7 + k * 3, 6.4 + k * 3, 14 + k * 3, 'root'] }, dt);
}

/* ---------- the stroke. Right foot behind, both soles down. Wind to the shoulder, set the eyes, unfold through the whole back into the wrist. ---------- */
E.gesture('ironBeat', { rank: 'move', word: v => v, legs: true, fade: .04, out: .12,
  beats: [['ready', .07], ['load', .18], ['up', .16], ['over', .09], ['down', .11], ['bite', .07], ['bounce', .12], ['home', .2]],
  poses: {
    ready: { hips: [0, .01, -.07], bend: [.12, .05, -.12], handR: [.72, .12, -.27], elbowR: [-1, 1, 0], handL: [.25, .56, -.4], head: [0, -.2] },
    load: { hips: [-.09, .07, -.12], bend: [-.09, .13, .31], handR: [.23, .53, .49], handL: [.46, .68, -.11], head: [-.21, -.06] },
    up: { hips: [-.05, .04, -.01], bend: [-.19, .1, .47], handR: [-.05, .26, .96], elbowR: [-1, 1, -.1], handL: [.37, .75, .12], head: [-.3, -.15] },
    over: { hips: [.01, .03, -.07], bend: [.1, .08, .13], handR: [.46, .13, .8], handL: [.25, .62, -.24], head: [-.1, -.3] },
    down: { hips: [.11, -.03, -.17], bend: [.46, -.09, -.26], handR: [.62, -.17, -.05], elbowR: [-1, 1, -.45], handL: [-.31, .8, -.4], head: [.18, -.16], face: 'shout', ease: 'inQuad' },
    bite: 'down', bounce: { hips: [.045, 0, -.1], bend: [.3, -.02, -.14], handR: [.71, .12, .07], handL: [.02, .76, -.2], head: [.02, -.15] }, home: 'ready'
  } });
/** The whole folio falls shut like a second hammer. Dan springs from the knees, with the far blade folded back to make way. */
def('moves', 'iron_beat', { word: 'ironBeat', entry: 'ironBeat', state: { ironBeat: .41 }, rank: 4, rate: [14, 10], gives: 'none', like: { pose: 'cheer' },
  codex: [[0, { z: 18, tilt: [.08, 0], turn: 0, shut: .13, R: [8, 3, 16], L: [3, 10, 17], gripR: 1, nod: .4 }],
    [.27, { z: 19, tilt: [-.29, .05], turn: .24, shut: -.24, R: [3, 9, 23], L: [5, 11, 15], gripR: 1, nod: .3 }],
    [.42, { z: 23, tilt: [-.43, .12], turn: .37, shut: -.35, R: [0, 5, 32], L: [3, 11, 17], gripR: 1, nod: .21 }],
    [.51, { z: 20, tilt: [.08, .04], turn: .08, shut: .3, R: [6, 3, 29], L: [2, 13, 18], gripR: 1, nod: .35 }],
    [.61, { z: 15, tilt: [.72, -.12], turn: -.37, shut: .89, R: [9, 1, 17], L: [-1, 14, 12], gripR: 1, nod: .55 }, E.ease.inQuad],
    [.72, { z: 16, tilt: [.51, -.08], turn: -.19, shut: .67, R: [9, 1, 17], L: [0, 12, 11], gripR: 1, nod: .41 }],
    [1, { z: 18, tilt: [.08, 0], turn: 0, shut: .13, R: [8, 3, 16], L: [3, 10, 17], gripR: 1, nod: .4 }]],
  dan: [[0, { z: 11, at: [0, 0], tilt: [.44, .03], turn: -.08, R: [8, 3, 16, 0, 0], L: [0, 9, 16, 62, 60], jaw: .2, tail: [0, .3, .1] }],
    [.26, { z: 9, at: [-1, .5], tilt: [.2, .22], turn: .24, R: [3, 6, 24, 0, 0], L: [7, 9, 14, 0, 84], jaw: .4, tail: [4, .6, .2] }],
    [.42, { z: 13, at: [-1, .6], tilt: [-.12, .16], turn: .38, R: [0, 5, 30, 0, 0], L: [3, 9, 18, 27, 112], jaw: .6, tail: [5, .6, .4] }],
    [.51, { z: 11, at: [1, .3], tilt: [.42, .1], turn: .09, R: [6, 4, 27, 0, 0], L: [1, 9, 17, 20, 118], jaw: .85, tail: [6, .3, .5] }],
    [.61, { z: 8.4, at: [1.4, 0], tilt: [.74, -.16], turn: -.35, R: [8.5, 1, 16, 0, 0], L: [-3, 9, 12, 39, 140], jaw: .08, tail: [8, -.4, .4] }, E.ease.inQuad],
    [.72, { z: 9.4, at: [.9, 0], tilt: [.72, -.08], turn: -.19, R: [8.5, 1, 16, 0, 0], L: [-1, 10, 13, 50, 130], jaw: .22, tail: [5, -.6, .1] }],
    [1, { z: 11, at: [0, 0], tilt: [.44, .03], turn: -.08, R: [8, 3, 16, 0, 0], L: [0, 9, 16, 62, 60], jaw: .2, tail: [0, .3, .1] }]]
});
const TRN_color = k => k >= .77 ? '#fffcea' : k > .5 ? '#ffca56' : k > .25 ? '#ff7b21' : '#da3725';
/** All the way to contact. The smith has the tang in his tongs. On the downstroke the face of the hammer lies flat against the steel. */
function TRN_geom(F, W) {
  const v = game.view, z = MOV_tall(v), h = W.h, grip = TWL_seen(h, h.rig.hand('R')), jaw = TWL_seen(F.n, F.n.rig.hand('L')), a = F.a, u = W.u;
  const pitch = u < .42 ? .39 + 1.34 * E.ease.inOut(u / .42) : u < .61 ? 1.73 * (1 - E.ease.inQuad((u - .42) / .19)) : .39 * E.ease.outQuad(clamp((u - .68) / .32, 0, 1));
  const k = clamp(Math.min((u - .47) / .14, (.84 - u) / .16), 0, 1), c = Math.cos(h.facing), s = Math.sin(h.facing), d = Math.cos(pitch) * 7.4;
  const head = [lerp(grip[0] + d * c, a.x, k), lerp(grip[1] + d * s, a.y, k), lerp(grip[2] + Math.sin(pitch) * 7.4 * z, 17.2 * z, k)];
  return { grip, head, jaw, contact: Math.hypot(head[0] - a.x, head[1] - a.y, head[2] / z - 17.2) };
}
function TRN_drawAnvil(r, F) {
  const a = F.a, W = F.busy, s = r.view.scale, up = MOV_tall(r.view);
  if (!r.visible(a.x, a.y, 0, 70, 70, 65)) return;
  if (!W || !W.ready || !W.u) {
    if (!W && !F.paid.size) return;
    r.queue(a.x, a.y, 0, g => {
      const [x, y] = r.w(a.x, a.y, (20 + Math.sin(F.t * 5) * 1.4) * up), w = Math.max(1, Math.round(s));
      px.blend(g, .17, 'add', () => px.ell(g, x, y, 6 * s, 6 * s, '#ff9d35')); px.line(g, x + 3 * s, y + 4 * s, x - s, y - s, '#452018', w + 2); px.line(g, x + 3 * s, y + 4 * s, x - s, y - s, '#ffbf4a', w);
      px.line(g, x - 4 * s, y + s, x + s, y - 3 * s, '#452018', w + 4); px.line(g, x - 4 * s, y + s, x + s, y - 3 * s, '#fff3cc', w + 2);
    }, { bias: 20, emissive: .8 }); return;
  }
  const k = W.heat, c = TRN_color(k), w = Math.max(1, Math.round(s));
  const line = (g, p, q, color, n = 1) => px.line(g, p[0], p[1], q[0], q[1], color, Math.max(1, Math.round(n * s)));
  L.add(a.x, a.y, 16 * up, 24 + k * 12, k * .38 + W.flash * .35, { color: '#ff8a25' });
  r.queue(a.x, a.y, 0, g => {
    const { grip, jaw, head } = TRN_geom(F, W);   // (after the smith has drawn his hands to their places)
    const P0 = (dx, dy, dz) => r.w(a.x + dx, a.y + dy, dz * up), [cx, cy] = P0(0, 0, 14.8), bite = P0(-4.5, 1.8, 14.6), tip = P0(4 + W.marks.length * 2, -1.7 - W.marks.length * .9, 14.8), j = r.w(...jaw);
    // The jaws cross at a brass rivet. On its side the mouth of the tongs is only two pixels high.
    const rivet = E.V3.lerp([...j, 0], [...bite, 0], .65);
    for (const b of [-1, 1]) {
      const q = [j[0] - s, j[1] + b * 1.3 * s], p = [bite[0] - s, bite[1] - b * 1.5 * s];
      line(g, q, p, '#211420', 2.1); line(g, q, p, b > 0 ? '#9297a8' : '#636579'); line(g, p, [bite[0] + s, p[1]], '#352934', 1.3);
    }
    px.disc(g, rivet[0], rivet[1], w, '#db9e41');
    px.blend(g, .12 + k * .22, 'add', () => px.ell(g, cx, cy, (5 + k * 2) * s, (1.5 + k * 2) * s, '#ff8c20'));
    if (k >= .77) {   // (two little stars on the blade, leaving its edge and the hammer visible)
      const R = (k - .76) * 10 * s; for (const j of [bite, tip]) { const [x, y] = j; px.line(g, x - R, y, x + R, y, '#ffcc47'); px.line(g, x, y - R * 1.6, x, y + R, '#fff8b6'); }
    }
    // The billet lengthens and narrows. Where its edge meets the point, a sliver of white still shows as the back cools.
    const b = W.marks.length, at = u => [lerp(bite[0], tip[0], u), lerp(bite[1], tip[1], u)], heel = at(.14), end0 = at(1 - b * .07);
    line(g, bite, heel, '#48242b', 2.5); line(g, heel, end0, '#441d24', 4.5 - .28 * b); line(g, end0, tip, '#441d24', 2.6);
    line(g, heel, end0, c, 2.6 - .28 * b); line(g, [heel[0], heel[1] - 1], [end0[0], end0[1] - 1], k > .75 ? '#ffffff' : '#ffbc55'); line(g, end0, tip, c);
    if (W.flash) for (let i = 0; i < 6; i++) {
      const d = (1 - W.flash) * (W.hot ? 21 : 12), ang = (.09 + i * .164) * Math.PI, at = t => [cx + t * s * Math.cos(ang), cy - t * s * Math.sin(ang) + t * t * .02 * s];
      line(g, at(d), at(d + W.flash * 4), i % 2 ? '#ffd15c' : '#fff599');
    }
    for (let i = 0; i < 3; i++) { const x = cx + (i - 1) * 3.6 * s, y = cy + s * 5; px.disc(g, x, y, 1.5 * s, '#281826'); px.disc(g, x, y, s, i < W.marks.length ? W.marks[i] ? '#fff4a8' : '#d8572a' : '#645361'); }
    const p = r.w(...grip), end = r.w(...head), [dx, dy] = [end[0] - p[0], end[1] - p[1]], d = Math.hypot(dx, dy) || 1;
    const side = n => [end[0] + n * dy / d * s, end[1] - n * dx / d * s], tail = [p[0] - dx / d * s * 1.4, p[1] - dy / d * s * 1.4];
    line(g, tail, end, '#351f1b', 2.6); line(g, tail, end, '#c68239', 1.15);
    line(g, side(-1.8), side(1.8), '#211c27', 4.4); line(g, side(-1.5), side(1.5), '#44455e', 3);
    line(g, side(-1.5), side(1.5), '#b2c3c8', 1); px.disc(g, end[0], end[1], w, '#c87c33');
  }, { bias: 25, emissive: .38 });
}

/* ---------- a straw man, beaten but never slain ---------- */
/** Worn powers work on the post, including those which do their own striking. Coming by the smith is no invitation to set the whole place alight. */
function TRN_practice(h, e) {
  const F = ED.L && ED.L.TRN;
  return !!(F && h && !MOV.off && (e && e.tgt === F.m || TRN_gap(h, F.m) < 94 && (e && e.h === h || F.active.get(h) > F.t)));
}
BUS.on('skill', ({ h }) => { const F = ED.L && ED.L.TRN; if (F && TRN_gap(h, F.m) < 94) F.active.set(h, F.t + 4); }, 'global');
const TRN_peg = m => [m.x + m.body.ax * 10.12, m.y + m.body.ay * 10.12, 23 - 2 * (m.body.ax ** 2 + m.body.ay ** 2)];
/** A blow after all its powers have spoken (10-combat), or a tick of what it left behind (05-elements).
 * Only a blow shakes the post, even when the same fire goes on burning for seconds. */
function TRN_count(F, src, dmg) {
  const h = heroOf(src); if (!h || !(dmg > 0)) return;
  const n = F.counts.get(h);
  if (n && n.at > F.t - 2.5) { n.at = F.t; n.dmg += dmg; }
  else F.counts.set(h, { at: F.t, dmg });
}
function TRN_hit(F, hit) {
  const m = F.m, h = heroOf(hit.src), a = Number.isFinite(hit.ang) ? hit.ang : h ? angTo(h, m) : 0;
  m.flash = hit.crit ? .08 : .04; MOV.applied = true;
  m.body.hit(a, clamp(4 + (hit.kb || 0) * .034, 3, 12));
  TRN_straw(F, a, hit.crit ? 11 : 7); P.bits(m.x, m.y, 16, hit.crit ? 6 : 3, ['#f7d570', '#d79c43', '#ae782d']); sfxAt('thud', m, { vol: .36, pitch: 1.35 });
  if (h && !hit.proc && !hit.cx) F.active.set(h, F.t + 4);
  if (F.sack || F.t < F.rest || ++F.wear < 3) return;
  const [x, y, z] = TRN_peg(m), v = Math.cos(a), w = Math.sin(a);
  F.wear = 0; F.sack = { x, y, z, vx: 41 * v, vy: 41 * w, vz: 72, spin: 0, dir: v < 0 ? -1 : 1, phase: 'loose', t: 0 };
  P.bits(x, y, z, 12, ['#ffe294', '#e6b039', '#ad6d24']); sfxAt('hnd_burst_wood', m, { vol: .7, pitch: .75 }); shake(1.2);
}
/** Long stalks left in the twist of a blow, separate from the bits of chaff. Keep only the newest in a flurry. */
function TRN_straw(F, a, n) {
  const m = F.m;
  for (let i = 0; i < n; i++) {
    const dir = a + (i % 2 ? 1 : -1) * (.4 + i * .21), speed = 44 + i * 4;
    F.chaff.push({ x: m.x, y: m.y, z: 14 + i, dx: speed * Math.cos(dir), dy: speed * Math.sin(dir), dz: 21 + (i % 5) * 10, a: i, w: (i % 2 ? -1 : 1) * (8 + i), t: 0 });
  }
  if (F.chaff.length > 34) F.chaff.splice(0, F.chaff.length - 34);
}
/** A sack with one red patch, the same as the shirt, a crooked grin and two stalks of straw poking through. */
function TRN_head(g, x, y, s, a) {
  const c = Math.cos(a), b = Math.sin(a), P0 = (i, j) => [x + (i * c - j * b) * s, y + (j * c + i * b) * s], mark = (i, j, u, v, col) => px.line(g, ...P0(i, j), ...P0(u, v), col, Math.max(1, Math.round(s)));
  px.disc(g, x, y, 4.9 * s, '#341e25'); px.disc(g, x, y, 4 * s, '#7d442d'); px.disc(g, x - .5 * s, y - .7 * s, 3.5 * s, '#e5a44d');
  mark(-3, -2, -1, -3, '#9f241c'); mark(-2.6, 2.8, 2.6, 2.8, '#7d3128'); mark(-2, -1, -1, 0, '#291c23'); mark(1, -.4, 2, -1.4, '#291c23'); mark(-2, 1, 1, 2, '#46231e'); mark(1, 2, 2, 1, '#46231e');
  mark(.3, -3.6, -.4, -6, '#f1c458'); mark(.3, -3.3, 2.7, -5, '#ffe18c');
}
function TRN_post(F, g, ox, oy, view) {
  const m = F.m, b = m.body, s = view.scale, p = (z, x = 0) => { const v = view.p(x + b.ax * z * .44, b.ay * z * .44, (z - (z / 23) * 2 * (b.ax ** 2 + b.ay ** 2)) * MOV_tall(view)); return [ox + v[0], oy + v[1]]; };
  const bar = (a, q, c, w) => px.line(g, ...a, ...q, c, Math.max(1, Math.round(s * w))), [cx, cy] = p(14), [sx, sy] = p(17);
  px.ell(g, ox, oy, 6 * s, 1.8 * s, '#543829'); bar(p(0), p(23), '#44232e', 3); bar(p(1), p(23), '#b07547', 1.5);
  bar([sx - 10 * s, sy], [sx + 10 * s, sy], '#46272b', 3); bar([sx - 10 * s, sy - 1], [sx + 10 * s, sy - 1], '#e2a948', 1.4);
  for (let i = -3; i <= 3; i++) { const [x, y] = p(8 + (i & 1), i); bar([x, y], [sx + i * 1.45 * s, sy - s], i % 2 ? '#ffe595' : '#c68838', 1.5); }
  for (const side of [-1, 1]) {
    for (let i = -1; i <= 1; i++) bar([sx + side * 7 * s, sy], [sx + side * (11 + i % 2) * s, sy + i * 2 * s], i ? '#b67328' : '#ebc665', 1.1);
    bar([sx + side * 7 * s, sy - s * 1.6], [sx + side * 7 * s, sy + s * 1.8], '#832031', 1.5);
    bar(p(13, side * 4), p(7, side * 5), '#7c4825', 1.4);
    bar(p(11, side * 3), p(7.5, side * 4.5), '#f7c14b', 1.3);
  }
  px.disc(g, cx, cy, 5.8 * s, '#43222a'); px.disc(g, cx, cy, 4.8 * s, '#ac2f2a'); px.disc(g, cx, cy, 3.4 * s, '#ffd97c'); px.disc(g, cx, cy, 2 * s, '#961f25'); px.disc(g, cx, cy, .8 * s, '#ffcd67');
  if (!F.sack || F.sack.back) TRN_head(g, ...p(23), s, b.ax * .5 + F.wear * .13);
}
/** Pip crouches under the sack, hugs it while running, and hops to fit it back on the peg. He may be clapping somebody's hand first. */
function TRN_fetch(F, q, n) {
  const K = TOWN.kit, m = F.m; if (!n || n.busy || n.talking || n.duo && !n.duo.done || n.z > 0 || ED.L.duchess && ED.L.duchess.by === n) return;
  K.hush(n, true); n.seat = n.greetT = n.waveT = 0; n.pip = n.before = ED.L.pipSits = null; TWL_soft(n, true); q.pip = n; n.TRN_fetch = true;
  n.busy = (p, dt, rs) => {
    if (q !== F.sack || p.talking || UI.modal || talk.open) { p.vx = p.vy = 0; return; }
    const go = (x, y) => K.stepTo(p, x, y, 104, dt);
    rs.expr = 'smile'; q.t += dt;
    if (q.phase === 'loose') {
      rs.lookAt = { x: q.x, y: q.y, z: q.z }; K.setIK(p, null, dt);
      if (!go(q.x + 5, q.y - 1) || q.z > 4.5 || Math.abs(q.vz) > 16) return;
      q.phase = 'reach'; q.t = 0;
    }
    if (q.phase === 'reach') {
      p.facing = E.approachAng(p.facing, angTo(p, q), dt * 16); p.vx = p.vy = 0; rs.pose = 'crouch';
      K.setIK(p, { L: [6, -3.9, 5, 'root'], R: [6, 3.9, 5, 'root'] }, dt);
      if (q.t < .32) return; q.phase = 'carry'; q.t = 0; sfxAt('pickup', p, { vol: .4, pitch: 1.4 });
    }
    if (q.phase === 'carry') {
      const k = E.ease.outQuad(Math.min(1, q.t / .22)), z = lerp(5, 14, k);
      K.setIK(p, { L: [6.5, -4, z, 'root'], R: [6.5, 4, z, 'root'] }, dt);
      if (q.t < .22 || !go(m.x + 12, m.y - 4)) return; q.phase = 'jump'; q.t = 0; q.foot = [p.x, p.y];
    }
    if (q.phase === 'jump') {
      const u = clamp((q.t - .18) / .5, 0, 1), lift = Math.sin(Math.PI * u);
      p.vx = p.vy = 0; p.x = lerp(q.foot[0], m.x + 8, lift); p.y = lerp(q.foot[1], m.y - 2, lift); p.facing = E.approachAng(p.facing, angTo(p, m), dt * 18); rs.expr = 'shout'; rs.z = p.z = lift * 6.8;
      if (q.t < .18) rs.pose = 'crouch'; K.setIK(p, { L: [7 + lift * 2, -3.8, 14 + lift * 9, 'root'], R: [7 + lift * 2, 3.8, 14 + lift * 9, 'root'] }, dt);
      if (u >= .5 && !q.back) {
        q.back = true; F.rest = F.t + 1.2; m.body.vy -= 2.5; P.bits(m.x, m.y, 22, 6, ['#f4d990', '#bd8c29']); sfxAt('thud', m, { pitch: 1.5, vol: .6 });
      }
      if (u === 1) { p.z = p.vz = 0; F.sack = null; p.TRN_fetch = false; TWL_free(p); K.setIK(p, null, dt); K.signs(p, 'joy', { speed: 1.6 }); K.tsfx(K.snd.giggle, p.x, p.y); }
    }
  };
}
function TRN_sackStep(F, dt) {
  const q = F.sack; if (!q || q.phase !== 'loose') return;
  q.vz -= dt * 270; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
  if (q.z < 4) { q.z = 4; q.vz = q.vz < -20 ? -q.vz * .32 : 0; q.vx *= .52; q.vy *= .52; }
  q.spin += Math.hypot(q.vx, q.vy) * dt * q.dir * .18; if (!q.pip) TRN_fetch(F, q, TWL_npc('pip'));
}
function TRN_drawPost(r, F) {
  const m = F.m, q = F.sack, s = r.view.scale, z = MOV_tall(r.view);
  if (F.counts.size && OPT.numbers && !UI_bare() && r.visible(m.x, m.y, 0)) r.overlay(g => {
    const group = ED.heroes.length > 1, lines = [];
    for (const h of viewHeroes(r)) {
      const t = F.counts.get(h); if (t) lines.push({ h, word: (group ? seatName(h) + ' ' : '') + TX('forge.total', { amount: fmt(t.dmg) }) });
    }
    if (!lines.length) return;
    const [x, y] = r.w(m.x, m.y, 0), V = SPL_size(r.viewport || { x: 0, y: 0, w: r.W, h: r.H }), K = SPL_clear(V) || [0, V.w];
    const step = UI_lh(10), height = step * lines.length, half = Math.max(...lines.map(l => E.font.width(l.word))) / 2 + 3;
    // At bow range the post's foot can be right behind the points, a conversation or the skill bar.
    // In that case write the score beside the post, on the side away from the player if it fits.
    const floor = V.y + V.h - height - (r.viewport && !V.hud ? PTY_plateH() + 6 : 65 + (UI.chipLift || 0));
    const left = V.x + K[0] + half, right = V.x + K[1] - half;
    let cx = x, cy = y + 6;
    if (cy > floor) {
      const h = lines[0].h, off = half + 13 * s;
      cx = x < r.w(h.x, h.y, 0)[0] ? x - off : x + off;
      if (cx < left || cx > right) cx = 2 * x - cx;
      cy = Math.min(floor, y - 14 * s - height / 2);
    }
    cx = clamp(cx, left, right); cy = Math.max(V.y + 3, cy);
    for (const { h, word } of lines) {
      E.font.text(g, word, cx, cy, group ? seatColor(h) : '#ffdf90', { align: 'center', outline: '#241724' }); cy += step;
    }
  });
  for (const p of F.chaff) r.queue(p.x, p.y, 0, g => {
    const [x, y] = r.w(p.x, p.y, p.z * z), dx = Math.cos(p.a) * s * 2.5, dy = Math.sin(p.a) * s * 2.5;
    px.line(g, x - dx, y - dy, x + dx, y + dy, '#805025', Math.max(2, Math.round(1.6 * s)));
    px.line(g, x - dx, y - dy, x + dx, y + dy, '#ffe17a', Math.max(1, Math.round(.72 * s)));
  }, { bias: 12 });
  if (!q || q.back) return;
  const carried = q.phase === 'carry' || q.phase === 'jump', p = q.pip;
  if (!carried) r.shadow(q.x, q.y, 4, .48);
  r.queue(carried ? p.x : q.x, carried ? p.y : q.y, 0, g => {
    let at = [q.x, q.y, q.z * z], turn = q.spin;
    if (carried) {
      const grip = TWL_seen(p, E.V3.lerp(p.rig.hand('L'), p.rig.hand('R'), .5)), peg = TRN_peg(m); peg[2] *= z;
      at = q.phase === 'jump' ? E.V3.lerp(grip, peg, E.ease.inOut(clamp((q.t - .27) / .16, 0, 1))) : E.V3.lerp(at, grip, clamp(q.t / .1, 0, 1)); turn = .12 * Math.sin(q.t * 12);
    }
    TRN_head(g, ...r.w(...at), s, turn);
  }, { bias: 12 });
}
function TRN_enter() {
  const L0 = ED.L; if (!L0 || !L0.emberhold || MOV.off || ED.round || PTY.vs || ED.staged || L0.inside) return;
  const a = L0.things.find(t => t.kind === 'anvil'), n = TWL_npc('harrow'); if (!a || !n) return;
  const m = spawnMonster('dummy', 268, 264, { instant: true, rng: RNG('straw') });
  const F = L0.TRN = { a, n, m, paid: new Map(), active: new Map(), counts: new Map(), chaff: [], t: 0, wear: 0, rest: 0 };
  m.TRN_post = (src, dmg) => TRN_count(F, src, dmg); m.mass = 99; m.noLoot = true; m.xp = 0; m.homeX = m.x; m.homeY = m.y; m.react = hit => TRN_hit(F, hit); m.body.draw = (g, ox, oy, v) => TRN_post(F, g, ox, oy, v);
  F.use = addUse(L0, { thing: a, r: 15, text: h => TRN_offer(F, h), verb: TX('forge.hammer'),
    can: h => HND_hand(h) && !F.busy && !n.busy && !n.talking && !!TRN_due(F, h),
    press: h => serveNPC(n, h), hold: { secs: .11, bare: true, done: (h, u) => TRN_try(F, h, u) } });
}
BUS.on('step', ({ L: L0, dt }) => {
  const F = L0 && L0.TRN; if (!F) return;
  F.t += dt; const m = F.m;
  m.x = m.homeX; m.y = m.homeY; m.vx = m.vy = m.z = m.vz = 0; m.hp = m.maxHp;
  for (const [h, p] of F.paid) {
    if (p.offer && !UI.modal && !L0.serving) { p.offer = false; say(F.n, TX('forge.invite'), 2.8); }
    if (!LOT_owned(h, p.it) || TRN_gap(h, F.a) > p.from || !ED.heroes.includes(h)) F.paid.delete(h);
    else if (TRN_gap(h, F.a) < 30) p.from = 40;
  }
  for (const [h, n] of F.counts) if (n.at < F.t - 2.5 || !ED.heroes.includes(h)) F.counts.delete(h);
  for (const [h, t] of F.active) if (t < F.t || !ED.heroes.includes(h)) F.active.delete(h);
  if (F.busy && (!ED.heroes.includes(F.busy.h) || !F.busy.h.act || F.busy.h.act.TRN !== F.busy)) { TWL_free(F.n); F.n.items = F.n.S.items(); F.busy = null; }
  for (let i = F.chaff.length - 1; i >= 0; i--) {
    const p = F.chaff[i]; p.t += dt; p.a += p.w * dt; p.x += p.dx * dt; p.y += p.dy * dt; p.z += (p.dz -= 246 * dt) * dt;
    if (p.z <= 0) F.chaff.splice(i, 1);
  }
  TRN_sackStep(F, dt);
}, 'global');
BUS.on('draw', ({ r, L: L0 }) => { const F = L0 && L0.TRN; if (F) { TRN_drawAnvil(r, F); TRN_drawPost(r, F); } }, 'global');
window.__edForge = { get yard() { return ED.L && ED.L.TRN; }, temper: LOT_temper, price: TRN_price, mark: TRN_mark, geom: TRN_geom };
