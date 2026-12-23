/* =============================================================================
 * WHAT A HERO SAYS WITH HIS HANDS  a wave, a cheer, a dance, a seat on the ground: seen by the town, that answers him (56b-town-life.js), by his friends on this screen and on every other, and by whoever runs beside him in a race
 *   feel(h, id)     he shows it now: one of FLS_WHEEL's ('dance': the next of them each time), or any gesture his body has (24b-feelings.js FEL_can). True where he does. It is only seen: a blow, a roll, a skill or (from one that
 *                   goes on, a dance, a seat) the stick has him out of it at once, and most of them he makes on the move. On a seat (56b) he makes it sitting. BUS 'feel' { h, id }: he has begun one (id: the gesture)
 *   the wheel       THE USE BUTTON HELD WITH NOTHING TO USE opens it (docs/CONTROLS.md): standing, out of a fight, no prompt over him and none the moment before, for FLS_K.after seconds; it is a fresh press or none, so a press that
 *                   was made for anything else never does. Let go on a picture and he makes it; let go on none and nothing is done. The mouse, or the right stick, or for who has neither (half a keyboard) the way he walks says which;
 *                   the picture at its foot turns it to its other page. By touch the bar's FEEL opens it, and it stays for a tap. A foe that knows of him shuts it, and so do a panel, a blow, a roll. Every player on this screen has his own,
 *                   round his own hero
 *   point           goes where he aims, and leaves a mark there for a while, that everybody sees: come here, look there
 *   on other copies the words of his state (act, actN) travel by themselves (98-hub.js hubFrame, 98-net.js); a player of another device says what he began by name (netFile: did.feel), and the host has it, one of FLS_KNOWN, from there
 * An autopilot has no wheel. Off with the moves (?moves=off). Private names start with FLS_; its words are lines (89-feelings.lines.json: feel.*).
 * ============================================================================= */
/** after: how long the button is held; still: how fast he may go; near: how far a seat takes him who sits down (56b); since: how long ago the last prompt over him must have gone: a press just after it was meant for that */
const FLS_K = { after: .3, still: 34, near: 26, since: .5 };
/** the wheel, its first picture up and the others clockwise: two pages, each with the way to the other at its foot */
const FLS_WHEEL = [['wave', 'joy', 'beckon', 'dance', 'more', 'sit', 'bow', 'laugh'], ['nod', 'point', 'applaud', 'anger', 'more', 'grief', 'shrug', 'no']];
const FLS_DANCES = ['groove', 'jig', 'whirl', 'hopak'], FLS_KNOWN = Object.fromEntries([...new Set(FLS_WHEEL.flat().concat(FLS_DANCES, 'sitDown'))].filter(id => id !== 'more').map(id => [id, true]));
/** what lets a gesture go: the stick (true) from one that goes on where he stands; the others he makes as he walks */
const FLS_stays = id => FLS_DANCES.includes(id) || ['sitDown', 'grief', 'bow'].includes(id);
/** the gesture that is shown for a word of the wheel, or null: his body has none */
function FLS_what(h, id) {
  if (id === 'dance') { const L0 = FLS_DANCES.filter(d => FEL_can(d, h.rig)); return L0.length ? L0[(h.FLS_n = (h.FLS_n === undefined ? -1 : h.FLS_n) + 1) % L0.length] : null; } const g = id === 'sit' ? 'sitDown' : id; return E.ACTIONS[g] && FEL_can(g, h.rig) ? g : null;
}
/** what the engine's action says of his body (section 11c), but where that is */
const FLS_words = A0 => { const o = Object.assign({}, A0.rigState()); for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz', 'facing']) delete o[k]; return o; };
function feel(h, id, o = {}) {
  const a = h.act, seated = a && a.seated; if (MOV.off || !h.alive || h.dead || h.dodgeT > 0 || h.hurtT > 0 || (a && !seated && !a.feels && !a.free && a.cancel === false)) return false;
  if (id === 'sit' && !seated && ED.L && ED.L.TWL) { const s = ED.L.TWL.seats.filter(q => !TWL_taken(ED.L, q)).map(q => [Math.hypot(q.x - h.x, q.y - h.y), q]).sort((p, q) => p[0] - q[0])[0]; if (s && s[0] < FLS_K.near) return !!TWL_sit(h, s[1]); }
  const name = FLS_what(h, id); if (!name || (seated && name === 'sitDown')) return false; MOV.applied = true;
  if (seated && (!(h.rig instanceof E.Humanoid) || FLS_DANCES.includes(name))) { a.rises(() => feel(h, name)); return true; }   // (what wants his legs, and a body that sits with all of it: up first)
  const A0 = new E.Action(name, { body: h, on: name === 'applaud' ? { claps: () => sfxAt('ppl_clap1', h, { vol: .5 }) } : null }), at = name === 'point' ? FLS_spot(h) : null, dress = () => (at ? Object.assign(FLS_words(A0), { lookAt: { x: at[0], y: at[1], z: 10 } }) : FLS_words(A0)), stays = FLS_stays(name);
  if (seated) { if (a.feels) a.feels.cancel(); a.feels = A0; a.dress = dress; }
  else startAction(h, { name: 'FLS_feels' /* not words */, feels: A0, cancel: true, frail: true, free: true, moveCancel: stays, moveK: 1, face: at ? Math.atan2(at[1] - h.y, at[0] - h.x) : stays ? FLS_front(h.facing) : null, rig: dress(), update(dt) { this.t += dt; if (stays && this.slots && Math.hypot(...MOV_stick(h)) > .3) return false; const on = A0.update(dt); if (on) this.rig = dress(); return on; }, end() { if (!A0.done) A0.cancel(); } });
  if (at) FLS_mark(at[0], at[1], heroSeat(h) || ED.heroes.length > 1 ? seatColor(h) : '#ffe9a0'); if (ED.net === 'client' && h === netOwn() && !o.told) netDid('feel', h, h.aim, [name, at ? at[0] : 0, at ? at[1] : 0]);
  BUS.emit('feel', { h, id: name }); return true;
}
A.define('ppl_clap1', [{ wave: 'noise', freq: 1500, to: 900, dur: .05, vol: .34, filter: 'bandpass', q: 1.8 }]);
/** the way he faces as he dances or sits: his own, but never with his back to whoever looks on */
function FLS_front(a) { const v = game.view, f = Math.atan2(v.fy, v.fx), d = E.angDiff(f, a); return Math.hypot(v.fx, v.fy) < .01 ? a : f + clamp(d, -1.1, 1.1); }
/** where he points: at what he aims at, no nearer than a few steps and no further than a screen's half */
function FLS_spot(h) { if (h.FLS_at) return h.FLS_at; const inp = heroInput(h), g = inp && inp.aimAt, d = g ? Math.hypot(g[0] - h.x, g[1] - h.y) : h.tx !== undefined && Number.isFinite(h.tx) ? Math.hypot(h.tx - h.x, h.ty - h.y) : 0, a = h.aim, r = clamp(d || 70, 30, 150); return [h.x + Math.cos(a) * r, h.y + Math.sin(a) * r]; }
/** the mark he leaves there: a ring that closes in, twice, and a small light over it (one of NET_MAKERS: every copy draws it) */
function FLS_mark(x, y, c) {
  sfxAt('chime', { x, y }, { vol: .4, pitch: 1.3 }); FX.visual(2.6, (r, u) => {
    const t = u * 2.6, k = Math.min(1, t / .12) * clamp((2.6 - t) / .5, 0, 1), q = (t / 1.1) % 1; r.decal(() => { r.groundRing(x, y, 5, c, .9 * k); if (t < 2.2) r.groundRing(x, y, 5 + 15 * (1 - E.ease.outQuad(q)), c, .7 * k * q); }, { emissive: .8 });
    r.queue(x, y, 0, g => { const z = 17 + 3 * Math.abs(Math.sin(t * 5)), [a, b] = r.w(x, y, z), s = Math.max(1, Math.round(r.view.zoom || 1)); px.blend(g, k, 'normal', () => { px.poly(g, [[a - 4 * s, b - 4 * s], [a + 4 * s, b - 4 * s], [a, b + 3 * s]], '#1a1024'); px.poly(g, [[a - 3 * s, b - 3.4 * s], [a + 3 * s, b - 3.4 * s], [a, b + 1.6 * s]], c); }); }, { emissive: true, bias: 4 }); L.add(x, y, 10, 44, .6 * k, { color: c });
  });
}

/* ---------- the wheel ---------- */
/** may h have it now */
const FLS_may = h => !MOV.off && h.alive && !h.dead && h.dodgeT <= 0 && !(h.hurtT > 0) && !uiBusy(h) && !(talk.open && !heroSeat(h)) && (!h.act || h.act.free || !!h.act.feels || !!h.act.seated) && !HND_slip(h) && !inFight(h);
/** a picture of the wheel: the yard's (93-playground.js), nine pixels square */
const FLS_art = id => { const S = PG.art && PG.art({ dance: 'jig', sit: 'sitDown' }[id] || id); return S ? (g, x, y) => px.sprite(g, S, x - 4, y - 4) : null; };
const FLS_dots = (g, x, y, lit) => { for (const k of [-3, 0, 3]) px.rect(g, x + k - .5, y - .5, 2, 2, lit ? '#2a1a10' : '#e8e0f8'); };
function FLS_items(h, page) { return FLS_WHEEL[page].map(id => ({ id, label: CAPS(TX('feel.' + id)), icon: id === 'more' ? FLS_dots : FLS_art(id), disabled: id !== 'more' && !FEL_can({ dance: 'groove', sit: 'sitDown' }[id] || id, h.rig) })); }
/** h's own: { wheel, page, armed: this press may open it, by: 'hold' | 'tap' } */
function FLS_of(h) {
  const K = heroKeys(h); if (h.FLS && h.FLS.input === K && h.FLS.rig === h.rig) return h.FLS;
  return (h.FLS = { input: K, rig: h.rig, page: 0, armed: false, by: null, dwell: 0, was: 0, wheel: new E.Wheel(game, FLS_items(h, 0), { input: K, radius: 34, pick: '#ffd36a', bg: '#1c1830', border: '#8a7aa8', sound: false, title: '' }) });
}
function FLS_turn(h, F, page) { F.page = page; F.wheel.items = FLS_items(h, page); F.wheel.i = -1; F.dwell = 0; F.turned = true; sfx('select', { vol: .5 }); }
/** each step before anybody moves (90-scenes.js worldStep), for every hero a player here has in hand: is the use button held for it, and what is picked */
function FLS_step(dt) {
  if (!['town', 'level', 'proving'].includes(ED.mode)) return;
  for (const h of ED.heroes) {
    const K = heroKeys(h); if (!K || h.net || h.bot) continue; const F = FLS_of(h), W = F.wheel, down = K.down('interact'), touch = K.lastDevice === 'touch';
    const said = !!promptOf(h); if (said) F.said = game.time;
    if (W.open) {
      if (!FLS_may(h)) { W.hide(); F.armed = false; continue; }
      for (const a of ['s0', 's1', 'click']) if (K.map[a]) (K.suppress ? K.suppress(a) : K.consume(a));   // (a click on a picture is no blow)
      if (!touch && !K.padAim) { const m = K.move(), l = Math.hypot(m[0], m[1]); if (l > .5 && !FLS_points(K)) W.i = Math.round((Math.atan2(m[1], m[0]) + Math.PI / 2) / (Math.PI / 4) + 8) % 8; }
      const lit = W.i, on = lit >= 0 && W.items[lit].id === 'more', got = W.update(); if (W.i !== F.was) { F.was = W.i; F.dwell = 0; F.turned = false; if (W.i >= 0) sfx('select', { vol: .35 }); }
      if (got) { if (got.id === 'more') { W.show(-1); FLS_turn(h, F, 1 - F.page); } else FLS_picked(h, F, got.id); continue; }
      if (on && !touch) { if (!F.turned && (F.dwell += dt) > .22) FLS_turn(h, F, 1 - F.page); }   // (rested on: the other page)
      if (F.by === 'hold' && !down) { const it = W.items[W.i]; W.hide(); if (it && !it.disabled && it.id !== 'more') FLS_picked(h, F, it.id); }
      continue;
    }
    if (K.pressed('interact')) { F.armed = FLS_may(h) && !said && !(game.time - F.said < FLS_K.since); F.t = 0; } else if (!down && !(touch && F.armed)) F.armed = false;
    if (!F.armed) continue; if (F.next) { if (h.act && !h.act.free) continue; F.next = false; } if (!FLS_may(h) || (said && F.t > 0)) { F.armed = false; continue; } F.t += dt;
    if (touch ? F.t > .02 : F.t >= FLS_K.after && Math.hypot(h.vx, h.vy) < FLS_K.still) { F.armed = false; F.page = 0; W.items = FLS_items(h, 0); F.by = touch ? 'tap' : 'hold'; F.was = -1; F.dwell = 0; W.show(-1); sfx('select', { vol: .5 }); K.consume('interact'); }
  }
}
/** the press that has just done something may still be held for the wheel, once that is over (a high five: a tap is the five, and a hold is the five and then the wheel) */
function feelNext(h) { if (MOV.off || h.net || h.bot || !heroKeys(h)) return; const F = FLS_of(h); F.armed = F.next = true; F.t = 0; }
/** has this input a hand that points: a mouse of its own */
const FLS_points = K => K === game.input && K.lastDevice !== 'gamepad' && (K.lastDevice === 'mouse' || K.mouse.t > 0);
function FLS_picked(h, F, id) { F.wheel.hide(); F.armed = false; sfx('confirm', { vol: .4 }); if (!feel(h, id)) sfx('bump', { vol: .3 }); }
/** is h's wheel open (the HUD and the tests ask) */
const feelOpen = h => !!(h && h.FLS && h.FLS.wheel.open);
BUS.on('draw', ({ r }) => {
  if (UI_bare() || MOV.off) return; for (const h of viewHeroes(r)) { if (!h || !feelOpen(h)) continue; const [x, y] = r.w(h.x, h.y, (h.head || 26) * .5); h.FLS.wheel.x = Math.round(x); h.FLS.wheel.y = Math.round(y); h.FLS.wheel.draw(r); }
}, 'global');
netFile({ makers: { FLS_mark: [() => FLS_mark, f => { FLS_mark = f; }] }, did: { feel: { go(h, g) { const id = g[0]; if (typeof id !== 'string' || !Object.hasOwn(FLS_KNOWN, id)) return true; h.FLS_at = id === 'point' && Number.isFinite(+g[1]) && Math.hypot(+g[1] - h.x, +g[2] - h.y) < 200 ? [+g[1], +g[2]] : null; const ok = feel(h, id, { told: true }); h.FLS_at = null; return ok; }, missed() {} } } });
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edFeel = { feel, open: feelOpen, WHEEL: FLS_WHEEL, KNOWN: FLS_KNOWN, K: FLS_K, of: FLS_of };
