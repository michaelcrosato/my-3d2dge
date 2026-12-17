// The standard features every game gets (engine section 10b, and E.Shell's standard menu), on both editions. Each test
// holds one promise the cards make, so a game can rely on it without writing it:
//   settings     game.settings: defaults, checked values (a slider kept in range, a choice among its options), a game's
//                own settings, saved per game with a version and loaded back, bad saved values falling back to their
//                defaults, blocked storage (the game plays on, saved: false), shake and flashes scaled by them
//   pausing      pause(reason), resume(), pauseReason; a pausable scene pauses when the window loses focus or the page is
//                hidden (not a title; regaining focus never resumes; autoPause: false keeps it running) and when the
//                controller in use is unplugged
//   input        input.label() per device and controller family, the touch START (Act:menu) starting a title and pausing
//                a scene in play; on the full engine rebind() (a conflict or a reserved code changes nothing, the arrow
//                keys and d-pad stay on the moves, bindings survive use() and are saved), resetBindings(); an open dialog's
//                keys following the device in use; no preset with Ctrl beside WASD, and the RTS kit (Ctrl and a digit for
//                its groups) asking before the page goes while a match runs, on a page of its own
//   page         the viewport (viewport-fit=cover, pinch zoom left alone) and the canvas's touch-action; a fixed
//                resolution filling a high-density screen ('auto' scale) or kept whole ('sharp'); expand filling every
//                shape with no bars; the touch stick pressing the directions; a bottom dialog clear of the touch buttons;
//                a tap or click on a menu entry picking it and on a dialog box turning the page; input.layoutDevice held
//                under a press until its tap is read, let go by a drag past a tap's reach and by a new scene
//   corner       the menu and full-screen buttons: shown on a title and while paused, hidden in play; the menu button
//                pauses (the agent edition: and resumes); full screen from a click, and the player's choice kept (leaving
//                it means a phone's tap no longer takes it there)
//   menu (full)  Escape opens the pause screen (Resume, Settings, Controls, Full screen, Quit to title); arrows and Enter
//                move and choose; a slider turns with the arrows; the controls screen rebinds a key by pressing it, says
//                a conflict, Escape cancels; P closes the menu and resumes; Quit asks first (Keep playing has the focus);
//                the corner's menu on a title opens the settings and the title waits; a game's own E.Shell takes over
//                from the engine's; touch buttons follow the player's side, size and visibility settings
//   boot         boot steps run in order (all at once headless, waiting for a promise; game.booted); a failing step
//                stops the start and is in game.errors; in a page the boot screen takes over the splash, shows the
//                system's lines and each step, draws nothing from the game's random numbers and goes once the game has
//                drawn; a failing step, or a script error before play, turns it into a report (what failed, the error,
//                a code, the engine, the canvas) whose Continue takes it away, and a failure the game reports itself while
//                it boots stays on it as the later steps run; after play an error goes to the red box with the report's line; boot: false takes a splash away; E.diagnose()
//   saves (full) game.saves: three slots and an autosave with their place, level and time played (counted in the game's
//                scenes, not its titles); save, load, copy, erase; kept in storage per game, read back after a reload; a
//                damaged save and one from a newer version refused without an error, an older one migrated; blocked
//                storage keeping them for the visit; the pause menu's Save (while canSave) and Load (menu: { saves }),
//                the save screen's slots, Save here, and Erase asking first
// Usage: node tools/standard-test.mjs [--node]   (exit code 1 on a failure; CHROMIUM_PATH picks a browser)
import { chromium } from './browser.mjs';
import { load as loadEngine, engineSource } from './engine-lib.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const EDITIONS = [['full', 'engine/my-3d2dge.js'], ['agent', 'engine/my-3d2dge-agent.js']];
const failures = [];
let passed = 0;
const check = (name, ok, detail = '') => { if (ok) passed++; else { failures.push(name + (detail ? ': ' + detail : '')); console.log('  FAIL ' + name + (detail ? ': ' + detail : '')); } };
const load = file => loadEngine(EDITIONS.find(e => e[1] === file)[0], { console: { log() {}, warn() {}, error: console.error } });   // (with its modules)
const scenes = () => ({ title: { update() {}, draw() {} }, play: { pausable: true, update() {}, draw() {} } });

// ---- in Node: what needs no screen
for (const [ed, file] of EDITIONS) {
  const E = load(file);
  console.log(`\n${ed} edition (Node)`);
  const game = new E.Game({ headless: true, menu: { settings: [{ key: 'hints', label: 'Hints', value: true }, { key: 'level', options: ['Easy', 'Normal', 'Hard'], value: 'Normal' }] } }), S = game.settings;
  check(`${ed}: settings have their defaults`, S.volume === .7 && S.sound === true && S.shake === 1 && S.scale === 'auto' && S.fullscreen === null, JSON.stringify(S));
  check(`${ed}: a slider is kept in range, a bad value changes nothing`, S.set('volume', 3) === 1 && S.set('volume', 'loud') === 1 && S.set('volume', .25) === .25 && game.audio.volume === .25);
  check(`${ed}: a choice must be one of its options`, S.set('scale', 'huge') === 'auto' && S.set('scale', 'sharp') === 'sharp' && game.screen.scale === 'sharp');
  check(`${ed}: a game's own settings sit beside them (toggle and choice inferred)`, S.hints === true && S.spec('hints').type === 'toggle' && S.spec('level').type === 'select' && S.set('level', 'Hard') === 'Hard' && S.set('level', 'Insane') === 'Hard' && S.keys('Game').join() === 'hints,level');
  check(`${ed}: a setting cannot take a name the settings object uses`, S.define({ key: 'set', value: 1 }) === undefined && S.define({ key: 'saved', value: 1 }) === undefined && typeof S.set === 'function');
  check(`${ed}: JSON of game.settings is the values alone`, JSON.parse(JSON.stringify(S)).volume === .25 && !('_specs' in JSON.parse(JSON.stringify(S))));
  S.reset('Sound'); check(`${ed}: reset(group) puts a group back to its defaults`, S.volume === .7 && S.level === 'Hard');
  S.set('shake', 0); game.shake(5); check(`${ed}: settings.shake 0 means no shake`, game._shakeAmt === 0);
  S.set('flashes', .5); game.flash('#fff', .1, 1); check(`${ed}: settings.flashes dims flashes`, game._flash.k === .5);
  // pausing
  game.start({ scenes: scenes(), scene: 'play' }); game.advance(1 / 60);
  check(`${ed}: pause(reason) and resume()`, game.pause('focus') && game.paused && game.pauseReason === 'focus' && !game.pause('player') && (game.resume(), !game.paused && game.pauseReason === null));
  game.input.tap('pause'); game.advance(1 / 60); const byKey = game.paused && game.pauseReason === 'player'; game.input.tap('pause'); game.advance(1 / 60);
  check(`${ed}: the pause action sets pauseReason 'player', resuming clears it`, byKey && !game.paused && game.pauseReason === null);
  game.input.padIndex = 0; game.input.lastDevice = 'gamepad'; game.advance(1 / 120);   // (no gamepads here: the one in use is gone)
  check(`${ed}: a pausable scene pauses when the controller in use is unplugged`, game.paused && game.pauseReason === 'controller', game.pauseReason);
  game.resume(); game.go('title', null, { fade: 0 }); game.advance(1 / 60); game.input.padIndex = 0; game.input.lastDevice = 'gamepad'; game.advance(1 / 120);
  check(`${ed}: a title doesn't pause for it`, !game.paused);
  // the touch START: Start on a title, pause in play
  game.input.press('Act:menu'); game.advance(1 / 120); const started = game.input.pressed('start'); game.input.release('Act:menu');
  game.go('play', null, { fade: 0 }); game.advance(1 / 60); game.input.press('Act:menu'); game.advance(1 / 120); game.input.release('Act:menu');
  check(`${ed}: the touch START (Act:menu) starts a title and pauses a scene in play`, started && game.paused);
  const own = new E.Game({ headless: true, input: { start: ['Enter'], pause: ['Escape'], jump: ['Space'] } }).input.map;
  check(`${ed}: a game's own input layout gets the touch START too`, own.start.includes('Act:menu') && own.pause.includes('Act:menu') && !own.jump.includes('Act:menu'), JSON.stringify(own));
  // labels
  const I = game.input;
  check(`${ed}: input.label: the key, the mouse button, the gamepad button (PlayStation's by default)`, I.label('attack', 'keyboard') === 'J' && I.label('attack', 'mouse') === 'Left click' && I.label('attack', 'gamepad') === '✕' && I.label('up', 'keyboard') === 'W', [I.label('attack', 'keyboard'), I.label('attack', 'mouse'), I.label('attack', 'gamepad')].join());
  S.set('glyphs', 'xbox'); const xb = I.label('attack', 'gamepad'), opts = S.spec('glyphs').options.map(o => o[0]).join(); I.glyphs = 'nintendo'; const nin = I.label('attack', 'gamepad'); I.glyphs = 'auto'; I.padId = 'DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c)'; const auto = I.label('dash', 'gamepad'); I.padId = ''; S.set('glyphs', 'playstation');
  check(`${ed}: gamepad symbols: Settings offers PlayStation and Xbox; a game may still name a family or 'auto' (the controller's name)`, xb === 'A' && opts === 'playstation,xbox' && nin === 'B' && auto === '○' && I.glyphs === 'playstation', [xb, opts, nin, auto].join());
  // an open dialog's keys follow the device in use: a {key:} in its text, and a line that is a function, called again
  const gd = new E.Game({ headless: true }), D = new E.Dialog(gd); let calls = 0; gd.start({ scenes: scenes(), scene: 'play' }); gd.advance(1 / 60); gd.input.lastDevice = 'keyboard';
  D.say(['Press {key:attack} to swing.', () => (calls++, 'Hold ' + gd.input.label('attack') + ' to spin.')]); D.shown = D.pageLen;
  const kb = D.pages.map(p => p.join(' ')).join('|'); gd.input.lastDevice = 'gamepad'; D.update(1 / 120); const pad = D.pages.map(p => p.join(' ')).join('|');
  check(`${ed}: an open E.Dialog's keys follow the device ({key:} in its text, a line that is a function called again), the page kept as typed`, kb === 'Press J to swing.|Hold J to spin.' && pad === 'Press ✕ to swing.|Hold ✕ to spin.' && calls === 2 && D.i === 0 && !D.typing, `${kb} -> ${pad}, called ${calls}`);
  // never Ctrl (or ⌘) beside WASD: Ctrl+W closes the browser's tab before the page hears it (CONTROLS.md rule 1, D112)
  const ctrl = Object.entries(E.Input).filter(([, m]) => m && typeof m === 'object' && Object.values(m).some(cs => Array.isArray(cs) && cs.includes('KeyW'))).filter(([, m]) => Object.values(m).some(cs => Array.isArray(cs) && cs.some(c => /^(Control|Meta)/.test(c)))).map(([n]) => n);
  check(`${ed}: no input preset with WASD binds Ctrl or ⌘ (Ctrl+W closes the tab)`, !ctrl.length, ctrl.join());
  // boot, headless: the steps at once, in order; a failing one stops the start; a promise is waited for
  const order = [], gb = new E.Game({ headless: true });
  gb.start({ scenes: scenes(), scene: 'title', boot: { steps: [['One', () => order.push(1)], ['Two', g => order.push(g === gb ? 2 : 0)]] } });
  check(`${ed}: boot steps run in order, then the game starts (headless: at once)`, order.join() === '1,2' && gb.sceneName === 'title' && typeof gb.booted.then === 'function', order.join() + ' ' + gb.sceneName);
  const gf = new E.Game({ headless: true }); gf.start({ scenes: scenes(), scene: 'title', boot: { steps: [['Raising the harbour', () => { throw new Error('no tiles'); }], ['Never', () => order.push(9)]] } });
  check(`${ed}: a failing boot step stops the start and is in game.errors`, gf.sceneName === null && gf.bootError.message === 'no tiles' && /Raising the harbour/.test(gf.errors[0].where) && !order.includes(9), JSON.stringify(gf.errors.map(e => e.where)));
  const gp = new E.Game({ headless: true }); gp.start({ scenes: scenes(), scene: 'title', boot: { steps: [['Loading', () => new Promise(r => setTimeout(r, 5))]] } });
  const before = gp.sceneName; await gp.booted;
  check(`${ed}: a boot step's promise is waited for (await game.booted)`, before === null && gp.sceneName === 'title');
  const dg = E.diagnose(gb);
  check(`${ed}: E.diagnose() gives the report: its lines and a short one`, /^Engine +my-3D2dge v/.test(dg.text) && /Canvas +none \(headless\)/.test(dg.text) && /Scene +title/.test(dg.text) && dg.short.startsWith('v' + E.version), dg.text);
  if (ed === 'full') {
    check(`${ed}: rebind: done, then a conflict and a reserved code change nothing`, I.rebind('attack', 'keys', 'KeyF') === null && I.map.attack.includes('KeyF') && !I.map.attack.includes('KeyJ') && I.rebind('dash', 'keys', 'KeyF') === 'attack' && I.rebind('attack', 'keys', 'Escape') === 'reserved' && I.rebind('pause', 'keys', 'KeyQ') === 'reserved', JSON.stringify(I.map.attack));
    check(`${ed}: rebinding saves in settings.bindings and survives input.use()`, S.bindings.attack.keys[0] === 'KeyF' && (I.use(I.preset), I.map.attack.includes('KeyF')));
    I.rebind('up', 'keys', 'KeyI');
    check(`${ed}: the arrow keys and d-pad stay on the moves`, I.map.up.includes('KeyI') && I.map.up.includes('ArrowUp') && I.map.up.includes('Pad12') && !I.map.up.includes('KeyW'));
    I.resetBindings(); check(`${ed}: resetBindings() puts every action back`, I.map.attack.includes('KeyJ') && I.map.up.includes('KeyW') && JSON.stringify(S.bindings) === '{}');
    const g2 = new E.Game({ headless: true, menu: { controls: { skill: false, attack: 'Sword' } } }); g2.input.names = { skill: false, attack: 'Sword' };
    check(`${ed}: menu.controls hides an action from rebinding`, !g2.input.rebindable('skill') && g2.input.rebindable('attack') && !g2.input.rebindable('confirm'));
    // the player's zoom (camera: { zoom }): applied a quarter second after they stop, in steps unscaled by timeScale; a
    // factor carried from a scene with more room moves at the first step; a game's own setting called zoom is its own
    const gz = new E.Game({ headless: true }), zs = { a: { camera: { zoom: [.75, 2] }, update() {}, draw() {} }, b: { camera: { zoom: [.75, 1.5] }, update() {}, draw() {} } };
    gz.start({ scenes: zs, scene: 'a' }); gz.advance(1 / 60); gz.timeScale = 0; gz.zoomBy(1.2); const held = gz.zoom; gz.advance(.4);
    check(`${ed}: the player's zoom is drawn a quarter second after they stop, slow motion or stopped (timeScale 0) too`, held === 1 && gz.zoom === 1.2, `${held} then ${gz.zoom}`);
    gz.timeScale = 1; gz.settings.set('zoom', 2); gz.advance(.4); gz.go('b', null, { fade: 0 }); gz.advance(.1); const top = gz.zoom; gz.zoomBy(1 / 1.1); gz.advance(.4);
    check(`${ed}: a zoom carried into a scene with less room (2x into a 1.5x one) moves at the first step out`, top === 1.5 && gz.zoom < 1.5, `${top} then ${gz.zoom}`);
    const go = new E.Game({ headless: true, menu: { settings: [{ key: 'zoom', label: 'Map zoom', options: ['near', 'far'], value: 'near' }] } });
    go.start({ scenes: zs, scene: 'a' }); go.advance(1 / 60); go.zoomBy(1.2); go.advance(.4);
    check(`${ed}: a game's own setting called zoom stays its own (no camera zoom from it)`, go.settings.zoom === 'near' && go.zoom === 1 && !go._zoomStd(), `${go.settings.zoom}, ${go.zoom}x`);
    // save slots, headless: kept in memory, the time played counted in play and not on the title
    const gs = new E.Game({ headless: true, menu: { saves: true } }), SV = gs.saves; let st = { gold: 5 };
    SV.write = () => ({ data: { gold: st.gold }, place: 'Brightwater', level: 3 }); SV.read = s => { st = s.data; };
    gs.start({ scenes: scenes(), scene: 'title' }); gs.advance(1); const onTitle = SV.played; gs.go('play', null, { fade: 0 }); gs.advance(2);
    check(`${ed}: saves: time played counts in play, not on a title`, onTitle === 0 && Math.abs(SV.played - 2) < .05, `${onTitle} then ${SV.played}`);
    const empty = SV.list().every(r => r.empty) && SV.list().map(r => r.slot).join() === 'auto,0,1,2';
    st.gold = 50; const ok = SV.save(0); st.gold = 0; gs.advance(1); const back = SV.load(0);
    check(`${ed}: saves: a slot saved and loaded (read() given its data; the time played set back)`, empty && ok && back && st.gold === 50 && back.place === 'Brightwater' && back.level === 3 && Math.abs(SV.played - 2) < .05, JSON.stringify([empty, ok, st, back && back.time]));
    SV.copy(0, 2); SV.erase(0);
    check(`${ed}: saves: copy and erase`, SV.get(0) === null && SV.get(2).data.gold === 50 && SV.autosave() && SV.get('auto').data.gold === 50 && SV.latest().slot !== 0 && SV.any);
    check(`${ed}: saves: no slot 7, nothing to save without data`, SV.save(7) === false && new E.Game({ headless: true }).saves.save(0) === false && SV.load(1) === null);
  }
}

// ---- in Chromium: the page, the corner, the menu, saved settings, touch
if (!process.argv.includes('--node')) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  for (const [ed, file] of EDITIONS) {
    console.log(`\n${ed} edition (Chromium)`);
    const splash = load(file).bootSplash('HARBOUR');
    const engine = engineSource(ed).replace(/<\/script/gi, '<\\/script');
    // a page on an origin of its own (localStorage works there), the engine, and a small game with a title and a pausable play scene
    const PAGE = (opts = '{}') => `<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#000"><canvas id="screen" style="width:100vw;height:100vh;display:block"></canvas><script>${engine}</script><script>
      const E = My3D2dge, game = new E.Game(Object.assign({ canvas: 'screen', res: 'snes', loop: false }, ${opts}));
      window.played = 0;
      game.start({ scene: 'title', scenes: { title: { update() { if (game.input.pressed('start')) game.go('play', null, { fade: 0 }); }, draw(r) { r.sky(['#102', '#204']); } },
        play: { pausable: true, touch: ['jump', 'attack'], update() { window.played++; }, draw(r) { r.sky(['#210', '#420']); } } } });
      window.step = (n = 2) => { for (let i = 0; i < n; i++) game.advance(1 / 60, { draw: true }); };
      step(); </script></body></html>`;
    const desk = await browser.newContext();   // (one context: its storage lasts from page to page, as a browser's does)
    const open = async (opts, ctx = desk, url = 'http://standard.test/game.html') => {
      const page = await ctx.newPage(), errors = [];
      page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      await page.route('http://standard.test/**', r => r.fulfill({ contentType: 'text/html', body: PAGE(opts) }));
      await page.goto(url); page.errors = errors; return page;
    };
    const ev = (page, f, a) => page.evaluate(f, a);
    let p = await open();
    // the page made for phones
    const pg = await ev(p, () => ({ vp: document.querySelector('meta[name=viewport]').content, ta: getComputedStyle(document.getElementById('screen')).touchAction }));
    check(`${ed}: the page gets a viewport reaching the safe areas (pinch zoom left alone) and no page gestures on the canvas`, /viewport-fit=cover/.test(pg.vp) && !/user-scalable/.test(pg.vp) && pg.ta === 'none', JSON.stringify(pg));
    // the corner
    const corner = () => ev(p, () => { const c = document.getElementById('e3-corner'); return c && c.style.display !== 'none' ? [...c.children].filter(b => b.style.display !== 'none').map(b => b.getAttribute('aria-label')).join() : ''; });
    const onTitle = await corner();
    await p.keyboard.press('Enter'); await ev(p, () => step(3)); const inPlay = await corner();
    check(`${ed}: the corner's buttons show on a title (the agent edition: full screen alone, its menu is a pause) and hide in play`, onTitle === (ed === 'full' ? 'Menu,Full screen' : 'Full screen') && inPlay === '', onTitle + ' | ' + inPlay);
    // pausing by itself
    await ev(p, () => { window.dispatchEvent(new Event('blur')); step(); }); const blur = await ev(p, () => [game.paused, game.pauseReason]);
    await ev(p, () => { window.dispatchEvent(new Event('focus')); step(3); }); const back = await ev(p, () => game.paused);
    check(`${ed}: a scene in play pauses when the window loses focus, and stays paused when it comes back`, blur[0] && blur[1] === 'focus' && back, JSON.stringify([blur, back]));
    const whilePaused = await corner();
    if (ed === 'agent') {
      check(`${ed}: while paused the corner shows its menu button`, /Menu/.test(whilePaused), whilePaused);
      await p.click('#e3-corner button[aria-label=Menu]'); await ev(p, () => step());
      check(`${ed}: the corner's menu button resumes (and pauses) a scene in play`, !(await ev(p, () => game.paused)));
    } else {
      const pz = await ev(p, () => [game.shell && game.shell.screen, [...document.querySelectorAll('.esh-sh button')].map(b => b.textContent).join(), document.activeElement.textContent]);
      check(`${ed}: the pause screen opens by itself (Resume, Settings, Controls, Full screen, Quit to title), Resume focused; the corner hides`, pz[0] === 'pause' && pz[1] === 'Resume,Settings,Controls,Full screen,Quit to title' && pz[2] === 'Resume' && whilePaused === '', JSON.stringify(pz) + ' corner ' + whilePaused);
      // Settings by the keyboard, a slider turned by the arrows
      await p.keyboard.press('ArrowDown'); await ev(p, () => step()); await p.keyboard.press('Enter'); await ev(p, () => step());
      await p.keyboard.press('KeyE'); await ev(p, () => step());   // the next tab: Sound (Q and E turn them, as L1 and R1 do)
      const vol0 = await ev(p, () => game.settings.volume);
      await ev(p, () => { const r = [...document.querySelectorAll('.esh-row')].find(r => /^Volume/.test(r.textContent)).querySelector('input'); r.focus(); });
      await p.keyboard.press('ArrowRight'); await ev(p, () => step()); await p.keyboard.press('ArrowRight'); await ev(p, () => step());
      const st = await ev(p, () => [game.shell.screen, game.settings.volume, game.audio.volume, [...document.querySelectorAll('.esh-tabs button')].map(e => e.textContent).join(), (document.querySelector('.esh-tabs button.on') || {}).textContent, [...document.querySelectorAll('.esh-row')].some(r => /^Full screen/.test(r.textContent)), (document.querySelector('.esh-desc') || {}).textContent]);
      check(`${ed}: Settings: tabs Display, Sound and Comfort (E turns to Sound: its rows alone, the focused row's help below them); the arrows turn a slider, applied at once`, st[0] === 'settings' && st[1] > vol0 && st[2] === st[1] && st[3] === 'Display,Sound,Comfort' && st[4] === 'Sound' && !st[5], JSON.stringify([vol0, st]));
      const hov = await ev(p, () => { const b = [...document.querySelectorAll('.esh-sh .esh-row button, .esh-sh .esh-row input')].pop(), q = b.getBoundingClientRect();
        b.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: q.left + 4, clientY: q.top + 4, bubbles: true })); return document.activeElement === b; });
      check(`${ed}: the mouse over a row's control moves the focus there`, hov);
      await p.keyboard.press('Escape'); await ev(p, () => step());
      // Controls: rebind by pressing the key; a conflict is said and changes nothing; Escape cancels
      await ev(p, () => [...document.querySelectorAll('.esh-sh button')].find(b => b.textContent === 'Controls').click()); await ev(p, () => step());
      await p.click('.esh-bind button[aria-label^="Jump, keyboard"]'); await p.keyboard.press('KeyF'); await ev(p, () => step());
      const rb = await ev(p, () => [game.input.map.jump.includes('KeyF'), document.querySelector('.esh-status').textContent, game.settings.bindings.jump && game.settings.bindings.jump.keys]);
      await p.click('.esh-bind button[aria-label^="Attack, keyboard"]'); await p.keyboard.press('KeyF'); await ev(p, () => step());
      const cf = await ev(p, () => [document.querySelector('.esh-status').textContent, game.input.map.attack.includes('KeyF')]);
      await p.keyboard.press('Escape'); await ev(p, () => step());
      const cancel = await ev(p, () => [document.querySelector('.esh-status').textContent, game.shell.screen]);
      check(`${ed}: Controls: a key is rebound by pressing it, and saved`, rb[0] && /Jump: F/.test(rb[1]) && rb[2] && rb[2][0] === 'KeyF', JSON.stringify(rb));
      check(`${ed}: Controls: a conflict is said and changes nothing; Escape cancels the binding, not the screen`, /already Jump/.test(cf[0]) && !cf[1] && /Not changed/.test(cancel[0]) && cancel[1] === 'controls', JSON.stringify([cf, cancel]));
      // P closes the whole menu and resumes; the game sees none of it
      const before = await ev(p, () => window.played);
      await p.keyboard.press('KeyP'); await ev(p, () => step(4));
      const closed = await ev(p, () => [game.shell.screen, game.paused, window.played]);
      check(`${ed}: P (or Start) closes the menu and resumes`, closed[0] === null && !closed[1] && closed[2] > before, JSON.stringify(closed));
      // Quit to title asks first, with Keep playing focused
      await p.keyboard.press('Escape'); await ev(p, () => step(2));
      await ev(p, () => [...document.querySelectorAll('.esh-sh button')].find(b => b.textContent === 'Quit to title').click()); await ev(p, () => step());
      const q = await ev(p, () => [game.shell.screen, document.activeElement.textContent]);
      await p.keyboard.press('Escape'); await ev(p, () => step());
      const q2 = await ev(p, () => game.shell.screen);
      await ev(p, () => [...document.querySelectorAll('.esh-sh button')].find(b => b.textContent === 'Quit to title').click()); await ev(p, () => step());
      await ev(p, () => [...document.querySelectorAll('.esh-sh button')].find(b => b.textContent === 'Quit').click()); await ev(p, () => step(30));
      const q3 = await ev(p, () => [game.sceneName, game.paused, game.shell.screen]);
      check(`${ed}: Quit to title asks first (Keep playing focused, Escape goes back), then goes`, q[0] === 'confirm' && q[1] === 'Keep playing' && q2 === 'pause' && q3[0] === 'title' && !q3[1] && q3[2] === null, JSON.stringify([q, q2, q3]));
      // a screen whose own back() tidies up and calls shell.back(): Escape closes it (it had overflowed the stack); a
      // screen shown again is updated in place, the focus where it was (it had gone back to the first button)
      const errs = p.errors.length;
      await ev(p, () => { window.tidy = 0; game.shell.show('setup', { title: 'Setup', back: () => { window.tidy++; game.shell.back(); }, actions: [['Ready', () => {}]] }); step(); });
      await p.keyboard.press('Escape'); await ev(p, () => step());
      const own = await ev(p, () => [game.shell.screen, window.tidy]);
      check(`${ed}: Escape on a screen whose own back() calls shell.back() closes it, once`, own[0] === null && own[1] === 1 && p.errors.length === errs, JSON.stringify(own) + ' ' + p.errors.slice(errs).join(' | '));
      const kept = await ev(p, () => { const sh = game.shell; sh.show('menu', { title: 'Menu', actions: [['One', () => {}], ['Two', () => {}], ['Three', () => {}]] });
        [...document.querySelectorAll('.esh-sh button')].find(b => b.textContent === 'Two').focus(); sh.show('menu', { text: 'Updated' });
        const r = [document.activeElement.textContent, document.querySelector('.esh-sh p').textContent]; sh.hide(); return r; });
      check(`${ed}: a screen shown again is updated in place, the focus kept where it was`, kept[0] === 'Two' && kept[1] === 'Updated', JSON.stringify(kept));
      // the corner's menu on a title: the settings, the title waiting under them, then going on
      await p.click('#e3-corner button[aria-label=Menu]'); await ev(p, () => step());
      const t1 = await ev(p, () => [game.shell.screen, game.paused]); await p.keyboard.press('Escape'); await ev(p, () => step());
      const t2 = await ev(p, () => [game.shell.screen, game.paused]);
      check(`${ed}: the corner's menu on a title opens the settings; the title waits, then goes on`, t1[0] === 'settings' && t1[1] && t2[0] === null && !t2[1], JSON.stringify([t1, t2]));
    }
    // saved settings: loaded back on the next visit; bad saved values fall back to their defaults
    await ev(p, () => { game.settings.set('volume', .3); game.settings.set('scale', 'fill'); });
    await p.close(); p = await open();
    const again = await ev(p, () => [game.settings.volume, game.settings.scale, game.audio.volume, JSON.parse(localStorage.getItem('my3d2dge:settings:/game.html')).v]);
    check(`${ed}: settings are saved per game with a version and loaded back`, again[0] === .3 && again[1] === 'fill' && again[2] === .3 && again[3] === 2, JSON.stringify(again));
    await ev(p, () => localStorage.setItem('my3d2dge:settings:/game.html', JSON.stringify({ v: 1, values: { fullscreen: false, volume: .3 } })));
    await p.close(); p = await open();
    const v1 = await ev(p, () => [game.settings.fullscreen, game.settings.volume]);
    check(`${ed}: a version 1 save's full screen false (it also meant left by a gesture) is forgotten, the rest kept`, v1[0] === null && v1[1] === .3, JSON.stringify(v1));
    await ev(p, () => localStorage.setItem('my3d2dge:settings:/game.html', JSON.stringify({ v: 1, values: { volume: 'loud', scale: 'huge', sound: 'yes', shake: 2 } })));
    await p.close(); p = await open();
    const bad = await ev(p, () => [game.settings.volume, game.settings.scale, game.settings.sound, game.settings.shake]);
    check(`${ed}: bad saved values fall back to their defaults (a slider's out-of-range value is kept in range)`, bad.join() === '0.7,auto,true,1', JSON.stringify(bad));
    await ev(p, () => localStorage.setItem('my3d2dge:settings:/game.html', '{not json'));
    await p.close(); p = await open();
    check(`${ed}: a broken save loads as the defaults`, (await ev(p, () => game.settings.volume)) === .7 && !p.errors.length, p.errors.join());
    await ev(p, () => { Storage.prototype.setItem = () => { throw new Error('QuotaExceededError'); }; game.settings.set('volume', .4); });
    const blocked = await ev(p, () => [game.settings.saved, game.settings.volume, game.audio.volume]);
    check(`${ed}: blocked storage: the change lasts for the visit, saved is false`, blocked.join() === 'false,0.4,0.4', JSON.stringify(blocked));
    await p.close();
    // autoPause: false keeps a scene running
    p = await open('{ autoPause: false }');
    await p.keyboard.press('Enter'); await ev(p, () => { step(2); window.dispatchEvent(new Event('blur')); step(); });
    check(`${ed}: autoPause: false keeps a pausable scene running when focus goes`, !(await ev(p, () => game.paused)));
    await p.close();
    // a fixed resolution on a high-density screen fills it ('auto'), or keeps whole pixels ('sharp')
    const hd = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3 });
    p = await open('{}', hd);
    const S1 = await ev(p, () => game.screen.S); await ev(p, () => game.settings.set('scale', 'sharp')); const S2 = await ev(p, () => game.screen.S);
    check(`${ed}: a fixed resolution fills a high-density screen ('auto'), whole pixels with 'sharp'`, S1 > 5.2 && S1 % 1 !== 0 && S2 === 5, S1 + ' / ' + S2);
    await hd.close();
    // full screen: a phone's first tap goes there, and a game started by a tap goes back after a gesture left it; turning it
    // off with the corner's button (or the menu) is the player's choice, kept: the next visit's tap leaves the page as it is
    const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    p = await open('{}', phone);
    await p.touchscreen.tap(200, 700); await p.waitForTimeout(150); await ev(p, () => step());
    const tapped = await ev(p, () => [!!document.fullscreenElement, game.settings.fullscreen]);
    await ev(p, () => document.exitFullscreen()); await p.waitForTimeout(150); await ev(p, () => step());   // a back gesture or Escape: not a choice
    const left = await ev(p, () => [!!document.fullscreenElement, game.settings.fullscreen]);
    await p.touchscreen.tap(200, 700); await ev(p, () => { game.go('play', null, { fade: 0 }); step(); }); await p.waitForTimeout(150);   // a game started by a tap
    const started = await ev(p, () => [!!document.fullscreenElement, game.sceneName]);
    await ev(p, () => { game.go('title', null, { fade: 0 }); step(2); });
    const lv = await p.$('#e3-corner button:last-child'), lvb = await lv.boundingBox();
    await p.touchscreen.tap(lvb.x + 20, lvb.y + 20); await p.waitForTimeout(150); await ev(p, () => step());
    const off = await ev(p, () => [!!document.fullscreenElement, game.settings.fullscreen]);
    await p.close(); p = await open('{}', phone);
    await p.touchscreen.tap(200, 700); await p.waitForTimeout(150);
    const stays = await ev(p, () => !!document.fullscreenElement);
    const fb = await p.$('#e3-corner button[aria-label="Full screen"]'), box = await fb.boundingBox();
    await p.touchscreen.tap(box.x + 20, box.y + 20); await p.waitForTimeout(150); await ev(p, () => step());
    const byButton = await ev(p, () => [!!document.fullscreenElement, game.settings.fullscreen, document.querySelector('#e3-corner button:last-child').getAttribute('aria-label')]);
    check(`${ed}: a phone's first tap goes full screen, and a game started by a tap goes back after a gesture left it; the corner's button turning it off is kept (the next visit's tap leaves the page as it is), and turns it on`,
      tapped.join() === 'true,' && left.join() === 'false,' && started.join() === 'true,play' && off.join() === 'false,false' && !stays && byButton.join() === 'true,true,Leave full screen', JSON.stringify([tapped, left, started, off, stays, byButton]));
    // input.layoutDevice (a finger after the keys): the layout as drawn holds while a press that can still be a tap is down
    // and until its tap is read; a finger moved past a tap's reach (a thumb steering) holds nothing, and is no tap though it
    // comes back (the full engine's clicked(): what the layout let go of is never read as a tap); a mouse's click is lifted
    // near where it pressed, wherever it went, so its press holds until it lifts (a touch laptop's mouse after a finger);
    // a new scene holds nothing
    { const q = await open();
      const lay = await ev(q, () => {
        const I = game.input, c = document.getElementById('screen'), r = c.getBoundingClientRect(), x = r.left + r.width * .75, y = r.top + r.height * .3, out = [];   // (the right half: no stick)
        const at = (type, id, dx = 0, pointerType = 'touch') => c.dispatchEvent(new PointerEvent(type, { pointerType, pointerId: id, isPrimary: true, clientX: x + dx, clientY: y, bubbles: true }));
        const one = () => game.advance(1 / 120, { draw: true }), tap = () => I.clicked ? (I.clicked() ? 'click' : 'none') : '-';   // (one update step: the one a click is read in; the agent edition has no clicked())
        I.lastDevice = 'keyboard'; at('pointerdown', 11); step(); out.push(I.lastDevice + '/' + I.layoutDevice);   // the prompts follow the finger, the layout holds
        at('pointermove', 11, 6); step(); out.push(I.layoutDevice); at('pointerup', 11, 6); out.push(I.layoutDevice); step(3); out.push(I.layoutDevice);   // (a tap: held until it is read)
        I.lastDevice = 'keyboard'; at('pointerdown', 12); step(); at('pointermove', 12, 40); step(); out.push(I.layoutDevice); at('pointermove', 12, 4); step(); at('pointerup', 12, 4); one(); out.push(tap()); step();   // (a drag, back near where it landed: no tap)
        I.lastDevice = 'touch'; at('pointerdown', 1, 0, 'mouse'); step(); I.lastDevice = 'mouse'; at('pointermove', 1, 40, 'mouse'); step(); out.push(I.layoutDevice); at('pointermove', 1, 4, 'mouse'); step(); at('pointerup', 1, 4, 'mouse'); one(); out.push(tap()); step(3); out.push(I.layoutDevice);   // (a mouse's drag and back: its click, held till then)
        I.lastDevice = 'keyboard'; at('pointerdown', 13); step(); const was = I.layoutDevice; game.go('play', null, { fade: 0 }); step(); out.push(was + '/' + I.layoutDevice); at('pointerup', 13); step(3);
        game.go('title', null, { fade: 0 }); step(); return out;
      });
      const want = ed === 'full' ? 'touch/keyboard,keyboard,keyboard,touch,touch,none,touch,click,mouse,keyboard/touch' : 'touch/keyboard,keyboard,keyboard,touch,touch,-,touch,-,mouse,keyboard/touch';
      check(`${ed}: input.layoutDevice holds the layout under a press that can still be a tap until its tap is read; a finger moved past a tap's reach lets go, and is no tap though it comes back; a mouse's press holds until it lifts, its click where it pressed; a new scene lets go`, lay.join() === want && !q.errors.length, lay.join() + (q.errors.length ? '; errors: ' + q.errors.join(' | ') : ''));
      await q.close(); }
    if (ed === 'full') {
      // touch buttons: no START among them: the corner's menu button is it (top right, there in play on a touch screen), and
      // it pauses into the menu; the player's side, size and visibility
      await ev(p, () => document.fullscreenElement && document.exitFullscreen()); await p.waitForTimeout(100);
      await ev(p, () => { game.input.tap('start'); step(3); });
      const tb = await ev(p, () => [...document.querySelectorAll('[data-sys=touch] button')].map(b => b.textContent)), inPlay = await corner();
      const ca = await ev(p, () => { const a = game.cornerArea(); return a && [a.x0 > game.W / 2, a.y0 < 30]; });
      const mb = await p.$('#e3-corner button[aria-label=Menu]'), mbb = await mb.boundingBox();
      await p.touchscreen.tap(mbb.x + 22, mbb.y + 22); await ev(p, () => step(2));
      const paused = await ev(p, () => [game.paused, game.shell.screen]);
      check(`${ed}: touch buttons without START; the corner's menu button stays in play (game.cornerArea() at the top right) and pauses into the menu`, tb.join() === 'JUMP,ATTACK' && inPlay === 'Menu' && ca && ca.join() === 'true,true' && paused[0] && paused[1] === 'pause', JSON.stringify([tb, inPlay, ca, paused]));
      // the way out of a menu screen, always in sight: close (top right), back (top left) over another screen, a sideways swipe
      const nav = () => ev(p, () => [game.shell.screen, [...document.querySelectorAll('.esh-nav')].map(b => b.getAttribute('aria-label')).join()]);
      const n1 = await nav(); await ev(p, () => { [...document.querySelectorAll('.esh-sh button')].find(b => b.textContent === 'Settings').click(); step(); }); const n2 = await nav();
      await ev(p, () => {   // a finger dragged sideways over the screen (pointer events, as a touch screen sends them)
        const el = document.querySelector('.esh-sh h2'), at = (type, x) => el.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 7, clientX: x, clientY: 95, bubbles: true }));
        at('pointerdown', 60); for (let i = 1; i <= 6; i++) at('pointermove', 60 + i * 35); at('pointerup', 270);
      });
      await p.waitForTimeout(300); await ev(p, () => step());
      const n3 = await nav(); await ev(p, () => { game.shell.show('settings'); step(); });
      const bk = await p.$('.esh-nav.bk'), bkb = await bk.boundingBox(); await p.touchscreen.tap(bkb.x + 22, bkb.y + 22); await ev(p, () => step()); const n4 = await nav();
      const xx = await p.$('.esh-nav.x'), xb = await xx.boundingBox(); await p.touchscreen.tap(xb.x + 22, xb.y + 22); await ev(p, () => step(2));
      const n5 = await ev(p, () => [game.shell.screen, game.paused]);
      check(`${ed}: a menu screen has a close button, another under it a back one too; a sideways swipe and back go back a screen, close resumes`,
        n1.join() === 'pause,Close' && n2.join() === 'settings,Close,Back' && n3[0] === 'pause' && n4[0] === 'pause' && n5.join() === ',false', JSON.stringify([n1, n2, n3, n4, n5]));
      // the phone's back gesture: after a tap in play, back pauses into the menu instead of leaving the page
      await p.touchscreen.tap(330, 420); await ev(p, () => step());
      const guard = await ev(p, () => history.state && history.state.e3);
      await ev(p, () => history.back()); await p.waitForTimeout(250); await ev(p, () => step(2));
      const backed = await ev(p, () => [location.href, game.paused, game.shell.screen]);
      check(`${ed}: the back gesture in play opens the menu (an entry of the game's own in the page's history) instead of leaving`, guard === 'back' && /game\.html/.test(backed[0]) && backed[1] && backed[2] === 'pause', JSON.stringify([guard, backed]));
      await ev(p, () => { game.shell.hide(); step(); });
      // context buttons: a label and whether one shows change as the moment does (hidden: out of the touch area)
      const ctx1 = await ev(p, () => { const I = game.input, w0 = I.touchArea(); I.touchSet('attack', 'TALK'); I.touchSet('jump', null, false); const w1 = I.touchArea();
        const r = [[...document.querySelectorAll('[data-sys=touch] button')].map(b => b.style.display === 'none' ? '-' : b.textContent).join(), w1.x0 > w0.x0]; I.touchSet('jump'); I.touchSet('attack'); return r.concat([...document.querySelectorAll('[data-sys=touch] button')].map(b => b.textContent).join()); });
      check(`${ed}: input.touchSet relabels and hides a touch button (TALK beside someone), and puts it back`, ctx1.join() === '-,TALK,true,JUMP,ATTACK', JSON.stringify(ctx1));
      await ev(p, () => { game.settings.set('hand', 'left'); game.settings.set('touchSize', 80); step(); });
      const lb = await ev(p, () => { const box = document.querySelector('[data-sys=touch]').getBoundingClientRect(), b = document.querySelector('[data-sys=touch] [data-act=jump]').getBoundingClientRect(); return [Math.round(box.left), Math.round(b.width), game.input.stickSide]; });
      await ev(p, () => { game.settings.set('touch', 'off'); step(); });
      const offT = await ev(p, () => [!!document.querySelector('[data-sys=touch]'), game.input.touchEnabled]);
      check(`${ed}: touch buttons follow the player's side, size and visibility`, lb[0] < 40 && lb[1] === 80 && lb[2] === 'right' && offT.join() === 'false,false', JSON.stringify([lb, offT]));
      // the controls standard's touch (docs/CONTROLS.md): four buttons in a diamond (a pad's face: bottom, right, left, top),
      // a finger sliding from one to the next, a toast tapped away
      const lay = await ev(p, () => { game.settings.set('touch', 'on'); game.settings.set('hand', 'right'); game.settings.set('touchSize', 62); const I = game.input;
        I.touchButtons(['jump', 'attack', 'dash', 'skill'], { layout: 'diamond', slide: true }); step();
        const at = a => { const q = document.querySelector('[data-sys=touch] [data-act=' + a + ']').getBoundingClientRect(); return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
        const [S, R, L, T] = ['jump', 'attack', 'dash', 'skill'].map(at), box = document.querySelector('[data-sys=touch]');
        const fire = (type, [x, y]) => document.elementFromPoint(x, y).dispatchEvent(new PointerEvent(type, { pointerType: 'touch', pointerId: 9, clientX: x, clientY: y, bubbles: true }));
        fire('pointerdown', S); step(1); const one = [I.down('jump'), I.down('attack')]; fire('pointermove', R); step(1); const two = [I.down('jump'), I.down('attack')]; fire('pointerup', R); step(1);
        game.shell.toast('Saved'); step(1); const t = document.querySelector('.esh-toast'), q = t.getBoundingClientRect(), mid = [q.left + q.width / 2, q.top + q.height / 2];
        const tw = t.classList.contains('on'); for (const ty of ['pointerdown', 'pointerup']) t.dispatchEvent(new PointerEvent(ty, { pointerType: 'touch', pointerId: 11, clientX: mid[0], clientY: mid[1], bubbles: true })); step(1);
        I.touchButtons(['jump', 'attack']); step();
        return { diamond: S[0] === T[0] && L[1] === R[1] && S[1] > R[1] && T[1] < R[1] && R[0] > S[0] && L[0] < S[0] && !!box, slide: one.join() + '|' + two.join() + '|' + I.down('attack'), toast: tw && !t.classList.contains('on') };
      });
      check(`${ed}: touch layouts: a diamond as a pad's face; a finger slides from JUMP to ATTACK; a toast goes at a tap`, lay.diamond && lay.slide === 'true,false|false,true|false' && lay.toast, JSON.stringify(lay));
      // a game's own E.Shell takes over from the engine's: one interface, the standard menu in it
      const own = await ev(p, () => { const ui = new E.Shell(game, { screens: { help: { keys: [['W', 'Up']] } } }); game.pause(); step(); return [document.querySelectorAll('.esh').length, game.shell === ui, [...document.querySelectorAll('.esh-sh button')].map(b => b.textContent).join()]; });
      check(`${ed}: a game's own E.Shell takes over from the engine's, with the standard menu`, own[0] === 1 && own[1] && /Resume,Settings,Controls/.test(own[2]) && /Help/.test(own[2]), JSON.stringify(own));
      // for a TV: a screen of the game's own lists setting rows ('#' a heading), a theme scale grows the whole interface (it
      // still fills the window), and a font shorthand in the theme warns (HANDOFF-MATRIX 6.2, 6.3)
      const tv = await ev(p, () => { const warned = [], w0 = console.warn; console.warn = (...m) => { warned.push(m.join(' ')); w0(...m); };
        let ui; try { ui = new E.Shell(game, { theme: { scale: 2, font: 'bold 20px Georgia' }, screens: { dev: { title: 'Dev', rows: ['#Controller', 'glyphs', 'invertY'] } } }); } finally { console.warn = w0; }
        game.resume(); ui.show('dev'); step(); const rows = [...document.querySelectorAll('.esh-sh .esh-row > span:first-child')].map(s => s.firstChild.textContent), sec = [...document.querySelectorAll('.esh-sh .esh-sec')].map(e => e.textContent);
        const R = ui.root.getBoundingClientRect(), tf = ui.root.style.transform; ui.hide(); step(); return { rows, sec, tf, w: Math.round(R.width), iw: innerWidth, font: warned.filter(w => /font/.test(w)).length }; });
      check(`${ed}: E.Shell for a TV: setting rows on a screen of the game's own, a theme scale (filling the window), a font shorthand warned`, tv.rows.join() === 'Button symbols,Invert aim up and down' && tv.sec.includes('Controller') && /scale\(2\)/.test(tv.tf) && Math.abs(tv.w - tv.iw) < 2 && tv.font === 1, JSON.stringify(tv));
      // menu: false: the canvas pause, no screens
      await p.close(); p = await open('{ menu: false }');
      await p.keyboard.press('Enter'); await ev(p, () => step(2)); await p.keyboard.press('Escape'); await ev(p, () => step(2));
      check(`${ed}: menu: false leaves the menu out (the canvas pause instead)`, (await ev(p, () => [game.paused, game.shell, !!document.querySelector('.esh')])).join() === 'true,,false');
      // Camera zoom shows only where a scene lets the player zoom; a game's own setting called zoom always shows
      const rows = () => ev(p, () => { const out = []; for (const tab of ['Display', 'Sound', 'Comfort', 'Game']) { game.shell.show('settings', { tab }); step(); out.push(...[...document.querySelectorAll('.esh-row > span:first-child')].map(s => s.firstChild.textContent)); } return [...new Set(out)]; });   // (every tab's rows)
      await p.close(); p = await open(); const plain = await rows();
      await p.close(); p = await open("{ menu: { settings: [{ key: 'zoom', label: 'Map zoom', options: ['near', 'far'], value: 'near' }] } }"); const ownZoom = await rows();
      check(`${ed}: Camera zoom is left out of a game with no zoom; a game's own setting called zoom stays on the screen`, !plain.includes('Camera zoom') && plain.includes('Volume') && ownZoom.includes('Map zoom') && !ownZoom.includes('Camera zoom'), `${plain.join(', ')} | ${ownZoom.join(', ')}`);
    }
    if (p.errors.length) check(`${ed}: no errors`, false, p.errors.join(' | '));
    await p.close(); await phone.close();
    // expand: the resolution is the least the screen shows; the picture fills the window at any shape, with no bars
    const fills = [];
    for (const [w, h, d] of [[1920, 1080, 1], [2560, 1080, 1], [1366, 768, 1], [844, 390, 3], [390, 844, 3]]) {
      const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: d }), q = await open('{ expand: true }', c);
      fills.push(await ev(q, () => { const S = game.screen; return [S.W, S.H, S.W >= 256 && S.H >= 224 && S.OX <= 0 && S.OY <= 0 && S.W * S.S >= S.canvas.width - 1 && S.H * S.S >= S.canvas.height - 1]; }));
      await c.close();
    }
    check(`${ed}: expand fills a desktop, an ultrawide, a laptop and a phone both ways with no bars, showing at least the resolution`, fills.every(f => f[2]), JSON.stringify(fills));
    if (ed === 'full') {
      // the touch stick past halfway presses the directions as a d-pad does, and lets go; a bottom dialog keeps clear of the touch buttons
      const tc = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      const q = await open('{ fullscreen: false, expand: true }', tc), cdp = await tc.newCDPSession(q);
      await ev(q, () => { game.input.tap('start'); step(3); });   // into play, where the touch buttons show
      const finger = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 90, y, id: 1 }] });
      await finger('touchStart', 520); await finger('touchMove', 505); const nudge = await ev(q, () => game.input.down('up'));
      await ev(q, () => step(1)); await finger('touchMove', 440); const up = await ev(q, () => [game.input.down('up'), game.input.move()[1] < -.9]);
      const drag = await ev(q, () => { const one = () => game.advance(1 / 120); one(); const d = game.input.drag(), k = game.screen.dpr / game.screen.S; one(); return [d && Math.round(d[1] / k), game.input.drag() && game.input.drag()[1]]; });   // (one update step each)
      await finger('touchEnd'); const off = await ev(q, () => [game.input.down('up'), (game.advance(1 / 120), game.input.drag())]);
      check(`${ed}: the touch stick past halfway presses up (a nudge does not), and lets go when lifted`, !nudge && up.join() === 'true,true' && !off[0], JSON.stringify([nudge, up, off]));
      check(`${ed}: input.drag(): the stick finger's travel in the step it moved (screen pixels), nothing the next, null once lifted`, drag.join() === '-65,0' && off[1] === null, JSON.stringify([drag, off]));
      const dl = await ev(q, () => { const d = new E.Dialog(game); d.say('A line long enough to cross the screen from side to side'); const b = d._dims(), t = game.input.touchArea(); return [b.x, b.y, b.w, b.h, t && [t.x0, t.y0, t.x1, t.y1]]; });
      const [dx, dy, dw, dh, ta] = dl;
      check(`${ed}: a bottom dialog keeps clear of the touch buttons`, !!ta && (dx + dw <= ta[0] || dx >= ta[2] || dy + dh <= ta[1]) && dy > 100, JSON.stringify(dl));
      // a tap or a click on a menu entry picks it (a title can be left without keys); a tap on a dialog box turns its page
      const at = (gx, gy) => ev(q, ([x, y]) => { const S = game.screen, rc = S.canvas.getBoundingClientRect(); return [rc.left + (x * S.S + S.OX) / S.dpr, rc.top + (y * S.S + S.OY) / S.dpr]; }, [gx, gy]);
      const mb = await ev(q, () => { window.picked = -1; const m = window.mm = new E.Menu(game, ['ONE', 'TWO', 'THREE'], { onPick: i => { window.picked = i; } }); game.scene.update = () => m.update(); game.scene.draw = r => m.draw(r); step(2); return m._box; });
      const t3 = await at(mb.x + 10, mb.y + mb.rowH * 2.5); await q.touchscreen.tap(t3[0], t3[1]); await ev(q, () => step(2)); const byTap = await ev(q, () => window.picked);
      await ev(q, () => { window.picked = -1; }); const c1 = await at(mb.x + 10, mb.y + mb.rowH * .5); await q.mouse.click(c1[0], c1[1]); await ev(q, () => step(2)); const byClick = await ev(q, () => window.picked);
      const beside = await at(mb.x - 30, mb.y - 20); await ev(q, () => { window.picked = -1; }); await q.touchscreen.tap(beside[0], beside[1]); await ev(q, () => step(2)); const outside = await ev(q, () => window.picked);
      check(`${ed}: a tap or a click on a menu entry picks it, a tap beside the menu does not`, byTap === 2 && byClick === 0 && outside === -1, JSON.stringify([byTap, byClick, outside]));
      // a phone's first tap goes full screen: the change can land before the next step, and moves the canvas; the tap still picks what it touched
      await ev(q, () => { window.picked = -1; }); await q.touchscreen.tap(c1[0], c1[1]);
      await ev(q, () => { game.screen.canvas.style.marginTop = '60px'; document.dispatchEvent(new Event('fullscreenchange')); step(2); game.screen.canvas.style.marginTop = ''; });
      const byFsTap = await ev(q, () => window.picked);
      check(`${ed}: a tap whose full-screen change lands before the next step still picks the entry it touched`, byFsTap === 0, JSON.stringify(byFsTap));
      // a finger that lands on an entry and drags away (the touch stick) picks nothing; a tap anywhere makes the device touch
      await ev(q, () => { window.picked = -1; game.input.lastDevice = 'keyboard'; });
      const touchAt = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 2 }] });
      await touchAt('touchStart', t3[0], t3[1]); await touchAt('touchMove', t3[0] + 20, t3[1] + 30); await touchAt('touchMove', t3[0] + 40, t3[1] + 60); await touchAt('touchEnd'); await ev(q, () => step(2));
      const dragged = await ev(q, () => window.picked);
      await ev(q, () => { game.input.lastDevice = 'keyboard'; });
      const rp = await ev(q, () => { const S = game.screen, rc = S.canvas.getBoundingClientRect(); return [rc.left + rc.width * .85, rc.top + rc.height * .2]; });
      await q.touchscreen.tap(rp[0], rp[1]); await ev(q, () => step(1)); const dev = await ev(q, () => game.input.lastDevice);
      check(`${ed}: a drag across a menu entry picks nothing; a tap on the stick-free half makes the device touch`, dragged === -1 && dev === 'touch', JSON.stringify([dragged, dev]));
      const db = await ev(q, () => { const d = window.dd = new E.Dialog(game); d.say(['Page one', 'Page two']); game.scene.update = dt => d.update(dt); game.scene.draw = r => d.draw(r); step(2); return d._dims(); });
      const dt = await at(db.x + db.w / 2, db.y + db.h / 2);
      for (let i = 0; i < 2; i++) { await q.touchscreen.tap(dt[0], dt[1]); await ev(q, () => step(2)); }
      check(`${ed}: a tap on a dialog box finishes the line, then turns the page`, await ev(q, () => window.dd.i === 1 && window.dd.open), await ev(q, () => JSON.stringify([window.dd.i, window.dd.shown, window.dd.open])));
      if (q.errors.length) check(`${ed}: no errors (touch)`, false, q.errors.join(' | '));
      await tc.close();
    }
    if (ed === 'full') {   // save slots: kept per game, read back after a reload, damaged and newer ones refused, blocked storage, the screen
      const sv = await browser.newContext(), SOPT = "{ menu: { saves: { slots: 3, version: 2, migrate(d, from) { d.migrated = from; return d; } } } }";
      const setup = q => ev(q, () => { window.st = { gold: 0 }; game.saves.write = () => ({ data: { gold: st.gold }, place: 'Brightwater', level: 3 }); game.saves.read = s => { window.st = s.data; }; game.go('play', null, { fade: 0 }); step(120); });
      let q = await open(SOPT, sv); await setup(q);
      const saved = await ev(q, () => { st.gold = 50; const ok = game.saves.save(0); const raw = JSON.parse(localStorage.getItem('my3d2dge:save:/game.html:0')); return { ok, raw }; });
      check(`${ed}: saves: a save is kept in storage with its version, place, level and time played`, saved.ok && saved.raw.v === 1 && saved.raw.version === 2 && saved.raw.place === 'Brightwater' && saved.raw.level === 3 && Math.abs(saved.raw.time - 2) < .2 && saved.raw.data.gold === 50, JSON.stringify(saved));
      await q.close(); q = await open(SOPT, sv); await setup(q);
      const reload = await ev(q, () => { const L = game.saves.list(), r = game.saves.load(0); return { L: L.map(x => [x.slot, x.empty, x.place, x.level]), gold: st.gold, played: game.saves.played, r: !!r }; });
      check(`${ed}: saves: read back after a reload (the list, then a load)`, JSON.stringify(reload.L) === '[["auto",true,null,null],[0,false,"Brightwater",3],[1,true,null,null],[2,true,null,null]]' && reload.gold === 50 && Math.abs(reload.played - 2) < .2, JSON.stringify(reload));
      const odd = await ev(q, () => {
        const k = s => 'my3d2dge:save:/game.html:' + s, S = game.saves;
        localStorage.setItem(k(1), '{oops'); localStorage.setItem(k(2), JSON.stringify({ v: 1, version: 3, data: {}, place: 'Later' })); localStorage.setItem(k('auto'), JSON.stringify({ v: 1, version: 1, data: { gold: 7 }, place: 'Old', time: 5 }));
        const dmg = S.get(1), nw = S.get(2), r1 = S.load(1), r2 = S.load(2), old = S.load('auto');
        return { dmg: !!dmg.damaged, nw: !!nw.newer, r1, r2, old: st, rows: S.list().map(x => x.damaged ? 'D' : x.newer ? 'N' : x.empty ? '-' : 'S').join('') };
      });
      check(`${ed}: saves: a damaged save and one from a newer version are refused without an error; an older one is migrated`, odd.dmg && odd.nw && odd.r1 === null && odd.r2 === null && odd.old.gold === 7 && odd.old.migrated === 1 && odd.rows === 'SSDN' && !q.errors.length, JSON.stringify(odd) + q.errors.join(' | '));
      const cp = await ev(q, () => { const S = game.saves; S.copy(0, 2); const c = S.get(2).data.gold; S.erase(2); return [c, S.get(2), localStorage.getItem('my3d2dge:save:/game.html:2')]; });
      check(`${ed}: saves: copy over another slot, and erase it from storage`, cp[0] === 50 && cp[1] === null && cp[2] === null, JSON.stringify(cp));
      const blocked = await ev(q, () => { Storage.prototype.setItem = () => { throw new Error('QuotaExceededError'); }; st.gold = 9; const ok = game.saves.save(1); step(10); return [ok, game.saves.blocked, game.saves.get(1).data.gold, game.scene === game.scenes.play && window.played > 0]; });
      check(`${ed}: saves: blocked storage keeps the save for the visit and play goes on`, blocked.join() === 'true,true,9,true' && !q.errors.length, JSON.stringify(blocked) + q.errors.join(' | '));
      await q.close(); q = await open(SOPT, sv); await setup(q);
      const btns = () => ev(q, () => [...document.querySelectorAll('.esh-sh button')].map(b => b.textContent));
      await q.keyboard.press('Escape'); await ev(q, () => step(2)); const pause = await btns();
      await q.click('.esh-sh button:has-text("Save")'); await ev(q, () => step(1)); const page = await btns();
      await q.click('.esh-sh button:has-text("Slot 3")'); await q.click('.esh-sh button:has-text("Save here")'); await ev(q, () => step(1));
      const after = await ev(q, () => [game.shell.screen, game.saves.get(2) && game.saves.get(2).place]);
      check(`${ed}: saves: the pause menu's Save and Load; the save screen's slots (no autosave); Save here into an empty one`, pause.slice(0, 3).join() === 'Resume,Save,Load' && page.length === 4 && /^Slot 1 — Brightwater · Level 3 · 0:00/.test(page[0]) && /^Slot 2 — Damaged/.test(page[1]) && /^Slot 3 — Empty/.test(page[2]) && page[3] === 'Back' && after.join() === 'saves,Brightwater', JSON.stringify({ pause, page, after }));
      await q.click('.esh-sh button:has-text("Slot 1")'); await q.click('.esh-sh button:has-text("Erase")'); const ask = await ev(q, () => [game.shell.screen, document.querySelector('.esh-sh h2').textContent]);
      await q.click('.esh-sh button:has-text("Erase it")'); const gone = await ev(q, () => [game.shell.screen, game.saves.get(0)]);
      check(`${ed}: saves: Erase asks first, then the slot is empty`, ask.join() === 'confirm,Erase Slot 1?' && gone[0] === 'saves' && gone[1] === null, JSON.stringify([ask, gone]));
      await ev(q, () => { game.shell.hide(); step(2); game.saves.canSave = false; }); await q.keyboard.press('Escape'); await ev(q, () => step(2));
      const noSave = await btns();
      check(`${ed}: saves: away from a save point (canSave false) the pause menu offers Load alone`, noSave.slice(0, 2).join() === 'Resume,Load' && !q.errors.length, noSave.join() + q.errors.join(' | '));
      await q.close(); await sv.close();
    }
    // the boot screen, in a page with the splash and a live loop
    const BOOTPAGE = (body, boot) => `<!doctype html><html><head><meta charset="utf-8"><title>Harbour</title></head><body style="margin:0;background:#000">${splash}<canvas id="screen" style="width:100vw;height:100vh;display:block"></canvas><script>${engine}</script><script>
      const E = My3D2dge, game = new E.Game({ canvas: 'screen', res: 'snes' }); window.draws = 0; window.hold = new Promise(r => { window.letGo = r; });
      const R = Math.random; window.randoms = 0; Math.random = () => { window.randoms++; return R(); };
      ${body}
      game.start({ scene: 'play', scenes: { play: { pausable: true, update() { if (window.boom) throw new Error('late'); }, draw(r) { window.draws++; r.sky(['#123', '#456']); } } }, boot: ${boot} });</script></body></html>`;
    const bootPage = async (body, boot) => { const q = await desk.newPage(), errors = []; q.on('pageerror', e => errors.push(e.message)); await q.route('http://standard.test/**', r => r.fulfill({ contentType: 'text/html', body: BOOTPAGE(body, boot) })); await q.goto('http://standard.test/boot.html'); q.errors = errors; return q; };
    let b = await bootPage('', "{ title: 'HARBOUR', version: '0.3', messages: ['Counting the bells'], steps: [['Raising the harbour', () => 1], ['Hanging the lanterns', () => window.hold]] }");
    await b.waitForTimeout(250);
    const mid = await ev(b, () => { const el = document.getElementById('e3-boot'); return el ? [el.innerText, window.draws, game.sceneName] : null; });
    await ev(b, () => window.letGo());
    check(`${ed}: the boot screen takes over the splash: the system's lines, each step, the game's lines; the game waits`, mid && /HARBOUR/.test(mid[0]) && /Engine +my-3D2dge/.test(mid[0]) && /Canvas +256x224/.test(mid[0]) && /Hanging the lanterns · [\u2066-\u2068]?2 \/ 2\u2069?/.test(mid[0]) && /Counting the bells/.test(mid[0]) && mid[1] === 0 && mid[2] === null, JSON.stringify(mid));
    await b.close();
    b = await bootPage('', "{ steps: [['Quick', () => 1]] }"); await b.waitForTimeout(800);
    const end = await ev(b, () => { const el = document.getElementById('e3-boot'); return [!!el && getComputedStyle(el).display !== 'none', window.draws > 1, game.sceneName, window.randoms]; });
    check(`${ed}: once the game has drawn under it the boot screen goes, and it drew no random numbers of the game's`, end[0] === false && end[1] && end[2] === 'play' && end[3] === 0, JSON.stringify(end));
    await ev(b, () => { window.boom = true; }); await b.waitForTimeout(150);
    const late = await ev(b, () => [!!document.getElementById('my3d2dge-error'), !!document.querySelector('#e3-boot[data-failed]'), (document.getElementById('my3d2dge-error') || {}).textContent || '']);
    check(`${ed}: after play an error goes to the red box, with the report's line`, late[0] && !late[1] && /v\d+\.\d+\.\d+ · /.test(late[2]), JSON.stringify(late));
    await b.close();
    b = await bootPage('', "{ title: 'HARBOUR', steps: [['Teaching the guards to look up', () => { throw new Error('guard.eyes is undefined'); }]] }"); await b.waitForTimeout(300);
    const failed = await ev(b, () => { const el = document.querySelector('#e3-boot[data-failed]'); return el ? [el.innerText, game.sceneName] : null; });
    check(`${ed}: a failing step turns the screen into a report: what failed, the error, a code, the engine, the canvas`, failed && /HARBOUR could not start/i.test(failed[0]) && /Teaching the guards to look up/.test(failed[0]) && /guard\.eyes is undefined/.test(failed[0]) && /E3-[0-9A-F]{6}/.test(failed[0]) && /Engine +my-3D2dge v/.test(failed[0]) && /Canvas +256x224/.test(failed[0]) && failed[1] === null, JSON.stringify(failed));
    await b.click('#e3-boot button:has-text("Continue")'); check(`${ed}: the report's Continue takes it away`, await ev(b, () => getComputedStyle(document.getElementById('e3-boot')).display === 'none'));
    await b.close();
    // a game that reports a failure of its own while it boots (game.fail in a step, the steps after it still to run)
    b = await bootPage('', "{ title: 'HARBOUR', steps: [['Reading the tide', g => { g.fail('the tide table', new Error('no tide for today')); }], ['Hanging the lanterns', () => 1], ['Ringing the bell', () => 1]] }"); await b.waitForTimeout(500);
    const told = await ev(b, () => { const el = document.querySelector('#e3-boot[data-failed]'); return [el && getComputedStyle(el).display !== 'none' ? el.innerText : '', game.sceneName]; });
    check(`${ed}: a failure the game reports during its boot stays on the screen while the steps after it run`, /the tide table/.test(told[0]) && /no tide for today/.test(told[0]) && told[1] === 'play' && !b.errors.length, JSON.stringify(told) + b.errors.join(' | '));
    await b.click('#e3-boot button:has-text("Continue")'); check(`${ed}: ... and its Continue shows the game under it`, await ev(b, () => getComputedStyle(document.getElementById('e3-boot')).display === 'none'));
    await b.close();
    b = await bootPage("throw new Error('bad level rows');", "{}"); await b.waitForTimeout(300);
    const top = await ev(b, () => { const el = document.querySelector('#e3-boot[data-failed]'); return el ? el.innerText : ''; });
    check(`${ed}: a script error before play is reported on the boot screen`, /could not start/i.test(top) && /bad level rows/.test(top), top.slice(0, 200));
    await b.close();
    b = await bootPage('', 'false'); await b.waitForTimeout(200);
    check(`${ed}: boot: false takes the splash away at once`, (await ev(b, () => [getComputedStyle(document.getElementById('e3-boot')).display, game.sceneName])).join() === 'none,play');
    await b.close(); await desk.close();
  }
  // the RTS keeps Ctrl+digit for its groups (the genre's), beside WASD's camera: while the player's match runs, leaving the
  // page asks first (beforeunload), on a page of its own only (52in1's frame shows no browser dialogs); not on its title
  { const ctx = await browser.newContext(), q = await ctx.newPage(), errors = [], ev = (p, f, a) => p.evaluate(f, a); q.on('pageerror', e => errors.push(e.message));
    await q.goto(pathToFileURL(resolve('dist/kits/my-3d2dge-rts.html')).href); await q.waitForFunction(() => window.__game && window.__game.game && window.__game.game.sceneName === 'title');
    const asks = () => ev(q, () => { const e = new Event('beforeunload', { cancelable: true }); dispatchEvent(e); return e.defaultPrevented; });
    const onTitle = await asks(); await ev(q, () => window.__game.game.go('rts', null, { fade: 0 })); await q.waitForTimeout(300); const inMatch = await asks();
    await ev(q, () => { window.AIHubSettings = new EventTarget(); }); const inHub = await asks(); await ev(q, () => { delete window.AIHubSettings; window.__game.game.go('title', null, { fade: 0 }); }); await q.waitForTimeout(200); const after = await asks();
    check('rts: while a match runs leaving the page asks first (a stray Ctrl+W beside WASD), not on its title, not inside 52in1', !onTitle && inMatch && !inHub && !after && !errors.length, JSON.stringify({ onTitle, inMatch, inHub, after, errors }));
    await ctx.close(); }
  await browser.close();
}
console.log(failures.length ? `\nFAILED ${failures.length} of ${passed + failures.length}:\n  ` + failures.join('\n  ') : `\nstandard features ok: ${passed} checks`);
process.exit(failures.length ? 1 : 0);
