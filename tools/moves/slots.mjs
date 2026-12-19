// The quick slots and the wheel (engine/my-3d2dge.js: E.Input.slots in section 10l, input.dpad and input.nav in section
// 5, E.Wheel in section 21; the agent edition's layout and menus): what a player carries, readied while the game goes
// on (docs/CONTROLS.md, Quick slots and the wheel; docs/HANDOFF-MOVES.md, F2). Each case scripted with no browser, at
// the engine's own 120 steps a second.
//   1. the layout: E.Input.slots(preset) takes the d-pad's four off the moves for slot1 to slot4 (up, right, down,
//      left) beside the number keys 1 to 4; a digit the preset uses stays its own; keys: false leaves the digits out;
//      the preset given is not changed; a half of the keyboard gets no slot key and keeps the pad's
//   2. in play: the d-pad readies and does not walk; the left stick and the keys walk as before
//   3. the menus: E.Menu's cursor and E.Dialog's choices answer to the d-pad still (input.nav, input.dpad), a held
//      direction repeating as the moves' does
//   4. off by default: every preset has its d-pad on the moves, dpad() is false and nav() is repeat(), a menu's cursor
//      step for step as before
//   5. the wheel: a tap of its action is the game's and opens nothing; held past `after` it opens with the current
//      entry lit; the right stick, the mouse and an entry's key light an entry (a disabled one never); the game sees no
//      slot press under it; letting go picks the one lit, once; the game goes on meanwhile (its clock, its moves);
//      show(), hide(), a tap on an entry; hidden while held it waits for the next press; prev and next step round
//   6. the agent edition: the layout and the menus' reading; E.Wheel is the full engine's
// Usage: node tools/moves/slots.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const E = load('full', { modules: [], console: quiet }), A = load('agent', { modules: [], console: quiet });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** a headless game on a layout, its scene's update fn(game, input) each step */
const play = (Eng, input, fn = () => {}) => { const game = new Eng.Game({ headless: true, input }); game.start({ update(dt) { fn(game, game.input, dt); }, draw() {} }); return game; };
const tapCode = (game, code, t = .05) => { game.input.press(code); game.advance(t); game.input.release(code); game.advance(DT * 2); };

// ---------------------------------------------------------------------------------------------------------------
// 1. the layout
// ---------------------------------------------------------------------------------------------------------------
{
  const before = JSON.stringify(E.Input.THIRDPERSON), P = E.Input.slots(E.Input.THIRDPERSON);
  check('slot1 to slot4 are the d-pad\'s up, right, down and left, beside the number keys 1 to 4', same([P.slot1, P.slot2, P.slot3, P.slot4], [['Digit1', 'Pad12'], ['Digit2', 'Pad15'], ['Digit3', 'Pad13'], ['Digit4', 'Pad14']]), JSON.stringify([P.slot1, P.slot2, P.slot3, P.slot4]));
  check('the moves keep their keys and lose the d-pad', same([P.up, P.down, P.left, P.right], [['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown'], ['KeyA', 'ArrowLeft'], ['KeyD', 'ArrowRight']]), JSON.stringify([P.up, P.down, P.left, P.right]));
  check('every other action is the preset\'s own', Object.keys(E.Input.THIRDPERSON).filter(a => !['up', 'down', 'left', 'right'].includes(a)).every(a => same(P[a], E.Input.THIRDPERSON[a])) && P.dpad === 'slots');
  check('the preset given is not changed', JSON.stringify(E.Input.THIRDPERSON) === before);
  const own = E.Input.slots({ ...E.Input.MENU, skill: ['Digit2', 'Pad5'] });
  check('a digit the preset uses stays its own: that slot has the d-pad alone', same(own.slot2, ['Pad15']) && same(own.slot1, ['Digit1', 'Pad12']) && same(own.skill, ['Digit2', 'Pad5']), JSON.stringify(own.slot2));
  check('keys: false leaves the number keys alone', same(E.Input.slots('platformer', { keys: false }).slot3, ['Pad13']));
  check('a preset by its name', same(E.Input.slots('shmup').fire, E.Input.SHMUP.fire) && !!E.Input.slots('shmup').slot4);
  const L = E.Input.halfKeys(P, 'left'), R = E.Input.halfKeys(P, 'right');
  check('half a keyboard gets no slot key, and a pad keeps its d-pad\'s four', same(L.slot1, ['Pad12']) && same(R.slot4, ['Pad14']) && L.dpad === 'slots' && R.dpad === 'slots' && L.jump.length === 2 && ![L, R].some(H => Object.values(H).some(c => Array.isArray(c) && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].some(d => c.includes(d)) && c !== H.pause && c !== H.start)) && [3, 4].every(i => same(L['slot' + i], R['slot' + i])), JSON.stringify([L.slot1, R.slot4, L.jump]));
  const g = play(E, P);
  check('the engine names them for the Controls screen', E.lang.has('engine.action.slot1') && E.t('engine.action.slot3') === 'Slot 3' && g.input.rebindable('slot2'));
}

// ---------------------------------------------------------------------------------------------------------------
// 2. in play
// ---------------------------------------------------------------------------------------------------------------
{
  const seen = [], g = play(E, E.Input.slots(E.Input.THIRDPERSON), (game, I) => { for (let i = 1; i <= 4; i++) if (I.pressed('slot' + i)) seen.push(i); }), I = g.input;
  for (const c of ['Pad12', 'Pad15', 'Pad13', 'Pad14']) { I.press(c); g.advance(DT); if (Math.hypot(...I.move()) > 0 || ['up', 'down', 'left', 'right'].some(a => I.down(a))) seen.push('walked'); I.release(c); g.advance(DT * 2); }
  check('the d-pad\'s four ready slots 1 to 4 and walk nobody', same(seen, [1, 2, 3, 4]), seen.join(' '));
  seen.length = 0; for (const c of ['Digit1', 'Digit2', 'Digit3', 'Digit4']) tapCode(g, c);
  check('the number keys press them too', same(seen, [1, 2, 3, 4]), seen.join(' '));
  I.press('KeyD'); g.advance(DT); const k = I.move(); I.release('KeyD'); I.press('PadAxisUp'); g.advance(DT); const s = I.move(), up = I.down('up'); I.release('PadAxisUp'); g.advance(DT);
  check('the keys and the left stick walk as before', same(k, [1, 0]) && same(s, [0, -1]) && up, JSON.stringify([k, s]));
  check('the layout says so: input.dpadSlots', I.dpadSlots === true);
}

// ---------------------------------------------------------------------------------------------------------------
// 3. the menus
// ---------------------------------------------------------------------------------------------------------------
{
  const g = play(E, E.Input.slots(E.Input.THIRDPERSON)), I = g.input, menu = new E.Menu(g, ['A', 'B', 'C', 'D'], { sound: false });
  const press = c => { I.press(c); g.advance(DT); menu.update(); const i = menu.i; I.release(c); g.advance(DT * 2); menu.update(); return i; };
  check('E.Menu\'s cursor goes down and up by the d-pad', press('Pad13') === 1 && press('Pad13') === 2 && press('Pad12') === 1, String(menu.i));
  check('and by the left stick and the keys still', press('PadAxisDown') === 2 && press('KeyW') === 1, String(menu.i));
  I.press('Pad13'); const trace = []; for (let n = 0; n < 72; n++) { g.advance(DT); menu.update(); trace.push(menu.i); } I.release('Pad13'); g.advance(DT * 2);
  check('held, the d-pad repeats after .3 s, every .08 s', trace[0] === 2 && trace[34] === 2 && trace[37] === 3 && trace[44] === 3 && trace[48] === 0 && trace[71] === 2, [trace[0], trace[34], trace[37], trace[44], trace[48], trace[71]].join(' '));
  I.press('Pad15'); g.advance(DT); const hit = I.dpad('right') && I.nav('right') && !I.dpad('left'), held0 = I.dpad('right', 'down'); g.advance(DT); const later = !I.dpad('right') && I.dpad('right', 'down'); I.release('Pad15'); g.advance(DT);
  check('input.dpad(way): pressed for a step, and held with \'down\'', hit && held0 && later && !I.dpad('right', 'down'));
  const d = new E.Dialog(g, { speed: 9999 }); d.say('Which?', { choices: ['One', 'Two', 'Three'] });
  for (let n = 0; n < 40 && d.choice === undefined; n++) { g.advance(DT); d.update(DT); }
  for (let n = 0; n < 60 && !(d.choices && d.typing === false); n++) { g.advance(DT); d.update(DT); }
  const c0 = d.choice; I.press('Pad13'); g.advance(DT); d.update(DT); const c1 = d.choice; I.release('Pad13'); g.advance(DT * 2); d.update(DT); I.press('Pad12'); g.advance(DT); d.update(DT); const c2 = d.choice; I.release('Pad12');
  check('E.Dialog\'s choices answer to the d-pad', c0 === 0 && c1 === 1 && c2 === 0, [c0, c1, c2].join(' '));
}

// ---------------------------------------------------------------------------------------------------------------
// 4. off by default
// ---------------------------------------------------------------------------------------------------------------
{
  const pads = { up: 'Pad12', down: 'Pad13', left: 'Pad14', right: 'Pad15' };
  check('every preset keeps its d-pad on the moves', ['DEFAULT', 'PLATFORMER', 'THIRDPERSON', 'SHMUP', 'MENU'].every(n => Object.keys(pads).every(a => E.Input[n][a].includes(pads[a])) && E.Input[n].dpad === undefined && !('slot1' in E.Input[n])));
  const trace = how => { const g = play(E, E.Input.THIRDPERSON), I = g.input, out = []; let i = 0; I.press('Pad13');
    for (let n = 0; n < 90; n++) { g.advance(DT); if (how === 'nav' ? I.nav('down') : I.repeat('down')) i++; out.push(i); if (I.dpad('down') || I.dpad('down', 'down')) out.push('dpad'); } return { out, flag: I.dpadSlots }; };
  const a = trace('nav'), b = trace('repeat');
  check('there dpad() is false and nav() is repeat(), step for step', same(a.out, b.out) && a.flag === false && !a.out.includes('dpad') && a.out[89] > 5, 'steps ' + a.out[89]);
  const g = play(E, E.Input.THIRDPERSON); g.input.press('Pad12'); g.advance(DT);
  check('and the d-pad walks', same(g.input.move(), [0, -1]) && g.input.down('up'));
}

// ---------------------------------------------------------------------------------------------------------------
// 5. the wheel
// ---------------------------------------------------------------------------------------------------------------
{
  const seen = [], picks = [], moves = []; let aim = null, cur = 0;
  const items = [{ id: 'sword', label: 'SWORD' }, 'BOW', { label: 'ROPE', disabled: true }, { id: 'away', label: 'HANDS' }];
  let wheel = null;
  const g = play(E, E.Input.slots(E.Input.THIRDPERSON), (game, I) => { I.padAim = aim; const got = wheel.update(); if (got) seen.push('got ' + (got.id || got)); for (let i = 1; i <= 4; i++) if (I.pressed('slot' + i)) seen.push('slot' + i); moves.push(I.move()[0]); }), I = g.input;
  wheel = new E.Wheel(g, items, { hold: 'slot1', keys: ['slot1', 'slot2', 'slot3', 'slot4'], current: () => cur, onPick: (i, it) => picks.push(i), sound: false });
  const run = t => g.advance(t), lit = () => wheel.i;
  tapCode(g, 'Pad12', .1);
  check('a tap of its action is the game\'s: the slot\'s press, and no wheel', same(seen, ['slot1']) && !wheel.open && picks.length === 0, seen.join(' '));
  seen.length = 0; I.press('Pad12'); run(.2); const early = wheel.open; run(.1);
  check('held past a quarter of a second it opens, the current entry lit', !early && wheel.open && lit() === 0 && same(seen, ['slot1']), `open ${wheel.open}, lit ${lit()}, ${seen.join(' ')}`);
  aim = [1, 0]; run(DT * 2); const east = lit(); aim = [0, 1]; run(DT * 2); const south = lit(); aim = [-1, 0]; run(DT * 2); const west = lit(); aim = [.3, 0]; run(DT * 2); const weak = lit(); aim = null; run(.1);
  check('the right stick lights the entry it points at (of four: up, right, down, left), a disabled one never, and it stays lit', east === 1 && south === 1 && west === 3 && weak === 3 && lit() === 3, [east, south, west, weak, lit()].join(' '));
  seen.length = 0; tapCode(g, 'Digit2');
  check('an entry\'s key lights it, and the game sees no slot press under the wheel', lit() === 1 && seen.length === 0, `lit ${lit()}, ${seen.join(' ') || 'nothing seen'}`);
  const L = wheel._layout(); I.feed('move', L.cx - 40, L.cy); run(DT * 2); const byMouse = lit(); I.feed('move', L.cx + 2, L.cy + 1); run(DT * 2);
  check('the mouse lights the entry that lies its way from the middle, and none from the middle itself', byMouse === 3 && lit() === 3, `${byMouse} ${lit()}`);
  const t0 = g.time; moves.length = 0; I.press('KeyD'); run(.25); I.release('KeyD');
  check('the game goes on under it: its clock runs, nothing is paused, the moves are the player\'s', wheel.open && g.time - t0 > .24 && !g.paused && g.timeScale === 1 && moves.length >= 29 && moves.every(m => m === 1), `${(g.time - t0).toFixed(2)} s, ${moves.length} steps`);
  seen.length = 0; I.release('Pad12'); run(DT * 3);
  check('letting go picks the one lit, once, and closes it', !wheel.open && same(picks, [3]) && same(seen, ['got away']), `${picks.join(' ')} | ${seen.join(' ')}`);
  cur = -1; picks.length = 0; seen.length = 0; I.press('Pad12'); run(.3); const none = lit(); I.release('Pad12'); run(DT * 3);
  check('with no entry lit it picks nothing', none === -1 && !wheel.open && picks.length === 0 && same(seen, ['slot1']), seen.join(' '));
  I.press('Pad12'); run(.3); wheel.hide(); run(.3); const stays = !wheel.open; I.release('Pad12'); run(DT * 2); I.press('Pad12'); run(.3); const again = wheel.open; wheel.hide(); I.release('Pad12'); run(DT * 2);
  check('hidden from code while its action is held, it waits for the next press', stays && again);
  picks.length = 0; seen.length = 0; wheel.show(1); run(.2); const shown = wheel.open && lit() === 1; const q = wheel.entryAt(0); I.feed('down', q[0], q[1], { touch: true }); run(DT); I.feed('up', q[0], q[1], { touch: true }); run(DT * 3);
  check('show(i) opens it from code, and a tap on an entry picks it', shown && !wheel.open && same(picks, [0]) && same(seen, ['got sword']), `${picks.join(' ')} | ${seen.join(' ')}`);
  wheel.show(); run(.1); I.feed('down', 3, 3, { touch: true }); run(DT); I.feed('up', 3, 3, { touch: true }); run(DT * 3);
  check('shown from code, a tap beside its entries closes it with no pick', !wheel.open && picks.length === 1);
  const off = wheel.entryAt(2); wheel.show(); run(.1); I.feed('down', off[0], off[1], { touch: true }); run(DT); I.feed('up', off[0], off[1], { touch: true }); run(DT * 3);
  check('a tap on a disabled entry picks nothing', picks.length === 1);
  // reach: how far it reaches from its middle, to stand it beside something (a game's touch buttons)
  { const mid = [0, 1, 2].map(i => wheel.entryAt(i)), cx = Math.round(mid.reduce((a, q) => a + q[0], 0) / 3), far = Math.max(...mid.map(q => Math.abs(q[0] - cx))), R = wheel.reach;
    wheel.x = 200 - R; const moved = [0, 1, 2].map(i => wheel.entryAt(i)), right = Math.max(...moved.map(q => q[0]));
    check('reach: from its middle past its entries, so a wheel set at left - reach stands clear of what begins at left', R > far && right < 200 && right > 200 - 2 * R, `reach ${R}, its entries end at ${right} of 200`);
    wheel.x = 'center'; }
  wheel.hide(); wheel.after = 0; I.press('Pad12'); run(DT * 2); const atOnce = wheel.open; wheel.hide(); I.release('Pad12'); run(DT * 2); wheel.after = .25;
  check('after: 0 opens it on the press', atOnce);
  // prev and next: actions that step round it (the mouse's wheel, bound to them)
  const g2 = play(E, { ...E.Input.slots(E.Input.THIRDPERSON), wheelPrev: ['WheelUp'], wheelNext: ['WheelDown'] }), w2 = new E.Wheel(g2, items, { hold: 'slot1', prev: 'wheelPrev', next: 'wheelNext', current: () => 0, sound: false });
  g2.start({ update() { w2.update(); }, draw(r) { w2.draw(r); } }); g2.input.press('Pad12'); g2.advance(.3);
  const step = a => { g2.input.tap(a); g2.advance(DT * 3); return w2.i; };
  const n1 = step('wheelNext'), n2 = step('wheelNext'), n3 = step('wheelNext'), p1 = step('wheelPrev');
  check('prev and next step round it, past a disabled entry', n1 === 1 && n2 === 3 && n3 === 0 && p1 === 3, [n1, n2, n3, p1].join(' '));
  g2.advance(DT, { draw: true });
  check('it draws with no error, and nothing was warned of', (g2.errors || []).length === 0 && (g.errors || []).length === 0, (g2.errors || []).map(e => e.message).join(' | '));
  let threw = ''; try { new E.Wheel(g, []).update(); } catch (e) { threw = e.message; }
  check('a wheel with no entries does nothing', threw === '');
}

// ---------------------------------------------------------------------------------------------------------------
// 6. the agent edition
// ---------------------------------------------------------------------------------------------------------------
{
  const P = A.Input.slots(A.Input.PLATFORMER), g = play(A, P), I = g.input, menu = new A.Menu(g, ['A', 'B', 'C'], { sound: false });
  check('the agent edition has the layout', same(P.slot2, ['Digit2', 'Pad15']) && same(P.up, ['KeyW', 'ArrowUp']) && P.dpad === 'slots' && I.dpadSlots === true);
  I.press('Pad13'); g.advance(DT); const walked = Math.hypot(...I.move()) > 0, slot = I.pressed('slot3'); menu.update(); const i = menu.i; I.release('Pad13'); g.advance(DT * 2);
  check('its d-pad readies, walks nobody and still moves a menu\'s cursor', !walked && slot && i === 1, `${walked} ${slot} ${i}`);
  const g0 = play(A, A.Input.PLATFORMER); g0.input.press('Pad13'); g0.advance(DT);
  check('and by default it walks, as before', g0.input.dpadSlots === false && same(g0.input.move(), [0, 1]) && !g0.input.dpad('down') && g0.input.nav('down') === g0.input.repeat('down'));
  let said = ''; try { new A.Wheel(g, []); } catch (e) { said = e.message; }
  check('E.Wheel is the full engine\'s, and says so', /only in the full engine/.test(said), said);
}

check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} problem${problems.length > 1 ? 's' : ''}:\n  ` + problems.join('\n  ') + '\n' : '\nall the slots and wheel checks pass\n');
process.exit(problems.length ? 1 : 0);
