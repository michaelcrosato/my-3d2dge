/* =============================================================================
 * THE BULWARK'S SHIELD, for anybody (no art): a shield of oak and iron, that a Bulwark (31-monsters.js) has on its arm until somebody takes it off.
 *   HOW IT COMES OFF: a parry of its blow (28b-guard.js), its guard broken for the second time by whatever breaks it, or its death (an illusion of one leaves none). It flies off the arm, rings on the floor and lies there
 *     SHD.lies seconds. A Bulwark without it stops nothing any more, thrusts, and is quicker on its feet (m.SHD_off).
 *   THE USE BUTTON snatches it up, in the midst of a fight too, and he has it on his left arm: no key to hold, it takes SHD.blocks blows from ahead for him, whatever a guard can stop (GRD_through), with no ember and no
 *     parry; each leaves its mark on it, and with the last it bursts.
 *   THE SAME BUTTON throws it: flat and spinning through everybody in a line, TUNE.shieldThrow each, off their feet, till it meets a wall or has gone SHD.far, and it lies there spent. (The brief has his attack held for that.
 *     Whoever keeps his attack down all through a fight, and that is most, would have thrown it as he took it up: so it is the button that throws all else he picks up, 23b-throw.js, 48a-hands-a.js; and a press that is one of
 *     a run of them that has done something already, a finisher, the taking up of the shield itself, does not throw it: HNA_presses.) What else that button has for him comes before it.
 *   One thing in that hand: with a light in it he takes no shield, and as he takes up a light the shield falls beside him; one who takes up a keg or a foe has it on his arm still, behind whatever he does.
 *     Homeward (41b-return.js) turns the same shield back at the wall or at its reach. The hand must be free. The marks of its blows stay on it and each target counts once for the whole flight.
 * THE THING SHD_shield: st says where it is: 0 off somebody's arm and in the air, 1 lying, 2 on the arm of `by`, 3 thrown, 4 spent. h.SHD_on: the one he has. It is made in play, so it is born on every copy of a shared world
 * (netFile: born, make). He takes it with him down the stairs; in the town he has none, and back through the portal it is on his arm again.
 * BODIES. The Wanderer: up from the floor in his hand (SHD_brings), then the engine's kite on his arm in its own colours (SHD_kite), a claim on the left arm of rank 40, and as a blow lands the shield comes up and he goes into his knees (pose 'shield', guardHit). Codex holds
 * it before its folio, Dan on the back of a scythe: it is drawn in the world there. The state's words: shieldOn (how many blows it is good for), shieldHue (the colour of its field).
 * Private names start with SHD_. Its words are lines (31a-taken-shield.lines.json: shield.*).
 * ============================================================================= */
/** blocks: how many blows it takes; half: how far to either side it covers; lies: how long it lies there (s); far, speed: how it is thrown; snatch: how long he takes to take it up, leaves: when in the throw it leaves his hand (s); up: how long
 *  it is up before him after a blow; near: from how near it is offered; brings: how long it is on its way from the floor to the Wanderer's arm (s) */
const SHD = { blocks: 3, half: 1.15, lies: 60, far: 200, speed: 390, snatch: .24, leaves: .17, up: .4, near: 14, wide: 9, brings: .12 };
/** its outline in its own plane, [to its right, up], as it is on the Bulwark's arm (MON_drawShield) */
const SHD_FORM = [[-4.3, 5.6], [-2.15, 6.3], [2.15, 6.3], [4.3, 5.6], [4.1, -1.4], [0, -7.4], [-4.1, -1.4]], SHD_IRON = '#b9c1cf', SHD_TRIM = '#d0a85a', SHD_HUE = '#2e4a78';
/** painted on canvas g: at(u, v, out) => a point of it there; front: its face is seen; hue: its field; n: how many blows it is good for still (0: spent) */
function SHD_paint(g, at, front, hue, n, w = 1) {
  const rim = E.tones(SHD_IRON), t = E.tones(hue), b = E.tones(SHD_TRIM), wood = E.tones('#6a4a30'), all = (k, o) => SHD_FORM.map(([u, v]) => at(u * k, v * k, o)); px.poly(g, all(1, -.5), rim.deep); px.poly(g, all(1, .4), front ? rim.base : rim.sh);
  if (!front) { px.poly(g, all(.84, -.6), wood.sh); for (const u of [-1.6, 0, 1.6]) { const p = at(u, 4.6, -.6), q = at(u, -4.6, -.6); px.line(g, p[0], p[1], q[0], q[1], wood.deep); } const p = at(-3, 1, -.7), q = at(3, 1, -.7); px.line(g, p[0], p[1], q[0], q[1], '#3a2418', 2 * w); return; }
  px.poly(g, all(.84, .5), t.sh); px.poly(g, all(.74, .5), t.base); const l = (a, c, col, k = w) => { const p = at(a[0], a[1], .6), q = at(c[0], c[1], .6); px.line(g, p[0], p[1], q[0], q[1], col, k); }; l([0, 5.2], [0, -5.8], b.base); l([-3.4, 1.2], [3.4, 1.2], b.base); const m = at(0, 1.2, 1.3); px.disc(g, m[0], m[1], 1.1 * w, rim.lt); px.dot(g, m[0] - .5, m[1] - .5, '#ffffff');
  if (n < 3) { l([-3.6, 4.6], [-1.2, 2.6], '#160f18'); l([-1.2, 2.6], [-1.9, .4], '#160f18'); } if (n < 2) { l([3.4, -1], [.8, -2.2], '#160f18'); l([.8, -2.2], [1.4, -4.6], '#160f18'); l([2.8, 4.8], [1.5, 3.2], '#160f18'); }   // (the marks of the blows it has taken)
}
/** drawn in the world with its middle at (x, y, z): faced yaw, laid back by lay (0 upright, 1 flat, its face up), turned in its own plane by roll. top: -99 in a hero's hand and flat on the floor, where it hides him from nobody
 *  (r.actor's: his silhouette shone through it, and made it glass) */
function SHD_draws(r, x, y, z, yaw, lay, roll, hue, n, alpha = 1, top) {
  if (!r.visible(x, y, z, 24, 24, 24)) return; const l = lay * Math.PI / 2, cy = Math.cos(yaw), sy = Math.sin(yaw), cl = Math.cos(l), sl = Math.sin(l), cr = Math.cos(roll), sr = Math.sin(roll), U = [-sy, cy, 0], V = [-sl * cy, -sl * sy, cl], N = [cl * cy, cl * sy, sl];
  const at = (u, v, out = 0) => { const a = u * cr - v * sr, b = u * sr + v * cr; return r.w(x + U[0] * a + V[0] * b + N[0] * out, y + U[1] * a + V[1] * b + N[1] * out, z + V[2] * b + N[2] * out); }, A = at(0, 0), B = at(6, 0), C = at(0, 6), front = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) > 0;
  r.shadow(x, y, 4 + 2 * lay, .42); r.actor(x, y, z, (g, ox, oy) => { const [X, Y] = r.w(x, y, z); SHD_paint(g, (u, v, c) => { const p = at(u, v, c); return [ox + p[0] - X, oy + p[1] - Y]; }, front, hue, n, Math.max(1, Math.round((r.view.zoom || 1) * .9))); }, { outline: OPT.outlines !== false, rim: false, alpha, top });
}
/** is t on its way from the floor to his arm still. The engine takes a hand that a point has yet for a busy one, and would bring the new thing round from his back: it was gone from the floor and nowhere for a fifth of a second. So it is drawn in his
 *  hand until that has let go (SHD_drawThing), and then on his arm */
const SHD_brings = t => !!t && t.t < SHD.brings;
// on the Wanderer's arm: the engine's kite, in this one's colours and with its marks
E.Humanoid.off('SHD_kite' /* not words */, Object.assign({}, E.Humanoid.offs.kite, { draw(w) {
  const n = w.rig.SHD_n || 3, hue = w.rig.SHD_hue || SHD_HUE, C = Object.assign({}, w.C, { field: w.rig.SHD_hit > 0 ? '#f0ece0' : hue, trim: SHD_TRIM, steel: SHD_IRON }); E.Humanoid.offs.kite.draw(Object.assign(Object.create(w), { C })); if (!w.front || w.edge || n > 2) return;
  w.push(w.mid + .05, () => { const l = (a, b) => { const p = w.at(a[0], a[1], .6), q = w.at(b[0], b[1], .6); px.line(w.g, p[0], p[1], q[0], q[1], '#160f18'); }; l([-3, 3.8], [-1, 2]); l([-1, 2], [-1.6, 0]); if (n < 2) { l([2.8, -.6], [.6, -1.8]); l([.6, -1.8], [1.2, -4]); } });
} }));
def('leftArm', 'taken', { rank: 40, rate: [16, 9], state(h, s) { const t = h.SHD_on; if (t) { s.shieldOn = t.n; s.shieldHue = t.hue; if (h.SHD_upT > 0 && !h.act && h.rig instanceof E.Humanoid) { s.pose = 'shield'; s.guardN = h.SHD_blows; s.guardHit = h.SHD_hard; } } if (s.shieldOn > 0 && !s.off && !SHD_brings(t)) s.off = 'SHD_kite' /* not words */; },
  want(h, s) { const R = h.rig; if (!(s.shieldOn > 0)) return 0; R.SHD_n = s.shieldOn; if (typeof s.shieldHue === 'string' && /^#[0-9a-f]{6}$/i.test(s.shieldHue)) R.SHD_hue = s.shieldHue; if (s.guardN !== R.SHD_g) { R.SHD_g = s.guardN; R.SHD_hit = .06; } R.SHD_hit = Math.max(0, (R.SHD_hit || 0) - 1 / 60); return s.swim || s.hang || s.hold || s.swing || h.dodgeT > 0 || s.pose === 'shield' ? null : 1; },
  pose: (h, s, J, o) => { const k = o.size || 1; return [[J.shL[0] + 5.6 * k, J.shL[1] + 1.2 * k, J.shL[2] - 3.4 * k], [-.2, -1, -.5]]; } });   // (before his chest, a little to his left, wherever he runs)
def('moves', 'shield_on', { word: 'shieldOn', state: { shieldOn: 3, shieldHue: SHD_HUE }, secs: .3, much: () => 1, rate: [14, 9], rank: 1.5, gives: 'hand', like: { pose: 'block' },
  codex: (x, t, s, rig) => ({ L: [9, 3.5, 20 + .3 * Math.sin(rig.t * 3)], gripL: 1, palm: [.7, .5, .4] }), dan: () => ({ armL: [6.5, 1.5, -.5, 34, -30] }) });

/* ---------- the thing ---------- */
/** one of them, for level L0: o: { x, y, z, hue, n, st, vx, vy, vz } */
function SHD_make(L0, o) {
  const t = addThing(L0, Object.assign({ kind: 'SHD_shield' /* not words */, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 5, st: 0, n: SHD.blocks, hue: SHD_HUE, by: null, yaw: 0, roll: 0, lay: 0, t: 0, solid: false, hittable: false, ph: 0, mapColor: SHD_TRIM, update(dt, L1) { SHD_step(this, dt, L1); }, draw(r) { SHD_drawThing(this, r); } }, o));
  addUse(L0, { thing: t, fight: true, sight: false, get rank() { return t.st === 2 ? -2 : 0; },
    near(h, more) { if (t.st === 2) return t.by === h ? 0 : null; if (t.st !== 1 || h.SHD_on || h.HNA_l) return null; const d = Math.hypot(t.x - h.x, t.y - h.y); return d < h.r + SHD.near + more ? d : null; },
    can: h => (t.st === 2 ? t.by === h && !(h.act && !h.act.free && (h.act.holds || h.act.hold)) : t.st === 1 && !h.SHD_on && !h.HNA_l && !(h.act && !h.act.free && h.act.holds)),
    text: () => (t.st === 1 ? TX('shield.prompt.take') : t.t < 4 ? TX('shield.prompt.throw') : ''), verb: () => TX(t.st === 1 ? 'shield.verb.take' : 'shield.verb.throw'),
    press(h) { const R = HNA_presses(h), ran = R.did && !h.net; R.did = true; return t.st === 1 ? SHD_snatch(h, t) : ran ? false : SHD_throws(h, t); },   // (h.net: his own copy has judged)
    bot: () => t.st === 1 }); return t;
}
/** a Bulwark's shield comes off its arm (by hero h, or nobody; a: the way it flies). The host's to say */
function SHD_offArm(m, h, a, hard = 1) {
  if (MOV.off || ED.net === 'client' || !m || !m.arch || !(m.arch.tags || []).includes('shield') || m.SHD_off || m.MON_decoy || !ED.L || !ED.L.map || !mayPlace('shields' /* not words */)) return null; m.SHD_off = true; const w = (a === undefined ? m.facing + Math.PI : a) + (Math.random() - .5) * .7, v = (55 + 45 * Math.random()) * hard;
  const t = SHD_make(ED.L, { x: m.x + Math.cos(m.facing) * 5, y: m.y + Math.sin(m.facing) * 5, z: (m.z || 0) + 14, vx: Math.cos(w) * v, vy: Math.sin(w) * v, vz: 95 + 40 * hard, yaw: m.facing, hue: (m.pal && m.pal.cloth) || SHD_HUE }); sfxAt('hnd_guard_break', m, { vol: .7, pitch: 1.1 }); P.sparks(t.x, t.y, 14, 9, w, { color: '#ffe0a0', hot: '#ffffff' });
  handsEvent('broke', { what: 'shield', of: 'iron', x: t.x, y: t.y, by: h || undefined, thing: t }); return t;
}
BUS.on('kill', e => { const m = e.tgt; if (m && m.team === 'foe' && m.arch && !m.SHD_off && (m.arch.tags || []).includes('shield')) SHD_offArm(m, heroOf(e.src), e.hit && e.hit.ang, .6); });
function SHD_step(t, dt, L0) {
  t.t += dt; const M = L0 && L0.map; if (t.st === 2) { const h = t.by; if (h && h.SHD_kept && !h.SHD_on) { h.SHD_kept = null; h.SHD_on = t; } if (!h || h.dead || !h.alive || h.SHD_on !== t || !ED.heroes.includes(h)) { SHD_drops(t); return; } t.x = h.x; t.y = h.y; t.z = 10; if (h.HNA_l) SHD_drops(t); return; }   // (SHD_kept: he is back through the portal, in the level that waited for him. A player who had left the party had it on his arm for good: Codex's hung in the air)
  if (t.st === 0) {   // off an arm, turning over as it flies; it rings on the floor and spins out there
    t.vz -= 420 * dt; const nx = t.x + t.vx * dt, ny = t.y + t.vy * dt; if (M && M.heightAt(nx, ny) > t.z) { t.vx *= -.4; t.vy *= -.4; } else { t.x = nx; t.y = ny; } t.z += t.vz * dt; t.roll += dt * 9; t.lay = approach(t.lay, 1, dt * 1.7); t.yaw += dt * 5;
    if (t.z <= .6) { t.z = .6; if (M && M.floorAt(t.x, t.y) === 'pit') { if (ED.net !== 'client') t.dead = true; return; } if (t.vz < -60) { t.vz *= -.32; t.vx *= .5; t.vy *= .5; sfxAt('clang', t, { vol: .5, pitch: 1.2 }); P.sparks(t.x, t.y, 2, 5, null, { color: '#ffe0a0', hot: '#ffffff' }); } else { t.st = 1; t.lay = 1; t.t = 0; t.vx = t.vy = t.vz = 0; sfxAt('clang', t, { vol: .3, pitch: 1.5 }); if (M && !botWalkable(L0, t.x, t.y)) { const p = MOV_ashore(L0, t.x, t.y, 5); if (p) { t.x = p.x; t.y = p.y; } } } } return;
  }
  if (t.st === 3) { if (!t.RTN || !RTN_step(t.RTN, dt)) SHD_flies(t, dt, L0); return; }
  if (t.st === 4) { if (t.t < .5) { t.roll += dt * 14 * (1 - t.t / .5); t.z = Math.max(.6, t.z - 60 * dt); } if (t.t > 7 && ED.net !== 'client') t.dead = true; return; }
  if (t.t > SHD.lies && ED.net !== 'client') t.dead = true;
}
/** it falls beside him who had it: his other hand's business, his death, or his leaving the party */
function SHD_drops(t) { const h = t.by; if (h && h.SHD_on === t) h.SHD_on = null; t.by = null; t.st = 0; t.t = 0; t.z = 10; t.vz = 40; t.vx = (Math.random() - .5) * 50; t.vy = (Math.random() - .5) * 50; t.lay = .2; t.mapColor = SHD_TRIM; }
function SHD_drawThing(t, r) {
  if (t.st === 2) { const h = t.by; if (!h || !h.rig || h.dead) return; if (h.act?.RTN?.obj === t && (SHD_brings(t) || (h.rig instanceof E.Humanoid && !h.rig.tip('L')))) { const p = h.rig.hand('L'), k = 1 - E.ease.inOut(Math.min(1, t.t / SHD.brings)); SHD_draws(r, p[0], p[1], p[2] * MOV_tall(r.view), h.facing - .78 * k, .2 * k, 0, t.hue, t.n, 1, -99); } else if (!(h.rig instanceof E.Humanoid)) SHD_carried(r, h, t.hue, t.n); else if (SHD_brings(t)) { const u = E.ease.inOut(t.t / SHD.brings), p = h.rig.hand('L'); SHD_draws(r, p[0], p[1], p[2] * MOV_tall(r.view), E.lerpAng(t.yaw, h.facing, u), 1 - u, E.lerpAng(t.roll, 0, u), t.hue, t.n, 1, -99); } return; }
  const fade = t.st === 4 ? clamp((7 - t.t) / 1.5, 0, 1) : t.st === 1 ? clamp((SHD.lies - t.t) / 2, 0, 1) : 1;
  if (t.st === 1) { const b = .5 + .5 * Math.sin(game.time * 3 + t.x), near = nearestHero(t.x, t.y), on = near && !near.SHD_on && Math.hypot(near.x - t.x, near.y - t.y) < 90; if (on) r.decal(() => { r.groundRing(t.x, t.y, 9 + b, ART_LIGHT, .35 + .3 * b); }, { emissive: .5 }); }
  SHD_draws(r, t.x, t.y, t.RTN?.back ? t.z * lerp(1, MOV_tall(r.view), t.RTN.u) : t.z, t.yaw, t.lay, t.roll, t.hue, t.st === 4 ? 0 : t.n, fade, t.st === 1 || t.st === 4 ? -99 : undefined);
}
/** in the hand of Codex or on the scythe of Dan: before the body, the way it faces, as high as the body is drawn there (E.charView: a steep view shows a figure taller than the world) */
function SHD_carried(r, h, hue, n) {
  const s = h.rigState; if (!s || h.dodgeT > 0 || s.guarding > 0 || !r.visible(h.x, h.y, 0, 30, 30, 50)) return; const V = E.charView ? E.charView(r.view) : r.view, f = h.facing, c = Math.cos(f), q = Math.sin(f), p = h.rig.hand('L'), m = h.SHD_upT > 0 ? .75 : .35, X = lerp(p[0] - h.x, c * 11, m) + c * 3, Y = lerp(p[1] - h.y, q * 11, m) + q * 3, Z = lerp(p[2] - (h.z || 0), 17, m);
  const at = (u, v, o = 0) => V.p(X - q * u + c * o, Y + c * u + q * o, Z + v), A = at(0, 0), B = at(6, 0), C = at(0, 6), front = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) > 0;
  r.actor(h.x, h.y, h.z || 0, (g, ox, oy) => SHD_paint(g, (u, v, o) => { const w = at(u, v, o); return [ox + w[0], oy + w[1]]; }, front, hue, n, Math.max(1, Math.round((r.view.zoom || 1) * .9))), { outline: OPT.outlines !== false, rim: false, top: -99, bias: V.depth(X, Y, 0) > 0 ? .8 : -.8, flash: h.SHD_upT > SHD.up - .06 ? '#ffffff' : undefined });
}

/* ---------- on his arm ---------- */
/** he snatches it up off the floor, on the run: a hand down to it, and it is on his arm */
function SHD_snatch(h, t) {
  MOV.applied = true; const u = t.use; let has = false; sfxAt('hnd_grip', h);
  return !!startAction(h, { name: 'SHD_snatch' /* not words */, atUse: u, cancel: true, moveK: .6, face: angTo(h, t), rig: Object.assign({ pose: 'crouch' /* not words */ }, E.contact('handL', [t.x, t.y, 2])), update(dt) {
    this.t += dt; if (!has && this.t >= SHD.snatch * .55) { has = true; asWorld(() => { if (t.st === 1) SHD_wears(h, t); }, u); this.rig = {}; this.free = true; sfxAt('hnd_blade_shield', h, { vol: .35, pitch: 1.3 }); } return this.t < SHD.snatch; } });
}
/** it is his: hero h has thing t on his arm */
function SHD_wears(h, t) { if (h.SHD_on && h.SHD_on !== t) SHD_drops(h.SHD_on); t.st = 2; t.by = h; t.t = 0; t.mapColor = null; h.SHD_on = t; h.SHD_upT = .3; h.SHD_blows = (h.SHD_blows || 0); h.SHD_hard = 0; P.ring(h.x, h.y, 4, 18, ART_LIGHT, .25); }
/** what comes at hero h from ahead meets it (20-hero.js heroBeforeHit): what is left of amt for him */
function SHD_stops(h, hit, amt) {
  const t = h.SHD_on; if (!t || t.st !== 2 || MOV.off || GRD_through(hit) || h.dodgeT > 0) return amt; const a = GRD_from(h, hit); if (a === null || Math.abs(E.angDiff(h.facing, a)) > SHD.half) return amt; const w = GRD_weight(h, amt, hit); t.n--; const n = t.n; if (ED.net === 'host') asWorld(() => SHD_rings(h, a, w, n)); else SHD_rings(h, a, w, n);
  if (n <= 0) { h.SHD_on = null; t.by = null; t.dead = true; handsEvent('broke', { what: 'shield', of: 'iron', x: h.x, y: h.y, by: hit.src || undefined, thing: t }); } return 0;
}
/** what is seen of a blow on it, w heavy, from the way a, with n more to go. One of NET_MAKERS */
let SHD_rings = (h, a, w, n) => {
  if (!h) return; const x = h.x + Math.cos(a) * 9, y = h.y + Math.sin(a) * 9, z = 14 * MOV_tall(game.view); h.SHD_upT = SHD.up; h.SHD_blows = (h.SHD_blows || 0) + 1; h.SHD_hard = w; P.sparks(x, y, z, Math.round(6 + 8 * w), a, { color: '#ffe0a0', hot: '#ffffff' }); P.impact(x, y, z, 5 + 4 * w, '#fff2c4'); sfxAt('hnd_blade_shield', h, { vol: .7 + .3 * w, pitch: .85 }); shake(1 + 2 * w); game.freeze(.025 + .02 * w); knock(h, a + Math.PI, 40 + 90 * w);
  if (n > 0) { P.bits(x, y, z, 3, ['#6a4a30', '#8a6a48', SHD_IRON]); return; } sfxAt('hnd_guard_break', h); sfxAt('hnd_burst_wood', h, { vol: .8 }); P.bits(x, y, z, 18, ['#6a4a30', '#8a6a48', SHD_IRON, SHD_TRIM, '#4a3424']); P.ring(h.x, h.y, 4, 26, '#fff2c4', .3); shake(3);
};
BUS.on('step', e => { for (const h of ED.heroes) if (h.SHD_upT > 0) h.SHD_upT -= e.dt; }, 'global');

/* ---------- thrown ---------- */
/** flung flat off his arm to where he aims: the shoulder behind it, and it is gone */
function SHD_throws(h, t) {
  if (t.st !== 2 || t.by !== h || (h.act && !h.act.free && h.act.cancel !== true)) return false; MOV.applied = true; const man = h.rig instanceof E.Humanoid, B = E.MOVES.shieldbash, T = B.wind + B.active + B.recover; let gone = false, a = SHD_aim(h);
  return !!startAction(h, { name: 'SHD_throws' /* not words */, atUse: t.use, cancel: true, moveK: .2, face: a, interrupt: false, rig: {}, update(dt) {
    this.t += dt; const q = this.t, ph = q < B.wind ? 'wind' : q < B.wind + B.active ? 'active' : 'recover', u = ph === 'wind' ? q / B.wind : ph === 'active' ? (q - B.wind) / B.active : (q - B.wind - B.active) / B.recover; if (!gone) a = this.face = SHD_aim(h); h.facing = E.approachAng(h.facing, a, dt * 25);
    this.rig = man ? { attack: SKM_st(B, ph, u), expr: 'shout' } : { guardBash: clamp(q / T, .001, 1) }; if (!gone && q >= SHD.leaves) { gone = true; this.free = true; asWorld(() => SHD_lets(h, t, a), t.use); sfxAt('hnd_whoosh', h, { pitch: .9 }); sfxAt('hnd_heave', h, { vol: .5, pitch: h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1.1 }); h.rig.kick(3); } return q < T; } });
}
/** the way hero h would throw it: where he points, or, with no way of his own to point, the way with the most of them in a line */
function SHD_aim(h) {
  const I = heroInput(h); if (h.bot || h.net || !I || I.aimSource === 'mouse' || (I.aimSource === 'pad' && I.padAim)) return h.aim; const S = MOV_stick(h), push = Math.hypot(S[0], S[1]) > .3, a0 = push ? Math.atan2(S[1], S[0]) : h.aim; let best = a0, most = 0;
  for (const m of ED.foes) { if (!aimable(m)) continue; const a = angTo(h, m), d = Math.hypot(m.x - h.x, m.y - h.y); if (d > SHD.far * .9 || Math.abs(E.angDiff(a0, a)) > (push ? .6 : 1.4)) continue; const n = SHD_line(h, a).length - Math.abs(E.angDiff(a0, a)) * .5; if (n > most) { most = n; best = a; } } return best;
}
/** who stands in its line from hero h along a */
const SHD_line = (h, a) => ED.foes.filter(m => { if (!aimable(m)) return false; const dx = m.x - h.x, dy = m.y - h.y, k = dx * Math.cos(a) + dy * Math.sin(a), s = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return k > 0 && k < SHD.far && s < SHD.wide + m.r; });
function SHD_lets(h, t, a) {
  if (t.st !== 2 || t.by !== h) return; h.SHD_on = null; t.by = null; t.st = 3; t.t = 0; t.x = h.x + Math.cos(a) * 9; t.y = h.y + Math.sin(a) * 9; t.z = 11; t.yaw = a; t.lay = 1; t.roll = 0; t.vx = Math.cos(a) * SHD.speed; t.vy = Math.sin(a) * SHD.speed; t.went = 0; t.met = new Set(); t.thrower = h; RTN_away(h, t, t);
  handsEvent('hurled', { thing: t, by: h, ang: a });
}
function SHD_flies(t, dt, L0) {
  const M = L0.map, a = Math.atan2(t.vy, t.vx), d = SHD.speed * dt, x = t.x + Math.cos(a) * d, y = t.y + Math.sin(a) * d, wall = M && M.heightAt(x + Math.cos(a) * 5, y + Math.sin(a) * 5) > t.z; t.roll += dt * 26; t.went = (t.went || 0) + d; t.z = 10; if (Math.random() < dt * 60) P.add({ kind: 'spark', x: t.x, y: t.y, z: t.z, vx: -t.vx * .2, vy: -t.vy * .2, vz: 10, g: 120, drag: 3, max: .2, color: '#ffe0a0', hot: '#ffffff' });
  if (!wall) { t.x = x; t.y = y; SHD_hits(t, a); }
  const stop = L0.things.some(o => o.solid && !o.dead && o.kind !== 'keg' && Math.hypot(o.x - t.x, o.y - t.y) < (o.r || 5) + 5); if (!wall && !stop && t.went < SHD.far) return;
  if (wall || stop) { sfxAt('clang', t, { pitch: .8 }); P.sparks(t.x, t.y, 9, 16, a + Math.PI, { color: '#ffe0a0', hot: '#ffffff' }); P.bits(t.x, t.y, 9, 8, ['#6a4a30', '#8a6a48', SHD_IRON]); shake(2.5); const b = a + Math.PI + (Math.random() - .5); t.x += Math.cos(b) * 7; t.y += Math.sin(b) * 7; }
  if (t.RTN && RTN_turn(t.RTN)) return;
  SHD_spent(t, M);
}
/** Everybody it meets, once, on either leg of the flight. */
function SHD_hits(t, a) {
  const h = t.thrower; if (ED.net !== 'client' && h) { if (!t.met) t.met = new Set();
    asHero(h, () => eachEnemy('hero', t.x, t.y, SHD.wide, u => { if (t.met.has(u) || (u.z || 0) > 24) return; t.met.add(u); const q = heroHit(h, TUNE.shieldThrow, { el: 'phys', tags: ['proj', 'body'], kb: 210, extra: { ang: a, up: 72, stun: .5 } }); q.fells = true; q.heavy = true; dealDamage(u, q); P.impact(u.x, u.y, 12, 11, '#fff2c4'); sfxAt('hnd_blade_shield', u, { vol: .9, pitch: 1.1 }); shake(2.4); game.freeze(.04); }));   // (his doing, asHero: in versus it went straight through his rivals)
    eachThing(t.x, t.y, SHD.wide - 2, o => { if (t.met.has(o)) return; t.met.add(o); if (o.soft) softHit(o, t.x, t.y); else hitThing(o, heroHit(h, TUNE.shieldThrow, { el: 'phys', tags: ['proj'], extra: { ang: a } })); }); }
}
function SHD_spent(t, M) {
  if (t.RTN) t.RTN = null; t.st = 4; t.t = 0; t.n = 0; t.vx = t.vy = 0; t.mapColor = null; if (M && M.floorAt(t.x, t.y) === 'pit' && ED.net !== 'client') t.dead = true;
}
// down the stairs it goes with him
BUS.on('levelEnd', () => { for (const h of ED.heroes) { h.SHD_kept = h.SHD_on && !h.dead && !ED.net ? [h.SHD_on.n, h.SHD_on.hue] : null; h.SHD_on = null; h.SHD_upT = 0; } }, 'global');
BUS.on('levelStart', () => { for (const h of ED.heroes) { const K = h.SHD_kept; h.SHD_kept = null; if (K && ED.L && ED.L.kind === 'level' && !MOV.off && !h.SHD_on) { const t = SHD_make(ED.L, { x: h.x, y: h.y, n: K[0], hue: K[1] }); SHD_wears(h, t); t.t = 9; } } }, 'global');
/** a show's autopilot throws it where there are two in a line (93-autopilot.js) */
def('shows', 'shield', { step(h, I, B, dt) {
  const t = h.SHD_on; if (!t || t.t < 2.5 || h.act || MOV.off) return false; let best = null, most = 1; for (const m of ED.foes) { if (!aimable(m) || Math.hypot(m.x - h.x, m.y - h.y) > SHD.far * .8) continue; const a = angTo(h, m), n = SHD_line(h, a).length; if (n > most && ED.L.map.los(h.x, h.y, m.x, m.y)) { most = n; best = a; } }
  if (best === null || useOf(h) !== t.use) return false; I.aimAt = [h.x + Math.cos(best) * 90, h.y + Math.sin(best) * 90]; h.aim = best; I.press('interact'); botDid('shield' /* not words */); return true;
} });
netFile({ things: { SHD_shield: { lerp: true, read: t => [netR1(t.x), netR1(t.y), t.st, netR1(t.z), t.n, t.by ? 1 + t.by.pid : 0, Math.round(t.yaw * 100) / 100],
  born: t => ({ x: netR1(t.x), y: netR1(t.y), z: netR1(t.z), v: [netR1(t.vx), netR1(t.vy), netR1(t.vz)], f: Math.round(t.yaw * 100) / 100, h: t.hue }),
  make: d => { const v = Array.isArray(d.v) ? d.v : []; return SHD_make(ED.L, { x: netNum(d.x), y: netNum(d.y), z: netNum(d.z), vx: netNum(v[0]), vy: netNum(v[1]), vz: netNum(v[2]), yaw: netNum(d.f), hue: typeof d.h === 'string' && /^#[0-9a-f]{6}$/i.test(d.h) ? d.h : SHD_HUE }); },
  put(t, r) {
    t.n = clamp(netNum(r[4], 3), 0, 9); const by = r[2] === 2 && r[5] ? netHero(r[5] - 1) : null; if (by) { if (t.by !== by) SHD_wears(by, t); return; } if (t.by) { if (t.by.SHD_on === t) t.by.SHD_on = null; t.by = null; }
    const st = netNum(r[2]); if (t.st !== st) { t.st = st; t.t = 0; if (st === 3) { t.yaw = netNum(r[6]); t.lay = 1; t.vx = Math.cos(t.yaw) * SHD.speed; t.vy = Math.sin(t.yaw) * SHD.speed; t.met = new Set(); } if (st === 1 || st === 4) t.lay = 1; } t.x = r[0]; t.y = r[1]; t.z = r[3]; },
  step(t, dt) { t.t += dt; if (t.st === 0) { t.roll += dt * 9; t.lay = approach(t.lay, 1, dt * 1.7); } else if (t.st === 3) t.roll += dt * 26; else if (t.st === 4 && t.t < .5) t.roll += dt * 14 * (1 - t.t / .5); } } },
  makers: { SHD_rings: [() => SHD_rings, f => { SHD_rings = f; }] }, local: { hero: ['SHD_upT' /* not words */, 'SHD_blows' /* not words */, 'SHD_hard' /* not words */], thing: ['roll', 'lay'] } });
/* a handle for tests and tools */
window.__edShield = { SHD, make: SHD_make, off: SHD_offArm, wears: SHD_wears, throws: SHD_throws, line: SHD_line };
