// A headless test of the clips example: the engine, the clip player, the set and game.js run in Node with no screen,
// driven by fixed steps (game.advance) and scripted input (input.tap, input.hold), and read through
// game.debug.snapshot(): which clip is on the body, how far into it, where the body is. Run it: node clips/test.mjs
// (exit code 1 on a failure). A game that plays clips can be tested the same way: no browser is needed to know that a
// clip played, ended, held, let go or carried the body.
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const ctx = { console };
vm.createContext(ctx); ctx.window = ctx;   // (the player and the set files put Mocap and MOCAP on window)
const run = f => vm.runInContext(readFileSync(new URL(f, import.meta.url), 'utf8'), ctx, { filename: f });
run('../my-3d2dge.js');
// the game's words: its page's game-lines block (in Node there is no page to read it from), before the game runs
const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8'), block = /<script type="application\/json" id="game-lines">([\s\S]*?)<\/script>/.exec(page);
ctx.My3D2dge.lang.load({ lines: block ? JSON.parse(block[1]) : undefined, lang: process.env.LANG_TEST || undefined });   // (LANG_TEST=en-XA node clips/test.mjs: a test language)
for (const f of ['../src/mocap/readable.js', '../src/mocap/mocap.js', './moves.js', './game.js']) run(f);   // the page's scripts, in its order
const E = ctx.My3D2dge, game = E.current, I = game.input, snap = () => game.debug.snapshot();
let failed = 0;
const check = (what, ok, detail = JSON.stringify(snap())) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok ? '' : ': ' + detail)); if (!ok) failed++; };

game.advance(.5);
check('it starts with no clip: the figure\'s own animation', snap().scene === 'play' && snap().clip === null);
const tall = snap().head, stands = () => Math.abs(snap().head - tall) <= 1;   // (its own animation breathes: the head is within a unit of where it stood)

// a gesture: plays once and lets go
I.tap('cheer'); game.advance(.3);
check('cheer plays Victory, faded in', snap().clip === 'Victory' && snap().playing && snap().weight === 1);
game.advance(.5);
check('its jump lifts the head', snap().head > tall + 4);
game.advance(1.5);
check('at its end it lets go by itself', snap().clip === null && stands());

// until: 'move': walking off lets go early
I.tap('cheer'); game.advance(.3); I.hold('right'); game.advance(.5);
check('walking off mid-cheer lets go (until: \'move\')', snap().clip === null);
I.hold('right', false); game.advance(.5);

// mask: 'upper': the legs keep walking under the reach, and its cue takes the gem beside the table (at 184, 56: the
// body starts below and left of it, and right on the screen is up and to the right across this view's floor)
game.debug.teleport(154, 86, 0); game.advance(.2);
const x0 = snap().hero[0];
I.hold('right'); game.advance(.2); I.tap('take'); game.advance(.3);
check('take plays PickUp_Table while the body walks on', snap().clip === 'PickUp_Table' && snap().hero[0] > x0 + 10);
check('the gem is not taken before the reach\'s moment', snap().gems === 0);
game.advance(.4); I.hold('right', false); game.advance(.6);
check('the cue takes the gem beside the table', snap().gems === 1 && snap().clip === null);

// hold: a fall stays down; the next play gets up
game.debug.teleport(80, 80, 0); game.advance(.2);
I.tap('fall'); game.advance(3.5);
check('fall plays Death01 and holds its last pose', snap().clip === 'Death01' && snap().playing && snap().head < tall * .4);
const at = snap().hero;
I.hold('right'); game.advance(.1);
check('a key while down gets up: LayToIdle crosses over', snap().clip === 'LayToIdle');
game.advance(.9);
check('the body stays where it lies while it gets up', snap().hero[0] === at[0] && snap().hero[1] === at[1]);
I.hold('right', false); game.advance(1.2);
check('and stands again on its own animation', snap().clip === null && stands());

// a clip that travels: the roll carries the body along its facing, and the walls stop it
game.debug.teleport(40, 88, 0); game.advance(.2);
I.tap('roll'); game.advance(.3);
check('roll plays Roll_RM', snap().clip === 'Roll_RM');
game.advance(1.6);
check('the roll carried the body forward, the way it faces', snap().hero[0] > 40 + 50 && Math.abs(snap().hero[1] - 88) < 1 && snap().clip === null);
game.debug.teleport(40, 88, Math.PI); game.advance(.2);
I.tap('roll'); game.advance(1.9);
check('a roll into a wall stops at the wall', snap().hero[0] >= 16 + 5 - .5 && snap().hero[0] < 40);

// a loop, until the body walks
game.debug.teleport(80, 80, 0); game.advance(3.6);
check('standing a while plays the waiting loop', snap().clip === 'Idle_FoldArms_Loop' && snap().playing);
game.advance(4);
check('a loop runs on', snap().clip === 'Idle_FoldArms_Loop' && snap().weight === 1);
I.hold('down'); game.advance(.6); I.hold('down', false);
check('walking lets go of it', snap().clip === null);
check('no errors', !game.errors.length, game.errors.map(e => e.message).join(' | '));

console.log(failed ? `${failed} check(s) failed` : 'all checks passed');
process.exit(failed ? 1 : 0);
