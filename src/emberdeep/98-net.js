/* =============================================================================
 * A SHARED WORLD ON 52in1: two to four players, each on their own device, in one world run by the host's copy: one descent
 * (co-op), or the Proving Grounds, at each other (versus: 87-versus.js) (git show c90d6af:docs/HANDOFF-52IN1.md, Part J; DESIGN.md, A shared world; the module is engine/modules/hub-world.js, E.HubWorld, and
 * NET is this page's world on HUB, inert outside a shared-world round). ED.net says what this copy is: 'host' (it runs the
 * world, every hero of it his player's: h.net is what his own device sends; NET.server: with no player here), 'client' (it
 * shows the host's world and plays its own hero ahead of it), null anywhere else: then nothing here runs but the checks of
 * ED.net, and what it wraps (netWrap) is wrapped only as a shared world begins.
 *   the same place   every copy builds each depth from the round's numbers (98-hub.js hubSeeded), its heroes in player
 *             order; the host's word of a new place (NET.declare) carries the visit, the seats and a print of the lists
 *             (netPrint), and a copy that built another fails (netPlace)
 *   the client decides nothing   dealDamage, killUnit, hitThing and the pick-up do nothing here (a line each in the core
 *             files); what its step spawns is swept; its step knows one hero, its own (netClient), whose walk, rolls and
 *             casts answer at once. The host's hero of him does what his copy says he began, from where he stood then
 *             (netDid, netDone, netCatch), and the module corrects what is left
 *   a hero's own action is made on every copy   his casts travel as what was pressed (skill, aim, rank), and each copy runs
 *             the skill's own code on his body there (netCast): his blades, bolts, particles and sounds are made here, never
 *             sent. NET_by says whose action is running, and an effect keeps it (f.NET_by)
 *   the rest is the host's   an effect made by a monster, a thing, a mechanic, or a listener (a power's proc: any BUS
 *             event) travels as its maker's name and arguments (netMaker: the FX verbs and NET_MAKERS), and a client runs the
 *             maker again with no hit in it. A maker called by a client's own step outside a hero's action makes nothing
 *             and is silent (netHush): the host's comes
 *   records   each hero's place and pose (98-hub.js hubFrame), his numbers (the kind vit), each monster's place, life,
 *             swing and what has hold of its body (netFoePack), a thing's state (NET_THING), a drop at rest, the level's own (netLevel, NET_MECH)
 * On a client life shows when the blow is drawn, what steers him (a freeze, a knockdown, his fall) as soon as it is heard
 * (netEarly), what he spends is his own to say until the host has heard him spend it (netSpent), and his kit is his
 * (netKitSend, netKitTake). Online nothing waits for one player: no slow motion, hit stop, pause or window stops it.
 *   versus    the rules are 87-versus.js', run by the host's copy; the others are told (netVersusFell, netVersusBack, netVersusEnd, the level's
 *             and each hero's records). What a player's copy says is a rival's word there: a blow on him waits for what he did before it fell
 *             (netGraced), what he is ahead by is lent him (netDone; in co-op too), his kit is checked (netKitFair)
 *   what a depth holds   a part files its own things, mechanics, effect makers, bolts' pictures and allies from its own file (17-hands.js netFile), and they are folded in
 *             here; a use begun by a player is said by his copy as his casts are (netDid 'use'), and done by the host's hero of him from where he stood (NET_DID)
 * Randomness: the host's step and its timers draw on HUB.rng('world:' + place), the combat rolls on a stream begun at each
 * place, so its world follows from the seed and what it was sent (tools/hub-sim.mjs --replay); a client's is its own.
 * Test flags: ?hubtest=round,world[,bot]&hubplayers=N&hubplay=co-op (or versus): a host's world offline with stand-in seats, the autopilot
 * in each with bot (bot,show: one that plays all there is); netlog keeps what the host applied, step by step (__ed.net.log). Its words are lines (98-net.lines.json:
 * net.*; net.goal.<play> and net.howto.<play> are its card's, 98-hub-card.js). Private names start with net or NET_. tools/ed-net-test.mjs, tools/hub-sim.mjs --page.
 * ============================================================================= */
const NET_CHARS = ['wanderer', 'codex', 'dan'];   // (co-op: a character for each seat in turn)
const NET_ACTS = SLOT_ACTS.concat(['dodge', 'potion', 'interact', 'labels']);   // (the presses a player's copy sends)
/** how far a player's own copy may be ahead of the host's count of what his hero has to spend, when it says he began something: the seconds left of a cooldown (cd)
 *  or until a roll is back (roll), the ember short (ember). It is lent, not given: what was left is added to the next one, so over a round nobody
 *  has more than the host's clock gives him (measured: TUNING.md, A shared world) */
const NET_LEND = { cd: .05, roll: .15, ember: 14 };
/** this copy's shared world: what it built ({ label, depth, visit, seats, print }), the host's word of a place not built yet
 *  (told), the host's own stream of numbers (rand), the last input frame sent (sentN, sends) and what he has spent that the host has not heard of
 *  (spent), the host's newest word on him (raw, rawAck, rawT), where it has him (at), how long ago his input reached it (lag, s), what waits for a
 *  dodge (grace), the corpses kept a while for what still names them (dead), and the tests' tools (log, census, counts; ahead: netDone's) */
const NET_X = { ahead: { cd: [], roll: [], ember: [], no: [] }, place: null, told: null, waitT: 0, rand: null, wrapped: false, sentN: 0, sends: [], spent: [], did: [], didN: 0, raw: null, rawAck: -1, rawT: -Infinity, rawNew: false, lag: .3, off: {}, looseT: 0, watch: null, grace: [], frames: new Map(), dead: new Map(),
  kit: '', kitT: 0, q: 0, pk: 0, bag: -1, drawn: 0, log: null, census: null, echoes: 0, graces: 0, uses: new Set() };
/** versus: how long a rival's blow on a player of another device waits at most for the host to hear what he did before it fell (s); and how much longer than the host's own hero his mercy
 *  after a blow shields him all the same (s: netSoon), for what he gives away by seeing his rivals late: measured, so that of two heroes alike neither the host's nor the other wins more
 *  (TUNING.md, A shared world) */
const NET_HEARD = .3, NET_MERCY = .035;
let NET_by = null, NET_making = 0, NET_inFx = false, NET_hush = 0, NET_cast = null;
const netOwn = () => { const h = ED.heroes[0]; return h && !h.net ? h : null; };   // (this copy's own hero; none on a server)
const netHero = pid => ED.heroes.find(h => h.pid === pid) || null;
const netNum = (v, d = 0) => typeof v === 'number' && isFinite(v) ? v : d;
const netR1 = v => Math.round(v * 10) / 10, netR2 = v => Math.round(v * 100) / 100;

/* ---------- whose doing: the contexts effects are made in ---------- */
/** fn() as hero h's own action (null: nobody's), what it makes kept to its copy; in versus his doing (asHero: 19-heroes.js), so his blades and bolts find his rivals here too */
function netAs(h, fn) { const b = NET_by; NET_by = h; try { return h ? asHero(h, fn) : fn(); } finally { NET_by = b; } }
/** fn() as the host's word played again here (a birth, a cue): what it makes stays */
function netMake(fn) { NET_making++; try { return fn(); } finally { NET_making--; } }
/** fn() as the host's word being written here: floor may change (17-hands.js changeFloor) */
function netTold(fn) { HND.told++; try { return fn(); } finally { HND.told--; } }
/** fn() with no sound, particle, shake or flash of its own (a maker a client's own step called: the host's copy of it comes) */
function netHush(fn) { NET_hush++; try { return fn(); } finally { NET_hush--; } }
/** fn() on the host's own stream of numbers */
function netRolled(fn) { const was = Math.random; if (!NET_X.rand || was === NET_X.rand) return fn(); Math.random = NET_X.rand; try { return fn(); } finally { Math.random = was; } }
/** a timer's callback, run later in the context it was set in (the hero's action, the host's word, the host's numbers) */
function netLater(fn) {
  const by = NET_by, mk = NET_making, roll = ED.net === 'host' && Math.random === NET_X.rand;
  return () => { const b = NET_by, m = NET_making; NET_by = by; NET_making = mk; try { return roll ? netRolled(fn) : fn(); } finally { NET_by = b; NET_making = m; } };
}

/* ---------- effects by their makers ---------- */
/** the functions whose effects travel as their name and arguments, beside the FX verbs (all but FX.visual, whose picture is a
 *  function): content that draws an effect of its own for a monster, a thing, a mechanic or a proc is a function named here
 *  (its arguments plain values, units or things), or its effect shows on the host's copy alone: tools/hub-sim.mjs --census
 *  names each that is not. get and set reach the function by its name */
const NET_MAKERS = {
  blast: [() => blast, f => { blast = f; }], BOS_column: [() => BOS_column, f => { BOS_column = f; }], BOS_rockBurst: [() => BOS_rockBurst, f => { BOS_rockBurst = f; }],
  BOS_burstRings: [() => BOS_burstRings, f => { BOS_burstRings = f; }], BOS_wave: [() => BOS_wave, f => { BOS_wave = f; }], BOS_whirl: [() => BOS_whirl, f => { BOS_whirl = f; }],
  BOS_gapWarn: [() => BOS_gapWarn, f => { BOS_gapWarn = f; }], BOS_ringWave: [() => BOS_ringWave, f => { BOS_ringWave = f; }], BOS_erupt: [() => BOS_erupt, f => { BOS_erupt = f; }],
  BOS_kingDeath: [() => BOS_kingDeath, f => { BOS_kingDeath = f; }], BOS_chestOpen: [() => BOS_chestOpen, f => { BOS_chestOpen = f; }],
  MON_cracks: [() => MON_cracks, f => { MON_cracks = f; }], MON_stuck: [() => MON_stuck, f => { MON_stuck = f; }], BST_webGlob: [() => BST_webGlob, f => { BST_webGlob = f; }],
  LOT_spikes: [() => LOT_spikes, f => { LOT_spikes = f; }], LOT_fissure: [() => LOT_fissure, f => { LOT_fissure = f; }], LOT_crater: [() => LOT_crater, f => { LOT_crater = f; }],
  LOT_timeStop: [() => LOT_timeStop, f => { LOT_timeStop = f; }], LOT_rift: [() => LOT_rift, f => { LOT_rift = f; }], LOT_iceBurst: [() => LOT_iceBurst, f => { LOT_iceBurst = f; }], LOT_vortex: [() => LOT_vortex, f => { LOT_vortex = f; }],
  BST_webPatch: [() => BST_webPatch, f => { BST_webPatch = f; }], BST_rock: [() => BST_rock, f => { BST_rock = f; }], BST_fissure: [() => BST_fissure, f => { BST_fissure = f; }],
  foeCrashFx: [() => foeCrashFx, f => { foeCrashFx = f; }], cxBurst: [() => cxBurst, f => { cxBurst = f; }], LOT_shell: [() => LOT_shell, f => { LOT_shell = f; }], LOT_cross: [() => LOT_cross, f => { LOT_cross = f; }], LOT_arc: [() => LOT_arc, f => { LOT_arc = f; }]
};
Object.assign(NET_MAKERS, HND_FILED.makers);   // (what the parts filed themselves: 17-hands.js netFile)
/** pictures a bolt may be given (its look.draw), by the name they travel under */
const NET_DRAWS = Object.assign({ javelin: MON_drawJavelin, shard: LOT_SHARD.draw, crescent: LOT_CRESCENT.draw }, HND_FILED.draws);
const NET_DRAWN = new Map(Object.entries(NET_DRAWS).map(([k, f]) => [f, k]));
const NET_VERBS = {};   // (name -> the maker as it was, for a client to run: filled by netWrap)
/** v as plain JSON for a maker's arguments: a unit, a thing or a hero by its name in the world (null for what it does not
 *  know), numbers rounded, a picture by its name; other functions, Sets and Maps left out, and a hit's own numbers (a client
 *  deals none: only its element, for the spark) */
function netPlain(v, depth = 4) {
  if (v === null || typeof v === 'string' || typeof v === 'boolean') return v;
  if (typeof v === 'number') return isFinite(v) ? Math.round(v * 1000) / 1000 : undefined;
  if (typeof v === 'function') { const d = NET_DRAWN.get(v); return d ? { '#': d } : undefined; }
  if (typeof v !== 'object' || depth <= 0) return undefined;
  if (Array.isArray(v)) return v.slice(0, 64).map(x => { const p = netPlain(x, depth - 1); return p === undefined ? null : p; });
  if (ED.L === v) return null;
  if (v.team !== undefined && (v.hp !== undefined || v.owner !== undefined || v.arch)) return netRef(v);
  if (typeof v.draw === 'function' && v.kind !== undefined && ED.L && ED.L.things && ED.L.things.includes(v)) return netRef(v);
  const P0 = Object.getPrototypeOf(v); if (P0 !== Object.prototype && P0 !== null) return undefined;
  const o = {}; for (const k of Object.keys(v)) { if (k === 'set' || k === 'hitSet' || k.startsWith('NET_')) continue; const p = k === 'hit' ? { el: v.hit && v.hit.el } : netPlain(v[k], depth - 1); if (p !== undefined) o[k] = p; }
  return o;
}
const netRef = u => NET.ref(u) || (u.NET_id ? { '@': ['foe', u.NET_id] } : null);   // (a monster slain this very step is still named: netUnref)
/** the same on the other side: names back to this copy's units (one slain a moment ago too) and pictures */
function netUnref(v) {
  if (v === null || typeof v !== 'object') return v;
  if (Array.isArray(v)) return v.map(netUnref);
  if (typeof v['#'] === 'string') return Object.hasOwn(NET_DRAWS, v['#']) ? NET_DRAWS[v['#']] : undefined;
  if (Array.isArray(v['@'])) { const [k, id] = v['@'], u = NET.get(k, id); if (u) return u; const d = k === 'foe' && NET_X.dead.get(id); return d ? d.m : null; }
  const o = {}; for (const k of Object.keys(v)) { const x = netUnref(v[k]); if (x !== undefined) o[k] = x; } return o;
}
/** maker v (fn) in a shared world: on the host what it makes outside a hero's own action is born on every copy (the first
 *  effect it makes carries its name and arguments; one that makes none goes as an event, 'fx'); on a client it runs for a
 *  hero's own action or the host's word, and for anything else makes nothing that stays, silently */
function netMaker(v, fn) {
  NET_VERBS[v] = fn;
  return function (...a) {
    if (!ED.net || NET_by || NET_making) return fn.apply(this, a);
    if (ED.net === 'client') return netHush(() => fn.apply(this, a));
    const n = ED.fx.length, out = netMake(() => fn.apply(this, a)), f = ED.fx[n], d = { v, a: a.map(x => { const p = netPlain(x); return p === undefined ? null : p; }) };
    if (f && ED.fx.length > n) { f.NET_b = d; for (let k = n + 1; k < ED.fx.length; k++) ED.fx[k].NET_b = null; } else if (NET.host) NET.event('fx', d);
    if (NET_X.census) NET_X.uses.add(v);
    return out;
  };
}
/** the host's maker played again here: the effect it makes first, or null (none, or a name this copy does not know) */
function netReplay(d) {
  const fn = d && typeof d.v === 'string' && Object.hasOwn(NET_VERBS, d.v) ? NET_VERBS[d.v] : null; if (!fn || !Array.isArray(d.a)) return null;
  const n = ED.fx.length, a = netUnref(d.a), o = a[0]; if (d.v === 'BOS_kingDeath') { if (!o) return null; o.noLoot = true; } else if (d.v === 'BOS_erupt' || d.v === 'BOS_chestOpen') { if (!o) return null; }
  netMake(() => fn(...a)); return ED.fx[n] || null;
}
/** a shared world begins: what it changes of the game for as long as the page lives (a page plays one round): the makers; who an
 *  effect belongs to (addFx, updateFx); timers that keep their context; BUS events, whose listeners are nobody's action; no hit stop;
 *  a client's hush, its requests for what the host decides (a pick-up by its label, an item laid down, a raise, a near miss, a shove),
 *  and on the host each hero's casts told to the others and his aim his own */
function netWrap() {
  if (NET_X.wrapped) return; NET_X.wrapped = true; const client = ED.net === 'client';
  for (const k of Object.keys(FX)) if (k !== 'visual') FX[k] = netMaker(k, FX[k]);
  for (const k of Object.keys(NET_MAKERS)) NET_MAKERS[k][1](netMaker(k, NET_MAKERS[k][0]()));
  const add0 = addFx, later0 = game.after, every0 = game.every, emit0 = BUS.emit;
  addFx = f => { f.NET_by = NET_by; f.NET_l = !NET_hush && !!(NET_by || NET_making || NET_inFx); if (NET_X.census && !NET_by && !NET_making && !NET_inFx) netUnfiled(f); return add0(f); };
  updateFx = dt => {   // (10-combat.js's, each effect in the context it was made in)
    const L0 = ED.fx, b = NET_by;
    for (let i = L0.length - 1; i >= 0; i--) {
      const f = L0[i]; let keep = false; NET_by = f.NET_by || null; NET_inFx = true;
      try { keep = PTY.vs ? asHero(heroBehind(f), () => f.update(dt)) : f.update(dt); } catch (e) { game.fail('fx ' + f.kind, e); } finally { NET_by = b; NET_inFx = false; }
      if (!keep) { const j = L0[i] === f ? i : L0.indexOf(f); if (j >= 0) L0.splice(j, 1); }
    }
  };
  game.after = function (s, fn, o) { return later0.call(this, s, netLater(fn), o); };
  game.every = function (s, fn, o) { return every0.call(this, s, netLater(fn), o); };
  BUS.emit = function (ev, d) {
    const b = NET_by, m = NET_making, x = NET_inFx; NET_by = null; NET_making = 0; NET_inFx = false;
    try { if (ev === 'skill') NET_cast = d; return emit0.call(BUS, ev, d); } finally { NET_by = b; NET_making = m; NET_inFx = x; }
  };
  game.freeze = () => {};   // (a stop here would hold everyone's world, or this copy's behind it)
  const hushed = (o, k, r) => { const fn = o[k].bind(o); o[k] = (...a) => NET_hush ? r : fn(...a); };
  hushed(P, 'add', { life: 0, max: 1 }); hushed(A, 'sfx'); hushed(game, 'shake'); hushed(game, 'flash');
  if (client) {
    const use0 = useSlot; useSlot = (h, i, held) => { h.STB_how = null; const r = netUse(use0, h, i, held), w = r && r < 3 && (STB_says(h.STB_how) || (held && REG.skills[h.slots[i]].kind !== 'basic' ? ['held'] : null) /* not words */); if (r && r < 3 && h === netOwn()) netDid(i, h, h.aim, w ? [netR1(h.tx), netR1(h.ty), ...w] : undefined); return !!r; };   // (w: how his basic attack goes, by his stick and by who lies open to him there: 24b-step-and-blade.js; or that it came of a key kept down: a guard so raised parries nothing)
    const take0 = LOT_pickup, drop0 = LOT_dropGround, knock0 = knock, raise0 = PTY_raise;
    LOT_pickup = (d, h) => { const id = NET.idOf(d); if (id === null || !h || !h.alive) return; if (Math.hypot(h.x - d.x, h.y - d.y) > LOT_PICK_R) return take0(d, h); NET.send({ take: id }); };   // (too far: it says so here)
    LOT_dropGround = (h, it) => { const n = ED.drops.length; drop0(h, it); if (ED.drops.length > n) { ED.drops.length = n; NET.send({ drop: it }); netKitSend(true); } };
    knock = (u, ang, kb, up) => { if (!isHero(u)) knock0(u, ang, kb, up); };   // (a hero's shove is the host's to say: netShoved)
    PTY_raise = (f, by, pulled) => NET_making ? raise0(f, by, pulled) : false;
    const step0 = swingStep; swingStep = (h, fx, fy, v) => { step0(h, fx, fy, v); if (h === netOwn()) netDid(8, h, Math.atan2(fy, fx), [Math.round(v), 0]); };
    const exe0 = exeStart; exeStart = (h, m, kind, how) => { const x = m.x, y = m.y, a = exe0(h, m, kind, how), w = (a && a.how) || [0, h.aim]; if (h === netOwn()) netDid(7, h, w[1], [NET.idOf(m), (kind === 'silent' ? 1 : 0) + 2 * w[0], netR1(x), netR1(y)]); return a; };
    heroNearMissOf = () => {};   // (a perfect dodge is the host's word: netWords.perfect)
    const exe1 = exeStart; exeStart = (h, m, ...a) => { const q = exe1(h, m, ...a); if (q) { q.placed = true; q.holds = m; } return q; };   // (where he stands to it is the execution's own work: no correction moves him in it)
  } else {
    const use0 = useSlot, aim0 = heroAim, drink0 = drinkPotion, up0 = updateHero, deal0 = dealDamage, thing0 = hitThing, kill0 = killUnit;
    dealDamage = (u, hit) => netAs(null, () => netSoon(u, hit, deal0)); hitThing = (...a) => netAs(null, () => thing0(...a)); killUnit = (u, hit) => netAs(null, () => kill0(u, hit));   // (what a blow brings about is the host's, whoever struck it)
    useSlot = (h, i, held) => {
      h.STB_how = null; const d = h.dodgeT > 0 ? netR2(h.dodgeDir) : null, r = netUse(use0, h, i, held);
      if (r === 2) netSayCast(h, NET_cast, d); else if (r === 1) NET.event('again', { p: h.pid, a: netR2(h.aim), g: [Math.round(h.tx), Math.round(h.ty)], w: STB_says(h.STB_how) });
      return !!r;
    };
    updateHero = (h, dt, o) => netAs(h, () => {   // (what his own step makes is his: each copy makes it, by his cast)
      if (!h.net || h.bot || !h.alive || h.dead) return up0(h, dt, o); const W = h.NET_was || (h.NET_was = []);
      netDone(h, dt, (late, begin) => netCatch(h, late, up0, begin)); up0(h, dt, o);
      W.push([game.time, h.x, h.y, h.vx, h.vy]); while (W[0][0] < game.time - .25) W.shift();
    });
    heroAim = (h, dt) => { const r = aim0(h, dt), o = h.net && h.net.aim; if (typeof o === 'number') h.aim = o; return r; };   // (the way his own copy aims him, to the same angle)
    const knock0 = knock; knock = (u, ...a) => { const x = u.vx, y = u.vy; knock0(u, ...a); if (u.net) u.NET_kv = { t: game.time, at: netPush(u, u.vx - x, u.vy - y) }; };   // (how far a blow shoves him: his copy has him there as it hears of it, netShoved)
    const step0 = swingStep; swingStep = (h, fx, fy, v) => { if (!h.net || h.bot) step0(h, fx, fy, v); };   // (how far he steps in is where his own copy saw his foe: netDone)
    drinkPotion = h => { const n = h.potions; drink0(h); if (h.potions < n) NET.event('drink', { p: h.pid }); };
  }
}

/** fn() with hero h's basic attack going as another copy says it went there (w: STB_hears) */
function netHow(h, w, fn) { h.NET_how = w; try { return fn(); } finally { h.NET_how = undefined; } }
/** hero h's slot i used (use0: useSlot as it was): 2 a skill begun (NET_cast: its BUS event), 1 the one he is in gone on with, 3 the press taken with nothing begun, 0 not */
function netUse(use0, h, i, held) { const a = h.act; NET_cast = null; const ok = use0(h, i, held); return NET_cast && NET_cast.h === h ? 2 : !ok ? 0 : a && h.act === a && a.skill === h.slots[i] && REG.skills[a.skill].again ? 1 : 3; }
/** what this copy's hero has just begun (k: a slot's skill, 6 a roll, 7 an execution: g the monster, the kind (1: silent) with which finisher in twos over it, and where it stood here; a which way, 8 a swing's step-in: how fast), which way
 *  and at what: his frames say it for .4 s, how long ago each was */
function netDid(k, h, a, g) { const X = NET_X; X.did.push({ n: X.didN = (X.didN + 1) % 10000, k, a: Math.round(a * 1000) / 1000, g: g || [netR1(h.tx), netR1(h.ty)], t: game.time }); }
/** the host's hero of a player on another device does what that player's copy had him do, in its order and at its aim, and from where he was when it began there (begin: netCatch): so
 *  both are through with it at once, in one place, and the next finds both ready. A cooldown, a roll or an ember his own copy had run out or gathered a moment sooner is no refusal:
 *  it is lent (NET_LEND); what still cannot begin waits .3 s and is dropped. (The keys of his slots say nothing by themselves: netInput.) */
function netDone(h, dt, begin) {
  const ahead = (k, v) => { const L = NET_X.ahead[k]; L.push(v); if (L.length > 2000) L.shift(); };   // (the tests' measure: how far ahead each began, or ever was as it was dropped)
  const e = h.net.extra.e, Q = h.NET_do || (h.NET_do = []), long = Math.min(.2, (h.NET_frame ? h.NET_frame.gap : .1) + .05);   // (no longer ago than the frame before this one that was heard, or it would have said so)
  if (Array.isArray(e)) for (const d of e.slice(0, 4)) { if (!Array.isArray(d) || !Number.isInteger(d[0]) || (h.NET_dn !== undefined && ((d[0] - h.NET_dn + 10000) % 10000 === 0 || (d[0] - h.NET_dn + 10000) % 10000 > 5000))) continue; h.NET_dn = d[0]; Q.push({ n: d[0], k: d[1] | 0, a: netNum(d[2], h.aim), x: netNum(d[3], h.x), y: netNum(d[4], h.y), late: clamp(netNum(d[5]) / 1000, 0, long), m: [netNum(d[6]), netNum(d[7])], w: typeof d[1] === 'string' ? d[1] : null, g: [d[3], d[4], ...d.slice(6, 12)].map(netWord), t: 0 }); }
  h.NET_roll = null; for (let n = 0; Q.length && n < 4; n++) {
    const d = Q[0], id = h.slots[d.k], S = id && REG.skills[id];
    if (d.w !== null) {   // (one of NET_DID's: what cannot begin yet waits as a cast does, then his copy hears that it did not)
      const D = Object.hasOwn(NET_DID, d.w) ? NET_DID[d.w] : null; if (!D || begin(d.late, () => D.go(h, d.g) !== false)) { Q.shift(); continue; }
      if ((d.t += dt) > .3) { Q.shift(); NET.event('missed', { k: d.w, g: d.g }, { to: h.pid }); } return;
    }
    if (d.k === 8) { const v = clamp(d.x, 0, 220), l = d.late, u = Math.max(0, v - 1000 * l); Q.shift(); if (h.act && h.act.atk && !(h.NET_stepA === h.act && game.time - h.NET_stepT < .08)) { h.NET_stepA = h.act; h.NET_stepT = game.time; h.x += Math.cos(d.a) * v * l; h.y += Math.sin(d.a) * v * l; h.vx += Math.cos(d.a) * u; h.vy += Math.sin(d.a) * u; } continue; }   // (it goes on from here: the swing itself is as far along as his. One a swing: no swing of one action is shorter than .08 s)
    if (d.k === 7) { Q.shift(); if (!begin(d.late, () => netExecute(h, d))) NET.event('missed', { m: d.x }, { to: h.pid }); continue; }
    if (d.k === 6) {
      const lent = h.dodges <= 0 && h.dodgeRe <= NET_LEND.roll ? h.dodgeRe : 0;
      if ((h.dodges > 0 || lent > 0) && h.dodgeT <= 0 && statusSpeed(h) > 0 && (!h.act || h.act.cancel !== false)) { if (lent > 0) { h.dodges = 1; h.NET_lent = lent; } ahead('roll', lent); h.NET_roll = d; begin(d.late, () => true); if (Q[0] !== d) continue; return; }
      if ((d.t += dt) > .35) { Q.shift(); ahead('no', [d.k, netR2(h.dodges > 0 ? 0 : h.dodgeRe)]); } return;
    }
    if (!S) { Q.shift(); continue; }
    let cast = false; const a = h.act, again = a && a.skill === id && S.again, go = () => { h.aim = d.a; h.tx = d.x; h.ty = d.y; const ok = netHow(h, STB_hears(h, d.g.slice(2), 'client' /* not words */), () => netAs(h, () => (a && a.outs && !again ? a.outs(d.k) : useSlot(h, d.k, d.g[2] === 'held' /* not words */)))); cast = !!NET_cast && NET_cast.h === h; if (cast && h.act) h.act.NET_at = (h.NET_frame ? h.NET_frame.t : HUB.now) - d.late; return ok; };   // (outs: a skill out of his guard, or off his shield, was refused here, and he saw a blow that nobody else did. NET_at: when he pressed, by the hub's clock: netGraces)
    if (again) { if (go()) { Q.shift(); continue; } } else {
      const left = h.cds[id] || 0, cd = left <= NET_LEND.cd ? left : 0, c = skillCost(h, S), short = h.ember < c && h.ember >= c - NET_LEND.ember ? c - h.ember : 0;
      if (left <= NET_LEND.cd && h.ember + short >= c) {
        if (cd > 0) delete h.cds[id]; h.ember += short; const ok = begin(d.late, go);
        if (cast) { ahead('cd', cd); ahead('ember', short); if (cd > 0 && h.cds[id] > 0) h.cds[id] += cd; h.NET_owes = (h.NET_owes || 0) + short; } else { if (cd > 0) h.cds[id] = cd; h.ember = Math.max(0, h.ember - short); }
        if (ok) { Q.shift(); continue; }
      }
    }
    if ((d.t += dt) > .3) { Q.shift(); ahead('no', [id, netR2(h.cds[id] || 0), netR1(skillCost(h, S) - h.ember), h.act ? h.act.name : null]); } return;
  }
}
/** what he begins now (go() -> whether he could) he began `late` seconds ago on his own copy: he does from where he was then, and those steps are played again (up: updateHero as it
 *  was), so the two are level. A roll is begun by the steps themselves (netInput's) */
function netCatch(h, late, up, go) {
  const W = h.NET_was, t0 = game.time, dt = game.o.step || 1 / 120, n = Math.min(24, Math.round(late / dt)), was = [0, h.x, h.y, h.vx, h.vy], cut = []; while (n > 0 && W.length > 1 && W[W.length - 1][0] > t0 - (n + .5) * dt) cut.push(W.pop());
  const set = w => { [, h.x, h.y, h.vx, h.vy] = w; }, w = cut.length ? W[W.length - 1] : null; if (w && Math.hypot(w[1] - h.x, w[2] - h.y) < 60) set(w);
  if (!go()) { set(was); W.push(...cut.reverse()); return false; }
  h.NET_catch = true; try { for (let k = n; k > 0 && !h.dead; k--) { up(h, dt, {}); W.push([t0 - k * dt, h.x, h.y, h.vx, h.vy]); } } finally { h.NET_catch = false; }
  return true;
}
const netWord = v => typeof v === 'number' && isFinite(v) ? v : typeof v === 'string' ? v.slice(0, 24) : typeof v === 'boolean' ? v : null;
/** what a use is called on every copy: by the thing (t and its number) or the body it belongs to (f a monster's, lying dead too, h a hero's, a an ally's), .id after it where one has several; a fallen
 *  friend's raise (p), a rope or a line (their own ref); else by its own number, if it was placed as the level was built (n: only then is it the same on every copy); null: the world does not know it.
 *  netUseOf(s) -> that use here, or null */
const NET_LETTER = { thing: 't', foe: 'f', hero: 'h', ally: 'a' };
function netUseRef(u) {
  if (u.raise) return 'p' + u.of.pid; if (u.ref) return u.ref; const b = u.thing || u.of, q = b ? netRef(b) : null;
  return q ? NET_LETTER[q['@'][0]] + q['@'][1] + (u.id ? '.' + u.id : '') : u.built ? 'n' + u.n : null;
}
function netUseOf(s) {
  const q = typeof s === 'string' && /^([a-z])(\d+)(?:\.(\w+))?$/.exec(s), L0 = ED.L, V = L0 && L0.MOV, U = L0 && L0.HND ? L0.HND.uses : []; if (!q) return null; const k = q[1], n = +q[2];
  if (k === 'n') return U.find(u => u.built && u.n === n) || null;
  if (k === 'r' || k === 'l') { const o = V && (k === 'r' ? V.ropes : V.cables)[n]; return o ? (k === 'r' ? MOV_ropeUse(o) : MOV_lineUse(o)) : null; }
  const o = k === 'p' || k === 'h' ? netHero(n) : k === 't' ? NET.get('thing', n) : k === 'a' ? NET.get('ally', n) : k === 'f' ? NET.get('foe', n) || ED.corpses.find(m => m.NET_id === n) : null; if (!o) return null;
  return k === 'p' ? PTY_use(o) : !q[3] ? o.use || null : o.kind === 'keg' && q[3] === 'lift' ? MOV_kegUse(o) : U.find(u => (u.thing || u.of) === o && u.id === q[3]) || null;
}
/** what a player's own copy says he began, by name, beside his casts, rolls and executions (a part files its own: netFile({ did })): netDid(name, h, angle, g) says it, go(h, g) has the host's hero of him do it, false where he cannot
 *  (yet): it runs from where he stood when he began it there (netCatch); missed(h, g): his copy is told that he could not, and lets it be. g: its values, plain ones (netWord), eight at most */
const NET_DID = Object.assign({
  use: {
    go(h, g) {
      const u = netUseOf(g[0]), a = h.act; if (!u || !h.alive || h.dead || h.dodgeT > 0 || (a && !a.free && a.cancel === false) || !useCan(u, h) || !useHeld(u, h)) return false;
      h.NET_usedT = game.time; return HND_begin(h, u);
    },
    missed(h, g) {   // (his copy had done it already: the action it began ends, and what it changed is the record's again; a use it had spent is there still)
      const [last, did] = h.HND_did || [], u = last && netUseRef(last) === g[0] ? last : netUseOf(g[0]), a = h.act, N = ED.L && ED.L.HND; h.HND_key = null; if (a && (a === did || (u && a.atUse === u))) endAction(h); if (!u) return;
      u.NET_own = 0; if (u.thing) u.thing.NET_own = 0; if (N) netUseBack(N, u);
    }
  },
  way: { go(h, g) { h.NET_way = !!g[0]; return true; } }   // (a tap or a hold: tapOrHold)
}, HND_FILED.did);
BUS.on('use', e => { if (ED.net === 'client' && e.what === 'begin' && e.h === netOwn()) { const r = netUseRef(e.u); if (r) netDid('use', e.h, e.h.aim, [r]); } });
/** A guest first sees the knee a few frames behind the host and its press must make the return journey.
 *  Allow one round trip plus the module's view delay, only for a guest who can reach it. The reel itself still ends on time. */
function netKneeDelay(m) {
  if (ED.net !== 'host') return 0;
  return ED.heroes.some(h => h.net && EXE_player(h) && EXE_within(h, m, EXE_reach(h)) &&
    ED.L.map.los(h.x, h.y, m.x, m.y)) ? NET_X.lag + .1 : 0;
}
/** may monster m be had by hero h of another copy, which had it within `range` of him: no other has it, it is a body that can be */
function netHaves(h, m, range, x, y) {
  if (!m?.alive || m.exeBy || (m.act && m.act.rank >= 6 && m.act.by !== h) || (m.boss ? !BRD_had(h, m) : m.arch.bossBody || !exeBody(m))) return false;
  if (!EXE_within(h, m, range, 48)) return false;
  // The guest's position for it can be a few frames older. Do not put it back across a gap either.
  return m.boss || range <= EXE.range.finish || EXE_within(h, { x, y, r: m.r }, range, 48);
}
/** Allow for a recent reel as ever. Ice alone is no opening on a healthy monster. */
const netReeled = (h, m) => (m.reelT > 0 && m.reelT > game.time - .6) || (m.st.freeze && exeKind(h, m) === 'finish');
/** an execution his own copy began (d: netDid's 7): of the same monster, where it stood there (it had not heard yet where it went since), if it may be had here still (thrown since, it is put back: else the two copies play it at two places), or he has it in his hands here too */
function netExecute(h, d) {
  const m = NET.get('foe', d.x), kind = d.y & 1 ? 'silent' : 'finish', [x, y] = d.m;
  if (!netHaves(h, m, EXE_reach(h, kind, m), x, y) || !(m.boss || (m.act && m.act.by === h) || (kind === 'silent' ? m.arch.takedown || RST_had(m) : netReeled(h, m)))) return false;
  if (Math.hypot(m.x - x, m.y - y) < 90 && ED.L.map.los(m.x, m.y, x, y)) { m.x = x; m.y = y; collideUnit(m); }
  netAs(h, () => exeStart(h, m, kind, [d.y >> 1, d.a])); return true;
}

/* ---------- a player's input, as the host reads it ---------- */
/** what player h's own device sends (NET.input), in the shape a hero reads: heroInput's, with his move on the ground (m), where
 *  he aims (g) and the angle (o), the device (v) and what he began (e: netDone). Another copy's: numbers are checked, its actions only those
 *  named */
function netInput(h) {
  const I = () => NET.input(h.pid), X = () => { const q = I(); return (q && q.extra) || {}; }, has = a => NET_ACTS.includes(a), ask = k => (a, w) => { const q = !h.NET_catch && has(a) && I(); return q ? q[k](a, w) : false; };
  // on the host his skills and rolls are what his own copy says it began (netDone); a slot's key is asked for an action that takes it (slots: a keg in his hands, a lip) and for a channel he holds
  const host = () => ED.net === 'host', busy = a => a.length === 2 && !!h.act && !!h.act.slots, roll = () => h.NET_roll || null, slot = a => a.length === 2;
  return { aimSource: 'bot', padAim: null, name: '', get extra() { return X(); },
    get worldMove() { const q = host() && roll(); if (q) return [Math.cos(q.a), Math.sin(q.a)]; const m = X().m; if (!Array.isArray(m)) return [0, 0]; const x = netNum(m[0]) / 100, y = netNum(m[1]) / 100, l = Math.hypot(x, y); return l > 1 ? [x / l, y / l] : [x, y]; },
    get aimAt() { const g = X().g; return Array.isArray(g) && Math.abs(netNum(g[0], 1e9)) < 1e6 && Math.abs(netNum(g[1], 1e9)) < 1e6 ? [g[0], g[1]] : [h.x + Math.cos(h.aim) * 60, h.y + Math.sin(h.aim) * 60]; },
    get aim() { const o = X().o; return typeof o === 'number' && isFinite(o) ? o : null; }, get lastDevice() { const v = X().v; return v === 't' ? 'touch' : v === 'p' ? 'gamepad' : 'keyboard'; }, assist: false,   // (Touch assists' own swings are his copy's: it says them as any)
  
    move: () => [0, 0], pressed: ask('pressed'), released: ask('released'), repeat: ask('repeat'),
    buffered(a, w) { if (host() && (a === 'dodge' || (slot(a) && !busy(a)))) return a === 'dodge' && !!roll(); const q = !h.NET_catch && has(a) && I(); return q ? q.buffered(a, w) : false; },
    down(a) { if (host() && slot(a) && !(h.act && h.act.hold)) return false; const q = has(a) && I(); return q ? q.down(a) : false; },
    consume(a) { if (host() && a === 'dodge' && roll()) { h.NET_do.shift(); h.NET_roll = null; } const q = has(a) && I(); if (q) q.consume(a); }, suppress(a) { const q = has(a) && I(); if (q) q.suppress(a); }, press(a) { const q = has(a) && I(); if (q) q.press(a); },
    consumeAll() { const q = I(); if (q) q.consumeAll(); }, clear() { const q = I(); if (q) q.clear(); }, label: () => '', rumble() {}, stopRumble() {} };
}
/** what this copy's player sends with his presses: his move on the ground x 100, the point he aims at (a carried keg's: where it would
 *  be thrown), the angle, the device, that he sprints (s), and what he has just begun here. While he still falls into a place here his stick says nothing: the
 *  host's copy of him fell half a second sooner, is on its feet by then and would run off with it, and he be thrown after it once he is free
 *  (60 and more). One who comes back at the host's word is level with it (netInto) and says what he does */
function netExtra() {
  const h = netOwn(); if (!h || !h.alive) return {};
  const I = h.bot ? h.bot.input : heroInput(h), mv = h.picks ? [0, 0] : I.move(), down = h.act && h.act.arrives && !h.act.free && !h.act.NET_even, m = down ? [0, 0] : I.worldMove || game.view.screenDirToGround(mv[0], mv[1]), at = h.bot && I.aimAt, soft = RST_softly(h), g = at || (h.act && h.act.aims && h.act.aims(h)) || [h.tx, h.ty], dev = I.lastDevice;
  const x = { m: [Math.round(m[0] * soft * 100), Math.round(m[1] * soft * 100)], g: [netR1(netNum(g[0], h.x)), netR1(netNum(g[1], h.y))], o: Math.round((at ? Math.atan2(at[1] - h.y, at[0] - h.x) : h.aim) * 1000) / 1000 };
  const D = NET_X.did = NET_X.did.filter(d => game.time - d.t < .4); if (D.length) x.e = D.slice(-4).map(d => [d.n, d.k, d.a, d.g[0], d.g[1], Math.round((game.time - d.t) * 1000)].concat(d.g.slice(2, 8)));   // (what he has just begun here, in order: netDone)
  if (h.act && h.act.says) { const q = h.act.says(); if (q) x.q = q; }   // (what he rides, and where he has it: 34a-holds.js)
  if (!MOV.off && h.bot && !HND_hand(h)) x.v = 'b'; else if (dev === 'touch') x.v = 't'; else if (dev === 'gamepad') x.v = 'p'; if (h.STB_go && h.STB_go.on) x.s = 1;   // (he sprints: 24b-step-and-blade.js)
  return x;
}
/** E.Hub's state in a shared world: this copy's input frame, its number and the world's time kept (how far behind the host is,
 *  netHeard, and which frame carries a press: netSpent) */
function netState(b) { const s = NET.state(b); if (s) { NET_X.sentN = b.n; NET_X.sends.push([b.n, game.time]); if (NET_X.sends.length > 120) NET_X.sends.shift(); } return s; }

/* ---------- the kinds ---------- */
const NET_ST = Object.keys(REG.statuses);
/** a unit's statuses for a record: [index, stacks, ...], 0 for none. Of what takes it whole (NET_LEFT) how much is left, in tenths below 0: its body goes by that (30-foe-ails.js) */
const NET_LEFT = new Set(['stun', 'freeze', 'fear']);
function netSt(u) { let o = 0; for (const id in u.st) { const i = NET_ST.indexOf(id); if (i >= 0) (o || (o = [])).push(i, u.st[id].n || (NET_LEFT.has(id) ? -Math.max(1, Math.round(10 * ailLeft(u, id))) : 0)); } return o; }
/** a record's statuses on a unit here: each kept alive while the record has it (their damage is the host's: power 0, so only their
 *  sparks and their slowing run here), the rest gone */
function netStPut(u, v) {
  const on = new Set(); if (Array.isArray(v)) for (let k = 0; k + 1 < v.length; k += 2) { const id = NET_ST[v[k]]; if (!id) continue; on.add(id); const n = netNum(v[k + 1]), s = u.st[id] || (u.st[id] = { t: .4, p: 0, n: 1 }); s.t = Math.max(s.t, .4); if (n < 0) s.k = -n / 10; else s.n = n || s.n; }
  for (const id in u.st) if (!on.has(id) && u.st[id].p === 0) delete u.st[id];
}
/** a swing for a record: how far it is (its count x 4 + its phase + u: never falling, so a record read between two swings never
 *  shows the old one's strike: 98-hub.js's mp), or null; T is the sender's memory */
function netSwing(T, st) {
  const i = st && st.spec ? HUB_PHASES.indexOf(st.phase) : -1; if (i < 0) { T.spec = null; T.mp = -1; return null; }
  const u = i + clamp(st.u || 0, 0, .999); if (st.spec !== T.spec || u < T.mp - 1e-6) T.n = ((T.n || 0) + 1) % 10000;
  T.spec = st.spec; T.mp = u; return netR2(T.n * 4 + u);
}
const netPhase = v => { const r = v - 4 * Math.floor(v / 4), i = Math.min(2, Math.floor(r)); return { phase: HUB_PHASES[i], u: r >= 3 ? 1 : clamp(r - i, 0, 1) }; };
/** a hero's record: his frame as a ghost race sends it (his place, his body's state), and the action he is in when it is no skill's
 *  (an: his skills' are told as they begin), and in it the use he is at and how far (us, uk) */
for (const k of ['an', 'us', 'uk']) HUB_KEYS.add(k);
function netHeroPack(h) { const f = hubFrame(null, h), a = h.act; if (f && a && !a.skill && a.name) { f.an = a.name; const r = a.atUse && !a.over ? netUseRef(a.atUse) : null; if (r) { f.us = r; f.uk = netR2(a.k || 0); } } return f; }
const NET_HERO = { x: 0, y: 0, z: 0 };
/** his numbers: [life, most, ember, most, potions, rolls, level, xp, gold, flags (1 fallen), kills, pages or brood, the last kit heard,
 *  his last hurt ([count, angle, how many times knocked down, the last of them (1, or 2 for long), his action broken, how far it shoves him x, y]), statuses, cooldowns ([id, the hub's time it ends]), how he fell (foeLiesSay's 4, 30-foe-falls.js; 0: he
 *  stands. Who raises him is in that one's own record: us), the number of the first thing his own copy says he began that still waits to begin here (0: none), and in versus his lives, knock-outs, falls and the seconds until he is back ([4])] */
function netVitPack(h) {
  const cd = []; for (const id in h.cds) if (h.cds[id] > .05) cd.push(id, netR1(HUB.now + h.cds[id]));
    const r = [Math.ceil(h.hp), Math.round(h.maxHp), Math.floor(h.ember), Math.round(h.maxEmber), h.potions, h.dodges, h.level, Math.round(h.xp), h.gold, h.dead ? 1 : 0, h.kills || 0, h.manuscript || h.brood || 0, h.NET_kq || 0, h.NET_hu || 0, netSt(h), cd.length ? cd : 0, h.dead && h.lies ? foeLiesSay(h) : 0, h.NET_do && h.NET_do.length ? h.NET_do[0].n : 0];
  if (h.vs) r.push([h.vs.lives, h.vs.ko, h.vs.falls, Math.ceil(Math.max(0, h.vs.rise))]); return r;
}
/** a monster's record: [x, y, z, facing, life, flags, swing, what it swings (its attack's index, or null where its state says), statuses, its
 *  body's state (netPose), its fade, how often it blinked away, a boss's phase, what has hold of its body (netActPack: 3 places), what its archetype names
 *  (netFoeNet)], cut after the last that says anything. Flags: 1 aware, 2 dormant, 4 staggered, 8 in the air, 16 untargetable, 32 turns with each critical hit,
 *  64 reeling, 128 being executed, 256 burning (the King's dead), 512 alarmed, 1024 enraged, 2048 spared for the key */
const NET_FOE_OWN = 16;   // (where its archetype's own fields begin)
function netFoePack(m) {
  const rs = netRigWords(m), T = m.NET_T || (m.NET_T = {}), at = rs && rs.attack ? rs.attack : m.atk && m.atk.state, sw = netSwing(T, at);
  // A snapshot can fall between a hit and EXE_reels. Send the key with the first protected pose:
  // otherwise a quill can register a hit on the guest on that first frame alone.
  const reel = m.reelT > game.time && (m.EXE_until !== undefined || m.OPN_spared || m.st.freeze || m.act?.rank >= 4 || !EXE_grants());
  const fl = (m.ai && m.ai.aware ? 1 : 0) | (m.dormant ? 2 : 0) | (m.stunT > 0 ? 4 : 0) | (m.air ? 8 : 0) | (m.untargetable ? 16 : 0) | (m.NET_cr ? 32 : 0) | (reel ? 64 : 0) | (m.exeBy ? 128 : 0) | (m.bosBurning ? 256 : 0) | (m.alarmed ? 512 : 0) | (m.bosRage ? 1024 : 0) | (m.act?.EXE_grace ? 2048 : 0);
  if (T.x !== undefined && Math.hypot(m.x - T.x, m.y - T.y) > 40 + 600 * Math.max(0, game.time - T.t)) m.NET_bl = ((m.NET_bl || 0) + 1) % 10; T.x = m.x; T.y = m.y; T.t = game.time;
  const r = [netR1(m.x), netR1(m.y), netR1(m.z || 0), netR2(m.facing), Math.ceil(m.hp), fl, sw, sw === null || (rs && rs.attack) ? null : m.next || 0, netSt(m), netPose(m), m.fade === undefined || m.fade >= 1 || m.MKB_fo ? null : netR1(m.fade) + (m.MON_bl || m.bosVanish ? 2 : 0), m.NET_bl || 0, m.phase > 0 ? m.phase : 0, ...netActPack(m)];   // (MKB_fo: the dark's own, each copy's by its own lights. A fade of 2 to 3: it blinks, drawn into a line of light: DWN_thinOf)
  const N = netFoeNet(m); if (N) r.push(...N.read(m));
  let n = r.length; while (n > 6 && (r[n - 1] === null || r[n - 1] === 0)) n--; r.length = n; return r;
}
/** what a monster's rig is told by whatever has it: its act's own words (30-foe-acts.js), and its mind's where the act leaves it one */
const netRigWords = m => { const a = m.act; return !a ? m.rigState : a.noMind ? a.rig || null : a.rig ? Object.assign({}, m.rigState, a.rig) : m.rigState; };
/** the act that has a monster's body, for its record: [its kind (ten times its place in the registry, the same on every copy, and the last digit of its count, below), twice its count (how many acts
 *  the monster has had) and how far it is (0 to 1), whose hands it is in (a hero -1 less his player's number, a monster its number and 1, nobody 0)]. The middle one only ever grows, so that a copy sliding between two
 *  records never sees an act run back: it stays full for half a second after its end. (It slides into the next act's while the kind is the old one's still: the digit tells whose it is) */
function netActPack(m) {
  const a = m.act; if (!a) return [0, m.actN && m.NET_actT > game.time ? 2 * m.actN + 1 : 0, 0]; m.NET_actT = game.time + .5; const by = a.by;
  return [netActCode(a.name, a.n), netR2(2 * a.n + clamp(a.u || 0, 0, 1)), !by ? 0 : by.team === 'hero' ? -1 - netPid(by) : netNum(NET.idOf(by), -1) + 1];
}
const NET_KINDS = () => NET_X.acts || (NET_X.acts = Object.keys(REG.foeActs)), netActCode = (name, n) => 10 * (NET_KINDS().indexOf(name) + 1) + n % 10;
/** the same on a client: a stand-in for the host's act, with its kind's flags, picture and place, so that whoever asks m.act reads what he would on the host's copy; it runs nothing (net: true). What this
 *  copy's own hero began (no stand-in: he takes hold of it, he throws it) stays as it is here until the host has had the time to begin it too, and is his no more where the host does not say so then,
 *  or says that it is in somebody else's hands ('lost') */
function netActPut(m, code, v, by) {
  const S = code > 0 ? REG.foeActs[NET_KINDS()[Math.floor(code / 10) - 1]] : null, was = m.act, whose = by < 0 ? netHero(-1 - by) : by > 0 ? NET.get('foe', by - 1) || null : null;
  if (was && !was.net) { if (was.NET_till === undefined) was.NET_till = game.time + netBehind() + .3; if ((S && was.spec === S && !(was.by && whose && was.by !== whose)) || game.time < was.NET_till) return; endFoeAct(m, 'lost'); } else if (netMine(m)) return;
  if (!S) { m.act = null; return; } const d = code % 10, n = d + 10 * Math.round((v / 2 - d) / 10); let a = m.act;   // (n: its count, the one that ends in that digit)
  if (!a || a.spec !== S || a.n !== n) { a = m.act = { net: true, name: S.id, spec: S, rank: S.rank || 1, n, t: 0 }; for (const k of FOE_FLAGS) a[k] = !!S[k]; }
  a.u = clamp(v - 2 * n, 0, 1); a.by = whose;
}
/** how long it is until what this copy's own hero begins now shows here in the host's word (s): his word's way there, and how far behind the hub's clock this copy shows the world */
const netBehind = () => NET_X.lag / 2 + clamp(netNum(HUB.now - NET.now), 0, 1) + .1;
/** is monster m this copy's to move now: its own hero has it in hand, or let it go or threw it so short a time ago that the host's word of it has not come */
const netMine = m => (!!m.act && !m.act.net) || m.NET_own > game.time;
const netField = (v, deep = 2) => typeof v === 'number' ? (isFinite(v) ? netR2(v) : null) : typeof v === 'boolean' ? (v ? 1 : 0) : typeof v === 'string' ? v.slice(0, 16) : Array.isArray(v) && deep ? v.slice(0, 12).map(x => netField(x, deep - 1)) : v ? 1 : null;
/** what a monster's drawing reads beyond the record's own fields: its archetype's `net`, a list of paths into it ('ai.charge': a state that comes and goes with
 *  what holds it is gone with it, 'ai.cast.t') or { read: m => [values], put: (m, values, dt) => {} }, and `netStep(m, dt)`, what a client's copy does of its
 *  own each step (embers, an orbit). A new monster with a body or a drawing of its own names them in its def(); these are the ones older than this file
 *  (tools/hub-sim.mjs --purity finds what is missing) */
const NET_BP = ['bp.crouch', 'bp.rear', 'bp.fang', 'bp.lunge', 'bp.hurt', 'bp.curl', 'bp.dash'], NET_WORM = ['hz', 'bstJaw', 'bstSway', 'bstWrithe', 'bstLift'];
const NET_GIANT = ['HLD_n' /* not words */, 'BRD_b' /* not words */, 'BRD_n' /* not words */, 'BRD_x' /* not words */, 'BRD_h' /* not words */];   // (what every copy has to know of a boss that can be brought down: 35a-boss-rides.js)
const NET_FOE = {
  bloater: { read: m => !MOV.off && m.MON_swell ? [netR2(m.MON_swell)] : [], put(m, v) { if (!MOV.off && !netMine(m)) m.MON_swell = netNum(v[0]); } },   // (his own grip is worked out here, as is the last swelling of one already slain)
  wisp: ['ai.charge'], cinderking: NET_GIANT, boneking: NET_GIANT, colossus: NET_GIANT, fleshtitan: NET_GIANT, reaver: NET_GIANT, cultist: ['ai.rite.t', 'ai.rite.spots'], brute: ['sp.kind', 'sp.v', 'dazeK', 'HLD_n' /* not words */], duelist: ['sp.kind'], monk: ['sp.kind', 'openK'], bulwark: ['openK', 'SHD_off' /* not words */], imp: ['ai.cast.t'], crawler: NET_BP, webspinner: NET_BP, broodling: NET_BP, broodmother: NET_BP.concat(['bstLift'], NET_GIANT), burrower: NET_WORM, wyrm: NET_WORM.concat(NET_GIANT),
  eye: ['ai.beam.t', 'ai.beam.warm', 'ai.beam.reach', 'ai.beam.ang', 'ai.beam.x', 'ai.beam.y', 'bstLook', 'bstCharge'],
  warden: { read: m => { const W = m.ai.wd, q = W && W.mind; return W ? [W.rung ? 1 : 0, netR1(W.ring || 0), q.state, netR1(q.level)] : [null]; }, put(m, v) { if (v[0] === null || v[0] === undefined) return; const W = WDN_state(m); if (v[0] && !W.rung) W.rungAt = game.time; W.rung = !!v[0]; W.ring = netNum(v[1]); W.mind.state = v[2]; W.mind.level = netNum(v[3]); } } };
const NET_STEP = { wisp: (m, dt) => { m.ai.t = (m.ai.t || 0) + dt; }, cinderking: (m, dt) => BOS_kingEmbers(m, dt) };
const NET_NETS = new WeakMap();
function netFoeNet(m) {
  const n = m.arch.net || NET_FOE[m.kind]; if (!n) return null; if (!Array.isArray(n)) return n; let N = NET_NETS.get(n); if (N) return N;
  const P0 = n.map(p => p.split('.')), keep = new Set(['ai', 'bp']);
  NET_NETS.set(n, N = { read: o => P0.map(ks => { let v = o; for (const k of ks) v = v === null || v === undefined ? undefined : v[k]; return netField(v); }),
    put(o, r) { P0.forEach((ks, i) => { const v = r[i] === undefined ? null : r[i], last = ks[ks.length - 1]; let q = o; for (let k = 0; k < ks.length - 1; k++) { const s = ks[k]; if (v === null && !keep.has(s)) { q[s] = null; return; } q = q[s] || (q[s] = {}); } q[last] = v; }); } });
  return N;
}
/** what a monster's body is told beyond its walk: a Humanoid's pose, look and lift (netRigWords, its attack's spec as hubSpec
 *  gives it), a Blob's squash ([squash, squint, flap, walk, hang]); 0 for none (and for a Blob an act has: its kind says it) */
function netPose(m) {
  const b = m.act && m.act.noMind ? null : m.blobState, s = netRigWords(m);
  if (m.blob) return b ? [netR2(b.squash || 0), b.squint ? 1 : 0, netR1(b.flap || 0), netField(b.walk) || 0, netField(b.hang) || 0] : 0;
  if (!s) return 0;
  let o = 0; for (const k in s) { const v = s[k], n = HUB_RS[k] || k; if (HUB_OWN.has(k) || v === null || v === undefined || v === false) continue; const w = v === true ? 1 : typeof v === 'number' && isFinite(v) ? netR2(v) || Math.sign(v) / 100 : typeof v === 'string' ? v.slice(0, 16) : undefined; if (w !== undefined) (o || (o = {}))[n] = w; }
  if (s.attack && s.attack.spec) (o || (o = {})).m = hubSpec(s.attack.spec);
  return o;
}
/** the number a monster's own look and its way of going are worked out from (m.ph: what each copy reckons by itself, 33a-beasts-by-hand.js): each copy rolls one, so one that is born in play has it from its number in the shared world */
const netPh = id => E.hash2(id, 29) * TAU;
/** what a client needs to make a monster that came while the depth was played (the ones it was built with it has): its kind and place, and
 *  what spawnMonster was told or rolled */
function netFoeBorn(m) {
  const d = { k: m.kind, x: netR1(m.x), y: netR1(m.y), l: m.level, h: m.maxHp, p: m.pal };
  if (m.el !== (m.arch.el || 'phys')) d.e = m.el; if (m.elite) { d.q = m.elite; d.n = m.name; } if (m.affixes.length) d.a = m.affixes; if (m.scale !== 1) d.s = m.scale; if (m.pack) d.g = m.pack; if (m.glow) d.w = m.glow;
  if (m.spawnT <= 0) d.i = 1; if (m.act && m.act.name === 'rising') d.c = m.act.n;   // (c: it comes up out of the floor, by its act's own number)
  if (m.boss && m.bossDef && REG.bosses[m.bossDef.id] === m.bossDef) { d.b = m.bossDef.id; if (ED.mode === 'proving') d.v = PROVE.wave; }   // (v: a wave's boss is composed, from the wave's number alone: 90-scenes.js proveBoss)
  if (m.arch.netBorn) d.o = m.arch.netBorn(m);
  return d;
}
function netFoeMake(id, d) {
  if (!d || !Object.hasOwn(REG.archetypes, d.k)) return null; if (Number.isInteger(d.v) && d.v > 0 && d.v < 1000 && proveBoss(d.v) !== d.b) return null;
  return netMake(() => hubSeeded('spawn:' + id, () => {
    // A roost changes the birth coordinates. Only the host chooses it (the bat's netBorn).
    const m = d.b && Object.hasOwn(REG.bosses, d.b) ? spawnBoss(d.b, netNum(d.x), netNum(d.y), {}) : spawnMonster(d.k, netNum(d.x), netNum(d.y), { level: d.l, el: d.e, elite: d.q || 0, name: d.n, affixes: Array.isArray(d.a) ? d.a : d.q ? [] : undefined, scale: d.s, pal: d.p && typeof d.p === 'object' ? d.p : undefined, instant: !!d.i, roost: false });
    if (!m) return null; if (!MOV.off) m.ph = netPh(id);
    if (m.boss) ED.boss = m; if (d.h > 0) m.hp = m.maxHp = d.h; if (d.g) m.pack = d.g; if (Array.isArray(d.w)) m.glow = d.w; m.NET_id = id; m.cool = 9;
    if (m.arch.netMade) m.arch.netMade(m, d.o); if (netNum(d.c) > 0 && !MOV.off) { netActPut(m, netActCode('rising', netNum(d.c)), 2 * netNum(d.c), 0); if (m.act) FAL_first(m, m.act); }   // (as it is first seen here too: 30-foe-falls.js)
    return m;
  }));
}
/** a monster's record on a client: where it is and how fast (its walk), its swing, its state; a fall in its life shows (netFoeHurt) */
function netFoePut(m, r, dt, rate) {
  const f = r[5] | 0, was = m.NET_f === undefined ? f : m.NET_f, boss = m.boss; m.NET_f = f; if (!m.NET_id) m.NET_id = NET.idOf(m);
  netActPut(m, netNum(r[13]), netNum(r[14]), netNum(r[15])); const mine = netMine(m);
  if (m.act?.net) EXE_spare(m, !!(f & 2048));   // (take the host's word. A client sees only its own player and may already be moving a body of its own.)
  if (!mine) {
    m.x = r[0]; m.y = r[1]; m.z = r[2]; m.facing = r[3]; m.vx = rate(0); m.vy = rate(1); m.vz = rate(2); m.air = !!(f & 8);
    // The floor is exactly zero. Once at rest, a correction smaller than the record can carry
    // must not leave a climber hanging just above or below it. Keep the whole arc in motion.
    if (!m.air && !m.act && !m.vz && netR1(m.z) === 0) m.z = 0;
  }
  // A kick has spent its opening here. While this copy still moves the body, the host's older reel must not
  // offer a second execution where it lands. Restore a survivor's reel without forgetting the strike (netFoeGone).
  if (!mine && m.NET_spentReel) m.NET_spentReel = false;
  if (m.ai) m.ai.aware = !!(f & 1); m.stunT = f & 4 ? Math.max(m.stunT, .05) : 0; m.untargetable = !!(f & 16); m.reelT = f & 64 && !m.NET_spentReel ? game.time + .1 : 0; m.alarmed = !!(f & 512);
  if (!(m.exeBy === netOwn() && m.exeBy)) m.exeBy = f & 128 ? NET_HERO : null;
  if (f & 256 && !m.bosBurning) m.bosBurning = true;
  netStPut(m, r[8]);
  const hp = netNum(r[4], m.hp); if (hp < m.hp) netFoeHurt(m, m.hp - hp, ((f ^ was) & 32) !== 0); m.hp = hp;
  const p = r[9], sw = typeof r[6] === 'number' ? netPhase(r[6]) : null;
  if (m.blob) { if (Array.isArray(p)) m.blobState = { squash: netNum(p[0]), look: [Math.cos(m.facing) * 30, Math.sin(m.facing) * 30], squint: !!p[1], flap: netNum(p[2]), walk: p[3] || undefined, hang: p[4] || undefined }; }
  else if (p && typeof p === 'object') { const s = hubRigState(Object.assign({ x: 0, y: 0, z: 0 }, p)); for (const k of ['x', 'y', 'z', 'vx', 'vy', 'facing']) delete s[k]; if (p.m !== undefined && sw) s.attack = { spec: hubUnspec(p.m), phase: sw.phase, u: sw.u }; if (!m.act || !m.act.noMind) m.rigState = s; else if (!mine) { m.act.rig = s; m.rigState = null; } }
  else if (!(boss && m.dormant)) { m.rigState = null; if (m.act && !mine) m.act.rig = null; }
  const at = sw && r[7] !== null && r[7] !== undefined && m.arch.attacks ? m.arch.attacks[r[7]] || m.arch.attacks[0] : null;
  if (at && at.spec) { const A0 = m.atk && m.atk.NET_a ? m.atk : (m.atk = { NET_a: true, busy: true, t: 0 }); if (A0.phase !== sw.phase) { A0.t = 0; if (sw.phase === 'active') sfx('swing', { vol: .15 }); } else A0.t += dt; A0.spec = at.spec; A0.phase = sw.phase; A0.u = sw.u; A0.state = { spec: at.spec, phase: sw.phase, u: sw.u }; m.next = r[7]; } else m.atk = null;
  if (typeof r[10] === 'number') { m.thins = r[10] >= 2; m.fade = r[10] % 2; } else if (!m.MKB_fo) { m.fade = undefined; m.thins = false; }
  const N = netFoeNet(m); if (N) N.put(m, r.slice(NET_FOE_OWN), dt);
  if (f & 1024) { if (!m.bosRage) m.bosRage = { t: 0, dur: 99, k: 1 }; } else m.bosRage = null;
  if (boss) { if (m.dormant && !(f & 2)) wakeBoss(m); const ph = netNum(r[12]); if (ph > (m.phase || 0)) netPhaseUp(m, ph); }
}
/** a monster struck, as foeReact shows it: the flash (or its outline), a flinch and the number (none for a while where one number stands for
 *  many of them: m.NET_sumT, till when); what this copy's own blow showed as it struck (netEcho) is not shown again */
function netFoeHurt(m, d, crit) {
  if (!(m.NET_echoT > game.time - .4)) { if (m.boss || m.elite) m.rimT = .08; else m.flash = .06; const B = m.rig || m.blob || m.body, q = nearestHero(m.x, m.y); if (B && B.kick && !m.boss) B.kick(2); if (q) beastFlinch(m, angTo(q, m), 60); }
  if (crit || d > m.maxHp * .03) m.flash = Math.max(m.flash, .05);
  if (!(m.NET_sumT > game.time)) damageNumber(m, d, crit, 'phys'); if (crit) P.impact(m.x, m.y, (m.z || 0) + (m.head || 20) * .55, 9, '#ffd23a');
}
/** why a monster is gone, for a client: ['p'] into a pit, ['g'] gone alive, else [its throw: speed, height], 1 where no body is left, and how it dies and lies (foeLiesSay, 30-foe-falls.js: 4 places) */
function netFoeWhy(m) {
  if (m.falling) return ['p', netR1(m.vx), netR1(m.vy)]; if (m.alive) return ['g'];
  return ['d', netR1(m.vx), netR1(m.vy), netR1(m.vz || 0), netR1(m.z || 0), m.gone ? 1 : 0, ...foeLiesSay(m)];
}
/** this copy's hero has nothing in hand after all, whatever he was doing with it (holds: m: another had monster m first, or it stood again on the host's side): he lets it be, where he is
 *  (an execution's own end would fell it) */
function netMissed(m) { const h = netOwn(), a = h && h.act; if (!m || !actHolds(a, m)) return; if (a.name === 'execute') a.end = null; endAction(h); if (m.exeBy === h) m.exeBy = null; if (m.act && m.act.by === h) endFoeAct(m, 'lost'); h.inv = Math.min(h.inv, .2); }
/** a monster gone on a client: foeDie's picture (30-monsters-core.js) with none of its rules: the throw along the blow, the gore, the topple
 *  (updateCorpses); a boss's fall as its 'kill' shows it (35-bosses-core.js) */
function netFoeGone(m, why) {
  if (m.exeBy && m.exeBy === netOwn() && m.hp > 0 && !m.NET_felled) netMissed(m);
  const W = m.act && m.act.rig; if (W && W.paired) m.lies = { paired: W.paired }; EXE_leftSo(m);   // (as a finisher or a throw left it: 23-executions.js)
  if (m.act && m.act.net) m.act = null; else endFoeAct(m, 'dead'); m.alive = false; m.atk = null; m.deadT = 0; m.st = {}; if (why === 'swept' || why === 'replaced' || !Array.isArray(why)) return;
  const id = m.NET_id; if (id) { NET_X.dead.set(id, { m, t: game.time }); if (NET_X.dead.size > 64) NET_X.dead.delete(NET_X.dead.keys().next().value); }
  m.hp = 0; m.vx = netNum(why[1]); m.vy = netNum(why[2]);
  if (why[0] === 'p') { m.alive = true; BUS.emit('netFall', { m }); return; }
  if (why[0] === 'g') { m.gone = true; return; }
  m.vz = netNum(why[3]); m.z = netNum(why[4]); m.gone = why[5] === 1; foeLiesPut(m, why.slice(6));
  if (m.noGore) {} else if (m.rig) P.bits(m.x, m.y, 8, 6, [m.rig.C.skin, m.rig.C.cloth, m.rig.C.boot]); else if (m.blob) { const c = m.blob.C; P.bits(m.x, m.y, m.z + 6, 12, [c.base, c.lt, c.dk]); P.ring(m.x, m.y, 3, 22, c.lt, .3); } else if (m.body) BST_ichor(m);
  if (m.elite) { sfx('explode', { vol: .4 }); P.glints(m.x, m.y, 16, 10, m.elite === 2 ? '#ffd36a' : '#6a9aff'); }
  if (m.arch.netDie) m.arch.netDie(m);
  ED.corpses.push(m); ED.stats.kills++;
  if (m.boss) { if (ED.boss === m) ED.boss = null; const own = m.lies && m.lies.own; game.flash('#fff4d0', own ? .1 : .3, own ? .4 : undefined); shake(8); if (!own) P.explosion(m.x, m.y, 10, 2, { flash: false }); sfx('boom'); A.music('victory'); const h = netOwn(); if (h && h.alive) MAN_wishFor(h, 'victory', 2); if (h) heroKeys(h).rumble(1, .6); }
}
/** a boss enraged on a client (its next phase: 35-bosses-core.js): the flash, the roar (BOS_intro), what it says */
function netPhaseUp(m, ph) {
  const B = m.bossDef || {}; m.phase = ph; m.introT = 1.2; game.flash('#ff8a5a', .2, .6); sfx('boom'); shake(5); P.ring(m.x, m.y, 6, 60, '#ff8a5a', .5);
  if (B.onPhase) B.onPhase(m, ph); notify(CAPS(TX('bosses.enraged', { boss: m.name })), '#ff8a5a', 2);
}
/** what a client does with each monster a step, once its record is in: its timers, its statuses' sparks, a boss's slumber and roar (36-bosses.js
 *  BOS_bossStep: they are poses of the step), what its archetype shows of its own (netStep), and its body. One in somebody's hands goes where they are on this copy. What this copy's own hero
 *  began (an act of his doing, a throw and its flight) runs here as on the host's copy, for as long as its word is behind (NET_own) */
function netFoes(dt) {
  const own = netOwn(); let held = false;
  for (const m of ED.foes) {
    m.flash -= dt; m.rimT = (m.rimT || 0) - dt; if (m.spawnT > 0) { m.spawnT -= dt; continue; }
    tickStatus(m, dt);
    if (m.boss) { if (m.introT > 0) m.introT -= dt; if (m.dormant || m.introT > 0) BOS_bossStep(m, dt); }
    const S = m.arch.netStep || NET_STEP[m.kind]; if (S) S(m, dt);
    if (m.act && !m.act.net) { if (m.act.rank < 7) m.NET_own = game.time + netBehind(); netAs(own, () => foeActStep(m, dt)); }   // (an execution's victim is the host's again as it falls)
    if (m.act && m.act.net && m.act.spec.show) m.act.spec.show(dt, m, m.act);
    if (m.act && m.act.placed) { held = true; continue; }
    if (netMine(m) && (m.air || (m.z > 0 && !m.canFly))) { m.NET_own = game.time + netBehind(); netAs(own, () => foeFlies(m, dt)); continue; }
    animFoe(m, dt);
  }
  if (held) foesInHands(ED.foes, dt);
}

/** a kind of thing a level holds, beside what it was built with: `read(t)` its state for the record (kept small: what a player sees of
 *  it), `put(t, r, dt, rate)` that state here, `step(t, dt, L)` what it does here in place of its own update (null: nothing; left out: its own,
 *  under the gates), `still` (never changes: never numbered), and for one that comes while a level is played `born(t)` and `make(data)`. A kind not
 *  listed runs its own update and is numbered for its going alone. A new kind of thing is filed from its own part (netFile({ things }): 17-hands.js; tools/hub-sim.mjs --census names what is
 *  not). What a player's own copy has just done to one (a use's press) it keeps for .8 s before the record has its say again */
const NET_THING = {
  deco: { still: true }, galevent: { still: true }, windmark: { still: true }, MOV_rope: { still: true }, MOV_post: { still: true }, throne: { read: t => [t.broken ? 1 : 0], put(t, r) { t.broken = r[0] ? 1 : 0; if (t.broken) t.heat = t.flare = 0; } },
  // a keg: where it stands, flies or is carried; 0 at rest, 1 lit, 2 in a hero's hands (who), 3 thrown (its height)
  keg: { lerp: true,
    read: t => [netR1(t.x), netR1(t.y), t.heldBy ? 2 : t.MOV_fly ? 3 : t.fuse >= 0 ? 1 : 0, t.heldBy ? t.heldBy.pid : t.MOV_fly ? netR1((MOV.flying.find(f => f.k === t) || { z: 0 }).z) : 0],
    put(t, r) {
      const s = r[2]; t.x = r[0]; t.y = r[1];
      if (s === 1 && !(t.fuse >= 0)) { t.fuse = .35; sfx('charge', { vol: .25, pitch: 2.5 }); } else if (s !== 1) t.fuse = -1;
      t.heldBy = s === 2 ? netHero(r[3]) : null; t.NET_z = s === 3 ? netNum(r[3]) : 0; t.NET_fly = s === 3; t.MOV_fly = false; t.hidden = s > 1; t.solid = t.hittable = s < 2; },
    step(t, dt) { if (!(t.fuse >= 0)) return; t.fuse = Math.max(.01, t.fuse - dt); if (Math.random() < .6) P.sparks(t.x, t.y, 16, 1, null, { color: '#ffd36a', hot: '#ffffff' }); } },
  ward: { read: t => [t.on > .5 ? 1 : 0, t.n || 0, t.spent > 0 ? Math.ceil(t.spent) : 0], put(t, r, dt) { if (r[0]) t.on = Math.min(1, t.on + dt * 7); t.n = Math.max(t.n, r[1]); if (r[2] ? Math.abs((t.spent || 0) - r[2]) > 1.2 : t.spent > 1.2) t.spent = r[2]; } },   // (spent: 48a-hands-a.js)
  vent: { read: t => [NET_VENT.indexOf(t.st)], put(t, r) { const s = NET_VENT[r[0]] || 'idle'; if (t.st !== s) { t.st = s; t.t = 0; if (s === 'warn' && BOS_near(t.x, t.y, 240)) sfx('bos_rumble', { vol: .3 }); } },
    step(t, dt) { t.cool = 9; const top = { idle: 0, warn: BOS_VENT_WARN, erupt: .9, burn: 1.8 }[t.st]; BOS_ventStep(t, dt); t.t = Math.min(t.t, Math.max(0, top - .03)); } },
  bosschest: { read: t => [t.opened ? 1 : 0, t.landed ? 1 : 0], born: t => ({ x: netR1(t.x), y: netR1(t.y), z: netR1(t.z), d: t.depth, b: t.big ? 1 : 0 }),
    make: d => { const c = BOS_chestDrop(netNum(d.x), netNum(d.y), { depth: d.d, big: !!d.b }); if (c) { c.x = d.x; c.y = d.y; c.z = netNum(d.z, 170); } return c; },
    put(t, r) { if (r[1] && !t.landed && !(t.z > 20)) { t.z = 0; t.vz = 0; } if (r[0] && !t.opened) { t.opened = true; t.hittable = false; } } },
  // the deeper mechanics' own
  nest: { read: t => [t.dead ? 0 : Math.max(1, Math.ceil(t.hp || 1)), t.maxHp || 0, t.birth > 0 ? 1 : 0],
    put(t, r) { if (r[1]) t.maxHp = r[1]; if (r[0] < t.hp) { t.flash = .08; t.sqV += 7; } t.hp = r[0]; t.NET_o = r[2]; if (r[0] || t.dead) return; t.dead = true; t.hittable = false; t.deadT = 0; t.mapColor = null; sfx('explode', { vol: .55, pitch: 1.4 }); P.bits(t.x, t.y, 10, 30, ['#c83a52', '#7a1a2c', '#ff8a9a']); P.ring(t.x, t.y, 4, 46, '#ff8a9a', .4); },
    step(t, dt, L0) { if (t.dead) { t.update(dt, L0); return; } t.flash -= dt; t.sqV += (-220 * t.sq - 11 * t.sqV) * dt; t.sq = clamp(t.sq + t.sqV * dt, -.35, .35); t.open = approach(t.open, t.NET_o ? 1 : 0, dt * 3.5); } },
  pylon: { read: t => [Math.round(t.charge * 20) / 20], put(t, r) { if (r[0] > t.charge + .12) { t.flash = .1; t.wob = 1; P.sparks(t.x, t.y, 16, 9, null, { color: '#ffe45a', hot: '#ffffff' }); sfx('zap', { vol: .4, pitch: .8 + r[0] * .8 }); } if (Math.abs(r[0] - t.charge) > .04) t.charge = r[0]; } },
  MKB_well: { still: true }, MKB_pad: { still: true }, bst_coil: { still: true },
  MKB_lantern: { read: t => [Math.ceil(t.fuel * 20) / 20], put(t, r) { if (r[0] > t.fuel + .2) { t.flare = 1; sfx('clang', { vol: .3, pitch: 1.4 }); } if (Math.abs(r[0] - t.fuel) > .06) t.fuel = r[0]; } },
  MKB_altar: { read: t => [Math.floor(t.charge * 10) / 10], put(t, r) { if (r[0] < .2 && t.charge >= .9) { t.pulse = 1; game.flash('#ff1a2a', .12, .35); sfx('boom', { vol: .45, pitch: .8 }); P.bits(t.x, t.y, 9, 28, ['#c81020', '#ff2a3a', '#5a0610']); P.ring(t.x, t.y, 6, 64, '#ff6a7a', .5); } if (Math.abs(r[0] - t.charge) > .12) t.charge = r[0]; } },
  bst_egg: { read: t => [t.cue >= 0 ? 1 : 0, t.z > 0 ? 1 : 0], born: t => ({ x: netR1(t.x), y: netR1(t.y), z: netR1(t.z), v: [netR1(t.vx), netR1(t.vy), netR1(t.vz)], h: t.hatchT, n: t.n, s: t.s }),
    make: d => BST_egg(netNum(d.x), netNum(d.y), { z: netNum(d.z), vx: netNum((d.v || [])[0]), vy: netNum((d.v || [])[1]), vz: netNum((d.v || [])[2]), hatch: typeof d.h === 'number' ? 1e9 : undefined, n: d.n, size: d.s }),
    put(t, r) { if (r[0] && !(t.cue >= 0)) t.cue = 0; }, step(t, dt, L0) { const c = t.cue; t.cue = Math.min(c, .85); if (c < 0) t.hatchT = 1e9; t.update(dt, L0); t.dead = false; },
    gone(t) { P.bits(t.x, t.y, 4, 10, ['#e8dcb0', '#c8b890', '#9ad84a']); P.ring(t.x, t.y, 2, 14, '#e8dcb0', .3); sfx('bst_squelch', { vol: .4, pitch: 1.3 }); } },
  rime: { read: t => [t.grow >= 1 ? 1 : 0], put(t, r) { if (!r[0] && t.grow >= 1) { t.grow = 0; t.hittable = t.solid = false; sfx('freeze', { vol: 1 }); sfx('crack', { vol: .9 }); game.flash('#bfefff', .12, .4); P.bits(t.x, t.y, 10, 28, ['#ffffff', '#dff8ff', '#9fdfff', '#5aa8d8']); P.ring(t.x, t.y, 4, 60, '#bfefff', .45); } else if (r[0] && t.grow < 1) { t.grow = 1; t.hittable = t.solid = true; } }, step(t, dt) { t.flash -= dt; if (t.grow < 1) t.grow = Math.min(.98, t.grow + dt / 18); } },
  bst_cocoon: { read: t => [t.hp], put(t, r) { if (r[0] < t.hp) { t.shake = .25; P.bits(t.x, t.y, 8, 4, ['#f0eef8', '#c8c4d8']); } t.hp = r[0]; }, gone(t) { P.bits(t.x, t.y, 8, 14, ['#f0eef8', '#c8c4d8', '#e8d8b0']); P.dust(t.x, t.y, 4, 6, { color: '#e8e4f0' }); } }
};
Object.assign(NET_THING, HND_FILED.things);
const NET_VENT = ['idle', 'warn', 'erupt', 'burn'];
const netThing = t => Object.hasOwn(NET_THING, t.kind) ? NET_THING[t.kind] : null;
/** a mechanic's own state a client never works out: `read(L0)` -> its record, `write(L0, v, dt)`; `sees`: its update may see the monsters here (it
 *  only marks them); `idle`: its update never runs on a client. Any other runs its update with none in sight, which moves this copy's hero and draws its weather
 *  alike on every copy. A new mechanic is filed here, {} where it needs nothing (tools/hub-sim.mjs --census) */
const NET_MECH = { wards: { sees: true }, timewell: { sees: true }, dark: { sees: true }, powder: {}, chasm: {}, gale: {}, magma: {}, ice: {}, brood: {}, pylons: {}, launch: {}, webs: {},
  bloodrush: { read: L0 => [(L0.MKB_rush || {}).n || 0, Math.round((L0.MKB_rush || {}).xp || 0)],
    write(L0, v) { const S = L0.MKB_rush; if (!S || !Array.isArray(v)) return; if (v[0] > S.n) { S.n = v[0]; S.t = MKB_BR.win; S.shake = 1; S.pop = .09; S.best = Math.max(S.best, S.n); S.mul = Math.min(MKB_BR.cap, 1 + (S.n - 1) * MKB_BR.per); const k = Math.pow(2, Math.min(24, S.n) / 12); sfx(Object.assign({}, MKB_SND.rush, { freq: 330 * k, to: 500 * k })); } else if (!v[0] && S.n) MKB_rushEnd(L0); S.xp = netNum(v[1]); } },
  flood: { read: L0 => L0.MKB_fl ? netR1(L0.MKB_fl.phase - HUB.now) : 0, write(L0, v) { if (L0.MKB_fl && isFinite(HUB.now)) L0.MKB_fl.phase = Math.max(0, HUB.now + netNum(v)); } },
  quake: { idle: true, read: L0 => [L0.bstQuake && L0.bstQuake.t < 1.1 ? netR1(L0.bstQuake.t) : 0, ...(L0.bstQuake ? L0.bstQuake.scars : []).slice(-6).map(s => [netR1(s.x), netR1(s.y), netR2(s.a), Math.round(s.len)])],   // (the first: the second before it shakes, which every body stands braced for)
    write(L0, v, dt) { const Q = L0.bstQuake || (L0.bstQuake = { t: 9, scars: [], rumble: 0 }), w = Array.isArray(v) ? netNum(v[0]) : 0; Q.t = w > 0 ? w : 9; for (const s of Array.isArray(v) ? v.slice(1) : []) if (!Q.scars.some(q => q.x === s[0] && q.y === s[1])) { Q.scars.push({ x: s[0], y: s[1], a: s[2], len: s[3], t: 0, seed: Math.random() * 9 }); sfx('bst_rumble', { vol: .6 }); } for (let i = Q.scars.length - 1; i >= 0; i--) if ((Q.scars[i].t += dt) > 9.5) Q.scars.splice(i, 1); } } };
Object.assign(NET_MECH, HND_FILED.mechs);
/** the uses' (17-hands.js) for the level's record: how far each that keeps its way has come ([its name, 0 to 1, ...]), and which have been taken away (u.dead), by number or, added in play, by name
 *  for as long as what they belonged to is there and has no new one of that name: no thing's own record tells it, and a corpse has none */
const netUseKey = u => u.built ? u.n : netUseRef(u);
function netUsesPack(L0) {
  const N = L0.HND; if (!N) return 0; const at = []; for (const u of N.uses) { const r = u.at > 0 ? netUseRef(u) : null; if (r) at.push(r, netR2(u.at)); }
  if (!N.ended.length) return at.length ? [at, []] : 0; const live = new Set(N.uses.map(netUseKey)); N.ended = N.ended.filter(u => u.built || !HND_lost(u));
  const gone = N.ended.map(netUseKey).filter(k => k !== null && !live.has(k)); return at.length || gone.length ? [at, gone] : 0;
}
/** and here: one a hero is at goes by him, this copy's own for half a second after too. What is gone goes, at once as that is heard; one added here under a name already gone stays, for it is a new
 *  one whose word has yet to come, unless half a second later it is said still. What this copy's own hands have spent stays spent for .8 s, as what they did to a thing does: is it there still
 *  on the host's (which never heard the press, or did something else by it), it is here again */
function netUsesPut(L0, r) {
  const N = L0.HND, busy = new Set(ED.heroes.map(h => h.act && h.act.atUse)); if (!N) return; const at = Array.isArray(r) && Array.isArray(r[0]) ? r[0] : [], gone = Array.isArray(r) && Array.isArray(r[1]) ? r[1] : [];
  const old = N.gone; N.gone = gone; for (const u of N.uses) { const k = gone.length ? netUseKey(u) : null; if (!gone.includes(k)) u.NET_off = 0; else if (!old.includes(k) || (u.NET_off && game.time - u.NET_off > .5)) u.dead = true; else u.NET_off = u.NET_off || game.time; }
  if (N.ended.length) { N.ended = N.ended.filter(u => u.NET_mine && !HND_lost(u)); for (const u of N.ended) if (game.time - u.NET_mine > .8) netUseBack(N, u); }
  for (const u of N.uses) { if (u.dead || busy.has(u) || u.NET_own > game.time) continue; const i = at.length ? at.indexOf(netUseRef(u)) : -1; u.at = i >= 0 ? clamp(netNum(at[i + 1]), 0, 1) : 0; }
}
/** use u, which this copy's own hands have spent, is there again (N: the level's HND), unless the host's is spent too, what it belonged to is gone, or there is a new one of its name */
function netUseBack(N, u) {
  const k = netUseKey(u); if (!u.dead || k === null || HND_lost(u) || N.gone.includes(k) || N.uses.some(q => q !== u && netUseKey(q) === k)) return;
  u.dead = false; u.NET_mine = 0; N.ended = N.ended.filter(q => q !== u); if (!N.uses.includes(u)) N.uses.push(u);
}
/** the level's record: the level's clock against the hub's, the waystone open, taken, the Proving Grounds' wave, whom the waystone waits for, each mechanic's (and versus' clock, vs), and the uses' (u) */
function netLevelPack(L0) {
  const S = standing(), on = L0.exit && L0.exit.open && !L0.leaving ? S.filter(h => DWN_onStone(h, L0)) : [], m = {};
  for (const id of L0.mechs || []) if (NET_MECH[id] && NET_MECH[id].read) m[id] = NET_MECH[id].read(L0);
  if (L0.FRD) m.five = L0.FRD.map(([a, b]) => [a.pid, b.pid]);   // (the boss is down, and who has clapped hands: 86a-friends.js)
  if (PTY.vs) m.vs = netR1((PTY.vs.over ? PTY.vs.t : PTY.vs.t - HUB.now));   // (versus' clock against the hub's, until it is over)
  return { t: netR1((L0.t || 0) - HUB.now), o: L0.exit && L0.exit.open ? 1 : 0, l: L0.leaving ? 1 : 0, w: ED.mode === 'proving' ? PROVE.wave : 0, q: on.length ? S.filter(h => !on.includes(h)).map(h => h.pid) : 0, m, u: netUsesPack(L0) };
}
function netLevelPut(L0, r, dt) {
  NET_X.level = r; if (isFinite(HUB.now)) L0.t = Math.max(0, HUB.now + netNum(r.t));
  if (r.o && L0.exit && !L0.exit.open) { L0.exit.open = true; if (!(ED.round && ED.round.done)) { notify(CAPS(TX('scene.waystone_wakes')), '#6fd6cc', 3); sfx('chime'); } }
  if (r.l && !L0.leaving) L0.leaving = true;
  if (ED.mode === 'proving' && r.w > PROVE.wave) { PROVE.wave = netNum(r.w); proveSays(PROVE.wave); playSong('deep2'); }
  if (Array.isArray(r.m?.five) && FRD_on()) { FRD_offer(L0); L0.FRD = r.m.five.slice(0, 6).filter(Array.isArray).map(p => [netHero(p[0]), netHero(p[1])]).filter(p => p[0] && p[1]); }
  netUsesPut(L0, r.u);
  if (r.m && typeof r.m === 'object') for (const id of L0.mechs || []) if (NET_MECH[id] && NET_MECH[id].write && r.m[id] !== undefined) NET_MECH[id].write(L0, r.m[id], dt);
}
const netThings = () => (ED.L && ED.L.things && ED.mode !== 'hub' ? ED.L.things : []);
const netPid = h => (h && h.pid !== undefined && ED.heroes.includes(h) ? h.pid : -1);
const NET = E.HubWorld.join(HUB, { game, places: true,
  kinds: {
    hero: { list: () => ED.heroes, id: h => h.pid, held: FRD_mine, pack: netHeroPack, lerp: ['x', 'y', 'z', 'vx', 'vy', 'mp', 'lw', 'pt', 'fd', 'fl', 'dn', 'uk', 'raiseFriend', 'takeHand', 'palmHigh', 'pairU', 'pairedU', 'peerX', 'peerY', 'handRX', 'handRY', 'handRZ'], angles: ['f', 'peerF'], area: 'a', first: true, apply: (h, r, dt) => netHeroPut(h, r, dt), gone: (h, why) => netLeft(h, why) },
    vit: { list: () => ED.heroes, id: h => h.pid, pack: netVitPack, prio: () => 8, apply: (h, r, dt) => netVitPut(h, r, dt) },
    foe: { list: () => ED.foes, pack: netFoePack, born: m => { m.NET_id = NET.idOf(m); if (!MOV.off) m.ph = netPh(m.NET_id); return netFoeBorn(m); }, why: netFoeWhy, make: netFoeMake, apply: netFoePut, gone: netFoeGone, lerp: [0, 1, 2, 6, 14], angles: [3], area: 11, prio: netPrio,
      held: m => !!m.exeBy && m.exeBy === netOwn() },
    thing: { list: netThings, skip: t => { const K = netThing(t); return !!(K && K.still); }, pack: t => { const K = netThing(t), v = K && K.read ? K.read(t) : 0; return K && K.lerp ? v : { s: v }; }, prio: () => 3, area: 2, lerp: [0, 1],   // (one that moves is its array, its place first; any other's state is under s, never slid between)
      born: t => { const K = netThing(t); return K && K.born ? { k: t.kind, d: K.born(t) } : null; }, make: (id, d) => { const K = d && Object.hasOwn(NET_THING, d.k) ? NET_THING[d.k] : null; return K && K.make ? netTold(() => netMake(() => K.make(d.d))) : null; },
      apply: (t, r, dt, rate) => { const K = netThing(t); if (K && K.put) netTold(() => K.put(t, K.lerp ? r : r.s, dt, rate)); }, gone: (t, why) => { const K = netThing(t); if (K && K.gone && why !== 'swept' && why !== 'replaced') K.gone(t, why); }, held: t => { const h = netOwn(); return !!h && (t.heldBy === h || t.NET_own > game.time); } },
    drop: { list: () => ED.drops, born: netDropBorn, make: netDropMake, why: netDropWhy, gone: netDropGone, pack: d => d.rest ? [netR1(d.x), netR1(d.y), netR1(d.z), 1] : [0, 0, 0, 0], lerp: [0, 1, 2], area: 3, prio: () => 2,
      apply: (d, r) => { if (r[3] !== 1) return; d.rest = true; d.x = r[0]; d.y = r[1]; d.z = r[2]; d.vx = d.vy = d.vz = 0; } },
    fx: { list: () => ED.fx, born: f => f.NET_b || null, make: (id, d) => netReplay(d), local: f => !!f.NET_l, why: f => f.cancelled ? 'c' : f.kind === 'bolt' && f.t < f.life ? 'h' : 0,
      gone(f, why) { if (why === 0) { f.NET_l = true; ED.fx.push(f); } else if (why === 'h') { f.ended = true; elBurst(f.x, f.y, f.z, f.el || 'phys', 4); } } },   // (the host's end of one that runs out by itself comes a moment early or late: here it runs out by itself too)
    ally: { list: () => ED.allies, born: netAllyBorn, make: netAllyMake, pack: a => { const K = netAlly(a), r = [netR1(a.x), netR1(a.y), netR2(a.facing || 0)]; return K && K.read ? r.concat(K.read(a)) : r; }, lerp: [0, 1], angles: [2], prio: () => 4,
      apply: (a, r, dt, rate) => { const K = netAlly(a); a.x = r[0]; a.y = r[1]; a.facing = r[2]; a.vx = rate(0); a.vy = rate(1); if (K && K.put) netTold(() => K.put(a, r.slice(3), dt, rate)); }, gone: (a, why) => { const K = netAlly(a); a.alive = false; if (K && K.gone && why !== 'swept' && why !== 'replaced') K.gone(a, why); } },
    level: { list: () => ED.L && (ED.mode === 'level' || ED.mode === 'proving') ? [ED.L] : [], id: () => 0, pack: netLevelPack, first: true, apply: netLevelPut }
  },
  input: { actions: NET_ACTS, steady: true, of: () => { const h = netOwn(); return !h ? PTY_NONE : h.bot ? h.bot.input : heroInput(h); }, extra: netExtra },
  avatar: { kind: 'hero', get: () => netOwn(), at: r => [r.x, r.y], put: netPut, loose: netLoose } });
/** an action carries him (a roll, a leap, a dash) or has just let him go: where he is then says when it began, which the way his press took moves by a few hundredths of a second, and no error of place;
 *  what is left of one when he is on his feet again is mended then. Nor while he lies fallen and drops in again: the host has him up before he is here */
function netLoose(h) { if (h.dead || (h.act && h.act.arrives) || heroDodges(h, 0) || Math.hypot(h.vx, h.vy) > 1.35 * characterOf(h).speed * TUNE.heroRun * (h.speedMul || 1) || (h.act && h.act.z > 0)) NET_X.looseT = game.time + .12; return game.time < NET_X.looseT; }
/** where a correction takes this copy's hero: through the level's own walls; not while an action works his place out (actPlaced: a rope, a lip, a drop-in, a
 *  leap under way on both copies alike) nor once he has fallen */
function netPut(h, x, y) {
  if (h.dead || actPlaced(h.act)) return;
  const wet = MOV_wet(ED.L), at = NET_X.at; h.x = x; h.y = y; collideUnit(h, wet);
  if (at && Math.hypot(h.x - x, h.y - y) > 5) { h.x = at[0]; h.y = at[1]; collideUnit(h, wet); }   // (a wall between: a shove had put him round its corner on the host's side. He goes where the host has him, and on from there)
}
/** a monster's weight in a full frame: the boss first, then by how near a standing hero it is */
function netPrio(m) { if (m.boss) return 10; let d = 1e9; for (const h of ED.heroes) if (h.alive) d = Math.min(d, d2(h.x, h.y, m.x, m.y)); return d < 9e4 ? 4 : d < 36e4 ? 1.5 : .5; }

/* ---------- drops and allies ---------- */
/** a drop as a client makes it: what it is (an item whole: its name is made in this copy's language), where it was thrown and how, whose */
function netDropBorn(d) { const o = { k: d.kind, x: netR1(d.x), y: netR1(d.y), z: netR1(d.z), v: [netR1(d.vx), netR1(d.vy), netR1(d.vz)] }; if (d.item) o.i = d.item; if (d.n) o.n = d.n; if (d.owner) o.o = netPid(d.owner); if (d.noAuto) o.a = 1; if (d.rest) o.r = 1; return o; }
function netDropMake(id, d) {
  if (!d || (d.k === 'item' && !(d.i && Object.hasOwn(REG.itemBases, d.i.base)))) return null;
  const v = Array.isArray(d.v) ? d.v : [], own = d.o === undefined ? null : netHero(d.o), q = { kind: d.k, x: netNum(d.x), y: netNum(d.y), z: netNum(d.z), vx: netNum(v[0]), vy: netNum(v[1]), vz: netNum(v[2]), t: 0, rest: !!d.r, bounces: 0 };
  if (d.i) { q.item = itemNamed(d.i); q.item.uid = itemUid++; } if (d.n) q.n = d.n; if (own) q.owner = own; if (d.a) q.noAuto = true;
  if (q.item && q.item.rarity >= 3) { sfx(q.item.rarity === 4 ? 'secret' : 'powerup', { vol: .7 }); if (!own || own === netOwn()) notify(TXCAPS('loot.dropped', { rarity: RARITY[q.item.rarity].name }, { name: q.item.name }), RARITY[q.item.rarity].color, 3); else P.text(q.x, q.y, 26, q.item.name, RARITY[q.item.rarity].color); } else if (q.item && q.item.rarity === 2) sfx('key', { vol: .4 });
  return q;
}
function netDropWhy(d) { const h = d.owner && ED.heroes.includes(d.owner) ? d.owner : nearestHero(d.x, d.y); return netPid(h); }
function netDropGone(d, why) {   // (who took it: his copy hears the coin, an item's own word is netWords.pick)
  const h = typeof why === 'number' ? netHero(why) : null, mine = h && h === netOwn(); if (!h) return;
  if (d.kind === 'gold') { if (mine) { sfx('coin', { vol: .35 }); P.text(h.x, h.y, 30, ISO('+' + fmt(d.n)), '#ffd23a'); } } else if (d.kind === 'potion') { if (mine) { sfx('pickup'); P.text(h.x, h.y, 30, CAPS(TX('loot.potion')), '#ff8a9a'); } } else P.glints(d.x, d.y, 6, 4, RARITY[d.item.rarity].color, 8);
}
/** a hero's allies, by kind: `born(a)` what the other copies need to make it again (plain values), `make(d, h)` that ally of hero h's here (its own mind runs on each copy, its place is the
 *  host's), and where it shows more than its place: `read(a)` -> [values], `put(a, values, dt)`, `gone(a, why)`. A new kind is filed from its own part (netFile({ allies }): 17-hands.js); one that
 *  is not is seen on the host's copy alone (tools/hub-sim.mjs --census names it) */
const NET_ALLY = Object.assign({
  echo: { born: a => Object.assign(netAllyCast(a), { s: a.side, c: a.scale }), make: (d, h) => SKS_echo(h, netAllyCtx(d, h, 'echo'), netNum(d.s, 1), netNum(d.l, 8), netNum(d.c, 1)) },
  broodling: { born: a => Object.assign(netAllyCast(a), { x: netR1(a.x), y: netR1(a.y), f: netR2(a.facing) }), make(d, h) { const b = DAN_broodling(h, netAllyCtx(d, h, 'dan_hatch'), netNum(d.x), netNum(d.y), netNum(d.f)); b.life = netNum(d.l, 7); return b; } }
}, HND_FILED.allies);
const netAlly = a => Object.hasOwn(NET_ALLY, a.kind) ? NET_ALLY[a.kind] : null;
/** of a skill's ally: what is left of its life, its cast's rune and reach; and the cast again */
const netAllyCast = a => { const c = a.ctx || {}; return { l: netR1(Math.max(.2, a.life - a.t)), u: c.rune || 0, a: netR2(c.area || 1) }; }, netAllyCtx = (d, h, id) => Object.assign(skillCtx(h, id, 0), { rune: d.u || null, area: netNum(d.a, 1) });
function netAllyBorn(a) { const K = netAlly(a), d = K && K.born ? K.born(a) : null; return d && Object.assign(d, { k: a.kind, o: netPid(a.owner) }); }
function netAllyMake(id, d) { const h = d && netHero(d.o), K = h && Object.hasOwn(NET_ALLY, d.k) ? NET_ALLY[d.k] : null; return K && K.make ? netMake(() => K.make(d, h)) || null : null; }

/* ---------- joining, and each place ---------- */
/** the welcome of a shared-world round (98-hub.js hubJoined): what this copy is, every player's hero built alike on every copy (in player order: co-op, a
 *  character each in turn; versus, the same trial Wanderer for all, 87-versus.js VS_hero), and the first depth, or the Proving Grounds */
function netJoined() {
  const vs = HUB.play === 'versus'; if (vs) { PTY.vs = VS_round(); PTY.vs.ready = 0; }   // (the hub's 3-2-1 is the round's)
  ED.net = HUB.isHost ? 'host' : 'client'; netWrap();
  const P0 = HUB.players.slice().sort((a, b) => a.id - b.id), H = P0.map((p, k) => { const h = netSeat(p, k); h.net = ED.net === 'host' && p.id !== HUB.me ? netInput(h) : null; return h; });
  NET_X.seats = H; netSeats(P0.filter(p => !p.left).map(p => p.id));
  PTY.mode = vs ? 'versus' : 'coop'; PTY.view = 'net'; const own = netOwn(); CHAR.selected = (own || H[0]).character;
  if (ED.net === 'client') { HUB.on('frame', netHeard); NET.on('epoch', e => { NET_X.told = e; NET_X.waitT = 0; netPlace(); }); NET.on('event', (type, d) => { if (Object.hasOwn(netWords, type) && d && typeof d === 'object') netWords[type](d); }); }
  else { HUB.on('frame', netFrame); NET.on('message', netTake); if (NET.server) A.mute(true); if (HUB_TEST.has('netlog')) { NET_X.log = []; netKeep(); } }
  NET.on('leave', e => { const h = netHero(e.id); if (h) netLeft(h); });
  game.go(vs ? 'proving' : 'level', vs ? { round: true } : { depth: 1, round: true }, { fade: 0 });
}
/** player p's hero (k: his place among the players): built from the round's numbers, with the hub's colour and name for him */
function netSeat(p, k) {
  const h = PTY.vs ? VS_hero('wanderer') : hubSeeded('hero:' + p.id, () => hubHero(NET_CHARS[k % NET_CHARS.length])); if (PTY.vs) { h.vs = VS_tally(null); h.NET_kit = netKitSum(h); }
  h.pid = p.id; h.color = /^#[0-9a-f]{3,8}$/i.test(p.color || '') ? p.color : E.PLAYER_COLORS[k % 4]; h.label = [...String(p.name || '')].slice(0, 12).join('') || 'P' + (k + 1);
  if (ED.net === 'host') netGraced(h); return h;
}
/** the world's heroes are these players', this copy's own first */
function netSeats(ids) { const H = NET_X.seats.filter(h => ids.includes(h.pid)), own = H.find(h => h.pid === HUB.me); ED.heroes = own ? [own].concat(H.filter(h => h !== own)) : H; }
/** a place's lists in the order they were built (the monsters, the numbered things, the drops), as a number: the same on every copy, or its ids would
 *  not mean the same */
function netPrint() {
  const o = [ED.foes.map(m => [m.kind, m.x | 0, m.y | 0, m.maxHp | 0]), netThings().filter(t => !(netThing(t) || {}).still).map(t => [t.kind, t.x | 0, t.y | 0]), ED.drops.map(d => [d.kind, d.x | 0, d.y | 0]), ED.heroes.map(h => [h.pid, h.character]).sort((a, b) => a[0] - b[0])];
  return hashStr(JSON.stringify(o)).toString(16);
}
/** a place built in a shared world (S0: the scene as a round plays it): the heroes in player order while it is (who stands where, whose visits count:
 *  the same on every copy), then the host says so, and a client whose place the host's word names takes it up */
function netEnter(S0, o, at) {
  const H = ED.heroes, by = H.slice().sort((a, b) => a.pid - b.pid), lead = by[0], prove = at === 'proving', d = prove ? 0 : o.depth || 1; if (!lead) return;
  for (const h of H) { if (h.act) endAction(h); h.exeCur = null; h.prompt = null; h.NET_a = null; } if (UI.stack.length) UI.closeAll();
  NET_X.dead.clear(); NET_X.grace.length = 0; NET_X.level = null;
  if (o.visit) (lead.visits || (lead.visits = {}))[d] = o.visit - 1;
  ED.heroes = by; try { netMake(() => S0.enter(o)); if (prove) { hubCardReady(); hubBuilt(ED.L); } } finally { ED.heroes = H; }   // (what the building makes, every copy makes: nothing of it is told)
  const pl = NET_X.place = { label: prove ? at : 'depth:' + d, depth: d, visit: prove ? 0 : (lead.visits || {})[d], seats: by.map(h => h.pid), print: netPrint() };
  if (ED.net === 'host') {
    NET.declare(pl.label, { go: { at, depth: d, round: !!o.round }, visit: pl.visit, seats: pl.seats, print: pl.print });
    NET_X.rand = HUB.rng('world:' + pl.label + ':' + pl.visit); rnd.reseed(HUB.seedOf('combat:' + pl.label + ':' + pl.visit)); if (NET_X.log) NET_X.log.push({ place: pl.label, steps: [] });
  } else { NET_X.waitT = 0; NET_X.raw = NET_X.at = null; NET_X.rawT = -Infinity; NET_X.rawAck = -1; NET_X.spent = []; for (const h of by) if (h !== netOwn()) h.act = null; netPlace(); }
  hubLook(netOwn() || ED.heroes[0]);
}
/** a client and the host's word of a place (NET_X.told): taken up where this copy has built that one (its print the host's, or this copy is of another world:
 *  HUB.fail, which counts as its player leaving), else built now */
function netPlace() {
  const e = NET_X.told, pl = NET_X.place, d = e && e.data; if (!e || !d || !d.go || !Array.isArray(d.seats)) return;
  if (pl && pl.label === e.label && pl.visit === d.visit && pl.seats.join() === d.seats.join()) {
    if (ED.mode !== 'level' && ED.mode !== 'proving') return;
    NET_X.told = null; if (pl.print !== d.print) { E.warn('ed-net-print', '98-net.js: ' + e.label + ' was built as ' + pl.print + ', the host\'s as ' + d.print); HUB.fail('world out of step at ' + e.label); return; }
    NET.adopt(); NET_X.kitT = 0; return;
  }
  if (NET_X.going === e) return; NET_X.going = e;
  netSeats(d.seats); if (d.go.at === 'proving') game.go('proving', { round: !!d.go.round }); else game.go('level', { depth: netNum(d.go.depth, 1), round: !!d.go.round, visit: d.visit });
}
/** a scene in a shared world (S0 is 98-hub.js's hubLevel over the level scene, or at 'proving' over the Proving Grounds): outside one, S0 itself */
function netScene(S0, at = 'level') {
  return Object.assign({}, S0, {
    enter(o = {}) { if (!ED.net) return S0.enter(o); netEnter(S0, o, at); },
    update(dt) { if (!ED.net) return S0.update(dt); if (ED.net === 'client') netClient(dt); else netHost(S0, dt); }
  });
}
/** a player who left: his hero goes (what he was doing ends, a victim let go, a keg set down, what was rolled for him is anyone's: dropFor) */
function netLeft(h) {
  const i = ED.heroes.indexOf(h); if (h === netOwn() || h.NET_gone) return; h.NET_gone = true; if (h.act) netAs(h, () => endAction(h));
  if (i >= 0) ED.heroes.splice(i, 1); for (const m of ED.foes) if (m.tgt === h) m.tgt = null;
  if (ED.net === 'host') NET_X.grace = NET_X.grace.filter(g => g.h !== h);
  P.ring(h.x, h.y, 3, 24, h.color, .4); P.glints(h.x, h.y, 12, 10, h.color, 14); notify(CAPS(TX('net.left', { name: h.label })), h.color, 3); BUS.emit('partyLeave', { h });
}

/* ---------- the host's step ---------- */
/** the host's world, a step: the round's level scene (its gate, the world's step for every hero, player 1's fall: 98-hub.js hubLevel), every other
 *  hero's fall, then what the others must hear of it; all on the world's own numbers */
function netHost(S0, dt) {
  if (NET_X.log && NET_X.log.length) netLog(dt);
  if (NET.server) game.input.consumeAll();
  for (const h of ED.heroes) netHears(h);
  netRolled(() => {
    S0.update(dt); if (HUB.now < 0 || HUB.ended || !ED.L) return;
    for (const h of ED.heroes.slice(1)) hubFallen(h);
    netGraces(dt); for (const h of ED.heroes) netTell(h); if (PTY.vs) netVersusDone(); netWatch();
    if (NET.server) { const h = standing()[0] || ED.heroes[0]; if (h) game.focus(h.x + Math.cos(h.aim) * 16 * TUNE.camLead, h.y + Math.sin(h.aim) * 16 * TUNE.camLead, 8 + camUp(h)); }
  });
}
/** a hero's cast as the others run it: the skill, its slot, rank and rune, his aim and where it points, his reach and pace (they come of his gear and his
 *  points, which the others need not know), and the roll it broke out of */
function netSayCast(h, e, d) {
  const c = e.ctx, a = h.act, o = { p: h.pid, i: e.id, s: e.slot, r: c.rank, a: Math.round(c.aim * 1000) / 1000, g: [netR1(c.tx), netR1(c.ty)], k: netR2((a && a.speed) || 1) };
  if (c.rune) o.u = c.rune; if (d !== null) o.d = d; const w = STB_says(h.STB_how); if (w) o.w = w; if (c.area !== 1) o.e = netR2(c.area); if (c.proj) o.n = c.proj; if (c.pierce) o.c = c.pierce; if (c.chains) o.h = c.chains; if (c.el !== c.S.el) o.l = c.el; if (h.manuscript || h.brood) o.b = NET_X.resWas.get(h) || h.manuscript || h.brood;
  h.NET_a = a; h.NET_rel = false; NET.event('cast', o);
}
/** after a step, what each hero did that a record does not say: a channel let go, an action over, his buffs */
function netTell(h) {
  const a = h.act && h.act.skill ? h.act : null; NET_X.resWas.set(h, h.manuscript || h.brood || 0);
  if (h.NET_owes > 0 && h.ember > 0) { const n = Math.min(h.NET_owes, h.ember); h.ember -= n; h.NET_owes -= n; }   // (the ember lent him: netDone)
  if (h.net && h.slotQ && !(h.act && h.act.slots)) h.slotQ = null;   // (a press that brought him up a lip is his own copy's to make a skill of)
  if (h.NET_a && a !== h.NET_a) { if (!a) NET.event('act', { p: h.pid }); h.NET_a = a; h.NET_rel = false; }
  if (a && !a.release) h.NET_rel = false; else if (a && !h.NET_rel) { h.NET_rel = true; NET.event('act', { p: h.pid, r: 1 }); }   // (each time he lets go: a guard pressed again as he lowers it is let go of again)
  const t = HUB.now, B = h.buffs.slice(0, 12).map(b => ({ i: b.id, n: b.n || 0, u: Math.round((t + b.t) * 2) / 2, s: b.stats, c: b.color, w: b.name })), k = B.map(b => [b.i, b.n, b.u, JSON.stringify(b.s)].join()).join(';');
  if (k !== (h.NET_bk || '') && !(t - (h.NET_bt || -9) < .2)) { h.NET_bk = k; h.NET_bt = t; NET.event('buffs', { p: h.pid, b: B }); }
}
NET_X.resWas = new WeakMap();
/** the rise at the entrance (98-hub.js hubFallen has him up and there), told to every copy */
function netRise(h) { const R0 = ED.round; netRises(h); if (h === netOwn()) R0.falls++; h.NET_falls = (h.NET_falls || 0) + 1; NET.event('rise', { p: h.pid, x: netR1(h.x), y: netR1(h.y) }); }
function netRises(h) { dropIn(h, 90, { way: true }); if (ED.net === 'client' && h.act && h.act.arrives) netInto(h, NET_X.lag + .1); h.inv = 2; if (h === netOwn()) { game.cam.snap = true; const B = ED.boss; if (B && B.alive && B.woke) A.music((B.bossDef && B.bossDef.music) || 'boss'); else playSong(ED.L.theme.music || 'deep'); } }
// what the host's world says as it happens (its other copies have no such events of their own)
BUS.on('dodge', e => { if (ED.net === 'host') { e.h.NET_rollDue = 0; NET.event('dodge', { p: e.h.pid, d: netR2(e.h.dodgeDir) }); if (e.h.NET_lent > 0) { e.h.dodgeRe = e.h.NET_lent + TUNE.dodgeRecharge; e.h.NET_lent = 0; } } if (ED.net === 'client' && e.h === netOwn()) { netDid(6, e.h, e.h.dodgeDir, e.h.STB_plan || undefined); netSpent({ d: 1 }, NET_X.didN); } });
BUS.on('skill', e => { if (ED.net === 'client' && e.h === netOwn()) netSpent({ e: skillCost(e.h, e.ctx.S), id: e.id }, NET_X.didN + 1); });   // (netDid numbers it as it has begun)
BUS.on('potion', e => { if (ED.net === 'client' && e.h === netOwn()) netSpent({ p: 1 }); });
BUS.on('execute', e => { if (ED.net === 'client') { e.m.NET_felled = true; if (!MOV.off) e.m.NET_spentReel = true; } });   // (the strike landed here: netFoeGone; its opening spent: netFoePut)
BUS.on('perfectDodge', e => { if (ED.net === 'host') NET.event('perfect', { p: e.h.pid, m: e.hit && e.hit.src ? NET.idOf(e.hit.src) : null }); });   // (m: who struck, and lies open to him now: STB_opens)
BUS.on('heroRaise', e => { if (ED.net === 'host') NET.event('raise', { p: e.h.pid, b: netPid(e.by), hand: e.pulled ? [netR1(e.h.x), netR1(e.h.y)] : 0 }); });
BUS.on('levelClear', e => { if (ED.net === 'host') NET.event('clear', { d: e.L.depth, t: netR1(e.t), k: ED.stats.kills }); });
BUS.on('hit', e => { if (ED.net === 'host' && e.hit.crit && e.tgt.team === 'foe') e.tgt.NET_cr = !e.tgt.NET_cr; });
BUS.on('hurt', e => {   // (his last hurt, a count in his record: netHurt shows it on the others)
  const h = e.tgt, hit = e.hit; if (ED.net !== 'host' || !isHero(h)) return; const a = h.act, hold = a && a.pair && a.pair.kind === 'hold' /* not words */ && a.t === 0 ? a.pair : null, kd = hold ? 3 : a && a.felled && a.t === 0 ? (hit.knockdown === 'long' || (hit.src && hit.src.boss) ? 2 : 1) : 0;
  const w = h.NET_hu || [0, 0, 0, 1, 0]; h.NET_hu = [(w[0] + 1) % 1000, netR2(netNum(h.hitA)), kd ? (w[2] + 1) % 1000 : w[2], kd || w[3], !kd && h.NET_a && !a ? 1 : 0, ...(h.NET_kv && h.NET_kv.t === game.time ? h.NET_kv.at : [0, 0]), ...(hold ? [NET.idOf(hold.m), Object.keys(REG.holds).indexOf(hold.S.id)] : [])];   // (3: it has taken hold of him: who, and with which hold)
});
BUS.on('pickup', e => { if (ED.net !== 'host' || !e.h.net) return; const h = e.h, n = h.NET_pn = (h.NET_pn || 0) + 1; (h.NET_picks || (h.NET_picks = [])).push({ n, item: e.item }); NET.event('pick', { n, item: e.item }, { to: h.pid }); });

/** the newest frame of hero h's player that the host has taken up (NET_frame: { n, t: when it was sent, gap: how long after the one taken up before it, p: the rolls he had pressed }), and
 *  when he pressed his newest roll (NET_rollAt) and, until it begins here, when that was heard (NET_rollDue) */
function netHears(h) {
  const I = h.net && NET.input(h.pid), n = I ? I.n : null, f = h.NET_frame; if (n === null || (f && f.n === n)) return; const e = (NET_X.frames.get(h.pid) || []).find(q => q[0] === n); if (!e) return;
  h.NET_frame = { n, t: e[1], gap: f ? Math.max(0, e[1] - f.t) : 0, p: e[2] === null && f ? f.p : e[2] }; if (f && h.NET_frame.p !== f.p) { h.NET_rollAt = e[1]; h.NET_rollDue = HUB.now; }
}

/* ---------- dodge grace ---------- */
/** a blow on a player of another device waits TUNE.netGrace (a rival's: until the host has heard what he did before it fell, NET_HEARD at most) for a roll he pressed before it fell: his press was on its way (netHears
 *  has when it was made); and for a guard he raised before it fell (his action's graced: 28b-guard.js), which has it as if it had been up by then. One that had none lands then, as it was weighed; nothing of it is rolled twice */
function netGraced(h) {
  const before = h.onBeforeHit;
  h.onBeforeHit = function (hit, amt) {
    if (hit.netLanded !== undefined) return hit.netLanded;
    const a = before.call(this, hit, amt); const by = PTY.vs ? heroOf(hit.src) : null; if (a <= 0 || !this.net || hit.now || !(TUNE.netGrace > 0) || heroDodges(this, 0) || !hit.src || (hit.src.team !== 'foe' && !by)) return a;   // (now: one no roll could have saved him from: he is slammed down out of its arms)
    NET_X.grace.push({ h: this, hit, a, t: 0, at: HUB.now, rival: !!by }); if (by && by === netOwn()) netFlash(this, hit.ang); return 0;   // (a rival's: this copy's player sees at once whom he struck)
  };
}
/** in versus a rival's blow on him that falls while the mercy of the last still runs, but will land about as it is over, waits its turn as any: that mercy began as late as the last blow
 *  landed, so it would else shield him for longer than it does the host's own hero, whose blows do not wait (deal: dealDamage as it was) */
function netSoon(u, hit, deal) {
  const f = PTY.vs && u && u.net && u.inv > 0 && !heroDodges(u, 0) && hit && hit.netLanded === undefined && heroOf(hit.src) ? u.NET_frame : null; if (!f || u.inv > Math.min(NET_HEARD, HUB.now - f.t) - NET_MERCY) return deal(u, hit);
  const was = u.inv; u.inv = 0; try { return deal(u, hit); } finally { u.inv = Math.max(was, u.inv); }
}
function netGraces(dt) {
  const G = NET_X.grace; for (let i = G.length - 1; i >= 0; i--) {
    const g = G[i], f = g.h.NET_frame, A = g.h.act; g.t += dt; if (A && A.graced && g.asked !== A && A.NET_at <= g.at + .02 && !g.h.dead) { g.asked = A; if (netAs(null, () => A.graced(g.hit, g.a, Math.max(0, g.at - A.NET_at)))) { G.splice(i, 1); NET_X.graces++; continue; } }
    if (heroDodges(g.h, 0) && (g.h.NET_rollAt || 0) <= g.at + .02) { G.splice(i, 1); NET_X.graces++; if (g.h.onDodgedHit) g.h.onDodgedHit(g.hit); continue; }
    if (g.h.NET_rollDue && g.h.NET_rollAt <= g.at + .02 && HUB.now - g.h.NET_rollDue < .1) continue;   // (heard as the wait ran out: it begins within a step or two, and he did press it in time)
    if (g.rival ? g.t < NET_HEARD && !(f && f.t >= g.at) : g.t < TUNE.netGrace) continue; G.splice(i, 1); if (!g.h.alive || g.h.dead) continue;
    const hit = Object.assign({}, g.hit, { netLanded: g.a, var: 0, crit: false }); if (asHero(heroOf(hit.src), () => dealDamage(g.h, hit)) && hit.src.arch) onFoeHit(hit.src, g.h);
  }
}
/** the host hears a player's frame: its number, when it was sent by the hub's clock, and how many rolls he has pressed by then (netHears takes it up with his input) */
function netFrame(s, from, t, n) { const F = NET_X.frames.get(from) || NET_X.frames.set(from, []).get(from), p = s && Array.isArray(s.p) ? s.p[NET_ACTS.indexOf('dodge')] : undefined; F.push([n, t, Number.isInteger(p) ? p : null]); if (F.length > 90) F.shift(); }

/* ---------- the client's step ---------- */
/** a client's world, a step: its own hero, alone in it (the others, and for the mechanics the monsters, out of sight, so all that runs is about him), what
 *  moves by itself, then the host's word on everything (NET.apply), what only this copy made swept away, and the correction */
function netClient(dt) {
  const R0 = ED.round, h = netOwn(), L0 = ED.L, inp = game.input, bot = h && h.bot; if (hubGate(dt) || !L0 || !h) return;
  if (bot) { h.NET_bot = h.NET_bot || netInput(h); bot.input._p = {}; } else h.NET_bot = null;   // (an autopilot's presses go the way a player's do: read once by the module, then by his hero here as by the host's)
  netWaiting(dt); inp.suppress('portal'); if (R0.done) for (const a of ROUND_DONE_ACTS) inp.suppress(a); R0.game += dt;
  updateUI(dt); tuneStep(); netAs(h, () => FLS_step(dt)); ED.t += dt; L0.t = (L0.t || 0) + dt; slowMoStep(); PTY.step++; UI.prompt = null; UI.promptVerb = null; UI.promptFn = null;
  const H = ED.heroes, F = ED.foes; netEarly(h);
  for (const q of H) if (q !== h) netReplica(q, dt);
  try {
    ED.heroes = [h]; PTY.all = H; floorEffects(h, dt); if (h.hurtT > 0) h.traction = (h.traction === undefined ? 1 : h.traction) * characterOf(h).acceleration * TUNE.heroAccel / 300;   // (a blow loosens his step for .22 s: 20-hero.js. On the host's copy that is over before he hears of the blow, so here it is a wince alone)
    netAs(h, () => updateHero(h, dt, {})); updateFx(dt);
    const T = L0.things; for (let i = T.length - 1; i >= 0; i--) { const t = T[i], K = netThing(t); if (K && K.step !== undefined) { if (K.step) K.step(t, dt, L0); } else if (t.update && t.heldBy !== h) t.update(dt, L0); if (t.dead && !t.keep) T.splice(i, 1); }
    updateDrops(dt); for (let i = ED.allies.length - 1; i >= 0; i--) { const a = ED.allies[i]; if (a.update && (PTY.vs ? asHero(heroBehind(a), () => a.update(dt)) : a.update(dt)) === false) ED.allies.splice(i, 1); }
    for (const id of L0.mechs || []) { const M = REG.mechanics[id], see = NET_MECH[id] && NET_MECH[id].sees; if (!M || !M.update || (NET_MECH[id] || {}).idle) continue; const g = GRID.m; if (!see) { ED.foes = []; GRID.m = new Map(); } try { M.update(L0, dt); } finally { ED.foes = F; GRID.m = g; } }
    for (const b of L0.torches) b.t += dt; if (L0.theme && L0.theme.ambience) L0.theme.ambience(L0, dt);
    if (bot) bot.manual = true; BUS.emit('step', { dt, L: L0 }); if (bot) bot.manual = false;
  } finally { ED.heroes = H; ED.foes = F; PTY.all = null; }
  NET.apply(dt); GRID.build(ED.foes); netFoes(dt); updateCorpses(dt); for (const [id, d] of NET_X.dead) if (game.time - d.t > 4) NET_X.dead.delete(id);
  NET.sweep(); NET.correct(dt); FRD_guest(h, dt); if (PTY.vs) netVersusStep(dt);
  if (bot) { botThink(h, dt); const t = h.exeCur; if (t && t.m.alive) netAs(h, () => exeStart(h, t.m, t.kind)); }   // (it takes every execution it can, as any autopilot)
  if (h.alive && !h.dead) { if (!promptOf(h)) pickupPrompt(h); netStairs(h, L0); if (!uiBusy(h)) promptUse(h); }
  reveal(L0, h, Math.round(9 * TUNE.reveal)); netKitSend(); const o = NET.offset(), a = h.aim;
  game.focus(h.x + o[0] + Math.cos(a) * 16 * TUNE.camLead, h.y + o[1] + Math.sin(a) * 16 * TUNE.camLead, 8 + camUp(h)); netWatch();
}
/** what the waystone says to this copy's hero standing on it: going down, or whom it waits for (the host's record) */
function netStairs(h, L0) {
  const r = NET_X.level, down = clearedNow(L0); if (down) { heroPrompt(h, down, null, null); return; } if (!r || !r.o || !L0.exit || !DWN_onStone(h, L0)) return;
  const who = Array.isArray(r.q) ? r.q.map(netHero).filter(Boolean) : [];
  if (who.length && !r.l) heroPrompt(h, TX('party.stairs.waiting', { names: E.lang.list(who.map(seatName)) }), null, null); else if (!(ED.round && ED.round.done)) heroPrompt(h, CAPS(TX('scene.descending')), null, null);
}
/** a copy whose place is built and the host's word of it has not come says so, after two seconds */
function netWaiting(dt) { if (NET.epoch && !NET_X.told) { NET_X.waitT = 0; return; } const t = NET_X.waitT; NET_X.waitT += dt; if (t < 2 && NET_X.waitT >= 2) notify(CAPS(TX('net.wait')), '#8ab4ff', 3); }

/* ---------- this copy's own hero, between his player and the host ---------- */
/** a blow of this copy's hero on a monster here, or in versus on a rival: it shows at once (netFlash); the life it takes is the host's, and its number
 *  comes with it. Always 0: nothing is dealt here. A rival who rolls, drops in or was struck a moment ago (TUNE.hurtInv) is not struck, here as there */
function netEcho(tgt, hit) {
  const h = netOwn(), foe = !!tgt && tgt.team === 'foe'; if (!tgt || !tgt.alive || tgt.spawnT > 0 || !h || heroOf(hit && hit.src) !== h || NET_hush || (!foe && (!PTY.vs || tgt === h || !isHero(tgt) || tgt.inv > 0 || heroDodges(tgt, 0) || tgt.NET_echoT > game.time - TUNE.hurtInv))) return 0;
  if (hit.src === h) { netGain(h, hit); if (foe && MON_rebounds(tgt, hit)) heroRecoils(h, tgt); } if (h.bot) h.bot.lastHit = h.bot.t;   // (the autopilot's: its target is worth staying with, as the host's 'hit' says)
  if (tgt.NET_echoT > game.time - .08) return 0;
  tgt.NET_echoT = game.time; NET_X.echoes++; netFlash(tgt, hit.ang); return 0;
}
/** unit u struck, as it shows at once: its flash or outline, a flinch, a spark (ang: the blow's way) */
function netFlash(u, ang) {
  if (u.boss || u.elite) u.rimT = .08; else u.flash = .06; const B = u.rig || u.blob || u.body; if (B && B.kick && !u.boss) B.kick(2); if (ang !== undefined && u.team === 'foe') beastFlinch(u, ang, 70);
  P.sparks(u.x, u.y, (u.z || 0) + (u.head || 20) * .5, 3, ang === undefined ? null : ang);
}
/** the ember his own blow feeds him (25-skills-core.js's 'hit': a generator's, and what his gear gives a hit), his at once: the next skill he holds a key for goes off here when it does on the
 *  host */
function netGain(h, hit) {
  const S = hit.skill && REG.skills[hit.skill], a = h.act; let g = h.stats.emberOnHit || 0;
  if (S && S.gen && S.genOnHit && !hit.proc) g += S.gen; else if (S && S.gen && a && a.skill === S.id && a.gained < S.gen * 3) { g += S.gen; a.gained += S.gen; }
  g = Math.min(g, h.maxEmber - h.ember); if (g > 0) { h.ember += g; netSpent({ e: -g }); }
}
/** he has spent something here (e ember, d rolls, p potions; id: a skill now cooling, b: his pages or brood): the host has not heard the frame that carries the press yet (its
 *  number), so until it says it has, what it says he has is this much too much (netEarly); so it is while the thing he spent it on (did: netDid's number) waits there to begin */
function netSpent(o, did = 0) { NET_X.spent.push(Object.assign({ n: NET_X.sentN + 1, did: did % 10000 }, o)); if (NET_X.spent.length > 60) NET_X.spent.shift(); }
/** the host's newest frame as it comes: how long ago it applied his input, and its word on him, for the next step (netEarly) */
function netHeard(s, from, t) {
  const X = NET_X; if (!s || s.w !== NET.epoch || !(t > X.rawT)) return; X.rawT = t; const k = s.k && s.k[HUB.me];
  if (Array.isArray(k) && Number.isInteger(k[0])) { X.rawAck = k[0]; const q = X.sends.find(e => e[0] === k[0]); if (q) { const l = clamp(game.time - q[1] - netNum(k[1]) / 1000, 0, 1); X.lag += (l - X.lag) * .1; } }
  const V = s.r && Array.isArray(s.r.vit) ? s.r.vit.find(e => Array.isArray(e) && e[0] === HUB.me) : null; if (V) { X.raw = V.slice(1); X.rawNew = true; }
  const p = s.r && Array.isArray(s.r.hero) ? s.r.hero.find(e => e && e.i === HUB.me) : null; if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) X.at = [p.x, p.y];
}
/** before his step, the host's newest word on what steers him: his statuses, a knockdown (its time already gone by on the host's side taken off: both
 *  copies have him up at the same press), his fall; and what he has to spend */
function netEarly(h) {
  const X = NET_X, r = X.raw; if (!r) return; const neu = X.rawNew; X.rawNew = false;
  if (neu) {
    const hu = r[13]; if (r[9] === 1) { if (h.NET_hand > game.time) return; if (Array.isArray(hu)) { h.NET_hb = hu[0]; h.NET_hk = hu[2]; } if (!h.dead) netFell(h, r[16]); return; }   // (the blow that felled him is none to the hero who rises)
    if (!h.dead) { netStPut(h, r[14]); if (Array.isArray(hu) && hu[0] !== h.NET_hb) { h.NET_hb = hu[0]; if (hu[4] === 1 && h.act && h.act.cancel !== false && h.act.interrupt !== false) endAction(h);
      if (PTY.vs) { netHurt(h, hu); netShoved(h, hu, X.lag); if (h.hp - r[0] >= 1) damageNumber(h, h.hp - r[0], false, 'phys'); } }   // (versus: a blow on him has waited for what he did before it fell, netGraced, so its word comes as the blow is drawn: now, not when his view comes to it)
    if (Array.isArray(hu) && hu[2] !== (h.NET_hk || 0)) { h.NET_hk = hu[2]; netDown(h, hu); } }
  }
  if (h.dead) return; const wait = r[17] | 0, S = X.spent = X.spent.filter(q => q.n > X.rawAck || (wait && q.did && (q.did - wait + 10000) % 10000 < 5000)), sum = k => S.reduce((n, q) => n + (q[k] || 0), 0), off = X.off, dt = game.o.step || 1 / 120, regen = (TRS_dry(h) ? 0 : h.stats.emberRegen || 0) * X.lag;
  // (what the host had, less what it has not heard him spend; a difference that stays is taken up, a small or a passing one is not: a roll or a drop of ember come back here a moment before its word of it)
  const lease = (k, now, want, near, slow) => { if (Math.abs(now - want) <= near) { off[k] = 0; return false; } off[k] = (off[k] || 0) + dt; return off[k] > slow && ((off[k] = 0), true); };
  const em = clamp(netNum(r[2]) + regen - sum('e'), 0, h.maxEmber), po = Math.max(0, netNum(r[4]) - sum('p')), ro = Math.max(0, netNum(r[5]) - sum('d'));
  if (lease('e', h.ember, em, 2.5, .05)) h.ember = em; if (lease('p', h.potions, po, 0, po > h.potions ? 0 : X.lag + .2)) h.potions = po; if (lease('d', h.dodges, ro, 0, X.lag + .3)) h.dodges = ro;
  const own = h.character === 'codex' ? 'manuscript' : h.character === 'dan' ? 'brood' : null;
  if (own) { const v = h[own] || 0; if (v < (X.resHad || 0)) X.resT = game.time; if (!(game.time - X.resT < X.lag + .2) && lease('b', v, netNum(r[11]), 0, r[11] > v ? 0 : .25)) h[own] = netNum(r[11]); X.resHad = h[own] || 0; }   // (what he has just spent of them goes while his skill plays: the host's has not yet)
  const cd = Array.isArray(r[15]) ? r[15] : []; for (const id of h.slots) { if (!id || S.some(q => q.id === id)) continue; const i = cd.indexOf(id), left = i >= 0 ? Math.max(0, netNum(cd[i + 1]) - HUB.now - X.lag / 2) : 0; if (lease('c' + id, h.cds[id] || 0, left, .35, .2)) { if (left > 0) h.cds[id] = left; else delete h.cds[id]; } }
}
/** his numbers as they stood when what is drawn was so: his life (a blow lands with the swing), a flinch, gold, experience and levels (a level's points are
 *  given here as the host gives them); for the others, all a plate shows */
function netVitPut(h, r, dt) {
  const own = h === netOwn(), hu = r[13], dead = r[9] === 1, was = h.hp; h.kills = r[10]; if (h.vs && Array.isArray(r[18])) { const v = r[18].map(x => netNum(x)); h.vs.lives = v[0]; h.vs.ko = v[1]; h.vs.falls = v[2]; h.vs.rise = v[3]; } h.NET_kq = r[12];
  if (Array.isArray(hu) && hu[0] !== h.NET_hn && !(own && PTY.vs)) { h.NET_hn = hu[0]; if (!dead) { netHurt(h, hu); if (own) netShoved(h, hu, NET_X.lag + .1); } if (PTY.vs && was - r[0] >= 1) damageNumber(h, was - r[0], false, 'phys'); }   // (versus: what a blow took shows on whoever it struck, as on the host's copy)
  if (dead && h.NET_hand > game.time) return;   // (the reliable raise can beat the first living frame. A late record of the fall cannot put them back down)
  if (!dead) h.NET_hand = 0;
  if (dead && !h.dead && !own) netFell(h, r[16]);
  h.NET_upT = !dead && h.dead ? (h.NET_upT || 0) + dt : 0; if (h.NET_upT > (own ? 1.2 : .5)) { reviveHero(h); h.NET_upT = 0; }   // (his rise's own word never came)
  if (!h.dead) h.hp = clamp(own && PTY.vs && NET_X.raw ? NET_X.raw[0] : r[0], 1, h.maxHp || 1);
  if (r[6] > h.level) netLevel(h, r[6] - h.level);
  if (own) { h.xp = r[7]; h.gold = r[8]; return; }
  h.maxHp = r[1]; h.ember = r[2]; h.maxEmber = r[3]; h.potions = r[4]; h.gold = r[8]; netStPut(h, r[14]); if (h.character === 'codex') h.manuscript = r[11];
  const cd = Array.isArray(r[15]) ? r[15] : []; h.cds = {}; for (let i = 0; i + 1 < cd.length; i += 2) { const t = netNum(cd[i + 1]) - NET.now; if (t > 0) h.cds[cd[i]] = t; }
}
/** this copy's hero knocked off his feet, as soon as the host is heard to say so: on his way through it already by as long as the word and his input were on theirs, so he is
 *  up again at the same press on both copies */
function netDown(h, hu) {
  if (!h.alive || h.dead) return; h.hitA = netNum(hu[1]); if (hu[3] === 3) { if (HLD_takes(h, NET.get('foe', hu[7]), Object.keys(REG.holds)[netNum(hu[8], -1)])) netInto(h, NET_X.lag); return; } knockDown(h, hu[3] === 2 ? .9 : .45); if (h.act && h.act.felled) netInto(h, NET_X.lag);   // (3: taken hold of, 34a-holds.js)
}
/** what the host has begun with this copy's hero (a fall, a drop-in) is s seconds old by his own clock as he hears of it: he is as far through it here, and free again at the same press */
function netInto(h, s) { const a = h.act; if (a) a.NET_even = true; for (let t = Math.min(.8, s); t > 0 && a && h.act === a; t -= 1 / 120) if (netAs(h, () => a.update(1 / 120, h)) === false) endAction(h); }
/** how far a shove at (vx, vy) takes hero h, by the rules of his step (20-hero.js): it wears off at 300 a second while the blow loosens his step (.22 s), then as fast as he starts and
 *  stops; nowhere while he is held */
function netPush(h, vx, vy) {
  const k = statusSpeed(h), A = characterOf(h).acceleration * TUNE.heroAccel, far = v => { const s = Math.abs(v), t = Math.min(.22, s / 300), r = s - 300 * t; return netR1(Math.sign(v) * k * (s * t - 150 * t * t + r * r / 2 / A)); }; return [far(vx), far(vy)];
}
/** a blow's shove on this copy's hero, as its word comes, age seconds after it fell on the host's: he is where it took him there (NET.moved), and is drawn going with the wince, not a quarter
 *  second after it as the correction would have him */
function netShoved(h, hu, age) { const x = netNum(hu[5]), y = netNum(hu[6]); if (Math.hypot(x, y) > 1 && Math.hypot(x, y) < 200) NET.moved(x, y, age); }
/** a hero struck, as heroReact shows it (the host's: his shove is in his place, another's fall in his pose): the flash, the wince, a spark */
function netHurt(h, hu) {
  const own = h === netOwn(), ang = netNum(hu[1]); h.hurtT = own ? .22 : 0; h.hitT = own ? .3 : 0; h.hitA = ang; if (own || !(h.NET_echoT > game.time - .7)) { h.flash = .06; P.sparks(h.x, h.y, 12, 10, ang, { color: '#ff7a6a' }); } sfx('hurt', { vol: own ? .6 : .3 });   // (a rival this copy's own blow has shown struck already: netEcho)
  if (!own) { if (PTY.vs) h.inv = Math.max(h.inv, TUNE.hurtInv); return; } shake(3); h.inv = Math.max(h.inv, TUNE.hurtInv);
  BUS.emit('hurt', { tgt: h, hit: { ang: ang + Math.PI, el: 'phys', dmg: h.maxHp * .05 }, dmg: h.maxHp * .05 });
}
/** a hero's fall here (heroDie's picture: 20-hero.js) */
function netFell(h, how) { if (h.dead) return; if (h === netOwn() && UI.stack.length) UI.closeAll(); h.alive = false; h.hp = 0; h.st = {}; h.lies = null; heroDie.call(h, Array.isArray(how) ? { lies: how } : {}); }
/** up levels gained: the points and the burst gainXp gives (20-hero.js) */
function netLevel(h, up) {
  up = Math.min(50, up); const own = h === netOwn();
  for (let k = 0; k < up; k++) { h.level++; h.pts.skill += TUNE.skillPts; h.pts.passive += TUNE.passivePts; if (own) { computeStats(h); BUS.emit('heroLevel', { lvl: h.level, h }); } }
  netMake(() => levelUpFx(h, up));
}

/* ---------- the other players' heroes ---------- */
/** another player's hero, a step (before the host's word on him is in): his timers, his statuses' sparks, the skill he casts (its own code, as his: netCast) */
function netReplica(h, dt) {
  h.hurtT -= dt; h.flash -= dt; h.cheerT -= dt; if (PTY.vs) h.inv -= dt; for (let i = h.buffs.length - 1; i >= 0; i--) if ((h.buffs[i].t -= dt) <= 0) h.buffs.splice(i, 1);
  if (FRD_mine(h)) return;
  if (h.dead) { h.deadT += dt; heroDies(h, dt); return; }
  tickStatus(h, dt); if (h.NET_more) netAgain(h, dt); const a = h.act; if (!a || a.NET_stub) return;
  netAs(h, () => { if (!a.update(dt * (a.speed || 1) * statusSpeed(h), h)) { endAction(h); return; } const s2 = a.rig && a.rig.attack, p2 = s2 ? s2.phase : null; if (p2 === 'active' && a._strikePh !== 'active') BUS.emit('strike', { h, act: a, spec: s2.spec }); a._strikePh = p2; });
}
/** the action another player's hero is in, by its name alone, and the use he is at in it (us: netUseOf), with what every copy shows of that (its arc, its sound, the way it keeps) */
function netStub(h, r) {
  const u = r.us ? netUseOf(r.us) : null, o = u && (typeof u.hold === 'function' ? u.hold(h, u) : u.hold), a = { name: r.an, NET_stub: true, t: 0, moveK: 0, rig: {}, us: r.us, dodges: STB_DODGES.has(r.an) ? .05 : undefined, update: () => true };
  return u ? Object.assign(a, { atUse: u, k: 0, keep: !!(o && o.keep), sound: o && o.sound, ring: o && o.ring }) : a;
}
/** where he is and what his body wears (98-hub.js hubPose), from his record; an action that is no skill's is a name here (its pose is in the record), with what it
 *  shows beside it: a keg in his hands, the rope he swings on, what a lip hides of him */
function netHeroPut(h, r, dt) {
  if (h.NET_hand > game.time && (r.takeHand || r.fallen || r.p === 'die')) return;
  const G = h.NET_G || (h.NET_G = { gh: h, real: true, C: characterOf(h) }), a = h.act, O = h.NET_over; G.rig = h.rig; if (![r.x, r.y, r.z].every(Number.isFinite)) return;
  if (O && (r.an !== O.an || game.time - O.t > .3)) h.NET_over = null;   // (a skill he began as another action ended is told at once, and the record names that one until its next: a guard up again out of a roll was put out by it, and never seen here)
  if (h.NET_over && a && a.skill) { /* his skill's, that began since */ } else if (r.an && typeof r.an === 'string') { if (!a || !a.NET_stub || a.name !== r.an || a.us !== r.us || (r.us && !a.atUse)) { if (a && !a.NET_stub) netAs(h, () => endAction(h)); h.act = netStub(h, r); } else a.t += dt; } else if (a && a.NET_stub) h.act = null;
  hubPose(G, r, dt); const rs = G.rs; h.vx = netNum(rs.vx); h.vy = netNum(rs.vy); h.facing = netNum(rs.facing); h.rigState = rs; FRD_pin(h); h.fade = typeof r.fd === 'number' ? r.fd : undefined;
  if (!(h.act && h.act.skill)) h.aim = h.facing;
  if (h.act && h.act.NET_stub) { h.act.rig.attack = rs.attack || null; h.act.noShadow = !!rs.swim || ((!!rs.hang || rs.swing !== undefined) && MOV_pit(ED.L, h.x, h.y)); h.act.collide = rs.hang || rs.swing !== undefined ? false : undefined; if (h.act.atUse) { h.act.k = clamp(netNum(r.uk), 0, 1); if (h.act.keep) h.act.atUse.at = h.act.k; } }
  h.drawExtra = rs.hold || rs.hang || rs.swing !== undefined ? (g, ox, oy, view) => { MOV_paintHeld(g, h.rig, ox, oy, view, rs, G.C.head); MOV_paintVoid(g, h.rig, ox, oy, view, rs); } : undefined;
  if (!h.drawExtra && MOV_holds(rs)) h.drawExtra = (g, ox, oy, view) => MOV_paintHeld(g, h.rig, ox, oy, view, rs, G.C.head);   // (what a move's row says is in his hands: 18-characters.js)
}
/** another player's cast, run here: the skill's own code on his body, with his rank, rune, aim and reach as the host had them */
function netCast(h, d) {
  const S = Object.hasOwn(REG.skills, d.i) ? REG.skills[d.i] : null; if (!S || h === netOwn() || h.dead || (S.character && S.character !== h.character)) return;
  const g = Array.isArray(d.g) ? d.g : [], slot = clamp(d.s | 0, 0, 5), was = h.act; h.NET_over = was && was.NET_stub ? { an: was.name, t: game.time } : null; h.skills[d.i] = { rank: clamp(d.r | 0, 1, 99), rune: typeof d.u === 'string' ? d.u : null }; h.aim = netNum(d.a, h.aim); h.tx = netNum(g[0], h.x); h.ty = netNum(g[1], h.y); if (d.b !== undefined) { if (h.character === 'codex') h.manuscript = netNum(d.b); else h.brood = netNum(d.b); }
  if (typeof d.d === 'number') { h.dodgeT = .1; h.dodgeDir = d.d; }
  h.NET_last = d; h.NET_more = null;
  netHow(h, STB_hears(h, d.w), () => netAs(h, () => {
    const ctx = Object.assign(skillCtx(h, d.i, slot), { rank: clamp(d.r | 0, 1, 99), area: netNum(d.e, 1), proj: netNum(d.n), pierce: netNum(d.c), chains: netNum(d.h) }, d.l && REG.elements[d.l] ? { el: d.l } : {}), act = S.cast(h, ctx);
    if (act) { act.skill = d.i; act.slot = slot; act.gained = 0; if (act !== h.act) startAction(h, act); act.speed = netNum(d.k, 1); }
    BUS.emit('skill', { id: d.i, slot, h, ctx });
  }));
}
/** another player's press that goes on with the skill he is in (a combo's next cut): taken as soon as his action here is ready for it, or begun again
 *  where that had ended a moment before his did */
function netAgain(h, dt) {
  const M = h.NET_more, d = M && M.d, a = h.act, S = a && a.skill && REG.skills[a.skill]; if (!M) return; const g = Array.isArray(d.g) ? d.g : [];
  h.aim = netNum(d.a, h.aim); h.tx = netNum(g[0], h.x); h.ty = netNum(g[1], h.y);
  if (!S && h.NET_last) { h.NET_more = null; netCast(h, Object.assign({}, h.NET_last, { a: d.a, g: d.g, w: d.w, d: undefined })); } else if (S && S.again && netHow(h, STB_hears(h, d.w), () => netAs(h, () => S.again(h, a, skillCtx(h, a.skill, a.slot))))) h.NET_more = null; else if ((M.t -= dt) <= 0) h.NET_more = null;
}
/** the host's words (its events) as a client takes each, when its view comes to it */
const netWords = {
  fx: d => { netReplay(d); },
  cast: d => { const h = netHero(d.p); if (h) netCast(h, d); },
  again: d => { const h = netHero(d.p); if (h && h !== netOwn() && !h.dead) { h.NET_more = { d, t: .2 }; netAgain(h, 0); } },
  act: d => { const h = netHero(d.p), a = h && h.act; if (!h || h === netOwn() || !a || !a.skill) return; if (d.r) a.release = true; else netAs(h, () => endAction(h)); },
  dodge: d => { const h = netHero(d.p); if (!h || h === netOwn()) return; h.dodgeDir = netNum(d.d); P.dust(h.x, h.y, 0, 6, { speed: 40 }); P.ring(h.x, h.y, 3, 14, '#bff6ff', .25); sfx('whoosh', { vol: .35 }); BUS.emit('dodge', { h }); },
  drink: d => { const h = netHero(d.p); if (!h || h === netOwn()) return; sfx('heal', { vol: .3 }); P.glints(h.x, h.y, 14, 10, '#ff6a7a', 14); P.ring(h.x, h.y, 2, 16, '#ff8a9a', .35); },
  perfect: d => { const h = netHero(d.p); if (!h) return; h.perfectT = 1.1 * TUNE.perfectSlow; if (h === netOwn()) STB_opens(h, NET.get('foe', d.m)); sfx('warp', { vol: h === netOwn() ? .6 : .25 }); heroNote(h, CAPS(TX('hero.perfect_dodge')), '#8fe3ff', 1.5); P.ring(h.x, h.y, 4, 40, '#8fe3ff', .4); if (h === netOwn()) heroKeys(h).rumble(.35, .1); },
  rise: d => { const h = netHero(d.p); if (!h) return; const n = h.potions; if (h.act) endAction(h); reviveHero(h); h.potions = Math.min(n, h.maxPotions); h.x = netNum(d.x, h.x); h.y = netNum(d.y, h.y); h.vx = h.vy = 0; h.NET_upT = 0; if (h === netOwn()) { netRises(h); NET_X.raw = null; } else h.act = null; },
  raise: d => { const f = netHero(d.p), by = netHero(d.b); if (!f) return; if (!f.dead) netFell(f); const hand = Array.isArray(d.hand) && d.hand.length === 2 && d.hand.every(Number.isFinite), [x, y] = hand ? d.hand : [f.x, f.y]; netMake(() => PTY_raise(f, by, hand)); f.x = x; f.y = y; f.NET_upT = 0; if (hand) f.NET_hand = game.time + f.inv; if (f === netOwn()) NET_X.raw = null; else f.act = null; },
  clear: d => { ED.stats.kills = netNum(d.k); const h = netOwn(), L0 = ED.L; if (L0) { L0.leaving = true; sfx('portal'); sayCleared(L0, netNum(d.d), netNum(d.t), netNum(d.k), false); } if (h && h.alive && !h.dead) SCN_ascend(h); },
  ko: d => { const h = netHero(d.p); if (!h || !h.vs || !PTY.vs) return; if (!h.dead) netFell(h); h.vs.lives = netNum(d.l); VS_fell(h, netHero(d.b)); },
  back: d => { const h = netHero(d.p); if (!h || !h.vs || !PTY.vs) return; if (h.act) netAs(h, () => endAction(h)); h.NET_upT = 0; VS_back(h, netNum(d.x, h.x), netNum(d.y, h.y)); if (h !== netOwn()) { h.act = null; return; } if (h.act && h.act.arrives) netInto(h, NET_X.lag + .1); game.cam.snap = true; NET_X.raw = null; NET_X.spent = []; },   // (.1: an event waits for the view: the module's delay)
  over: d => { const R0 = ED.round, L0 = ED.L; if (PTY.vs) { netVersusOver(d); return; } if (!R0 || R0.done) return; R0.done = true; R0.at = R0.stop = netNum(d.at, HUB.now); for (const h of ED.heroes) h.inv = 1e9; if (L0 && L0.exit && L0.rec && L0.rec.boss) { L0.exit.open = true; L0.leaving = true; } sfx('chime'); },
  torn: d => { const h = netHero(d.p), p = h && h === netOwn() && HLD_of(h, 'hold' /* not words */); if (p) p.friend = true; },   // (a friend's blow has broken the hold on him: 34a-holds.js)
  buffs: d => { const h = netHero(d.p); if (h && Array.isArray(d.b)) netBuffs(h, d.b); },
  pick: d => { const h = netOwn(), it = d.item; if (!h || !(d.n > NET_X.pk) || !it || !Object.hasOwn(REG.itemBases, it.base)) return; NET_X.pk = d.n; itemNamed(it); it.uid = itemUid++; if (h.bag.length >= BAG_MAX) { NET.send({ drop: it }); heroNote(h, CAPS(TX('loot.bag_full')), '#ff8a7a', 1.5); return; }
    h.bag.push(it); padSfx('pickup', { vol: .6 }); BUS.emit('pickup', { item: it, h }); if (it.rarity >= 1) heroNote(h, it.name, RARITY[it.rarity].color, 2.2); },
  missed: d => { const D = typeof d.k === 'string' && Object.hasOwn(NET_DID, d.k) ? NET_DID[d.k] : null, h = netOwn(); if (d.k === undefined) netMissed(NET.get('foe', d.m)); else if (D && D.missed && h && h.alive && Array.isArray(d.g)) D.missed(h, d.g); },
  kit: d => { const h = netHero(d.p); if (h && h !== netOwn()) netKitPut(h, d); }
};
/** a hero's buffs as the host has them (b: [{ i id, n stacks, u the hub's time it ends, s stats, c colour, w its name }]); one this copy's hero took by his own step
 *  (a ward's) waits a second for the host's word before it goes */
function netBuffs(h, L) {
  const t = HUB.now, own = h === netOwn(); let changed = false;
  for (const b of L) {
    if (!b || typeof b.i !== 'string') continue; let q = h.buffs.find(x => x.id === b.i); const left = Math.max(.05, netNum(b.u) - t); if (!q) { h.buffs.push(q = { id: b.i, name: netBuffName(b), color: b.c, t: left }); changed = true; }
    if (!(Math.abs(q.t - left) < .8)) q.t = left; if (b.n) q.n = b.n; q.NET_b = true; if (b.s && JSON.stringify(b.s) !== JSON.stringify(q.stats)) { q.stats = b.s; changed = true; }
  }
  h.buffs = h.buffs.filter(q => L.some(b => b && b.i === q.id) || (!q.NET_b && own) || ((changed = true), false)); if (changed) computeStats(h);
}

/** a buff's name in this copy's language where it is a skill's, a power's or a passive's, else as the host's has it */
const netBuffName = b => { const S = (Object.hasOwn(REG.skills, b.i) && REG.skills[b.i]) || (Object.hasOwn(REG.powers, b.i) && REG.powers[b.i]) || (Object.hasOwn(REG.passives, b.i) && REG.passives[b.i]); return (S && S.name) || (b.i.startsWith('TRS_') && Object.hasOwn(TRS_BOONS, b.i.slice(4)) ? TRS_boonName(b.i.slice(4)) : String(b.w || '')); };

/* ---------- the kit is the player's ---------- */
const netKit = h => ({ gear: h.gear, skills: h.skills, slots: h.slots, tree: h.tree, pts: h.pts });
/** this copy's kit to the host where a window has changed it (looked at four times a second: what he wears, his ranks, runes, slots and passives), with how much is in
 *  his bag, the last pick-up he has taken (pk) and the kit's number (q: the host's record says the last it heard) */
function netKitSend(now) {
  const h = netOwn(), X = NET_X; if (!h || !NET.epoch || (game.time < X.kitT && !now)) return; X.kitT = game.time + .25;
  const s = JSON.stringify(netKit(h)), n = h.bag.length; if (s === X.kit && n === X.bag) return; const first = X.kit === '';
  if (first && n === 0) { X.kit = s; X.bag = n; return; }   // (as every copy built him)
  if (NET.send({ kit: s === X.kit ? null : netKit(h), bn: n, pk: X.pk, q: X.q + 1 })) { X.q++; X.kit = s; X.bag = n; }
}
/** a player's word to the host (another copy's: every part is checked): his kit, a pick-up by its label, an item laid down */
function netTake(d, from) {
  const h = netHero(from); if (!h || !d || typeof d !== 'object' || !ED.L) return;
  if (d.q !== undefined) {
    if (d.kit) { if (!netKitPut(h, d.kit)) return; NET.event('kit', Object.assign({ p: h.pid }, netKit(h))); }
    const K = h.NET_picks = (h.NET_picks || []).filter(p => p.n > netNum(d.pk)); h.bag.length = 0; for (let k = clamp(d.bn | 0, 0, BAG_MAX); k > 0; k--) h.bag.push(netStuff()); h.bag.push(...K.map(p => p.item)); h.NET_kq = netNum(d.q);
  }
  if (d.take !== undefined) { const q = NET.get('drop', d.take); if (q) LOT_pickup(q, h); }
  if (d.drop && h.alive && Object.hasOwn(REG.itemBases, d.drop.base) && (!h.NET_kit || Object.values(h.NET_kit.gear).includes(netItemSum(d.drop)))) { const a = h.facing; ED.drops.push({ kind: 'item', item: itemNamed(d.drop), x: h.x + Math.cos(a) * 8, y: h.y + Math.sin(a) * 8, z: 10, vx: Math.cos(a) * 45, vy: Math.sin(a) * 45, vz: 90, t: 0, rest: false, bounces: 0, noAuto: true }); }
}
let NET_stuff = null;
const netStuff = () => NET_stuff || (NET_stuff = makeItem({ base: 'shoes', rarity: 0, ilvl: 1, R: RNG('net') }));   // (what stands for an item of another player's bag: how many it holds is all the host asks)
/** kit d put on hero h: false where it is no kit this copy knows */
function netKitPut(h, d) {
  try {
    const gear = {}, was = JSON.stringify(h.gear), obj = v => v && typeof v === 'object' && !Array.isArray(v); if (!obj(d.gear) || !obj(d.skills) || !Array.isArray(d.slots) || !Array.isArray(d.tree) || !netKitFair(h, d)) return false;
    for (const s of SLOTS) { const it = d.gear[s]; if (obj(it) && Object.hasOwn(REG.itemBases, it.base)) gear[s] = itemNamed(it); }
    const skills = {}; for (const id of Object.keys(d.skills)) if (Object.hasOwn(REG.skills, id) && obj(d.skills[id])) skills[id] = { rank: clamp(d.skills[id].rank | 0, 0, 99), rune: typeof d.skills[id].rune === 'string' ? d.skills[id].rune : null }; for (const id in skills) if (d.skills[id].mastery > 0) skills[id].mastery = clamp(d.skills[id].mastery | 0, 1, 9999);
    h.gear = gear; h.skills = skills; h.slots = [0, 1, 2, 3, 4, 5].map(i => Object.hasOwn(REG.skills, d.slots[i]) ? d.slots[i] : null); h.tree = d.tree.slice(0, 2000); if (obj(d.pts)) h.pts = { skill: netNum(d.pts.skill), passive: netNum(d.pts.passive) };
    refreshPowers(h); computeStats(h); h.hp = Math.min(h.hp, h.maxHp); h.ember = Math.min(h.ember, h.maxEmber); if (JSON.stringify(h.gear) !== was) dressHero(h); return true;
  } catch (e) { NET.stats.bad++; return false; }
}

/* ---------- the finish ---------- */
/** the round is done (the King's fall, or the goal depth's waystone): the host says so to the hub, everyone tied, and to every copy; a client waits for it */
function netFinish(won) {
  const R0 = ED.round, L0 = ED.L; if (ED.net !== 'host' || !R0 || R0.done) return;
  R0.done = true; R0.at = R0.stop = HUB.now; for (const h of ED.heroes) h.inv = 1e9; if (L0 && L0.rec && L0.rec.boss) { L0.leaving = true; if (L0.exit) L0.exit.open = true; }
  HUB.finish(Object.assign(netOutcome(), { won, awards: R0.boss && won ? HUB.players.filter(p => !p.left).map(p => ({ id: p.id, title: TX('round.award.king'), detail: TX('round.award.king.detail') })) : undefined })); NET.event('over', { at: netR1(HUB.now) });
}
/** time-up: the party did not get there; in versus, who has won as it stands */
function netFinal() { return PTY.vs ? netVersusOutcome() : Object.assign(netOutcome(), { won: false }); }
function netOutcome() {
  const ids = HUB.players.filter(p => !p.left).map(p => p.id), scores = {}, stats = {};
  for (const id of ids) { const h = netHero(id); scores[id] = h ? h.kills || 0 : 0; stats[id] = { [TX('round.stat.depth')]: ED.depth, [TX('round.stat.kills')]: h ? h.kills || 0 : 0, [TX('round.stat.falls')]: h ? h.NET_falls || 0 : 0, [TX('round.stat.level')]: h ? h.level : 1 }; }
  return { standings: [ids], scores, stats };
}

/* ---------- versus (87-versus.js, whose rules the host's copy runs; here, how the others are told, and the hub) ---------- */
/** h fell to by (null: to nobody); h is back where he stands: to every copy (netWords.ko, back) */
function netVersusFell(h, by) { if (ED.net === 'host') NET.event('ko', { p: h.pid, b: by ? by.pid : -1, l: h.vs.lives }); }
function netVersusBack(h) { NET.event('back', { p: h.pid, x: netR1(h.x), y: netR1(h.y) }); }
/** a client's round, a step: the host's clock (the level's record), ticking in its last ten seconds */
function netVersusStep(dt) {
  const R = PTY.vs, r = NET_X.level, v = r && r.m ? r.m.vs : undefined; if (R.over) { R.over.t += dt; return; } if (typeof v !== 'number' || !(HUB.now >= 0)) return;
  const was = R.t; R.t = clamp(HUB.now + v, R.t, TUNE.vsTime); VS_ticks(TUNE.vsTime - was, TUNE.vsTime - R.t);
}
/** a player whose hero is out looks on: his camera goes with one who still fights (most lives, most knock-outs), until that one falls */
function netWatch() {
  const h = netOwn(), R = PTY.vs; if (!R || !h || !h.vs || h.vs.lives > 0 || R.over) return; let q = NET_X.watch;
  if (!q || q.dead || !ED.heroes.includes(q)) q = NET_X.watch = standing().sort((a, b) => b.vs.lives - a.vs.lives || b.vs.ko - a.vs.ko)[0] || null; if (q) game.focus(q.x, q.y, 8 + camUp(q));
}
/** it is over (87-versus.js VS_finish, the host's): nobody is struck any more, and every copy has the table. The hub hears a moment later (netVersusDone), or it
 *  would end the round on copies that have not drawn the last blow yet */
function netVersusEnd() {
  const R0 = ED.round, O = PTY.vs.over; if (R0 && !R0.done) { R0.done = true; R0.at = R0.stop = Math.max(0, HUB.now); } for (const h of ED.heroes) h.inv = 1e9;
  NET.event('over', { w: O.why, t: netR1(PTY.vs.t), k: O.rank.map(q => [q.h.pid, q.place, q.ko, q.falls, q.lives, netR2(q.life)]) });
}
function netVersusDone() { const O = PTY.vs.over; if (O && O.t >= VS_BEAT && !HUB.reported) HUB.finish(netVersusOutcome()); }
/** the host's word that it is over, on a client: its table (of the players this copy knows) */
function netVersusOver(d) {
  const R0 = ED.round, R = PTY.vs; if (R.over || !Array.isArray(d.k)) return; R.t = clamp(netNum(d.t, R.t), 0, TUNE.vsTime);
  const rank = d.k.filter(Array.isArray).map(([p, place, ko, falls, lives, life]) => { const h = netHero(p); if (!h || !h.vs) return null; Object.assign(h.vs, { ko: netNum(ko), falls: netNum(falls), lives: netNum(lives) }); return { h, name: seatName(h), color: seatColor(h), place: netNum(place, 9), ko: h.vs.ko, falls: h.vs.falls, lives: h.vs.lives, life: netNum(life) }; }).filter(Boolean);
  if (!rank.length) return; if (R0 && !R0.done) { R0.done = true; R0.at = R0.stop = Math.max(0, HUB.now); } VS_finish(d.w === 'last' ? 'last' : 'time', rank); for (const h of ED.heroes) h.inv = 1e9;
}
/** the round's outcome for the hub: who still plays, by the table (equals in one place), each one's knock-outs the score, and what he did. The winner, where there is one, has an award, and
 *  another if he never fell */
function netVersusOutcome() {
  const O = PTY.vs.over, rank = (O ? O.rank : VS_rank('time')).filter(q => HUB.players.some(p => p.id === q.h.pid && !p.left)), standings = [], scores = {}, stats = {}, awards = [], won = O && O.won ? rank.find(q => q.h === O.won) : null; let at = null;
  for (const q of rank) { if (q.place !== at) { standings.push([]); at = q.place; } standings[standings.length - 1].push(q.h.pid); scores[q.h.pid] = q.ko; stats[q.h.pid] = { [TX('net.stat.lives')]: q.lives, [TX('round.stat.falls')]: q.falls, [TX('round.stat.kills')]: q.h.kills || 0 }; }
  if (won) { const id = won.h.pid; awards.push({ id, title: TX('net.award.champion'), detail: TX('net.award.champion.detail') }); if (!won.falls) awards.push({ id, title: TX('round.award.unbroken'), detail: TX('net.award.unbroken.detail') }); }
  return { standings, scores, stats, awards };
}
/** what a hero of versus was given: his gear, piece by piece, and his points (spent or not) */
const netKitSum = h => ({ gear: Object.fromEntries(SLOTS.map(s => [s, netItemSum(h.gear[s])])), skill: netSkillSum(h.skills) + h.pts.skill, tree: h.tree.length + h.pts.passive });
const netItemSum = it => it ? JSON.stringify([it.base, it.rarity, it.ilvl, it.grade, it.dmg, it.armor, it.el, it.affixes, it.implicit, it.power, it.unique]) : null;
const netSkillSum = S => Object.values(S || {}).reduce((n, k) => n + Math.max(0, netNum(k && k.rank)) + Math.max(0, netNum(k && k.mastery)), 0);
/** may hero h wear and know what his player's copy says (kit d)? In versus his word is a rival's: each piece is one the trial hero has in that slot (all are alike), and his ranks and
 *  passives no more than the points he was given */
function netKitFair(h, d) {
  const K = h.NET_kit, n = v => Array.isArray(v) ? v.length : 1e9; if (!PTY.vs || !K) return true;
  return SLOTS.every(s => !d.gear[s] || netItemSum(d.gear[s]) === K.gear[s]) && netSkillSum(d.skills) <= K.skill && n(d.tree) <= K.tree && new Set(d.tree).size === d.tree.length;
}

/* ---------- drawing ---------- */
/** a hero in a shared world (90-scenes.js worldDraw): this copy's own where a correction still has him gliding from */
function netDrawHero(h, r) {
  const o = ED.net === 'client' && h === netOwn() ? NET.offset() : null;
  const dx = o ? o[0] : 0, dy = o ? o[1] : 0, z = h.z || 0;
  if (h.rig && (h.pid === HUB.me || r.visible(h.x + dx, h.y + dy, z, 60))) HUB.drawn(h.pid, h.x + dx, h.y + dy, z);
  if (!dx && !dy) return drawHero(h, r);
  const x = h.x, y = h.y; h.x += o[0]; h.y += o[1]; try { drawHero(h, r); } finally { h.x = x; h.y = y; }
}
BUS.on('draw', ({ r }) => { if (ED.net === 'client') for (const t of netThings()) if (t.NET_fly && !t.dead) MOV_drawKeg(r, t.x, t.y, Math.max(0, t.NET_z), t.v); });   // (a keg another player threw)

/* ---------- the tests' tools (tools/hub-sim.mjs, tools/ed-net-test.mjs, tools/hub-test.mjs) ---------- */
/** an effect no maker made and no hero's action (census alone): its kind and the line of the game that made it */
function netUnfiled(f) { const C = NET_X.census, s = String(new Error().stack || '').split('\n').map(l => (/at (?:Object\.)?([\w$.<>]+)/.exec(l) || [])[1]).filter(n => n && !/^(netUnfiled|addFx|FX\.visual|netMake|netHush|Error)$/.test(n)).slice(0, 2).join(' < '), k = f.kind + ' ' + s; C.set(k, (C.get(k) || 0) + 1); }
/** a kept round (?hubtest=netlog), for tools/hub-sim.mjs --replay: each place as it was begun, and for each step of it the world's numbers, the input frames and the messages it was
 *  given (and, four times a second, the world as a number: netHash) */
const NET_RAW = { frames: new Map(), took: new Map(), words: [], play: false };
function netLog(dt) {
  const R0 = NET_RAW, I = [], S = NET_X.log[NET_X.log.length - 1].steps;
  for (const h of ED.heroes) if (h.net) { const n = NET.input(h.pid).n, was = R0.took.has(h.pid) ? R0.took.get(h.pid) : -1, F = R0.frames.get(h.pid); if (F && n !== null && n > was) { R0.took.set(h.pid, n); for (const k of [...F.keys()].sort((a, b) => a - b)) { if (k > was && k <= n) I.push([h.pid, k, ...F.get(k)]); if (k <= n) F.delete(k); } } }
  S.push([dt, HUB.now, I, R0.words.splice(0), R0.play ? 1 : 0, S.length % 30 ? 0 : netHash(), game.time]); R0.play = false;
}
function netKeep() {
  HUB.on('frame', (s, from, t, n) => { let F = NET_RAW.frames.get(from); if (!F) NET_RAW.frames.set(from, F = new Map()); F.set(n, [s, t]); }); NET.on('message', (d, from) => { NET_RAW.words.push([from, d]); }); HUB.on('play', () => { NET_RAW.play = true; });
}
/** a kept round played again in a page of its own (?hubtest=round,world,netlog,replay): the same players sit down, and each step is given what it was given (the module reads the frames
 *  as it read them). step(s) is called before each step of the game */
const netReplays = {
  begin(s) { netReplays.now = s[1] === null ? -Infinity : s[1]; Object.defineProperty(HUB, 'now', { configurable: true, get: () => netReplays.now }); game.time = s[6] - s[0]; netReplays.from = NET.epoch; netJoined(); },
  step(s) { netReplays.now = s[1] === null ? -Infinity : s[1]; for (const [pid, n, f, t] of s[2]) { netFrame(f, pid, t, n); NET.input(pid).frames.push({ n, s: Object.assign({}, f, { w: f.w + netReplays.from }), t: -Infinity }); } for (const [from, d] of s[3]) netTake(d, from); if (s[4]) botOn(netOwn(), true); }
};
/** the host's world as a number (its heroes, monsters, drops and effects to a thousandth): two that played the same are the same */
function netHash() { const f = v => Math.round(netNum(v) * 1000), u = o => [f(o.x), f(o.y), f(o.z), f(o.hp)]; return hashStr(JSON.stringify([ED.depth, ED.heroes.slice().sort((a, b) => a.pid - b.pid).map(h => [h.pid, ...u(h), f(h.ember), h.level, h.gold, h.kills]), ED.foes.map(u), ED.drops.map(d => [f(d.x), f(d.y)]), ED.fx.length])).toString(16); }
/** tools/hub-sim.mjs --purity: on a client, what its own step changes of a monster, a thing, another's hero or an ally that the host's word never writes (kind.field -> how often): the two
 *  worlds drift there unless it is this copy's to move (NET_LOCAL: timers, the body's own) */
const NET_LOCAL = { foe: ['owed', 'rest', 'actN', 'easeT', 'hops', 'skmJugN', 'skmJug', 'ai.t', 'bosWoke', 'bosPh', 'bosInit', 'spawnT', 'introT', 'tgtT', 'lavaT', 'bstBurnt', 'lying', 'FAL_came' /* not words */], hero: ['deadT', 'cheerT', 'hurtT', 'flash', 'lastGhost', 'skmJugN', 'skmJug', 'skmHidden'], thing: ['skmJugN', 'skmJug', 'glow', 'tick', 't', 'flare'], ally: ['t', 'tt', 'cool', 'mph', 'attacking', 'combo', 'z', 'alpha', 'thin', 'hopT', 'lastGhost'] };   // (when his last afterimage was left, or his Echo's, each copy drawing its own; the step its pose is owed: animFoe; how many acts it has had; when what this copy's own hero threw came down, and off how many tops; whom a whirl here has cut; a wisp's bob, how one that is laid flat lies and that it came out of the floor, off its act; a boss's waking, phase and roar once told, how long he lies there or cheers, how long he flinches of a blow the host has told and is lit by it, how far it has come out of the ground; a hand whose blade is thrown; a vent's glow, the throne's fire; an echo's own swings and fading: its mind runs here, its place is the host's)
function netPurity() {
  const was = new Map(), put = new Set(), bad = new Map(), apply = NET.apply, own = () => netOwn(), lists = () => [['foe', ED.foes], ['hero', ED.heroes.filter(h => h !== own())], ['thing', netThings().filter(t => !(netThing(t) || {}).still)], ['ally', ED.allies]];
  const read = o => { const r = {}; for (const k of Object.keys(o)) if (typeof o[k] !== 'object' && typeof o[k] !== 'function' && !k.startsWith('NET_')) r[k] = o[k]; if (o.ai && typeof o.ai === 'object') for (const k of Object.keys(o.ai)) if (typeof o.ai[k] !== 'object' && typeof o.ai[k] !== 'function') r['ai.' + k] = o.ai[k]; return r; };
  const diff = (fn) => { for (const [kind, L0] of lists()) for (const o of L0) { const a = was.get(o); if (!a) continue; const b = read(o); for (const k in b) if (b[k] !== a[k]) fn(kind, kind + (kind === 'thing' ? ' ' + o.kind : kind === 'foe' && k.startsWith('ai.') ? ' ' + o.kind : '') + '.' + k, k); } };
  const snap = () => { was.clear(); for (const [, L0] of lists()) for (const o of L0) was.set(o, read(o)); };
  let at = ED.L; NET.apply = dt => { if (ED.L !== at) { at = ED.L; snap(); } diff((kind, name, k) => { if (!NET_LOCAL[kind].includes(k) && !NET_LOCAL[kind].includes(name.slice(kind.length + 1))) bad.set(name, (bad.get(name) || 0) + 1); }); snap(); apply.call(NET, dt); diff((kind, name) => { put.add(name); }); snap(); };
  return () => [...bad].filter(([k]) => !put.has(k));
}
NET_LOCAL.foe.push('kbT', 'ai.rest', 'ai.cd', 'ai.s', 'ai.state', 'ai.charge', 'ai.sumCd', 'MON_roost' /* not words */, 'MON_blockT' /* not words */, 'MON_swell' /* not words */); NET_LOCAL.hero.push('hurtT', 'flash'); NET_LOCAL.thing.push('heat');   // (a body his own hero has kicked or thrown flies here at once; what its mind kept is cleared as he takes hold of it, foeStops, and the mind itself runs on the host alone; how long another hero flinches, once told; a throne whose king is dead goes cold)
for (const k in HND_FILED.local) NET_LOCAL[k].push(...HND_FILED.local[k]); NET_LOCAL.foe.push('air', 'rimT', '_mkaFrz' /* not words */);   // (what the parts filed themselves: 17-hands.js; one his own hero threw comes down here by this copy's step, before the host has said so; how long an outline still glows, and that the ice has let one slide)
/** tools/hub-sim.mjs --census: from now on every effect the host's world makes by no maker is noted (netUnfiled); netCensus() gives them with every kind of thing, mechanic and ally met, filed or not */
const NET_SEEN = { things: new Set(), mechs: new Set(), allies: new Set() };
function netCensus(on) {
  if (on) { NET_X.census = new Map(); BUS.on('step', () => { if (!ED.L) return; for (const t of ED.L.things) NET_SEEN.things.add(t.kind); for (const id of ED.L.mechs || []) NET_SEEN.mechs.add(id); for (const a of ED.allies) NET_SEEN.allies.add(a.kind); }); return null; }
  return { effects: [...NET_X.census || []].map(([k, n]) => [k, n, NET_ALONE[k.split(' ')[0]] || Object.keys(NET_ALONE).filter(a => k.includes(a)).map(a => NET_ALONE[a])[0] || null]), things: [...NET_SEEN.things].map(k => [k, Object.hasOwn(NET_THING, k)]), mechs: [...NET_SEEN.mechs].map(k => [k, Object.hasOwn(NET_MECH, k)]), allies: [...NET_SEEN.allies].map(k => [k, Object.hasOwn(NET_ALLY, k)]), makers: [...NET_X.uses] };
}
/** effects of the host's that no maker makes, by the function that draws them: the others go without, each for its reason */
const NET_ALONE = {
  levelUpFx: true,   // each copy makes its own as it hears of the level (netLevel)
  MKA_soul: true,    // the wisp a monster lost to a pit pays a hero with: a light, for the one it heals
  onDie: true        // what an affix adds to a fallen elite: the nova or the blast itself is a maker's
};
Object.assign(NET_ALONE, HND_FILED.alone); HND.shut = true;
const netTools = { X: NET_X, W: NET, THING: NET_THING, MECH: NET_MECH, MAKERS: NET_MAKERS, ALLY: NET_ALLY, DID: NET_DID, use: netUseRef, useOf: netUseOf, print: netPrint, hash: netHash, replays: netReplays, purity: netPurity, census: netCensus, own: netOwn, hero: netHero, foePose: netPose, finish: netFinish, sayCast: netSayCast, fair: netKitFair, lend: NET_LEND,
  get epoch() { return NET.epoch; }, get stats() { return NET.stats; }, get now() { return NET.now; }, get what() { return ED.net; }, get log() { return NET_X.log; } };
