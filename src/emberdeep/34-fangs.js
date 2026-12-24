/* =============================================================================
 * FANGS AND TUSKS: wolves that hunt as a pack, a boar that charges, and the body both have (DESIGN.md, Hands: beasts)
 * Four-legged monsters on the engine's own beasts (E.Beast, section 33). None is in a depth's pool (noPack: no level is dealt anew for them; without it they are in, a pack of their own kind each: herd, 30-monsters-core.js spawnPack): the placer 'fangs' puts them into some planned depths
 * from the fourth on and into the mixes, from a stream of its own, each where it can do what it is for: a pack where there is room to go round him, a boar where it has a run.
 *   THE WOLVES (archetype 'wolf')   lie about in a ring, one of them sitting up; now and then it howls, and he hears them before he sees them. He comes near, and one head after another goes up and turns to him, their leader growls: he may still go round them, or be the first to
 *                  strike. They are up and at him once he has been near, and they on his picture, for a second, or comes right up to them (FNG_roused): so a pack at rest is SEEN. Awake they go round him, and round whoever is alone
 *                  where there are several of him. Then one before him runs in and snaps at the air (the feint: no mark on the floor, and it hurts nobody), and as he looks at it the one furthest behind
 *                  him goes down on its belly and leaps at his throat: a line on the floor, half a second. It leaps where he will be if he goes on as he goes: who turns, stops or rolls is not there.
 *                  One that has missed slides, and stands open. A blow that meets one in the air is worth more (FNG.wolf.swat) and throws it on its back
 *   THE BOAR (archetype 'boar')     roots about till it has had enough of him, in the same way. It stands off where he sees it, lowers its head and rakes the floor (a lane on it), and runs: through whoever is in it, his foes too, and it cannot stop. It
 *                  slides on: on ice as far as the ice goes, over a lip into the dark; into a wall it goes head first, and reels for two seconds and more, soft (vuln). Close by it tosses him
 *   THEIR COATS go by the theme they live in (FNG_coat, FNG_hides), so that each is seen on its floor: fifty units of colour off it at the least (tools/hands/fangs.mjs measures it). A new theme with a very dark or a very light floor: look at them there.
 * THE BODY, for a monster of your own: body: m => FNG_body(m, { kind: 'wolf' }), draw: FNG_draw, net: FNG_NET, and its mind says what it does by m.fngS (a word's number, FNG_IS) and m.fngU (how far
 *   through it is): FNG_does(m, 'coil', u). Every copy of a shared world poses it from those two. Its kind of body is 'beast': the words of a row of foeWears or of an act's wear for it are E.Beast's
 *   (beast: (m, s) => ({ dizzy: true })). It may be held and thrown (rows under held and thrown). Its colours are m.pal (coat, back, under, ear ... over its coat's), so the deep's hues and elements dye it. It goes behind the rock as it falls (m.drawExtra)
 *   and stands on the planks of a rope bridge (HNB_low), as whoever has a rig does.
 * THE PACK (FNG_pack(m)) has one mind: { all, prey, next, go }: who goes next is chosen there, never by a wolf. FNG_lone: whom they go round.
 * ITS SOUNDS are fng_howl bark yelp whine snarl snort squeal, below; the hound's too (54c-hound.js).
 * HAD BY HIM (23a-finishers.js, 23b-throw.js, where they are there: the rows at the end). Near its end a wolf goes down on its haunches, a boar reels as a wall has it. A wolf is taken by the scruff, swung round and sent into its pack, or
 *   has one more spring in it, over him and along his blade; a boar is had by the tusks and wrenched over, and the floor shakes. Lifted and hurled go both, the boar half as far.
 * Its words are lines (34-fangs.lines.json: monster.wolf.*, monster.boar.*). Names start with FNG_. window.__edFangs. tools/hands/fangs.mjs; films: tools/films/fangs.mjs.
 * ============================================================================= */
const FNG = {
  wolf: { ring: 50, lead: .3, warn: .56, lock: .3, reach: 78, past: 20, near: 96, beat: [.8, 1.7], swat: 1.5, open: .8, rest: .34, nip: { wind: .4, r: 21 }, stirs: 156, minds: 116, wary: 1.1, wakes: 40 },   // (how a pack wakes: within stirs their heads go up; he has been within minds, and they on his picture, for wary seconds, or comes within wakes, and they are up and at him. So he sees them lie there, and may go round them or be the first to strike. ring: how far off they go round him; lead: so many seconds ahead of him it leaps; warn: the seconds of its warning, lock: the last of them, in which its line stands and the engine's leap gathers; open: how long one that has missed stands there)
  boar: { stirs: 150, minds: 120, wary: .8, wakes: 52, aim: .8, lock: .2, run: 262, from: 46, far: 215, over: 58, slide: 470, ice: 38, reel: 2.4, gore: { wind: .36, r: 25 } }   // (run: its speed; over: how far past where he stood it runs; slide, ice: what slows it, by the second, on stone and on ice)
};
/** what one of them is at, by the number that travels: m.fngS */
const FNG_IS = { rest: 0, up: 1, howl: 2, coil: 3, leap: 4, snap: 5, slide: 6, root: 7, paw: 8, charge: 9, skid: 10, crash: 11, gore: 12, reel: 13, down: 14 };
const FNG_NET = ['fngS', 'fngU'];
/** monster m is at what (a word of FNG_IS), u of the way through it */
const FNG_does = (m, what, u = 0) => { m.fngS = FNG_IS[what]; m.fngU = u; };
const FNG_r = (a, b) => a + Math.random() * (b - a);
/** does hero h see what stands at q? Asked of a common picture, 427 x 240 at the game's own zoom of 1.25, in the view that is on, and never of the screen there is or of where its camera stands: a fight is the same one on a split screen, in any window and as it is played
 *  back (tools/ed-party-sim.mjs holds it to that). Its middle is where a camera would have it: toward where he aims (lookAfter, 90-scenes.js) and a little behind him as he runs. edge: so far within the picture. Who plays on another device is
 *  taken to see what every view shows of the ground about him */
function FNG_shown(q, h, edge = 9) {
  const dx = q.x - h.x, dy = q.y - h.y; if (ED.net && h !== netOwn()) return Math.abs(dx) < 105 && Math.abs(dy) < 58; const k = 16 * TUNE.camLead, a = h.aim === undefined ? h.facing || 0 : h.aim;
  const [u, v] = game.baseView.p(dx - Math.cos(a) * k + (h.vx || 0) * .18, dy - Math.sin(a) * k + (h.vy || 0) * .18, -8); return Math.abs(u) * 1.25 < 213 - edge && Math.abs(v) * 1.25 < 120 - edge;
}
/** the nearest to m of those heroes (H: standing()'s, without it) */
function FNG_nearest(m, H = standing()) { let best = null, bd = 1e9; for (const h of H) { if (!h.alive || h.dead) continue; const d = Math.hypot(h.x - m.x, h.y - m.y); if (d < bd) { bd = d; best = h; } } return best; }
/** the hero of whom m, at rest, has the wind already: within r and in its sight, but not so near that it wakes; or null */
function FNG_stirred(m, r) { const h = FNG_nearest(m); return h && Math.hypot(h.x - m.x, h.y - m.y) < r * TUNE.sight * TRS_hush(h) && ED.L.map.los(m.x, m.y, h.x, h.y) ? h : null; }
/** a step of those at rest together (all: a pack, or one alone; S: where that is kept; K: their numbers): S.stir, whose wind they have, S.wary, for how long he has been near to one of them, and that one on his picture. True: they have had enough of him */
function FNG_roused(all, S, K, dt) {
  let h = null, m = null, bd = 1e9; for (const w of all) { const q = FNG_stirred(w, K.stirs), d = q ? Math.hypot(q.x - w.x, q.y - w.y) : 1e9; if (d < bd) { bd = d; h = q; m = w; } }
  S.stir = h; S.wary = h && bd < K.minds && FNG_shown(m, h) ? (S.wary || 0) + dt : Math.max(0, (S.wary || 0) - dt * .5); return S.wary > K.wary;
}
const FNG_of = L0 => L0.FNG || (L0.FNG = { packs: new Map() });

/* ---------- their voices ---------- */
A.define('fng_howl', [{ wave: 'triangle', freq: 300, to: 540, dur: .42, vol: .1, attack: .1 }, { wave: 'triangle', freq: 540, to: 512, dur: .85, vol: .11, attack: .02, delay: .4, vib: [5.2, .014], hold: true }, { wave: 'triangle', freq: 512, to: 286, dur: .5, vol: .085, attack: .02, delay: 1.24 }, { wave: 'sine', freq: 1080, to: 1024, dur: .85, vol: .036, attack: .04, delay: .4, vib: [5.2, .014], hold: true }, { wave: 'noise', freq: 1500, to: 1100, dur: 1.2, vol: .014, attack: .2, q: 3, delay: .1 }]);   // a pack's leader, far off or as it wakes
A.define('fng_bark', [{ wave: 'square', freq: 460, to: 205, dur: .075, vol: .07 }, { wave: 'triangle', freq: 920, to: 430, dur: .08, vol: .12 }, { wave: 'noise', freq: 1500, to: 620, dur: .07, vol: .17, q: 1.1 }, { wave: 'saw', freq: 190, to: 96, dur: .09, vol: .06 }]);   // once: the hound's word for most things
A.define('fng_yelp', [{ wave: 'triangle', freq: 820, to: 1560, dur: .06, vol: .12, attack: .004 }, { wave: 'triangle', freq: 1560, to: 690, dur: .15, vol: .12, delay: .055 }, { wave: 'square', freq: 1540, to: 700, dur: .12, vol: .016, delay: .055 }]);   // struck
A.define('fng_whine', [{ wave: 'triangle', freq: 940, to: 1310, dur: .2, vol: .062, attack: .05, vib: [9, .02] }, { wave: 'triangle', freq: 1310, to: 900, dur: .28, vol: .056, attack: .02, delay: .19, vib: [9, .025] }, { wave: 'noise', freq: 2600, to: 2100, dur: .34, vol: .012, attack: .08, q: 4 }]);   // it asks
A.define('fng_snarl', [{ wave: 'saw', freq: 132, to: 98, dur: .46, vol: .05, attack: .05, vib: [27, .16], hold: true }, { wave: 'triangle', freq: 660, to: 480, dur: .42, vol: .05, attack: .05, vib: [27, .16], hold: true }, { wave: 'noise', freq: 1150, to: 760, dur: .44, vol: .075, attack: .04, q: 1.6 }]);   // its teeth: before a spring, and at what it does not trust
A.define('fng_snort', [{ wave: 'noise', freq: 900, to: 380, dur: .16, vol: .24, attack: .02, q: .9 }, { wave: 'square', freq: 118, to: 74, dur: .15, vol: .05, vib: [38, .22] }, { wave: 'noise', freq: 1500, to: 600, dur: .12, vol: .14, delay: .17, q: 1 }]);   // a boar with its head down
A.define('fng_squeal', [{ wave: 'saw', freq: 640, to: 1240, dur: .16, vol: .07, vib: [31, .06] }, { wave: 'saw', freq: 1240, to: 520, dur: .32, vol: .075, delay: .14, vib: [31, .1] }, { wave: 'noise', freq: 2400, to: 1100, dur: .3, vol: .05, delay: .08, q: 1.4 }]);   // and as its skull meets a wall

/* ---------- the body ---------- */
/** what a beast wears with nothing laid over it: where it is and how fast, and what its mind says (still: an act has the mind, and it says nothing). Read from m alone, so that every copy says the same */
function FNG_bare(m, still) {
  const s = { x: m.x, y: m.y, z: m.z || 0, vx: m.vx, vy: m.vy, vz: m.vz || 0, facing: m.facing }, dazed = !!m.st.stun, h = AI.mark(m); if (m.st.fear) { s.afraid = true; return s; }
  if (m.fngS !== FNG_IS.down && (m.flash > 0 || m.stunT > .1)) { s.hurt = true; s.hitFrom = m.fngFrom || 0; s.hitK = m.fngK || .4; } if (dazed) { s.dizzy = true; return s; }
  if (m.falling || m.fallT > 0) { s.air = s.flail = true; s.vz = -200; return s; } if (m.air && m.fngS !== FNG_IS.leap) { s.air = true; if (m.vz > 40 || m.z > 7) s.flail = true; return s; } if (still) return s;
  if (h && !h.dead && m.ai && m.ai.aware) s.lookAt = { x: h.x, y: h.y, z: (h.z || 0) + 17 };
  const f = FNG_SAYS[m.fngS | 0], w = f && f(m, m.fngU || 0, s); return w ? Object.assign(s, w) : s;
}
/** what each of the things it can be at looks like, by its number: (m, how far through it is) => E.Beast's words */
const FNG_SAYS = [
  (m, u, s) => { if (u > 3.5) { const h = FNG_nearest(m, PTY.all || ED.heroes); if (h) s.lookAt = { x: h.x, y: h.y, z: (h.z || 0) + 17 }; } return u < .5 || (u > 3.5 && u < 4.5) ? { lie: true } : u < 1.5 ? { sit: true } : u < 2.5 ? { sleep: true } : u > 4.5 ? { sit: true, snarl: .4 } : { sniff: .8 }; },   // (rest: which way of resting; over 3.5 with an eye on whoever is near: 4 its head up as it lies, 5 as it sits)
  (m, u) => ({ prowl: Math.hypot(m.vx, m.vy) < 58 ? 1 : 0, snarl: u }),   // up: u, how angry
  (m, u) => ({ howl: clamp(u, .001, .999) }),
  (m, u) => ({ gather: clamp(u * 1.6, 0, 1), snarl: .9 }),
  (m, u) => ({ leap: clamp(u, .01, .99), air: true, snarl: 0 }),
  (m, u) => ({ bite: clamp(u, .001, .999), snarl: .6 }),
  () => ({ skid: true }),
  (m, u) => (u < .5 ? { dig: 1 } : { graze: 1 }),
  () => ({ paw: 1 }),
  () => ({ charge: 1 }),
  () => ({ skid: true }),
  (m, u) => ({ crash: clamp(u, .001, .999) }),
  (m, u) => ({ gore: clamp(u, .001, .999) }),
  () => ({ dizzy: 1 }),
  m => ({ down: 1, lie: FNG_side(m) })
];
/** a beast's body for a monster: { kind: E.Beast's, and any other of its options, fat ... } */
function FNG_body(m, o) {
  const rig = new E.Beast(Object.assign({ colors: m.pal, eyeGlow: m.pal && m.pal.eyeGlow, mass: m.mass || 1, seed: 1 + ((m.ph || 0) * 1e4 | 0) }, o, { size: (o.size || 1) * (m.scale || 1) })), B = { rig, kind: 'beast' /* not words */, shadow: rig.shadow, bare: FNG_bare, kick(v) { rig.kick(v); }, head: () => rig.head(), draw(g, ox, oy, view) { rig.draw(g, ox, oy, view); },
    update(dt, q) {
      if (q.alive) { q.fngAct = q.act ? q.act.name : null; rig.update(dt * (q.st.chill ? .75 : 1), foeWears(q)); FNG_trails(q, dt); return; }
      if (q.fngLain) return; const air = q.z > 0, sp = Math.hypot(q.vx, q.vy);   // (dead: it goes over away from the blow, slides, and lies; once it is still nothing of it is worked out again)
      rig.update(dt, { x: q.x, y: q.y, z: q.z, vx: q.vx, vy: q.vy, vz: q.vz, facing: q.facing, pose: q.fngLies ? null : 'die', down: q.fngLies && !air ? 1 : 0, lie: q.fngLies || undefined, hurt: q.deadT < .12 && !q.fngLies, hitFrom: q.fngFrom || 0, hitK: 1, air, flail: air }); if (!air && sp < 1 && q.deadT > 1.7) q.fngLain = {};
    } };
  const own = rig.draw; rig.draw = (g, ox, oy, view) => ailThrough(m, () => own.call(rig, g, ox, oy, view));   // (whoever draws it draws it through the ice it is in: rig.actor, a mirror, what is under a lip: 30-foe-ails.js)
  rig.update(0, { x: m.x, y: m.y, z: 0, facing: m.facing }); return B;
}
/** monster m has been struck: from which side and how hard, for its body (an archetype's react) */
function FNG_felt(m, hit) { m.fngFrom = foeFrom(m, hit); m.fngK = clamp((hit.kb || 0) / 150 / Math.sqrt(m.mass || 1) + (hit.crit ? .25 : 0), .25, 1.1); }
/** drawn as the game's own monsters are (drawFoe, 30-monsters-core.js), sorted as long as it is; the slain are darkened as the others are, one kept picture each */
function FNG_draw(m, r, alpha) {
  const rig = m.body.rig, [fl, fm, oc] = foeTint(m), ol = OPT.outlines !== false && !(PERF.low && !m.elite), s = m.scale || 1, sunk = m.z < 0, lain = m.fngLain, dim = m.alive ? 0 : FAL.dark.plain[1] * clamp((m.deadT - .5) / .7, 0, 1), n = Math.ceil(24 * s * (r.view.scale || 1.5));
  rig.x = m.x; rig.y = m.y; rig.z = sunk ? m.z * MOV_tall(r.view) : m.z || HNB_low(m); if (!sunk) r.shadow(m.x, m.y, rig.shadow * (m.z > 0 ? Math.max(.5, 1 - m.z * .02) : 1), .5 * alpha);
  if (m.alive && m.elite) r.decal(() => r.groundRing(m.x, m.y, m.r * s + 6, m.elite === 2 ? '#ffc040' : '#6a9aff', .6 + .3 * Math.sin(game.time * 5)), { emissive: .6 }); if (r.gpu) L.caster(m.x, m.y, 5 * s, 13 * s);
  const o = { flash: fl, flashMix: fm, alpha, outline: ol || !!fl || oc === FLASH_LINE, outlineColor: oc, rim: ol && m.alive };
  if (m.alive && sunk) r.actor(m.x, m.y, rig.z, (g, ox, oy) => { rig.draw(g, ox, oy, r.view); if (m.drawExtra) m.drawExtra(g, ox, oy, r.view); }, Object.assign(o, { own: true }));   // (under the floor's edge it is one picture, and gone behind the rock in front of it: HNB_sinks, 48b-hands-b.js. own: that rubs out, and so does the dark of one that is slain tint: r.actor's)
  else if (m.alive) rig.actor(r, Object.assign(o, { every: fl ? 1 : ailKept(m), key: m })); else r.actor(m.x, m.y, rig.z, (g, ox, oy) => { rig.draw(g, ox, oy, r.view); if (dim) FAL_dark(g, ox - 2 * n, oy - 2 * n, 4 * n, 3 * n, FAL.dark.plain[0], dim); }, Object.assign(o, { own: true, bias: -1, every: lain && !fl ? 1e9 : 1, key: lain || m }));
  if (m.alive) { for (const id of m.affixes) { const A0 = REG.affixes[id]; if (A0 && A0.draw) A0.draw(m, r); } if (m.fngS === FNG_IS.reel || m.fngS === FNG_IS.crash) FNG_stars(m, r); }
}
/** three small stars that go round a reeling head */
function FNG_stars(m, r) { const h = m.body.rig.head(), t = game.time * 5; for (let i = 0; i < 3; i++) { const a = t + i * TAU / 3, x = h[0] + Math.cos(a) * 6.5, y = h[1] + Math.sin(a) * 6.5; r.queue(x, y, h[2] + 6, g => { const [sx, sy] = r.w(x, y, h[2] + 6 + Math.sin(a * 2)); px.glow(g, 1); px.rect(g, sx - 1, sy, 3, 1, '#fff2a0'); px.rect(g, sx, sy - 1, 1, 3, '#fff2a0'); }, { emissive: true, bias: .1 }); } }
/** what it wears in the acts of other parts: act: (m, u) => words */
const FNG_WEARS = { held: (m, u) => (u > .4 ? { borne: 'over', snarl: 1 } : { down: .5, hurt: true }), thrown: () => ({ air: true, flail: true }), rising: (m, u) => ({ dig: u < .7 ? 1 : 0, snarl: u }), caged: (m, u) => ({ prowl: .5, snarl: 1, lookAt: { yaw: .7 * Math.sin(u * 40), pitch: 0 } }) };
const FNG_wear = W => { for (const id in W) if (REG.foeActs[id]) REG.foeActs[id].wear = Object.assign(REG.foeActs[id].wear || {}, { beast: W[id] }); }; FNG_wear(FNG_WEARS);
/** out of these it comes down on its side: alive it lies there a moment, slain it stays so */
const FNG_FLUNG = new Set(['held', 'thrown', 'launched', 'hurled', 'finished', 'aloft', 'grabbed', 'collared']);
/** over the void in a leap or a run it has no step left in which it would let go of it: stunned, frozen or afraid in the air it falls */
BUS.on('step', () => {
  if (ED.net !== 'client') for (const m of ED.foes) if (m.fngS !== undefined) {
    if (m.st.stun || m.st.freeze || m.st.fear) { m.rams = false; if (m.leaping) { FNG_stops(m); if (m.z > 0) m.air = true; } } const had = m.fngHad; m.fngHad = m.act ? m.act.name : null; if (had && !m.act && m.alive && FNG_FLUNG.has(had)) { m.ai.flat = true; m.stunT = Math.max(m.stunT || 0, .95); FNG_does(m, 'down', 0); }
  }
}, 'global');
/** whatever it was at is over (its mind's stops): a leap, a run, a warning */
function FNG_stops(m) { const a = m.ai; if (a.tele) { a.tele.cancelled = true; a.tele = null; } a.A = null; a.hit = null; m.canFly = m.leaping = m.rams = m.tok = false; if (a.st && a.st !== 'rest' && a.st !== 'root') { a.st = 'ring'; a.t = .25; } FNG_does(m, 'up', 0); }

/* ---------- the pack ---------- */
/** the mind of the pack wolf m is one of: { all: those alive, prey, next: seconds until the next of them goes, go: { w, t }: who does, when, way: which way round, woke }. It goes on by one step as the first of them comes by again */
function FNG_pack(m, dt = 0) {
  const S = FNG_of(ED.L).packs, key = m.pack || m; let P = S.get(key);
  if (!P) S.set(key, P = { seen: new Set(), all: [], prey: null, held: 0, next: 1, go: null, way: Math.random() < .5 ? 1 : -1, turn: 3, woke: false, cry: FNG_r(3, 9) });
  if (P.seen.has(m) || !P.seen.size) { P.seen.clear(); FNG_think(P, m, dt); } P.seen.add(m); return P;
}
/** whom a pack goes round: the hero furthest from his friends, if any is alone (60), of those near enough to be hunted; else the nearest. was: whom it has been going round */
function FNG_lone(all, was) {
  const H = standing(), m = all[0]; if (H.length < 2 || !m) return H[0] || null; const near = h => Math.min(...all.map(w => Math.hypot(w.x - h.x, w.y - h.y))); let best = null, bs = -Infinity;
  for (const h of H) { const d = near(h); if (d > 260) continue; const alone = Math.min(140, ...H.filter(q => q !== h).map(q => Math.hypot(q.x - h.x, q.y - h.y))), s = (alone > 60 ? alone : 0) - d * .5 + (h === was ? 45 : 0); if (s > bs) { bs = s; best = h; } }
  return best || nearestHero(m.x, m.y);
}
/** may wolf w be sent now: up, in the ring, its hands and its head its own */
const FNG_free = w => w.alive && w.ai.st === 'ring' && w.stunT <= 0 && !w.air && !(w.act && w.act.noMind) && !w.st.freeze && !w.st.stun && !w.st.fear && !(w.spawnT > 0);
function FNG_think(P, m, dt) {
  const key = m.pack || m; P.all = ED.foes.filter(w => w.alive && w.arch.fngPack && (w.pack || w) === key); const n = P.all.length; if (!n) return; if (P.all.some(w => w.ai.aware)) for (const w of P.all) w.ai.aware = true;   // (one of them struck from afar, and all are up)
  if ((P.held -= dt) <= 0 || !P.prey || P.prey.dead || !P.prey.alive) { P.prey = FNG_lone(P.all, P.prey); P.held = 1.2; } const h = P.prey; if (!h) return; if (ED.heroes.length > 1) for (const w of P.all) { w.tgt = h; w.tgtT = game.time + .5; }
  if (!P.all[0].ai.aware) return; if ((P.turn -= dt) <= 0) { P.turn = FNG_r(3.5, 7); P.way = -P.way; }
  // their places: as far from one another as they can be, as near as may be to where each is, and always a little further round
  const by = P.all.map(w => [Math.atan2(w.y - h.y, w.x - h.x), w]).sort((a, b) => a[0] - b[0]); let cx = 0, cy = 0; by.forEach(([a], i) => { const q = a - i * TAU / n; cx += Math.cos(q); cy += Math.sin(q); }); const base = Math.atan2(cy, cx); by.forEach(([, w], i) => { w.ai.place = base + i * TAU / n + P.way * .5; });
  if (P.go) {   // one is on its way in: the other goes as he looks at it
    const g = P.go; g.t -= dt; if (g.t > 0) return; const ok = FNG_free(g.w) && Math.hypot(g.w.x - h.x, g.w.y - h.y) < FNG.wolf.near && AI.clear(g.w, h.x, h.y);
    if (ok && AI.takeTurn(g.w)) { FNG_coil(g.w, h); P.go = null; P.next = FNG_r(...FNG.wolf.beat) * (n > 3 ? .75 : n < 2 ? 1.3 : 1); } else if (!ok || g.t < -.8) { P.go = null; P.next = .35; } return;
  }
  if ((P.next -= dt) > 0) return; const ready = P.all.filter(w => FNG_free(w) && Math.hypot(w.x - h.x, w.y - h.y) < FNG.wolf.near && AI.clear(w, h.x, h.y)); if (!ready.length || (n > 2 && ready.length < 2)) { P.next = .15; return; }
  const back = w => Math.abs(E.angDiff(h.facing, Math.atan2(w.y - h.y, w.x - h.x))); ready.sort((a, b) => back(b) - back(a)); const last = ready[0], first = ready[ready.length - 1];
  if (first !== last && back(first) < 1.9) { FNG_feint(first, h); P.go = { w: last, t: .3 }; } else P.go = { w: last, t: 0 };
}
/** wolf w runs in at hero h and snaps before his face: it means nothing, but that he looks */
function FNG_feint(w, h) { const a = w.ai; a.st = 'feint'; a.t = .62; FNG_tells(w, 'feint'); FNG_does(w, 'up', 1); }
/** wolf w goes down for its leap at hero h: a line on the floor to where he will be, that goes with him until the last FNG.wolf.lock seconds */
function FNG_coil(w, h) {
  const a = w.ai, K = FNG.wolf; a.st = 'coil'; a.t = K.warn; a.to = { x: h.x, y: h.y, z: 0, r: h.r || 5, h: 26 }; a.on = h; a.A = null; w.tok = true; w.facing = Math.atan2(h.y - w.y, h.x - w.x); FNG_does(w, 'coil', 0);
  a.tele = FX.telegraph({ shape: 'line', x: w.x, y: w.y, ang: w.facing, len: Math.min(K.reach, Math.hypot(h.x - w.x, h.y - w.y)) + 10, w: 13, dur: K.warn, owner: w }); FNG_tells(w, 'coil');
}
def('ai', 'wolf', { stops: FNG_stops, update(m, dt) {
  const a = m.ai, K = FNG.wolf; m.cool -= dt; if (!a.st) { a.st = 'rest'; a.t = FNG_r(1, 5); a.lie = Math.random() < .3 ? 1 : Math.random() < .3 ? 2 : 0; } const P = FNG_pack(m, dt); a.t -= dt; a.state = null;
  if (P.all[0] === m && !a.aware && FNG_roused(P.all, P, K, dt)) for (const w of P.all) if (!AI.aware(w, K.stirs + 8)) w.ai.aware = true; if (!AI.aware(m, K.wakes)) { FNG_rests(m, a, P, dt); return; } const h = P.prey || AI.target(m), dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1, toH = Math.atan2(dy, dx);
  if (a.st === 'rest' || a.st === 'cry') {   // it wakes: whoever leads throws its head up and howls, the others are up and away to either side
    if (!P.woke) { P.woke = true; P.next = 1.5; if (d > 44) { a.st = 'howl'; a.t = 1.1; FNG_tells(m, 'howl'); } else a.st = 'ring'; } else { a.st = 'ring'; a.t = FNG_r(0, .25); }
  }
  if (a.st === 'howl') { AI.move(m, [0, 0], dt); AI.face(m, toH, dt, 3); FNG_does(m, 'howl', clamp(1 - a.t / 1.1, 0, 1) * .8); if (a.t <= 0) a.st = 'ring'; return; }
  if (a.st === 'leap') {   // the engine has its body: the coil's last, the spring, its jaws, and down past him
    const Q = a.A, on = Q.update(dt), s = Q.rigState(); if (Q.beat === 'gather') { FNG_does(m, 'coil', 1); return; }
    m.canFly = m.leaping = true; FNG_does(m, 'leap', s.leap || .99); if (!a.sprung) { a.sprung = true; FNG_tells(m, 'spring'); }
    if (!a.hit && (Q.beat === 'bite' || Q.beat === 'land')) { a.hit = 1; const s1 = m.scale || 1, mx = m.x + Math.cos(m.facing) * 11 * s1, my = m.y + Math.sin(m.facing) * 11 * s1; FNG_tells(m, 'bite'); AI.strike(q => Math.hypot(q.x - mx, q.y - my) < (q.r || 5) + 8 && (q.z || 0) < 20, q => { if (FNG_throat(m, q)) a.hit = 2; }); }   // (hit: 1 its jaws have shut, 2 on somebody)
    if (on) return; m.canFly = m.leaping = false; m.z = 0; m.tok = false; a.A = null; a.st = 'land'; a.t = a.hit === 2 ? K.rest : K.open; m.vx = Math.cos(m.facing) * 74; m.vy = Math.sin(m.facing) * 74; m.cool = 1.2; P.next = Math.max(P.next, .5); return;
  }
  if (m.stunT > 0 && a.st !== 'coil') { AI.move(m, [0, 0], dt); if (a.flat && m.stunT > .32) FNG_does(m, 'down', 0); else { a.flat = false; FNG_does(m, 'up', 0); } return; }
  if (a.st === 'coil') {
    AI.move(m, [0, 0], dt); if (m.stunT > 0) { FNG_stops(m); m.cool = .8; return; } a.state = 'wind' /* not words */; const u = 1 - a.t / K.warn, q = a.on && a.on.alive && !a.on.dead ? a.on : h;
    if (a.t > K.lock) { const lx = clamp(q.vx || 0, -130, 130) * K.lead, ly = clamp(q.vy || 0, -130, 130) * K.lead; a.to.x = q.x + lx; a.to.y = q.y + ly; const w = Math.atan2(a.to.y - m.y, a.to.x - m.x); m.facing = E.approachAng(m.facing, w, dt * 9); if (a.tele) { a.tele.ang = w; a.tele.len = Math.min(K.reach, Math.hypot(a.to.x - m.x, a.to.y - m.y)) + 10; } }
    FNG_does(m, 'coil', u); if (a.t > K.lock) return;
    a.A = new E.Action('pounce', { body: m, to: a.to, rig: m.body.rig, map: ED.L.map, reach: K.reach, past: K.past, side: Math.random() < .5 ? 1 : -1 }); a.st = 'leap'; a.hit = 0; a.sprung = false; return;
  }
  if (a.st === 'land') { m.vx *= Math.exp(-5 * dt); m.vy *= Math.exp(-5 * dt); FNG_does(m, a.t > (a.hit === 2 ? K.rest : K.open) - .34 ? 'slide' : 'up', .3); if (a.t <= 0) { a.st = 'ring'; a.t = 0; } return; }
  if (a.st === 'feint') {
    FNG_does(m, 'up', 1); if (d > 25 && a.t > 0) { AI.move(m, [dx / d, dy / d], dt, 2); AI.face(m, toH, dt, 12); return; }
    a.st = 'snap'; a.t = .5; FNG_does(m, 'snap', 0); m.vx *= .2; m.vy *= .2; m.facing = toH; FNG_tells(m, 'snap'); return;
  }
  if (a.st === 'snap') { AI.move(m, [0, 0], dt); FNG_does(m, 'snap', 1 - a.t / .5); if (a.t <= 0) { a.st = 'off'; a.t = .5; } return; }
  if (a.st === 'nip') {
    AI.move(m, [0, 0], dt); const N = K.nip; a.state = a.t > 0 ? 'wind' : null; if (a.t > 0) { AI.face(m, toH, dt, 3); FNG_does(m, 'snap', (1 - a.t / N.wind) * .29); return; } FNG_does(m, 'snap', clamp(.3 - a.t / .4 * .7, 0, 1));
    if (!a.hit) { a.hit = 1; FNG_tells(m, 'bite'); m.vx += Math.cos(m.facing) * 90; m.vy += Math.sin(m.facing) * 90; AI.strike(q => E.inArc(m, m.facing, q, N.r - q.r + 2, .8), q => { if (dealDamage(q, { src: m, amount: m.dmg * .85, el: m.el, kb: 60, ang: angTo(m, q), tags: ['bite'] })) { onFoeHit(m, q); FNG_tells(m, 'teeth', lerp(m.x, q.x, .6), lerp(m.y, q.y, .6)); } }); }
    if (a.t < -.4) { a.st = 'off'; a.t = .5; m.tok = false; m.cool = 1 + Math.random(); } return;
  }
  // the ring: each to its place, by the way there is; its body the way it goes, its eyes on him
  const see = AI.clear(m, h.x, h.y), off = a.st === 'off' && a.t > 0; if (a.st === 'off' && !off) a.st = 'ring'; let dir, k, R0 = K.ring + 5 * Math.sin(m.ph * 3) + (off ? 14 : 0);
  if (!see || d > 128) { dir = AI.steer(m, h.x, h.y); k = 1.65; } else {
    const p = a.place === undefined ? toH + Math.PI : a.place; let x = h.x + Math.cos(p) * R0, y = h.y + Math.sin(p) * R0; for (let q = 0; q < 3 && !(MON_open(x, y) && ED.L.map.los(h.x, h.y, x, y)); q++) { R0 -= 9; x = h.x + Math.cos(p) * R0; y = h.y + Math.sin(p) * R0; }
    const px0 = x - m.x, py0 = y - m.y, l = Math.hypot(px0, py0) || 1; dir = [px0 / l, py0 / l]; if (d < R0 - 8) { dir[0] -= dx / d * .8; dir[1] -= dy / d * .8; const q = Math.hypot(...dir) || 1; dir = [dir[0] / q, dir[1] / q]; } k = off ? 1.4 : clamp(l / 17, .1, 1.5);   // (never through him: round)
  }
  AI.move(m, dir, dt, k); const v = Math.hypot(m.vx, m.vy); AI.face(m, v > 16 ? Math.atan2(m.vy, m.vx) : toH, dt, 9); FNG_does(m, 'up', see && d < 70 ? .55 : .15);
  if (see && d < K.nip.r + 3 && m.cool <= 0 && FNG_free(m) && AI.takeTurn(m)) { a.st = 'nip'; a.t = K.nip.wind; a.hit = 0; m.tok = true; m.facing = toH; a.tele = FX.telegraph({ shape: 'arc', x: m.x, y: m.y, r: K.nip.r, ang: toH, half: .7, dur: K.nip.wind, owner: m }); FNG_tells(m, 'feint'); }
} });
/** what is heard and seen as monster m does something, on every copy of a shared world (one of NET_MAKERS; x, y: where, if not where it is) */
const FNG_TELLS = {
  howl(m) { sfxAt('fng_howl', m, { far: 2 }); }, stir(m) { sfxAt('fng_snarl', m, { vol: .7, pitch: .72, far: 1.4 }); }, cry(m) { sfxAt('fng_howl', m, { far: 3.2, vol: .8, side: true }); }, feint(m) { sfxAt('fng_snarl', m, { vol: .7, pitch: 1.15 }); }, coil(m) { sfxAt('fng_snarl', m, { pitch: .9 }); }, bite(m) { sfxAt('hnd_bite', m); },
  snap(m) { sfxAt('hnd_bite', m, { vol: .8, pitch: 1.2 }); sfxAt('fng_bark', m, { vol: .7, pitch: .8 }); }, yelp(m) { sfxAt('fng_yelp', m, { vol: .55, pitch: .78 }); }, teeth(m, x, y) { P.impact(x, y, 9, 6, '#ffb08a'); },
  spring(m) { P.dust(m.x - Math.cos(m.facing) * 7, m.y - Math.sin(m.facing) * 7, 0, 5, { speed: 44 }); sfxAt('hnd_whoosh', m, { vol: .5, pitch: 1.3 }); }, throat(m, x, y) { P.impact(x, y, 17, 9, '#ffb08a'); shake(2.5); game.freeze(.04); },
  swat(m) { game.freeze(.05); shake(2); P.impact(m.x, m.y, m.z + 9, 10, '#fff2c4'); P.ring(m.x, m.y, 4, 22, '#fff2c4', .25); sfxAt('fng_yelp', m); },
  root(m) { sfxAt('fng_snort', m, { vol: .5 }); }, snort(m) { sfxAt('fng_snort', m); }, charge(m) { sfxAt('fng_squeal', m, { pitch: .62, vol: .8 }); shake(1.5); }, skid(m) { sfxAt('hnd_slide', m, { vol: .8, pitch: .8 }); }, squeal(m) { sfxAt('fng_squeal', m, { vol: .4, pitch: 1.15 }); }, tusks(m) { sfxAt('hnd_whoosh', m, { vol: .7, pitch: .8 }); },
  toss(m, x, y) { P.impact(x, y, 12, 10, '#fff2c4'); shake(4); game.freeze(.05); sfxAt('hnd_body_body', { x, y }); }, bowl(m, x, y) { P.impact(x, y, 10, 6, '#fff2c4'); sfxAt('hnd_body_body', { x, y }); }, crash(m) { sfxAt('fng_squeal', m); sfxAt('hnd_body_wall', m); shake(3); }
};
function FNG_tells(m, what, x = 0, y = 0) { if (m && Object.hasOwn(FNG_TELLS, what)) TRS_quiet(() => FNG_TELLS[what](m, x, y)); }
/** what is seen of it as it goes on, on every copy: what a hoof rakes up, what a run and a slide throw behind it */
function FNG_trails(m, dt) {
  const S = m.fngS, c = Math.cos(m.facing), s = Math.sin(m.facing), at = n => Math.random() < dt * n; if (S < FNG_IS.root || S > FNG_IS.skid) return;
  TRS_quiet(() => {
    if (S === FNG_IS.root) { if (!(m.fngU > .5) && at(9)) P.bits(m.x + c * 11, m.y + s * 11, 1, 1, ['#5a4a3a', '#3a2e28']); } else if (S === FNG_IS.paw) { if (at(16)) P.dust(m.x + c * 4, m.y + s * 4, 0, 1, { speed: 34 }); }
    else { const slides = S === FNG_IS.skid; if (at(slides ? 34 : 24)) P.dust(m.x - c * 8, m.y - s * 8, 0, 1, { speed: 40 }); if (slides && ED.L && ED.L.map && ED.L.map.floorAt(m.x, m.y) === 'ice' && at(30)) P.bits(m.x + c * 5, m.y + s * 5, 1, 1, ['#dff8ff', '#9fdfff']); if (!slides && (m.fngHoof = (m.fngHoof || 0) + dt) > .11) { m.fngHoof = 0; sfxAt('hnd_body_soft', m, { vol: .34, pitch: 1.5 }); } }
  });
}
/** its jaws are at hero q's throat: from behind, where he never saw it, it takes him off his feet */
function FNG_throat(m, q) {
  const back = Math.abs(E.angDiff(q.facing, Math.atan2(m.y - q.y, m.x - q.x))) > 1.9 || Math.abs(E.angDiff(q.facing, m.facing)) < 1.2; if (!dealDamage(q, { src: m, amount: m.dmg * 1.35, el: m.el, kb: back ? 170 : 120, ang: m.facing, knockdown: back, tags: ['bite'] })) return false;
  onFoeHit(m, q); FNG_tells(m, 'throat', q.x, q.y); return true;
}
/** asleep, or as good as: they lie in a ring, one sits up; now and then one gets up, noses about and lies down elsewhere; and their leader howls, if anybody is near enough to hear it */
function FNG_rests(m, a, P, dt) {
  const lead = P.all[0] === m; AI.move(m, [0, 0], dt); if (a.st !== 'rest' && a.st !== 'cry') { a.st = 'rest'; a.t = 2; }
  if (lead) { P.up = P.stir ? (P.up || 0) + dt : 0; if (P.stir && (P.growl = (P.growl || 0) - dt) <= 0) { P.growl = 3.4; FNG_tells(m, 'stir'); } }   // (somebody is near: their leader growls, and one after another their heads go up. He may still go round them)
  if (P.stir && P.up > P.all.indexOf(m) * .2) { a.st = 'rest'; a.t = Math.max(a.t, 1.2); if (a.lie > 1) a.lie = 0; FNG_does(m, 'rest', lead ? 5 : 4); return; }
  if (lead && (P.cry -= dt) <= 0) { P.cry = FNG_r(9, 16); const h = nearestHero(m.x, m.y), d = h ? Math.hypot(h.x - m.x, h.y - m.y) : 999; if (d > 170 && d < 460) { a.st = 'cry'; a.t = 2.5; FNG_tells(m, 'cry'); } }
  if (a.st === 'cry') { FNG_does(m, 'howl', clamp(1 - a.t / 2.5, 0, 1)); if (a.t <= 0) { a.st = 'rest'; a.t = FNG_r(3, 7); a.lie = 1; } return; }
  if (a.t > 0) { FNG_does(m, 'rest', lead && a.lie !== 3 ? 1 : a.lie); if (a.lie === 3) AI.idle(m, dt); return; }
  a.lie = a.lie === 3 ? (Math.random() < .4 ? 2 : 0) : Math.random() < .35 ? 3 : a.lie; a.t = a.lie === 3 ? FNG_r(2, 4) : FNG_r(5, 12);
}
/** a blow has met wolf m: in the air it is thrown on its back, and lies there a moment */
function FNG_swat(m, hit) {
  FNG_felt(m, hit); if (!m.leaping || !((hit.kb || 0) > 12 || hit.crit)) { const P = FNG_pack(m); if (!(game.time - P.yelpT < 1.5)) { P.yelpT = game.time; FNG_tells(m, 'yelp'); } return; }   // (one of them cries out, not each at every blow; and deeper than his hound does)
  const ang = hit.ang !== undefined ? hit.ang : hit.src ? angTo(hit.src, m) : m.facing + Math.PI;
  FNG_stops(m); m.z = Math.max(m.z, 5); m.vz = 95; m.air = true; m.vx = Math.cos(ang) * 135; m.vy = Math.sin(ang) * 135; m.kbT = .3; m.stunT = 1.25; m.ai.flat = true; m.fngK = 1.2; FNG_tells(m, 'swat');
}
const FNG_WOLVES = ['grey', 'brown', 'black', 'white'].map(c => { const q = E.BEASTS.wolf.coats[c], o = {}; for (const k of ['coat', 'back', 'under', 'mask', 'ear', 'low', 'paw', 'muzzle', 'tip', 'eye']) o[k] = q[k]; return o; });
const FNG_theme = () => (ED.L && ED.L.theme ? ED.L.theme.id : null);
/** which coat a pack has, by where it lives: one that is seen there as well as a husk is (tools/hands/fangs.mjs holds them to that). White in the frost, black over the bright clouds, brown among spores and bones; grey else, in the dark of the abyss above all, where a black one is nothing but
 *  two eyes */
const FNG_coat = theme => (theme === 'frost' ? 3 : theme === 'sky' ? 2 : theme === 'fungal' || theme === 'ossuary' ? 1 : 0);
def('archetypes', 'wolf', { name: TX('monster.wolf.name'), tags: ['beast', 'melee'], minDepth: 4, weight: 6, noPack: true, herd: [3, 5], fngPack: true, hp: 25, dmg: 11, speed: 62, r: 6, xp: 14, head: 19, mass: .9, get corpseT() { return TUNE.corpseTime; },
  body: m => FNG_body(m, { kind: 'wolf' }), get palettes() { return [FNG_WOLVES[FNG_coat(FNG_theme())]]; }, elKeys: ['back', 'tip', 'eye'], ai: 'wolf', net: FNG_NET, draw: FNG_draw,
  onSpawn(m) { m.noGore = true; FNG_does(m, 'rest', 0); m.onBeforeHit = (hit, amt) => (m.leaping && heroOf(hit.src) ? amt * FNG.wolf.swat : amt); }, react: FNG_swat, onDie(m, hit) { FNG_felt(m, hit || {}); FNG_falls(m); }, netDie(m) { FNG_falls(m); } });
/** the side it lies on, once it is thrown over */
const FNG_side = m => ((m.ph || 0) > Math.PI ? 'left' : 'right');
/** one dies, on every copy */
function FNG_falls(m) { const wolf = m.kind === 'wolf', C = m.body.rig.C; m.leaping = false; m.canFly = false; if (FNG_FLUNG.has(m.fngAct)) m.fngLies = FNG_side(m); TRS_quiet(() => { P.bits(m.x, m.y, 8, 7, [C.coat, C.back || C.coat, '#7a1a24']); P.dust(m.x, m.y, 0, 4, { speed: 30 }); }); sfxAt(wolf ? 'fng_yelp' : 'fng_squeal', m, { pitch: wolf ? .72 : .8 }); }

/* ---------- the boar ---------- */
/** is there floor to run on from (x, y) that way, so far: nothing but floor (over: a pit counts as an end) */
function FNG_run(x, y, ang, far) { const M = ED.L.map, c = Math.cos(ang), s = Math.sin(ang); for (let d = 8; d <= far; d += 8) if (!M.walkable(Math.floor((x + c * d) / T16), Math.floor((y + s * d) / T16))) return d - 8; return far; }
def('ai', 'boar', { stops: FNG_stops, update(m, dt) {
  m.rams = false; const a = m.ai, K = FNG.boar, h = AI.target(m), dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1, toH = Math.atan2(dy, dx); m.cool -= dt; if (!a.st) { a.st = 'root'; a.t = FNG_r(1, 4); a.nose = 0; } if (a.st === 'ring') a.st = 'trot'; a.t -= dt; a.state = null;   // (ring: FNG_stops's word for up and about)
  if (!a.aware && FNG_roused([m], a, K, dt)) AI.aware(m, K.stirs + 8); if (!AI.aware(m, K.wakes)) {
    const q = a.stir; if (q) { if (!a.head) FNG_tells(m, 'root'); a.head = true; AI.move(m, [0, 0], dt); AI.face(m, Math.atan2(q.y - m.y, q.x - m.x), dt, 1.6); FNG_does(m, 'up', 0); return; } a.head = false;   // (its head comes up, and round to him)
    if (a.st !== 'root') { a.st = 'root'; a.t = 1; } if (a.t <= 0) { a.nose = (a.nose + 1 + (Math.random() * 2 | 0)) % 3; a.t = FNG_r(2, 4.5); if (a.nose === 0) FNG_tells(m, 'root'); }
    if (a.nose === 2) { AI.idle(m, dt); FNG_does(m, 'up', 0); } else { AI.move(m, [0, 0], dt); FNG_does(m, 'root', a.nose); } return;
  }
  if (a.st === 'root') { a.st = 'trot'; a.t = 0; m.cool = Math.max(m.cool, .5); FNG_tells(m, 'snort'); }
  if (a.st === 'charge' || a.st === 'skid') { FNG_runs(m, a, K, dt); return; }
  if (a.st === 'crash') {   // its skull has met the wall: it sits, gets up, and reels
    m.vx *= Math.exp(-7 * dt); m.vy *= Math.exp(-7 * dt); const t = K.reel - a.t; if (t < .85) FNG_does(m, 'crash', t / 1.1); else FNG_does(m, 'reel', 0); if (a.t <= 0) { a.st = 'trot'; m.tok = false; m.cool = .9; } return;
  }
  if (m.stunT > 0 && a.st !== 'paw') { AI.move(m, [0, 0], dt); if (a.flat && m.stunT > .32) FNG_does(m, 'down', 0); else { a.flat = false; FNG_does(m, 'up', 0); } return; }
  if (a.st === 'gore') {
    AI.move(m, [0, 0], dt); const G = K.gore, t = -a.t; if (a.t > 0) { a.state = 'wind'; AI.face(m, toH, dt, 2.5); FNG_does(m, 'gore', (1 - a.t / G.wind) * .283); return; } FNG_does(m, 'gore', Math.min(.999, .283 + t / .43 * .717));
    if (!a.hit) { a.hit = new Set(); m.vx += Math.cos(m.facing) * 80; m.vy += Math.sin(m.facing) * 80; FNG_tells(m, 'tusks'); AI.strike(q => E.inArc(m, m.facing, q, G.r - q.r + 3, .85), q => FNG_tosses(m, q, 1.1, m.facing, 120)); }
    if (t > .43) { a.st = 'trot'; m.tok = false; m.cool = Math.max(m.cool, .7); a.gored = 1.4; } return;
  }
  if (a.st === 'paw') {   // head down, a hoof at the floor, the lane it will take before it
    AI.move(m, [0, 0], dt); if (m.stunT > .25) { FNG_stops(m); a.st = 'trot'; m.cool = 1; return; } a.state = 'wind'; FNG_does(m, 'paw', 0);
    if (a.t > K.lock) { m.facing = E.approachAng(m.facing, Math.atan2(dy + (h.vy || 0) * .22, dx + (h.vx || 0) * .22), dt * 3.6); if (a.tele) { a.tele.ang = m.facing; a.tele.len = Math.min(K.far, d + K.over); } }
    if (a.t <= 0) { a.st = 'charge'; a.way = m.facing; a.v = 60; a.gone = 0; a.len = Math.min(K.far, d + K.over); a.hit = new Set(); a.met = new Set(); FNG_tells(m, 'charge'); } return;
  }
  // it trots off for a run, or comes for one; close by it uses its tusks
  a.gored = (a.gored || 0) - dt; const see = AI.clear(m, h.x, h.y), ahead = Math.abs(E.angDiff(m.facing, toH)), shown = FNG_shown(m, h, 20); m.canFly = m.leaping = false;
  if (d < K.gore.r + 4 && a.gored <= 0 && ahead < .9 && !h.dead && AI.takeTurn(m)) { a.st = 'gore'; a.t = K.gore.wind; a.hit = null; m.tok = true; a.tele = FX.telegraph({ shape: 'arc', x: m.x, y: m.y, r: K.gore.r, ang: m.facing, half: .8, dur: K.gore.wind, owner: m }); FNG_tells(m, 'snort'); return; }
  if (m.cool <= 0 && see && shown && d > K.from && d < K.far - 30 && ahead < .7 && !h.dead && FNG_run(m.x, m.y, toH, d - 8) >= d - 16 && AI.takeTurn(m)) { a.st = 'paw'; a.t = K.aim; m.tok = true; a.tele = FX.telegraph({ shape: 'line', x: m.x, y: m.y, ang: toH, len: Math.min(K.far, d + K.over), w: 17 * (m.scale || 1), dur: K.aim, owner: m }); FNG_tells(m, 'snort'); return; }
  let dir = [0, 0], k = 1; if (!see || !shown || d > 130) dir = AI.steer(m, h.x, h.y); else if (d < 78 && m.cool < 1.2) {   // (room: away, by the side that is longer open)
    if (!(a.roomT > game.time)) { a.roomT = game.time + .7; let bs = -1; for (const q of [0, .7, -.7, 1.4, -1.4, 2.1, -2.1]) { const w = toH + Math.PI + q, l = FNG_run(m.x, m.y, w, 72) - Math.abs(q) * 9 - (FNG_shown({ x: m.x + Math.cos(w) * 44, y: m.y + Math.sin(w) * 44 }, h, 20) ? 0 : 50); if (l > bs) { bs = l; a.room = w; } } } dir = [Math.cos(a.room), Math.sin(a.room)]; k = 1.7;
  } else k = 0;
  AI.move(m, dir, dt, k); const v = Math.hypot(m.vx, m.vy); AI.face(m, k && v > 10 ? Math.atan2(m.vy, m.vx) : toH, dt, 4.2); FNG_does(m, 'up', 0);
} });
/** a boar runs, or slides on once it would stop: at a hero, through its own side, into walls and things, over the edge */
function FNG_runs(m, a, K, dt) {
  const M = ED.L.map, c = Math.cos(a.way), s = Math.sin(a.way), slides = a.st === 'skid', ice = M.floorAt(m.x, m.y) === 'ice'; m.rams = true; m.easeT = game.time + .3; a.v = slides ? Math.max(0, a.v - (ice ? K.ice : K.slide) * dt) : Math.min(K.run, a.v + 1100 * dt); const v = a.v * statusSpeed(m); a.gone += v * dt; m.facing = a.way; m.vx = c * v; m.vy = s * v; m.traction = 1;
  FNG_does(m, slides ? 'skid' : 'charge', 0); if (v > 60) m.kbT = Math.max(m.kbT, .06);   // (kbT: it goes over a lip as whatever is thrown does, and does not stop at it. rams: one it cannot hurt now is no post to it: it goes by him, and as it stops they are eased apart)
  if (v > 80) {
    AI.strike(q => Math.hypot(q.x - m.x, q.y - m.y) < m.r + q.r + 4 && (q.z || 0) < 13, q => { const side = E.angDiff(a.way, angTo(m, q)) > 0 ? 1 : -1; FNG_tosses(m, q, slides ? 1 : 1.55, a.way + side * .5, 135); }, a.hit);
    eachEnemy('hero', m.x, m.y, m.r + 5, u => { if (u === m || a.met.has(u) || u.boss) return; a.met.add(u); const side = E.angDiff(a.way, angTo(m, u)) > 0 ? 1 : -1; knock(u, a.way + side * 1.1, 200, 90); u.kbT = .3; u.stunT = Math.max(u.stunT || 0, .5); FNG_tells(m, 'bowl', u.x, u.y); });
    eachThing(m.x, m.y, m.r + 3, t => { if (a.met.has(t) || t.solid) return; a.met.add(t); hitThing(t, bodyHit({ src: m, amount: m.dmg, el: 'phys', kb: 200, ang: a.way })); });   // (barrels, pots, eggs: it goes through them)
    const t = foeThing(m, c, s, 4), wall = !t && M.solidAt(m.x + c * (m.r + 5), m.y + s * (m.r + 5)); if (t || wall) { FNG_crash(m, a, K, t); return; }
  }
  if (!slides && (a.gone > a.len || (ice && a.gone > a.len * .7))) { a.st = 'skid'; FNG_tells(m, 'skid'); } if (slides && a.v < 8) { a.st = 'trot'; m.tok = false; m.cool = FNG_r(1.3, 2.3); a.t = 0; }
}
/** its tusks have hero q: up he goes */
function FNG_tosses(m, q, k, ang, up) { if (!dealDamage(q, { src: m, amount: m.dmg * k, el: m.el, kb: 230, ang, up, knockdown: true, tags: ['tusk'] })) return false; onFoeHit(m, q); FNG_tells(m, 'toss', q.x, q.y); return true; }
/** into a wall, or a thing that stands (t), head first */
function FNG_crash(m, a, K, t) {
  const hard = a.v, by = foeCredit(m); a.st = 'crash'; a.t = K.reel; a.v = 0; a.hit = null; foeCrash(m, { into: t ? 'thing' : 'wall', who: t || null, by: null, ang: a.way, speed: hard, own: { src: by, amount: m.maxHp * .14, el: 'phys', kb: 0, noNumber: true, tags: ['body'] }, hit: { src: m, amount: m.dmg * 2, el: 'phys', kb: 200, ang: a.way }, keep: -.2 });
  if (!m.alive) return; if (m.act || m.air) { m.fngS = FNG_IS.up; return; } applyStatus(m, 'vuln'); if (m.st.vuln) m.st.vuln.t = Math.max(m.st.vuln.t, K.reel); m.kbT = 0; m.fngFrom = 0; m.fngK = 1; FNG_does(m, 'crash', 0); FNG_tells(m, 'crash'); MON_say(m, CAPS(TX('bestiary.dazed')), '#ffd36a');
}
const FNG_BOARS = ['brown', 'black'].map(c => { const q = E.BEASTS.boar.coats[c], o = {}; for (const k of ['coat', 'back', 'under', 'ear', 'low', 'muzzle', 'nose', 'crest', 'tip', 'eye']) o[k] = q[k]; return o; });
/** and of a boar: dark where the floor is pale; a russet on dark stone and on earth, where a dark one is a hole in the floor until it moves, and there a tawny one too, but in the mine, whose floor is as tawny */
const FNG_RUSTY = [{ coat: '#8a5334', back: '#46281a', under: '#9c6a48', ear: '#5e3622', low: '#4a2e20', muzzle: '#946040', nose: '#b87e6c', crest: '#2e1a12', tip: '#2e1a12', eye: '#140c0c' }, { coat: '#94704c', back: '#4c3624', under: '#ac8862', ear: '#5e4530', low: '#4e3a2a', muzzle: '#a07c58', nose: '#c08a7c', crest: '#2e2018', tip: '#2e2018', eye: '#140c0c' }];
const FNG_hides = theme => (['frost', 'sky', 'ruins', 'aqueduct'].includes(theme) ? FNG_BOARS : theme === 'mine' ? [FNG_RUSTY[0], FNG_BOARS[1]] : FNG_RUSTY);
def('archetypes', 'boar', { name: TX('monster.boar.name'), tags: ['beast', 'melee', 'heavy'], minDepth: 6, weight: 4, noPack: true, herd: [1, 2], hp: 84, dmg: 16, speed: 36, r: 8, xp: 30, head: 19, mass: 2.3, armor: 6, get corpseT() { return TUNE.corpseTime; },
  body: m => FNG_body(m, { kind: 'boar', size: 1.12 }), get palettes() { return FNG_hides(FNG_theme()); }, elKeys: ['back', 'crest', 'eye'], ai: 'boar', net: FNG_NET, draw: FNG_draw,
  onSpawn(m) { m.noGore = true; FNG_does(m, 'root', 0); }, react(m, hit) { FNG_felt(m, hit); if (Math.random() < .3) FNG_tells(m, 'squeal'); }, onDie(m, hit) { FNG_felt(m, hit || {}); FNG_falls(m); }, netDie(m) { FNG_falls(m); } });

/* ---------- where they live ---------- */
/** which of them the planned depths have: [kind, how many], a den each. The fifth, the tenth and the fifteenth are their bosses' */
const FNG_DENS = { 4: [['wolf', 3]], 6: [['wolf', 4], ['boar', 1]], 7: [['boar', 1]], 8: [['boar', 2]], 11: [['wolf', 4], ['wolf', 3]], 12: [['wolf', 4]], 13: [['boar', 2]], 14: [['boar', 1], ['wolf', 3]] };
/** a place for a den, r wide: open floor all round, away from where he lands and from the waystone, off everybody else's; a boar's has a run (the longer the better). [x, y], or null */
function FNG_den(L0, R, kind, W) {
  const m = L0.map; let best = null, bs = 0; const others = ED.foes.map(q => [q.homeX === undefined ? q.x : q.homeX, q.homeY === undefined ? q.y : q.homeY]);
  for (let k = 0; k < 220; k++) {
    const cx = R.int(2, L0.w - 3), cy = R.int(2, L0.h - 3), x = (cx + .5) * T16, y = (cy + .5) * T16; if (!m.walkable(cx, cy) || Math.hypot(x - L0.start.x, y - L0.start.y) < 190 || Math.hypot(x - L0.exit.x, y - L0.exit.y) < 90 || W.off(x, y) < 0) continue;
    if (L0.rooms.some(r => r.kind === 'arena' && r.ir && Math.hypot(cx - r.ix, cy - r.iy) < r.ir + 2)) continue; let room = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (m.walkable(cx + i, cy + j) && !BOT_BAD_FLOOR[m.floorTags[(cy + j) * L0.w + cx + i]]) room++; if (room < 17) continue;
    const near = Math.min(400, ...others.map(q => Math.hypot(q[0] - x, q[1] - y))), run = kind === 'boar' ? Math.max(...[0, .785, 1.57, 2.356].map(a => FNG_run(x, y, a, 160) + FNG_run(x, y, a + Math.PI, 160))) / 200 : 1, off = W.off(x, y), s = room / 25 * clamp(near / 110, .1, 1.3) * run * (off < 26 ? 1 : .3) * R.range(.8, 1.2); if (s > bs) { bs = s; best = [x, y]; }
  }
  return best;
}
/** a den of n of a kind at (x, y): lying in a ring, their heads out; lead: a champion among them */
function FNG_settle(L0, R, kind, n, x, y, lead) {
  const id = ++spawnPack.n, out = [], coat = R.pick(REG.archetypes[kind].palettes); n = TUNE.fangs > 0 ? Math.max(1, Math.round(n * TUNE.fangs)) : 0;
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + R.range(-.3, .3), d = n < 2 ? 0 : kind === 'wolf' ? R.range(15, 25) : R.range(24, 40), px0 = x + Math.cos(a) * d, py0 = y + Math.sin(a) * d, ok = L0.map.walkable(Math.floor(px0 / T16), Math.floor(py0 / T16)), dark = (L0.mechs || []).includes('dark'), pal = shiftPal(coat, (L0.hue || 0) * .6); if (dark) pal.eyeGlow = '#ffd24a';
    const m = spawnMonster(kind, ok ? px0 : x + i * 3, ok ? py0 : y, { instant: true, rng: R, elite: lead && !i ? 1 : 0, pal }); if (!m) continue; m.pack = id; if (!i) m.packLead = true; m.homeX = m.x; m.homeY = m.y; m.facing = a + R.range(-.6, .6); m.body.update(0, m); out.push(m);
  }
  return out;
}
def('placers', 'fangs', { place(L0, R) {
  if (!L0.exit || (L0.rec && L0.rec.boss)) return; const depth = L0.depth || 1, W = TRS_way(L0); let dens = FNG_DENS[depth]; if (depth > PLANNED) { dens = []; if (R.chance(TUNE.fangOdds)) dens.push(['wolf', R.int(3, 5)]); if (R.chance(TUNE.fangOdds * .8)) dens.push(['boar', R.int(1, 2)]); } if (!dens || !(TUNE.fangs > 0)) return;
  for (const [kind, n] of dens) { const at = FNG_den(L0, R, kind, W); if (at) FNG_settle(L0, R, kind, n, at[0], at[1], depth > 7 && R.chance(.3)); }
} });
/* ---------- had by him: for the finishers and the throw (23-executions.js), where they are there ---------- */
if (REG.finishers && typeof EXE_BEASTS !== 'undefined' && typeof EXE_moves === 'function' && typeof EXE_sends === 'function' && typeof EXE_round === 'function' && typeof EXE_worn === 'function') {
  const over = m => FNG_side(m), wolfish = m => (m.mass || 1) < 1.5; EXE_BEASTS.beast = true; for (const id of ['edge', 'works', 'shatter']) if (REG.finishers[id]) REG.finishers[id].bodies = REG.finishers[id].bodies.concat('beast');
  for (const id of ['edge', 'works']) if (REG.finishers[id]) REG.finishers[id].wear = Object.assign({}, REG.finishers[id].wear, { beast: () => ({ air: true, flail: true }) });
  FNG_wear({ reeling: (m, u) => (u > .9 ? { snarl: 1 } : wolfish(m) ? { sit: 1, dizzy: .8 } : { dizzy: 1 }), collared: (m, u) => ({ hurt: true, hitK: .4, hitFrom: 0, dizzy: 1 - u }), grabbed: m => (m.z < 7 ? { hurt: true, hitK: .5, dizzy: .4 } : { borne: 'over', facing: m.facing + Math.PI / 2 * clamp((m.z - 7) / 10, 0, 1) }), aloft: m => ({ borne: 'over', snarl: .6, facing: m.facing + Math.PI / 2 }),   // (across his two hands)
    hurled: () => ({ air: true, flail: true }), finished: (m, u) => EXE_worn(m, 'beast', u) });
  // the scruff: it is turned to him by the skin of its neck, and goes round him once, further out and higher the faster it goes; let go of, it is on its way
  EXE_moves('fngScruff', [['grip', .2], ['swing', .4], ['strike', .1], ['recover', .2]], A => {
    const at = -A.big - 8, turn = u => TAU * Math.pow(u, 1.55) - .5 * Math.sin(Math.PI * Math.min(1, u * 2.2)) * (u < .46 ? 1 : 0);
    return { him: c => { const g = E.ease.outQuad(clamp(c / .8, 0, 1)), F = A.from; return c < 1 ? [lerp(F[0], at, g), lerp(F[1], 0, g), lerp(F[2], 0, g), F[3] * (1 - g)] : [at, 0, 0, c < 2 ? turn(c - 1) : .25 * E.ease.outQuad(clamp(c - 2, 0, 1))]; },
      it: c => { if (c < 1) { const g = E.ease.inOut(clamp(c * 1.3 - .2, 0, 1)); return [0, 0, 0, A.f1 + E.angDiff(A.f1, Math.PI) * g]; } const u = Math.min(1, c - 1), a = turn(u), R0 = lerp(-at, -at + 5, u); return [at + Math.cos(a) * R0, Math.sin(a) * R0, 9 * E.ease.outQuad(Math.min(1, u * 1.5)), a + Math.PI]; } };
  }, (A, c) => [{ hold: c > .35 && c < 2.05 ? [c < 1 ? lerp(7, 11, c) : 11, c < 1 ? 11 : lerp(12, 16, Math.min(1, c - 1)), 1.6, 3] : null, crouch: c > .2 && c < 1.35, twoHand: true, expr: c < 1.4 ? 'angry' : 'shout', attack: c >= 2.05 ? E.move('slash', clamp((c - 2.05) / 1.9, 0, .999), 'recover') : null }, {}], 2);
  def('finishers', 'scruff', { pair: 'fngScruff', kicks: true, bodies: ['beast'], kinds: ['wolf'], quick: 1.2, sounds: [['hnd_whoosh', 1], ['fng_yelp', .9]], fits(h, m, at) { const q = at.frozen ? null : EXE_sends(h, m, at); return at.frozen ? null : { k: 6 + (q ? q.n : 0), o: { dir: q ? q.a : at.ang }, far: 92 }; },
    wear: { beast: (m, u) => (u < .2 ? { hurt: true, hitK: .4, dizzy: .5 } : { air: true, buck: .8, snarl: 1 }) } });
  // one more spring in it, over him as he ducks, and his blade goes along the length of its belly
  EXE_moves('fngUnder', [['gather', .22], ['spring', .18], ['strike', .12], ['falls', .22], ['recover', .2]], A => ({ him: [[0, null], [1, [-A.big - 15, 0, 0, 0], E.ease.outQuad], [2, [-A.big - 13, 0, 0, 0]], [3, [-A.big - 8, 0, 0, 0]], [5, [-A.big - 7, 0, 0, 0]]],
    it: c => { const f = A.f1 + E.angDiff(A.f1, Math.PI) * E.ease.outQuad(clamp(c / .7, 0, 1)); if (c < 1) return [2 * c, 0, 0, f]; const u = clamp((c - 1) / 2.7, 0, 1); return [lerp(2, -A.big - 36, u), 3 * u, 21 * Math.sin(Math.PI * Math.pow(u, .82)), Math.PI + .5 * Math.max(0, u - .5)]; } }),
  (A, c) => [{ attack: c < 1.6 ? E.move('rising', clamp((c - .4) / 1.2, 0, 1), 'wind') : c < 2.6 ? E.move('rising', clamp(c - 1.6, 0, 1)) : E.move('rising', clamp((c - 2.6) / 2, 0, 1), 'recover'), crouch: c > .5 && c < 2.5, expr: c < 1.6 ? 'angry' : 'shout' }, {}]);
  def('finishers', 'under', { not: ['codex'], pair: 'fngUnder', bodies: ['beast'], kinds: ['wolf'], quick: 1.2, until: 'recover', sounds: [['slash2', 1], ['hnd_blade_out', .7], ['fng_yelp', 1, .85]], fits: (h, m, at) => (at.frozen || at.arms === 'bare' ? null : { k: at.whole ? 8 : 6.5 }),
    wear: { beast: (m, u) => (u < .23 ? { gather: 1, snarl: 1 } : u < .56 ? { leap: clamp((u - .23) * 1.7, .02, .6), air: true } : { air: true, flail: true }) } });
  // by the tusks: he has its head, goes round with it, and over it goes
  EXE_moves('fngTusks', [['grip', .2], ['wrench', .34], ['strike', .1], ['recover', .24]], A => { const s = (A.other.ph || 0) > Math.PI ? 1 : -1, at = -A.big - 12, w = c => E.ease.inOut(clamp((c - 1.1) / .9, 0, 1)); A.sd = s;
    return { him: c => { const g = E.ease.outQuad(clamp(c / .8, 0, 1)), F = A.from, k = w(c); return c < 1 ? [lerp(F[0], at, g), lerp(F[1], 0, g), lerp(F[2], 0, g), F[3] * (1 - g)] : [lerp(at, at + 5, k), 9 * s * k, 0, -.75 * s * k]; }, it: c => { const g = E.ease.outQuad(clamp(c * 1.2, 0, 1)), k = w(c); return [2 * k, -3 * s * k, 8 * Math.sin(Math.PI * Math.pow(k, 1.3)), A.f1 + E.angDiff(A.f1, Math.PI) * g + .5 * s * k]; } }; },
  (A, c) => { const k = E.ease.inOut(clamp((c - 1.1) / .9, 0, 1)), strain = c > .7 && c < 1.9 ? Math.sin(c * 40) * .4 : 0; return [{ hold: c > .3 && c < 3.2 ? [lerp(9, 10, k) + strain, lerp(10, 3.5, k) + 9 * Math.sin(Math.PI * k), 4.4, 5] : null, crouch: (c > .25 && c < 1.35) || (c > 1.75 && c < 3.4), expr: c < 1 ? 'angry' : 'shout' }, {}]; });
  def('finishers', 'tusks', { pair: 'fngTusks', bodies: ['beast'], kinds: ['boar'], quick: 1.15, until: 'recover', shake: 6, clean: true, sounds: [['hnd_body_stone', 1, .8], ['fng_squeal', 1, .9]], fits: (h, m, at) => (at.frozen ? null : { k: 7 }), strike(x) { P.dust(x.m.x, x.m.y, 0, 14, { speed: 80 }); P.ring(x.m.x, x.m.y, 6, 38, '#e8d8b0', .35); EXE_round(x, 38, .6, { kb: 170, up: 60, tags: ['aoe', 'body'] }); },
    wear: { beast: (m, u) => (u < .24 ? { snarl: 1, charge: .8 } : { down: clamp((u - .28) / .3, 0, 1), lie: over(m), hurt: false }) } });
}
netFile({ makers: { FNG_tells: [() => FNG_tells, f => { FNG_tells = f; }] } });
window.__edFangs = { FNG, IS: FNG_IS, body: FNG_body, does: FNG_does, pack: FNG_pack, lone: FNG_lone, coil: FNG_coil, feint: FNG_feint, settle: FNG_settle, den: FNG_den, DENS: FNG_DENS, WOLVES: FNG_WOLVES, BOARS: FNG_BOARS, RUSTY: FNG_RUSTY, coat: FNG_coat, hides: FNG_hides, shown: FNG_shown };
