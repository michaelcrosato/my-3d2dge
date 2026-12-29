/* =============================================================================
 * STARS OF THE HAND  Three roads just off the heart of the constellation (28-progression.js). In Might and
 * Grace either arm reaches the great star. Fortune has two little roads of its own inside its wheel. Every
 * word is for a particular move and belongs to the hero who made it. No stat, no new press, no automatic
 * allocation. A player can still spend the same 199 points to reach the deep.
 *
 * HST_chart is called as the constellation is made, before this part runs. The numbers on a star are read
 * each time its words are drawn, so what the player set in Progression is what the star promises.
 * ============================================================================= */
function HST_chart(node, link) {
  const road = (region, root, icon, stars, links) => {
    const ids = [root];
    stars.forEach(([id, x, y, words], i) => {
      const big = i === 3, name = TX('stars.' + id + '.name'), rule = words || (() => TX('stars.' + id + '.rule'));
      if (big) PRG_keystone(id, { name, icon, hands: true, get rules() { return [rule()]; } });
      ids.push(node((big ? 'ks_' : 'nt_') + id, [x, y], big ? 'keystone' : 'notable', region, { name, hands: true, rule, ks: big ? id : undefined }).id);
    });
    for (const [a, b] of links) link(ids[a], ids[b]);
  };
  const fork = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4]];
  road('might', 'mi0', 'fist', [
    ['embergrip', -19, -67, () => TX('stars.embergrip.rule', { n: NUM(TUNE.gripEmber) })],
    ['crossguard', -43, -64], ['bonebreaker', -29, -91],
    ['redhand', -58, -86, () => TX('stars.redhand.rule', { life: pct(TUNE.reelLife * 100) })]
  ], fork);
  road('grace', 'gr0', 'wing', [
    ['tailwind', 70, -8], ['springheel', 95, -22, () => TX('stars.springheel.rule', { count: TUNE.heelDodges })],
    ['spurs', 94, 5], ['stormwing', 124, -2]
  ], fork);
  road('fortune', 'fo0', 'shards', [
    ['hiddenflask', 18, -76, () => TX('stars.hiddenflask.rule', { count: TUNE.hiddenPotions })],
    ['deepspark', 20, -96, () => TX('stars.deepspark.rule', { n: NUM(TUNE.deepEmber) })],
    ['walltoll', 49, -50], ['giltedge', 74, -65]
  ], [[0, 1], [1, 2], [0, 3], [3, 4]]);
}

/* The emblems in the three big rings. Four knuckles over the thumb, a pinion, the glint of a broken coin. */
PRG_EMB.fist = (g, x, y, s, T) => {
  const box = (u, v, w, h, c) => px.rect(g, x + u * s, y + v * s, w * s, h * s, c);
  box(-5, -4, 10, 6, T.sh); box(-4, 0, 8, 4, T.base);
  for (let i = 0; i < 4; i++) { const u = -5 + 2.7 * i;
    box(u, -4, 2, 4, T.lt); box(u, -4, 2, 1, T.hi); }
  box(-6, -1, 6, 3, T.sh); box(-6, -1, 5, 2, T.lt); box(-5, -1, 4, 1, T.hi);
  box(-3, 3, 6, 3, T.sh); box(-3, 4, 6, 1, T.lt);
};
PRG_EMB.wing = (g, x, y, s, T) => {
  const p = (u, v) => [x + u * s, y + v * s];
  px.poly(g, [p(-5, 4), p(-4, -2), p(5, -5), p(2, -2), p(-2, 0)], T.hi);
  px.poly(g, [p(-4, 4), p(-2, 1), p(6, -2), p(2, 2)], T.lt);
  px.poly(g, [p(-4, 5), p(4, 2), p(1, 5)], T.base);
};
PRG_EMB.shards = (g, x, y, s, T) => {
  const p = (u, v) => [x + u * s, y + v * s];
  for (const k of [-1, 1]) px.poly(g, [p(1.5 * k, 5), p(3 * k, -1), p(6 * k, -2), p(5 * k, 1.5)], T.lt);
  px.poly(g, [p(0, 4), p(-2, -2), p(0, -6), p(2, -2)], T.base);
  px.poly(g, [p(0, 4), p(-2, -2), p(0, -6)], T.hi);
};

/* His own move, not a listener on every member of a party. The stars are never stats, so no bonus can
 * leak out through a save read in a game without hands. Only a real gain, mark or blow sets MOV.applied. */
function HST_on(ev, fn) {
  BUS.on(ev, e => {
    const h = e.h; if (!h?.tree?.length || !BLT_live(h) || !isHero(h)) return;
    // The same hand as a power's, even where an object bursts or a flying body borrows the hero's
    // name for experience. Ask here, after the powers and their credit rules have loaded (41a).
    const own = ev === 'crashed' ? HPW_crash : ev === 'opened' ? HPW_open : HPW_own;
    if (own(e, h)) fn(e);
  });
}
function HST_fill(h, field, limit, amount, color) {
  if (!(h[field] < limit && amount > 0)) return;
  h[field] = Math.min(limit, h[field] + amount); MOV.applied = true;
  P.glints(h.x, h.y, (h.z || 0) + 13, 4, color, 12); P.ring(h.x, h.y, 3, 16, color, .26);
}
/** A mark comes only to a living foe. Never take a companion's bleed, or bleed somebody else's captive. */
function HST_bleed(h, m, k) {
  if (!m?.alive || m.team !== 'foe' || m.act?.noHit || !(k > 0) || (m.st.bleed?.src && m.st.bleed.src !== h)) return;
  MOV.applied = true; applyStatus(m, 'bleed', heroHit(h, k, { tags: ['dot'] }).amount, h);
  P.bits(m.x, m.y, (m.z || 0) + (m.head || 20) * .65, 6, ['#e64942', '#9a2532', '#ffe4ab']);
}
/** A star that chooses a foe never wakes a sleeping pack. When lightning leaps a second time the wall
 * test starts at the first foe, not the player. */
const HST_awake = m => m.team === 'foe' && aimable(m) && !m.dormant && !m.falling && !m.act?.noHit && !RST_still(m) && !(m.arch?.takedown && !m.alarmed);
function HST_near(x, y, range, accepts) {
  const seen = [];
  eachAimed('hero', x, y, range, m => {
    if (HST_awake(m) && d2(x, y, m.x, m.y) <= range ** 2 && accepts(m) && ED.L.map.los(x, y, m.x, m.y)) seen.push(m);
  });
  return seen.sort((a, b) => d2(x, y, a.x, a.y) - d2(x, y, b.x, b.y));
}

/* MIGHT. A loud finish offers one more grab. Leave it to the player whether to finish, lift or walk on.
 * A foe already on its knees, off the ground, in another pair or out of reach is no new offer. */
HST_on('finished', ({ h, m, kind }) => {
  if (PRG_has(h, 'nt_embergrip')) HST_fill(h, 'ember', h.maxEmber, TUNE.gripEmber, '#ff9a4a');
  if (kind !== 'finish' || !PRG_has(h, 'ks_redhand') || !(TUNE.exeLife > 0 && TUNE.reelLife > 0)) return;
  const [next] = HST_near(h.x, h.y, EXE.range.finish, u => u !== m && !u.boss && !u.elite && !u.arch.bossBody && !u.exeBy &&
    !u.air && !u.st.freeze && !(u.act?.rank >= 3) && !(u.z > 0 && !EXE_lifts(u)) && u.hp > 0 && u.hp <= u.maxHp * TUNE.reelLife && exeBody(u) && !exeKind(h, u));
  if (!next) return;
  MOV.applied = true; next.reelT = game.time + TUNE.exeWindow;
  HST_red(h.x, h.y, next);
});
HST_on('parried', ({ h, m }) => {
  if (!PRG_has(h, 'nt_crossguard') || !m?.alive || m.team !== 'foe' || m.act?.noHit) return;
  MOV.applied = true; applyStatus(m, 'vuln', 0, h); P.ring(m.x, m.y, 16, 3, '#ff6a8a', .28);
});

/* GRACE. He may dodge through a blow in the very vault that carries him over a wall. Its one arc of
 * lightning belongs to the action, even where the two events come several steps apart. */
const HST_struck = new WeakSet();
BUS.on('dodge', ({ h }) => HST_struck.delete(h));   // a plain roll has no action of its own
function HST_wing(h) {
  if (!PRG_has(h, 'ks_stormwing') || !(TUNE.wingHit > 0)) return;
  const leap = h.act || (h.dodgeT > 0 ? h : null); if (HST_struck.has(leap)) return;
  const path = [[h.x, h.y, (h.z || 0) + 10]], hit = new Set(), tags = ['spell', 'chain', 'proc'];
  for (let i = 0; i < TUNE.wingHops; i++) {
    const [x, y] = path[i], [m] = HST_near(x, y, TUNE.wingReach, q => !hit.has(q)); if (!m) break;
    MOV.applied = true; hit.add(m); if (leap) HST_struck.add(leap);
    path.push([m.x, m.y, (m.z || 0) + (m.head || 20) * .55]);
    dealDamage(m, LOT_hit(h, TUNE.wingHit, { el: 'storm', tags, extra: { ang: Math.atan2(m.y - y, m.x - x) } }));
  }
  if (hit.size) HST_arc(h, path);
}
HST_on('perfectDodge', ({ h }) => {
  if (PRG_has(h, 'nt_tailwind')) { MOV.applied = true; applyStatus(h, 'haste', 0, h); P.glints(h.x, h.y, (h.z || 0) + 6, 6, '#8affc8', 12); }
  HST_wing(h);
});
HST_on('vaulted', ({ h }) => {
  if (PRG_has(h, 'nt_springheel')) HST_fill(h, 'dodges', h.maxDodge, TUNE.heelDodges, '#8fe3ff');
  HST_wing(h);
});
HST_on('mounted', ({ h, on }) => { if (PRG_has(h, 'nt_spurs')) HST_bleed(h, on, TUNE.spurBleed); });

/* FORTUNE. One toll a body, even on ice or ridden into the same wall again. The shards have to make
 * the trip, with one real target apiece. A missed shot never strikes a keg or opens another lid. */
const HST_paid = new WeakSet();
HST_on('crashed', ({ h, m, who, into }) => {
  if (m?.team !== 'foe' || m.TRN_post) return;
  if (into === 'foe' && who !== m && who?.lastHit === game.time && who.hitBy === h && PRG_has(h, 'nt_bonebreaker')) HST_bleed(h, who, TUNE.boneBleed);
  if (into !== 'wall') return;
  if (PRG_has(h, 'nt_walltoll') && !m.noLoot && !HST_paid.has(m) && TUNE.wallToll > 0 && TUNE.goldDrop > 0) {
    MOV.applied = true; HST_paid.add(m);
    const n = Math.max(1, Math.round(TUNE.wallToll * TUNE.goldDrop * SCALE.gold(m.level || ED.depth || 1) * (1 + (h.stats.goldFind || 0) / 100)));
    dropLoot('gold', m.x, m.y, { n }, h); sfxAt('coin', m, { vol: .6 });
  }
  if (PRG_has(h, 'ks_giltedge')) HST_gilt(h, m);
});
HST_on('opened', ({ h, thing, what }) => {
  if (!thing || (what !== 'chest' && what !== 'wall')) return;
  if (what === 'chest' && PRG_has(h, 'nt_hiddenflask')) HST_fill(h, 'potions', h.maxPotions, TUNE.hiddenPotions, '#ff8a88');
  if (!thing.lifted && PRG_has(h, 'ks_giltedge')) HST_gilt(h, thing);
});
HST_on('driven', ({ h }) => { if (PRG_has(h, 'nt_deepspark')) HST_fill(h, 'ember', h.maxEmber, TUNE.deepEmber, '#ff9a4a'); });
function HST_gilt(h, from) {
  if (!(TUNE.giltHit > 0)) return;
  const { x, y } = from, range = TUNE.giltReach, targets = HST_near(x, y, range, m => m !== from).slice(0, TUNE.giltShards);
  if (!targets.length) return;
  MOV.applied = true;
  const tags = ['proj', 'proc'];
  for (const m of targets) {
    const p = FX.bolt({ team: 'hero', src: h, x, y, z: 11, ang: angTo(from, m), el: 'phys', tags, hitSet: new Set([from]),
      hit: LOT_hit(h, TUNE.giltHit, { tags, extra: { noClatter: true } }), look: { color: '#ffd36a', draw: HST_shard, trail: false },
      accepts: u => u === m && HST_awake(u),
      onHit(q, u) { if (u.lastHit === game.time && u.hitBy === h) P.glints(q.x, q.y, q.z, 4, '#ffeb87', 10); } });
    p.life = range / p.speed;
  }
  P.ring(x, y, 4, 22, '#ffd36a', .32); sfxAt('hnd_coins', from, { pitch: 1.32, vol: .55 });
}
/** An airborne label over the same patch of the picture can hide the whole flight of a dart, particularly
 * from above. While one passes behind it wait a frame. Hover, Labels, loot at rest and other views win. */
function HST_firing(r, keys, x, y, w, h) {
  if (!ED.fx.length || !BLT_here()) return false;
  const own = viewHeroes(r);
  if (!own.some(q => q?.tree?.includes('ks_giltedge')) || (keys === undefined ? playerKeys().some(k => k.down('labels')) : keys?.down('labels'))) return false;
  for (const p of ED.fx) if (p.look?.draw === HST_shard && own.includes(p.src) && r.visible(p.x, p.y, p.z, 14, 14, 14)) {
    const [u, v] = r.w(p.x, p.y, p.z), s = 5 * (r.view.zoom || 1);
    if (u + s > x && u - s < x + w && v + s > y && v - s < y + h) return true;
  }
  return false;
}

/* At the blow, the red line runs to the next pair of knees. A pair of chevrons drops, leaving the
 * head clear for the execution key. No number, second prompt or extra time to wait. */
function HST_red(x, y, m) {
  if (!m) return;
  sfxAt('hnd_grip', m, { vol: .65, pitch: .76 }); P.ring(m.x, m.y, 19, 5, '#ff7354', .35);
  FX.visual(.48, (r, u) => {
    if (!m.alive || m.exeBy) return;
    const { x: tx, y: ty } = m;
    const k = E.ease.outQuad(Math.min(1, u * 2)), t = MOV_tall(r.view), s = r.view.zoom || 1;
    const [a, b] = r.w(x, y, 11 * t), [c, d] = r.w(tx, ty, (19 - k * 12) * t);
    r.queue(tx, ty, 25 * t, g => px.blend(g, Math.min(1, (1 - u) * 2.5), 'normal', () => {
      if (u < .45) {
        const p = u / .45, at = f => [lerp(a, c, f), lerp(b, d, f) - 9 * s * Math.sin(Math.PI * f)];
        for (let i = 0; i < 6; i++) {
          const l = at(lerp(p, 1, i / 6)), q = at(lerp(p, 1, (i + 1) / 6));
          px.line(g, ...l, ...q, '#7a1b2c', 3); px.line(g, ...l, ...q, i < 3 ? '#ff835a' : '#ffdb83');
          if (!i) { px.disc(g, ...l, 1.5 * s, '#ffa44a'); px.dot(g, ...l, '#fffbe1'); }
        }
      }
      for (const i of [-1, 1]) {
        const p = c + i * 9 * s;
        const v = p + 3 * i * s;
        px.line(g, v, d - 5 * s, p, d + 1 * s, '#4b1730', 4); px.line(g, v, d - 5 * s, p, d + 1 * s, '#ff593b', 2);
        px.line(g, p - 2 * i * s, d - 2 * s, p, d + 1 * s, '#fff5aa', 2);
      }
    }), { emissive: true, bias: 3 });
    L.add(tx, ty, 12, 24, .85 * (1 - u), { color: '#ff7354' });
  });
}
/** A fork of lightning from the lift, then the afterglow at each end. The contacts are the same
 * for every view. A split screen projects them twice, without another roll or step. */
function HST_arc(h, path) {
  const [x, y] = path[0];
  sfxAt('zap', { x, y }, { vol: .55, pitch: 1.16 });
  for (const p of path.slice(1)) P.sparks(...p, 5, null, { color: '#74ecdd', hot: '#fffbe0' });
  FX.visual(.35, (r, u) => {
    const t = MOV_tall(r.view), s = r.view.zoom || 1, fade = clamp(2 * (1 - u), 0, 1), a = path.map(([i, j, k]) => r.w(i, j, k * t));
    if (h?.alive) a[0] = r.w(h.x, h.y, MOV_drawZ(h, r.view) + 10 * t);
    r.queue(x, y, 36 * t, g => px.blend(g, fade, 'normal', () => {
      // Three feathers fan out on the side away from the bolt. Leave the centre for his body.
      const [cx, cy] = a[0], dir = a[1][0] < cx ? 1 : -1, k = E.ease.outQuad(u);
      for (let i = 0; i < 3; i++) {
        const at = j => [cx + dir * s * (6 + j + k * 9 - i), cy + s * (-2 - j * .5 + i * 3 - k * 7)];
        px.line(g, ...at(0), ...at(8 - i * 2), '#2990a4', 3); px.line(g, ...at(0), ...at(8 - i * 2), '#c6ffe4');
      }
      for (let i = 1; i < a.length; i++) {
        const [p, q] = a[i - 1], [v, w] = a[i];
        if (u < .65) {
          zig(g, p, q, v, w, '#203973', Math.max(3, Math.round(s * 3)), 4, i * 12);
          zig(g, p, q, v, w, '#47d1ec', Math.max(2, Math.round(s * 2)), 4, i * 12);
        }
        zig(g, p, q, v, w, '#d7ffed', 1, 4, i * 12);
        px.disc(g, v, w, Math.max(1, s * 2 * (1 - u)), '#ffffff');
      }
    }), { emissive: true, bias: 3 });
    for (const p of path) L.add(...p, 30, .7 * fade, { color: '#75ffda' });
  });
}
/** A dart of gold with two cut edges. Keep its point even in profile when it flies straight at the eye. */
function HST_shard(g, x, y, p, r) {
  const s = r.view.zoom || 1, [a, b] = r.w(p.x - p.vx * .04, p.y - p.vy * .04, p.z);
  const angle = Math.atan2(y - b, x - a), dx = Math.cos(angle) * s, dy = Math.sin(angle) * s, pt = (i, j) => [x + i * dx - j * dy, y + i * dy + j * dx];
  px.glow(g, 1); px.line(g, a, b, x, y, '#df8020', 2); px.line(g, ...pt(-4, 2), ...pt(-8, 2), '#fff09c');
  px.poly(g, [pt(5, 0), pt(-2, 3.2), pt(-7, 0), pt(-2, -3.2)], '#8a4222');
  px.poly(g, [pt(4, 0), pt(-2, 2.4), pt(-6, 0), pt(-2, -2.4)], '#faab24');
  px.poly(g, [pt(4, 0), pt(-6, 0), pt(-2, -2.4)], '#fff7b0'); px.dot(g, x, y, '#ffffff');
}
netFile({ makers: { HST_red: [() => HST_red, f => { HST_red = f; }], HST_arc: [() => HST_arc, f => { HST_arc = f; }] }, draws: { gilt: HST_shard } });
