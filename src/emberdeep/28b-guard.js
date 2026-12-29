/* =============================================================================
 * THE EMBER GUARD, an art (28a-arts.js: its tome lies in the third depth). Held: a shield of his own ember stands before him, and he walks behind it at half his pace and turns with it. What
 * comes from ahead stops on it.
 *   IT COSTS EMBER, by the weight of the blow (TUNE.guardCost for the heaviest), drives him back a little and into his knees. A blow he has not the ember for is stopped still, and beats it down:
 *     it bursts, and he stands open (GRD.open). From behind and from the sides (GRD.half off the way he faces) it does nothing, and nothing in it lets him strike: so a roll is as good as ever.
 *   A PARRY is a blow met by a shield just raised (TUNE.parryTime from the press; never by a key kept down, nor by one hammered: GRD.again since the last that met nothing; and
 *     nobody raises it, or meets anything, frozen or stunned). It is gold and white and a hard stop, where the perfect dodge is blue and slow: the world holds its breath for two frames (a shared one
 *     never does), it costs no ember, whoever struck is thrown open and reels (GRD_opens; one with TUNE.parryReel of its life or less goes to its knees and can be had), and a shot goes back where it
 *     came from (GRD_returns). A Bulwark's shield goes off its arm (31a-taken-shield.js). A boss is stopped, no more: what else becomes of it is its own (BUS 'parried', 71-hands.js: m the boss, by the
 *     hero).
 *   WHAT CANNOT BE STOPPED goes through: the floor's own, a blast, a beam, a hold, and the fist of whoever weighs GRD.mass (GRD_through). It is said in the pink of the holds (34a-holds.js HLD_COLOR):
 *     the shield flares in it, and for whoever has this art in a slot every warning of such a blow is painted in it instead of red (GRD_warns, asked by FX.telegraph and telegraphArc).
 *   A BASH: his attack pressed while it is up, or in the moment it comes down (a thumb has only one button at a time): short, and it throws the first in sight off its feet. Another bash takes a guard still held.
 *   Any other skill pressed goes off out of it, and a roll cuts it as it does everything. Its own key pressed again as he lowers it has it up anew at once, and while it is up still he keeps it (again).
 *   Two runes. Reckoning: what it stopped is kept in it and bursts out ahead of him as he lets go. Stand Fast: he goes down on a knee behind it and cannot walk, but it covers him all round.
 * BODIES. The Wanderer has it on his arm (the left hand's thing GRD_shield, a claim on that arm of rank 60); Codex whirls its book round, the covers' backs to the foe and wide, its mask behind them; Dan
 * crosses his scythes. The state's words: guarding (.3 to 1: how much ember is behind it), guardHit and guardN (a blow on it: the engine's, section 30), parry, guardBash, guardHot, guardRound.
 * WHERE HE HAS NO WAY OF HIS OWN TO POINT IT (a pad whose right stick rests, a thumb, the keys alone) it turns by itself to whoever will strike first (GRD_threat), so that the stick can walk him back.
 * IN A SHARED WORLD the host says what became of each blow (GRD_tells, one of NET_MAKERS), and every copy shows it, his own too; the raising, the bash and the letting go are his own copy's, as any
 * skill's. A blow on another device's player waits for a guard as it does for a roll (98-net.js netGraces: act.graced). TUNE: Physics & world, Hands: the arts he finds.
 * Private names start with GRD_. Its words are lines (28b-guard.lines.json: skill.guard.*, guard.*).
 * ============================================================================= */
/** least: how long it is up at the least (s); late: how long after he let go his attack is still a bash; again: how soon after one that met nothing the next can parry; half: how far to either side it covers (radians); turn: radians a second;
 *  mass: from so heavy a fist is not stopped; parry: how long the shield is flung wide; mercy: how long nothing else reaches him then; open: how long he stands open once it is beaten down, loose: the first of it, in which he cannot roll;
 *  bash: its reach, its half angle, how hard it shoves */
const GRD = { least: .2, late: .2, again: .25, half: 1.2, turn: 11, mass: 3, parry: .34, mercy: .26, open: .8, loose: .42, bash: { r: 27, half: .95, kb: 235, up: 78 }, near: 170 };
/** may nothing stop this blow: a hold, the floor's own, a blast, a beam, one with nobody behind it, a giant's */
const GRD_through = hit => !!hit.hold || MON_tag(hit, 'aoe', 'area', 'floor', 'dot', 'blast', 'beam', 'chain', 'quake') || !hit.src || GRD_heavy(hit.src);
/** is this one too heavy for any guard (a boss is not: it would leave nothing to stop) */
const GRD_heavy = m => !!m.arch && !m.boss && !m.arch.bossBody && (m.mass || 1) >= GRD.mass;
/** the way a blow comes from, as he stands (radians), or null where it has none: from whoever strikes; a shot, and one that is in him already, by the way it goes */
const GRD_from = (h, hit) => { const s = hit.src, d = s ? Math.hypot(s.x - h.x, s.y - h.y) : 0; return s && d > h.r + 2 && !(hit.ang !== undefined && MON_tag(hit, 'proj')) ? Math.atan2(s.y - h.y, s.x - h.x) : hit.ang !== undefined ? hit.ang + Math.PI : null; };
/** how heavy a blow of amt is on hero h, .3 to 1 */
const GRD_weight = (h, amt, hit) => (hit.src && (hit.src.boss || (hit.src.arch || {}).bossBody) ? 1 : clamp(.26 + 4.2 * amt / (h.maxHp || 1) + ((hit.kb || 0) >= 200 ? .25 : 0), .3, 1));
/** where the shield is in the world: his left hand's thing, or before his chest */
const GRD_at = h => { const c = Math.cos(h.facing), s = Math.sin(h.facing), p = h.rig instanceof E.Humanoid && h.rigState && h.rigState.off === 'GRD_shield' /* not words */ ? h.rig.tip('L') : null; return p ? [p[0] + c * 1.5, p[1] + s * 1.5, p[2]] : [h.x + c * (h.r + 6), h.y + s * (h.r + 6), (h.z || 0) + (h.head || 26) * .56]; };
/** has hero h the guard where he can press it (then he is told in pink what it will not stop) */
const GRD_has = h => !!h && !MOV.off && h.slots && h.slots.includes('guard') && ART_knows(h, 'guard');
/** is this warning, painted by r, one of a blow that no guard stops, and is whoever's view it is a hero with a guard: a circle or a ring on the floor is, but one that says otherwise (FX.telegraph's stops: a bat's dive); the lane of a beam too ('beam'); an arc or a line where a giant is behind it */
const GRD_warns = (r, who, shape) => (shape === 'circle' || shape === 'ring' || shape === 'beam' || (!!who && GRD_heavy(who))) && viewHeroes(r).some(GRD_has);
/** the act, while the guard is up */
const GRD_act = h => (h && h.act && h.act.name === 'GRD_guard' /* not words */ ? h.act : null);

/* ---------- what it looks like on his arm ---------- */
const GRD_ring = (r, n = 14, a = 0) => Array.from({ length: n }, (_, i) => [r * Math.sin((i + a) / n * TAU), r * Math.cos((i + a) / n * TAU)]), GRD_RIM = GRD_ring(5.5), GRD_FIELD = GRD_ring(4.4), GRD_SUN = Array.from({ length: 16 }, (_, i) => { const r = i % 4 === 0 ? 3.9 : i % 2 === 0 ? 2.6 : 1.4, a = i / 16 * TAU; return [r * Math.sin(a), r * Math.cos(a)]; });
// iron round the rim, dark within, and his ember alive in it: a sun of eight rays, the brighter the more of it he has left (rig.GRD_k), white as it is struck or has taken much (rig.GRD_hot), pink where a blow went through it (rig.GRD_pink)
E.Humanoid.off('GRD_shield' /* not words */, { kind: 'shield', length: 2, rest: { hand: [.3, .18, -.8], swing: .3, run: { hand: [.36, .24, -.62] } }, back: { at: [-3.4, 0, .62], face: [-1, 0, .1], dir: [0, .12, 1] }, color: '#4a2430', draw(w) {
  const { g, u, rig } = w, k = rig.GRD_k === undefined ? 1 : rig.GRD_k, hot = clamp(rig.GRD_hot || 0, 0, 1), pink = rig.GRD_pink || 0;
  w.push(w.mid, () => {
    const at = (R, out) => R.map(p => w.at(p[0], p[1], out)), F = at(GRD_RIM, .4), B = at(GRD_RIM, -.5), rim = E.tones(pink > .05 ? HLD_COLOR[0] : '#d8a45a'), S = w.front ? [B, F] : [F, B]; px.poly(g, S[0], rim.deep); px.poly(g, S[1], w.front ? rim.base : rim.sh);
    let a = F[0], b = F[0]; for (const p of F.concat(B)) { if (p[0] < a[0]) a = p; if (p[0] > b[0]) b = p; } const thin = b[0] - a[0] < 4 || w.edge; if (thin) for (let i = 0; i < F.length; i++) px.line(g, F[i][0], F[i][1], B[i][0], B[i][1], rim.base);
    if (!w.front) { const I = at(GRD_FIELD, -.6); px.poly(g, I, '#3a2420'); px.poly(g, I.map(p => [p[0] - .5, p[1] - .5]), '#5a3a2a'); const p = w.at(0, 3.4, -.6), q = w.at(0, -3.4, -.6); px.line(g, p[0], p[1], q[0], q[1], '#2a1a18', 1); }
    else {
      px.poly(g, at(GRD_FIELD, .5), '#2a141e'); if (!thin) for (let i = 9; i < 15; i++) { const p = F[i % 14], q = F[(i + 1) % 14]; px.line(g, p[0], p[1], q[0], q[1], rim.hi); }
      const c = hot > .6 ? ['#ffb04a', '#fff3cc'] : pink > .05 ? HLD_COLOR : k > .66 ? ['#e8752a', '#ffd36a'] : k > .36 ? ['#c8551c', '#ffac48'] : ['#8a3a1c', '#d8752a'], m = w.at(0, 0, .8); px.glow(g, 1); px.poly(g, at(GRD_SUN, .6), c[0]); px.disc(g, m[0], m[1], Math.max(1, (1.05 + .5 * hot) * u), c[1]); if (hot > .2) px.dot(g, m[0], m[1], '#ffffff'); px.glow(g, 0);
    }
    if (thin) { px.glow(g, 1); const p = w.at(0, 2.6, .8), q = w.at(0, -2.6, .8); px.line(g, p[0], p[1], q[0], q[1], k > .36 ? '#ffb04a' : '#c8551c'); px.glow(g, 0); }
  });
} });
// his arm is the engine's to hold it with (pose 'shield'): the claim keeps what else he carries off it, and has the shield say how much is in it
def('leftArm', 'guard', { rank: 60, rate: [40, 14], state(h, s) { if (s.guarding > 0) s.off = 'GRD_shield' /* not words */; },
  want(h, s) { const R = h.rig, x = +s.guarding || 0, dt = clamp(game.time - (R.GRD_was || 0), 0, .1); R.GRD_was = game.time; if (x > 0) R.GRD_k = x; if (s.guardN !== R.GRD_n) { R.GRD_n = s.guardN; R.GRD_hit = s.guardN ? .5 + .5 * (+s.guardHit || 0) : 0; } R.GRD_hit = Math.max(0, (R.GRD_hit || 0) - dt * 5); R.GRD_hot = Math.max(R.GRD_hit, +s.guardHot || 0, s.parry > 0 && s.parry < .7 ? 1 : 0); R.GRD_pink = Math.max(0, (R.GRD_pink || 0) - dt); return x > 0 && !s.attack ? 1 : 0; },
  pose: (h, s, J) => [J.handL, E.V3.norm(E.V3.sub(J.elbowL, E.V3.lerp(J.shL, J.handL, .5)))] });

/* ---------- the bodies of their own ---------- */
/** how much of the last blow on it is still in the body (0 to 1): m is the row's own store */
const GRD_shock = (s, rig, m) => { if (s.guardN !== m.n) { m.n = s.guardN; m.t = s.guardN ? rig.t : -9; } const q = rig.t - (m.t === undefined ? -9 : m.t); return q < .5 ? (+s.guardHit || .5) * (q < .05 ? q / .05 : Math.exp(-(q - .05) * 9)) : 0; };
def('moves', 'guarding', { state: { guarding: 1, pose: 'shield', off: 'GRD_shield' /* not words */ }, vs: {}, secs: .3, gives: 'none', instead: ['hurt'], much: () => 1, rate: { codex: [26, 11], dan: [17, 11] }, rank: 2.4, like: { pose: 'block' }, gallery: t => (t % 3 < 2.2 ? { guarding: 1, pose: 'shield', off: 'GRD_shield' /* not words */, guardN: t % 3 > 1 ? 1 : 0, guardHit: t % 3 > 1 ? .9 : 0 } : {}),
  stage: { name: 'guard' /* not words */, depth: 1, act: 'GRD_guard' /* not words */, secs: 1.2, begin(h, L0) { if (MOV.off || !STB_open4(h, L0, 4, 40)) return false; h.aim = h.facing; const a = GRD_cast(h, Object.assign(skillCtx(h, 'guard', 2), { rank: 1 })); a.skill = 'guard'; a.slot = 2; a.GRD_show = 1; if (h.act !== a) startAction(h, a); return true; } },
  // the book whirled about, the backs of its covers to the foe and wide as a door, its mask behind them; a blow drives it in on the mask
  codex(x, t, s, rig, m) { const k = GRD_shock(s, rig, m), low = s.guardRound ? 1 : 0, b = .3 * Math.sin(rig.t * 2.4); return { quick: 4, turn: Math.PI, shut: .1 + .12 * k, wide: .62 + .25 * low, z: 18.6 + b - 3 * k - 3 * low, at: [7.5 - 5 * k, 0], tilt: [.12 + .34 * k, 0], L: [5 - 4 * k, 8.5, 20], R: [5 - 4 * k, 8.5, 20], palm: [.95, .1, .3], quill: [-.35, .55, .75], gripL: .1, gripR: .7, nod: .1 + .2 * k, look: -Math.PI / 2, mask: [5 - 2 * k, 0, 1.5], halo: [-1.6, .4, .3], leaves: [-3.5 + 2 * k, .8 + 5 * k, -1], shake: .5 * k, bound: 1 }; },
  // his scythes crossed before his skull, his feet apart, his weight on the hind one
  dan(x, t, s, rig, m) { const k = GRD_shock(s, rig, m), low = s.guardRound ? 1 : 0, b = .4 * Math.sin(rig.t * 3); return { z: 11 - 2.6 * k - 3 * low, at: [1.5 - 4.5 * k, 0], tilt: [.42 - .2 * k + .15 * low, 0], armL: [8.6 - 3 * k, -4.4, .6 + b - k, 42 - 10 * k, -100], armR: [9.6 - 3 * k, -4.4, .6 + b - k, 42 - 10 * k, -100], add: { footL: [-2 - 2 * k, 1.8, 0], footR: [1.5 - 2 * k, 1.8, 0], tail: [2 * k, 0, .15 + .5 * k] }, nod: .25 + .2 * k, jaw: .15 + .5 * k, shake: .4 * k }; } });
/** the Wanderer's bash at x of the word guardBash, 0 to 1 */
const GRD_bashes = x => { const B = E.MOVES.shieldbash, q = x * (B.wind + B.active + B.recover), [ph, t, n] = q < B.wind ? ['wind', q, B.wind] : q < B.wind + B.active ? ['active', q - B.wind, B.active] : ['recover', q - B.wind - B.active, B.recover]; return { off: 'GRD_shield' /* not words */, attack: SKM_st(B, ph, t / n) }; };
def('moves', 'guard_bash', { word: 'guardBash', state: { guarding: 1, guardBash: .35, ...GRD_bashes(.35) }, vs: { guarding: 1, off: 'GRD_shield' /* not words */ }, secs: .12, gives: 'none', instead: ['hurt'], much: () => 1, rate: [40, 12], rank: 2.6, like: { pose: 'cast' }, gallery: t => { const u = t % 1.4 / .5; return u < 1 ? { guarding: 1, guardBash: Math.max(.001, u), ...GRD_bashes(u) } : { guarding: 1, pose: 'shield', off: 'GRD_shield' /* not words */ }; },
  codex: x => rowAt([[0, { at: [4, 0], tilt: [.1, 0], shut: .3, wide: .3 }], [.24, { at: [-1, 0], tilt: [.4, 0], shut: .35, wide: .2, L: [0, 8, 18], R: [0, 8, 18] }], [.42, { at: [17, 0], tilt: [-.42, 0], shut: -.12, wide: 1, L: [9, 9, 21], R: [9, 9, 21] }, E.ease.outQuad], [.7, { at: [14, 0], tilt: [-.25, 0], shut: 0, wide: .8 }], [1, { at: [7.5, 0], tilt: [.12, 0], shut: .1, wide: .62 }]], x),   // (the covers slammed into a face)
  dan: x => rowAt([[0, { at: [1, 0], tilt: [.42, 0] }], [.24, { z: 9.5, at: [-4, 0], tilt: [.2, 0], arms: [5.5, -4, 0, 30, -100] }], [.42, { z: 13, at: [9, 0], tilt: [.8, 0], arms: [11, -3.4, 1, 46, -92], jaw: 1 }, E.ease.outQuad], [.7, { z: 12.4, at: [7, 0], tilt: [.7, 0], arms: [10.4, -3.6, .6, 44, -94], jaw: .6 }], [1, { z: 11, at: [1.5, 0], tilt: [.42, 0], arms: [8.6, -4.4, .6, 42, -100] }]], x) });

/* ---------- what becomes of a blow ---------- */
/** what is seen of a blow on hero h's guard, and what it does to him who holds it. what: 'block', 'parry' (a blow), 'back' (a shot, met in time), 'spent' (beaten down), 'through', 'bash', 'bursts' (Reckoning lets go); a: the way it came from; w: how heavy. One of NET_MAKERS: the
 *  host says it, every copy shows it; the bash is his own copy's before that */
let GRD_tells = (h, what, a, w) => {
  if (!h || !h.rig) return; const A = GRD_act(h), own = ED.net === 'client' && NET_making && h === netOwn(); if (own && what === 'bash') return; const c = Math.cos(a), s = Math.sin(a); if (what === 'bash') { if (A) A.told(what, a, w); return; }
  const [x, y, z0] = GRD_at(h), z = z0 * MOV_tall(game.view), man = h.rig instanceof E.Humanoid;   // (z: as high as it is drawn: a steep view shows a body taller than the world)
  if (what === 'through') { h.rig.GRD_pink = .45; P.ring(h.x, h.y, 4, 24, HLD_COLOR[0], .28); P.sparks(x, y, z, 10, a + Math.PI, { color: HLD_COLOR[0], hot: HLD_COLOR[1] }); SKM_flare(x, y, z, 46, HLD_COLOR[0], .25, 1); sfxAt('hnd_guard_break', h, { vol: .5, pitch: 1.35 }); return; }
  if (what === 'bursts') { GRD_bursts(h, a, w); return; }
  if (A) A.told(what, a, w);
  if (what === 'block') {
    P.sparks(x, y, z, Math.round(5 + 9 * w), a, { color: '#ffb04a', hot: '#fff3cc' }); P.impact(x, y, z, 4 + 5 * w, '#ffd9a0'); SKM_flare(x, y, z, 34 + 20 * w, ART_LIGHT, .16, .9); P.dust(h.x - c * 3, h.y - s * 3, 0, Math.round(2 + 6 * w), { speed: 34 }); sfxAt('hnd_blade_shield', h, { vol: .55 + .4 * w, pitch: 1.12 - .3 * w }); shake(.8 + 2.4 * w); game.freeze(.02 + .025 * w); knock(h, a + Math.PI, 50 + 120 * w); return;
  }
  if (what === 'spent') {
    sfxAt('hnd_guard_break', h); sfxAt('hnd_fire', h, { vol: .6, pitch: .7 }); P.impact(x, y, z, 14, '#ffb04a'); P.bits(x, y, z, 14, ['#d8a45a', '#8a5a2a', '#4a2430', '#ffb04a']); P.sparks(x, y, z, 18, null, { color: '#ff8a3a', hot: '#fff0b0' }); P.ring(h.x, h.y, 4, 30, '#ff8a3a', .35); shake(5); game.freeze(.07); knock(h, a + Math.PI, 190); if (man) h.rig.kick(-5); handsEvent('guardBroken', { h }); return;
  }
  // met in time: a star of white gold where it met, a ring, and a hard stop
  GRD_star(x, y, z); P.ring(x, y, 3, 34, ART_PALE, .26, z); P.ring(h.x, h.y, 6, 46, ART_LIGHT, .34); P.sparks(x, y, z, 18, a, { color: '#ffe0a0', hot: '#ffffff' }); SKM_flare(x, y, z, 92, ART_PALE, .3, 1.5); sfxAt('hnd_parry', h); if (what === 'parry') sfxAt('hnd_blades', h, { vol: .7, pitch: .8 }); if (!ED.net) HITSTOP.hard(.05); shake(3.4);
  if (heroKeys(h)) heroNote(h, CAPS(TX('guard.parry')), '#ffe6a8', 1.1);
};
const GRD_tell = (h, ...q) => (ED.net === 'host' ? asWorld(() => GRD_tells(h, ...q)) : GRD_tells(h, ...q));
/** the star of a parry: four long rays and four short, out in two frames and drawn in again */
function GRD_star(x, y, z) {
  FX.visual(.24, (r, u) => { const k = u < .18 ? u / .18 : Math.pow(1 - (u - .18) / .82, 1.6), zm = r.view.zoom || 1; r.queue(x, y, z, g => {
    const [a, b] = r.w(x, y, z); px.glow(g, 1); for (let i = 0; i < 8; i++) { const w = i / 8 * TAU + .2, l = (i % 2 ? 9 : 21) * k * zm, n = (i % 2 ? 1.1 : 1.9) * k * zm, c = Math.cos(w), s = Math.sin(w); px.poly(g, [[a - s * n, b + c * n], [a + c * l, b + s * l], [a + s * n, b - c * n]], i % 2 ? ART_LIGHT : ART_PALE); } px.disc(g, a, b, 3.4 * k * zm, '#ffffff'); }, { emissive: true, bias: 2 }); });
}
/** Reckoning: what the guard has kept (w, 0 to 1) goes out ahead of him as a fan of fire. The blow itself is GRD_cast's */
function GRD_bursts(h, a, w) {
  const R = GRD_BURST.r, x = h.x, y = h.y; sfxAt('explode', h, { vol: .35 + .3 * w, pitch: 1.25 }); sfxAt('hnd_fire', h); shake(2 + 3 * w); h.rig.kick(3); SKM_flare(x + Math.cos(a) * 24, y + Math.sin(a) * 24, 12, 110, '#ff8a3a', .35, .8 + .8 * w);
  for (let i = 0; i < 9; i++) { const q = a + (i / 8 - .5) * 2 * GRD_BURST.half; P.fire(x + Math.cos(q) * 14, y + Math.sin(q) * 14, 8, 2, { size: 2.6 + 1.6 * w, speed: 20, vx: Math.cos(q) * 150, vy: Math.sin(q) * 150 }); P.sparks(x + Math.cos(q) * 12, y + Math.sin(q) * 12, 10, 2, q, { color: '#ff9a3a', hot: '#fff0a0' }); }
  FX.visual(.32, (r, u) => { const k = E.ease.outQuad(u); r.decal(() => { r.groundArc(x, y, Math.max(4, R * k - 16), R * k, a - GRD_BURST.half, a + GRD_BURST.half, '#ff9a3a', .55 * (1 - u)); r.groundArc(x, y, Math.max(4, R * k - 5), R * k, a - GRD_BURST.half, a + GRD_BURST.half, '#fff0b0', .7 * (1 - u)); }, { emissive: .8 }); });
}
const GRD_BURST = { r: 74, half: .85 };
/** The shot may outlive its maker. Its own hit has the first word on its element (mkHit, 10-combat.js). */
function GRD_parried(h, p, ang) {
  const m = p.src && p.src.alive && p.src.team === 'foe' ? p.src : null;
  handsEvent('parried', { h, m, by: h, what: 'bolt', el: p.hit?.el || p.el || 'phys', ang });
}
/** foe m struck, and hero h met it in time: its blow is over, its arms fly wide, it reels, and with little enough life in it it goes to its knees */
function GRD_opens(h, m, a, el) {
  handsEvent('parried', { m, by: h, what: 'blow' /* not words */, el: el || 'phys', ang: a }); if (!m.alive || m.boss || !m.arch || m.arch.bossBody) return; if (!(m.act && m.act.rank >= 4)) { if (m.act) endFoeAct(m, 'force' /* not words */); foeStops(m); }
  foeOpens(m); m.stunT = Math.max(m.stunT || 0, 1.15); m.cool = Math.max(m.cool || 0, .8); knock(m, a, 125); if (m.rig) m.rig.kick(-4); SHD_offArm(m, h, a);
  if (TUNE.exeLife > 0 && exeBody(m) && m.hp <= m.maxHp * TUNE.parryReel * (m.elite ? .5 : 1)) { m.reelT = game.time + TUNE.exeWindow; P.ring(m.x, m.y, 3, 18, '#ffb04a', .35); }
}
/** a shot p goes back where it came from, off hero h's shield: his now, as hot as it was and faster, at whoever let it go if he is before him still. One of NET_MAKERS (each copy flies its own) */
let GRD_returns = (h, x, y, z, ang, el, look, r, k) => {
  if (!h) return; const kind = look && look.draw ? { kind: look.kind, draw: look.draw, color: look.color, core: look.core, size: look.size } : Object.assign({}, look);
  FX.bolt({ team: 'hero', src: h, x, y, z, ang, speed: 330, life: .9, r: (r || 3) + 1.5, el: el || 'phys', light: 44, look: kind, tags: ['proj', 'back'], hit: heroHit(h, k, { el: el || 'phys', tags: ['proj', 'back'], skill: 'guard', kb: 190, extra: { stun: .7 } }), onHit: (p, u) => { P.impact(p.x, p.y, p.z, 12, ART_PALE); shake(2.5); game.freeze(.04); } });
  FX.visual(.3, (q, u) => { const l = 26 + 40 * u, cx = Math.cos(ang), cy = Math.sin(ang); q.queue(x, y, z, g => { const A = q.w(x + cx * 60 * u, y + cy * 60 * u, z), B = q.w(x + cx * (60 * u + l), y + cy * (60 * u + l), z); px.glow(g, 1); px.blend(g, .8 * (1 - u), 'add', () => px.line(g, A[0], A[1], B[0], B[1], ART_PALE, 2)); }, { emissive: true }); });
};
/** a claim on the wire: a shot's look is told by its kind and its picture's name (98-net.js), so it is given whole */
const GRD_return = (...q) => (ED.net === 'host' ? asWorld(() => GRD_returns(...q)) : GRD_returns(...q));
/** whom the shield turns to where he has no way of his own to point it: whoever will strike first, by how near it is, whether it winds up, how far he would have to turn; a shot on its way to him before all. The way there, or null */
function GRD_threat(h) {
  let best = null, least = 1e9; const say = (u, w) => { const dx = u.x - h.x, dy = u.y - h.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), s = d * w * (1 + .45 * Math.abs(E.angDiff(h.facing, a))); if (d < GRD.near && s < least && HNA_clear(h, u)) { least = s; best = a; } };
  for (const m of ED.foes) if (m.alive && !m.dormant && !(m.spawnT > 0) && aimable(m) && !(m.stunT > .3) && (!m.ai || m.ai.aware || m.boss)) say(m, m.atk && m.atk.busy ? .45 : 1);
  for (const p of ED.fx) if (p.kind === 'bolt' && p.team === 'foe') { const dx = h.x - p.x, dy = h.y - p.y, d = Math.hypot(dx, dy) || 1, v = Math.hypot(p.vx, p.vy) || 1; if ((dx * p.vx + dy * p.vy) / (d * v) > .9) say(p, .35); }
  return best;
}

/* ---------- the skill ---------- */
def('skills', 'guard', {
  name: TX('skill.guard.name'), kind: 'core', tags: ['melee', 'attack', 'guard'], el: 'phys', cost: 0, cd: 0, unlock: 1, color: '#7a4a1e', noAuto: true, noRank: true, art: { lies: TX('art.lies.guard') }, stands: 'husk',
  runes: [{ id: 'reckoning', name: TX('skill.guard.rune.reckoning.name'), desc: TX('skill.guard.rune.reckoning.desc') }, { id: 'stand_fast', name: TX('skill.guard.rune.stand_fast.name'), desc: TX('skill.guard.rune.stand_fast.desc') }],
  desc: (rank, rune) => TX('skill.guard.desc', { dmg: SKM_pct(TUNE.guardBash, rank), back: SKM_pct(TUNE.parryBack, rank) }) + (rune === 'reckoning' ? ' ' + TX('skill.guard.rune.reckoning.desc_short') : rune === 'stand_fast' ? ' ' + TX('skill.guard.rune.stand_fast.desc_short') : ''),
  icon: (g, x, y, s) => {   // the shield, a blade breaking on it, a star where they meet
    const Q = SKM_P(x, y, s), W = Math.max(1, Math.round(s)), o = E.tones('#d8a45a'), c = Q(9.4, 9); px.disc(g, ...c, 5.8 * s, o.deep); px.disc(g, ...c, 5.2 * s, o.base); px.disc(g, ...Q(9.1, 8.7), 4 * s, '#2a141e'); px.poly(g, [0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [[i, i % 2 ? 2.6 : 3.7], [i + .5, 1.3]]).map(([i, r]) => { const a = i / 8 * TAU; return Q(9.4 + Math.sin(a) * r, 9 - Math.cos(a) * r); }), '#e8752a'); px.disc(g, ...c, 1.2 * s, '#ffe6a0');
    px.line(g, ...Q(.6, 1), ...Q(4.6, 4.6), '#8fa0b4', W); px.line(g, ...Q(1.4, .8), ...Q(5, 4), '#e8f0f8', W); px.poly(g, [Q(5, 1.4), Q(5.7, 4), Q(8, 3.6), Q(6, 5.2), Q(6.6, 7.6), Q(4.8, 5.9), Q(2.8, 7.4), Q(3.9, 5), Q(2, 3.8), Q(4.4, 4)], '#fff3cc'); },
  again(h, act, ctx) { if (ctx.held) return false; if (act.free || act.st === 'down') return 'anew' /* not words */; if (act.st === 'spent') return false; act.release = false; act.hold = true; return true; },   // (pressed again in the fifth of a second in which he lowers it, the press was lost, and the blow it was meant for landed)
  cast(h, ctx) { if (MOV.off || (!(statusSpeed(h) > 0) && !h.net) || (ctx.held && !h.net && h.ember < TUNE.guardCost)) return null; MOV.applied = true; return GRD_cast(h, ctx); }   // (none in the ice or stunned: his clock stands still there, and with it the moment to parry; another device's player raises it as his own copy did. A key kept down brings it up again after a roll or a blow of his own; not once it has been beaten down, before there is ember for it. A press always does: a blow met in time costs none)
});
/** the action. st: 'up', 'parry' (flung wide off a blow met in time), 'bash', 'down' (let go: he is himself again, but his attack is a bash still), 'spent' (beaten down: he stands open) */
function GRD_cast(h, ctx) {
  const round = ctx.rune === 'stand_fast', keeps = ctx.rune === 'reckoning', host = ED.net !== 'client', soon = game.time - (h.GRD_was === undefined ? -9 : h.GRD_was) < GRD.again, set = new Set(); let st = 'up', q = 0, n = 0, weight = 0, kept = 0, met = false, struck = false, live = !ctx.held && !soon;
  const reaches = u => HNA_clear(h, u);   // (the bash and its first foe, the fire too: across a low wall but never through rock)
  const full = () => clamp(.3 + .7 * h.ember / (h.maxEmber || 1), .3, 1), to = s => { st = s; q = 0; };
  const act = SKM_act(h, { name: 'GRD_guard' /* not words */, hold: true, slots: true, interrupt: false, moveK: round ? 0 : TUNE.guardWalk, face: h.aim, rig: {},
    /** would a blow that lands now be met in time */
    live: () => live && st === 'up' && act.t <= TUNE.parryTime && statusSpeed(h) > 0,
    /** where he aims it, for the host's copy of him (98-net.js netExtra) */
    aims: () => [h.x + Math.cos(h.facing) * 60, h.y + Math.sin(h.facing) * 60],
    /** does it cover the way a */
    covers: a => (st === 'up' || st === 'bash' || st === 'parry' || (st === 'down' && q < .06)) && (round || (a !== null && Math.abs(E.angDiff(h.facing, a)) <= GRD.half)),
    takes(hit, amt) {
      const a = GRD_from(h, hit); if (!this.covers(a)) return amt; if (GRD_through(hit)) { if (!MON_tag(hit, 'dot')) GRD_tell(h, 'through' /* not words */, a === null ? h.facing : a, 1); return amt; }
      const w = GRD_weight(h, amt, hit), m = hit.src; if (this.live()) { GRD_tell(h, 'parry' /* not words */, a, w); h.inv = Math.max(h.inv, GRD.mercy); GRD_opens(h, m, a, hit.el); return 0; } this.stops(a, w); return 0;
    },
    /** a blow that fell on another device's player so long after he had pressed, before this copy had heard of his press (98-net.js netGraces): the guard has it as if it had been up by then. True: it has */
    graced(x, amt, ago) { const t = this.t; this.t = ago; try { return !(this.takes(x, amt) > 0); } finally { this.t = t; } },
    /** a shot has reached him (10-combat.js FX.bolt): true, the guard has it. The host sends it back or stops it; on the other copies it is gone */
    meets(p) {
      const a = Math.atan2(-p.vy, -p.vx); if (!this.covers(a)) return false; if (!host) return true;
      if (!this.live()) { this.stops(a, GRD_weight(h, ((p.hit && p.hit.amount) || 0) * DIFF.foeDmg, p.hit || {})); return true; }
      const from = p.src && p.src.alive && p.src.team === 'foe' ? p.src : null, back = from ? Math.atan2(from.y - h.y, from.x - h.x) : a, [x, y, z] = GRD_at(h); GRD_tell(h, 'back' /* not words */, a, .5); h.inv = Math.max(h.inv, GRD.mercy); GRD_parried(h, p, back);
      GRD_return(h, x, y, clamp(z, 8, 16), Math.abs(E.angDiff(h.facing, back)) < 1.9 ? back : a, p.el, p.look, p.r, TUNE.parryBack); return true;
    },
    /** a blow that is stopped: his ember pays for it, and what he has not the ember for beats it down */
    stops(a, w) { const c = emberFree(h) ? 0 : TUNE.guardCost * w; if (h.ember < c) { h.ember = 0; GRD_tell(h, 'spent' /* not words */, a, w); return; } h.ember -= c; if (keeps) kept = Math.min(1, kept + .34 * w + .06); GRD_tell(h, 'block' /* not words */, a, w); },
    /** what the host's word on a blow does to him who holds it (GRD_tells) */
    told(what, a, w) {
      if (what === 'block') { met = true; live = false; n++; weight = w; } else if (what === 'spent') { to('spent'); this.hold = this.slots = false; this.cancel = false; this.release = false; this.moveK = 0; } else if (what === 'bash') { set.clear(); struck = false; to('bash'); }
      else { met = true; live = false; to('parry'); this.free = true; }
    },
    update(dt) {
      this.t += dt; q += dt; if (h.slotQ && this.slots && (st === 'up' || st === 'parry' || st === 'down')) this.pressed(h.slotQ);
      if (h.act !== this) return true; if (st !== 'spent') this.turns(dt);
      const base = { guarding: full(), pose: 'shield' }; if (n) { base.guardN = n; base.guardHit = weight; } if (kept > 0) base.guardHot = kept; if (round) { base.guardRound = 1; base.crouch = true; }
      if (st === 'up') { this.rig = base; if (this.GRD_show && this.t > .9) this.release = true; if (this.release && this.t >= GRD.least) { this.lets(); } return true; }
      if (st === 'parry') { this.rig = Object.assign(base, { parry: clamp(q / GRD.parry, .001, 1), parryBy: 'shield' /* not words */ }); if (q < GRD.parry) return true; this.free = false; to('up'); if (this.release) this.lets(); return true; }
      if (st === 'bash') return this.bashes(base);
      if (st === 'down') { this.rig = q < .05 ? base : {}; this.moveK = 1; return q < GRD.late; }
      this.rig = { thrownOpen: clamp(1 - q / GRD.open, .01, 1), expr: 'wince' }; if (q > GRD.loose) this.cancel = true; if (q > GRD.open * .85) this.free = true; return q < GRD.open;
    },
    /** he lets go. If he has bashed already, the next press belongs to the blade, even one waiting in the queue */
    lets() { this.hold = false; to('down'); if (struck) { this.slots = false; this.free = true; } if (kept > .05) { const a = h.facing; if (host) { hitCone('hero', h.x, h.y, a, GRD_BURST.r * ctx.area, GRD_BURST.half, u => ctx.hit(TUNE.guardBash * (.6 + 2.6 * kept), { el: 'fire', kb: 210, tags: ['aoe', 'fire'], extra: { ang: Math.atan2(u.y - h.y, u.x - h.x), up: 70, statusChance: .7 } }), new Set(), reaches); GRD_tell(h, 'bursts' /* not words */, a, kept); } kept = 0; } },
    /** a press while it is up: his attack is the bash, any other skill goes off out of it (on the host another device's goes off by what that says it began) */
    pressed(p) {
      const id = h.slots[p.i], S = id && REG.skills[id]; h.slotQ = null; if (!S || id === 'guard') return;
      if (S.kind === 'basic') { const a = h.facing; if (ED.net === 'client') { this.told('bash', a, 1); return; } GRD_tell(h, 'bash' /* not words */, a, 1); return; }
      if (h.net || h.cds[id] > 0 || h.ember < skillCost(h, S)) return; this.outs(p.i);
    },
    /** slot i's skill goes off out of it: true, it has (on the host another device's player's, as his own copy says it began: 98-net.js netDone) */
    outs(i) { const was = this.free; if (st === 'up' || st === 'parry' || st === 'down') this.free = true; if (useSlot(h, i)) return true; this.free = was; return false; },
    /** the shield driven out from the shoulder, a long step behind it */
    bashes(base) {
      const B = E.MOVES.shieldbash, T = B.wind + B.active + B.recover, ph = q < B.wind ? 'wind' : q < B.wind + B.active ? 'active' : 'recover', u = ph === 'wind' ? q / B.wind : ph === 'active' ? (q - B.wind) / B.active : (q - B.wind - B.active) / B.recover, a = h.facing; this.moveK = .15;
      this.rig = h.rig instanceof E.Humanoid ? { guarding: base.guarding, off: 'GRD_shield' /* not words */, attack: SKM_st(B, ph, u), expr: 'shout' } : Object.assign(base, { guardBash: clamp(q / T, .001, 1) });
      if (ph !== 'wind' && !struck) { struck = true; h.vx += Math.cos(a) * 150; h.vy += Math.sin(a) * 150; h.rig.kick(3); sfxAt('hnd_whoosh', h, { pitch: .85 }); SKM_streak(h.x, h.y, 12, a, 3, '#ffd9a0'); this.strikes(a); }
      if (q < T) return true; this.moveK = round ? 0 : TUNE.guardWalk; to('up'); if (this.release) this.lets(); return true;
    },
    strikes(a) {
      let first = null, d1 = 1e9; const K = GRD.bash, R = K.r + (h.character === 'dan' ? 5 : 0); eachEnemy('hero', h.x, h.y, R, u => { const d = Math.hypot(u.x - h.x, u.y - h.y); if (d < d1 && inCone(u, h.x, h.y, a, K.half) && reaches(u)) { d1 = d; first = u; } });
      hitCone('hero', h.x, h.y, a, R, K.half, u => { const lead = u === first, x = SKM_hit(ctx, u, TUNE.guardBash * (lead ? 1 : .5), { kb: lead ? K.kb : 110, up: lead ? K.up : 0, ang: lead ? a : undefined, stun: lead ? .5 : 0, nojug: true, lift: false }); if (lead) { x.fells = true; x.heavy = true; } if (u.team === 'foe' || u.r) SKM_impact(u, a, lead ? 2.4 : 1, 'phys', lead ? 'kick' : 'hit'); return x; }, set, reaches);
      if (first) { const [x, y, z] = GRD_at(h); P.impact(x, y, z * MOV_tall(game.view), 12, '#ffd9a0'); sfxAt('hnd_body_body', h); }
    },
    /** it turns to where he points it, no faster than a man can swing a shield; or, where he has no way to, to whoever is about to strike */
    turns(dt) { const I = heroInput(h), own = !I || I.aimSource === 'bot' || I.aimSource === 'mouse' || (I.aimSource === 'pad' && I.padAim), T = own ? null : GRD_threat(h), want = T === null ? h.aim : T; if (st !== 'bash') h.facing = E.approachAng(h.facing, want, GRD.turn * dt * (this.t < .08 ? 4 : 1)); this.face = h.facing; },
    end() { h.GRD_was = met ? -9 : game.time; } });
  Object.defineProperties(act, { st: { get: () => st }, kept: { get: () => kept } });   // (what he is at, and what the guard has kept: for the show, tests and films)
  h.facing = E.approachAng(h.facing, h.aim, 1.6);
  sfxAt('hnd_blade_out', h, { vol: .55, pitch: live ? .85 : .7 }); h.rig.kick(1); TRS_quiet(() => { const c = Math.cos(h.facing), s = Math.sin(h.facing), x = h.x + c * 8, y = h.y + s * 8, z = (h.head || 26) * .55; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; P.add({ kind: 'ember', x: x - s * Math.cos(a) * 11, y: y + c * Math.cos(a) * 11, z: z + Math.sin(a) * 11, vx: s * Math.cos(a) * 80, vy: -c * Math.cos(a) * 80, vz: -Math.sin(a) * 80, max: .13, color: i % 2 ? ART_LIGHT : ART_PALE }); } if (live) P.glints(x, y, z + 4, 2, ART_PALE, 5); SKM_flare(x, y, z, 44, ART_LIGHT, .2, .8); });
  return act;
}
// its light, and, with Stand Fast, the ring it stands in
BUS.on('draw', ({ r }) => { if (MOV.off) return; for (const h of ED.heroes) {
  const s = h.rigState; if (!s || !(s.guarding > 0) || h.dead || !r.visible(h.x, h.y, 0, 40, 40, 40)) continue; const c = Math.cos(s.facing || h.facing), n = Math.sin(s.facing || h.facing); L.add(h.x + c * 10, h.y + n * 10, 14, 46 + 26 * (+s.guardHot || 0), .35 + .3 * s.guarding + .4 * (+s.guardHot || 0), { color: ART_LIGHT });
  if (s.guardRound) { const k = s.guarding, t = game.time; r.decal(() => { r.groundRing(h.x, h.y, 17, ART_LIGHT, .55); r.groundRing(h.x, h.y, 19, '#e8752a', .35 + .15 * Math.sin(t * 6)); for (let i = 0; i < 4; i++) r.groundArc(h.x, h.y, 14, 17, t * 1.3 + i * TAU / 4, t * 1.3 + i * TAU / 4 + .7, ART_PALE, .35 * k); }, { emissive: .7 }); }
} });
/** a show's autopilot raises it at a shot it sees coming, as it is about to land (93-autopilot.js); the plain one never has it */
def('shows', 'guard', { step(h, I, B, dt) {
  const i = h.slots.indexOf('guard'); if (i < 0 || !ART_knows(h, 'guard') || MOV.off) return false; const A = GRD_act(h); if (A) { if ((B.GRD_t -= dt) > 0) I._d[SLOT_ACTS[i]] = true; return A.st === 'up'; } if (h.act && !h.act.free && h.act.cancel !== 'skill') return false;
  for (const p of ED.fx) if (p.kind === 'bolt' && p.team === 'foe') { const dx = h.x - p.x, dy = h.y - p.y, d = Math.hypot(dx, dy), v = Math.hypot(p.vx, p.vy) || 1; if (d < 60 && (dx * p.vx + dy * p.vy) / ((d || 1) * v) > .93 && (d - h.r - p.r) / v < TUNE.parryTime * .7) { I.aimAt = [p.x, p.y]; h.aim = Math.atan2(-dy, -dx); I.press(SLOT_ACTS[i]); I._d[SLOT_ACTS[i]] = true; B.GRD_t = .3; botDid('guard' /* not words */); return true; } }
  return false;
} });
netFile({ makers: { GRD_tells: [() => GRD_tells, f => { GRD_tells = f; }], GRD_returns: [() => GRD_returns, f => { GRD_returns = f; }] } });
/* a handle for tests and tools */
window.__edGuard = { GRD, act: GRD_act, through: GRD_through, threat: GRD_threat, warns: GRD_warns, has: GRD_has, at: GRD_at };
