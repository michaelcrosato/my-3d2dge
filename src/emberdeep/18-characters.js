/* =============================================================================
 * PLAYABLE CHARACTERS: the heroes the player picks (CHARACTER on the title). Each is registered in a file of its own:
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
 *                                      nothing). The game's own hero reads neither: he goes by acceleration, dodgeTime and 24-moves.js
 *   head (26), r (4.5)                 how tall (bars, text and effects sit there) and the collision radius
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
 *   ownLayers: true                    the body animates its own dodge, potion and wounds: the Wanderer's layers (the
 *                                      somersault, the IK flask, the hand to the side, footsteps, settling the cape) are skipped
 *   clips: false                       no captured clips (96-hero-clips.js); a Humanoid hero plays them by default
 *   dropIn(h, from)                    -> the action for arriving in a depth from `from` units up (default: fall and land)
 *   titlePose(t)                       -> rig state for the title screen's 12 s loop (default: the sword kata)
 *   preview(h, part, t)                -> rig state added to the character menu's preview (part 0 idle, 1 run, 2 dodge, 3 cast)
 *   titleZoom: [short, tall]           the title camera's zoom on short and tall screens (default [1.05, 1.75])
 *   dollHeight (31)                    its height in world units, to fit it on the bag's paper doll
 *   menuNotes(el, C)                   extra lines in the character menu (formElement('p', text, el))
 *
 * BODY CONTRACT: what the game calls on h.rig. E.Humanoid keeps all of it; CodexRig (21-codex.js) is a custom body that
 * does. checkRig(id) drives a body through every state in CHAR_STATES and every view and names what is missing or broken,
 * but for a state whose move its moves leave out (a row's of): what a body can not do never starts, so there is nothing to draw.
 *   update(dt, s)          pose it for this step. s: { x, y, z, vx, vy, facing, run, dash, air, hurt, down, pose, stance,
 *                          expr, attack: { spec, phase: 'wind' | 'active' | 'recover', u } } plus whatever its own skills
 *                          pass (unknown keys are ignored). It sets x, y, z and facing from s and advances t and phase.
 *                          mass, where s says it: its springs and weights run on dt / Math.sqrt(mass), t and phase on dt.
 *                          The hero's moves (24-moves.js) add keys a body must show, each eased in and out (the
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
const characterSave = (id = CHAR.selected, seat = 0) => E.store.get(characterSaveKey(id, seat), null);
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

/* ---------- checking a body against the contract ---------- */
/** the states a body is checked and drawn in (checkRig, tools/ed-sheet.mjs): [label, rig state, seconds to hold it, o].
 *  o, the hero's moves' rows (24-moves.js): move (the body must answer it: one of hipC, shC, head, handL, handR, and the
 *  feet where it has them, more than a unit from where it stands at idle, or in o.vs, the same state without the move),
 *  look (the head must turn, headYaw, and no hand and no tip() move with it), below (its joints may go under the floor:
 *  it lies in water). A row whose state has swim asks for its hips at least 3 under idle's too; one with hang for both
 *  hands at the lip (hangZ, within 3) and the hips 8 under them; one with swing for both hands on the rope (within 3 of
 *  gripZ over its place). o.of: the move it is a state of, by its name in a hero's moves (the engine's section 11m) */
const CHAR_STATES = [
  ['idle', {}, .6], ['run', { vx: 84, run: 1 }, .6], ['dodge', { dash: true, vx: 220 }, .15], ['jump', { air: true, z: 10 }, .3],
  ['wind-up', { attack: E.move('slash', .8, 'wind') }, .2], ['strike', { attack: E.move('slash', .5, 'active') }, .2],
  ['follow-through', { attack: E.move('slash', .5, 'recover') }, .2], ['cast', { pose: 'cast' }, .5], ['guard', { stance: 'guard' }, .5],
  ['hurt', { hurt: true, expr: 'wince' }, .2], ['knocked down', { down: 1 }, 1], ['death', { pose: 'die', expr: 'wince' }, 2.2],   // (not words: the states' labels, for checkRig's report and the character sheet)
  ['cheer', { pose: 'cheer', expr: 'shout' }, .6], ['wave', { pose: 'wave' }, .6],
  // the hero's moves (24-moves.js), G-1 lively: every body shows each (not words: the states' labels)
  ['look about', { lookAt: { yaw: .9, pitch: 0 } }, .6, { look: true }], ['stretch', { stretch: 1 }, .6, { move: true }], ['tap', { pose: 'hips', tap: true }, .6, { move: true, vs: { pose: 'hips' } }],   // (not words: the states' labels)
  ['sit', { sit: true }, 1, { move: true }], ['doze', { sit: true, doze: true }, 1.5, { move: true, vs: { sit: true } }], ['teeter', { teeter: 1, expr: 'shout' }, .6, { move: true }],   // (not words: the states' labels)
  ['balance', { balance: true, vx: 30 }, .6, { move: true, vs: { vx: 30 } }], ['out of breath', { pant: true }, .8, { move: true }],   // (not words: the states' labels)
  // G-2: knocked off its feet, a keg in its hands and thrown (not words: the states' labels)
  ['thrown', { down: 1, hurt: true, z: 8 }, .3, { move: true }], ['carry', { hold: [.5, 30, 5, 12] }, .6, { move: true, of: 'grab' }],   // (not words: the states' labels)
  ['throw', { hold: [.5, 30, 5, 12], toss: .6 }, .3, { move: true, of: 'grab', vs: { hold: [.5, 30, 5, 12] } }],   // (not words: the states' labels)
  // G-3: swimming, going ahead at its stroke
  ['swim', { swim: true, afloat: true, stroke: .6, vx: 40 }, .6, { move: true, of: 'swim', below: true }],   // (not words: the states' labels)
  // G-4: the void: hanging at a lip, on a rope, down a line (not words: the states' labels)
  ['hang', { hang: true, hangZ: 26 }, .5, { move: true, of: 'ledge' }], ['rope swing', { swing: .8 }, .5, { move: true, of: 'swing' }],   // (not words: the states' labels)
  ['zip line', { swing: -.3, swingMove: false, vx: 120 }, .5, { move: true, of: 'rails', vs: { vx: 120 } }]   // (not words: the states' labels)
];
const CHAR_MOVED = ['hipC', 'shC', 'head', 'handL', 'handR'], CHAR_FEET = ['footL', 'footR'];   // (the joints a move must stir: CHAR_STATES' move rows; the feet where a body has them)
const CHAR_VIEWS = ['iso', 'threequarter', 'topdown', 'brawler', 'side'];
const CHAR_JOINTS = ['hipC', 'shC', 'head', 'handL', 'handR', 'bladeDir'];
/**
 * Does a body keep the contract? checkRig('codex') (or a function that builds a fresh body) drives it through every state
 * of CHAR_STATES at two facings, draws it in every view and as a portrait, and returns { ok, problems: [plain sentences],
 * states, views, pixels: { view: pixels drawn at idle } }. In the console or a test: __ed.checkRig('codex').
 */
function checkRig(make, o = {}) {
  let head = o.head || 26; const M = typeof make === 'string' && CHARACTERS[make] ? CHARACTERS[make].moves : o.moves, has = n => !n || !M || (Array.isArray(M) ? M.includes(n) : M[n] !== false); const problems = [], seen = new Set(), say = (key, text) => { if (!seen.has(key)) { seen.add(key); problems.push(text); } };
  if (typeof make === 'string') { const id = make; if (!CHARACTERS[id]) return { ok: false, problems: ['no character "' + id + '" (registered: ' + Object.keys(CHARACTERS).join(', ') + ')'] }; const h = newHero(id); head = h.head; make = () => charRig(h); }   // (not words: checkRig's report, for a character's maker)
  const fin = p => Array.isArray(p) && p.length >= 3 && p.every(Number.isFinite);
  const tryIt = (what, fn) => { try { return fn(); } catch (e) { say(what, what + ' threw: ' + (e && e.message || e)); return undefined; } };   // (not words: checkRig's report, for a character's maker)
  let rig = tryIt('building the body', make); if (!rig) return { ok: false, problems };   // (not words: checkRig's report, for a character's maker)
  for (const m of ['update', 'draw', 'drawSmear', 'drawPortrait', 'kick', 'hand', 'head', 'tip', 'worldOffset']) if (typeof rig[m] !== 'function') say('m:' + m, 'it has no ' + m + '() (see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
  if (problems.length) return { ok: false, problems };
  const base = { x: 0, y: 0, z: 0, vx: 0, vy: 0 };
  tryIt('update', () => rig.update(0, Object.assign({ facing: 0 }, base)));
  for (const k of CHAR_JOINTS) if (!fin(rig.J && rig.J[k])) say('j:' + k, 'J.' + k + ' is missing or not three numbers after update()');   // (not words: checkRig's report, for a character's maker)
  if (!(rig.o && rig.o.size > 0)) say('size', 'o.size is missing (the body\'s scale, 1 for a hero)');   // (not words: checkRig's report, for a character's maker)
  // every state, held long enough for eased weights to settle, at two facings
  const states = (o.states || CHAR_STATES).filter(q => has(q[3] && q[3].of));   // (of those its moves leave out it is asked none)
  for (const [label, st, hold, mv] of states) for (const facing of [0, 2.2]) {
    rig = tryIt('building the body', make); if (!rig) break;   // (not words: checkRig's report, for a character's maker)
    const s = Object.assign({ facing }, base, st), steps = Math.max(1, Math.round((hold || .5) * 60));
    // a move's row: the same body without the move beside it, on the same clock (a body may start breathing anywhere); a
    // look's: the same body looking ahead
    const ref = mv && (mv.move || mv.look) ? tryIt('building the body', make) : null, rs = ref && Object.assign({ facing }, base, mv.move ? mv.vs || {} : Object.assign({}, st, { lookAt: null }));   // (not words: checkRig's report, for a character's maker)
    if (ref && typeof rig.t === 'number' && typeof ref.t === 'number') ref.t = rig.t;
    for (let i = 0; i < steps; i++) { tryIt('update(' + label + ')', () => rig.update(1 / 60, s)); if (ref) tryIt('update(' + label + ')', () => ref.update(1 / 60, rs)); }
    if (!Array.isArray(rig.events)) say('events', 'rig.events is not a list: its update ends in this.events = E.eventsOf(this, dt, s) (see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
    const near = k => E.V3.len(E.V3.sub(rig.J[k], ref.J[k])) < 1;
    if (mv && mv.move && ref && ref.J && rig.J && CHAR_MOVED.every(k => fin(rig.J[k]) && fin(ref.J[k]) && near(k)) && CHAR_FEET.every(k => !(fin(rig.J[k]) && fin(ref.J[k])) || near(k))) say('move:' + label, label + ': the body stands as it does ' + (mv.vs ? 'without the move' : 'at idle') + ': a move it ignores (' + Object.keys(st).filter(k => !(mv.vs && k in mv.vs)).join(', ') + ': see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
    if (mv && mv.move && st.swim && ref && fin(rig.J && rig.J.hipC) && fin(ref.J && ref.J.hipC)) {   // (afloat it is down in the water, not walking on it)
      const z1 = rig.worldOffset(rig.J.hipC)[2], z0 = ref.worldOffset(ref.J.hipC)[2];
      if (z1 > z0 - 3) say('sunk:' + label, label + ': its hips are at ' + z1.toFixed(1) + ', standing at ' + z0.toFixed(1) + ': in deep water they sink 3 at least (swim, afloat: see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
    }
    if (mv && (st.hang || st.swing !== undefined)) {   // (its hands hold the lip, or the rope, wherever its body is)
      const lip = st.hang ? st.hangZ : MOV_gripOf(rig, head), L = tryIt('hand(\'L\')', () => rig.hand('L')), R = tryIt('hand(\'R\')', () => rig.hand('R')), hz = fin(rig.J && rig.J.hipC) ? rig.worldOffset(rig.J.hipC)[2] : 0;   // (not words: the rig's methods, named in checkRig's report)
      if (fin(L) && fin(R)) {
        const off = Math.max(Math.abs(L[2] - lip), Math.abs(R[2] - lip)), out = st.hang ? 0 : Math.max(Math.hypot(L[0], L[1]), Math.hypot(R[0], R[1]));
        if (off > 3 || out > 4) say('grip:' + label, label + ': its hands are ' + Math.max(off, out).toFixed(1) + ' off the ' + (st.hang ? 'lip it hangs from (hangZ ' + lip + ')' : 'rope (over its place, ' + lip + ' up: gripZ)') + ': see the BODY CONTRACT in 18-characters.js');   // (not words: checkRig's report, for a character's maker)
        if (Math.min(L[2], R[2]) - hz < 8) say('under:' + label, label + ': its hips are at ' + hz.toFixed(1) + ', its hands at ' + Math.min(L[2], R[2]).toFixed(1) + ': it hangs under them, 8 at least (see the BODY CONTRACT in 18-characters.js)');   // (not words: checkRig's report, for a character's maker)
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
    tryIt('kick', () => { rig.kick(3); rig.update(1 / 60, s); });
    for (const k of CHAR_JOINTS) if (rig.J[k] && !fin(rig.J[k])) say('kick:' + k, 'after kick(): J.' + k + ' is not a number');   // (not words: checkRig's report, for a character's maker)
  }
  // drawing: every view at idle and in the strike, a portrait, and the trail through a stand-in renderer
  const cv = E.mkCanvas(200, 200), g = cv.getContext('2d', { willReadFrequently: true }), pixels = {};
  g.imageSmoothingEnabled = false;
  const count = () => { const d = g.getImageData(0, 0, 200, 200).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; };
  for (const vid of CHAR_VIEWS) for (const [label, st] of [['idle', {}], ['strike', { attack: E.move('slash', .5, 'active') }]]) {
    rig = tryIt('building the body', make); if (!rig) break;   // (not words: checkRig's report, for a character's maker)
    const s = Object.assign({ facing: .6 }, base, st), view = E.VIEWS[vid];
    for (let i = 0; i < 20; i++) tryIt('update(' + label + ')', () => rig.update(1 / 60, s));
    g.clearRect(0, 0, 200, 200); tryIt('draw (' + vid + ')', () => rig.draw(g, 100, 150, view));   // (not words: checkRig's report, for a character's maker)
    const n = count(); if (label === 'idle') pixels[vid] = n;
    if (!n) say('draw:' + vid + label, label + ': draw() put nothing on screen in the ' + vid + ' view');   // (not words: checkRig's report, for a character's maker)
    const r = { view, ix: 0, iy: 0, w: (x, y, z) => { const p = view.p(x, y, z); return [100 + p[0], 150 + p[1]]; }, queue: (x, y, z, fn) => tryIt('drawSmear\'s queued drawing', () => fn(g)) };   // (not words: checkRig's report, for a character's maker)
    tryIt('drawSmear', () => rig.drawSmear(r, ['#ffffff', '#dff8ff', '#8fe0f2', '#4bb1d4']));
  }
  g.clearRect(0, 0, 200, 200); tryIt('drawPortrait', () => rig.drawPortrait(g, 10, 10, 40));
  if (!count()) say('portrait', 'drawPortrait() put nothing on screen');   // (not words: checkRig's report, for a character's maker)
  return { ok: !problems.length, problems, states: states.length, views: CHAR_VIEWS.length, pixels };
}
