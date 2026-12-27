/* =============================================================================
 * BATTER, an art (28a-arts.js: its tome lies in the light where the Cinder King fell). The flat of the blade, in both hands: whatever is small or loose and before him goes across the room, the way he looks, and does there
 * what it does.
 *   HE TURNS to where he aims; where it is the game that finds the mark (a thumb, a pad's left stick, the keys alone) no farther round than that what lies before him stays within his swing (BTR_turns).
 *   The key down draws it back over his shoulder, and he walks at half his pace with it so; let go, he swings (a tap is both at once). While it is drawn back the shots that come near him go slower (TUNE.batSlow), so that
 *   one can be met.
 *   WHAT GOES (BTR_at: a fan of BTR.half to either side, BTR.reach long), each to where he aims, found as a throw finds its mark (BTR_mark, 23b-throw.js THR_best):
 *     a shot of theirs, a bolt, a bone, a ball of fire: back among them, TUNE.batBack; a keg, lit or not, bursts where it meets somebody; a rime crystal loses its head, and that freezes whoever it comes down among; the skull out of
 *     a heap of bones goes from one to the next of them, three in all; a slime, a bat, a spider, an imp, and whoever stands frozen, flies as if it were thrown; a bloater bursts there and not here.
 *   A PERSON it only turns round: once and a half about, and there it stands with its back to him, a Bulwark's shield and all (the act spun). A giant, a boss: a slap.
 *   Two runes. Full Swing: drawn back for BTR.full seconds (a glint runs up the blade) it sends a person flying too, up to a knight's weight. Fungo: with nothing there to strike he tosses an ember up and strikes that; it bursts
 *     where it lands.
 * BODIES. The Wanderer swings it as a bat, side on (a blow of the game's own, E.BLOWS BTR_bat); Codex shuts itself flat and swings itself, its mask looking on; Dan swats, the flat of one scythe. The word batting, 0 to 1 drawn
 * back, to 2 the swing, to 3 home.
 * IN A SHARED WORLD the host says what went (BTR_ball, BTR_keg, GRD_returns, of NET_MAKERS; the bodies by their acts); every copy swings by itself, and ends the shots within its reach.
 * TUNE: Physics & world, Arts you find. Private names start with BTR_. Its words are lines (28d-batter.lines.json: skill.batter.*).
 * ============================================================================= */
/** wind, swing, home: the parts of it (s); reach, half: the fan he strikes in, shots: how near a shot has to be; slow: how near him they go slower; full: how long drawn back is a full swing; walk: his pace meanwhile; most: how many of each go
 *  at once; mass: the heaviest that flies; man: the heaviest person that does, with Full Swing; ball: how fast a thing goes, far: how far at the most; finds: how far off its way it finds somebody (radians) */
const BTR = { wind: .14, swing: .11, home: .26, reach: 31, half: 1.15, shots: 40, slow: 92, full: .55, walk: .5, most: 3, mass: 2.05, man: 2.05, ball: 310, far: 170, finds: .3 };
/** may foe m go: small, no person (or solid ice, or, with Full Swing at its full, any that is not too heavy), and nothing else has it */
const BTR_goes = (h, m, full) => (m.build === 'rig' ? !!m.st.freeze || full : true) && !holdNot(m, h, { act: 'hurled', mass: m.build === 'rig' ? BTR.man : BTR.mass });
/** what is before hero h, facing a, in reach over low cover but never through rock (the turn, the rings and the blow all ask here): { shots, kegs, rimes, skulls: [[the dead one, the part]], foes, n: how many of them go } */
function BTR_at(h, a, full = false) {
  const on = (p, r = 5, R = BTR.reach) => { const dx = p.x - h.x, dy = p.y - h.y, d = Math.hypot(dx, dy); return d < R + r && (d < h.r + r + 4 || Math.abs(E.angDiff(a, Math.atan2(dy, dx))) < BTR.half) && HNA_clear(h, p); }, L0 = ED.L, by = (q, w) => (Math.hypot(q.x - h.x, q.y - h.y) - Math.hypot(w.x - h.x, w.y - h.y)), out = { shots: [], kegs: [], rimes: [], coals: [], skulls: [], foes: [], n: 0 };
  for (const p of ED.fx) if (p.kind === 'bolt' && p.team === 'foe' && !p.ended && (p.z || 0) < (h.z || 0) + (h.head || 26) + 10 && on(p, p.r || 3, BTR.shots)) out.shots.push(p);
  if (L0) for (const t of L0.things) if (!t.dead && !t.hidden && on(t, t.r || 6)) { if (t.kind === 'keg' && !t.heldBy && !t.MOV_fly) out.kegs.push(t); else if (t.kind === 'rime' && t.grow >= 1) out.rimes.push(t); else if (t.LIE_coals && t.LIE_coals.has(TRS_who(h))) out.coals.push(t); }
  for (const m of ED.corpses) if (m.lies && m.lies.parts && Math.hypot(m.x - h.x, m.y - h.y) < BTR.reach + 40) for (const p of m.lies.parts) if (p.kind === 'skull' && !p.gone && p.z < 12 && on(p, 3)) out.skulls.push([m, p]);
  for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && !m.untargetable && !(m.act && m.act.noHit) && (m.z || 0) < 30 && on(m, m.r)) out.foes.push(m);
  out.kegs.sort(by); out.foes.sort(by); out.skulls.sort((q, w) => by(q[1], w[1])); out.kegs.length = Math.min(out.kegs.length, 1); out.rimes.length = Math.min(out.rimes.length, 1); out.skulls.length = Math.min(out.skulls.length, BTR.most); out.n = out.shots.length + out.kegs.length + out.rimes.length + out.coals.length + out.skulls.length + out.foes.filter(m => BTR_goes(h, m, full)).length; return out;
}
/** where it goes: [x, y, the way there]: where he points it, or, with no way of his own to point (a thumb, a pad's left stick, the keys alone), the best there is that way to strike it at; not one of `not`, whom he is about to strike */
function BTR_mark(h, not = null) {
  const I = heroInput(h), points = h.bot || h.net || !I || I.aimSource === 'mouse' || (I.aimSource === 'pad' && I.padAim); let x = h.tx, y = h.ty;
  if (!points) { const S = MOV_stick(h), push = Math.hypot(S[0], S[1]) > .3, a = push ? Math.atan2(S[1], S[0]) : h.aim, t = THR_best(h, not, a, push ? .6 : 1.2, BTR.far); if (t) { x = t[0]; y = t[1]; } else { x = h.x + Math.cos(a) * BTR.far * .8; y = h.y + Math.sin(a) * BTR.far * .8; } }
  const a = Math.atan2(y - h.y, x - h.x), d = clamp(Math.hypot(x - h.x, y - h.y), 60, BTR.far); return [h.x + Math.cos(a) * d, h.y + Math.sin(a) * d, a];
}
/** the way hero h turns with mark m (BTR_mark): to it, but no farther round than that the nearest there is before him, the way he aims, that would go (or, where nothing would, whoever stands there) stays within his swing. (By a thumb or the keys alone the mark may lie so far to the side
 *  that he turned away from the keg at his feet, or from the shot on its way to him, and swung at nothing: one in five) */
function BTR_turns(h, m) {
  const T = BTR_at(h, h.aim), go = [...T.shots, ...T.kegs, ...T.rimes, ...T.coals, ...T.skulls.map(q => q[1]), ...T.foes.filter(f => BTR_goes(h, f, false))], all = go.length ? go : T.foes, far = q => Math.hypot(q.x - h.x, q.y - h.y); if (!all.length) return m[2];
  const near = all.reduce((a, q) => (far(q) < far(a) ? q : a)), b = Math.atan2(near.y - h.y, near.x - h.x), o = E.angDiff(b, m[2]), most = BTR.half * .8; return Math.abs(o) <= most ? m[2] : b + Math.sign(o) * most;
}
/** a thing struck from (x, y) along w finds its mark: whoever stands nearest to that line, within BTR.finds of it, in sight and not one of `had` (whom another of them is on its way to) -> [the way, how far], or null */
function BTR_finds(x, y, w, had) {
  let best = null, least = BTR.finds; const M = ED.L && ED.L.map; for (const m of ED.foes) { if (had.has(m) || !aimable(m)) continue; const dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy); if (d < 34 || d > BTR.far + 20) continue; const a = Math.atan2(dy, dx), o = Math.abs(E.angDiff(w, a)); if (o < least && (!M || M.los(x, y, m.x, m.y))) { least = o; best = [a, d, m]; } }
  if (best) had.add(best[2]); return best;
}
/** hero h has it drawn back now (on any copy: what his body is told) */
const BTR_cocked = h => h.rigState && h.rigState.batting > 0 && h.rigState.batting < 1.01 && h.alive;
/** how fast shot p of theirs goes, of its own speed: slower near one who has the blade drawn back (10-combat.js FX.bolt) */
function BTR_drag(p) { let k = 1; for (const h of ED.heroes) if (BTR_cocked(h)) { const d = Math.hypot(p.x - h.x, p.y - h.y); if (d < BTR.slow) k = Math.min(k, lerp(clamp(TUNE.batSlow, .05, 1), 1, clamp((d - BTR.slow * .75) / (BTR.slow * .25), 0, 1))); } return k; }

/* ---------- its bodies ---------- */
Object.assign(E.BLOWS, {
  // side on, the blade up behind his right shoulder in both hands and his chest turned from it; level through on a long step, the hips first; round and up behind the other shoulder
  BTR_bat: [
    [1, { h: [-.07, .02, .86], t: [.12, .04, 1.02], g: [.3], n: [.05, -.85], R: [-.16, .42, .42], L: [.12, -.42, .36], r: [-.34, .26, 0], l: [.36, .2, .02], b: [-.42, .3, .86], two: [1], st: [1, 1] }, E.ease.outQuad],
    [1.42, { h: [.05, 0, .8], t: [.2, 0, .1], g: [.05], n: [.12, -.1], R: [.72, .12, -.16], L: [.6, -.12, -.16], r: [-.32, .24, .05], l: [.46, .2, 0], b: [.5, .86, .06], two: [1], st: [1, 1] }, E.ease.inQuad, { b: [-.2, .97, .25], R: [.3, .62, .1] }],
    [2, { h: [.06, -.04, .82], t: [.14, -.02, -.85], g: [-.3], n: [.1, .55], R: [.5, -.5, .02], L: [.2, .5, .02], r: [-.3, .2, .1], l: [.46, .22, 0], b: [.2, -.97, .16], two: [1], st: [1, 1] }, E.ease.outQuad, { b: [.9, -.35, .08], R: [.78, -.2, -.1] }],
    [2.4, { h: [.04, -.05, .88], t: [-.02, -.02, -1.2], g: [-.35], n: [.05, .9], R: [.1, -.5, .42], L: [-.05, .45, .45], r: [-.24, .2, .12], l: [.42, .22, 0], b: [-.62, -.4, .68], two: [1], st: [1, 1] }, E.ease.outQuad, { b: [-.4, -.9, .3] }],
    [3, { h: [0, 0, .97], t: [.06, 0, -.2], g: [0], n: [.08, 0], R: [.42, .4, -.5], L: [.2, .5, -.4], r: [.2, .2, 0], l: [-.2, .2, 0], b: [.7, .4, .3], two: [0], st: [0, 1] }]]
});
E.MOVES.BTR_bat = Object.assign({}, E.MOVES.twohand, { name: 'BTR_bat' /* not words */, body: 'BTR_bat' /* not words */, wind: BTR.wind, active: BTR.swing, recover: BTR.home, hitAt: .2 });
/** the mask left where it was, looking on, while the folio, at `at` and turned by w, is swung about (z: how high the folio is) */
const BTR_looks = (at, w, z, f = -4, r = -5, up = 33) => { const c = Math.cos(w), s = Math.sin(w), x = f - at[0], y = r - at[1]; return [c * x + s * y - 1, -s * x + c * y, up - z - 13]; };
/** the Wanderer's blow at x of the word batting */
const BTR_poses = x => ({ attack: SKM_st(E.MOVES.BTR_bat, x <= 1 ? 'wind' : x <= 2 ? 'active' : 'recover', x <= 1 ? x : x <= 2 ? x - 1 : x - 2) });
def('moves', 'batting', { state: { batting: .9, ...BTR_poses(.9) }, secs: .3, gives: 'none', instead: ['hurt'], much: () => 1, rate: [22, 10], rank: 2.5, like: x => (x > 1 ? { attack: { spec: E.MOVES.slash, phase: x < 2 ? 'active' : 'recover', u: x % 1 } } : { pose: 'cast' }), gallery: t => { const u = t % 2.2; return u < .9 ? { batting: Math.max(.01, Math.min(1, u * 5)), ...BTR_poses(Math.min(1, u * 5)) } : u < 1.35 ? { batting: 1 + (u - .9) / .225, ...BTR_poses(1 + (u - .9) / .225) } : {}; },
  stage: { name: 'batter' /* not words */, depth: 1, act: 'BTR_bats' /* not words */, secs: 1.1, begin(h, L0) { if (MOV.off || !STB_open4(h, L0, 4, 40)) return false; h.aim = h.facing; const a = BTR_cast(h, Object.assign(skillCtx(h, 'batter', 2), { rank: 1 })); a.skill = 'batter'; a.slot = 2; a.BTR_show = true; if (h.act !== a) startAction(h, a); return true; } },
  // shut, on end like a paddle in its own two hands, and round it goes, all of it behind the flat of its cover; the mask stays where it was and watches
  codex(x, t, s, rig) { const k = (to, a, b, e) => lerp(a, b, e ? e(to) : to), w = clamp(x, 0, 1), q = clamp(x - 1, 0, 1), o = clamp(x - 2, 0, 1), th = q > 0 ? k(q, 2.1, -1.5, E.ease.inOut) : 2.1 * w, a = th - .35, at = [Math.cos(a) * 9 * w * (1 - .5 * o), Math.sin(a) * 9 * w * (1 - .5 * o)], z = 19 + .3 * Math.sin(rig.t * 9) * (q ? 0 : 1); return { quick: 6, z, at, turn: th, tilt: [.25 * Math.sin(q * Math.PI), .3 * w * (1 - q)], shut: .96, wide: .55, L: [at[0] * .55, 3 + at[1] * .55, 17], R: [at[0] * .55 - 1, 6 + at[1] * .55, 22], palm: [.4, .8, .2], gripL: 1, gripR: 1, quill: [-.7, .3, .6], nod: .1, look: -th * .5, mask: BTR_looks(at, th, z), halo: [0, 2 + 9 * q, 0], leaves: [2 + 6 * q, 2 + 9 * q, 1] }; },
  // one scythe back over its shoulder, its whole trunk after it, and the flat of it across at the height of a chest, the tail swung the other way
  dan(x, t, s, rig) { const w = clamp(x, 0, 1), q = clamp(x - 1, 0, 1), o = clamp(x - 2, 0, 1), e = E.ease.inOut(q); return { z: 12.6 - 1.6 * w * (1 - q) + .5 * Math.sin(q * Math.PI), at: [-1.5 * w * (1 - q) + 3 * Math.sin(q * Math.PI), 0], turn: .75 * w * (1 - e) - .7 * e * (1 - o), tilt: [.35 + .25 * Math.sin(q * Math.PI), .18 * w * (1 - e) - .2 * e * (1 - o)], armR: q > 0 ? [lerp(-4, 5, Math.min(1, e * 1.6)) - 3 * Math.max(0, e - .6), lerp(9, -6, e), lerp(5, -1.5, Math.min(1, e * 2)), lerp(62, 4, Math.min(1, e * 2)), lerp(74, -78, e)] : [-4 * w + 2 * (1 - w), 9, 5 * w - 3 * (1 - w), 62 * w, 74], armL: [3, 6, -2, 10, 30], nod: .1, look: -.5 * w * (1 - q), jaw: .2 + .7 * q * (1 - o), tail: [2 + 2 * q, -7 * w * (1 - e) + 8 * e * (1 - o), .4] }; } });
// turned about by it: once and a half round on its heels, and it stands there with its back to him, not knowing where he went
def('foeActs', 'spun', { rank: 2, noMind: true, update(dt, m, a) { m.vx *= .9; m.vy *= .9; if (a.t < .42) m.facing += dt * a.way * TAU * 1.5 / .42; return a.t < a.dur; }, wear: { rig: (m, u) => ({ hurt: u < .5, expr: 'wince', dizzy: u > .3 ? Math.max(.2, 1 - u) : 0 }) } });

/* ---------- what goes ---------- */
/** a skull on its way: end over end, its jaw open */
function BTR_skull(g, x, y, p, r) { const zm = r.view.zoom || 1, R = 3.1 * zm, a = p.t * 21, e = Math.cos(a) > 0 ? 1 : -1, b = E.tones('#e4dcc4'); px.disc(g, x, y, R, b.sh); px.disc(g, x - .3 * R, y - .3 * R, R * .8, b.base); px.disc(g, x - R * .35, y - R * .45, R * .3, b.hi); px.disc(g, x + e * R * .2, y + R * .1 * Math.sin(a), R * .3, '#1a1018'); px.disc(g, x + e * R * .8, y + R * .1 * Math.sin(a), R * .22, '#1a1018'); px.rect(g, x - R * .2 + e * R * .3, y + R * .7, R * .9, Math.max(1, R * .4), b.sh); }
/** the head of a crystal, turning */
function BTR_shard(g, x, y, p, r) { const zm = r.view.zoom || 1, a = p.t * 15, R = 5.4 * zm; px.glow(g, 1); for (let i = 0; i < 3; i++) { const w = a + i * TAU / 3, c = Math.cos(w), s = Math.sin(w); px.poly(g, [[x + c * R, y + s * R], [x - s * R * .34, y + c * R * .34], [x - c * R * .4, y - s * R * .4], [x + s * R * .34, y - c * R * .34]], i ? '#bfefff' : '#ffffff'); } px.disc(g, x, y, R * .3, '#ffffff'); }
/** the ember of Fungo */
function BTR_coal(g, x, y, p, r) { const zm = r.view.zoom || 1; px.glow(g, 1); r.glowDisc(g, x, y, 9 * zm, '#ff8a3a', .5); px.disc(g, x, y, 3.4 * zm, '#ff8a3a'); px.disc(g, x - .4 * zm, y - .4 * zm, 2.2 * zm, '#ffd36a'); px.disc(g, x - .6 * zm, y - .6 * zm, 1.1 * zm, '#fff8e0'); }
const BTR_KINDS = { skull: { el: 'phys', chain: 2, bounce: 2, r: 4.5, draw: BTR_skull, color: '#efe8d4' }, shard: { el: 'frost', r: 5, draw: BTR_shard, color: '#bfefff', light: 46 }, coal: { el: 'fire', r: 4.5, draw: BTR_coal, color: '#ff9a3a', light: 70 } };
/** a thing of BTR_KINDS struck off hero h's blade from (x, y, z) along a. One of NET_MAKERS (each copy flies its own; the host's strikes) */
let BTR_ball = (h, kind, x, y, z, a) => {
  const K = Object.hasOwn(BTR_KINDS, kind) ? BTR_KINDS[kind] : null; if (!h || !K) return; let n = 0;
  if (kind === 'skull') for (const m of ED.corpses) if (m.lies && m.lies.parts) { const p = m.lies.parts.find(q => q.kind === 'skull' && !q.gone && Math.hypot(q.x - x, q.y - y) < 9); if (p) { p.gone = true; m.lies.key = {}; break; } }
  const ends = p => { if (kind === 'skull') { P.bits(p.x, p.y, p.z, 9, ['#efe8d4', '#d8cfb4', '#a89c80']); sfxAt('hnd_bones', p, { vol: .7, pitch: 1.3 }); } else if (kind === 'coal') { if (ED.net !== 'client') FX.nova({ team: 'hero', src: h, x: p.x, y: p.y, r0: 5, r1: 36, dur: .24, el: 'fire', hit: heroHit(h, TUNE.batHit * .5, { el: 'fire', tags: ['aoe', 'fire'], skill: 'batter', kb: 150 }) }); P.fire(p.x, p.y, 6, 9, { size: 4, speed: 60 }); sfxAt('explode', p, { vol: .5, pitch: 1.2 }); } else BTR_ices(h, p.x, p.y); };
  FX.bolt({ team: 'hero', src: h, x, y, z: clamp(z, 9, 16), ang: a, speed: BTR.ball, life: .72, r: K.r, chain: K.chain || 0, bounce: K.bounce || 0, el: K.el, light: K.light || 0, look: { kind: 'bone' /* not words */, draw: K.draw, color: K.color, core: '#ffffff', trail: false }, tags: ['proj', 'bat'], hit: heroHit(h, TUNE.batHit, { el: K.el, tags: ['proj', 'bat'], skill: 'batter', kb: 185, extra: { stun: .7, up: 60 } }),
    onHit: p => { n++; P.impact(p.x, p.y, p.z, 9, '#fff2c4'); shake(1.6); game.freeze(.03); if (kind === 'skull') sfxAt('hnd_bat', p, { vol: .55, pitch: 1.3 + .15 * n }); }, onEnd: ends });
};
/** the head of a crystal comes down at (x, y): it bursts there as the whole of it would (46-mechanics-a.js: a crystal's own way of being struck, at another place) */
function BTR_ices(h, x, y) { P.bits(x, y, 8, 18, ['#ffffff', '#dff8ff', '#9fdfff', '#5aa8d8']); P.ring(x, y, 4, 60, '#bfefff', .45); sfxAt('freeze', { x, y }); const c = ED.net !== 'client' && ED.L && ED.L.things.find(t => t.kind === 'rime'); if (c) asWorld(() => Object.assign(Object.create(c), { x, y, grow: 1 }).onHit({ src: h })); }
/** keg k struck off hero h's blade to (x, y): flat and fast, and it bursts there or on whoever it meets, as one that he throws (24-moves.js MOV_flights). One of NET_MAKERS */
let BTR_keg = (h, k, x, y) => {
  if (!h || !k || k.dead || k.MOV_fly) return; const a = Math.atan2(y - h.y, x - h.x), d = Math.max(MOV_KEG.near + h.r + 6, Math.hypot(x - h.x, y - h.y)), x1 = h.x + Math.cos(a) * d, y1 = h.y + Math.sin(a) * d; k.heldBy = null; k.MOV_fly = k.MOV_thrown = k.hidden = true; k.solid = k.hittable = false;
  MOV.flying.push({ k, h, x0: k.x, y0: k.y, z0: 9, x1, y1, t: 0, T: clamp(Math.hypot(x1 - k.x, y1 - k.y) / 290, .18, .62), x: k.x, y: k.y, z: 9, lx: k.x, ly: k.y, spin: a });
};
/** what is seen and heard as the blade meets something at (x, y), k hard (0 to 1), a the way it goes. One of NET_MAKERS; his own copy's too, as late as the host says it */
let BTR_cracks = (h, x, y, a, k) => {
  if (!h) return; const z = 13 * MOV_tall(game.view); sfxAt('hnd_bat', h, { vol: .6 + .4 * k, pitch: 1.1 - .15 * k }); P.impact(x, y, z, 8 + 8 * k, '#fff2c4'); P.sparks(x, y, z, Math.round(6 + 10 * k), a, { color: '#ffe0a0', hot: '#ffffff' }); SKM_flare(x, y, z, 60, ART_PALE, .18, 1); shake(2 + 2.6 * k); game.freeze(.035 + .035 * k); h.rig.kick(2);
  FX.visual(.22, (r, u) => { const c = Math.cos(a), s = Math.sin(a); r.queue(x, y, 12, g => { px.glow(g, 1); for (const o of [-3, 0, 3]) { const f = 70 * u + (o ? 6 : 0), l = (o ? 14 : 26) * (1 - u), A = r.w(x + c * f - s * o, y + s * f + c * o, 12), B = r.w(x + c * (f + l) - s * o, y + s * (f + l) + c * o, 12); px.blend(g, .8 * (1 - u), 'add', () => px.line(g, A[0], A[1], B[0], B[1], '#fff3cc', o ? 1 : 2)); } }, { emissive: true }); });
};
const BTR_tell = (k, ...q) => { const f = () => (k === 'ball' ? BTR_ball(...q) : k === 'keg' ? BTR_keg(...q) : BTR_cracks(...q)); return ED.net === 'host' ? asWorld(f) : f(); };

/* ---------- the skill ---------- */
def('skills', 'batter', {
  name: TX('skill.batter.name'), kind: 'core', tags: ['melee', 'attack', 'aoe'], el: 'phys', cost: 6, cd: .6, unlock: 1, color: '#7a4a1e', noAuto: true, noRank: true, art: { lies: TX('art.lies.batter') }, stands: 'slime',
  runes: [{ id: 'full_swing', name: TX('skill.batter.rune.full_swing.name'), desc: TX('skill.batter.rune.full_swing.desc') }, { id: 'fungo', name: TX('skill.batter.rune.fungo.name'), desc: TX('skill.batter.rune.fungo.desc') }],
  desc: (rank, rune) => TX('skill.batter.desc', { dmg: SKM_pct(TUNE.batHit, rank) }) + (rune === 'full_swing' ? ' ' + TX('skill.batter.rune.full_swing.desc_short') : rune === 'fungo' ? ' ' + TX('skill.batter.rune.fungo.desc_short') : ''),
  icon: (g, x, y, s) => {   // the flat of a blade, and a skull leaving it with its jaw open
    const Q = SKM_P(x, y, s), W = Math.max(1, Math.round(s)), b = E.tones('#e4dcc4'); for (const [a, c, d, e] of [[5.4, 7.6, 8, 5.2], [6.8, 9.2, 9.2, 7], [7.6, 11, 10.2, 8.8]]) px.line(g, ...Q(a, c), ...Q(d, e), '#ffc46a', W);
    px.poly(g, [Q(1.2, 14.8), Q(3.4, 15.4), Q(8.4, 8.4), Q(9, 5.4), Q(6.6, 6.8)].map((p, i) => (i === 3 ? Q(7.8, 4.6) : p)), '#7f93ab'); px.poly(g, [Q(2.2, 14), Q(3.2, 14.6), Q(7.8, 8), Q(7.6, 5.4), Q(6.4, 7)], '#dce8f1'); px.line(g, ...Q(1, 12.8), ...Q(4.8, 15.4), '#e8b04e', W * 2);
    px.disc(g, ...Q(12, 4.4), 3.5 * s, b.sh); px.disc(g, ...Q(11.7, 4), 2.9 * s, b.base); px.disc(g, ...Q(10.8, 4.6), .9 * s, '#1a1018'); px.disc(g, ...Q(13.2, 4.2), .9 * s, '#1a1018'); px.rect(g, ...Q(10.8, 7), 2.6 * s, 1.1 * s, b.sh); px.poly(g, [Q(9, 1), Q(9.4, 2.6), Q(8, 3.4), Q(9.2, 4)], '#fff3cc'); },
  cast(h, ctx) { if (MOV.off) return null; MOV.applied = true; return BTR_cast(h, ctx); }
});
/** the action. st: 'back' (drawn back, as long as the key is down), 'swing', 'home' */
function BTR_cast(h, ctx) {
  const fullest = ctx.rune === 'full_swing', fungo = ctx.rune === 'fungo'; let st = 'back', q = 0, held = 0, glint = false, struck = false, aims = null; const to = s => { st = s; q = 0; };
  const act = SKM_act(h, { name: 'BTR_bats' /* not words */, hold: true, moveK: BTR.walk, face: h.aim, rig: {}, aims: () => { const m = aims || BTR_mark(h); return [m[0], m[1]]; }, use: () => null,
    update(dt) {
      this.t += dt; q += dt; if (st === 'back') {
        held += dt; const m = BTR_mark(h, BTR_first(h)); this.mark = m; h.facing = E.approachAng(h.facing, BTR_turns(h, m), dt * 14); this.face = h.facing; const u = Math.min(1, q / BTR.wind), w = u < 1 ? u : .97 + .03 * Math.sin(q * 9); this.rig = this.looks(Math.max(.01, w));
        if (!glint && held >= BTR.full) { glint = true; const p = h.rig.tip(); P.glints(p[0], p[1], p[2], 5, ART_PALE, 5); sfxAt('hnd_blades', h, { vol: .3, pitch: 1.6 }); if (fullest) P.ring(h.x, h.y, 4, 22, ART_LIGHT, .25); }
        if (this.BTR_show && held > .3) this.release = true; if (!this.release || q < BTR.wind) return true;
        aims = m; this.hold = false; this.moveK = .15; to('swing'); sfxAt('hnd_whoosh', h, { vol: .8, pitch: h.character === 'dan' ? .75 : 1.05 }); h.vx += Math.cos(h.facing) * 70; h.vy += Math.sin(h.facing) * 70; if (!(h.rig instanceof E.Humanoid)) BTR_swoosh(h);
      }
      if (st === 'swing') { const u = Math.min(1, q / BTR.swing); this.rig = this.looks(1 + Math.max(.01, u)); if (!struck && u >= .3) { struck = true; this.strikes(aims, held >= BTR.full && fullest); } if (u < 1) return true; to('home'); }
      const u = Math.min(1, q / BTR.home); this.rig = this.looks(2 + Math.max(.01, u) * .99); this.free = u > .35; return u < 1;
    },
    looks: x => Object.assign({ batting: x, expr: x > 1 ? 'shout' : 'angry' }, h.rig instanceof E.Humanoid ? BTR_poses(x) : null),
    /** the blade comes round: whatever is there goes to where he aims, side by side where there are several */
    strikes(at, full) {
      const T = BTR_at(h, h.facing, full), a = at[2], fan = [0, -.17, .17, -.32, .32, -.46, .46]; let n = 0, hard = 0; if (ED.net === 'client') { for (const p of T.shots) { p.ended = true; p.t = 99; } return; }   // (the host says what goes)
      const had = new Set(T.foes), way = (x, y) => { const w = a + fan[n++ % fan.length], f = BTR_finds(x, y, w, had); return f || [w, Math.hypot(at[0] - x, at[1] - y)]; }, crack = (x, y, k) => { hard = Math.max(hard, k); BTR_tell('cracks', h, x, y, a, k); };
      for (const p of T.shots) { p.ended = true; p.t = 99; const [w] = way(p.x, p.y); GRD_return(h, p.x, p.y, clamp(p.z, 8, 16), w, p.el, p.look, p.r, TUNE.batBack); crack(p.x, p.y, .8); if (p.src && p.src.alive) handsEvent('parried', { m: p.src, by: h, what: 'bolt' }); }
      for (const k of T.kegs) { const [w, d] = way(k.x, k.y); BTR_tell('keg', h, k, k.x + Math.cos(w) * d, k.y + Math.sin(w) * d); crack(k.x, k.y, 1); handsEvent('hurled', { thing: k, by: h, how: 'bat', ang: w }); }
      for (const c of T.rimes) { c.grow = 0; c.hittable = c.solid = false; P.bits(c.x, c.y, 10, 12, ['#ffffff', '#dff8ff', '#9fdfff']); const [w] = way(c.x, c.y); BTR_tell('ball', h, 'shard', c.x, c.y, 14, w); crack(c.x, c.y, .9); handsEvent('hurled', { thing: c, by: h, how: 'bat', ang: w }); }
      for (const c of T.coals) { c.LIE_coals.delete(TRS_who(h)); const [w] = way(c.x, c.y); BTR_tell('ball', h, 'coal', c.x, c.y, 18, w); crack(c.x, c.y, .8); }   // (the King's last ember, 48e-arts-lie.js)
      for (const [, p] of T.skulls) { const x = p.x, y = p.y, [w] = way(x, y); BTR_tell('ball', h, 'skull', x, y, 11, w); crack(x, y, .7); }
      let men = 0; for (const m of T.foes) {
        const big = m.boss || m.arch.bossBody || (m.mass || 1) >= 3; if (BTR_goes(h, m, full)) { if (n > 8) continue; const [w, d] = way(m.x, m.y), x = m.x + Math.cos(w) * d, y = m.y + Math.sin(w) * d, burst = (m.arch.tags || []).includes('volatile'), own = burst ? 9 : 0; dealDamage(m, Object.assign(SKM_hit(ctx, m, TUNE.batHit * .4, { kb: 0, ang: w, nojug: true, lift: false }), { leaves: 1 })); crack(m.x, m.y, 1); if (!m.alive) continue; if (THR_fling(h, m, { to: [x, y], up: 58, hits: burst ? { wall: { own }, foe: { own }, floor: { own }, thing: { own } } : null })) handsEvent('hurled', { m, by: h, how: 'bat', ang: w }); continue; }   // (leaves: it is dead there and not here: a bloater near its end burst in his face)
        if (men++ > 5) continue; const w = Math.atan2(m.y - h.y, m.x - h.x); dealDamage(m, SKM_hit(ctx, m, .35, { kb: big ? 20 : 60, ang: w, nojug: true, lift: false })); SKM_impact(m, w, 1.1, 'phys', 'hit'); if (m.alive && !big && m.build === 'rig' && !(m.act && m.act.rank >= 2)) foeAct(m, { name: 'spun' /* not words */, dur: .62, way: men & 1 ? 1 : -1 }); if (hard < .5) crack(lerp(h.x, m.x, .7), lerp(h.y, m.y, .7), .35);
      }
      if (!n && !men && fungo) { const x = h.x + Math.cos(a) * 12, y = h.y + Math.sin(a) * 12, [w] = way(x, y); BTR_tell('ball', h, 'coal', x, y, 14, w); crack(x, y, .8); }
    } });
  sfxAt('hnd_grip', h, { vol: .7 }); return act;
}
/** the first thing before him that would go (so that he does not aim it at itself) */
function BTR_first(h) { const T = BTR_at(h, h.facing); return T.foes.find(m => BTR_goes(h, m, false)) || null; }
/** a white arc after what Codex and Dan swing, at the height they swing it (the Wanderer's blade leaves its own) */
function BTR_swoosh(h) {
  const a = h.facing, z = (h.head || 30) * .5; FX.visual(.2, (r, u) => {
    const k = Math.min(1, u * 1.9), q = 1 - u, end = a + 1.5 - 3 * k, from = Math.min(a + 1.5, end + 1.9 * q + .15), n = 9, band = (R0, R1) => { const out = [], back = []; for (let i = 0; i <= n; i++) { const w = lerp(end, from, i / n), t = 1 - i / n * .75, c = Math.cos(w), s = Math.sin(w), Z = z * MOV_tall(r.view); out.push(r.w(h.x + c * R1, h.y + s * R1, Z)); back.push(r.w(h.x + c * lerp(R1, R0, t), h.y + s * lerp(R1, R0, t), Z)); } return out.concat(back.reverse()); };
    r.queue(h.x + Math.cos(end) * 20, h.y + Math.sin(end) * 20, z, g => { px.glow(g, 1); px.blend(g, .75 * q, 'normal', () => { px.poly(g, band(15, 27), '#ffffff'); px.poly(g, band(22, 27), ART_PALE); }); }, { emissive: true, bias: .3 });
  });
}
// the player who has it drawn back sees what would go, and where: a ring under each, a line of dots to the mark or the first high wall in its way (at the height of HNA_clear)
BUS.on('draw', ({ r }) => { if (MOV.off || UI_bare()) return; for (const h of viewHeroes(r)) {
  const A = h && h.act; if (!A || A.name !== 'BTR_bats' /* not words */ || !A.hold || !A.mark || h.dead || (h.bot && !h.bot.manual) || h.net) continue; const full = A.t >= BTR.full && h.skills.batter && h.skills.batter.rune === 'full_swing', T = BTR_at(h, h.facing, full), at = A.mark, p = game.reduceMotion ? 1 : 1 + .1 * Math.sin(game.time * 9), ring = (x, y, R) => { r.groundRing(x, y, R * p, '#ffd36a', .9); r.groundRing(x, y, (R - 2) * p, '#ffd36a', .4); };
  if (!T.n) continue; r.decal(() => { for (const q of T.kegs.concat(T.rimes, T.coals, T.foes.filter(m => BTR_goes(h, m, full)))) ring(q.x, q.y, (q.r || 5) + 4); for (const [, q] of T.skulls) ring(q.x, q.y, 6); for (const q of T.shots) ring(q.x, q.y, 6);
    const end = ED.L.map.ray({ x: h.x, y: h.y, z: 14 }, { x: at[0], y: at[1], z: 14 }), d = Math.hypot(end.x - h.x, end.y - h.y), c = Math.cos(at[2]), s = Math.sin(at[2]); for (let k = 26 + (game.time * 40) % 10; k < d - 6; k += 10) r.groundDisc(h.x + c * k, h.y + s * k, 1.6, '#ffd36a', .7); if (end.clear) ring(at[0], at[1], 8); }, { emissive: .6 });
} });
/** a show's autopilot strikes back a shot it sees coming, or whatever small or loose thing is before it with a pack beyond (93-autopilot.js); the plain one never has it */
def('shows', 'batter', { step(h, I, B, dt) {
  const i = h.slots.indexOf('batter'); if (i < 0 || !ART_knows(h, 'batter') || MOV.off) return false; const A = h.act && h.act.name === 'BTR_bats' /* not words */ ? h.act : null;
  if (A) { if (!A.hold) return false; const near = ED.fx.some(p => p.kind === 'bolt' && p.team === 'foe' && Math.hypot(p.x - h.x, p.y - h.y) < 30); B.BTR_t = (B.BTR_t || 0) + dt; I.aimAt = B.BTR_at || [h.x + Math.cos(h.facing) * 90, h.y + Math.sin(h.facing) * 90]; I._d[SLOT_ACTS[i]] = !(near || B.BTR_t > .5); return true; }
  if (h.act || h.cds.batter > 0 || h.ember < 12) return false; const shot = ED.fx.find(p => { if (p.kind !== 'bolt' || p.team !== 'foe') return false; const dx = h.x - p.x, dy = h.y - p.y, d = Math.hypot(dx, dy), v = Math.hypot(p.vx, p.vy) || 1; return d < 75 && d > 34 && (dx * p.vx + dy * p.vy) / (d * v) > .93; });
  let at = shot && shot.src ? [shot.src.x, shot.src.y] : null; if (!at) { const m = THR_best(h, null, h.aim, Math.PI, BTR.far); if (!m) return false; const a = Math.atan2(m[1] - h.y, m[0] - h.x), T = BTR_at(h, a); if (Math.hypot(m[0] - h.x, m[1] - h.y) < 55 || !(T.kegs.length + T.rimes.length + T.skulls.length + T.foes.filter(q => BTR_goes(h, q, false)).length)) return false; at = m; }
  B.BTR_at = at; B.BTR_t = shot ? 0 : .3; I.aimAt = at; h.aim = Math.atan2(at[1] - h.y, at[0] - h.x); I.press(SLOT_ACTS[i]); I._d[SLOT_ACTS[i]] = true; botDid('batter' /* not words */); return true;
} });
netFile({ makers: { BTR_ball: [() => BTR_ball, f => { BTR_ball = f; }], BTR_keg: [() => BTR_keg, f => { BTR_keg = f; }], BTR_cracks: [() => BTR_cracks, f => { BTR_cracks = f; }] } });
/* a handle for tests and tools */
window.__edBatter = { BTR, at: BTR_at, mark: BTR_mark, goes: BTR_goes, drag: BTR_drag };
