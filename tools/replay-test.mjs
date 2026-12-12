// Session recording and replay (engine section 23, tools/replay.mjs; docs/DECISIONS.md D12). Each case records a session
// in real time (the browser's own frame times, with their jitter, and real inputs from Playwright), saves it, replays it
// headless with tools/replay.mjs, and checks that the replay matched every checksum and ends in the same state:
//   1. Emberdeep at a desk: keys, mouse aim and clicks, a dodge, the bag, the wheel
//   2. Emberdeep on a phone (390 x 844 at 3x, a touch screen): the movement stick dragged, the action buttons tapped
//   3. a starter game (the brawler slice), which gives no stateHash: the engine's own checksum
//   4. the first session with one input taken out: the replay must say where it diverged
//   5. a session recorded in a browser whose own Math differs from Chromium's in the last bit (as an iPhone's Safari
//      may: every native sin, cos, pow... is nudged by one unit in the last place before the page loads) replays in
//      Chromium to the same state: while recording and replaying, the engine's portable math is used, not the browser's
//   6. two players on one keyboard (the brawler: player 2 drops in on the right half with 2): both heroes, replayed
//   7. a session recorded in the play file (index.html?play=emberdeep, tools/play.mjs) replays on Emberdeep's own page,
//      with what the player had set there (vibration off, stored under the play file's page) moved to the page's own name
//   8. a session recorded at the old site's root (/, Emberdeep until v0.92.0: case 1's, its address and version changed)
//      replays on Emberdeep, not on the play file's root
//   9. a session recorded inside 52in1 with a DualSense (a stand-in for its companion, window.AIHubSettings): a flick on
//      the controller's touchpad turns the bag's page; the replay, with no hub, hears the touchpad as recorded
//      (E.session.stream) and turns it too
//  10. a session recorded at the play file's root, its home the Waystone Hall (index.html?record=1, src/front; D123, D128),
//      replays on the play file: the opening played out; (A6) a click on the SLOW pad walking him onto it and E using
//      it (game.timeScale .25 for one game second), a click at the middle dummy's ring walking him there and J four
//      times (the kata, the dummies struck); the waystone to the Forge, its first station's card (the great anvil since
//      v0.116.0) opened and closed (A2), and a walk (the hero off the circle). And where replay.mjs replays each kind
//      of address: / recorded on v0.91.0 on Emberdeep, on v0.109.0 (#hall) and on v0.113.0 (the bare root) on the play
//      file; a clone's index.html from disk on the play file, even under a folder named game; the handoff package's
//      /game/index.html on its own game/index.html
//  11. a hall session recorded where the clipboard refuses (Copy a note's box, closed by Escape, then the card) replays
//      where it would take the text: in a session the hall shows the box either way, so the replay closes the same things
//  12. the museum (src/emberdeep/57-quarter.js, M2): arrived by a page's way home (#arena), Emberwell's panel opened by
//      USE, its focus moved, closed by Escape, a walk past the other exhibits while Wren tours and the dioramas run
// Usage: node tools/replay-test.mjs   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser). Exit code 1 on failure.
// Sessions and pictures in check-output/replay-test/.
import { chromium } from 'playwright';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const out = resolve('check-output/replay-test'); mkdirSync(out, { recursive: true });
const failures = [], fail = m => { failures.push(m); console.log('  FAIL ' + m); };
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const ED_PROBE = '[__ed.ED.hero.x, __ed.ED.hero.y, __ed.ED.hero.hp, __ed.ED.foes.length, __ed.ED.depth, My3D2dge.session.frame]';
const GAME_PROBE = '[My3D2dge.current.time, My3D2dge.current.cam.x, My3D2dge.current.cam.y, My3D2dge.current.sceneName, My3D2dge.session.frame]';
const TWO_PROBE = '(s => [My3D2dge.current.time, My3D2dge.current.players.length, s.hero.x, s.hero.y, s.hero2 && s.hero2.x, s.hero2 && s.hero2.y, s.foes.map(f => f.hp), My3D2dge.session.frame])(__game.scenes.brawler.state())';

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
function check(name, rec, probe) {   // (returns the replay's report)
  const r = replay(rec.file, probe);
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

console.log('3. a starter game (brawler)');
const brawl = await record('brawler', 'dist/my-3d2dge.html?record=1#brawler', { viewport: { width: 800, height: 600 } }, async p => {
  await p.waitForTimeout(1500); await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(900); await p.keyboard.up('ArrowRight');
  for (let i = 0; i < 4; i++) { await p.keyboard.press('KeyJ'); await p.waitForTimeout(220); }
  await p.keyboard.press('KeyK'); await p.waitForTimeout(1200);
}, GAME_PROBE);
check('brawler', brawl, GAME_PROBE);

console.log('6. two players on one keyboard (the brawler)');
const two = await record('brawler-2p', 'dist/my-3d2dge.html?record=1#brawler', { viewport: { width: 800, height: 600 } }, async p => {
  await p.waitForTimeout(1500); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
  await p.keyboard.press('Digit2'); await p.waitForTimeout(400);   // player 2 drops in on the keyboard's right half
  await p.keyboard.down('KeyD'); await p.keyboard.down('ArrowRight'); await p.waitForTimeout(900); await p.keyboard.up('KeyD'); await p.keyboard.up('ArrowRight');
  for (let i = 0; i < 3; i++) { await p.keyboard.press('KeyF'); await p.waitForTimeout(160); await p.keyboard.press('Period'); await p.waitForTimeout(160); }
  await p.keyboard.press('KeyG'); await p.waitForTimeout(1000);   // (G: player 1's kick)
}, TWO_PROBE);
if (!/^\[[^,]+,2,/.test(two.state)) fail('brawler-2p: player 2 did not join (' + two.state + ')');
check('brawler-2p', two, TWO_PROBE);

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

console.log('10. the play file\'s Waystone Hall: its opening, played out, then the waystone to the Forge, the great anvil\'s card opened and closed, and a walk, replayed on the play file; where each address replays');
{
  const PROBE10 = '[__front.hero.x, __front.hero.y, __front.hero.facing, __front.game.sceneName, My3D2dge.session.frame, __front.ui.screen, __front.card, JSON.stringify(__front.toys.pads), __front.toys.dummies.map(d => d.hits).join()]';
  let opened = null, ring = null, toys = null, kind = null;   // (the card opened, and where the swirl left him: that station's ring, and him on it; its kind; the pad and the kata)
  const hall = await record('front-hall', 'index.html?record=1', { viewport: { width: 960, height: 540 } }, async p => {
    // the opening (a first visit's: the pan, the fall, the landing) plays out untouched, so the replay plays it too
    await p.waitForFunction(() => window.__front && __front.frames > 0 && __front.opening.phase === 'done', null, { timeout: 60000 }); await p.waitForTimeout(800);
    const on = (f, a, ms = 5000) => p.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false);
    // a pad and the kata (A6), by recorded input alone (a call through __front or a teleport is in no session): a click
    // on the floor at the SLOW pad walks him onto it (the cell's centre) and E uses it, game.timeScale .25 for one game
    // second (the checksum sees game.time), ended by its own restore before T (the later walk's keys turn with the
    // view); a click at the middle dummy's ring walks him there, facing it as he arrives, and J four times, each once
    // the last hit is in its recover: slash, backslash, spin, thrust, the thrust knocking all three
    // (a click walks him to the cell clicked; where the point is off the screen, or under the bar or the minimap, a
    // first click on the way, the cell nearest it that he can stand on and the screen shows)
    const there = (x, y) => on(([x, y]) => Math.hypot(__front.hero.x - x, __front.hero.y - y) < 3 && !__front.hero.vx && !__front.hero.vy, [x, y], 15000);
    const goTo = async (x, y) => {
      for (let n = 0; n < 4; n++) {
        const pt = await p.evaluate(([x, y]) => {
          const F = __front, G = F.game, A = F.layout, sc = G.screen, rc = sc.canvas.getBoundingClientRect(), h = F.hero;
          const cl = (x, y) => { const q = G.view.p(x, y, 0); return [rc.left + ((q[0] - sc.ix) * sc.S + sc.OX - Math.round(sc.fx * sc.S)) / sc.dpr, rc.top + ((q[1] - sc.iy) * sc.S + sc.OY - Math.round(sc.fy * sc.S)) / sc.dpr]; };
          for (let k = 10; k > 0; k--) {
            const cx = Math.floor((h.x + (x - h.x) * k / 10) / 16), cy = Math.floor((h.y + (y - h.y) * k / 10) / 16), at = [(cx + .5) * 16, (cy + .5) * 16], c = cl(...at);
            const shown = c[0] > rc.left + 30 && c[0] < rc.right - 30 && c[1] > rc.top + 70 && c[1] < rc.bottom - 40 && !(c[0] > rc.right - 280 && c[1] > rc.bottom - 240);
            if (shown && !A.blocked[cy * A.w + cx] && !A.cells[cy * A.w + cx]) return { c, at, last: k === 10 };
          }
          return null;
        }, [x, y]);
        if (!pt) return false;
        await p.mouse.click(pt.c[0], pt.c[1]);
        if (!await there(...pt.at)) return false;
        if (pt.last) return true;
        await p.waitForTimeout(150);
      }
      return false;
    };
    const pad = await p.evaluate(() => { const d = __front.layout.toys.pads.find(x => x.id === 'slow'); return [d.x, d.y]; });
    const onPad = await goTo(...pad); await p.waitForTimeout(200);
    await p.keyboard.press('KeyE'); const slowed = await on(() => __front.toys.pads.slow && __front.game.timeScale === .25);
    const restored = await on(() => !__front.toys.pads.slow && __front.game.timeScale === 1, null, 15000); await p.waitForTimeout(300);
    const dummy = await p.evaluate(() => { const d = __front.toys.dummies[1]; return [d.x, d.y + 16]; });
    const onRing = await goTo(...dummy); await p.waitForTimeout(300);
    await p.keyboard.press('KeyJ');
    for (let i = 0; i < 3; i++) { await on(k => __front.toys.kata.step === k && __front.toys.kata.phase === 'recover', i); await p.keyboard.press('KeyJ'); }
    await on(() => __front.toys.kata.step === 3 && __front.toys.kata.phase === null); await p.waitForTimeout(400);
    toys = { onPad, slowed, restored, onRing, hits: await p.evaluate(() => __front.toys.dummies.map(d => d.hits).join()) };
    // the waystone (T), the Forge, its first station (the great anvil): the swirl carries him to its ring and opens its card; Escape closes it
    await p.keyboard.press('KeyT'); await on(() => __front.ui.screen === 'stone');
    for (let i = 0; i < 8 && !(await p.evaluate(() => /Forge/.test(document.activeElement.textContent))); i++) { await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150); }
    await p.keyboard.press('Enter'); await on(() => __front.ui.screen === 'wing');
    await p.keyboard.press('Enter');
    if (await on(() => __front.ui.screen === 'card')) [opened, ring, kind] = await p.evaluate(() => { const k = __front.card, s = __front.station(k); return [k, s && [s.x, s.y, __front.hero.x, __front.hero.y], s && s.kind]; });
    await p.waitForTimeout(600); await p.keyboard.press('Escape');
    if (!(await on(() => !__front.ui.screen))) opened = null;
    await p.waitForTimeout(300);
    // (the walk ends with a long step up: its legs before it nearly cancel, and the anvil can stop the left one, so
    // under load he could end within 8 units of the ring he left)
    for (const [k, ms] of [['KeyD', 700], ['KeyS', 500], ['KeyW', 400], ['KeyA', 900], ['ArrowUp', 700]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(120); }
    await p.waitForTimeout(300);
  }, PROBE10);
  const r = check('front-hall', hall, PROBE10), end = JSON.parse(hall.state), from = { x: 32.5 * 16, y: 48.5 * 16 };   // (the circle, src/front/00-core.js)
  if (!toys || !toys.onPad || !toys.slowed || !toys.restored || !toys.onRing || toys.hits !== '1,4,1') fail(`front-hall: the pad (SLOW, by a click and E) and the kata (by a click and J four times) did not take: ${JSON.stringify(toys)}`);
  else console.log(`  ok   the pad (SLOW, by a click and E: .25 for a game second) and the kata (by a click and J four times: hits ${toys.hits}) recorded`);
  if (!opened || !/^kits\//.test(opened) || kind !== 'great' || end[5] !== null) fail(`front-hall: the Forge's great anvil card was ${!opened ? 'never opened' : kind !== 'great' ? 'not the one opened (' + opened + ', a ' + kind + ')' : 'opened (' + opened + ') but left open'} (${hall.state})`);
  if (!ring || !(Math.hypot(ring[2] - ring[0], ring[3] - ring[1]) < 8)) fail(`front-hall: the swirl did not leave him on the great anvil's ring (${JSON.stringify(ring)})`);
  else if (!(Math.hypot(end[0] - ring[2], end[1] - ring[3]) > 8)) fail(`front-hall: the hero never left the anvil's ring (${end[0]}, ${end[1]}): the walk replayed nothing`);
  const onFile = f => '  on ' + pathToFileURL(resolve(f)).href;   // (replay.mjs's line: the page, then its ?query and #hash)
  if (!r.text.includes(onFile('index.html') + '?record=1,')) fail('the hall\'s session was not replayed on the play file:\n' + r.text);
  // where replay.mjs replays a session, read from its "on" line (it prints it before the browser starts): a session of
  // case 1's with only its address and version changed; the handoff package's from its own folder, with its own copy
  const S0 = JSON.parse(readFileSync(desk.file, 'utf8'));
  for (const [what, href, version, cwd, want] of [
    ['/ on v0.91.0', '/?record=1#depth-3', '0.91.0', '.', onFile('examples/emberdeep.html') + '?record=1#depth-3,'],
    ['/ on v0.109.0', '/?record=1#hall', '0.109.0', '.', onFile('index.html') + '?record=1#hall,'],
    ['/ on v0.113.0', '/?record=1', '0.113.0', '.', onFile('index.html') + '?record=1,'],
    ['a clone in a folder named game, from disk', '/home/someone/game/my-3d2dge/index.html?record=1#hall', '0.109.0', '.', onFile('index.html') + '?record=1#hall,'],
    ['the handoff package\'s /game/index.html', '/game/index.html?record=1#depth-3', S0.version, 'dist/handoff', onFile('dist/handoff/game/index.html') + '?record=1#depth-3,']]) {
    const file = join(out, 'choice-' + what.replace(/\W+/g, '-') + '.json');
    writeFileSync(file, JSON.stringify(Object.assign({}, S0, { href, version })));
    const q = spawnSync(process.execPath, ['tools/replay.mjs', file, '--to', '0', '--out', join(out, 'pictures')], { cwd: resolve(cwd), encoding: 'utf8', timeout: 120000 });
    const on = ((q.stdout || '') + (q.stderr || '')).match(/^ {2}on .*$/m);
    if (!on || !on[0].startsWith(want)) fail(`a session recorded at ${what} was replayed ${on ? on[0].trim() : '(no page: ' + ((q.stdout || '') + (q.stderr || '')).trim().slice(0, 300) + ')'}`);
    else console.log(`  ok   ${what}: ${on[0].trim().replace(/,.*$/, '')}`);
  }
}

console.log('11. the hall\'s Copy a note, recorded where the clipboard refuses, replayed where it would take the text');
{
  // a note's card at its return address, Copy a note (the clipboard refusing, as in a frame without clipboard-write),
  // then Escape (typed in the box) and Escape again (the card): the replay's browser would take the text, but in a
  // session the hall shows the box either way (src/front/40-cards.js copyNote), so the same Escape closes the same thing
  const PROBE11 = '[__front.ui.screen, __front.card, !!document.querySelector("#front-copy:not([hidden])"), __front.hero.x, __front.hero.y, My3D2dge.session.frame]';
  const REFUSE = `navigator.clipboard.writeText = () => Promise.reject(new DOMException('refused', 'NotAllowedError'));`;
  let seen = null;
  const copy = await record('front-copy', 'index.html?record=1#at/check/roguelike_on_your_phone', { viewport: { width: 960, height: 540 } }, async p => {
    const on = f => p.waitForFunction(f, null, { timeout: 10000 }).then(() => true, () => false);
    await on(() => window.__front && __front.frames > 0 && __front.ui.screen === 'card'); await p.waitForTimeout(500);
    await p.locator('.esh-sh button', { hasText: 'Copy a note' }).first().click({ timeout: 5000 }).catch(() => {});
    const box = await on(() => !!document.querySelector('#front-copy:not([hidden])')); await p.waitForTimeout(300);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    const card = await p.evaluate(() => __front.ui.screen);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    for (const [k, ms] of [['KeyD', 400], ['KeyS', 300]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(120); }
    seen = { box, card, end: await p.evaluate(() => __front.ui.screen) };
  }, PROBE11, REFUSE);
  if (!seen || !seen.box || seen.card !== 'card' || seen.end !== null) fail('front-copy: the recording did not show the box, close it, then the card: ' + JSON.stringify(seen));
  check('front-copy', copy, PROBE11);
}

console.log('12. the museum: Emberwell\'s panel by USE, its focus, Escape, a walk while Wren tours and the dioramas run');
{
  const PROBE12 = '[__ed.ED.hero.x, __ed.ED.hero.y, __ed.ED.L.inside, (__ed.ED.L.npcs.find(n => n.id === "wren") || {}).x, (__ed.ED.L.npcs.find(n => n.id === "wren") || {}).ti, __ed.UI.stack.length, __ed.ED.L.things.filter(t => t.kind === "exhibit").map(t => +t.st.t.toFixed(4)).join(), My3D2dge.session.frame]';
  let seen = null;
  const museum = await record('museum', 'examples/emberdeep.html?record=1#arena', { viewport: { width: 960, height: 540 } }, async p => {
    await p.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.inside === 'museum', null, { timeout: 60000 }); await p.waitForTimeout(1500);
    await p.keyboard.press('KeyE'); await p.waitForTimeout(900);
    const open = await p.evaluate(() => __ed.UI.top() && __ed.UI.top().id);
    await p.keyboard.press('ArrowDown'); await p.waitForTimeout(250); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(250);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    for (const [k, ms] of [['KeyD', 500], ['KeyW', 450], ['KeyD', 400], ['KeyS', 300]]) { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k); await p.waitForTimeout(150); }
    seen = { open, end: await p.evaluate(() => __ed.UI.stack.length) };
  }, PROBE12);
  if (!seen || seen.open !== 'exhibit' || seen.end !== 0) fail('museum: the recording did not open Emberwell\'s panel by USE and close it: ' + JSON.stringify(seen));
  check('museum', museum, PROBE12);
}

await browser.close();
console.log(failures.length ? failures.length + ' failure(s)' : 'all passed; sessions and pictures in ' + out);
process.exit(failures.length ? 1 : 0);
