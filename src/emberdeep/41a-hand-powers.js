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
function HPW_struck(u, hit) { if (isProcHit(hit)) HPW_indirect.add(u); else HPW_indirect.delete(u); }
BUS.on('hit', e => { if (e.tgt.team === 'foe') HPW_struck(e.tgt, e.hit); });
BUS.on('hurled', e => { if (e.m) HPW_indirect.delete(e.m); });
const HPW_own = (e, h) => e.h === h && (!e.by || e.by === h) && !isProcHit(e.hit);
const HPW_open = (e, h) => HPW_own(e, h) && !HPW_indirect.has(e.thing);
const HPW_crash = (e, h) => HPW_own(e, h) && !HPW_indirect.has(e.m || e.thing);
const HPW_at = (e, h) => cxSpot(e.x, e.y, null, e.ang ?? (e.m || e.thing ? angTo(h, e) : h.facing));

/* The place of a blow matters. No target for the chains to waste their first leap on a corpse or on a body in
   somebody's hands. For a shot that outlived its maker we have the way it came. */
cxTrigger('finished', { hands: true, ev: 'finished', short: TX('item.cx.short.finished'), when: TX('item.cx.when.finished'), from: TX('item.cx.place.from_body'), at: TX('item.cx.place.where_fell'), slots: ['weapon', 'gloves', 'helm', 'amulet'],
  test: (e, h) => HPW_own(e, h) && e.m ? HPW_at(e, h) : null });
cxTrigger('hurled', { hands: true, ev: 'hurled', short: TX('item.cx.short.hurled'), when: TX('item.cx.when.hurled'), from: TX('item.cx.place.from_release'), at: TX('item.cx.place.at_release'), slots: ['weapon', 'gloves', 'ring'],
  test: (e, h) => HPW_own(e, h) && (e.m || e.thing) ? HPW_at(e, h) : null });
cxTrigger('crashed', { hands: true, ev: 'crashed', short: TX('item.cx.short.crashed'), when: TX('item.cx.when.crashed'), from: TX('item.cx.place.from_crash'), at: TX('item.cx.place.at_crash'), slots: ['chest', 'legs', 'gloves', 'boots'],
  test: (e, h) => HPW_crash(e, h) ? HPW_at(e, h) : null });
cxTrigger('parried', { hands: true, ev: 'parried', short: TX('item.cx.short.parried'), when: TX('item.cx.when.parried'), from: TX('item.cx.place.around_you'), at: TX('item.cx.place.at_feet'), slots: ['weapon', 'gloves', 'ring', 'chest'],
  test: (e, h) => HPW_own(e, h) ? cxSpot(h.x, h.y, null, e.ang ?? h.facing) : null });
cxTrigger('vaulted', { hands: true, ev: 'vaulted', short: TX('item.cx.short.vaulted'), when: TX('item.cx.when.vaulted'), from: TX('item.cx.place.around_you'), at: TX('item.cx.place.at_feet'), slots: ['boots', 'legs', 'cloak'],
  test: (e, h) => HPW_own(e, h) ? HPW_at(e, h) : null });
cxTrigger('opened', { hands: true, ev: 'opened', short: TX('item.cx.short.opened'), when: TX('item.cx.when.opened'), from: TX('item.cx.place.from_opening'), at: TX('item.cx.place.at_opening'), slots: ['gloves', 'ring', 'amulet', 'helm'],
  test: (e, h) => HPW_open(e, h) ? HPW_at(e, h) : null });
cxTrigger('mounted', { hands: true, ev: 'mounted', short: TX('item.cx.short.mounted'), when: TX('item.cx.when.mounted'), from: TX('item.cx.place.around_you'), at: TX('item.cx.place.at_feet'), slots: ['chest', 'helm', 'legs', 'cloak'],
  test: (e, h) => HPW_own(e, h) && e.on ? HPW_at(e, h) : null });

/* ---- What anybody there can see and hear. Only the rule at the listener has the hand to change play. */
function HPW_shows(how, x, y, z, r, el) {
  const c = EL(el).light;
  TRS_quiet(() => {
    if (how === 'fire') { P.fire(x, y, z, 8, { size: 4, speed: 48 }); sfxAt('explode', { x, y }, { vol: .6, pitch: .8 }); shake(2); return; }
    if (how === 'guard') { elBurst(x, y, z, el, 7); sfxAt('crack', { x, y }, { vol: .5 }); return; }
    if (how === 'wing') { P.sparks(x, y, z, 7, null, { color: STB_BLUE, hot: '#f0faff' }); sfxAt('hnd_whoosh', { x, y }, { vol: .6, pitch: 1.5 }); }
    if (how === 'stone') { P.glints(x, y, z, 6, STB_BLUE, 10); sfxAt('chime', { x, y }, { vol: .5, pitch: 1.25 }); }
    if (how === 'ice') { LOT_iceBurst(x, y, z); sfxAt('hnd_ice_take', { x, y }); }
    if (how === 'fear') { elBurst(x, y, z, el); sfxAt('hnd_growl', { x, y }, { pitch: .7 }); }
    P.ring(x, y, 4, r, c, .35); SKM_flare(x, y, z, r, c, .25, .7);
  });
}
netFile({ makers: { HPW_shows: [() => HPW_shows, f => { HPW_shows = f; }] } });

def('powers', 'slingfire', { hands: true, name: TX('item.power.slingfire.name'), slots: ['gloves', 'weapon'], desc: TX('item.power.slingfire.desc'),
  install() {
    const lit = new WeakMap();
    BUS.on('hurled', e => { if (!e.m) return; const h = e.h; if (h && HPW_own(e, h) && hasPower(h, 'slingfire')) lit.set(e.m, h); else lit.delete(e.m); });
    BUS.on('crashed', e => {
      const m = e.m, h = lit.get(m); if (!h || (e.into === 'foe' && m.alive)) return;
      lit.delete(m); if (!HPW_crash(e, h) || !hasPower(h, 'slingfire') || !(TUNE.slingfireHit > 0)) return;
      asWorld(() => {
        const el = 'fire'; FX.nova({ team: 'hero', src: h, x: e.x, y: e.y, el, set: new Set([m]), tags: ['aoe', 'proc'], hit: cxHit(h, TUNE.slingfireHit, el) });
        HPW_shows('fire', e.x, e.y, m.z || 3, 0, el);
      });
    });
  } });

def('powers', 'stonebound', { hands: true, name: TX('item.power.stonebound.name'), slots: ['boots', 'legs'], desc: TX('item.power.stonebound.desc'),
  install() { LOT_on('stonebound', 'finished', (e, h) => {
    if (!HPW_own(e, h) || e.how !== 'wall' || h.dodges >= h.maxDodge) return; h.dodges = h.maxDodge;
    asWorld(() => HPW_shows('stone', h.x, h.y, 6, 23, 'frost'));
  }); } });

def('powers', 'prismguard', { hands: true, name: TX('item.power.prismguard.name'), slots: ['gloves', 'ring', 'amulet'], desc: TX('item.power.prismguard.desc'),
  install() { LOT_on('prismguard', 'parried', (e, h) => {
    if (!HPW_own(e, h) || !(TUNE.prismguardHit > 0)) return;
    const el = e.el || 'phys', ang = e.ang ?? (e.m ? angTo(h, e.m) : h.facing);
    asWorld(() => {
      FX.wave({ team: 'hero', src: h, x: h.x, y: h.y, el, ang, hit: cxHit(h, TUNE.prismguardHit, el) });
      HPW_shows('guard', h.x + Math.cos(ang) * h.r, h.y + Math.sin(ang) * h.r, 12, 0, el);
    });
  }); } });

/* ---- The wing. The hero's first strike fans all the way round him. The arc does not stop at the first body,
   a raised shield, or the height of one that lies on the floor. A wall still stops it. A cut held up in flight and
   the last step of a wall run say when they strike themselves (STB_cutStep, WYS_go): neither is a cast. */
const HPW_ready = new WeakMap();
function HPW_sweep(h) {
  const L0 = HPW_ready.get(h); if (!L0) return; HPW_ready.delete(h);
  const r = TUNE.wingshearReach * cxArea(h); if (ED.L !== L0 || !hasPower(h, 'wingshear') || !(r > 0 && TUNE.wingshearHit > 0)) return;
  asWorld(() => {
    let n = 0;
    eachAimed('hero', h.x, h.y, r, u => {
      if (!HNA_clear(h, u)) return;
      const hit = cxHit(h, TUNE.wingshearHit, heroElement(h), { kb: 0, extra: { ang: angTo(h, u), heavy: true, stun: REG.statuses.stun.dur } });
      if (dealDamage(u, hit)) { n++; P.impact(u.x, u.y, (u.z || 0) + 9, 6, STB_BLUE); }
    });
    if (n) { shake(2); game.freeze(.035); } HPW_shows('wing', h.x, h.y, (h.z || 0) + 9, r, 'frost');
  });
}
def('powers', 'wingshear', { hands: true, name: TX('item.power.wingshear.name'), slots: ['weapon', 'boots', 'cloak'], desc: TX('item.power.wingshear.desc'),
  install() {
    LOT_on('wingshear', 'vaulted', (e, h) => { if (HPW_own(e, h)) HPW_ready.set(h, ED.L); });
    LOT_strike('wingshear', (h, a) => { if (a.skill) HPW_sweep(h); });
    LOT_on('wingshear', 'skill', (e, h) => {
      if (!HPW_ready.has(h) || !e.ctx) return;
      // A quill, spell or channel may have no rig strike. Wait for its first hit to be made, even if the shot
      // then flies wide. Nothing paid for a spell that he cancelled, or an old cast that is still in the air.
      const a = h.act, own = e.ctx.hit;
      e.ctx.hit = (...args) => { const hit = own(...args); if (h.act === a && !isProcHit(hit)) HPW_sweep(h); return hit; };
    });
    const clear = e => HPW_ready.delete(e.h); BUS.on('heroDie', clear); BUS.on('partyLeave', clear);
    BUS.on('step', () => { for (const h of ED.heroes) if (HPW_ready.has(h) && !hasPower(h, 'wingshear')) HPW_ready.delete(h); });
  } });

/* ---- A lock and a saddle. The condition belongs only to the other bodies, never to the mount. */
def('powers', 'frostlock', { hands: true, name: TX('item.power.frostlock.name'), slots: ['ring', 'amulet', 'helm'], desc: TX('item.power.frostlock.desc'),
  install() { LOT_on('frostlock', 'opened', (e, h) => {
    const r = TUNE.frostlockReach; if (!HPW_open(e, h) || !(r > 0) || !['chest', 'coffer', 'coffin', 'gate'].includes(e.what)) return;
    eachAimed('hero', e.x, e.y, r, m => { if (!m.boss && HNA_clear(e, m) && !m.st.freeze) applyStatus(m, 'freeze', 0, h); });
    asWorld(() => HPW_shows('ice', e.x, e.y, 8, r, 'frost'));
  }); } });
def('powers', 'dreadrider', { hands: true, name: TX('item.power.dreadrider.name'), slots: ['chest', 'cloak', 'helm'], desc: TX('item.power.dreadrider.desc'),
  install() { LOT_on('dreadrider', 'mounted', (e, h) => {
    const r = TUNE.dreadriderReach; if (!HPW_own(e, h) || e.on?.team !== 'foe' || !(r > 0)) return;
    asWorld(() => {
      eachAimed('hero', e.x, e.y, r, m => { if (m !== e.on && HNA_clear(e, m)) SKS_fear(m, 0, h); });
      HPW_shows('fear', e.x, e.y, 10, r, 'void');
    });
  }); } });
