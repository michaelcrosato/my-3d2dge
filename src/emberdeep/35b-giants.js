/* =============================================================================
 * THE GIANTS (draft header)
 * ============================================================================= */
/* ---------- the Cinder King ---------- */
/** what comes off a giant, by its name: how big it is round (r), what it sounds like as it lands (snd, its pitch), and its picture: draw(G, X, Y, sc, S): S: { tip: how edge-on it is, spin, lit: how much of a fire is in it still, col, still } */
const BRD_BITS = {
  /** a crown: a ring of gold with its points up, three small fires in it for a while */
  crown: { r: 4.4, snd: ['hnd_coins', 1.3], lit: 9, draw(G, X, Y, sc, S) {
    const gd = E.tones('#f0b030'), R = 4.4 * sc, tip = S.tip, pts = []; px.ell(G, X, Y + 1, R + 1, R * .5 * tip + 1, '#1a0e08'); px.ell(G, X, Y, R, R * .46 * tip, gd.sh); px.ell(G, X, Y - 1, R - 1, Math.max(.6, R * .46 * tip - 1), '#3a1c0e');
    for (let k = 0; k < 6; k++) { const q = k / 6 * TAU + S.spin * .7; pts.push([Math.sin(q) * R * .42 * tip, Math.cos(q) * R * .92, (k % 2 ? 2.6 : 4.2) * sc]); } pts.sort((p, q) => p[0] - q[0]);
    for (const [d, w, h] of pts) { px.poly(G, [[X + w - 1.5 * sc, Y + d], [X + w, Y + d - h], [X + w + 1.5 * sc, Y + d]], d < 0 ? gd.sh : gd.base); px.dot(G, X + w, Y + d - h, gd.hi); if (S.lit > .1 && d > 0) { px.glow(G, 1); BOS_flame(G, X + w, Y + d - h + 1, (2 + 2 * E.hash2(Math.round(w), Math.floor(game.time * 12))) * S.lit * sc, .8 * sc, game.time * 12 + w); px.glow(G, 0); } } } },
  /** the Colossus's kite shield, face up or on its edge */
  shield: { r: 7, snd: ['hnd_guard_break', .8], draw(G, X, Y, sc, S) {
    const mt = E.tones('#9aa2b4'), cl = E.tones(S.col), c = Math.cos(S.spin), n = Math.sin(S.spin), pt = (a, b) => [X + (a * c - b * n) * 2.1 * sc, Y + (a * n + b * c) * 2.1 * sc * .55 * S.tip], out = [[-3, 3], [3, 3], [3.2, -.4], [0, -5.6], [-3.2, -.4]], q = k => out.map(([a, b]) => pt(a * k, b * k)), up = p => p.map(([a, b]) => [a, b - 1.4 * sc]);
    px.poly(G, q(1), mt.deep); px.poly(G, up(q(1)), mt.sh); px.poly(G, up(q(.78)), cl.base); const m = pt(0, -.6); px.disc(G, m[0], m[1] - 1.4 * sc, 1.6 * sc, '#8a6a3a'); px.dot(G, m[0] - 1, m[1] - 2 * sc, '#f0d090'); } },
  /** a spike of bone, broken off */
  spike: { r: 2, snd: ['hnd_bones', 1.2], draw(G, X, Y, sc, S) { const bt = E.tones('#e0d4b8'), c = Math.cos(S.spin) * 5 * sc, n = Math.sin(S.spin) * 5 * sc * .55; px.line(G, X - c, Y - n + 1, X + c, Y + n + 1, '#1a1210', 3); px.line(G, X - c, Y - n, X + c * .3, Y + n * .3, bt.sh, 2); px.line(G, X, Y, X + c, Y + n, bt.lt, 1); px.disc(G, X - c, Y - n, 1.2 * sc, '#5a2a2a'); } },
  /** an arm of the Reaver's, its blade in its hand still */
  arm: { r: 5, snd: ['hnd_body_soft', .8], draw(G, X, Y, sc, S) {
    const sk = E.tones(S.col), mt = E.tones('#c8ccd8'), c = Math.cos(S.spin), n = Math.sin(S.spin) * .55, at = (a, b) => [X + (a * c - b * n) * sc, Y + (a * n + b * c * .55) * sc], A0 = at(-9, 0), B = at(-1, 3), C = at(6, 0), D = at(19, 5);
    px.line(G, C[0], C[1] + 1, D[0], D[1] + 1, '#140c1c', 3); px.line(G, C[0], C[1], D[0], D[1], mt.base, 2); px.line(G, C[0], C[1] - 1, D[0], D[1] - 1, mt.hi, 1); BST_limb(G, A0, B, 2.4 * sc * .7, 2 * sc * .7, sk, false, '#140c1c'); BST_limb(G, B, C, 2 * sc * .7, 1.6 * sc * .7, sk, false, '#140c1c'); px.disc(G, A0[0], A0[1], 1.6 * sc, '#6a1e2a'); } }
};
/** what of a giant's, struck off it at (x, y, z), goes flying the way a, hops, rolls and lies there for as long as the place lasts (one of NET_MAKERS: every copy sees it. what: a name of BRD_BITS, and no other: it may come from the wire) */
function BRD_flies(what, x, y, z, a, col = '#8a7a8a', v = 62) {
  const B = Object.hasOwn(BRD_BITS, what) ? BRD_BITS[what] : null; if (!B) return; const c = Math.cos(a), s = Math.sin(a), M = ED.L && ED.L.map, o = { tip: 1, spin: a, lit: 1, col, still: false }; let X0 = x, Y0 = y, z0 = z, vz = 95, sp = v, turn = 0;
  sfxAt('hnd_parry', { x, y }, { pitch: .7 });
  FX.visual(60, (r, u, f) => {
    if (!r.visible(X0, Y0, z0, 30, 40, 30)) return; const fade = u > .96 ? (1 - u) / .04 : 1; o.lit = B.lit ? clamp(1 - f.t / B.lit, 0, 1) : 0; r.shadow(X0, Y0, B.r, .4 * fade);
    r.queue(X0, Y0, z0, G => px.blend(G, fade, 'normal' /* not words */, () => { const [X, Y] = r.w(X0, Y0, z0 + 2); B.draw(G, X, Y, r.view.scale || 1.5, o); }), { bias: .1 }); if (o.lit > .1) L.add(X0, Y0, 6, 30, .5 * o.lit, { color: '#ff9a3a' });
  }, (f, dt) => {
    if (o.still) return; vz -= 420 * dt; z0 += vz * dt; const nx = X0 + c * sp * dt, ny = Y0 + s * sp * dt; if (M && M.solidAt(nx, ny)) sp = 0; else { X0 = nx; Y0 = ny; } o.spin += dt * (4 + sp * .12); turn += dt * 9; o.tip = z0 > 0 ? .5 + .5 * Math.abs(Math.cos(turn)) : approach(o.tip, 1, dt * 6);
    if (z0 <= 0) { z0 = 0; if (vz < -30) { sfxAt(B.snd[0], { x: X0, y: Y0 }, { vol: .6, pitch: B.snd[1] }); P.dust(X0, Y0, 0, 3, { speed: 24 }); vz *= -.42; sp *= .6; } else { vz = 0; sp *= Math.exp(-3 * dt); if (sp < 3 && o.tip > .99) o.still = true; } }
  });
}
/** to one side or the other */
const BRD_side = () => (Math.random() < .5 ? 1 : -1);
/** what he sheds: smoke where his fire was */
const BRD_kingSmokes = (m, n, z0, z1) => { for (let i = 0; i < n; i++) P.smoke(m.x + (Math.random() - .5) * m.r * 1.5, m.y + (Math.random() - .5) * m.r * 1.5, z0 + Math.random() * (z1 - z0), 1, { size: 3 + Math.random() * 1.5, color: '#3a3238', dark: '#141014', light: '#5a5058' }); };
def('giants', 'cinderking', {
  mount: { onto: 'neck' /* not words */, turn: 3.6, first: .9, every: .55, k: .8, heave: .6, swerve: .8, swing: [E.MOVES.backslash, E.MOVES.slash], reach: 50, half: 1.7, crash: 45, brink: .5, rests: .5 },
  /** his fire goes out: that is what is seen of it from across his hall */
  goesOut(m) { sfxAt('hnd_fire', m, { pitch: .5 }); BRD_kingSmokes(m, 16, 12, 60); for (let i = 0; i < 12; i++) P.add({ kind: 'ember', x: m.x + (Math.random() - .5) * 16, y: m.y + (Math.random() - .5) * 16, z: 14 + Math.random() * 40, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 60, vz: 20 + Math.random() * 40, drag: 2, max: .8, color: '#ff8a3a' }); },
  pants(m, dt) { if (Math.random() < dt * 8) BRD_kingSmokes(m, 1, 24, 44); if (Math.random() < dt * 4) P.add({ kind: 'ember', x: m.x + (Math.random() - .5) * m.r, y: m.y + (Math.random() - .5) * m.r, z: 20 + Math.random() * 20, vz: 14, drag: 1, max: .8, color: '#c84a1a' }); },
  /** somebody is up on him: he calls his dead to have him off, for as long as he has his crown; and they stand where his own blade goes */
  mounted(m, h) { if (m.BRD_x) return; const S = BOS_kingSpots(m, 3 + m.phase, { x: m.x, y: m.y }, .8); sfxAt('bos_roar', m, { vol: .5, pitch: 1.2 }); game.after(.8, () => { if (m.alive && ED.boss === m) BOS_kingRaise(S); }); void h; },
  /** a vent he strides over goes off under him */
  rides(m, p) { if (p.v < 20) return; for (const v of ED.L.things) if (v.kind === 'vent' && v.prime && (v.st === 'idle' || v.st === 'warn') && !(v.cool > 0) && Math.hypot(v.x - m.x, v.y - m.y) < 13) { v.st = 'warn'; v.t = Math.max(v.t, BOS_VENT_WARN - .1); v.src = p.h; } },
  /** into a wall: a stab's worth. Into his own throne: it is the end of the ride, and of the throne */
  walled(m) {
    const T = (ED.L.things || []).find(q => q.kind === 'throne' && !q.broken && Math.hypot(q.x - m.x, q.y - m.y) < q.r + m.r + 12); if (!T) return 1; T.broken = 1; T.heat = 0; T.flare = 0;
    BRD_throneBursts(T.x, T.y); handsEvent('broke', { what: 'pillar', of: 'stone', thing: T, by: m.act && m.act.pair ? m.act.pair.h : undefined }); return 9;
  },
  /** he has thrown him, and all of his fire comes back at once: whoever stands by has it, and the one who was up there a last lick of it */
  threw(m, h) { BRD_kingFlares(m.x, m.y); const S = heroSide(); h.inv = 0; dealDamage(h, { src: m, amount: m.dmg * .45, el: 'fire', kb: 0, now: true, tags: ['blast'], statusChance: .8 }); h.inv = Math.max(h.inv, .5); for (const u of S) if (u !== h && Math.hypot(u.x - m.x, u.y - m.y) < 34) dealDamage(u, { src: m, amount: m.dmg * .5, el: 'fire', kb: 150, ang: angTo(m, u) }); },
  part: { gold: 9, pattern: () => ['kingsummon'], off(m) { const H = m.rig.head(); BRD_flies('crown' /* not words */, H[0], H[1], H[2] + 6, m.facing + BRD_side() * (.5 + Math.random() * .6)); } },
  /** what is gone of him is gone from his figure, on every copy */
  bare(m) { if (m.rig.o.hat) m.rig.o.hat = null; },
  end: true
});
/** his throne bursts as he is ridden into it (one of NET_MAKERS) */
function BRD_throneBursts(x, y) {
  sfxAt('hnd_pillar_land', { x, y }, { far: 3 }); sfxAt('hnd_guard_break', { x, y }, { pitch: .7 }); sfxAt('boom', { x, y }, {}); shake(9); game.freeze(.08); game.flash('#ff8a3a', .12, .4);
  P.bits(x, y - 6, 30, 26, ['#554a58', '#403844', '#6a5c6c', '#d8a238']); P.bits(x, y - 6, 48, 14, ['#554a58', '#8a7a8c', '#d8a238']); P.dust(x, y, 6, 22, { speed: 90, size: 2.4 }); P.ring(x, y, 8, 60, '#ffd070', .5); P.fire(x, y, 22, 10, { size: 4, speed: 50 });
}
/** the fire comes back into him (one of NET_MAKERS) */
function BRD_kingFlares(x, y) { P.fire(x, y, 6, 22, { size: 5, speed: 90 }); P.ring(x, y, 8, 44, '#ff8a3a', .4); P.ring(x, y, 6, 30, '#ffe070', .3); FX.scorch(x, y, 22); sfxAt('explode', { x, y }, { vol: .5 }); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, X = x + Math.cos(a) * 24, Y = y + Math.sin(a) * 24; if (BOS_open(X, Y)) BOS_column(X, Y, { h: 20, w: 4.4, dur: .5, el: 'fire', light: k % 3 === 0, sparks: 4 }); } }
netFile({ makers: { BRD_flies: [() => BRD_flies, f => { BRD_flies = f; }], BRD_throneBursts: [() => BRD_throneBursts, f => { BRD_throneBursts = f; }], BRD_kingFlares: [() => BRD_kingFlares, f => { BRD_kingFlares = f; }] } });
/* ---- his end: he brings his greatsword down on him with all that is left in him, it bites into the floor, and he runs up it, over his fists, and drives his own blade down through the crown ---- */
/** the way up the great blade, in the pair's frame (ahead: toward him; he kneels at 0, and it lies from his fists to the floor): [where he springs onto it, its height there, where his fists are, and theirs] */
const BRD_RAMP = [-51, 7, -24, 18.5];
BRD_end('BRD_kingEnd', [[0, { h: [-.12, 0, .53], t: [.3, 0, 0], n: [.4, 0], R: [.26, .16, -.93], L: [.26, .16, -.93], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [.88, .4, -.3] }],
  [.8, { h: [-.16, 0, .58], t: [-.24, 0, 0], n: [-.25, 0], R: [-.1, -.3, .96], L: [-.1, -.32, .9], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [-.75, .02, .66] }, E.ease.outQuad],
  [1.12, { h: [-.16, 0, .58], t: [-.3, 0, 0], n: [-.3, 0], R: [-.14, -.3, .96], L: [-.14, -.32, .9], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [-.8, .02, .6] }],
  [1.5, { h: [-.08, 0, .5], t: [.62, 0, 0], n: [-.1, 0], R: [.66, -.4, -.12], L: [.66, -.4, -.2], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [.92, 0, -.39] }, E.ease.inQuad],
  [2.9, { h: [-.08, 0, .5], t: [.56, 0, 0], n: [-.45, 0], R: [.66, -.4, -.1], L: [.66, -.4, -.18], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [.92, 0, -.38] }],
  [3.9, { h: [-.12, 0, .53], t: [.24, 0, 0], n: [-.5, 0], R: [.55, .1, -.3], L: [.6, .2, .1], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [.92, .1, -.36] }],
  [4.6, { h: [-.12, 0, .46], t: [.5, 0, 0], n: [.75, 0], R: [.3, .55, -.6], L: [.3, .55, -.6], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [.9, .3, -.32] }, E.ease.outQuad],
  [5.3, { h: [-.12, 0, .52], t: [.12, 0, 0], n: [.3, 0], R: [.1, .95, .1], L: [.1, .95, .1], r: [-.5, .3, 0], l: [-.5, .3, 0], k: [1, .3, -.5], b: [.5, .8, .2] }],
  [6, { h: [-.12, 0, .53], t: [.02, 0, 0], n: [.1, 0], R: [.05, .98, .2], L: [.05, .98, .2], r: [-.5, .3, 0], l: [-.5, .3, 0], k: [1, .3, -.5], b: [.5, .8, .2] }],
  [7, { h: [-.14, 0, .5], t: [-.16, 0, 0], n: [-.75, 0], R: [-.2, .6, -.75], L: [-.2, .6, -.75], r: [-.5, .3, 0], l: [-.5, .3, 0], k: [1, .3, -.5], b: [.4, .7, -.55] }]],
  (P0, c, rig) => { if (c > 4.6 && c < 6.6) { const q = Math.sin(rig.t * 41) * .03; P0.t = [P0.t[0], P0.t[1] + q, P0.t[2]]; P0.R = [P0.R[0], P0.R[1], P0.R[2] + q * 2]; P0.L = [P0.L[0], P0.L[1], P0.L[2] - q * 2]; } });
/** where he stands on a giant's head as it is posed now, in the pair's frame: [ahead, aside, up]; its head goes with its body, and he with that. sink: how far into it (of its half) */
function BRD_onHead(A, sink = 0) { const R = A.other.rig, u = E.V3.norm(E.V3.sub(R.J.head, R.J.shC)), p = R.worldOffset(E.V3.add(R.J.head, E.V3.mul(u, R.o.headR * (.9 - sink)))), c = Math.cos(A.dirA), n = Math.sin(A.dirA); return [p[0] * c + p[1] * n, p[1] * c - p[0] * n, p[2]]; }
/** where he comes down who flips off giant m, as an option of its pair: [ahead, aside] of the way dir, from the middle of it. back: the way he means, of those there is floor on */
function BRD_landing(m, dir, back) { const q = HNB_down(ED.L, m.x, m.y, [0, .5, -.5, 1, -1, 1.6, -1.6, 2.2, -2.2, Math.PI].map(a => back + a), 56, m.r + 16), d = q ? q.d : m.r + 16, a = (q ? q.dir : back) - dir; return [Math.cos(a) * d, Math.sin(a) * d]; }
/** the way from T, on its head, to that place, over his own head: from is the clock's number as he leaves it. And his words on it */
const BRD_flips = (A, T, from, c) => { const [x, y] = A.o.land || [-54, 0]; return EXE_way([[from, T], [from + .45, [lerp(T[0], x, .5), lerp(T[1], y, .5), T[2] + 13, T[3]], E.ease.outQuad], [from + .98, [x, y, 0, T[3]], E.ease.inQuad]], c); };
const BRD_flipping = (c, from) => ({ air: c < from + .97, flip: -clamp((c - from - .05) / .85, .001, .999), aerial: true, tuck: .8 });
EXE_moves('brdKing', [['step', .2], ['sweep', .3], ['run', .32], ['leap', .32], ['strike', .12], ['hang', .27], ['recover', .4]], A => ({
  him: c => {
    const R = BRD_RAMP; if (c < 2.95) return EXE_way([[0, A.from], [.95, [R[0] - 1, 15, 0, 0], E.ease.outQuad], [1.5, [R[0] - 1, 15, 0, 0]], [2, [R[0], 0, R[1], 0], E.ease.outQuad], [2.95, [R[2], 0, R[3], 0], u => u]], c);
    const H = BRD_onHead(A, c >= 4 && c < 6 ? .35 : 0), top = [H[0], H[1], H[2], 0]; if (c < 4) return EXE_way([[2.95, [R[2], 0, R[3], 0]], [3.5, [(R[2] + H[0]) / 2, 0, H[2] + 17, 0], E.ease.outQuad], [4, top, E.ease.inQuad]], c); if (c < 6) return A.top = top;
    return BRD_flips(A, A.top || top, 6, c); },
  it: c => [0, 0, 0, A.f1 + E.angDiff(A.f1, Math.PI) * E.ease.inOut(clamp(c / 1.1, 0, 1))] }),
  (A, c) => [c < 1 ? { expr: 'angry' } : c < 1.55 ? { crouch: true, stance: 'guard', expr: 'angry' } : c < 2 ? { air: true, vz: 40, expr: 'angry' } : c < 2.95 ? { sprint: true, expr: 'angry' } : c < 4 ? { air: true, attack: E.move('plunge', clamp((c - 2.95) / 1.05, 0, 1), 'wind'), expr: 'shout' } : c < 5 ? { attack: E.move('plunge', clamp((c - 4) * 1.5, 0, 1), 'active'), expr: 'shout' } : c < 6 ? { attack: E.move('plunge', 1, 'active'), expr: 'shout', crouch: true } : BRD_flipping(c, 6), { BRD_kingEnd: c }]);
/* ---- from up on it, whichever giant of a person's shape it is: he stands up on its shoulders, a foot on its crown, and drives the blade straight down; it goes to its knees under him, and he flips off it ---- */
BRD_end('BRD_upEnd', [[0, { h: [0, 0, .95], t: [.1, 0, 0], n: [.1, 0], R: [.1, .5, .5], L: [.1, .5, .5], r: [.2, .3, 0], l: [-.3, .3, 0], b: [-.4, .6, .6] }], [.9, { h: [-.03, 0, .97], t: [-.12, 0, 0], n: [-.3, 0], R: [-.1, .1, .98], L: [-.1, .1, .98], r: [.24, .34, 0], l: [-.34, .34, 0], b: [-.7, .2, .68] }],
  [1.5, { h: [-.06, 0, .74], t: [.45, 0, 0], n: [.8, 0], R: [.2, .6, -.6], L: [.2, .6, -.6], r: [.1, .4, 0], l: [-.42, .36, 0], b: [.8, .5, -.3] }, E.ease.outQuad], [2.3, { h: [-.12, 0, .52], t: [.2, 0, 0], n: [.35, 0], R: [.1, .95, .1], L: [.1, .95, .1], r: [-.5, .3, 0], l: [-.5, .3, 0], k: [1, .3, -.5], b: [.5, .8, .2] }, E.ease.inQuad],
  [3, { h: [-.12, 0, .53], t: [.02, 0, 0], n: [.1, 0], R: [.05, .98, .2], L: [.05, .98, .2], r: [-.5, .3, 0], l: [-.5, .3, 0], k: [1, .3, -.5], b: [.5, .8, .2] }], [4, { h: [-.14, 0, .5], t: [-.16, 0, 0], n: [-.75, 0], R: [-.2, .6, -.75], L: [-.2, .6, -.75], r: [-.5, .3, 0], l: [-.5, .3, 0], k: [1, .3, -.5], b: [.4, .7, -.55] }]],
  (P0, c, rig) => { if (c > 1.5 && c < 3.5) { const q = Math.sin(rig.t * 41) * .03; P0.t = [P0.t[0], P0.t[1] + q, P0.t[2]]; P0.R = [P0.R[0], P0.R[1], P0.R[2] + q * 2]; P0.L = [P0.L[0], P0.L[1], P0.L[2] - q * 2]; } });
EXE_moves('brdUp', [['rise', .3], ['strike', .12], ['hang', .34], ['recover', .42]], A => ({
  him: c => { const H = BRD_onHead(A, c >= 1 && c < 3 ? .35 : 0), top = [H[0], H[1], H[2], 0]; if (c < 1) return A.from[2] > 20 ? EXE_way([[0, A.from], [.6, [top[0], top[1], top[2] + 9, 0], E.ease.outQuad], [1, top, E.ease.inQuad]], c) : EXE_way([[0, A.from], [.62, [lerp(A.from[0], top[0], .7), top[1], top[2] + 16, 0], E.ease.outQuad], [1, top, E.ease.inQuad]], c); if (c < 3) return A.top = top; return BRD_flips(A, A.top || top, 3, c); },
  it: c => [0, 0, 0, A.f1] }),
  (A, c) => [c < 1 ? { air: true, attack: E.move('plunge', clamp(c * 1.1, 0, 1), 'wind'), expr: 'shout' } : c < 3 ? { attack: E.move('plunge', clamp((c - 1) * 1.5, 0, 1), 'active'), expr: 'shout', crouch: c > 1.6 } : BRD_flipping(c, 3), { BRD_upEnd: c }]);
/* ---- and as it lies under him: down on a knee between its shoulders, the blade through the back of its neck, and off it over his own head ---- */
EXE_moves('brdPin', [['raise', .26], ['strike', .1], ['hang', .34], ['recover', .42]], A => ({ him: c => (c < 3 ? [A.from[0], A.from[1], A.from[2], 0] : BRD_flips(A, [A.from[0], A.from[1], A.from[2], 0], 3, c)), it: () => [0, 0, 0, A.f1] }),
  (A, c) => [c < 1 ? { pair: 'pin' /* not words */, pairU: lerp(.19, .5, E.ease.outQuad(c)), expr: 'shout' } : c < 3 ? { pair: 'pin' /* not words */, pairU: lerp(.5, .72, Math.min(1, (c - 1) * 1.6)), expr: 'shout' } : BRD_flipping(c, 3), { down: 1, lie: 'face' /* not words */, hurt: c >= 1 && c < 1.7, hitK: .5, expr: 'shout' }]);
/** the bodies of a person's shape among the giants */
const BRD_MEN = ['cinderking', 'boneking', 'colossus', 'fleshtitan', 'reaver'];
/** a giant's last by finisher id, from: whence he gives it (m.BRD.from: 'ride', 'atop', or null: the floor). What its body is left in is said once it is dead (its own death may have had something to say) */
const BRD_giving = (id, from, S) => def('finishers', id, Object.assign({ whole: true, until: 'recover' /* not words */, shake: 8, clean: true, sounds: [['hnd_blade_in', 1, .7], ['hnd_guard_break', .8, .7]] }, S, { fits: (h, m) => (m.boss && ((m.BRD && m.BRD.from) || null) === from ? { k: S.k || 100, o: Object.assign({ dir: from ? m.facing : undefined, land: BRD_landing(m, from ? m.facing : angTo(h, m), from ? m.facing + Math.PI : angTo(m, h)) }, S.o && S.o(h, m)) } : null), slays(x, v) { v.BRD.own = true; }, slain(x, v) { v.lies = Object.assign({}, S.lies); v.EXE_x = x; v.BRD_f = 1; if (x.rested) BRD_falls(x, v); }, rest(x) { if (!x.m.alive) BRD_falls(x, x.m); } }));
/** he is on his way off it, and it is dead: what becomes of its body, by what it is (its row's falls) */
function BRD_falls(x, v) { const G = BRD_row(v); if (!G || x.fallen) return; x.fallen = true; if (G.falls) G.falls(v, x); if (!v.bosOwnDeath) game.after(.3, () => BOS_rises(v)); }
BRD_giving('king_up', 'ride' /* not words */, { kinds: BRD_MEN, pair: 'brdUp' /* not words */, lies: { own: 'BRD_upEnd', ownU: 4 } });
BRD_giving('king_down', 'atop' /* not words */, { kinds: BRD_MEN, pair: 'brdPin' /* not words */, lies: { lie: 'face' /* not words */ } });
/** is there room for the run up his blade, he coming along the way a: where he steps aside of it, where it comes down, and that no wall stands in it */
const BRD_ramped = (m, a) => { const L0 = ED.L; if (!L0 || !L0.map) return true; const c = Math.cos(a), s = Math.sin(a), at = (f, r) => [m.x + c * f - s * r, m.y + s * f + c * r]; return botWalkable(L0, ...at(BRD_RAMP[0], 0)) && botWalkable(L0, ...at(BRD_RAMP[0], 15)) && L0.map.los(m.x, m.y, ...at(BRD_RAMP[0] - 6, 0)); };
BRD_giving('king', null, { kinds: ['cinderking'], pair: 'brdKing', k: 200, lies: { own: 'BRD_kingEnd', ownU: 7 }, o(h, m) { const a = angTo(h, m), q = [0, .35, -.35, .7, -.7, 1.1, -1.1].map(d => a + d).find(d => BRD_ramped(m, d)); return q === undefined ? null : { dir: q, land: [-54, 0], ramp: true }; } });
// the Colossus: nothing so heavy goes to its knees twice. He goes up its back, the blade down behind its collar, and rides it to the floor, and the floor feels it
def('finishers', 'colossus', { kinds: ['colossus'], pair: 'fell' /* not words */, whole: true, until: 'recover' /* not words */, shake: 8, clean: true, sounds: [['hnd_blade_in', 1, .7], ['hnd_guard_break', 1, .8]],
  fits: (h, m, at) => (m.boss && !(m.BRD && m.BRD.from) ? { k: 160, o: Object.assign({ knees: true }, (at.pair('fell' /* not words */) || {}).o) } : null),
  slays(x, v) { v.BRD.own = true; }, rest(x) { const { h, m, way } = x; BRD_falls(x, m); foeCrash(m, { into: 'floor', by: h, shown: h, ang: way, speed: 200, keep: 0, round: [90, u => (u === m ? null : Object.assign(heroHit(h, 2, { el: 'phys', tags: ['aoe', 'body'] }), { kb: 190, up: 90, ang: Math.atan2(u.y - m.y, u.x - m.x) }))] }); P.ring(m.x, m.y, 12, 90, '#fff2c4', .5); P.dust(m.x, m.y, 0, 30, { speed: 130, size: 2.2 }); sfxAt('hnd_pillar_land', m, { far: 3 }); shake(10); } });
BRD_giving('king_leap', null, { kinds: BRD_MEN, pair: 'brdUp' /* not words */, k: 90, lies: { own: 'BRD_upEnd', ownU: 4 } });

/* ---------- the composed bosses, by their bodies ---------- */
/** what a composed boss has of that role among its patterns (close, zone, aid), the last of them first */
const BRD_role = (m, role) => { const P0 = m.bossDef.phases, l = P0[P0.length - 1].patterns || []; return l.filter(id => REG.patterns[id] && REG.patterns[id].role === role).reverse(); };
/** its element, for its lights */
const BRD_col = m => EL(m.el === 'phys' ? 'void' : m.el).color;
/** the mount's row of one of a person's shape: how it turns, how it bucks, and how far its arms go */
const BRD_man = o => Object.assign({ onto: 'neck' /* not words */, turn: 3.6, first: .9, every: .55, k: .8, heave: .6, swerve: .8, reach: 44, half: 1.65, crash: 45, brink: .5, rests: .5 }, o);
/** it sweats and smokes in its element as it kneels */
const BRD_reeks = (m, dt) => { if (Math.random() < dt * 7) P.add({ kind: 'ember', x: m.x + (Math.random() - .5) * m.r * 2, y: m.y + (Math.random() - .5) * m.r * 2, z: 10 + Math.random() * 30, vz: 12, drag: 1, max: .8, color: BRD_col(m) }); };
/** a soul let out of its skull goes into him, and is life (one of NET_MAKERS): from there to hero h, or, on a copy that knows no more, to that place */
function BRD_soul(x, y, z, h, col) {
  const a = Math.random() * TAU, pts = [], z1 = () => ((h && h.z) || 0) + 16; sfxAt('hnd_breath_out', { x, y }, { pitch: 1.6 }); sfxAt('hnd_fire', { x, y }, { pitch: 1.8, vol: .4 });
  FX.visual(.9, (r, u) => { const w = E.ease.inOut(u), hx = h ? h.x : x, hy = h ? h.y : y, X = lerp(x, hx, w) + Math.cos(a) * 24 * Math.sin(u * Math.PI), Y = lerp(y, hy, w) + Math.sin(a) * 24 * Math.sin(u * Math.PI), Z = lerp(z, z1(), w) + 16 * Math.sin(u * Math.PI); pts.push([X, Y, Z]); if (pts.length > 9) pts.shift(); r.queue(X, Y, Z, g => { px.glow(g, 1); pts.forEach((p, i) => { const q = r.w(...p); px.disc(g, q[0], q[1], .5 + i * .22, i > 6 ? '#ffffff' : col); }); px.glow(g, 0); }, { emissive: 1, bias: 60 }); L.add(X, Y, Z, 40, .6, { color: col }); });
}
netFile({ makers: { BRD_soul: [() => BRD_soul, f => { BRD_soul = f; }] } });
// the Bone King: three souls go round his skull, and each stab lets one of them out, which is life to him who did it. Brought down he loses his crown, and with it the help he calls
def('giants', 'boneking', { mount: BRD_man({ swing: [E.MOVES.backslash, E.MOVES.slash] }), pants: BRD_reeks, end: true,
  wounded(m, n, p) { if (ED.net === 'client') return; const H = m.rig.head(), h = p.h; BRD_soul(H[0], H[1], H[2], h, BRD_col(m)); if (n <= 3) h.hp = Math.min(h.maxHp, h.hp + h.maxHp * TUNE.exeHeal); },
  part: { gold: 7, pattern: m => BRD_role(m, 'aid'), off(m) { const H = m.rig.head(); BRD_flies('crown' /* not words */, H[0], H[1], H[2] + 5, m.facing + BRD_side() * (.6 + Math.random() * .6)); } },
  bare(m) { if (m.rig.o.hat) m.rig.o.hat = null; },
  /** nothing holds his bones together any more: they go down where they are, his crown on top of them */
  falls(m) { const H = m.rig.head(); m.EXE_x = null; m.lies = { dieBy: 'heap' /* not words */, bones: true }; m.rig.dieT = 1; if (m.rig.o.hat) BRD_flies('crown' /* not words */, H[0], H[1], H[2] + 4, m.facing + BRD_side() * .7); } });
/** how much of its armour the Colossus has left: a stab from its back takes a third of it, for good, and its shield all there is */
const BRD_plated = (m, x) => { const A0 = m.BRD.armor === undefined ? (m.BRD.armor = m.armor || 0) : m.BRD.armor; m.armor = A0 * clamp(1 - x / 4, 0, 1); };
// the Armored Colossus: each stab breaks a plate off it, and it is the softer for it from then on, whoever strikes it; brought down it loses its shield, and all that was left of its armour
def('giants', 'colossus', { mount: BRD_man({ swing: [E.MOVES.backslash, E.MOVES.slash], turn: 3, every: .7 }), pants: BRD_reeks, end: true,
  wounded(m) { if (ED.net === 'client') return; const x = Math.min(3, (m.BRD_x || 0) + 1); if (m.BRD_x < 4) { m.BRD_x = Math.max(m.BRD_x, x); BRD_plated(m, m.BRD_x); } const N = E.backOf(m, 'neck' /* not words */); BRD_plate(N.x, N.y, N.z); },
  part: { gold: 7, x: 4, pattern: m => BRD_role(m, 'aid'), off(m) { const J = m.rig.J, o = m.rig.worldOffset(E.V3.lerp(J.elbowL, J.handL, .5)); BRD_plated(m, 4); BRD_flies('shield' /* not words */, m.x + o[0], m.y + o[1], o[2], m.facing - 1.2 - Math.random() * .5, (m.rig.C && m.rig.C.cloth) || '#6a2a2e', 74); } },
  bare(m) { if (m.BRD_x >= 4 && m.rig.o.armor) m.rig.o.armor = false; } });
/** a plate of its armour goes to pieces there (one of NET_MAKERS) */
function BRD_plate(x, y, z) { sfxAt('hnd_guard_break', { x, y }, { pitch: 1.2 }); P.bits(x, y, z, 16, ['#9aa2b4', '#555c6c', '#e8ecf6', '#d0a85a']); P.sparks(x, y, z, 10, null, { color: '#ffe6a0' }); }
/** a boil of the Titan's bursts, or all of it: its own venom, over whoever of its own stands about */
function BRD_boil(h, m, r1, k) { const el = m.el === 'phys' ? 'venom' : m.el; P.bits(m.x, m.y, 30, 14, ['#8a3a3a', '#5a2a2a', EL(el).color]); sfxAt('hnd_body_soft', m, { pitch: .7 }); if (ED.net !== 'client') FX.nova({ team: 'hero', src: h, x: m.x, y: m.y, r0: 8, r1, dur: .3, el, hit: Object.assign(heroHit(h, k, { el, tags: ['aoe'] }), { kb: 120 }) }); }
// the Flesh Titan: each stab opens one of its boils over its own; brought down it breaks the spikes off its back, and with them what it does to the floor
def('giants', 'fleshtitan', { mount: BRD_man({ turn: 4, k: .85, reach: 40, swing: undefined }), pants: BRD_reeks, end: true,
  wounded(m, n, p) { BRD_boil(p.h, m, 58, TUNE.rideHit); },
  part: { gold: 7, pattern: m => ['groundspikes', 'shockring'].concat(BRD_role(m, 'zone')), off(m) { const N = E.backOf(m, 'neck' /* not words */); for (let i = 0; i < 4; i++) BRD_flies('spike' /* not words */, N.x, N.y, N.z, m.facing + Math.PI + (i - 1.5) * .6, undefined, 40 + 14 * i); } } });
/** the Six-Armed Reaver's own arms come up over its shoulders for him: so often, a hand from either side by turns. He goes under it who leans away from it */
const BRD_GRABS = 2.4;
REG.giants.fleshtitan.falls = m => {   // (it swells where the blade went in, and there is nothing left of it)
  const el = m.el === 'phys' ? 'venom' : m.el, e = EL(el); m.gone = true; for (let k = 0; k < 4; k++) P.bits(m.x, m.y, 14 + k * 12, 18, ['#8a3a3a', '#5a2a2a', '#b8948a', '#e0d4b8', e.color]); P.explosion(m.x, m.y, 24, 1.6, { flash: false }); P.ring(m.x, m.y, 10, 70, e.color, .5); FX.scorch(m.x, m.y, 26); BOS_burstRings(m.x, m.y, el, 2, { r0: 20, step: 20 }); sfxAt('hnd_body_soft', m, { pitch: .5 }); sfxAt('boom', m, {}); shake(8);
  for (let i = 0; i < 3; i++) BRD_flies('spike' /* not words */, m.x, m.y, 34, m.facing + i * 2.1, undefined, 50 + 16 * i);
};
// the Six-Armed Reaver: its arms reach its own back; each stab takes one of the four that grew out of it, for good: fewer that come for him, and fewer blades in every blow it strikes. Brought down, the last of them are off
def('giants', 'reaver', { mount: BRD_man({ swing: [E.MOVES.backslash, E.MOVES.slash], every: .8 }), pants: BRD_reeks, end: true,
  rides(m, p, dt) { if (p.far || p.fist || p.its.name !== 'ridden') return; p.BRD_g = (p.BRD_g === undefined ? 1.3 : p.BRD_g) - dt * (m.BRD_x >= 4 ? 0 : 1); if (p.BRD_g > 0) return; p.BRD_g = BRD_GRABS; p.BRD_s = -(p.BRD_s || 1); p.next = Math.max(p.next, 1); p.E0.swat(p.BRD_s); sfxAt('hnd_whoosh', m, { pitch: 1.4 }); },
  wounded(m) { if (ED.net === 'client' || m.BRD_x >= 4) return; const x = m.BRD_x = (m.BRD_x || 0) + 1; m.dmg *= .95; BRD_armOff(m, x); },
  part: { gold: 7, x: 4, pattern: m => ['spinattack', 'teleportstrike'].concat(BRD_role(m, 'close')), off(m) { for (let x = (m.BRD_x || 0) + 1; x <= 4; x++) { m.dmg *= .95; BRD_armOff(m, x); } } } });
/** the x-th arm of it that is cut off: by turns, the lower ones first */
function BRD_armOff(m, x) { const s = x % 2 ? 1 : -1; BRD_flies('arm' /* not words */, m.x, m.y, 30, m.facing + s * (1.7 + .5 * Math.random()), (m.rig.C && m.rig.C.skin) || '#8a8098', 50 + 12 * x); P.bits(m.x, m.y, 34, 8, ['#6a1e2a', '#3a1020']); }
/** has the Reaver that arm still (s: its side, k: 0 the upper pair, 1 the lower): 36-bosses.js draws those */
const BRD_armed = (m, s, k) => (m.BRD_x || 0) < (k ? (s > 0 ? 1 : 2) : s > 0 ? 3 : 4);
netFile({ makers: { BRD_plate: [() => BRD_plate, f => { BRD_plate = f; }] } });
