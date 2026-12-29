/* =============================================================================
 * THE LAST COAL  (Emberhold, 56-town.js, and a house one walks into, 57-quarter.js)
 *
 *   Supper. What lies on the bar says what comes of it. The seat under it orders it, for that hero alone, and the coin
 *   changes hands only as he takes his first mouthful. A seat and a story cost nothing, even when he has no money.
 *   h.supper is one word (saved), kept through any trip back into a depth by its portal. A level of its own takes it,
 *   once, on levelStart. What he has eaten stays with that level (TVN_serve), as the boon of an altar does.
 *   A story. The stone's first choice, the party leader's visit, even when it is a guest who asks. A fact about a door
 *   that is always there, advice for those which come and go. A second customer hears the same conversation.
 *   The house. TOWN.cheer(L, x, y, seconds, id): they look round and clap ('clap') or give a cheer ('cheer'). A round
 *   of drinks: the two who share a table put down their spoons, rise, clink and retake their seats. The big table is a
 *   floor for dancing, big enough for two. As on the terrace, attack stamps on the beat. A step takes him off either.
 *
 * A use a place, no panel. Any seat of a party can take it; bots do not, nor does any of it come into a round.
 * Private names TVN_. The words are lines (57b-tavern.lines.json, tavern.*). Tuning: Loot & gold, Tavern.
 * ============================================================================= */
const TVN_ok = () => !MOV.off && !ED.round && !ED.net && !ED.staged && !ED.demo && !PTY.vs;
const TVN_can = h => TVN_ok() && h.alive && !h.dead && !(h.dodgeT > 0) && HND_hand(h) && !h.act && !ED.L.leaving;
const TVN_price = n => Math.max(0, Math.round(n));
const TVN_food = {
  pot: { name: TX('tavern.pot'), color: '#ff7540', glyph: 'heart', stat: 'lifeRegen', amount: () => TUNE.mealRegen, offer: () => TX('tavern.pot_offer', { n: '+' + NUM(TUNE.mealRegen) }) },
  moon: { name: TX('tavern.moon'), color: '#9adfff', glyph: 'bolt', stat: 'emberRegen', amount: () => TUNE.mealEmber, offer: () => TX('tavern.moon_offer', { n: '+' + NUM(TUNE.mealEmber) }) },
  cake: { name: TX('tavern.cake'), color: '#ffce60', glyph: 'drop', stat: 'potionCharges', amount: () => TUNE.mealFlask, offer: () => TX('tavern.cake_offer', { n: '+' + NUM(TUNE.mealFlask) }) },
  loaf: { name: TX('tavern.loaf'), color: '#eda044', glyph: 'shield', stat: 'armor', amount: () => TUNE.kettaLoaf, offer: () => TX('tavern.loaf_offer', { n: '+' + NUM(TUNE.kettaLoaf) }) }
};
/** A saved order can only be the name of a meal this house makes. */
const TVN_order = h => typeof h.supper === 'string' && Object.hasOwn(TVN_food, h.supper) && (h.supper !== 'loaf' || HME_here(h, 0)) && TVN_food[h.supper];
/** A fresh depth: one supper, from the first step to the last. The moment it is spent is saved as well. */
BUS.on('levelStart', ({ L: l }) => {
  if (!TVN_ok() || !l || l.kind !== 'level') return;
  for (const h of ED.heroes) {
    const M = TVN_order(h); if (!M) continue;
    const b = { id: 'TVN_' /* not words */ + h.supper, name: M.name, color: M.color, glyph: M.glyph, t: 1e9, stats: { [M.stat]: M.amount() } };
    (l.TVN_servings || (l.TVN_servings = new Map())).set(h, b); delete h.supper; TVN_serve(h, b);
  }
  if (l.TVN_servings) saveGame();
}, 'global');
function TVN_serve(h, b) {
  const n = h.maxPotions; h.buffs.push(b); computeStats(h);
  h.potions = Math.min(h.maxPotions, h.potions + Math.max(0, h.maxPotions - n));
}
BUS.on('levelEnd', ({ L: l }) => {
  if (!l || !l.TVN_servings) return;
  for (const [h, b] of l.TVN_servings) { h.buffs = h.buffs.filter(q => q !== b); computeStats(h); h.potions = Math.min(h.potions, h.maxPotions); }
  l.TVN_away = true;
}, 'global');
BUS.on('step', ({ L: l }) => {
  if (!l || !l.TVN_away || !TVN_ok()) return;
  l.TVN_away = false; for (const h of ED.heroes) { const b = l.TVN_servings.get(h); if (b) TVN_serve(h, b); }
}, 'global');
/** On the way down a glimmer of what he had, with his first warm breaths; an extra full flask over his belt. */
BUS.on('draw', ({ r }) => {
  const l = ED.L; if (!l || !l.TVN_servings || l.t > 5) return;
  for (const h of ED.heroes) {
    const b = l.TVN_servings.get(h); if (!b || !h.alive || h.dead) continue;
    r.queue(h.x, h.y, h.z, g => {
      const t = l.t, s = r.view.scale, up = MOV_tall(r.view), a = h.facing, flask = b.stats.potionCharges !== undefined;
      const [x, y] = r.w(h.x + Math.cos(a) * 3, h.y + Math.sin(a) * 3, (h.z + h.head * (flask ? .45 : .8)) * up);
      if (flask) px.blend(g, clamp(4 - t, 0, 1), 'normal', () => { const u = x + 7 * s; px.disc(g, u, y, 2.6 * s, '#50283e'); px.disc(g, u, y, 2 * s, '#ff5038'); px.rect(g, u - s, y - 3.5 * s, 2 * s, 2 * s, b.color); px.dot(g, u - s, y - s, '#fff8de'); });
      for (let i = 0; i < 6; i++) { const u = (t * 1.35 + i / 6) % 1, k = Math.sin(u * Math.PI) * clamp(5 - t, 0, 1), dx = (flask ? 7 : 5 * Math.cos(a)) + Math.sin(i * 3 + u * 5) * (1 + u * 3);
        px.blend(g, k * .8, 'normal', () => px.disc(g, x + dx * s, y - (2 + u * 10) * s, s * (flask ? .65 : .75 + u), i & 1 ? b.color : '#fff1de')); }
    }, { bias: .02 });
  }
}, 'global');

/* ---------- what the road holds ---------- */
/** No visit counted, no depth built: just its recipe. Even a guest goes to the depth on the leader's stone. */
function TVN_road() {
  const lead = ED.heroes[0], d = waystoneDepths(lead)[0], visit = OPN_due(lead, d) ? 1 : ((lead.visits && lead.visits[d]) || 0) + 1;
  const rec = OPN_recipe(d, visit), lines = [['mira', TX('tavern.road', { depth: NUM(d), name: rec.name })]];
  for (const id of rec.mechs) lines.push(['lope', TX('tavern.warn', { element: REG.mechanics[id].name })]);
  lines.push(['ness', rec.boss ? TX('tavern.shut', { boss: REG.bosses[rec.boss].name }) : TX('tavern.open')]);
  if (rec.stage === 1) lines.push(['wilk', TX('tavern.crack')]);
  else if (!MOV.noPlace && d >= RMB_K.from && TUNE.madeRooms > 0) {
    const seal = rec.mechs.find(id => Object.hasOwn(REG.deeds, id));
    if (seal) lines.push(['wilk', TX('tavern.seal.' + seal, { n: NUM(REG.deeds[seal].need || 3), streak: NUM(GAT_STREAK) })]);
  }
  return { rec, lines, t: .25, at: 0 };
}
/** One voice at a time over a head. Neither a panel nor another meal is needed to hear it to the end. */
function TVN_news(W, dt) {
  const q = W.news; if (!q || (q.t -= dt) > 0) return;
  if (q.at === q.lines.length) { W.news = null; return; }
  const [id, text] = q.lines[q.at++], n = W.who[id]; q.t = 2.1 + .014 * text.length; say(n, text, q.t - .15); n.bubble.news = true;
  if (!n.duo && !W.mood) TOWN.kit.tells(n, q.at & 1 ? 'tell' : 'insist');
}

/** A story belongs to the whole room. The speaker can be across a split or behind the little map. In that
 * case the voice comes from that edge of the listener's view. Return the corner of the box and the side of its tail. */
function TVN_speech(r, x, top, w, h) {
  const F = UI.frame, S = SPL_size(r.viewport || { x: 0, y: 0, w: r.W, h: r.H }), M = r.viewport && !S.map ? null : HUD_map(S.w);
  let lo = S.x + 6, hi = S.x + S.w - 6, y = clamp(top, S.y + 27 + HUD_under(), S.y + S.h - h - 54);
  if (M && M[2] && y < S.y + M[1] + M[3] + 3) {
    const end = S.x + M[0] - 6;
    if (end - lo >= w) hi = end;
    else y = S.y + M[1] + M[3] + 3;
  }
  const pad = SPL_clear(S);
  if (pad && y + h + 4 > F.actT) {
    const l = Math.max(lo, S.x + pad[0]), u = Math.min(hi, S.x + pad[1]);
    if (u - l >= w) { lo = l; hi = u; } else y = Math.min(y, F.actT - h - 5);
  }
  return [Math.round(clamp(x - w / 2, lo, hi - w)), Math.round(y), x < lo ? -1 : x > hi ? 1 : 0];
}

/* ---------- sitting and lifting the spoon ---------- */
/** Seat (24a): the book settles on its lower edge, the beast folds its hocks under it. A hand from the bowl to the mask;
 * an open jaw down to the bowl, a snap and a lick. A person has the engine's eat and toast, including what is in his hand. */
const TVN_bite = x => FEL_up(Math.min(x, 3 - x)), TVN_swallow = x => Math.sin(Math.PI * 2 * clamp(x - 2, 0, 1));
// The bite is a gesture in its own right. The stool is a separate move that keeps one hand at rest during a slash.
// Try the spoon by itself in the rig contract, then the two together in the room (tools/hands/tavern.mjs).
def('moves', 'act_eat', { needsProp: true, when: s => FEL_at(s, 'eat'), state: { act: 'eat', actN: 1.5, actSide: -1, actThing: 'ladle' }, like: { pose: 'kneel' }, rank: 2, rate: [15, 9],
  codex(x) { const u = TVN_bite(x), k = TVN_swallow(x); return { L: [9 - 3.65 * u, 4 - 2.6 * u, 12 + 8.5 * u], palm: [.7, .3, .4], gripL: .9, R: [3, 12, 15], quill: [-.5, .35, .8], tilt: [.38 * u, .08], quick: 2, shut: .24 * u + .2 * k, nod: .65 * u + .18 * k, mask: [2.4 * u, 0, -2.8 * u], leaves: [1, 1.5 + 5 * u, 1.3 * k] }; },
  dan(x) { const u = TVN_bite(x), k = TVN_swallow(x); return { at: [-1 + u, 0], z: 8 + .5 * k, tilt: [.26 + .74 * u, -.1], L: [9 + 2.75 * u, 4 - 1.7 * u, 12 + .3 * u, -44, 130], R: [7, 7, 10, -64, 98], feet: [7, 5, 0], knees: [1, .3, .6], jaw: clamp(.9 * Math.sin(u * Math.PI) + .3 * Math.abs(k), .06, 1), nod: .72 * u + .24 * k, tail: [3, 5 * Math.sin(x * 5), .5] }; }
});
const TVN_cup = x => FEL_up(Math.min(x, 5 - x)), TVN_tip = x => FEL_up(Math.min(x - 2, 5 - x));
FEL('toast', 1.4, { needsProp: true, like: { pose: 'cheer' }, rank: 2,
  codex(x) { const u = TVN_cup(x), v = TVN_tip(x); return { L: [5 + 4 * u - 5.1 * v, 8 - 6 * v, 13 + 25 * u - 7.8 * v], palm: [.6, .1, .6], gripL: 1, R: [4, 13, 14], quill: [-.3, .4, .8], add: { z: 2 * Math.sin(u * Math.PI), turn: -.2 * u }, tilt: [-.22 * u, -.13], nod: -.6 * u, shut: .35 * v, halo: [5, 3, 0] }; },
  dan(x) { const u = TVN_cup(x), v = TVN_tip(x); return { L: [8, 6 - 4.4 * v, 12 + 19 * u - 2.6 * v, 106 - 52 * v, 142], R: [1, 8, 13.5, -38, 90], tilt: [.45 - .55 * u, .11], nod: -.65 * u, jaw: .28 + .65 * v, tail: [5 - 5 * u, 6 * Math.sin(x * 4), .6], add: { z: -1 + 2 * u } }; }
});
/** Cup and spoon have a fixed length. The hand lifts one end, the other turns towards the mouth as it nears it.
 * A book has its mask and the end of Dan's nose is a long way from his eyes. The same actual joints are used on all views. */
const TVN_lip = rig => { const J = rig.J, q = J.snout ? [0, 0, -.45] : [2.45, 0, -.8]; return E.V3.add(J.snout || J.head, q); };
function TVN_tool(h, cup) {
  const rig = h.rig, V = E.V3, j = rig.J.handL, p = V.sub(TVN_lip(rig), j), t = (h.rigState.actN || 0) % 1e6, k = cup ? TVN_tip(t) : TVN_bite(t);
  const d = V.norm(V.lerp(cup ? [.22, 0, 1] : [.86, -.1, .54], V.norm(p), k));
  return { hand: rig.hand('L'), tip: V.add([h.x, h.y, h.z], rig.worldOffset(V.add(j, V.mul(d, cup ? 4 : 3.5)))), t };
}
function TVN_inHand(h, r, cup, bread) {
  if (h.rig instanceof E.Humanoid) return;
  const { hand, tip, t } = TVN_tool(h, cup), s = r.view.scale;
  r.queue(h.x, h.y, h.z, g => {
    const [x, y] = r.w(...TWL_seen(h, hand)), [u, v] = r.w(...TWL_seen(h, tip));
    if (cup) {
      px.line(g, x, y, u, v, '#532620', 5 * s); px.line(g, x, y, u, v, '#c47e36', 3.5 * s);
      px.ell(g, u, v, 2.6 * s, 1.25 * s, '#ffedbd'); px.dot(g, u + s, v - s, '#fffce8');
    } else if (bread) {
      px.line(g, x, y, u, v, '#894322', 3 * s); px.line(g, x, y, u, v, '#ffbe4d', 1.8 * s);
      px.disc(g, u, v, s * (t < 1.5 ? 1.7 : 1), '#fff1ad');
    } else {
      px.line(g, x, y, u, v, '#502738', 2 * s); px.line(g, x, y, u, v, '#f4bc63', s);
      px.disc(g, u, v, Math.max(1, 1.4 * s), t < 1.5 ? '#ffe290' : '#d88949');
    }
  }, { bias: .04 });
}
/** A spoon turned back at its owner's mouth. Said by the seat too, before he lifts it. */
E.Humanoid.thing('ladle', { draw(w) {
  const V = E.V3, J = w.J, p = V.sub(V.add(J.head, [2.55, 0, -1]), w.hand), k = FEL_up((w.hand[2] - 12.6) / 3.3);
  const d = V.norm(V.lerp([.45, 0, -.86], V.norm(p), k)), b = V.add(w.hand, V.mul(d, 2.35));
  w.rod(V.sub(w.hand, V.mul(d, 1.4)), b, .55, '#eab568', 1); w.dot(b, 1.13, '#ffd576', 1.2);
} });
const TVN_ready = h => TVN_can(h) && Math.hypot(h.vx, h.vy) < 48;
E.Humanoid.thing('crust' /* not words */, { draw(w) {
  const V = E.V3, to = V.add(w.J.head, [2.55, 0, -1]), d = V.norm(V.sub(to, w.hand)), b = V.add(w.hand, V.mul(d, 2.35));
  w.rod(w.hand, b, 1.16, '#bc6824', 1); w.dot(b, 1.4, '#ffe79e', 1.2);
} });
function TVN_dine(W, h, s, u) {
  if (!TVN_ready(h) || s.by) return false;
  const M = TVN_food[s.id], gold = TVN_price(TUNE.mealGold), paid = !TVN_order(h) && h.gold >= gold;
  const tool = s.id === 'loaf' ? 'crust' : 'ladle', X = h.x, Y = h.y, turn = h.facing, A0 = new E.Action('eat', { body: h, side: -1, thing: tool });
  // At a fixed chair the turn towards a side camera would carry both feet off their marks.
  const body = h.rig instanceof E.Humanoid ? h.rig.o : null, cheek = body?.cheat;
  const a = startAction(h, { name: 'TVN_supper' /* not words */, atUse: u, collide: false, cancel: true, moveK: 0, quiet: true, keepsPose: true, face: -.38, rig: {},
    use: () => ['{key:interact} ' + (a.paid ? TX('tavern.set', { name: M.name }) : TX('tavern.up')), TX('tavern.verb.up'), () => { a.leave = true; }],
    update(dt) {
      this.t += dt; h.vx = h.vy = 0;
      const t = this.t, k = FEL_up(t / .3), go = MOV_stick(h);
      this.face = E.lerpAng(turn, -.38, FEL_up(t / .28));
      h.x = lerp(X, s.x, k); h.y = lerp(Y, s.y, k); this.rig = t < .13 ? { pose: 'crouch' } : { seat: 5.7 };
      if (this.leave || (t > .15 && Math.hypot(...go) > .32)) return false;
      if (t >= .3 && !this.heard) { this.heard = true; if (!W.news) W.news = TVN_road(); }
      if (t > .29 && !this.ate && paid) {
        const take = FEL_up(Math.min((t - .29) / .15, (.68 - t) / .2));
        Object.assign(this.rig, { handL: take, handLX: s.x + 6, handLY: s.y - 8, handLZ: 12.6 });
        if (t <= .47) this.rig.heldL = tool;
        if (t > .47) {
          if (A0.update(dt)) Object.assign(this.rig, TWL_words(A0)); else this.ate = true;
          if (A0.beat === 'bite' && !this.paid && h.gold >= gold && !TVN_order(h)) {
            h.gold -= gold; h.supper = s.id; this.paid = true; saveGame();
            sfxAt('bloop', h, { pitch: 1.15, vol: .55 }); P.glints(h.x, h.y, 19, 7, M.color, 9);
            handsEvent('rested', { h, what: 'seat', thing: s });
          }
        }
      } else if (k === 1) { const n = W.folk.find(n => n.bubble); this.rig.lookAt = { x: n ? n.x : W.who.mira.x, y: n ? n.y : W.who.mira.y, z: 24 }; }
      return true;
    },
    end() { s.by = null; if (body) body.cheat = cheek; MOV_sheathe(h, this, false); sfxAt('hnd_kneel', h, { vol: .25 }); },
    draw(r) { if (this.t > .47 && !this.ate && paid) TVN_inHand(h, r, false, s.id === 'loaf'); } });
  s.by = h; if (body) body.cheat = 0; MOV_sheathe(h, a, true); sfxAt('hnd_kneel', h, { vol: .4 }); return true;
}

/* ---------- a round for the house, or a turn on the table ---------- */
TOWN.cheer = (l, x, y, seconds, id) => {
  const W = l && l.TVN; if (!W) return;
  W.contest = seconds > 0 ? { x, y, left: seconds, id } : null;
};
function TVN_drinks(W, h, u) {
  if (!TVN_can(h) || W.round || W.contest) return false;
  const cost = TVN_price(TUNE.roundGold); if (h.gold < cost) { heroNote(h, TX('tavern.short', { price: NUM(cost) }), '#ffd080', 2); return false; }
  h.gold -= cost; saveGame();
  const X = h.x, Y = h.y, C = W.round = { x: X, y: Y, id: 'toast', t: 0 }, A0 = new E.Action('toast', { body: h, side: -1 });
  const a = startAction(h, { name: 'TVN_toast' /* not words */, atUse: u, face: FLS_front(.21), moveK: 0, cancel: true, keepsPose: true, rig: {},
    update(dt) {
      this.t += dt; const on = A0.update(dt); this.rig = TWL_words(A0);
      if (this.t < .26) { const k = FEL_up(this.t * 4); h.x = lerp(X, 180, k); h.y = lerp(Y, 94, k); this.rig.gait = true; this.rig.vx = (180 - X) * 4; this.rig.vy = (94 - Y) * 4; }
      if (this.t > .16 && Math.hypot(...MOV_stick(h)) > .3) return false;
      if (!C.heard && this.t > .32) { C.heard = true; P.glints(...TWL_seen(h, h.rig.hand('L')), 6, '#ffe074', 9); }
      return on;
    },
    end() { MOV_sheathe(h, this, false); },
    draw(r) { TVN_inHand(h, r, true); } });
  MOV_sheathe(h, a, true); return true;
}
/** The house takes its time over it even if the buyer walks off at once. */
function TVN_round(W, dt) {
  const C = W.round; C.t += dt;
  if (!C.up && C.t >= .22) {
    C.up = true; const { wilk, ness } = W.who;
    for (const n of [wilk, ness]) { n.seat = 0; TOWN.kit.hush(n, true); }
    const pair = E.together(wilk, ness, 'clink', { along: [1, 0], map: ED.L.map });
    if (pair) C.pair = wilk.duo = ness.duo = pair;
    sfxAt('ppl_cheer', C, { vol: .9 });
  }
  if (C.pair && !C.pair.done) {
    C.pair.update(dt);
    if (C.pair.beat === 'clink' && !C.hit) {
      const n = W.who.wilk, b = W.who.ness, p = TWL_seen(n, n.rig.hand('R')), q = TWL_seen(b, b.rig.hand('R'));
      C.hit = true; TOWN.kit.tsfx(TOWN.kit.snd.tink, n.x, n.y, { vol: 1.6 }); P.glints((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, p[2] + 3, 6, '#fff2ba', 9);
    }
  }
  if (C.t > 2.5 && (!C.pair || C.pair.done)) W.round = null;
}
/** A low table, a hop up and off. His attacks stamp, his next press changes the step, a direction gets him off.
 * The board is a solid disc. It stays so under both dancers, even for the instant one leaps off it. */
const TVN_dance = { x: 146, y: 144, z: 10.5, r: 19 };
function TVN_leap(W, h, u) {
  if (!TVN_can(h)) return false;
  const D = TVN_dance, X = h.x, Y = h.y, slots = W.dancers, side = X < D.x ? 0 : 1, i = slots[side] ? 1 - side : side;
  if (slots[i]) return false;
  const x = D.x + (i ? 8 : -8), y = D.y + 1, C = W.show || (W.show = { id: 'jig', x: D.x, y: D.y, h, on: true });
  const jig = () => new E.Action(i ? 'jig' : 'groove', { body: h, side: -1, loop: true });
  if (!slots[0] && !slots[1]) { musicPart('lute', true); A.music(REG.songs.fair, { fade: .35 }); }
  const a = startAction(h, { name: 'TVN_dance' /* not words */, atUse: u, collide: false, slots: true, cancel: true, moveK: 0, face: FLS_front(1.08), keepsPose: true, quiet: true, rig: {}, z: 0, over: 28,
    use() { return this.dancing && !this.off ? ['{key:interact} ' + TX('tavern.change'), TX('tavern.verb.turn'), () => {
      if (this.off) return; const name = this.dancing.name === 'jig' ? 'groove' : 'jig'; this.dancing.cancel(); this.dancing = new E.Action(name, { body: h, side: -1, loop: true }); this.face = FLS_front(this.face + .82); } ] : null; },
    update(dt) {
      this.t += dt; const t = this.t; h.vx = h.vy = 0;
      if (t < .4) {
        const k = clamp((t - .08) / .32, 0, 1);
        h.x = lerp(X, x, FEL_up(k)); h.y = lerp(Y, y, FEL_up(k)); this.z = D.z * k + 12 * Math.sin(Math.PI * k);
        this.rig = k < .06 ? { pose: 'crouch' } : { air: true, pose: k < .65 ? 'cheer' : 'crouch' }; return true;
      }
      h.x = x; h.y = y; this.z = D.z;
      if (!this.dancing) { this.dancing = jig(); sfxAt('thud', h, { vol: .5 }); P.glints(x, y, D.z, 7, '#ffc858', 13); h.rig.kick(-3); }
      const m = MOV_stick(h);
      if (!this.off && Math.hypot(...m) > .3) { const a = Math.atan2(m[1], m[0]); this.off = [D.x + Math.cos(a) * 27, D.y + Math.sin(a) * 27]; this.away = t; this.face = a; }
      if (this.off) {
        const k = clamp((t - this.away) / .24, 0, 1);
        h.x = lerp(x, this.off[0], k); h.y = lerp(y, this.off[1], k); this.z = D.z * (1 - k) + 7 * Math.sin(k * Math.PI); this.rig = { air: true };
        if (k === 1) { P.dust(h.x, h.y, 0, 4, { speed: 17 }); sfxAt('thud', h, { vol: .35 }); return false; } return true;
      }
      if (!this.dancing.update(dt)) this.dancing = jig(); this.rig = FLS_words(this.dancing);
      if (h.slotQ) { TWL_stamps(ED.L, C, h); h.slotQ = null; }
      return true;
    },
    end() {
      h.slotQ = null; slots[i] = null; MOV_sheathe(h, this, false);
      if (this.dancing && !this.dancing.done) this.dancing.cancel();
      if (!slots[0] && !slots[1]) { C.on = false; W.show = null; sfxAt('ppl_cheer', h, { vol: .65 }); musicPart('lute', false); A.music(REG.songs.town, { fade: .6 }); if (ED.L.mix) ED.L.mix(); }
      else C.h = slots[0] || slots[1];
    } });
  MOV_sheathe(h, a, true); slots[i] = h; sfxAt('hnd_kneel', h, { vol: .45 }); return true;
}

/* ---------- at work and at play ---------- */
function TVN_life(l, W, dt) {
  if (W.round) TVN_round(W, dt);
  if (W.contest && (W.contest.left -= dt) <= 0) W.contest = null;
  if (W.prize && (W.prize.left -= dt) <= 0) W.prize = null;
  W.mood = W.round || W.contest || W.show || W.prize; TVN_news(W, dt);
  for (const n of W.folk) n.TWL_crowd = !!(W.mood || W.news);
  const beat = Math.floor(TWL_beat());
  if (W.show && beat !== W.beat) { W.beat = beat; sfxAt('hnd_clap', TVN_dance, { vol: .44, pitch: beat & 1 ? 1 : .8 }); P.ring(TVN_dance.x, TVN_dance.y, 4, 25, '#ffc779', .25); }
  for (const s of W.seats) if (s.by) {
    const h = s.by;
    if (!h.act || h.act.atUse !== s.use || !ED.heroes.includes(h)) s.by = null;
    else HME_plant(h.act, h.rig, dt, false, h.act.t > .44);   // leave the heels where they came down even as he turns to listen
  }
}
const TVN_patron = (id, x, y, f, look, voice) => TOWN.kit.npc(id, { at: [x, y], facing: f, voice, talkR: 13, keepFacing: true,
  name: CAPS(TX('tavern.' + id + '.name')), title: TX('tavern.' + id + '.title'), story: () => [TX('tavern.' + id + '.line')],
  rig: Object.assign({ weapon: null, outfit: 'tunic' }, look) });
TVN_patron('mira', 93, 65, Math.PI / 2, { build: 'bulky', sleeves: 'short', hair: 'ponytail', hat: { style: 'band', color: '#ffcf8c' }, colors: { skin: '#b66d49', cloth: '#26726a', trim: '#fff1c9', hair: '#3a2232', belt: '#d99046' } }, 1.12);
TVN_patron('lope', 49, 90, -.8, { size: 1.1, hair: 'ponytail', cape: { len: 5, width: 5, seg: 3 }, colors: { cloth: '#594888', trim: '#badff4', cape: '#4e4c91', skin: '#e39e70', hair: '#ecc36a' } }, .92);
TVN_patron('wilk', 198, 80, -.74, { build: 'bulky', hair: 'short', face: { beard: .8 }, colors: { cloth: '#b65830', hair: '#4b2920', skin: '#b77c60', trim: '#f4aa3e' } }, .82);
TVN_patron('ness', 224, 80, -2.4, { size: .96, hair: 'ponytail', colors: { cloth: '#3972ad', skin: '#f3c08e', hair: '#b7d2de', trim: '#87d5cc' } }, 1.15);
/** An individual rhythm even when everyone looks round at once. His utensils and Finch's lute give way to his mug. */
function TVN_folk(l, W, K, id, role) {
  const n = W.who[id] = K.person(l, id), finch = id === 'finch', diner = id === 'ness' || id === 'wilk';
  W.folk.push(n); n.S = Object.assign({}, n.S, { near: null, keepFacing: true, talkR: 13 });
  if (finch) { n.x = 163; n.y = 141; n.facing = 2.3; }
  const home = [n.x, n.y], face = n.facing;
  let mood = null, beat = -1, idle = 0;
  n.busy = (q, dt, rs) => {
    n.vx = n.vy = n.seat = 0; const C = W.mood, t = n.lt + role * 2.3, b = TWL_beat();
    const watching = W.contest && diner, far = id === 'ness', at = watching ? far ? [290, 143] : [203, 142] : home;
    const was = mood !== C; if (was) { K.hush(n, true); mood = C; }
    if (diner && Math.hypot(n.x - at[0], n.y - at[1]) > 1.5) {
      const corner = far && ((watching && n.x < 286 && n.y < 99) || (!watching && n.y > 100));
      K.stepTo(n, ...(corner ? [290, 96] : at), 70, dt); K.setIK(n, null, dt); return;
    }
    if (diner) { n.x = at[0]; n.y = at[1]; }
    const target = C || (n.talking && nearestHero(n.x, n.y));
    n.facing = E.approachAng(n.facing, target ? angTo(n, target) : face, dt * 7);
    if (finch && !W.round && !n.talking) {
      n.seat = TVN_dance.z; K.setIK(n, K.lute(n, .9 * Math.sin(b * TAU * 2), C && C.pluck > 0 ? .86 : 0), dt);
      if (C) C.pluck = Math.max(0, (C.pluck || 0) - dt);
      if (Math.floor(b) !== beat) { beat = Math.floor(b); n.rig.kick(1.35); K.note(n, 1, !!C); }
      return;
    }
    if (C) {
      K.setIK(n, null, dt); rs.expr = 'smile';
      if (C === W.round) { if (was && !diner) K.signs(n, 'toast', { bare: true, keep: '' }); return; }
      if (!n.sign) K.signs(n, C.id === 'cheer' ? 'joy' : 'clapAlong', { bare: true });
      if (Math.floor(b) !== beat) { beat = Math.floor(b); n.rig.kick(-2); P.dust(n.x, n.y, 0, 3, { speed: 16 }); }
      return;
    }
    if (diner) n.seat = 5.7;
    if (n.talking) { K.setIK(n, null, dt); if (!n.sign) K.tells(n, 'tell'); return; }
    if (n.sign) { K.setIK(n, null, dt); return; }
    if (id === 'mira') {
      const k = t % 9, x = k < 4 ? 83 : W.seats.length === 4 ? 105 : 144;
      if (Math.abs(n.x - x) > 1.5) { K.stepTo(n, x, 65, 41, dt); K.setIK(n, null, dt); }
      else if (k < 4) { K.setIK(n, { R: [8 + 1.25 * Math.sin(t * 8), 3 + 2.5 * Math.cos(t * 8), 11.7, 'root'], L: [7.5, -4, 11.8, 'root'] }, dt); rs.expr = 'smile'; }
      else if (idle <= t) { K.signs(n, 'pour', { secs: 1.6, keep: '', thing: 'mug' }); idle = t + 5; }
    } else if (id === 'lope') {
      K.setIK(n, { R: [7, 3, 11.5, 'root'], L: [7, -4, 11.5, 'root'] }, dt);
      if (t > idle) { K.signs(n, 'drink', { side: -1, thing: 'mug' }); idle = t + 8; }
    } else if (diner && t > idle) { K.signs(n, 'eat', { keep: '', thing: 'spoon' }); idle = t + (id === 'wilk' ? 3.6 : 4.4); }
  };
  return n;
}

/* ---------- the Last Coal ---------- */
/** A bowl of stew, three dumplings or a wedge of cake. The same colours come down the shaft with him. */
function TVN_plate(r, g, x, y, z, id) {
  const K = TOWN.kit, s = r.view.scale, M = TVN_food[id], c = M.color, t = game.time;
  K.cyl(r, g, x, y, z, z + 1.5, 3.5, '#b48255', { top: '#ffe8ae', n: 10 });
  K.cyl(r, g, x, y, z + 1.5, z + 2, 2.8, '#874324', { top: c, n: 10 });
  const [u, v] = r.w(x, y, z + 2.25);
  if (id === 'loaf') {
    px.ell(g, u, v - s, 4.1 * s, 2.2 * s, '#7e3825'); px.ell(g, u, v - s * 1.55, 3.9 * s, 2 * s, c);
    for (const d of [-2, 0, 2]) px.line(g, u + s * d, v - s * 3, u + s * (d - .8), v - s * 1.6, '#fff1c2', s);
  } else if (id === 'moon') for (const i of [-1, 1, 0]) { px.disc(g, u + 1.4 * i * s, v - (i ? .5 : 1.7) * s, s * 1.25, '#e2f4ff'); px.dot(g, u + 1.4 * i * s, v - (i ? 1 : 2.2) * s, '#ffffff'); }
  else if (id === 'cake') { K.obox(r, g, x, y, z + 1.7, z + 4.3, 2, 1.7, .4, '#ffcf72', '#cd7720'); px.dot(g, u, v - 2 * s, '#ffc9a6'); }
  if (id !== 'cake') for (let i = 0; i < 3; i++) { const a = (t * .57 + i / 3) % 1;
    px.blend(g, Math.sin(a * Math.PI) * .75, 'normal', () => px.disc(g, u + (i - 1 + Math.sin(a * TAU)) * s, v - (4 + a * 10) * s, s * (.65 + a), i & 1 ? c : '#fff5de')); }
}
/** Between the firebacks a great coal with its iron dogs, a kettle and a draught up the flue. */
function TVN_hearth(K, x, y) {
  return K.piece('TVN_hearth' /* not words */, x, y, 13, (r, g) => {
    const s = r.view.scale, box = (u, v, z, hi, w, d, c) => K.obox(r, g, x + u, y + v, z, hi, w, d, 0, E.shade(c, .17), c);
    box(0, -4, 0, 41, 15, 4, '#522d2c'); box(0, 2, 0, 3, 18, 8, '#896353'); box(0, .5, 2, 23, 10, 1, '#2d1720');
    for (const i of [-1, 1]) for (let j = 0; j < 5; j++) box(13 * i, 3, 3 + j * 4, 6.7 + j * 4, 3, 5, j & 1 ? '#916653' : '#744d43');
    box(0, 2, 22, 26, 17, 6, '#7e4637'); box(0, 2, 26, 28, 18, 7, '#b87a40');
    for (let i = -2; i <= 2; i++) { const [a, b] = r.w(x + i * 3.3, y + 4, 5); K.flame(g, a, b, 3.2 * s, (14 - 3 * Math.abs(i)) * s, game.time, i); }
    for (const i of [-1, 1]) K.line3(r, g, [x, y + 7, 22], [x + 4 * i, y + 7, 16], '#43232a');
    K.cyl(r, g, x, y + 7, 10, 16, 5.3, '#423045', { n: 9, bands: [14], band: '#7e5660', top: '#df863e' });
    for (const i of [-1, 1]) { const X = x + i * 8; box(i * 8, 8, 3, 9, .8, 1, '#433244'); K.line3(r, g, [X, y + 4, 4], [X, y + 9, 4], '#4a3540', 2); }
    K.line3(r, g, [x - 8, y + 8, 6], [x + 8, y + 8, 6], '#362233', Math.ceil(s));
  }, { light(r) { const f = .9 + Math.sin(game.time * 5) * .1; K.glowAt(r, x, y + 7, 9, 30, f, '#ff9338'); L.add(x, y + 6, 14, 75, .83 * f, { color: '#ff9e51' }); } });
}
/** Short sections, each with its own depth: seen on the diagonal nobody standing behind the near end loses his face. */
function TVN_bar(l, W, K, add) {
  for (let i = 0; i < 12; i++) {
    const x = 49 + i * 10;
    add(K.piece('TVN_bar' /* not words */, x, 78, 5.7, (r, g) => {
      const z = 10.8 * MOV_tall(r.view);
      K.obox(r, g, x, 78, 0, z - 2, 5.15, 5, 0, null, i & 1 ? '#79462c' : '#643525', { grain: 3 });
      K.obox(r, g, x, 78, z - 2, z, 5.3, 6, 0, '#77452c', '#56331c', { edge: false });
      K.line3(r, g, [x - 5, 84, z], [x + 5, 84, z], '#eda955');
      K.line3(r, g, [x - 5, 83.2, 3], [x + 5, 83.2, 3], '#c88940');
      if (i === 0 || i === 11) { K.cyl(r, g, x, 81, z, z + 5, 2.3, '#bb8844', { top: '#fff9e6', bands: [z + 1], band: '#774733' }); K.line3(r, g, [x + 2, 81, z + 3.5], [x + 3.4, 81, z + 2], '#f4bf74'); }
    }));
  }
  // Ketta squeezes up the row. Keep the tap at the end of the bar and Lope's elbow free.
  const loaf = HME_ok() && TUNE.kettaLoaf > 0 && ED.heroes.some(h => HME_here(h, 0));
  for (const [i, id] of Object.keys(TVN_food).entries()) {
    if (id === 'loaf' && !loaf) continue;
    const M = TVN_food[id], x = loaf ? 64 + 26 * i : 70 + 30 * i, s = { x, y: 91, id, by: null }; W.seats.push(s);
    const stool = add(K.stool(x, s.y)); stool.solid = false;
    add(K.piece('TVN_food' /* not words */, x + 6, 83, 0, (r, g) => TVN_plate(r, g, x + 6, 83, 10.8 * MOV_tall(r.view), id),
      { light(r) { L.add(x + 6, 84, 16, 23, .18, { color: M.color }); } }));
    s.use = addUse(l, { x, y: s.y, r: 9, can: h => !s.by && TVN_ready(h) && h.y >= 85 && (id !== 'loaf' || HME_here(h, 0)),
      text(h) { const price = TVN_price(TUNE.mealGold); return TVN_order(h) ? TX('tavern.hear', { name: TVN_order(h).name }) : h.gold < price ? TX('tavern.bench', { price: NUM(price) }) : TX('tavern.offer', { meal: M.offer(), price: NUM(price) }); },
      verb: h => TVN_order(h) || h.gold < TVN_price(TUNE.mealGold) ? TX('tavern.verb.hear') : TX('tavern.verb.eat'), press: (h, u) => TVN_dine(W, h, s, u) });
  }
  addUse(l, { x: 169, y: 87, r: 13, can: h => h.y > 83 && !W.contest && !W.round && TVN_can(h), text: () => TX('tavern.round', { price: NUM(TVN_price(TUNE.roundGold)) }), verb: TX('tavern.verb.toast'), press: (h, u) => TVN_drinks(W, h, u) });
}
function TVN_tables(l, W, K, add) {
  const D = TVN_dance;
  add(K.piece('TVN_table' /* not words */, D.x, D.y, D.r, (r, g, x, y) => {
    const z = D.z * MOV_tall(r.view);
    const s = r.view.scale, rim = (angle, d = 17) => [x + d * Math.cos(angle), y + d * Math.sin(angle), z], oak = '#8e5032';
    K.cyl(r, g, x, y, 0, 1.8, 10.5, '#553229', { top: '#75422c', n: 8 });
    K.cyl(r, g, x, y, 1, z - 2, 5, '#823d22', { bands: [3, z - 3.5], band: '#3a3140', staves: true });
    for (const a of [0, TAU / 3, 2 * TAU / 3]) K.obox(r, g, x + 9 * Math.cos(a), y + 9 * Math.sin(a), 0, 2.2, 5.5, 1.6, a, '#a35633', '#693829');
    K.cyl(r, g, x, y, z - 3.4, z, D.r, '#483142', { top: '#362335', n: 24, bands: [z - 1], band: '#ca8746' });
    K.cyl(r, g, x, y, z - .45, z, 16.5, '#603024', { top: oak, n: 24 });
    for (let i = -3; i <= 3; i++) {
      const dy = i * 4.6, dx = Math.sqrt(16.4 * 16.4 - dy * dy);
      K.line3(r, g, [x - dx, y + dy, z], [x + dx, y + dy, z], '#57232a');
      K.line3(r, g, [x - dx + 1, y + dy + .93, z], [x + dx - 1, y + dy + .93, z], '#b76938');
      if (i !== 3) K.line3(r, g, [x + i * 2, y + dy + 2.2, z], [x + i * 2 + 3 + (i & 1), y + dy + 2.2, z], '#763124');
    }
    for (let i = 0; i < 16; i++) {
      const a = TAU * i / 16, [u, v] = r.w(...rim(a, 17.7));
      px.disc(g, u, v, Math.max(1, s * .85), W.show && i % 4 === W.beat % 4 ? '#ffffd4' : '#cc8b46');
      if (!(i & 3)) K.line3(r, g, rim(a, 12.4), rim(a, 17.8), '#38293c', Math.max(1, Math.round(2 * s)));
    }
    for (const [dx, dy] of [[-8, 6], [-5, 7]]) for (let i = 0; i < 7; i++) {
      const P0 = v => [x + dx + Math.cos(v * TAU / 8) * 2.2, y + dy + Math.sin(v * TAU / 8) * 2.2, z]; K.line3(r, g, P0(i), P0(i + 1), '#603029');
    }
    for (const [dx, dy] of [[-3, 1], [3, -2]]) {
      const [u, v] = r.w(x + dx, y + dy, z + .5); px.ell(g, u, v, 2 * s, 1.25 * s, '#ffd77d'); px.line(g, u + s, v, u + s, v - 6 * s, '#ffd77d');
    }
    for (const h of W.dancers) if (h && Math.hypot(h.x - x, h.y - y) < D.r - 3) { const [a, b] = r.w(h.x, h.y, z);
      px.blend(g, .52 - Math.min(.27, .03 * Math.max(0, h.z - D.z)), 'normal', () => px.ell(g, a, b, 6 * s, (r.view.isSide ? .9 : 2.5) * s, '#1d1426')); }
  }));
  addUse(l, { x: D.x, y: D.y, size: D.r, r: 10, many: true, can: h => TVN_can(h) && W.dancers.includes(null), text: h => TX(W.show ? 'tavern.join' : 'tavern.dance'), verb: TX('tavern.verb.dance'), press: (h, u) => TVN_leap(W, h, u) });
  for (const x of [198, 224]) add(K.stool(x, 80));
  add(K.piece('TVN_board' /* not words */, 211, 69, 8, (r, g, x, y) => {
    const z = 10.5 * MOV_tall(r.view);
    K.obox(r, g, x, y, 0, z, 9, 3, 0, '#764724', '#61351f'); K.obox(r, g, x, y, z - 2, z, 14, 6, 0, '#9e5b2e', '#593327');
    for (const k of [-1, 1]) TVN_plate(r, g, x + k * 8.5, y + 2, z, k === 1 ? 'pot' : 'moon');
  }));
}
/** The town keeps dusk. Lit windows, bowls of fire and Finch's last set, perched on the edge of the round table. */
{
  const w = 21, h = 14, boards = { c: ['#492526', '#56312f', '#44242a'].map(E.hex), line: E.hex('#251622'), nail: E.hex('#8c6142'), grain: E.hex('#62332b') };
  const rugs = [[36, 54, 176, 108, '#824041', '#ca8957', '#722f38'], [116, 115, 178, 176, '#237067', '#daa651', '#19504b'], [150, 181, 186, 209, '#96453e', '#c9894e', '#773138']].map(([x0, y0, x1, y1, c, b, m]) => ({ x0, y0, x1, y1, c, b, m }));
  INSIDE.tavern = { name: TX('tavern.name'), where: TX('tavern.where'), leave: TX('tavern.leave'), hands: true, w, h, door: 10, ambient: .15,
    wall: QTR_wall({ w, h, type: { h: 44, face: 'timber', roof: 'tiles', top: '#68342c', side: '#865545', beam: '#45262b' }, wain: '#633c30', wainH: 12, rail: '#90563a', cornice: '#ae623e', outer: '#512c2b', posts: '#55302a',
      wins: { w: [3, 6, 9], e: [3, 5] }, window: (f, u) => QTR_window(f, u, 16, 5, 12, { arched: true, frame: '#521d23', sill: '#bc7946' }) }),
    floor(x, y) { for (const R of rugs) if (x >= R.x0 && x <= R.x1 && y >= R.y0 && y <= R.y1) { const c = TOWN.kit.rugAt(x, y, R); if (c) return c; } return QTR_planks(x, y, boards, 53); },
    furnish(l, add, K) {
      const W = l.TVN = { seats: [], folk: [], who: {}, dancers: [null, null], show: null, mood: null };
      add(TVN_hearth(K, 41, 26));
      for (const x of [65, 116, 168, 220, 278]) add(K.lanternThing(x, 16, 33, 's', '#ffb455'));
      for (const y of [60, 109, 154]) add(QTR_duskLight(21, y));
      for (const [x, y] of [[297, 31], [301, 49], [280, 64], [34, 72], [30, 89], [33, 185], [298, 181]]) add(K.barrel(x, y));
      for (const [x, y] of [[267, 65], [312, 44], [277, 49], [45, 185], [28, 173]]) add(K.crate(x, y, .18));
      for (const [x, y] of [[28, 44], [185, 64], [209, 54], [204, 186], [307, 91], [116, 177]]) add(QTR_candelabra(x, y));
      add(K.fireBowl(51, 135)); add(K.bench(39, 151, 1.6)); add(K.sack(307, 62)); add(K.sack(295, 64));
      addUse(l, ANI_catUse(add(K.catThing(63, 159)))); add(QTR_pot(22, 107)); add(QTR_pot(310, 25));
      TVN_bar(l, W, K, add); TVN_tables(l, W, K, add);
      for (const [i, id] of ['mira', 'lope', 'wilk', 'ness', 'finch'].entries()) TVN_folk(l, W, K, id, i);
      if (TOWN.trophies) TOWN.trophies(l, add, K); if (TOWN.arm) TOWN.arm(l, add, K);
      add({ kind: 'TVN_house' /* not words */, x: 0, y: 0, r: 0, keep: true, update(dt) { TVN_life(l, W, dt); } });
    } };
}
window.__edTavern = { food: TVN_food, road: TVN_road, table: TVN_dance, tool: TVN_tool, lip: TVN_lip };
