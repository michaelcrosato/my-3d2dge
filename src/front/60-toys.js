/* ---------- the toys (src/front/DESIGN.md, The toys): A3 the runes; A6 the rest (below them) ----------
 * The runes: one per To check note round the rune circle's rim, in the band of glyphs the floor holds (its radius
 * 48.5: 20-world.js floorTex), in the notes' order from the north, each dim (RUNE) until its note is tried and lit
 * (RUNE_HI) after. Drawn each frame from the tried marks, a decal on the floor, never baked into it (a mark would bake
 * the floor again). When a mark lights the last of them (Mark tried, a return's mark, another page's: markTried and
 * the storage event, 40-cards.js), the circle flares (under a screen, as it closes): a ring of light runs out from its
 * centre, the runes blaze white and sparks rise from each, with Emberdeep's chime (heard only after a gesture:
 * 70-audio.js), and Ilsa says her last line ("Every rune is lit": A6). Never on a load that finds them all lit, nor
 * with no notes. The Wanderer pumps his fist (Victory Fist Pump, 96-hero-clips.js:49), with motion capture only, as
 * Emberdeep celebrates a level: a wish played once he stands still, if that is within 3 s (30-hero.js) */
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
/** the hall's step: a flare waiting starts, its sparks thrown up from every rune (SPARKS, in update only); never under a
 *  Shell screen (Mark tried keeps the last note's card up, a return's mark opens the inbox): it waits for that to close,
 *  so the flare, Ilsa's line and the fist pump are seen (and her welcome, waiting too, says nothing: 30-hero.js) */
function stepRunes() {
  if (!FLARE.pending || ui.screen) return;
  FLARE.pending = false; FLARE.t = game.time; sound('chime'); ilsaSay('done');   // (the chime once a gesture has come: 70-audio.js; Ilsa's last line, A6)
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

/* ---------- the dummies and the kata (A6) ----------
 * Three straw training dummies by the Hall's south wall (10-plan.js TOY_CELLS), each on Emberdeep's training-dummy spring
 * and drawn as Emberdeep draws one (src/emberdeep/92-gallery.js:18-42, copied: front-test group 10 compares them). SWING
 * (J, X, the pad's square, the touch button) plays Emberdeep's title kata as an E.Combo chain: slash, backslash, spin,
 * thrust (90-scenes.js:177), one press a hit, read as the engine's own example reads it (input.buffered, then consumed:
 * a press waits .15 s for the chain to take it): a press in a hit's recover, or within the chain's .3 s after it, flows
 * into the next; a later one starts over at the slash. A swing stops a clip he plays at once (96-hero-clips.js:102). A hit
 * is the game's (Attack.hits, at Emberdeep's blade's reach and arc: BLADE_HIT, 25-skills-core.js:134-135): game.hitFx's
 * sparks, star, hit-stop and rumble, with its own sound off (it would make the AudioContext before a gesture:
 * 70-audio.js), the hall's clang, and the dummy's wobble (react's push, 3 + kb * .02: 92-gallery.js:42). The thrust, the
 * chain's last, knocks all three with a chime: the hall's own finisher (the outer two stand past any blade's reach of the
 * middle one's ring). All on dt; the straw flies on the toys' own stream (TOY_RNG), in update only ---------- */
/** the kata: Emberdeep's title hero's moves, in order (src/emberdeep/90-scenes.js:177) */
const KATA = ['slash', 'backslash', 'spin', 'thrust'];
/** the chain SWING plays: the kata's moves as E.MOVES has them, a press within .3 s of a hit's end chaining the next */
const CHAIN = new E.Combo(KATA);
/** a blade's reach (world units, a dummy's r added), half its arc (radians) and its knockback, by move: Emberdeep's
 *  Blade Dance (src/emberdeep/25-skills-core.js:134-135) */
const BLADE = { slash: { range: 27, half: 1.35, kb: 70 }, backslash: { range: 27, half: 1.35, kb: 70 }, spin: { range: 34, half: Math.PI, kb: 180 }, thrust: { range: 38, half: .45, kb: 220 } };
/** the toys' own stream: their straw, sparks and embers, drawn in update only (never Math.random, never in a draw) */
const TOY_RNG = E.rng(11);
/** a training dummy's body: its lean on a damped spring, hit by a push and drawn as a post, a stuffed body and a sack
 *  head (src/emberdeep/92-gallery.js:22-40, word for word, E.px for px; its kick, which draws Math.random, left out) */
const dummyBody = () => ({ ax: 0, ay: 0, vx: 0, vy: 0,
    hit(ang, k) { this.vx += Math.cos(ang) * k; this.vy += Math.sin(ang) * k; },
    update(dt) { this.vx += (-this.ax * 90 - this.vx * 7) * dt; this.vy += (-this.ay * 90 - this.vy * 7) * dt; this.ax += this.vx * dt; this.ay += this.vy * dt; this.ax = clamp(this.ax, -1.2, 1.2); this.ay = clamp(this.ay, -1.2, 1.2); },
    draw(g, ox, oy, view) {
      const s = (view.zoom || 1), P0 = (x, y, z) => { const q = view.p(x, y, z); return [ox + q[0], oy + q[1]]; };
      const lean = (z, k = 1) => [this.ax * z * .35 * k, this.ay * z * .35 * k];
      const wood = E.tones('#7a5634'), straw = E.tones('#d8b25a'), sack = E.tones('#c8a878');
      const [b0x, b0y] = P0(0, 0, 0), [l1x, l1y] = lean(10), [b1x, b1y] = P0(l1x, l1y, 10);
      E.px.line(g, b0x, b0y, b1x, b1y, wood.sh, Math.max(2, Math.round(2 * s))); E.px.line(g, b0x - 1, b0y, b1x - 1, b1y, wood.lt);
      E.px.rect(g, b0x - 3 * s, b0y - 1, 6 * s, 2, wood.deep);
      const [tx, ty] = lean(17), [c0x, c0y] = P0(l1x, l1y, 10), [c1x, c1y] = P0(tx, ty, 18);
      E.px.poly(g, [[c0x - 3.5 * s, c0y], [c1x - 4 * s, c1y], [c1x + 4 * s, c1y], [c0x + 3.5 * s, c0y]], straw.sh);
      E.px.poly(g, [[c0x - 2.5 * s, c0y - 1], [c1x - 3 * s, c1y + 1], [c1x + 1 * s, c1y + 1], [c0x + .5 * s, c0y - 1]], straw.base);
      for (let i = 0; i < 4; i++) E.px.line(g, c0x - 3 + i * 2 * s, c0y, c0x - 4 + i * 2.2 * s, c0y + 2 * s, straw.lt);
      const [ax1, ay1] = lean(16, 1.2), [armL, armLy] = P0(ax1 - 1, ay1 - 6, 16), [armR, armRy] = P0(ax1 - 1, ay1 + 6, 16);
      E.px.line(g, armL, armLy, armR, armRy, wood.base, Math.max(1, Math.round(1.5 * s)));
      const [hx0, hy0] = lean(23, 1.3), [hx, hy] = P0(hx0, hy0, 23);
      E.px.disc(g, hx, hy, 3.6 * s, sack.sh); E.px.disc(g, hx - .6, hy - .6, 2.9 * s, sack.base);
      E.px.rect(g, hx - 2 * s, hy - 1 * s, 1, 1, '#3a2a1a'); E.px.rect(g, hx + 1 * s, hy - 1 * s, 1, 1, '#3a2a1a'); E.px.line(g, hx - 1.5 * s, hy + 1.5 * s, hx + 1.5 * s, hy + 1.5 * s, '#8a3a2a');
      E.px.line(g, hx - 1, hy - 3.6 * s, hx + 2, hy - 4.6 * s, straw.lt);
    } });
/** a dummy's size (Emberdeep's archetype's r, 92-gallery.js:19: a hit test adds it to the reach) */
const DUMMY_R = 5;
/** the dummies: where each stands, its ring (where he stands to swing), its body, the hits it has taken */
const DUMMIES = P.toys.dummies.map(d => Object.assign({ r: DUMMY_R, hits: 0, body: dummyBody() }, d));
/** SWING: the chain's next hit, or its first (false while a hit winds up or strikes: the press waits in the buffer).
 *  It stops a clip he plays at once, as an action does in Emberdeep (96-hero-clips.js:102), and standing still he
 *  turns to the nearest dummy within the thrust's reach, as Emberdeep's aim assist turns its hero to the foe nearest
 *  (src/emberdeep/20-hero.js:204-208): a key or a stick leaves him facing the way he walked, where the slash's arc and
 *  the thrust's (BLADE) would miss */
function swing() {
  if (!CHAIN.press()) return false;
  HCL_stop(hero, .07);
  if (Math.hypot(hero.vx, hero.vy) < 1) {
    let best = null, bd = BLADE.thrust.range + DUMMY_R;
    for (const d of DUMMIES) { const k = Math.hypot(d.x - hero.x, d.y - hero.y); if (k < bd) { bd = k; best = d; } }
    if (best) hero.facing = Math.atan2(best.y - hero.y, best.x - hero.x);
  }
  return true;
}
/** a dummy struck: its wobble (react's push, 92-gallery.js:42), a hit counted, the hit's sparks, star, hit-stop and rumble
 *  where the blade meets it (game.hitFx, its own sound off), and straw flying */
function strike(d, kb) {
  const a = Math.atan2(d.y - hero.y, d.x - hero.x);
  d.body.hit(a, 3 + kb * .02); d.hits++;
  game.hitFx(hero.x + (d.x - hero.x) * .65, hero.y + (d.y - hero.y) * .65, 11, { sound: false, angle: a });
  game.particles.add({ kind: 'bit', x: d.x, y: d.y, z: 16, vx: (TOY_RNG() - .5) * 60, vy: (TOY_RNG() - .5) * 60, vz: 60, g: 300, max: .8, color: '#d8b25a' });
}
/** the kata's step: the chain's hit swinging on, and while it can connect, each dummy in its blade's reach and arc struck
 *  once (the thrust's knocking all three, with a chime); the dummies' springs */
function stepKata(dt) {
  CHAIN.update(dt);
  if (CHAIN.active) {
    const at = CHAIN.current, n = at.spec.name, B = BLADE[n] || BLADE.slash;
    CHAIN.hits(DUMMIES, d => E.inArc(hero, hero.facing, d, B.range, B.half), d => {
      strike(d, B.kb); sound('clang');   // (once a gesture has come: 70-audio.js)
      if (n === 'thrust') { for (const o of DUMMIES) if (!at.hit.has(o)) { at.hit.add(o); strike(o, B.kb); } sound('chime'); }
    });
  }
  for (const d of DUMMIES) d.body.update(dt);
}
/** his pose's options this step (30-hero.js poseHero): a hit of the chain, given to the rig as its attack, or the idle's
 *  title kata, from its first move */
const heroPose = () => CHAIN.busy ? { attack: CHAIN.state } : IDLE.mode ? titleKata(IDLE.k + IDLE_AT.moves) : null;
/** is he by the dummies (within reach of one), where the prompt names SWING? */
const byDummies = () => DUMMIES.some(d => Math.hypot(hero.x - d.x, hero.y - d.y) < 28);
/** the dummies, each on its spring, a ring before each where he stands to swing (the near one's brighter) */
function drawDummies(r) {
  r.decal(() => { for (const d of DUMMIES) r.groundRing(d.x, d.y + T, 7, RUNE_COL.on, Math.hypot(hero.x - d.x, hero.y - d.y - T) < 10 ? .95 : .35); }, { emissive: .6 });
  for (const d of DUMMIES) {
    if (!r.visible(d.x, d.y, 0)) continue;
    r.shadow(d.x, d.y, 4, .4);
    r.actor(d.x, d.y, 0, (g, ox, oy) => d.body.draw(g, ox, oy, r.view));
  }
}
/* ---------- the cold braziers (A6): six bowls of cold coals at the plan's cells (10-plan.js TOY_CELLS), each
 * lit by USE beside it (LIGHT on touch: its own near test, toyNear, before the places', 99-start.js) or __front.toys.light,
 * catching with a burst of embers and a chime, and burning from then on as the Hall's four do (05-look.js: Emberdeep's
 * bowl, flame and light; a phone's halo, never a glow baked into the floor). Each lit one feeds the Ember Gate's fire
 * (gateSize, its halo, flames and light: never a re-bake), and the sixth makes it roar. Kept in front:braziers (a bit a
 * brazier; with storage blocked, for the visit). A load that finds them all lit shows the Gate roaring and plays no roar
 * (the runes' rule) ---------- */
/** a bitmask kept under front:<key>, of n bits (anything else is none) */
const keptBits = (key, n) => { const v = keep.get(key, 0); return Number.isInteger(v) && v > 0 ? v & ((1 << n) - 1) : 0; };
/** the cold braziers: where each stands and its flame's phase */
const COLD = P.toys.braziers.map((b, i) => Object.assign({ phase: 1.7 + i * 1.9 }, b));
/** the embers to find (in code FINDS: EMBERS are the braziers' particles, 05-look.js), where each lies */
const FINDS = P.toys.embers;
/** the toys' records: lit, the cold braziers burning, and found, the embers found (a bit each); roar and flare, the game
 *  time the Gate last roared (the sixth brazier) and flared (the seventh ember), null when not this visit */
const TOY = { lit: keptBits('braziers', COLD.length), found: keptBits('embers', FINDS.length), roar: null, flare: null };
const ALL_LIT = (1 << COLD.length) - 1;
/** how many bits of a mask are set */
const nBits = m => { let n = 0; for (; m; m &= m - 1) n++; return n; };
const ALL_FOUND = (1 << FINDS.length) - 1;
/** how much the Gate's fire grows with each brazier lit and ember found, and roaring, and how long a roar's or a flare's
 *  burst lasts (s) */
const GATE_GROW = { brazier: .07, ember: .03, roar: .15, burstS: 1.6 };
/** the Ember Gate's fire's size: 1, more with each brazier lit and each ember found, more again roaring, and a burst of
 *  it as it roars or flares */
function gateSize() {
  const G = GATE_GROW, b = t => t === null ? 0 : Math.max(0, 1 - (game.time - t) / G.burstS);
  return 1 + nBits(TOY.lit) * G.brazier + nBits(TOY.found) * G.ember + (TOY.lit === ALL_LIT ? G.roar : 0) + Math.max(b(TOY.roar), b(TOY.flare)) * .35;
}
/** the Gate's burst of fire, a ring of sparks round it (its roar, its flare) */
function gateBurst() { const g = P.gate && P.placeOf[P.gate]; if (g) { burst(g.px, g.py, 10, 30, '#ffd36a'); game.particles.ring(g.px, g.py, 4, 40, '#ff9a4a', .5); } }
/** light cold brazier i: it catches, with embers and a chime, and is kept; the sixth makes the Gate roar. False if it
 *  burns already (or there is none) */
function lightBrazier(i) {
  const b = COLD[i]; if (!b || TOY.lit >> i & 1) return false;
  TOY.lit |= 1 << i; keep.set('braziers', TOY.lit); sound('chime');   // (with storage blocked, for the visit)
  burst(b.x, b.y, 14, 12, BRAZIER.color);
  if (TOY.lit === ALL_LIT) { TOY.roar = game.time; gateBurst(); }   // (the Gate roars)
  return true;
}
/* ---------- the embers to find (A6): seven at the plan's cells, each glinting on the floor until he walks
 * over it, picked up with a sparkle and a chime; the HUD counts them (hudFor, 99-start.js), each feeds the Gate's fire,
 * and the seventh makes it flare and him pump a fist when he stops (the runes' wish: Victory Fist Pump, motion capture
 * only, 30-hero.js). Kept in front:embers; a load that finds them all plays neither ---------- */
/** the embers he stands on picked up (his step: walked over, or a teleport and a step) */
function stepFinds() {
  FINDS.forEach((e, i) => {
    if (TOY.found >> i & 1 || Math.hypot(hero.x - e.x, hero.y - e.y) > 10) return;
    TOY.found |= 1 << i; keep.set('embers', TOY.found); sound('chime');
    for (let k = 0; k < 12; k++) game.particles.add({ kind: 'spark', x: e.x, y: e.y, z: 3, vx: (TOY_RNG() - .5) * 40, vy: (TOY_RNG() - .5) * 40, vz: 50 + TOY_RNG() * 50, g: 160, drag: 2, max: .5 + TOY_RNG() * .3, color: '#ffd36a' });
    if (TOY.found === ALL_FOUND) { TOY.flare = game.time; gateBurst(); hero.HCL_wish = { id: 'levelUp', rank: 1, until: game.time + 3 }; }   // (as the runes' flare wishes it: 60-toys.js stepRunes)
  });
}
/** the embers not yet found: a coal glinting on the floor, its glow pulsing on game time; drawn in depth, never
 *  emissive: lit, an emissive draw comes back over the lit frame through everything but a wall or a body, and the one
 *  behind the Board shone on its face */
function drawFinds(r) {
  FINDS.forEach((e, i) => {
    if (TOY.found >> i & 1 || !r.visible(e.x, e.y, 0)) return;
    const f = .75 + .25 * Math.sin(game.time * 3 + i * 1.7);
    r.queue(e.x, e.y, 1, g => { const [sx, sy] = r.w(e.x, e.y, 1); E.px.glow(g, 1); r.glowDisc(g, sx, sy, 5 * f, '#ff8a3a', .35 * f); E.px.poly(g, r.groundPts(e.x, e.y, 1.8, 6, 1), '#ffd36a'); }, { bias: .003 });
  });
}
/** n embers thrown up from (x, y, z), in colour c (the toys' own stream) */
function burst(x, y, z, n, c) {
  for (let k = 0; k < n; k++) game.particles.add({ kind: 'ember', x: x + (TOY_RNG() - .5) * 6, y: y + (TOY_RNG() - .5) * 6, z, vx: (TOY_RNG() - .5) * 40, vy: (TOY_RNG() - .5) * 40, vz: 40 + TOY_RNG() * 50, max: .8 + TOY_RNG() * .6, color: c });
}
/** the lit ones' embers rising, as the Hall's four's do (05-look.js EMBERS: eight a second among four) */
function stepCold(dt) {
  const n = nBits(TOY.lit); if (!n || TOY_RNG() >= dt * EMBERS.rate * n / 4) return;
  let k = Math.floor(TOY_RNG() * n); const b = COLD.find((_, i) => TOY.lit >> i & 1 && !k--), s = EMBERS.spread, v = EMBERS.v;
  game.particles.add({ kind: 'ember', x: b.x + (TOY_RNG() - .5) * s, y: b.y + (TOY_RNG() - .5) * s, z: EMBERS.z, vx: (TOY_RNG() - .5) * v, vy: (TOY_RNG() - .5) * v, vz: EMBERS.vz[0] + TOY_RNG() * EMBERS.vz[1], max: EMBERS.max, color: EMBERS.color });
}
/** the cold braziers: a cold one its bowl alone, a lit one its bowl, its fire, its halo (unlit) or its light (lit) */
function drawCold(r) {
  const t = game.time, L = game.lights;
  COLD.forEach((b, i) => {
    if (!(TOY.lit >> i & 1)) { if (r.visible(b.x, b.y, 0)) r.queue(b.x, b.y, 0, g => drawBrazierBase(g, r, b)); return; }
    const bt = t + b.phase; queueBrazier(r, { x: b.x, y: b.y, t: bt, color: BRAZIER.color }); fireHalo(r, b.x, b.y, 14, bt);
    if (L.enabled && r.visible(b.x, b.y, 0, 200, 200, 200)) L.add(b.x, b.y, BRAZIER.z, BRAZIER.radius, BRAZIER.i * flicker(bt), { color: BRAZIER.color });
  });
}
/* ---------- the rune pads (A6): six round the circle and RESET (10-plan.js TOY_CELLS), each stood on and
 * used (USE, its own near test, toyNear), changing the running engine by its public API while he stays in the Rune Hall,
 * with a tip of the call that did it. The pads keep their own record (PADS, and LAMP's flip in LIGHT.lamp: 25-lights.js),
 * never read back from the engine; the hall's enter sets the view and the weather again from it while he is in the
 * Rune Hall (a scene resets the view and clears the weather; the turn and the filter the engine keeps), and the time
 * back to 1 (SLOW's end); leaving the Rune Hall, walking or by a jump, runs RESET's restore ---------- */
/** the pads: their id and where each lies */
const PADS_AT = P.toys.pads;
/** the pads' own record: view, turn (degrees), weather (a kind, or null), filter (null: the player's own), slow */
const PADS = { view: 'iso', turn: 0, weather: null, filter: null, slow: false };
const WEATHERS = ['rain', 'snow', 'ash', 'leaves', 'sand', null], FILTERS = ['scanlines', 'crt', null];
/** SLOW's timer (game.after's { cancel }), and the pad last used and the call it ran, for its tip */
let SLOW_T = null, RAN = null;
/** has a pad changed anything? */
const padsSet = () => PADS.view !== 'iso' || PADS.turn || PADS.weather || LIGHT.lamp || PADS.filter || PADS.slow;
/** SLOW's end: its timer cancelled, the time back to 1 */
function slowEnd() { if (SLOW_T) SLOW_T.cancel(); SLOW_T = null; PADS.slow = false; game.timeScale = 1; }
/** LAMP flipped (or set): the lights as lit() now says, the floor baked again for them (its glow in while unlit) */
function lamp(on) { const was = lit(); LIGHT.lamp = on; lightsFor(game.sceneName === 'hall'); if (lit() !== was) map.floors = {}; }
/** RESET: the view (the scene's) and its turn, no weather, the lights as the rule says, the player's own filter, the
 *  time at 1; the record cleared, and the call last run with it (no tip names a call undone: RESET's own is set after) */
function resetPads() {
  game.setView('iso'); game.resetCamera(); game.weather = null; lamp(false); game.screen.filter = game.settings.filter; slowEnd();
  Object.assign(PADS, { view: 'iso', turn: 0, weather: null, filter: null }); RAN = null;
}
/** each pad's use: what it changes, and the call it ran (its tip's {code}) */
const PAD = {
  view: () => { PADS.view = PADS.view === 'iso' ? 'threequarter' : 'iso'; game.setView(PADS.view); return "game.setView('" + PADS.view + "')"; },
  turn: () => { PADS.turn = (PADS.turn + 90) % 360; game.rotateView(90); return 'game.rotateView(90)'; },
  weather: () => { const w = PADS.weather = WEATHERS[(WEATHERS.indexOf(PADS.weather) + 1) % WEATHERS.length]; game.weather = w ? { kind: w } : null; return w ? "game.weather = { kind: '" + w + "' }" : 'game.weather = null'; },
  lamp: () => { lamp(!LIGHT.lamp); return 'game.lights.enabled = ' + (LIGHT.rule !== LIGHT.lamp); },
  filter: () => { const f = PADS.filter = FILTERS[(FILTERS.indexOf(PADS.filter) + 1) % FILTERS.length]; game.screen.filter = f || game.settings.filter; return f ? "game.screen.filter = '" + f + "'" : 'game.screen.filter = game.settings.filter'; },
  slow: () => { slowEnd(); game.timeScale = .25; PADS.slow = true; SLOW_T = game.after(1, slowEnd, { keep: true }); return 'game.timeScale = .25; game.after(1, () => game.timeScale = 1)'; },
  reset: () => { resetPads(); return "game.setView('iso'); game.resetCamera(); game.weather = null; game.lights.enabled = " + lit() + '; game.screen.filter = game.settings.filter; game.timeScale = 1'; }
};
/** use a pad (by its id): the call it ran, or null for no such pad */
function usePad(id) { const f = Object.hasOwn(PAD, id) && PAD[id]; if (!f) return null; RAN = { id, code: f() }; return RAN.code; }
/** the hall entered (its enter, after arrive): in the Rune Hall the view and the weather set again from the record (SLOW
 *  ended: the enter put the time back); out of it, RESET's restore */
function padsEnter() {
  if (SLOW_T || PADS.slow) slowEnd();
  if (!inHall(Math.floor(hero.x / T), Math.floor(hero.y / T))) { if (padsSet()) resetPads(); return; }
  if (PADS.view !== 'iso') game.setView(PADS.view);
  if (PADS.weather) game.weather = { kind: PADS.weather };
}
/** his step: out of the Rune Hall, RESET's restore */
function stepPads() { if (padsSet() && !inHall(Math.floor(hero.x / T), Math.floor(hero.y / T))) resetPads(); }
/** a pad's tip while he stands on the one he used: the call that ran ({code}: a value, never translated), and on a
 *  device the step-down has unlit, that LAMP lights nothing more this visit */
function padTip(id) {
  if (!RAN || RAN.id !== id) return null;
  return { title: say('front.pad.ran', { code: RAN.code }, 'Ran {code}'), text: id === 'lamp' && LIGHT.down ? say('front.pad.down', null, 'This device drew too slowly with the lights on: they stay off for this visit.') : '' };
}
/** the pads: a dark plate ringed in the runes' teal (RESET's in gold), its glyph; bright while he stands on it or what
 *  it set holds */
function drawPads(r) {
  r.decal(g => PADS_AT.forEach((d, i) => {
    const near = Math.hypot(hero.x - d.x, hero.y - d.y) < 9, on = d.id === 'lamp' ? LIGHT.lamp : d.id === 'turn' ? !!PADS.turn : d.id === 'view' ? PADS.view !== 'iso' : !!PADS[d.id];
    const c = d.id === 'reset' ? '#d9b77c' : RUNE_COL.on, k = near ? .95 : on ? .75 : .4;
    E.px.poly(g, r.groundPts(d.x, d.y, 6.5, 14, 0), '#1a2226'); r.groundRing(d.x, d.y, 6.5, c, k); r.groundRing(d.x, d.y, 4.5, c, k * .6);
    for (const [p, q] of runeStrokes(i + 7)) { const A = r.w(d.x + p[0] * .9, d.y + p[1] * .9, 0), B = r.w(d.x + q[0] * .9, d.y + q[1] * .9, 0); E.px.line(g, Math.round(A[0]), Math.round(A[1]), Math.round(B[0]), Math.round(B[1]), near || on ? RUNE_COL.blaze : c); }
  }));
}
/* ---------- the idle (A6): the hall's own clock (the engine keeps none), in game time, counted while the
 * hall shows with nothing open (no Shell screen, no opening) and set back to 0 by any input (an action pressed, a click
 * or a tap, a move held, the pointer moving, a zoom, the right stick), a walk or a swing under way, and the opening's
 * end. At 8 s the Wanderer runs Emberdeep's title kata in the air (no hits), from its first move; at 30 s the camera
 * tours the hall once (the road, the Gate, the Forge, the Vault when something stands in it, the Workshop, back to
 * him), the follow off and game.focus stepped at a fixed zoom with cam.smooth 0, as the opening's pan. Any input ends
 * either, the follow on again (and the hall's enter and exit). Neither while game.reduceMotion (read each step:
 * Settings can change it) ---------- */
/** the idle: t, its clock; mode, null, 'kata' or 'tour'; k, the kata's seconds; tour, the tour's leg and its seconds;
 *  toured, the tour played (once an idle); mouse, the pointer last seen; smooth, the cam.smooth the tour puts back */
const IDLE = { t: 0, mode: null, k: 0, tour: null, toured: false, mouse: '', smooth: .18 };
/** the kata's and the tour's seconds of idle, the kata's first move in its loop, the tour's stops (each a wing's, in
 *  cells: one whose wing holds nothing is passed by, as the Vault since v0.116.0 and the Workshop since v0.117.0; the
 *  road's, its stations along the Hall's north wall since v0.117.0), its pace (units a second) and its pause at each
 *  stop (s) */
const IDLE_AT = { kata: 8, tour: 30, moves: 3.2, stops: [['road', 32, 39], ['forge', 61, 48], ['vault', 61, 28], ['workshop', 8, 48]], pace: 140, hold: 1.2 };
/** the tour's stops this plan makes: those whose wing holds something */
const tourStops = () => IDLE_AT.stops.filter(([w]) => P.wings[w].length);
/** the title hero's kata, a 12 s pose loop (src/emberdeep/90-scenes.js:178-188, word for word: front-test group 10) */
function titleKata(t) {
  const k = t % 12;
  if (k >= 3.2 && k < 5.6) {   // each move stretched to 0.6 s so the eye can follow it
    const j = Math.floor((k - 3.2) / .6), S = E.move(KATA[j]).spec, tot = S.wind + S.active + S.recover, x = ((k - 3.2) % .6) / .6 * tot;
    const st = x < S.wind ? { spec: S, phase: 'wind', u: x / S.wind } : x < S.wind + S.active ? { spec: S, phase: 'active', u: (x - S.wind) / S.active } : { spec: S, phase: 'recover', u: (x - S.wind - S.active) / S.recover };
    return { attack: st, expr: st.phase === 'active' ? 'shout' : null };
  }
  if (k >= 5.6 && k < 7.6) return { stance: 'ready' };
  if (k >= 10) return { pose: 'cheer', expr: k < 11 ? 'shout' : 'smile' };
  return {};
}
/** the idle ended (any input, a screen, the hall's enter and exit): the tour's follow back on, the clock at 0 */
function idleEnd() {
  if (IDLE.mode === 'tour') { game.cam.smooth = IDLE.smooth; game.follow(hero); }
  IDLE.mode = null; IDLE.t = 0; IDLE.k = 0; IDLE.tour = null; IDLE.toured = false;
}
/** the idle's step (the hall's update, after his; open: a Shell screen is) */
function stepIdle(dt, open) {
  const I = game.input, m = I.mouse, mm = m && m.active ? m.cx + ',' + m.cy : '', mv = open ? [0, 0] : I.move();
  const busy = I.anyPressed() || !!I.clicked() || Math.hypot(mv[0], mv[1]) > .1 || mm !== IDLE.mouse || I.zoom() !== 1 || !!I.padAim || !!goal || CHAIN.busy;
  IDLE.mouse = mm;
  if (busy || open || game.reduceMotion) { if (IDLE.mode || busy) idleEnd(); return; }   // (a screen holds the clock)
  IDLE.t += dt;
  if (IDLE.mode) IDLE.k += dt;
  if (IDLE.t >= IDLE_AT.tour && !IDLE.toured) { IDLE.mode = 'tour'; IDLE.toured = true; IDLE.smooth = game.cam.smooth; IDLE.tour = { i: 0, t: 0, from: { x: game.cam.tx, y: game.cam.ty } }; game.follow(null); game.cam.smooth = 0; }
  else if (IDLE.t >= IDLE_AT.kata && !IDLE.mode) IDLE.mode = 'kata';
  if (IDLE.mode === 'tour') {   // a leg to the next stop, eased, then a pause there; the last back to him
    const R = IDLE.tour, stops = tourStops().map(([, cx, cy]) => at(cx, cy)).concat([hero]), to = stops[R.i], from = R.i ? stops[R.i - 1] : R.from;
    const dur = Math.max(2, Math.hypot(to.x - from.x, to.y - from.y) / IDLE_AT.pace), u = E.ease.inOutCubic(Math.min(1, (R.t += dt) / dur));
    game.focus(from.x + (to.x - from.x) * u, from.y + (to.y - from.y) * u, 16);
    if (R.t >= dur + IDLE_AT.hold) { R.i++; R.t = 0; }
    if (R.i >= stops.length) { game.cam.smooth = IDLE.smooth; game.follow(hero); IDLE.mode = 'kata'; IDLE.tour = null; }   // (once round: the kata again)
  }
}
/** the toy he is by, that USE works (99-start.js, before the places): { kind: 'brazier', i } a cold brazier beside him,
 *  { kind: 'pad', id } a pad under him, or null */
function toyNear() {
  for (let i = 0; i < COLD.length; i++) if (!(TOY.lit >> i & 1) && Math.hypot(hero.x - COLD[i].x, hero.y - COLD[i].y) < 24) return { kind: 'brazier', i };
  for (const d of PADS_AT) if (Math.hypot(hero.x - d.x, hero.y - d.y) < 9) return { kind: 'pad', id: d.id };
  return null;
}
/** USE on the toy he is by */
function useToy(t) { if (t.kind === 'brazier') lightBrazier(t.i); else usePad(t.id); }
/** the toys drawn (drawWorld, 20-world.js) */
function drawToys(r) { drawPads(r); drawDummies(r); drawCold(r); drawFinds(r); }
/** the toys' step, in the hall's update after his (the kata's, before his, is stepKata): the braziers' embers, the
 *  embers found, the pads' restore out of the Rune Hall */
function stepToys(dt) { stepCold(dt); stepFinds(); stepPads(); }
/* ---------- the toys' handle (99-start.js: __front.toys; src/front/DESIGN.md, Handles) and their bits in the session's
 * checksum (game.stateHash) and debug.snapshot() ---------- */
const toyHandle = {
  /** the kata: step, the chain's hit (0 slash, 1 backslash, 2 spin, 3 thrust; -1 before its first), and phase, that hit's
   *  ('wind', 'active', 'recover'; null when no hit swings) */
  get kata() { return { step: CHAIN.step, phase: CHAIN.busy ? CHAIN.current.phase : null }; },
  /** the dummies: where each stands (x, y), its lean (ax, ay) and the hits it has taken */
  get dummies() { return DUMMIES.map(d => ({ x: d.x, y: d.y, ax: d.body.ax, ay: d.body.ay, hits: d.hits })); },
  /** the cold braziers: where each stands (x, y) and whether it burns (lit); light(i), as USE beside it does (false if it
   *  burns already) */
  get braziers() { return COLD.map((b, i) => ({ x: b.x, y: b.y, lit: !!(TOY.lit >> i & 1) })); }, light: i => lightBrazier(i),
  /** the embers to find: where each lies (x, y) and whether it is found (got) */
  get embers() { return FINDS.map((e, i) => ({ x: e.x, y: e.y, got: !!(TOY.found >> i & 1) })); },
  /** the Ember Gate's fire: size (1, growing with the braziers lit and the embers found), roar (all six lit), roared and
   *  flared (the game time its roar, at the sixth brazier, and its flare, at the seventh ember, began this visit, or null) */
  get gate() { return { size: gateSize(), roar: TOY.lit === ALL_LIT, roared: TOY.roar, flared: TOY.flare }; },
  /** the pads' own record: view ('iso', 'threequarter'), turn (degrees), weather (a kind, or null), lamp (the rule's
   *  choice flipped), filter (null: the player's own), slow; use(pad), as USE on it does: the call it ran, or null */
  get pads() { return Object.assign({ lamp: LIGHT.lamp }, PADS); }, use: id => usePad(id),
  /** the idle: t, its clock (game seconds without input, nothing open); mode, null, 'kata' (from 8 s) or 'tour' (30 s);
   *  stops, the wing of each of the tour's stops, in order (an empty wing passed by) */
  get idle() { return { t: IDLE.t, mode: IDLE.mode, stops: tourStops().map(([w]) => w) }; }
};
/** the toys' state for the session's checksum: the kata's step and phase, the dummies' leans (hundredths), the braziers
 *  lit and the embers found (bitmasks), the pads' record, the idle's mode */
const toyHash = () => [CHAIN.step, CHAIN.busy ? CHAIN.current.phase : '', ...DUMMIES.flatMap(d => [Math.round(d.body.ax * 100), Math.round(d.body.ay * 100)]), TOY.lit, TOY.found, PADS.view, PADS.turn, PADS.weather || '', LIGHT.lamp ? 1 : 0, PADS.filter || '', PADS.slow ? 1 : 0, IDLE.mode || ''];
/** the toys for debug.snapshot(): the kata's step and phase, each dummy's hits, the braziers lit, the embers found, the
 *  pads' record, the idle's mode */
const toySnap = () => ({ kata: [CHAIN.step, CHAIN.busy ? CHAIN.current.phase : null], dummies: DUMMIES.map(d => d.hits), lit: TOY.lit, found: TOY.found, pads: Object.assign({ lamp: LIGHT.lamp }, PADS), idle: IDLE.mode });
