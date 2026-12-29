/* =============================================================================
 * FEELINGS  how Codex and Dan make the gestures the Wanderer's body has from the engine (E.GESTURES: its sections 11f and 29), one row each (18-characters.js, one
 * row a move). A body that plays one says so by itself: act, its name, and actN, how far into its beats it is (hero.play on an E.Mover, an E.Action's rigState,
 * the hero's own state in the game), on every screen that has the state. So nothing here is played: a row is what these two show while it is said.
 *   Codex   a book: it claps by its covers and its pages applaud, throws its leaves for joy, laughs with the whole folio flapping, slams itself shut in anger,
 *           sinks and lets its leaves hang in grief, whirls with its pages out
 *   Dan     a beast: it bounds and throws its scythes up, stamps for applause, roars small, bows as a dog does that wants to play, goes round after its own tail
 * The last row is the dance for two (round): what the rest of them does while a person has them by both hands.
 * FEL_can(id, rig): what a wheel may offer by itself. A person has them all. A pose on another body that
 * needs a prop drawn by the place (needsProp) is for that place to ask for, with the prop in hand.
 * A pose's number x is the beats it has gone through (0 to 1 the first, 1 to 2 the second ...), as the engine's table has them, so the two are at the same moment as
 * anybody who makes it beside them, and a dance is on the music's beat. No words, no play, no random number.
 * Private names start with FEL_.
 * ============================================================================= */
/** how far into the gesture id a state is, in beats begun (over 0), or null: it makes another, or none. It is said in one of three places (act, act2, act3) */
const FEL_at = (s, id) => { for (const k of ['', 2, 3]) if (s['act' + k] === id) return Math.max(.0001, Math.abs(+s['actN' + k] || 0) % 1e6); return null; };
/** a row for one of them: at, the beats into it that it is tried and drawn at; the rest is the row's own. Its poses are asked with x counted anew in each round of it, and lap, the times it has come round */
const FEL = (id, at, M) => {
  const n = E.ACTIONS[id].beats.length, of = P => (typeof P === 'function' ? (x, t, s, rig, m) => P(x % n || .0001, t, s, rig, m, Math.floor(x / n)) : P);
  def('moves', 'act_' + id.replace(/[A-Z]/g, c => '_' + c.toLowerCase()), Object.assign({ when: s => FEL_at(s, id), not: s => STD_ELSE(s) || !!(s.dash || s.hurt), state: { act: id, actN: at }, gives: 'hands', rate: [13, 8], rank: 1.5 }, M, M.codex ? { codex: of(M.codex), dan: of(M.dan) } : null));
};
/** has a body something to show for the gesture id: a person's all of them, another's a row of its own (its pose, or the words it is told in its place) */
const FEL_can = (id, rig) => rig instanceof E.Humanoid || !!(rig && ROWS.some(M => M.state && M.state.act === id && !M.needsProp && (rowPose(M, rig) || M.like)));
const FEL_up = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
/** 0 at the whole beats, 1 between them: a thing done once a beat */
const FEL_beat = x => Math.abs(Math.sin(Math.PI * x));

/* ---------- what is said: with a hand, with the head ---------- */
FEL('wave', 1.5, { like: { pose: 'wave' } });   // (the two have a wave of their own by that name)
FEL('nod', .4, { like: x => (Math.sin(x * TAU * 2) ** 2 > .4 ? { pose: 'crouch' } : {}), gives: 'all', head: true,   // (like: what a new hero's body, which has no pose for it, is told: it bobs down twice)
 
  codex(x) { const k = Math.sin(x * TAU * 2) ** 2; return { quick: 2, add: { nod: .9 * k, z: -1.6 * k, mask: [2.6 * k, 0, -3 * k], tilt: [.14 * k, 0] } }; },
  dan: x => ({ add: { nod: .75 * Math.sin(x * TAU * 2) ** 2, z: -.7 * Math.sin(x * TAU * 2) ** 2, tail: [2, 0, 0] } }) });
FEL('no', .6, { like: (x, s) => { const a = (s.facing || 0) + 1.2 * Math.sin(x * TAU * 2); return { lookAt: { x: (s.x || 0) + 60 * Math.cos(a), y: (s.y || 0) + 60 * Math.sin(a), z: 26 } }; }, gives: 'all', head: true,   // (it looks to one side and the other)
 
  codex: x => ({ look: .85 * Math.sin(x * TAU * 2), cock: .14 * Math.sin(x * TAU * 2 - .5), add: { turn: .16 * Math.sin(x * TAU * 2 - .7) } }),
  dan: x => ({ look: 1 * Math.sin(x * TAU * 2), add: { turn: .3 * Math.sin(x * TAU * 2 - .8), tail: [0, -4 * Math.sin(x * TAU * 2 - 1.4), 0] } }) });
FEL('beckon', 1.3, { like: { pose: 'wave' },
  codex(x) { const u = x < 1 ? 0 : x < 2 ? (x - 1) * 3 : 0, c = .5 - .5 * Math.cos(u * TAU);   // (the left hand out, its fingers turned up, and drawn in; the quill keeps back)
    return { L: [13 - 6.5 * c, 5.5, 20.5 + 3 * c], palm: [.75 - .9 * c, .1, .35 + .65 * c], gripL: .75 * c, R: [0, 9, 17], quill: [-.3, .3, .9], nod: -.12 + .22 * c, cock: -.14, add: { tilt: [.08 - .12 * c, 0], turn: -.16 } }; },
  dan(x) { const u = x < 1 ? 0 : x < 2 ? (x - 1) * 3 : 0, c = .5 - .5 * Math.cos(u * TAU);
    return { armR: [9.5 - 5 * c, 3.5, .5 + 4 * c, 14 + 62 * c, 18 - 60 * c], nod: -.2 + .3 * c, look: .12, jaw: .2, add: { tilt: [-.1, 0], turn: .16, tail: [2, 3 * Math.sin(x * 9), 0] } }; } });
FEL('bow', 1.5, { like: { pose: 'crouch' },   // (Dan's is a dog's that wants to play: down before, up behind)
  codex(x) { const k = FEL_up(x < 1 ? x : x < 2 ? 1 : 3 - x);
    return { tilt: [.82 * k, 0], L: [5.5, 1.5, 17.5 - 5 * k], palm: [-.3, .85, .3], gripL: .6, R: [-2 * k + 3, 9 + 5 * k, 17 - 3.5 * k], quill: [-.5, .7, -.25], nod: .5 * k, mask: [2.4 * k, 0, -2.6 * k], shut: .16 * k, leaves: [0, .4, -2.5 * k], add: { z: -2.4 * k } }; },
  dan(x) { const k = FEL_up(x < 1 ? x : x < 2 ? 1 : 3 - x);
    return { armL: [6 + 3 * k, 5 + 2 * k, -3 - 3.5 * k, -30 - 12 * k, 50 - 20 * k], armR: [6 + 3 * k, 5 + 2 * k, -3 - 3.5 * k, -30 - 12 * k, 50 - 20 * k], nod: .1 * k, jaw: .3 * k, tail: [9 * k, 4 * k * Math.sin(x * 16), 0], add: { z: -2 * k, at: [-3.5 * k, 0], tilt: [.72 * k, 0] } }; } });
FEL('point', 1.4, { like: { pose: 'cast' },
  codex(x) { const k = FEL_up(x < 1 ? x : x < 2 ? 1 : 3 - x); return { R: [4 + 10 * k, 9 - 5.5 * k, 17 + 7 * k], quill: [1, -.05, .06], gripR: 1, L: [-1, 9, 15.5], palm: [.3, .3, -.8], nod: -.1 * k, add: { tilt: [.2 * k, .05 * k], turn: -.24 * k, z: .8 * k } }; },
  dan(x) { const k = FEL_up(x < 1 ? x : x < 2 ? 1 : 3 - x); return { armR: [3 + 8 * k, 4 - 1.5 * k, -3 + 5 * k, 4 * k, 4], nod: -.25 * k, jaw: .3 * k, add: { tilt: [-.12 * k, 0], turn: -.3 * k, tail: [4 * k, 0, 0], footR: [-1.5 * k, 0, 0] } }; } });
FEL('shrug', 1.4, { like: { pose: 'cheer' },
  codex(x) { const k = FEL_up(x < 1 ? x : x < 2 ? 1 : 3 - x); return { L: [5.5, 9 + 5 * k, 17 + 8.5 * k], R: [5.5, 9 + 5 * k, 17 + 8.5 * k], palm: [.35, -.55, .75], quill: [.1, .85, .45], gripL: .05, shut: -.24 * k, wide: .35 * k, cock: .42 * k, nod: -.16 * k, look: -.12 * k, leaves: [2 * k, 1.2, 1.5 * k], add: { z: 1.4 * k } }; },
  dan(x) { const k = FEL_up(x < 1 ? x : x < 2 ? 1 : 3 - x); return { arms: [2.5, 5 + 4.5 * k, -5 + 9.5 * k, 6 + 34 * k, 96], nod: -.2 * k, look: .5 * k, jaw: .35 * k, add: { z: .8 * k, tilt: [-.24 * k, .1 * k], tail: [3 * k, 0, 0] } }; } });
FEL('handsUp', 1.5, { like: { pose: 'cheer' },
  codex: (x, t, s, rig) => ({ L: [2.5, 12, 37 + .4 * STD_sin(rig, 3)], R: [2.5, 12, 37 - .4 * STD_sin(rig, 3)], palm: [.25, -.1, 1], quill: [.1, .35, .95], gripL: 0, gripR: .5, shut: -.12, nod: -.12, mask: [-1.2, 0, .4], halo: [-1.4, .2, .1], add: { tilt: [-.16, 0], z: -.6 } }),
  dan: (x, t, s, rig) => ({ arms: [.5, 7.5, 9 + .3 * STD_sin(rig, 3), 76, 78], nod: -.1, jaw: .45, add: { z: .5, tilt: [-.36, 0], tail: [-2, 0, .5] } }) });
FEL('salute', 1.4, { like: { pose: 'wave' },   // (the quill to the brow of the mask, and cut away; a scythe laid along its crown)
  codex(x) { const k = x < 2 ? FEL_up(x) : 1, a = x < 2 ? 0 : FEL_up(x - 2); return { R: [5.5 + 5 * a, 6.5 + 4 * a, 17 + (17.5 - 5 * a) * k], quill: [-.15 + .9 * a, -.75 + .5 * a, .55 - .2 * a], gripR: 1, L: [-1.5, 6.5, 14.5], palm: [.1, .2, -1], gripL: 1, shut: .3 * k * (1 - a), nod: -.14 * k, halo: [-1 * k, .2, 0], add: { z: 1.2 * k, tilt: [-.08 * k, 0] } }; },
  dan(x) { const k = x < 2 ? FEL_up(x) : 1, a = x < 2 ? 0 : FEL_up(x - 2); return { armR: [3.5 + 4 * a, 3 + 4 * a, -3 + (12.5 - 6 * a) * k, 20 + 20 * a, -96 + 130 * a], armL: [.5, 3.5, -8, -84, 12], nod: -.3 * k, jaw: .1, tail: [5 * k, 0, 0], add: { z: 2.2 * k, tilt: [-.34 * k, 0] } }; } });
FEL('help', 3.5, { like: { pose: 'cheer' },
  codex(x) { const q = x < 1 ? 1 : x < 9 ? x - 1 : 1, c = .5 + .5 * Math.cos(q * Math.PI), h = FEL_beat(x);   // (both hands crossed and flung wide over it, and it bounces)
    return { quick: 2, L: [3, 13 - 14 * c, 39 + 3 * c], R: [3, 13 - 14 * c, 39 + 3 * c], palm: [.2, -.5, .85], quill: [.1, .5, .85], gripL: 0, gripR: .6, shut: -.2 + .25 * c, wide: .7 - .5 * c, nod: -.4, leaves: [4 - 3 * c, 4, 3], halo: [1.5 * (1 - c), 3, .2], add: { z: 3.5 * h, tilt: [-.12, 0] } }; },
  dan(x) { const q = x < 1 ? 1 : x < 9 ? x - 1 : 1, c = .5 + .5 * Math.cos(q * Math.PI), h = FEL_beat(x);   // (it howls)
    return { arms: [1.5, 8.5 - 7.5 * c, 10 + 1.5 * c, 82, 74 - 90 * c], nod: -.85, jaw: 1, tail: [5, 5 * Math.sin(x * Math.PI), 1], add: { z: 1.5 + 2.4 * h, tilt: [-.34, 0], feet: [0, .5, 2 * h] } }; } });

/* ---------- what is felt ---------- */
FEL('joy', 1.8, { like: { pose: 'cheer' }, gives: 'arms', rate: [20, 9],
  codex: [[0, { z: 20, shut: 0, wide: 0, L: [4, 9, 21], R: [4, 9, 21], quill: [.5, .2, .8], palm: [.6, 0, .5], gripL: .3, nod: 0, leaves: [0, 1, 0], halo: [0, .3, 0] }], [1, { z: 13.5, shut: .86, wide: 0, L: [6, 6, 12], R: [6, 6, 12], quill: [.4, .3, -.5], palm: [.4, 0, -.8], gripL: 1, nod: .5, leaves: [-5, 3, -5], halo: [-3, 2, 0] }, E.ease.outQuad],
    [2, { z: 34, shut: -.36, wide: 1.1, L: [1, 12.5, 47], R: [1, 12.5, 47], quill: [0, .5, 1], palm: [0, -.4, 1], gripL: 0, nod: -.6, leaves: [10, 11, 9], halo: [5, 12, -.3] }, E.ease.outCubic], [3, { z: 27, shut: -.2, wide: .8, L: [1.5, 13, 41], R: [1.5, 13, 41], quill: [0, .6, .9], palm: [0, -.5, .9], gripL: 0, nod: -.4, leaves: [8, 9, 11], halo: [3, 9, -.2] }],
    [4, { z: 15.5, shut: .3, wide: .3, L: [3, 13, 23], R: [3, 13, 23], quill: [.2, .7, .5], palm: [.2, -.4, .4], gripL: .1, nod: .15, leaves: [5, 6, 6], halo: [1, 5, 0] }, E.ease.inQuad], [5, { z: 20, shut: 0, wide: 0, L: [4, 10, 21], R: [4, 10, 21], quill: [.5, .2, .8], palm: [.6, 0, .5], gripL: .2, nod: 0, leaves: [1, 2, 1], halo: [0, 1, 0] }]],
  dan: [[0, { arms: [3, 4.5, -5, -30, 40], jaw: .2, tail: [0, 0, 0], add: { z: 0, tilt: [0, 0], feet: [0, 0, 0], nod: 0 } }], [1, { arms: [-1, 5.5, -7, -50, 60], jaw: .3, tail: [-3, 0, 0], add: { z: -5, tilt: [.45, 0], feet: [0, 1.5, 0], nod: -.3 } }, E.ease.outQuad],
    [2, { arms: [1.5, 7, 11.5, 80, 62], jaw: 1, tail: [-5, 0, 1], add: { z: 13, tilt: [-.6, 0], feet: [-1, 1, 11], nod: -.7 } }, E.ease.outCubic], [3, { arms: [1, 8, 8, 66, 72], jaw: 1, tail: [6, 0, 1], add: { z: 8, tilt: [-.45, 0], feet: [1, 1.5, 7], nod: -.5 } }],
    [4, { arms: [2, 8, 0, 20, 70], jaw: .7, tail: [8, 0, .6], add: { z: -3.6, tilt: [.2, 0], feet: [0, 2.5, 0], nod: -.1 } }, E.ease.inQuad], [5, { arms: [3, 5, -5, -26, 44], jaw: .3, tail: [2, 0, .3], add: { z: 0, tilt: [0, 0], feet: [0, 0, 0], nod: 0 } }]] });
FEL('pump', 4.5, { like: { pose: 'cheer' },
  codex(x) { const up = x < 1 ? 0 : x < 2 ? FEL_up(x - 1) : x < 3 ? 1 - .75 * FEL_up(x - 2) : x < 4 ? .25 + .75 * FEL_up(x - 3) : x < 5 ? 1 : 1 - FEL_up(x - 5);   // (the quill thrown up like a sword, twice)
    return { quick: 2, R: [4 - 2 * up, 9 - 1.5 * up, 14 + 30 * up], quill: [.1, .1, 1], gripR: 1, L: [4, 7, 15 - 2 * up], palm: [.2, .3, -.9], gripL: 1, shut: .25 - .4 * up, wide: .4 * up, nod: .2 - .55 * up, leaves: [4 * up, 3 + 4 * up, 3 * up], halo: [2 * up, 1 + 4 * up, 0], add: { z: -1.5 + 4 * up, tilt: [-.1 * up, -.12 * up] } }; },
  dan(x) { const up = x < 1 ? 0 : x < 2 ? FEL_up(x - 1) : x < 3 ? 1 - .75 * FEL_up(x - 2) : x < 4 ? .25 + .75 * FEL_up(x - 3) : x < 5 ? 1 : 1 - FEL_up(x - 5);
    return { armR: [2 + up, 5, -5 + 17 * up, -20 + 104 * up, 40], armL: [1.5, 5, -7.5, -60, 40], jaw: .3 + .6 * up, nod: -.4 * up, tail: [4 * up, 3 * up, .3], add: { z: -2.4 + 4.6 * up, tilt: [.2 - .55 * up, -.1 * up] } }; } });
FEL('laugh', 1.6, { like: { pose: 'cheer' },
  codex(x, t) { const b = x < 1 ? FEL_up(x) : x < 2.5 ? 1 : 1 - FEL_up((x - 2.5) / .5), f = x < 2.5 ? 0 : x < 4 ? FEL_up((x - 2.5) / .5) : 1 - FEL_up(x - 4), q = (b + f) * (.5 + .5 * Math.sin(t * 27)), k = Math.max(b, f);   // (its covers flap with it; then it is bent double over them)
    return { shut: (-.1 + .8 * q) * k, wide: .25 * k, L: [6.5, 3 + 1.2 * q, 15.5 + 1.5 * q], R: [6.5, 4 + 1.2 * q, 14 + 1.5 * q], quill: [-.2, .3, -.9], palm: [-.3, .8, .2], gripL: .3, nod: -.75 * b + .75 * f, cock: .22 * Math.sin(t * 5), mask: [-1.5 * b + 2 * f, 0, 1.5 * b - 3 * f + 1.4 * q], leaves: [3 * k + 3 * q, 4, 2 * q], halo: [1 * k, 2, .4 * b], shake: .3 * k, add: { tilt: [-.4 * b + .62 * f, 0], z: 1.2 * q * k - 3 * f } }; },
  dan(x, t) { const b = x < 1 ? FEL_up(x) : x < 2.5 ? 1 : 1 - FEL_up((x - 2.5) / .5), f = x < 2.5 ? 0 : x < 4 ? FEL_up((x - 2.5) / .5) : 1 - FEL_up(x - 4), q = .5 + .5 * Math.sin(t * 27), k = Math.max(b, f), p = Math.max(0, Math.sin(t * 13)) * f;   // (thrown back, its jaws going; then it pounds the floor)
    return { armL: [4.5, 1.5, -5 + 1.5 * q, -20, -40], armR: [4.5 + 4 * f, 1.5 + 2.5 * f, -5 + 1.5 * q - 3 * f + 9 * p, -20 - 34 * f + 60 * p, -40 + 60 * f], nod: -.8 * b + .4 * f, jaw: (.35 + .65 * q) * k, heave: k, tail: [3 * b, 5 * Math.sin(t * 9) * k, 0], add: { tilt: [-.5 * b + .5 * f, 0], z: 1 * q * b - 3.6 * f } }; } });
FEL('applaud', 2.5, { like: { pose: 'cheer' },   // (its pages applaud: the covers brought together on each clap, the leaves blown out; Dan stamps, a foot to each, and clicks its blades)
  codex(x) { const up = FEL_up(x), n = x < 1 ? 0 : x - 1, q = n % 2, c = q < 1 ? 1 - FEL_up(q) : FEL_up(q - 1), a = q < 1 ? 1 - FEL_up(q * 1.4) : 0;
    return { quick: 2, shut: (-.3 + 1.14 * c) * up, wide: .5 * (1 - c) * up, L: [5, 13 - 5 * c, 25 + 3 * c], R: [5, 13 - 5 * c, 25 + 3 * c], palm: [.4, -.3 + .9 * c, .75], quill: [.3, .4, .9], gripL: 0, nod: -.2 + .2 * c, leaves: [-3 + 10 * a, 3 + 8 * a, 2 * a], halo: [-1 + 3 * a, 1 + 5 * a, 0], add: { z: 1.5 - 1.6 * c, tilt: [-.08 + .1 * c, 0] } }; },
  dan(x, t, s, rig, m, lap) { const up = FEL_up(x), n = x < 1 ? 0 : x - 1, q = n % 2, c = q < 1 ? 1 - FEL_up(q) : FEL_up(q - 1), L = lap % 2;   // (L: which foot is up, turn about)
    return { arms: [3.5, 7.5 - 6 * c, 8.5 + 1.5 * c, 66, 46 - 70 * c], jaw: .3 + .5 * (1 - c), nod: -.3 + .25 * c, tail: [3, L ? 5 : -5, .3], add: { z: (1.4 - 2.2 * c) * up, tilt: [-.26 + .1 * c, (L ? .14 : -.14) * (1 - c)], turn: (L ? .14 : -.14) * (1 - c), footL: [0, 1, L ? 7 * (1 - c) * up : 0], footR: [0, 1, L ? 0 : 7 * (1 - c) * up] } }; } });
FEL('anger', 1.9, { like: { pose: 'cast' }, gives: 'arms', rate: [18, 8],   // (it slams itself shut, twice, and glares over the edge; Dan drives both blades down, twice, and roars small)
  codex: [[0, { z: 20, shut: 0, L: [4, 9, 19], R: [4, 9, 19], quill: [.5, .2, .7], palm: [.5, 0, .3], gripL: 1, nod: 0, mask: [0, 0, 0], halo: [0, 1, 0], leaves: [0, 1, 0], shake: 0 }], [1, { z: 27, shut: -.34, L: [0, 12, 40], R: [0, 12, 40], quill: [-.3, .3, .9], palm: [-.2, 0, 1], gripL: 1, nod: -.35, mask: [-1.5, 0, 1], halo: [3, 8, 0], leaves: [5, 6, 3], shake: .1 }, E.ease.outQuad],
    [2, { z: 13.5, shut: .98, L: [9, 7, 7], R: [9, 7, 7], quill: [.7, 0, -.7], palm: [.6, 0, -.8], gripL: 1, nod: .3, mask: [3, 0, -2], halo: [-1, 14, 0], leaves: [9, 12, 0], shake: .5 }, E.ease.inQuad], [3, { z: 14, shut: .96, L: [9, 7.5, 8], R: [9, 7.5, 8], quill: [.7, 0, -.7], palm: [.6, 0, -.8], gripL: 1, nod: .3, mask: [3, 0, -2], halo: [0, 12, 0], leaves: [7, 11, 1], shake: .35 }],
    [4, { z: 27, shut: -.34, L: [0, 12, 40], R: [0, 12, 40], quill: [-.3, .3, .9], palm: [-.2, 0, 1], gripL: 1, nod: -.35, mask: [-1.5, 0, 1], halo: [3, 8, 0], leaves: [5, 6, 3], shake: .1 }, E.ease.outQuad], [5, { z: 13.5, shut: .98, L: [9, 7, 7], R: [9, 7, 7], quill: [.7, 0, -.7], palm: [.6, 0, -.8], gripL: 1, nod: .2, mask: [3, 0, -2], halo: [-1, 14, 0], leaves: [9, 12, 0], shake: .5 }, E.ease.inQuad],
    [6, { z: 17, shut: .55, L: [6, 10, 13], R: [6, 10, 13], quill: [.8, .1, -.3], palm: [.5, .2, -.8], gripL: 1, nod: .1, mask: [4, 0, 0], halo: [1, 9, 0], leaves: [2, 5, 0], shake: .45 }], [7, { z: 20, shut: 0, L: [4, 9, 19], R: [4, 9, 19], quill: [.5, .2, .7], palm: [.5, 0, .3], gripL: .4, nod: 0, mask: [0, 0, 0], halo: [0, 1, 0], leaves: [0, 1, 0], shake: 0 }]],
  dan: [[0, { arms: [3, 4.5, -5, -30, 40], jaw: .3, tail: [0, 0, .5], nod: 0, shake: 0, add: { z: 0, tilt: [0, 0] } }], [1, { arms: [-.5, 6.5, 11, 84, 58], jaw: .9, tail: [5, 0, 1], nod: -.5, shake: 0, add: { z: 3, tilt: [-.55, 0] } }, E.ease.outQuad], [2, { arms: [9, 3, -7, -72, 4], jaw: .5, tail: [9, 0, 1], nod: .1, shake: .4, add: { z: -5, tilt: [.55, 0] } }, E.ease.inQuad],
    [3, { arms: [9, 3, -7, -72, 4], jaw: .6, tail: [8, 0, 1], nod: 0, shake: .3, add: { z: -4.6, tilt: [.5, 0] } }], [4, { arms: [-.5, 6.5, 11, 84, 58], jaw: 1, tail: [5, 0, 1], nod: -.5, shake: 0, add: { z: 3, tilt: [-.55, 0] } }, E.ease.outQuad], [5, { arms: [9, 3, -7, -72, 4], jaw: .8, tail: [9, 0, 1], nod: -.1, shake: .4, add: { z: -5, tilt: [.55, 0] } }, E.ease.inQuad],
    [5.35, { arms: [3, 8, -1, 16, 76], jaw: 1, tail: [6, 0, 1.4], nod: -.55, shake: .35, add: { z: -2, tilt: [.12, 0] } }, E.ease.outCubic], [6, { arms: [3, 8, -1.5, 14, 76], jaw: 1, tail: [6, 0, 1.2], nod: -.5, shake: .3, add: { z: -2, tilt: [.14, 0] } }], [7, { arms: [3, 4.5, -5, -30, 40], jaw: .3, tail: [0, 0, .5], nod: 0, shake: 0, add: { z: 0, tilt: [0, 0] } }]] });
/** grief and despair: how far down in it a body is, by the beats: in over the first, held through what goes round (from b0 to b1), up again after */
const FEL_down = (x, b0, b1) => (x < b0 ? FEL_up(x / b0) : x < b1 ? 1 : 1 - FEL_up(x - b1));
FEL('grief', 1.4, { like: { pose: 'kneel' }, rate: [6, 6],   // (the folio sinks and half shuts on the mask that has gone down into it, its leaves hang under it; Dan down on its hocks, its eyes under its arms)
  codex(x, t) { const k = FEL_down(x, 1, 2), b = Math.sin(t * 9) * Math.max(0, Math.sin(t * 2.6));
    return { z: 20 - 8 * k + .8 * b, tilt: [.34 * k, 0], shut: .58 * k + .06 * b, L: [7.5, 1.4, 21 - 1.5 * k + b], R: [7.5, 1.8, 20 - 1.5 * k + b], quill: [-.3, .6, -.7], palm: [-.2, .8, .5], gripL: .2, gripR: .5, nod: 1 * k, mask: [1.2 * k, 0, -5.5 * k], halo: [-2.5 * k, .06, .55 * k], leaves: [-1.5 * k, .15, -9.5 * k], dark: .7 * k, shake: .35 * k * Math.max(0, Math.sin(t * 2.6)) }; },
  dan(x, t) { const k = FEL_down(x, 1, 2), b = Math.sin(t * 9) * Math.max(0, Math.sin(t * 2.6));
    return { armL: [5.5, -.8, 1.5 + .6 * b, 26, -84], armR: [5.5, .4, .2 + .6 * b, 18, -70], nod: .95 * k, look: .1, jaw: .1, dark: 1, tail: [-3 * k, 5 * k, 0], heave: .5 * k, shake: .3 * k * Math.max(0, Math.sin(t * 2.6)), add: { z: -6.2 * k + .6 * b, at: [-1.5 * k, 0], tilt: [.42 * k, 0] } }; } });
FEL('despair', 2.4, { like: { pose: 'kneel' }, rate: [7, 6],   // (all its leaves let go of, on the floor round it; Dan back on its hocks, howling)
  codex(x, t) { const k = FEL_down(x, 2, 3), a = Math.sin(t * 3.1); return { z: 20 - 10.5 * k, tilt: [-.32 * k, .16 * a * k], shut: -.3 * k, wide: .2 * k, L: [1.5, 6, 17 + 5 * k], R: [1.5, 6, 17 + 5 * k], quill: [-.3, -.6, .5], palm: [-.2, .9, .3], gripL: .1, gripR: .4, nod: -.45 * k, look: .3 * a * k, cock: .3 * a * k, mask: [-.5, 1.2 * a * k, -1.5 * k], halo: [2 * k, 0, 1.2 * k], leaves: [4 * k, 0, 0], shed: k > .5 ? 1 : 0 }; },
  dan(x, t) { const k = FEL_down(x, 2, 3), a = Math.sin(t * 2.4); return { arms: [1.5, 6, -8.4, -76, 60], nod: -1.05 * k, look: .5 * a * k, jaw: (.75 + .25 * Math.max(0, Math.cos(t * 2.4))) * k, dark: 1, tail: [-3, 7 * a * k, 0], add: { z: -6 * k, at: [-2 * k, 0], tilt: [-.42 * k, .24 * a * k], turn: .16 * a * k } }; } });
FEL('cower', 1.6, { like: { pose: 'crouch' }, rate: [14, 7],   // (shut tight behind its own cover, a look over it at the end; rolled up under its scythes)
  codex(x) { const p = x > 2 && x < 3 ? Math.sin(Math.PI * clamp((x - 2) * 1.2, 0, 1)) : 0, k = x < 3 ? 1 : 1 - FEL_up(x - 3);
    return { z: 20 - 8.5 * k, tilt: [.16 * k, 0], shut: .95 * k, wide: 0, L: [6.8, 2.4, 17], R: [6.8, 2.4, 15.5], quill: [.2, -.35, -.9], palm: [.2, .5, .9], gripL: .3, mask: [-1.5 * k, 0, (-9 + 9 * p) * k], nod: .5 * k - .6 * p, look: .8 * p * Math.sin(x * 14), halo: [-3 * k, 0, .1], leaves: [-6.5 * k, .6, -4 * k], shake: .7 * k * (1 - p) }; },
  dan(x) { const p = x > 2 && x < 3 ? Math.sin(Math.PI * clamp((x - 2) * 1.2, 0, 1)) : 0, k = x < 3 ? 1 : 1 - FEL_up(x - 3);
    return { arms: [1.8, .2, 4.8 - 2 * p, 14, -62], nod: (.75 - 1.1 * p) * k, look: .6 * p * Math.sin(x * 14), jaw: .15, tail: [-1, 9 * k, 0], shake: .6 * k * (1 - p), add: { z: (-7.6 + 2 * p) * k, at: [-2 * k, 0], tilt: [.55 * k, 0] } }; } });
FEL('wait', 2.5, { like: { pose: 'block' }, rate: [7, 6],   // (one hand drums on its cover; Dan taps a talon, its arms folded on its chest)
  codex(x, t) { const d = Math.max(0, Math.sin(t * 15)) * (Math.sin(t * 1.9) > -.3 ? 1 : 0); return { L: [7, 3.5, 17 + 2 * d], palm: [.2, .5, -.75], gripL: .5 * d, R: [5.5, 5, 14], quill: [.1, -.5, .9], shut: .42, cock: .24, nod: .1, look: .5 * Math.sin(t * .9), leaves: [-2, .7, 0], add: { tilt: [-.06, .06], z: -.6 } }; },
  dan(x, t) { const d = Math.max(0, Math.sin(t * 15)) * (Math.sin(t * 1.9) > -.3 ? 1 : 0); return { armL: [4.6, -1, -3.5, 8, -98], armR: [3.8, -1, -5, 2, -98], nod: -.05, look: .55 * Math.sin(t * .9), jaw: .15, tail: [2, 5 * Math.sin(t * 3), 0], add: { tilt: [-.2, 0], footR: [2.5, .8, 2.2 * d] } }; } });

/* ---------- at ease: it sits, it dances (a dance is told in beats of the music) ---------- */
FEL('sitDown', 2.5, { like: v => (v % 5 < 3 ? { sit: true } : {}), vs: {}, secs: 1.4 });   // (as both sit by a fire: the bodies' own word, till it leans to get up)
FEL('groove', 1.5, { like: { pose: 'cheer' }, rate: [9, 8],   // (from side to side, a beat to each, up on the beat's half: the hand of that side goes up)
  codex(x, t, s, rig, m, lap) { const c = -Math.cos(Math.PI * (x + lap)), h = FEL_beat(x), r = .5 + .5 * c; return { L: [5, 10 + 1.5 * r, 27 - 11 * r], R: [5, 11.5 - 1.5 * r, 16 + 11 * r], palm: [.4, -.2, .8], quill: [.3, .3, .9], gripL: .2, shut: .2 - .42 * h, wide: .3 * h, cock: -.34 * c, nod: -.1, mask: [0, 1.4 * c, 0], leaves: [2 * h, 2.4, 2 * h], halo: [0, 1.5, .1 * c], add: { at: [0, 4.4 * c], tilt: [0, .26 * c], z: 2.2 * h - .8 } }; },
  dan(x, t, s, rig, m, lap) { const c = -Math.cos(Math.PI * (x + lap)), h = FEL_beat(x), r = .5 + .5 * c; return { armL: [4, 5.5, 5 - 10 * r, 50 - 80 * r, 50], armR: [4, 5.5, -5 + 10 * r, -30 + 80 * r, 50], nod: -.1 + .3 * h, look: .25 * c, jaw: .35 + .35 * h, tail: [3, -7 * c, 0], add: { at: [0, 2.8 * c], tilt: [-.12, .22 * c], turn: .16 * c, z: 1.5 * h - 1, footL: [0, .8, c > 0 ? 3 * h : 0], footR: [0, .8, c > 0 ? 0 : 3 * h] } }; } });
FEL('jig', 2.4, { like: { pose: 'cheer' }, rate: [12, 8],   // (a hop to each half round: Codex beats up by its covers as a bird does, Dan from foot to foot)
  codex(x, t, s, rig, m, lap) { const u = x / 2, f = lap % 2 ? -1 : 1, h = Math.sin(Math.PI * clamp(u * 1.35, 0, 1)); return { shut: .5 - .85 * h, wide: .5 * h, L: f > 0 ? [2, 10, 38] : [6, 5.5, 14], R: f > 0 ? [6, 5.5, 14] : [2, 10, 38], palm: [.2, -.3, .9], quill: f > 0 ? [.2, .7, -.4] : [0, .3, 1], gripL: .2, cock: .2 * f, nod: -.15, leaves: [4 * h, 5, 3 * h], halo: [1.5 * h, 3, 0], add: { z: 7 * h - 1.5, tilt: [0, .16 * f * h], turn: .3 * f * h } }; },
  dan(x, t, s, rig, m, lap) { const u = x / 2, f = lap % 2 ? -1 : 1, h = Math.sin(Math.PI * clamp(u * 1.35, 0, 1)); return { armL: f > 0 ? [2, 6, 10, 76, 50] : [3, 3, -7, -70, 0], armR: f > 0 ? [3, 3, -7, -70, 0] : [2, 6, 10, 76, 50], jaw: .5 + .3 * h, nod: -.2, look: .2 * f, tail: [5 * h, -6 * f, 0], add: { z: 4.5 * h - 1.2, tilt: [-.26, .12 * f], turn: .22 * f, footL: [f > 0 ? 0 : 5 * h, .5, f > 0 ? 3.4 * h : 9 * h], footR: [f > 0 ? 5 * h : 0, .5, f > 0 ? 9 * h : 3.4 * h] } }; } });
FEL('whirl', 3.6, { like: { pose: 'cheer' }, rate: [12, 8],   // (a step to each side, wound up, and round: Codex with its pages standing out all round it, Dan after its own tail)
  step(rig, s, dt) {   // (the whole of it goes round: the body's own spin, which runs out by itself on both. A blow, a cast and what throws it about stop it)
    const x = FEL_at(s, 'whirl'); if (x === null || rig.spin === undefined || s.attack || s.point || s.pose === 'cast' || s.codexPose || s.codexStroke || s.dash || s.hurt || s.down) return;
    const q = x % 5, to = q >= 3 && q < 4 ? TAU * FEL_up(q - 3) : 0; rig.spin += clamp(E.angDiff(rig.spin, to), -42 * dt, 42 * dt); },
  codex(q) { const step = q < 1 ? -Math.cos(Math.PI * q) : q < 2 ? Math.cos(Math.PI * (q - 1)) : 0, w = q >= 2 && q < 3 ? FEL_up(q - 2) : 0, go = q < 3 ? 0 : q < 4 ? q - 3 : 1, k = q >= 3 && q < 4 ? Math.sin(Math.PI * Math.min(1, go * 1.1)) || 0 : 0;
    return { L: [3 + 4 * w, 11 + 4 * k - 5 * w, 20 + 12 * k + 5 * Math.max(0, -step)], R: [3 + 4 * w, 11 + 4 * k - 5 * w, 20 + 12 * k + 5 * Math.max(0, step)], palm: [.2, -.9, .4], quill: [.1, .9, .4], gripL: 0, shut: .5 * w - .36 * k, wide: 1.1 * k, nod: -.35 * k + .2 * w, cock: -.2 * step, leaves: [9 * k - 3 * w, 2 + 9 * k, 4 * k], halo: [4 * k, 1 + 10 * k, 0], add: { at: [0, 3 * step], tilt: [0, .2 * step], turn: -.55 * w, z: 5 * k - 2.5 * w } }; },
  dan(q) { const step = q < 1 ? -Math.cos(Math.PI * q) : q < 2 ? Math.cos(Math.PI * (q - 1)) : 0, w = q >= 2 && q < 3 ? FEL_up(q - 2) : 0, go = q < 3 ? 0 : q < 4 ? q - 3 : 1, k = q >= 3 && q < 4 ? Math.sin(Math.PI * Math.min(1, go * 1.1)) || 0 : 0;
    return { arms: [3 - 2 * k, 6 + 3 * k, -3 + 6 * k + 3 * Math.abs(step), 10 + 14 * k, 60 + 36 * k], look: -1.1 * Math.max(w, k), nod: .2 * k, jaw: .4 + .5 * k, tail: [2, -9 * Math.max(w, k) - 5 * step, 0], add: { z: -2 * w - 1.5 * k, tilt: [.12 * k, -.3 * Math.max(w, k) + .16 * step], at: [0, 2.4 * step], turn: -.6 * w - .5 * k } }; } });
/* the dance for two (E.together, the engine's section 29), hand in hand with a person: where the hands are is told as points of the world and they go there by themselves (24a-stand-ins.js: left_hand_on, right_hand_on);
   this is the rest of them, over that: the quill and the blades held up and away from whom they dance with, a hop to each beat, tall and leaning back as the other turns under the arm, and the bow as they part */
FEL('round', 1.5, { rank: 2.7, like: { pose: 'cheer' }, rate: [9, 9],
  codex(x) {
    if (x >= 4) { const u = x - 4, k = u < .36 ? FEL_up(u / .36) : u < .57 ? 1 : FEL_up((1 - u) / .43); return { tilt: [.8 * k, 0], L: [5.5, 1.5, 17.5 - 5 * k], palm: [-.3, .85, .3], gripL: .6, R: [3 - 2 * k, 9 + 5 * k, 17 - 3.5 * k], quill: [-.5, .7, -.25], nod: .5 * k, mask: [2.4 * k, 0, -2.6 * k], shut: .16 * k, leaves: [0, .4, -2.5 * k], add: { z: -2.4 * k } }; }
    const q = x < 1 ? 0 : x < 2 ? (x - 1) * 6 : 0, h = FEL_beat(q), on = x < 1 ? FEL_up(x) : 1, tw = x >= 3 ? Math.sin(Math.PI * (x - 3)) : 0;
    return { quill: [-.6, .5, .8], gripR: 1, shut: (.12 - .4 * h) * on, wide: (.3 + .5 * tw) * on, cock: .16 * Math.sin(Math.PI * q) * on, nod: -.12, leaves: [3 * on + 4 * tw, 3 + 6 * on, 2 * h], halo: [1 * on, 1 + 4 * on + 5 * tw, 0], add: { z: (2.2 * h - .6 + 1.6 * tw) * on, tilt: [-.1 * on - .1 * tw, .1 * Math.sin(Math.PI * q) * on] } }; },
  dan(x, t, s, rig) {
    if (x >= 4) { const u = x - 4, k = u < .36 ? FEL_up(u / .36) : u < .57 ? 1 : FEL_up((1 - u) / .43); return { armL: [6 + 3 * k, 5 + 2 * k, -3 - 3.5 * k, -30 - 12 * k, 50 - 20 * k], armR: [6 + 3 * k, 5 + 2 * k, -3 - 3.5 * k, -30 - 12 * k, 50 - 20 * k], nod: .1 * k, jaw: .3 * k, tail: [9 * k, 4 * k * Math.sin(u * 40), 0], add: { z: -2 * k, at: [-3.5 * k, 0], tilt: [.72 * k, 0] } }; }
    const q = x < 1 ? 0 : x < 2 ? (x - 1) * 6 : 0, h = FEL_beat(q), on = x < 1 ? FEL_up(x) : 1, tw = x < 2 ? 0 : x < 3 ? FEL_up(x - 2) : 1 - FEL_up((x - 3 - .7) / .3), foot = Math.floor(q) % 2, out = { jaw: .3 + .25 * h, nod: -.2 - .25 * tw, tail: [4 + 3 * tw, 6 * Math.sin(Math.PI * q), 0], add: { z: (1.6 * h - .8 + 2 * tw) * on, at: [-3 * tw, 0], tilt: [(-.22 - .26 * tw) * on, .1 * Math.sin(Math.PI * q) * on], footL: [0, .5, foot ? 0 : 3 * h * on], footR: [0, .5, foot ? 3 * h * on : 0] } };
    for (const k of ['L', 'R']) if ((+s['hand' + k] || 0) > .4) { const p = STD_told(s, k, rig.o.size), up = clamp((p[2] - 22) / 8, 0, 1); out[k] = [...p, -44 + 118 * up, 58 - 30 * up]; }   // (the blades hang down and out to its sides from where the hands meet; the one that is lifted stands up over the two of them)
    return out; } });

/* ---------- washed ashore ----------
   out of the pond with no breath left (E.ACTIONS.ashore: lies, props, coughs, knee, up). The book lies on its face, slammed shut, and coughs the water out of its leaves; the beast lies along the bank and heaves, its jaw wide, and shakes itself as it gets up */
FEL('ashore', 2.4, { rank: 2.7, gives: 'all', rate: [9, 9], like: x => (x < 2 ? { down: 1 } : x < 4 ? { pose: 'crouch' } : {}),
  codex(x) {
    const lie = x < 1 ? 1 : x < 2 ? 1 - .3 * FEL_up(x - 1) : x < 3 ? .7 : x < 4 ? .7 - .4 * FEL_up(x - 3) : .3 * (1 - FEL_up(x - 4)), c = x > 2 && x < 3 ? Math.max(0, Math.sin((x - 2) * Math.PI * 4)) ** 2 : 0, wet = clamp(5 - x, 0, 1);
    return { tilt: [1.5 * lie - .22 * c, 0], L: [8 * lie + 3, 7, 17 - 11 * lie], palm: [.2, .1, -1], gripL: 0, R: [8 * lie + 3, 9, 17 - 11 * lie], quill: [.9, .4, -.1], nod: .5 * lie + .5 * c, mask: [1.5 * lie + 1.8 * c, 0, -1.4 * lie], shut: .5 * lie - .75 * c, leaves: [2.5 * c, .3, -3 * wet], halo: [-1.5 * lie, 0, -1.5 * lie], add: { z: -7.5 * lie + 1.6 * c } }; },
  dan(x) {
    const lie = x < 1 ? 1 : x < 2 ? 1 - .35 * FEL_up(x - 1) : x < 3 ? .65 : x < 4 ? .65 - .4 * FEL_up(x - 3) : .25 * (1 - FEL_up(x - 4)), c = x > 2 && x < 3 ? Math.max(0, Math.sin((x - 2) * Math.PI * 4)) ** 2 : 0, sh = x > 4 ? Math.sin((x - 4) * 34) * (5 - x) : 0;
    return { armL: [6 + 3 * lie, 6 + 3 * lie, -3 - 4.5 * lie, -30 - 20 * lie, 50 - 26 * lie], armR: [6 + 3 * lie, 6 + 3 * lie, -3 - 4.5 * lie, -30 - 20 * lie, 50 - 26 * lie], nod: .45 * lie - .3 * c, jaw: .12 + .8 * c, look: .4 * sh, tail: [-3 * lie + 5 * c, 7 * sh, -2 * lie], add: { z: -4.6 * lie + .8 * c, at: [2 * lie, 0], tilt: [.62 * lie - .16 * c, .34 * sh] } }; } });

// Floor exercise (engine section 39). The beats are the mover's even when the body is not a person's. Codex
// closes edge first, fans the leaves on release, then opens beyond the landing. Dan springs from the forelimbs,
// with the hind feet chasing, and balances the backward turn with the tail. Both spot the floor before they land.
for (const name of ['handspring', 'backHandspring', 'frontPike', 'backLayout']) {
  const { beats, tumbling } = E.ACTIONS[name], { back, high, ratio } = tumbling, way = back ? -1 : 1;
  const total = beats.reduce((n, b) => n + b[1], 0), marks = [0];
  for (const [, d] of beats) marks.push(marks[marks.length - 1] + d * ratio / total);
  const timeAt = x => { const i = Math.min(beats.length - 1, Math.floor(x)); return lerp(marks[i], marks[i + 1], x - i); };
  const phase = x => {
    const u = timeAt(x), a = FEL_up((u - .085) / .91);
    const plant = high ? 0 : FEL_up((u - .21) / .17) * FEL_up((.74 - u) / .16), load = STD_arc(u / .22), land = STD_arc((u - .96) / .31);
    return { a, plant, load, land, air: STD_arc(a), turn: way * TAU * a, open: FEL_up((u - .66) / .3) };
  };
  // Show the sample at its real height. At floor level Dan would have to lay the tip of his blade flat in mid-pike.
  const at = high ? 1.52 : 2.46, vs = { air: true, z: tumbling.lift(timeAt(at)) };
  FEL(name, at, { state: { act: name, actN: at, ...vs }, vs, rate: [18, 9], rank: 3, gives: 'arms', instead: ['air', 'dash'], like: { air: true, dash: true },
    codex(x, t, s) {
      const { turn, air, load, land, plant, open } = phase(x), hold = s.handstand || 0, fan = hold * Math.abs(s.straddle || 0);
      const spread = back && high ? 8 * air : hold * (3 + fan * 6);
      return { quick: 4, over: turn, z: 18 - 3 * load - 3 * land + 2 * plant, tilt: [.27 * way * (load + land), 0],
        shut: .96 * Math.min(1, 2 * air) - .22 * land - .75 * fan, wide: .72 * land + .24 * load + .78 * fan, gripL: 0,
        hands: [3 + 2 * air, 8 - 4 * plant + spread, 18 + 8 * plant + 6 * open], nod: .24 * load - .26 * open,
        leaves: [-6 * way * air, 9 + 6 * open + 5 * hold, 2 * land + hold * Math.sin(t * 4)], halo: [-4 * way * air, 6 + 3 * plant, 0] };
    },
    dan(x, t, s) {
      const { turn, air, load, land, plant, open } = phase(x), fold = high && !back ? air : 0, reach = 5 * plant - 3 * fold;
      const hold = s.handstand || 0, apart = hold * (s.splitLegs || 0), side = hold * Math.abs(s.straddle || 0);
      return { over: turn, z: 13 - 4 * load - 4 * land + 3 * plant, tilt: [.38 + .5 * land + .47 * load + .38 * fold, 0],
        // On a forward plant the scythes travel flatter, so their tips slide out along the floor as the wrists release.
        arms: [4 + reach, 6 + 2 * open, -3 + reach, 18 + (back ? 30 : 8) * plant, 62 - 34 * plant], jaw: .47 * air, nod: -.32 * open,
        footL: [1 - 6 * way * air + 9 * fold + 10 * apart, 4 + 9 * side, 4 * air + 3 * fold], footR: [1 - 3 * way * air + 6 * fold - 10 * apart, 4 + 9 * side, 5 * air + 2 * fold],
        heel: 20 + 34 * air, tail: [7 * way * air + 3 * hold * Math.sin(t * 5), 3 * open - 5 * apart, .6 * land] };
    } });
}
