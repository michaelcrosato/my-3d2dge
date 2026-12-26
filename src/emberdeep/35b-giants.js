/* =============================================================================
 * THE GIANTS: the bosses that can be brought down, a row of def('giants') each (35a-boss-rides.js, 5, is the manual): why one stays up there, what is off it once it has been down, and the blow each of them dies by.
 *   the Cinder King   his fire goes out as he is spent, and comes back as his rider's grip goes: by it one sees how long there is. He calls his dead to have him off, and his own greatsword goes through them; a vent he strides over goes off under him, and is a wound; run into
 *                     his throne he is down at once, and the throne is gone. Thrown, one has a lick of all that fire. His crown is off: he calls nobody any more. His end: up the blade of his own greatsword, and down through the crown
 *   the Brood Mother  each stab opens her sac; she runs, whirls, and is run into her walls (worth two). On her back, her legs in the air, he stands on her belly. No sac, no eggs. Her end: she goes up her own thread; he leaps after her, cuts it, and comes down on her
 *   the Deep Wyrm     a neck to ride, half of it out of the floor; when it has had enough it rears, roars for a second, and takes him off it in its jaws. Its horns are off: it comes up under nobody. Its end: in its open jaws, the blade up through the roof of its mouth
 *   the composed ones, by their bodies: the Bone King's three souls, one a stab, are life; the Colossus loses a plate of its armour a stab, for good, and its shield; the Flesh Titan's boils burst over its own, its spikes break off; the Reaver's own arms come for him
 *                     over its shoulders, and each stab takes one off. They go to pieces, are ridden down like a tree, burst, or close on their own blades
 * And the Wyrm's jaws, a hold like the Brute's arms (def('holds', 'jaws'), its pattern 'wyrmjaws'): up under him out of the floor, high over it, and out of them by force; torn out of, it is spent.
 *
 * THE LAST BLOWS are finishers (def('finishers'), 23-executions.js) for these kinds alone, one for each place he may give it from (m.BRD.from): up on it, on top of it, and from the floor. A person's body plays a word of its own by the pair's clock (BRD_end), and stays so as a
 * corpse (m.lies { own }); a beast's is the pair's until he is off it (late). What comes off one flies, rolls and lies there: BRD_flies(what, ...), its pictures BRD_BITS.
 * Private names start with BRD_. Its words are lines (35b-giants.lines.json: the pattern's name).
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
/** what of a giant's, struck off it at (x, y, z), goes flying the way a, hops, rolls and lies there for a minute (one of NET_MAKERS: every copy sees it. what: a name of BRD_BITS, and no other: it may come from the wire) */
function BRD_flies(what, x, y, z, a, col = '#8a7a8a', v = 62) {
  const B = Object.hasOwn(BRD_BITS, what) ? BRD_BITS[what] : null; if (!B) return; const c = Math.cos(a), s = Math.sin(a), M = ED.L && ED.L.map, o = { tip: 1, spin: a, lit: 1, col, still: false }; let X0 = x, Y0 = y, z0 = z * MOV_tall(game.view), vz = 95, sp = v, turn = 0;   // (from as high as it is drawn there)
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
const BRD_kingSmokes = (m, n, z0, z1) => { for (let i = 0; i < n; i++) P.smoke(m.x + (Math.random() - .5) * m.r * 1.5, m.y + (Math.random() - .5) * m.r * 1.5, (z0 + Math.random() * (z1 - z0)) * MOV_tall(game.view), 1, { size: 3 + Math.random() * 1.5, color: '#3a3238', dark: '#141014', light: '#5a5058' }); };
def('giants', 'cinderking', {
  mount: { onto: 'neck' /* not words */, turn: 3.6, first: .9, every: .55, k: .8, heave: .6, swerve: .8, swing: [E.MOVES.backslash, E.MOVES.slash], reach: 50, half: 1.7, crash: 45, brink: .5, rests: .5 },
  /** his fire goes out: that is what is seen of it from across his hall */
  goesOut(m) { sfxAt('hnd_fire', m, { pitch: .5 }); BRD_kingSmokes(m, 11, 12, 60); for (let i = 0; i < 12; i++) P.add({ kind: 'ember', x: m.x + (Math.random() - .5) * 16, y: m.y + (Math.random() - .5) * 16, z: 14 + Math.random() * 40, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 60, vz: 20 + Math.random() * 40, drag: 2, max: .8, color: '#ff8a3a' }); },
  pants(m, dt) { if (Math.random() < dt * 5) BRD_kingSmokes(m, 1, 24, 44); if (Math.random() < dt * 4) P.add({ kind: 'ember', x: m.x + (Math.random() - .5) * m.r, y: m.y + (Math.random() - .5) * m.r, z: 20 + Math.random() * 20, vz: 14, drag: 1, max: .8, color: '#c84a1a' }); },
  /** somebody is up on him: he calls his dead to have him off, for as long as he has his crown; and they stand where his own blade goes */
  mounted(m) { if (m.BRD_x) return; const S = BOS_kingSpots(m, 3 + m.phase, { x: m.x, y: m.y }, .8); sfxAt('bos_roar', m, { vol: .5, pitch: 1.2 }); game.after(.8, () => { if (m.alive && ED.boss === m) BOS_kingRaise(S); }); },
  /** a vent he strides over goes off under him */
  rides(m, p) { if (p.v < 20 || ED.net === 'client') return; for (const v of ED.L.things) if (v.kind === 'vent' && v.prime && (v.st === 'idle' || v.st === 'warn') && !(v.cool > 0) && Math.hypot(v.x - m.x, v.y - m.y) < 13) { v.st = 'warn'; v.t = Math.max(v.t, BOS_VENT_WARN - .1); v.src = p.h; } },
  /** into a wall: a stab's worth. Into his own throne: it is the end of the ride, and of the throne */
  walled(m) {
    const T = (ED.L.things || []).find(q => q.kind === 'throne' && !q.broken && Math.hypot(q.x - m.x, q.y - m.y) < q.r + m.r + 12); if (!T) return 1; T.broken = 1; T.heat = 0; T.flare = 0;
    BRD_throneBursts(T.x, T.y); handsEvent('broke', { what: 'pillar', of: 'stone', thing: T, by: m.act && m.act.pair ? m.act.pair.h : undefined }); return 9;
  },
  /** he has thrown him, and all of his fire comes back at once: whoever stands by has it, and the one who was up there a last lick of it */
  threw(m, h) { BRD_kingFlares(m.x, m.y); const S = heroSide(), a = h.act, takes = a && a.takes; if (a) a.takes = null; h.inv = 0; dealDamage(h, { src: m, amount: m.dmg * .45, el: 'fire', kb: 0, now: true, tags: ['blast'], statusChance: .8 }); if (a) a.takes = takes; h.inv = Math.max(h.inv, .5); for (const u of S) if (u !== h && Math.hypot(u.x - m.x, u.y - m.y) < 34) dealDamage(u, { src: m, amount: m.dmg * .5, el: 'fire', kb: 150, ang: angTo(m, u) }); },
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
BRD_end('BRD_kingEnd' /* not words */, [[0, { h: [-.12, 0, .53], t: [.3, 0, 0], n: [.4, 0], R: [.26, .16, -.93], L: [.26, .16, -.93], r: [-.5, .26, 0], l: [-.5, .26, 0], k: [1, .3, -.5], b: [.88, .4, -.3] }],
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
BRD_end('BRD_upEnd' /* not words */, [[0, { h: [0, 0, .95], t: [.1, 0, 0], n: [.1, 0], R: [.1, .5, .5], L: [.1, .5, .5], r: [.2, .3, 0], l: [-.3, .3, 0], b: [-.4, .6, .6] }], [.9, { h: [-.03, 0, .97], t: [-.12, 0, 0], n: [-.3, 0], R: [-.1, .1, .98], L: [-.1, .1, .98], r: [.24, .34, 0], l: [-.34, .34, 0], b: [-.7, .2, .68] }],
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
const BRD_giving = (id, from, S) => def('finishers', id, Object.assign({ boss: true, whole: true, until: 'recover' /* not words */, shake: 8, clean: true, sounds: [['hnd_blade_in', 1, .7], ['hnd_guard_break', .8, .7]] }, S, { fits: (h, m) => (m.boss && ((m.BRD && m.BRD.from) || null) === from ? { k: S.k || 100, o: Object.assign({ dir: from ? m.facing : undefined, land: BRD_landing(m, from ? m.facing : angTo(h, m), from ? m.facing + Math.PI : angTo(m, h)) }, S.o && S.o(h, m)) } : null), slays(x, v) { v.BRD.own = true; }, slain(x, v) { v.lies = Object.assign({}, S.lies); v.EXE_x = x; v.BRD_f = 1; if (x.rested) BRD_falls(x, v); }, rest(x) { if (!x.m.alive) BRD_falls(x, x.m); } }));
/** he is on his way off it, and it is dead: what becomes of its body, by what it is (its row's falls) */
function BRD_falls(x, v) { const G = BRD_row(v); if (!G || x.fallen) return; x.fallen = true; if (G.falls) G.falls(v, x); if (!v.bosOwnDeath) game.after(.3, () => BOS_rises(v)); }
BRD_giving('king_up', 'ride' /* not words */, { kinds: BRD_MEN, pair: 'brdUp' /* not words */, lies: { own: 'BRD_upEnd' /* not words */, ownU: 4 } });
BRD_giving('king_down', 'atop' /* not words */, { kinds: BRD_MEN, pair: 'brdPin' /* not words */, lies: { lie: 'face' /* not words */ } });
/** is there room for the run up his blade, he coming along the way a: where he steps aside of it, where it comes down, and that no wall stands in it */
const BRD_ramped = (m, a) => { const L0 = ED.L; if (!L0 || !L0.map) return true; const c = Math.cos(a), s = Math.sin(a), at = (f, r) => [m.x + c * f - s * r, m.y + s * f + c * r]; return botWalkable(L0, ...at(BRD_RAMP[0], 0)) && botWalkable(L0, ...at(BRD_RAMP[0], 15)) && L0.map.los(m.x, m.y, ...at(BRD_RAMP[0] - 6, 0)); };
BRD_giving('king', null, { kinds: ['cinderking'], pair: 'brdKing', k: 200, lies: { own: 'BRD_kingEnd' /* not words */, ownU: 7 }, o(h, m) { const a = angTo(h, m), q = [0, .35, -.35, .7, -.7, 1.1, -1.1].map(d => a + d).find(d => BRD_ramped(m, d)); return q === undefined ? null : { dir: q, land: [-54, 0], ramp: true }; } });
// the Colossus: nothing so heavy goes to its knees twice. He goes up its back, the blade down behind its collar, and rides it to the floor, and the floor feels it
def('finishers', 'colossus', { boss: true, kinds: ['colossus'], pair: 'fell' /* not words */, whole: true, until: 'recover' /* not words */, shake: 8, clean: true, sounds: [['hnd_blade_in', 1, .7], ['hnd_guard_break', 1, .8]],
  fits: (h, m, at) => (m.boss && !(m.BRD && m.BRD.from) ? { k: 160, o: Object.assign({ knees: true }, (at.pair('fell' /* not words */) || {}).o) } : null),
  slays(x, v) { v.BRD.own = true; }, rest(x) { const { h, m, way } = x; BRD_falls(x, m); foeCrash(m, { into: 'floor', by: h, shown: h, ang: way, speed: 200, keep: 0, round: [90, u => (u === m ? null : Object.assign(heroHit(h, 2, { el: 'phys', tags: ['aoe', 'body'] }), { kb: 190, up: 90, ang: Math.atan2(u.y - m.y, u.x - m.x) }))] }); P.ring(m.x, m.y, 12, 90, '#fff2c4', .5); P.dust(m.x, m.y, 0, 30, { speed: 130, size: 2.2 }); sfxAt('hnd_pillar_land', m, { far: 3 }); shake(10); } });
BRD_giving('king_leap', null, { kinds: BRD_MEN, pair: 'brdUp' /* not words */, k: 90, lies: { own: 'BRD_upEnd' /* not words */, ownU: 4 } });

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
const BRD_GRABS = 1.5;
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

/* ---------- the Brood Mother ---------- */
/** a point of a crawler's body as it stands now, in its own frame (ahead, to its right, up), in the world */
const BRD_onBody = (m, f, r, z) => { const R = m.body.rig, w = R.L(f, r, z); return [m.x + w[0], m.y + w[1], Math.max(0, R.bz + w[2])]; };
/** how foe m of eight legs bucks: by the side it lashes out to on its rider's own copy, else by the clock; its legs, its fangs and its sac with it */
function BRD_bucks(m, a) { const p = a.pair, F = p && p.fist, k = F ? F.t / F.T : 0, t = game.time * 11 + m.ph; return F ? (k < .36 ? { rear: 1, fang: 1, crouch: 0 } : k < .6 ? { crouch: 1, lunge: 1, fang: 1 } : { crouch: .4, fang: .6 }) : { fang: .6 + .4 * Math.sin(t), crouch: .35 + .3 * Math.sin(t * .7), dash: 1 }; }
/** her sac opens, or bursts for good: her young all over the floor, and none of them alive (one of NET_MAKERS) */
function BRD_sac(x, y, z, all) { sfxAt('bst_squelch', { x, y }, { pitch: all ? .6 : 1 }); sfxAt('bst_egg', { x, y }, {}); P.bits(x, y, z, all ? 40 : 16, ['#f0e8c8', '#dccca4', '#b8a07e', '#9ad84a']); P.ring(x, y, 4, all ? 46 : 24, '#d8f0a0', .35); if (all) { P.dust(x, y, z, 12, { color: '#d8d0a0', speed: 60 }); shake(4); } }
netFile({ makers: { BRD_sac: [() => BRD_sac, f => { BRD_sac = f; }] } });
// she runs with him, whirls, and is run into her own walls (that is worth two stabs); each stab opens the sac he sits before, and there is that much less of it; brought down she is on her back, her legs in the air, and he on her belly. The sac gone, she lays no more
def('giants', 'broodmother', { end: true, low: .5,
  mount: { onto: 'astride' /* not words */, seat: m => { const R = m.body.rig, q = BRD_onBody(m, -.9, 0, 2.6); return [q[0], q[1], q[2], m.facing, clamp(R.pitch, -.5, .5), 0]; }, pace: 1.35, turn: 5, first: .8, every: .5, k: .85, heave: .8, swerve: 3.4, reach: 46, half: 1.8, crash: 60, brink: .5, rests: .5 },
  goesOut(m) { sfxAt('bst_screech', m, { pitch: .7, vol: .6 }); P.bits(m.x, m.y, 10, 10, ['#9ad84a', '#d8f0a0']); }, pants(m, dt) { if (Math.random() < dt * 6) P.add({ kind: 'bit', x: m.x + (Math.random() - .5) * 20, y: m.y + (Math.random() - .5) * 20, z: 9, vz: 10, g: 200, max: .7, color: '#9ad84a' }); },
  walled: () => 2,
  /** spent in the middle of a leap, or on her thread: she drops */
  moves(m, a, dt) { m.vx = m.vy = 0; if (a.drop === undefined) { a.drop = m.bstLift || 0; a.dropV = 0; } if (a.drop <= 0) return; a.dropV += 520 * dt; a.drop = Math.max(0, a.drop - a.dropV * dt); m.z = a.drop; if (!a.drop) { P.dust(m.x, m.y, 0, 22, { speed: 90, size: 2.2 }); sfxAt('boom', m, { vol: .6 }); shake(6); } },
  wounded(m, n, p) { if (ED.net === 'client' || m.BRD_x >= 3) return; const q = BRD_onBody(m, -6, 0, 3); m.BRD_x = (m.BRD_x || 0) + 1; BRD_sac(q[0], q[1], q[2], m.BRD_x >= 3); if (m.BRD_x >= 3) BRD_breaks(m, p.h); },   // (the third is the end of it, though it came in another ride and she was never down: she lays no more)
  part: { gold: 8, x: 3, pattern: () => ['broodeggs'], off(m) { if (!(m.BRD_x >= 3)) { const q = BRD_onBody(m, -6, 0, 3); BRD_sac(q[0], q[1], q[2], true); } } },
  bare(m) { const R = m.body.rig, to = m.BRD_x >= 3 ? 0 : 1 - .24 * m.BRD_x; if (R.o.egg !== to) R.o.egg = approach(R.o.egg, to, .03); },
  top(m) { const q = BRD_onBody(m, .6, 0, 0); return [q[0], q[1], q[2] + 2.1 * (m.scale || 1)]; }, under: m => [[m.x, m.y, m.r + 18]] });
/* ---- her end: she goes for the dark she came down out of, up her own thread; he goes up after her and cuts it, and comes down on her with all her weight under him ---- */
/** the thread, cut at (x, y, z): the upper end of it springs back into the dark (one of NET_MAKERS) */
function BRD_thread(x, y, z) { sfxAt('hnd_rope_snap', { x, y }, {}); FX.visual(.8, (r, u) => r.queue(x, y, z, g => { const z0 = z + 380 * u * u, n = 9, pts = []; for (let i = 0; i <= n; i++) { const k = i / n, w = (1 - k) * 16 * (1 - u) * Math.sin(k * 7 + u * 30); pts.push(r.w(x + w, y - w, z0 + 400 * k)); } px.blend(g, 1 - u, 'normal' /* not words */, () => { for (let i = 0; i < n; i++) px.line(g, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], '#f0ecf8'); }); }, { bias: 2 })); }
netFile({ makers: { BRD_thread: [() => BRD_thread, f => { BRD_thread = f; }] } });
/** the clock (the beat's number and how far through it) of the pair that has foe m, at the share u of it: its own copy's to the hair, another's by the beats B as they are written */
function BRD_clock(m, u, B) { const h = m.act && m.act.by, x = h && h.act && h.act.x, A = x && x.m === m && x.A, L = A ? A.beats : B, all = L.reduce((n, b) => n + b[1], 0); let t = u * all; for (let i = 0; i < L.length; i++) { if (t <= L[i][1] || i === L.length - 1) return i + clamp(t / L[i][1], 0, 1); t -= L[i][1]; } return 0; }
const BRD_BROOD = [['gather', .44], ['leap', .3], ['fall', .3], ['strike', .12], ['hang', .26], ['recover', .42]];
EXE_moves('brdBrood', BRD_BROOD, A => ({
  him: c => { const s = A.other.scale || 1, top = [0, 0, 6.7 + 2.1 * s + 4, 0]; return c < 3 ? EXE_way([[0, A.from], [.9, [-19, 9, 0, 0], E.ease.outQuad], [1.05, [-19, 9, 0, 0]], [1.95, [-13, 0, 92, 0], E.ease.outQuad], [2.15, [-11, 0, 95, 0]], [3, top, E.ease.inQuad]], c) : c < 5 ? top : BRD_flips(A, top, 5, c); },
  it: c => [0, 0, c < 2.05 ? 60 * E.ease.inOut(clamp(c / 1.5, 0, 1)) + 2 * Math.sin(c * 9) : c < 3 ? 60 * (1 - Math.pow((c - 2.05) / .95, 2)) : 0, A.f1 + .5 * Math.sin(Math.min(c, 2) * 2)] }),
  (A, c) => [c < 1 ? { crouch: true, stance: 'guard' /* not words */, expr: 'angry' } : c < 1.7 ? { air: true, vz: 80, attack: E.move('slash', clamp((c - 1) / .7, 0, 1), 'wind'), expr: 'angry' } : c < 2.15 ? { air: true, attack: E.move('slash', clamp((c - 1.7) / .4, 0, 1), 'active'), expr: 'shout' } : c < 3 ? { air: true, attack: E.move('plunge', clamp((c - 2.15) / .7, 0, 1), 'wind'), expr: 'shout' } : c < 5 ? { attack: E.move('plunge', 1, 'active'), crouch: true, expr: 'shout' } : BRD_flipping(c, 5), {}]);
/** how she looks in it: her legs drawn in as she is pulled up; the thread cut, over on her back she falls, her legs in the air */
const BRD_broodDies = (m, u) => { const c = BRD_clock(m, u, BRD_BROOD), t = game.time * 13; return c < 2.05 ? { hurt: 1, fang: 1, curl: .15 + .1 * Math.sin(t), rear: .4 } : { flip: clamp((c - 2.05) / .7, 0, 1), kick: 1, hurt: 1, fang: 1 }; };
/** she lies on her back as she dies, and stays so */
const BRD_onBack = v => { const R = v.body && v.body.rig; if (R && R.o) { R.o.flip = true; R.over = 1; R.W.curl = Math.max(R.W.curl, .8); } };   // (its legs folded over it as they were: a giant's draw in slowly)
/** (late: it is dead as he leaves it, not as the blade goes in: till then its body is the pair's, held on his blade; over: he is drawn before it, in its very mouth) what is left of a beast that has had its own end: slain(x, v) and rest(x) of its finishers */
const BRD_beastly = (S, lies) => Object.assign({ boss: true, whole: true, late: true, over: true, until: 'recover' /* not words */, shake: 8, clean: true, sounds: [['hnd_blade_in', 1, .7], ['bst_squelch', 1, .7]], slays(x, v) { v.BRD.own = true; }, slain(x, v) { if (lies) lies(v, x); if (x.rested) BRD_falls(x, v); }, rest(x) { if (!x.m.alive) BRD_falls(x, x.m); } }, S);
def('finishers', 'brood', BRD_beastly({ kinds: ['broodmother'], bodies: ['crawler'], pair: 'brdBrood' /* not words */, wear: { crawler: BRD_broodDies },
  fits: (h, m) => (m.boss && !(m.BRD && m.BRD.from) ? { k: 200, o: { dir: angTo(h, m), land: BRD_landing(m, angTo(h, m), angTo(m, h)) } } : null),
  goes(x) { if (!x.cut && BRD_clock(x.m, x.A.u, BRD_BROOD) >= 2.05) { x.cut = true; BRD_thread(x.m.x, x.m.y, 78); shake(3); game.freeze(.04); } } }, BRD_onBack));
REG.giants.broodmother.falls = m => { const q = [m.x, m.y]; m.BRD_x = 3; m.body.rig.o.egg = 0; BRD_sac(q[0], q[1], 16, true); BST_ichor(m, '#9ad84a', 40); P.ring(m.x, m.y, 8, 80, '#9ad84a', .6); FX.scorch(m.x, m.y, 30, '#2a4a1a'); shake(6); };

/* ---------- the Deep Wyrm ---------- */
/** where he sits on its neck: [x, y, z, the way it goes there, nose up, over to a side] */
function BRD_wormSeat(m) { const g = m.body.rig.seg, q = g[3], p = g[1], a = Math.atan2(p.y - q.y, p.x - q.x), flat = Math.hypot(p.x - q.x, p.y - q.y); return [q.x, q.y, Math.max(2, q.z + q.r * .92), flat > 4 ? a : m.facing, clamp(Math.atan2(p.z - q.z, Math.max(4, flat)), -.7, .7), 0]; }
/** what its neck and its jaws do in one of this part's acts, by its name and the share u of it (a: the act itself, where its own copy has it) */
function BRD_wormSays(m, name, u, a) {
  const R0 = BST_R0(m), t = game.time + m.ph, c = Math.cos(m.facing), s = Math.sin(m.facing), on = (f, r, z) => [(c * f - s * r) * R0, (s * f + c * r) * R0, z * R0];
  if (name === 'spent') return u > .9 ? { jaw: .8, sway: on(.4, 0, .4) } : { jaw: .4 + .25 * Math.sin(t * 5), sway: on(1.5, .5 * Math.sin(t * 1.6), -.25 + .12 * Math.sin(t * 5)) };
  if (name === 'last') return { jaw: .65 + .3 * Math.sin(t * 3), sway: on(.6 + .5 * Math.sin(t * 1.3), 1.6 * Math.sin(t * 1.9), -.3), writhe: .25 };
  if (name === 'hugs') return { jaw: .38 + .1 * Math.sin(t * 15), sway: on(1.2, 1.5 * Math.sin(t * 8), -.3) };
  if (name === 'ridden') { const p = a && a.pair, F = p && p.fist, k = F ? F.t / F.T : 0, d = F ? F.side * (k < .36 ? -k / .36 : k < .6 ? lerp(-1, 1, (k - .36) / .24) : 1 - (k - .6) / .4) : 0; return { jaw: p && p.warned ? 1 : F ? .9 : .45 + .2 * Math.sin(t * 6), sway: on(.5, F ? 2.6 * d : .7 * Math.sin(t * 3), p && p.warned ? .5 : .2), writhe: .35 }; }
  if (name === 'toppled') { const [r, g, l, up] = BRD_parts(u); return up > 0 ? { jaw: .9, writhe: .4 * up } : g >= 1 ? { jaw: .35 + .1 * Math.sin(t * 4), writhe: .12 } : g > 0 ? { jaw: 1, writhe: .3 } : { jaw: 1, sway: on(-1.4 * r, 0, .6 * r), writhe: .5 }; }
  return { jaw: .5 };
}
/** how long it bears somebody on its neck before it goes for him itself: s; warns: for so long it rears and roars first */
const BRD_DIVE = { after: 6.4, warns: 1.15 };
const BRD_EARTH = ['#6a5a4a', '#8a7a64', '#4a3a2a'];
// it runs with half of it out of the floor, and he on its neck; when it has had enough of him it rears, roars, and has him in its jaws, unless he is off it by then or has it down. Brought down its neck lies along the floor, and its horns are broken: it dives no more to come up under anybody
def('giants', 'wyrm', { burrows: true, end: true, low: .3, peak(m) { const q = m.body.rig.seg[0]; return Math.max(0, q.z) + q.r; }, long: m => 5.4 * BST_R0(m),
  mount: { onto: 'astride' /* not words */, seat: BRD_wormSeat, pace: 1.55, turn: 2.7, first: 1, every: .7, k: .8, heave: .9, swerve: 1.4, reach: 50, half: 1.7, crash: 70, brink: .5, rests: .5 },
  goesOut(m) { sfxAt('bst_roar', m, { pitch: 1.5, vol: .5 }); P.bits(m.x, m.y, 4, 22, BRD_EARTH); }, pants(m, dt) { if (Math.random() < dt * 7) P.smoke(m.x + Math.cos(m.facing) * 14, m.y + Math.sin(m.facing) * 14, 10, 1, { size: 3, color: '#4a4048', dark: '#1a1418', light: '#6a6068' }); },
  moves(m, a, dt) {
    const R0 = BST_R0(m); m.vx = m.vy = 0; if (a.name === 'spent') m.hz = approach(m.hz, a.u > .9 ? R0 * 2.2 : R0 * 1.15, dt * 170); else if (a.name === 'last') m.hz = approach(m.hz, R0 * (2.3 + .25 * Math.sin(game.time * 2.6)), dt * 170);
    else if (a.name === 'toppled') {
      const [r, g, , up] = BRD_parts(a.u); if (g <= 0) { m.hz = lerp(m.hz, R0 * 5.2, Math.min(1, dt * 9 * (.4 + r))); a.x0 = m.x; a.y0 = m.y; a.h0 = m.hz; }
      else if (up <= 0) { const e = g * g; if (g < 1) { const x = lerp(a.x0, a.x0 + Math.cos(a.way) * R0 * 4.6, e), y = lerp(a.y0, a.y0 + Math.sin(a.way) * R0 * 4.6, e); if (!ED.L.map.solidAt(x + Math.cos(a.way) * R0, y + Math.sin(a.way) * R0)) { m.x = x; m.y = y; } } m.hz = lerp(a.h0, R0 * .85, e * e); } else m.hz = approach(m.hz, R0 * 3.4, dt * 90);
    }
  },
  rides(m, p, dt) {
    const R0 = BST_R0(m); p.dive = (p.dive === undefined ? BRD_DIVE.after : p.dive) - dt; if (p.dive > BRD_DIVE.warns) { m.hz = approach(m.hz, R0 * (1.7 + .6 * Math.sin(p.gait * 5.2)), dt * 170); return; }
    if (!p.warned) { p.warned = true; sfxAt('bst_roar', m, { pitch: 1.2 }); shake(4); if (ED.net !== 'client') FX.telegraph({ shape: 'circle', x: m.x, y: m.y, r: 34, dur: BRD_DIVE.warns, owner: m, follow: m, color: HLD_COLOR[0] }); }
    m.hz = approach(m.hz, R0 * 4.2, dt * 120); p.v *= Math.exp(-4 * dt); p.brink = Math.max(p.brink, .06); p.next = Math.max(p.next, .3); if (p.dive > 0 || ED.net === 'client') return;
    const h = p.h; HLD_ends(p, 'taken' /* not words */); if (!(TUNE.holdTime > 0) || !mayPlace('holds')) return; h.inv = 0; dealDamage(h, { src: m, amount: m.dmg * REG.holds.jaws.bite, el: 'phys', kb: 0, hold: 'jaws', now: true });
  },
  wounded(m) { const q = m.body.rig.seg[2]; P.bits(q.x, q.y, q.z + q.r, 10, ['#5a1410', '#ff7a2a', '#4e3c38']); },
  part: { gold: 8, pattern: () => ['wyrmburst', 'wyrmjaws'], off(m) { const q = m.body.rig.seg[0]; for (const s of [-1, 1]) BRD_flies('horn' /* not words */, q.x, q.y, q.z + q.r, m.facing + s * (1 + Math.random() * .6), undefined, 66); } },
  bare(m) { m.body.rig.o.horns = false; },
  top(m) { const q = m.body.rig.seg[2]; return [q.x, q.y, Math.max(0, q.z) + q.r * .92]; },
  under(m, a) { const R0 = BST_R0(m); return [0, 1, 2, 3, 4].map(k => [lerp(a.x0 || m.x, m.x, k / 4), lerp(a.y0 || m.y, m.y, k / 4), R0 + 7]).concat([[m.x + Math.cos(m.facing) * R0 * 1.4, m.y + Math.sin(m.facing) * R0 * 1.4, R0 + 6]]); } });
/** its coils are things of the level, struck wherever they are out of the floor, and its own step says where that is (33-beasts.js BST_coils): it has none while somebody rides it or is in its jaws, and they stayed behind, so that a cut at the bare floor there hurt it, and one at the coil he saw did not */
BUS.on('step', () => { for (const m of ED.foes) if (m.bstBoxes && m.act && m.act.placed) BST_coils(m); }, 'global');
BRD_BITS.horn = { r: 3, snd: ['hnd_bones', .8], draw(G, X, Y, sc, S) { const bt = E.tones('#e0d0b4'), c = Math.cos(S.spin), n = Math.sin(S.spin) * .55, p = (k, b) => [X + (c * k - n * b) * sc, Y + (n * k + c * b * .55) * sc], a = p(-7, 0), b = p(0, 3), d = p(8, 0); px.line(G, a[0], a[1] + 1, b[0], b[1] + 1, '#1a1210', 4); px.line(G, b[0], b[1] + 1, d[0], d[1] + 1, '#1a1210', 3); px.line(G, a[0], a[1], b[0], b[1], bt.sh, 3); px.line(G, b[0], b[1], d[0], d[1], bt.base, 2); px.line(G, a[0], a[1] - 1, b[0], b[1] - 1, bt.lt, 1); } };
/* ---- its jaws: up under him, out of the floor, in the colour of a hold; and he is in them, high over the floor, until he has torn himself out ---- */
def('holds', 'jaws', { kind: 'jaws' /* not words */, reach: 24, bite: .25, blow: .5, after: 1.2, wind: 1.35, lock: .5,
  at: m => { const q = m.body.rig.seg[0], c = Math.cos(m.facing), s = Math.sin(m.facing); return [q.x + c * q.r * 1.05, q.y + s * q.r * 1.05, Math.max(0, q.z - q.r * .62), m.facing, 0, 0]; },
  moves(m, p, dt) { const R0 = BST_R0(m); m.hz = approach(m.hz, p.out ? R0 * 1.3 : R0 * 3.3, dt * 150); m.vx = m.vy = 0; },
  /** torn out of by force, or by a friend's blow, it is spent */
  freed: m => BRD_on() && BRD_spends(m) });
/** may a boss reach for hero h with a hold of its own now: where holds are, and nobody else has anybody or had just now */
const BRD_mayHold = h => mayPlace('holds') && !PTY.vs && !MOV.off && TUNE.holdTime > 0 && !!h && HLD_free(h) && !HLD_busy() && !HLD_rests();
def('patterns', 'wyrmjaws', { name: TX('pattern.wyrmjaws.name'), unique: true, range: [0, 999], may: b => BRD_mayHold(AI.target(b)), start(b) {
  const S = HLD_row(REG.holds, 'jaws'), h = AI.target(b), R0 = BST_R0(b), D = R0 * 1.9, H = R0 * 3.8, tel = FX.telegraph({ shape: 'circle', x: h.x, y: h.y, r: S.reach, dur: S.wind, owner: b, follow: h, color: HLD_COLOR[0] }), met = new Set(); sfxAt('bst_rumble', b, { vol: .7, pitch: 1.4 }); sfxAt('hnd_growl', b, { pitch: .6 });
  return { t: 0, hold: 'jaws', hz: b.hz, jaw: 0, sway: null, update(dt) {
    this.t += dt; const t = this.t, w = S.wind;
    if (t < w) { if (t > w - S.lock && tel.follow) tel.follow = null; this.hz = approach(this.hz, -D, dt * 110); const dx = tel.x - b.x, dy = tel.y - b.y, d = Math.hypot(dx, dy); b.vx = d > 3 ? dx / d * Math.min(240, d * 6) : 0; b.vy = d > 3 ? dy / d * Math.min(240, d * 6) : 0; if (Math.random() < dt * 26) P.dust(tel.x + (Math.random() - .5) * 40, tel.y + (Math.random() - .5) * 40, 0, 1, { speed: 20, color: '#8a7a64' }); return true; }
    if (!this.up) {
      this.up = true; b.x = tel.x; b.y = tel.y; b.vx = b.vy = 0; b.facing = angTo(b, h); shake(6); sfxAt('bst_burst', b, {}); P.bits(b.x, b.y, 4, 24, BRD_EARTH); P.dust(b.x, b.y, 0, 18, { speed: 90, size: 2.2, color: '#8a7a64' }); FX.scorch(b.x, b.y, 20, '#1a1412', 5);
      AI.strike(q => Math.hypot(q.x - b.x, q.y - b.y) < S.reach + q.r - 2 && !((q.z || 0) > 14), q => { const hit = { src: b, amount: b.dmg * S.bite, el: 'phys', kb: 0, hold: 'jaws' }; if (heroDodges(q, 0) && !(q.inv > 0)) { if (q.onDodgedHit) q.onDodgedHit(hit); return; } if (!b.act && dealDamage(q, hit)) onFoeHit(b, q); }, met);
    }
    if (b.act) return false; const u = t - w; this.hz = u < .3 ? lerp(-D, H, E.ease.outCubic(u / .3)) : u < 1.3 ? H + Math.sin(u * 3) * 2 : approach(this.hz, -D, dt * 130); this.jaw = u < .22 ? 1 : .12; if (u >= .22 && !this.shut) { this.shut = true; sfxAt('hnd_bite', b, { pitch: .6 }); } this.sway = u < 1.3 ? [Math.cos(b.facing) * R0 * 1.6, Math.sin(b.facing) * R0 * 1.6, -R0 * .9] : null; return u < 1.9;   // (it missed: it towers there a second, its jaws shut on nothing)
  } };
} });
/* ---- its end: it comes down on him with its jaws wide, and he stands; the blade goes up through the roof of its mouth, and all of that neck comes down round him ---- */
const BRD_WORM = [['rear', .38], ['snap', .26], ['strike', .12], ['hang', .34], ['recover', .42]];
EXE_moves('brdWyrm', BRD_WORM, A => {
  const R0 = BST_R0(A.other), h0 = A.other.hz || 0; return {
    him: c => (c < 4 ? EXE_way([[0, A.from], [.9, [-40, 0, 0, 0], E.ease.outQuad], [4, [-40, 0, 0, 0]]], c) : BRD_flips(A, [-40, 0, 0, 0], 4, c)),
    it: c => { const K = [[0, [0, 0, 0, 0, h0]], [.75, [12, 0, 0, 0, R0 * 4.8], E.ease.outQuad], [1.25, [13, 0, 0, 0, R0 * 4.9]], [2, [-34, 0, 0, 0, 22], E.ease.inQuad], [3.9, [-34, 0, 0, 0, 20 + 1.5 * Math.sin(c * 40)]], [4.6, [-42, 0, 0, 0, R0 * .85], E.ease.inQuad]], q = EXE_way(K, c); q[3] = A.f1 + E.angDiff(A.f1, Math.PI) * E.ease.inOut(clamp(c, 0, 1)); return q; } };
}, (A, c) => [c < 1.4 ? { crouch: true, stance: 'guard' /* not words */, expr: 'angry' } : c < 2 ? { crouch: c < 1.75, attack: E.move('uppercut', clamp((c - 1.4) / .6, 0, 1), 'wind'), expr: 'angry' } : c < 4 ? { attack: E.move('uppercut', clamp((c - 2) * 2.2, 0, 1), 'active'), expr: 'shout' } : BRD_flipping(c, 4), {}]);
def('finishers', 'wyrm', BRD_beastly({ kinds: ['wyrm'], bodies: ['worm'], pair: 'brdWyrm' /* not words */, wear: { worm: (m, u) => { const c = BRD_clock(m, u, BRD_WORM); return { jaw: c < .8 ? .5 : c < 4 ? 1 : .4, writhe: c > 2 ? .5 : .2 }; } }, sounds: [['hnd_blade_in', 1, .6], ['bst_roar', .7, 1.5]],
  fits: (h, m) => (m.boss && !(m.BRD && m.BRD.from) ? { k: 200, o: { dir: angTo(h, m), land: BRD_landing(m, angTo(h, m), angTo(m, h)) } } : null) }, v => { v.EXE_down = true; }));
/* ---- and from up on either of them, or as it lies under him: straight down through its head ---- */
EXE_moves('brdTop', [['rise', .3], ['strike', .12], ['hang', .3], ['recover', .42]], A => {
  const G = BRD_row(A.other), at = () => { const q = G.crown(A.other), c = Math.cos(A.dirA), n = Math.sin(A.dirA), dx = q[0] - A.at0[0], dy = q[1] - A.at0[1]; return [dx * c + dy * n, dy * c - dx * n, q[2], 0]; }, h0 = A.other.hz;
  return { him: c => { const T = at(); if (c < 1) return EXE_way([[0, A.from], [.6, [lerp(A.from[0], T[0], .7), lerp(A.from[1], T[1], .7), Math.max(A.from[2], T[2]) + 15, 0], E.ease.outQuad], [1, T, E.ease.inQuad]], c); if (c < 3) return A.top = T; return BRD_flips(A, A.top || T, 3, c); }, it: c => (h0 === undefined ? [0, 0, 0, A.f1] : [0, 0, 0, A.f1, c < 1 ? h0 : lerp(h0, BST_R0(A.other) * .85, E.ease.inQuad(clamp((c - 1) / 1.4, 0, 1)))]) };
}, (A, c) => [c < 1 ? { air: true, attack: E.move('plunge', clamp(c * 1.1, 0, 1), 'wind'), expr: 'shout' } : c < 3 ? { attack: E.move('plunge', clamp((c - 1) * 1.5, 0, 1), 'active'), expr: 'shout', crouch: c > 1.6 } : BRD_flipping(c, 3), {}]);
REG.giants.broodmother.crown = m => (m.act && m.act.name === 'finished' && m.BRD.from === 'atop' ? REG.giants.broodmother.top(m) : BRD_onBody(m, 2.6, 0, 2));
REG.giants.wyrm.crown = m => { const q = m.body.rig.seg[0]; return [q.x, q.y, Math.max(0, q.z) + q.r * .8]; };
for (const from of ['ride', 'atop']) def('finishers', 'beast_' + from, BRD_beastly({ kinds: ['broodmother', 'wyrm'], bodies: ['crawler', 'worm'], pair: 'brdTop' /* not words */, wear: { crawler: m => (m.BRD && m.BRD.from === 'atop' ? { flip: 1, kick: 1, hurt: 1, fang: 1 } : { splay: 1, crouch: 1, hurt: 1, fang: 1 }), worm: () => ({ jaw: 1, writhe: .4 }) },
  fits: (h, m) => (m.boss && m.BRD && m.BRD.from === from ? { k: 200, o: { dir: m.facing, land: BRD_landing(m, m.facing, m.facing + Math.PI) } } : null) }, v => { if (v.build === 'worm') v.EXE_down = true; else if (v.BRD.from === 'atop') BRD_onBack(v); }));
