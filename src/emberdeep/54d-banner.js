/* =============================================================================
 * A PACK'S BANNER: planted in its midst, and its strength whose it is (DESIGN.md, Hands: beasts)
 * From depth 3 on many a depth has one pack that has raised its banner (TUNE.bannerOdds). While it stands they are the stronger for it: each has a ring of its colour at his feet, and the sign on the cloth says what
 * it gives: a sword (they strike harder), a bolt (they are quicker), a shield (they feel less). Whoever gets to it may pull it: two heaves, .7 of a second, in the thick of the fight if he likes: no blow breaks him off it, only
 * what takes him off his feet, or his own roll; and what he has got it out by stays got. It comes: their rings go out, they shrink back from him, and for TUNE.bannerTime seconds its strength
 * is his, the banner flying at his back: it goes with him into the light and out of it, and sinks behind him while he has a body over his head. It keeps: left standing over a pack that is slain it can be taken along to the next fight.
 * A BANNER is an entry of BAN_KINDS: { color, sign (a glyph of 60-ui-core.js), foe(m, on): what it does to one of its pack, and undoes, stats(h): what it gives him (15-stats.js) }. Its words: banner.<id>.name and .gives.
 * It lives on in h.buffs as 'BAN_<id>'. A thing of the kind 'BAN_flag': st 0 it stands (out: how far it is pulled), 1 it is in t.by's hands, 2 gone.
 * What a shared world hears: the thing's record and the buff, both the host's; every copy draws them, and BAN_tells is what is heard and seen.
 * Codex's and Dan's own way of pulling is the row at the end. Its words are lines (54d-banner.lines.json: banner.*). Names start with BAN_. window.__edBanner. tools/hands/banner.mjs; films: tools/films/banner.mjs.
 * ============================================================================= */
const BAN_KINDS = {
  wrath: { color: '#e0483a', sign: 'sword', foe(m, on) { m.dmg *= on ? 1.3 : 1 / 1.3; }, stats: () => ({ incDmg: 45, crit: 8 }) },
  haste: { color: '#f0b83a', sign: 'bolt', foe(m, on) { m.speed *= on ? 1.3 : 1 / 1.3; }, stats: () => ({ atkSpeed: 25, castSpeed: 25, moveSpeed: 20, dodgeCd: 40 }) },
  ward: { color: '#4a8ae0', sign: 'shield', foe(m, on) { m.dmgTaken = (m.dmgTaken || 1) * (on ? .65 : 1 / .65); }, stats: h => ({ armor: 40 + 10 * (ED.depth || 1), resAll: 35, lifeRegen: 1 + h.maxHp * .02 }) }
};
for (const id in BAN_KINDS) BAN_KINDS[id].id = id;
const BAN = { high: 46, speed: 1.95 };   // (high: over everybody's head, so that it is seen from afar and hides nobody)
/** the banner hero h has at his back now: its kind, or null */
const BAN_of = h => { const b = h.buffs && h.buffs.find(q => typeof q.id === 'string' && q.id.startsWith('BAN_')); return b && Object.hasOwn(BAN_KINDS, b.id.slice(4)) ? BAN_KINDS[b.id.slice(4)] : null; };
/** whose it is: the living of its pack */
const BAN_pack = t => ED.foes.filter(m => m.alive && m.pack === t.pack);

/* ---------- drawn ---------- */
/** a banner in an actor's picture: its foot at (ox, oy) of g, the cloth across the way f; lean: [ahead, aside] at its top, units, and how much of its height it keeps so (1); z0: its foot so far below that point (a pole held by its middle); fly: [ahead, aside], how far the cloth streams from the bar, for each unit it hangs down */
function BAN_paint(g, ox, oy, view, K, f, lean = [0, 0], z0 = 0, k = 1, fly = [0, 0]) {
  const v = view.pitchDeg >= 70 ? E.charView(view) : view, H = BAN.high * k, tall = lean[2] === undefined ? 1 : lean[2], c = Math.cos(f), s = Math.sin(f), W = 6.6 * k, sc = v.scale || 1.5, t = game.time * 2.6;
  const at = (a, r, z) => { const u = (z + z0) / H, q = v.p(c * (a + lean[0] * u) - s * (r + lean[1] * u), s * (a + lean[0] * u) + c * (r + lean[1] * u), (z + z0) * tall - z0); return [ox + q[0], oy + q[1]]; }, w = Math.max(1, Math.round(1.5 * sc * k)), T = E.tones(K.color);
  const foot = at(0, 0, -z0), top = at(0, 0, H - z0); px.line(g, foot[0], foot[1], top[0], top[1], '#4a3426', w); px.line(g, foot[0] - .5, foot[1], top[0] - .5, top[1], '#7a5a3e', Math.max(1, w - 1));
  const n = 6, hem = i => (Math.abs(i - n / 2) < .6 ? 11.5 : 15.5 - Math.abs(i - n / 2) * .3) * k, wave = (i, d) => Math.sin(t + i * .9 - d * .16) * d * .055;
  for (let i = 0; i < n; i++) {   // (six strips from the bar down, each a little behind the last: it moves as cloth does)
    const a = (i / n * 2 - 1) * W, b = ((i + 1) / n * 2 - 1) * W, zt = H - z0 - 3 * k, d0 = hem(i), d1 = hem(i + 1), A = at(.4, a, zt), B = at(.4, b, zt), C = at(.4 + wave(i + 1, d1) + fly[0] * d1, b + fly[1] * d1, zt - d1), D = at(.4 + wave(i, d0) + fly[0] * d0, a + fly[1] * d0, zt - d0), lit = Math.cos(t + i * .9);
    px.poly(g, [A, B, C, D], lit > .35 ? T.base : lit < -.45 ? T.deep || T.sh : T.sh);
  }
  const L1 = at(.5, -W - 1, H - z0 - 2.6 * k), R1 = at(.5, W + 1, H - z0 - 2.6 * k); px.line(g, L1[0], L1[1], R1[0], R1[1], '#d0a85a', w); const tip = at(0, 0, H - z0 + 5 * k); px.poly(g, [[top[0] - 1.5 * sc * k, top[1]], [tip[0], tip[1]], [top[0] + 1.5 * sc * k, top[1]]], '#c8ccd8');
  const m = at(.7 + wave(3, 8) + fly[0] * 8 * k, fly[1] * 8 * k, H - z0 - 10.5 * k), gs = Math.max(1, Math.round(sc * k * .62)); UI_glyph(g, K.sign, Math.round(m[0] - 4 * gs), Math.round(m[1] - 4 * gs), '#fff0c8', gs);
}
const BAN_face = 1.05;   // (the way the cloth looks: between where the four ground views stand)
function BAN_draw(t, r) {
  if (t.st > 1 || !r.visible(t.x, t.y, 0, 60, 60, 80)) return; const K = BAN_KINDS[t.what], ol = OPT.outlines !== false, h = t.st === 1 ? t.by : null;
  if (h && h.rig && h.rig.hand) {   // in his hands: held by its middle, over his head as he shows it
    const a = h.rig.hand('L'), b = h.rig.hand('R'), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, z = (a[2] + b[2]) / 2; r.actor(x, y, z, (g, ox, oy) => BAN_paint(g, ox, oy, r.view, K, BAN_face, [2, 0], 15), { outline: ol, rim: ol, top: 5 }); return;
  }
  const u = t.out || 0, sh = t.shakeT > 0 ? Math.sin(game.time * 46) * 2.2 * t.shakeT * 4 : 0; r.shadow(t.x, t.y, 6, .5);
  if (t.st === 0) { const p = .5 + .15 * Math.sin(game.time * 2.2); r.decal(() => { r.groundRing(t.x, t.y, 13, K.color, p); r.groundDisc(t.x, t.y, 12, K.color, .1); }, { emissive: .6 }); L.add(t.x, t.y, 22, 60, .45, { color: K.color }); }
  r.actor(t.x, t.y, 0, (g, ox, oy) => { BAN_paint(g, ox, oy, r.view, K, BAN_face, [sh, 5 * u], 3 - 9 * u); const s = r.view.scale || 1.5; for (const [x, y, q, c] of [[-4.4, 1.2, 2.1, '#5a5466'], [3.6, 2, 2.4, '#4a4456'], [0, 3.4, 1.9, '#6a6478'], [-1.6, -1.4, 1.7, '#443e50']]) { const v = r.view.p(x, y, 0); px.disc(g, ox + v[0], oy + v[1], q * s, c); px.disc(g, ox + v[0] - .5 * s, oy + v[1] - .6 * s, (q - .8) * s, E.shade(c, .22)); } }, { outline: ol, rim: ol, top: 5 });
  for (const m of BAN_pack(t)) if (r.visible(m.x, m.y, 0, 20)) r.decal(() => r.groundRing(m.x, m.y, m.r + 3.5, K.color, .45 + .2 * Math.sin(game.time * 4 + (m.ph || 0))), { emissive: .5 });
}
/** how it hangs at the back of one who faces so and runs so fast (0 to 1), for whoever looks on: its bar turns on the pole, so that whichever way he goes the cloth and its sign are seen, never its edge; the pole leans, and the cloth streams, behind him, and lower with low, 0 to 1 (BAN_low). { f: the way the cloth looks, lean, fly: BAN_paint's } */
function BAN_worn(facing, run, view, low = 0) { const eye = Math.atan2(view.fy, view.fx), back = facing + Math.PI, f = eye + .6 * Math.sin(2 * E.angDiff(eye, back)), a = Math.cos(back - f), b = Math.sin(back - f), l = lerp(2 + 5 * run, 27, low); return { f, lean: [a * l, b * l, 1 - .34 * low], fly: [a * .32 * run, b * .32 * run] }; }
/** how much of it stands at h's back, 0 to 1: it is drawn into the light with him, as he turns over into a waystone's ring, goes through a portal or by the line (58-way-down.js), and stands there again once he has landed; nor is there any while he hangs under a lip */
function BAN_stands(h) { const s = h.rigState || {}; return s.fallIn || (h.z || 0) < -1 ? 0 : clamp(Math.min(DWN_shows(h), 1 - ((+s.leapIn || 0) - .4) * 5, s.landIn === undefined ? 1 : (+s.landIn - .35) * 3), 0, 1); }
/** has he somebody, or a keg, up over his head, which a pole at his back would run through: it sinks behind him then, and rises again (h.BAN_low, 0 to 1) */
BUS.on('step', ({ dt }) => { for (const h of DWN_all()) h.BAN_low = approach(h.BAN_low || 0, h.rigState && h.rigState.hold ? 1 : 0, dt * 7); }, 'global');
/** at his back, for as long as its strength is his */
BUS.on('draw', ({ r }) => {
  for (const h of ED.heroes) {
    const K = h.dead ? null : BAN_of(h); if (!K || !r.visible(h.x, h.y, 0, 50, 60, 60) || ((ED.L && ED.L.BAN) || []).some(t => t.st === 1 && t.by === h)) continue; const up = BAN_stands(h); if (up < .05) continue; const c = Math.cos(h.facing), s = Math.sin(h.facing), run = clamp(Math.hypot(h.vx || 0, h.vy || 0) / 90, 0, 1);
    const W = BAN_worn(h.facing, run, r.view, E.ease.inOut(h.BAN_low || 0));
    r.actor(h.x - c * 4, h.y - s * 4, (h.z || 0) + 6, (g, ox, oy) => BAN_paint(g, ox, oy, r.view, K, W.f, W.lean, 0, .8 * up, W.fly), { outline: OPT.outlines !== false, rim: false, top: 5 }); L.add(h.x, h.y, 20, 46, .4 * up, { color: K.color });
  }
}, 'global');

/* ---------- heard and seen ---------- */
/** (one of NET_MAKERS) */
function BAN_tells(what, x, y, id) {
  const K = BAN_KINDS[id] || BAN_KINDS.wrath; TRS_quiet(() => {
    if (what === 'heave') { P.dust(x, y, 0, 4, { speed: 30 }); P.bits(x, y, 2, 4, ['#5a4a3a', '#3a2e28', '#6a6478']); sfxAt('hnd_struggle', { x, y }); sfxAt('hnd_growl', { x, y }, { vol: .7 }); shake(1); }
    else if (what === 'comes') { P.bits(x, y, 3, 12, ['#5a4a3a', '#3a2e28', '#6a6478']); P.dust(x, y, 0, 8, { speed: 50 }); P.ring(x, y, 6, 110, K.color, .5); P.ring(x, y, 4, 40, '#fff2c4', .3); P.glints(x, y, 20, 14, K.color, 18); sfxAt('hnd_earth', { x, y }); sfxAt('hnd_heave', { x, y }); sfxAt('charge', { x, y }, { vol: .6 }); shake(3); game.freeze(.04); }
    else if (what === 'gone') { P.bits(x, y, 26, 14, [K.color, E.shade(K.color, -.3), '#7a5a3e']); P.smoke(x, y, 24, 3, { size: 3, color: K.color }); sfxAt('hnd_rope_snap', { x, y }, { vol: .5 }); }
  });
}

/* ---------- its strength changes hands ---------- */
/** banner t is hero h's: its pack has nothing more of it, and shrinks back */
function BAN_takes(h, t) {
  if (t.st) return; t.st = 1; t.by = h; t.gone = 0; const K = BAN_KINDS[t.what]; BAN_tells('comes', t.x, t.y, t.what); if (ED.net === 'client') return;
  for (const m of BAN_pack(t)) { K.foe(m, false); if (Math.hypot(m.x - h.x, m.y - h.y) < 130 && !m.boss) { applyStatus(m, 'fear'); if (m.st.fear) m.st.fear.t = Math.min(m.st.fear.t, 1.1); } }
  const id = 'BAN_' /* not words */ + t.what, b = { id, name: TX('banner.' + t.what + '.name'), color: K.color, glyph: K.sign, t: TUNE.bannerTime, stats: K.stats(h), BAN: true }; h.buffs = h.buffs.filter(q => !(typeof q.id === 'string' && q.id.startsWith('BAN_'))); h.buffs.push(b); computeStats(h); handsEvent('pulled', { h, what: 'banner', done: true, thing: t });
}
/** hero h strains it out of the ground (its use's press): two heaves, or one where it has moved already */
function BAN_pull(h, t, u) {
  MOV.applied = true; const half = (t.out || 0) > .4, A0 = new E.Action('pullUp', { body: h, at: [t.x, t.y, 0], top: 15, pulls: half ? 1 : 2, back: 6, speed: BAN.speed, map: ED.L.map }); if (A0.far || A0.done) return false; let beat = '', done = false; const base = half ? .45 : 0; h.dodgeT = 0;
  return startAction(h, { name: 'BAN_pull' /* not words */, atUse: u, cancel: true, frail: false, interrupt: false, placed: true, moveK: 0, face: A0.facing, rig: A0.rigState(),
    update(dt) {
      this.t += dt; const on = A0.update(dt); this.rig = A0.rigState(); if (!done) t.out = Math.max(t.out || 0, Math.min(.9, base + (1 - base) * (A0.out || 0) * .9)); this.k = t.out;
      if (A0.beat !== beat) { beat = A0.beat; if (/^pull/.test(beat)) { t.shakeT = .25; asWorld(() => BAN_tells('heave', t.x, t.y, t.what), u); } }
      if (!done && ['give', 'reel', 'show', 'down'].includes(beat)) { done = true; if (t.st) return false; asWorld(() => BAN_takes(h, t), u); }
      if (done) { this.placed = beat === 'give' || beat === 'reel'; this.free = beat === 'show' || beat === 'down'; } return on;
    }, end() { if (t.st === 1 && t.by === h) t.st = 2; } });
}
const BAN_use = t => ({ thing: t, r: 13, fight: true, rank: 3, can: h => !t.st && (h.z || 0) < 2, text: () => TX('banner.use.pull'), verb: () => TX('banner.verb.pull'), press: h => BAN_pull(h, t, t.use), bot: () => true });
function BAN_flag(x, y, what, pack) {
  return { kind: 'BAN_flag' /* not words */, x, y, r: 4, top: BAN.high, solid: false, hittable: false, mapColor: BAN_KINDS[what].color, what, pack, st: 0, out: 0, by: null, shakeT: 0, gone: 0, update(dt) { BAN_step(this, dt); }, draw(r) { BAN_draw(this, r); } };
}
function BAN_step(t, dt) {
  t.shakeT = Math.max(0, t.shakeT - dt); if (t.st === 1 && ((t.gone += dt) > 1.6 || !t.by || t.by.dead || !t.by.act || t.by.act.name !== 'BAN_pull')) t.st = 2; if (t.st) { t.mapColor = null; return; }   // (st 1 for as long as he is at it)
  TRS_quiet(() => { if (Math.random() < dt * 5) P.add({ kind: 'ember', x: t.x + TRS_r(-6, 6), y: t.y + TRS_r(-4, 4), z: 20 + TRS_r(0, 14), vx: TRS_r(-4, 4), vy: TRS_r(-4, 4), vz: 9, drag: .5, max: 1.1, color: BAN_KINDS[t.what].color }); });
}
/** the last of it: the cloth goes to rags at his back */
BUS.on('step', ({ dt }) => { for (const h of ED.heroes) { const K = BAN_of(h), was = h.BAN_had; h.BAN_had = K; if (was && !K && !h.dead && ED.net !== 'client') BAN_tells('gone', h.x - Math.cos(h.facing) * 4, h.y - Math.sin(h.facing) * 4, was.id); } }, 'global');

/* ---------- where it stands ---------- */
def('placers', 'banner', { dressed: true, place(L0, R) {
  const depth = L0.depth || 1; if (!L0.exit || depth < 3 || (L0.rec && L0.rec.boss) || !R.chance(TUNE.bannerOdds)) return; const packs = new Map(); for (const m of ED.foes) if (m.pack && !m.boss && !m.arch.fngPack && !(m.act && m.act.name === 'baits') && !m.dormant && !m.canFly) { if (!packs.has(m.pack)) packs.set(m.pack, []); packs.get(m.pack).push(m); }
  const list = R.shuffle([...packs].filter(([, q]) => q.length >= 4).map(([id, q]) => [id, q, q.reduce((s, m) => s + m.x, 0) / q.length, q.reduce((s, m) => s + m.y, 0) / q.length])).sort((a, b) => b[1].length - a[1].length);
  for (const [id, , mx, my] of list) {
    if (Math.hypot(mx - L0.start.x, my - L0.start.y) < 170) continue; let best = null, bd = 60; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const x = (Math.floor(mx / T16) + i + .5) * T16, y = (Math.floor(my / T16) + j + .5) * T16, d = Math.hypot(x - mx, y - my); if (d < bd && TRS_free(L0, x, y, 6)) { bd = d; best = [x, y]; } } if (!best) continue;
    BAN_plant(L0, best[0], best[1], R.pick(Object.keys(BAN_KINDS)), id); return;
  }
} });
/** a banner of that kind at (x, y), and pack id the stronger for it */
function BAN_plant(L0, x, y, what, id) { const t = addThing(L0, BAN_flag(x, y, what, id)); (L0.BAN || (L0.BAN = [])).push(t); addUse(L0, BAN_use(t)); for (const m of BAN_pack(t)) BAN_KINDS[what].foe(m, true); return t; }
/* ---------- Codex's and Dan's way of it ---------- */
/** where he is in the pull (E.ACTIONS.pullUp's beats: section 32): { bent, heave, loose, up }, each 0 to 1 */
const BAN_at = s => { const b = (s.actN || 0) % 1e6, i = Math.floor(b), u = b - i, e = E.ease.inOut(u), pull = i === 2 || i === 4 || i === 6; return { bent: i < 1 ? 0 : i === 1 ? e : i < 7 ? 1 : i === 7 ? 1 - e : 0, heave: pull ? Math.sin(Math.min(1, u * 1.3) * Math.PI / 2) : i === 3 || i === 5 ? 1 - e : 0, loose: i === 7 ? u : i === 8 ? 1 - u : 0, up: i === 8 ? e : i === 9 ? 1 : i === 10 ? 1 - e : 0 }; };
def('moves', 'pull_up', { entry: 'pullUp', when: s => s.act === 'pullUp' && (s.actN || 0) % 1e6 > .0005, state: { act: 'pullUp', actN: 4.6, toolF: 7, toolZ: 15, gripW: 1, pullZ: 15 }, secs: .4, gives: 'none', rate: [16, 10], rank: 2, instead: ['hold'], like: { pose: 'block' },
  codex: (x, t, s) => { const q = BAN_at(s), f = (s.toolF || 7) + 1, z = s.toolZ || 15; return { quick: 3, z: 19 - 4 * q.bent + 3 * q.heave + 4 * q.up, at: [-2 - 3.5 * q.heave - 3 * q.loose, 0], tilt: [.34 * q.bent - .7 * q.heave - .3 * q.loose, 0], shut: .25 * q.bent + .5 * q.heave, wide: .2 + .5 * q.up, L: [f, .6, z + 2.6], R: [f, .6, z - 1.6], gripL: 1, gripR: 1, quill: [0, .3, 1], palm: [.6, -.7, 0], nod: .3 * q.bent - .4 * q.heave, mask: [1 - 3 * q.heave, 0, -1 + q.heave], halo: [1 + 3 * q.loose, 3 + 6 * q.heave, 0], leaves: [2 + 5 * q.loose, 3, 1], shake: .35 * q.heave }; },
  dan: (x, t, s) => { const q = BAN_at(s), f = s.toolF || 7, z = s.toolZ || 15; return { z: 11.5 - 3.4 * q.bent + 2.2 * q.heave + 1.5 * q.up, at: [-1 - 3 * q.heave - 3 * q.loose, 0], tilt: [.62 + .3 * q.bent - .85 * q.heave - .3 * q.up, 0], L: [f - 1, 2.4, z + 1, 70, -35], R: [f - 1, 2.4, z - 3, 60, -35], feet: [2 + 2 * q.bent, 6, 0], heel: 50, nod: .2 * q.bent - .5 * q.heave - .2 * q.up, jaw: .2 + .6 * q.heave + .5 * q.up, tail: [4 * q.heave + 5 * q.up, 0, .6], shake: .3 * q.heave }; } });
netFile({ local: { hero: ['BAN_low' /* not words */] }, makers: { BAN_tells: [() => BAN_tells, f => { BAN_tells = f; }] },
  things: { BAN_flag: { read: t => [t.st, netR2(t.out), t.by ? netPid(t.by) : -1], put(t, r) { t.out = netNum(r[1]); const s = r[0] | 0; if (s && !t.st) { t.by = netHero(r[2]); t.gone = 0; if (t.use) t.use.dead = true; } if (s !== t.st && !(t.st === 2 && s === 1)) t.st = s; } } } });
window.__edBanner = { KINDS: BAN_KINDS, BAN, plant: BAN_plant, pull: BAN_pull, takes: BAN_takes, of: BAN_of, pack: BAN_pack, worn: BAN_worn, stands: BAN_stands };
