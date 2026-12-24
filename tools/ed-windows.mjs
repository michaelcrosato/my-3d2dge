// A hand for Emberdeep's windows. They are pictures (60-ui-core.js, 60a-rows.js), so a suite reaches them as a player does: by where things are drawn. Every place that acts is in
// UI.hot with its name, and these press in the middle of it with the page's own mouse or finger, type on its keyboard, and read what a row says.
//   import { windows, settled } from './ed-windows.mjs';
//   const W = windows(page);                     // { touch: true }: a finger's taps
//   await W.press('SETTINGS');                   the place drawn last of that name (it waits for it to be there)
//   await W.open('tools/cheats');                Settings on that page, from wherever the game is; W.shut() every window shut
//   await W.row('Restore life & resources');     a row of the page (or one of the things side by side in one) brought into view and pressed
//   await W.flip('Invulnerable', true);          pressed where it is not so already          await W.pick('Rank', 'Rare');     a choice pressed, or taken from its list
//   await W.type('Depth', 7);                    the number typed over the row's             await W.clear('Interact');        the second action on a row: its default, no key
//   await W.value('Mute'), W.off('Spawn it'), W.rows(), W.page(), W.say(), W.focus()        what the window says
//   await W.begin('Codex');                      the title's NEW GAME, that hero's card, and BEGIN (CONTINUE where he has a game; over: true, START OVER twice)
//   await settled(page);                         a press has been taken and what it did is drawn, however slow the machine
// Names are the words on the screen. A name that is not there within 8 seconds is an error that lists what is.

/** in the page: the middle of the place drawn last of that name, in CSS pixels, or null */
const spotOf = label => { const { game, UI } = window.__ed, sc = game.screen, h = UI.hot.filter(q => q.label === label && (q.click || q.drag)).pop(); if (!h) return null; const rc = sc.canvas.getBoundingClientRect(); return [rc.left + ((h.x + h.w / 2) * sc.S + sc.OX - Math.round(sc.fx * sc.S)) / sc.dpr, rc.top + ((h.y + h.h / 2) * sc.S + sc.OY - Math.round(sc.fy * sc.S)) / sc.dpr]; };
/** in the page: the row that has that name, or the thing side by side with others that has it, in focus and in view */
const showRow = name => { const A = window.__ed.UI.panels.settings.api, R = A.MENU.R, L = A.rows(); for (const r of L) { const i = r.items ? r.items.findIndex(q => q.label === name) : -1; if (r.label === name || r.id === name || i >= 0) { if (r.kind === 'info' || r.kind === 'note' || r.kind === 'head') return r; A.MENU.nav = false; R.go(r.id, Math.max(0, i)); return r; } } return null; };

/** ms on the clock and n frames drawn, whichever takes longer: a machine with other suites on it can draw a frame slower than any fixed wait, and a press is taken in the step after it */
export const settled = (page, ms = 120, n = 5) => Promise.all([page.waitForTimeout(ms), page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n)]);

export function windows(page, { touch = false } = {}) {
  const api = (fn, arg) => page.evaluate(`(${fn})(window.__ed.UI.panels.settings.api, ${JSON.stringify(arg)})`), wait = ms => settled(page, ms);
  const W = {
    async spot(label) {
      if (!await page.waitForFunction(l => window.__ed.UI.hot.some(q => q.label === l && (q.click || q.drag)), label, { timeout: 8000 }).then(() => true, () => false)) throw new Error('nothing drawn is called "' + label + '": ' + await page.evaluate(() => [...new Set(window.__ed.UI.hot.map(q => q.label).filter(Boolean))].join(', ')));
      return page.evaluate(spotOf, label);
    },
    async press(label) { await wait(80); const [x, y] = await W.spot(label); if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); await wait(120); },
    async open(name) { await page.evaluate(n => { const X = window.__ed; if (!X.UI.isOpen('settings')) X.UI.open('settings', { tab: n }); else X.UI.panels.settings.api.go(n); }, name); await wait(120); },
    async shut() { await page.evaluate(() => window.__ed.UI.closeAll()); await wait(120); },
    async show(name) { const r = await page.evaluate(showRow, name); if (!r) throw new Error('no row "' + name + '" on ' + await W.page() + ': ' + (await W.rows()).map(q => q.items ? q.items.map(i => i.label).join(' / ') : q.label).join(', ')); await wait(80); return r; },
    async row(name) { await W.show(name); await W.press(name); },
    async flip(name, on = true) { if (await W.value(name) !== on) await W.row(name); if (await W.value(name) !== on) throw new Error(name + ' did not turn ' + (on ? 'on' : 'off')); },
    /** the choice's own box where the choices stand side by side, else the list a press opens */
    async pick(name, word) { await W.show(name); if (await page.evaluate(l => window.__ed.UI.hot.some(q => q.label === l), name + ': ' + word)) { await W.press(name + ': ' + word); return; } await W.press(name); if (!await api('A => !!A.MENU.R.many')) throw new Error(name + ' opened no list'); await page.evaluate(w => { const M = window.__ed.UI.panels.settings.api.MENU.R.many.R; M.go(M.list.find(o => o.label === w).id); }, word); await wait(80); await W.press(word); },
    async type(name, v) { await W.show(name); await W.press(name + ' value'); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type(String(v)); await page.keyboard.press('Enter'); await wait(120); },
    async clear(name) { await W.show(name); await page.keyboard.press('Delete'); await wait(120); },
    async read(name) { const r = (await W.rows()).find(q => q.label === name || q.id === name); if (!r) throw new Error('no row "' + name + '" on ' + await W.page()); return r; },
    value: async name => (await W.read(name)).value, off: async name => (await W.read(name)).off,
    rows: () => api('A => A.rows()'), page: () => api("A => A.page + (A.tab ? '/' + A.tab : '')"), say: () => api("A => A.say || ''"), focus: () => api('A => A.focus'),
    async begin(hero, { over = false } = {}) {
      const drawn = l => page.waitForFunction(q => window.__ed.UI.hot.some(h => q.includes(h.label)), l, { timeout: 8000 }), here = () => page.evaluate(l => window.__ed.UI.hot.some(h => h.label === l), hero);
      await W.press('NEW GAME'); await page.waitForFunction(() => window.__ed.UI.isOpen('characters')); await drawn([hero, 'hero after']);
      for (let i = 0; i < 12 && !(await here()); i++) await W.press('hero after');   // (more heroes than the strip has room for: it is turned till his card is there)
      await W.press(hero); const acts = await page.evaluate(() => window.__ed.UI.panels.characters.api.acts());
      if (over && acts.includes('START OVER')) { await W.press('START OVER'); await W.press(await page.evaluate(() => window.__ed.UI.panels.characters.api.acts()[1])); } else await W.press(acts[0]); return acts[0];
    }
  };
  return W;
}
