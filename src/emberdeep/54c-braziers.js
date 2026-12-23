/* =============================================================================
 * THE RIME DEEP'S BRAZIERS: they burn blue and give no warmth. Struck with fire (a bolt, a burning blade, a blast, whoever is alight that stands against it) one catches at once, from however far; and who has no fire strikes a
 * spark into it with his hands, as into a camp's cold ashes, in half a second. Then it burns red for the rest of the depth, and is two things there:
 *   a trap       a foe that is knocked, thrown or slides through it is set alight, by whoever sent it (BRZ_sears): the ice's own slam (46-mechanics-a.js, MKA_slam), of fire and with nothing to stop the body, which slides on burning. On this
 *                depth's ice every blow sends one sliding: to him who has lit the one behind them the pack comes to its fire.
 *   an island    in the cold: where a hero is chilled, or a foe that chills is in the depth (BRZ_cold), he kneels to it, his hands out, and the chill is gone from him and stays off for TUNE.brazierWarm seconds (a buff, warmth:
 *                applyStatus asks heroWarm, 05-elements.js). Elsewhere nothing there would chill him, and it is not offered.
 * Wherever the theme is frost, planned or composed (def('placers', 'braziers'): 17-hands.js). The brazier itself is the level's own torch as it was, its place and its light (L.torches, 50-levels-core.js; nobody is stopped by one); what is
 * added is a thing where it stands that a blow finds, and a use. A shot flies on past it, and once it burns no blow knows of it any more.
 * In a shared world its record is whether it burns red; each copy lights its own, and the host says who is set alight. Its words are lines (54c-braziers.lines.json). Private names start with BRZ_. Tests: tools/hands/braziers.mjs.
 * ============================================================================= */
const BRZ = { red: '#ff9a4a', radius: 132, i: 1.35, down: .2, spark: .3, hold: .6, up: .24, fast: 95, tall: 10 };   // (the light it gives once it burns red; the seconds he is at it: down to it, a spark struck into a blue one, his hands out to it, up again; how fast a body has to come to be set alight, as the ice's slam has it; how far its flames stand over the bowl)
/** is hero h warm yet: he has knelt to one a while ago, and no chill takes hold of him */
const heroWarm = h => !!h.buffs && h.buffs.some(b => b.id === 'warmth');
/** is there cold here for hero h to warm himself of: it has hold of him, or a foe that chills is in the depth and he is not warm yet */
const BRZ_cold = h => !!h.st.chill || (!heroWarm(h) && ED.foes.some(m => m.alive && (m.el === 'frost' || m.affixes.includes('frozen' /* not words */))));
/** brazier b (one of L.torches) as a thing a blow finds */
function BRZ_make(b) {
  return { kind: 'BRZ_brazier' /* not words */, b, x: b.x, y: b.y, r: 5, top: 14, solid: false, hittable: true, through: true, keep: true, lit: false, flare: 0, n: 0,
    onHit(hit) { if (hit.el === 'fire') BRZ_lights(this); else if (hit.src && (hit.tags || []).includes('melee')) sfxAt('hnd_blade_stone', this, { vol: .4 }); },
    update(dt) {
      this.flare = Math.max(0, this.flare - dt * .8); if (ED.net !== 'client') { if (this.lit) GRID.each(this.x, this.y, 4, m => BRZ_sears(this, m)); else if (!(this.n = (this.n + 1) % 15)) { GRID.each(this.x, this.y, 5, m => { if (m.st.burn) BRZ_lights(this); }); if (ED.heroes.some(h => h.alive && h.st.burn && Math.hypot(h.x - this.x, h.y - this.y) < 10)) BRZ_lights(this); } }
      if (this.lit && Math.random() < dt * (2 + 20 * this.flare)) TRS_quiet(() => P.add({ kind: 'ember', x: this.x + TRS_r(-3, 3), y: this.y + TRS_r(-3, 3), z: 14, vx: TRS_r(-6, 6), vy: TRS_r(-6, 6), vz: TRS_r(18, 40), drag: .6, max: 1.1, color: '#ffa04a' })); },
    draw(r) { if (!this.lit || !r.visible(this.x, this.y, 0, 40, 40, 40)) return; r.decal(() => { r.groundDisc(this.x, this.y, 22, '#3c5468', .34); r.groundDisc(this.x, this.y, 30 + Math.sin(ED.t * 2) * 1.5, BRZ.red, .1 + .2 * this.flare); }, { emissive: .25 }); } };   // (the snow about it is gone to water)
}
/** foe m, knocked, thrown or sliding through red brazier t, is set alight: a blow of fire in the name of whoever sent it, as strong as the ice's slam, that does not stop it. (What a body in flight comes through hurts it, though no blow reaches it there: its act's noHit) */
function BRZ_sears(t, m) {
  const sp = Math.hypot(m.vx, m.vy), a = m.act, out = !!a && a.noHit; if (sp < BRZ.fast || !(m.kbT > 0 || m.air || m._mkaSlide > 0) || (m.z || 0) > t.top + BRZ.tall || m.spawnT > 0 || ED.t - (m.BRZ_t === undefined ? -9 : m.BRZ_t) < 1) return;
  m.BRZ_t = ED.t; MOV.applied = true; const by = foeCredit(m); BRZ_burst(t.x, t.y, Math.atan2(m.vy, m.vx)); if (out) a.noHit = false; dealDamage(m, { src: by, amount: flungHit(by, 1.1) * clamp(sp / 170, .6, 1.8), el: 'fire', kb: 0, statusChance: 1, tags: ['slam', 'mechanic'] }); if (out) a.noHit = out;
}
/** the fire that goes with it out of the bowl at (x, y), the way it went (a), for every copy (NET_MAKERS) */
function BRZ_burst(x, y, a) {
  for (const t of (ED.L && ED.L.things) || []) if (t.kind === 'BRZ_brazier' && Math.hypot(t.x - x, t.y - y) < 2) t.flare = 1;
  sfxAt('hnd_fire', { x, y }, { pitch: 1.2 }); shake(1.5); TRS_quiet(() => { P.fire(x, y, 11, 7, { size: 3.2, speed: 34 }); P.sparks(x, y, 12, 14, a, { color: '#ffb050', hot: '#fff0c0' }); P.ring(x, y, 4, 26, '#ff9a4a', .3); });
}
/** brazier t catches: red from now on (every copy lights its own, as it hears of it) */
function BRZ_lights(t) {
  if (t.lit) return; t.lit = true; t.hittable = false; t.flare = 1; t.mapColor = BRZ.red; const b = t.b; b.color = BRZ.red; b.radius = BRZ.radius; b.i = BRZ.i; MOV.applied = true; sfxAt('hnd_fire', t);
  TRS_quiet(() => { P.fire(t.x, t.y, 13, 8, { size: 3.4, speed: 30 }); P.ring(t.x, t.y, 4, 34, '#ffa04a', .45); P.sparks(t.x, t.y, 14, 12, null, { color: '#ffb050', hot: '#fff0c0' }); P.smoke(t.x, t.y, 4, 3, { size: 3, color: '#c8dce8', dark: '#90a8b8', light: '#f0f8ff' }); });
  if (ED.depth > 2) tip('brazier', () => CAPS(TX('tip.brazier.red')), BRZ.red);
}
/** hero h is at brazier t (its use, u): a blue one has a spark struck into it; and where there is cold (BRZ_cold) his hands are out to it then, and in under a second it is out of him, however slow it has made him. He may go as soon as he likes */
function BRZ_warm(h, t, u) {
  MOV.applied = true; const a = angTo(h, t), S = BRZ, warms = BRZ_cold(h), wait = S.down + (t.lit ? 0 : S.spark), all = wait + (warms ? S.hold : 0); let q = 0, struck = 0, done = false; sfxAt('hnd_kneel', h, { vol: .5 });
  return startAction(h, { name: 'BRZ_warm' /* not words */, atUse: u, cancel: true, frail: true, moveK: 0, face: a, rig: { fireside: .001 },
    update(dt) {
      dt /= Math.max(.1, statusSpeed(h)); q += dt; h.vx = h.vy = 0; const cold = q > S.down && q < wait, on = q >= wait && q < all;
      if (cold && struck < 2 && q > S.down + .05 + struck * .13) { struck++; asWorld(() => { TRS_quiet(() => P.sparks(t.x, t.y, 14, 6, null, { color: '#ffd36a' })); sfxAt('hnd_blade_stone', t, { vol: .4, pitch: 1.6 }); }, u); } if (q >= wait && !t.lit) asWorld(() => BRZ_lights(t), u);
      this.rig = { fireside: q < S.down ? Math.max(.001, q / S.down * .2) : cold ? .2 + .1 * Math.abs(Math.sin(q * 12)) : on ? .2 + .6 * (q - wait) / S.hold : Math.min(1, .8 + (q - all) / S.up * .2) }; if (on) t.flare = Math.max(t.flare, .35); this.thaws = clamp((q - wait) / S.hold, 0, 1);
      if (on) TRS_quiet(() => { if (Math.random() < dt * 30) P.add({ kind: 'ember', x: t.x, y: t.y, z: 13, vx: (h.x - t.x) * 1.6 + TRS_r(-6, 6), vy: (h.y - t.y) * 1.6 + TRS_r(-6, 6), vz: TRS_r(0, 20), drag: .4, max: .55, color: Math.random() < .5 ? '#ffb060' : '#ff7a3a' }); });
      if (!done && q >= all) { done = true; if (warms) { BRZ_warmed(h); handsEvent('rested', { h, what: 'fire', thing: t }); } } this.free = this.moveCancel = q >= all; return q < all + S.up;
    } });
}
/** the cold is out of hero h, and stays out of him for a while */
function BRZ_warmed(h) { delete h.st.chill; const B = AIL_bag(h); B.wet = 0; LOT_buff(h, 'warmth', TX('brazier.buff.warmth'), BRZ.red, TUNE.brazierWarm, {}); padSfx('heal'); TRS_quiet(() => { P.ring(h.x, h.y, 2, 20, '#ffb060', .4); P.glints(h.x, h.y, 14, 6, '#ffd090', 12); }); }
const BRZ_use = t => ({ thing: t, r: 11, many: true, can: h => !t.lit || BRZ_cold(h), text: () => TX(t.lit ? 'brazier.prompt.warm' : 'brazier.prompt.cold'), verb: () => TX(t.lit ? 'brazier.verb.warm' : 'brazier.verb.light'), press: h => { BRZ_warm(h, t, t.use); return true; } });
def('placers', 'braziers', { place(L0) { if (!L0.theme || L0.theme.id !== 'frost' || !(TUNE.brazierWarm > 0)) return; for (const b of L0.torches) if (b.kind === 'brazier') { const t = addThing(L0, BRZ_make(b)); addUse(L0, BRZ_use(t)); } } });
netFile({ things: { BRZ_brazier: { read: t => [t.lit ? 1 : 0], put(t, r) { if (r[0]) BRZ_lights(t); } } }, makers: { BRZ_burst: [() => BRZ_burst, f => { BRZ_burst = f; }] } });
window.__edBraziers = { BRZ, lights: BRZ_lights, warm: BRZ_warm, isWarm: heroWarm, all: () => ED.L.things.filter(t => t.kind === 'BRZ_brazier') };
