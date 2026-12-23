/* =============================================================================
 * VERSUS: two to four heroes on one device turned on each other in the Proving Grounds, the waves still coming
 * (DESIGN.md, Several heroes; git show c90d6af:docs/HANDOFF-52IN1.md, Part H). The lobby's MODE row starts it (85-join.js); its numbers are
 * knobs (01-tune.js, Versus). PTY.vs is the round (VS_round), null in any other game; each hero's own tally is h.vs.
 *   the heroes   nobody's own: a trial hero each (VS_hero), built the same every time from his character alone, his level,
 *                gear and skills. Player 1's own waits in PTY.saved and comes back as they leave; nothing is saved meanwhile
 *   the blows    whose doing each part of the world's step is (asHero, 19-heroes.js) makes his rivals the targets of every
 *                blow that finds its targets itself (eachEnemy): a share of it lands (vsPvp), at most vsCap of a life, the
 *                shove held to vsKb, nobody knocked flat (VS_blow, dealDamage), no hold longer than vsHold (VS_holds). A hazard
 *                (a keg, a bloater's burst) hurts each hero once, whoever lit it
 *   the count    a fall costs a life; it is a knock-out for the last rival who struck him within vsCredit seconds, whatever
 *                felled him. He drops in again after vsRespawn, clear of his rivals; out of lives he lies there and looks on
 *   the end      one hero left with lives, or vsTime run out (VS_rank): then the result, and a rematch
 * The rules need no screen: VS_step on the world's clock, the falls from the BUS, the end in VS_finish. In a round on 52in1 each player
 * has a screen of his own (98-net.js): the host's copy runs the rules, the others are told the clock, the lives, who fell to whom
 * (VS_fell), who is back where (VS_back) and the end (VS_finish with the host's table), and show them as it does; the hub's own
 * 3-2-1 stands for VS_READY, and its results for the panel. What shows them is at the end: the clock and the scores, 3-2-1, the result panel.
 * Private names start with VS_. Its words are lines (87-versus.lines.json: versus.*).
 * ============================================================================= */
/** the 3-2-1 before anybody may act, and the moment between the end and its panel (seconds) */
const VS_READY = 3, VS_BEAT = 1.6;
/** a hero's corner of the rune circle, by seat: the first two face each other across the screen, then the top and the foot */
const VS_CORNERS = [.75, -.25, -.75, .25].map(k => k * Math.PI);

/* ---------- the round and its heroes ---------- */
/** a round about to begin. seats: who plays it, in seat order ({ id: his character, input: his player's, none for player 1's;
 *  bot: the tests'}). ready: seconds of the 3-2-1 left; t: its clock; n: how many have come back (each gets a place of his
 *  own); over: null, then how it ended ({ why: 'last' | 'time', rank: VS_rank's, t: seconds since }) */
const VS_round = (seats = []) => ({ seats, ready: VS_READY, t: 0, n: 0, over: null });
/** a hero's tally. rise: seconds until he is back (0: he stands, or is out); by: the last rival who struck him ({ h, t });
 *  held, free: VS_holds'; corner: online, whose corner is his (the players' order, whoever is first on a copy) */
const VS_tally = seat => ({ seat, lives: TUNE.vsStocks, ko: 0, falls: 0, rise: 0, by: null, held: 0, free: 0 });
/** the trial hero of a character: the same every time, whoever plays him and whatever came before */
function VS_hero(id) {
  const ch = characterId(id), h = PTY_seeded('versus:' + ch, () => PTY_kit(newHero(ch), { level: TUNE.vsLevel, ilvl: TUNE.vsIlvl, rarity: [2, 2], R: RNG('versus:' + ch) }));
  h.maxDepth = TUNE.vsDepth; return h;   // (the Proving Grounds take their monsters' depth from player 1's)
}
/** a round for these seats, from its first second (a rematch: the same again, in new heroes) */
function VS_start(seats) {
  if (!PTY.vs) PTY.saved = ED.hero;
  PTY.vs = VS_round(seats); PTY.mode = 'versus'; ED.heroes.length = 0;
  for (const s of seats) { const h = VS_hero(s.id); if (s.input) h.input = s.input; if (s.bot) botOn(h); h.vs = VS_tally(s); ED.heroes.push(h); }
  game.go('proving');
}
/* anywhere but the Proving Grounds it is over: everyone goes, and player 1 has his own hero back */
game.hook('enter', name => {
  if (!PTY.vs || name === 'proving') return;
  PTY_end(); const own = PTY.saved; PTY.vs = PTY.saved = PTY.mode = null; ED.hero = own || (name === 'title' ? null : loadHeroOrNew());
});
/** the Proving Grounds, with versus in them where a round is on; the plain scene otherwise */
function VS_scene(S) {
  return Object.assign({}, S, {
    enter(o) { S.enter(o); if (PTY.vs) VS_enter(); },
    update(dt) { const R = PTY.vs; if (R && R.over && R.over.t > VS_BEAT && !UI.stack.length && !ED.round) UI.open('versus'); S.update(dt); }
  });
}
/** each to his corner of the rune circle, all dropping in together, held until GO (in a 52in1 round they stand there: its gate holds the world, and
 *  nobody hangs in the air under the hub's card) */
function VS_enter() {
  const R = PTY.vs, rule = TOUCH.el && !UI_tall() ? null : { name: TX('versus.card.goal'), tip: TX('versus.card.rule', { secs: NUM(TUNE.vsCredit) }), color: '#ff9a3a', plain: true };   // (on a phone held on its side the rule would stand over the 3-2-1)
  ED.heroes.forEach((h, k) => { h.vs = h.vs || VS_tally(null); if (ED.net) h.vs.corner = k; const [x, y] = VS_corner(k); VS_put(h, x, y, ED.round ? 0 : 100); });
  PROVE.next = R.ready + 2; if (SPL.on) SPL_cams(true); else PTY_look();
  showCard(TX('versus.title'), CAPS(TX('versus.card.lives', { count: TUNE.vsStocks }) + '  •  ' + UI_time(TUNE.vsTime)), rule, (ED.round ? VS_READY : R.ready) + 2.5);
}
function VS_corner(k) { const c = ED.L.runes[0], a = VS_CORNERS[k % 4]; return [c.x + Math.cos(a) * c.r, c.y + Math.sin(a) * c.r]; }
/** h drops in at (x, y) from that high, facing the circle's middle (0: he stands there) */
function VS_put(h, x, y, from = 100) {
  const c = ED.L.runes[0]; h.act = null; h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.z = h.vx = h.vy = h.vz = 0; h.dodgeT = 0; h.facing = h.aim = Math.atan2(c.y - y, c.x - x); if (from) dropIn(h, from); else h.inv = 0;
}

/* ---------- a hero's blow on another ---------- */
/** the hero behind a hit on tgt, where that is a rival's; null for a monster's, a hazard's, his own */
function VS_rival(tgt, hit) { if (tgt.team !== 'hero') return null; const s = heroOf(hit.src); return s && s !== tgt ? s : null; }
/** how hard a character strikes a rival (01-tune.js: vsWanderer ...; one without a knob, 1): what makes them a fair match */
const VS_might = h => { const k = TUNE['vs' + capId(h.character)]; return k === undefined ? 1 : k; };
/** such a hit as it lands: never harder a shove than vsKb, nobody flat on his back or in the air; a burn, a poison or a wound
 *  named by its own power has the share of it a blow has */
function VS_blow(hit) {
  const o = Object.assign({}, hit, { up: 0, knockdown: false }); if (o.kb > TUNE.vsKb) o.kb = TUNE.vsKb;
  if (o.statusPower && ['burn', 'poison', 'bleed'].includes(o.status || EL(o.el || 'phys').status)) o.statusPower *= TUNE.vsPvp;
  return o;
}
/** does a pull leave unit u where it is: a hero on a way of his own (dropping in, on a rope, hanging from a lip) */
const VS_still = u => u.team === 'hero' && PTY_rides(u);
/** no hero is held for long: a stun or ice lasts vsHold at most, and for vsFree after it none takes him (a fighter's blows
 *  come four a second, each with a stun of its own) */
function VS_holds(h, dt) {
  const V = h.vs, st = h.st, on = !!(st.stun || st.freeze);
  if (V.free > 0) { V.free -= dt; if (on) { delete st.stun; delete st.freeze; } return; }
  if (!on && !V.held) return;
  V.held += dt; if (on && V.held < TUNE.vsHold) return;
  delete st.stun; delete st.freeze; V.held = 0; V.free = TUNE.vsFree;
}
/** what a monster leaves in versus: a potion now and then, for whoever comes first */
function VS_loot(m) {
  const S = standing(); if (rnd.chance((m.elite ? .35 : .035) * TUNE.potionDrop) && S.some(h => h.potions < h.maxPotions) && ED.drops.length < S.length) dropLoot('potion', m.x, m.y);
}

/* ---------- lives, knock-outs, the clock ---------- */
BUS.on('hit', e => {   // (a rival's blow, or a blast he lit: the next fall is his doing)
  const R = PTY.vs, h = e.tgt; if (!R || !h.vs || !isHero(h)) return; const by = heroOf(e.src) || heroOf(e.hit.by); if (by && by !== h) h.vs.by = { h: by, t: R.t };
}, 'global');
BUS.on('heroDie', ({ h, hit }) => {
  const R = PTY.vs, V = h.vs; if (!R || !V || R.over || ED.net === 'client') return;   // (a client is told: netWords.ko, 98-net.js)
  const s = heroOf(hit && hit.src), last = V.by && R.t - V.by.t <= TUNE.vsCredit ? V.by.h : null, by = s && s !== h ? s : isHero(last) ? last : null;
  V.lives--; V.falls++; V.by = null; V.held = V.free = 0; V.rise = V.lives > 0 ? TUNE.vsRespawn : 0;
  if (by) by.vs.ko++; VS_fell(h, by); if (ED.net) netVersusFell(h, by);
}, 'global');
/** h has fallen, the knock-out of rival by (null: nobody's), and it is said */
function VS_fell(h, by) {
  const name = seatName(h);
  if (by) { notify(CAPS(TX('versus.knocked', { name: seatName(by), rival: name })), seatColor(by), 3); P.text(h.x, h.y, (h.head || 26) + 12, CAPS(TX('versus.ko')), seatColor(by), { bounce: true, scale: 2 }); }
  else notify(CAPS(TX('versus.fell', { name })), seatColor(h), 3);
  if (!h.vs.lives) notify(CAPS(TX('versus.is_out', { name })), seatColor(h), 3);
}
/** one who leaves takes his seat, his summons and what he left burning with him; what he did counts for nobody */
BUS.on('partyLeave', ({ h }) => {
  const R = PTY.vs; if (!R || !h.vs) return; R.seats = R.seats.filter(s => s !== h.vs.seat);
  for (const l of [ED.fx, ED.allies]) for (let i = l.length - 1; i >= 0; i--) if ((l[i].owner || l[i].src || l[i].doer || l[i].h) === h) l.splice(i, 1);
}, 'global');
/** the round's step, after the world's: the 3-2-1, who is back, whether it is over (a client's: netVersusStep) */
function VS_step(dt) {
  const R = PTY.vs; if (!R || ED.mode !== 'proving' || ED.net === 'client') return;
  if (R.ready > 0) {
    const n = Math.ceil(R.ready); R.ready -= dt; if (Math.ceil(R.ready) < n) sfx(R.ready > 0 ? 'blip' : 'confirm', { vol: .6 });
    for (const h of ED.heroes) { h.inv = Math.max(h.inv, .2); if (R.ready > 0 && !h.act) startAction(h, { name: 'VS_ready' /* not words */, moveK: 0, rig: { stance: 'ready' }, update: () => R.ready > 0 }); }   // (down, he stands at guard: heroInput gives nobody his keys yet)
    return;
  }
  if (R.over) { R.over.t += dt; return; }
  const t0 = TUNE.vsTime - R.t; R.t += dt; const t1 = TUNE.vsTime - R.t; VS_ticks(t0, t1);
  for (const h of ED.heroes) { VS_holds(h, dt); if (h.vs.rise > 0 && (h.vs.rise -= dt) <= 0) VS_rise(h); }
  if (ED.heroes.filter(h => h.vs.lives > 0).length < 2) VS_finish('last'); else if (t1 <= 0) VS_finish('time');
}
BUS.on('step', ({ dt }) => VS_step(dt), 'global');
/** the last ten seconds tick (t0, t1: the seconds left before and after a step) */
function VS_ticks(t0, t1) { if (t1 < 10 && Math.ceil(t1) < Math.ceil(t0) && t1 > 0) sfx('blip', { vol: .5 }); }
function VS_rise(h) { const [x, y] = VS_spot(h); VS_back(h, x, y); if (ED.net) netVersusBack(h); }
/** h is back at (x, y): whole, as he began, untouchable for two seconds */
function VS_back(h, x, y) {
  h.vs.rise = 0; reviveHero(h); h.cds = {}; h.dodges = h.maxDodge; VS_put(h, x, y, DWN_on() ? 0 : 100); if (DWN_on()) DWN_appear(h, seatColor(h)); h.inv = 2; h.blinkUntil = game.time + 2; P.ring(x, y, 3, 30, seatColor(h), .5); sfx('warp', { vol: .5 });
}
/** where he comes back: his corner while no rival is within vsSafe of it and the screen holds it beside them, else the first
 *  floor that is as clear of them all (the same in the same round), else the clearest of those asked about */
function VS_spot(h) {
  const S = standing().filter(q => q !== h), clear = (x, y) => Math.min(1e9, ...S.map(q => Math.hypot(q.x - x, q.y - y))), room = PTY_room();
  const held = (x, y) => { if (PTY.view !== 'same' || !S.length) return true; const b = PTY_box(S.map(q => [q.x, q.y]).concat([[x, y]])); return b[0] <= room[0] * .85 && b[1] <= room[1] * .85; };   // (room to step apart, so nobody is gathered back: PTY_leash)
  const own = VS_corner(h.vs.corner === undefined ? heroSeat(h) : h.vs.corner), R = RNG('vs:respawn:' + ED.seedTag + PTY.vs.n++); let best = null, bd = -1;
  if (clear(...own) >= TUNE.vsSafe && held(...own)) return own;
  for (let i = 0; i < 80; i++) { const [x, y] = randomFloor(ED.L, R, {}); if (!PTY_open(ED.L, x, y) || !held(x, y)) continue; const d = clear(x, y); if (d >= TUNE.vsSafe) return [x, y]; if (d > bd) { bd = d; best = [x, y]; } }
  return best || own;
}
/** the table, the best first: [{ h, name, color (his player's, as they are now), place (equals share one), ko, falls, lives,
 *  life: the share of it left }]. Whoever is the last left with lives has won (why 'last'); otherwise the most knock-outs, then
 *  the fewest falls, then the most life */
function VS_rank(why) {
  const L0 = ED.heroes.map(h => ({ h, name: seatName(h), color: seatColor(h), place: 0, ko: h.vs.ko, falls: h.vs.falls, lives: h.vs.lives, life: h.alive && !h.dead ? clamp(h.hp / h.maxHp, 0, 1) : 0 }));
  const left = q => why === 'last' && q.lives > 0 ? 1 : 0, by = (a, b) => left(b) - left(a) || b.ko - a.ko || a.falls - b.falls || b.life - a.life;
  L0.sort(by); L0.forEach((q, i) => { q.place = i && !by(L0[i - 1], q) ? L0[i - 1].place : i + 1; }); return L0;
}
/** it is over: the table as it stands, whatever still falls; the world goes on for a moment, then the panel (a 52in1 round: the hub's results). A
 *  client is given the host's table */
function VS_finish(why, rank = VS_rank(why)) {
  const R = PTY.vs, won = rank.length && rank[0].place === 1 && !(rank[1] && rank[1].place === 1) ? rank[0].h : null; R.over = { why, rank, won, t: 0 };
  for (const h of ED.heroes) { h.vs.rise = 0; h.inv = Math.max(h.inv, VS_BEAT + 1); }
  if (won) { won.cheerT = 1.2; P.glints(won.x, won.y, 20, 14, '#ffe070', 20); P.ring(won.x, won.y, 4, 40, seatColor(won), .5); }
  if (ED.round) NT.top.length = 0; else if (why === 'time') notify(CAPS(TX('versus.time_up')), '#fff2c4', 2);   // (a 52in1 round says it on its band, hubVersusHud, and over it only what was said of the last blow)
  slowMo(.45, 1, 'versus'); A.music('victory');
  if (ED.net === 'host') netVersusEnd();
}

/* ---------- on the screen ---------- */
/** a fallen hero's line: when he is back, that he is out, or nothing (he had a life left as it ended) */
const VS_says = h => !h.vs || (h.vs.lives > 0 && !(h.vs.rise > 0)) ? '' : CAPS(h.vs.lives > 0 ? TX('versus.back_in', { count: Math.ceil(h.vs.rise) }) : TX('versus.out'));
/** his lives: a heart each (five and more: one and their number), w wide, 5 tall, at (x, y) */
const VS_HEART = ['.#.#.', '#####', '#####', '.###.', '..#..'], VS_heart = (g, x, y, c) => VS_HEART.forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] === '#') px.rect(g, x + i, y + j, 1, 1, c); });
const VS_pipsW = h => TUNE.vsStocks > 4 ? 7 + E.font.width(NUM(h.vs.lives), UI_tf()) : 6 * TUNE.vsStocks - 1;
function VS_pips(g, x, y, h) {
  if (!h.vs) return; x = Math.round(x); const n = TUNE.vsStocks, on = '#ff5a6a', off = '#3a2838';
  if (n > 4) { VS_heart(g, x, y, h.vs.lives ? on : off); UI_say(g, NUM(h.vs.lives), x + 7, y - (UI_tv() ? 1 : 0) - UI_nm(NUM(h.vs.lives), UI_tf()), '#ffffff', UI_tf({ outline: '#0c0818' })); return; }
  for (let i = 0; i < n; i++) VS_heart(g, x + i * 6, y, i < h.vs.lives ? on : off);
}
/* over each fallen hero when he is back (in every view of a split); then what is everyone's */
BUS.on('draw', ({ r }) => {
  if (!VS_shows()) return;
  r.overlay(g => {
    for (const h of ED.heroes) if (h.dead && h.vs && r.visible(h.x, h.y, 0, 20, 20, 40)) { const [x, y] = r.w(h.x, h.y, 10); E.font.text(g, VS_says(h), x, Math.round(y) - 22 - UI_up(UI_tf()), h.vs.lives > 0 ? '#ffffff' : '#c8c0d8', UI_tf({ align: 'center', outline: '#0c0818' })); }
  });
  if (!r.viewport) VS_over(r);
}, 'global');
const VS_shows = () => !!PTY.vs && ED.mode === 'proving' && !UI.hideHud && !UI_bare();
/** what is everyone's, once a frame: the clock between the scores, under the wave's line; the 3-2-1 and GO. A split draws it over
 *  every view (SPL_hud), with the round's card, which says the same to each */
function VS_over(r) {
  if (!VS_shows()) return;
  HUD_pass(r, null, (g, f) => {
    const R = PTY.vs, T = SPL.on ? SPL_top(f.W) : null;
    VS_scores(g, f, R, T); if (SPL.on && UI.card && UI.cardT > 0 && !UI.modal) SPL_cardOnce(g, f, T ? SPL_feed(f.W).y + 14 : HUD_under() ? 0 : 44 + 2 * UI_up() + (UI.vsDown || 0), VS_countY(f)); VS_count(g, f, R);
  });
}
/** how far versus' scores stand lower while a wave's boss has its bar over them (VS_boss), and what stands under them, the notices and the card,
 *  with the rows they take online beside it (UI.vsRows) */
const VS_boss = () => PTY.vs && ED.boss && ED.boss.alive && !ED.boss.dormant ? 20 : 0, VS_under = () => PTY.vs ? VS_boss() + (ED.net ? UI.vsRows || 0 : 0) : 0;
/** a chip for each hero (his name, his lives, a sword and his knock-outs), half of them either side of the clock; where the
 *  place's name and the minimap leave them no room, in rows under it. Online, where a name may be twelve letters, two beside the clock and the next two under
 *  them, or one to a row on a screen held upright. T: the column side by side views leave them (SPL_top), else null */
function VS_scores(g, r, R, T) {
  const f = UI_tf(), tf = UI_tf({ shadow: '#05040a', outline: '#0c0818' }), lh = Math.max(9, UI_lh(9)), under = HUD_under() - (HUD_under() ? UI.vsDown || 0 : 0), y0 = T ? T.y + 11 + UI_up() : (under ? under + 3 : 15 + UI_up()) + VS_boss();
  const left = Math.max(0, TUNE.vsTime - R.t), late = left < 10 && !R.over, clock = UI_time(Math.ceil(left)), cw = E.font.width(clock) + 10, gap = 7;
  const chips = ED.heroes.map(h => { const n = seatName(h), k = NUM(h.vs.ko), nw = E.font.width(n, f), pw = VS_pipsW(h); return { h, n, k, nw, pw, w: nw + 3 + pw + 3 + 9 + E.font.width(k, f) }; }), wide = l => l.reduce((a, c) => a + c.w + gap, -gap);
  const lx = T ? T.x - T.w / 2 : 5 + (UI.hudLeftW || 0) + 5, rx = T ? T.x + T.w / 2 : r.W - 82, room = T ? T.w : r.W - 8, half = Math.ceil(chips.length / 2), cx = Math.round(r.W / 2), A0 = chips.slice(0, half), B0 = chips.slice(half), one = cx - cw / 2 - wide(A0) >= lx && cx + cw / 2 + wide(B0) <= rx;
  const ny = (s, y) => y + (f.font ? 1 : 0) - (E.font.covers(s, f) ? UI_px(f) : UI_mid(f));   // (a name or a count beside its hearts: the pixel font's letters in their English place, a taller name's row round it)
  const draw = (c, x, y) => {
    px.blend(g, c.h.vs.lives > 0 ? 1 : .45, 'normal', () => { UI_say(g, c.n, x, ny(c.n, y), seatColor(c.h), tf); VS_pips(g, x + c.nw + 3, y + 1, c.h); UI_glyph(g, 'sword', x + c.nw + c.pw + 6, y - 1, '#d8dcf0'); UI_say(g, c.k, x + c.nw + c.pw + 15, ny(c.k, y), '#ffffff', tf); });
  };
  UI_say(g, clock, cx, y0 - UI_nm(clock), late && Math.floor(game.real * 4) % 2 ? '#ffffff' : late ? '#ff7a5a' : '#fff2c4', { align: 'center', shadow: '#05040a', outline: '#0c0818' });
  UI.vsDown = one ? 0 : 11 + UI_up() + (wide(chips) <= room ? 0 : lh);   // (what stands below the touch buttons stands below these too: HUD_under)
  UI.vsRows = 0;
  if (ED.net && !one) {
    const most = Math.max(...chips.map(c => c.w)), side = Math.min(cx - cw / 2 - lx, rx - cx - cw / 2), pair = most <= side, mid = clamp(cx, lx + most / 2, Math.max(lx + most / 2, rx - most / 2)); UI.vsDown = 0;
    chips.forEach((c, i) => pair ? draw(c, Math.round(i % 2 ? cx + cw / 2 : cx - cw / 2 - c.w), y0 + (i >> 1) * lh) : draw(c, Math.round(mid - c.w / 2), y0 + 11 + UI_up() + i * lh));
    UI.vsRows = pair ? (Math.ceil(chips.length / 2) - 1) * lh : 2 + UI_up() + chips.length * lh; return;
  }
  if (one) { let x = Math.round(cx - cw / 2 - wide(A0)); for (const c of A0) { draw(c, x, y0); x += c.w + gap; } x = Math.round(cx + cw / 2); for (const c of B0) { draw(c, x, y0); x += c.w + gap; } return; }
  const rows = wide(chips) <= room ? [chips] : [A0, B0]; rows.forEach((l, i) => { let x = Math.round(cx - wide(l) / 2); for (const c of l) { draw(c, x, y0 + 11 + UI_up() + i * lh); x += c.w + gap; } });
}
/** its top: a little under the middle; over views one above another, in the head of the lower ones, clear of the upper ones'
 *  HUD and of a grid's maps */
function VS_countY(r) {
  const v = SPL.on && SPL.layout !== 'columns' && game.viewports.find(q => q.y > 0); if (!v) return Math.round(r.H * .56);
  return v.y - UI.frame.t + (SPL.layout === 'grid' && SPL_size(v).map ? 62 : 14);
}
function VS_count(g, r, R) {
  const go = R.ready <= 0 && R.t < .8, cx = Math.round(r.W / 2); if (!(R.ready > 0) && !go || UI.modal || ED.round) return;   // (a 52in1 round's is the hub's clock: hubCount, 98-hub.js)
  const s = go ? CAPS(TX('versus.go')) : NUM(Math.ceil(R.ready)); const y = VS_countY(r); let k = 6; while (k > 2 && E.font.width(s, { scale: k }) > r.W - 16) k--;
  if (E.lang.big) while (k > 2 && y + HUD_numH(s, k) > (SPL.on ? r.H : UI.barTop || r.H) - 3) k--;   // (clear of the skill bar, in a language whose GO is drawn taller)
  E.font.title(g, s, cx, y - UI_nm(s, { scale: k }), { scale: k, colors: go ? ['#e8fff0', '#8fe3a0', '#2a9a5a'] : ['#fff6c8', '#ffd36a', '#e07a2a'], outline: '#1a0c10', depth: Math.ceil(k / 2), depthColor: go ? '#14402a' : '#6a2a1a', align: 'center' });
}

/* ---------- the result: who won, the table, again or the title (player 1's panel) ---------- */
const VS_RES = { t: 0, figs: [], focus: 0 }, VS_FIG = 56;
/** its measures: a row a hero, the choices a finger tall by touch, one under the other on a screen held upright */
function VS_lay() { const n = PTY.vs && PTY.vs.over ? PTY.vs.over.rank.length : 0, rh = DTH_rh(), k = UI_tall() ? 2 : 1, row = UI_lh(12), head = UI_lh(9, UI_tf()); return { n, rh, k, row, head, h: 20 + VS_FIG + head + 2 + n * row + 8 + k * (rh + 4) + 4 }; }
UI.def('versus', { get title() { const o = PTY.vs && PTY.vs.over; return !o ? '' : CAPS(o.won ? TX('versus.result.winner', { name: o.rank[0].name }) : TX('versus.result.draw')); },
  w: W => Math.min(W - 8, UI_tall() ? 300 : 270), h: (W, H) => Math.min(H - 8, VS_lay().h),
  open() { VS_RES.t = 0; VS_RES.focus = 0; VS_RES.figs = PTY.vs.over.rank.map(q => VS_hero(q.h.character)); NT.top.length = NT.quick.length = 0; },   // (what was said of the last blow would stand over the title) (figures of their own: the world behind keeps its heroes as they stand)
  close() { VS_RES.figs = []; }, back: () => true,   // (as a fall's panel: it asks for a choice)
  update(dt) {
    const K = UI_in(), V = VS_RES, o = PTY.vs.over; V.t += dt;
    V.figs.forEach((h, i) => { const top = o.rank[i] && o.won === o.rank[i].h; h.rig.update(dt, { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: Math.PI / 2 - .2 + Math.sin(V.t * .7 + i) * .25, pose: top && V.t % 3 < 1.8 ? 'cheer' : null, expr: top ? 'shout' : null }); });
    if (V.t < .7) { K.consumeAll(); return; }   // (a blow pressed as it ended is no answer)
    if (['menuLeft', 'menuRight', 'menuUp', 'menuDown'].some(a => K.repeat(a))) { V.focus = 1 - V.focus; UI.keyNav = true; sfx('select', { vol: .4 }); }
    if (K.pressed('confirm')) { K.consumeAll(); VS_choices()[V.focus][1](); }
  },
  draw(g, x, y, w) {
    const o = PTY.vs && PTY.vs.over, L0 = VS_lay(), f = UI_tf({ outline: false }), cx = x + w / 2; if (!o) return;
    const N = o.rank.length, step = Math.min(64, (w - 20) / Math.max(1, N)), foot = y + 20 + VS_FIG - 6;
    o.rank.forEach((q, i) => {
      const fx = Math.round(cx + (i - (N - 1) / 2) * step), top = q.place === 1, sc = (top ? 46 : 36) / (characterOf(q.h).dollHeight || 31), c = q.color, fig = VS_RES.figs[i]; if (!fig) return;
      px.ell(g, fx, foot, Math.round(9 * sc), Math.round(2.6 * sc), '#0c0818'); px.ell(g, fx, foot, Math.round(8 * sc), Math.round(2 * sc), E.shade(c, top ? -.25 : -.55)); JOIN_VIEW.set(0, 18, sc); fig.rig.draw(g, fx, foot, JOIN_VIEW);
    });
    // the table: the place, the player and his hero, then the three counts, each under its word: as far apart as the words
    // need (a longer language's: 7 pixels between two, and inside the rows' band); right to left the whole of it turned round (X: a place counted from the side it starts)
    const ty = y + 20 + VS_FIG, rtl = E.lang.dir === 'rtl', X = d => rtl ? x + w - d : x + d, from = o => rtl ? Object.assign({}, o, { align: 'right' }) : o, pw = VS_pipsW(o.rank[0].h);
    const heads = [TX('versus.ko'), TX('versus.result.falls'), TX('versus.result.lives')].map(CAPS), hw = heads.map(s => E.font.width(s, f)), c2 = w - Math.max(12 + pw / 2, 7 + hw[2] / 2), c1 = Math.min(w - 61, c2 - (hw[2] + hw[1]) / 2 - 7), cols = [Math.min(w - 106, c1 - (hw[1] + hw[0]) / 2 - 7), c1, c2];
    heads.forEach((s, i) => E.font.text(g, s, X(cols[i]), ty, '#8a80a8', Object.assign({ align: 'center' }, f)));
    o.rank.forEach((q, i) => {
      const ry = ty + L0.head + 2 + i * L0.row, c = q.color, top = q.place === 1, name = q.name, nw = E.font.width(name), who = CAPS(characterOf(q.h).name), O = { outline: false, shadow: '#05040a' }, mid = Object.assign({ align: 'center' }, O);
      px.blend(g, top ? .5 : .3, 'normal', () => px.rect(g, x + 6, ry - 2, w - 12, L0.row - 1, top ? '#4a3a60' : '#2a2440')); px.rect(g, rtl ? x + w - 8 : x + 6, ry - 2, 2, L0.row - 1, c);
      E.font.text(g, NUM(q.place), X(16), ry, top ? GOLD : '#9a90b0', mid); E.font.text(g, name, X(24), ry, c, from(O)); const room = cols[0] - 12 - (28 + nw), wf = E.font.width(who) <= room ? O : Object.assign({ font: 'tiny' }, O);
      E.font.text(g, UI_fit(who, room, wf), X(28 + nw), ry + (wf.font && !E.lang.big ? 1 : 0), characterOf(q.h).color, from(wf));
      E.font.text(g, NUM(q.ko), X(cols[0]), ry, '#fff6d8', mid); E.font.text(g, NUM(q.falls), X(cols[1]), ry, '#c8c0d8', mid); VS_pips(g, X(cols[2]) - Math.ceil(pw / 2), ry + 1 + UI_mid(), q.h);
    });
    const C = VS_choices(), by = ty + L0.head + 2 + L0.n * L0.row + 6, bw = L0.k > 1 ? w - 20 : Math.floor((w - 26) / 2);
    C.forEach(([label, fn, can], i) => { if (button(g, x + 10 + (L0.k > 1 ? 0 : UI_col(i, 2) * (bw + 6)), by + (L0.k > 1 ? i * (L0.rh + 4) : 0), bw, L0.rh, label, fn, { focus: VS_RES.focus === i, disabled: !can }) && !UI.keyNav) VS_RES.focus = i; });
  } });
/** [label, what it does, can it]: the same heroes again (two players at least), or home */
function VS_choices() {
  const R = PTY.vs, can = R.seats.length > 1;
  return [[CAPS(TX('versus.result.rematch')), () => { if (!can) { sfx('cancel', { vol: .4 }); return; } UI.closeAll(); VS_start(R.seats); }, can], [CAPS(TX('versus.result.home')), () => { UI.closeAll(); game.go('title'); }, true]];
}
JOIN_CHOICES[0].options.push(['versus', TX('versus.mode')]);
