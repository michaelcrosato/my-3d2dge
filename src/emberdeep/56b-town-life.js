/* =============================================================================
 * EMBERHOLD AND WHO COMES HOME TO IT  (its people, one by one, and what their hands say: 56-town.js; what a hero says with his: 89-feelings.js)
 * Nothing here is in his way. Nobody stops him, no panel waits for any of it, whoever runs up to him is no wall to him, and what it changes is nothing of play: it is seen and heard.
 *
 * 1. HANDED OVER  what he has bought, had mended or had changed is given to him as the panel shuts: held out (the engine's give), let go of, and it flies the last of the way to his hand (receive), wherever he is by then.
 *    BUS 'served' { h, svc, it } (42-inventory.js) says what it was; TOWN.handOver(n), as the shopkeeper n is done with him (90-scenes.js townServed)
 * 2. ANSWERS  a hero shows what he feels (BUS 'feel' { h, id }) and whoever sees it within TWL_K.sees answers in his own way, the nearest first: TWL_ANSWERS, by what he showed and by who answers
 * 3. SEATS  the benches and the stools: the use button sits him down (TWL_SEATS), the stick has him up again. What he feels he shows from there too
 * 4. A TUNE  of Finch's in place of the town's song: TWL_tune(L0, song, by), till TWL_hushed(L0). TWL_bright(id) is a depth's own song as he has it: note for note, its minor turned to major, in the town's key, at a dance's pace, on his lute
 * 5. THE DANCE  a hero dances where Finch can see him, and he strikes up the fair's tune (72-music.js) and comes nearer; who is about claps on the beat, Pip dances too, the hammer falls on the ones. While he dances any press of
 *    his attack is a stamp, and the lute answers it: his own rhythm, a bar after him. When he stops they applaud him
 * 6. A HOMECOMING  for each deed once (h.deeds, saved: { d: the deepest the town has heard of, b: [the depths whose Warden he has felled], n: how many of those it has heard of }): the first of all, a Warden slain for the first time,
 *    a depth deeper than ever. Work stops, the hammer goes up, Ilsa salutes with her sword, Pip runs up and holds a hand up to be clapped (the use button: E.together's highFive), and Finch plays the depth's song (4), glad of it.
 *    The first and a Warden's are the whole town's: they wait round the stone as he comes out, and Seren writes on the sky. It is over in TWL_K.party seconds, or as soon as he has something else in hand
 * 7. TWO WHO MEET  Pip and Ilsa, now and then: a high five
 * All of it hangs on one thing of the town's, TWL_life, stepped with the world (never behind a panel), and on a townsperson's busy (56-town.js: a function that has him for as long as it stays there). Off with the moves (?moves=off).
 * Private names start with TWL_. Its words are lines (56b-town-life.lines.json: home.*).
 * ============================================================================= */
const TWL_K = { sees: 130, party: 15, deep: 8.6, five: 7 };
const TWL_on = L0 => !!(L0 && L0.emberhold && L0.TWL && !MOV.off);
const TWL_npc = id => (ED.L.npcs || []).find(n => n.id === id) || null;
const TWL_say = (n, v, o) => TOWN.kit.tsfx(v, n.x, n.y, o);
/** a person given back to his work, where he was in it */
const TWL_free = n => { if (n && n.busy) { n.busy = null; n.r = 5; TWL_soft(n, false); TOWN.kit.hush(n); } };
/** is he no wall to a hero for now (he runs up to him, he stands about him) */
function TWL_soft(n, on) { const b = ED.L.things.find(t => t.kind === 'npcBody' && t.n === n); if (b) b.solid = !on; }

/* ---------- 1. handed over ---------- */
BUS.on('served', ({ h, svc, it }) => { if (ED.L && ED.L.emberhold && it) ED.L.TWL_served = { h, svc, it }; }, 'global');
/** where a point of u's figure is seen: a view from high up draws a figure taller than the world's heights are there */
const TWL_seen = (u, p) => { const v = game.view, c = E.charView(v), x = p[0] - u.x, y = p[1] - u.y, g = c === v || !v.inv ? [x, y] : v.toGround(c.ax * x + c.ay * y, c.bx * x + c.by * y); return [u.x + g[0], u.y + g[1], (u.z || 0) + (p[2] - (u.z || 0)) * MOV_tall(v)]; };
TOWN.handOver = n => {
  const L0 = ED.L, G = L0.TWL_served; L0.TWL_served = null; if (!TWL_on(L0) || !G || G.svc !== n.S.service || G.h.dead) return; const K = TOWN.kit, h = G.h, hand = n.id === 'seren' ? 'L' : 'R'; let t = 0, gone = false; if (!h.act) h.aim = h.facing = angTo(h, n);
  n.greetT = Math.max(n.greetT || 0, 1.2); n.waveT = 0; K.signs(n, 'give', { bare: true, side: hand === 'L' ? -1 : 1, keep: '', speed: .95 });   // (he stays turned to him for it)
  const at = () => { const q = n.rig.hand && n.rig.hand(hand); return TWL_seen(n, q && isFinite(q[2]) ? [q[0], q[1], q[2] + 3] : [n.x, n.y, (n.z || 0) + 16]); }, to = () => { const q = h.rig && h.rig.hand && h.rig.hand('L'); return TWL_seen(h, q && isFinite(q[2]) ? [q[0], q[1], q[2] + 2] : [h.x, h.y, (h.z || 0) + (h.head || 26) * .55]); }; let from = null, takes = false;   // (his left: the free one)
  FX.visual(1.1, (r, u, f) => {
    if (t < .1 || t > .92) return; const k = clamp((t - .32) / .26, 0, 1), a = from || at(), b = to(), e = E.ease.inQuad(k), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e), z = lerp(a[2], b[2], e) + Math.sin(k * Math.PI) * 6, c = RARITY[G.it.rarity || 0].color; L.add(x, y, z, 26, .5, { color: c });
    r.queue(x, y, z, g => { const [px0, py0] = r.w(x, y, z), s = clamp((t - .1) / .08, 0, 1) * clamp((.92 - t) / .16, 0, 1); if (s <= 0) return; r.glowDisc(g, px0, py0, 6, c, .12 * s); g.save(); g.translate(Math.round(px0), Math.round(py0)); g.scale(s, s); drawItemIconEx(g, G.it, -8, -8, 1, { anim: false }); g.restore(); }, { emissive: .5, bias: 6 });
  }, (f, dt) => { t += dt; if (t >= .14 && !takes) { takes = true; if (h.rig instanceof E.Humanoid && !h.act) h.rig.play('receive', { side: -1 }); } if (t >= .32 && !from) from = at(); if (t >= .58 && !gone) { gone = true; const b = to(); P.glints(b[0], b[1], b[2], 6, RARITY[G.it.rarity || 0].color, 7); sfx('pickup', { vol: .5 }); } });
};

/* ---------- 2. answers ---------- */
/** what each makes of what a hero shows, '*' whoever has nothing of his own: a word of his hands (56-town.js TELLS, or a gesture), or a picture of Seren's (draw:); more: a sound of theirs */
const TWL_ANSWERS = {
  wave: { '*': 'wave', harrow: 'hoists', ilsa: 'presents', bram: 'lifts', finch: 'courtly', pip: 'help', seren: 'draw:star' }, beckon: { '*': 'you', pip: 'hop', bram: 'shrug', seren: 'draw:ring' }, point: { '*': 'nod', bram: 'lifts', pip: 'bigger' },
  nod: { '*': 'nod', bram: 'dips' }, no: { '*': 'shrug', pip: 'no' }, bow: { '*': 'bow', finch: 'courtly', ilsa: 'presents', bram: 'dips', seren: 'draw:moon' }, salute: { '*': 'nod', ilsa: 'presents', bram: 'lifts', pip: 'salute', harrow: 'hoists' }, help: { '*': 'you', pip: 'hop', bram: 'lifts' },
  joy: { '*': 'joy', harrow: 'hoists', ilsa: 'applaud', bram: 'dips', seren: 'draw:star', more: 'ppl_cheer' }, pump: { '*': 'pump', bram: 'dips', seren: 'draw:star', more: 'ppl_hey' }, laugh: { '*': 'laugh', ilsa: 'nod', seren: 'draw:wave', more: 'ppl_laugh' }, applaud: { '*': 'bow', finch: 'courtly', pip: 'hop', bram: 'dips', seren: 'draw:ring' },
  anger: { '*': 'shrug', pip: 'cower', bram: 'low', ilsa: 'no', more: 'ppl_ooh' }, grief: { '*': 'heart', pip: 'you', bram: 'dips', seren: 'draw:letter', more: 'ppl_aww' }, despair: { '*': 'heart', bram: 'dips', seren: 'draw:moon', more: 'ppl_aww' }, cower: { '*': 'no', pip: 'cower', bram: 'lifts', ilsa: 'presents' }, shrug: { '*': 'shrug', seren: 'draw:spiral' }
};
/** n stands, turns to h and says it with his hands; then he goes on with what he was at. On a seat he stays on it */
function TWL_turns(n, h, word, secs = 2.6) {
  const K = TOWN.kit; if (n.busy && !n.TWL_answering) { if (n.TWL_crowd) TWL_word(n, h, word); return; } let t = 0, said = false; n.TWL_answering = true;
  n.busy = (n, dt, rs) => { t += dt; n.vx = n.vy = 0; if (!n.seat) n.facing = E.approachAng(n.facing, angTo(n, h), dt * 9); rs.lookAt = { x: h.x, y: h.y, z: h.head || 26 }; rs.expr = 'smile'; K.setIK(n, n.S.talkIK ? n.S.talkIK(n) : null, dt); if (n.S.hover) rs.z = n.z; if (!said && t > .16) { said = true; TWL_word(n, h, word); } if (t > secs || n.talking || (t > .5 && !n.sign && !n.draws)) { n.busy = null; n.TWL_answering = false; if (n.sign) K.hush(n); } };
}
const TWL_word = (n, h, word) => { if (word.startsWith('draw:')) { if (n.S.draws && !n.draws) n.S.draws(n, word.slice(5)); } else TOWN.kit.tells(n, word, h); };
/** somebody at his counter, in a talk or at a panel is not taken from it */
const TWL_idle = n => !n.talking && !(n.greetT > 1.6);
function TWL_answer(h, id) {
  const L0 = ED.L, W = TWL_ANSWERS[id]; if (!TWL_on(L0) || !W) return; const near = L0.npcs.map(n => [Math.hypot(n.x - h.x, n.y - h.y), n]).filter(([d, n]) => d < TWL_K.sees && TWL_idle(n) && L0.map.los(h.x, h.y, n.x, n.y)).sort((a, b) => a[0] - b[0]);
  near.forEach(([d, n]) => game.after(.3 + d / 320 + Math.random() * .18, () => { if (ED.L === L0 && TWL_idle(n) && !h.dead) TWL_turns(n, h, W[n.id] || W['*']); })); if (near.length > 1 && W.more) game.after(.55, () => { if (ED.L === L0) sfxAt(W.more, near[0][1], { vol: .55 }); });
}
BUS.on('feel', ({ h, id }) => TWL_answer(h, id), 'global');

/* ---------- 3. seats ---------- */
/** the town's seats: [x, y, how high, the way one faces on it]. Of a bench two, but Pip's by the well */
const TWL_SEATS = [[325.6, 396.4, 5.95, Math.PI / 4], [334.4, 387.6, 5.95, Math.PI / 4], [457.6, 266.4, 5.95, Math.PI / 4], [466.4, 257.6, 5.95, Math.PI / 4], [452, 402, 5.95, Math.PI / 4 + .3], [748, 172, 5.95, Math.PI / 2], [760, 172, 5.95, Math.PI / 2],
  [66, 156, 5.7, .6], [90, 172, 5.7, 2.6], [70, 178, 5.7, -.4], [196, 142, 5.7, 2.5], [164.5, 188, 5.7, .12], [181, 175, 5.7, 1.75]];
/** is somebody on it, or on his way to it */
const TWL_taken = (L0, s) => !!s.by || L0.npcs.some(n => (n.seat || n.supper || (n.pip && n.pip.st === 'rest')) && Math.hypot(n.x - s.x, n.y - s.y) < (n.seat ? 9 : 26));
function TWL_sit(h, s) {
  if (s.by || (h.act && !h.act.free)) return; MOV.applied = true; const from = [h.x, h.y], fx = Math.cos(s.f), fy = Math.sin(s.f); let beat = 'on', q = 0, off = null; s.by = h; if (s.solid) s.solid.solid = false; sfxAt('hnd_kneel', h, { vol: .4 });
  return startAction(h, { name: 'TWL_sits' /* not words */, seated: s, collide: false, cancel: true, free: true, moveCancel: false, moveK: 0, quiet: true, face: s.f, rig: {}, then: null,
    rises(then) { this.then = then; if (beat !== 'off') { beat = 'off'; q = 0; off = [s.x + fx * 11, s.y + fy * 11]; } },   // (up off it, and then: 89-feelings.js)
    update(dt) {
      this.t += dt; q += dt; h.vx = h.vy = 0; const go = MOV_stick(h), called = Math.hypot(go[0], go[1]) > .35;
      if (beat === 'on') { const k = E.ease.inOut(clamp(q / .28, 0, 1)); h.x = lerp(from[0], s.x, k); h.y = lerp(from[1], s.y, k); this.rig = k > .4 ? { seat: s.z } : {}; if (q >= .28) { beat = 'sat'; q = 0; } }
      else if (beat === 'sat') { h.x = s.x; h.y = s.y; if (this.feels && !this.feels.update(dt)) this.feels = null; this.rig = Object.assign({ seat: s.z }, this.feels ? this.dress() : null); if (called && q > .15) { beat = 'off'; q = 0; const a = Math.abs(E.angDiff(s.f, Math.atan2(go[1], go[0]))) < 2 ? Math.atan2(go[1], go[0]) : s.f; off = [s.x + Math.cos(a) * 11, s.y + Math.sin(a) * 11]; this.face = a; } }
      else { const k = clamp(q / .16, 0, 1); h.x = lerp(s.x, off[0], k); h.y = lerp(s.y, off[1], k); this.rig = {}; if (q >= .16 && this.then) { this.then(); return h.act !== this; } return q < .16; }
      return true;
    }, end() { s.by = null; } });
}

/* ---------- 4. a tune ---------- */
const TWL_TONIC = { deep: 9, deep2: 4, ruins: 2, forge: 4, rime: 11, spores: 0, cogs: 9, dirge: 0, dungeon: 9, boss: 2 }, TWL_MAJOR = [0, 2, 2, 4, 4, 5, 7, 7, 9, 9, 11, 11], TWL_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], TWL_songs = {};   // (each song's own first note of the scale, in semitones over C; and what each step of a dark scale is in a glad one)
/** a depth's song as Finch plays it */
function TWL_bright(id) {
  if (TWL_songs[id]) return TWL_songs[id]; const S = REG.songs[id] || E.songs[id], key = TWL_TONIC[id]; if (!S || key === undefined) return REG.songs.fair; const move = ((2 - key + 18) % 12) - 6;
  const parse = t => { const m = /^([A-G])([#b]?)(\d)$/.exec(t); return m ? 'C D EF G A B'.indexOf(m[1]) + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + 12 * +m[3] : null; };
  const turn = (T, lo) => { const N = String(T.notes).replace(/\|/g, ' ').trim().split(/\s+/).map(t => { const n = parse(t); if (n === null) return t; const rel = ((n - key) % 12 + 12) % 12; return n - rel + TWL_MAJOR[rel] + move; }), all = N.filter(n => typeof n === 'number'), mean = all.reduce((a, b) => a + b, 0) / (all.length || 1), up = 12 * Math.round((lo - mean) / 12); return N.map(n => (typeof n === 'number' ? TWL_NAMES[(n + up) % 12] + Math.floor((n + up) / 12) : n)).join(' '); };
  const mel = S.tracks.filter(t => t.wave !== 'drums'), bass = mel.filter(t => t !== mel[0]).sort((a, b) => TWL_mean(a) - TWL_mean(b))[0], mid = mel.find(t => t !== mel[0] && t !== bass);
  return (TWL_songs[id] = { bpm: 116, steps: 4, tracks: [{ name: 'tune', wave: 'mus_lute1', vol: .46, notes: turn(mel[0], 60) }, { name: 'tune2', wave: 'pulse', vol: .045, notes: turn(mel[0], 72) }].concat(bass ? [{ name: 'bass', wave: 'triangle', vol: .3, notes: turn(bass, 32) }] : [], mid ? [{ name: 'mid', wave: 'mus_lute2', vol: .17, notes: turn(mid, 52) }] : [], [{ name: 'drums', wave: 'drums', vol: .08, notes: 'k . h . s . h . k . h h s . h .' }]) });
}
const TWL_mean = t => { const N = String(t.notes).match(/\d/g) || ['4']; return N.reduce((a, b) => a + +b, 0) / N.length; };
/** Finch's tune in place of the town's song (by: whose), and the town's again */
function TWL_tune(L0, song, by) { const W = L0.TWL; if (!W.tune || W.tune.song !== song) { musicPart('lute', true); A.music(song, { fade: .5 }); musicPart('lute', true); } W.tune = { song, by }; }
function TWL_hushed(L0) { const W = L0.TWL; if (!W.tune) return; W.tune = null; musicFlourish('lute', 1); musicPart('lute', false); A.music(REG.songs.town, { fade: 1.4 }); if (L0.mix) L0.mix(); }

/* ---------- the town about him: what 5 and 6 are made of ----------
 * C: { kind: 'home' | 'dance', h, t, on, over (it is ending: the last cheer), secs, deed }. Whoever is in it has a busy of TWL_joins's; he is let go of as it ends, as he is spoken to, or as the hero comes to his counter */
const TWL_beat = () => (A.song && A.pos ? A.pos.beat : game.time * 1.93);
/** the way Finch goes to the square and home, clear of the forge's yard */
const TWL_WAY = [[159, 206], [209, 209], [243, 226], [263, 252]];
/** n is in it from now: fn(n, dt, rs) each step, once wait seconds are over. home: [the way he goes back to his work by, how fast], where he has come out to the square: meanwhile he serves whoever comes to him where he stands, and goes
 *  once nobody does */
function TWL_joins(C, n, fn, wait = 0, home = null) {
  if (!n || n.talking) return; if (n.busy && !n.TWL_answering) { n.supper = false; return; } const K = TOWN.kit; let t = -wait, back = false, k = 0; n.TWL_answering = false; n.TWL_crowd = true; TWL_soft(n, true); n.gone = 0;
  n.busy = (n, dt, rs) => {
    const h = nearestHero(n.x, n.y) || C.h, d = Math.hypot(h.x - n.x, h.y - n.y); if (!back && (!C.on || n.talking || TWL_wanted(n, C))) { back = true; n.TWL_crowd = false; n.offers = null; n.grounded = false; K.hush(n); if (!home) { TWL_free(n); return; } n.items = n.S.items ? n.S.items() : n.items; }
    t += dt; n.vx = n.vy = 0; if (n.S.hover) rs.z = n.z;
    if (back) { if (n.talking || d < (n.S.talkR || 30) + 16) { TWL_faces(n, h, dt); rs.expr = 'smile'; rs.lookAt = { x: h.x, y: h.y, z: h.head || 26 }; K.setIK(n, n.S.talkIK ? n.S.talkIK(n) : null, dt); return; } K.setIK(n, n.S.talkIK ? n.S.talkIK(n) : null, dt); while (k < home[0].length && K.stepTo(n, home[0][k][0], home[0][k][1], home[1], dt)) k++; if (k >= home[0].length) { n.k = 0; n.sT = undefined; TWL_free(n); } return; }
    rs.expr = 'smile'; rs.lookAt = { x: C.h.x, y: C.h.y, z: C.h.head || 26 }; if (t < 0) { K.setIK(n, n.S.talkIK ? n.S.talkIK(n) : null, dt); return; } fn(n, dt, rs, t);
  };
}
/** has the hero come to a shopkeeper for what he keeps: he has moved from where they were glad of him, and is by him now */
const TWL_wanted = (n, C) => !!n.S.service && n.S.service !== 'waystone' && (C.kind === 'home' ? Math.hypot(C.h.x - C.at.x, C.h.y - C.at.y) > 26 : C.idle > .3) && Math.hypot(C.h.x - n.x, C.h.y - n.y) < (n.S.talkR || 30) + 34;
const TWL_faces = (n, h, dt) => { n.facing = E.approachAng(n.facing, angTo(n, h), dt * 8); };
/** he goes to [x, y] by way (points in their order, those behind him left out), at sp; true once he is there */
function TWL_goes(n, way, x, y, sp, dt) { const K = TOWN.kit, L = way.concat([[x, y]]); while (n.gone < L.length) { if (!K.stepTo(n, L[n.gone][0], L[n.gone][1], sp, dt)) return false; n.gone++; } return true; }
/** (x, y) pixels of the picture, to the right and down, as a step on the ground, whatever the view */
function TWL_px(x, y) { const v = game.view, R = v.screenDirToGround(1, 0), D = v.screenDirToGround(0, 1), o = v.p(0, 0, 0), kr = Math.abs(v.p(R[0], R[1], 0)[0] - o[0]) || 1, kd = Math.abs(v.p(D[0], D[1], 0)[1] - o[1]) || 1; return [R[0] * x / kr + D[0] * y / kd, R[1] * x / kr + D[1] * y / kd]; }
/** a place by h for somebody who has come up to him: at his side on the picture, so that neither hides the other (spots: where, in its pixels, tried on his left too); open ground, nobody there, not behind the
 *  waystone, not on his way, and the nearest to where he is now */
const TWL_SPOTS = { pip: [[31, 5], [34, -9], [29, 15]], finch: [[60, -17], [68, 4], [52, -30], [80, -8]] };
function TWL_beside(n, h) {
  const L0 = ED.L, sp = Math.hypot(h.vx, h.vy), W = L0.waystone, v = game.view, q0 = v.p(W.x, W.y, 0); let best = null, bs = 1e9;
  for (const [sx, sy] of TWL_SPOTS[n.id] || TWL_SPOTS.pip) for (const side of [1, -1]) {
    const [dx, dy] = TWL_px(sx * side * (h.rig instanceof E.Humanoid ? 1 : 1.35), sy), x = h.x + dx, y = h.y + dy; if (!L0.map.walkable(Math.floor(x / T16), Math.floor(y / T16)) || L0.things.some(t => t.solid && t.kind !== 'npcBody' && Math.hypot(t.x - x, t.y - y) < (t.r || 0) + 5) || L0.npcs.some(q => q !== n && Math.hypot(q.x - x, q.y - y) < 15)) continue;
    const l = Math.hypot(dx, dy) || 1, p0 = v.p(x, y, 0), cost = Math.hypot(x - n.x, y - n.y) + (Math.abs(p0[0] - q0[0]) < 12 && q0[1] > p0[1] && q0[1] < p0[1] + 80 ? 200 : 0) + (L0.npcs.some(q => q !== n && q.TWL_crowd && (q.x - h.x) * dx + (q.y - h.y) * dy > 0 && Math.hypot(q.x - h.x, q.y - h.y) < 60) ? 45 : 0) + (sp > 20 ? Math.max(0, (dx * h.vx + dy * h.vy) / sp / l) * 80 : 0); if (cost < bs) { bs = cost; best = [x, y]; }
  }
  return best;
}
/** Finch comes up to him, playing: from his terrace by TWL_WAY, else straight; then he stands at it, a strum to each half beat */
function TWL_plays(C) {
  let at = null; return (n, dt, rs) => {
    const K = TOWN.kit, b = TWL_beat(), h = C.h; if (!at || (n.gone >= 9 && Math.hypot(at[0] - h.x, at[1] - h.y) > 105)) { at = TWL_beside(n, h) || [n.x, n.y]; n.gone = n.x < 235 && n.y < 240 ? 0 : 4; }
    if (n.gone < 9) { if (TWL_goes(n, TWL_WAY, at[0], at[1], 62, dt)) n.gone = 9; } else TWL_faces(n, h, dt);
    const T = C.pluck > 0 ? 1 : 0; C.pluck = Math.max(0, (C.pluck || 0) - dt); K.setIK(n, K.lute(n, Math.sin(b * TAU * 2) * .8, T * .9), dt); if (TOWN.kit.cue(n, b % 1, .04, 'tune' + Math.floor(b))) { K.note(n, 0, true); n.rig.kick(1.3); } if (n.vx || n.vy) rs.lookAt = undefined; else rs.lean = Math.sin(b * Math.PI) * .1;
  };
}
/** Seren: one small picture after another, as Finch plays */
function TWL_draws(C) { let q = 0; return (n, dt, rs, t) => { const K = TOWN.kit; TWL_faces(n, C.h, dt); K.setIK(n, n.S.talkIK(n), dt); n.z = approach(n.z, 9 + Math.sin(TWL_beat() * Math.PI) * 2.2, dt * 14); n.hov = n.z; rs.z = n.z; q -= dt; if (q <= 0 && !n.draws) { q = 1.6; n.S.draws(n, ['star', 'ring', 'moon', 'spiral'][Math.floor(t) % 4]); } }; }
/** Finch at his own place, playing it */
function TWL_strums(C) { return (n, dt, rs) => { const K = TOWN.kit, b = TWL_beat(); TWL_faces(n, C.h, dt); K.setIK(n, K.lute(n, Math.sin(b * TAU * 2) * .8, 0), dt); if (K.cue(n, b % 1, .04, 'tune' + Math.floor(b))) { K.note(n, 0, true); n.rig.kick(1.3); } }; }
/** he claps on the beat, where he stands (word first: a wave, a salute) */
function TWL_claps(C, word) { let k = 0; return (n, dt, rs, t) => { const K = TOWN.kit; TWL_faces(n, C.h, dt); K.setIK(n, n.S.keeps && n.S.talkIK && !(n.sign && n.sign.name === 'clapAlong') ? n.S.talkIK(n) : null, dt); if (k === 0) { k = 1; if (word) TWL_word(n, C.h, word); } else if (!n.sign && !C.over) K.signs(n, 'clapAlong', { keep: '', bare: true }); else if (C.over && k === 1) { k = 2; K.signs(n, n.id === 'ilsa' ? 'applaud' : 'joy', { keep: '', bare: true }); } }; }
/** the hammer: up over his head for a greeting, and then on the iron as the ones fall */
function TWL_hammers(C) { let k = 0; return (n, dt, rs, t) => { const K = TOWN.kit; if (k === 0) { k = 1; TWL_word(n, C.h, 'hoists'); } if (n.sign) { TWL_faces(n, C.h, dt); K.setIK(n, n.S.talkIK(n), dt); return; } if (C.over) { if (k === 1) { k = 2; TWL_word(n, C.h, 'hoists'); } return; } rs.lookAt = undefined; K.iron(n, dt, rs, (TWL_beat() / 2) % 1); }; }
/** on his feet with his halberd stood by him, its butt on the ground on the ones */
function TWL_thumps(C) { let k = 0; return (n, dt, rs, t) => { const K = TOWN.kit, p = (TWL_beat() / 2) % 1; TWL_faces(n, C.h, dt); K.setIK(n, n.S.talkIK(n), dt); if (k === 0) { k = 1; TWL_word(n, C.h, 'lifts'); } n.grounded = p < .7; if (t > 1.5 && !C.over && K.cue(n, p, .02, 'thump')) { TWL_say(n, 'thud', { vol: .3, pitch: 1.4 }); n.rig.kick(-1.6); } if (C.over && k === 1) { k = 2; TWL_word(n, C.h, 'dips'); } if (!C.on) n.grounded = false; }; }
/** Pip runs up to him, hops, and holds up a hand to be clapped for a while; then he goes about it by himself: a jig */
function TWL_runsUp(C) {
  let st = 'run', at = null, q = 0; return (n, dt, rs, t) => {
    const K = TOWN.kit, h = C.h, d = Math.hypot(h.x - n.x, h.y - n.y); q += dt; n.z = Math.max(0, (n.z || 0) + (n.vz = (n.vz || 0) - 320 * dt) * dt); if (n.z <= 0) n.vz = 0; rs.z = n.z; K.setIK(n, null, dt);
    if (st === 'run') { if (!at || Math.hypot(at[0] - h.x, at[1] - h.y) > 24 || q > .5) { q = 0; at = TWL_beside(n, h) || at || [n.x, n.y]; } rs.expr = 'shout'; if (K.stepTo(n, at[0], at[1], 96, dt)) { st = 'hop'; q = 0; n.vx = n.vy = 0; if (C.kind === 'home') { K.tells(n, 'hop', h); TWL_say(n, 'ppl_hey', { vol: .5, pitch: 1.4 }); } } return; }
    TWL_faces(n, h, dt); if (d > 60 && C.t < C.secs) { st = 'run'; at = null; n.offers = null; K.hush(n); return; }
    if (st === 'hop') { if (!n.sign || q > .9) { st = C.kind === 'home' && !C.fived ? 'five' : 'jig'; q = 0; } }
    else if (st === 'five') { if (!n.sign) K.signs(n, 'fiveUp', { side: 1 }); n.offers = h2 => ({ label: '{key:interact} ' + TX('home.use.five', { name: n.S.name }), verb: TX('home.verb.five'), fn: () => { if (TWL_five(h2, n)) { C.fived = true; feelNext(h2); } } }); if (C.fived || C.over || q > TWL_K.five) { n.offers = null; K.hush(n); st = 'jig'; q = 0; } }
    else if (C.over) { if (st !== 'end') { st = 'end'; K.tells(n, 'hop', h); } } else if (!n.sign && q > .3) K.signs(n, 'jig', {});
  };
}
/* a hand held up to be clapped, on the tips of his toes */
E.gesture('fiveUp', { beats: [['up', .18], ['held', 1.2], ['down', .2]], keep: 'held', loop: true, poses: { up: { hips: [.03, 0, .02], bend: [.08, -.05, 0], handR: [.8, .1, .82], elbowR: [-.1, 1, -.5], handL: [-.25, .3, -.86], head: [0, .3], face: 'smile', ease: 'outQuad' }, held: 'up' }, sway: { held: { times: 3, hop: .035, handR: [.05, .06, .08] } } });
/** hero h claps the hand n holds up to him: the engine's high five where both have a person's body (section 36); another makes a leap of it, and his own fist goes up. False: there is no room for it */
function TWL_five(h, n) {
  if (h.act && !h.act.free) return false; const K = TOWN.kit, clap = () => { sfxAt('five', n, { vol: .9 }); const x = (h.x + n.x) / 2, y = (h.y + n.y) / 2, z = TWL_seen(h, [x, y, 26])[2]; P.impact(x, y, z, 4, '#ffe9a0'); P.glints(x, y, z, 10, '#ffe9a0', 14); P.ring(x, y, 3, 20, '#ffe070', .3); game.after(.12, () => sfxAt('ppl_cheer', n, { vol: .35, pitch: 1.25 })); BUS.emit('five' /* not words */, { h, n }); };
  MOV.applied = true; K.hush(n, true); n.offers = null;
  if (!(h.rig instanceof E.Humanoid)) { let done = false; K.tells(n, 'hop', h); const up = new E.Action('pump', { body: { x: h.x, y: h.y, z: 0 } }); startAction(h, { name: 'TWL_five' /* not words */, cancel: true, moveK: 0, face: angTo(h, n), rig: {}, update(dt) { this.t += dt; const on = up.update(dt); this.rig = TWL_words(up); if (this.t > .3 && !done) { done = true; clap(); } this.free = this.t > .5; return on; } }); return true; }
  const v = game.view.screenDirToGround(1, 0), pair = E.together(h, n, 'highFive', { along: v, map: ED.L.map, on: { clap } }); if (!pair) { K.tells(n, 'hop', h); return true; }
  n.duo = pair; startAction(h, { name: 'TWL_five' /* not words */, collide: false, placed: true, cancel: true, moveK: 0, face: null, z: 0, rig: {},
    update(dt) { this.t += dt; h.vx = h.vy = 0; const on = pair.update(dt), s = pair.rigState(); this.z = h.z || 0; if (s.facing !== undefined) { h.facing = s.facing; this.face = s.facing; } this.rig = TWL_words(pair, s); if (pair.beat === 'recover' && !this.free) { this.free = true; pair.part(); } return on && !pair.parted ? true : this.t < 9 && !pair.done; },
    end() { if (!pair.done && !pair.parted) pair.cancel(); } });
  return true;
}
/** what an engine's action says of his body, but where that is */
const TWL_words = (A0, s = A0.rigState()) => { const o = Object.assign({}, s); for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'facing', 'oneWith']) delete o[k]; return o; };
A.define('five', [{ wave: 'noise', freq: 1900, to: 900, dur: .06, vol: .42, filter: 'bandpass', q: 1.6 }, { wave: 'noise', freq: 900, to: 500, dur: .045, vol: .28, filter: 'bandpass', delay: .008 }]);

/* ---------- 5. the dance ---------- */
/** the dances: what they are to the wheel is 89-feelings.js's */
const TWL_DANCES = ['groove', 'jig', 'whirl', 'hopak'], TWL_dancing = h => !!(h.act && h.act.feels && TWL_DANCES.includes(h.act.feels.name) && !h.act.feels.done && !h.dead);
/** a press of his attack while he dances: he stamps, and a bar later the lute has it */
function TWL_stamps(L0, C, h) {
  const q = h.slotQ; if (!q || q.i !== 0) return; h.slotQ = null; const s = A.song && A.pos ? Math.round(A.pos.step / 2) * 2 : 0; if (C.last === s) return; C.last = s; C.stamps = (C.stamps || 0) + 1; h.rig.kick(-3.4); sfxAt('thud', h, { vol: .32, pitch: 1.5 }); P.dust(h.x, h.y, 0, 5, { speed: 30 }); P.ring(h.x, h.y, 2, 15, '#ffe0a0', .22); MOV.applied = true;
  const n = C.stamps; A.at(s + 16, () => { if (ED.L !== L0 || !C.on) return; const f = TWL_npc('finch'), chord = musicChord() || ['D3', 'A3', 'D4', 'F#4', 'A4'], note = chord[1 + n % 4]; A.sfx([{ wave: 'mus_lute1', freq: note.replace(/\d/, d => +d + 1), dur: .4, vol: .3 }, { wave: 'mus_lute2', freq: note, dur: .4, vol: .2 }], { vary: 0 }); C.pluck = .16; if (f) { TOWN.kit.note(f, 1, true); f.rig.kick(2.4); } if (n % 4 === 0) sfxAt('ppl_hey', h, { vol: .4 }); });
}
/** who is about has part in it: Finch, and whoever is near enough */
function TWL_floor(L0, h) {
  const C = L0.TWL.C = { kind: 'dance', h, t: 0, secs: 1e9, on: true, over: false }, near = (id, r) => { const n = TWL_npc(id); return n && Math.hypot(n.x - h.x, n.y - h.y) < r ? n : null; };
  TWL_joins(C, TWL_npc('finch'), TWL_plays(C), .2); TWL_joins(C, near('pip', 170), TWL_runsUp(C), 1.2); TWL_joins(C, near('ilsa', 150), TWL_claps(C), 1); TWL_joins(C, near('cobb', 190), TWL_claps(C, 'big'), 1.4); TWL_joins(C, near('bram', 140), TWL_thumps(C), .9); TWL_joins(C, near('harrow', 210), TWL_hammers(C), 1.1); TWL_tune(L0, REG.songs.fair, C); return C;
}

/* ---------- 6. a homecoming ---------- */
BUS.on('levelStart', ({ L: L1 }) => { if (L1 && L1.depth && !ED.demo) TWL_from = { depth: L1.depth, song: (L1.theme && L1.theme.music) || 'deep' }; }, 'global');
BUS.on('bossDown', () => { if (ED.mode !== 'level' || ED.staged || ED.round || PTY.vs) return; const d = ED.depth; for (const h of ED.heroes) { const D = TWL_deeds(h); if (!D.b.includes(d) && !(h.best && h.best[d] !== undefined && D.old)) D.b.push(d); } }, 'global');
let TWL_from = null;   // (the last depth he was in, and its song)
/** what the town has heard of him: made whole where a save has none of it. old: a hero from before the town listened, whom it has heard all of already */
function TWL_deeds(h) { let D = h.deeds; if (!D || typeof D !== 'object' || !Array.isArray(D.b)) { D = h.deeds = { d: h.newcomer ? 0 : h.maxDepth || 1, b: [], n: 0 }; if (!h.newcomer) D.old = true; } D.b = D.b.filter(x => Number.isFinite(x)); D.d = +D.d || 0; D.n = clamp(+D.n || 0, 0, D.b.length); return D; }
/** he comes in: is there something new to be glad of? first: the first time of all; fell: he was carried home */
function TWL_welcome(L0, first, fell) {
  let deed = null, who = ED.heroes[0]; for (const h of ED.heroes) { const D = TWL_deeds(h), wards = D.b.length > D.n, deep = (h.maxDepth || 1) > D.d, k = wards ? 'warden' : deep && !fell ? 'deep' : null; if (first || wards) { D.n = D.b.length; D.d = Math.max(D.d, h.maxDepth || 1); } else if (deep && !fell) D.d = h.maxDepth; if (k === 'warden' || (k && !deed)) { deed = k; who = h; } }
  if (first) { deed = 'first' /* not words */; who = ED.heroes[0]; for (const h of ED.heroes) delete h.deeds.old; } if (!deed || !TWL_on(L0)) return null;
  const big = deed !== 'deep', W = L0.TWL, h = who, C = W.C = { kind: 'home', deed, h, t: 0, secs: big ? TWL_K.party : TWL_K.deep, on: true, over: false, big }, N = TWL_npc;
  C.song = TWL_bright(deed === 'warden' ? 'boss' : (TWL_from && TWL_from.song) || 'deep'); for (const n of L0.npcs) { n.greeted = game.time + 6; n.near = true; }   // (what each says as he comes near waits for after)
  const R = game.view.screenDirToGround(1, 0), out = h.act && h.act.pt; C.at = out ? { x: out.x + R[0] * 16, y: out.y + R[1] * 16 } : { x: h.x, y: h.y }; if (big) { TWL_waits(C); return C; }   // (at: where he stands once he is out of the portal: 58-way-down.js sets him down beside it)
  TWL_joins(C, N('ilsa'), TWL_claps(C, 'presents'), .7); TWL_joins(C, N('harrow'), TWL_hammers(C), .75); TWL_joins(C, N('cobb'), TWL_claps(C, 'help'), .6); TWL_joins(C, N('pip'), TWL_runsUp(C), .3); TWL_joins(C, N('finch'), TWL_strums(C), .5); const b = N('bram'); if (b && Math.hypot(b.x - h.x, b.y - h.y) < 170) TWL_joins(C, b, TWL_thumps(C), .9);
  return C;
}
/** the first time of all, and when a Warden is down: the whole town has come out and waits round the place he comes out at. Who, how far from him on the picture (right, down), after how long he does what, and his way home */
const TWL_OUT = [
  ['finch', -45, -24, 0, C => TWL_strums(C), [[[263, 252], [243, 226], [209, 209], [159, 206], [143, 163]], 46]], ['bram', -64, 31, .9, C => TWL_thumps(C), null], ['ilsa', 106, 22, .6, C => TWL_claps(C, 'presents'), null], ['pip', 18, 62, .45, C => TWL_runsUp(C), null],
  ['harrow', -93, -17, .75, C => TWL_claps(C, 'hoists'), [[[212, 288], [177.5, 287.5]], 46]], ['cobb', 93, -28, .5, C => TWL_claps(C, 'help'), [[[455, 158], [469, 146], [469, 122]], 58]], ['seren', -14, -53, 1, C => TWL_draws(C), [[[636, 152]], 74]]];
function TWL_waits(C) {
  const h = C.at; for (const [id, sx, sy, wait, fn, home] of TWL_OUT) { const n = TWL_npc(id); if (!n) continue; const [dx, dy] = TWL_px(sx, sy), k = Math.max(1, ((n.S.talkR || 26) + 9) / (Math.hypot(dx, dy) || 1)); n.x = h.x + dx * k; n.y = h.y + dy * k;   // (never so near that his prompt is up over what he is met with)
    ED.L.map.collide(n); n.sT = undefined; n.facing = angTo(n, h); n.k = id === 'bram' ? TWL_backTo(n) : 0; n.items = n.S.items ? n.S.items() : n.items; n.lanternDown = null; TWL_joins(C, n, fn(C), wait, home); if (id === 'finch') n.gone = 9; }
}
/** which step of his round Bram takes up again: the way to the point of it nearest to where he is */
function TWL_backTo(n) { let best = 0, bd = 1e9; n.S.steps.forEach((s, i) => { if (!Array.isArray(s.go)) return; const d = Math.hypot(s.go[0] - n.x, s.go[1] - n.y); if (d < bd) { bd = d; best = i; } }); return best; }
/** each step of it */
function TWL_homeStep(L0, C, dt) {
  const h = C.h, t = C.t, at = s => t - dt < s && t >= s; if (at(.35)) sfxAt('ppl_cheer', h, { vol: C.big ? .8 : .4 }); if (at(.7)) TWL_tune(L0, C.song, C);
  if (C.big) { TOWN.kit.glad(clamp(t / 1.2, 0, 1) * clamp((C.secs + 2 - t) / 2, 0, 1)); const sky = [1.9, 2.9, 3.9, 5.4, 6.4, 7.4, 9.4, 10.2, 11, 12.2, 12.7, 13.2]; sky.forEach((s, i) => { if (at(s)) TWL_skyward(L0, C.at, i); }); }
  if (A.song && A.pos && !C.over && t > 2) { const b = Math.floor(A.pos.beat); if (b !== C.clapB) { C.clapB = b; if (b % 2) sfxAt('ppl_claps', h, { vol: C.big ? .3 : .16 }); } }
}
/* Seren writes on the sky: one of her pictures, large, over the square, at once and in the colours of the lamps; it stands a moment, and comes down in sparks */
const TWL_INK = ['#ffd36a', '#c890ff', '#6ad8f0', '#ff9a6a', '#9af0a0', '#ffe9a0'];
function TWL_skyward(L0, C0, i) {   // (C0: the place it is over)
  const s = game.view.screenDirToGround(1, 0), l = Math.hypot(s[0], s[1]) || 1, u = [s[0] / l, s[1] / l], side = [88, -52, 108, -70, 66, 118][i % 6], H = 14 + (i % 3) * 2, v = TOWN.kit.upright(), up = 50 + (i * 7 % 3) * 9, D = { id: ['star', 'ring', 'spiral', 'star', 'moon', 'star'][i % 6], t: 0, h: H, secs: .34, stands: .5, goes: .7, c: TWL_INK[(i * 5) % 6], r: [u[0] * H, u[1] * H], v, at: [C0.x + u[0] * side + v[0] * up, C0.y + u[1] * side + v[1] * up, v[2] * up] };
  L0.TWL.sky.push(D); A.sfx([{ wave: 'sine', freq: 300 + i % 3 * 60, to: 1100, dur: .28, vol: .05 }, { wave: 'triangle', freq: 1320, arp: [0, 7, 12, 19], step: .05, dur: .5, vol: .06, delay: .3 }], { vary: .05 }); game.after(.36, () => { if (ED.L === L0) P.glints(D.at[0], D.at[1], D.at[2], 16, D.c, 26); });
}

/* ---------- 7. two who meet, and the one thing all of it hangs on ---------- */
/** Pip, laughing, and Ilsa at her post: she goes down on a knee to him and they clap hands */
function TWL_meet(W, a, b, name, o) { const pair = E.together(a, b, name, Object.assign({ along: game.view.screenDirToGround(1, 0), map: ED.L.map }, o)); if (!pair) return false; for (const n of [a, b]) { TOWN.kit.hush(n, true); n.duo = pair; } W.pair = pair; return true; }
function TWL_step(L0, dt) {
  const W = L0.TWL, C = W.C, shut = UI.modal || talk.open; W.t += dt; if (W.t > .6 && W.t < 6 && Math.floor(W.t * 4) !== Math.floor((W.t - dt) * 4)) musicReady('lute');
  for (const D of W.sky) { D.t += dt; if (D.t > D.secs + D.stands && Math.random() < dt * 40) TOWN.kit.falls(D); } if (W.sky.length && W.sky[0].t > W.sky[0].secs + W.sky[0].stands + W.sky[0].goes) W.sky.shift();
  if (shut) { if (C && C.on) { C.on = false; TOWN.kit.glad(0); } if (W.tune) TWL_hushed(L0); return; } if (C && C.tells && (!C.on || C.t > 9 || (C.t > 4.5 && Math.hypot(C.h.x - C.at.x, C.h.y - C.at.y) > 46))) { C.tells(); C.tells = null; }   // (what a newcomer is told: 90-scenes.js)
  for (const s of W.seats) { s.use.r = TWL_taken(L0, s) ? 0 : 15; if (s.solid && !s.solid.solid && !s.by && !ED.heroes.some(h => Math.hypot(h.x - s.solid.x, h.y - s.solid.y) < s.solid.r + h.r)) s.solid.solid = !W.seats.some(q => q.solid === s.solid && q.by); }
  if (W.pair) { if (!W.pair.update(dt)) W.pair = null; }
  const dancer = ED.heroes.find(TWL_dancing); for (const h of ED.heroes) if (h.act && h.act.feels && !h.act.seated) { h.act.slots = !!(C && C.on && TWL_dancing(h)); h.act.free = !h.act.slots; }   // (on the floor his presses are stamps: 20-hero.js, slots)
 
  if (C && C.on) {
    C.t += dt; if (dancer) { C.h = dancer; C.idle = 0; for (const h of ED.heroes) if (TWL_dancing(h)) TWL_stamps(L0, C, h); } else C.idle = (C.idle || 0) + dt;
    if (C.kind === 'home') TWL_homeStep(L0, C, dt); const done = C.kind === 'home' ? C.t > C.secs && !dancer && C.idle > 1 : C.idle > 1.1, off = Math.hypot(C.h.x - (C.x0 === undefined ? (C.x0 = C.h.x) : C.x0), C.h.y - (C.y0 === undefined ? (C.y0 = C.h.y) : C.y0)) > 330;
    if ((done || off) && !C.over) { C.over = true; C.end = C.t; if (!off) { sfxAt('ppl_cheer', C.h, { vol: C.big || C.kind === 'dance' ? .7 : .35 }); TWL_hushed(L0); } } if (C.over && C.t - C.end > (off ? 0 : 1.9)) { C.on = false; TOWN.kit.glad(0); if (W.tune) TWL_hushed(L0); }
  } else if (dancer && dancer.act.t > .45 && !(TWL_npc('finch') || { talking: true }).talking) { const f = TWL_npc('finch'); if (f.supper) f.supper = false; else if (!f.busy || f.TWL_answering) TWL_floor(L0, dancer); }
  else if (!W.pair) { const p = TWL_npc('pip'), i = TWL_npc('ilsa'); if (p && i && (W.met += dt) > 26 && p.pip && p.pip.st === 'laugh' && !p.busy && !i.busy && !p.talking && !i.talking && !(i.greetT > 0) && i.items.length && Math.hypot(p.x - i.x, p.y - i.y) < 84) { W.met = 0; TWL_meet(W, i, p, 'highFive', { on: { clap: () => { sfxAt('five', p, { vol: .7 }); P.glints((p.x + i.x) / 2, (p.y + i.y) / 2, TWL_seen(p, [p.x, p.y, 24])[2], 7, '#ffe9a0', 10); } } }); } }
}
/** what of it a town is built with */
function TWL_lay(L0) {
  const seats = TWL_SEATS.map(([x, y, z, f]) => ({ x, y, z, f, by: null })), W = L0.TWL = { t: 0, C: null, tune: null, sky: [], pair: null, met: 0, seats }; musicPart('lute', false); TOWN.kit.glad(0);
  for (const s of seats) { s.solid = L0.things.find(t => (t.kind === 'bench' || t.kind === 'stool') && t.solid && Math.hypot(t.x - s.x, t.y - s.y) < 9) || null; L0.uses.push(s.use = { x: s.x, y: s.y, r: 15, label: '{key:interact} ' + TX('home.use.sit'), verb: TX('home.verb.sit'), can: h => !(h.act && h.act.seated), use: h => TWL_sit(h, s) }); }
  addThing(L0, { kind: 'TWL_life' /* not words */, x: 0, y: 0, r: 0, keep: true, lives: true, update(dt) { TWL_step(L0, dt); }, draw(r) { for (const D of W.sky) TOWN.kit.picture(D, r); } });
}
{ const base = TOWN.build; TOWN.build = (o = {}) => { const L0 = base(o); if (!MOV.off) TWL_lay(L0); return L0; }; }
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edTown = { K: TWL_K, SEATS: TWL_SEATS, bright: TWL_bright, welcome: TWL_welcome, deeds: TWL_deeds, answer: TWL_answer, five: TWL_five, sit: TWL_sit, npc: TWL_npc, dancing: TWL_dancing, from: v => { TWL_from = v; }, talkTo: n => talkTo(n) };
