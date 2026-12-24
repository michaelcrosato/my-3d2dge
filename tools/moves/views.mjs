// One scene in several views at once (engine/my-3d2dge.js: game.splitScreen's views, section 10j, and the view with
// the camera's zoom and turn on it, section 10; docs/HANDOFF-MOVES.md, B12: a move judged in all its views side by
// side). Each case scripted with no browser, on a headless game that draws (a stand-in renderer).
//   1. without views a split is as it was: no viewport has a view of its own, and each draws in the game's
//   2. with views each viewport has its own: the scene is drawn in it (r.view, game.view and game.baseView are the
//      viewport's while it is drawn), its camera centres its focus by it, and the game's own view is back after the frame
//      and between the steps; nothing that listens for a chosen view (game.onView) hears of it
//   3. the camera's zoom and turn are on every viewport's view, as on the game's
//   4. a hole in the list, or a list that is short, leaves that viewport the game's view
//   5. three in a grid leave a corner: it is painted dark, with nothing of an earlier frame in it, and no viewport is painted over
//   6. the pointer's ground (game.mouseGround) goes through the viewport it is over: its camera and its view
//   7. a draw that throws in a viewport leaves the game its own view; the split ended, one screen is as before
// Usage: node tools/moves/views.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load, ownViews } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const E = ownViews(load({ modules: [], console: quiet }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, IDS = ['iso', 'steep', 'topdown', 'low'], near = (a, b, e = 1.01) => Math.abs(a - b) <= e;
let seen = [], boom = -1;
const game = new E.Game({ headless: true, draw: true, view: 'iso' });
game.start({ update() {}, draw(r) { seen.push([r.viewport ? r.viewport.i : -1, r.view.id, game.view.id, game.baseView.id, r.view.scale, r.view.yawDeg]); if (r.viewport && r.viewport.i === boom) throw new Error('a draw that fails'); } });
const heard = []; game.onView(v => heard.push(v.id));
const frame = () => { seen = []; game.advance(DT * 2); return seen; };
const P = [200, 120, 0];

console.log('\n1. a split without views');
game.splitScreen(4); let f = frame();
check('four viewports, none with a view of its own', game.viewports.length === 4 && game.viewports.every(v => v.view === null));
check('each draws in the game\'s view', f.length === 4 && f.every(q => q[1] === 'iso' && q[2] === 'iso' && q[3] === 'iso'), f.map(q => q[1]).join(' '));

console.log('\n2. a view for each viewport');
game.splitScreen(4, { views: IDS }); for (const v of game.viewports) v.focus(...P); heard.length = 0; f = frame();
check('each viewport has the view the list gave it', game.viewports.every((v, i) => v.view === E.VIEWS[IDS[i]]), game.viewports.map(v => v.view && v.view.id).join(' '));
check('the scene is drawn once in each, in its own view: r.view, game.view and game.baseView say so there', f.length === 4 && f.every((q, i) => q[0] === i && q[1] === IDS[i] && q[2] === IDS[i] && q[3] === IDS[i]), f.map(q => q.slice(0, 4).join('/')).join(' '));
check('after the frame the game has its own view again', game.view.id === 'iso' && game.baseView.id === 'iso');
check('each camera centres its focus by its own view', game.viewports.every((v, i) => { const s = E.VIEWS[IDS[i]].p(...P); return near(v.cam.x + v.w / 2, s[0]) && near(v.cam.y + v.h / 2, s[1]); }),
  game.viewports.map((v, i) => { const s = E.VIEWS[IDS[i]].p(...P); return `${Math.round(v.cam.x + v.w / 2 - s[0])},${Math.round(v.cam.y + v.h / 2 - s[1])}`; }).join(' '));
check('nothing that listens for a chosen view hears of a frame', heard.length === 0, heard.join(' '));
let inStep = null; const sc = game.scene; sc.update = () => { inStep = game.view.id + '/' + game.baseView.id; }; game.advance(DT);
check('a step is in the game\'s own view: the moves go by it', inStep === 'iso/iso', String(inStep)); sc.update = () => {};
game.setView('topdown'); f = frame();
check('another view chosen for the game changes no viewport\'s', game.view.id === 'topdown' && f.every((q, i) => q[1] === IDS[i]) && heard.join() === 'topdown', f.map(q => q[1]).join(' ') + ' | ' + heard.join());
game.setView('iso');

console.log('\n3. the camera\'s zoom and turn');
game.setZoom(2); f = frame();
check('a zoom is on every viewport\'s view', f.every((q, i) => near(q[4], E.VIEWS[IDS[i]].scale * 2, 1e-9)), f.map(q => q[4]).join(' '));
game.rotateView(90); f = frame();
check('and a turn, on those that turn', f.every((q, i) => near(q[5], E.VIEWS[IDS[i]].yawDeg + (E.VIEWS[IDS[i]].pitchDeg < 5 ? 0 : 90), 1e-9)), f.map(q => q[5]).join(' '));
game.resetCamera(); game.setZoom(1); f = frame();
check('reset, they are the views themselves again', f.every((q, i) => near(q[4], E.VIEWS[IDS[i]].scale, 1e-9) && near(q[5], E.VIEWS[IDS[i]].yawDeg, 1e-9)));

console.log('\n4. a hole in the list');
game.splitScreen(3, { views: ['topdown', null] }); f = frame();
check('a viewport the list gives none draws in the game\'s', f.length === 3 && f[0][1] === 'topdown' && f[1][1] === 'iso' && f[2][1] === 'iso' && game.viewports[1].view === null, f.map(q => q[1]).join(' '));
game.splitScreen(2, { views: [new E.View('mine', 'Mine', 30, 60, 1), 'side'] }); f = frame();
check('a view of the game\'s own making is taken as an id is', f.length === 2 && f[0][1] === 'mine' && f[1][1] === 'side', f.map(q => q[1]).join(' '));
game.splitScreen(2); f = frame();
check('asked again with no list, the split has the game\'s view in each', f.every(q => q[1] === 'iso') && game.viewports.every(v => v.view === null));

console.log('\n5. the corner three leave');
const drawn = (n, layout) => { game.splitScreen(n, { layout }); const R = [], rect = E.px.rect; E.px.rect = function (g, x, y, w, h) { R.push([x, y, x + w, y + h]); return rect.apply(this, arguments); }; try { game.advance(DT * 2); } finally { E.px.rect = rect; } return R; };
const spare = q => { const [, b, c] = game.viewports; return q[0] <= b.x && q[1] <= c.y && q[2] >= b.x + b.w && q[3] >= c.y + c.h; };
check('three in a grid: their last corner is painted, to the screen\'s edges, so nothing of an earlier frame stays there', drawn(3, 'grid').some(spare) && game.viewports[2].x === 0 && game.viewports[2].y > 0, game.viewports.map(v => [v.x, v.y, v.w, v.h].join(',')).join(' | '));
const over3 = (n, layout) => { const R = drawn(n, layout); return R.filter(q => game.viewports.some(v => q[0] < v.x + v.w && q[2] > v.x && q[1] < v.y + v.h && q[3] > v.y)).length; };
check('and nothing is painted over a viewport: three in a grid, in columns, in rows, two, four', [[3, 'grid'], [3, 'columns'], [3, 'rows'], [2, 'auto'], [4, 'grid']].every(q => over3(...q) === 0));

console.log('\n6. the pointer\'s ground');
game.splitScreen(4, { views: IDS }); for (const v of game.viewports) v.focus(...P); frame();
const S = game.screen, over = (v, dx = 0, dy = 0) => { game.input.mouseScreen = () => [v.x + v.w / 2 + dx + S.ix, v.y + v.h / 2 + dy + S.iy]; return game.mouseGround(); };
const mids = game.viewports.map(v => over(v));
check('over the middle of each viewport it is that one\'s focus on the ground, through its own view', mids.every((g, i) => !game.viewports[i].view.inv ? g === null : !!g && near(g[0], P[0], 1.6) && near(g[1], P[1], 1.6)), mids.map(g => g ? g.map(n => Math.round(n)).join(',') : 'none').join(' '));
const offs = game.viewports.map(v => over(v, 20, 0)), want = game.viewports.map(v => v.view.inv ? v.view.toGround(20, 0) : null);
check('and twenty pixels to the right, the ground that view has there', offs.every((g, i) => !want[i] ? g === null : near(g[0] - mids[i][0], want[i][0], .01) && near(g[1] - mids[i][1], want[i][1], .01)), offs.map((g, i) => g ? (g[0] - mids[i][0]).toFixed(1) + ',' + (g[1] - mids[i][1]).toFixed(1) : 'none').join(' '));
game.input.mouseScreen = () => [S.W + 40 + S.ix, 5 + S.iy];
check('over no viewport there is none', game.mouseGround() === null);
check('asking leaves the game its own view', game.view.id === 'iso' && game.baseView.id === 'iso');
game.input.mouseScreen = () => null; check('no pointer, no ground', game.mouseGround() === null);

console.log('\n7. a draw that fails, and the split ended');
boom = 2; const e0 = game.errors.length; f = frame(); boom = -1;
check('a draw that throws in a viewport leaves the game its own view, and the renderer in no viewport', game.view.id === 'iso' && game.baseView.id === 'iso' && game.errors.length > e0 && game.r.viewport === null, `${game.view.id}, ${game.errors.length - e0} error`);
check('the engine said so, once', warns.length === 1 && /a draw that fails/.test(warns[0])); warns.length = 0;
game.errors.length = e0; game.splitScreen(0); f = frame();
check('the split ended, one screen draws in the game\'s view', f.length === 1 && f[0][0] === -1 && f[0][1] === 'iso' && game.viewports.length === 0);
game.input.mouseScreen = () => [10, 10]; const one = game.mouseGround(), own = game.view.toGround(10, 10);
check('and the pointer\'s ground is the one screen\'s, as before', !!one && near(one[0], own[0], 1e-9) && near(one[1], own[1], 1e-9));
check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} problem${problems.length > 1 ? 's' : ''}:\n  ` + problems.join('\n  ') + '\n' : '\nall the views\' checks pass\n');
process.exit(problems.length ? 1 : 0);
