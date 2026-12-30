/* =============================================================================
 * THE HOUND: a stray in the deep, won with an open hand, that comes along for good (DESIGN.md, Hands: beasts)
 * HOW HE MEETS IT. In depth 2 somebody's dog stands over its master's grave, two candles by it, at bay before some of the dead: he hears it bark before he sees it. The place is chosen so that it is SEEN (HOU_place): open floor by the way, past the depth's title and its
 *   new rule (some 36 cells in) and before the last of the way, no ward's light before it, and hardly anybody else about. Where a pack of husks or skeletons lies in such a place anyway it is they who have it at bay, and the depth has nobody more than it was dealt; where there
 *   is none three come with it. They mind the dog alone (the foe act 'baits') until he is HOU.turns from one of them or strikes; that one turns on him, a breath later (HOU.minds) all of them, and it has one of them by the leg: that is what it is for. With the last of them down it
 *   shakes itself, trots after him a little way off, sits, whines and wags, and the key stands there from as far as he could throw his voice (HOU.call), before anything else in his reach as long as he looks its way: five times it asks as one who hopes, then now and again. He holds out his hand: it comes, sniffs, comes round to stand
 *   under it, is stroked, and is his: a second or two, and its name is over it there and then. If he walks on meanwhile it comes after him and is his all the same: a call is not taken back. Never won, it is there again in depth 3, and later now and then
 *   (TUNE.houndOdds), until some hero of the party has one. Which dog it is, its name and its coat, is the player's own (h.HOU_met), for the first depth 2 is the same for everybody; in a shared world it is the level's, which all of them see.
 * WHAT IT DOES (HOU_lives). It keeps at his heel, never before his feet or in his aim; no body stops at it, so it can block no door; what he can cross and it can not on foot it leaps (HOU_way), and left far behind it
 *   comes up again from where he is not looking.
 *   In a fight     it goes for whoever is about to hurt him: one that shoots, one that has drawn back to strike, one behind him; not the one he is at. It barks as it sets off, springs, has it by the leg and holds it there for TUNE.houndHold
 *                  seconds (the foe act 'dogged'): its victim can do nothing but pull. Then it lets go and only barks for TUNE.houndRest. What is heavy or a champion shakes it off sooner. Its bite never takes the last
 *                  of a life (leaves), so what falls is always his
 *   Its nose       def('scents', id, { rank, reach (125: from the hero), find(L0, d, h) => [{ x, y, key: the thing itself, how: 'point' | 'growl', far: true: it stays where it is }] }): what it has the wind of. 'point' is what he has never had on his picture
 *                  (HOU_has; a chest) or may not see for what it is (a wall with a crack in it), no more than HOU.trail cells off by the floor: it LEADS him there: runs ahead, stands and points (E.BEAST_ACTS.points: nose, back and tail in a line, a paw up on the eye's side), looks round for him and woofs, and runs on as
 *                  he comes, till he is by it; where he does not come it leaves off after eight seconds, and asks him to play. 'growl' is what means him harm, and it goes no nearer: a chest that breathes, or one whose lid calls champions up out of the floor, one that
 *                  digs under it, a pack asleep. A part with something hidden files a row (what waits behind a door)
 *   It is struck   only while its teeth are in somebody, and the moment after: there the others can beat it off him. It is thrown, lets go and is up again; the third time in a row (HOU.hearts) it lies there and whimpers, until his hand is on it or TUNE.houndDown
 *                  seconds are over. At his heel no blow is for it: from under one that is his it hops aside without a sound (HOU_hops), and what flies or bursts passes it by. It yelps once in HOU.quiet seconds at the most, for one that cries at every blow is
 *                  pitied and not loved. It cannot die, and no slip of his loses it
 *   At rest        it sits when he stands, lies down when he stays, sleeps by a fire he sits at; and it can be stroked wherever nothing is on him
 * WHERE. It leaps into the light after him, falls into the next depth after him, goes through the portal with him and home: there it goes to the fire bowl by the tavern and sleeps, till he leaves. h.hound: { n: its name's number (on its collar), c: its coat's }, in his save.
 *   Not with the moves off, in a race's round, in versus, nor in a clip that does not ask for it (mayPlace('hound')).
 * FOR A SHARED WORLD it is an ally of the kind 'hound' (NET_ALLY), the stray a thing (HOU_stray): their minds are the host's, and every copy poses them from what they are at (mood, u). Whatever is heard and seen of them is HOU_tells.
 * Its body is E.Beast's hound, with a collar; its voices are 34-fangs.js's. Codex's and Dan's own ways of doing it are the rows at the end. Its words are lines (54c-hound.lines.json: hound.*). Names start with HOU_.
 * window.__edHound. tools/hands/hound.mjs (how it is won), hound-fight.mjs, hound-ways.mjs, hound-net.mjs; films: tools/films/hound.mjs.
 * ============================================================================= */
const HOU = {
  call: 58,        // from how near he may hold out his hand to a stray
  heel: 21,        // how far behind him it goes
  run: 178, trot: 78,
  near: 150,       // a foe so near him is its business
  spring: 34,      // from how far it springs
  jump: 104,       // the widest gap it leaps
  lost: 250,       // left so far behind it comes up again by itself
  hearts: 3, mend: 9, mercy: 1.6,   // the blows it takes; the seconds in which it gets over one; and for how long after one none has it
  round: .56,      // the seconds in which it comes round to stand along him
  quiet: 5,        // the seconds from one yelp of its to the next, and from one bark as it goes for somebody
  turns: 37, minds: .9,   // how near one that has the stray at bay he comes before it turns on him; and for how long after the first of them has the others still mind the dog
  leads: 64, trail: 28,   // how far ahead of him it goes to what he has not seen; how many cells off by the floor that may be
  names: 12, coats: ['tan', 'black', 'grey', 'patched'], collar: '#c8323a'
};
const HOU_IS = ['heel', 'sit', 'lie', 'sleep', 'scratch', 'shake', 'sniff', 'point', 'growl', 'spring', 'grip', 'flung', 'down', 'bark', 'howl', 'bow', 'come', 'vault', 'cower', 'snap', 'dive', 'out', 'gone', 'leans'];
/** a hound that points (an act of our own over the engine's: section 33): its nose, its back and its tail in one line, and a paw up before its chest, clear of the rest of it; points: 1 its right paw, -1 its left */
E.BEAST_ACTS.points = { beats: [['sets', .22], ['stands', 1]], keep: 'stands', much: true, still: true, sided: true, fade: .16, out: .2, rows: [[0, { z: [1, .96], x: [.04, .1], n: [.2, 0], h: [.06, 0, 0], e: -.35, hf: [-.14, 0, 0], fr: [.62, .02, .62, 1, 2.2], t: [.06, 0, 0], w: 0 }]] };
/** what it looks like at each: (it, how far through that it is) => E.Beast's words */
const HOU_SAYS = {
  heel: () => ({}), sit: d => (d.glad > 0 ? { sit: true, petted: .3, petFrom: 0, petU: 0 } : { sit: true }), lie: () => ({ lie: true }), sleep: () => ({ sleep: true }), scratch: () => ({ scratch: true }), shake: (d, u) => ({ shake: clamp(u, .001, .999) }), sniff: () => ({ sniff: 1 }), point: d => ({ points: HOU_paw(d) }),
  growl: () => ({ snarl: 1, prowl: .55 }), spring: (d, u) => ({ leap: clamp(u, .01, .99), air: true }), vault: (d, u) => ({ leap: clamp(u, .01, .99), air: true }), dive: (d, u) => ({ leap: clamp(u, .01, .99), air: true }), out: (d, u) => ({ leap: clamp(u, .01, .99), air: true }), gone: () => ({ air: true }), grip: d => ({ bite: .52, prowl: .7, snarl: 1, nose: 1, noseX: d.lx, noseY: d.ly, noseZ: 7 }), flung: () => ({ air: true, flail: true }),
  down: d => ({ down: 1, lie: d.ph > .5 ? 'left' : 'right' }), bark: (d, u) => ({ call: clamp(u, .001, .999), snarl: d.fierce ? .8 : 0 }), howl: (d, u) => ({ howl: clamp(u, .001, .999) }), bow: (d, u) => ({ bow: clamp(u, .001, .999) }), come: () => ({ prowl: .35 }), cower: () => ({ afraid: .6 }), snap: (d, u) => ({ bite: clamp(u, .001, .999), snarl: 1 }),
  leans: d => ({ petted: .7, petFrom: d.lx === undefined ? 0 : E.angDiff(d.facing, Math.atan2(d.ly - d.y, d.lx - d.x)), petU: 0 })
};
/** which paw it lifts as it points: the one on the eye's side (1 its right, -1 its left), for the other is behind it */
const HOU_paw = d => (Math.cos(d.facing) * game.view.fy - Math.sin(d.facing) * game.view.fx < 0 ? -1 : 1);
/** may there be a hound here now. (A level that lists what may be placed in it, rec.only, means things: whoever has a hound has it there as well, so it is asked for one that is on the list) */
const HOU_may = () => { const only = ED.L && ED.L.rec && ED.L.rec.only; return (ED.mode === 'level' || ED.mode === 'town' || ED.mode === 'proving') && !ED.demo && !PTY.vs && mayPlace(only && only.length ? only[0] : 'hound'); };
/** hero h's hound as his save has it, made whole, or null */
const HOU_of = h => { const K = h && h.hound; return K && typeof K === 'object' && Number.isInteger(K.n) && K.n > 0 && K.n <= HOU.names ? { n: K.n, c: K.c > 0 && K.c < HOU.coats.length ? Math.floor(K.c) : 0 } : null; };
/** the name on its collar */
const HOU_name = K => TX('hound.name_' + K.n);
/** the hound that is with hero h now, or null */
const HOU_by = h => ED.allies.find(a => a.kind === 'hound' && a.owner === h && a.alive) || null;
const HOU_far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* ---------- its body, a stray's and a friend's ---------- */
const HOU_body = K => new E.Beast({ kind: 'hound', size: 1.12, coat: HOU.coats[K.c], collar: HOU.collar, seed: 11 + K.n * 31 + K.c * 7 });
/** which dog it is: a name for its collar, and a coat: on grey stone (th: the depth's theme) never a grey one, which nobody would see. R: whose numbers */
const HOU_which = (R, th) => ({ n: 1 + Math.floor(R() * HOU.names), c: (['crypt', 'ossuary', 'cavern', 'abyss', 'mine'].includes(th) ? [0, 0, 3, 3, 1] : [0, 3, 1, 2])[Math.floor(R() * (['crypt', 'ossuary', 'cavern', 'abyss', 'mine'].includes(th) ? 5 : 4))] });
function HOU_dog(x, y, facing, K) {
  const rig = HOU_body(K), d = { x, y, z: 0, vx: 0, vy: 0, vz: 0, r: 5, facing, rig, K, mood: 'heel', u: 0, mt: 0, t: 0, lx: undefined, ly: undefined, glad: 0, ph: (K.n * .37 + K.c * .21) % 1, side: K.n & 1 ? 1 : -1, at: 'heel', barkT: 1, stillT: 0, flowT: 0, lostT: 0 };
  rig.update(0, { x, y, z: 0, facing }); return d;
}
/** it is at something else now (its picture; u: how far through), and it looks at (x, y), or at nobody in particular */
function HOU_mood(d, mood, u = 0, at = null) { if (d.mood !== mood) { d.mood = mood; d.mt = 0; } d.u = u; d.lx = at ? at.x : undefined; d.ly = at ? at.y : undefined; }
/** the hero who strokes it now, and the words its body has of that, from his own figure's (section 32): so every copy sees it alike */
function HOU_stroked(d) {
  for (const h of PTY.all || ED.heroes) {
    const s = h.rigState; if (!s || s.act !== 'pet' || HOU_far(h, d) > 26) continue; const b = (s.actN || 0) % 1e6, i = Math.floor(b), u = b - i; if (i < 1) return { petted: 0 };
    return { petted: i === 1 ? E.ease.inOut(u) : i === 2 ? 1 : 1 - E.ease.inOut(u), petU: i === 2 ? (u < .74 ? E.ease.inOut(u / .74) : 1 - E.ease.inOut((u - .74) / .26)) : 0, petFrom: E.angDiff(d.facing, Math.atan2(h.y - d.y, h.x - d.x)) };
  } return null;
}
/** its figure for this step, on every copy: from where it is and what it is at */
function HOU_pose(d, dt) {
  d.mt += dt; if (OPT.lod && !isVisible(d)) { d.owed = Math.min(.2, (d.owed || 0) + dt); return; } dt += d.owed || 0; d.owed = 0;
  const s = { x: d.x, y: d.y, z: d.z, vx: d.vx, vy: d.vy, vz: d.vz || 0, facing: d.facing }, p = HOU_stroked(d), low = d.mood === 'grip' ? 7 : d.mood === 'point' || d.mood === 'growl' ? 3 : 20; if (d.lx !== undefined && d.lx !== null && d.mood !== 'grip') s.lookAt = { x: d.lx, y: d.ly, z: low };
  if (d.struckT > 0) { s.hurt = true; s.hitK = .8; s.hitFrom = d.from || 0; } Object.assign(s, HOU_SAYS[d.mood] ? HOU_SAYS[d.mood](d, d.u) : null, p); d.rig.update(dt, s);
}
const HOU_AT_WAR = new Set(['growl', 'bark', 'spring', 'grip', 'flung', 'down', 'snap']);
/** a hound as it is drawn: its shadow, itself, sorted as long as it is; col: its collar's, where there are several heroes */
function HOU_draw(d, r) {
  if (d.mood === 'gone' || !r.visible(d.x, d.y, d.z || 0, 50, 40, 60)) return; const rig = d.rig, ol = OPT.outlines !== false, alpha = d.mood === 'dive' ? clamp((1 - d.u) / .3, 0, 1) : d.mood === 'out' ? clamp(d.u / .3, 0, 1) : 1; rig.x = d.x;   // (dive: into the stone's light, or a portal's; out: out of it)
  rig.y = d.y; rig.z = d.z || HNB_low(d); if (HOU_AT_WAR.has(d.mood)) r.decal(() => r.groundRing(d.x, d.y, 8.5, d.rig.o.collar === HOU.collar ? '#ffd9a0' : d.rig.o.collar, .42), { emissive: .4 });   // (a friend, among so many: its owner's colour where there are several)
  r.shadow(d.x, d.y, rig.shadow * (d.z > 0 ? Math.max(.5, 1 - d.z * .012) : 1), .5 * alpha); if (r.gpu) L.caster(d.x, d.y, 4.5, 11); rig.actor(r, { alpha, flash: d.flash > 0 ? FLASH : undefined, flashMix: .3, outline: ol && alpha > .5, rim: ol, top: 5 });   // (top: so low a thing hides nobody: no outline of him shows through it)
}
/** what is heard and seen of a hound at (x, y), on every copy of a shared world (one of NET_MAKERS); k: a number of its own */
const HOU_TELLS = {
  bark(x, y, k) { sfxAt('fng_bark', { x, y }, { far: k > 1 ? 1.9 : 1.2, vol: k > 1 ? .9 : .75, pitch: k === 3 ? 1.12 : 1 }); }, woof(x, y) { sfxAt('fng_bark', { x, y }, { vol: .5, pitch: .8 }); }, whine(x, y) { sfxAt('fng_whine', { x, y }); }, asks(x, y) { sfxAt('fng_whine', { x, y }); P.add({ kind: 'text', x, y, z: 21, vy: -4, vz: 9, g: 0, text: '♥' /* not words */, color: '#f0d8b8', max: 1.5, scale: 1 }); }, yelp(x, y) { sfxAt('fng_yelp', { x, y }); P.dust(x, y, 0, 4, { speed: 34 }); }, growl(x, y) { sfxAt('fng_snarl', { x, y }, { vol: .7, pitch: .84 }); },
  spring(x, y) { P.dust(x, y, 0, 4, { speed: 40 }); }, bite(x, y) { sfxAt('hnd_bite', { x, y }); sfxAt('fng_snarl', { x, y }, { vol: .8 }); P.impact(x, y, 7, 6, '#ffb08a'); }, tug(x, y) { P.dust(x, y, 0, 2, { speed: 26 }); sfxAt('hnd_struggle', { x, y }, { vol: .4, pitch: 1.2 }); }, land(x, y) { P.dust(x, y, 0, 6, { speed: 46 }); sfxAt('hnd_body_soft', { x, y }, { vol: .5, pitch: 1.3 }); }, howl(x, y) { sfxAt('fng_howl', { x, y }, { far: 1.5, pitch: 1.22 }); },
  up(x, y) { P.glints(x, y, 9, 6, '#ffd9a0', 10); sfxAt('fng_bark', { x, y }, { vol: .6, pitch: 1.1 }); }, hearts(x, y, k) { for (let i = 0; i < k; i++) P.add({ kind: 'text', x: x + TRS_r(-6, 6), y: y + TRS_r(-3, 3), z: 15 + i * 3, vy: -5, vz: 16 + i * 5, g: 6, text: '♥' /* not words */, color: i & 1 ? '#ff8aa0' : '#ff5a7a', max: .9 + i * .1, scale: 1 }); }, mine(x, y) { P.ring(x, y, 4, 34, '#ffd9a0', .5); P.glints(x, y, 10, 12, '#ffd9a0', 14); sfxAt('chime', { x, y }, { vol: .8 }); sfxAt('fng_bark', { x, y }, { pitch: 1.12 }); },
  named(x, y, k) { if (Number.isInteger(k) && k > 0 && k <= HOU.names) P.add({ kind: 'text', x, y, z: 35, vz: 12, g: 6, text: CAPS(HOU_name({ n: k })), color: '#ffd9a0', max: 2.4, scale: 1 }); },   // (what its collar says, over it, there and then: the notice says the rest when its turn comes)
  thrown(x, y) { P.dust(x, y, 0, 4, { speed: 34 }); sfxAt('hnd_whoosh', { x, y }, { vol: .35, pitch: 1.2 }); }
};
function HOU_tells(what, x, y, k = 1) { if (Object.hasOwn(HOU_TELLS, what)) TRS_quiet(() => HOU_TELLS[what](x, y, k)); }

/* ---------- how it gets about ---------- */
/** the floor as a hound sees it, for E.FlowField: where it may set a paw, and what lies lower than that (a gap to leap) */
function HOU_floor(L0) {
  const M = L0.map, bad = (cx, cy) => !!BOT_BAD_FLOOR[M.floorTags ? M.floorTags[cy * M.w + cx] : null]; return L0.HOU_floor || (L0.HOU_floor = { w: M.w, h: M.h, T: M.T, get version() { return M.version; }, walkable: (cx, cy) => M.walkable(cx, cy) && !bad(cx, cy), height: (cx, cy) => (M.cell(cx, cy) > 0 ? 40 : M.walkable(cx, cy) && !bad(cx, cy) ? 0 : -40) });
}
/** may it set a paw at (x, y) */
const HOU_open = (x, y) => { const F = HOU_floor(ED.L); return F.walkable(Math.floor(x / F.T), Math.floor(y / F.T)); };
/** nothing but floor for it straight from one point to another */
function HOU_clear(x0, y0, x1, y1) { const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(l / 6)); for (let i = 1; i <= n; i++) if (!HOU_open(lerp(x0, x1, i / n), lerp(y0, y1, i / n))) return false; return true; }
/** which way it has to go to get to (x, y): [ux, uy]; null where it cannot (yet). By the floor; where that is no way, or a very long one, by leaping what lies between: it is off then (HOU_vault), and the answer is null */
function HOU_way(d, x, y, dt) {
  const dx = x - d.x, dy = y - d.y, l = Math.hypot(dx, dy) || 1; if (HOU_clear(d.x, d.y, x, y)) { d.lostT = 0; return [dx / l, dy / l]; }
  const F = HOU_floor(ED.L), W = d.walk && d.walk.map === F ? d.walk : (d.walk = new E.FlowField(F)), i = Math.floor(d.y / F.T) * F.w + Math.floor(d.x / F.T); if ((d.flowT -= dt) <= 0) { d.flowT = .16; W.update(x, y); d.leapN = null; }
  if (W.d[i] < Math.max(9, 3 * l / F.T)) { d.lostT = 0; return W.dir(d.x, d.y, x, y); }
  if (!d.leapN) { const J = d.leaps && d.leaps.map === F ? d.leaps : (d.leaps = new E.FlowField(F, { jump: HOU.jump, step: 2 })); J.update(x, y); d.leapN = J.next(d.x, d.y) || 0; }
  const n = d.leapN; if (!n) { if (W.d[i] < 1e9) { d.lostT = 0; return W.dir(d.x, d.y, x, y); } d.lostT += dt; return null; }
  d.lostT = 0; if (n.kind === 'jump' && n.edge < 8) { HOU_vault(d, n.x, n.y); return null; } const q = Math.hypot(n.x - d.x, n.y - d.y) || 1; return [(n.x - d.x) / q, (n.y - d.y) / q];
}
/** it goes to (x, y), v at the most; true once it is no further than near from it */
function HOU_go(d, dt, x, y, v, near = 6) {
  const far = Math.hypot(x - d.x, y - d.y); if (far <= near) { HOU_stands(d, dt); return true; } const w = HOU_way(d, x, y, dt); if (d.at === 'vault') return false; if (!w) { HOU_stands(d, dt); return false; }
  const sp = Math.min(v, Math.max(30, (far - near + 4) * 4.2)); d.vx = approach(d.vx, w[0] * sp, 950 * dt); d.vy = approach(d.vy, w[1] * sp, 950 * dt); if (Math.hypot(d.vx, d.vy) > 12) d.facing = E.approachAng(d.facing, Math.atan2(d.vy, d.vx), dt * 12); return false;
}
const HOU_stands = (d, dt) => { d.vx = approach(d.vx, 0, 700 * dt); d.vy = approach(d.vy, 0, 700 * dt); };
const HOU_faces = (d, q, dt, k = 8) => { d.facing = E.approachAng(d.facing, Math.atan2(q.y - d.y, q.x - d.x), dt * k); };
/** over a gap, to the middle of a cell beyond it */
function HOU_vault(d, x, y) { const l = Math.hypot(x - d.x, y - d.y); d.at = 'vault'; d.arc = { x0: d.x, y0: d.y, x, y, t: 0, T: .2 + l / 250, up: 9 + l * .13 }; d.facing = Math.atan2(y - d.y, x - d.x); HOU_tells('spring', d.x, d.y); }
/** a step of a leap it is in (d.arc); true as it comes down */
function HOU_arcs(d, dt, mood) {
  const A = d.arc; A.t += dt; const u = Math.min(1, A.t / A.T), x = d.x, y = d.y; d.x = lerp(A.x0, A.x, u); d.y = lerp(A.y0, A.y, u); d.z = Math.sin(Math.PI * u) * A.up; d.vx = (d.x - x) / dt; d.vy = (d.y - y) / dt; HOU_mood(d, mood, .12 + .86 * u); if (u < 1) return false;
  d.z = 0; d.arc = null; if (!A.quiet) HOU_tells('land', d.x, d.y); return true;
}
/** he leaps into the stone's light, or steps through a portal, and it goes after him: a few bounds, a leap, and it is gone. True: it has seen to this step. (And he comes back out of it, where nothing took him away: so does it) */
function HOU_leaves(d, h, dt) {
  const A0 = h.act, W = ED.L.DWN_way, to = !A0 ? null : A0.name === 'leapin' ? (W && HOU_far(W, h) < 60 ? W : ED.L.exit) : A0.name === 'portalin' ? A0.pt : null; if (!to) { if (d.at === 'gone' || d.at === 'dives') { d.at = 'heel'; d.arc = null; d.z = 0; } return false; }
  d.vx = d.at === 'gone' ? 0 : d.vx; d.vy = d.at === 'gone' ? 0 : d.vy; if (d.at === 'gone') { HOU_mood(d, 'gone'); return true; } if (d.at === 'dives') { if (HOU_arcs(d, dt, 'dive')) { d.at = 'gone'; d.x = to.x; d.y = to.y; HOU_mood(d, 'gone'); } return true; }
  if (d.grip) { const m = d.grip; d.grip = null; if (m.act && m.act.by === d) endFoeAct(m, 'let go' /* not words */); } d.prey = d.scent = null; if (d.z > 0 && d.arc) return false; d.z = 0; const l = HOU_far(to, d), leap = A0.name === 'leapin';
  if (l < 48 && (!leap || A0.t > .36)) { d.at = 'dives'; d.facing = Math.atan2(to.y - d.y, to.x - d.x); d.arc = { x0: d.x, y0: d.y, x: to.x, y: to.y, t: 0, T: .16 + l / 260, up: leap ? 15 : 5, quiet: true }; HOU_tells('spring', d.x, d.y); } else { HOU_go(d, dt, to.x, to.y, 235, 19); HOU_mood(d, 'heel', 0, to); } return true;
}
/** left behind for good (a line, a cart, a door that has shut): it comes up again from where nobody is looking, a dozen cells off by the way there is; else beside him */
function HOU_catches(d, h) {
  const F = HOU_floor(ED.L), W = d.walk && d.walk.map === F ? d.walk : (d.walk = new E.FlowField(F)); W.update(h.x, h.y); d.flowT = .16; d.leapN = null; let best = null, bs = -1;
  for (let i = 0; i < W.d.length; i++) { const n = W.d[i]; if (n < 1 || n > 13) continue; const x = (i % F.w + .5) * F.T, y = (Math.floor(i / F.w) + .5) * F.T, s = (FNG_shown({ x, y }, h, -24) ? 0 : 20) + n + E.hash2(i, 3); if (s > bs) { bs = s; best = [x, y]; } }
  if (!best) { if (!HOU_open(h.x, h.y)) { d.farT = 0; return; } best = [h.x, h.y]; }   // (he is in the air, over the dark: it waits)
  [d.x, d.y] = best; d.z = 0; d.vx = d.vy = d.vz = 0; d.arc = null; d.at = 'heel'; d.lostT = 0; d.farT = 0; d.facing = Math.atan2(h.y - d.y, h.x - d.x); d.rig.update(0, { x: d.x, y: d.y, z: 0, facing: d.facing });
}

/* ---------- its nose ---------- */
REG.scents = {};
/** the chests that do him harm: it bites; it is cursed, and champions with their own come up out of the floor round him */
const HOU_ILL = { bites: true, cursed: true };
/** which chests it leads him to: shut, harmless, and never yet on his picture (HOU_has); the one it is at now till he is by it */
def('scents', 'chests', { rank: 1, reach: 250, find: (L0, d, h) => (L0.TRS ? L0.TRS.chests : []).filter(t => !t.st && !HOU_ILL[t.what] && (d.scent && d.scent.key === t ? HOU_far(t, h) > 50 : !(t.HOU_had > .5))).map(t => ({ x: t.x, y: t.y, r: t.r, key: t, how: 'point' })) });
/** (asked five times a second) what he has had on his picture he knows of, whatever wall stands between: so many seconds of it, t.HOU_had */
function HOU_has(d, h) { if (ED.L.TRS) for (const t of ED.L.TRS.chests) if (!t.st && !(t.HOU_had > .5) && FNG_shown(t, h)) t.HOU_had = (t.HOU_had || 0) + .2; }
/** a wall with a crack in it (the rooms cut into the rock behind one: L0.RMS, each { wall, open }; no depth has any before 48-rooms.js is there): he may have it before his eyes and not see what it is, so it leads him there all the same, till he stands before it or it is down */
def('scents', 'cracks', { rank: 2, reach: 190, find: (L0, d, h) => (L0.RMS || []).filter(q => q.wall && !q.open && !q.wall.st && HOU_far(q.wall, h) > 42).map(q => ({ x: q.wall.x, y: q.wall.y, r: q.wall.r, key: q.wall, how: 'point' })) });
def('scents', 'biters', { rank: 3, reach: 84, find: L0 => (L0.TRS ? L0.TRS.chests : []).filter(t => !t.st && HOU_ILL[t.what]).map(t => ({ x: t.x, y: t.y, r: t.r, key: t, how: 'growl' })) });
def('scents', 'diggers', { rank: 2, reach: 110, find: () => ED.foes.filter(m => m.alive && m.untargetable && (m.arch.tags || []).includes('burrower')).map(m => ({ x: m.x, y: m.y, r: m.r, key: m, how: 'growl' })) });
def('scents', 'packs', { rank: 2, reach: 210, find: (L0, d, h) => ED.foes.filter(m => m.alive && !m.boss && (m.packLead || m.elite === 2) && (m.elite > 0 || m.arch.fngPack) && !(m.ai && m.ai.aware) && !m.dormant && (m.arch.fngPack || !L0.map.los(h.x, h.y, m.x, m.y))).map(m => ({ x: m.x, y: m.y, r: 8, key: m.pack || m, how: 'growl', far: true })) });
/** what it has the wind of, near its master and new to it: the highest rank, then the nearest; or null. (Where it would lead him must be no long way round: asked again some seconds later, for he may have come nearer) */
function HOU_smells(d, h) {
  const L0 = ED.L, done = d.known || (d.known = new Map()), found = [];
  for (const id in REG.scents) { const S = REG.scents[id], R0 = S.reach || 125; for (const q of S.find(L0, d, h)) { const l = Math.hypot(q.x - h.x, q.y - h.y), was = done.get(q.key); if (l > R0 || (was && (was.n > 1 || d.t - was.t < 45))) continue; found.push([(S.rank || 1) * 1000 - l, q, was]); } }
  for (const [, q, was] of found.sort((a, b) => b[0] - a[0])) { if (q.how !== 'point' || HOU_steps(d, q, h) <= HOU.trail) return q; done.set(q.key, { t: d.t - 40, n: was ? was.n : 0 }); }
  return null;
}
/** how many cells off by the floor thing q is from hero h (Infinity: there is no way): the hound's own map of the way there */
function HOU_steps(d, q, h) { const F = HOU_floor(ED.L), N = d.trail && d.trail.map === F ? d.trail : (d.trail = new E.FlowField(F)); if (d.trailTo !== q.key) { d.trailTo = q.key; N.update(q.x, q.y); } const n = N.d[Math.floor(h.y / F.T) * F.w + Math.floor(h.x / F.T)]; return n < 1e9 ? n : Infinity; }
const HOU_knows = (d, q) => { const was = d.known.get(q.key); d.known.set(q.key, { t: d.t, n: was ? was.n + 1 : 1 }); };

/* ---------- its jaws ---------- */
/** can it hold monster m: something with a leg, not much heavier than a man */
const HOU_holds = m => !m.boss && !m.arch.bossBody && !m.canFly && (m.mass || 1) <= 2.6 && ['rig', 'beast', 'crawler'].includes(m.build);
/** which foe it goes for: whoever is about to hurt its master, and he is not at himself; or null */
function HOU_picks(d, h) {
  let best = null, bs = 0; const L0 = ED.L;
  for (const m of ED.foes) {
    if (!m.alive || m.spawnT > 0 || m.untargetable || m.dormant || m.falling || (m.z || 0) > 9 || !HOU_holds(m) || !(m.ai && m.ai.aware) || (m.act && m.act.rank >= 3) || m.st.freeze) continue; const l = HOU_far(m, h), e = HOU_far(m, d); if (l > HOU.near || e > 200 || !L0.map.los(d.x, d.y, m.x, m.y)) continue;
    const tags = m.arch.tags || [], off = Math.abs(E.angDiff(h.facing, Math.atan2(m.y - h.y, m.x - h.x))), s = 1.4 - l / 260 - e / 320 + (tags.includes('ranged') || tags.includes('caster') ? .9 : 0) + ((m.atk && m.atk.phase === 'wind') || m.tok || (m.sp && m.rank !== 9) ? .6 : 0) + (off > 1.9 ? .8 : off < .6 && l < 46 ? -.9 : 0) - (m.elite === 2 ? .5 : 0) - (ED.allies.some(a => a !== d && a.kind === 'hound' && (a.prey === m || a.grip === m)) ? 2 : 0);
    if (s > bs) { bs = s; best = m; }
  } return best;
}
/** a hound has it by the leg. It can do nothing but pull; whoever strikes it strikes it, and it falls, flies and dies as ever: its hound lets go then */
def('foeActs', 'dogged', { rank: 3, noMind: true, keeps: (m, by) => by.grip === m,
  wear: { rig: (m, u, a) => ({ seized: 'foot', gripLeft: .75 - .3 * u + .12 * Math.sin(game.time * 7 + (m.ph || 0)), wrench: Math.sin(game.time * 5.2 + (m.ph || 0)), footSide: a.n & 1 ? 1 : -1, expr: 'shout', hurt: false, attack: null }), beast: () => ({ snarl: 1, buck: .5 }), crawler: () => ({ hurt: .6, rear: .4, fang: 1 }) },
  end(why, m) { m.cool = Math.max(m.cool || 0, .5); } });
/** a bite of its: a share of its master's own blow, and never the last of a life */
const HOU_bites = (d, m, k) => dealDamage(m, heroHit(d.owner, k * TUNE.houndBite, { el: 'phys', tags: ['proc'], kb: 0, extra: { proc: true, leaves: 1, statusChance: 0 } }));
/** from which side it takes monster m: the one it comes from, of the two that every view sees from the side (its teeth in a leg must be seen). An angle, from m to it */
function HOU_flank(d, m) { const a = -.39, w = Math.cos(Math.atan2(d.y - m.y, d.x - m.x) - a) < 0 ? a + Math.PI : a, r = (m.r || 5) + 9; return HOU_open(m.x + Math.cos(w) * r, m.y + Math.sin(w) * r) ? w : HOU_open(m.x - Math.cos(w) * r, m.y - Math.sin(w) * r) ? w + Math.PI : Math.atan2(d.y - m.y, d.x - m.x); }
/** it has monster m by the leg */
function HOU_grips(d, m) {
  const heavy = (m.mass || 1) > 1.7 || m.elite === 2, a = foeAct(m, { name: 'dogged', dur: TUNE.houndHold * (heavy ? .4 : m.elite ? .7 : 1), by: d }); d.prey = null; if (!a) { d.at = 'heel'; d.rest = 1; return; }
  d.at = 'grip'; d.grip = m; d.heavy = heavy; d.gripA = HOU_flank(d, m); d.tugT = .5; m.facing = d.gripA + Math.PI; d.rest = TUNE.houndRest; m.tok = false; foeTold('seized', { m, by: d, how: 'jaws' }); HOU_tells('bite', m.x, m.y); if (d.owner && ED.heroes.includes(d.owner)) HOU_bites(d, m, 1);
}
/** a step with its teeth in it: where the leg goes it goes, tugging */
function HOU_hangs(d, dt) {
  const m = d.grip; if (!m || !m.alive || !m.act || m.act.name !== 'dogged' || m.act.by !== d) { HOU_lets(d); return; }
  const tug = Math.sin(d.t * 13) * 1.6, w = (m.r || 5) + 8.5 + tug, c = Math.cos(d.gripA), s = Math.sin(d.gripA), x = m.x + c * w, y = m.y + s * w; d.vx = (x - d.x) / dt * .2; d.vy = (y - d.y) / dt * .2; d.x = lerp(d.x, x, Math.min(1, dt * 22)); d.y = lerp(d.y, y, Math.min(1, dt * 22)); d.facing = E.approachAng(d.facing, d.gripA + Math.PI, dt * 14); collideUnit(d); m.vx += c * 46 * dt; m.vy += s * 46 * dt;
  HOU_mood(d, 'grip', m.act.u, { x: m.x + c * (m.r || 5) * .7, y: m.y + s * (m.r || 5) * .7 }); if ((d.tugT -= dt) <= 0) { d.tugT = .55; HOU_tells('tug', d.x, d.y); if (d.owner && ED.heroes.includes(d.owner)) HOU_bites(d, m, .3); }
}
/** it lets go, or is made to: a champion, a knight kick it off; else a hop back */
function HOU_lets(d) {
  const m = d.grip; d.grip = null; if (m && m.act && m.act.name === 'dogged' && m.act.by === d) endFoeAct(m, 'let go' /* not words */); if (m && m.alive && d.heavy) { HOU_flung(d, d.gripA, 150); return; }
  d.at = 'back'; d.backT = .3; const a = d.gripA; d.vx = Math.cos(a) * 120; d.vy = Math.sin(a) * 120;
}
/** thrown, that way; it yelps, but not each time */
function HOU_flung(d, ang, v = 140) {
  if (d.grip) { const m = d.grip; d.grip = null; if (m.act && m.act.by === d) endFoeAct(m, 'lost'); } d.prey = null; d.arc = null; d.at = 'flung'; d.vx = Math.cos(ang) * v; d.vy = Math.sin(ang) * v; d.vz = 125; d.z = Math.max(d.z || 0, 1); d.struckT = .12;
  const cries = !(d.t - d.yelpT < HOU.quiet) || d.hp <= 0; if (cries) d.yelpT = d.t; HOU_tells(cries ? 'yelp' : 'thrown', d.x, d.y);
}
/** a blow has met the place it stands on (a foe's: 10-combat.js, AI.strike): hit, or whose it was */
function HOU_struck(d, hit) {
  if (ED.net === 'client' || !HOU_hittable(d)) return; const ang = hit && hit.ang !== undefined ? hit.ang : hit && hit.src ? Math.atan2(d.y - hit.src.y, d.x - hit.src.x) : d.facing + Math.PI; d.hp--; d.mercy = HOU.mercy; d.mendT = HOU.mend; d.flash = .08; d.from = E.angDiff(d.facing, ang + Math.PI); HOU_flung(d, ang, clamp((hit && hit.kb || 120) * .8, 90, 190));
}
/** may it be struck now: while it has somebody by the leg, and the moment after, the others can beat it off him. At any other time no blow is for it: what strikes about its master passes it by */
const HOU_hittable = d => d.alive && (d.at === 'grip' || d.at === 'back') && !(d.mercy > 0) && d.hp > 0 && ED.mode !== 'town';
/** what a foe's own blow does to a hound that stands where it lands (AI.strike and the two minds that swing a weapon: 30-monsters-core.js, 31-monsters.js; test: does it reach that body): its teeth in a leg, it is struck; at his heel, it hops out of the way */
function HOU_swept(test, by) { for (const d of ED.allies) if (d.kind === 'hound' && d.alive && test(d)) { if (HOU_hittable(d)) HOU_struck(d, { src: by }); else HOU_hops(d, by); } }
/** out from under a blow that was his master's: a hop aside, without a sound, and it is at his heel again */
function HOU_hops(d, by) {
  if (ED.net === 'client' || d.at !== 'heel' || d.hopT > 0 || ED.mode === 'town' || Math.hypot(d.vx, d.vy) > 60) return; const a = by ? Math.atan2(d.y - by.y, d.x - by.x) : d.facing, on = [.8, -.8, 1.5, -1.5, 0].map(q => [d.x + Math.cos(a + q) * 19, d.y + Math.sin(a + q) * 19]).filter(([x, y]) => HOU_clear(d.x, d.y, x, y)); if (!on.length) return;
  const [x, y] = on.reduce((p, q) => (Math.abs(E.angDiff(d.facing, Math.atan2(q[1] - d.y, q[0] - d.x))) < Math.abs(E.angDiff(d.facing, Math.atan2(p[1] - d.y, p[0] - d.x))) - .01 ? q : p)); d.hopT = 1.3; d.at = 'vault'; d.arc = { x0: d.x, y0: d.y, x, y, t: 0, T: .2, up: 7, quiet: true }; d.facing = Math.atan2(y - d.y, x - d.x);
}

/* ---------- a friend's: what it does with its days ---------- */
/** hero h's hound, here, at (o.x, o.y): an ally */
function HOU_ally(h, o = {}) {
  const K = HOU_of(h); if (!K) return null; const d = Object.assign(HOU_dog(o.x === undefined ? h.x : o.x, o.y === undefined ? h.y : o.y, o.facing || 0, K), { kind: 'hound' /* not words */, team: 'hero', alive: true, owner: h, hp: o.hp || HOU.hearts, st: {}, res: {}, armor: 0, head: 15, mass: .8, inv: 0, rest: 1.5, mercy: .6, prey: null, grip: null,
    onBeforeHit(hit) { HOU_struck(this, hit); return 0; }, update(dt) { return HOU_step(this, dt); }, draw(r) { HOU_draw(this, r); } }); Object.defineProperty(d, 'targetable', { get: () => HOU_hittable(d) });
  if (ED.heroes.length > 1 && heroSeat(h) >= 0) d.rig.o.collar = seatColor(h) || HOU.collar; if (o.rig) d.rig = o.rig; addUse(ED.L, HOU_use(d)); ED.allies.push(d); return d;
}
/** each step: whoever has a hound and none with him has it come: in after him out of the air, out of the portal, or it is at his side */
BUS.on('step', ({ L: L0, dt }) => {
  if (ED.net === 'client' || !L0) return; if (!HOU_may()) { for (const a of ED.allies) if (a.kind === 'hound') a.alive = false; return; }
  for (const h of ED.heroes) {
    if (!HOU_of(h) || !h.alive || h.dead || HOU_by(h)) { h.HOU_wait = 0; h.HOU_pt = null; continue; } const a = h.act, falls = !!(a && a.arrives && !a.pt) || (h.z || 0) > 6; if (a && (a.name === 'leapin' || a.name === 'portalin')) continue;
    if (a && a.pt) { h.HOU_wait = -.1; h.HOU_pt = { x: a.pt.x, y: a.pt.y }; continue; } if (falls && (h.z || 0) > 1) { h.HOU_wait = -.22; continue; } if ((h.HOU_wait = (h.HOU_wait || 0) + dt) < .02 && (falls || h.HOU_pt)) continue;
    const pt = h.HOU_pt, drops = !pt && (falls || (ED.t < 2.5 && ED.mode === 'level')), [x, y] = HOU_beside(h), d = HOU_ally(h, pt ? { x: pt.x, y: pt.y, facing: Math.atan2(y - pt.y, x - pt.x) } : { x, y, facing: drops ? Math.atan2(h.y - y, h.x - x) : h.facing }); h.HOU_wait = 0; h.HOU_pt = null; if (!d) continue;
    if (pt) { d.at = 'vault'; d.arc = { x0: pt.x, y0: pt.y, x, y, t: 0, T: .34, up: 7, mood: 'out' }; HOU_mood(d, 'out', 0); } else if (drops) { d.at = 'falls'; d.z = 120; d.vz = -260; HOU_mood(d, 'vault', .8); d.rig.update(0, { x, y, z: d.z, facing: d.facing, leap: .8, air: true }); }   // (out of a portal it leaps after him; into a depth it falls after him; in town it is beside him as he is there)
  }
}, 'global');
/** a place beside hero h, to his right or left in every view (between where the straight ones and the turned one have it), with floor under it */
function HOU_beside(h) { for (const r of [21, 27, 14]) for (const a of [-.39, 2.75, .5, 3.6, 1.4, -1.6]) { const x = h.x + Math.cos(a) * r, y = h.y + Math.sin(a) * r; if (HOU_open(x, y) && ED.L.map.los(h.x, h.y, x, y)) return [x, y]; } return [h.x, h.y]; }
function HOU_step(d, dt) {
  const h = d.owner; if (!d.alive || !h || !(PTY.all || ED.heroes).includes(h) || !HOU_of(h)) { d.alive = false; if (d.grip) HOU_lets(d); return false; } if (!(dt > 0)) return true;   // (a blow that stops the world for a moment runs it with steps of nothing, and by those nothing is to be divided)
  d.t += dt; d.hopT = (d.hopT || 0) - dt; d.struckT = (d.struckT || 0) - dt; d.flash = (d.flash || 0) - dt; if (ED.net !== 'client') { HOU_lives(d, h, dt); if (!d.arc && d.at !== 'grip') { d.x += d.vx * dt; d.y += d.vy * dt; collideUnit(d); } } HOU_pose(d, dt); return true;
}
function HOU_lives(d, h, dt) {
  const L0 = ED.L, town = ED.mode === 'town', far = HOU_far(d, h), v = Math.hypot(h.vx, h.vy); d.mercy = (d.mercy || 0) - dt; d.rest -= dt; if (d.hp < HOU.hearts && d.at !== 'down' && (d.mendT = (d.mendT || HOU.mend) - dt) <= 0) { d.hp++; d.mendT = HOU.mend; } if (HOU_leaves(d, h, dt)) return;
  if (d.at === 'falls') { d.z += d.vz * dt; HOU_mood(d, 'vault', .8); if (d.z <= 0) { d.z = 0; d.vz = 0; HOU_tells('land', d.x, d.y); d.at = 'shakes'; d.at2 = 0; } return; }
  if (d.at === 'flung') { d.vz -= 520 * dt; d.z = Math.max(0, d.z + d.vz * dt); HOU_mood(d, 'flung'); if (d.z <= 0 && d.vz < 0) { d.vz = 0; HOU_tells('land', d.x, d.y); d.at = d.hp > 0 ? 'heel' : 'down'; d.rest = Math.max(d.rest, .6); d.downT = 0; } return; }
  if (d.at === 'vault') { if (HOU_arcs(d, dt, d.arc.mood || 'vault')) d.at = 'heel'; return; }
  if (d.at === 'spring') { if (HOU_arcs(d, dt, 'spring')) { const m = d.prey; if (m && m.alive && HOU_far(m, d) < (m.r || 5) + 17 && !(m.act && m.act.rank >= 3)) HOU_grips(d, m); else { d.at = 'heel'; d.prey = null; d.rest = 1.2; HOU_tells('woof', d.x, d.y); } } return; }
  if (d.at === 'grip') { HOU_hangs(d, dt); return; }
  if (d.at === 'back') { d.vx *= Math.exp(-6 * dt); d.vy *= Math.exp(-6 * dt); HOU_mood(d, 'heel'); if ((d.backT -= dt) <= 0) d.at = 'heel'; return; }
  if (d.at === 'shakes') { HOU_stands(d, dt); d.at2 += dt; HOU_mood(d, 'shake', d.at2 / .8); if (d.at2 >= .8) d.at = 'heel'; return; }
  if (d.at === 'down') {   // it lies there, and whimpers; his hand on it (its use), or its own strength in a while, and it is up
    HOU_stands(d, dt); d.downT += dt; HOU_mood(d, 'down', Math.min(1, d.downT / TUNE.houndDown), h); if ((d.barkT -= dt) <= 0) { d.barkT = 1.5; HOU_tells('whine', d.x, d.y); } if (d.downT > TUNE.houndDown || far > 230) HOU_rises(d); return;
  }
  if (d.at === 'under') {   // its head stays by his hand and the rest of it comes round, on its own feet, till it stands along him
    const q = d.under; d.at2 += dt; const u = Math.min(1, d.at2 / HOU.round), k = E.ease.inOut(u), f = E.lerpAng(q.f0, q.f, k), x = lerp(q.H0[0], q.H1[0], k) - Math.cos(f) * HOU_NECK, y = lerp(q.H0[1], q.H1[1], k) - Math.sin(f) * HOU_NECK; d.vx = (x - d.x) / dt; d.vy = (y - d.y) / dt; d.facing = f; HOU_mood(d, 'leans', u, h); if (u >= 1) { d.x = q.x; d.y = q.y; d.vx = d.vy = 0; d.at = 'heel'; } return;
  }
  if (HOU_stroked(d)) { HOU_stands(d, dt); HOU_mood(d, 'heel', 0, null); d.stillT = 0; return; }
  if (d.at === 'calls' || d.at === 'plays') { HOU_stands(d, dt); d.at2 += dt; const T = d.at === 'calls' ? .42 : 1.4; HOU_mood(d, d.at === 'calls' ? 'bark' : 'bow', d.at2 / T, h); if (d.at2 >= T) d.at = 'heel'; return; }   // (a bark of joy; come and play)
  if (far > HOU.lost || d.lostT > 1.6) { if ((d.farT = (d.farT || 0) + dt) > .5) { HOU_catches(d, h); return; } } else d.farT = 0;
  if (h.dead) { d.prey = null; if (far > 17) { HOU_go(d, dt, h.x, h.y, HOU.trot, 15); HOU_mood(d, 'heel'); } else { HOU_stands(d, dt); HOU_faces(d, h, dt); const T = (d.mourn = (d.mourn || 0) + dt); if (T < 2.6) { if (T - dt <= .1 && T > .1) HOU_tells('howl', d.x, d.y); HOU_mood(d, 'howl', T / 2.6); } else HOU_mood(d, 'lie', 0, h); } return; } d.mourn = 0;   // (he has fallen: it stands by him, and howls)
  if (town) { if (HOU_home(d, h, dt, far, v)) return; } else {
    // a fight: whoever is about to hurt him
    if ((d.thinkT = (d.thinkT || 0) - dt) <= 0) { d.thinkT = .2; d.war = inFight(h) || ED.foes.some(m => m.alive && m.ai && m.ai.aware && !(m.spawnT > 0) && HOU_far(m, h) < HOU.near); if (!d.prey && d.rest <= 0 && d.war && (d.prey = HOU_picks(d, h))) { d.barkT = Math.max(d.barkT, 6); if (!(d.t - d.saidT < HOU.quiet)) { d.saidT = d.t; HOU_tells('bark', d.x, d.y, 1); } } HOU_has(d, h); if (!d.war && !d.scent && far < 90) { d.scent = HOU_smells(d, h); d.scentT = 0; } if (d.war && d.scent) d.scent = null; }
    if (d.prey) {
      const m = d.prey, l = HOU_far(m, d); if (!m.alive || m.untargetable || (m.act && m.act.rank >= 3) || HOU_far(m, h) > HOU.near + 50 || !(d.chaseT = (d.chaseT || 0) + dt, d.chaseT < 2.6)) { d.prey = null; d.chaseT = 0; d.rest = .5; } else {
        if (l < HOU.spring + (m.r || 5) && HOU_clear(d.x, d.y, m.x, m.y)) { const a = HOU_flank(d, m), w = (m.r || 5) + 8; d.at = 'spring'; d.chaseT = 0; d.arc = { x0: d.x, y0: d.y, x: m.x + (m.vx || 0) * .16 + Math.cos(a) * w, y: m.y + (m.vy || 0) * .16 + Math.sin(a) * w, t: 0, T: .2, up: 7 }; d.facing = Math.atan2(d.arc.y - d.y, d.arc.x - d.x); HOU_tells('spring', d.x, d.y); return; }
        HOU_go(d, dt, m.x, m.y, HOU.run, 4); HOU_mood(d, 'heel', 0, m); return;
      }
    }
    if (d.war) { HOU_stands_by(d, h, dt, far, v); return; }
    if (d.scent) { HOU_shows(d, h, dt, far); return; }
  }
  HOU_heels(d, h, dt, far, v);
}
/** up again, whole */
function HOU_rises(d) { d.hp = HOU.hearts; d.at = 'shakes'; d.at2 = 0; d.mercy = 1.2; HOU_tells('up', d.x, d.y); }
/** its place at his heel: behind him and to one side as he goes, beside him as he stands. [x, y] */
function HOU_slot(d, h, v) {
  const a = v > 20 ? Math.atan2(h.vy, h.vx) : d.wayA === undefined ? h.facing : d.wayA; if (v > 20) d.wayA = d.wayA === undefined ? a : E.approachAng(d.wayA, a, .12); const w = d.wayA === undefined ? a : d.wayA;
  for (const s of [d.side, -d.side, 0]) { const q = v > 20 ? w + Math.PI + s * .8 : h.facing + (s ? s * 1.75 : Math.PI), x = h.x + Math.cos(q) * HOU.heel, y = h.y + Math.sin(q) * HOU.heel; if (HOU_open(x, y) && ED.L.map.los(h.x, h.y, x, y)) { if (s && s !== d.side) d.side = s; return [x, y]; } } return [h.x, h.y];
}
/** nothing calls: it goes where he goes, sits when he stands and lies down when he stays */
function HOU_heels(d, h, dt, far, v) {
  if (v > 20 || far > 46) { d.stillT = 0; const [x, y] = HOU_slot(d, h, v); HOU_go(d, dt, x, y, far > 40 || v > 60 ? HOU.run : HOU.trot, 5); HOU_mood(d, 'heel'); return; }
  const n = d.stillT = d.stillT + dt, front = Math.abs(E.angDiff(h.aim, Math.atan2(d.y - h.y, d.x - h.x))) < .55 && far < 30; if (far > 26 || far < 10 || (front && n < .8)) { const [x, y] = HOU_slot(d, h, 0); if (!HOU_go(d, dt, x, y, HOU.trot, 5)) { HOU_mood(d, 'heel'); return; } }
  HOU_stands(d, dt); const fire = (ED.L.TRS ? ED.L.TRS.fires : []).some(f => f.st && HOU_far(f, d) < 46), rests = !!h.act && (h.act.name === 'TRS_rest' || h.act.name === 'sit'), odd = (n + d.ph * 9) % 11;
  if (n < 1) { HOU_mood(d, 'heel', 0, h); HOU_faces(d, h, dt, 4); } else if (n < 6 && !rests) { d.glad = 1; if (odd > 4 && odd < 5.6) HOU_mood(d, 'scratch'); else HOU_mood(d, 'sit', 0, h); } else HOU_mood(d, (fire && n > 5) || n > 26 ? 'sleep' : 'lie', 0, n % 7 < 3 ? h : null);
}
/** the fight is on, and it has had its bite: it stays by him, turned to the nearest of them, and lets them hear it now and then, on the run too (mostly it barks as it goes for somebody: that is the one to be heard) */
function HOU_stands_by(d, h, dt, far, v) {
  let m = null, bd = 190; for (const q of ED.foes) if (q.alive && q.ai && q.ai.aware && !(q.spawnT > 0) && !q.untargetable) { const l = HOU_far(q, d); if (l < bd) { bd = l; m = q; } } const [x, y] = HOU_slot(d, h, v), there = HOU_go(d, dt, x, y, HOU.run, 7); if (d.at !== 'heel') return;
  if (m && (d.barkT -= dt) <= 0) { d.barkT = 8 + Math.random() * 5; d.callT = .38; HOU_tells('bark', d.x, d.y, 1); } d.fierce = true; if (there && m) HOU_faces(d, m, dt); if (d.callT > 0) { d.callT -= dt; HOU_mood(d, 'bark', 1 - d.callT / .38, m); } else HOU_mood(d, there && m ? 'growl' : 'heel', 0, m);
}
/** it has the wind of something (d.scent). What means him harm it growls at, and goes no nearer. To what he has not seen it leads him: it runs ahead by the way there is, stands, points at it and looks round for him; as he comes it runs on, till he is by it. It leaves off where he does not come
 *  (d.hopes: the seconds it goes on hoping; each cell he comes nearer they begin anew) or goes away */
function HOU_shows(d, h, dt, far) {
  const q = d.scent, growl = q.how === 'growl', T = d.scentT += dt, there = HOU_still(d, h, q), own = Math.hypot(q.x - d.x, q.y - d.y), n = growl ? Math.hypot(q.x - h.x, q.y - h.y) / 16 : HOU_steps(d, q, h); if (T <= dt * 1.5) { d.best = n; d.hopes = growl ? 7 : 8; d.woofed = 0; d.stood = false; }
  if (n < d.best - .9) { d.best = n; if (!growl) d.hopes = 8; } if (!there || (d.hopes -= dt) <= 0 || n > d.best + (growl ? 4 : 5)) { HOU_knows(d, q); d.scent = null; if (!there && !growl && T > 1 && far < 110) { d.at = 'plays'; d.at2 = 0; HOU_tells('bark', d.x, d.y, 3); } return; }
  const stop = growl ? (q.far ? 0 : 40) : 24, ahead = growl ? 34 : HOU.leads; if (d.stood && !growl && far < 42 && own > stop + 4) d.stood = false;
  if (own > stop && far < ahead && !d.stood) { const x = d.x, y = d.y; HOU_go(d, dt, q.x, q.y, growl ? HOU.trot : 130, stop); if (d.at !== 'heel') return; if (Math.hypot(d.vx, d.vy) > 8 || (x === d.x && y === d.y && T < .2)) { HOU_mood(d, growl ? 'growl' : 'heel', 0, q); return; } }
  d.stood = true; HOU_stands(d, dt); HOU_faces(d, q, dt, 6); const back = !growl && T % 2.6 > 1.7; HOU_mood(d, growl ? 'growl' : 'point', 0, back ? h : q); if ((d.woofed -= dt) <= 0) { d.woofed = growl ? 1.9 : 2.6; HOU_tells(growl ? 'growl' : 'woof', d.x, d.y); }
}
/** is what it is at still there to be shown (its row still finds it) */
function HOU_still(d, h, q) { for (const id in REG.scents) for (const p of REG.scents[id].find(ED.L, d, h)) if (p.key === q.key) { q.x = p.x; q.y = p.y; return true; } return false; }
/** in town: a while at his heel, then the fire bowl by the tavern, where it sleeps till he goes to leave (to the stone, or the portal). True: it has seen to this step */
const HOU_HEARTH = [[222, 207, 2.5], [240, 228, 2.5], [202, 226, 2.5], [262, 214, 2.5]];   // (each with the way it lies there; one for each of a party's)
function HOU_home(d, h, dt, far, v) {
  const L0 = ED.L; if (!L0.emberhold) return false; const [x, y, lies] = HOU_HEARTH[Math.max(0, ED.allies.filter(a => a.kind === 'hound').indexOf(d)) % HOU_HEARTH.length], W = L0.waystone, G = L0.portal, off = [W, G].some(q => q && Math.hypot(q.x - h.x, q.y - h.y) < 64) && d.t > 9; d.homeT = (d.homeT || 0) + dt; if (off) { d.homeT = Math.min(d.homeT, 2); return false; } if (d.homeT < 4.5) return false;
  if (Math.hypot(x - d.x, y - d.y) > 7) { HOU_go(d, dt, x, y, HOU.trot, 5); HOU_mood(d, 'heel'); d.stillT = 0; return true; } HOU_stands(d, dt); d.facing = E.approachAng(d.facing, lies, dt * 3); d.stillT += dt; HOU_mood(d, far < 30 ? 'lie' : d.stillT < 3 ? 'sit' : d.stillT < 6 ? 'lie' : 'sleep', 0, far < 60 ? h : null); return true;
}
/** its use: his hand on it. Down, it is up; else, while he stands and nothing is on him, a stroke */
function HOU_use(d) {
  const down = () => d.mood === 'down', free = h => ['sit', 'lie', 'sleep', 'scratch'].includes(d.mood) && Math.hypot(h.vx, h.vy) < 14;   // (once it has sat down by him: no prompt at every stop)
  return { of: d, r: 17, get rank() { return down() ? 6 : -5; }, fight: true, get many() { return down(); }, can: h => (down() ? true : !inFight(h) && !h.act && free(h) && (ED.mode !== 'town' || !townUse(ED.L, h))), text: () => TX(down() ? 'hound.use.up' : 'hound.use.stroke', { name: HOU_name(d.K) }), verb: () => TX(down() ? 'hound.verb.up' : 'hound.verb.stroke'),
    press: h => { if (down()) { HOU_helps(h, d); return true; } return HOU_pets(h, d, 2); }, bot: (h, u) => down() && !inFight(h) };
}
/** hero h goes down to it and it is up: a touch, .45 s */
function HOU_helps(h, d) {
  const A0 = new E.Action('coax', { body: h, speed: 2.6 }); let did = false;
  return startAction(h, { name: 'HOU_helps' /* not words */, atUse: d.use, cancel: true, frail: true, moveK: 0, face: angTo(h, d), rig: A0.rigState(), update(dt) { this.t += dt; if (!did && this.t > .22) { did = true; asWorld(() => { if (ED.net !== 'client' && d.at === 'down') HOU_rises(d); HOU_tells('hearts', d.x, d.y, 2); }, d.use); } if (this.t > .26) A0.finish(); const on = A0.update(dt); this.rig = A0.rigState(); this.free = did; return on; } });
}
/** hero h strokes it: its body leans into his hand, so many strokes; the stick ends it */
function HOU_pets(h, d, n = 2) {
  const A0 = new E.Action('pet', { body: h, other: d, rig: d.rig, from: game.view, time: 1.15 * n - .2, map: ED.L.map, speed: 1.15 }); if (A0.far || A0.done) return false; let told = 0; const u = d.use;
  return startAction(h, { name: 'HOU_pets' /* not words */, atUse: u, cancel: true, frail: true, moveK: 0, quiet: true, rig: A0.rigState(),
    update(dt) { this.t += dt; const on = A0.update(dt), go = MOV_stick(h); this.rig = A0.rigState(); if (A0.beat === 'stroke' && told < 1) { told = 1; asWorld(() => { HOU_tells('hearts', d.x, d.y, 3); HOU_tells('whine', d.x, d.y); }, u); } if (A0.beat !== 'step' && Math.hypot(go[0], go[1]) > .3) { this.free = true; this.moveCancel = true; return false; } if (A0.beat === 'up') this.free = true; return on; } });
}

/* ---------- the stray ---------- */
/** a stray at (x, y), over a grave at (gx, gy): a thing of the level. st: 0 at bay, 1 free: it waits for a hand, 2 it comes to one, 3 won */
function HOU_stray(x, y, facing, K, gx, gy) {
  return Object.assign(HOU_dog(x, y, facing, K), { kind: 'HOU_stray' /* not words */, solid: false, hittable: false, mapColor: '#ffd9a0', st: 0, gx, gy, home: [x, y], by: null, foes: [], update(dt) { HOU_strays(this, dt); }, draw(r) { HOU_draw(this, r); } });
}
/** the dead have it at bay: they walk up to it, go round it and jab at it by turns (a.R: how far off its place is: the fourth and fifth of a pack go round with them, the rest stand behind and look on), their eyes on it alone: he may come near and
 *  strike the first of them before one sees him. Then that one turns on him, and a breath later all of them. One's jab is a.u: over 0 it strikes at the dog */
def('foeActs', 'baits', { rank: 1, noMind: true, wear: { rig: (m, u) => (u > 0 ? { attack: u < .62 ? E.move('claw', u / .62, 'wind') : u < .74 ? E.move('claw', (u - .62) / .12, 'active') : E.move('claw', (u - .74) / .26, 'recover'), expr: 'angry' } : { expr: 'angry' }) },
  update(dt, m, a) {
    const t = a.dog, looks = a.R > 30; if (!t || t.dead || t.st || a.hit) return false; const h = nearestHero(m.x, m.y); if (h && HOU_far(h, m) < HOU.turns && ED.L.map.los(h.x, h.y, m.x, m.y)) { t.roused = true; return false; } if (t.roused && t.rousedT > HOU.minds) return false;
    if ((!h || HOU_far(h, t) > 250) && a.there) { m.vx = m.vy = 0; return true; }   // (further off nobody sees them; and in a shared world what stands far off is told of seldom, and would be elsewhere on another's copy)
    if (a.there) a.w += a.way * (looks ? .12 : .55) * dt; a.next -= dt; let R0 = a.R; if (a.u > 0) { a.u = Math.min(1, a.u + dt / .95); R0 = a.u < .62 ? 24 : a.u < .8 ? 18 : 31; if (a.u >= 1) { a.u = 0; a.next = 1.2 + Math.random() * 2; a.way = -a.way; } } else if (a.next <= 0 && !looks && a.there && !(t.jabT > 0)) { a.u = .001; t.jabT = .7; t.jab = m; }
    const x = t.x + Math.cos(a.w) * R0, y = t.y + Math.sin(a.w) * R0, dx = x - m.x, dy = y - m.y, l = Math.hypot(dx, dy) || 1, v = Math.min(a.there ? 44 : 58, l * 5); if (l < 5) a.there = true; m.vx = dx / l * v; m.vy = dy / l * v; m.facing = E.approachAng(m.facing, a.there || l < 24 ? Math.atan2(t.y - m.y, t.x - m.x) : Math.atan2(dy, dx), dt * 8); return true;
  },
  struck(hit, m, a) { a.hit = true; if (a.dog) a.dog.roused = true; }, end(why, m, a) { m.vx = m.vy = 0; m.cool = .5; } });
/** the depth's title makes way for it, on every copy, as soon as whoever looks at this screen has it in sight (TRS_cardOff, 54-treasure.js) */
function HOU_sighted(t) { if (UI.cardT > .35 && t.st < 2 && ED.heroes.some(h => HOU_far(h, t) < 170 && ED.L.map.los(h.x, h.y, t.x, t.y))) TRS_cardOff(t.x, t.y); }
/** a step of a stray, on every copy; its mind the host's */
function HOU_strays(t, dt) {
  if (t.st === 3 || !(dt > 0)) return; HOU_sighted(t); t.t += dt; t.jabT = (t.jabT || 0) - dt; if (t.roused) t.rousedT = (t.rousedT || 0) + dt; if (ED.net !== 'client') { HOU_strayed(t, dt); if (!t.arc) { t.x += t.vx * dt; t.y += t.vy * dt; collideUnit(t); } } HOU_pose(t, dt);
}
function HOU_strayed(t, dt) {
  if ((t.hadT = (t.hadT || 0) - dt) <= 0) { t.hadT = .2; for (const h of ED.heroes) HOU_has(t, h); }   // (what he saw here before it was his it need not lead him to)
  const h = nearestHero(t.x, t.y), far = h ? HOU_far(h, t) : 999, live = t.foes = t.foes.filter(m => m.alive && ED.foes.includes(m)); if (t.at === 'vault') { if (HOU_arcs(t, dt, 'vault')) t.at = 'heel'; return; }
  if (t.at === 'grip') { HOU_hangs(t, dt); if (t.at === 'back') { t.at = 'heel'; t.vx *= .5; t.vy *= .5; } return; } if (t.at === 'flung') { t.vz -= 520 * dt; t.z = Math.max(0, t.z + t.vz * dt); HOU_mood(t, 'flung'); if (t.z <= 0 && t.vz < 0) { t.vz = 0; t.at = 'heel'; HOU_tells('land', t.x, t.y); } return; }
  if (t.st === 2) { HOU_comes(t, dt); return; }
  if (!t.st) {   // at bay
    if (!live.length || (t.roused && !live.some(m => HOU_far(m, t) < 150))) { t.st = 1; t.at = 'heel'; t.freeT = 0; return; } t.rest = (t.rest || 0) - dt; const m = live.reduce((a, b) => (HOU_far(a, t) < HOU_far(b, t) ? a : b)), l = HOU_far(m, t);
    if (t.roused) {   // he is here: it has the nearest by the leg, and holds on
      if (t.rest <= 0 && HOU_holds(m) && !(m.act && m.act.rank >= 3)) { if (l > (m.r || 5) + 13) HOU_go(t, dt, m.x, m.y, HOU.run, 6); else { HOU_grips(t, m); t.rest = 4; return; } HOU_mood(t, 'heel', 0, m); return; }
      HOU_go(t, dt, t.home[0], t.home[1], HOU.trot, 14);
    } else HOU_stands(t, dt);
    const q = t.jab && t.jab.alive && t.jabT > 0 ? t.jab : m; HOU_faces(t, q, dt, 11); t.fierce = true; if (far > 430) { HOU_mood(t, 'growl', 0, q); return; }
    if (t.jabT > 0 && t.jabT < .42) HOU_mood(t, 'snap', 1 - t.jabT / .42, q); else if (t.callT > 0) { t.callT -= dt; HOU_mood(t, 'bark', 1 - t.callT / .38, q); } else HOU_mood(t, 'growl', 0, q); if ((t.barkT -= dt) <= 0) { t.barkT = .75 + Math.random() * 1.1; t.callT = .38; HOU_tells('bark', t.x, t.y, 2); } return;
  }
  // free: it shakes itself, and looks at him. He goes, and it goes after him a little way off; he stands, and it sits down and asks
  const n = t.freeT += dt; if (n < .9) { HOU_stands(t, dt); HOU_mood(t, 'shake', n / .9); return; } if (!h || h.dead) { HOU_stands(t, dt); HOU_mood(t, 'sit'); return; } t.glad = 1; t.fierce = false;
  if (far > HOU.lost || t.lostT > 1.6) { HOU_catches(t, h); return; } if (inFight(h) && far < 120) { HOU_stands(t, dt); HOU_faces(t, h, dt); HOU_mood(t, 'growl', 0, nearestEnemy('hero', t.x, t.y, 160) || h); return; }
  if (far > (t.sat ? 60 : 42)) { t.sat = false; HOU_go(t, dt, h.x, h.y, far > 90 ? HOU.run : HOU.trot, 40); HOU_mood(t, 'heel', 0, h); return; } t.sat = true; HOU_stands(t, dt); HOU_faces(t, h, dt, 5); const w = n % 5.4; HOU_mood(t, w > 4.2 && w < 5.3 ? 'point' : 'sit', 0, h); if ((t.barkT -= dt) <= 0) { t.asked = (t.asked || 0) + 1; t.barkT = t.asked > 5 ? 9 + Math.random() * 4 : 2.6 + Math.random() * 1.8; HOU_tells(far < 90 ? 'asks' : 'woof', t.x, t.y); }   // (five times it asks as one who hopes; then now and again)
}
/** he has called it, and it comes: to the hand that is held out to it, the last of the way slower and lower, and sniffs; and where he has gone on meanwhile (the stick, a blow), after him. Either way it is his as it is there: a call is not taken back */
function HOU_comes(t, dt) {
  const h = t.by; if (!h || !h.alive || h.dead || !(PTY.all || ED.heroes).includes(h)) { t.st = 1; t.by = null; t.sniffT = 0; return; } const waits = !!h.act && h.act.name === 'HOU_coax', far = HOU_far(h, t); if (far > HOU.lost || t.lostT > 1.6) { HOU_catches(t, h); return; }
  if (!waits) { t.sniffT = 0; if (far < 26) { HOU_won(t, h); return; } HOU_go(t, dt, h.x, h.y, HOU.run * 1.15, 18); HOU_mood(t, 'heel', 0, h); return; }
  const { x, y } = h.act.sniff, l = Math.hypot(x - t.x, y - t.y);
  if (l > 3 && !(t.sniffT > 0)) { HOU_go(t, dt, x, y, l > 22 ? 160 : 70, 2.5); HOU_mood(t, l > 20 ? 'heel' : 'come', 0, h); return; } HOU_stands(t, dt); HOU_faces(t, h, dt, 10); t.sniffT = (t.sniffT || 0) + dt; HOU_mood(t, 'sniff', 0, null); if (t.sniffT > .34) HOU_won(t, h);
}
/** the stray is hero h's from now on */
function HOU_won(t, h) {
  if (t.st === 3) return; t.st = 3; t.dead = true; if (t.use) t.use.dead = true; if (ED.net === 'client') return; h.hound = { n: t.K.n, c: t.K.c }; const d = HOU_ally(h, { x: t.x, y: t.y, facing: t.facing, rig: t.rig }); HOU_tells('mine', t.x, t.y); HOU_tells('named', t.x, t.y, t.K.n); BUS.emit('hound', { h, d });
  if (!HUB.active) saveGame();
}
BUS.on('hound', ({ h }) => { const K = HOU_of(h); if (K && (!ED.net || h === netOwn())) notify(CAPS(TXS(['hound.collar', { name: HOU_name(K) }], ['hound.yours', { name: HOU_name(K) }])), '#ffd9a0', 5); }, 'global');
/** how hound d comes to stand under the hand of hero h, who is down on his heels before it: broadside to whoever looks, in every view (the way HOU_flank has a leg between its teeth), its head to the side that is nearer. He turns with it on his heels, but no more than that wants: { x, y, f:
 *  the way it looks there, g: the way he does, H0, H1: where its head goes from and to } */
const HOU_NECK = 10;   // (how far before its middle its head is)
function HOU_under(h, d) {
  const B = d.rig, was = [B.x, B.y, B.facing], out = []; B.x = B.y = 0;
  for (const good of [-.39 + Math.PI / 2, -.39 - Math.PI / 2]) { const by = E.angDiff(h.facing, good), g = h.facing + Math.sign(by) * Math.max(0, Math.abs(by) - .5); for (const side of [1, -1]) { const f = B.facing = g + side * Math.PI / 2, S = B.petSpot(h, side), x = h.x - S.x, y = h.y - S.y; out.push({ x, y, f, g, cost: Math.abs(E.angDiff(h.facing, g)) * 16 + Math.abs(E.angDiff(d.facing, f)) * 8 + Math.hypot(x - d.x, y - d.y) + (side > 0 ? 7 : 0) + (HOU_open(x, y) ? 0 : 99) }); } }   // (at its left side it is his right hand that goes along it: the one he has held out)
  [B.x, B.y, B.facing] = was; const q = out.sort((a, b) => a.cost - b.cost)[0]; return Object.assign(q, { f0: d.facing, g0: h.facing, H0: [d.x + Math.cos(d.facing) * HOU_NECK, d.y + Math.sin(d.facing) * HOU_NECK], H1: [q.x + Math.cos(q.f) * HOU_NECK, q.y + Math.sin(q.f) * HOU_NECK] });
}
/** The easiest way to the hand is straight at it. At a lip turn together until there is
 * room for all four paws. Pick it once, so a turn on the approach never moves the goal. */
function HOU_hand(h, t) {
  const face = angTo(h, t); let via = null;
  for (const r of [19, 16, 13]) for (let i = 0; i < 24; i++) {
    const a = face + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * Math.PI / 12, x = h.x + Math.cos(a) * r, y = h.y + Math.sin(a) * r;
    if (!PTY_footing(ED.L, x, y, t.r) || !HOU_clear(h.x, h.y, x, y)) continue;
    if (HOU_clear(t.x, t.y, x, y)) return { x, y, a };
    if (!via) via = { x, y, a };
  }
  return via || { x: h.x, y: h.y, a: face };
}
/** hero h goes down on his heels and holds out his hand to stray t (its use's press): it comes, sniffs, and is stroked: from then on it is his. The stick has him up again, a push of it that began before the press only after a while: people press as they walk up */
function HOU_coax(h, t, u) {
  MOV.applied = true; const sniff = HOU_hand(h, t), A0 = new E.Action('coax', { body: h, speed: 1.5 }), pushed = () => { const go = MOV_stick(h); return Math.hypot(go[0], go[1]) > .3; }; let lain = 0, turn = null, P0 = null, held = pushed(), over = false; sfxAt('hnd_kneel', h, { vol: .5 }); if (ED.net !== 'client' && t.st === 1) { t.st = 2; t.by = h; t.sniffT = 0; }
  return startAction(h, { name: 'HOU_coax' /* not words */, atUse: u, cancel: true, frail: false, moveK: 0, quiet: true, sniff, face: sniff.a, rig: A0.rigState(),
    update(dt) {
      this.t += dt; h.vx = h.vy = 0; const go = pushed(), d = HOU_by(h); if (!go) held = false; if (over || this.t > 6 || (go && this.t > (held ? .95 : .2))) return false;
      if (!d) { if (t.st === 1 && this.t > .5 && ED.net !== 'client') return false; h.facing = E.approachAng(h.facing, angTo(h, t), dt * 6); A0.update(dt); this.rig = A0.rigState(); return true; }
      this.free = true; if (!P0) {   // (it is his: it turns in under his hand, and his hand goes along it)
        if (!lain) { turn = HOU_under(h, d); if (ED.net !== 'client') { d.at = 'under'; d.under = turn; d.at2 = 0; } } lain += dt; h.facing = E.lerpAng(turn.g0, turn.g, E.ease.inOut(Math.min(1, lain / HOU.round))); if (lain < HOU.round + dt) { A0.update(dt); this.rig = A0.rigState(); return true; }
        P0 = new E.Action('pet', { body: h, other: d, rig: d.rig, map: ED.L.map, time: 1.1, speed: 1.2 }); if (P0.far || P0.done) return false; for (let i = 0; i < 99 && P0.beat !== 'stroke' && !P0.done; i++) P0.update(1 / 60); HOU_tells('hearts', d.x, d.y, 4);   // (he is down already: from there, not from his feet again)
      }
      over = !P0.update(dt); this.rig = P0.rigState(); if (over && d.alive) { d.at = 'plays'; d.at2 = 0; HOU_tells('bark', d.x, d.y, 3); } return !over;
    } });
}
/** (rank: whoever looks its way means it, whatever else is within his reach, a chain to swing on or a brand; else, from so far off, it is offered where nothing at hand wants the button. fight: people swing on when nobody is left: a press breaks that off, as it does by a banner) */
const HOU_strayUse = t => ({ thing: t, r: HOU.call, get rank() { const h = nearestHero(t.x, t.y); return h && Math.abs(E.angDiff(h.aim, angTo(h, t))) < .6 ? 2 : -4; }, fight: true, can: h => !inFight(h) && t.st === 1 && t.freeT > .7 && !HOU_of(h) && !(h.act && h.act.arrives), text: () => TX('hound.use.call'), verb: () => TX('hound.verb.call'), press: h => { HOU_coax(h, t, t.use); return true; } });
/** who can have it at bay: they claw, and are no more than that */
const HOU_DEAD = ['husk', 'skeleton'];
/** does a ward's light (46-mechanics-a.js: a beam, twice as high as a man) stand before what is at (x, y), for whoever looks from the side (c, s)? Iso's eye is to the south-east, the others' to the south */
const HOU_veiled = (wards, x, y, c, s) => wards.some(w => { const dx = w.x - x, dy = w.y - y, on = dx * c + dy * s; return on > -6 && on < 74 && Math.abs(dy * c - dx * s) < 21; });
/** where the stray is met: open floor by the way, seen from it, some six seconds in (36 cells: then the depth's title and its new rule have been read and are gone) and before the last of the way, no ward's light before it; and calm: nobody about but those who have it at bay. So best of all is a pack of the dead that
 *  lies in such a place anyway: they have it at bay, and the depth has nobody more than it was dealt (pack); where there is none, three come with it. Not the pack at the first circle on his way, though: it is there that the Warded Halls show him what a circle is for. Every cell
 *  is weighed by what costs little, and the likeliest looked at closely. { x, y, pack }, or null */
function HOU_place(L0, W) {
  const { floor, hypot } = Math, m = L0.map, wards = L0.things.filter(t => t.kind === 'ward'), packs = new Map(), list = [];
  for (const q of ED.foes) if (q.pack) { if (!packs.has(q.pack)) packs.set(q.pack, []); packs.get(q.pack).push(q); }
  const first = wards.filter(w => W.off(w.x, w.y) >= 0 && W.off(w.x, w.y) < 11).sort((a, b) => W.at(a.x, a.y) - W.at(b.x, b.y))[0];
  const dead = [...packs.values()].filter(q => q.length > 2 && q.every(u => HOU_DEAD.includes(u.kind) && !u.elite && !u.act) && !(first && q.some(u => HND_within(first.x - u.x, first.y - u.y, 72)))).sort((a, b) => a.length - b.length);
  // All the places in a square of five cells share a short list of possible neighbours. Fill it in
  // the depth's order so that two almost equal sums still compare as they did over the whole crowd.
  const side = 5 * T16, cols = Math.ceil(L0.w / 5), rows = Math.ceil(L0.h / 5), squares = Array.from({ length: cols * rows }, () => []);
  for (const u of ED.foes) {
    const foe = { u, x: u.x, y: u.y, on: W.at(u.x, u.y) }, left = Math.max(0, floor((u.x - 165) / side)), right = Math.min(cols - 1, floor((u.x + 165) / side)), end = Math.min(rows - 1, floor((u.y + 165) / side));
    for (let j = Math.max(0, floor((u.y - 165) / side)); j <= end; j++) for (let i = left; i <= right; i++) squares[j * cols + i].push(foe);
  }
  // A place needs 18 of the 25 cells around it. Neighbouring places share 20 of those cells.
  // Count the open floor in the rectangle from the corner to each cell once for the whole search.
  const stride = L0.w + 1, open = new Uint32Array(stride * (L0.h + 1));
  for (let y = 0; y < L0.h; y++) {
    let row = 0;
    for (let x = 0; x < L0.w; x++) {
      if (m.walkable(x, y) && !BOT_BAD_FLOOR[m.floorTags[y * L0.w + x]]) row++;
      const i = (y + 1) * stride + x + 1; open[i] = open[i - stride] + row;
    }
  }
  // Another foe is all in the picture at 95, out of it at 165. Measure the band and its two edges.
  const near = (u, x, y) => { const dx = u.x - x, dy = u.y - y, d = dx * dx + dy * dy; return d > 165 * 165 + 1 ? 0 : d < 95 * 95 - 1 ? 1 : clamp((165 - hypot(dx, dy)) / 70, 0, 1); };
  for (let cy = 3; cy < L0.h - 3; cy++) for (let cx = 3; cx < L0.w - 3; cx++) {
    if (!m.walkable(cx, cy) || m.floorTags[cy * L0.w + cx]) continue;
    const i = (cy - 2) * stride + cx - 2, j = i + 5 * stride;
    const room = open[j + 5] - open[j] - open[i + 5] + open[i]; if (room < 18) continue;
    const x = (cx + .5) * T16, y = (cy + .5) * T16, off = W.off(x, y);
    if (off < 0 || off > 40) continue;
    const at = W.at(x, y), al = W.along(x, y);
    if (al > .85 || at < 14 || HND_within(L0.start.x - x, L0.start.y - y, 130) || wards.some(w => HND_within(w.x - x, w.y - y, 54)) || TRS_titled(L0, x, y)) continue;
    const pack = dead.find(q => q.every(u => HND_within(u.x - x, u.y - y, 84))) || null, k = clamp(.15 + (at - 14) / 26, 0, 1) * (al < .55 ? 1 : 1 - (al - .55) * 1.8) * (off < 14 ? 1 : off < 30 ? .7 : .4) * (W.lane(x, y) ? .6 : 1) * (room < 22 ? .85 : 1) * (HOU_veiled(wards, x + 4, y + 11, Math.SQRT1_2, Math.SQRT1_2) ? .15 : 1) * (HOU_veiled(wards, x + 4, y + 11, 0, 1) ? .6 : 1);
    const foes = squares[floor(cy / 5) * cols + floor(cx / 5)];
    let crowd = 0; for (const f of foes) { const w = near(f, x, y); if (w > 0 && !(pack && pack.includes(f.u))) crowd += w * (f.on < at - 6 ? .6 : 1.3); }
    list.push({ x, y, k, at, pack, foes, crowd, most: k * (pack ? 1.2 : 1) / (1 + crowd * .24) });   // (most: were they all behind walls)
  }
  const hung = (L0.HND ? L0.HND.uses : []).map(u => u.thing).filter(o => o && o.solid === false && !o.dead);   // (a chain to swing on: in nobody's way, and it would hang into the sword)
  let best = null, bs = 0;
  places: for (const q of list.sort((a, b) => b.most - a.most)) {
    if (q.most <= bs) break;
    const { x, y } = q;
    if (!TRS_free(L0, x, y, 9) || hung.some(o => HND_within(o.x - x, o.y - y, 28))) continue;
    const pack = q.pack && q.pack.every(u => m.los(u.x, u.y, x, y)) ? q.pack : null;
    const worth = q.k * (pack ? 1.2 - Math.max(0, pack.length - 5) * .12 : 1), bears = bs > 0 ? (worth / bs - 1) / .6 : 1e9;
    // Even the foes behind walls count for two fifths. Add the other three for each one in sight.
    // As soon as that alone would lose, skip the remaining rays. Leave close calls to the exact sum.
    let crowd = 0, least = q.crowd * .4;
    for (const f of q.foes) {
      const w = near(f, x, y); if (!w || (pack && pack.includes(f.u))) continue;
      const ahead = f.on < q.at - 6 ? .6 : 1.3, seen = m.los(x + 4, y + 11, f.x, f.y);
      if (seen && (least += w * .6 * ahead) > bears + 1e-6) continue places;
      crowd += w * (seen ? 1 : .4) * ahead;
    }
    let s = worth / (1 + crowd * .6); if (s <= bs) continue; s *= TRS_shows(L0, x, y, W.seen); if (s > bs) { bs = s; best = { x, y, pack }; }
  }
  return best;
}
/** the stray, its master's grave and those who have it at bay, at (x, y): the pack that lies there, or three who come with it */
function HOU_scene(L0, R, x, y, pack = null) {
  const K = HOU_which(R, L0.theme && L0.theme.id), t = addThing(L0, HOU_stray(x + 4, y + 11, R() * TAU, K, x, y)), S = L0.HOU = { stray: t }; addUse(L0, HOU_strayUse(t));
  addThing(L0, { kind: 'HOU_grave' /* not words */, x, y, r: 6, top: 13, solid: false, hittable: false, keep: true, K, draw(r) { HOU_grave(this, r); }, looks: { facing: .5 + Math.PI / 2, scale: .62, mats: { a: '#4a4038 noise' /* not words */ } } });
  if (!pack) { pack = []; const kinds = HOU_DEAD.filter(id => REG.archetypes[id]), id = ++spawnPack.n; for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + R.range(-.2, .2), px0 = t.x + Math.cos(a) * 27, py0 = t.y + Math.sin(a) * 27, ok = L0.map.walkable(Math.floor(px0 / T16), Math.floor(py0 / T16)), m = spawnMonster(R.pick(kinds), ok ? px0 : t.x, ok ? py0 : t.y, { instant: true, rng: R }); if (!m) continue; m.pack = id; m.homeX = m.x; m.homeY = m.y; m.facing = a + Math.PI; pack.push(m); } }
  // The five nearest go round it, as far from one another as they can be; any more stand behind them. A client
  // builds the same pack with stand-in acts from the first frame. Only the host may rouse the dog (98-net.js netActPut).
  const by = pack.slice().sort((a, b) => HOU_far(a, t) - HOU_far(b, t)), ring = (list, R0) => {
    const q = list.map(m => [Math.atan2(m.y - t.y, m.x - t.x), m]).sort((a, b) => a[0] - b[0]);
    q.forEach(([, m], i) => { t.foes.push(m); foeAct(m, ED.net === 'client' ? { name: 'baits', net: true } : { name: 'baits', dog: t, w: q[0][0] + i * TAU / q.length, R: R0, there: HOU_far(m, t) < 34, way: i & 1 ? 1 : -1, next: .4 + i * .9 }); });
  };
  ring(by.slice(0, 5), 27); if (by.length > 5) ring(by.slice(5), 47);
  return S;
}
/** its master's: a heap of stones, his sword in it with his helm on the hilt, a rag of his cloak; and somebody has left two candles, so that the dog and whoever has it at bay are seen from afar in the dark, black against their light */
function HOU_grave(t, r) {
  if (!r.visible(t.x, t.y, 0, 90, 90, 30)) return; const f = 1 + .05 * Math.sin(game.time * 7.3) + .04 * Math.sin(game.time * 12.1); r.decal(() => { r.groundDisc(t.x, t.y, 11, '#1c141c', .35); }); r.shape('emberdeep:grave', t.x, t.y, 0, t.looks); r.prop('candle', t.x - 12, t.y + 1, 0, { size: .8 }); r.prop('candle', t.x + 9, t.y - 9, 0, { size: .65 }); L.add(t.x - 6, t.y + 2, 10, 74 * f, .62, { color: '#ffb45a' });
  r.queue(t.x, t.y - 5, 0, g => { const s = r.view.scale || 1.5, [x, y] = r.w(t.x, t.y - 5, 2), up = z => { const [a, b] = r.w(t.x, t.y - 5, z); return [a, b]; }, [hx, hy] = up(15), [cx, cy] = up(11.5), w = Math.max(1, Math.round(1.4 * s)); px.line(g, x, y, hx, hy, '#2a2830', w + 2); px.line(g, x, y, hx, hy, '#aab2c0', w); px.line(g, cx - 3.4 * s, cy, cx + 3.4 * s, cy, '#2a2830', w + 2); px.line(g, cx - 3.2 * s, cy, cx + 3.2 * s, cy, '#b08a4a', w); px.disc(g, hx, hy - .6 * s, 3.3 * s, '#1c1a22'); px.disc(g, hx, hy - .6 * s, 2.7 * s, '#7c8698'); px.disc(g, hx - .7 * s, hy - 1.3 * s, 1.5 * s, '#a8b2c4'); px.rect(g, hx - 1.9 * s, hy - .1 * s, 3.8 * s, Math.max(1, .8 * s), '#1a1620');
    const sw = Math.sin(game.time * 1.6) * .8 * s; px.poly(g, [[cx + 1.2 * s, cy + .6 * s], [cx + 4.4 * s, cy + 1.4 * s], [cx + 4.9 * s + sw, cy + 8 * s], [cx + 2.2 * s + sw * .6, cy + 7 * s]], '#7a2430'); px.poly(g, [[cx + 1.2 * s, cy + .6 * s], [cx + 2.8 * s, cy + 1 * s], [cx + 3.2 * s + sw * .7, cy + 7.4 * s], [cx + 2.2 * s + sw * .6, cy + 7 * s]], '#a03644'); });
}
def('placers', 'hound', { dressed: true, place(L0, R) {
  const depth = L0.depth || 1; if (!L0.exit || depth < 2 || (L0.rec && L0.rec.boss) || (!ED.net && ED.heroes.some(HOU_of)) || (depth > 3 && !R.chance(TUNE.houndOdds))) return; const at = HOU_place(L0, TRS_way(L0)); if (at) HOU_scene(L0, R, at.x, at.y, at.pack);
}, start(L0, back) {
  const t = L0.HOU && L0.HOU.stray; if (!t || t.st > 2 || ED.net === 'client') return; if (ED.heroes.some(HOU_of)) { t.st = 3; t.dead = true; if (t.use) t.use.dead = true; return; }
  if (!back && !ED.net) { const h = ED.heroes[0]; t.K = h.HOU_met || (h.HOU_met = HOU_which(Math.random, L0.theme && L0.theme.id)); t.rig = HOU_body(t.K); t.rig.update(0, { x: t.x, y: t.y, z: 0, facing: t.facing }); }   // (the level is the same for everybody, the dog his own: its name and its coat are not the level's; and passed by, it is the same one he meets again)
} });

/* ---------- Codex and Dan, who have no knees and no palms ----------
 * The Wanderer's body is the engine's (E.GESTURES.coax, E.ACTIONS.pet: section 32), and its words come from its action (act, actN: which of its beats, and how far through it). Codex sinks to the floor, opens like an offered
 * palm and strokes with its free hand; Dan lies down before it as one dog does before another, and rubs its jaw along its back */
/** how far down he is, 0 to 1, by the beat of the action he is in (first: which of them takes him down) */
const HOU_low = (s, first) => { const b = (s.actN || 0) % 1e6, i = Math.floor(b) - first, u = b - Math.floor(b); return i < 0 ? 0 : i === 0 ? E.ease.inOut(u) : i === 1 ? 1 : 1 - E.ease.inOut(u); };
def('moves', 'coax', { when: s => s.act === 'coax' && HOU_low(s, 0), state: { act: 'coax', actN: 1.5 }, secs: .5, much: x => x, rate: [14, 10], rank: 2, instead: ['hold'], like: { pose: 'crouch' },
  codex: (x, t, s, rig) => { const n = Math.sin(rig.t * 2.6); return { z: 10.5 + .4 * n, tilt: [.5, 0], shut: -.25, wide: .4, L: [15, 2, 7 + .4 * n], R: [-4, 9, 13], palm: [.5, 0, .9], gripL: 0, gripR: 1, quill: [-.7, .5, .5], nod: .5, mask: [2.5, 0, -2.5], cock: .12 * n, halo: [.5, .3, 0], leaves: [2, .6, 0] }; },
  dan: (x, t, s, rig) => ({ z: 5.8, at: [-4, 0], tilt: [1.2, 0], L: [10, 5, 2.6, 2, 112], R: [9, 4, 2.8, 2, 120], feet: [2, 7, 0], nod: -.22, look: .3 * Math.sin(rig.t * 2.2), jaw: .22, heave: .3, tail: [4, 5 * Math.sin(rig.t * 13), 1] }) });
def('moves', 'pet', { when: s => s.act === 'pet' && HOU_low(s, 1), state: { act: 'pet', actN: 2.4, toolF: 11, toolR: 1, toolZ: 13 }, secs: .5, much: x => x, rate: [16, 10], rank: 2, instead: ['hold'], like: { pose: 'crouch' },
  codex: (x, t, s) => { const f = s.toolF || 11, r = s.toolR || 0, z = s.toolZ || 13; return { z: 12, at: [-1, 0], tilt: [.42, 0], shut: 0, wide: .25, L: [f, -r, z], R: [-4, 9, 14], palm: [.4, 0, -1], gripL: 0, gripR: 1, quill: [-.7, .5, .5], nod: .55, look: clamp(r / 9, -.6, .6), mask: [2, 0, -2], halo: [.5, .3, 0], leaves: [1.5, .5, 0] }; },
  dan: (x, t, s, rig) => { const f = s.toolF || 11, r = s.toolR || 0; return { z: 8.4, at: [f * .3 - 5, clamp(r * .5, -3, 3)], tilt: [1.02, 0], L: [2, 9, 6, -30, 60], R: [2, 9, 6, -30, 60], feet: [1, 6.5, 0], nod: .1, look: clamp(r / 7, -.9, .9), jaw: .08, tail: [3, 4.5 * Math.sin(rig.t * 13), 1] }; } });

/* ---------- for another player's screen ---------- */
netFile({ makers: { HOU_tells: [() => HOU_tells, f => { HOU_tells = f; }] },
  allies: { hound: { born: a => ({ x: netR1(a.x), y: netR1(a.y), f: netR2(a.facing), n: a.K.n, c: a.K.c }), make(d, h) { h.hound = { n: netNum(d.n, 1), c: netNum(d.c) }; const a = HOU_ally(h, { x: netNum(d.x), y: netNum(d.y), facing: netNum(d.f) }); BUS.emit('hound', { h, d: a }); return a; },
    read: a => [netR1(a.z || 0), HOU_IS.indexOf(a.mood), netR2(a.u), a.lx === undefined ? null : netR1(a.lx), a.ly === undefined ? null : netR1(a.ly)], put(a, v) { a.z = netNum(v[0]); HOU_mood(a, HOU_IS[v[1] | 0] || 'heel', netNum(v[2]), typeof v[3] === 'number' ? { x: v[3], y: netNum(v[4]) } : null); } } },
  things: { HOU_grave: { still: true }, HOU_stray: { lerp: true, read: t => [netR1(t.x), netR1(t.y), netR1(t.z || 0), netR2(t.facing), t.st, HOU_IS.indexOf(t.mood), netR2(t.u), t.lx === undefined ? null : netR1(t.lx), t.ly === undefined ? null : netR1(t.ly)],
    put(t, r, dt, rate) { t.x = r[0]; t.y = r[1]; t.vx = rate(0); t.vy = rate(1); t.z = netNum(r[2]); t.facing = E.lerpAng(t.facing, netNum(r[3]), .35); if (r[4] === 1 && t.st !== 1) t.freeT = 9; t.st = r[4] | 0; HOU_mood(t, HOU_IS[r[5] | 0] || 'heel', netNum(r[6]), typeof r[7] === 'number' ? { x: r[7], y: netNum(r[8]) } : null); }, step(t, dt) { t.t += dt; HOU_sighted(t); HOU_pose(t, dt); }, gone(t) { t.st = 3; t.dead = true; } } } });
/** what a show's autopilot does with it: a stray that waits is called */
def('shows', 'hound', { step(h, I, B) { const t = ED.L && ED.L.HOU && ED.L.HOU.stray; if (!t || t.st !== 1 || HOU_of(h) || inFight(h)) return false; if (HOU_far(h, t) > HOU.call - 6) return false; if (useOf(h) === t.use && !h.act) { I.press('interact'); return true; } return false; } });
window.__edHound = { HOU, hearth: HOU_HEARTH, IS: HOU_IS, of: HOU_of, by: HOU_by, ally: HOU_ally, scene: HOU_scene, stray: HOU_stray, place: HOU_place, won: HOU_won, coax: HOU_coax, pets: HOU_pets, struck: HOU_struck, swept: HOU_swept, flung: HOU_flung, grips: HOU_grips, picks: HOU_picks, smells: HOU_smells, clear: HOU_clear, may: HOU_may, name: HOU_name, catches: HOU_catches, vault: HOU_vault };
