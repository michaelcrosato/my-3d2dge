// A stand-in page: enough of a browser's window and document, made in Node, for a 2D page's scripts to run as they do
// when a browser opens the file: the engine takes it for a page (it is not headless), finds its canvas, starts its
// loop and its boot screen, and the game's own page code (window.__game, addEventListener, location) works.
// What it is for: playing a built 2D kit where no browser can start (tools/kits-node-test.mjs: its title, its proof,
// its bot to the end). What it is not: a browser.
//   - nothing is drawn: every 2D context call goes nowhere, a pixel read back is clear, a text is 6 wide a letter.
//     So a draw's errors show (the game catches them in game.errors) and no picture does. What the engine works out a
//     pixel at a time for a picture is left out or cut short, as it took nine tenths of a run: its canvases are marked
//     standIn, so the engine lights nothing on them, and of each square of floor only the middle is painted (PATCH), by
//     the engine's own code, so a floor that throws still shows. No game rule reads a pixel: a run plays the same
//   - no WebGL and no WebGPU (getContext gives null: a 2D game falls back to the canvas, a 3D page cannot start),
//     no sound (no AudioContext), no gamepad, no fullscreen, no fonts to load
//   - time is the page's own: performance.now(), timers and animation frames move only when tick(ms) is called (or
//     clock(ms): the time and the timers, no frame);
//     a game's fixed steps are driven as in any test, by game.advance(t)
//   - the document is the elements that carry an id in the file (and the page's scripts, in order); an element made
//     later, or looked up inside another, is a bare one that takes any style, attribute, child and listener
// A page that asks for something this has no answer for throws there, by its name ("document.createRange is not a
// function"): the engine has begun to use a part of the page this stand-in lacks, and it is added below.
//   import { open } from './page.mjs';
//   const page = open('dist/kits/my-3d2dge-shooter.html', { hash: '#shooter', width: 960, height: 640 });
//   page.window.__game.game.advance(2);   page.errors   page.logs   page.tick(1000 / 60)   page.clock(1000 / 120)   page.key('keydown', 'Space')
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const noop = () => {}, PATCH = 24;
/** of a floor's bake (a whole map, or a square of a big one) only the middle is painted: PATCH x PATCH pixels */
function patchFloors(E) {
  const T = E && E.TileMap && E.TileMap.prototype, bake = T && T._bake; if (!bake) return;
  T._bake = function (view, f, bx, by, bw, bh, info) {
    const w = Math.min(bw, PATCH), h = Math.min(bh, PATCH);
    return bake.call(this, view, f, bx + (bw - w >> 1), by + (bh - h >> 1), w, h, info);
  };
}
const DRAWS = ('save restore scale rotate translate transform setTransform resetTransform clearRect fillRect strokeRect beginPath closePath moveTo lineTo ' +
  'bezierCurveTo quadraticCurveTo arc arcTo ellipse rect roundRect fill stroke clip fillText strokeText drawImage putImageData setLineDash reset').split(' ');
/** a 2D context that draws nothing: its properties keep what they are given, its drawing calls return nothing, and the
 *  calls that hand something back give the plainest thing (clear pixels, a text's width, a gradient that takes stops).
 *  It has a real context's members and no others, so code that asks a context "are you one of mine" gets a true no */
function context2d(canvas) {
  const image = (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(0, w | 0) * Math.max(0, h | 0) * 4), colorSpace: 'srgb' });
  const g = { canvas, fillStyle: '#000000', strokeStyle: '#000000', globalAlpha: 1, lineWidth: 1, lineCap: 'butt', lineJoin: 'miter', lineDashOffset: 0, font: '10px sans-serif',
    textAlign: 'start', textBaseline: 'alphabetic', globalCompositeOperation: 'source-over', imageSmoothingEnabled: true, filter: 'none', shadowBlur: 0, shadowColor: 'rgba(0, 0, 0, 0)',
    getImageData: (x, y, w, h) => image(Math.abs(w), Math.abs(h)),
    createImageData: (w, h) => typeof w === 'object' ? image(w.width, w.height) : image(Math.abs(w), Math.abs(h)),
    measureText: s => { const w = String(s).length * 6; return { width: w, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2, actualBoundingBoxLeft: 0, actualBoundingBoxRight: w }; },
    createLinearGradient: () => ({ addColorStop: noop }), createRadialGradient: () => ({ addColorStop: noop }), createConicGradient: () => ({ addColorStop: noop }),
    createPattern: () => ({ setTransform: noop }), getTransform: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }), getLineDash: () => [],
    isPointInPath: () => false, isPointInStroke: () => false, getContextAttributes: () => ({ alpha: true }) };
  for (const k of DRAWS) g[k] = noop;
  return g;
}
/** an element: it takes any style, class, attribute, child and listener, fills the window, and finds a bare element for
 *  whatever is looked up inside it (the engine's boot screen and menus write their own markup, then fill it in) */
function element(tag, page) {
  const listeners = {}, attrs = {}, kids = [], classes = new Set(), found = {};
  const style = new Proxy({ setProperty(k, v) { this[k] = v; }, removeProperty(k) { delete this[k]; }, getPropertyValue(k) { return this[k] || ''; } },
    { get: (t, k) => k in t ? t[k] : '', set: (t, k, v) => { t[k] = v; return true; } });
  const box = () => ({ left: 0, top: 0, right: page.W, bottom: page.H, x: 0, y: 0, width: page.W, height: page.H });
  const e = {
    tagName: tag.toUpperCase(), nodeName: tag.toUpperCase(), nodeType: 1, style, dataset: {}, children: kids, childNodes: kids, parentNode: null, isConnected: true,
    id: '', className: '', hidden: false, textContent: '', innerHTML: '', value: '', tabIndex: -1, width: 300, height: 150, scrollTop: 0, scrollLeft: 0,
    get clientWidth() { return page.W; }, get clientHeight() { return page.H; }, get offsetWidth() { return page.W; }, get offsetHeight() { return page.H; },
    get scrollWidth() { return page.W; }, get scrollHeight() { return page.H; },
    classList: { add: (...a) => a.forEach(c => classes.add(c)), remove: (...a) => a.forEach(c => classes.delete(c)), contains: c => classes.has(c),
      toggle: (c, on) => { const v = on === undefined ? !classes.has(c) : !!on; if (v) classes.add(c); else classes.delete(c); return v; } },
    setAttribute: (k, v) => { attrs[k] = String(v); }, getAttribute: k => k in attrs ? attrs[k] : null, removeAttribute: k => { delete attrs[k]; }, hasAttribute: k => k in attrs,
    toggleAttribute: (k, on) => { const v = on === undefined ? !(k in attrs) : !!on; if (v) attrs[k] = ''; else delete attrs[k]; return v; },
    appendChild(c) { kids.push(c); if (c && typeof c === 'object') c.parentNode = e; return c; }, append(...c) { c.forEach(x => e.appendChild(x)); },
    prepend(...c) { kids.unshift(...c); c.forEach(x => { if (x && typeof x === 'object') x.parentNode = e; }); },
    insertBefore(c, ref) { const i = kids.indexOf(ref); kids.splice(i < 0 ? kids.length : i, 0, c); if (c && typeof c === 'object') c.parentNode = e; return c; },
    removeChild(c) { const i = kids.indexOf(c); if (i >= 0) kids.splice(i, 1); if (c && typeof c === 'object') c.parentNode = null; return c; },
    remove() { if (e.parentNode) e.parentNode.removeChild(e); }, replaceChildren(...c) { kids.length = 0; e.append(...c); },
    insertAdjacentElement(where, c) { const p = e.parentNode; if (/^(beforebegin|afterend)$/i.test(where)) { if (p) p.insertBefore(c, /^before/i.test(where) ? e : p.children[p.children.indexOf(e) + 1]); } else if (/^afterbegin$/i.test(where)) e.prepend(c); else e.appendChild(c); return c; },
    insertAdjacentHTML: noop, insertAdjacentText: noop, before(...c) { c.forEach(x => e.insertAdjacentElement('beforebegin', x)); }, after(...c) { c.reverse().forEach(x => e.insertAdjacentElement('afterend', x)); },
    contains: c => c === e || kids.some(k => k && k.contains && k.contains(c)), closest: () => null, cloneNode: () => element(tag, page),
    addEventListener(t, f) { if (f) (listeners[t] = listeners[t] || []).push(f); },
    removeEventListener(t, f) { const L = listeners[t], i = L ? L.indexOf(f) : -1; if (i >= 0) L.splice(i, 1); },
    dispatchEvent(ev) { if (!ev.target) ev.target = e; for (const f of (listeners[ev.type] || []).slice()) typeof f === 'function' ? f(ev) : f.handleEvent(ev); return !ev.defaultPrevented; },
    getBoundingClientRect: box, getClientRects: () => [box()], focus: noop, blur: noop, click: noop, scrollIntoView: noop, scrollTo: noop,
    setPointerCapture: noop, releasePointerCapture: noop, hasPointerCapture: () => false, requestPointerLock: noop,
    querySelector: sel => found[sel] || (found[sel] = element('div', page)), querySelectorAll: () => [], getElementsByTagName: () => [],
    animate: () => ({ cancel: noop, finish: noop, finished: Promise.resolve() })
  };
  if (tag === 'canvas') {
    let g = null;
    e.getContext = kind => kind === '2d' ? g || (g = context2d(e)) : null;   // (no WebGL, no WebGPU: as on a device without them)
    e.toDataURL = () => 'data:,'; e.toBlob = f => f(null); e.standIn = true;   // (standIn: the engine lights no pixel of it)
  }
  return e;
}

/** the page a file is, opened: its scripts run in order in a window of their own (a vm context), as a browser runs them.
 *  o.hash and o.search: the address's #part and ?query; o.width, o.height: the window, in CSS pixels (960 x 640);
 *  o.before(window): called before the page's first script. Returns { window, errors: what a script, a timer or a frame
 *  threw and every console.error; logs: [kind, text] of all the console took; tick(ms): the page's clock moved on, its
 *  timers due and one animation frame run; clock(ms): the clock moved on and its timers due, no frame (a test that steps
 *  the game itself, game.advance(1 / 120) with clock(1000 / 120), so slow motion, a module's timers and a wall-clock cap
 *  run as in a browser); key(type, code): a key event on the window; resize(w, h) } */
export function open(file, o = {}) {
  const html = readFileSync(file, 'utf8'), page = { W: o.width || 960, H: o.height || 640 };
  const byId = {}, scripts = [], errors = [], logs = [], winL = {}, docL = {}, timers = [], frames = [], store = new Map();
  let now = 0, ids = 0;
  // the file's script elements, in order and past its comments (a card of text or a block of lines is an element to read;
  // a script is run), then every other element of its body that has an id
  for (const m of html.matchAll(/<!--[\s\S]*?-->|<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (m[1] === undefined) continue;
    const id = /\bid=["']?([\w-]+)/.exec(m[1]), type = /\btype=["']?([\w/+-]+)/.exec(m[1]);
    if (id && !byId[id[1]]) { const e = byId[id[1]] = element('script', page); e.id = id[1]; e.type = type ? type[1] : ''; e.textContent = m[2]; }
    if (!type || /javascript/.test(type[1])) scripts.push(m[2]);
  }
  const body = html.slice(Math.max(0, html.search(/<body\b/i))).replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
  for (const m of body.matchAll(/<([a-z][a-z0-9]*)\b[^>]*?\bid=["']?([\w-]+)[^>]*>/gi)) if (!byId[m[2]]) { const e = byId[m[2]] = element(m[1].toLowerCase(), page); e.id = m[2]; e.hidden = /\shidden\b/.test(m[0]); }
  const text = a => a.map(x => x instanceof Error ? x.stack || x.message : typeof x === 'string' ? x : (() => { try { return JSON.stringify(x); } catch (e) { return String(x); } })()).join(' ');
  const say = kind => (...a) => { const s = text(a); logs.push([kind, s]); if (kind === 'error') errors.push(s); };
  const threw = (where, e) => errors.push(where + ': ' + (e && e.message || e) + ' (' + String(e && e.stack || '').split('\n').filter(l => /^\s+at /.test(l)).slice(0, 2).map(l => l.trim()).join(' ') + ')');
  const listen = L => ({ addEventListener(t, f) { if (f) (L[t] = L[t] || []).push(f); }, removeEventListener(t, f) { const a = L[t], i = a ? a.indexOf(f) : -1; if (i >= 0) a.splice(i, 1); },
    dispatchEvent(ev) { for (const f of (L[ev.type] || []).slice()) typeof f === 'function' ? f(ev) : f.handleEvent(ev); return !ev.defaultPrevented; } });
  class Event { constructor(type, init) { Object.assign(this, init); this.type = type; this.defaultPrevented = false; this.timeStamp = now; } preventDefault() { this.defaultPrevented = true; } stopPropagation() {} stopImmediatePropagation() {} }
  const doc = Object.assign(listen(docL), {
    nodeType: 9, readyState: 'complete', hidden: false, visibilityState: 'visible', title: (/<title>([^<]*)<\/title>/i.exec(html) || [])[1] || '', cookie: '',
    documentElement: element('html', page), head: element('head', page), body: element('body', page), fullscreenElement: null, fullscreenEnabled: false,
    fonts: { ready: Promise.resolve(), load: () => Promise.resolve([]), check: () => true },
    getElementById: id => byId[id] || null, querySelector: sel => { const m = /^#([\w-]+)$/.exec(sel); return m ? byId[m[1]] || null : sel === 'canvas' ? Object.values(byId).find(e => e.tagName === 'CANVAS') || null : null; },
    querySelectorAll: () => [], getElementsByTagName: () => [], createElement: tag => element(String(tag).toLowerCase(), page), createElementNS: (ns, tag) => element(String(tag).toLowerCase(), page),
    createTextNode: s => ({ nodeType: 3, textContent: String(s), parentNode: null }), createDocumentFragment: () => element('fragment', page),
    elementFromPoint: () => byId.screen || null, exitFullscreen: () => Promise.resolve(), hasFocus: () => true
  });
  doc.documentElement.lang = (/<html\b[^>]*\blang=["']?([\w-]+)/i.exec(html) || [])[1] || ''; doc.body.parentNode = doc.documentElement; doc.activeElement = doc.body;
  const media = q => ({ matches: false, media: q, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop, onchange: null });
  const timer = (f, ms, every) => { timers.push({ id: ++ids, f, at: now + (+ms || 0), every }); return ids; }, untimer = id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); };
  const w = Object.assign(listen(winL), {
    document: doc, console: { log: say('log'), info: say('info'), debug: say('debug'), warn: say('warn'), error: say('error'), table: noop, group: noop, groupCollapsed: noop, groupEnd: noop, time: noop, timeEnd: noop, trace: noop, assert: noop },
    location: { hash: o.hash || '', search: o.search || '', href: 'file:///page.html' + (o.search || '') + (o.hash || ''), protocol: 'file:', host: '', hostname: '', origin: 'null', pathname: '/page.html', reload: noop, replace: noop, assign: noop },
    history: { length: 1, state: null, replaceState: noop, pushState: noop, back: noop },
    navigator: { userAgent: 'my-3d2dge stand-in page (Node)', platform: '', language: 'en-US', languages: ['en-US'], maxTouchPoints: 0, hardwareConcurrency: 1, onLine: true, getGamepads: () => [], vibrate: () => false },
    localStorage: { getItem: k => store.has(String(k)) ? store.get(String(k)) : null, setItem: (k, v) => { store.set(String(k), String(v)); }, removeItem: k => { store.delete(String(k)); }, clear: () => store.clear(), key: i => [...store.keys()][i] || null, get length() { return store.size; } },
    performance: { now: () => now, timeOrigin: 0, mark: noop, measure: noop },
    requestAnimationFrame: f => { frames.push({ id: ++ids, f }); return ids; }, cancelAnimationFrame: id => { const i = frames.findIndex(t => t.id === id); if (i >= 0) frames.splice(i, 1); },
    setTimeout: (f, ms) => timer(f, ms), clearTimeout: untimer, setInterval: (f, ms) => timer(f, ms, Math.max(1, +ms || 0)), clearInterval: untimer,
    matchMedia: media, getComputedStyle: () => new Proxy({ getPropertyValue: () => '' }, { get: (t, k) => k in t ? t[k] : '' }), devicePixelRatio: 1,
    get innerWidth() { return page.W; }, get innerHeight() { return page.H; }, get outerWidth() { return page.W; }, get outerHeight() { return page.H; },
    screen: { get width() { return page.W; }, get height() { return page.H; }, get availWidth() { return page.W; }, get availHeight() { return page.H; }, orientation: { type: 'landscape-primary', angle: 0, addEventListener: noop, removeEventListener: noop, lock: () => Promise.reject(new Error('not here')), unlock: noop } },
    scrollX: 0, scrollY: 0, scrollTo: noop, focus: noop, blur: noop, open: () => null, close: noop, alert: noop, confirm: () => false, prompt: () => null, getSelection: () => null,
    Event, CustomEvent: Event, KeyboardEvent: Event, PointerEvent: Event, MouseEvent: Event, URL, URLSearchParams, TextEncoder, TextDecoder, crypto: globalThis.crypto, structuredClone, queueMicrotask, isSecureContext: false
  });
  w.window = w.self = w.top = w.parent = w;
  vm.createContext(w);
  if (o.before) o.before(w);
  scripts.forEach((src, i) => { try { vm.runInContext(src, w, { filename: file + '#script-' + (i + 1) }); } catch (e) { threw('script ' + (i + 1), e); } });
  patchFloors(w.My3D2dge);
  const clock = ms => {
    now += +ms || 0;
    for (const t of timers.filter(t => t.at <= now)) { if (t.every) t.at = now + t.every; else untimer(t.id); try { typeof t.f === 'function' && t.f(); } catch (e) { threw('a timer', e); } }
  };
  return {
    window: w, errors, logs, store,
    tick(ms = 1000 / 60) {
      clock(ms);
      for (const t of frames.splice(0)) try { t.f(now); } catch (e) { threw('a frame', e); }
    },
    clock,
    key(type, code, key) { return w.dispatchEvent(new Event(type, { code, key: key || code, repeat: false })); },
    resize(width, height) { page.W = width; page.H = height; w.dispatchEvent(new Event('resize')); }
  };
}
