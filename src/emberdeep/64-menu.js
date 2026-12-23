/* =============================================================================
 * SETTINGS: one window for everything the game can change, its pages listed down the side. Its words are lines
 * (64-menu.lines.json: menu.*; the difficulty sliders' and the views' are 60-ui-core's, the controls' 61-controls'); the
 * Tuning and Tools pages are the developer's, in English (01-tune.js, 62-developer.js).
 *   Game      Graphics, Sound, Interface, Controls
 *   Playtest  Difficulty (the quick multipliers), Tools (the switches, travel, spawning, build experiments, recording:
 *             62-developer.js)
 *   Tuning    the game's rule numbers (01-tune.js), a page per section
 *   Help      every key, where to change what, the version and the labs
 * The search box finds a setting on any page. The page last open comes back next time. Opened from the title and the
 * pause menu, or UI.open('settings', { tab }); menuGo(tab, knob) jumps to one setting. The pages are HTML (the form
 * helpers of 61-controls.js), driven by mouse, touch, keys and a pad (updateForm): L1 R1 turn the pages, ○ backs out,
 * a flick sideways closes it on a touch screen. Opened from a controller or a finger, the Tuning pages fold
 * into one entry (they are a playtester's), and each setting's help shows under the focused row only (ed-pad); at a
 * TV's size the window's type and rows grow (the template's CSS). Every key named comes from the engine's labels.
 * ============================================================================= */
const MENU_GROUPS = [   // [id, name, its pages: [id, name]]
  ['game', TX('menu.group.game'), [['graphics', TX('menu.tab.graphics')], ['sound', TX('menu.tab.sound')], ['interface', TX('menu.tab.interface')], ['controls', TX('menu.tab.controls')]]],
  ['playtest', TX('menu.group.playtest'), [['difficulty', TX('menu.tab.difficulty')], ['tools', TX('menu.tab.tools')]]],
  ['tuning', TX('menu.group.tuning'), TUNE_SECTIONS.map(S => [S.id, TX('menu.tuning.' + S.id)])],   // (the pages' names in the list: lines; the pages stay English, 01-tune.js)
  ['help', TX('menu.group.help'), [['help', TX('menu.tab.help')]]]
];
const MENU_TABS = MENU_GROUPS.flatMap(([, , tabs]) => tabs);
const menuTabName = id => (MENU_TABS.find(t => t[0] === id) || [id, id])[1];

/* ---------- the pieces a page is made of ---------- */
/** a setting: its name, the key that does it in play (a function of the device in use: none where it has none), what
 *  it does; the control goes in its head (a switch) or under it. The head is a label, so a tap anywhere on a switch's
 *  row turns it (on touch the row is a finger tall: the template's CSS) */
function menuSetting(el, label, about, keys) {
  const row = formElement('div', '', el, { class: 'ed-set' }), head = formElement('label', '', row, { class: 'ed-set-head' });
  formElement('span', label, head, { class: 'ed-set-name' });
  const kk = typeof keys === 'function' ? keys() : keys;
  if (kk) formElement('kbd', kk, head, { title: TX('menu.in_play') });
  if (about) formElement('p', typeof about === 'function' ? about() : about, row, { class: 'ed-about' });
  return row;
}
/** one button per choice ([value, label, tip]), the chosen one pressed */
function menuSeg(row, label, options, cur, pick) {
  const seg = formElement('div', '', row, { class: 'ed-seg ed-seg-wrap', role: 'group', 'aria-label': label });
  for (const [v, t, tip] of options) {
    const b = formButton(seg, t, () => { pick(v); menuRender(); });
    b.setAttribute('aria-pressed', String(v === cur)); if (tip) b.title = tip;
  }
}
/** a switch in the setting's head */
function menuSwitch(row, label, on, set, disabled) {
  const b = formElement('input', '', row.querySelector('.ed-set-head'), { type: 'checkbox', 'aria-label': label });
  b.checked = !!on; b.disabled = !!disabled; b.onchange = () => { set(b.checked); menuRender(); };
}
/** a slider with its value beside it */
function menuSlider(row, label, v, min, max, step, fmt, set) {
  const ctl = formElement('div', '', row, { class: 'ed-knob-ctl' });
  const r = formElement('input', '', ctl, { type: 'range', min, max, step, 'aria-label': label }), out = formElement('output', fmt(v), ctl, { class: 'ed-val' });
  r.value = v; r.oninput = () => { set(+r.value); out.textContent = fmt(+r.value); };
  return ctl;
}
/** a tuning knob (01-tune.js) a player sets here, in the player's words: its slider and a reset to the game's own value.
 *  The Tuning pages show the same knob in the developer's (devKnobRow, 62-developer.js) */
function menuKnob(row, label, id, fmt) {
  const K = tuneKnob(id); if (!K) return;
  row.dataset.knob = id;   // (Help's guide jumps to it: menuGo)
  const b = formButton(menuSlider(row, label, TUNE[id], K.min, K.max, K.step, fmt, v => tuneSet(id, v)), '↺', () => { tuneSet(id, K.def); menuRender(); });
  b.setAttribute('aria-label', TX('menu.knob.reset', { name: label })); b.title = TX('menu.knob.reset_tip', { value: fmt(K.def) });
}

/* ---------- the camera and the picture ---------- */
const CAM_ZOOM = 1.25;   // the game's own zoom (OPT_DEFAULT.zoom)
function setCamZoom(z) { game.setZoom(z); OPT.zoom = z; saveOpts(); }
/** the game's own camera again: its zoom (kept), no turn */
function resetCamera() { game.resetCamera(); setCamZoom(CAM_ZOOM); }
/* pixel size: how many screen pixels make one game pixel. Large is the game's own sizing (BASE: the biggest whole
   number that still shows 320 x 220 game pixels); Medium and Small take three quarters and half of that, never under
   two CSS pixels a game pixel (smaller would make the text unreadable: a phone keeps Large). Smaller pixels show more
   of the world and cost more to draw. It is worked out again whenever the window changes */
const PIXELS = [[TX('menu.pixels.large'), 1], [TX('menu.pixels.medium'), .75], [TX('menu.pixels.small'), .5]], PIX = { key: '' };
function applyPixels() {
  const sc = game.screen, dpr = sc.dpr, rc = canvas.getBoundingClientRect(), pw = Math.round(rc.width * dpr), ph = Math.round(rc.height * dpr);
  if (!pw || !ph) return;
  const base = Math.max(1, Math.min(Math.floor(ph / BASE.minH), Math.floor(pw / BASE.minW))), k = (PIXELS[OPT.pixels] || PIXELS[0])[1];
  const least = Math.ceil(2 * dpr), S = SPL_pixels(Math.min(base, Math.max(least, Math.round(base * k))), pw, ph, least);
  const o = S >= base ? { minH: BASE.minH, minW: BASE.minW, maxW: BASE.maxW, maxH: BASE.maxH, portrait: null }
    : { minH: Math.floor(ph / S), minW: Math.floor(pw / S), maxW: Math.ceil(pw / S), maxH: Math.ceil(ph / S), portrait: { maxH: Math.ceil(ph / S) } };
  const key = JSON.stringify(o); if (key === PIX.key) return;
  PIX.key = key; sc.setOptions(o);
}
addEventListener('resize', applyPixels);   // after the engine's own resize (registered first): the size it chose, then ours
const pixelsNow = () => { const sc = game.screen; return TX('menu.pixels.now', { ratio: E.lang.num(Math.round(sc.S / sc.dpr * 100) / 100, { maximumFractionDigits: 2, useGrouping: false }), w: NUM(sc.W), h: NUM(sc.H) }); };
const gpuState = () => { const s = game.gpu ? game.gpu.status() : null; return s === 'unavailable' ? TX('menu.gpu.none') : s === 'loading' ? TX('menu.gpu.starting') : ''; };

/* ---------- the settings of Graphics, Sound and Interface: data, so the search finds them too ----------
 * { page, group, label, keys, about (text or a function), ctl(row, label): the control, show(): whether it applies
 *   here }. A tuning knob a player may set (the camera's, the light's, the shake's) is a row of its own words drawn by
 *   menuKnob */
const MENU_HEADS = { camera: TX('menu.head.camera'), picture: TX('menu.head.picture'), light: TX('menu.head.light'), effects: TX('menu.head.effects'), overlays: TX('menu.head.overlays'),
  volume: TX('menu.head.volume'), combat: TX('menu.head.combat'), loot: TX('menu.head.loot'), screen: TX('menu.head.screen') };
/** a choice marked as the game's own: '1.25× (default)' */
const menuDefault = t => TX('menu.default', { choice: t });
/** a multiplier in the player's digits: 1.25×, 1,25× */
const menuX = z => E.lang.num(z, { useGrouping: false }) + '×';
/** a share of 1 as a percentage (a volume), and a tenth as n / 10 (the music's and the sounds' sliders) */
const menuPct = v => pct(v * 100), menuTen = v => ISO(NUM(Math.round(v * 10)) + ' / ' + NUM(10));   // (a count over a count, one run: right to left it would read 10 / 7)
/** seconds, short, in the player's digits: 0.18s */
const menuSec = v => E.lang.num(v, { style: 'unit', unit: 'second', unitDisplay: 'narrow', maximumFractionDigits: 2 });
const MENU_SET = [
  { page: 'graphics', group: 'camera', label: TX('menu.view.name'), keys: () => keyLabel('camView'), about: TX('menu.view.about'), ctl: (row, l) => menuSeg(row, l, VIEW_IDS.map(id => [id, E.VIEWS[id].label, VIEW_TIPS[id]]), game.baseView.id, chooseView) },
  { page: 'graphics', group: 'camera', label: TX('menu.zoom.name'), keys: () => ctlDevice() === 'touch' ? TX('menu.zoom.pinch') : keyLabel('camOut') && TX('menu.zoom.keys', { zoom_out: keyLabel('camOut'), zoom_in: keyLabel('camIn') }), about: TX('menu.zoom.about', { zoom: menuX(CAM_ZOOM) }), ctl: (row, l) => menuSeg(row, l, ZOOMS.map(z => [z, z === CAM_ZOOM ? menuDefault(menuX(z)) : menuX(z)]), OPT.zoom, setCamZoom) },
  { page: 'graphics', group: 'camera', label: TX('menu.turn.name'), keys: () => keyLabel('camLeft') && TX('menu.turn.keys', { left: keyLabel('camLeft'), right: keyLabel('camRight') }), about: TX('menu.turn.about', { step: NUM(45) + '°' }), ctl: (row, l) => menuSeg(row, l, [0, 45, 90, 135, 180, 225, 270, 315].map(d => [d, NUM(d) + '°']), game.yaw || 0, d => game.rotateView(d - (game.yaw || 0))) },
  { page: 'graphics', group: 'camera', label: TX('menu.reset_camera.name'), keys: () => keyLabel('camReset'), about: TX('menu.reset_camera.about', { zoom: menuX(CAM_ZOOM) }), ctl: row => formButton(row, TX('menu.reset_camera.name'), () => { resetCamera(); formStatus(TX('menu.reset_camera.done', { zoom: menuX(CAM_ZOOM) })); }) },
  { page: 'graphics', group: 'camera', label: TX('menu.cam_smooth.name'), about: TX('menu.cam_smooth.about', { zero: NUM(0) }), ctl: (row, l) => menuKnob(row, l, 'camSmooth', menuSec) },
  { page: 'graphics', group: 'camera', label: TX('menu.cam_lead.name'), about: TX('menu.cam_lead.about'), ctl: (row, l) => menuKnob(row, l, 'camLead', menuX) },
  { page: 'graphics', group: 'picture', label: TX('menu.pixels.name'), about: () => TX('menu.pixels.about', { large: PIXELS[0][0], medium: PIXELS[1][0], small: PIXELS[2][0] }) + ' ' + pixelsNow(), ctl: (row, l) => menuSeg(row, l, PIXELS.map(([t], i) => [i, i ? t : menuDefault(t)]), OPT.pixels || 0, v => { OPT.pixels = v; saveOpts(); applyPixels(); }) },
  { page: 'graphics', group: 'picture', label: TX('menu.frame_rate.name'), about: TX('menu.frame_rate.about', { auto: TX('menu.frame_rate.auto'), full: TX('menu.frame_rate.full'), fps: NUM(60), hz: NUM(120) }), ctl: (row, l) => menuSeg(row, l, [['auto', TX('menu.frame_rate.auto')], ['60', NUM(60)], ['full', TX('menu.frame_rate.full')]], game.settings.frameRate, v => game.settings.set('frameRate', v)) },
  { page: 'graphics', group: 'picture', label: TX('menu.fullscreen.name'), show: () => FS.can(), about: TX('menu.fullscreen.about'), ctl: (row, l) => menuSwitch(row, l, FS.on(), () => FS.toggle()) },
  { page: 'graphics', group: 'light', label: TX('menu.gpu.name'), about: () => TX('menu.gpu.about') + ' ' + gpuState(), ctl: (row, l) => menuSwitch(row, l, OPT.gpu, v => { OPT.gpu = v; if (game.gpu) game.gpu.enabled = v; saveOpts(); }, game.gpu && game.gpu.status() === 'unavailable') },
  { page: 'graphics', group: 'light', label: TX('menu.full_light.name'), about: TX('menu.full_light.about'), ctl: (row, l) => menuSwitch(row, l, OPT.fullLight, v => { OPT.fullLight = v; saveOpts(); }) },
  { page: 'graphics', group: 'light', label: TX('menu.darkness.name'), about: TX('menu.darkness.about', { zero: NUM(0) }), ctl: (row, l) => menuKnob(row, l, 'ambient', menuX) },
  { page: 'graphics', group: 'effects', label: TX('menu.outlines.name'), about: TX('menu.outlines.about'), ctl: (row, l) => menuSwitch(row, l, OPT.outlines !== false, v => { OPT.outlines = v; saveOpts(); }) },
  { page: 'graphics', group: 'effects', label: TX('menu.particles.name'), about: TX('menu.particles.about', { low: 500, mid: 1000, high: 1600 }), ctl: (row, l) => menuSeg(row, l, [[0, TX('menu.particles.low')], [1, TX('menu.particles.medium')], [2, menuDefault(TX('menu.particles.high'))]], OPT.fx === undefined ? 2 : OPT.fx, v => { OPT.fx = v; P.max = [500, 1000, 1600][v]; saveOpts(); }) },
  { page: 'graphics', group: 'effects', label: TX('menu.shake.name'), about: TX('menu.shake.about'), ctl: (row, l) => menuSwitch(row, l, OPT.shake, v => { OPT.shake = v; saveOpts(); }) },
  { page: 'graphics', group: 'effects', label: TX('menu.shake_strength.name'), about: TX('menu.shake_strength.about'), ctl: (row, l) => menuKnob(row, l, 'shake', menuX) },
  { page: 'graphics', group: 'effects', label: TX('menu.flashes.name'), about: TX('menu.flashes.about', { off: NUM(0) }), ctl: (row, l) => menuSlider(row, l, game.settings.flashes, 0, 1, .1, menuPct, v => game.settings.set('flashes', v)) },
  { page: 'graphics', group: 'effects', label: TX('menu.motion.name'), about: TX('menu.motion.about'), ctl: (row, l) => menuSwitch(row, l, game.reduceMotion, v => game.settings.set('motion', v)) },
  { page: 'graphics', group: 'effects', label: TX('menu.lod.name'), about: TX('menu.lod.about'), ctl: (row, l) => menuSwitch(row, l, OPT.lod, v => { OPT.lod = v; saveOpts(); }) },
  { page: 'graphics', group: 'effects', label: TX('menu.auto_quality.name'), about: () => TX('menu.auto_quality.about') + ' ' + (PERF.low ? TX('menu.auto_quality.low') : TX('menu.auto_quality.full')), ctl: (row, l) => menuSwitch(row, l, OPT.autoQuality !== false, v => { OPT.autoQuality = v; saveOpts(); if (!v) perfRestore(); }) },
  { page: 'graphics', group: 'overlays', label: TX('menu.perf.name'), about: TX('menu.perf.about'), ctl: (row, l) => menuSwitch(row, l, OPT.perfOverlay, v => { OPT.perfOverlay = v; saveOpts(); }) },
  { page: 'graphics', group: 'overlays', label: TX('menu.hitboxes.name'), about: TX('menu.hitboxes.about'), ctl: (row, l) => menuSwitch(row, l, OPT.hitboxes, v => { OPT.hitboxes = v; saveOpts(); }) },
  { page: 'sound', group: 'volume', label: TX('menu.volume.name'), about: TX('menu.volume.about'), ctl: (row, l) => menuSlider(row, l, game.settings.volume, 0, 1, .05, menuPct, v => game.settings.set('volume', v)) },
  { page: 'sound', group: 'volume', label: TX('menu.music.name'), ctl: (row, l) => menuSlider(row, l, OPT.music, 0, 1, .1, menuTen, v => { OPT.music = v; saveOpts(); applyAudioOpts(); }) },
  { page: 'sound', group: 'volume', label: TX('menu.sfx.name'), ctl: (row, l) => menuSlider(row, l, OPT.sfx, 0, 1, .1, menuTen, v => { OPT.sfx = v; saveOpts(); applyAudioOpts(); }) },
  { page: 'sound', group: 'volume', label: TX('menu.mute.name'), keys: () => keyLabel('mute'), about: TX('menu.mute.about'), ctl: (row, l) => menuSwitch(row, l, A.muted, v => A.mute(v)) },
  { page: 'sound', group: 'volume', label: TX('menu.background.name'), about: TX('menu.background.about'), ctl: (row, l) => menuSwitch(row, l, game.settings.background, v => game.settings.set('background', v)) },
  { page: 'interface', group: 'combat', label: TX('menu.numbers.name'), about: TX('menu.numbers.about'), ctl: (row, l) => menuSwitch(row, l, OPT.numbers, v => { OPT.numbers = v; saveOpts(); }) },
  { page: 'interface', group: 'combat', label: TX('menu.bars.name'), about: TX('menu.bars.about'), ctl: (row, l) => menuSwitch(row, l, OPT.bars, v => { OPT.bars = v; saveOpts(); }) },
  { page: 'interface', group: 'loot', label: TX('menu.labels.name'), keys: () => keyLabel('labels') && TX('menu.labels.keys', { key: keyLabel('labels') }), about: TX('menu.labels.about'), ctl: (row, l) => menuSeg(row, l, [[0, TX('menu.labels.all')], [1, TX('menu.labels.magic')], [2, TX('menu.labels.rare')]], OPT.labels, v => { OPT.labels = v; saveOpts(); }) },
  { page: 'interface', group: 'screen', label: TX('menu.hide_hud.name'), keys: () => keyLabel('hud'), about: TX('menu.hide_hud.about'), ctl: (row, l) => menuSwitch(row, l, UI.hideHud, v => { UI.hideHud = v; }) },
  { page: 'interface', group: 'screen', label: TX('menu.tips.name'), about: TX('menu.tips.about'), ctl: row => formButton(row, TX('menu.tips.again'), () => { if (ED.hero) ED.hero.tips = []; formStatus(TX('menu.tips.done')); }) }
];
/** the overlays' words, as devDraw (62-developer.js) draws them over play: TUNED while a tuning knob differs from the
 *  game's own (the rows above change knobs too), and the Overlays switch's frame rate, timings and monsters alive */
const menuTunedText = () => CAPS(TX('menu.tuned'));
const menuPerfText = () => { const ms = v => E.lang.num(v, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }); return CAPS(TX('menu.perf.overlay', { fps: NUM(Math.round(game.fps)), update: ms(game.stats.updateMs), draw: ms(game.stats.renderMs), count: ED.foes.length })); };
/** a page's settings, grouped under their headings */
function menuSettings(el, list) {
  let group = null;
  for (const it of list) {
    if (it.show && !it.show()) continue;
    if (it.group !== group) { group = it.group; formElement('h4', MENU_HEADS[group] || group, el); }
    it.ctl(menuSetting(el, it.label, it.about, it.keys), it.label);
  }
}
const menuSetText = it => it.label + ' ' + (typeof it.about === 'function' ? it.about() : it.about || '') + ' ' + ((typeof it.keys === 'function' ? it.keys() : it.keys) || '');

/* ---------- the pages ---------- */
const MENU_INTRO = {
  graphics: TX('menu.intro.graphics'),
  sound: TX('menu.intro.sound'),
  interface: TX('menu.intro.interface'),
  difficulty: TX('menu.intro.difficulty', { lo: menuX(.25), hi: menuX(4), eg: E.lang.num(1.4), eg_pct: pct(140) })
};
function difficultyPage(el) {
  const ez = Math.round(DIFF_ROWS.reduce((a, [k, , , up]) => a + Math.log2(DIFF[k] || 1) * up, 0) * 2);   // a one-glance summary: how far from the default, and which way
  formElement('p', ez ? (ez > 0 ? TX('menu.diff.easier') : TX('menu.diff.harder')) : TX('menu.diff.same'), el, { class: 'ed-meta' });
  for (const [k, label, about, up] of DIFF_ROWS) {
    const v = DIFF[k], easy = (v - 1) * up, row = formElement('div', '', el, { class: 'ed-knob' + (v !== 1 ? ' ed-changed' : '') });
    const head = formElement('div', '', row, { class: 'ed-knob-head' });
    formElement('label', label, head, { for: 'diff-' + k });
    formElement('output', menuX(+v.toFixed(2)), head, { class: 'ed-val' + (v === 1 ? '' : easy > 0 ? ' ed-easy' : ' ed-hard') });
    formElement('p', about, row, { class: 'ed-about' });
    const ctl = formElement('div', '', row, { class: 'ed-knob-ctl' });
    // a log scale: 1x in the middle, 0.25x and 4x at the ends
    const r = formElement('input', '', ctl, { type: 'range', id: 'diff-' + k, min: -2, max: 2, step: .01, 'aria-label': label });
    r.value = Math.log2(v);
    const num = formElement('input', '', ctl, { type: 'number', min: .25, max: 4, step: .01, 'aria-label': TX('menu.diff.value', { name: label }) });
    num.value = v;
    const rb = formButton(ctl, '↺', () => { setDiff(k, 1); menuRender(); });
    rb.setAttribute('aria-label', TX('menu.diff.reset_one', { name: label })); rb.title = TX('menu.diff.reset_tip', { one: menuX(1) });
    r.oninput = () => { setDiff(k, Math.pow(2, +r.value)); head.querySelector('output').textContent = menuX(+DIFF[k].toFixed(2)); num.value = DIFF[k]; };
    r.onchange = () => menuRender();   // (drawn again on release: the colors and the summary; a redraw mid-drag would drop the bar)
    num.onchange = () => { const n = parseFloat(num.value); if (isFinite(n) && n > 0) setDiff(k, n); menuRender(); };
  }
  formButton(formElement('div', '', el, { class: 'ed-row' }), TX('menu.diff.reset'), () => { settingsReset(); menuRender(); formStatus(TX('menu.diff.reset_done')); });
}
/** every key or button of the device in use, as bound now (Controls changes them); on the keyboard the fixed camera,
 *  sound and screen keys too */
function helpPage(el) {
  const dev = ctlDevice(), pad = dev === 'gamepad', touch = dev === 'touch';
  if (ED.mode === 'playground' && !touch) for (const [title, rows] of PG.helpGroups()) {   // the playground's controls first, for its place and version (93-playground.js; by touch its buttons name themselves)
    devSection(el, title, null); const pt = formElement('div', '', el, { class: 'ed-keys' });
    for (const [what, keys] of rows) { formElement('span', what, pt); formElement('kbd', keys || TX('menu.help.unbound'), pt); }
  }
  const own = ED.mode !== 'playground' || (PG.state().place === 'yard' && PG.state().version === 'game');   // (the game's own keys do nothing in the playground's new version and on its side course)
  devSection(el, pad ? TX('menu.help.buttons') : touch ? TX('menu.help.touch') : TX('menu.help.keys'), touch ? TX('menu.help.touch_about') : TX('menu.help.bound', { controls: menuTabName('controls') }) + ' ' + (pad ? TX('menu.help.sticks') : TX('menu.help.fixed')));
  const t = formElement('div', '', el, { class: 'ed-keys' });
  const key = (what, keys) => { formElement('span', what, t); formElement('kbd', keys, t); }, both = (a, b) => [keyLabel(a), keyLabel(b)].filter(Boolean).join(' / ');
  if (!touch) {
    if (own) for (const [a, label] of CONTROL_ACTIONS) if (!(pad && MOVE_ACTS.includes(a))) key(label, keyLabel(a) || (pad ? TX('menu.help.in_menu') : TX('menu.help.unbound')));
    key(TX('menu.help.menu'), keyLabel('pause')); if (!MOV.off) key(TX('menu.help.feel'), TX('menu.help.held', { key: keyLabel('interact') }));   // (89-feelings.js)
    key(TX('menu.help.panel_back'), keyLabel('cancel')); key(TX('menu.help.panel_alt'), keyLabel('alt')); key(TX('menu.help.panel_tabs'), pad ? both('pagePrev', 'pageNext') : TX('menu.help.tabs_back', { key: keyLabel('pageNext'), shift: game.input.codeLabel('ShiftLeft') }));
    if (pad) { key(TX('menu.help.panels'), both('panelPrev', 'panelNext')); key(TX('menu.help.pages'), both('pagePrev', 'pageNext')); }
    else for (const [what, a, b] of [[TX('menu.help.view'), 'camView'], [TX('menu.help.zoom'), 'camOut', 'camIn'], [TX('menu.help.turn'), 'camLeft', 'camRight'], [TX('menu.reset_camera.name'), 'camReset'], [TX('menu.mute.name'), 'mute'], [TX('menu.hide_hud.name'), 'hud']]) key(what, b ? both(a, b) : keyLabel(a));
  }
  helpGuide(el);
  devSection(el, TX('menu.help.build'), null);
  formElement('p', TX('menu.help.version', { version: E.versionLabel() }), el, { class: 'ed-meta ed-version' });   // the release and the commit it was built from
  if (TOWN.standalone()) formElement('p', TX('menu.help.elsewhere'), el, { class: 'ed-about' });   // (a copy that stands alone has none beside it: 57-quarter.js)
  else formButton(el, TX('menu.help.every_page') + ' ↗', () => location.assign(TOWN.everyPage())).title = TX('menu.help.every_page.tip');
}
/** Help's guide to the developer's Tuning pages: where each common change lives (the question's id, the page it opens and
 *  the setting it shows), how the pages work. Developer text a player can reach: dev.guide.* lines, which translation
 *  skips (DESIGN.md, Words; the Tuning pages themselves stay English, 62-developer.js) */
const HELP_GUIDE = [
  ['monster_behaves', 'monsters', 'sight'],
  ['monster_strength', 'monsters'],
  ['gravity', 'world', 'gravity'],
  ['item', 'loot'],
  ['loot', 'loot', 'dropChance'],
  ['dodge', 'hero', 'dodgeSpeed'],
  ['deep', 'monsters', 'foeHpGrowth'],
  ['boss', 'bosses'],
  ['skill', 'skills'],
  ['level', 'progress', 'xpCurve'],
  ['feel', 'world', 'hitStop'],
  ['tools', 'tools']
];
function helpGuide(el) {
  devSection(el, TX('dev.guide.title'), TX('dev.guide.about'));
  for (const [id, tab, knobId] of HELP_GUIDE) {
    const card = formElement('div', '', el, { class: 'ed-guide' });
    formButton(card, TX('dev.guide.' + id + '.q') + ' →', () => menuGo(tab, knobId)).className = 'ed-guide-q';
    formElement('p', TX('dev.guide.' + id + '.a'), card, { class: 'ed-about' });
  }
  devSection(el, TX('dev.guide.pages.title'), null);
  const ul = formElement('ul', '', el, { class: 'ed-dev-list' });
  for (let i = 1; i <= 6; i++) formElement('li', TX('dev.guide.pages.line_' + i), ul);
  devSection(el, TX('dev.guide.more.title'), TX('dev.guide.more.about'));
}
/** the search's results: matching settings on every page, then the tuning's knobs and inspectors */
function menuSearch(el, q) {
  let n = 0;
  for (const [id, name] of MENU_TABS) {
    const list = MENU_SET.filter(it => it.page === id && (!it.show || it.show()) && menuSetText(it).toLowerCase().includes(q));
    if (!list.length) continue;
    formElement('h3', name, el); menuSettings(el, list); n += list.length;
  }
  for (const [, label, about] of DIFF_ROWS) if ((label + ' ' + about + ' ' + menuTabName('difficulty')).toLowerCase().includes(q)) { formElement('h3', menuTabName('difficulty'), el); formButton(el, label + ' →', () => menuGo('difficulty')); n++; break; }
  n += devSearch(el, q);
  if (!n) formElement('p', TX('menu.search.none'), el, { class: 'ed-dev-blurb' });
}

/* ---------- the window ---------- */
/** the pages the list shows: every one with a mouse and keys; opened from a controller or a finger, the Tuning pages
 *  (a playtester's, a page per part) fold into one entry until it is chosen */
const MENU_FOLD = { tune: false };
const menuTabsShown = () => MENU_GROUPS.flatMap(([g, , tabs]) => g === 'tuning' && MENU_FOLD.tune ? [] : tabs);
function menuOpen(data) {
  if (data && data.tab) DEV_UI.tab = data.tab;
  if (!MENU_TABS.some(t => t[0] === DEV_UI.tab)) DEV_UI.tab = 'graphics';
  DEV_UI.find = ''; FORM.ctl = null;   // (Controls opens on the page of the device in use)
  const I = game.input, far = I.lastDevice === 'gamepad' || I.lastDevice === 'touch';
  MENU_FOLD.tune = far && !TUNE_SECTIONS.some(S => S.id === DEV_UI.tab);
  openForm(TX('menu.title'), el => {
    el.classList.add('ed-menu');
    if (I.lastDevice === 'gamepad') formElement('p', TX('menu.pad.pages', { prev: keyLabel('pagePrev', false, 'gamepad'), next: keyLabel('pageNext', false, 'gamepad') }) + '  •  ' + TX('menu.pad.back', { back: keyLabel('cancel', false, 'gamepad') }), el.querySelector('header'), { class: 'ed-pad-keys' });
    formElement('p', '', el, { 'data-status': '', role: 'status', class: 'ed-status' });
    const find = formElement('input', '', el, { type: 'search', placeholder: TX('menu.find.placeholder'), 'aria-label': TX('menu.find'), class: 'ed-find' });
    find.oninput = () => { DEV_UI.find = find.value; menuRender(); };
    const body = formElement('div', '', el, { class: 'ed-menu-body' }), nav = formElement('nav', '', body, { class: 'ed-menu-nav', 'aria-label': TX('menu.pages') });
    for (const [gid, group, tabs] of MENU_GROUPS) {
      formElement('h4', group, nav);
      const list = formElement('div', '', nav, { role: 'tablist', 'aria-label': group, 'aria-orientation': 'vertical' });
      if (gid === 'tuning' && MENU_FOLD.tune) { formButton(list, TX('menu.tuning.fold', { count: tabs.length }), () => { MENU_FOLD.tune = false; menuOpen({ tab: tabs[0][0] }); }).title = TX('menu.tuning.fold.tip'); continue; }
      for (const [id, name] of tabs) {
        const b = formButton(list, '', () => menuGo(id));
        b.dataset.tab = id; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', name);
        formElement('span', name, b); formElement('span', '', b, { class: 'ed-badge' });
      }
    }
    formElement('section', '', body, { class: 'ed-tab-body', role: 'tabpanel' });
  });
  menuRender();
}
/** draw the open page again (after a change, a search, a new page) */
function menuRender() {
  const el = FORM.el, body = el && el.querySelector('.ed-tab-body');
  if (!body) return;
  const tab = DEV_UI.tab, q = DEV_UI.find.trim().toLowerCase();
  for (const b of el.querySelectorAll('[data-tab]')) b.setAttribute('aria-selected', String(!q && b.dataset.tab === tab));
  el.classList.toggle('ed-see', tab === 'graphics' && !q);   // the game shows through around the window while its look changes
  const y = body.scrollTop; body.textContent = '';
  if (q) { formElement('h3', TX('menu.search.results', { query: DEV_UI.find.trim() }), body); menuSearch(body, q); }
  else {
    formElement('h3', menuTabName(tab), body, { class: 'ed-page-title' });
    if (MENU_INTRO[tab]) formElement('p', MENU_INTRO[tab], body, { class: 'ed-dev-intro' });
    if (tab === 'difficulty') difficultyPage(body);
    else if (tab === 'controls') controlsPage(body);
    else if (tab === 'tools') devToolsPage(body);
    else if (tab === 'help') helpPage(body);
    else if (TUNE_SECTIONS.some(S => S.id === tab)) devTuneTab(body, tab);
    else menuSettings(body, MENU_SET.filter(it => it.page === tab));
  }
  body.scrollTop = DEV_UI.flash ? 0 : y;
  devBadges();
}
/** open a page (and flash one tuning knob on it) */
function menuGo(tab, knobId) {
  const changed = tab !== DEV_UI.tab;
  DEV_UI.tab = tab; E.store.set('ed:menu:tab', tab);
  DEV_UI.find = ''; const f = FORM.el && FORM.el.querySelector('.ed-find'); if (f) f.value = '';
  DEV_UI.flash = knobId || null;
  if (knobId) { const K = tuneKnob(knobId); if (K && K.tier === 2) DEV_UI.tier = 2; }
  const body = FORM.el && FORM.el.querySelector('.ed-tab-body'); if (body && changed) body.scrollTop = 0;
  menuRender();
  if (knobId && FORM.el) { const r = FORM.el.querySelector('[data-knob="' + knobId + '"]'); if (r) r.scrollIntoView({ block: 'center' }); }
  DEV_UI.flash = null;
}
/** the window's step: a pad's shoulder buttons (L1, R1: pagePrev, pageNext; a flick on a DualSense's touchpad) turn the
 *  page and put the focus on its first setting, so a pad needn't walk the list of pages; the rest is every window's
 *  (updateForm: up, down, change, confirm, back) */
function menuUpdate() {
  const d = FORM.capture ? 0 : pageStep();
  if (d) {
    const shown = menuTabsShown(), i = Math.max(0, shown.findIndex(t => t[0] === DEV_UI.tab));
    menuGo(shown[(i + d + shown.length) % shown.length][0]);
    const f = FORM.el && FORM.el.querySelector('.ed-tab-body button, .ed-tab-body input, .ed-tab-body select'); if (f) f.focus();
  }
  updateForm();
}
UI.def('settings', { dom: true, captureKeys: true, open: menuOpen, close: closeForm, update: menuUpdate });
// full screen comes and goes over an open window: bring the window back on top of it
for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => { const el = FORM.el; if (el && el.open) { el.close(); el.showModal(); } });
