/* =============================================================================
 * A BOSS BROUGHT DOWN: it is spent, he climbs it, rides it, stabs it over on its whole length, stands on it, and gives it a last blow that is its own (docs/HANDOFF-HANDS.md, B1; DESIGN.md, Hands: a boss brought down). At the end, 8, the
 * crawler that clings to his back. The ride itself is 34a-holds.js' (its header is the manual); what each boss of ours does in all of this is its row, 35b-giants.js.
 *
 * 1. WHEN. A boss has a balance beside its life: m.BRD_b, 1 down to 0, the thin green line under its life bar. Every blow wears it by its share of the boss's life (BRD_K.life), a heavy one, a blast, a body thrown at it and a vent by much more; let be for
 *    BRD_K.rest seconds it finds its feet again. It is SPENT (the act 'spent', TUNE.bossSpent seconds) as that is gone, as its own rush has run it into a wall (BRD_walled), and, whatever its balance, as its life comes down to its next phase: so there is a moment of
 *    it in the shortest fight, whoever fights it, and a strong hero is not too quick for it. The blow that would go past that point takes it there and no further (BRD_meets), and the phase waits until the moment is over, whatever came of it (bossPhase asks BRD_first).
 *    On its knee it can be struck as ever: nobody has to climb it, and it has cost him nothing. After it nothing brings it to its knee again for a while (BRD_K.steady; passed, if nobody was up). It is not for a plain autopilot, whose fights are
 *    what they were, but for a show's; not in versus or a race's round, nor in a clip or a moment that does not ask for it (hands: ['giants']); with no place in it for a level: the Proving Grounds have it too.
 * 2. UP ON IT it is a ride like the Brute's (the row's mount, in def('mounts') by the boss's id as it is made), and TUNE.bossStabs wounds bring it down: a stab is one, and so is a wall it is run into (walled(m, p) says how many) and a vent that goes off under it.
 *    Off it by his own leap costs him nothing; what throwing him is worth to it is the row's (threw). One boss, one rider: its lashes go through its own as the Brute's do.
 * 3. DOWN (BRD_topples, the act 'toppled'): it reels, goes over, the longest way there is room for (BRD_way), and comes down on whoever lies there (TUNE.bossCrush), and that costs it a share of its own life (TUNE.bossFall); Exposed, for TUNE.bossDown seconds it lies, he on top of it (BRD_atop): his attack, pressed or held, goes down
 *    into it (TUNE.bossHew); a roll, the use button (not a press that is one of a run) or any other skill takes him off it, and so does it, as it gets up. The first time something comes off it for good (part), with gold in it, and what it did with that it does no more: a pattern is gone from
 *    its list (BRD_can), but never so many that a phase has fewer than two.
 * 4. ITS LAST. What would kill it does not, if a hero is near enough (BRD_stays, asked by killUnit): it goes down on both its knees at 1 life (the act 'last', TUNE.bossLast seconds). For BRD_K.grace no blow reaches it; then any does, and if nobody strikes it, it dies as it
 *    kneels. The use button, or his attack pressed anew (BRD_strikes: a key that is only held down carries him nowhere), is the last blow: a finisher of this boss's own (23-executions.js; 35b-giants.js has them), with the slow motion of a boss's fall, and what was in it goes up out of
 *    it once he is off it. Slain while he is up on it, or on top of it, it is his to give from there, at once. Whoever was giving it gone before it has landed (slain, out of the game, home through a portal), it kneels again. m.BRD.from says whence ('ride', 'atop', null: the floor), and there is a finisher for each.
 *
 * 5. A ROW: def('giants', a boss's id or the body it wears, { ... }), all of it optional but mount:
 *      mount      the row of def('mounts'), what is not the Brute's: { onto, seat(m), pace, turn, first, every, k, heave, swerve, swing, reach, half, crash, brink, rests }. Its open and its stab are filled in
 *      goesOut(m), pants(m, dt, u)   as it is spent, and each step of that: every copy's own show
 *      spent(m, u, a), lastLook(m, u, a)   more words for a person's body on its knee, and at its last (the poses are BRD_spent and BRD_last). A crawler's and a worm's are 35b's
 *      moves(m, a, dt)   a body its acts have to move (the Wyrm's neck: m.hz), in 'spent', 'toppled' and 'last'
 *      mounted(m, h, p), rides(m, p, dt), wounded(m, n, p), threw(m, h)   as he is up; each step he is; the n-th wound of this ride; as it has thrown him. p: the ride's pair (m.act.pair). mounted and threw are the host's alone, the other two run on his own copy as well
 *      walled(m, p)   how many wounds a wall is (1)
 *      part       { off(m, h): what is seen of it, gold: how much, x: what m.BRD_x is from then on (1), pattern(m): the patterns it might lose, the first that can be spared }
 *      bare(m)    each step once m.BRD_x is not 0, on every copy: what is gone of it is gone from its figure
 *      end        true: it has a last blow; falls(m, x): what becomes of its body as he leaves it
 *      long(m), under(m, a), top(m), crown(m)   for a body that is no person's: how long it lies; on whom ([[x, y, r], ...]); where he stands on it ([x, y, z]); and where the blade goes in
 *      low, peak(m)   how much of its height it has on its knees (.56), and, for such a body, how high its top is just now: what hangs over it goes by that
 *      burrows    true: it may be spent under the floor, and comes up for it
 * 6. ON THE BOSS: m.BRD_b its balance, BRD_n the wounds of this ride, BRD_x what is off it, BRD_h how much of its fire has come back (each in its record: 98-net.js NET_GIANT); BRD_f the same, eased, each copy's own (BRD_fire). m.BRD is the host's: had (the phase it has been
 *    spent for), edge (on which step a blow took it to that point), still (until when nothing brings it down), up, broke, lost, last, due, from, own (its own end has it).
 * 7. A SHARED WORLD: the ride is the rider's, and so is when it goes over ('BRD_topples'), what he strikes there ('BRD_hews'), when he hops off ('BRD_hops') and its last blow (an execution, told as any); the wear of its balance, being spent, its lashes, its last and what comes
 *    off it are the host's.
 * 8. A CRAWLER ON HIS BACK (BRD_clings, the act 'clings'). A pounce in so many (TUNE.clingOdds) is for his back: its lane is pink, a hold's colour, and he may be held by HLD_may alone. It bites twice a second, and he has his legs and his blade; a roll crushes it, and gives him that dodge back; the
 *    stick thrown from side to side has it off, so does a friend's blow, and after TUNE.clingTime it lets go. A sign over him says the roll's key. The autopilot rolls.
 *
 * Off with ?moves=off, with TUNE.bossSpent at 0 (the last alone: TUNE.bossLast; the crawler: TUNE.clingOdds). Tests: tools/hands/boss-ride.mjs, boss-ends.mjs, boss-wire.mjs, cling.mjs; pictures: node tools/move-film.mjs bosses; window.__edGiants. Private names start with BRD_.
 * ============================================================================= */
REG.giants = {};   // (this part's registry: def('giants', ...))
/** what of a boss's balance a blow costs it: life: for all of its life in plain blows; heavy: one of a weight that would floor a man; blast, body (somebody thrown at it), magma (a vent under it), by what the hit says of itself; back, rest: how much of it comes back a second, once nobody has struck it for so long; steady: how long after somebody has been up on it nothing brings it to its knee again (passed: where nobody was); near: how near a hero must be
 *  who is to have its end; reach: from how near he has it; grace: how long, at its last, no blow but that one reaches it */
const BRD_K = { life: 1.5, heavy: .07, blast: .13, body: .2, magma: .36, back: .05, rest: 3, steady: 9, passed: 3, near: 190, reach: 62, grace: 1.2 };
/** how a boss's fall goes, in seconds: it reels, it goes over, and at the end of the time it lies (TUNE.bossDown) it gets up */
const BRD_T = { reels: .42, falls: .95, rises: .95 };

/* ---------- whether, and what it knows of itself ---------- */
/** the row of boss m: by its own id, or by the body it wears; null: it has none, and is as it was */
const BRD_row = m => (m && m.boss && (REG.giants[m.bossDef && m.bossDef.id] || REG.giants[m.kind])) || null;
/** is any of this on here: not with the moves off, in versus, in a race's round, nor in a clip or a moment that does not ask for it by name (hands: ['giants']); and only where somebody is who would take it: one whom a hand plays, on any
 *  device, or a show's autopilot. A plain autopilot's fights are what they were */
const BRD_on = () => TUNE.bossSpent > 0 && !PTY.vs && mayPlace('giants') && (PTY.all || ED.heroes).some(h => HND_plays(h) || (!!h.net && !h.bot));
/** a boss has been made (35-bosses-core.js spawnBoss): its balance, whole; its back as something to climb; and a blow asks before it takes the last of a phase from it */
function BRD_made(m) {
  const G = BRD_row(m); if (!G || MOV.off) return; const id = m.bossDef.id, own = m.onBeforeHit; m.BRD_b = 1; m.BRD_n = m.BRD_x = m.BRD_h = 0; m.BRD = { had: 0, still: -9, struck: -9, last: false };
  if (G.mount && !REG.mounts[id]) def('mounts', id, Object.assign({ open: BRD_open, stab: () => TUNE.bossStab, stabbed: BRD_stabbed }, G.mount));
  m.onBeforeHit = function (hit, amt) { return BRD_meets(m, own ? own.call(this, hit, amt) : amt); };
}
const BRD_ACTS = { spent: true, ridden: true, toppled: true, last: true, finished: true };
/** has its moment begun, and is not over: on its knee, ridden, down, at its last. Its next phase waits for that */
const BRD_busy = m => !!m.act && !!BRD_ACTS[m.act.name];
/** the life at which boss m's next phase comes, where it is to be spent first; else null */
const BRD_next = m => { const P0 = m.bossDef.phases, q = P0 && P0[m.phase + 1], B = m.BRD; return !q || !B || B.had > m.phase || BRD_busy(m) || ED.t < B.still || !BRD_on() ? null : Math.floor(q.at * m.maxHp); };
/** A blow that would go past its next phase takes it there and no further. Awake, blows together count as one at that edge: the next cannot take it to its last before bossPhase gets a turn.
 * PTY.step counts steps across levels. No wait while it wakes, nor once it is spent (BRD_next then says null). Even the lightest blow takes 1 (dealDamage). */
function BRD_meets(m, amt) {
  const at = BRD_next(m); if (at === null || !(amt > 0)) return amt;
  if (m.hp <= at) return m.BRD.edge === PTY.step ? 0 : amt;
  if (m.hp - Math.max(1, amt) > at) return amt;
  if (!m.dormant && !(m.introT > 0)) m.BRD.edge = PTY.step;
  return Math.max(1, m.hp - at);
}
/** its life is down to its next phase: is it to be spent first? True: the phase waits (35-bosses-core.js bossPhase asks, each step) */
function BRD_first(m) {
  const B = m.BRD; if (!B) return false; if ((BRD_busy(m) || (m.act && m.act.name === 'hugs')) && BRD_on()) return true;   // (nor does it let go of whom it has in its jaws for that)
  if (BRD_next(m) === null) return false; if (m.untargetable && !BRD_row(m).burrows) return true; B.had = m.phase + 1; return BRD_spends(m);   // (blinked away as a burn takes it there: as it is back)
}
/** has it only just been down: whatever phases it has gone past by now come as one (bossPhase) */
const BRD_leaps = m => !!m.BRD && ED.t < m.BRD.still;

/* ---------- its balance ---------- */
/** its balance is worn by so much; none left: it is spent */
function BRD_wears(m, k) { const B = m.BRD; if (ED.net === 'client' || !B || !BRD_row(m) || BRD_busy(m) || !m.alive || m.dormant || m.introT > 0 || ED.t < B.still || !BRD_on()) return false; B.struck = ED.t; m.BRD_b = Math.max(0, m.BRD_b - k * TUNE.bossBalance); return m.BRD_b <= 0 && BRD_spends(m); }
BUS.on('hit', ({ tgt: m, hit, dmg }) => {
  if (!m || !m.boss || !m.BRD || m.hp <= 0) return; const T = hit.tags || [], K = BRD_K, p = m.act && m.act.name === 'ridden' && m.act.pair; if (T.includes('dot')) return; if (T.includes('magma') && T.includes('aoe')) return; if (p && T.includes('magma')) { p.fist = null; p.next = Math.max(p.next, .8); p.E0.grip = Math.min(1, p.E0.grip + p.S.notch); BRD_wounds(p, 1); return; }   // (a vent goes off under it, which strikes it twice, and is one: it is busy with that for a moment, and he has his hold again)
  BRD_wears(m, K.life * dmg / m.maxHp + (T.includes('magma') ? K.magma : T.includes('body') ? K.body : T.includes('blast') ? K.blast : 0) + ((hit.kb || 0) >= TUNE.floorKb && TUNE.floorKb > 0 ? K.heavy : 0));
}, 'global');
/** it has run into a wall by itself (a charge, a rush): that is all of it. False: it is not to be had, and stands dazed as ever */
const BRD_walled = m => { const B = m.BRD; return !!B && !(ED.t < B.still) && BRD_on() && BRD_spends(m); };
/** boss m is spent: whatever it was about is over, and it goes down on a knee, open to be climbed, for TUNE.bossSpent seconds */
function BRD_spends(m) {
  const G = BRD_row(m); if (!G || !m.alive || m.dormant || (m.untargetable && !G.burrows) || BRD_busy(m)) return false; if (m.act) endFoeAct(m, 'spent'); if (!foeAct(m, { name: 'spent', dur: TUNE.bossSpent })) return false;
  MOV.applied = true; m.BRD_b = 0; m.BRD_n = 0; m.BRD_h = 0; slowMo(.35, .45, 'spent' /* not words */); handsEvent('guardBroken', { m, by: heroOf(m.hitBy) || undefined }); return true;
}
/** its moment is over, whatever came of it: it stands as firm as ever, and for a while nothing shakes it */
function BRD_over(m) { const B = m.BRD; if (!B) return; B.still = ED.t + (B.up ? BRD_K.steady : BRD_K.passed); B.up = null; m.BRD_b = 1; m.BRD_h = 0; m.patT = Math.max(.3, Math.min(m.patT || 0, .6)); }
/** the place is left, and the world's clock begins anew in the next (ED.t): a boss that is kept for him behind a portal goes on from what was left to it. (As those moments were, it stood firm for minutes after a walk to town: no knee, and no end of a phase that a blow stopped at) */
BUS.on('levelEnd', () => { for (const m of ED.foes) if (m.BRD) { m.BRD.still -= ED.t; m.BRD.struck -= ED.t; } }, 'global');
/** a boss whose body its act has to move (the Wyrm's neck): its row's moves(m, a, dt), each step */
function BRD_moves(dt, m, a) { const G = BRD_row(m); if (G && G.moves) G.moves(m, a, dt); }
/** how much of its height it has in one of these acts (foeStands, 30-foe-falls.js): on its knees, at its last, and as it lies. And, of a body that is no person's, how high the top of it is just now (foeCrown, 30-monsters-core.js: the signs hang there) */
function BRD_stoops(m, a) { const G = BRD_row(m), low = G && G.low !== undefined ? G.low : .56; if (a.name !== 'toppled') return a.name === 'spent' ? lerp(low, 1, clamp((a.u - .88) / .12, 0, 1)) : low; const [, g, , up] = BRD_parts(a.u); return lerp(1, m.rig ? .32 : low, up > 0 ? 1 - up : g); }
const BRD_peak = m => { const G = BRD_row(m); return G && G.peak ? G.peak(m) : 0; };
/** may he climb it now (its row in def('mounts')) */
const BRD_open = m => !!m.act && m.act.name === 'spent' && m.act.u < .9;
def('foeActs', 'spent', { rank: 3, noMind: true, stands: BRD_stoops, update: BRD_moves,
  show(dt, m, a) {
    const G = BRD_row(m), S = (m.rig && m.rig.o.size) || m.scale || 1; if (!a.told) { a.told = true; sfxAt('hnd_kneel', m, { pitch: .55, far: 2 }); sfxAt('hnd_pillar_land', m, { vol: .4, pitch: 1.2 }); shake(5); P.dust(m.x, m.y, 0, 18, { speed: 70, size: 1.8 }); P.ring(m.x, m.y, 6, 40 + 6 * S, '#fff2c4', .4); if (G && G.goesOut) G.goesOut(m); }
    if (G && G.pants) G.pants(m, dt, a.u);
  },
  end(why, m) { if (why === 'done') BRD_over(m); },
  wear: { rig: (m, u, a) => { const G = BRD_row(m); return u < .88 ? Object.assign({ BRD_spent: 1, expr: 'wince' }, G && G.spent && G.spent(m, u, a)) : { expr: 'angry' }; }, crawler: (m, u) => (u > .9 ? { crouch: .6, fang: 1 } : { splay: 1, crouch: .5 + .25 * Math.sin(game.time * 5), hurt: 1, fang: .3 + .3 * Math.sin(game.time * 5) }), worm: (m, u) => BRD_wormSays(m, 'spent', u) } });
/** a whole-body picture of this part's own, by the state's word of that name: rows as DWN_person's (58-way-down.js), by the figure's own clock */
const BRD_pose = (name, P0, fade = .12) => { E.ACTIONS[name] = { word: v => (+v > 0 ? {} : null), rank: 'hit' /* not words */, fade, out: .16, loop: true, beats: [['on', 1]], instead: ['hurt', 'stance', 'lean', 'attack'], pose(J, w, rig, A) { DWN_person(J, rig, P0(rig, +A.s[name] || 0, A.s)); } }; };
// spent: down on its left knee, bent over, its head hanging, and all of its weight on what it has in its hands: the blade it has driven into the floor before it, a staff set on it, or, bare-handed, its own fist. It heaves for breath
BRD_pose('BRD_spent' /* not words */, rig => {
  const t = rig.t, b = Math.sin(t * 4.4), W = rig.o.weapon, bare = !W, staff = W === 'staff', P = { h: [-.1, 0, .53 + .012 * b], t: [.98 - .05 * b, .04 * Math.sin(t * 1.1), .1], n: [.62 - .12 * b, .1 * Math.sin(t * 1.7)], r: [.36, .3, 0], l: [-.56, .2, 0], kr: [.7, .35, 1], kl: [.9, .15, -.6], k: [1, .3, .4], b: [.12, .02, -1] };
  return Object.assign(P, bare ? { R: [.78, .06, -.32], L: [.55, -.1, -.1], b: [.6, .3, -.6] } : staff ? { R: [.5, -.4, .42], L: [.52, -.34, .1], b: [.06, 0, 1] } : { R: [.44, -.42, .12], L: [.46, -.36, .04] });
});

/* ---------- up on it: what each stab does, and what brings it down ---------- */
/** a stab has gone in (34a-holds.js HLD_stabs, on every copy that runs the ride) */
const BRD_stabbed = p => BRD_wounds(p, 1);
/** n more of what brings it down: a stab, a wall it has been run into, a vent under it. TUNE.bossStabs of them, and it goes over */
function BRD_wounds(p, n) {
  const { m } = p, G = BRD_row(m); if (!m.BRD || p.over || !p.its || !m.alive || m.BRD.last) return;
  p.wounds = m.BRD_n = Math.min(9, (p.wounds || 0) + n); if (G.wounded) G.wounded(m, p.wounds, p); if (p.wounds >= TUNE.bossStabs && !p.far) BRD_topples(p);   // (far: his own copy says when it goes over)
}
BUS.on('mounted', ({ h, on: m }) => { const G = m && m.boss && BRD_row(m), p = h.act && h.act.pair; if (!G || !p) return; m.BRD.up = h; m.BRD_n = 0; if (ED.net !== 'client' && G.mounted) G.mounted(m, h, p); }, 'global');
BUS.on('crashed', ({ m, into, by }) => { const p = m && m.boss && m.act && m.act.pair; if (into === 'wall' && p && p.kind === 'ride' && p.his && BRD_row(m)) { const G = BRD_row(m); BRD_wounds(p, G.walled ? G.walled(m, p) : 1); } }, 'global');
BUS.on('thrownOff', ({ h, on: m }) => { const G = m && m.boss && BRD_row(m); if (G && G.threw && ED.net !== 'client') G.threw(m, h); }, 'global');
/** the way it is to fall: ahead, or the nearest way to that with room for the length of it */
function BRD_way(m, a) {
  const M = ED.L && ED.L.map, G = BRD_row(m), S = (m.rig && m.rig.o.size) || m.scale || 1, long = G.long ? G.long(m) : 27 * S; if (!M) return a; const free = q => { const c = Math.cos(q), s = Math.sin(q); for (let d = 8; d <= long; d += 8) if (M.solidAt(m.x + c * d, m.y + s * d)) return d; return 99; };
  let best = a, bd = 0; for (const q of [0, .4, -.4, .8, -.8, 1.2, -1.2, 1.7, -1.7, 2.3, -2.3, Math.PI]) { const d = free(a + q); if (d > bd + 12) { bd = d; best = a + q; } if (d > 90) break; } return best;
}
/** it goes down, all of its length, and he rides it to the floor and stands on it. way: which way, as another copy has it */
function BRD_topples(p, way = BRD_way(p.m, p.m.facing)) {
  const { h, m } = p, at = [h.x, h.y, h.z]; if (ED.net === 'client') netDid('BRD_topples' /* not words */, h, way, [p.off || 'on' /* not words */, NET.idOf(m), netR1(m.x), netR1(m.y), netR2(p.way), netR2(way)]); HLD_ends(p, 'felled' /* not words */); h.x = at[0]; h.y = at[1]; h.z = at[2];
  const Q = { kind: 'atop' /* not words */, h, m, his: true, over: null, act: null, its: null, far: p.far }, a = foeAct(m, { name: 'toppled', by: h, pair: Q, way, s: 0, rig: {} }); if (!a) return; Q.its = a; m.BRD_h = 0; BRD_atop(Q, at, p.t - (p.useT || 0)); handsEvent('toppled', { m, by: h });
  BRD_breaks(m, h);
}
/** what comes off it as it goes down, once (or before that, where stabs alone have it off: the Brood Mother's sac): G.part { off(m, h): the picture of it, pattern: what it can no longer do, gold: how much it leaves } */
function BRD_breaks(m, h) {
  const G = BRD_row(m), S = G.part; if (!S || m.BRD.broke || ED.net === 'client') return; m.BRD.broke = true; if (S.off) S.off(m, h); m.BRD_x = S.x || 1; m.BRD.lost = BRD_loses(m, S.pattern ? S.pattern(m) : []);
  if (!m.noLoot && S.gold) for (let i = 0; i < 5; i++) { const a = m.facing + (Math.random() - .5) * 2.4, sp = 40 + Math.random() * 50; dropLoot('gold', m.x + Math.cos(m.facing) * 20, m.y + Math.sin(m.facing) * 20, { n: Math.max(1, Math.round(S.gold * TUNE.bossSpoils * SCALE.gold(ED.depth || 1) * (.8 + .4 * Math.random()))), z: 30, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, vz: 120 + Math.random() * 60 }, h); }
}
/** of the patterns ids, the first that boss m has and can spare: every phase of it keeps two */
const BRD_loses = (m, ids) => { const P0 = m.bossDef.phases.map(q => q.patterns || []), id = ids.find(q => P0.some(l => l.includes(q)) && P0.every(l => l.filter(n => n !== q).length >= 2)); return id ? [id] : []; };
/** can boss m do pattern id still (35-bosses-core.js picks among those) */
const BRD_can = (m, id) => !(m.BRD && m.BRD.lost && m.BRD.lost.includes(id));
/** how far through each part of its fall it is, by the act's own share u (0 to 1): [reeling, going over, lying, getting up] each 0 to 1 */
const BRD_parts = u => { const r = BRD_T.reels / (BRD_T.reels + BRD_T.falls) * .4; return [clamp(u / r, 0, 1), clamp((u - r) / (.4 - r), 0, 1), clamp((u - .4) / .4, 0, 1), clamp((u - .8) / .2, 0, 1)]; };
def('foeActs', 'toppled', { rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, both: true, stands: BRD_stoops, keeps: () => true,
  update(dt, m, a, all) {
    const T0 = BRD_T.reels + BRD_T.falls, T1 = T0 + TUNE.bossDown, T2 = T1 + BRD_T.rises, was = a.s; a.s += all; const s = a.s; a.u = s < T0 ? .4 * s / T0 : s < T1 ? .4 + .4 * (s - T0) / Math.max(.01, TUNE.bossDown) : .8 + .2 * (s - T1) / BRD_T.rises; m.vx = m.vy = 0;
    m.facing = E.approachAng(m.facing, a.way, all * 5); BRD_moves(all, m, a); if (was < T0 && s >= T0) BRD_lands(m, a); if (was < T1 && s >= T1) { const h = a.pair && a.pair.his ? a.pair.h : null; if (h && h.act && h.act.BRD) h.act.BRD.shaken = true; }
    return s < T2;
  },
  end(why, m, a) { const Q = a.pair; if (Q) { Q.its = null; if (Q.his && Q.h.act === Q.act) Q.act.BRD.gone = true; } if (why === 'done') BRD_over(m); },
  show(dt, m, a) {
    const [, g] = BRD_parts(a.u); if (g >= 1 && !a.fell) { a.fell = true; const S = m.rig ? m.rig.o.size || 1 : m.scale || 1, c = m.rig ? Math.cos(m.facing) : 0, s = m.rig ? Math.sin(m.facing) : 0; for (let k = 0; k < 4; k++) P.dust(m.x + c * k * 6 * S, m.y + s * k * 6 * S, 0, 9, { speed: 90, size: 2 }); P.ring(m.x + c * 10 * S, m.y + s * 10 * S, 10, 34 * S, '#fff2c4', .5); sfxAt('hnd_pillar_land', m, { far: 3 }); sfxAt('boom', m, { vol: .6, pitch: .7 }); shake(9); game.freeze(.07); }
  },
  wear: { rig(m, u) { const [r, g, , up] = BRD_parts(u); return up > 0 ? { getUp: Math.max(.001, up), lie: 'face' /* not words */, expr: 'angry' } : g > 0 ? { down: g * g * g * .3 + .7 * Math.pow(g, 2.2), lie: 'face' /* not words */, expr: 'shout' } : { hurt: true, hitFrom: Math.PI, hitK: 1 - r, tottering: .4 + .6 * r, totterDir: 0, expr: 'shout' }; },
    crawler(m, u) { const [r, g, l, up] = BRD_parts(u), t = game.time * 9 + m.ph; return up > 0 ? { flip: 1 - up, kick: up < .4 ? 1 : 0, hurt: 1, fang: 1 } : g > 0 ? { flip: E.ease.inOut(g), kick: g > .2 ? 1 : 0, hurt: 1, fang: .6 + .4 * Math.sin(t) } : { rear: r, hurt: 1, fang: 1 }; }, worm: (m, u) => BRD_wormSays(m, 'toppled', u) } });
/** it comes down, on whoever lies in the length of it */
function BRD_lands(m, a) {
  if (ED.net === 'client') return; const G = BRD_row(m), S = (m.rig && m.rig.o.size) || m.scale || 1, c = Math.cos(m.facing), s = Math.sin(m.facing), h = (a.pair && a.pair.h) || heroOf(m.hitBy), set = new Set([m].concat(m.bstBoxes || [])); if (!h) return;
  const under = G.under ? G.under(m, a) : [0, 1, 2, 3, 4].map(k => [m.x + c * k * 6 * S, m.y + s * k * 6 * S, 7 * S]); for (const [x, y, r] of under) hitCircle('hero', x, y, r, u => (u.boss ? null : Object.assign(heroHit(h, TUNE.bossCrush, { el: 'phys', tags: ['aoe', 'body'] }), { kb: 190, up: 60, ang: Math.atan2(u.y - m.y, u.x - m.x) })), set);
  if (TUNE.bossFall > 0 && m.alive) dealDamage(m, { src: h, amount: m.maxHp * TUNE.bossFall, el: 'phys', kb: 0, crit: false, var: 0, tags: ['body', 'ride' /* not words */] }); if (m.alive) applyStatus(m, 'vuln', 0, h);   // (all of its own weight)
}

/* ---------- on top of it ---------- */
/** the middle of a fallen giant's back as it is posed now, k of the way from its hips to its shoulders: [x, y, z] */
function BRD_back(m, k) { const R = m.rig, J = R && R.J, G = BRD_row(m); if (!J || !J.shC) return G && G.top ? G.top(m) : [m.x, m.y, 8]; const o = R.o, q = E.V3.lerp(J.hipC, J.shC, k), p = R.worldOffset(q, { physical: true }); return [m.x + p[0], m.y + p[1], (m.z || 0) + p[2] + o.torsoW * .5 * (o.size || 1)]; }
const BRD_STAB = .4;   // (how long one of his blows takes, down on it)
/** hero Q.h on boss Q.m, from where he sat (at) down to the floor on its back, and there for as long as it lies: he stabs down into it, held down or pressed; a roll, the use button or another skill takes him off it, and so does it, as it gets up */
function BRD_atop(Q, at, since) {
  const { h, m } = Q, me = { shaken: false, gone: false }; let st = -1, struck = false, off = false, pressed = -since;
  // A topple is part of the ride. Carry the time since the actual press across it.
  // One early tap waits for the landing. A run of taps still keeps him aboard.
  const ready = () => act.t - pressed >= HLD_K.again, leap = () => { off = ready(); pressed = act.t; };
  const act = Q.act = startAction(h, Object.assign({}, HLD_ACT, { name: 'BRD_atop' /* not words */, tall: !!m.rig, pair: Q, holds: m, BRD: me, face: m.facing, z: at[2], rig: { air: true }, t: 0,
    use: () => !off && ready() ? ['{key:interact} ' + TX('holds.prompt.leap'), TX('holds.verb.leap'), leap] : [null, null, leap],
    takes: (hit, amt) => ((hit.tags || []).includes('proj') ? amt * .5 : 0),
    update(dt) {
      this.t += dt; h.inv = Math.max(h.inv, .05); const a = Q.its; if (!a || m.act !== a || me.gone || me.shaken || !ED.foes.includes(m)) { BRD_hops(Q, null); return h.act !== this; }
      const [r, g] = BRD_parts(a.u), G = BRD_row(m), beast = !m.rig, N = beast ? G.mount.seat(m) : (q => [q.x, q.y, q.z])(E.backOf(m, 'neck' /* not words */)), B = BRD_back(m, .8), e = E.ease.inOut(clamp(g * 1.15, 0, 1)), hop = beast ? 24 * Math.sin(Math.PI * e) : 0, z = lerp(N[2] - 9, B[2], e) + hop; h.x = lerp(N[0], B[0], e); h.y = lerp(N[1], B[1], e); this.z = h.z = Math.max(0, z); this.face = h.facing = m.facing; this.over = 40;   // (it goes over on its back under him: he goes over it, and comes down on its belly)
      if (m.build === 'worm') me.eye = g < 1 ? m.hz + hop + BST_R0(m) * MOV_tall(game.view) * (1 - g ** 4) : 0;   // (follow its head before the neck rises. Leave one radius for his crown at the figure's scale, easing it away with the fall of the head: camUp, 90-scenes.js)
      if (g < 1) { this.rig = g > .1 ? { balance: 1, crouch: g > .55, expr: 'shout' } : { seizing: 'neck', seat: 10.3, astride: true, fights: true, gripLeft: .3, wrench: 1, buck: .5 * r, buckDir: 0, expr: 'shout' }; h.slotQ = null; h.dodgeQ = 0; return true; }
      const I = heroInput(h), basic = h.slotQ && BRD_basic(h, h.slotQ.i), down = SLOT_ACTS.some((q, i) => BRD_basic(h, i) && I.down(q)) || (h.bot && !h.bot.manual); if (!this.landed) { this.landed = true; if (h.rig.kick) h.rig.kick(-4); handsEvent('landed', { h, k: .8 }); st = -.12; }
      if (Q.far) h.slotQ = null; else if (off || h.dodgeQ > 0 || (h.dodges <= 0 && I.pressed('dodge'))) { h.dodgeQ = 0; I.consume('dodge'); BRD_hops(Q, MOV_stick(h)); return h.act !== this; }   // (far: another device's player's own copy says what he does there. His roll as off its back, HLD_asks: with none left too, and the press is spent on this: kept, it was a second one, and cost him it)
      else if (h.slotQ && !basic) { const i = h.slotQ.i; h.slotQ = null; BRD_hops(Q, null, true); useSlot(h, i); return h.act !== this; }
      if (st >= 0 || (!Q.far && (basic || down))) { h.slotQ = null; if (st < 0) { st = Math.max(st, 0); struck = false; } }
      if (st < 0) { st = Math.min(0, st + dt) || -1e-9; this.rig = { pair: 'pin' /* not words */, pairU: .19, expr: 'angry' }; if (st > -.001) st = -1e-9; return true; }
      st += dt / (BRD_STAB / Math.max(.6, h.attackSpeed || 1)); this.rig = { pair: 'pin' /* not words */, pairU: st < .5 ? lerp(.19, .5, st * 2) : lerp(.5, .72, (st - .5) * 2), expr: st > .4 ? 'shout' : 'angry' };
      if (st >= .45 && !struck) { struck = Q.struck = true; if (!Q.far) BRD_hews(Q); if (h.act !== this) return true; } if (st >= 1) st = -1e-9; return true;
    },
    end() { if (Q.his) { Q.his = false; if (Q.its) Q.its.by = null; } } }));
  return act;
}
/** is slot i of hero h his basic attack */
const BRD_basic = (h, i) => { const S = REG.skills[h.slots[i]]; return !!S && S.kind === 'basic'; };
/** a blow of his down into it, where he stands on it */
function BRD_hews(Q) {
  const { h, m } = Q, el = (h.look && h.look.el) || 'phys', x = h.x + Math.cos(h.facing) * 4, y = h.y + Math.sin(h.facing) * 4, z = h.z * MOV_tall(game.view) + 2; sfxAt('hnd_blade_in', m, {}); sfx('slash2', { vol: .3 }); P.impact(x, y, z, 5, '#ffe6a0'); P.sparks(x, y, z, 8, null, { color: '#ffd36a' }); if (el !== 'phys') elBurst(x, y, z, el, 5); game.freeze(.03); shake(1.6); if (m.rig) m.rig.kick(2);
  if (ED.net === 'client') netDid('BRD_hews' /* not words */, h, h.aim, [NET.idOf(m)]); dealDamage(m, Object.assign(heroHit(h, TUNE.bossHew, { tags: ['melee', 'ride' /* not words */] }), { kb: 0, ang: h.facing }));
}
/** he is off it: a hop to the floor beside it, the way he pushes, or, it having shaken him off, wherever there is floor. quick: he is on the floor at once (a skill of his has begun) */
function BRD_hops(Q, push, quick = false) {
  const { h, m } = Q; if (ED.net === 'client' && Q.his && m.act && m.act.pair === Q) netDid('BRD_hops' /* not words */, h, h.aim, [NET.idOf(m), push ? netR2(push[0]) : 0, push ? netR2(push[1]) : 0, quick ? 1 : 0]); Q.his = false; if (Q.its) Q.its.by = null; const own = push && Math.hypot(push[0], push[1]) > .3 ? Math.atan2(push[1], push[0]) : null, to = HNB_down(ED.L, h.x, h.y, [1.57, -1.57, 1, -1, 2.2, -2.2, 0, Math.PI].map(a => m.facing + a), 30, h.r + 2, own);
  if (h.act === Q.act) endAction(h); h.inv = Math.max(h.inv, .3); if (quick || !to) { if (to) { h.x = to.x === undefined ? h.x + Math.cos(to.dir) * to.d : to.x; h.y = to.y === undefined ? h.y + Math.sin(to.dir) * to.d : to.y; } h.z = 0; return; }
  const x0 = h.x, y0 = h.y, z0 = h.z, T = .34, x1 = x0 + Math.cos(to.dir) * to.d, y1 = y0 + Math.sin(to.dir) * to.d; sfxAt('hnd_whoosh', h, { vol: .6, pitch: 1.3 });
  startAction(h, { name: 'BRD_hops' /* not words */, collide: false, cancel: false, noDown: true, tall: true, moveK: 0, face: to.dir, z: z0, rig: { air: true }, update(dt) { this.t += dt; const u = Math.min(1, this.t / T); h.x = lerp(x0, x1, u); h.y = lerp(y0, y1, u); this.z = Math.max(0, lerp(z0, 0, u) + 14 * 4 * u * (1 - u) * .8); this.rig = { air: true, vz: u < .5 ? 60 : -60 }; if (u < 1) return true; h.z = 0; P.dust(h.x, h.y, 0, 6, { speed: 40 }); handsEvent('landed', { h, k: .4 }); if (to.roll) MOV_roll(h, to.dir); return h.act !== this; } });
}

/* ---------- its last ---------- */
/** what would be the end of boss m, by whatever: is it to be a hero's own? True: it does not die of this, it goes down on both knees, spent for good, and waits for the last blow of it (10-combat.js killUnit asks). Not where no hero is near to
 *  give it, and once only: after that any blow kills it, and if nobody strikes it, it dies as it kneels */
function BRD_stays(m, hit) {
  const G = BRD_row(m), B = m.BRD, own = !!hit && (hit.tags || []).includes('execute'); if (B && B.due && !own) { m.hp = 1; return true; } if (!G || !G.end || !B || B.last || !(TUNE.bossLast > 0) || m.dormant || !BRD_on() || own) return false;   // (due: he who is up on it is about to give it: no other blow takes that from him)
  const by = q => !!q && q.alive && !q.dead && q.hp > 0 && Math.hypot(q.x - m.x, q.y - m.y) <= BRD_K.near; if (!by(heroOf(hit && hit.src)) && !by(nearestHero(m.x, m.y))) return false; B.last = true;   // (whoever struck it, or a friend of his who stands by it)
  m.hp = 1; MOV.applied = true;
  const Q = m.act && m.act.pair; if (Q && Q.his && !Q.over && Q.kind !== 'hold') { B.due = Q; B.wait = .9; return true; }   // (he is up on it, or stands on it: the last is his to give from there, at once)
  BRD_atLast(m); return true;
}
/** he has pressed slot i (20-hero.js asks, before anything comes of it): his attack, on a boss at its last that he could end by the use button now, is that blow: it was to be the last. A press of its own, made since it went down; never a key that is held
 *  down, nor the touch assist's. True: he is about it */
function BRD_strikes(h, i) { const t = h.exeCur, m = t && t.m.boss && t.m; if (!m || !m.act || m.act.name !== 'last' || m.act.u * TUNE.bossLast < .25 || !BRD_basic(h, i) || (h.bot && !h.bot.manual)) return false; h.slotQ = null; h.exeCur = null; EXE_press(h, t); return true; }
/** it is on its knees, at its last */
function BRD_atLast(m) { if (m.act) endFoeAct(m, 'spent'); m.stunT = 0; m.BRD.from = null; if (foeAct(m, { name: 'last', dur: TUNE.bossLast, noHit: true })) slowMo(.3, .5, 'last' /* not words */); else { m.hp = 0; killUnit(m, { src: m.hitBy, amount: 1, el: 'phys', tags: ['execute'] }); } }
def('foeActs', 'last', { rank: 3, noMind: true, noPush: true, noFlinch: true, stands: BRD_stoops,
  update(dt, m, a) { if (!a.clean) { a.clean = true; m.st = {}; } if (a.t > BRD_K.grace) a.noHit = false; m.vx = m.vy = 0; BRD_moves(dt, m, a); },   // (clean: what burnt it is out. Here, and not as it goes down: a burn's own tick may have brought it to this)
  show(dt, m, a) { const G = BRD_row(m); if (!a.told) { a.told = true; sfxAt('hnd_kneel', m, { pitch: .5, far: 2 }); sfxAt('hnd_guard_break', m, { pitch: .6, far: 2 }); shake(6); P.dust(m.x, m.y, 0, 20, { speed: 80, size: 2 }); P.ring(m.x, m.y, 6, 60, '#ffb04a', .5); if (G && G.goesOut) G.goesOut(m); } if (G && G.pants) G.pants(m, dt, a.u); },
  end(why, m) { if (why === 'done' && m.alive) killUnit(m, { src: heroOf(m.hitBy) || null, amount: 1, el: m.el, tags: [] }); },
  wear: { rig: (m, u, a) => { const G = BRD_row(m); return Object.assign({ BRD_last: 1, expr: 'wince' }, G && G.lastLook && G.lastLook(m, u, a)); }, crawler: () => ({ splay: 1, crouch: 1, hurt: 1, fang: .2 }), worm: (m, u) => BRD_wormSays(m, 'last', u) } });
// at its last: on both its knees, upright no more than it must be, its arms hanging, its head going round as it sways: nothing in it holds it up but habit
BRD_pose('BRD_last' /* not words */, rig => {
  const t = rig.t, c = Math.sin(t * 2.1), n = Math.sin(t * 1.3 + 1), W = rig.o.weapon; return { h: [-.12, .02 * n, .53], t: [.3 + .1 * c, .11 * n, .1 * c], n: [.42 + .22 * c, .2 * n], r: [-.5, .26, 0], l: [-.5, .26, 0], kr: [1, .3, -.5], kl: [1, .3, -.5], k: [1, .3, -.5], R: [.26, .16, -.93], L: [.26, .16, -.93], b: W === 'staff' ? [.8, .3, .1] : [.88, .4, -.3] };
}, .2);
/** a boss's own end, told by a clock: the state's word of that name is the beat's number and how far through it (its pair's say, 35b-giants.js); K: rows of keys [[when, pose, ease], ...], BRD_pose's. As a corpse it stays as the last of them has it */
function BRD_end(name, K, live) { E.ACTIONS[name] = { word: v => (v === undefined || v === null ? null : {}), rank: 'hit' /* not words */, fade: .07, out: .2, loop: true, beats: [['on', 1]], instead: ['hurt', 'stance', 'lean', 'attack'], pose(J, w, rig, A) { const c = +A.s[name] || 0, P0 = DWN_key(K, c); if (live) live(P0, c, rig); DWN_person(J, rig, P0); } }; }
/** the pair of his with boss m from which he gives it its last blow: up on it ('ride'), or as it lies under him ('atop'); null: he stands before it */
const BRD_pairOf = (h, m) => { const Q = m.act && m.act.pair; return Q && Q.his && !Q.over && Q.h === h && Q.kind !== 'hold' ? Q : null; };
/** he begins the last blow of boss m (23-executions.js exeStart): whatever the two of them were in is over, and he begins it from where he was in it. From where that is goes with it (m.BRD.from): there is one for each (35b-giants.js) */
function BRD_takes(h, m) {
  const Q = BRD_pairOf(h, m), at = [h.x, h.y, h.z]; if (Q && Q.kind === 'atop') { Q.his = false; Q.over = 'ended' /* not words */; } else if (Q) HLD_ends(Q, 'ended' /* not words */); if (Q) { h.x = at[0]; h.y = at[1]; h.z = at[2]; }
  if (m.act) endFoeAct(m, 'ended' /* not words */); m.BRD.due = null; m.BRD.from = Q ? Q.kind : null;
}
/** may hero h, who plays on another device, give boss m its last blow (98-net.js) */
const BRD_had = (h, m) => !!m.BRD && m.BRD.last && !!m.act && (m.act.name === 'last' || !!BRD_pairOf(h, m));

/* ---------- each step ---------- */
/** The camera for a boss's last blow, a climb up a giant and the ride down. Aim at his body in the picture: in the steep view a person stands taller than the ground, even under him.
 *  Look ahead by most of the camera's lag, along the path on screen. Height alone loses the backward flip as he comes off a beast towards the far wall.
 *  Keep the last place on the action: no carry across a cut or between riders. The Wyrm's neck has a line of its own (BRD_atop). */
function BRD_look(h, dt) {
  const a = h.act, m = a && a.holds; if (!m || !m.boss || !(a.name === 'execute' || (a.name === 'HLD_rides' && m.build !== 'worm') || (a.name === 'BRD_atop' && m.build !== 'worm'))) return;
  const v = game.view, tall = MOV_tall(v), k = a.tall ? tall : 1, p = a.BRD_cam || (a.x && a.x.A.start) || h, q = a.BRD_cam || (a.BRD_cam = {});
  const rise = v.p(h.x - p.x, h.y - p.y, (h.z - p.z) * k)[1] / v.bz, head = (h.head || 26) * tall, height = Math.max(0, h.z) * k;
  const port = SPL.on && game.viewports[SPL_viewOf(h)], room = port ? port.h : game.H;
  // Open the extra room for a tall crown over the first tenth of the approach. A cut of twenty pixels on the first step reads as a hit.
  q.room = a.name === 'BRD_atop' ? 1 : Math.min(1, (q.room || 0) + dt * 10);
  q.close = port && a.name === 'execute' ? clamp((76 - Math.min(port.w / v.scale, room / (-v.bz * tall)) / 2) / 30, 0, 1) : 0;
  const short = Math.max(q.close * .3, clamp((240 - room) / 60, 0, 1));
  q.x = h.x; q.y = h.y; q.z = h.z; q.snap = game.cam.snap; q.smooth = Math.min(game.cam.smooth, SPL.on ? lerp(.2, .04, Math.max(short, q.close * .68)) : .2);
  q.eye = height + head * lerp(v.isSide ? .22 : .44, .62, short) + clamp(rise / dt, -900 * tall, 900 * tall) * q.smooth * .86;
  // Look up the King's blade as he runs along it. By the time he leaves the hilt the leap is too fast to catch up.
  if (q.close && a.x.A.o.ramp && a.x.A.beat === 'run') q.eye += q.close * clamp(h.z - BRD_RAMP[1], 0, BRD_RAMP[3] - BRD_RAMP[1]) * k;
  q.top = Math.max(height + head * 1.2, (q.top || 0) - dt * 120 * tall, Math.min(height + head * 1.8, q.eye + head));   // (a party frames the whole leap. Ease out of its widest view, even as he comes down fast)
}
/** In a narrow split a turn of the stick can look a whole screen away from the last blow.
 *  Look partway to the boss along the screen's horizontal, keeping the lead up the arc.
 *  On a short screen make room for the hero's head as the offer comes up. */
function BRD_split(h, port, at) {
  const a = h.act, q = a && a.BRD_cam, m = q ? a.holds : h.exeCur?.m, v = game.view;
  if (!m || !m.boss || (q ? a.name !== 'execute' : m.act?.name !== 'last') || !h.rig.J?.head || !h.rig.worldOffset) return;
  const c = port.cam, V = E.charView(v), W = port.w, H = port.h, side = Math.min(20, W * .1), [sx, sy] = v.p(...at);
  const [x, y] = v.p(h.x, h.y, MOV_drawZ(h, v)), b = WYS_box(h.rig, V, x, y);
  // Leave room for a turn. Following the very tip of Dan's swinging tail whips the camera back the other way.
  if (q) q.span = Math.max(q.span || 0, Math.max(x - b.l, b.r - x) / v.scale);
  const room = q && a.x.A.beat !== 'recover' ? clamp(W / 2 - q.span * v.scale - side, 0, W * .22) : 0;
  const aim = q && q.close ? lerp(sx, x + clamp((v.p(m.x, m.y)[0] - x) * .4, -room, room), q.close) : sx;
  // Keep the face under the bar. On a grid even the claws and tail can take almost the whole height.
  const head = y + V.p(...h.rig.worldOffset(h.rig.J.head))[1], high = Math.min(b.t - 34, head - (m.alive || H >= 180 ? 48 : 34));
  const top = Math.min(b.t - 7, Math.max(high, b.b + 8 - H)), direct = !q || c.snap || !c.smooth || c.x === undefined;
  const cx = direct ? aim - W / 2 : c.x, cy = direct ? sy - H / 2 : c.y;
  const ox = clamp(cx, b.r + side - W, b.l - side), oy = Math.min(top, Math.max(b.b + 24 - H, cy));
  const d = (aim - sx + (direct ? ox - cx : 0)) / (v.scale * v.scale);
  at[0] += d * v.ax; at[1] += d * v.ay;
  if (direct) {
    at[2] += (oy - cy) / v.bz;
    if (!q && (ox !== cx || oy !== cy)) c.smooth = Math.min(c.smooth, .04);
  } else {
    if ((ox - c.x) * c.vx < 0) c.vx = 0;
    if ((oy - c.y) * c.vy < 0) c.vy = 0;
    c.x = ox; c.y = oy;
    BRD_map(h, v, port);
  }
}
/** At the edge of an arc the face can be inside the picture and behind the map. Keep just that corner
 *  clear. On a shared screen stop while the friend on the left still has room. */
function BRD_map(h, v, port) {
  const c = port ? port.cam : game.cam;
  if (h.act.name !== 'execute' || c.snap || UI.hideHud || ED.staged || ED.mode === 'gallery') return;
  const F = UI.frame, S = port && SPL_size(port), M = (!S || S.map) && HUD_map(S ? S.w : game.W - F.l - F.r);
  if (!M || !M[2]) return;
  const R = h.rig, q = R.head(), [dx, dy] = E.charView(v).p(q[0] - R.x, q[1] - R.y, q[2] - R.z), [x, y] = v.p(h.x, h.y, MOV_drawZ(h, v));
  const right = (S ? S.x - port.x : F.l) + M[0], bottom = (S ? S.y - port.y : F.t) + M[1] + M[3];
  let shift = Math.min(x + dx - c.x - right + 22, bottom + 42 - (y + dy - c.y));
  if (shift > 0 && !port && !ED.net) for (const p of PTY.frame) shift = Math.min(shift, v.p(p.x, p.y)[0] - c.x - F.l - PTY_MARGIN);
  if (shift > 0) { c.x += shift; if (c.vx < 0) c.vx = 0; }
}
/** At close zoom even the lead can leave his face in the life bar. Stop only the part of the camera's lag that would lose his face or his hands.
 *  Its ordinary damped step follows. A party needs the whole group in view instead (PTY_look). */
function BRD_inFrame(h, v, H) {
  const c = game.cam, a = h && h.act; if (!a || !a.holds || !a.holds.boss || !(a.BRD_cam || a.BRD || a.name === 'HLD_rides') || c.snap || c.y === undefined) return;
  const R = h.rig, V = E.charView(v), foot = v.p(h.x, h.y, MOV_drawZ(h, v))[1], dy = p => V.p(p[0] - R.x, p[1] - R.y, p[2] - R.z)[1];
  // At full zoom the halo reaches another 36 pixels above the mask. Its ticks and Dan's tallest horn must clear the bar too.
  const head = dy(R.head()), rim = R.haloR ? (R.haloR + 2) * V.scale : R.J?.crest ? head - V.p(...R.worldOffset(R.J.crest))[1] : 0;
  const above = 48 + Math.max(0, rim - 16) * (a.BRD_cam ? a.BRD_cam.room : 1);
  const top = foot + Math.min(head - above, dy(R.hand('L')) - 37, dy(R.hand('R')) - 37), y = Math.min(top, Math.max(foot + 26 - H, c.y));
  if ((y - c.y) * c.vy < 0) c.vy = 0;
  c.y = y; BRD_map(h, v);
}
BUS.on('step', ({ dt }) => {
  if (!MOV.off && dt > 0) for (const h of ED.heroes) if (!h.net) BRD_look(h, dt);
  for (const m of ED.foes) {
    const B = m.boss && m.BRD, G = B && BRD_row(m); if (!G || !m.alive) continue; const p = m.act && m.act.pair, up = p && p.kind === 'ride' /* not words */ && !p.over ? p : null;
    if (B.due) { const Q = BRD_pairOf(B.due.h, m); if (m.exeBy) B.due = null; else if (!Q) { B.due = null; BRD_atLast(m); } else if (!Q.far) { exeStart(Q.h, m, 'finish'); continue; } else if ((B.wait -= dt) < 0) { B.due = null; BRD_atLast(m); } if (!m.alive) continue; }   // (its life is gone, and he is up on it: the last blow is his. Another device's player begins it himself, or, if he does not, it throws him and kneels)
    if (B.last && !B.due && !m.exeBy && !BRD_busy(m)) { m.reelT = 0; BRD_atLast(m); continue; }   // (whoever was giving it its last blow is gone before it landed, slain by a burn or out of the game, or the place was left meanwhile: it does not get up from that and fight on with its one life, it kneels again)
    if (ED.net === 'client' && m.hp <= 1 && p && !p.far && p.h === netOwn() && BRD_pairOf(p.h, m) && !(up && up.E0.phase !== 'on')) { exeStart(p.h, m, 'finish'); continue; }
    const lit = !m.act ? 1 : m.act.name === 'ridden' ? m.BRD_h : m.act.name === 'toppled' ? clamp((m.act.u - .72) / .2, 0, 1) : BRD_ACTS[m.act.name] ? (m.act.name === 'spent' ? clamp((m.act.u - .8) / .2, 0, 1) : 0) : 1; m.BRD_f = approach(m.BRD_f === undefined ? 1 : m.BRD_f, lit, dt * (lit < (m.BRD_f || 0) ? 4 : 2.4)); if (m.BRD_x && G.bare) G.bare(m);
    if (up && up.E0.phase === 'on' && G.rides) G.rides(m, up, dt); if (ED.net === 'client') { if (up && !up.far && up.his && m.BRD_n > (up.wounds || 0)) BRD_wounds(up, m.BRD_n - (up.wounds || 0)); continue; }   // (the host has counted one that this copy knew nothing of: a vent)
    if (up) m.BRD_h = clamp(1.08 - up.E0.grip, 0, 1);
    else if (B.up && !BRD_busy(m)) BRD_over(m);   // (nobody is up on it any more, and it was not brought down)
    if (m.act && m.act.u > .12 && (BRD_open(m) || (m.act.name === 'last' && !m.exeBy))) { const last = m.act.name === 'last', h = ED.heroes.find(q => q.bot && q.bot.show && !q.bot.manual && !q.net && Math.hypot(q.x - m.x, q.y - m.y) < m.r + (last ? BRD_K.reach : 30) && HLD_free(q)); if (!h || (ED.net && h !== netOwn())) continue; if (last) { exeStart(h, m, 'finish'); continue; } if (HLD_climbs(h, m)) HLD_ride(h, m); }   // (a show's autopilot is always in the middle of some blow: it goes up out of it)
    if (!BRD_busy(m) && m.BRD_b < 1 && ED.t - B.struck > BRD_K.rest) m.BRD_b = Math.min(1, m.BRD_b + BRD_K.back * dt);
  }
}, 'global');
/** under a boss's life bar what is left of its balance, a thin line in a ride's green: none is left of it, and it is on its knee. With somebody up on it, in as many pieces as there are stabs that bring it down; white as it gives */
function BRD_bar(g, x, y, w, m) {
  if (!m.BRD || !BRD_row(m) || !(TUNE.bossSpent > 0) || PTY.vs || (m.BRD_b >= 1 && !m.act)) return; const up = m.act && m.act.name === 'ridden', N = TUNE.bossStabs, k = up ? clamp(1 - m.BRD_n / N, 0, 1) : m.act && BRD_ACTS[m.act.name] ? 0 : clamp(m.BRD_b, 0, 1), hot = !up && k <= 0 && !game.reduceMotion && Math.sin(game.time * 14) > 0;
  px.rect(g, x - 1, y, w + 2, 4, '#0c0818'); px.rect(g, x, y + 1, w, 2, hot ? '#4a6a34' : '#24301e'); if (k > 0) px.rect(g, x, y + 1, Math.round(w * k), 2, HLD_RIDE); if (up) for (let i = 1; i < N; i++) px.rect(g, x + Math.round(w * i / N), y + 1, 1, 2, '#0c0818');
}
/** the slot his attack is in, or 0 */
const BRD_slot = h => { const i = SLOT_ACTS.findIndex((q, k) => BRD_basic(h, k)); return i < 0 ? 0 : i; };
/** The feet can be well out of frame while the rider fills it. In a split the signs belong in his view. */
const BRD_inView = (r, p) => (!r.viewport || viewHeroes(r).includes(p.h)) && r.visible(p.h.x, p.h.y, MOV_drawZ(p.h, r.view), 24, 24, 90);
// The cap, arrow and grip are screen pixels. Leave the name and both bars their first 28 pixels under the touch buttons,
// a little air, then room for the whole sign at the top of its bounce. If it will not fit above, move it to one side.
function BRD_place(r, x, above, beside, half, rise, climb = false) {
  const F = UI.frame, S = r.viewport && SPL_size(r.viewport), left = S ? S.x : F.l, width = S ? S.w : r.W - F.l - F.r, top = S ? S.y : F.t;
  const under = top + HUD_under() + UI_up() + 32 + rise, bottom = top + (S ? S.h : r.H - F.t - F.b) - 36;
  const side = above < under, Y = Math.round(clamp(side ? beside : above, under, Math.max(under, bottom))), M = (!S || S.map) && HUD_map(width);
  const low = left + half + 3, high = left + (M && M[2] && Y - rise < top + M[1] + M[3] + 3 ? M[0] : width) - half - 3, gap = 11 * r.view.scale + half;
  let X = side ? (x - gap >= low ? x - gap : x + gap) : x;
  if (climb && side) {   // (the one looking for the climb key may be standing just where it would go)
    const feet = viewHeroes(r).filter(h => h && !h.dead).map(h => r.w(h.x, h.y)[0]);
    X = [X, x, x + gap].find(q => q >= low && q <= high && feet.every(t => Math.abs(t - q) >= gap)) ?? X;
  }
  return [Math.round(clamp(X, low, high)), Y];
}
/** The arrow and every nearby player's climb key, before he has hold of it. */
function BRD_climbSign(r, x, y, C) {
  const w = C ? C.reduce((n, c) => n + Math.max(9, E.font.width(c.s) + 4) + 6, -6) : 12;
  return BRD_place(r, x, y, y, Math.ceil(w / 2) + 3, C ? 31 : 16, true);
}
/** Keep the grip and attack key together. The pair is one picture on a giant. Even the offset from the giant's feet
 *  is in the view for figures (HLD_one). Stay beside him throughout a close-up so the signs don't jump with each buck. */
function BRD_sign(g, r, p) {
  const { m, h } = p, ride = p.kind === 'ride' /* not words */, ready = m.alive && !h.net && !(h.bot && !h.bot.manual) && (!ride || (!p.fist && !(p.brink > 0) && !p.wounds));
  const I = heroKeys(h), key = !I || ctlDevice(I) === 'touch' ? '' : keyLabel(SLOT_ACTS[BRD_slot(h)], true, undefined, I), half = Math.max(12, Math.ceil(E.font.width(key) / 2) + 3);
  const v = r.view, V = E.charView(v), R = m.rig || h.rig, head = h.rig.head(), d = V.p(head[0] - R.x, head[1] - R.y, head[2] - (R.z || 0));
  const root = m.rig ? r.w(m.x, m.y, m.z) : r.w(h.x, h.y, MOV_drawZ(h, v)), x = root[0] + d[0], y = root[1] + d[1];
  const above = v.zoom >= 1.5 ? 0 : Math.min(y - 8 * v.scale - (ride ? 0 : 8), ride ? r.w(m.x, m.y, foeCrown(m, v) + 4)[1] : Infinity);
  const [X, Y] = BRD_place(r, x, above, y + (ride ? 5 : -4), half, ride ? 31 : 15);
  if (ready) { const b = game.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(game.time * 6)) * 2); EXE_key(g, X, Y - (ride ? 16 : 0) - b, key, '#ff8a4a'); }
  return [X, Y];
}
/** The same attack shown again as it lies under him. On the way up HLD_ridesign draws both marks. */
BUS.on('draw', ({ r }) => {
  if (MOV.off || UI_bare()) return;
  for (const h of viewHeroes(r)) {
    const a = h && h.act, p = a && a.pair, m = p && p.m;
    if (m && m.alive && m.BRD && p.kind === 'atop' /* not words */ && a.landed && !p.struck && BRD_inView(r, p)) r.overlay(g => BRD_sign(g, r, p));
  }
});
/** how much of its fire a boss has, 1 all, 0 none: it goes out as it is spent, and comes back while somebody rides it (each copy's own, eased) */
const BRD_fire = m => (m.BRD_f === undefined ? 1 : m.BRD_f);

/* ---------- a crawler on his back ---------- */
/** bites: seconds between two; bite: the share of its own blow each takes; throws: how many times the stick is thrown to its other side to have it off */
const BRD_CLING = { bites: .55, bite: .2, throws: 3 };
/** is crawler m, as it crouches to spring at hero h, going for his back (33-beasts.js asks, once a pounce): its lane is pink then. By the rules of every hold: one at a time in a level, and a while between two */
const BRD_clingMay = (m, h) => TUNE.clingOdds > 0 && !m.boss && !m.elite && (m.scale || 1) < 1.4 && !ED.foes.some(q => q !== m && q.ai && q.ai.cling) && HLD_may(m, h) && Math.random() < TUNE.clingOdds;
/** it has come down on him: from here on it hangs on his back, wherever he goes and whatever he does; he has his legs and his blade. True: it is on */
function BRD_clings(h, m) {
  if (MOV.off || !HLD_free(h) || HLD_in(h) || (m.act && m.act.rank >= 5) || heroDodges(h, 0)) return false; MOV.applied = true;
  if (!foeAct(m, { name: 'clings', by: h, dur: TUNE.clingTime, bit: .3, n: 0, stick: undefined })) return false; handsEvent('seized', { h, by: m, how: 'back' /* not words */ }); sfxAt('hnd_grip', h, { pitch: 1.4 }); sfxAt('bst_hiss', m, { vol: .6, pitch: 1.3 }); shake(2); return true;
}
/** where it hangs: between his shoulders, as high as he is */
const BRD_onSpine = by => { const R = by.rig, J = R && R.J, k = by.character === 'dan' ? 5.5 : 4; if (R instanceof E.Humanoid && J && J.shC) { const p = R.worldOffset(E.V3.add(E.V3.lerp(J.hipC, J.shC, .72), [-3, 0, 0])); return [by.x + p[0], by.y + p[1], (by.z || 0) + Math.max(1, p[2])]; } const f = by.facing || 0; return [by.x - Math.cos(f) * k, by.y - Math.sin(f) * k, (by.z || 0) + (by.head || 26) * .55]; };
/** it is off him: crushed as he rolls over it, shaken off, struck off by a friend, or it has had its time and lets go */
function BRD_clingOff(m, h, how) {
  const at = [m.x, m.y]; endFoeAct(m, how); m.x = at[0]; m.y = at[1]; HLD.had = ED.t;
  if (how === 'crushed' /* not words */) { m.z = 0; m.vx = m.vy = 0; P.ring(h.x, h.y, 3, 22, '#9ad84a', .3); shake(3); game.freeze(.04); sfxAt('bst_squelch', m, { pitch: 1.2 }); killUnit(m, { src: h, amount: m.hp, el: 'phys', tags: ['execute', 'melee'] }); h.dodges = Math.min(h.maxDodge, h.dodges + 1); }
  else { const a = h.facing + Math.PI; m.vx = Math.cos(a) * (how === 'done' /* not words */ ? 90 : 170); m.vy = Math.sin(a) * (how === 'done' /* not words */ ? 90 : 170); m.vz = 90; m.z = Math.max(m.z, 6); m.air = true; if (how !== 'done' /* not words */) { m.stunT = Math.max(m.stunT, .7); sfxAt('hnd_slip', m, {}); } }
  handsEvent('freed', { h, by: m, why: how === 'friend' ? 'friend' : how === 'done' ? 'let go' /* not words */ : 'force' });
}
def('foeActs', 'clings', { rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, placed: true, noTarget: false, keeps: (m, by, a) => a.net || (m.alive && !by.dead && !HLD_in(by) && !actPlaced(by.act)),
  at: (m, by) => { const q = BRD_onSpine(by); return [q[0], q[1], q[2], by.facing || 0]; },
  update(dt, m, a) {
    const h = a.by; if (!h) return false; const st = MOV_stick(h), on = Math.hypot(st[0], st[1]) > .5, w = on ? Math.atan2(st[1], st[0]) : null; m.tok = false;
    if (heroDodges(h, 0) || (h.act && (h.act.name === 'MOV_roll' || h.act.name === 'down'))) { BRD_clingOff(m, h, 'crushed' /* not words */); return undefined; }
    if (a.stick === undefined) a.stick = w; else if (on && (a.stick === null || Math.abs(E.angDiff(a.stick, w)) > 1.9)) { a.stick = w; a.n++; if (m.body) m.body.kick(4); sfxAt('hnd_struggle', h, { vol: .7, pitch: 1.4 }); if (a.n > BRD_CLING.throws) { BRD_clingOff(m, h, 'force'); return undefined; } }
    if (HLD_bot(h) && a.t > .45) { const I = heroInput(h); if (h.dodges > 0 && I.press) I.press('dodge'); else if (a.t > 1.2) { BRD_clingOff(m, h, 'force'); return undefined; } }   // (the autopilot rolls)
    if ((a.bit -= dt) <= 0) { a.bit = BRD_CLING.bites; if (m.body) m.body.kick(3); sfxAt('bst_bite', m, { vol: .45, pitch: 1.2 }); const was = h.inv; h.inv = 0; if (dealDamage(h, { src: m, amount: m.dmg * BRD_CLING.bite, el: m.el, kb: 0, now: true })) onFoeHit(m, h); h.inv = Math.max(was, 0); }
    return undefined;
  },
  struck(hit, m, a) { const h = a.by; if (h && m.alive && hit.src && hit.src !== h && hit.src.team === 'hero') BRD_clingOff(m, h, 'friend'); },
  end(why, m, a) { const h = a.by; if (why === 'done' && h && m.alive) BRD_clingOff(m, h, 'done' /* not words */); else if (why === 'lost' && m.alive) { m.vz = 60; m.z = Math.max(m.z, 4); m.air = true; HLD.had = ED.t; } },
  wear: { crawler: () => ({ curl: .5 + .1 * Math.sin(game.time * 17), rear: 1, fang: .6 + .4 * Math.sin(game.time * 23) }) } });
/** over him while it hangs there: two arrows to and fro, in a hold's colour, and the key of his roll */
BUS.on('draw', ({ r }) => {
  if (UI_bare() || MOV.off) return;
  for (const m of ED.foes) {
    const a = m.act; if (!a || a.name !== 'clings' || !m.alive || !a.by || !r.visible(m.x, m.y, m.z, 20, 20, 40)) continue; const h = a.by, own = viewHeroes(r).includes(h), I = h.net ? null : heroKeys(h), key = !own || !I || HLD_bot(h) || ctlDevice(I) === 'touch' ? '' : keyLabel('dodge', true, undefined, I);
    r.overlay(g => { const [x, y] = r.w(h.x, h.y, (h.z || 0) + (h.head || 26) + 13), X = Math.round(x), Y = Math.round(y), u = game.reduceMotion ? 0 : Math.sin(game.time * 15); for (const s of [-1, 1]) { const q = Math.round(X + s * (9 + (u * s > 0 ? 3 : 0))), c = u * s > 0 ? HLD_COLOR[1] : HLD_COLOR[0]; px.poly(g, [[q + s * 7, Y], [q - s, Y - 6], [q - s, Y + 6]], '#0c0818'); px.poly(g, [[q + s * 5, Y], [q, Y - 4], [q, Y + 4]], c); } if (key) EXE_key(g, X, Y - 11, key, HLD_COLOR[0]); });
  }
});
netFile({ local: { foe: ['BRD_f' /* not words */] }, did: {
  BRD_topples: { go(h, g) { const p = HLD_there(h, g); if (p && BRD_row(p.m) && p.E0.phase !== 'out') netAs(h, () => BRD_topples(p, netNum(g[5]))); return true; } },
  BRD_hews: { go(h, g) { const m = NET.get('foe', g[0]), Q = m && BRD_pairOf(h, m); if (Q && Q.kind === 'atop') netAs(h, () => BRD_hews(Q)); return true; } },
  BRD_hops: { go(h, g) { const m = NET.get('foe', g[0]), Q = m && BRD_pairOf(h, m); if (Q && Q.kind === 'atop') netAs(h, () => BRD_hops(Q, [netNum(g[1]), netNum(g[2])], !!g[3])); return true; } }
} });
window.__edGiants = { K: BRD_K, T: BRD_T, compose: (depth, body, id) => composeBoss(depth, RNG('giants:' + body), { body, id }), spends: BRD_spends, topples: BRD_topples, on: BRD_on, busy: BRD_busy, wears: BRD_wears, atLast: BRD_atLast, clings: BRD_clings, row: BRD_row, open: BRD_open, get ends() { return Object.values(REG.finishers).filter(F => F.kinds && F.kinds.some(k => REG.giants[k])).map(F => F.id); } };
