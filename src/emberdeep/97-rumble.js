/* =============================================================================
 * RUMBLE: a controller feels what the screen shows (the engine's input.rumble, scaled by game.settings.rumble: the
 * Vibration slider in Controls, saved by the engine). Every screen shake rumbles in proportion (explosions, slams,
 * meteors, an execution), and the hero's own moments have their own: a blow taken (harder the more life it took), a
 * perfect dodge, an elite's or a boss's fall, a level up, his death. Nothing happens without a controller that can.
 * Turning Shake off in Settings leaves the hero's own moments. What hands do is felt in the hands that did it (RMB_HANDS,
 * by the events of 71-hands.js: a crank's teeth, a landing, a parry, a boss that bucks), and a grip that wears out by
 * rumbleGrip(h, left), called each step by whatever he holds on to. Only that player's pad: online this copy's own hero's,
 * never another's. A pad plays one rumble at a time, the newest: a weaker one lets a stronger run out (RMB_feel). Nobody
 * holds the pad of a hero who plays by himself behind the title (ED.demo): there none shakes. Private names start with
 * RMB_. A DualSense's extras (the light bar, the adaptive triggers, gyro aim, the speaker) follow at the end: DS, DSX,
 * DS_aim, padSfx.
 * ============================================================================= */
const RMB_ = { hitT: new WeakMap(), on: new WeakMap(), grip: new WeakMap() };   // (hitT: each input's last crit tick; on: its rumble now [how strong, until when]; grip: a hero's next pulse)
/** shake the pad of input K, k strong (0 to 1) for s seconds, unless a stronger one still runs there. True when it did */
function RMB_feel(K, k, s) {
  const on = K && RMB_.on.get(K); if (!K || ED.demo || (on && game.real < on[1] && k < on[0]) || !K.rumble(k, s)) return false;
  RMB_.on.set(K, [k, game.real + s]); return true;
}
{ const s0 = game.shake.bind(game); game.shake = n => { s0(n); if (n >= 1.5) for (const K of SPL_shaken()) RMB_feel(K, Math.min(1, n / 8), Math.min(.4, .06 + n * .02)); }; }   // (after 01-tune.js's own wrap)
BUS.on('hurt', e => { const h = e.tgt, K = isHero(h) && heroKeys(h); if (K && e.dmg > 0) RMB_feel(K, .25 + .75 * Math.min(1, e.dmg / (h.maxHp * .25)), .12); });
BUS.on('hit', e => { const K = isHero(e.src) && heroKeys(e.src); if (e.hit && e.hit.crit && K && game.time - (RMB_.hitT.get(K) || 0) > .1) { RMB_.hitT.set(K, game.time); RMB_feel(K, .18, .05); } });   // a crit ticks (ten a second at most, each player's own)
BUS.on('perfectDodge', e => RMB_feel(heroKeys(e && e.h), .35, .1));
BUS.on('kill', e => { const m = e.tgt; if (m && m.team === 'foe' && m.elite && !m.boss) for (const h of eventHeroes('kill', e)) RMB_feel(heroKeys(h), .5, .16); });
BUS.on('friendsClap', ({ h, f }) => { for (const q of [h, f]) if (!q.net) RMB_feel(heroKeys(q), .29, .075); });
BUS.on('heroRaise', ({ h, by, pulled }) => { if (pulled) for (const q of [h, by]) if (q && !q.net) RMB_feel(heroKeys(q), .19, .105); });
BUS.on('bossDown', () => { for (const K of playerKeys()) RMB_feel(K, 1, .6); });
BUS.on('heroLevel', e => RMB_feel(heroKeys(e && e.h), .3, .2));
BUS.on('heroDie', e => RMB_feel(heroKeys(e && e.h), .9, .45));
/* ---------- what hands do (71-hands.js: HND_EVENTS) ---------- */
/** the pad of hero h's own player here: null for no hero, a seat of a bot's and, online, anybody but this copy's own */
const RMB_hand = h => h && isHero(h) && (!ED.net || h === netOwn()) ? heroKeys(h) : null;
/** what an event of hands is to the hero it is about (e.h): e => [how strong, how long], or null. With an m or a thing it happened to that, and was his doing; with
 *  neither it happened to him */
const RMB_his = e => !e.m && !e.thing, RMB_HANDS = {
  seized: e => RMB_his(e) ? [.55, .16] : [.25, .07], freed: e => RMB_his(e) ? [.3, .1] : null, hurled: e => RMB_his(e) ? [.7, .2] : [.35, .09],
  landed: e => RMB_his(e) ? [.14 + .5 * e.k, .05 + .1 * e.k] : null, crashed: e => RMB_his(e) ? [.35 + .6 * e.k, .08 + .16 * e.k] : null, felled: e => RMB_his(e) ? [.6, .18] : null,
  parried: e => RMB_his(e) ? [.6, .06] : [.35, .08], guardBroken: e => RMB_his(e) ? [.8, .2] : [.4, .1],   // (a blade of his thrown back; a guard he broke)
  opened: e => e.how === 'split' ? [.4, .1] : [.16, .05], pulled: e => e.done ? [.45, .12] : [.25, .08], turned: e => [.1 + .16 * e.k, .03], rang: () => [.35, .35],
  mounted: () => [.3, .1], bucked: e => [.3 + .55 * e.k, .12], thrownOff: () => [.8, .25]
};
for (const ev of Object.keys(RMB_HANDS)) BUS.on(ev, e => { const K = RMB_hand(e.h), r = K && RMB_HANDS[ev](e); if (r) RMB_feel(K, r[0], r[1]); });
/** what comes down heavily is felt by everyone near it, the nearer the more (he whom it happened to has felt it already): a gate, a pillar, a boss off his feet; a thrown body less */
function RMB_near(e, k, s) { for (const h of ED.heroes) { const n = h === e.h && RMB_his(e) ? 0 : hndNear(h, e); if (n > .15) RMB_feel(RMB_hand(h), k * n, s); } }
BUS.on('crashed', e => { if (e.k >= .5) RMB_near(e, (e.thing || (e.m && e.m.boss) ? .75 : .35) * e.k, .1 + .2 * e.k); });
BUS.on('toppled', e => RMB_near(e, .9, .45));
/** hero h holds on and his grip wears out: called each step with what is left of it, 1 to 0. From .6 down a pulse in his player's hands, the
 *  next one sooner and stronger, until they let go */
function rumbleGrip(h, left) {
  const w = clamp(1 - left / .6, 0, 1), K = w > 0 && RMB_hand(h); if (!K || game.real < (RMB_.grip.get(h) || 0)) return;
  RMB_.grip.set(h, game.real + .5 - .36 * w); RMB_feel(K, .12 + .5 * w * w, .05 + .05 * w);
}
/* ---------- the DualSense's extras (engine/modules/dualsense.js: nothing at all without a DualSense the player allowed) ----------
 * light bar: the hero's life (teal, amber below 60%, red below 35%, blinking near death; violet in a boss fight while
 * healthy; venom green while poisoned), a white flash on a heavy blow, gold on a level; the ember orange in town, on the
 * title and in menus. Adaptive triggers: L2 (the potion, where it is bound) clicks like a stopper while a potion is
 * left and goes slack with none; R2 (the sixth slot) pushes back while its skill cools or Ember is short, and buzzes
 * while a held skill runs on it; both free in menus and in death. Gyro aim (off at first: Settings, Controls,
 * Controller) fine-tunes the right stick's aim (DS_aim) and pans the passive tree. The speaker plays a potion, a pickup
 * and the small sounds of his own hands (a grip, a lock, a page: sfxAt, 71-hands.js) from the controller (padSfx). The
 * touchpad's click holds the map (INPUT.map: Pad17, beside d-pad ↑), a flick on it turns a panel's tabs (pageStep). No
 * microphone: nothing in a hack-and-slash is voiced. Every extra has another way in, so the game is whole on any controller */
const DS = E.DualSense ? E.DualSense.attach(game, { light: true, triggers: true, gyro: true, speaker: true }) : null;
const DSX = { light: '', flash: 0, flashC: null, l2: '', r2: '', gyro: [0, 0] };
/** a sound from the controller's speaker while the player has it on (else as sfx plays it) */
const padSfx = (name, o) => DS ? DS.speaker(name, o) : sfx(name, o);
/** the right stick's aim (screen direction) with the gyro's fine-tune on top: the tilt moves the aim point up to 40 px
 *  off the stick's, a push of 48 px; dt 0 and a null stick start it over */
function DS_aim(dt, a) {
  const G = DSX.gyro; if (!a || !DS) { G[0] = G[1] = 0; return a; }
  const q = DS.gyroAim(dt), l = Math.hypot(a[0], a[1]) || 1; if (!q[0] && !q[1] && !G[0] && !G[1]) return a;
  G[0] = clamp(G[0] + q[0], -40, 40); G[1] = clamp(G[1] + q[1], -40, 40);
  return [a[0] / l * 48 + G[0], a[1] / l * 48 + G[1]];
}
BUS.on('hurt', e => { const h = e.tgt; if (h && h === ED.hero && e.dmg > h.maxHp * .15) { DSX.flash = .25; DSX.flashC = '#ffffff'; } });
BUS.on('heroLevel', e => { if (heroSeat(e && e.h)) return; DSX.flash = .6; DSX.flashC = '#ffe070'; });   // (player 1's level: the light bar is his pad's)
if (DS) game.hook('input', dt => {
  const h = ED.hero, md = ED.mode, play = !!h && !ED.demo && (md === 'level' || md === 'proving' || md === 'town'), B = ED.boss;
  DSX.flash -= dt;
  const f = h && h.maxHp ? h.hp / h.maxHp : 1;
  const c = !play ? '#ff8a2a' : DSX.flash > 0 ? DSX.flashC : h.dead || !h.alive ? '#5a0a10' : md === 'town' ? '#ff8a2a' : h.st && h.st.poison ? '#6ac03a'
    : f < .2 ? (Math.floor(game.real * 4) % 2 ? '#d8303a' : '#3a0810') : f < .35 ? '#d8303a' : f < .6 ? '#ff8a2a' : B && B.alive && !B.dormant ? '#8a3aff' : '#2f8f86';
  if (c !== DSX.light) { DSX.light = c; DS.light(c); }
  // the triggers, set only when they change: free in menus, in death, when the potion or the sixth slot is bound elsewhere
  const free = !play || UI.modal || !h || h.dead, map = game.input.map, S5 = h && h.slots[5] && REG.skills[h.slots[5]];
  const l2 = free || !map.potion || !map.potion.includes('Pad6') ? null : h.potions > 0 ? { weapon: [.3, .6, .5] } : null;
  const r2 = free || !S5 || !map.s5 || !map.s5.includes('Pad7') ? null : h.act && h.act.hold && h.act.slot === 5 ? { pulse: [0, 12, .4] } : h.cds[S5.id] > 0 || h.ember < skillCost(h, S5) ? { resist: [0, .7] } : null;
  const kl = JSON.stringify(l2), kr = JSON.stringify(r2);
  if (kl !== DSX.l2) { DSX.l2 = kl; DS.trigger('left', l2); }
  if (kr !== DSX.r2) { DSX.r2 = kr; DS.trigger('right', r2); }
});
