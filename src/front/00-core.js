/* =============================================================================
 * THE WAYSTONE HALL  the play file's front door (docs/HANDOFF-FRONT.md; D123, D124)
 * index.html carries every page a player opens, and the Labs list of them (src/labs.json). At its root this runs on
 * the engine over that list: a hall of Emberdeep's, where the Wanderer walks to each page's station. Built in parts:
 * A1 is its plumbing and a first room, the Rune Hall, plain, with one sign; the stations, cards, look, map, toys and
 * languages follow (the handoff's section 6). Until the flip (A5) the root is still the list, and the hall runs only at
 * its own addresses (#hall, #at/..., #gate, #board, #wing/...).
 * How it runs: the play file's runner (tools/play.mjs) runs the engine's part, then this one, at the root only (never
 * on a ?play= page), and falls back to the list for good (window.__play.fail) when either throws, when this sets no
 * window.__front, or when the hall scene has drawn no whole frame in 3 s of the hall's visible time (__front.frames: the
 * list view's time is not counted). window.__play gives it the list (labs: LABS and the
 * very anchors the list made), the address's list forms (lists) and the parts it runs late (late: the motion capture).
 * Its words: src/front/*.lines.json (front.*), and the list's prose as labs.* lines (tools/lines.mjs labsLines), read
 * with E.t(id, values, the English) so no id ever shows; the build puts them in the play file's head (@play-lines).
 * Handles, for agents and tests: window.__front { game, hero, frames }, window.__game { game, front }, game.debug
 * { snapshot(), teleport(x, y) }, game.stateHash.
 * Source: src/front/*.js, joined in name order into one script by tools/build.mjs (@play-run src/front).
 * ============================================================================= */
(() => {
'use strict';
const E = My3D2dge, PLAY = window.__play;
if (!PLAY || !PLAY.hall || PLAY.failed) return;   // (the runner runs it only where the hall runs)

/* ---------- constants ---------- */
const T = 16, MW = 74, MH = 62;   // the map: 74 x 62 cells of 16 units (docs/HANDOFF-FRONT.md 3.2)
const HALL = { x0: 17, y0: 36, x1: 46, y1: 59 };   // the Rune Hall's walls, in cells, inclusive
const CIRCLE = { cx: 32, cy: 48 };   // the rune circle, where the Wanderer starts
const BG = '#05040a';   // the void around the rooms, and the canvas behind it
/** the centre of a cell, in world units */
const at = (cx, cy) => ({ x: (cx + .5) * T, y: (cy + .5) * T });
/** a line in the player's language, with its English (E.t shows the bare id without one) */
const say = (id, values, en) => E.t(id, values, en);

/* ---------- saved values: E.store under front:<key> (the hall's alone; Emberdeep's ed:* keys are never written) ---------- */
const keep = { get: (k, fallback = null) => E.store.get('front:' + k, fallback), set: (k, v) => E.store.set('front:' + k, v), remove: k => E.store.remove('front:' + k) };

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
 *  bound code), so the list's own links and scrolling work; Escape, Backspace or ○ go back to the hall */
const LIST_KEYS = { cancel: ['Escape', 'Backspace', 'Pad1'] };
