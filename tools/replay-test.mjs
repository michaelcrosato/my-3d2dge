// Session recording and replay (engine section 23, tools/replay.mjs; D12). Each case records a session
// in real time (the browser's own frame times, with their jitter, and real inputs from Playwright), saves it, replays it
// headless with tools/replay.mjs, and checks that the replay matched every checksum and ends in the same state:
//   1. Emberdeep at a desk: keys, mouse aim and clicks, a dodge, the bag, the wheel
//   2. Emberdeep on a phone (390 x 844 at 3x, a touch screen): the movement stick dragged, the action buttons tapped
//   3. a starter game (the shooter slice), which gives no stateHash: the engine's own checksum
//   4. the first session with one input taken out: the replay must say where it diverged
//   5. a session recorded in a browser whose own Math differs from Chromium's in the last bit (as an iPhone's Safari
//      may: every native sin, cos, pow... is nudged by one unit in the last place before the page loads) replays in
//      Chromium to the same state: while recording and replaying, the engine's portable math is used, not the browser's
//      (that math gives the same bits in Safari's engine: node tools/cross-engine-math.cjs, by hand; it needs Bun)
//   6. two players on one keyboard (the players suite's page, tools/fixtures/players.html?join=1: player 2 drops in on the
//      right half with 2): both heroes, replayed on that page (--page: it is no page of the site's)
//   7. a session recorded in the play file (index.html?play=emberdeep, tools/play.mjs) replays on Emberdeep's own page,
//      with what the player had set there (vibration off, stored under the play file's page) moved to the page's own name
//   8. a session recorded at the old site's root (/, Emberdeep until v0.92.0: case 1's, its address and version changed)
//      replays on Emberdeep, not on the play file's root
//   9. a session recorded inside 52in1 with a DualSense (a stand-in for its companion, window.AIHubSettings): a flick on
//      the controller's touchpad turns the bag's page; the replay, with no hub, hears the touchpad as recorded
//      (E.session.stream) and turns it too
//  10. a session recorded at the play file's root, its home Emberdeep (index.html?record=1, D139), replays on the play
//      file: its title, NEW GAME and BEGIN by Enter, the fall into depth 1, a walk there. And where replay.mjs replays each kind of
//      address: / recorded on v0.91.0 on Emberdeep, on v0.109.0 (#hall) and on v0.113.0 (the bare root) on the play
//      file; a clone's index.html from disk on the play file, even under a folder named game; the play file's retired 2D
//      edition (?play=2d#shooter/horizontal, D274) on the shooter's kit
//  11. Emberdeep's Copy tuning (Settings, Tuning, Combat) from the town at the play file's root, recorded where the clipboard
//      refuses (its sheet, put away by its Done; then Settings by Escape), replays where it would take the text: in a session
//      the sheet shows either way, so the replay closes the same things
//  12. the museum (src/emberdeep/57-quarter.js, M2): arrived by a page's way home (#emberdeep), Emberdeep's panel opened
//      by USE, its focus moved, closed by Escape, a walk past the other exhibits while Wren tours and the dioramas run
// Usage: node tools/replay-test.mjs   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser). Exit code 1 on failure.
// Sessions and pictures in check-output/replay-test/.
import { chromium } from './browser.mjs';
import { settled, windows } from './ed-windows.mjs';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const out = resolve('check-output/replay-test'); mkdirSync(out, { recursive: true });
const failures = [], fail = m => { failures.push(m); console.log('  FAIL ' + m); };
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const ED_PROBE = '[__ed.ED.hero.x, __ed.ED.hero.y, __ed.ED.hero.hp, __ed.ED.foes.length, __ed.ED.depth, My3D2dge.session.frame]';
const GAME_PROBE = '(s => [My3D2dge.current.time, s.ship.x, s.ship.y, s.score, My3D2dge.current.sceneName, My3D2dge.session.frame])(__game.scenes.shooter.state())';
const TWO_PROBE = '[My3D2dge.current.time, My3D2dge.current.players.length, ...__fx.heroes.slice(0, 2).flatMap(h => [h.x, h.y, h.presses]), My3D2dge.session.frame]';

/** open a page with recording on, play it, then save the session and the state at that moment (between two frames) */
async function record(name, page, ctxOpts, play, probe, initScript) {
  const ctx = await browser.newContext(ctxOpts), p = await ctx.newPage(), errors = [];
  if (initScript) await p.addInitScript(initScript);
  p.on('pageerror', e => errors.push(String(e)));
  await p.goto(pathToFileURL(resolve(page.split(/[?#]/)[0])).href + page.slice(page.search(/[?#]|$/)));
  await p.waitForFunction(() => window.My3D2dge && My3D2dge.current && My3D2dge.session.recording, null, { timeout: 60000 });
  await play(p, ctx);
  const [state, json] = await p.evaluate(code => [JSON.stringify((0, eval)(code)), My3D2dge.session.save()], probe);
  await ctx.close();
  const file = join(out, name + '.json'); writeFileSync(file, json);
  const S = JSON.parse(json), dts = new Set(S.frames.slice(1).map((t, i) => Math.round((t - S.frames[i]) * 10)));
  console.log(`  recorded ${S.frames.length} frames (${dts.size} different frame times), ${S.events.length} inputs, ${(json.length / 1024).toFixed(0)} KB`);
  if (errors.length) fail(name + ': the page threw while recording: ' + errors[0]);
  if (S.events.length < 5) fail(name + ': too few inputs were recorded (' + S.events.length + ')');
  return { file, state, S };
}
/** replay a session file with tools/replay.mjs; returns its exit code, the probe it logged and its report */
function replay(file, probe, extra = []) {
  const r = spawnSync(process.execPath, ['tools/replay.mjs', file, '--log', probe, '--out', join(out, 'pictures'), ...extra], { encoding: 'utf8' });
  const text = (r.stdout || '') + (r.stderr || ''), m = text.match(/ = (\[.*\])\s*$/m);
  return { code: r.status, logged: m ? m[1] : null, text };
}
function check(name, rec, probe, extra = []) {   // (returns the replay's report; extra: replay.mjs's own options, --page)
  const r = replay(rec.file, probe, extra);
  const line = (r.text.match(/^played .*$/m) || ['(no report)'])[0];
  console.log('  ' + line);
  if (r.code !== 0) fail(name + ': the replay failed:\n' + r.text);
  if (!/all matched/.test(line)) fail(name + ': not every checksum matched');
  if (r.logged !== rec.state) fail(`${name}: the replay ended in another state: ${r.logged} (recorded ${rec.state})`);
  else console.log('  ok   the same end state: ' + r.logged);
  return r;
}

console.log('1. Emberdeep at a desk');
const desk = await record('emberdeep-desk', 'examples/emberdeep.html?record=1#depth-3', { viewport: { width: 960, height: 540 } }, async p => {
  await p.waitForFunction(() => window.__ed && __ed.game, null, { timeout: 60000 }); await p.waitForTimeout(2500);
  await p.mouse.move(600, 300);
  for (const [k, ms] of [['KeyD', 700], ['KeyS', 500], ['KeyW', 400]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); }
  for (let i = 0; i < 4; i++) { await p.mouse.move(500 + i * 40, 280 + i * 20); await p.mouse.down(); await p.waitForTimeout(90); await p.mouse.up(); await p.waitForTimeout(250); }
  await p.keyboard.press('Space'); await p.waitForTimeout(400);
  await p.keyboard.press('KeyI'); await p.waitForTimeout(600); await p.keyboard.press('KeyI'); await p.waitForTimeout(300);
  await p.mouse.wheel(0, 120); await p.waitForTimeout(500);
  await p.keyboard.down('KeyA'); await p.waitForTimeout(600); await p.keyboard.up('KeyA'); await p.waitForTimeout(500);
}, ED_PROBE);
check('emberdeep-desk', desk, ED_PROBE);

console.log('2. Emberdeep on a phone (touch)');
const phone = await record('emberdeep-phone', 'examples/emberdeep.html?record=1#depth-3', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true }, async (p, ctx) => {
  await p.waitForFunction(() => window.__ed && __ed.game && document.querySelector('.ed-touch-actions [data-act]'), null, { timeout: 60000 }); await p.waitForTimeout(2000);
  const cdp = await ctx.newCDPSession(p), touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  const side = await p.evaluate(() => __ed.game.input.stickSide), sx = side === 'left' ? 90 : 300;
  await touch('touchStart', sx, 600);
  for (let i = 1; i <= 12; i++) { await touch('touchMove', sx + i * 4, 600 - i * 3); await p.waitForTimeout(60); }
  await p.waitForTimeout(500); await touch('touchEnd');
  const buttons = await p.evaluate(() => [...document.querySelectorAll('.ed-touch-actions [data-act]')].slice(0, 3).map(b => { const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }));
  for (const [x, y] of buttons) { await p.touchscreen.tap(x, y); await p.waitForTimeout(450); }
  await p.waitForTimeout(600);
}, ED_PROBE);
if (!phone.S.events.some(e => e[1] === 'pointerdown' && e[4] === 'touch')) fail('emberdeep-phone: no touch input was recorded');
check('emberdeep-phone', phone, ED_PROBE);

console.log('3. a starter game (shooter)');
const shot = await record('shooter', 'dist/kits/my-3d2dge-shooter.html?record=1#shooter', { viewport: { width: 800, height: 600 } }, async p => {
  await p.waitForTimeout(1500); await p.keyboard.down('Space');   // (Space held: its autofire)
  await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(900); await p.keyboard.up('ArrowLeft');
  await p.keyboard.down('ArrowUp'); await p.waitForTimeout(600); await p.keyboard.up('ArrowUp');
  await p.keyboard.press('KeyX'); await p.waitForTimeout(900); await p.keyboard.up('Space'); await p.waitForTimeout(600);   // (X: a bomb)
}, GAME_PROBE);
check('shooter', shot, GAME_PROBE);

console.log('6. two players on one keyboard (the players suite\'s page)');
const two = await record('players-2p', 'tools/fixtures/players.html?join=1&record=1', { viewport: { width: 800, height: 600 } }, async p => {
  await p.waitForTimeout(800);
  await p.keyboard.press('Digit2'); await p.waitForTimeout(400);   // player 2 drops in on the keyboard's right half
  await p.keyboard.down('KeyD'); await p.keyboard.down('ArrowLeft'); await p.waitForTimeout(900); await p.keyboard.up('KeyD'); await p.keyboard.up('ArrowLeft');   // (toward each other)
  for (let i = 0; i < 3; i++) { await p.keyboard.press('KeyF'); await p.waitForTimeout(160); await p.keyboard.press('Period'); await p.waitForTimeout(160); }   // (F: player 1's attack, .: player 2's)
  await p.keyboard.down('KeyW'); await p.keyboard.down('ArrowDown'); await p.waitForTimeout(600); await p.keyboard.up('KeyW'); await p.keyboard.up('ArrowDown'); await p.waitForTimeout(500);
}, TWO_PROBE);
if (!/^\[[^,]+,2,/.test(two.state)) fail('players-2p: player 2 did not join (' + two.state + ')');
check('players-2p', two, TWO_PROBE, ['--page', 'tools/fixtures/players.html']);

console.log('4. a session with one input taken out must diverge');
{
  const S = JSON.parse(JSON.stringify(desk.S)), i = S.events.findIndex(e => e[1] === 'keydown' && e[3] === 'KeyD');
  S.events.splice(i, 1); const file = join(out, 'emberdeep-desk-tampered.json'); writeFileSync(file, JSON.stringify(S));
  const r = replay(file, ED_PROBE), line = (r.text.match(/^played .*$/m) || ['(no report)'])[0];
  console.log('  ' + line);
  if (r.code === 0 || !/DIVERGED at frame \d+/.test(line)) fail('a session missing a key press replayed without diverging');
  else console.log('  ok   the replay found where it diverged');
}

console.log('5. recorded where the browser\'s own math differs, replayed in Chromium');
{
  const otherMath = () => {   // a browser whose libm rounds differently: one unit in the last place off, everywhere
    const F = new Float64Array(1), U = new BigUint64Array(F.buffer);
    for (const k of ['sin', 'cos', 'tan', 'atan', 'atan2', 'asin', 'acos', 'exp', 'log', 'log2', 'log10', 'pow', 'hypot', 'cbrt']) {
      const f = Math[k]; Math[k] = (...a) => { const v = f(...a); if (!isFinite(v) || v === 0) return v; F[0] = v; U[0] += 1n; return F[0]; };
    }
    window.__nudged = Math.sin(1) !== 0.8414709848078965;
  };
  const other = await record('emberdeep-other-math', 'examples/emberdeep.html?record=1#depth-3', { viewport: { width: 960, height: 540 } }, async p => {
    await p.waitForFunction(() => window.__ed && __ed.game, null, { timeout: 60000 });
    const ok = await p.evaluate(() => [window.__nudged, Math.sin === My3D2dge.session.math.sin, Math.pow === My3D2dge.session.math.pow]);
    if (!ok[0]) fail('the stand-in for another browser did not change its Math');
    if (!ok[1] || !ok[2]) fail('the recording does not use the engine\'s portable math');
    await p.waitForTimeout(2000); await p.mouse.move(620, 300);
    for (const [k, ms] of [['KeyD', 900], ['KeyW', 500]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); }
    for (let i = 0; i < 5; i++) { await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(300); }
    await p.keyboard.press('Space'); await p.waitForTimeout(1500);
  }, ED_PROBE, otherMath);
  check('emberdeep-other-math', other, ED_PROBE);
}

console.log('7. recorded in the play file, replayed on the page it played');
{
  // the player's vibration, off, kept under the play file's page (the engine's settings record: version 2)
  const vibrationOff = () => { try { localStorage.setItem('my3d2dge:settings:' + location.pathname + '?play=emberdeep', JSON.stringify({ v: 2, values: { rumble: 0 } })); } catch (e) { /* no storage */ } };
  const PROBE7 = '[' + ED_PROBE.slice(1, -1) + ', My3D2dge.current.settings.rumble]';
  const inPlay = await record('emberdeep-play-file', 'index.html?play=emberdeep&record=1#depth-3', { viewport: { width: 960, height: 540 } }, async p => {
    await p.waitForFunction(() => window.__ed && __ed.game, null, { timeout: 60000 }); await p.waitForTimeout(2000);
    await p.mouse.move(600, 300);
    for (const [k, ms] of [['KeyD', 700], ['KeyS', 500]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); }
    for (let i = 0; i < 3; i++) { await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(250); }
    await p.keyboard.press('Space'); await p.waitForTimeout(800);
  }, PROBE7, vibrationOff);
  if (!/[?&]play=emberdeep\b/.test(inPlay.S.href)) fail('the play file\'s session does not say which page it played: ' + inPlay.S.href);
  if (JSON.parse(inPlay.state).at(-1) !== 0) fail('the vibration stored under the play file\'s page was not what the game read (has the settings record changed?): ' + inPlay.state);
  const r = check('emberdeep-play-file', inPlay, PROBE7);
  if (!/on file:.*\/examples\/emberdeep\.html\?record=1#depth-3,/.test(r.text)) fail('the play file\'s session was not replayed on examples/emberdeep.html:\n' + r.text);
}

console.log('8. recorded at the old site\'s root (/, Emberdeep until v0.92.0), replayed on Emberdeep');
{
  const S = JSON.parse(readFileSync(desk.file, 'utf8')), file = join(out, 'emberdeep-old-root.json');
  S.href = '/?record=1#depth-3'; S.version = '0.91.0';   // (from v0.109.0 the root is the play file's: case 10)
  writeFileSync(file, JSON.stringify(S));
  const r = check('emberdeep-old-root', { file, state: desk.state, S }, ED_PROBE);
  if (!/on file:.*\/examples\/emberdeep\.html\?record=1#depth-3,/.test(r.text)) fail('a session recorded at / was not replayed on examples/emberdeep.html:\n' + r.text);
}

console.log('9. inside 52in1 with a DualSense: a touchpad flick turns the bag\'s page, and the replay hears it');
{
  const hub = () => {   // 52in1's companion as far as the dualsense module reaches: a DualSense connected, its fingers
    const api = new EventTarget(), pad = { connected: true, lightbar: true, triggers: true, motion: true, touchpad: true, speaker: false, aim: false, light() {}, trigger() {}, openSpeaker: () => Promise.resolve(null) };
    window.__fingers = []; Object.defineProperty(pad, 'touches', { get: () => window.__fingers }); Object.defineProperty(pad, 'gyro', { get: () => ({ x: 0, y: 0, z: 0 }) });
    window.AIHubSettings = Object.assign(api, { version: 1, music: 1, effects: 1, vibration: 1, mic: false, muted: false, dualsense: pad, openMicrophone: () => Promise.resolve(null) });
  };
  const PROBE9 = '[' + ED_PROBE.slice(1, -1) + ', __edLoot.ui.tab, My3D2dge.DualSense.attach(__ed.game).connected]';
  const inHub = await record('emberdeep-52in1-touchpad', 'examples/emberdeep.html?record=1#depth-3', { viewport: { width: 960, height: 540 } }, async p => {
    await p.waitForFunction(() => window.__ed && __ed.game, null, { timeout: 60000 }); await p.waitForTimeout(1500);
    await p.keyboard.down('KeyD'); await p.waitForTimeout(400); await p.keyboard.up('KeyD');
    await p.keyboard.press('KeyI'); await p.waitForTimeout(500);
    for (const x of [0.75, 0.55, 0.3]) { await p.evaluate(x => { window.__fingers = [{ id: 1, x, y: 0.5 }]; }, x); await p.waitForTimeout(60); }
    await p.evaluate(() => { window.__fingers = []; }); await p.waitForTimeout(500);
    await p.keyboard.press('KeyA'); await p.waitForTimeout(300);
  }, PROBE9, hub);
  const st = JSON.parse(inHub.state);
  if (st.at(-2) !== 'stats' || st.at(-1) !== true) fail('the touchpad flick did not turn the bag\'s page inside the stand-in 52in1: ' + inHub.state);
  if (!(inHub.S.streams && inHub.S.streams.dualsense && inHub.S.streams.dualsense.length > 2)) fail('the session kept no DualSense readings (E.session.stream)');
  check('emberdeep-52in1-touchpad', inHub, PROBE9);
}

console.log('10. the play file\'s home, Emberdeep: its title, NEW GAME, the fall into depth 1 and a walk, replayed on the play file; where each address replays');
{
  const PROBE10 = '[__ed.ED.hero.x, __ed.ED.hero.y, __ed.ED.mode, __ed.ED.L && __ed.ED.L.name, __ed.game.sceneName, My3D2dge.session.frame]';
  let seen = null;
  const home = await record('play-home', 'index.html?record=1', { viewport: { width: 960, height: 540 } }, async p => {
    await p.waitForFunction(() => window.__ed && __ed.game && __ed.game.sceneName === 'title' && __ed.game.time > 1, null, { timeout: 60000 }); await p.waitForTimeout(600);
    await p.keyboard.press('Enter'); await p.waitForFunction(() => __ed.UI.isOpen('characters')); await p.waitForTimeout(300); await p.keyboard.press('Enter');   // NEW GAME (no save yet: the first of its menu), and BEGIN with the hero lit
    await p.waitForFunction(() => __ed.ED.mode === 'level' && !__ed.ED.hero.act, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(1200);
    for (const [k, ms] of [['KeyD', 700], ['KeyS', 500], ['KeyW', 400], ['KeyA', 600]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(120); }
    seen = await p.evaluate(() => ({ mode: __ed.ED.mode, depth: __ed.ED.depth, fresh: __ed.ED.hero.newcomer === 1, url: location.search }));
  }, PROBE10);
  if (!seen || seen.mode !== 'level' || seen.depth !== 1 || !seen.fresh || seen.url !== '?record=1') fail('play-home: the recording did not start a new game, in depth 1, from the root\'s title: ' + JSON.stringify(seen));
  const r = check('play-home', home, PROBE10);
  const onFile = f => '  on ' + pathToFileURL(resolve(f)).href;   // (replay.mjs's line: the page, then its ?query and #hash)
  if (!r.text.includes(onFile('index.html') + '?record=1,')) fail('the home\'s session was not replayed on the play file:\n' + r.text);
  // where replay.mjs replays a session, read from its "on" line (it prints it before the browser starts): a session of
  // case 1's with only its address and version changed
  const S0 = JSON.parse(readFileSync(desk.file, 'utf8'));
  for (const [what, href, version, cwd, want] of [
    ['/ on v0.91.0', '/?record=1#depth-3', '0.91.0', '.', onFile('examples/emberdeep.html') + '?record=1#depth-3,'],
    ['/ on v0.109.0', '/?record=1#hall', '0.109.0', '.', onFile('index.html') + '?record=1#hall,'],
    ['/ on v0.113.0', '/?record=1', '0.113.0', '.', onFile('index.html') + '?record=1,'],
    ['a clone in a folder named game, from disk', '/home/someone/game/my-3d2dge/index.html?record=1#hall', '0.109.0', '.', onFile('index.html') + '?record=1#hall,'],
    ['the play file\'s 2D edition, retired (D274)', '/?play=2d&record=1#shooter/horizontal', S0.version, '.', onFile('dist/kits/my-3d2dge-shooter.html') + '?record=1#shooter/horizontal,']]) {
    const file = join(out, 'choice-' + what.replace(/\W+/g, '-') + '.json');
    writeFileSync(file, JSON.stringify(Object.assign({}, S0, { href, version })));
    const q = spawnSync(process.execPath, ['tools/replay.mjs', file, '--to', '0', '--out', join(out, 'pictures')], { cwd: resolve(cwd), encoding: 'utf8', timeout: 120000 });
    const on = ((q.stdout || '') + (q.stderr || '')).match(/^ {2}on .*$/m);
    if (!on || !on[0].startsWith(want)) fail(`a session recorded at ${what} was replayed ${on ? on[0].trim() : '(no page: ' + ((q.stdout || '') + (q.stderr || '')).trim().slice(0, 300) + ')'}`);
    else console.log(`  ok   ${what}: ${on[0].trim().replace(/,.*$/, '')}`);
  }
}

console.log('11. Emberdeep\'s Copy tuning at the play file\'s root, recorded where the clipboard refuses, replayed where it would take the text');
{
  // the pause menu's Settings, its Tuning page and Combat's tab, the wheel down to Copy tuning (the clipboard refusing, as in
  // a frame without clipboard-write), the sheet's Done, Escape (Settings) and Escape again (the pause menu): the replay's
  // browser would take the text, but in a session the sheet shows either way (64-menu.js menuCopy), so the same presses close
  // the same things, and the walk after them is a walk. (All by the page's own mouse and keys: what a test sets by hand is in no recording)
  const PROBE11 = '[__ed.UI.stack.map(s => s.id).join(), document.querySelectorAll("#ed-sheet").length, __ed.ED.hero.x, __ed.ED.hero.y, My3D2dge.session.frame]';
  const REFUSE = `navigator.clipboard.writeText = () => Promise.reject(new DOMException('refused', 'NotAllowedError'));`;
  let seen = null;
  const copy = await record('copy-tuning', 'index.html?record=1#town', { viewport: { width: 960, height: 540 } }, async p => {
    const on = f => p.waitForFunction(f, null, { timeout: 10000 }).then(() => true, () => false), top = () => p.evaluate(() => __ed.UI.top() && __ed.UI.top().id);
    await on(() => window.__ed && __ed.ED.mode === 'town' && __ed.ED.hero && !__ed.ED.hero.act && __ed.ED.t > 1); await p.waitForTimeout(500);
    const from = await p.evaluate(() => [__ed.ED.hero.x, __ed.ED.hero.y]);
    await p.keyboard.press('Escape'); await on(() => __ed.UI.top() && __ed.UI.top().id === 'pause' && __ed.UI.hot.some(r => r.label === 'SETTINGS')); await p.waitForTimeout(200);
    const n = await p.evaluate(() => __ed.UI.hot.map(r => r.label).filter((l, i, a) => l && a.indexOf(l) === i).indexOf('SETTINGS') - __ed.UI.hot.map(r => r.label).filter((l, i, a) => l && a.indexOf(l) === i).indexOf('RESUME'));
    for (let i = 0; i < n; i++) { await p.keyboard.press('ArrowDown'); await p.waitForTimeout(120); }
    const W = windows(p), shown = () => p.evaluate(() => __ed.UI.hot.some(h => h.label === 'Copy tuning')); await p.keyboard.press('Enter'); await W.press('Tuning'); await W.press('Combat'); await p.mouse.move(640, 260);
    for (let i = 0; i < 40 && !(await shown()); i++) { await p.mouse.wheel(0, 400); await settled(p, 60); } await W.press('Copy tuning');
    const box = await on(() => { const t = document.getElementById('ed-sheet'); return !!t && /emberdeepTuning/.test(t.value) && t.selectionStart === 0 && t.selectionEnd === t.value.length; }); await p.waitForTimeout(300);
    await W.press('DONE'); const gone = await on(() => !document.getElementById('ed-sheet')); await p.waitForTimeout(200);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300); const under = await top();
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    for (const [k, ms] of [['KeyD', 400], ['KeyS', 300]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(120); }
    seen = { n, box, gone, under, end: await p.evaluate(() => __ed.UI.stack.length), went: await p.evaluate(([x, y]) => Math.round(Math.hypot(__ed.ED.hero.x - x, __ed.ED.hero.y - y)), from) };
  }, PROBE11, REFUSE);
  if (!seen || seen.n < 1 || !seen.box || !seen.gone || seen.under !== 'pause' || seen.end !== 0 || seen.went < 10) fail('copy-tuning: the recording did not show the box, put it away, close Settings, then the pause menu, and walk: ' + JSON.stringify(seen));
  check('copy-tuning', copy, PROBE11);
}

console.log('12. the museum: Emberdeep\'s panel by USE, its focus, Escape, a walk while Wren tours and the dioramas run');
{
  const PROBE12 = '[__ed.ED.hero.x, __ed.ED.hero.y, __ed.ED.L.inside, (__ed.ED.L.npcs.find(n => n.id === "wren") || {}).x, (__ed.ED.L.npcs.find(n => n.id === "wren") || {}).ti, __ed.UI.stack.length, __ed.ED.L.things.filter(t => t.kind === "exhibit").map(t => +t.st.t.toFixed(4)).join(), My3D2dge.session.frame]';
  let seen = null;
  const museum = await record('museum', 'examples/emberdeep.html?record=1#emberdeep', { viewport: { width: 960, height: 540 } }, async p => {
    await p.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.inside === 'museum', null, { timeout: 60000 }); await p.waitForTimeout(1500);
    await p.keyboard.press('KeyE'); await p.waitForTimeout(900);
    const open = await p.evaluate(() => __ed.UI.top() && __ed.UI.top().id);
    await p.keyboard.press('ArrowDown'); await p.waitForTimeout(250); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(250);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    for (const [k, ms] of [['KeyA', 500], ['KeyS', 450], ['KeyA', 400], ['KeyW', 300]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(150); }   // (west along the back row, past the others)
    seen = { open, end: await p.evaluate(() => __ed.UI.stack.length) };
  }, PROBE12);
  if (!seen || seen.open !== 'exhibit' || seen.end !== 0) fail('museum: the recording did not open Emberdeep\'s panel by USE and close it: ' + JSON.stringify(seen));
  check('museum', museum, PROBE12);
}

await browser.close();
console.log(failures.length ? failures.length + ' failure(s)' : 'all passed; sessions and pictures in ' + out);
process.exit(failures.length ? 1 : 0);
