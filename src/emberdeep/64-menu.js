/* =============================================================================
 * SETTINGS: one window for everything the game can change, in the game's own pixels like the bag and the skills. At the left the list of its pages, at the right
 * the page's rows (60a-rows.js), under tabs where it has some; at the foot what the row in focus does, its default and its key, and the keys that work the window.
 *   Game      Graphics, Sound, Interface, Controls (a tab a way to play, and one for each player beside player 1: 61-controls.js, 85-join.js)
 *   Playtest  Difficulty (the quick multipliers), Tools (Cheats, Travel, Spawn, Hero, Autopilot, Report: 62-developer.js), Tuning (the game's rule numbers, a tab a
 *             part of the game: 01-tune.js, 62-developer.js)
 *   Help      Keys (every key as it is bound now), Where is it? (where each common change lives), About (the version, every page)
 * Its words are lines (64-menu.lines.json: menu.*; the difficulty's and the views' are 60-ui-core's, the controls' 61-controls'); the Tools and Tuning pages are the
 * playtester's, in English (62-developer.js). A page gives its rows (MENU_ROWS[page](tab)), and everything else comes from them: the search looks through every page's,
 * the foot reads the one in focus.
 *   FIND        the field over the list (or /): what matches, on every page, as rows that work where they stand
 *   SEEN        a row that changes the picture (see) has the window step aside for a moment, its own row left, so the change shows in the game behind it
 *   THE KEYS    up and down through the rows, left and right change one, Delete (□) puts its default back, Enter (✕) presses; Tab (L1 R1) turns the pages, L2 R2 the tabs; left from a
 *               row that has nothing to its left, or ○, goes back to the list of pages, and ○ there closes. A number in focus is typed over it. A finger scrolls, taps, slides along
 *               a bar, and flicks the window away
 * Opened from the title and the pause menu, or UI.open('settings', { tab }): a page, or one of its tabs ('tuning/loot', or 'loot' alone). The page last open comes back next time.
 * menuGo(tab, id) goes to one row. For tests and tools: UI.panels.settings.api. The languages the page has are a row of Interface's (E.lang.offer).
 * ============================================================================= */
const MENU_PAGES = [   // [group, its pages: [id, name, its tabs: [id, name] ...]]
  ['game', [['graphics', TX('menu.tab.graphics')], ['sound', TX('menu.tab.sound')], ['interface', TX('menu.tab.interface')], ['controls', TX('menu.tab.controls'), () => CTL_PAGES.concat(JOIN_pages())]]],
  ['playtest', [['difficulty', TX('menu.tab.difficulty')], ['tools', TX('menu.tab.tools'), () => DEV_TABS], ['tuning', TX('menu.tab.tuning'), () => TUNE_SECTIONS.map(S => [S.id, TX('menu.tuning.' + S.id)])]]],
  ['help', [['help', TX('menu.tab.help'), () => [['keys', TX('menu.help.tab.keys')], ['guide', TX('menu.help.tab.guide')], ['about', TX('menu.help.tab.about')]]]]]
];
const MENU_LIST = MENU_PAGES.flatMap(([, P0]) => P0), menuPage = id => MENU_LIST.find(p => p[0] === id), menuTabs = id => { const P0 = menuPage(id); return P0 && P0[2] ? P0[2]() : []; }, menuTabName = id => (menuPage(id) || [id, id])[1];
/** the page's pictures in the list, 9 x 9: # its line, o its lit part */
const MENU_ICONS = {
  graphics: ['#########', '#.......#', '#.oo....#', '#.oo..#.#', '#....###.', '#...#####', '#########', '...###...', '.#######.'], sound: ['....#...o', '...##.o.o', '.####..oo', '#####.o.o', '#####.o.o', '#####.o.o', '.####..oo', '...##.o.o', '....#...o'],
  interface: ['#########', '#o......#', '#ooooo..#', '#.......#', '#ooo....#', '#.......#', '#oooooo.#', '#.......#', '#########'], controls: ['.........', '.##...##.', '#########', '#o#####o#', 'ooo###o#o', '#o#####o#', '#########', '###...###', '.#.....#.'],
  difficulty: ['..#####..', '.#######.', '#########', '#oo#o#oo#', '#oo#o#oo#', '####.####', '.#######.', '.#.#.#.#.', '.#.#.#.#.'], tools: ['.##...##.', '##.....##', '##..o..##', '####o####', '.###o###.', '...#o#...', '...#o#...', '...#o#...', '...###...'],
  tuning: ['.#..#..#.', '.#..#..#.', 'ooo.#..#.', '.#..#..#.', '.#..#.ooo', '.#..#..#.', '.#.ooo.#.', '.#..#..#.', '.#..#..#.'], help: ['..#####..', '.##...##.', '.##...##.', '.....##..', '....##...', '....##...', '.........', '....oo...', '....oo...'],
  find: ['..####...', '.#....#..', '#.oo...#.', '#.o....#.', '#......#.', '.#....#..', '..#####..', '......###', '.......##']
};
/** page, tab (of each page): what is open; find: what is searched for; nav: the keys are in the list of pages; say: a line at the foot for a while; peek: how long the window stands aside yet */
const MENU = { page: 'graphics', tab: { controls: 'keys', tools: 'cheats', tuning: 'hero', help: 'keys' }, find: '', nav: true, R: new Rows(), say: null, peek: 0, peekAt: null, lines: 3, meta: false, key: null, stale: false, L: null };
{ const at = String(E.store.get('ed:menu:tab', 'graphics')); menuTo(at); }
/** the page and the tab a name stands for ('sound', 'tools/spawn', 'loot'), [page, tab or null]; null where it is none */
function menuNamed(name) {
  let [p, t] = String(name).split('/'); if (!menuPage(p)) { if (!TUNE_SECTIONS.some(q => q.id === p)) return null; t = p; p = 'tuning'; }
  return [p, t && (p === 'controls' || menuTabs(p).some(q => q[0] === t)) ? t : null];
}
function menuTo(name) { const at = menuNamed(name); if (at) { MENU.page = at[0]; if (at[1]) MENU.tab[at[0]] = at[1]; } }
const menuTab = (p = MENU.page) => { const T = menuTabs(p); return T.length ? (T.some(t => t[0] === MENU.tab[p]) ? MENU.tab[p] : T[0][0]) : null; };
/** a line at the window's foot, for as long as it takes to read it or until the focus moves on */
function menuSay(text) { MENU.say = text ? { text: String(text), t: game.real, at: MENU.R.at && MENU.R.at.id } : null; }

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
const gpuState = () => { const s = game.gpu ? game.gpu.status() : null; return s === 'unavailable' ? TX('menu.gpu.none') : ''; };

/* ---------- words of the rows' values ---------- */
/** a multiplier in the player's digits: 1.25×, 1,25× */
const menuX = z => E.lang.num(z, { useGrouping: false }) + '×';
/** a share of 1 as a percentage (a volume) */
const menuPct = v => pct(v * 100);
/** seconds, short, in the player's digits: 0.18s */
const menuSec = v => E.lang.num(v, { style: 'unit', unit: 'second', unitDisplay: 'narrow', maximumFractionDigits: 2 });
/** an option of the player's (OPT), kept as it is changed */
const menuOpt = k => ({ at: () => !!OPT[k], set: v => { OPT[k] = v; saveOpts(); }, def: !!OPT_DEFAULT[k] });
/** a tuning knob (01-tune.js) a player sets here, in the player's words. These four are how the game looks to him, not its rules: they never make it TUNED (menuTuned) */
const MENU_OWN = ['camSmooth', 'camLead', 'ambient', 'shake'], menuKnob = (id, say) => { const K = tuneKnob(id); return { kind: 'slide', id: 'own:' + id, min: K.min, max: K.max, step: K.step, def: K.def, at: () => TUNE[id], set: v => tuneSet(id, v), say }; };
/** is any of the game's rules another than it ships with */
const menuTuned = () => Object.keys(TUNE_OVR).length > 0 || TUNE_KNOBS.some(K => !MENU_OWN.includes(K.id) && tuneChanged(K.id));
/** one of the engine's settings (game.settings) as a row, in the engine's words (settingText, 61-controls.js); one that can't be changed yet says why (locked) */
function menuEngine(key, o = {}) {
  const S = game.settings, sp = S.spec(key); if (!sp) return null; const lock = () => typeof sp.locked === 'function' ? sp.locked(game) : null;
  const r = { id: 'set:' + key, label: settingText(key, 'label'), help: sp.help ? settingText(key, 'help') : '', at: () => S[key], set: v => S.set(key, v), def: S.default(key), off: lock };
  return Object.assign(r, sp.type === 'toggle' ? { kind: 'flip' } : sp.type === 'slider' ? { kind: 'slide', min: sp.min === undefined ? 0 : sp.min, max: sp.max === undefined ? 1 : sp.max, step: sp.step || .05, say: sp.unit === ' ms' ? v => TX('menu.ms', { ms: NUM(v) }) : menuPct }
    : { kind: 'pick', options: (sp.options || []).map(q => Array.isArray(q) ? q : [q, String(q)]).map(q => [q[0], settingText(key, q[0], q[1])]) }, o);
}

/* ---------- the pages ---------- */
const menuHead = id => ({ kind: 'head', id: 'head:' + id, label: TX('menu.head.' + id) });
const MENU_ROWS = {
  graphics: () => [
    menuHead('camera'),
    { kind: 'pick', label: TX('menu.view.name'), help: TX('menu.view.about'), keys: () => keyLabel('camView'), options: () => VIEW_IDS.map(id => [id, E.VIEWS[id].label, VIEW_TIPS[id]]), at: () => game.baseView.id, set: chooseView, def: OPT_DEFAULT.view, see: true },
    { kind: 'pick', label: TX('menu.zoom.name'), help: TX('menu.zoom.about', { zoom: menuX(CAM_ZOOM) }), keys: () => ctlDevice() === 'touch' ? TX('menu.zoom.pinch') : keyLabel('camOut') && TX('menu.zoom.keys', { zoom_out: keyLabel('camOut'), zoom_in: keyLabel('camIn') }), options: ZOOMS.map(z => [z, menuX(z)]), at: () => OPT.zoom, set: setCamZoom, def: CAM_ZOOM, see: true },
    { kind: 'pick', label: TX('menu.turn.name'), help: TX('menu.turn.about', { step: NUM(45) + '°' }), keys: () => keyLabel('camLeft') && TX('menu.turn.keys', { left: keyLabel('camLeft'), right: keyLabel('camRight') }), options: [0, 45, 90, 135, 180, 225, 270, 315].map(d => [d, NUM(d) + '°']), many: false, at: () => game.yaw || 0, set: d => game.rotateView(d - (game.yaw || 0)), def: 0, see: true,
      off: () => game.view.isSide ? TX('menu.turn.side') : null },
    Object.assign({ label: TX('menu.cam_smooth.name'), help: TX('menu.cam_smooth.about', { zero: NUM(0) }) }, menuKnob('camSmooth', menuSec)),
    Object.assign({ label: TX('menu.cam_lead.name'), help: TX('menu.cam_lead.about') }, menuKnob('camLead', menuX)),
    { kind: 'go', label: TX('menu.reset_camera.name'), help: TX('menu.reset_camera.about', { zoom: menuX(CAM_ZOOM) }), keys: () => keyLabel('camReset'), go: () => { resetCamera(); menuSay(TX('menu.reset_camera.done', { zoom: menuX(CAM_ZOOM) })); } },
    menuHead('picture'),
    FS.can() && { kind: 'flip', label: TX('menu.fullscreen.name'), help: TX('menu.fullscreen.about'), at: () => FS.on(), set: () => FS.toggle() },
    { kind: 'pick', label: TX('menu.pixels.name'), help: () => TX('menu.pixels.about', { large: PIXELS[0][0], medium: PIXELS[1][0], small: PIXELS[2][0] }) + ' ' + pixelsNow(), options: PIXELS.map(([t], i) => [i, t]), at: () => OPT.pixels || 0, set: v => { OPT.pixels = v; saveOpts(); applyPixels(); }, def: 0, see: true },
    menuEngine('filter', { see: true }),
    { kind: 'pick', label: TX('menu.frame_rate.name'), help: TX('menu.frame_rate.about', { auto: TX('menu.frame_rate.auto'), full: TX('menu.frame_rate.full'), fps: NUM(60), hz: NUM(120) }), options: [['auto', TX('menu.frame_rate.auto')], ['60', NUM(60)], ['full', TX('menu.frame_rate.full')]], at: () => game.settings.frameRate, set: v => game.settings.set('frameRate', v), def: 'auto' },
    Object.assign({ kind: 'flip', label: TX('menu.perf.name'), help: TX('menu.perf.about') }, menuOpt('perfOverlay')),
    menuHead('light'),
    { kind: 'flip', label: TX('menu.gpu.name'), help: TX('menu.gpu.about'), at: () => !!OPT.gpu, set: v => { OPT.gpu = v; if (game.gpu) game.gpu.enabled = v; saveOpts(); }, def: !!OPT_DEFAULT.gpu, off: gpuState, see: true },
    Object.assign({ label: TX('menu.darkness.name'), help: TX('menu.darkness.about', { zero: NUM(0) }), see: true }, menuKnob('ambient', menuX)),
    Object.assign({ kind: 'flip', label: TX('menu.full_light.name'), help: TX('menu.full_light.about'), see: true }, menuOpt('fullLight')),
    menuHead('effects'),
    { kind: 'flip', label: TX('menu.outlines.name'), help: TX('menu.outlines.about'), at: () => OPT.outlines !== false, set: v => { OPT.outlines = v; saveOpts(); }, def: true, see: true },
    { kind: 'pick', label: TX('menu.particles.name'), help: TX('menu.particles.about', { low: 500, mid: 1000, high: 1600 }), options: [[0, TX('menu.particles.low')], [1, TX('menu.particles.medium')], [2, TX('menu.particles.high')]], at: () => OPT.fx === undefined ? 2 : OPT.fx, set: v => { OPT.fx = v; P.max = [500, 1000, 1600][v]; saveOpts(); }, def: 2 },
    Object.assign(menuKnob('shake', v => v ? menuX(v) : TX('rows.off')), { label: TX('menu.shake.name'), help: TX('menu.shake.about', { off: NUM(0) }), at: () => OPT.shake ? TUNE.shake : 0, set: v => { OPT.shake = v > 0; saveOpts(); tuneSet('shake', v || 1); if (v) game.shake(5); }, see: true }),   // (one row for what were a switch and a strength: at 0 it is off)
    { kind: 'slide', label: TX('menu.flashes.name'), help: TX('menu.flashes.about', { off: NUM(0) }), min: 0, max: 1, step: .1, say: menuPct, at: () => game.settings.flashes, set: v => game.settings.set('flashes', v), def: 1 },
    { kind: 'flip', label: TX('menu.motion.name'), help: TX('menu.motion.about'), at: () => !!game.reduceMotion, set: v => game.settings.set('motion', v) },
    menuHead('speed'),
    { kind: 'flip', label: TX('menu.auto_quality.name'), help: () => TX('menu.auto_quality.about') + ' ' + (PERF.low ? TX('menu.auto_quality.low') : TX('menu.auto_quality.full')), at: () => OPT.autoQuality !== false, set: v => { OPT.autoQuality = v; saveOpts(); if (!v) perfRestore(); }, def: true },
    Object.assign({ kind: 'flip', label: TX('menu.lod.name'), help: TX('menu.lod.about') }, menuOpt('lod'))
  ],
  sound: () => [
    menuHead('volume'),
    { kind: 'slide', label: TX('menu.volume.name'), help: TX('menu.volume.about'), min: 0, max: 1, step: .05, say: menuPct, at: () => game.settings.volume, set: v => game.settings.set('volume', v), def: game.settings.default('volume') },
    { kind: 'slide', label: TX('menu.music.name'), help: TX('menu.music.about'), min: 0, max: 1, step: .05, say: menuPct, at: () => OPT.music, set: v => { OPT.music = v; saveOpts(); applyAudioOpts(); }, def: OPT_DEFAULT.music },
    { kind: 'slide', label: TX('menu.sfx.name'), help: TX('menu.sfx.about'), min: 0, max: 1, step: .05, say: menuPct, at: () => OPT.sfx, set: v => { OPT.sfx = v; saveOpts(); applyAudioOpts(); }, def: OPT_DEFAULT.sfx },
    { kind: 'flip', label: TX('menu.mute.name'), help: TX('menu.mute.about'), keys: () => keyLabel('mute'), at: () => !!A.muted, set: v => A.mute(v), def: false },
    menuHead('listening'),
    { kind: 'flip', label: TX('menu.background.name'), help: TX('menu.background.about'), at: () => !!game.settings.background, set: v => game.settings.set('background', v), def: false },
    menuEngine('audioOffset', { help: TX('menu.audio_offset.about', { lo: NUM(150), hi: NUM(250) }) })
  ],
  interface: () => [
    menuHead('combat'),
    Object.assign({ kind: 'flip', label: TX('menu.numbers.name'), help: TX('menu.numbers.about') }, menuOpt('numbers')),
    Object.assign({ kind: 'flip', label: TX('menu.bars.name'), help: TX('menu.bars.about') }, menuOpt('bars')),
    menuHead('loot'),
    { kind: 'pick', label: TX('menu.labels.name'), help: TX('menu.labels.about'), keys: () => keyLabel('labels') && TX('menu.labels.keys', { key: keyLabel('labels') }), options: [[0, TX('menu.labels.all')], [1, TX('menu.labels.magic')], [2, TX('menu.labels.rare')]], at: () => OPT.labels, set: v => { OPT.labels = v; saveOpts(); }, def: OPT_DEFAULT.labels },
    menuHead('screen'),
    { kind: 'flip', label: TX('menu.hide_hud.name'), help: TX('menu.hide_hud.about'), keys: () => keyLabel('hud'), at: () => !!UI.hideHud, set: v => { UI.hideHud = v; }, def: false, see: true },
    { kind: 'go', label: TX('menu.tips.again'), help: TX('menu.tips.about'), go: () => { if (ED.hero) ED.hero.tips = []; menuSay(TX('menu.tips.done')); } },
    E.lang.offer() && { kind: 'pick', label: TX('menu.language.name'), help: TX('menu.language.about'), options: E.lang.available.map(c => [c, E.lang.name(c)]), many: true, at: () => E.lang.code, set: chooseLanguage, off: () => ED.mode === 'title' ? null : TX('menu.language.title') }   // (a choice starts the game again, on the title: where a restart costs nothing)
  ],
  controls: tab => controlsRows(tab),
  difficulty() {
    const ez = () => Math.round(DIFF_ROWS.reduce((a, [k, , , up]) => a + Math.log2(DIFF[k] || 1) * up, 0) * 2), sum = ez();   // a one-glance summary: how far from the default, and which way
    return [{ kind: 'note', id: 'sum', text: sum ? sum > 0 ? TX('menu.diff.easier') : TX('menu.diff.harder') : TX('menu.diff.same'), tone: sum ? sum > 0 ? 'good' : 'bad' : 'dim' }]
      .concat(['hero', 'monsters', 'world'].flatMap(g => [menuHead('diff_' + g)].concat(DIFF_ROWS.filter(([k]) => menuDiffOf(k) === g).map(([k, label, about, up]) => ({ kind: 'slide', id: 'diff:' + k, label, help: about, min: .25, max: 4, step: .01, log: true, def: 1, say: menuX, at: () => DIFF[k], set: v => setDiff(k, v), tint: v => (v - 1) * up > 0 ? '#4fae72' : v === 1 ? '#a07ad8' : '#c85a4a' })))),
        [{ kind: 'go', label: TX('menu.diff.reset'), go: () => { settingsReset(); menuSay(TX('menu.diff.reset_done')); } }]);
  },
  tools: tab => devToolRows(tab),
  tuning: (sec, all) => devTuneRows(sec, all),
  help: tab => ({ keys: menuKeysRows, guide: menuGuideRows, about: menuAboutRows })[tab]()
};
const menuDiffOf = k => k.startsWith('hero') ? 'hero' : k.startsWith('foe') || k === 'density' ? 'monsters' : 'world';
/** what the foot says of a page while the keys are in the list */
const MENU_INTRO = {
  graphics: TX('menu.intro.graphics'), sound: TX('menu.intro.sound'), interface: TX('menu.intro.interface'), controls: TX('menu.intro.controls'), tools: DEV_SAYS.tools, tuning: DEV_SAYS.tuning,
  help: TX('menu.intro.help'), difficulty: TX('menu.intro.difficulty', { lo: menuX(.25), hi: menuX(4), eg: E.lang.num(1.4), eg_pct: pct(140) })
};
/** the overlays' words, as devDraw (62-developer.js) draws them over play: TUNED while the game's rules are not as shipped, and the frame rate, timings and monsters alive */
const menuTunedText = () => CAPS(TX('menu.tuned'));
const menuPerfText = () => { const ms = v => E.lang.num(v, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }); return CAPS(TX('menu.perf.overlay', { fps: NUM(Math.round(game.fps)), update: ms(game.stats.updateMs), draw: ms(game.stats.renderMs), count: ED.foes.length })); };

/* ---------- Help ---------- */
/** every key or button of the device in use, as bound now (Controls changes them); on the keyboard the fixed camera, sound and screen keys too */
function menuKeysRows() {
  const dev = ctlDevice(), pad = dev === 'gamepad', touch = dev === 'touch', out = [], info = (label, keys) => { if (keys) out.push({ kind: 'info', id: 'key:' + out.length, label, caps: () => [].concat(keys).filter(Boolean) }); };
  if (ED.mode === 'playground' && !touch) for (const [title, rows] of PG.helpGroups()) { out.push({ kind: 'head', id: 'pg:' + title, label: title }); for (const [what, keys] of rows) info(what, keys || TX('menu.help.unbound')); }   // (the playground's controls first, for its version: 93-playground.js; by touch its buttons name themselves)
  const own = ED.mode !== 'playground' || PG.state().version === 'game';   // (the game's own keys do nothing in the playground's new version)
  out.push({ kind: 'head', id: 'own', label: pad ? TX('menu.help.buttons') : touch ? TX('menu.help.touch') : TX('menu.help.keys') });
  if (touch) return out.concat([{ kind: 'note', id: 'touch', text: TX('menu.help.touch_about') }]);
  const both = (...a) => a.map(q => keyLabel(q)).filter(Boolean);
  if (own) for (const [a, label] of CONTROL_ACTIONS) if (!(pad && MOVE_ACTS.includes(a))) info(label, both(a).length ? both(a) : pad ? TX('menu.help.in_menu') : TX('menu.help.unbound'));
  info(TX('menu.help.menu'), both('pause')); if (!MOV.off) info(TX('menu.help.feel'), TX('menu.help.held', { key: keyLabel('interact') }));   // (89-feelings.js)
  out.push({ kind: 'head', id: 'panel', label: TX('menu.help.in_panel') });
  info(TX('menu.help.panel_back'), both('cancel')); info(TX('menu.help.panel_alt'), both('alt')); info(TX('menu.help.panel_tabs'), pad ? both('pagePrev', 'pageNext') : both('pageNext'));
  if (pad) info(TX('menu.help.panels'), both('panelPrev', 'panelNext'));
  else { out.push({ kind: 'head', id: 'fixed', label: TX('menu.help.fixed') }); for (const [what, ...a] of [[TX('menu.help.view'), 'camView'], [TX('menu.help.zoom'), 'camOut', 'camIn'], [TX('menu.help.turn'), 'camLeft', 'camRight'], [TX('menu.reset_camera.name'), 'camReset'], [TX('menu.mute.name'), 'mute'], [TX('menu.hide_hud.name'), 'hud']]) info(what, both(...a)); }
  return out.concat([{ kind: 'go', label: TX('menu.help.change'), help: TX('menu.help.bound'), more: true, go: () => menuGo('controls') }]);
}
/** where each common change lives (the question's id, the page it opens and the row it shows), and how the tuning works. A playtester's text a player can reach: dev.guide.* lines, which
 *  translation skips (DESIGN.md, Words) */
const HELP_GUIDE = [['tools', 'tools/spawn'], ['monster_behaves', 'monsters', 'sight'], ['monster_strength', 'monsters'], ['item', 'loot'], ['loot', 'loot', 'dropChance'], ['boss', 'bosses'], ['skill', 'skills'], ['dodge', 'hero', 'dodgeSpeed'], ['level', 'progress', 'xpCurve'], ['deep', 'monsters', 'foeHpGrowth'], ['gravity', 'world', 'gravity'], ['feel', 'world', 'hitStop']];
const menuGuideRows = () => [{ kind: 'head', id: 'guide', label: TX('dev.guide.title') }].concat(HELP_GUIDE.map(([id, tab, knobId]) => ({ kind: 'go', id: 'guide:' + id, label: TX('dev.guide.' + id + '.q'), help: TX('dev.guide.' + id + '.a'), more: true, go: () => menuGo(tab, knobId) })),
  [{ kind: 'head', id: 'pages', label: TX('dev.guide.pages.title') }], [1, 2, 3, 4, 5].map(i => ({ kind: 'note', id: 'line:' + i, text: TX('dev.guide.pages.line_' + i) })), [{ kind: 'head', id: 'more', label: TX('dev.guide.more.title') }, { kind: 'note', id: 'more:about', text: TX('dev.guide.more.about') }]);
const menuAboutRows = () => [
  { kind: 'head', id: 'build', label: TX('menu.help.build') },
  { kind: 'note', id: 'version', text: TX('menu.help.version', { version: E.versionLabel() }) },   // (the release and the commit it was built from)
  TOWN.standalone() ? { kind: 'note', id: 'elsewhere', text: TX('menu.help.elsewhere') } : { kind: 'go', label: TX('menu.help.every_page'), help: TX('menu.help.every_page.tip'), more: true, go: () => location.assign(TOWN.everyPage()) },   // (a copy that stands alone has none beside it: 57-quarter.js)
  { kind: 'go', label: TX('menu.help.copy'), help: TX('menu.help.copy.about'), go: () => menuCopy(E.diagnose(game).short, TX('menu.help.copied')) }
];

/* ---------- the search: the pages of that name, then the rows of every page that hold all the words, under their page's name; the inspectors' monsters, bosses, items and skills by name. What a player calls by another
   word is found too (menu.search.also) ---------- */
const menuRowText = r => [r.label, RWS_say(r.help), RWS_say(r.keys), r.group, r.key, r.kind === 'pick' && !r.many ? RWS_opts(r).map(o => o[1]).join(' ') : '', r.items ? r.items.map(i => i.label + ' ' + (RWS_say(i.help) || '')).join(' ') : ''].filter(Boolean).join(' ').toLowerCase();
/** [[what may be typed ...], [the rows' own words for it ...]] of each */
const MENU_ALSO = TX('menu.search.also').toLowerCase().split(';').map(s => s.split(':').map(t => t.split(',').map(w => w.trim()).filter(Boolean)));
/** does a text hold what is looked for: all its words, or the game's own word for it */
function menuAsks(q) {
  const words = q.split(/\s+/), ours = MENU_ALSO.filter(([said]) => said.some(w => w === q || w + 's' === q || (q.length > 2 && w.startsWith(q)))).flatMap(([, own]) => own || []);
  return text => words.every(w => text.includes(w)) || ours.some(w => text.includes(w));
}
function menuFound(q) {
  const out = [], holds = menuAsks(q), pages = [], known = new Set(); for (const [id, name] of MENU_LIST) {
    const T = menuTabs(id), to = (tab, label) => pages.push({ kind: 'go', id: 'page:' + id + ':' + tab, label, help: MENU_INTRO[id], more: true, go: () => { menuShow(id, tab); MENU.R.first(); } });
    if (holds(name.toLowerCase())) to(undefined, name); else for (const [tab, tname] of T) if (holds(tname.toLowerCase())) to(tab, name + ' › ' + tname);
    for (const [tab, tname] of id === 'help' ? T.filter(t => t[0] === 'keys') : T.length ? T : [[null, null]]) {
      const hit = MENU_ROWS[id](tab, true).filter(Boolean).filter(r => (RWS_TAKES(r) || r.kind === 'info') && holds(menuRowText(r)) && !(id === 'help' && known.has(r.label))).map(r => Object.assign(r, { id: id + ':' + tab + ':' + (r.id === undefined ? r.label : r.id) }));
      for (const r of hit) known.add(r.label);   // (a key that Controls has is not said twice)
      if (hit.length) out.push({ kind: 'head', id: 'in:' + id + ':' + tab, label: name + (tname ? ' › ' + tname : '') }, ...hit);
    }
  }
  const parts = devFound(holds); if (parts.length) out.push({ kind: 'head', id: 'in:parts', label: DEV_SAYS.found }, ...parts);
  if (pages.length) out.unshift({ kind: 'head', id: 'in:pages', label: TX('menu.search.pages') }, ...pages);
  return out.length ? out : [{ kind: 'note', id: 'none', text: TX('menu.search.none') }];
}

/* ---------- the window: its rows, where to go ---------- */
/** the open page's rows anew (after a change, a search, a new page): asked for once a step at the most, as the next step begins */
function menuRender() { MENU.stale = true; }
function menuFill() {
  MENU.stale = false; const q = MENU.find.trim().toLowerCase(), rows = q ? menuFound(q) : MENU_ROWS[MENU.page](menuTab()); MENU.R.set(rows); MENU.meta = MENU.R.list.some(r => menuMeta(r)); MENU.key = null;
}
/** another page, or a tab of the one that is open, from its top */
function menuShow(page, tab) {
  const was = MENU.page + '/' + menuTab(), T = tab || (page !== MENU.page ? MENU.tab[page] : null); MENU.page = page; if (T) MENU.tab[page] = T; MENU.find = ''; MENU.say = null; const now = page + '/' + menuTab(); if (now !== was || MENU.stale) { E.store.set('ed:menu:tab', menuTabs(page).length ? now : page); MENU.R.at = null; MENU.R.y = 0; } menuFill();
}
/** a page (and one row of it: a knob's id, a row's), the keys in its rows */
function menuGo(name, id) {
  const at = menuNamed(name); if (!at) return false; if (id && at[0] === 'tuning') { const K = tuneKnob(id); if (K && K.tier === 2) DEV_UI.tier = 2; }
  menuShow(...at); MENU.nav = false; if (!(id && (MENU.R.go('knob:' + id) || MENU.R.go(id)))) MENU.R.first(); return true;
}
/** the next page (d), or the next of the page's tabs */
function menuTurn(d) { const L = MENU_LIST, i = L.findIndex(p => p[0] === MENU.page); sfx('select', { vol: .4 }); UI.keyNav = true; const nav = MENU.nav; menuShow(L[(i + d + L.length) % L.length][0]); MENU.nav = nav; if (!nav) MENU.R.first(); }
function menuTurnTab(d) { const T = menuTabs(MENU.page), i = T.findIndex(t => t[0] === menuTab()); if (!T.length || MENU.find) return false; sfx('select', { vol: .4 }); menuShow(MENU.page, T[(i + d + T.length) % T.length][0]); if (!MENU.nav) MENU.R.first(); return true; }
MENU.R.onDone = () => menuRender(); MENU.R.onTake = () => { MENU.nav = false; };
MENU.R.onSee = r => { if (MENU.find) return; const m = UI.mouse; MENU.peek = .85; MENU.peekAt = { id: r.id, x: m.x, y: m.y }; };
/** copied: to the clipboard, and a line says so (done); where it refuses (a frame without clipboard-write, a page with none), and in a recorded or replayed session (what it would answer is no part of the
 *  record), a sheet with the words chosen, to copy by hand */
function menuCopy(text, done) {
  const byHand = () => UI.open('sheet', { title: TX('menu.sheet.copy'), about: TX('menu.sheet.copy.about'), text, read: true }), S0 = E.session; let p = null;
  if (!(S0 && (S0.recording || S0.replaying))) try { const c = navigator.clipboard; p = c && typeof c.writeText === 'function' ? c.writeText(text) : null; } catch (err) { p = null; }
  if (p && typeof p.then === 'function') p.then(() => menuSay(done), byHand); else byHand();
}

/* ---------- its measures ---------- */
const menuW = W => Math.min(W - 8, 560), menuH = (W, H) => Math.min(H - 8 - (TOUCH.el ? UI.frame.barB : 0), UI_tall() ? 760 : 420);
/** where its parts stand in x, y, w, h: nav (the list of pages, its cells), tabs, rows, foot, hint */
function menuLay(x, y, w, h) {
  const t = RWS_thumb(), ch = Math.max(UI_bh(UI_tv() ? 18 : 15), t), top = y + 19, hint = t ? 0 : UI_lh(UI_tv() ? 10 : 8), bot = y + h - 6 - hint, room = bot - top, n = MENU_LIST.length + 1, hh = UI_tv() ? 14 : 11, wide = Math.max(...MENU_LIST.map(p => E.font.width(p[1]))) + 26;
  const two = n * ch > room && t > 0, heads = !two && n * ch + 3 * hh <= room, cw = two ? Math.max(t, 46) : wide, cells = []; let cy = top;
  if (two) { cells.push({ id: 'find', x: x + 6, y: cy, w: cw * 2 + 2, h: ch }); cy += ch + 2; MENU_LIST.forEach(([id], i) => cells.push({ id, x: x + 6 + (i % 2) * (cw + 2), y: cy + (i >> 1) * (ch + 1), w: cw, h: ch, small: true })); }
  else { cells.push({ id: 'find', x: x + 6, y: cy, w: cw, h: ch - 1 }); cy += ch + 2; for (const [g, P0] of MENU_PAGES) { if (heads) { cells.push({ head: g, x: x + 6, y: cy, w: cw, h: hh }); cy += hh; } for (const [id] of P0) { cells.push({ id, x: x + 6, y: cy, w: cw, h: ch - 1 }); cy += ch; } if (!heads) cy += 1; } }
  const nw = two ? cw * 2 + 2 : cw, px0 = x + 6 + nw + 5, pw = x + w - 6 - px0, T = MENU.find ? [] : menuTabs(MENU.page), tabs = T.length ? menuTabLay(T, px0, top, pw) : null, f0 = tabs ? tabs.y1 + 2 : top;
  // the foot is as tall as the page's longest help (three lines at least, and no more than the page can spare), so it keeps still as the focus moves
  const lh = UI_lh(9), most = Math.max(2, Math.min(UI_tall() ? 6 : t ? 2 : 4, Math.floor(room * .26 / lh))), key = [pw, most, MENU.page, menuTab(), MENU.find, MENU.R.list.length].join(':');
  if (MENU.key !== key) { MENU.key = key; MENU.lines = clamp(Math.max(2, ...MENU.R.list.slice(0, 220).map(r => { const s = RWS_say(r.help); return s ? E.font.wrap(s, pw - 12).length : 0; })), 2, most); }
  const fh = MENU.lines * lh + 6 + (MENU.meta ? UI_lh(UI_tv() ? 9 : 7) : 0), ry = f0;
  return { cells, tabs, rows: [px0 + 2, ry + 2, pw - 4, bot - fh - 3 - ry - 4], frame: [px0, ry, pw, bot - fh - 3 - ry], foot: [px0, bot - fh, pw, fh], hint: [x + 6, y + h - 4 - hint, w - 12, hint] };
}
/** the tabs in one row in the normal font, else in the tiny one, else in two; where they fit in none (a phone, a TV), the open one between two arrows */
function menuTabLay(T, x, y, w) {
  const t = RWS_thumb(), nums = T.map(q => MENU.page === 'tuning' ? devTabCount(q[0]) : 0), lay = (f, rows) => {
    const h = Math.max(t, f.font ? UI_bh(11, f) : UI_bh(13)), W0 = T.map((q, i) => Math.max(t, E.font.width(f.font ? CAPS(q[1]) : q[1], f) + 9 + (nums[i] ? 7 : 0))); let cx = x, cy = y, r = 1; const out = [];
    for (let i = 0; i < T.length; i++) { if (cx + W0[i] > x + w && cx > x) { if (++r > rows) return null; cx = x; cy += h + 1; } if (W0[i] > w) return null; out.push({ id: T[i][0], label: T[i][1], name: f.font ? CAPS(T[i][1]) : T[i][1], n: nums[i], x: cx, y: cy, w: W0[i], h }); cx += W0[i] + 2; }
    return { cells: out, f, y1: cy + h };
  };
  const L = lay({}, 1) || (!UI_tv() && !t && lay({ font: 'tiny' }, 1)) || (!t && lay(UI_tv() ? {} : { font: 'tiny' }, 2)) || (t && UI_tall() && lay({}, 3)); if (L) return L;
  const i = Math.max(0, T.findIndex(q => q[0] === menuTab())), h = Math.max(t, UI_bh(14)); return { step: true, f: {}, i, n: T.length, name: T[i][1], x, y, w, h, y1: y + h };
}

/* ---------- drawing ---------- */
/** what else the foot says of a row: its default, its key in play, where the code reads it */
function menuMeta(r) {
  if (!r) return ''; const k = RWS_say(r.keys), say = r.say || (v => r.kind === 'flip' ? TX(v ? 'rows.on' : 'rows.off') : r.kind === 'pick' ? ((RWS_opts(r).find(o => RWS_same(o[0], v)) || [])[1] || '') : NUM(v));
  return [r.def !== undefined && r.kind !== 'bind' ? TX('menu.meta.default', { value: say(r.def) }) : '', k ? TX('menu.meta.key', { keys: k }) : '', r.where ? DEV_SAYS.where + r.where : ''].filter(Boolean).join('  •  ');
}
function menuDraw(g, x, y, w, h) {
  const M = MENU, R = M.R; if (M.stale) menuFill(); const L = menuLay(x, y, w, h), t = RWS_thumb(); M.L = L;
  if (M.peek > 0) { menuPeek(g, L); return; }
  // the list of pages
  for (const c of L.cells) {
    if (c.head) { RWS_txt(g, CAPS(TX('menu.group.' + c.head)), c.x + 2, c.y + 4, '#8a7ea8', UI_tf()); continue; }
    if (c.id === 'find') { menuFindCell(g, c); continue; }
    const on = !M.find && M.page === c.id, me = on && M.nav && (UI.keyNav || !UI.mouse.active), over = hot(c.x, c.y, c.w, c.h, { label: menuTabName(c.id), click: () => { menuShow(c.id); M.nav = UI.keyNav; sfx('select', { vol: .4 }); } }) && !UI.keyNav && UI.mouse.active && !UI.mouse.finger;
    E.ui.box(g, c.x, c.y, c.w, c.h, { bg: on ? ['#43325f', '#281d40'] : over ? ['#2c2446', '#1c162e'] : ['#1b1530', '#130e20'], border: me ? GOLD : on ? '#a088c8' : '#30284a', shadow: false }); if (on) px.rect(g, c.x + 1, c.y + 2, 2, c.h - 4, GOLD);
    const ink = on ? '#fff6d8' : over ? '#e8e0f8' : '#b0a6c8', n = c.id === 'tuning' ? TUNE_SECTIONS.reduce((a, S) => a + devTabCount(S.id), 0) : c.id === 'tools' ? devCheats() : c.id === 'difficulty' ? DIFF_ROWS.filter(q => DIFF[q[0]] !== 1).length : 0, nf = { align: 'right', font: 'tiny' };
    if (c.small) { menuIcon(g, c.id, c.x + ((c.w - 9) >> 1), c.y + ((c.h - 17) >> 1), ink, on); const s = CAPS(menuTabName(c.id)), f = { font: 'tiny', align: 'center' }; RWS_txt(g, UI_fit(s, c.w - 2, f), c.x + c.w / 2, c.y + ((c.h - 17) >> 1) + 12, ink, f); if (n) RWS_txt(g, NUM(n), c.x + c.w - 3, c.y + 3, '#8fe3ff', nf); }
    else { menuIcon(g, c.id, c.x + 5, c.y + ((c.h - 9) >> 1), ink, on); RWS_txt(g, menuTabName(c.id), c.x + 18, UI_ty(c.y, c.h), ink); if (n) RWS_txt(g, NUM(n), c.x + c.w - 4, UI_ty(c.y, c.h, nf), '#8fe3ff', nf); }
  }
  // its tabs
  const T = L.tabs; if (T && T.step) {
    E.ui.box(g, T.x, T.y, T.w, T.h, { bg: ['#2a2440', '#1a152a'], border: '#4e4470', shadow: false }); const m = T.y + (T.h >> 1); RWS_arrow(g, T.x + 7, m, -1, GOLD); RWS_arrow(g, T.x + T.w - 8, m, 1, GOLD); RWS_txt(g, T.name + '  ' + NUM(T.i + 1) + '/' + NUM(T.n), T.x + T.w / 2, UI_ty(T.y, T.h), RWS_C.lit, { align: 'center' });
    for (const d of [-1, 1]) hot(d < 0 ? T.x : T.x + T.w / 2, T.y, T.w / 2, T.h, { label: d < 0 ? 'tab before' /* not words */ : 'tab after' /* not words: handles */, click: () => menuTurnTab(d) });
  } else if (T) for (const c of T.cells) { const on = c.id === menuTab(), over = hot(c.x, c.y, c.w + 2, c.h, { label: c.label, click: () => { menuShow(M.page, c.id); sfx('select', { vol: .4 }); } }) && !UI.keyNav && UI.mouse.active && !UI.mouse.finger; RWS_box(g, c.x, c.y, c.w, c.h, c.n ? c.name + '  ' : c.name, { on, f: T.f }); if (over && !on) px.rect(g, c.x + 2, c.y + c.h - 2, c.w - 4, 1, GOLD); if (c.n) RWS_txt(g, NUM(c.n), c.x + c.w - 3, c.y + 3, '#8fe3ff', { font: 'tiny', align: 'right' }); }
  // the rows, and the foot
  E.ui.box(g, ...L.frame, { bg: ['#0e0b1a', '#08060e'], border: M.nav || !UI.keyNav ? '#2e2644' : '#5a4a80', shadow: false, gradient: false }); R.draw(g, ...L.rows, !M.nav || (!UI.keyNav && !!R.at));
  menuFoot(g, ...L.foot);
  if (L.hint[3]) menuHint(g, ...L.hint);
  if (t && UI.top() === UI.panels.settings) TYP_over(TYP.o ? null : { value: M.find, label: TX('menu.find'), keep: true, find: true, change: menuFindAs, done: menuFindDone }, ...(c => [c.x, c.y, c.w, c.h])(L.cells[0])); else if (TYP.over) TYP_over(null);
}
function menuIcon(g, id, x, y, c, on) { const lit = on ? GOLD : E.shade(c, .3); MENU_ICONS[id].forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] !== '.') px.rect(g, x + i, y + j, 1, 1, row[i] === 'o' ? lit : c); }); }
/** the field over the list: Find, or what is typed */
const menuFindAs = s => { MENU.find = s; MENU.nav = false; MENU.R.at = null; menuRender(); }, menuFindDone = s => { if (s === null) { MENU.find = ''; MENU.nav = true; } else if (MENU.find.trim()) { MENU.nav = false; UI.keyNav = true; menuFill(); MENU.R.first(); } menuRender(); };
function menuFindType() { TYP_begin({ value: MENU.find, label: TX('menu.find'), find: true, leaves: true, change: menuFindAs, done: menuFindDone }); }
function menuFindCell(g, c) {
  const M = MENU, on = TYP.o && TYP.o.find, f = {}, room = c.w - 20 - (M.find ? 10 : 0);
  E.ui.box(g, c.x, c.y, c.w, c.h, { bg: '#0c0818', border: on ? GOLD : M.find ? '#a088c8' : '#3a3054', shadow: false, gradient: false }); menuIcon(g, 'find', c.x + 4, c.y + ((c.h - 9) >> 1), on || M.find ? '#fff6d8' : '#8a7ea8', on);
  hot(c.x, c.y, c.w, c.h, { label: TX('menu.find'), click: () => { if (!UI.mouse.finger) menuFindType(); } });
  if (on) TYP_draw(g, c.x + 16, UI_ty(c.y, c.h, f), room, RWS_C.lit, f); else RWS_txt(g, UI_fit(M.find || TX('menu.find.short'), room, f), c.x + 16, UI_ty(c.y, c.h, f), M.find ? RWS_C.lit : '#8a7ea8', f);
  if (M.find) { RWS_txt(g, '×', c.x + c.w - 9, UI_ty(c.y, c.h, f), '#ff9a7a', f); const t = Math.max(12, RWS_thumb()); hot(c.x + c.w - t, c.y, t, c.h, { label: 'clear' /* not words: a handle */, click: () => { if (TYP.o) TYP_end(false); M.find = ''; M.nav = true; menuFill(); } }); }
}
/** the foot: a line said for a while (menuSay), else what the row in focus does, or what the page is while the keys are in the list */
function menuFoot(g, x, y, w, h) {
  const M = MENU, S = M.say; if (S && (game.real - S.t > 6 || (game.real - S.t > 1.2 && (M.R.at && M.R.at.id) !== S.at))) M.say = null;
  const r = M.nav && UI.keyNav ? null : M.R.now(), text = M.say ? M.say.text : r ? M.R.help() : M.find.trim() ? TX('menu.search.count', { count: M.R.list.filter(q => RWS_TAKES(q) || q.kind === 'info').length }) : MENU_INTRO[M.page] || '', meta = M.say || !r ? '' : menuMeta(r), lh = UI_lh(9), n = MENU.lines, c = M.say ? GOLD : r && RWS_off(r) ? RWS_C.bad : '#c8c0d8';
  E.ui.box(g, x, y, w, h, { bg: ['#161128', '#100c1c'], border: M.say ? '#8a6a3a' : '#30284a', shadow: false });
  let L = E.font.wrap(text, w - 12), f = {}, step = lh; if (L.length > n && !UI_tv() && !E.lang.big) { f = { font: 'tiny' }; L = E.font.wrap(text, w - 12, f); step = 7; } const fit = Math.max(1, Math.floor((n * lh + 3) / step)); if (L.length > fit) { L = L.slice(0, fit); L[fit - 1] = UI_fit(L[fit - 1], w - 18, f) + '…'; }
  L.forEach((s, i) => RWS_txt(g, s, x + 6, y + 4 + i * step, c, f)); if (meta) { const mf = UI_tf(); RWS_txt(g, UI_fit(mf.font ? CAPS(meta).replaceAll('×', 'X') : CAPS(meta), w - 12, mf), x + 6, y + h - (mf.font ? 8 : 11), '#8f7fb8', mf); }   // (the tiny font has no ×)
}
function menuHint(g, x, y, w) {
  const pad = ctlDevice() === 'gamepad', f = UI_tf({ align: 'center' }), K = a => keyLabel(a, true), H = (id, v) => CAPS(TX('menu.hint.' + id, v)), T = menuTabs(MENU.page).length > 0;
  const all = pad ? [H('press', { key: K('confirm') }), H('default', { key: K('alt') }), H('page', { key: K('pagePrev') + ' ' + K('pageNext') }), T && H('tab', { key: K('panelPrev') + ' ' + K('panelNext') }), H('back', { key: K('cancel') })]
    : [H('pick', { key: '↑↓' }), H('change', { key: '←→' }), H('press', { key: K('confirm') }), H('default', { key: 'Del' /* not words: a key's name */ }), H('page', { key: K('pageNext') }), H('find', { key: '/' }), H('back', { key: K('cancel') })];
  let P0 = all.filter(Boolean); while (P0.length > 2 && E.font.width(P0.join('  •  '), f) > w) P0.splice(P0.length - 2, 1); RWS_txt(g, P0.join('  •  '), x + w / 2, y, '#7a7098', f);
}
/** the window stands aside: the changed row alone, where it was, over the game */
function menuPeek(g, L) {
  const R = MENU.R, at = MENU.peekAt, i = R.lines.findIndex(q => q.r.id === at.id); if (i < 0) { MENU.peek = 0; return; } const [x, y, w, h] = L.rows, l = R.lines[i], ry = clamp(y + l.y - Math.round(R.y), y, y + h - l.h);
  R.box = [x - 2, ry - 2, w + 4, l.h + 4]; E.ui.box(g, x - 4, ry - 4, w + 8, l.h + 7, { bg: ['#1c1830', '#100c1c'], border: PANEL_BORDER }); R.line(g, l, x, ry, w - (R.most() > 0 ? 5 : 0), true);
}

/* ---------- a step of it ---------- */
function menuUpdate(dt) {
  const M = MENU, K = UI_in(), R = M.R, m = UI.mouse; R.step(dt); if (M.stale && !TYP.o) menuFill();
  if (M.peek > 0) { const at = M.peekAt; if (!m.down) M.peek -= dt; else M.peek = Math.max(M.peek, .35); if (!m.down && !UI.keyNav && Math.hypot(m.x - at.x, m.y - at.y) > 5) M.peek = 0; if (K.pressed('menuUp') || K.pressed('menuDown') || pageStepped(K)) M.peek = 0; }
  if (TYP.o) return; const d = pageStep(); if (d && !R.many) { menuTurn(d); return; }
  const tab = K.pressed('panelNext') ? 1 : K.pressed('panelPrev') ? -1 : 0; if (tab && !R.many && menuTurnTab(tab)) return;
  if (M.nav && !R.many) {
    const i = MENU_LIST.findIndex(p => p[0] === M.page), n = MENU_LIST.length, up = K.repeat('menuUp'), down = K.repeat('menuDown');
    if (up || down) { UI.keyNav = true; sfx('select', { vol: .3 }); menuShow(MENU_LIST[(i + (down ? 1 : n - 1)) % n][0]); return; }
    if (K.pressed('confirm') || K.pressed('menuRight')) { K.consumeAll(); UI.keyNav = true; M.nav = false; if (!R.now()) R.first(); else R.seen = true; sfx('select', { vol: .4 }); } return;
  }
  if (R.keys(K) === 'left' && !R.many) { M.nav = true; sfx('select', { vol: .3 }); }
}
const pageStepped = K => K.pressed('pagePrev') || K.pressed('pageNext') || K.pressed('cancel');
UI.def('settings', { title: CAPS(TX('menu.title')), captureKeys: true, w: menuW, h: menuH, get box() { return !(MENU.peek > 0); }, get dim() { return !(MENU.peek > 0); }, grabs: () => !!FORM.capture,
  open(o) {
    const M = MENU; if (o && o.tab) menuTo(o.tab); M.find = ''; M.say = null; M.peek = 0; M.nav = !(o && o.id); const dev = ctlDevice(); if (!(o && o.tab)) M.tab.controls = dev === 'gamepad' ? 'pad' : dev === 'touch' ? 'touch' : 'keys';   // (Controls opens on the page of the device in use)
    M.R.at = null; M.R.y = 0; menuFill(); if (o && o.id) M.R.go('knob:' + o.id) || M.R.go(o.id);
  },
  close() { FORM.capture = null; if (TYP.o) TYP_end(false); TYP_over(null); MENU.R.many = null; },
  back() { const M = MENU; if (M.R.back()) return true; if (M.find) { M.find = ''; M.nav = true; menuFill(); return true; } if (!M.nav && UI.keyNav) { M.nav = true; sfx('cancel', { vol: .4 }); return true; } return false; },
  update(dt) { if (FORM.capture) { captureStep(); return; } menuUpdate(dt); }, draw: menuDraw,
  wheel(d) { MENU.R.wheel(d); }, flicks: () => MENU.R.slid !== undefined && game.real - MENU.R.slid < .4,   // (a finger that slid along a bar flicked nothing away)
  /** for tests and tools: the page open, its rows by name (what each says now), one found, pressed, set, as a player would */
  api: {
    get page() { return MENU.page; }, get tab() { return menuTab(); }, get say() { return MENU.say && MENU.say.text; }, get focus() { const r = MENU.R.now(); return r && r.label; }, MENU, pages: () => MENU_LIST.map(p => p[0]), tabs: p => menuTabs(p || MENU.page).map(t => t[0]), go: menuGo,
    rows() { if (MENU.stale) menuFill(); return MENU.R.list.map(r => ({ kind: r.kind, id: r.id, label: r.label || RWS_say(r.text), value: r.at ? r.at() : r.text ? RWS_say(r.text) : r.caps ? r.caps().join(' ') : undefined, off: RWS_off(r), changed: RWS_TAKES(r) && RWS_changed(r), items: RWS_cells(r) ? RWS_cells(r).map(c => ({ label: c.label, on: !!c.on, off: c.off })) : undefined })); },
    row(name) { if (MENU.stale) menuFill(); return MENU.R.list.find(r => r.id === name || r.label === name) || null; },
    set(name, v) { const r = this.row(name); if (!r || RWS_off(r)) return false; MENU.R.does(r, () => r.set(v)); return true; },
    press(name) { if (MENU.stale) menuFill(); for (const r of MENU.R.list) { const C = RWS_cells(r), c = C && C.find(q => q.label === name); if (c) { if (c.off) return false; MENU.R.does(r, c.go); return true; } } const r = this.row(name); if (!r || RWS_off(r) || !RWS_KIND[r.kind] || !RWS_KIND[r.kind].press) return false; MENU.R.does(r, () => RWS_KIND[r.kind].press(r, MENU.R)); return true; },
    find(q) { menuFindAs(q); menuFill(); return this.rows(); }, shown: () => MENU.L
  } });
// a key of the keyboard: / begins a search, a digit types over the number in focus, a letter finds a choice in an open list
addEventListener('keydown', e => { if (!UI.top() || UI.top().id !== 'settings' || FORM.capture || TYP.o || e.repeat) return; if (e.key === '/' || (e.key === 'f' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); menuFindType(); } else if (RWS_key(MENU.R, e)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

/* ---------- a sheet of paper over the window: words to copy by hand, or a place to paste some (the page never reads the clipboard: 52in1's frame may refuse it). The words stand in a field of the page's
 * own, over the picture of one ---------- */
const SHEET = { el: null, o: null, focus: 0 };
const sheetBtns = () => SHEET.o.read ? [[CAPS(TX('menu.sheet.done')), () => UI.close('sheet')]] : [[CAPS(SHEET.o.act), () => { const s = SHEET.el.value, o = SHEET.o; UI.close('sheet'); o.go(s); }], [CAPS(TX('menu.sheet.cancel')), () => UI.close('sheet')]];
UI.def('sheet', { get title() { return SHEET.o ? CAPS(SHEET.o.title) : ''; }, captureKeys: true, w: W => Math.min(W - 16, 340), h: (W, H) => Math.min(H - 16 - (TOUCH.el ? UI.frame.barB : 0), 210),
  open(o) {
    SHEET.o = o; SHEET.focus = 0; const el = SHEET.el = document.createElement('textarea'); el.id = 'ed-sheet'; el.spellcheck = false; el.readOnly = !!o.read; el.value = o.text || ''; el.setAttribute('aria-label', o.title);
    el.style.cssText = 'position:absolute;z-index:6;box-sizing:border-box;resize:none;border:0;outline:none;border-radius:0;margin:0;padding:6px;background:#0c0818;color:#e8e0f8;font:13px/1.45 ui-monospace,monospace;user-select:text;-webkit-user-select:text;touch-action:pan-y';
    el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); UI.close('sheet'); } }); document.getElementById('stage').appendChild(el); el.focus({ preventScroll: true }); if (o.read) el.setSelectionRange(0, el.value.length);
  },
  close() { if (SHEET.el) SHEET.el.remove(); SHEET.el = null; },
  update() { const K = UI_in(), n = sheetBtns().length; if (K.repeat('menuLeft') || K.repeat('menuRight')) { SHEET.focus = (SHEET.focus + 1) % n; UI.keyNav = true; } if (K.pressed('confirm')) { K.consumeAll(); sheetBtns()[SHEET.focus][1](); } },
  draw(g, x, y, w, h) {
    const o = SHEET.o, L = E.font.wrap(o.about, w - 16), lh = UI_lh(9), t = Math.max(15, RWS_thumb()), by = y + h - t - 7, top = y + 20 + L.length * lh + 3, sc = game.screen, B = sheetBtns(), bw = Math.min(110, Math.floor((w - 20) / B.length)); L.forEach((s, i) => RWS_txt(g, s, x + 8, y + 19 + i * lh, '#c8c0d8'));
    px.rect(g, x + 7, top - 1, w - 14, by - top - 3, '#6a5a88'); const s = SHEET.el && SHEET.el.style; if (s) { s.left = ((x + 8) * sc.S + sc.OX) / sc.dpr + 'px'; s.top = (top * sc.S + sc.OY) / sc.dpr + 'px'; s.width = (w - 16) * sc.S / sc.dpr + 'px'; s.height = (by - top - 5) * sc.S / sc.dpr + 'px'; }
    B.forEach(([label, fn], i) => button(g, x + w - 8 - (B.length - i) * (bw + 4) + 4, by, bw, t, label, fn, { focus: UI.keyNav && SHEET.focus === i }));
  } });
