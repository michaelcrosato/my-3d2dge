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
function EXE_moves(name, beats, way, say, lets) {   // (a place is on the floor or it is not: a sine's last trillionth over it had a dead crawler land anew at every step, in a cloud of dust)
  E.ACTIONS[name] = { beats, cancel: ['recover'],
    setup(A) {
      const v = A.o.other, b = A.body, a = A.dirA = Number.isFinite(A.o.dir) ? A.o.dir : Math.hypot(v.x - b.x, v.y - b.y) > .5 ? angTo(b, v) : b.facing, ca = Math.cos(a), sa = Math.sin(a), dx = A.start.x - v.x, dy = A.start.y - v.y;
      const z0 = Number.isFinite(A.o.floor) ? A.o.floor : v.z || 0; A.at0 = [v.x, v.y, z0]; A.high = (v.z || 0) - z0; A.big = v.r || 5; A.from = [dx * ca + dy * sa, dy * ca - dx * sa, A.start.z - z0, E.angDiff(a, b.facing || 0)]; A.f1 = E.angDiff(a, v.facing || 0); A.far = Math.hypot(dx, dy); const W = A.W = way(A); if (Array.isArray(W.him)) W.him[0][1] = A.from;
      const q = Array.isArray(W.him) ? W.him[1][1] : W.him(1), k = clamp(.7 + Math.hypot(q[0] - A.from[0], q[1] - A.from[1]) / 50, .7, 1.35); A.beats = A.beats.map((b2, i) => (i ? b2 : [b2[0], b2[1] * k])); A.facing = a;
    },
    at(A, beat, u) {
      const c = A.beats.findIndex(b => b[0] === beat) + u, a = A.dirA, ca = Math.cos(a), sa = Math.sin(a), at = P0 => [A.at0[0] + ca * P0[0] - sa * P0[1], A.at0[1] + sa * P0[0] + ca * P0[1], A.at0[2] + (Math.abs(P0[2]) < 1e-6 ? 0 : P0[2])], go = W => (typeof W === 'function' ? W(c) : EXE_way(W, c));
      const H = go(A.W.him), p = at(H), S = say(A, c), free = lets !== undefined && c >= lets; if (free) { A.left = true; return { x: p[0], y: p[1], z: p[2], state: Object.assign({ facing: a + H[3] }, S[0]), other: { free, state: S[1] } }; }
      const V = go(A.W.it), q = at(V); if (V[4] !== undefined) A.other.hz = V[4]; return { x: p[0], y: p[1], z: p[2], state: Object.assign({ facing: a + H[3] }, S[0]), other: { x: q[0], y: q[1], z: q[2] + A.high * (1 - E.ease.inQuad(Math.min(1, c / .6))), state: Object.assign({ facing: a + V[3] }, S[1]) } };
    } };
}

/* ---------- a person's body: by the place ---------- */
/** into the wall behind it, by the collar: the crash is felt by all who stand there */
def('finishers', 'wall', { pair: 'ram', place: true, quick: 1.15, shake: 5, sounds: [['hnd_body_wall', 1]],
  fits(h, m, at) { const p = at.frozen || at.lies ? null : at.pair('ram'); return p && p.o.wall <= m.r + 24 ? { k: 10, o: p.o } : null; },
  strike(x) { const { h, m, way } = x; foeCrash(m, { into: 'wall', by: h, shown: h, ang: way, speed: 220, keep: 0, round: [34, u => (x.all.includes(u) ? null : Object.assign(heroHit(h, .5, { el: 'phys', tags: ['aoe'] }), { kb: 80, stun: .5, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] }))] }); } });
/** the bodies that are no person's, as a boot has them: like balls */
const EXE_BALL = { blob: (m, u) => ({ squash: u < .3 ? -.1 : .2, eyes: 'wide', mouth: 'o', look: [0, 0], flap: 0 }), crawler: () => ({ curl: 1, hurt: 1 }), eye: () => ({ charge: 0, look: null, limp: 1, wide: 1 }) };
/** the boot, over an edge, into deep water or lava */
def('finishers', 'edge', { pair: 'boot', kicks: true, place: true, bodies: ['rig', 'blob', 'crawler', 'eye'], wear: EXE_BALL, quick: 1.15, sounds: [['kick', .9], ['hnd_whoosh', .5]],
  fits(h, m, at) { const q = at.frozen || at.lies || at.big ? null : at.edge; return q && { k: 11, o: { dir: q.a }, to: [m.x + Math.cos(q.a) * (q.d + 17), m.y + Math.sin(q.a) * (q.d + 17)] }; } });
/** the boot, into whatever answers a body: a keg, a vent, a nest, a pylon, a crystal, an altar */
def('finishers', 'works', { pair: 'boot', kicks: true, place: true, bodies: ['rig', 'blob', 'crawler', 'eye'], wear: EXE_BALL, quick: 1.15, sounds: [['kick', .9], ['hnd_whoosh', .6]],
  fits(h, m, at) { const q = at.frozen || at.lies || at.big ? null : at.thing; return q && { k: 8 + q.v * .6, o: { dir: q.a }, to: [q.t.x, q.t.y] }; } });
/** two that reel by each other: their heads together */
def('finishers', 'heads', { pair: 'headsTogether', two: true, place: true, quick: 1.2, until: 'reel', shake: 5, sounds: [['hnd_body_body', 1], ['hnd_clap', .8, .7]],
  fits(h, m, at) { const p = at.two && at.pair('headsTogether'); return p && { k: 15, o: Object.assign({}, p.o, { knees: at.knees || (EXE_knelt(p.o.and) ? 'and' /* not words */ : undefined) }), and: [p.o.and] }; } });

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
/** the way to send foe m, of those he may send it by (at.fan): where most of its pack stand, the straightest of them; n: how many. null: no way is open */
function EXE_sends(h, m, at) {
  let best = null;
  for (const a of at.fan) {
    const c = Math.cos(a), s = Math.sin(a), n = Math.min(4, ED.foes.filter(q => { if (q === m || !aimable(q) || (q.z || 0) > 14) return false; const dx = q.x - m.x, dy = q.y - m.y, l = dx * c + dy * s; return l > 6 && l < 62 && Math.abs(dy * c - dx * s) < q.r + m.r; }).length), v = n - Math.abs(E.angDiff(at.ang, a)) * .6;
    if ((best && v <= best.v) || !EXE_behind(h, m, a) || (at.map && at.map.solidAt(m.x + c * 20, m.y + s * 20))) continue; best = { a, n, v };
  }
  return best;
}
/** the boot, into its own pack where there is one: whoever stands in its way goes down with it. (Slimes and crawlers too, so that not every one of them is trodden on; what flies is swatted) */
def('finishers', 'boot', { pair: 'boot', kicks: true, bodies: ['rig', 'blob', 'crawler'], wear: EXE_BALL, quick: 1.2, sounds: [['kick', .9], ['hnd_whoosh', .4]],
  fits(h, m, at) { const q = at.frozen || at.lies || at.big || m.arch.flies ? null : EXE_sends(h, m, at); return q && { k: 2.6 + 1.7 * q.n, o: { dir: q.a }, far: q.n ? 70 : 42 }; } });
/** over his shoulder and onto its back, and those beside it feel it */
def('finishers', 'over', { pair: 'shoulderThrow', quick: 1.35, sounds: [['hnd_body_stone', 1]], fits: (h, m, at) => EXE_by(h, m, at, at.whole ? { long: 4.4, short: 5, great: 3, staff: 5, bare: 5 } : { long: 2, short: 2.8, staff: 3, bare: 4 }, 'shoulderThrow'),
  strike(x) { const { h, m } = x; foeCrash(m, { into: 'floor', by: h, shown: h, speed: 150, keep: 0, round: [24, u => (x.all.includes(u) ? null : Object.assign(heroHit(h, .5, { el: 'phys', tags: ['aoe'] }), { kb: 120, up: 40, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] }))] }); } });
/** down onto it from a leap, both feet, and ridden to the floor. What there is where nothing else has room */
def('finishers', 'leap', { pair: 'takedown', quick: 1.45, speed: 1.15, until: 'recover', fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: EXE_OWN[at.arms] ? .5 : at.whole ? (at.arms === 'great' ? 6 : 4.2) : 1.4, o: { aerial: true } }) });
/* ---------- Codex's and Dan's own ---------- */
const EXE_PAPER = ['#fff0c9', '#ffd782', '#e8d8a8', '#625092'], EXE_stroke = (c, a, b) => (c < a ? 0 : c < b ? -.5 * (c - a) / (b - a) : Math.max(0, 1 - (c - b) / 1.2));   // (a stroke of Codex's: drawn back, thrown, fading)
/** the folio's covers fly open, and clap shut on it from SHUT on (the beat 'open' is number 1): by the blow they are to, and stay so a moment */
const EXE_SHUT = 1.62;
EXE_moves('exeFolio', [['reach', .17], ['open', .24], ['strike', .1], ['recover', .24]], A => ({ him: [[0, null], [.8, [-A.big - 12, 0, 0, 0], E.ease.outQuad], [4, [-A.big - 12, 0, 0, 0]]], it: c => { const u = clamp((c - .88) / .86, 0, 1), v = u * u; return [lerp(0, -A.big - 8.5, v), 0, 18 * v, A.f1 + E.angDiff(A.f1, Math.PI) * E.ease.inOut(Math.min(1, c / .9))]; } }),
  (A, c) => [c < 3.45 ? { codexPose: 'finale' /* not words */, codexStroke: c < EXE_SHUT ? -.5 * clamp((c - .2) / (EXE_SHUT - .3), 0, 1) : 1, expr: 'angry' } : {}, { hurt: true, air: c > 1, flail: c > 1 ? 1 : 0, expr: 'wince' }]);
/** how far foe m is a page of Codex's by now (0 to 1), as the folio draws it in: smaller and smaller, paper and ink. By its act alone, so on every copy of a shared world (drawFoe, foeTint: 30-monsters-core.js) */
const EXE_paged = m => { const a = m.act; if (!a || a.name !== 'finished' || !m.rig || !(m.EXE_F ? m.EXE_F.id === 'folio' : a.by && a.by.rigState && a.by.rigState.codexPose === 'finale')) return 0; return clamp((a.u - .27) / .19, 0, 1); };
/** Codex: the folio opens on it, draws it in and shuts: it is a page (h.manuscript; three make his next spell stronger) */
def('finishers', 'folio', { who: ['codex'], pair: 'exeFolio', quick: 1.2, clean: true, sounds: [['hnd_clap', 1, .8], ['hnd_page', .9]], fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: at.whole ? 6 : 3.8 }),
  strike({ h, m }) { const z = 21 * MOV_tall(game.view); P.bits(h.x, h.y, z, 18, EXE_PAPER); P.glints(h.x, h.y, z, 6, '#ffd782', 8); P.ring(h.x, h.y, 3, 22, '#ffd782', .3); cxBurst(h.x, h.y, 20, CX.gold); }, slays({ h }) { cxPage(h); }, slain(x, v) { v.gone = true; } });
EXE_moves('exeStruck', [['draw', .2], ['strike', .11], ['stand', .3], ['recover', .2]], A => ({ him: [[0, null], [.8, [-A.big - 13, 0, 0, 0], E.ease.outQuad], [4, [-A.big - 13, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ codexPose: 'quill' /* not words */, codexStroke: EXE_stroke(c, .1, 1), expr: 'angry' }, { hurt: true, expr: 'wince' }]);
/** Codex: a stroke of the quill through it, as through a word, and through whoever stands by it. It goes down stiff */
def('finishers', 'struck', { who: ['codex'], pair: 'exeStruck', quick: 1.25, until: 'stand', clean: true, lies: { dieBy: 'stiff' /* not words */ }, sounds: [['hnd_page', .8, 1.3], ['slash2', .7, 1.4]], fits: (h, m, at) => (at.frozen || at.lies || at.big ? null : { k: at.whole ? 4 : 4.4 }),
  strike(x) { EXE_round(x, 26, .7); EXE_crossFx(x.m.x, x.m.y, (x.m.head || 28) * (x.m.scale || 1), x.way, x.h); P.bits(x.m.x, x.m.y, 16 * MOV_tall(game.view), 9, ['#140c24', '#2a1a48', '#ffd782']); } });
/** two strokes of the brush, ink with gold in it, through whoever stands at (x, y), z high: as they are drawn on the page that the screen is, so it is an X whichever way he strikes, and where that body is, so that who stands before it stands
 *  before them (one of NET_MAKERS, 98-net.js: every copy sees them; way: the way he struck; shown: the hero whose own copy has had them) */
const EXE_CROSS = [[[-11, 7.5], [11.5, -8.5], 1.8], [[-10, -8.5], [10.5, 7.5], -1.7]];
function EXE_crossFx(x, y, z, way, shown = null) {
  if (shown && ED.net === 'client' && NET_making && shown === netOwn()) return;
  FX.visual(.55, (r, u, f) => r.queue(x, y, 0, g => {
    const sc = r.view.scale || 1, c = r.w(x, y, z * .6 * MOV_tall(r.view)), a = Math.min(1, (1 - u) * 2.4);
    /** a stroke as far as w of its way, bent a little, k wide at its fullest: broad as the brush is set down, thin where it leaves the page */
    const brush = ([p, q, bow], w, k) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, up = [], low = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * w, h = k * Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, .06 + t * .94), .62)), .8), b = bow * 4 * t * (1 - t), X = p[0] + dx * t + nx * b, Y = p[1] + dy * t + ny * b; up.push([c[0] + (X + nx * h) * sc, c[1] + (Y + ny * h) * sc]); low.unshift([c[0] + (X - nx * h) * sc, c[1] + (Y - ny * h) * sc]); } return up.concat(low); };
    px.blend(g, a, 'normal' /* not words */, () => EXE_CROSS.forEach((S, i) => { const w = clamp((f.t - i * .035) / .03 + .4 * (1 - i), 0, 1); if (w <= .02) return; px.poly(g, brush(S, w, 1.35), '#140c24'); px.poly(g, brush(S, w, .55), i ? '#ffe6a8' : '#ffd070'); }));   // (the first is there with the blow, the second at once after)
  }, { emissive: .7, bias: .7 }));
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
const EXE_goo = m => { const c = m.blob ? m.blob.C : null; if (c) { P.bits(m.x, m.y, 4, 16, [c.base, c.lt, c.dk]); P.ring(m.x, m.y, 4, 24 + m.r, c.lt, .3); } };
/** what is left of a slime that was trodden flat, or that burst where it came down (m.EXE_flat): a ragged puddle of it on the floor with its drops about it, and its wings, ears or horns lying in it. m.EXE_flat is the way
 *  the boots stood that did it, whose two prints are in it; true: nobody's. a: how solid, u: how far it has run by now, 0 to 1 */
function EXE_splat(m, r, a, u) {
  const o = m.blob.o, C = m.blob.C, R0 = o.R * m.blob.scale, k = R0 * (.7 + .8 * E.ease.outBack(clamp(u, 0, 1))), n = i => { const q = Math.sin((i + 1) * 12.9898 + m.ph * 78.233) * 43758.5453; return q - Math.floor(q); };   // (n: this one's own ragged edge, the same at every look)
  const arms = Array.from({ length: 7 }, (_, i) => [(i + .95 * n(i)) * TAU / 7, .1 + .62 * n(i + 9) * n(i + 17), .1 + .13 * n(i + 25)]), edge = q => { let v = .93 + .05 * Math.sin(q * 3 + m.ph) + .04 * Math.sin(q * 8 + m.ph * 3); for (const [b, l, w] of arms) { const d = E.angDiff(q, b) / w; v += l / (1 + d * d * d * d); } return v; };   // (each arm of it round at its end)
  r.decal(() => {
    const g = r.tgt, c = r.w(m.x, m.y, 0), sc = r.view.scale || 1, on = (q, d) => r.w(m.x + Math.cos(q) * d, m.y + Math.sin(q) * d, 0), ring = f => Array.from({ length: 56 }, (_, i) => { const q = i * TAU / 56; return on(q, k * edge(q) * f); }), out = (P0, d) => P0.map(p => { const x = p[0] - c[0], y = p[1] - c[1], l = Math.hypot(x, y) || 1; return [p[0] + x / l * d, p[1] + y / l * d]; });
    px.blend(g, a, 'normal' /* not words */, () => {
      if (o.wings) for (const s of [-1, 1]) { const w = E.tones(C.wing || C.dk), p = (x, y) => [c[0] + s * x * R0 * sc, c[1] + y * R0 * sc]; px.poly(g, [p(.7, -.1), p(1.7, -.75), p(2.5, -.15), p(2, .25), p(1.4, .1), p(.9, .5)], w.sh); px.line(g, ...p(.7, -.1), ...p(1.7, -.75), w.lt); }
      const P0 = ring(1); px.poly(g, out(P0, 1.2), '#140c1c'); px.poly(g, P0, C.dk); px.poly(g, ring(.84).map(p => [p[0], p[1] - 1]), C.base);
      for (let i = 0; i < 7; i++) { const q = i * TAU / 7 + n(i + 20), p = on(q, k * (1.45 + .9 * n(i + 30)) * Math.min(1, u * 1.4)), w = (.5 + .8 * n(i + 40)) * sc; px.ell(g, p[0], p[1], w + 1, w * .6 + 1, '#140c1c'); px.ell(g, p[0], p[1], w, Math.max(.6, w * .6), i % 2 ? C.base : C.dk); }
      for (const [q, d] of [[3.6, .55], [4.1, .7], [4.6, .62], [5.3, .5]]) { const p = [c[0] + Math.cos(q) * k * d * sc, c[1] + Math.sin(q) * k * d * .5 * sc]; px.rect(g, p[0], p[1], Math.max(1, Math.round(sc)), 1, C.lt); }
      if (typeof m.EXE_flat === 'number') for (const s of [-1, 1]) { const f = m.EXE_flat, p = r.w(m.x - Math.sin(f) * 2.3 * s, m.y + Math.cos(f) * 2.3 * s, 0); px.ell(g, p[0], p[1], 1.9 * sc, 1.1 * sc, C.dk); }
      const bit = (x, y, col, h) => { const p = [c[0] + x * R0 * sc, c[1] + y * R0 * sc]; px.poly(g, [[p[0] - 1.2 * sc, p[1]], [p[0] + (x < 0 ? -h : h) * sc, p[1] - .6 * sc], [p[0] + 1.2 * sc, p[1] + sc]], col); };
      if (o.horns) { bit(-.8, -.35, C.horn || '#e8dcc0', 3); bit(.95, .1, C.horn || '#e8dcc0', 3); } if (o.ears) { bit(-.75, -.3, C.dk, 3.4); bit(.8, -.25, C.dk, 3.4); }
    });
  });
}
/** foe m, a slime, dies of what it has been thrown against: a splat, once it is on the floor */
const EXE_bursts = m => { if (m.blob && m.arch.ai === 'pouncer' && m.EXE_flat === undefined) m.EXE_flat = true; };
/** foe m, flat on the floor as a splat now: how far it has run (0 to 1), or null: it is none. Slain, by what it was slain by; while it is being finished (a shared world's: it dies as he is through with it), from the blow on */
function EXE_flatNow(m) {
  if (!m.blob || MOV.off) return null; if (!m.alive) return m.EXE_flat !== undefined && m.flatT > 0 ? m.flatT / .1 : null;
  const a = m.act; return a && a.name === 'finished' && a.u > .5 && EXE_wears(m, 'blob').id === 'tread' ? (a.u - .5) / .15 : null;
}
/** a slime, and what else is all belly: trodden flat, both feet */
def('finishers', 'tread', { pair: 'exeStamp', bodies: ['blob', 'crawler', 'eye'], leaves: { crawler: 'crushed', eye: 'pops' }, speed: 1.15, quick: 1.5, sounds: [['monSplat', .9], ['hnd_body_soft', .8, .8]],
  fits: (h, m, at) => (at.frozen ? null : { k: at.body === 'blob' ? 5 : .5 }), strike(x) { EXE_goo(x.m); }, slain(x, v) { if (v.blob) { v.EXE_flat = x.way; v.flatT = .01; } },
  wear: { blob: (m, u) => ({ squash: u < .45 ? -.2 - .3 * u : -.8, eyes: u < .45 ? 'wide' : 'x', mouth: 'o', flat: u < .45 ? 0 : 1, look: [0, 0], flap: 0, walk: 0 }), crawler: (m, u) => ({ crouch: 1, splay: u < .45 ? .5 : 1, fang: 1, hurt: 1 }), eye: (m, u) => ({ wide: 1, limp: 1, popped: u > .5 ? 1 : 0, charge: 0, look: null }) } });
EXE_moves('exeFlip', [['turn', .24], ['strike', .1], ['recover', .2]], A => ({ him: [[0, null], [.42, [-A.big - 4, 0, 0, 0], E.ease.outQuad], [1, [-A.big * .3 - 3, 0, 2.5, 0]], [1.4, [-A.big * .3 - 2.4, 0, 0, 0], E.ease.inQuad], [3, [-A.big - 3, 0, 0, 0]]], it: c => { const u = clamp((c - .3) / .6, 0, 1); return [3 * u, 0, Math.sin(u * Math.PI) * 8, A.f1]; } }),
  (A, c) => [{ attack: c < .42 ? E.move('rising', c / .42, 'wind') : c < .62 ? E.move('rising', (c - .42) / .2) : c < 1 ? E.move('plunge', (c - .62) / .38, 'wind') : c < 2 ? E.move('plunge', clamp((c - 1) * 1.6, 0, 1)) : E.move('plunge', c - 2, 'recover'), air: c > .6 && c < 1.2, expr: c < 1 ? 'angry' : 'shout' }, {}]);
/** a crawler: over onto its back with one cut, and the blade down through its belly */
def('finishers', 'flip', { pair: 'exeFlip', bodies: ['crawler'], leaves: { crawler: 'pinned' }, quick: 1.3, sounds: [['hnd_blade_in', 1], ['bst_squelch', .8]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }),
  wear: { crawler: (m, u) => ({ flip: clamp((u - .13) / .24, 0, 1), kick: u > .16 && u < .46 ? 1 : 0, curl: u > .46 ? 1 : 0, hurt: 1, fang: 1 }) } });
EXE_moves('exeSwat', [['wind', .17], ['strike', .1], ['recover', .18]], A => ({ him: [[0, null], [.85, [-A.big - 9, 0, 0, 0], E.ease.outQuad], [3, [-A.big - 8, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ attack: c < 1 ? E.move('rising', c, 'wind') : c < 2 ? E.move('rising', c - 1) : E.move('rising', c - 2, 'recover'), expr: 'shout' }, {}], 1.3);
/** what has come down out of the air: struck up off the floor like a ball, into whoever is there */
def('finishers', 'swat', { pair: 'exeSwat', kicks: true, bodies: ['blob'], kinds: ['bat', 'imp'], quick: 1.3, sounds: [['hnd_whoosh', .7, 1.4], ['punch', .8]],
  fits(h, m, at) { const q = at.frozen ? null : EXE_sends(h, m, at); return at.frozen ? null : { k: 7, o: { dir: q ? q.a : at.ang }, far: 84 }; },
  wear: { blob: (m, u) => ({ squash: -.3, eyes: u < .4 ? 'wide' : 'wince', mouth: 'o', look: [0, 0], flap: .2, out: .4 }) } });
/** a bloater, swelling or not: kicked like a ball, and it bursts on what it meets */
def('finishers', 'punt', { pair: 'boot', kicks: true, bodies: ['blob'], kinds: ['bloater'], quick: 1.1, sounds: [['kick', 1], ['monSwell', .5, 1.5]],
  fits(h, m, at) { const q = at.frozen ? null : EXE_sends(h, m, at); return q && { k: 8, o: { dir: q.a }, far: 88 }; }, strike(x) { x.m.MON_swell = Math.max(.8, x.m.MON_swell || 0); x.m.MON_selfBurst = true; },
  wear: EXE_BALL });
EXE_moves('exeStab', [['step', .15], ['strike', .1], ['recover', .18]], A => ({ him: [[0, null], [.8, [-A.big - 10, 0, 0, 0], E.ease.outQuad], [1.05, [-A.big - 7, 0, 0, 0]], [3, [-A.big - 9, 0, 0, 0]]], it: () => [0, 0, 0, A.f1] }),
  (A, c) => [{ attack: c < .9 ? E.move('thrust', c / .9, 'wind') : c < 2 ? E.move('thrust', clamp((c - .9) / .8, 0, 1)) : E.move('thrust', c - 2, 'recover'), crouch: c > .5 && c < 2.3, expr: c < 1 ? 'angry' : 'shout' }, {}]);
/** an eye: put out */
def('finishers', 'blind', { pair: 'exeStab', bodies: ['eye'], leaves: { eye: 'pops' }, quick: 1.3, sounds: [['hnd_blade_in', 1], ['bst_squelch', 1, 1.3]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }), wear: { eye: () => ({ charge: 0, look: null, limp: 1, wide: 1 }) } });
EXE_moves('exeHaul', [['grab', .16], ['heave', .24], ['over', .13], ['strike', .1], ['recover', .16]], A => { const R0 = 3.1, up = 40, h0 = A.other.hz || 14, at = -A.big - 6; return { him: [[0, null], [.8, [at, 0, 0, 0], E.ease.outQuad], [2, [at, 0, 0, 0]], [2.9, [at, 0, 0, Math.PI], E.ease.outQuad], [5, [at, 0, 0, Math.PI]]],
  it: c => { const u = clamp((c - .7) / 1.3, 0, 1), v = clamp(c - 2, 0, 1); return [v > 0 ? at - Math.sin(v * Math.PI / 2) * 24 : lerp(0, at, u), 0, 0, A.f1, v > 0 ? lerp(up, R0, v * v) : lerp(h0, up, u * u * (3 - 2 * u))]; } }; },
  (A, c) => [{ hold: c > .4 && c < 3.4 ? [c < 2 ? lerp(9, 1, clamp(c - .8, 0, 1)) : lerp(1, 9, clamp(c - 2, 0, 1)), c < 2 ? lerp(13, 31, clamp(c - .8, 0, 1)) : lerp(31, 7, clamp(c - 2, 0, 1)), 2.5, 6] : null, crouch: (c > .3 && c < 1.1) || (c > 2.7 && c < 4), expr: c > .9 ? 'shout' : 'angry' }, {}]);
/** a burrower: by the neck, the whole length of it out of its hole, over his head and down on the floor */
def('finishers', 'haul', { pair: 'exeHaul', bodies: ['worm'], leaves: { worm: 'slammed' }, quick: 1.3, until: 'recover', shake: 4, sounds: [['hnd_earth', 1], ['hnd_body_stone', 1]], fits: (h, m, at) => (at.frozen ? null : { k: 6 }), strike(x) { EXE_round(x, 24, .5, { kb: 110 }); P.dust(x.m.x, x.m.y, 0, 12, { speed: 70 }); }, slain(x, v) { v.EXE_down = true; },
  wear: { worm: (m, u) => ({ jaw: 1, sway: null, writhe: u < .75 ? .8 : 0 }) } });
