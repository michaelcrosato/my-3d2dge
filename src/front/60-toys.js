/* ---------- the toys (docs/HANDOFF-FRONT.md 3.5): A3 the runes; A6 the rest ----------
 * The runes: one per To check note round the rune circle's rim, in the band of glyphs the floor holds (its radius
 * 48.5: 20-world.js floorTex), in the notes' order from the north, each dim (RUNE) until its note is tried and lit
 * (RUNE_HI) after. Drawn each frame from the tried marks, a decal on the floor, never baked into it (a mark would bake
 * the floor again). When a mark lights the last of them (Mark tried, a return's mark, another page's: markTried and
 * the storage event, 40-cards.js), the circle flares: a ring of light runs out from its centre, the runes blaze white
 * and sparks rise from each, with Emberdeep's chime (heard only after a gesture: 70-audio.js). Never on a load that finds
 * them all lit, nor with no notes. The Wanderer pumps his fist (Victory Fist Pump, 96-hero-clips.js:49), with motion
 * capture only, as Emberdeep celebrates a level: a wish played once he stands still, if that is within 3 s (30-hero.js) */
const RUNE_R = 48.5, RUNE_COL = { off: '#2f7f82', on: '#6fd6cc', blaze: '#e8fdff' };   // (RUNE's, RUNE_HI's: 20-world.js)
/** the flare: the game time it began (null: none yet), one waiting for the hall's next step, and whether every rune
 *  was lit when last seen (a load's own reading: no flare for it) */
const FLARE = { t: null, pending: false, wasAll: NOTES.length > 0 && !untried().length };
const FLARE_S = 1.6;
/** the marks changed (40-cards.js markTried, the storage event): flare when they light the last rune */
function runesChanged() {
  const all = NOTES.length > 0 && !untried().length;
  if (all && !FLARE.wasAll) FLARE.pending = true;
  FLARE.wasAll = all;
}
/** rune i of n: its place on the rim and its angle (the first at the north, -y, then clockwise as seen from above) */
const runeAt = (i, n) => { const a = -Math.PI / 2 + (i + .5) / n * 2 * Math.PI; return [C0.x + Math.cos(a) * RUNE_R, C0.y + Math.sin(a) * RUNE_R, a]; };
/** a rune's strokes, in its own frame (u along the radius, v across it, world units): a stem and two of six twigs,
 *  chosen by its number, so each reads as its own */
const TWIGS = [[[0, 0], [2, 2]], [[0, 0], [2, -2]], [[0, 2], [-2, 0]], [[0, -2], [-2, 0]], [[1.5, 1.5], [1.5, -1.5]], [[-1, 2], [1, 2]]];
const runeStrokes = i => [[[-2.5, 0], [2.5, 0]], TWIGS[i % 6], TWIGS[(i % 6 + 1 + Math.floor(i / 6) % 5) % 6]];
/** the sparks' own stream, never Math.random: another page's mark flares the circle (the storage event), and a recorded
 *  session holds no storage event, so its replay never flares; a draw of Math.random, which a session counts into its
 *  checksum (engine:11433-11435), would put the replay off from that frame on. Particles are in no checksum */
const SPARKS = E.rng(7);
/** the hall's step: a flare waiting starts, its sparks thrown up from every rune (SPARKS, in update only) */
function stepRunes() {
  if (!FLARE.pending) return;
  FLARE.pending = false; FLARE.t = game.time; sound('chime');   // (once a gesture has come: 70-audio.js)
  hero.HCL_wish = { id: 'levelUp', rank: 1, until: game.time + 3 };   // (HCL_wishFor(h, 'levelUp', 1): 96-hero-clips.js:98, :142)
  const n = NOTES.length, PA = game.particles;
  for (let i = 0; i < n; i++) { const [x, y] = runeAt(i, n); PA.add({ kind: 'spark', x, y, z: 1, vx: (SPARKS() - .5) * 30, vy: (SPARKS() - .5) * 30, vz: 70 + SPARKS() * 60, g: 160, drag: 2, max: .5 + SPARKS() * .3, color: RUNE_COL.on }); }
}
/** the runes, and the flare's ring while it runs */
function drawRunes(r) {
  const n = NOTES.length; if (!n) return;
  const f = FLARE.t === null ? 0 : Math.max(0, 1 - (game.time - FLARE.t) / FLARE_S);
  r.decal(g => {
    for (let i = 0; i < n; i++) {
      const [x, y, a] = runeAt(i, n), c = Math.cos(a), s = Math.sin(a), on = !!triedOn(NOTES[i]), col = f > .35 ? RUNE_COL.blaze : on ? RUNE_COL.on : RUNE_COL.off;
      for (const [p, q] of runeStrokes(i)) {
        const A = r.w(x + c * p[0] - s * p[1], y + s * p[0] + c * p[1], 0), B = r.w(x + c * q[0] - s * q[1], y + s * q[0] + c * q[1], 0);
        E.px.line(g, Math.round(A[0]), Math.round(A[1]), Math.round(B[0]), Math.round(B[1]), col);
      }
    }
    if (f > 0) { r.groundRing(C0.x, C0.y, 6 + (1 - f) * 80, RUNE_COL.blaze, f); r.groundRing(C0.x, C0.y, 4 + (1 - f) * 56, RUNE_COL.on, f * .8); }
  });
  for (let i = 0; i < n; i++) if (f > 0 || triedOn(NOTES[i])) {   // (a lit rune's glow, small, so its strokes still read: no lighting dims it)
    const [x, y] = runeAt(i, n);
    r.queue(x, y, 0, g => { const [sx, sy] = r.w(x, y, 0); r.glowDisc(g, sx, sy, f > 0 ? 4 + 4 * f : 2.5, RUNE_COL.on, f > 0 ? .24 : .1); }, { emissive: true, bias: -.01 });
  }
}
