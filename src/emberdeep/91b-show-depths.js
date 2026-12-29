/* =============================================================================
 * THE REEL: SIX ROOMS (91-reel.js, docs/HANDOFF-HANDS.md, B10).
 * Each visit is a real one. Stand in the doorway with the sticks and six slots of
 * the show autopilot. Read the place as it answers: the use offered, the hand up,
 * a chain parting, a wheel on its rail. The path after that is the autopilot's.
 * ============================================================================= */
/** The scene owns the input until its last cue. A visit without its prop (e.g. ?place=off)
 *  goes straight to ordinary play. Leave no press behind. */
function DEP_play(secs, play) {
  return (c, h, I, dt) => {
    if (!h.bot.manual) return;
    I.clear(); I._d = {}; I.worldMove = [0, 0]; I.aimAt = null;
    if (c.t >= secs || play(c, h, I, dt) === false) h.bot.manual = false;
  };
}
/** In a clear lane. Ease in over the last stride. */
function DEP_go(h, I, x, y, stop = 0) {
  const d = Math.hypot(x - h.x, y - h.y), k = clamp((d - stop + 3) / 10, 0, 1) / (d || 1);
  I.aimAt = [x, y]; if (d > stop) I.worldMove = [(x - h.x) * k, (y - h.y) * k]; return d;
}
/** Get close enough for the hand or boot to reach and press only at the intended prompt. */
function DEP_use(h, I, t, at) {
  if (DEP_go(h, I, t.x, t.y, at) > at || useOf(h)?.thing !== t || !heroFree(h)) return false;
  I.press('interact'); return true;
}

/* The Lightless Maw. Take the one lantern that burns. Lift it, run with it to
   light the next post, then draw back and cast it among the eyes. */
function DEP_maw(c, h, I) {
  const t = c.lamp; if (!t) return false;
  if (t.st === 3) { DEP_use(h, I, t, 10); return; }
  if (h.HNA_l !== t) return t.st === 2;
  if (!c.high) { I.aimAt = [376, 745]; c.high = t.up >= 1; return; }
  if (!c.past) {
    const way = [[436, 663], [445, 610], [501, 558], [502, 534]], i = c.i || 0;
    if (DEP_go(h, I, ...way[i]) < 7) { c.i = i + 1; c.past = c.i === way.length; }
    return;
  }
  const a = botCrowd(451, 481, 60, h); I.aimAt = a.n ? [a.x, a.y] : [454, 486];
  if (t.cock < 0) I.press('interact'); if (t.cock < .36) I._d.interact = true;
}

/* Two pockets of ice, one turn apart. Gold first. Then more than gold. */
function DEP_hoard(c, h, I) {
  const a = c.first, b = c.last; if (!a || !b) return false;
  if (!a.st) { DEP_use(h, I, a, 15); return; }
  if (a.t < 1) { I.aimAt = [a.x, a.y]; return; }
  if (!c.round) { if (DEP_go(h, I, 652, 245) < 6) c.round = true; return; }
  if (!b.st) { DEP_use(h, I, b, 15); return; }
  if (b.t < 1) { DEP_go(h, I, 670, 242, 4); I.aimAt = [b.x, b.y]; return; }
  if (!h.cds.frostnova && heroFree(h)) I.press('s2'); else return false;
}

/* The Brood Warrens. This lid breathes. Give it a boot, and when it spits us
   out give it the sweep from the floor. Meet the hop with the next cut. */
function DEP_jaws(c, h, I) {
  const t = c.box; if (!t) return false;
  if (!t.st) { DEP_use(h, I, t, 14); return; }
  if (t.st === 3) return;
  const m = ED.foes.find(q => q.alive && q.trsFed); if (!m) return false;
  const d = Math.hypot(m.x - h.x, m.y - h.y); I.aimAt = [m.x, m.y];
  if (!c.up) {
    if (h.act && h.act.t > .24 && !h.slotQ) I.press('s0');
    if (heroFree(h)) c.up = true;
    return;
  }
  if (d > 25) DEP_go(h, I, m.x, m.y, 21);
  if (d < 32) I._d.s0 = true;
}

/* Three on the bridge, just under the weight it holds. Strike the lashing at
   this end. The third cut lets the whole span go, plank by plank. */
function DEP_span(c, h, I) {
  const B = c.span, p = c.post; if (!p) return false;
  if (B.st) { I.aimAt = [B.x, B.y]; return B.st < 2; }
  if (DEP_go(h, I, p.x, p.y, 20) < 22) I._d.s0 = true;
}

/* The Stormglass Mines. Out of the station, steel out to either side as they
   close in, all the way round until the brakes bite. */
function DEP_rails(c, h, I) {
  const C = c.cart; if (!C) return false;
  if (C.rider !== h) {
    if (c.rode) return false;
    if (DEP_use(h, I, C, 17)) I.worldMove = [1, 0]; return;
  }
  c.rode = true; I.aimAt = [h.x + Math.cos(C.way) * 60, h.y + Math.sin(C.way) * 60];
  if (C.v > 50 && ED.foes.some(m => m.alive && d2(h.x, h.y, m.x, m.y) < 52 * 52)) I._d.s0 = true;
}

/* The Howling Galleries. Count the lamps. Each wave gets its own answer, then
   the lightning seeks out whoever it missed. Return to the chest as the last chain parts. */
function DEP_ring(c, h, I) {
  const t = c.ring; if (!t) return false;
  if (!t.st) { DEP_use(h, I, t, 18); return; }
  if (t.st === 2) { I.aimAt = [t.x, t.y]; return t.t < .85; }
  const q = t.foes.filter(m => m.alive && !(m.spawnT > 0)).sort((a, b) => d2(a.x, a.y, h.x, h.y) - d2(b.x, b.y, h.x, h.y))[0];
  const end = t.gone === t.posts.length, a = .1 + t.t * 1.7, r = end ? 22 : 51;
  DEP_go(h, I, t.x + Math.cos(a) * r, t.y + Math.sin(a) * r, 4);
  I.aimAt = q ? [q.x, q.y] : [t.x, t.y];
  if (!q || !heroFree(h)) return;
  if (c.wave !== t.n) { c.wave = t.n; I.press(SLOT_ACTS[t.n + 1]); }
  else I.press('s1');
}

if (!MOV.off) {
  def('scene', 'maw-light', { at: 'level', depth: 11, hands: ['lanterns', 'step'], zoom: 1.8, shot: 2.3,
    hero: REEL_W(20, 11, [1, 2], { skills: ['blade', 'cleave', 'lunge', 'ember', 'bladethrow', 'whirlwind'] }),
    stand: () => [{ x: 539, y: 700, facing: Math.PI }],
    prep(L0, h, c) { c.lamp = L0.things.find(t => t.kind === 'HNA_light' && t.what === 'lantern' && HNA_isLit(t)); },
    clip: { secs: 17, plan: 'hands' }, botStep: DEP_play(8, DEP_maw) });
  def('scene', 'hoard', { at: 'level', depth: 6, hands: ['chests', 'step'], zoom: 1.95, shot: 3.5,
    hero: { character: 'codex', level: 12, ilvl: 6, rarity: [1, 2], skills: ['cx_quill', 'cx_seal', 'frostnova', 'cx_orbit', 'cx_folio', 'chainlightning'] },
    stand: () => [{ x: 494, y: 228, facing: -.3 }],
    prep(L0, h, c) { c.first = REEL_near(L0, 'TRS_chest', 584, 199); c.last = L0.TRS?.chests.find(t => t.what === 'cursed'); if (c.last) REEL_shoo(590, 227, 225); },
    clip: { secs: 16, plan: 'hands', visit: 6 }, botStep: DEP_play(7, DEP_hoard) });
  def('scene', 'hungry-chest', { at: 'level', depth: 7, hands: ['chests', 'step'], zoom: 2.1, shot: 1.5,
    hero: REEL_W(14, 7, [1, 2], { skills: ['blade', 'kick', 'cleave', 'leap', 'uppercut', 'bladethrow'] }),
    stand: () => [{ x: 180, y: 320, facing: Math.PI }],
    prep(L0, h, c) { c.box = L0.TRS?.chests.find(t => t.what === 'bites'); if (c.box) REEL_shoo(c.box.x, c.box.y, 210); },
    clip: { secs: 16, plan: 'hands', takesHits: true }, botStep: DEP_play(8, DEP_jaws) });
  def('scene', 'falling-bridge', { at: 'level', depth: 3, hands: ['bridges', 'step'], zoom: 1.6, shot: 2.8,
    hero: REEL_W(10, 5, [1, 2], { skills: ['blade', 'kick', 'cleave', 'leap', 'uppercut', 'bladethrow'] }),
    stand: () => [{ x: 382, y: 496, facing: -.7 }],
    prep(L0, h, c) {
      const B = c.span = L0.HNB_ropes?.find(t => t.must); if (!B) return; c.post = B.posts.find(p => !p.e && p.a === 1);
      const pack = ++spawnPack.n;
      for (const [s, out] of [[103, 6], [118, -5], [136, 2]]) {
        const [x, y] = HNB_point(B.S, s, out), m = spawnMonster('husk', x, y, { instant: true }); m.pack = pack; m.ai.aware = true; m.facing = angTo(m, h);
      }
    },
    clip: { secs: 17, plan: 'hands', visit: 7 }, botStep: DEP_play(7, DEP_span) });
  def('scene', 'mine-cart', { at: 'level', depth: 8, hands: ['carts', 'step'], zoom: 1.7, shot: 3.3,
    hero: { character: 'dan', level: 16, ilvl: 8, rarity: [1, 2] },
    stand: () => [{ x: 432, y: 760, facing: 0 }],
    prep(L0, h, c) { c.cart = L0.things.find(t => t.kind === 'HNB_cart' && t.i === HNB_station(L0)); },
    clip: { secs: 20, plan: 'hands' }, botStep: DEP_play(17, DEP_rails) });
  def('scene', 'shut-ring', { at: 'level', depth: 4, hands: ['rooms', 'step'], zoom: 1.6, shot: 2.5,
    hero: { character: 'codex', level: 14, ilvl: 7, rarity: [1, 2], skills: ['cx_quill', 'chainlightning', 'frostnova', 'voidrift', 'meteor', 'cx_seal'] },
    stand: () => [{ x: 578, y: 120, facing: Math.PI }],
    prep(L0, h, c) { c.ring = L0.things.find(t => t.kind === 'RMB_ring'); },
    clip: { secs: 20, plan: 'hands' }, botStep: DEP_play(19, DEP_ring) });
}
