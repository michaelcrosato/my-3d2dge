/* =============================================================================
 * EMBERHOLD AND WHO COMES HOME TO IT  (its people, one by one, and what their hands say: 56-town.js; what a hero says with his: 89-feelings.js)
 * Nothing here is in his way. Nobody stops him, no panel waits for any of it, whoever runs up to him is no wall to him, and what it changes is nothing of play: it is seen and heard.
 *
 * 1. HANDED OVER  what he has bought, had mended or had changed is given to him as the panel shuts: held out (the engine's give), let go of, and it flies the last of the way to his hand (receive), wherever he is by then.
 *    BUS 'served' { h, svc, it } (42-inventory.js) says what it was; TOWN.handOver(n), as the shopkeeper n is done with him (90-scenes.js townServed)
 * 2. ANSWERS  a hero shows what he feels (BUS 'feel' { h, id }) and whoever sees it within TWL_K.sees answers in his own way, the nearest first: TWL_ANSWERS, by what he showed and by who answers
 * 3. SEATS  the benches and the stools: the use button sits him down (TWL_SEATS), the stick has him up again. What he feels he shows from there too. Only somebody who has stopped is offered one: whoever runs by taps for something else
 * 4. A TUNE  of Finch's in place of the town's song: TWL_tune(L0, song, by), till TWL_hushed(L0). TWL_bright(id) is a depth's own song as he has it: note for note, its minor turned to major, in the town's key, at a dance's pace, on his lute
 * 5. THE DANCE  a hero dances where Finch can see him, and he strikes up the fair's tune (72-music.js) and comes nearer; who is about claps on the beat, Pip dances too, the hammer falls on the ones. While he dances any press of
 *    his attack is a stamp, and the lute answers it: his own rhythm, a bar after him. When he stops they applaud him
 * 6. A HOMECOMING  for each deed once (h.deeds, saved: { d: the deepest the town has heard of, b: [the depths whose Warden he has felled], n: how many of those it has heard of }): the first of all, a Warden slain for the first time,
 *    a depth deeper than ever. Work stops, the hammer goes up, Ilsa salutes with her sword, Pip runs up and holds a hand up to be clapped (the use button: E.together's highFive), and Finch plays the depth's song (4), glad of it.
 *    The first and a Warden's are the whole town's: they wait round the stone as he comes out, a ring round all of a party, each where nothing hides him (TWL_ring), and Seren writes on the sky. It is over in TWL_K.party seconds, or as he
 *    goes his way. Nobody stands in the portal he came by (TWL_inPortal), and for as long as they are glad of him it takes only one who stops in it: his way to those who cheer him may lead through it (58-way-down.js DWN_taker). A panel of his own (his bag, a skill to choose, the pause) or a chat with one of them only holds it (C.held): it comes once in a game, and goes on as that shuts; a shopkeeper's ends it.
 *    The shopkeepers among them serve him where they stand, and at their shops too for as long as they are away from them (n.post: 90-scenes.js townUse); as he makes for one its keeper runs home and is there with him
 * 7. TWO WHO MEET  Pip and Ilsa, now and then: a high five
 * All of it hangs on one thing of the town's, TWL_life, stepped with the world, and behind a panel as the town's people are (there it holds, or ends), and on a townsperson's busy (56-town.js: a function that has him for as long as it
 * stays there). Two who do something together (E.together) are the town's to step to the end: TWL.pairs. Off with the moves (?moves=off).
 * Private names start with TWL_. Its words are lines (56b-town-life.lines.json: home.*).
 * ============================================================================= */
/** sees: from how far a feeling is answered; party, deep: how long a homecoming lasts, the whole town's and a small one; five: how long Pip holds up his hand to one, and to each of a party; makes: how much nearer to a shop than where they were glad of
 *  him he is once he makes for it; race: the fastest its keeper goes to be there with him */
const TWL_K = { sees: 130, party: 15, deep: 8.6, five: [7, 3.5], makes: 40, race: 122 };
const TWL_on = L0 => !!(L0 && L0.emberhold && L0.TWL && !MOV.off);
const TWL_npc = id => (ED.L.npcs || []).find(n => n.id === id) || null;
const TWL_say = (n, v, o) => TOWN.kit.tsfx(v, n.x, n.y, o);
/** a person given back to his work, where he was in it */
const TWL_free = n => { if (n && n.busy) { n.busy = n.post = null; n.r = 5; TWL_soft(n, false); TOWN.kit.hush(n); } };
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
  wave: { '*': 'wave', harrow: 'hoists', ilsa: 'presents', bram: 'lifts', finch: 'courtly', pip: 'help', seren: 'draw:star' }, beckon: { '*': 'you', pip: 'hop', bram: 'shrug', seren: 'draw:ring' }, point: { '*': 'dips', bram: 'lifts', pip: 'bigger' },
  nod: { '*': 'dips' }, no: { '*': 'shrug', pip: 'refuses' }, bow: { '*': 'bow', finch: 'courtly', ilsa: 'presents', bram: 'dips', seren: 'draw:moon' }, salute: { '*': 'dips', ilsa: 'presents', bram: 'lifts', pip: 'salute', harrow: 'hoists' }, help: { '*': 'you', pip: 'hop', bram: 'lifts' },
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
const TWL_SEATS = [[325.6, 396.4, 5.95, Math.PI / 4], [334.4, 387.6, 5.95, Math.PI / 4], [457.6, 266.4, 5.95, Math.PI / 4], [466.4, 257.6, 5.95, Math.PI / 4], [452, 402, 5.95, Math.PI / 4 + .3], [866, 142, 5.95, Math.PI / 2], [878, 142, 5.95, Math.PI / 2],
  [66, 156, 5.7, .6], [90, 172, 5.7, 2.6], [70, 178, 5.7, -.4], [196, 142, 5.7, 2.5], [164.5, 188, 5.7, .12], [181, 175, 5.7, 1.75]];
/** is somebody on it, or on his way to it */
const TWL_taken = (L0, s) => !!s.by || L0.npcs.some(n => n.place && n.place.seat[0] === s.x && n.place.seat[1] === s.y) || L0.npcs.some(n => (n.seat || n.supper || (n.pip && n.pip.st === 'rest')) && Math.hypot(n.x - s.x, n.y - s.y) < (n.seat ? 9 : 26));
/** may h be offered a seat: he has stopped, and has not only just got up from one */
const TWL_rests = h => !(h.act && h.act.seated) && Math.hypot(h.vx, h.vy) < FLS_K.still && Math.hypot(...MOV_stick(h)) < .3 && !(game.time - h.TWL_rose < 1);
function TWL_sit(h, s) {
  if (s.by || (h.act && !h.act.free)) return; MOV.applied = true; let from = [h.x, h.y], beat = 'on', q = 0, off = null; s.by = h; if (s.solid) s.solid.solid = false; sfxAt('hnd_kneel', h, { vol: .4 });
  const up = a => { if (beat === 'off') return; beat = 'off'; q = 0; from = [h.x, h.y]; off = [s.x + Math.cos(a) * 11, s.y + Math.sin(a) * 11]; };
  return startAction(h, { name: 'TWL_sits' /* not words */, seated: s, collide: false, cancel: true, free: true, moveCancel: false, moveK: 0, quiet: true, face: s.f, rig: {}, then: null,
    rises(then) { this.then = then; up(s.f); },   // (up off it, and then: 89-feelings.js)
    update(dt) {
      this.t += dt; q += dt; h.vx = h.vy = 0; const go = MOV_stick(h), called = Math.hypot(go[0], go[1]) > .35;
      if (beat === 'on') { const k = E.ease.inOut(clamp(q / .28, 0, 1)); h.x = lerp(from[0], s.x, k); h.y = lerp(from[1], s.y, k); this.rig = k > .4 ? { seat: s.z } : {}; if (q >= .28) { beat = 'sat'; q = 0; } }
      else if (beat === 'sat') { h.x = s.x; h.y = s.y; if (this.feels && !this.feels.update(dt)) this.feels = null; this.rig = Object.assign({ seat: s.z }, this.feels ? this.dress() : null); if (called && q > .15) { const a = Math.atan2(go[1], go[0]), b = Math.abs(E.angDiff(s.f, a)) < 2 ? a : s.f; up(b); this.face = b; } }
      else { const k = clamp(q / .16, 0, 1); h.x = lerp(from[0], off[0], k); h.y = lerp(from[1], off[1], k); this.rig = {}; if (q >= .16) { const then = this.then; if (!then) return false; this.then = this.seated = null; then(); return h.act !== this; } }   // (he is on his feet: what he rose for finds him so)
      return true;
    }, end() { s.by = null; h.TWL_rose = game.time; if (beat !== 'off' && ED.L.TWL) ED.L.TWL.off.push({ h, x: s.x + Math.cos(s.f) * 11, y: s.y + Math.sin(s.f) * 11, t: .12 }); } });   // (a blow, a skill, from the seat: he is out before it as he strikes, not in the middle of its plank)
}
/** a hero who sits at Bram's table is drunk to (56-town.js SUP), and drinks with him, if his hands are at nothing else */
function TWL_drinks(h) { const a = h.act; if (!a || !a.seated || a.feels || !(h.rig instanceof E.Humanoid)) return; const A0 = new E.Action('toast', { body: h, side: -1 }); a.feels = A0; a.dress = () => TWL_words(A0); }
/** whoever has struck from a seat is a step before it, in an eighth of a second */
function TWL_stepsOut(W, dt) { for (let i = W.off.length - 1; i >= 0; i--) { const o = W.off[i], h = o.h, k = Math.min(1, dt / o.t); if (h.dodgeT > 0 || h.dead || (h.act && (h.act.seated || h.act.collide === false))) o.t = 0; else { h.x += (o.x - h.x) * k; h.y += (o.y - h.y) * k; o.t -= dt; } if (o.t <= 0) W.off.splice(i, 1); } }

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
 * C: { kind: 'home' | 'dance', h, t, on, over (it is ending: the last cheer), secs, deed, held (a panel is open over it: it waits) }; of a homecoming also stood: where each hero stands as he comes out, at: C.h's, mid: the middle of them all, had: who of
 * them has clapped Pip's hand, or let it go by. Whoever is in it has a busy of TWL_joins's; he is let go of as it ends, as he is served, or as the hero comes to his counter */
const TWL_beat = () => (A.song && A.pos ? A.pos.beat : game.time * 1.93);
/** the way Finch goes to the square and home, clear of the forge's yard */
const TWL_WAY = [[159, 206], [209, 209], [243, 226], [263, 252]];
/** whom one of the town is glad of: of a party's homecoming the hero nearest to him, else him whose it is */
const TWL_whom = (C, n) => (C.kind === 'home' && ED.heroes.length > 1 && nearestHero(n.x, n.y)) || C.h;
/** n is in it from now: fn(n, dt, rs) each step, once wait seconds are over. Spoken to he talks, and then he has part in it again. out: [the way he goes back to his work by, how fast], for one who has come out to the square. A shopkeeper of
 *  them serves whoever comes to him where he stands, and whoever comes to his shop as well for as long as he is away from it (n.post: S.post, 56-town.js); as a hero makes for it, or once it is over, he goes home, and no slower than that hero does */
function TWL_joins(C, n, fn, wait = 0, out = null) {
  if (!n || n.talking) return; if (n.busy && !n.TWL_answering) { n.supper = false; return; } const K = TOWN.kit, R = n.S.talkR || 30, way = out && out[0].slice(); let t = -wait, back = false, chat = false, lag = 0; n.TWL_answering = false; n.TWL_crowd = true; TWL_soft(n, true); n.gone = 0; n.post = (out && n.S.post) || null;
  n.busy = (n, dt, rs) => {
    const h = nearestHero(n.x, n.y) || C.h, d = Math.hypot(h.x - n.x, h.y - n.y), served = ED.L.serving === n, to = n.post ? TWL_makes(C, n) : null, looks = p => { rs.expr = 'smile'; rs.lookAt = { x: p.x, y: p.y, z: p.head || 26 }; }, arms = () => K.setIK(n, n.S.talkIK ? n.S.talkIK(n) : null, dt);
    if (n.talking && !served) { if (!chat) { chat = true; K.hush(n, true); } K.talks(n, dt, rs, UI_hero()); return; } if (chat) { chat = false; K.hush(n); }
    if (!back && (!C.on || served || to || TWL_wanted(n, C))) { back = true; n.TWL_crowd = false; n.offers = null; n.grounded = false; K.hush(n); if (!way) { if (n.S.again) { n.k = n.S.again; n.sT = undefined; } TWL_free(n); return; } }
    t += dt; n.vx = n.vy = 0; if (n.S.hover) rs.z = n.z; if (!back) { looks(TWL_whom(C, n)); if (t < 0) arms(); else fn(n, dt, rs, t); return; }
    lag = d < R - 4 ? 1.2 : lag - dt; if (served ? d < R + 8 : !to && lag > 0) { TWL_faces(n, h, dt); looks(h); arms(); return; }   // (a customer has come to him where he is: he is there for him, and a moment after he has gone; never for longer out of his reach)
    arms(); const end = to ? n.post(to) : n.home; if (TWL_walks(n, way, end, to ? TWL_race(n, way, end, to) : out[1], dt)) { n.items = n.S.items ? n.S.items() : n.items; n.k = n.S.again || 0; n.sT = undefined; TWL_free(n); }
  };
}
/** has the hero come to a shopkeeper for what he keeps: he has moved from where they were glad of him, and is by him now */
const TWL_wanted = (n, C) => !!n.S.service && n.S.service !== 'waystone' && (C.kind === 'home' ? Math.hypot(C.h.x - C.at.x, C.h.y - C.at.y) > 26 : C.idle > .3) && Math.hypot(C.h.x - n.x, C.h.y - n.y) < (n.S.talkR || 30) + (n.post ? -4 : 34);
/** the hero who makes for n's shop: he is at it, or nearer to it by TWL_K.makes than where he came out; null: none does */
function TWL_makes(C, n) { for (const h of ED.heroes) { if (!h.alive || h.dead || (h.act && h.act.arrives)) continue; const p = n.post(h), a = (C.stood && C.stood.get(h)) || C.at, d = Math.hypot(h.x - p[0], h.y - p[1]); if (d < (n.S.talkR || 30) || d < Math.hypot(a.x - p[0], a.y - p[1]) - TWL_K.makes) return h; } return null; }
/** how fast n goes to be at end, by way, as soon as h can be served there: the way he has left in the time that hero needs at a run, within reason */
function TWL_race(n, way, end, h) { let l = 0, x = n.x, y = n.y; for (const p of way.concat([end])) { l += Math.hypot(p[0] - x, p[1] - y); [x, y] = p; } return clamp(l / Math.max(.2, (Math.hypot(h.x - end[0], h.y - end[1]) - (n.S.talkR || 30)) / 90), 62, TWL_K.race); }
/** n goes by way (points, each taken off it as he is past it) to end, at sp, round its corners without a stop; true once he is there */
function TWL_walks(n, way, end, sp, dt) {
  while (way.length && Math.hypot(way[0][0] - n.x, way[0][1] - n.y) < 3 + sp * .03) way.shift(); if (!way.length) return TOWN.kit.stepTo(n, end[0], end[1], sp, dt);
  const dx = way[0][0] - n.x, dy = way[0][1] - n.y, d = Math.hypot(dx, dy) || 1; n.vx = dx / d * sp; n.vy = dy / d * sp; n.facing = E.approachAng(n.facing, Math.atan2(dy, dx), dt * 12); return false;
}
const TWL_faces = (n, h, dt) => { n.facing = E.approachAng(n.facing, angTo(n, h), dt * 8); };
/** he goes to [x, y] by way (points in their order, those behind him left out), at sp; true once he is there */
function TWL_goes(n, way, x, y, sp, dt) { const K = TOWN.kit, L = way.concat([[x, y]]); while (n.gone < L.length) { if (!K.stepTo(n, L[n.gone][0], L[n.gone][1], sp, dt)) return false; n.gone++; } return true; }
/** (x, y) pixels of the picture, to the right and down, as a step on the ground, whatever the view */
function TWL_px(x, y) { const v = game.view, R = v.screenDirToGround(1, 0), D = v.screenDirToGround(0, 1), o = v.p(0, 0, 0), kr = Math.abs(v.p(R[0], R[1], 0)[0] - o[0]) || 1, kd = Math.abs(v.p(D[0], D[1], 0)[1] - o[1]) || 1; return [R[0] * x / kr + D[0] * y / kd, R[1] * x / kr + D[1] * y / kd]; }
/** is (x, y) in the portal home, which he comes out by and goes back by: nobody stands there who waits for him or runs up to him */
const TWL_inPortal = (x, y) => !!ED.L.portal && Math.hypot(ED.L.portal.x - x, ED.L.portal.y - y) < 16;
/** its oval as view v has it (58-way-down.js DWN_oval), a box in the picture's pixels as v.p counts them: [left, top, right, bottom]; null: there is none */
const TWL_oval = v => { const q = ED.L.portal, k = v.zoom || 1; if (!q) return null; const p = v.p(q.x, q.y, 14); return [p[0] - 7 * k, p[1] - 12 * k, p[0] + 7 * k, p[1] + 12 * k]; };
/** a place by h for somebody who has come up to him: at his side on the picture, so that neither hides the other (spots: where, in its pixels, tried on his left too); open ground, nobody there, not behind the
 *  waystone, not in the portal nor before it, not on his way, and the nearest to where he is now */
const TWL_SPOTS = { pip: [[31, 5], [34, -9], [29, 15]], finch: [[60, -17], [68, 4], [52, -30], [80, -8]] };
function TWL_beside(n, h) {
  const L0 = ED.L, sp = Math.hypot(h.vx, h.vy), W = L0.waystone, v = game.view, q0 = v.p(W.x, W.y, 0), oval = TWL_oval(v), size = n.rig.o.size || 1, up = 34 * size * (v.p(0, 0, 0)[1] - v.p(0, 0, 1)[1]) * MOV_tall(v), half = 9 * size * (v.scale || 1); let best = null, bs = 1e9;
  for (const [sx, sy] of TWL_SPOTS[n.id] || TWL_SPOTS.pip) for (const side of [1, -1]) {
    const [dx, dy] = TWL_px(sx * side * (h.rig instanceof E.Humanoid ? 1 : 1.35), sy), x = h.x + dx, y = h.y + dy; if (TWL_inPortal(x, y) || !L0.map.walkable(Math.floor(x / T16), Math.floor(y / T16)) || L0.things.some(t => t.solid && t.kind !== 'npcBody' && Math.hypot(t.x - x, t.y - y) < (t.r || 0) + 5) || L0.npcs.some(q => q !== n && Math.hypot(q.x - x, q.y - y) < 15) || ED.heroes.some(q => q !== h && Math.hypot(q.x - x, q.y - y) < 17)) continue;
    const l = Math.hypot(dx, dy) || 1, p0 = v.p(x, y, 0), cost = Math.hypot(x - n.x, y - n.y) + (Math.abs(p0[0] - q0[0]) < 12 && q0[1] > p0[1] && q0[1] < p0[1] + 80 ? 200 : 0) + (oval && TWL_over([p0[0] - half, p0[1] - up, p0[0] + half, p0[1] + 2], oval) > 0 ? 200 : 0) + (L0.npcs.some(q => q !== n && q.TWL_crowd && (q.x - h.x) * dx + (q.y - h.y) * dy > 0 && Math.hypot(q.x - h.x, q.y - h.y) < 60) ? 45 : 0) + (sp > 20 ? Math.max(0, (dx * h.vx + dy * h.vy) / sp / l) * 80 : 0); if (cost < bs) { bs = cost; best = [x, y]; }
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
function TWL_draws(C) { let q = 0; return (n, dt, rs, t) => { const K = TOWN.kit; TWL_faces(n, TWL_whom(C, n), dt); K.setIK(n, n.S.talkIK(n), dt); n.z = approach(n.z, 9 + Math.sin(TWL_beat() * Math.PI) * 2.2, dt * 14); n.hov = n.z; rs.z = n.z; q -= dt; if (q <= 0 && !n.draws) { q = 1.6; n.S.draws(n, ['star', 'ring', 'moon', 'spiral'][Math.floor(t) % 4]); } }; }
/** Finch at his own place, playing it */
function TWL_strums(C) { return (n, dt, rs) => { const K = TOWN.kit, b = TWL_beat(); TWL_faces(n, TWL_whom(C, n), dt); K.setIK(n, K.lute(n, Math.sin(b * TAU * 2) * .8, 0), dt); if (K.cue(n, b % 1, .04, 'tune' + Math.floor(b))) { K.note(n, 0, true); n.rig.kick(1.3); } }; }
/** he claps on the beat, where he stands (word first: a wave, a salute) */
function TWL_claps(C, word) { let k = 0; return (n, dt, rs, t) => { const K = TOWN.kit; TWL_faces(n, TWL_whom(C, n), dt); K.setIK(n, n.S.keeps && n.S.talkIK && !(n.sign && n.sign.name === 'clapAlong') ? n.S.talkIK(n) : null, dt); if (k === 0) { k = 1; if (word) TWL_word(n, TWL_whom(C, n), word); } else if (!n.sign && !C.over) K.signs(n, 'clapAlong', { keep: '', bare: true }); else if (C.over && k === 1) { k = 2; K.signs(n, n.id === 'ilsa' ? 'applaud' : 'joy', { keep: '', bare: true }); } }; }
/** the hammer: up over his head for a greeting, and then on the iron as the ones fall */
function TWL_hammers(C) { let k = 0; return (n, dt, rs, t) => { const K = TOWN.kit; if (k === 0) { k = 1; TWL_word(n, C.h, 'hoists'); } if (n.sign) { TWL_faces(n, C.h, dt); K.setIK(n, n.S.talkIK(n), dt); return; } if (C.over) { if (k === 1) { k = 2; TWL_word(n, C.h, 'hoists'); } return; } rs.lookAt = undefined; K.iron(n, dt, rs, (TWL_beat() / 2) % 1); }; }
/** on his feet with his halberd stood by him, its butt on the ground on the ones */
function TWL_thumps(C) { let k = 0; return (n, dt, rs, t) => { const K = TOWN.kit, p = (TWL_beat() / 2) % 1; TWL_faces(n, TWL_whom(C, n), dt); K.setIK(n, n.S.talkIK(n), dt); if (k === 0) { k = 1; TWL_word(n, C.h, 'lifts'); } n.grounded = p < .7; if (t > 1.5 && !C.over && K.cue(n, p, .02, 'thump')) { TWL_say(n, 'thud', { vol: .3, pitch: 1.4 }); n.rig.kick(-1.6); } if (C.over && k === 1) { k = 2; TWL_word(n, C.h, 'dips'); } if (!C.on) n.grounded = false; }; }
/** Pip runs up to him, hops, and holds up a hand to be clapped for a while, and of a party to each in his turn; then he goes about it by himself: a jig */
function TWL_runsUp(C) {
  let st = 'run', at = null, q = 0, pal = C.h; const had = (C.had = new Set()), next = n => (C.over ? null : ED.heroes.find(p => !had.has(p) && p.alive && !p.dead && Math.hypot(p.x - n.x, p.y - n.y) < 150)) || null;
  return (n, dt, rs, t) => {
    const K = TOWN.kit, h = C.kind === 'home' ? pal : C.h, d = Math.hypot(h.x - n.x, h.y - n.y); if (!C.held) q += dt; n.z = Math.max(0, (n.z || 0) + (n.vz = (n.vz || 0) - 320 * dt) * dt); if (n.z <= 0) n.vz = 0; rs.z = n.z; K.setIK(n, null, dt); rs.lookAt = { x: h.x, y: h.y, z: h.head || 26 };
    if (st === 'run') { if (!at || Math.hypot(at[0] - h.x, at[1] - h.y) > 24 || q > .5) { q = 0; at = TWL_beside(n, h) || at || [n.x, n.y]; } rs.expr = 'shout'; if (K.stepTo(n, at[0], at[1], 96, dt)) { st = 'hop'; q = 0; n.vx = n.vy = 0; if (C.kind === 'home') { K.tells(n, 'hop', h); TWL_say(n, 'ppl_hey', { vol: .5, pitch: 1.4 }); } } return; }
    TWL_faces(n, h, dt); if (n.meets) return; if (d > 60 && C.t < C.secs) { st = 'run'; at = null; n.offers = null; K.hush(n); return; }   // (meets: a hand is on its way to his: TWL_five)
    if (st === 'hop') { if (!n.sign || q > .9) { st = C.kind === 'home' && !had.has(h) ? 'five' : 'jig'; q = 0; } }
    else if (st === 'five') {
      if (!n.sign && !had.has(h)) K.signs(n, 'fiveUp', { side: 1 }); n.offers = h2 => ({ label: '{key:interact} ' + TX('home.use.five', { name: n.S.name }), verb: TX('home.verb.five'), fn: () => { if (TWL_five(h2, n)) { had.add(h2); C.fived = true; feelNext(h2); } } });
      if (had.has(h) || C.over || q > TWL_K.five[ED.heroes.length > 1 ? 1 : 0]) { had.add(h); n.offers = null; K.hush(n); q = 0; const p = next(n); if (p) { pal = p; at = null; st = 'run'; } else st = 'jig'; }
    } else if (C.over) { if (st !== 'end') { st = 'end'; K.tells(n, 'hop', h); } } else if (!n.sign && q > .3) K.signs(n, 'jig', {});
  };
}
/* a hand held up to be clapped, on the tips of his toes */
E.gesture('fiveUp', { beats: [['up', .18], ['held', 1.2], ['down', .2]], keep: 'held', loop: true, poses: { up: { hips: [.03, 0, .02], bend: [.08, -.05, 0], handR: [.8, .1, .82], elbowR: [-.1, 1, -.5], handL: [-.25, .3, -.86], head: [0, .3], face: 'smile', ease: 'outQuad' }, held: 'up' }, sway: { held: { times: 3, hop: .035, handR: [.05, .06, .08] } } });
/** hero h claps the hand n holds up to him: the engine's high five where both have a person's body (section 36); the other two meet the hand where it is, each in his own way (act fives, below). False: there is no room for it */
function TWL_five(h, n) {
  if ((h.act && !h.act.free) || n.meets) return false; const K = TOWN.kit, W = ED.L.TWL, clap = at => { sfxAt('five', n, { vol: .9 }); const [x, y, z] = at || TWL_seen(h, [(h.x + n.x) / 2, (h.y + n.y) / 2, 26]); P.impact(x, y, z, 4, '#ffe9a0'); P.glints(x, y, z, 10, '#ffe9a0', 14); P.ring((h.x + n.x) / 2, (h.y + n.y) / 2, 3, 20, '#ffe070', .3); game.after(.12, () => sfxAt('ppl_cheer', n, { vol: .35, pitch: 1.25 })); BUS.emit('five' /* not words */, { h, n }); };
  MOV.applied = true; n.offers = null; if (!(h.rig instanceof E.Humanoid)) return TWL_fives(h, n, clap); K.hush(n, true);
  const v = game.view.screenDirToGround(1, 0), pair = E.together(h, n, 'highFive', { along: v, map: ED.L.map, on: { clap: () => clap() } }); if (!pair) { K.tells(n, 'hop', h); return true; }
  n.duo = pair; startAction(h, { name: 'TWL_five' /* not words */, collide: false, placed: true, cancel: true, moveK: 0, face: null, z: 0, rig: {},
    update(dt) { this.t += dt; h.vx = h.vy = 0; const on = pair.parted ? !pair.done : pair.update(dt), s = pair.rigState(); this.z = h.z || 0; if (s.facing !== undefined) { h.facing = s.facing; this.face = s.facing; } this.rig = TWL_words(pair, s); if (on && !pair.parted && pair.beat === 'recover') { this.free = true; pair.part(); W.pairs.push(pair); } return on; },   // (parted: he may go, by any press; it runs on for the other, and the town steps it to its end)
    end() { if (!pair.done && !pair.parted) pair.cancel(); } });
  return true;
}
/* a hand brought to one that is held up: drawn back, brought to it with a step in, on it, and let go of. A person's body has the engine's high five for it; this is how a book and a beast do it (24b-feelings.js: one row of each) */
E.gesture('fives', { beats: [['wind', .17], ['reach', .13], ['on', .1], ['home', .42]], poses: { wind: { hips: [-.05, 0, -.05], bend: [-.1, 0, -.25], handL: [-.2, .5, .6] }, reach: { hips: [.05, 0, .02], bend: [.12, 0, .25], handL: [.8, 0, .7], face: 'smile', ease: 'inQuad' }, on: 'reach' } });
FEL('fives', 1.9, { like: { pose: 'wave' }, rate: [22, 9], rank: 2.7,   // (over the row that has a hand on a point, 24a: the beast's own word on how it is laid there)
  codex(x) { const w = x < 1 ? FEL_up(x) : 1 - FEL_up((x - 1) * 1.4), r = x < 1 ? 0 : x < 2 ? FEL_up(x - 1) : x < 3 ? 1 : 1 - FEL_up((x - 3) * 1.3), b = x < 3 ? 0 : Math.sin(Math.PI * clamp((x - 3) * 1.15, 0, 1));   // (the gauntlet thrown up over its head, and down on the palm, the whole folio bowing after it; then it bobs up, its leaves flying)
    return Object.assign({ quick: 2.4, palm: [.7, -.1, .7], gripL: 0, R: [1 - 3 * r, 11 + 2 * r, 16 - 2 * r], quill: [-.5, .6, .6], gripR: 1, shut: .34 * r - .3 * b, wide: .3 * w + .6 * b, nod: -.3 * w + .35 * r - .25 * b, mask: [2.5 * r, 0, -2 * r], leaves: [3 * w + 8 * b, 2 + 8 * b, 5 * b], halo: [2 * b, 1 + 7 * b, 0], add: { tilt: [-.3 * w + .42 * r - .12 * b, 0], turn: .16 * w - .12 * r, z: 3 * w - 3 * r + 5 * b } }, r > .5 && x < 3 ? null : { L: [3 - 3 * w + 6 * b, 9 - 2 * w + 3 * b, 21 + 25 * w + 12 * b] }); },
  dan(x, t, s, rig) { const w = x < 1 ? FEL_up(x) : 1 - FEL_up((x - 1) * 1.4), r = x < 1 ? 0 : x < 2 ? FEL_up(x - 1) : x < 3 ? 1 : 1 - FEL_up((x - 3) * 1.3), b = x < 3 ? 0 : Math.sin(Math.PI * clamp((x - 3) * 1.15, 0, 1)), p = STD_told(s, 'L', rig.o.size);   // (down on its hocks to him, the blade swung up, and the flat of it stood against his palm, its edge away from him; and a bound for joy)
    return Object.assign({ armR: [1.5 - 4 * Math.max(w, r), 6 + 1.5 * r, -6 + 2 * r + 9 * b, -50 + 45 * Math.max(w, r) + 60 * b, 30 + 125 * Math.max(w, r)], jaw: .2 + .5 * r + .3 * b, nod: .1 * w - .25 * r - .3 * b, look: -.12 * r, tail: [4 * r + 5 * b, 5 * Math.sin(x * 9) * Math.max(r, b), .4], add: { z: -3 * w - 2 * r + 6 * b, tilt: [.2 * w + .1 * r - .3 * b, 0], turn: .22 * w - .16 * r, footL: [0, .6 * b, 5 * b], footR: [0, .6 * b, 5 * b] } }, p ? { L: [p[0] - 3.5, p[1] + .5, p[2] - 8, 84, 6] } : { armL: [2 - 3 * w + 2 * b, 6 + 2 * w, -4 + 9 * w + 11 * b, 20 + 50 * w + 50 * b, 40] }); } });
/** Pip keeps his hand up, and h, a book or a beast, brings his own to it: a step to his side on the picture (in a view from above two who do not stand level there would clap past each other), and the clap where Pip's palm is. Then he hops */
const TWL_REACH = { codex: 27, dan: 27, other: 24 };
function TWL_fives(h, n, clap) {
  const K = TOWN.kit, L0 = ED.L, A0 = new E.Action('fives', { body: { x: h.x, y: h.y, z: 0 } }), x0 = h.x, y0 = h.y, reach = TWL_REACH[h.character] || TWL_REACH.other, R = game.view.screenDirToGround(1, 0), l = Math.hypot(R[0], R[1]) || 1, s = (h.x - n.x) * R[0] + (h.y - n.y) * R[1] < 0 ? -1 : 1, far = Math.hypot(n.x - h.x, n.y - h.y) || 1;
  let to = [n.x + R[0] / l * reach * s, n.y + R[1] / l * reach * s]; if (Math.hypot(to[0] - x0, to[1] - y0) > 30 || !L0.map.walkable(Math.floor(to[0] / T16), Math.floor(to[1] / T16)) || L0.things.some(t => t.solid && t.kind !== 'npcBody' && Math.hypot(t.x - to[0], t.y - to[1]) < (t.r || 0) + h.r)) to = [n.x + (h.x - n.x) / far * reach, n.y + (h.y - n.y) / far * reach];   // (no room at his side: straight to him)
  const palm = () => { const p = n.rig.hand('R'); return p && isFinite(p[2]) ? [p[0], p[1], p[2]] : [n.x, n.y, 26]; }; let p = palm(), done = false; n.meets = h;
  startAction(h, { name: 'TWL_five' /* not words */, collide: false, placed: true, cancel: true, moveK: 0, face: Math.atan2(n.y - to[1], n.x - to[0]), z: 0, rig: {}, update(dt) {
    this.t += dt; h.vx = h.vy = 0; const t = this.t, on = A0.update(dt), e = E.ease.inOut(clamp((t - .04) / .22, 0, 1)); h.x = lerp(x0, to[0], e); h.y = lerp(y0, to[1], e); if (!done) p = palm();
    const k = clamp((t - .16) / .11, 0, 1) * clamp((.52 - t) / .12, 0, 1); this.rig = Object.assign(TWL_words(A0), k > 0 ? { handL: k, handLX: p[0], handLY: p[1], handLZ: p[2] } : null);
    if (t >= .3 && !done) { done = true; n.meets = null; clap(TWL_seen(n, p)); n.rig.kick(-2); K.hush(n, true); K.tells(n, 'hop', h); } this.free = t > .45; return on;
  }, end() { if (n.meets === h) n.meets = null; } }); return true;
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
BUS.on('bossDown', () => { if (ED.mode !== 'level' || ED.staged || ED.round || PTY.vs) return; const d = ED.depth; for (const h of ED.heroes) { const D = TWL_deeds(h); if (!MOV.off && !ED.demo) TRO_won(h, D, d); if (!D.b.includes(d) && !(h.best && h.best[d] !== undefined && D.old)) D.b.push(d); } }, 'global');
let TWL_from = null;   // (the last depth he was in, and its song)
/** what the town has heard of him: made whole where a save has none of it. old: a hero from before the town listened, whom it has heard all of already */
function TWL_deeds(h) { let D = h.deeds; if (!D || typeof D !== 'object' || !Array.isArray(D.b)) { D = h.deeds = { d: h.newcomer ? 0 : h.maxDepth || 1, b: [], n: 0 }; if (!h.newcomer) D.old = true; } D.b = D.b.filter(x => Number.isFinite(x)); D.d = +D.d || 0; D.n = clamp(+D.n || 0, 0, D.b.length); return D; }
/** he comes in: is there something new to be glad of? first: the first time of all; fell: he was carried home */
function TWL_welcome(L0, first, fell) {
  let deed = null, who = ED.heroes[0]; for (const h of ED.heroes) { const D = TWL_deeds(h), wards = D.b.length > D.n, deep = (h.maxDepth || 1) > D.d, k = wards ? 'warden' : deep && !fell ? 'deep' : null; if (first || wards) { D.n = D.b.length; D.d = Math.max(D.d, h.maxDepth || 1); } else if (deep && !fell) D.d = h.maxDepth; if (k === 'warden' || (k && !deed)) { deed = k; who = h; } }
  if (first) { deed = 'first' /* not words */; who = ED.heroes[0]; for (const h of ED.heroes) delete h.deeds.old; } if (!deed || !TWL_on(L0)) return null;
  const big = deed !== 'deep', W = L0.TWL, h = who, C = W.C = { kind: 'home', deed, h, t: 0, secs: big ? TWL_K.party : TWL_K.deep, on: true, over: false, big }, N = TWL_npc;
  C.song = TWL_bright(deed === 'warden' ? 'boss' : (TWL_from && TWL_from.song) || 'deep'); for (const n of L0.npcs) { n.greeted = game.time + 6; n.near = true; }   // (what each says as he comes near waits for after)
  C.stood = new Map(ED.heroes.map((q, i) => [q, TWL_stands(q, i)])); C.at = C.stood.get(h); const all = [...C.stood.values()]; C.mid = { x: all.reduce((a, p) => a + p.x, 0) / all.length, y: all.reduce((a, p) => a + p.y, 0) / all.length }; if (big) { TWL_waits(C, first ? TWL_titleBox() : null); return C; }
  TWL_joins(C, N('ilsa'), TWL_claps(C, 'presents'), .7); TWL_joins(C, N('harrow'), TWL_hammers(C), .75); TWL_joins(C, N('cobb'), TWL_claps(C, 'help'), .6); TWL_joins(C, N('pip'), TWL_runsUp(C), .3); TWL_joins(C, N('finch'), TWL_strums(C), .5); const b = N('bram'); if (b && Math.hypot(b.x - h.x, b.y - h.y) < 170) TWL_joins(C, b, TWL_thumps(C), .9);
  return C;
}
/** where the i-th hero stands once all of them are out of the portal: player 1 a step beside it, on the side he comes out at, the others at their own places round him (58-way-down.js DWN_partyOut) */
function TWL_stands(q, i) { const a = q.act, pt = a && a.pt; if (!pt) return { x: q.x, y: q.y }; if (i && Number.isFinite(q.PTY_x)) return { x: q.PTY_x, y: q.PTY_y }; const R = game.view.screenDirToGround(1, 0), k = 16 * (a.side || 1) / (Math.hypot(R[0], R[1]) || 1); return { x: pt.x + R[0] * k, y: pt.y + R[1] * k }; }
/** the town's title while a newcomer is met, over the scene and not over him: how far down it stands (0: where it always does, under the touch buttons, which would run into it at the top edge), and the part of the picture it covers */
function TWL_titleAt() { const F = UI.frame, half = E.font.width(CAPS(TX('scene.intro.title')), { scale: 2 }) / 2 + 8; return F.barB > 0 && F.barL - F.l < (game.W - F.l - F.r) / 2 + half ? 0 : 15 + UI_up(); }
function TWL_titleBox() { const F = UI.frame, half = E.font.width(CAPS(TX('scene.intro.title')), { scale: 2 }) / 2 + 8, y = F.t + (TWL_titleAt() || Math.round(Math.max(game.H * .16, HUD_under() ? HUD_under() + 72 : 0))), x = F.l + (game.W - F.l - F.r) / 2; return [x - half, y - 15 - UI_up(), x + half, y + 20]; }
/** the first time of all, and when a Warden is down: the whole town has come out and waits round the place he comes out at. Who, how far from it on the picture (right, down), after how long he does what, and his way home */
const TWL_OUT = [
  ['finch', -45, -24, 0, C => TWL_strums(C), [[[263, 252], [243, 226], [209, 209], [159, 206]], 46]], ['pip', 18, 62, .45, C => TWL_runsUp(C), null], ['harrow', -93, -17, .75, C => TWL_claps(C, 'hoists'), [[[212, 288]], 50]], ['cobb', 93, -28, .5, C => TWL_claps(C, 'help'), [[[455, 158], [469, 146], [469, 122]], 62]],
  ['ilsa', 106, 22, .6, C => TWL_claps(C, 'presents'), null], ['bram', -64, 31, .9, C => TWL_thumps(C), null], ['seren', 146, -6, 1, C => TWL_draws(C), [[], 74]]];
function TWL_waits(C, title) {
  const at = TWL_ring(C, title); for (const [id, , , wait, fn, out] of TWL_OUT) { const n = TWL_npc(id), p = at[id]; if (!n) continue; [n.x, n.y] = p; ED.L.map.collide(n); const h = [...C.stood.values()].sort((a, b) => Math.hypot(a.x - n.x, a.y - n.y) - Math.hypot(b.x - n.x, b.y - n.y))[0]; n.sT = undefined; n.facing = angTo(n, h); n.k = id === 'bram' ? TWL_backTo(n) : 0;
    n.items = (n.S.items ? n.S.items() : n.items).filter(it => it.kind !== 'tongs'); n.lanternDown = null; TWL_joins(C, n, fn(C), wait, out); if (id === 'finch') n.gone = 9; }   // (the smith has left his tongs on the anvil: they would lie over whoever stands before him)
}
/** how much of box a lies over box b, in pixels; a box: [left, top, right, bottom] */
const TWL_over = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
/** where each of them waits: at his own place on the ring (TWL_OUT), or no further from it than it takes to be seen: clear of every hero, of who has his place already, of the stone, the portal, the title, the place's name, the small map, a party's plates and a thumb's buttons, in the picture, and never so near to
 *  a hero that his prompt is up over what that hero is met with. { id: [x, y] } */
function TWL_ring(C, title) {
  const L0 = ED.L, v = game.view, V0 = SPL.on && game.viewports ? game.viewports[SPL_viewOf(C.h)] : null, W = V0 ? V0.w : game.W, high = V0 ? V0.h : game.H, o = V0 ? [0, 0] : game.cam.offset || [0, 0];   // (V0: on a split screen his own view, whose camera is his alone)
  const R = TWL_px(1, 0), D = TWL_px(0, 1), kr = 1 / (Math.hypot(R[0], R[1]) || 1), kz = (v.p(0, 0, 0)[1] - v.p(0, 0, 1)[1]) * MOV_tall(v), heroes = [...C.stood], feet = heroes.map(([, p]) => v.p(p.x, p.y, 0)), mids = i => (Math.min(...feet.map(p => p[i])) + Math.max(...feet.map(p => p[i]))) / 2;   // (kr, kz: the pixels a unit is, across and up)
  const lead = 16 * TUNE.camLead * kr, f = heroes.length > 1 && !V0 ? [mids(0), mids(1) - 8] : v.p(C.at.x + R[0] * lead, C.at.y + R[1] * lead, 8), body = (x, y, tall, wide) => { const p = v.p(x, y, 0), a = W / 2 + o[0] + p[0] - f[0], b = high / 2 + o[1] + p[1] - f[1]; return [a - wide * kr, b - tall * kz, a + wide * kr, b + 2]; };   // (on the screen, as the camera has it once they stand there: lookAfter, or a party's frame)
  const taken = heroes.map(([h, p]) => [body(p.x, p.y, (h.head || 26) + 9, h.rig instanceof E.Humanoid ? 9 : 15), 1.6]); taken.push([body(L0.waystone.x, L0.waystone.y, 62, 8), .7]); const oval = TWL_oval(v), ax = W / 2 + o[0] - f[0], ay = high / 2 + o[1] - f[1]; if (oval) taken.push([[oval[0] + ax, oval[1] + ay, oval[2] + ax, oval[3] + ay], 3]);
  if (!V0) { const F = UI.frame, M = HUD_map(W - F.l - F.r), box = (x, y, w, h) => taken.push([[F.l + x, F.t + y, F.l + x + w, F.t + y + h], 1.5]); if (title) taken.push([title, 1.5]); if (M[2]) box(...M); box(0, 0, 14 + (UI.hudLeftW || 80), 24 + 2 * UI_up()); if (F.actT > 0) taken.push([[F.actL, F.actT, F.actR, high], 1.5]); if (heroes.length > 1) box(0, PTY_platesTop({ H: high - F.t - F.b }), PTY_right() + 2, high); }
  const sees = [5, 3, W - 5, high - (V0 ? 20 : UI.frame.b + 34)], out = {};
  for (const [id, sx, sy] of TWL_OUT) {
    const n = TWL_npc(id); if (!n) continue; const size = n.rig.o.size || 1, tall = 34 * size + (n.S.hover ? 9 : 0), near = (n.S.talkR || 26) + 6, at = (px0, py0) => [C.mid.x + R[0] * px0 + D[0] * py0, C.mid.y + R[1] * px0 + D[1] * py0]; let best = null, bs = 1e9;
    for (let j = 0; j <= 28; j++) for (let i = 0; i <= 40; i++) {   // (outward from his own place, eight pixels at a time; Seren's has room for what she draws beside her)
      const dx = 8 * (i & 1 ? (i + 1) >> 1 : -(i >> 1)), dy = 8 * (j & 1 ? (j + 1) >> 1 : -(j >> 1)), far = .8 * Math.hypot(dx, dy); if (far >= bs) continue; const [x, y] = at(sx + dx, sy + dy); if (TWL_inPortal(x, y) || heroes.some(([, p]) => Math.hypot(p.x - x, p.y - y) < near)) continue;
      const b = body(x, y, tall, 9 * size); if (n.S.draws) b[2] += 15 * kr; let cost = far + .3 * ((b[2] - b[0]) * (b[3] - b[1]) - TWL_over(b, sees)); for (const [q, w] of taken) if (cost < bs) cost += TWL_over(b, q) * w / 4;
      if (cost >= bs || !L0.map.walkable(Math.floor(x / T16), Math.floor(y / T16)) || L0.things.some(t => t.solid && t.kind !== 'npcBody' && Math.hypot(t.x - x, t.y - y) < (t.r || 0) + 6)) continue; bs = cost; best = [x, y, b];
    }
    if (!best) { const p = at(sx, sy); best = [p[0], p[1], body(p[0], p[1], tall, 9 * size)]; } taken.push([best[2], 1]); out[id] = [best[0], best[1]];
  }
  return out;
}
/** which step of his round Bram takes up again: the way to the point of it nearest to where he is */
function TWL_backTo(n) { let best = 0, bd = 1e9; n.S.steps.forEach((s, i) => { if (!Array.isArray(s.go)) return; const d = Math.hypot(s.go[0] - n.x, s.go[1] - n.y); if (d < bd) { bd = d; best = i; } }); return best; }
/** each step of it */
function TWL_homeStep(L0, C, dt) {
  const h = C.h, t = C.t, at = s => t - dt < s && t >= s; if (at(.35)) sfxAt('ppl_cheer', h, { vol: C.big ? .8 : .4 }); if (at(.7)) TWL_tune(L0, C.song, C);
  if (C.big) { TOWN.kit.glad(clamp(t / 1.2, 0, 1) * clamp((C.secs + 2 - t) / 2, 0, 1)); const sky = [1.9, 2.9, 3.9, 5.4, 6.4, 7.4, 9.4, 10.2, 11, 12.2, 12.7, 13.2]; sky.forEach((s, i) => { if (at(s)) TWL_skyward(L0, C.mid, i); }); }
  if (A.song && A.pos && !C.over && t > 2) { const b = Math.floor(A.pos.beat); if (b !== C.clapB) { C.clapB = b; if (b % 2) sfxAt('ppl_claps', h, { vol: C.big ? .3 : .16 }); } }
}
/** where a picture H high to either side of its middle stands whole over C0: [how far to the side, how high], as they were asked for, or as much nearer as keeps it in the picture and off the small map */
function TWL_unhidden(C0, u, v, up, H, side) {
  if (SPL.on) return [side * .7, up]; const F = UI.frame, M = HUD_map(game.W - F.l - F.r), at = (q, w) => game.r.w(C0.x + u[0] * q + v[0] * w, C0.y + u[1] * q + v[1] * w, v[2] * w), [a, b0] = at(side, up), k = Math.abs(at(side + 40, up)[0] - a) / 40 || 1, kv = Math.abs(at(side, up + 40)[1] - b0) / 40 || 1;
  const low = Math.max(0, F.t + 3 + H * kv - b0), b = b0 + low, h = H * k + 3, right = M[2] && b - H * kv < F.t + M[1] + M[3] ? F.l + M[0] - 3 : game.W - F.r - 3; return [side + (Math.min(0, right - h - a) + Math.max(0, F.l + 3 + h - a)) / k, up - low / kv];
}
/* Seren writes on the sky: one of her pictures, large, over the square, at once and in the colours of the lamps; it stands a moment, and comes down in sparks */
const TWL_INK = ['#ffd36a', '#c890ff', '#6ad8f0', '#ff9a6a', '#9af0a0', '#ffe9a0'];
function TWL_skyward(L0, C0, i) {   // (C0: the place it is over)
  const s = game.view.screenDirToGround(1, 0), l = Math.hypot(s[0], s[1]) || 1, u = [s[0] / l, s[1] / l], H = 14 + (i % 3) * 2, v = TOWN.kit.upright(), [side, up] = TWL_unhidden(C0, u, v, 57 + (i * 7 % 3) * 9, H, [84, -52, 108, -78, 60, -26][i % 6]), D = { id: ['star', 'ring', 'spiral', 'star', 'moon', 'star'][i % 6], t: 0, h: H, secs: .34, stands: .5, goes: .7, c: TWL_INK[(i * 5) % 6], r: [u[0] * H, u[1] * H], v, at: [C0.x + u[0] * side + v[0] * up, C0.y + u[1] * side + v[1] * up, v[2] * up] };
  L0.TWL.sky.push(D); A.sfx([{ wave: 'sine', freq: 300 + i % 3 * 60, to: 1100, dur: .28, vol: .05 }, { wave: 'triangle', freq: 1320, arp: [0, 7, 12, 19], step: .05, dur: .5, vol: .06, delay: .3 }], { vary: .05 }); game.after(.36, () => { if (ED.L === L0) P.glints(D.at[0], D.at[1], D.at[2], 16, D.c, 26); });
}

/* ---------- 7. two who meet, and the one thing all of it hangs on ---------- */
/** Pip, laughing, and Ilsa at her post: she goes down on a knee to him and they clap hands */
function TWL_meet(W, a, b, name, o) { const pair = E.together(a, b, name, Object.assign({ along: game.view.screenDirToGround(1, 0), map: ED.L.map }, o)); if (!pair) return false; for (const n of [a, b]) { TOWN.kit.hush(n, true); n.duo = pair; } W.pairs.push(pair); return true; }
function TWL_step(L0, dt) {
  const W = L0.TWL, C = W.C, shut = UI.modal || talk.open; W.t += dt; if (W.t > .6 && W.t < 6 && Math.floor(W.t * 4) !== Math.floor((W.t - dt) * 4)) musicReady('lute');
  for (const D of W.sky) { D.t += dt; if (D.t > D.secs + D.stands && Math.random() < dt * 40) TOWN.kit.falls(D); } if (W.sky.length && W.sky[0].t > W.sky[0].secs + W.sky[0].stands + W.sky[0].goes) W.sky.shift();
  for (let i = W.pairs.length - 1; i >= 0; i--) if (!W.pairs[i].update(dt)) W.pairs.splice(i, 1); TWL_stepsOut(W, dt);
  if (C) C.held = !!(shut && C.on && C.big && !(L0.serving && L0.serving.S.service !== 'waystone'));   // (the whole town's welcome waits behind whatever he opens over it that is no shop)
  if (shut) { for (const h of ED.heroes) if (h.act && h.act.name === 'TWL_five') endAction(h); if (C && C.held) return; if (C && C.on) { C.on = false; TOWN.kit.glad(0); } if (W.tune) TWL_hushed(L0); return; }
  if (C && C.tells && (!C.on || (C.t > 4.5 && Math.hypot(C.h.x - C.at.x, C.h.y - C.at.y) > 46))) { C.tells(); C.tells = null; }   // (what a newcomer is told, 90-scenes.js: as he goes his way, or once the welcome is over: not over their faces, nor over the sign on his head, which speaks of the same key)
  for (const s of W.seats) { if (s.by && !(s.by.act && s.by.act.seated === s) && !(s.by.act && s.by.act.name === 'TWL_sits')) s.by = null; s.use.r = TWL_taken(L0, s) ? 0 : 15; if (s.solid && !s.solid.solid && !s.by && !ED.heroes.some(h => Math.hypot(h.x - s.solid.x, h.y - s.solid.y) < s.solid.r + h.r)) s.solid.solid = !W.seats.some(q => q.solid === s.solid && q.by); }
  const dancer = ED.heroes.find(TWL_dancing); for (const h of ED.heroes) if (h.act && h.act.feels && !h.act.seated) { h.act.slots = !!(C && C.on && TWL_dancing(h)); h.act.free = !h.act.slots; }   // (on the floor his presses are stamps: 20-hero.js, slots)
 
  if (C && C.on) {
    C.t += dt; if (dancer) { C.h = dancer; C.idle = 0; for (const h of ED.heroes) if (TWL_dancing(h)) TWL_stamps(L0, C, h); } else C.idle = (C.idle || 0) + dt;
    if (C.kind === 'home') TWL_homeStep(L0, C, dt); const done = C.kind === 'home' ? C.t > C.secs && !dancer && C.idle > 1 : C.idle > 1.1, off = Math.hypot(C.h.x - (C.x0 === undefined ? (C.x0 = C.h.x) : C.x0), C.h.y - (C.y0 === undefined ? (C.y0 = C.h.y) : C.y0)) > 330;
    if ((done || off) && !C.over) { C.over = true; C.end = C.t; if (!off) { sfxAt('ppl_cheer', C.h, { vol: C.big || C.kind === 'dance' ? .7 : .35 }); TWL_hushed(L0); } } if (C.over && C.t - C.end > (off ? 0 : 1.9)) { C.on = false; TOWN.kit.glad(0); if (W.tune) TWL_hushed(L0); }
  } else if (dancer && dancer.act.t > .45 && !(TWL_npc('finch') || { talking: true }).talking) { const f = TWL_npc('finch'); if (f.supper) f.supper = false; else if (!f.busy || f.TWL_answering) TWL_floor(L0, dancer); }
  else if (!W.pairs.length) { const p = TWL_npc('pip'), i = TWL_npc('ilsa'); if (p && i && (W.met += dt) > 26 && p.pip && p.pip.st === 'laugh' && !p.busy && !i.busy && !p.talking && !i.talking && !(i.greetT > 0) && i.items.length && Math.hypot(p.x - i.x, p.y - i.y) < 84) { W.met = 0; TWL_meet(W, i, p, 'highFive', { on: { clap: () => { sfxAt('five', p, { vol: .7 }); P.glints((p.x + i.x) / 2, (p.y + i.y) / 2, TWL_seen(p, [p.x, p.y, 24])[2], 7, '#ffe9a0', 10); } } }); } }
}
/** what of it a town is built with */
function TWL_lay(L0) {
  const seats = TWL_SEATS.map(([x, y, z, f]) => ({ x, y, z, f, by: null })), W = L0.TWL = { t: 0, C: null, tune: null, sky: [], pairs: [], off: [], met: 0, seats }; musicPart('lute', false); TOWN.kit.glad(0);
  for (const s of seats) { s.solid = L0.things.find(t => (t.kind === 'bench' || t.kind === 'stool') && t.solid && Math.hypot(t.x - s.x, t.y - s.y) < 9) || null; L0.uses.push(s.use = { x: s.x, y: s.y, r: 15, label: '{key:interact} ' + TX('home.use.sit'), verb: TX('home.verb.sit'), can: TWL_rests, use: h => TWL_sit(h, s) }); }
  addThing(L0, { kind: 'TWL_life' /* not words */, x: 0, y: 0, r: 0, keep: true, lives: true, update(dt) { TWL_step(L0, dt); }, draw(r) { for (const D of W.sky) TOWN.kit.picture(D, r); } });
}
{ const base = TOWN.build; TOWN.build = (o = {}) => { const L0 = base(o); if (!MOV.off) TWL_lay(L0); return L0; }; }
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edTown = { K: TWL_K, SEATS: TWL_SEATS, bright: TWL_bright, welcome: TWL_welcome, deeds: TWL_deeds, answer: TWL_answer, five: TWL_five, sit: TWL_sit, npc: TWL_npc, dancing: TWL_dancing, from: v => { TWL_from = v; }, talkTo: n => talkTo(n), map: () => HUD_map(game.W - UI.frame.l - UI.frame.r) };
