/* =============================================================================
 * WHAT A HERO SAYS WITH HIS HANDS  a wave, a cheer, a dance, a seat on the ground: seen by the town, that answers him (56b-town-life.js), by his friends on this screen and on every other, and by whoever runs beside him in a race
 *   feel(h, id)     he shows it now: one of FLS_WHEEL's ('dance': the next of them each time), or any gesture his body has (24b-feelings.js FEL_can). True where he does. It is only seen: a blow, a roll, a skill or (from one that
 *                   goes on, a dance, a seat) the stick has him out of it at once, and most of them he makes on the move. On a seat (56b) he makes it sitting. BUS 'feel' { h, id }: he has begun one (id: the word of the wheel; a dance's
 *                   own name). A person makes the yes, the no and the come here with all of him (FLS_BIG), and what one hand says with his left: the other has the blade
 *   the wheel       THE USE BUTTON HELD WITH NOTHING TO USE opens it (docs/CONTROLS.md): standing, out of a fight, no prompt over him and none the moment before, for FLS_K.after seconds; it is a fresh press or none, so a press that
 *                   was made for anything else never does (but for what is offered whenever nothing else is: FLS_K.low). Let go on a picture and he makes it; let go on none and nothing is done. The mouse, or the right stick, or for who has neither (half a keyboard) the way he walks says which:
 *                   his legs stand still for it (h.picks), and the way he has it pushed then is the wheel's till he lets go of it, so that it ends no dance it has just begun;
 *                   the picture at its foot turns it to its other page. A foe that knows of him shuts it, and so do a panel, a blow, a roll. Every player on this screen has his own, round his own hero
 *   by touch        the use button says what it does, and does that and nothing else, tapped or held: the wheel is the bar's EMOTE's alone, a button with a press of its own (touchFeels, 61-controls.js), and stays for a tap. It is there in the town
 *                   and in company while there is nothing to use, or no more than what is offered whenever nothing else is (feelLow), and has him out of that if he is at it
 *   in company      (a party, a split, a shared world, a race) the wheel's own picture stands over whoever shows one, for a second and a bit: across the screen, turned any way, a friend's yes is seen (FLS_says)
 *   how it is found nobody is told of it by a text: while the town cheers him (a homecoming, 56b), or a friend has just shown him something, and he stands there with nothing to use, his key stands over him, goes down, fills, and a hand
 *                   waves beside it (FLS_sign; by touch the bar's button is lit). Never again once he has opened it (h.tips, 'feel': kept with the tips he has had)
 *   point           goes where he aims, and leaves a mark there for a while, that everybody sees: come here, look there
 *   on other copies the words of his state (act, actN) travel by themselves (98-hub.js hubFrame, 98-net.js); a player of another device says what he began by name (netFile: did.feel), and the host has it, one of FLS_KNOWN, from there
 * An autopilot has no wheel. Off with the moves (?moves=off). Private names start with FLS_; its words are lines (89-feelings.lines.json: feel.*).
 * ============================================================================= */
/** after: how long the button is held; still: how fast he may go; near: how far a seat takes him who sits down (56b); since: how long ago the last prompt over him must have gone: a press just after it was meant for that;
 *  low: a use of that rank or under (17-hands.js) is no matter of the moment, only what is there whenever nothing else is (a hound that has sat down at his heel): a tap is its own, and held on, the press is the wheel's (by touch all of it
 *  is the use's); way: how long the way he picked by does not have him walk while he still holds it; over: how long a picture stands over whoever shows it in company */
const FLS_K = { after: .3, still: 34, near: 26, since: .5, low: -5, way: .4, over: 1.35 };
/** the wheel, its first picture up and the others clockwise: two pages, each with the way to the other at its foot */
const FLS_WHEEL = [['wave', 'joy', 'beckon', 'dance', 'more', 'sit', 'bow', 'laugh'], ['nod', 'point', 'applaud', 'anger', 'more', 'grief', 'shrug', 'no']];
/* What a person's body makes of a word of which the engine's own gesture is lost at this size (a hand by the ear, a head nodded or shaken, a hand drawn in at the waist): a wave with the arm up at its full length, over from side to side; a yes with
 * all of him, twice; a no with both arms, crossed and flung wide, twice, the blade at his hip meanwhile; and come here, an arm thrown out to whoever is meant and drawn back over his shoulder, twice (Cobb calls so too: 56-town.js) */
E.gesture('hails', { beats: [['up', .18], ['over', .16], ['back', .16], ['again', .16], ['last', .16], ['down', .24]], poses: { up: { hips: [0, 0, .02], bend: [-.06, .12, 0], hand: [.12, .78, .8], elbow: [-.2, 1, -.1], head: [0, .2], face: 'smile', ease: 'outQuad' }, over: { hips: [0, 0, .02], bend: [-.06, -.1, 0], hand: [.12, -.08, 1.14], elbow: [-.2, 1, .1], head: [0, .2], face: 'smile', ease: 'inOutQuad' }, back: 'up', again: 'over', last: 'up' } });
E.gesture('agrees', { beats: [['down', .19], ['up', .2], ['again', .18], ['home', .28]], poses: { down: { hips: [-.07, 0, -.08], bend: [.46, 0, 0], head: [0, -.42], face: 'smile', ease: 'outQuad' }, up: { hips: [0, 0, .01], bend: [-.08, 0, 0], head: [0, .2], face: 'smile' }, again: { hips: [-.06, 0, -.07], bend: [.4, 0, 0], head: [0, -.4], face: 'smile', ease: 'outQuad' } } });
E.gesture('refuses', { beats: [['cross', .19], ['out', .15], ['again', .17], ['wide', .15], ['held', .2], ['down', .24]], stow: true, poses: { cross: { hips: [.03, 0, -.07], bend: [.2, 0, 0], hands: [.55, -.4, .12], elbows: [.3, 1, -.2], head: [.55, -.15], face: 'angry', ease: 'inOutQuad' }, out: { hips: [-.01, 0, .01], bend: [-.03, 0, 0], hands: [.3, .92, .12], elbows: [-.3, .6, -.6], head: [-.55, .05], face: 'angry', ease: 'outQuad' }, again: 'cross', wide: 'out', held: 'out' } });
E.gesture('comes', { beats: [['out', .19], ['in', .2], ['again', .18], ['home', .2], ['held', .1], ['down', .24]], poses: { out: { hips: [.06, 0, -.02], bend: [.2, 0, .3], hand: [.92, .42, .3], elbow: [-.1, 1, -.3], head: [0, .12], face: 'shout', ease: 'outQuad' }, in: { hips: [-.07, 0, -.01], bend: [-.2, 0, -.35], hand: [-.15, .42, .82], elbow: [.2, 1, .1], head: [0, .12], face: 'smile', ease: 'inOutQuad' }, again: 'out', home: 'in', held: 'in' } });
const FLS_BIG = { wave: 'hails', nod: 'agrees', no: 'refuses', beckon: 'comes' };
const FLS_DANCES = ['groove', 'jig', 'whirl', 'hopak'], FLS_KNOWN = Object.fromEntries([...new Set(FLS_WHEEL.flat().concat(FLS_DANCES, 'sitDown', Object.values(FLS_BIG)))].filter(id => id !== 'more').map(id => [id, true]));
/** the wheel's word for a gesture, and its picture's: of a dance 'dance' */
const FLS_word = g => Object.keys(FLS_BIG).find(w => FLS_BIG[w] === g) || g, FLS_pic = g => (FLS_DANCES.includes(g) ? 'dance' : g === 'sitDown' ? 'sit' : FLS_word(g));
/** what lets a gesture go: the stick (true) from one that goes on where he stands; the others he makes as he walks */
const FLS_stays = id => FLS_DANCES.includes(id) || ['sitDown', 'grief', 'bow'].includes(id);
/** the gesture that is shown for a word of the wheel, or null: his body has none */
function FLS_what(h, id) {
  if (id === 'dance') { const L0 = FLS_DANCES.filter(d => FEL_can(d, h.rig)); return L0.length ? L0[(h.FLS_n = (h.FLS_n === undefined ? -1 : h.FLS_n) + 1) % L0.length] : null; } const g = id === 'sit' ? 'sitDown' : (h.rig instanceof E.Humanoid && FLS_BIG[id]) || id; return E.ACTIONS[g] && FEL_can(g, h.rig) ? g : null;
}
/** what the engine's action says of his body (section 11c), but where that is */
const FLS_words = A0 => { const o = Object.assign({}, A0.rigState()); if (A0.shown) o.shown = 1; for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'facing']) delete o[k]; return o; };
A.define('fls_flutter', [0, .05, .1, .15].map(q => ({ wave: 'noise', freq: 1400, to: 700, dur: .045, vol: .1 - q * .3, delay: q, q: 1 })));
/** what is heard of it, by the beat: a person's, the book's, the beast's: [sound, how loud, how high] (nobody's voice: they have none; Dan has his roar, small) */
const FLS_HEARD = {
  joy: { leap: [null, ['fls_flutter', .9], ['roar', .2, 1.9]], land: [['stomp', .2, 1.3], null, ['stomp', .35]] }, laugh: { ha: [null, ['fls_flutter', .7, .9], ['roar', .1, 2.4]] },
  applaud: { claps: [['hnd_clap', .6], ['fls_flutter', .6, 1.3], ['stomp', .3, 1.1]] }, anger: { slam: [['thud', .35, 1.2], ['thud', .4, 1.6], ['roar', .3, 1.4]], down: [['thud', .35, 1.1], ['thud', .3, 1.5], ['stomp', .4]] }
};
function FLS_hears(h, name) { const R = FLS_HEARD[name], k = h.character === 'codex' ? 1 : h.character === 'dan' ? 2 : 0; return R ? Object.fromEntries(Object.keys(R).map(b => [b, () => { const s = R[b][k]; if (s) sfxAt(s[0], h, { vol: s[1], pitch: s[2] || 1 }); }])) : null; }
function feel(h, id, o = {}) {
  const a = h.act, seated = a && a.seated; if (MOV.off || !h.alive || h.dead || h.dodgeT > 0 || h.hurtT > 0 || (a && !seated && !a.feels && !a.free && a.cancel === false)) return false;
  if (id === 'sit' && !seated && ED.L && ED.L.TWL) { const s = ED.L.TWL.seats.filter(q => !TWL_taken(ED.L, q)).map(q => [Math.hypot(q.x - h.x, q.y - h.y), q]).sort((p, q) => p[0] - q[0])[0]; if (s && s[0] < FLS_K.near) return !!TWL_sit(h, s[1]); }
  const name = FLS_what(h, id); if (!name || (seated && name === 'sitDown')) return false; MOV.applied = true;
  if (seated && (!(h.rig instanceof E.Humanoid) || FLS_DANCES.includes(name))) { a.rises(() => feel(h, name)); return true; }   // (what wants his legs, and a body that sits with all of it: up first)
  const A0 = Object.assign(new E.Action(name, { body: h, side: -1, on: FLS_hears(h, name) }), { shown: true }), at = name === 'point' ? FLS_spot(h) : null, dress = () => (at ? Object.assign(FLS_words(A0), { lookAt: { x: at[0], y: at[1], z: 10 } }) : FLS_words(A0)), stays = FLS_stays(name);
  if (seated) { if (a.feels) a.feels.cancel(); a.feels = A0; a.dress = dress; }
  else startAction(h, { name: 'FLS_feels' /* not words */, feels: A0, cancel: true, frail: true, free: true, moveCancel: stays, moveK: 1, face: at ? Math.atan2(at[1] - h.y, at[0] - h.x) : stays ? FLS_front(h.facing) : null, rig: dress(), update(dt) { this.t += dt; if (stays && this.slots && Math.hypot(...MOV_stick(h)) > .3) return false; const on = A0.update(dt); if (on) this.rig = dress(); return on; }, end() { if (!A0.done) A0.cancel(); } });
  if (at) { const make = () => FLS_mark(h, at[0], at[1], heroSeat(h) || (PTY.all || ED.heroes).length > 1 ? seatColor(h) : '#ffe9a0'); if (ED.net === 'host') asWorld(make); else make(); } if (ED.net === 'client' && h === netOwn() && !o.told) netDid('feel', h, h.aim, [name, at ? at[0] : 0, at ? at[1] : 0]);
  BUS.emit('feel', { h, id: FLS_word(name) }); return true;
}
/** the way he faces as he dances or sits: his own, but never with his back to whoever looks on */
function FLS_front(a) { const v = game.view, f = Math.atan2(v.fy, v.fx), d = E.angDiff(f, a); return Math.hypot(v.fx, v.fy) < .01 ? a : f + clamp(d, -1.1, 1.1); }
/** where he points: at what he aims at, no nearer than a few steps and no further than a screen's half */
function FLS_spot(h) { if (h.FLS_at) return h.FLS_at; const inp = heroInput(h), g = inp && inp.aimAt, d = g ? Math.hypot(g[0] - h.x, g[1] - h.y) : h.tx !== undefined && Number.isFinite(h.tx) ? Math.hypot(h.tx - h.x, h.ty - h.y) : 0, a = h.aim, r = clamp(d || 70, 30, 150); return [h.x + Math.cos(a) * r, h.y + Math.sin(a) * r]; }
/** the mark he leaves there: a ring that closes in, twice, and a small light over it. A maker (98-net.js): the host's tells every copy, and his own shows it as he points */
function FLS_mark(h, x, y, c) {
  if (!h || (ED.net === 'client' && NET_making && h === netOwn())) return;
  sfxAt('chime', { x, y }, { vol: .4, pitch: 1.3 }); FX.visual(2.6, (r, u) => {
    const t = u * 2.6, k = Math.min(1, t / .12) * clamp((2.6 - t) / .5, 0, 1), q = (t / 1.1) % 1; r.decal(() => { r.groundRing(x, y, 5, c, .9 * k); if (t < 2.2) r.groundRing(x, y, 5 + 15 * (1 - E.ease.outQuad(q)), c, .7 * k * q); }, { emissive: .8 });
    r.queue(x, y, 0, g => { const z = 17 + 3 * Math.abs(Math.sin(t * 5)), [a, b] = r.w(x, y, z), s = Math.max(1, Math.round(r.view.zoom || 1)); px.blend(g, k, 'normal', () => { px.poly(g, [[a - 4 * s, b - 4 * s], [a + 4 * s, b - 4 * s], [a, b + 3 * s]], '#1a1024'); px.poly(g, [[a - 3 * s, b - 3.4 * s], [a + 3 * s, b - 3.4 * s], [a, b + 1.6 * s]], c); }); }, { emissive: true, bias: 4 }); L.add(x, y, 10, 44, .6 * k, { color: c });
  });
}

/* ---------- the wheel ---------- */
/** is use u one of the low ones (FLS_K.low); feelLow: is that all h is offered now (the bar's button asks: 61-controls.js) */
const FLS_low = u => !!u && u.rank <= FLS_K.low, feelLow = h => FLS_low(useOf(h));
/** is he at the use this press began, one of the low ones */
const FLS_over = (h, u) => !!u && !!h.act && h.act.atUse === u;
/** may h have it now (over: the low use this press has begun, which gives way to it) */
const FLS_may = (h, over) => !MOV.off && h.alive && !h.dead && h.dodgeT <= 0 && !(h.hurtT > 0) && !uiBusy(h) && !(talk.open && !heroSeat(h)) && (!h.act || h.act.free || !!h.act.feels || !!h.act.seated || FLS_over(h, over)) && !HND_slip(h) && !inFight(h);
/** how many times its pictures are drawn on h's wheel: by touch an entry is a thumb's size, and its picture fills it (its ring says how large that is) */
function FLS_times(h) { const W = h && h.FLS && h.FLS.wheel; if (!W) return 1; const a = W.entryAt(0), b = W.entryAt(4), rd = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2 * Math.sin(Math.PI / 8) - 2; return Math.max(1, Math.floor((2 * rd - 8) / 11)); }
/** the gestures' pictures, nine pixels square: on the wheel, over whoever shows one, and on the playground's own wheels (93-playground.js takes them from here: the play file's home goes without that part). o skin, c cloth, s a spark or a sound, b a tear */
const FLS_ART = Object.fromEntries(Object.entries({
  wave: ['....o..c.', '....o.c..', '...ccc...', '..c.c....', '..c.c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  point: ['....o....', '....o....', '...cccccc', '..c.c....', '..c.c....', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  shrug: ['....o....', '....o....', '..ccccc..', '.c..c..c.', 'c...c...c', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  no: ['.c.ooo.c.', 'c..ooo..c', '.c.ooo.c.', '....c....', '..ccccc..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  nod: ['...ooo...', '...ooo...', '....o....', '...ccc...', '..c.c.c..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  beckon: ['....o....', '....o....', '...ccc...', '..c.c.ccc', '..c.c...c', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  bowing: ['.........', '.oo......', '.oocc....', '...ccc...', '...c.c...', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  joy: ['c...o...c', '.c..o..c.', '..ccccc..', '....c....', '....c....', '..cc.cc..', '.........', '.........', '..sssss..'],
  laugh: ['s...o...s', '.s..o..s.', '..ccccc..', '.c.ccc.c.', '..cc.cc..', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  applaud: ['.s..c..s.', '...c.c...', '..c.o.c..', '..c.o.c..', '...ccc...', '....c....', '...c.c...', '...c.c...', '..cc.cc..'],
  anger: ['s...o...s', '.s..o..s.', '..ccccc..', '.c..c..c.', 'c...c...c', '....c....', '...c.c...', '..c...c..', '.cc...cc.'],
  grief: ['.........', '...oo....', '...oocc..', '..ccc.b..', '..c.c....', '....c.b..', '...c.c...', '...c.c...', '..cc.cc..'],
  sitDown: ['.........', '.........', '....o....', '....o....', '..ccccc..', '.c..c..c.', '.c..c..c.', '..ccccc..', '.ccc.ccc.'],
  jig: ['...o...c.', '...o..c..', '.ccccc...', 'c..c.....', '.c.c.....', '...ccc...', '..c...c..', '..c..c...', '.cc......']
}).map(([id, rows]) => [id, E.sprite(rows, { o: '#e8b890', c: '#e8e0f8', s: '#ffd36a', b: '#7ac0f0' })]));
const FLS_art = (id, h) => { const S = FLS_ART[{ dance: 'jig', sit: 'sitDown', bow: 'bowing' }[id] || id]; return S ? (g, x, y) => { const k = FLS_times(h); if (k < 2) return px.sprite(g, S, x - 4, y - 4); g.save(); g.translate(Math.round(x - 4.5 * k), Math.round(y - 4.5 * k)); g.scale(k, k); px.sprite(g, S, 0, 0); g.restore(); } : null; };
const FLS_dots = h => (g, x, y, lit) => { const s = FLS_times(h); for (const k of [-3, 0, 3]) px.rect(g, x + k * s - .5 * s, y - .5 * s, 2 * s, 2 * s, lit ? '#2a1a10' : '#e8e0f8'); };
function FLS_items(h, page) { return FLS_WHEEL[page].map(id => ({ id, label: CAPS(TX('feel.' + id)), icon: id === 'more' ? FLS_dots(h) : FLS_art(id, h), disabled: id !== 'more' && !FEL_can({ dance: 'groove', sit: 'sitDown' }[id] || id, h.rig) })); }
/** h's own: { wheel, page, armed: this press may open it, by: 'hold' | 'tap' } */
function FLS_of(h) {
  const K = heroKeys(h); if (h.FLS && h.FLS.input === K && h.FLS.rig === h.rig) return h.FLS;
  return (h.FLS = { input: K, rig: h.rig, page: 0, armed: false, by: null, dwell: 0, was: 0, way: 0, dir: null, at: game.time, wheel: new E.Wheel(game, FLS_items(h, 0), { input: K, radius: 34, pick: '#ffd36a', bg: '#1c1830', border: '#8a7aa8', sound: false, title: '' }) });
}
function FLS_turn(h, F, page) { F.page = page; F.wheel.items = FLS_items(h, page); F.wheel.i = -1; F.dwell = 0; F.turned = true; sfx('select', { vol: .5 }); }
/** it opens, by a hold (it goes as the button does) or a tap (it stays); over: the low use he was at, which is over then */
function FLS_opens(h, F, by, over) {
  if (FLS_over(h, over)) endAction(h); F.armed = false; F.page = 0; F.wheel.items = FLS_items(h, 0); F.by = by; F.was = -1; F.dwell = 0; F.calls = 0; F.wheel.show(-1); if (!FLS_knows(h)) (h.tips = h.tips || []).push('feel'); sfx('select', { vol: .5 });
}
/** each step before anybody moves (90-scenes.js worldStep), for every hero a player here has in hand: is the use button held for it (by touch: has the bar's own been pressed), and what is picked */
function FLS_step(dt) {
  const bar = touchFeels(); for (const h of ED.heroes) h.picks = false; if (!['town', 'level', 'proving'].includes(ED.mode)) return;
  for (const h of ED.heroes) {
    const K = heroKeys(h); if (!K || h.net || h.bot) continue; const F = FLS_of(h), W = F.wheel, down = K.down('interact'), touch = K.lastDevice === 'touch', gap = game.time - F.at > .1, m = K.move(), l = Math.hypot(m[0], m[1]); F.at = game.time;
    if (W.open && gap) { W.hide(); F.armed = false; }   // (a panel has been open over it)
    if (F.way > 0) { const a = h.act; if (l < .3 || m[0] * F.dir[0] + m[1] * F.dir[1] < .7 * l || h.hurtT > 0 || inFight(h)) F.way = 0; else if (!(a && (a.seated || (a.feels && FLS_stays(a.feels.name))))) F.way -= dt; h.picks = F.way > 0; }   // (what he picked by is still pushed, F.dir: it was for the wheel, not for his legs; pushed another way, or with a foe on him, it is for them)
    const u = useOf(h), low = FLS_low(u), said = (!!promptOf(h) || !!u) && !low; if (said) F.said = game.time; F.calls = FLS_calls(h, F, said) ? (F.calls || 0) + dt : 0;   // (said: there is something to use, whether a line says so or not: a light in his hand has none after a while. low: that is there whenever nothing else is)
    if (W.open) {
      if (!FLS_may(h)) { W.hide(); F.armed = false; continue; }
      if (!heroSeat(h) && K.lastDevice !== 'gamepad') for (const a of touch ? ['click'] : ['s0', 's1', 'click']) if (K.map[a]) K.suppress(a);   // (a click on a picture is no blow; whoever has no mouse strikes at once, and that shuts it)
      if (!touch && !K.padAim && !FLS_points(h, K)) { h.picks = true; if (l > .5) W.i = Math.round((Math.atan2(m[1], m[0]) + Math.PI / 2) / (Math.PI / 4) + 8) % 8; }
      const lit = W.i, on = lit >= 0 && W.items[lit].id === 'more', got = W.update(); if (W.i !== F.was) { F.was = W.i; F.dwell = 0; F.turned = false; if (W.i >= 0) sfx('select', { vol: .35 }); }
      if (got) { if (got.id === 'more') { W.show(-1); FLS_turn(h, F, 1 - F.page); } else FLS_picked(h, F, got.id); continue; }
      if (on && !touch) { if (!F.turned && (F.dwell += dt) > .22) FLS_turn(h, F, 1 - F.page); }   // (rested on: the other page)
      if (F.by === 'hold' && !down) { const it = W.items[W.i]; W.hide(); if (h.picks && l > .3) { F.way = FLS_K.way; F.dir = [m[0] / l, m[1] / l]; } if (it && !it.disabled && it.id !== 'more') FLS_picked(h, F, it.id); }
      continue;
    }
    if (bar && !heroSeat(h)) { const at = useAt(h), over = FLS_low(at) ? at : null; if (FLS_may(h, over)) FLS_opens(h, F, 'tap', over); continue; }   // (the screen is player 1's)
    if (K.pressed('interact')) { F.armed = !touch && FLS_may(h) && !said && !(game.time - F.said < FLS_K.since); F.t = 0; F.over = low ? u : null; } else if (!down) F.armed = false;
    if (!F.armed) continue; if (F.next) { if (h.act && !h.act.free) continue; F.next = false; } if (!FLS_may(h, F.over) || (said && F.t > 0)) { F.armed = false; continue; } F.t += dt;
    if (F.t >= FLS_K.after && Math.hypot(h.vx, h.vy) < FLS_K.still) { FLS_opens(h, F, 'hold', F.over); K.consume('interact'); }
  }
}
/** has he ever opened it */
const FLS_knows = h => !!(h.tips && h.tips.includes('feel'));
/** do notices stand where the key would be drawn over him (by touch it is the bar's button, clear of them) */
const FLS_noticed = F => NT.top.length > 0 && F.input.lastDevice !== 'touch';
/** would he have something to answer, now: he is being cheered, or a friend has just shown him something; and nothing else to do with that button */
function FLS_calls(h, F, said) { if (FLS_knows(h) || said || game.time - F.said < .8) return false; const C = ED.L && ED.L.TWL && ED.L.TWL.C;
  if ((PTY.all || ED.heroes).some(q => q !== h && q.rigState && Object.hasOwn(FLS_KNOWN, q.rigState.act || '') && Math.hypot(q.x - h.x, q.y - h.y) < 170)) F.asked = game.time + 4;   // (by the words of his body: a friend on another device too)
  if (C && C.on && C.kind === 'home' && C.t > 3) F.asked = game.time + 5; if (!(game.time < F.asked)) return false; if (FLS_noticed(F)) { F.asked = Math.max(F.asked, game.time + 3); return false; }   // (it is there after them)
  return FLS_may(h) && Math.hypot(h.vx, h.vy) < FLS_K.still; }
/** the sign of it: his key over his head; it goes down, it fills, and beside it comes the hand that waves. t: how long it has stood */
function FLS_sign(g, x, y, t, name) {
  const T = { align: 'center', outline: false }, w = Math.max(13, E.font.width(name, T) + 7) | 1, l = x - (w >> 1), q = t % 2.4, on = q > .35 && q < 2, d = on ? 2 : 0, fill = clamp((q - .35) / .6, 0, 1), up = clamp((q - .95) / .12, 0, 1) * clamp((2.05 - q) / .1, 0, 1), a = clamp(t / .25, 0, 1);
  px.blend(g, a, 'normal', () => {
    px.rect(g, l - 1, y + 1, w + 2, 14, '#05040a'); px.rect(g, l, y + 2, w, 12, '#6a5a88'); px.rect(g, l, y + d, w, 11, '#efe6ff'); px.rect(g, l + 1, y + d + 1, w - 2, 9, on ? '#cdbfe8' : '#fffaff'); E.font.text(g, name, x, y + d + 2, '#2a1f40', T);
    px.rect(g, l - 1, y + 16, w + 2, 4, '#05040a'); px.rect(g, l, y + 17, w, 2, '#3a3050'); if (on) px.rect(g, l, y + 17, Math.round(w * fill), 2, '#ffd36a');
    if (up > .4) { const a0 = l + w + 10, b = y + 7; px.disc(g, a0, b, 9, '#05040a'); px.disc(g, a0, b, 8, '#ffd36a'); px.disc(g, a0, b, 7, '#1c1830'); const I = FLS_art('wave'); if (I) I(g, a0 + (Math.floor(q * 7) % 2 ? 1 : 0), b); }
  });
}
/** the press that has just done something may still be held for the wheel, once that is over (a high five: a tap is the five, and a hold is the five and then the wheel) */
function feelNext(h) { const K = heroKeys(h); if (MOV.off || h.net || h.bot || !K || K.lastDevice === 'touch') return; const F = FLS_of(h); F.armed = F.next = true; F.t = 0; }   // (a finger's tap is a tap: the bar's button has the wheel)
/** has this input a hand that points: a mouse of its own */
const FLS_points = (h, K) => !heroSeat(h) && !!K.mouse && K.lastDevice !== 'gamepad' && (K.lastDevice === 'mouse' || K.mouse.t > 0);
function FLS_picked(h, F, id) { F.wheel.hide(); F.armed = false; sfx('confirm', { vol: .4 }); if (!feel(h, id)) sfx('bump', { vol: .3 }); }
const FLS_none = Object.freeze([]);
/** who is about for a picture to be seen by: each hero with the words of his body, and in a race the ghosts of the others; none alone */
function FLS_company() { const H = PTY.all || ED.heroes; if (H.length < 2 && !HUB_G.ghosts.size) return FLS_none; const L0 = H.map(h => [h, h.rigState]); for (const G of HUB_G.ghosts.values()) if (G.shown && G.rs) L0.push([G, G.rs]); return L0.length > 1 ? L0 : FLS_none; }
/** each step: whoever has begun a gesture of the wheel's (his state says so: shown, act, and actN's number of the play it is) has its picture over him from then. A friend's on another device too */
BUS.on('step', ({ dt }) => { if (MOV.off) return; for (const [u, s] of FLS_company()) { const g = s && s.shown && Object.hasOwn(FLS_KNOWN, s.act || '') ? s.act : null, n = g ? g + Math.floor((+s.actN || 0) / 1e6) : null, S = u.FLS_says; if (S) S.t += dt; if (n && (!S || S.n !== n)) u.FLS_says = { n, id: FLS_pic(g), t: 0 }; else if (!n && S && S.t > FLS_K.over) u.FLS_says = null; } }, 'global');
/** that picture: the wheel's own, in a ring of his colour, over his name where he has one there; it springs up, stands and is gone */
function FLS_badge(r, S, x, y, z, color) {
  const I = FLS_art(S.id); if (!I || !(S.t < FLS_K.over) || !r.visible(x, y, z, 20, 20, 60)) return; const k = clamp(S.t / .12, 0, 1), up = k < 1 ? E.ease.outQuad(k) : 1 + .12 * Math.max(0, 1 - (S.t - .12) / .1), a = clamp((FLS_K.over - S.t) / .2, 0, 1);
  r.overlay(g => { const [sx, sy] = r.w(x, y, z), X = Math.round(sx), Y = Math.round(sy) - 11, R = Math.round(8 * up); px.blend(g, a, 'normal', () => { px.disc(g, X, Y, R + 1, '#05040a'); px.disc(g, X, Y, R, color); px.disc(g, X, Y, Math.max(1, R - 1), '#1c1830'); px.poly(g, [[X - 3, Y + R], [X + 3, Y + R], [X, Y + R + 4]], '#05040a'); px.poly(g, [[X - 2, Y + R - 1], [X + 2, Y + R - 1], [X, Y + R + 2]], color); if (k > .6) I(g, X, Y); }); });
}
/** is h's wheel open (the HUD and the tests ask) */
const feelOpen = h => !!(h && h.FLS && h.FLS.wheel.open);
BUS.on('draw', ({ r }) => {
  if (UI_bare() || MOV.off) return; for (const h of viewHeroes(r)) {
    if (feelCalls(h) && h.FLS.input.lastDevice !== 'touch') { const [x, y] = r.w(h.x, h.y, ((h.head || 26) + 5) * MOV_tall(r.view)); r.overlay(g => FLS_sign(g, Math.round(x), Math.round(y) - 22, h.FLS.calls, keyLabel('interact', true, undefined, h.FLS.input) || 'E')); }
    if (!h || !feelOpen(h) || uiBusy(h)) continue; const [x, y] = r.w(h.x, h.y, (h.head || 26) * .5 * MOV_tall(r.view)); h.FLS.wheel.x = Math.round(x); h.FLS.wheel.y = Math.round(y); h.FLS.wheel.draw(r); }
  if (!UI.hideHud) for (const [u] of FLS_company()) if (u.FLS_says) { const b = u.rig || u, G = !u.team, tall = ((G ? u.C.head : u.head) || 26) + 11; FLS_badge(r, u.FLS_says, b.x, b.y, (b.z || 0) + tall * MOV_tall(r.view), G ? u.color : seatColor(u)); }
}, 'global');
netFile({ makers: { FLS_mark: [() => FLS_mark, f => { FLS_mark = f; }] }, did: { feel: { go(h, g) { const id = g[0]; if (typeof id !== 'string' || !Object.hasOwn(FLS_KNOWN, id)) return true; h.FLS_at = id === 'point' && Number.isFinite(+g[1]) && Math.hypot(+g[1] - h.x, +g[2] - h.y) < 200 ? [+g[1], +g[2]] : null; const ok = feel(h, id, { told: true }); h.FLS_at = null; return ok; }, missed() {} } } });
/** is the bar's button to be lit (61-controls.js) */
const feelCalls = h => !!(h && h.FLS && h.FLS.calls > 0 && !FLS_noticed(h.FLS));
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edFeel = { calls: feelCalls, feel, open: feelOpen, WHEEL: FLS_WHEEL, KNOWN: FLS_KNOWN, BIG: FLS_BIG, K: FLS_K, of: FLS_of };
