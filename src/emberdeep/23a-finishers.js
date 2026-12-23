/* =============================================================================
 * THE FINISHERS: every way a foe near its end is felled (23-executions.js, 3, is their manual). First what a person's body gets: where the place helps (a wall, an edge, a thing of the
 * depth's, another that reels), by how it stands (lying, turned away, a giant, solid ice), and on open floor by what he has in his hand; then Codex's and Dan's own; then the beasts'.
 * Their pairs are the engine's (section 26) but for those EXE_moves makes here. Each pays by its place: a wall's crash staggers those beside it, a body kicked goes through whoever stands in
 * its way, the whirl cuts on into the next, a thing goes off. Private names start with EXE_. Its words are lines (23-executions.lines.json: execution.word.<id>, for those that use the place).
 * ============================================================================= */
/** a blow that goes on into the others: who stands within r of foe m (none of x.all) takes k of his hits, away from it, and the level's things the same */
function EXE_round(x, r, k, o = {}) {
  const { h, m } = x; hitCircle('hero', m.x, m.y, r, u => (x.all.includes(u) ? null : Object.assign(heroHit(h, k, { el: 'phys', tags: ['melee', 'aoe'] }), { kb: 90, ang: Math.atan2(u.y - m.y, u.x - m.x) }, o)));
}
/** along keys [[when, [...], its ease], ...] */
function EXE_way(K, c) { let i = 0; while (i < K.length && c > K[i][0]) i++; if (!i) return K[0][1]; if (i === K.length) return K[i - 1][1]; const [t0, P0] = K[i - 1], [t1, P1, e = E.ease.inOut] = K[i], w = e((c - t0) / (t1 - t0)); return P1.map((v, k) => lerp(P0[k], v, w)); }
/** an entry of E.ACTIONS for two bodies, of this game's own. way(A): { him, it }, each keys of [ahead, aside, up, turned] in the pair's own frame (ahead: from him to it, or the option dir; its place the
 *  origin; his first key is where he stands: null) or a function of the clock c (the beat's number and how far through it); say(A, c): [his words, its]; lets: from when on the other is let go of, for
 *  the game to fly */
function EXE_moves(name, beats, way, say, lets) {
  E.ACTIONS[name] = { beats, cancel: ['recover'],
    setup(A) {
      const v = A.o.other, b = A.body, a = A.dirA = Number.isFinite(A.o.dir) ? A.o.dir : Math.hypot(v.x - b.x, v.y - b.y) > .5 ? angTo(b, v) : b.facing, ca = Math.cos(a), sa = Math.sin(a), dx = A.start.x - v.x, dy = A.start.y - v.y;
      A.at0 = [v.x, v.y, v.z || 0]; A.big = v.r || 5; A.from = [dx * ca + dy * sa, dy * ca - dx * sa, A.start.z - (v.z || 0), E.angDiff(a, b.facing || 0)]; A.f1 = E.angDiff(a, v.facing || 0); A.far = Math.hypot(dx, dy); const W = A.W = way(A); if (Array.isArray(W.him)) W.him[0][1] = A.from;
      const q = Array.isArray(W.him) ? W.him[1][1] : W.him(1), k = clamp(.7 + Math.hypot(q[0] - A.from[0], q[1] - A.from[1]) / 50, .7, 1.35); A.beats = A.beats.map((b2, i) => (i ? b2 : [b2[0], b2[1] * k])); A.facing = a;
    },
    at(A, beat, u) {
      const c = A.beats.findIndex(b => b[0] === beat) + u, a = A.dirA, ca = Math.cos(a), sa = Math.sin(a), at = P0 => [A.at0[0] + ca * P0[0] - sa * P0[1], A.at0[1] + sa * P0[0] + ca * P0[1], A.at0[2] + P0[2]], go = W => (typeof W === 'function' ? W(c) : EXE_way(W, c));
      const H = go(A.W.him), p = at(H), S = say(A, c), free = lets !== undefined && c >= lets; if (free) { A.left = true; return { x: p[0], y: p[1], z: p[2], state: Object.assign({ facing: a + H[3] }, S[0]), other: { free, state: S[1] } }; }
      const V = go(A.W.it), q = at(V); if (V[4] !== undefined) A.other.hz = V[4]; return { x: p[0], y: p[1], z: p[2], state: Object.assign({ facing: a + H[3] }, S[0]), other: { x: q[0], y: q[1], z: q[2], state: Object.assign({ facing: a + V[3] }, S[1]) } };
    } };
}

/* ---------- a person's body: by the place ---------- */
/** into the wall behind it, by the collar: the crash is felt by all who stand there */
def('finishers', 'wall', { pair: 'ram', place: true, quick: 1.15, shake: 5, sounds: [['hnd_body_wall', 1]],
  fits(h, m, at) { const p = at.frozen || at.lies ? null : at.pair('ram'); return p && p.o.wall <= m.r + 24 ? { k: 10, o: p.o } : null; },
  strike(x) { const { h, m, way } = x; foeCrash(m, { into: 'wall', by: h, shown: h, ang: way, speed: 220, keep: 0, round: [34, u => (x.all.includes(u) ? null : Object.assign(heroHit(h, .5, { el: 'phys', tags: ['aoe'] }), { kb: 80, stun: .5, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] }))] }); } });
/** the boot, over an edge, into deep water or lava */
def('finishers', 'edge', { pair: 'boot', kicks: true, place: true, quick: 1.15, sounds: [['kick', .9], ['hnd_whoosh', .5]],
  fits(h, m, at) { const q = at.frozen || at.lies || at.big ? null : at.edge; return q && { k: 11, o: { dir: q.a }, to: [m.x + Math.cos(q.a) * (q.d + 17), m.y + Math.sin(q.a) * (q.d + 17)] }; } });
/** the boot, into whatever answers a body: a keg, a vent, a nest, a pylon, a crystal, an altar */
def('finishers', 'works', { pair: 'boot', kicks: true, place: true, quick: 1.15, sounds: [['kick', .9], ['hnd_whoosh', .6]],
  fits(h, m, at) { const q = at.frozen || at.lies || at.big ? null : at.thing; return q && { k: 8 + q.v * .6, o: { dir: q.a }, to: [q.t.x, q.t.y] }; } });
/** two that reel by each other: their heads together */
def('finishers', 'heads', { pair: 'headsTogether', place: true, quick: 1.2, until: 'reel', shake: 5, sounds: [['hnd_body_body', 1], ['hnd_clap', .8, .7]],
  fits(h, m, at) { const p = at.two && at.pair('headsTogether'); return p && { k: 15, o: p.o, and: [p.o.and] }; } });

/* ---------- by how it is ---------- */
/** one that lies: a foot on it, and the blade down through it */
def('finishers', 'pin', { pair: 'pin', quick: 1.3, until: 'recover', sounds: [['hnd_blade_in', 1, .85], ['hnd_blade_stone', .5]],
  fits(h, m, at) { return at.lies && !at.frozen ? { k: 12, o: Object.assign({ lie: at.lies }, (at.pair('pin') || {}).o) } : null; } });
/** its back is turned: the blade between its shoulders */
def('finishers', 'back', { pair: 'takedown', quick: 1.35, until: 'recover', fits: (h, m, at) => (at.frozen || at.lies || at.big || !at.behind ? null : { k: 9, o: { aerial: false } }) });
/** a giant: up off its knee, the blade down behind its collar, and off it as it falls like a tree on those beside it */
def('finishers', 'fell', { pair: 'fell', quick: 1.15, until: 'recover', shake: 5,
  fits(h, m, at) { return at.big && !at.frozen && !at.lies ? { k: 12, o: (at.pair('fell') || {}).o } : null; },
  rest(x) { const { h, m } = x; foeCrash(m, { into: 'floor', by: h, shown: h, ang: x.way, speed: 160, keep: 0, round: [38, u => (x.all.includes(u) ? null : Object.assign(heroHit(h, .6, { el: 'phys', tags: ['aoe'] }), { kb: 170, up: 60, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] }))] }); shake(5); } });
EXE_moves('exeShatter', [['step', .15], ['strike', .1], ['recover', .2]], A => ({ him: [[0, null], [.85, [-A.big - 8, 0, 0, 0], E.ease.outQuad], [3, [-A.big - 8, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ attack: c < .9 ? E.move('axekick', c / .9, 'wind') : c < 2 ? E.move('axekick', clamp((c - .9) / .8, 0, 1)) : E.move('axekick', c - 2, 'recover'), expr: c < 1 ? 'angry' : 'shout' }, {}]);
/** solid ice, any body: one kick, and it flies apart into those beside it (shatterFoe: 46-mechanics-a.js) */
def('finishers', 'shatter', { pair: 'exeShatter', bodies: ['rig', 'blob', 'crawler', 'worm', 'eye'], quick: 1.1, clean: true, sounds: [['kick', .7], ['hnd_ice_break', 1]],
  fits(h, m, at) { return at.frozen ? { k: 20 } : null; }, slays(x, v) { v._mkaFrz = -9; }, slain(x, v) { v.lies = null; v.EXE_x = null; shatterFoe(ED.L, v); } });

/* ---------- on open floor, by what he has in his hand ---------- */
const EXE_OWN = { codex: true, dan: true };   // (bodies that are no person's, with finishers of their own)
const EXE_by = (h, m, at, T, name, more) => { const p = at.frozen || at.lies || at.big || !T[at.arms] ? null : at.pair(name); return p && Object.assign({ k: T[at.arms], o: p.o }, more); };
/** run through; played whole he lifts it on the blade and boots it off */
def('finishers', 'pierce', { pair: 'runThrough', not: ['dan'], quick: 1.3, until: 'fall', sounds: [['hnd_blade_in', 1], ['slash2', .4]], fits: (h, m, at) => EXE_by(h, m, at, at.whole ? { long: 5, short: 4.6, great: 3, staff: 2.4 } : { long: 4, short: 4.4, great: 2.4, staff: 2 }, 'runThrough') });
/** past it in a whirl, the blade going on into the next; it stands a moment longer, then goes on its face */
def('finishers', 'cut', { pair: 'cutDown', quick: 1.3, until: 'fall', sounds: [['slash2', .9], ['hnd_blade_out', .5]], fits: (h, m, at) => EXE_by(h, m, at, { long: 3.8, short: 2.6, great: 4.8, staff: 3.4, bare: 2.6, dan: 3.6 }, 'cutDown'), strike(x) { EXE_round(x, 27, .8); } });
/** the boot, into its own pack where there is one: whoever stands in its way goes down with it */
def('finishers', 'boot', { pair: 'boot', kicks: true, quick: 1.2, sounds: [['kick', .9], ['hnd_whoosh', .4]],
  fits(h, m, at) {
    if (at.frozen || at.lies || at.big) return null; let best = null;
    for (const a of at.fan) { const c = Math.cos(a), s = Math.sin(a), n = Math.min(4, ED.foes.filter(q => { if (q === m || !aimable(q) || (q.z || 0) > 14) return false; const dx = q.x - m.x, dy = q.y - m.y, l = dx * c + dy * s; return l > 6 && l < 62 && Math.abs(dy * c - dx * s) < q.r + m.r; }).length), v = n - Math.abs(E.angDiff(at.ang, a)) * .6; if ((best && v <= best.v) || !EXE_behind(h, m, a) || (at.map && at.map.solidAt(m.x + c * 20, m.y + s * 20))) continue; best = { a, n, v }; }
    return best && { k: 2.6 + 1.7 * best.n, o: { dir: best.a }, far: best.n ? 70 : 42 };
  } });
/** over his shoulder and onto its back, and those beside it feel it */
def('finishers', 'over', { pair: 'shoulderThrow', quick: 1.35, sounds: [['hnd_body_stone', 1]], fits: (h, m, at) => EXE_by(h, m, at, at.whole ? { long: 4.4, short: 5, great: 3, staff: 5, bare: 5 } : { long: 2, short: 2.8, staff: 3, bare: 4 }, 'shoulderThrow'),
  strike(x) { const { h, m } = x; foeCrash(m, { into: 'floor', by: h, shown: h, speed: 150, keep: 0, round: [24, u => (x.all.includes(u) ? null : Object.assign(heroHit(h, .5, { el: 'phys', tags: ['aoe'] }), { kb: 120, up: 40, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] }))] }); } });
/** down onto it from a leap, both feet, and ridden to the floor. What there is where nothing else has room */
def('finishers', 'leap', { pair: 'takedown', quick: 1.45, speed: 1.15, until: 'recover', fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: EXE_OWN[at.arms] ? .5 : at.whole ? (at.arms === 'great' ? 6 : 4.2) : 1.4, o: { aerial: true } }) });
/* ---------- Codex's and Dan's own ---------- */
const EXE_PAPER = ['#fff0c9', '#ffd782', '#e8d8a8', '#625092'], EXE_stroke = (c, a, b) => (c < a ? 0 : c < b ? -.5 * (c - a) / (b - a) : Math.max(0, 1 - (c - b) / 1.2));   // (a stroke of Codex's: drawn back, thrown, fading)
EXE_moves('exeFolio', [['reach', .17], ['open', .22], ['strike', .1], ['recover', .24]], A => ({ him: [[0, null], [.8, [-A.big - 12, 0, 0, 0], E.ease.outQuad], [4, [-A.big - 12, 0, 0, 0]]], it: c => { const u = clamp(c - 1, 0, 1), v = u * u; return [lerp(0, -A.big - 3, v), 0, 7 * v, lerp(A.f1, Math.PI, Math.min(1, c))]; } }),
  (A, c) => [{ codexPose: 'finale' /* not words */, codexStroke: EXE_stroke(c, .3, 2), expr: 'angry' }, { hurt: true, air: c > 1.1, flail: c > 1.1 ? 1 : 0, expr: 'wince' }]);
/** Codex: the folio opens on it, draws it in and shuts: it is a page (h.manuscript; three make his next spell stronger) */
def('finishers', 'folio', { who: ['codex'], pair: 'exeFolio', quick: 1.2, clean: true, sounds: [['hnd_page', 1], ['hnd_clap', .9, .8]], fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: at.whole ? 6 : 3.8 }),
  strike({ h, m }) { P.bits(m.x, m.y, 16, 22, EXE_PAPER); P.glints(m.x, m.y, 16, 6, '#ffd782', 10); cxBurst(h.x, h.y, 20, CX.gold); }, slays({ h }) { cxPage(h); }, slain(x, v) { v.gone = true; } });
EXE_moves('exeStruck', [['draw', .2], ['strike', .11], ['stand', .3], ['recover', .2]], A => ({ him: [[0, null], [.8, [-A.big - 13, 0, 0, 0], E.ease.outQuad], [4, [-A.big - 13, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ codexPose: 'quill' /* not words */, codexStroke: EXE_stroke(c, .1, 1), expr: 'angry' }, { hurt: true, expr: 'wince' }]);
/** Codex: a stroke of the quill through it, as through a word, and through whoever stands by it. It goes down stiff */
def('finishers', 'struck', { who: ['codex'], pair: 'exeStruck', quick: 1.25, until: 'stand', clean: true, lies: { dieBy: 'stiff' /* not words */ }, sounds: [['hnd_page', .8, 1.3], ['slash2', .7, 1.4]], fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: at.whole ? 4 : 4.4 }),
  strike(x) { EXE_round(x, 26, .7); EXE_crossFx(x.m.x, x.m.y, (x.m.head || 28) * (x.m.scale || 1), x.way, x.h); } });
/** two strokes of ink and gold through whoever stands at (x, y), z high, across the way he was struck (one of NET_MAKERS, 98-net.js: every copy sees them; shown: the hero whose own copy has had them) */
function EXE_crossFx(x, y, z, way, shown = null) {
  if (shown && ED.net === 'client' && NET_making && shown === netOwn()) return; const s = [-Math.sin(way), Math.cos(way)], at = (q, k) => [x + s[0] * q, y + s[1] * q, k * z];
  FX.visual(.5, (r, u) => r.overlay(g => { const a = Math.min(1, (1 - u) * 2.5); [[at(-13, .3), at(13, .82)], [at(-12, .8), at(12, .28)]].forEach(([p, q], k) => { const w = clamp(u * 7 - k, 0, 1); if (!w) return; const A = r.w(...p), B = r.w(...q), C = [lerp(A[0], B[0], w), lerp(A[1], B[1], w)]; px.blend(g, a, 'normal' /* not words */, () => { px.line(g, A[0], A[1], C[0], C[1], '#1a1030', 4); px.line(g, A[0], A[1], C[0], C[1], '#ffd782', 2); }); }); }));
}
netFile({ makers: { EXE_crossFx: [() => EXE_crossFx, f => { EXE_crossFx = f; }] } });
/** Dan: a pounce, and both scythes down through it */
def('finishers', 'pounce', { who: ['dan'], pair: 'takedown', quick: 1.5, speed: 1.15, until: 'recover', sounds: [['hnd_blade_in', 1, .8], ['hnd_body_stone', .8]], his: (x, A) => ({ dan: A.beat === 'leap' ? 'pounce' : A.beat === 'recover' ? null : 'impale' }), fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: at.whole ? 6 : 3.4, o: { aerial: true } }) });
/** Dan: run through on a scythe, and held up while he roars over it. It feeds his brood once more */
def('finishers', 'feast', { who: ['dan'], pair: 'runThrough', quick: 1.3, until: 'fall', sounds: [['hnd_blade_in', 1, .75]], his: (x, A) => (A.beat === 'lift' ? { dan: 'roar' } : null), fits: (h, m, at) => EXE_by(h, m, at, { dan: at.whole ? 5.5 : 4 }, 'runThrough'), slain({ h }) { DAN_ripen(h); } });

/** the one that does not know of him: a hand over its mouth, the blade in and out, and let down without a sound */
def('finishers', 'silent', { kind: 'silent', pair: 'takedown', whole: true, until: 'recover', sounds: [['hnd_blade_in', .8]], fits: () => ({ k: 1, o: { aerial: false } }) });

/* ---------- the beasts' ---------- */
EXE_moves('exeStamp', [['hop', .25], ['strike', .1], ['recover', .17]], A => ({ it: () => [0, 0, 0, A.f1], him: c => { const u = clamp(c, 0, 1), v = clamp((c - 1) / .5, 0, 1), w = clamp((c - 1.6) / 1, 0, 1), F = A.from; return [lerp(F[0], 0, u) + w * (A.big + 6), lerp(F[1], 0, u), u < 1 ? lerp(F[2], A.big * .9, u * u) + 13 * 4 * u * (1 - u) * .8 : A.big * .9 * (1 - v), F[3] * (1 - Math.min(1, u * 2))]; } }),
  (A, c) => [c < 1 ? { air: true, crouch: c > .25 && c < .8, expr: 'angry' } : { land: clamp(1.8 - c, 0, 1), crouch: c < 2, expr: 'shout' }, {}]);
const EXE_goo = m => { const c = m.blob ? m.blob.C : null; if (c) { P.bits(m.x, m.y, 4, 16, [c.base, c.lt, c.dk]); P.ring(m.x, m.y, 4, 24 + m.r, c.lt, .3); FX.scorch(m.x, m.y, m.r * 1.6, E.shade(c.dk, -.3), 2.5); } };
/** a slime, and what else is all belly: trodden flat, both feet */
def('finishers', 'tread', { pair: 'exeStamp', bodies: ['blob', 'crawler', 'eye'], speed: 1.15, quick: 1.5, sounds: [['monSplat', .9], ['hnd_body_soft', .8, .8]],
  fits: (h, m, at) => (at.frozen ? null : { k: at.body === 'blob' ? 5 : .5 }), strike(x) { EXE_goo(x.m); }, slain(x, v) { v.lies = { flat: true }; },
  wear: { blob: (m, u) => ({ squash: u < .45 ? -.2 - .3 * u : -.8, squint: true, look: [0, 0], flap: 0, walk: 0 }), crawler: (m, u) => ({ crouch: 1, curl: u < .45 ? .4 : 1, hurt: 1 }) } });
EXE_moves('exeFlip', [['turn', .24], ['strike', .1], ['recover', .2]], A => ({ him: [[0, null], [.42, [-A.big - 4, 0, 0, 0], E.ease.outQuad], [1, [-A.big * .3 - 3, 0, 2.5, 0]], [1.4, [-A.big * .3 - 2.4, 0, 0, 0], E.ease.inQuad], [3, [-A.big - 3, 0, 0, 0]]], it: c => { const u = clamp((c - .3) / .6, 0, 1); return [3 * u, 0, Math.sin(u * Math.PI) * 8, A.f1]; } }),
  (A, c) => [{ attack: c < .42 ? E.move('rising', c / .42, 'wind') : c < .62 ? E.move('rising', (c - .42) / .2) : c < 1 ? E.move('plunge', (c - .62) / .38, 'wind') : c < 2 ? E.move('plunge', clamp((c - 1) * 1.6, 0, 1)) : E.move('plunge', c - 2, 'recover'), air: c > .6 && c < 1.2, expr: c < 1 ? 'angry' : 'shout' }, {}]);
/** a crawler: over onto its back with one cut, and the blade down through its belly */
def('finishers', 'flip', { pair: 'exeFlip', bodies: ['crawler'], quick: 1.3, sounds: [['hnd_blade_in', 1], ['bst_squelch', .8]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }),
  wear: { crawler: (m, u) => ({ flip: clamp((u - .13) / .24, 0, 1), curl: u > .46 ? 1 : .1, hurt: 1, fang: 1 }) } });
EXE_moves('exeSwat', [['wind', .17], ['strike', .1], ['recover', .18]], A => ({ him: [[0, null], [.85, [-A.big - 9, 0, 0, 0], E.ease.outQuad], [3, [-A.big - 8, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ attack: c < 1 ? E.move('rising', c, 'wind') : c < 2 ? E.move('rising', c - 1) : E.move('rising', c - 2, 'recover'), expr: 'shout' }, {}], 1.3);
/** what has come down out of the air: struck up off the floor like a ball, into whoever is there */
def('finishers', 'swat', { pair: 'exeSwat', kicks: true, bodies: ['blob'], kinds: ['bat', 'imp'], quick: 1.3, sounds: [['hnd_whoosh', .7, 1.4], ['punch', .8]],
  fits(h, m, at) { const q = REG.finishers.boot.fits(h, m, Object.assign(Object.create(at), { lies: null, big: false })); return at.frozen ? null : { k: 7, o: { dir: q ? q.o.dir : at.ang }, far: 84 }; },
  wear: { blob: () => ({ squash: -.3, squint: true, look: [0, 0], flap: .2 }) } });
/** a bloater, swelling or not: kicked like a ball, and it bursts on what it meets */
def('finishers', 'punt', { pair: 'boot', kicks: true, bodies: ['blob'], kinds: ['bloater'], quick: 1.1, sounds: [['kick', 1], ['monSwell', .5, 1.5]],
  fits(h, m, at) { const q = REG.finishers.boot.fits(h, m, at); return q && { k: 8, o: q.o, far: 88 }; }, strike(x) { x.m.MON_swell = Math.max(.8, x.m.MON_swell || 0); x.m.MON_selfBurst = true; },
  wear: { blob: (m, u) => ({ squash: u < .3 ? -.1 : .2, squint: true, look: [0, 0] }) } });
EXE_moves('exeStab', [['step', .15], ['strike', .1], ['recover', .18]], A => ({ him: [[0, null], [.8, [-A.big - 10, 0, 0, 0], E.ease.outQuad], [1.05, [-A.big - 7, 0, 0, 0]], [3, [-A.big - 9, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ attack: c < .9 ? E.move('thrust', c / .9, 'wind') : c < 2 ? E.move('thrust', clamp((c - .9) / .8, 0, 1)) : E.move('thrust', c - 2, 'recover'), crouch: c > .5 && c < 2.3, expr: c < 1 ? 'angry' : 'shout' }, {}]);
/** an eye: put out */
def('finishers', 'blind', { pair: 'exeStab', bodies: ['eye'], quick: 1.3, sounds: [['hnd_blade_in', 1], ['bst_squelch', 1, 1.3]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }), wear: { eye: () => ({ charge: 0, look: null }) } });
EXE_moves('exeHaul', [['grab', .16], ['heave', .24], ['over', .13], ['strike', .1], ['recover', .16]], A => { const R0 = 3.1, up = 40, h0 = A.other.hz || 14, at = -A.big - 6; return { him: [[0, null], [.8, [at, 0, 0, 0], E.ease.outQuad], [2, [at, 0, 0, 0]], [2.9, [at, 0, 0, Math.PI], E.ease.outQuad], [5, [at, 0, 0, Math.PI]]],
  it: c => { const u = clamp((c - .7) / 1.3, 0, 1), v = clamp(c - 2, 0, 1); return [v > 0 ? at - Math.sin(v * Math.PI / 2) * 24 : lerp(0, at, u), 0, 0, A.f1, v > 0 ? lerp(up, R0, v * v) : lerp(h0, up, u * u * (3 - 2 * u))]; } }; },
  (A, c) => [{ hold: c > .4 && c < 3.4 ? [c < 2 ? lerp(9, 1, clamp(c - .8, 0, 1)) : lerp(1, 9, clamp(c - 2, 0, 1)), c < 2 ? lerp(13, 31, clamp(c - .8, 0, 1)) : lerp(31, 7, clamp(c - 2, 0, 1)), 2.5, 6] : null, crouch: (c > .3 && c < 1.1) || (c > 2.7 && c < 4), expr: c > .9 ? 'shout' : 'angry' }, {}]);
/** a burrower: by the neck, the whole length of it out of its hole, over his head and down on the floor */
def('finishers', 'haul', { pair: 'exeHaul', bodies: ['worm'], quick: 1.3, until: 'recover', shake: 4, sounds: [['hnd_earth', 1], ['hnd_body_stone', 1]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }), strike(x) { EXE_round(x, 24, .5, { kb: 110 }); P.dust(x.m.x, x.m.y, 0, 12, { speed: 70 }); }, slain(x, v) { v.lies = { down: true }; },
  wear: { worm: (m, u) => ({ jaw: 1, sway: null, writhe: u < .75 ? .8 : 0 }) } });
