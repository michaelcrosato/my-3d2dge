// The closing check of the hands' plan (docs/HANDOFF-HANDS.md): is everything the engine can do to be seen in the Playground? The owner's first question had two halves, what is missing, and what is there and shown nowhere: this holds the second for good. It reads the engine's own lists
// (E.ACTIONS, E.REACTIONS, E.MOVES, E.FIXTURES, E.GESTURES, E.AILMENTS, E.TOOLS, E.MOODS, E.BEASTS, every weapon, off hand and thing a hand can hold) and the page's (its stations, its wheel, what he can have ready), and every name has to have a place: a station with an address
// (#playground/yard/wanderer/new/<station>), an entry of the gestures' wheel, a thing on a rack, or a reason why not, in words. A name that has none fails, and so does a place that is not there. (That each action also plays on the bench, by its name, is part 28 of tools/ed-playground-test.mjs. What a
// station shows, its own suite holds it to: tools/stations/.)
// A NEW NAME in the engine: give it a station, and a word in YARD below beside that station's others; or a line in WHY.
//   YARD, SIDE   a station of the yard, or of the side course: the names to be seen there, by kind (a: actions, r: reactions, m: moves, f: fixtures, b: beasts, w: what a hand holds: weapons, off hands, things)
//   COMES        what was being built beside this check when it was written: whose it is, and the station it was to have. Where that station is on the page, the name is shown there; where it is not yet, it is told as still to come, and does not fail. When all of them are there, fold the lines into YARD and empty the list
//   WHY          shown at no station, and why
// Usage: node tools/build.mjs, then node tools/yard-names-test.mjs [--file <a built page>] [--list: every name with its place]
import { readFileSync } from 'node:fs';
import { createContext, runInContext } from 'node:vm';
import { game, check, done } from './hands/lib.mjs';

const YARD = {
  // the yard
  bonk: { a: 'bonk roll' }, kerb: { a: 'stumble' }, rink: { a: 'slip' }, coals: { a: 'hotFoot burning' }, drill: { a: 'hurt getUp', r: 'hurt' }, drops: { a: 'offEdge', r: 'land' }, hills: { r: 'slope' }, grip: { a: 'kickOff slipHand' }, bank: { a: 'plunge' }, dive: { a: 'swimPitch surface' },
  beams: { a: 'headHit hipSlide', r: 'headHit' }, ladders: { a: 'rungs climbSlide overTop' }, vault: { a: 'overWall vault' }, slide: { a: 'slideOn' }, measure: { a: 'climbUp' }, cliff: { a: 'climbJump' }, terrace: { a: 'hopDown' }, takedown: { a: 'takedown', m: 'thrust overhead' }, wind: { a: 'faceArm', r: 'brace' }, sidle: { a: 'sidle' }, squeeze: { a: 'squeeze' },
  carry: { a: 'give receive', w: 'lantern' }, aim: { a: 'aimBow aimThrow', w: 'bow' }, cart: { a: 'seat' }, setdown: { a: 'carryArms' },
  // the street, the house and the cottage
  bump: { a: 'bump mood' }, startle: { r: 'startle' }, lookback: { a: 'lookBack' }, guard: { a: 'parry', r: 'guardHit' }, cover: { a: 'cover peek peekUp', m: 'throw' }, handwork: { a: 'opPress opFlip opTurn opCrank opKey opRattle opStamp', f: 'button switch valve crank lock plate drawers' }, door: { a: 'opPush', f: 'door' }, pull: { a: 'opDraw', f: 'gate' }, hatch: { a: 'opLift', f: 'hatch' },
  read: { a: 'read examine' }, kneel: { a: 'work' }, meal: { a: 'eat drink' }, drawers: { a: 'opPull reach' }, cupboard: { f: 'cupboard' }, candle: { f: 'candle' }, hearth: { f: 'hearth' }, curtains: { a: 'opPart', f: 'curtains' }, blind: { a: 'opRoll', f: 'blind' }, window: { f: 'casement sash' }, hide: { f: 'wardrobe' }, pump: { f: 'pump' }, lean: { a: 'leanTop leanWall' }, knock: { a: 'rap' },
  hands: { a: 'carryHand opShoulder' }, sneak: { a: 'listen opSlide', f: 'slider' }, sweep: { a: 'sweep' }, bed: { a: 'lie' },
  // the ring
  thrower: { a: 'splat tumble scramble turnOver lowHit' }, straw_knight: { a: 'dieBy crumple' }, finish: { a: 'pair paired boot runThrough ram cutDown pin seize heave hurl shoulderThrow fell headsTogether borne' }, five_cuts: { a: 'coil', m: 'slash backslash spin cut backcut roundcut lance launcher cleave skycut skewer' }, fists: { m: 'lead straight swing wallop boot legsweep skykick wheelkick risesweep' },
  arms: { m: 'offslash scissor torchthrust torchsweep dashcut', w: 'shield blade torch' }, quick_step: { a: 'stepBack stepAside stepIn sway' }, charge: { a: 'charging' }, shieldman: { a: 'recoil', m: 'shieldbash' }, guns: { a: 'aimGun reload span', w: 'gun rifle crossbow' }, staff: { w: 'staff' }, low_wall: { a: 'leanOut leanUp' },
  // the row
  coil: { a: 'shocked' }, lamp: { a: 'blinded' }, magnet: { a: 'lifted' }, bell: { a: 'deafened' }, scarecrow: { a: 'afraid' }, web: { a: 'stuck tearFree' }, whirl: { a: 'thrownOpen dizzy' }, vent: { a: 'breakOut cold', l: 'frozen' }, mushroom: { a: 'sick' }, gas: { a: 'coughing' }, toadstools: { a: 'entranced asleep wakeUp' }, spring: { a: 'wet' }, fire: { a: 'hot warm' }, stare: { l: 'petrified' }, perch: { a: 'tottering' },
  // the fair and the farm
  stage: { a: 'groove jig whirl hopak round' }, music: { a: 'lute pipe drum horn', w: 'lute pipe drum horn' }, stand: { a: 'carryHigh', w: 'flag umbrella' }, crowd: { a: 'attend' }, garden: { a: 'pour scatter', w: 'can bag' }, tools: { w: 'hoe' }, horse: { b: 'horse' },
  // the green, and what was made with it
  nine_pins: { a: 'bowl' }, hole: { a: 'club putter', w: 'club putter' }, pitcher: { a: 'bat overarm', w: 'bat' }, catch: { a: 'catch faceTo' }, keeper: { a: 'save cartwheel', m: 'kick', w: 'bubbles' }, whitewash: { a: 'workFace', w: 'brush' }, desk: { a: 'write', w: 'quill' }, spyglass: { a: 'spyglass', w: 'spyglass' }, old_door: { a: 'kickIn carryTrophy aloft unearth offer accept', f: 'chest', w: 'trophy' },
  quake: { r: 'jolt' }, sail: { a: 'sail' }, breath: { a: 'drowning drowned ashore', w: 'cane' }, over_wall: { a: 'pounce', b: 'deer wolf' },
  strong_man: { a: 'seized seizing bearHug slam tackle choke lull lock clash overpower breakFree mount bucks swats dismount thrownOff taunt gather burst kindle pullFree dashCut begging praying douse', m: 'jab cross hook uppercut haymaker elbow kick roundhouse sweep flyingkick knee axekick twohand claw bash cast rising plunge', w: 'sword buckler book bucket' }
};
const SIDE = {};
const COMES = {
  'the farm and the works (A7, A8)': {
    logs: { a: 'axe', w: 'axe' }, stakes: { a: 'hammer', w: 'hammer' }, meadow: { a: 'scythe net', w: 'scythe net' }, hound: { a: 'spade', b: 'hound', w: 'spade' }, turnips: { a: 'pullUp hoe pick', w: 'pick' }, apples: { a: 'shakeIt' }, beasts: { a: 'pet coax carryCradle', b: 'cat boar sheep cow hen' },
    pillar: { a: 'topple', f: 'pillar' }, upend: { a: 'upend', f: 'trestle' }, mill: { a: 'haul', f: 'chain' }, rope: { a: 'tug', w: 'rope' }, hens: { a: 'bear', f: 'portcullis' }, ram: { a: 'holdShut' }, well: { a: 'winch', f: 'windlass' }, wheel: { f: 'greatwheel' }, capstan: { a: 'capstan', f: 'capstan' }, coal: { a: 'cart', f: 'handcart' }, alley: { a: 'trundle', f: 'boulder cask' }
  },
  'ways, and friends (A9, A10)': {
    wall_run: { a: 'wallRun wallDrop climbAside' }, two_steps: { a: 'wallUp' }, far_bars: { a: 'bar bars' }, runners: { a: 'board skate sledge' }, hook: { a: 'hook hookThrow hookPull hookHaul hookReel' }, fallen: { a: 'prone fallen' }, hurt_road: { a: 'helpUp pickUp layDown' }, two_mugs: { a: 'clink', w: 'mug' }, greet: { a: 'highFive hug handshake' }, leg_up: { a: 'legUp haulUp' }, throw_on: { a: 'fling' }, rope: { a: 'ropeDown' }
  },
  'the side course (A11)': { 'side come_in': { a: 'goIn' } }
};
const WHY = {
  a: { sheathe: 'the slots: 3 puts the sword away, wherever he is', unsheathe: 'the slots: 1 has it out again', steer: 'every jump with the stick across it, anywhere', wallFlip: 'up a wall and over the head of who has him against it: the game\'s (Emberdeep), where foes do; no wall of the yard has a foe before it', hooked: 'a person torn off his feet by the hook: in the yard it takes crates, pots and slimes, and nobody is hurt' },
  r: { start: 'every start from a stand, anywhere', stop: 'every stop, anywhere' }, m: {}, f: {}, b: {}, l: {}, d: {}, w: { kite: 'a shield of another cut: held and used as the shield on the ring\'s rack is', gem: 'what the chest in the yard has in it, which the page draws itself' }
};
const KIND = { a: 'action', r: 'reaction', m: 'move', f: 'fixture', b: 'beast', l: 'ailment', d: 'mood', w: 'thing in a hand' };

// the engine by itself: on the page the game has added names of its own to its lists
const alone = { console: { log() {}, warn() {}, error() {} } }; alone.window = alone; createContext(alone); runInContext(readFileSync(new URL('../engine/my-3d2dge.js', import.meta.url), 'utf8'), alone);
const E = alone.My3D2dge, H = E.Humanoid, keys = o => Object.keys(o || {}), G = await game({ at: 'playground/yard/wanderer/new/green', keep: true, draw: 0 }), P = G.X.PG, line = id => G.E.t(id) !== id;
const NAMES = { a: keys(E.ACTIONS), r: keys(E.REACTIONS), m: keys(E.MOVES), f: keys(E.FIXTURES), b: keys(E.BEASTS), l: keys(E.AILMENTS), d: keys(E.MOODS), w: [...new Set([...keys(H.weapons), ...keys(H.offs), ...keys(H.things)])] };
for (const g of keys(E.GESTURES)) if (!NAMES.a.includes(g)) NAMES.a.push(g); for (const t of keys(E.TOOLS)) if (!NAMES.a.includes(t)) NAMES.a.push(t);   // (every one of them is an action as well)

// ---- the places
const spots = new Set([...keys(P.spots), ...keys(P.howto && P.howto.yard)]), has = id => (id.startsWith('side ') ? line('playground.howto.side.' + id.slice(5) + '.1') : spots.has(id));
const at = {}, put = (k, n, where) => (at[k + ' ' + n] = at[k + ' ' + n] || []).push(where), odd = [], gone = [], late = [];
const lay = (T, whose) => { for (const [id, K] of Object.entries(T)) { const there = has(id); if (!there && !whose) gone.push(id); for (const [k, list] of Object.entries(K)) for (const n of list.split(' ')) { if (!NAMES[k] || !NAMES[k].includes(n)) odd.push(`${id}: ${KIND[k]} ${n}`); else if (there) put(k, n, '#' + id); else if (whose) late.push([k, n, whose, id]); } } };
lay(YARD); lay(SIDE); for (const [whose, T] of Object.entries(COMES)) lay(T, whose);
for (const W of P.wheel || []) for (const id of W) if (NAMES.a.includes(id)) put('a', id, 'the wheel');
for (const [id, D] of Object.entries(P.make.THINGS)) { if (D.weapon) put('w', String(D.weapon), 'ready: ' + id); if (D.off) put('w', String(D.off), 'ready: ' + id); for (const n of D.does || []) if (NAMES.a.includes(n)) put('a', n, 'ready: ' + id); if (NAMES.w.includes(id)) put('w', id, 'ready: ' + id); }
for (const n of NAMES.l) if (at['a ' + n]) put('l', n, at['a ' + n][0]);   // (an ailment is the action of its name)
for (const n of NAMES.d) put('d', n, 'START AS, and the street');
for (const [k, T] of Object.entries(WHY)) for (const n in T) { if (!NAMES[k].includes(n)) odd.push(`WHY: ${KIND[k]} ${n}`); else put(k, n, 'no station: ' + T[n]); }

// ---- every name
const come = new Set(late.map(([k, n]) => k + ' ' + n)), none = []; let n0 = 0; for (const k in NAMES) for (const n of NAMES[k]) { n0++; if (!at[k + ' ' + n] && !come.has(k + ' ' + n)) none.push(`${KIND[k]} ${n}`); }
if (process.argv.includes('--list')) for (const k in NAMES) for (const n of NAMES[k]) console.log(`${KIND[k].padEnd(16)} ${n.padEnd(14)} ${(at[k + ' ' + n] || ['still to come: ' + (late.find(q => q[0] === k && q[1] === n) || [])[2]]).join(', ')}`);
check(!odd.length, `each name written here is the engine's`, odd.join('; ')); check(!gone.length, `each of the ${keys(YARD).length} stations written here is on the page`, gone.join(', '));
check(!none.length, `each of the engine's ${n0} names has a place in the yard, or a reason why not`, none.join(', '));
const by = {}; for (const [k, n, w] of late) if (!at[k + ' ' + n]) (by[w] = by[w] || []).push(n); for (const w in by) console.log(`       still to come with ${w}: ${by[w].join(', ')}`);
if (!late.length && keys(COMES).length) console.log('       (all of them have come: the lines of COMES can go into YARD)');
done();
