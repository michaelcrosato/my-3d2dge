/* =============================================================================
 * ALTARS (DESIGN.md, Hands: treasure): a boon for this depth, at a price
 * From depth 2 most depths have one altar that answers: a drawn one of the scenes made real, or one of its own where they drew none by the way (TUNE.altarOdds), in the first half of it. Its cloth, its glowing mark and the sign
 * that hangs over it are of its boon's colour, so he knows from afar that it is one, and from the second time on which. The prompt says the boon and the price before he kneels. A tap: down on a
 * knee, his blade planted, the head bowed, and up again, in .8 s; the candles catch all at once. The choice is made by walking up or walking on: there is no list to choose from, and no second one.
 * What he has taken is his until the depth ends, a trip through the town portal and back included: a ring of light at his feet with its sign (seen on every screen), and an entry among the HUD's
 * buffs. In a party each may kneel once. Any other altar a scene drew stands dark: its candles are out.
 * A BOON is an entry of TRS_BOONS: { color, sign (a glyph of 60-ui-core.js), ok(L0, later): has this depth any use for it (later(t): does he come by the altar before he comes by thing t), left(L0): is there
 *   any use left in it, or the altar goes dark, once: true: one for all of a party, take(h, b, L0), step(h, b, dt, L0) while he is in its depth, over(h, b) as it ends,
 *   kill(e, h, b), hurt(e, h, b): its share of what happens, stats: numbers it adds, blurb(h, L0): the look of it, each step, on his own copy of a shared world and on the host's }. Its words are lines: altar.<id>.name and altar.<id>.offer.
 * It lives in h.buffs as 'TRS_<id>' with b.L, the level it is of. Where another part has to ask: TRS_boon(h, 'dusk') -> the entry or null; TRS_hush(h): how far foes see him (30-monsters-core.js
 * AI.aware); TRS_dry(h): his ember does not come back by itself (20-hero.js, 98-net.js). What it does is the host's to do in a shared world; how it looks, every copy's.
 * Words: 54b-altars.lines.json. Names start with TRS_. tools/hands/altars.mjs.
 * ============================================================================= */
const TRS_boon = (h, id) => (h && h.buffs && h.buffs.find(b => b.id === 'TRS_' + id)) || null;
/** any boon he has now, by its id: [its spec, its entry], or null */
function TRS_boonOf(h) { for (const b of h.buffs || []) if (typeof b.id === 'string' && b.id.startsWith('TRS_') && Object.hasOwn(TRS_BOONS, b.id.slice(4))) return [TRS_BOONS[b.id.slice(4)], b]; return null; }
/** how far foes see him, of what they see others from (1; half with the dark for a friend) */
function TRS_hush(h) { return TRS_boon(h, 'dusk') ? .5 : 1; }
/** does his ember stay away until he strikes for it */
function TRS_dry(h) { return !!TRS_boon(h, 'wings'); }
/** hero h takes up a flask: with Cinder Steps on him it goes up in fire round him (true), and is no flask any more */
function TRS_boil(h) { if (!TRS_boon(h, 'cinder')) return false; TRS_blast(h.x, h.y, 24); sfxAt('hnd_burst_glass', h, { vol: .7 }); TRS_fires(h, h.x, h.y, 22); return true; }
/** fire on the floor that he has left there, r wide: it burns foes */
const TRS_fires = (h, x, y, r) => FX.area({ team: 'hero', src: h, x, y, r, dur: 2.4, tick: .4, el: 'fire', hit: TRS_blow(h, .4, 'fire', ['aoe', 'dot']) });
/** a hit of a boon's own: a share of his weapon's, told as an effect's (proc: it sets off nothing else) */
const TRS_blow = (h, k, el, tags = ['aoe']) => heroHit(h, k, { el, tags, extra: { proc: true, boon: true } });
/** a wound of the bargain's: a share of his life, never his last of it */
const TRS_toll = (h, k, el) => { if (h.hp > 1) dealDamage(h, { src: null, amount: h.maxHp * k, leaves: 1, el, statusChance: 0, kb: 0, noNumber: false, tags: ['dot'] }); };   // (nor does it set him alight, which might)
const TRS_BOONS = {
  /* his rolls burn what they pass; his flasks are gone, and any he finds burns up round him (TRS_boil) */
  cinder: { color: '#ff8a3a', sign: 'flame',
    take(h, b) { b.had = h.potions; }, over(h, b) { h.potions = Math.max(h.potions, Math.min(h.maxPotions, b.had || 0)); },
    step(h, b, dt) {
      h.potions = 0; if (!TRS_through(h)) { b.at = null; return; }
      if (b.at && Math.hypot(h.x - b.at[0], h.y - b.at[1]) < 10) return; b.at = [h.x, h.y];
      if ((h.z || 0) < 14) TRS_fires(h, h.x, h.y, 12); sfxAt('hnd_fire', h, { vol: .3 });
    } },
  /* every chest is cursed, and holds twice */
  greed: { color: '#c060ff', sign: 'skull', ok: (L0, later) => TRS_of(L0).chests.length > 1 && TRS_of(L0).chests.some(later), left: L0 => TRS_of(L0).chests.some(t => !t.st), once: true, take(h, b, L0) { TRS_greed(L0); } },
  /* foes see him from half as far, and he sees no further: his own light shrinks to some three cells, the place's and its braziers' burn low (TRS_DUSK). Not where a depth is dark already */
  dusk: { color: '#7a8aff', sign: 'eye', ok: L0 => !(L0.mechs || []).includes('dark'), blurb(h, L0) {
    const S = TRS_of(L0), D = TRS_DUSK, gp = game.gpu, own = gp && gp.ready && gp.enabled ? D.card : D.own; h.lightR = own[0]; h.lightI = own[1]; h.TRS_dim = true; if (S.gloom || (ED.net && h !== netOwn())) return; S.gloom = true;   // (a friend's on another device darkens his own screen, not this one)
    L.ambient *= D.place; if (gp && gp.ambient) { TRS_dusk.card = TRS_dusk.card || gp.ambient; gp.ambient = TRS_dusk.card.map(v => v * D.place); } for (const b of L0.torches) if (!b.TRS_low) { b.TRS_low = true; b.i = (b.i === undefined ? 1 : b.i) * D.place; }
  } },
  /* the slain burst; whoever stands too near burns a little with them */
  burst: { color: '#ff5a2a', sign: 'burst',
    kill(e, h) { const m = e.tgt, x = m.x, y = m.y, n = (h.TRS_chain = (h.TRS_chain || 0) + 1); game.after(.2 + .03 * Math.min(6, n), () => { h.TRS_chain--; if (!h.alive || !ED.L) return; TRS_blast(x, y, 34); FX.nova({ team: 'hero', src: h, x, y, r0: 4, r1: 34, dur: .16, el: 'fire', hit: TRS_blow(h, 1.1, 'fire') }); for (const q of standing()) if (Math.hypot(q.x - x, q.y - y) < 26 && !(q.dodgeT > 0)) TRS_toll(q, .04, 'fire'); }); } },
  /* lightning strikes what comes near him, and him if he stands still in a fight */
  storm: { color: '#ffe45a', sign: 'bolt',
    step(h, b, dt) {
      b.wait = (b.wait === undefined ? .8 : b.wait) - dt; let near = null, bd = 100 * 100, fight = false; for (const m of ED.foes) { if (!m.alive || m.untargetable || m.dormant || m.spawnT > 0) continue; const d = d2(m.x, m.y, h.x, h.y); if (m.ai && m.ai.aware && d < 170 * 170) fight = true; if (d < bd && (m.boss || (m.ai && m.ai.aware))) { bd = d; near = m; } }
      if (b.wait <= 0 && near) { b.wait = 1.1; FX.strike({ team: 'hero', src: h, x: near.x, y: near.y, r: 13, delay: .28, el: 'storm', hit: TRS_blow(h, 1.5, 'storm') }); }
      b.still = fight && Math.hypot(h.vx, h.vy) < 12 && !heroDodges(h, 0) ? (b.still || 0) + dt : 0; if (b.still > 1.1) { b.still = -.5; const x = h.x, y = h.y; FX.strike({ team: 'foe', src: null, x, y, r: 13, delay: .5, el: 'storm', hit: { amount: h.maxHp * .1, el: 'storm', kb: 0 } }); }
    } },
  /* each he slays mends him; his life drips away */
  thirst: { color: '#ff3a5a', sign: 'drop',
    step(h, b, dt) { const low = h.maxHp * .2; if (h.hp > low) h.hp = Math.max(low, h.hp - h.maxHp * .012 * dt); },
    kill(e, h) { const m = e.tgt; if (h.dead) return; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * (m.boss ? .5 : m.elite ? .18 : .06)); TRS_sip(m.x, m.y, m.z || 0, h); } },
  /* foes spill twice the gold; each blow on him spills his */
  toll: { color: '#ffd23a', sign: 'coin',
    kill(e, h) { const m = e.tgt; if (m.noLoot) return; const n = Math.max(1, Math.round((3 + rnd() * 7) * TUNE.goldDrop * SCALE.gold(m.level || ED.depth || 1) * (1 + (h.stats.goldFind || 0) / 100) * (m.boss ? 24 : m.elite ? 3 : .6))), k = m.boss ? 6 : m.elite ? 3 : 1; for (let i = 0; i < k; i++) dropLoot('gold', m.x, m.y, { n: Math.ceil(n / k) }, h); },
    hurt(e, h, b) { if (!(e.dmg > 0) || (e.hit && e.hit.noNumber) || game.time - (b.spilt || -9) < .5 || h.gold < 4) return; b.spilt = game.time; const lost = Math.min(h.gold, Math.max(4, Math.round(h.gold * .08))), k = 5; h.gold -= lost; P.text(h.x, h.y, 34, ISO('-' + fmt(lost)), '#ff9a4a'); sfxAt('hnd_coins', h);
      for (let i = 0; i < k; i++) { const a = rnd() * TAU; dropLoot('gold', h.x, h.y, { n: Math.max(1, Math.round(lost * .7 / k)), t: -.7, z: 14, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, vz: 130 }, h); } } },   // (most of it may be caught again, if there is time for it)
  /* he rolls without end; his ember comes only by blows */
  wings: { color: '#8affc8', sign: 'right', step(h) { h.dodges = h.maxDodge; } },
  /* a shade of him fights at his side; a third of his life is its */
  shade: { color: '#8fe8ff', sign: 'sword', stats: { lifePct: -33 },
    step(h, b, dt) { if (ED.allies.some(a => a.kind === 'echo' && a.owner === h && a.alive && a.TRS)) { b.gone = 0; return; } if ((b.gone = (b.gone || 0) + dt) < .8) return; b.gone = 0; const a = SKS_echo(h, Object.assign(skillCtx(h, 'echo', 0), { rune: null }), 1, 3600, .45); a.TRS = true; P.ring(h.x, h.y, 4, 30, '#8fe8ff', .4); sfx('chime', { vol: .4, pitch: .8 }); },
    over(h) { for (const a of ED.allies) if (a.kind === 'echo' && a.owner === h && a.TRS) a.life = Math.min(a.life, a.t + .4); } }
};
for (const id in TRS_BOONS) TRS_BOONS[id].id = id;
/** Dusk: how far his own light reaches (92 without it) and how bright it is (.85); the same by the graphics card's light, which falls off sooner; and what is left of the place's */
const TRS_DUSK = { own: [52, .8], card: [70, 1.25], place: .25 };
/** the graphics card's light of a place is one for all of them and nobody sets it anew: as it was before Dusk, while Dusk is on it */
const TRS_dusk = { card: null };
/** what is said of boon id: its name, and what the prompt offers. (Asked as they are needed: a line stays a line) */
const TRS_boonName = id => TX('altar.' + id + '.name'), TRS_boonOffer = id => TX('altar.' + id + '.offer');
/** what the HUD's tooltip says of buff b beside its name: what he took and what it costs him, where it is an altar's */
const TRS_note = b => (typeof b.id === 'string' && b.id.startsWith('TRS_') && Object.hasOwn(TRS_BOONS, b.id.slice(4)) ? [{ t: cap(TRS_boonOffer(b.id.slice(4))), c: '#fff2c4' }] : []);
/** every shut chest of the level is a cursed one now, and says so: a violet breath over each */
function TRS_greed(L0) { const S = TRS_of(L0); if (S.greed) return; S.greed = true; for (const t of S.chests) if (!t.st) { t.bars = 0; TRS_quiet(() => { P.smoke(t.x, t.y, 6, 5, { size: 3, color: '#5a2a8a', dark: '#1a1028', light: '#a060e0' }); P.ring(t.x, t.y, 4, 26, '#c060ff', .5); }); } }
/** a slain one goes up (one of NET_MAKERS) */
function TRS_blast(x, y, r0) { TRS_quiet(() => { P.fire(x, y, 6, 7, { size: 4, speed: 60 }); P.sparks(x, y, 8, 8); P.smoke(x, y, 8, 2, { size: 4 }); P.ring(x, y, 4, r0, '#ffb060', .3); }); sfxAt('explode', { x, y }, { vol: .5, pitch: 1.2 }); shake(1.6); }
/** a red thread from the slain to him (one of NET_MAKERS) */
function TRS_sip(x, y, z, h) { TRS_quiet(() => { for (let i = 0; i < 7; i++) { const k = i / 7; P.add({ kind: 'ember', x: x + TRS_r(-4, 4), y: y + TRS_r(-4, 4), z: z + 8 + TRS_r(0, 8), vx: (h.x - x) * (2 + k), vy: (h.y - y) * (2 + k), vz: 14, drag: .4, max: .42, color: '#ff4a6a' }); } }); }

/* ---------- it begins, lasts and ends ---------- */
/** hero h has boon id for level L0 */
function TRS_grant(h, id, L0) {
  const B = TRS_BOONS[id]; TRS_strip(h); const b = { id: 'TRS_' /* not words */ + id, name: TRS_boonName(id), color: B.color, glyph: B.sign, t: 1e9, L: L0 }; if (B.stats) b.stats = Object.assign({}, B.stats); h.buffs.push(b); if (B.take) B.take(h, b, L0);
  if (B.stats) { const k = h.hp / h.maxHp; computeStats(h); h.hp = Math.max(1, h.maxHp * k); } return b;
}
/** whatever boon he has ends */
function TRS_strip(h) { const q = TRS_boonOf(h); if (!q) return; const [B, b] = q; h.buffs = h.buffs.filter(x => x !== b); if (B.stats) computeStats(h); if (B.over && ED.net !== 'client') B.over(h, b); }
BUS.on('step', ({ L: L0, dt }) => {
  let dim = false; for (const h of ED.heroes) {
    const q = TRS_boonOf(h), away = !!q && !!q[1].L && L0 !== q[1].L, looks = !!q && !!L0 && !away && q[0].blurb;
    if (looks) { looks(h, L0); dim = true; } else if (h.TRS_dim) { h.TRS_dim = false; h.lightR = h.lightI = undefined; }   // (his own light is his again: in town, in the next depth)
    if (!q) continue; const [B, b] = q; if (ED.net === 'client') { if (B.id === 'wings') B.step(h); continue; }
    if (away) { if (!ED.savedLevel || ED.savedLevel.L !== b.L) TRS_strip(h); continue; }   // (in town, with the depth kept for him behind the portal: it waits)
    if (h.alive && !h.dead && B.step) B.step(h, b, dt, L0);
  }
  if (!dim && TRS_dusk.card) { if (game.gpu) game.gpu.ambient = TRS_dusk.card; TRS_dusk.card = null; }
}, 'global');
BUS.on('kill', e => { const h = heroOf(e.src); if (!h || ED.net === 'client' || !e.tgt || e.tgt.team !== 'foe') return; const q = TRS_boonOf(h); if (q && q[0].kill) q[0].kill(e, h, q[1]); }, 'global');
BUS.on('hurt', e => { const h = e.tgt; if (!isHero(h) || ED.net === 'client') return; const q = TRS_boonOf(h); if (q && q[0].hurt) q[0].hurt(e, h, q[1]); }, 'global');
/** the mark at his feet: a ring in its colour that turns, and its sign before him on the floor */
BUS.on('draw', ({ r }) => {
  for (const h of ED.heroes) {
    const q = TRS_boonOf(h); if (!q || h.dead || (q[1].L && q[1].L !== ED.L) || !r.visible(h.x, h.y, 0, 20)) continue; const c = q[0].color, t = game.time, a = .5 + .2 * Math.sin(t * 2.6);
    r.decal(() => { r.groundRing(h.x, h.y, 10.5, c, a); for (let i = 0; i < 3; i++) { const w = t * .9 + i / 3 * TAU; r.groundArc(h.x, h.y, 11.5, 13.5, w, w + .7, c, a); } }, { emissive: .7 });
  }
}, 'global');

/* ---------- the altar ---------- */
/** its five candles, [across, ahead, how tall], on its slab TRS_SLAB high */
const TRS_CANDLES = [[-9.6, -2.6, 5], [-6.4, -4, 3.2], [9.6, -2.4, 4.2], [6.3, -4, 6.2], [0, -4.4, 2.6]], TRS_SLAB = 11.2;
E.addAssets({ set: 'trsaltar', format: 1, shapes: {
  altar: { params: { lit: 0 }, mats: { a: '#6a6280 speck amount=.1', b: '#4a4460 speck amount=.1', c: '#e8dcc0', r: '#7a2a2a', e: '#ffd36a none glow=1' },
    make: () => [['box', 'b', [0, 0, 0], [27, 14, 2]], ['box', 'a', [0, -.5, 2], [21, 9, 7]], ['mirror', 'x', ['box', 'b', [8.6, 0, 2], [3, 10.4, 7]]], ['box', 'a', [0, -.3, 9], [25, 12.4, 2.2]],
      ['box', 'r', [0, .1, 11.2], [7.4, 12.6, .4]], ['box', 'r', [0, 6.1, 4], [7.4, .5, 7.6]], ['box', 'e', [0, 6.5, 6], [2.8, .3, 2.8], { rot: [0, 45, 0] }], ['mirror', 'x', ['box', 'e', [3.1, 6.45, 4.4], [.7, .25, 6.6]]],
      ...TRS_CANDLES.map(([x, y, h]) => ['cyl', 'c', [x, y, 11.2], .95, h])] }
} });
function TRS_altar(x, y, facing, boon, stone) {
  return { kind: 'TRS_altar' /* not words */, x, y, r: 9, top: 13, solid: true, hittable: false, keep: true, mapColor: TRS_BOONS[boon].color, facing, boon, stone, lit: 0, took: [], t: 0, ph: (x + y) % 7, update(dt) { TRS_altarStep(this, dt); }, draw(r) { TRS_drawAltar(this, r); } };
}
/** who a hero is to whatever remembers that he has had his share of it (an altar, a camp's fire, a tome): in a shared world his player's number, which is one on every copy; else a number of his own, given to him the first time it
 *  is asked. Never his seat: once its player is gone the next one sits there, who has had nothing yet */
const TRS_who = h => (h.pid !== undefined ? h.pid : h.TRS_id || (h.TRS_id = ++TRS_ids.n)), TRS_ids = { n: 0 };
function TRS_altarStep(t, dt) {
  t.t += dt; t.lit = Math.max(0, t.lit - dt * .5); const B = TRS_BOONS[t.boon], open = TRS_offers(t);
  TRS_quiet(() => { if (open && Math.random() < dt * 7) P.add({ kind: 'ember', x: t.x + TRS_r(-11, 11), y: t.y + TRS_r(-6, 6), z: 11, vx: TRS_r(-3, 3), vy: TRS_r(-3, 3), vz: TRS_r(10, 22), drag: .3, max: 1.5, color: B.color }); });
}
/** does it still offer: not to somebody who has knelt; one that is the whole level's bargain once in all, and as long as there is any use in it */
const TRS_offers = t => { const B = TRS_BOONS[t.boon]; return (B.once ? !t.took.length : ED.heroes.some(h => !t.took.includes(TRS_who(h)))) && (!B.left || B.left(ED.L)); };
function TRS_drawAltar(t, r) {
  if (!r.visible(t.x, t.y, 0, 60, 30, 60)) return; const B = TRS_BOONS[t.boon], burning = t.took.length > 0, open = TRS_offers(t), c = Math.cos(t.facing), s = Math.sin(t.facing), pulse = .75 + .25 * Math.sin(game.time * 2.2 + t.ph);
  const on = open || burning, q = t.looks || (t.looks = [null, null]), m = E.material(t.stone).q; r.shape('trsaltar:altar', t.x, t.y, 0, q[+on] || (q[+on] = { facing: t.facing, mats: { a: t.stone, b: { ...m, color: E.shade(m.color, -.18), ramp: undefined }, r: E.shade(B.color, -.55), e: (on ? B.color : E.shade(B.color, -.6)) + ' none glow=1' /* not words */ } }));
  const P3 = (x, y, z) => [t.x - s * x + c * y, t.y + c * x + s * y, z], seen = foeGlowSeen(t.x, t.y, 14), zm = r.view.zoom || 1, k = burning ? 1 + t.lit : .7 * pulse; if (!open && !burning) return;
  L.add(t.x + c * 7, t.y + s * 7, 14, 44 + 26 * k, .35 + .4 * k, { color: B.color }); r.decal(() => r.groundDisc(t.x + c * 13, t.y + s * 13, 11 + 3 * k, B.color, .1 * k), { emissive: .5 });
  if (burning) for (const [x, y, h] of TRS_CANDLES) { const p = P3(x, y, TRS_SLAB + h); r.queue(t.x, t.y, 0, g => { const [a, b] = TRS_pt(r, t.x, t.y, p[0] - t.x, p[1] - t.y, p[2]), T = game.real * 9 + x, u = (1 + t.lit * 1.3) * zm, w = 2.3 * u, H = 5.2 * u, tip = a + Math.sin(T * 1.7) * w * .2; px.glow(g, 1); r.glowDisc(g, a, b - H * .35, 2.6 * u, B.color, .16); px.poly(g, [[a - w / 2, b], [tip, b - H * (.9 + .1 * Math.sin(T * 2.3))], [a + w / 2, b]], B.color); px.disc(g, a, b - H * .2, w * .42, B.color); px.poly(g, [[a - w * .24, b], [tip * .5 + a * .5, b - H * .55], [a + w * .24, b]], '#fff6d8'); }, { emissive: seen, bias: .05 }); }
  if (open) { const z = 31 + Math.sin(game.time * 1.7 + t.ph) * 1.6; r.queue(t.x, t.y, z, g => { const [a, b] = TRS_pt(r, t.x, t.y, 0, 0, z), u = Math.max(1, Math.round(zm)); TRS_sign(g, Math.round(a), Math.round(b), B, u, pulse); }, { emissive: seen, bias: .4 }); }
}
/** a boon's sign as it hangs over its altar: a dark medal with a rim of its colour, turning a spark round it */
function TRS_sign(g, x, y, B, u, pulse) {
  px.glow(g, 1); px.blend(g, .62, 'normal', () => px.disc(g, x, y, 6.6 * u, '#0c0816')); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, k = (a / TAU + game.time * .35) % 1; px.dot(g, x + Math.cos(a) * 7.4 * u, y + Math.sin(a) * 7.4 * u, k > .8 ? '#ffffff' : k > .5 ? B.color : E.shade(B.color, -.3 + .2 * pulse)); }
  UI_glyph(g, B.sign, x - 4 * u, y - 4 * u, B.color, u);
}
/** the candles catch, all at once (one of NET_MAKERS) */
function TRS_kindle(x, y, color) { TRS_quiet(() => { P.ring(x, y, 5, 46, color, .5); P.glints(x, y, 18, 14, color, 26); P.fire(x, y, 14, 5, { size: 2.6, speed: 26 }); for (let i = 0; i < 16; i++) P.add({ kind: 'ember', x: x + TRS_r(-10, 10), y: y + TRS_r(-6, 6), z: 12, vx: TRS_r(-20, 20), vy: TRS_r(-20, 20), vz: TRS_r(30, 80), drag: 1, max: 1.1, color }); }); sfxAt('hnd_fire', { x, y }); sfxAt('hnd_breath_out', { x, y }, { vol: .5, pitch: .6 }); sfx('chime', { vol: .5, pitch: .75 }); shake(1.5); }

/* ---------- on his knee ----------
 * vow, 0 to 1: the blade brought up point down (.18), a knee (.4), the head bowed (.65), up again. The Codex shuts on its quill as on a hilt; Dan crosses his scythes before him, their points in the floor */
for (const [name, up, low] of [['vow', -1, -.32], ['vowStaff', 1, -.36]]) E.gesture(name, { word: v => v, rank: 'work' /* not words */, beats: [['raise', .14], ['knee', .18], ['bow', .2], ['rise', .28]],   // (vowStaff: with a staff in his hands it stands on its foot, its head over his)
  poses: { raise: { hands: ['palms', .12, 0, .02], blade: [.1, 0, up], ease: 'outQuad' }, knee: { kneel: 'R', hands: ['palms', .3, 0, low], blade: [.03, 0, up], bend: [.12, 0, 0], head: [0, -.15], ease: 'inQuad' }, bow: { kneel: 'R', hands: ['palms', .3, 0, low], blade: [.03, 0, up], bend: [.32, 0, 0], head: [0, -.55] } } });
def('moves', 'vow', { entry: 'vow', state: { vow: .5 }, secs: .3, gives: 'none', instead: ['hold'], much: TRS_inOut(.4, .72), rate: [26, 14], rank: 2, like: { pose: 'kneel' },
  codex: (x, t, s, rig) => ({ quick: 2, z: 12.5 + .3 * STD_sin(rig, 2), tilt: [.42, 0], shut: .3, L: [8.5, 1.4, 15], R: [8.5, 1.4, 17.5], quill: [.06, -.05, -1], palm: [.3, .7, -.6], gripL: 1, gripR: 1, nod: .75, mask: [2.5, 0, -2], halo: [2.5, .5, .5], leaves: [-1, .5, -1] }),
  dan: () => ({ z: 6.8, at: [-2, 0], tilt: [.7, 0], L: [9.5, 2.4, 13, -68, -34], R: [10.5, 2.4, 13, -68, -34], feet: [1.5, 6.4, 0], nod: .95, look: 0, jaw: 0, tail: [-1.5, 0, 0] }) });
/** hero h kneels at altar t (the use's press); what he takes is his at .5 s, as his head is down */
const TRS_VOW = { dur: .8, at: .5 };
function TRS_kneel(h, t, u) {
  MOV.applied = true; const a = angTo(h, t), word = h.rig instanceof E.Humanoid && h.rig.o.weapon === 'staff' ? 'vowStaff' : 'vow' /* not words */; let done = false; sfxAt('hnd_kneel', h, { vol: .6 }); TRS_cardOff(t.x, t.y);
  return startAction(h, { name: 'TRS_vow' /* not words */, atUse: u, cancel: true, frail: true, moveK: 0, face: a, rig: { [word]: .001 },
    update(dt) {
      this.t += dt; h.vx = h.vy = 0; this.rig = { [word]: Math.min(1, .001 + this.t / TRS_VOW.dur) };
      if (!done && this.t >= TRS_VOW.at) { done = true; asWorld(() => TRS_sworn(h, t), u); this.moveCancel = true; }
      if (this.t > TRS_VOW.dur - .12) this.free = true; return this.t < TRS_VOW.dur;
    } });
}
/** he has taken it: the candles, the mark at his feet, its name over him */
function TRS_sworn(h, t) {
  const w = TRS_who(h), B = TRS_BOONS[t.boon]; if (t.took.includes(w)) return; t.took.push(w); t.lit = 1; TRS_kindle(t.x, t.y, B.color); handsEvent('knelt', { h, what: 'altar', id: t.boon, thing: t }); if (ED.net === 'client') return;
  TRS_grant(h, t.boon, ED.L); P.text(h.x, h.y, (h.head || 26) + 14, CAPS(TRS_boonName(t.boon)), B.color, { scale: 1 });
}
const TRS_altarUse = t => ({ thing: t, r: 12, many: true, can: h => !t.took.includes(TRS_who(h)) && TRS_offers(t), text: () => TX('altar.prompt', { offer: TRS_boonOffer(t.boon) }), verb: () => TX('altar.verb'), press: h => { TRS_kneel(h, t, t.use); return true; } });

/* ---------- where it stands ---------- */
const TRS_SHRINES = new Set(['emberdeep:altar-stone', 'emberdeep:shrine-candles']);
def('placers', 'altars', { dressed: true, place(L0, R) {
  if (!L0.exit) return; const S = TRS_of(L0), depth = L0.depth || 1, W = TRS_way(L0), drawn = L0.props.filter(p => TRS_SHRINES.has(p.name) && !p.hidden), want = depth > 1 && R() < TUNE.altarOdds, which = R();
  const dark = p => { p.hidden = true; for (const q of L0.props) if (q.name === 'candle' && Math.hypot(q.x - p.x, q.y - p.y) < 22) q.hidden = true; };   // (what stood round it as it was drawn: its own candles are its own now)
  if (want) {
    const near = (x, y) => { const o = W.off(x, y); return o < 0 ? 0 : W.calm(x, y) / (1 + Math.abs(o - 8) * .12) * (1.25 - clamp(W.along(x, y), .25, 1)); }, worth = p => near(p.x, p.y) * TRS_shows(L0, p.x, p.y, W.seen); let at = null, stone = null;
    for (const p of drawn.slice().sort((a, b) => worth(b) - worth(a))) { if (worth(p) < .3) break; const f = TRS_front(L0, p); dark(p); if (TRS_free(L0, p.x, p.y, 10, p) && TRS_solidAt(L0, p.x, p.y)) { at = [p.x, p.y, f]; stone = p.so && p.so.mats && p.so.mats.a; break; } p.hidden = false; for (const q of L0.props) if (q.name === 'candle' && Math.hypot(q.x - p.x, q.y - p.y) < 22) q.hidden = false; }
    if (!at) at = TRS_nook(L0, R, 13, near, W.seen, 500); if (at && !TRS_solidAt(L0, at[0], at[1])) at = null;   // (near the way and in the first half of it, for a boon is for what is left of a depth. A drawn one far off stays dark, and one of ours stands by the way: nobody goes fifty steps for what he does not know of)
    if (at) {
      const foot = t => W.at(t.x + Math.cos(t.facing) * 15, t.y + Math.sin(t.facing) * 15), here = foot({ x: at[0], y: at[1], facing: at[2] }), ids = Object.keys(TRS_BOONS).filter(id => !TRS_BOONS[id].ok || TRS_BOONS[id].ok(L0, t => foot(t) > here));
      S.altar = addThing(L0, TRS_altar(at[0], at[1], at[2], ids[Math.floor(which * ids.length)], stone || TRS_stone(L0))); addUse(L0, TRS_altarUse(S.altar));
    }
  }
  for (const p of drawn) if (!p.hidden) for (const q of L0.props) if (q.name === 'candle' && Math.hypot(q.x - p.x, q.y - p.y) < 22) q.hidden = true;   // (no other answers, and none looks as if it did)
}, start(L0) { TRS_of(L0).gloom = false; } });   // (its light is set anew each time he comes into it: Dusk dims it again)
/** the stone of the depth, for an altar of ours: its wall's colour */
function TRS_stone(L0) { const th = L0.theme || {}, c = th.wallTop || th.wall || '#6a6280'; return { color: typeof c === 'string' && c[0] === '#' ? E.shade(levelHue(c, L0.hue || 0), .06) : '#6a6280', pattern: 'speck' /* not words */, amount: .1 }; }
/** an altar of ours put into the level in play: for the tests, a film, the Gallery */
function TRS_putAltar(x, y, boon, facing = Math.PI / 2) { const L0 = ED.L, t = addThing(L0, TRS_altar(x, y, facing, boon, TRS_stone(L0))); TRS_of(L0).altar = t; addUse(L0, TRS_altarUse(t)); return t; }
/** the same of a camp's fire: burning, or cold ashes */
function TRS_putFire(x, y, lit = true) { const L0 = ED.L, p = { name: lit ? 'ed:campfire' : 'ed:ashes', shape: 1, x, y, z: 0, hidden: true, o: {}, so: { facing: 0 } }, t = addThing(L0, TRS_fire(p, lit)); TRS_of(L0).fires.push(t); addUse(L0, TRS_fireUse(t)); return t; }
Object.assign(window.__edTreasure, { BOONS: TRS_BOONS, boon: TRS_boon, boonOf: TRS_boonOf, grant: TRS_grant, strip: TRS_strip, altar: TRS_putAltar, fire: TRS_putFire, raise: TRS_raise, hush: TRS_hush, dry: TRS_dry });
