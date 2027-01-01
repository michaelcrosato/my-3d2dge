/* =============================================================================
 * A FOE'S BODY: what has hold of it (an act), what it wears, somebody's hands, its flight and the one crash
 *
 * 1. AN ACT is for a monster what startAction is for a hero: one thing at a time has its body (m.act), and lets go of it in one place.
 *      def('foeActs', 'lying', { rank: 3, noMind: true, noPush: true, wear: { rig: () => ({ down: 1 }), blob: () => ({ squash: -.4 }) } });   // the kind, once
 *      foeAct(m, { name: 'lying', dur: 1.2, end(why, m) { if (why === 'done') foeAct(m, { name: 'getting_up', dur: .6 }); } });               // one of it, now
 *    foeAct(m, a)       a begins and is returned: m.act until it ends. One of its own rank or under it ends for it ('act'); null where a higher one has the body
 *    endFoeAct(m, why)  it ends now ('done' when nothing is said). Whoever takes a foe out of what it is in calls this: no field of the foe is left to be cleared
 *    ONE OF THEM (a)    dur: its length, seconds (left out: until it is ended); update(dt, m): each step: true, it goes on, false, it is over, nothing, as dur says; end(why, m): told once,
 *                       however it ended; rig: a Humanoid's words laid over the kind's picture (numbers, strings and true reach the other screens, no list); by: whose hands it is in; any
 *                       flag below, over the kind's (this copy's alone, as all the rest of a: what every copy has to know belongs to the kind)
 *                       It is given t (seconds, by the foe's own clock) and u, how far it is, 0 to 1: t / dur, or what whoever runs it writes there (how high it is held)
 *    WHY IT ENDED       'done'; 'act': another took its place; 'dead'; 'fell': into the dark; 'flew': come down over the dark, and its wings have it again; 'phase': a boss's next; 'level': the
 *                       level is left; 'lost': whoever had it in hand has it no more; or the word it was ended with ('let go', 'flung', and a flight's 'wall', 'thing', 'floor')
 *    A KIND OF THEM     rank      1 at rest, 2 rising, 3 down, 4 in the air, 5 hanging or ridden, 6 in somebody's hands, 7 being finished. Under 4 it is the foe's own doing: chilled
 *                                 it goes slower, stunned or frozen it stands still; from 4 up it is posed every step, under it every other, as a calm body is
 *                                 (A foe still fading in, m.spawnT, has no step yet, and its act waits)
 *                       noMind    no mind, no update of its kind or its affixes, no guard. It begins by stopping what it was about (foeStops). Its speed dies away as a stunned
 *                                 foe's does: an act that drives it writes m.vx, m.vy each step. (A boss's own body and its arena go on. The Wyrm's height is no part of that: it
 *                                 stays where it was, and an act that lifts it, holds it up or lets it sink writes m.hz)
 *                       noPush    no hero, no neighbour and no blow shoves it
 *                       noFall    nothing pulls it down, nor into a pit. (Without it whatever is off the floor when its mind stops comes down: a slime out of its hop, a bat out of the air)
 *                       noFlinch  a blow hurts it, and neither staggers nor shoves it
 *                       noTarget  no hero's aim, no autopilot and no power that looks for a foe picks it (aimable; whoever gathers foes to choose among them asks eachAimed, 10-combat.js)
 *                       noHit     blows pass it by, and what eats at its life waits (EXE_grace: except a body that hits it)
 *                       placed    its place is somebody else's to write (its holder's, an E.Action's): nothing of its own step moves it
 *                       room      (on the act itself, 0 to 1) how much of its own room it takes: a hero and its neighbours are kept off it by that share of the way they are else, so that one that
 *                                 gets up among them is put aside by and by, never in one step (foeRoom)
 *                       over      (the kind's alone) in the air it goes over the level's rock, as a pad's arc does; any other body ends at it, however high it is
 *                       keeps(m, by, a)  has it its place still with by, asked each step in place of by's own action (holds: 3): for what clings to him whatever he does, a crawler on
 *                                 his back. By's death or going ends it in any case ('lost')
 *                       wear      its picture, by the kind of body (2): (m, u, a) => words;  at(m, by, a) => [x, y, z, facing]: where the one who has it has it
 *                       update(dt, m, a, all), end(why, m, a): of every act of the kind (its own come after). dt is less for one that is chilled and 0 for one that stands stunned; all is the step with nothing
 *                                 taken off. An act goes by these two and never by game.time, which runs on while a panel holds the world still
 *                       land(m, a): each time it comes down on a floor; struck(hit, m, a): each time a blow has hurt it (an act may bring its own in place of the kind's)
 *                       show(dt, m, a): what every copy of a shared world does by itself while it lasts (dust, sparks, a sound): no rule in it
 *                       top       so high a shot still meets it, however low the rest of it is (hands on a lip: 48b-hands-b.js, fingers)
 *                       stands(m, a)   how much of its height it has meanwhile, 0 to 1 (foeStands, 30-foe-falls.js); both: whoever has it in this act (by) is drawn with it, in one picture (HLD_whom, 34a-holds.js)
 *    There are: finished (23-executions.js), held, thrown (3), launched (a pad's: 47-mechanics-b.js).
 *
 * 2. WHAT IT WEARS is worked out in one place, foeWears(m), each time its body is posed: rows laid one over the other by rank, each for the bodies it has words for.
 *      def('foeWears', 'afraid', { rank: 50, when: m => !!m.st.fear, rig: (m, s) => ({ pose: 'cheer', expr: 'shout' }), blob: (m, s) => ({ squash: .2, squint: true }) });
 *    when(m): is it on. Then by the kind of its body (m.build), over what it wears so far (s): rig, an E.Humanoid (the words of 18-characters.js' body contract); blob, an E.Blob
 *    ({ squash, squint, look, flap, walk, hang }); crawler ({ crouch, rear, fang, lunge, hurt, curl, dash, splay, kick, flip }, 0 to 1; shut: its eyes); worm ({ hz, jaw, sway, writhe }); eye ({ look, charge }).
 *    There are: stagger 10, blow 20, own 30 (what its mind says: m.rigState; a beast's own, m.blobState and m.bp, is the ground it all lies on), act 90. A status goes between 40 and 80.
 *    A new picture is a row, never a branch in animFoe and never a word written into m.rigState from outside its mind.
 *    A NEW KIND OF BODY (a wolf) says its kind, asks foeWears(m) in its update, and gets the words of the rows that have some for it (wolf: (m, s) => words) over its own: bare(m, still) => words, beside
 *    its kind, what its mind says of it (still: an act has the mind, and it says nothing); with no bare, over none at all. It may be held or thrown once it has words there:
 *    REG.foeActs.held.wear.wolf = (m, u) => words, and the same for thrown.
 *    FROZEN SOLID (m.st.freeze) a body is not posed, whatever is on: it keeps the shape it was caught in. An act tips it over in that shape, by its word down alone.
 *    ITS PRICE. A plain pose costs 35 microseconds a body, a held one (E.Humanoid.pose('sprawl', fn), worn as { pose: 'sprawl' }) 41, a word that an entry of E.ACTIONS answers 78 to 102. So a
 *    crowd wears held poses (rig), and words of that sort go under near, (m, s) => words (in an act's wear (m, u, a)), for the dozen foes nearest a hero alone (foeNear). A calm body is posed every other step: keep it so.
 *
 * 3. IN SOMEBODY'S HANDS
 *    holdFoe(m, by, o)  by, a hero or a foe, takes hold of m: the act 'held' (or o.act: a kind of rank 6 with its own at and wear), o's fields on it (end, rig, flags); null where he may not
 *                       What it was about is over: its blow, its turn to attack, its warnings on the floor. By's own action says so for as long as he has it, holds: m, or [m, n] for two at
 *                       once (a hero's h.act; a foe's m.sp, m.pat or m.act): the first step it does not, or he is gone or slain, the foe is let go ('lost'), so nobody has to think of
 *                       every way an action ends.
 *                       He writes a.u: 0 it stands before him at his hands, 1 it lies across them over his head (his own words: rig: { hold: [ahead, up, 5, 8] }). Its place follows his
 *                       hands, worked out when everybody has moved and been posed: it never trails. Its statuses go on, blows reach it; slain there, end says 'dead'.
 *    holdNot(m, by, o)  why he may not: 'gone' (dead, falling, not here yet), 'boss', 'heavy' (over o.mass: 2.5), 'under' (out of reach: under the floor, blinked away), 'taken',
 *                       'body' (the act has no picture for its kind of body); '' he may
 *    letGoFoe(m, o)     he lets go: in the air it falls, on the floor it stands, staggered o.stun (.3 s), on open floor beside him where it would be in a wall or over a pit
 *                       (o.drop: over the pit he meant). o.vx, vy, vz: with a push. False where he has nothing to let go of: a carry's end() may always call it, even as the one it had
 *                       is being finished (exeStart, 23-executions.js)
 *    flingFoe(m, o)     it flies: { by, ang, speed 240, up 60 } or { by, to: [x, y], up }, from where it is, the act 'thrown', o's end, rig, spin (11 a second) and flags on it (o.act: another
 *                       kind, that flies as it does: Object.assign({}, REG.foeActs.thrown, { wear })). Whoever it meets it strikes, by the numbers o.hits (FOE_FLING), in the name of by, and
 *                       falls before one that does not give way; it ends at a wall ('wall'), at a thing that stops it ('thing'), at rest on the floor ('floor') or in the dark ('fell'), for
 *                       by too. Null where it is not to be had. The level's rock stops it however high it is (FOE_ROCK); over a low wall or a thing it passes if it is higher, and where it
 *                       comes down on one it breaks on it and hops off its side; in water it splashes, and is out on the bank
 *    BUS                'seized' { m, by }, 'freed' { m, by, why }, 'hurled' { m, by, ang, speed }, each with x, y and h: the hero whose doing it is (by, or whose by is), or null
 *
 * 4. THE CRASH. Whatever flies or slides, thrown, off a pad, over ice or kicked, meets the world in one place, and each brings its own numbers.
 *    foeCrash(m, o)     into: 'wall', 'foe', 'hero', 'thing' or 'floor'; who: the foe, the hero or the thing; by: whose doing it is; ang: the way it went. Then, in this order:
 *                       own: the hit it takes, and hit: what who takes (a foe or a hero is struck before it hurts itself); round: [r, u => hit], who stands about (foes and things);
 *                       heroes: [r, h => hit]; look: a word of foeCrashFx or a function (x, y, z) (left out: into); keep: the share of its speed it has left (under 0: thrown back)
 *                       A hit may be a function, called as it lands. shown: the hero whose own copy of a shared world runs this too, and has shown it (a throw's)
 *                       indirect: the blow came from the world or a power. Every hit from it keeps that fact, even when the next body goes sliding.
 *                       BUS 'crashed' { m, by, h, into, who, x, y, ang, speed, indirect }
 *    A thing answers with its own onHit (hitThing): a keg lights, a nest is struck, a rime crystal bursts, a pylon charges, a vent goes off, a lantern swings, an altar drinks, an egg and
 *    a cocoon break, a chest opens. Its hit has the tag 'body'. foeThing(m, ux, uy) finds the solid one in its way; t.top is how high it stands (thingTop: FOE_TOPS for the old ones, else 16): what
 *    flies over that misses it.
 *
 * On the wire (98-net.js) an act is its kind, how far it is and whose hands it is in; each copy works out picture and place from that, so wear and at read m, u and by, never a field of the host's own.
 * ============================================================================= */
const FOE_FLAGS = ['noMind', 'noPush', 'noFall', 'noFlinch', 'noTarget', 'noHit', 'placed'];
/** act a ({ name: a kind of def('foeActs'), ... }) takes foe m's body: a, or null where one of a higher rank has it */
function foeAct(m, a) {
  const S = REG.foeActs[a.name]; if (!S) { E.warn('ed:act:' + a.name, 'EMBERDEEP: no foe act "' + a.name + '" (def(\'foeActs\', ...): 30-foe-acts.js)'); return null; }
  const rank = a.rank || S.rank || 1; if (!m.alive || (m.act && m.act.rank > rank)) return null;
  if (m.act) endFoeAct(m, 'act'); if (m.act || !m.alive) return null;   // (its end has begun another, or was the end of the foe)
  a.spec = S; a.rank = rank; a.t = 0; if (a.u === undefined) a.u = 0; a.n = m.actN = ((m.actN || 0) + 1) % 10000;
  for (const k of FOE_FLAGS) if (a[k] === undefined) a[k] = !!S[k];
  if (a.noMind) foeStops(m, a);
  return (m.act = a);
}
/** what has foe m's body lets go of it, for this reason: true where something had it */
function endFoeAct(m, why = 'done') {
  const a = m.act; if (!a) return false; m.act = null; if (a.net) return true;   // (a shared world's stand-in: the host's copy tells its end)
  if (a.spec.end) a.spec.end(why, m, a); if (a.end) a.end(why, m); return true;
}
/** whatever foe m was about is over: its blow, its special, its plan and its turn to attack, a blink half way, a pattern (a boss's), and every warning it has on the floor. A mind
 *  that keeps more (a rite, a swelling, a state it could never leave) clears that itself: stops(m, a), beside its update (a: the act that takes it, or null) */
function foeStops(m, a = null) {
  for (const f of ED.fx) if (f.kind === 'tele' && f.owner === m) f.cancelled = true;
  if (m.MON_bl) { m.MON_bl = null; m.fade = undefined; m.untargetable = false; } if (m.sp) m.untargetable = false; if (m.MON_rise) { m.MON_rise = null; m.stunT = 0; }
  if (m.pat) { m.pat = null; m.patT = Math.max(m.patT || 0, .5); }
  m.atk = m.sp = m.plan = m.rigState = null; m.tok = false; m.canFly = !!m.arch.flies;
  foeMindStops(m, a);
}
/** A guest can take the body in hand at once, but does not run the monster's mind.
 *  The host alone cancels its plans, whether interrupted by a grip or by an ailment. */
function foeMindStops(m, a) {
  if (ED.net === 'client') return;
  const A0 = m.arch.ai, mind = typeof A0 === 'function' ? A0 : REG.ai[A0 || 'melee'];
  if (mind && mind.stops) mind.stops(m, a);
}
/** one step of what has foe m's body: the one place it runs (30-monsters-core.js updateFoes; on a client of a shared world, for what its own hero began: 98-net.js) */
function foeActStep(m, dt) {
  const a = m.act, S = a.spec, own = a.rank < 4 ? dt * statusSpeed(m) : dt;
  if (a.by && !foeKept(m, a)) { foeFreed(m, { why: 'lost' }); return; }
  if (a.noMind && !a.placed && !m.air) { const k = Math.exp(-6 * dt * (m.traction === undefined ? 1 : m.traction)); m.vx *= k; m.vy *= k; }
  a.t += own; if (a.dur) a.u = Math.min(1, a.t / a.dur);
  let on = !a.dur || a.t < a.dur; const says = r => { if (r !== undefined) on = !!r; };
  if (S.update) says(S.update(own, m, a, dt)); if (on && a.update && m.act === a) says(a.update(own, m));
  if (!on && m.act === a) endFoeAct(m, 'done'); else if (S.show && m.act === a) S.show(own, m, a);
}
// A portal sets this same depth aside. An independent grip on its lip can wait there.
// Releasing it with the others left a live foe walking and attacking below the floor.
BUS.on('levelEnd', ({ L: L0 }) => {
  const away = ED.savedLevel?.L === L0;
  for (const m of ED.foes) if (m.act && !(away && m.act.spec.waitAtPortal)) endFoeAct(m, 'level');
}, 'global');
/** a BUS event about foe m: with where it was, and h, the hero whose doing it is (e.by, or whose e.by is), or null */
const foeTold = (ev, e) => handsEvent(ev, Object.assign({ h: heroOf(e.by), x: e.m.x, y: e.m.y }, e));   // (71-hands.js: held to its table)
/** may a hero's aim, the autopilot or a power that looks for a foe pick m */
const aimable = m => m.alive && !m.untargetable && !(m.spawnT > 0) && !(m.act && m.act.noTarget);
/** how high the top of its head is over the floor now, as it stands or lies there (foeStands: 30-foe-falls.js. A boss's head is its own size already) */
const foeTop = m => (m.z || 0) + (m.head || 28) * (m.boss ? 1 : m.scale || 1) * foeStands(m);
/** how much of its room foe m takes: 1, or what its act says (room) */
const foeRoom = m => (m.act && m.act.room !== undefined ? m.act.room : m.rams ? 0 : 1);   // (rams: it runs, and nobody's body stops it: 34-fangs.js, the boar)
/** who has what becomes of m now to his name: whoever threw it, else the hero who struck it last, else player 1 */
const foeCredit = m => m.flungBy || (m.hitBy && m.hitBy.team === 'hero' ? m.hitBy : ED.hero);

/* ---------- what it wears ---------- */
const FOE_CLOSE = { t: -1, set: new Set() }, FOE_ROWS = { t: -1, by: {} };
/** is m one of the dozen foes nearest a standing hero, who alone wear what is dear (near). Worked out ten times a second, as it is asked; one that is among them stays until
 *  sixteen are nearer, so that none goes in and out */
function foeNear(m) {
  const C = FOE_CLOSE;
  if (!(Math.abs(game.time - C.t) < .1)) {
    const H = standing(), was = C.set, L0 = []; C.t = game.time; C.set = new Set();
    for (const q of ED.foes) { if (!q.alive) continue; let d = Infinity; for (const h of H) d = Math.min(d, d2(h.x, h.y, q.x, q.y)); L0.push([d, q]); }
    L0.sort((a, b) => a[0] - b[0]); L0.length = Math.min(L0.length, 16); L0.forEach(([, q], i) => { if (i < 12 || was.has(q)) C.set.add(q); });
  }
  return C.set.has(m);
}
/** the rows that have something for this kind of body, the lowest rank first (read anew each step: a crowd asks once a body) */
function foeRows(K) {
  const R = FOE_ROWS; if (R.t !== game.time) { R.t = game.time; R.by = {}; }
  return R.by[K] || (R.by[K] = Object.values(REG.foeWears).filter(W => W[K] || W.any || (W.near && K === 'rig')).sort((a, b) => a.rank - b.rank));
}
/** what the engine's two kinds of body wear with nothing laid over it: its walk, or what a slime's own mind says of it (still: it has none now). A body of its own brings this itself (bare) */
const FOE_BARE = {
  rig: m => ({ x: m.x, y: m.y, z: m.z, vx: m.vx, vy: m.vy, facing: m.facing, hurt: false, air: m.air, attack: null, stance: m.arch.stance, point: false, aim: 1.2, expr: null,
    pose: undefined, down: 0, frozen: 0, shocked: 0, thrownOpen: 0, dizzy: 0, afraid: 0, blinded: 0, sick: 0, coughing: 0, cold: 0, wet: 0, burning: false, skin: undefined, skinK: 1, hitFrom: 0, hitK: undefined }),   // (the words that come and go, at nothing: every body's state is then one kind of object to the browser, and a crowd that ails is posed twice as fast)
  blob: (m, still) => still ? { squash: 0, look: [Math.cos(m.facing), Math.sin(m.facing)], flap: 1 } : m.blobState || { squash: m.air ? .2 : 0, look: (h => [h.x - m.x, h.y - m.y])(AI.target(m)), flap: 1 }
};
/** the words foe m's body is posed by this step: all that is on of the rows of def('foeWears'), one over the other */
function foeWears(m) {
  const K = m.build, bare = m.body && m.body.bare ? m.body.bare : FOE_BARE[K], rig = K === 'rig'; let s = bare ? bare(m, !!m.act && m.act.noMind && !m.boss) : {}, mine = rig || !bare;   // (mine: this call's own to write in. A boss's body goes on under an act)
  for (const W of foeRows(K)) {
    if (!W.when(m)) continue; const w = W.any ? W.any(m, s, K) : W[K] ? W[K](m, s) : null, n = rig && W.near && foeNear(m) ? W.near(m, s) : null; if (!w && !n) continue;
    if (!mine) { s = Object.assign({}, s); mine = true; } if (w) for (const k in w) s[k] = w[k]; if (n) for (const k in n) s[k] = n[k];
  }
  return s;
}
def('foeWears', 'stagger', { rank: 10, when: m => m.stunT > 0 || m.air, rig: m => ({ hurt: true, expr: m.stunT > 0 ? 'wince' : null }) });
def('foeWears', 'blow', { rank: 20, when: m => !!m.atk && !ailsOut(m), rig: m => ({ attack: m.atk.state, point: m.atk.spec.blade === 0 && !!m.rig.o.weapon, expr: m.stunT > 0 ? 'wince' : 'angry' }) });
def('foeWears', 'own', { rank: 30, when: m => !!m.rigState && !ailsOut(m), rig: m => m.rigState });
def('foeWears', 'act', { rank: 90, when: m => !!m.act, any(m, s, K) { const a = m.act, W = a.spec.wear, f = W && W[K], n = K === 'rig' && W && W.near && foeNear(m) ? W.near : null; return Object.assign({}, f && f(m, a.u, a), n && n(m, a.u, a), K === 'rig' ? a.rig : null); } });

/* ---------- in somebody's hands ---------- */
/** does this action (a hero's act; a foe's special, pattern or act) say that it has foe m in hand: holds: m, or a list with m in it */
const actHolds = (q, m) => !!q && (Array.isArray(q.holds) ? q.holds.includes(m) : q.holds === m);
/** has foe m its place still with whoever its act names (by): he is there, on his feet, and what he is doing says so, or, where the kind of act asks for itself, keeps(m, by, a) does */
function foeKept(m, a) {
  const by = a.by, keeps = a.keeps || a.spec.keeps; if (by.alive === false || by.dead || (by.team === 'hero' && !ED.heroes.includes(by) && !ED.allies.includes(by))) return false;
  return keeps ? !!keeps(m, by, a) : actHolds(by.act, m) || actHolds(by.sp, m) || actHolds(by.pat, m);
}
function holdNot(m, by, o = {}) {
  const S = REG.foeActs[o.act || 'held'], a = m && m.act;
  if (!m || !m.alive || m.spawnT > 0 || m.falling || m.fallT > 0) return 'gone'; if (m.boss || m.arch.bossBody || (m.mass || 1) >= 99) return 'boss';
  if ((m.mass || 1) > (o.mass || 2.5)) return 'heavy'; if (m.untargetable) return 'under'; if (a && a.rank >= S.rank && a.by !== by) return 'taken';
  return S.wear && !S.wear[m.build] ? 'body' : '';
}
function holdFoe(m, by, o = {}) {
  if (holdNot(m, by, o)) return null; const a = foeAct(m, Object.assign({}, o, { name: o.act || 'held', by, act: undefined, mass: undefined })); if (!a) return null;
  m.vx = m.vy = m.vz = 0; m.air = false; m.kbT = 0; foeTold('seized', { m, by }); return a;
}
function letGoFoe(m, o = {}) { return !!m.act && m.act.rank < 7 && foeFreed(m, o); }   // (one being finished is its finisher's until his action is over: a carry that ends as he begins lets go of it, and must not take it from him)
/** whoever has foe m (its act's by) has it no more: letGoFoe's o, and why */
function foeFreed(m, o = {}) {
  const a = m.act; if (!a || !a.by) return false; const by = a.by, why = o.why || 'let go' /* not words */; endFoeAct(m, why); if (!m.alive || m.act) return true;   // (slain, or something has it again already)
  if (!o.drop) foeOnFloor(m, by); else if (foeOverPit(m)) m.kbT = Math.max(m.kbT, .1);   // (over the void he meant: the level's collision would set it back on the edge)
  m.vx = o.vx || 0; m.vy = o.vy || 0; m.vz = o.vz || 0; m.air = !m.canFly && (m.z > 0 || m.vz > 0); if (!m.air && !m.canFly) m.z = 0; m.stunT = Math.max(m.stunT, o.stun === undefined ? .3 : o.stun);
  foeTold('freed', { m, by, why }); return true;
}
/** foe m, let go of by `by`, over open floor: where it is if that is so, else round him, else where he stands, else the nearest there is */
function foeOnFloor(m, by) {
  const M = ED.L && ED.L.map; if (!M) return; const T = M.T || 16, ok = (x, y) => M.walkable(Math.floor(x / T), Math.floor(y / T)), put = (x, y) => { m.x = x; m.y = y; }; if (ok(m.x, m.y)) return;
  const R0 = (by.r || 5) + m.r + 2; for (const da of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) { const x = by.x + Math.cos((by.facing || 0) + da) * R0, y = by.y + Math.sin((by.facing || 0) + da) * R0; if (ok(x, y)) return put(x, y); }
  if (ok(by.x, by.y)) return put(by.x, by.y);
  let bd = Infinity, at = null; const cx = Math.floor(m.x / T), cy = Math.floor(m.y / T);
  for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) if (M.walkable(cx + i, cy + j)) { const x = (cx + i + .5) * T, y = (cy + j + .5) * T, d = d2(x, y, m.x, m.y); if (d < bd) { bd = d; at = [x, y]; } }
  if (at) put(at[0], at[1]);
}
/** those whose place is another's to write, once everybody has moved and been posed: each put where its holder has it, and posed there (updateFoes; a client's netFoes) */
function foesInHands(L0, dt) {
  for (const m of L0) {
    const a = m.act; if (!a || !a.placed || !m.alive) continue; const at = a.at || a.spec.at, p = at && a.by ? at(m, a.by, a) : null;
    if (p) { m.x = p[0]; m.y = p[1]; m.z = p[2]; if (p[3] !== undefined) m.facing = p[3]; }
    m.vx = m.vy = m.vz = 0; m.traction = m.speedK = undefined; m.drift = null; if (a.posed !== ED.t) animFoe(m, dt * foeClock(m));   // (a wind, a pull or a shove finds no way of its own to add to. posed: whoever rides it has posed it in this step, before himself: 34a-holds.js)
  }
}
/** between his hands: at u 0 it stands before him, his hands on it, face to face; at 1 it lies on them, across him, its middle over them. A foe's hands are posed only on the screen: off it they
 *  are where its height has them */
function foeInHands(m, by, a) {
  const u = clamp(a.u, 0, 1), f = by.facing || 0, c = Math.cos(f), s = Math.sin(f), S = (m.rig && m.rig.o.size) || m.scale || 1, rig = by.rig && by.rig.hand && (by.team === 'hero' || !OPT.lod || isVisible(by)) ? by.rig : null;
  const L1 = rig ? rig.hand('L') : null, R1 = rig ? rig.hand('R') : null, x = rig ? (L1[0] + R1[0]) / 2 : by.x + c * (by.r + 3) * (1 - u), y = rig ? (L1[1] + R1[1]) / 2 : by.y + s * (by.r + 3) * (1 - u), z = rig ? (L1[2] + R1[2]) / 2 : foeTop(by) * (.55 + .55 * u);
  const lies = m.build === 'rig', out = (1 - u) * m.r * .6, back = lies ? 2.2 * S * u : 0;   // (a body laid flat has its head 14 behind its spot and its feet 10 ahead: its middle over his hands)
  return [x + c * out - s * back, y + s * out + c * back, lerp(by.z || 0, z + (lies ? 1 : -1), u), lies ? E.lerpAng(f + Math.PI, f + Math.PI / 2, u) : f + Math.PI];
}
def('foeActs', 'held', { rank: 6, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true, at: foeInHands,
  wear: { rig: (m, u) => ({ down: u, hurt: true, expr: 'wince' }), blob: () => ({ squash: .2, squint: true }), crawler: (m, u) => ({ curl: .8 * u, fang: 1, hurt: 1 }), eye: () => ({ charge: 0 }) } });

/* ---------- in the air ---------- */
/** what a body does where it lands or strikes, by what it met: own, life, stun: so many of its thrower's hits and that share of its own life, dazed so long; hit, kb, up, daze: what the other
 *  takes; most: so many foes; round: on the floor, who stands so near; keep: the share of its speed left; heavy: the same off a foe that does not give way (a boss, one more than twice and a half
 *  its weight). (The numbers of the three crashes there were: a pad's, the kick's. A caller brings his own) */
const FOE_FLING = { wall: { own: 1.4, life: .12, stun: .9, keep: -.25 }, thing: { own: .6, stun: .5, hit: .9, kb: 60, keep: -.2 }, foe: { own: .3, hit: .9, kb: 215, up: 85, daze: .5, most: 3, keep: .72, heavy: -.25 },
  floor: { own: 1.4, life: .12, stun: .6, round: 20, hit: .8, kb: 150, up: 60, keep: .25 }, hero: { hit: 1.2, kb: 220, keep: .4 } };
function flingFoe(m, o = {}) {
  const giver = o.by || (m.act && m.act.by), by = giver || foeCredit(m), indirect = !giver && HPW_incidental(m), had = !!m.act && !!m.act.by && m.act.by === by; if (had) endFoeAct(m, 'flung');
  if (had && ED.L && ED.L.map && foeWall(m.x, m.y, m.z || 0)) { m.x = by.x; m.y = by.y; }   // (held low into the wall he stands before: it starts from where he is)
  const up = o.up === undefined ? 60 : o.up, z = Math.max(m.z || 0, .5), T = foeAirTime(up, z);
  const ang = o.to ? Math.atan2(o.to[1] - m.y, o.to[0] - m.x) : o.ang || 0, speed = o.to ? Math.hypot(o.to[0] - m.x, o.to[1] - m.y) / T : o.speed === undefined ? 240 : o.speed;
  const a = foeAct(m, Object.assign({}, o, { name: o.act || 'thrown', by: undefined, act: undefined, to: undefined, up: undefined, dur: T, thrower: by, indirect, hits: Object.assign({}, FOE_FLING, o.hits), met: new Set([m, by]), left: 0 })); if (!a) return null;
  m.vx = Math.cos(ang) * speed; m.vy = Math.sin(ang) * speed; m.vz = up; m.z = z; m.air = true; m.kbT = T; m.flungBy = by; foeTold('hurled', { m, by, ang, speed, how: o.how, indirect }); return a;
}
/** The throw and its preview share the arc, the tops of obstacles and the reach of a flying body. */
function foeAirTime(up, z) { const g = 520 * TUNE.gravity; return (up + Math.sqrt(up * up + 2 * g * z)) / g; }
function foeArc(m, dt) { m.vz -= 520 * TUNE.gravity * dt; m.z += m.vz * dt; m.x += m.vx * dt; m.y += m.vy * dt; }
function foeInReach(z, u) { const over = z - (u.z || 0); return over >= -22 && over <= Math.max(22, foeTop(u) - (u.z || 0) - 6); }
const foeKeeps = (m, u, n) => !(u.boss || (u.mass || 1) > 2.5 * (m.mass || 1)) ? n.keep : n.heavy === undefined ? -.25 : n.heavy;
/** k of a thrower's own hits: his weapon's, or a foe's blow */
const flungHit = (by, k) => { const h = heroOf(by); return h ? heroHit(h, k, { el: 'phys', tags: ['aoe'] }).amount : ((by && by.dmg) || 20) * k; };
/** a wall higher than this is the level's own rock, or a house: no body in the air gets over it, however high it is, but one off a pad (the deep's stand 36 to 44 high, its low walls 9 to 12) */
const FOE_ROCK = 24;
/** does the wall at (x, y), if there is one, stop a body that is z high (beyond the map there is none: a level over the void ends in the void) */
const foeWall = (x, y, z) => { const h = ED.L.map.heightAt(x, y); return (h > z + 4 || h > FOE_ROCK) && h < 1e6; };
/** what foe m, in the air, comes down on in this step (dt) before it is at the floor: the low wall or the solid thing its middle is over, the higher of them, as it sinks to the top of it: { top, who: the
 *  thing, or null for a wall }; else null */
function foeFallsOn(m, dt, things) {
  const L0 = ED.L, vz = m.vz - 520 * TUNE.gravity * dt, z = m.z || 0; if (!L0 || !L0.map || vz >= 0) return null;
  const x = m.x + m.vx * dt, y = m.y + m.vy * dt, h = L0.map.heightAt(x, y); let U = h > 0 && h <= FOE_ROCK ? { top: h, who: null } : null;
  for (const t of things || L0.things || []) if (t.solid && !t.dead && !(U && U.top >= thingTop(t)) && Math.hypot(t.x - x, t.y - y) < (t.r || 5) + m.r / 2) U = { top: thingTop(t), who: t };
  return U && z >= U.top - 3 && z + vz * dt < U.top ? U : null;
}
/** foe m has come down on the top of it (U: foeFallsOn's): it hops off by the nearest side that is open, or the way it was going where that is nearly as near. (Left in it, a body is put outside in
 *  one step.) Five times in one flight and it stays: the collision has it then */
function foeOffTop(m, U) {
  const M = ED.L.map, W = U.who, sp = Math.hypot(m.vx, m.vy) || 1, wx = m.vx / sp, wy = m.vy / sp; let best = Infinity, ux = 0, uy = 0, far = 0; if ((m.hops = (m.hops || 0) + 1) > 5) return;
  for (let k = 0; k < 16; k++) {
    const c = Math.cos(k * Math.PI / 8), s = Math.sin(k * Math.PI / 8);   // (how far that way until all of it is clear, with no rock before that)
    for (let d = 0; d < 64; d += 2) {
      const x = m.x + c * d, y = m.y + s * d; if (M.heightAt(x + c * m.r, y + s * m.r) > U.top) break;
      if (M.heightAt(x, y) > 0 || (W ? Math.hypot(x - W.x, y - W.y) < (W.r || 5) + m.r : M.heightAt(x - c * m.r, y - s * m.r) > 0)) continue;
      if (d - 4 * (c * wx + s * wy) < best) { best = d - 4 * (c * wx + s * wy); ux = c; uy = s; far = d; } break;
    }
  }
  if (best === Infinity) return; const v = clamp(far / .18, 40, 150); m.vx = ux * v; m.vy = uy * v; m.vz = 60; m.z = U.top;   // (.23 s in the air over it: it is clear of it by then)
}
/** a thrown body on its way, before it moves on: what it comes down on, a wall ahead, a thing as high as it flies, a foe it runs into, and a hero, if it was a foe that threw it */
function foeFlight(m, a, dt) {
  const by = a.thrower, N = a.hits, sp = Math.hypot(m.vx, m.vy); if (!ED.L || !ED.L.map) return;
  const ux = sp ? m.vx / sp : 0, uy = sp ? m.vy / sp : 0, ang = Math.atan2(uy, ux), z = m.z || 0, d = m.r + 2.5, own = (n, to) => ({ src: by, amount: flungHit(by, n.own) + m.maxHp * (n.life || 0), el: 'phys', kb: 0, stun: n.stun, ang: to, tags: ['body'] });
  const wall = () => { foeCrash(m, { into: 'wall', by, shown: by, ang, own: own(N.wall, ang + Math.PI), keep: N.wall.keep }); if (m.act === a) endFoeAct(m, 'wall'); };
  const thing = t => { a.met.add(t); foeCrash(m, { into: 'thing', who: t, by, shown: by, ang, own: own(N.thing, ang + Math.PI), hit: { src: by, amount: flungHit(by, N.thing.hit), el: 'phys', kb: N.thing.kb, ang, tags: ['body'] }, keep: N.thing.keep }); if (m.act === a) endFoeAct(m, 'thing'); };
  const U = foeFallsOn(m, dt); if (U && (U.who ? N.thing && !a.met.has(U.who) : N.wall)) { if (U.who) thing(U.who); else wall(); return; }
  if (sp < 30) return; if (N.wall && foeWall(m.x + ux * d, m.y + uy * d, z)) { wall(); return; }
  const t = N.thing && foeThing(m, ux, uy); if (t && !a.met.has(t)) { thing(t); return; }
  if (N.thing) eachThing(m.x, m.y, m.r, q => { if (q.solid || a.met.has(q) || foeOver(m, q)) return; a.met.add(q); hitThing(q, bodyHit({ src: by, amount: flungHit(by, N.thing.hit), el: 'phys', kb: N.thing.kb, ang })); });   // (an egg, a vent: it goes through them)
  if (N.foe) eachEnemy('hero', m.x, m.y, m.r + 2, u => {
    if (m.act !== a || a.met.has(u) || a.left >= N.foe.most || !foeInReach(z, u)) return; a.met.add(u); a.left++; const to = E.lerpAng(ang, Math.atan2(u.y - m.y, u.x - m.x), .55);
    foeCrash(m, { into: 'foe', who: u, by, shown: by, ang, own: N.foe.own ? own(N.foe, ang + Math.PI) : null, hit: { src: by, amount: flungHit(by, N.foe.hit), el: 'phys', kb: N.foe.kb, up: N.foe.up, stun: N.foe.daze, ang: to, tags: ['body'] }, keep: foeKeeps(m, u, N.foe) });
  }, true);   // (the flying body itself, even where a swing would pass by)
  if (N.hero && by && by.team === 'foe' && m.act === a) AI.strike(h => Math.hypot(h.x - m.x, h.y - m.y) < m.r + h.r + 3 && z < (h.z || 0) + (h.head || 26), h => foeCrash(m, { into: 'hero', who: h, by, shown: by, ang, hit: { src: by, amount: by.dmg * N.hero.hit, el: 'phys', kb: N.hero.kb, ang, knockdown: true }, keep: N.hero.keep }), a.met);
}
/** a thrown body comes down on the floor: the crash as it first does, and it is through with its flight once it lies still (a hard fall hops once) */
function foeFlops(m, a) {
  const by = a.thrower, n = a.hits.floor, ang = Math.atan2(m.vy, m.vx), first = !a.down; a.down = true;
  if (first && n) foeCrash(m, { into: 'floor', by, shown: by, ang, keep: n.keep, own: { src: by, amount: flungHit(by, n.own) + m.maxHp * (n.life || 0), el: 'phys', kb: 0, stun: n.stun, tags: ['body'] },
    round: n.round ? [n.round, u => ({ src: by, amount: flungHit(by, n.hit), el: 'phys', kb: n.kb, up: n.up, ang: Math.atan2(u.y - m.y, u.x - m.x), tags: ['aoe', 'body'] })] : null });
  if (m.act === a && !m.air) endFoeAct(m, 'floor');
}
const foeLanded = (why, m) => { if (why !== 'fell' && why !== 'dead') m.flungBy = null; };   // (what the dark or a grave has is still its thrower's)
def('foeActs', 'thrown', { rank: 4, noMind: true, noTarget: true, land: foeFlops, end: foeLanded, update(dt, m, a) { if (!a.down) { m.facing += dt * (a.spin === undefined ? 11 : a.spin); foeFlight(m, a, dt); } return m.air || m.z > 0; },
  wear: { rig: () => ({ down: 1, hurt: true, expr: 'wince' }), blob: () => ({ squash: .24, squint: true, flap: 0 }), crawler: () => ({ curl: 1, hurt: 1 }), eye: () => ({ charge: 0 }) } });
def('foeActs', 'launched', { rank: 4, noMind: true, over: true, end: foeLanded, update: () => true, land(m) { if (!m.air) endFoeAct(m, 'floor'); } });   // (off a pad, which has its crash: 47-mechanics-b.js. Its picture is the stagger's)

/* ---------- the crash ---------- */
const FOE_TOPS = { keg: 14, nest: 13, rime: 22, pylon: 32, MKB_lantern: 31, MKB_altar: 13, bst_cocoon: 15, bosschest: 12, bst_egg: 8, vent: 3, galevent: 21, throne: 50, crucible: 13, anvil: 15, cart: 12, post: 40, cog: 26, skullpile: 18, coffin: 9 };   // (as they are drawn; a thing of a new kind says top itself)
/** how high thing t stands (a decoration is known by its deco; the mushrooms and the spikes say h) */
const thingTop = t => t.top || FOE_TOPS[t.deco || t.kind] || (t.deco && t.h) || 16;
/** does foe m fly over thing t */
const foeOver = (m, t) => (m.z || 0) >= thingTop(t);
/** the solid thing foe m runs into, going (ux, uy): within `ahead` of its front, and not flown over; or null */
function foeThing(m, ux, uy, ahead = 3, things) {
  const L0 = ED.L, x = m.x + ux * (m.r + ahead), y = m.y + uy * (m.r + ahead); if (!L0 || !L0.things) return null;
  for (const t of things || L0.things) if (t.solid && !t.dead && !foeOver(m, t) && Math.hypot(t.x - x, t.y - y) < (t.r || 5) + 1) return t; return null;
}
/** a hit that a body is, for the thing it meets: its tags with 'body' among them */
const bodyHit = q => { q.tags = (q.tags || []).concat('body' /* not words */); return q; };
function foeCrash(m, o) {
  const indirect = !!(o.indirect || (m.act && m.act.indirect));
  const a = o.ang === undefined ? Math.atan2(m.vy, m.vx) : o.ang, speed = o.speed === undefined ? Math.hypot(m.vx, m.vy) : o.speed, low = o.into === 'floor', x = low ? m.x : m.x + Math.cos(a) * m.r, y = low ? m.y : m.y + Math.sin(a) * m.r, face = o.into === 'wall' && ED.L ? ED.L.map.heightAt(m.x + Math.cos(a) * (m.r + 3), m.y + Math.sin(a) * (m.r + 3)) : 0;
  const z = low ? 0 : Math.min((m.z || 0) + (m.head || 20) * .4 * (m.scale || 1), face > 6 ? face - 3 : Infinity);   // (on the wall's face, not over it)
  // The next skater can meet a wall or light a keg. Mark the hit itself, without marking a hit its maker can use again.
  const mark = q => indirect && q ? { ...q, indirect: true } : q;
  const get = q => mark(typeof q === 'function' ? q() : q);
  const own = () => { const q = m.alive && get(o.own); if (q) dealDamage(m, q); };
  if (o.into === 'foe' || o.into === 'hero') { const q = get(o.hit); if (q) dealDamage(o.who, q); own(); } else { own(); const q = o.who && o.who.hittable && get(o.hit); if (q) hitThing(o.who, bodyHit(q)); }   // (a foe it bowls over is struck first)
  if (o.round) hitCircle('hero', m.x, m.y, o.round[0], u => u === m ? null : mark(o.round[1](u)), null, true);
  if (o.heroes) for (const h of ED.heroes) if (h.alive && Math.hypot(h.x - m.x, h.y - m.y) < o.heroes[0]) dealDamage(h, mark(o.heroes[1](h)));
  if (typeof o.look === 'function') o.look(x, y, z); else foeCrashFx(o.look || (low && m.blob && BHD_is(m) ? 'flop' /* not words */ : o.into), x, y, z, o.shown || null);
  if (o.keep !== undefined) { m.vx *= o.keep; m.vy *= o.keep; }
  foeTold('crashed', { m, by: o.by || null, into: o.into, who: o.who || null, x, y, ang: a, speed, indirect });
}
/** is there water at (x, y): a pool, a canal (what comes down there splashes) */
const foeInWater = (x, y) => { const M = ED.L && ED.L.map, f = M && M.floorTags ? M.floorAt(x, y) : null; return f === 'water' || f === 'deep'; };
/** how a crash looks, sounds and shakes: on the floor ('flop': jelly does, which leaves no mark of a hard thing), into a wall or a thing, into a foe or a hero, into anything on ice (one of NET_MAKERS, 98-net.js: every copy sees it; shown: the hero
 *  whose own copy has had it as it happened there) */
function foeCrashFx(look, x, y, z, shown = null) {
  if (shown && ED.net === 'client' && NET_making && shown === netOwn()) return;
  if ((look === 'floor' || look === 'flop') && foeInWater(x, y)) { P.ring(x, y, 3, 30, MOV_WATER[0], .45); P.ring(x, y, 2, 18, MOV_WATER[1], .3); P.bits(x, y, 2, 16, MOV_WATER); shake(1.5); game.freeze(.03); sfx('bloop', { pitch: .7 }); sfx('thud', { vol: .3 }); return; }
  if (look === 'floor' || look === 'flop') { P.dust(x, y, 0, look === 'flop' ? 6 : 12, { speed: 70 }); P.ring(x, y, 3, 26, '#e8dcc8', .3); if (look === 'flop') sfx('hnd_body_soft', { vol: .9 }); else FX.scorch(x, y, 8); shake(2.5); game.freeze(.03); sfx('thud', { vol: .55 }); return; }
  if (look === 'ice') { P.impact(x, y, z, 10, '#ffffff'); P.bits(x, y, z, 10, ['#dff8ff', '#9fdfff', '#ffffff']); P.dust(x, y, 2, 6, { speed: 40 }); game.freeze(.05); shake(3); sfx('thud', { vol: .9 }); sfx('crack', { vol: .45 }); return; }
  if (look === 'foe' || look === 'hero') { P.impact(x, y, z, 6, '#ffe070'); P.dust(x, y, 4, 6, { speed: 40 }); game.freeze(.045); shake(2.2); sfx('skmBowl', { vol: .8 }); sfx('punch', { vol: .5 }); return; }
  P.dust(x, y, Math.max(8, z - 8), 10, { speed: 50 }); P.bits(x, y, Math.max(10, z - 6), 8, SKM_ROCK); P.impact(x, y, z, 9, '#fff2c4'); shake(3.5); game.freeze(.05); sfx('thud'); sfx('crack', { vol: .6 });
}
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edFoe = { REG: { acts: REG.foeActs, wears: REG.foeWears }, foeAct, endFoeAct, foeStops, foeWears, foeNear, aimable, holdFoe, holdNot, letGoFoe, flingFoe, foeCrash, foeThing, foeTop, FOE_FLING, FOE_FLAGS, get exeStart() { return exeStart; } };
