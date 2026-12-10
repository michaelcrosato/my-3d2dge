/* =============================================================================
 * THE WAYSTONE HALL  the play file's front door (its contract: src/front/DESIGN.md; D123 to D132)
 * index.html carries every page a player opens, and the Labs list of them (src/labs.json). At its root this runs on
 * the engine over that list: a hall of Emberdeep's, where the Wanderer walks to each page's station. Built in seven
 * parts, all landed (A1 to A7, v0.109.0 to v0.115.0): its plumbing and a first room; the stations (one per entry of
 * the list, placed by plan(): 10-plan.js), their cards, the Board's inbox of notes to try, the waystone's directory and
 * the way out and back (50-arrive.js); Emberdeep's look, the Gate's save and the opening; the wings, the map and the
 * devices; the flip (v0.113.0: the root runs it, #list shows the list over it, ?list is the list with no engine); the
 * toys; the languages. The rules a change keeps, the budgets and the tests are in src/front/DESIGN.md.
 * Its parts: 00 core; 05 the look (Emberdeep's Rune Hall: its values, copied, and the logo); 10 the plan; 20 the world
 * (map, floor, stations drawn); 25 the lights; 30 the Wanderer (his motion capture) and Ilsa; 40 the cards (E.Shell);
 * 50 arriving (the opening: D130) and leaving; 55 the list view's pad; 60 the toys (the runes; A6 the kata at the
 * dummies, the braziers, the embers to find, the rune pads, the idle); 70 the sound; 99 the scenes (blank, hall, list,
 * leave), the start and the handles.
 * Keys: move (WASD, the arrows, the stick, the d-pad), USE (E, Enter, Space, ✕: open what is near, light a brazier, use a
 * pad), J, X or □ SWING (the kata, at the dummies), T or △ the waystone, C or L1 the notes to try, M, Tab, Create or the
 * touchpad the map, L the list of every page, P or Options the pause menu; a click or a tap walks there.
 * How it runs: the play file's runner (tools/play.mjs) runs the engine's part, then this one, at the root only (never
 * on a ?play= page), and falls back to the list for good (window.__play.fail) when either throws, when this sets no
 * window.__front, or when the hall scene has drawn no whole frame in 3 s of the hall's visible time (__front.frames: the
 * list view's time is not counted). window.__play gives it the list (labs: LABS and the
 * very anchors the list made), the address's list forms (lists) and the parts it runs late (late: the motion capture).
 * Its words: src/front/*.lines.json (front.*), and the list's prose as labs.* lines (tools/lines.mjs labsLines), read
 * with E.t(id, values, the English) so no id ever shows; the build puts them in the play file's head (@play-lines).
 * Handles, for agents and tests: window.__front { game, ui, hero, frames, card, leaving, arrival, redirect, plan(labs,
 * cards), layout, stations, station(key), near(), go(key), open(key), leave(key, label), list(on), tried { on, mark,
 * left }, ilsa { said, talk() }, opening { kind, phase, skip() }, map { open(), marks(), tiles }, budget { rule, lit,
 * median, force(ms) }, toys { kata, dummies, braziers, light(i), embers, gate, pads, use(pad), idle } }, window.__game
 * { game, front }, game.debug { snapshot(), teleport(x, y) }, game.stateHash.
 * Source: src/front/*.js, joined in name order into one script by tools/build.mjs (@play-run src/front).
 * ============================================================================= */
(() => {
'use strict';
const E = My3D2dge, PLAY = window.__play;
if (!PLAY || !PLAY.hall || PLAY.failed) return;   // (the runner runs it only where the hall runs)

/* ---------- constants ---------- */
const T = 16, MW = 74, MH = 62;   // the map: 74 x 62 cells of 16 units (src/front/DESIGN.md, The rooms)
const HALL = { x0: 17, y0: 36, x1: 46, y1: 59 };   // the Rune Hall's walls, in cells, inclusive
const CIRCLE = { cx: 32, cy: 48 };   // the rune circle, where the Wanderer starts
const BG = '#05040a';   // the void around the rooms, and the canvas behind it (Emberdeep's bg: src/emberdeep/00-core.js:55)
/** the centre of a cell, in world units */
const at = (cx, cy) => ({ x: (cx + .5) * T, y: (cy + .5) * T });
/** a line in the player's language, with its English (E.t shows the bare id without one) */
const say = (id, values, en) => E.t(id, values, en);

/* ---------- saved values: E.store under front:<key> (the hall's alone; Emberdeep's ed:* keys are never written) ---------- */
const keep = { get: (k, fallback = null) => E.store.get('front:' + k, fallback), set: (k, v) => E.store.set('front:' + k, v), remove: k => E.store.remove('front:' + k) };

/* ---------- the address ---------- */
/** the address's place: its hash, decoded */
const place = () => { const h = location.hash.slice(1); try { return decodeURIComponent(h); } catch (e) { return h; } };
/** the address's ?lang=, or '' */
const langOf = () => { try { return new URLSearchParams(location.search).get('lang') || ''; } catch (e) { return ''; } };
/** an address with key=value put before its # */
const withParam = (href, kv) => { const i = href.indexOf('#'), a = i < 0 ? href : href.slice(0, i), h = i < 0 ? '' : href.slice(i); return a + (a.includes('?') ? '&' : '?') + kv + h; };
/** a page's anchor (?play=...) made to carry the address's ?lang= where it has none of its own (52in1 passes ?lang=) */
const carry = a => { const l = langOf(), h = a.getAttribute('href') || ''; if (l && !/[?&]lang=/.test(h)) a.setAttribute('href', withParam(h, 'lang=' + encodeURIComponent(l))); return a; };
// a return's language: a load at the address front:left describes (50-arrive.js leave: the key left, #at/<key> or
// #board/<slug>, or its page, #<page id>, where a carried page's All labs drops the query) with no ?lang= in the address
// and one in the record has it put back, and E.lang reads the address again, before the game is made: so the words the
// engine makes with the game (the corner's menu label) come back in it too, as every word the hall shows does
// (returned(), 50-arrive.js, checks the record against the plan and forgets it, as it forgets one no return reads)
{
  const L = keep.get('left', null), h = place();
  if (L && typeof L === 'object' && typeof L.lang === 'string' && L.lang && !langOf() && (h === 'at/' + L.key || (h.startsWith('board/') && 'check/' + h.slice(6) === L.key) || (!!L.page && h === L.page)))
    try { window.history.replaceState(window.history.state, '', withParam(location.pathname + location.search + location.hash, 'lang=' + encodeURIComponent(L.lang))); E.lang.load(); } catch (e) { /* a sandboxed frame: the browser's language */ }
}

/* ---------- the game ---------- */
const game = new E.Game({ canvas: 'front-screen', res: 'ps1', expand: true, view: 'iso', bg: BG, fullscreen: false });

/* ---------- the keys (docs/CONTROLS.md; the adventure kit's ADV_KEYS, src/starter/10-adventure.js:160-162): one action
 * a key but for the pairs the engine's menus make (Escape in cancel and pause; Enter, NumpadEnter and Pad9 in start).
 * USE is confirm; J and X swing (A6), so neither confirms nor cancels; Pad16 (PS) is the 52in1 hub's: never bound ---------- */
const KEYS = {
  up: ['KeyW', 'ArrowUp', 'Pad12'], down: ['KeyS', 'ArrowDown', 'Pad13'], left: ['KeyA', 'ArrowLeft', 'Pad14'], right: ['KeyD', 'ArrowRight', 'Pad15'],
  confirm: ['KeyE', 'KeyF', 'Enter', 'NumpadEnter', 'Space', 'KeyZ', 'Pad0'], cancel: ['Escape', 'Backspace', 'KeyK', 'Pad1'],
  swing: ['KeyJ', 'KeyX', 'Pad2'], waystone: ['KeyT', 'Pad3'], inbox: ['KeyC', 'Pad4'], map: ['KeyM', 'Tab', 'Pad8', 'Pad17'],
  pause: ['Escape', 'KeyP', 'Pad9'], start: ['Enter', 'NumpadEnter', 'Pad9'], list: ['KeyL']
};
/** the list view's keys: the browser keeps Tab, Enter, Space and the arrows (the engine prevents the default of every
 *  bound code), so the list's own links and scrolling work; Escape, Backspace or ○ go back to the hall; the pad's d-pad
 *  up and down step through the links and ✕ follows one (55-list.js), each an action of its own (never start or pause,
 *  to which the engine adds its menu's keys) */
const LIST_KEYS = { cancel: ['Escape', 'Backspace', 'Pad1'], prev: ['Pad12'], next: ['Pad13'], follow: ['Pad0'] };
