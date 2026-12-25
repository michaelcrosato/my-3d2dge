/* =============================================================================
 * HANDS: what a depth holds, and the one door to it (docs/HANDOFF-HANDS.md; DESIGN.md, Hands: what a depth holds)
 * A part that puts something into a depth for hands to find (a chest, a crank, a lantern, a cart, an altar, a bridge that falls, somebody
 * lost) goes through the calls here. So it stands only where it may, moves nothing that stood there before, is offered to one hero at a time
 * and never when he meant something else, works by keys, a pad, the touch Use button and another player's device, and the suites play it.
 *
 * 1. WHERE IT MAY STAND
 *   def('placers', id, { place(L0, R), start(L0, back), dressed, last, proving, vs, anywhere })
 *     place     puts the part's things, uses, guards and floor into a depth, once, as it is built (at 'levelStart', after every mechanic's
 *               things, the tests' mixes and the Wardens): never on the first step, for a shared world numbers its lists as a place is built. R is
 *               its own stream, RNG('emberdeep:<id>:' + the level's seed); Math.random and rnd (the game's own rolls: an elite's affix, an item's)
 *               are its own too while it runs, so nothing another part placed moves, and every copy of a shared world has the same. Never draw
 *               from the level's own stream
 *     dressed   true: once the scenes (53-scenes.js) have laid out their props, to make one of them real (p.hidden = true, and a thing in its
 *               place: a prop is hidden, never taken out of L.props). Without it before them, for what they should keep clear of or dress (a room cut
 *               into the rock: L.rooms.extra): they are then laid out anew, which the print of the levels shows. Each lot in the parts' order
 *     last      true: after all the others of its lot, for what fits in between them, or takes foes that stand there already (33a-at-rest.js)
 *     start     each time the depth begins: as it is built (back false), and when he comes back to it through the town portal (back true). Then
 *               'levelStart' is not told again and every 'level' listener is gone: whatever waits for something to happen puts its
 *               BUS.on(..., 'level') here and nowhere else
 *     proving, vs   true: in the Proving Grounds too (one hall, no waystone: L.exit is undefined, no mechanics), and there in versus too
 *     anywhere  true: in clips, moments and races too. Only for what breaks prettily: it may change no cell, foe, drop or number of the game's
 *   mayPlace(id) -> may something new of that name be there now? Asked for each placer; ask it for what comes in play (fingers at a lip). Not with the
 *     moves off (?moves=off) or MOV.noPlace (?place=off: tests); not in a race's round, whose depths were measured as they are; not in a clip or a
 *     moment, unless the scene's spec asks for it by name (hands: ['chests'], or hands: true); in a shared world all of it stands
 *     A level whose recipe says rec.only, a list of such names, has those and no other (the opening's two, 59-opening.js: laid out beat by beat, so what a new part places stays out of them till it is named there)
 *   All of it runs in the one frame that goes into the depth, with the screen black, and a slow phone takes five times as long over it. So a search asks what costs little first (is there floor?) and what stands about last, by
 *   HND_within(dx, dy, r) and HND_nearest(points, x, y), which answer as Math.hypot does, to the last bit, at a fraction of its price. What each placer takes: node tools/hands/levels.mjs --time
 *
 * 2. A USE: something the use button works
 *   const u = addUse(L0, { ... }), in a depth, the Proving Grounds or the town; u.dead = true takes it away (in a shared world where the host's press or its part says so,
 *   from every copy). Its fields:
 *     thing | of | x, y, size   where it is: a thing's (addThing: its place, its width, its end; thing.use is u), a body's (of: a foe, a slain one while it lies there, a
 *                  hero, an ally; body.use is u; it is gone with him), or a place's. In play add only the first two, as the thing or the body changes, on every
 *                  copy (their records name them); one that is a place alone is added by place()
 *     id           a short word, where one thing or body has more than one use: each but one its own (body.use is the one without; a keg's lift is 'lift')
 *     r (10)       from how near: past his own edge and its own. near(h, more) -> how far off he is, or null out of reach, for what is no point (a rope's
 *                  two ends, a canal's bank). Nothing is offered through a wall (sight: false: it is, the wall is part of it)
 *     can(h, u)    may this hero, now? Asked every step he is near, again as he presses, and while he holds (false: that ends it): cheap, and it changes nothing
 *     text, verb   lines (TX), or functions of (h, u): what the prompt says after the key, and the one word on the touch button (10 letters)
 *     press(h, u)  what a tap does; false: nothing after all. If it begins an action of its own, that action says atUse: u, and the use is his while it lasts
 *     hold         { ... }: what holding does (holdUse's options), or a function (h, u) -> them that changes nothing (each copy of a shared world asks it).
 *                  With press as well a tap does the one and a hold the other (tapOrHold; beat: its options).
 *                  THE RULE for all of them: a tap does it, a hold takes it in hand, letting go throws it. With neither press nor hold it only says its line (a barred
 *                  chest), with no key before it
 *     rank (0)     where several are in reach the higher comes first, then the nearer; fight: true: offered in a fight too (below)
 *     first(h, u)  true: as things stand it is worth more to him than any one foe, and comes before one that could be had (a rune circle with a crowd in it): asked each step he is near
 *     foe: true    it is a foe to be had (a dazed giant to climb, fingers at a lip); by: h: it is in this hero's hands (what he carries offers to be set
 *                  down), wherever he goes, until the part sets it down itself (as the level ends too); many: true: several may hold it at once
 *     tip          [id, line, colour]: said once, player 1's; bot(h, u) -> would a show's autopilot take it now (left out: yes, when nothing is on him)
 *   What u says back: u.k, how far whoever holds it has come (0..1; 0: nobody), the same on every copy: a lid's angle; u.at, the way that is kept on it (hold.keep):
 *   a gate's height; u.who, whose it is: from his press on for as long as he is at it, so that nobody else is offered it (many). Of two who press at once the first
 *   has it, in a shared world the host's first.
 *   One is offered to a hero at a time, his own (useOf(h)): the nearest he can use, kept until another is clearly nearer. The order of all that asks for the
 *   button: one whose first says so (HND_first), a foe to be had (23-executions.js, then foe: true), a fallen friend (86-party.js; he comes before that foe, unless it is the one he points at: PTY_points), what he holds (his action's own use: 20-hero.js; then by: h), an
 *   item at his feet, a keg, a rope or a line (24-moves.js), then these, and last an item the loot filter hides. IN A FIGHT (inFight(h): a foe that knows of him within 90, HND_K.fight) all that comes
 *   before these stays, and of these only fight: true does, never a lid, an altar or a wheel; that is offered in the midst of his own swings and casts too, a channel he holds down among them, and a press breaks one off, as a roll does. For .4 s (HND_K.slip) after a foe that could be had has slipped
 *   out of reach nothing is offered but a fallen friend, so that a press meant for the foe does nothing else (by a friend it kneels him for a moment: a raise must
 *   not wait). The autopilot is offered a fallen friend alone, but in a show (h.bot.show). A press counts from the first step the prompt shows.
 *
 * 3. HOLDING
 *   holdUse(h, u, o): he is at use u for as long as the button is down (what a use with hold: begins). It ends when he lets go, is struck, rolls, strikes, dies, is
 *   moved out of reach, or the place is left. o:
 *     secs (1)     how long the whole takes (Infinity: no end, for as long as he holds; u.k then stays 0, and u.who says that he is at it)
 *     rig          his body: rig fields, or (h, u, k) -> them; he kneels without. bare: true: both hands on it, the Wanderer's blade put away meanwhile
 *     tick(h, u, k, dt), done(h, u), stop(h, u: he left off before the end)
 *     keep: true   how far he came stays on it (u.at), for him or another to go on from; back: then it runs back by so much of the whole a second while
 *                  nobody holds it
 *     again: true  done() each time round, for as long as he holds
 *     sound        [name, every so many seconds, options]: heard on every copy; tough: true: only what knocks him off his feet ends it, not any blow
 *     can(h, u)    must stay true; ring (0: no arc over it; else its radius); act: more fields of the action (its cancel, moveK, a layer of its own)
 *   It begins only on a fresh press made under its own prompt: a key still down from something else starts nothing. A press belongs to what it was made for until it is
 *   let go: a blow that breaks it off costs him what he had, not the press; what is done needs a new one.
 *   tapOrHold(h, { beat, tap(h), hold(h), stop(h), say }): both begin on the press with one shared beat, so neither waits: beat { secs (.17), rig (fields, or (k, h) ->
 *     them), update(dt, k, act), face }; let go by its end the one goes on, still down the other. Each starts the action it needs. say: [the prompt's line, its word]
 *     meanwhile (left out: the one he pressed under), without which a touch button would go from under the finger. A use is asked again as the beat ends (it may have gone, or
 *     another have had it); begun by hand, that is for tap and hold to ask
 *   useDown(h): is his use button down, whoever plays him. BUS 'use' { h, u, what: 'begin' | 'hold' | 'done' | 'stop' }, in that order: a tap is a begin alone
 *
 * 4. THE FLOOR, changed while it is played (or as it is built)
 *   changeFloor(L0, cells, o) -> true, or false with nothing changed. cells: [{ cx, cy, tag, wall, block }], each field where it changes: tag a floor tag or null, wall a
 *     wall type (0 opens it), block whether walkers are stopped (left out: 'pit' and 'deep' stop them). All of them at once, and everybody is told: the paths, the
 *     themes' pictures of cliffs and edges, the chasm's, the ropes', the minimap, set dressing that stood there (hidden), foes and kegs that fall or are pushed aside, and BUS 'floor'
 *     { L, cells } for any other part whose thing stands there. It refuses (HND.why says 'way', 'hero' or 'room') where the landing would no longer reach the waystone
 *     on foot, a hero would be cut off from it, or with rooms: true a room would be; force: true does it all the same. One in the doorway of a gate that would shut, or on
 *     a floor that would fall, may come out of it on any side: refused till he is where nothing cuts him off, so ask again each step (that costs a tenth of a millisecond).
 *   tryFloor(L0, cells, o) -> that word, or null: they may. Try everything that may ever fall together: two bridges may each go alone and cut the level in two between them.
 *   Cheap: a cell repainted, or a wall put or opened, costs the next frame ten to twenty milliseconds. So what falls bit by bit is not painted at all: give it the floor tag 'span'
 *     as the level is built (floor to a walker, void to the painter) with a thing that draws its planks, and let a plank go with changeFloor(L0, [{ cx, cy, tag: 'pit' }],
 *     { paint: false, force: true }): a frame like any other. A body over it falls, a hero catches the lip.
 *   On another copy of a shared world it does nothing by itself: the floor there changes with the record of the thing that did it (its put calls the same line), so what
 *     goes with it is noted where the answer is true: if (changeFloor(...)) t.down = true.
 *
 * 5. A SHARED WORLD (98-net.js; DESIGN.md, A shared world)
 *   netFile({ things, mechs, makers, draws, allies, alone, did, local }) from a part's own file, as it loads: the entries of NET_THING, NET_MECH, NET_MAKERS
 *     ({ TRS_burst: [() => TRS_burst, f => { TRS_burst = f; }] }), NET_DRAWS (pictures of a bolt), NET_ALLY, NET_ALONE and NET_DID (what a player's own copy says he
 *     began: { go(h, g) -> could he, missed(h, g) }, said by netDid(name, h, angle, [plain values])). local: { foe, hero, thing, ally: [fields] }, what each copy moves by itself for its
 *     picture alone (how far a plank sags, a lid's swing; 'HNB_cage.z': of that kind of thing alone, where the field is a common one): node tools/hub-sim.mjs --page examples/emberdeep.html --purity names a field that is neither the host's nor filed so.
 *   A use needs nothing more than its thing's or its body's record. His own copy begins it as he presses, says which it was, and the host's hero does the same from where he
 *     stood; refused there, it is let go here. press, tick, done and stop run on both as the world's doing (asWorld): what they change of their thing shows at once on
 *     his copy (the thing's records wait .8 s), and life, loot, monsters, effects and floor do nothing there by themselves: they come with the host's word. The others see
 *     his body, u.k and u.at, and the thing by its record. So what a hold moves is drawn by u.k or u.at, and the record has only what is left when nobody is at it.
 *   asWorld(fn): fn() as the world's doing and not his own action's, for an action a use began: what its effects' makers make is then made on every copy.
 *
 * 6. THE SHOW: def('shows', id, { step(h, I, B, dt) }): what a show's autopilot does with a new thing, asked before it thinks of the fight; true: it has pressed for this
 *   step (I: its buttons, B: h.bot). Any use it is offered it presses or holds by itself, and it walks to one near it (93-autopilot.js botHands).
 *
 * Flags of an action that say what others need to know of it, never its name: 20-hero.js's header. Private names start with HND_. Its words are lines
 * (17-hands.lines.json: use.*). tools/hands/ has a suite for each part of this (places, uses, holds, floor, filed, shows, levels).
 * ============================================================================= */
REG.placers = {}; REG.shows = {};   // (this part's registries: def('placers', ...), def('shows', ...))
/** placing: a depth is being built (its placers run); told: the host's word is being written into this copy (98-net.js); why: what the last change
 *  of floor was refused for; keep: a test asks each placer's doing to be noted (L.HND.log); shut: 98-net.js has taken up what the parts filed; his: the
 *  uses that are somebody's this step (HND_take) */
const HND = { placing: 0, told: 0, why: null, keep: false, shut: false, his: [] };
/** how near a use is offered from; how much further off he may be while he is at it, and how much further still a player of another device, whose place here is his
 *  own but for a few units; how much nearer another must be to take its place; within what a foe that knows of him makes it a fight; the beat after a foe has
 *  slipped away; how long the shortest hold shows; how long the word on holding stays; how long before the end another device's letting go still counts */
const HND_K = { r: 10, slack: 6, far: 10, keep: 6, fight: 90, slip: .4, least: .12, hint: 3, lend: .1 };
const HND_KNEEL = Object.freeze({ pose: 'kneel', expr: null });
/** a level's own: { uses (addUse), n (the next one's number), placed (who has placed in it), ended (a shared world's: the uses that were taken away), gone (a client's: which of
 *  them are, by the host's word: 98-net.js netUsesPut), log } */
const HND_of = L0 => L0.HND || (L0.HND = { uses: [], n: 0, placed: [], ended: [], gone: [], log: null });

/* ---------- 1. where new things may stand ---------- */
function mayPlace(id) {
  if (MOV.off || MOV.noPlace) return false; const only = ED.L && ED.L.rec && ED.L.rec.only; if (only && !only.includes(id)) return false;
  if (REG.placers[id] && REG.placers[id].anywhere) return true;
  if (ED.staged) { const w = ED.staged.S && ED.staged.S.hands; return w === true || (Array.isArray(w) && w.includes(id)); }
  return !ED.round || !!ED.net;
}
/** is (dx, dy) shorter than r: Math.hypot(dx, dy) < r, asked only of what lies in the square about it (some hundred things, a thousand places, and Math.hypot is slow) */
const HND_within = (dx, dy, r) => dx < r && -dx < r && dy < r && -dy < r && Math.hypot(dx, dy) < r;
/** how far (x, y) is from the nearest of points [[x, y], ...], 1e9 where there are none: the least Math.hypot of them all, found by their squares and taken of that one (and of any as near) */
function HND_nearest(points, x, y) {
  let least = Infinity, d = 1e9; for (const p of points) { const dx = p[0] - x, dy = p[1] - y, q = dx * dx + dy * dy; if (q < least) least = q; }
  for (const p of points) { const dx = p[0] - x, dy = p[1] - y; if (dx * dx + dy * dy <= least * 1.000001) d = Math.min(d, Math.hypot(dx, dy)); } return d;
}
/** the placers of a place just built, one lot of them: dressed false before the scenes lay out their props (51-themes.js), true after (90-scenes.js) */
function HND_place(L0, dressed) {
  if (!L0 || !L0.map || (L0.kind !== 'level' && L0.kind !== 'proving')) return;
  const own = HND_of(L0), seed = (L0.rec && L0.rec.seed) || 1;
  for (const last of [false, true]) for (const id in REG.placers) {
    const S = REG.placers[id]; if (!!S.last !== last || !!S.dressed !== dressed || own.placed.includes(id) || (L0.kind === 'proving' && (!S.proving || (PTY.vs && !S.vs))) || !mayPlace(id)) continue;
    const was = Math.random, seen = HND.keep ? HND_look(L0) : null; own.placed.push(id); Math.random = E.rng(hashStr('place:' + id + ':' + seed)); HND.placing++;
    try { if (S.place) rnd.apart('rolls:' + id + ':' + seed, () => S.place(L0, RNG('emberdeep:' + id + ':' + seed))); } catch (e) { game.fail('placer ' + id, e); } finally { HND.placing--; Math.random = was; }
    if (seen) (own.log || (own.log = [])).push(HND_noted(id, L0, seen));
  }
}
/** the depth begins: each that stands in it puts its listeners on. back: he has come back to it through the portal */
function HND_start(L0, back) { if (L0 && L0.HND) for (const id of L0.HND.placed) { const S = REG.placers[id]; if (S && S.start) try { S.start(L0, back); } catch (e) { game.fail('placer ' + id, e); } } }
/** what a level holds before a placer, and what is new after it (HND.keep: tools/hands/levels.mjs prints it) */
const HND_look = L0 => ({ at: new Map(ED.foes.map(m => [m, [m.x, m.y]])), all: new Set([...L0.things, ...L0.props, ...ED.foes, ...ED.drops, ...L0.HND.uses]), hid: new Set(L0.props.filter(p => p.hidden)), cells: Array.from(L0.map.cells), tags: (L0.map.floorTags || []).slice(), blocked: Array.from(L0.map.blocked) });
function HND_noted(id, L0, was) {
  const fresh = l => l.filter(o => !was.all.has(o)), m = L0.map, cells = []; for (let i = 0; i < was.cells.length; i++) if (was.cells[i] !== m.cells[i] || was.tags[i] !== (m.floorTags || [])[i] || was.blocked[i] !== m.blocked[i]) cells.push(i);
  return { id, things: fresh(L0.things), props: fresh(L0.props), hid: L0.props.filter(p => p.hidden && !was.hid.has(p)), foes: fresh(ED.foes), moved: ED.foes.filter(m => was.at.has(m) && (was.at.get(m)[0] !== m.x || was.at.get(m)[1] !== m.y)).map(m => [m, ...was.at.get(m)]), drops: fresh(ED.drops), uses: fresh(L0.HND.uses), cells };   // (moved: [a foe that stood there, where]: a pack laid to rest)
}

/* ---------- 2. uses ---------- */
/** what every use says back, the list's and those that keep to themselves (a keg's, a rope's: 24-moves.js; a fallen friend's: 86-party.js; they have no number).
 *  built: it was placed as the level was built, so that its number is the same on every copy */
const HND_use = u => Object.assign(u, { n: -1, k: 0, at: u.at || 0, who: null, dead: false });
function addUse(L0, u) {
  const own = HND_of(L0), b = u.thing || u.of; HND_use(u).n = own.n++; u.built = HND.placing > 0; own.uses.push(u); if (!b || u.id) return u;
  if (b.use && !b.use.dead && own.uses.includes(b.use)) E.warn('ed:use:' + (b.kind || b.name), 'EMBERDEEP: a second use on one ' + (b.kind || 'body') + ' with no id of its own: another device cannot tell which is meant (17-hands.js, 2)'); b.use = u; return u;
}
/** the use h is offered now, or null */
const useOf = h => (h && h.HND_u) || null;
/** where a use is: its body's or its thing's place, or its own */
const useSpot = u => { const o = u.of || u.thing || u; return [o.x, o.y]; };
/** his use button as whoever plays him has it: his player's, an autopilot's own, another device's; null: nobody's */
const useKeys = h => (h.bot ? heroInput(h) : heroKeys(h));
/** is his use button down */
function useDown(h) { const K = useKeys(h); return !!K && K.down('interact'); }
/** how far h is from use u past his edge and its own (0 and up), or null: out of its reach, or behind a wall. more: a little further is near enough too */
function useGap(u, h, more = 0) {
  if (u.by) return u.by === h ? 0 : null;
  if (u.near) { const d = u.near(h, more); return d === null || d === undefined || d === false ? null : +d; }
  const [x, y] = useSpot(u), b = u.of || u.thing, d = Math.hypot(x - h.x, y - h.y) - (h.r || 5) - (b ? b.r || 0 : u.size || 0), m = ED.L && ED.L.map; if (!(d <= (u.r === undefined ? HND_K.r : u.r) + more)) return null;
  return u.sight === false || !m || !m.los || m.solidAt(x, y) || m.los(h.x, h.y, x, y) ? Math.max(0, d) : null;
}
/** is what it belongs to gone: its thing's end, its body in no list of the world's any more; useGone: that, or taken away (u.dead) */
function HND_lost(u) { const b = u.of; return !!(u.thing && u.thing.dead) || (!!b && !ED.foes.includes(b) && !ED.corpses.includes(b) && !(PTY.all || ED.heroes).includes(b) && !ED.allies.includes(b)); }
const useGone = u => u.dead || HND_lost(u);
/** may h use u now, wherever he stands: it is there, it is not in another's hands, and useMine: nobody else is at it (many), and it says he may */
function useCan(u, h) { const t = u.thing; return !u.dead && u.of !== h && !(t && (t.dead || (t.heldBy && t.heldBy !== h) || (t.hidden && !u.by))) && (!u.by || u.by === h) && useMine(u, h); }
const useMine = (u, h) => (!u.who || u.who === h || !!u.many) && (!u.can || !!u.can(h, u));
/** is he still near enough to a use he has pressed for */
const useHeld = (u, h) => useGap(u, h, HND_K.slack + (h.net && !h.bot ? HND_K.far : 0)) !== null;
/** the use h is at, or whose press he has just made, before it is a tap or a hold (tapOrHold); HND_take: it is his from now on, and nobody else is offered it, until a step finds him at it no more */
const useAt = h => (h.act && (h.act.atUse || h.act.toUse)) || null;
function HND_take(u, h) { if (!u.who) { u.who = h; HND.his.push(u); } }
/** is h in a fight: a foe that knows of him (a boss awake), or a rival, within HND_K.fight */
function inFight(h) {
  const R2 = HND_K.fight * HND_K.fight; for (const m of ED.foes) if (m.alive && !m.dormant && !(m.spawnT > 0) && (m.boss || (m.ai && m.ai.aware)) && d2(m.x, m.y, h.x, h.y) < R2) return true;
  return rivalsOf(h).some(q => d2(q.x, q.y, h.x, h.y) < R2);
}
/** of the level's uses that which(u) lets through, the one h is offered: the highest rank, then the nearest, cur kept while none is clearly nearer (nor
 *  let go for a step's width at the edge of its reach) */
function HND_best(h, L0, cur, which) {
  const U = L0 && L0.HND ? L0.HND.uses : []; let best = null, bd = 0, br = 0, cd = null, hot = null;
  for (const u of U) {
    if (!which(u)) continue; const d = useGap(u, h, u === cur ? HND_K.slack / 2 : 0); if (d === null) continue;
    if (!u.fight && !u.foe && !u.by && (hot === null ? (hot = inFight(h)) : hot)) continue;
    if (!useCan(u, h)) continue; const r = u.rank || 0; if (u === cur) cd = [d, r];
    if (!best || r > br || (r === br && d < bd)) { best = u; bd = d; br = r; }
  }
  return cd && best !== cur && br === cd[1] && bd > cd[0] - HND_K.keep ? cur : best;
}
/** the levels' uses, each step on every copy, before anyone is offered one: those that are gone go (one taken away is told: 98-net.js), who is at which and how
 *  far, what is heard of it, and what was kept runs back */
function useStep(L0, dt) {
  const own = L0 && L0.HND, U = own ? own.uses : [], H = PTY.all || ED.heroes;
  for (let i = U.length - 1; i >= 0; i--) { const u = U[i]; if (!useGone(u)) continue; if (u.dead && ED.net) own.ended.push(u); u.dead = true; U.splice(i, 1); }
  for (const u of HND.his) { u.k = 0; u.who = null; } HND.his.length = 0;
  for (const h of H) {
    const a = h.act, u = useAt(h); if (!u || a.over) continue; HND_take(u, h); if (!a.atUse) continue; u.k = Math.max(u.k, a.k || 0);
    const S = a.sound; if (S && dt > 0) { const n = Math.floor((a.heard = (a.heard || 0) + dt) / S[1]); if (n !== a.beatN) { a.beatN = n; sfx(S[0], Object.assign({}, S[2])); } }
  }
  if (ED.net !== 'client') for (const u of U) if (u.back > 0 && u.at > 0 && u.at < 1 && !u.who) u.at = Math.max(0, u.at - u.back * dt);
}
/** what the use button does for hero h this step, in the header's order: his prompt, and what a press begins (24-moves.js calls it for each hero in turn, after
 *  the executions' own step). What his action has for the button (its use) goes on while he is in it */
function useOffer(h) {
  const cur = h.HND_u, L0 = ED.L; h.HND_u = null; if (h.HND_key && !useDown(h)) h.HND_key = null;
  if (h.exeCur) { if (!MOV.off) h.HND_had = game.time; return; }   // (a foe to be had: its prompt, and its press, are 23-executions.js's)
  if (!h.alive || h.dead || uiBusy(h) || !['level', 'proving', 'town'].includes(ED.mode)) return;
  const a = h.act, blow = !!a && !a.free && HND_blow(h); if (a && !a.free && !blow) {   // (blow: one of his own swings or casts. It gives way to what a fight has for the button, as it does to a roll: he who keeps striking is offered it too)
    const o = a.use && a.use(h), f = o && o[2] && a.cancel === true ? PTY_fallen(h) : null;   // (a friend at his feet comes before what he holds: he sets it down)
    if (o && !promptOf(h)) { if (f) HND_offer(h, PTY_use(f)); else HND_say(h, o[0], o[1], o[2]); } if (h.bot && !h.bot.manual && !MOV.off) botKeg(h); return;
  }
  if (heroDodges(h, 0) || promptOf(h)) return;
  const u = HND_pick(h, L0, cur, blow); if (u) HND_offer(h, u);
}
/** use u is h's this step: its prompt, and what a press begins */
function HND_offer(h, u) {
  h.HND_u = u; if (u.tip && HND_hand(h)) MOV_tip(h, ...u.tip);
  if (h.net && !h.bot) { HND_say(h, ...HND_line(h, u), null); return; }   // (a player of another device: his own copy says what he began, 98-net.js NET_DID)
  if (u.hold && !u.press && h.HND_key === u) { HND_begin(h, u); return; }   // (the press he made for it is still down: a blow had broken it off)
  const [text, verb] = HND_line(h, u); HND_say(h, text, verb, useDoes(u) ? () => HND_begin(h, u) : null);
}
/** does a press do anything at it (one that has neither press nor hold only says its line) */
const useDoes = u => !!(u.press || u.hold);
/** a hand plays him: his player's, or a test's (tools/hands/lib.mjs: an input that names a device); never an autopilot's, nor what drives a clip or the Gallery */
const HND_hand = h => !h.bot || (!!h.bot.manual && !h.NET_bot && !!h.bot.input.lastDevice);
/** has a foe he could have had slipped out of his reach a moment ago */
const HND_slip = h => !MOV.off && h.HND_had !== undefined && game.time - h.HND_had < HND_K.slip && game.time >= h.HND_had;
/** is hero h in one of his own swings or casts, that gives way to what a fight has for the button (useOffer). A channel he holds down does too, where a hand plays him: a roll ends it as well */
const HND_blow = h => { const a = h.act; return !!a && !!(a.atk || a.skill) && a.cancel === true && (!a.hold || HND_hand(h)); };
/** does a hand play h, or a show's autopilot: a plain autopilot is offered a fallen friend alone */
const HND_plays = h => !MOV.off && (HND_hand(h) || (!!h.bot && !!h.bot.show));
/** the use that comes before a foe he could have (first: the header, 2), or null: 23-executions.js asks it before it offers that foe, and nothing else is looked for in the moment after one has slipped away */
const HND_first = h => (HND_plays(h) && h.alive && !heroDodges(h, 0) && !uiBusy(h) && ED.L && ED.L.HND && (!h.act || h.act.free || HND_blow(h)) ? HND_best(h, ED.L, h.HND_u, q => !!q.first && !!q.first(h, q)) : null);
/** the use h is offered (cur: the one he was; blow: in the midst of a swing or a cast, those for a fight alone), or null */
function HND_pick(h, L0, cur, blow = false) {
  const top = HND_first(h); if (top) return top;
  const play = !MOV.off && (HND_hand(h) || !!h.bot.show) && !HND_slip(h); const f = h.act ? null : PTY_fallen(h); let u = play ? HND_best(h, L0, cur, q => q.foe) : null; if (u) { const [x, y] = useSpot(u); if (!f || PTY_points(h, { x, y }, f)) return u; }
  if (blow) return play ? HND_best(h, L0, cur, q => !!q.fight && !q.foe && !q.by) : null;
  if (f) return PTY_use(f);
  if (!play) return null;
  u = HND_best(h, L0, cur, q => q.by === h); if (u) return u;
  const clip = !!h.bot && !h.bot.manual && !ED.net; if (clip) { botKeg(h); botRope(h); if (h.act) return null; }   // (a show's own way with a keg and a rope: 93-autopilot.js. In a shared world he presses for them, as a player does)
  u = (!clip && !h.act && MOV_useNear(h)) || HND_best(h, L0, cur, q => !q.foe && !q.by); if (!u) return null;
  pickupPrompt(h, true); return promptOf(h) ? null : u;   // (an item by him that only interact picks up comes first; not one the loot filter hides: a first press at a lid would take what he cannot see)
}
/** use u's line and its word for h; how it is held, for a while after he has let one go at once */
function HND_line(h, u) {
  const text = typeof u.text === 'function' ? u.text(h, u) : u.text || '', verb = typeof u.verb === 'function' ? u.verb(h, u) : u.verb || null; if (!useDoes(u)) return [text, null];
  return [u.hold && !u.press && !u.raise && game.time - (h.HND_early === undefined ? -9 : h.HND_early) < HND_K.hint ? TX('use.hold', { what: text }) : text ? '{key:interact} ' + text : '', verb];   // (no line, but a word: a press does it all the same, and the touch button says it)
}
/** h's prompt, and fn for a press: his player's (90-scenes.js promptUse), or an autopilot's own button, here */
function HND_say(h, text, verb, fn) {
  if (HND_hand(h)) heroPrompt(h, text, verb, fn || null);
  if (h.bot && fn) { const I = heroInput(h); if (I.pressed('interact')) { I.consume('interact'); fn(); } }
}
/** h begins use u: the press is its own from here until he lets go, and the use is his. False: nothing began (98-net.js has the host hear of it). It is asked again, for the prompts
 *  were given out before any press of this step was taken, and a friend's may have come first; and once more as the beat of one that is a tap or a hold is over */
function HND_begin(h, u) {
  if (useGone(u) || !useCan(u, h)) return false; const o = typeof u.hold === 'function' ? u.hold(h, u) : u.hold, was = h.act; if (!o && !u.press) return false;
  const press = () => asWorld(() => u.press(h, u), u), tell = what => BUS.emit('use', { h, u, what }), stop = () => tell('stop'), still = fn => () => (!useGone(u) && useCan(u, h) && useHeld(u, h) ? fn() : stop()); h.HND_key = u; if (!u.raise) MOV.applied = true;
  if (!o) { if (press() === false) return false; tell('begin'); }
  else {
    tell('begin'); if (!u.press) holdUse(h, u, o);
    else tapOrHold(h, { beat: Object.assign({ face: HND_way(h, u) }, u.beat), say: HND_line(h, u), act: Object.assign({ toUse: u }, o.tough ? HND_TOUGH : null), tap: still(press), hold: still(() => holdUse(h, u, o)), stop });
  }
  if (useAt(h) === u) HND_take(u, h); h.HND_did = [u, h.act !== was ? h.act : null]; return true;
}
/** an action no blow ends, however hard, but one that knocks him off his feet (20-hero.js heroReact) */
const HND_TOUGH = Object.freeze({ frail: false, interrupt: false });
const HND_way = (h, u) => { const [x, y] = useSpot(u); return Math.hypot(x - h.x, y - h.y) > 1 ? Math.atan2(y - h.y, x - h.x) : h.facing; };

/* ---------- 3. holding ---------- */
function holdUse(h, u, o = {}) {
  const secs = Math.max(.05, o.secs || 1), pose = o.rig || HND_KNEEL, bare = o.bare ? { bare: true } : null, dress = k => { const r = typeof pose === 'function' ? pose(h, u, k) : pose; return bare ? Object.assign({}, r, bare) : r; };
  const call = (fn, ...a) => { if (fn) asWorld(() => fn(h, u, ...a), u); }, tell = what => BUS.emit('use', { h, u, what }); u.back = o.keep ? o.back || 0 : 0; h.HND_key = u;
  const act = startAction(h, Object.assign({ name: 'HND_hold' /* not words */, atUse: u, k: o.keep ? u.at : 0, keep: !!o.keep, over: false, cancel: 'skill', frail: true, moveK: 0, face: HND_way(h, u), rig: dress(o.keep ? u.at : 0), sound: o.sound, ring: o.ring,
    use: () => HND_line(h, u),
    update(dt) {
      if (this.over) return false; this.t += dt; const down = useDown(h), near = !useGone(u) && useMine(u, h) && useHeld(u, h) && !uiBusy(h) && (!o.can || !!o.can(h, u));
      if (!near) { h.HND_key = null; return false; }   // (out of reach, gone, not his any more: the press is spent too)
      if (!(down || this.t < HND_K.least || (h.net && !h.bot && this.k > 1 - HND_K.lend / secs))) return false;   // (h.net: let go a frame before the end, by his own copy after it)
      this.k = Math.min(1, this.k + dt / secs); if (this.k > 1 - 1e-9) this.k = 1; if (o.keep) u.at = this.k; this.rig = dress(this.k);
      call(o.tick, this.k, dt); if (h.act !== this) return true;
      if (this.k < 1) return true;
      if (o.again) { this.k = 0; if (o.keep) u.at = 0; } else { this.over = true; h.HND_key = null; }
      tell('done'); call(o.done); return h.act !== this || !this.over;   // (what the deed began goes on)
    },
    end() {
      if (bare) MOV_sheathe(h, this, false);
      if (this.over) return; if (this.t < Math.min(.5, .35 * secs) && !useDown(h)) h.HND_early = game.time;   // (let go at once: the prompt says that it is held)
      this.over = true; if (o.keep) u.NET_own = game.time + .5; tell('stop'); call(o.stop);
    } }, o.tough ? HND_TOUGH : null, o.act));
  HND_take(u, h); if (bare) MOV_sheathe(h, act, true);
  tell('hold'); return act;
}
/** the prompt that stands over h now, as an action's use says it: [line, word]; null: none */
const HND_said = h => { const s = promptOf(h); return s ? [s, heroSeat(h) ? h.prompt.verb : UI.promptVerb] : null; };
function tapOrHold(h, o) {
  const B = Object.assign({ secs: .17, rig: { pose: 'crouch' }, face: undefined }, o.beat), dress = k => (typeof B.rig === 'function' ? B.rig(k, h) : B.rig), said = o.say || HND_said(h); let up = false, wait = 0; h.NET_way = undefined;
  return startAction(h, Object.assign({ name: 'HND_beat' /* not words */, cancel: true, frail: true, moveK: 0, face: B.face, over: false, rig: dress(0), use: () => said,
    update(dt) {
      this.t += dt; if (!useDown(h)) up = true; const k = Math.min(1, this.t / B.secs); this.rig = dress(k);
      if (B.update && B.update(dt, k, this) === false) return false; if (h.act !== this) return true;
      if (k < 1) return true; let held = !up;
      if (ED.net === 'host' && h.net && !h.bot) { if (h.NET_way === undefined && (wait += dt) < .35) return true; if (h.NET_way !== undefined) held = !!h.NET_way; }   // (his own copy says which it was: the two must not differ)
      else if (ED.net === 'client') netDid('way', h, h.aim, [held ? 1 : 0]);
      this.over = true; const fn = held ? o.hold : o.tap; if (fn) fn(h); return h.act !== this;
    },
    end() { if (this.over) return; this.over = true; if (o.stop) o.stop(h); } }, o.act));
}
// any blow ends an action that says so (frail): the raise, a held use unless it is tough, the beat of a tap or a hold
BUS.on('hurt', e => { const a = e.tgt && e.tgt.act; if (a && a.frail) endAction(e.tgt); }, 'global');
function asWorld(fn, u) {
  if (!ED.net) return fn(); if (ED.net !== 'client' || !u) return netAs(null, fn);
  if (u.thing) u.thing.NET_own = game.time + .8; const was = u.dead, r = netAs(null, fn); if (u.dead && !was) u.NET_mine = game.time; return r;   // (NET_mine: this copy's own hands have spent it, until the host's word: netUsesPut)
}
/** the arc over what is held, as far as it has come (the raise's own is 86-party.js's) */
BUS.on('draw', ({ r }) => {
  if (UI_bare()) return;
  for (const h of ED.heroes) {
    const a = h.act, u = a && a.atUse; if (!u || !(a.k > 0) || a.ring === 0) continue; const [x, y] = useSpot(u), b = u.of || u.thing; if (!r.visible(x, y, 0, 30, 30, 30)) continue;
    const R0 = a.ring || (b ? (b.r || 5) + 5 : 11); r.decal(() => { r.groundArc(x, y, R0, R0 + 3.5, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(a.k, 0, 1), '#fff2c4', .95); r.groundRing(x, y, R0 + 4, ED.heroes.length > 1 ? seatColor(h) : '#d8c8a0', .7); }, { emissive: .7 });
  }
}, 'global');

/* ---------- 4. the floor ---------- */
/** where a walker gets from cell s over open (a cell's 1: he may stand there): 1 for each cell he reaches */
function HND_flood(open, W, s) {
  const n = open.length, on = new Uint8Array(n), q = new Int32Array(n); if (s < 0 || s >= n || !open[s]) return on; let a = 0, b = 0; on[s] = 1; q[b++] = s;
  while (a < b) { const c = q[a++], x = c % W; for (const j of [x < W - 1 ? c + 1 : -1, x > 0 ? c - 1 : -1, c + W, c - W]) if (j >= 0 && j < n && open[j] && !on[j]) { on[j] = 1; q[b++] = j; } }
  return on;
}
/** the cells still open (now) round the piece of floor that goes from under cell i (was): where one who stands on it comes to stand, pushed out by the wall or hauled up at the lip.
 *  Which of them, nobody can say beforehand: a gate's doorway has an inside and an outside */
function HND_round(was, now, W, i) {
  const q = [i], seen = new Set(q), out = [];
  for (let k = 0; k < q.length; k++) { const c = q[k], x = c % W; for (const j of [x < W - 1 ? c + 1 : -1, x > 0 ? c - 1 : -1, c + W, c - W]) if (j >= 0 && j < now.length && !seen.has(j)) { seen.add(j); if (now[j]) out.push(j); else if (was[j]) q.push(j); } }
  return out;
}
const HND_stops = (tag, block) => (block === undefined ? tag === 'pit' || tag === 'deep' : !!block);
function tryFloor(L0, cells, o = {}) {
  const m = L0.map, W = m.w, n = W * m.h, was = new Uint8Array(n), now = new Uint8Array(n), at = p => (p ? Math.floor(p.y / T16) * W + Math.floor(p.x / T16) : -1);
  for (let i = 0; i < n; i++) was[i] = now[i] = m.cells[i] === 0 && !m.blocked[i] ? 1 : 0;
  for (const c of cells) { const i = c.cy * W + c.cx; if (c.cx < 0 || c.cy < 0 || c.cx >= W || c.cy >= m.h) continue; const wall = c.wall === undefined ? m.cells[i] : c.wall; now[i] = wall === 0 && !(c.tag === undefined && c.block === undefined ? m.blocked[i] : HND_stops(c.tag === undefined ? m.floorTags && m.floorTags[i] : c.tag, c.block)) ? 1 : 0; }
  const from = at(L0.start), a = HND_flood(was, W, from), b = HND_flood(now, W, from), lost = i => i >= 0 && a[i] && !b[i];
  if (L0.exit && lost(at(L0.exit))) return 'way';
  for (const h of ED.heroes) {   // (a fallen one too: a friend must reach him. One whose own floor goes, wherever that may leave him; one over the dark or in the water, where he last stood)
    const i = at(h), safe = h.MOV_safe && h.MOV_safeL === L0 ? at({ x: h.MOV_safe[0], y: h.MOV_safe[1] }) : -1;
    if ((now[i] ? [i] : was[i] ? HND_round(was, now, W, i) : now[safe] ? [safe] : []).some(lost)) return 'hero';
  }
  if (o.rooms) for (const r0 of L0.rooms.concat(L0.rooms.extra || [])) { let k0 = 0, k1 = 0; for (let y = r0.y; y < r0.y + r0.h; y++) for (let x = r0.x; x < r0.x + r0.w; x++) { const i = y * W + x; if (a[i]) k0++; if (b[i]) k1++; } if (k0 && !k1) return 'room'; }
  return null;
}
function changeFloor(L0, cells, o = {}) {
  HND.why = null; if (!L0 || !L0.map || (ED.net === 'client' && !HND.placing && !HND.told)) return false;
  if (!o.force && !HND.told && (HND.why = tryFloor(L0, cells, o))) return false;
  const m = L0.map, W = m.w, paint = o.paint !== false, put = []; if (!m.floorTags) m.floorTags = new Array(W * m.h).fill(null);
  for (const c of cells) if (c.cx >= 0 && c.cy >= 0 && c.cx < W && c.cy < m.h) { const i = c.cy * W + c.cx, tag = c.tag === undefined ? m.floorTags[i] : c.tag; put.push([c, i, tag, c.tag === undefined && c.block === undefined ? !!m.blocked[i] : HND_stops(tag, c.block)]); if (tag === 'span') HND_span(L0); }
  const deep = paint ? WLD_mass(L0) : null, fell = new Set(put.filter(([, , tag, block]) => tag === 'pit' && block).map(p => p[1]));   // (how deep the rock hung: 51-themes.js)
  for (const [c, i, tag, block] of put) {
    if (c.wall !== undefined && m.cells[i] !== c.wall) m.set(c.cx, c.cy, c.wall);
    if (!paint) { m.floorTags[i] = tag; m.block(c.cx, c.cy, block); } else if (tag !== m.floorTags[i] || block !== !!m.blocked[i]) m.setFloor(c.cx, c.cy, tag, block);
  }
  if (paint) { WLD_stale(L0); for (const i of WLD_under(L0, put.map(p => p[1]), deep)) m.setFloor(i % W, (i / W) | 0, m.floorTags[i], !!m.blocked[i]); }
  if (fell.size) for (const u of ED.foes) if (u.alive && !u.canFly && !u.boss && !((u.z || 0) > 2) && fell.has(Math.floor(u.y / T16) * W + Math.floor(u.x / T16))) u.kbT = Math.max(u.kbT || 0, .1);   // (the walls' push would set it back on the edge)
  HND_bare(L0, put); L0.seenV = (L0.seenV || 0) + 1;   // (the minimap's picture)
  BUS.emit('floor', { L: L0, cells }); return true;
}
/** is a floor tag void to whoever paints the floor: the pit, and a span, whose planks are a thing's */
const HND_void = tag => tag === 'pit' || tag === 'span';
/** the level's floor painted with its spans as void, from the first one on */
function HND_span(L0) { const m = L0.map; if (m.HND_span) return; m.HND_span = true; const tex = m.floorTex; m.floorTex = (x, y, tag, v) => tex(x, y, tag === 'span' ? 'pit' : tag, v); }
/** set dressing that stood on cells which no longer carry it is gone with them (buildLevel does the same for a mechanic's) */
function HND_bare(L0, put) {
  const gone = new Set(put.filter(([, i, tag, block]) => L0.map.cells[i] !== 0 || (block && tag !== 'span') || tag === 'lava').map(p => p[1])), on = o => gone.has(Math.floor(o.y / T16) * L0.map.w + Math.floor(o.x / T16)); if (!gone.size) return;
  for (const p of L0.props) if (!(p.z > 0) && on(p)) p.hidden = true;
  L0.torches = L0.torches.filter(b => !on(b)); for (const t of L0.things) if (t.kind === 'deco' && !t.overVoid && on(t)) t.dead = true;
}

/* ---------- 5. filed for a shared world ---------- */
const HND_FILED = { things: {}, mechs: {}, makers: {}, draws: {}, allies: {}, alone: {}, did: {}, local: { foe: [], hero: [], thing: [], ally: [] } };
function netFile(o) {
  if (HND.shut) throw new Error('EMBERDEEP: netFile is called as a part loads (98-net.js has folded in what was filed)');
  for (const k of Object.keys(o)) {
    const F = HND_FILED[k]; if (!F) throw new Error('EMBERDEEP: netFile knows no "' + k + '" (' + Object.keys(HND_FILED).join(', ') + ')');
    for (const id of Object.keys(o[k])) { if (k === 'local') { if (!F[id]) throw new Error('EMBERDEEP: netFile knows no local "' + id + '" (' + Object.keys(F).join(', ') + ')'); F[id].push(...o[k][id]); continue; } if (Object.hasOwn(F, id)) E.warn('ed:file:' + k + id, 'EMBERDEEP: ' + k + ' "' + id + '" is filed twice for a shared world (the last one wins)'); F[id] = o[k][id]; }
  }
}
/** the tests' and tools' handle (window.__ed.hands, 99-start.js) */
const HND_tools = { HND, K: HND_K, def, addUse, addThing: (L0, t) => addThing(L0, t), useOf, first: HND_first, useDown, useGap, useCan, inFight, begin: HND_begin, holdUse, tapOrHold, mayPlace, changeFloor, tryFloor, filed: HND_FILED, uses: () => (ED.L && ED.L.HND ? ED.L.HND.uses : []), log: () => (ED.L && ED.L.HND && ED.L.HND.log) || [] };
