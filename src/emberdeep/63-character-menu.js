/* =============================================================================
 * THE CHARACTER SELECT: NEW GAME on the title opens it (the panel `characters`). A card for each hero (18-characters.js), standing in his own light, dressed as his save has him; the one chosen goes
 * through his moves, and under the cards stand his words, the skills he starts with (their tooltips tell of them) and what can be done: BEGIN where he has no game yet, else CONTINUE, or START
 * OVER, which asks for a second press, since the game he has is lost by it; and GALLERY, to look him over first. Every hero keeps a game of his own, so choosing another loses nothing, and
 * nothing is chosen until one of these is pressed: Back leaves the title as it was.
 *   Left and right (a flick, a tap on a card) turn from hero to hero, up and down go through what can be done, Enter (✕) does it. Where a screen is too narrow for all of them the cards
 *   move along. Its words are lines (63-character-menu.lines.json: chooser.*); a hero's own (name, title, story, style, menuNotes) are his spec's. Private names start with CHS_.
 * ============================================================================= */
/** a hero chosen for good: kept, and he is player 1's from here on */
function selectCharacter(id) {
  CHAR.selected = characterId(id); E.store.set('ed:character', CHAR.selected); ED.hero = loadHeroOrNew(CHAR.selected); ED.savedLevel = null; return true;
}
/** id: whose card is lit; t: his time in it; sure: START OVER waits for its second press, since when; looks: the heroes on the cards; dir, turned: the last turn, for its slide */
const CHS = { id: null, t: 0, sure: 0, looks: new Map(), dir: 0, turned: 0, L: null };
const CHS_VIEW = new E.View('character', 'Hero' /* not words: a view's name, never shown */, 0, 18, 1);
const CHS_ids = () => Object.keys(CHARACTERS);
const CHS_look = id => { let h = CHS.looks.get(id); if (!h) CHS.looks.set(id, h = loadHeroOrNew(id)); return h; };
function CHS_turn(d) { const ids = CHS_ids(); CHS_pick(ids[(ids.indexOf(CHS.id) + d + ids.length) % ids.length], d); }
function CHS_pick(id, d = 0) { if (id === CHS.id) return; Object.assign(CHS, { id, t: 0, sure: 0, dir: d, turned: .16 }); UI.focus = 0; sfx('select', { vol: .5 }); }
/** what can be done with hero id: [words, what it does, red] */
function CHS_acts(id) {
  const save = characterSave(id), go = fresh => () => { selectCharacter(id); UI.closeAll(); startGame(fresh, fresh && CHS.sure > 0); }, look = [CAPS(TX('chooser.gallery')), () => { selectCharacter(id); UI.closeAll(); game.go('gallery'); }];
  if (!save && SAV_blocked(id)) return [CHS.sure > 0 ? [CAPS(TX('chooser.replace')), go(true), true] : [CAPS(TX('chooser.over')), () => { CHS.sure = 4; }], look];
  if (!save) return [[CAPS(TX('chooser.begin')), go(true)], look];
  return [[CAPS(TX('chooser.continue')), go(false)], CHS.sure > 0 ? [CAPS(TX('chooser.sure', { level: NUM(save.level || 1) })), go(true), true] : [CAPS(TX('chooser.over')), () => { CHS.sure = 4; }], look];
}
/** the hero of a card as this moment has him: the lit one goes through standing, running, his dodge and a spell, 2.5 s each; the others stand and breathe */
function CHS_pose(id, on, dt) {
  const h = CHS_look(id), C = CHARACTERS[id], t = CHS.t, part = on ? Math.floor(t / 2.5) % 4 : 0, u = t % 2.5;
  const s = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: on ? Math.PI / 2 - .3 + Math.sin(t * .5) * .55 : Math.PI / 2 - .25, pose: part === 3 ? 'cast' : null };
  if (part === 1) Object.assign(s, { run: 1, vx: Math.cos(s.facing) * 65, vy: Math.sin(s.facing) * 65 }); if (part === 2 && u < .7) { s.dash = true; if (!C.ownLayers) s.flip = u / .7; }
  if (on && C.preview) Object.assign(s, C.preview(h, part, t)); h.rig.update(dt, s);   // (a hero's own: Codex's finale and its pages, Dan's roar)
}
/** its measures: cards (each [id, x, w]), ch their height, more: do they run on past an edge; words: the column of his words; acts: the buttons' [x, y, w], rh the height of one. Held
 *  upright the words and the buttons go under the cards; on a wide screen the buttons stand beside the words, or, where that leaves the heroes no height (a phone on its side), beside the cards */
function CHS_lay(x, y, w, h) {
  const ids = CHS_ids(), n = ids.length, t = RWS_thumb(), tall = UI_tall(), gap = 5, rh = Math.max(UI_bh(UI_tv() ? 18 : 16), Math.min(t, 60)), acts = CHS_acts(CHS.id).length, all = acts * (rh + 3), foot = t ? 0 : UI_lh(UI_tv() ? 10 : 8), bot = y + h - 5 - foot;
  const left = h - 28 - foot, beside = !tall && left - Math.max(all + 6, 78) < 100, ch = beside ? Math.max(all, left - 64) : clamp(left - (tall ? 96 + all : Math.max(all + 6, 78)), 70, tall ? 230 : 210), top = y + 20 + ch + 5, bw = tall ? w - 20 : clamp(Math.round(w * .3), 104, 150);
  const cw0 = w - 12 - (beside ? bw + 8 : 0), fit = clamp(Math.floor((cw0 + gap) / (96 + gap)), 1, n), more = fit < n, room = cw0 - (more ? 24 : 0), cw = Math.min(170, Math.floor((room - gap * (fit - 1)) / fit)), from = clamp(ids.indexOf(CHS.id) - (fit >> 1), 0, n - fit), x0 = x + 6 + (more ? 12 : 0) + Math.floor((room - fit * cw - (fit - 1) * gap) / 2);
  return { cards: ids.slice(from, from + fit).map((id, i) => [id, x0 + i * (cw + gap), cw]), ch, cw0, more, rh, top, bot, foot, words: tall ? [x + 10, top + 4, w - 20, bot - top - 8 - all] : [x + 12, top + 4, w - (beside ? 24 : bw + 34), bot - top - 7],
    acts: tall ? [x + 10, bot - all, bw] : beside ? [x + w - bw - 7, y + 20 + ((ch - all + 3) >> 1), bw] : [x + w - bw - 10, top + Math.max(3, ((bot - top - all) >> 1)), bw] };
}
function CHS_card(g, id, x, y, w, h) {
  const C = CHARACTERS[id], on = id === CHS.id, hero = CHS_look(id), save = characterSave(id), T = E.tones(C.color), cx = x + (w >> 1), names = UI_lh(9) + UI_lh(UI_tv() ? 9 : 7) + 8, foot = y + h - names - 9, sc = clamp((foot - y - 12) / (C.dollHeight || 31), .8, 3.4), t = CHS.t;
  const over = hot(x, y, w, h, { label: C.name, click: () => CHS_pick(id, Math.sign(CHS_ids().indexOf(id) - CHS_ids().indexOf(CHS.id))) }) && !UI.keyNav && !on;
  E.ui.box(g, x, y, w, h, { bg: on ? ['#241c40', '#0e0a1a'] : over ? ['#1c1632', '#0c0916'] : ['#151027', '#0a0712'], border: on ? GOLD : over ? '#6a5a88' : '#332a4c', shadow: false });
  // his light from above, the circle he stands in, and sparks rising through it
  px.blend(g, on ? .13 + .02 * Math.sin(t * 2) : .04, 'add', () => { px.poly(g, [[cx - w * .1, y + 2], [cx + w * .1, y + 2], [cx + w * .4, foot + 2], [cx - w * .4, foot + 2]], C.color); px.poly(g, [[cx - w * .05, y + 2], [cx + w * .05, y + 2], [cx + w * .24, foot + 2], [cx - w * .24, foot + 2]], C.color); });
  const rx = Math.min(w * .4, 16 * sc), ry = rx * .3; px.ell(g, cx, foot, rx + 1, ry + 1, '#0a0814'); px.ell(g, cx, foot, rx, ry, on ? E.shade(C.color, -.72) : '#1a1530');
  for (const [k, turn] of [[1, .25], [.76, -.35]]) for (let i = 0; i < 44; i++) { const a = i / 44 * TAU + (on ? t * turn : 0); if (k < 1 && i % 4 === 3) continue; px.dot(g, cx + Math.cos(a) * rx * k, foot + Math.sin(a) * ry * k, on ? (i % 11 ? T.base : T.hi) : '#3a3054'); }
  if (on) for (let i = 0; i < 9; i++) { const u = (t * (.16 + (i % 3) * .05) + i * .37) % 1, px0 = cx + Math.sin(i * 2.4 + t * .4) * rx * .9; px.blend(g, (1 - u) * .9, 'add', () => px.dot(g, px0, foot - u * (foot - y) * .8, i % 2 ? T.lt : '#ffd9a0')); }
  px.blend(g, .5, 'normal', () => px.ell(g, cx, foot, 6 * sc, 1.9 * sc, '#05030a')); CHS_VIEW.set(0, 18, sc); const slide = on && CHS.turned > 0 ? Math.round(CHS.dir * CHS.turned * 60) : 0;
  g.save(); g.beginPath(); g.rect(x + 1, y + 1, w - 2, h - 2); g.clip(); g._c = null; try { hero.rig.draw(g, cx + slide, foot, CHS_VIEW); } finally { g.restore(); g._c = null; }
  if (!on) px.blend(g, over ? .25 : .5, 'normal', () => px.rect(g, x + 1, y + 1, w - 2, foot + ry + 2 - y, '#0b0815'));
  // his name, and the game he has
  const f = UI_tf({ align: 'center' }), yn = y + h - names, s = CAPS(save ? TX('chooser.saved', { level: NUM(save.level || 1), depth: NUM(save.maxDepth || 1) }) : SAV_blocked(id) ? TX('chooser.unreadable') : TX('chooser.new'));
  px.rect(g, x + 6, yn - 3, w - 12, 1, on ? T.deep : '#241d3a'); RWS_txt(g, UI_fit(CAPS(C.name), w - 6), cx, yn + 1, on ? T.lt : '#8a80a8', { align: 'center' }); RWS_txt(g, UI_fit(s, w - 4, f), cx, yn + 2 + UI_lh(9), save ? (on ? '#d8c8ff' : '#6a6088') : on ? '#8fe3ff' : '#56506e', f);
}
/** his words in the column [x, y, w, h]: his title, his story, how he fights, the skills he starts with; and, whole sentences of them as far as there is room, his own notes */
function CHS_words(g, [x, y, w, h]) {
  const C = CHARACTERS[CHS.id], T = E.tones(C.color), lh = UI_lh(9), tf = UI_tf(), tl = UI_lh(tf.font ? 7 : 9, tf); let yy = y; RWS_txt(g, UI_fit(C.title, w), x, yy, T.lt); yy += lh + 1;
  const say = E.font.wrap(C.desc, w), small = say.length > 3 && !UI_tall() && !UI_tv(), D = small ? E.font.wrap(C.desc, w, { font: 'tiny' }) : say; D.forEach((s, i) => RWS_txt(g, s, x, yy + i * (small ? 7 : lh), '#e8e0f8', small ? { font: 'tiny' } : {})); yy += D.length * (small ? 7 : lh) + 3;
  for (const s of E.font.wrap(CAPS(C.style), w, tf)) { RWS_txt(g, s, x, yy, '#9a8fb8', tf); yy += tl; } yy += 3;
  if (yy + 18 <= y + h) { C.skills.filter(id => REG.skills[id]).slice(0, Math.floor((w + 3) / 21)).forEach((id, i) => { const ix = x + i * 21; E.ui.box(g, ix, yy, 18, 18, { bg: '#0c0818', border: '#4e4470', shadow: false, gradient: false }); drawSkillIcon(g, id, ix + 1, yy + 1, 1); hot(ix, yy, 18, 18, { label: REG.skills[id].name, tip: () => skillTip(CHS_look(CHS.id), id) }); }); yy += 22; }
  const notes = (C.menuNotes ? [].concat(C.menuNotes(C)) : []).flatMap(s => String(s).match(/[^.!?]+[.!?]+(\s|$)|.+$/g) || []); let text = '';
  for (const s of notes) { const next = text + s; if (yy + E.font.wrap(next, w, tf).length * tl > y + h + 1) break; text = next; } if (text) E.font.wrap(text, w, tf).forEach((s, i) => RWS_txt(g, s, x, yy + i * tl, '#b8a8d8', tf));
}
UI.def('characters', { title: CAPS(TX('chooser.title')), captureKeys: true, w: W => Math.min(W - 8, UI_tall() ? 420 : 500), h: (W, H) => Math.min(H - 8 - (TOUCH.el ? UI.frame.barB : 0), UI_tall() ? 480 : 330),
  open() { Object.assign(CHS, { id: CHAR.selected, t: 0, sure: 0, turned: 0 }); CHS.looks.clear(); UI.focus = 0; }, close() { CHS.looks.clear(); },
  back() { if (CHS.sure > 0) { CHS.sure = 0; return true; } return false; }, flicks(dir) { CHS_turn(dir === 'left' ? 1 : -1); return true; }, wheel(d) { CHS_turn(d > 0 ? 1 : -1); },
  update(dt) {
    const K = UI_in(); CHS.t += dt; if (CHS.sure > 0) CHS.sure -= dt; if (CHS.turned > 0) CHS.turned -= dt; for (const id of CHS_ids()) CHS_pose(id, id === CHS.id, dt);
    const d = K.repeat('menuLeft') ? -1 : K.repeat('menuRight') ? 1 : pageStep(); if (d) { UI.keyNav = true; CHS_turn(d); return; }
    const A = CHS_acts(CHS.id), was = UI.focus; UI.keyNav = UI.keyNav || K.pressed('confirm'); UI.focus = clamp(UI.focus, 0, A.length - 1); menuKeys(A.length, i => { sfx('confirm'); A[i][1](); }); if (UI.focus !== was && CHS.sure > 0) CHS.sure = 0;   // (Enter begins at once, though the mouse opened this)
  },
  draw(g, x, y, w, h) {
    const L = CHS.L = CHS_lay(x, y, w, h); for (const [id, cx, cw] of L.cards) CHS_card(g, id, cx, y + 20, cw, L.ch);
    if (L.more) for (const d of [-1, 1]) { const ax = d < 0 ? x + 10 : x + 6 + L.cw0 - 5, t = Math.max(16, RWS_thumb()); RWS_arrow(g, ax, y + 20 + (L.ch >> 1), d, GOLD); hot(d < 0 ? x : x + 6 + L.cw0 - t, y + 20, t, L.ch, { label: d < 0 ? 'hero before' /* not words */ : 'hero after' /* not words: handles */, click: () => CHS_turn(d) }); }
    px.rect(g, x + 8, L.top, w - 16, 1, '#2c2442'); CHS_words(g, L.words); const [bx, by, bw] = L.acts;
    CHS_acts(CHS.id).forEach(([label, fn, red], i) => { if (button(g, bx, by + i * (L.rh + 3), bw, L.rh, label, fn, { focus: UI.focus === i, color: red ? '#7a2a34' : i ? undefined : '#6a4418' }) && !UI.keyNav) UI.focus = i; });
    if (L.foot) RWS_txt(g, CAPS([TX('chooser.hint.turn', { keys: '←→' }), TX('chooser.hint.do', { key: keyLabel('confirm', true) }), TX('chooser.hint.back', { key: keyLabel('cancel', true) }), TX('chooser.about')].join('  •  ')), x + w / 2, y + h - 4 - L.foot, '#7a7098', UI_tf({ align: 'center' }));
  },
  api: { CHS, acts: () => CHS_acts(CHS.id).map(a => a[0]), pick: id => CHS_pick(id), press: i => CHS_acts(CHS.id)[i][1]() } });
