// The Gallery's playground (src/emberdeep/93-playground.js) and its two reels (92-gallery.js): every hero in both versions
// and both places, as a person would try them, on a laptop and on a phone.
//   1. #playground opens the yard in the new version with the chosen hero's own body: it moves by the keys, jumps and
//      swings (a tap of jump a hop, a hold the full jump), and the world draws him where the new version's body is; E (a pad's Y) is use (a chest opens), J the
//      sword, and a quick full turn of the stick twirls (the twirl has no face button of its own)
//   2. G turns the yard to the game version: the game's own hero code moves him (his keys, a skill, the dodge) among
//      training dummies, by the keys the player chose in Settings > Controls; G turns it back, and the body comes in
//      where the game's hero stood
//   3. N takes each hero in turn, in both versions: the Wanderer, Codex and Dan in their own bodies, each moving and
//      striking, every joint a number
//   4. Esc opens the game's pause menu with the playground's rows (the world stopped; HERO takes the next; Esc closes
//      it); MAIN MENU leaves for the title, the page's own hero and keys given back (the player's own keys, not the
//      defaults); and gone in from the Gallery, that row is BACK TO THE GALLERY, to its Playground reel
//   5. the side course: the platformer's jump with each hero, and no game version there (a notice); a quick turn of
//      the stick twirls there as in the yard; on a pad no how-to
//      line of a station is shown with a hole where a move has no button; left, the view the page had is back (the
//      Gallery is not seen from the side)
//   6. the Clips reel: every clip of the page's set (src/mocap/sets/yard.js) and nothing else, each playing on the hero, every
//      joint a number, and no error; a looping clip lets go of him when another reel is taken
//   7. the addresses: #playground/yard/<hero>/<version>, #playground/side, #gallery/playground/side, #gallery/clips/<set:clip>
//   8. on a phone: the new version's buttons and the bar (MENU, HERO, GAME / NEW, VIEW), its taps, and the game's own
//      buttons in the game version; the touch set (Part F's F6): a ninth button, THINGS, opens the wheel of his things
//      beside the buttons and under none, a tap on an entry readies it, a second tap of the button is the wheel of his
//      gestures, a third its second page (what he feels), a fourth its third (dances and rest), and a tap beside a wheel closes it; the stick at its rim sprints and short of it runs, with no SPRINT
//      button shown; with the touch assists off the button is there and the rim is a run
//   9. from above (Top-down, where figures are drawn taller than the world): on the monkey bars his figure takes their
//      scale, and a crouch lets go of them with no slam; hanging from a ledge it is drawn down from the lip; talking, he
//      stands beside the villager, not between him and the camera; the rope is taken once a flight
//   10. the stations that have an address (#playground/yard/<hero>/<version>/<station>: docs/HANDOFF-MOVES.md, Part A):
//      each opens with him at its reset point, facing it, its how-to at the foot, and its move is made from there (A8:
//      a running jump at a knee-high block vaults it; A7: a jump at the terrace's edge is a hop down; A4: a walk off
//      the roof's edge lowers him to hang from it, and a swimmer climbs out onto the low bank; A1: a jump at the cliff
//      takes hold of it and the stick climbs it on his breath, and at the tower's wall it is the wall kick still; A2:
//      a jump press in the air off the ledge opens the glide, which sinks slowly and rises over the fan; A5: at a run
//      the roll button dives, and the wall meets the dive in the air: a bonk; C6, at the same wall: thrown back he sits
//      down and shakes it off, a full sprint into it does the same and a run only leans, and a long jump at the lower
//      wall beside it catches its lip; C3, on the same run: a jump out of a full sprint keeps the sprint's speed in the
//      air, and the stick let go he sails on; A6: a crouch crawls up to the long grass and sneaks through it; C2, the
//      drop garden: a run off each of its five tops lands ever harder on one curve, off the fourth he rolls out of it, off
//      the highest he lands hard, and the tops are stairs from their east end; C4, there too: off a top at a run he
//      says he has gone off an edge with no jump, and never on a jump's way down; D1, the hills: a walk, a run and a
//      sprint over the long hill with his feet on the ground all the way, the gentle ramp and the steep one to one top,
//      a jump onto the slope, a roll along it, a flank that stops him; B2: put back at a station, his figure stands at once;
//      E4, the ladders: up one and over its top, back down it, the slide, the leap to the one across, a sprint off the top;
//      the bigger playground's measured wall: a step, a jump onto, a pull up, a hang and a climb, and a lip out of reach;
//      E5, at the bank: into the water feet first, in a clean dive, in a belly flop; G1, the kerb and the wire: a sprint trips
//      up onto the kerb and goes on, a run stops at it, the wire trips a run from either side, a walk and a jump pass it, and off
//      the drop garden's third top the landing is a stumble; G5, the coals, the brazier and the pool: hops from foot to foot
//      at a run and a walk, no standing on them, a jump clear, on fire he runs and the pool puts him out; G7, the swinging
//      log: thrown down he lies and gets up, a press as he lands is the roll onto his feet, too soon it is spent)
//   11. the side course's stations that have an address (#playground/side/<hero>/<station>: Part A's A9, what the
//      Platformer has and the older course did not show): each opens with him at its reset point, facing it, its
//      how-to at the foot, and its move is made from there (the ladder climbed to its top and down again, a plank
//      jumped up through and dropped through; the hill run down faster than a run, a roll spent on the ramp, and from
//      a stand on the slope the stick starts him up it; a charged dash in the dip; the ice slid on; the belt's carry;
//      the air jump over its gap; the dash over the low gap; the cling at the east wall), and each of these moves is
//      its own station's: away from it the same presses are the older course's (a backflip, one jump, a dive, a slide)
//   12. one readied thing, the quick slots and the two wheels (Part F's F1 and F2): a visit begins with the sword in his
//      hand; 2 (a pad's d-pad right) readies the bow, and J uses what is ready: tapped an arrow at once, held a draw let
//      go at full; 1 the sword again; 3 puts it away, and J draws the sword and cuts on the same press; 4 is an empty
//      slot; the d-pad readies and neither walks him nor takes the next hero; 1 held opens the wheel of his things, an
//      entry lit under it by its key while he walks on, readied as the button is let go; 3 held the wheel of his
//      gestures; a hero with no person's body has no slots, and J is his strike (by touch: 8, the touch set)
//   13. the use button (Part F's F3; the engine's E.Use): it has the one thing in front of him, by a set order and then
//      the nearest: beside the villager with a pot at his feet the prompt is the villager's (a person before a pickup,
//      though the pot is nearer); his back to the villager, it is the pot's, from any side, and E picks it up
//   14. the right stick's order (Part F's F4), with a controller of the test's own: pushed to a side it turns the view a
//      step at once and, held, on; with a wheel open it lights the wheel's entry and the view stays, also once the wheel
//      is let go with the stick still pushed; with the bow drawn it aims (he turns to the way it points, the view
//      stays, the arrow flies there); and the mouse aims the drawn bow once it moves, but not lying where it lay
//   15. the tools to judge motion by (Part B's B12, its first three): slow motion, time stopped and stepped through,
//      the yard's four views side by side; their rows of the menu, what they keep, and where each is offered
//   16. the bench (what Part B's B2 asks of the playground): any action of the engine's on the yard's body. The
//      semicolon chooses, the apostrophe plays: a roll where he stands; a climb where there is a ledge before him and a
//      word of what it needs where there is none; the engine's drink, which he walks on under, a crouch ends and
//      whose swig mends a heart, and its bite; a kneel of the page's own he stands to, which a push of the stick ends. The backslash holds a moment of
//      one on his figure while he walks, each beat's start, middle and end in turn; the menu's three rows; and none of
//      it in the game version (by touch: 8, the bar's ACT); and several at once (Part B's B3): a lantern held in the
//      left hand while he walks and the right waves, which a drink takes the place of and a cut does not
//   17. the skeleton (Part B's B12, the next of its tools): X draws the figure's skeleton over it and lists under the
//      place's label his stride and his layers with their weights; in every view of the sheet; a body that is no
//      person's has none; the menu's row; in the game version and on the side course too (by touch: 8, the bar's BONES)
//   18. a change of move keeps its motion (what Part B's B5 asks of the playground; the engine's frame): a roll of the
//      bench's cut by a hit comes round to a stand, no joint leaping, and the skeleton's lines say CARRY the while; the
//      captured moves that begin while he is still slowing play all the same (the hard landing, the reach at the lever,
//      the listening); and a turn about on the side course is carried too
//   19. the camera ring and the black shape (the bigger playground's second tool): O sends the view round the yard's
//      four, one every two and a half seconds, an eighth of a turn each time round; the stick let go he runs the figure
//      eight by himself, the stick takes him back, sprint and the walk key set his pace; the ring and the four views
//      give way to each other, and off the view is as it was; B draws him black, by the screen's own pixels; the
//      menu's two rows; in the game version the ring turns and nobody runs him; the side course has the shape alone
//   20. starting again at once (the bigger playground's third tool): Y puts him back at the reset point of the station he
//      is at, or was last at; set from the menu's START AS rows he arrives at a walk, a run or a sprint with no key held,
//      his breath spent or halved, on fewer hearts, a pot lifted, and none of it played for; the tool's pot breaks and
//      comes back with the next start; no station, no start; on the side course the reset point alone
//   21. the gestures (Part H's H1; the engine's section 11f): the wheel of gestures has a point, a shrug, a no and hands up
//      among what he says; at a station the point goes to its sign, his head turned to it and his arm along it, and
//      away from every sign straight ahead; hands up stays, he backs off under it with his face kept, and picked again
//      it is let go; a held pose and one of these take each other's place, a cut ends one; a hero with no person's
//      body makes those he has of his own (24b-feelings.js), and none he has no hands for (each of them, for each hero: tools/stations/crowd.mjs)
//   22. the body's reactions on the bench (what Part B's B4 asks of the playground; the engine's section 11e): after
//      the actions the bench has the engine's five (hurt, a bumped head, a brace, a jolt, a landing); played, one is a call on his
//      figure from the side chosen, harder at each play, and the bench's third control takes the next side; the hurt
//      throws him away from where it comes from; a hero with no person's body has none, and is told
//   23. the house (the south side's first ground), each station opened at its address and its things worked by the keys a person has: in the
//      workshop the valve fills the tub, the button rings, the switch lights the lamp, the crank is wound on by a held key, a lock with no key
//      rattles, the drawer has the key and the key opens the safe, the plate is down under his feet; a door pushed open on the move costs him no
//      stop, and a sprint bursts it; one pulled, one slid aside, the locked one tried and then unlocked; the gate, and the hatch over the cellar;
//      the book read standing and walking and put back, the idol looked at; the parcel, the jug and the cask set on the table and the shelf by the
//      use key, the cask beside the parcel, and offered no shelf, and wherever the key says to set a thing on top a press does it; the traveller helped, what was done kept when the stick gets him up, the fire lit, the coffer's lock
//      picked; half his size the wheel is too high for him and he is told. A hero who is no person opens the doors and is offered nothing else; as in the game the doors stand open; a pad's use button, and
//      by touch the USE button, which winds the crank while it is held
//   24. the street (the south side's second ground): the people walking round it, bumped he goes on past them, stood in their way they go round
//      him (G3); the cannon that shoots past whoever stands on its marks, and he starts, his legs going on; the dog that wakes, runs after him
//      and is looked back at, gives up off its ground and only plays when it has him (G2); the sparring partner's three blows on the guard, the
//      parry on the flash of his blade, the cut that floors him (G6); the low wall and the tall one, the lookout who throws at what he sees, the
//      look over, the lean past the end, the vault, and W alone in the isometric view (H8); Codex passes over it, as in the game it only stands;
//      a cart left in it is walked round, a horse stops for the partner, an arrow is minded by whom it meets; and BLOCK by touch
//   25. the range (Part F's F13 and F14, and what a figure's own list of a step gives: B10's): on the bank, with the bow from its rack and the attack
//      button held, he walks on and keeps his face to the mark he is before, the high, the level and the low, leans back or down to it, and hits it;
//      a ball from the basket is thrown the same way; the cart, the horse, the boat and the bench are sat on and got off by the use button, and go
//      where the stick points (thrown back as a ride sets off, forward as it stops, into a turn; the cart backs round, the horse has three gaits, the boat keeps to the
//      water and lets him out at a shore); walls, things and people stop them; Y, the other version and another hero take him off; each
//      of them, and the yard's bench, is sorted whole, by one point, at every turn of the view, for its rider and its parts go by that point; feet,
//      jumps, landings, the water and a bonk are heard, in the yard and on the side course; and the horse by touch
//   27. the cottage (docs/HANDOFF-EVERYDAY.md, each of its items at a station): A1, at the laid table the use key sits him on a chair, facing the
//      table, and he eats his meal by himself, a bite and a drink, his hand at his mouth and his hips on the chair; the use key gets him up, and so
//      does a jump. A2, hands full: the jug taken in one hand, the use key at the front door opens it by his free hand; the sack in both arms,
//      the door's prompt is still a push and his shoulder opens it as he walks into it, turned to it; with the jug he sits at the table and keeps
//      it; and a house's door, with the jug in his hand, is offered and opened too. A3, the bedroom's chair standing free: asked from behind it he
//      walks round its side to its front, never through it, turns and sits facing as it faces; the use key gets him up with a step forward.
//      B1, the chair at the table: pulled out by its back, stepped into, and in under him; up again the same backward; the stick held, it
//      stays out. B2, B3, the kitchen's back wall: a drawer out by one hand, the other in at its height and the thing his, the drawer shut, and
//      back again, the next drawer down next; the cupboard's light leaf by one hand with no step back, a cup off its shelf; up for the jar on
//      the high shelf. B4, the bedroom's windows: the curtains parted by both hands at his shoulders and drawn together, not with a thing in his
//      hand; the blind pulled down by one hand up at its hem and let up. B5, between them a casement's leaf swung in by one hand at its latch
//      and shut, and a sash lifted by both hands on its bottom rail and pulled down. B7, the bed: to its side, onto its edge, lain down along it
//      on his back, and up again the same way. B8, the trapdoor in the landing: lifted, then down the ladder under it feet first and up again
//      head first. C3, the hall's broom: taken, he sweeps as he walks, slowly, and puts it back. C4, the garden's pump: held, stroke after
//      stroke of its handle under his hand. E3, the inner door: a crack, open, shut behind him; crouched at it shut, an ear to it. B6, the candle on the table lit by a hand at its wick and put out,
//      the hearth by a hand down to its logs. C1, the counter: worked at standing, square to it, the hands on its top, the dough kneaded.
//      C2, leaning: the forearms on the sideboard's top till he moves, a shoulder against the post. D2, the front door knocked on from the
//      garden, nobody coming, and then opened. E1, the heavy sack dragged as he walks backward, and let go. E2, the wardrobe: its door opened,
//      in, and it shuts on him, no eye seeing him; out again the same way (D1's greetings are part 21's wheel). A4, the hall's stairs: up the flight to the landing by the keys and down again, his feet never off the ground, no arms held out as on a
//      beam, and the game's hero put beside the flight
//   26. the circuit (the bigger playground's way round): from its address each hero goes round it whole, by the keys a person has, along its
//      painted arrows and from each to the next: across the yard with a dive, a slide and a roll, over the fence; up the hill and off it into the
//      pond; ashore; up the ladder and onto the cliff's top; off that under the sail, opened over the drop garden, and up onto the slide; down it, off the lip and home. The
//      time of each leg is said, how fast a vault and a climb let go of him, the longest he stood still and the longest he ran with no arrow in sight: a station put in the way stops him here.
//      And the arrows lie whole on their ground and under his feet, and the rim along the cliff's back holds a run that turns late
//      The hill hides neither the arrow ashore nor the lever, in any of the four views
//   28. what he holds and what is drawn over him, frame by frame (what the audit of 0.183.0 found), each case on a page of its own with a virtual clock
//      (tools/filmstrip.mjs), so the numbers are the same on any machine; the yard's four views are read at once, on the sheet:
//      the side course's rope ends in his fists at every step of the swing, each hero's, and his body never sinks under it; the sail he glides under hangs
//      from both his hands, sinking and lifted, at half, his own and double size; over the yard's knee-high block, at a run and a sprint and at three sizes, and over the
//      street's low cover, a hand is on its top, no foot, knee or shin of his goes into it, and he is out of it at the speed he came
//      every action of the bench, played where the gestures' station stands him, shows on his figure or says what it needs; the work of his hands is on a thing
//      conjured before him, whose part he moves, at three sizes, and which is gone after; an aim gives him back what he had ready, or leaves him what he chose meanwhile
//      Y and G, pressed as he winds up a cut, strikes and recovers, and as he winds up the spin, leave him standing: no blow, no step, until the next press
//      down the zip line the cable runs over his fists in the steep view at five turns of the camera and in the other views, a strap from it in both, and he never jumps on the
//      screen, from the leap that takes it to the grass; the fishing float is at the end of its line in every view and turn, thrown short, far and wound back with a fish on it
//      the near side of the boat is drawn over him only once he is in over it, getting in and getting out; on the horse his hips keep to the saddle that is drawn, walking,
//      trotting and galloping, and his head goes smoothly
//      the bow he has ready is out of his left hand while that hand drinks, eats, holds a lamp, takes something or is on the wall he vaults, and in it again after, done or
//      broken off by a crouch; a wave and a shrug leave it there, and the bow drawn ends the drink. He drinks from a flask and bites an apple
//      an arrow starts at his left hand and the range's ball at his right, at half, his own, one and a half and double size, standing and walking, and hits what he aims at
//      the lantern goes to the villager and comes back as the two hands touch, at the same four sizes, given as soon as he comes up and with no step between giving it and being
//      offered it again; cut short it stays with the one who had it, and if he walks off it stays the villager's
//      no word and no title is over him or his sail: a glide begun at once from a fresh load, each view, and later, and on the sheet; a vault at double size; the side
//      course's rope. The traveller he helps is on his feet as it is said that he is
//   29. the grounds for the moves of hands (docs/HANDOFF-HANDS.md, G2), on the same virtual clock: each hero in both versions walks in at the gates of the farm, the fair, the row and
//      the ring, its board over each; the ground wakes as he comes and the others sleep. What each has already: the trough's rings, by a hand and by a body against it; the stage's boards
//      and lamps by the fair's tune; the row's plates, lit under his foot; the straw men, struck, swaying and still again (as in the game two training dummies in their places). A
//      person takes a thing off each rack, and it is off its peg: the club cuts and guards, the bell rings, the rake rakes as he walks, and each goes back by the same button, by a slot, by
//      another thing taken and by the next hero; the others are offered none. The gestures' wheel turns to its second page and its third by a key and by a pad; the block button with the sword put
//      away is his bare fists; Keys & help has the jumps it left out; at each address of the four grounds what is
//      written is words; the fair's tune gives the yard its own music back. (With no browser, in seconds: tools/hands/yard.mjs, which goes through every thing and station by their blocks)
//   and nothing done here is saved: the hero's save is the same after as before. No page error or engine warning.
// Usage: node tools/ed-playground-test.mjs        (run node tools/build.mjs first; CHROMIUM_PATH picks a browser)
//        node tools/ed-playground-test.mjs 12 23  those parts alone, by the numbers above (1 is 1 to 7; 10 is in six: 10, 10d, 10g, 10k, 10l, 10m)
//        node tools/ed-playground-test.mjs --skip 12 23  every part but those (tools/test-run.mjs runs the suite in eight shares, the last of them what the others don't name)
import { chromium } from './browser.mjs';
import { repeatable } from './filmstrip.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';

const url = pathToFileURL(resolve('examples/emberdeep.html')).href, out = 'check-output/ed-playground';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const problems = [], seen = [];
const check = (ok, what) => { (ok ? seen : problems).push(what); console.log((ok ? '  ok   ' : '  FAIL ') + what); };
const WAIT = 20000;   // (how long a moment may take on a busy machine: the wait ends as soon as it comes)
let page;
async function fresh(o = {}) {
  if (page) await page.context().close();
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1100, height: 720 } }, o));
  page = await ctx.newPage();
  page.on('pageerror', e => problems.push('page error: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP):/.test(m.text()))) problems.push(m.type() + ': ' + m.text().slice(0, 300)); });
}
async function open(hash, mode = 'playground') {
  await page.goto('about:blank'); await page.goto(url + '#' + hash);   // (a new hash alone would not reload the game)
  await page.waitForFunction(m => window.__ed && __ed.ED && __ed.ED.mode === m && __ed.ED.hero && __ed.ED.hero.rig, mode, { timeout: 60000 });
  await page.waitForTimeout(400);
}
const ev = (f, a) => page.evaluate(f, a);
const until = (f, a, what) => page.waitForFunction(f, a, { timeout: WAIT, polling: 50 }).then(() => true, () => { problems.push('never: ' + what); return false; });
const state = () => ev(() => {
  const P = __ed.PG, s = P.state(), h = __ed.ED.hero, Y = __ed.game.sceneName === 'playground' ? P.inYard : null, J = h && h.rig && h.rig.J;
  return Object.assign(s, { scene: __ed.game.sceneName, mode: __ed.ED.mode, char: h && h.character, body: h && h.rig && h.rig.constructor.name, x: h ? h.x : 0, y: h ? h.y : 0,
    mx: Y ? Y.mover.x : 0, mz: Y ? Y.mover.z : 0, act: !!(h && h.act), dodge: h ? h.dodgeT > 0 : false, blade: Y ? !!Y.blade.state : false, foes: __ed.ED.foes.filter(m => m.alive).map(m => m.kind),
    finite: !J || Object.values(J).every(v => !v || !Array.isArray(v) || v.every(Number.isFinite)), jump: !!(__ed.game.input.map && __ed.game.input.map.jump), s0: !!(__ed.game.input.map && __ed.game.input.map.s0) });
});
const hold = async (key, ms) => { await page.keyboard.down(key); await page.waitForTimeout(ms); await page.keyboard.up(key); };
const shot = n => page.screenshot({ path: out + '/' + n + '.png' });
let s, did;   // (the page's state as it was last read; what a press did)
const cm = n => n * 16 + 8;
const again = async () => { await ev(() => __ed.game.go('playground', { place: 'yard', hero: 'wanderer', version: 'new' })); await until(() => __ed.ED.mode === 'playground' && __ed.PG.inYard.mover && !__ed.PG.inYard.mover.swimming && __ed.PG.inYard.mover.onGround, null, 'the yard again'); await page.waitForTimeout(300); };
const put = (x, y, z, f, air) => ev(([x, y, z, f, air]) => { const m = __ed.PG.inYard.mover; m.x = x; m.y = y; m.z = z; m.vx = m.vy = m.vz = 0; m.facing = f; if (air) m.onGround = false; }, [x, y, z, f, air]);

// a station's move is driven in the top-down view, where W is north and D east: the keys held as a person holds them, and
// a press that has to come at a place (a jump within reach of a block) tapped in the page on the frame he is there
let down = [];
const keys = async want => { for (const k of want) if (!down.includes(k)) await page.keyboard.down(k); for (const k of down) if (!want.includes(k)) await page.keyboard.up(k); down = want; };
// tapWhen(cond, action, then): the press comes on the frame cond is true; with then, an action's name, the same loop goes on
// until the body is in that action, and answers with the word risen over him then ('' when none: PG.said), or false when it
// never came. Read in the page, frame by frame: a hop down is over in half a second or so (.54 s at the terrace: the deeper the drop the longer, since #367), which a look from here could miss
const tapWhen = (cond, action, then) => ev(([c, a, n]) => new Promise(done => { const f = new Function('return (' + c + ')()'), t0 = performance.now(); let tapped = 0;
  (function look() { const now = performance.now();
    if (!tapped) { if (f()) { __ed.game.input.tap(a); tapped = now; if (!n) return done(true); } else if (now - t0 > 20000) return done(false); }
    else { const A = __ed.PG.inYard.mover.action; if (A && A.name === n) return done({ said: __ed.PG.said }); if (now - tapped > 3000) return done(false); }
    requestAnimationFrame(look); })(); }), [cond.toString(), action, then || null]);
const word = id => ev(id => window.My3D2dge.t('playground.' + id).toUpperCase(), id);   // (a word as it rises over him: PG.said)
const body = () => ev(() => { const m = __ed.PG.inYard.mover; return { x: m.x, y: m.y, z: m.z, at: [m.x, m.y, m.z].map(Math.round).join(', ') }; });
async function station(id, hero = 'wanderer') {
  await open(`playground/yard/${hero}/new/${id}`);
  const q = await ev(id => { const m = __ed.PG.inYard.mover, p = __ed.PG.spots[id]; return { ok: !!p && Math.hypot(m.x - p[0], m.y - p[1]) < 2 && Math.abs(m.z - p[2]) < 1 && Math.abs(m.facing - p[3]) < .05, at: [m.x, m.y, m.z].map(Math.round).join(', '), sign: __ed.PG.station, hero: __ed.PG.state().hero }; }, id);
  check(q.ok && q.sign === id && q.hero === hero, `#playground/yard/${hero}/new/${id}: he stands at its reset point, facing it, its how-to at the foot (${q.hero} at ${q.at}; station ${q.sign})`);
  await ev(() => __ed.game.setView('topdown'));
}
const standing = () => until(() => { const m = __ed.PG.inYard.mover; return m.onGround && !m.action; }, null, 'standing again');
const hardLanding = () => ev(() => { const c = __ed.ED.hero.rig.clips; return !!c && c.is('Land_Three_Point'); });   // (a landing that hurt: the Wanderer's captured three-point landing plays)
const got = (f, a, what) => page.waitForFunction(f, a, { timeout: WAIT, polling: 30 }).then(h => h.jsonValue(), () => { problems.push('never: ' + what); return null; });
const quiet = () => until(() => { const Y = __ed.PG.inYard; return !Y.blade.state && !Y.bow.st && !Y.arrows.length; }, null, 'his hands still');
// slid(o): put at the slide's reset point (or o.at) he goes o.keys' way until he slides, then holds o.then (a list of
// keys, none by default); o.jump: a jump pressed that many looks into the slide. Looked at frame by frame until he
// stands still, lands from a jump or lip, or o.ms have passed
const slid = o => ev(o => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, t0 = performance.now(); let n = 0, since = -1;
  const R = { first: null, top: 0, foot: null, slow: 1e9, air: 0, peak: 0, peakY: 0, seat: false, sit: false, x0: null, xs: null, up: null, high: 0, hill: 0, before: 0, after: null, land: null, end: null };
  if (o.at) Object.assign(PG.inYard.mover, { x: o.at[0], y: o.at[1], z: 0, vx: 0, vy: 0, vz: 0, facing: o.at[2] }); else PG.spot(o.spot || 'slide');
  const held = new Set(), set = want => { for (const k of held) if (!want.includes(k)) { I.hold(k, false); held.delete(k); } for (const k of want) if (!held.has(k)) { I.hold(k, true); held.add(k); } };
  const end = () => { set([]); I.hold('jump', false); const m = PG.inYard.mover; R.end = { x: m.x, y: m.y, z: m.z, sp: Math.hypot(m.vx, m.vy), sliding: !!m.sliding, ground: !!m.onGround, sit: !!m.rigState().sit, hp: PG.inYard.hp.n }; done(R); };
  setTimeout(() => { set(o.keys);
    (function look() { const m = PG.inYard.mover, sp = Math.hypot(m.vx, m.vy), st = m.rigState(); n++; R.high = Math.max(R.high, m.z);
      if (m.sliding) { if (since < 0) { since = n; R.first = { y: m.y, z: m.z }; R.x0 = m.x; if (o.then) set(o.then); else if (!o.keep) set([]); }
        R.top = Math.max(R.top, sp); R.seat = R.seat || st.slideOn === 'seat'; R.sit = R.sit || !!st.sit;
        if (m.z > 1) { if (R.foot === null) { R.hill++; R.slow = Math.min(R.slow, sp); } } else if (R.foot === null) R.foot = sp;   // (hill, slow: of his first way down; pulled back, he is up on the flat and at the hill again)
        if (o.jump && n - since === o.jump) { R.before = sp; I.hold('jump', true); setTimeout(() => I.hold('jump', false), 60); }
        if (o.steer && n - since === o.steer) R.xs = m.x - R.x0; }
      else if (since >= 0) { if (!m.onGround) { R.air++; if (m.z > R.peak) { R.peak = m.z; R.peakY = m.y; } if (o.jump && R.after === null && m.vz > 0) R.after = sp; }
        else if (R.air > 2 && !R.land) { R.land = { y: m.y, z: m.z }; if (o.jump || o.lip) return setTimeout(end, 500); }
        if (m.onGround && R.up === null && m.z < 1) R.up = sp; }
      if (since >= 0 && !m.sliding && m.onGround && sp < 2 && !(o.then && o.then.length) && !o.keep) return setTimeout(end, 200);
      if (performance.now() - t0 > (o.ms || 9000)) return end(); requestAnimationFrame(look); })(); }, 350); }), o);
// the parts (the list above), run one by one: node tools/ed-playground-test.mjs 12 23 runs those two, with no names all of them. A part begins on
// the page the one before left; where that one was not run, on a page of its own, in the yard. With --skip first, all but those. A number that is no part's fails the run
const but = process.argv[2] === '--skip', only = process.argv.slice(but ? 3 : 2), asked = new Set(only); let skipped = false;
async function part(id) {
  const on = !only.length || only.includes(id) !== but; asked.delete(id);
  if (on && skipped) { await fresh(); if (id !== '1') await open('playground'); }
  skipped = !on; return on;
}

await fresh();
await page.goto(url); await page.waitForFunction(() => window.__ed && __ed.ED && __ed.ED.mode === 'title', null, { timeout: 60000 });
const saved = await ev(() => JSON.stringify(Object.keys(localStorage).filter(k => /^ed:save/.test(k)).map(k => [k, localStorage.getItem(k)])));

// ---- 1. the yard, new version ----
if (await part('1')) {
console.log('\n1. the yard, the new version');
await open('playground');
s = await state();
check(s.place === 'yard' && s.version === 'new' && s.char === 'wanderer' && s.body === 'Humanoid', `#playground: the yard, the new version, the Wanderer in his own body (${s.place}, ${s.version}, ${s.char}, ${s.body})`);
check(await ev(() => __ed.ED.hero.rig.o.weapon === 'swordbow' && !!__ed.ED.hero.rig.clips), 'his sword hand can hold a bow, an axe and a rod, and he plays the yard\'s captured clips');
check(s.jump && !s.s0, 'the keys are the new version\'s (a jump, no skill slots)');
const x0 = s.mx; await hold('KeyD', 700);
await until(x => Math.abs(__ed.PG.inYard.mover.x - x) > 8, x0, 'the new version\'s body moving on D');
s = await state();
check(Math.abs(s.mx - x0) > 8 && Math.abs(s.x - s.mx) < 1.5, `D moves the body, and the world draws him where it is (${(s.mx - x0).toFixed(1)} units; drawn ${Math.abs(s.x - s.mx).toFixed(2)} off)`);
await page.keyboard.press('Space');
check(await until(() => __ed.PG.inYard.mover.z > 2, null, 'a jump'), 'Space jumps');
await until(() => __ed.PG.inYard.mover.onGround, null, 'landing');
// a jump as high as its button is held (the plan's C5, the body's cut): a tap hops, a hold is the full jump. Each from
// a stand, a moment after the last has landed (pressed as one lands, a jump is the chain's next)
const jumpTop = async ms => {
  await until(() => __ed.PG.inYard.mover.onGround, null, 'on the ground'); await page.waitForTimeout(500);
  await ev(() => { const w = window.__top = { z: 0, on: true }; (function look() { w.z = Math.max(w.z, __ed.PG.inYard.mover.z); if (w.on) requestAnimationFrame(look); })(); });
  await hold('Space', ms); await page.waitForTimeout(120); await until(() => __ed.PG.inYard.mover.onGround, null, 'landing');
  return ev(() => { window.__top.on = false; return window.__top.z; });
};
const hop = await jumpTop(30), full = await jumpTop(600);
check(hop > 3 && full > 30 && hop < full * .6, `a tap of jump is a hop and a hold the full jump (${hop.toFixed(1)} and ${full.toFixed(1)} units up)`);
await page.waitForTimeout(400);
await page.keyboard.press('KeyJ');
check(await until(() => !!__ed.PG.inYard.blade.state, null, 'a cut'), 'J cuts with the sword');
// E (a pad's Y) is use: the chest in front of him opens; J by it is the sword still
await until(() => !__ed.PG.inYard.blade.state, null, 'the cut ending');
await ev(() => { const Y = __ed.PG.inYard, c = Y.chest; Object.assign(Y.mover, { x: c.x, y: c.y + (c.hy || 5) + 9, z: 0, vx: 0, vy: 0, facing: -Math.PI / 2 }); });
await page.waitForTimeout(150);
check(await ev(() => __ed.PG.prompt) === 'open', 'the prompt by the chest is its own ("Open the chest")');
await page.keyboard.press('KeyE');
check(await until(() => __ed.PG.inYard.chest.shape === 'pgChestOpen', null, 'the chest opening'), 'E uses: the chest in front of him opens');
// a quick full turn of the stick twirls: the twirl has no face button of its own (the keyboard's eight ways, gone round)
await until(() => !__ed.PG.inYard.find, null, 'the chest done');
let held = [];
for (const keys of [['KeyW'], ['KeyW', 'KeyD'], ['KeyD'], ['KeyD', 'KeyS'], ['KeyS'], ['KeyS', 'KeyA'], ['KeyA'], ['KeyA', 'KeyW'], ['KeyW']]) {
  for (const k of keys) if (!held.includes(k)) await page.keyboard.down(k);
  for (const k of held) if (!keys.includes(k)) await page.keyboard.up(k);
  held = keys; await page.waitForTimeout(45);
}
for (const k of held) await page.keyboard.up(k);
check(await until(() => !!__ed.PG.inYard.mover.twirling, null, 'a twirl'), 'a quick turn of the stick twirls, with no button of its own');
await until(() => !__ed.PG.inYard.mover.twirling, null, 'the twirl ending');
await ev(() => Object.assign(__ed.PG.inYard.mover, { x: 23 * 16 + 8, y: 22 * 16 + 30, z: 0, vx: 0, vy: 0, facing: 0 })); await page.waitForTimeout(250);
check(await ev(() => __ed.PG.station) === 'crates', 'by the crates, their how-to (the station held)');
await ev(() => Object.assign(__ed.PG.inYard.mover, { x: 16 * 16 + 8, y: 13 * 16 + 8, z: 0, vx: 0, vy: 0, facing: 0 }));   // (back on open ground, clear of the chest)
await page.waitForTimeout(200);
await shot('1-new'); s = await state(); check(s.finite, 'every joint a number');

// ---- 2. the game version ----
console.log('\n2. the game version');
await ev(() => { __ed.CONTROL.bindings.bag = ['KeyU']; });   // (a key the player chose in Settings > Controls, as its page keeps one; not saved, so it goes with the page)
await page.waitForTimeout(500); await page.keyboard.press('KeyG');
check(await until(() => __ed.PG.state().version === 'game', null, 'the game version'), 'G turns to the game version');
s = await state();
check(s.s0 && !s.jump, 'its keys are the game\'s own (the skill slots, no jump)');
const bagKeys = () => ev(() => { const m = __ed.game.input.map; return (m.bag || []).join() + (m.pgHero && m.pgVersion ? ' +2' : ''); });
let bag = await bagKeys();
check(/\bKeyU\b/.test(bag) && !/KeyI/.test(bag) && / \+2$/.test(bag), `and the player's own: the key chosen in Settings > Controls is the bag's here, beside the playground's two (${bag})`);
check(s.foes.length === 5 && s.foes.every(f => /dummy/.test(f)), `five training dummies stand there, three by the slime pen and two in the ring, where the straw men are in the new version (${s.foes.join(', ')})`);
const gx = s.x; await hold('KeyA', 700);
check(await until(x => Math.abs(__ed.ED.hero.x - x) > 8, gx, 'the game\'s hero moving'), 'A moves him by the game\'s own code');
await page.keyboard.press('KeyJ');
check(await until(() => !!__ed.ED.hero.act, null, 'a skill'), 'J (his first slot) uses his skill');
await until(() => !__ed.ED.hero.act, null, 'the skill ending'); await page.waitForTimeout(200);
await page.keyboard.press('Space');
check(await until(() => __ed.ED.hero.dodgeT > 0 || (__ed.ED.hero.act && __ed.ED.hero.act.dodges > 0), null, 'a dodge'), 'Space dodges, as in the game (with no way held it is a step back)');
await page.waitForTimeout(500); await shot('2-game');
const pot = await ev(() => __ed.ED.hero.potions); await page.keyboard.press('KeyQ');
check(await until(p => __ed.ED.hero.potions < p, pot, 'a potion'), 'Q drinks a potion, as in the game');
await ev(() => { for (const sl of __ed.PG.inYard.slimes) sl.dizzy = 3; });   // (he stands in the slimes' pen, and they hop where chance takes them: dizzy, none knocks him off the spot before it is read)
const wasAt = await ev(() => [__ed.ED.hero.x, __ed.ED.hero.y]);
await page.keyboard.press('KeyG');
check(await until(() => __ed.PG.state().version === 'new', null, 'the new version again'), 'G turns it back');
s = await state();
check(Math.hypot(s.mx - wasAt[0], s.y - wasAt[1]) < 2 && s.foes.length === 0, `the new version's body comes in where he stood, and the dummies go (${Math.hypot(s.mx - wasAt[0], s.y - wasAt[1]).toFixed(1)} off)`);

// ---- 3. every hero, both versions ----
console.log('\n3. every hero, in both versions');
for (const version of ['new', 'game']) {
  await ev(v => __ed.PG.version(v), version);
  for (const [id, body] of [['codex', 'CodexRig'], ['dan', 'DanRig'], ['wanderer', 'Humanoid']]) {
    await page.keyboard.press('KeyN');
    if (!await until(c => __ed.ED.hero.character === c, id, id)) continue;
    await ev(v => { const h = __ed.ED.hero, Y = __ed.PG.inYard, x = 16 * 16 + 8, y = 13 * 16 + 8; if (v === 'new') Object.assign(Y.mover, { x, y, z: 0, vx: 0, vy: 0, facing: 0 }); else Object.assign(h, { x, y, vx: 0, vy: 0 }); }, version);   // (each from the open ground north of the start, room to walk south)
    await page.waitForTimeout(150); s = await state();
    const y0 = version === 'new' ? await ev(() => __ed.PG.inYard.mover.y) : s.y, key = version === 'new' ? 'KeyS' : 'KeyW';
    await page.keyboard.down(key);   // (held until he has moved, from where he stood: a fixed hold can be too short on a busy machine)
    const moved = await until(([v, y]) => Math.abs((v === 'new' ? __ed.PG.inYard.mover.y : __ed.ED.hero.y) - y) > 5, [version, y0], id + ' moving');
    await page.keyboard.up(key);
    await page.keyboard.press('KeyJ');
    const struck = await until(v => v === 'new' ? !!__ed.PG.inYard.blade.state : !!__ed.ED.hero.act, version, id + ' striking');
    await page.waitForTimeout(400); s = await state();
    check(s.body === body && moved && struck && s.finite, `${id} (${version}): his own body (${s.body}), moving and striking, every joint a number (moved ${moved}, struck ${struck}, joints ${s.finite})`);
    await shot(`3-${version}-${id}`);
  }
}
await ev(() => __ed.PG.version('new'));

// ---- 4. the menu, and back to the Gallery ----
console.log('\n4. the menu (Esc), and back to the Gallery');
const menuOpen = () => until(() => __ed.UI.isOpen('pause'), null, 'the menu');
await page.keyboard.press('Escape');
check(await menuOpen() && await ev(() => __ed.game.sceneName === 'playground'), 'Esc opens the menu, and stays in the yard');
let rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.length >= 8 && /HERO/.test(rows[1]) && rows[2] === await ev(() => window.My3D2dge.t('playground.version.game').toUpperCase()) && rows[rows.length - 1] === 'MAIN MENU', `the menu's rows are the playground's, its version row the other version (${rows.join(' | ')})`);
const mx0 = await ev(() => __ed.PG.inYard.mover.x); await hold('KeyD', 400);
check(await ev(x => __ed.PG.inYard.mover.x === x, mx0), 'the world stops while it is open');
await ev(() => { __ed.UI.focus = 0; });   // (the yard's menu is in two columns now, and D crosses to the other: back on its first row for the keys that follow)
await shot('4-menu');
await page.keyboard.press('ArrowDown'); await page.waitForTimeout(80); await page.keyboard.press('Enter');
check(await until(() => __ed.ED.hero.character === 'codex', null, 'the next hero from the menu') && await ev(() => __ed.UI.isOpen('pause')), 'its HERO row takes the next hero, the menu staying open');
await page.keyboard.press('Escape');
check(await until(() => !__ed.UI.isOpen('pause'), null, 'the menu closing'), 'Esc closes it again');
await page.keyboard.press('Escape'); await menuOpen();
for (let i = 0; i < rows.length - 1; i++) { await page.keyboard.press('ArrowDown'); await page.waitForTimeout(40); }
await page.keyboard.press('Enter');
check(await until(() => __ed.game.sceneName === 'title', null, 'the title'), 'its last row, MAIN MENU, leaves for the title: he came by the address');
s = await ev(() => ({ hero: __ed.ED.hero && __ed.ED.hero.character, jump: !!__ed.game.input.map.jump, s0: !!__ed.game.input.map.s0 }));
check(s.hero === 'wanderer' && !s.jump && s.s0, `the page's hero and keys given back (${s.hero})`);
bag = await bagKeys();
check(/\bKeyU\b/.test(bag) && !/KeyI/.test(bag) && !/ \+2$/.test(bag), `and the keys are the player's own, as the game applies them: the bag's is the key chosen in Settings, not the default (${bag})`);
const saves = () => ev(() => JSON.stringify(Object.keys(localStorage).filter(k => /^ed:save/.test(k)).map(k => [k, localStorage.getItem(k)])));
check(await saves() === saved, 'nothing done in the playground is saved (a potion drunk, the heroes changed)');
await ev(() => __ed.game.go('gallery', { reel: 'playground', item: 'yard' })); await until(() => __ed.game.sceneName === 'gallery', null, 'the Gallery'); await page.waitForTimeout(400); await page.keyboard.press('Enter'); await until(() => __ed.game.sceneName === 'playground', null, 'the yard from the Gallery'); await page.waitForTimeout(400);
const out4 = await ev(() => { const r = __ed.PG.pauseRows().at(-1); r[1](); return r[0]; }); await until(() => __ed.game.sceneName === 'gallery', null, 'the Gallery again'); const reel4 = await ev(() => __ed.ED.mode === 'gallery' && __ed.galItems().join(',')); check(out4 === 'BACK TO THE GALLERY' && reel4 === 'yard,side', `gone in from the Gallery that row is ${out4}, to its Playground reel (${reel4})`);
await shot('4-gallery');

// ---- 5. the side course ----
console.log('\n5. the side course');
const view0 = await ev(() => { const was = __ed.game.baseView.id; __ed.game.setView('threequarter'); return was; });   // (a view of the player's choosing, not saved: the course takes its own and gives this one back)
await page.waitForTimeout(500); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(400); await page.keyboard.press('Enter');
check(await until(() => __ed.game.sceneName === 'playside', null, 'the side course'), 'Enter on the side course goes in');
if (await ev(() => __ed.game.sceneName) !== 'playside') { console.log('   (scene ' + await ev(() => __ed.game.sceneName) + ': going in by hand)'); await ev(() => __ed.game.go('playside', { place: 'side' })); await page.waitForTimeout(500); }
// every hero in turn, from the one it opens with: the last visit's (section 4's HERO row left Codex), as the yard's way
// in names him (playEnter); N takes the next. (Each switch is waited for: a check made before the key's frame would pass
// on the hero still standing there)
const order = await ev(() => Object.keys(__ed.CHARACTERS)), first = await ev(() => __ed.ED.hero.character);
for (let k = 0; k < order.length; k++) {
  const id = order[(order.indexOf(first) + k) % order.length];
  if (k) { await hold('KeyN', 80); await until(c => __ed.ED.hero.character === c, id, id); }
  await until(() => __ed.PG.onSide.hero.onGround, null, 'standing');
  const z0 = await ev(() => __ed.PG.onSide.hero.z); await page.keyboard.press('Space');
  check(await until(z => __ed.PG.onSide.hero.z > z + 4, z0, id + ' jumping'), `${id} jumps on the side course`);
}
await page.keyboard.press('KeyG'); await page.waitForTimeout(300);
check(await ev(() => __ed.PG.state().version) !== 'game', 'G there brings no game version (a notice says why)');
s = await ev(() => ({ view: __ed.game.baseView.id }));
check(s.view === 'side', `the course is seen from the side (${s.view})`);
// the stick's quick turn twirls here too (the engine's twirlSpin on the course's body: the plan's F5), by the keyboard's
// eight ways gone round; a turn passes down on its way, and he twirls as it comes round
await until(() => { const h = __ed.PG.onSide.hero; return h.onGround && !h.twirling; }, null, 'standing on the course');
{ let down = [];
  for (const keys of [['KeyD'], ['KeyD', 'KeyS'], ['KeyS'], ['KeyS', 'KeyA'], ['KeyA'], ['KeyA', 'KeyW'], ['KeyW'], ['KeyW', 'KeyD'], ['KeyD']]) {
    for (const k of keys) if (!down.includes(k)) await page.keyboard.down(k);
    for (const k of down) if (!keys.includes(k)) await page.keyboard.up(k);
    down = keys; await page.waitForTimeout(45);
  }
  for (const k of down) await page.keyboard.up(k); }
check(await until(() => !!__ed.PG.onSide.hero.twirling, null, 'a twirl on the course'), 'and on the side course a quick turn of the stick twirls too');
await until(() => { const h = __ed.PG.onSide.hero; return !h.twirling && h.onGround; }, null, 'the course\'s twirl ending');
// a station's how-to on each device: by the keys the twirl has its key's line; on a pad, where it has no button, that
// line is left out and no line is shown with a hole in it (a key left out of the middle or the end of a sentence)
const howto = dev => ev(dev => { const I = __ed.game.input, was = I.lastDevice; I.lastDevice = dev; try { return __ed.PG.howto('carry'); } finally { I.lastDevice = was; } }, dev);
let how = await howto('keyboard');
check(how.length === 4 && how.some(l => /\[[^\]\s][^\]]*\] twirls/.test(l)), `by the keys the crates' station has four how-to lines, the twirl's key or button among them (${how.join(' | ')})`);
how = await howto('gamepad');
check(how.length === 3 && how.every(l => !/\{key:|\[\s*\]|(,| or| and)\s*$|\s{2,}/.test(l)) && how.some(l => /stick$/.test(l)), `on a pad three, none with a hole where the twirl has no button (${how.join(' | ')})`);
await shot('5-side'); await page.keyboard.press('Escape'); await menuOpen();
rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.length === 11 && /YARD/.test(rows[2]) && rows.includes('SLOW MOTION') && rows.includes('SKELETON') && rows.includes('BLACK SHAPE'), `the side course's menu has no version row, goes to the yard, and has the slow motion's row (${rows.join(' | ')})`);
for (let i = 0; i < rows.length - 1; i++) { await page.keyboard.press('ArrowDown'); await page.waitForTimeout(40); }
await page.keyboard.press('Enter');
await until(() => __ed.game.sceneName === 'gallery', null, 'the Gallery again');
s = await ev(() => ({ view: __ed.game.baseView.id, seen: __ed.game.view.id }));
check(s.view === 'threequarter' && s.seen === 'threequarter', `the Gallery is seen in the view the page had, not from the side (${s.view}, drawn in ${s.seen})`);
bag = await bagKeys();
check(/\bKeyU\b/.test(bag) && !/KeyI/.test(bag), `and the player's own keys are back after the course too (${bag})`);
await ev(v => __ed.game.setView(v), view0);

// ---- 6. the Clips reel ----
console.log('\n6. the Clips reel');
const clips = await ev(() => { __ed.galOpen('clips'); __ed.galReset(); return __ed.galItems(); });
const set = await ev(() => Object.keys(window.MOCAP.YARD.clips).map(n => 'YARD:' + n));
check(set.length > 30 && clips.join() === set.join() && clips.includes('YARD:Victory'), `every clip of the page's set, in its order, and nothing else (${clips.length})`);
const bad = [], told = problems.length;
for (const k of clips) {
  await ev(k => { __ed.galOpen('clips', k.toLowerCase().replace(/ /g, '-')); __ed.galReset(); }, k);
  if (!await until(n => { const r = __ed.ED.hero.rig, c = r.clips; return c && c.name === n && c.time > 0 && r.mocap && Object.values(r.J).every(p => !Array.isArray(p) || p.every(Number.isFinite)); }, k.slice(5), k + ' on the hero')) bad.push(k);
}
check(!bad.length && problems.length === told, `each of them plays on the hero, every joint a number, and no error${bad.length ? ', but ' + bad.join(', ') : ''}`);
await shot('6-clips');
// a clip lets go of him as its reel is left: a loop does not play on over the pose the next reel shows
await ev(() => { __ed.galOpen('clips', 'yard:idle_foldarms_loop'); __ed.galReset(); });
check(await until(() => __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.is('Idle_FoldArms_Loop'), null, 'a looping clip'), 'YARD:Idle_FoldArms_Loop, a loop, plays on the hero');
await ev(() => { __ed.galOpen('poses'); __ed.galReset(); }); await page.waitForTimeout(300);
s = await ev(() => { const r = __ed.ED.hero.rig; return { reel: __ed.GAL.reels[__ed.GAL.reel], playing: !!(r.clips && r.clips.playing), clip: r.clips && r.clips.name, held: !!r.mocap }; });
check(s.reel === 'poses' && !s.playing && !s.held, `and lets go of him when the Poses reel is taken: no clip plays over its pose (${s.reel}, ${s.playing ? s.clip : 'none playing'})`);

// ---- 7. the addresses ----
console.log('\n7. the addresses');
await open('playground/yard/dan/game');
s = await state(); check(s.char === 'dan' && s.version === 'game' && s.body === 'DanRig', `#playground/yard/dan/game (${s.char}, ${s.version})`);
await open('playground/side'); s = await state(); check(s.scene === 'playside' && s.place === 'side', '#playground/side');
await open('gallery/playground/side', 'gallery'); check(await ev(() => __ed.galItems().join(',') === 'yard,side'), '#gallery/playground/side');
await open('gallery/clips/yard:victory', 'gallery'); check(await until(() => __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.name === 'Victory', null, 'the clip by address'), '#gallery/clips/yard:victory plays it');
await page.goto('about:blank'); await page.goto(url + '?character=codex#gallery/clips/yard:victory');
await page.waitForFunction(() => window.__ed && __ed.ED && __ed.ED.mode === 'gallery' && __ed.ED.hero, null, { timeout: 60000 });
check(await until(() => __ed.ED.hero.character === 'wanderer' && __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.name === 'Victory', null, 'the stand-in'), 'with Codex chosen, the Wanderer stands in for the clips');
await ev(() => { __ed.galOpen('poses'); __ed.galReset(); });
check(await ev(() => __ed.ED.hero.character === 'codex'), 'and Codex is back for the other reels');

}
// ---- 9. from above ----
if (await part('9')) {
console.log('\n9. from above (Top-down)');
await fresh(); await open('playground/yard/wanderer/new');
await ev(() => __ed.chooseView('topdown'));
// watch every frame for what a step could miss: a slam, a second catch of the rope
const watch = () => ev(() => { const W = window.__w = { slam: false, ropes: 0, was: false, on: true }; const m = () => __ed.PG.inYard.mover; (function w() { const M = m(); if (M.trick === 'slam') W.slam = true; if (M.swinging && !W.was) W.ropes++; W.was = !!M.swinging; if (W.on) requestAnimationFrame(w); })(); });
await put(228, 104, 0, Math.PI); await page.waitForTimeout(200); await watch();
await hold('Space', 80);
check(await until(() => __ed.PG.inYard.mover.onRail && __ed.ED.hero.holdK > .99 && __ed.ED.hero.holdZ === 0, null, 'the bars at his scale'), 'on the monkey bars his figure is drawn at their scale, from the ground under him (as the bars are)');
await hold('KeyA', 1200);   // (hand over hand, out over the pond)
await hold('KeyC', 150);
check(await until(() => __ed.PG.inYard.mover.swimming, null, 'into the pond') && !(await ev(() => window.__w.slam)), 'a crouch lets go of the bars: he drops into the pond, and no slam');
await again(); await put(312, 104, 30, -Math.PI / 2, true); await hold('KeyW', 150);   // (falling just short of the ledge, steered at it)
// (the farther of his hands from its point of the lip, up and down the screen, as the page draws him: his place in the world's picture, the shift of it and the joints his figure is drawn with)
await ev(() => { const R = __ed.game.r, r = __ed.PG.inYard.rig, m = __ed.PG.inYard.mover, hud = r._drawHD, actor = R.actor, shadow = R.shadow; let at = null; R.shadow = function (x, y, ...l) { if (Math.hypot(x - m.x, y - m.y) < .5) window.__shade = true; return shadow.call(this, x, y, ...l); }; R.actor = function (x, y, z, f, o) { const q = this.w(x, y, z); return actor.call(this, x, y, z, (g, ox, oy, ...l) => { at = [q[1], oy]; try { return f(g, ox, oy, ...l); } finally { at = null; } }, o); };
  r._drawHD = function (g, ox, oy, v) { if (at && v.id === __ed.game.view.id) { const C = this.contacts; window.__hands = C.length ? Math.max(...C.map(c => Math.abs(at[0] + oy - at[1] + v.p(...this._w(this.J[c.limb]))[1] - R.w(c.x, c.y, c.z)[1]))) : undefined; } return hud.apply(this, arguments); }; window.__unhook = () => { R.actor = actor; R.shadow = shadow; delete r._drawHD; }; });
check(await until(() => __ed.PG.inYard.mover.hanging && __ed.PG.inYard.rig.contacts.length === 2 && __ed.PG.inYard.rig.contacts.every(c => c.z === 52 && c.w === 1), null, 'the ledge from its lip'), 'hanging from a ledge his hands are on its lip (52)');
await page.waitForTimeout(400); await ev(() => { window.__shade = false; }); await page.waitForTimeout(100); const off52 = await ev(() => { window.__unhook(); return [window.__hands, window.__shade]; });
check(off52[0] < 1.5 && !off52[1], `and from above they are drawn on it, with no shadow under him as if he stood (${off52[0] === undefined ? '-' : off52[0].toFixed(1)} px off${off52[1] ? ', a shadow' : ''})`);
await again(); await put(440, 250, 0, -Math.PI / 2);
await page.keyboard.down('KeyW'); await until(() => { const Y = __ed.PG.inYard; return Math.hypot(Y.mover.x - Y.vill.x, Y.mover.y - Y.vill.y) < 23; }, null, 'up to the villager'); await page.keyboard.up('KeyW');
await page.waitForTimeout(150); await hold('KeyE', 60); await page.waitForTimeout(700);
const side = await ev(() => { const Y = __ed.PG.inYard, g = __ed.game.view.screenDirToGround(0, 1), cam = Math.atan2(g[1], g[0]), a = Math.atan2(Y.mover.y - Y.vill.y, Y.mover.x - Y.vill.x); let d = a - cam; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return { talking: !!Y.find && Y.find.what === Y.vill, off: Math.abs(d) }; });
check(side.talking && side.off > .7, `talking, he stands beside the villager, not between him and the camera (${(side.off * 180 / Math.PI).toFixed(0)} degrees off the camera's line)`);
await again(); await watch(); await put(150, 248, 24, Math.PI, true);   // (in the air beside the rope, as a jump off the bank brings him)
check(await until(() => __ed.PG.inYard.mover.swinging, null, 'the rope'), 'in the air beside the rope, he takes it');
await page.waitForTimeout(500); await hold('Space', 60);
await until(() => { const M = __ed.PG.inYard.mover; return M.onGround || M.swimming; }, null, 'down from the rope');
const ropes = await ev(() => { window.__w.on = false; return window.__w.ropes; });
check(ropes === 1, `let go with a hop, he comes down without taking the rope again (${ropes} catch${ropes === 1 ? '' : 'es'})`);

}
// ---- 10. the stations that have an address ----
if (await part('10')) {
console.log('\n10. the stations: each at its address, at its reset point, and its move');
await fresh();   // (a page of its own: the view the section before chose is not this one's)
// A8, the vault: from its reset point north at the knee-high block (its south face is at y 288)
await station('vault');
await keys(['KeyW']);
did = await tapWhen(() => __ed.PG.inYard.mover.y - 288 < 16, 'jump', 'vault');
check(!!did, 'A8: a running jump at a knee-high block vaults it');
check(did && did.said === await word('say.vault'), `and its word rises over him (${did && did.said})`);
check(await until(() => __ed.PG.inYard.mover.y < 225, null, 'him past the fence\'s row'), 'and the key held, he runs on out of it, beside the circuit\'s fence and not into it');
await keys([]); await standing(); s = await body();
check(s.y < 225 && s.z < 1, `and lands him beyond it (${s.at})`);
await station('vault', 'codex');   // (another hero's address stands him there too)
// A7, the hop down: from its reset point south along the terrace (46 high; its south edge is at y 128), at a walk. The
// press has to come within 10 of the edge: the engine steps a frame at most 50 ms long, so he is never past it unseen
await station('terrace');
await keys(['KeyS', 'KeyQ']);
did = await tapWhen(() => __ed.PG.inYard.mover.y > 120, 'jump', 'hopDown');
check(!!did, 'A7: a jump at the terrace\'s edge is a hop down');
check(did && did.said === await word('say.hop_down'), `and its word rises over him (${did && did.said})`);
await keys([]); await standing(); s = await body();
check(s.z < 1 && s.y > 128 && !await hardLanding(), `and he lands on his feet below it, unhurt (${s.at})`);
// A4, the roof: from its reset point east at a walk off the roof's east edge (x 544), over the terrace: he lowers himself
// to hang from the lip, his feet 30 under it, and let go comes down onto the terrace
await station('roof');
await keys(['KeyD', 'KeyQ']);
check(await until(() => !!__ed.PG.inYard.mover.hanging, null, 'hanging from the roof'), 'A4: a walk off the roof\'s edge lowers him to hang from it');
await keys([]);
check(await until(() => { const m = __ed.PG.inYard.mover; return !!m.hanging && Math.abs(m.z - 70) < 1; }, null, 'hung under the lip'), 'his feet 30 under the lip (at 70)');
await page.waitForTimeout(500); await page.keyboard.press('KeyC');   // (once he has swung in under the lip: a press before that is not read)
check(await until(() => { const m = __ed.PG.inYard.mover; return m.onGround && Math.abs(m.z - 46) < 1; }, null, 'the drop to the terrace') && !await hardLanding(), 'C lets go, and he comes down onto the terrace, unhurt');
// A4, the bank: from its reset point into the pond (south), along it (east) and up to the bank (north); a jump press
// there is the climb out
await station('bank');
await keys(['KeyS']); await until(() => { const m = __ed.PG.inYard.mover; return m.swimming && m.y > 46; }, null, 'afloat in the pond');
await keys(['KeyD']); await until(() => __ed.PG.inYard.mover.x > 104, null, 'along the bank');
await keys(['KeyW']); await until(() => { const m = __ed.PG.inYard.mover; return m.swimming && m.y < 38.5; }, null, 'up to the bank');
await page.waitForTimeout(300);
did = await tapWhen(() => true, 'jump', 'climbUp');
check(!!did, 'A4: a swimmer\'s jump press at the low bank is the climb out');
check(did && did.said === await word('say.climbed_out'), `and its word rises over him (${did && did.said})`);
await keys([]); await standing(); s = await body();
check(Math.abs(s.z - 20) < 1 && s.y < 32 && !await ev(() => __ed.PG.inYard.mover.swimming), `and he stands on the bank (${s.at})`);
// E5 (what #397 asks of the playground): the three ways into the water, by how he met it. Off the bank a jump goes in feet first; a sprint, a jump
// and a dive in the air go in clean and glide on; a dive at a run from the sand at the water's level is a belly flop, with its slap; and a walk in is
// none of these. (By the game's own steps, run at once and counted)
const plunges = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, C = n => n * 16 + 8, rel = () => { for (const k of ['up', 'down', 'sprint', 'jump', 'dodge']) I.hold(k, false); }, R = { on: M().plunge === true };
  const go = (start, each, n = 420) => { rel(); PG.spot('bank'); for (let i = 0; i < 24; i++) g.advance(1 / 120); Object.assign(M(), { vx: 0, vy: 0, vz: 0 }, start); for (let i = 0; i < 18; i++) g.advance(1 / 120); const seen = [], said = []; let flop = 0, t0 = -1, t1 = -1, x0 = 0, y0 = 0, far = 0;
    for (let i = 0; i < n; i++) { each(i, M()); g.advance(1 / 120); const m = M(), w = PG.said; if (m.plunging && !seen.includes(m.plunging)) seen.push(m.plunging); if (m.flopped) flop++; if (w && !said.includes(w)) said.push(w); if (m.swimming && t0 < 0) { t0 = i; x0 = m.x; y0 = m.y; } if (t0 >= 0 && t1 < 0 && !m.plunging) { t1 = i; far = Math.hypot(m.x - x0, m.y - y0); } }
    rel(); return { seen: seen.join(), steps: t1 - t0, far, flop, said, swims: !!M().swimming }; };
  g.setView('topdown');
  R.feet = go({ x: C(6.5), y: C(1), z: 20, facing: Math.PI / 2 }, i => { I.hold('down', true); I.hold('jump', i > 2 && i < 12); });
  R.dive = go({ x: C(6.5), y: C(1) - 4, z: 20, facing: Math.PI / 2 }, i => { I.hold('down', true); I.hold('sprint', true); I.hold('jump', i > 4 && i < 12); I.hold('dodge', i > 22 && i < 26); });
  R.flop = go({ x: C(2.5), y: C(16), z: 0, facing: -Math.PI / 2 }, (i, m) => { I.hold('up', true); I.hold('dodge', m.y < C(12) + 8 && m.y > C(12) - 2 && !m.swimming); });
  R.walk = go({ x: C(2.5), y: C(13), z: 0, facing: -Math.PI / 2 }, () => { I.hold('up', true); });
  PG.spot('bank'); for (let i = 0; i < 12; i++) g.advance(1 / 120); return R; });
const WPl = { feet: await word('now.plunge.feet'), dive: await word('now.plunge.dive'), flop: await word('now.plunge.flop') };
check(plunges.on && plunges.feet.seen === 'feet' && plunges.feet.swims && plunges.feet.far < 12 && plunges.feet.said.includes(WPl.feet), `E5: a jump off the bank goes in feet first: under for ${plunges.feet.steps} steps, ${plunges.feet.far.toFixed(0)} units on, and he comes up swimming (${plunges.feet.said.join(', ')})`);
check(plunges.dive.seen === 'dive' && plunges.dive.far > 30 && !plunges.dive.flop && plunges.dive.said.includes(WPl.dive), `a sprint, a jump and a dive in the air go in clean, and he glides on under the surface (${plunges.dive.far.toFixed(0)} units in ${plunges.dive.steps} steps)`);
check(plunges.flop.seen === 'flop' && plunges.flop.flop === 1 && plunges.flop.far < 6 && plunges.flop.said.includes(WPl.flop), `from the sand at the water's level a dive at a run is a belly flop: he stops nearly dead (${plunges.flop.far.toFixed(0)} units), said once (${plunges.flop.said.join(', ')})`);
check(plunges.walk.seen === '' && plunges.walk.swims, 'and a walk in is the swim at once, as it was');
await standing();
// A1, the cliff: from its reset point north at the rock (its south face is at y 112): a jump within reach takes hold of it where
// a wall kick would be, the stick climbs it on his breath, and at the top he pulls himself up
await station('cliff');
await keys(['KeyW']);
await tapWhen(() => __ed.PG.inYard.mover.y < 124, 'jump');
check(await until(() => !!__ed.PG.inYard.mover.wall, null, 'a hold on the cliff'), 'A1: a jump at the cliff takes hold of it');
check(await until(() => { const m = __ed.PG.inYard.mover, h = __ed.ED.hero; if (!(m.wall && m.z > 20 && m.stamina < 70)) return false; window.__hold = [h.holdK, h.holdZ, m.z, m.wall.top]; return true; }, null, 'climbing on his breath'), 'the stick climbs it, and the climb spends his breath');
const hd = await ev(() => window.__hold || null);
check(hd && hd[0] > .9 && Math.abs(hd[1] - Math.min(hd[2] + 30, hd[3])) < 1.5, `from above his figure is drawn down from his hands on the rock (a hold ${hd && Math.round(hd[1])} up, his feet at ${hd && Math.round(hd[2])})`);
check(await until(() => { const m = __ed.PG.inYard.mover, h = __ed.ED.hero; if (m.action && m.action.name === 'climbUp' && __ed.PG.inYard.rig.contacts.some(c => c.z === 100 && c.w === 1)) window.__lip = true; return m.onGround && !m.action && Math.abs(m.z - 100) < 1; }, null, 'the top of the cliff'), 'and at the top he pulls himself up and stands on it');
check(await ev(() => window.__lip === true), 'pulled up from the cliff\'s lip, as from a ledge\'s');
await keys([]);
// out of breath on the rock he lets go of it (his breath is taken here, to spare the wait: a climb spends 36 a second)
await ev(() => { __ed.PG.spot('cliff'); }); await page.waitForTimeout(200); await keys(['KeyW']);
await tapWhen(() => __ed.PG.inYard.mover.y < 124, 'jump');
await until(() => { const m = __ed.PG.inYard.mover; return !!m.wall && m.z > 12; }, null, 'a hold on the cliff again');
await ev(() => { __ed.PG.inYard.mover.stamina = 3; });
check(await until(w => !__ed.PG.inYard.mover.wall && __ed.PG.said === w, await word('say.lost_grip'), 'his grip lost'), 'out of breath on the rock he lets go of it, and the word says so');
await keys([]); await until(() => __ed.PG.inYard.mover.onGround, null, 'down from the rock');
// and away from the cliff a jump at a wall is the yard's wall kick still: at the tower's south face (y 112), a jump at a
// run and a second press in the air at the wall
await ev(() => { __ed.PG.spot('cliff'); Object.assign(__ed.PG.inYard.mover, { x: 28 * 16 + 8, y: 112 + 34 }); });
await page.waitForTimeout(200); await keys(['KeyW']);
await tapWhen(() => { const m = __ed.PG.inYard.mover; return m.onGround && m.y < 142; }, 'jump');
await tapWhen(() => { const m = __ed.PG.inYard.mover; return !m.onGround && m.y < 120; }, 'jump');
check(await until(() => __ed.PG.inYard.mover.trick === 'wallkick', null, 'a wall kick') && !await ev(() => !!__ed.PG.inYard.mover.wall), 'at the tower\'s wall the same two presses are a jump and a wall kick: he climbs at the cliff alone');
await keys([]); await until(() => __ed.PG.inYard.mover.onGround, null, 'landing');
// A2, the glide: from its reset point south over the cliff's top (its south edge is at y 112): a jump off its end, a jump press in the
// air to open the sail, on over the fan (26 round 664, 176) and then the stick let go. The flight is driven and read in
// the page, frame by frame, since the fan is crossed in under a second
await station('glide');
const fl = await ev(UP => new Promise(done => {
  const I = __ed.game.input, t0 = performance.now(), R = { jumped: false, again: false, glided: false, sink: false, up: 0, zIn: null, zOut: 0, words: [], early: false };
  I.hold('down', true);   // (the stick down the screen: south, in the top-down view)
  (function look() {
    const m = __ed.PG.inYard.mover, over = Math.hypot(m.x - 664, m.y - 176) < 26;
    if (!R.jumped && m.y > 104) { I.tap('jump'); R.jumped = true; }
    else if (R.jumped && !R.again && !m.onGround && m.y > 120) { if (!m.gliding) I.tap('jump'); R.again = true; }   // (a first press that came late, in the air, has opened it already)
    const w = __ed.PG.said; if (w && R.words[R.words.length - 1] !== w) { R.words.push(w); if (m.gliding && !over && w === UP) R.early = true; }
    if (m.gliding) {
      R.glided = true; if (Math.abs(m.vz + 26) < 2) R.sink = true;
      if (over) { if (R.zIn === null) R.zIn = m.z; R.zOut = Math.max(R.zOut, m.z); R.up = Math.max(R.up, m.vz); } else if (R.zIn !== null) I.hold('down', false);
    }
    if ((R.glided && m.onGround) || performance.now() - t0 > 20000) { I.hold('down', false); R.x = m.x; R.y = m.y; R.z = m.z; done(R); } else requestAnimationFrame(look);
  })();
}), await word('now.updraft'));
check(fl.glided, 'A2: a jump off the ledge and a jump press in the air opens the glide');
check(fl.sink, 'it sinks slowly (26 a second)');
check(fl.zIn !== null && fl.up > 30 && fl.zOut > fl.zIn + 15, `over the fan he rises (in at ${Math.round(fl.zIn)} up, out at ${Math.round(fl.zOut)}, rising at up to ${Math.round(fl.up)} a second)`);
check(fl.z < 1 && !await hardLanding(), `and he comes down in the field without a fall (${[fl.x, fl.y, fl.z].map(Math.round).join(', ')})`);
check(fl.words.includes(await word('now.gliding')) && fl.words.includes(await word('now.updraft')) && !fl.early, `its words rise, the updraft's over the fan alone (${fl.words.join(', ')})`);
check(await ev(() => __ed.PG.inYard.mover.glide === true), 'where he came down the sail is his to open');
// and the sail is the east field's: at the vault's blocks a jump and a second press in the air open nothing
await ev(() => { __ed.PG.spot('vault'); });
const noSail = await ev(() => new Promise(done => { const I = __ed.game.input, t0 = performance.now(); let st = 0, sail = false;
  (function look() { const m = __ed.PG.inYard.mover; if (st === 0 && m.onGround && performance.now() - t0 > 300) { I.tap('jump'); st = 1; } else if (st === 1 && !m.onGround && m.vz < 60) { I.tap('jump'); st = 2; } else if (st === 2 && m.onGround) st = 3;
    if (m.gliding) sail = true;
    if (st === 3 || performance.now() - t0 > 8000) done(st === 3 && !sail && m.glide === false); else requestAnimationFrame(look); })(); }));
check(noSail, 'at the vault\'s blocks a second press in the air opens no sail');
// A5, the bonk: from its reset point north at the buttress (he meets it at y 37): at a run the roll button dives, off
// the ground, and the wall meets the dive in the air; from a stand the button is the roll it was. And C6, the yard's
// body made with bonk: thrown back he sits down and shakes it off before he stands (bonkSeen: every state of it he
// was in, frame by frame, since a state lasts under half a second)
const bonkSeen = () => ev(() => { const B = window.__bk = { seq: [], on: true }; (function look() { const b = __ed.PG.inYard.mover.bonking; if (b && B.seq[B.seq.length - 1] !== b) B.seq.push(b); if (B.on) requestAnimationFrame(look); })(); });
const bonkOver = what => until(() => window.__bk.seq.length > 0 && !__ed.PG.inYard.mover.bonking, null, what).then(() => ev(() => { window.__bk.on = false; return window.__bk.seq.join(' > '); }));
await station('bonk'); await bonkSeen();
await keys(['KeyW']);
await tapWhen(() => { const m = __ed.PG.inYard.mover; return m.y < 37 + 22 && Math.hypot(m.vx, m.vy) > 75; }, 'dodge');   // (22 from the wall: the dive flies 36, so the wall meets it near its top, a frame or two late or not)
check(await until(w => __ed.PG.said === w, await word('say.bonk'), 'a bonk'), 'A5: at a run the roll button dives, and the wall meets the dive in the air: a bonk');
await keys([]);
let bk = await bonkOver('the dive\'s bonk over'); await standing();
check(bk === 'back > sit > shake' && await ev(() => { const m = __ed.PG.inYard.mover; return m.y > 40 && m.z < 1 && !m.hanging; }), `thrown back from the wall he sits down hard, shakes it off and stands (${bk})`);
check(!!await tapWhen(() => true, 'dodge', 'roll'), 'and from a stand the roll button rolls, as it did');
await standing();
// C6, a wall met flat out: from the same reset point a full sprint north throws him back the same way; a run only leans
await station('bonk'); await bonkSeen();
await keys(['KeyW', 'ShiftLeft']);
bk = await bonkOver('the sprint\'s bonk over'); await keys([]); await standing();
check(bk === 'back > sit > shake', `C6: a full sprint into the wall throws him back, sits him down and has him shake it off (${bk})`);
await station('bonk'); await bonkSeen();
await keys(['KeyW']);
await until(() => __ed.PG.inYard.mover.y < 38, null, 'at the wall at a run'); await page.waitForTimeout(500);
check(await ev(() => { window.__bk.on = false; const m = __ed.PG.inYard.mover; return window.__bk.seq.length === 0 && !m.bonking && m.onGround; }), 'a run into it only leans on it, as before');
await keys([]);
// and the catch wins over the bonk: a long jump (at a sprint, crouch, then jump) at the lower wall beside it (52 high,
// west of the buttress) takes its lip
await station('bonk');
await ev(() => { const m = __ed.PG.inYard.mover; m.x = 696; m.y = 150; m.vx = m.vy = 0; m.facing = -Math.PI / 2; }); await page.waitForTimeout(250);
const lj = await ev(() => new Promise(done => { const I = __ed.game.input, t0 = performance.now(), R = { hung: false, bonk: false, trick: null }; let st = 0; I.hold('up', true); I.hold('sprint', true);
  (function look() { const m = __ed.PG.inYard.mover;
    if (st === 0 && m.y < 100) { I.tap('crouch'); st = 1; } else if (st === 1 && m.y < 90) { I.tap('jump'); st = 2; }
    if (m.trick) R.trick = m.trick; if (m.bonking) R.bonk = true; if (m.hanging) R.hung = true;
    if (R.hung || R.bonk || performance.now() - t0 > 8000) { I.hold('up', false); I.hold('sprint', false); done(R); } else requestAnimationFrame(look); })(); }));
check(lj.hung && !lj.bonk, `a long jump at the lower wall beside it catches its lip, and no bonk (${lj.trick || 'no trick'}${lj.bonk ? ', a bonk' : ''})`);
await page.waitForTimeout(500); await page.keyboard.press('KeyC');   // (a crouch lets go of the lip, once he has swung in under it: a press before that is not read)
check(await until(() => { const m = __ed.PG.inYard.mover; return !m.hanging && m.onGround; }, null, 'down from the lip'), 'and a crouch lets go of it');
// C3, the air (the yard's body is made with airSteer): from further south along the same run, a jump out of a full
// sprint keeps the sprint's speed in the air (without the switch it flew 56 units and landed at a run's 85 a second),
// and with the stick let go as he leaves the ground he sails on (it stopped him in mid-air: 31 units, landed still)
const sprintJump = letGo => ev(letGo => new Promise(done => { const I = __ed.game.input, t0 = performance.now(), m = __ed.PG.inYard.mover; let st = 0, x0 = 0, y0 = 0;
  Object.assign(m, { x: 712, y: 300, z: 0, vx: 0, vy: 0, facing: -Math.PI / 2 }); I.hold('up', true); I.hold('sprint', true);
  const end = r => { for (const a of ['up', 'sprint', 'jump']) I.hold(a, false); done(r); };
  (function look() { const m = __ed.PG.inYard.mover;
    if (st === 0 && m.y < 230 && m.onGround) { I.hold('jump', true); st = 1; x0 = m.x; y0 = m.y; }
    else if (st === 1 && !m.onGround) { st = 2; if (letGo) { I.hold('up', false); I.hold('sprint', false); } }
    else if (st === 2 && m.onGround) return end({ len: Math.hypot(m.x - x0, m.y - y0), sp: Math.hypot(m.vx, m.vy) });
    if (performance.now() - t0 > 8000) end(null); else requestAnimationFrame(look); })(); }), letGo);
await station('bonk'); await page.waitForTimeout(200);
let sj = await sprintJump(false); await standing();
check(sj && sj.len > 68 && sj.sp > 110, `C3: a jump out of a full sprint keeps its speed in the air: it flies a sprint's length and lands at a sprint (${sj ? sj.len.toFixed(0) + ' units, landed at ' + sj.sp.toFixed(0) + ' a second' : 'never landed'})`);
await station('bonk'); await page.waitForTimeout(200);
sj = await sprintJump(true); await standing();
check(sj && sj.len > 55 && sj.sp > 60, `and with the stick let go in the air he sails on (${sj ? sj.len.toFixed(0) + ' units, landed at ' + sj.sp.toFixed(0) + ' a second' : 'never landed'})`);
// A6, the long grass (its patch is y 176 to 240): from its reset point north, crouched: he crawls up to it, sneaks
// through it on his feet, and crawls on out of its far side
await station('grass');
await page.keyboard.press('KeyC'); await keys(['KeyW']);
check(await until(() => { const m = __ed.PG.inYard.mover; return m.y > 241 && m.crawling && m.crawl; }, null, 'a crawl'), 'outside the long grass a crouch crawls');
check(await until(w => { const m = __ed.PG.inYard.mover; return m.y < 236 && m.y > 180 && m.crouch && !m.crawl && !m.crawling && Math.hypot(m.vx, m.vy) > 28 && __ed.PG.said === w; }, await word('now.sneaking'), 'a sneak'),
  'A6: in the long grass the crouch sneaks, on his feet and faster than a crawl');
check(await until(() => { const m = __ed.PG.inYard.mover; return m.y < 172 && m.crawling && m.crawl; }, null, 'a crawl again'), 'and out of its far side he crawls again');
await keys([]); await page.keyboard.press('KeyC');

// C2, the drop garden (the yard's body is made with landBySpeed): tops of 12, 24, 48, 68 and 80 against the north wall of
// the east strip. A run south off each, and the landing the yard keeps (PG.inYard.landing: how hard, 0 to 1.5, and
// whether he rolled out of it or it hurt): the three lower ones bend his knees ever deeper, off the fourth he rolls
// out of it (and with the stick pulled back in the air a hand goes down), off the highest he lands hard; and the tops
// are stairs, from the east end
await station('drops');
const runOff = (c, h, back) => ev(([c, h, back]) => new Promise(done => { const I = __ed.game.input, t0 = performance.now(); let left = false;
  Object.assign(__ed.PG.inYard.mover, { x: (c + 1) * 16, y: 24, z: h, vx: 0, vy: 0, vz: 0, facing: Math.PI / 2 });
  const end = r => { I.hold('down', false); I.hold('up', false); done(r); };
  setTimeout(() => { I.hold('down', true);
    (function look() { const m = __ed.PG.inYard.mover;
      if (!m.onGround && !left) { left = true; if (back) { I.hold('down', false); I.hold('up', true); } }
      if (left && m.onGround && m.z < 1) return end(__ed.PG.inYard.landing);
      if (performance.now() - t0 > 8000) return end(null); requestAnimationFrame(look); })(); }, 300); }), [c, h, !!back]);
const landed = async (c, h, back) => { const l = await runOff(c, h, back); await standing(); await page.waitForTimeout(250); return l || { land: -1, roll: false, hurt: false }; };
const d12 = await landed(54, 12), d24 = await landed(52, 24), d48 = await landed(50, 48);
check(d12.land > .05 && d12.land < d24.land && d24.land < d48.land && d48.land < 1 && ![d12, d24, d48].some(l => l.roll || l.hurt), `C2: a run off each of the three lower tops bends his knees ever deeper, on one curve, and he runs on (${[d12, d24, d48].map(l => l.land.toFixed(2)).join(', ')} of 1)`);
const d68 = await landed(48, 68), d68b = await landed(48, 68, true);
check(d68.roll && !d68.hurt && d68b.land >= 1 && !d68b.roll && !d68b.hurt, `off the fourth, 68, he rolls out of it at a run; with the stick pulled back in the air a hand goes to the ground (${d68b.land.toFixed(2)})`);
const d80 = await landed(46, 80);
check(d80.hurt && d80.land > d68b.land && !d80.roll, `and off the highest he lands hard, with no roll (${d80.land.toFixed(2)})`);
// C4's rule (#380: the yard's body is made with walkOff): he says when his feet have left the ground with no jump
// (mover.offEdge), all the way down, and never on a jump's way down. There is nothing to see of it until its pose
const edge = jump => ev(jump => new Promise(done => { const I = __ed.game.input, t0 = performance.now(); let left = false, said = 0, air = 0, pressed = false;
  Object.assign(__ed.PG.inYard.mover, { x: 53 * 16, y: 24, z: 24, vx: 0, vy: 0, vz: 0, facing: Math.PI / 2 });
  const end = r => { I.hold('down', false); I.hold('jump', false); done(r); };
  setTimeout(() => { I.hold('down', true);
    (function look() { const m = __ed.PG.inYard.mover;
      if (jump && !pressed && m.onGround && m.y > 40) { pressed = true; I.hold('jump', true); setTimeout(() => I.hold('jump', false), 150); }
      if (!m.onGround) { left = true; air++; if (m.offEdge) said++; }
      if (left && m.onGround && m.z < 1) return end({ air, said, pressed });
      if (performance.now() - t0 > 8000) return end(null); requestAnimationFrame(look); })(); }, 300); }), !!jump);
const e1 = await edge(false); await standing(); await page.waitForTimeout(250);
const e2 = await edge(true); await standing(); await page.waitForTimeout(250);
check(!!e1 && e1.air > 3 && e1.said === e1.air && !!e2 && e2.pressed && e2.air > 3 && e2.said === 0, `C4: off a top at a run he says he has gone off an edge with no jump, all the way down, and never on a jump's way down (${e1 && e1.said} of ${e1 && e1.air} looks in the air; ${e2 && e2.said} of ${e2 && e2.air})`);
await ev(() => { __ed.PG.spot('drops'); }); await page.waitForTimeout(300);
const up = await ev(() => new Promise(done => { const I = __ed.game.input, t0 = performance.now(), seen = []; let jt = 0;
  Object.assign(__ed.PG.inYard.mover, { x: 56 * 16 + 8, y: 40, z: 0, vx: 0, vy: 0, facing: Math.PI }); I.hold('left', true); I.hold('walk', true);   // (at a walk: at a run he is off each top so fast, up from his climb, that he leaps over the next)
  const end = r => { I.hold('left', false); I.hold('walk', false); I.hold('jump', false); done(r); };
  (function look() { const m = __ed.PG.inYard.mover, now = performance.now();
    if (m.onGround && !m.action && [12, 24, 48, 68, 80].includes(Math.round(m.z)) && seen[seen.length - 1] !== Math.round(m.z)) seen.push(Math.round(m.z));
    if (m.onGround && m.hitWall && now > jt) { I.hold('jump', true); jt = now + 600; setTimeout(() => I.hold('jump', false), 450); }
    if (m.onGround && Math.round(m.z) === 80) return end(seen); if (now - t0 > 15000) return end(seen); requestAnimationFrame(look); })(); }));
check(up[up.length - 1] === 80 && up.includes(48) && up.includes(68), `and the tops are stairs: from the east end a jump at each face takes him up to the highest (${up.join(' > ')})`);
await ev(() => { __ed.PG.spot('drops'); }); await page.waitForTimeout(200); await shot('10-drops');

// D1, the hills (#382: the yard's map has cells that slope): a long hill three cells wide, up two cells to a level top
// (32) and down its far side; south of it a gentle ramp four cells long and a steep one beside it, one cell long, to
// one top. A walk, a run and a sprint over the hill keep his feet on the ground all the way (no look finds him in
// the air: no hop at its top or its foot), the rig's state saying the grade (1 up, -1 down); the two ramps end on the
// same top at their own grades; a jump at the hill lands on its slope where it comes down; a roll goes along the
// ground; from the side the hill's flank stops him like a wall, and at its low end he steps over it
await station('hills');
const over = (keys, x0, x1, y) => ev(([keys, x0, x1, y]) => new Promise(done => { const I = __ed.game.input, t0 = performance.now(), grades = new Set(); let air = 0, top = 0;
  Object.assign(__ed.PG.inYard.mover, { x: x0, y, z: 0, vx: 0, vy: 0, vz: 0, facing: x1 > x0 ? 0 : Math.PI });
  const end = r => { for (const k of keys) I.hold(k, false); done(r); };
  setTimeout(() => { for (const k of keys) I.hold(k, true);
    (function look() { const m = __ed.PG.inYard.mover, st = m.rigState();
      if (!m.onGround) air++; top = Math.max(top, m.z); if (st.grade !== undefined) grades.add(Math.round(st.grade * 100) / 100);
      if (x1 > x0 ? m.x >= x1 : m.x <= x1) return end({ air, top, z: m.z, grades: [...grades] });
      if (performance.now() - t0 > 12000) return end(null); requestAnimationFrame(look); })(); }, 300); }), [keys, x0, x1, y]);
const crossed = async (keys, x0, x1, y) => { const r = await over(keys, x0, x1, y); await standing(); await page.waitForTimeout(200); return r || { air: -1, top: -1, z: -1, grades: [] }; };
const hillOk = r => r.air === 0 && Math.abs(r.top - 32) < .6 && r.z < .6 && r.grades.includes(1) && r.grades.includes(-1);
const hw = await crossed(['right', 'walk'], cm(46), cm(56), cm(12)), hr = await crossed(['right'], cm(46), cm(56), cm(12)), hs = await crossed(['right', 'sprint'], cm(40), cm(56), cm(12)), hb = await crossed(['left'], cm(56), cm(46), cm(12));
check(hillOk(hw) && hillOk(hr) && hillOk(hs) && hillOk(hb), `D1: a walk, a run and a sprint east over the hill, and a run back west, go up to its top and down its far side with his feet on the ground all the way, the grade 1 up and -1 down (in the air on ${[hw, hr, hs, hb].map(r => r.air).join(', ')} looks; tops ${[hw, hr, hs, hb].map(r => r.top.toFixed(1)).join(', ')})`);
const rg = await crossed(['right'], cm(46), cm(52.5), cm(16.5)), rs = await crossed(['right'], cm(46), cm(52.5), cm(18.5));
check(rg.air === 0 && rs.air === 0 && Math.abs(rg.z - 32) < .6 && Math.abs(rs.z - 32) < .6 && rg.grades.join() === '0.5' && rs.grades.join() === '2', `the gentle ramp and the steep one beside it end on one top, each at its own grade (${rg.grades.join(' ')} and ${rs.grades.join(' ')}; at ${rg.z.toFixed(1)} and ${rs.z.toFixed(1)})`);
const onto = await ev(x0 => new Promise(done => { const I = __ed.game.input, Y = __ed.PG.inYard, t0 = performance.now(); let left = false;
  Object.assign(Y.mover, { x: x0, y: 200, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }); I.hold('right', true);
  const end = r => { I.hold('right', false); I.hold('jump', false); done(r); };
  setTimeout(() => { I.hold('jump', true); setTimeout(() => I.hold('jump', false), 300);
    (function look() { const m = __ed.PG.inYard.mover;
      if (!m.onGround) left = true; else if (left) return end({ x: m.x, z: m.z, g: Y.map.heightAt(m.x, m.y) });
      if (performance.now() - t0 > 6000) return end(null); requestAnimationFrame(look); })(); }, 250); }), cm(46));
await standing();
check(!!onto && onto.z > 4 && onto.z < 31 && Math.abs(onto.z - onto.g) < 3, `a jump at the hill lands on its slope where it comes down, not at its foot and not on its top (at ${onto ? onto.z.toFixed(1) : 'none'} high, the ground there ${onto ? onto.g.toFixed(1) : 'none'})`);
const rolled = await ev(x0 => new Promise(done => { const I = __ed.game.input, Y = __ed.PG.inYard, t0 = performance.now(); let n = 0, off = 0, up = 0;
  Object.assign(Y.mover, { x: x0, y: 200, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }); I.hold('right', true);
  const end = r => { I.hold('right', false); done(r); };
  setTimeout(() => { I.hold('dodge', true); setTimeout(() => I.hold('dodge', false), 80);
    (function look() { const m = __ed.PG.inYard.mover, a = m.action && m.action.name;
      if (a === 'roll') { n++; off = Math.max(off, Math.abs(m.z - Y.map.heightAt(m.x, m.y))); up = Math.max(up, m.z); } else if (n) return end({ n, off, up });
      if (performance.now() - t0 > 6000) return end({ n, off, up }); requestAnimationFrame(look); })(); }, 120); }), cm(46.5));
await standing();
check(rolled.n > 5 && rolled.off < 1.5 && rolled.up > 6, `a roll up the hill goes along the ground (${rolled.n} looks of it, never more than ${rolled.off.toFixed(1)} off the slope, up to ${rolled.up.toFixed(1)})`);
const flank = async x => { await ev(([x, y]) => { Object.assign(__ed.PG.inYard.mover, { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: -Math.PI / 2 }); }, [x, cm(15)]); await page.waitForTimeout(250); await hold('KeyW', 1100); await page.waitForTimeout(250); return ev(() => { const m = __ed.PG.inYard.mover; return { y: m.y, z: m.z, hang: !!m.hanging }; }); };
const fHigh = await flank(cm(49)), fLow = await flank(cm(48) - 6);
check(fHigh.y > 224 && fHigh.y < 236 && fHigh.z < 1 && !fHigh.hang && fLow.y < 215, `from the side the hill's flank stops him like a wall where it is over his step, and at the hill's low end he steps onto it and over (stopped at y ${fHigh.y.toFixed(0)}; past it to y ${fLow.y.toFixed(0)})`);
const across = await ev(() => new Promise(done => { const I = __ed.game.input, Y = __ed.PG.inYard, t0 = performance.now(); let n = 0, bal = 0;
  Object.assign(Y.mover, { x: 792, y: 221, z: Y.map.heightAt(792, 221), vx: 0, vy: 0, vz: 0, facing: -Math.PI / 2 }); I.hold('up', true);
  (function look() { const m = __ed.PG.inYard.mover; if (m.onGround && Math.hypot(m.vx, m.vy) > 20) { n++; if (m.balancing || m.teetering) bal++; }
    if (m.y < 184 || performance.now() - t0 > 4000) { I.hold('up', false); return done({ n, bal }); } requestAnimationFrame(look); })(); }));
await standing();
check(across.n > 5 && across.bal === 0, `across the hill's slope he walks as on any ground: his arms do not go out as on a beam (${across.bal} of ${across.n} looks)`);
// B2 (#383: rig.snap is a station's reset): put back at the station out of a sprint, his figure is in the pose of a stand
// there at once, nothing left of the sprint (without the snap its feet are some nine units out a step later)
const pose = () => ev(() => { const J = __ed.PG.inYard.rig.J, o = {}; for (const k in J) if (Array.isArray(J[k]) && J[k].length >= 3) o[k] = J[k].slice(0, 3); return o; });
await ev(() => { __ed.PG.spot('hills'); }); await page.waitForTimeout(1500); const rest = await pose();
await keys(['KeyD', 'ShiftLeft']); await page.waitForTimeout(700); await keys([]);   // (let go a moment before: still at a sprint's speed, and nothing held to start him off again from the reset)
const snapped = await ev(() => new Promise(done => { const m = __ed.PG.inYard.mover, sp = Math.hypot(m.vx, m.vy); __ed.PG.spot('hills'); requestAnimationFrame(() => { const J = __ed.PG.inYard.rig.J, o = { sp: [sp, 0, 0] }; for (const k in J) if (Array.isArray(J[k]) && J[k].length >= 3) o[k] = J[k].slice(0, 3); done(o); }); }));
const wasFast = snapped.sp[0]; delete snapped.sp;
const far = Math.max(...Object.keys(rest).map(k => snapped[k] ? Math.hypot(...rest[k].map((n, i) => n - snapped[k][i])) : 99));
check(wasFast > 60 && far < 1.5, `B2: put back at a station out of a sprint, his figure stands there at once, nothing left of the sprint (at ${Math.round(wasFast)} a second as he was put back; its joints within ${far.toFixed(2)} of the resting pose a frame later)`);
await ev(() => { __ed.PG.spot('hills'); }); await page.waitForTimeout(300); await shot('10-hills-top');
await ev(() => { __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-hills');
// D3, the slide (#385: past the steepest grade he stands on, the yard's body sits down and slides): in the field east of
// the strip a top of 96 against the north wall and a hill down from it southward, three cells each falling 32, nine
// cells wide; the west five have flat ground to slide out on, the east four a lip three cells from the foot. Walked
// onto, he sits and slides, ever faster, and on the flat slides on to a stop and stands; the stick held, he is up
// running; the stick steers him and, pulled back, slows him but never stops him on the hill; a jump leaves the slide
// with its speed; run at from below, the hill sends him back; off the lip he is thrown up and out; the stone step
// west of the top is the way up, in two climbs. (D1's hills are walked as they were: the checks above ran with the
// slide switched on)
await station('slide');
const s1 = await slid({ keys: ['down', 'walk'] }); await standing();
check(!!s1.first && s1.first.y > 44 && s1.first.y < 62 && s1.seat && s1.sit && s1.top > 120 && s1.foot > 100, `D3: walked onto the hill he sits down and slides, faster all the way down (it began at y ${s1.first ? s1.first.y.toFixed(0) : 'never'}, the hill's head is at 48; ${Math.round(s1.top)} a second at its fastest, ${Math.round(s1.foot || 0)} at the foot; the rig's state says the seat: ${s1.seat})`);
check(s1.end.y > 130 && s1.end.y < 256 && !s1.end.sliding && s1.end.ground && !s1.end.sit && s1.end.sp < 2, `on the flat he slides on, slows to a stop and stands, within its ten cells (stopped at y ${s1.end.y.toFixed(0)}, the foot is at 96; standing: ${!s1.end.sit})`);
const s2 = await slid({ keys: ['down'], keep: true, ms: 4000 }); await keys([]); await standing();
check(s2.up !== null && s2.up > 50, `the stick held, he comes up out of the slide running, at the speed he has (${s2.up === null ? 'never up' : Math.round(s2.up) + ' a second as he got up'})`);
const s3 = await slid({ keys: ['down'], then: ['right'], steer: 30, ms: 2500 }); await keys([]); await standing();
check(s3.xs !== null && s3.xs > 6, `the stick steers the slide (${s3.xs === null ? 'no slide' : s3.xs.toFixed(1) + ' to the east thirty looks after he sat'})`);
const s4 = await slid({ keys: ['down'], then: ['up'], ms: 4000 }); await keys([]); await standing();
check(s4.hill > 10 && s4.slow > 15 && s4.foot !== null && s4.foot < s2.foot - 8, `pulled back, he is slower down the hill and never stops on it (${Math.round(s4.foot || 0)} a second at the foot against ${Math.round(s2.foot || 0)} with the stick left alone; never slower than ${Math.round(s4.slow)} on the hill, ${s4.hill} looks of it)`);
const s5 = await slid({ keys: ['down'], jump: 14, ms: 6000 }); await standing();
check(s5.air > 4 && s5.after !== null && s5.after > s5.before * .85 && s5.before > 40 && s5.end.hp === 3, `a jump leaves the slide with the speed it had (${Math.round(s5.before)} a second on his seat, ${s5.after === null ? 'no jump' : Math.round(s5.after)} in the air; ${s5.air} looks in the air; unhurt: ${s5.end.hp === 3})`);
const s6 = await ev(([x, y]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, t0 = performance.now(); let high = 0, sl = 0;
  Object.assign(PG.inYard.mover, { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: -Math.PI / 2 });
  setTimeout(() => { I.hold('up', true); (function look() { const m = PG.inYard.mover; high = Math.max(high, m.z); if (m.sliding) sl++;
    if (performance.now() - t0 > 3000) { I.hold('up', false); return done({ high, sl, z: m.z, y: m.y }); } requestAnimationFrame(look); })(); }, 300); }), [cm(62), cm(8)]);
await page.waitForTimeout(600); await standing();
check(s6.high > 1 && s6.high < 30 && s6.sl > 3 && s6.z < 30, `run at the hill from below, he gets a little way up it and slides back: he never climbs it (${s6.high.toFixed(1)} at his highest of its 96; ${s6.sl} looks sliding)`);
// the way up: a jump at the stone step west of the top climbs onto it (48), and a jump from it at the top climbs that
const climbed = await ev(([x, y]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, t0 = performance.now(); let ph = 0, t1 = 0, z1 = -1, again = false;
  Object.assign(PG.inYard.mover, { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: -Math.PI / 2 });
  const tap = () => { I.hold('jump', true); setTimeout(() => I.hold('jump', false), 60); }, end = r => { I.hold('up', false); I.hold('right', false); done(r); };
  setTimeout(() => { I.hold('up', true); setTimeout(tap, 300);
    (function look() { const m = PG.inYard.mover, now = performance.now();
      if (ph === 0 && m.onGround && !m.action && Math.abs(m.z - 48) < 1) { ph = 1; z1 = m.z; t1 = now; I.hold('up', false); I.hold('right', true); setTimeout(tap, 280); }
      else if (ph === 1 && m.onGround && !m.action && Math.abs(m.z - 96) < 1) return end({ z1, z2: m.z, x: m.x });
      else if (ph === 1 && !again && now - t1 > 1500 && m.onGround && !m.action) { again = true; tap(); }   // (a second press, had the first come before the wall)
      if (now - t0 > 9000) return end({ z1, z2: m.z, x: m.x }); requestAnimationFrame(look); })(); }, 300); }), [cm(58.5), cm(4)]);
await standing();
check(Math.abs(climbed.z1 - 48) < 1 && Math.abs(climbed.z2 - 96) < 1 && climbed.x > 60 * 16, `the way up: a jump at the stone step west of the top climbs onto it, and a jump from it at the top climbs that (onto ${climbed.z1.toFixed(0)}, then ${climbed.z2.toFixed(0)})`);
await ev(() => { __ed.PG.spot('slide'); }); await page.waitForTimeout(300); await shot('10-slide-top');
await ev(() => { __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-slide');
// a picture of the slide itself, time stopped on it (the playground's own stop), in the views side by side
await ev(() => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, t0 = performance.now(); __ed.game.setView('topdown'); PG.spot('slide'); PG.tool('views'); I.hold('down', true);
  (function look() { const m = PG.inYard.mover; if ((m.sliding && m.z < 70) || performance.now() - t0 > 5000) { I.hold('down', false); if (!PG.tools.held) PG.tool('step'); return done(); } requestAnimationFrame(look); })(); }));
await page.waitForTimeout(250); await shot('10-slide-sheet');
await ev(() => { __ed.PG.tool('slow'); __ed.PG.tool('views'); }); await page.waitForTimeout(1800); await standing();
// the lip
await station('lip');
const s7 = await slid({ spot: 'lip', keys: ['down'], lip: true, ms: 7000 }); await standing();
check(!!s7.first && s7.air > 8 && s7.peak > 17 && s7.peakY > 160 && !!s7.land && s7.land.y > 168 && s7.land.z < 1 && s7.end.hp === 3, `the lip: sliding off its end he is thrown up and out, and lands past it unhurt (${s7.air} looks in the air, ${s7.peak.toFixed(1)} at his highest, over its 16, at y ${s7.peakY.toFixed(0)}; its end is at y 160; down at y ${s7.land ? s7.land.y.toFixed(0) : 'never'})`);
await ev(() => { __ed.PG.spot('lip'); __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-lip');
}
// ---- 10d. slippery ground, the yard's blocks, rope and rides, and a grip that slips (the plan's D4, A9, D5, E3) ----
if (await part('10d')) {
// D4, slippery ground (#387: the yard's map says its ground's grip and the yard's body minds it): east of the slide a
// rink of ice twelve cells by twelve (grip .15) with a post in its middle, a strip of mud along its south side (.6), a
// patch of oil in the open (.05), and an icy slope down onto the rink, gentle (a half) and still a slide. On the ice
// he is slow to get going and long in stopping; at a walk a hard turn keeps his feet, at a run it slips and he
// recovers, at a sprint it puts him down and he gets up; mud is slower to start in and no turn puts him down; on
// the oil a turn at a run does; on the icy slope he sits and slides, across the rink and off it
await station('rink');
const RX = 77 * 16, RY = 13 * 16;
// going(x, y): from a stand at (x, y) he runs east; the game's seconds to 60 a second, then, let go, how far he goes
const going = (x, y) => ev(([x, y]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, G = __ed.game, t0 = performance.now(); let g0 = 0, t60 = null, x1 = null;
  Object.assign(PG.inYard.mover, { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, slip: 0 });
  setTimeout(() => { I.hold('right', true); g0 = G.time;
    (function look() { const m = PG.inYard.mover, sp = Math.hypot(m.vx, m.vy);
      if (t60 === null) { if (sp > 60) { t60 = G.time - g0; x1 = m.x; I.hold('right', false); } }
      else if (sp < 2) return done({ t60, stop: m.x - x1 });
      if (performance.now() - t0 > 9000) { I.hold('right', false); return done({ t60: t60 === null ? 99 : t60, stop: x1 === null ? -1 : m.x - x1 }); } requestAnimationFrame(look); })(); }, 300); }), [x, y]);
const onGrass = await going(cm(58), cm(18)), onIce = await going(cm(71.5), cm(15)), onMud = await going(cm(72), cm(21));
check(onIce.t60 > onGrass.t60 * 3 && onIce.stop > onGrass.stop * 3 && onGrass.stop >= 0, `D4: on the ice he is slow to get going and slides to a stop (${onIce.t60.toFixed(2)} s to 60 a second against ${onGrass.t60.toFixed(2)} on grass; let go, ${onIce.stop.toFixed(0)} on to a stand against ${onGrass.stop.toFixed(0)})`);
check(onMud.t60 > onGrass.t60 * 1.3 && onMud.t60 < onIce.t60 * .6, `mud is slower to get going in, and nothing like ice (${onMud.t60.toFixed(2)} s to 60 a second)`);
// turned(spot, keys, x): from a station's reset point he goes east with keys held, and at x turns hard north; looked at
// for two and a half of the game's seconds, the keys let go once he is down
const turned = (spot, held, x) => ev(([spot, held, x]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, G = __ed.game, t0 = performance.now(); let ph = 0, g1 = 0;
  const R = { at: 0, slip: 0, down: 0, sat: false, up: false, wide: 0, x1: 0 };
  PG.spot(spot); const off = () => { for (const k of held) I.hold(k, false); I.hold('right', false); I.hold('up', false); };
  setTimeout(() => { for (const k of held) I.hold(k, true); I.hold('right', true);
    (function look() { const m = PG.inYard.mover, sp = Math.hypot(m.vx, m.vy), st = m.rigState();
      if (ph === 0 && m.x >= x) { ph = 1; g1 = G.time; R.at = sp; R.x1 = m.x; I.hold('right', false); I.hold('up', true); }
      else if (ph === 1) { R.slip = Math.max(R.slip, m.slip || 0); R.wide = Math.max(R.wide, m.x - R.x1);
        if (m.slipped > 0) { R.down++; R.sat = R.sat || (!!st.sit && st.slip === 1); off(); } else if (R.down && m.onGround && !st.sit) R.up = true;
        if (G.time - g1 > 2.5 || (R.down && R.up)) { off(); return done(R); } }
      if (performance.now() - t0 > 12000) { off(); return done(R); } requestAnimationFrame(look); })(); }, 350); }), [spot, held, x]);
const tw = await turned('rink', ['walk'], RX - 16); await standing(); const tr = await turned('rink', [], RX - 16); await standing(); const ts = await turned('rink', ['sprint'], RX - 16); await standing();
check(tw.slip < .1 && tw.down === 0, `at a walk a hard turn on the ice keeps his feet (his slip never over ${tw.slip.toFixed(2)})`);
check(tr.slip > .3 && tr.down === 0 && tr.wide > tw.wide + 8, `at a run the same turn swings wide and he recovers (at ${Math.round(tr.at)} a second; his slip up to ${tr.slip.toFixed(2)} of 1, never down; ${tr.wide.toFixed(0)} on past the turn against ${tw.wide.toFixed(0)} at a walk)`);
check(ts.at > 100 && ts.down > 3 && ts.sat && ts.up, `at a sprint it puts him down: he slides on sitting and gets up after a moment (at ${Math.round(ts.at)} a second; down for ${ts.down} looks, the rig's state saying sit and slip 1: ${ts.sat}; up again: ${ts.up})`);
await ev(() => { __ed.PG.spot('rink'); }); await page.waitForTimeout(300); await shot('10-ice-top');
await ev(() => { __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-ice');
await station('mud');
const tm = await ev(([x0, y, x]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, G = __ed.game, t0 = performance.now(); let ph = 0, g1 = 0; const R = { at: 0, slip: 0, down: 0 };
  Object.assign(PG.inYard.mover, { x: x0, y, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, slip: 0 }); const off = () => { for (const k of ['sprint', 'right', 'up']) I.hold(k, false); };
  setTimeout(() => { I.hold('sprint', true); I.hold('right', true);
    (function look() { const m = PG.inYard.mover;
      if (ph === 0 && m.x >= x) { ph = 1; g1 = G.time; R.at = Math.hypot(m.vx, m.vy); I.hold('right', false); I.hold('up', true); }
      else if (ph === 1) { R.slip = Math.max(R.slip, m.slip || 0); if (m.slipped > 0) R.down++; if (G.time - g1 > .8) { off(); return done(R); } }
      if (performance.now() - t0 > 9000) { off(); return done(R); } requestAnimationFrame(look); })(); }, 300); }), [cm(71.5), cm(21), cm(79)]);   // (along the strip, from its west end: a run at it from the west would cross the oil)
await standing();
check(tm.at > 80 && tm.down === 0 && tm.slip < .5, `in the mud a hard turn at a sprint does not put him down (at ${Math.round(tm.at)} a second; his slip up to ${tm.slip.toFixed(2)})`);
await station('oil');
const ow = await turned('oil', ['walk'], cm(65.5)); await standing(); const orun = await turned('oil', [], cm(65.5)); await standing();
check(ow.down === 0 && orun.down > 3 && orun.up, `on the oil a walk keeps his feet and a turn at a run is enough to put him down (at ${Math.round(orun.at)} a second: down for ${orun.down} looks, up again: ${orun.up}; at a walk never)`);
await ev(() => { __ed.PG.spot('oil'); __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-oil');
await station('icehill');
const ih = await slid({ spot: 'icehill', keys: ['down', 'walk'], ms: 11000 }); await standing();
check(!!ih.first && ih.first.y > 44 && ih.first.y < 62 && ih.seat && ih.top > 100 && ih.end.y > 304 && !ih.end.sliding && !ih.end.sit && ih.end.sp < 2, `the icy slope is gentle (a half) and still he sits and slides: down it, across the rink and off its far side, to a stand (it began at y ${ih.first ? ih.first.y.toFixed(0) : 'never'}; ${Math.round(ih.top)} a second at its fastest; at rest at y ${ih.end.y.toFixed(0)}, the rink ends at 304)`);
const iu = await ev(([x, y]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, t0 = performance.now(); let high = 0;
  Object.assign(PG.inYard.mover, { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: -Math.PI / 2, slip: 0 });
  setTimeout(() => { I.hold('up', true); (function look() { const m = PG.inYard.mover; high = Math.max(high, m.z);
    if (performance.now() - t0 > 3000) { I.hold('up', false); return done({ high }); } requestAnimationFrame(look); })(); }, 300); }), [cm(73), cm(8)]);
await page.waitForTimeout(800); await standing();
check(iu.high < 12, `and from the rink he does not walk up it (${iu.high.toFixed(1)} at his highest of its 32)`);
await ev(() => { __ed.PG.spot('icehill'); __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-icehill');
// A9, the yard's stations: what the engine's bodies had and no station showed. A gap between two tops that a jump of
// his own does not cross and the engine's help does (gapAssist); the climb down at an edge, the climb up played
// backwards (section 17b); a sentry to take down from behind and from a top over him (the paired takedown); stone
// blocks that go a whole tile at a push (shove: { grid }); and the rope swing's rope reeled in and paid out
await station('gap');
const leapt = help => ev(help => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, t0 = performance.now(); let left = false, leap = false;
  PG.spot('gap'); PG.inYard.mover.gapAssist = help;
  const end = r => { I.hold('down', false); I.hold('walk', false); I.hold('jump', false); done(r); };
  setTimeout(() => { I.hold('down', true); I.hold('walk', true);
    (function look() { const m = PG.inYard.mover;
      if (!left && m.y > 313) { left = true; I.hold('jump', true); setTimeout(() => I.hold('jump', false), 80); }
      else if (left) { if (m._leap) leap = true; if (m.onGround && m.y > 322) return end({ y: m.y, z: m.z, leap }); }
      if (performance.now() - t0 > 7000) return end({ y: m.y, z: m.z, leap }); requestAnimationFrame(look); })(); }, 300); }), help);
const g1 = await leapt(true); await standing(); const g0 = await leapt(false); await standing();
check(g1.leap && Math.abs(g1.z - 32) < 1 && g1.y > 368 && g0.z < 1 && g0.y < 368, `A9, the gap: a jump at its edge at a walk is aimed for the far side and lands on it (at y ${g1.y.toFixed(0)}, ${g1.z.toFixed(0)} high; the far side begins at 368); without the engine's help the same jump comes down in the gap (at y ${g0.y.toFixed(0)}, on the floor)`);
await ev(() => { __ed.PG.spot('gap'); __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-gap');
await station('climbdown');
const noPrompt = await ev(() => __ed.PG.prompt);
await keys(['KeyS']); did = await tapWhen(() => __ed.PG.prompt === 'climb_down', 'interact', 'climbUp'); await keys([]);
const hung = await ev(() => new Promise(done => { const t0 = performance.now(); let hang = false, n = 0; (function look() { const m = __ed.PG.inYard.mover; if (m.action) { n++; if (m.rigState().hang) hang = true; } else if (n) return done({ hang, n, y: m.y, z: m.z, f: m.facing }); if (performance.now() - t0 > 4000) return done({ hang, n, y: m.y, z: m.z, f: m.facing }); requestAnimationFrame(look); })(); }));
check(noPrompt === null && did && did.said === await word('say.climb_down') && hung.hang && hung.z < 1 && hung.y > 416 && Math.abs(hung.f + Math.PI / 2) < .1, `the climb down: at the island's edge the use button's prompt is the way down, and he turns his back to the drop, lowers himself to hang and lets go to its foot (no prompt a step back from the edge: ${noPrompt === null}; "${did ? did.said : 'no climb'}"; hanging on the way: ${hung.hang}; at y ${hung.y.toFixed(0)}, ${hung.z.toFixed(0)} high, the wall before him)`);
await station('takedown');
await keys(['KeyW']); did = await tapWhen(() => __ed.PG.prompt === 'takedown', 'interact', 'takedown'); await keys([]);
await ev(() => new Promise(done => { const t0 = performance.now(); (function look() { const A = __ed.PG.inYard.mover.action; if ((A && A.beat === 'drop') || performance.now() - t0 > 3000) { __ed.PG.tool('step'); return done(); } requestAnimationFrame(look); })(); }));
await ev(() => { __ed.game.setView('iso'); }); await page.waitForTimeout(700); await shot('10-takedown'); await ev(() => { __ed.game.setView('topdown'); __ed.PG.tool('slow'); });   // (the picture from the side: from over their heads one figure hides the other)
await standing();
const lying = await ev(() => { const Y = __ed.PG.inYard, S = Y.sentry; return { lie: S.lie, d: Math.hypot(Y.mover.x - S.x, Y.mover.y - S.y), prompt: __ed.PG.prompt }; });
const upAgain = await until(() => { const S = __ed.PG.inYard.sentry; return !(S.lie > 0) && !S.up; }, null, 'the sentry on his feet again');
check(did && did.said === await word('say.takedown') && lying.lie > 0 && lying.d < 12 && lying.prompt !== 'takedown' && upAgain, `the takedown: come up behind the sentry, the use button takes him down, and he lies there a moment and gets up again ("${did ? did.said : 'no takedown'}"; the hero ${lying.d.toFixed(0)} behind where he lay; on his feet again: ${upAgain})`);
const front = await ev(() => new Promise(done => { const Y = __ed.PG.inYard; Object.assign(Y.mover, { x: Y.sentry.x, y: Y.sentry.y - 18, z: 0, vx: 0, vy: 0, vz: 0, facing: Math.PI / 2 }); setTimeout(() => done(__ed.PG.prompt), 400); }));
await ev(() => { const Y = __ed.PG.inYard; Object.assign(Y.mover, { x: 54 * 16 - 7, y: Y.sentry.y, z: 32, vx: 0, vy: 0, vz: 0, facing: 0, onGround: true }); });
did = await tapWhen(() => __ed.PG.prompt === 'takedown', 'interact', 'takedown');
const aerial = await ev(() => new Promise(done => { const t0 = performance.now(); let leap = false, n = 0; (function look() { const Y = __ed.PG.inYard, m = Y.mover; if (m.action) { n++; if (m.action.beat === 'leap') leap = true; } else if (n) return done({ leap, z: m.z, hp: Y.hp.n, lie: Y.sentry.lie }); if (performance.now() - t0 > 4000) return done({ leap, z: m.z, hp: Y.hp.n, lie: Y.sentry.lie }); requestAnimationFrame(look); })(); }));
check(front !== 'takedown' && !!did && aerial.leap && aerial.z < 1 && aerial.hp === 3 && aerial.lie > 0, `from in front of him there is no takedown; from the top beside his post it is a leap down onto him (in front: ${front === null ? 'no prompt' : front}; a leap: ${aerial.leap}; down on the ground unhurt: ${aerial.z < 1 && aerial.hp === 3})`);
await until(() => { const S = __ed.PG.inYard.sentry; return !(S.lie > 0) && !S.up; }, null, 'the sentry on his feet a second time');
await station('blocks');
const pushed = await ev(() => new Promise(done => { const Y = __ed.PG.inYard, I = __ed.game.input, B = Y.blocks[0], x0 = B.px, t0 = performance.now(); let let0 = false;
  I.hold('right', true);
  (function look() { if (!let0 && B.px - x0 > .5) { let0 = true; I.hold('right', false); setTimeout(() => done({ one: B.px - x0 }), 1200); return; } if (performance.now() - t0 > 6000) { I.hold('right', false); return done({ one: B.px - x0 }); } requestAnimationFrame(look); })(); }));
await standing();
const tiles = await ev(() => new Promise(done => { const Y = __ed.PG.inYard, I = __ed.game.input, B = Y.blocks[0], x0 = B.px; I.hold('right', true); setTimeout(() => { I.hold('right', false); setTimeout(() => done({ went: B.px - x0, x: B.px, grid: JSON.stringify(Y.mover.shove) }), 900); }, 3500); }));
check(Math.abs(pushed.one - 16) < 1e-6 && tiles.went >= 16 && Math.abs(tiles.went / 16 - Math.round(tiles.went / 16)) < 1e-6 && tiles.x <= 50 * 16 + 8 + 1e-6, `the stone blocks go a whole tile at a push: let go as it begins to move, it finishes its tile (${pushed.one.toFixed(2)}); pushed on, it goes tile by tile to the court's curb and no further (${tiles.went.toFixed(0)} more, to x ${tiles.x.toFixed(0)}; the curb is past 808)`);
await ev(() => { __ed.PG.spot('blocks'); __ed.game.setView('iso'); }); await page.waitForTimeout(300); await shot('10-blocks');
await station('rope_swing');
// (a jump held, from anywhere on the shore's last tile and a half: a tapped one from its last half tile caught the rope at the
// end of its reach, and in GitHub's browser, a frame late, went into the pond instead)
await keys(['KeyD']); await until(() => __ed.PG.inYard.mover.x > 76, null, 'a step toward the rope'); await keys(['KeyD', 'Space']); const onRope = await until(() => __ed.PG.inYard.mover.swinging, null, 'the rope from its shore'); await keys([]);
const L0 = await ev(() => { const S = __ed.PG.inYard.mover.swinging; return S ? S.L : -1; });
await keys(['ShiftLeft']); await page.waitForTimeout(1600); const L1 = await ev(() => { const S = __ed.PG.inYard.mover.swinging; return S ? S.L : -1; }); await keys([]); await page.waitForTimeout(500);
const L2 = await ev(() => { const S = __ed.PG.inYard.mover.swinging; return S ? S.L : -1; });
await keys(['KeyF']); await page.waitForTimeout(2200); const L3 = await ev(() => { const Y = __ed.PG.inYard, S = Y.mover.swinging; return S ? { L: S.L, z: Y.mover.z, swim: !!Y.mover.swimming } : { L: -1, z: Y.mover.z, swim: !!Y.mover.swimming }; }); await keys([]);
check(onRope && L0 > 45 && Math.abs(L1 - 40) < .5 && Math.abs(L2 - L1) < .5 && Math.abs(L3.L - 100) < .5 && L3.z > 2 && !L3.swim, `the rope: from its shore a jump takes it, the sprint button reels it in and the pull button pays it out (${L0.toFixed(0)} long as he took it; ${L1.toFixed(0)} reeled in, and it stays ${L2.toFixed(0)} with neither held; ${L3.L.toFixed(0)} paid out, his feet ${L3.z.toFixed(0)} over the water)`);
await shot('10-rope'); await hold('Space', 60); await until(() => { const M = __ed.PG.inYard.mover; return M.onGround || M.swimming; }, null, 'down from the rope');
// D5, what he feels of a floor he rides (#389: the yard's body has brace on; the lift and the raft are its station as
// they stand): on the lift, through one of its rounds, he is braced as it starts and stops, the rig's state saying brace
// by the floor and no way to it (the push is up and down); on the raft, which swings to and fro as gently as a sine, the
// push is next to nothing; on the ground none. (He is set on each by hand, and a body set on a floor that is already
// moving feels that as a jolt, as it should: up to all of 1, gone in under half a second. So each is read from its
// first second of riding on: what is measured is the floor's own motion)
const braced = (what, ms) => ev(([what, ms]) => new Promise(done => { const Y = __ed.PG.inYard, S = Y[what], t0 = performance.now(); let most = 0, on = 0, st = null, rode = 0;
  Object.assign(Y.mover, { x: S.px, y: S.py, z: S.top + 2, vx: 0, vy: 0, vz: 0 });
  (function look() { const m = __ed.PG.inYard.mover, now = performance.now(); if (m.riding === S) { rode = rode || now; if (now - rode > 1000) { on++; if (m.bracing > most) { most = m.bracing; const q = m.rigState(); st = { brace: q.brace, by: q.braceBy, dir: q.braceDir === undefined ? null : q.braceDir }; } } }
    if (now - t0 > ms) return done({ most, on, st }); requestAnimationFrame(look); })(); }), [what, ms]);
await again(); const bl = await braced('lift', 9600), br = await braced('raft', 7000);
const b0 = await ev(() => new Promise(done => { const Y = __ed.PG.inYard; Object.assign(Y.mover, { x: 264, y: 296, z: 0, vx: 0, vy: 0, vz: 0 }); setTimeout(() => done(__ed.PG.inYard.mover.bracing), 900); }));
check(bl.on > 60 && bl.most > .2 && !!bl.st && bl.st.by === 'floor' && bl.st.dir === null && br.on > 60 && br.most < .15 && b0 < .02, `D5: on the lift he is braced as it starts and stops, by the floor, with no way to the push (up to ${bl.most.toFixed(2)} of 1; the rig's state: ${bl.st ? JSON.stringify(bl.st) : 'none'}); on the raft, which swings gently, next to nothing (${br.most.toFixed(2)}); on the ground none (${b0.toFixed(3)})`);
// E3, a grip that slips before it fails (#392: the yard's body and the side course's have gripSlip and kickOff on): the
// hang wall in the field, a weight swinging along the face he hangs from. In the middle of the wall it passes him every
// 2.2 s: its first hit takes a hand off and he holds, its second, inside the three seconds a grip needs to rest, takes
// him off. At an end of its swing it comes once in 4.4 s and he holds every time, by one hand and then the other. And
// from a hang, the stick away from the wall and a jump kick off it, the body saying so
await station('grip');
await keys(['KeyS', 'Space']); const upWall = await until(() => { const m = __ed.PG.inYard.mover; return m.onGround && m.z > 40; }, null, 'onto the hang wall'); await keys([]); await page.waitForTimeout(300);
const hangNow = async () => { await keys(['AltLeft', 'KeyS']); const ok = await until(() => !!__ed.PG.inYard.mover.hanging, null, 'a hang from the wall'); await keys([]); await ev(() => { __ed.PG.inYard.weight.hits = 0; }); return ok; };
const hitN = (n, ms) => ev(([n, ms]) => new Promise(done => { const Y = __ed.PG.inYard, t0 = performance.now(), hands = []; (function look() { const m = Y.mover, h = Y.weight.hits; if (h > hands.length) hands.push(m.slipHand || 0); if (h >= n || performance.now() - t0 > ms) return done({ hits: h, hands, hanging: !!m.hanging }); requestAnimationFrame(look); })(); }), [n, ms]);
const hung1 = await hangNow(), h1 = await hitN(1, 6000); await ev(() => { __ed.PG.tool('step'); __ed.game.setView('iso'); }); await page.waitForTimeout(700); await shot('10-grip');
const oneHand = await ev(() => __ed.PG.said) === await word('now.one_hand'); await ev(() => { __ed.game.setView('topdown'); __ed.PG.tool('slow'); }); const h2 = await hitN(2, 6000);
check(upWall && hung1 && h1.hits === 1 && h1.hanging && h1.hands[0] !== 0 && oneHand && h2.hits === 2 && !h2.hanging, `E3, the hang wall: a jump climbs it and a slow step off its far edge hangs him there; in the middle of the wall the weight's first hit takes a hand off and he holds, and its second takes him off (after the first: hanging ${h1.hanging}, hand ${h1.hands[0]}, the word ONE HAND OFF: ${oneHand}; after the second: hanging ${h2.hanging})`);
await standing(); await put(1002, 280, 48, Math.PI / 2); await page.waitForTimeout(300);
const hung2 = await hangNow(), h3 = await hitN(3, 13000);
check(hung2 && h3.hits === 3 && h3.hanging && h3.hands[0] * h3.hands[1] === -1 && h3.hands[1] * h3.hands[2] === -1, `at the end of its swing it comes once a round, and he holds through three hits, by one hand and then the other (hands ${h3.hands.join(', ')}; still hanging: ${h3.hanging})`);
await page.waitForTimeout(700); await keys(['KeyS', 'Space']); const kicked = await until(w => __ed.PG.said === w && !__ed.PG.inYard.mover.hanging, await word('say.kick_off'), 'a kick off the hang'); await keys([]);
check(kicked, 'hanging, the stick away from the wall and a jump kick off it, and the body says so');
await standing();
}
// ---- 10g. the ladders, the measured wall, the kerb and the wire, the coals, the log, the drill, the beams, the pond's depth, the lantern (the plan's E4, G1, G5, G7, G8, D6, E8, F10, H2) ----
if (await part('10g')) {
// E4 (what #394 asks of the playground): two ladders facing each other, 56 apart, each up the inner face of a tower 64 high. He walks into one and
// climbs, goes over its top and walks on; walks back out over its head and climbs down; slides with sprint; leaps off backwards and catches the
// one across; a sprint off a top runs off it; a crouch lets go. (By the game's own steps, run at once and counted: a busy machine's frames change nothing of it)
await station('ladders');
const ladder = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = PG.inYard, M = () => PG.inYard.mover, L = M().ladders, R = { said: [] }, rel = () => { for (const k of ['left', 'right', 'sprint', 'jump', 'crouch']) I.hold(k, false); };   // (M(): a station's reset makes his body anew)
  const run = (n, stop) => { for (let i = 0; i < n; i++) { g.advance(1 / 120); const w = PG.said; if (w && !R.said.includes(w)) R.said.push(w); if (stop && stop(M(), i)) return i; } return stop ? -1 : n; };
  g.setView('topdown'); R.gap = Math.hypot(L[1].x - L[0].x, L[1].y - L[0].y); R.n = L.length; R.x1 = L[1].x;   // (the third is the circuit's, up the terrace; the fourth the cottage's, under its trapdoor: B8)
  I.hold('left', true); R.on = run(200, m => !!m.onLadder); R.faces = Math.abs(Math.cos(M().facing) + 1) < .1; R.top = run(400, m => !m.onLadder && m.onGround && m.z > 60); const x0 = M().x; run(40); R.walked = x0 - M().x; rel(); run(30);
  I.hold('right', true); R.back = run(300, m => !!m.onLadder); R.backZ = M().z; R.foot = run(400, m => !m.onLadder && m.onGround && m.z < 1); rel(); run(30); R.hp = Y.hp.n;
  I.hold('left', true); run(300, m => !!m.onLadder && m.z > 40); rel(); I.hold('right', true); R.down = run(400, m => !m.onLadder); rel(); run(30);
  I.hold('left', true); run(300, m => !!m.onLadder && m.z > 40); rel(); I.hold('right', true); I.hold('sprint', true); R.slide = run(400, m => !m.onLadder); rel(); run(40);
  PG.spot('ladders'); run(30); I.hold('left', true); run(300, m => !!m.onLadder && m.z > 36); rel(); run(4); R.from = M().z; I.hold('jump', true); run(3); I.hold('jump', false); R.peak = 0; R.caught = run(240, m => { R.peak = Math.max(R.peak, m.z); return m.onLadder === L[1]; }); R.caughtZ = M().z;
  I.hold('right', true); R.top2 = run(400, m => !m.onLadder && m.onGround && m.z > 60); rel(); run(30); R.top2x = M().x;
  Object.assign(M(), { x: L[1].x + 20, y: L[1].y, vx: 0, vy: 0 }); run(20); I.hold('left', true); I.hold('sprint', true); R.took = false; R.off = run(300, m => { if (m.onLadder) R.took = true; return m.onGround && m.z < 1; }); rel(); run(120);
  PG.spot('ladders'); run(30); I.hold('left', true); run(300, m => !!m.onLadder && m.z > 30); rel(); I.hold('crouch', true); run(3); I.hold('crouch', false); run(2); R.let = !M().onLadder; run(120); rel(); PG.spot('ladders'); run(10); return R; });
const WL = { on: await word('now.on_ladder'), slide: await word('now.ladder_slide'), kick: await word('say.kick_off') };
check(ladder.n === 5 && Math.abs(ladder.gap - 56) < .01 && ladder.on >= 0 && ladder.faces && ladder.top > 0 && ladder.walked > 8 && ladder.said.includes(WL.on), `E4, the ladders: walking into one he takes hold of it, facing it (${ladder.on} steps from the station's reset point), climbs, goes over its top and walks on (${ladder.top} steps more to the top, ${ladder.walked.toFixed(0)} units on), and its word rises (${ladder.said.join(', ')})`);
check(ladder.back >= 0 && ladder.backZ > 30 && ladder.foot > 0 && ladder.hp === 3, `back out over its head he turns and steps down onto it (from the top, ${ladder.backZ.toFixed(0)} up), and climbs down to its foot, unhurt (${ladder.foot} steps)`);
check(ladder.slide > 0 && ladder.slide < ladder.down * .6 && ladder.said.includes(WL.slide), `with sprint held on the way down he slides, his word with it: from 40 up, ${ladder.slide} steps where the climb down took ${ladder.down}`);
check(ladder.caught > 0 && ladder.caughtZ > 20 && ladder.said.includes(WL.kick), `a jump on the ladder leaps off backwards and he catches the ladder across the way (from ${ladder.from.toFixed(0)} up: its top at ${ladder.peak.toFixed(0)}, caught at ${ladder.caughtZ.toFixed(0)} after ${ladder.caught} steps), the body saying KICK OFF`);
check(ladder.top2 > 0 && ladder.top2x > ladder.x1 && ladder.off > 0 && !ladder.took && ladder.let, `he climbs that one over its top too; a sprint off a top runs off it and takes no ladder; and a crouch on a ladder lets go`);
await ev(() => { const g = __ed.game, I = g.input, M = () => __ed.PG.inYard.mover; __ed.PG.spot('ladders'); g.setView('topdown'); I.hold('left', true); for (let i = 0; i < 400 && !(M().onLadder && M().z > 28); i++) g.advance(1 / 120); I.hold('left', false); __ed.PG.tool('step'); g.setView('iso'); });
await page.waitForTimeout(700); await shot('10-ladders');
await ev(() => { const g = __ed.game, I = g.input; __ed.PG.tool('slow'); for (let i = 0; i < 4; i++) g.advance(1 / 120); I.hold('jump', true); for (let i = 0; i < 3; i++) g.advance(1 / 120); I.hold('jump', false); for (let i = 0; i < 24; i++) g.advance(1 / 120); __ed.PG.tool('step'); });
await page.waitForTimeout(700); await shot('10-ladders-leap');
await ev(() => { __ed.game.setView('topdown'); __ed.PG.tool('slow'); __ed.PG.spot('ladders'); }); await page.waitForTimeout(600); await standing();   // (time runs again; back at the foot: the leap would leave him on the ladder across)
// the measured wall (the bigger playground's first tool): five heights side by side in the south field, a rule on each face. At the yard's
// body's numbers each is what one way up is for: he walks up 3; a jump at a run lands on 16; at 40 the jump catches the top and he pulls up with
// no hang; at 68 he hangs by his hands and then climbs; 84 no jump reaches. (By the game's own steps, as the ladders')
await station('measure');
const wall = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, map = PG.inYard.map, rel = () => { for (const k of ['up', 'sprint', 'jump']) I.hold(k, false); }, R = { rows: map.h, parts: [] };
  const spot = PG.spots.measure, row = Math.round((spot[1] - 8) / 16) - 3, face = (row + 1) * 16; g.setView('topdown');
  const go = (x, y, jump, n) => { rel(); PG.spot('measure'); for (let i = 0; i < 24; i++) g.advance(1 / 120); Object.assign(M(), { x, y, vx: 0, vy: 0, facing: -Math.PI / 2 }); for (let i = 0; i < 12; i++) g.advance(1 / 120); const h = map.heightAt(x, face - 8), seen = [];
    for (let i = 0; i < n; i++) { I.hold('up', true); I.hold('jump', !!jump && M().y < face + 34 && M().y > face + 8 && i < 90); g.advance(1 / 120); const m = M(); for (const w of [m.action && m.action.name, m.hanging && 'hang']) if (w && !seen.includes(w)) seen.push(w); if (m.onGround && Math.abs(m.z - h) < .5 && m.y < face) { rel(); return { h, up: i, seen }; } } rel(); return { h, up: -1, seen }; };
  for (let c = 0; c < map.w; c += 2) { const x = (c + 1) * 16, h = map.heightAt(x, face - 8); if (h > 0 && h < 100 && map.heightAt(x, face + 8) === 0 && map.heightAt(x, face - 24) === 0) R.parts.push({ h, walk: go(x, face + 30, false, 240).up, jump: go(x, face + 59, true, 420) }); }
  PG.spot('measure'); for (let i = 0; i < 12; i++) g.advance(1 / 120); g.setView('threequarter'); return R; });
const WP = Object.fromEntries(wall.parts.map(p => [p.h, p]));
check(wall.rows === 125 && wall.parts.map(p => p.h).join(' ') === '3 16 40 68 84', `the measured wall stands in the south field (the yard is ${wall.rows} rows now), five heights side by side: ${wall.parts.map(p => p.h).join(', ')}`);
check(WP[3] && WP[3].walk >= 0 && WP[16].walk < 0, `he walks up the 3 (${WP[3] && WP[3].walk} steps), and not up the 16`);
check(WP[16] && WP[16].jump.up >= 0 && !WP[16].jump.seen.length, `a jump at a run lands on the 16, with no hold of it (${WP[16] && WP[16].jump.up} steps)`);
check(WP[40] && WP[40].jump.up >= 0 && WP[40].jump.seen.includes('climbUp') && !WP[40].jump.seen.includes('hang'), `at the 40 the jump catches its top and he pulls up, with no hang (${WP[40] && WP[40].jump.seen.join(', ')})`);
check(WP[68] && WP[68].jump.up >= 0 && WP[68].jump.seen.includes('hang') && WP[68].jump.seen.includes('climbUp'), `at the 68 he catches it by his hands, hangs, and climbs (${WP[68] && WP[68].jump.seen.join(', ')})`);
check(WP[84] && WP[84].jump.up < 0 && WP[84].walk < 0, 'and the 84 is out of reach');
await page.waitForTimeout(500); await shot('10-measure'); await ev(() => { __ed.game.setView('topdown'); }); await standing();
// G1's two stations, the kerb and the wire (what #401 asks of the playground; the yard's new body is made with stumble: the engine's
// section 19d). A sprint at the kerb trips him up onto it and he is sprinting again by its far end; a run stops at it. The wire past it
// trips him at a run, from either side, and twangs; a walk steps over it and a held jump clears it. And off the drop garden's third top
// at a run the landing is a stumble, off its second it is not. (By the game's own steps, as the measured wall's)
await station('kerb'); await station('wire');
const kerb = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, K = PG.kerb, rel = () => { for (const k of ['right', 'left', 'down', 'sprint', 'walk', 'jump']) I.hold(k, false); }, R = {};
  g.setView('topdown');
  // go(o): from a station's reset point (or put at o.x, o.y, o.z), a key held n steps or until he is past o.until: what began a stumble and where, how many steps it lasted,
  // his lowest speed in it, the steps the wire twanged, the step he first stood on the kerb, the words risen over him, and where and how fast he ended
  const go = o => { rel(); PG.spot(o.spot || 'kerb'); for (let i = 0; i < 24; i++) g.advance(1 / 120); if (o.x) Object.assign(M(), { x: o.x, y: o.y || M().y, z: o.z || 0, vx: 0, vy: 0, vz: 0, facing: o.f || 0 }); for (let i = 0; i < 12; i++) g.advance(1 / 120);
    const r = { by: null, at: 0, st: 0, low: 999, twang: 0, top: -1, said: [] }; I.hold(o.dir || 'right', true); if (o.sprint) I.hold('sprint', true); if (o.walk) I.hold('walk', true);
    for (let i = 0; i < o.n && !(o.until && M().x > o.until); i++) { if (o.jump) I.hold('jump', Math.abs(K.wire.x - M().x) < 30); g.advance(1 / 120); const m = M(); if (m.stumbled && !r.by) { r.by = m.stumbled; r.at = m.x; } if (m.stumbling > 0) { r.st++; r.low = Math.min(r.low, Math.hypot(m.vx, m.vy)); }
      if (PG.kerb.wire.t > 0) r.twang++; if (r.top < 0 && m.onGround && Math.abs(m.z - K.h) < .5) r.top = i; if (PG.said && !r.said.includes(PG.said)) r.said.push(PG.said); }
    r.x = M().x; r.y = M().y; r.sp = Math.hypot(M().vx, M().vy); rel(); return r; };
  R.k = K; R.on = M().stumble === true;
  R.sprint = go({ sprint: true, n: 400, until: K.x1 - 6 }); R.run = go({ n: 300 });
  R.wireRun = go({ spot: 'wire', n: 260 }); R.wireWalk = go({ spot: 'wire', walk: true, n: 400, until: K.wire.x + 24 }); R.wireJump = go({ spot: 'wire', jump: true, n: 200 }); R.wireWest = go({ spot: 'wire', x: K.wire.x + 70, dir: 'left', f: Math.PI, n: 160 });
  R.drop48 = go({ spot: 'drops', x: 51 * 16, y: 24, z: 48, f: Math.PI / 2, dir: 'down', n: 300 }); R.drop24 = go({ spot: 'drops', x: 53 * 16, y: 24, z: 24, f: Math.PI / 2, dir: 'down', n: 300 });
  // for the picture: over the wire at a run, time stopped a tenth of a second after it trips him
  rel(); PG.spot('wire'); for (let i = 0; i < 24; i++) g.advance(1 / 120); I.hold('right', true); let t = -1; for (let i = 0; i < 240 && t < 12; i++) { g.advance(1 / 120); if (M().stumbling > 0) t++; } rel(); R.shot = t >= 12; if (R.shot) PG.tool('step');
  return R; });
const WK = { curb: await word('now.stumble.curb'), landing: await word('now.stumble.landing'), trip: await word('now.stumble.trip') };
check(kerb.on && kerb.k.h === 6 && kerb.sprint.by === 'curb' && kerb.sprint.top >= 0 && kerb.sprint.st >= 50 && kerb.sprint.low < 75 && kerb.sprint.sp > 110 && kerb.sprint.said.includes(WK.curb), `G1: a sprint at the kerb trips him up onto it (${WK.curb}); his speed dips to ${kerb.sprint.low.toFixed(0)} and he is sprinting again by its far end (${kerb.sprint.sp.toFixed(0)} units a second)`);
check(!kerb.run.by && kerb.run.top < 0 && kerb.run.x < kerb.k.x0 && kerb.run.x > kerb.k.x0 - 8 && kerb.run.sp < 5, `at a run the kerb stops him, as it did (at ${kerb.run.x.toFixed(0)}, the kerb's face at ${kerb.k.x0})`);
check(kerb.wireRun.by === 'trip' && Math.abs(kerb.wireRun.at - kerb.k.wire.x) < 4 && kerb.wireRun.st >= 50 && kerb.wireRun.twang > 30 && kerb.wireRun.x > kerb.k.wire.x + 60 && kerb.wireRun.said.includes(WK.trip), `the wire trips him at a run, the way he goes, and twangs (${WK.trip}; he stumbles on ${(kerb.wireRun.x - kerb.k.wire.x).toFixed(0)} units past it)`);
check(!kerb.wireWalk.by && kerb.wireWalk.x > kerb.k.wire.x + 20 && !kerb.wireJump.by && kerb.wireJump.x > kerb.k.wire.x + 20 && !kerb.wireWalk.twang && !kerb.wireJump.twang, 'a walk steps over the wire, and a held jump clears it');
check(kerb.wireWest.by === 'trip' && kerb.wireWest.x < kerb.k.wire.x, 'and it trips him from its far side as well');
check(kerb.drop48.by === 'landing' && kerb.drop48.st >= 50 && kerb.drop48.said.includes(WK.landing) && !kerb.drop24.by, `off the drop garden's third top at a run he lands and stumbles on (${WK.landing}); off its second he runs on`);
check(kerb.shot && await ev(() => __ed.PG.tools.held), 'a tenth of a second after the wire trips him, time stopped: the picture is of the straight, the kerb behind him and the wire twanging');
await page.waitForTimeout(400); await shot('10-kerb-wire'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the wire\'s picture');
await ev(() => { __ed.PG.spot('kerb'); __ed.game.setView('topdown'); }); await standing();
// G5's station, the coals, the brazier and the pool (what #403 asks of the playground; the yard's new body is made with hotGround: the engine's
// section 19e). On the coals a foot snaps up and he hops, each landing the next hop on the other foot, at a run and at a walk; set down on them he
// cannot stand; a jump pressed there is a whole jump, clear of them. A touch of the brazier sets him on fire: he runs and cannot stop, and the
// pool puts him out; left to himself he runs on the way he faces until it burns out. (By the game's own steps)
await station('coals');
const hot = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, C = PG.coals, B = C.brazier, rel = () => { for (const k of ['right', 'left', 'up', 'down', 'sprint', 'walk', 'jump']) I.hold(k, false); };
  const inBed = m => m.x > C.bed.x0 && m.x < C.bed.x1 && m.y > C.bed.y0 && m.y < C.bed.y1, put = o => { rel(); PG.spot('coals'); for (let i = 0; i < 24; i++) g.advance(1 / 120); if (o) Object.assign(M(), { z: 0, vx: 0, vy: 0, vz: 0 }, o); for (let i = 0; i < 12; i++) g.advance(1 / 120); };
  const R = { c: C, on: M().hotGround === true, floor: PG.inYard.map.floorAt(C.bed.x0 + 8, C.bed.y0 + 8), water: PG.inYard.map.floorAt(C.pool.x0 + 8, C.pool.y0 + 8) }; g.setView('topdown');
  // across the bed from its reset point: the hops the coals cost, the foot snatched up each time, the steps his feet were on them, how high he went, the words risen over him
  const cross = o => { put(); const s0 = PG.coals.stings, r = { hops: 0, feet: [], stood: 0, peak: 0, said: [] }; I.hold('right', true); if (o.walk) I.hold('walk', true); let foot = 0, jumped = false;
    for (let i = 0; i < o.n && M().x < C.bed.x1 + 12; i++) { if (o.jump) { const m0 = M(), over = m0.x > C.bed.x0 + 4; I.hold('jump', (over && !jumped) || (jumped && !m0.onGround && m0.vz > 0)); if (over && m0.onGround) jumped = true; }
      g.advance(1 / 120); const m = M(); if (m.stung) r.hops++; if (m.hotFoot && m.hotFoot !== foot) { foot = m.hotFoot; r.feet.push(foot); } if (inBed(m)) { if (m.onGround) r.stood++; r.peak = Math.max(r.peak, m.z); } if (PG.said && !r.said.includes(PG.said)) r.said.push(PG.said); }
    rel(); return Object.assign(r, { x: M().x, stings: PG.coals.stings - s0, foot: M().hotFoot || 0, burning: !!M().burning }); };
  R.run = cross({ n: 500 }); R.walk = cross({ walk: true, n: 900 }); R.jump = cross({ jump: true, n: 400 });
  put({ x: (C.bed.x0 + C.bed.x1) / 2, y: (C.bed.y0 + C.bed.y1) / 2 }); R.stand = { hops: 0, ground: 0 }; for (let i = 0; i < 240; i++) { g.advance(1 / 120); if (M().stung) R.stand.hops++; if (M().onGround) R.stand.ground++; } R.stand.in = inBed(M());
  // the brazier: walked into from its east; alight, he is steered to the pool (in the top-down view the stick is the world's)
  put({ x: B.x + 30, y: B.y, facing: Math.PI }); I.hold('left', true); R.fire = { lit: -1, out: -1, slow: 0, said: [] }; const px = (C.pool.x0 + C.pool.x1) / 2, py = (C.pool.y0 + C.pool.y1) / 2;
  for (let i = 0; i < 900 && R.fire.out < 0; i++) { const m = M(), F = R.fire; if (F.lit < 0 && m.burning) { F.lit = i; rel(); } if (F.lit >= 0) { const dx = px - m.x, dy = py - m.y; I.hold('right', dx > 6); I.hold('left', dx < -6); I.hold('down', dy > 6); I.hold('up', dy < -6); if (i > F.lit + 12 && Math.hypot(m.vx, m.vy) < 20 && !m.swimming) F.slow++; if (!m.burning) F.out = i; }
    g.advance(1 / 120); if (PG.said && !F.said.includes(PG.said)) F.said.push(PG.said); }
  rel(); R.fire.wet = !!M().swimming; R.fire.secs = (R.fire.out - R.fire.lit) / 120;
  // alight with the stick let go, on open ground: he runs on the way he faces until it burns out
  put({ x: 300, y: 456, facing: 0 }); M().burning = B.secs; R.alone = { steps: 0, x0: M().x }; for (let i = 0; i < 600; i++) { g.advance(1 / 120); if (M().burning) R.alone.steps++; } R.alone.ran = M().x - R.alone.x0;
  // for the picture: set down on the coals in the three-quarter view, time stopped at the top of a hop
  put({ x: (C.bed.x0 + C.bed.x1) / 2, y: (C.bed.y0 + C.bed.y1) / 2 }); g.setView('threequarter'); R.shot = false; for (let i = 0; i < 240 && !R.shot; i++) { g.advance(1 / 120); R.shot = !!M().hotFoot && M().z > 4; } if (R.shot) PG.tool('step');
  return R; });
const WH = { foot: await word('now.hot_foot'), fire: await word('now.burning') };
check(hot.on && hot.floor === 'hot' && hot.water === 'deep' && hot.run.hops >= 4 && hot.run.feet.every((f, i) => i === 0 || f === -hot.run.feet[i - 1]) && hot.run.stood === hot.run.hops && hot.run.stings === hot.run.hops && hot.run.x > hot.c.bed.x1 && hot.run.said.includes(WH.foot) && !hot.run.burning, `G5: a run across the coals is ${hot.run.hops} hops from foot to foot (${WH.foot}), his feet on them for one step each, and he is over and not alight`);
check(hot.walk.hops > hot.run.hops && hot.walk.stood === hot.walk.hops && hot.walk.x > hot.c.bed.x1, `a walk across is more of them (${hot.walk.hops}): the hops are his pace's`);
check(hot.stand.hops >= 6 && hot.stand.ground === hot.stand.hops && hot.stand.in, `set down in the middle with the stick let go he cannot stand: ${hot.stand.hops} hops in two seconds, where he was put`);
check(hot.jump.peak > 25 && hot.jump.stings < hot.run.stings, `a jump pressed on the coals is a whole jump (${hot.jump.peak.toFixed(0)} high) and costs fewer hops (${hot.jump.stings})`);
check(hot.fire.lit >= 0 && hot.fire.out > hot.fire.lit && hot.fire.wet && hot.fire.secs < hot.c.brazier.secs - .2 && hot.fire.slow === 0 && hot.fire.said.includes(WH.fire), `a touch of the brazier sets him on fire (${WH.fire}): he never slows, and steered into the pool he is out after ${hot.fire.secs.toFixed(1)} seconds, swimming`);
check(hot.alone.steps >= 355 && hot.alone.steps <= 362 && hot.alone.ran > 200, `alight with the stick let go he runs on the way he faces, ${hot.alone.ran.toFixed(0)} units, and it burns out in three seconds`);
check(hot.shot && await ev(() => __ed.PG.tools.held), 'time stopped at the top of a hop on the coals: the picture is of the bed, the brazier and the pool');
await page.waitForTimeout(400); await shot('10-coals'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the coals\' picture');
await ev(() => { __ed.PG.spot('coals'); __ed.game.setView('topdown'); }); await standing();
// G7's station, the swinging log (what #408 asks of the playground; the yard's new body is made with breakfall: the engine's section 19f). The
// log throws him down the way it goes: with nothing pressed he lands on his back, lies and gets up. A jump pressed a tenth of a second before he
// lands is the roll back onto his feet; pressed as he is hit it is spent; the roll button rolls him the way the stick is held; and a jump pressed
// once he lies there still gets him up quicker. (By the game's own steps, the log's swing begun anew each time)
await station('log');
const lg = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, L = PG.log, rel = () => { for (const k of ['right', 'left', 'up', 'down', 'sprint', 'walk', 'jump', 'dodge']) I.hold(k, false); };
  g.setView('topdown');
  // into(): from the reset point north into the swing, to stand in it. go(o): that, and a press o.jumpAt or o.dodgeAt steps after the hit, the stick held o.stick's way from the hit on: the steps he was in the
  // air, whether the landing was a roll, the steps he lay, the step he had his feet and no move again, and where from where he was hit
  const into = () => { rel(); PG.spot('log'); L.now.t = 0; L.now.on = false; for (let i = 0; i < 24; i++) g.advance(1 / 120); I.hold('up', true); };
  const go = o => { into(); const R = { hit: -1, land: -1, up: -1, fell: false, lay: 0, said: [] }; let x0 = 0, y0 = 0;
    for (let i = 0; i < 900 && R.up < 0; i++) { if (R.hit < 0 && M().y < L.at.y + 6) I.hold('up', false); if (R.hit >= 0) { const k = i - R.hit; if (o.stick) I.hold(o.stick, true); if (o.jumpAt === k) I.tap('jump'); if (o.dodgeAt === k) I.tap('dodge'); }
      g.advance(1 / 120); const n = M(); if (R.hit < 0 && n.downed) { R.hit = i; x0 = n.x; y0 = n.y; } if (R.hit >= 0 && R.land < 0 && n.onGround) { R.land = i - R.hit; R.lx = n.x - x0; } if (n.breakfell) R.fell = true; if (R.land >= 0 && n.downed && n.onGround) R.lay++;
      if (R.land >= 0 && n.onGround && !n.downed && !n.action && !(n.stun > 0)) { R.up = i - R.hit; R.ex = n.x - x0; R.ey = n.y - y0; } if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); }
    rel(); return R; };
  const R = { on: M().breakfall === true, none: go({}) }, T = R.none.land; R.jump = go({ jumpAt: T - 12 }); R.soon = go({ jumpAt: 2 }); R.west = go({ dodgeAt: T - 12, stick: 'left' }); R.north = go({ dodgeAt: T - 12, stick: 'up' }); R.late = go({ jumpAt: T + 20 }); R.hits = PG.log.hits; R.rolls = PG.log.rolls;
  // for the picture: thrown down and in the air, time stopped a tenth of a second after the hit
  into(); let k = -1; for (let i = 0; i < 400 && k < 12; i++) { if (k < 0 && M().y < L.at.y + 6) I.hold('up', false); g.advance(1 / 120); if (M().downed) k++; } rel(); R.shot = k >= 12 && !M().onGround; if (R.shot) { g.setView('threequarter'); PG.tool('step'); }
  return R; });
const WB = await word('say.breakfall');
check(lg.on && lg.none.hit >= 0 && lg.none.land > 20 && !lg.none.fell && lg.none.lay > 100 && lg.none.up > 150 && Math.abs(lg.none.lx) > 20, `G7: the log throws him down the way it goes, ${Math.abs(lg.none.lx).toFixed(0)} units; nothing pressed, he lands on his back after ${lg.none.land} steps, lies ${lg.none.lay} and has his feet again ${lg.none.up} steps after the hit`);
check(lg.jump.fell && lg.jump.lay === 0 && lg.jump.up < lg.none.up - 60 && lg.jump.said.includes(WB), `a jump pressed a tenth of a second before he lands: he rolls onto his feet (${WB}), up after ${lg.jump.up} steps and never on his back`);
check(!lg.soon.fell && lg.soon.lay > 100, 'pressed as he is hit, too soon, the try is spent: he lands on his back as before');
check(lg.north.fell && lg.north.ey < -20 && Math.abs(lg.north.ex - lg.north.lx) < 10 && lg.west.fell && lg.west.ex < lg.west.lx - 10, `the roll button as he comes down rolls him the way the stick is held: north ${(-lg.north.ey).toFixed(0)} units, or on west`);
check(!lg.late.fell && lg.late.lay > 0 && lg.late.up < lg.none.up - 30, `and a jump pressed once he lies there still gets him up quicker, as it did (${lg.late.up} steps for ${lg.none.up})`);
check(lg.hits === 6 && lg.rolls === 3, `the yard counts them: thrown down ${lg.hits} times, rolled out of ${lg.rolls}`);
check(lg.shot && await ev(() => __ed.PG.tools.held), 'a tenth of a second after the log has hit him, time stopped: the picture is of him thrown, the log past him on its ropes');
await page.waitForTimeout(400); await shot('10-log'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the log\'s picture');
await ev(() => { __ed.PG.spot('log'); __ed.game.setView('topdown'); }); await standing();
// the drill (what G8 asks of the playground; the engine's 19g: hits by side and weight). He stands on the marked ground: the sentry comes off his
// post, walks round him and hits in turn, lightly, harder and down; each sends him straight away from the sentry, and he keeps the way he faces,
// so the blows come from every side of him, and his figure is told the side and the weight. At a run he is only clipped, and stumbles on. Two
// and a half cells past the marks the sentry lets him go. No heart is lost. (By the game's own steps)
await station('drill');
const dr = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = () => PG.inYard, M = () => Y().mover, D = () => PG.drill.now, K = PG.drill.at, R = { on: M().hitSides === true }, tot = () => D().hits.flinch + D().hits.stagger + D().hits.down;
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, ang = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }, sp = () => Math.hypot(M().vx, M().vy);
  g.setView('topdown'); R.f0 = M().facing;
  // nine blows standing: each one's weight, the side it came from by where the sentry stood, what his figure is told, how it sent him and where
  R.blows = []; R.far = 0; R.off = 0; let n = tot();
  for (let i = 0; i < 120 * 40 && R.blows.length < 9; i++) { const m0 = [M().x, M().y], d0 = [D().x, D().y]; g.advance(1 / 120); if (!D().on) R.off++; if (tot() === n) continue; n = tot();
    const st = M().rigState(), to = Math.atan2(d0[1] - m0[1], d0[0] - m0[0]), B = { w: D().last, said: PG.said, k: st.hitK, from: st.hitFrom, side: ang(M().facing, to), hop: 0, lost: 0, down: !!M().downed };
    for (let k = 0; k < 400 && tot() === n; k++) { g.advance(1 / 120); B.hop = Math.max(B.hop, M().z); if (M().stun > 0 || M().downed) B.lost = k + 1; R.far = Math.max(R.far, Math.hypot(M().x - K.x, M().y - K.y)); if (k > 60 && !M().downed && !(M().stun > 0)) break; }
    B.d = Math.hypot(M().x - m0[0], M().y - m0[1]); B.away = Math.abs(ang(Math.atan2(M().y - m0[1], M().x - m0[0]), to)); B.turned = Math.abs(ang(R.f0, M().facing)); R.blows.push(B); }
  R.hearts = Y().hp.n; R.turn = D().n;
  // at a run across the ground, the sentry beside his way: the light one whatever the turn, a stumble and no stop
  for (let i = 0; i < 600 && (M().downed || M().stun > 0 || M().action || !M().onGround); i++) g.advance(1 / 120); run(100);   // (on his feet again after the ninth, and the mercy a hit leaves him run out)
  Object.assign(M(), { x: K.x - 56, y: K.y, vx: 0, vy: 0, facing: 0 }); run(2); Object.assign(D(), { x: K.x - 6, y: K.y - 21, cool: 0, n: 2 }); I.hold('right', true); R.run = null;
  for (let i = 0; i < 260; i++) { const v = sp(), was = tot(); g.advance(1 / 120); if (!R.run && tot() !== was) R.run = { w: D().last, said: PG.said, v, i, st: 0, stun: 0, after: 0, turn: D().n }; else if (R.run) { if (M().stumbling > 0) R.run.st++; R.run.stun = Math.max(R.run.stun, M().stun || 0); if (i === R.run.i + 50) R.run.after = sp(); } }
  I.hold('right', false); run(60);
  // past the marks' margin he is let go, and the sentry walks back to his post
  Object.assign(M(), { x: K.x, y: K.y + K.h + 56, vx: 0, vy: 0 }); run(360); R.home = { on: D().on, d: Math.hypot(D().x - PG.drill.post[0], D().y - PG.drill.post[1]) };
  // for the picture: back on the ground, the first step of a blow that lands, time stopped
  PG.spot('drill'); D().n = 1; n = tot(); for (let i = 0; i < 900 && tot() === n; i++) g.advance(1 / 120); run(6); R.shot = tot() === n + 1; if (R.shot) { g.setView('threequarter'); PG.tool('step'); }
  return R; });
const HITW = { flinch: await word('say.hit.flinch'), stagger: await word('say.hit.stagger'), down: await word('say.hit.down') }, f2 = v => (+v).toFixed(2), bw = dr.blows.map(b => b.w[0]).join(''), byW = w => dr.blows.filter(b => b.w === w);
check(dr.on && bw === 'fsdfsdfsd' && dr.blows.every(b => Math.abs(b.k - ({ flinch: .3, stagger: .6, down: 1 })[b.w]) < .02), `G8: on the marked ground the sentry walks round him and hits in turn, lightly, harder and down, and his figure is told each one's weight (${bw}: ${dr.blows.slice(0, 3).map(b => f2(b.k)).join(', ')})`);
check(dr.blows.every(b => b.said === HITW[b.w]) && dr.run && dr.run.said === HITW.flinch, `the yard says which it was, standing and at a run (${dr.blows.slice(0, 3).map(b => b.said).join(', ')}; at a run ${dr.run && dr.run.said})`);
check(byW('flinch').every(b => b.hop < .5 && b.lost < 30 && b.d < 12 && !b.down) && byW('stagger').every(b => b.hop > 2 && b.d > 18 && !b.down) && byW('down').every(b => b.down && b.d > 35 && b.lost > 120), `the light one is a shove on his feet with no hop, the stick back in ${byW('flinch')[0].lost} steps; the harder one a hop back, ${f2(byW('stagger')[0].d)} units; the third throws him down, ${f2(byW('down')[0].d)} units`);
check(dr.blows.every(b => b.away > 2.6 && b.turned < .02), `each sends him straight away from the sentry, and he keeps the way he faced through all nine (${dr.blows.map(b => f2(b.away)).join(' ')})`);
check(dr.blows.every(b => Math.abs(b.from - b.side) < .2 || Math.abs(Math.abs(b.from - b.side) - 2 * Math.PI) < .2) && dr.blows.some(b => Math.abs(b.from) < .8) && dr.blows.some(b => Math.abs(b.from) > 2.3) && dr.blows.some(b => b.from > .8 && b.from < 2.3) && dr.blows.some(b => b.from < -.8 && b.from > -2.3), `so the blows come from ahead, behind and either side of him, and his figure is told the side (${dr.blows.map(b => Math.round(b.from * 57.3)).join(' ')} degrees)`);
check(dr.hearts === 3 && dr.off === 0 && dr.far < 100, `no blow costs a heart, and the sentry keeps him on the ground: sent out, the next blow comes from outside him (never more than ${Math.round(dr.far)} units from its middle)`);
check(dr.run && dr.run.w === 'flinch' && dr.run.v > 60 && dr.run.st > 10 && dr.run.stun === 0 && dr.run.after > 60 && dr.run.turn === 2, `at a run he is only clipped, whatever the turn: he stumbles on and keeps running (hit at ${dr.run && Math.round(dr.run.v)} a second, ${dr.run && dr.run.st} steps of stumble, ${dr.run && Math.round(dr.run.after)} a second after)`);
check(dr.home.on === false && dr.home.d < 2, 'two and a half cells past the marks the sentry lets him go and walks back to his post');
check(dr.shot && await ev(() => __ed.PG.tools.held), 'a blow landed and time stopped: the picture is of the sentry\'s staff on him');
await page.waitForTimeout(400); await shot('10-drill'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the drill\'s picture');
// the beams (what D6 asks of the playground; the engine's 19h: low ceilings). Four across a lane, each lower than the last. Under the first, 40
// up, a jump meets it and he drops straight down; the second, 26, he ducks under at the pace he had; the third, 16, puts him on hands and knees
// and he is up again on its far side by himself; the fourth, 8, stops him. A crouch let go under the second stays as low as the beam until he is
// out. (By the game's own steps)
await station('beams');
const bm = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, B = PG.beams, L = B.list, R = { on: M().clearance === true, list: L.map(b => b[1]).join() };
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy), put = x => { Object.assign(M(), { x, y: B.at.y, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, crouch: false }); run(12); };
  g.setView('topdown');
  // a walk east down the lane from the reset point: what he is under each beam, his pace, and where it ends
  const W = R.walk = { duck: 0, vDuck: 1e9, h: [99, 99, 99], crouched: false, crawl: false, up: null, belly: 0, low: 99 }; I.hold('right', true);
  for (let i = 0; i < 1300; i++) { g.advance(1 / 120); const m = M();
    if (Math.abs(m.x - L[0][0]) < 2) W.h[0] = Math.min(W.h[0], m.h);
    if (Math.abs(m.x - L[1][0]) < 8) { W.duck = Math.max(W.duck, m.ducking); W.vDuck = Math.min(W.vDuck, sp()); W.h[1] = Math.min(W.h[1], m.h); W.crouched = W.crouched || !!m.crouch; }
    if (Math.abs(m.x - L[2][0]) < 2) { W.h[2] = Math.min(W.h[2], m.h); W.crawl = W.crawl || (!!m.crawling && !!m.crouch); }
    if (m.x > L[2][0] + 6 && W.up === null && m.h === 32 && !m.crouch) W.up = m.x - L[2][0];
    if (m.prone) W.belly++; if (Math.abs(m.x - L[3][0]) < 2) W.low = Math.min(W.low, m.h); }
  I.hold('right', false); W.end = M().x - L[3][0]; W.v = sp(); run(30);
  // a jump under the first: how high, what his head is told, whether it moves him; and the same jump in the open
  put(L[0][0]); const b0 = PG.beams.bumps, x0 = M().x, J = R.jump = { top: 0, hit: 0, dx: 0, n: 0, said: '', rig: 0 }; I.tap('jump');
  for (let i = 0; i < 200; i++) { I.hold('jump', i < 40); g.advance(1 / 120); const m = M(); J.top = Math.max(J.top, m.z); J.hit = Math.max(J.hit, m.headHit || 0); J.rig = Math.max(J.rig, m.rigState().headHit || 0); J.dx = Math.max(J.dx, Math.abs(m.x - x0), Math.abs(m.y - B.at.y)); if (PG.said) J.said = PG.said; if (m.onGround && i > 10) { J.n = i; break; } }
  I.hold('jump', false); J.bumps = PG.beams.bumps - b0;
  put(L[0][0] - 60); R.open = 0; I.tap('jump'); for (let i = 0; i < 200; i++) { I.hold('jump', i < 40); g.advance(1 / 120); R.open = Math.max(R.open, M().z); if (M().onGround && i > 10) break; } I.hold('jump', false);
  // a crouch (a toggle) taken to under the second and let go there: as low as the beam until he is out
  run(60); put(L[1][0] - 30); I.tap('crouch'); run(20); const Q = R.low = { h0: M().h }; I.hold('right', true); for (let i = 0; i < 900 && M().x < L[1][0]; i++) g.advance(1 / 120); I.hold('right', false); run(20);
  const b1 = PG.beams.bumps; I.tap('crouch'); run(3); Object.assign(Q, { h1: M().h, crouch: !!M().crouch, bumps: PG.beams.bumps - b1 }); run(120); Q.h2 = M().h; I.hold('right', true); run(200); I.hold('right', false); Q.h3 = M().h; Q.c3 = !!M().crouch;
  // for the picture: on hands and knees under the third, time stopped
  put(L[2][0] - 40); I.hold('right', true); for (let i = 0; i < 900 && M().x < L[2][0] - 1; i++) g.advance(1 / 120); I.hold('right', false); R.shot = !!M().crawling && M().h < 20; g.setView('threequarter'); PG.tool('step');
  return R; });
const HB = await word('say.head_bump'), b2 = v => (+v).toFixed(2);
check(bm.on && bm.list === '40,26,16,8' && bm.walk.h[0] === 32, `D6: the yard's body minds what is over its head; under the first beam, 40 up, he walks at his full height (beams at ${bm.list}; ${bm.walk.h[0]} high under it)`);
check(bm.walk.h[1] === 26 && Math.abs(bm.walk.duck - .5) < .05 && !bm.walk.crouched && bm.walk.vDuck > 80, `the second, 26 up, he ducks under by half without crouching or slowing (${bm.walk.h[1]} high, ${Math.round(bm.walk.vDuck)} a second at his slowest)`);
check(bm.walk.crawl && bm.walk.h[2] === 12 && bm.walk.up !== null && bm.walk.up < 24, `the third, 16 up, puts him on hands and knees, and he is up again by himself ${bm.walk.up === null ? 'never' : Math.round(bm.walk.up) + ' units'} past it`);
check(bm.walk.end > 12 && bm.walk.belly > 60 && bm.walk.low <= 8, `the fourth, 8 up, he goes under flat on his belly (${bm.walk.low} high; ${b2(bm.walk.end)} past its middle at the end): the plan's A9`);
check(Math.abs(bm.jump.top - 8) < .05 && bm.jump.hit === 1 && bm.jump.rig > .5 && bm.jump.dx < .01 && bm.jump.bumps === 1 && bm.jump.said === HB && bm.open > 25, `a jump under the first stops with his head at it, ${b2(bm.jump.top)} up where the open gives him ${b2(bm.open)}; he drops straight down, his figure is told, and the yard says ${HB}`);
check(bm.low.h0 === 12 && bm.low.h1 === 26 && !bm.low.crouch && bm.low.bumps === 1 && bm.low.h2 === 26 && bm.low.h3 === 32 && !bm.low.c3, `a crouch let go under the second stays as low as the beam, with a bump, and he stands once he is out (${bm.low.h0}, ${bm.low.h1}, a second on ${bm.low.h2}, out ${bm.low.h3})`);
check(bm.shot && await ev(() => __ed.PG.tools.held), 'under the third on hands and knees and time stopped: the picture is of the four beams, him under the third');
await page.waitForTimeout(400); await shot('10-beams'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the beams\' picture');
// the crouch slide (what H6 asks of the playground, #432; the engine's 19l). Crouch pressed at a sprint drops him onto a hip and he slides feet
// first: let go, he is up with most of his speed; held, he slides down to his walk and ends in a crouch. At a run the press is the crouch it was,
// and a jump soon after the press is still the long jump. Held from a little before the third beam it takes him under it far faster than the
// crawl does. (By the game's own steps and the yard's own buttons: its crouch is a toggle, which the rule's own suite did not try)
const sl = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, L = PG.beams.list, R = { on: M().crouchSlide === true };
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy), keys = on => { I.hold('right', on); I.hold('sprint', on); };
  const open = () => { keys(false); I.hold('crouch', false); run(40); if (M().crouch) { I.tap('crouch'); run(20); } Object.assign(M(), { x: 700, y: 584, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, crouch: false }); run(12); };   // (a point in the open, away from every sign)
  g.setView('topdown');
  // a tap at a sprint, the stick let go with it
  open(); keys(true); run(140); const T = R.tap = { v0: sp(), x0: M().x, said: '', n: 13 }; I.tap('crouch'); run(1); T.at = !!M().hipSliding; keys(false); run(12);
  T.rig = [M().rigState().slideOn, M().rigState().hipSlide].join(); T.h = M().h; while (M().hipSliding && T.n < 400) { g.advance(1 / 120); T.n++; if (PG.said) T.said = PG.said; }
  T.d = M().x - T.x0; T.v1 = sp(); T.crouch = !!M().crouch;
  // held to its end
  open(); keys(true); run(140); const H = R.held = { x0: M().x, n: 1 }; I.hold('crouch', true); run(1); while (M().hipSliding && H.n < 400) { g.advance(1 / 120); H.n++; }
  H.d = M().x - H.x0; H.v1 = sp(); H.crouch = !!M().crouch; I.hold('crouch', false); keys(false); run(30); H.stays = !!M().crouch; I.tap('crouch'); run(20); H.up = !M().crouch;
  // at a run the press is the crouch it was
  open(); I.hold('right', true); run(140); const N = R.run = { v0: sp() }; I.tap('crouch'); run(3); N.slides = !!M().hipSliding; N.crouch = !!M().crouch; run(60); N.v1 = sp(); I.tap('crouch'); run(20); I.hold('right', false);
  // a jump a tenth of a second after the press: the long jump, as before
  open(); keys(true); run(140); const J = R.jump = { x0: M().x, trick: '' }; I.tap('crouch'); run(12); I.tap('jump');
  for (let i = 0; i < 200; i++) { I.hold('jump', i < 30); g.advance(1 / 120); if (M().trick) J.trick = M().trick; if (i > 5 && M().onGround) break; } I.hold('jump', false); J.d = M().x - J.x0; keys(false);
  // under the third beam, at a sprint from the reset point: with no crouch (the crawl), and with crouch held from 30 units before it and let go past it
  const lane = hold => { open(); PG.spot('beams'); run(20); keys(true); const U = { v: 1e9, slid: false, t0: 0, n: 0 };
    for (let i = 1; i < 1200 && M().x < L[2][0] + 26; i++) { g.advance(1 / 120); const m = M(); if (!U.t0 && m.x > L[2][0] - 30) { U.t0 = i; if (hold) I.hold('crouch', true); }
      if (Math.abs(m.x - L[2][0]) < 4) { U.v = Math.min(U.v, sp()); U.slid = U.slid || !!m.hipSliding; } if (hold && m.x > L[2][0] + 8) I.hold('crouch', false); if (U.t0) U.n = i - U.t0; }
    U.after = sp(); U.crouch = !!M().crouch; keys(false); I.hold('crouch', false); run(60); return U; };
  R.crawl = lane(false); R.under = lane(true);
  // for the picture: on his hip a little before the beam, seen from the side, time stopped
  open(); PG.spot('beams'); run(20); keys(true); for (let i = 0; i < 1200 && M().x < L[2][0] - 34; i++) g.advance(1 / 120); I.hold('crouch', true); run(16); keys(false); R.shot = !!M().hipSliding; g.setView('brawler'); PG.tool('step'); I.hold('crouch', false);
  return R; });
const CSW = await word('now.crouch_slide'), sl1 = v => (+v).toFixed(1);
check(sl.on && sl.tap.at && sl.tap.rig === 'hip,true' && sl.tap.h === 12 && sl.tap.said === CSW && sl.tap.d > 25 && sl.tap.d < 45 && !sl.tap.crouch && sl.tap.v1 > 85, `H6: crouch tapped at a sprint (${Math.round(sl.tap.v0)} a second) drops him onto a hip on the next step: he slides ${sl1(sl.tap.d)} units feet first, as low as on hands and knees, and is up at ${Math.round(sl.tap.v1)} a second with no crouch left on; the yard says ${CSW}`);
check(sl.held.d > 60 && sl.held.d > sl.tap.d + 20 && sl.held.crouch && sl.held.v1 < 60 && sl.held.stays && sl.held.up, `held, he slides ${sl1(sl.held.d)} units, down to his walk, and ends in a crouch; it stays when the button is let go (the yard's crouch is a toggle), and a tap stands him`);
check(sl.run.v0 > 80 && sl.run.v0 < 90 && !sl.run.slides && sl.run.crouch && sl.run.v1 < 30, `at a run (${Math.round(sl.run.v0)} a second) the press is the crouch it was: no slide, and he sneaks at ${Math.round(sl.run.v1)}`);
check(sl.jump.trick === 'long' && sl.jump.d > 60, `a jump a tenth of a second after the press is the long jump, as before (${sl1(sl.jump.d)} units)`);
check(sl.under.slid && sl.under.v > 80 && !sl.crawl.slid && sl.crawl.v < 40 && sl.under.n < sl.crawl.n - 30 && !sl.under.crouch && sl.under.after > 60, `held from a little before the third beam and let go past it, he goes under at ${Math.round(sl.under.v)} a second where the crawl goes at ${Math.round(sl.crawl.v)} (${sl.under.n} steps from 30 before it to 26 past, for ${sl.crawl.n}), and comes up running at ${Math.round(sl.under.after)}`);
check(sl.shot && await ev(() => __ed.PG.tools.held), 'on his hip before the third beam and time stopped: the picture is of the slide, from the side');
await page.waitForTimeout(400); await shot('10-slide'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the slide\'s picture');
// (since #448 a tapped slide goes on to a bar ahead of it. By the yard's own button: a tap as he passes the second beam slides him on under the
// third; a tap two cells sooner is over before it, and he crawls as he did)
await ev(() => { __ed.PG.spot('beams'); __ed.game.setView('topdown'); }); await standing();
const stp = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, X2 = PG.beams.list[1][0], X3 = PG.beams.list[2][0];
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy);
  const tap = at => { PG.spot('beams'); run(20); I.hold('right', true); I.hold('sprint', true); const T = { n: 0, slid: 0, crawl: 0, min: 1e9, up: null, v0: 0 }; let tapped = false;
    for (let i = 0; i < 700 && M().x < X3 + 30; i++) { run(1); const m = M(); if (!tapped && m.x >= at) { I.tap('crouch'); tapped = true; T.v0 = sp(); }
      if (Math.abs(m.x - X3) < 4) { T.n++; T.min = Math.min(T.min, sp()); if (m.hipSliding) T.slid++; if (m.crawling) T.crawl++; }
      if (tapped && T.up === null && m.x > X3 + 4 && !m.hipSliding && !m.crawling && !m.crouch && !(m.ducking > .05)) T.up = m.x - X3; }
    I.hold('right', false); I.hold('sprint', false); run(60); T.crouch = !!M().crouch; if (T.crouch) { I.tap('crouch'); run(20); } return T; };
  g.setView('topdown'); return { second: tap(X2), early: tap(X2 - 32) }; });
check(stp.second.v0 > 120 && stp.second.n > 5 && stp.second.slid === stp.second.n && stp.second.crawl === 0 && stp.second.min > 60 && stp.second.up !== null && stp.second.up < 14 && !stp.second.crouch && stp.early.slid === 0 && stp.early.crawl > 5 && stp.early.min < 40,
  `a tap of crouch at a sprint as he passes the second beam slides him on under the third, never under ${sl1(stp.second.min)} a second, and he is up ${stp.second.up === null ? 'never' : sl1(stp.second.up)} units past it; tapped two cells sooner the slide is over before the beam and he crawls under at ${sl1(stp.early.min)}`);
// the pond's depth (what E8 asks of the playground; the engine's 13e and 19i: under the water). From the west shore he swims out; crouch held
// takes him under and down to the bed, 40 down; let go, he rises by himself and is afloat again; a press of jump under water is a kick upward.
// Toward the east shore the bed comes up in two shelves, and under water each stops him until he has risen over it. (By the game's own steps)
await station('dive');
const dv = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, map = PG.inYard.map, C = n => n * 16 + 8, R = { on: M().swimUnder === true, deep: PG.pond.deep, row: [9, 10, 11, 12].map(c => map.depthAt(C(c), C(5))).join() };
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy);
  g.setView('topdown');
  // out from the shore, and under
  I.hold('right', true); for (let i = 0; i < 600 && !(M().swimming && M().x > C(3)); i++) g.advance(1 / 120); I.hold('right', false); run(20); R.afloat = !!M().swimming && !(M().underwater > 0); const d0 = PG.pond.dives;
  I.hold('crouch', true); R.said = []; for (let i = 0; i < 240; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); }
  const st = M().rigState(); R.down = { z: M().z, dives: PG.pond.dives - d0, swim: !!st.swim, afloat: !!st.afloat, rz: st.z };
  // let go: up by himself
  I.hold('crouch', false); R.up = -1; for (let i = 0; i < 600 && R.up < 0; i++) { g.advance(1 / 120); if (!(M().underwater > 0)) R.up = i; } R.top = { z: M().z, swims: !!M().swimming };
  // a kick: under again, let go, and a press of jump against a tenth of a second of rising by himself
  I.hold('crouch', true); run(150); I.hold('crouch', false); run(2); const z0 = M().z; run(12); R.rise = M().z - z0; I.tap('jump'); const z1 = M().z; run(12); R.kick = M().z - z1; run(300);
  // along the bed to the east: the first shelf stops him; risen over it and down again, the second
  I.hold('crouch', true); run(200); I.hold('right', true); run(1300); R.shelf1 = { col: M().x / 16, z: M().z, v: sp() };
  I.hold('crouch', false); for (let i = 0; i < 400 && M().x < C(10) - 2; i++) g.advance(1 / 120); I.hold('crouch', true); run(600); R.shelf2 = { col: M().x / 16, z: M().z, v: sp() };
  I.hold('right', false); I.hold('crouch', false); run(300);
  // for the picture: half way down off the west shore, time stopped
  PG.spot('dive'); run(20); I.hold('right', true); for (let i = 0; i < 600 && !(M().swimming && M().x > C(4)); i++) g.advance(1 / 120); I.hold('right', false); I.hold('crouch', true); run(70); I.hold('crouch', false); R.shot = M().underwater > 10; g.setView('threequarter'); PG.tool('step');
  return R; });
const UW = await word('now.underwater'), d2 = v => (+v).toFixed(2);
check(dv.on && dv.deep === 40 && dv.row === '40,26,14,0' && dv.afloat, `E8: the yard's deep water is ${dv.deep} deep and comes up in shelves toward the east shore (${dv.row}); from the west shore he swims out afloat`);
check(Math.abs(dv.down.z + 40) < .5 && dv.down.dives === 1 && dv.said.includes(UW) && dv.down.swim && !dv.down.afloat && Math.abs(dv.down.rz + 40) < .5, `crouch held takes him under and down to the bed (${d2(dv.down.z)}); the yard says ${UW}, and his figure is told he swims with no surface, and how deep`);
check(dv.up > 100 && dv.up < 400 && Math.abs(dv.top.z) < .01 && dv.top.swims, `let go, he rises by himself and is afloat again ${dv.up} steps on`);
check(dv.kick > 4 && dv.kick > dv.rise * 2, `a press of jump under water is a kick upward: ${d2(dv.kick)} units in a tenth of a second, where letting go gives ${d2(dv.rise)}`);
check(Math.abs(dv.shelf1.col - (10 - 5 / 16)) < .1 && dv.shelf1.v < 1 && Math.abs(dv.shelf1.z + 40) < .5 && Math.abs(dv.shelf2.col - (11 - 5 / 16)) < .1 && dv.shelf2.v < 1 && Math.abs(dv.shelf2.z + 26) < .5, `along the bed the first shelf stops him (column ${d2(dv.shelf1.col)}, ${d2(dv.shelf1.z)}); risen over it and down again he lies on it, and the second stops him (column ${d2(dv.shelf2.col)}, ${d2(dv.shelf2.z)})`);
check(dv.shot && await ev(() => __ed.PG.tools.held), 'under the surface off the west shore and time stopped: the picture is of him below the water');
await page.waitForTimeout(400); await shot('10-dive'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the dive\'s picture');
// the lantern and the boulder (what F10 asks of the playground; the engine's 19j: carrying by weight). The lantern is taken on the move and rides
// in one hand: he runs, sprints, jumps and crouches with it; the use button sets it down and the attack button throws it. The boulder he stops to
// lift and bears in both arms at a slow walk, with no sprint and no jump; the use button heaves it a step ahead, and crouch sets it down. (By the
// game's own steps)
await station('carry');
const cy = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = () => PG.inYard, M = () => Y().mover, L = () => PG.carry.lantern, B = () => PG.carry.boulder, R = { kinds: [L().carry, B().carry].join() };
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy), words = st => Object.keys(st).filter(k => /^carry/.test(k)).map(k => k + ' ' + st[k]).join();
  g.setView('topdown');
  // the lantern: north from the reset point, the use button pressed the step its prompt shows
  const T = R.take = { at: -1, slow: 1e9, said: '' }; I.hold('up', true);
  for (let i = 0; i < 400 && !(T.at >= 0 && i > T.at + 50); i++) { g.advance(1 / 120); if (T.at < 0 && PG.prompt === 'pick_up') { I.tap('interact'); T.at = i; T.v = sp(); } if (T.at >= 0) { T.slow = Math.min(T.slow, sp()); if (PG.said) T.said = PG.said; } }
  T.holds = M().holding === L(); T.rig = words(M().rigState()); T.prompt = PG.prompt;
  // with it: a sprint, a jump, a crouch (east along the open ground south of the station: north of it is a ledge to run into)
  I.hold('up', false); run(20); Object.assign(M(), { x: 17 * 16 + 8, y: 14 * 16 + 8, vx: 0, vy: 0, facing: 0 }); run(10); I.hold('right', true); I.hold('sprint', true); run(100); const W = R.with = { sprint: sp() }; I.hold('sprint', false); I.hold('right', false); run(40); I.tap('jump'); W.top = 0; for (let i = 0; i < 110; i++) { I.hold('jump', i < 30); g.advance(1 / 120); W.top = Math.max(W.top, M().z); } I.hold('jump', false);
  I.tap('crouch'); run(40); W.crouch = !!M().crouch && M().holding === L(); I.tap('crouch'); run(40); W.holds = M().holding === L();
  // set down with the use button; taken again, thrown with the attack button
  I.tap('interact'); run(60); const D = R.down = { free: !M().holding, d: Math.hypot(L().x - M().x, L().y - M().y), z: L().z, thrown: !!L().thrown, prompt: PG.prompt };
  I.tap('interact'); run(60); D.again = M().holding === L(); I.tap('attack'); run(200); D.far = Math.hypot(L().x - M().x, L().y - M().y); D.cut = !!Y().blade.state; D.freeAgain = !M().holding;
  // the boulder: from the reset point again (both back at their places), west to stand south of it, and the use button
  PG.spot('carry'); run(20); R.home = Math.hypot(L().x - L().home[0], L().y - L().home[1]) < .01;
  Object.assign(M(), { x: B().x, y: B().y + 20, vx: 0, vy: 0, facing: -Math.PI / 2 }); run(20); const H = R.heavy = { up: -1, said: '' }; I.tap('interact');
  for (let i = 0; i < 200; i++) { g.advance(1 / 120); if (H.up < 0 && M().rigState().carryArms) H.up = i; if (PG.said) H.said = PG.said; } H.holds = M().holding === B(); H.rig = words(M().rigState()); H.prompt = PG.prompt;
  I.hold('up', true); run(120); H.pace = sp(); H.walk = M().walk; I.hold('sprint', true); run(120); H.sprint = sp(); I.hold('sprint', false); I.tap('jump'); H.top = 0; for (let i = 0; i < 60; i++) { g.advance(1 / 120); H.top = Math.max(H.top, M().z); } I.hold('up', false); run(40);
  const m0 = [M().x, M().y]; I.tap('interact'); run(240); H.heave = Math.hypot(B().x - m0[0], B().y - m0[1]); H.free = !M().holding;
  Object.assign(M(), { x: B().x, y: B().y + 18, vx: 0, vy: 0, facing: -Math.PI / 2 }); run(20); I.tap('interact'); run(150); H.again = M().holding === B(); I.tap('crouch'); run(120); H.set = !M().holding && B().z < .5; if (M().crouch) { I.tap('crouch'); run(30); }
  // for the picture: the boulder in his arms, walking, time stopped
  I.tap('interact'); run(150); I.hold('up', true); run(40); I.hold('up', false); R.shot = M().holding === B(); g.setView('threequarter'); PG.tool('step');
  return R; });
const WC1 = await word('now.carry.hand'), WC2 = await word('now.carry.arms'), c2 = v => (+v).toFixed(1);
check(cy.kinds === 'hand,arms' && cy.take.at >= 0 && cy.take.holds && cy.take.v > 60 && cy.take.slow > cy.take.v - 3 && cy.take.rig === 'carryHand 1' && cy.take.said === WC1 && cy.take.prompt === 'put_down', `F10: the lantern is taken on the move, at ${Math.round(cy.take.v)} a second and no slower after; it is in his right hand, and the yard says ${WC1} (${cy.take.rig})`);
check(cy.with.sprint > 110 && cy.with.top > 25 && cy.with.crouch && cy.with.holds, `with it he sprints (${Math.round(cy.with.sprint)} a second), jumps (${c2(cy.with.top)} up) and crouches, and it stays in his hand`);
check(cy.down.free && cy.down.d < 16 && cy.down.z < .5 && !cy.down.thrown && cy.down.prompt === 'pick_up' && cy.down.again && cy.down.freeAgain && cy.down.far > 20 && !cy.down.cut, `the use button sets it down at his feet (${c2(cy.down.d)} from him); taken again, the attack button throws it ${c2(cy.down.far)} units and cuts nothing`);
check(cy.home && cy.heavy.holds && cy.heavy.up > 20 && cy.heavy.rig.startsWith('carryArms ') && cy.heavy.said === WC2 && cy.heavy.prompt === 'throw', `the boulder he lifts standing, and it is up in both arms ${cy.heavy.up} steps on; the yard says ${WC2} (${cy.heavy.rig})`);
check(Math.abs(cy.heavy.pace - .55 * cy.heavy.walk) < 1 && Math.abs(cy.heavy.sprint - cy.heavy.pace) < 1 && cy.heavy.top < .01, `with it he goes at ${c2(cy.heavy.pace)} a second, just over half his walk, the sprint button adds nothing and the jump does nothing`);
check(cy.heavy.free && cy.heavy.heave > 10 && cy.heavy.heave < 30 && cy.heavy.again && cy.heavy.set, `the use button heaves it a step ahead (${c2(cy.heavy.heave)} from where he stood), and lifted again, crouch sets it down`);
check(cy.shot && await ev(() => __ed.PG.tools.held), 'the boulder in his arms and time stopped: the picture is of him bearing it, the lantern on the ground beside');
await page.waitForTimeout(400); await shot('10-carry'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the carry\'s picture');
// a thing given and taken (the plan's H2; the engine's 11h: E.handOver). With the lantern in his hand and the villager before him the use button
// gives it: his body plays give and the villager's figure receive, the lantern is in his hand until theirs meet and in the villager's after, and the
// villager holds it at his side. With empty hands the same button takes it back. A pair cut short before the hands meet leaves it the giver's; out
// of reach the button is what it was. (By the game's own steps)
await station('carry');
const gv = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = () => PG.inYard, M = () => Y().mover, V = () => Y().vill, L = () => PG.carry.lantern, R = {};
  const run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), dv = () => Math.hypot(M().x - V().x, M().y - V().y);
  const hand = (rg, at) => { const o = rg.worldOffset(rg.J.handR); return [at.x + o[0], at.y + o[1], o[2]]; }, mine = () => hand(Y().rig, M()), his = () => hand(V().rig, V()), lamp = () => [L().x, L().y, L().z - .8];
  const west = d => { Object.assign(M(), { x: V().x - d, y: V().y, z: 0, vx: 0, vy: 0, facing: 0 }); run(40); };   // (west of the villager, facing him)
  g.setView('topdown');
  // the lantern, taken as the station teaches; then 19 units west of the villager, facing him
  I.hold('up', true); for (let i = 0; i < 400 && !M().holding; i++) { g.advance(1 / 120); if (PG.prompt === 'pick_up') I.tap('interact'); } I.hold('up', false); run(40);
  R.far = (() => { west(25); return PG.prompt; })(); west(19);
  const G = R.give = { prompt: PG.prompt, dv0: dv(), before: 0, after: 0, at: -1, said: '', acts: '', f0: M().facing }; I.tap('interact');
  for (let i = 0; i < 200; i++) { g.advance(1 / 120); const H = PG.hand; if (i === 5) G.acts = [M().rigState().act, H.give, H.take, H.to].join();
    if (H.on && !H.passed) G.before = Math.max(G.before, dist(lamp(), mine())); if (H.passed && G.at < 0) { G.at = i; G.dvAt = dv(); G.meet = dist(mine(), his()); }
    if ((H.passed && i > G.at + 14) || H.has) G.after = Math.max(G.after, dist(lamp(), his())); if (PG.said) G.said = PG.said; }
  Object.assign(G, { has: PG.hand.has, empty: !M().holding, told: V().rig.J.handR[2] < V().rig.J.shR[2] - 3, prompt2: PG.prompt, held: !!L().heldBy && L().heldBy !== M() });
  // taken back, with empty hands, from where he stands
  const T = R.take = { at: -1, said: '', after: 0, f0: M().facing, acts: '' }; I.tap('interact');
  for (let i = 0; i < 220; i++) { g.advance(1 / 120); const H = PG.hand; if (i === 5) T.acts = [M().rigState().act, H.give, H.take, H.to].join(); if (H.passed && T.at < 0) { T.at = i; T.said = PG.said; }
    if (T.at >= 0 && i > T.at + 14) T.after = Math.max(T.after, dist(lamp(), mine())); }
  Object.assign(T, { holds: M().holding === L(), has: PG.hand.has, rig: M().rigState().carryHand, turn: Math.abs(M().facing - T.f0), prompt: PG.prompt });
  // cut short before the hands meet: it is his still
  west(14); I.tap('interact'); run(8); const C = R.cut = { on: PG.hand.on, passed: PG.hand.passed }; M().does('give').cancel(); run(60); Object.assign(C, { holds: M().holding === L(), has: PG.hand.has, said: PG.said, over: !PG.hand.on });
  // given from close by: he is eased back to where the hands meet
  west(8.5); const N = R.near = { dv0: dv() }; I.tap('interact'); for (let i = 0; i < 200; i++) { g.advance(1 / 120); if (PG.hand.passed && !N.dv) N.dv = dv(); } N.has = PG.hand.has;
  // out of reach with empty hands the button is the talk it was; and a reset point lets the villager's hand go of it
  west(24); const O = R.out = { prompt: PG.prompt }; I.tap('interact'); run(30); O.said = PG.said; O.has = PG.hand.has; run(400);
  PG.spot('carry'); run(20); O.home = Math.hypot(L().x - L().home[0], L().y - L().home[1]) < .01 && !PG.hand.has && !L().heldBy;
  // for the picture: given again, time stopped as the lantern crosses from his hand to the villager's
  I.hold('up', true); for (let i = 0; i < 400 && !M().holding; i++) { g.advance(1 / 120); if (PG.prompt === 'pick_up') I.tap('interact'); } I.hold('up', false); run(40); west(14); I.tap('interact');
  for (let i = 0; i < 200 && !PG.hand.passed; i++) g.advance(1 / 120); run(5); R.shot = PG.hand.on && PG.hand.passed; g.setView('threequarter'); PG.tool('step');
  return R; });
const WG1 = await word('say.handed'), WG2 = await word('say.taken_back'), gv1 = v => (+v).toFixed(1);
check(gv.far === 'put_down' && gv.give.prompt === 'give' && gv.give.acts === 'give,give out,receive out,vill' && gv.give.before < 2.5, `H2: 25 units from the villager the use button sets the lantern down, as it did; 19 from him it gives it: his body plays give and the villager's figure receive, the lantern in his hand until theirs meet (never more than ${gv1(gv.give.before)} from it)`);
check(gv.give.at > 20 && gv.give.at < 40 && Math.abs(gv.give.dvAt - 13.3) < 1.2 && gv.give.meet < 4 && gv.give.said === WG1, `the hands meet a quarter of a second on (step ${gv.give.at}), ${gv1(gv.give.meet)} apart: he has been eased from ${gv1(gv.give.dv0)} units to ${gv1(gv.give.dvAt)}, an arm and a half; the yard says ${WG1}`);
check(gv.give.has && gv.give.empty && gv.give.held && gv.give.after < 1 && gv.give.told && gv.give.prompt2 === 'take_back', `from then it is in the villager's hand (never more than ${gv1(gv.give.after)} from it) and he holds it at his side; the hero's hands are empty and the button now takes it back`);
check(gv.take.acts === 'receive,give out,receive out,hero' && gv.take.said === WG2 && gv.take.holds && !gv.take.has && gv.take.rig === 1 && gv.take.turn < .01 && gv.take.after < 4 && gv.take.prompt === 'give', `taken back: the villager gives and his body receives, the yard says ${WG2}, and he carries it in one hand again, facing as he did (the lantern never more than ${gv1(gv.take.after)} from his hand on its way to his side)`);
check(gv.cut.on && !gv.cut.passed && gv.cut.over && gv.cut.holds && !gv.cut.has, 'a give cut short before the hands meet leaves the lantern his');
check(gv.near.has && Math.abs(gv.near.dv - 13.3) < 1.2, `given from ${gv1(gv.near.dv0)} units, too near for two arms, he is eased back to ${gv1(gv.near.dv)} as the hands go out`);
check(gv.out.prompt === 'talk' && gv.out.has && gv.out.home, 'out of reach with empty hands the button is the talk it was, and the villager keeps the lantern; a reset point puts it back at its place');
check(gv.shot && await ev(() => __ed.PG.tools.held), 'the lantern between his hand and the villager\'s and time stopped: the picture is of the two, arms out to one another');
await page.waitForTimeout(400); await shot('10-give'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the give\'s picture');

}
// ---- 10k. what moves him (the plan's G4, the body's forces): a gust with a rock to stand behind, a belt, a current ----
if (await part('10k')) {
// In the yard's north-east corner a gust blows from the east along a strip, 2.2 seconds in every five while he is on it. Standing in it he is blown
// back at a slow walk's pace, braced, a forearm before his face; crouched he gives less; a jump is carried downwind; behind the rock he is in the lee.
// South of the strip a belt carries him east at 50: a jolt as he steps on, then the ride, and a jump along it is longer by the belt's speed. In the
// channel south of the pond the water runs south at 30 and takes a swimmer, afloat or under. (By the game's own steps)
await ev(() => { __ed.PG.spot('wind'); __ed.game.setView('topdown'); }); await standing(); await station('wind');
const fw = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, T = 16, R = { forces: M().forces === true, said: [] };
  const run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } }, until = (fn, n = 900) => { for (let i = 0; i < n; i++) { if (fn()) return i; run(1); } return -1; };
  const gale = () => PG.forces.gale.blowing, gust = col => { PG.spot('wind'); run(2); if (col) M().x = col * T + 8; return until(gale); };
  const hop = () => { const x0 = M().x; I.tap('jump'); for (let i = 0; i < 200; i++) { I.hold('jump', i < 30); run(1); if (i > 10 && M().onGround) break; } I.hold('jump', false); return M().x - x0; };
  const go = (keys, n) => { keys.forEach(k => I.hold(k, true)); run(40); const x0 = M().x; run(n); keys.forEach(k => I.hold(k, false)); const d = M().x - x0; run(20); return d; };
  g.setView('topdown');
  // a gust: standing in it, facing it, from its first step to the next gust
  const n0 = PG.forces.gale.gusts, W = R.stand = { calm: gust(), wind: PG.forces.wind, x0: M().x }; run(60); const st = M().rigState();
  Object.assign(W, { half: M().x - W.x0, by: M().forceBy, force: M().force, brace: st.brace, braceBy: st.braceBy, dir: st.braceDir, arm: st.faceArm, carried: M().carried[0] });
  W.len = 60 + until(() => !gale()); Object.assign(W, { blown: M().x - W.x0, col: M().x / T, still: PG.forces.wind }); run(30); W.rest = M().force; W.next = 30 + until(gale); W.gusts = PG.forces.gale.gusts - n0;
  // crouched in it; running and sprinting into it, and running with it
  gust(); I.tap('crouch'); run(30); const xl = M().x, low = !!M().crouch; run(60); R.low = { is: low, half: M().x - xl }; I.tap('crouch'); run(20); R.low.up = !M().crouch;
  gust(76); R.into = go(['right'], 60); gust(76); R.sprint = go(['right', 'sprint'], 60); gust(81); R.along = go(['left'], 40);
  // a jump on the spot in the gust
  gust(); run(20); R.hop = hop();
  // behind the rock: east from the reset point to it, and there through a gust; then a row north of it, where the lane is open
  PG.spot('wind'); run(2); I.hold('right', true); const L = R.lee = { n: until(() => M().lee > .9, 600) }; I.hold('right', false); const xr = M().x; run(150);
  Object.assign(L, { col: xr / T, moved: M().x - xr, lee: M().lee, force: M().force, on: gale(), brace: M().rigState().brace || 0 }); M().y = 24; run(40); R.open = { lee: M().lee, by: M().forceBy, on: gale() };
  // off the strip the air is still; and a reset point ends a gust
  gust(); run(30); const O = R.off = { on: gale() }; M().y = 4.5 * T; run(2); O.wind = PG.forces.wind; O.off = !gale(); run(40); O.force = M().force;
  gust(); run(30); PG.spot('wind'); run(1); R.reset = { wind: PG.forces.wind, off: !gale() };
  // for the picture: in a gust, facing it, time stopped
  gust(); run(70); R.shot = gale() && M().rigState().faceArm > .9; g.setView('threequarter'); PG.tool('step');
  return R; });
const FWW = await word('now.wind'), FWL = await word('now.lee'), wf = v => (+v).toFixed(1), wf2 = v => (+v).toFixed(2);
check(fw.forces && fw.stand.calm > 55 && fw.stand.calm < 80 && fw.stand.wind && fw.stand.wind[0] === -180 && fw.stand.wind[1] === 0 && fw.said.includes(FWW), `G4: the yard's new body minds what moves it; on the windy strip the air is still for ${wf2(fw.stand.calm / 120)} of a second, then a gust blows from the east (the map's wind is -180, 0) and the yard says ${FWW}`);
check(fw.stand.half < -12 && fw.stand.half > -20 && fw.stand.by === 'wind' && fw.stand.force > .8 && Math.abs(fw.stand.carried + 36) < 1, `standing in it he is blown back ${wf(-fw.stand.half)} units in its first half second, then at ${wf(-fw.stand.carried)} a second, a slow walk's pace: pushed at ${wf2(fw.stand.force)} of all a wind can`);
check(fw.stand.brace > .8 && fw.stand.braceBy === 'wind' && Math.abs(Math.abs(fw.stand.dir) - Math.PI) < .1 && fw.stand.arm > .9, `his figure is told he braces against a wind (${wf2(fw.stand.brace)}) that pushes him straight back, a forearm up before his face (${wf2(fw.stand.arm)})`);
check(Math.abs(fw.stand.len - 264) < 6 && fw.stand.still === null && fw.stand.rest < .05 && fw.stand.blown < -70 && fw.stand.col > 75.4 && Math.abs(fw.stand.next - 336) < 6 && fw.stand.gusts === 2, `the gust blows ${wf2(fw.stand.len / 120)} seconds and has him ${wf(-fw.stand.blown)} units back, at column ${wf(fw.stand.col)}, clear of the wall at the strip's west end; then ${wf2(fw.stand.next / 120)} seconds of still air, and the next`);
check(fw.low.is && fw.low.up && fw.low.half < 0 && fw.low.half > fw.stand.half + 5, `crouched he gives ${wf(-fw.low.half)} units in half a second, against ${wf(-fw.stand.half)} standing`);
check(fw.into > 20 && fw.into < 30 && fw.sprint > fw.into + 10 && fw.along < -38, `running into it he gains ${wf(fw.into)} units in half a second (42.5 in still air) and sprinting ${wf(fw.sprint)}; running with it he covers ${wf(-fw.along)} in a third of a second`);
check(fw.hop < -40, `a jump on the spot in the gust comes down ${wf(-fw.hop)} units downwind`);
check(fw.lee.n > 0 && fw.lee.on && fw.lee.lee > .95 && Math.abs(fw.lee.moved) < 3 && fw.lee.force < .05 && fw.lee.brace < .05 && fw.said.includes(FWL), `behind the rock (column ${wf(fw.lee.col)}) the yard says ${FWL}: through the gust he moves ${wf(Math.abs(fw.lee.moved))} and braces against nothing`);
check(fw.open.on && fw.open.lee < .1 && fw.open.by === 'wind', 'a row north of the rock, where the lane is open, the gust has him again');
check(fw.off.on && fw.off.wind === null && fw.off.off && fw.off.force < .05 && fw.reset.wind === null && fw.reset.off, 'a step off the strip and the air is still (a map has one wind: the yard sets it by where he is), and a reset point ends a gust');
check(fw.shot && await ev(() => __ed.PG.tools.held), 'in a gust and time stopped: the picture is of him leaning into it, a forearm before his face');
await page.waitForTimeout(400); await shot('10-wind'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the wind\'s picture');
await ev(() => { __ed.PG.spot('belt'); __ed.game.setView('topdown'); }); await standing(); await station('belt');
const fb = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, map = PG.inYard.map, T = 16, K = PG.forces.belt, R = { said: [], at: map.carryAt((K.c0 + .5) * T, (K.r0 + .5) * T).join(), beside: map.carryAt((K.c0 + .5) * T, (K.r0 - .5) * T).join() };
  const run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } }, until = (fn, n = 900) => { for (let i = 0; i < n; i++) { if (fn()) return i; run(1); } return -1; };
  const hop = () => { const x0 = M().x; I.tap('jump'); for (let i = 0; i < 200; i++) { I.hold('jump', i < 30); run(1); if (i > 10 && M().onGround) break; } I.hold('jump', false); return M().x - x0; };
  const put = (x, y) => { Object.assign(M(), { x, y, z: 0, vx: 0, vy: 0, facing: 0 }); run(10); }, sp = () => Math.hypot(M().vx, M().vy);
  g.setView('topdown');
  // onto it from the reset point: the jolt, then the ride, to its end
  const S = R.step = { jolt: 0, by: null }; I.hold('right', true); S.n = until(() => M().x >= K.c0 * T, 300); for (let i = 0; i < 40; i++) { run(1); const st = M().rigState(); if ((st.brace || 0) > S.jolt) { S.jolt = st.brace; S.by = st.braceBy; } } I.hold('right', false); run(60);
  const x0 = M().x; run(60); Object.assign(S, { ride: (M().x - x0) * 2, carried: M().carried.join(), own: sp(), brace: M().rigState().brace || 0 });
  S.end = until(() => M().carried[0] === 0 && M().x > K.c1 * T, 900); run(60); S.off = { col: M().x / T, v: sp() };
  // a running jump along it, against the same on the grass beside it; and a run against it
  const leap = y => { put(K.c0 * T + 4, y); I.hold('right', true); run(45); const d = hop(); I.hold('right', false); run(30); return d; };
  R.jump = { belt: leap((K.r0 + 1) * T), grass: leap((K.r0 - .5) * T) };
  put((K.c1 + 1) * T - 4, (K.r0 + 1) * T); I.hold('left', true); run(60); const x1 = M().x; run(60); I.hold('left', false); R.against = M().x - x1; run(20);
  return R; });
const FWB = await word('now.on_belt');
check(fb.at === '50,0' && fb.beside === '0,0' && fb.step.n > 0 && fb.step.jolt > .5 && fb.step.by === 'belt' && fb.said.includes(FWB), `the belt's floor carries east at 50, by the map's table; as he steps onto it his figure is told of the jolt (brace ${wf2(fb.step.jolt)}, by a belt) and the yard says ${FWB}`);
check(Math.abs(fb.step.ride - 50) < 1 && fb.step.carried === '50,0' && fb.step.own < 1 && fb.step.brace < .1, `standing on it he rides at ${wf(fb.step.ride)} a second with no speed of his own, braced against nothing once he goes as it does`);
check(fb.step.end > 0 && fb.step.off.v < 1 && fb.step.off.col >= 84 && fb.step.off.col < 84.6, `it sets him down on the grass at its east end (column ${wf(fb.step.off.col)})`);
check(fb.jump.belt > fb.jump.grass + 24 && fb.jump.belt < fb.jump.grass + 34, `a running jump along it flies ${wf(fb.jump.belt)} units against ${wf(fb.jump.grass)} on the grass beside it: he leaves it with its speed`);
check(fb.against < -14 && fb.against > -21, `running against it he makes ${wf(-fb.against)} units in half a second (42.5 on grass)`);
await ev(() => { __ed.PG.spot('current'); __ed.game.setView('topdown'); }); await standing(); await station('current');
const fc = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, map = PG.inYard.map, T = 16, K = PG.forces.stream, R = { said: [], at: map.carryAt((K.c0 + 2.5) * T, (K.r0 + 2.5) * T).join(), pond: map.carryAt((K.c0 + 2.5) * T, (K.r0 - 2.5) * T).join() };
  const run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } }, until = (fn, n = 900) => { for (let i = 0; i < n; i++) { if (fn()) return i; run(1); } return -1; };
  g.setView('topdown'); for (let i = 0; i < 600 && PG.said; i++) g.advance(1 / 120);   // (the belt's last word is off the screen before this station's are listened for)
  // in from the west shore, and the stick let go
  I.hold('right', true); R.in = until(() => !!M().swimming && M().x > (K.c0 + 1.5) * T, 600); I.hold('right', false); run(40);
  const y0 = M().y; run(120); const st = M().rigState(); R.drift = { d: M().y - y0, carried: M().carried.join(), by: M().forceBy, force: M().force, swims: !!M().swimming, brace: st.brace || 0, braceBy: st.braceBy };
  // against it
  I.hold('up', true); run(60); const y1 = M().y; run(120); I.hold('up', false); R.against = M().y - y1;
  // under the surface, the same
  M().y = (K.r0 + .5) * T; run(10); I.hold('crouch', true); run(150); const y2 = M().y, z = M().z; run(120); R.under = { z, d: M().y - y2, uw: M().underwater > 1 }; I.hold('crouch', false); R.up = until(() => !(M().underwater > 0), 600);
  // left to it: it sets him on the sand at the channel's south end
  R.out = { n: until(() => !M().swimming && M().onGround, 1500) }; run(60); Object.assign(R.out, { row: M().y / T, carried: M().carried.join(), v: Math.hypot(M().vx, M().vy) });
  return R; });
const FWC = await word('now.current');
check(fc.at === '0,30' && fc.pond === '0,0' && fc.in > 0 && fc.said.includes(FWC), `the channel's water runs south at 30, cell by cell (the pond north of it is still); as he swims in from the west shore the yard says ${FWC}`);
check(fc.drift.swims && Math.abs(fc.drift.d - 30) < 1 && fc.drift.carried === '0,30' && fc.drift.by === 'water' && fc.drift.force > .3 && fc.drift.braceBy === 'water', `afloat with the stick let go it carries him ${wf(fc.drift.d)} units south in a second: pushed by water at ${wf2(fc.drift.force)}, and his figure is told so`);
check(fc.against < -8 && fc.against > -18, `swimming north against it he makes ${wf(-fc.against)} units in a second`);
check(fc.under.uw && fc.under.z < -30 && Math.abs(fc.under.d - 30) < 1 && fc.up >= 0, `under the surface (${wf(fc.under.z)}) it carries him the same, ${wf(fc.under.d)} in a second`);
check(fc.out.n > 0 && fc.out.row > 18.9 && fc.out.row < 19.4 && fc.out.carried === '0,0' && fc.out.v < 1 && !fc.said.includes(FWB), `left to it he is set on the sand at the channel's south end (row ${wf(fc.out.row)}), on his feet and still`);
await ev(() => { const PG = __ed.PG; PG.spot('current'); Object.assign(PG.inYard.mover, { x: 8.5 * 16, y: 14 * 16, vx: 0, vy: 0 }); }); await page.waitForTimeout(500);
const fcs = await ev(() => { const PG = __ed.PG, m = PG.inYard.mover; return { station: PG.station, swims: !!m.swimming }; });
check(fcs.swims && fcs.station === 'current', 'afloat in the channel the how-to at the foot of the screen is the current\'s, though the rope\'s sign hangs nearer over the same water');

}
// ---- 10l. the chains (the plan's C9 with A3): a landing's roll keeps its speed, and flung off the rope he flies as a dive ----
if (await part('10l')) {
// The yard's new body is made with rollOn and swingDive. Off the drop garden's fourth top a run lands in a roll that is the body's own state, not
// the roll action: 85 a second into it, through it and out of it with the stick held; with the stick let go as he lands he slows through it and
// stands. A jump pressed early in it is not taken; pressed in its last moments he jumps as he comes up. On the rope, let go on the upswing he flies
// as a dive, facing where he flies whatever the stick says, and his feet are under him before the ground; let go with no speed it is a fall. Swung
// north and let go on the upswing he goes into the pond as a dive. (By the game's own steps)
await ev(() => { __ed.PG.spot('drops'); __ed.game.setView('topdown'); }); await standing(); await station('drops');
const ch = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, R = { on: M().rollOn === true && M().swingDive === true, said: [] };
  const sp = () => Math.hypot(M().vx, M().vy), run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } };
  // south off the fourth top, 68 up, with these keys held; o.letGo: the stick let go as he lands; o.jumpAt: jump pressed that far through the roll
  const off = (keys, o = {}) => { Object.assign(M(), { x: 49 * 16, y: 24, z: 68, vx: 0, vy: 0, vz: 0, facing: Math.PI / 2 }); run(30); keys.forEach(k => I.hold(k, true)); const L = { steps: 0, min: 1e9, late: 0, left: false }; let ph = 0, n = 0, jumped = false;
    for (let i = 0; i < 900 && ph < 3; i++) { run(1); const m = M();
      if (ph === 0 && !m.onGround) ph = 1;
      else if (ph === 1 && m.onGround) { ph = 2; Object.assign(L, { landV: sp(), roll: PG.inYard.landing.roll, act: m.action ? m.action.name : null }); if (o.letGo) keys.forEach(k => I.hold(k, false)); }
      if (ph === 2) { if (m.rolling > 0) { L.steps++; L.min = Math.min(L.min, sp()); L.flip = m.rigState().flip; if (m.rolling < .6) L.late = sp(); if (!m.onGround) L.left = true; if (o.jumpAt && !jumped && m.rolling >= o.jumpAt) { I.tap('jump'); jumped = true; } }
        else if (L.steps) { if (n === 0) L.endV = sp(); n++; if (n === 4) L.air = !m.onGround; if (n === 24) { L.after = sp(); ph = 3; } } } }
    keys.forEach(k => I.hold(k, false)); run(120); return L; };
  g.setView('topdown');
  R.run = off(['down']); R.letGo = off(['down'], { letGo: true }); R.sprint = off(['down', 'sprint']); R.early = off(['down'], { jumpAt: .2 }); R.last = off(['down'], { jumpAt: .85 });
  return R; });
const FWR = await word('now.rolling_on'), FWD = await word('now.rope_dive'), cf = v => (+v).toFixed(1), cf2 = v => (+v).toFixed(2);
check(ch.on && ch.run.roll && ch.run.act === null && Math.abs(ch.run.landV - 85) < 1 && ch.run.steps >= 55 && ch.run.steps <= 60 && ch.run.min > 84 && Math.abs(ch.run.endV - 85) < 1 && Math.abs(ch.run.after - 85) < 1 && ch.run.flip > .9 && ch.said.includes(FWR),
  `C9: a run off the fourth top lands at ${cf(ch.run.landV)} a second in a roll that is the body's own state, no action; through its ${cf2(ch.run.steps / 120)} seconds he is never under ${cf(ch.run.min)}, and he is running at ${cf(ch.run.after)} a fifth of a second after it; the yard says ${FWR}`);
check(ch.letGo.roll && ch.letGo.steps >= 55 && ch.letGo.min < 5 && ch.letGo.endV < 5 && ch.letGo.after < 1 && !ch.letGo.air, `with the stick let go as he lands he slows through the roll and is standing as it ends (${cf(ch.letGo.endV)} a second then)`);
check(Math.abs(ch.sprint.landV - 125) < 1 && Math.abs(ch.sprint.late - 125) < 1, `a sprint off it lands at ${cf(ch.sprint.landV)} and is rolling at ${cf(ch.sprint.late)} more than half way through (the hill's foot, 108 units south of the top, meets the last of a sprint's roll)`);
check(!ch.early.left && ch.early.air === false && Math.abs(ch.early.after - 85) < 1 && ch.last.air === true, 'a jump pressed a fifth of the way through the roll is not taken, and he runs on; pressed in its last moments he jumps as he comes up');
await ev(() => { __ed.PG.spot('rope_swing'); __ed.game.setView('topdown'); }); await standing(); await station('rope_swing');
const rd = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, R = { said: [] };
  const sp = () => Math.hypot(M().vx, M().vy), run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } };
  const take = () => { PG.spot('rope_swing'); run(20); I.hold('right', true); for (let i = 0; i < 300 && M().x <= 76; i++) run(1); I.hold('jump', true); for (let i = 0; i < 400 && !M().swinging; i++) run(1); I.hold('jump', false); I.hold('right', false); return !!M().swinging; };
  // swung by the stick, east and west or north and south, until `when`
  const swing = (axis, when) => { const keys = axis === 'y' ? ['down', 'up'] : ['right', 'left']; let ok = false; for (let i = 0; i < 2400 && !ok; i++) { const m = M(), e = (axis === 'y' ? m.vy : m.vx) >= 0; I.hold(keys[0], e); I.hold(keys[1], !e); run(1); ok = i > 100 && !!M().swinging && when(M()); } keys.forEach(k => I.hold(k, false)); return ok; };
  // then let go with jump, and his flight to the ground or the water
  const fling = (axis, when, steer) => { const F = { took: take(), air: 0, dive: 0, last: -1, off: 0, pl: null }; F.ok = swing(axis, when); F.v0 = sp(); I.tap('jump'); if (steer) I.hold(steer, true);
    for (let i = 0; i < 700; i++) { run(1); const m = M(), st = m.rigState(); if (m.swinging) continue; if (m.plunging) F.pl = m.plunging;
      if (!m.onGround && !m.swimming) { F.air++; if (st.dive !== undefined) { F.dive++; F.last = F.air; const a = Math.atan2(m.vy, m.vx); F.off = Math.max(F.off, Math.abs(Math.atan2(Math.sin(m.facing - a), Math.cos(m.facing - a)))); } }
      else { Object.assign(F, { wet: !!m.swimming, v1: sp(), col: m.x / 16, row: m.y / 16 }); break; } }
    if (steer) I.hold(steer, false); for (let i = 0; i < 150; i++) { run(1); if (M().plunging) F.pl = M().plunging; } F.tail = F.air - F.last; return F; };
  g.setView('topdown');
  R.east = fling('x', m => m.vx > 90 && m.vz > 20); R.back = fling('x', m => m.vx > 90 && m.vz > 20, 'left'); R.slow = fling('x', m => Math.abs(m.vx) < 15 && m.z > 30);
  // north, to the pond. The raft crosses it a row south of where he comes down: he takes the rope as it sets out east from the west shore, so that it is at its east end as he flies
  const raft = PG.inYard.raft; let was = raft.x; for (let i = 0; i < 2000; i++) { run(1); const x = raft.x, east = x > was; was = x; if (east && x > 84 && x < 92) break; }
  R.pond = fling('y', m => m.vy < -180 && m.vz > 40);
  // for the picture: flung east again, time stopped in his flight
  take(); swing('x', m => m.vx > 90 && m.vz > 20); I.tap('jump'); run(22); R.shot = M().rigState().dive !== undefined && !M().onGround; g.setView('threequarter'); PG.tool('step');
  return R; });
check(rd.east.took && rd.east.ok && rd.east.v0 > 150 && rd.east.dive > 30 && rd.east.off < .05 && rd.east.tail >= 14 && rd.east.tail <= 21 && !rd.east.wet && Math.abs(rd.east.v1 - rd.east.v0) < 2 && rd.said.includes(FWD),
  `A3: let go of the rope on the upswing at ${cf(rd.east.v0)} a second he flies as a dive for ${rd.east.dive} steps, the yard says ${FWD}, and the word ends ${cf2(rd.east.tail / 120)} of a second before the ground: he lands on his feet east of the channel (column ${cf(rd.east.col)}) with all his speed`);
check(rd.back.ok && rd.back.dive > 30 && rd.back.off < .05 && !rd.back.wet && rd.back.v1 < rd.back.v0 - 50, `with the stick held back against his flight he still faces where he flies, and it brakes him: down at ${cf(rd.back.v1)} a second for ${cf(rd.back.v0)}`);
check(rd.slow.ok && rd.slow.dive === 0 && rd.slow.air > 30, `let go at the top of a swing, with next to no speed (${cf(rd.slow.v0)}), it is a fall: no dive in the ${rd.slow.air} steps of it`);
check(rd.pond.ok && rd.pond.wet && rd.pond.pl === 'dive' && rd.pond.tail === 0 && rd.pond.row < 8.2, `swung north and let go on the upswing he flies to the pond (row ${cf(rd.pond.row)}) and goes in as a dive, the word kept to the surface`);
check(rd.shot && await ev(() => __ed.PG.tools.held), 'flung east and time stopped: the picture is of him in the air off the rope, flat out');
await page.waitForTimeout(400); await shot('10-rope-dive'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the rope dive\'s picture');

}
// ---- 10m. narrow places (the plan's H7, the body's sidle): a shelf too narrow to walk, and a gap too narrow for his shoulders ----
if (await part('10m')) {
// The yard's new body is made with sidle. In the south field a stone shelf 8 deep runs along a wall's south face, 40 up, between two tops: walking
// east off the west top he turns his back to the wall and shuffles along it at 28 a second, the stick along it and a sprint change nothing, and he
// walks on where the east top widens it. He does not step off; the stick held straight out from the wall for a quarter of a second steps him off.
// South of it two stones stand 7 apart: walked into, he turns a shoulder to the gap and goes through at 24 a second, as thin as the gap; he can
// back out, and a jump there is not taken. (By the game's own steps)
await ev(() => { __ed.PG.spot('sidle'); __ed.game.setView('topdown'); }); await standing(); await station('sidle');
const nw = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, S = PG.narrow.shelf, R = { on: M().sidle === true, said: [] };
  const sp = () => Math.hypot(M().vx, M().vy), run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } }, until = (fn, n = 900) => { for (let i = 0; i < n; i++) { if (fn()) return i; run(1); } return -1; };
  const mid = () => { PG.spot('sidle'); run(10); I.hold('right', true); until(() => M().x >= (S.x0 + S.x1) / 2); I.hold('right', false); run(30); };   // (to the shelf's middle, and the stick let go)
  g.setView('topdown');
  // east off the west top, the stick held east: he turns his back to the wall and shuffles
  I.hold('right', true); const A = R.along = { n: until(() => !!M().sidling, 200), x0: M().x }; run(90); const st = M().rigState(), x1 = M().x; run(60);
  Object.assign(A, { v: (M().x - x1) * 2, facing: M().facing, rig: st.sidle, y: M().y, z: M().z, still: !!M().sidling });
  I.hold('sprint', true); const x2 = M().x; run(60); I.hold('sprint', false); A.sprint = (M().x - x2) * 2;
  // to its east end: the top there, and he walks on
  A.end = until(() => !M().sidling, 600); A.endX = M().x; run(12); A.walks = sp(); A.onTop = M().onGround && Math.abs(M().z - S.top) < .5; I.hold('right', false); run(30);
  // standing on it, then west along it
  mid(); const B = R.back = { sidling: !!M().sidling, rig0: M().rigState().sidle, v0: sp() }; I.hold('left', true); run(40); const x3 = M().x; run(60); I.hold('left', false); B.v = (M().x - x3) * 2; B.rig = M().rigState().sidle; run(20);
  // the stick straight out from the wall: a tenth of a second of it and he stays; a quarter of a second and he steps off, and falls
  mid(); const O = R.out = { y0: M().y }; I.hold('down', true); run(12); I.hold('down', false); run(40); O.stays = !!M().sidling && Math.abs(M().y - O.y0) < .5;
  I.hold('down', true); O.n = until(() => !M().sidling, 200); O.fell = until(() => M().onGround && M().z < S.top - 5, 300) >= 0; I.hold('down', false); run(40); O.hurt = !!M().hurt;
  // for the picture: on the shelf's middle, his back to the wall, time stopped
  mid(); R.shot = !!M().sidling; g.setView('threequarter'); PG.tool('step');
  return R; });
const FNS = await word('now.sidling'), FNQ = await word('now.squeezing'), nf = v => (+v).toFixed(1), nf2 = v => (+v).toFixed(2);
check(nw.on && nw.along.n >= 0 && nw.along.n < 60 && Math.abs(nw.along.x0 - 640) < 3 && nw.along.still && Math.abs(nw.along.facing - Math.PI / 2) < .2 && nw.along.rig < -.9 && nw.said.includes(FNS),
  `H7: walking east off the west top onto the shelf he is sidling after ${nw.along.n} steps (the yard says ${FNS}): his back to the wall, facing out (${nf2(nw.along.facing)} radians), and his figure is told he shuffles toward his left hand (${nf2(nw.along.rig)})`);
check(Math.abs(nw.along.v - 28) < 2 && Math.abs(nw.along.sprint - 28) < 2 && Math.abs(nw.along.z - 40) < .5 && Math.abs(nw.along.y - 453) < 1, `he shuffles along it at ${nf(nw.along.v)} a second, 40 up, and a sprint changes nothing (${nf(nw.along.sprint)})`);
check(nw.along.end > 0 && nw.along.endX > 718 && nw.along.endX < 724 && nw.along.walks > 40 && nw.along.onTop, `where the east top widens the shelf (x ${nf(nw.along.endX)}) he turns and walks on, at ${nf(nw.along.walks)} a second a tenth of a second later`);
check(nw.back.sidling && nw.back.v0 < 1 && Math.abs(nw.back.rig0) < .01 && nw.back.rig0 !== 0 && Math.abs(nw.back.v + 28) < 2 && nw.back.rig > .9, `standing on it with the stick let go he is sidling still, and his figure is told so; the stick west shuffles him back at ${nf(-nw.back.v)}, toward his right hand`);
check(nw.out.stays && nw.out.n >= 24 && nw.out.n <= 40 && nw.out.fell && !nw.out.hurt, `the stick straight out from the wall for a tenth of a second and he stays; held, he steps off after ${nf2(nw.out.n / 120)} of a second and drops the 40 to the ground, unhurt`);
check(nw.shot && await ev(() => __ed.PG.tools.held), 'on the shelf\'s middle and time stopped: the picture is of him with his back to the wall');
await page.waitForTimeout(400); await shot('10-sidle'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the shelf\'s picture');
await ev(() => { __ed.PG.spot('squeeze'); __ed.game.setView('topdown'); }); await standing(); await station('squeeze');
const sq = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, G = PG.narrow.gap, R = { said: [], r0: M().r, gx: G.x, y0: G.y + G.len / 2, y1: G.y - G.len / 2 };
  const sp = () => Math.hypot(M().vx, M().vy), run = n => { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); } }, until = (fn, n = 900) => { for (let i = 0; i < n; i++) { if (fn()) return i; run(1); } return -1; };
  g.setView('topdown');
  // into the gap's south mouth with the stick held north, and through: it runs north and south, so that the views that look from the south see him in it
  I.hold('up', true); const T = R.thru = { n: until(() => !!M().squeezing, 200), y: M().y }; run(60); const st = M().rigState(), ya = M().y; run(60);
  Object.assign(T, { v: (ya - M().y) * 2, r: M().r, lead: M().squeezing, rig: st.squeeze, facing: M().facing, x: M().x });
  I.tap('jump'); run(20); T.jump = M().onGround && M().z < .5 && !!M().squeezing;
  T.out = until(() => !M().squeezing, 600); T.outY = M().y; T.rOut = M().r; run(20); T.walks = sp(); I.hold('up', false); run(30);
  // in again, and back out the way he came
  PG.spot('squeeze'); run(10); I.hold('up', true); until(() => !!M().squeezing && M().y < G.y - 8, 400); I.hold('up', false); const B = R.back = { in: !!M().squeezing, y: M().y, lead: M().squeezing }; run(30); B.stands = !!M().squeezing && sp() < 1;
  I.hold('down', true); run(30); const yb = M().y; run(60); B.v = (M().y - yb) * 2; B.same = M().squeezing === B.lead; B.out = until(() => !M().squeezing, 600); I.hold('down', false); run(20); B.outY = M().y; B.r = M().r;
  // for the picture: in the gap's middle, time stopped
  PG.spot('squeeze'); run(10); I.hold('up', true); until(() => !!M().squeezing && M().y < G.y, 400); I.hold('up', false); run(4); R.shot = !!M().squeezing; g.setView('threequarter'); PG.tool('step');
  return R; });
check(sq.thru.n >= 0 && sq.thru.n < 80 && Math.abs(sq.thru.y - sq.y0) < 8 && Math.abs(sq.thru.lead) === 1 && sq.thru.rig === sq.thru.lead && sq.thru.r < 3.6 && sq.thru.r >= 2.9 && Math.abs(Math.sin(sq.thru.facing)) < .25 && sq.said.includes(FNQ),
  `walked into the gap between the stones he is squeezing after ${sq.thru.n} steps (the yard says ${FNQ}): a quarter turn to the gap, a shoulder first, and as thin as it (${nf2(sq.thru.r)} for his ${sq.r0})`);
check(Math.abs(sq.thru.v - 24) < 2 && Math.abs(sq.thru.x - sq.gx) < 1 && sq.thru.jump, `he goes through at ${nf(sq.thru.v)} a second, and a jump pressed in the gap is not taken`);
check(sq.thru.out > 0 && sq.thru.outY < sq.y1 + 4 && sq.thru.outY > sq.y1 - 12 && sq.thru.rOut === sq.r0 && sq.thru.walks > 40, `out of its north mouth (y ${nf(sq.thru.outY)}) he is his own width again and walks on`);
check(sq.back.in && sq.back.stands && sq.back.v > 20 && sq.back.v < 28 && sq.back.same && sq.back.out > 0 && sq.back.outY > sq.y0 - 2 && sq.back.r === sq.r0, `in the gap with the stick let go he stands there, side on; the stick south backs him out the way he came at ${nf(sq.back.v)}, the same shoulder to the stones`);
check(sq.shot && await ev(() => __ed.PG.tools.held), 'in the gap\'s middle and time stopped: the picture is of him side on between the stones, seen from its mouth');
await page.waitForTimeout(400); await shot('10-squeeze'); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after the gap\'s picture');
await ev(() => { __ed.PG.spot('log'); __ed.game.setView('topdown'); }); await standing();

}
// ---- 11. the side course's stations that have an address ----
if (await part('11')) {
console.log('\n11. the side course\'s stations: each at its address, at its reset point, and its move');
await fresh();   // (a page of its own)
// drive(f, arg): a station's move made in the page, frame by frame. f(h, I, S, arg, PG) is called once a frame with his
// body, the input, a bag S that lasts the drive (S.now: the game's clock, in seconds, so a wait is the same on a fast screen
// and a busy machine; S.words: each word as it rises over him) and arg. It holds and taps the actions as a person would
// (I.hold('right', true), I.tap('jump')) and answers undefined to go on, or what it found, which ends the drive (every
// action let go). false: it never answered, in 20 s. A press and what it starts are read in the same frames: a dash is
// over in a fifth of a second, which a look from here could miss
const drive = (f, arg) => ev(([src, a]) => new Promise(done => { const step = new Function('return (' + src + ')')(), I = __ed.game.input, S = { words: [] }, t0 = performance.now();
  const end = r => { for (const k of ['left', 'right', 'up', 'down', 'jump', 'dash']) I.hold(k, false); done(r); };
  (function look() { const w = __ed.PG.said; if (w && S.words[S.words.length - 1] !== w) S.words.push(w);
    S.now = __ed.game.time; if (S.t0 === undefined) S.t0 = S.now;
    let r; try { r = step(__ed.PG.onSide.hero, I, S, a, __ed.PG); } catch (e) { r = { thrown: String(e) }; }
    if (r !== undefined) end(r); else if (performance.now() - t0 > 20000) end(false); else requestAnimationFrame(look); })(); }), [f.toString(), arg === undefined ? null : arg]);
async function sideStation(id, hero = 'wanderer') {
  await open(`playground/side/${hero}/${id}`);
  const q = await ev(id => { const h = __ed.PG.onSide.hero, p = __ed.PG.spots[id]; return { ok: !!p && Math.abs(h.x - p[0]) < 2 && Math.abs(h.z - p[2]) < 1 && h.facing === p[3] && h.onGround, at: [h.x, h.z].map(Math.round).join(', '), sign: __ed.PG.station, hero: __ed.PG.state().hero, scene: __ed.game.sceneName }; }, id);
  check(q.ok && q.sign === id && q.hero === hero && q.scene === 'playside', `#playground/side/${hero}/${id}: he stands at its reset point, facing it, its how-to at the foot (${q.hero} at ${q.at}; station ${q.sign})`);
}
const r0 = v => Math.round(v);
// the ladder (its middle at x 2104, its top 320: the top of the wall jump's east wall) and the planks beside it (their tops
// 112, 160, 208, 256 and 304, from x 2112): west to it, up it to its top, down from the top, a jump off it onto the plank
// at 256, a jump up through the one above, and down and jump through that again
await sideStation('ladder');
const W11 = {}; for (const id of ['now.on_ladder', 'say.up_through', 'say.drop_through', 'now.past_a_run', 'now.rolling', 'now.charging', 'say.charged_dash', 'now.on_ice', 'now.on_belt', 'say.air_jump', 'say.dash', 'now.clinging', 'say.wall_leap', 'now.knocked_back', 'trick.dive', 'trick.slide']) W11[id] = await word(id);   // (the words as they rise over him, read once the page is open)
let m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'to'; I.hold('left', true); }
  if (S.st === 'to' && h.x < 2109) { I.hold('left', false); I.hold('up', true); S.st = 'grab'; }
  if (S.st === 'grab' && h.climbing) { S.st = 'up'; S.x = h.x; S.rungs = h.rigState().rungs; }
  if (S.st === 'up' && !h.climbing && h.onGround) { I.hold('up', false); S.top = h.z; S.t = S.now; S.st = 'rest'; }
  if (S.st === 'rest' && S.now > S.t + .3) { S.crouch = h.crouch; I.hold('down', true); S.st = 'down'; }
  if (S.st === 'down') { if (h.crouching) S.ducked = true; if (h.climbing && h.z < 262) { I.hold('down', false); I.hold('right', true); I.tap('jump'); S.st = 'off'; } }
  if (S.st === 'off' && h.onGround && !h.climbing) return { x: S.x, top: S.top, crouch: S.crouch, ducked: !!S.ducked, z: h.z, plank: !!h.onOneWay, at: h.x, words: S.words, rungs: S.rungs };
});
check(m && m.x === 2104 && m.words.includes(W11['now.on_ladder']), `A9, the ladder: up at it takes hold of it, in its middle, and its word rises (${m && m.words.join(', ')})`);
check(m && m.top === 320, `the stick up climbs it to its top, and he stands on that (${m && m.top}: the wall's top, the way down from the wall jump)`);
check(m && m.rungs === 8, `and on it his state says how far apart its rungs are, for the figure's hands and feet (E4's word: ${m && m.rungs})`);
check(await ev(() => __ed.PG.onSide.hero.plunge === true), 'and the course\'s body has the ways into water on too (E5\'s switch)');
check(m && m.crouch === true && !m.ducked, 'on a ladder\'s top down climbs down it, his crouch on as everywhere (the page once turned it off there: with it on, down crouched and never climbed)');
check(m && m.z === 256 && m.plank && !m.words.includes(W11['say.up_through']), `a jump off the ladder with the stick lands him on a plank (at ${m && r0(m.at)}, ${m && m.z})`);
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'jump'; S.t = S.now; }
  if (S.st === 'jump' && S.now > S.t + .2) { I.hold('jump', true); S.st = 'rise'; }
  if (S.st === 'rise' && !h.onGround && h.vz <= 0) { I.hold('jump', false); S.st = 'fall'; }
  if (S.st === 'fall' && h.onGround) { S.up = h.z; S.plank = !!h.onOneWay; S.t = S.now; S.st = 'duck'; }
  if (S.st === 'duck' && S.now > S.t + .35) { I.hold('down', true); S.t = S.now; S.st = 'press'; }
  if (S.st === 'press' && S.now > S.t + .15) { I.tap('jump'); S.st = 'drop'; }
  if (S.st === 'drop' && h.drop > 0) { I.hold('down', false); S.st = 'land'; }
  if (S.st === 'land' && h.onGround && h.drop <= 0) return { up: S.up, plank: S.plank, z: h.z, words: S.words };
});
check(m && m.up === 304 && m.plank && m.words.includes(W11['say.up_through']), `a plank: a jump from the one below goes up through it and lands on it (${m && m.up}; ${m && m.words.join(', ')})`);
check(m && m.z === 256 && m.words.includes(W11['say.drop_through']), `and down and jump, from a stand, drops through it to the one below (${m && m.z})`);
// the hill (its top 128, its east slope down to the dip one cell to a row, from x 2496 to 2560, the ramp up to the plateau from 2656 to 2752):
// east off its top at a run, down on the slope for a roll, and the stick let go: the roll runs through the dip and is
// spent on the ramp, where he stands up; and from that stand on the slope the stick starts him up it
await sideStation('hill');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'run'; S.fast = 0; I.hold('right', true); S.mom = h.momentum; }
  if (S.st === 'run') { if (h.onGround) S.fast = Math.max(S.fast, h.vx); if (h.x > 2528) { S.was = h.vx; I.hold('down', true); S.st = 'roll'; } }
  if (S.st === 'roll' && h.rolling) { I.hold('down', false); I.hold('right', false); S.low = h.h; S.top = 0; S.st = 'rolling'; }
  if (S.st === 'rolling') { S.top = Math.max(S.top, Math.abs(h.vx)); if (!h.rolling) { S.end = [h.x, h.z, h.h]; S.t = S.now; S.st = 'stood'; } }
  if (S.st === 'stood' && S.now > S.t + .5) { S.rest = h.x; I.hold('right', true); S.t = S.now; S.st = 'up'; }
  if (S.st === 'up' && S.now >= S.t + 1) return { mom: S.mom, fast: S.fast, was: S.was, low: S.low, top: S.top, end: S.end, rest: S.rest, x: h.x, vx: h.vx, words: S.words };
});
check(m && m.mom === true && m.fast > 150 && m.words.includes(W11['now.past_a_run']), `A9, the hill: with momentum the run downhill passes his run speed (${m && r0(m.fast)} a second on the slope, his run 100)`);
check(m && m.low === 14 && m.top >= m.was && m.words.includes(W11['now.rolling']), `down at a run rolls, half his height, and the roll keeps its speed (in at ${m && r0(m.was)}, up to ${m && r0(m.top)})`);
check(m && m.end && m.end[0] > 2656 && m.end[0] < 2752 && m.end[2] === 28, `the roll is spent on the ramp beyond the dip, and there he stands up (at ${m && m.end && r0(m.end[0])}, ${m && m.end && r0(m.end[1])} up)`);
check(m && Math.abs(m.rest - m.end[0]) < 2 && m.x > m.rest + 30, `stood on the slope he stays, and the stick starts him up it (${m && r0(m.x - m.rest)} units in a second; the engine's momentum alone would hold him there)`);
// the dip: down held from a stand, three presses of jump, and down let go: a charged dash, off rolling
await sideStation('dip');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'duck'; I.hold('down', true); S.x = h.x; S.next = S.now + .15; S.taps = 0; S.charge = 0; }
  if (S.st === 'duck' && h.crouching) { S.charge = Math.max(S.charge, h.charge || 0); if (S.now >= S.next) { if (S.taps < 3) { I.tap('jump'); S.taps++; S.next = S.now + .13; } else { S.moved = Math.abs(h.x - S.x); I.hold('down', false); S.st = 'go'; } } }
  if (S.st === 'go' && h.rolling) { S.vx = Math.abs(h.vx); S.st = 'rolling'; }
  if (h.trick) S.trick = h.trick;
  if (S.st === 'rolling' && !h.rolling) return { charge: S.charge, moved: S.moved, vx: S.vx, x: h.x, tall: h.h, trick: S.trick || null, words: S.words };
});
check(m && m.charge > .5 && m.moved < 1 && m.words.includes(W11['now.charging']), `A9, the dip: down held from a stand and jump pressed charges, where he stands (a charge of ${m && m.charge.toFixed(2)}; no jump, no backflip)`);
check(m && m.vx > 180 && m.words.includes(W11['say.charged_dash']) && m.tall === 28 && !m.trick, `and down let go is the charged dash: off rolling at ${m && r0(m.vx)} a second, until the slope has spent it`);
// and momentum is the hill's: at the ladder the same down and jump from a stand is the older course's backflip
check(await ev(() => __ed.PG.spot('ladder') === true && __ed.PG.spot('cliff') === false), 'PG.spot puts him at a station of the course (and a station of the yard\'s is none here)');
m = await drive((h, I, S) => {
  if (!S.st && S.now > S.t0 + .35) { S.mom = h.momentum; I.hold('down', true); S.st = 'duck'; S.t = S.now; }
  if (S.st === 'duck' && S.now > S.t + .15) { I.tap('jump'); S.st = 'flip'; }
  if (S.st === 'flip' && h.trick) return { mom: S.mom, trick: h.trick, charge: h.charge || 0, words: S.words };
});
check(m && m.mom === false && m.trick === 'backflip' && !m.charge, `away from the hill there is no momentum, and down and jump from a stand is the backflip still (${m && m.trick})`);
// the ice (from x 2800 to 2928): onto it at a run and the stick let go: he slides on; and from a stand on it a run is slow to start
await sideStation('ice');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'run'; I.hold('right', true); }
  if (S.st === 'run' && h.x > 2830) { I.hold('right', false); S.x = h.x; S.vx = h.vx; S.t = S.now; S.st = 'slide'; }
  if (S.st === 'slide' && Math.abs(h.vx) < 2) { S.slid = h.x - S.x; S.secs = S.now - S.t; S.t = S.now; I.hold('right', true); S.st = 'start'; }
  if (S.st === 'start' && (h.vx > 90 || h.x > 2920)) return { vx: S.vx, slid: S.slid, secs: S.secs, start: S.now - S.t, words: S.words };
});
check(m && m.vx > 95 && m.slid > 20 && m.words.includes(W11['now.on_ice']), `A9, the ice: a run let go on it slides on (${m && m.slid.toFixed(1)} units from ${m && r0(m.vx)} a second, in ${m && m.secs.toFixed(2)} s; on the ground it is under 6)`);
check(m && m.start > .45, `and from a stand on it a run is slow to start (${m && m.start.toFixed(2)} s to 90 a second; on the ground a tenth)`);
// the belt (from x 2960 to 3088, carrying east at 60 a second): onto it and the stick let go: it carries him, standing;
// then the stick against it: a run over the ground at his speed less the belt's
await sideStation('belt');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'on'; I.hold('right', true); }
  if (S.st === 'on' && h.x > 2975) { I.hold('right', false); S.t = S.now; S.st = 'settle'; }
  if (S.st === 'settle' && S.now > S.t + .35) { S.x = h.x; S.own = h.vx; S.t = S.now; S.st = 'ride'; }
  if (S.st === 'ride' && S.now >= S.t + .8) { S.rode = (h.x - S.x) / (S.now - S.t); I.hold('left', true); S.t = S.now; S.st = 'turn'; }
  if (S.st === 'turn' && S.now > S.t + .4) { S.x = h.x; S.t = S.now; S.st = 'against'; }
  if (S.st === 'against' && S.now >= S.t + .6) return { own: S.own, rode: S.rode, back: (S.x - h.x) / (S.now - S.t), vx: h.vx, words: S.words };
});
check(m && Math.abs(m.own) < 1 && Math.abs(m.rode - 60) < 6 && m.words.includes(W11['now.on_belt']), `A9, the belt: it carries him as he stands (${m && m.rode.toFixed(1)} units a second, his own speed ${m && r0(m.own)})`);
check(m && Math.abs(m.vx + 100) < 2 && Math.abs(m.back - 40) < 6, `and against it his run covers less ground (${m && m.back.toFixed(1)} units a second at his full run of 100)`);
// and the air jump is its gap's: here, west of it, a second press at a jump's top is no jump
m = await drive((h, I, S) => {
  if (!S.st && S.now > S.t0 + .1) { S.aj = h.airJumps; I.hold('jump', true); S.st = 'rise'; }
  if (S.st === 'rise' && !h.onGround && h.vz <= 0) { I.hold('jump', false); S.top = h.z; S.t = S.now; S.st = 'let'; }
  if (S.st === 'let' && S.now > S.t + .03) { I.hold('jump', true); S.high = 0; S.st = 'again'; }
  if (S.st === 'again') { S.high = Math.max(S.high, h.z); if (h.onGround) return { aj: S.aj, top: S.top, high: S.high, words: S.words }; }
});
check(m && m.aj === 0 && m.high <= m.top + .5 && !m.words.includes(W11['say.air_jump']), `away from its gap a second press in the air is no jump (a jump's top ${m && r0(m.top)}, no higher after it)`);
// the air jump's gap (from x 3152 to 3248, the plateau 112 up). First, the dash is the low gap's: here the dash button in the
// air is the older course's dive, and its slide (west from the reset point, away from the gap)
await sideStation('airjump');
m = await drive((h, I, S) => {
  if (!S.st && S.now > S.t0 + .15) { S.d = h.dash; I.hold('left', true); I.hold('jump', true); S.st = 'rise'; }
  if (S.st === 'rise' && !h.onGround && h.vz < 60) { I.hold('jump', false); I.tap('dash'); S.st = 'dive'; }
  if (S.st === 'dive') { if (h.trick === 'dive') S.dove = true; if (h.dashing > 0) S.dashed = true; if (h.trick === 'slide') { I.hold('left', false); S.st = 'slide'; } }
  if (S.st === 'slide' && !h.trick) return { d: S.d, dove: !!S.dove, dashed: !!S.dashed, words: S.words };
});
check(m && m.d === 0 && m.dove && !m.dashed && m.words.includes(W11['trick.dive']) && m.words.includes(W11['trick.slide']), `away from the low gap the dash button in the air is the dive, and its slide (${m && m.words.join(', ')})`);
// then a jump at the gap's edge, a second at the first's top, and he is across
await ev(() => { __ed.PG.spot('airjump'); }); await page.waitForTimeout(300);
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'run'; I.hold('right', true); S.aj = h.airJumps; }
  if (S.st === 'run' && h.x > 3144) { I.hold('jump', true); S.st = 'rise'; }
  if (S.st === 'rise' && !h.onGround && h.vz <= 0) { I.hold('jump', false); S.top = h.z; S.at = h.x; S.t = S.now; S.st = 'let'; }
  if (S.st === 'let' && S.now > S.t + .03) { I.hold('jump', true); S.high = 0; S.st = 'again'; }
  if (S.st === 'again') { if (h.vz > 100) S.rose = true; S.high = Math.max(S.high, h.z); if (h.hanging) S.hung = true; if (h.onGround) return { aj: S.aj, top: S.top, at: S.at, rose: !!S.rose, high: S.high, hung: !!S.hung, x: h.x, z: h.z, words: S.words }; }
});
check(m && m.aj === 1 && m.rose && m.high > m.top + 20 && m.words.includes(W11['say.air_jump']), `A9, the air jump: at its gap a second press at a jump's top is a second jump (the first's top ${m && r0(m.top)}, the second's ${m && r0(m.high)})`);
check(m && m.x > 3248 && m.z === 112 && !m.hung, `and it takes him over the gap, which one jump does not cross (down at ${m && r0(m.x)}, the far edge 3248)`);
// the dash's gap (from x 3344 to 3392 under a roof, its far side level with the near one, 112 up): at a run the dash
// button, in the last cell before the edge, and he flies level over it and lands on the far side
await sideStation('dash');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'run'; I.hold('right', true); S.d = h.dash; }
  if (S.st === 'run' && h.x > 3336) { I.tap('dash'); S.st = 'dash'; S.low = 1e9; }
  if (S.st === 'dash') { if (h.dashing > 0) { S.dashed = true; S.fast = Math.max(S.fast || 0, h.vx); if (!h.onGround) S.low = Math.min(S.low, h.z); S.far = h.x; } if (h.trick) S.trick = h.trick; if (h.hanging) S.hung = true; if (S.dashed && h.onGround && h.dashing <= 0 && h.x > 3392) return { d: S.d, fast: S.fast, low: S.low, far: S.far, x: h.x, z: h.z, hung: !!S.hung, trick: S.trick || null, words: S.words }; }
});
check(m && m.d === 260 && m.fast === 260 && !m.trick && m.words.includes(W11['say.dash']), `A9, the dash: at its gap the dash button is a dash, not the dive (${m && r0(m.fast)} a second)`);
check(m && m.low > 111 && m.far > 3370 && m.x > 3392 && m.z === 112 && !m.hung, `it flies level over the gap (no lower than ${m && m.low.toFixed(1)} while it lasts, to x ${m && r0(m.far)}), and he lands on its far side, level with the near one (${m && r0(m.x)}, ${m && m.z})`);
// begun a cell and more before the edge the dash is spent over the gap: he catches the far lip, and up climbs out
await sideStation('dash');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'run'; I.hold('right', true); }
  if (S.st === 'run' && h.x > 3312) { I.tap('dash'); S.st = 'dash'; }
  if (S.st === 'dash' && h.hanging) { I.hold('right', false); S.hang = [h.x, h.z]; I.hold('up', true); S.st = 'up'; }
  if (S.st === 'up' && h.onGround && !h.hanging) return { hang: S.hang, x: h.x, z: h.z };
});
check(m && m.hang && m.hang[0] > 3380 && m.hang[0] < 3392 && m.x > 3392 && m.z === 112, `begun too soon it falls short of the far side: he catches its lip and climbs out (hung at ${m && m.hang && r0(m.hang[0])}, out at ${m && r0(m.x)}, ${m && m.z})`);
// the wall (the course's east end, its face at x 3520): a jump at it with the stick held to it: he clings, and stays; a jump
// press leaps off it
await sideStation('cling');
m = await drive((h, I, S) => {
  if (!S.st) { S.st = 'run'; I.hold('right', true); S.wc = h.wallCling; }
  if (S.st === 'run' && h.x > 3490) { I.hold('jump', true); S.st = 'jump'; }
  if (S.st === 'jump' && h.clinging) { I.hold('jump', false); S.z = h.z; S.t = S.now; S.st = 'cling'; }
  if (S.st === 'cling' && S.now >= S.t + 1) { S.held = h.clinging && Math.abs(h.z - S.z) < .01 && h.vz === 0; S.slid = !!h.wallSliding; I.hold('jump', true); S.st = 'leap'; }
  if (S.st === 'leap' && !h.clinging) { S.vx = h.vx; S.vz = h.vz; I.hold('right', false); S.t = S.now; S.st = 'down'; }
  if (S.st === 'down' && S.now > S.t + .2) I.hold('jump', false);
  if (S.st === 'down' && h.onGround) return { wc: S.wc, z: S.z, held: S.held, slid: S.slid, vx: S.vx, vz: S.vz, x: h.x, words: S.words };
});
check(m && m.wc === true && m.z > 100 && m.held && !m.slid && m.words.includes(W11['now.clinging']), `A9, the wall cling: a jump at the east wall with the stick held to it takes hold, and a second on he is where he took hold (${m && r0(m.z)} up, no slide)`);
check(m && m.vx < -60 && m.vz > 150 && m.words.includes(W11['say.wall_leap']), `and a jump press leaps off it (away at ${m && r0(-m.vx)} a second, up at ${m && r0(m.vz)}; ${m && m.words.join(', ')})`);
// the older shaft, and the band's word for a knock: a wall jump there (and the leap off the east wall above) takes the
// stick from him for a moment by the stun a knock uses, and until this change the band said KNOCKED BACK at every one.
// A knock still says it (a hit from his east side)
m = await drive((h, I, S) => {
  if (!S.st) { h.x = 2040; h.z = 64; h.vx = h.vz = 0; S.st = 'stand'; S.t = S.now; }
  if (S.st === 'stand' && S.now > S.t + .3 && h.onGround) { I.hold('right', true); I.hold('jump', true); S.st = 'jump'; }
  if (S.st === 'jump' && !h.onGround && h.hitWall) { I.hold('jump', false); S.t = S.now; S.st = 'at'; }
  else if (S.st === 'at' && S.now > S.t + .06) { I.tap('jump'); S.t = S.now; S.st = 'kick'; }
  else if (S.st === 'kick' && !h.onGround && h.vx < -50) { S.stun = h.stun; S.vx = h.vx; I.hold('right', false); S.t = S.now; S.st = 'fly'; }
  else if (S.st === 'kick' && S.now > S.t + 3) return { missed: true, words: S.words };
  else if (S.st === 'fly' && S.now > S.t + .4) { S.before = S.words.slice(); h.knock({ x: h.x + 10 }, {}); S.t = S.now; S.st = 'hit'; }
  if (S.st === 'hit' && S.now > S.t + .3) return { stun: S.stun, vx: S.vx, before: S.before, words: S.words };
});
check(m && !m.missed && m.stun > 0 && m.vx < 0 && !m.before.includes(W11['now.knocked_back']), `a wall jump in the shaft raises no KNOCKED BACK (off the east wall at ${m && r0(-m.vx)} a second, the stick taken for ${m && m.stun && m.stun.toFixed(2)} s; ${m && (m.before || m.words).join(', ')})`);
check(m && m.words.includes(W11['now.knocked_back']), 'and a knock still does');
// a sign's plate is left out while it would be drawn over him, on the course as in the yard (until this change the course
// looked for him where the yard's hero was last drawn, so a plate crossed his figure as he jumped by it). The cling's
// sign is 51 over its floor: standing under it he is clear of it, and a jump (56) puts his feet through it
await ev(() => __ed.PG.spot('cling'));
m = await drive((h, I, S, a, PG) => {
  if (!S.st) { S.st = 'walk'; I.hold('right', true); S.seen = false; }
  if (S.st === 'walk' && h.x > 3484) { I.hold('right', false); S.t = S.now; S.st = 'stand'; }
  if (S.st === 'stand' && S.now > S.t + .4) { S.stood = PG.platesOverHim.includes('cling'); S.x = h.x; I.hold('jump', true); S.st = 'jump'; }
  if (S.st === 'jump') { if (PG.platesOverHim.includes('cling')) S.seen = true; if (!h.onGround && h.vz < 0) I.hold('jump', false); if (h.onGround && S.now > S.t + 1) return { stood: S.stood, seen: S.seen, x: S.x, clung: !!h.clinging }; }
});
check(m && m.stood === false && m.seen === true, `a sign's plate is not drawn over him on the course: under the cling's sign (at ${m && r0(m.x)}) it shows, and is left out as a jump takes him up through it`);
// the addresses: another hero's stands him there too; a name that is no station of the course opens it at its start; and
// the course's eight names are what PG.spots holds here
await sideStation('dip', 'codex');
await open('playground/side/wanderer/cliff');
s = await ev(() => { const h = __ed.PG.onSide.hero; return { x: h.x, z: h.z, names: Object.keys(__ed.PG.spots).join(' '), hero: __ed.PG.state().hero }; });
check(Math.abs(s.x - 64) < 2 && s.z === 64 && s.hero === 'wanderer', `a name that is no station of the course (cliff, the yard's) opens it at its start (${r0(s.x)}, ${s.z})`);
check(s.names === 'ladder hill dip ice belt airjump dash cling', `PG.spots holds the course's stations on the course (${s.names})`);

}
// ---- 12. one readied thing, the quick slots and the two wheels ----
if (await part('12')) {
console.log('\n12. one readied thing, the quick slots and the two wheels (Part F: F1, F2)');
await open('playground');
const yard = () => ev(() => { const Y = __ed.PG.inYard, m = Y.mover; return { ready: Y.ready, gesture: Y.gesture, things: Y.wheels.things.open, lit: Y.wheels.things.i, gestures: Y.wheels.gestures.open, x: m.x, y: m.y, blade: !!Y.blade.state, bow: Y.bow.st, arrows: Y.arrows.length, said: __ed.PG.said, hero: __ed.PG.state().hero }; });
const W12 = {}; for (const id of ['say.ready.sword', 'say.ready.bow', 'say.ready.away', 'say.ready.fists', 'gesture.wave', 'say.stow.back', 'say.stow.hip']) W12[id] = await word(id);
const says = (id, what) => until(w => __ed.PG.said === w, W12[id], what);
let y = await yard();
check(y.ready === 'sword' && !y.things && !y.gestures, `a visit begins with the sword in his hand (${y.ready})`);
const slotKeys = await ev(() => { const m = __ed.game.input.map; return ['slot1', 'slot2', 'slot3', 'slot4'].map(a => (m[a] || []).filter(c => !c.startsWith('Act:')).join('+')).join(' '); });
check(slotKeys === 'Digit1+Pad12 Digit2+Pad15 Digit3+Pad13 Digit4+Pad14' && await ev(() => __ed.game.input.dpadSlots === true && !['up', 'down', 'left', 'right'].some(a => __ed.game.input.map[a].some(c => /^Pad1[2-5]$/.test(c)))), `the four slots are the keys 1 to 4 and the d-pad's up, right, down and left, and the d-pad walks nobody (${slotKeys})`);
await page.keyboard.press('Digit2');
check(await until(() => __ed.PG.inYard.ready === 'bow', null, 'the bow readied') && await says('say.ready.bow', 'the bow\'s word'), '2 readies the bow, and its word rises');
y = await yard(); check(!y.blade && !y.bow && y.arrows === 0, 'readying uses nothing: no cut, no arrow');
await page.waitForTimeout(350);   // (the bow comes into his hand)
await page.keyboard.press('KeyJ');
let arrow = await got(() => { const Y = __ed.PG.inYard, q = Y.arrows[0]; return q ? { pw: q.pw, blade: !!Y.blade.state } : false; }, null, 'a tapped shot');
check(arrow && arrow.pw < .5 && !arrow.blade, `J tapped, the bow in hand, shoots at once: a quick arrow and no cut (its strength ${arrow && arrow.pw.toFixed(2)})`);
await quiet();
await page.keyboard.down('KeyJ');
const drawn = await until(() => __ed.PG.inYard.bow.k > .98, null, 'a full draw'); y = await yard(); await shot('12-bow');
await page.keyboard.up('KeyJ');
arrow = await got(() => { const q = __ed.PG.inYard.arrows[0]; return q ? { pw: q.pw } : false; }, null, 'the drawn shot');
check(drawn && y.arrows === 0 && arrow && arrow.pw > .9, `J held draws it, and let go at full draw the arrow flies hard (its strength ${arrow && arrow.pw.toFixed(2)})`);
await quiet();
await page.keyboard.press('Digit1');
check(await until(() => __ed.PG.inYard.ready === 'sword', null, 'the sword readied') && await says('say.ready.sword', 'the sword\'s word'), '1 readies the sword');
await page.keyboard.press('KeyJ');
check(await until(() => !!__ed.PG.inYard.blade.state && !__ed.PG.inYard.arrows.length, null, 'a cut with the sword readied'), 'and J cuts again');
await quiet();
await page.keyboard.press('Digit3');
check(await until(() => __ed.PG.inYard.ready === 'away', null, 'his hands free') && await says('say.ready.away', 'the word for put away'), '3 puts it away: his hands are free');
// F11 (what #430 asks of the playground): putting it away and drawing it are his body's own, by his right hand while his legs go on; put away
// again, it moves between his hip and his back; and the attack's draw is at once, since its cut is on the same press. (By the game's own steps)
const bd = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = () => PG.inYard, M = () => Y().mover, R = {}, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy);
  run(120); R.away = { sheathed: M().sheathed === true, rig: M().rigState().sheathe === true, stow: Y().rig.o.stow || 'hip' };   // (the press above, a second on)
  I.tap('slot3'); run(4); R.back = { said: PG.said, stow: Y().rig.o.stow, ready: Y().ready, sheathed: M().sheathed === true }; I.tap('slot3'); run(4); R.hip = { said: PG.said, stow: Y().rig.o.stow || 'hip' };
  // drawn and put away at a run: the action, the step its word changes on, and his pace through it
  g.setView('topdown'); const x0 = M().x, y0 = M().y; I.hold('right', true); run(70); const v = sp();
  const play = (slot, name, to) => { I.tap(slot); const Q = { played: false, at: -1, slow: 1e9, beats: [] }; for (let i = 0; i < 100; i++) { g.advance(1 / 120); const A = M().does(name); if (A) { Q.played = true; if (!Q.beats.includes(A.beat)) Q.beats.push(A.beat); } if (Q.at < 0 && !!M().sheathed === to) Q.at = i; Q.slow = Math.min(Q.slow, sp()); } Q.beats = Q.beats.join(); Q.ready = Y().ready; return Q; };
  R.draw = play('slot1', 'unsheathe', false); R.put = play('slot3', 'sheathe', true); R.v = v;
  I.hold('right', false); run(30); Object.assign(M(), { x: x0, y: y0, vx: 0, vy: 0 }); run(10); R.end = { ready: Y().ready, sheathed: M().sheathed === true };
  return R; });
check(bd.away.sheathed && bd.away.rig && bd.away.stow === 'hip', 'F11: put away, his body says so and his figure is told: the blade is at his hip');
check(bd.back.said === W12['say.stow.back'] && bd.back.stow === 'back' && bd.back.ready === 'away' && bd.back.sheathed && bd.hip.said === W12['say.stow.hip'] && bd.hip.stow === 'hip', `3 again moves it to his back, and again to his hip (${bd.back.said}, ${bd.hip.said})`);
check(bd.draw.played && bd.draw.beats === 'reach,grip,out' && bd.draw.at > 5 && bd.draw.at < 60 && bd.draw.ready === 'sword' && bd.put.played && bd.put.beats === 'reach,seat,free' && bd.put.at > 5 && bd.put.at < 60 && bd.put.ready === 'away', `at a run 1 draws it by his hand (${bd.draw.beats}: in his hand ${bd.draw.at} steps on) and 3 puts it away (${bd.put.beats}: home ${bd.put.at} steps on)`);
check(bd.v > 60 && bd.draw.slow > bd.v - 1 && bd.put.slow > bd.v - 1 && bd.end.ready === 'away' && bd.end.sheathed, `and he never breaks stride (${Math.round(bd.v)} a second, no slower through either)`);
await page.waitForTimeout(300);
await page.keyboard.press('KeyJ');
check(await until(() => !!__ed.PG.inYard.blade.state && __ed.PG.inYard.ready === 'sword' && !__ed.PG.inYard.mover.sheathed, null, 'the sword drawn by the press'), 'and J draws the sword and cuts on the same press, the blade in his hand at once');
await quiet();
await page.keyboard.press('Digit4');
check(await says('say.ready.fists', 'his fists\' word') && await until(() => __ed.PG.inYard.ready === 'fists' && __ed.PG.inYard.mover.sheathed === true, null, 'his blade at his hip'), '4 has his fists, his blade put away');
await page.keyboard.press('KeyJ'); check(await until(() => !!__ed.PG.inYard.mover.blow && /^(lead|straight|swing)$/.test(__ed.PG.inYard.mover.blow.spec.name), null, 'a blow of his fist') && await ev(() => __ed.PG.inYard.mover.sheathed === true), 'and J strikes with them');
await quiet(); await page.keyboard.press('Digit1'); await until(() => __ed.PG.inYard.ready === 'sword' && !__ed.PG.inYard.mover.sheathed, null, 'the sword again'); await quiet();
// a pad's d-pad: the slots' own (the hero and the version are the sticks' clicks now), and it walks nobody
y = await yard();
await ev(() => __ed.game.input.press('Pad15')); await page.waitForTimeout(120); await ev(() => __ed.game.input.release('Pad15'));
const byPad = await until(() => __ed.PG.inYard.ready === 'bow', null, 'the bow by the d-pad');
for (const c of ['Pad13', 'Pad12']) { await ev(c => __ed.game.input.press(c), c); await page.waitForTimeout(120); await ev(c => __ed.game.input.release(c), c); await page.waitForTimeout(120); }
let y2 = await yard();
check(byPad && y2.ready === 'sword' && Math.hypot(y2.x - y.x, y2.y - y.y) < .5 && y2.hero === y.hero && !y2.things && !y2.gestures, `a pad's d-pad readies too (right the bow, down put away, up the sword), and neither walks him nor takes the next hero (${Math.hypot(y2.x - y.x, y2.y - y.y).toFixed(2)} units, ${y2.hero})`);
// the wheel of his things: the first slot's button held. Its press readied the sword already (the tap comes first); an
// entry's key lights it, he walks on meanwhile, and letting go readies the one lit
await page.keyboard.press('Digit2'); await until(() => __ed.PG.inYard.ready === 'bow', null, 'the bow before the wheel');
await page.keyboard.down('Digit1');
check(await until(() => __ed.PG.inYard.wheels.things.open, null, 'the things\' wheel'), '1 held opens the wheel of his things');
y = await yard(); check(y.ready === 'sword' && y.lit === 0, `its press readied the sword already, the entry lit as it opens (${y.ready}, entry ${y.lit})`);
await page.keyboard.down('KeyD'); await page.keyboard.press('Digit2'); await page.waitForTimeout(400);
y2 = await yard(); await shot('12-wheel'); await page.keyboard.up('KeyD');
check(y2.things && y2.lit === 1 && y2.ready === 'sword' && Math.abs(y2.x - y.x) > 4, `under it 2 lights the bow with nothing readied yet, and he walks on (${(y2.x - y.x).toFixed(1)} units)`);
await page.keyboard.up('Digit1');
check(await until(() => !__ed.PG.inYard.wheels.things.open && __ed.PG.inYard.ready === 'bow', null, 'the wheel\'s pick'), 'letting go readies the one lit');
// the wheel of his gestures: the third slot's button held
await until(() => { const m = __ed.PG.inYard.mover; return m.onGround && Math.hypot(m.vx, m.vy) < 1; }, null, 'standing still');
await page.keyboard.down('Digit3');
check(await until(() => __ed.PG.inYard.wheels.gestures.open, null, 'the gestures\' wheel'), '3 held opens the wheel of his gestures');
await page.keyboard.press('Digit1'); await page.waitForTimeout(120); await shot('12-gestures'); await page.keyboard.up('Digit3');
check(await until(() => __ed.PG.inYard.gesture === 'wave', null, 'a wave') && await says('gesture.wave', 'the wave\'s word'), 'its first entry waves, where he stands');
check(await until(() => __ed.PG.inYard.gesture === null, null, 'the wave ending'), 'and the wave ends by itself');
check(await ev(() => { __ed.PG.ready('bow'); return __ed.PG.inYard.ready; }) === 'bow', 'PG.ready(what) readies from a test');
// a hero with no person's body has no slots: J is his strike, as before
await page.keyboard.press('KeyN'); await until(() => __ed.ED.hero.character === 'codex', null, 'the next hero');
await page.waitForTimeout(300); await page.keyboard.press('Digit2'); await page.waitForTimeout(150);
y = await yard(); await page.keyboard.press('KeyJ');
check(y.ready === null && await until(() => !!__ed.PG.inYard.blade.state, null, 'his strike'), `a hero with no person's body has no slots, and J is his strike (${y.hero})`);
await shot('12-codex');

}
// ---- 13. the use button: one thing, by a set order ----
if (await part('13')) {
console.log('\n13. the use button takes one thing, by a set order (Part F: F3)');
await open('playground');
const useNow = () => ev(() => { const U = __ed.PG.inYard.use; return { prompt: __ed.PG.prompt, kind: U.kind, n: U.all.length }; });
const beside = f => ev(f => { const Y = __ed.PG.inYard; Object.assign(Y.mover, { x: Y.vill.x - 16, y: Y.vill.y, z: 0, vx: 0, vy: 0, facing: f }); Object.assign(Y.pots[0], { x: Y.mover.x + 4, y: Y.mover.y + 6, z: 0, vx: 0, vy: 0 }); }, f);
await ev(() => { const Y = __ed.PG.inYard; Object.assign(Y.mover, { x: Y.vill.x - 16, y: Y.vill.y, z: 0, vx: 0, vy: 0, facing: 0 }); }); await page.waitForTimeout(250);
let u = await useNow();
check(u.prompt === 'talk' && u.kind === 'person' && u.n === 1, `beside the villager the button is his: one prompt (${u.prompt}, a ${u.kind})`);
await beside(0); await page.waitForTimeout(250); u = await useNow();
check(u.prompt === 'talk' && u.n === 2, `with a pot at his feet too it is the villager's still: a person before a pickup, though the pot is nearer (${u.prompt}; ${u.n} things in reach)`);
await beside(Math.PI); await page.waitForTimeout(250); u = await useNow();
check(u.prompt === 'pick_up' && u.kind === 'pickup', `his back to the villager, it is the pot's, which is picked up from any side (${u.prompt})`);
await page.keyboard.press('KeyE');
check(await until(() => !!__ed.PG.inYard.mover.holding, null, 'the pot picked up') && await until(() => __ed.PG.prompt === 'throw', null, 'the prompt for what he holds'), 'E takes the thing the prompt names, and the prompt is then the throw\'s');

}
// ---- 14. the right stick's order ----
if (await part('14')) {
console.log('\n14. the right stick: a wheel\'s, else the drawn bow\'s aim, else the view\'s turn (Part F: F4)');
await open('playground');
{
// a controller of the test's own, read by the engine as a real one is (navigator.getGamepads)
await ev(() => { const pad = window.__pad = { index: 0, id: 'test pad', connected: true, mapping: 'standard', timestamp: 1, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ pressed: false, touched: false, value: 0 })) }; navigator.getGamepads = () => [pad]; });
const rstick = (x, y) => ev(([x, y]) => { window.__pad.axes[2] = x; window.__pad.axes[3] = y; window.__pad.timestamp++; }, [x, y]);
const yawNow = () => ev(() => __ed.game.yaw || 0), level = () => ev(() => { __ed.game.rotateView(-(__ed.game.yaw || 0)); });
const facing = () => ev(() => { const Y = __ed.PG.inYard, m = Y.mover, a = Y.arrows[0]; return { f: m.facing, lock: !!m.lock, aim: !!m.aiming && typeof m.aimAt === 'number', bow: Y.bow.st, shot: a ? Math.atan2(a.d[1], a.d[0]) : null }; });
const off = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
await page.waitForTimeout(300); const yaw0 = await yawNow();
await rstick(1, 0);
const once = await until(a => (__ed.game.yaw || 0) === (a + 45) % 360, yaw0, 'the view turned a step by the stick');
const on = await until(a => (__ed.game.yaw || 0) === (a + 135) % 360, yaw0, 'the view turned on, the stick held');
await rstick(0, 0); await page.waitForTimeout(250); const held = await yawNow(), steps = ((held - yaw0 + 360) % 360) / 45;
await page.waitForTimeout(450);
check(once && on && steps >= 3 && Number.isInteger(steps) && await yawNow() === held, `the right stick pushed to a side turns the view a step at once, and held it turns on, a step at a time (${steps} steps, from ${yaw0} to ${held}; let go it stays)`);
await rstick(-1, 0); await page.waitForTimeout(120); await rstick(0, 0);
check(await until(a => (__ed.game.yaw || 0) === (a + 315) % 360, held, 'a step back by a flick'), 'and a flick the other way turns it a step back');
await level(); await page.waitForTimeout(150);
// a wheel open has the stick: it lights an entry and the view stays, also once the wheel is let go with the stick still pushed
await page.keyboard.down('Digit1');
await until(() => __ed.PG.inYard.wheels.things.open, null, 'the wheel of his things open');
await rstick(1, 0); await page.waitForTimeout(400);
let w = await ev(() => ({ lit: __ed.PG.inYard.wheels.things.i, yaw: __ed.game.yaw || 0 }));
await page.keyboard.up('Digit1'); await page.waitForTimeout(700);
let after = await ev(() => ({ ready: __ed.PG.inYard.ready, yaw: __ed.game.yaw || 0 }));
check(w.lit === 1 && w.yaw === 0 && after.ready === 'bow' && after.yaw === 0, `with a wheel open the stick is the wheel's: it lights the entry it points at, which is readied as the button is let go, and the view does not turn, nor after it with the stick still pushed (lit ${w.lit}, the ${after.ready} ready, the view at ${after.yaw})`);
await rstick(0, 0); await page.waitForTimeout(120); await rstick(1, 0);
check(await until(() => (__ed.game.yaw || 0) === 45, null, 'the view turned by a new push'), 'back in the middle and pushed again, it turns the view');
await rstick(0, 0); await level(); await page.waitForTimeout(150);
// the bow drawn: the stick aims it, through the view (down on the stick is down the screen); he faces the aim, the view stays, and the arrow goes that way
const downWay = await ev(() => { const d = __ed.game.view.screenDirToGround(0, 1); return Math.atan2(d[1], d[0]); });
const leftWay = await ev(() => { const d = __ed.game.view.screenDirToGround(-1, 0); return Math.atan2(d[1], d[0]); });
await page.keyboard.down('KeyJ');
await until(() => __ed.PG.inYard.bow.st === 'draw', null, 'the bow drawn');
await rstick(0, 1);
const aimed = await until(a => { const m = __ed.PG.inYard.mover; return Math.abs(Math.atan2(Math.sin(m.facing - a), Math.cos(m.facing - a))) < .1; }, downWay, 'his face to the stick\'s aim');
let f = await facing(); const yawAim = await yawNow();
check(aimed && f.aim && yawAim === 0, `with the bow drawn the stick aims it: he turns to the way it points, and the view stays (facing ${f.f.toFixed(2)}, the stick's way ${downWay.toFixed(2)}, the view at ${yawAim})`);
await rstick(-1, 0);
await until(a => { const m = __ed.PG.inYard.mover; return Math.abs(Math.atan2(Math.sin(m.facing - a), Math.cos(m.facing - a))) < .1; }, leftWay, 'his face to the stick\'s new aim');
await until(() => __ed.PG.inYard.bow.k > .98, null, 'a full draw, aimed'); await shot('14-aim');
await page.keyboard.up('KeyJ');
const flew = await got(() => { const q = __ed.PG.inYard.arrows[0]; return q ? Math.atan2(q.d[1], q.d[0]) : false; }, null, 'the aimed shot');
check(flew !== null && off(flew, leftWay) < .1, `and the arrow flies the way it was aimed (${flew !== null ? flew.toFixed(2) : 'none'}, the stick's way ${leftWay.toFixed(2)})`);
await quiet(); await rstick(0, 0); await page.waitForTimeout(250);
f = await facing();
check(!f.lock && await yawNow() === 0, 'the shot leaves no aim behind, and the view where it was');
// by the mouse: moved while the bow is drawn it aims; left lying where it lay before the draw, it does not
const cv = await ev(() => { const q = document.querySelector('canvas').getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; });
await page.mouse.move(cv[0] + cv[2] * .25, cv[1] + cv[3] * .45); await page.mouse.move(cv[0] + cv[2] * .2, cv[1] + cv[3] * .4);
await page.keyboard.press('KeyD'); await page.waitForTimeout(400);   // (a step on the keys: the pad is no longer the last to aim, and he faces along it)
const before = (await facing()).f;
await page.keyboard.down('KeyJ');
await until(() => __ed.PG.inYard.bow.k > .98, null, 'a full draw, the mouse lying still');
f = await facing();
check(!f.aim && off(f.f, before) < .05, `a mouse left lying over the yard since before the draw aims nothing: he draws the way he faces (${f.f.toFixed(2)}, as before ${before.toFixed(2)})`);
await page.mouse.move(cv[0] + cv[2] * .22, cv[1] + cv[3] * .42);
const mouseWay = await ev(() => { const g = __ed.game.mouseGround(), m = __ed.PG.inYard.mover; return g ? Math.atan2(g[1] - m.y, g[0] - m.x) : null; });
const turned = mouseWay !== null && await until(a => { const m = __ed.PG.inYard.mover; return typeof m.aimAt === 'number' && Math.abs(Math.atan2(Math.sin(m.facing - a), Math.cos(m.facing - a))) < .1; }, mouseWay, 'his face to the pointer');
await page.keyboard.up('KeyJ');
const flewM = await got(() => { const q = __ed.PG.inYard.arrows[0]; return q ? Math.atan2(q.d[1], q.d[0]) : false; }, null, 'the shot by the mouse');
check(turned && flewM !== null && off(flewM, mouseWay) < .1, `moved while the bow is drawn, the mouse aims it: he turns to the pointer and the arrow flies there (${flewM !== null ? flewM.toFixed(2) : 'none'}, the pointer's way ${mouseWay !== null ? mouseWay.toFixed(2) : 'none'})`);
await quiet(); await ev(() => { navigator.getGamepads = () => []; });
}
}
// ---- 15. the tools to judge motion by (B12's first three) ----
if (await part('15')) {
console.log('\n15. the tools to judge motion by: slow motion, a step at a time, the four views side by side (Part B: B12)');
await open('playground/yard/wanderer/new/hills');
{
const tools = () => ev(() => Object.assign({ ts: __ed.game.timeScale, views: __ed.game.viewports.map(v => v.view ? v.view.id : null), time: __ed.game.time, base: __ed.game.baseView.id, x: __ed.PG.inYard ? __ed.PG.inYard.mover.x : 0 }, __ed.PG.tools));
const paced = async ms => { const a = await tools(); await page.keyboard.down('KeyD'); await page.waitForTimeout(ms); const b = await tools(); await page.keyboard.up('KeyD'); await page.waitForTimeout(150); return { dx: Math.abs(b.x - a.x), dt: b.time - a.time }; };
await ev(() => { __ed.game.setView('topdown'); });
// slow motion (a dozen of the game's steps run at once and counted, by its own clock: a busy machine's frames change
// nothing of it)
const aStep = () => ev(() => { const g = __ed.game, t0 = g.time, n = g.advance(12 / 120); return n ? (g.time - t0) / n * 120 : -1; });
const full = await aStep();
await page.keyboard.press('Comma'); await page.waitForTimeout(120); let t = await tools(); const slowed = await aStep();
check(t.slow && Math.abs(t.ts - .3) < 1e-9 && Math.abs(full - 1) < 1e-6 && Math.abs(slowed - .3) < 1e-6, `the comma is slow motion: the game goes at three tenths of its speed (a step is ${slowed.toFixed(3)} of a step's time, where it was ${full.toFixed(3)})`);
await shot('15-slow');
await page.keyboard.press('Comma'); await page.waitForTimeout(120); t = await tools();
check(!t.slow && t.ts === 1, 'and again, its own speed');
// a step at a time
await page.keyboard.press('Period'); await page.waitForTimeout(200); t = await tools(); const stood = await paced(400);
check(t.held && t.ts === 0 && t.steps === 0 && stood.dx === 0 && stood.dt === 0, `the full stop stops time: he does not move, whatever is held (${stood.dx.toFixed(2)} units in 0.4 s)`);
await page.keyboard.down('KeyD'); await page.waitForTimeout(120); const t0 = await tools();
for (let i = 0; i < 6; i++) { await page.keyboard.press('Period'); await page.waitForTimeout(90); }
const t6 = await tools(); await page.keyboard.up('KeyD');
check(t6.held && t6.steps === 6 && Math.abs((t6.time - t0.time) * 120 - 6) < 1e-6 && Math.abs(t6.x - t0.x) > .05 && Math.abs(t6.x - t0.x) < 8, `each press after it lets one step of the game through, 1/120 s whole: six presses, six steps (${((t6.time - t0.time) * 120).toFixed(2)} steps of game time; he went ${Math.abs(t6.x - t0.x).toFixed(2)} units)`);
await shot('15-step');
await page.keyboard.down('Period'); await page.waitForTimeout(900); await page.keyboard.up('Period'); await page.waitForTimeout(100); const th = await tools();
check(th.steps - t6.steps >= 6 && th.steps - t6.steps <= 16 && th.held, `held down, the steps come on, twenty a second after a moment (${th.steps - t6.steps} in 0.9 s)`);
await page.keyboard.press('Comma'); await page.waitForTimeout(120); t = await tools();
check(!t.held && !t.slow && t.ts === 1, 'the comma lets time run again');
// the sheet: the yard's four views side by side
await ev(() => { window.__seen = []; __ed.BUS.on('draw', e => { if (e.r.viewport) { const m = __ed.PG.inYard.mover, v = e.r.viewport, q = e.r.w(m.x, m.y, m.z + 12); window.__seen[v.i] = { id: e.r.view.id, in: q[0] > v.x + 20 && q[0] < v.x + v.w - 20 && q[1] > v.y + 20 && q[1] < v.y + v.h - 12, box: [v.x, v.y, v.w, v.h], at: q.map(Math.round) }; } }); });
await page.keyboard.press('Slash'); await page.waitForTimeout(500); t = await tools(); let seenIn = await ev(() => window.__seen);
check(t.sheet && t.views.join() === 'iso,threequarter,topdown,brawler' && seenIn.length === 4 && seenIn.every((q, i) => q && q.id === t.views[i] && q.in), `the slash is the sheet: the yard in its four views side by side, each drawn in its own and he in each (${seenIn.map(q => q ? q.id + ' at ' + q.at.join(',') : 'none').join(' | ')})`);
await page.waitForTimeout(300); await shot('15-sheet');
await hold('KeyD', 700); await page.waitForTimeout(400); seenIn = await ev(() => window.__seen); const tm = await tools();
check(Math.abs(tm.x - t.x) > 20 && seenIn.every(q => q && q.in) && tm.base === 'topdown', `he moves by the game's own view, and every view goes with him (${Math.abs(tm.x - t.x).toFixed(0)} units east; ${seenIn.map(q => q.at.join(',')).join(' | ')})`);
await page.keyboard.press('KeyV'); await page.waitForTimeout(250); const tv = await tools();
check(tv.base !== 'topdown' && tv.views.join() === 'iso,threequarter,topdown,brawler', `V takes the next view for the moves, and the sheet keeps its four (${tv.base})`);
await ev(() => { __ed.game.setView('topdown'); });
// a jump in the sheet, in slow motion: a move to judge
await page.keyboard.press('Comma'); await page.keyboard.down('KeyD'); await page.waitForTimeout(200); await page.keyboard.down('Space'); await page.waitForTimeout(500); await shot('15-sheet-jump'); await page.keyboard.up('Space'); await page.keyboard.up('KeyD'); await page.keyboard.press('Comma'); await standing();
// the menu's rows, and what the tools keep
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, with the sheet on');
let trows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(trows.includes('SLOW MOTION') && trows.includes('ONE VIEW') && trows.length <= 18, `the menu has a row for the slow motion and one for the sheet, each what its press does (${trows.join(' | ')})`);
await shot('15-menu');
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => r[0] === 'SLOW MOTION')[1](); }); await page.waitForTimeout(100);
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => r[0] === 'START OVER')[1](); });
await page.waitForFunction(() => __ed.ED.mode === 'playground' && !__ed.UI.isOpen('pause') && __ed.PG.inYard && __ed.PG.inYard.mover && __ed.game.viewports.length === 4, null, { timeout: WAIT }).catch(() => problems.push('never: the yard again, with the sheet'));
await page.waitForTimeout(400); t = await tools();
check(t.slow && Math.abs(t.ts - .3) < 1e-9 && t.sheet && t.views.length === 4 && !t.held, 'START OVER keeps the slow motion and the sheet');
// the game version has no sheet; the side course has the slow motion and the step
// (the place comes in on the game's own fade, three times as long in slow motion, and takes no key until it is over: G is pressed until it is taken)
for (let i = 0; i < 8 && await ev(() => __ed.PG.state().version !== 'game'); i++) { await page.keyboard.press('KeyG'); await page.waitForFunction(() => __ed.PG.state().version === 'game', null, { timeout: 2500, polling: 50 }).catch(() => {}); }
await until(() => __ed.PG.state().version === 'game', null, 'the game version, from the sheet'); await page.waitForTimeout(200); t = await tools();
check(!t.sheet && t.views.length === 0 && t.slow, 'the game version is one screen: the sheet is the new version\'s (the slow motion stays)');
await page.keyboard.press('Slash'); await page.waitForTimeout(200); t = await tools(); check(!t.sheet && t.views.length === 0, 'and the slash gives none there');
await page.keyboard.press('Period'); await page.waitForTimeout(200); const g0 = await ev(() => [__ed.ED.hero.x, __ed.ED.hero.y, __ed.game.time]); await hold('KeyD', 300); const g1 = await ev(() => [__ed.ED.hero.x, __ed.ED.hero.y, __ed.game.time]);
check(g0[0] === g1[0] && g0[1] === g1[1] && g0[2] === g1[2], 'the full stop stops the game version too');
await page.keyboard.press('Comma'); await page.keyboard.press('KeyG'); await until(() => __ed.PG.state().version === 'new', null, 'the new version again');
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu again');
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => /SIDE COURSE/.test(r[0]))[1](); });
await page.waitForFunction(() => __ed.game.sceneName === 'playside' && __ed.PG.state().place === 'side' && __ed.PG.onSide.hero, null, { timeout: WAIT }).catch(() => problems.push('never: the side course, from the menu'));
await page.waitForTimeout(500); t = await tools();
check(t.slow && Math.abs(t.ts - .3) < 1e-9 && !t.sheet, 'on the side course the slow motion is as he left it');
await page.keyboard.press('Period'); await page.waitForTimeout(200); const s0 = await ev(() => [__ed.PG.onSide.hero.x, __ed.game.time]); await page.keyboard.down('KeyD'); await page.waitForTimeout(200);
for (let i = 0; i < 4; i++) { await page.keyboard.press('Period'); await page.waitForTimeout(90); } const s1 = await ev(() => [__ed.PG.onSide.hero.x, __ed.game.time, __ed.PG.tools.steps]); await page.keyboard.up('KeyD');
check(s1[2] === 4 && Math.abs((s1[1] - s0[1]) * 120 - 4) < 1e-6 && s1[0] > s0[0], `and the full stop steps there too (four presses: ${((s1[1] - s0[1]) * 120).toFixed(2)} steps, ${(s1[0] - s0[0]).toFixed(2)} units)`);
await shot('15-side-step');
await page.keyboard.press('Slash'); await page.waitForTimeout(200); check(await ev(() => __ed.game.viewports.length === 0 && !__ed.PG.tools.sheet), 'the slash gives no sheet on the side course');
// time stopped, the menu still leaves: back to the Gallery, the game's own speed and one screen again
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu on the side course, time stopped');
trows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(trows.includes('LET TIME RUN') && trows.length === 11, `time stopped, the menu's row lets it run (${trows.join(' | ')})`);
await ev(() => { const R = __ed.PG.pauseRows(); R[R.length - 1][1](); });
const leftIt = await until(() => __ed.ED.mode === 'gallery', null, 'the Gallery, left with time stopped');
check(leftIt && await ev(() => __ed.game.timeScale === 1 && __ed.game.viewports.length === 0 && !__ed.PG.tools.slow && !__ed.PG.tools.held), 'left for the Gallery with time stopped: the way out runs, and the game has its own speed and one screen again');
}
}
// ---- 16. the bench: any action of the engine's on the yard's body (what B2 asks of the playground) ----
if (await part('16')) {
console.log('\n16. the bench: any action of the engine\'s on the yard\'s body (Part B: B2)');
await open('playground/yard/wanderer/new');
{
const acts = () => ev(() => { const Y = __ed.PG.inYard, m = Y.mover; return Object.assign({ x: m.x, y: m.y, z: m.z, hp: Y.hp.n, ground: m.onGround }, __ed.PG.acts); });
const put = (x, y, z, f) => ev(([x, y, z, f]) => { Object.assign(__ed.PG.inYard.mover, { x, y, z, vx: 0, vy: 0, vz: 0, facing: f }); __ed.game.setView('topdown'); }, [x, y, z, f]);
// what a play did: the beats it went through, how long it was on (ms of the page's clock), where he ended, and the highest his left hand went
const played = (name, ms = 4000) => ev(([name, ms]) => new Promise(done => { const t0 = performance.now(), beats = []; let on = 0, t1 = 0, hand = 0;
  (function look() { const Y = __ed.PG.inYard, a = __ed.PG.acts.on, now = performance.now(), J = Y.rig.J;
    if (a && a.name === name) { on = on || now; t1 = now; if (!beats.includes(a.beat)) beats.push(a.beat); if (J && J.handL && J.handL[2] > hand) hand = J.handL[2]; }
    else if (on) return done({ beats, ms: t1 - on, x: Y.mover.x, y: Y.mover.y, z: Y.mover.z, hand, hp: Y.hp.n });
    if (now - t0 > ms) return done({ beats, ms: on ? t1 - on : 0, x: Y.mover.x, y: Y.mover.y, z: Y.mover.z, hand, hp: Y.hp.n, late: true }); requestAnimationFrame(look); })(); }), [name, ms]);
await put(264, 296, 0, 0); await page.waitForTimeout(400);
let a = await acts();
check(['climbUp', 'climbJump', 'vault', 'hopDown', 'roll', 'getUp', 'takedown', 'drink', 'eat', 'pgKneel'].every(n => a.names.includes(n)) && !a.names.includes('pgDrink') && a.name === a.names[0] && !a.on && !a.hold, `the bench has every action of the engine's, its drink and its bite among them, and the page's own kneel (${a.names.join(' ')}; chosen: ${a.name})`);
// the semicolon chooses the next, the apostrophe plays it: a roll, where he stands
for (let i = 0; i < a.names.length && (await acts()).name !== 'roll'; i++) { await page.keyboard.press('Semicolon'); await page.waitForTimeout(60); }
a = await acts(); let w = played('roll'); await page.keyboard.press('Quote'); let r = await w;
check(a.name === 'roll' && r.beats.join() === 'roll,rise' && Math.abs(Math.hypot(r.x - a.x, r.y - a.y) - 34) < 3 && r.ms > 350 && r.ms < 1200, `the semicolon goes on to the next action and the apostrophe plays the one chosen: a roll, its two beats, 34 units the way he faces (${r.beats.join(' ')}; ${Math.hypot(r.x - a.x, r.y - a.y).toFixed(1)} units in ${(r.ms / 1000).toFixed(2)} s)`);
await standing();
// a move of the body plays where the place gives it what it needs, and says what it needs where it does not
await ev(() => { __ed.PG.act('climbUp'); }); await page.keyboard.press('Quote'); await page.waitForTimeout(250); a = await acts();
check(!a.on && a.no === 'tool.act_needs.ledge' && Math.abs(a.x - r.x) < .5, `on open ground a climb is not played, and the notice says it wants a ledge before him (${a.no})`);
await shot('16-needs');
await put(848, 356, 0, Math.PI / 2); await page.waitForTimeout(300); const c0 = await acts(); w = played('climbUp'); await page.keyboard.press('Quote'); r = await w;
check(r.beats.join() === 'hang,pull,stand' && Math.abs(r.z - 32) < 1 && r.y > c0.y + 8 && (await acts()).no === null, `before the gap's island, facing it, the same press climbs it: hang, pull, stand, onto its top (${r.beats.join(' ')}; ${r.z.toFixed(0)} high, ${(r.y - c0.y).toFixed(0)} units on)`);
await standing(); await ev(() => { __ed.PG.inYard.mover.facing = -Math.PI / 2; __ed.PG.act('hopDown'); }); await ev(() => { const m = __ed.PG.inYard.mover; m.y = 23 * 16 + 4; }); await page.waitForTimeout(250);
w = played('hopDown'); await ev(() => { __ed.PG.inYard.mover.facing = -Math.PI / 2; __ed.PG.act('play'); }); r = await w;
check(r.beats.join() === 'hop' && r.z < 1, `and from its top, at the edge, a hop down (${r.beats.join(' ')}; ${r.z.toFixed(0)} high after it)`);
await standing();
// an action that leaves the way to the body's own step: a drink (the engine's: the plan's H3, section 11n). He walks on under it, its swig mends
// a heart (the bench's own doing, by the play's on), a crouch ends it
await put(264, 296, 0, 0); await page.waitForTimeout(300);
await ev(() => { __ed.PG.inYard.hp.n = 2; __ed.PG.act('drink'); }); a = await acts();
await keys(['KeyD']); await page.waitForTimeout(250); w = played('drink'); await page.keyboard.press('Quote'); r = await w; await keys([]);
check(r.beats.join() === 'lift,swig,lower' && r.x - a.x > 50 && r.hand > 22 && a.hp === 2 && r.hp === 3 && r.ms > 800 && r.ms < 2200, `a drink: he walks on under it, the hand goes up to his mouth, and its swig mends a heart (${r.beats.join(' ')}; ${(r.x - a.x).toFixed(0)} units east meanwhile; his left hand ${r.hand.toFixed(1)} high; hearts ${a.hp} then ${r.hp})`);
// a bite, where he stands: the hand to his mouth, his head down to it, and the bite mends a heart too
await standing(); await ev(() => { __ed.PG.inYard.hp.n = 2; __ed.PG.act('eat'); }); a = await acts(); w = played('eat'); await page.keyboard.press('Quote'); r = await w;
check(r.beats.join() === 'lift,bite,chew,lower' && r.hand > 20 && a.hp === 2 && r.hp === 3 && r.ms > 1000 && r.ms < 2600, `a bite: the hand goes up to his mouth, he chews, and the bite mends a heart (${r.beats.join(' ')}; his left hand ${r.hand.toFixed(1)} high; hearts ${a.hp} then ${r.hp})`);
await standing(); await page.keyboard.press('Quote'); await until(() => { const q = __ed.PG.acts.on; return !!q && q.name === 'eat' && q.beat === 'chew'; }, null, 'the bite taken');
const bit = await ev(() => { __ed.PG.tool('step'); __ed.game.setView('iso'); return __ed.PG.inYard.rig.headPitch; }); await page.waitForTimeout(700); await shot('16-eat');
await ev(() => { __ed.game.setView('topdown'); __ed.PG.tool('slow'); }); await until(() => !__ed.PG.acts.on, null, 'the bite over');
// the drink again, stopped as the swig ends, for its picture: the head tipped back, the elbow out and high
await ev(() => { __ed.PG.act('drink'); }); await standing(); await page.keyboard.press('Quote'); await until(() => { const q = __ed.PG.acts.on; return !!q && q.name === 'drink' && q.beat === 'lower'; }, null, 'the swig\'s end');
const swigged = await ev(() => { __ed.PG.tool('step'); __ed.game.setView('iso'); const J = __ed.PG.inYard.rig.J; return { pitch: __ed.PG.inYard.rig.headPitch, elbow: J.elbowL[2] - J.shL[2], hand: J.handL[2] - J.head[2] }; });
check(swigged.pitch > .3 && swigged.elbow > 2 && swigged.hand > -2 && bit < -.1, `at the swig's end his head is tipped back (${swigged.pitch.toFixed(2)}), his elbow over his shoulder (${swigged.elbow.toFixed(1)}) and his hand at his face; at the bite his head was down (${bit.toFixed(2)})`);
await page.waitForTimeout(700); await shot('16-drink');
await ev(() => { __ed.game.setView('topdown'); __ed.PG.tool('slow'); }); await until(() => !__ed.PG.acts.on, null, 'the drink over, after its picture');
await page.keyboard.press('Quote'); await page.waitForTimeout(200); a = await acts(); await keys(['KeyC']); await page.waitForTimeout(250); const a1 = await acts(); await keys([]);
check(!!a.on && a.on.name === 'drink' && !a1.on, `and a crouch ends it (in its ${a.on ? a.on.beat : 'none'})`);
await page.keyboard.press('KeyC'); await until(() => !__ed.PG.inYard.mover.crawling, null, 'on his feet again after the crouch');   // (the yard's crouch stays down until it is pressed again)
await standing(); await page.waitForTimeout(400);
// one of the whole body: a kneel. He stands to it; a push of the stick ends it
await ev(() => { __ed.PG.act('pgKneel'); }); const k0 = await acts(), hipUp = await ev(() => __ed.PG.inYard.rig.J.hipC[2]); w = played('pgKneel'); await page.keyboard.press('Quote'); r = await w;
check(r.beats.join() === 'down,rest,up' && Math.hypot(r.x - k0.x, r.y - k0.y) < .5 && r.ms > 1300 && r.ms < 2600, `a kneel, the whole body's: down, a breath, up, and he stands to it (${r.beats.join(' ')}; ${(r.ms / 1000).toFixed(2)} s; he moved ${Math.hypot(r.x - k0.x, r.y - k0.y).toFixed(2)})`);
await page.keyboard.press('Quote'); await until(() => { const q = __ed.PG.acts.on; return !!q && q.name === 'pgKneel' && q.beat === 'rest'; }, null, 'the kneel at rest');
const hipDown = await ev(() => __ed.PG.inYard.rig.J.hipC[2]);
await ev(() => { __ed.PG.tool('step'); __ed.game.setView('iso'); }); await page.waitForTimeout(700); await shot('16-kneel');
await ev(() => { __ed.game.setView('topdown'); __ed.PG.tool('slow'); }); await page.waitForTimeout(100); await keys(['KeyD']); await page.waitForTimeout(300); a = await acts(); await keys([]);
check(hipDown < hipUp - 3 && !a.on, `his hips come down for it (${hipUp.toFixed(1)} standing, ${hipDown.toFixed(1)} kneeling), and a push of the stick ends it`);
await standing(); await page.waitForTimeout(300);
// the backslash: a moment of the chosen action held on his figure, each beat's start, middle and end in turn, while he walks
const held = []; for (let i = 0; i < 10; i++) { await page.keyboard.press('Backslash'); await page.waitForTimeout(220); const q = await ev(() => { const h = __ed.PG.acts.hold; return h ? h.beat + ' ' + h.u + ' ' + __ed.PG.inYard.rig.J.hipC[2].toFixed(1) : 'none'; }); held.push(q); if (i === 4) await shot('16-moment'); }
const hips = held.slice(0, 9).map(q => +q.split(' ')[2]);
check(held.slice(0, 9).map(q => q.split(' ').slice(0, 2).join(' ')).join() === 'down 0,down 0.5,down 1,rest 0,rest 0.5,rest 1,up 0,up 0.5,up 1' && held[9] === 'none' && hips[0] > hips[1] + 1 && hips[1] > hips[2] + 1 && Math.abs(hips[4] - hips[2]) < .6 && hips[7] > hips[6] + 1, `the backslash holds a moment of it on his figure, each beat's start, middle and end in turn, then none (${held.join(' | ')})`);
await ev(() => { __ed.PG.act('drink'); }); for (let i = 0; i < 5; i++) { await page.keyboard.press('Backslash'); await page.waitForTimeout(80); }
a = await acts(); await hold('KeyD', 500); const a2 = await acts(), handHeld = await ev(() => __ed.PG.inYard.rig.J.handL[2]);
check(!!a.hold && a.hold.name === 'drink' && a.hold.beat === 'swig' && a.hold.u === .5 && a2.x - a.x > 12 && !!a2.hold && handHeld > 19 && !a2.on, `a moment held stays on him as he walks: the drink's swig, his hand at his mouth (${(a2.x - a.x).toFixed(0)} units walked, the hand ${handHeld.toFixed(1)} high)`);
await page.keyboard.press('Slash'); await page.waitForTimeout(600); await shot('16-moment-sheet'); await page.keyboard.press('Slash'); await page.waitForTimeout(200);
await ev(() => { __ed.PG.act('roll'); }); await page.keyboard.press('Backslash'); await page.waitForTimeout(120); a = await acts();
check(!a.hold && a.no === 'tool.act_no_pose', `a move of the body has no moment to hold: the notice says to stop time and step through it (${a.no})`);
// several at once (what Part B's B3 asks of the playground): a lantern in his left hand stays while he walks and his right hand waves; what moves
// the left arm takes the lantern's place; a cut of the sword leaves it; played again, or at a crouch, it is put away. (By the game's own steps)
await standing();
const many = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, all = () => PG.acts.all.join('+'), R = {};
  Object.assign(M(), { x: 264, y: 296, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }); g.setView('topdown'); run(60); R.rest = PG.inYard.rig.J.handL[2];
  PG.act('pgLamp'); R.lamp = !!PG.act('play'); run(140); R.stays = all(); R.left = PG.inYard.rig.J.handL[2];
  I.hold('right', true); run(90); R.walk = Math.hypot(M().vx, M().vy); PG.act('pgWave'); R.wave = !!PG.act('play'); run(60); R.both = all(); const st = M().rigState(); R.state = [st.act, st.act2].join('+'); R.right = PG.inYard.rig.J.handR[2]; R.leftStill = PG.inYard.rig.J.handL[2];
  I.hold('right', false); PG.tool('step'); g.setView('iso'); return R; });
await page.waitForTimeout(600); await shot('16-lamp-wave');
check(many.lamp && many.stays === 'pgLamp' && many.left > many.rest + 4 && many.walk > 60, `the lantern of the bench's: his left hand comes up with it and stays (from ${many.rest.toFixed(1)} to ${many.left.toFixed(1)} high, a second on), and he walks under it at his own speed (${many.walk.toFixed(0)})`);
check(many.wave && many.both === 'pgLamp+pgWave' && many.state === 'pgLamp+pgWave' && many.right > 22 && many.leftStill > many.rest + 3, `a wave beside it: both are on him, each in a place of its own in his figure's state (${many.state}), the right hand over his head (${many.right.toFixed(1)}) and the left still out with the lantern (${many.leftStill.toFixed(1)})`);
const many2 = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = PG.inYard, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, all = () => PG.acts.all.join('+'), R = {};
  g.setView('topdown'); PG.tool('slow'); run(170); R.after = all();
  I.hold('attack', true); run(4); I.hold('attack', false); run(30); R.cut = !!Y.blade.state; R.cutAll = all(); run(100);
  PG.act('drink'); R.drink = !!PG.act('play'); run(30); R.drinkAll = all(); run(220);
  PG.act('pgLamp'); PG.act('play'); run(90); R.again = all(); R.off = !!PG.act('play'); run(40); R.put = all();
  PG.act('play'); run(90); I.hold('crouch', true); run(4); I.hold('crouch', false); run(40); R.crouch = all(); I.hold('crouch', true); run(4); I.hold('crouch', false); run(60); PG.act('roll'); return R; });   // (the roll chosen again, as the menu's checks below found it)
check(many2.after === 'pgLamp' && many2.cut && many2.cutAll === 'pgLamp', `the wave over, the lantern is still held, and through a cut of the sword too (${many2.cutAll})`);
check(many2.drink && many2.drinkAll === 'drink', `a drink wants the left arm too: it takes the lantern's place (${many2.drinkAll})`);
check(many2.again === 'pgLamp' && many2.off && many2.put === '' && many2.crouch === '', `played again on the lantern, the bench puts it away; and so does a crouch`);
await standing();
// the menu's rows, and the game version
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, for the bench');
let rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.includes('ACTION: ROLL') && rows.includes('PLAY IT') && rows.includes('HOLD A MOMENT OF IT'), `the menu has the bench's three rows (${rows.join(' | ')})`);
await shot('16-menu');
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => /^ACTION/.test(r[0]))[1](); }); a = await acts(); const open1 = await ev(() => __ed.UI.isOpen('pause'));
w = played('getUp'); await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => r[0] === 'PLAY IT')[1](); }); r = await w;
check(a.name === 'getUp' && open1 && r.beats.join() === 'lie,sit,kneel,stand' && await ev(() => !__ed.UI.isOpen('pause')), `its first row goes on to the next action, the menu staying open, and PLAY IT shuts the menu and plays it (${a.name}: ${r.beats.join(' ')})`);
await standing();
await page.keyboard.press('KeyG'); await until(() => __ed.PG.state().version === 'game', null, 'the game version, from the bench'); await page.waitForTimeout(300);
await page.keyboard.press('Quote'); await page.waitForTimeout(150); a = await ev(() => ({ no: __ed.PG.acts.no, rows: __ed.PG.pauseRows().map(r => r[0]) }));
check(a.no === 'tool.act_note' && !a.rows.some(q => /^ACTION/.test(q)), `the game version has no bench: the apostrophe says so, and the menu has no row of it (${a.no})`);
await page.keyboard.press('KeyG'); await until(() => __ed.PG.state().version === 'new', null, 'the new version again, from the bench');
}
}
// ---- 17. the skeleton, and what poses the figure (B12, the next of its tools) ----
if (await part('17')) {
console.log('\n17. the skeleton, and what poses the figure (Part B: B12)');
await open('playground/yard/wanderer/new');
{
const bones = () => ev(() => Object.assign({ on: __ed.PG.tools.bones }, __ed.PG.bones));
const drawnIn = async ms => { const a = (await bones()).drawn; await page.waitForTimeout(ms); return (await bones()).drawn - a; };
await ev(() => { Object.assign(__ed.PG.inYard.mover, { x: 264, y: 296, z: 0, vx: 0, vy: 0, vz: 0 }); __ed.game.setView('iso'); }); await page.waitForTimeout(400);
let b = await bones();
check(!b.on && b.lines.length === 0 && await drawnIn(200) === 0, 'the skeleton is off as the playground comes in');
await page.keyboard.press('KeyX'); await page.waitForTimeout(300); b = await bones(); const n1 = await drawnIn(300);
check(b.on && n1 > 3 && /^STRIDE \d+%$/.test(b.lines[0]) && b.lines.some(l => /^BASE: /.test(l)) && b.lines.some(l => /^CONTACT: .*LENGTHS 1/.test(l)), `X draws his skeleton over him, every frame, and under the label says his stride and what poses him, layer by layer (${b.lines.join(' / ')}; drawn ${n1} times in 0.3 s)`);
await keys(['KeyD']); await page.waitForTimeout(500); b = await bones(); await shot('17-bones'); await keys([]);
check(b.lines.some(l => /^BASE: .*WALK 1/.test(l)), `at a run the base layer says so (${b.lines.join(' / ')})`);
// the three measures: his limbs keep their lengths and his feet stay on flat ground; a press is timed to his first move
await standing(); await page.waitForTimeout(1200); await page.keyboard.press('Space'); await page.waitForTimeout(700); await standing(); b = await bones();
check(b.limbs < .05 && b.under < .5 && !!b.press && b.press.a === 'jump' && b.press.ms >= 1 && b.press.ms <= 120 && b.lines.some(l => /^LIMBS OFF BY 0\.0\d, FEET 0\.\d UNDER$/.test(l)) && b.lines.some(l => /^\d+ MS FROM A PRESS TO HIS MOVE$/.test(l)), `its measures: on flat ground no limb is off its length and no foot is under the ground, and a jump's press is timed to his first move (limbs off by ${b.limbs.toFixed(3)}, feet ${b.under.toFixed(2)} under, ${b.press ? b.press.ms + ' ms after ' + b.press.a : 'no press timed'})`);
// (for P and TM to judge, not a check: up the steep hill at a run, how far a foot is under the slope, with a picture of the moment)
await ev(() => { __ed.PG.spot('hills'); __ed.game.setView('topdown'); }); await page.waitForTimeout(400); await keys(['KeyD']);
const sunk = await ev(() => new Promise(done => { const t0 = performance.now(); let most = 0; (function look() { const u = __ed.PG.bones.under, m = __ed.PG.inYard.mover; if (u > most) most = u; if ((u > 4 && m.x > 780) || performance.now() - t0 > 3000) { __ed.PG.tool('step'); __ed.game.setView('iso'); return done({ most, x: m.x, z: m.z }); } requestAnimationFrame(look); })(); }));
await page.waitForTimeout(700); await shot('17-bones-hill'); await keys([]); await ev(() => { __ed.PG.tool('slow'); }); console.log(`  note up the steep hill at a run a foot reads ${sunk.most.toFixed(1)} under the slope (at x ${sunk.x.toFixed(0)}, ${sunk.z.toFixed(0)} high)`);
await ev(() => { Object.assign(__ed.PG.inYard.mover, { x: 264, y: 296, z: 0, vx: 0, vy: 0, vz: 0 }); __ed.game.setView('iso'); }); await page.waitForTimeout(400);
await standing(); await ev(() => { __ed.PG.act('pgKneel'); __ed.PG.act('play'); }); await until(() => { const q = __ed.PG.acts.on; return !!q && q.beat === 'rest'; }, null, 'a kneel, for the skeleton');
b = await bones(); await ev(() => { __ed.PG.tool('step'); }); await page.waitForTimeout(300); await shot('17-bones-kneel'); await ev(() => { __ed.PG.tool('slow'); });
check(b.lines.some(l => /^ACTION: .*ACT 1/.test(l)), `and an action played on him is in its layer (${b.lines.join(' / ')})`);
await until(() => !__ed.PG.acts.on, null, 'the kneel over, for the skeleton'); await standing();
// in the sheet it is over him in each view
await page.keyboard.press('Slash'); await page.waitForTimeout(500); let n4 = await drawnIn(400); if (n4 <= 8) n4 += await drawnIn(2000);   // (a busy machine draws few frames in 400 ms)
const n0 = await ev(() => new Promise(done => { let f = 0, d0 = __ed.PG.bones.drawn; (function look() { if (++f > 12) return done((__ed.PG.bones.drawn - d0) / 12); requestAnimationFrame(look); })(); }));
check(Math.abs(n0 - 4) < .5 && n4 > 8, `in the sheet his skeleton is drawn in each of the four views (${n0.toFixed(1)} a frame)`);
await shot('17-bones-sheet');
await page.keyboard.press('KeyX'); await page.waitForTimeout(300); b = await bones(); const nAlone = await drawnIn(300); await shot('17-bones-alone');
check(b.on === 2 && b.lines.length === 0 && nAlone > 8, `a second press leaves the skeleton alone, without its lines (which lie over the sheet's first view): still drawn, ${nAlone} times in 0.3 s`);
await page.keyboard.press('Slash'); await page.waitForTimeout(300);
// the menu's row; a body that is no person's
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, for the skeleton');
let rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => r[0] === 'NO SKELETON')[1](); }); const rows2 = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => r[0] === 'SKELETON')[1](); }); const rows3 = await ev(() => __ed.PG.pauseRows().map(r => r[0])); await ev(() => { __ed.PG.tool('bones'); __ed.PG.tool('bones'); });
check(rows.includes('NO SKELETON') && rows2.includes('SKELETON') && rows3.includes('SKELETON ALONE') && !(await bones()).on, `the menu's row says what its next press does, in turn: ${rows.find(q => /SKELETON/.test(q))}, ${rows2.find(q => /SKELETON/.test(q))}, ${rows3.find(q => /SKELETON/.test(q))}`);
await page.keyboard.press('Escape'); await until(() => !__ed.UI.isOpen('pause'), null, 'the menu shut, for the skeleton');
await page.keyboard.press('KeyN'); await until(() => __ed.ED.hero.character === 'codex', null, 'the next hero, for the skeleton'); await page.waitForTimeout(300);
await page.keyboard.press('KeyX'); await page.waitForTimeout(200); b = await bones();
check(!b.on && b.lines.length === 0, 'a hero with no person\'s body has no skeleton to show: X says so and draws none');
for (let i = 0; i < 4 && await ev(() => __ed.ED.hero.character !== 'wanderer'); i++) { await page.keyboard.press('KeyN'); await page.waitForTimeout(600); }
await until(() => __ed.ED.hero.character === 'wanderer', null, 'the Wanderer again, for the skeleton');
// the game version: the game's own figure has the same skeleton to compare
await page.keyboard.press('KeyG'); await until(() => __ed.PG.state().version === 'game', null, 'the game version, for the skeleton'); await page.waitForTimeout(400);
await page.keyboard.press('KeyX'); await page.waitForTimeout(200); await keys(['KeyD']); await page.waitForTimeout(400); b = await bones(); const ng = await drawnIn(300); await shot('17-bones-game'); await keys([]);
check(b.on && ng > 3 && /^STRIDE \d+%$/.test(b.lines[0]), `in the game version too, over the figure the game plays (${b.lines.join(' / ')})`);
// the side course keeps it
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, for the side course\'s skeleton');
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => /SIDE COURSE/.test(r[0]))[1](); });
await page.waitForFunction(() => __ed.game.sceneName === 'playside' && __ed.PG.state().place === 'side' && __ed.PG.onSide.hero, null, { timeout: WAIT }).catch(() => problems.push('never: the side course, for the skeleton'));
await page.waitForTimeout(600); await keys(['KeyD']); await page.waitForTimeout(400); b = await bones(); const ns = await drawnIn(300); await shot('17-bones-side'); await keys([]);
check(b.on && ns > 3 && b.lines.some(l => /^BASE: .*WALK 1/.test(l)), `and it goes with him to the side course (${b.lines.join(' / ')})`);
await page.keyboard.press('KeyX'); await page.waitForTimeout(150); await page.keyboard.press('KeyX'); await page.waitForTimeout(150); check(!(await bones()).on, 'two more presses of X, the skeleton alone and then none, take it away again');
}
}
// ---- 18. a change of move keeps its motion ----
if (await part('18')) {
console.log('\n18. a change of move keeps its motion (Part B: B5)');
await open('playground/yard/wanderer/new');
{
// (each by the game's own steps, run at once and counted: a busy machine's frames change nothing of it)
// a move of the bench's cut by a hit `at` steps in: the worst step of a joint, in the world about his own place, from the cut on; how many steps the
// carry's layer was on; and whether the skeleton's lines said so. Time is left stopped `stop` steps after the cut, for a picture
const cut = (what, at, stop) => ev(([what, at, stop]) => { const g = __ed.game, Y = __ed.PG.inYard, m = Y.mover, r = Y.rig, JN = ['hipC', 'shC', 'head', 'handL', 'handR', 'footL', 'footR']; let was = null, worst = 0, carry = 0, said = false;
  const step = () => { g.advance(1 / 120); const now = JN.map(j => [...r.worldOffset(r.J[j])]); if (was) now.forEach((p, i) => { worst = Math.max(worst, Math.hypot(p[0] - was[i][0], p[1] - was[i][1], p[2] - was[i][2])); }); was = now; if (r.layers().some(q => q.name === 'carry')) { carry++; said = said || __ed.PG.bones.lines.some(l => /CARRY/.test(l)); } };
  Object.assign(m, { x: 264, y: 296, z: 0, vx: 0, vy: 0, vz: 0, facing: 0 }); g.setView('topdown'); for (let i = 0; i < 60; i++) g.advance(1 / 120);
  __ed.PG.act(what); __ed.PG.act('play'); for (let i = 0; i < at; i++) step(); const on = __ed.PG.acts.on, hit = m.knock(Math.PI); for (let i = 0; i < (stop || 60); i++) step(); if (stop) __ed.PG.tool('step');
  return { on: on && on.name, hit, worst, carry, said }; }, [what, at, stop || 0]);
let c = await cut('roll', 30);
check(c.on === 'roll' && c.hit && c.carry > 4 && c.worst < 9, `a roll of the bench's cut by a hit, upside down: he comes round to his feet, no joint going more than ${c.worst.toFixed(1)} units in a step (it leapt 18 before), and the carry's layer is on for ${c.carry} steps`);
await page.keyboard.press('KeyX'); await page.waitForTimeout(150); c = await cut('roll', 30);
check(c.said, 'and with the skeleton on, its lines say CARRY the while');
await page.keyboard.press('KeyX'); await page.waitForTimeout(100); await page.keyboard.press('KeyX'); await page.waitForTimeout(100);
await page.keyboard.press('Slash'); await page.waitForTimeout(250); c = await cut('roll', 30, 4); await page.waitForTimeout(250); await shot('18-cut-roll');
check((await ev(() => __ed.PG.tools.held)) && c.carry > 0, 'four steps after the cut, time stopped: the picture is of him coming round');
await page.keyboard.press('Comma'); await page.waitForTimeout(150); await page.keyboard.press('Slash'); await page.waitForTimeout(250);
// a captured move begun at a run: how fast he went as it began, and for how many steps it was on
const atARun = (x, y, tx, clip) => ev(([x, y, tx, clip]) => { const g = __ed.game, I = g.input, Y = __ed.PG.inYard, m = Y.mover, K = Y.rig.clips; Object.assign(m, { x, y, z: 0, vx: 0, vy: 0, vz: 0 }); g.setView('topdown'); for (let i = 0; i < 40; i++) g.advance(1 / 120); I.hold('right', true); let sp = -1, n = 0, what = null;
  for (let i = 0; i < 400; i++) { if (sp < 0 && __ed.PG.prompt && m.x > tx) { I.hold('interact', true); sp = Math.hypot(m.vx, m.vy); what = __ed.PG.prompt; } else if (sp >= 0) { I.hold('interact', false); I.hold('right', false); } g.advance(1 / 120); if (sp >= 0 && K && K.is(clip)) n++; }
  I.hold('right', false); I.hold('interact', false); return { sp, n, what }; }, [x, y, tx, clip]);
let r = await atARun(216, 152, 260, 'Interact');
check(r.what === 'lever' && r.sp > 30 && r.n > 60, `the lever, used at a run (${r.sp.toFixed(0)} units a second): his captured reach plays all the same (${r.n} steps)`);
await page.waitForTimeout(2600); r = await atARun(360, 194, 408, 'Idle Listening');
check(r.what === 'talk' && r.sp > 30 && r.n > 60, `the villager, spoken to at a run (${r.sp.toFixed(0)}): he listens all the same (${r.n} steps)`);
await page.waitForTimeout(5200);
const hard = await ev(() => { const g = __ed.game, I = g.input, Y = __ed.PG.inYard, m = Y.mover, K = Y.rig.clips; Object.assign(m, { x: 200, y: 296, z: 0, vx: 0, vy: 0, vz: 0 }); g.setView('topdown'); for (let i = 0; i < 40; i++) g.advance(1 / 120); I.hold('right', true); for (let i = 0; i < 60; i++) g.advance(1 / 120); m.z = 110; m.onGround = false; let n = 0, land = -1, sp = 0;
  for (let i = 0; i < 300; i++) { g.advance(1 / 120); if (land < 0 && m.onGround) { land = i; sp = Math.hypot(m.vx, m.vy); I.hold('right', false); } if (K && K.is('Land_Three_Point')) n++; } I.hold('right', false); return { land, sp, n }; });
check(hard.land > 0 && hard.sp > 12 && hard.n > 30, `a hard landing at a run (he lands at ${hard.sp.toFixed(0)}): the three-point landing plays (${hard.n} steps)`);
// the side course: a turn about at a run
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, for the side course\'s turn about');
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => /SIDE COURSE/.test(r[0]))[1](); });
await page.waitForFunction(() => __ed.game.sceneName === 'playside' && __ed.PG.state().place === 'side' && __ed.PG.onSide.hero, null, { timeout: WAIT }).catch(() => problems.push('never: the side course, for the turn about'));
await page.waitForTimeout(600);
const turn = await ev(() => { const g = __ed.game, I = g.input, S = __ed.PG.onSide, r = S.rig; let carry = 0; I.hold('right', true); for (let i = 0; i < 84; i++) g.advance(1 / 120); I.hold('right', false); I.hold('left', true); for (let i = 0; i < 60; i++) { g.advance(1 / 120); if (r.layers().some(q => q.name === 'carry')) carry++; } I.hold('left', false); return { carry }; });
check(turn.carry > 4, `on the side course a turn about at a run is carried too (${turn.carry} steps)`);
}
}
// ---- 19. the camera ring, and his black shape (the bigger playground's second tool) ----
if (await part('19')) {
console.log('\n19. the camera ring and the black shape (the bigger playground)');
await station('ring');
{
// (the ring's turns and his run of the eight by the game's own steps, run at once and counted, as the ladders')
const at0 = await ev(() => { const g = __ed.game; g.setView('threequarter'); for (let i = 0; i < 24; i++) g.advance(1 / 120); return { view: g.baseView.id, yaw: g.yaw || 0 }; });
await page.keyboard.press('KeyO'); await page.waitForTimeout(200);
const on = await ev(() => ({ ring: __ed.PG.tools.ring, line: __ed.PG.ring.line }));
check(on.ring && /^RING: THREE-QUARTER, TURNED \d+$/.test(on.line || ''), `O turns the camera ring on, and a line under the place's name says where it is (${on.line})`);
const round = await ev(y0 => { const g = __ed.game, PG = __ed.PG, M = () => PG.inYard.mover, E8 = PG.ring.eight, R = { seen: [], far: 0, dist: 0 };
  const off = () => { const m = M(); let best = 1e9; for (let i = 0; i < 200; i++) { const p = E8.at(i / 100); best = Math.min(best, Math.hypot(p[0] - m.x, p[1] - m.y)); } return best; };
  const turn = () => ((Math.round((g.yaw || 0) - y0) % 360) + 360) % 360, n = Math.round(PG.ring.every * 120 * 5) + 40; let was = g.baseView.id + ' ' + turn(), px = M().x, py = M().y; const u0 = PG.ring.u;
  for (let i = 0; i < n; i++) { g.advance(1 / 120); const now = g.baseView.id + ' ' + turn(); if (now !== was) { R.seen.push(now); was = now; } const m = M(); R.dist += Math.hypot(m.x - px, m.y - py); px = m.x; py = m.y; if (i > 120 && i % 4 === 0) R.far = Math.max(R.far, off()); }
  return Object.assign(R, { auto: PG.ring.auto, secs: n / 120, times: (PG.ring.u - u0) / 2, line: PG.ring.line }); }, at0.yaw);
check(round.seen.join(', ') === 'topdown 0, brawler 0, iso 45, threequarter 45, topdown 45', `the view goes round the yard's four, one every two and a half seconds, and turns an eighth each time round (${round.seen.join(', ')})`);
check(round.auto && round.far < 5 && round.times > 1.5 && round.dist / round.secs > 70 && round.dist / round.secs < 95, `the stick let go, he runs the eight by himself: ${round.times.toFixed(1)} times round in ${round.secs.toFixed(0)} seconds at ${(round.dist / round.secs).toFixed(0)} units a second, never more than ${round.far.toFixed(1)} from its line`);
const mine = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, E8 = PG.ring.eight, R = {};
  const off = () => { const m = M(); let best = 1e9; for (let i = 0; i < 200; i++) { const p = E8.at(i / 100); best = Math.min(best, Math.hypot(p[0] - m.x, p[1] - m.y)); } return best; };
  const pace = (n, from) => { let s = 0, far = 0; for (let i = 0; i < n; i++) { g.advance(1 / 120); if (i >= from) { s += Math.hypot(M().vx, M().vy); if (i % 4 === 0) far = Math.max(far, off()); } } return [s / (n - from), far]; };
  I.hold('up', true); for (let i = 0; i < 30; i++) g.advance(1 / 120); R.stick = !PG.ring.auto; I.hold('up', false); for (let i = 0; i < 300; i++) g.advance(1 / 120); R.again = PG.ring.auto; R.back = off();
  I.hold('sprint', true); [R.sprint, R.sprintFar] = pace(360, 120); I.hold('sprint', false); I.hold('walk', true); [R.walk, R.walkFar] = pace(300, 150); I.hold('walk', false); return R; });
check(mine.stick && mine.again && mine.back < 5, `the stick takes him back, and let go he is on the eight again (${mine.back.toFixed(1)} from its line)`);
check(mine.sprint > 105 && mine.sprintFar < 6 && mine.walk > 25 && mine.walk < 55 && mine.walkFar < 5, `sprint held he sprints it (${mine.sprint.toFixed(0)} units a second, ${mine.sprintFar.toFixed(1)} from the line at most), the walk key walks it (${mine.walk.toFixed(0)})`);
const sw = await ev(() => { const g = __ed.game, PG = __ed.PG, R = {}, yaw = () => ((Math.round(g.yaw || 0) % 360) + 360) % 360; PG.tool('views'); R.sheet = PG.tools.sheet && !PG.tools.ring; R.view = g.baseView.id; R.yaw = yaw();
  PG.tool('ring'); R.ring = PG.tools.ring && !PG.tools.sheet && g.viewports.length === 0; for (let i = 0; i < 330; i++) g.advance(1 / 120); R.moved = g.baseView.id; PG.tool('ring'); R.off = !PG.tools.ring; R.view2 = g.baseView.id; R.yaw2 = yaw(); R.line = PG.ring.line; return R; });
const yaw0 = ((Math.round(at0.yaw) % 360) + 360) % 360;
check(sw.sheet && sw.view === at0.view && sw.yaw === yaw0, `the four views take the ring's place, and the view is as it was before the ring (${sw.view}, turned ${sw.yaw})`);
check(sw.ring && sw.moved !== at0.view && sw.off && sw.view2 === at0.view && sw.yaw2 === yaw0 && !sw.line, 'the ring takes the four views\' place in turn; off, the view and its turn are as they were, and its line is gone');
// his black shape: B. The screen's own dark pixels, before and after, him standing where he was put
await ev(() => { const g = __ed.game; __ed.PG.spot('ring'); g.setView('threequarter'); for (let i = 0; i < 60; i++) g.advance(1 / 120); });
const dark = () => ev(() => { const g = __ed.game; g.advance(1 / 120, { draw: true }); const s = g.screen, d = s.ctx.getImageData(0, 0, s.buf.width, s.buf.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 250 && d[i] < 90 && d[i + 1] < 90 && d[i + 2] < 90) n++; return n; });   // (dark, not black alone: the yard's light lifts a black figure to a dark grey)
const d0 = await dark(); await page.keyboard.press('KeyB'); await page.waitForTimeout(250); const sh = await ev(() => ({ on: __ed.PG.tools.shade, drawn: __ed.PG.ring.shaded })), d1 = await dark();
check(sh.on && sh.drawn && d1 - d0 > 60, `B draws him as a black shape (${d1 - d0} more dark pixels on the screen)`);
await page.waitForTimeout(200); await shot('19-shape');
await page.keyboard.press('KeyO'); const brawl = await until(() => __ed.PG.tools.ring && __ed.PG.ring.auto && __ed.game.baseView.id === 'brawler', null, 'the brawler\'s view, by the ring'); await page.waitForTimeout(700); await shot('19-ring');
check(brawl && await ev(() => __ed.PG.tools.shade && __ed.PG.ring.shaded), 'the ring on over the black shape: the picture is of him running the eight, black, in the brawler\'s view');
// the menu's two rows, each what its press does
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, with the ring on'); await page.waitForTimeout(300); await shot('19-menu');
let rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.includes('STOP THE RING') && rows.includes('HIS OWN COLOURS'), `the menu has a row for the ring and one for the shape, each what its press does (${rows.join(' | ')})`);
await ev(() => { __ed.PG.pauseRows().find(r => r[0] === 'STOP THE RING')[1](); }); await page.waitForTimeout(200);
await ev(() => { __ed.PG.pauseRows().find(r => r[0] === 'HIS OWN COLOURS')[1](); }); await page.waitForTimeout(250);
rows = await ev(() => __ed.PG.pauseRows().map(r => r[0])); const offs = await ev(() => { const g = __ed.game, PG = __ed.PG, R = { shut: !__ed.UI.isOpen('pause'), ring: PG.tools.ring, shade: PG.tools.shade, shaded: PG.ring.shaded, view: g.baseView.id }; PG.spot('ring'); for (let i = 0; i < 60; i++) g.advance(1 / 120); return R; }), d2 = await dark();
check(rows.includes('CAMERA RING') && rows.includes('BLACK SHAPE') && offs.shut && !offs.ring && !offs.shade && !offs.shaded && offs.view === 'threequarter' && d1 - d2 > 60, `pressed, each is off, the menu shut, and he is in his own colours again (${d1 - d2} fewer dark pixels, at the same spot)`);
// the game version: the ring turns its view and the game's hero is drawn black, and nobody runs him; the side course has the shape and no ring
for (let i = 0; i < 8 && await ev(() => __ed.PG.state().version !== 'game'); i++) { await page.keyboard.press('KeyG'); await page.waitForFunction(() => __ed.PG.state().version === 'game', null, { timeout: 2500, polling: 50 }).catch(() => {}); }
await until(() => __ed.PG.state().version === 'game', null, 'the game version, for the ring'); await page.waitForTimeout(300);
const gv = await ev(() => { const g = __ed.game, PG = __ed.PG, R = { view: g.baseView.id, x: __ed.ED.hero.x, y: __ed.ED.hero.y }; PG.tool('ring'); PG.tool('shade'); for (let i = 0; i < 330; i++) g.advance(1 / 120);
  Object.assign(R, { ring: PG.tools.ring, moved: g.baseView.id, auto: PG.ring.auto, shaded: PG.ring.shaded, still: Math.hypot(__ed.ED.hero.x - R.x, __ed.ED.hero.y - R.y) < 1 }); PG.tool('ring'); PG.tool('shade'); for (let i = 0; i < 4; i++) g.advance(1 / 120); R.back = g.baseView.id; return R; });
check(gv.ring && gv.moved !== gv.view && !gv.auto && gv.still && gv.shaded && gv.back === gv.view, `in the game version the ring turns the view (${gv.view} to ${gv.moved}) and nobody runs him; B blackens the game's hero too`);
for (let i = 0; i < 8 && await ev(() => __ed.PG.state().version !== 'new'); i++) { await page.keyboard.press('KeyG'); await page.waitForFunction(() => __ed.PG.state().version === 'new', null, { timeout: 2500, polling: 50 }).catch(() => {}); }
await until(() => __ed.PG.state().version === 'new', null, 'the new version again, after the ring'); await page.waitForTimeout(300);
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, for the side course\'s shape');
await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => /SIDE COURSE/.test(r[0]))[1](); });
await page.waitForFunction(() => __ed.game.sceneName === 'playside' && __ed.PG.state().place === 'side' && __ed.PG.onSide.hero, null, { timeout: WAIT }).catch(() => problems.push('never: the side course, for the shape'));
await page.waitForTimeout(600); await page.keyboard.press('KeyO'); await page.waitForTimeout(200); await page.keyboard.press('KeyB'); await page.waitForTimeout(400);
rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(await ev(() => !__ed.PG.tools.ring && __ed.PG.tools.shade) && !rows.includes('CAMERA RING') && rows.includes('HIS OWN COLOURS'), 'the side course has one view and no ring (O says so); B blackens him there, and the menu has its row');
await shot('19-side-shape'); await page.keyboard.press('KeyB'); await page.waitForTimeout(150);
}
}
// ---- 20. starting again at once (the bigger playground's third tool) ----
if (await part('20')) {
console.log('\n20. starting again at once (the bigger playground)');
await station('kerb');
{
// Y: back at the reset point of the station he is at
await hold('KeyD', 500); const away = await body(); await page.keyboard.press('KeyY'); await page.waitForTimeout(200);
const back = await ev(() => { const m = __ed.PG.inYard.mover, p = __ed.PG.spots.kerb; return { d: Math.hypot(m.x - p[0], m.y - p[1]), x0: p[0], last: __ed.PG.start.last, line: __ed.PG.start.line }; });
check(away.x > back.x0 + 15 && back.d < 2 && back.last === 'kerb' && !back.line, `Y puts him back at the reset point of the station he is at (from ${away.at})`);
// (the rest by the game's own steps, run at once and counted)
const st = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, Y = () => PG.inYard, R = {}, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, sp = () => Math.hypot(M().vx, M().vy);
  // how he arrives: at the pace chosen on the step he is put there, no key held, the way the station faces
  R.pace = []; for (const i of [1, 2, 3]) { PG.startAs('pace', i); PG.again(); run(1); const v1 = sp(); run(40); R.pace.push({ v1, v: sp(), going: PG.start.going, east: M().x - PG.spots.kerb[0] }); }
  PG.again(); R.kerb = null; for (let i = 0; i < 200; i++) { g.advance(1 / 120); if (M().stumbled && !R.kerb) R.kerb = M().stumbled; } R.line = PG.start.line;   // (arriving at a sprint, the kerb trips him with no key held)
  PG.again(); run(20); I.hold('left', true); run(3); R.stick = !PG.start.going; I.hold('left', false);
  // his breath, his hearts and his hands
  PG.startAs('pace', 0); PG.startAs('breath', 2); PG.startAs('hearts', 2); PG.startAs('hands', 1); PG.again();
  R.as = { stamina: M().stamina, hearts: Y().hp.n, limp: M().limp, holding: !!M().holding, mine: M().holding === Y().pots[3], going: PG.start.going, line: PG.start.line };
  run(80); R.lifted = !M().lifting && !!M().holding;
  I.tap('attack'); run(150); R.thrown = { holding: !!M().holding, gone: Y().pots[3].gone > 1e8, three: Y().pots.slice(0, 3).every(q => q.gone <= 0) }; PG.again(); run(2); R.again = !!M().holding && Y().pots[3].gone <= 0;
  PG.startAs('breath', 1); PG.again(); R.half = M().stamina / M().staminaMax;
  for (const k of ['breath', 'hearts', 'hands', 'pace']) PG.startAs(k, 0); PG.again(); R.plain = { full: M().stamina === M().staminaMax, hearts: Y().hp.n, holding: !!M().holding, line: PG.start.line };
  // away from every sign, Y goes back to the station he was last at
  Object.assign(M(), { x: 700, y: 584, vx: 0, vy: 0 }); run(30); g.advance(1 / 120, { draw: true }); R.far = { station: PG.station, last: PG.start.last }; R.far.ok = PG.again(); R.far.d = Math.hypot(M().x - PG.spots.kerb[0], M().y - PG.spots.kerb[1]);   // (the station he is at is read as the frame is drawn)
  return R; });
check(st.pace[0].v1 > 25 && st.pace[0].v1 < 50 && st.pace[1].v1 > 80 && st.pace[1].v1 < 90 && st.pace[2].v1 > 118 && st.pace.every(q => q.going && q.east > 5 && Math.abs(q.v - q.v1) < 12), `set to arrive at a walk, a run or a sprint he is at that pace on the step he is put there, no key held (${st.pace.map(q => q.v1.toFixed(0)).join(', ')} units a second), and goes on the way the station faces`);
check(st.kerb === 'curb' && st.line === 'STARTS: ARRIVES: AT A SPRINT', `so at the kerb, arriving at a sprint, it trips him with no key held; the label says how he starts (${st.line})`);
check(st.stick, 'a touch of the stick and he is the player\'s again');
check(st.as.stamina === 0 && st.as.hearts === 1 && st.as.limp === 1 && st.as.holding && st.as.mine && st.lifted && st.as.line === 'STARTS: BREATH: SPENT, HEARTS: 1, LIMPING, HANDS: A POT', `his breath spent, on his last heart and limping, a pot lifted: each as set, none played for (${st.as.line})`);
check(!st.thrown.holding && st.thrown.gone && st.thrown.three && st.again, 'thrown, the tool\'s pot breaks and stays gone, the yard\'s own three where they were; started again, it is in his hands again');
check(Math.abs(st.half - .5) < .01 && st.plain.full && st.plain.hearts === 3 && !st.plain.holding && !st.plain.line, 'half a breath is half; and with all four as a visit begins he starts whole, his hands empty, the label saying nothing');
check(st.far.station === null && st.far.last === 'kerb' && st.far.ok && st.far.d < 2, 'away from every sign, Y goes back to the station he was last at');
// the menu: START AS, its rows each their next choice at a press, and the start itself
await page.keyboard.press('Escape'); await until(() => __ed.UI.isOpen('pause'), null, 'the menu, for START AS');
let rows = await ev(() => { const R = __ed.PG.pauseRows(); R.find(r => /^START AS/.test(r[0]))[1](); return __ed.PG.pauseRows().map(r => r[0]); });
check(await ev(() => __ed.PG.start.sub === 'start') && rows.join(' | ') === 'BACK | BREATH: FULL | HEARTS: 3 | HANDS: EMPTY | ARRIVES: STANDING | WEIGHT: AS HE IS | SIZE: AS HE IS | START AGAIN HERE', `the menu's START AS row opens its own eight (${rows.join(' | ')})`);
await ev(() => { const R = __ed.PG.pauseRows(); R[4][1](); __ed.PG.pauseRows()[4][1](); }); rows = await ev(() => __ed.PG.pauseRows().map(r => r[0])); await page.waitForTimeout(300); await shot('20-start-as');
check(rows[4] === 'ARRIVES: AT A RUN' && await ev(() => __ed.UI.isOpen('pause')), 'a press of a row is its next choice, the menu still open (pressed twice: ARRIVES: AT A RUN)');
await ev(() => { __ed.PG.pauseRows()[0][1](); }); rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.length > 10 && rows.some(q => /^START AS/.test(q)) && await ev(() => __ed.PG.start.sub === null && /^START AS/.test(__ed.PG.pauseRows()[__ed.UI.focus][0])), 'BACK is the menu\'s own rows again, the START AS row lit');
const go = await ev(() => { const PG = __ed.PG, R = PG.pauseRows(); R.find(r => /^START AS/.test(r[0]))[1](); const S = PG.pauseRows(); S[S.length - 1][1](); const m = PG.inYard.mover; return { shut: !__ed.UI.isOpen('pause'), d: Math.hypot(m.x - PG.spots.kerb[0], m.y - PG.spots.kerb[1]), v: Math.hypot(m.vx, m.vy), going: PG.start.going }; });
check(go.shut && go.d < 4 && go.v > 80 && go.going, `START AGAIN HERE shuts the menu and starts him, at a run as set (${go.v.toFixed(0)})`);
// what his body is (what the plan's B11 asks of the playground; the engine's section 11m): the list's weight and size are his at once and at every start, and never chosen are never told
const heavy = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, M = () => PG.inYard.mover, R = {}, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); };
  const stops = () => {   // (how far he goes on from a run along the south side's lane, the stick let go)
     PG.startAs('pace', 0); PG.again(); Object.assign(M(), { x: 700, y: 39 * 16 }); run(30); I.hold('right', true); run(150); I.hold('right', false); const x = M().x; run(150); return M().x - x; };
  PG.spot('gestures'); run(5); R.was = [M().mass, M().size, M().r]; R.own = stops();
  PG.startAs('weight', 3); R.at = M().mass; R.heavy = stops(); R.kept = M().mass; R.line = PG.start.line; PG.startAs('weight', 0); R.back = M().mass;
  PG.startAs('size', 3); R.big = [M().size, M().r]; PG.again(); run(20); R.kept2 = M().size; R.head = PG.inYard.rig.o.size * PG.inYard.rig.J.head[2]; PG.startAs('size', 0); PG.again(); run(20); R.head0 = PG.inYard.rig.o.size * PG.inYard.rig.J.head[2]; R.size0 = M().size; return R; });
check(heavy.was.join() === [undefined, undefined, 5].join() || (heavy.was[0] === 1 && heavy.was[1] === 1 && heavy.was[2] === 5), `his weight and his size are his own until they are chosen (${heavy.was.join(', ')})`);
check(heavy.at === 4 && heavy.kept === 4 && heavy.back === 1 && heavy.heavy > heavy.own * 1.5 && heavy.line === 'STARTS: WEIGHT: FOUR TIMES', `four times as heavy at a press, and at the next start: he takes longer to stop (${heavy.own.toFixed(1)} units, ${heavy.heavy.toFixed(1)} at four times), the label says so, and his own weight is back at a press`);
check(heavy.big[0] === 2 && heavy.big[1] === 10 && heavy.kept2 === 2 && heavy.head > heavy.head0 * 1.7 && heavy.size0 === 1, `and twice the size, he and the ground he takes up with him (${heavy.head.toFixed(0)} units to his head's middle against ${heavy.head0.toFixed(0)})`);
await ev(() => { __ed.PG.startAs('size', 3); __ed.PG.again(); }); await page.waitForTimeout(500); await shot('20-size'); await ev(() => { __ed.PG.startAs('size', 0); __ed.PG.startAs('pace', 2); __ed.PG.spot('kerb'); __ed.PG.again(); }); await standing();
await ev(() => { __ed.PG.startAs('pace', 0); __ed.PG.again(); }); await page.waitForTimeout(200);
check(await ev(() => __ed.PG.start.sub === null), 'and the menu shut, its next opening is its own rows');
// a visit's start, by no station that has a reset point: Y says so and leaves him
await open('playground/yard/wanderer/new'); const none = await ev(() => { const PG = __ed.PG, m = PG.inYard.mover, x = m.x, y = m.y, ok = PG.again(); return { ok, moved: Math.hypot(PG.inYard.mover.x - x, PG.inYard.mover.y - y), last: PG.start.last }; });
check(none.ok === false && none.moved === 0 && none.last === null, 'at a visit\'s start, by no station with a reset point, Y says so and leaves him where he is');
// the side course: Y is the reset point alone, and the menu has no START AS
await open('playground/side/wanderer/hill'); await page.waitForTimeout(300); const sx = await ev(() => __ed.PG.onSide.hero.x); await hold('KeyD', 500); const sx1 = await ev(() => __ed.PG.onSide.hero.x); await page.keyboard.press('KeyY'); await page.waitForTimeout(250);
const side = await ev(() => ({ x: __ed.PG.onSide.hero.x, rows: __ed.PG.pauseRows().map(r => r[0]) }));
check(sx1 > sx + 10 && Math.abs(side.x - sx) < 2 && !side.rows.some(q => /^START AS/.test(q)), 'on the side course Y puts him back at the station\'s reset point, and the menu has no START AS');
}
}
// ---- 21. the gestures: a point, a shrug, a no, hands up (Part H's H1; the engine's section 11f) ----
if (await part('21')) {
console.log('\n21. the gestures: point, shrug, no, hands up (Part H: H1)');
await station('gestures'); await page.waitForTimeout(2700);   // (the place's card off the screen: these pictures are of him)
{
const names = await ev(() => __ed.PG.inYard.wheels.gestures.items.map(i => i.id)), wPoint = await word('gesture.point');
// on the wheel: the third slot's button held, the mouse moved a new entry's way, the button let go
await until(() => { const m = __ed.PG.inYard.mover; return m.onGround && Math.hypot(m.vx, m.vy) < 1; }, null, 'standing still at the gestures');
await page.keyboard.down('Digit3'); await until(() => __ed.PG.inYard.wheels.gestures.open, null, 'the gestures\' wheel, at its station');
const e4 = await ev(() => { const w = __ed.PG.inYard.wheels.gestures, at = w.entryAt(w.items.findIndex(i => i.id === 'point')), c = document.querySelector('canvas'), rc = c.getBoundingClientRect(), sc = __ed.game.screen; return { x: rc.left + at[0] / sc.W * rc.width, y: rc.top + at[1] / sc.H * rc.height }; });
await page.mouse.move(e4.x - 24, e4.y - 8); await page.mouse.move(e4.x, e4.y); await page.waitForTimeout(150); const lit = await ev(() => __ed.PG.inYard.wheels.gestures.i); await shot('21-wheel'); await page.keyboard.up('Digit3');
check(names.join() === 'wave,nod,beckon,bow,point,shrug,no,handsUp,salute,help,toast,talk' && lit === 4 && await until(w => __ed.PG.inYard.gesture === 'point' && __ed.PG.said === w, wPoint, 'a point from the wheel'), `the wheel of gestures has all that he says with a hand or his head, and the mouse moved one's way picks it: a point (${names.join(' ')}; lit ${lit})`);
await page.waitForTimeout(250); await shot('21-point');
check(await until(() => __ed.PG.inYard.gesture === null, null, 'the point over'), 'and the point ends by itself');
// (the rest by the game's own steps, run at once and counted)
const G = await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG, Y = () => PG.inYard, M = () => Y().mover, rig = () => Y().rig, J = () => rig().J, R = {}, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); };
  const arm = () => { const d = [0, 1, 2].map(i => J().handR[i] - J().shR[i]); return [Math.atan2(d[1], d[0]), Math.atan2(d[2], Math.hypot(d[0], d[1])), Math.hypot(d[0], d[1], d[2]) / (rig().o.armUpper + rig().o.armLower)]; };
  PG.spot('gestures'); run(60);
  // the point: his head turned to the station's sign, his arm out along it; his body says it, so another screen would show it
  R.made = PG.gesture('point'); run(60); R.point = { head: [rig().headYaw, rig().headPitch], arm: arm(), act: M().rigState().act, left: J().handL[2] < J().shL[2] - 3 }; run(90); R.pointOver = Y().gesture;
  // the shrug and the no
  const sh0 = J().shR[2]; PG.gesture('shrug'); run(45); R.shrug = { up: J().shR[2] - sh0, out: J().handR[1] - J().shR[1], outL: J().shL[1] - J().handL[1], chin: rig().headPitch }; run(80); R.shrugOver = Y().gesture;
  PG.gesture('no'); R.no = [0, 0]; for (let i = 0; i < 150; i++) { run(1); R.no[0] = Math.min(R.no[0], rig().headYaw); R.no[1] = Math.max(R.no[1], rig().headYaw); } R.noOver = Y().gesture;
  // hands up: it stays; his face is kept, so the stick pulled toward his back backs him off; picked again, it is let go
  const f0 = M().facing, y0 = M().y; PG.gesture('handsUp'); run(360); R.up = { on: Y().gesture, over: Math.min(J().handR[2], J().handL[2]) - J().head[2] };
  I.hold('up', true); run(120); R.back = { dx: y0 - M().y, turned: Math.abs(M().facing - f0), v: Math.hypot(M().vx, M().vy), on: Y().gesture }; I.hold('up', false); run(30);   // (he faces south at the station: his back is to the north)
  R.again = PG.gesture('handsUp'); run(60); R.down = { on: Y().gesture, hands: Math.max(J().handR[2], J().handL[2]) - J().head[2] };
  // one of the wheel's held poses and one of these take each other's place, and a cut ends one
  PG.spot('gestures'); run(30); PG.gesture('wave'); run(10); const w1 = Y().gesture; PG.gesture('shrug'); run(5); const w2 = Y().gesture; PG.gesture('joy'); run(5); R.swap = [w1, w2, Y().gesture, !!M().does('shrug')].join(); run(240);
  PG.gesture('handsUp'); run(40); I.tap('attack'); run(12); R.cut = { on: Y().gesture, blade: !!Y().blade.state }; run(120);
  // away from every sign he points straight ahead, his head with it
  Object.assign(M(), { x: 700, y: 584, vx: 0, vy: 0 }); run(30); g.advance(1 / 120, { draw: true }); R.far = { station: PG.station }; PG.gesture('point'); run(60); R.far.head = rig().headYaw; R.far.arm = arm(); run(120);
  return R; });
const f2 = v => (+v).toFixed(2);
check(G.made === 'point' && G.point.act === 'point' && G.point.head[0] > .6 && Math.abs(G.point.head[1]) < .1 && Math.abs(G.point.arm[0] - G.point.head[0]) < .12 && Math.abs(G.point.arm[1] - G.point.head[1]) < .12 && G.point.arm[2] > .95 && G.point.left && G.pointOver === null, `at a station the point goes to its sign's place, level: his head turned to it and his right arm straight out the same way, his left left alone (the head ${f2(G.point.head[0])} round and ${f2(G.point.head[1])} up; the arm ${f2(G.point.arm[0])} and ${f2(G.point.arm[1])}, ${f2(G.point.arm[2])} of its length)`);
check(G.shrug.up > 1 && G.shrug.out > 3 && Math.abs(G.shrug.out - G.shrug.outL) < .1 && G.shrug.chin > .08 && G.shrugOver === null, `the shrug lifts both shoulders and puts both hands out, and ends by itself (${f2(G.shrug.up)} up, ${f2(G.shrug.out)} out)`);
check(G.no[0] < -.4 && G.no[1] > .4 && G.noOver === null, `the no turns his head to one side and the other, and ends by itself (${f2(G.no[0])} to ${f2(G.no[1])})`);
check(G.up.on === 'handsUp' && G.up.over > 0 && G.back.on === 'handsUp' && G.back.dx > 8 && G.back.turned < .05 && G.back.v > 5 && G.back.v < 45, `hands up stays up, both hands over his head's middle; the stick pulled toward his back backs him off slowly, his face kept the way it was (3 seconds on, ${f2(G.up.over)} over; ${f2(G.back.dx)} units back at ${f2(G.back.v)}, turned ${f2(G.back.turned)})`);
check(G.again === null && G.down.on === null && G.down.hands < -3, 'picked again, hands up is let go and his arms come down');
check(G.swap === 'wave,shrug,joy,false', `one gesture takes another's place (${G.swap})`);
check(G.cut.on === null && G.cut.blade, 'a cut ends hands up: the sword is in his hand again and strikes');
check(G.far.station === null && Math.abs(G.far.head) < .05 && Math.abs(G.far.arm[0]) < .12 && G.far.arm[2] > .95, `away from every sign the point is straight ahead, his head with it (the head ${f2(G.far.head)}, the arm ${f2(G.far.arm[0])})`);
// what it looks like, from above and in the game's own view
await ev(() => { __ed.PG.spot('gestures'); }); await page.waitForTimeout(350);
for (const [id, ms] of [['shrug', 330], ['no', 300], ['handsUp', 500]]) { await ev(id => { __ed.PG.gesture(id); }, id); await page.waitForTimeout(ms); await shot('21-' + (id === 'handsUp' ? 'hands-up' : id)); if (id !== 'handsUp') await until(() => __ed.PG.inYard.gesture === null, null, 'the ' + id + ' over'); }
await ev(() => { __ed.game.setView('iso'); }); await page.waitForTimeout(500); await shot('21-hands-up-iso');
await ev(() => { __ed.PG.gesture('handsUp'); }); await page.waitForTimeout(400); await ev(() => { __ed.PG.gesture('point'); }); await page.waitForTimeout(450); await shot('21-point-iso'); await ev(() => { __ed.game.setView('topdown'); });
// a hero with no person's body makes those he has of his own, and none he has no hands for
await open('playground/yard/codex/new/gestures'); const cx = await ev(() => ({ none: __ed.PG.gesture('toast'), made: __ed.PG.gesture('point'), station: __ed.PG.station, hero: __ed.PG.state().hero }));
check(cx.made === 'point' && cx.none === null && cx.station === 'gestures' && cx.hero === 'codex', `a hero with no person's body stands at the station, makes a point of his own, and drinks to nobody (${cx.hero}: ${cx.made}, ${cx.none})`);
}
}
// ---- 22. the body's reactions on the bench (what Part B's B4 asks of the playground; the engine's section 11e) ----
if (await part('22')) {
console.log('\n22. the body\'s reactions on the bench (Part B: B4)');
await station('gestures');
{
// (by the game's own steps, run at once and counted)
const B = await ev(() => { const g = __ed.game, PG = __ed.PG, rig = () => PG.inYard.rig, R = { names: PG.acts.names.filter(n => /^react/.test(n)), all: PG.acts.names.length }, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); };
  // a play: the furthest his chest goes from where it stood, in his own frame (forward, to his right, up)
  const play = () => { run(150); const b = rig().J.shC.slice(), r = PG.act('play'); let m = [0, 0, 0], top = 0; for (let i = 0; i < 40; i++) { run(1); const d = [0, 1, 2].map(k => rig().J.shC[k] - b[k]), l = Math.hypot(d[0], d[1], d[2]); if (l > top) { top = l; m = d; } } return { r, m, top }; };
  PG.act('reactHurt'); R.chosen = [PG.acts.name, PG.acts.react].join(); R.rows = PG.pauseRows().map(r => r[0]);
  // the hurt from each of the four sides, three plays a side, the third control on to the next side
  R.hurt = []; for (let side = 0; side < 4; side++) { const three = [play(), play(), play()]; R.hurt.push({ from: PG.acts.from, hard: three.map(q => q.r ? q.r.hard : -1).join(''), top: three.map(q => q.top), way: three[1].m }); PG.act('moment'); run(2); }
  R.round = PG.acts.from; R.row = PG.pauseRows().map(r => r[0]).find(r => /^IT COMES/.test(r)); R.first = play().r.hard;
  // the others
  PG.act('reactJolt'); R.jolt = play().m; PG.act('reactBrace'); R.brace = play().m;
  PG.act('reactHeadHit'); run(150); const h0 = rig().J.head[2]; PG.act('play'); PG.act('play'); R.head = 0; for (let i = 0; i < 40; i++) { run(1); R.head = Math.max(R.head, h0 - rig().J.head[2]); }
  PG.act('reactLand'); R.land = [play(), play(), play()].map(q => q.r ? q.r.hard : -1).join(''); PG.act('rungs'); R.loop = [!!PG.act('play')]; run(300); R.loop.push(!!PG.inYard.mover.does('rungs'), !!PG.act('play')); run(5); R.loop.push(!!PG.inYard.mover.does('rungs'));
  run(200); R.still = Math.hypot(PG.inYard.mover.vx, PG.inYard.mover.vy); PG.act('roll'); R.back = PG.pauseRows().map(r => r[0]).includes('HOLD A MOMENT OF IT'); return R; });
const f2 = v => (+v).toFixed(2);
check(B.names.join() === 'reactHurt,reactHeadHit,reactBrace,reactJolt,reactLand,reactSlope,reactStart,reactStop,reactStartle,reactGuardHit' && B.chosen === 'reactHurt,hurt' && B.rows.includes('ACTION: REACTHURT') && B.rows.includes('IT COMES FROM AHEAD') && !B.rows.includes('HOLD A MOMENT OF IT') && B.back, `the bench has the engine's ten reactions after its actions, and with one chosen the menu's third row is the side it comes from (${B.names.join(' ')}; ${B.all} in all)`);
check(B.hurt.every((h, i) => h.from === i && h.hard === '012' && h.top[0] > .8 && h.top[1] > h.top[0] * 1.5 && h.top[2] > h.top[1] * 1.1), `played, the hurt throws his chest further at each play, light, middling and full, from every side (from ahead ${B.hurt[0].top.map(f2).join(', ')} units)`);
check(B.hurt[0].way[0] < -2 && B.hurt[1].way[1] < -2 && B.hurt[2].way[0] > 2 && B.hurt[3].way[1] > 2 && Math.abs(B.hurt[0].way[1]) < .5 && Math.abs(B.hurt[1].way[0]) < .5, `and away from the side it comes from: back from ahead, to his left from his right, forward from behind, to his right from his left (${B.hurt.map(h => f2(h.way[0]) + ', ' + f2(h.way[1])).join('; ')})`);
check(B.round === 0 && B.row === 'IT COMES FROM AHEAD' && B.first === 0, 'the fourth turn of the side is ahead again, and the next play light again');
check(B.jolt[0] < -.4 && B.brace[0] > .4 && B.head > .8 && B.still < 1, `a jolt from ahead rocks him back, a brace leans him into it, a bumped head goes down between his shoulders, and none of them moves him (${f2(B.jolt[0])}, ${f2(B.brace[0])}, ${f2(B.head)} down)`);
check(/^[12]{3}$/.test(B.land) && B.loop.join() === 'true,true,true,false', `a landing, which answers no light touch, plays middling and full alone; an action that goes round is put away as it is played again (${B.land}; ${B.loop.join(' ')})`);
// what it looks like: the whole of a hurt from his right, in slow motion
await ev(() => { const PG = __ed.PG; PG.spot('gestures'); __ed.game.setView('iso'); PG.act('reactHurt'); PG.act('moment'); }); await page.waitForTimeout(500);
await ev(() => { const PG = __ed.PG; PG.tool('slow'); PG.act('play'); PG.act('play'); PG.act('play'); }); await page.waitForTimeout(260); await shot('22-hurt'); await ev(() => { __ed.PG.tool('slow'); __ed.game.setView('topdown'); __ed.PG.act('roll'); }); await page.waitForTimeout(400);
// a hero with no person's body: said, and nothing breaks
await open('playground/yard/codex/new/gestures'); const cr = await ev(() => { const PG = __ed.PG; PG.act('reactHurt'); return { r: PG.act('play'), no: PG.acts.no }; });
check(cr.r === null && cr.no === 'tool.react_note', 'a hero whose body is no person\'s has none, and the bench says so');
}
}
// ---- 23. the house (the south side's first ground: the plan's F7, F8, F9, H4, H5) ----
if (await part('23')) {
console.log('\n23. the house');
{
const N = -Math.PI / 2, W = Math.PI, hm = () => ev(() => __ed.PG.ground('house')), prompt = id => until(id => __ed.PG.prompt === id, id, 'the prompt ' + id), said = async id => until(w => __ed.PG.said === w, await word(id), 'the word ' + id);
const stand = async (x, y, f) => { await put(x, y, 0, f); await page.waitForTimeout(120); };   // (put on a spot by a thing, at rest, the way he faces)
const free = () => until(() => { const m = __ed.PG.inYard.mover; return !m.operating && !m.lifting && m.onGround && !m.action && Math.hypot(m.vx, m.vy) < 4; }, null, 'his hands free');
const thing = (k, f, what) => until(([k, f]) => { const t = __ed.PG.ground('house').things[k]; return new Function('t', 'return ' + f)(t); }, [k, f], what);
const use = async id => { const p = await prompt(id); await page.keyboard.press('KeyE'); return p; };
// every station of the house at its address, with its sign and lines of how-to that are words
const ids = ['handwork', 'door', 'pull', 'slider', 'locked', 'gate', 'hatch', 'read', 'setdown', 'kneel'];
for (const id of ids) { await station(id); const h = await ev(id => __ed.PG.howto(id), id); check(h.length > 0 && h.every(l => l.length > 12 && !/playground\.|\{key/.test(l)), `${id}: ${h.length} line${h.length > 1 ? 's' : ''} of how-to (${h[0]})`); }
// hand work
await station('handwork'); await stand(78, 727, N);
check(await use('valve_open') && await said('say.water_on') && await until(() => { const G = __ed.PG.ground('house'); return G.things.valve.at === 1 && G.tub >= 4; }, null, 'the tub full'), 'the valve: both hands turn it, the water runs and the tub fills'); await free();
check(await use('valve_shut') && await thing('valve', 't.at === 0', 'the valve shut again'), 'and the same key shuts it'); await free();
await stand(68, 724, W); check(await use('press') && await said('say.bell'), 'the button rings the bell'); await free();
await stand(68, 766, W); check(await use('flip') && await thing('switch', 't.on', 'the switch over') && await said('say.lamp_on'), 'the switch lights the lamp'); await free(); await shot('23-work');
await stand(108, 725, N); await prompt('crank_up'); await page.keyboard.down('KeyE'); const wound = await thing('crank', 't.at === 1', 'the crank wound to its end'); await page.keyboard.up('KeyE'); await free();
check(wound && await prompt('crank_down'), 'the crank, from a step too far off: he takes the step, and its key held he winds on to its end; the next press winds it down');
await stand(157, 728, N); check(await use('try_lock') && await said('say.locked') && (await hm()).things.lock.locked, 'the lock with no key: he tries it, and it is locked'); await free();
await stand(134, 729, N); check(await use('drawer_open') && await said('say.key') && (await hm()).key, 'the drawer pulled out, the key in it is his'); await free();
await stand(157, 728, N); check(await use('turn_key') && await until(() => { const G = __ed.PG.ground('house'); return !G.things.lock.locked && G.safe === 1; }, null, 'the safe open'), 'with the key the lock turns, and the safe beside it opens'); await free();
await stand(166, 750, N); check(await thing('plate', 't.at === 1', 'the plate down under him') && await ev(() => __ed.PG.inYard.mover.z < 1.6), 'the plate goes down under who stands on it');
await stand(166, 763, N); check(await use('stamp') && await thing('plate', 't.at > .9', 'the plate stamped on') && await thing('plate', 't.at === 0', 'the plate up again'), 'and he stamps on it from beside it'); await free();
// a step too far off: the press is kept, and he takes the step
await stand(134, 733, N); check(await use('drawer_shut') && await thing('drawers', 't.at === 0', 'the drawer shut'), 'a press from a step too far off takes him the step, and the drawer is shut'); await free();
// the doors. Pushed on the move: the slowest he is on his way through
await station('door');
const through = ev(() => new Promise(done => { const m = __ed.PG.inYard.mover, t0 = performance.now(); let slow = 1e9, at = 0, fast = false, tapped = false; (function look() { const v = -m.vy; if (v > 60) fast = true; if (!tapped && __ed.PG.prompt === 'push_open' && fast) { tapped = true; __ed.game.input.tap('interact'); } if (tapped && m.y > 776) slow = Math.min(slow, v); if (m.y < 774 || performance.now() - t0 > 8000) return done({ slow, y: m.y, tapped, door: __ed.PG.ground('house').things.push.at }); requestAnimationFrame(look); })(); }));
await keys(['KeyW']); const thr = await through; await keys([]);
check(thr.tapped && thr.y < 775 && thr.slow > 40 && await thing('push', 't.at > .95', 'the door open'), `the door pushed as he comes to it: he runs through and never stops (the slowest ${Math.round(thr.slow)} a second)`);
await station('door'); await keys(['ShiftLeft', 'KeyW']);
const burst = await got(() => __ed.PG.said === window.My3D2dge.t('playground.say.burst').toUpperCase() && { v: -__ed.PG.inYard.mover.vy, y: __ed.PG.inYard.mover.y }, null, 'the door burst'); await keys([]); await shot('23-burst');
check(burst && burst.v > 95 && await thing('push', 't.at > .95', 'the burst door open'), `at a sprint he bursts it with a shoulder and is not slowed (${burst && Math.round(burst.v)} a second)`);
await station('pull'); await stand(299, 805, N); const py = (await body()).y;
check(await use('pull_open') && await thing('pull', 't.at > .95', 'the door pulled open') && (await body()).y > py + 1, 'the door that opens toward him: he pulls it and steps back out of its way'); await free();
check(await use('pull_shut') && await thing('pull', 't.at === 0', 'the door shut again'), 'and from where he stands he pulls it shut again'); await free();
await station('slider'); await stand(212, 760, W); check(await use('slide_open') && await thing('slide', 't.at > .95', 'the door slid aside'), 'the sliding door goes aside'); await free(); await keys(['KeyA']); const inn = await until(() => __ed.PG.inYard.mover.x < 186, null, 'him through the sliding door'); await keys([]); check(inn, 'and he walks through');
await station('locked'); await stand(363, 803, N); check(await use('try_door') && await said('say.locked') && (await hm()).things.locked.at === 0, 'the locked door with no key only rattles'); await free();
await stand(134, 729, N); await use('drawer_open'); await until(() => __ed.PG.ground('house').key, null, 'the key again'); await free();
await stand(363, 803, N); check(await use('turn_key') && await said('say.unlocked'), 'with the drawer\'s key it unlocks'); await free(); check(await use('push_open') && await thing('locked', 't.at > .95', 'the locked door open'), 'and opens'); await free();
await station('gate'); await stand(317, 864, 0); check(await use('push_open') && await thing('gate', 't.at > .95', 'the gate open'), 'the gate is pushed open'); await free();
await station('hatch'); await stand(380, 869, N); check(await use('lid_open') && await said('say.cellar') && await thing('hatch', 't.at > .9', 'the lid up'), 'the hatch: he lifts its lid with both hands, over the cellar'); await free(); await ev(() => __ed.game.setView('iso')); await page.waitForTimeout(900); await shot('23-hatch');
// the book and the idol
await station('read'); await stand(284, 727, N); check(await use('read') && await until(() => __ed.PG.ground('house').out === 'book' && !!__ed.PG.inYard.mover.does('read'), null, 'the book in his hands') && await prompt('put_back'), 'the book: his hand takes it off its stand and he reads, and the same key is to put it back');
await page.waitForTimeout(700); await ev(() => __ed.game.setView('iso')); await page.waitForTimeout(300); await shot('23-read'); await ev(() => __ed.game.setView('topdown'));
await keys(['KeyS']); await page.waitForTimeout(500); const rd = await ev(() => { const m = __ed.PG.inYard.mover; return { v: Math.hypot(m.vx, m.vy), run: m.run, out: __ed.PG.ground('house').out }; }); await keys([]);
check(rd.out === 'book' && rd.v > 15 && rd.v < rd.run * .7, `he walks as he reads, at half his pace (${Math.round(rd.v)} of ${Math.round(rd.run)})`);
await page.keyboard.press('KeyE'); check(await until(() => !__ed.PG.ground('house').out && !__ed.PG.inYard.mover.does('read'), null, 'the book put back'), 'and the key puts it back');
await stand(324, 726, N); check(await use('examine') && await until(() => __ed.PG.ground('house').out === 'idol' && !!__ed.PG.inYard.mover.does('examine'), null, 'the idol in his hand') && await until(() => !__ed.PG.ground('house').out, null, 'the idol back'), 'the idol: he holds it up and turns it, and it is back on its plinth');
// setting down
const gear = id => ev(id => __ed.PG.ground('house').gear.find(g => g.id === id), id);
await station('setdown');
for (const [id, top, tx] of [['parcel', 16, 374], ['jug', 24, 412], ['cask', 16, 366]]) {
  const g0 = await gear(id); await stand(g0.x, g0.y + 12, N); await use('pick_up'); const up = await until(id => { const g = __ed.PG.ground('house').gear.find(g => g.id === id); return g.held && !__ed.PG.inYard.mover.lifting; }, id, id + ' in his hands');
  if (id === 'cask') { await stand(412, 724, N); await page.waitForTimeout(150); check(await ev(() => __ed.PG.prompt) === 'throw', 'before the shelf with the cask there is no setting down: it is too heavy to go so high'); }
  await stand(tx, 730, N); const on = await use('set_down') && await until(([id, top]) => { const g = __ed.PG.ground('house').gear.find(g => g.id === id); return !g.held && Math.abs(g.z - top) < .5; }, [id, top], id + ' on its top'); const g1 = await gear(id);
  check(up && on, `the ${id} set on the ${top > 20 ? 'shelf' : 'table'} by the use key, at its height (${g1.z.toFixed(1)} up)`); await free();
}
{ const a = await gear('parcel'), b = await gear('cask'), d = Math.hypot(a.x - b.x, a.y - b.y); check(d > 10.8 && Math.abs(b.x - 374) <= 14.1 && Math.abs(b.y - 714) <= 1.1, `the cask stands beside the parcel and not in it, the whole of it on the table (${d.toFixed(1)} from middle to middle)`); }
await ev(() => __ed.game.setView('iso')); await page.waitForTimeout(300); await shot('23-table'); await ev(() => __ed.game.setView('topdown'));
// what the key says it does: told to set it on top, from right at the table, all along it and facing it this way and that, the parcel and the cask on it already; and at twice his size from as far off as he is told it. By the game's own steps
const told = await ev(() => { const g = __ed.game, PG = __ed.PG, thing = id => PG.inYard.mover.setDown.things().find(q => q.id === id), R = { n: [0, 0], not: [] }, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 60); };
  const press = (k, id, x, y, f) => { const t = thing(id), m = PG.inYard.mover; Object.assign(m, { x, y, z: 0, vx: 0, vy: 0, vz: 0, facing: f, holding: t, lifting: false }); t.heldBy = m; t.thrown = null; run(3); if (PG.prompt !== 'set_down') return; R.n[k]++; g.input.hold('interact', true); run(3); g.input.hold('interact', false); run(50); if (m.holding) R.not.push([id, 'twice his size'][k] + ' at ' + [x, y, f].join(' ')); };
  for (const [id, x, y] of [['parcel', 374, 716], ['cask', 386.9, 714.8]]) Object.assign(thing(id), { x, y, z: 16, vx: 0, vy: 0, vz: 0 });
  for (const f of [-1.97, -1.17, -2.36]) for (let x = 354; x < 396; x += 4) press(0, 'jug', x, 726.05, f);
  PG.startAs('size', 3); PG.spot('setdown'); for (let y = 742; y < 760; y += 2) press(1, 'cask', 374, y, -1.57); PG.startAs('size', 0); PG.spot('setdown'); run(2); return R; });   // (a reset point's body is a new one: asked for anew each time)
check(told.n[0] > 15 && told.n[1] > 4 && !told.not.length, `wherever the key says to set it on top, a press does it (${told.n.join(' and ')} places${told.not.length ? '; not at ' + told.not.join(', ') : ''})`);
// kneeling to work
const work = id => ev(id => __ed.PG.ground('house').works.find(w => w.id === id), id);
await station('kneel'); await stand(200, 854, 0); check(await use('work.hurt') && await until(() => !!__ed.PG.inYard.mover.kneeling && __ed.PG.ground('house').works[0].done > .6, null, 'his hands at work') && await prompt('get_up'), 'the traveller: he goes down on a knee and works, and the same key is to get up'); await ev(() => __ed.game.setView('iso')); await page.waitForTimeout(200); await shot('23-kneel'); await ev(() => __ed.game.setView('topdown'));
await keys(['KeyA']); await until(() => !__ed.PG.inYard.mover.kneeling, null, 'him up by the stick'); await keys([]); const left = (await work('hurt')).done; await page.waitForTimeout(300);
check(left > .5 && left < 3 && (await work('hurt')).done === left && !(await hm()).up, `the stick gets him up, and what is done stays done (${left.toFixed(2)} of 3 seconds)`);
await stand(200, 854, 0); await use('work.hurt'); check(await until(() => __ed.PG.ground('house').up, null, 'the traveller on his feet'), 'and gone on with, it is done: the traveller gets up'); await free();
await stand(158, 872, N); check(await use('work.fire') && await said('say.work.fire'), 'the fire is lit'); await free(); await stand(270, 871, N); check(await use('work.coffer') && await said('say.work.coffer'), 'the coffer\'s lock is picked'); await free(); await shot('23-done');
// half his size the wheel is over his head: it is offered, and he is told; a drawer he reaches
await station('handwork'); await ev(() => __ed.PG.startAs('size', 1)); await stand(78, 724, N); const tooHigh = await use('valve_open') && await said('say.too_high') && (await hm()).things.valve.to === 0; await stand(134, 727, N); const low = await use('drawer_open') && await thing('drawers', 't.at === 1', 'the drawer pulled by a half-size hand'); await free(); await ev(() => __ed.PG.startAs('size', 0));
check(tooHigh && low, 'half his size, the wheel is too high for him and he is told so, and a drawer he pulls');
// a body that is no person's: the doors are its, and nothing else
await open('playground/yard/codex/new/slider'); await stand(212, 760, W); check(await use('slide_open') && await thing('slide', 't.at > .95', 'the door slid by the Codex'), 'a hero who is no person opens a door as well'); await free();
await stand(134, 729, N); const none = await ev(() => __ed.PG.prompt); await stand(200, 854, 0); check(none === null && await ev(() => __ed.PG.prompt) === null, 'and is offered no drawer and no work on a knee');
// as in the game: the doors stand open, and back in the new version they are as they were
await ev(() => __ed.PG.version('game')); check(await until(() => { const t = __ed.PG.ground('house').things; return ['push', 'slide', 'pull', 'locked', 'gate'].every(k => t[k].at === 1); }, null, 'the doors open as in the game'), 'as in the game, where the hero opens no door, they all stand open');
await ev(() => __ed.PG.version('new')); check(await until(() => { const t = __ed.PG.ground('house').things; return t.locked.at === 0 && t.locked.locked && t.pull.at === 0; }, null, 'the doors as they were'), 'and back in the new version they are as they were left, the locked one locked');
// a pad's use button, and a phone's
await station('handwork'); await ev(() => { const pad = window.__pad = { index: 0, id: 'test pad', connected: true, mapping: 'standard', timestamp: 1, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ pressed: false, touched: false, value: 0 })) }; navigator.getGamepads = () => [pad]; });
await stand(68, 724, W); await prompt('press'); await ev(() => { const b = window.__pad.buttons[3]; b.pressed = b.touched = true; b.value = 1; window.__pad.timestamp++; }); await page.waitForTimeout(80); await ev(() => { const b = window.__pad.buttons[3]; b.pressed = b.touched = false; b.value = 0; window.__pad.timestamp++; });
check(await said('say.bell'), 'a pad\'s use button (the upper face button) works the button too');
await fresh({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); await open('playground/yard/wanderer/new/handwork'); await page.touchscreen.tap(300, 250); await page.waitForTimeout(300);
const useBtn = () => ev(() => { const q = document.querySelector('.ed-touch [data-act="interact"]'), r = q && q.getBoundingClientRect(); return q && getComputedStyle(q).visibility !== 'hidden' ? [r.left + r.width / 2, r.top + r.height / 2] : null; });
const away = !(await useBtn()); await stand(108, 720, N); await prompt('crank_up'); await until(() => { const q = document.querySelector('.ed-touch [data-act="interact"]'); return getComputedStyle(q).visibility !== 'hidden'; }, null, 'the USE button by the crank');
const ub = await useBtn(), tcdp = await page.context().newCDPSession(page), press = (type, at) => tcdp.send('Input.dispatchTouchEvent', { type, touchPoints: at ? [{ id: 5, x: at[0], y: at[1] }] : [] });
await press('touchStart', ub); const wt = await thing('crank', 't.at === 1', 'the crank wound by touch'); await press('touchEnd'); await shot('23-phone');
check(away && wt, 'by touch USE is away in the middle of the room and there by the crank, and held it winds the crank to its end');
await fresh(); await open('playground');
}
}
// ---- 24. the street (the south side's second ground: the plan's G3, G2, G6, H8) ----
if (await part('24')) {
console.log('\n24. the street');
// Five stations south of the lane's middle, each opened by its address, then made by the game's own steps in the top-down view (north is up):
// the people (mover.bump), the cannon and the dog (startle, lookBack), the sparring partner (the engine's guard), the two walls and the lookout (cover).
for (const id of ['bump', 'startle', 'lookback', 'guard', 'cover']) await station(id);
// helpers of these checks, kept in the page: the street as it says itself, a step at a time, the words that rose
await ev(() => { const g = __ed.game, I = g.input, PG = __ed.PG; window.ST = { said: [], M: () => PG.inYard.mover, G: () => PG.ground('street'), run(n, each) { for (let i = 0; i < n; i++) { g.advance(1 / 120); if (PG.said && !this.said.includes(PG.said)) this.said.push(PG.said); if (each) each(i); } },
  until(fn, n = 1200) { for (let i = 0; i < n; i++) { if (fn()) return i; this.run(1); } return -1; }, at(id) { for (const k of ['up', 'down', 'left', 'right', 'sprint', 'pull', 'attack', 'jump']) I.hold(k, false); PG.spot(id); this.said = []; this.run(2); }, hold: (k, on) => I.hold(k, on), sp() { const m = this.M(); return Math.hypot(m.vx, m.vy); } }; g.setView('topdown'); });
// G3: through the people
const bp = await ev(() => { const S = ST, R = {}; S.at('bump'); S.hold('right', true);
  R.n = S.until(() => !!S.M().bumping, 900); const i0 = S.G().folk.findIndex(p => p.hey > 1.3), who = () => S.G().folk[i0] || { x: 0, y: 0, hey: 0 }, b0 = S.M(), p0 = who(); R.side = b0.bumping; R.rig = b0.rigState().bump; R.y0 = b0.y; R.sheathed = null;
  S.run(24); R.sp = S.sp(); R.moved = Math.hypot(who().x - p0.x, who().y - p0.y); R.hey = who().hey; R.x1 = S.M().x - p0.x; S.run(60); R.x2 = S.M().x - p0.x; R.on = S.sp(); S.hold('right', false); R.said = S.said;
  const n0 = S.G().folk.reduce((s, p) => s + p.bumps, 0); R.bumps = n0; R.walks = S.G().folk.filter(p => Math.hypot(p.vx, p.vy) > 15).length; R.folk = S.G().folk.length;
  // stood in their way, they go round him
  S.at('bump'); Object.assign(S.M(), { x: 640, y: S.G().crowd.y - S.G().crowd.ry }); let near = 1e9, pass = 0; const x0 = S.M().x, west = new Set(); S.run(2400, () => S.G().folk.forEach((p, i) => { near = Math.min(near, Math.hypot(p.x - S.M().x, p.y - S.M().y)); if (p.y < S.G().crowd.y && p.x > x0 + 4 && p.x < x0 + 20) west.add(i); if (west.has(i) && p.x < x0 - 12) { west.delete(i); pass++; } }));
  R.near = near; R.pass = pass; R.stood = Math.hypot(S.M().x - x0, S.M().y - (S.G().crowd.y - S.G().crowd.ry)); R.more = S.G().folk.reduce((s, p) => s + p.bumps, 0) - n0; return R; });
const BUMPW = await word('now.bumping'), STW = await word('now.startled'), LBW = await word('now.looking_back'), n1 = v => (+v).toFixed(1);
check(bp.n >= 0 && Math.abs(bp.side) === 1 && bp.rig === bp.side && bp.said.includes(BUMPW), `G3: run along the street he bumps a passer-by after ${bp.n} steps, a shoulder turned to the side they are on (${bp.side}); the yard says ${BUMPW}`);
check(bp.sp > 40 && bp.x1 > -6 && bp.x2 > 30 && bp.on > 60, `and goes on past them: ${n1(bp.sp)} a second a fifth of a second later, ${n1(bp.x2)} beyond them half a second after that`);
check(bp.moved < 3 && bp.hey > 1 && bp.walks >= bp.folk - 2, `the one he bumped is not shoved: they stop, say a word and look after him, while the others walk on (${bp.walks} of ${bp.folk})`);
check(bp.pass >= 2 && bp.near > 9.5 && bp.more === 0 && bp.stood < 1, `stood in their way, ${bp.pass} of them went round him in twenty seconds, none nearer than ${n1(bp.near)}, and nobody was bumped`);
// G2: the cannon and the dog
const cn = await ev(() => { const S = ST, R = {}; S.at('startle'); const c = () => S.G().cannon;
  R.shot = S.until(() => c().shots > 0, 400); R.x0 = S.M().x; let near = 1e9; R.start = S.until(() => { const b = c().ball; if (b) near = Math.min(near, Math.hypot(b[0] - S.M().x, b[1] - S.M().y)); return S.M().startled > 0; }, 200); R.near = near; const st = S.M().rigState(); R.k = st.startle; R.look = !!st.lookAt; S.run(5); R.still = S.sp() < .5 && S.M().onGround; R.said = S.said;
  // walking over the marks as it fires: his way and his speed are his own
  S.at('startle'); S.M().x -= 26; S.until(() => c().fuse > 0 && c().fuse < .3, 400); S.hold('right', true); S.run(20); const v0 = []; S.until(() => S.M().startled > 0, 200); R.walk = [S.sp(), 0]; S.run(20); R.walk[1] = S.sp(); R.alive = !(S.M().stun > 0) && S.M().startled > 0; S.hold('right', false);
  // off the marks it holds its fire
  S.at('startle'); S.M().x += 60; const n = c().shots; S.run(700); R.quiet = c().shots - n; return R; });
check(cn.shot > 0 && cn.start >= 0 && cn.near > 10 && cn.near < 24 && cn.k === 1 && cn.look && cn.still && cn.said.includes(STW), `G2: on the marked ground the cannon fires after ${cn.shot} steps, its ball passes ${n1(cn.near)} from him and he starts, his head round to it (the yard says ${STW})`);
check(cn.alive && cn.walk[1] > cn.walk[0] - 1 && cn.walk[1] > 30, `walking, his legs go on under the start: ${n1(cn.walk[0])} a second as it comes, ${n1(cn.walk[1])} a sixth of a second later`);
check(cn.quiet === 0, 'off the marks it does not fire');
const dg = await ev(() => { const S = ST, R = {}, d = () => S.G().dog, far = () => Math.hypot(d().x - S.M().x, d().y - S.M().y); S.at('lookback'); S.run(120); R.sleeps = d().st === 'sleep';
  S.hold('left', true); R.wake = S.until(() => d().st !== 'sleep', 400); R.at = far(); R.start = S.M().startled > 0; R.back0 = S.M().looksBack; S.run(20); S.hold('left', false); S.hold('right', true);
  R.glance = S.until(() => !!S.M().looksBack, 200); R.side = S.M().looksBack; const st = S.M().rigState(); R.rig = st.lookBack; R.dogAt = !!st.lookAt && Math.abs(st.lookAt.x - d().x) < 1; R.runs = S.sp(); let n = 0, was = 1; S.run(300, () => { const b = !!S.M().looksBack; if (b && !was) n++; was = b; }); R.again = n; R.behind = d().x < S.M().x; R.chase = d().st; R.gap = far(); R.said = S.said;
  S.hold('sprint', true); R.lost = S.until(() => d().st === 'home', 1400); S.hold('sprint', false); S.hold('right', false); R.asleep = S.until(() => d().st === 'sleep', 2400); R.homeAt = Math.hypot(d().x - d().home[0], d().y - d().home[1]); R.none = !S.M().lookingBack;
  // let it catch him
  S.at('lookback'); S.run(100); S.hold('left', true); S.until(() => d().st === 'chase', 500); S.hold('left', false); R.caught = S.until(() => d().st === 'play', 600); R.hurt = !!(S.M().stun > 0 || S.M().downed); R.back = S.until(() => d().st === 'sleep', 2400); S.run(200); R.stays = d().st; return R; });
check(dg.sleeps && dg.wake > 0 && dg.at < 40 && dg.start, `the dog sleeps until he is ${n1(dg.at)} from it; it wakes with a bark and he starts`);
check(dg.glance >= 0 && Math.abs(dg.side) === 1 && dg.rig === dg.side && dg.dogAt && dg.again >= 1 && dg.runs > 20 && dg.chase === 'chase' && dg.behind && dg.said.includes(LBW), `run from, it comes after him, and he looks back at it over a shoulder (${dg.side}) and again as he runs (${dg.again} more; the yard says ${LBW}), it ${n1(dg.gap)} behind him`);
check(dg.lost >= 0 && dg.asleep >= 0 && dg.homeAt < 2 && dg.none, 'at a sprint he is off its ground: it turns back to its kennel and sleeps, and he looks back at nothing');
check(dg.caught >= 0 && !dg.hurt && dg.back >= 0 && dg.stays === 'sleep', 'let catch him it does him no harm: it plays a while, goes home and sleeps, and does not wake again while he stands there');
// G6: the sparring partner
const gd = await ev(() => { const S = ST, R = {}, p = () => S.G().spar, x = () => S.M().x; S.at('guard'); S.run(1);
  const h0 = p().hits; R.hit = S.until(() => p().hits > h0, 900); R.stun = S.M().stun > 0; R.free = x();
  // held from before: the guard holds, and he slides back, further from the heavy one
  S.at('guard'); S.hold('pull', true); S.run(10); R.guards = S.M().guarding && S.M().rigState().pose === 'block'; R.slide = [];
  for (let k = 0; k < 3; k++) { const b = p().blocked; R['b' + k] = S.until(() => p().blocked > b, 900); const x0 = x(), heavy = k === 2; R.k = S.M().rigState().guardHit; S.run(50); R.slide.push(x() - x0); R.held = S.M().guarding && !(S.M().stun > 0); if (heavy) R.heavy = R.k; }
  R.said = S.said; S.hold('pull', false);
  // his guard down, the heavy one throws him
  S.at('guard'); for (let k = 0; k < 2; k++) { S.hold('pull', true); const b = p().blocked; S.until(() => p().blocked > b, 900); S.hold('pull', false); S.run(4); } const h = p().hits; R.downN = S.until(() => p().hits > h, 900); R.down = !!S.M().downed; S.until(() => !S.M().downed && S.M().onGround && !S.M().action, 900);
  // pressed as his blade flashes: the parry; and the cut that floors him
  S.at('guard'); S.said = []; S.until(() => p().flash > 0, 900); S.run(18); S.hold('pull', true); const q = p().parried, y0 = x(); R.parry = S.until(() => p().parried > q, 60); R.word = S.M().rigState().parry; S.run(40); R.noSlide = Math.abs(x() - y0); R.dizzy = p().dizzy; S.hold('pull', false); S.run(50);
  S.hold('attack', true); S.run(4); S.hold('attack', false); R.floor = S.until(() => p().lie > 0, 60); R.floored = p().floored; R.said2 = S.said; R.up = S.until(() => p().lie <= 0 && p().phase === 'wind', 900);
  // a cut while he is on his feet is turned aside
  S.at('guard'); const f = p().floored; S.hold('attack', true); S.run(4); S.hold('attack', false); S.run(60); R.turned = p().floored === f && !(p().lie > 0);
  // off the sand he lets him be
  S.at('guard'); S.M().x += 90; const nn = p().n; S.run(900); R.off = p().n === nn && !p().on; return R; });
const SAY = {}; for (const id of ['say.blocked', 'say.parry', 'say.floored', 'say.splat', 'now.cover.low', 'now.cover.tall', 'now.peek.over', 'now.peek.out']) SAY[id] = await word(id);
check(gd.hit > 0 && gd.stun, 'G6: on the sand with his guard down the sparring partner\'s blow lands');
check(gd.guards && gd.b0 >= 0 && gd.b1 >= 0 && gd.b2 >= 0 && gd.held && gd.said.includes(SAY['say.blocked']) && gd.slide.every(d => d > 1) && gd.slide[2] > gd.slide[0] * 1.8 && gd.heavy === 1, `the block button held, three blows are stopped (${SAY['say.blocked']}): he slides back on his feet ${gd.slide.map(n1).join(', ')}, the third the heavy one, and the guard is still up`);
check(gd.downN >= 0 && gd.down, 'and the heavy one with his guard down throws him on his back');
check(gd.parry >= 0 && gd.word > 0 && gd.noSlide < .5 && gd.dizzy > 1.5 && gd.said2.includes(SAY['say.parry']), `pressed .15 of a second after the blade flashes it is a parry: no slide, the wider shape, and the other reels for ${n1(gd.dizzy)} seconds more`);
check(gd.floor >= 0 && gd.floored > 0 && gd.said2.includes(SAY['say.floored']) && gd.up >= 0 && gd.turned, 'a cut then floors him, and he gets up and strikes again; a cut while he is steady is turned aside');
check(gd.off, 'off the sand he lets him be');
// H8: the two walls and the lookout
const cv = await ev(() => { const S = ST, R = {}, L = () => S.G().lookout, M = S.M; S.at('cover'); S.run(300); R.far = L().thrown + (L().see > 0 ? 1 : 0);
  // in the open before him
  const t0 = L().thrown, h0 = L().hits; Object.assign(M(), { x: L().x, y: L().y + 85 }); R.seen = S.until(() => L().sees, 60); R.throws = S.until(() => L().thrown > t0, 400); R.hit = S.until(() => L().hits > h0, 300); R.said0 = S.said;
  // into the low wall
  S.at('cover'); M().x = 760; S.hold('up', true); R.low = S.until(() => M().inCover === 'low', 400); R.back = Math.abs(M().facing - Math.PI / 2); S.run(30); R.crouch = M().crouch; R.out = Math.abs(M().facing - Math.PI / 2); S.hold('up', false); S.run(150); const t1 = L().thrown; S.run(600); R.hid = !L().sees && L().thrown === t1;
  S.hold('up', true); R.over = S.until(() => M().peeking === 'over', 120); S.run(4); R.spied = L().sees; S.run(220); R.thrown = L().thrown - t1; S.hold('up', false); S.run(40); R.downAgain = M().inCover === 'low' ? !M().peeking : null;
  // along it to its end, and out past it
  S.at('cover'); M().x = 780; S.hold('up', true); S.until(() => M().inCover === 'low', 400); S.hold('up', false); S.run(20); S.hold('right', true); S.run(10); R.shuffle = S.sp(); R.lean = S.until(() => !!M().peeking, 300); R.side = M().peeking; S.run(20); R.endX = M().x; R.eyes = M().peekAt && M().peekAt[0]; S.hold('right', false); S.run(60);
  // a jump vaults it
  S.at('cover'); M().x = 760; S.hold('up', true); S.until(() => M().inCover === 'low', 400); S.hold('up', false); S.run(20); S.hold('jump', true); S.run(3); R.act = M().action && M().action.name; S.hold('jump', false); S.until(() => !M().action && M().onGround, 200); R.beyond = M().y;
  // the tall wall: on his feet; out of it by the stick
  S.at('cover'); M().x = 870; S.hold('up', true); R.tall = S.until(() => M().inCover === 'tall', 400); S.run(40); R.stands = !M().crouch; S.hold('up', false); S.run(10); S.hold('down', true); R.left = S.until(() => !M().inCover, 60); S.run(20); S.hold('down', false); R.y = M().y; R.said = S.said;
  // a lean past the end of it, and the walls' own ground alone
  S.at('guard'); R.guardAfter = M().coverAfter; S.at('cover'); R.coverAfter = M().coverAfter; return R; });
check(cv.far === 0 && cv.seen >= 0 && cv.throws > 60 && cv.hit >= 0 && cv.said0.includes(SAY['say.splat']), `H8: at the reset point the lookout does not see him; before him in the open he does, and throws after ${cv.throws} steps (${SAY['say.splat']})`);
check(cv.low > 0 && cv.crouch && cv.out < .1 && cv.hid, 'the stick held into the low wall: he is down behind it, his back to it, and for five seconds nothing is thrown');
check(cv.over >= 0 && cv.spied && cv.thrown >= 1, `let go and pushed at it again he looks over: the lookout sees him, and throws (${cv.thrown})`);
check(Math.abs(cv.shuffle - 30) < 4 && cv.lean > 0 && cv.side === 'left' && cv.endX < 800 && cv.eyes > 800, `along it he shuffles at ${n1(cv.shuffle)}; at its end (x ${n1(cv.endX)}, the wall's 800) he leans out past the corner, his eyes at ${n1(cv.eyes)}`);
check(cv.act === 'vault' && cv.beyond < 800, 'a jump from behind it vaults it');
check(cv.tall > 0 && cv.stands && cv.left >= 0 && cv.y > 824, 'at the tall wall he stands flat against it, and the stick straight out leaves it');
check(cv.coverAfter === .25 && cv.guardAfter === Infinity, 'and cover is the walls\' own ground\'s: by the sparring partner a wall is a wall');
// in the isometric view, by the keys as a person holds them: W alone goes 45 degrees to the wall, and that takes cover too; W and D look over it
await ev(() => { ST.at('cover'); __ed.game.setView('iso'); }); await page.waitForTimeout(150); await keys(['KeyW']); const isoIn = await until(() => __ed.PG.inYard.mover.inCover === 'low', null, 'cover by W alone in the isometric view'); await keys([]); await page.waitForTimeout(250);
await keys(['KeyW', 'KeyD']); const isoOver = await until(() => __ed.PG.inYard.mover.peeking === 'over', null, 'a look over the wall by W and D'); await shot('24-cover-iso'); await keys([]);
check(isoIn && isoOver, 'in the isometric view W alone takes cover at the low wall, and W and D together look over it');
// the pictures: each station at its moment, time stopped
for (const [id, view, go] of [['bump', 'iso', () => { ST.hold('right', true); ST.until(() => !!ST.M().bumping, 900); ST.hold('right', false); ST.run(8); }], ['startle', 'iso', () => { ST.until(() => ST.M().startled > 0, 900); ST.run(6); }], ['lookback', 'iso', () => { ST.hold('left', true); ST.until(() => ST.G().dog.st === 'chase', 500); ST.hold('left', false); ST.hold('right', true); ST.run(150); ST.until(() => !!ST.M().looksBack, 400); ST.run(40); ST.hold('right', false); }], ['guard', 'iso', () => { ST.until(() => ST.G().spar.flash > 0, 900); ST.run(18); ST.hold('pull', true); ST.until(() => ST.G().spar.dizzy > 0, 60); ST.run(14); ST.hold('pull', false); }]]) {
  await ev(([id, view, go]) => { __ed.game.setView('topdown'); ST.at(id); (0, eval)('(' + go + ')')(); __ed.game.setView(view); __ed.PG.tool('step'); }, [id, view, go.toString()]); await page.waitForTimeout(300); await shot('24-' + id); await page.keyboard.press('Comma'); await until(() => !__ed.PG.tools.held, null, 'time running again, after a picture of the street');
}
// a body that is no person's passes over it; as in the game the street only stands; and far from it nothing of it moves
const ot = await ev(() => { const S = ST, R = {}, PG = __ed.PG, g = __ed.game; g.setView('topdown'); PG.hero('codex'); S.run(5); S.at('startle'); const n = S.G().cannon.shots; S.run(600); R.gun = S.G().cannon.shots - n; R.cov = S.M().coverAfter; S.at('bump'); S.hold('right', true); R.bump = S.until(() => !!S.M().bumping, 900); S.run(40); R.on = S.sp(); S.hold('right', false); PG.hero('wanderer'); S.run(5);
  PG.version('game'); S.run(10); const a = JSON.stringify(S.G().folk.map(p => [p.x, p.y])); S.run(400); R.still = JSON.stringify(S.G().folk.map(p => [p.x, p.y])) === a && S.G().dog.st === 'sleep' && S.G().spar.phase === null && S.G().lookout.thrown >= 0; PG.version('new'); S.run(10);
  S.at('vault'); const b = JSON.stringify(S.G().folk.map(p => [p.x, p.y])); S.run(200); R.far = JSON.stringify(S.G().folk.map(p => [p.x, p.y])) === b; return R; });
check(ot.gun === 0 && ot.cov === Infinity && ot.bump >= 0 && ot.on > 40, 'Codex, no person\'s body, passes over the street: the cannon holds its fire, a wall is a wall; people he goes round as anybody does');
check(ot.still && ot.far, 'as in the game the street only stands; and while he is far from it nothing in it moves');
// what comes into the street from the other grounds: the cart left standing in it is walked round; the horse stops for the sparring partner; an arrow is minded by whom it meets; and the cannon's ball is heard three times and lies
const tg = await ev(() => { const S = ST, R = {}, PG = __ed.PG, g = __ed.game, RG = () => PG.ground('range'), folk = () => S.G().folk, inside = (q, p) => { const c = Math.cos(q.a - Math.PI / 2), s = Math.sin(q.a - Math.PI / 2), dx = p.x - q.x, dy = p.y - q.y; return Math.abs(dx * c + dy * s) < q.sol.hx && Math.abs(-dx * s + dy * c) < q.sol.hy; };
  S.at('cover'); S.until(() => folk().every(p => Math.hypot(p.x - 700, p.y - 722) > 45), 2000); RG().put('cart', 700, 722, 0); R.in = 0; const by = new Set(), was = folk().map(p => p.x); S.run(3000, () => { const q = RG().rides.cart; folk().forEach((p, i) => { if (inside(q, p)) R.in++; if (p.y > 704 && was[i] <= 700 && p.x > 700) by.add(i); was[i] = p.x; }); }); R.by = by.size; PG.spot('cart');
  S.at('guard'); RG().put('horse', 606, 784, Math.PI); Object.assign(S.M(), { x: 606, y: 804, facing: -Math.PI / 2 }); S.run(6); R.prompt = PG.prompt; g.input.tap('interact'); S.run(60); R.on = !!S.M().seated; S.hold('left', true); R.thru = 0; R.near = 1e9; S.run(150, () => { const q = RG().rides.horse, p = S.G().spar; if (inside(q, p)) R.thru++; R.near = Math.min(R.near, Math.hypot(q.x - p.x, q.y - p.y)); }); S.hold('left', false); PG.spot('horse');
  S.at('bump'); PG.ready('bow'); S.run(60); const n0 = folk().reduce((n, p) => n + p.bumps, 0); for (let k = 0; k < 8 && !R.hey; k++) { const M = S.M(), p = folk().slice().sort((a, b) => Math.hypot(a.x - M.x, a.y - M.y) - Math.hypot(b.x - M.x, b.y - M.y))[0]; M.facing = Math.atan2(p.y - M.y, p.x - M.x); S.hold('attack', true); S.run(30); S.hold('attack', false); S.run(50); if (folk().reduce((n, p) => n + p.bumps, 0) === n0 && folk().some(p => p.hey > 0)) R.hey = k + 1; } PG.ready('sword');
  S.at('startle'); const A = g.audio, f = A.sfx; R.thuds = 0; A.sfx = function (n) { if (n === 'bump') R.thuds++; return f.apply(this, arguments); }; S.until(() => S.G().cannon.shots > 0 && S.G().cannon.ball, 900); R.thuds = 0; S.until(() => !S.G().cannon.ball, 400); A.sfx = f; return R; });
check(tg.in === 0 && tg.by >= 3, `the cart left in the street is walked round: ${tg.by} people by it in twenty-five seconds, none through it`);
check(tg.prompt === 'horse' && tg.on && tg.thru === 0 && tg.near < 40, `ridden at the sparring partner the horse stops for him (${n1(tg.near)} off, never through him)`);
check(tg.hey > 0 && tg.thuds === 3, `an arrow is minded by whom it meets, who says a word; and the cannon's ball bounces three times and lies (${tg.thuds} thuds)`);
// by touch: BLOCK held stops a blow, and the how-to names the button
await fresh({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); await open('playground/yard/wanderer/new/guard'); await page.touchscreen.tap(422, 200); await page.waitForTimeout(200);
{ const cdp = await page.context().newCDPSession(page), q = await ev(() => { const r = document.querySelector('.ed-touch [data-act="pull"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, __ed.PG.howto('guard')[0]]; });
  const b0 = await ev(() => __ed.PG.ground('street').spar.blocked); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ id: 3, x: q[0], y: q[1] }] });
  const ok = await until(b => __ed.PG.ground('street').spar.blocked > b, b0, 'a blow stopped by BLOCK held'); await shot('24-phone-guard'); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  const wordB = (await ev(() => window.My3D2dge.t('playground.button.block'))).toUpperCase(); check(ok && q[2].includes(wordB), `by touch ${wordB} held stops the blow, and the how-to names it: "${q[2]}"`); }
await fresh(); await open('playground');
}
// ---- 25. the range (the south side's third ground: the plan's F13, F14) ----
if (await part('25')) {
console.log('\n25. the range');
// a watch: actions held by name while a function looks at every frame, until it says it has seen enough (S.done) or secs of the game's time are gone; -> what it kept (S). The look has PG, the body, the range's
// info and the figure. Seen from above up is north and right is east
const watch = (hold, secs, look, S = {}) => ev(([hold, secs, look, S]) => new Promise(done => { const PG = __ed.PG, I = __ed.game.input, f = new Function('return (' + look + ')')(), t0 = __ed.game.time; let n = 0; for (const k of hold) I.hold(k, true);
  (function step() { f(S, PG, PG.inYard.mover, PG.ground('range'), PG.inYard.rig, n++); if (S.done || __ed.game.time - t0 > secs) { for (const k of hold) I.hold(k, false); S.secs = __ed.game.time - t0; return done(S); } requestAnimationFrame(step); })(); }), [hold, secs, look.toString(), S]);
const settle = () => until(() => { const m = __ed.PG.inYard.mover; return m.onGround && !m.seated && !m.action && Math.hypot(m.vx, m.vy) < 2; }, null, 'standing still'), press = a => ev(a => { __ed.game.input.tap(a); }, a);
const onRide = id => until(id => { const m = __ed.PG.inYard.mover; return !!m.seated && !m.seating && __ed.PG.ground('range').on === id; }, id, 'on the ' + id), offRide = () => until(() => !__ed.PG.inYard.mover.seated, null, 'off it');
// the bow on the move (F13)
await station('aim'); await shot('25-aim');
const RG = await ev(() => { const r = __ed.PG.ground('range'); return { marks: r.marks, rack: [r.rack.x, r.rack.y], basket: [r.basket.x, r.basket.y], h: r.bank.h }; });
await put(RG.rack[0] + 13, RG.rack[1] - 6, RG.h, Math.PI * .85); await until(() => __ed.PG.prompt === 'bow', null, 'the rack\'s prompt'); await press('interact');
check(await until(() => __ed.PG.inYard.ready === 'bow', null, 'the bow from its rack') && await until(() => __ed.PG.prompt !== 'bow', null, 'the rack empty'), 'by the rack the use button takes the bow in hand, and the rack has no more to give');
await ev(() => { const W = window.__words = []; __ed.game.hook('step', () => { const w = __ed.PG.said; if (w && w !== W[W.length - 1]) W.push(w); }); });   // (every word he says, as he says it: the next one, TEETERING at the bank's edge, soon takes its place)
const shots = []; for (const [i, m] of RG.marks.entries()) {   // (before each mark: drawn at a walk along the bank, then let go)
  await put(m.x - (i === 2 ? 44 : 14), 48 * 16 + 2, RG.h, 0); await page.waitForTimeout(120); await ev(() => { window.__words.length = 0; });
  const d = await watch(['attack', 'right'], 4, (S, PG, b, R, rig) => { if (S.x0 === undefined) { S.x0 = b.x; S.off = 0; } const q = R.marks.find(q => q.mid === R.aimed); if (b.drawn > .2 && q) { S.off = Math.max(S.off, Math.abs(Math.atan2(Math.sin(Math.atan2(q.y - b.y, q.x - b.x) - b.facing), Math.cos(Math.atan2(q.y - b.y, q.x - b.x) - b.facing)))); S.sp = Math.hypot(b.vx, b.vy); } S.aimed = R.aimed; S.pitch = b.aimPitch; S.went = b.x - S.x0; S.lean = rig.J.shC[0] - rig.J.hipC[0]; S.done = b.drawn >= 1 && S.went > 14; });
  const hit = await until(([i, n]) => __ed.PG.ground('range').marks[i].hits > n, [i, m.hits], 'the mark ' + m.mid + ' high hit'); await quiet(); await settle(); shots.push(Object.assign(d, { hit, mid: m.mid, said: await ev(() => window.__words.slice()) })); }
check(shots.every(d => d.hit && d.aimed === d.mid && d.went > 14), `walking along the bank with the string back he aims at the mark he is before, whatever way he walks, and hits it: the high, the level and the low (${shots.map(d => d.mid + ' high: ' + d.went.toFixed(0) + ' units walked, ' + d.said.join(', ')).join('; ')})`);
check(shots.every(d => d.off < .35 && d.sp > 30 && d.sp < 60), `he keeps his face to it while he steps aside, slower for the string (${shots.map(d => d.off.toFixed(2) + ' off, at ' + d.sp.toFixed(0)).join('; ')})`);
check(shots[0].pitch > .35 && Math.abs(shots[1].pitch) < .15 && shots[2].pitch < -.3 && shots[0].lean < shots[1].lean && shots[2].lean > shots[1].lean, `his chest leans back to the one over him and down to the one at his feet (aimed ${shots.map(d => d.pitch.toFixed(2)).join(', ')}; his shoulders ${shots.map(d => d.lean.toFixed(1)).join(', ')} before his hips)`);
check(await ev(w => __ed.PG.ground('range').all === 1 && w, await word('say.all_marks')) && shots[2].said.includes(await word('say.all_marks')), 'the third of the three says so');
await put(RG.marks[1].x, 48 * 16 + 4, RG.h, Math.PI / 2); const n0 = await ev(() => __ed.PG.ground('range').marks[1].hits); await press('attack');   // (his back to them: a tap)
check(await until(n => __ed.PG.ground('range').marks[1].hits > n, n0, 'a tap\'s light shot') && await ev(() => __ed.PG.said) === await word('say.on_mark'), 'with his back to the marks a tap turns him to the nearest, a light shot');
await quiet(); await put(RG.marks[1].x, 48 * 16 + 4, RG.h, Math.PI / 2); await ev(() => { __ed.PG.spot('vault'); __ed.PG.ready('bow'); }); await page.waitForTimeout(200);
check(await ev(() => { const r = __ed.PG.ground('range'), m = __ed.PG.inYard.mover; return r.aimed === null && m.aimAt === null; }), 'away from the range the bow aims as it did: the way he faces');
// a throw (F13, its other half)
await ev(() => __ed.PG.spot('aim')); await put(RG.basket[0] - 12, RG.basket[1] - 5, RG.h, .4); await until(() => __ed.PG.prompt === 'ball', null, 'the basket\'s prompt'); await press('interact'); await until(() => __ed.PG.inYard.ready === 'ball', null, 'a ball in hand');
await put(RG.marks[2].x, 48 * 16 + 2, RG.h, 0); await page.waitForTimeout(150); const low0 = await ev(() => __ed.PG.ground('range').marks[2].hits);
const thrown = await watch(['attack'], 3, (S, PG, b, R, rig) => { const st = b.rigState(); S.word = S.word || st.aimThrow > 0; S.bow = S.bow || st.aimBow > 0; S.back = Math.max(S.back || 0, rig.J.shR[0] - rig.J.handR[0]); S.blade = !!b.sheathed; S.done = b.drawn >= 1; });
check(thrown.word && !thrown.bow && thrown.back > 1 && thrown.blade && await until(n => __ed.PG.ground('range').marks[2].hits > n, low0, 'the ball at the mark'), `from the basket he has a ball: held, the attack button cocks his arm back over his shoulder (his hand ${thrown.back.toFixed(1)} behind it), the blade at his hip, and let go it flies and hits`);
// (and the ball goes where the bow does while his hands are asked for: on a seat he holds on with both)
const busy = await ev(() => { const PG = __ed.PG, g = __ed.game, m = PG.inYard.mover, q = PG.ground('range').rides.cart, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 120); }, has = () => PG.hands.inHand.id === 'ball' && PG.hands.inHand.k > .5; run(120); const R = { ready: PG.inYard.ready, before: has() }; Object.assign(m, { x: q.x, y: q.y + 21, z: 0, vx: 0, vy: 0, facing: -Math.PI / 2 }); run(20); g.input.tap('interact'); run(90); R.on = !!m.seated; R.there = has(); g.input.tap('interact'); run(90); R.after = !m.seated && has(); return R; });
check(busy.ready === 'ball' && busy.before && busy.on && !busy.there && busy.after, `on the cart his hands are on its bar and the ball is in neither, and off it he has it again (${JSON.stringify(busy)})`);
await quiet(); await ev(() => __ed.PG.ready('sword')); check(await ev(() => __ed.PG.inYard.ready) === 'sword', 'and the first slot has the sword in his hand again');
// the cart (F14)
await station('cart'); await shot('25-cart'); const home = id => ev(id => { const R = __ed.PG.ground('range').rides[id]; return R.home; }, id); let H = await home('cart');
await put(H[0] - 3, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'cart', null, 'the cart\'s prompt'); await press('interact');
check(await onRide('cart') && await ev(() => __ed.PG.prompt) === 'get_off', 'beside the cart the use button gets him on, and then says it gets him off');
const go = await watch(['right'], 3, (S, PG, b, R, rig) => { const C = R.rides.cart, st = b.rigState({ frame: true }); if (S.x0 === undefined) { S.x0 = C.x; S.back = 0; S.hand = 0; S.off = 0; } S.back = Math.min(S.back, st.seatLean || 0); S.v = C.v; S.went = C.x - S.x0; const h = rig.hand('L'), p = [st.handLX, st.handLY, st.handLZ]; if (S.went > 20) S.hand = Math.max(S.hand, Math.hypot(h[0] - p[0], h[1] - p[1], h[2] - p[2])); S.off = Math.max(S.off, Math.hypot(b.x - C.seat.x, b.y - C.seat.y)); S.vx = b.vx; S.done = S.went > 60; });
check(go.went > 60 && go.v > 60 && go.back < -.03 && go.off < 2.5 && go.vx === 0, `the stick pushed east drives it there, ${go.went.toFixed(0)} units on and ${go.v.toFixed(0)} a second, him on its seat (${go.off.toFixed(1)} off it) and thrown back as it sets off (${go.back.toFixed(2)})`);
check(go.hand < 2.5, `his hands are on its bar (${go.hand.toFixed(1)} off it at the most)`);
const stop = await watch([], 3, (S, PG, b, R) => { S.fore = Math.max(S.fore || 0, b.rigState().seatLean || 0); S.done = R.rides.cart.v === 0 && S.fore > 0; }); check(stop.fore > .05, `and forward as it stops (${stop.fore.toFixed(2)})`);
const turn = await watch(['down'], 2, (S, PG, b, R) => { const C = R.rides.cart; if (S.a0 === undefined) S.a0 = C.a; S.bank = Math.max(S.bank || 0, b.rigState().seatBank || 0); S.most = Math.max(S.most || 0, C.a - S.a0); S.done = S.most > 1.3; }); check(turn.most > 1.3 && turn.bank > .01, `round to the south it comes in an arc, and he leans into the turn (${turn.bank.toFixed(2)} to his right)`);
await ev(() => __ed.PG.spot('cart')); await put(H[0] - 3, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'cart', null, 'the cart again'); await press('interact'); await onRide('cart');
const rev = await watch(['left'], 4, (S, PG, b, R) => { const C = R.rides.cart; if (S.x0 === undefined) { S.x0 = C.x; S.a0 = C.a; } S.low = Math.min(S.low || 0, C.v); S.turned = Math.max(S.turned || 0, Math.abs(C.a - S.a0)); S.west = S.x0 - C.x; S.v = C.v; S.done = S.turned > 1.8 && S.v > 30; }); check(rev.low < -10 && rev.turned > 1.8 && rev.v > 30, `told to go back the way it came, it backs, comes round and drives there (backed at ${(-rev.low).toFixed(0)} a second, turned ${rev.turned.toFixed(1)} radians)`);
await ev(() => __ed.PG.ground('range').put('cart', 688, 930, Math.PI / 2));   // (at the head of the path between the back lane and the far one: straight south of the range the fair's stage is in its way)
const wall = await watch(['down'], 14, (S, PG, b, R) => { const C = R.rides.cart; S.at = (PG.inYard.map.h - 1) * 16; S.y = C.y; S.still = Math.abs(C.v) < 1 || Math.abs(C.y - (S.was || 0)) < .01 ? (S.still || 0) + 1 : 0; S.was = C.y; S.sol = C.sol.y + Math.abs(C.sol.c) * C.sol.hy + Math.abs(C.sol.s) * C.sol.hx; S.worst = Math.max(S.worst || 0, S.sol); S.done = S.still > 40; }); check(wall.worst <= wall.at + .6 && wall.worst > wall.at - 4, `the yard's south wall stops it, down the path past the far lane (its end at ${wall.worst.toFixed(1)}, the wall at ${wall.at})`);
await press('interact'); await offRide(); const beside = await ev(() => { const m = __ed.PG.inYard.mover, s = __ed.PG.ground('range').rides.cart.sol, X = (m.x - s.x) * s.c + (m.y - s.y) * s.s, Y = -(m.x - s.x) * s.s + (m.y - s.y) * s.c; return { out: Math.max(Math.abs(X) - s.hx, Math.abs(Y) - s.hy), z: m.z, g: m.onGround }; }); check(beside.out > 3 && beside.z === 0 && beside.g, `the use button again and he stands on the ground beside it, clear of it (${beside.out.toFixed(1)} from its side)`);
// the horse (F14)
await station('horse'); await shot('25-horse'); H = await home('horse'); await put(H[0] - 2, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse\'s prompt'); await press('interact');
const astride = await onRide('horse') && await ev(() => { const s = __ed.PG.inYard.mover.rigState({ frame: true }), J = __ed.PG.inYard.rig.J; return { w: s.astride === true, apart: Math.abs(J.hipL[1] - J.hipR[1]), z: s.z }; }); check(astride && astride.w && astride.z > 5, `the horse: he sits astride it, his feet ${astride.z.toFixed(1)} off the ground`);
const gaits = {}; for (const [g, keys] of [['walk', ['right', 'walk']], ['trot', ['right']], ['gallop', ['right', 'sprint']]]) { gaits[g] = await watch(keys, 2.2, (S, PG, b, R, rig) => { const C = R.rides.horse, st = b.rigState(); S.g = C.g; S.v = Math.max(S.v || 0, C.v); if (S.n === undefined) { S.n = 0; S.give = 0; } if (C.g === S.want) { S.n++; S.give = Math.max(S.give, Math.abs(st.seatGive || 0)); S.lo = Math.min(S.lo === undefined ? 1e9 : S.lo, b.z + rig.J.hipC[2]); S.hi = Math.max(S.hi || 0, b.z + rig.J.hipC[2]); S.hlo = Math.min(S.hlo === undefined ? 1e9 : S.hlo, b.z + rig.J.head[2]); S.hhi = Math.max(S.hhi || 0, b.z + rig.J.head[2]); } S.done = S.n > 40; }, { want: g });
  await ev(() => __ed.PG.spot('horse')); await put(H[0] - 2, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse again'); await press('interact'); await onRide('horse'); }
check(gaits.walk.n > 20 && gaits.trot.n > 20 && gaits.gallop.n > 20 && gaits.walk.g === 'walk' && gaits.walk.v < 50 && gaits.trot.v > 80 && gaits.gallop.v > 140, `the walk key walks it, the stick alone trots it, the sprint button gallops (${['walk', 'trot', 'gallop'].map(g => gaits[g].v.toFixed(0)).join(', ')} a second)`);
check(gaits.gallop.give > .4 && gaits.gallop.hi - gaits.gallop.lo > 1.5 && gaits.gallop.hhi - gaits.gallop.hlo < (gaits.gallop.hi - gaits.gallop.lo) * .8, `at a gallop his hips go up and down with its back and his head less (${(gaits.gallop.hi - gaits.gallop.lo).toFixed(1)} and ${(gaits.gallop.hhi - gaits.gallop.hlo).toFixed(1)} units)`);
check(await ev(() => !__ed.PG.inYard.mover.teetering && !__ed.PG.inYard.mover.fidget), 'high in the saddle he does not teeter as at an edge');
await ev(() => { const Y = __ed.PG.inYard; Y.vill.keep = [Y.vill.x, Y.vill.y]; Y.vill.x = __ed.PG.ground('range').rides.horse.x + 70; Y.vill.y = __ed.PG.ground('range').rides.horse.y; });   // (somebody in its way)
const folk = await watch(['right'], 3, (S, PG, b, R) => { const C = R.rides.horse; S.gap = PG.inYard.vill.x - C.x; S.still = Math.abs(C.v) < 1 ? (S.still || 0) + 1 : 0; S.done = S.still > 30 && S.gap < 40; }); await ev(() => { const Y = __ed.PG.inYard; [Y.vill.x, Y.vill.y] = Y.vill.keep; }); check(folk.gap > 14 && folk.gap < 24, `it stops before somebody in its way (${folk.gap.toFixed(0)} units from its middle)`);
await press('jump'); check(await offRide() && await ev(() => __ed.PG.inYard.mover.onGround), 'a jump press gets him off too');
await settle(); await watch([], .5, () => 0); await ev(() => __ed.PG.startAs('size', 1)); await ev(() => __ed.PG.spot('horse')); await put(H[0] - 2, H[1] + 13, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse, at half his size'); await press('interact');
check(await until(w => __ed.PG.said === w, await word('say.too_high'), 'too high for him') && await ev(() => !__ed.PG.inYard.mover.seated), 'at half his size the saddle is too high for him, and he says so'); await ev(() => __ed.PG.startAs('size', 0));
// Y, the other version and another hero
await ev(() => __ed.PG.spot('horse')); await put(H[0] - 2, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse once more'); await press('interact'); await onRide('horse'); await watch(['right'], 1.2, () => 0); const far = await ev(() => __ed.PG.ground('range').rides.horse.x); await page.keyboard.press('KeyY');
check(far > H[0] + 30 && await until(x => { const R = __ed.PG.ground('range').rides.horse; return !__ed.PG.inYard.mover.seated && Math.abs(R.x - x) < .01 && __ed.PG.station === 'horse'; }, H[0], 'the horse back at its place'), 'Y from the saddle: he is back at its reset point, and the horse at its place');
await put(H[0] - 2, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse for the switch'); await press('interact'); await onRide('horse'); await page.keyboard.press('KeyG'); const inGame = await until(() => __ed.PG.state().version === 'game', null, 'the game version from the saddle'); await page.waitForTimeout(300); await page.keyboard.press('KeyG'); await until(() => __ed.PG.state().version === 'new', null, 'and back');
check(inGame && await ev(() => !__ed.PG.inYard.mover.seated && !__ed.PG.ground('range').on) && await until(() => !__ed.PG.ground('range').rides.horse.seat.rider, null, 'the saddle free'), 'switched to the game version in the saddle, he stands on the ground in both, and the saddle is free');
await ev(() => __ed.PG.spot('horse')); await put(H[0] - 2, H[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse for Codex'); await press('interact'); await onRide('horse'); await ev(() => __ed.PG.hero('codex')); check(await offRide() && await ev(() => __ed.PG.prompt) === null, 'the next hero, who has no person\'s body, gets off, and is offered none of the seats'); await ev(() => __ed.PG.hero('wanderer')); await settle();
// the boat (F14)
await station('boat'); await shot('25-boat'); H = await home('boat'); await put(H[0], 48 * 16 + 6, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'boat', null, 'the boat\'s prompt'); await press('interact'); await onRide('boat');
const row = await watch(['up'], 3.2, (S, PG, b, R, rig) => { const C = R.rides.boat, s = C.sol; S.n = (S.n || 0) + 1; S.dry = (S.dry || 0) + [[-1, -1], [1, -1], [1, 1], [-1, 1]].filter(([i, j]) => PG.inYard.map.floorAt(s.x + i * s.hx * s.c - j * s.hy * s.s, s.y + i * s.hx * s.s + j * s.hy * s.c) !== 'deep').length; S.v = C.v; S.back = Math.cos(b.facing - C.a); const r = rig.J.handL[0]; S.in = Math.min(S.in === undefined ? 9e9 : S.in, r); S.out = Math.max(S.out || 0, r); S.gap = C.home[1] - C.y; S.done = S.gap > 20 && S.n > 60; });
check(row.gap > 12 && row.back < -.999 && row.out - row.in > 2.5 && row.dry === 0, `the boat: rowed north it comes round and goes, ${row.gap.toFixed(0)} units out, his back to the way it goes and his hands ${(row.out - row.in).toFixed(1)} to and fro on the oars, the hull never over the shore`);
await press('interact'); await page.waitForTimeout(400);
const still = await ev(() => { const m = __ed.PG.inYard.mover; return { on: !!m.seated && !m.seating, swims: m.swimming, said: __ed.PG.said, y: m.y, x: m.x }; }); check(still.on && !still.swims && still.said === await word('say.no_shore'), `out on the water the use button leaves him in it, and says why (at ${still.x.toFixed(0)}, ${still.y.toFixed(0)}: ${still.said})`);
await shot('25-row'); await watch(['down'], 6, (S, PG, b, R) => { const C = R.rides.boat; S.still = C.y === S.was ? (S.still || 0) + 1 : 0; S.was = C.y; S.done = S.still > 30 && C.y > 46.5 * 16; }); await press('interact'); check(await offRide() && await ev(() => { const m = __ed.PG.inYard.mover; return m.onGround && !m.swimming && __ed.PG.inYard.map.floorAt(m.x, m.y) !== 'deep'; }), 'rowed back to the shore he steps out onto it');
// the bench (F14)
await station('seat'); await put(await ev(() => __ed.PG.ground('range').rides.seat.x + 20), await ev(() => __ed.PG.ground('range').rides.seat.y), 0, Math.PI); await until(() => __ed.PG.prompt === 'seat', null, 'the bench\'s prompt'); await press('interact'); await onRide('seat'); await page.waitForTimeout(400); await shot('25-seat');
const sat = await ev(() => { const Y = __ed.PG.inYard; return { hip: Y.mover.z + Y.rig.J.hipC[2], f: Math.cos(Y.mover.facing), p: __ed.PG.prompt }; }); check(sat.hip < 8 && sat.f > .999 && sat.p === 'get_up', `the bench: he sits on it, his back to its back, his hips ${sat.hip.toFixed(1)} up`); await press('interact'); check(await offRide(), 'and gets up by the same button');
// walked to from behind it (A3), he is not drawn over the bench until he is on it; from against its front he goes straight in
await put(await ev(() => __ed.PG.ground('range').rides.seat.x - 18), await ev(() => __ed.PG.ground('range').rides.seat.y - 4), 0, 0); await until(() => __ed.PG.prompt === 'seat', null, 'the bench\'s prompt from behind it');
const behind = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, H = __ed.ED.hero, R = { walk: 0, over: 0 }; g.input.tap('interact'); const t0 = g.time;
  (function look() { if (m.seating === 'walk') { R.walk++; if ((H.drawBias || 0) > .0001) R.over++; } if ((m.seated && !m.seating) || g.time - t0 > 4) { R.sat = !!m.seated && !m.seating; return done(R); } requestAnimationFrame(look); })(); }));
check(behind.sat && behind.walk > 10 && behind.over === 0, `from behind the bench he walks round it, not drawn over it on the way (${behind.over} of ${behind.walk} frames over it), and sits`);
await press('interact'); await offRide(); await put(await ev(() => __ed.PG.ground('range').rides.seat.x + 14), await ev(() => __ed.PG.ground('range').rides.seat.y), 0, Math.PI);
const front = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, R = { path: 0 }; I.hold('left', true); const t0 = g.time; let last = null, asked = false;
  (function look() { const t = g.time - t0; if (t > .7 && I.down('left')) I.hold('left', false); if (t > 1 && !asked) { asked = true; I.tap('interact'); last = [m.x, m.y]; }
    if (asked && m.seating === 'walk') { R.path += Math.hypot(m.x - last[0], m.y - last[1]); last = [m.x, m.y]; } if ((asked && m.seated && !m.seating) || t > 5) { R.sat = !!m.seated && !m.seating; return done(R); } requestAnimationFrame(look); })(); }));
check(front.sat && front.path < 12, `walked up against the bench's front, he sits from there with no walk round it (${front.path.toFixed(1)} walked)`);
await press('interact'); await offRide();
// sorted whole: a long solid is drawn in slabs, each sorted by a point of its own, but for one whose o has a bias (the engine's 21g)
const whole = await ev(() => { const g = __ed.game, r = g.r, PG = __ed.PG, S = [...Object.values(PG.ground('range').rides).map(q => q.sol), ...PG.inYard.map.solids.filter(s => s.shape === 'pgBench')], Q = r.queue, P = r.shape; let on = null, asked = null, n = 0; const out = {}; g.setView('iso');
  r.shape = function (id, x, y, z, o) { const was = on; on = o; try { return P.call(this, id, x, y, z, o); } finally { on = was; } }; r.queue = function (x, y, z, fn, o) { if (on && on === asked && o && o.solid) n++; return Q.call(this, x, y, z, fn, o); };
  try { for (const s of S) { asked = s.o; const seen = []; Object.assign(PG.inYard.mover, { x: s.x, y: s.y + 30, z: 0, vx: 0, vy: 0, vz: 0 }); for (let i = 0; i < 40; i++) g.advance(1 / 60); for (let k = 0; k < 8; k++) { g.rotateView(45); g.advance(1 / 60); n = 0; g.advance(1 / 60, { draw: true }); seen.push(n); } out[s.shape] = seen.join(''); } } finally { r.queue = Q; r.shape = P; } return out; });
check(Object.keys(whole).length === 5 && Object.values(whole).every(n => n === '11111111'), `the cart, the horse, the boat and both benches are each sorted whole, by the point their rider goes by, at every turn of the view (${Object.entries(whole).map(([k, n]) => k + ' ' + n).join(', ')})`);
// what a figure did in a step, heard (B10): the sounds, by the engine's own list
await ev(() => { const A = __ed.game.audio, f = A.sfx; window.__snd = []; A.sfx = function (n, o) { window.__snd.push([n, o && o.vol]); return f.apply(this, arguments); }; }); const heard = async () => ev(() => { const s = window.__snd, n = {}; for (const [k] of s) n[k] = (n[k] || 0) + 1; window.__snd = []; return n; });
await ev(() => __ed.PG.spot('gestures')); await settle(); await heard(); let f0 = await ev(() => __ed.PG.felt); await watch(['left'], 1.5, () => 0); await settle(); let f1 = await ev(() => __ed.PG.felt), h1 = await heard();
check(f1.step - f0.step >= 4 && h1.step >= 4 && !h1.jump && !h1.land, `at a run each foot that comes down is heard (${f1.step - f0.step} feet, ${h1.step} heard)`);
await press('jump'); await until(() => __ed.PG.inYard.mover.z > 4, null, 'a jump'); await settle(); await page.waitForTimeout(200); h1 = await heard(); check(h1.jump === 1 && h1.land === 1, `a jump is heard once and its landing once (${JSON.stringify(h1)})`);
await ev(() => __ed.PG.spot('dive')); await heard(); f0 = await ev(() => __ed.PG.felt); await watch(['right'], 2, (S, PG, b) => { S.done = b.swimming; }); await page.waitForTimeout(200); f1 = await ev(() => __ed.PG.felt); h1 = await heard(); check(f1.splash > f0.splash && h1.whoosh >= 1, 'into the pond he goes with a splash');
await ev(() => __ed.PG.spot('bonk')); await heard(); await watch(['up', 'sprint'], 3, (S, PG, b) => { S.done = !!b.bonking; }); await page.waitForTimeout(150); h1 = await heard(); check(h1.bump === 1 && await ev(() => __ed.PG.said) === await word('say.bonk'), `a wall met flat out is one bump, and its word (${JSON.stringify(h1)})`); await settle();
await open('playground/side/wanderer/hill'); await ev(() => { const A = __ed.game.audio, f = A.sfx; window.__snd = []; A.sfx = function (n, o) { window.__snd.push([n, o && o.vol]); return f.apply(this, arguments); }; }); await hold('KeyD', 900); await page.keyboard.press('Space'); await until(() => __ed.PG.onSide.hero.onGround && window.__snd.some(s => s[0] === 'land'), null, 'a landing on the side course'); h1 = await heard(); check(h1.step >= 3 && h1.jump === 1 && h1.land >= 1, `and on the side course the same: steps, the jump, the landing (${JSON.stringify(h1)})`);
// by touch: the horse by the buttons' words, the stick and its rim
await fresh({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); await open('playground/yard/wanderer/new/horse'); await page.touchscreen.tap(300, 200); await page.waitForTimeout(300); await ev(() => __ed.game.setView('topdown'));
const btn = a => ev(a => { const q = document.querySelector('.ed-touch [data-act="' + a + '"]'); return q && getComputedStyle(q).visibility !== 'hidden' ? { w: q.dataset.pgw, r: (r => [r.left + r.width / 2, r.top + r.height / 2])(q.getBoundingClientRect()) } : null; }, a);
const how = await ev(() => __ed.PG.howto('aim').concat(__ed.PG.howto('horse'))); check(how.length >= 5 && how.every(l => !/\[\]|\{key/.test(l)) && how.some(l => /RIM/.test(l)), `by touch the how-to names the touch buttons (${how.find(l => /RIM/.test(l))})`);
await put(H[0] = (await home('horse'))[0] - 2, (await home('horse'))[1] + 18, 0, -Math.PI / 2); await until(() => __ed.PG.prompt === 'horse', null, 'the horse by touch'); await page.waitForTimeout(200); let ub = await btn('interact'); await page.touchscreen.tap(...ub.r); const up = await onRide('horse'); await page.waitForTimeout(200); ub = await btn('interact');
check(up && ub && ub.w === 'get_off', `a tap of USE gets him on the horse, and the button then says GET OFF (${ub && ub.w})`);
const cdp5 = await page.context().newCDPSession(page), finger5 = (type, x, y) => cdp5.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ id: 5, x, y }] }); await finger5('touchStart', 150, 250); await finger5('touchMove', 168, 250); await finger5('touchMove', 188, 250);
const trotT = await until(() => __ed.PG.ground('range').rides.horse.g === 'trot', null, 'a trot by the stick'); await finger5('touchMove', 198, 250); const gal = await until(() => __ed.PG.ground('range').rides.horse.g === 'gallop', null, 'a gallop at the stick\'s rim'); await shot('25-phone'); await finger5('touchEnd'); check(trotT && gal, 'the stick trots it, and pushed to its rim it gallops');
await until(() => Math.abs(__ed.PG.ground('range').rides.horse.v) < 1, null, 'the horse standing'); ub = await btn('interact'); await page.touchscreen.tap(...ub.r); check(await offRide(), 'and a tap of GET OFF gets him off');
}
// ---- 26. the circuit: round it whole, by keys ----
if (await part('26')) {
// What steers him is the arrows themselves (PG.circuit), with the eight ways the keys give in the view he is seen in, chosen anew twelve times a second; what he
// presses at each place is what a person presses there. By the game's own steps, so a busy machine's frames change no time of it
console.log('\n26. the circuit');
await station('circuit');
// the arrows lie on their ground, by the picture itself: painted from end to end over the hill, the terrace and the cliff's top, the view turned by a little (a cell they run over once covered them), and under him who stands on one (who is kept from stretching: the word for it is written over the arrow)
const paint = await ev(() => { const g = __ed.game, PG = __ed.PG, map = PG.inYard.map, m = PG.inYard.mover, R = { seen: 0, of: 0, under: 0 };   // (and a run off the terrace's climb, the stick held too long)
  const put = (x, y) => Object.assign(m, { x, y, z: map.heightAt(x, y), vx: 0, vy: 0, vz: 0, idle: 0, fidget: null }), pale = (x, y, up = 0) => { const [X, Y] = g.r.w(x, y, map.heightAt(x, y) + up), d = g.screen.ctx.getImageData(Math.round(X), Math.round(Y), 1, 1).data; return d[0] > 150 && d[0] > d[1] - 3 && d[2] > 105; };
  for (const yaw of [-1.5, 0, 1.5]) { g.setView('topdown'); g.rotateView(yaw - (g.yaw || 0)); for (const i of [2, 5, 6]) { const [[x0, y0], [x1, y1]] = PG.circuit[i], x = (x0 + x1) / 2, y = (y0 + y1) / 2, n = Math.hypot(x1 - x0, y1 - y0), a = (x1 - x0) / n, b = (y1 - y0) / n;
    put(x - b * 30, y + a * 30); for (let k = 0; k < 60; k++) g.advance(1 / 60, { draw: k === 59 }); for (let k = 1; k < 10; k++) { R.of++; if (pale(x0 + (x1 - x0) * k / 10, y0 + (y1 - y0) * k / 10)) R.seen++; }
    put(x, y); g.advance(1 / 60, { draw: true }); if (!pale(m.x, m.y, 12)) R.under++; } }
  g.rotateView(-(g.yaw || 0)); put(34.8 * 16, 3.7 * 16); for (const k of ['up', 'sprint']) g.input.hold(k, true); for (let k = 0; k < 60; k++) g.advance(1 / 60); for (const k of ['up', 'sprint']) g.input.hold(k, false); R.rim = [m.x / 16, m.y / 16, m.z].map(v => v.toFixed(1)).join(', '); R.held = m.z === 100 && m.onGround; return R; });
check(paint.seen > paint.of * .9 && paint.under === 9, `the arrows lie on the hill, the terrace and the cliff's top, whole however the view is turned (${paint.seen} of ${paint.of} points of them), and under him who stands on one (${paint.under} of 9)`);
// and the hill hides nothing it was put before: the arrow ashore, the half of it toward its head, and the lever's red knob, in each of the four views, he himself out of the way
const plain = await ev(() => { const g = __ed.game, PG = __ed.PG, [[x0, y0], [x1, y1]] = PG.circuit[3], L = PG.inYard.lever, at = (x, y) => { Object.assign(PG.inYard.mover, { x, y, z: 0, vx: 0, vy: 0, vz: 0 }); for (let k = 0; k < 60; k++) g.advance(1 / 60, { draw: k === 59 }); }, px = (x, y, w, h) => g.screen.ctx.getImageData(Math.round(x), Math.round(y), w, h).data, out = {};
  for (const v of ['iso', 'topdown', 'threequarter', 'brawler']) { g.setView(v); at(x1 + 40, y1 + 20); let n = 0, red = 0; for (let k = 5; k < 10; k++) { const d = px(...g.r.w(x0 + (x1 - x0) * k / 9, y0 + (y1 - y0) * k / 9, 0), 1, 1); if (d[0] > 150 && d[0] > d[1] - 3 && d[2] > 105) n++; }
    at(L.x + 40, L.y); const [X, Y] = g.r.w(L.x, L.y, 0), d = px(X - 16, Y - 44, 32, 48); for (let k = 0; k < d.length; k += 4) if (d[k] > 180 && d[k] > 2 * d[k + 1] && d[k] > 2 * d[k + 2]) red++; out[v] = [n, red]; }
  g.setView('topdown'); return out; });
check(Object.values(plain).every(([n, red]) => n === 5 && red > 8), `the hill hides neither the arrow ashore nor the lever, in any of the four views (${Object.entries(plain).map(([v, [n, red]]) => `${v} ${n} of 5 points, ${red} pixels of its knob`).join('; ')})`);
check(paint.held, `up from the terrace and running on north a second too long he is on the cliff's top still, at its rim (${paint.rim})`);
const LEGS = ['the yard', 'the hill', 'the pond', 'the tower', 'the air', 'the slide, home'], MOST = [4, 3, 7, 8, 8, 7.5];   // (the most a leg may take, seconds: a second and more over the slowest of two hundred laps, the raft elsewhere in each)
for (const [hero, view] of [['wanderer', 'iso'], ['codex', 'topdown'], ['dan', 'iso']]) {
const lap = await ev(([hero, view]) => { const g = __ed.game, PG = __ed.PG, A = PG.circuit, M = () => PG.inYard.mover, down = new Set(), R = { legs: [], still: 0, where: '', blind: 0, said: [], up: [] }; let n = 0, t0 = 0, aim = 0, quiet = 0, unseen = 0, doing = ''; const was = [];
  const key = (c, d) => { if (down.has(c) === d) return; if (d) down.add(c); else down.delete(c); window.dispatchEvent(new KeyboardEvent(d ? 'keydown' : 'keyup', { code: c, key: c, bubbles: true })); };
  const go = (x, y) => { const q = g.view.groundDirToScreen(x, y), a = Math.round(Math.atan2(q[1], q[0]) / (Math.PI / 4)) * Math.PI / 4, X = Math.round(Math.cos(a)), Y = Math.round(Math.sin(a)); key('KeyD', X > 0); key('KeyA', X < 0); key('KeyS', Y > 0); key('KeyW', Y < 0); };
  const seen = () => A[aim].some(([x, y]) => { const [X, Y] = g.r.w(x, y, PG.inYard.map.heightAt(x, y)); return X > 4 && X < g.W - 4 && Y > 4 && Y < g.H - 34; });   // (the next arrow, over the band at the foot)
  const run = () => { g.advance(1 / 120, { draw: n % 12 === 0 }); n++; const m = M(), q = was[n - 21], far = q ? Math.hypot(m.x - q[0], m.y - q[1], m.z - q[2]) : 99; was[n] = [m.x, m.y, m.z];   // (still: gone less than two units in the last sixth of a second, whatever he is doing)
    quiet = far < 2 ? quiet + 1 : 0; if (quiet / 120 > R.still) { R.still = quiet / 120; R.where = (m.action ? m.action.name : m.hanging ? 'hanging' : m.bonking ? 'a bonk' : 'on his feet') + ' at ' + [m.x / 16, m.y / 16].map(v => v.toFixed(1)).join(', '); }
    const did = m.action ? m.action.name : ''; if (did !== doing && (doing === 'vault' || doing === 'climbUp') && m.onGround) R.up.push([doing, Math.hypot(m.vx, m.vy)]); doing = did;   // (how fast he goes as a vault or a climb lets go of him, the stick held)
    if (n % 12 === 1) { unseen = seen() ? 0 : unseen + 12; R.blind = Math.max(R.blind, unseen / 120); } if (PG.said && !R.said.includes(PG.said)) R.said.push(PG.said); };
  const until = (f, most = 360) => { for (let i = 0; i < most; i++) { if (f(M())) return true; run(); } return false; }, press = (c, k = 6) => { key(c, true); for (let i = 0; i < k; i++) run(); key(c, false); };
  const to = ([x, y], near = 14, done) => until(m => { if (done ? done(m) : Math.hypot(x - m.x, y - m.y) < near) return true; if (n % 10 === 0) go(x - m.x, y - m.y); return false; }, 900);
  const along = (i, near) => { aim = i; const ok = A[i].every(p => to(p, near)); aim = (i + 1) % A.length; return ok; }, leg = ok => { R.legs.push([ok, (n - t0) / 120, ['x', 'y', 'z'].map(k => Math.round(M()[k])).join(', ')]); t0 = n; return ok; }, feet = m => m.onGround && !m.action;
  const round = () => { const [x0, y0] = PG.spots.circuit, L = M().ladders[2];
    key('ShiftLeft', true); let ok = along(0); press('KeyL'); until(m => m.trick === 'slide'); press('Space'); ok = along(1) && ok;                                        // a dive at a sprint, its slide, and the roll out of it
    ok = to(A[2][0], 0, m => m.x < 27.9 * 16) && ok; press('Space', 16); if (!leg(ok && until(m => feet(m) && m.x < 26 * 16, 120))) return;                                  // over the fence
    aim = 2; ok = to(A[2][0]); go(A[2][1][0] - A[2][0][0], A[2][1][1] - A[2][0][1]); ok = until(m => m.x < 14.9 * 16) && ok; aim = 3; press('KeyC', 4); press('Space', 24); if (!leg(ok && until(m => m.x < 13 * 16 && m.z < 6, 240))) return;                                                  // up the hill the way the arrow points, and the long jump off its crest, to the water (or the raft, where it passes under him)
    key('ShiftLeft', false); aim = 3; to(A[3][0], 0, m => { if (m.swimming && m.hitWall) press('Space'); return Math.hypot(A[3][0][0] - m.x, A[3][0][1] - m.y) < 14; }); if (!leg(along(3) && M().onGround)) return; key('ShiftLeft', true);   // (the raft in his way: up onto it and on over it.) His breath comes back as he swims, and on the climb
    ok = along(4) && to([L.x - 14, L.y + 16]) && to([L.x, L.y], 0, m => m.onLadder); key('ShiftLeft', false); go(0, -1); ok = ok && until(m => !m.onLadder && feet(m)) && to(A[5][1], 0, m => m.y < 5.3 * 16); go(0, -1); press('Space', 24); if (!leg(ok && until(m => feet(m) && m.z > 99))) return;   // up the ladder, and a jump for the top over the terrace
    key('ShiftLeft', true); ok = along(6) && to([45 * 16, A[6][1][1]], 0, m => m.x > 42.4 * 16); press('Space', 28); until(m => m.x > 45.5 * 16, 120); press('Space'); ok = ok && M().gliding; aim = 7; const top = A[8][0]; ok = to(top, 0, m => !m.gliding) && ok;   // off the end, and the sail, over the drop garden, where none opens but after a leap off the cliff's top
    to(top, 0, m => feet(m) && m.x > 58.6 * 16); press('Space', 20); if (!leg(ok && to(top, 0, m => feet(m) && m.z > 95))) return;                                                // from the step up onto the slide's top
    aim = 8; ok = to(A[8][0]) && to(A[8][1]); go(0, 1); aim = 9; ok = ok && until(m => m.sliding) && to([65 * 16, 11 * 16], 0, m => m.y > 10 * 16 && m.onGround);              // down the slide and off its lip
    leg(along(9, 24) && along(10, 24) && to([x0, y0], 24) && ok); };
  PG.hero(hero); PG.spot('circuit'); g.setView(view); for (let i = 0; i < 40; i++) g.advance(1 / 120); round(); for (const c of [...down]) key(c, false);
  return Object.assign(R, { hearts: PG.inYard.hp.n, breath: Math.round(M().stamina), hero: PG.state().hero }); }, [hero, view]);
check(lap.hero === hero && lap.legs.length === 6 && lap.legs.every(([ok, t], i) => ok && t < MOST[i]) && lap.hearts === 3, `the circuit, ${hero}, by keys in the view ${view}, whole: ${lap.legs.map(([ok, t, at], i) => `${LEGS[i]} ${t.toFixed(1)}${ok ? t < MOST[i] ? '' : ' (too long)' : ' (STOPPED at ' + at + ')'}`).join(', ')}: ${lap.legs.reduce((a, l) => a + l[1], 0).toFixed(1)} seconds round, ${lap.breath} of his breath left, unhurt`);
check(lap.still < .6 && lap.blind < 3, `and nothing on it stops him: the longest he is still is ${lap.still.toFixed(2)} of a second (${lap.where}), and the longest he goes with the next arrow off the screen ${lap.blind.toFixed(1)}`);
check(lap.up.length >= 2 && lap.up.every(([, v]) => v > 50), `a vault and a climb up end at the run, the stick held: ${lap.up.map(([k, v]) => `${k} ${v.toFixed(0)}`).join(', ')} a second`);
if (hero === 'wanderer') { const W26 = await Promise.all(['trick.dive', 'trick.rollout', 'say.vault', 'trick.long', 'now.on_ladder', 'now.hanging', 'now.gliding', 'now.sliding'].map(word)); check(W26.every(w => lap.said.includes(w)), `and the moves of it are said on the way: ${lap.said.join(', ')}`); }
}

}
// ---- 27. the cottage (docs/HANDOFF-EVERYDAY.md: each item's station) ----
if (await part('27')) {
console.log('\n27. the cottage');
const tap = a => ev(a => { __ed.game.input.tap(a); }, a), seatedAt = () => until(() => { const m = __ed.PG.inYard.mover; return !!m.seated && !m.seating && __ed.PG.ground('cottage').at >= 0; }, null, 'on a chair at the table');
// A1: at the laid table he sits by the use key and eats by himself, his arms his own while the chair has his legs
await station('meal'); const ch = await ev(() => { const S = __ed.PG.ground('cottage').seats[1]; return [S.x, S.y]; });
await put(ch[0] + 18, ch[1], 0, Math.PI); check(await until(() => __ed.PG.prompt === 'sit_table', null, 'the chair\'s prompt'), 'beside a chair at the laid table the use key says it sits him there');
await tap('interact'); check(await seatedAt() && await ev(() => Math.cos(__ed.PG.inYard.mover.facing) < -.999), 'and he sits on the chair, facing the table');
const meal = await ev(() => new Promise(done => { const Y = __ed.PG.inYard, C = __ed.PG.ground('cottage'), R = { near: 9, hips: [], n0: C.n, names: new Set() }, t0 = __ed.game.time;
  (function look() { const m = Y.mover, J = Y.rig.J; if (m.doing) R.names.add(m.doing.name); R.near = Math.min(R.near, Math.hypot(J.handL[0] - J.head[0], J.handL[1] - J.head[1], J.handL[2] - J.head[2]) / Y.rig.o.headR); R.hips.push(J.hipC[2]);
    if (__ed.game.time - t0 > 6) { R.n = __ed.PG.ground('cottage').n - R.n0; R.seated = !!m.seated; R.names = [...R.names]; R.hips = [Math.min(...R.hips), Math.max(...R.hips)]; return done(R); } requestAnimationFrame(look); })(); }));
check(meal.seated && meal.n >= 3 && meal.names.includes('eat') && meal.names.includes('drink'), `seated he eats his meal by himself, a bite, a bite and a drink (${meal.n} in six seconds: ${meal.names.join(', ')})`);
check(meal.near < 1.7 && meal.hips[1] - meal.hips[0] < .2, `his hand comes up to his mouth (${meal.near.toFixed(2)} head radii from his head's middle) while his hips stay on the chair (${meal.hips.map(v => v.toFixed(1)).join(' to ')})`);
await ev(() => __ed.game.setView('iso')); await page.waitForTimeout(500); await shot('27-meal'); await ev(() => __ed.game.setView('topdown'));
await tap('interact'); check(await until(() => !__ed.PG.inYard.mover.seated, null, 'up from the chair'), 'the use key gets him up from the table');
await page.waitForTimeout(500); await put(ch[0] + 18, ch[1], 0, Math.PI); await until(() => __ed.PG.prompt === 'sit_table', null, 'the chair\'s prompt again'); await tap('interact'); await seatedAt(); await tap('jump');
check(await until(() => !__ed.PG.inYard.mover.seated, null, 'up by a jump'), 'and so does a jump');
// A2: hands full, at the front door and the table
const C = () => ev(() => { const m = __ed.PG.inYard.mover, G = __ed.PG.ground('cottage'); return { holding: m.holding && m.holding.id, door: G.door.at, prompt: __ed.PG.prompt, doing: m.doing && m.doing.name, facing: m.facing, y: m.y }; });
const byThing = id => ev(id => { const m = __ed.PG.inYard.mover, g = __ed.PG.ground('cottage').gear[id]; Object.assign(m, { x: g.x + (id === 'jug' ? -8 : 9), y: g.y - 6, vx: 0, vy: 0, facing: Math.atan2(6, id === 'jug' ? 8 : -9) }); }, id);
const atDoor = () => ev(() => { const m = __ed.PG.inYard.mover, d = __ed.PG.ground('cottage').door; Object.assign(m, { x: d.x, y: d.y - 13, vx: 0, vy: 0, facing: Math.PI / 2 }); });
await station('hands'); await byThing('jug'); await until(() => __ed.PG.prompt === 'pick_up', null, 'the jug\'s prompt'); await tap('interact');
check(await until(() => { const m = __ed.PG.inYard.mover; return m.holding && m.holding.id === 'jug' && !m.lifting; }, null, 'the jug in his hand'), 'the jug: the use key takes it in one hand');
await atDoor(); check(await until(() => __ed.PG.prompt === 'push_open', null, 'the door\'s prompt'), 'at the front door with the jug in his hand the use key says it pushes the door open');
await tap('interact'); check(await until(() => __ed.PG.ground('cottage').door.at > .9, null, 'the door open') && (await C()).holding === 'jug', 'and his free hand opens it, the jug kept');
await ev(() => { const G = __ed.PG.ground('cottage'), m = __ed.PG.inYard.mover, j = m.holding; G.door.set(0); if (j) { m.holding = null; m.lifting = false; j.heldBy = null; Object.assign(j, { x: j.home[0], y: j.home[1], z: 0, vx: 0, vy: 0 }); } });
await byThing('sack'); await until(() => __ed.PG.prompt === 'pick_up', null, 'the sack\'s prompt'); await tap('interact');
check(await until(() => { const m = __ed.PG.inYard.mover; return m.holding && m.holding.id === 'sack' && !m.lifting; }, null, 'the sack in his arms'), 'the sack: the use key takes it in both arms');
await atDoor(); check(await until(() => __ed.PG.prompt === 'push_open', null, 'the door\'s prompt with the sack'), 'at the door with the sack the prompt is a push still');
const sh = await ev(() => new Promise(done => { const g = __ed.game, I = g.input, m = __ed.PG.inYard.mover, R = { turned: 0, shoulder: false }; I.tap('interact'); const t0 = g.time;
  (function look() { if (m.doing && m.doing.name === 'opShoulder') { R.shoulder = true; R.turned = Math.max(R.turned, Math.abs(Math.atan2(Math.sin(m.facing - Math.PI / 2), Math.cos(m.facing - Math.PI / 2)))); } m.vy = Math.max(m.vy, 25); if (g.time - t0 > 1.6) { R.door = __ed.PG.ground('cottage').door.at; R.held = m.holding && m.holding.id; R.said = __ed.PG.said; return done(R); } requestAnimationFrame(look); })(); }));
check(sh.shoulder && sh.door > .9 && sh.held === 'sack' && sh.turned > .5, `and his shoulder opens it, turned to it ${sh.turned.toFixed(2)} radians, the sack kept (open ${sh.door.toFixed(2)})`);
await ev(() => { __ed.game.setView('iso'); }); await page.waitForTimeout(400); await shot('27-shoulder'); await ev(() => { __ed.game.setView('topdown'); });
await ev(() => { const G = __ed.PG.ground('cottage'), m = __ed.PG.inYard.mover, j = m.holding; G.door.set(0); if (j) { m.holding = null; m.lifting = false; j.heldBy = null; Object.assign(j, { x: j.home[0], y: j.home[1], z: 0, vx: 0, vy: 0 }); } const g = G.gear.jug; g.heldBy = m; m.holding = g; m.lifting = false; });
await put(ch[0] + 18, ch[1], 0, Math.PI); check(await until(() => __ed.PG.prompt === 'sit_table', null, 'the chair\'s prompt with the jug'), 'with the jug in his hand a chair at the table says it sits him there');
await tap('interact'); await seatedAt(); await page.waitForTimeout(1500); const jug = await ev(() => { const m = __ed.PG.inYard.mover; return { seated: !!m.seated, held: m.holding && m.holding.id, eats: !!m.does('eat') || __ed.PG.ground('cottage').n > 0 }; });
check(jug.seated && jug.held === 'jug', `and he sits with it in his hand${jug.eats ? '' : ', and does not eat with his hand full'}`);
await tap('interact'); await until(() => !__ed.PG.inYard.mover.seated, null, 'up again');
await station('door'); await ev(() => { const m = __ed.PG.inYard.mover, g = __ed.PG.ground('cottage').gear.jug; if (m.holding) { m.holding.heldBy = null; m.holding = null; } g.heldBy = m; m.holding = g; m.lifting = false; Object.assign(m, { x: 104, y: 806, vx: 0, vy: 0, facing: -Math.PI / 2 }); });
check(await until(() => __ed.PG.prompt === 'push_open', null, 'the house door\'s prompt with the jug'), 'a house\'s door, with the jug in his hand, is offered');
await tap('interact'); check(await until(() => __ed.PG.ground('house').things.push.at > .9, null, 'the house\'s door open with the jug'), 'and opened by his free hand');
await ev(() => { const P = __ed.PG, m = P.inYard.mover; Object.assign(m, { x: 284, y: 725, vx: 0, vy: 0, facing: -Math.PI / 2 }); }); await page.waitForTimeout(400);
check(await ev(() => __ed.PG.prompt) !== 'read', 'with the jug in his hand the book is not offered: it wants both hands');
await ev(() => { const m = __ed.PG.inYard.mover, g = __ed.PG.ground('cottage').gear; m.holding.heldBy = null; g.sack.heldBy = m; m.holding = g.sack; m.lifting = false; Object.assign(m, { x: 365, y: 806, vx: 0, vy: 0, facing: -Math.PI / 2 }); }); await page.waitForTimeout(400);
check(await ev(() => __ed.PG.prompt) !== 'try_door', 'nor, with the sack in both arms, the locked door: it is tried by a hand');
// the door from a step or two off, and a second press while he shoulders it
await station('hands'); await ev(() => { const m = __ed.PG.inYard.mover, G = __ed.PG.ground('cottage'), j = G.gear.jug; if (m.holding) { m.holding.heldBy = null; m.holding = null; } j.heldBy = m; m.holding = j; m.lifting = false; const d = G.door; Object.assign(m, { x: d.x, y: d.y - 18, vx: 0, vy: 0, facing: Math.PI / 2 }); });
await until(() => __ed.PG.prompt === 'push_open', null, 'the door from a little off'); await tap('interact');
check(await until(() => __ed.PG.ground('cottage').door.at > .9, null, 'the door open from a step off'), 'from a step or two off the use key takes him to the door, and opens it');
await ev(() => { const m = __ed.PG.inYard.mover, G = __ed.PG.ground('cottage'); G.door.set(0); m.holding.heldBy = null; G.gear.sack.heldBy = m; m.holding = G.gear.sack; m.lifting = false; const d = G.door; Object.assign(m, { x: d.x, y: d.y - 13, vx: 0, vy: 0, facing: Math.PI / 2 }); });
await until(() => __ed.PG.prompt === 'push_open', null, 'the door with the sack'); await tap('interact'); await page.waitForTimeout(250); await tap('interact'); await page.waitForTimeout(900);
check(await ev(() => { const m = __ed.PG.inYard.mover; return !!m.holding && m.holding.id === 'sack' && __ed.PG.ground('cottage').door.at > .9; }), 'a second press while his shoulder opens the door throws nothing: the sack is still his');
// A3: a chair standing free, sat on from its front
await station('chair'); await ev(() => { const m = __ed.PG.inYard.mover, c = __ed.PG.ground('cottage').chair; if (m.holding) { m.holding.heldBy = null; m.holding = null; } Object.assign(m, { x: c.x + 4, y: c.y - 15, vx: 0, vy: 0, facing: Math.PI / 2 }); });
check(await until(() => __ed.PG.prompt === 'sit_chair', null, 'the chair\'s prompt'), 'behind the bedroom\'s chair the use key says it sits him on it');
const walk = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, c = __ed.PG.ground('cottage').chair, map = __ed.PG.inYard.map, R = { walked: false, inside: 0, round: false }; g.input.tap('interact'); const t0 = g.time;
  (function look() { if (m.seating === 'walk') { R.walked = true; if (map.collide({ x: m.x, y: m.y, r: m.r - .6, z: m.z })) R.inside++; if (Math.abs(m.x - c.x) > 9) R.round = true; }
    if ((m.seated && !m.seating && g.time - t0 > .2) || g.time - t0 > 4) { R.seated = !!m.seated && !m.seating; R.facing = m.facing; R.at = [m.x - c.x, m.y - c.y]; return done(R); } requestAnimationFrame(look); })(); }));
check(walk.walked && walk.round && walk.inside === 0 && walk.seated && Math.abs(Math.sin(walk.facing - Math.PI / 2)) < .01, `he walks round its side to its front, never through it, turns and sits facing as it faces (${walk.inside} steps inside, at ${walk.at.map(v => v.toFixed(1)).join(', ')})`);
await tap('interact'); check(await until(() => !__ed.PG.inYard.mover.seated, null, 'up from the chair') && await ev(() => { const m = __ed.PG.inYard.mover, c = __ed.PG.ground('cottage').chair; return m.y > c.y + 8; }), 'the use key gets him up, with a step forward');
// B1: the chair at a table
await station('table'); await put(await ev(() => __ed.PG.ground('cottage').seats[0].home[0] - 16), await ev(() => __ed.PG.ground('cottage').seats[0].home[1]), 0, 0); await until(() => __ed.PG.prompt === 'sit_table', null, 'the table chair\'s prompt from behind it');
const pull = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, S = __ed.PG.ground('cottage').seats[0], home = [S.on.px, S.on.py], R = { seen: [], hands: 0, out: 0 }; g.input.tap('interact'); const t0 = g.time;
  (function look() { const k = String(m.seating); if (k !== R.seen[R.seen.length - 1]) R.seen.push(k); if (m.seating === 'pull') { const s = m.rigState({ frame: true }); if (s.handL > .5 && s.handR > .5) R.hands++; } R.out = Math.max(R.out, Math.hypot(S.on.px - home[0], S.on.py - home[1]));
    if ((m.seated && !m.seating && g.time - t0 > .3) || g.time - t0 > 6) { R.sat = !!m.seated && !m.seating; R.back = Math.hypot(S.on.px - home[0], S.on.py - home[1]); R.facing = m.facing; return done(R); } requestAnimationFrame(look); })(); }));
check(pull.sat && pull.seen.includes('pull') && pull.seen.includes('tuckIn') && pull.hands > 5 && pull.out > 8 && pull.back < .01 && Math.cos(pull.facing) > .99, `behind the chair at the table the use key: he pulls it out by its back (both hands on it ${pull.hands} frames, ${pull.out.toFixed(1)} out), steps in, sits, and it goes back in under him, facing the table (${pull.seen.join(' ')})`);
await page.waitForTimeout(300); const up = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, S = __ed.PG.ground('cottage').seats[0], home = [S.on.px, S.on.py], R = { seen: [] }; g.input.tap('interact'); const t0 = g.time;
  (function look() { const k = String(m.seating); if (k !== R.seen[R.seen.length - 1]) R.seen.push(k); if ((!m.seated && g.time - t0 > .3) || g.time - t0 > 5) { R.free = !m.seated; R.back = Math.hypot(S.on.px - home[0], S.on.py - home[1]); return done(R); } requestAnimationFrame(look); })(); }));
check(up.free && up.seen.join(' ').includes('tuckOut out push') && up.back < .01, `the use key again: the chair out with him, up, and pushed in (${up.seen.join(' ')}, the chair ${up.back.toFixed(1)} from where it stood)`);
await station('table'); await put(await ev(() => __ed.PG.ground('cottage').seats[0].home[0] - 16), await ev(() => __ed.PG.ground('cottage').seats[0].home[1]), 0, 0); await until(() => __ed.PG.prompt === 'sit_table', null, 'the prompt again'); await tap('interact'); await seatedAt(); await page.waitForTimeout(300);
const left = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, S = __ed.PG.ground('cottage').seats[0], home = [S.on.px, S.on.py]; I.tap('interact'); const t0 = g.time; let held = false;
  (function look() { if (m.seating === 'out' && !held) { held = true; I.hold('down', true); } if ((!m.seated && g.time - t0 > .3) || g.time - t0 > 5) { I.hold('down', false); return done({ free: !m.seated, out: Math.hypot(S.on.px - home[0], S.on.py - home[1]) }); } requestAnimationFrame(look); })(); }));
check(left.free && left.out > 8, `with the stick held as he gets up he goes at once, and the chair stays out (${left.out.toFixed(1)} out)`);
await ev(() => __ed.PG.spot('table')); await page.waitForTimeout(200); check(await ev(() => { const S = __ed.PG.ground('cottage').seats[0]; return Math.hypot(S.on.px - S.home[0], S.on.py - S.home[1]) < .01; }), 'the station\'s reset, in the same page, puts the chair in again');
// B2, B3: the chest's drawers, the cupboard and the high shelf: walked up to by the keys, the use key, and what he did, part by part
const kitchen = st => ev(st => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, k = __ed.PG.ground('cottage').k, R = { seen: [], back: 0, low: 99, high: -99 }; g.setView('topdown'); const t0 = g.time; let step = 0, y0 = 0;
  (function look() { const t = g.time - t0, d = m.doing && m.doing.name; if (d && d !== R.seen[R.seen.length - 1]) R.seen.push(d);
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt && __ed.PG.prompt.startsWith('take_')) { I.hold('up', false); R.prompt = __ed.PG.prompt; I.tap('interact'); y0 = m.y; step = 1; } }
    else { R.back = Math.max(R.back, m.y - y0); if (d === 'reach') { const s = m.rigState({ frame: true }), H = __ed.PG.inYard.rig.hand(m.doing.side < 0 ? 'L' : 'R'); R.low = Math.min(R.low, H[2] - m.z); R.high = Math.max(R.high, H[2] - m.z); void s; }
      if (step === 1 && k.hand && !k.job && !d) { R.got = k.hand.what; R.next = __ed.PG.prompt; R.shut = [...k.chest, k.leaf].every(F => F.at < .05); I.tap('interact'); step = 2; }
      else if (step === 2 && !k.hand && !k.job && !d && t > 1) { R.put = true; R.after = k.next; R.shut2 = [...k.chest, k.leaf].every(F => F.at < .05); return done(R); } }
    if (t > 10) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }), st);
await station('drawers'); await ev(() => { __ed.PG.ground('cottage').k.next = 2; }); let K = await kitchen('drawers');
check(K.prompt === 'take_drawer' && K.got === 'candle' && K.seen.join(' ') === 'opPull reach opPull reach opPull' && K.next === 'put_back' && K.shut && K.low < 8, `at the chest the use key: the bottom drawer out by one hand, the other in low (the hand ${K.low.toFixed(1)} up), the candle his, the drawer shut (${K.seen.join(' ')})`);
check(K.put && K.shut2 && K.after === 0, `the use key again: the candle back in its drawer, shut, and the top drawer next (${K.after})`);
await station('drawers'); K = await kitchen('drawers'); check(K.got === 'spoon' && K.high > K.low && K.put, `the top drawer: the spoon, the hand in at its height (${K.low.toFixed(1)} to ${K.high.toFixed(1)} up), put back`);
await station('cupboard'); K = await kitchen('cupboard');
check(K.prompt === 'take_cup' && K.got === 'cup' && K.seen.join(' ') === 'opDraw reach opDraw reach opDraw' && K.back < 1 && K.shut && K.put && K.shut2, `at the cupboard: its leaf pulled open with one hand and no step back (${K.back.toFixed(1)}), the cup off its shelf, the leaf shut; again, put back (${K.seen.join(' ')})`);
await station('shelf'); K = await kitchen('shelf');
check(K.prompt === 'take_jar' && K.got === 'jar' && K.seen.join(' ') === 'reach' && K.high > 22 && K.put, `under the high shelf: up for the jar, the hand ${K.high.toFixed(1)} up, and put back`);
await ev(() => __ed.PG.version('game')); await ev(() => __ed.PG.version('new')); check(await ev(() => { const k = __ed.PG.ground('cottage').k; return !k.job && !k.hand; }), 'through a switch of version and back the kitchen is as it was');
await station('drawers'); await ev(() => { const k = __ed.PG.ground('cottage').k; k.hand = { what: 'spoon', from: 0, side: -1 }; k.chest[0].set(1); }); await ev(() => __ed.PG.spot('chair')); await page.waitForTimeout(200);
check(await ev(() => { const k = __ed.PG.ground('cottage').k; return !k.hand && !k.job; }), 'put at another station, what he had from the kitchen is back in it');
await station('drawers'); await ev(() => { const k = __ed.PG.ground('cottage').k, m = __ed.PG.inYard.mover; k.hand = { what: 'spoon', from: 0, side: -1 }; k.chest[0].set(1); Object.assign(m, { y: m.y - 14 }); }); await until(() => __ed.PG.prompt === 'put_back', null, 'put back into the open drawer');
const seen = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, k = __ed.PG.ground('cottage').k, R = []; g.input.tap('interact'); const t0 = g.time; (function look() { const d = m.doing && m.doing.name; if (d && d !== R[R.length - 1]) R.push(d); if ((g.time - t0 > .4 && !k.job && !d) || g.time - t0 > 5) return done({ R, hand: !!k.hand, at: k.chest[0].at }); requestAnimationFrame(look); })(); }));
check(seen.R[0] === 'reach' && !seen.hand && seen.at < .05, `into a drawer left open, the thing goes straight back in, and it is shut (${seen.R.join(' ')})`);
// B4: the bedroom's windows: walked up to by the keys, the use key, and the curtains parted by both hands, the blind pulled down by one
const windowAt = (st, id) => ev(([st, id]) => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, C = __ed.PG.ground('cottage'); let F = id === 'casement' ? null : C[id], F2 = null; const R = { seen: [], both: 0, one: 0, top: 0 }; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0, d = m.doing && m.doing.name; if (d && d !== R.seen[R.seen.length - 1]) R.seen.push(d);
    if (d === 'opPart' || d === 'opRoll' || d === 'opDraw' || d === 'opPush' || d === 'opLift') { const s = m.rigState({ frame: true }); if (s.handL > .5 && s.handR > .5) R.both++; else if (s.handL > .5 || s.handR > .5) R.one++; const Y = __ed.PG.inYard.rig; R.top = Math.max(R.top, Math.max(Y.hand('L')[2], Y.hand('R')[2]) - m.z); }
    if (step === 0) { I.hold('up', true); const p = __ed.PG.prompt; if (p && (id === 'casement' || id === 'sash' ? [id + '_'] : ['curtains_', 'blind_']).some(w => p.startsWith(w))) { I.hold('up', false); R.prompt = p; I.tap('interact'); step = 1; } }
    else if (step === 1 && !d && t > .4 && (F ? F.at === 1 : (F2 = [C.casL, C.casR].find(f => f.at === 1)))) { if (!F) F = F2; R.open = F.at; R.on = F.on; R.next = __ed.PG.prompt; I.tap('interact'); step = 2; }
    else if (step === 2 && !d && t > .8 && F.at === 0) { R.back = true; return done(R); }
    if (t > 8) { R.timeout = step; R.at = F.at; return done(R); } requestAnimationFrame(look); })(); }), [st, id]);
await station('curtains'); let Wn = await windowAt('curtains', 'curtains');
check(Wn.prompt === 'curtains_open' && Wn.open === 1 && Wn.on && Wn.both > 20 && Wn.next === 'curtains_shut' && Wn.back, `at the curtained window the use key: both hands part them (${Wn.both} frames with both on them), and again they are drawn together (${Wn.seen.join(' ')})`);
await station('blind'); Wn = await windowAt('blind', 'blind');
check(Wn.prompt === 'blind_down' && Wn.open === 1 && Wn.on && Wn.one > 20 && Wn.both === 0 && Wn.top > 22 && Wn.next === 'blind_up' && Wn.back, `at the window with the blind: one hand up to its hem (${Wn.top.toFixed(1)} up) and it comes down; again, a tug and it rolls up (${Wn.seen.join(' ')})`);
// B5: the casement and the sash between them: one hand on a leaf's latch swings it in and shuts it; both hands on the sash's bottom rail lift it
// and pull it down, and let go of half way it stays where it is
await station('window'); Wn = await windowAt('window', 'casement');
check(Wn.prompt === 'casement_open' && Wn.open === 1 && Wn.on && Wn.one > 20 && Wn.both === 0 && Wn.top > 15 && Wn.top < 24 && Wn.next === 'casement_shut' && Wn.back, `at the casement the use key: one hand on its latch (${Wn.top.toFixed(1)} up) swings a leaf in, and again it is shut (${Wn.seen.join(' ')})`);
await ev(() => { const m = __ed.PG.inYard.mover, S = __ed.PG.ground('cottage').sash; Object.assign(m, { x: S.solid.px, y: 1020, vx: 0, vy: 0, facing: -Math.PI / 2 }); });
Wn = await windowAt('window', 'sash');
check(Wn.prompt === 'sash_up' && Wn.open === 1 && Wn.on && Wn.both > 20 && Wn.top > 19 && Wn.next === 'sash_down' && Wn.back, `at the sash the use key: both hands on its bottom rail lift it (${Wn.both} frames with both, up to ${Wn.top.toFixed(1)}), and again it is pulled down (${Wn.seen.join(' ')})`);
// B7: the bed: to its side, sat on its edge, lain down along it on his back; the use key gets him up the same way and off it on that side
await station('bed'); const bd = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, B = __ed.PG.ground('cottage').bed, R = { seen: [], dn: [] }; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0; if (m.seating && m.seating !== R.seen[R.seen.length - 1]) R.seen.push(m.seating); if (step >= 2) R.dn.push(m.rigState().down || 0);
    if (step === 0) { I.hold('up', true); I.hold('right', true); if (__ed.PG.prompt === 'lie_down') { I.hold('up', false); I.hold('right', false); R.prompt = __ed.PG.prompt; I.tap('interact'); step = 1; } }
    else if (step === 1 && m.seated === B && !m.seating && t > 1) { R.down = m.rigState().down; R.z = m.z; R.next = __ed.PG.prompt; R.side = Math.sign(m.x - B.on.x); R.facing = m.facing; I.tap('interact'); step = 2; }
    else if (step === 2 && !m.seated) { R.off = Math.sign(m.x - B.on.x) === -1 && Math.abs(m.x - B.on.x) > 12; return done(R); }
    if (t > 10) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(bd.prompt === 'lie_down' && bd.seen.join(' ').startsWith('walk in lie') && bd.down === 1 && Math.abs(bd.z - 7.5) < .2 && Math.abs(Math.sin(bd.facing) - 1) < .05 && bd.next === 'get_up', `at the bed the use key: to its side, onto its edge and down along it on his back, his feet to its foot (${bd.seen.join(' ')}; down ${bd.down}, ${(bd.z || 0).toFixed(1)} up)`);
check(bd.seen.includes('rise') && bd.dn.some(d => d > .3 && d < .6) && bd.off, `again: he sits up along it and steps off it on his side (${bd.seen.join(' ')})`);
// B8, as the audit found it: shut, the trapdoor is floor: walking across the landing he walks over it
await station('trapdoor'); const tw = await ev(() => new Promise(done => { const g = __ed.game, I = g.input, m = __ed.PG.inYard.mover, F = __ed.PG.ground('cottage').trap, t0 = g.time; let over = false; g.setView('topdown'); I.hold('left', true);
  (function look() { const t = g.time - t0; if (Math.abs(m.x - F.solid.px) < 4 && m.z > 17) over = true; if (t > .9 || m.z < 10) { I.hold('left', false); return done({ over, x: m.x }); } requestAnimationFrame(look); })(); }));
check(tw.over, `shut, the trapdoor is floor: walking across the landing he goes over it (${JSON.stringify(tw)})`);
// B8: the trapdoor in the landing: lifted by both hands, then down the ladder under it feet first, and up again head first onto the landing
await station('trapdoor'); const td = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, C = __ed.PG.ground('cottage'), F = C.trap, R = { seen: [] }; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0, d = m.doing && m.doing.name; if (d && d !== R.seen[R.seen.length - 1]) R.seen.push(d);
    if (step === 0) { I.hold('left', true); if (__ed.PG.prompt === 'lid_open') { I.hold('left', false); R.prompt = __ed.PG.prompt; I.tap('interact'); step = 1; } }
    else if (step === 1 && F.at === 1 && !d) { R.open = !__ed.PG.inYard.map.solids.includes(F.solid); I.hold('left', true); step = 2; }
    else if (step === 2 && m.onLadder && !R.on) R.on = true;
    else if (step === 2 && m.onLadder && m.z < 12 && R.face === undefined) R.face = m.facing;   // (part way down: turned to the ladder)
    else if (step === 2 && R.on && !m.onLadder && m.z < 1) { I.hold('left', false); R.down = m.z; step = 3; R.t3 = t; }
    else if (step === 3 && t > R.t3 + .4) { I.hold('right', true); step = 4; }
    else if (step === 4 && m.z > 17 && !m.onLadder) { I.hold('right', false); R.up = m.z; step = 5; R.t5 = t; }
    else if (step === 5 && t > R.t5 + .3 && __ed.PG.prompt === 'lid_shut') { I.tap('interact'); step = 6; }
    else if (step === 6 && F.at === 0 && !m.doing) { R.shut = m.z > 17; return done(R); }
    if (t > 12) { I.hold('left', false); I.hold('right', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(td.prompt === 'lid_open' && td.seen.includes('opLift') && td.open && td.on && Math.abs(Math.cos(td.face) - 1) < .3 && td.down < 1 && td.up > 17 && td.shut, `at the trapdoor the use key: both hands lift it, the way down open; walking at it he turns round onto the ladder and goes down, up again onto the landing, and shuts it from there (${JSON.stringify(td)})`);
// C3: the broom in the hall: taken by the use key, he sweeps as he walks, slowly; again, it goes back against the wall
await station('sweep'); const sw = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, C = __ed.PG.ground('cottage'), R = {}; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('left', true); if (__ed.PG.prompt === 'take_broom') { I.hold('left', false); R.prompt = __ed.PG.prompt; I.tap('interact'); step = 1; R.t1 = t; } }
    else if (step === 1 && t > R.t1 + .3) { R.sweep = !!m.does('sweep'); I.hold('right', true); step = 2; R.t2 = t; }
    else if (step === 2 && t > R.t2 + 1.2) { R.v = Math.hypot(m.vx, m.vy); R.walk = m.run; R.still = !!m.does('sweep'); I.hold('right', false); R.next = __ed.PG.prompt; I.tap('interact'); step = 3; R.t3 = t; }
    else if (step === 3 && t > R.t3 + .3) { R.back = !m.does('sweep') && !__ed.PG.ground('cottage').broomOut; return done(R); }
    if (t > 8) { I.hold('left', false); I.hold('right', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(sw.prompt === 'take_broom' && sw.sweep && sw.still && sw.v > 5 && sw.v < sw.walk * .6 && sw.next === 'put_broom' && sw.back, `at the broom the use key: he takes it and sweeps as he walks, slowly (${(sw.v || 0).toFixed(1)} of his run's ${sw.walk}); again, it goes back (${JSON.stringify(sw)})`);
// and as the review found them: sweeping, the sword key cuts nothing; out of the cottage the use key is still the broom's and puts it back
await station('sweep'); const sw2 = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, R = {}; const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('left', true); if (__ed.PG.prompt === 'take_broom') { I.hold('left', false); I.tap('interact'); step = 1; R.t1 = t; } }
    else if (step === 1 && t > R.t1 + .3) { I.tap('attack'); step = 2; R.t2 = t; R.cut = false; }
    else if (step === 2 && t <= R.t2 + .4) { if (__ed.PG.inYard.blade.state) R.cut = true; }
    else if (step === 2) { R.still = !!m.does('sweep'); Object.assign(m, { x: 17 * 16 + 8, y: 57 * 16 + 8 }); step = 3; R.t3 = t; }
    else if (step === 3 && t > R.t3 + .4) { R.prompt = __ed.PG.prompt; I.tap('interact'); step = 4; R.t4 = t; }
    else if (step === 4 && t > R.t4 + .3) { R.back = !__ed.PG.ground('cottage').broomOut && !m.does('sweep'); return done(R); }
    if (t > 8) { I.hold('left', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(!sw2.cut && sw2.still && sw2.prompt === 'put_broom' && sw2.back, `sweeping, the sword key cuts nothing (${sw2.cut ? 'a cut' : 'no cut'}); out in the back lane the use key puts the broom back (${sw2.prompt})`);
// and as the audit found it: with the bow ready, both hands on the broom, the bow is away and the attack key draws nothing
await station('sweep'); await ev(() => __ed.PG.ready('bow')); const sw3 = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, R = { aimed: false, out: 0 }; const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0, Y = __ed.PG.inYard;
    if (step === 0) { I.hold('left', true); if (__ed.PG.prompt === 'take_broom') { I.hold('left', false); I.tap('interact'); step = 1; R.t1 = t; R.n0 = Y.arrows.length; } }
    else if (step === 1 && t > R.t1 + .5) { I.hold('attack', true); step = 2; R.t2 = t; }
    else if (step === 2 && t <= R.t2 + .9) { if (m.aiming) R.aimed = true; R.out = Math.max(R.out, Y.bow.out); }
    else if (step === 2) { I.hold('attack', false); step = 3; R.t3 = t; }
    else if (step === 3 && t > R.t3 + .4) { R.still = !!m.does('sweep'); R.shot = Y.arrows.length - R.n0; I.tap('interact'); return done(R); }
    if (t > 8) { I.hold('left', false); I.hold('attack', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
await ev(() => __ed.PG.ready('sword'));
check(!sw3.timeout && !sw3.aimed && !sw3.shot && sw3.out < .2 && sw3.still, `with the bow ready, sweeping: the bow is away and the attack key draws nothing (${JSON.stringify(sw3)})`);
// and as Codex found it: with the sword ready, both hands on the broom, the block key guards nothing (the sword is sheathed)
await station('sweep'); const sw4 = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, R = { guarded: false }; const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('left', true); if (__ed.PG.prompt === 'take_broom') { I.hold('left', false); I.tap('interact'); step = 1; R.t1 = t; } }
    else if (step === 1 && t > R.t1 + .5) { I.hold('pull', true); step = 2; R.t2 = t; }
    else if (step === 2 && t <= R.t2 + .6) { if (m.guarding) R.guarded = true; }
    else if (step === 2) { I.hold('pull', false); R.still = !!m.does('sweep'); I.tap('interact'); return done(R); }
    if (t > 8) { I.hold('left', false); I.hold('pull', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(!sw4.timeout && !sw4.guarded && sw4.still, `with the sword ready, sweeping: the block key guards nothing, and he sweeps on (${JSON.stringify(sw4)})`);
// C4: the pump in the garden: the use key held, a stroke of its handle after another, his hand on its end going down and up, and water runs
await station('pump'); const pm = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, F = __ed.PG.ground('cottage').pump, R = { lo: 99, hi: -99, strokes: 0 }; g.setView('topdown'); const t0 = g.time; let step = 0, last = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('right', true); if (__ed.PG.prompt === 'pump') { I.hold('right', false); R.prompt = __ed.PG.prompt; I.hold('interact', true); step = 1; } }
    else if (step === 1) { const s = m.rigState({ frame: true }), Y = __ed.PG.inYard.rig; if (m.doing && m.doing.name === 'opCrank' && (s.handL > .5 || s.handR > .5)) { const h = Y.hand(s.handL > .5 ? 'L' : 'R')[2] - m.z; R.lo = Math.min(R.lo, h); R.hi = Math.max(R.hi, h); } const k = Math.round(F.at * 4); if (k !== last) { R.strokes++; last = k; } if (t > 5.4) { I.hold('interact', false); R.at = F.at; return done(R); } }
    if (t > 8) { I.hold('right', false); I.hold('interact', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(pm.prompt === 'pump' && pm.strokes >= 5 && pm.hi - pm.lo > 5, `at the pump the use key held: stroke after stroke (${pm.strokes}), his hand on the handle's end going down and up (${pm.lo.toFixed(1)} to ${pm.hi.toFixed(1)} up)`);
// and as the audit found it: the pump is out of the house, so its water shows in every view, not only where the house shows (the view turned round)
await station('pump'); const pw = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, v0 = g.baseView.id, y0 = g.yaw || 0, R = { wet: 0 }; const t0 = g.time; let step = 0;
  const P = g.r.ctx, f = P.fillRect; P.fillRect = function (...a) { if (step === 2 && (this.fillStyle === '#7ac0ec' || this.fillStyle === '#5aa0d8')) R.wet++; return f.apply(this, a); };
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('right', true); if (__ed.PG.prompt === 'pump') { I.hold('right', false); I.hold('interact', true); step = 1; } }
    else if (step === 1 && m.operating) { g.setView('iso'); g.rotateView(180 - (g.yaw || 0)); step = 2; R.t2 = t; }
    else if (step === 2 && t > R.t2 + .8) { R.on = m.operating === __ed.PG.ground('cottage').pump; step = 3; }
    if (step === 3 || t > 6) { delete P.fillRect; I.hold('right', false); I.hold('interact', false); g.setView(v0); g.rotateView(y0 - (g.yaw || 0)); if (step !== 3) R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(!pw.timeout && pw.on && pw.wet > 0, `pumping with the view turned round (iso, 180): its water still runs from the spout (${JSON.stringify(pw)})`);
// E3: the door between the hall and the bedroom: a crack, the rest of its way, shut behind him; crouched at it shut, an ear to it
await station('sneak'); const sk = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, F = __ed.PG.ground('cottage').inner, R = { seen: [] }; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0, p = __ed.PG.prompt; if (p && p !== R.seen[R.seen.length - 1]) R.seen.push(p);
    if (step === 0) { I.hold('left', true); if (p === 'door_crack') { I.hold('left', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && !m.doing && Math.abs(F.at - .14) < .01 && t > 1) { R.crack = F.at; I.tap('interact'); step = 2; }
    else if (step === 2 && !m.doing && F.at > .95 && t > 2) { step = 25; }
    else if (step === 25) { if (p === 'pull_shut' || p === 'push_shut') { I.hold('left', false); I.tap('interact'); step = 3; } else I.hold('left', true); }
    else if (step === 3 && !m.doing && F.at < .02 && t > 3) { R.shut = true; R.side = Math.sign(m.x - F.solid.px); I.hold('crouch', true); step = 4; R.t4 = t; }
    else if (step === 4 && t > R.t4 + .3) { if (p === 'listen') { I.hold('right', false); I.tap('interact'); step = 5; R.t5 = t; } else I.hold('right', true); }   // (crouched, up to the door's face)
    else if (step === 5 && t > R.t5 + .8) { R.listen = !!m.does('listen'); I.hold('crouch', false); return done(R); }
    if (t > 14) { I.hold('left', false); I.hold('right', false); I.hold('crouch', false); R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(Math.abs(sk.crack - .14) < .01 && sk.shut && sk.side < 0 && sk.listen && sk.seen.includes('listen'), `at the inner door the use key: a crack, then the rest of its way, then shut behind him from the hall; crouched at it shut, an ear to it (${sk.seen.join(' ')})`);
await station('curtains'); await ev(() => { const m = __ed.PG.inYard.mover, C = __ed.PG.ground('cottage').curtains; C.set(0); Object.assign(m, { x: C.solid.px - 9, y: C.solid.py + 17, vx: 0, vy: 0, facing: -Math.PI / 2 }); }); await until(() => __ed.PG.prompt === 'curtains_open', null, 'the curtains from off their middle');
await tap('interact'); check(await until(() => __ed.PG.ground('cottage').curtains.at === 1, null, 'parted from off their middle') && await ev(() => { const m = __ed.PG.inYard.mover, C = __ed.PG.ground('cottage').curtains; return Math.abs(m.x - C.solid.px) < 3; }), 'from off their middle the use key steps him before it, and he parts them');
await station('curtains'); await ev(() => { const m = __ed.PG.inYard.mover, j = __ed.PG.ground('cottage').gear.jug; j.heldBy = m; m.holding = j; m.lifting = false; m.y -= 14; }); await page.waitForTimeout(400);
check(await ev(() => __ed.PG.prompt) !== 'curtains_open', 'with the jug in his hand the curtains are not offered: they want both hands');
await ev(() => { const m = __ed.PG.inYard.mover, j = m.holding; if (j) { j.heldBy = null; m.holding = null; } });
// B6: the candle on the kitchen table and the hearth: walked up to by the keys, the use key lights each by a hand to it, and again puts it out
const lightAt = (id, dir) => ev(([id, dir]) => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, F = __ed.PG.ground('cottage')[id], R = { seen: [], hand: [99, -99] }; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0, d = m.doing && m.doing.name; if (d && d !== R.seen[R.seen.length - 1]) R.seen.push(d);
    if (d === 'opPress') { const s = m.rigState({ frame: true }), Y = __ed.PG.inYard.rig; if (s.handL > .5 || s.handR > .5) { const z = (s.handL > .5 ? Y.hand('L') : Y.hand('R'))[2] - m.z; R.hand = [Math.min(R.hand[0], z), Math.max(R.hand[1], z)]; } }
    if (step === 0) { I.hold(dir, true); const p = __ed.PG.prompt; if (p && p.startsWith('light_')) { I.hold(dir, false); R.prompt = p; I.tap('interact'); step = 1; } }
    else if (step === 1 && !d && !m.operating && t > .5 && F.on && (R.w = (R.w || 0) + 1) > 10) { R.lit = true; R.next = __ed.PG.prompt; I.tap('interact'); step = 2; }
    else if (step === 2 && !d && t > 1 && !F.on) { R.out = true; return done(R); }
    if (t > 8) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }), [id, dir]);
await station('candle'); let Lt = await lightAt('candle', 'up');
check(Lt.prompt === 'light_candle' && Lt.lit && Lt.next === 'out_candle' && Lt.out && Lt.hand[1] > 22, `at the table the use key: a hand up to the candle's wick (${Lt.hand[1].toFixed(1)} up) and it is lit; again, put out (${Lt.seen.join(' ')})`);
await station('hearth'); Lt = await lightAt('hearth', 'up');
check(Lt.prompt === 'light_fire' && Lt.lit && Lt.next === 'out_fire' && Lt.out && Lt.hand[0] < 7, `at the hearth: down to the logs (the hand ${Lt.hand[0].toFixed(1)} up) and the fire is lit; again, put out`);
// C1: at the counter, walked up to by the keys: the use key, and he works standing, square to it, his hands on its top; the dough kneaded
await station('counter');
const ctr = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, R = { work: 0, crouch: 0, hand: [] }; g.setView('topdown'); const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0; if (step === 0) { I.hold('down', true); if (__ed.PG.prompt === 'work.knead') { I.hold('down', false); I.tap('interact'); step = 1; } }
    else { if (m.working) { R.work++; if (m.crouch) R.crouch++; const Y = __ed.PG.inYard.rig; R.hand.push(Math.max(Y.hand('L')[2], Y.hand('R')[2]) - m.z); R.facing = m.facing; } if (t > .6 && !m.working && __ed.PG.ground('cottage').dough === 1) { R.done = true; return done(R); } }
    if (t > 6) return done(R); requestAnimationFrame(look); })(); }));
check(ctr.done && ctr.work > 100 && ctr.crouch === 0 && Math.abs(Math.sin(ctr.facing) - 1) < .02 && Math.abs(ctr.hand[ctr.hand.length >> 1] - 14) < 3, `at the counter the use key: he stands square to it (${(ctr.facing || 0).toFixed(2)}), his hands on its top (${(ctr.hand[ctr.hand.length >> 1] || 0).toFixed(1)} up), and kneads the dough`);
// C2: leaning, on the sideboard's top by his forearms and against the post by a shoulder, until he moves
await station('lean'); await put(await ev(() => __ed.PG.ground('cottage').sideboard.x), await ev(() => __ed.PG.ground('cottage').sideboard.y - 16), 0, Math.PI / 2); await until(() => __ed.PG.prompt === 'lean_top', null, 'the sideboard\'s prompt'); await tap('interact');
check(await until(() => { const m = __ed.PG.inYard.mover; return m.leaning === __ed.PG.ground('cottage').sideboard && m.rigState({ frame: true }).leanTop > 0; }, null, 'leaning on the sideboard') && await ev(() => { const Y = __ed.PG.inYard, s = Y.mover.rigState({ frame: true }); return Math.abs(Y.rig.J.elbowL[2] * (Y.rig.o.size || 1) - s.leanTop) < 3; }), 'at the sideboard the use key: his forearms on its top, the elbows at its height');
await page.waitForTimeout(1500); check(await ev(() => !!__ed.PG.inYard.mover.leaning) && await ev(() => __ed.PG.prompt) === 'stop_lean', 'and so he stays until he moves, the use key standing him up');
await tap('interact'); check(await until(() => !__ed.PG.inYard.mover.leaning, null, 'up from the sideboard'), 'the use key: he stands up');
await put(await ev(() => __ed.PG.ground('cottage').post.x - 13), await ev(() => __ed.PG.ground('cottage').post.y), 0, 0); await until(() => __ed.PG.prompt === 'lean_wall', null, 'the post\'s prompt'); await tap('interact');
check(await until(() => { const m = __ed.PG.inYard.mover; return m.leaning === __ed.PG.ground('cottage').post && Math.abs(Math.sin(m.facing)) > .97 && !!m.rigState({ frame: true }).leanWall; }, null, 'against the post'), 'at the post: a shoulder against it, his side to it');
await hold('KeyA', 300); check(await ev(() => !__ed.PG.inYard.mover.leaning), 'the stick: he moves off it');
// D1: the greetings, on the wheel of gestures: the wave, a nod, a beckon and a bow, each the engine's table played on his body
await ev(() => __ed.PG.spot('gestures')); await page.waitForTimeout(400);
const greet = await ev(() => { const P = __ed.PG, m = P.inYard.mover, out = {}; for (const n of ['wave', 'nod', 'beckon', 'bow']) { P.gesture(n); __ed.game.advance(1 / 60); out[n] = !!m.does(n) && P.inYard.gesture === n; for (let i = 0; i < 150; i++) __ed.game.advance(1 / 60); } return out; });
check(Object.values(greet).every(Boolean), `on the wheel of gestures the greetings: a wave, a nod, a beckon and a bow, each played on his body (${Object.entries(greet).map(([k, v]) => k + ' ' + v).join(', ')})`);
// D2: a knock at the front door from the garden: three raps of his fist and a step back; then the use key opens it
await station('knock'); await ev(() => __ed.PG.ground('cottage').door.set(0));
const kn = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, D = __ed.PG.ground('cottage').door, R = { beats: [], said: null }; g.setView('topdown'); const t0 = g.time; let step = 0, y0 = 0;
  (function look() { const t = g.time - t0, a = m.action && m.action.name === 'rap' ? m.action.beat : null; if (a && a !== R.beats[R.beats.length - 1]) R.beats.push(a); if (__ed.PG.said && !R.said) R.said = __ed.PG.said;
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt === 'knock') { I.hold('up', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && R.beats.includes('rap1') && !y0) y0 = m.y;
    else if (step === 1 && R.beats.includes('back') && !m.action && t > .8) { R.back = m.y - y0; R.door = D.at; step = 3; }
    else if (step === 3) { I.hold('up', true); const p = __ed.PG.prompt; if (p) { I.hold('up', false); R.next = p; I.tap('interact'); step = 2; } }
    else if (step === 2 && t > 1.2 && (D.at > .5 || t > 5)) { R.open = D.at; return done(R); }
    if (t > 7) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(kn.beats.join() === 'reach,rap1,rap2,rap3,back' && kn.back > 3 && kn.door < .05 && kn.next !== 'knock' && kn.open > .5, `at the shut front door from the garden the use key: three raps and a step back (${(kn.back || 0).toFixed(1)}), the door still shut; a step to it again, and the key opens it (${kn.beats.join(' ')})`);
// E1: the heavy sack in the garden: hold of it by the use key, dragged as he walks backward, and let go
await station('drag');
const dr = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, H = __ed.PG.ground('cottage').heavy, R = { top: 0 }; g.setView('topdown'); const t0 = g.time; let step = 0, y0 = 0, s0 = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt === 'drag') { I.hold('up', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && m.dragging === H) { y0 = m.y; s0 = H.y; I.hold('down', true); step = 2; R.pull = !!m.rigState({ frame: true }).pull; }
    else if (step === 2) { if (t > (R.t2 || (R.t2 = t + .3))) R.top = Math.max(R.top, Math.hypot(m.vx, m.vy)); R.most = 26 * (m._su || 1) + 1; if (t > 2.2) { I.hold('down', false); R.moved = m.y - y0; R.sack = H.y - s0; R.gap = Math.hypot(H.x - m.x, H.y - m.y); I.tap('interact'); step = 3; } }
    else if (step === 3 && t > 2.5) { R.free = !m.dragging && !H.draggedBy; return done(R); }
    if (t > 6) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(dr.pull && dr.moved > 15 && Math.abs(dr.sack - dr.moved) < 2 && dr.top < dr.most && dr.free, `at the heavy sack the use key: both hands low on it, and with the stick away he drags it ${(dr.moved || 0).toFixed(0)} back, slowly (${(dr.top || 0).toFixed(1)} a second, his size's 26); again, he lets go`);
// and as the review found them: while he drags the sack the button is its alone, the sword stays at his hip, and out past the cottage it still lets go;
// the jug and the light sack are drawn
await station('drag'); const dr2 = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, H = __ed.PG.ground('cottage').heavy, R = {}; const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt === 'drag') { I.hold('up', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && m.dragging === H) { I.tap('attack'); step = 2; R.t1 = t; R.cut = false; }
    else if (step === 2 && t <= R.t1 + .4) { if (__ed.PG.inYard.blade.state) R.cut = true; }
    else if (step === 2 && t > R.t1 + .4) { R.held = !!m.dragging; Object.assign(m, { x: 43 * 16 + 30, vx: 0, vy: 0 }); Object.assign(H, { x: m.x, y: m.y - 13 }); step = 3; R.t2 = t; }
    else if (step === 3 && t > R.t2 + .3) { R.prompt = __ed.PG.prompt; I.tap('interact'); step = 4; R.t3 = t; }
    else if (step === 4 && t > R.t3 + .3) { R.free = !m.dragging; return done(R); }
    if (t > 6) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(!dr2.cut && dr2.held && dr2.prompt === 'let_go' && dr2.free, `dragging, the sword key cuts nothing and he holds on (${dr2.cut ? 'a cut' : 'no cut'}); out past the cottage the use key still says let go (${dr2.prompt}) and lets go`);
await station('hands'); const gearDrawn = await ev(() => { const g = __ed.game, r = g.r, P = r.shape; let n = 0; r.shape = function (id) { if (id === 'pgJug' || id === 'sack') n++; return P.apply(this, arguments); }; try { g.advance(1 / 60, { draw: true }); } finally { r.shape = P; } return n; });
check(gearDrawn >= 2, `the hall's jug and light sack are drawn (${gearDrawn} drawn)`);
// E2: hiding in the bedroom's wardrobe: its door opened, in, and it shuts on him; no eye sees him; out again the same way
await station('hide');
const hd = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, Wd = __ed.PG.ground('cottage').ward, map = __ed.PG.inYard.map, eye = { x: m.x, y: m.y + 40, z: 0 }, R = { drawnShut: 0, drawnOpen: 0, hidOpen: 0 }; g.setView('topdown'); const t0 = g.time; let step = 0;
  const Y = __ed.PG.inYard.rig, D = Y.draw; let n = 0; Y.draw = function () { n++; return D.apply(this, arguments); }; const end = v => { Y.draw = D; done(v); };
  R.seen0 = map.sight(eye, m);
  (function look() { const t = g.time - t0, drawn = n > 0; n = 0;
    if (m.seated === Wd.seat && Wd.leaf.at > .3) { if (drawn) R.drawnOpen++; if (m.hidden) R.hidOpen++; } else if (m.hidden && Wd.leaf.at < .05 && drawn) R.drawnShut++;
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt === 'hide') { I.hold('up', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && m.hidden && Wd.leaf.at < .05 && !Wd.job) { R.hidden = true; R.unseen = !map.sight(eye, m); R.prompt = __ed.PG.prompt; I.tap('interact'); step = 2; }
    else if (step === 2 && !m.seated && Wd.leaf.at < .05 && !Wd.job && t > 1) { R.out = !m.hidden && map.sight(eye, m); return end(R); }
    if (t > 9) { R.timeout = step; R.leaf = Wd.leaf.at; R.job = Wd.job && Wd.job.phase; R.seated = !!m.seated; return end(R); } requestAnimationFrame(look); })(); }));
check(hd.seen0 && hd.hidden && hd.unseen && hd.prompt === 'come_out' && hd.out, `at the wardrobe the use key: its door open, in, and shut on him, unseen; again, out and seen (${JSON.stringify(hd)})`);
check(hd.drawnShut === 0 && hd.drawnOpen > 5 && hd.hidOpen === 0, `shut in it he is not drawn (${hd.drawnShut} frames drawn); in it with its door open he is drawn and seen (${hd.drawnOpen} frames drawn, ${hd.hidOpen} hidden)`);
// and as the review found them: a jump and the roll button in it do nothing (the use key gets him out); the stick away on his way in stops him there
await station('hide'); const hd2 = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, Wd = __ed.PG.ground('cottage').ward, R = {}; const t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt === 'hide') { I.hold('up', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && m.hidden && Wd.leaf.at < .05 && !Wd.job) { I.tap('jump'); step = 2; R.t2 = t; }
    else if (step === 2 && t > R.t2 + .4) { R.jumpIn = m.seated === Wd.seat && m.hidden; I.tap('dodge'); step = 3; R.t3 = t; }
    else if (step === 3 && t > R.t3 + .4) { R.rollIn = m.seated === Wd.seat && m.hidden; I.tap('interact'); step = 4; }
    else if (step === 4 && !m.seated && Wd.leaf.at < .05 && !Wd.job) { step = 5; R.t5 = t; I.hold('up', true); }
    else if (step === 5 && Wd.job && Wd.job.phase === 'go') { I.hold('up', false); I.hold('down', true); step = 6; R.t6 = t; }
    else if (step === 6 && t > R.t6 + .8) { I.hold('down', false); R.walkedOff = !m.seated && !Wd.job; return done(R); }
    if (step === 5 && __ed.PG.prompt === 'hide' && !Wd.job) I.tap('interact');
    if (t > 12) { R.timeout = step; return done(R); } requestAnimationFrame(look); })(); }));
check(hd2.jumpIn && hd2.rollIn && hd2.walkedOff, `in the wardrobe a jump (${hd2.jumpIn ? 'still in' : 'out'}) and the roll button (${hd2.rollIn ? 'still in' : 'out'}) leave him in it; on his way in the stick away stops him (${hd2.walkedOff ? 'stopped' : 'went in'}${hd2.timeout ? ', timeout ' + hd2.timeout : ''})`);
await station('hide'); const wj = await ev(() => new Promise(done => { const g = __ed.game, I = g.input, Wd = __ed.PG.ground('cottage').ward, t0 = g.time; let step = 0;
  (function look() { const t = g.time - t0;
    if (step === 0) { I.hold('up', true); if (__ed.PG.prompt === 'hide') { I.hold('up', false); I.tap('interact'); step = 1; } }
    else if (step === 1 && Wd.job) { __ed.PG.spot('chair'); step = 2; }
    else if (step === 2) { const m = __ed.PG.inYard.mover; return done({ job: Wd.job, seated: !!m.seated, x: m.x }); }
    if (t > 6) { I.hold('up', false); return done({ timeout: step }); } requestAnimationFrame(look); })(); }));
check(!wj.job && !wj.seated && !wj.timeout, `put at another station while the wardrobe walks him in, its job ends with the old body (${JSON.stringify(wj)})`);
// A4: the stairs, walked up and down
await station('stairs');
const climb = await ev(() => new Promise(done => { const g = __ed.game, m = __ed.PG.inYard.mover, I = g.input, R = { air: 0, top: 0, low: 99, bal: 0, teeter: 0 }; g.setView('topdown'); const t0 = g.time; I.hold('up', true);
  (function look() { const t = g.time - t0; if (!m.onGround) R.air++; if (m.balancing) R.bal++; if (m.teetering && m.z > 17) R.teeter++; R.top = Math.max(R.top, m.z); if (t > 2.4 && I.down('up')) { I.hold('up', false); I.hold('down', true); } if (t > 2.4) R.low = Math.min(R.low, m.z);
    if (t > 4.8) { I.hold('down', false); R.end = m.z; R.stairs = !!m.stairs; return done(R); } requestAnimationFrame(look); })(); }));
check(climb.stairs && climb.top === 18 && climb.end === 0 && climb.air === 0, `up the flight to the landing (${climb.top} high) by the keys and down again, his feet never off the ground (${climb.air} steps in the air)`);
check(climb.bal === 0 && climb.teeter === 0, `no arms held out on the flight, as on a beam (${climb.bal} frames), and no wobble at the top, where the landing meets the last step (${climb.teeter})`);
const asGame = await ev(() => { const P = __ed.PG, m = P.inYard.mover, map = P.inYard.map, G = P.ground('cottage'); Object.assign(m, { x: G.stairs[0], y: G.stairs[1] - 15.5, z: 12, vx: 0, vy: 0 }); __ed.game.advance(1 / 60); P.version('game'); const H = __ed.ED.hero, inside = map.heightAt(H.x, H.y) > H.z + .5; P.version('new'); return { inside, at: [H.x, H.y, H.z] }; });
check(!asGame.inside, `from halfway up the flight the game's hero is put beside it, not in it (at ${asGame.at.map(v => v.toFixed(0)).join(', ')})`);
// a press is never lost: he runs at each station's thing from four sides and the use key is pressed on the very step its prompt comes up, further off than his hands reach. He goes to it and does it
await ev(() => { __ed.PG.version('new'); __ed.game.setView('topdown'); }); const lost = [], took = {}, SMALL = ['meal', 'chair', 'bed', 'hands', 'kneel', 'lean', 'cart', 'seat'];
for (const [size, list] of [[0, ['meal', 'table', 'chair', 'bed', 'drawers', 'cupboard', 'shelf', 'candle', 'hearth', 'counter', 'lean', 'curtains', 'blind', 'window', 'hide', 'sneak', 'sweep', 'trapdoor', 'knock', 'pump', 'drag', 'hands', 'kneel', 'setdown', 'seat', 'cart', 'horse', 'boat', 'carry']], [3, SMALL], [1, SMALL.filter(st => st !== 'cart')]]) for (const st of list) {   // (at his size, at twice it and at half; half his size the cart's seat is over his head, and it says so)
  const R = await ev(([st, size]) => { const g = __ed.game, PG = __ed.PG, I = g.input, M = () => PG.inYard.mover, S = PG.spots[st], tx = S[0] + Math.cos(S[3]) * 26, ty = S[1] + Math.sin(S[3]) * 26, out = [], run = n => { for (let i = 0; i < n; i++) g.advance(1 / 60, { draw: false }); }, off = () => ['up', 'down', 'left', 'right', 'sprint'].forEach(k => I.hold(k, false)); PG.startAs('size', size);
    const go = (x, y) => { const q = g.view.groundDirToScreen(x, y), a = Math.round(Math.atan2(q[1], q[0]) / (Math.PI / 4)) * Math.PI / 4, X = Math.round(Math.cos(a)), Y = Math.round(Math.sin(a)); I.hold('right', X > 0); I.hold('left', X < 0); I.hold('down', Y > 0); I.hold('up', Y < 0); };
    const doing = m => [!!m.seated && m.seating !== 'walk', !!m.seated && m.seating !== 'walk' && m.seating, !!m.operating, m.doing && m.doing.name, m.action && m.action.name, !!m.working, !!m.leaning, !!m.kneeling, !!m.dragging, !!m.holding].join();
    for (let k = 0; k < 4; k++) { off(); PG.spot(st); run(4); const m = M(), a = k * Math.PI / 2, x = tx + Math.cos(a) * 58, y = ty + Math.sin(a) * 58;
      for (let i = 0; i < 40 && Math.hypot(x - m.x, y - m.y) > 6; i++) { go(x - m.x, y - m.y); run(2); } off(); run(20); if (M() !== m || m.seated || m.action || m.hanging || m.swimming) continue;   // (out from it, as far as the walls let him)
      I.hold('sprint', true); for (let i = 0; i < 120 && !PG.prompt && Math.hypot(tx - m.x, ty - m.y) > 3; i++) { go(tx - m.x, ty - m.y); run(1); }
      const id = PG.prompt, was = doing(m), from = [m.x, m.y].map(Math.round).join('/'); if (!id) { off(); continue; } I.tap('interact'); run(1); off(); let ok = false; for (let i = 0; i < 200 && !ok; i++) { run(1); ok = doing(m) !== was || (PG.prompt !== id && !m.seated); } out.push([id, ok, from]); }
    off(); PG.startAs('size', 0); PG.spot(st); run(2); return out; }, [st, size]);
  for (const [id, ok, from] of R) { took[id] = (took[id] || 0) + 1; if (!ok) lost.push(`${id} from ${from} (${st}${size ? size === 3 ? ', twice his size' : ', half his size' : ''})`); }
}
check(Object.keys(took).length >= 24 && !lost.length, `the use key pressed on the prompt's first step, at a run, is never lost: ${Object.values(took).reduce((a, b) => a + b, 0)} presses on ${Object.keys(took).length} prompts${lost.length ? '; LOST: ' + lost.join(', ') : ''}`);
// and his way to a thing is a careful one: not off a top to what lies at its foot; into the wardrobe from its side; and over with, put back at a station or as another hero
const way = await ev(() => { const g = __ed.game, PG = __ed.PG, I = g.input, M = () => PG.inYard.mover, map = PG.inYard.map, run = n => { for (let i = 0; i < n; i++) g.advance(1 / 60, { draw: false }); }, tap = () => { I.tap('interact'); run(1); }, at = (x, y, f, z = 0) => Object.assign(M(), { x, y, z, vx: 0, vy: 0, vz: 0, facing: f }), R = {};
  PG.spot('glide'); run(4); { const m = M(), z = m.z, S = [m.x, m.y]; let e = null; for (let k = 0; k < 16 && !e; k++) { const c = Math.cos(k * Math.PI / 8), n = Math.sin(k * Math.PI / 8); for (let d = 2; d < 90; d += 2) { const h = map.groundAt(S[0] + c * d, S[1] + n * d, 0, z); if (z - h > 20) { e = [c, n, d, h]; break; } if (Math.abs(z - h) > 3) break; } }
    const [c, n, d, h] = e, P = PG.inYard.pots.find(p => !(p.gone > 0) && !p.heldBy), was = [P.x, P.y, P.z]; Object.assign(P, { x: S[0] + c * (d + 4), y: S[1] + n * (d + 4), z: h, vx: 0, vy: 0, vz: 0 }); at(S[0] + c * (d - 5), S[1] + n * (d - 5), Math.atan2(n, c), z); run(3); R.asked = PG.prompt; tap(); run(90); R.top = [z, M().z, !!M().holding]; Object.assign(P, { x: was[0], y: was[1], z: was[2] }); }
  R.ward = [[389, 998, Math.PI], [355, 998, 0]].map(([x, y, f]) => { PG.spot('hide'); run(4); at(x, y, f); run(10); const id = PG.prompt; tap(); run(280); return [id, !!M().hidden]; }); PG.spot('hide'); run(4);
  const ask = () => { PG.spot('horse'); run(4); const [x, y] = PG.spots.horse; at(x, y + 44, -Math.PI / 2); I.hold('sprint', true); I.hold('up', true); for (let i = 0; i < 90 && !PG.prompt; i++) run(1); const id = PG.prompt; tap(); I.hold('up', false); I.hold('sprint', false); run(2); return id; };
  R.ids = [ask()]; PG.spot('horse'); run(70); R.back = !!M().seated; R.ids.push(ask()); PG.hero('codex'); run(70); R.codex = !!M().seated; PG.hero('wanderer'); run(4); PG.spot('horse'); run(4); return R; });
check(way.asked === 'pick_up' && way.top[1] === way.top[0], `a pot at the foot of a top, asked for from its edge: he does not walk off it (${way.asked}; ${way.top[0]} up, then ${way.top[1]})`);
check(way.ward.every(([id, hid]) => id === 'hide' && hid), `the wardrobe asked for from either side of it: round to its front and in (${way.ward.map(w => w.join(' ')).join(', ')})`);
check(way.ids.every(id => id === 'horse') && !way.back && !way.codex, `on his way to the horse, put back at the station or made another hero, he is on his way to it no more (${way.ids.join(', ')})`);
}
// ---- 8. on a phone ----
if (await part('8')) {
console.log('\n8. on a phone');
await fresh({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
await open('playground');
await page.touchscreen.tap(422, 200); await page.waitForTimeout(300);
const buttons = () => ev(() => [...document.querySelectorAll('.ed-touch [data-act]')].filter(b => b.offsetParent).map(b => b.dataset.act));
let b = await buttons();
check(['jump', 'attack', 'dodge', 'crouch', 'interact', 'pull', 'lock', 'sprint', 'pgReady', 'pause', 'pgHero', 'pgVersion', 'camView', 'pgSlow', 'pgStep', 'pgViews', 'pgAct', 'pgBones'].every(a => b.includes(a)) && !b.includes('twirl'), `the new version's buttons and the bar, the tools to judge by on it: SLOW, STOP, 4 VIEWS, ACT and BONES (${b.join(' ')})`);
const tapAct = async a => { const r = await ev(a => { const q = document.querySelector('.ed-touch [data-act="' + a + '"]').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, a); await page.touchscreen.tap(r[0], r[1]); };
// F6, the touch set: a ninth button in the corner of the eight opens the wheel of his things beside them (never under
// them), a tap on an entry readies it; a second tap of the button is the wheel of his gestures, a tap beside a wheel
// closes it; and with the touch assists on, sprint is the stick at its rim and the SPRINT button is not shown
const shown = a => ev(a => { const q = document.querySelector('.ed-touch [data-act="' + a + '"]'); return !!q && !!q.offsetParent && getComputedStyle(q).visibility !== 'hidden'; }, a);
const things = () => ev(() => { const q = document.querySelector('.ed-touch-actions [data-act="pgReady"]'), Y = __ed.PG.inYard; return { word: q ? q.dataset.pgw : 'none', n: document.querySelectorAll('.ed-touch-actions [data-act]').length, ready: Y.ready, things: Y.wheels.things.open, gestures: Y.wheels.gestures.open, gesture: Y.gesture }; });
const worded = (w, what) => until(w => { const q = document.querySelector('.ed-touch-actions [data-act="pgReady"]'); return !!q && q.dataset.pgw === w; }, w, what);
// an entry of a wheel on the page (CSS pixels), and what stands there: the canvas, or a button over it
const entry = (which, i) => ev(([which, i]) => { const w = __ed.PG.inYard.wheels[which], at = w.entryAt(i), c = document.querySelector('canvas'), rc = c.getBoundingClientRect(), sc = __ed.game.screen, x = rc.left + at[0] / sc.W * rc.width, y = rc.top + at[1] / sc.H * rc.height, a = document.querySelector('.ed-touch-actions').getBoundingClientRect(); return { x, y, free: document.elementFromPoint(x, y) === c, beside: x < a.left && y > a.top - 80 }; }, [which, i]);
let t9 = (await worded('things', 'the THINGS button')) && await things();
check(t9 && t9.n === 9 && !(await shown('sprint')) && !(await buttons()).filter(a => a === 'pgReady').some((a, i) => i > 0), `a ninth button, THINGS, stands with the eight, and with the touch assists on SPRINT is not shown: sprint is the stick's rim (${t9 && t9.n} buttons)`);
await tapAct('pgReady');
const openT = await until(() => __ed.PG.inYard.wheels.things.open, null, 'the wheel of his things by a tap'), eBow = await entry('things', 1); await shot('8-phone-wheel');
check(openT && eBow.free && eBow.beside && await worded('gestures', 'the button\'s next word'), `a tap of THINGS opens the wheel of his things beside the buttons, in the thumb's reach and under none of them (an entry at ${Math.round(eBow.x)}, ${Math.round(eBow.y)})`);
await page.touchscreen.tap(eBow.x, eBow.y);
check(await until(() => { const Y = __ed.PG.inYard; return Y.ready === 'bow' && !Y.wheels.things.open; }, null, 'the bow by a tap on its entry') && await worded('things', 'the button\'s word again'), 'a tap on an entry readies it and closes the wheel');
await tapAct('pgReady'); await until(() => __ed.PG.inYard.wheels.things.open, null, 'the wheel of his things again'); await tapAct('pgReady');
const openG = await until(() => { const W = __ed.PG.inYard.wheels; return W.gestures.open && !W.things.open; }, null, 'the wheel of his gestures by a second tap');
check(openG && (await entry('gestures', 0)).free && await worded('feelings', 'the button\'s third word'), 'a second tap of the button is the wheel of his gestures');
await tapAct('pgReady'); const openF = await until(() => __ed.PG.hands.page === 1 && __ed.PG.inYard.wheels.gestures.open, null, 'its second page by a third tap'), eG = await entry('gestures', 0); await shot('8-phone-feelings');
check(openF && eG.free && eG.beside && await worded('ease', 'the button\'s fourth word'), 'a third tap turns it to its second page, what he feels');
await page.touchscreen.tap(eG.x, eG.y);
check(await until(() => { const Y = __ed.PG.inYard; return Y.gesture === __ed.PG.hands.feels[0] && !Y.wheels.gestures.open; }, null, 'a feeling by a tap on its entry'), `and a tap on an entry shows it (${(await things()).gesture})`);
await until(() => !__ed.PG.inYard.gesture, null, 'the gesture over');
for (const [w, i] of [['gestures', 0], ['feelings', 1], ['ease', 2], ['close', 3]]) { await tapAct('pgReady'); if (!await worded(w, `the word after tap ${i + 1}`)) break; } const openE = await ev(() => __ed.PG.hands.page === 2 && __ed.PG.inYard.wheels.gestures.open); await shot('8-phone-ease'); await tapAct('pgReady');
check(openE && await until(() => { const W = __ed.PG.inYard.wheels; return !W.gestures.open && !W.things.open; }, null, 'closed by a fifth tap') && await worded('things', 'the button as it was'), 'a fourth tap turns it to its third page, the dances and a seat on the grass, and a fifth closes it with nothing picked');
await tapAct('pgReady'); await until(() => __ed.PG.inYard.wheels.things.open, null, 'the wheel once more');
// (beside the wheel: the bare picture furthest from its entries, a thumb's width of it, on the buttons' half of the screen. A fixed place will not do: the bar's
// buttons are as wide as the machine's font makes them, and where the bar takes two rows MENU stood under the finger)
const clear = await ev(() => { const c = document.querySelector('canvas'), rc = c.getBoundingClientRect(), sc = __ed.game.screen, w = __ed.PG.inYard.wheels.things, E9 = w.items.map((q, i) => w.entryAt(i)).map(q => [rc.left + q[0] / sc.W * rc.width, rc.top + q[1] / sc.H * rc.height]); let best = null;
  for (let y = 8; y < innerHeight; y += 8) for (let x = Math.ceil(innerWidth * .53); x < innerWidth; x += 8) { if ([[0, 0], [-16, 0], [16, 0], [0, -16], [0, 16]].some(([i, j]) => document.elementFromPoint(x + i, y + j) !== c)) continue; const d = Math.min(...E9.map(q => Math.hypot(q[0] - x, q[1] - y))); if (!best || d > best[2]) best = [x, y, d]; }
  return best; });
await page.touchscreen.tap(clear[0], clear[1]);
t9 = await until(() => !__ed.PG.inYard.wheels.things.open, null, 'the wheel closed by a tap beside it') && await things();
check(t9 && t9.ready === 'bow' && !t9.gestures, 'a tap beside a wheel closes it with nothing picked');
// the use button is there where it has something to do, and a tap of it does it: by the chest it opens it (its place is kept while it is away)
const useAway = !(await shown('interact')), chestAt = await ev(() => { const Y = __ed.PG.inYard, m = Y.mover, c = Y.chest, at = [m.x, m.y, m.facing]; Object.assign(m, { x: c.x, y: c.y + (c.hy || 5) + 9, z: 0, vx: 0, vy: 0, facing: -Math.PI / 2 }); return at; });
const useThere = await until(() => { const q = document.querySelector('.ed-touch [data-act="interact"]'); return !!q && getComputedStyle(q).visibility !== 'hidden'; }, null, 'the USE button by the chest'); await shot('8-phone-use'); await tapAct('interact');
check(useAway && useThere && await until(() => __ed.PG.inYard.chest.shape === 'pgChestOpen', null, 'the chest by a tap of USE'), 'the USE button is away on open ground and there by the chest, and a tap of it opens it');
await until(() => !__ed.PG.inYard.find, null, 'his hands free of the chest'); await ev(at => { Object.assign(__ed.PG.inYard.mover, { x: at[0], y: at[1], z: 0, vx: 0, vy: 0, facing: at[2] }); }, chestAt); await page.waitForTimeout(200);
// the stick at its rim sprints, short of it he runs; with the touch assists off the SPRINT button is there, and the rim is a run
const cdp = await page.context().newCDPSession(page), finger = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ id: 7, x, y }] });
const pace = () => ev(() => { const m = __ed.PG.inYard.mover, I = __ed.game.input; return { k: m.sprintK, sp: Math.hypot(m.vx, m.vy), push: Math.hypot(I.stick[0], I.stick[1]), held: I.down('sprint') }; });
const stood = await ev(() => { const m = __ed.PG.inYard.mover; return [m.x, m.y]; });   // (where he stands: put back there after the runs, which may end in the pond)
await finger('touchStart', 150, 250); await finger('touchMove', 150, 228); await finger('touchMove', 150, 204);
const rimmed = await until(() => __ed.PG.inYard.mover.sprintK > .9, null, 'a sprint at the stick\'s rim'); let pc = await pace();
check(rimmed && pc.push > .9 && pc.held, `the stick pushed to its rim sprints (pushed ${pc.push.toFixed(2)}, at ${Math.round(pc.sp)} a second)`);
await finger('touchMove', 150, 222);
const eased = await until(() => { const m = __ed.PG.inYard.mover; return m.sprintK < .1 && Math.hypot(m.vx, m.vy) > 20; }, null, 'a run short of the rim'); pc = await pace();
check(eased && pc.push < .9 && !pc.held, `and short of the rim he runs (pushed ${pc.push.toFixed(2)}, at ${Math.round(pc.sp)} a second)`);
await ev(() => __ed.game.settings.set('assists', false)); await finger('touchMove', 150, 204);
const btn = await until(() => { const q = document.querySelector('.ed-touch [data-act="sprint"]'); return !!q && getComputedStyle(q).visibility !== 'hidden'; }, null, 'the SPRINT button with the assists off'); await page.waitForTimeout(400); pc = await pace();
check(btn && pc.push > .9 && !pc.held && pc.k < .1, `with the touch assists off the SPRINT button is there, and the rim is a run as before (pushed ${pc.push.toFixed(2)}, sprint ${pc.k.toFixed(2)})`);
await finger('touchEnd'); await ev(() => __ed.game.settings.set('assists', true));
await ev(at => { Object.assign(__ed.PG.inYard.mover, { x: at[0], y: at[1], z: 0, vx: 0, vy: 0, vz: 0 }); }, stood);
await until(() => { const q = document.querySelector('.ed-touch [data-act="sprint"]'); return !!q && getComputedStyle(q).visibility === 'hidden'; }, null, 'the SPRINT button gone again with the assists on'); await standing(); await page.waitForTimeout(350);
await tapAct('attack'); check(await until(() => __ed.PG.inYard.arrows.length > 0, null, 'an arrow by a tap'), 'and with the bow in hand a tap of the attack button shoots');
// B12's tools on the bar, each button's word what its next tap does: 4 VIEWS splits the screen in the yard's four views,
// and in each he stands where no button covers him; STOP stops time and is STEP from then on, a step a tap; the first
// button (SLOW, then NORMAL; RUN while time is stopped) lets it run again
const barWord = a => ev(a => { const q = document.querySelector('.ed-touch-bar [data-act="' + a + '"]'); return q ? q.textContent.toLowerCase() : 'none'; }, a);
check(await barWord('pgSlow') === 'slow' && await barWord('pgStep') === 'stop' && await barWord('pgViews') === '4 views', `the bar's three tools say SLOW, STOP and 4 VIEWS (${[await barWord('pgSlow'), await barWord('pgStep'), await barWord('pgViews')].join(', ')})`);
await ev(() => { window.__at = []; __ed.BUS.on('draw', e => { if (e.r.viewport) { const m = __ed.PG.inYard.mover; window.__at[e.r.viewport.i] = e.r.w(m.x, m.y, m.z + 12); } }); });
await tapAct('pgViews'); await until(() => __ed.game.viewports.length === 4 && window.__at.length === 4, null, 'the sheet by a tap'); await page.waitForTimeout(500);
const clearOf = await ev(() => { const c = document.querySelector('canvas'), rc = c.getBoundingClientRect(), sc = __ed.game.screen; return window.__at.map((q, i) => { const v = __ed.game.viewports[i], x = rc.left + q[0] / sc.W * rc.width, y = rc.top + q[1] / sc.H * rc.height, el = document.elementFromPoint(x, y); return { at: Math.round(x) + ',' + Math.round(y), free: el === c, in: q[0] > v.x + 8 && q[0] < v.x + v.w - 8 && q[1] > v.y + 8 && q[1] < v.y + v.h - 4 }; }); });
check(clearOf.length === 4 && clearOf.every(q => q.free && q.in) && await barWord('pgViews') === '1 view', `4 VIEWS splits the screen in four, and in each view he stands where no button covers him; the button now says 1 VIEW (${clearOf.map(q => q.at + (q.free ? '' : ' covered') + (q.in ? '' : ' out')).join(' | ')})`);
await shot('8-phone-sheet');
await tapAct('pgStep'); await page.waitForTimeout(250);
check(await ev(() => __ed.PG.tools.held && __ed.game.timeScale === 0) && await barWord('pgStep') === 'step' && await barWord('pgSlow') === 'run', 'STOP stops time, and says STEP; the first button says RUN');
const ps0 = await ev(() => __ed.game.time); for (let i = 0; i < 3; i++) { await tapAct('pgStep'); await page.waitForTimeout(120); }
check(await ev(t => __ed.PG.tools.steps === 3 && Math.abs((__ed.game.time - t) * 120 - 3) < 1e-6, ps0), 'each tap of STEP is one step of the game');
await shot('8-phone-step');
await tapAct('pgSlow'); await page.waitForTimeout(200); await tapAct('pgViews'); await page.waitForTimeout(300);
check(await ev(() => !__ed.PG.tools.held && __ed.game.timeScale === 1 && __ed.game.viewports.length === 0) && await barWord('pgSlow') === 'slow' && await barWord('pgStep') === 'stop' && await barWord('pgViews') === '4 views', 'RUN lets time run and 1 VIEW is one screen again, the buttons as they were');
await shot('8-phone-bow');
// the bench's button on the bar: ACT plays the action chosen (the menu's row chooses; here, by hand, the page's kneel)
await ev(() => { __ed.PG.act('pgKneel'); }); await page.waitForTimeout(200); await tapAct('pgAct');
check(await until(() => { const q = __ed.PG.acts.on; return !!q && q.name === 'pgKneel' && q.beat === 'rest'; }, null, 'a kneel by a tap of ACT') && await ev(() => __ed.PG.pauseRows().some(r => /^ACTION/.test(r[0]))), 'ACT plays the action chosen (a kneel), and the menu has the row that chooses');
await shot('8-phone-act'); await until(() => !__ed.PG.acts.on, null, 'the kneel over, by touch');
await tapAct('pgBones'); await page.waitForTimeout(400); const pb = await ev(() => Object.assign({ on: __ed.PG.tools.bones }, __ed.PG.bones));
check(pb.on && pb.lines.length >= 2 && await barWord('pgBones') === 'no lines', `BONES draws his skeleton and its lines, and the button now says NO LINES (${pb.lines.join(' / ')})`);
await shot('8-phone-bones'); await tapAct('pgBones'); await page.waitForTimeout(200); const pw2 = await barWord('pgBones'); await tapAct('pgBones'); await page.waitForTimeout(200);
check(pw2 === 'no bones' && await barWord('pgBones') === 'bones' && await ev(() => !__ed.PG.tools.bones), 'a second tap leaves the skeleton alone and the button says NO BONES; a third takes it away');
await ev(() => { __ed.UI.open('pause'); }); await page.waitForTimeout(400); await shot('8-phone-menu');
const prows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(prows.length <= 14 && !prows.includes('SLOW MOTION') && !prows.includes('SKELETON') && !prows.includes('PLAY IT') && prows.some(q => /^ACTION/.test(q)) && prows.includes('HOLD A MOMENT OF IT'), `by touch the menu leaves out the rows of the tools the bar has a button for, and fits the phone's two columns (${prows.length} rows: ${prows.join(' | ')})`);
await ev(() => { __ed.UI.closeAll(); }); await page.waitForTimeout(200);
await tapAct('pgHero'); check(await until(() => __ed.ED.hero.character === 'codex', null, 'the next hero by a tap'), 'HERO takes the next hero');
await page.waitForTimeout(300); const cw = await things(); await tapAct('pgReady'); const co = await until(() => { const W = __ed.PG.inYard.wheels; return W.gestures.open && !W.things.open && W.gestures.items.length === __ed.PG.hands.says.length; }, null, 'his own wheel of gestures'); const e9 = await entry('gestures', 0); await shot('8-phone-codex'); await page.touchscreen.tap(e9.x, e9.y);
check(cw.word === 'gestures' && co && e9.free && await until(() => __ed.PG.inYard.gesture === 'wave', null, 'his wave by a tap'), 'a hero with no person\'s body, who has no things, has that button for his gestures at once, and one made by a tap (' + cw.word + ')');
await tapAct('pgVersion'); check(await until(() => __ed.PG.state().version === 'game', null, 'the game version by a tap'), 'GAME turns to the game version');
await page.waitForTimeout(300); b = await buttons();
check(b.includes('s0') && b.includes('dodge') && !b.includes('jump'), `and there the game's own buttons (${b.join(' ')})`);
await shot('8-phone');
await tapAct('pause'); check(await until(() => __ed.UI.isOpen('pause'), null, 'the menu by a tap') && await ev(() => __ed.game.sceneName === 'playground'), 'MENU opens the menu');

}

// ---- films: cases on a page of their own with a virtual clock, for the parts from 28 on ----
/** in the page: __see.tick(n) runs n frames of a sixtieth, and what each drew is kept: lines, by the view they are in (the sheet has four), every line of E.px.line as
 *  [colour, x0, y0, x1, y1, the picture it is on]; and __see.each(r, lines, i), when set, is called once a view as that view is done, r its renderer */
const see = () => {
  const E = My3D2dge, S = window.__see = { by: [[]], i: 0, each: null }, line = E.px.line;
  E.px.line = (g, x0, y0, x1, y1, c, w) => { S.by[S.i].push([c, x0, y0, x1, y1, g]); return line(g, x0, y0, x1, y1, c, w); };
  for (const k of ['yard', 'side']) { const P = __ed.PG[k], draw = P.draw; P.draw = function (r) { const i = S.i = r.viewport ? r.viewport.i : 0; S.by[i] = []; draw.call(this, r); r.overlay(() => { if (S.each) S.each(r, S.by[i], i); }); }; }
  S.tick = n => __film.tick(n);
  /** how far a point of the screen is from the nearest line of a colour (Infinity: none drawn) */
  S.off = (p, lines, c) => Math.min(Infinity, ...lines.filter(l => l[0] === c).map(([, x0, y0, x1, y1]) => { const dx = x1 - x0, dy = y1 - y0, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - x0) * dx + (p[1] - y0) * dy) / l)) : 0; return Math.hypot(p[0] - x0 - dx * t, p[1] - y0 - dy * t); }));
};
/** a case: a page of its own at an address of the playground, its clock virtual, go(arg) run in it, in frames into it; kit: a function run in it before, for tools of the part's own; -> what go answers */
async function film(hash, go, arg, query = '', into = 90, kit = null) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), p = await ctx.newPage();
  p.on('pageerror', e => problems.push('page error (' + hash + '): ' + e.message)); p.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP):/.test(m.text()) && !/sound is off/.test(m.text()))) problems.push(m.type() + ' (' + hash + '): ' + m.text().slice(0, 300)); });
  await p.addInitScript(repeatable, [1, 60]); await p.goto(url + query + '#' + hash); await p.waitForFunction(() => window.My3D2dge && My3D2dge.current && window.__ed && __ed.PG, null, { timeout: 60000, polling: 50 });
  await p.evaluate(see); if (kit) await p.evaluate(kit); await p.evaluate(n => __see.tick(n), into);   // (the way in: a second and a half)
  try { return await p.evaluate(go, arg); } catch (e) { problems.push('the case ' + hash + ' ' + JSON.stringify(arg) + ' threw: ' + e.message.slice(0, 300)); return null; } finally { await ctx.close(); }
}
/** cases side by side, four at a time */
const films = async list => { const out = [], left = list.map((f, i) => [f, i]); await Promise.all(Array.from({ length: 4 }, async () => { for (let q; (q = left.shift());) out[q[1]] = await q[0](); })); return out; };
const fx = v => (Number.isFinite(v) ? (+v).toFixed(1) : String(v));

// ---- 28. what he holds, and what is drawn over him ----
if (await part('28')) {
console.log('\n28. what he holds, and what is drawn over him, frame by frame');
// 1. the rope of the side course: from the jump that takes it, through both ends of the swing, to the hop off it
const HEROES3 = ['wanderer', 'codex', 'dan'], ropes = await films(HEROES3.map(h => () => film('playground/side/' + h, () => {
  const S = __see, P = __ed.PG.onSide, m = P.hero, I = __ed.game.input, R = { off: 0, n: 0, ends: 0, hands: [], after: null }; let a = 0, way = 0;
  Object.assign(m, { x: 1750, z: 64, vx: 0, vz: 0 }); S.tick(30); I.hold('right', true); S.tick(6); I.hold('jump', true); I.hold('up', true);
  S.each = (r, L) => { if (!m.swinging) return; const h = ['L', 'R'].map(k => { const q = P.rig.hand(k); return r.w(q[0], 0, q[2]); }); R.off = Math.max(R.off, Math.min(...h.map(p => S.off(p, L, '#e8d8a0')))); R.n++; if (R.n > 15) R.hands.push(P.rig.hand('L')[2] - m.z); };
  for (let i = 0; i < 300; i++) { S.tick(1); if (m.swinging) { const v = Math.sign(m.swinging.a - a); if (way && v && v !== way) R.ends++; way = v || way; a = m.swinging.a; } }
  I.hold('jump', false); I.hold('up', false); I.hold('right', false); S.tick(2); I.tap('jump'); S.tick(4); S.each = (r, L) => { R.after = [!!m.swinging, L.filter(l => l[0] === '#e8d8a0').length]; }; S.tick(1);
  return { off: R.off, n: R.n, ends: R.ends, lo: Math.min(...R.hands), hi: Math.max(...R.hands), after: R.after }; })));
check(ropes.every(q => q && q.n > 250 && q.ends >= 2 && q.off <= 2), `on the side course the rope ends in a fist at every step, from the catch through both ends of the swing: ${ropes.map((q, i) => q && `${HEROES3[i]} ${fx(q.off)} px at worst over ${q.n} frames`).join(', ')}`);
check(ropes[0] && ropes[0].hi - ropes[0].lo < 5, `and he hangs at one height under it: the Wanderer's hand ${ropes[0] && fx(ropes[0].lo)} to ${ropes[0] && fx(ropes[0].hi)} over his feet`);
check(ropes.every(q => q && q.after && !q.after[0] && !q.after[1]), 'let go of, the rope is drawn no more');

// 2. the sail: off the cliff's top over the fan, the four views at once, at three sizes
const sails = await films([0, 1, 3].map(size => () => film('playground/yard/wanderer/new/glide', size => {
  const S = __see, P = __ed.PG, Y = P.inYard, m = Y.mover, I = __ed.game.input, R = { down: [0, 0, 0, 0], up: [0, 0, 0, 0], open: 0, n: [0, 0], first: 0 };
  P.startAs('size', size); P.tool('views'); S.tick(10); I.hold('move', __ed.game.view.groundDirToScreen(0, 1)); S.tick(43); I.tap('jump'); S.tick(8); I.tap('jump');
  S.each = (r, L, i) => { if (!m.gliding) return; if (!i) { R.open++; R.n[m.vz > 5 ? 1 : 0]++; } const d = Math.max(...['handL', 'handR'].map(k => S.off(P.onHero(r, Y.rig.J[k]), L, '#3a2a20'))), K = m.vz > 5 ? R.up : R.down; K[i] = Math.max(K[i], d); if (R.open < 8) R.first = Math.max(R.first, d); };
  S.tick(170); return R; }, size)));
check(sails.every(q => q && q.n[0] > 40 && q.n[1] > 20 && Math.max(...q.down, ...q.up) <= 2), `the sail hangs from both his hands in the yard's four views, sinking and lifted over the fan, at his own, half and double size (${sails.map(q => q && `${fx(Math.max(...q.down))} and ${fx(Math.max(...q.up))} px at worst`).join('; ')})`);
check(sails.every(q => q && q.first <= 2), `from its first frames, while his arms are still on their way up (${sails.map(q => q && fx(q.first)).join(', ')} px)`);

// 3. the vault: over the yard's block (from the station, jumped as he comes up to it), and over the street's low wall, from behind it; his joints against the map's own heights
const vaults = await films([...[0, 1, 3].flatMap(size => [false, true].map(sprint => ({ size, sprint }))), { size: 0, cover: true }].map(q => () => film('playground/yard/wanderer/new/' + (q.cover ? 'cover' : 'vault'), q => {
  const S = __see, P = __ed.PG, Y = P.inYard, m = Y.mover, r = Y.rig, I = __ed.game.input, R = { over: 0, into: 0, what: '', hand: 0, top: 0, out: 0, act: false, n: 0 }, dir = __ed.game.view.groundDirToScreen(0, -1);
  if (q.size) P.startAs('size', q.size); let i = 0;
  if (q.cover) { m.x = 760; I.hold('move', dir); for (; i < 240 && m.inCover !== 'low'; i++) S.tick(1); I.hold('move', null); S.tick(12); I.tap('jump'); }
  else { m.y = 380; I.hold('move', dir); if (q.sprint) I.hold('sprint', true); for (; i < 240 && m.y > 303; i++) S.tick(1); I.tap('jump'); }
  for (i = 0; i < 60; i++) {
    S.tick(1); const on = !!m.action && m.action.name === 'vault'; if (on) { R.act = true; R.n++; if (m.action.o.top) R.top = m.action.o.top; } else if (R.act && !R.out) R.out = Math.hypot(m.vx, m.vy); if (!R.act) continue;
    if (on && (r.contacts || []).some(c => /^hand/.test(c.limb) && c.w > .9 && c.off < 1.5 && Math.abs(c.z - R.top) < 1.5)) R.hand++;
    for (const k of ['footL', 'footR', 'kneeL', 'kneeR', 'shinL', 'shinR']) { const J = r.J, p = k.startsWith('shin') ? J['foot' + k[4]].map((v, a) => (v + J['knee' + k[4]][a]) / 2) : J[k], w = r.worldOffset(p), x = r.x + w[0], y = r.y + w[1], g = Y.map.heightAt(x, y), d = g > 10 && Y.map.heightAt(x, y - .7) > 10 && Y.map.heightAt(x, y + .7) > 10 ? g - r.z - w[2] : 0; if (d > R.into) { R.into = d; R.what = k; } }
  }
  return R; }, q)));
const vaultOf = q => q.cover ? 'low cover' : `${['his own size', 'half size', '', 'double size'][q.size]}, ${q.sprint ? 'a sprint' : 'a run'}`, VQ = [...[0, 1, 3].flatMap(size => [false, true].map(sprint => ({ size, sprint }))), { size: 0, cover: true }];
check(vaults.every(q => q && q.act && q.n > 25), `he vaults the yard's block and the street's low wall (${vaults.map(q => q && q.n).join(', ')} frames)`);
check(vaults.every(q => q && q.into <= 1.2), `and no foot, knee or shin of his goes into it: ${vaults.map((q, i) => q && `${vaultOf(VQ[i])} ${fx(q.into)}`).join('; ')} units under its top at the most`);
check(vaults.every(q => q && q.hand >= 4), `a hand is on its top as he goes over (${vaults.map(q => q && q.hand).join(', ')} frames)`);
check(vaults.slice(0, 6).every((q, i) => q && Math.abs(q.out - (VQ[i].sprint ? 125 : 85)) < 3), `and he is out of it at the speed he came (${vaults.slice(0, 6).map(q => q && Math.round(q.out)).join(', ')} a second)`);

// 4. the bench: every entry, put back at the station before each: how far a joint of his goes from where it was, or his head turns, within a second and a half; or the notice
const NAMES = await film('playground/yard/wanderer/new/gestures', () => __ed.PG.acts.names) || [], shows = (await films([0, 1, 2, 3].map(k => () => film('playground/yard/wanderer/new/gestures', names => {
  const S = __see, P = __ed.PG, out = [];
  for (const name of names) {
    P.ready('sword'); P.spot('gestures'); S.tick(16); const Y = P.inYard, r = Y.rig, n0 = Y.map.solids.length, J0 = {}, h0 = [r.headYaw, r.headPitch]; for (const k in r.J) if (k !== 'bladeDir') J0[k] = r.J[k].slice();
    P.act(name); const A = P.act('play'), no = P.acts.no; let far = 0, head = 0, thing = null; for (let i = 0; i < 90 && !(far > 1 && i > 6); i++) { S.tick(1); if (P.acts.prop) thing = P.acts.prop.shape; for (const k in J0) far = Math.max(far, Math.hypot(...r.J[k].map((v, q) => v - J0[k][q]))); head = Math.max(head, Math.abs(r.headYaw - h0[0]), Math.abs(r.headPitch - h0[1])); }
    P.spot('gestures'); out.push({ name, played: !!A, no, far, head, thing, left: Y.map.solids.length - n0, ready: P.inYard.ready });
  }
  return out; }, NAMES.filter((q, i) => i % 4 === k))))).flat().filter(Boolean);
const dead = shows.filter(q => q.played ? q.far < .8 && q.head < .1 : !q.no), told = shows.filter(q => !q.played);
check(shows.length > 90 && shows.length === NAMES.length && !dead.length, `each of the bench's ${shows.length} actions shows on his figure, or says what it needs (${dead.length ? 'nothing seen of ' + dead.map(q => q.name).join(', ') : 'told of ' + told.map(q => q.name + ': ' + q.no.replace('tool.act_needs.', '')).join(', ')})`);
check(shows.every(q => q.left === 0 && (q.ready === 'sword' || /sheathe/.test(q.name))), `and what was conjured for one is gone with it, his sword in his hand again (${shows.filter(q => q.thing).length} had a thing to work)`);
const HANDS = ['opPress', 'opFlip', 'opPull', 'opTurn', 'opCrank', 'opKey', 'opStamp', 'opPush', 'opDraw', 'opSlide', 'opLift', 'opPart', 'opRoll'], worked = await films([0, 1, 3].map(size => () => film('playground/yard/wanderer/new/gestures', ([size, names]) => {
  const S = __see, P = __ed.PG, out = {}; if (size) P.startAs('size', size);
  for (const name of names) { P.spot('gestures'); S.tick(8); P.act(name); const A = P.act('play'); let at = 0; for (let i = 0; i < 100 && at < .3; i++) { S.tick(1); if (P.acts.prop) at = Math.max(at, P.acts.prop.at); } out[name] = A ? at : -1; }
  return out; }, [size, HANDS])));
check(worked.every(q => q && HANDS.every(n => q[n] >= .3)), `the work of his hands moves the thing under them, at his own, half and double size (${worked.map((q, i) => HANDS.filter(n => !(q && q[n] >= .3)).join(' ') || 'all ' + HANDS.length).join('; ')})`);
const aims = await film('playground/yard/wanderer/new/gestures', () => { const S = __see, P = __ed.PG, out = {}; for (const name of ['aimBow', 'aimThrow']) { P.spot('gestures'); P.ready('sword'); S.tick(20); P.act(name); P.act('play'); let bow = 0, flew = false; for (let i = 0; i < 140; i++) { S.tick(1); const Y = P.inYard; bow = Math.max(bow, name === 'aimBow' ? Y.bow.up : P.hands.inHand.id === 'ball' ? P.hands.inHand.k : 0); if (Y.arrows.length) flew = true; } out[name] = { bow, flew, ready: P.inYard.ready, on: P.acts.on }; } return out; });
check(aims && ['aimBow', 'aimThrow'].every(n => aims[n].bow > .9 && aims[n].flew && aims[n].ready === 'sword' && !aims[n].on), 'an aim is the real one, the bow or the ball in his hand, drawn and let fly, and then he has his sword again');
const chosen = await film('playground/yard/wanderer/new/gestures', () => { const S = __see, P = __ed.PG, I = __ed.game.input, out = []; for (const [name, slot] of [['aimBow', 'slot3'], ['aimBow', 'slot2'], ['aimThrow', 'slot3'], ['aimThrow', 'slot2']]) { P.spot('gestures'); P.ready('sword'); S.tick(20); P.act(name); P.act('play'); S.tick(30); I.tap(slot); S.tick(130); out.push([P.inYard.ready, !!P.acts.on]); } return out; });
check(JSON.stringify(chosen) === '[["away",false],["bow",false],["away",false],["bow",false]]', `a slot chosen in the middle of one ends it, and is what he has after (${chosen && chosen.map(q => q[0]).join(', ')})`);

// 5. put back, or turned to the other version and back, in the middle of a cut (3 frames into it he winds up, 9 strikes, 18 recovers) or of the spin's winding up
const still = await films(['Y', 'G'].flatMap(how => [3, 9, 18, 60].map(at => () => film('playground/yard/wanderer/new/gestures', ([how, at]) => {
  const S = __see, P = __ed.PG, I = __ed.game.input, press = a => { I.hold(a, true); S.tick(2); I.hold(a, false); S.tick(1); }, R = {}; S.tick(60);
  I.hold('attack', true); S.tick(2); if (at < 60) I.hold('attack', false); S.tick(at - 2); const b = P.inYard.blade.state; R.was = at === 60 ? (P.inYard.coil.k > .1 ? 'coil' : 'none') : b ? b.phase : 'none';
  if (how === 'Y') press('pgAgain'); else { press('pgVersion'); S.tick(75); press('pgVersion'); } I.hold('attack', false);
  const Y = P.inYard, x = Y.mover.x, y = Y.mover.y; R.version = P.state().version; R.blow = 0; R.far = 0; R.speed = 0;
  for (let i = 0; i < 60; i++) { S.tick(1); const Z = P.inYard; if (Z.blade.state || Z.coil.k > 0 || Z.coil.ring > 0) R.blow++; R.speed = Math.max(R.speed, Math.hypot(Z.mover.vx, Z.mover.vy)); R.far = Math.max(R.far, Math.hypot(Z.mover.x - x, Z.mover.y - y)); }
  R.ready = P.inYard.ready; I.tap('attack'); S.tick(3); R.next = P.inYard.blade.step; return R; }, [how, at]))));
check(still.map(q => q && q.was).join() === 'wind,active,recover,coil,wind,active,recover,coil', `a cut wound up, striking and coming back, and the spin wound up, each met by Y and by G (${still.map(q => q && q.was).join(', ')})`);
check(still.every(q => q && q.version === 'new' && !q.blow && q.far < .01 && q.speed < .01), `after either he stands: no blow, no step, no speed for a second (${still.map(q => q && q.blow).join(', ')} frames of a blow)`);
check(still.every(q => q && q.ready === 'sword' && q.next === 0), 'what he had ready is his still, and the next press is a first cut');

// 6. the zip line, from the leap off the tower that takes it: the steep view at five turns of the camera, and the four views at once. How far the cable is from the middle of his fists where he
// hangs, and the strap's two ends from them, once his hands are up (a dozen frames); and the furthest his hips go on the screen in one frame, until he has stood on the grass a while
const ZIPS = [[0, 'topdown'], [45, 'topdown'], [90, 'topdown'], [-45, 'topdown'], [-90, 'topdown'], [0, '']], zips = await films(ZIPS.map(([yaw, view]) => () => film('playground/yard/wanderer/new/roof', ([yaw, view]) => {
  const S = __see, P = __ed.PG, Y = P.inYard, m = Y.mover, G = __ed.game, I = G.input, R = { on: 0, off: 0, strap: 0, step: 0, down: 0 }, was = [];
  if (yaw) G.rotateView(yaw); if (!view) P.tool('views'); m.place(488, 92, 100); S.tick(60);
  S.each = (r, L, i) => { const hip = P.onHero(r, Y.rig.J.hipC), k = r.view.scale / 1.5; if (was[i]) R.step = Math.max(R.step, Math.hypot(hip[0] - was[i][0], hip[1] - was[i][1]) / k); was[i] = hip; if (!m.onRail || R.on < 12) return;
    const f = ['L', 'R'].map(h => P.onHero(r, Y.rig.J['hand' + h])), M = [(f[0][0] + f[1][0]) / 2, (f[0][1] + f[1][1]) / 2]; R.off = Math.max(R.off, S.off(M, L, '#dcdcec') / k); R.strap = Math.max(R.strap, ...f.map(p => Math.min(Infinity, ...L.filter(l => l[0] === '#3a2a20').map(l => Math.hypot(l[3] - p[0], l[4] - p[1])) ))); };
  I.hold('move', G.view.groundDirToScreen(0, 1)); I.hold('jump', true);
  for (let i = 0; i < 260 && R.down < 20; i++) { S.tick(1); if (i === 24) I.hold('jump', false); if (m.onRail) { if (!R.on++) I.hold('move', null); } else if (R.on && m.onGround) R.down++; }
  return R; }, [yaw, view], view ? '?view=' + view : '')));
const zipAt = i => ZIPS[i][1] ? `turned ${ZIPS[i][0]}` : 'the four views';
check(zips.every(q => q && q.on > 100 && q.down === 20 && q.off <= 9 && q.strap <= 1.5), `down the zip line the cable is over his fists wherever the camera stands, his strap from it in both (${zips.map((q, i) => q && `${zipAt(i)}: ${fx(q.off)} px`).join(', ')})`);
check(zips.every(q => q && q.step <= 10), `and nowhere from the leap to the grass does he jump on the screen (${zips.map(q => q && fx(q.step)).join(', ')} px at most in a frame)`);

// 7. the float: thrown short, far, and far with a fish on it as it is wound back; the four views at once, and the steep one turned a quarter
const FLOATS = [[14, 0, false], [60, 0, false], [60, 90, true]], floats = await films(FLOATS.map(q => () => film('playground/yard/wanderer/new/dive', ([hold, yaw, fish]) => {
  const S = __see, E = My3D2dge, P = __ed.PG, Y = P.inYard, I = __ed.game.input, rect = E.px.rect, R = { fly: 0, water: 0, back: 0, off: 0, fish: 0 }; let at = null;
  E.px.rect = (g, x, y, w, h, c) => { if (c === '#e04040' && w === 2 && h === 2) at = [x + 1, y + 2, g]; return rect(g, x, y, w, h, c); };
  if (yaw) __ed.game.rotateView(yaw); else P.tool('views'); Object.assign(Y.mover, { x: 26, y: 174, facing: -Math.PI / 2 }); S.tick(20); I.tap('interact'); S.tick(60); I.hold('sprint', true); S.tick(hold); I.hold('sprint', false);
  S.each = (r, L) => { const fl = P.inYard.rod.fl; if (!fl || fl.st === 'hang') { at = null; return; } if (fish && fl.st === 'back') fl.fish = true; R[fl.st]++; if (fl.fish) R.fish++;
    const own = L.filter(l => l[0] === '#f4f8ff' && l[5] === (at && at[2])), e = own[own.length - 1]; R.off = Math.max(R.off, at && e ? Math.hypot(e[3] - at[0], e[4] - at[1]) : Infinity); at = null; };
  S.tick(90); I.tap('interact'); S.tick(100); return R; }, q, q[1] ? '?view=topdown' : '')));
check(floats.every((q, i) => q && q.fly > 20 && q.water > 20 && q.back > 20 && q.off <= 1.5 && (!FLOATS[i][2] || q.fish > 20)), `the float is at the end of its line on its way out, on the water and on its way back (${floats.map(q => q && `${fx(q.off)} px`).join(', ')} at worst: thrown short, far, and wound back with a fish)`);

// 8. the boat, from the shore into it and out again, the four views at once: the nearest of its sides against him, by the order they are drawn in, and where his middle is
const boat = await film('playground/yard/wanderer/new/boat', () => {
  const S = __see, P = __ed.PG, Y = P.inYard, m = Y.mover, I = __ed.game.input, B = P.ground('range').rides.boat, R = { on: 0, off: 0, seated: 0, wrong: [], bare: 0 }; let near = -Infinity, him = null, set = false;
  P.tool('views'); m.place(1240, 780, 0); S.tick(20); let way = 'on';
  S.each = r => { if (!set) { set = true; const p = Object.getPrototypeOf(r), shape = p.shape, actor = p.actor; p.shape = function (id, x, y, z, o) { if (/^pgBoat[LRBS]/.test(id)) near = Math.max(near, this.view.order(x, y, z) + (o && o.bias || 0)); return shape.apply(this, arguments); }; p.actor = function (x, y, z, f, o) { if (x === m.x && y === m.y && o && o.xray) him = this.view.order(x, y, z) + (o.bias || 0); return actor.apply(this, arguments); }; }
    else if (him !== null) { const s = B.sol, dx = m.x - s.px, dy = m.y - s.py, inside = Math.abs(dx * s.c + dy * s.s) < s.hx && Math.abs(dy * s.c - dx * s.s) < s.hy, over = near > him, sat = !!m.seated && !m.seating; if (m.seating && !inside) R[way]++; if (sat) { R.seated++; if (!over) R.bare++; } if (over && !inside && R.wrong.length < 4) R.wrong.push([way, +m.x.toFixed(1), +m.y.toFixed(1)]); }
    near = -Infinity; him = null; };
  S.tick(2); I.tap('interact'); S.tick(70); way = 'off'; I.tap('interact'); S.tick(50); return R; });
check(boat && boat.on > 8 && boat.off > 8 && !boat.wrong.length, `the boat's near side is behind him until his middle is in over it, getting in and getting out (${boat && `${boat.on} and ${boat.off} looks at him half way${boat.wrong.length ? '; wrong at ' + JSON.stringify(boat.wrong) : ''}`})`);
check(boat && boat.seated > 40 && !boat.bare, `and before him while he sits in it (${boat && boat.seated} looks)`);

// 8b. the horse: his hips as they are drawn against its back in the pose of the round it is drawn in (one of eight; up: how far its back rises in a gait, n: how often in a round, both 93-playground's HOOF)
const rode = await films([['walk', .35, 2], ['trot', 1.2, 2], ['gallop', 1.9, 1]].map(q => () => film('playground/yard/wanderer/new/horse', ([gait, up, n]) => {
  const S = __see, P = __ed.PG, Y = P.inYard, m = Y.mover, I = __ed.game.input, H = () => P.ground('range').rides.horse, rig = Y.rig, draw = rig.draw, hips = [], head = []; let at = 0, top = 0, was = null;
  m.place(H().x, H().y + 22, 0); S.tick(12); I.tap('interact'); S.tick(90); if (m.seated !== H().seat) return null;
  rig.draw = function () { at = this.z + this.J.hipC[2]; top = this.z + this.J.head[2]; return draw.apply(this, arguments); }; I.hold('move', [1, 0]); if (gait === 'walk') I.hold('walk', true); if (gait === 'gallop') I.hold('sprint', true);
  for (let i = 0; i < 220 && hips.length < 60; i++) { S.tick(1); const h = H(); if (h.g !== gait || i < 50) { was = null; continue; } hips.push(at - up * Math.sin(Math.floor(h.u * 8) % 8 / 8 * Math.PI * 2 * n)); if (was !== null) head.push(Math.abs(top - was)); was = top; }
  return { n: hips.length, off: Math.max(...hips) - Math.min(...hips), head: Math.max(...head) }; }, q, '?view=brawler')));
check(rode.every(q => q && q.n === 60 && q.off < .1), `on the horse his hips keep to the saddle as it is drawn, at a walk, a trot and a gallop (${rode.map(q => q && q.off.toFixed(2)).join(', ')} units)`);
check(rode.every(q => q && q.head < .3), `and his head goes up and down smoothly (${rode.map(q => q && q.head.toFixed(2)).join(', ')} units in a frame at most)`);

// 9. the bow ready, and his left hand wanted or not (cut: the frame a crouch breaks it off at, which puts him on his hands: he gets up from it again): how much of the bow is in it from a quarter
// of a second into each action to its end (on a vault, while that hand is on the block: then it takes the bow back), and half a second after; and in how many frames a flask, an apple and a bitten one are drawn
const BOWED = [['drink'], ['eat'], ['drink', 40], ['eat', 40], ['pgLamp', 60], ['accept'], ['wave'], ['pgWave'], ['shrug']], bowed = (await films([0, 1, 2].map(k => () => film('playground/yard/wanderer/new/gestures', list => {
  const S = __see, E = My3D2dge, P = __ed.PG, I = __ed.game.input, disc = E.px.disc, seen = {}, out = []; E.px.disc = (g, x, y, r, c) => { seen[c] = (seen[c] || 0) + 1; return disc(g, x, y, r, c); };
  for (const [name, cut] of list) {
    P.ready('bow'); P.spot('gestures'); S.tick(40); const Y = () => P.inYard, R = { name, cut, before: Y().bow.out, n: 0, lo: 1, hi: 0 }; for (const c in seen) delete seen[c]; P.act(name); P.act('play');
    for (let i = 0; i < 150 && (i < 5 || Y().mover.does(name)); i++) { if (i === cut) I.hold('crouch', true); S.tick(1); if (i >= 15 && Y().mover.does(name)) { R.n++; R.lo = Math.min(R.lo, Y().bow.out); R.hi = Math.max(R.hi, Y().bow.out); } }
    I.hold('crouch', false); if (cut) { S.tick(4); I.tap('crouch'); S.tick(24); } S.tick(30); R.after = Y().bow.out; R.flask = seen['#2c5c9c'] || 0; R.apple = seen['#d2322a'] || 0; R.bitten = seen['#fff0c4'] || 0; out.push(R);
  } return out; }, BOWED.filter((q, i) => i % 3 === k))))).flat().filter(Boolean);
const armed = await film('playground/yard/wanderer/new/vault', () => { const S = __see, P = __ed.PG, Y = P.inYard, m = Y.mover, I = __ed.game.input, R = { n: 0, hi: 0 }; P.ready('bow'); m.y = 380; S.tick(30); I.hold('move', __ed.game.view.groundDirToScreen(0, -1)); for (let i = 0; i < 240 && m.y > 303; i++) S.tick(1); I.tap('jump');
  for (let i = 0, k = 0; i < 60; i++) { S.tick(1); if (m.action && m.action.name === 'vault') { if (k++ >= 7 && (P.inYard.rig.contacts || []).length) { R.n++; R.hi = Math.max(R.hi, P.inYard.bow.out); } } } S.tick(20); R.after = P.inYard.bow.out; return R; });
const between = await film('playground/yard/wanderer/new/gestures', () => { const S = __see, P = __ed.PG, I = __ed.game.input; return ['drink', 'eat', 'pgLamp'].map(name => { P.spot('gestures'); P.ready('bow'); S.tick(30); P.act(name); P.act('play'); S.tick(30); const on = !!P.inYard.mover.does(name); I.hold('attack', true); let both = 0, up = 0; for (let i = 0; i < 40; i++) { S.tick(1); const Y = P.inYard; up = Math.max(up, Y.bow.up); if (Y.bow.up > .3 && Y.mover.does(name)) both++; } I.hold('attack', false); S.tick(40); return { name, on, both, up }; }); });
check(between && between.every(q => q.on && !q.both && q.up > .9), `the bow drawn in the middle of one ends it: they are never in that hand together (${between && between.map(q => `${q.name} ${q.both} frames`).join(', ')})`);
const kept = q => /wave|shrug/i.test(q.name), bowOf = q => q.name + (q.cut ? ' broken off' : '');
check(bowed.length === BOWED.length && bowed.every(q => q.before === 1 && q.n > 10) && bowed.filter(q => !kept(q)).every(q => q.hi < .01) && armed && armed.n > 4 && armed.hi < .01, `the bow is out of his left hand while that hand is busy (${bowed.filter(q => !kept(q) && !(q.hi < .01)).map(q => `${bowOf(q)} ${q.hi.toFixed(2)}`).join(', ') || bowed.filter(q => !kept(q)).map(bowOf).join(', ')}, and the vault${armed && armed.hi < .01 ? '' : ' ' + (armed && armed.hi.toFixed(2))})`);
check(bowed.every(q => q.after === 1) && bowed.filter(kept).every(q => q.lo === 1) && armed && armed.after === 1, `and in it again within half a second, done or broken off; a wave and a shrug leave it there (${bowed.filter(q => q.after !== 1 || (kept(q) && q.lo !== 1)).map(bowOf).join(', ') || 'all ' + (bowed.length + 1)})`);
const meal = n => bowed.find(q => q.name === n && !q.cut) || {};
check(meal('drink').flask > 40 && !meal('drink').apple && meal('eat').apple > 50 && meal('eat').bitten > 25 && meal('eat').bitten < meal('eat').apple && !meal('eat').flask && bowed.filter(q => !/drink|eat/.test(q.name)).every(q => !q.flask && !q.apple), `he drinks from a flask, ${meal('drink').flask} frames, and eats an apple, ${meal('eat').apple}, a bite out of it for the last ${meal('eat').bitten}`);

// 10. what he lets fly on the range, at four sizes, standing and walking along the bank: how far from the hand it leaves it starts (the hand as his figure had it the step before, carried on to where
// his body is), and whether it hits the mark he aims at
const SIZE4 = ['his own size', 'half', 'one and a half', 'double'], flown = await films([0, 1, 2, 3].map(size => () => film('playground/yard/wanderer/new/aim', size => {
  const S = __see, P = __ed.PG, G = __ed.game, I = G.input, m = P.inYard.mover, range = () => P.ground('range'), out = []; let hand = 'L', was = null, shot = null, n = 0;
  if (size) P.startAs('size', size); S.tick(20);
  G.hook('step', () => { const Y = P.inYard, r = Y.rig, A = Y.arrows, h = r.hand(hand); if (A.length > n && was) { const a = A[A.length - 1]; shot = Math.hypot(a.x - m.x - was[0], a.y - m.y - was[1], a.z - m.z - was[2]); } n = A.length; was = [h[0] - r.x, h[1] - r.y, h[2] - r.z]; });
  for (const ball of [false, true]) {
    if (ball) { const q = range().basket; Object.assign(P.inYard.mover, { x: q.x - 12, y: q.y - 5, z: 12, facing: .4 }); S.tick(20); I.tap('interact'); S.tick(40); } else P.ready('bow'); hand = ball ? 'R' : 'L';
    for (const walk of [false, true]) {
      const M = range().marks[1], hits = range().marks.map(q => q.hits); Object.assign(P.inYard.mover, { x: M.x - (walk ? 30 : 0), y: 48 * 16 + 2, z: 12, vx: 0, vy: 0, facing: -Math.PI / 2 }); S.tick(20); shot = null; I.hold('attack', true); if (walk) I.hold('move', G.view.groundDirToScreen(1, 0)); S.tick(80); const v = Math.hypot(P.inYard.mover.vx, P.inYard.mover.vy), at = range().marks.findIndex(q => q.mid === range().aimed); I.hold('attack', false); S.tick(4); I.hold('move', null);
      S.tick(70); out.push({ ball, walk, off: shot, v, hit: at >= 0 && range().marks[at].hits > hits[at], at, ready: P.inYard.ready }); }
  } return out; }, size)));
const flownAll = flown.flatMap((q, i) => (q || []).map(o => Object.assign(o, { size: SIZE4[i] })));
check(flownAll.length === 16 && flownAll.every(o => o.ready === (o.ball ? 'ball' : 'bow') && o.off !== null && o.off < .05 && (!o.walk || o.v > 20)), `an arrow leaves his left hand and a ball his right, whatever his size, standing and walking (${SIZE4.map(n => `${n} ${flownAll.filter(o => o.size === n).map(o => o.off === null ? 'none' : fx(o.off)).join(' ')}`).join('; ')} units off)`);
check(flownAll.length === 16 && flownAll.every(o => o.hit), `and it hits the mark he aims at (${flownAll.filter(o => o.hit).length} of 16${flownAll.filter(o => !o.hit).map(o => `; not at ${o.size}, ${o.ball ? 'a ball' : 'an arrow'}${o.walk ? ', walking' : ''}, mark ${o.at}`).join('')})`);

// 11. the lantern given to the villager (still waving: he has just come up) and taken back, at the four sizes, from just inside the yard's reach of him and with no step of his own between: how far
// apart their hands are as it goes across, how far it ever is from the nearer of them, and what the use button says after; then each way cut short before the hands meet, and he walks off without it
const handed = await films([0, 1, 2, 3].map(size => () => film('playground/yard/wanderer/new/carry', size => {
  const S = __see, P = __ed.PG, I = __ed.game.input; if (size) P.startAs('size', size); S.tick(20); const Y = P.inYard, m = Y.mover, V = Y.vill, L = P.carry.lantern, far = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
  const go = cut => { const q = { said: P.prompt, met: null, lone: 0, on: false }; I.tap('interact'); for (let i = 0; i < 90; i++) { S.tick(1); if (cut && i === 8) { q.on = P.hand.on && !P.hand.passed; (m.does('give') || m.does('receive')).cancel(); }
    const H = P.hand, a = Y.rig.hand('R'), b = V.rig.hand('R'), l = [L.x, L.y, L.z - .8]; if (H.passed && q.met === null) q.met = far(a, b); if (H.on) q.lone = Math.max(q.lone, Math.min(far(a, l), far(b, l))); }
    return Object.assign(q, { then: P.prompt, his: P.hand.has, mine: m.holding === L, gap: Math.hypot(m.x - V.x, m.y - V.y) }); };
  Object.assign(m, { x: L.x, y: L.y + 14, z: 0, facing: -Math.PI / 2 }); S.tick(10); I.tap('interact'); S.tick(50); if (m.holding !== L) return null;
  Object.assign(m, { x: V.x - P.hand.reach + 1, y: V.y, z: 0, vx: 0, vy: 0, facing: 0 }); S.tick(12); const R = { reach: P.hand.reach, give: go(), take: go(), cutGive: go(true) }; go(); R.cutTake = go(true);
  I.hold('move', __ed.game.view.groundDirToScreen(-1, 0)); S.tick(50); I.hold('move', null); S.tick(10); R.off = { his: P.hand.has, mine: !!m.holding, then: P.prompt };
  Object.assign(m, { x: V.x - 100, y: V.y, z: 0, vx: 0, vy: 0 }); S.tick(12); Object.assign(m, { x: V.x - P.hand.reach + 1, facing: 0 }); S.tick(12); R.back = go(); return R; }, size)));
const each4 = f => handed.map((q, i) => q && `${SIZE4[i]} ${f(q)}`).join(', ');
check(handed.every(q => q && q.give.said === 'give' && q.give.his && !q.give.mine && q.give.met < 1 && q.give.lone < 2.5), `he gives the villager the lantern as their hands touch, at every size (${each4(q => q.give.met === null ? 'never' : fx(q.give.met))} units apart; it is never more than ${fx(Math.max(...handed.map(q => q ? q.give.lone : NaN)))} from a hand)`);
check(handed.every(q => q && q.give.then === 'take_back' && q.give.gap < q.reach && q.take.mine && !q.take.his && q.take.met < 1 && q.take.lone < 4 && q.take.then === 'give'), `and with no step between he is offered it back, and has it as they touch again (${each4(q => `${fx(q.give.gap)} apart, ${q.give.then}, ${q.take.met === null ? 'never' : fx(q.take.met)}`)})`);
check(handed.every(q => q && q.cutGive.on && q.cutGive.mine && !q.cutGive.his && q.cutTake.on && q.cutTake.his && !q.cutTake.mine), 'cut short before they touch, giving or taking, it stays with the one who had it');
check(handed.every(q => q && q.off.his && !q.off.mine && q.off.then !== 'take_back'), `and he walks off and leaves it with the villager (${each4(q => q.off.then)})`);
check(handed.every(q => q && q.back.mine && q.back.met < 1 && q.back.lone < 4), `come back for it and waved at again, he has it as their hands touch (${each4(q => q.back.met === null ? 'never' : fx(q.back.met))} units apart)`);

// 12. the big words: the letters of the move's word and of the place's name as they are drawn, against his joints and the lines and the edge of his sail, in every frame of a glide begun at once from
// a fresh load, in each view; of one two seconds later; of one on the sheet; of a vault at double size; and of the side course's rope. Which: the frames with something of him under a letter
const WORDY = [['iso'], ['brawler'], ['topdown'], ['threequarter'], ['iso', 'later'], ['iso', 'sheet'], ['brawler', 'double'], ['', 'side']], wordy = await films(WORDY.map(([view, how]) => () => film(how === 'side' ? 'playground/side/wanderer' : 'playground/yard/wanderer/new/' + (how === 'double' ? 'vault' : 'glide'), how => {
  const S = __see, E = My3D2dge, P = __ed.PG, G = __ed.game, I = G.input, U = __ed.UI, side = how === 'side', text = E.font.text, name = E.font.title, R = { frames: 0, named: 0, over: 0, overName: 0, seen: 0, words: [] }; let word = null, title = null, him = [];
  E.font.text = function (g, t, x, y, c, o) { if (t && t === P.said && o && o.outline) { const k = o.scale || 1, w = E.font.width(t) * k; word = [x - w / 2, y, x + w / 2, y + 7 * k]; } return text.apply(this, arguments); };
  E.font.title = function (g, t, x, y, o) { const w = E.font.width(t, { scale: 2 }); title = [x - w / 2, y, x + w / 2, y + 14]; return name.apply(this, arguments); };
  S.each = (r, L, i) => { if (!i) him = []; const rig = side ? P.onSide.rig : P.inYard.rig, at = side ? p => { const w = rig.worldOffset(p), h = P.onSide.hero, a = r.w(h.x, 0, h.z), q = r.view.p(w[0], w[1], w[2]); return [a[0] + q[0], a[1] + q[1]]; } : p => P.onHero(r, p);
    for (const k in rig.J) if (k !== 'bladeDir') him.push(at(rig.J[k])); if (!side && P.inYard.mover.gliding) { const f = ['handL', 'handR'].map(k => P.onHero(r, rig.J[k])); for (const l of L) if (l[0] === '#f4a070' || (l[0] === '#3a2a20' && f.some(q => Math.hypot(l[3] - q[0], l[4] - q[1]) < 2))) for (let k = 0; k <= 8; k++) him.push([l[1] + (l[3] - l[1]) * k / 8, l[2] + (l[4] - l[2]) * k / 8]); } };
  const run = n => { for (let i = 0; i < n; i++) { word = title = null; S.tick(1); const l = U.frame.l, t = U.frame.t, under = b => !!b && him.some(p => p[0] > b[0] + l && p[0] < b[2] + l && p[1] > b[1] + t && p[1] < b[3] + t); if (him.length) R.seen++; if (word) { R.frames++; if (!R.words.includes(P.said)) R.words.push(P.said); } if (title) R.named++; if (under(word)) R.over++; if (under(title) && U.cardT > .34) R.overName++; } };
  if (side) { Object.assign(P.onSide.hero, { x: 1750, z: 64, vx: 0, vz: 0 }); run(20); I.hold('right', true); run(6); I.hold('jump', true); I.hold('up', true); run(180); return R; }
  if (how === 'sheet') P.tool('views'); if (how === 'double') { P.startAs('size', 3); run(20); P.inYard.mover.y = 380; I.hold('move', G.view.groundDirToScreen(0, -1)); for (let i = 0; i < 240 && P.inYard.mover.y > 303; i++) run(1); I.tap('jump'); run(100); return R; }
  I.hold('move', G.view.groundDirToScreen(0, 1)); run(43); I.tap('jump'); run(8); I.tap('jump'); run(200); return R; }, how, view ? '?view=' + view : '', how === 'later' ? 120 : 8)));
const wordyAt = i => WORDY[i].filter(Boolean).join(' ');
check(wordy.every(q => q && q.frames > 60 && q.seen > 100 && !q.over), `the word of a move is never over him or his sail (${wordy.map((q, i) => q && `${wordyAt(i)}: ${q.over ? q.over + ' of ' : 'none of '}${q.frames} frames`).join('; ')})`);
check(wordy.every(q => q && !q.overName) && wordy.slice(0, 4).every(q => q && q.named > 10), `nor is the place's name, unless it is on its way out (${wordy.map(q => q && q.overName).join(', ')} frames of ${wordy.map(q => q && q.named).join(', ')})`);

// 13. the traveller he helps: is he on his feet when it is said
const helped = await film('playground/yard/wanderer/new/kneel', () => { const S = __see, P = __ed.PG, I = __ed.game.input, m = P.inYard.mover, w = () => P.ground('house').works[0], R = { done: null, said: null, up: null }, before = new Set(); Object.assign(m, { x: 200, y: 854, z: 0, vx: 0, vy: 0, facing: 0 }); S.tick(20); I.tap('interact');
  for (let i = 0; i < 420; i++) { S.tick(1); if (R.done === null && w().done >= w().secs) R.done = i; if (R.done === null) before.add(P.said); else if (R.said === null && P.said && !before.has(P.said)) { R.said = i; R.word = P.said; R.stands = P.ground('house').up; } if (R.up === null && P.ground('house').up) R.up = i; } return R; });
check(helped && helped.done !== null && helped.said !== null && helped.stands && Math.abs(helped.said - helped.up) <= 1 && helped.word === await word('say.work.hurt'), `the traveller is on his feet as it is said that he is (${helped && `the work done, ${helped.up - helped.done} frames on he stands, and at ${helped.said - helped.done} it is said: ${helped.word}`})`);
}
if (await part('29')) {
console.log('\n29. the grounds for the moves of hands: the farm, the fair, the row and the ring');
/** in the page, beside __see: __kit.words, every word written on the screen since it was emptied, .shapes, every shape drawn; he, the body that is walked (the yard's, or as in the game the game's own hero); at(x, y, way), put there;
 *  go(x, y), walked there by the stick, as a person would: the steps it took, or -1; key(code, n), a key down for n steps; each(n, f), f at every one of n steps */
const kit = () => {
  const E = My3D2dge, S = __see, P = __ed.PG, I = __ed.game.input, K = window.__kit = { words: [], shapes: new Set() }, text = E.font.text, draw = P.yard.draw, game = P.state().version === 'game';
  E.font.text = function (g, s, ...a) { K.words.push(String(s)); return text.call(this, g, s, ...a); };
  P.yard.draw = function (r) { if (!r.__kit) { const shape = r.shape; r.__kit = true; r.shape = function (id, ...a) { K.shapes.add(id); return shape.call(this, id, ...a); }; } return draw.call(this, r); };
  Object.defineProperty(K, 'he', { get: () => (game ? __ed.ED.hero : P.inYard.mover) });
  K.each = (n, f) => { for (let i = 0; i < n; i++) { S.tick(1); f(i); } };
  K.at = (x, y, way) => { Object.assign(K.he, { x, y, vx: 0, vy: 0 }, game ? {} : { z: 0, vz: 0 }, way === undefined ? {} : { facing: way }); S.tick(3); };
  K.go = (x, y, most = 500) => { let n = 0; for (; n < most; n++) { const m = K.he, dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (d < 6) break; I.hold('move', __ed.game.view.groundDirToScreen(dx / d, dy / d).map(v => v * Math.max(.75, Math.min(1, d / 24)))); S.tick(1); } I.hold('move', [0, 0]); S.tick(8); return n < most ? n : -1; };
  K.key = (c, n = 3) => { I.press(c); S.tick(n); I.release(c); S.tick(1); };
  K.fresh = () => { K.words.length = 0; K.shapes.clear(); };
};
const say29 = Object.fromEntries(await Promise.all(['sign.farm', 'sign.fair', 'sign.row', 'sign.sand_ring', 'thing.club', 'thing.bell', 'thing.rake', 'say.ready.club', 'say.put_back', 'wheel.feelings'].map(async k => [k, await word(k)])));
const GATES = [['farm', 864, 955, 'sign.farm'], ['fair', 1088, 955, 'sign.fair'], ['row', 384, 1319, 'sign.row'], ['ring', 912, 1319, 'sign.sand_ring']], WHO = ['wanderer', 'codex', 'dan'].flatMap(h => ['new', 'game'].map(v => [h, v]));

// 1. each hero in both versions: in by each gate from the lane, its board over it, and the ground awake; the small thing it has; and a thing off each rack for who has a person's hands
const walks = await films(WHO.map(([h, v]) => () => film('playground/yard/' + h + '/' + v, ([GATES, say]) => {
  const S = __see, K = __kit, P = __ed.PG, G = P.ground, I = __ed.game.input, person = P.state().version === 'new' && !!P.inYard.ready, game = P.state().version === 'game', R = { person, game, gates: {}, asleep: GATES.map(([id]) => G(id).awake), errors: 0 };
  for (const [id, x, y, sign] of GATES) { K.at(x, y - 44, Math.PI / 2); K.fresh(); const n = K.go(x, y + 40), board = K.words.includes(say[sign]); R.gates[id] = { board, n, in: K.he.y > y + 30, awake: G(id).awake, others: GATES.filter(q => q[0] !== id && Math.hypot(q[1] - x, q[2] - y) > 500).map(q => G(q[0]).awake) }; }
  // the farm: the trough. By his hand where he has one, and by coming up against it
  const F = G('farm').trough; K.at(F.x, F.y - 40, Math.PI / 2); S.tick(30); const d0 = G('farm'); K.go(F.x, F.y - 4, 60); const d1 = G('farm'); R.knock = [d1.knocks - d0.knocks, d1.rings];
  if (person) { K.at(F.x - 8, F.y + 20, -Math.PI / 2); S.tick(60); R.dipAsk = P.prompt; K.key('KeyE'); let most = 0; K.each(40, () => { most = Math.max(most, G('farm').rings); }); R.dip = [G('farm').dips, most]; }
  // the fair: its tune, and what the stage's boards and lamps make of it; and away from it the tune is gone
  K.at(1216, 1100, -Math.PI / 2); const lit = new Set(); let lamps = 0, top = 0, was = 0; K.each(200, () => { const f = G('fair'); f.glow.forEach((k, i) => { if (k > .5) lit.add(i); top = Math.max(top, k); }); if (f.foot > was) lamps++; was = f.foot; }); const f = G('fair').tune; R.fair = { on: f.on, bpm: f.bpm, beat: f.beat, lit: lit.size, top, lamps };
  // the row: a plate lights under him, and goes dark behind him (he is off each again before the thing beside it has wound up: tools/stations/ailments.mjs has what those do)
  const PL = G('row').plates, a = PL[3], b = PL[4]; K.at(a.x - 30, a.y, 0); S.tick(4); const r0 = G('row'); K.go(a.x, a.y); S.tick(12); const r1 = G('row'); K.go(b.x, b.y); S.tick(10); const r2 = G('row'); R.row = { n: PL.length, dark: Math.max(...r0.k), on: [r1.on, r1.k[3]], next: [r2.on, r2.k[4], r2.k[3]], apart: Math.min(...PL.flatMap((p, i) => PL.slice(i + 1).map(q => Math.hypot(p.x - q.x, p.y - q.y)))) };
  // the ring (once the bell by the fourth plate has let go of his ears): a straw man struck sways and is still again; as in the game two of the game's own dummies stand there and take his skill
  const s = G('ring').straw[0], foes = __ed.ED.foes.filter(m => m.alive && Math.hypot(m.x - s.x, m.y - s.y) < 12); for (let i = 0; i < 400 && K.he.ailing; i++) S.tick(1); K.at(s.x + 22, s.y, Math.PI); S.tick(8); R.dummy = foes.length; if (game) K.he.facing = Math.PI;
  let tip = 0, hurt = false; K.key('KeyJ'); K.each(200, () => { tip = Math.max(tip, G('ring').straw[0].tip); hurt = hurt || !!foes[0] && foes[0].flash > 0; }); const q = G('ring').straw[0]; R.straw = { hits: q.hits, tip, end: q.tip, hurt };
  // the racks
  R.racks = Object.keys(P.racks).filter(k => ['arms', 'music', 'tools'].includes(k)).map(k => { const T = P.racks[k], t = T.things[0]; K.at(t.x + 1, t.y + 15, -Math.PI / 2); S.tick(60); K.fresh(); S.tick(2); const there = K.shapes.has({ club: 'pgClub', bell: 'pgHandBell', rake: 'pgRake' }[t.id]), ask = P.prompt; K.key('KeyE'); S.tick(40); K.fresh(); S.tick(2); const n = P.racks[k].things[0]; return { k, id: t.id, there, ask, his: n.his, ready: P.inYard.ready, gone: !K.shapes.has({ club: 'pgClub', bell: 'pgHandBell', rake: 'pgRake' }[t.id]) }; });
  R.errors = __ed.game.errors.length; return R; }, [GATES, say29], '', 90, kit)));
const who = i => WHO[i][0] + (WHO[i][1] === 'game' ? ' as in the game' : ''), all = f => walks.every((q, i) => q && f(q, i)), told = f => walks.map((q, i) => q && f(q, i)).filter(Boolean).join('; ');
check(all(q => q.asleep.every(a => !a) && Object.values(q.gates).every(g => g.board !== q.game && g.in && g.awake && g.others.every(o => !o))), `each hero in both versions walks in at the four gates, its board over each (as in the game no sign is shown anywhere); a ground wakes as he comes and sleeps while he is far (${told((q, i) => who(i) + ' ' + Object.entries(q.gates).filter(([, g]) => g.board === q.game || !g.in || !g.awake).map(([k]) => 'not ' + k).join(' ')).replace(/ (;|$)/g, '$1')})`);
check(all(q => q.knock[0] === 1 && q.knock[1] >= 1) && walks.filter(q => q && q.person).every(q => q.dipAsk === 'dip' && q.dip[0] === 1 && q.dip[1] >= 1) && walks.some(q => q && q.person), `whoever comes up against the trough sets rings on its water, and a person dips a hand in it (${told((q, i) => who(i) + ' ' + q.knock.join('/') + (q.dip ? ', a hand ' + q.dip.join('/') : ''))})`);
check(all(q => q.fair.on && q.fair.lit >= 3 && q.fair.top > .95 && q.fair.lamps >= 3), `at the fair a tune plays, and the stage's boards light with its notes and its lamps with the beat (${told((q, i) => who(i) + ' ' + q.fair.lit + ' boards, ' + q.fair.lamps + ' beats at ' + q.fair.bpm)})`);
check(all(q => q.row.n === 14 && q.row.apart >= 80 && q.row.dark === 0 && q.row.on[0] === 4 && q.row.on[1] > .95 && q.row.next[0] === 5 && q.row.next[1] > .95 && q.row.next[2] < .3), `fourteen plates, 80 and more apart, each light under his foot and go dark behind him (${told((q, i) => who(i) + ' ' + q.row.on.map(fx).join(' ') + ', ' + q.row.next.map(fx).join(' '))})`);
check(all((q, i) => (WHO[i][1] === 'game' ? q.dummy === 1 && q.straw.hurt && q.straw.hits === 0 : q.dummy === 0 && q.straw.hits >= 1 && q.straw.tip >= 7 && q.straw.end === 0)), `a straw man struck leans away, sways and is still again; as in the game a training dummy stands in his place and takes the blow (${told((q, i) => who(i) + (WHO[i][1] === 'game' ? (q.straw.hurt ? ' the dummy' : ' nobody') : ' ' + fx(q.straw.tip) + ' degrees'))})`);
check(all(q => q.racks.length === 3 && q.racks.every(r => r.there && (q.person ? r.ask === r.id && r.his && r.ready === r.id && r.gone : r.ask === null && !r.his && !r.gone))), `off each rack a person takes what hangs there, and its peg is empty; for the others, and as in the game, it hangs there and is not offered (${told((q, i) => who(i) + ' ' + q.racks.map(r => r.ask + (r.his ? ' his' : '')).join(', '))})`);
check(all(q => !q.errors), 'and the page has met no error');

// 2. what he has off a rack, by the keys: the club cuts and guards; put back at its place, by a slot, by another thing; the bell rings; the rake rakes for as long as the button is held
const [rk] = await films([() => film('playground/yard/wanderer/new/arms', say => {
  const S = __see, K = __kit, P = __ed.PG, I = __ed.game.input, m = P.inYard.mover, Y = () => P.inYard, J = () => Y().rig.J, his = () => Object.values(P.racks).flatMap(T => T.things).filter(t => t.his).map(t => t.id).join(), R = {}, weapon = () => Y().rig.o.weapon;
  const take = (rack, i = 0) => { const t = P.racks[rack].things[i]; K.at(t.x + 1, t.y + 15, -Math.PI / 2); S.tick(20); K.key('KeyE'); S.tick(45); };
  R.first = [Y().ready, weapon()]; K.fresh(); take('arms'); R.club = { ready: Y().ready, weapon: weapon(), said: P.said, sheathed: m.sheathed, his: his(), ask: P.prompt }; K.fresh(); S.tick(2); R.name = K.words.filter(w => w.includes(say['thing.club'])).length;
  K.at(866, 1472, 0); I.press('KeyJ'); S.tick(3); I.release('KeyJ'); S.tick(4); R.cut = [!!Y().blade.state || !!m.blow, Y().ready]; S.tick(60); I.press('KeyK'); S.tick(20); R.guard = [!!m.guarding, !!m.sheathed]; I.release('KeyK'); S.tick(20);
  take('arms'); R.back = { ready: Y().ready, his: his(), said: P.said, weapon: weapon() };   // (the same button at its peg)
  take('arms'); K.key('Digit1'); S.tick(30); R.slot1 = [Y().ready, his(), weapon(), m.sheathed]; take('arms'); K.key('Digit3'); S.tick(40); R.slot3 = [Y().ready, his()]; K.key('KeyJ'); S.tick(30); R.after3 = [Y().ready, m.sheathed];   // (put away, and the next press draws the sword)
  take('arms'); take('music'); R.other = [his(), Y().ready, weapon(), m.sheathed]; S.tick(40);
  const hand = () => J().handR[2] - J().shR[2]; R.bell = { down: hand() }; K.key('KeyJ'); let up = -99; K.each(60, () => { up = Math.max(up, hand()); }); R.bell.up = up; R.bell.k = P.hands.inHand.k; S.tick(60);
  take('tools'); K.at(800, 1130, 0); I.press('KeyJ'); S.tick(30); const x0 = m.x; I.hold('right', true); S.tick(60); R.rake = { on: !!m.does('sweep'), far: Math.hypot(m.x - x0, m.y - 1130), k: P.hands.inHand.k, id: P.hands.inHand.id }; I.hold('right', false); I.release('KeyJ'); S.tick(3); R.rake.off = !m.does('sweep'); S.tick(30);
  K.at(P.racks.tools.things[0].x, P.racks.tools.y + 60, 0); K.key('KeyN'); S.tick(40); R.codex = [P.state().hero, his()]; P.hero('wanderer'); S.tick(40); R.home = [Y().ready, his(), weapon()];   // (another hero comes, no person: what this one had is on its rack, until he is back)
  R.errors = __ed.game.errors.length; return R; }, say29, '', 90, kit)]);
check(rk && rk.first.join() === 'sword,swordbow' && rk.club.ready === 'club' && rk.club.weapon !== 'swordbow' && rk.club.said === say29['say.ready.club'] && !rk.club.sheathed && rk.club.ask === 'hang_back' && rk.name >= 1, `the use button at the rack takes the club: his figure holds it, a word says so, and the legend names it (${rk && [rk.club.ready, rk.club.weapon, rk.club.ask, rk.name].join(', ')})`);
check(rk && rk.cut.join() === 'true,club' && rk.guard.join() === 'true,false', `it cuts as the sword does, and guards (${rk && [...rk.cut, ...rk.guard].join(', ')})`);
check(rk && rk.back.ready === 'away' && rk.back.his === '' && rk.back.said === say29['say.put_back'] && rk.back.weapon === 'swordbow' && rk.slot1.join() === 'sword,,swordbow,false' && rk.slot3.join() === 'away,' && rk.after3.join() === 'sword,false', `it goes back by the same button at its peg, by the first slot, and by the third, after which a press of the attack button draws the sword (${rk && [rk.back.ready, ...rk.slot1, ...rk.slot3, ...rk.after3].join(', ')})`);
check(rk && rk.other.join() === 'bell,bell,swordbow,true' && rk.bell.k === 1 && rk.bell.down < -4 && rk.bell.up > 2, `another thing taken, the club hangs on its rack again; a press rings the bell over his shoulder (his hand from ${rk && fx(rk.bell.down)} to ${rk && fx(rk.bell.up)})`);
check(rk && rk.rake.on && rk.rake.far > 20 && rk.rake.id === 'rake' && rk.rake.k === 1 && rk.rake.off, `the attack button held, he rakes as he walks (${rk && fx(rk.rake.far)} along), and let go he is done`);
check(rk && rk.codex.join() === 'codex,' && rk.home.join() === 'rake,rake,swordbow' && !rk.errors, `the next hero has nothing of it, and back again he has it still (${rk && [...rk.codex, ...rk.home].join(', ')})`);

// 3. the gestures' wheel, its second page: by the keys and by a pad, on which the guard waits meanwhile; and his bare fists for a guard
const [wh] = await films([() => film('playground/yard/wanderer/new/gestures', say => {
  const S = __see, K = __kit, P = __ed.PG, I = __ed.game.input, m = P.inYard.mover, Y = () => P.inYard, W = () => Y().wheels.gestures, R = {}; S.tick(180);
  const open = c => { I.press(c); S.tick(30); return W().open; }, ids = () => W().items.map(i => i.id).join();
  for (const [who, hold, turn, first] of [['keys', 'Digit3', 'Tab', 'Digit1'], ['pad', 'Pad13', 'Pad4', 'Pad12']]) {
    const q = R[who] = { open: open(hold), says: ids() === P.hands.says.join() }; I.press(turn); S.tick(8); q.guard = !!m.guarding; I.release(turn); S.tick(2); K.fresh(); S.tick(2); q.page = P.hands.page; q.feels = ids() === P.hands.feels.join(); q.title = K.words.includes(say['wheel.feelings']);
    const turned = () => { I.press(turn); S.tick(3); I.release(turn); S.tick(2); return P.hands.page; }; q.ease = [turned(), ids() === P.hands.eases.join()].join(); q.again = turned(); turned();
    I.press(first); S.tick(3); I.release(first); S.tick(2); I.release(hold); S.tick(4); q.made = Y().gesture; q.shut = [W().open, P.hands.page]; S.tick(120);
  }
  // put away, his fists are his guard and nothing is drawn; the sword in hand it is the sword; the bow in hand none
  const guard = slot => { K.key(slot); S.tick(60); const was = !!m.sheathed; I.press('KeyK'); S.tick(25); const r = [Y().ready, !!m.guarding, was, !!m.sheathed]; I.release('KeyK'); S.tick(25); return [...r, Y().ready].join(); };
  R.sword = guard('Digit1'); R.bow = guard('Digit2'); R.fists = guard('Digit3');
  R.errors = __ed.game.errors.length; return R; }, say29, '', 90, kit)]);
for (const k of ['keys', 'pad']) check(wh && wh[k].open && wh[k].says && wh[k].page === 1 && wh[k].feels && wh[k].title && wh[k].ease === '2,true' && wh[k].again === 0 && wh[k].made === 'joy' && wh[k].shut.join() === 'false,0' && !wh[k].guard, `the gestures' wheel held open, ${k === 'keys' ? 'Tab turns' : 'a pad\'s left shoulder turns'} it to what he feels, to what he does at ease and back, the second page's first entry is made from there, and it opens at its first page the next time${k === 'pad' ? '; he raises no guard meanwhile' : ''} (${wh && JSON.stringify(wh[k])})`);
check(wh && wh.sword === 'sword,true,false,false,sword' && wh.fists === 'away,true,true,true,away' && wh.bow === 'bow,false,true,true,bow' && !wh.errors, `the block button with the sword put away is a guard of his bare fists, and leaves it away (${wh && [wh.sword, wh.fists, wh.bow].join(' | ')})`);

// 4. Keys & help names what it left out, in both places; and at each address of the four grounds, whoever brought it, no line's id is on the screen (what each block has to give: tools/hands/yard.mjs)
const helps = await films(['playground/yard/wanderer/new', 'playground/side/wanderer'].map(h => () => film(h, () => { const rows = __ed.PG.helpGroups().flatMap(g => g[1]); return rows.map(r => r[0] + ': ' + [].concat(r[1]).join('+')); })));
const names29 = Object.fromEntries(await Promise.all(['spinjump', 'triple', 'sideflip', 'side.long', 'side.backflip', 'wheel_page'].map(async k => [k, await ev(k => My3D2dge.t('playground.help.' + k), k)])));
const row29 = (i, k) => helps[i] && helps[i].some(r => r.startsWith(names29[k] + ': ') && r.length > names29[k].length + 2);
check(['spinjump', 'triple', 'sideflip', 'wheel_page'].every(k => row29(0, k)) && ['spinjump', 'triple', 'sideflip', 'side.long', 'side.backflip'].every(k => row29(1, k)), 'Keys & help has the spin jump, and on the side course the triple, the long jump, the backflip and the side flip, each with its keys');
const [lines] = await films([() => film('playground/yard/wanderer/new/farm', () => {
  const S = __see, K = __kit, P = __ed.PG, bad = [], ST = P.stations.filter(q => q.spot);
  for (const Q of ST) { P.spot(Q.id); S.tick(8); K.fresh(); S.tick(120); for (const w of new Set(K.words)) if (/^\W*playground\./i.test(w)) bad.push(Q.id + ' shows ' + w); }
  return { bad, n: ST.length };
}, null, '', 60, kit)]);
check(lines && lines.n >= 12 && !lines.bad.length, `at each address of the four grounds all that is written on the screen is words (${lines && lines.n} of them${lines && lines.bad.length ? ': ' + lines.bad.join('; ') : ''})`);

// 5. the fair's tune gives the yard back what it had: silence where the page was opened at an address, the Gallery's song where he came from there
const [tn] = await films([() => film('playground/yard/wanderer/new/stage', () => { const S = __see, K = __kit, A = __ed.game.audio, src = () => (A.song ? A.song.src : null), R = {}; S.tick(60); R.here = !!src(); __ed.PG.spot('gestures'); S.tick(100); R.gone = src() === null; const own = { title: 'test', bpm: 100, tracks: [{ wave: 'sine', notes: 'C4 . E4 .' }] }; A.music(own); S.tick(20); R.own = src() === own; __ed.PG.spot('stage'); S.tick(100); R.fair = !!src() && src() !== own; __ed.PG.spot('gestures'); S.tick(100); R.back = src() === own; return R; }, null, '', 90, kit)]);
check(tn && tn.here && tn.gone && tn.own && tn.fair && tn.back, `as he leaves the fair the yard has its own music again, or none (${JSON.stringify(tn)})`);
}
await browser.close();
if (asked.size) problems.push(`no such part: ${[...asked].join(', ')}`);
console.log(problems.length ? `\n${problems.length} PROBLEMS:\n  ` + problems.join('\n  ') : `\nall ${seen.length} checks passed`);
process.exit(problems.length ? 1 : 0);
