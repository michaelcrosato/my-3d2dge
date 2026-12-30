// The reticle and the touch-screen route to a star. A press lights the same path with every input.
import { game, check, done, player } from './lib.mjs';
const ids = ['ks_redhand', 'ks_stormwing', 'ks_giltedge'];
const open = async size => {
  const G = await game({ size, draw: 0 }), { X, h } = G, { UI } = X;
  player(G, h); h.pts = { skill: 0, passive: 30 }; UI.cardT = 0;
  const step = async (n = 1) => { if (n > 1) await G.step(n - 1); X.game.advance(1 / 120, { draw: true }); G.page.clock(1000 / 120); };
  return { G, X, UI, h, tree: UI.panels.tree.api, step };
};
for (const pad of [false, true]) {
  const { G, X, UI, h, tree, step } = await open([1280, 720]), v = tree.view, inputs = pad ? 'pad' : 'keyboard';
  const p = { id: 'test pad', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
  if (pad) G.page.window.navigator.getGamepads = () => [p];
  const press = async (k, n = 5) => {
    for (const on of [true, false]) {
      if (pad) { p.buttons[k] = { pressed: on, value: +on }; p.timestamp++; }
      else G.page.key(on ? 'keydown' : 'keyup', k);
      await step(on ? n : 5);
    }
  };
  await step(14); if (pad) for (const k of [9, 13, 13, 13, 0]) await press(k); else await press('KeyP');
  if (!check(UI.top()?.id === 'tree', inputs + ' reaches the constellation', UI.top()?.id)) continue;
  if (!pad) {
    await press('Tab'); const z = v.zt; await press('PageDown');
    check(v.sum && v.zt < z && !v.sumScroll, 'when the totals fit, the page keys still zoom');
    await press('PageUp'); await press('Tab');
  }
  await step(55);
  for (const id of ids) {
    const n = tree.N[id], path = tree.path(id), was = h.pts.passive;
    const pan = async (delta, lo, hi) => { if (Math.abs(delta) > 2) await press(delta > 0 ? hi : lo, Math.round(Math.abs(delta) * v.z * 120 / 250)); };
    await pan(n.x - v.cx, pad ? 14 : 'KeyA', pad ? 15 : 'KeyD'); await pan(n.y - v.cy, pad ? 12 : 'KeyW', pad ? 13 : 'KeyS');
    const lines = [], text = G.E.font.text;
    G.E.font.text = function (g, s) { lines.push(String(s)); return text.apply(this, arguments); };
    await step(); G.E.font.text = text;
    const confirm = X.game.input.label('confirm', pad ? 'gamepad' : 'mouse');
    check(v.hover === id && lines.some(q => q.includes(confirm) && q.includes('allocates')), inputs + ' shows the correct key for ' + n.name, [v.hover, v.cx, v.cy, confirm, lines.slice(-8)]);
    await press(pad ? 0 : 'Enter');
    check(h.pts.passive === was - path.length && h.tree.includes(id), inputs + ' buys only its chosen road', [id, v.hover, h.tree]);
    await press(pad ? 2 : 'Backspace');
    check(!h.tree.includes(id) && h.pts.passive === was - path.length + 1, inputs + ' can take the great star back', h.tree);
  }
  for (const n of Object.values(tree.N)) if (n.hands) tree.buy(n.id);
  await press(pad ? 3 : 'Tab');
  const zoom = v.zt, lit = h.tree.join();
  await press(pad ? 5 : 'PageDown'); const end = v.sumScroll;
  await press(pad ? 5 : 'PageDown');
  check(v.sum && end > 0 && v.sumScroll === end && v.zt === zoom, inputs + ' can reach the last total without zooming, and stays there', [end, v.sumScroll, v.zt]);
  await press(pad ? 4 : 'PageUp');
  check(!v.sumScroll && v.zt === zoom && h.tree.join() === lit, inputs + ' can return to the first line without changing the build');
  if (!pad) {
    const quick = async code => { G.page.key('keydown', code); G.page.key('keyup', code); await step(3); };
    await quick('PageDown'); const down = v.sumScroll; await quick('KeyQ'); const out = v.zt; await quick('KeyE');
    check(down === end && v.sumScroll === end && out < zoom && v.zt === zoom, 'quick Q and E presses still zoom after a quick page key');
    await quick('PageUp'); check(!v.sumScroll && v.zt === zoom, 'a quick Page Up reaches the top');
    await press('Tab'); await press('PageDown');
    check(!v.sum && v.zt < zoom, 'with the totals closed the page keys zoom again');
  }
}
for (const size of [[390, 844], [844, 390], [768, 1024]]) {
  const { G, X, UI, h, tree, step } = await open(size), v = tree.view, { screen } = X.game;
  X.CONTROL.touch = 'on'; X.game.input.lastDevice = 'touch'; await step(12);
  const mid = q => UI.panels.skills.api.pagePt(q.x + q.w / 2, q.y + q.h / 2);
  const finger = async ([clientX, clientY], move = 0) => {
    const p = { pointerType: 'touch', isPrimary: true, pointerId: 3, button: 0, clientX, clientY };
    screen.canvas.dispatchEvent(new G.page.window.Event('pointerdown', p)); await step(3);
    G.page.window.dispatchEvent(new G.page.window.Event('pointerup', { ...p, clientX: clientX + move })); await step(4);
  };
  const chip = UI.hot.find(q => q.label === 'POINTS'); if (chip) await finger(mid(chip));
  if (!check(UI.top()?.id === 'tree', size.join('x') + ' reaches the tree through the points chip', [chip?.x, UI.top()?.id, X.game.input.lastDevice])) continue;
  await step(50); const thumb = Math.ceil(44 * screen.dpr / screen.S), big = q => q && q.h >= thumb && q.w >= thumb;
  const button = name => UI.hot.find(q => q.label === name && q.drag);
  for (const id of ids) {
    const n = tree.N[id], path = tree.path(id), was = h.pts.passive;
    await finger(tree.pagePt(id));
    if (v.tlist) {
      const i = v.tlist.ids.indexOf(id), opts = UI.hot.filter(q => q.label === '' && q.drag);
      if (i >= 0 && big(opts[i])) await finger(mid(opts[i]));
    }
    const buy = button('ALLOCATE');
    if (!check(v.tsel === id && big(buy) && h.pts.passive === was, size.join('x') + ' shows ' + n.name + ' before spending', [v.tsel, v.tlist?.ids, n.sx, n.sy, buy?.h, thumb])) continue;
    await finger(mid(buy), 25); check(h.pts.passive === was, 'a slip on Allocate spends nothing');
    await finger(mid(buy)); const undo = button('TAKE BACK');
    check(h.tree.includes(id) && h.pts.passive === was - path.length && big(undo), 'a tap buys the road and offers it back', [id, h.tree, undo?.h]);
    if (undo) await finger(mid(undo));
    check(!h.tree.includes(id) && h.pts.passive === was - path.length + 1, 'a tap takes one star back', h.tree);
  }
  // Pan a short and a long description down to the last row of buttons. The whole card,
  // including the cost or refund instruction, must stay above the buttons on every screen.
  const stars = Object.values(tree.N), cases = ['incStorm', 'incVoid'].map(k => stars.find(n => n.vis && !n.hands && n.stats?.[k])).concat(ids.map(id => tree.N[id]));
  const box = G.E.ui.box, missed = [];
  for (const n of cases) {
    if (!n) { missed.push('star missing'); continue; }
    let card;
    G.E.ui.box = function (g, x, y, w, ht, o) { if (o?.bg?.[0] === '#1a1428') card = [x, y, w, ht]; return box.apply(this, arguments); };
    const y = X.game.H - thumb - 24;
    Object.assign(v, { tsel: n.id, tlist: null, go: null, anchor: null, cx: n.x, cy: n.y - (y - v.oy) / v.z });
    try { X.game.advance(0, { draw: true }); } finally { G.E.ui.box = box; }
    const close = button('CLOSE');
    if (!card || !close || Math.abs(n.sy - y) > 2 || card[1] < 0 || card[1] + card[3] >= close.y) missed.push([n.id, n.sy, y, card, close?.y]);
  }
  check(!missed.length, size.join('x') + ' can read every line over the controls after panning', missed);
}
done();
