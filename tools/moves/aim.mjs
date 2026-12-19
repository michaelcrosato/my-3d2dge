// Where the player aims (engine/my-3d2dge.js: game.aimAngle, section 10; docs/CONTROLS.md, The right stick, one order;
// docs/HANDOFF-MOVES.md, F4). Each case scripted with no browser.
//   1. the right stick aims while it is pushed, through the view: right on the stick is right on the screen, up is up the
//      screen, in a view from above and in a turned one; let go, nothing aims (null: the game's own facing stands)
//   2. the mouse aims where it aimed last: from the body to the point under the pointer; a pointer on the body itself
//      (nearer than `dead`) is no aim; with `since`, a mouse that has neither moved since then nor has a button down
//      is no aim; with the keys or a touch the last to aim, nothing aims
//   3. the stick over the mouse: a push of it takes the aim, and the mouse has it back when it is used again
// The pad is one of the test's own, read by the engine as a controller is; the pointer's ground point is given to the game
// in place of its own reading of the canvas, which a headless game has none of.
// Usage: node tools/moves/aim.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const pad = { index: 0, id: 'test pad', connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ pressed: false, value: 0 })) };
const E = load('full', { modules: [], console: quiet, globals: { navigator: { getGamepads: () => [pad], userAgent: 'node' } } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, deg = a => a === null ? 'none' : Math.round(a * 180 / Math.PI), near = (a, b) => a !== null && Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < .02;
const game = new E.Game({ headless: true, input: E.Input.THIRDPERSON, view: 'topdown' }); game.start({ update() {}, draw() {} });
const B = { x: 100, y: 100 }, stick = (x, y) => { pad.axes[2] = x; pad.axes[3] = y; game.advance(DT * 2); return game.aimAngle(B); };

check('the engine reads the test\'s pad', (stick(0, 0), game.input.padIndex === 0), String(game.input.padIndex));
// 1. the stick
check('with nothing pushed nothing aims', stick(0, 0) === null);
const r = stick(1, 0), u = stick(0, -1), d = stick(.7, .7);
check('from above, the stick right aims east, up north, down and right south-east', near(r, 0) && near(u, -Math.PI / 2) && near(d, Math.PI / 4), [r, u, d].map(deg).join(' '));
check('a push inside the dead zone is no aim', stick(.1, 0) === null);
game.rotateView(90); const rt = stick(1, 0), gt = game.view.screenDirToGround(1, 0); game.rotateView(-90);
check('through the view: turned a quarter, right on the stick is the ground under the screen\'s right, no longer east', near(rt, Math.atan2(gt[1], gt[0])) && !near(rt, 0), deg(rt));
game.setView('iso'); const ri = stick(1, 0), gi = game.view.screenDirToGround(1, 0); game.setView('topdown');
check('in the iso view it is the ground direction under the screen\'s right', near(ri, Math.atan2(gi[1], gi[0])) && !near(ri, 0), deg(ri));
check('let go, nothing aims again', stick(0, 0) === null);
// 2. the mouse
game.mouseGround = () => [160, 100]; game.input.aimSource = 'mouse';
check('the mouse aims from the body to the point under it', near(game.aimAngle(B), 0), deg(game.aimAngle(B)));
game.mouseGround = () => [100, 40]; check('wherever that is', near(game.aimAngle(B), -Math.PI / 2), deg(game.aimAngle(B)));
game.mouseGround = () => [101, 101]; check('a pointer on the body itself is no aim (dead: 3 units), unless the game says nearer', game.aimAngle(B) === null && near(game.aimAngle(B, { dead: 0 }), Math.PI / 4));
game.mouseGround = () => null; check('no pointer over the game, no aim', game.aimAngle(B) === null);
game.mouseGround = () => [160, 100]; const I = game.input, t0 = I.clock; game.advance(DT * 12);
check('since: a mouse lying where it lay before the aim began is no aim', I.mouse.t < I.clock && game.aimAngle(B, { since: I.clock }) === null && near(game.aimAngle(B, { since: t0 - 200 }), 0));
I.mouse.t = I.clock; check('moved since, it aims', near(game.aimAngle(B, { since: t0 }), 0));
game.advance(DT * 12); const later = I.clock; I.press('Mouse0'); check('and so does one with a button down, moved or not', near(game.aimAngle(B, { since: later }), 0)); I.release('Mouse0'); I.aimSource = 'mouse';
check('let go and unmoved, it is no aim again', game.aimAngle(B, { since: later }) === null);
game.mouseGround = () => [160, 100]; game.input.aimSource = 'move';
check('with the keys or a touch the last to aim, nothing aims', game.aimAngle(B) === null);
// 3. the stick over the mouse
game.input.aimSource = 'mouse'; const s = stick(0, 1);
check('a push of the stick takes the aim from the mouse', near(s, Math.PI / 2) && game.input.aimSource === 'pad', `${deg(s)} ${game.input.aimSource}`);
stick(0, 0); game.input.aimSource = 'mouse';
check('and the mouse has it back when it is used again', near(game.aimAngle(B), 0));
check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} problem${problems.length > 1 ? 's' : ''}:\n  ` + problems.join('\n  ') + '\n' : '\nall the aim\'s checks pass\n');
process.exit(problems.length ? 1 : 0);
