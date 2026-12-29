/* =============================================================================
 * TWO UNIQUES, powers worn in the hands. Their stats follow the other uniques (41-loot.js); only the wearer can set one going (hasPower, 40-loot-core.js).
 *
 * BLOODKNOT. Stab a boss from its back to start a bleed (knotBleed of the blow's status power). A wound already there, even one a friend gave it, keeps its time and its owner.
 *   While it bleeds, your grip on this boss holds exactly where it was. The engine wears it in a buck (E.Ride, section 31), the game in a lash, a collision, a bolt or the ice
 *   (34a-holds.js). Leave that movement, the damage and what actually ends the ride alone. A knot winds over the wrist and through the grip marks while it holds.
 * ============================================================================= */

def('powers', 'bloodknot', { hands: true, name: TX('item.power.bloodknot.name'), noun: true, slots: [], desc: TX('item.power.bloodknot.desc'),
  install() { BUS.on('hit', RTN_wound, 'global'); } });
def('uniques', 'bloodknot', { hands: true, name: TX('item.unique.bloodknot.name'), base: 'amulet', power: 'bloodknot', minIlvl: 5, gem: '#ec3558',
  stats: [['life', 20], ['incMelee', 25], ['statusDmg', 30]], flavor: TX('item.unique.bloodknot.flavor') });

/* ---------- the rider's knot ---------- */
function RTN_wound({ tgt: m, src, hit, dmg }) {
  if (!m?.boss || !(m.hp > 0) || m.st.bleed || m.act?.name !== 'ridden' || !(dmg > 0 && hit.statusPower > 0 && TUNE.knotBleed > 0)) return;
  const p = m.act.pair;
  if (!p || !p.his || p.far || p.h !== src || !hit.tags?.includes('ride' /* not words */) || !hit.tags.includes('melee') || isProcHit(hit) || !hasPower(src, 'bloodknot')) return;
  applyStatus(m, 'bleed', hit.statusPower * TUNE.knotBleed, src);
}
/** A bleeding Brute is still a Brute. The rider's own copy decides when he leaps or is thrown. */
function RTN_bound(p) {
  return p.m.boss && p.m.st.bleed?.t > 0 && p.his && p.its && !p.far && p.E0.phase === 'on' && hasPower(p.h, 'bloodknot');
}
/** Keep the wear the ride began with, including this player's settings. No grip is restored even on the first step. */
function RTN_bind(p, dt) {
  const R = p.E0, q = p.RTN;
  if (!RTN_bound(p)) { if (q) { R.o.wear = q.wear; p.RTN = null; } return; }
  if (q) { q.t += dt; return; }
  MOV.applied = true; p.RTN = { t: 0, wear: R.o.wear }; R.o.wear = 0;
  const [x, y, z] = RTN_wrist(p.h, game.view);
  sfxAt('hnd_grip', p.h, { pitch: 1.32, vol: .8 }); P.sparks(x, y, z, 8, p.way, { color: '#ff4963', hot: '#ffe3bd' });
}
function RTN_wrist(h, v) {
  const [x, y, z] = h.rig.hand('L');
  return [x, y, MOV_drawZ(h, v) + (z - h.z) * MOV_tall(v)];
}
/** Two turns of the same thread, the first over the wrist, the second hooked under the neck. One end pulls straight as the boss tosses its head. */
function RTN_knot(r, p) {
  const { h, m, RTN: q } = p, v = r.view, [x, y, z] = RTN_wrist(h, v), a = E.backOf(m, p.E0.onto, { seat: p.seat });
  const k = clamp(q.t * 5, 0, 1), b = game.reduceMotion ? 0 : .5 + .5 * Math.sin(q.t * 11), c = Math.cos(p.way), s = Math.sin(p.way), t = MOV_tall(v), end = [a.x, a.y, (a.z + 1) * (m.rig ? t : 1)];
  const turn = (u, d) => {
    const w = u * TAU + d * Math.PI, width = 3.2 + .5 * b, f = width * Math.sin(w), l = width * Math.cos(w);
    return d ? [lerp(x, end[0], u) + f * s, lerp(y, end[1], u) - f * c, lerp(z, end[2], u) - 2 * t * Math.sin(u * Math.PI)] : [x + c * l - s * f, y + s * l + c * f, z + t * (l * .65 - f * .58)];
  };
  r.queue(x, y, z, g => {
    for (const d of [0, 1]) for (const w of [2.8, 1.3]) {
      let prev = r.w(...turn(0, d));
      for (let i = 1; i <= 16 * k; i++) {
        const next = r.w(...turn(i / 16, d));
        px.line(g, ...prev, ...next, w > 2 ? '#56112b' : (i % 8 < 2 ? '#ffd9ac' : '#ff395b'), w * (v.zoom || 1)); prev = next;
      }
    }
    const [u, w] = r.w(x, y, z); px.disc(g, u, w, (1.2 + b) * (v.zoom || 1), '#fff1ce');
  }, { bias: 7, emissive: .8 });
}
/** The thread closes round the same three marks. A short tail shrinks away with the wound. */
function RTN_stitch(g, X, Y, p) {
  const f = clamp(p.m.st.bleed.t / REG.statuses.bleed.dur, 0, 1), n = Math.round(10 * f);
  px.rect(g, X - 10, Y, 20, 3, '#290f1e'); px.rect(g, X - n, Y + 1, 2 * n, 1, '#ff4963');
  for (let i = -1; i <= 1; i += 2) { const x = X + i * 3; px.line(g, x - 1, Y - 4, x, Y + 1, '#ae1c44'); px.line(g, x + 1, Y - 5, x, Y, '#ffede0'); }
}
