/* =============================================================================
 * THE SILK HOOK, its three bodies (28e-hook.js). silkCast says how far through a cast he is: 0 to 1 the throw, 1 to 2 the tug and recoil, 2 to 3 on the line, 3 to 4 the turn, 4 to 5 away out of it.
 * silkLine: how far the barb has flown, how much the line hangs, a point or two at its end. It goes with the pose in the hero's record. The near end is the caster's hand on this very screen.
 * ============================================================================= */
// A cast thrown very fast needs a beat THROUGH the shoulder before the hand comes forward. Keep both soles at their marks through the recoil.
E.gesture('silkPitch', { rank: 'move', word: v => v, legs: true, fade: .04, out: .1,
  beats: [['load', .14], ['pass', .09], ['cast', .09], ['taut', .09], ['haul', .2], ['low', .2], ['home', .19]],
  poses: {
    load: { hips: [-.09, .045, -.09], bend: [-.14, .15, .55], head: [-.32, .07], handL: [-.28, .47, .8], elbowL: [-1, 1, .1], handR: [.41, .22, -.33], blade: [.62, .26, .5] },
    pass: { hips: [0, .04, -.14], bend: [.13, 0, .23], head: [-.22, -.09], handL: [.45, .46, .68], elbowL: [0, 1, .5], handR: [-.11, .37, -.58], blade: [.62, .6, -.5] },
    cast: { hips: [.18, -.04, -.16], bend: [.59, -.03, -.36], head: [.23, .34], handL: [.92, -.1, .29], elbowL: [0, 1, .1], handR: [-.54, .48, -.38], blade: [-.45, .72, -.3] },
    taut: { hips: [.09, -.03, -.21], bend: [.46, 0, -.2], head: [.23, .16], handL: [.96, -.07, .12], handR: [.08, .24, -.53], blade: [.2, .91, -.3] },
    haul: { hips: [-.16, .04, -.28], bend: [-.68, -.12, .24], head: [-.27, -.22], handL: [.12, .32, -.78], handR: [.72, -.14, -.35], blade: [-.24, .88, .3], face: 'shout' },
    low: { hips: [-.11, .02, -.22], bend: [-.48, -.04, .18], head: [-.18, -.16], handL: [.25, .26, -.74], handR: [.61, -.1, -.23], blade: [-.24, .88, .3] }
  } });
/** He puts one foot down at a time as he turns. Through half a step one sole turns back relative to him at exactly his own pace, the other describes an arc UP and round. */
function HK_plant(u, side, x, y) {
  const stride = clamp(u, 0, 1) * 4, beat = Math.floor(stride), lift = clamp((stride - beat) * 2 - (side > 0 ? 1 : 0), 0, 1), a = (E.ease.inOut(lift) - (stride - beat)) * Math.PI / 2,
    dx = x * Math.cos(a) - y * Math.sin(a), dy = x * Math.sin(a) + y * Math.cos(a);
  return [dx, dy, 3.8 * Math.sin(Math.PI * lift)];
}
function HK_pivot(h, s, u, w) {
  if (!(h.rig instanceof E.Humanoid)) return;
  const c = Math.cos(w), n = Math.sin(w);
  for (const side of [-1, 1]) {
    const [x, y, z] = HK_plant(u, side, side * .9, side * 2.1);
    Object.assign(s, E.contact(side < 0 ? 'footL' : 'footR', [h.x + x * c - y * n, h.y + x * n + y * c, z]));
  }
}
/** Boots forward, knees parting to take the jolt. On the last pull both hands meet the line over his left shoulder. */
E.Humanoid.pose('silkKick' /* not words */, (J, w, rig) => {
  const o = rig.o, sh = o.shoulderHalf, hb = o.hipHalf, z = 11, x = 1, sx = x - o.torso * .77, sz = z + o.torso * .64, a = o.legUpper, b = o.legLower || a;
  const T = { hipC: [x, 0, z], shC: [sx, 0, sz], head: [sx + .4, 0, sz + o.neck + o.headR - .5] };
  for (const [id, k] of [['L', -1], ['R', 1]]) {
    T['hip' + id] = [x, k * hb, z]; T['sh' + id] = [sx, k * sh, sz]; T['knee' + id] = [x + a * .92, k * (hb + 1), z + a * .35];
    T['foot' + id] = [x + a * .92 + b * .85, k * (hb + .6), z + a * .35 - b * .52]; T['elbow' + id] = [sx + 4, k * (sh + 1.7), sz + 2];
    T['hand' + id] = [sx + 8, k * 1.7, sz + 3.5];
  }
  for (const k in T) if (J[k]) J[k] = E.V3.lerp(J[k], T[k], w);
});
function HK_pose(part, u, h) {
  const k = clamp(u, .0001, .9999), face = { expr: u > .58 ? 'shout' : 'angry' };
  if (part === 'wind') return { ...face, silkCast: k, silkPitch: .32 * k };
  if (part === 'pull') return { ...face, silkCast: 1 + k, silkPitch: .32 + .68 * k };
  if (part === 'turn') return { ...face, silkCast: 3 + u, silkPitch: .79 - .23 * Math.sin(Math.PI * u) ** 2 };
  const a = h.facing || 0;
  return { ...face, silkCast: 2 + k, air: true, hookReel: u < .48, pose: u >= .48 ? 'silkKick' /* not words */ : undefined, vx: Math.cos(a) * 210, vy: Math.sin(a) * 210, vz: 92 * Math.cos(Math.PI * u) };
}
/** A folio flung open in the wind. The bound corners tilt opposite to the side the wrist pulls on. */
function HK_kite(x) {
  if (x < 1) {
    const u = clamp((x - .55) * 3.5, 0, 1), k = Math.sin(Math.PI * x);
    return { z: 20 + 2 * k, at: [4 * u - 3 * k, 0], tilt: [.55 * u - .32 * k, -.28 * k], turn: .6 * k - .25 * u, shut: .7 * k, quick: 5, L: [14 * u - 4 * k, 7 + 7 * k, 19 + 13 * k], R: [6 - 12 * u, 10, 16], gripL: .8, nod: .28 * u - .32 * k, palm: [1, 0, -.2], leaves: [3, 8, 3] };
  }
  if (x < 2) {
    const u = x - 1, k = clamp((u - .12) * 4, 0, 1) * clamp((1 - u) * 4, 0, 1), reach = E.ease.inOut(clamp(u / .29, 0, 1));
    return { z: 20 - 5 * k, at: [1 - 4 * k, 0], tilt: [.32 - 1.08 * k, -.19], shut: .04 + .72 * k, wide: 1 - k, quick: 5, L: [14 - 8 * k, lerp(7, 2.3, reach) + 2 * k, 19 - 4 * k], R: [lerp(-6, 14 - 8 * k, reach), lerp(10, 2.3 + 2 * k, reach), lerp(16, 19 - 4 * k, reach)], gripL: 1, gripR: 1, nod: .26 * k, mask: [0, 0, 2], halo: [1, 6, k] };
  }
  if (x < 3) {
    const u = x - 2, k = Math.sin(Math.PI * u), rise = E.ease.inOut(clamp(u * 4, 0, 1));
    return { z: 19 + 4 * k, at: [-6 * k, 0], tilt: [1.24 * k - .6 * u, .23 * Math.sin(u * TAU)], shut: -.45, wide: 1, quick: 5, L: [13, 3, 24], R: [6 * (1 - rise) - 9 * k, 6 + 11 * rise, 18], palm: [1, 0, .6], gripL: 1, quill: [-1, .2, -.1], mask: [2, 1, 1], nod: -.35, leaves: [6, 10, 4], halo: [5, 9, 1], bound: 1 };
  }
  const k = Math.sin(Math.PI * x), t = clamp((x - 3) * 5, 0, 1) * clamp((5 - x) * 3, 0, 1);
  return { quick: 5, z: 14 + k * 2, tilt: [-.58, .3], shut: .8, wide: .4, L: [6 + 8 * t, 3, 14], R: [6 + 6 * t, 4, 15], gripL: 1, gripR: 1, halo: [3, 8, .5], leaves: [4, 11, 5] };
}
/** Dan sinks on its haunches and springs from them. Its own left scythe flies, both of them with Twin Barbs. */
function HK_claw(x) {
  if (x < 1) {
    const u = E.ease.inOut(clamp((x - .47) * 2, 0, 1)), k = Math.sin(Math.PI * x), r = clamp(x * 1.68, 0, 1);
    return { z: 12 + 2 * k, at: [-4 * k + 3 * u, 0], tilt: [.6 - .37 * k + .4 * u, .15 * k], turn: .7 * k - .4 * u, armL: [9 * u - 3 * k, 3, 4 * k - 2, -61 * (1 - r) + 22 * k, 3], armR: [-4 + 6 * u, 7, -5, -5, 45], jaw: u, nod: -.4 * k, tail: [3, 6 * k, .2] };
  }
  if (x < 2) {
    const k = clamp((x - 1.12) * 4, 0, 1) * clamp((2 - x) * 4, 0, 1);
    return { z: 13 - 5 * k, at: [2 - 5 * k, 0], tilt: [.87 - .9 * k, -.16], armL: [9 - 3 * k, 3, -2, 0, 2], armR: [2, 7, -5, -5, 45], nod: .1 + .4 * k, jaw: .85 * k, tail: [4, -3, .7] };
  }
  if (x < 3) {
    const u = x - 2, k = clamp((u - .35) * 3, 0, 1), rise = E.ease.inOut(clamp(u * 4, 0, 1));
    return { z: 11, tilt: [1.24 - 1.87 * k, -.2], armL: [9, 2, 2, 25, 4], armR: [6, 4, -2, 18, 26], footL: [-9 * rise + 21 * k, 3, 9 * rise], footR: [-8 * rise + 20 * k, 3, 11 * rise], heel: 70, jaw: .85, nod: -.15, tail: [8, .3, .6] };
  }
  const k = clamp((x - 3) * 5, 0, 1) * clamp((5 - x) * 3, 0, 1), left = HK_plant(x - 3, -1, .5, -3.6), right = HK_plant(x - 3, 1, .5, 3.6);
  return { z: 8 + k, at: [-3 + k, 0], tilt: [.1 * k, -.16 + .46 * k], armL: [6 + 3 * k, 3, -1.5, 4, 5], armR: [2 - 8 * k, 6, -5 + 3 * k, -8, 45 + 25 * k], footL: [left[0], -left[1], left[2]], footR: right, heel: 22, tail: [6, -8, 1], jaw: .45 };
}
def('moves', 'silk_hook', { word: 'silkCast', state: { silkCast: 1.4, silkPitch: .592 }, rank: 5, rate: { codex: [22, 11], dan: [12, 8] }, secs: .3, gives: 'none', instead: ['hurt', 'air'], like: { pose: 'cast' }, codex: HK_kite, dan: HK_claw,
  ghost: { keys: ['silkLine'], code: 9, pack: s => s.silkLine ? s.silkLine.map((v, i) => i === 0 ? Math.round(100 * v) : Math.round(v)) : null, open(v) { if (![5, 8].includes(v.length)) return {}; v[0] = clamp(v[0] * .01, 0, 1); return { silkLine: v }; } },
  gallery: t => { const u = t % 1.65; return u < .46 ? HK_pose('wind', u * 2.17) : u < 1.1 ? HK_pose('pull', (u - .46) / .64) : {}; },
  stage: { name: 'hook' /* not words */, depth: 13, act: 'HK_cast' /* not words */, secs: 1.7, begin(h, L0) {
    const p = (L0.HK_rings || []).find(q => q.from && !q.dead && HK_clear(q.from, q) && EXE_open(L0, q.x, q.y, h.r));
    if (MOV.off || !p) return false;
    MOV_put(h, p.from.x, p.from.y, angTo(p.from, p));
    const q = { kind: 'ring' /* not words */, p }; if (!HK_valid(h, q)) return false;
    startAction(h, HK_cast(h, skillCtx(h, 'hook', 2), [q])); return true;
  } }
});

/* ---------- the line ---------- */
function HK_drawObject(r, kind, p, t, lit) {
  const [x, y] = p, z = p[2] * MOV_tall(r.view);
  if (kind === 'keg') return MOV_drawKeg(r, x, y, z - 5, t.v, lit);
  if (kind === 'pot') return r.prop('pot', x, y, z - 4);
  r.queue(x, y, z, g => { const [a, b] = r.w(x, y, z); (kind === 'shard' ? BTR_shard : BTR_skull)(g, a, b, { t: game.time }, r); }, { bias: .1 });
}
/** The near half of a curved line is sorted before the far half. A barb flies point first and folds over as it bites. */
function HK_thread(r, h, to, u, sag, hand = 'L', stays = false) {
  if (!h.rig || !h.rig.hand || u <= 0) return;
  const tall = MOV_tall(r.view), p = h.rig.hand(hand), dan = h.character === 'dan', color = dan ? '#e6b2fc' : HK.silk, z = r.view.zoom || 1;
  const a = [p[0], p[1], MOV_drawZ(h, r.view) + (p[2] - (h.z || 0)) * tall], b = [lerp(a[0], to[0], u), lerp(a[1], to[1], u), lerp(a[2], to[2] * tall, u) + 9 * Math.sin(Math.PI * u)];
  if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 600) return;
  const n = Math.max(4, Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 12));
  let prev = a;
  for (let i = 1; i <= n; i++) {
    const f = i / n, next = [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f) - 4 * f * (1 - f) * sag * tall], old = prev; prev = next;
    r.queue(...old, g => {
      const [x, y] = r.w(...old), [x1, y1] = r.w(...next);
      px.line(g, x, y, x1, y1, '#20213f', z * 2.3); px.line(g, x, y, x1, y1, color, Math.max(1, z * .93));
      if (i === n && !stays) {
        const w = Math.atan2(y1 - y, x1 - x), c = Math.cos(w) * z, s = Math.sin(w) * z, at = (l, m) => [x1 + c * l - s * m, y1 + s * l + c * m];
        if (dan) {
          px.poly(g, [at(-11, 0), at(-6, -4), at(-2, -3), at(1, 0), at(0, 4), at(-2, 1), at(-6, -1)], '#351f4c');
          px.poly(g, [at(-11, 0), at(-6, -3), at(-2, -2), at(0, 0), at(0, 3), at(-2, 0), at(-6, -1)], '#f2dfbb');
        } else {
          px.poly(g, [at(1, 0), at(-5, -4), at(-3, 0), at(-5, 4)], '#572a3a');
          px.poly(g, [at(1, 0), at(-4, -3), at(-2, 0), at(-4, 3)], HK.gold);
        }
        px.disc(g, x1, y1, 1.3 * z, '#ffffff');
      }
    }, { emissive: .76, bias: .15 });
  }
}
/** A bronze ring with the thread by which the Mother hung. Its glint falls through it onto the receiving bank. */
function HK_ring(r, p) {
  if (!r.visible(p.x, p.y, p.z, 30, 30, 65)) return;
  const z = p.z * MOV_tall(r.view), k = (Math.sin(game.time * 4) + 1) / 2, s = r.view.zoom || 1;
  r.decal(() => { r.groundRing(p.x, p.y, 8 + 2 * k, HK.silk, .57); r.groundDisc(p.x, p.y, 5, HK.silk, .24); }, { emissive: .6 });
  r.queue(p.x, p.y, z, g => {
    const [a, b] = r.w(p.x, p.y, z), [, y] = r.w(p.x, p.y, 1);
    for (const d of [-1, 0, 1]) px.line(g, a, b - 5 * s, a + d * 10 * s, b - 31 * s, '#a0b4d8', s);
    for (const [w, c] of [[3, '#261931'], [1.5, HK.gold]]) for (let i = 0; i < 12; i++) {
      const q = i * TAU / 12, t = (i + 1) * TAU / 12;
      px.line(g, a + 4.6 * s * Math.cos(q), b + 5.6 * s * Math.sin(q), a + 4.6 * s * Math.cos(t), b + 5.6 * s * Math.sin(t), c, Math.max(1, w * s));
    }
    for (let i = 0; i < 3; i++) { const t = (i + game.time * 1.35) % 3 / 3; px.disc(g, a, lerp(b + 7 * s, y, t), (1.4 - t) * s, HK.silk); }
    px.disc(g, a - 3 * s, b - 4 * s, (1 + k) * s, '#fffee3');
  }, { gives: true, emissive: .85 });
}
BUS.on('draw', ({ r }) => {
  if (MOV.off || !ED.L) return;
  for (const q of ED.L.HK_rings || []) if (!q.dead) HK_ring(r, q);
  for (const h of ED.heroes) {
    const A = h.act, s = h.rigState, silk = s && s.silkLine;
    if (!Array.isArray(silk) || h.dead || silk.length < 5) continue;
    for (let i = 2; i + 2 < silk.length; i += 3) {
      const q = A && A.marks && A.marks[(i - 2) / 3], end = q ? HK_at(q) : silk.slice(i, i + 3);
      HK_thread(r, h, end, silk[0], silk[1], i === 2 ? 'L' : 'R');
    }
  }
  for (const m of ED.foes) if (m.act && m.act.name === 'trailing' && m.act.by && m.alive) {
    const h = m.act.by; HK_thread(r, h, HK_at({ p: m, kind: 'light' /* not words */ }), 1, clamp(24 - HK_far(h, m), 0, 8), 'L', true);
  }
  if (!HK_up() || UI_bare()) return;
  for (const h of viewHeroes(r)) {
    if (!h || h.act || h.dead || h.net || (h.bot && !h.bot.manual) || !h.slots.includes('hook') || h.cds.hook > 0 || h.ember < skillCost(h, REG.skills.hook)) continue;
    for (const q of HK_marks(h)) {
      const [x, y, z] = HK_at(q), k = game.reduceMotion ? 0 : Math.sin(game.time * 6), l = (r.view.zoom || 1) * (4 + .65 * k);
      r.queue(x, y, z, g => { const [u, v] = r.w(x, y, z * MOV_tall(r.view)); for (const s of [-1, 1]) { px.line(g, u + s * l * 1.7, v, u + s * l, v - .7 * l, HK.gold); px.line(g, u + s * l * 1.7, v, u + s * l, v + .7 * l, HK.silk); } }, { emissive: 1, bias: 1.2 });
    }
  }
}, 'global');
