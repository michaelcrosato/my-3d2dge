/* =============================================================================
 * STAND-INS  how Codex and Dan show the words the Wanderer wears by himself (the engine's Humanoid: sections 11e, 11p and the moves' own, and the words the
 * packages of docs/HANDOFF-HANDS.md bring), one row each (18-characters.js, one row a move; the names a pose may say are there). Two heroes of three stood
 * still in a move they had no pose for. Each in its own manner: Codex folds, shuts like a book, fans its pages, hides behind itself; Dan crouches, bounds,
 * rears, throws its tail. A row here is a word with a pose and no more: nothing in the game says most of them yet (the playground's new version says some: a
 * wall gone over, a block pushed and pulled, hot coals, a slide, a trip, a belt that jerks, a blow from the side, the guard). Whoever makes the move takes its
 * row over, here or in a file of its own, and adds what a player meets (gallery, stage, ghost, held); a word that comes out otherwise in the engine is changed in
 * one place (word, when, entry). What a blow has of each is its gives: only hands that hold on keep themselves (18-characters.js).
 * No words of a player's, no random number, nothing of play. Private names start with STD_.
 * ============================================================================= */
/** how far a run is under it, 0 (standing) to 1, as the body itself eases into one */
const STD_go = rig => clamp((rig.W ? rig.W.run : rig.run) * 1.4, 0, 1);
/** a swing on the body's own clock: rate radians a second, from a phase */
const STD_sin = (rig, rate, at = 0) => Math.sin(rig.t * rate + at);
/** 0 at the ends of u's way, 1 in its middle */
const STD_arc = u => Math.sin(Math.PI * clamp(u, 0, 1));

/* ---------- struck, down, thrown ---------- */
// struck, by the side it came from (hitFrom: radians from the way it faces, + to its right) and its weight (hitK: .3 a flinch, .6 a stagger, 1 off its feet, dying away)
def('moves', 'struck', { when: s => s.hurt && s.hitK, state: { hurt: true, hitK: .8, hitFrom: 1.2 }, secs: .2, vs: { hurt: true }, instead: ['hurt'], rate: [30, 7], rank: 8, much: () => 1, like: { hurt: true },
  codex(x, t, s) { const a = s.hitFrom || 0, c = Math.cos(a), n = Math.sin(a), k = .1 + 1.1 * x;   // (the folio is knocked away, its covers clapping, and the mask, the hands and the leaves are a beat behind it)
    return { quick: 3, L: [2 - 6 * c * k, 9 + 6 * n * k, 21 + 6 * k], R: [2 - 6 * c * k, 9 - 6 * n * k, 21 + 5 * k], gripL: .3, mask: [3 * c * k, 3 * n * k, -2.5 * k], cock: -.5 * n * k, shut: .55 * k, halo: [1, 6, .5 * k], leaves: [7 * k, 5, 2], add: { at: [-7 * c * k, -7 * n * k], tilt: [-.8 * c * k, -.85 * n * k], nod: .3 * c * k, z: -1.5 * k } }; },
  dan(x, t, s) { const a = s.hitFrom || 0, c = Math.cos(a), n = Math.sin(a), k = .1 + 1.1 * x, j = clamp(k * 1.2, 0, 1);
    return { armL: [1 - 5 * c * k, 6 + 3 * n * k, -4 + 9 * k, 30, 70, j], armR: [1 - 5 * c * k, 6 - 3 * n * k, -4 + 9 * k, 30, 70, j], jaw: .8 * k, add: { at: [-4 * c * k, -4 * n * k], z: -1.5 * k, tilt: [-.75 * c * k, -.7 * n * k], turn: .5 * n * k, nod: -.6 * c * k, look: .7 * n * k, tail: [3 * k, 5 * n * k, 0], footL: [-3 * c * k, 2.5 * Math.max(0, n) * k, 0], footR: [-3 * c * k, 2.5 * Math.max(0, -n) * k, 0] } }; } });
// down, by the way it was struck (lie: 'face', 'left', 'right'; without it on its back, the bodies' own fall): Codex a book dropped open on its pages, or shut on
// its cover; Dan sprawled over its arms, or felled on its side
// (Slain so, they have falls of their own that end lying as here: die_face, die_side, 24d-hero-falls.js)
def('moves', 'lie_face', { when: s => (s.pose !== 'die' && s.down > 0 && s.lie === 'face' && s.act !== 'getUp'), entry: 'lie', state: { down: 1, lie: 'face' }, secs: 1, vs: { down: 1 }, instead: ['down', 'hurt'], gives: 'arms', rate: [9, 5], rank: 9, like: { down: 1 },
  codex: { quick: 1.6, z: 5.6, at: [4, 0], tilt: [1.57, .08], turn: .1, shut: .42, wide: .1, L: [14, 11, 1.4], R: [-4, 12, 1.4], quill: [-.5, .85, .03], palm: [.9, -.4, -.05], gripL: .3, gripR: .3, mask: [-1, 1.5, 2], nod: .5, look: .5, cock: .5, halo: [.5, 0, 1.1], leaves: [2, 0, -3], shed: 1, dark: 1 },
  dan: { z: 3.6, at: [6, 0], tilt: [1.5, 0], turn: 0, armL: [8, 3.5, -1, -3, 14], armR: [7, 5.5, -1, -3, 40], feet: [-7, 5, 0], knees: [.2, 1, .1], heel: 84, nod: .25, look: .7, jaw: .3, tail: [0, 3, 0], dark: 1 } });
def('moves', 'lie_side', { when: s => { const l = s.pose !== 'die' && s.down > 0 && s.act !== 'getUp' && s.lie; return l === 'left' ? -1 : l === 'right' ? 1 : 0; }, side: true, entry: 'lie', state: { down: 1, lie: 'right' }, secs: 1, vs: { down: 1 }, instead: ['down', 'hurt'], gives: 'arms', rate: [9, 5], rank: 9, like: { down: 1 },
  codex: { quick: 1.6, z: 3.4, at: [0, 0], tilt: [.12, 1.57], turn: 0, shut: .95, wide: 0, L: [7, -5, 1.4], R: [6, 15, 1.4], quill: [.9, .4, .03], palm: [.7, .7, -.05], gripL: .3, gripR: .3, mask: [1.5, 2, -1], nod: .2, look: -.2, cock: .2, halo: [.5, 0, .4], leaves: [2, 0, -3], shed: 1, dark: 1 },
  dan: { z: 4.4, tilt: [.5, 0], turn: .2, roll: 1.42, armL: [7, -2, -3, -20, -20], armR: [11, -2.5, 1, 4, 4], footL: [5, 2.4, 2.4], footR: [-3, 1.6, 1], heel: 60, knees: [1, 0, .2], nod: .35, look: -.2, jaw: .35, tail: [2, 5, 0], dark: 1 } });
// thrown through the air, turning over (tumble: how far through it, 0 to 1; over 0 one and a half turns' half less one way, below 0 one more the other: section 25), to land as it will lie
def('moves', 'tumble', { entry: 'tumble', state: { tumble: -.45, down: 1, hurt: true, air: true, z: 20 }, secs: .3, vs: { down: 1, hurt: true, air: true, z: 20 }, instead: v => (Math.abs(v) < .45 ? ['down', 'hurt', 'air'] : ['hurt', 'air']), gives: 'arms', rate: [30, 6], rank: 10, like: { hurt: true },   // (its own fall comes in under it for the second half, and is there as it lands)
  codex(x, t, s, rig) { const u = Math.abs(x), way = (s.lie === 'face' ? 1 : -1) * (x < 0 ? 2.5 : -1.5) * Math.PI, e = u < .12 ? u * u / .24 : (u - .06) / .94, b = Math.abs(Math.sin(u * 9));   // (shut tight as it goes, its covers flapping open at each turn, the hands thrown out on what holds them to it)
    return { quick: 6, over: way * e, z: 20, tilt: [0, 0], shut: .8 - .9 * b, wide: .5 * b, L: [-3 - 3 * b, 9 + 6 * b, 22 + 5 * b], R: [2 + 3 * b, 9 + 6 * b, 18 - 5 * b], gripL: 0, nod: -.3, leaves: [4 + 6 * u, 9, 0], halo: [-1, 8, .6] }; },
  dan(x, t, s) { const u = Math.abs(x), way = ((s.lie === 'face') === (x < 0) ? 2.5 : -1.5) * Math.PI, e = u < .12 ? u * u / .24 : (u - .06) / .94, b = STD_arc(u);
    return { over: way * e, z: 12, tilt: [1.1 * b + .3, 0], armL: [2, 8, 4 * b, 30, 80], armR: [4, 6, -3 * b, -20, 60], footL: [4 * b, 5, 5 * b], footR: [-3 + 2 * b, 6, 3 + 4 * b], heel: 10, nod: .6 * b, jaw: .7, tail: [6 * b, 0, 1] }; } });

/* ---------- what ails it (section 28: 1 is all of it, dying away as it wears off) ----------
 * Say all it has: one of them shows, the highest that is said (of: 'ailment'), as the engine has it. Their ranks end in the engine's own (E.AILMENTS): what takes
 * it whole lies over its moves (6.11 to 6.16), what leaves it its legs under every one of them (.01 to .10). One more of yours goes among them the same way, with
 * of and not as here. None shows, but the ice, where something else has its whole body (STD_ELSE); what leaves it its legs steps back for a roll as well
 * (STD_SENT), and what is only worn over what it does for a flinch and a pose by name too (STD_WORN) */
/** something else has its whole body: it lies, is dead, afloat, on a lip, a rope, a seat, a great back, in another's arms, on its hip */
const STD_ELSE = s => s.down > 0 || s.pose === 'die' || !!(s.sit || s.seat || s.swim || s.hang || s.cling || s.held || s.hipSlide || s.slideOn) || (s.swing !== undefined && s.swing !== null);
/** or a roll, a grab for a rope sends it off */
const STD_SENT = s => STD_ELSE(s) || !!(s.dash || s.reach);
/** or a blow has struck it, or it stands in a pose by name */
const STD_WORN = s => STD_SENT(s) || !!(s.hurt || s.pose);
// caught in ice: held as it was, trembling as it gives (18-characters.js rowStill)
def('moves', 'frozen', { still: true, of: 'ailment', entry: 'shocked', state: { frozen: 1 }, codex: {}, dan: {}, rank: 7 });
// struck by lightning: every joint thrown out, two poses a dozen times a second (one, held, where the player asks for less motion), then it sags
def('moves', 'shocked', { entry: 'shocked', of: 'ailment', not: STD_ELSE, state: { shocked: 1 }, secs: .3, instead: ['hurt'], much: rowMuch, rate: [40, 7], rank: 6.16, like: { hurt: true },
  codex(x, t, s, rig) { const j = game.reduceMotion ? .5 : .5 + .5 * clamp(1.7 * STD_sin(rig, 42), -1, 1), q = j * 2 - 1, k = clamp(x / .25, 0, 1);   // (the covers snapped open past flat, every page on end, the mask jolted off its place)
    return { quick: 4, z: 21 + 1.5 * j, tilt: [-.3 + .25 * j, .22 * q], shut: -.38 * k, wide: (1.1 - .3 * j) * k, L: [2 + 3 * j, 15 - 2 * j, 28 - 6 * j], R: [4 - 3 * j, 15 - 3 * j, 21 + 8 * j], quill: [.2, .4 * q, 1], palm: [.1, -.8, .8], gripL: 0, gripR: .4, mask: [-1.5, 1.2 * q, 1.5], nod: -.45, cock: .3 * q, halo: [3.5 - 2 * j, 14, .4 * q], leaves: [7 - 5 * j, 9, 3], shake: .35 * k }; },
  dan(x, t, s, rig) { const j = game.reduceMotion ? .5 : .5 + .5 * clamp(1.7 * STD_sin(rig, 42), -1, 1), q = j * 2 - 1, k = clamp(x / .25, 0, 1);
    return { z: 15 - 1.5 * j, tilt: [-.1 + .3 * j, .2 * q], turn: .25 * q, armL: [1, 9, 5 - 4 * j, 52 - 28 * j, 75], armR: [1, 9, 1 + 4 * j, 24 + 28 * j, 75], feet: [.5 - 1.5 * j, 7.5, 0], nod: -.75 + .3 * j, look: .35 * q, jaw: .9, tail: [9, 3 * q, 1], shake: .35 * k }; } });
// held fast by the feet, in silk or mire (stuck), and by another's arms (held: section 31): it strains one way and the other
def('moves', 'stuck', { entry: 'stuck', of: 'ailment', not: STD_ELSE, state: { stuck: 1 }, much: rowMuch, rate: [9, 7], rank: 6.11, like: { pose: 'crouch' },
  codex(x, t, s, rig) { const a = rig.t * 6.2, k = Math.sin(a), h = Math.max(0, Math.sin(a * 2)), n = Math.sign(k) || 1;   // (its silk is caught: the folio heaves up and aside against it, the hands hauling at its own foot)
    return { z: 14.5 + 3.5 * h, tilt: [.35 + .3 * h, .45 * k], turn: .3 * k, shut: .3 + .25 * h, L: [8, 3.5 + 2 * k, 7 + 5 * h], R: [8, 3.5 - 2 * k, 7 + 5 * h], quill: [.3, .8, .5], palm: [.4, .5, -.8], gripL: 1, nod: .5 - .9 * h, cock: .3 * k, mask: [1, 0, -1], leaves: [-2, 2, 0], halo: [0, 1, .15], shake: .3 * h }; },
  dan(x, t, s, rig) { const a = rig.t * 6.2, k = Math.sin(a), h = Math.max(0, Math.sin(a * 2)), n = Math.sign(k) || 1, L = n < 0 ? h : 0, R = n > 0 ? h : 0;
    return { z: 9 + 2.5 * h, at: [-3.5 * h, 1.5 * k], tilt: [1 - .7 * h, .3 * k], turn: .5 * k, feet: [1.5, 6.5, 0], armL: [5 - 4 * L, 4 + 4 * L, -5 + 9 * L, -50 + 90 * L, 10 + 50 * L], armR: [5 - 4 * R, 4 + 4 * R, -5 + 9 * R, -50 + 90 * R, 10 + 50 * R], nod: .5 - .9 * h, look: .3 * k, jaw: .3 + .5 * h, tail: [4 * h, 5 * k, .6] }; } });
def('moves', 'held', { entry: 'held', state: { held: true }, gives: 'none', rate: [14, 9], rank: 6.5, instead: ['hurt'], like: { hurt: true },
  codex(x, t, s, rig) { const h = Math.max(0, STD_sin(rig, 9)), k = STD_sin(rig, 4.5);   // (squeezed shut; the hands push its covers apart, and lose)
    return { z: 21.5, tilt: [-.15, .16 * k], shut: .95 - .4 * h, wide: 0, L: [6, 4.5 + 3 * h, 21], R: [6, 4.5 + 3 * h, 21], quill: [.2, .2, 1], palm: [.3, -.9, .3], gripL: .2, mask: [-1, 0, 1], nod: -.55 + .2 * h, cock: .25 * k, halo: [-1.5, 3, -.3], leaves: [-6, 5, 0], shake: .3 * h }; },
  dan(x, t, s, rig) { const k = STD_sin(rig, 9), n = STD_sin(rig, 9, 2);
    return { z: 14.5, tilt: [.05, .1 * k], turn: .2 * k, arms: [1.5, 2.2, -8, -84, 10], footL: [1 + 3 * k, 3.4, 2.5 + 2 * n], footR: [1 - 3 * k, 3.4, 2.5 - 2 * n], heel: 10, nod: -.7, look: .3 * n, jaw: .7, tail: [3, 4 * n, 1.2] }; } });
// reeling: its head goes round, and the rest of it after
def('moves', 'dizzy', { entry: 'dizzy', of: 'ailment', not: s => STD_SENT(s) || s.hurt, state: { dizzy: 1 }, much: rowMuch, rate: [7, 5], rank: .1, like: { pant: true },
  codex(x, t, s, rig) { const a = rig.t * 5, c = Math.cos(a), n = Math.sin(a);   // (its leaves fly round its head, as stars do; the hands hang)
    return { L: [5 + 2 * Math.cos(a - 1.3), 9 + 1.5 * n, 11 + n], R: [5 + 2 * Math.cos(a - 1.3), 9 - 1.5 * n, 11 - n], quill: [.4, .3, -.85], palm: [.3, 0, -.95], gripL: .1, mask: [2 * Math.cos(a - .9), 2.6 * Math.sin(a - .9), -1.5], cock: .5 * Math.sin(a - .9), nod: .3 + .3 * Math.cos(a - .9), shut: .12, halo: [0, .5, .5 * c], leaves: [-4.5, 5.5, 14], add: { at: [1.5 * c, 2.5 * n], tilt: [.22 * c, .28 * n], z: -2 } }; },
  dan(x, t, s, rig) { const a = rig.t * 5, c = Math.cos(a), n = Math.sin(a), g = 1 - STD_go(rig);
    return { arms: [2 + 2.5 * Math.cos(a - 1.3), 3.4 + 1.5 * Math.sin(a - 1.3), -8.4, -82, 20 + 20 * Math.cos(a - 1.3)], nod: .55 + .55 * Math.cos(a - .9), look: 1.05 * Math.sin(a - .9), jaw: .5, dark: Math.sin(a * .5) > .6 ? 1 : 0, add: { at: [1.6 * c, 3 * n], z: -1.8, tilt: [.05 + .3 * c, .45 * n], tail: [0, 4 * Math.sin(a - 1.6), 0], footL: [1.5 * c * g, 1.5 * g, 1.6 * g * Math.max(0, Math.sin(a + .9))], footR: [-1.5 * c * g, 1.5 * g, 1.6 * g * Math.max(0, -Math.sin(a + .9))] } }; } });
// afraid: Codex hides behind itself; Dan cowers under its own scythes, the tail between its legs. Running, both look back
def('moves', 'afraid', { entry: 'afraid', of: 'ailment', not: STD_SENT, instead: ['hurt'], state: { afraid: 1 }, much: rowMuch, rate: [10, 5], rank: .09, like: { pose: 'crouch' },
  codex(x, t, s, rig) { const g = STD_go(rig), k = clamp(6 * STD_sin(rig, 2.1), -1, 1), w = STD_sin(rig, 15);
    return rowMix({ z: 14, tilt: [.12, 0], shut: .92, L: [7, 3.2, 26], R: [7, 3.2, 25], quill: [.2, -.35, -.9], palm: [.2, .5, .9], gripL: .2, mask: [-2.5, 0, -8], nod: .35, look: .25 * k, cock: 0, halo: [-2.5, 0, .2], leaves: [-6, 1, -2], shake: .4 }, { z: 21, tilt: [.35, 0], shut: .5 + .3 * Math.abs(w), L: [2 + 3 * w, 9, 31], R: [2 - 3 * w, 9, 31], quill: [-.1, .5, .9], palm: [.1, 0, 1], gripL: 0, mask: [-1, 0, -1], nod: -.1, look: 1.2 * k, cock: 0, halo: [0, 3, .3], leaves: [1, 5, 1], shake: .2 }, g); },
  dan(x, t, s, rig) { const g = STD_go(rig), k = clamp(6 * STD_sin(rig, 2.1), -1, 1), w = STD_sin(rig, 15);
    return rowMix({ z: 6.5, at: [-2, 0], tilt: [1.05, 0], arms: [1.5, .5, 5.5, 8, -58], nod: .5, look: .15 * k, jaw: .15, tail: [-1, 7, 0], shake: .4 }, { z: 12.5, at: [-1, 0], tilt: [.7, 0], arms: [0, 7, 7, 65, 60], nod: -.1, look: 1.2 * k, jaw: .8, tail: [3, 0, 1.2], shake: .15 }, g); } });
// deafened: the hands to the head, bent under it
def('moves', 'deafened', { entry: 'deafened', of: 'ailment', not: STD_WORN, state: { deafened: 1 }, much: rowMuch, rate: [14, 5], rank: .08, like: { pose: 'block' },
  codex: (x, t, s, rig) => ({ L: [2, 6.5, 33], R: [2, 6.5, 33], quill: [-.5, .3, -.85], palm: [0, .9, .4], gripL: 0, nod: .5, mask: [0, 0, -1.5], cock: .15 * STD_sin(rig, 5), shut: .55, halo: [-2, 0, .3], leaves: [3, 7, 2], shake: .2, add: { z: -2.5, tilt: [.25, .1 * STD_sin(rig, 5)] } }),
  dan: (x, t, s, rig) => ({ arms: [2.6, 1.4, 4.2, 24, 158], nod: .85, look: .15 * STD_sin(rig, 5), jaw: .6, shake: .2, add: { z: -3, tilt: [.35, .1 * STD_sin(rig, 5)], tail: [0, 0, .8] } }) });
// blinded: one arm across the eyes, the other feeling the way
def('moves', 'blinded', { entry: 'blinded', of: 'ailment', not: STD_WORN, state: { blinded: 1 }, much: rowMuch, rate: [12, 5], rank: .07, like: { pose: 'block' },
  codex(x, t, s, rig) { const a = rig.t * 3.7, n = Math.sin(a);
    return { L: [6.5, 1, 33], palm: [.1, .95, .2], gripL: .2, R: [11, 5 + 6 * n, 18 + 1.5 * Math.cos(a)], quill: [.9, .5 * n, -.35], nod: -.2, look: -.25, cock: -.2, dark: 1, add: { tilt: [-.2, .06 * n], turn: .2 * n } }; },
  dan(x, t, s, rig) { const a = rig.t * 3.7, n = Math.sin(a);
    return { armL: [6.5, -1.5, 4, 20, -75], armR: [8, 2 + 4.5 * n, -3.5 + Math.cos(a), -16, 10 + 40 * n], nod: -.1, look: -.55, jaw: .35, dark: 1, add: { z: -1, tilt: [-.12, .05 * n], turn: .25 * n, tail: [2, -3 * n, 0] } }; } });
// sick: bent over it, and every few breaths it comes up
def('moves', 'sick', { entry: 'sick', of: 'ailment', not: STD_WORN, state: { sick: 1 }, much: rowMuch, rate: [6, 4], rank: .05, like: { pant: true },
  codex(x, t, s, rig) { const u = (rig.t * .42) % 1, h = u > .62 ? STD_arc((u - .62) / .38) : 0, b = STD_sin(rig, 4.2);   // (it pours itself out, pages first)
    return { L: [7, 3.5, 14], R: [6, 7, 11], quill: [.3, .5, -.8], palm: [-.3, .8, -.2], gripL: .5, nod: .75 + .25 * h, mask: [3 + 2 * h, 0, -3 - 2 * h], cock: .12, shut: .3 - .55 * h, halo: [-1, 0, .5], leaves: [-3 + 5 * h, 1 + 5 * h, -3 - 7 * h], add: { z: -3 - 2.5 * h, tilt: [.5 + .55 * h + .04 * b, .08], shake: 0 } }; },
  dan(x, t, s, rig) { const u = (rig.t * .42) % 1, h = u > .62 ? STD_arc((u - .62) / .38) : 0, g = 1 - STD_go(rig);
    return { arms: [4.5, 4.5, -8.2, -64, 26], nod: .95 + .15 * h, look: .1, jaw: .25 + .75 * h, heave: .8, add: { z: -2.6 - 1.2 * h, at: [-1.5 - 1.5 * h, 0], tilt: [.62 + .28 * h, .06], footL: [0, 1.5 * g, 0], footR: [0, 1.5 * g, 0], tail: [2 + 4 * h, 0, 0] } }; } });
// coughing: three of them and a breath
def('moves', 'coughing', { entry: 'coughing', of: 'ailment', not: STD_WORN, state: { coughing: 1 }, much: rowMuch, rate: [9, 5], rank: .04, like: { pant: true },
  codex(x, t, s, rig) { const u = (rig.t / 1.56) % 1 * 1.56, v = u % .22, k = u >= .66 ? 0 : v < .05 ? v / .05 : Math.max(0, 1 - (v - .05) / .15);   // (a puff of its own pages at each)
    return { L: [7.5, 1.5, 29], palm: [-.2, .8, .5], gripL: .8, nod: .25 + .5 * k, shut: .15 + .45 * k, leaves: [5 * k, 3 + 4 * k, 0], add: { z: -1 - 2 * k, tilt: [.12 + .4 * k, 0] } }; },
  dan(x, t, s, rig) { const u = (rig.t / 1.56) % 1 * 1.56, v = u % .22, k = u >= .66 ? 0 : v < .05 ? v / .05 : Math.max(0, 1 - (v - .05) / .15);
    return { armL: [6, 0, 2, 40, -70], nod: .35 + .5 * k, jaw: .3 + .65 * k, add: { z: -.8 - 1.2 * k, tilt: [.12 + .4 * k, 0], tail: [2 * k, 0, 0] } }; } });
// cold: Codex hugs its own covers shut; Dan its scythes to its chest, the tail about its feet
def('moves', 'cold', { entry: 'cold', of: 'ailment', not: STD_WORN, state: { cold: 1 }, much: x => clamp(x * 2.5, 0, 1), rate: [5, 5], rank: .03, like: { pose: 'crouch' },
  codex: (x, t, s, rig) => ({ shut: .86, L: [7.5, -1.5, 22 + .8 * STD_sin(rig, 10)], R: [8, -1, 18.5 - .8 * STD_sin(rig, 10)], quill: [.1, -.5, .9], palm: [.1, .95, .1], gripL: .7, mask: [.5, 0, -3], nod: .3, halo: [-2, .1, .1], leaves: [-6.5, .4, -1], shake: .25 + .25 * x, add: { z: -2.2, tilt: [.12, 0] } }),
  dan: (x, t, s, rig) => ({ armL: [5, -1, -2.2 + .5 * STD_sin(rig, 10), 22, -104], armR: [4, -1, -3.8 - .5 * STD_sin(rig, 10), 10, -104], nod: .5, jaw: .15 + .15 * Math.abs(STD_sin(rig, 24)), shake: .25 + .25 * x, add: { z: -2.5, tilt: [.12, 0], tail: [0, 7 * (1 - STD_go(rig)), 0] } }) });
// hot: hanging open, fanned
def('moves', 'hot', { entry: 'hot', of: 'ailment', not: STD_WORN, state: { hot: 1 }, much: rowMuch, rate: [5, 5], rank: .02, like: { pant: true },
  codex: (x, t, s, rig) => ({ shut: .12 + .22 * STD_sin(rig, 13), L: [5, 10, 13], R: [8, 3, 29 + 1.5 * STD_sin(rig, 13)], quill: [.2, .5 + .4 * STD_sin(rig, 13), .8], palm: [.4, -.2, -.9], gripL: 0, nod: -.15, mask: [-.5, 0, .5], leaves: [2, 3, 0], add: { z: -1.5, tilt: [-.12, .05 * STD_sin(rig, 2.6)] } }),
  dan: (x, t, s, rig) => ({ arms: [.5, 6.5, -7.4, -68, 62], nod: -.35 + .1 * STD_sin(rig, 1.9), look: .2 * STD_sin(rig, 1.3), jaw: .8 + .2 * STD_sin(rig, 9), heave: 1, add: { z: -1.4, tilt: [-.3, .05 * STD_sin(rig, 1.3)], tail: [0, 0, .5] } }) });
// wet: it drips, and shakes it off now and then
def('moves', 'wet', { entry: 'wet', of: 'ailment', not: STD_WORN, state: { wet: 1 }, much: rowMuch, rate: [6, 6], rank: .01, like: { pose: 'crouch' },
  codex(x, t, s, rig) { const u = (rig.t / 2.4) % 1, k = u > .66 && u < .94 ? Math.sin((u - .66) / .28 * Math.PI) : 0, w = STD_sin(rig, 40) * k;   // (held open to dry, then flapped)
    return { shut: -.1 + .5 * Math.abs(w), wide: .5 * k, L: [5, 11 + 2 * k, 13 + 6 * k], R: [5, 11 + 2 * k, 13 + 6 * k], quill: [.4, .4, -.6 + .8 * k], palm: [.3, -.3, -.9 + k], gripL: 0, nod: .35 - .3 * k, cock: .35 * w, leaves: [2 + 5 * k, 1 + 8 * k, -3 + 3 * k], add: { z: -2, turn: .5 * w, tilt: [.08, .3 * w] } }; },
  dan(x, t, s, rig) { const u = (rig.t / 2.4) % 1, k = u > .66 && u < .94 ? Math.sin((u - .66) / .28 * Math.PI) : 0, w = STD_sin(rig, 40) * k, v = Math.sin(rig.t * 40 - 1.2) * k;   // (a dog out of the river: head, shoulders, hips and tail one after the other)
    return { arms: [2.5, 5 + 3 * k, -7.6 + 2 * k, -76 + 30 * k, 26 + 30 * k], nod: .4 - .2 * k, look: .9 * w, jaw: .2, add: { z: -1.2 - 1.5 * k, tilt: [.1 + .15 * k, .22 * v], turn: .7 * v, tail: [2 * k, 7 * Math.sin(rig.t * 40 - 2.6) * k, 0] } }; } });
// on fire: beating at itself, round and round
def('moves', 'burning', { entry: 'burning', of: 'ailment', not: STD_WORN, state: { burning: true }, rate: [10, 6], rank: .085, like: { hurt: true },
  codex(x, t, s, rig) { const a = rig.t * 17, k = Math.sin(a), n = Math.sin(rig.t * 9);   // (it claps itself shut on the flames, again and again)
    return { shut: .45 + .5 * k, L: [6.5, 4 + 4 * Math.max(0, k), 24 + 6 * k], R: [6.5, 4 + 4 * Math.max(0, -k), 24 - 6 * k], quill: [0, .4, 1], palm: [.2, .6, .8], gripL: 0, nod: -.3, cock: .25 * n, look: .5 * n, mask: [0, n, .5], leaves: [4 + 2 * k, 8, 3], halo: [1, 6, .2 * n], shake: .15, add: { turn: .45 * n, tilt: [.1 * k, .2 * n], z: .8 * k } }; },
  dan(x, t, s, rig) { const a = rig.t * 17, k = Math.sin(a), n = Math.sin(rig.t * 9), L = .5 + .5 * k, R = 1 - L;
    return { armL: [3 + 2 * R, 6.5 - 6 * R, 6 - 6 * R, 70 - 40 * R, 60 - 110 * R], armR: [3 + 2 * L, 6.5 - 6 * L, 6 - 6 * L, 70 - 40 * L, 60 - 110 * L], nod: -.4, look: .6 * n, jaw: .85, add: { turn: .5 * n, tilt: [-.1 + .12 * k, .15 * n], z: .6 * k, tail: [4, 4 * n, 1.2] } }; } });
// held up in the air by something it cannot reach: loose, turning
def('moves', 'lifted', { entry: 'lifted', of: 'ailment', not: STD_ELSE, state: { lifted: 1, z: 12 }, vs: { z: 12 }, gives: 'arms', much: rowMuch, rate: [6, 5], rank: 6.15, instead: ['hurt', 'air'], like: { air: true },
  codex(x, t, s, rig) { const a = rig.t * 1.7, n = Math.sin(a);
    return { z: 20 + n, tilt: [-.35 + .1 * Math.cos(a), .22 * n], turn: .25 * n, shut: .22 + .08 * Math.sin(a * 2.3), L: [1 + 2 * n, 8.5, 8 + n], R: [1 - 2 * n, 8.5, 8 - n], quill: [-.1, .25, -.95], palm: [-.1, 0, -1], gripL: .15, gripR: .5, nod: -.55, cock: .2 * n, mask: [-1, .6 * n, .5], halo: [1, -.4, -.35], leaves: [3, .5, -8] }; },
  dan(x, t, s, rig) { const a = rig.t * 1.7, n = Math.sin(a), k = Math.sin(rig.t * 7) * (.5 + .5 * n);
    return { z: 13, at: [1, 0], tilt: [-.2 + .06 * n, .14 * n], arms: [-1.5, 4.5, -8.6, -86, 40], footL: [-1 + 3 * k, 3.4, -1.6], footR: [-1 - 3 * k, 3.4, -1.6], heel: 8, nod: -.75, look: .3 * n, jaw: .5, tail: [-6, 5 * n, 0] }; } });
// at the brink (tottering: 1 to nothing left; totterDir: the way of the drop, radians), its guard broken (thrownOpen), its blade off a shield (recoil: 1 dying away, its sign the side)
def('moves', 'tottering', { entry: 'tottering', of: 'ailment', not: STD_ELSE, state: { tottering: .8, totterDir: 0 }, much: () => 1, rate: [20, 8], rank: 6.13, instead: ['hurt'], like: (v, s) => ({ teeter: Math.cos(s.totterDir || 0) < 0 ? -1 : 1 }),
  codex(x, t, s, rig) { const a = +s.totterDir || 0, c = Math.cos(a), n = Math.sin(a), k = 1.1 - .6 * x, p = rig.t * 15;
    return { quick: 2, tilt: [(.35 + .7 * k + .08 * Math.sin(rig.t * 11)) * c, (.35 + .7 * k) * n], shut: -.15, wide: .4, L: [5 * Math.cos(p), 13, 23 + 6 * Math.sin(p)], R: [5 * Math.cos(p + 2.5), 13, 23 + 6 * Math.sin(p + 2.5)], palm: [.2, -.6, .7], gripL: 0, nod: c > 0 ? .4 : -.4, leaves: [3, 5, 1], add: { at: [-2.5 * c, -2.5 * n], z: -1.5 * k } }; },
  dan(x, t, s, rig) { const a = +s.totterDir || 0, c = Math.cos(a), n = Math.sin(a), k = 1.1 - .6 * x, p = rig.t * 15, arm = q => [4 * Math.cos(q), 7.5, 1.5 + 5 * Math.sin(q), 25 + 30 * Math.sin(q), 72];
    return { tilt: [.5 + (.2 + .6 * k) * c + (c < 0 ? -.35 : 0), (.25 + .5 * k) * n], armL: arm(p), armR: arm(p + 2.5), nod: c > 0 ? .3 : -.4, jaw: .8, tail: [7 * k, -7 * n * k, 1.2], add: { at: [-2 * c, -2 * n], z: 1, footL: [-6 * c * k, 1 - 3 * Math.min(0, -n) * k, 4 * k * (n > .3 ? 0 : 1)], footR: [0, 1, 4 * k * (n > .3 ? 1 : 0)] } }; } });
def('moves', 'thrown_open', { word: 'thrownOpen', entry: 'thrownOpen', of: 'ailment', not: STD_ELSE, state: { thrownOpen: 1 }, secs: .3, much: x => clamp(x / .14, 0, 1), rate: [30, 6], rank: 6.12, instead: ['hurt'], like: { hurt: true },
  codex(x, t, s, rig) { const u = clamp(t / .24, 0, 1), k = 1 - u, b = STD_sin(rig, 6.5);   // (burst open past flat, then gaping)
    return { quick: 3, z: 19 + 3 * k, tilt: [-.2 - .5 * k + .06 * b, .08], shut: -.35 - .1 * k, wide: .4 + .8 * k, L: [-1 - 3 * k, 14 + 2 * k, 13 + 17 * k], R: [-1 - 3 * k, 14 + 2 * k, 12 + 17 * k], quill: [-.4, .8, .4 * k - .5], palm: [-.2, -.7, .6 * k - .4], gripL: 0, nod: .35 - .9 * k + .1 * b, cock: .15, mask: [-1 - k, 0, -1], leaves: [3 + 7 * k, 2 + 8 * k, 0], halo: [2 * k, 1 + 8 * k, -.3] }; },
  dan(x, t, s, rig) { const u = clamp(t / .24, 0, 1), k = 1 - u, b = STD_sin(rig, 6.5);
    return { z: 12 + 2 * k, at: [-2 - 2 * k, 0], tilt: [.25 - .6 * k + .06 * b, .05], arms: [-2 - 2 * k, 8, -5 + 12 * k, -30 + 80 * k, 95], nod: .35 - 1.1 * k, jaw: .9 - .3 * u, heave: .6, tail: [5 * k, 0, .4], add: { footL: [-4, 1.5, 0], footR: [2.5, 1.5, 0] } }; } });
def('moves', 'recoil', { entry: 'recoil', side: true, state: { recoil: .8 }, secs: .12, much: () => 1, rate: [26, 9], rank: 6, instead: ['hurt'], like: { hurt: true },
  codex: x => ({ quick: 3, R: [-3 * x + 3, 12, 22 + 9 * x], quill: [-.8 * x, .5, .7], gripR: 1, nod: -.3 * x, leaves: [4 * x, 4, 1], add: { at: [-3 * x, 0], tilt: [-.45 * x, 0], turn: .7 * x } }),
  dan: x => ({ armR: [-3 * x, 7, 7 * x - 2, 40 + 30 * x, 90], jaw: .5 * x, add: { at: [-3 * x, 0], tilt: [-.4 * x, 0], turn: .7 * x, nod: -.4 * x, footL: [-3 * x, 1, 0] } }) });
// asleep on its feet, then down: Codex shut on its own ribbon, lying on its back cover; Dan curled up nose to tail. Entranced: drawn along by the hands
def('moves', 'asleep', { entry: 'asleep', of: 'ailment', not: STD_ELSE, state: { asleep: 1 }, secs: 1.4, rate: [1.6, 6], rank: 6.14, instead: ['hurt'], like: { sit: true, doze: true },
  codex: (x, t, s, rig) => ({ z: 6.4 + .5 * STD_sin(rig, 1.7), tilt: [-1.35, .1], shut: .93 - .05 * STD_sin(rig, 1.7), L: [4, 7.5, 2], R: [1, 9.5, 2], quill: [.85, .5, .02], palm: [.9, .2, -.1], gripL: .4, gripR: .3, mask: [2, 0, -2.5], nod: .6, cock: .35, halo: [-1, .1, -1.1], leaves: [-1, 0, -3], shed: 1, dark: 1 }),
  dan: (x, t, s, rig) => ({ z: 4 + .35 * STD_sin(rig, 1.7), tilt: [1.32, .3], turn: .5, armL: [4.5, 2, -1.5, -8, -40], armR: [4, 3, -1.5, -8, -20], footL: [2, 5, 0], footR: [2, 5.5, 0], heel: 80, nod: .3, look: 1.15, jaw: .1, tail: [0, 15, 0], dark: 1 }) });
def('moves', 'entranced', { entry: 'entranced', of: 'ailment', not: STD_WORN, state: { entranced: 1 }, much: rowMuch, rate: [3, 5], rank: .06, like: { reach: true },
  codex: (x, t, s, rig) => ({ L: [12, 4, 24 + .7 * STD_sin(rig, 3)], R: [12, 4, 23 - .7 * STD_sin(rig, 3)], quill: [.8, .1, .3], palm: [1, 0, .1], gripL: 0, nod: -.2, cock: .4 + .06 * STD_sin(rig, 1.3), shut: -.1, halo: [2, .8, 0], leaves: [0, -1.2, 2], add: { z: 1.5, tilt: [-.1, .06 * STD_sin(rig, 2.2)] } }),
  dan: (x, t, s, rig) => ({ arms: [8.5, 2.6, .5 + .5 * STD_sin(rig, 3), 6, 8], nod: -.25, look: .25 * STD_sin(rig, 1.3), jaw: .25, add: { tilt: [-.2, .06 * STD_sin(rig, 2.2)], tail: [3, 3 * STD_sin(rig, 1.6), 0] } }) });

/* ---------- hands at work, and what they hold ---------- */
// on a knee at its work (pose 'kneel' with work, 0 to 1: once round of the hands; section 19v), and on its feet at a top that high (workAt)
def('moves', 'work', { when: s => s.pose === 'kneel' && s.work, state: { pose: 'kneel', work: .3 }, vs: { pose: 'kneel' }, rate: [7, 7], instead: (v, s, t) => (t > .14 ? ['pose'] : []), like: { pose: 'kneel' },   // (the kneel's own pose is let go of once this one is in: before that it would rise first)
  codex(x) { const a = x * TAU, c = Math.cos(a), n = Math.sin(a);   // (down over it as over a page: the left hand holds, the quill works)
    return { quick: 2, z: 12.5, tilt: [.55 + .05 * n, 0], shut: -.05, L: [9 - 1.5 * c, 4.5, 5.5 - .8 * n], R: [9 + 1.8 * c, 5 + .8 * n, 10 + 1.6 * n], quill: [.5, -.55 + .25 * n, -.42 - .1 * n], palm: [.8, .2, -.6], gripL: .6, nod: .55, look: .06 * c, mask: [2, 0, -1.5], halo: [-1, .4, .3], leaves: [-1, .6, 1] }; },
  dan(x) { const a = x * TAU, c = Math.cos(a), n = Math.sin(a);
    return { z: 6.5, at: [-2.5, 0], tilt: [.95, 0], L: [11 + 1.6 * c, 3 + .6 * n, 5 + 1.2 * n, 34 + 9 * n, 152], R: [11 - 1.6 * c, 3 - .6 * n, 5 - 1.2 * n, 34 - 9 * n, 152], feet: [1.5, 6.4, 0], nod: .6, look: .12 * c, jaw: .1, tail: [0, 4, 0] }; } });
def('moves', 'work_at', { word: 'workAt', state: { workAt: 14, work: .3 }, rate: [7, 7], like: { pose: 'block' },
  codex(x, t, s) { const a = (+s.work || 0) * TAU, c = Math.cos(a), n = Math.sin(a);
    return { L: [9.5 - 1.6 * c, 5, x + 1.2 + .6 * n], R: [9 + 1.6 * c, 6, x + 3.6 + 1.2 * n], quill: [.5, -.72 + .15 * n, -.2 - .08 * n], palm: [.9, .2, -.3], gripL: .4, nod: .5, mask: [1.5, 0, -1], add: { tilt: [.28, 0], z: -1 } }; },
  dan(x, t, s) { const a = (+s.work || 0) * TAU, c = Math.cos(a), n = Math.sin(a);
    return { L: [10.5 + 1.6 * c, 3.5, x + 1.5 + .8 * n, 34 + 9 * n, 152], R: [10.5 - 1.6 * c, 3.5, x + 1.5 - .8 * n, 34 - 9 * n, 152], nod: .45, add: { tilt: [.15, 0] } }; } });
// sitting on something (seat: how high its top is over its feet; astride: a leg down each side; seatBank: leant aside; section 19z): it strikes with one hand and holds on with the other
def('moves', 'seat', { state: { seat: 8 }, gives: 'hand', rate: [9, 9], like: { sit: true },
  codex(x, t, s, rig) { const b = +s.seatBank || 0, w = s.astride ? 1 : 0;   // (set down on its lower edge, open on its lap, or closed over the beast's neck and holding on by the covers)
    return { z: x + 7.4 + .3 * STD_sin(rig, 2.1), at: [-1 + w, 0], tilt: [w ? .22 : -.2, b], shut: w ? .42 : -.04, L: [w ? 6.5 : 3.5, w ? 4.5 : 9.5, x + (w ? 4.5 : 1.6)], R: [w ? 6.5 : 3.5, w ? 4.5 : 9.5, x + (w ? 5 : 1.6)], quill: w ? [-.2, .5, .85] : [.1, .3, .95], palm: w ? [.6, .4, -.7] : [.9, -.1, -.3], gripL: w ? 1 : .3, nod: w ? -.05 : .12, cock: -.6 * b, leaves: [0, .8, -1] }; },
  dan(x, t, s, rig) { const b = +s.seatBank || 0, w = s.astride ? 1 : 0;
    return { z: x + 2.6 + .25 * STD_sin(rig, 2.1), at: [-1.5, 0], tilt: [w ? .55 : .12, b], feet: w ? [1, 7.4, Math.max(0, x - 6)] : [8, 4.6, 0], heel: w ? 20 : 18, knees: w ? [.7, .9, .5] : [1, .2, .6], L: w ? [8, 3.5, x + 6.5, -30, 40] : [7, 4.6, x + 3.4, -58, 26], R: w ? [8, 3.5, x + 6.5, -30, 40] : [7, 4.6, x + 3.4, -58, 26], nod: w ? -.1 : .05, jaw: .1, tail: [w ? 2 : -1, w ? 0 : 6, w ? .6 : 0] }; } });
// clinging to a great back, facing it (cling: true, or how its lurch throws him, over -1 and under 1, + to his right; hangZ: how high over his feet his hands have hold)
def('moves', 'cling', { entry: 'cling', state: { cling: .5, hangZ: 28 }, gives: 'none', rate: [14, 9], rank: 2, instead: ['hang', 'air', 'hurt'], like: { hang: true },
  codex(x, t, s, rig) { const h = +s.hangZ || 28, b = x === 1 ? 0 : clamp(x, -1, 1), k = STD_sin(rig, 11);   // (its covers folded round what it holds to, both fists in its hide; thrown aside it swings from them)
    return { quick: 1.6, z: h - 11.5, at: [.5, -6.5 * b], tilt: [-.1 + .12 * Math.abs(b), -.55 * b], turn: -.25 * b, shut: .34 + .04 * k, L: [6.5, 5, h + .5], R: [6.5, 5, h + .5], quill: [.55, .75, .35], palm: [.7, .3, .5], gripL: 1, nod: -.15, look: .5 * b, cock: .3 * b, mask: [1.5, .8 * b, -2.5], halo: [-1, 2, -.1], leaves: [-3, 3, -2], shake: .12 }; },
  dan(x, t, s) { const h = +s.hangZ || 28, b = x === 1 ? 0 : clamp(x, -1, 1);   // (all four dug in, the belly to it)
    return { z: h - 13.5, at: [-1.5, -5.5 * b], tilt: [.32, -.4 * b], L: [7, 4.6, h - 1, 30, -8], R: [7, 4.6, h - 1, 30, -8], footL: [5.5 - Math.max(0, -b) * 4, 6 + 5 * Math.max(0, -b), h - 18], footR: [5.5 - Math.max(0, b) * 4, 6 + 5 * Math.max(0, b), h - 18], heel: -30, knees: [.2, 1, .4], nod: -.35, look: .4 * b, jaw: .55, tail: [3, 6 * b, 1.1] }; } });
// a stab from there, or from a seat (stab: 0 to 1: the right arm drawn up over it, driven down at .45, wrenched out)
def('moves', 'stab', { entry: 'stab', state: { cling: .001, hangZ: 28, stab: .2 }, vs: { cling: .001, hangZ: 28 }, gives: 'none', rate: [12, 10], rank: 3, like: { hurt: true },
  codex(x, t, s) { const h = s.cling || s.hang ? (+s.hangZ || 28) - 8 : (+s.seat || 5) + 8, up = { R: [4, 8, h + 16], quill: [.45, -.25, -.85], add: { tilt: [-.22, 0], nod: -.2 } }, in1 = { R: [9.5, 3, h + 5], quill: [.5, -.2, -.85], add: { tilt: [.3, 0], nod: .35 } };
    return rowAt([[0, { R: [5, 7, h + 9], quill: [.4, .3, .3], add: { tilt: [0, 0], nod: 0 } }], [.32, up, E.ease.outQuad], [.45, in1, E.ease.inQuad], [.66, in1], [1, { R: [5, 7, h + 9], quill: [.4, .3, .3], add: { tilt: [0, 0], nod: 0 } }]], x); },
  dan(x, t, s) { const h = s.cling || s.hang ? (+s.hangZ || 28) - 6 : (+s.seat || 5) + 8, rest = { R: [6, 6, h + 6, 20, 30], jaw: .4, add: { tilt: [0, 0], nod: 0 } }, up = { R: [1.5, 7.5, h + 15, -10, 20], jaw: .9, add: { tilt: [-.3, 0], nod: -.3 } }, in1 = { R: [9.5, 2.5, h + 6, -74, -8], jaw: .9, add: { tilt: [.3, 0], nod: .4 } };
    return rowAt([[0, rest], [.32, up, E.ease.outQuad], [.45, in1, E.ease.inQuad], [.66, in1], [1, rest]], x); } });
// a thing held high: in both hands, for all to see (carryTrophy, 0 to 1: how far up; aloft: section 19k's, for a body that plays no action), or in one (carryHigh: 0 to 1 the right, 0 to -1
// the left), the rest of him free to walk and fight. The game draws the thing: between hand('L') and hand('R'), or at the one
def('moves', 'aloft', { entry: 'carryTrophy', when: s => s.carryTrophy || s.aloft, state: { carryTrophy: 1 }, much: x => clamp(x, 0, 1), rate: [7, 7], rank: 2, instead: ['hold'], like: { pose: 'cheer' },
  codex: (x, t, s, rig) => ({ L: [2.5, 2.6, 41 + .5 * STD_sin(rig, 2.4)], R: [2.5, 2.6, 41 + .5 * STD_sin(rig, 2.4)], quill: [-.4, .85, .1], palm: [.1, .7, .7], gripL: .3, gripR: .6, nod: -.55, shut: -.2, wide: .55, halo: [1.5, 1.4, -.2], leaves: [3, 2.4, 2], add: { z: 1.4, tilt: [-.16, 0] } }),
  dan: (x, t, s, rig) => ({ L: [4.5, 2.4, 36.2 + .4 * STD_sin(rig, 2.4), 24, 62], R: [4.5, 2.4, 36.2 + .4 * STD_sin(rig, 2.4), 24, 62], nod: -.6, jaw: .35, add: { z: 2.4, tilt: [-.42, 0], tail: [2, 0, .3] } }) });
def('moves', 'carry_high', { word: 'carryHigh', entry: 'carryHigh', state: { carryHigh: 1 }, much: x => clamp(Math.abs(x), 0, 1), gives: 'hand', rate: [8, 6], rank: 2, instead: ['hold'], like: { pose: 'wave' },
  codex(x, t, s, rig) { const n = x < 0 ? -1 : 1, H = [2, 9.5, 41 + .5 * STD_sin(rig, 2.4)];   // (one gauntlet over its head; in the right the quill hangs back out of the way)
    return Object.assign({ [n < 0 ? 'L' : 'R']: H, nod: -.14, look: .22 * n, halo: [.6, .6, -.1], add: { z: .5, tilt: [-.04, .09 * n] } }, n < 0 ? { palm: [.15, .25, .95], gripL: .8 } : { quill: [-.4, .25, -.88], gripR: .9 }); },
  dan(x, t, s, rig) { const n = x < 0 ? 'L' : 'R', g = n === 'L' ? -1 : 1; return { [n]: [4.5, 4.8, 36.5 + .5 * STD_sin(rig, 2.4), 34, 40], nod: -.2, look: .2 * g, add: { z: 1.2, tilt: [-.2, .1 * g] } }; } });

/* ---------- weight: pushed, pulled, hauled hand over hand ---------- */
/** where a hand is told to be, a point of the world (handL, handR: how much, with handLX, handLY, handLZ: section 11j), in the body's own frame: [ahead, out to its own side, up], or null */
function STD_told(s, k, size = 1) {
  const q = 'hand' + k, dx = (+s[q + 'X'] || 0) - (s.x || 0), dy = (+s[q + 'Y'] || 0) - (s.y || 0), c = Math.cos(s.facing || 0), n = Math.sin(s.facing || 0);
  return s[q] > 0 ? [(dx * c + dy * n) / size, (k === 'L' ? -1 : 1) * (dy * c - dx * n) / size, ((+s[q + 'Z'] || 0) - (s.z || 0)) / size] : null;
}
/** how far ahead of its middle the face of what it pushes or pulls is: where its hands are told to be, else the word's number, or 9 (told, the engine's number is how far the pose stands back) */
const STD_reach = (v, s) => { const on = ['L', 'R'].map(k => STD_told(s, k)).filter(Boolean); return on.length ? on.reduce((n, p) => n + p[0], 0) / on.length : typeof v === 'number' && v > 1 ? v : 9; };
def('moves', 'push', { state: { push: 9 }, gives: 'none', much: () => 1, rate: [8, 8], like: { pose: 'crouch' },
  codex(x, t, s, rig) { const f = STD_reach(x, s), k = STD_sin(rig, 5);   // (its whole spine to it, the covers laid back like ears, both palms flat)
    return { z: 17.5, at: [-3.5 - .5 * k, 0], tilt: [.62 + .04 * k, 0], shut: -.36, wide: 0, L: [f, 5.5, 20 + .5 * k], R: [f, 5.5, 16.5 + .5 * k], quill: [-.35, .75, .55], palm: [.25, 0, .95], gripL: 0, gripR: .5, nod: .3, mask: [-1, 0, -3], halo: [-1.5, .6, .5], leaves: [-1, 2, -1] }; },
  dan(x, t, s, rig) { const f = STD_reach(x, s), k = STD_sin(rig, 5);
    return { z: 9.5 + .4 * k, at: [f - 17.5, 0], tilt: [1.02, 0], L: [f - .5, 5, 15 + .4 * k, 72, 24], R: [f - .5, 5, 15 + .4 * k, 72, 24], nod: .75, jaw: .25, heave: .4, tail: [1.5, 0, .3] }; } });
def('moves', 'pull', { state: { pull: 9 }, gives: 'none', much: () => 1, rate: [8, 8], like: { reach: true },
  codex(x, t, s, rig) { const f = STD_reach(x, s), k = STD_sin(rig, 5);
    return { z: 16.5, at: [-4.5, 0], tilt: [-.62 - .05 * k, 0], shut: .3, L: [f - .5, 5, 16.5], R: [f - .5, 5, 16.5], quill: [.1, .9, .4], palm: [.9, .3, .1], gripL: 1, nod: -.35, mask: [0, 0, -1], halo: [0, .6, -.3], leaves: [-1, 2, 0] }; },
  dan(x, t, s, rig) { const f = STD_reach(x, s), k = STD_sin(rig, 5);
    return { z: 7.6 + .3 * k, at: [f - 7.4, 0], tilt: [-.27 - .05 * k, 0], L: [f - 1, 4.6, 14, 8, 10], R: [f - 1, 4.6, 14, 8, 10], feet: [f - 4, 5.8, 0], heel: 12, nod: -.05, jaw: .6, tail: [2, 0, .5] }; } });   // (hung back from it by its arms, its feet braced before it)
// a hand on a point of the world, whatever the rest of it does: a latch, a lever, a lid, the face it pushes (handL, handR: E.contact's words). It is there as far
// as it is long; Codex leans to it, Dan's back bends to what is low
for (const [id, k, j, side] of [['left_hand_on', 'L', 'R', -1], ['right_hand_on', 'R', 'L', 1]]) def('moves', id, { word: 'hand' + k, vs: { frame: true },
  state: { ['hand' + k]: 1, ['hand' + k + 'X']: 0, ['hand' + k + 'Y']: 0, ['hand' + k + 'Z']: 33, frame: true }, gives: 'hand', much: x => clamp(x, 0, 1), rate: [14, 10], rank: 2.6,
  like(v, s) { const [f, , z] = STD_told(s, k); return { hold: [f, z - 5, 3, 12] }; },
  codex(x, t, s, rig) { const p = STD_told(s, k, rig.o.size), one = 1 - clamp(+s['hand' + j] || 0, 0, 1), d = E.V3.sub(p, [2, 6, 22]), l = E.V3.len(d), low = clamp((16 - p[2]) / 16, -.6, 1), h = l > 18 ? E.V3.add([2, 6, 22], E.V3.mul(d, 18 / l)) : p;   // (one: it is the only hand told: the head goes with it)
    return Object.assign({ [k]: [h[0], h[1], h[2] + 4 - rig.hover], look: side * one * clamp(Math.atan2(p[1], Math.max(p[0], 4)) * .5, -.5, .8), add: { nod: .3 * low, tilt: [.16 * low, 0] } }, k === 'L' ? { palm: [.9, .1, .2], gripL: .8 } : { quill: [.1, .75, .6], gripR: 1 }); },
  dan(x, t, s, rig) { const p = STD_told(s, k, rig.o.size), one = 1 - clamp(+s['hand' + j] || 0, 0, 1), far = clamp(E.V3.len(E.V3.sub(p, [3, 4.8, 21.5])) - 10.5, 0, 8) * (.5 + .5 * one), down = p[2] < 21 ? 1 : -.6;
    return { [k]: [...p, 24, 60], look: side * .2 * one, add: { tilt: [.1 * far * down, 0], z: -.5 * far * down, nod: .06 * far * down } }; } });
// a rope, a chain drawn down hand over hand (haul: 0 to 1: one hand's pull and then the other's)
def('moves', 'haul', { entry: 'haul', state: { haul: .3 }, gives: 'none', rate: [10, 8], rank: 2, like: { reach: true },
  codex(x) { const a = x * TAU, k = Math.cos(a), at = c => [5.5 - .5 * c, 1.6, 27 + 10 * c];   // (its weight goes on the hand that pulls)
    return { z: 19.5 - 1.5 * Math.abs(Math.sin(a)), tilt: [-.12 + .2 * Math.abs(Math.sin(a)), .16 * Math.sin(a)], shut: .3 + .12 * Math.abs(Math.sin(a)), L: at(k), R: at(-k), quill: [.1, .85, .45], palm: [.2, .2, .95], gripL: 1, nod: -.35, look: .15 * Math.sin(a), leaves: [-1, 1.5, 0] }; },
  dan(x) { const a = x * TAU, k = Math.cos(a), at = c => [7, 1.6, 22.5 + 8.5 * c, 12 + 18 * c, -30];
    return { z: 11.5 - 1.8 * Math.abs(Math.sin(a)), tilt: [.12 + .2 * Math.abs(Math.sin(a)), .14 * Math.sin(a)], turn: .3 * Math.sin(a), L: at(k), R: at(-k), feet: [1.5, 6, 0], nod: -.35, jaw: .4, tail: [1, -3 * Math.sin(a), 0] }; } });

/* ---------- the feet: a step, a wall gone over or kicked off, a slide ---------- */
// a step back from what it faces (stepBack: 0 to 1), aside (stepAside: its sign the side) and in (stepIn): Codex skims, half shut, and opens again; Dan springs low
def('moves', 'step_back', { word: 'stepBack', entry: 'stepBack', state: { stepBack: .4, air: true, z: 4 }, vs: { air: true, z: 4 }, secs: .2, instead: ['air', 'dash'], rate: [30, 9], rank: 2, like: { dash: true },
  codex: x => rowAt([[0, { quick: 3, shut: .3, tilt: [.35, 0], L: [6, 8, 20], R: [6, 8, 20], quill: [.8, .3, .2], palm: [.9, 0, .1], nod: .1, leaves: [-2, 2, 0], add: { z: -3 } }],
    [.4, { quick: 3, shut: .72, tilt: [.6, 0], L: [11, 11, 24], R: [10, 10, 21], quill: [.95, .2, .1], palm: [.9, -.2, .2], nod: -.25, leaves: [6, 3, 0], add: { z: 1 } }],
    [1, { quick: 3, shut: -.05, tilt: [.12, 0], L: [6, 11, 21], R: [6, 10, 20], quill: [.8, .3, .4], palm: [.8, -.1, .1], nod: 0, leaves: [1, 2, 0], add: { z: -1 } }]], x),
  dan: x => rowAt([[0, { z: 8, at: [1, 0], tilt: [1, 0], arms: [3, 4, -5.5, -50, 30], footL: [2.5, 5, 0], footR: [1.5, 5, 0], nod: -.35, jaw: .3, tail: [2, 0, 0] }],
    [.35, { z: 12.5, at: [1.5, 0], tilt: [.85, 0], arms: [5.5, 6.5, 1, 6, 58], footL: [6, 4.6, 4], footR: [8, 4.6, 6], nod: -.4, jaw: .5, tail: [7, 0, .4] }],
    [.62, { z: 8.5, at: [-1, 0], tilt: [1, 0], arms: [4, 7, -2, -12, 60], footL: [2, 6.2, 0], footR: [3.5, 6.2, 0], nod: -.45, jaw: .5, tail: [6, 0, .3] }],
    [1, { z: 11, at: [-1, 0], tilt: [.7, 0], arms: [4, 4.5, -5, -34, 30], footL: [.5, 5, 0], footR: [.5, 5, 0], nod: -.2, jaw: .1, tail: [1.5, 0, 0] }]], x) });
def('moves', 'step_aside', { word: 'stepAside', entry: 'stepAside', side: true, state: { stepAside: .4 }, secs: .2, instead: ['air', 'dash'], rate: [30, 9], rank: 2, like: { dash: true },
  codex(x) { const k = STD_arc(x); return { quick: 3, shut: .55 * k, L: [5 - 2 * k, 9 + 5 * k, 21 + 3 * k], R: [4 + 3 * k, 9 - 3 * k, 21 - 4 * k], quill: [.6, .5, .3], cock: -.2 * k, look: -.35 * k, leaves: [4 * k, 3, 0], add: { tilt: [.05, .75 * k], z: -2 * k } }; },   // (a page turned: it goes edge on, leaning the way it goes)
  dan(x) { const k = STD_arc(x); return { armL: [2, 5 + 4 * k, -6 + 5 * k, -40 + 40 * k, 60], armR: [3.5, 4 + 2 * k, -7, -62, 40], look: -.3 * k, jaw: .3 * k, add: { z: -4 * k, tilt: [.2 * k, .5 * k], footR: [1.5 * k, 4 * k, 0], footL: [-1 * k, 3 * k, 2.5 * STD_arc(x * 1.4)], tail: [3 * k, -6 * k, 0] } }; } });
def('moves', 'step_in', { word: 'stepIn', entry: 'stepIn', state: { stepIn: .4 }, secs: .2, instead: ['air', 'dash'], rate: [30, 9], rank: 2, like: { dash: true },
  codex(x) { const k = STD_arc(x); return { quick: 3, shut: .35 * k, L: [4 - 7 * k, 10 + 2 * k, 20], R: [4 - 6 * k, 10 + 3 * k, 19 + 3 * k], quill: [-.4 + .8 * (1 - k), .6, .5], nod: -.2 * k, leaves: [3 * k, 3, 0], add: { tilt: [.6 * k, 0], z: -3 * k } }; },
  dan(x) { const k = STD_arc(x); return { arms: [-2.5 * k + 2, 5, -4.5 - k, -10 - 40 * (1 - k), 150 * k + 20], nod: -.35 * k, jaw: .4 * k, add: { z: -4.5 * k, tilt: [.55 * k, 0], footL: [5 * k, 0, 0], footR: [-5 * k, 0, 0], tail: [3 * k, 0, 0] } }; } });
// over a low wall on one hand (overWall: 0 to 1, its sign the hand; wallTop, wallIn, wallOut: the top over its feet, how far ahead of its middle the near and the far face are): Codex shuts, lies on the
// air along the top and opens beyond it; Dan goes over it like a hound, forefeet first
def('moves', 'vault', { word: 'overWall', side: true, state: { overWall: .5, wallTop: -4, wallIn: -3, wallOut: 3, air: true, z: 14 }, vs: { air: true, z: 14 }, secs: .2, instead: ['air', 'dash'], gives: 'arms', rate: [14, 9], rank: 2, like: { dash: true, air: true },
  codex(x, t, s) { const f = ((+s.wallIn || 0) + (+s.wallOut || 0)) / 2, top = +s.wallTop || 0, k = STD_arc(x), on = clamp(Math.min(x / .2, (.85 - x) / .25), 0, 1);
    return rowMix({ quick: 3, shut: .9 * k, wide: .5 * (x > .75 ? (x - .75) * 4 : 0), z: 18 + 1.5 * k, tilt: [.35 - .5 * x, -1.15 * k], L: [2 - 3 * k, 9 + 4 * k, 24 + 5 * k], R: [6, 7, 16], quill: [.3, .7, .5], palm: [.2, -.7, .6], gripL: .2, gripR: .5, nod: -.1, cock: .5 * k, leaves: [-3 * k, 5, 2], halo: [-1, 5, 0] }, { R: [clamp(f, -9, 11), 4.5, top + 1], quill: [-.3, .5, .8] }, on); },
  dan(x, t, s, rig) { const f = ((+s.wallIn || 0) + (+s.wallOut || 0)) / 2, top = +s.wallTop || 0, k = STD_arc(x), on = clamp(Math.min(x / .2, (.8 - x) / .25), 0, 1), u = clamp((x - .15) / .7, 0, 1);
    const z = lerp(13, clamp(top + 5, 4 - Math.max(0, rig.z), 13), k);   // (as low over the wall as its arm is long, the hind legs folded up behind and brought through)
    return rowMix({ z, tilt: [.75 + .55 * Math.cos(x * Math.PI), .35 * k], armL: [5 + 3 * k, 5 + 2 * k, -2 + 4 * k, 10, 60], R: [8, 4.5, z + 1, -20, 50], footL: [-7 + 13 * u, 4.6, z - 7 + 4 * k - 4 * u], footR: [-9 + 14 * u, 4.6, z - 8.5 + 5 * k - 3 * u], heel: 40, knees: [1, .3, .5], nod: -.35, jaw: .4, tail: [6 * k, 0, .3] }, { R: [clamp(f, -6, 12), 3.6, top + 1.4, -8, 74] }, on); } });
// up a wall by a foot and over backwards (wallFlip: 0 to 1; planted by .24, over by .79: section 27), and the push off one (kickOff: 1 dying away: section 11p)
def('moves', 'wall_flip', { word: 'wallFlip', entry: 'wallFlip', state: { wallFlip: .5, air: true, z: 20 }, vs: { air: true, z: 20 }, secs: .3, instead: ['air', 'dash', 'down'], gives: 'arms', rate: [24, 9], rank: 3, like: { dash: true, air: true },
  codex(x) { const g = clamp(x / .24, 0, 1), u = clamp((x - .22) / .57, 0, 1), e = u * u * (3 - 2 * u), l = clamp((x - .79) / .21, 0, 1), k = STD_arc(u);   // (its face flat to the stone, wide open; it claps shut and goes over; it opens as it lands)
    return { quick: 3, over: -TAU * e, z: 20 - 1.5 * STD_arc(l), tilt: [-.3 * g * (1 - u) + .15 * l, 0], shut: u > 0 ? .9 * Math.min(1, k * 1.6) - .15 * l : -.3 * g, wide: .6 * g * (1 - u) + .3 * STD_arc(l), L: [9 * g * (1 - u) + 3 * u, 8 - 4 * k + 4 * l, 26 * (1 - u) + 20 * u], R: [9 * g * (1 - u) + 3 * u, 8 - 4 * k + 4 * l, 25 * (1 - u) + 18 * u], palm: [.2, 0, 1], quill: [.2, .5, .8], gripL: .3 * u, nod: -.2, leaves: [-4 * k + 3 * l, 5, 0], halo: [-1.5 * k, 6, 0] }; },
  dan(x) { const g = clamp(x / .24, 0, 1), u = clamp((x - .22) / .57, 0, 1), e = u * u * (3 - 2 * u), l = clamp((x - .79) / .21, 0, 1), k = STD_arc(u);
    return { over: -TAU * e, z: 13 - 4.5 * STD_arc(l) + 1.5 * k, at: [-2 * g * (1 - u), 0], tilt: [.5 - .45 * g * (1 - u) + .35 * k + .35 * l, 0], arms: [1 + 2 * k, 7 - 2 * k, 3 - 6 * k - 4 * l, 20 - 60 * k, 60], footL: [8 * g * (1 - u) + 3 * u - 2.5 * l, 4.6, 9 * g * (1 - u) + 6 * k], footR: [3 * g * (1 - u) + 3 * u - 2.5 * l, 4.8, 4 * g * (1 - u) + 5 * k], heel: 20 + 14 * l, nod: -.3 + .5 * k, jaw: .5, tail: [6 * k, 0, .4] }; } });
def('moves', 'kick_off', { word: 'kickOff', state: { kickOff: .9, air: true, z: 14 }, vs: { air: true, z: 14 }, secs: .12, instead: ['air'], rate: [30, 7], rank: 2, much: x => clamp(x * 3, 0, 1), like: { air: true },
  codex: x => ({ quick: 3, shut: .9 * x, wide: .6 * (1 - x), tilt: [.45 - .9 * x, 0], L: [1 - 8 * x, 6 + 7 * (1 - x), 20 + 5 * (1 - x)], R: [1 - 8 * x, 6 + 7 * (1 - x), 19 + 5 * (1 - x)], quill: [.4 - .8 * x, .6, .5], palm: [-.6 * x, -.4, .5], nod: -.2, leaves: [5 * (1 - x) - 2, 4, 0], halo: [0, 4, 0] }),
  dan: x => ({ tilt: [.9 + .2 * x, 0], arms: [5 - 6 * x, 7, 2, 12, 60 + 40 * x], footL: [-10 + 5 * x, 4, 4 + 4 * x], footR: [-7 + 3 * x, 4.4, 2.5 + 4 * x], heel: 60, nod: -.35, jaw: .5, tail: [4, 0, .2] }) });
// down a slope or out of a run on the hip or the seat (hipSlide, slideOn): Codex on its spine like a sled, Dan on its haunch, one scythe trailing in the ground
def('moves', 'slide', { when: s => s.hipSlide || s.slideOn, state: { slideOn: 'hip', hipSlide: true, vx: 110 }, vs: { vx: 110 }, instead: ['run', 'dash'], gives: 'arms', rate: [16, 9], rank: 2, like: { dash: true },
  codex: (x, t, s, rig) => ({ quick: 2, z: 7.4 + .3 * STD_sin(rig, 23), at: [-2, 0], tilt: [-1.02, .16], shut: .1, wide: .15, L: [-9, 10.5, 9], R: [-7.5, 9.5, 1.5], quill: [-.95, .25, .05], palm: [-.8, -.4, .3], gripL: .2, nod: .75, mask: [2, 0, -1.5], halo: [-.5, 2, .6], leaves: [-3, 2, 4] }),
  dan: (x, t, s, rig) => ({ z: 4.4 + .2 * STD_sin(rig, 23), at: [-3, 0], tilt: [-.42, -.3], turn: .35, footL: [10, 4.4, 2.6], footR: [6.5, 6.4, .6], heel: 8, knees: [.6, .5, 1], armR: [-4, 5, -6, -26, 150], armL: [4, 7.5, 3, 24, 66], nod: .35, jaw: .45, tail: [2, 0, .5] }) });

/* ---------- the guard, and what a floor and the air do ---------- */
// a blow thrown off the guard (parry: 0 to 1 through .35 s), and one that only strikes it (guardHit: its weight; guardHitFrom: where from): section 19x
def('moves', 'parry', { state: { pose: 'block', parry: .3 }, vs: { pose: 'block' }, secs: .2, rate: [40, 8], rank: 3, like: { pose: 'cheer' },
  codex: x => rowAt([[0, { quick: 4, shut: .75, wide: .2, tilt: [-.05, 0], L: [8, 6, 21], R: [8, 6, 21], quill: [.4, .5, .8], palm: [.6, .3, .7], gripL: .6, nod: .1, mask: [0, 0, -1], halo: [1, 5, 0], leaves: [-2, 6, 0] }],
    [.16, { quick: 4, shut: -.42, wide: 1.1, tilt: [-.26, 0], L: [5, 17, 27], R: [6, 17, 25], quill: [.2, .95, .35], palm: [.3, -.9, .4], gripL: 0, nod: -.35, mask: [0, 0, 1], halo: [4, 9, 0], leaves: [9, 8, 2] }, E.ease.outQuad],
    [.5, { quick: 4, shut: -.34, wide: .8, tilt: [-.16, 0], L: [4, 16, 24], R: [5, 16, 23], quill: [.3, .9, .4], palm: [.3, -.8, .5], gripL: 0, nod: -.25, mask: [0, 0, .5], halo: [2.5, 5, 0], leaves: [7, 5, 1] }],
    [1, { quick: 4, shut: .3, wide: .2, tilt: [-.08, 0], L: [6, 9, 20], R: [6, 9, 20], quill: [.4, .5, .8], palm: [.5, .2, .6], gripL: .4, nod: 0, mask: [0, 0, 0], halo: [.5, 2, 0], leaves: [0, 2, 0] }]], x),
  dan: x => rowAt([[0, { z: 11, tilt: [.6, 0], arms: [6.5, -.5, -1, 41, -70], nod: .1, jaw: .3, tail: [1, 0, 0] }],
    [.16, { z: 14, tilt: [.12, 0], arms: [3, 9.5, 3.5, 18, 78], nod: -.55, jaw: 1, tail: [6, 0, .6] }, E.ease.outQuad],
    [.5, { z: 13.4, tilt: [.2, 0], arms: [3, 9.2, 2, 6, 82], nod: -.4, jaw: .8, tail: [4, 0, .5] }], [1, { z: 12.4, tilt: [.45, 0], arms: [4, 5, -3, -8, 30], nod: -.1, jaw: .2, tail: [1, 0, 0] }]], x) });
def('moves', 'guard_hit', { word: 'guardHit', state: { pose: 'block', guardHit: .8, frame: true }, vs: { pose: 'block', frame: true }, secs: .15, much: () => 1, rate: [40, 8], rank: 2, like: { hurt: true },
  codex: x => ({ quick: 3, mask: [-1.5 * x - .5, 0, -2 - 1.5 * x], leaves: [3 * x - 4, 5, 0], shake: .5 * x, add: { at: [-3 * x, 0], tilt: [-.28 * x, 0], z: -2 * x } }),
  dan: x => ({ jaw: .5 * x, shake: .4 * x, add: { z: -3 * x, at: [-3 * x, 0], tilt: [-.12 * x, 0], nod: .3 * x, footL: [-2 * x, 1.2 * x, 0], footR: [1 * x, 1.2 * x, 0], tail: [2 * x, 0, 0] } }) });
// a foot that slips (slip: 0 to 1, down on its seat at the end: section 17y), one that trips (stumble: 0 to 1: 19d), one snatched off what burns it (hotFoot: its sign the foot: 19e)
def('moves', 'slip', { state: { slip: .5 }, secs: .2, instead: ['sit'], rate: [20, 8], rank: 3, like: { teeter: -1 },
  codex(x, t, s, rig) { const k = clamp(x / .5, 0, 1), d = clamp((x - .7) / .3, 0, 1), a = rig.t * 15;
    return { quick: 2, tilt: [-.55 * k - .3 * d, .15 * Math.sin(a * .5)], shut: -.12, wide: .3 * k, L: [4 * Math.cos(a), 12, 23 + 5 * Math.sin(a) - 15 * d], R: [4 * Math.cos(a + 2.4), 12, 23 + 5 * Math.sin(a + 2.4) - 15 * d], palm: [.2, -.6, .7], gripL: 0, nod: .4, leaves: [3, 5, 1], add: { at: [3 * k, 0], z: -3 * k - 7.5 * d } }; },
  dan(x, t, s, rig) { const k = clamp(x / .5, 0, 1), d = clamp((x - .7) / .3, 0, 1), a = rig.t * 15, arm = q => [3 * Math.cos(q), 7.5, 2 + 4 * Math.sin(q) - 5 * d, 20 + 28 * Math.sin(q), 72];
    return { z: 12 - 2 * k - 5.4 * d, tilt: [.35 - .6 * k + .2 * d, .12 * Math.sin(a * .5)], armL: arm(a), armR: arm(a + 2.4), footR: [7 * k, 4.4, 3.2 * k * (1 - d)], footL: [-1 + 6 * d, 5, 0], nod: .35, jaw: .7, tail: [6 * k, 4 * Math.sin(a * .5), .8] }; } });
def('moves', 'stumble', { state: { stumble: .3, vx: 60 }, vs: { vx: 60 }, secs: .2, rate: [24, 8], rank: 3, like: { hurt: true },
  codex(x, t, s, rig) { const k = x < .35 ? x / .35 : 1 - clamp((x - .45) / .55, 0, 1), a = rig.t * 14;
    return { quick: 3, tilt: [.95 * k, .12 * k], shut: .1, L: [12, 8, 21 - 15 * k], R: [1 - 6 * k, 12, 21 + 6 * k * Math.abs(Math.sin(a))], quill: [-.4, .5, .7], palm: [.8, 0, -.5], gripL: 0, nod: -.3 * k, leaves: [3 * k, 5, 2 * k], add: { at: [4 * k, 0], z: -5 * k } }; },
  dan(x, t, s, rig) { const k = x < .35 ? x / .35 : 1 - clamp((x - .45) / .55, 0, 1);
    return { armL: [6.5, 4, -7 + k, -62 + 20 * k, 24], armR: [1 - 5 * k, 7, -4 + 8 * k, -20 + 60 * k, 84], nod: -.4 * k, jaw: .7 * k, add: { z: -4.5 * k, at: [3 * k, 0], tilt: [.6 * k, .1 * k], tail: [6 * k, 0, .6 * k] } }; } });
def('moves', 'hot_foot', { word: 'hotFoot', side: true, state: { hotFoot: 1 }, much: () => 1, rate: [14, 10], rank: 2, like: { pose: 'crouch' },
  codex: (x, t, s, rig) => ({ quick: 2, L: [3, 11, 28], R: [7, 5, 10], quill: [.3, .7, .6], gripR: .8, palm: [.1, -.6, .8], gripL: 0, nod: .35, cock: .25, leaves: [2, 5, 2], add: { z: 3.5 + 1.5 * Math.abs(STD_sin(rig, 12.5)), tilt: [.12, .3] } }),   // (its silk snatched up off the floor)
  dan: (x, t, s, rig) => ({ footR: [2.5, 4.6, 7], arms: [2, 7, 4, 40, 74], nod: .3, look: .3, jaw: .7, add: { z: 1.5 + 1.2 * Math.abs(STD_sin(rig, 12.5)), at: [0, -2], tilt: [-.2, -.22], tail: [5, 4, .6] } }) });
// an arm before the face, in the wind or the spray (faceArm; braceDir: where it comes from), and braced for what is about to shake it (brace)
def('moves', 'face_arm', { word: 'faceArm', state: { faceArm: 1 }, rate: [7, 6], rank: 1, like: { pose: 'block' },
  codex: (x, t, s, rig) => ({ L: [7.5, 1.5, 33 + .4 * STD_sin(rig, 9)], palm: [.1, .95, .3], gripL: .4, nod: .25, look: .1, shut: .35 + .06 * STD_sin(rig, 14), halo: [-1, 1, .35], leaves: [-3, 2, 0], add: { tilt: [.3, 0], z: -1.5 } }),
  dan: (x, t, s, rig) => ({ armL: [6, -1.6, 3.4 + .3 * STD_sin(rig, 9), 26, -72], nod: .35, look: .12, jaw: .1, add: { z: -2, tilt: [.28, 0], tail: [0, 0, .5] } }) });
def('moves', 'brace', { state: { brace: 1, braceDir: .5, frame: true }, vs: { frame: true }, rate: [12, 6], rank: 1, like: { pose: 'crouch' },
  codex(x, t, s) { const way = Number.isFinite(s.braceDir), c = way ? Math.cos(s.braceDir) : 0, n = way ? Math.sin(s.braceDir) : 0;   // (braceDir: the way it is pushed; it leans against that)
    return { quick: 1.6, hands: [3, 13, 15], palm: [.4, -.5, -.6], gripL: 0, nod: .2, shut: .3, leaves: [-3, 1, -1], shake: .12, add: { z: -4, tilt: [.12 - .3 * c, -.3 * n] } }; },
  dan(x, t, s) { const way = Number.isFinite(s.braceDir), c = way ? Math.cos(s.braceDir) : 0, n = way ? Math.sin(s.braceDir) : 0;
    return { arms: [3.5, 6.5, -6.5, -48, 56], nod: -.1, jaw: .35, shake: .1, add: { z: -4.5, tilt: [.35 - .3 * c, -.3 * n], footL: [2.5, 2.6, 0], footR: [-2.5, 2.6, 0], tail: [1, 0, .3] } }; } });
// flung on a wall and down it (splat: 0 to 1: flat by .27, down by .67, sat at its foot: section 25), backed off along the floor from what stands over it (scramble), a hard landing (crumple: 0 to 1)
def('moves', 'splat', { entry: 'splat', state: { splat: .15 }, secs: .2, instead: ['hurt', 'sit', 'lie', 'down', 'air'], gives: 'arms', rate: [24, 7], rank: 10, like: { hurt: true },
  codex: x => rowAt([[0, { quick: 5, z: 21, at: [-6, 0], tilt: [-.06, .12], shut: -.4, wide: .9, L: [-5, 15, 28], R: [-5, 15, 22], quill: [.05, .7, .7], palm: [-.1, -.8, .6], gripL: 0, nod: -.35, cock: .3, halo: [3, 0, 0], leaves: [8, 1, 4], shed: 0, dark: 0 }],
    [.27, { quick: 5, z: 21, at: [-6, 0], tilt: [-.04, .16], shut: -.36, wide: .7, L: [-5, 15, 27], R: [-5, 15, 21], quill: [.05, .7, .7], palm: [-.1, -.8, .6], gripL: 0, nod: -.1, cock: .35, halo: [2, 0, 0], leaves: [7, 1, 1], shed: 0, dark: 0 }],
    [.67, { quick: 5, z: 8.8, at: [-5.5, 0], tilt: [-.16, .22], shut: .05, wide: .1, L: [-2, 12, 5], R: [0, 12, 4], quill: [.8, .5, .05], palm: [.6, -.3, -.4], gripL: .2, nod: .4, cock: .4, halo: [0, .3, .2], leaves: [3, .5, -6], shed: .6, dark: .4 }, E.ease.inQuad],
    [1, { quick: 5, z: 8.4, at: [-5, 0], tilt: [-.2, .24], shut: .16, wide: 0, L: [3, 11.5, 1.6], R: [4, 12, 1.6], quill: [.85, .5, .03], palm: [.9, -.1, -.2], gripL: .2, nod: .7, cock: .45, halo: [-.5, .1, .4], leaves: [2, .2, -6], shed: 1, dark: .8 }]], x),
  dan: x => rowAt([[0, { z: 14, at: [-5, 0], tilt: [-.12, .06], arms: [-3, 9.5, 4, 30, 88], feet: [-1.5, 6.5, 2], heel: 12, nod: -.6, look: .2, jaw: 1, tail: [2, 8, 0], dark: 0 }],
    [.27, { z: 13.6, at: [-5, 0], tilt: [-.08, .08], arms: [-3, 9.5, 2.5, 20, 90], feet: [-1.5, 6.5, 1], heel: 12, nod: -.2, look: .3, jaw: .8, tail: [1, 8, 0], dark: 0 }],
    [.67, { z: 5, at: [-5, 0], tilt: [.02, .14], arms: [1, 7, -6, -30, 60], feet: [6, 5.5, 0], heel: 22, nod: .5, look: .3, jaw: .5, tail: [0, 9, 0], dark: .4 }, E.ease.inQuad],
    [1, { z: 4.6, at: [-4.5, 0], tilt: [.12, .16], arms: [2.5, 6.5, -7.5, -34, 50], feet: [7, 5.8, 0], heel: 20, nod: .75, look: .35, jaw: .3, tail: [0, 9, 0], dark: .7 }]], x) });
def('moves', 'scramble', { entry: 'scramble', state: { scramble: true, down: 1 }, vs: { down: 1 }, instead: ['down', 'hurt'], gives: 'arms', rate: [10, 7], rank: 10, like: { down: 1 },
  codex(x, t, s, rig) { const a = rig.t * 15, k = Math.sin(a);   // (half open on its back edge, rowing itself off backwards)
    return { quick: 2, z: 9, tilt: [-.75, .12 * k], shut: .35 + .12 * Math.abs(k), L: [-3 - 4 * k, 11, 2 + 3 * Math.max(0, Math.cos(a))], R: [-3 + 4 * k, 11, 2 + 3 * Math.max(0, -Math.cos(a))], quill: [.8, .5, .3], palm: [.3, -.3, -.8], gripL: .2, nod: .85, leaves: [1, 5, -1], shake: .15 }; },
  dan(x, t, s, rig) { const a = rig.t * 15, k = Math.sin(a), c = Math.cos(a);
    return { z: 6.2, tilt: [-.5, .1 * k], armL: [-3 - 2 * k, 6.5, -5 + 1.5 * Math.max(0, c), -40, 120], armR: [-3 + 2 * k, 6.5, -5 + 1.5 * Math.max(0, -c), -40, 120], footL: [9 + 3 * k, 5.4, 2.5 * Math.max(0, -c)], footR: [9 - 3 * k, 5.4, 2.5 * Math.max(0, c)], heel: 14, knees: [.3, .4, 1], nod: .75, jaw: .8, tail: [1, 5 * k, 1] }; } });
def('moves', 'crumple', { entry: 'crumple', state: { crumple: .25 }, secs: .2, instead: ['hurt', 'land'], rate: [30, 7], rank: 6, like: { pose: 'crouch' },
  codex(x, t, s, rig) { const k = x < .15 ? x / .15 : 1 - clamp((x - .55) / .45, 0, 1), n = Math.sin(rig.t * 15) * clamp((x - .3) * 5, 0, 1) * k;
    return { quick: 4, z: 21 - 12.5 * k, tilt: [.65 * k, .05], shut: .85 * k, L: [9, 11, 21 - 18 * k], R: [8, 11, 21 - 18 * k], quill: [.7, .6, .1], palm: [.8, -.2, -.5], gripL: .2, nod: .6 * k, look: .5 * n, cock: .35 * n, mask: [1, 0, -3 * k], leaves: [5 * k, 3, -3 * k] }; },
  dan(x, t, s, rig) { const k = x < .15 ? x / .15 : 1 - clamp((x - .55) / .45, 0, 1), n = Math.sin(rig.t * 15) * clamp((x - .3) * 5, 0, 1) * k;
    return { z: 13 - 8.6 * k, tilt: [.5 + .75 * k, 0], arms: [4.5, 6, -7.2 + 1.5 * k, -65 + 35 * k, 17 + 30 * k], feet: [1, 5 + 2.5 * k, 0], nod: .75 * k, look: .8 * n, jaw: .5 * k, tail: [5 * k * (x < .3 ? 1 : .2), 0, 0] }; } });
