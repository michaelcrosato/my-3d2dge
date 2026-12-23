/* =============================================================================
 * THE RIME DEEP'S BRAZIERS: they burn blue and give no warmth. Struck with fire (a bolt, a burning blade, a blast, whoever is alight that stands against it) one catches, burns red for the rest of the depth and is an island
 * in the cold: he kneels to it with his hands out, and the chill is gone from him and stays off for TUNE.brazierWarm seconds (a buff, warmth: applyStatus asks heroWarm, 05-elements.js). Wherever the theme is frost, planned or
 * composed (def('placers', 'braziers'): 17-hands.js). The brazier itself is the level's own torch as it was, its place and its light (L.torches, 50-levels-core.js); what is added is a thing where it stands that a blow finds,
 * and a use. A shot flies on past it.
 * In a shared world its record is whether it burns red; each copy lights its own. Its words are lines (54c-braziers.lines.json). Private names start with BRZ_. Tests: tools/hands/braziers.mjs.
 * ============================================================================= */
const BRZ = { red: '#ff9a4a', radius: 132, i: 1.35, down: .2, hold: .6, up: .24 };   // (the light it gives once it burns red; the seconds he kneels: down to it, there, up again)
/** is hero h warm yet: he has knelt to one a while ago, and no chill takes hold of him */
const heroWarm = h => !!h.buffs && h.buffs.some(b => b.id === 'warmth');
/** brazier b (one of L.torches) as a thing a blow finds */
function BRZ_make(b) {
  return { kind: 'BRZ_brazier' /* not words */, b, x: b.x, y: b.y, r: 5, top: 14, solid: false, hittable: true, through: true, keep: true, lit: false, flare: 0, n: 0,
    onHit(hit) { if (hit.el === 'fire') BRZ_lights(this); else if (hit.src && (hit.tags || []).includes('melee')) sfxAt('hnd_blade_stone', this, { vol: .4 }); },
    update(dt) { this.flare = Math.max(0, this.flare - dt * .8); if (!this.lit && ED.net !== 'client' && !(this.n = (this.n + 1) % 15)) GRID.each(this.x, this.y, 5, m => { if (m.st.burn) BRZ_lights(this); }); if (this.lit && Math.random() < dt * (2 + 20 * this.flare)) TRS_quiet(() => P.add({ kind: 'ember', x: this.x + TRS_r(-3, 3), y: this.y + TRS_r(-3, 3), z: 14, vx: TRS_r(-6, 6), vy: TRS_r(-6, 6), vz: TRS_r(18, 40), drag: .6, max: 1.1, color: '#ffa04a' })); },
    draw(r) { if (!this.lit || !r.visible(this.x, this.y, 0, 40, 40, 40)) return; r.decal(() => { r.groundDisc(this.x, this.y, 22, '#3c5468', .34); r.groundDisc(this.x, this.y, 30 + Math.sin(ED.t * 2) * 1.5, BRZ.red, .1 + .2 * this.flare); }, { emissive: .25 }); } };   // (the snow about it is gone to water)
}
/** brazier t catches: red from now on (every copy lights its own, as it hears of it) */
function BRZ_lights(t) {
  if (t.lit) return; t.lit = true; t.flare = 1; t.mapColor = BRZ.red; const b = t.b; b.color = BRZ.red; b.radius = BRZ.radius; b.i = BRZ.i; MOV.applied = true; sfxAt('hnd_fire', t);
  TRS_quiet(() => { P.fire(t.x, t.y, 13, 8, { size: 3.4, speed: 30 }); P.ring(t.x, t.y, 4, 34, '#ffa04a', .45); P.sparks(t.x, t.y, 14, 12, null, { color: '#ffb050', hot: '#fff0c0' }); P.smoke(t.x, t.y, 4, 3, { size: 3, color: '#c8dce8', dark: '#90a8b8', light: '#f0f8ff' }); });
}
/** hero h kneels to brazier t, his hands out to it (its use, u): in under a second the cold is out of him, however slow it has made him, and he may go as soon as he likes */
function BRZ_warm(h, t, u) {
  MOV.applied = true; const a = angTo(h, t); let q = 0, done = false; sfxAt('hnd_kneel', h, { vol: .5 }); const all = BRZ.down + BRZ.hold;
  return startAction(h, { name: 'BRZ_warm' /* not words */, atUse: u, cancel: true, frail: true, moveK: 0, face: a, rig: { fireside: .001 },
    update(dt) {
      dt /= Math.max(.1, statusSpeed(h)); q += dt; h.vx = h.vy = 0; this.rig = { fireside: q < BRZ.down ? Math.max(.001, q / BRZ.down * .2) : q < all ? .2 + .6 * (q - BRZ.down) / BRZ.hold : Math.min(1, .8 + (q - all) / BRZ.up * .2) }; t.flare = Math.max(t.flare, q < all ? .35 : 0); this.thaws = clamp((q - BRZ.down) / BRZ.hold, 0, 1);
      if (q > BRZ.down && q < all) TRS_quiet(() => { if (Math.random() < dt * 30) P.add({ kind: 'ember', x: t.x, y: t.y, z: 13, vx: (h.x - t.x) * 1.6 + TRS_r(-6, 6), vy: (h.y - t.y) * 1.6 + TRS_r(-6, 6), vz: TRS_r(0, 20), drag: .4, max: .55, color: Math.random() < .5 ? '#ffb060' : '#ff7a3a' }); });
      if (!done && q >= all) { done = true; BRZ_warmed(h); handsEvent('rested', { h, what: 'fire', thing: t }); } this.free = q >= all; this.moveCancel = q >= all; return q < all + BRZ.up;
    } });
}
/** the cold is out of hero h, and stays out of him for a while */
function BRZ_warmed(h) { delete h.st.chill; const B = AIL_bag(h); B.wet = 0; LOT_buff(h, 'warmth', TX('brazier.buff.warmth'), BRZ.red, TUNE.brazierWarm, {}); padSfx('heal'); TRS_quiet(() => { P.ring(h.x, h.y, 2, 20, '#ffb060', .4); P.glints(h.x, h.y, 14, 6, '#ffd090', 12); }); }
const BRZ_use = t => ({ thing: t, r: 11, many: true, can: h => (t.lit ? !heroWarm(h) || !!h.st.chill : TUNE.brazierWarm > 0), text: () => TX(t.lit ? 'brazier.prompt.warm' : 'brazier.prompt.cold'), verb: () => TX('brazier.verb.warm'), get press() { return t.lit ? h => { BRZ_warm(h, t, t.use); return true; } : undefined; } });
def('placers', 'braziers', { place(L0) { if (!L0.theme || L0.theme.id !== 'frost' || !(TUNE.brazierWarm > 0)) return; for (const b of L0.torches) if (b.kind === 'brazier') { const t = addThing(L0, BRZ_make(b)); addUse(L0, BRZ_use(t)); } } });
netFile({ things: { BRZ_brazier: { read: t => [t.lit ? 1 : 0], put(t, r) { if (r[0]) BRZ_lights(t); } } } });
window.__edBraziers = { BRZ, lights: BRZ_lights, warm: BRZ_warm, isWarm: heroWarm, all: () => ED.L.things.filter(t => t.kind === 'BRZ_brazier') };
