/* =============================================================================
 * THE CHEST THAT BITES (54-treasure.js, its fourth kind; DESIGN.md, Hands: treasure)
 * While it waits it is a chest like any other, ajar and lit, but its lid breathes: every four seconds or so it lifts a finger's breadth and sinks again (TRS_breath). A careful eye sees it.
 *   struck first   it is dazed: it coughs up all it ever ate there and then, and stands with its tongue out for two seconds
 *   reached into   it comes round to him and shuts on his boot (TRS_bitten): two tugs, he on one leg heaving back from each, and with the third he is on his back, and it is up and hopping after him: half a
 *                  second. His body, the Codex's, Dan's and the jaws go by one clock (TRS_tug, 54-treasure.js). Slain, it bursts and what it ate is his
 *   the monster    (archetype 'mimic', noPack: no depth deals it; it comes of a chest alone) goes by hops, its lid flapping; near by it rears, gapes and snaps shut; from further off its tongue
 *                  shoots out along a line on the floor, and whom it touches it hauls in, from however far, right before its jaws, and snaps. He may strike it on his way, and running from it slows it;
 *                  a roll tears him loose, and the tongue flies back into its own face
 * ITS BODY is the chests' own shape with teeth, a tongue and two eyes in the dark under the lid ('trs:maw'), a picture for every pose (lid in steps of eight degrees, 32 ways to face), made once and
 * kept: TRS_Maw. It squashes and stretches as it is drawn. What it wears (foeWears, 30-foe-acts.js; kind 'maw'): { lid: degrees, tng: its tongue (0 in, 1 hanging, 2 the other side, 3 up as it falls, 4 a
 * stump: the rest of it is out), lean: back (-) or into its bite, eye: 1 }. It may be seized, held and thrown (its rows under held and thrown). Its pictures are whole ones, which no skin reaches (ailThrough): in the ice it is
 * the same shape made of ice (TRS_ICE), and on the way there tinted.
 * Words: 54a-mimic.lines.json (monster.mimic.*). Names start with TRS_. tools/hands/mimic.mjs.
 * ============================================================================= */
{
const teeth = (n, at, h) => Array.from({ length: n }, (_, i) => { const u = (i + .5) / n * 2 - 1, k = 1 + .5 * Math.sin(i * 2.4 + n); return ['cyl', 't', at(u), 1.15, h * k, { r2: 0, seg: 4, rot: 45 }]; });
const TONGUE = { 1: [[0, 2, 7, 2.2, .6], [0, 5, 7.8, 2.1, .6], [.4, 7.2, 6.2, 1.9, .8], [.9, 8, 4, 1.7, 1], [1.5, 8.6, 2, 1.4, 1]], 2: [[0, 2, 7, 2.2, .6], [0, 5, 7.8, 2.1, .6], [-.5, 7.2, 6.4, 1.9, .8], [-1.5, 8.2, 4.4, 1.7, 1], [-2.8, 9, 2.8, 1.4, 1]],
  3: [[0, 2, 7, 2.2, .6], [0, 5, 8.2, 2.1, .7], [.3, 7.6, 9.8, 1.9, .9], [.6, 8.8, 12, 1.6, 1], [.4, 8.4, 14, 1.3, 1]], 4: [[0, 2, 7, 2.3, .6], [0, 5, 7.9, 2.2, .7]] };
E.addAssets({ set: 'trsmaw', format: 1, shapes: {
  maw: { params: { lid: 40, up: 2, tng: 1, eye: 1 }, mats: { w: '#8a5230 planks bw=2.6', l: '#96603a planks bw=2.6', b: '#8e96a6 metal', d: '#4a1420 glaze', g: '#8a2434 glaze', k: '#d8a038 metal', t: '#efe6cc none', r: '#d8506a glaze', e: '#ffe060 none glow=1', p: '#1a0a10', f: '#6e4028 none' },
    make: ({ lid, up, tng, eye }) => [
      ['group', [0, 0, up], 0, [...TRS_box, ['lathe', 'g', [0, 0, 3.4], [[0, 0], [7, 0], [6.4, 2], [3, 3], [0, 3.2]], { sq: .56 }], ...teeth(6, u => [u * 6.6, 4.6, 7.4], 2.6), ...[-1, 1].flatMap(s => teeth(2, u => [s * 7.4, u * 2.6, 7.4], 2.2)),
        TRS_hinge(lid, [...TRS_lid, ['box', 'k', [0, 5.3, -1], [3, 1, 2.4]], ['prism', 'd', [0, 0, 0], TRS_arch(.8, .3), 14, { axis: 'x' }], ...teeth(6, u => [u * 6.2, 4.4, .2], -3), ...[-1, 1].flatMap(s => teeth(2, u => [s * 7, u * 2.4, .2], -2.4)),
          ...(eye ? [['mirror', 'x', ['ball', 'e', [3.2, .6, -.4], 1.5]], ['mirror', 'x', ['ball', 'p', [3.2, 1.8, -.8], .7]]] : [])]),
        ...(TONGUE[tng] || []).map(([x, y, z, r, sz]) => ['ball', 'r', [x, y, z], r, { sz }])]],
      ...(up > .5 ? [['mirror', 'xy', ['ball', 'f', [6, 3.4, up * .6], 1.9, { sz: .9 }]], ['mirror', 'xy', ['cyl', 't', [6.6, 5, 0], .7, 1.4, { r2: 0, seg: 4 }]]] : [])] }
} });
}
/** how much further than ajar its lid stands now, degrees: it breathes */
function TRS_breath(t) { const u = (game.time + t.ph * 3) % 4.3; if (u < .8) return 13 * E.ease.inOut(u / .8); if (u < 1.05) return 13; if (u < 1.8) return 13 - 16 * E.ease.inOut((u - 1.05) / .75); return u < 2.2 ? -3 + 3 * (u - 1.8) / .4 : 0; }

/* ---------- its body ---------- */
const TRS_MAWS = new Map();   // (its pictures: a pose, a way to face and a view each)
/** what it is made of in the ice (its shape's materials: the engine's own ice, E.SKINS.ice, as the others are drawn through), its eyes out */
const TRS_ICE = { w: '#4a92cc planks bw=2.6', l: '#5ea8dc planks bw=2.6', b: '#b4e4f8 metal', d: '#24508c glaze', g: '#3f86c4 glaze', k: '#e4f8ff metal', t: '#ffffff none', r: '#8ccdf0 glaze', e: '#c0ecfb none', p: '#24508c', f: '#3f86c4 none' };
/** the picture of a maw: lid in degrees, up: how far its feet lift it, from E.shapeSprite (its foot at ox, oy); ice: it is of ice */
function TRS_mawPic(view, facing, size, lid, up, tng, eye, ice = false) {
  const v = view.pitchDeg >= 70 ? E.charView(view) : view, step = ((Math.round(facing / TAU * 32) % 32) + 32) % 32, L1 = clamp(Math.round(lid / 8) * 8, 0, 104), key = [v.id, v.yawDeg, v.pitchDeg, v.scale.toFixed(3), step, size.toFixed(2), L1, up, tng, eye, ice].join(); let s = TRS_MAWS.get(key); if (s) { TRS_MAWS.delete(key); TRS_MAWS.set(key, s); return s; }
  s = E.shapeSprite('trsmaw:maw', { view: v, facing: step / 32 * TAU, size, params: { lid: L1, up, tng, eye }, mats: ice ? TRS_ICE : undefined, outline: false }); if (TRS_MAWS.size > 160) TRS_MAWS.delete(TRS_MAWS.keys().next().value); TRS_MAWS.set(key, s); return s;
}
/** where a point of the shape is, from its foot, in the world ([x across, y ahead, z] of its lid where lid is said: then from the lid's own rim) */
function TRS_mawAt(facing, size, p, lid = null, up = 2) { let [x, y, z] = p; if (lid !== null) { const a = lid * Math.PI / 180, q = 5 + y, c = Math.cos(a), s = Math.sin(a); y = c * q - s * z - 5; z = s * q + c * z + 7.7 + up; } const a = facing - Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return [(x * c - y * s) * size, (x * s + y * c) * size, z * size]; }
class TRS_Maw {
  constructor(size) { this.o = { size }; this.size = size; this.lid = 16; this.lidV = 0; this.sq = 0; this.sqV = 0; this.lean = 0; this.tng = 0; this.eye = 1; this.up = 0; this.facing = 0; this.t = Math.random() * 9; this.wasUp = false; }
  kick(v) { this.sqV += v * .7; }
  /** w: what it wears; z, vz: how it flies; dead: seconds since it died, or undefined */
  update(dt, w, facing, z, vz) {
    const air = z > .4; this.t += dt; this.facing = facing; this.lidV += (((w.lid === undefined ? 16 : w.lid) + (air ? clamp(-vz * .16, -14, 26) : 0) - this.lid) * 420 - this.lidV * 24) * dt; this.lid += this.lidV * dt; if (this.lid < 0) { this.lid = 0; this.lidV *= -.3; } if (this.lid > 104) { this.lid = 104; this.lidV *= -.2; }
    if (this.wasUp && !air) this.sqV += 5.5; this.wasUp = air; const to = air ? clamp(-Math.abs(vz) / 900, -.16, 0) : (w.sq || 0); this.sqV += ((to - this.sq) * 260 - this.sqV * 13) * dt; this.sq = clamp(this.sq + this.sqV * dt, -.3, .34);
    this.lean = approach(this.lean, w.lean || 0, dt * 60); this.up = approach(this.up, w.flat ? 0 : 2, dt * 14); this.tng = w.tng || 0; this.eye = w.eye === undefined ? 1 : w.eye;
  }
  draw(g, ox, oy, view, ice) {
    const s = TRS_mawPic(view, this.facing, this.size, this.lid, Math.round(this.up), this.tng, this.eye, ice); if (!s) return; const k = 1 + this.sq * .45, v = 1 - this.sq, W = Math.round(s.w * k), H = Math.round(s.h * v), c = Math.cos(this.facing) * this.lean, n = Math.sin(this.facing) * this.lean;
    g.drawImage(s.cv, Math.round(ox + view.ax * c + view.ay * n - s.ox * k), Math.round(oy + view.bx * c + view.by * n - s.oy * v), W, H);
  }
  /** its two eyes, [[x, y, z] from its foot, ...] */
  eyes() { return [-3.2, 3.2].map(x => TRS_mawAt(this.facing, this.size, [x, 1.9, -.6], this.lid, this.up)); }
}
/** what it wears with nothing laid over it: its mind's words; dazed, its tongue hangs out and one eye is shut */
const TRS_mawWears = (m, still) => { const dazed = !!m.st.stun || m.stunT > .4; return still || dazed ? { lid: dazed ? 58 + 8 * Math.sin(game.time * 5 + m.ph) : 30, tng: Math.sin(game.time * 4 + m.ph) > 0 ? 1 : 2, eye: 1 } : { lid: m.trsLid === null || m.trsLid === undefined ? 16 : m.trsLid, tng: m.trsTng || 0, lean: m.trsLean || 0, sq: m.trsSq || 0, eye: 1 }; };
function TRS_mawBody(m) {
  const rig = new TRS_Maw(m.scale || 1);
  return { rig, kind: 'maw', shadow: 8, bare: TRS_mawWears, kick(v) { rig.kick(v); }, draw(g, ox, oy, view) { rig.draw(g, ox, oy, view, ailIce(m) === 1); },
    update(dt, m2) { if (m2.trsGot > 0 && m2.trsLash > 20) TRS_quiet(() => { if (Math.random() < dt * 30) P.dust(m2.x + Math.cos(m2.trsWay) * (m2.trsLash + 3), m2.y + Math.sin(m2.trsWay) * (m2.trsLash + 3), 0, 1, { speed: 18 }); });   // (his heels, on every copy)
      rig.update(dt, foeWears(m2) || Object.assign(TRS_mawWears(m2, !!m2.act && m2.act.noMind), m2.act && m2.act.spec && m2.act.spec.wear && m2.act.spec.wear.maw ? m2.act.spec.wear.maw(m2, m2.act.u, m2.act) : null), m2.facing, m2.z || 0, m2.vz || 0); } };
}
for (const [id, wear] of [['held', (m, u) => ({ lid: 40 + 30 * Math.abs(Math.sin(game.time * 9)), tng: 1 })], ['thrown', () => ({ lid: 80, tng: 3 })]]) if (REG.foeActs[id] && REG.foeActs[id].wear) REG.foeActs[id].wear.maw = wear;

/* ---------- its mind: hops, a snap, a tongue ---------- */
const TRS_MAW = { hop: 124, snap: { wind: .44, bite: .12, rest: .5, r: 27 }, lash: { wind: .52, out: .1, held: .1, back: .26, r: 92, w: 8, haul: 190, near: 21, most: .85, reel: .7 } };   // (haul: how fast it hauls him in, to how near, for how long at the most; reel: how long it is dazed where he tears loose)
def('ai', 'trs_maw', { stops(m) { const a = m.ai; a.got = null; a.slack = m.trsGot = 0; if (a.state && a.state !== 'wait') { a.state = 'wait'; a.t = .5; m.cool = Math.max(m.cool, .8); } m.trsLash = 0; m.trsLean = 0; m.trsLid = 16; m.trsSq = 0; m.tok = false; },
  update(m, dt) {
    const h = AI.target(m), a = m.ai, K = TRS_MAW, dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1, toH = Math.atan2(dy, dx); if (!a.state) { a.state = 'wait'; a.t = .4; } a.t -= dt; m.cool -= dt; a.aware = true; m.trsLean = 0; m.trsSq = 0;
    if (a.state === 'snap') {   // it rears, gapes, and the lid comes down
      AI.move(m, [0, 0], dt); const S = K.snap; if (a.t > 0) { AI.face(m, toH, dt, 4); const u = 1 - a.t / S.wind; m.trsLid = 22 + 82 * E.ease.outCubic(Math.min(1, u * 1.5)); m.trsLean = -5 * u; m.trsTng = u > .5 ? 4 : 1; m.trsSq = .1 * u; return; }
      m.trsLid = 0; m.trsLean = a.t > -S.bite * 2 ? 7 : 0; m.trsTng = 0;
      if (!a.bit) { a.bit = true; const s = Math.min(150, 40 + d * 3); m.vx += Math.cos(m.facing) * s; m.vy += Math.sin(m.facing) * s; m.body.kick(4); sfxAt('hnd_bite', m); let n = 0; AI.strike(q => E.inArc(m, m.facing, q, S.r - q.r + 1, .85), q => { if (dealDamage(q, { src: m, amount: m.dmg * 1.25, el: m.el, kb: 110, ang: angTo(m, q) })) { n++; onFoeHit(m, q); P.impact(lerp(m.x, q.x, .6), lerp(m.y, q.y, .6), 10, 7, '#ffb08a'); } }); if (n) a.t = -.05; }
      if (a.t < -S.rest) { a.state = 'wait'; a.t = .1; m.tok = false; m.cool = 1 + Math.random() * .8; m.trsLid = 16; } return;
    }
    if (a.state === 'lash' && a.got) {   // it has stuck to him, and he comes in with it
      const S = K.lash, o = a.got, far = Math.hypot(o.x - m.x, o.y - m.y); a.stuck += dt; AI.move(m, [0, 0], dt); m.facing = m.trsWay = Math.atan2(o.y - m.y, o.x - m.x); m.trsLash = Math.max(3, far - 3); m.trsTng = 4; m.trsLid = 66; m.trsLean = a.stuck < S.held ? 3 : -4; m.trsSq = -.06; m.tok = true;
      const done = !o.alive || o.dead || far > S.r + 40 || a.stuck > S.most, loose = !done && TRS_through(o); if (loose) { sfxAt('hnd_slip', o); sfxAt('bst_screech', m, { vol: .35, pitch: 2 }); m.stunT = S.reel; m.flash = .1; m.body.kick(5); }
      if (done || loose) { a.got = null; m.trsGot = 0; a.state = 'wait'; a.t = .2; m.tok = false; m.cool = 1.4 + Math.random(); a.slack = m.trsLash; return; }
      if (a.stuck > S.held) { if (far < S.near + 1) { a.got = null; m.trsGot = m.trsLash = 0; TRS_mawSnap(m, .3); return; } const v = Math.min(S.haul, (far - S.near) / dt), c = Math.cos(m.facing), s = Math.sin(m.facing), w = o.drift || [0, 0]; o.drift = [w[0] - c * v, w[1] - s * v]; o.hurtT = Math.max(o.hurtT, .1); }   // (hurtT: he is off his balance, and gets away slowly at first)
      return;
    }
    if (a.slack > 0) { a.slack -= dt * 460; m.trsLash = Math.max(0, a.slack); }   // (loose, or let go of: the tongue flies back)
    if (a.state === 'lash') {   // the tongue: along the line on the floor and back
      AI.move(m, [0, 0], dt); const S = K.lash, u = S.wind - a.t; if (u < S.wind) { m.trsLid = 20 + 44 * Math.min(1, u * 4); m.trsTng = 4; m.trsLean = -3 * u / S.wind; m.trsSq = .08 + .04 * Math.sin(u * 40); m.facing = a.way; return; }
      const q = u - S.wind; m.trsTng = 4; m.trsLid = 66; m.trsWay = a.way; m.trsLash = S.r * (q < S.out ? q / S.out : q < S.out + S.held ? 1 : Math.max(0, 1 - (q - S.out - S.held) / S.back)); m.trsLean = q < S.out + S.held ? 4 : -2;
      if (!a.shot) { a.shot = true; a.tried = []; sfxAt('hnd_whoosh', m, { vol: .6, pitch: 1.5 }); sfxAt('bst_spit', m, { vol: .6, pitch: .8 }); }
      if (q < S.out + S.held) AI.strike(o => { const ox = o.x - m.x, oy = o.y - m.y, f = ox * Math.cos(a.way) + oy * Math.sin(a.way), s = Math.abs(-ox * Math.sin(a.way) + oy * Math.cos(a.way)); return f > 0 && f < m.trsLash + o.r && s < S.w / 2 + o.r; }, o => { if (a.got || a.tried.includes(o)) return; a.tried.push(o); if (dealDamage(o, { src: m, amount: m.dmg * .6, el: m.el, kb: 0, ang: angTo(m, o) })) onFoeHit(m, o); });   // (once each: whoever rolls through it is through. It sticks where the blow lands, TRS_sticks: on a player of another device a moment later)
      if (q > S.out + S.held + S.back) { m.trsLash = 0; a.shot = false; a.state = 'wait'; a.t = .15; m.tok = false; m.cool = 1.4 + Math.random(); } return;
    }
    if (m.stunT > 0) { AI.move(m, [0, 0], dt); m.trsLid = 24; m.trsTng = 1; return; }   // (the moment after a landing, or a blow)
    AI.move(m, [0, 0], dt); if (a.state === 'wait') { AI.face(m, toH, dt, 9); m.trsLid = 18 + 9 * Math.abs(Math.sin(game.time * 7 + m.ph)); m.trsTng = Math.sin(game.time * 3 + m.ph) > 0 ? 1 : 2; }   // (it chews, and its tongue goes from one side to the other)
    if (h.dead || a.t > 0) { if (a.state === 'gather') { m.trsSq = .2; m.trsLid = 6; } return; }
    if (a.state === 'wait') {
      const see = AI.clear(m, h.x, h.y);
      if (m.cool <= 0 && see && d < K.snap.r + 4 && AI.takeTurn(m)) { TRS_mawSnap(m); return; }
      if (m.cool <= 0 && see && d > 36 && d < K.lash.r - 8 && !HLD_busy() && Math.random() < .55 && AI.takeTurn(m)) { a.state = 'lash'; a.t = K.lash.wind; a.way = toH; a.shot = false; m.tok = true; m.facing = toH; FX.telegraph({ shape: 'line', x: m.x, y: m.y, ang: toH, len: K.lash.r, w: K.lash.w, dur: K.lash.wind, owner: m }); sfxAt('hnd_breath_in', m, { pitch: .7 }); return; }
      a.state = 'gather'; a.t = .13; return;
    }
    // a hop: at him, by the way there is; round him where he stands in its reach and it has just bitten
    const T0 = 2 * K.hop / 520, dir = d < 24 ? [-Math.sin(toH) * (m.ph > 3 ? 1 : -1), Math.cos(toH) * (m.ph > 3 ? 1 : -1)] : AI.steer(m, h.x, h.y), len = Math.min(d < 24 ? 16 : Math.max(8, d - 17), 46 * statusSpeed(m) * m.speed / 50); a.state = 'wait'; a.t = .06; m.facing = d < 24 ? toH : Math.atan2(dir[1], dir[0]);
    m.z = .6; m.vz = K.hop; m.air = true; m.vx = dir[0] * len / T0; m.vy = dir[1] * len / T0; m.trsLid = 30; m.trsTng = 3; m.body.kick(-3); sfxAt('hnd_body_wood', m, { vol: .22, pitch: 1.5 });
  } });
/** a blow of m's has landed on hero o: its tongue's sticks to him */
function TRS_sticks(m, o) { const a = m.ai; if (a.state !== 'lash' || a.got || !a.shot || o.dead || !o.alive) return; a.got = o; a.stuck = 0; m.trsGot = 1; sfxAt('hnd_grip', o); sfxAt('hnd_slide', o, { vol: .8 }); }
/** stunned, frozen or in fear its mind has no step in which it would let go of him, so each whose tongue is out is asked here */
BUS.on('step', () => { if (ED.net !== 'client') for (const m of ED.foes) if (m.trsLash > 0 && (m.st.stun || m.st.freeze || m.st.fear)) REG.ai.trs_maw.stops(m); }, 'global');
function TRS_mawSnap(m, wind = TRS_MAW.snap.wind) { const a = m.ai, h = AI.target(m); a.state = 'snap'; a.t = wind; a.bit = false; m.tok = true; m.facing = angTo(m, h); FX.telegraph({ shape: 'arc', x: m.x, y: m.y, r: TRS_MAW.snap.r, ang: m.facing, half: .85, dur: wind, owner: m }); sfxAt('hnd_lid_lift', m, { vol: .8, pitch: 1.7 }); }
def('archetypes', 'mimic', { name: TX('monster.mimic.name'), tags: ['aberration', 'melee'], minDepth: 3, weight: 1, noPack: true, hp: 66, dmg: 15, speed: 50, r: 7, xp: 36, head: 19, mass: 2, armor: 8, body: TRS_mawBody, ai: 'trs_maw',
  net: ['trsLid', 'trsTng', 'trsLash', 'trsWay', 'trsLean', 'trsSq', 'trsGot'], onSpawn(m) { m.noGore = true; m.trsLid = 16; }, onHit(m, o) { TRS_sticks(m, o); }, onDie(m) { TRS_mawDies(m); }, netDie(m) { TRS_mawBursts(m); }, draw: (m, r, alpha) => TRS_drawBeast(m, r, alpha) });
/** it comes apart, on every copy */
function TRS_mawBursts(m) {
  m.gone = true; const K = TRS_KINDS.bites, ang = Math.hypot(m.vx, m.vy) > 20 ? Math.atan2(m.vy, m.vx) : null; TRS_quiet(() => { TRS_pieces(m.x, m.y, 8, [...TRS_BITS.chest(K), ...Array.from({ length: 7 }, () => ({ k: 'shard', l: 3.4, w: 1.6, c: ['#a89c80', '#d8cfb4', '#fff8e0'] }))], ang, 105); P.dust(m.x, m.y, 2, 8, { speed: 45 }); P.bits(m.x, m.y, 8, 9, ['#d8506a', '#8a2434', '#4a1420']); P.ring(m.x, m.y, 4, 30, '#ffd36a', .35); TRS_stain(m.x, m.y, 9, '#4a1420', 8, '#8a2434'); });
  sfxAt('hnd_burst_wood', m); sfxAt('bst_squelch', m, { vol: .7, pitch: .8 });
}
function TRS_mawDies(m) { TRS_mawBursts(m); if (m.trsFed && !m.trsPaid) { m.trsPaid = true; TRS_pay({ x: m.x, y: m.y, st: 2 }, TRS_KINDS.bites, heroOf(m.hitBy)); sfxAt('hnd_coins', m); } }
/** drawn as the game's own monsters are (drawFoe, 30-monsters-core.js), its eyes once more over the dark, and its tongue as far as it is out */
function TRS_drawBeast(m, r, alpha) {
  const B = m.body, rig = B.rig, view = r.view, s = m.scale || 1, ol = OPT.outlines !== false && !(PERF.low && !m.elite), ice = ailIce(m); let [fl, fm, oc] = foeTint(m); if (!fl && ice > 0 && ice < 1) { fl = '#7cc4ea'; fm = .56 * ice; }   // (chilled, and as the ice comes over it: as much as the others are drawn through it)
  r.shadow(m.x, m.y, 9 * s * (m.z > 0 ? Math.max(.5, 1 - m.z * .02) : 1), .5 * alpha); if (m.alive && m.elite) r.decal(() => r.groundRing(m.x, m.y, m.r * s + 4, m.elite === 2 ? '#ffc040' : '#6a9aff', .6 + .3 * Math.sin(game.time * 5)), { emissive: .6 }); if (r.gpu) L.caster(m.x, m.y, 5 * s, 14 * s);
  r.actor(m.x, m.y, m.z, (g, ox, oy) => rig.draw(g, ox, oy, view, ice === 1), { every: fl ? 1 : ailKept(m), key: m, flash: fl, flashMix: fm, alpha, outline: ol || !!fl || oc === FLASH_LINE, outlineColor: oc, rim: ol });
  for (const id of m.affixes) { const A0 = REG.affixes[id]; if (A0 && A0.draw && m.alive) A0.draw(m, r); } if (!m.alive) return;
  if (rig.lid > 12 && alpha > .3 && ice < 1 && Math.cos(m.facing) * view.fx + Math.sin(m.facing) * view.fy > .1) { const zm = view.zoom || 1; for (const [x, y, z] of rig.eyes()) r.queue(m.x + x, m.y + y, m.z + z, g => { const [a, b] = TRS_pt(r, m.x, m.y, x, y, z + m.z); px.glow(g, 1); r.glowDisc(g, a, b, 2.4 * zm, '#ffb030', .3); px.dot(g, a, b, '#fff0a0'); }, { emissive: foeGlowSeen(m.x + x, m.y + y, m.z + z), bias: .05 }); }
  if (m.trsLash > 2) TRS_drawTongue(m, r, m.trsLash, m.trsWay || 0);
}
/** the tongue, len out along the way it went, a piece at a time so that whoever stands beside it is before it or behind it; stuck to him (trsGot) it is taut, and at his belt */
function TRS_drawTongue(m, r, len, way) {
  const got = m.trsGot > 0, c = Math.cos(way), s = Math.sin(way), ppu = r.view.scale || 1, n = Math.max(2, Math.ceil(len / 9)), at = k => { const d = 6 + (len - 6) * k, w = Math.sin(k * 7 - game.time * 40) * (got ? .5 : 1.6) * (1 - k) * k * 3; return [m.x + c * d - s * w, m.y + s * d + c * w, (m.z || 0) + 9.5 + (got ? 4 : -3.5) * k + Math.sin(k * Math.PI) * (got ? -1 : 2)]; };
  for (let i = 0; i < n; i++) { const A0 = at(i / n), B0 = at((i + 1) / n), last = i === n - 1, w0 = (2.1 - .8 * i / n) * ppu, w1 = (2.1 - .8 * (i + 1) / n) * ppu; r.queue((A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2, A0[2], g => { const a = TRS_pt(r, A0[0], A0[1], 0, 0, A0[2]), b = TRS_pt(r, B0[0], B0[1], 0, 0, B0[2]), T = E.tones('#d8506a'); BST_limb(g, a, b, w0, w1, T, false, BST_OL); if (last) BST_limb(g, b, [b[0] + (b[0] - a[0]) * .1, b[1] + (b[1] - a[1]) * .1], w1 * 1.7, w1 * 1.7, T, false, BST_OL); }); }
}

/* ---------- it wakes ---------- */
/** chest t, one that bites, is woken by h: 'struck' first, or 'hand': he has reached in. On every copy; the monster itself is the host's */
function TRS_wake(t, h, how, ang = 0) {
  if (t.st) return; const S = TRS_of(ED.L); MOV.applied = true; TRS_cardOff(t.x, t.y); S.open++; t.by = h; t.ang = ang; t.t = 0; t.hittable = false; t.mapColor = null; t.wob = 1; handsEvent('found', { h: h || nearestHero(t.x, t.y), what: 'mimic', thing: t });
  if (how === 'hand' && h) { t.st = 3; TRS_bitten(h, t); return; }
  t.st = 4; t.solid = false; if (ED.net === 'client') return; const m = TRS_rouse(t, h); if (!m) return; applyStatus(m, 'stun', 0); if (m.st.stun) m.st.stun.t = 2.2; m.z = .5; m.vz = 95; m.air = true; m.vx = Math.cos(ang) * 40; m.vy = Math.sin(ang) * 40; m.flash = .12; m.trsPaid = true;
  TRS_startled(t.x, t.y); TRS_pay(t, TRS_KINDS.bites, h, { wide: 3.4, up: 170 });   // (all it ever ate, there and then)
}
/** the monster in the chest's place, awake */
function TRS_rouse(t, h) { const m = spawnMonster('mimic', t.x, t.y, { instant: true, scale: t.size }); if (!m) return null; m.trsFed = true; m.ai.aware = true; m.facing = t.facing; m.cool = .5; m.body.update(0, m); if (h && ED.heroes.length > 1) { m.tgt = h; m.tgtT = game.time + .5; } return m; }
/** it shrieks, and splinters and coins fly (one of NET_MAKERS) */
function TRS_startled(x, y) { TRS_quiet(() => { P.impact(x, y, 10, 9, '#ffe070'); P.bits(x, y, 8, 12, ['#8a5230', '#b07a4a', '#ffd36a']); P.ring(x, y, 3, 34, '#ff8a6a', .35); P.dust(x, y, 0, 7, { speed: 50 }); }); sfxAt('bst_screech', { x, y }, { vol: .5, pitch: 1.7 }); sfxAt('hnd_coins', { x, y }); shake(3); game.freeze(.05); }
/** hero h has his boot in it: it worries him for half a second (two tugs, he on the other leg heaving back from each: TRS_TUGS), and with the third throws him off on his back. Nothing else reaches him meanwhile */
const TRS_BITE = { hold: .52 };
function TRS_bitten(h, t) {
  const a = angTo(h, t), u = t.use; let q = 0, pulled = false; sfxAt('hnd_bite', t); sfxAt('hnd_burst_wood', t, { vol: .3, pitch: 1.4 }); shake(4); game.freeze(.06); TRS_quiet(() => { P.impact(lerp(h.x, t.x, .6), lerp(h.y, t.y, .6), 9, 9, '#ffb08a'); P.sparks(t.x, t.y, 9, 8, a + Math.PI, { color: '#ffd36a' }); }); handsEvent('seized', { h, by: t, how: 'jaws' }); h.inv = Math.max(h.inv, TRS_BITE.hold + .05);
  return startAction(h, { name: 'TRS_bitten' /* not words */, atUse: u, cancel: false, interrupt: false, noDown: true, moveK: 0, face: a, quiet: true, rig: { bitten: .001, expr: 'shout' },
    update(dt) {
      q += dt; this.t = q; const x = Math.min(1, .001 + q / TRS_BITE.hold), k = TRS_tug(x)[0]; h.vx = h.vy = 0; this.rig = { bitten: x, expr: 'shout' };
      if (k > .5 && !pulled) { sfxAt('hnd_struggle', h, { vol: .5 }); sfxAt('hnd_body_wood', t, { vol: .4, pitch: 1.4 }); shake(1.8); TRS_quiet(() => P.dust(h.x, h.y, 0, 3, { speed: 34 })); } pulled = k > .5;   // (at each tug)
      if (q < TRS_BITE.hold) return true; this.noDown = false; asWorld(() => TRS_spits(t, h, a), u); return h.act !== this;
    } });
}
/** it has had enough of him: up it gets, and he goes flying (the host's to say) */
function TRS_spits(t, h, a) {
  if (t.st !== 3) return; if (ED.net === 'client') return; t.st = 4; t.solid = false; const m = TRS_rouse(t, h); if (!m) return; m.z = .5; m.vz = 90; m.air = true; m.facing = a + Math.PI; TRS_startled(t.x, t.y); if (!h.alive || h.dead) return; h.inv = 0;
  dealDamage(h, { src: m, amount: m.dmg * 1.3, el: 'phys', kb: 220, ang: a + Math.PI, knockdown: true, tags: ['bite'] }); handsEvent('freed', { h, by: m, why: 'force' /* not words */ });
}
/** while it has him: it has come round to him, whichever side he reached in from, and chews (drawn by TRS_drawMaw); he is let go of if he is gone from it by any other way (his fall, the level left) */
function TRS_jaws(t, dt) { t.chew = (t.chew || 0) + dt; const h = t.by; if (h) t.facing = E.approachAng(t.facing, angTo(t, h), dt * 40); if (ED.net === 'client') return; if (t.chew > TRS_BITE.hold + .3 || !h || !h.act || h.act.name !== 'TRS_bitten') { if (t.st === 3) { t.st = 4; t.solid = false; TRS_rouse(t, h); TRS_startled(t.x, t.y); } } }
/** the chest with him in its jaws, by the clock of his own body: each tug drags it back and round, its lid hard down. (Drawn as the chest is, r.shape: a low thing, through which his outline need not show) */
function TRS_drawMaw(t, r) {
  const his = t.by && t.by.rigState && t.by.rigState.bitten, [k, s] = TRS_tug(clamp(his > 0 ? his : (t.chew || 0) / TRS_BITE.hold, 0, 1)), a = t.facing, f = Math.round((a + s * .34) / TAU * 32) / 32 * TAU, x = t.x - Math.cos(a) * 3 * k, y = t.y - Math.sin(a) * 3 * k;
  r.shape('trsmaw:maw', x, y, 0, { facing: f, scale: t.size, params: { lid: k > .5 ? 16 : 24, up: 0, tng: 0, eye: 1 } }); L.add(x, y, 10, 40, .8, { color: '#ffb050' });
}
