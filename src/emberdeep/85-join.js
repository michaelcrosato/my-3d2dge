/* =============================================================================
 * JOINING: two to four players on one device (DESIGN.md, Several heroes; docs/CONTROLS.md; git show c90d6af:docs/HANDOFF-52IN1.md, Part H)
 * The engine's section 10j has the players (game.players, each an input of its own) and the way in (game.allowJoin: Options
 * on a pad no one holds, 2 on the keyboard); 19-heroes.js the list of heroes and the keyboard's halves; 86-party.js the
 * party's rules. Here is how a player gets a hero and how he goes:
 *   the lobby   PLAY TOGETHER on the title: a card for each player, who turns his heroes with left and right and says he is
 *               ready; player 1 starts (a panel of the title's, join). Its rows of choices (JOIN_CHOICES: how to play,
 *               how to see it) show once one has two options
 *   the door    JOIN.at: 'lobby' lets in pads and the keyboard's right half; 'play', from START to the title, pads alone
 *               (2 is player 1's third skill), each choosing his hero in a panel of his own (join-pick) and dropping in
 *   his hero    a save of his own (characterSaveKey(id, seat)), raised by JOIN_catchUp where he is far behind player 1
 *   his panels  opened with his own keys, his alone while open (UI.who; JOIN_tag names him on it); his pause has his way out
 *   his pad     lost, it opens his pause, which the others may then work (JOIN_hand), until it is back or another takes over
 *   his keys    Settings, Controls, Player 2 to 4 (kept beside player 1's: ed:controls:p2)
 * Never in a 52in1 session nor while a scene plays. Private names start with JOIN_; its words are lines (85-join.lines.json:
 * join.*), but the engine's own for how to join (game.joinPrompt) and a lost pad. Alone, nothing here runs.
 * ============================================================================= */
/** at: who may join, 'lobby', 'play' or null (shut); max: how many may play (JOIN_max). picks: each player in the lobby, his input -> { id: his character,
 *  ready }. queue: those who joined in play and have no hero yet, the first of them asked (asked; level: where, ED.L).
 *  lost: players whose pad went and whose pause is due. own: the pad player 1 opened the lobby with, null when it was the
 *  keyboard, the mouse or a finger. swap: a pad just taken up by a player whose own is gone ([the engine's new player, him]).
 *  hush: a card says who joined, the engine's note need not. tell: heroes just in, whose keys are told once they stand in play (told: the sets of buttons versus has told this visit). chosen: the rows' choices. looks: the cards' heroes */
const JOIN = { at: null, max: 4, picks: new Map(), queue: [], asked: null, level: null, lost: [], own: null, swap: null, hush: false, tell: [], told: new Set(), chosen: { mode: 'coop', view: 'same' }, looks: new Map(), going: false };
/** the lobby's rows of choices, each shown once it has two options (versus: Part H-3, the split screen: Part I, push
 *  theirs): what is chosen is JOIN.chosen[id], which START puts in PTY (mode, view) */
const JOIN_CHOICES = [{ id: 'mode', line: 'join.mode', options: [['coop', TX('join.mode.coop')]] }, { id: 'view', line: 'join.view', options: [['same', TX('join.view.same')]] }];
/** is h a player's hero beside player 1 (not a bot's) */
const JOIN_player = h => !!h && !!h.input && game.players.indexOf(h.input) > 0;
/** is the controller this player plays on gone (unplugged, out of power) */
const JOIN_lost = K => K.padIndex === null && (K.device || K.lastDevice) === 'gamepad';
/** whoever can work a panel whose owner's controller is gone: player 1, else the next player with one */
const JOIN_hand = K => game.players.find(q => q !== K && !JOIN_lost(q)) || K;

/* ---------- the door ---------- */
/** open it: 'lobby' or 'play'. keys: may another player take half the keyboard: not twice, and never on a phone or a tablet (a
 *  touch screen with a mouse is a laptop's) */
const JOIN_keys = () => !PTY.half && (!TOUCH.el || matchMedia('(any-pointer: fine)').matches);
/** how many may play: four; in a versus round those who began it, and one more pad only for a player whose own is gone
 *  (JOIN.swap gives it to him) */
const JOIN_max = () => PTY.vs ? game.players.length + (game.players.slice(1).some(JOIN_lost) ? 1 : 0) : 4;
function JOIN_door(at) { JOIN.at = at; JOIN.max = JOIN_max(); game.allowJoin({ max: JOIN.max, keys: at === 'lobby' && JOIN_keys(), onJoin: JOIN_in }); JOIN_spare(); }
/** shut it: every player but the first goes (their heroes have gone before: PTY_end) */
function JOIN_shut() {
  if (!JOIN.at) return; JOIN.at = null; JOIN.asked = null;
  for (let k = game.players.length - 1; k > 0; k--) JOIN_out(game.players[k]);
  JOIN.queue.length = JOIN.lost.length = JOIN.tell.length = 0; JOIN.swap = null; JOIN.picks.clear(); PTY.view = 'same'; game.allowJoin(false); JOIN_spare();
}
/** a pad is player 1's own only where he came on one: while the door is open and he is at the keyboard he reads none, or a
 *  controller picked up off the sofa would turn his hero and walk him about, and its Options open his menu, before its
 *  player has joined */
function JOIN_spare() { game.input.pad = JOIN.at && JOIN.own === null ? null : 'any'; }
/** a player is in (q: his input, the engine's) */
function JOIN_in(q) {
  if (q.pad !== null && q.pad === JOIN.own) { JOIN.own = null; JOIN_spare(); }   // (player 1 went over to the keyboard, and this was his pad)
  q.bindings = JOIN_kept(q);
  if (q.device === 'keyboard') { PTY.half = q; applyControls(false); }
  if (JOIN.at === 'lobby') { JOIN.picks.set(q, { id: JOIN_first(q), ready: false }); JOIN.hush = true; if (PTY.half === q) JOIN_door('lobby'); return; }   // (the door again: the keyboard is taken)
  JOIN.queue.push(q); const gone = game.players.find(p => p !== q && JOIN_lost(p) && ED.heroes.some(h => h.input === p)); if (gone) JOIN.swap = [q, gone];
}
/** a player goes: his input, his half of the keyboard and whatever waited for him */
function JOIN_out(q) {
  const half = PTY.half === q, drop = l => { const i = l.indexOf(q); if (i >= 0) l.splice(i, 1); };
  if (JOIN.asked === q) { JOIN.asked = null; UI.close('join-pick'); }
  game.removePlayer(q); drop(JOIN.queue); drop(JOIN.lost); JOIN.picks.delete(q);
  if (half) { PTY.half = null; applyControls(false); if (JOIN.at === 'lobby') JOIN_door('lobby'); }
}
/** the character a new player starts on: the one he had last time in this seat, else the first nobody has */
function JOIN_first(q) {
  const ids = Object.keys(CHARACTERS), last = (E.store.get('ed:join', null) || {})[q.player], taken = [CHAR.selected].concat([...JOIN.picks.values()].map(p => p.id), ED.mode === 'title' ? [] : ED.heroes.map(h => h.character));
  return ids.includes(last) ? last : ids.find(id => !taken.includes(id)) || ids[0];
}
function JOIN_remember(q, id) { E.store.set('ed:join', Object.assign({}, E.store.get('ed:join', null), { [q.player]: id })); }
/* every step, the door open: player 1's own Options, pads gone and back, and who is next to choose a hero */
game.hook('input', () => {
  if (!JOIN.at) return; const I = game.input, P = game.players;
  if (JOIN.at === 'lobby') {
    if (JOIN.hush) { JOIN.hush = false; game.shownNote = null; }
    if (I.pressed('pause') && I.held.has('Pad9')) { I.suppress('pause'); JOIN_start(); }   // (under "Press Options on a controller" player 1's own is START, never the way out)
  }
  for (const q of P.slice(1)) if (q.padLost) { if (ED.heroes.some(h => h.input === q)) JOIN.lost.push(q); else { JOIN_out(q); sfx('cancel', { vol: .5 }); } }
  if (JOIN.at !== 'play') return;
  if (JOIN.max !== JOIN_max()) JOIN_door('play');
  if (I.padLost && ED.heroes.length > 1) JOIN.lost.push(I);
  if (JOIN.asked) JOIN.asked.suppress('pause');   // (the Options that joined, pressed again, is no way out)
  if (JOIN.swap) { const [q, gone] = JOIN.swap, pad = q.pad; JOIN.swap = null; JOIN_out(q); gone.pad = pad; JOIN_door('play'); game.note(CAPS(TX('join.back', { name: gone.name })), 2); }   // (Options on a pad nobody held while one player's was gone: he has picked up another)
  if (JOIN.asked && !UI.isOpen('join-pick')) { const q = JOIN.asked; JOIN.asked = null; if (ED.L === JOIN.level) JOIN_out(q); }   // (player 1 closed it: he is sent away; a change of place closed it: he is asked again there)
  if (UI.stack.length || talk.open || !PTY_can()) return;
  if (JOIN.tell.length && !(UI.cardT > 0)) { const h = JOIN.tell.shift(); if (PTY.vs) { JOIN.tell.length = 0; JOIN_tellRound(); } else if (ED.heroes.includes(h)) JOIN_keysTip(h); }
  while (JOIN.lost.length) { const q = JOIN.lost.shift(), h = ED.heroes.find(h => heroKeys(h) === q); if (h && JOIN_lost(q)) { UI_openFor(h, 'pause'); game.shownNote = null; return; } }   // (the panel says it: JOIN_padNote)
  if (JOIN.queue.length) { if (PTY.vs) JOIN_out(JOIN.queue[0]); else JOIN_ask(JOIN.queue[0]); }   // (a versus round seats nobody new)
});

/* ---------- a player's hero ---------- */
/** whose save of character id player q plays, 1 to 3: his own seat's, or where a hero in play holds that one (the engine numbers
 *  the players again when one leaves, and a hero keeps the save he came with) the first that is free */
const JOIN_seat = (id, q) => [q.player - 1, 1, 2, 3].find(k => !ED.heroes.some(h => h.saveKey === characterSaveKey(id, k)));
/** the hero of character id for player q: his save, or a new one, caught up with player 1's. The save's key is his for as long
 *  as he plays */
function JOIN_hero(id, q) {
  const seat = JOIN_seat(id, q), h = loadHeroOrNew(id, seat); h.saveKey = characterSaveKey(id, seat); h.input = q; JOIN_catchUp(h, seat); return h;
}
/** a friend more than TUNE.coopBehind levels under player 1 would only fall at his depth: he is raised to that many under,
 *  each slot empty or under that depth's items given one (what he wore goes to his bag; with no room there he keeps it on),
 *  the levels' points spent as the autopilot spends them; his own points stay his to spend, his bag and his skills' places
 *  as he left them. The same every time (PTY_seeded) */
function JOIN_catchUp(h, seat) {
  const lead = ED.hero, level = lead.level - TUNE.coopBehind; if (h.level >= level) return false;
  const bag = h.bag, worn = Object.assign({}, h.gear), own = h.pts; h.bag = []; h.pts = { skill: 0, passive: 0 };
  PTY_seeded('seat:' + seat + ':' + h.character + ':' + level, () => PTY_kit(h, { level, ilvl: Math.max(1, (lead.maxDepth || 1) - TUNE.coopBehind), rarity: [1, 2], R: RNG('seat:' + h.character + ':' + level) }));
  h.pts.skill += own.skill; h.pts.passive += own.passive; h.bag = bag; h.xp = 0;
  let on = false; for (const slot of PTY_SLOTS) if (worn[slot] && h.gear[slot] !== worn[slot]) { if (bag.length < BAG_MAX) bag.push(worn[slot]); else { h.gear[slot] = worn[slot]; on = true; } }
  if (on) { refreshPowers(h); dressHero(h); computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; }
  return true;
}
/** player q, his character chosen, drops in beside the first hero who stands. A bot gives up its place: players sit in the
 *  engine's order, each in his colour */
function JOIN_sit(q, id) {
  for (const b of ED.heroes.slice(1)) if (!JOIN_player(b)) PTY_unseat(b);
  const h = JOIN_hero(id, q); if (!PTY_seat(h, { drop: true })) return false;
  JOIN_remember(q, id); saveHero(h, h.saveKey); JOIN.tell.push(h); return true;
}
/** what a newcomer's keys or buttons do, in his colour: his plate has no room for them. Once for a hero and a device (h.tips,
 *  saved with him), as a tip is told once */
function JOIN_keysTip(h) {
  const q = h.input, id = 'join:keys:' + q.device; h.tips = h.tips || []; if (h.tips.includes(id)) return;
  h.tips.push(id); JOIN_tellKeys(q.name, JOIN_keysOf(q), seatColor(h));
}
const JOIN_keysOf = q => { const k = (a, short) => q.label(a, q.device, { short: !!short }); return { skills: SLOT_ACTS.map(a => k(a, true)).join(' '), dodge: k('dodge'), potion: k('potion'), use: k('interact'), menu: k('pause') }; };
const JOIN_tellKeys = (name, keys, color) => notify(TXCAPS('join.keys', { name }, keys), color, 9);
/** versus' heroes are new every round and their players in a fight: each set of buttons is told once a visit, for all who
 *  have it ('P2 and P3: ...'), the first of them in his colour */
function JOIN_tellRound() {
  const by = new Map(); for (const h of ED.heroes.slice(1)) if (JOIN_player(h)) { const K = JOIN_keysOf(h.input), id = JSON.stringify(K); if (!by.has(id)) by.set(id, { K, names: [], c: seatColor(h) }); by.get(id).names.push(h.input.name); }
  for (const [id, o] of by) if (!JOIN.told.has(id)) { JOIN.told.add(id); JOIN_tellKeys(E.lang.list(o.names), o.K, o.c); }
}
/** h's player leaves: his hero is saved and gone. quiet: the party ends (PTY_end), nobody is left to tell */
function JOIN_leave(h, quiet) {
  const q = h.input, name = seatName(h), c = seatColor(h); if (h.saveKey) saveHero(h, h.saveKey);   // (a hero with no save of his own never writes player 1's)
  if (!quiet) { P.ring(h.x, h.y, 3, 24, c, .45); P.glints(h.x, h.y, 14, 12, '#bff6ff', 16); sfx('warp', { vol: .5 }); }
  PTY_unseat(h); JOIN_out(q); if (!quiet) notify(CAPS(TX('join.left', { name })), c, 3);
}

/* ---------- his panels ---------- */
/** no panel is open: another player's pause, bag, skills or passives key opens his (updateUI, 60-ui-core.js) */
function JOIN_panelKeys() {
  for (const h of ED.heroes.slice(1)) { const K = heroKeys(h); if (K) for (const [act, id] of [['pause', 'pause'], ['bag', 'inventory'], ['skills', 'skills'], ['tree', 'tree']]) if (K.pressed(act)) { UI_openFor(h, id); return; } }
}
/** his pause menu: his own panels, the portal and the way out. Settings and QUIT are player 1's */
function JOIN_pauseItems(h) {
  return [[CAPS(TX('pause.resume')), () => UI.close('pause')], [CAPS(TX('pause.inventory')), () => UI.open('inventory')], [CAPS(TX('pause.skills')), () => UI.open('skills')], [CAPS(TX('pause.passives')), () => UI.open('tree')],
    ED.mode === 'level' ? [CAPS(TX('pause.portal')), () => { UI.closeAll(); openTownPortal(h); }] : null,
    JOIN_player(h) ? [CAPS(TX('join.leave')), () => JOIN_leave(h)] : null].filter(Boolean);
}
/** whose panel it is, in its top left corner (x, y): his name in his colour */
function JOIN_tag(g, x, y) {
  const name = seatName(UI.who), c = seatColor(UI.who), bh = UI_bh(11);
  E.ui.box(g, x + 4, y + 3, E.font.width(name) + 7, bh, { bg: '#0c0818', border: c, shadow: false, gradient: false }); E.font.text(g, name, x + 8, UI_ty(y + 3, bh), c, { outline: false });
}
/** his pause opened by itself: why, at the panel's foot (the middle of it at cx, the foot at y) */
const JOIN_padGone = () => { const K = UI.who && heroKeys(UI.who); return !!K && JOIN_lost(K); };
function JOIN_padNote(g, cx, y) { if (JOIN_padGone()) E.font.text(g, E.t('engine.note.pad_lost'), cx, y - 11 - UI_up(), '#ff9a7a', { align: 'center', outline: false, shadow: '#05040a' }); }

/* ---------- a card: a player, his hero, what his keys do ---------- */
/** the hero a card shows: that character as he is in that seat's save, or the trial hero versus has for him (cached while the
 *  lobby or a choice is open) */
function JOIN_look(id, seat) { const vs = JOIN.at === 'lobby' && JOIN.chosen.mode === 'versus', k = id + ':' + seat + (vs ? ':vs' : ''); let h = JOIN.looks.get(k); if (!h) JOIN.looks.set(k, h = vs ? VS_hero(id) : loadHeroOrNew(id, seat)); return h; }
const JOIN_VIEW = new E.View('join', 'Join' /* not words: a view's name, never shown */, 0, 18, 1);
/** what he plays on, 11 x 7: a controller, a keyboard, a finger's screen */
const JOIN_ICONS = { gamepad: ['..##...##..', '.#########.', '##.#####o##', '#...###o#o#', '##.#####o##', '###.....###', '.#.......#.'], keyboard: ['###########', '#.#.#.#.#.#', '###########', '#.#.#.#.#.#', '###########', '#.#.....#.#', '###########'], touch: ['..#######..', '..#.....#..', '..#.....#..', '..#.....#..', '..#.....#..', '..#######..', '..###.###..'] };
function JOIN_icon(g, id, x, y, c) { JOIN_ICONS[id].forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') px.rect(g, x + i, y + j, 1, 1, row[i] === 'o' ? '#0c0818' : c); }); }
/** an arrow either side of a hero's name (d: -1 the left one), bright where it can be pressed */
const JOIN_arrow = (g, x, y, d, c) => px.poly(g, [[x + d * 3, y], [x - d * 2, y - 4], [x - d * 2, y + 4]], c);
/** a card at (x, y), w x h: seat k's (0 player 1's), S his choice ({ id, ready }) or null where nobody sits yet. q: his
 *  input. step(d): player 1's mouse or finger turns his own hero (his card alone takes a press) */
function JOIN_card(g, x, y, w, h, k, S, q, step) {
  const c = E.PLAYER_COLORS[k], cx = x + Math.round(w / 2), f = UI_tf({ outline: false }), lh = UI_lh(10);
  E.ui.box(g, x, y, w, h, { bg: S ? ['#2a2444', '#15101f'] : ['#16121f', '#100c18'], border: S ? (S.ready ? '#fff6d8' : c) : '#3a3050', shadow: false });
  px.rect(g, x + 2, y + 2, w - 4, 2, S ? c : '#2a2440');
  const named = () => E.font.text(g, 'P' + (k + 1), x + 5, y + 7, S ? c : '#4a4260', { outline: '#0c0818' });   // (the engine's own name for a player, as everywhere else on the screen)
  if (!S) { named(); px.rect(g, cx - 5, y + Math.round(h / 2) - 1, 11, 3, '#4a4260'); px.rect(g, cx - 1, y + Math.round(h / 2) - 5, 3, 11, '#4a4260'); return; }
  const dev = k ? q.device : q.lastDevice === 'mouse' ? 'keyboard' : q.lastDevice; JOIN_icon(g, dev, x + w - 16, y + 7, '#c8c0d8');
  if (dev === 'keyboard' && PTY.half) E.font.text(g, q.moveLabel('keyboard'), x + w - 19, y + 7 + (f.font ? 1 : 0), '#9a90b0', Object.assign({ align: 'right' }, f));   // (whose half)
  // from the foot: what his keys do, his save, his name; the hero in what is left
  const C = CHARACTERS[S.id], rows = k ? (S.ready ? ['', promptText('{key:cancel} ' + TX('join.change'), q)] : [promptText('{key:confirm} ' + TX('join.ready.do'), q), promptText('{key:cancel} ' + TX('join.leave.do'), q)]) : ['', JOIN_set() && dev !== 'touch' ? promptText('{key:confirm} ' + TX('join.start'), q) : ''];   // (player 1's own key for START: not Enter once the keyboard is shared)
  const seat = k ? JOIN_seat(S.id, q) : 0, fy = y + h - 5 - 2 * lh, save = characterSave(S.id, seat), yn = fy - lh - UI_lh(11), hero = JOIN_look(S.id, seat);
  const top = y + 18, foot = yn - 8, sc = clamp((foot - top - 4) / (C.dollHeight || 31), 1, 2.6);
  px.ell(g, cx, foot, Math.round(9 * sc), Math.round(2.6 * sc), '#0c0818'); px.ell(g, cx, foot, Math.round(8 * sc), Math.round(2 * sc), E.shade(c, -.55));
  JOIN_VIEW.set(0, 18, sc); hero.rig.draw(g, cx, foot, JOIN_VIEW); named();   // (over a raised sword)
  rows.forEach((s, i) => { if (s) E.font.text(g, s, cx, fy + i * lh, '#c8c0d8', { align: 'center', outline: false, font: E.font.width(s) > w - 6 ? 'tiny' : undefined }); });
  if (S.ready && k) E.font.text(g, CAPS(TX('join.ready')), cx, fy - 1, '#8affc8', { align: 'center', outline: '#0c0818' });
  const lv = hero.level, kept = save || (JOIN.at === 'lobby' && JOIN.chosen.mode === 'versus'), sv = CAPS(kept ? TX('join.level', { level: NUM(lv) }) : TX('join.new')); E.font.text(g, sv, cx, fy - lh - 2, kept ? '#c8b0ff' : '#8fe3ff', Object.assign({ align: 'center' }, f));
  const name = CAPS(C.name), nf = E.font.width(name) <= w - 24 ? {} : { font: 'tiny' }; E.font.text(g, name, cx, yn + (nf.font ? 1 : 0), C.color, Object.assign({ align: 'center', outline: '#0c0818' }, nf));
  if (!S.ready || !k) { const lit = S.turned > 0 ? S.dir : 0; JOIN_arrow(g, x + 8, yn + 4, -1, lit < 0 ? '#fff6d8' : GOLD); JOIN_arrow(g, x + w - 8, yn + 4, 1, lit > 0 ? '#fff6d8' : GOLD); }
  if (step) for (const d of [-1, 1]) hot(d < 0 ? x : cx, y, Math.ceil(w / 2), h, { label: d < 0 ? 'HERO BEFORE' /* not words */ : 'HERO AFTER' /* not words: the tests' handles, never shown */, click: () => step(d) });
}
/** the cards' heroes breathe, and cheer as their players are ready (q: whose, null player 1) */
function JOIN_pose(dt, S, q) {
  const r = JOIN_look(S.id, q ? JOIN_seat(S.id, q) : 0).rig; S.t = (S.t || 0) + dt; if (S.turned > 0) S.turned -= dt; if (S.cheer > 0) S.cheer -= dt;
  r.update(dt, { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: Math.PI / 2 - .25 + Math.sin(S.t * .6) * .35, pose: S.cheer > 0 ? 'cheer' : null, expr: S.cheer > 0 ? 'shout' : null });
}
/** player's choice S turned by d: the next character, round */
function JOIN_turn(S, d) { const ids = Object.keys(CHARACTERS); S.id = ids[(ids.indexOf(S.id) + d + ids.length) % ids.length]; S.dir = d; S.turned = .15; sfx('select', { vol: .4 }); }

/* ---------- the lobby ---------- */
const JOIN_titleItem = () => HUB.active || ED.staged ? null : [CAPS(TX('join.menu')), () => UI.open('join')];
/** player 1's choice is the title's own character (its CHARACTER): turned here, it is chosen there */
const JOIN_one = { get id() { return CHAR.selected; }, set id(id) { selectCharacter(id); }, ready: true };
/** who has yet to say he is ready */
const JOIN_wait = () => game.players.slice(1).filter(q => !(JOIN.picks.get(q) || {}).ready);
const JOIN_set = () => game.players.length > 1 && !JOIN_wait().length;
/** player 1's rows: the choices with two options or more, START and BACK: [label, what it does, can it] */
function JOIN_rows() {
  return JOIN_CHOICES.filter(C => C.options.length > 1).map(C => [CAPS(TX(C.line, { value: C.options.find(o => o[0] === JOIN.chosen[C.id])[1] })), () => { const i = C.options.findIndex(o => o[0] === JOIN.chosen[C.id]); JOIN.chosen[C.id] = C.options[(i + 1) % C.options.length][0]; sfx('select', { vol: .4 }); }, true])
    .concat([[CAPS(TX('join.start')), JOIN_start, JOIN_set()], [CAPS(TX('join.close')), () => UI.close('join'), true]]);
}
/** its lines under the cards: how to join, then whom START waits for */
function JOIN_lines(w) {
  const n = game.players.length, wait = JOIN_wait(), out = []; if (n < 4) out.push([game.joinPrompt(), '#bff6ff']);
  if (wait.length) out.push([TX('join.waiting', { names: E.lang.list(wait.map(q => q.name)) }), '#c8c0d8']); else if (n < 2 && !JOIN_keys()) out.push([TX('join.touch'), '#c8c0d8']);
  return out.flatMap(([s, c]) => E.font.wrap(s, w).map(t => [t, c]));
}
/** its measures: rows a finger's height by touch, side by side on a phone held on its side (each as wide as its
 *  words need where they are too long for equal ones: ws; two to a row where even that won't do), and two to a row on any
 *  other wide screen where the letters are taller, so the heroes have room to stand; the cards take what is left */
function JOIN_lay(W, H) {
  const n = JOIN_rows().length, side = !!TOUCH.el && !UI_tall(), rh = side ? UI_bh(clamp(UI_finger(), 16, 60)) : UI_rowH(), w = Math.min(W - 8, UI_tall() ? 400 : 460), need = JOIN_rows().map(q => Math.max(30, E.font.width(q[0]) + 8)), left = w - 24 - 6 * (n - 1) - need.reduce((a, b) => a + b, 0), even = Math.floor((w - 24 - 6 * (n - 1)) / n) >= Math.max(...need) - 2, cols = side ? (even || left >= 0 ? n : 2) : E.lang.big && !UI_tall() ? 2 : 1, ws = side && !even && left >= 0 ? need.map(q => q + Math.floor(left / n)) : null, foot = Math.ceil(n / cols) * (rh + 2), lines = 2 * UI_lh(10) + (w < 330 ? UI_lh(10) : 0), room = H - 8 - (TOUCH.el ? UI.frame.barB : 0);
  const card = clamp(room - 21 - 6 - lines - foot - 8, 80, 176); return { w, rh, cols, ws, n, card, lines, h: Math.min(H - 8, 21 + card + 6 + lines + foot + 8) };
}
/** START: player 1's hero as CONTINUE or NEW GAME has him, the others' beside him, and into Emberhold; versus goes its own way */
function JOIN_start() {
  if (!UI.isOpen('join') || !JOIN_set()) { sfx('cancel', { vol: .4 }); return; }
  const Q = game.players.slice(1), I = game.input; if (I.lastDevice === 'gamepad') JOIN.own = I.padIndex;
  const ids = Q.map(q => JOIN.picks.get(q).id); sfx('confirm'); Q.forEach((q, k) => JOIN_remember(q, ids[k]));
  if (JOIN.chosen.mode === 'versus') VS_start([{ id: CHAR.selected }].concat(Q.map((q, k) => ({ id: ids[k], input: q }))));   // (trial heroes, in the Proving Grounds: 87-versus.js)
  else { startGame(!characterSave()); Q.forEach((q, k) => { const h = JOIN_hero(ids[k], q); ED.heroes.push(h); BUS.emit('partyJoin', { h }); }); }
  JOIN.tell.push(...ED.heroes.slice(1));
  PTY.mode = JOIN.chosen.mode; PTY.view = JOIN.chosen.view; JOIN.going = true; JOIN_door('play'); UI.closeAll();
}
UI.def('join', { title: CAPS(TX('join.title')), w: (W, H) => JOIN_lay(W, H).w, h: (W, H) => JOIN_lay(W, H).h,
  open() { const I = game.input; JOIN.looks.clear(); JOIN.picks.clear(); JOIN.going = false; JOIN.own = I.lastDevice === 'gamepad' ? I.padIndex : null; JOIN_door('lobby'); UI.focus = JOIN_rows().length - 2; },   // (on START, under the choices)
  close() {
    JOIN.looks.clear(); if (!JOIN.going) JOIN_shut(); JOIN.going = false;
    const h = ED.hero, t = ED.titleHero; if (ED.mode === 'title' && h && t && h !== t) { h.x = t.x; h.y = t.y; h.facing = h.aim = t.facing; ED.titleHero = h; }   // (the hero he turned to here stands on the title)
  },
  update(dt) {
    const I = game.input, rows = JOIN_rows(); JOIN_pose(dt, JOIN_one, null);
    if (I.repeat('menuLeft')) JOIN_turn(JOIN_one, -1); else if (I.repeat('menuRight')) JOIN_turn(JOIN_one, 1);
    for (const q of game.players.slice(1)) {
      const S = JOIN.picks.get(q); if (!S) continue; JOIN_pose(dt, S, q);
      if (!S.ready && q.repeat('menuLeft')) JOIN_turn(S, -1); else if (!S.ready && q.repeat('menuRight')) JOIN_turn(S, 1);
      else if (!S.ready && (q.pressed('confirm') || q.pressed('start'))) { S.ready = true; S.cheer = 1; sfx('confirm'); }
      else if (q.pressed('cancel')) { sfx('cancel', { vol: .5 }); if (S.ready) S.ready = false; else JOIN_out(q); }
    }
    if (!UI.isOpen('join')) return; UI.keyNav = UI.keyNav || I.pressed('confirm');   // (Enter starts at once, though the mouse opened this)
    menuKeys(rows.length, i => rows[i][1]());
  },
  draw(g, x, y, w, h) {
    const L = JOIN_lay(game.W, game.H), gap = 5, cw = Math.floor((w - 12 - 3 * gap) / 4), x0 = x + Math.floor((w - 4 * cw - 3 * gap) / 2), P0 = game.players, rows = JOIN_rows();
    for (let k = 0; k < 4; k++) JOIN_card(g, x0 + k * (cw + gap), y + 20, cw, L.card, k, k ? JOIN.picks.get(P0[k]) || null : JOIN_one, P0[k], k ? null : d => JOIN_turn(JOIN_one, d));
    let ty = y + 20 + L.card + 6; for (const [s, c] of JOIN_lines(w - 16)) { E.font.text(g, s, x + w / 2, ty, c, { align: 'center', outline: false, shadow: '#05040a' }); ty += UI_lh(10); }
    const bw = L.cols > 1 ? Math.floor((w - 24 - 6 * (L.cols - 1)) / L.cols) : Math.min(w - 24, 200), by = y + h - 6 - Math.ceil(L.n / L.cols) * (L.rh + 2);
    const at = i => { const d = L.ws.slice(0, i).reduce((a, b) => a + b + 6, 12); return E.lang.dir === 'rtl' ? x + w - d - L.ws[i] : x + d; };   // (rows each as wide as its words)
    rows.forEach(([label, fn, can], i) => { const bx = L.ws ? at(i) : L.cols > 1 ? x + 12 + UI_col(i % L.cols, L.cols) * (bw + 6) : x + Math.round((w - bw) / 2); if (button(g, bx, by + Math.floor(i / L.cols) * (L.rh + 2), L.ws ? L.ws[i] : bw, L.rh, label, fn, { focus: UI.focus === i, disabled: !can }) && !UI.keyNav) UI.focus = i; });
  }
});

/* ---------- joining in play: the choice of a hero, a panel of his own ---------- */
function JOIN_ask(q) {
  JOIN.asked = q; JOIN.level = ED.L; JOIN.looks.clear(); JOIN.picks.set(q, { id: JOIN_first(q), ready: false }); UI.by = q;
  UI.open('join-pick'); if (UI.isOpen('join-pick')) game.shownNote = null; else { UI.by = null; JOIN.asked = null; }   // (the panel names him)
}
UI.def('join-pick', { get title() { return CAPS(TX('join.pick', { name: JOIN.asked ? JOIN.asked.name : '' })); }, w: W => Math.min(W - 8, 190), h: (W, H) => Math.min(H - 8, 178),
  close() { UI.by = null; JOIN.looks.clear(); },
  back() { if (JOIN.asked) JOIN_out(JOIN.asked); return true; },   // (○: he thinks better of it; JOIN_out closes this)
  update(dt) {
    const q = JOIN.asked, S = q && JOIN.picks.get(q); if (!S) return; JOIN_pose(dt, S, q);
    if (q.repeat('menuLeft')) JOIN_turn(S, -1); else if (q.repeat('menuRight')) JOIN_turn(S, 1);
    else if (q.pressed('confirm')) { q.consumeAll(); JOIN.asked = null; JOIN.queue.shift(); JOIN.picks.delete(q); UI.close('join-pick'); sfx('confirm'); if (!JOIN_sit(q, S.id)) JOIN_out(q); }
  },
  draw(g, x, y, w, h) { const q = JOIN.asked, S = q && JOIN.picks.get(q); if (S) JOIN_card(g, x + 6, y + 20, w - 12, h - 26, q.player - 1, S, q, null); }
});

/* ---------- Settings, Controls: a page for each player beside player 1 (controlsPage, 61-controls.js) ---------- */
/** their pages: [its id, its name, his input] */
const JOIN_pages = () => JOIN.at === 'play' ? game.players.slice(1).map(q => ['p' + q.player, TX('join.controls.player', { n: NUM(q.player) }), q]) : [];
/** the keys of the keyboard's right half's player: those a menu, the browser or player 1's hand needs are never offered */
const JOIN_KEY = /^(Key[A-Z]|Digit\d|Numpad(\d|Decimal|Add|Subtract|Multiply|Divide)|Shift(Left|Right)|AltRight|Space|Comma|Period|Slash|Semicolon|Quote|Backquote|Backslash|Minus|Equal|Bracket(Left|Right)|Home|End|PageUp|PageDown|Insert|Delete)$/;
/** the codes of his action a on his own device, as they stand */
const JOIN_codes = (q, a) => (q.map[a] || []).filter(c => !/^(Act:|PadAxis)/.test(c) && c.startsWith('Pad') === (q.device === 'gamepad'));
/** may this code be one of his ({ keys }: the right half's; { pad }: any button a binding takes) */
const JOIN_can = { keys: c => JOIN_KEY.test(c), pad: c => bindingCode(c) && c.startsWith('Pad') && !RESERVED_KEYS.has(c) };
/** his bindings ({ action: { keys, pad } }, the engine's input.bindings), kept under his number, and read again as he joins
 *  (a store's word is checked: only codes he could have chosen). Kept here, beside player 1's, not by his input's own
 *  rebind (the engine's playerBindings setting): Emberdeep's Controls page has rules of its own, the halves' among them */
const JOIN_store = q => 'ed:controls:p' + q.player;
function JOIN_keep(q, b) { q.bindings = b; E.store.set(JOIN_store(q), b); if (PTY.half === q) applyControls(false); }
function JOIN_kept(q) {
  const was = E.store.get(JOIN_store(q), null), out = {}; if (!was || typeof was !== 'object') return out;
  for (const [a] of CONTROL_ACTIONS) for (const k of ['keys', 'pad']) { const l = was[a] && was[a][k]; if (Array.isArray(l) && l.length <= 4 && l.every(c => typeof c === 'string' && JOIN_can[k](c))) (out[a] = out[a] || {})[k] = l; }
  if (!out.walk && Object.values(out).some(b => b.keys && b.keys.some(c => PTY_RIGHT.walk.includes(c)))) out.walk = { keys: [] };   // (an action younger than his choice: the key stays what he chose it for)
  return out;
}
const JOIN_rebind = (q, a, codes) => JOIN_keep(q, Object.assign({}, q.bindings, { [a]: Object.assign({}, q.bindings[a], { [q.device === 'gamepad' ? 'pad' : 'keys']: codes }) }));
/** the key or button pressed for c ({ a, q }: setBinding's capture): his, unless it is kept back, does another thing of his, or is
 *  on player 1's half */
function JOIN_bind(c, code) {
  const { a, q } = c, pad = q.device === 'gamepad', name = k => CONTROL_ACTIONS.find(x => x[0] === k)[1];
  if (!JOIN_can[pad ? 'pad' : 'keys'](code)) return formStatus(TX('controls.bind.reserved', { keys: cancelKeys() }));
  if (!pad && Object.values(game.input.map).some(l => l.includes(code))) return formStatus(TX('join.controls.taken', { input: codeLabel(code) }));
  const other = CONTROL_ACTIONS.find(([b]) => b !== a && q.map[b].includes(code)); if (other) return formStatus(TX('controls.bind.conflict', { input: q.codeLabel(code), action: other[1] }));
  const had = JOIN_codes(q, a).filter(k => k !== 'Pad17'); if (code === 'Pad17' && !had.length) return formStatus(TX('controls.bind.touchpad', { action: name(a) }));
  FORM.capture = null; JOIN_rebind(q, a, code === 'Pad17' ? had.concat(code) : [code]); menuRender(); formStatus(TX('controls.bind.saved', { input: q.codeLabel(code) }));
}
function JOIN_controls(el, q) {
  const pad = q.device === 'gamepad'; formElement('p', (pad ? TX('join.controls.pad') : TX('join.controls.keys')) + ' ' + TX('controls.intro.rebind'), el, { class: 'ed-dev-intro' });
  const table = formElement('div', '', el, { class: 'ed-bindings' });
  for (const [a, label] of CONTROL_ACTIONS) {
    const codes = JOIN_codes(q, a); if (pad && MOVE_ACTS.includes(a) && !codes.length) continue;   // (the stick moves)
    const row = formElement('div', '', table, { class: 'ed-binding' }); formElement('strong', label, row);
    const group = formElement('div', '', row), b = formButton(group, codes.map(c => q.codeLabel(c)).join(' / ') || TX('controls.unbound'), () => beginBinding(a, pad ? 'pad' : 'key', q));
    b.setAttribute('aria-label', pad ? TX('controls.bind.aria_pad', { action: label }) : TX('controls.bind.aria_keys', { action: label })); b.dataset.bind = a + ':' + q.name;
    const clear = formButton(group, TX('controls.clear'), () => { JOIN_rebind(q, a, []); menuRender(); }); clear.setAttribute('aria-label', pad ? TX('controls.clear.aria_pad', { action: label }) : TX('controls.clear.aria_key', { action: label }));
  }
  formButton(el, TX('join.controls.reset'), () => { JOIN_keep(q, {}); menuRender(); });
}
