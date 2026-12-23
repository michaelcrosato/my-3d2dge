/* =============================================================================
 * THE GIANTS (draft header)
 * ============================================================================= */
/* ---------- the Cinder King ---------- */
/** his crown, struck off him at (x, y, z), goes flying the way a, hops, rolls on its rim and lies there, its three small fires still in it for a while (one of NET_MAKERS: every copy sees it) */
function BRD_crownFlies(x, y, z, a) {
  const v = 62, c = Math.cos(a), s = Math.sin(a), g = 420; let px0 = x, py0 = y, pz = z, vz = 95, sp = v, spin = 0, still = false; const M = ED.L && ED.L.map;
  sfxAt('hnd_parry', { x, y }, { pitch: .7 });
  FX.visual(40, (r, u, f) => {
    if (!r.visible(px0, py0, pz, 30, 40, 30)) return; const gd = E.tones('#f0b030'), fade = u > .94 ? (1 - u) / .06 : 1, lit = clamp(1 - f.t / 9, 0, 1);
    r.shadow(px0, py0, 4, .4 * fade); r.queue(px0, py0, pz, G => px.blend(G, fade, 'normal' /* not words */, () => {
      const [X, Y] = r.w(px0, py0, pz + 2), sc = r.view.scale || 1.5, R = 4.4 * sc, tip = still ? 1 : .55 + .45 * Math.cos(spin), pts = []; px.ell(G, X, Y + 1, R + 1, R * .5 * tip + 1, '#1a0e08'); px.ell(G, X, Y, R, R * .46 * tip, gd.sh); px.ell(G, X, Y - 1, R - 1, Math.max(.6, R * .46 * tip - 1), '#3a1c0e');
      for (let k = 0; k < 6; k++) { const q = k / 6 * TAU + spin * .7, w = Math.cos(q) * R * .92, d = Math.sin(q) * R * .42 * tip, h = (k % 2 ? 2.6 : 4.2) * sc; pts.push([d, w, h]); } pts.sort((p, q) => p[0] - q[0]);
      for (const [d, w, h] of pts) { px.poly(G, [[X + w - 1.5 * sc, Y + d], [X + w, Y + d - h], [X + w + 1.5 * sc, Y + d]], d < 0 ? gd.sh : gd.base); px.dot(G, X + w, Y + d - h, gd.hi); if (lit > .1 && d > 0) { px.glow(G, 1); BOS_flame(G, X + w, Y + d - h + 1, (2 + 2 * E.hash2(Math.round(w), Math.floor(game.time * 12))) * lit * sc, .8 * sc, game.time * 12 + w); px.glow(G, 0); } }
    }), { bias: .1 }); if (lit > .1) L.add(px0, py0, 6, 30, .5 * lit, { color: '#ff9a3a' });
  }, (f, dt) => {
    if (still) return; vz -= g * dt; pz += vz * dt; const nx = px0 + c * sp * dt, ny = py0 + s * sp * dt; if (M && M.solidAt(nx, ny)) sp = 0; else { px0 = nx; py0 = ny; } spin += dt * (4 + sp * .12);
    if (pz <= 0) { pz = 0; if (vz < -30) { sfxAt('hnd_coins', { x: px0, y: py0 }, { vol: .6, pitch: 1.3 }); P.sparks(px0, py0, 2, 4, null, { color: '#ffd36a' }); vz *= -.42; sp *= .6; } else { vz = 0; sp *= Math.exp(-3 * dt); if (sp < 3) { still = true; spin = 0; } } }
  });
}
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
  part: { gold: 9, pattern: 'kingsummon', off(m) { const H = m.rig.head(); BRD_crownFlies(H[0], H[1], H[2] + 6, m.facing + (Math.random() < .5 ? 1 : -1) * (.5 + Math.random() * .6)); } },
  /** what is gone of him is gone from his figure, on every copy */
  bare(m) { if (m.rig.o.hat) m.rig.o.hat = null; },
  end: 'king' /* not words */
});
/** his throne bursts as he is ridden into it (one of NET_MAKERS) */
function BRD_throneBursts(x, y) {
  sfxAt('hnd_pillar_land', { x, y }, { far: 3 }); sfxAt('hnd_guard_break', { x, y }, { pitch: .7 }); sfxAt('boom', { x, y }, {}); shake(9); game.freeze(.08); game.flash('#ff8a3a', .12, .4);
  P.bits(x, y - 6, 30, 26, ['#554a58', '#403844', '#6a5c6c', '#d8a238']); P.bits(x, y - 6, 48, 14, ['#554a58', '#8a7a8c', '#d8a238']); P.dust(x, y, 6, 22, { speed: 90, size: 2.4 }); P.ring(x, y, 8, 60, '#ffd070', .5); P.fire(x, y, 22, 10, { size: 4, speed: 50 });
}
/** the fire comes back into him (one of NET_MAKERS) */
function BRD_kingFlares(x, y) { P.fire(x, y, 6, 22, { size: 5, speed: 90 }); P.ring(x, y, 8, 44, '#ff8a3a', .4); P.ring(x, y, 6, 30, '#ffe070', .3); FX.scorch(x, y, 22); sfxAt('explode', { x, y }, { vol: .5 }); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, X = x + Math.cos(a) * 24, Y = y + Math.sin(a) * 24; if (BOS_open(X, Y)) BOS_column(X, Y, { h: 20, w: 4.4, dur: .5, el: 'fire', light: k % 3 === 0, sparks: 4 }); } }
netFile({ makers: { BRD_crownFlies: [() => BRD_crownFlies, f => { BRD_crownFlies = f; }], BRD_throneBursts: [() => BRD_throneBursts, f => { BRD_throneBursts = f; }], BRD_kingFlares: [() => BRD_kingFlares, f => { BRD_kingFlares = f; }] } });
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
const BRD_giving = (id, from, S) => def('finishers', id, Object.assign({ whole: true, until: 'recover' /* not words */, shake: 8, clean: true, sounds: [['hnd_blade_in', 1, .7], ['hnd_guard_break', .8, .7]] }, S, { fits: (h, m) => (m.boss && ((m.BRD && m.BRD.from) || null) === from ? { k: S.k || 100, o: Object.assign({ dir: from ? m.facing : undefined, land: BRD_landing(m, from ? m.facing : angTo(h, m), from ? m.facing + Math.PI : angTo(m, h)) }, S.o && S.o(h, m)) } : null), slain(x, v) { v.lies = Object.assign({}, S.lies); v.EXE_x = x; v.BRD_f = 1; } }));
BRD_giving('king_up', 'ride' /* not words */, { kinds: BRD_MEN, pair: 'brdUp' /* not words */, lies: { own: 'BRD_upEnd', ownU: 4 } });
BRD_giving('king_down', 'atop' /* not words */, { kinds: BRD_MEN, pair: 'brdPin' /* not words */, lies: { lie: 'face' /* not words */ } });
/** is there room for the run up his blade, he coming along the way a: where he steps aside of it, where it comes down, and that no wall stands in it */
const BRD_ramped = (m, a) => { const L0 = ED.L; if (!L0 || !L0.map) return true; const c = Math.cos(a), s = Math.sin(a), at = (f, r) => [m.x + c * f - s * r, m.y + s * f + c * r]; return botWalkable(L0, ...at(BRD_RAMP[0], 0)) && botWalkable(L0, ...at(BRD_RAMP[0], 15)) && L0.map.los(m.x, m.y, ...at(BRD_RAMP[0] - 6, 0)); };
BRD_giving('king', null, { kinds: ['cinderking'], pair: 'brdKing', k: 200, lies: { own: 'BRD_kingEnd', ownU: 7 }, o(h, m) { const a = angTo(h, m), q = [0, .35, -.35, .7, -.7, 1.1, -1.1].map(d => a + d).find(d => BRD_ramped(m, d)); return q === undefined ? null : { dir: q, land: [-54, 0], ramp: true }; } });
BRD_giving('king_leap', null, { kinds: BRD_MEN, pair: 'brdUp' /* not words */, k: 90, lies: { own: 'BRD_upEnd', ownU: 4 } });
