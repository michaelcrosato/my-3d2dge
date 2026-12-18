/* =============================================================================
 * THE CARD: Emberdeep's own card before a 52in1 round (git show c90d6af:docs/HANDOFF-52IN1.md, Part K; AI Hub Session Protocol v1, "The
 * card"). 00-core.js joins with card: true, so the hub's card steps aside at ready() and from the first card event until
 * start (hubCardUp) the screen is this: depth 1 held behind it, dimmed, embers rising; EMBERDEEP and the round's kind;
 * the seats lined up as their heroes (in a shared world each the character its player will play, 98-net.js), each outlined
 * in its seat's colour on a rune circle of it, the name over it (the hub's, drawn as text), ▼ YOU over this player's,
 * READY or … under it, a seat gone kneeling in grey; how to win, by the round's mode and how it is played; this player's
 * controls on the device in use; the time left over a draining bar (paused, starting, who asked for more); READY and
 * MORE TIME. Keys and pads answer through E.Hub (Enter, NumpadEnter, Cross: ready; T, Triangle: more, again to take it
 * back); a tap or a left click on a button is the game's (HUB.answer): one path a press. The heroes idle (a glance round,
 * a foot tapped), cheer as they ready and take the ready stance, sit while this player asks for more time, and all take
 * the stance as it starts.
 * Nothing on it touches the round: its numbers come from HUB.rng (the embers, the bodies as they are built), never
 * Math.random, and no particle; the bodies are in no list of ED's; nothing is saved; the HUD, the level card, the notices
 * and the touch buttons hide while it is up (UI.hideHud, put back at start or at the end), and from the depth's ready
 * until its first card event, a second of frames at most (hubCardHeld: no HUD flashes before the card; a round that gets no
 * card, a moment after the first or an older hub, plays as before once it is past); the wheel and the pinch are held
 * (90-scenes.js). Only a round's first moment has a card (the hub sends none after it), and a server's copy none.
 * Its words are lines (98-hub-card.lines.json: lineup.*; what a shared world asks and adds to the controls, net.goal.* and
 * net.howto.* of 98-net.lines.json; a moment's goal, 91-reel's). DESIGN.md, Sessions (52in1). ?hubtest=round,card plays one
 * offline (E.Hub's local round: a 30 s card, the stand-ins ready at 3, 5 and 7 s), ?hubplayers=N with N seats;
 * ?moment=ID&hubtest=card a moment's, ?hubtest=round,world,card a shared world's.
 * At load this file only declares and listens: 98-hub.js (which sorts after it) is called at run time.
 * ============================================================================= */
/** the game's own card is on screen: from its first card event until start, on a player's copy in a round. Reads only
 *  HUB and ED (61-controls.js's touch layer may ask it at load, before this file's consts are set) */
function hubCardUp() { return HUB.phase === 'card' && HUB.card !== null && !HUB.server && !!ED.round; }
/** the card up, or its hold before it: from the depth's ready until the first card event, HUB_K_HOLD seconds at most from
 *  the first frame drawn (the HUD hidden, the world dimmed). The touch layer, the wheel and the pinch go by it. HUB_K is
 *  read only in phase card, which comes with the welcome, after this script has run (the touch layer asks at load too) */
function hubCardHeld() { return hubCardUp() || (HUB.phase === 'card' && !HUB.server && !!ED.round && HUB_K.hold !== null && HUB_K.card === null && wallClock() - HUB_K.hold < HUB_K_HOLD); }
/** the card's own state: the last card event and when it came (the wall clock: the card's own, never gameplay's), the most
 *  time it had, the bar's last share of it, the first card's time, the HUD's switch it put aside, when the hold before
 *  the first card began, each seat's ready time, the bodies, the embers, the buttons as drawn (screen UI pixels), the
 *  press under way, the layout of the last frame on screen, what tests read (shown, taps, says) */
const HUB_K = { card: null, at: 0, max: 0, lastU: null, first: null, hud: null, hold: null, seats: new Map(), bodies: new Map(), motes: null, buttons: [], press: null, song: false, wall: null, laid: null,
  shown: { cards: 0, frames: 0, first: null, start: null, hold: null, holdOff: null, holdFrames: 0 }, taps: 0, says: {}, faults: 0 };
/** seconds the hold waits for the first card event: on 52in1 it follows ready() within one of the hub's quarter-second
 *  ticks; a round that gets none (a moment after the first, an older hub) has its HUD back after it */
const HUB_K_HOLD = 1;
const HUB_K_TITLE = ['#fff6c8', '#ffd36a', '#ff8a3a', '#b83a1a'];   // (the title's colours, 90-scenes.js)
const hubCardColor = p => /^#[0-9a-f]{3,8}$/i.test((p && p.color) || '') ? p.color : '#c8c0d8';   // (a colour from the hub: D's check, 98-hub.js)
const hubCardName = p => { const s = String(p && p.name != null ? p.name : '').trim(); return s || 'P' + ((p ? p.id : 0) + 1); };   // (the hub's name, as text; none: P1)
function hubCardSeat(id) { let s = HUB_K.seats.get(id); if (!s) HUB_K.seats.set(id, s = { readyAt: null }); return s; }
/** a card event (each change, and each second while the countdown runs): kept with the time it came. The first brings
 *  the card up: the HUD put aside, any panel closed, the title's song (on its first frame), the embers from HUB.rng('card');
 *  each after it greets a seat newly ready (its cheer, a sound) and this player's ask */
function hubCardEvent(e) {
  if (HUB.server || HUB.phase !== 'card' || !ED.round || !e) return;
  const K = HUB_K, was = K.card, now = wallClock(), ready = Array.isArray(e.ready) ? e.ready : [];
  K.card = e; K.at = now; K.shown.cards++;
  if (typeof e.left === 'number' && isFinite(e.left)) K.max = Math.max(K.max, e.left);
  if (!was) {
    K.first = K.shown.first = now; hubCardHoldOff(now); if (!K.hud) K.hud = { was: !!UI.hideHud }; UI.hideHud = true;   // (the hold's put back, if its second went by first: hidden again)
    UI.closeAll(); K.song = true;   // (on its first frame: a local round's first card comes inside depth 1's enter, which stops the music after it)
    const R = HUB.rng('card'), C = ['#ff8a3a', '#ffd36a', '#e0502a', '#ffb347'];
    K.motes = Array.from({ length: 44 }, () => ({ x: R(), y: R(), v: .025 + R() * .05, w: .5 + R() * 1.5, ph: R() * TAU, big: R() < .2, c: C[Math.floor(R() * C.length)] }));
  }
  const old = new Set(was && Array.isArray(was.ready) ? was.ready : []);
  for (const id of ready) if (!old.has(id)) { hubCardSeat(id).readyAt = now; if (was) sfx(id === HUB.me ? 'confirm' : 'select', id === HUB.me ? undefined : { vol: .5 }); }
  for (const id of old) if (!ready.includes(id)) hubCardSeat(id).readyAt = null;
  if (was && !!was.asked !== !!e.asked) sfx(e.asked ? 'select' : 'cancel');
}
/** start, or a round ended before it (voided on the card): the HUD's switch put back, once; the seats, bodies and press let go */
function hubCardOff() {
  const K = HUB_K;
  hubCardHoldOff(wallClock()); hubCardHudBack();
  if (K.shown.first !== null && K.shown.start === null) K.shown.start = wallClock();
  K.seats.clear(); K.bodies.clear(); K.press = null; K.buttons = [];
}
/** the HUD's switch put back as the card or its hold found it, once */
function hubCardHudBack() { const K = HUB_K; if (K.hud) { UI.hideHud = K.hud.was; K.hud = null; } }
/** the hold over (the first card came, its second went by, start or the end): noted for the tests, once */
function hubCardHoldOff(now) { const K = HUB_K; if (K.hold === null) return; K.hold = null; K.shown.holdOff = now; }
/** depth 1 built (before 98-hub.js readies the copy: its listener comes after this one), the Proving Grounds (98-net.js netEnter calls it), or a moment's depth: the HUD goes,
 *  and the world dims, from ready() until the first card event (a quarter of a second on 52in1: its ticker's), so no HUD
 *  flashes between the hub's card and this one; HUB_K_HOLD seconds at most, so a round that gets no card (a moment after
 *  the first: the hub's cue is over it; an older hub's own card) has its HUD as before. The seconds count from the first
 *  frame drawn (hold is Infinity until then): what is set up after the depth, a moment's stand and its foes, is none of
 *  them. A local round without a card none. A place built again under the card (a shared world's, its host's seats others:
 *  98-net.js netPlace) stops the music as it enters: the title's song again */
function hubCardReady() {
  const K = HUB_K, L = HUB.local ? HUB.o.local || {} : null; if (hubCardUp()) K.song = true;
  if (!ED.round || ED.round.fp || HUB.server || HUB.phase !== 'card' || K.hud || K.card || (L && !(L.card > 0))) return;
  K.hud = { was: !!UI.hideHud }; UI.hideHud = true; K.hold = Infinity;
}
/** the world behind the card or its hold, dimmed to the canvas's edges (px.blend's eighths): more on a phone held
 *  upright, where the card leaves bands of it bare and the world's own hero would stand among the seats, and in a moment
 *  or a shared world, whose own heroes stand in the light between them */
function hubCardDim(g, r) { px.blend(g, UI_tall() ? .875 : HUB.mode === 'moments' || ED.net ? .75 : .625, 'normal', () => px.rect(g, 0, 0, r.W, r.H, '#05040a')); }
HUB.on('card', hubCardEvent); HUB.on('start', hubCardOff); HUB.on('end', hubCardOff); BUS.on('levelStart', hubCardReady);
BUS.on('draw', e => {
  if (HUB_K.hold === Infinity) HUB_K.hold = HUB_K.shown.hold = wallClock();
  if (hubCardUp()) { hubCardDraw(e.r); HUB_K.shown.frames++; }
  else if (hubCardHeld()) { e.r.overlay(g => hubCardDim(g, e.r)); HUB_K.shown.holdFrames++; }   // (ready, the card on its way)
  else if (HUB_K.hold !== null) { hubCardHoldOff(wallClock()); hubCardHudBack(); }   // (no card within the hold: the HUD as it was)
});
/* ---------- taps: READY and MORE TIME, a tap or a left click (E.Hub's lock takes the engine's click: these listen to the
   canvas itself, passive, so the engine's own pinch and stick are untouched). A press counts when it came while the card
   was up (one made before belongs to the hub's results), lifted on the same button, never 12 CSS px from where it landed */
function hubCardAt(cx, cy) { const [x, y] = UI_hud(cx, cy); return HUB_K.buttons.find(b => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) || null; }
function hubCardPress(e) {
  if (!hubCardUp() || (e.pointerType === 'mouse' && e.button !== 0)) return;
  const p = HUB_K.press; if (p && p.id !== e.pointerId) return;   // (another finger's press under way; the same pointer down again: its lift never came here, that press let go)
  const b = hubCardAt(e.clientX, e.clientY); HUB_K.press = b ? { id: e.pointerId, answer: b.answer, x0: e.clientX, y0: e.clientY, far: 0 } : null;
}
function hubCardLift(e) {
  const p = HUB_K.press; if (!p || e.pointerId !== p.id) return;
  p.far = Math.max(p.far, Math.hypot(e.clientX - p.x0, e.clientY - p.y0));
  if (e.type === 'pointermove') return;
  HUB_K.press = null;
  const b = e.type === 'pointerup' && p.far < 12 && hubCardUp() && hubCardAt(e.clientX, e.clientY);
  if (b && b.answer === p.answer) hubCardTap(b.answer);
}
/** a button tapped: READY when already ready does nothing; MORE TIME after it asks (which takes ready back, as the hub
 *  has it), again takes the ask back; once it is starting, neither (the hub drops an answer then) */
function hubCardTap(a) {
  const c = HUB_K.card; if (!c || c.starting || (a === 'ready' && (c.ready || []).includes(HUB.me))) return;
  if (HUB.answer(a)) HUB_K.taps++;
}
canvas.addEventListener('pointerdown', hubCardPress, { passive: true });
for (const t of ['pointermove', 'pointerup', 'pointercancel']) addEventListener(t, hubCardLift, { passive: true });
// (a press whose lift will never come here: the page's focus gone mid-press, alt-tab or the hub's bar)
addEventListener('blur', () => { HUB_K.press = null; });
document.addEventListener('visibilitychange', () => { if (document.hidden) HUB_K.press = null; });
/* ---------- what it shows ---------- */
/** the hero a seat lines up as: in parallel, ghost and moments every copy plays the same one (built under hubSeeded, or
 *  the moment's set-up), so this copy's own; in a shared world the seat's own, the one its player will play (98-net.js
 *  netSeat builds every player's on every copy), kept in NET_X.seats where he has left */
function hubCardHero(p) { return (ED.net && (netHero(p.id) || NET_X.seats.find(h => h.pid === p.id))) || ED.hero; }
/** a seat's body on the card: its character's own, built from the round's numbers (a body may draw Math.random as it is
 *  made: DanRig), on a stand-in that carries only what a body reads of a hero; in no list of ED's */
function hubCardBody(p) {
  const K = HUB_K; let B = K.bodies.get(p.id); if (B) return B;
  const h = hubCardHero(p), look = heroLook(h), st = { character: h.character, gear: h.gear, potionT: 0, hp: 1, maxHp: 1, dead: false, act: null, dodgeT: 0, woundK: 0, drinkK: 0 }, was = Math.random;
  Math.random = HUB.rng('card:body:' + p.id);
  try { st.rig = charRig(st, look, { colors: Object.assign({}, look.colors), seed: HUB.seedOf('card:body:' + p.id) }); } finally { Math.random = was; }
  st.look = look;
  K.bodies.set(p.id, B = { st, rig: st.rig, C: characterOf(h), view: new E.View('portrait', 'Card' /* not words: a view's own label */, 0, 16, 1, 1), cv: null });
  return B;
}
/** a seat's pose at t seconds of the card (no randomness: its own phase, 2.3 s a seat): left alone it glances round and
 *  taps a foot with its hands on its hips, its arms below its head (only a cheer raises the sword); readying it cheers for
 *  1.2 s, then takes the ready stance; this player sits while asking for more time; all take the stance as it starts; a
 *  seat gone kneels */
function hubCardPose(i, t, s) {
  const c = HUB_K.card || {};
  if (s.left) return { pose: 'kneel' };
  if (c.starting) return { stance: 'ready' };
  if (s.me && c.asked) return { sit: true };
  if (s.ready) return t - (s.readyAt === null ? -9 : s.readyAt) < 1.2 ? { pose: 'cheer', expr: 'shout' } : { stance: 'ready' };
  const u = (t + 2.3 * i) % 12;
  return u >= 2 && u < 4.5 ? { lookAt: { yaw: .9 * Math.sin((u - 2) / 2.5 * TAU), pitch: 0 } } : u >= 8 ? { pose: 'hips', tap: true } : {};
}
/** how a shared world is played, as its lines name it: co_op or versus (a hub that does not say: co-op); '' elsewhere */
const hubCardPlay = () => HUB.mode === 'shared-world' ? String(HUB.play || 'co-op').replace(/-/g, '_') : '';
/** how to win, as lines (each in capitals, wrapped): the Descent; in moments the round's and the first moment's; in a
 *  shared world its play's, net.goal.<play> (98-net.lines.json: the head's hub:session-goal-<play>, word for word) */
function hubCardGoal() {
  if (HUB.mode === 'moments') { const id = String(HUB.moment || ''); return [TX('lineup.goal.moments')].concat(Object.hasOwn(REG.scene, id) && REG.scene[id].moment ? [TX('lineup.goal.first', { goal: momentGoal(id) })] : []); }
  if (HUB.mode === 'shared-world') { const id = 'net.goal.' + hubCardPlay(); return E.lang.has(id) ? [TX(id)] : []; }
  return [TX('lineup.goal.descent')];
}
/** this player's controls (90-scenes.js): the round's; a shared world's play may say in net.howto.<play> what the use key
 *  does in it (to raise a friend in co-op), in the place of its plain name */
const hubCardHowto = () => { const id = 'net.howto.' + hubCardPlay(); return E.lang.has(id) ? id : undefined; };
const hubCardLegend = () => legendLines({ round: true, touch: hubCardTouch(), use: hubCardHowto() });
/** the round's kind, under the title: a line's id, or '' for one it has no name for */
function hubCardKind() { const k = hubCardPlay() || HUB.mode; return ['parallel', 'ghost', 'moments', 'co_op', 'versus'].includes(k) ? 'lineup.mode.' + k : ''; }
/** the touch buttons' own rule (61-controls.js): the card hides them, so the legend is told whether they are on */
const hubCardTouch = () => CONTROL.touch === 'on' || (CONTROL.touch === 'auto' && typeof matchMedia === 'function' && matchMedia('(any-pointer: coarse)').matches);
/** milliseconds to the start as the card shows it now: the last event's, less the time since it came; null while paused
 *  or starting */
function hubCardLeft() { const c = HUB_K.card; return !c || c.paused || c.starting || typeof c.left !== 'number' ? null : Math.max(0, c.left - (wallClock() - HUB_K.at) * 1000); }
/** the room between the time and who asks, where the two share a row */
const HUB_K_ASK = 14;
/** the card laid out at W x H (the HUD's frame), n seats, the tallest of their heroes dollH tall: bands from the top (the
 *  title, the kind, the seats, the goal, the time, the controls, the buttons); upright, three or four seats in two rows.
 *  The heroes as large as they fit, up to three times their own size (four upright); where that is under 1.75, the kind
 *  gives way, then the title a size; under their own size, then the controls' rows from the last, one at a time, down to
 *  the first; under .8 of it (a small phone on its side in taller letters), that one too; nothing runs under the buttons
 *  (the heroes .6 of their size at worst). Room to spare goes between the bands */
function hubCardLayout(W, H, n, dollH, goal, legend) {
  const lh = UI_lh(9), lf = UI_tf(), llh = UI_lh(lf.font ? 7 : 9, lf), tall = UI_tall(), grid = tall && n >= 3, cols = grid ? 2 : n, rows = grid ? 2 : 1;
  const sw = Math.max(40, Math.min(tall ? 170 : 124, Math.floor((W - 8) / cols)));
  const goalRows = goal.flatMap(s => E.font.wrap(CAPS(s), W - 16)), bh = UI_bh(clamp(UI_finger(), 16, 60));
  const legRows = legend.flatMap(l => { const sep = l.includes('  •  ') ? '  •  ' : '  '; return UI_hintRows(l.split(sep), W - 12, lf, sep); });
  const s0 = H >= 300 ? 4 : H >= 200 ? 3 : 2, seatFix = 3 * lh + 11;
  // a step gives way: 0 nothing; 1 the kind; 2 the title a size down, and where the letters are taller who asks stands
  // beside the time, where the two fit a row (beside), and the bands closer (g); 3 on, a row of the controls more each,
  // from the last
  const asks = [TX('lineup.asking', { count: n }), TX('lineup.asked')].map(q => E.font.width(CAPS(q))), both = E.lang.big && E.font.width(CAPS(TX('lineup.starts_in', { count: 88 }))) + HUB_K_ASK + Math.max(...asks) <= W - 16;
  const nl = legRows.length, at = step => {
    const s = Math.max(2, s0 - (step >= 2 ? 1 : 0)), kind = step < 1, beside = both && step >= 2, g = E.lang.big && step >= 2 ? 2 : 3, leg = legRows.slice(0, Math.max(0, nl - Math.max(0, step - 2)));
    const titleH = 7 * s + (s - 1) + 3, fixed = 4 + titleH + (kind ? lh + 1 : 0) + rows * seatFix + goalRows.length * lh + ((beside ? 1 : 2) * lh + 7) + leg.length * llh + bh + 4 + 6 * g;
    return { step, s, kind, leg, titleH, fixed, beside, g, sc: Math.min(tall ? 4 : 3, (Math.floor((H - fixed) / rows) - 4) / dollH) };
  };
  const steps = Array.from({ length: 3 + nl }, (_, k) => at(k)), one = steps[Math.max(2, nl + 1)], none = steps[nl + 2];   // (one: the controls' first row alone; none: no row)
  const C = steps.slice(0, 3).find(c => c.sc >= 1.75) || steps.slice(2, Math.max(3, nl + 2)).find(c => c.sc >= 1) || (one.sc >= .8 ? one : none);
  const L = Object.assign(C, { sc: Math.max(.6, C.sc), lh, lf, llh, sw, cols, rows, grid, goalRows, bh, dollH, legAll: legRows.length });
  L.heroH = Math.ceil(L.sc * dollH) + 4;
  const used = L.fixed + L.rows * L.heroH, slack = Math.max(0, H - used);
  L.gap = L.g + Math.min(L.grid || tall ? 28 : 18, Math.floor(slack / 7)); L.top = 4 + Math.floor(Math.max(0, slack - (L.gap - L.g) * 6) / 2);
  return L;
}
/** the card's button labels for the device in use (its key beside the word: Enter, T, Cross, Triangle; on touch the word
 *  alone), each isolated in a right-to-left language. Off (dimmed, no key, not lit): READY once this player is ready
 *  (its word green: You're ready), both once it is starting (the hub takes no answer then) */
function hubCardButtons() {
  const c = HUB_K.card || {}, dev = ctlDevice(), pad = dev === 'gamepad', go = !!c.starting, key = code => dev === 'touch' || go ? '' : codeLabel(code);
  const mine = (c.ready || []).includes(HUB.me), asked = !!c.asked && !go;
  return [
    { answer: 'ready', word: CAPS(TX(mine ? 'lineup.button.readied' : 'lineup.button.ready')), key: mine ? '' : key(pad ? 'Pad0' : 'Enter'), off: mine || go, done: mine, color: '#2f5a3c', id: mine ? 'lineup.button.readied' : 'lineup.button.ready' },
    { answer: 'more', word: CAPS(TX(asked ? 'lineup.button.take_back' : 'lineup.button.more')), key: key(pad ? 'Pad3' : 'KeyT'), off: go, done: false, color: '#3a3058', id: asked ? 'lineup.button.take_back' : 'lineup.button.more' }];
}
/** a body's two canvases (its art, then its outline in the seat's colour with the art over it), w x h */
function hubCardCanvas(w, h) { const a = E.mkCanvas(w, h), b = E.mkCanvas(w, h); return { w, h, a, b, ga: E.ctx2d(a), gb: E.ctx2d(b) }; }
/** the card drawn over the world (BUS draw, the last overlay but the developer's): the world dimmed to the canvas's edges,
 *  then the card in the HUD's frame, clear of a phone's notch. A card that throws is set aside (one warning), never the round */
function hubCardDraw(r) {
  r.overlay(g => {
    hubCardDim(g, r);
    const f = HUD_in(g, r);
    try { hubCardFrame(g, f.W, f.H, { live: true }); } catch (err) { HUB_K.faults++; E.warn('ed-hub-card', '98-hub-card.js: the card could not be drawn (' + String((err && err.message) || err).slice(0, 80) + ')'); } finally { HUD_out(g); }
  });
}
/** one frame of the card at W x H: the bodies stepped (the wall clock's dt, at most .1 s) and posed, the card laid out and
 *  painted. o.live (the screen's frame, not a test's canvas): the title's song on the first, and the buttons kept in screen
 *  UI pixels (the frame's place added) for the taps; o.fresh: the bodies built again (a test of their construction) */
function hubCardFrame(g, W, H, o = {}) {
  const live = !!o.live; if (o.fresh) HUB_K.bodies.clear();
  const K = HUB_K, now = wallClock(), dt = clamp(now - (K.wall === null ? now : K.wall), 0, .1), t = now - (K.first === null ? now : K.first); K.wall = now;
  if (live && K.song) { K.song = false; playSong('title'); }
  const c = K.card || { left: null, ready: [], asking: 0, asked: false }, rtl = E.lang.dir === 'rtl', P = HUB.players.slice(), n = Math.max(1, P.length), F = UI.frame, says = K.says = {};
  const goal = hubCardGoal(), legend = hubCardLegend(), BT = hubCardButtons();
  const L = hubCardLayout(W, H, n, Math.max(31, ...P.map(p => characterOf(hubCardHero(p)).dollHeight || 31)), goal, legend);   // (one scale for all: a hero stands as tall among the others as he does in the world)
  // the embers, rising on the wall clock
  if (K.motes) for (const m of K.motes) { const y = ((m.y - t * m.v) % 1 + 1) % 1, x = m.x + .02 * Math.sin(t * m.w + m.ph), a = clamp(Math.min(y, 1 - y) * 6, 0, 1) * .55; px.blend(g, a, 'add', () => px.rect(g, Math.round(x * W), Math.round(y * H), m.big ? 2 : 1, m.big ? 2 : 1, m.c)); }
  let y = L.top;
  // the title, and the round's kind
  E.font.title(g, 'EMBERDEEP' /* not words: the game's name, shown alone */, Math.round(W / 2), y - UI_nm('E', { scale: L.s }), { scale: L.s, colors: HUB_K_TITLE, depth: L.s - 1, align: 'center' });
  y += L.titleH;
  const kind = L.kind ? hubCardKind() : '';
  if (kind) { E.font.text(g, CAPS(TX(kind)), Math.round(W / 2), y, '#c8a8d8', { align: 'center', outline: '#0c0818' }); says.kind = kind; }
  if (L.kind) y += L.lh + 1;
  y += L.gap;
  // the seats: each a hero on a rune circle of its colour (all drawn first, each in a canvas with room for what its body
  // reaches: a cheer's raised sword into the band over it, Dan's scythes into the seats beside him and, as he sits, under
  // the circle; behind the words), then its name over it and its state under it
  const lh = L.lh, hh = L.heroH, cw = L.sw, head = Math.ceil(.6 * L.sc * L.dollH), foot = Math.max(5, Math.ceil(.16 * L.sc * L.dollH) + 2), vw = Math.max(cw, 2 * head + 4), vh = hh + 3 + head + foot, at = [];
  P.forEach((p, i) => {   // (seat order, a row at a time; right to left: the first seat on the right)
    const row = L.grid ? Math.floor(i / 2) : 0, inRow = L.grid ? Math.min(2, P.length - row * 2) : P.length, ci = L.grid ? i % 2 : i, col = rtl ? inRow - 1 - ci : ci;
    const cx = Math.round(W / 2 + (col - (inRow - 1) / 2) * L.sw), top = y + row * (3 * lh + 11 + hh), gone = !!p.left, me = p.id === HUB.me, ready = (c.ready || []).includes(p.id), S = hubCardSeat(p.id);
    const color = gone ? '#6a6478' : hubCardColor(p), B = hubCardBody(p), turn = col - (inRow - 1) / 2;   // (each turned toward the middle)
    const st = Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: Math.PI / 2 + .35 * turn }, hubCardPose(i, t, { left: gone, me, ready, readyAt: S.readyAt === null ? null : S.readyAt - (K.first || 0) }));
    if (B.drawnAt !== now) { B.rig.update(dt, st); if (!st.attack) settleCape(B.rig, dt, .35); B.drawnAt = now; B.pose = st.pose || st.stance || (st.sit && 'sit') || (st.lookAt && 'glance') || 'idle'; }
    // the rune circle, as wide as the hero standing on it, then the body in its own canvas (room over it for a raised
    // sword), outlined in the seat's colour
    const fy = top + 2 * lh + 2 + hh, rx = clamp(Math.min(Math.round(L.sc * L.dollH * .6), Math.round(cw * .34)), 8, 34), ry = Math.max(2, Math.round(rx * .17));
    px.ell(g, cx, fy, rx + 1, ry + 1, '#0c0818'); px.ell(g, cx, fy, rx, ry, E.shade(color, -.6));
    for (let d = 0; d < 24; d++) { const a = d / 24 * TAU + t * .35 * (d % 2 ? 1 : -1), q = d % 3 === 0 ? color : E.shade(color, -.3); px.dot(g, Math.round(cx + Math.cos(a) * rx * .82), Math.round(fy + Math.sin(a) * ry * .8), q); }
    if (!gone) px.blend(g, .2 + .1 * Math.sin(t * 1.7 + i), 'add', () => px.ell(g, cx, fy, Math.round(rx * .6), Math.max(1, ry - 1), color));
    const cv = B.cv && B.cv.w === vw && B.cv.h === vh ? B.cv : (B.cv = hubCardCanvas(vw, vh)), ga = cv.ga, gb = cv.gb, ox = Math.round(vw / 2), oy = vh - foot;
    B.view.set(0, 16, L.sc, 1);
    ga.clearRect(0, 0, vw, vh); B.rig.draw(ga, ox, oy, B.view);
    gb.globalCompositeOperation = 'source-over'; gb.clearRect(0, 0, vw, vh); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) gb.drawImage(cv.a, dx, dy);
    gb.globalCompositeOperation = 'source-in'; gb.fillStyle = color; gb.fillRect(0, 0, vw, vh); gb.globalCompositeOperation = 'source-over'; gb.drawImage(cv.a, 0, 0);
    const ga0 = g.globalAlpha; g.globalAlpha = ga0 * (gone ? .35 : 1); g.drawImage(cv.b, cx - ox, fy - oy); g.globalAlpha = ga0;
    at.push({ p, cx, top: top + hh - Math.ceil(L.sc * (B.C.dollHeight || 31)) - 4, fy, ry, gone, me, ready, color });   // (its words over its own head: in co-op the heroes differ in height)
  });
  for (const s of at) {
    if (s.me) E.font.text(g, '▼ ' + CAPS(TX('lineup.you')), s.cx, s.top, '#ffd36a', { align: 'center', outline: '#0c0818' });
    E.font.text(g, UI_fit(hubCardName(s.p), cw - 6), s.cx, s.top + lh, s.gone ? '#8a84a0' : E.shade(s.color, .35), { align: 'center', outline: '#0c0818' });
    const sl = s.gone ? CAPS(TX('lineup.state.left')) : s.ready ? CAPS(TX('lineup.state.ready')) : '…';
    E.font.text(g, sl, s.cx, s.fy + s.ry + 3, s.gone ? '#8a84a0' : s.ready ? '#8fe3a0' : '#b8b0d0', { align: 'center', outline: '#0c0818' });
  }
  y += L.rows * (3 * lh + 11 + hh) + L.gap;
  // how to win
  for (const s of L.goalRows) { E.font.text(g, s, Math.round(W / 2), y, '#e8e0f8', { align: 'center', outline: '#0c0818' }); y += lh; }
  says.goal = goal.length; says.goals = goal; says.howto = hubCardHowto();
  y += L.gap;
  // the time left: the seconds, a bar draining against the most it had (held where it stood while paused); paused or
  // starting in its place; under it who asked (paused: how many, where more than this player alone)
  const left = hubCardLeft(), secs = left === null ? 0 : Math.ceil(left / 1000), bw = Math.min(W - 40, 220), bx = Math.round((W - bw) / 2);
  const line = c.starting ? ['lineup.starting', CAPS(TX('lineup.starting')), '#8fe3a0'] : c.paused ? ['lineup.paused', CAPS(TX('lineup.paused')), '#ff9a6a'] : ['lineup.starts_in', CAPS(TX('lineup.starts_in', { count: secs })), secs <= 5 ? '#ffb347' : '#ffd36a'];
  says.time = line[0];
  if (left !== null) K.lastU = K.max > 0 ? clamp(left / K.max, 0, 1) : 0;
  const by = y + lh + 1, u = c.starting ? 1 : left !== null ? K.lastU : K.lastU !== null ? K.lastU : 1;
  px.rect(g, bx, by, bw, 3, '#1a1428'); px.rect(g, bx, by, Math.round(bw * u), 3, c.starting ? '#8fe3a0' : c.paused ? '#7a6a90' : line[2]);
  const asking = ['lineup.asking', CAPS(TX('lineup.asking', { count: c.asking })), '#c8c0d8'];
  const ask = c.paused ? (c.asking > 1 ? asking : null) : c.asked ? ['lineup.asked', CAPS(TX('lineup.asked')), '#ff9a6a'] : c.asking > 0 ? asking : null;
  if (ask) says.ask = ask[0];
  if (ask && L.beside) {   // (one row: the time, then who asks; right to left from the right)
    const w0 = E.font.width(line[1]), w1 = E.font.width(ask[1]), x0 = Math.round((W - w0 - HUB_K_ASK - w1) / 2), O = { outline: '#0c0818' };
    E.font.text(g, line[1], rtl ? x0 + w1 + HUB_K_ASK : x0, y, line[2], O); E.font.text(g, ask[1], rtl ? x0 : x0 + w0 + HUB_K_ASK, y, ask[2], O);
  } else {
    E.font.text(g, line[1], Math.round(W / 2), y, line[2], { align: 'center', outline: '#0c0818' });
    if (ask) E.font.text(g, ask[1], Math.round(W / 2), by + 5, ask[2], { align: 'center', outline: '#0c0818' });
  }
  y += (L.beside ? 1 : 2) * lh + 7 + L.gap;
  // this player's controls, for the device in use: a row only where it ends clear of the buttons
  const by0 = H - 4 - L.bh, over = Math.max(0, y + L.leg.length * L.llh - by0);
  let rowsDrawn = 0;
  for (const l of L.leg) { if (y + L.llh > by0) break; E.font.text(g, l, Math.round(W / 2), y, '#b8b0d0', Object.assign({ align: 'center', outline: false }, L.lf)); y += L.llh; rowsDrawn++; }
  says.legend = rowsDrawn;
  // READY and MORE TIME, side by side at the bottom (right to left: READY on the right); lit under a mouse
  const gapB = 8, fit = (f, keyed) => BT.map(b => E.font.width(b.word + (keyed && b.key ? '  ' + ISO(b.key) : ''), f) + 14);
  let bf = {}, keyed = true, ws = fit(bf, true);
  for (const [f, k] of [[{}, true], [{ font: 'tiny' }, true], [{}, false], [{ font: 'tiny' }, false]]) { ws = fit(f, k); bf = f; keyed = k; if (ws[0] + ws[1] + gapB <= W - 12) break; }
  const wb = Math.max(64, ...ws), seq = rtl ? [1, 0] : [0, 1], m = UI.mouse, mx = m.x - (F.l || 0), my = m.y - (F.t || 0), out = [];
  let bxx = Math.round(W / 2 - (2 * wb + gapB) / 2);
  for (const j of seq) {
    const b = BT[j], x0 = bxx, lit = !b.off && !m.finger && mx >= x0 && mx < x0 + wb && my >= by0 && my < by0 + L.bh, label = b.word + (keyed && b.key ? '  ' + ISO(b.key) : '');
    E.ui.box(g, x0, by0, wb, L.bh, { bg: b.off ? '#242030' : lit ? E.shade(b.color, .25) : b.color, border: lit ? GOLD : '#6a5a88', shadow: false });
    E.font.text(g, label, x0 + wb / 2, UI_ty(by0, L.bh, bf), b.off ? (b.done ? '#8fe3a0' : '#8a84a0') : lit ? '#fff6d8' : '#e8e0f8', Object.assign({ align: 'center', outline: false, shadow: '#05040a' }, bf));
    out.push({ answer: b.answer, x: x0 + (F.l || 0), y: by0 + (F.t || 0), w: wb, h: L.bh, off: b.off }); says[b.answer] = b.id;
    bxx += wb + gapB;
  }
  if (live) { K.buttons = out; K.laid = { W, H, step: L.step, title: L.s, kind: L.kind, legend: rowsDrawn, legendAll: L.legAll, sc: +L.sc.toFixed(2), over, bar: +u.toFixed(3) }; }
}
/** the card as tools and tests read it (window.__ed.hub.card()): up, held (hubCardHeld), shown { cards, frames, first,
 *  start, hold, holdOff, holdFrames: the wall clock's seconds }, taps, the round's mode, play and server, the time left
 *  (ms, null while paused or starting) and the last card's fields, each seat { id, name, color, me, ready, left, character
 *  and pose (its body's) }, each button { answer, x, y, w, h (screen UI pixels), off, cx, cy (its middle, client CSS px) },
 *  says (the lines shown: the kind's, the howto's, the time's, the ask's, each button's; goal and goals the goal lines'
 *  count and words; legend the rows of controls), layout (the last frame on screen: W, H, step, title, kind, legend,
 *  legendAll, sc, over: pixels its bands ran under the buttons, bar: the time bar's share) and faults */
function hubCardState() {
  const K = HUB_K, c = K.card || {}, sc = game.screen, rc = sc.canvas ? sc.canvas.getBoundingClientRect() : { left: 0, top: 0 }, dpr = sc.dpr || 1;
  const cx = x => rc.left + (x * sc.S + sc.OX - Math.round(sc.fx * sc.S)) / dpr, cy = y => rc.top + (y * sc.S + sc.OY - Math.round(sc.fy * sc.S)) / dpr;
  return { up: hubCardUp(), held: hubCardHeld(), shown: Object.assign({}, K.shown), taps: K.taps, mode: HUB.mode, play: HUB.play, server: HUB.server, hud: K.hud ? K.hud.was : null,
    left: hubCardLeft(), paused: !!c.paused, starting: !!c.starting, asking: c.asking | 0, asked: !!c.asked, ready: Array.isArray(c.ready) ? c.ready.slice() : [],
    seats: HUB.players.map(p => { const B = K.bodies.get(p.id); return { id: p.id, name: p.name, color: p.color, me: p.id === HUB.me, ready: (c.ready || []).includes(p.id), left: p.left, character: B ? B.C.id : null, pose: B ? B.pose : null }; }),
    buttons: K.buttons.map(b => ({ answer: b.answer, x: b.x, y: b.y, w: b.w, h: b.h, off: b.off, cx: cx(b.x + b.w / 2), cy: cy(b.y + b.h / 2) })), says: Object.assign({}, K.says), layout: K.laid && Object.assign({}, K.laid), faults: K.faults };
}
