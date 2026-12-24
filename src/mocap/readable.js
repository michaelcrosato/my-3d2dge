/* =============================================================================
 * READABLE KEY POSES: the animation format my-3D2dge stores, and the one AI models (and people) read and edit.
 * A clip is a short list of key poses. Each pose names what an animator would: where the hips are, how the body,
 * chest and head turn and lean, how the shoulders reach and shrug, which way each arm and leg points with how much
 * elbow or knee bend, and how the feet point. It does not depend on body size, so the same clip fits any build, and
 * it mirrors by swapping L and R. Limbs are a direction plus a bend, not joint angles: an arm swinging through
 * straight down has no angle that flips, a bend in degrees rounds well, and an IK rig consumes exactly this.
 *
 * The player reads it (src/mocap/mocap.js: every body point rebuilt from a set, to drive a rig) and tools/anim-set.mjs
 * writes it. No dependencies. What measured a captured body and fitted its clips to it is in git with the importer
 * (docs/CLIPS.md, Underneath).
 *   MocapReadable.pose(rest, clip, t, out)                    // 36 body points (mm) at time t
 *   MocapReadable.moveAt(rest, clip, t)                       // how far a clip that travels has gone (mm)
 *   MocapReadable.mirror(clip)  MocapReadable.text(clip)
 * ============================================================================= */
var MocapReadable = (() => {
'use strict';

/** the body points a pose rebuilds, in the rig's local frame (f forward, r right, z up), millimetres */
const POINTS = ['pelvis', 'spine1', 'spine2', 'chest', 'neck', 'head', 'headTop', 'faceF', 'chestF', 'pelvisF',
  ...['L', 'R'].flatMap(s => ['clav', 'sh', 'elbow', 'wrist', 'index', 'knuck', 'pinky', 'fist', 'hip', 'knee', 'ankle', 'ball', 'toe'].map(p => p + s))];
const IDX = {}; POINTS.forEach((p, i) => IDX[p] = i);
const P = POINTS.length;

const LEGEND = `// my-3D2dge readable clip. Times in seconds; every other number is a whole number. Rig frame: forward, right, up.
// L and R are the figure's own sides. Directions are percentages and need not add up: [100, 0, 0] and [50, 0, 0] agree.
// hips   [forward, right, up]   the pelvis, in percent of standing hip height (100 = standing, 55 = sitting on a chair)
// body   [turn, lean, tilt]     the pelvis, degrees: turn + = toward the right, lean + = forward, tilt + = toward the right
// chest  [turn, lean, tilt]     the chest, relative to the pelvis        head [turn, lean, tilt]  relative to the chest
// shL shR    [reach, shrug]     degrees the shoulder swings forward (into a punch or an aim) and up, from rest
// armL armR  [forward, out, up, bend, twist]  which way the arm points from the shoulder to the fist, in chest space
//            (out + = away from the body on that side; [0, 0, -100] hangs down, [100, 0, 0] punches ahead);
//            bend = elbow bend in degrees (0 = straight); twist = degrees the elbow swings round the arm from its
//            natural direction (back and down)
// legL legR  [forward, out, up, bend, twist]  hip to ankle in pelvis space; bend: the knee; twist: from pointing forward
// footL footR [down, out, toes]   degrees the foot points down from standing, turns outward, and the toes bend up
// blade  [forward, right, up]   (sword clips) the direction of a blade held in the right fist, in chest space
// root   [forward, right]       (clips that travel) how far the whole body has moved, in percent of standing hip height`;

/* ---- vectors, frames, rotations ---- */
const RV = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: a => Math.hypot(a[0], a[1], a[2]),
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
};
// a frame is [F, R, U]: its forward, right and up axes written in the parent's coordinates (f x r = u)
const wld = (M, l) => [M[0][0] * l[0] + M[1][0] * l[1] + M[2][0] * l[2], M[0][1] * l[0] + M[1][1] * l[1] + M[2][1] * l[2], M[0][2] * l[0] + M[1][2] * l[1] + M[2][2] * l[2]];
const compose = (Pm, Rm) => Rm.map(c => wld(Pm, c));      // parent then relative -> child in the grandparent's coordinates
const DG = Math.PI / 180;
// rotations as quaternions [x, y, z, w], to spread a bend over the spine and the neck
const quatOf = M => {   // frame [F, R, U] (columns) -> quaternion
  const [m00, m10, m20] = M[0], [m01, m11, m21] = M[1], [m02, m12, m22] = M[2], tr = m00 + m11 + m22;
  let q;
  if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q = [(m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, s / 4]; }
  else if (m00 > m11 && m00 > m22) { const s = Math.sqrt(1 + m00 - m11 - m22) * 2; q = [s / 4, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s]; }
  else if (m11 > m22) { const s = Math.sqrt(1 + m11 - m00 - m22) * 2; q = [(m01 + m10) / s, s / 4, (m12 + m21) / s, (m02 - m20) / s]; }
  else { const s = Math.sqrt(1 + m22 - m00 - m11) * 2; q = [(m02 + m20) / s, (m12 + m21) / s, s / 4, (m10 - m01) / s]; }
  const l = Math.hypot(...q); return q.map(v => v / l);
};
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qconj = q => [-q[0], -q[1], -q[2], q[3]];
const qrot = (q, v) => { const p = qmul(qmul(q, [v[0], v[1], v[2], 0]), qconj(q)); return [p[0], p[1], p[2]]; };
const qslerp = (a, b, t) => {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], bb = b; if (d < 0) { d = -d; bb = b.map(v => -v); }
  if (d > .9995) { const o = a.map((v, i) => v + (bb[i] - v) * t), l = Math.hypot(...o); return o.map(v => v / l); }
  const th = Math.acos(d), k0 = Math.sin((1 - t) * th) / Math.sin(th), k1 = Math.sin(t * th) / Math.sin(th);
  return a.map((v, i) => v * k0 + bb[i] * k1);
};
/** the rotation that takes rest frame A to frame B (both [F, R, U]), as a quaternion */
const qFromTo = (A, B) => qmul(quatOf(B), qconj(quatOf(A)));
/** a frame from degrees [turn, lean, tilt]: yaw about up, then pitch about right (+ = forward), then roll (+ = toward the right) */
function fromEuler(a) {
  const y = a[0] * DG, p = a[1] * DG, r = -a[2] * DG, cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p), cr = Math.cos(r), sr = Math.sin(r);
  const rot = v => { let [x, yy, z] = v; [yy, z] = [yy * cr - z * sr, yy * sr + z * cr]; [x, z] = [x * cp + z * sp, -x * sp + z * cp]; return [x * cy - yy * sy, x * sy + yy * cy, z]; };
  return [rot([1, 0, 0]), rot([0, 1, 0]), rot([0, 0, 1])];
}
/** two-bone IK in 3D (the engine's E.ik3): returns [joint, end]; hint points the way the joint should bend */
function ik3(a, b, L1, L2, hint) {
  let d = RV.sub(b, a), dist = RV.len(d);
  const max = L1 + L2 - .01;
  if (dist > max) { d = RV.mul(d, max / dist); b = RV.add(a, d); dist = max; }
  dist = Math.max(dist, .01);
  const n = RV.mul(d, 1 / dist);
  let h = RV.sub(hint, RV.mul(n, RV.dot(hint, n)));
  const hl = RV.len(h);
  h = hl < 1e-4 ? [n[1], -n[0], 0] : RV.mul(h, 1 / hl);
  const x = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist), y = Math.sqrt(Math.max(0, L1 * L1 - x * x));
  return [RV.add(RV.add(a, RV.mul(n, x)), RV.mul(h, y)), b];
}
/** a two-bone limb: its root-to-end distance for a bend at the middle joint (degrees, 0 = straight) */
const reachOf = (bend, L1, L2) => Math.sqrt(Math.max(0, L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(bend * DG)));
// A twist is measured round the limb from the way its middle joint naturally bends. That direction is known for one
// limb direction (REST: an arm hanging forward, out and down, its elbow bending back; a leg down, its knee forward)
// and carried to the limb's actual direction by the shortest turn, so it moves smoothly with the limb everywhere
// except straight opposite REST, where no arm or leg reaches (an arm behind the head across the back; a leg up behind).
// (An earlier reference blended two fixed directions; where they faced apart it flipped, and in-betweens put the elbow
// on the wrong side.) It is computed from the stored direction, as it was when the clips were fitted, so the two agree.
const REST = { arm: s => [.5, s * .5, -.7], leg: s => [.3, 0, -1] }, BEND = { arm: s => [-1, s * .5, -.3], leg: s => [1, s * .1, 0] };
const across = (h, d) => RV.norm(RV.sub(h, RV.mul(d, RV.dot(h, d))));
const hintFor = (limb, s, M, dLocal) => {
  const d = RV.norm(dLocal), r = RV.norm(REST[limb](s)), n0 = across(RV.norm(BEND[limb](s)), r), ax = RV.cross(r, d), sn = RV.len(ax), cs = RV.dot(r, d);
  let n = n0;
  if (sn > 1e-9) { const k = RV.mul(ax, 1 / sn), a = Math.atan2(sn, cs), c = Math.cos(a), si = Math.sin(a);   // turn n0 by a round k (Rodrigues)
    n = RV.add(RV.add(RV.mul(n0, c), RV.mul(RV.cross(k, n0), si)), RV.mul(k, RV.dot(k, n0) * (1 - c))); }
  return wld(M, across(n, d));
};
/** the hint h turned deg degrees round the limb's axis d: the way its middle joint bends */
const poleHint = (d, h, deg) => { const hn = RV.norm(RV.sub(h, RV.mul(d, RV.dot(h, d)))), a = deg * DG; return RV.add(RV.mul(hn, Math.cos(a)), RV.mul(RV.cross(d, hn), Math.sin(a))); };
const SG = { L: -1, R: 1 };

/* ---- one key pose on a rest (a body's proportions, measured from its library's clips: a set's sources) ---- */
/** the torso and head frames and the joints placed from them */
function torso(R, k) {
  const p = RV.mul(k.hips, R.H0 / 100), RP = fromEuler(k.body), RC = compose(RP, fromEuler(k.chest)), RH = compose(RC, fromEuler(k.head));
  const qP = qFromTo(R.Pr, RP), qC = qFromTo(R.Cr, RC), qH = qFromTo(R.Hr, RH), sp = [p];
  R.spineW.forEach((w, i) => sp.push(RV.add(sp[i], qrot(qslerp(qP, qC, w), R.spine[i]))));
  const neck = sp[4], head = RV.add(neck, qrot(qslerp(qC, qH, R.neckW), R.neckSeg));
  const sh = s => { const sv = k['sh' + s] || [0, 0], v0 = R.cv[s], L = RV.len(v0), az = Math.atan2(v0[0], v0[1] * SG[s]) + sv[0] * DG, el = Math.asin(v0[2] / L) + sv[1] * DG;
    return RV.add(RV.add(neck, wld(RC, R.clav[s])), wld(RC, [L * Math.cos(el) * Math.sin(az), SG[s] * L * Math.cos(el) * Math.cos(az), L * Math.sin(el)])); };
  return { p, RP, RC, RH, spine1: sp[1], spine2: sp[2], chest: sp[3], neck, head, sh, hip: s => RV.add(p, wld(RP, R.hip[s])) };
}
const limbEnd = (root, M, v, s, len) => RV.add(root, wld(M, [v[0] * len, v[1] * SG[s] * len, v[2] * len]));
/** every body point rebuilt from one key pose, on the rest body's proportions */
function decodePose(R, k, out) {
  const lower = R.fore + R.fist, tq = torso(R, k), set = (n, v) => { const i = IDX[n] * 3; out[i] = v[0]; out[i + 1] = v[1]; out[i + 2] = v[2]; };
  const { p, RP, RC, RH, neck, head } = tq;
  set('pelvis', p); set('pelvisF', RV.add(p, RV.mul(RP[0], 120)));
  set('spine1', tq.spine1); set('spine2', tq.spine2);
  set('chest', tq.chest); set('chestF', RV.add(tq.chest, RV.mul(RC[0], 120)));
  set('neck', neck); set('head', head); set('headTop', RV.add(head, wld(RH, R.topH))); set('faceF', RV.add(head, wld(RH, R.faceH)));
  const blade = k.blade ? RV.norm(wld(RC, k.blade)) : null;
  for (const s of ['L', 'R']) {
    const sh = tq.sh(s), a = k['arm' + s], aN = RV.norm(a), fT = limbEnd(sh, RC, aN, s, reachOf(a[3] || 0, R.up, lower)), ad = RV.norm(RV.sub(fT, sh));
    const [el, fist] = ik3(sh, fT, R.up, lower, poleHint(ad, hintFor('arm', SG[s], RC, [aN[0], aN[1] * SG[s], aN[2]]), a[4] || 0));
    const fd = RV.norm(RV.sub(fist, el)), wr = RV.add(el, RV.mul(fd, R.fore));
    set('clav' + s, RV.add(neck, wld(RC, R.clav[s]))); set('sh' + s, sh); set('elbow' + s, el); set('wrist' + s, wr);
    set('knuck' + s, RV.add(wr, RV.mul(fd, R.knuck))); set('fist' + s, fist);
    const acr = s === 'R' && blade ? blade : RC[1];
    set('index' + s, RV.add(fist, RV.mul(acr, 20))); set('pinky' + s, RV.add(fist, RV.mul(acr, -20)));
    const hip = tq.hip(s), l = k['leg' + s], ln = RV.norm(l), aT = limbEnd(hip, RP, ln, s, reachOf(l[3] || 0, R.thigh, R.shin)), ld = RV.norm(RV.sub(aT, hip));
    const [kn, an] = ik3(hip, aT, R.thigh, R.shin, poleHint(ld, hintFor('leg', SG[s], RP, [ln[0], ln[1] * SG[s], ln[2]]), l[4] || 0));
    set('hip' + s, hip); set('knee' + s, kn); set('ankle' + s, an);
    const ft = k['foot' + s] || [0, 0, 0], pa = (ft[0] + R.abPitch) * DG, pb = (ft[0] + R.btPitch - (ft[2] || 0)) * DG, yw = ft[1] * DG;
    const dir = q => wld(RP, [Math.cos(q) * Math.cos(yw), SG[s] * Math.cos(q) * Math.sin(yw), -Math.sin(q)]);
    const ball = RV.add(an, RV.mul(dir(pa), R.ab)); set('ball' + s, ball); set('toe' + s, RV.add(ball, RV.mul(dir(pb), R.bt)));
  }
  return out;
}

/* ---- clips ---- */
const FIELDS = ['hips', 'body', 'chest', 'head', 'shL', 'shR', 'armL', 'armR', 'legL', 'legR', 'footL', 'footR', 'blade', 'root'];
/** the key pose at time t: every number in-betweened linearly from the keys either side (loops wrap) */
function keyAt(clip, t) {
  const K = clip.keys, dur = clip.dur || K[K.length - 1].t, tt = clip.loop && dur > 0 ? ((t % dur) + dur) % dur : Math.min(Math.max(0, t), dur);
  let i = 0; while (i < K.length - 2 && K[i + 1].t <= tt) i++;
  const a = K[i], b = K[Math.min(i + 1, K.length - 1)], u = b.t > a.t ? Math.min(1, Math.max(0, (tt - a.t) / (b.t - a.t))) : 0, k = {};
  for (const f of FIELDS) if (a[f]) k[f] = a[f].map((v, j) => v + (((b[f] || a[f])[j]) - v) * u);
  return k;
}
/** every body point at time t (mm, rig frame) on the proportions of rest R */
const pose = (R, clip, t, out = new Float32Array(P * 3)) => decodePose(R, keyAt(clip, t), out);
/** how far a travelling clip has carried the body at time t: [forward, right] in mm, or null */
const moveAt = (R, clip, t) => { if (!clip.keys[0].root) return null; const k = keyAt(clip, t); return [k.root[0] * R.H0 / 100, k.root[1] * R.H0 / 100]; };
/** the text a model reads: a clip's header, then each key pose as three short lines (torso, arms, legs) */
function text(o) {
  const head = Object.entries(o).filter(([k]) => k !== 'keys').map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(', ');
  const grp = [['hips', 'body', 'chest', 'head', 'root'], ['shL', 'shR', 'armL', 'armR', 'blade'], ['legL', 'legR', 'footL', 'footR']];
  const line = k => '  {"t":' + k.t + ',\n' + grp.map(g => '   ' + g.filter(f => k[f] !== undefined).map(f => '"' + f + '":' + JSON.stringify(k[f])).join(', ')).join(',\n') + '}';
  return '{' + head + ', "keys": [\n' + o.keys.map(line).join(',\n') + '\n]}';
}
/** the same clip on the other side: L and R swap, turns and tilts change sign */
function mirror(o) {
  const neg = v => v && [-v[0], v[1], -v[2]], keys = o.keys.map(k => {
    const m = { t: k.t, hips: [k.hips[0], -k.hips[1], k.hips[2]], body: neg(k.body), chest: neg(k.chest), head: neg(k.head) };
    if (k.root) m.root = [k.root[0], -k.root[1]];
    for (const [a, b] of [['L', 'R'], ['R', 'L']]) {
      for (const limb of ['arm', 'leg']) { const v = k[limb + b]; m[limb + a] = [v[0], v[1], v[2], v[3] || 0, -(v[4] || 0)]; }
      for (const f of ['foot', 'sh']) if (k[f + b]) m[f + a] = k[f + b].slice();
    }
    if (k.blade) m.blade = [k.blade[0], -k.blade[1], k.blade[2]];
    return m;
  });
  return Object.assign({}, o, { clip: (o.clip || 'clip') + '_Mirror', keys });
}

return { IDX, P, LEGEND, pose, moveAt, text, mirror };
})();
