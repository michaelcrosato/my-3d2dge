/* =============================================================================
 * PLAYABLE CHARACTERS: the heroes the player picks (NEW GAME on the title). Each is registered in a file of its own:
 *   def('characters', id, spec)
 * and the game asks the entry wherever heroes differ (never the id), so a new hero needs no edits to shared code.
 * docs/CHARACTERS.md is the recipe; `npm run new:character -- <id>` writes a starting point; `npm run character:check --
 * <id>` checks one (the body contract below, the character test, the character sheet). A spec:
 *   name, title, color, desc, style    the character menu and the title ('Codex', 'The Unwritten', '#9cebdd', ...): its
 *                                      words are lines, character.<id>.name, .title, .desc and .style, in its own part's
 *                                      lines file (TX('character.codex.name'); DESIGN.md, Words)
 *   skills: [ids]                      the starting skills (rank 1), slotted in this order on LMB, RMB, 1-4. A skill spec
 *                                      with character: id belongs to that hero alone (skillAvailable)
 *   speed, acceleration                running speed (world units a second) and how fast he gets there
 *   dodgeTime, dodgeSpeed              the dodge: how long (s) and how fast
 *   mass (1), moves                    how heavy its body is and what it can do, where the engine's own bodies wear it (the playground's new version): the
 *                                      engine's section 11m. moves: the names of the moves its rig has a pose for (a Humanoid has them all and says
 *                                      nothing). The game's own hero reads neither: he goes by acceleration, dodgeTime and 24-moves.js, so checkRig
 *                                      asks his body for every state below, whatever its moves say
 *   head (26), r (4.5)                 how tall (bars, text and effects sit there) and the collision radius
 *   finishes (40)                      reach to finish or lift a foe on its knees, in world units. Extra reach needs clear ground (23-executions.js)
 *   aloft (head and 4)                 for a body that is no Humanoid: how high it holds somebody over its head, clear of all that is up there (23b-throw.js)
 *   saveKey ('ed:save:<id>')           its save slot (the Wanderer keeps the original 'ed:save')
 *   stats(h, add)                      flat bonuses: add('ember', 25) (stat names: 15-stats.js)
 *   init(h)                            fields of its own on every new or loaded hero (Codex: its manuscript pages)
 *   prime(h)                           fill its own resource for a cast outside real play: the gallery's demos,
 *                                      Tools' unlimited resources and the character test call it (Dan: a ripe brood)
 *   kit(h)                             the starting gear, over the shared kit (longsword, tunic, shoes, cape)
 *   look: { build, hair, outfit, colors: { skin, hair, cloth, ... } }   its own look under the gear: E.Humanoid options
 *                                      over the classic look (HERO_LOOK, 20-hero.js); gear still changes it, the Echo and
 *                                      the paper doll wear it too
 *   rig(h, look, over)                 its body. Default: an E.Humanoid dressed from the gear (look, see heroLook) with
 *                                      `over` on top (the Echo passes spectral colors). A custom body keeps the BODY CONTRACT
 *   ghostFields: [names]               the hero's own fields its body reads (Dan's brood, Codex's manuscript), sent with
 *                                      each frame of a 52in1 ghost race so the other copies' ghost of him wears them too
 *                                      (98-hub.js; a body is otherwise posed from its rig state alone)
 *   poses: { row id: a pose }          its own poses for the moves' rows (one row a move, below), over what a row itself has under its id
 *   ownLayers: true                    the body animates its own dodge, potion and wounds: the Wanderer's layers (the
 *                                      somersault, the IK flask, the hand to the side, footsteps, settling the cape) are skipped
 *   dropIn(h, from)                    -> the action for arriving in a depth from `from` units up (default: fall and land)
 *   titlePose(t)                       -> rig state for the title screen's 12 s loop (default: the sword kata)
 *   preview(h, part, t)                -> rig state added to the character menu's preview (part 0 idle, 1 run, 2 dodge, 3 cast)
 *   titleZoom: [short, tall]           the title camera's zoom on short and tall screens (default [1.05, 1.75])
 *   dollHeight (31)                    its height in world units, to fit it on the bag's paper doll
 *   menuNotes(C) -> [words]            what else the character select says of him (63-character-menu.js), as much of it as there is room for
 *
 * BODY CONTRACT: what the game calls on h.rig. E.Humanoid keeps all of it; CodexRig (21-codex.js) is a custom body that
 * does. checkRig(id) drives a body through every state in CHAR_STATES and every view and names what is missing or broken
 * (all of them, whatever its moves say: the game's own hero swims, hangs and carries with any body).
 *   update(dt, s)          pose it for this step. s: { x, y, z, vx, vy, facing, run, dash, air, hurt, down, pose, stance,
 *                          expr, attack: { spec, phase: 'wind' | 'active' | 'recover', u } } plus whatever its own skills
 *                          pass. It sets x, y, z and facing from s and advances t and phase.
 *                          mass, where s says it: its springs and weights run on dt / Math.sqrt(mass), t and phase on dt.
 *                          Everything else a body can be told is a move with a row of its own (one row a move, below),
 *                          a custom body asks for the ones to show at the top of update: if (rowStill(this, s, dt))
 *                          return; then rowStep(this, key, s, dt, ...), whose state it goes by, and lays their poses over
 *                          its own (names: the ones it reads; a move it has no pose for reaches it as the nearest it has).
 *                          Those of 24-moves.js: each eased in and out (the
 *                          Humanoid's are engine section 17g's; checkRig holds a body to every one): lookAt (where the
 *                          head turns: a world point [x, y, z], a thing, { yaw, pitch }: MOV_lookYaw and MOV_lookPitch
 *                          read it for a custom body; only the head turns, never a hand or tip(): skills fire from
 *                          them), stretch (0..1), tap (a foot or a hand tapping; in town with pose 'hips'), sit, doze
 *                          (with sit: dozing off), teeter (1: a drop ahead, -1: behind; a new side turned over
 *                          smoothly), balance (arms out along a beam), pant (out of breath, bent over). An action, a
 *                          roll or a blow (attack, dash, hurt, down, pose 'cast', a skill's own key) empties their
 *                          weights at once, for the same reason: a skill fires from the hand a pose was moving (D174).
 *                          G-2: hold ([ahead, up, half its width, its height] from the feet, world units: a keg in
 *                          both hands, on its sides while it is low, under it over the head; the keg is drawn
 *                          between hand('L') and hand('R')), toss (0..1 with hold: the throw, the hands swung from
 *                          overhead forward and down); and down with hurt and z over 0: thrown off its feet.
 *                          G-3: swim with afloat (in deep water, its surface at z 0: the body down in it or low over
 *                          it, going by its strokes; stroke: 0..1, how hard; room: [ahead, behind], how near a bank
 *                          is to its middle each way, undefined past 26)
 *                          G-4: hang with hangZ (hanging by its hands from a lip that high over its feet: both hands on
 *                          it, the body under them, facing the lip), swing (on a rope or a line: both hands held over
 *                          it at its place, gripZ up, the body hanging from them turned by that angle, radians, + its
 *                          feet toward its front; swingMove false: the hands hold still), reach (arms thrown up for
 *                          one); and flail with air (0..1: falling into the dark)
 *   draw(g, ox, oy, view)  draw it with its feet at screen (ox, oy) (E.charView(view) keeps faces readable in steep views)
 *   drawSmear(r, smear)    its weapon trail this step (it may draw nothing); drawPortrait(g, x, y, size) a bust for menus
 *   kick(v)                a jolt (squash, recoil): blows, landings, swings
 *   hand('L' | 'R'), head(), tip()   world points [x, y, z]: where effects start, bolts leave and held things sit
 *   worldOffset(p)         a point of its own frame (f forward, r right, z up) -> the world offset from (x, y, z)
 *   J                      joints in its own frame: at least hipC, shC, head, handL, handR, and bladeDir (a direction)
 *   o                      options: at least size; the hero writes o.hunch and o.lean (wounded), skills read o.weapon
 *   C                      its colors (skills borrow C.metal and C.hilt); x, y, z, facing, t, phase (the gait clock)
 *   events                 what it did in its last step (engine section 11l): this.events = E.eventsOf(this, dt, s), the last line of update
 *   headYaw                where its head is turned now, radians from its facing (+ toward its right hand): the turn
 *                          a lookAt asks for, eased (the Humanoid's, section 11b)
 *   gripZ (optional)       how high over its feet its hands hold a rope (swing): 1.25 of the hero's head without it (a
 *                          Humanoid's comes from its build: MOV_gripOf, 24-moves.js); the game keeps that point on the rope
 *   bones (optional)       pairs of joint names that keep their length ([['hipL', 'kneeL'], ...]): the character sheet
 *                          measures them for stretching (a Humanoid's limbs are measured without it)
 *   names                  (a custom body) a Set of the names a row's pose may say of it: checkRig holds every row to them, and it to each
 * ============================================================================= */
const CHARACTERS = REG.characters;   // (the registry, under the name tools and tests use: __ed.CHARACTERS)
const characterId = id => (Object.hasOwn(CHARACTERS, id) ? id : 'wanderer');
/** the chosen hero. The wish (a ?character= link or the last choice) is resolved on first use, after every character
 *  file has registered (they load after this one) */
const CHAR = {
  wanted: qs.get('character') || E.store.get('ed:character', 'wanderer'), chosen: null, preview: null,
  get selected() { return this.chosen || characterId(this.wanted); },
  set selected(id) { this.chosen = characterId(id); }
};
const characterOf = h => CHARACTERS[characterId(h && h.character)];
// (seat: 0 player 1's, whose saves are his alone; 1 to 3 the players beside him, a save each and a character: 'ed:save:p2', 'ed:save:codex:p3')
const characterSaveKey = (id = CHAR.selected, seat = 0) => { const C = CHARACTERS[characterId(id)]; return (C.saveKey || 'ed:save:' + C.id) + (seat ? ':p' + (seat + 1) : ''); };
const characterSave = (id = CHAR.selected, seat = 0) => { const s = SAV_slot(id, seat); return s === SAV_BAD ? null : s; };
const skillAvailable = (h, S) => !!S && (!S.character || S.character === characterOf(h).id);
statSource((h, add) => { const C = characterOf(h); if (C.stats) C.stats(h, add); });
/** a hero's body (the hero himself, his Echo, the bag's paper doll): the character's own rig, or a Humanoid dressed from
 *  the gear look with `over` on top */
function charRig(h, look = h.look, over = null) {
  const C = characterOf(h); over = over || { colors: Object.assign({}, look.colors) };
  return C.rig ? C.rig(h, look, over) : new E.Humanoid(Object.assign({}, look, over));
}

/* ---------- the Wanderer: the stress test's swordsman, the hero every default above describes ---------- */
def('characters', 'wanderer', {
  name: TX('character.wanderer.name'), title: TX('character.wanderer.title'), color: '#6fd6cc',
  desc: TX('character.wanderer.desc'),
  style: TX('character.wanderer.style'),
  skills: ['blade', 'ember'], speed: 84, acceleration: 1000, dodgeTime: .27, dodgeSpeed: 255,
  saveKey: 'ed:save'   // the original slot: saves from before there were characters are his
});

/* ---------- one row a move: def('moves', id, { ... }) ----------
 * What a body does that is no walk, no blow and no cast is said once, in the file of whoever makes it, and read there by all who have to know of it: the
 * bodies of their own (Codex's, Dan's, a new hero's), CHAR_STATES with checkRig and the character sheet, the ghosts and a shared world's records
 * (MOV_ghost, 24-moves.js), the gallery's POSES reel (92-gallery.js), MOV.stage and the character test. The Wanderer needs no pose in it: his body is the
 * engine's Humanoid and wears the engine's words by itself (section 11p; a word of the game's own is an entry of E.ACTIONS for him, and a thing he carries in
 * his left hand a claim on that arm by the same word: def('leftArm', ...), 20-hero.js). A row to copy:
 *     def('moves', 'shake_off', { word: 'shakeOff', state: { shakeOff: .5 }, instead: ['hurt'], rate: [14, 6], like: { pose: 'crouch' },
 *       codex: [[0, { shut: 1, hands: [3, 3, 18] }], [.6, { shut: -.2, hands: [2, 14, 25] }], [1, { shut: 0, hands: [4, 9, 21] }]],
 *       dan: x => ({ arms: [1, 8, 4 * x, 40, 60], add: { tilt: [-.4 * x, 0] } }), gallery: t => ({ shakeOff: t % 1.2 / 1.2 }) });
 * WHAT SAYS IT
 *   word      the key of the rig's state that says it (left out: the id): true, a number or a word. Nothing, false and 0 are off (say .0001 for a start). Its name:
 *             letters and digits, a small letter first, three of them to 24, or it reaches no other screen (98-hub.js hubName; checkRig asks it of all its state)
 *   when      s => what it is now, or nothing: where one key does not tell (s => s.down && s.lie === 'face')
 *   not       s => true where it does not show, whatever says it (what ails him, on one who lies, hangs or sits: STD_ELSE, 24a-stand-ins.js)
 *   of        a kind of which a body shows one at a time, the highest rank's that is said (where that one does not show, none), one easing into the next:
 *             'ailment' (the engine's rule, section 28), or a kind of your own
 *   side      true: the number's sign is a side. The poses are written for + (to its right) and turned over for -
 *   state     the state it is tried and drawn in: its line of CHAR_STATES. secs (.6): held so long first; vs: the same state without it ({}: idle)
 *   look, sunk, below, grip      what checkRig asks of it beside a joint that stirs (CHAR_STATES, below); head: true: it is the head's alone, and may stir no joint: its turn (headYaw, headPitch) is asked for
 *   entry     a word on its way: the entry of E.ACTIONS that draws it on the Wanderer, who is asked for it once the engine has it (and it answers a word)
 * HOW IT SHOWS on a body of its own (codex, dan, or another character's id: a pose; a new hero may bring his own for any row: poses, his entry)
 *   a pose    names and numbers, { hands: [7, 4, 21], nod: .3, add: { z: -2 } }: where each part goes, whatever it was doing; what stands in add is
 *             added to what it is doing (so it goes over a run, a hit). Or keys along the number, [[0, pose], [.4, pose, ease], [1, pose]], the same names in
 *             each. Or (x, t, s, rig, m) => either: x the number (its size, where it has a side; 1 for true and a word), t the seconds since it came,
 *             s the state (as it goes out, the last one that said it), m an object of its own to keep something in
 *   like      what a body with no pose for it is told instead, the nearest that every body has: { pose: 'crouch' }, or (v, s) => such words. Say it always:
 *             a new hero's body has nothing else (hurt, down, air, flail, dash, sit, doze, teeter, balance, pant, stretch, hold, toss, hang, swing, reach,
 *             swim, pose 'kneel' 'crouch' 'cast' 'cheer' 'block', any attack)
 *   much      x => how much of it shows, 0 to 1 (left out: one pose goes by its number, keys and a function show whole). rowMuch: all of it down to a third
 *   rate      how fast it comes and goes, by the second (8: in an eighth of one): a number, [in, out], or { codex: ..., dan: ... }
 *   rank      1. A higher one is laid over a lower, a later in file order over an earlier: what it says wins, what it leaves unsaid stays (a stab from a
 *             seat says one arm). Under 1: worn over what he walks, under every move he makes (what ails him). 0: the idle's, under all else the body does
 *   gives     what a blow, an aim or a cast has of it. 'hands' (left out): the hands at once, for a skill leaves from them (D174), and the body by two thirds.
 *             'arms': the hands alone, the body stays as it is (a turn in the air, a slide). 'hand': the one that strikes, alone (from a seat the other holds on, a
 *             light in the left stays up; a cast and a skill of its own have both). 'all': it is gone at once, for a roll, a hit and a fall too (the idle's).
 *             'none': nothing, the hands hold something and stay on it. A thing in both hands (hold) has them as a blow does; the flask has the hand that
 *             lifts it (Dan's both) at the drink's own pace
 *   instead   ['hurt', 'down']: words of the state the body is not told while it shows this in their place, or (v, s, t) => such a list (t: the seconds since it came)
 *   needsProp true for a gesture whose caller draws something in the hand (a ladle or mug in the tavern).
 *             FEL_can (24b) keeps it off a free gesture wheel for bodies which cannot supply that prop themselves.
 *   still     true: it is held as it was caught, and only trembles (rowStill)
 *   step      (rig, s, dt) => what a body must remember of it whether it shows or not
 * THE NAMES. Both bodies (world units from its feet, radians; heights as it stands at rest, its hover and its breath go on under them):
 *   hands, L, R   both hands, or one: [ahead, out to its own side, up]. A scythe: [ahead, out, up, the blade's pitch, how far it turns out], degrees
 *   z, at         how high its middle is (Codex's folio 20, Dan's hips 13; said, it neither hovers nor breathes), and where: [ahead, right]
 *   tilt          [ahead, to its right] from upright (Codex's folio 0, Dan's back .5; 1.5 is flat on its face); turn: round to its right
 *   over          head over heels, ahead: a whole turn is 6.28
 *   nod, look     its head down, and to its right; shake: a tremble, units (.3 shows); dark: 1, its eyes shut (Codex: its light out too)
 *   Codex: shut (0 open, 1 closed, below 0 bent back), wide (its covers and its leaves), quill [ahead, right, up] and palm (the left hand's fingers), directions;
 *          gripL, gripR (0 open, 1 a fist); mask [ahead, right, up] off its place, cock: tipped to its right; halo [wider, how fast it turns, tipped back];
 *          leaves [wider, how fast, higher], shed (1: they lie on the floor); quick: how many times quicker its folio follows (1; a blow 3); bound: 1, the
 *          mask goes with it wherever that is (else it trails behind)
 *   Dan:   arms, armL, armR: the wrist from its shoulder [ahead, out, up] and the blade's two angles, as hands (a sixth number: how far it goes there, 1);
 *          feet, footL, footR [ahead, out, up], knees: the way they bend, heel: how far its long foot leans back, degrees (33 standing, 90 flat);
 *          roll: the whole of it, legs too, turned to its right (1.57: on that side); jaw (0 to 1), tail [higher, to its right, lashing, optional curl to its right in radians], heave (0 to 1:
 *          panting), idle: 1 (it sways as at rest under it)
 *   Every name may stand in add as well, and in an idle's row (checkRig tries each on the body: one it says it knows and passes over is a fault). All of it is
 *   laid over the springs a body's hands ride on, never through them: the row gone, a shot leaves from where it would have. A hand the state has on a point of
 *   the world (handL, handR: E.contact, section 11j) is there by itself, whatever the rows below it say (24a-stand-ins.js, left_hand_on)
 * WHO ELSE SEES IT
 *   ghost     numbers, true and words of the state reach the other screens by themselves; a list does not, unless a row carries it: { keys: ['span'] }, the
 *             first key's list as it stands. Or { keys: all it carries, pack(s, head) => [up to 8 numbers] or null, open(numbers, head, at) => those keys
 *             again, code: a number (left out: the id) }. One row's a frame: the highest rank's that is on, so it packs what goes with it too (the numbers and
 *             words among them go by their names where another move says them)
 *   held      what is in its hands on the other screens and in the reel (hold: a keg; null: nothing). (g, x, y, o) => paints it with its foot's middle at
 *             x, y of that canvas (between the hands with hold, else at the right one), and gives the rectangle it took, [x, y, w, h]; o: { rig, s, view,
 *             zoom, head, v: what the row's word says, to(p): a point of the world on that canvas, race: true in a ghost race (each plays a world of his
 *             own), false in a shared one, where the thing itself may be drawn already }. The highest rank's that is on: a foe held up by hold says null
 *   gallery   its entry in the POSES reel: a state, or t => one. Its words are lines: gallery.pose.<id>.name and .desc, in the part's own lines file
 *   stage     how MOV.stage(name) begins it in play, and what the character test holds each hero to: { name (the id), depth: where a level has it, act: the
 *             name of the action it is, secs (2.9), steps (20: at the least), begin(h, L0, way) => true once begun, has(h) => has this hero such a
 *             thing at all (left out: every hero) }, or a list of them. He ends on open floor, on his feet, his blade in his hand, every joint a
 *             number; holds(h, act) => how high over the ground what his hands hold is, or null
 * ------------------------------------------------------------------------------------------------ */
const ROWS = [];   // every row, the lowest rank first: as they are laid
const ROW_FIELDS = new Set('id word when not of side state secs vs look sunk below grip entry like much rate rank gives instead needsProp still step ghost held gallery stage move head'.split(' '));
REG_ON.moves = M => {
  const was = ROWS.findIndex(q => q.id === M.id), st = CHAR_STATES.findIndex(q => q[3] && q[3].id === M.id); if (was >= 0) ROWS.splice(was, 1); if (st >= 0) CHAR_STATES.splice(st, 1);   // (registered again: the last one is the row)
  if (M.rank === undefined) M.rank = 1; M.move = !M.look; let i = ROWS.length; while (i > 0 && ROWS[i - 1].rank > M.rank) i--; ROWS.splice(i, 0, M);
  if (M.state) CHAR_STATES.push([M.id.replace(/_/g, ' '), M.state, M.secs || .6, M]);
};
/** all of a pose while its number is over a third, then it lets go (much: an ailment's number dies away) */
const rowMuch = x => { const u = clamp(x / .35, 0, 1); return u * u * (3 - 2 * u); };
/** what state s says of row M: a number, true or a word; null: nothing. rowIs: the same, and null where it does not show (not) */
const rowSaid = (M, s) => { const v = M.when ? M.when(s) : s[M.word || M.id]; return v === undefined || v === null || v === false || v === 0 || v === '' ? null : v; };
const rowIs = (M, s) => (M.not && M.not(s) ? null : rowSaid(M, s));
/** a body's own pose for row M (its hero's entry's, else the row's under the body's key), or undefined; key: the body's (CodexRig: 'codex') */
const rowPose = (M, rig, key = rig.rowKey) => { const C = rig.hero && CHARACTERS[rig.hero.character]; return (C && C.poses && C.poses[M.id]) || (key ? M[key] : undefined); };
const ROW_PAIR = { L: 'R', R: 'L', armL: 'armR', armR: 'armL', footL: 'footR', footR: 'footL', gripL: 'gripR', gripR: 'gripL' }, ROW_ASIDE = new Set(['at', 'tilt', 'quill', 'palm', 'mask', 'tail']), ROW_ROUND = new Set(['turn', 'roll', 'look', 'cock']);   // (turned over: what changes places, whose second number is a side, and what turns)
/** a pose turned over: what was on its right on its left */
function rowOver(P) {
  const Q = {}; for (const k in P) { const v = P[k]; Q[ROW_PAIR[k] || k] = k === 'add' ? rowOver(v) : ROW_ASIDE.has(k) ? v.map((x, i) => (i === 1 ? -x : x)) : ROW_ROUND.has(k) ? -v : v; } return Q;
}
/** from pose A to pose B by w; a name only one of them has is that one's */
function rowMix(A, B, w) {
  if (w >= 1) return Object.assign({}, A, B); const Q = Object.assign({}, A);
  for (const k in B) Q[k] = !(k in A) ? B[k] : k === 'add' ? rowMix(A.add, B.add, w) : Array.isArray(B[k]) ? B[k].map((v, i) => lerp(A[k][i], v, w)) : lerp(A[k], B[k], w); return Q;
}
/** row M's vs for a body that has no pose for it: less the words it is told in its place */
const rowLess = (M, s) => { const L = typeof M.like === 'function' ? M.like(1, s) : M.like, o = {}; for (const k in M.vs || {}) if (!(k in L)) o[k] = M.vs[k]; return o; };
/** a row's pose at one moment: its function asked, its keys read at x */
function rowAt(P, x, t, s, rig, m) {
  if (typeof P === 'function') P = P(x, t, s, rig, m); if (!Array.isArray(P)) return P;
  let i = 0; while (i < P.length - 1 && x > P[i + 1][0]) i++; const [a, A] = P[i], K = P[i + 1];
  return !K || x <= a ? A : rowMix(A, K[1], (K[2] || E.ease.inOut)((x - a) / (K[0] - a)));
}
/**
 * The rows a body of its own shows this step (CodexRig's, DanRig's and a new one's update call it once). key: the name its poses stand under in a row;
 * s: the state it was told; dt: the step; blow: a blow or a skill of its own has its hands now (an aim and pose 'cast' do by themselves); flask: the hands
 * that lift it now ('L', 'both', or none); slow: the step as a body of its mass lives it (dt / sqrt(mass): its weights'). -> { s: the state to pose it by
 * (without what the rows put aside, with the nearest words where it has no pose of its own), under: [the idle's], over: [the rest] }, each { M: the row, P: its
 * pose now, w: how much of it shows, l, r: how much of its left and its right hand }, in the order they are laid
 */
function rowStep(rig, key, s, dt, blow = false, flask = '', slow = dt) {
  const T = rig.rowT || (rig.rowT = new Map()), out = rig.rows || (rig.rows = { s, under: [], over: [] }), aims = blow || !!(s.attack || s.point || s.pose === 'cast'), busy = aims || !!(s.dash || s.hurt || s.down), top = {}; let st = s;
  const S = s.attack && s.attack.spec, one = !S || S.hand === 'both' || S.danBoth || S.spin ? '' : S.hand === 'L' ? 'L' : 'R';   // (the hand of a blow of one)
  rig.rowKey = key; out.under.length = out.over.length = 0;
  for (const M of ROWS) if (M.of && rowSaid(M, s) !== null) top[M.of] = M;   // (of a kind the highest that is said, the lowest come first: where that one does not show, none does)
  const says = (M, q) => (M.of && top[M.of] !== M ? null : rowIs(M, q));
  for (const M of ROWS) if (M.like && !rowPose(M, rig, key)) { const v = says(M, s); if (v !== null) st = Object.assign(st === s ? Object.assign({}, s) : st, typeof M.like === 'function' ? M.like(v, s) : M.like); }   // (no pose of its own: the nearest it has)
  const told = st;
  for (const M of ROWS) {
    if (M.step) M.step(rig, s, dt);
    const v = says(M, told); let q = T.get(M); if (v === null && !q) continue;
    const P = rowPose(M, rig, key); if (!P) continue;
    if (!q) T.set(M, q = { M, P: null, w: 0, l: 0, r: 0, W: 0, hl: null, hr: null, t: 0, x: 0, side: 1, on: false, s: told, m: {} });
    if (v !== null) {
      if (!q.on) q.t = 0; q.s = told; const n = typeof v === 'number' ? v : 1; q.x = M.side ? Math.abs(n) : n; q.side = M.side && n < 0 ? -1 : 1;
      if (M.instead) { if (st === told) st = Object.assign({}, told); for (const k of typeof M.instead === 'function' ? M.instead(v, told, q.t) : M.instead) st[k] = undefined; }
    }
    q.on = v !== null; q.t += dt;
    // what else has its hands, and how fast it takes them: a blow at once, a load as it is taken up (a thing in both hands, unless the row is in its place)
    const all = M.gives === 'all' && busy, holds = M.gives === 'none', taken = holds || all ? 0 : aims ? 30 : M.rank > 0 && st.hold && st.hold.length ? 14 : 0;
    const plain = typeof P === 'object' && !Array.isArray(P), to = !q.on || all ? 0 : (M.much ? M.much(q.x) : plain ? clamp(q.x, 0, 1) : 1) * (taken && M.gives !== 'arms' && M.gives !== 'hand' ? .35 : 1);
    let R = M.rate; if (R && typeof R === 'object' && !Array.isArray(R)) R = R[key]; if (R === undefined) R = 8;
    q.W = approach(q.W, to, slow * (all ? 30 : Array.isArray(R) ? R[to > q.W ? 0 : 1] : R));
    // (the flask at the pace of the drink. What comes under a blow, a load or the flask has never had the hand; what goes out goes as it is: the flask takes no hand from it, and none it had
    // lost is given back)
    const share = (was, lifts, spared) => { const off = taken && !(spared && M.gives === 'hand'); return was === null ? (off || lifts ? 0 : 1) : off ? approach(was, 0, dt * taken) : !q.on ? was : approach(was, lifts ? 0 : 1, dt * (lifts ? 8 : 12)); }, sips = holds ? '' : flask;
    q.hl = share(q.hl, !!sips, one === 'R'); q.hr = share(q.hr, sips === 'both', one === 'L');
    if (q.W <= 0 && !q.on) { T.delete(M); continue; }
    q.P = rowAt(P, q.x, q.t, q.s, rig, q.m); if (q.side < 0) q.P = rowOver(q.P); q.w = q.W; q.l = q.W * q.hl; q.r = q.W * q.hr;
    (M.rank > 0 ? out.over : out.under).push(q);
  }
  out.s = st; return out;
}
/** a body held as it was caught (a row with still: frozen): it goes where it is told, all of a piece, and only trembles, the more the less there is of
 *  what holds it. True while it is: its update has nothing more to do. chains: lists of world points that go with it (Codex's bookmarks). Its joints tremble by
 *  themselves; what a body draws from places that are none goes by rig.quake, [ahead, right] or null (Codex's folio, mask, ribbons and leaves) */
function rowStill(rig, s, dt, chains = []) {
  let v = null; for (const M of ROWS) if (M.still) { const q = rowIs(M, s); if (q !== null) v = q === true ? 1 : +q || 1; }
  const F = rig.rowF; if (v === null || s.down || s.pose === 'die') { if (F) { rig.J = F.J; rig.rowF = rig.quake = null; } return false; }
  const f = F || (rig.rowF = { J: rig.J, v, t: 0, k: 0 }), x = s.x || 0, y = s.y || 0, z = s.z || 0, a = E.angDiff(rig.facing, s.facing || 0), c = Math.cos(a), n = Math.sin(a);
  for (const l of chains) for (const p of l || []) { const dx = p[0] - rig.x, dy = p[1] - rig.y; p[0] = x + dx * c - dy * n; p[1] = y + dx * n + dy * c; p[2] += z - rig.z; }
  rig.x = x; rig.y = y; rig.z = z; rig.facing = s.facing || 0; rig.state = s; rig.events = [];
  f.t += dt; if (f.v - v > 1.5 * dt + .003 || s.hurt) f.k = .16; f.k = Math.max(0, f.k - dt); f.v = v;   // (a wrench at it, a blow: it shudders)
  const q = Math.max(f.k > 0 ? .6 : 0, .5 * clamp(1 - v / .3, 0, 1)) * (game.reduceMotion ? .4 : 1); if (!(q > 0)) { rig.J = f.J; rig.quake = null; return true; }
  const J = rig.J = {}, dy = q * Math.sin(f.t * 74), dx = q * .5 * Math.sin(f.t * 61 + 1); rig.quake = [dx, dy]; for (const k in f.J) { const p = f.J[k]; J[k] = !Array.isArray(p) || /^(dir|bladeDir|foot)/.test(k) ? p : [p[0] + dx, p[1] + dy, p[2]]; }
  return true;
}

/* ---------- checking a body against the contract ---------- */
/** the states a body is checked and drawn in (checkRig, tools/ed-sheet.mjs): [label, rig state, seconds to hold it, o].
 *  o, a move's row of its own (above), which adds itself here: the body must answer it (one of hipC, shC, head, handL, handR, and the
 *  feet where it has them, more than a unit from where it stands at idle, or in vs, the same state without the move);
 *  look: true (the head must turn, headYaw, and no hand and no tip() move with it), below: true (its joints may go under the floor:
 *  it lies in water), sunk: 3 (its hips at least that far under idle's), grip(s, rig, head) => { up: how high over its feet both hands are, within 3; on: true,
 *  straight over its place, within 4; under: 8, its hips that far under them at the least; what: its name in the report } */
const CHAR_STATES = [
  ['idle', {}, .6], ['run', { vx: 84, run: 1 }, .6], ['dodge', { dash: true, vx: 220 }, .15], ['jump', { air: true, z: 10 }, .3],
  ['wind-up', { attack: E.move('slash', .8, 'wind') }, .2], ['strike', { attack: E.move('slash', .5, 'active') }, .2],
  ['follow-through', { attack: E.move('slash', .5, 'recover') }, .2], ['cast', { pose: 'cast' }, .5], ['guard', { stance: 'guard' }, .5],
  ['hurt', { hurt: true, expr: 'wince' }, .2], ['knocked down', { down: 1 }, 1], ['death', { pose: 'die', expr: 'wince' }, 2.2],   // (not words: the states' labels, for checkRig's report and the character sheet)
  ['cheer', { pose: 'cheer', expr: 'shout' }, .6], ['wave', { pose: 'wave' }, .6]
];
const CHAR_MOVED = ['hipC', 'shC', 'head', 'handL', 'handR'], CHAR_FEET = ['footL', 'footR'];   // (the joints a move must stir: CHAR_STATES' move rows; the feet where a body has them)
const CHAR_VIEWS = ['iso', 'topdown', 'side'];
const CHAR_JOINTS = ['hipC', 'shC', 'head', 'handL', 'handR', 'bladeDir'];
/** something to say by each name a pose may be made of, for a body to answer: checkRig's trial of the names a body says it knows */
const CHAR_TRY = { hands: [9, 9, 30, 40, 60], L: [9, 9, 30, 40, 60], R: [9, 9, 30, 40, 60], arms: [8, 6, 6, 60, 60], armL: [8, 6, 6, 60, 60], armR: [8, 6, 6, 60, 60], feet: [6, 8, 6], footL: [6, 8, 6], footR: [6, 8, 6], z: 28, at: [5, 5], tilt: [1, .6], turn: .8, roll: .8, over: 1,
  nod: .9, look: .9, shake: 2, dark: 1, shut: .8, wide: .9, quill: [-.5, .8, -.3], palm: [-.5, .8, -.3], gripL: 1, gripR: -.8, mask: [3, 3, 3], cock: .8, halo: [4, 5, 1], leaves: [6, 6, 6], shed: 1, quick: 5, bound: 1, knees: [-1, 1, 0], heel: 80, jaw: 1, tail: [8, 8, 2], heave: 1, idle: 1 };
/**
 * Does a body keep the contract? checkRig('codex') (or a function that builds a fresh body) drives it through every state
 * of CHAR_STATES at two facings, as the game poses it (the Wanderer's left arm by its owner: 20-hero.js), tries on a body of its
 * own every name it says it reads, draws it in every view and as a portrait, and returns { ok, problems: [plain sentences],
 * states, views, pixels: { view: pixels drawn at idle } }. o.canvas: (w, h) => a canvas, where the page has none that keeps
 * what is drawn (tools/hands/rows.mjs). In the console or a test: __ed.checkRig('codex').
 */
function checkRig(make, o = {}) {
  let head = o.head || 26, own = false; const problems = [], seen = new Set(), say = (key, text) => { if (!seen.has(key)) { seen.add(key); problems.push(text); } };
  if (typeof make === 'string') { const id = make; if (!CHARACTERS[id]) return { ok: false, problems: ['no character "' + id + '" (registered: ' + Object.keys(CHARACTERS).join(', ') + ')'] }; const h = newHero(id); head = h.head; own = !!CHARACTERS[id].ownLayers; make = () => charRig(h); }   // (not words: checkRig's report, for a character's maker)
  const pose = (b, dt, s) => heroPosed(b, dt, s, own);   // (a step of it as the game gives it)
  const fin = p => Array.isArray(p) && p.length >= 3 && p.every(Number.isFinite);
  const tryIt = (what, fn) => { try { return fn(); } catch (e) { say(what, what + ' threw: ' + (e && e.message || e)); return undefined; } };   // (not words: checkRig's report, for a character's maker)
  let rig = tryIt('building the body', make); if (!rig) return { ok: false, problems };   // (not words: checkRig's report, for a character's maker)
  for (const m of ['update', 'draw', 'drawSmear', 'drawPortrait', 'kick', 'hand', 'head', 'tip', 'worldOffset']) if (typeof rig[m] !== 'function') say('m:' + m, 'it has no ' + m + '() (see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
  if (problems.length) return { ok: false, problems };
  const base = { x: 0, y: 0, z: 0, vx: 0, vy: 0 };
  tryIt('update', () => pose(rig, 0, Object.assign({ facing: 0 }, base)));
  for (const k of CHAR_JOINTS) if (!fin(rig.J && rig.J[k])) say('j:' + k, 'J.' + k + ' is missing or not three numbers after update()');   // (not words: checkRig's report, for a character's maker)
  for (const M of ROWS) for (const k in M) if (!ROW_FIELDS.has(k) && !CHARACTERS[k]) say('row:' + M.id + k, 'def(\'moves\', \'' + M.id + '\') says "' + k + '", which nobody reads (18-characters.js, one row a move)');   // (not words: checkRig's report, for a character's maker)
  for (const M of ROWS) if (M.state && rowIs(M, M.state) === null) say('mute:' + M.id, 'def(\'moves\', \'' + M.id + '\') has a state that does not say it (' + (M.when ? 'when' : M.word || M.id) + ': 18-characters.js, one row a move)');   // (not words: checkRig's report, for a character's maker)
  for (const M of ROWS) for (const k of new Set([...(M.word ? [M.word] : []), ...Object.keys(M.state || {})])) {   // (what says it reaches the other screens: 98-hub.js)
    if (!hubCarries(k)) say('word:' + M.id + k, 'def(\'moves\', \'' + M.id + '\') goes by "' + k + '", which reaches no other screen: letters and digits, a small letter first, three of them to 24 (18-characters.js, one row a move: word)');   // (not words: checkRig's report, for a character's maker)
    else if (Array.isArray((M.state || {})[k]) && !MOV_ghosted(k)) say('list:' + M.id + k, 'def(\'moves\', \'' + M.id + '\') goes by a list, "' + k + '", which reaches no other screen unless the row carries it: ghost: { keys: [\'' + k + '\'] } (18-characters.js, one row a move: ghost)');   // (not words: checkRig's report, for a character's maker)
  }
  if (!(rig.o && rig.o.size > 0)) say('size', 'o.size is missing (the body\'s scale, 1 for a hero)');   // (not words: checkRig's report, for a character's maker)
  // every state, held long enough for eased weights to settle, at two facings
  const states = o.states || CHAR_STATES, custom = !(rig instanceof E.Humanoid);
  for (const [label, st, hold, mv] of states) for (const facing of [0, 2.2]) {
    rig = tryIt('building the body', make); if (!rig) break;   // (not words: checkRig's report, for a character's maker)
    if (mv && !custom && (mv.still || (mv.entry && !(E.ACTIONS[mv.entry] && E.ACTIONS[mv.entry].word)))) continue;   // (a word on its way: the engine has no pose for it yet; what holds him as he was caught is the engine's)
    const s = Object.assign({ facing }, base, st), steps = Math.max(1, Math.round((hold || .5) * 60)), own = mv && custom ? rowPose(mv, rig) : null;
    if (own) for (const x of [0, .25, .5, .75, 1]) {   // (its pose says only names this body knows, each a number or a list of them)
      const P = tryIt(label + ': its pose', () => rowAt(own, x, .3, s, rig, {})); if (!P) continue;   // (not words: checkRig's report, for a character's maker)
      for (const Q of [P, P.add || {}]) for (const k in Q) if (k !== 'add' && !(rig.names && rig.names.has(k))) say('name:' + label + k, label + ': its pose says "' + k + '", which this body does not know (it knows ' + [...(rig.names || [])].join(', ') + ')');   // (not words: checkRig's report, for a character's maker)
        else if (k !== 'add' && ![].concat(Q[k]).every(Number.isFinite)) say('num:' + label + k, label + ': its pose\'s ' + k + ' is not a number or a list of numbers');   // (not words: checkRig's report, for a character's maker)
    }
    // a move's row: the same body without the move beside it, on the same clock (a body may start breathing anywhere); a
    // look's: the same body looking ahead; for a body that shows the nearest it has (like) less what that says
    const ref = mv && (mv.move || mv.look) ? tryIt('building the body', make) : null, rs = ref && Object.assign({ facing }, base, mv.move ? (custom && mv.like && !own ? rowLess(mv, st) : mv.vs || {}) : Object.assign({}, st, { lookAt: null }));   // (not words: checkRig's report, for a character's maker)
    if (ref && typeof rig.t === 'number' && typeof ref.t === 'number') ref.t = rig.t;
    if (mv && mv.still && custom) {   // (held as it was caught: out of a run, every joint as it was then)
      const go = Object.assign({}, s, { vx: 60, run: 1 }); for (const k in st) go[k] = undefined; for (let i = 0; i < 25; i++) tryIt('update(' + label + ')', () => pose(rig, 1 / 60, go));
      const J0 = JSON.stringify(rig.J); for (let i = 0; i < 20; i++) tryIt('update(' + label + ')', () => pose(rig, 1 / 60, s)); if (JSON.stringify(rig.J) !== J0) say('still:' + label, label + ': its joints move: it is held as it was caught (still: rowStill in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
      continue;
    }
    for (let i = 0; i < steps; i++) { tryIt('update(' + label + ')', () => pose(rig, 1 / 60, s)); if (ref) tryIt('update(' + label + ')', () => pose(ref, 1 / 60, rs)); }
    if (!Array.isArray(rig.events)) say('events', 'rig.events is not a list: its update ends in this.events = E.eventsOf(this, dt, s) (see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
    const near = k => E.V3.len(E.V3.sub(rig.J[k], ref.J[k])) < 1;
    if (mv && mv.move && ref && ref.J && rig.J && CHAR_MOVED.every(k => fin(rig.J[k]) && fin(ref.J[k]) && near(k)) && CHAR_FEET.every(k => !(fin(rig.J[k]) && fin(ref.J[k])) || near(k)) && !(mv.head && ['headYaw', 'headPitch'].some(k => Math.abs((rig[k] || 0) - (ref[k] || 0)) > .1))) say('move:' + label, label + ': the body stands as it does ' + (mv.vs ? 'without the move' : 'at idle') + ': a move it ignores (' + Object.keys(st).filter(k => !(mv.vs && k in mv.vs)).join(', ') + ': see the BODY CONTRACT in 18-characters.js' + (custom && !own ? '; a pose of its own goes into its entry\'s poses, the nearest it has into the row\'s like' : '') + ')');   // (not words: checkRig's report, for a character's maker)
    if (mv && mv.sunk && ref && fin(rig.J && rig.J.hipC) && fin(ref.J && ref.J.hipC)) {   // (afloat it is down in the water, not walking on it)
      const z1 = rig.worldOffset(rig.J.hipC)[2], z0 = ref.worldOffset(ref.J.hipC)[2];
      if (z1 > z0 - mv.sunk) say('sunk:' + label, label + ': its hips are at ' + z1.toFixed(1) + ', standing at ' + z0.toFixed(1) + ': in deep water they sink ' + mv.sunk + ' at least (swim, afloat: see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
    }
    if (mv && mv.grip) {   // (its hands hold the lip, or the rope, wherever its body is)
      const G = mv.grip(st, rig, head), L = tryIt('hand(\'L\')', () => rig.hand('L')), R = tryIt('hand(\'R\')', () => rig.hand('R')), hz = fin(rig.J && rig.J.hipC) ? rig.worldOffset(rig.J.hipC)[2] : 0;   // (not words: the rig's methods, named in checkRig's report)
      if (G && fin(L) && fin(R)) {
        const off = Math.max(Math.abs(L[2] - G.up), Math.abs(R[2] - G.up)), out = G.on ? Math.max(Math.hypot(L[0], L[1]), Math.hypot(R[0], R[1])) : 0;
        if (off > 3 || out > 4) say('grip:' + label, label + ': its hands are ' + Math.max(off, out).toFixed(1) + ' off the ' + G.what + ': see the BODY CONTRACT in 18-characters.js');   // (not words: checkRig's report, for a character's maker)
        if (G.under && Math.min(L[2], R[2]) - hz < G.under) say('under:' + label, label + ': its hips are at ' + hz.toFixed(1) + ', its hands at ' + Math.min(L[2], R[2]).toFixed(1) + ': it hangs under them, ' + G.under + ' at least (see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
      }
    }
    if (mv && mv.look && !(Math.abs(rig.headYaw || 0) >= .3)) say('look:' + label, label + ': the head does not turn (headYaw ' + (+(rig.headYaw || 0)).toFixed(2) + ' for a lookAt of ' + JSON.stringify(st.lookAt) + ': see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
    if (mv && mv.look && ref && ref.J && rig.J) for (const [name, fn] of [['hand(\'L\')', b => b.hand('L')], ['hand(\'R\')', b => b.hand('R')], ['tip()', b => b.tip()]]) {   // (not words: the rig's methods, named in checkRig's report)
      const a = tryIt(name, () => fn(rig)), b = tryIt(name, () => fn(ref)), d = fin(a) && fin(b) ? E.V3.len(E.V3.sub(a, b)) : 0;
      if (d > .01) { say('look-hand:' + label, label + ': ' + name + ' moves with the head (' + d.toFixed(2) + ' units): skills fire from it, so a look would move a shot (see the BODY CONTRACT in 18-characters.js)'); break; }   // (not words: checkRig's report, for a character's maker)
    }
    for (const k in rig.J) if (rig.J[k] && !fin(rig.J[k])) say('nan:' + label + k, label + ': J.' + k + ' is not a number');   // (not words: checkRig's report, for a character's maker)
    if (Math.abs(E.angDiff(rig.facing || 0, facing)) > .01) say('face:' + label, label + ': facing does not follow s.facing (' + (rig.facing || 0).toFixed(2) + ' for ' + facing + ')');   // (not words: checkRig's report, for a character's maker)
    if (rig.x !== 0 || rig.y !== 0) say('pos:' + label, label + ': x, y do not follow s.x, s.y');
    const reach = 70 * (rig.o.size || 1), floor = mv && mv.below ? -40 : -12;   // (below: lying in water)
    for (const [name, fn] of [['hand(\'L\')', () => rig.hand('L')], ['hand(\'R\')', () => rig.hand('R')], ['head()', () => rig.head()], ['tip()', () => rig.tip()]]) {   // (not words: the rig's methods, named in checkRig's report)
      const p = tryIt(label + ': ' + name, fn); if (p === undefined) continue;
      if (!fin(p)) say('pt:' + label + name, label + ': ' + name + ' is not a world point [x, y, z]');   // (not words: checkRig's report, for a character's maker)
      else if (Math.hypot(p[0], p[1]) > reach || p[2] < floor || p[2] > reach) say('far:' + label + name, label + ': ' + name + ' is ' + Math.round(Math.hypot(p[0], p[1], p[2])) + ' units from its feet (a world point, not a local one?)');   // (not words: checkRig's report, for a character's maker)
    }
    tryIt('kick', () => { rig.kick(3); pose(rig, 1 / 60, s); });
    for (const k of CHAR_JOINTS) if (rig.J[k] && !fin(rig.J[k])) say('kick:' + k, 'after kick(): J.' + k + ' is not a number');   // (not words: checkRig's report, for a character's maker)
  }
  // drawing: every view at idle and in the strike, a portrait, and the trail through a stand-in renderer
  const cv = o.canvas ? o.canvas(200, 200) : E.mkCanvas(200, 200), g = cv.getContext('2d', { willReadFrequently: true }), pixels = {};
  g.imageSmoothingEnabled = false;
  const pixelsOf = () => g.getImageData(0, 0, 200, 200).data, count = () => { const d = pixelsOf(); let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; };
  for (const vid of CHAR_VIEWS) for (const [label, st] of [['idle', {}], ['strike', { attack: E.move('slash', .5, 'active') }]]) {
    rig = tryIt('building the body', make); if (!rig) break;   // (not words: checkRig's report, for a character's maker)
    const s = Object.assign({ facing: .6 }, base, st), view = E.VIEWS[vid];
    for (let i = 0; i < 20; i++) tryIt('update(' + label + ')', () => pose(rig, 1 / 60, s));
    g.clearRect(0, 0, 200, 200); tryIt('draw (' + vid + ')', () => rig.draw(g, 100, 150, view));   // (not words: checkRig's report, for a character's maker)
    const n = count(); if (label === 'idle') pixels[vid] = n;
    if (!n) say('draw:' + vid + label, label + ': draw() put nothing on screen in the ' + vid + ' view');   // (not words: checkRig's report, for a character's maker)
    const r = { view, ix: 0, iy: 0, w: (x, y, z) => { const p = view.p(x, y, z); return [100 + p[0], 150 + p[1]]; }, queue: (x, y, z, fn) => tryIt('drawSmear\'s queued drawing', () => fn(g)) };   // (not words: checkRig's report, for a character's maker)
    tryIt('drawSmear', () => rig.drawSmear(r, ['#ffffff', '#dff8ff', '#8fe0f2', '#4bb1d4']));
  }
  g.clearRect(0, 0, 200, 200); tryIt('drawPortrait', () => rig.drawPortrait(g, 10, 10, 40));
  if (!count()) say('portrait', 'drawPortrait() put nothing on screen');   // (not words: checkRig's report, for a character's maker)
  // the names a body of its own says it reads (names): each said, and each in add, by a move's row and by an idle's, against a row that says nothing: its joints or its
  // picture must answer (a name of its own making, not in CHAR_TRY, is not tried)
  if (custom && rig.names && pixels.iso) {
    const key = rig.rowKey, view = E.VIEWS.iso, face = Math.atan2(view.fy, view.fx) + .3, far = Object.assign({ facing: face, rowTry: 1 }, base);
    const shown = (rank, P) => { const M = { id: 'row_try', word: 'rowTry', rank, much: () => 1, rate: 60, [key]: P }, b = make(); if (typeof b.t === 'number') b.t = 3; ROWS.push(M); try { for (let i = 0; i < 26; i++) b.update(1 / 60, far); } finally { ROWS.pop(); } g.clearRect(0, 0, 200, 200); b.draw(g, 100, 150, view); return [JSON.stringify(b.J, (k, v) => (typeof v === 'number' ? Math.round(v * 1e4) : v)), pixelsOf().slice()]; };
    for (const rank of [1, 0]) for (const how of ['', ' in add']) { const wrap = P => (how ? { add: P } : P), still = tryIt('its names', () => shown(rank, wrap({}))); if (still) for (const k of rig.names) if (k in CHAR_TRY) {   // (not words: checkRig's report, for a character's maker)
      const r = tryIt('the name ' + k + how, () => shown(rank, wrap({ [k]: CHAR_TRY[k] }))); if (r && r[0] === still[0] && r[1].every((v, i) => v === still[1][i])) say('deaf:' + rank + how + k, 'it says it knows the name "' + k + '" and passes it over' + how + (rank ? '' : ', in an idle\'s row (rank 0)') + ' (names, 18-characters.js, one row a move)');   // (not words: checkRig's report, for a character's maker)
    } }
  }
  return { ok: !problems.length, problems, states: states.length, views: CHAR_VIEWS.length, pixels };
}
