/* =============================================================================
 * ARTS: skills nobody can buy with a level (docs/HANDOFF-HANDS.md, B3 and A6; DESIGN.md, Hands: rooms and arts). They are new ways to move, not bigger numbers, and they are found: a tome holds each.
 *
 * 1. AN ART is an entry of REG.skills (25-skills-core.js) like any other, with
 *      art       { lies: a line, where one that is not known is said to lie (the skills panel says it), waits: true while no depth has its tome yet: nobody is told of it, and only Tools and the shows have it }
 *      noAuto, noRank: true   the autopilot learns none by itself, and no gear raises one: so what seeded heroes learn and wear (versus' trial heroes, 52in1's, the clips') is what it was
 *    h.arts, in his save, lists what he has read. ART_knows(h, id): is it his (read, or given a rank by Tools); ART_all(): every art there is. Once known it is ranked, given a rune and mastered with points as
 *    any skill is; its first rank was free, so no respec takes it.
 * 2. A TOME (the thing ART_tome) lies open on a stand in a light of its own, the art's sign hovering over the page. Use reads it in a second: his hand on the page, the leaves whirl, the light goes out of the book and
 *    into him, and the art is his. The book is dark then for him who has read it; every hero of a party reads for himself.
 *      ART_tome(L0, x, y, id, facing) -> the thing, with its use, as a depth is built (a room's letter: 48-rooms.js) or in play
 *      ART_lies(L0, x, y, id, facing)   the same, or, where every hero there is knows it already, what is worth his while instead: a chest
 * 3. WHERE IT GOES. ART_learn(h, id): straight into the first empty slot from the third on; its key bounces over that slot of the skill bar until he has used it once (h.ART_new: ART_sign; a phone's new button
 *    pulses). For a hero whose six are full (Codex, Dan) the notice waits for the sign to clear. His next opening of Skills without a slot chosen shows the art. Choosing a slot ends the notice. The sign stays until he uses the art.
 * 4. THE SHOULDER CHARGE (the art charge): below.
 * Private names start with ART_ and CHG_. Its words are lines (28a-arts.lines.json: art.*, skill.charge.*).
 * ============================================================================= */
const ART_all = () => Object.values(REG.skills).filter(S => S.art), ART_LIGHT = '#ffc46a', ART_PALE = '#fff3cc';
/** is art id hero h's */
const ART_knows = (h, id) => !!h && ((!!h.arts && h.arts.includes(id)) || !!(h.skills && h.skills[id] && h.skills[id].rank));
/** is it told of in his skills panel: it is his, or it lies where he may go: not in a round of 52in1, a world shared over it or versus, where no depth has it (59-opening.js), nor one that waits for its place */
const ART_found = (h, id) => ART_knows(h, id) || (!REG.skills[id].art.waits && (id === 'charge' ? !ED.round && !ED.net && !PTY.vs : LIE_open()));
/** hero h has it from now on: in the first slot that is empty, the third before the others. Returns that slot, or -1: it waits in the panel */
function ART_learn(h, id) {
  if (!h.arts) h.arts = []; if (!h.arts.includes(id)) h.arts.push(id); if (!PRG_base(h, id)) h.skills[id] = { rank: 1 };
  const free = h.slots.includes(id) ? h.slots.indexOf(id) : [2, 3, 4, 5, 1, 0].find(i => !h.slots[i]); if (free !== undefined) h.slots[free] = id;
  h.ART_new = { id, slot: free === undefined ? -1 : free, t: 0 }; if (free === undefined && !MOV.off) h.ART_new.choose = true;
  computeStats(h); return h.ART_new.slot;
}
/** A choice, a swap or a slot cleared in Skills. The key follows the art. Taking it back out does not ask a second time. */
function ART_slot(h) {
  const n = h.ART_new; if (!n) return; n.slot = h.slots.indexOf(n.id); if (n.slot < 0 || MOV.off) return;
  n.choose = false; const i = NT.top.findIndex(q => q.art === n); if (i >= 0) NT.top.splice(i, 1);
}
BUS.on('skill', e => { if (e.h && e.h.ART_new && e.h.ART_new.id === e.id) e.h.ART_new = null; }, 'global');   // (he has found it)
BUS.on('step', e => { for (const h of ED.heroes) if (h.ART_new) h.ART_new.t += e.dt; }, 'global');

/* ---------- its sign on the skill bar ---------- */
/** the sign stands over his head until `up`, and is in its slot at `home`. With no slot it fades by `over` (seconds after he has read it) */
const ART_FLY = { up: .95, home: 1.42, over: 1.35 };
/** where over a hero's head it stands: [its middle on screen] in the canvas r draws on (a top-down view shows the height of a body as if he were seen from lower: MOV_tall) */
const ART_over = (r, h) => r.w(h.x, h.y, (h.z || 0) + ((h.head || 26) + 15) * MOV_tall(r.view));
/** does the key of an art he has just read bounce over its slot now (the line of points over the bar gives way to it) */
const ART_caps = h => !!h.ART_new && h.ART_new.slot >= 0 && h.slots[h.ART_new.slot] === h.ART_new.id && h.ART_new.t >= ART_FLY.up && !(h.cds[h.ART_new.id] > 0);
/** slot i of hero h's skill bar, drawn at (x, y), w wide (60-ui-core.js HUD_vitals; r: his HUD's own frame): has it an art in it that he has not used yet. Its sign flies there from over his head; then a light goes round
 *  the slot, and its key (s; none on a phone, whose new button says it) bounces over it as a cap, like the one over a foe that can be had */
function ART_sign(g, r, h, i, x, y, w, s) {
  const N = h.ART_new; if (!N || N.slot !== i || h.slots[i] !== N.id) return; const t = game.real, F = ART_FLY;
  if (N.t < F.home) {
    px.rect(g, x, y, w, w, '#141020'); if (N.t < F.up) return; const u = (N.t - F.up) / (F.home - F.up), k = E.ease.inQuad(u), [a, b] = ART_over(r, h), fx = lerp(a, x + w / 2, k), fy = lerp(b, y + w / 2, k) - 26 * Math.sin(Math.PI * u) * (1 - u);
    for (let q = 1; q < 5; q++) { const u1 = Math.max(0, u - q * .05), k1 = E.ease.inQuad(u1); px.blend(g, .5 - q * .1, 'add', () => px.disc(g, lerp(a, x + w / 2, k1), lerp(b, y + w / 2, k1) - 26 * Math.sin(Math.PI * u1) * (1 - u1), 6 - q, ART_LIGHT)); } drawSkillIcon(g, N.id, Math.round(fx - 8), Math.round(fy - 8), 1); return;
  }
  const up = clamp((N.t - F.home) * 5, 0, 1), hit = clamp((N.t - F.home) / .3, 0, 1); px.blend(g, (.16 + .1 * Math.sin(t * 6)) + .7 * (1 - hit), 'add', () => px.rect(g, x, y, w, w, hit < 1 ? ART_PALE : ART_LIGHT));
  for (let k = 0; k < 2; k++) { const q = (t * .9 + k / 2) % 1, d = Math.round(q * 5); px.blend(g, (1 - q) * .8 * up, 'add', () => { px.rect(g, x - d - 1, y - d - 1, w + 2 * d + 2, 1, ART_LIGHT); px.rect(g, x - d - 1, y + w + d, w + 2 * d + 2, 1, ART_LIGHT); px.rect(g, x - d - 1, y - d - 1, 1, w + 2 * d + 2, ART_LIGHT); px.rect(g, x + w + d, y - d - 1, 1, w + 2 * d + 2, ART_LIGHT); }); }
  if (h.cds[N.id] > 0) return; const b = game.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(t * 5)) * 3), cx = x + w / 2, top = y - 5 - b; px.poly(g, [[cx - 4, top - 3], [cx + 4, top - 3], [cx, top + 1]], ART_LIGHT); if (s) EXE_key(g, cx, top - 9, s, ART_LIGHT);
}

/* ---------- the tome ---------- */
E.addAssets({ set: 'art', format: 1, shapes: { stand: { params: { lit: 1 }, mats: { s: '#5d566f speck amount=.1', d: '#433d55 speck amount=.1', c: '#6a2a2a', p: '#b8a478', l: '#6e5a3c', q: '#f3dca0 none glow=1', w: '#b87830 none glow=1', r: '#b0463a', k: '#d8a038 metal' },
  make: ({ lit }) => [['box', 'd', [0, 0, 0], [15, 12, 2]], ['box', 's', [0, 0, 2], [12, 9.5, 1.6]], ['cyl', 's', [0, 0, 3.6], 3, 7.4, { r2: 2.3, seg: 8 }], ['cyl', 'd', [0, 0, 10.4], 3.4, 1, { seg: 8 }],
    ['group', [0, 0, 12.4], [34, 0, 0], [['box', 's', [0, 0, -1], [17, 12, 1.6]], ['box', 'd', [0, 5.8, -.2], [17, .9, 1.8]], ['box', 'c', [0, -.2, .6], [16, 10.6, .7]],
      ['mirror', 'x', ['group', [.4, -.2, 1.2], [0, -9, 0], [['box', 'p', [3.6, 0, 0], [7, 9.6, 1.1]], ['box', lit ? 'q' : 'p', [3.6, 0, 1.1], [6.6, 9, .15]], ['row', 4, [0, 2.1, 0], ['box', lit ? 'w' : 'l', [3.7, 0, 1.25], [4.8, .75, .1]]]]]], ['mirror', 'x', ['box', 'k', [7.8, 4.8, .7], [.9, .9, .9]]], ['box', 'r', [0, 5.2, 1.4], [1.2, 2.6, .3]]]]] } } });
const ART_READ = { lay: .16, take: .72, all: .96 };   // (seconds: his hand is on the page, the light goes into him, he is through with it)
function ART_tome(L0, x, y, id, facing = Math.PI / 2) {
  const t = addThing(L0, { kind: 'ART_tome' /* not words */, x, y, r: 6.5, top: 15, solid: true, hittable: false, keep: true, opens: 'art' /* not words */, art: id, facing, read: [], glow: 1, sign: 1, whirl: 0, t: 0, ph: (x * .3 + y * .7) % TAU, mapColor: ART_LIGHT, update(dt) { ART_tomeStep(this, dt); }, draw(r) { ART_drawTome(this, r); } });
  addUse(L0, { thing: t, r: 12, many: true, fight: true, beforeLoot: true, can: h => !t.hidden && !t.read.includes(TRS_who(h)) && !ART_knows(h, t.art), text: () => TX('art.prompt.read'), verb: () => TX('art.verb.read'), press: h => { ART_read(h, t, t.use); return true; } }); return t;   // (fight: offered in the midst of his own swings too, for whoever keeps the attack down)
}
function ART_lies(L0, x, y, id, facing = Math.PI / 2) {
  if (!ED.heroes.length || !ED.heroes.every(h => ART_knows(h, id))) return [ART_tome(L0, x, y, id, facing)];
  const S = TRS_of(L0), t = addThing(L0, TRS_chest(x, y, 'plain' /* not words */, facing, 1)); S.chests.push(t); S.all++; addUse(L0, TRS_lidUse(t)); return [t];
}
/** has everybody who is here read tome t (then it lies dark) */
const ART_spent = t => ED.heroes.length > 0 && ED.heroes.every(h => t.read.includes(TRS_who(h)) || ART_knows(h, t.art));
function ART_tomeStep(t, dt) {
  t.t += dt; const dark = ART_spent(t) && !t.whirl, to = dark ? 0 : 1; t.mapColor = dark ? null : ART_LIGHT; t.glow = approach(t.glow, to, dt * 1.6); t.sign = approach(t.sign, dark || t.whirl > 0 ? 0 : 1, dt * 4); t.whirl = Math.max(0, t.whirl - dt * 1.4); if (t.hidden) return;
  TRS_quiet(() => { if (t.glow > .3 && Math.random() < dt * (5 + 60 * t.whirl)) P.add({ kind: 'ember', x: t.x + TRS_r(-5, 5), y: t.y + TRS_r(-3, 3), z: 15, vx: TRS_r(-5, 5), vy: TRS_r(-5, 5), vz: TRS_r(10, 26 + 40 * t.whirl), drag: .8, max: 1.3, color: Math.random() < .5 ? ART_LIGHT : ART_PALE }); });
}
/** drawn: the stand and the open book, a shaft of light over it with the art's sign hovering in it, the leaves as they whirl, and over them the key of each who could read it now */
function ART_drawTome(t, r) {
  if (!r.visible(t.x, t.y, 0, 60, 60, 90)) return; const k = t.glow, z0 = 16, b = Math.sin(game.time * 2 + t.ph), zm = r.view.zoom || 1, tall = MOV_tall(r.view), seen = foeGlowSeen(t.x, t.y, 10); r.shape('art:stand', t.x, t.y, 0, { facing: t.facing, params: { lit: k > .5 ? 1 : 0 } });
  const top = z => r.w(t.x, t.y, z * tall);
  if (k > .02) {
    L.add(t.x + Math.cos(t.facing) * 9, t.y + Math.sin(t.facing) * 9, 30, 84 + 5 * b, (.5 + .7 * t.whirl) * k, { color: ART_LIGHT }); r.decal(() => { r.groundDisc(t.x, t.y, 20 + b, ART_LIGHT, .1 * k); r.groundRing(t.x, t.y, 15 + .7 * b, ART_LIGHT, .4 * k); }, { emissive: .6 });
    r.queue(t.x, t.y, z0, g => {
      const [x, y] = top(z0), [, y1] = top(z0 + 62), H = y - y1, S = REG.skills[t.art], hv = t.sign, y2 = y - H * .42 + b * 1.5 * zm; px.glow(g, 1);
      for (const [u0, u1, a] of [[.1, .45, .13], [.45, .75, .09], [.75, 1, .05]]) for (const w of [6, 3]) { const w0 = w * (1 + u0 * .5) * zm, w1 = w * (1 + u1 * .5) * zm; px.blend(g, a * k, 'add', () => px.poly(g, [[x - w0, y - H * u0], [x + w0, y - H * u0], [x + w1, y - H * u1], [x - w1, y - H * u1]], ART_LIGHT)); }   // (it begins over the page, which stays a page)
      if (t.whirl > 0) for (let i = 0; i < 5; i++) { const u = (game.time * 3.4 + i / 5) % 1, a = Math.PI * u, dx = Math.cos(a) * 7 * zm, dz = Math.sin(a) * 8 * zm; px.blend(g, .9 * Math.min(1, t.whirl * 3), 'normal', () => px.poly(g, [[x, y - 1.5 * zm], [x + dx, y - dz - 1.5 * zm], [x + dx + 1.2 * zm, y - dz + 2.4 * zm], [x + .6 * zm, y + 2.6 * zm]], i % 2 ? '#fff8e0' : '#ecdcb4')); }
      if (S && S.icon && hv > .05) { const s = zm >= 1.7 ? 2 : 1; r.glowDisc(g, x, y2, 12 * zm, ART_LIGHT, .13 * k); px.blend(g, Math.min(1, k * 1.2) * hv, 'normal', () => S.icon(g, Math.round(x - 8 * s), Math.round(y2 - 8 * s), s)); }
    }, { emissive: seen, bias: .06 });
  }
  if (t.LIE_coals) LIE_coal(t, r);
  if (UI_bare()) return; const C = []; for (const h of viewHeroes(r)) { const s = h && useOf(h) === t.use ? EXE_cap(h) : null; if (s !== null) C.push({ h, s, col: ART_LIGHT }); } if (!C.length) return;   // (each player his own key: 23-executions.js, EXE_caps)
  r.overlay(g => { const [x, y] = top(z0 + 42), d = game.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(game.time * 5)) * 2); px.poly(g, [[x - 3, y - 1 - d], [x + 3, y - 1 - d], [x, y + 3 - d]], ART_LIGHT); EXE_caps(g, x, y - 8 - d, C, 'hand' /* not words */); });
}
// how he reads it: a hand laid on the page and the head down to it, then the light goes up his arm and he is flung open by it, his chest and his face up, both arms wide. For Codex and Dan a pose of their own
E.gesture('artRead', { word: v => v, rank: 'work' /* not words */, beats: [['lay', .17], ['held', .4], ['take', .16], ['home', .27]], poses: {
  lay: { handL: [.84, -.02, -.22], elbowL: [.1, .7, -.8], bend: [.46, 0, -.2], head: [0, -.5], hips: [.05, 0, -.04], ease: 'outQuad' }, held: 'lay',
  take: { hands: [-.12, .92, -.12], elbows: [-.5, .3, -.8], blade: [-.2, 1, -.35], bend: [-.34, 0, 0], head: [0, .6], hips: [-.04, 0, .03], face: 'shout', ease: 'outQuad' } } });
def('moves', 'art_read', { word: 'artRead', entry: 'artRead', state: { artRead: .4 }, secs: .3, gives: 'hand', rate: [14, 8], rank: 2, like: { pose: 'cast' }, gallery: t => { const u = t % 2 / ART_READ.all; return u < 1 ? { artRead: Math.max(.001, u) } : {}; },
  codex: (x, t, s, rig) => { const u = clamp((x - .57) / .14, 0, 1) * clamp((1 - x) / .2, 0, 1), n = Math.sin(rig.t * 22); return { z: 20 + 3 * u, tilt: [.35 - .75 * u, 0], shut: -.35 - .1 * n * (1 - u), wide: .5, L: [13 - 5 * u, 4, 17 + 9 * u], R: [4, 10, 19 + 6 * u], palm: [.6, 0, -.8], gripL: u, quill: [-.3, .5, .8], nod: .5 - .9 * u, mask: [2 * (1 - u), 0, -1 + 3 * u], halo: [2 + 3 * u, 8, 0], leaves: [6, 9, 2 + 3 * u] }; },   // (a book reads a book: its own leaves whirl with the other's)
  dan: (x, t, s) => { const u = clamp((x - .57) / .14, 0, 1) * clamp((1 - x) / .2, 0, 1); return { z: 12 + 2 * u, tilt: [.95 - .7 * u, 0], L: [9 - 6 * u, 6, 8 + 12 * u, 20 + 40 * u, 40], R: [8 - 6 * u, 6, 7 + 12 * u, 20 + 40 * u, 40], nod: .55 - 1.1 * u, jaw: .1 + .8 * u, tail: [2 + 5 * u, 2, u] }; } });
/** hero h reads tome t (the use's press) */
function ART_read(h, t, u) {
  MOV.applied = true; const K = ART_READ, a = angTo(h, t); let done = false, laid = false; sfxAt('hnd_page', h);
  return startAction(h, { name: 'ART_read' /* not words */, atUse: u, cancel: true, frail: true, moveK: 0, face: a, rig: { artRead: .001 },
    update(dt) {
      this.t += dt; const q = this.t, d = Math.hypot(t.x - h.x, t.y - h.y), go = d - t.r - h.r - 2; h.vx = h.vy = 0; if (go > 0 && q < .3) { const v = Math.min(120, go / Math.max(dt, .05)); h.vx = Math.cos(a) * v; h.vy = Math.sin(a) * v; }
      this.rig = { artRead: clamp(q / K.all, .001, 1) }; if (!laid && q >= K.lay) { laid = true; asWorld(() => { t.whirl = 1.4; }, u); } if (laid && !done && q % .13 < dt) sfxAt('hnd_page', h, { vol: .5, pitch: 1 + q * .5 });
      if (!done && q >= K.take) { done = true; asWorld(() => ART_taught(h, t), u); if (h.act !== this) return true; } if (done) this.free = true; return q < K.all;
    } });
}
/** he has read it: it is his, and the light goes into him */
function ART_taught(h, t) {
  const id = t.art, S = REG.skills[id], who = TRS_who(h); if (!t.read.includes(who)) t.read.push(who); t.whirl = 0; const slot = ART_learn(h, id); ART_shine(h, id); handsEvent('read', { h, what: 'tome', id, thing: t });
  if (ED.net !== 'client') saveGame(); if (S && slot < 0 && heroKeys(h))
    heroNote(h, CAPS(TXS(...['art.waits', 'art.waits.mouse', 'art.waits.pad', 'art.waits.touch'].map(k => [k, { art: S.name }]))), ART_LIGHT, 6, MOV.off ? null : { art: h.ART_new });
}
/** the light goes up his arm, a ring runs out, and the art's sign stands over his head in it with its name, a second (one of NET_MAKERS: every copy sees it over that hero) */
function ART_shine(h, id) {
  const S = REG.skills[id], x0 = h.x, y0 = h.y; if (!S) return; TRS_cardOff(h.x, h.y); sfx('powerup', { vol: .7 }); sfxAt('hnd_secret', h, { pitch: .75 }); shake(2.5); TRS_quiet(() => { P.ring(x0, y0, 4, 46, ART_LIGHT, .45); P.glints(x0, y0, 16, 14, ART_PALE, 18); });
  const flies = () => !!h.ART_new && h.ART_new.id === id && h.ART_new.slot >= 0 && heroKeys(h) && !UI_bare();   // (who has a skill bar on this screen sees it fly there: ART_sign)
  FX.visual(ART_FLY.over, (r, u, f) => {
    if (h.dead) return; const go = flies(), k = E.ease.outBack(clamp(f.t / .2, 0, 1)) * clamp(((go ? ART_FLY.up : ART_FLY.over) - f.t) / (go ? .06 : .25), 0, 1); if (k <= .02) return; const x = h.x, y = h.y, z = (h.z || 0) + ((h.head || 26) + 15) * MOV_tall(r.view); L.add(x, y, z, 84, .7 * k, { color: ART_LIGHT });
    r.queue(x, y, z, g => { const [a, b] = ART_over(r, h), zm = r.view.zoom || 1; px.glow(g, 1); for (let i = 0; i < 10; i++) { const w = i / 10 * TAU + game.time * .7, l = (i % 2 ? 15 : 23) * zm * k, l0 = 8 * zm; px.blend(g, (i % 2 ? .22 : .34) * k, 'add', () => px.poly(g, [[a + Math.cos(w - .05) * l0, b + Math.sin(w - .05) * l0], [a + Math.cos(w - .075) * l, b + Math.sin(w - .075) * l], [a + Math.cos(w + .075) * l, b + Math.sin(w + .075) * l], [a + Math.cos(w + .05) * l0, b + Math.sin(w + .05) * l0]], ART_LIGHT)); } r.glowDisc(g, a, b, 9 * zm * k, ART_LIGHT, .16); if (k > .35) drawSkillIcon(g, id, Math.round(a - 8), Math.round(b - 8), 1); }, { emissive: true, bias: 1.2 });
  }, (f, dt) => TRS_quiet(() => { if (f.t < .5 && Math.random() < dt * 60) P.add({ kind: 'ember', x: h.x + TRS_r(-6, 6), y: h.y + TRS_r(-6, 6), z: TRS_r(2, 14), vz: TRS_r(30, 70), vx: 0, vy: 0, drag: 1, max: .7, color: Math.random() < .5 ? ART_LIGHT : ART_PALE }); }));
  FX.visual(2.3, (r, u, f) => { if (h.dead) return; r.overlay(g => { const [a, b] = r.w(h.x, h.y, h.z || 0); E.font.text(g, S.name, a, b + 5, ART_LIGHT, { align: 'center', outline: '#0b0814', alpha: clamp(f.t * 6, 0, 1) * clamp((2.3 - f.t) * 3, 0, 1) }); }); });
}
/** a show's autopilot walks to a tome he has not read, once its room is open and nothing is near, for half a minute at the most (it reads any it is offered by itself: 93-autopilot.js botHands) */
def('shows', 'tome', { step(h, I, B, dt) {
  const L0 = ED.L; if (h.act || !L0) return false; if (B.ART_L !== L0) { B.ART_L = L0; B.ART_left = 30; } if (!(B.ART_left > 0)) return false;
  const t = L0.things.find(q => q.kind === 'ART_tome' && !q.hidden && !q.read.includes(TRS_who(h)) && !ART_knows(h, q.art)), d = t ? Math.hypot(t.x - h.x, t.y - h.y) : 0; if (!t || d > 260 || useOf(h) === t.use || ED.foes.some(m => m.alive && !m.dormant && Math.hypot(m.x - h.x, m.y - h.y) < 85 && L0.map.los(h.x, h.y, m.x, m.y))) return false;
  B.ART_left -= dt; if (!B.ART_F || B.ART_F.map !== L0.map) { B.ART_F = new E.FlowField(L0.map); B.ART_k = null; } const key = Math.floor(t.x / T16) + ',' + Math.floor(t.y / T16) + ',' + (L0.map.version || 0); if (B.ART_k !== key) { B.ART_k = key; B.ART_F.update(t.x, t.y); }
  const go = d < 26 ? [(t.x - h.x) / d, (t.y - h.y) / d] : B.ART_F.dir(h.x, h.y, t.x, t.y); if (!go[0] && !go[1]) return false; I.worldMove = go; I.aimAt = [t.x, t.y]; B.stuck = 0; B.lx = h.x; B.ly = h.y; return true;
} });
netFile({ things: { ART_tome: { read: t => [t.read, t.whirl > 0 ? 1 : 0], put(t, r) { if (Array.isArray(r[0])) t.read = r[0]; if (r[1] && !(t.whirl > 0)) t.whirl = 1; } } }, makers: { ART_shine: [() => ART_shine, f => { ART_shine = f; }] } });

/* =============================================================================
 * THE SHOULDER CHARGE, the first art: down behind the shoulder and through them. The first one he meets that he can lift is taken along on it, folded over it, into the first thing that does not give way; everybody
 * else in his way is bowled over, to his own side. What stops him: a wall or a thing (what he carries is crushed against it, and all who stand there are shaken), and whoever is much heavier than he, with a jolt for
 * both. A keg he runs through is lit, a crate bursts, a cracked wall falls and he is in the room behind it (the hit's tag 'charge': 48-rooms.js). He stops at the brink of a drop, of deep water and of lava; what he
 * carries flies on over it. With nothing in the way he throws it off his shoulder at the end, into whoever stands there. Hardly steered; a roll breaks it off. What strikes him from ahead strikes the one he carries.
 * Stopped in his first step with nobody met, his shoulder to a wall as he pressed, he has not charged: ember, cooldown and the key over its slot are as they were (CHG.none).
 * The Wanderer wears the engine's word charging (section 27); Codex and Dan have a pose of their own. He and the one on his shoulder are drawn as one (CHG_two). TUNE: chargeFar, chargeHit, chargeCrash (Hands: rooms and arts).
 * On the wire it goes as any skill does; the host alone has hold of whom he carries (the act rammed), and each copy puts that one on the shoulder by itself.
 * ============================================================================= */
/** wind: the coil; speed; turn: radians a second; near: how far before his middle he strikes, wide: how far to either side; jolt: how long he is thrown back off what stops him, up: how long he comes up out of it; out: the brink's margin; none: stopped sooner than that he has not charged, and has not paid;
 *  mass: the heaviest that rides on his shoulder */
const CHG = { wind: .1, speed: 300, turn: 1.5, near: 9, wide: 8, jolt: .24, up: .2, out: 11, none: 12, mass: 2.5, el: '#ffe0a0' };
// folded over his shoulder: its belly on it, its trunk hanging down his back, its legs kicking before him (a held pose; it faces him)
E.Humanoid.pose('artRammed' /* not words */, (J, w, rig) => {
  const o = rig.o, sh = o.shoulderHalf, hb = o.hipHalf, a = rig.t * 17, k1 = Math.sin(a), k2 = Math.sin(a + 2.1), hz = 12.6 + .5 * k1, L1 = o.legUpper, L2 = o.legLower || L1;
  const T = { hipC: [-1.2, 0, hz], hipL: [-1.2, -hb, hz], hipR: [-1.2, hb, hz], shC: [-1.2 + o.torso * .86, 0, hz + o.torso * .38], shL: [-1.2 + o.torso * .86, -sh, hz + o.torso * .34], shR: [-1.2 + o.torso * .86, sh, hz + o.torso * .34], head: [-1.2 + o.torso * .86 + o.headR * 1.25, .6 * k2, hz + o.torso * .3 - .6] };
  for (const [s, y, k] of [['L', -hb, k1], ['R', hb, k2]]) { const th = .85 + .4 * k, sh1 = -.35 + 1.05 * k; T['knee' + s] = [-1.2 - L1 * Math.sin(th), y - (s === 'L' ? .8 : -.8), hz - L1 * Math.cos(th)]; T['foot' + s] = [T['knee' + s][0] - L2 * Math.sin(sh1), y - (s === 'L' ? 1.2 : -1.2), T['knee' + s][2] - L2 * Math.cos(sh1)]; const S = T['sh' + s]; T['hand' + s] = [S[0] + 3.4, S[1] + (s === 'L' ? -1 : 1) * (1.6 + 1.2 * k), S[2] - 5.6 + 2 * k]; T['elbow' + s] = [S[0] + 2.4, S[1] + (s === 'L' ? -1.8 : 1.8), S[2] - 2.4]; }
  for (const q in T) if (J[q]) J[q] = E.V3.lerp(J[q], T[q], w); if (J.bladeDir) J.bladeDir = E.V3.norm(E.V3.lerp(J.bladeDir, [.5, .5, -.7], w));
});
/** where the one on his shoulder is: a little to the left of the way he runs, its belly before it */
const CHG_at = (m, by) => { const f = by.facing || 0, c = Math.cos(f), s = Math.sin(f), d = (by.r || 5) + 5.5 * ((m.rig && m.rig.o.size) || m.scale || 1), rig = by.rig && by.rig.J && by.rig.J.shL && by.rig instanceof E.Humanoid ? by.rig.J.shL[2] - 12 : by.character === 'codex' ? 3 : 0; return [by.x + c * d + s * 2, by.y + s * d - c * 2, Math.max(0, (by.z || 0) + rig), f + Math.PI]; };
/** the foe on hero h's shoulder now, on this copy or another's (rigState: what his body was told), or null */
const CHG_on = h => (h && h.rig && h.rigState && h.rigState.charging && ED.foes.find(m => m.alive && m.rig && m.act && m.act.name === 'rammed' && m.act.by === h)) || null;
/** is foe m in the picture of the hero who has it on his shoulder: then it is not drawn by itself (30-monsters-core.js drawFoe) */
const CHG_shown = m => !!m.act && m.act.name === 'rammed' && CHG_on(m.act.by) === m;
/** hero h and the one on his shoulder as one picture (20-hero.js drawHero), each limb before or behind the other's by where it is: from before his face is under the load, from behind its head and arms hang down his back.
 *  Two pictures were one before the other, whole: from half the sides he carried nobody, from the rest nobody carried it. False: there is nobody there */
function CHG_two(h, g, ox, oy, view) {
  const m = CHG_on(h); if (!m) return false; const J = m.rig.J, X = m.drawExtra, part = (u, near, draw) => ({ x: u.x, y: u.y, z: u.z || 0, near, draw });
  E.drawTogether(g, ox, oy, view, [h.rig instanceof E.Humanoid ? h.rig : part(h, 0, (c, x, y, v) => h.rig.draw(c, x, y, v)), m.rig, X && part(m, J && J.shC ? E.charView(view).depth(...m.rig.worldOffset(J.shC)) + 1 : 1, X)]); return true;   // (X: what it wears on its back, over its back)
}
def('foeActs', 'rammed', { rank: 6, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true, at: CHG_at, wear: { rig: () => ({ pose: 'artRammed', expr: 'wince', hurt: false, air: false }) } });
def('moves', 'charging', { entry: 'charging', state: { charging: true, vx: 200 }, vs: { vx: 200 }, secs: .3, gives: 'none', instead: ['attack', 'hurt', 'dash'], rate: [22, 9], rank: 3, like: { dash: true },
  gallery: t => (t % 2.4 < 1.7 ? { charging: true, vx: 200 } : {}), stage: { name: 'shoulder' /* not words */, depth: 1, act: 'ART_charge' /* not words */, secs: 1.6, begin(h, L0) { if (MOV.off || !STB_open4(h, L0, 8, 90)) return false; const x = Object.assign(skillCtx(h, 'charge', 2), { rank: 1 }); h.aim = h.facing; startAction(h, CHG_cast(h, x)); return true; } },
  codex: (x, t, s, rig) => { const n = Math.sin(rig.t * 26); return { quick: 5, z: 17 + .4 * n, at: [4, 0], tilt: [1.02, -.22], turn: -.75, shut: .96, wide: 0, L: [12, 7, 15], R: [-6, 9, 13 + .6 * n], palm: [1, 0, 0], gripL: 1, gripR: .6, quill: [-.95, .2, .1], nod: -.7, mask: [-3, 0, 2], halo: [1, 9, .8], leaves: [0, 2, 0], bound: 1 }; },   // (shut tight and laid over, its spine first: a ram bound in leather, the quill streaming after it)
  dan: (x, t, s, rig) => { const g = rig.t * 15, c = Math.cos(g), n = Math.sin(g); return { z: 9.6 + 1.3 * n, at: [3, 0], tilt: [1.32, -.1], armL: [-5, 4, 5, -30, 20], armR: [-6, 4, 4, -34, 24], footL: [6 * c, 2.6, 2.6 * Math.max(0, n)], footR: [-6 * c, 2.6, 2.6 * Math.max(0, -n)], heel: 20, nod: -.55, look: 0, jaw: .15, tail: [5, 1.5 * c, 0] }; } });   // (at a gallop, its skull down before it like a ram's, the scythes laid back)
const CHG_pct = (k, rank) => SKM_pct(k, rank);
def('skills', 'charge', {
  name: TX('skill.charge.name'), kind: 'mobility', tags: ['melee', 'attack', 'aoe', 'movement'], el: 'phys', cost: 10, cd: 4, unlock: 1, color: '#7a4a1e', noAuto: true, noRank: true, art: { lies: TX('art.lies.charge') }, stands: 'husk',
  runes: [{ id: 'landslide', name: TX('skill.charge.rune.landslide.name'), desc: TX('skill.charge.rune.landslide.desc') }, { id: 'cinder', name: TX('skill.charge.rune.cinder.name'), desc: TX('skill.charge.rune.cinder.desc') }],
  desc: (rank, rune) => TX('skill.charge.desc', { dmg: CHG_pct(TUNE.chargeHit, rank), crash: CHG_pct(TUNE.chargeCrash, rank) }) + (rune === 'landslide' ? ' ' + TX('skill.charge.rune.landslide.desc_short') : rune === 'cinder' ? ' ' + TX('skill.charge.rune.cinder.desc_short') : ''),
  icon: (g, x, y, s) => {   // somebody running flat out behind his shoulder, the lines of his way after him, and a star where he meets it
    const P0 = SKM_P(x, y, s), W = Math.max(1, Math.round(s)), t = E.tones('#2f8f86'), k = E.tones('#f1c7a0'), h = '#2e2230', b = E.tones('#3b3552'); for (const [yy, a, c] of [[4, 1, '#c88a3a'], [7.5, 0, '#ffc46a'], [11, 1.5, '#c88a3a']]) px.line(g, ...P0(a, yy), ...P0(a + 3.4, yy), c, W);
    px.poly(g, [P0(4, 9.4), P0(8.4, 4.6), P0(12.2, 6), P0(12, 8.8), P0(7.4, 11)], t.deep); px.poly(g, [P0(4.8, 9.4), P0(8.6, 5.4), P0(11.6, 6.4), P0(11.4, 8.4), P0(7.4, 10.2)], t.base); px.disc(g, ...P0(11.4, 6.9), 1.9 * s, t.lt); px.disc(g, ...P0(9.6, 3.9), 1.8 * s, k.base); px.rect(g, ...P0(7.8, 2), 3.2 * s, 1.5 * s, h);
    px.line(g, ...P0(5.6, 10), ...P0(8.6, 12.6), b.base, W * 2); px.line(g, ...P0(8.6, 12.6), ...P0(10.6, 14.4), b.base, W * 2); px.line(g, ...P0(5, 10), ...P0(3, 13.6), b.lt, W * 2); px.poly(g, [P0(15.4, 7), P0(13.8, 7.9), P0(14.6, 10), P0(13, 8.8), P0(12.6, 11), P0(13, 4), P0(13.6, 5.7), P0(15, 4.2), P0(14.4, 6.2)], '#fff2c4'); },
  bot: { ready: h => !ED.foes.some(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 26) },
  cast(h, ctx) { if (ctx.held || MOV.off) return null; MOV.applied = true; return CHG_cast(h, ctx); }   // (it carries him off: a press made there and then, not a key kept down)
});
/** the action. st: 'coil', 'run', 'jolt' (he has been stopped), 'up' (out of it) */
function CHG_cast(h, ctx) {
  const cinder = ctx.rune === 'cinder', slide = ctx.rune === 'landslide', el = cinder ? 'fire' : ctx.el, col = cinder ? '#ffb050' : CHG.el, met = new Set(), far = TUNE.chargeFar, host = ED.net !== 'client'; let st = 'coil' /* not words */, q = 0, gone = 0, ang = h.aim, had = null, lx = 0, ly = 0, slow = 0, trail = 0; const unused = h.ART_new; h.facing = ang;
  const hit = (u, k, o) => SKM_hit(ctx, u, k, Object.assign({ el, nojug: true, lift: false }, o)), to = s => { st = s; q = 0; };
  const act = SKM_act(h, { name: 'ART_charge' /* not words */, moveK: 0, face: ang, through: true, clear: true, interrupt: false, rig: { charging: true, run: .5 }, holds: null, far: 0,
    /** what comes from ahead meets the one on his shoulder first, or the shoulder: half of it */
    takes(x, amt) { if (st !== 'run' || (x.tags || []).includes('floor')) return amt; const from = x.src ? angTo(h, x.src) : x.ang !== undefined ? x.ang + Math.PI : null; return from === null || Math.abs(E.angDiff(h.facing, from)) > 1.3 ? amt : had ? 0 : amt * .5; },
    update(dt) {
      this.t += dt; q += dt; if (st === 'coil') return CHG_coil(this, dt); if (st === 'run') return CHG_run(this, dt);
      const slowing = Math.exp(-(st === 'jolt' ? 9 : 7) * dt); h.vx *= slowing; h.vy *= slowing;
      if (st === 'jolt') { this.rig = { pose: 'block', hurt: q < .12, expr: 'wince' }; if (q > CHG.jolt * .5) this.free = true; return q < CHG.jolt; }
      this.rig = q < CHG.up * .6 ? { charging: true } : {}; this.free = true; if (Math.random() < dt * 40 && q < .12) P.dust(h.x + Math.cos(ang) * 5, h.y + Math.sin(ang) * 5, 0, 1, { speed: 26 }); return q < CHG.up;
    },
    end() { this.ghost = null; const m = had; had = null; this.holds = null; if (m && m.alive && m.act && m.act.name === 'rammed') letGoFoe(m, { stun: .5, vx: Math.cos(ang) * 60, vy: Math.sin(ang) * 60 }); } });
  function CHG_coil(A, dt) {
    const u = q / CHG.wind; h.vx *= .8; h.vy *= .8; A.rig = { charging: true, run: 0 }; ang = h.facing = E.approachAng(h.facing, h.aim, dt * 20); A.face = ang; if (u < 1) return true;
    to('run' /* not words */); lx = h.x; ly = h.y; A.ghost = col; h.rig.kick(3); sfx('skmDash', { pitch: .75 }); sfxAt('hnd_heave', h, { vol: .7, pitch: h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1 }); P.dust(h.x, h.y, 0, 9, { speed: 60 }); P.ring(h.x, h.y, 2, 14, col, .2); return true;
  }
  function CHG_run(A, dt) {
    const S = MOV_stick(h), push = Math.hypot(S[0], S[1]) > .3, want = push ? Math.atan2(S[1], S[0]) : h.aim, step = CHG.speed * dt; if (Math.abs(E.angDiff(ang, want)) < 1.9) ang = E.approachAng(ang, want, CHG.turn * dt); h.facing = A.face = ang;
    const c = Math.cos(ang), s = Math.sin(ang), L0 = ED.L, moved = (h.x - lx) * c + (h.y - ly) * s; if (gone > 0) { gone += Math.max(0, moved); if (moved < step * .35) slow += dt; else slow = Math.max(0, slow - dt); } else gone = .01; lx = h.x; ly = h.y; A.far = gone;
    h.vx = c * CHG.speed; h.vy = s * CHG.speed; A.rig = { charging: true, expr: 'shout' }; if (Math.random() < dt * 60) SKM_streak(h.x, h.y, 11, ang, 1, col); if (Math.random() < dt * 34) P.dust(h.x - c * 5, h.y - s * 5, 0, 1, { speed: 34 });
    if (cinder && host && (trail += step) > 15) { trail = 0; FX.area({ team: 'hero', src: h, x: h.x - c * 4, y: h.y - s * 4, r: 9 * ctx.area, dur: 2.2, tick: .5, el: 'fire', hit: ctx.hit(.16, { el: 'fire', tags: ['aoe', 'dot'], extra: { statusChance: .6 } }) }); }
    const ahead = h.r + CHG.near + (had ? had.r + 3 : 0); CHG_meets(A, c, s, ahead); if (st !== 'run' || h.act !== A) return true;
    if (!botWalkable(L0, h.x + c * CHG.out, h.y + s * CHG.out) && !L0.map.solidAt(h.x + c * CHG.out, h.y + s * CHG.out)) { CHG_throws(A, c, s, true); h.vx = h.vy = 0; to('up'); return true; }   // (a drop, deep water, lava: he digs his heels in, and what he carries goes on over it)
    const W = CHG_wall(L0, h, had, c, s); if (W || slow > .05) { CHG_stops(A, c, s, W); return true; }
    if (gone >= far) { CHG_throws(A, c, s, false); h.vx *= .5; h.vy *= .5; to('up'); } return true;
  }
  /** whoever and whatever stands in the way he runs, each once */
  function CHG_meets(A, c, s, ahead) {
    const cx = h.x + c * ahead * .55, cy = h.y + s * ahead * .55, R = ahead * .55 + 4, on = u => { const dx = u.x - h.x, dy = u.y - h.y, al = dx * c + dy * s, sd = Math.abs(-dx * s + dy * c); return al > -4 && al < ahead + (u.r || 5) && sd < CHG.wide + (u.r || 5); };
    eachEnemy('hero', cx, cy, R, u => {
      if (met.has(u) || u === had || !on(u) || (u.z || 0) > 24 || h.act !== A || st !== 'run') return; met.add(u); const side = Math.sign(-s * (u.x - h.x) + c * (u.y - h.y)) || 1, big = u.boss || (u.mass || 1) > CHG.mass;
      if (big) { dealDamage(u, hit(u, TUNE.chargeHit * 1.4, { kb: 90, ang, stun: u.boss ? 0 : .5 })); SKM_impact(u, ang, 2.2, el, 'kick'); sfxBody(h, { hard: 1, into: 'foe' }); shake(5); if (had) { CHG_crush(A, c, s, u); } h.vx = -c * 150; h.vy = -s * 150; to('jolt'); return; }
      const lifts = !had && host && u.team === 'foe' && !(u.act && u.act.rank >= 4) && !holdNot(u, h, { act: 'rammed', mass: CHG.mass });
      dealDamage(u, hit(u, TUNE.chargeHit * (lifts ? .5 : 1), lifts ? { kb: 0, ang } : { kb: 235, up: 84, ang: ang + side * .95 })); SKM_impact(u, ang, lifts ? 1.8 : 1.3, el, 'kick'); sfxBody(u, { hard: .8, into: 'foe' });
      if (lifts && u.alive) { if (holdFoe(u, h, { act: 'rammed' })) { had = u; A.holds = u; game.freeze(.045); } } else if (slide && u.alive && u.team === 'foe') SKM_bowl(h, ctx, u, { gen: 0, pow: .9, el, domino: true });
    });
    eachThing(cx, cy, R, t => { if (met.has(t) || !on(t)) return; if (t.solid && t.kind !== 'keg' && t.kind !== 'TRS_chest' && !t.soft) return; met.add(t); if (t.soft) softHit(t, h.x, h.y); else hitThing(t, Object.assign(hit(t, TUNE.chargeHit, { kb: 60, ang }), { tags: ['melee', 'charge'] })); });   // (a keg is lit, a crate and a chest burst, a cracked wall is down: what is solid stops him, below)
  }
  /** he is stopped, by the wall or the thing before him (W), or by whatever holds him up */
  function CHG_stops(A, c, s, W) {
    const t = W && W.thing; if (t && t.hittable && !met.has(t)) { met.add(t); hitThing(t, Object.assign(hit(t, TUNE.chargeHit, { kb: 60, ang }), { tags: ['melee', 'charge'] })); if (t.dead || !t.solid) return; }
    if (had) CHG_crush(A, c, s, null, t); else { const x = h.x + c * (h.r + 3), y = h.y + s * (h.r + 3); P.dust(x, y, 6, 9, { speed: 50 }); P.bits(x, y, 12, 6, SKM_ROCK); sfxBody(h, { hard: .8, into: 'wall' }); shake(3); game.freeze(.035); }
    if (gone < CHG.none && !met.size && !ED.net) { h.cds.charge = CHG.jolt; h.ember = Math.min(h.maxEmber, h.ember + skillCost(h, REG.skills.charge)); h.ART_new = unused; }   // (he stood against it as he pressed, and has met nobody: that was none)
    h.vx = -c * 90; h.vy = -s * 90; to('jolt');
  }
  /** what he carries is crushed between his shoulder and what does not give way, and whoever stands there is shaken off his feet */
  function CHG_crush(A, c, s, foe, thing) {
    const m = had; had = null; A.holds = null; if (!m || !m.alive) return; if (m.act && m.act.name === 'rammed') endFoeAct(m, 'wall'); m.vx = c * 40; m.vy = s * 40; m.stunT = Math.max(m.stunT, .9); m.air = false; m.z = Math.min(m.z, 6);
    foeCrash(m, { into: foe ? 'foe' : thing ? 'thing' : 'wall', who: foe || thing || null, by: h, shown: h, ang, speed: 260, keep: 0, own: () => hit(m, TUNE.chargeCrash, { kb: 0, ang: ang + Math.PI, stun: 1 }), hit: foe ? () => hit(foe, TUNE.chargeHit, { kb: 120, ang, stun: foe.boss ? 0 : .9 }) : thing ? () => Object.assign(hit(thing, TUNE.chargeHit, { kb: 60, ang }), { tags: ['melee', 'charge'] }) : null,
      round: [slide ? 58 : 34, u => (u === m || u === foe || met.has(u) ? null : hit(u, TUNE.chargeHit * .6, { kb: 170, up: 70, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] }))] });
    if (foe && foe.alive && !foe.boss && host && REG.foeActs.dazed) foeAct(foe, { name: 'dazed' /* not words */, dur: 1.2 });   // (a giant that has somebody rammed into it reels on its feet: 34a-holds.js, where there is one, lets him up on it then)
    shake(6.5); game.freeze(.075); P.ring(m.x, m.y, 4, slide ? 62 : 40, '#fff2c4', .35); sfxAt('hnd_body_wall', m, { pitch: .8 }); if (cinder) FX.nova({ team: 'hero', src: h, x: m.x, y: m.y, r0: 5, r1: 40 * ctx.area, dur: .26, el: 'fire', hit: ctx.hit(.8, { el: 'fire', kb: 120 }) });
  }
  /** what he carries leaves his shoulder: at the end of his run into whoever stands there, or over the brink */
  function CHG_throws(A, c, s, over) {
    const m = had; had = null; A.holds = null; if (!m || !m.alive || !host) return; m.z = Math.max(m.z, 8); flingFoe(m, { by: h, ang, speed: over ? 230 : 250, up: over ? 90 : 72, hits: { wall: Object.assign({}, FOE_FLING.wall, { own: TUNE.chargeCrash * .7 }), foe: Object.assign({}, FOE_FLING.foe, { most: 6, keep: .85 }) } }); sfxAt('hnd_whoosh', h, { pitch: 1.1 }); h.rig.kick(-3);
  }
  return act;
}
/** the rock, the low wall or the solid thing right before hero h as he runs (what he carries before him): { thing } or { wall: true }, or null */
function CHG_wall(L0, h, had, c, s) {
  const d = h.r + 3 + (had ? 2 * had.r : 0), M = L0.map; for (const e of [d, h.r + 2]) if (M.solidAt(h.x + c * e, h.y + s * e) && M.solidAt(h.x + c * (e + 3), h.y + s * (e + 3))) { const n = CHG_square(M, h, c, s, e); if (n > .55 || had) return { wall: true }; }   // (met at a slant he slides along it, unless he has somebody between him and it)
  for (const t of L0.things) if (t.solid && !t.dead && t.kind !== 'keg') { const dx = t.x - h.x, dy = t.y - h.y, al = dx * c + dy * s, sd = Math.abs(-dx * s + dy * c); if (al > 0 && al < d + (t.r || 5) && sd < (t.r || 5) + h.r * .5) return { thing: t }; }
  return null;
}
/** how squarely he meets the wall there, 0 along it to 1 */
function CHG_square(M, h, c, s, e) { const x = h.x + c * e, y = h.y + s * e, l = M.solidAt(x - s * 6, y + c * 6), r = M.solidAt(x + s * 6, y - c * 6); return l && r ? 1 : M.solidAt(x + c * 5 - s * 3, y + s * 5 + c * 3) && M.solidAt(x + c * 5 + s * 3, y + s * 5 - c * 3) ? .6 : .3; }
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edArts = { all: ART_all, knows: ART_knows, learn: ART_learn, tome: ART_tome, lies: ART_lies, read: ART_read, READ: ART_READ, CHG, wall: CHG_wall };
