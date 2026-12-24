// A tile map from the side (engine section 13g): the world cut open where the player stands. Each case on a headless game that draws, with a stand-in renderer.
//   1. the line: at the camera's focus, or where map.cutAt says (a y, a function of r); none in another view, nor for a side-scroller's own levels
//   2. what is drawn: no wall on the line's near side; behind it, in each column, the nearest wall and what rises over it; scenery near before the line seen through, farther off gone; a body before it stays, but not
//      one with a wall between; what stands on the line and behind it as ever
//   3. the earth: under the line from edge to edge; its pictures kept while he goes along the line, others as he comes to the next row (what they show: tools/views-test.mjs)
//   4. marks on the ground cover what they cover of the line; r.shows; r.depthMark
//   5. the mouse is on the line; the camera leaves the ground three tenths up; the stick up is into the picture, and back again (groundDirToScreen)
//   6. a split screen: each viewport cut at its own
// Usage: node tools/moves/from-side.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) }, E = load({ modules: [], console: quiet });
const bad = [], check = (name, ok, saw = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${saw !== '' ? ': ' + saw : ''}`); if (!ok) bad.push(name); }, DT = 1 / 60, T = 16;
/* rows 0 to 9: a wall all along the north; a low one and a tall one behind the line's row (5); a wall before it at the west, floor before it at the east; a hole and water in the line's row */
const ROWS = ['################', '#..............#', '#..TT..........#', '#..LL....L.....#', '#..............#', '#......oo~~....#', '#..............#', '#####..........#', '#..............#', '################'];
const map = () => new E.TileMap({ rows: ROWS, legend: { '#': 1, T: 2, L: 3, '~': { floor: 'water', block: true, depth: 20 }, o: { floor: 'pit', block: true } }, types: { 1: { h: 30, cut: true }, 2: { h: 48 }, 3: { h: 14 } }, floorTex: (x, y, tag) => tag === 'pit' ? null : tag === 'water' ? [40, 80, 200] : [90, 140, 60] });
let M = map(), add = () => {}, saw = null; const game = new E.Game({ headless: true, draw: true, view: 'side' });
game.start({ update() {}, draw(r) { if (M) { M.drawFloor(r); M.queueWalls(r); } add(r); const f = r._flush; if (saw) r._flush = function () { r._flush = f; saw.all = r._items.slice(); f.call(r); saw.kept = r._items.slice(); }; } });
const Y = 5.5 * T, frame = (y = Y, x = 8 * T) => { game.focus(x, y, 16); game.cam.snap = true; saw = { all: [], kept: [] }; game.advance(DT, { draw: true }); return saw; };
const walls = S => S.kept.filter(i => i.occ).map(i => [Math.floor(i.x / T), Math.floor(i.y / T)]);

console.log('\n1. the line');
frame(); check('from the side the frame is cut at the camera\'s focus', game.r.cut === Y, game.r.cut);
M.cutAt = 40; frame(); const at = game.r.cut; M.cutAt = r => r.game.cam.ty + 3; frame(); check('map.cutAt says another, a y or a function', at === 40 && game.r.cut === Y + 3, at + ', ' + game.r.cut); M.cutAt = undefined;
game.setView('iso'); frame(); const iso = game.r.cut, shownIso = game.r.shows(8, 8); game.setView('side'); check('no other view has a line, and all shows there', iso === null && shownIso === true);
{ const keep = M; M = null; const L = new E.PlatformMap({ rows: ['    ', '####'], legend: { '#': 1 }, types: { 1: { style: 'brick', side: '#8a5a32' } } }); add = r => L.draw(r); frame(); check('nor has a side-scroller\'s own level', game.r.cut === null && !game.errors.length); add = () => {}; M = keep; }

console.log('\n2. what is drawn');
{
  const W = walls(frame()), near = W.filter(w => w[1] >= 5), col = cx => W.filter(w => w[0] === cx).map(w => w[1]).sort((a, b) => b - a).join();
  check('no wall on the line\'s near side, nor in its own row (that one is cut through)', W.length > 10 && !near.length, near.join(' '));
  check('behind it each column shows its nearest wall and what rises over that: the low one and the tall one behind it, not the north wall behind both', col(3) === '3,2', col(3)); check('the low one alone, and the north wall over it', col(9) === '3,0', col(9)); check('the north wall where nothing is before it', col(12) === '0', col(12));
  const put = [['behind', 12 * T, 3 * T], ['on the line', 12 * T, Y], ['near before', 12 * T, Y + 14], ['far before', 12 * T, Y + 40]]; const alphas = {}; add = r => { for (const [, x, y] of put) r.queue(x, y, 0, g => { alphas[y] = g.globalAlpha; }, { gives: true, top: 30 }); for (const [n, x, y] of put) r.actor(x + 30, y, 0, () => {}, { outline: false, rim: false }); r.actor(2 * T, 8.5 * T, 0, () => {}, { outline: false, rim: false }); };
  const S = frame(), prop = y => S.kept.filter(i => !i.actor && !i.occ && Math.abs(i.x - 12 * T) < .1 && Math.abs(i.y - y) < .1), body = (x, y) => S.kept.some(i => i.actor && Math.abs(i.x - x) < .1 && Math.abs(i.y - y) < .1);
  check('scenery behind the line and on it stands', prop(3 * T).length > 0 && prop(Y).length > 0); check('just before it, it is seen through', prop(Y + 14).length === 1 && alphas[Y + 14] === .4 && alphas[3 * T] === 1, alphas[Y + 14]); check('farther before it, it is gone', prop(Y + 40).length === 0);
  check('a body stays, behind the line, on it and before it', put.every(([, x, y]) => body(x + 30, y))); check('but not one before the line with a wall between', !body(2 * T, 8.5 * T)); add = () => {};
}

console.log('\n3. the earth');
{
  const r = game.r; let got = []; add = () => { const c = r.ctx; c.drawImage = (cv, x, y) => { if (cv.height > 80 && cv.width > 60) got.push({ cv, x, y, w: cv.width, h: cv.height }); }; };
  frame(); const gy = Math.round(r.w(0, Y, 0)[1]), big = got.slice().sort((a, b) => a.x - b.x), kept = new Set(big.map(q => q.cv));
  check('it goes from edge to edge of the screen', big.length > 1 && big[0].x <= 0 && big[big.length - 1].x + big[big.length - 1].w >= game.W && big.every((q, i) => !i || q.x === big[i - 1].x + big[i - 1].w), big.map(q => q.x + '+' + q.w).join(' ')); check('and down past its foot', big.length > 0 && big.every(q => q.y + q.h >= game.H), `the ground at ${gy} of ${game.H}`);
  got = []; frame(Y + 3); check('the pictures are kept while he is in the row', got.length > 1 && got.every(q => kept.has(q.cv)), got.length); got = []; frame(Y + T); check('and others are made in the next', got.length > 1 && got.every(q => !kept.has(q.cv)), got.length); add = () => {};
}   // (what they show: tools/views-test.mjs, in a browser)

console.log('\n4. on the ground, and who is where');
{
  const r = game.r, rect = E.px.rect; let R = []; const rec = f => { R = []; const was = E.px.rect; add = q => { f(q); }; E.px.rect = (g, x, y, w, h, c) => { if (/^#0[a-c]1[0-9]00$/.test(c)) R.push([x + r.ix, y, w, h, c]); return was(g, x, y, w, h, c); }; try { frame(); } finally { E.px.rect = was; add = () => {}; } return R; }, k = game.view.ax, X = 8 * T;
  const D = rec(q => q.decal(() => q.groundDisc(X, Y + 12, 20, '#0a1100', .6))), wide = D.find(q => q[3] === 3), faint = D.find(q => q[3] === 1); check('a disc is as wide as what it covers of the line, and faint over its whole width', !!wide && Math.abs(wide[2] / k - 32) < 1.5 && !!faint && Math.abs(faint[2] / k - 40) < 1.5, `${wide && (wide[2] / k).toFixed(1)} of ${faint && (faint[2] / k).toFixed(1)}`);
  const far = rec(q => q.decal(() => q.groundDisc(X, Y + 30, 20, '#0a1100', .6))); check('one that does not reach the line is faint alone', far.length === 1 && far[0][3] === 1, far.length);
  const A = rec(q => q.decal(() => q.groundArc(X, Y, 10, 24, -.5, .5, '#0b1200', .6))).filter(q => q[3] === 3); check('an arc that looks along the line covers it from its near edge to its far one', A.length === 1 && Math.abs((A[0][0] / k) - X - 10) < 1.5 && Math.abs(A[0][2] / k - 14) < 2, A.map(q => [(q[0] / k - X).toFixed(1), (q[2] / k).toFixed(1)].join('+')).join(' '));
  frame(); check('r.shows: what stands in the open does, what has a wall before it does not, whichever way', r.shows(12 * T, 2 * T) && r.shows(12 * T, 8 * T) && !r.shows(3.5 * T, 1.5 * T) && !r.shows(2 * T, 8.5 * T)); check('a tall one behind a low wall does', r.shows(9.5 * T, 2.5 * T, 0, 40) && !r.shows(9.5 * T, 2.5 * T, 0, 12)); check('asked for another line (a viewport\'s own), it answers for that one', r.shows(3.5 * T, 1.5 * T, 0, 16, 1.5 * T) && !r.shows(3.5 * T, 1.5 * T) && !r.shows(12 * T, 8 * T, 0, 16, .5 * T));
  const arrows = d => { let n = 0, tip = null; const was = E.px.rect; add = q => { q.depthMark(X, Y + d, 0, '#0c1300'); }; E.px.rect = (g, x, y, w, h, c) => { if (c === '#0c1300') { n++; if (!tip || w === 1) tip = tip === null ? y : Math.min(tip, y); } return was(g, x, y, w, h, c); }; try { frame(); } finally { E.px.rect = was; add = () => {}; } return n / 8; };
  check('r.depthMark: none on the line, one arrow a little off it, more farther off, three at most', arrows(4) === 0 && arrows(-20) === 1 && arrows(30) === 1 && arrows(-50) === 2 && arrows(-400) === 3, [4, -20, 30, -50, -400].map(arrows).join(' '));
}

console.log('\n5. the mouse, the camera, the stick');
{
  frame(); const I = game.input, ms = I.mouseScreen; I.mouseScreen = () => [game.view.ax * 100, -30]; const g = game.mouseGround(); I.mouseScreen = ms; check('the mouse is on the line, where it is across', !!g && Math.abs(g[0] - 100) < 1e-6 && g[1] === Y, String(g));
  game.cam.bounds = (v, tall) => M.bounds(v, tall); frame(); const gy = game.r.w(0, Y, 0)[1] / game.H; check('the camera leaves the ground three tenths of the screen under it', Math.abs(gy - .7) < .03, gy.toFixed(2)); game.cam.bounds = null;
  const v = game.view; check('a push goes over the ground and back: up is into the picture', [[1, 0], [0, -1], [-.6, .8]].every(d => { const q = v.screenDirToGround(...v.groundDirToScreen(...d)); return Math.hypot(q[0] - d[0], q[1] - d[1]) < 1e-9; }) && v.screenDirToGround(0, -1)[1] === -1);
}

console.log('\n6. a split screen');
{
  const at = []; add = r => { if (r.viewport) at[r.viewport.i] = r.cut; }; game.splitScreen(2); game.viewports[0].focus(5 * T, 4.5 * T, 16); game.viewports[1].focus(5 * T, 6.5 * T, 16); game.advance(DT, { draw: true }); check('each viewport is cut where its own camera looks', at[0] === 4.5 * T && at[1] === 6.5 * T, at.join(', ')); game.splitScreen(0); add = () => {};
}
check('nothing went wrong, nothing to warn of', !game.errors.length && !warns.length, game.errors.map(e => e.message).concat(warns).slice(0, 3).join(' | '));
console.log(bad.length ? `\n${bad.length} FAILED` : '\nall passed'); process.exit(bad.length ? 1 : 0);
