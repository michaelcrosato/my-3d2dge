/* =============================================================================
 * MECHANICS: the one new element each depth brings (and the mixes of them past the planned depths)
 * A MECHANIC is def('mechanics', id, {
 *   name: 'Powder Kegs', title: 'The Powder Vaults' (the level name when it is introduced),
 *   adj: 'Blasted' (a composed depth's names: 'The Blasted, Howling Crypts'), noun: 'Powder Vaults' (a name without a
 *   title would take it), color, icon(g, x, y, s),
 *   tip: 'the rule and the exploit, shown on the level card where it is introduced and on its HUD icon',
 *   brief: 'its rule in about 40 characters' (its row on a combination's card, after its name), and the words the card
 *   builds a combination's 'Together:' line from (levelCardInfo, 50-levels-core.js): lure: 'into a rune circle' (where
 *   to bring a pack), act: 'strike a keg' (how to finish it there), move: 'knock packs down a wind lane' (a mechanic
 *   that carries foes), zone: 'rune circles' (a place to fight inside),
 *   place(L, R) (put its things in the level), start(L) (BUS.on(..., 'level') listeners), update(L, dt), draw(L, r),
 *   themes: ['crypt'] (themes it suits), weight
 * })
 * Its words are lines (DESIGN.md, Words): name: TX('mech.powder.name'), each field mech.<id>.<field> in the lines file
 * of the part that def()s it (45-mechanics-core.lines.json's brief says how the card and the names join them).
 * A THING is anything in L.things: { kind, x, y, r, solid, hittable, dead, onHit(hit), update(dt, L), draw(r) }; also top (how high it stands: what flies
 * over that misses it), mapColor (its dot on the minimap), keep (it stays in the list, dead), hidden, and soft: true for what only breaks prettily
 * (54-treasure.js: a blow bursts it and knows nothing of it, a shot goes on through it).
 * The hero side strikes hittable things with every attack (see hitCircle / hitCone), so kegs, pylons and nests
 * need no special input. BUS events (hit, kill, dodge, skill, step...) are the other way in. What his hands work (the use
 * button), where a new thing may stand and floor that changes in play: 17-hands.js.
 * ============================================================================= */
function addThing(L0, t) { t.dead = false; (L0 || ED.L).things.push(t); return t; }
function updateThings(L0, dt) { const T = L0.things; for (let i = T.length - 1; i >= 0; i--) { const t = SPL.at = T[i]; if (t.update) t.update(dt, L0); if (t.dead && !t.keep) T.splice(i, 1); } }
function drawThings(L0, r) { for (const t of L0.things) if (t.draw && !t.hidden) t.draw(r); }
/** an explosion that hurts everyone: monsters fully, the hero for a share, and sets off other things. Nobody's doing as it
 *  goes off (asHero: in versus it hurts each hero once, by his own line), by: who lit it, for the credit of a fall */
function blast(x, y, rad, amount, o = {}) {
  const src = o.src || null, el = o.el || 'fire';
  asHero(null, () => hitCircle('hero', x, y, rad, u => ({ src, indirect: o.indirect, amount, el, kb: o.kb || 200, up: o.up === undefined ? 110 : o.up, ang: Math.atan2(u.y - y, u.x - x), statusChance: .6, tags: ['aoe', 'blast'] })));
  for (const h of ED.heroes) if (h.alive && Math.hypot(h.x - x, h.y - y) < rad + h.r && o.hurtHero !== false) dealDamage(h, { src: null, by: src, amount: amount * (o.heroShare || .12) + 4 * (ED.depth || 1), el, kb: 180, ang: angTo({ x, y }, h) });
  if (el === 'fire') P.explosion(x, y, 6, rad / 30, { flash: rad > 40 }); else { elBurst(x, y, 6, el, 20); sfx('explode'); }
  P.ring(x, y, 4, rad + 6, EL(el).light, .4); FX.scorch(x, y, rad * .6); RST_noise(x, y, 60 + rad * 3);   // (it wakes who rests near by: 33a-at-rest.js)
}

/* ---------- POWDER KEGS (depth 1): the reference mechanic ---------- */
// Kegs sit in clusters along the rooms. Any hit lights the fuse; a moment later it blows, launching monsters and
// setting off kegs nearby. A speedrunner drags a whole pack into a cluster and takes one swing.
def('mechanics', 'powder', { name: TX('mech.powder.name'), title: TX('mech.powder.title'), adj: TX('mech.powder.adj'), noun: TX('mech.powder.noun'), color: '#ff9a3a', depth: 1, weight: 10,
  tip: TX('mech.powder.tip'),
  brief: TX('mech.powder.brief'), lure: TX('mech.powder.lure'), act: TX('mech.powder.act'),
  icon: (g, x, y, s) => { px.ell(g, x + 8 * s, y + 9 * s, 5 * s, 6 * s, '#8a5a32'); px.rect(g, x + 3 * s, y + 6 * s, 10 * s, s, '#5a5a6a'); px.rect(g, x + 3 * s, y + 11 * s, 10 * s, s, '#5a5a6a'); px.line(g, x + 8 * s, y + 3 * s, x + 11 * s, y + s, '#e8d8a0'); px.dot(g, x + 11 * s, y + s, '#ffd36a'); },
  place(L0, R) {
    const n = Math.round(L0.rooms.length * 1.6);
    for (let i = 0; i < n; i++) {
      const [cx, cy] = L0.randomFloor(R, { minStart: 56, minExit: 48, edge: 1 }); const k = R.int(2, 5);
      for (let j = 0; j < k; j++) { const a = R() * TAU, d = j ? 9 + R() * 7 : 0, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; if (kegRoom(L0, x, y)) addThing(L0, makeKeg(x, y)); }
    }
  }
});
/** a keg may stand here: open floor off the start and exit runes, clear of other kegs (they touch, never overlap),
 *  torches, big props and whatever other mechanics placed (a keg in a ward's pillar or on a well's hub reads as clutter) */
function kegRoom(L0, x, y) {
  if (!L0.map.walkable(Math.floor(x / 16), Math.floor(y / 16)) || L0.map.floorAt(x, y) === 'lava' || WLD_bare(L0, x, y)) return false;
  for (const rc of L0.runes || []) if (Math.hypot(rc.x - x, rc.y - y) < rc.r + 8) return false;
  if (L0.exit && Math.hypot(L0.exit.x - x, L0.exit.y - y) < 36) return false;
  for (const t of L0.things) if (!t.dead && !t.mark && Math.hypot(t.x - x, t.y - y) < (t.kind === 'keg' ? 9.5 : t.MKB_big ? t.r * .45 : Math.min(t.r || 5, 30) + 9)) return false;
  for (const b of L0.torches) if (Math.hypot(b.x - x, b.y - y) < 13) return false;
  for (const p of L0.props) if (Math.hypot(p.x - x, p.y - y) < ((p.o && p.o.size) || 1) * 8) return false;
  return true;
}
/** the mark of a barrel that kills, over one w by h whose foot's middle is at (x, y) on the picture g: a broad dark red band edged with light and a skull on it, which reads in grey too, and a stub of
 *  fuse that smokes (lit: it burns). Every powder keg has it wherever it is drawn (24-moves.js: in his hands, in the air, a ghost's), and no harmless barrel */
function KEG_mark(g, x, y, w, h, lit) {
  const X = x - Math.floor(w / 2), Y = y - h, B = Math.max(5, Math.round(h * .38)), b = Y + Math.round(h * .32), m = X + Math.floor(w / 2), t = game.real, e = Math.max(1, Math.round(w * .2));
  px.rect(g, X, b, w, B, '#8e1016'); px.rect(g, X, b, e, B, '#c02a26'); px.rect(g, X + w - e, b, e, B, '#5a0810'); px.rect(g, X, b - 1, w, 1, '#fff2cc'); px.rect(g, X, b + B, w, 1, '#ecd49c');
  const sy = b + Math.floor((B - 5) / 2); for (const [dx, dy, l] of [[-1, 0, 3], [-2, 1, 5], [-2, 2, 1], [0, 2, 1], [2, 2, 1], [-1, 3, 3], [-1, 4, 1], [1, 4, 1]]) px.rect(g, m + dx, sy + dy, l, 1, '#fff4d8');
  px.dot(g, m, Y - 1, '#e8d8a0'); px.dot(g, m + 1, Y - 2, '#e8d8a0'); px.dot(g, m + 1, Y - 3, lit ? '#ffffff' : '#ff9a3a'); if (lit) px.dot(g, m + 2, Y - 4, '#ffd36a'); else for (let i = 0; i < 2; i++) { const u = (t * .7 + i / 2) % 1; if (u < .85) px.dot(g, m + 1 + Math.round(Math.sin(u * 5 + i) * 1.4), Y - 4 - Math.round(u * 6), u < .5 ? '#b8b0bc' : '#7a7480'); }
}
/** a powder barrel's width and height on the picture of view v (the engine's barrel, 1.1 of its size) */
const KEG_size = v => { const k = 1.1 * (E.style.propSize || 1) * (v.zoom || 1); return [Math.max(3, Math.round(12 * k)), Math.max(3, Math.round(15 * k))]; };
function makeKeg(x, y) {
  const k = { kind: 'keg', x, y, r: 5, solid: true, hittable: true, fuse: -1, v: (Math.random() * 3) | 0, src: null,
    onHit(hit) {
      if (this.fuse < 0) {
        this.fuse = hit.tags && hit.tags.includes('blast') ? .12 + Math.random() * .12 : .35;
        // Keep the old credit for loot. A fuse first lit by gear or a foe earns no other hands power.
        this.src = hit.src && hit.src.team === 'hero' ? hit.src : ED.hero;
        this.indirect = !isHero(hit.src) || HPW_after(hit); sfx('charge', { vol: .25, pitch: 2.5 });
      }
    },
    update(dt) {
      if (this.fuse < 0) return;
      this.fuse -= dt; if (Math.random() < .6) P.sparks(this.x, this.y, 16, 1, null, { color: '#ffd36a', hot: '#ffffff' });
      if (this.fuse <= 0) { this.dead = true; blast(this.x, this.y, 34, heroHitAmount(4.5), { src: this.src, indirect: this.indirect, el: 'fire' }); }
    },
    draw(r) {
      const lit = this.fuse >= 0, fl = lit && Math.sin(game.time * 50) > 0;
      r.prop('barrel', this.x, this.y, 0, { color: fl ? '#ff6a3a' : ['#8a3a2a', '#7a4a2a', '#8a5a32'][this.v], size: 1.1 });
      r.queue(this.x, this.y, 0, g => { const [x, y] = r.w(this.x, this.y, 0), [w, h] = KEG_size(r.view); if (lit) px.glow(g, .6); KEG_mark(g, Math.round(x), Math.round(y), w, h, lit); }, { emissive: fl, bias: .01 });
      if (lit) L.add(this.x, this.y, 16, 30, .8, { color: '#ffb050' });
    } };
  return k;
}
/** a damage amount that keeps level mechanics relevant as the hero grows: a share of the hero's weapon hit */
function heroHitAmount(scale) { const h = ED.hero; return h ? heroHit(h, scale, { el: 'fire' }).amount : 20 * scale; }
