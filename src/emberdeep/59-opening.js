/* =============================================================================
 * THE OPENING: the first two depths, chosen and staged (docs/HANDOFF-HANDS.md, B3a; DESIGN.md, Hands: the opening)
 * A visit to 52in1 lasts four minutes and forty-eight seconds, so the first two depths are the only ones most people ever see. A level is its depth and its visit, so every newcomer gets the same two; here those two are
 * picked, and what is met in them is laid out, beat by beat. Nothing is said in words: the depth's card has its name alone, and what is new shows how it is used.
 *
 * 1. WHICH LEVELS. A hero's first visit to depth 1 and to depth 2 is built as another visit of theirs (OPN.visits), picked out of 660 by what the beats need (below). recipe() knows nothing of it, so rounds, races, clips,
 *    moments and every later visit are what they were. Not in a round of 52in1 or a race, nor in a world shared over it (its depths come of the round's own seed, other ones each time), not in versus, in a clip or a moment only
 *    where its spec asks for 'opening' by name; not with the moves off, nor with ?place=off. A newcomer (h.newcomer: he has not been home yet) who falls there, or closes the page on the way, has not had his first
 *    visit: he is given the same level again, until he has left it by its waystone (OPN_counts).
 *    An address into a depth (#depth-1) is a tool's and a link's: from there on it shows every depth as anybody finds it, till a game is begun from the title (OPN.on; ?opening=on or off says so whatever the address).
 *      OPN_counts(h, depth) -> the visit this one is, counted;  OPN_recipe(depth, visit) -> the recipe it is built from, rec.stage: the depth, where it is one of the two (the title makes its first sight ready by the same)
 * 2. WHAT IS LAID OUT (the placer 'opening', on such a level alone)
 *    DEPTH 1 (visit 89: 40 cells to the way out; nobody sees him land, six husks about a low wall come first, then a room of kegs with rock behind its far wall, then some twenty skeletons about the waystone)
 *      - a chest stands ajar and lit three cells from where he lands (54-treasure.js)
 *      - the first three husks a blow of his would slay go to their knees instead, and stay there for OPN.kneel seconds with the key over them, whatever he goes on doing (his blows pass over them to the others): so he
 *        meets the finisher in his first fight, though he never lets go of the attack. Once he has finished one, three more, till he has thrown one too (the bar under the key says: held)
 *      - the kegs of the next room lean on a cracked wall with light behind it, and a trail of them leads there from either side of the way in, where its pack meets him: whichever goes off first in that fight, the wall is down
 *        (48-rooms.js: the first vault). In it, the first art (28a-arts.js), or a chest for him who has it
 *      - two kegs stand by the way into the last room, before the ring: to be picked up and thrown in
 *    DEPTH 2 (visit 470: 43 cells; the first rune circle lies across the way, four pillars stand round the waystone)
 *      - eight skeletons kneel in the circle, about its slot, till he is near (the act 'rite')
 *      - behind the waystone a Brute stands where the depth's rare would, with the life the rare would have had, its court of husks on its knees about it, till he is in the room: it roars, throws one of them at him, and
 *        charges; there are four pillars and four walls to be met. The stone does not take a hero down while he fights there (OPN_fights)
 *    What else a depth has in it for hands and what would only stand in the way of these beats is left out there: OPN.without (rec.without, 17-hands.js).
 * 3. SIGNS, NOT WORDS. No tip is said on these two (94-tips.js tipHush: none is spent, so depth 3 says what he has not found out by then). What he needs is a key as a cap where he looks, the sign the kneeling foe, the tome
 *    and the skill bar have: over his own head his dodge, with a curled arrow, as a foe winds up at him, and over a low wall he runs at, until he has rolled; his flask's, with a flask, once he is low, until he has drunk;
 *    over a keg the use key, and over the ring where it would land, until he has thrown one. Let be, the two over his head go after three seconds, for five. On a phone the button itself glows (OPN_wants; 61-controls.js touchLook).
 * 4. TO CHANGE IT. The levels are only what they are for as long as the layout 'halls' and the packs are: tools/hands/opening.mjs holds the seeds and that each beat has its place, and says which one is gone.
 *    They were found by building 660 visits of each depth and counting: cells from the landing to the stone (as few as there are), foes with a person's body (as many), nobody in sight of the landing, a low wall by the first
 *    pack, rock behind the second room; for depth 2 a rune circle by the way, pillars about the stone, bodies a giant can throw. Depth 2's first choice, visit 147, was half as long again, with ten packs on the way.
 * Private names start with OPN_. No words.
 * ============================================================================= */
const OPN = { visits: { 1: 89, 2: 470 }, kneel: 3.4, spares: 3, without: { 1: ['chains', 'altars'], 2: ['altars'] }, card: 2.6, sign: 1.3, most: 3, rest: 5, dazed: 1.2, on: qs.has('opening') ? qs.get('opening') !== 'off' : !/^#depth-\d+$/.test((typeof location === 'object' && location.hash) || '') };   // (on: 1, below)
/** has depth d a level chosen for whoever comes to it first */
const OPN_on = d => OPN.on && !!OPN.visits[d] && !ED.round && !PTY.vs && mayPlace('opening');
/** hero h goes down to depth d: which visit of his it is, counted in h.visits */
function OPN_counts(h, d) {
  const V = h.visits || (h.visits = {}), n = (V[d] || 0) + 1; return (V[d] = n > 1 && h.newcomer && (h.maxDepth || 1) <= d && OPN_on(d) ? 1 : n);
}
function OPN_recipe(d, visit) {
  if (visit !== 1 || !OPN_on(d)) return recipe(d, visit); const rec = recipe(d, OPN.visits[d]); rec.stage = d; rec.without = OPN.without[d]; return rec;
}

/* ---------- the first vault ----------
 * Its light is the tome's: it goes with him. A few things of whoever laid it there */
def('rooms', 'first_vault', { rows: [
  ' cu.c ' /* not words */,
  'b....u',
  '..T...',
  'c....c',
  '  MM  ' /* not words */], put: { T: (L0, x, y) => ART_lies(L0, x + 8, y, 'charge' /* not words */, Math.PI / 2) } });

/* ---------- laying them out ---------- */
def('placers', 'opening', {
  place(L0, R) { const d = L0.rec && L0.rec.stage; if (!d) return; OPN_opens(L0); if (d === 1) OPN_first(L0, R); else OPN_second(L0, R); },
  start(L0) { if (L0.rec && L0.rec.stage) BUS.on('step', () => OPN_step(L0), 'level'); }
});
const OPN_at = (cx, cy) => [cx * T16, cy * T16];
/** whoever holds the stick toward the waystone gets there: what the dressing has set down in the very middle of the way (a slab, a post: a thing it calls deco) is not there */
function OPN_opens(L0) {
  const F = new E.FlowField(L0.map), way = [], e = L0.exit; let x = L0.start.x, y = L0.start.y; F.update(e.x, e.y); for (let i = 0; i < 900 && Math.hypot(x - e.x, y - e.y) > 12; i++) { const d = F.dir(x, y, e.x, e.y); if (!d[0] && !d[1]) break; x += d[0] * 4; y += d[1] * 4; way.push([x, y]); }
  for (let i = L0.things.length - 1; i >= 0; i--) { const t = L0.things[i]; if (t.kind === 'deco' && t.solid && way.some(p => Math.hypot(p[0] - t.x, p[1] - t.y) < t.r + 7)) { t.dead = true; L0.things.splice(i, 1); } }
}
/** the kegs of a level near (x, y), the nearest first */
const OPN_kegs = (L0, x, y, r) => L0.things.filter(t => t.kind === 'keg' && !t.dead && Math.hypot(t.x - x, t.y - y) < r).sort((a, b) => d2(a.x, a.y, x, y) - d2(b.x, b.y, x, y));
/** those kegs, moved to these places (in cells), one after another, as many as there are */
function OPN_stand(kegs, places) { places.forEach(([cx, cy], i) => { if (kegs[i]) [kegs[i].x, kegs[i].y] = OPN_at(cx, cy); }); }
function OPN_first(L0) {
  const S = L0.OPN = { left: OPN.spares, spared: [], knows: {} };
  // the first vault behind the far wall of the room of kegs, straight ahead of whoever comes in; the kegs lean on it, and the others are a trail to it from where its pack stands
  const q = RMS_cut(L0, 'first_vault', { cx: 40, cy: 10, side: 'N' }); if (q) OPN_stand(OPN_kegs(L0, ...OPN_at(40, 14), 90), [[40.35, 11.42], [41.05, 11.36], [41.7, 11.45], [40.75, 12.2], [40.1, 13.5], [40.75, 14.75], [39.7, 15.6], [40.9, 16.3]]); if (q) OPN_stand(OPN_kegs(L0, L0.start.x, L0.start.y, 1e9).reverse(), [[39.05, 17.35], [41.95, 17.3]]);   // (and one at either side of the way in, where its pack meets him: from rooms nobody goes to)
  // two more by the way into the waystone's room, and the ring before them
  OPN_stand(OPN_kegs(L0, ...OPN_at(22.7, 11), 40), [[34.45, 15.66], [35.15, 15.62]]);
  for (const m of ED.foes) if (m.build === 'rig' && !m.elite && !m.boss) MON_guard(m, OPN_spares);
}
/** foe m's own word on a blow (10-combat.js): one of a hero's that would slay it puts it on its knees with a last spark of life, the first few times (S.left), until he knows what that is for */
function OPN_spares(hit, amt) {
  const S = ED.L && ED.L.OPN, h = heroOf(hit.src), T = hit.tags || []; if (!S || !(S.left > 0) || !h || this.OPN_spared || amt < this.hp || this.air || this.act || T.includes('blast') || T.includes('body') || T.includes('execute') || T.includes('dot')) return amt;
  this.OPN_spared = true; S.left--; S.spared.push(this); return Math.max(.01, this.hp - 1);
}
/** each step: whoever has just been spared goes down on its knees and stays there a while, out of reach of the blows meant for the others */
function OPN_step(L0) {
  for (const h of ED.heroes) OPN_looks(h);
  const S = L0.OPN; if (S) for (let i = S.spared.length - 1; i >= 0; i--) {
    const m = S.spared[i]; if (!m.alive || (m.OPN_t && m.OPN_t < ED.t)) { S.spared.splice(i, 1); continue; }
    if (!m.OPN_t) { m.OPN_t = ED.t + OPN.kneel; m.reelT = game.time + OPN.kneel; } if (m.act && m.act.name === 'reeling') m.act.noHit = m.act.noTarget = m.act.noPush = true;
  }
}
/** he has finished one (how: 'finish') or thrown one ('hurl') with his own hand: once he knows both no more of them are spared; the one alone leaves a few for the other */
function OPN_learns(h, how) { const S = ED.L && ED.L.OPN; if (!S || !h || !HND_hand(h) || S.knows[how]) return; S.knows[how] = true; S.left = S.knows.finish && S.knows.hurl ? 0 : OPN.spares; }
BUS.on('execute', e => OPN_learns(e.h, 'finish' /* not words */), 'global'); BUS.on('hurled', e => OPN_learns(heroOf(e.by), 'hurl' /* not words */), 'global');

/** those foes are gone, as if they had never been put there */
const OPN_gone = list => { const S = new Set(list); for (let i = ED.foes.length - 1; i >= 0; i--) if (S.has(ED.foes[i])) ED.foes.splice(i, 1); };
/** the packs whose middle is within r of (x, y) */
function OPN_packs(x, y, r) { const P0 = new Map(); for (const m of ED.foes) { const a = P0.get(m.pack) || P0.set(m.pack, []).get(m.pack); a.push(m); } return [...P0.values()].filter(a => Math.hypot(a.reduce((s, m) => s + m.x, 0) / a.length - x, a.reduce((s, m) => s + m.y, 0) / a.length - y) < r).flat(); }
/** foe id of pack `pack` at (x, y), at rest, facing a */
function OPN_foe(id, x, y, pack, a, o = {}) { const m = spawnMonster(id, x, y, Object.assign({ instant: true }, o)); if (!m) return null; m.pack = pack; m.homeX = x; m.homeY = y; m.facing = a; return m; }
function OPN_second(L0, R) {
  // the circle across his way: eight skeletons on their knees about its slot
  const w = L0.things.filter(t => t.kind === 'ward').sort((a, b) => d2(a.x, a.y, L0.start.x, L0.start.y) - d2(b.x, b.y, L0.start.x, L0.start.y)).find(t => Math.floor(t.x / T16) === 32 && Math.floor(t.y / T16) === 16);
  if (w) { OPN_gone(OPN_packs(w.x, w.y, 60)); const id = ++spawnPack.n; for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU, d = w.r * (i % 2 ? .66 : .74), m = OPN_foe('skeleton', w.x + Math.cos(a) * d, w.y + Math.sin(a) * d, id, a + Math.PI, { rng: R }); if (m) foeAct(m, { name: 'rite', near: 64 }); } }
  // the giant, where the depth's rare would stand and with the life it would have had, his court on its knees about him (those are what he throws)
  OPN_gone(OPN_packs(L0.exit.x, L0.exit.y, 40)); OPN_gone(OPN_packs(...OPN_at(6.1, 13), 30)); const id = ++spawnPack.n, x = L0.exit.x - 44, y = L0.exit.y + 4, court = [];   // (behind the stone, seen from the door: who comes for him passes it)
  const B = OPN_foe('brute', x, y, id, 0, { rng: R, elite: 2, affixes: [], hpMul: REG.archetypes.skeleton.hp / REG.archetypes.brute.hp }); if (B) court.push(B);
  for (const [dx, dy] of [[-20, -24], [-28, 6], [-9, 30], [20, 31], [28, -20]]) { const m = OPN_foe('husk', x + dx, y + dy, id, Math.atan2(-dy, -dx), { rng: R }); if (m) court.push(m); } for (const m of court) foeAct(m, { name: 'rite', near: 128 });
}
/** is hero h, in one of the two, in the midst of a fight: at a blow or a skill, or with somebody in his hands, and a foe that knows of him near. The waystone does not take him out of that by accident (90-scenes.js): the
 *  giant's fight is all about it. Whoever only stands there, or has run there, it takes as ever */
function OPN_fights(h, L0) { const a = h.act; return !!(L0.rec && L0.rec.stage && a && (a.atk || a.skill || a.holds || a.pair) && ED.foes.some(m => m.alive && m.ai && m.ai.aware && Math.hypot(m.x - h.x, m.y - h.y) < 70)); }

/* ---------- signs, not words ---------- */
/** what hero h's hand could do for him now that he has not done here yet: 'dodge', 'potion', or null. It stands for OPN.sign seconds once it is wanted, long enough to be read */
function OPN_wants(h) { const W = h.OPN_w; return W && ED.L && ED.L.rec && ED.L.rec.stage && !UI.modal && !h.dead && game.time < W.till ? W.what : null; }
const OPN_does = (h, what) => { if (h && ED.L && ED.L.rec && ED.L.rec.stage) (h.OPN_did || (h.OPN_did = {}))[what] = true; };
BUS.on('dodge', e => OPN_does(e.h, 'dodge'), 'global'); BUS.on('potion', e => OPN_does(e.h, 'potion'), 'global');
/** each step: does a sign want to be over hero h's head, or over the low wall he runs at */
function OPN_looks(h) {
  if (h.act && h.act.keg && h.act.toss >= 0) OPN_does(h, 'keg' /* not words */); if (!HND_hand(h) || !h.alive || h.dead) return; const did = h.OPN_did || (h.OPN_did = {}), now = game.time, W = h.OPN_w;
  if (W && (did[W.what] || now >= W.till)) h.OPN_w = null; if (now < (h.OPN_rest || 0)) return;
  const say = (what, wall = null) => { const since = h.OPN_w && h.OPN_w.what === what ? h.OPN_w.since : now; if (now - since > OPN.most) { h.OPN_w = null; h.OPN_rest = now + OPN.rest; } else h.OPN_w = { what, since, till: now + OPN.sign, wall }; };   // (whoever lets it be is not nagged: it goes for a while)
  if (!did.potion && h.hp < h.maxHp * .45 && h.potions > 0 && !(h.potionT > 0)) return say('potion' /* not words */);
  if (did.dodge || (h.act && h.act.cancel === false)) return; if (ED.foes.some(m => m.alive && ((m.atk && m.atk.phase === 'wind') || (m.sp && OPN_giant(m))) && Math.hypot(m.x - h.x, m.y - h.y) < (m.sp ? 130 : 52) && AI.mark(m) === h)) return say('dodge' /* not words */);   // (a giant's charge, slam, throw or arms: from as far as it is warned of)
  const go = MOV_stick(h), v = Math.hypot(go[0], go[1]), M = ED.L.map; if (v < .4) return; for (const d of [10, 18]) { const cx = Math.floor((h.x + go[0] / v * d) / T16), cy = Math.floor((h.y + go[1] / v * d) / T16), c = M.cell(cx, cy); if (c === 3) return say('dodge' /* not words */, [(cx + .5) * T16, (cy + .5) * T16]); if (c) return; }
}
/** the key that does `action`, as a cap over the point p of the world, z up, with what it does drawn over it: 'dodge' a curled arrow, 'potion' a flask, else a plain arrow down */
function OPN_cap(r, h, p, action, z) {
  const I = heroKeys(h), s = !I || ctlDevice(I) === 'touch' ? '' : keyLabel(action, action !== 'dodge', undefined, I); if (!s) return; const d = game.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(game.time * 5)) * 2), c = '#8fe3ff';
  r.overlay(g => {
    const [x0, y0] = r.w(p[0], p[1], z * MOV_tall(r.view)), x = Math.round(x0), y = Math.round(y0) - d; if (action === 'interact') { px.poly(g, [[x - 3, y - 1], [x + 3, y - 1], [x, y + 3]], ART_LIGHT); EXE_key(g, x, y - 8, s, ART_LIGHT); return; }
    EXE_key(g, x, y - 5, s, c); const Y = y - 19; if (action === 'potion') { for (const k of [1, 0]) { px.disc(g, x, Y + 1, 4 + k, k ? '#0c0818' : '#e03a4a'); px.rect(g, x - 1 - k, Y - 6 - k, 3 + 2 * k, 4 + k, k ? '#0c0818' : '#d8c8a0'); } px.dot(g, x - 2, Y, '#ffc0c8'); return; }
    const a0 = -2.5 + (game.reduceMotion ? 0 : (game.time * 5) % TAU), P0 = []; for (let i = 0; i <= 9; i++) { const a = a0 + i / 9 * 4.6; P0.push([x + Math.cos(a) * 5, Y + Math.sin(a) * 5]); }
    for (const [w, col] of [[3, '#0c0818'], [1, '#e8fbff']]) { for (let i = 1; i < P0.length; i++) px.line(g, P0[i - 1][0], P0[i - 1][1], P0[i][0], P0[i][1], col, w); const e = P0[9], a = a0 + 4.6, t = [-Math.sin(a), Math.cos(a)], n = [Math.cos(a), Math.sin(a)], q = w > 1 ? 4.4 : 3; px.poly(g, [[e[0] + t[0] * q, e[1] + t[1] * q], [e[0] + n[0] * q, e[1] + n[1] * q], [e[0] - n[0] * q, e[1] - n[1] * q]], col); }
  });
}
BUS.on('draw', ({ r, L: L0 }) => {
  if (!L0 || !L0.rec || !L0.rec.stage || UI_bare() || UI.modal) return;
  for (const h of viewHeroes(r)) {
    if (!h || !HND_hand(h)) continue; const w = OPN_wants(h), did = h.OPN_did || {}, a = h.act, u = h.HND_u, wall = w === 'dodge' && h.OPN_w.wall; if (w) OPN_cap(r, h, wall || [h.x, h.y], w, wall ? 20 : (h.z || 0) + (h.head || 26) + 7);
    if (did.keg) continue; if (a && a.keg && a.toss < 0 && a.t >= MOV_KEG.lift) OPN_cap(r, h, MOV_landAt(h, a.throwAt || MOV_aim(h)), 'interact', 6); else if (!w && !h.exeCur && u && u.id === 'lift' && u.thing) OPN_cap(r, h, [u.thing.x, u.thing.y], 'interact', 17);
  }
}, 'global');

/* A pack at rest: on its knees about a rune, or about its giant, who stands; till a hero is `near` and in sight, or one of them is struck. Then they are all up at once. A giant roars before he does anything else, and
 * meanwhile the one of his court that is nearest to him stays down, for him to take and throw (31-monsters.js MON_heft); and as it flies he charges (OPN_then). (Rank 1: whatever wants the body has it) */
const OPN_giant = m => (m.mass || 1) > 2.5, OPN_hurt = m => m.hp < m.maxHp || m.stunT > 0;
def('foeActs', 'rite', { rank: 1, noMind: true,
  update(dt, m, a) { if (a.till) return ED.t < a.till && !OPN_hurt(m); if (!m.ai.aware && !OPN_hurt(m) && !standing().some(h => Math.hypot(h.x - m.x, h.y - m.y) < a.near && ED.L.map.los(m.x, m.y, h.x, h.y))) return true; OPN_wakes(m); return !!a.till; },
  end(why, m) { if (OPN_giant(m) && m.alive && why !== 'act') { Object.assign(m.ai, { heftCd: 0, chargeCd: 1.3, slamCd: 3 }); foeAct(m, { name: 'roars' }); } },
  wear: { rig: m => (OPN_giant(m) ? { expr: 'angry' } : { pose: 'kneel', expr: null, lookAt: null }) } });
/** the pack of m, whose rest is over: all but the one its giant takes first */
function OPN_wakes(m) {
  const all = ED.foes.filter(q => q.pack === m.pack && q.alive), B = all.find(OPN_giant), one = B && all.filter(q => q !== B && q.act && q.act.name === 'rite').sort((a, b) => d2(a.x, a.y, B.x, B.y) - d2(b.x, b.y, B.x, B.y))[0];
  for (const q of all) { q.ai.aware = true; q.cool = Math.max(q.cool || 0, .35 + .1 * ((q.ph || 0) % 4)); const a = q.act; if (!a || a.name !== 'rite') continue; if (q === one) a.till = ED.t + 2.2; else if (q !== m) endFoeAct(q); }
}
/** is hero h so far from foe m, and in a clear line, that it may throw something at him, or run at him */
const OPN_faces = (m, h, least) => { const d = h && h.alive && !h.dead ? Math.hypot(h.x - m.x, h.y - m.y) : 0; return d > least && d < 185 && MON_los(m, h); };
/** its special S (a throw), and after it at once a charge at whoever it threw at: most of the ways a hero can stand in that room have stone behind them, which it meets, and stands dazed with its back turned */
function OPN_then(m, S) {
  const go = S.update; let ran = false; S.update = dt => { if (go(dt)) return true; const h = AI.target(m); if (ran || !m.alive || !OPN_faces(m, h, 40)) return false; ran = true; const C = m.sp = MON_charge(m, h), run = C.update; m.ai.chargeCd = 8;
    C.update = d => { const on = run(d), a = m.act; if (!on && a && a.name === 'dazed' /* not words */ && a.dur) a.dur += OPN.dazed; return on; }; return true; }; return S;   // (where a giant can be climbed, 34a-holds.js, it is dazed: this first time long enough for whoever has to run there and see the key)
}
def('foeActs', 'roars', { rank: 1, noMind: true,
  update(dt, m, a) { if (!a.said) { a.said = true; const h = AI.target(m); if (h) m.facing = angTo(m, h); sfxAt('hnd_growl', m, { pitch: .62, vol: 1 }); P.ring(m.x, m.y, 6, 46, '#e8d8c0', .4); P.dust(m.x, m.y, 0, 10, { speed: 55 }); shake(4); } return a.t < .5; },
  end(why, m) { const h = AI.target(m), q = why === 'done' && !m.sp && OPN_faces(m, h, 48) ? MON_load(m, h) : null; if (q) { m.sp = OPN_then(m, MON_heft(m, h, q)); m.tok = true; m.ai.heftCd = 9; } },
  wear: { rig: () => ({ pose: 'cheer', expr: 'shout' }) } });
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edOpening = { OPN, on: OPN_on, recipe: OPN_recipe, counts: OPN_counts, wants: OPN_wants };
