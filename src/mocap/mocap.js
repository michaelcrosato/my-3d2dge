/* =============================================================================
 * MOCAP  plays animation sets in the readable format (src/mocap/readable.js; written by tools/anim-import.mjs) on
 * my-3D2dge rigs. Load src/mocap/readable.js, this file and a set (src/mocap/sets/<set>.js, or one cut with
 * tools/anim-set.mjs) after the engine, each a <script>. (Mocap is also window.Mocap.)
 *
 * Play a clip on a Humanoid, by name (the clip player, rig.clips):
 *   Mocap.drive(rig, MOCAP.HERO);                      // once: the rig can play this set's clips, at its own build
 *   rig.clips.play('Victory');                         // a one-shot: fades in, plays once, lets go; a loop stays
 *   rig.clips.play('PickUp_Table', { mask: 'upper', speed: 1.5 });   // arms and chest only: the legs keep walking
 *   rig.clips.play('Death01', { hold: true });         // stays in its last pose (a fall) until stop() or the next play
 *   rig.clips.stop();                                  // lets go: the rig's own animation takes the body back
 *   rig.update(dt, state);                             // as always: it also steps the clip, so there is no clock to keep
 * play(name, options): speed (1), fade (seconds in, and across from the clip before it: .12; 0 = at once), out (seconds
 * to let go: .2), loop (the clip's own), hold, mask ('upper'), at (seconds into the clip to start from), blade (true:
 * a held sword follows the clip's fist), until ('move': lets go when the state's vx, vy say the body walks; or a
 * function of (state, rig)), then (what follows a one-shot: a clip's name, [name, options] or a function), cues
 * ([[seconds, fn], ...]: fn at that moment of the clip, each time round a loop: a footstep, the hit of a swing).
 * rig.clips reads back: name (the clip on the rig, or null), is(name), playing, time, dur, done (a one-shot has ended),
 * w (its weight, 0..1), moved ([forward, right] the clip carried the body this step, world units: add it to the body's
 * place, turned by its facing). stop(0) lets go at once.
 * play() starts the clip over each time it is called: call it once, when the move starts (on the key's press, or
 * if (!rig.clips.is('Victory')) rig.clips.play('Victory')), not every step; called every step it warns once.
 * Or name it in the rig's state: rig.update(dt, { ...state, clip: sitting ? 'Sitting_Idle_Loop' : null }) plays it
 * when the name changes and lets go on null (options: clip: [name, options]). A one-shot played over the state's loop
 * (rig.clips.play('Wave') while it sits) goes back into the loop at its end. A clip in the state that is no name (a
 * number: a gun's rounds) is the game's own and is left alone.
 * A clip owns the body until it ends or is stopped: a figure that walks off mid-clip slides, so stop() when it moves,
 * or play it with until: 'move'. A wrong name throws and says which names are close; lib.find('sit down') searches
 * names, tags and descriptions.
 * Choose a clip before writing the game: node tools/anim-find.mjs "sit down" searches every set; node tools/anim-strip.mjs
 * src/mocap/sets/hero.js --clips Victory draws its frames and says each in words (no browser); tools/anim-set.mjs cuts
 * the few a game plays into a small set of its own.
 *
 * Underneath (the player is made of these; a game may use them directly):
 *   const lib = Mocap.load(window.MOCAP.QUATERNIUS);   // a set: its clips, and the bodies they were measured on
 *   const clip = lib.clip('Dance_Loop');               // { name, dur, loop, tags, desc, keys }, or null
 *   const pose = lib.sample(clip, t);                  // Float32Array: every body point's f r z (mm), in-betweened
 *   const man = new Mocap.Mannequin(lib, { height: 34 });  man.draw(g, ox, oy, view, pose, facing)
 *   Mocap.drive(humanoid, lib)  then each step  humanoid.mocap = pose: the rig plays it at its own build.
 *     humanoid.mocapW (0..1) fades it in and out over the rig's own animation; humanoid.mocapMask = 'upper' plays
 *     only the chest, head and arms over the rig's own legs (an interaction while walking); humanoid.mocapBlade = true
 *     while the clip holds a sword (the blade follows the fist).
 * Points are in the rig's local frame: f = forward, r = right, z = up, centred on the root on the ground.
 * ============================================================================= */
const Mocap = (() => {
'use strict';
const E = My3D2dge, { px } = E, MR = MocapReadable;
const LIBS = new WeakMap();   // a set -> the library Mocap.drive(rig, set) made of it (one for every rig driven by that set)

/* ---- names: a wrong one says what is there ---- */
const plain = n => String(n).toLowerCase().replace(/[^a-z0-9]+/g, '');
/** how many letters apart two names are (a typing slip is one or two) */
const apart = (a, b) => {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const q = d[j]; d[j] = Math.min(q + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } }
  return d[b.length];
};
/** the names closest to one that is not there, nearest first: the same letters in another case or spacing, names that
 *  hold it or its words, then names a few letters off */
function nearNames(names, name, top = 3) {
  const q = plain(name), words = String(name).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const scored = names.map(n => {
    const p = plain(n), d = apart(q, p);
    const s = p === q ? 0 : p.includes(q) || (q.length > 3 && q.includes(p)) ? 1 : words.length && words.every(w => p.includes(w)) ? 2 : d <= Math.max(2, q.length * .34) ? 3 + d : 99;
    return [s, n];
  }).filter(e => e[0] < 99).sort((a, b) => a[0] - b[0] || a[1].length - b[1].length);
  return scored.slice(0, top).map(e => e[1]);
}
/** the error for a clip name that is not in a set: the names close to it, and how to look for more */
function noClip(lib, name, where) {
  const like = typeof name === 'string' ? nearNames(lib.names, name) : [], n = lib.names.length;
  return new Error('Mocap: ' + where + ': ' + (typeof name === 'string' ? 'no clip "' + name + '" in the set ' + lib.set.set : 'needs a clip or its name, got ' + (name === null ? 'null' : typeof name) + ' (lib.clip(name) gives null for a name that is not in the set)') + '.'
    + (like.length ? ' Did you mean ' + like.map(l => '"' + l + '"').join(' or ') + '?' : '')
    + ' ' + lib.set.set + ' has ' + n + ' clip' + (n === 1 ? '' : 's') + (n <= 24 ? ': ' + lib.names.join(', ') : ' (lib.names lists them)') + '. lib.find("words") searches names, tags and descriptions.');
}

/* ---- sets ---- */
/**
 * Every clip is rebuilt on the first library's proportions (the format does not depend on size); each keeps how its own
 * library bends the spine, since the key poses were measured that way.
 */
function load(set, where = 'Mocap.load(set)') {
  if (!set || !set.clips || !set.sources) {
    const have = typeof MOCAP !== 'undefined' && MOCAP ? Object.keys(MOCAP) : [];
    throw new Error(where + ' needs an animation set, got ' + (set === null ? 'null' : typeof set) + ". A set's script defines it (src/mocap/sets/hero.js defines MOCAP.HERO): load readable.js, mocap.js and the set after the engine and before the game. "
      + (have.length ? 'Loaded sets: ' + have.map(k => 'MOCAP.' + k).join(', ') : 'No set is loaded') + '.');
  }
  const P = MR.P, idx = MR.IDX, ids = Object.keys(set.sources), base = set.sources[ids[0]].rest, rests = {};
  for (const id of ids) rests[id] = Object.assign({}, base, { spineW: set.sources[id].rest.spineW, neckW: set.sources[id].rest.neckW });
  const meta = c => ({ name: c.clip, fps: set.fps, n: Math.round(c.dur * set.fps) + 1 }), clips = {};
  for (const [name, c] of Object.entries(set.clips)) clips[name] = Object.assign(meta(Object.assign({ clip: name }, c)), c);
  const restOf = c => rests[c.src] || base;
  const lib = { set, P, idx, clips, names: Object.keys(clips), fps: set.fps, body: set.body, rest: base, points: MR.POINTS };
  lib.clip = name => clips[name] || null;
  /** the clip for a name, or the clip itself; a name that is not in the set throws, naming the ones close to it */
  lib.need = (clip, where = 'lib.need(name)') => { const c = typeof clip === 'string' ? clips[clip] : clip; if (!c || !c.keys) throw noClip(lib, clip, where); return c; };
  /** the pose at time t (seconds) of a clip or a clip's name: key poses in-betweened, loops wrap, one-shots hold their last pose */
  lib.sample = (clip, t, out = new Float32Array(P * 3)) => { clip = lib.need(clip, 'lib.sample(clip, t)'); MR.pose(restOf(clip), clip, t, out); out.src = clip.src; return out; };   // (src: whose rest it is measured against)
  /** a clip that travels: how far it has carried the body at time t ([forward, right] mm), or null */
  lib.moveAt = (clip, t) => { clip = lib.need(clip, 'lib.moveAt(clip, t)'); return MR.moveAt(restOf(clip), clip, t); };
  /** the clips that fit some words, best first: lib.find('sit down') -> names. Each word counts where it is found: a tag
   *  most, then the name, then the description; clips that hold every word come before those that hold some */
  lib.find = (words, top = 8) => {
    const ws = String(words).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    return lib.names.map(n => {
      const c = clips[n], tags = (c.tags || []).map(t => String(t).toLowerCase()), name = n.toLowerCase(), desc = String(c.desc || '').toLowerCase();
      let hit = 0, score = 0;
      for (const w of ws) { const s = (tags.includes(w) ? 4 : tags.some(t => t.includes(w)) ? 3 : 0) + (name.includes(w) ? 2 : 0) + (desc.includes(w) ? 1 : 0); if (s) hit++; score += s; }
      return [hit, score, n];
    }).filter(e => e[0]).sort((a, b) => b[0] - a[0] || b[1] - a[1] || a[2].localeCompare(b[2])).slice(0, top).map(e => e[2]);
  };
  /** swap in an edited clip (readable text a person or a model changed); the original is kept for restore() */
  const originals = {};
  lib.replace = (name, edited) => { if (!originals[name]) originals[name] = clips[name]; clips[name] = Object.assign({}, originals[name], edited, { name, keys: edited.keys }); return clips[name]; };
  lib.restore = name => { if (originals[name]) { clips[name] = originals[name]; delete originals[name]; } return clips[name]; };
  lib.edited = name => !!originals[name];
  /** the clip as the text a model reads (its header and its key poses) */
  lib.text = clip => { const o = { clip: clip.clip || clip.name }; for (const k of ['src', 'take', 'orig', 'dur', 'loop', 'tags', 'desc']) if (clip[k] !== undefined) o[k] = clip[k]; o.keys = clip.keys; return MR.text(o); };
  /** where a clip came from: its library's label, origin and license (from the set's sources), the clip it was made from,
   *  and (a capture database's) the take and the stretch of it: '13_29 2.30-3.42' */
  lib.origin = clip => { const s = set.sources[clip.src] || {}; return { src: clip.src, label: s.label || clip.src, origin: s.origin || '', license: s.license || '', url: s.url || '', orig: clip.orig || null, take: clip.take || null }; };
  /** a pose blended from a to b (crossfades between clips) */
  lib.blend = (a, b, k, out = new Float32Array(P * 3)) => { for (let i = 0; i < P * 3; i++) out[i] = a[i] + (b[i] - a[i]) * k; out.src = (k < .5 ? a : b).src; return out; };
  lib.pt = (pose, name) => { const i = idx[name] * 3; return [pose[i], pose[i + 1], pose[i + 2]]; };
  lib.error = MR.error;
  return lib;
}

/* ---- the look-alike mannequin: shaded capsules in the source model's proportions, with its joint bands ---- */
const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const add3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
class Mannequin {
  /** o: { height: world units tall (34), main: '#e8aa3a', joint: '#aa66db' } (the colors of the source model's two materials) */
  constructor(lib, o = {}) {
    this.lib = lib; this.o = Object.assign({ height: 34, main: '#e8aa3a', joint: '#aa66db' }, o);
    this.k = this.o.height / ((lib.body && lib.body.height) || 1829);   // world units per mm
    this._ops = [];
  }
  /**
   * draw the pose into g with (ox, oy) = the projected root. Every part is a capsule between two body points,
   * sorted by true camera depth, drawn dark-then-lit like the engine's HD rigs.
   */
  draw(g, ox, oy, view, pose, facing = 0) {
    const L = this.lib, o = this.o, k = this.k, ca = Math.cos(facing), sa = Math.sin(facing), sc = view.scale;
    const pt = name => L.pt(pose, name);
    const S = p => { const wx = (p[0] * ca - p[1] * sa) * k, wy = (p[0] * sa + p[1] * ca) * k, wz = p[2] * k; return [ox + view.ax * wx + view.ay * wy, oy + view.bx * wx + view.by * wy + view.bz * wz, view.dx * wx + view.dy * wy + view.dz * wz]; };
    const R = mm => mm * k * sc;   // a radius in mm -> screen pixels
    const ops = this._ops; ops.length = 0;
    const main = E.tones(o.main), joint = E.tones(o.joint);
    // centre depth of the body: parts behind it are drawn a touch darker (the far arm and leg)
    const mid = S(pt('spine1'))[2];
    const capsule = (A, B, ra, rb, col, dx = 0, dy = 0) => {
      const ax = A[0] + dx, ay = A[1] + dy, bx = B[0] + dx, by = B[1] + dy, vx = bx - ax, vy = by - ay, l = Math.hypot(vx, vy);
      if (l > .01) { const nx = -vy / l, ny = vx / l; px.poly(g, [[ax + nx * ra, ay + ny * ra], [bx + nx * rb, by + ny * rb], [bx - nx * rb, by - ny * rb], [ax - nx * ra, ay - ny * ra]], col); }
      px.disc(g, ax, ay, Math.max(.5, ra - .3), col); px.disc(g, bx, by, Math.max(.5, rb - .3), col);
    };
    // a shaded part: dark silhouette, the base color shifted toward the light (upper left), a soft highlight
    const part = (a, b, ra, rb, T, bias = 0) => {
      const A = S(a), B = S(b), pa = R(ra), pb = R(rb), far = (A[2] + B[2]) * .5 < mid - 2 * k * 60;
      ops.push({ d: (A[2] + B[2]) * .5 + bias, f: () => {
        capsule(A, B, pa, pb, far ? T.deep : T.sh);
        capsule(A, B, Math.max(.5, pa - .9), Math.max(.5, pb - .9), far ? T.sh : T.base, -.5, -.6);
        if (pa > 2.2 && !far) capsule(A, B, pa * .32, pb * .32, T.lt, -pa * .38, -pa * .42);
      } });
    };
    // a ring painted round a limb (the second material): a straight-edged stripe across the capsule, no round ends,
    // so a thin band reads as a band from every side. Seen end-on (the limb points at the camera) it is hidden.
    const band = (a, b, t0, t1, ra, rb, T) => {
      const A = S(lerp3(a, b, t0)), B = S(lerp3(a, b, t1)), axis = S(a), end = S(b), vx = end[0] - axis[0], vy = end[1] - axis[1], l = Math.hypot(vx, vy);
      if (l < R(Math.max(ra, rb)) * .5) return;
      const nx = -vy / l, ny = vx / l, wa = R(ra + (rb - ra) * t0) + .2, wb = R(ra + (rb - ra) * t1) + .2;
      ops.push({ d: (axis[2] + end[2]) * .5 + .02, f: () => {
        const q = (w0, w1, dx, dy) => [[A[0] + nx * w0 + dx, A[1] + ny * w0 + dy], [B[0] + nx * w1 + dx, B[1] + ny * w1 + dy], [B[0] - nx * w1 + dx, B[1] - ny * w1 + dy], [A[0] - nx * w0 + dx, A[1] - ny * w0 + dy]];
        px.poly(g, q(wa, wb, 0, 0), T.sh); px.poly(g, q(Math.max(.5, wa - .9), Math.max(.5, wb - .9), -.5, -.6), T.base);
      } });
    };

    const pelvis = pt('pelvis'), sp1 = pt('spine1'), sp2 = pt('spine2'), chest = pt('chest'), neck = pt('neck'), head = pt('head'), top = pt('headTop'), face = pt('faceF'), chestF = pt('chestF');
    const fwdC = norm3(sub3(chestF, chest)), fwdH = norm3(sub3(face, head));
    // legs: thigh, shin, foot (heel to ball), toes; purple at the hip, knee and ankle
    for (const s of ['L', 'R']) {
      const hip = pt('hip' + s), knee = pt('knee' + s), ank = pt('ankle' + s), b = pt('ball' + s), toe = pt('toe' + s);
      const heel = add3(lerp3(ank, b, -.28), [0, 0, -1], 45);
      part(hip, knee, 80, 60, main); band(hip, knee, .02, .1, 80, 62, joint);
      part(knee, ank, 56, 40, main); band(knee, ank, .86, 1, 56, 41, joint);
      band(hip, knee, .9, 1, 80, 60, joint); band(knee, ank, 0, .1, 56, 40, joint);   // the knee ring
      part(heel, b, 44, 40, main, .005); part(b, toe, 38, 28, main, .006);
    }
    // torso: pelvis, a waist band, belly, a broad chest that runs shoulder to shoulder
    const shL = pt('shL'), shR = pt('shR'), clL = pt('clavL'), clR = pt('clavR');
    part(pt('hipL'), pt('hipR'), 92, 92, main, -.01);
    part(pelvis, sp1, 118, 112, main);
    part(sp1, sp2, 104, 112, main);
    band(sp1, sp2, .1, .26, 108, 112, joint);
    const pecL = add3(lerp3(chest, shL, .38), fwdC, 22), pecR = add3(lerp3(chest, shR, .38), fwdC, 22), up = norm3(sub3(neck, sp2));
    part(sp2, add3(chest, up, 40), 122, 132, main);
    part(add3(pecL, up, -30), add3(pecR, up, -30), 112, 112, main, .01);
    // neck (purple) and an egg-shaped head: a narrow jaw forward, a round crown
    part(add3(neck, up, -20), lerp3(head, top, .25), 48, 46, joint);
    const jaw = add3(lerp3(head, top, .3), fwdH, 26), crown = lerp3(head, top, .64);
    part(jaw, crown, 70, 96, main, .02);
    // arms: shoulder cap, upper arm, forearm, fist; purple elbow and wrist
    for (const s of ['L', 'R']) {
      const cl = s === 'L' ? clL : clR, sh = s === 'L' ? shL : shR, el = pt('elbow' + s), wr = pt('wrist' + s), kn = pt('knuck' + s), fist = pt('fist' + s);
      part(lerp3(cl, sh, .45), sh, 62, 68, main);
      part(sh, el, 62, 46, main); band(sh, el, .9, 1, 62, 46, joint);
      part(el, wr, 46, 34, main); band(el, wr, 0, .1, 46, 34, joint); band(el, wr, .86, 1, 46, 35, joint);
      part(wr, lerp3(kn, fist, .5), 36, 38, main, .005);
    }
    ops.sort((a, b) => a.d - b.d);
    for (const op of ops) op.f();
  }
}

/* ---- retarget onto a Humanoid: the clip's directions, the rig's own bone lengths, feet planted with IK ---- */
const V = E.V3;
const DRIVEN = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'shC', 'shL', 'shR', 'head', 'elbowL', 'elbowR', 'handL', 'handR', 'bladeDir'];
const UPPER = ['shC', 'shL', 'shR', 'head', 'elbowL', 'elbowR', 'handL', 'handR', 'bladeDir'];
const turn = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]]; };   // about the up axis
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** a frame from an up and a forward direction: 3x3, row-major, columns forward, right, up (the rig's f r z) */
function frame3(up, fwd) {
  const u = V.norm(up); let f = V.sub(fwd, V.mul(u, V.dot(fwd, u)));
  if (Math.hypot(f[0], f[1], f[2]) < 1e-6) f = Math.abs(u[0]) < .9 ? V.sub([1, 0, 0], V.mul(u, u[0])) : V.sub([0, 1, 0], V.mul(u, u[1]));
  f = V.norm(f); const r = cross(u, f);
  return [f[0], r[0], u[0], f[1], r[1], u[1], f[2], r[2], u[2]];
}
/** how far a part has turned from its rest: the frame now (up, forward) times the library's rest frame for it (rest: its
 *  forward, right and up, measured on the T-pose), so a part held as it stands at rest reads upright, whatever the library */
function tiltFrom(up, fwd, rest) {
  const C = frame3(up, fwd); if (!rest) return C;
  const T = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) T[i * 3 + j] = C[i * 3] * rest[0][j] + C[i * 3 + 1] * rest[1][j] + C[i * 3 + 2] * rest[2][j];
  return T;
}
/** a frame turned a about the up axis, and eased toward upright by w (0 = upright, 1 = the frame) */
function frameMix(m, a, w) {
  const col = i => turn([m[i], m[i + 3], m[i + 6]], a), f = col(0), u = col(2);
  return w >= 1 ? frame3(u, f) : frame3(V.lerp([0, 0, 1], u, w), V.lerp([1, 0, 0], f, w));
}
/* ---- the clip player: a driven rig's clips by name (rig.clips), stepped by rig.update ---- */
const OPTS = ['speed', 'fade', 'out', 'loop', 'hold', 'mask', 'at', 'blade', 'until', 'then', 'cues'];
const UNTIL = { move: s => Math.hypot(s.vx || 0, s.vy || 0) > 12 };   // (walking: an enemy's slowest walk is about 25 units a second)
const smooth = w => w * w * (3 - 2 * w);
// the frame's switch (state frame, else the rig's option, else E.style.frame): with it a clip of the whole body, played with no
// until, lets go by itself when the body walks, strikes, aims or casts. (Not one that holds its last pose, or that travels)
const framed = (rig, s) => !!(s && s.frame !== undefined ? s.frame : rig.o.frame !== undefined ? rig.o.frame : (E.style || {}).frame);
const busy = s => !!s && (UNTIL.move(s) || !!s.attack || !!s.point || s.pose === 'cast');
// does it carry the body somewhere? (by the tools' measure: a fifth of the hip height and more. Less is a sway on the spot)
const goes = c => !!c.keys[0].root && c.keys.some(k => Math.hypot(k.root[0] - c.keys[0].root[0], k.root[1] - c.keys[0].root[1]) >= 20);
const yields = (c, o) => o.until === undefined && !o.mask && !o.hold && !goes(c);
/**
 * A driven rig's clip player (rig.clips; Mocap.drive makes it). rig.update(dt, state) steps it: it keeps the clip's
 * clock, fades it in over the rig's own animation and out again, crosses from one clip into the next, and hands the
 * rig each step's pose. Read back: name (the clip on the rig, or null), playing (true until it ends or is told to let
 * go), time (seconds into the clip), dur, speed (set it to change pace; 0 pauses), done (a one-shot has reached its
 * end), w (its weight over the rig's own animation, 0..1), moved ([forward, right] a travelling clip carried the body
 * this step, in world units along the rig's facing; [0, 0] for a clip that stays in place).
 */
class Player {
  constructor(rig, lib) {
    this.rig = rig; this.lib = lib; this.name = null; this.time = 0; this.dur = 0; this.speed = 1; this.done = false; this.w = 0; this.moved = [0, 0];
    this._k = null; this._key = null; this._keyO = {}; this._named = null; this._again = 0; this._pose = new Float32Array(lib.P * 3);
  }
  /** true while a clip runs and has not been told to let go (a one-shot that ended and fades out is no longer playing) */
  get playing() { return !!this._k && !this._k.out; }
  /** is this clip the one playing? (false once it lets go) */
  is(name) { return this.playing && this.name === name; }
  /**
   * play a clip by name, from its start, crossing over from whatever clip is on the rig. Options (all optional):
   *   speed 1        how fast (2 = twice as fast; rig.clips.speed changes it while it plays)
   *   fade .12       seconds to fade in over the rig's own animation, and to cross from the clip before it (0 = at once)
   *   out .2         seconds to let go at its end, or on stop()
   *   loop           the clip's own (a clip named ..._Loop loops); true goes round, false plays a loop once
   *   hold false     a one-shot stays in its last pose (a fall, sitting down) until stop() or the next play
   *   mask           'upper': only the chest, head and arms, over the rig's own legs (a reach while walking)
   *   at 0           seconds into the clip to start from
   *   blade false    a held sword follows the clip's fist (a sword clip); otherwise it keeps the rig's own angle
   *   until          lets go by itself: 'move' when the state's vx, vy say the body walks, or a function (state, rig) => true.
   *                  Left out, the clip has the body until it ends; with the frame on (state frame, the rig's option frame, or
   *                  E.style.frame) one of the whole body lets go as the body walks, strikes, aims or casts (null: never)
   *   then           what follows a one-shot: a clip's name, [name, options], or a function (player) (it may play, or start
   *                  anything of the game's); with hold it runs once when the clip reaches its end
   *   cues           [[seconds, fn], ...]: fn(player) as the clip passes that moment (each time round a loop)
   * Returns the player. A name that is not in the set, or an option that is not one of these, throws and says what is.
   */
  play(name, o = {}) {
    const L = this.lib, c = L.need(name, 'rig.clips.play(name)'), was = this._k;
    if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('Mocap: rig.clips.play("' + c.name + '", options): options is an object, such as { speed: 1.5, mask: "upper" }');
    for (const key of Object.keys(o)) if (!OPTS.includes(key)) throw new Error('Mocap: rig.clips.play("' + c.name + '") has no option "' + key + '". Options: ' + OPTS.join(', '));
    if (o.mask && o.mask !== 'upper') throw new Error('Mocap: rig.clips.play("' + c.name + '"): mask is "upper" (the chest, head and arms over the rig\'s own legs) or left out, not ' + JSON.stringify(o.mask));
    const until = typeof o.until === 'string' ? UNTIL[o.until] : o.until;
    if (o.until && typeof until !== 'function') throw new Error('Mocap: rig.clips.play("' + c.name + '"): until is "move" or a function (state, rig) => true, not ' + JSON.stringify(o.until));
    for (const cue of o.cues || []) if (!Array.isArray(cue) || typeof cue[0] !== 'number' || typeof cue[1] !== 'function') throw new Error('Mocap: rig.clips.play("' + c.name + '"): cues is [[seconds, fn], ...], such as [[.3, () => hit()]]');
    // played again step after step, a clip starts over each time and never moves: say so once (the usual slip)
    this._again = was && was.c === c && !was.out && was.n <= 1 ? this._again + 1 : 0;
    if (this._again >= 3) E.warn('clips-every-step', 'rig.clips.play("' + c.name + '") is called every step, so the clip starts over each time and stays on its first pose. Call it once, when it should start (if (!rig.clips.is("' + c.name + '")) rig.clips.play("' + c.name + '")), or name it in the state and it plays while it is named: rig.update(dt, { ...state, clip: "' + c.name + '" })');
    const fade = o.fade === undefined ? .12 : Math.max(0, o.fade), from = was && this.w > 0 && fade > 0 ? Float32Array.from(this._pose) : null;
    this._k = { c, n: 0, t: o.at || 0, fade, out: false, outT: o.out === undefined ? .2 : Math.max(0, o.out), loop: o.loop === undefined ? !!c.loop : !!o.loop, hold: !!o.hold, mask: o.mask || null, blade: !!o.blade,
      until, yields: yields(c, o), then: o.then, cues: o.cues || null, from, mix: from ? fade : 0, ended: false };
    this.name = c.name; this.dur = c.dur; this.time = this._k.t; this.speed = o.speed === undefined ? 1 : o.speed; this.done = false;
    if (!was || fade <= 0) this.w = fade <= 0 ? 1 : 0;   // (crossing from a clip keeps its weight)
    return this;
  }
  /** let go: the clip fades out over `fade` seconds (the play's out, unless given) and the rig's own animation takes the
   *  body back; stop(0) lets go at once */
  stop(fade) {
    const k = this._k; if (!k) return this;
    if (fade !== undefined) k.outT = Math.max(0, fade);
    k.out = true;
    if (k.outT <= 0) this._free();
    return this;
  }
  /** let go at once and forget the clip the state named (rig.snap's); named: the state's clip, on at once at its full weight */
  snap(named, s) {
    this._k = null; this._key = null; this._keyO = {}; this._named = null; this._again = 0; this.moved[0] = this.moved[1] = 0; this.done = false; this.speed = 1; this._free();
    if (typeof named !== 'string' && !Array.isArray(named)) return this;
    const name = Array.isArray(named) ? named[0] : named, o = (Array.isArray(named) && named[1]) || {};
    if (framed(this.rig, s) && busy(s) && yields(this.lib.need(name, 'state clip'), o)) return this;   // (the frame's rule)
    this.play(name, Object.assign({}, o, { fade: 0 })); this._key = name; this._keyO = o; return this;
  }
  _free() {
    const rig = this.rig; this._k = null; this.name = null; this.w = 0; this.time = 0; this.dur = 0;
    rig.mocap = null; rig.mocapW = 1; rig.mocapMask = null; rig.mocapBlade = false;
  }
  /** the state's own word (rig.update(dt, { clip })): a new name plays it, null lets go; the same name changes nothing */
  _want(v) {
    const name = Array.isArray(v) ? v[0] : v || null;
    if (name === this._key) return;
    this._key = name; this._keyO = (Array.isArray(v) && v[1]) || {};
    if (name) this.play(name, this._keyO); else this.stop();
  }
  // the state's clip of this step, by the frame's rule: it too lets go as the body walks or strikes, and comes back as it stands (one that had run
  // to its end stays over). It never takes with it a clip that plays over it. Returns the clip the state still has on
  _stateClip(want, s) {
    const name = want ? Array.isArray(want) ? want[0] : want : null, o = (Array.isArray(want) && want[1]) || {}, over = this.playing && this.name !== name;
    if (name && framed(this.rig, s) && busy(s) && !(this._key === name && this.done) && yields(this.lib.need(name, 'state clip'), o)) {
      if (over) this._key = ''; else this._want(null);   // ('': let go of under a clip that plays over it)
      return null;
    }
    if (name && over && this._key === '') { this._key = name; this._keyO = o; }   // (back under it: that one goes on into it at its end, as ever)
    else this._want(want);
    return want;
  }
  /** one step of the clip, before the rig poses itself: its clock, its cues, its end, its weight, and the pose for the rig */
  _advance(dt, s) {
    let k = this._k; const rig = this.rig, L = this.lib, mv = this.moved; mv[0] = mv[1] = 0;
    if (!k) return;
    k.n++;   // (steps since it was played)
    if (!k.out && (k.until ? k.until(s || {}, rig) : k.yields && framed(rig, s) && busy(s))) { this.stop(); if (!(k = this._k)) return; }
    const c = k.c, dur = c.dur, t0 = k.t, t1 = k.t = t0 + dt * this.speed, last = c.loop ? dur - 1e-6 : dur;   // (a loop's own last moment: at dur itself it reads as its start)
    const at = t => k.loop && dur > 0 ? ((t % dur) + dur) % dur : Math.min(Math.max(0, t), last);
    // how far a travelling clip carried the body this step (its root, in the rig's own size), round a loop's seam too
    const root = c.keys[0].root && !k.mask ? t => L.moveAt(c, at(t)) : null;
    if (root && t1 !== t0) {
      const a = root(t0), b = root(t1), turns = k.loop && dur > 0 ? Math.floor(t1 / dur) - Math.floor(t0 / dur) : 0;
      const lap = turns ? [L.moveAt(c, dur - 1e-6), L.moveAt(c, 0)] : null, m = rig.o.hipZ / L.rest.hipZ * (rig.o.size || 1);   // (a lap: from the loop's first pose to its last)
      mv[0] = (b[0] - a[0] + (lap ? (lap[0][0] - lap[1][0]) * turns : 0)) * m; mv[1] = (b[1] - a[1] + (lap ? (lap[0][1] - lap[1][1]) * turns : 0)) * m;
    }
    // cues: each as the clip passes its moment ([t0, t1), and every time round a loop)
    if (k.cues && t1 > t0) {
      const fire = (a, b) => { for (const cue of k.cues) if (cue[0] >= a && cue[0] < b) cue[1](this); };
      if (k.loop && dur > 1e-6) { let a = at(t0), left = t1 - t0; while (left > 1e-9) { const b = Math.min(dur, a + left); fire(a, b); left -= b - a; a = b >= dur ? 0 : b; } }
      else fire(t0, Math.min(t1, dur + 1e-9));
      if (this._k !== k) return this._k ? this._advance(0, s) : undefined;   // (a cue played another clip, or stopped this one at once)
    }
    this.time = at(t1);
    // a one-shot's end: what follows it (then), or it lets go; with hold it stays in its last pose
    if (!k.loop && t1 >= dur && !k.ended) {
      k.ended = true; this.done = true;
      const key = this._named, back = key && key !== c.name && k.then === undefined ? L.clip(key) : null;   // (a one-shot played over the loop the state names goes back into it)
      const then = back && (this._keyO.loop === undefined ? back.loop : this._keyO.loop) ? [key, this._keyO] : k.then;
      if (typeof then === 'function') then(this); else if (then) this.play(Array.isArray(then) ? then[0] : then, (Array.isArray(then) && then[1]) || {});
      if (this._k !== k) return this._k ? this._advance(0, s) : undefined;   // one clip runs into the next
      if (!k.hold) k.out = true;
    }
    this.w = k.out ? (k.outT > 0 ? this.w - dt / k.outT : 0) : k.fade > 0 ? Math.min(1, this.w + dt / k.fade) : 1;
    if (this.w <= 0) return this._free();
    const pose = L.sample(c, at(t1), this._pose);
    if (k.from) { k.mix -= dt; if (k.mix <= 0) k.from = null; else L.blend(k.from, pose, smooth(1 - k.mix / k.fade), pose); }
    rig.mocap = pose; rig.mocapW = smooth(Math.min(1, this.w)); rig.mocapMask = k.mask; rig.mocapBlade = k.blade;
  }
}

// a set's library, made once; a library as it is
function libOf(lib, who) {
  if (lib && lib.sample) return lib;
  if (!(lib && lib.clips && LIBS.has(lib))) { const set = lib; lib = load(set, who); LIBS.set(set, lib); return lib; }
  return LIBS.get(lib);
}
/**
 * Mocap.action(set, name, o): a clip as an entry of E.ACTIONS, under the same contract as a pose written by hand (the
 * engine's section 11c): E.ACTIONS.drink = Mocap.action(MOCAP.HERO, 'Drink', { mask: 'arm', until: 'jump', on: { clip: ... } }),
 * then hero.play('drink') or rig.play('drink'). o: any field of an entry. beats: names for its moments, [[name, seconds], ...],
 * which stretch the clip to their sum; left out it has one, 'clip', as long as the clip is. loop: the clip's own. blade: true
 * lets a held sword follow the clip's fist. side: the hand the clip itself uses, -1 for a left-handed one; played for the other hand
 * it is the clip in a mirror. The figure needs no Mocap.drive for it. A travelling clip stays on the spot.
 */
function action(set, name, o = {}) {
  const lib = libOf(set, 'Mocap.action(set, name)'), c = lib.need(name, 'Mocap.action(set, name)'), buf = new Float32Array(lib.P * 3), last = c.loop ? c.dur - 1e-6 : c.dur;
  const { blade, ...e } = o, part = !e.mask || e.mask === 'all' ? false : e.mask === 'upper' ? true : 'limb', own = o.side < 0 ? -1 : 1; let other = null;
  return Object.assign({ beats: [['clip', c.dur]], loop: !!c.loop, pose: (J, w, rig, A) => lay(rig, lib, lib.sample(A.side === own ? c : other || (other = MR.mirror(c)), Math.min(last, A.all * c.dur), buf), w, part, !!blade, rig.spin || 0) }, e);
}
// a sampled pose laid over a rig's joints by w (0..1): the chest, head and arms alone (upper), or the whole body; upper 'limb': the arms and the
// head as they hang from the rig's own shoulders, for a mask that leaves those alone. blade: a held sword
// follows the fist. own: the rig's own turn this step, which the clip's heading takes over from as it fades in
function lay(rig, lib, pose, w, upper, blade, own) {
  const R = lib.rest, hipH = R.hipZ, ankleH = R.ankleZ, legSrc = R.thigh + R.shin, armSrc = R.up + R.fore + R.fist * .6, o = rig.o, J = rig.J, k = o.hipZ / hipH;
  // the body's heading: where the chest faces, flat on the floor. The rig turns to it, so the clip is read in a frame
  // turned with the body. A chest that faces up or down (lying, bent double) has no heading to trust: the rig faces ahead
  let yaw = 0;
  if (!upper) {
    const c = lib.pt(pose, 'chest'), cf = lib.pt(pose, 'chestF'), fx = cf[0] - c[0], fy = cf[1] - c[1], fl = Math.hypot(fx, fy);
    const trust = Math.max(0, Math.min(1, (fl / (Math.hypot(fx, fy, cf[2] - c[2]) || 1) - .3) / .3));
    if (trust > 0) yaw = Math.atan2(fy, fx) * trust;
  }
  const pt = yaw ? n => turn(lib.pt(pose, n), -yaw) : n => lib.pt(pose, n);
  const keep = w < 1 ? {} : null; if (keep) for (const key of DRIVEN) keep[key] = J[key] && J[key].slice();
  const mid = (a, b) => V.lerp(pt(a), pt(b), .5), hipsS = mid('hipL', 'hipR'), shS = mid('shL', 'shR');
  if (!upper) {
    // a clip that dips below the ground (an in-place jump's pointed toes, a zombie climbing out of a grave) is lifted
    // until its lowest point stands on it: the floor here hides nothing beneath it
    let lo = 0; for (let i = 2; i < pose.length; i += 3) if (pose[i] < lo) lo = pose[i];
    const hipC = V.add(V.mul(hipsS, k), [0, 0, -lo * k]), across = V.norm(V.sub(pt('hipR'), pt('hipL')));
    J.hipC = hipC; J.hipL = V.add(hipC, V.mul(across, -o.hipHalf)); J.hipR = V.add(hipC, V.mul(across, o.hipHalf));
    const legK = (o.legUpper + o.legLower) / legSrc;
    for (const s of ['L', 'R']) {
      const hip = J['hip' + s], hipSrc = pt('hip' + s), ank = pt('ankle' + s), knee = pt('knee' + s);
      const footSrc = V.sub(ank, [0, 0, ankleH * Math.min(1, Math.max(0, 1 - (ank[2] - ankleH) / 300))]);   // the sole, not the ankle, touches the ground
      let foot = V.add(hip, V.mul(V.sub(footSrc, hipSrc), legK)); if (foot[2] < 0) foot = [foot[0], foot[1], 0];
      const hint = V.norm(V.sub(knee, V.lerp(hipSrc, ank, .5)));
      const [kn, ft] = E.ik3(hip, foot, o.legUpper, o.legLower, hint); J['knee' + s] = kn; J['foot' + s] = ft;
    }
  }
  if (upper !== 'limb') J.shC = V.add(J.hipC, V.mul(V.norm(V.sub(shS, hipsS)), o.torso));
  const sAcross = V.norm(V.sub(pt('shR'), pt('shL')));
  if (upper !== 'limb') { J.shL = V.add(J.shC, V.mul(sAcross, -o.shoulderHalf)); J.shR = V.add(J.shC, V.mul(sAcross, o.shoulderHalf)); }
  const headC = V.lerp(pt('head'), pt('headTop'), .45);
  J.head = V.add(J.shC, V.mul(V.norm(V.sub(headC, shS)), o.neck + o.headR));
  const armK = (o.armUpper + o.armLower) / armSrc;
  for (const s of ['L', 'R']) {
    const sh = J['sh' + s], shSrc = pt('sh' + s), fist = pt('fist' + s), el = pt('elbow' + s);
    const hand = V.add(sh, V.mul(V.sub(fist, shSrc), armK));
    const hint = V.norm(V.sub(el, V.lerp(shSrc, fist, .5)));
    const [e, h] = E.ik3(sh, hand, o.armUpper, o.armLower, hint); J['elbow' + s] = e; J['hand' + s] = h;
  }
  // a sword in a fist runs along the knuckles, out past the index finger (otherwise the blade keeps its resting angle)
  if (blade) J.bladeDir = V.norm(V.sub(pt('indexR'), pt('pinkyR')));
  // the frames the rig draws its details in (Humanoid._offsets): the chest's and the head's, as turned from how they sit
  // at rest. Only a whole-body clip sets them; an upper-body one keeps the rig's own
  const src = lib.set.sources[pose.src] || lib.set.sources[Object.keys(lib.set.sources)[0]], rest = src && src.rest;
  const body = upper ? null : tiltFrom(V.sub(pt('neck'), pt('chest')), V.sub(pt('chestF'), pt('chest')), rest && rest.Cr);
  const head = upper ? null : tiltFrom(V.sub(pt('headTop'), pt('head')), V.sub(pt('faceF'), pt('head')), rest && rest.Hr);
  // the turn the rig is drawn with: the clip's heading, faded in with the clip over the rig's own (an attack's spin)
  const spin = upper ? own : own * (1 - w) + yaw * w;
  if (keep) {
    const toM = yaw - spin, toK = own - spin;   // both poses into the frame the rig is drawn with, then blended
    for (const key of upper ? UPPER : DRIVEN) if (keep[key]) {
      const m = upper ? J[key] : turn(J[key], toM), kp = upper ? keep[key] : turn(keep[key], toK);
      J[key] = key === 'bladeDir' ? V.norm(V.lerp(kp, m, w)) : V.lerp(kp, m, w);
    }
  }
  rig.spin = spin;
  rig.mocapTilt = body ? { body: frameMix(body, yaw - spin, w), head: frameMix(head, yaw - spin, w) } : null;
  // lying on the back: the rig's knocked-down measure follows the torso (the game reads it: shadows, what a body on
  // the floor can do); the face, hair and toes it draws around the joints lie with the body through mocapTilt
  if (!upper) {
    const d = V.sub(shS, hipsS), back = Math.max(0, -d[0]), side = Math.hypot(d[0], d[1]), tilt = Math.atan2(side, d[2]);
    const down = side > 1e-6 ? Math.max(0, Math.min(1, tilt / (Math.PI / 2 * .96))) * back / side : 0;
    rig.downW = (rig.downW || 0) * (1 - w) + down * w;
    // and a weapon he is not holding up (no mocapBlade) drops flat on the floor beside the hand as he goes down
    const kn = V.sub(pt('indexR'), pt('pinkyR')), kl = Math.hypot(kn[0], kn[1]);
    if (!blade && down > 0 && kl > 1e-6 && J.bladeDir) J.bladeDir = V.norm(V.lerp(J.bladeDir, [kn[0] / kl, kn[1] / kl, -.08], Math.min(1, down * 1.5) * w));
  }
  // a sword never goes through the floor (hands planted in a cartwheel, a roll): the blade lowers no further than
  // to lie along it
  if (o.weapon === 'sword' && J.handR && J.bladeDir) {
    const h = J.handR[2], b = J.bladeDir, L = o.bladeLen, floor = .3;
    if (h + b[2] * L < floor && h > floor - L) {
      const bz = (floor - h) / L, hl = Math.hypot(b[0], b[1]), r = Math.sqrt(Math.max(0, 1 - bz * bz));
      J.bladeDir = hl > 1e-6 ? [b[0] / hl * r, b[1] / hl * r, bz] : [r, 0, bz];
    }
  }
}
/**
 * Mocap.drive(rig, lib): the rig can play clips. lib is a set (MOCAP.HERO) or a library (Mocap.load of one). It gives
 * the rig its clip player, rig.clips (play, stop: the Player above), which rig.update(dt, state) steps; a clip named in
 * the state plays too (state.clip: a name, [name, options], or null to let go). Returns the rig.
 * Underneath: after the rig poses itself each step it takes the pose in rig.mocap (a sampled pose, or null to play its
 * own animation; the player sets it, or the game may). The rig keeps its build: each bone takes the clip's direction at its own length,
 * the feet and hands are placed in proportion and solved with the engine's two-bone IK, so the cape and hair follow.
 * The rig turns with the clip's chest (rig.spin: a spinning kick turns the face, hair and cape with it), and what it
 * draws around the joints follows the clip's body and head (rig.mocapTilt: upside down in a cartwheel, a face that
 * looks down). A held sword never goes through the floor.
 * rig.mocapW fades the clip over the rig's own pose; rig.mocapMask = 'upper' leaves the hips and legs to the rig.
 */
function drive(rig, lib) {
  if (!(rig instanceof E.Humanoid)) throw new Error('Mocap.drive(rig, set) needs a Humanoid (new E.Humanoid({...})), got ' + (rig === null ? 'null' : typeof rig) + ': a body (E.Mover, E.Platformer) is not its rig');
  lib = libOf(lib, 'Mocap.drive(rig, set)');
  const base = E.Humanoid.prototype.solvePose, update = E.Humanoid.prototype.update;
  const player = rig.clips = rig.clips && rig.clips.lib === lib ? rig.clips : new Player(rig, lib);
  // the clip named in the state, then the player's step (the clip's clock, and this step's pose in rig.mocap), then the
  // rig's own update. Its own turn this step (an attack's spin) is read before the clip turns it: solvePose can run
  // more than once a step
  rig.update = function (dt, s) {
    let want = s ? s.clip : undefined;   // (a name, [name, options] or null; a state's clip of another kind, a gun's rounds, is the game's own)
    const named = want === null || typeof want === 'string' || Array.isArray(want);
    if (named) want = player._stateClip(want, s);
    player._named = named && want ? (Array.isArray(want) ? want[0] : want) : null;   // (the clip the state names this step: a one-shot played over that loop goes back into it)
    player._advance(dt, s);
    this._ownSpin = null; return update.call(this, dt, s);
  };
  rig.solvePose = function () {
    base.call(this);
    const pose = this.mocap, w = this.mocapW === undefined ? 1 : Math.max(0, Math.min(1, this.mocapW));
    if (this._ownSpin == null) this._ownSpin = this.spin || 0;
    if (!pose || w <= 0) { this.mocapTilt = null; this.spin = this._ownSpin; return; }
    lay(this, lib, pose, w, this.mocapMask === 'upper', this.mocapBlade, this._ownSpin);
  };
  return rig;
}

return { load, Mannequin, drive, action, Player, LEGEND: MR.LEGEND };
})();
// also window.Mocap (a top-level const is no property of window: a game that looked for window.Mocap found nothing, and its clips silently never played)
if (typeof globalThis !== 'undefined') globalThis.Mocap = Mocap;
