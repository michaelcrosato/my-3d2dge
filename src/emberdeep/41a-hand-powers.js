/* =============================================================================
 * A POWER FOR WHAT HIS HANDS DO (71-hands.js). Seven moments the deep can write into a legendary, and six powers by
 * name. Each is the wearer's own, even alone, where eventHeroes offers every event to him. BLT_live and hasPower
 * (40-loot-core.js) keep a trial, a client's picture and the old game out of it. In a shared world the host tells
 * every copy what his gear did, including his own device's player (asWorld).
 *
 * A throw has two ends. The deep can act at either, and Slingfire remembers the body until it lands, even where
 * it dies of the crash before anyone hears of it. Passing through the pack is no landing. A vault arms Wingshear
 * once, for the first blow, including the blade brought down as he lands or the foot off the last step on a wall.
 * A second vault replaces the first. Neither a cast sent out before he went up nor a spark from his gear spends it.
 *
 * The words are lines (41a-hand-powers.lines.json). Settings: Loot & gold, Powers of the deep. Private names HPW_.
 * ============================================================================= */

/* ---- Tell the hand from its gear. A nova can open a chest or knock a foe into a wall a step later. Neither
   should make a second nova. A fresh throw is the thrower's, whatever was the last thing to hit its victim. */
const HPW_indirect = new WeakSet();
// Keep ownership for damage and gold through a chain of bowled bodies. Only a fresh, direct
// blow can take over the roll and earn the next trigger.
const HPW_after = hit => !!hit?.indirect || isProcHit(hit);
function HPW_struck(u, hit) { if (HPW_after(hit)) HPW_indirect.add(u); else HPW_indirect.delete(u); }
BUS.on('hit', e => { if (e.tgt.team === 'foe') HPW_struck(e.tgt, e.hit); });
// A bloater or eye knocked along the floor without a throw can bowl too.
const HPW_bowled = e => e.m?.act?.name === 'bowled';
BUS.on('hurled', e => { if (e.h && e.by === e.h && e.m && !HPW_bowled(e)) HPW_indirect.delete(e.m); });
// A body sliding of its own accord still pays its old experience (foeCredit). Take the word of who actually
// moved it before a crash gives it a hit carrying that credit. Keep both by and h intact for all other listeners.
const HPW_incidental = m => !m.flungBy && (!isHero(m.hitBy) || HPW_indirect.has(m));
const HPW_own = (e, h) => e.h === h && (!e.by || e.by === h) && !e.indirect && !isProcHit(e.hit);
const HPW_open = (e, h) => HPW_own(e, h) && (e.how === 'hand' || !HPW_indirect.has(e.thing));
const HPW_crash = (e, h) => HPW_own(e, h) && !HPW_indirect.has(e.thing);
function HPW_at(e, h) {
  const a = e.ang ?? (e.m || e.thing ? angTo(h, e) : h.facing);
  return cxSpot(e.x, e.y, null, e.into === 'wall' || e.how === 'wall' ? a + Math.PI : a);   // (a wave from a wall comes back into the room)
}

/* The place of a blow matters. No target for the chains to waste their first leap on a corpse or on a body in
   somebody's hands. For a shot that outlived its maker we have the way it came. */
cxTrigger('finished', { hands: true, ev: 'finished', short: TX('item.cx.short.finished'), when: TX('item.cx.when.finished'), from: TX('item.cx.place.from_body'), at: TX('item.cx.place.where_fell'), slots: ['weapon', 'gloves', 'helm', 'amulet'],
  test: (e, h) => HPW_own(e, h) && e.m ? HPW_at(e, h) : null });
cxTrigger('hurled', { hands: true, ev: 'hurled', short: TX('item.cx.short.hurled'), when: TX('item.cx.when.hurled'), from: TX('item.cx.place.from_release'), at: TX('item.cx.place.at_release'), slots: ['weapon', 'gloves', 'ring'],
  test: (e, h) => HPW_own(e, h) && (e.m || e.thing) && !HPW_bowled(e) ? HPW_at(e, h) : null });
cxTrigger('crashed', { hands: true, ev: 'crashed', short: TX('item.cx.short.crashed'), when: TX('item.cx.when.crashed'), from: TX('item.cx.place.from_crash'), at: TX('item.cx.place.at_crash'), slots: ['chest', 'legs', 'gloves', 'boots'],
  test: (e, h) => HPW_crash(e, h) ? HPW_at(e, h) : null });
cxTrigger('parried', { hands: true, ev: 'parried', short: TX('item.cx.short.parried'), when: TX('item.cx.when.parried'), from: TX('item.cx.place.around_you'), at: TX('item.cx.place.at_feet'), slots: ['weapon', 'gloves', 'ring', 'chest'],
  test: (e, h) => HPW_own(e, h) ? cxSpot(h.x, h.y, null, e.ang ?? h.facing) : null });
cxTrigger('vaulted', { hands: true, ev: 'vaulted', short: TX('item.cx.short.vaulted'), when: TX('item.cx.when.vaulted'), from: TX('item.cx.place.around_you'), at: TX('item.cx.place.at_feet'), slots: ['boots', 'legs', 'cloak'],
  test: (e, h) => HPW_own(e, h) ? HPW_at(e, h) : null });
cxTrigger('opened', { hands: true, ev: 'opened', short: TX('item.cx.short.opened'), when: (el, c) => TX(c?.e === 'surge' ? 'item.cx.when.opened' : 'item.cx.when.forced'), from: TX('item.cx.place.from_opening'), at: TX('item.cx.place.at_opening'), slots: ['gloves', 'ring', 'amulet', 'helm'],
  // On a gentle lift keep the buff but never send an attack into a sleeping camp.
  test: (e, h, c) => HPW_open(e, h) && (!e.thing?.lifted || c.e === 'surge') ? HPW_at(e, h) : null });
cxTrigger('mounted', { hands: true, ev: 'mounted', short: TX('item.cx.short.mounted'), when: TX('item.cx.when.mounted'), from: TX('item.cx.place.around_you'), at: TX('item.cx.place.at_feet'), slots: ['chest', 'helm', 'legs', 'cloak'],
  test: (e, h) => HPW_own(e, h) && e.on ? HPW_at(e, h) : null });

/* ---- What anybody there can see and hear. Only the rule at the listener has the hand to change play. */
function HPW_shows(how, x, y, z, r, el, fromX, fromY) {
  const c = EL(el).light;
  TRS_quiet(() => {
    if (how === 'fire') {
      P.fire(x, y, z, 8, { size: 4, speed: 48 }); sfxAt('explode', { x, y }, { vol: .6, pitch: .8 }); shake(2);
      for (let i = 0; i < 9; i++) { const a = i * TAU / 9, v = r * 4;
        P.add({ kind: 'spark', x, y, z, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: i % 2 ? 70 : 42, g: 360, drag: 2, max: .36, color: '#ff8024', hot: '#fff3b8' });
      }
    }
    if (how === 'guard') { elBurst(x, y, z, el, 7); sfxAt('crack', { x, y }, { vol: .5 }); return; }
    if (how === 'wing') {
      P.sparks(x, y, z, 7, null, { color: STB_BLUE, hot: '#f0faff' }); sfxAt('hnd_whoosh', { x, y }, { vol: .6, pitch: 1.5 });
      FX.visual(.3, (v, u) => v.decal(() => {
        const d = r * E.ease.outQuad(u);
        for (const a of [TAU * u, TAU * u + Math.PI]) v.groundArc(x, y, Math.max(0, d - 4), d, a, a + 1.95, STB_BLUE, .8 * (1 - u));
      }, { emissive: .75 }));
    }
    if (how === 'stone') {
      // Both rolls spring back to him, one on either side of the blow.
      P.glints(x, y, z, 6, STB_BLUE, 10); sfxAt('chime', { x, y }, { vol: .5, pitch: 1.25 });
      FX.visual(.4, (v, u) => v.queue(x, y, z, g => {
        const zm = v.view.zoom || 1, [a, b] = v.w(fromX, fromY, 12), [tx, ty] = v.w(x, y, z), w = Math.sin(Math.PI * u);
        for (const sign of [-1, 1]) {
          const px0 = lerp(a, tx, u) + sign * w * 14 * zm, py = lerp(b, ty, u) - w * 11 * zm;
          px.disc(g, px0, py, 3 * zm, '#276eab'); px.disc(g, px0, py, 2 * zm, STB_BLUE); px.dot(g, px0, py, '#ffffff');
        }
      }, { emissive: .8, bias: 2 }));
    }
    if (how === 'ice') { LOT_iceBurst(x, y, z); sfxAt('hnd_ice_take', { x, y }); }
    if (how === 'fear') { elBurst(x, y, z, el); sfxAt('hnd_growl', { x, y }, { pitch: .7 }); }
    P.ring(x, y, 4, r, c, .35); SKM_flare(x, y, z, r, c, .25, .7);
  });
}
// The crest rides the front of the actual wave. A reflected bolt can race ahead, and the wave stops at a wall.
function HPW_wave(h, x, y, ang, el, hit) {
  if (!h) return;
  const f = FX.wave({ team: 'hero', src: h, x, y, ang, el, hit }), draw = f.draw, c = Math.cos(ang), s = Math.sin(ang), K = EL(el);
  HPW_shows('guard', x + c * h.r, y + s * h.r, 12, 0, el);
  f.draw = r => {
    draw(r); const d = f.t * f.speed; if (d > f.len) return;
    const X = x + d * c, Y = y + d * s, zm = r.view.zoom || 1, rise = Math.min(1, d / 12);
    r.queue(X, Y, 8, g => {
      px.glow(g, 1);
      const at = (dx, dy, z) => r.w(X + (c * dx - s * dy) * rise, Y + (s * dx + c * dy) * rise, z * rise);
      for (const k of [-1, 1]) {
        const a = at(-10, 9 * k, 4), b = at(-5, 7 * k, 11), head = at(1, 0, 14);
        px.poly(g, [a, b, head, at(-5, 0, 5)], K.color); px.line(g, ...b, ...head, K.light, 2 * zm); px.line(g, ...head, ...at(-1, 0, 6), '#fffbe0');
      }
    }, { emissive: true, bias: 1 });
  };
}
netFile({ makers: { HPW_shows: [() => HPW_shows, f => { HPW_shows = f; }], HPW_wave: [() => HPW_wave, f => { HPW_wave = f; }] } });

def('powers', 'slingfire', { hands: true, name: TX('item.power.slingfire.name'), slots: ['gloves', 'weapon'], desc: TX('item.power.slingfire.desc'),
  install() {
    const lit = new WeakMap();
    const land = (e, h) => {
      const m = e.m; if (!h || lit.get(m) !== h || (e.into === 'foe' && m.alive)) return;
      lit.delete(m); const r = TUNE.slingfireReach * cxArea(h);
      if (!HPW_crash(e, h) || !hasPower(h, 'slingfire') || !(TUNE.slingfireHit > 0 && r > 0)) return;
      asWorld(() => {
        // Hit at the crash itself. The throw bowls the pack out of even a fast expanding ring.
        hitCircle('hero', e.x, e.y, r, u => u === m || !HNA_clear(m, u) ? null : cxHit(h, TUNE.slingfireHit, 'fire', { extra: { ang: angTo(m, u) } }));
        HPW_shows('fire', e.x, e.y, m.z || 3, r, 'fire');
      });
    };
    BUS.on('hurled', e => {
      if (!e.m || HPW_bowled(e)) return; const h = e.h;
      if (h && HPW_own(e, h) && hasPower(h, 'slingfire')) lit.set(e.m, h); else lit.delete(e.m);
    });
    BUS.on('crashed', e => land(e, e.h));
  } });

def('powers', 'stonebound', { hands: true, name: TX('item.power.stonebound.name'), slots: ['boots', 'legs'], desc: TX('item.power.stonebound.desc'),
  install() { LOT_on('stonebound', 'finished', (e, h) => {
    if (!HPW_own(e, h) || e.how !== 'wall' || h.dodges >= h.maxDodge) return; h.dodges = h.maxDodge;
    asWorld(() => HPW_shows('stone', h.x, h.y, 6, 23, 'frost', e.x, e.y));
  }); } });

def('powers', 'prismguard', { hands: true, name: TX('item.power.prismguard.name'), slots: ['gloves', 'ring', 'amulet'], desc: TX('item.power.prismguard.desc'),
  install() { LOT_on('prismguard', 'parried', (e, h) => {
    if (!HPW_own(e, h) || !(TUNE.prismguardHit > 0)) return;
    const el = e.el || 'phys', ang = e.ang ?? (e.m ? angTo(h, e.m) : h.facing);
    asWorld(() => HPW_wave(h, h.x, h.y, ang, el, cxHit(h, TUNE.prismguardHit, el)));
  }); } });

/* ---- The wing. The hero's first strike fans all the way round him. The arc does not stop at the first body,
   a raised shield, or the height of one that lies on the floor. A wall still stops it. A cut held up in flight and
   the last step of a wall run say when they strike themselves (STB_cutStep, WYS_go): neither is a cast. */
const HPW_ready = new WeakMap();
// The charge is visible before the first attack. Keep the two little wings clear of the figure, even in profile.
function HPW_wings(h, r) {
  if (HPW_ready.get(h)?.L !== ED.L) return;
  const z = ((h.z || 0) + (h.head || 26) * .45) * MOV_tall(r.view), zm = r.view.zoom || 1;
  r.queue(h.x, h.y, z, g => {
    const [x, y] = r.w(h.x, h.y, z), up = game.reduceMotion ? 0 : Math.sin(ED.t * 8) * 1.8;
    for (const sign of [-1, 1]) {
      const p = (a, b) => [x + sign * (a + 9 + h.r) * zm, y + b * zm];
      px.poly(g, [p(0, 0), p(9, -5 - up), p(5, .5), p(3, 1)], STB_BLUE);
      px.line(g, ...p(0, 0), ...p(8, -5 - up), '#ffffff'); px.line(g, ...p(1, 3), ...p(5, 1), STB_BLUE);
    }
  }, { emissive: .85, bias: .8 });
}
function HPW_sweep(h) {
  const wing = HPW_ready.get(h); if (!wing) return; HPW_ready.delete(h);
  const r = TUNE.wingshearReach * cxArea(h); if (ED.L !== wing.L || !hasPower(h, 'wingshear') || !(r > 0 && TUNE.wingshearHit > 0)) return;
  wing.act = h.act; wing.at = ED.t;
  asWorld(() => {
    let n = 0;
    eachAimed('hero', h.x, h.y, r, u => {
      if (!HNA_clear(h, u)) return;
      const hit = cxHit(h, TUNE.wingshearHit, heroElement(h), { kb: 0, extra: { ang: angTo(h, u), heavy: true, stun: REG.statuses.stun.dur * TUNE.statusTime } });
      if (dealDamage(u, hit)) { n++; P.impact(u.x, u.y, (u.z || 0) + 9, 6, STB_BLUE); }
    });
    if (n) { shake(2); game.freeze(.035); } HPW_shows('wing', h.x, h.y, (h.z || 0) + 9, r, 'frost');
  });
}
def('powers', 'wingshear', { hands: true, name: TX('item.power.wingshear.name'), slots: ['weapon', 'boots', 'cloak'], desc: TX('item.power.wingshear.desc'),
  install() {
    LOT_on('wingshear', 'vaulted', (e, h) => { if (HPW_own(e, h) && TUNE.wingshearHit > 0 && TUNE.wingshearReach > 0) HPW_ready.set(h, { L: ED.L }); });
    LOT_drawFx('wingshear', HPW_wings);
    LOT_strike('wingshear', (h, a) => { if (a.skill) HPW_sweep(h); });
    LOT_on('wingshear', 'skill', (e, h) => {
      if (!HPW_ready.has(h) || !e.ctx) return;
      // A quill, spell or channel may have no rig strike. Wait for its first hit to be made, even if the shot
      // then flies wide. Nothing paid for a spell that he cancelled, or an old cast that is still in the air.
      const a = h.act, wing = HPW_ready.get(h), own = e.ctx.hit;
      // A seal takes effect after its caster is free. Spend the wing when the mark is set, then carry
      // the stagger on its first pulse only. Its echo cannot take a later vault's charge.
      let promised = false;
      e.ctx.commitHit = () => {
        if (h.act !== a || HPW_ready.get(h) !== wing) return;
        HPW_sweep(h); promised = wing.act === a;
      };
      e.ctx.hit = (...args) => {
        const hit = own(...args), first = promised; promised = false;
        if ((!first && h.act !== a) || wing.L !== ED.L || isProcHit(hit) || !hasPower(h, 'wingshear')) return hit;
        if (HPW_ready.get(h) === wing) HPW_sweep(h);
        // Whatever of that first volley goes on beyond the circle staggers too, even after he is into his next cast.
        if (first || (wing.act === a && wing.at === ED.t)) { hit.heavy = true; hit.stun = Math.max(hit.stun || 0, REG.statuses.stun.dur * TUNE.statusTime); }
        return hit;
      };
    });
    BUS.on('heroDie', e => HPW_ready.delete(e.h)); BUS.on('partyLeave', e => HPW_ready.delete(e.h));
    BUS.on('step', () => { for (const h of ED.heroes) if (HPW_ready.has(h) && (HPW_ready.get(h).L !== ED.L || !hasPower(h, 'wingshear'))) HPW_ready.delete(h); });
  } });

/** A name flying out of a lid can cross the very hand that lit it. Mark only lids that fired, and use
 * the lid's own clock. Once the name clears the blow it shows as usual. Hover, Labels and loot at rest win. */
const HPW_lids = new WeakMap();
function HPW_lit(h, t) {
  if (!ED.L || !(t?.kind === 'TRS_chest' && t.st || t?.kind === 'bosschest' && t.opened)) return;
  let lids = HPW_lids.get(ED.L); if (!lids) HPW_lids.set(ED.L, lids = new Map());
  lids.set(t, h);
}
function HPW_across(r, keys, x, y, w, h) {
  const lids = HPW_lids.get(ED.L);
  if ((!lids && !ED.fx.length) || !BLT_here() || (keys === undefined ? playerKeys().some(k => k.down('labels')) : keys?.down('labels'))) return false;
  const own = viewHeroes(r);
  if (HST_firing(r, own, x, y, w, h)) return true;
  if (lids) for (const [t, q] of lids) {
    if ((t.opened ? t.since : t.t) >= .25 || !own.includes(q)) continue;
    const s = r.view.zoom || 1, tall = MOV_tall(r.view);
    const over = (b, z, high, wide) => {
      const [u, v] = r.w(b.x, b.y, z);
      return x < u + wide * s && x + w > u - wide * s && y < v + 8 * s && y + h > r.w(b.x, b.y, z + high * tall)[1];
    };
    if (over(t, 0, 25, 13) || (d2(q.x, q.y, t.x, t.y) < LOT_PICK_R ** 2 && over(q, MOV_drawZ(q, r.view), q.head + 8, 16))) return true;
  }
  return false;
}

/* ---- A lock and a saddle. The condition belongs only to the other bodies, never to the mount. */
def('powers', 'frostlock', { hands: true, name: TX('item.power.frostlock.name'), slots: ['ring', 'amulet', 'helm'], desc: TX('item.power.frostlock.desc'),
  install() { LOT_on('frostlock', 'opened', (e, h) => {
    const r = TUNE.frostlockReach; if (!HPW_open(e, h) || e.thing?.lifted || !(r > 0) || !['chest', 'coffer', 'coffin', 'gate'].includes(e.what)) return;
    if (e.what === 'chest') HPW_lit(h, e.thing);
    eachAimed('hero', e.x, e.y, r, m => { if (!m.boss && HNA_clear(e, m) && !m.st.freeze) applyStatus(m, 'freeze', 0, h); });
    asWorld(() => HPW_shows('ice', e.x, e.y, 8, r, 'frost'));
  }); } });
def('powers', 'dreadrider', { hands: true, name: TX('item.power.dreadrider.name'), slots: ['chest', 'cloak', 'helm'], desc: TX('item.power.dreadrider.desc'),
  install() { LOT_on('dreadrider', 'mounted', (e, h) => {
    const r = TUNE.dreadriderReach; if (!HPW_own(e, h) || e.on?.team !== 'foe' || !(r > 0)) return;
    asWorld(() => {
      eachAimed('hero', e.x, e.y, r, m => {
        if (m === e.on || m.boss || m.arch.tags?.includes('object') || !HNA_clear(e, m)) return;
        applyStatus(m, 'fear', 0, h); if (m.st.fear && !m.act) foeStops(m);
      });
      HPW_shows('fear', e.x, e.y, 10, r, 'void');
    });
  }); } });
