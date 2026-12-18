// Playwright's Chromium for the test suites, blind to the controllers of the machine it runs on. A headless page reads a
// controller plugged into the computer like any other, so whoever plays with one while the suites run steers them: a
// thumbstick moved the title's highlight and took a seat in a two-player kit (D249). Every page, and every frame in it, finds no
// controller unless its test puts one there (navigator.getGamepads set by an init script or in the page, as before).
//   import { chromium } from './browser.mjs';   // in place of 'playwright': chromium.launch(...) and all that follows are the same
// The tools a builder is handed (check, filmstrip, replay) don't import this: each travels alone.
import { chromium as real } from 'playwright';

/** in the page, before its own scripts: no controller of the machine's, and no word of one plugged in or pulled out */
const blind = () => {
  const none = () => [null, null, null, null];
  try { Object.defineProperty(Navigator.prototype, 'getGamepads', { configurable: true, writable: true, value: none }); } catch (e) { navigator.getGamepads = none; }
  for (const t of ['gamepadconnected', 'gamepaddisconnected']) window.addEventListener(t, e => { if (e.isTrusted) e.stopImmediatePropagation(); }, true);
};
/** Playwright's chromium, each browser it launches opening its contexts (and newPage's own) blind */
export const chromium = Object.assign(Object.create(real), {
  async launch(o) {
    const browser = await real.launch(o), open = browser.newContext.bind(browser);
    browser.newContext = async c => { const ctx = await open(c); await ctx.addInitScript(blind); return ctx; };
    return browser;
  }
});
