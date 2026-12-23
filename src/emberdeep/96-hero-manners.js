/* =============================================================================
 * MANNERS  what a hero does by himself at a moment that is no fight of his: seen only, on this screen and on any other (the words of his state go there: 98-hub.js, 98-net.js), and over at once as he moves, rolls, strikes or is struck
 *   nod, listen  somebody talks to him: he nods, and then attends to it, his hands behind him, till the talk is over
 *   wait         a shopkeeper has his panel open for him: his arms folded, a foot that taps
 *   chest        the stash is open: he has bent to it and holds up the lid, a hand among what is in it; he lets it down as the panel shuts
 *   stone        the waystone's panel: both palms on the stone
 *   pickup       loot goes in his bag: a stoop and a hand to his belt, without a break in his stride
 *   victory      a Warden falls: a leap with both arms up, and his fist twice after it
 *   levelUp      a level gained: the fist
 * Each is a gesture of the engine's (E.GESTURES: its section 11f) or one of three of the game's own, below; Codex and Dan have theirs by their rows (24b-feelings.js), and by the words of a use (work_at) where a gesture has none. The two
 * celebrations wait, for up to 3 s, till he stands still with nothing in hand, so that they never cut into a fight.
 * (There were eight captured clips for these, laid over the Wanderer. Filmed beside the gestures they were the weaker: a blade that stood out of his chest as he listened, a leap that hung in the air, a nod nobody saw at this size (nor the
 * engine's, of the head alone: a person's here is Bram's, with all of him, 56-town.js); and they knew one body of the three.)
 * MAN_play(h, id) begins one; heroManner(h, rs, dt, busy) is asked each step he plays (20-hero.js), heroWaits(h, dt) each step a talk or a panel has the town (90-scenes.js townLife). Off with the moves (?moves=off).
 * Private names start with MAN_. The gallery's POSES reel shows each: its words are lines (96-hero-manners.lines.json: manners.*).
 * ============================================================================= */
E.gesture('stoops', { beats: [['down', .26], ['grip', .08], ['lift', .3], ['look', 1.7], ['shut', .26], ['up', .24]], keep: 'look', loop: true, stow: true, poses: { down: { hips: [-.1, 0, -.2], bend: [.82, 0, 0], hands: [.62, .3, -.62], head: [0, -.35], ease: 'inOutQuad' }, grip: 'down',
  lift: { hips: [-.04, .03, -.07], bend: [.4, -.05, .1], handL: [.72, .35, .28], elbowL: [-.1, 1, -.4], handR: [.5, .1, -.7], head: [.1, -.5], ease: 'outQuad' }, look: 'lift', shut: { hips: [-.08, 0, -.14], bend: [.62, 0, 0], hands: [.6, .28, -.5], head: [0, -.35] } }, sway: { look: { times: 1.5, handR: [.1, .22, .1], head: [.22, .05] } } });
E.gesture('lays', { beats: [['reach', .26], ['held', 2], ['off', .24]], keep: 'held', loop: true, stow: true, poses: { reach: { hips: [.05, 0, -.01], bend: [.16, 0, -.1], handR: [.82, .12, .5], elbowR: [-.3, 1, -.7], handL: [.74, .25, -.12], elbowL: [-.3, 1, -.5], head: [0, .32], footL: [.14, 0, 0], ease: 'outQuad' }, held: 'reach' }, sway: { held: { times: 1, handR: [0, .04, .07], handL: [0, .05, -.05], bend: [.03, 0, .04] } } });
E.gesture('stows', { beats: [['down', .13], ['take', .06], ['pouch', .17], ['home', .14]], poses: { down: { hips: [-.03, 0, -.07], bend: [.5, -.12, .22], handL: [.62, .22, -.72], head: [-.12, -.4], ease: 'outQuad' }, take: 'down', pouch: { bend: [.14, -.05, .05], handL: ['hip', .3, -.1, .1], head: [-.2, -.35] } } });
/** act: the gesture; or: another, for a body that has none of that name; next: what follows it; stays: it goes on till the moment is over; walk: made on the move; for a body with no such gesture of its own, words: what its state says in its place, by the seconds */
const MAN_SET = {
  nod: { act: 'dips', or: 'nod', next: 'listen' }, listen: { act: 'attend', stays: true }, wait: { act: 'wait', stays: true }, chest: { act: 'stoops', stays: true, words: t => ({ workAt: 7, work: (t * .6) % 1 || .001 }) }, stone: { act: 'lays', stays: true, words: t => ({ workAt: 18, work: (t * .35) % 1 || .001 }) },
  pickup: { act: 'stows', walk: true }, victory: { act: 'joy', next: 'fist' }, fist: { act: 'pump' }, levelUp: { act: 'pump' }
};
/** the gesture his body shows for it, or null: it has none */
const MAN_act = (M, rig) => [M.act, M.or].find(a => a && FEL_can(a, rig)) || null;
/** has his body something to show for it */
const MAN_can = (h, id) => { const M = MAN_SET[id]; return !!M && !MOV.off && !!h.rig && (!!MAN_act(M, h.rig) || !!M.words); };
function MAN_play(h, id) { if (!MAN_can(h, id)) return null; const M = MAN_SET[id], own = MAN_act(M, h.rig); return (h.MAN = { id, t: 0, A: own ? new E.Action(own, { body: h }) : null, words: own ? null : M.words, over: false }); }
/** it comes to its own end */
function MAN_end(h) { const m = h.MAN; if (!m || m.over) return; m.over = true; if (m.A) m.A.finish(true); else h.MAN = null; }
/** a step of it: the words his state has by it, or null: none, or it is done */
function MAN_step(h, dt) {
  const m = h.MAN; if (!m) return null; m.t += dt; if (m.A && !m.A.update(dt)) { const next = !m.over && MAN_SET[m.id].next; h.MAN = null; if (!next || !MAN_play(h, next)) return null; return MAN_step(h, 0); } return h.MAN.A ? FLS_words(h.MAN.A) : h.MAN.words(m.t);
}
/** a celebration for when he is free: the bigger one wins */
function MAN_wishFor(h, id, rank) { if (!h.MAN_wish || h.MAN_wish.rank <= rank) h.MAN_wish = { id, rank, until: game.time + 3 }; }
/** each step he plays: rs, what his body is told, has the words of it. busy: an action or a roll has him */
function heroManner(h, rs, dt, busy) {
  const w = h.MAN_wish, moves = Math.hypot(h.vx, h.vy) > 20; if (w && game.time > w.until) h.MAN_wish = null; else if (w && !busy && !moves && !(h.hurtT > 0) && !(h.MAN && !MAN_SET[h.MAN.id].walk)) { h.MAN_wish = null; MAN_play(h, w.id); }
  if (!h.MAN) return; if (busy || h.hurtT > 0 || (moves && !MAN_SET[h.MAN.id].walk)) { h.MAN = null; return; } if (MAN_SET[h.MAN.id].stays) MAN_end(h); const s = MAN_step(h, dt); if (s) Object.assign(rs, s);
}
/** each step a talk or a panel has the town (he stands: 90-scenes.js townLife): the words of what he does meanwhile, and he turns to the stone or the chest he is at */
function heroWaits(h, dt) {
  const L0 = ED.L, chest = UI.isOpen('stash') && (L0.things || []).find(t => t.kind === 'stash'), stone = UI.isOpen('waystone') && L0.waystone, at = chest || stone; if (h.dead) return null; if (h.act && h.act.seated) return Object.assign({}, h.act.rig); if (at) h.facing = E.approachAng(h.facing, angTo(h, at), dt * 8);   // (on a bench he stays on it)
  const want = chest ? 'chest' : stone ? 'stone' : L0.serving ? 'wait' : talk.open ? 'listen' : null, is = h.MAN && !h.MAN.over ? (h.MAN.id === 'nod' ? 'listen' : h.MAN.id) : null; if (want && want !== is) MAN_play(h, want === 'listen' ? 'nod' : want); else if (!want && is) MAN_end(h); return MAN_step(h, dt);   // (a talk opens with a nod)
}
BUS.on('bossDown', () => { for (const h of ED.heroes) if (h.alive && !h.dead) MAN_wishFor(h, 'victory', 2); }, 'global');   // (every hero on his feet)
BUS.on('heroLevel', ({ h }) => { if (h.alive && !h.dead && ED.mode !== 'gallery') MAN_wishFor(h, 'levelUp', 1); }, 'global');
BUS.on('pickup', ({ h }) => { if (h && h.alive && !h.dead && !h.act && !(h.dodgeT > 0) && !(h.MAN && !MAN_SET[h.MAN.id].walk)) MAN_play(h, 'pickup'); }, 'global');

/* ---- the gallery's POSES reel: each of them, played whole on the spot, and again. Its address the id with dashes (#gallery/poses/open-the-stash) ---- */
/** one of them as the gallery shows a pose: by the seconds, the words of a state that is making it (or what stands for it on the body on stage); it goes round after a rest */
function MAN_shows(k) {
  const M = MAN_SET[k]; return t => {
    const u = ED.heroes[0], id = (u && u.rig && MAN_act(M, u.rig)) || M.act; if (M.words && u && u.rig && !MAN_act(M, u.rig)) return M.words(t); const B = E.ACTIONS[id].beats, n = B.length, all = B.reduce((a, b) => a + b[1], 0), lap = Math.floor(t / (all + .7)); let q = t - lap * (all + .7); if (q >= all) return {}; let i = 0; while (i < n - 1 && q > B[i][1]) q -= B[i++][1]; return { act: id, actN: (lap + 1) * 1e6 + i + clamp(q / B[i][1], 0, 1) * .999 }; };
}
for (const [k, id] of [['arms_folded', 'wait'], ['open_the_stash', 'chest'], ['use_the_waystone', 'stone'], ['pick_up', 'pickup'], ['listening', 'listen'], ['head_nod', 'nod'], ['boss_victory', 'victory'], ['level_up', 'levelUp']]) GAL_POSES.push([TX('manners.' + k + '.name'), MAN_shows(id), TX('manners.' + k + '.desc'), k.replace(/_/g, '-')]);
