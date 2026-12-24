// Where in the Playground each name of the engine's lists is to be seen: the tables, and the ear that hears whether it is. Read by the closing check (tools/yard-names-test.mjs: has every name a place?) and by the stations' own suites
// (tools/stations/lib.mjs, S.shows(): is what this station's row says really played there?). A name written here is a claim, and only the second of the two holds it to be true.
//   YARD         a station of the yard: the names to be seen there, by kind (a: actions, r: reactions, m: moves, f: fixtures, b: beasts, l: ailments, d: moods, w: what a hand holds: weapons, off hands, things). A mood has no row: the check asks the page who walks how
//   COMES        what was being built beside this check when it was written: whose it is, and the station it was to have. Where that station is on the page, the name is shown there; where it is not yet, it is told as still to come, and does not fail. When all of them are there, fold the lines into YARD and empty the list
//   WHY          shown at no station, and why
//   plays()      for a page's visit (tools/ed-page.mjs, early): from the start everything a figure, a beast or a fixture near him really does is kept in window.__played, a Set of 'a save', 'm kick', 'w brush', ...
export const YARD = {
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
  nine_pins: { a: 'bowl' }, hole: { a: 'club putter', w: 'club putter' }, pitcher: { a: 'bat overarm', w: 'bat' }, catch: { a: 'catch faceTo' }, keeper: { a: 'save cartwheel', m: 'kick', w: 'bubbles' }, whitewash: { a: 'workFace', w: 'brush' }, desk: { a: 'write', w: 'quill' }, spyglass: { a: 'spyglass aloft', w: 'spyglass gem' }, old_door: { a: 'kickIn carryTrophy unearth offer accept', f: 'chest', w: 'trophy' },
  quake: { r: 'jolt' }, sail: { a: 'sail' }, breath: { a: 'drowning drowned ashore', w: 'cane' }, over_wall: { a: 'pounce', b: 'deer wolf' },
  strong_man: { a: 'seized seizing bearHug slam tackle choke lull lock clash overpower breakFree mount bucks swats dismount thrownOff taunt gather burst kindle pullFree dashCut begging praying douse', m: 'jab cross hook uppercut haymaker elbow kick roundhouse sweep flyingkick knee axekick twohand claw bash cast rising plunge', w: 'sword buckler book bucket' }
};
export const COMES = {
  'the farm and the works (A7, A8)': {
    logs: { a: 'axe', w: 'axe' }, stakes: { a: 'hammer', w: 'hammer' }, meadow: { a: 'scythe net', w: 'scythe net' }, hound: { a: 'spade', b: 'hound', w: 'spade' }, turnips: { a: 'pullUp hoe pick', w: 'pick' }, apples: { a: 'shakeIt' }, beasts: { a: 'pet coax carryCradle', b: 'cat boar sheep cow hen' },
    pillar: { a: 'topple', f: 'pillar' }, upend: { a: 'upend', f: 'trestle' }, mill: { a: 'haul', f: 'chain' }, rope: { a: 'tug', w: 'rope' }, hens: { a: 'bear', f: 'portcullis' }, ram: { a: 'holdShut' }, well: { a: 'winch', f: 'windlass' }, wheel: { f: 'greatwheel' }, capstan: { a: 'capstan', f: 'capstan' }, coal: { a: 'cart', f: 'handcart' }, alley: { a: 'trundle', f: 'boulder cask' }
  },
  'ways, and friends (A9, A10)': {
    wall_run: { a: 'wallRun wallDrop climbAside' }, two_steps: { a: 'wallUp' }, far_bars: { a: 'bar bars' }, runners: { a: 'board skate sledge' }, hook: { a: 'hook hookThrow hookPull hookHaul hookReel' }, fallen: { a: 'prone fallen' }, hurt_road: { a: 'helpUp pickUp layDown' }, two_mugs: { a: 'clink', w: 'mug' }, greet: { a: 'highFive hug handshake' }, leg_up: { a: 'legUp haulUp' }, throw_on: { a: 'fling' }, rope: { a: 'ropeDown' }
  }
};
export const WHY = {
  a: { sheathe: 'the slots: 3 puts the sword away, wherever he is', unsheathe: 'the slots: 1 has it out again', steer: 'every jump with the stick across it, anywhere', wallFlip: 'up a wall and over the head of who has him against it: the game\'s (Emberdeep), where foes do; no wall of the yard has a foe before it', hooked: 'a person torn off his feet by the hook: in the yard it takes crates, pots and slimes, and nobody is hurt', goIn: 'through a door in the wall behind him, off the level: a side view\'s (E.Platformer), and the yard is seen from above' },
  r: { start: 'every start from a stand, anywhere', stop: 'every stop, anywhere' }, m: {}, f: {}, b: {}, l: {}, d: {}, w: { kite: 'a shield of another cut: held and used as the shield on the ring\'s rack is' }
};
export const KIND = { a: 'action', r: 'reaction', m: 'move', f: 'fixture', b: 'beast', l: 'ailment', d: 'mood', w: 'thing in a hand' };

/** run in the page before its scripts (visit's early, tools/ed-page.mjs): an ear on every figure the game makes, by what it tells itself (rig.events, section 11l) and has in its hands as it is drawn, on the actions of bodies, on what reacts, and on fixtures as they move. What is further from him than 300 units is not
 *  this station's, and is not heard */
export function plays() {
  const saw = window.__played = new Set(), near = b => { const h = window.__F && window.__F.h; return !!h && !!b && Math.hypot((b.x === undefined ? b.px : b.x) - h.x, (b.y === undefined ? b.py : b.y) - h.y) < 300; };
  window.__engineIn = E => {
    const H = E.Humanoid, says = (k, L, n) => { if (typeof n === 'string' && L[n]) saw.add(k + ' ' + n); }, does = n => { says('a', E.ACTIONS, n); says('a', E.GESTURES, n); says('a', E.TOOLS, n); says('l', E.AILMENTS, n); says('m', E.MOVES, n); };
    const over = (C, fn, then) => { const was = C.prototype[fn]; C.prototype[fn] = function (...a) { const v = was.apply(this, a); then(this, a); return v; }; };
    over(H, 'update', (rig, [, s]) => {
      if (!near(rig)) return; for (const e of rig.events || []) if (e.type === 'beat') does(e.name); if (s && s.mood) says('d', E.MOODS, s.mood);
      for (const id of [rig.o.weapon, rig.o.off]) { says('w', H.weapons, id); says('w', H.offs, id); } for (const q of rig._held || []) if (q.k > .5) says('w', H.things, q.id);   // (_held: the things in its hands, as they are drawn)
    });
    over(H, 'react', (rig, [n]) => { if (near(rig)) says('r', E.REACTIONS, n); }); over(E.Beast, 'update', b => { if (near(b)) says('b', E.BEASTS, b.o.kind); });
    over(E.Action, 'update', A => { if (near(A.body || A.o.rig)) does(A.name); });   // (one that has no pose is told to nobody else)
    over(E.Fixture, 'update', X => { if (X.__was !== undefined && Math.abs(X.at - X.__was) > .001 && near(X.solid)) says('f', E.FIXTURES, X.solid.shape); X.__was = X.at; });
  };
}
