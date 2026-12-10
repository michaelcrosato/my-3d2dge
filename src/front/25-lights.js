/* ---------- the lights (src/front/DESIGN.md, Lights and sound; D131) ----------
 * The rule, by the pointer: a desktop and a TV (no coarse pointer) light the hall with the engine's canvas lighting
 * (game.lights: pools of light, no shadows) from the braziers, the rune light and the Gate's fire, and whatever no
 * light reaches at HALL_AMBIENT; a phone ((pointer: coarse)) has no game.lights, the fires' and the circle's glow baked
 * into its floor and each fire's halo drawn (05-look.js). The hall's scene turns them on as the rule says, every other
 * scene off (the canvas lighting lights any scene while it is on). The step-down: while lit, when the median cost of a
 * frame (the engine's game.stats.updateMs + renderMs) over the last 2 s of real time passes 30 ms, the lights go off
 * for the visit and the glow is baked in instead (map.floors = {}: the floor in view baked once more), the LAMP pad's
 * lights too (60-toys.js). It only draws:
 * it never touches update, emission or anything stateHash reads, and nothing in the hall reads the frame rate. In a
 * recorded or replayed session the costs read 0 (performance.now is the session's clock there), so it never steps
 * down; budget.force(ms) reads a cost of ms in their place (front-test group 13) */
const LIGHT = {
  /** the rule's choice by the pointer, apart from the step-down: true lights the hall */
  rule: !(window.matchMedia && matchMedia('(pointer: coarse)').matches),
  /** the step-down has turned the lights off, for the visit */
  down: false,
  /** the LAMP pad's flip of the rule's choice (60-toys.js): on a phone the lights on, elsewhere off */
  lamp: false,
  /** a frame cost (ms) read in place of the real one (budget.force), or null */
  forced: null,
  /** the last 2 s of drawn frames, as [real time, cost (ms)] pairs flat; since: when that run of frames began;
   *  median: their median cost, worked out four times a second (at) */
  ring: [], since: 0, median: 0, at: -1
};
const LIT_MS = 30, LIT_SPAN = 2;
/** are the hall's lights on: the rule's choice (flipped by LAMP), unless the step-down has turned them off? */
const lit = () => LIGHT.rule !== LIGHT.lamp && !LIGHT.down;
/** the lights as a scene wants them: the hall's as lit() says (its ambient the hall's own: 05-look.js), any other's off */
function lightsFor(hall) { const L = game.lights; L.enabled = !!hall && lit(); L.ambient = HALL_AMBIENT; }
/** turn the lights off for the visit, the glow baked into the floor in their place */
function stepDown() {
  if (LIGHT.down) return;
  LIGHT.down = true; game.lights.enabled = false; map.floors = {};   // (floors = {} re-bakes the floor after floorTex changes: the engine's TileMap)
}
/** one drawn frame of the hall's (its draw calls it, never its update): its cost into the window, and the step-down
 *  when the window's median passes LIT_MS */
function budgetFrame() {
  const now = game.real, R = LIGHT.ring, st = game.stats, ms = LIGHT.forced !== null ? LIGHT.forced : (st.updateMs || 0) + (st.renderMs || 0);
  if (!R.length || now - R[R.length - 2] > .5) LIGHT.since = now;   // (a run of frames begins: after the list view, or a hidden tab)
  R.push(now, ms);
  let i = 0; while (i < R.length && R[i] < now - LIT_SPAN) i += 2;
  if (i) R.splice(0, i);
  if (now - LIGHT.at < .25 && LIGHT.at >= 0) return;
  LIGHT.at = now;
  const v = []; for (let k = 1; k < R.length; k += 2) v.push(R[k]);
  v.sort((a, b) => a - b); LIGHT.median = v.length ? v[v.length >> 1] : 0;
  if (lit() && LIGHT.median > LIT_MS && now - LIGHT.since >= LIT_SPAN - .05) stepDown();   // (judged only over a whole window)
}
