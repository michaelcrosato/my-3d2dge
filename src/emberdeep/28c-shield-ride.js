/* =============================================================================
 * SHIELD RIDE, an art (28a-arts.js: its tome lies in the ice of the sixth depth). A leap, his shield of ember (28b-guard.js) under his feet, and down whatever is before him, side on.
 *   HE STEERS BY LEANING: the stick says which way, and he comes round to it on an arc (SRD.turn); held against his way he digs its edge in. The mouse has no say in it.
 *   HOW FAR: on stone it throws sparks and dies out after TUNE.boardFar, a room's length; on ice, over water, deep water too, and down a gust twice as far (SRD_slick). Where it dies out on deep water he swims.
 *   WHAT IS IN ITS WAY: whoever weighs less than SRD.big is bowled over (TUNE.boardHit), each once, and thrown to his own side; a pot, a crate, a keg goes as under any blow. Whoever stands beside his way, within SRD.cut of it, gets a
 *     blow in passing (TUNE.boardCut). A Brute, a boss, a wall met squarely and a pillar buck him off: over he goes and is on his feet (SRD.buck); along a wall met at a slant he goes on, scraping.
 *   OVER A GAP: at the rim of a drop, of lava, or of a hole he flies off it, and comes down on the other side if there is floor that bears him no farther than SRD.gap ahead (seven tiles: a roll is good for four). If there
 *     is none he stamps it down and stands at the brink, and the shield goes over alone. It never ends in the void by itself. A roll or another skill pressed on the way over waits till he is down; his attack is the plunge from there.
 *   OFF IT: his attack pressed is a spring off it, high, and the blow that follows is the plunge (24b-step-and-blade.js STB_dive) at where he aims (a press that is one of a run of them does nothing: whoever hammers it stays on); any other skill goes off out of it, a roll is a roll. It waits for a press
 *     and never for a key kept down, for it carries him off.
 *   Two runes. Runaway: the shield does not go out when he leaves it but runs on alone, through whoever is there, and comes back to him. Ricochet: walls do not stop it: it comes off them as a ball does, and no slower, nor any faster (it dies out as ever; the stick that still points at the wall says nothing then, until it is let go or turned).
 * BODIES. The Wanderer wears the engine's word board (section 30), the shield under his feet. Codex lies flat on its own back board, shut, its mask on top and its quill for a rudder; Dan stands on the flats of his scythes. The
 * words: board, boardLean, boardLow; the shield's own flight is a picture of the world's (SRD_loose, one of NET_MAKERS).
 * TUNE: Physics & world, Arts you find. Private names start with SRD_. Its words are lines (28c-shield-ride.lines.json: skill.shieldride.*).
 * ============================================================================= */
/** hop: the leap onto it (s); v0: how fast it sets off, slow: at what speed it is over; turn: radians a second at full lean; brake: how many times harder an edge dug in bites; gap: how far it flies at the most, air: how fast; big: from so heavy a
 *  one he is thrown off; wide, near: how far to either side and ahead it bowls over; cut: how far to the side his blade reaches, swing: how long that takes; buck: how long he is in the air off a wall; off: how long he takes to stand; spring: the
 *  leap off it; run: an attack pressed sooner than that after the one before (or in his first quarter of a second) is one of a run of them, and he stays on */
const SRD = { hop: .18, v0: 290, slow: 105, turn: 3.2, brake: 3, gap: 112, air: 250, big: 2.5, wide: 7, near: 9, cut: 30, swing: .24, buck: .4, off: .2, spring: .17, look: 13, run: .4 };
/** does the shield run easily at (x, y), going (c, s): on ice, on water, or with the wind behind it */
const SRD_slick = (L0, x, y, c, s) => { const t = L0.map.floorAt(x, y); if (t === 'ice' || t === 'water' || MOV_deep(L0, x, y)) return true; const w = REG.mechanics.gale.wind(L0, x, y); return !!w && w[0] * c + w[1] * s > .25; };
/** does the shield run at (x, y): on floor that bears him, or on deep water */
const SRD_bears = (L0, x, y) => botWalkable(L0, x, y) || MOV_deep(L0, x, y);
/** does the floor give way within a of (x, y), going (c, s), before there is a wall */
function SRD_rim(L0, x, y, c, s, a) { for (let d = 3; ; d = Math.min(a, d + 4)) { const X = x + c * d, Y = y + s * d; if (L0.map.solidAt(X, Y)) return false; if (!SRD_bears(L0, X, Y)) return true; if (d >= a) return false; } }
/** the floor on the other side of what gives way before hero h, going (c, s): how far off it is, or 0: nowhere within its reach */
function SRD_over(h, c, s) {
  const L0 = ED.L, M = L0.map; for (let d = 8; d <= SRD.gap; d += 4) { const x = h.x + c * d, y = h.y + s * d; if (M.heightAt(x, y) > 12) return 0; if (d > SRD.look && STB_floor(h, x, y) && botWalkable(L0, x + c * 7, y + s * 7) && !M.solidAt(x + c * 7, y + s * 7)) return Math.min(SRD.gap, d + 3); } return 0;
}

/* ---------- the bodies of their own (the engine's word board; the sheet's and the reel's state) ---------- */
def('moves', 'board', { state: { board: true, off: 'GRD_shield' /* not words */, vx: 180 }, vs: { vx: 180 }, secs: .3, gives: 'none', instead: ['attack', 'hurt', 'dash'], much: () => 1, rate: [20, 11], rank: 2.7, like: { pose: 'crouch' }, gallery: t => ({ board: true, off: 'GRD_shield' /* not words */, vx: 200, boardLean: .9 * Math.sin(t * 1.6), boardLow: .4 }),
  stage: { name: 'shieldride' /* not words */, depth: 1, act: 'SRD_ride' /* not words */, secs: 1.8, begin(h, L0) { if (MOV.off || !STB_open4(h, L0, 8, 90)) return false; h.aim = h.facing; startAction(h, SRD_cast(h, Object.assign(skillCtx(h, 'shieldride', 2), { rank: 1 }))); return true; } },
  // the book is its own board: shut, flat on its back an inch off the floor, its mask riding on it with the halo for a wind-blown hat, the quill a rudder behind
  codex(x, t, s, rig) { const l = clamp(+s.boardLean || 0, -1, 1), air = s.air ? 1 : 0, n = Math.sin(rig.t * 23) * (air ? 0 : 1), cut = +s.boardCut || 0, z = 4.6 + .35 * n + 2 * air; return { quick: 4, z, at: [1, 0], tilt: [-1.48 - .22 * air, .5 * l], shut: 1, wide: .5, mask: [12.5 - 1.5 * air, 1.2 * l, -12 + 2 * air], nod: 1.2, cock: .3 * l, L: [1, 12, 13 - 4 * l + 5 * air], R: cut ? [6 * cut, 13, 12] : [-9, 5, 6 + 3 * air], palm: [0, -1, .2], gripL: 0, quill: cut ? [.6, .8, .1] : [-.85, .15, -.35], halo: [1.5, 7, -.6], leaves: [-2, 7, 2], bound: 1 }; },
  // on the flats of its scythes, a foot on each, like a man on two runners, its tail out behind for a helm
  dan(x, t, s, rig) { const l = clamp(+s.boardLean || 0, -1, 1), air = s.air ? 1 : 0, n = Math.sin(rig.t * 21) * (air ? 0 : 1); return { z: 9.4 + .4 * n + 2 * air, tilt: [1.25 - .25 * air, .42 * l], hands: [5.5, 4.2, 1.3, -4, 6], feet: [1.5, 4, 1.4 + .6 * air], knees: [1, .4, .3], heel: 12, nod: -.7, look: .3 * l, jaw: .25 + .4 * air, tail: [5, -6 * l, .5] }; } });

/* ---------- what is seen of it ---------- */
/** the way the shield has run under hero h: on stone a line of embers that dies out, on ice and water white; it follows him for as long as he rides */
function SRD_trail(h) {
  const way = []; let on = true;
  FX.visual(9, (r, u, f) => { if (way.length < 2) return; r.decal(() => { const g = r.tgt; for (let i = 1; i < way.length; i++) { const [x0, y0, , t0] = way[i - 1], [x1, y1, wet] = way[i], al = 1 - (f.t - t0) / (wet ? 1.1 : .7); if (al <= 0 || !r.visible(x1, y1, 0)) continue; const l = Math.hypot(x1 - x0, y1 - y0) || 1; if (l > 30) continue; const nx = -(y1 - y0) / l, ny = (x1 - x0) / l; for (const k of wet ? [-3.4, 3.4] : [-1.6, 1.8]) px.blend(g, al * (wet ? .7 : .9), wet ? 'normal' : 'add', () => px.line(g, ...r.w(x0 + nx * k, y0 + ny * k, 0), ...r.w(x1 + nx * k, y1 + ny * k, 0), wet ? '#eaf8ff' : al > .7 ? '#ffb04a' : '#b8441a')); } }, { emissive: .7 }); },
    f => { const q = way[way.length - 1]; if (!on) { if (!q || f.t > q[3] + 1.2) f.t = 99; return; } if (!(h.alive && h.rigState && h.rigState.board)) { on = f.t < .1; return; } if (h.z > 3) { if (q && q[0] < 1e8) way.push([1e9, 0, false, f.t]); return; } if (!q || Math.hypot(h.x - q[0], h.y - q[1]) > 4) way.push([h.x, h.y, SRD_slick(ED.L, h.x, h.y, 0, 0), f.t]); });   // (it goes by what his body is told, so another device's player leaves one too)
}
/** what a step of it throws up under hero h, going a at v: sparks off stone, spray off ice and water. For looks alone */
function SRD_spray(h, a, v, lean, wet, deep, dt) {
  const c = Math.cos(a), s = Math.sin(a), n = dt * v * (wet ? .26 : .4), side = Math.sign(lean) || (Math.random() < .5 ? 1 : -1); TRS_quiet(() => { for (let i = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); i > 0; i--) { const o = (Math.random() - .5) * 6 + side * 3, x = h.x - c * 5 - s * o, y = h.y - s * 5 + c * o, w = (70 + 60 * Math.random()) * (.5 + .7 * Math.abs(lean));
    if (wet) P.add({ kind: 'dust', x, y, z: 1, vx: -c * 40 - s * side * w, vy: -s * 40 + c * side * w, vz: (deep ? 60 : 34) + Math.random() * 40, g: 190, drag: 1.6, max: .42, size: 1 + Math.random() * .8, color: Math.random() < .5 ? '#ffffff' : deep ? '#9fd8f4' : '#cfeeff' });
    else P.add({ kind: 'spark', x, y, z: 1.5, vx: -c * (90 + 120 * Math.random()) - s * side * w, vy: -s * (90 + 120 * Math.random()) + c * side * w, vz: 50 + 110 * Math.random(), g: 420, drag: 1.2, max: .22 + .26 * Math.random(), color: '#ff9a3a', hot: '#ffe6a0' }); } });
}
/** the shield alone (Runaway), from (x, y) along a: through whoever is there, TUNE.boardHit each, once out and once back, and into hero h's hand. One of NET_MAKERS */
let SRD_loose = (h, x, y, a, from) => {
  if (!h) return; const f = { x, y, v: 330, t: 0, back: false, out: new Set(), home: new Set(), spin: 0, a }, ctx = skillCtx(h, 'shieldride', Math.max(0, h.slots.indexOf('shieldride'))); sfxAt('hnd_whoosh', { x, y }, { pitch: 1.2 });
  addFx({ kind: 'SRD_loose' /* not words */, team: 'hero', src: h, x, y, z: 3, get px() { return f.x; }, update(dt) {
    f.t += dt; f.spin += dt * 16; const M = ED.L && ED.L.map; if (!M || !h.alive || f.t > 3) return false; if (!f.back) { f.v -= 330 * dt; if (f.v < 60 || M.solidAt(f.x + Math.cos(f.a) * 8, f.y + Math.sin(f.a) * 8)) { f.back = true; f.v = Math.max(120, f.v); sfxAt('hnd_blade_shield', f, { vol: .5, pitch: 1.2 }); } } else { f.v = Math.min(420, f.v + 700 * dt); f.a = Math.atan2(h.y - f.y, h.x - f.x); }
    f.x += Math.cos(f.a) * f.v * dt; f.y += Math.sin(f.a) * f.v * dt; this.x = f.x; this.y = f.y; if (sfxRun(f, 'hnd_slide', f.v * dt, 50, .6, f)) P.sparks(f.x, f.y, 2, 3, f.a + Math.PI, { color: '#ffb04a', hot: '#fff3cc' });
    const set = f.back ? f.home : f.out; eachEnemy('hero', f.x, f.y, 9, u => { if (set.has(u) || (u.z || 0) > 14) return; set.add(u); const k = Math.sign(-Math.sin(f.a) * (u.x - f.x) + Math.cos(f.a) * (u.y - f.y)) || 1, q = SKM_hit(ctx, u, TUNE.boardHit, { kb: 200, up: 80, ang: f.a + k * .8, nojug: true, lift: false }); q.fells = true; dealDamage(u, q); SKM_impact(u, f.a, 1.3, 'phys', 'skmBowl'); });
    if (f.back && Math.hypot(h.x - f.x, h.y - f.y) < 11) { sfxAt('hnd_grip', h, { pitch: 1.1 }); P.ring(h.x, h.y, 4, 18, ART_LIGHT, .25); P.glints(h.x, h.y, 14, 4, ART_PALE, 7); return false; } return true;
  }, draw(r) { SRD_draws(r, f.x, f.y, 2.5, f.spin); } });
};
/** the shield lying on the floor at (x, y), as large as the one on his arm, turned by q */
function SRD_draws(r, x, y, z, q, k = 1) {
  if (!r.visible(x, y, 0, 20, 20, 20)) return; const rim = E.tones('#d8a45a'), at = (R, up) => R.map(([a, b]) => r.w(x + (a * Math.cos(q) - b * Math.sin(q)) * k, y + (a * Math.sin(q) + b * Math.cos(q)) * k, z + up)); r.shadow(x, y, 6 * k, .4); L.add(x, y, 8, 40, .6 * k, { color: ART_LIGHT });
  r.queue(x, y, z, g => { px.poly(g, at(GRD_RIM, -.7), rim.deep); px.poly(g, at(GRD_RIM, .5), rim.base); px.poly(g, at(GRD_FIELD, .7), '#2a141e'); px.glow(g, 1); px.poly(g, at(GRD_SUN, .8), '#e8752a'); const [a, b] = r.w(x, y, z + 1); px.disc(g, a, b, 1.3 * k * (r.view.zoom || 1), '#ffe6a0'); px.glow(g, 0); }, { bias: .2 });
}

/* ---------- the skill ---------- */
def('skills', 'shieldride', {
  name: TX('skill.shieldride.name'), kind: 'mobility', tags: ['melee', 'attack', 'aoe', 'movement'], el: 'phys', cost: 14, cd: 5, unlock: 1, color: '#7a4a1e', noAuto: true, noRank: true, art: { lies: TX('art.lies.shieldride'), waits: true }, stands: 'husk',
  runes: [{ id: 'runaway', name: TX('skill.shieldride.rune.runaway.name'), desc: TX('skill.shieldride.rune.runaway.desc') }, { id: 'ricochet', name: TX('skill.shieldride.rune.ricochet.name'), desc: TX('skill.shieldride.rune.ricochet.desc') }],
  desc: (rank, rune) => TX('skill.shieldride.desc', { dmg: SKM_pct(TUNE.boardHit, rank), cut: SKM_pct(TUNE.boardCut, rank), tiles: SRD.gap / T16 }) + (rune === 'runaway' ? ' ' + TX('skill.shieldride.rune.runaway.desc_short') : rune === 'ricochet' ? ' ' + TX('skill.shieldride.rune.ricochet.desc_short') : ''),
  icon: (g, x, y, s) => {   // somebody standing side on upon the shield, arms out, and what it throws up behind
    const Q = SKM_P(x, y, s), W = Math.max(1, Math.round(s)), t = E.tones('#2f8f86'), b = '#3b3552', k = '#f1c7a0', o = E.tones('#d8a45a'); for (const [a, c, d, e, f] of [[1, 14.6, 4.6, 12.6, '#ffb04a'], [.6, 12.2, 3.6, 11.4, '#ffd36a'], [2.4, 15.4, 5.4, 13.8, '#fff3cc']]) px.line(g, ...Q(a, c), ...Q(d, e), f, W);
    px.poly(g, [Q(4, 12.6), Q(6, 11.4), Q(13, 11.8), Q(15.4, 13), Q(13, 14.4), Q(6.4, 14)], o.deep); px.poly(g, [Q(4.6, 12.4), Q(6.4, 11.5), Q(12.8, 11.9), Q(14.4, 12.8), Q(12.6, 13.4), Q(6.6, 13.2)], o.base); px.rect(g, ...Q(9, 12), 2 * s, s, '#ff9a3a');
    px.line(g, ...Q(7, 11.8), ...Q(8.4, 9), b, W * 2); px.line(g, ...Q(12, 12), ...Q(9.8, 9), b, W * 2); px.poly(g, [Q(7.4, 9.6), Q(8.2, 5.6), Q(11, 5.4), Q(10.8, 9.6)], t.base); px.line(g, ...Q(8.6, 6.4), ...Q(4, 5), t.lt, W); px.line(g, ...Q(10.6, 6.2), ...Q(14.4, 4.4), t.lt, W); px.line(g, ...Q(14.2, 4.6), ...Q(15.6, 1.4), '#e8f0f8', W); px.disc(g, ...Q(9.8, 3.8), 1.7 * s, k); px.rect(g, ...Q(8.2, 1.9), 3 * s, 1.4 * s, '#2e2230'); },
  bot: { ready: h => !ED.foes.some(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 26) },
  cast(h, ctx) { if (ctx.held || MOV.off) return null; MOV.applied = true; return SRD_cast(h, ctx); }
});
/** the action. st: 'hop' (onto it), 'ride', 'fly' (over a gap), 'spring' (off it, into a plunge), 'buck' (thrown off), 'off' (he stands again) */
function SRD_cast(h, ctx) {
  const loose = ctx.rune === 'runaway', bounces = ctx.rune === 'ricochet', met = new Set(), cut = new Set(), far = Math.max(20, TUNE.boardFar), drag = (SRD.v0 * SRD.v0 - SRD.slow * SRD.slow) / (2 * far);
  let st = 'hop', q = 0, ang = h.aim, v = 0, lean = 0, deaf = null, gone = 0, lx = h.x, ly = h.y, want = 0, fly = null, slash = null, turned = -9, left = false, scrape = 0, buck = 0, dives = false, hitAt = -.15; h.facing = ang; const to = s => { st = s; q = 0; };
  const hit = (u, k, o) => SKM_hit(ctx, u, k, Object.assign({ nojug: true, lift: false }, o));
  const act = SKM_act(h, { name: 'SRD_ride' /* not words */, moveK: 0, face: ang, slots: true, through: true, quiet: true, interrupt: false, dives: () => st === 'spring' || dives || (!!h.net && ED.net === 'host'), rig: {},   // (another device's player: his own copy says when, 98-net.js)
    /** on the shield the floor's own does not reach him */
    takes: (x, amt) => ((st === 'ride' || st === 'fly' || st === 'hop') && MON_tag(x, 'floor', 'area') ? 0 : amt),
    update(dt) {
      this.t += dt; q += dt; if (h.slotQ && (st === 'ride' || st === 'fly' || st === 'off' || (st === 'hop' && q > .1))) this.pressed(h.slotQ); if (h.act !== this) return true;
      if (st === 'hop') return this.hops(dt); if (st === 'ride') return this.rides(dt); if (st === 'fly') return this.flies(dt); if (st === 'spring') return this.springs(dt); if (st === 'buck') return this.bucked(dt);
      const k = Math.exp(-9 * dt); h.vx *= k; h.vy *= k; this.z = undefined; this.rig = {}; this.free = true; return q < SRD.off;
    },
    hops(dt) {
      const u = Math.min(1, q / SRD.hop), c = Math.cos(ang), s = Math.sin(ang); if (q < .05) { ang = h.facing = E.approachAng(h.facing, h.aim, dt * 24); } this.face = ang; this.z = 10 * Math.sin(Math.PI * Math.min(1, u * .92 + .08)); this.rig = { board: true, air: true, off: 'GRD_shield' /* not words */ }; STB_go(h, c, s, this.runs(c, s, lerp(150, SRD.v0, u) * dt), dt); this.placed = MOV_deep(ED.L, h.x, h.y);
      if (u < 1) return true; this.z = 0; v = SRD.v0; to('ride'); lx = h.x; ly = h.y; want = 0; sfxAt('hnd_blade_shield', h, { vol: .55, pitch: .8 }); sfxAt('hnd_slide', h, { vol: .8 }); P.ring(h.x, h.y, 3, 20, ART_LIGHT, .25); SKM_dustRing(h.x, h.y, 8, 70); P.sparks(h.x, h.y, 2, 12, ang + Math.PI, { color: '#ffb04a', hot: '#fff3cc' }); shake(1.8); h.rig.kick(-3); SRD_trail(h); return true;
    },
    /** how far of d along (c, s) he goes as he leaps onto it: not off a rim, and not over a low wall (there may be nothing behind it) */
    runs: (c, s, d) => (SRD_rim(ED.L, h.x, h.y, c, s, d + 7) || ED.L.map.solidAt(h.x + c * (d + 6), h.y + s * (d + 6)) ? 0 : d),
    rides(dt) {
      const L0 = ED.L, M = L0.map, S = MOV_stick(h), way = Math.hypot(S[0], S[1]) > .3 ? Math.atan2(S[1], S[0]) : null; if (deaf !== null && (way === null || Math.abs(E.angDiff(way, deaf)) > .5)) deaf = null; const push = way !== null && deaf === null, off = push ? E.angDiff(ang, way) : 0, brakes = push && Math.abs(off) > 2.3; let c = Math.cos(ang), s = Math.sin(ang);
      const got = (h.x - lx) * c + (h.y - ly) * s; if (gone > 0) gone += Math.max(0, got); else gone = .01; if (want > .4 && got < want * .4 && !this.meets(c, s)) return true; c = Math.cos(ang); s = Math.sin(ang);   // (he did not get where he was going: a wall, a pillar)
      lean = approach(lean, brakes || !push ? 0 : clamp(off * 2.4, -1, 1), dt * 8); ang += lean * SRD.turn * clamp(v / 210, .55, 1.1) * dt; c = Math.cos(ang); s = Math.sin(ang); this.face = h.facing = ang;
      const slick = SRD_slick(L0, h.x, h.y, c, s), deep = MOV_deep(L0, h.x, h.y); this.placed = deep || MOV_deep(L0, h.x + c * v * dt * 2, h.y + s * v * dt * 2);   // (the shield bears him: the water does not have him yet, 24-moves.js)
      v -= drag * (slick ? .5 : 1) * (brakes ? SRD.brake : 1) * dt; if (v < SRD.slow) { if (deep) { this.leaves(c, s); return false; } this.ends(c, s, .5); return true; }
      // the rim of a drop, of lava, of a hole
      if (SRD_rim(L0, h.x, h.y, c, s, SRD.look + v * dt)) { const d = SRD_over(h, c, s); if (d) this.launches(c, s, d); else this.stamps(c, s); return true; }
      lx = h.x; ly = h.y; want = v * dt; STB_go(h, c, s, want, dt); this.mows(c, s, dt); if (st !== 'ride' || h.act !== this) return true;
      if (sfxRun(this, 'hnd_slide', want, 46, .5, h)) { /* (its scrape, by how far it has gone) */ } SRD_spray(h, ang, v, lean, slick, deep, dt); this.z = 1.2; if (!slick) TRS_quiet(() => SKM_flare(h.x - c * 7, h.y - s * 7, 3, 34, '#ff9a3a', .08, .7)); this.rig = this.looks({ boardLow: clamp((v - 200) / 110, 0, .8) }, dt); return true;
    },
    /** the rig's words while he stands on it, and the blow in passing */
    looks(o, dt) { const R = Object.assign({ board: true, off: 'GRD_shield' /* not words */, boardLean: Math.round(lean * 50) / 50, run: 0 }, o); if (slash) { slash.t += dt; const u = slash.t / SRD.swing; if (u >= 1) slash = null; else { if (h.rig instanceof E.Humanoid) R.attack = u < .25 ? SKM_st(slash.spec, 'wind', u / .25) : u < .7 ? SKM_st(slash.spec, 'active', (u - .25) / .45) : SKM_st(slash.spec, 'recover', (u - .7) / .3); else R.boardCut = slash.side * Math.max(.01, Math.sin(Math.PI * u)); R.expr = 'shout'; } } return R; },
    /** whoever is in its way is bowled over, whoever is beside it is cut */
    mows(c, s, dt) {
      const side = [null, null]; eachEnemy('hero', h.x + c * 6, h.y + s * 6, SRD.cut + 4, u => {
        if ((u.z || 0) > 20 || h.act !== this || st !== 'ride') return; const dx = u.x - h.x, dy = u.y - h.y, al = dx * c + dy * s, sd = -dx * s + dy * c, r = u.r || 5;
        if (!met.has(u) && al > -5 && al < h.r + SRD.near + r && Math.abs(sd) < SRD.wide + r) {
          met.add(u); cut.add(u); const k = Math.sign(sd) || (met.size & 1 ? 1 : -1); if (u.boss || (u.mass || 1) >= SRD.big) { dealDamage(u, hit(u, TUNE.boardHit * 1.5, { kb: 120, ang, stun: u.boss ? 0 : .5 })); SKM_impact(u, ang, 2.2, 'phys', 'kick'); this.thrown(c, s, 'foe'); return; }
          const q = hit(u, TUNE.boardHit, { kb: 235, up: 92, ang: ang + k * .75 }); q.fells = true; dealDamage(u, q); SKM_impact(u, ang, 1.4, 'phys', 'skmBowl'); v = Math.max(SRD.slow + 25, v * (1 - .012 * (u.mass || 1))); return;
        }
        if (!cut.has(u) && al > -8 && al < 16 && Math.abs(sd) >= SRD.wide + r && Math.abs(sd) < SRD.cut + r) side[sd > 0 ? 1 : 0] = u;
      });
      if (st !== 'ride' || h.act !== this) return; eachThing(h.x + c * 6, h.y + s * 6, 12, t => { if (met.has(t)) return; met.add(t); if (t.soft) softHit(t, h.x, h.y); else if (t.kind === 'keg' || !t.solid) hitThing(t, Object.assign(hit(t, TUNE.boardHit, { kb: 60, ang }), { tags: ['melee', 'charge'] })); });
      if (!slash && (side[0] || side[1])) { const right = !side[0] || (!!side[1] && Math.hypot(side[1].x - h.x, side[1].y - h.y) < Math.hypot(side[0].x - h.x, side[0].y - h.y)); slash = { t: 0, side: right ? 1 : -1, spec: right ? E.MOVES.slash : E.MOVES.offslash || E.MOVES.slash }; sfx('swing', { vol: .45 });
        eachEnemy('hero', h.x + c * 8, h.y + s * 8, SRD.cut + 8, u => { if (cut.has(u) || (u.z || 0) > 20) return; const dx = u.x - h.x, dy = u.y - h.y, al = dx * c + dy * s, sd = -dx * s + dy * c; if ((sd > 0) !== right || al < -10 || al > 24 || Math.abs(sd) > SRD.cut + (u.r || 5)) return; cut.add(u); dealDamage(u, hit(u, TUNE.boardCut, { kb: 90, ang: ang + (right ? 1.2 : -1.2) })); SKM_impact(u, ang + (right ? 1.2 : -1.2), 1.1, ctx.el); }); }
    },
    /** something has held him up: true, he goes on (along it, off it); false: it has thrown him */
    meets(c, s) {
      const w = STB_met(h, ang), t = w.thing; if (t && t.kind === 'keg') { const dx = h.x - t.x, dy = h.y - t.y, l = Math.hypot(dx, dy) || 1, k = Math.sign(-s * dx + c * dy) || 1; h.x += -s * k * 3 + dx / l; h.y += c * k * 3 + dy / l; return true; } if (t && t.hittable && !met.has(t)) { met.add(t); hitThing(t, Object.assign(hit(t, TUNE.boardHit, { kb: 90, ang }), { tags: ['melee', 'charge'] })); if (t.dead || !t.solid) return true; } if (!w.wall && !t) return true;
      const W = w.wall ? w : null, nx = W ? W.nx : (h.x - t.x) / (Math.hypot(h.x - t.x, h.y - t.y) || 1), ny = W ? W.ny : (h.y - t.y) / (Math.hypot(h.x - t.x, h.y - t.y) || 1), into = -(c * nx + s * ny);
      if (bounces && into > .25) { const k = 2 * into; ang = Math.atan2(s + k * ny, c + k * nx); lean = 0; if (this.t - turned > .08) { turned = this.t; { const S = MOV_stick(h); deaf = Math.hypot(S[0], S[1]) > .3 ? Math.atan2(S[1], S[0]) : null; } met.clear(); cut.clear(); sfxAt('hnd_blade_shield', h, { pitch: 1.1 }); P.sparks(h.x - nx * 6, h.y - ny * 6, 6, 16, Math.atan2(ny, nx), { color: '#ffb04a', hot: '#fff3cc' }); P.ring(h.x, h.y, 3, 18, ART_LIGHT, .2); shake(2.4); h.rig.kick(2); } h.x += nx * 1.5; h.y += ny * 1.5; return true; }
      if (into < .72) { const q = Math.atan2(nx, -ny), g = Math.cos(q) * c + Math.sin(q) * s >= 0 ? q : q + Math.PI; ang = E.approachAng(ang, g, .5); v *= .985; if ((scrape -= .016) <= 0) { scrape = .06; P.sparks(h.x - nx * 5, h.y - ny * 5, 8, 4, ang + Math.PI, { color: '#ffb04a', hot: '#fff3cc' }); sfxAt('hnd_blade_stone', h, { vol: .35, pitch: 1.2 }); } h.x += nx * .8; h.y += ny * .8; return true; }
      this.thrown(c, s, t ? 'thing' : 'wall'); return false;
    },
    /** off the rim, and over */
    launches(c, s, d) { fly = { x0: h.x, y0: h.y, d, T: d / SRD.air, c, s, H: 9 + d * .13 }; to('fly'); this.collide = this.cancel = false; this.placed = true; h.inv = Math.max(h.inv, fly.T); lean = 0; sfxAt('hnd_whoosh', h, { pitch: .9 }); P.sparks(h.x, h.y, 2, 12, ang + Math.PI, { color: '#ffb04a', hot: '#fff3cc' }); P.dust(h.x, h.y, 0, 6, { speed: 50 }); },
    flies(dt) {
      const u = Math.min(1, q / fly.T); MOV_hold(h); h.x = fly.x0 + fly.c * fly.d * u; h.y = fly.y0 + fly.s * fly.d * u; this.z = 2.3 + fly.H * 4 * u * (1 - u); this.rig = { board: true, off: 'GRD_shield' /* not words */, air: true, expr: 'shout' }; if (u < 1) return true;
      this.collide = undefined; this.placed = false; this.cancel = true; this.z = 0; v = Math.max(v * .9, 190); to('ride'); lx = h.x; ly = h.y; want = 0; sfxAt('hnd_blade_shield', h, { vol: .7, pitch: .75 }); handsEvent('landed', { h, k: .6 }); SKM_dustRing(h.x, h.y, 10, 80); P.sparks(h.x, h.y, 2, 14, null, { color: '#ffb04a', hot: '#fff3cc' }); shake(3); h.rig.kick(-4); eachEnemy('hero', h.x, h.y, 18, w => { if (!w.boss && (w.mass || 1) < SRD.big) { met.add(w); const x = hit(w, TUNE.boardHit, { kb: 200, up: 90, ang: angTo(h, w) }); x.fells = true; dealDamage(w, x); } }); return true;
    },
    /** nowhere to come down: he stamps it down at the brink and stands, and it goes over without him */
    stamps(c, s) { h.vx = h.vy = 0; STB_still(h); P.dust(h.x + c * 5, h.y + s * 5, 0, 9, { speed: 50 }); P.sparks(h.x + c * 5, h.y + s * 5, 2, 12, ang, { color: '#ffb04a', hot: '#fff3cc' }); sfxAt('hnd_blade_stone', h); shake(1.5); this.leaves(c, s, true); to('off'); this.rig = {}; },
    /** it has run out of way: he is off it at a walk */
    ends(c, s, k) { h.vx = c * SRD.slow * k; h.vy = s * SRD.slow * k; this.leaves(c, s); to('off'); this.z = undefined; this.free = true; this.rig = {}; },
    /** the shield goes out in sparks, or, with Runaway, runs on without him. over: over a brink */
    leaves(c, s, over) { if (left) return; left = true; const x = h.x + c * 8, y = h.y + s * 8; if (loose && !over) { SRD_loose(h, x, y, ang); return; } P.bits(x, y, 3, 8, ['#d8a45a', '#ffb04a', '#8a5a2a']); P.sparks(x, y, 3, 10, ang, { color: '#ff8a3a', hot: '#fff0b0' }); if (!over) P.ring(x, y, 2, 14, '#ffb04a', .25); },
    /** thrown off it, by a wall, a pillar or a giant: over he goes, back off it, and is on his feet */
    thrown(c, s, into) { sfxAt('hnd_blade_shield', h, { pitch: .7 }); sfxBody(h, { hard: .7, into }); shake(4.5); game.freeze(.05); P.impact(h.x + c * 7, h.y + s * 7, 7, 11, '#ffd9a0'); P.sparks(h.x + c * 7, h.y + s * 7, 6, 16, ang + Math.PI, { color: '#ffb04a', hot: '#fff3cc' }); this.leaves(-c, -s); buck = ang; to('buck'); this.cancel = false; this.placed = false; handsEvent('crashed', { h, into, k: .6, ang, speed: v }); },
    bucked(dt) {
      const u = Math.min(1, q / SRD.buck), c = Math.cos(buck), s = Math.sin(buck); this.z = 22 * 4 * u * (1 - u) * .8; STB_go(h, -c, -s, STB_free(h, -c, -s, 70 * (1 - u) * dt), dt); this.rig = h.rig instanceof E.Humanoid ? { flip: 1 - u, aerial: true } : { air: true }; if (u < 1) return true;
      this.z = 0; this.cancel = true; to('off'); STB_lands(h, .5, 0); return true;
    },
    /** a press while he rides: his attack springs him off it, high, into the plunge; another skill goes off out of it (on the host another device's by what that says it began) */
    pressed(p) {
      const id = h.slots[p.i], S = id && REG.skills[id]; if (st === 'fly' && S && S.kind !== 'basic' && id !== 'shieldride') return; h.slotQ = null; if (!S || id === 'shieldride') return; const c = Math.cos(ang), s = Math.sin(ang);
      if (S.kind === 'basic') { if (st === 'off') { this.free = true; useSlot(h, p.i); return; } const run = this.t - hitAt < SRD.run; hitAt = this.t; if (run) return; if (st === 'fly') { const at = STB_diveAt(h); if (at && !h.net) { dives = true; this.leaves(c, s); STB_dive(h, at[0], at[1]); } return; } this.leaves(c, s); this.placed = false; to('spring'); sfxAt('hnd_heave', h, { pitch: h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1.1 }); P.dust(h.x, h.y, 0, 8, { speed: 60 }); this.cancel = false; this.collide = true; return; }
      if (h.net || h.cds[id] > 0 || h.ember < skillCost(h, S)) return; this.outs(p.i);
    },
    /** slot i's skill goes off out of it: true, it has (on the host another device's player's, as his own copy says it began: 98-net.js netDone). As it begins this ends, and the shield is let go of there: one that would not begin
     *  sent Runaway's off for nothing, again and again */
    outs(i) { if (st === 'fly' || st === 'buck' || st === 'spring') return false; const z = this.z; this.free = true; this.z = 0; if (useSlot(h, i)) return true; this.z = z; this.free = st === 'off'; return false; },
    springs(dt) {
      const u = Math.min(1, q / SRD.spring), c = Math.cos(ang), s = Math.sin(ang); this.z = 28 * E.ease.outQuad(u); STB_go(h, c, s, STB_free(h, c, s, 120 * dt), dt); this.rig = { air: true, expr: 'shout' }; if (u < 1) return true;
      if (h.net && ED.net === 'host') return q < SRD.spring + .5;   // (his own copy says where: 98-net.js, stb_dive)
      const at = STB_diveAt(h) || (STB_floor(h, h.x, h.y) ? [h.x, h.y] : null); if (at && STB_dive(h, at[0], at[1])) return true; this.cancel = true; to('off'); this.z = 0; return true;
    },
    end() {   // (done: he dives from where he is on his way over: STB_dive)
      this.collide = undefined; if (st === 'fly' && fly && h.act === this && !this.done) { h.x = fly.x0 + fly.c * fly.d; h.y = fly.y0 + fly.s * fly.d; } if (!left && st !== 'hop' && !h.dead) this.leaves(Math.cos(ang), Math.sin(ang));
    } });
  Object.defineProperties(act, { st: { get: () => st }, far: { get: () => gone }, v: { get: () => v } });
  sfx('skmDash', { pitch: 1.1 }); sfxAt('hnd_whoosh', h, { vol: .6 }); P.dust(h.x, h.y, 0, 7, { speed: 50 }); h.rig.kick(2); return act;
}
/** a show's autopilot rides at a pack that stands off (93-autopilot.js); the plain one never has it */
def('shows', 'shieldride', { step(h, I, B, dt) {
  const i = h.slots.indexOf('shieldride'); if (i < 0 || h.act || h.cds.shieldride > 0 || !ART_knows(h, 'shieldride') || MOV.off || h.ember < 20) return false; let best = null, bn = 2; for (const m of ED.foes) { if (!aimable(m) || !m.ai || !m.ai.aware) continue; const d = Math.hypot(m.x - h.x, m.y - h.y); if (d < 60 || d > 150 || !ED.L.map.los(h.x, h.y, m.x, m.y)) continue; const n = botCrowd(m.x, m.y, 30, h).n; if (n > bn) { bn = n; best = m; } }
  if (!best) return false; I.aimAt = [best.x, best.y]; h.aim = angTo(h, best); I.press(SLOT_ACTS[i]); botDid('shieldride' /* not words */); return true;
} });
netFile({ makers: { SRD_loose: [() => SRD_loose, f => { SRD_loose = f; }] } });
/* a handle for tests and tools */
window.__edRide = { SRD, slick: SRD_slick, over: SRD_over };
