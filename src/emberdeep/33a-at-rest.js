/* =============================================================================
 * AT REST: packs that are not waiting for him, and a Warden laid down (docs/HANDOFF-HANDS.md, B5; DESIGN.md, Hands: packs at rest)
 * The first quiet second of a depth: he comes round a corner and somebody plays a lute. They do not know of him yet, and it must be seen at a glance, at a run. A gift, never a demand: whoever runs in fights them as
 * any other pack, and has seen them start up; whoever goes softly has them one by one.
 *
 * 1. WHO AND WHERE (the placer 'rest', the last of its lot)
 *   TUNE.restShare of a depth's packs, by all its packs: foes that stand there already, laid down near where they stood: none more, none fewer, as strong and as full of loot as they were. Depths 1 and 2 have one for sure, a
 *   fire, where the first pack is met (early: along the way, and where the title does not cover it), on the picture of whoever goes straight through (g.must: where no pack stands so, one from further off). Never a rare's pack nor a boss, never one a part has given something to do (m.act) or whose kind says noPack, and none that stands by
 *   a rune circle: that crowd is there to be led into it. A pack that a cage hangs over (48b-hands-b.js) has its fire right under it: a blow at the ring, off to a side, brings it down on all who sit there. Each has a place of its own, open, beside the way and seen from it (RST_worth), off the landing and the waystone, no watch's light on the landing, and where no tide comes.
 *   How many: about four in a depth of seventeen packs, or as many as the level's recipe says (rec.rest: a level laid out by hand has one, where its first pack is met, or none). None with the moves off, in a race's round, in versus, a clip or a moment (mayPlace)
 *
 * 2. THE CAMPS   def('camps', id, { share, may(g), lay(L0, R, g, W), first(P) })
 *     share     how often it is dealt, by weight among those a pack may have;  may(g): is it one for this pack (g: its foes)
 *     lay       finds room and puts each there with RST_put (or RST_bed, RST_guard): true, or false where there is none, and the next kind is tried. R: the placer's stream; W: TRS_way's answer. Room: RST_spot (open floor so far
 *               round), RST_wall (a stretch of wall that stands high in every view), RST_near (the free place nearest to an angle and a distance). Nothing in it may ask how it is looked at: every copy of a shared world lays the same
 *     first(P)  [m, how]: one of them who has something to do as they wake: 'kick' (the fire), 'flip' (the table)
 *     fire (logs, a lute, a tale, a mug, one on watch), beds (blankets round embers), cards (knights and their like at a table), wall (bones slumped along it), heap (slimes, crawlers: all in a pile), vigil (cultists and monks round
 *     candles), roost (bats under a wall's lip)
 *   A pack at rest is P: { kind, x, y, all (its foes), lvl (what it has noticed, 0 to 1), st (0 calm, 1 stirred, 2 up), at (what they look at), fire, table, candles, first and by (who woke first, and by whom), woke (when), rose (one finished getting up) }, in
 *   L0.RST.packs. One of it has m.RST: { P, as (its way), x, y, f (where and how it lay), laid (what lies by it) }
 *
 * 3. THE WAYS    def('rests', id, { on, asleep, watch, eyes, rig | blob | crawler, hears })
 *     on        'seat', 'floor', 'lies', 'wall', or left out: on its feet. It says how it starts up, and which silent kill is its (23-executions.js)
 *     asleep    it hears a quarter less and sees nothing; anybody may be behind it. Its eyes are out till it wakes
 *     watch     it holds a light and turns; its cone is drawn on the floor.  eyes: [how far, how wide] for whoever else is awake: who looks into a fire sees little beside it
 *     rig, blob, crawler (m, t, P) -> the words of that kind of body (t: its own seconds);  hears(m, P, q, dt): what is heard of it each step while he is near and all is calm
 *
 * 4. WHAT THEY NOTICE
 *   They have one mind, P.lvl. A step of his is heard as far as RST_loud(h): nothing at 50 units a second and less, TUNE.restEar at a run, up to 1.4 times that at a sprint or in a roll; the nearer the faster it wakes them. The watch
 *   sees TUNE.restEye, in a line, half as far one with the boon of dusk; that takes a moment (RST.rush). At .3 they stir: heads turn, the lute stops, '?'. At 1 they are up. Let be, they forget.
 *   RST_noise(x, y, far) a noise that wakes, by how near it is: blows, blasts;  RST_noise(x, y, far, 0) a clatter: they look there, and nobody gets up for it: a bolt on stone, what breaks, a light thrown down. makeNoise's
 *   (23-executions.js) reaches them by m.hear. A keg in their fire goes off, and one that flies at them they look up at. With no hero within RST.near they hear and see nothing; further off than any picture shows (RST.out) they have no step at all (RST_away).
 *
 * 5. STARTING UP   the act 'startles', half a second (RST_UP: a word and its seconds for each way; TUNE.restUp), the ones further off a moment later: thrown up off the log with arms flung, a blade snatched from the floor, bones jerked
 *   upright, a boot into the fire (it burns low from then on), the table heaved over, the heap flying apart. Then they are awake and fight as any pack. A blow on one at rest or on its way up does TUNE.restHit times as much, and wakes all, a ward's too that lets nothing
 *   of it through; and so does what strikes no blow, but frightens one or has him off his place (RST.shift).
 *
 * 6. TAKEN   the use button's silent kill (exeKind): from any side one that sleeps, from behind the others, persons alone; by how it lies (the finishers 'seated' and 'sleeper'). It wakes nobody who does not see him. A pack that is gone before
 *   any of it was on its feet leaves what a Warden's tithe is, for each hero (TUNE.restSpoils), and its fire, which nobody has kicked, is his to rest by. A chest beside them, and they lie rather where one stands, wakes them if it is
 *   kicked or struck open; held, its lid goes up unheard (54-treasure.js, a lid lifted). The plain autopilot takes none, and on touch his blade does not strike at them by itself.
 *
 * 7. HIS OWN STEPS   near them each step of a run sends its ring over the floor, as far as it is heard; unheard he goes low. A stick half pushed is quiet, and so are keys tapped; the action 'walk' (R) has him creep, whatever his boots, till it is
 *   pressed again, he strikes, rolls, is struck or in a fight. Told in words from depth 3 on, once.
 *
 * 8. A WARDEN LAID DOWN   one that was silenced before it rang lies there with its bell, and does not fade (but slain by frost and struck to lumps it melts as any does). A tap rings the bell by hand, once: whoever hears it (TUNE.wardenAlarm) and knows of nobody comes to it at a walk, looks about for three
 *   seconds and stays (the act 'called'): so he may be found there, or be waiting with a keg. A hold drags the body by the heels, slowly and unheard. Another Warden whose light falls on it goes to see, and beside it rings.
 *
 * 9. A SHARED WORLD   every copy lays the same packs down; who has noticed what is the host's to say, and travels as the acts do: 'rests' (how far: P.lvl), 'startles' (how far it is up; rstAs, a word: what it has to do), 'called'. What is seen and
 *   heard of a pack each copy makes itself, from those. u.at of a body's use: its bell is spent; where a dragged body is each copy works out from who has it.
 *
 * Tests: tools/hands/rest-*.mjs. Pictures: node tools/move-film.mjs rest. Private names start with RST_.
 * ============================================================================= */
REG.rests = {}; REG.camps = {};   // (this part's registries: how one rests, and how a pack of them does)
/** near: further than this from every hero nobody of a pack hears or sees; out: further than this, which no picture shows, it has no step at all (look: how often that is asked, s). quiet, full, most: at so many units a second and less he is not heard, at full as
 *  far as TUNE.restEar says, at the most so many times that. rise, rush, calm: how fast a noise wakes them, how fast the sight of him, and how fast they forget, a second. stir: from there on they have noticed something;
 *  heed: how long they look toward a clatter (s). fov, turn: how wide the one on watch sees, how far it turns to either side. off: how far from his landing they are at the least. seat: how high a log and a stool are. strike, blow, clatter, lid: how far a
 *  swing, a blow that lands, what rings on stone and a chest kicked open are heard. runes: how far from a rune circle's rim a pack stands that may rest. shift: moved so far from where it lies, one is awake */
const RST = { near: 330, out: 540, look: .15, quiet: 50, full: 84, most: 1.4, rise: 4.4, rush: 1.15, calm: .28, stir: .3, heed: 2.6, fov: 1.3, turn: .95, off: 170, seat: 5.4, ring: 20, strike: 62, blow: 90, clatter: 80, lid: 130, runes: 60, shift: 4 };
const RST_of = L0 => L0.RST || (L0.RST = { packs: [], look: 0, rings: [], laid: [] });
/** is foe m at rest, and knows nothing of him: by its act, so it is the same on every copy of a shared world */
const RST_still = m => !!m.act && m.act.name === 'rests' /* not words */;
/** the way foe m rests, its row of def('rests'), or null; does it sleep; how it is there: 'seat', 'floor', 'lies', 'wall', or null, on its feet */
const RST_way = m => (m.RST ? REG.rests[m.RST.as] || null : null), RST_sleeps = m => RST_still(m) && !!(RST_way(m) || {}).asleep, RST_sits = m => (RST_still(m) ? (RST_way(m) || {}).on || null : null);
/** of so many steps one poses foe m as it rests (animFoe): a strummed lute needs some twenty poses a second, a sleeper's breath ten; with nobody near, where at the most the end of a phone held upright shows it, seven. 0: as ever */
const RST_thins = m => (!RST_still(m) || !m.RST || m.RST.P.st ? 0 : !m.RST.P.near ? 16 : RST_way(m).asleep ? 12 : 6);
/** is foe m asleep for real: at rest, unstirred, and every hero further off than any picture shows (updateFoes leaves it out; whatever strikes it has it up, and in again). By how far they are and never by who sees
 *  it: how a foe is posed says when its foot comes down and where its bolt leaves, and the four views of a split screen have one world */
const RST_away = m => RST_still(m) && !!m.RST && !!m.RST.P.out && !m.RST.P.st;
const RST_r = (a, b) => a + Math.random() * (b - a), RST_deg = a => a * Math.PI / 180;

/* ---------- their voices, and a tune ---------- */
A.define('rst_snore', [{ wave: 'noise', freq: 250, to: 430, dur: .75, vol: .11, attack: .34, q: 2.4, hold: true }, { wave: 'saw', freq: 62, to: 74, dur: .6, vol: .02, attack: .25, vib: [24, .12] }, { wave: 'noise', freq: 620, to: 260, dur: .7, vol: .05, attack: .16, q: 1.6, delay: 1.05 }]);   // in, and out
A.define('rst_mumble', [{ wave: 'saw', freq: 128, to: 108, dur: .1, vol: .035, attack: .012 }, { wave: 'triangle', freq: 512, to: 430, dur: .09, vol: .07, attack: .012 }, { wave: 'noise', freq: 1500, to: 900, dur: .05, vol: .02, q: 2 }]);   // a syllable of a tale
A.define('rst_laugh', [0, 1, 2, 3].flatMap(i => [{ wave: 'triangle', freq: 470 - 34 * i, to: 360 - 34 * i, dur: .075, vol: .075 - .012 * i, attack: .008, delay: i * .115 }, { wave: 'saw', freq: 156 - 11 * i, to: 122 - 11 * i, dur: .07, vol: .025, delay: i * .115 }]));
A.define('rst_gasp', [{ wave: 'noise', freq: 700, to: 2700, dur: .15, vol: .13, attack: .05, q: 1.4 }, { wave: 'saw', freq: 150, to: 290, dur: .13, vol: .06, attack: .02, delay: .05 }, { wave: 'triangle', freq: 600, to: 1080, dur: .13, vol: .07, attack: .02, delay: .05 }]);   // started out of its rest
A.define('rst_cry', [{ wave: 'saw', freq: 196, to: 318, dur: .16, vol: .08, attack: .02 }, { wave: 'saw', freq: 318, to: 262, dur: .3, vol: .08, delay: .15, vib: [19, .05], hold: true }, { wave: 'triangle', freq: 784, to: 1270, dur: .16, vol: .09, attack: .02 }, { wave: 'triangle', freq: 1270, to: 1040, dur: .3, vol: .09, delay: .15, vib: [19, .05], hold: true }]);   // the one on watch
A.define('rst_lute', { wave: 'mus_lute1' /* not words */, freq: 'D4', dur: 1.1, vol: .2 });   // a string of the lute: the tune is its pitch
A.define('rst_twang', [{ wave: 'mus_lute1' /* not words */, freq: 'C4', dur: .5, vol: .24 }, { wave: 'mus_lute2' /* not words */, freq: 'F#4', dur: .6, vol: .24, delay: .02 }, { wave: 'mus_lute3' /* not words */, freq: 'B3', dur: .7, vol: .2, delay: .05 }]);   // and as it breaks off
A.define('rst_rattle', [0, 1, 2, 3, 4].map(i => ({ wave: 'square', freq: 900 + 260 * ((i * 3) % 5), to: 500, dur: .022, vol: .045, delay: i * .052 + (i % 2) * .018, q: 2 })));   // bones that shift, and bones that get up
A.define('rst_chew', [{ wave: 'noise', freq: 1500, to: 480, dur: .07, vol: .1, q: 1.3 }, { wave: 'noise', freq: 900, to: 340, dur: .09, vol: .08, delay: .13, q: 1.3 }]);
A.define('rst_card', [{ wave: 'noise', freq: 3800, to: 1500, dur: .045, vol: .11, q: .9 }, { wave: 'triangle', freq: 210, to: 120, dur: .05, vol: .09 }]);   // a card slapped on wood
A.define('rst_murmur', [{ wave: 'saw', freq: 98, to: 104, dur: .5, vol: .03, attack: .1, hold: true }, { wave: 'triangle', freq: 392, to: 415, dur: .5, vol: .035, attack: .12, hold: true }]);   // a prayer, one breath of it
/** the tune, a stroke at a time: how many semitones over its D, null a rest; with a low string under every fourth. Slow, and never quite to its end */
const RST_TUNE = [0, null, 3, 7, 5, null, 3, 2, 0, null, -2, 3, 2, 0, null, null, 7, null, 8, 7, 5, null, 3, 5, 3, 2, 0, -2, 0, null, null, null], RST_BASS = [-12, -12, -16, -14, -9, -7, -5, -12];

/* ---------- what lies about, and what they hold ---------- */
E.addAssets({ set: 'rst', format: 1, shapes: {
  log: { mats: { w: '#4c3a2a bark', e: '#8a6846' }, parts: [['cyl', 'w', [-7, 0, 2.4], 2.4, 14, { rot: [0, 90, 0] }], ['cyl', 'e', [6.8, 0, 2.4], 1.9, .5, { rot: [0, 90, 0] }], ['cyl', 'e', [-7.3, 0, 2.4], 1.9, .5, { rot: [0, 90, 0] }], ['cyl', 'w', [3.6, -1.8, 3.2], .7, 2.4, { rot: [38, 0, 0] }]] },
  stool: { mats: { w: '#6a4a30 planks' }, parts: [['cyl', 'w', [0, 0, 4.2], 3.2, 1.2], ['ring', 3, 2.1, ['box', 'w', [0, 0, 0], [1, 1, 4.4]]]] },
  mat: { mats: { b: '#4a3438 cloth', p: '#7a6c56 cloth', s: '#6a4644' }, parts: [['box', 'b', [0, 0, 0], [11, 23, .9]], ['box', 's', [0, 6.5, .1], [11.2, 1.2, .9]], ['box', 's', [0, 9, .1], [11.2, 1.2, .9]], ['box', 'p', [0, -9, .5], [8, 4, 1.6]]] },
  blade: { mats: { m: '#c2c8d4 metal', h: '#7a5a3a' }, parts: [['box', 'm', [0, 2.6, .2], [1.3, 10, .5]], ['box', 'h', [0, -2.8, .2], [4, 1, .9]], ['box', 'h', [0, -4.6, .2], [1, 2.8, .8]]] },
  pole: { mats: { h: '#6a4a30', o: '#ffd36a none glow=1' }, parts: [['box', 'h', [0, 0, .2], [1, 22, .8]], ['ball', 'o', [0, 11.6, 1], 1.6]] },
  bones: { mats: { b: '#d8cfb4' }, parts: [['box', 'b', [0, 0, .2], [5, 1, .9]], ['box', 'b', [2.4, 2.4, .2], [1, 4.4, .9]], ['box', 'b', [-2.6, 1.8, .2], [3.4, .9, .8], { rot: 40 }]] },
  candle: { mats: { t: '#e8dcc0' }, parts: [['cyl', 't', [0, 0, 0], .95, 3.2], ['cyl', 't', [.5, .3, 0], 1.7, .5]] },
  // the card table: a: how far it has gone over its far edge (degrees, by fifteens), bare: what stood on it is in the air
  table: { mats: { w: '#6e4a2e planks', c: '#efe6cf', r: '#a83a3a', g: '#e6b84a metal', t: '#e8dcc0' }, params: { a: 0, bare: 0 }, make: P0 => [['group', [0, 10, 0], [-P0.a, 0, 0], [['group', [0, -10, 0], 0, [
    ['box', 'w', [0, 0, 7.6], [20, 20, 1.5]], ['mirror', 'xy', ['box', 'w', [7.6, 7.6, 0], [2, 2, 7.8]]], ['box', 'w', [0, 7.6, 3], [14, 1, 1.4]], ['box', 'w', [0, -7.6, 3], [14, 1, 1.4]]].concat(P0.bare ? [] : [
    ['box', 'c', [-1.6, 1, 9.1], [2.2, 3.2, .3], { rot: 14 }], ['box', 'c', [.8, .2, 9.2], [2.2, 3.2, .3], { rot: -20 }], ['box', 'r', [2.6, 3, 9.1], [2.2, 3.2, .3], { rot: 40 }], ['box', 'c', [-4.6, -3.4, 9.1], [2.2, 3.2, .3], { rot: 70 }],
    ['cyl', 'g', [4.4, -2.2, 9.1], 1.2, 1.4], ['cyl', 'g', [6.2, -.8, 9.1], 1.2, .7], ['cyl', 'w', [-6.6, 4.6, 9.1], 1.4, 2.6], ['cyl', 't', [0, -6.4, 9.1], .9, 2.6]])]]]] }
} });
const RST_V = (p, d, k) => [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k];
E.Humanoid.thing('rstBone', { draw(w) {   // a shank with some of it left on
  const a = w.by(.1, -w.side * .9, .35), l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1, d = a.map(q => q / l), A0 = RST_V(w.hand, d, -3.4), B0 = RST_V(w.hand, d, 5.4); w.rod(A0, B0, .75, '#e4dcc4', .3);
  for (const [q, s] of [[A0, -1], [B0, 1]]) for (const u of [.8, -.8]) w.dot(RST_V(RST_V(q, d, .4 * s), [0, 0, 1], u), .95, '#efe8d4', .4); w.rod(RST_V(w.hand, d, 1.1), RST_V(w.hand, d, 4), 1.7, '#8a3a30', .5);
} });
E.Humanoid.thing('rstCards', { draw(w) {   // a hand of three
  const up = w.by(-.25, 0, 1), sd = w.by(.15, 1, 0); for (const k of [-1, 0, 1]) { const b = RST_V(RST_V(w.hand, up, .3), sd, k * .5), t = RST_V(RST_V(w.hand, up, 4.3 - Math.abs(k) * .5), sd, k * 2.1), q = 1.2; w.plate([RST_V(b, sd, -q * .7), RST_V(b, sd, q * .7), RST_V(t, sd, q), RST_V(t, sd, -q)], k ? '#e9dfc4' : '#f6efdc', .5 + k * .05, '#7a2a30'); }
} });

/* ---------- how they rest and how they start up ----------
 * Words of the state. They rest: rstGnaw (a Brute's supper), rstPlays (a hand of cards), rstSlump (sat against a wall like something dead: chin on its chest, gone over to its right), rstLoll (its head back on the
 * stone, an arm over a knee), and both the other way round, rstSlumpR, rstLollR. They start up, each 0 to 1 through the whole of it: rstUp (off a log, bare
 * hands), rstArm (the same, and what lay by it in its hand), rstSat (off the floor), rstRise (out of the slump), rstKick (off its log, and a boot into the fire), rstFlip (the table goes over), rstCry (the one on watch) */
E.gesture('rstGnaw', { rank: 'work', word: true, fade: .2, out: .15, loop: true, mask: 'upper', thing: 'rstBone', beats: [['bite', .22], ['tear', .16], ['chew', .5], ['look', .5]], poses: {
  bite: { bend: [.36, 0, 0], handL: [.46, -.04, .3], handR: [.46, -.04, .3], elbows: [-.1, 1, -.4], head: [0, -.3], ease: 'inOut' /* not words */ },
  tear: { bend: [.05, .1, .2], handL: [.72, .06, .05], handR: [.75, .1, 0], elbows: [-.1, 1, -.4], head: [.35, .35], ease: 'outQuad' },
  chew: { bend: [.14, 0, .05], handL: [.62, .1, -.4], handR: [.62, .1, -.4], elbows: [-.1, 1, -.3], head: [-.2, -.05], ease: 'inOut' },
  look: { bend: [.1, 0, -.08], handL: [.62, .12, -.4], handR: [.62, .12, -.4], elbows: [-.1, 1, -.3], head: [-.3, .1], ease: 'inOut' } } });
E.gesture('rstPlays', { rank: 'work', word: true, fade: .2, out: .15, loop: true, mask: 'upper', beats: [['reads', 1.3], ['draws', .3], ['slaps', .14], ['grins', .7]], poses: {
  reads: { bend: [.12, 0, 0], handL: [.62, .1, -.05], handR: [.42, .4, -.5], elbows: [-.2, 1, -.5], head: [-.2, -.2], ease: 'inOut' },
  draws: { bend: [.06, -.1, .1], handL: [.62, .12, .02], handR: [.5, -.1, .2], elbows: [-.2, 1, -.2], head: [-.2, -.1], ease: 'inOut' },
  slaps: { bend: [.36, .12, .16], handL: [.5, .3, -.1], handR: [.98, .1, -.42], elbows: [-.2, 1, 0], head: [.1, .1], face: 'shout' /* not words */, ease: 'inQuad' },
  grins: { bend: [.28, .1, .1], handL: [.5, .3, -.1], handR: [.95, .12, -.45], elbows: [-.2, 1, 0], head: [.15, .15], ease: 'inOut' } } });
/** a pose for the other side: what the left has the right has, and it leans and looks the other way */
const RST_other = p => { const q = {}; for (const k in p) q[k.replace(/[LR]$/, c => (c === 'L' ? 'R' : 'L'))] = p[k]; if (p.hips) q.hips = [p.hips[0], -p.hips[1], p.hips[2]]; if (p.bend) q.bend = [p.bend[0], -p.bend[1], -p.bend[2]]; if (p.head) q.head = [-p.head[0], p.head[1]]; return q; };
const RST_dead = (id, p, sigh) => E.gesture(id, { rank: 'move', word: true, fade: .1, out: .1, loop: true, keep: ['lies', 'sighs'], beats: [['falls', .02], ['lies', 1.7], ['sighs', 1.7]], poses: { falls: p, lies: Object.assign({}, p, { ease: 'inOut' }), sighs: Object.assign({}, p, sigh, { ease: 'inOut' }) } });
for (const [id, p, sigh] of [
  ['rstSlump', { hips: [-.1, 0, -.86], bend: [.16, .3, .1], footL: [.95, .14, .02], footR: [.7, .34, .02], kneeL: [.1, .2, 1], kneeR: [.1, 1, .5], handL: [.45, -.1, -.75], handR: ['floor', .1, .3, .02], head: [.4, -.8] }, { hips: [-.1, 0, -.85], bend: [.1, .3, .1], head: [.4, -.72] }],
  ['rstLoll', { hips: [-.1, 0, -.86], bend: [-.2, -.14, -.1], footL: [.4, .14, .02], footR: [.92, .24, .02], kneeL: [.3, .15, 1], kneeR: [.1, .5, 1], handL: ['knee', .1, 0, .05], handR: ['floor', .05, .34, .02], head: [-.35, .6] }, { hips: [-.1, 0, -.855], bend: [-.15, -.14, -.1], head: [-.35, .5] }]
]) { RST_dead(id, p, sigh); RST_dead(id + 'R', RST_other(p), RST_other(sigh)); }
const RST_SLUMPS = ['rstSlump', 'rstLollR', 'rstLoll', 'rstSlumpR'];
const RST_JOLT = { hips: [-.05, 0, -.12], bend: [-.45, .14, .1], hop: .34, footL: [.36, .1, .1], footR: [.2, .18, .22], knees: [.7, .3, .6], handL: [.35, .75, .75], handR: [.15, .95, .6], elbows: [-.2, 1, .2], head: [0, .3], face: 'shout', ease: 'outQuad' };
const RST_SET = { hips: [-.1, 0, -.14], bend: [.22, 0, 0], footL: [.16, .12, 0], footR: [-.22, .1, 0], handL: [.6, .35, -.35], handR: [.45, .45, -.4], face: 'angry' /* not words */, ease: 'inOut' };
E.gesture('rstUp', { word: v => v, rank: 'move', fade: .03, out: .14, beats: [['jolt', .1], ['fall', .1], ['stagger', .16], ['set', .2]], poses: { jolt: RST_JOLT,
  fall: { hips: [-.2, .02, -.3], bend: [-.1, .05, -.05], footL: [.34, .16, 0], footR: [-.2, .2, .06], handL: [.6, .7, .35], handR: [-.1, 1, .3], head: [0, .16], face: 'shout', ease: 'inQuad' },
  stagger: { hips: [-.4, .06, -.32], bend: [.42, -.16, -.24], footL: [.12, .22, 0], footR: [-.62, .18, 0], handL: [.8, .45, -.15], handR: [-.3, .9, -.1], head: [0, .1], face: 'shout', ease: 'outQuad' },
  set: Object.assign({}, RST_SET, { hips: [-.3, 0, -.2], footL: [.1, .16, 0], footR: [-.5, .14, 0] }) } });
E.gesture('rstArm', { word: v => v, rank: 'move', fade: .03, out: .14, beats: [['jolt', .1], ['snatch', .16], ['draw', .12], ['set', .18]], poses: { jolt: RST_JOLT,
  snatch: { hips: [-.12, .14, -.5], bend: [.75, .3, .2], footL: [.2, .16, 0], footR: [-.3, .26, 0], knees: [1, .4, .2], handL: [.3, .9, .2], handR: ['floor', .3, .42, 0], head: [-.2, .2], face: 'shout', ease: 'outQuad' },
  draw: { hips: [-.2, 0, -.34], bend: [.1, -.1, -.45], footL: [.16, .2, 0], footR: [-.5, .2, 0], handL: [.7, .5, -.1], handR: [-.1, .85, .5], blade: [-.3, .5, .8], head: [0, .1], face: 'shout', ease: 'outQuad' },
  set: Object.assign({}, RST_SET, { hips: [-.24, 0, -.2], footR: [-.42, .14, 0] }) } });
E.gesture('rstSat', { word: v => v, rank: 'move', fade: .03, out: .14, beats: [['jolt', .1], ['shove', .22], ['set', .22]], poses: {
  jolt: { hips: [-.2, 0, -.72], bend: [-.35, .1, .15], footL: [.62, .12, .04], footR: [.5, .2, .1], knees: [.6, .3, 1], handL: [.4, .7, .7], handR: [.1, 1, .5], head: [0, .3], face: 'shout', ease: 'outQuad' },
  shove: { hips: [-.12, .1, -.46], bend: [.5, .22, -.25], footL: [.34, .2, 0], footR: [-.3, .14, 0], knees: [1, .4, .3], handL: [.85, .3, .1], handR: ['floor', .1, .3, 0], head: [0, .16], face: 'shout', ease: 'outQuad' }, set: RST_SET } });
E.gesture('rstRise', { rank: 'move', word: v => v, fade: .001, out: .14, beats: [['lies', .002], ['wakes', .14], ['jerks', .16], ['lurches', .18], ['set', .18]], poses: {
  lies: { hips: [-.1, 0, -.86], bend: [.16, .1, .05], footL: [.95, .14, .02], footR: [.7, .3, .02], kneeL: [.1, .2, 1], kneeR: [.1, 1, .5], handL: ['floor', .1, .55, .02], handR: ['floor', .1, .4, .02], head: [.2, -.5] },
  wakes: { hips: [-.1, 0, -.84], bend: [-.1, 0, 0], footL: [.9, .22, .02], footR: [.7, .3, .02], knees: [.4, .4, 1], handL: ['floor', .1, .55, .02], handR: ['floor', .3, .5, .02], head: [0, .25], ease: 'outQuad' },
  jerks: { hips: [.1, 0, -.42], bend: [-.42, -.1, .12], footL: [.42, .16, 0], footR: [-.1, .16, 0], knees: [1, .3, .3], handL: [-.3, .7, .1], handR: [-.2, .6, -.6], head: [0, .35], face: 'shout', ease: 'outQuad' },
  lurches: { hips: [.3, .05, -.18], bend: [.45, .1, .2], footL: [.5, .14, 0], footR: [-.2, .14, 0], handL: [.75, .45, .1], handR: [.2, .85, .35], blade: [-.2, .4, .9], head: [0, .1], face: 'shout', ease: 'outQuad' },
  set: Object.assign({}, RST_SET, { hips: [.1, 0, -.16], footL: [.3, .14, 0] }) } });
E.gesture('rstKick', { rank: 'move', word: v => v, fade: .03, out: .14, beats: [['jolt', .1], ['cocks', .14], ['kicks', .08], ['through', .12], ['set', .2]], poses: { jolt: Object.assign({}, RST_JOLT, { hop: .2 }),
  cocks: { hips: [.05, 0, -.22], bend: [.34, .1, .35], footL: [.12, .1, 0], footR: [-.8, .16, .36], knees: [1, .2, .2], handL: [.6, .7, .3], handR: [-.45, .8, .1], head: [0, .05], face: 'shout', ease: 'outQuad' },
  kicks: { hips: [.14, 0, -.06], bend: [-.4, -.1, -.4], footL: [.08, .1, 0], footR: [1.12, .02, .42], knees: [1, .1, .4], handL: [-.4, .9, .3], handR: [.6, .7, .25], head: [0, .1], face: 'shout', ease: 'inQuad' },
  through: { hips: [.1, 0, -.04], bend: [-.5, -.1, -.45], footL: [.08, .1, 0], footR: [1.02, -.08, .92], knees: [1, .1, .4], handL: [-.55, .9, .3], handR: [.7, .6, .3], head: [0, .15], face: 'shout', ease: 'outQuad' },
  set: Object.assign({}, RST_SET, { hips: [.05, 0, -.16], footL: [0, .14, 0], footR: [.4, .14, 0] }) } });
E.gesture('rstFlip', { rank: 'move', word: v => v, fade: .03, out: .14, beats: [['jolt', .08], ['grips', .1], ['heaves', .16], ['throws', .12], ['set', .2]], poses: { jolt: Object.assign({}, RST_JOLT, { hop: .1 }),
  grips: { hips: [.1, 0, -.42], bend: [.62, 0, 0], footL: [.2, .16, 0], footR: [-.36, .18, 0], knees: [1, .3, .3], handL: [.86, .34, -.62], handR: [.86, .34, -.62], head: [0, .15], face: 'grit' /* not words */, ease: 'outQuad' },
  heaves: { hips: [.2, 0, -.12], bend: [-.12, 0, 0], footL: [.3, .16, 0], footR: [-.42, .16, 0], handL: [.9, .3, .2], handR: [.9, .3, .2], head: [0, .1], face: 'shout', ease: 'inQuad' },
  throws: { hips: [.32, 0, -.06], bend: [-.05, 0, 0], footL: [.4, .16, 0], footR: [-.4, .16, 0], handL: [.7, .5, .8], handR: [.7, .5, .8], head: [0, .2], face: 'shout', ease: 'outQuad' },
  set: Object.assign({}, RST_SET, { hips: [.2, 0, -.16], footL: [.36, .14, 0], footR: [-.24, .14, 0] }) } });
E.gesture('rstCry', { word: v => v, rank: 'move', fade: .05, out: .16, beats: [['gather', .1], ['cry', .16], ['held', .26], ['set', .18]], poses: {
  gather: { hips: [-.1, 0, -.26], bend: [.3, 0, 0], handL: [.3, .5, -.5], handR: [.3, .5, -.5], head: [0, -.1], ease: 'outQuad' },
  cry: { hips: [.06, 0, .04], bend: [-.36, 0, 0], hop: .16, footL: [.14, .1, 0], footR: [-.12, .14, 0], handL: [.15, .4, 1], handR: [.15, .5, .98], head: [0, .35], face: 'shout', ease: 'outQuad' },
  held: { hips: [.06, 0, .02], bend: [-.3, .1, 0], footL: [.14, .1, 0], footR: [-.12, .14, 0], handL: [.15, .45, .98], handR: [.55, .2, .5], head: [0, .25], face: 'shout', ease: 'inOut' }, set: RST_SET } });
/** how each of them starts up: its word, and the seconds that takes (a sleeper's is the engine's own: section 28, wakeUp) */
const RST_UP = { seat: ['rstUp', .56], arm: ['rstArm', .56], floor: ['rstSat', .54], lies: [null, .62], wall: ['rstRise', .66], cry: ['rstCry', .7], feet: ['rstSat', .5], kick: ['rstKick', .64], flip: ['rstFlip', .66], body: [null, .5] };

/* ---------- the ways they rest ----------
 * def('rests', id, { on: 'seat' | 'floor' | 'lies' | 'wall' (left out: on its feet), asleep, watch, eyes: [how far it sees, how wide], rig, blob, crawler: (m, t, P) => the words of its kind of body (t: seconds, its own), hears(m, P, q, dt): what is heard of it }) */
const RST_EYES = [46, 1.7];   // (who looks into a fire sees little beside it)
const RST_calls = (m, q, dt, every, name, o) => { if ((q.v = (q.v === undefined ? RST_r(0, every) : q.v) - dt) <= 0) { q.v = every * RST_r(.8, 1.25); sfxAt(name, m, Object.assign({ pitch: .85 + .3 * ((m.ph * 7) % 1) }, o)); return true; } return false; };
const RST_dreams = (h = 19, k = 1) => (m, P, q, dt) => { if ((q.z = (q.z === undefined ? RST_r(0, 1.6) : q.z) - dt) <= 0) { q.z = 1.6; RST_z(m.x + Math.cos(m.facing) * (h < 12 ? 6 : 1), m.y + Math.sin(m.facing) * (h < 12 ? 6 : 1), h); if ((q.n = (q.n || 0) + 1) % 2) sfxAt('rst_snore', m, { vol: .8 * k, pitch: (k < 1 ? 1.5 : .85) + .3 * ((m.ph * 7) % 1) }); } };
def('rests', 'tells', { on: 'seat', eyes: RST_EYES, rig: () => ({ seat: RST.seat, act: 'talk' }), hears(m, P, q, dt) { if ((q.say = (q.say || 0) - dt) > 0) return; q.word = (q.word || 0) + 1; q.say = q.word % 6 === 0 ? RST_r(.7, 1.3) : RST_r(.1, .2); sfxAt('rst_mumble', m, { pitch: RST_r(.8, 1.3) * (.85 + .3 * ((m.ph * 5) % 1)) }); } });
def('rests', 'hears', { on: 'seat', eyes: RST_EYES, rig: (m, t) => ({ seat: RST.seat, act: t % 9 < 6.4 ? 'attend' : 'laugh' }), hears(m, P, q) { const k = Math.floor((game.time + m.ph * 3 + 2.2) / 9); if (q.ha === undefined) q.ha = k; if (k !== q.ha) { q.ha = k; sfxAt('rst_laugh', m, { pitch: .8 + .4 * ((m.ph * 5) % 1) }); } } });
def('rests', 'drinks', { on: 'seat', eyes: RST_EYES, rig: (m, t) => (t % 5.2 < 1.25 ? { seat: RST.seat, act: 'drink', actThing: 'mug', actSide: 1 } : { seat: RST.seat, heldR: 'mug' }) });
def('rests', 'plays', { on: 'seat', eyes: [42, 1.5], rig: () => ({ seat: RST.seat, act: 'lute' }), hears(m, P, q, dt) {   // (its tune goes by a clock of its own, so that he hears it before he sees them)
  if ((q.beat = (q.beat || 0) - dt) > 0) return; q.beat += .3; const n = P.note = (P.note || 0) + 1, v = RST_TUNE[n % RST_TUNE.length]; if (n % 4 === 0) sfxAt('rst_lute', m, { vol: .75, pitch: Math.pow(2, RST_BASS[(n / 4 | 0) % RST_BASS.length] / 12), far: 1.4 }); if (v !== null) sfxAt('rst_lute', m, { pitch: Math.pow(2, v / 12), far: 1.4 }); } });
def('rests', 'bets', { on: 'seat', eyes: [42, 1.5], rig: () => ({ seat: RST.seat, heldL: 'rstCards', rstPlays: true }), hears(m, P, q, dt) { const k = Math.floor((game.time + m.ph) / 2.44); if (q.bid === undefined) q.bid = k; if (k !== q.bid) { q.bid = k; sfxAt('rst_card', m, { pitch: RST_r(.9, 1.15) }); if (k % 3 === 0) sfxAt('rst_mumble', m, { pitch: RST_r(.7, 1) }); } } });
def('rests', 'gnaws', { on: 'floor', eyes: [42, 1.5], rig: () => ({ sit: true, rstGnaw: true }), hears(m, P, q, dt) { RST_calls(m, q, dt, 1.4, 'rst_chew', { pitch: .7 }); } });
def('rests', 'sleeps', { on: 'lies', asleep: true, rig: () => ({ asleep: 'sleeps' }), hears: RST_dreams(9) });
def('rests', 'dozes', { on: 'floor', asleep: true, rig: () => ({ sit: true, doze: true }), hears: RST_dreams() });
def('rests', 'slumps', { on: 'wall', asleep: true, rig: (m, t, P) => ({ [RST_SLUMPS[P.all.indexOf(m) & 3]]: true }), hears(m, P, q, dt) { RST_calls(m, q, dt, 7, 'rst_rattle', { vol: .35 }); } });
def('rests', 'warms', { eyes: RST_EYES, rig: () => ({ act: 'warm' }) });
def('rests', 'looks', { eyes: [42, 1.5], rig: (m, t) => ({ act: t % 11 < 8 ? 'wait' : 'laugh' }) });
def('rests', 'prays', { on: 'floor', eyes: [30, 1], rig: () => ({ act: 'pray' }), hears(m, P, q, dt) { RST_calls(m, q, dt, 2.2, 'rst_murmur', { vol: .7 }); } });
def('rests', 'watch', { watch: true, rig: () => ({ carryHand: -1, heldL: 'torch' }) });
def('rests', 'puddles', { on: 'floor', asleep: true, blob: (m, t) => ({ squash: -.2 + .07 * Math.sin(t * 2.1), squint: true, flap: 0, look: [0, 0] }), crawler: (m, t) => ({ crouch: 1, curl: .5 + .04 * Math.sin(t * 2.1), shut: true }), hears(m, P, q, dt) { if (P.all.indexOf(m) % 3 === 1) RST_dreams(14, .4)(m, P, q, dt); } });
def('rests', 'hangs', { asleep: true, blob: (m, t) => ({ hang: true, squash: .06 * Math.sin(t * 2.2), squint: true, flap: 0, look: [0, 0] }) });

/* ---------- the two acts ---------- */
const RST_t = m => game.time + (m.ph || 0) * 3;
def('foeActs', 'rests', { rank: 1, noMind: true, noPush: true, noFall: true,
  update(dt, m, a) { const q = m.RST, P = q && q.P; if (!P || P.st > 1) return false; m.drift = null;   // (no wind carries one off who sits or lies there)
    if (m.st.fear || Math.hypot(m.x - q.x, m.y - q.y) > RST.shift) { RST_wakes(P, m, nearestHero(m.x, m.y)); return true; }   // (nobody sleeps on who is frightened, or pulled from his place by what strikes no blow: a cry, a rift)
    a.u = Math.round(clamp(P.lvl, 0, 1) * 50) / 50; if (P.near && RST_way(m).watch) RST_sweeps(m, P, dt); return true; },
  end(why, m) { RST_dress(m); }, show: (dt, m) => { const q = m.RST; if (!q || !q.P.near) return; const W = RST_way(m); if (W && W.hears && !q.P.st) TRS_quiet(() => W.hears(m, q.P, q, dt)); },
  wear: {
    rig: (m, u) => { const W = RST_way(m); if (!W) return {}; const P = m.RST.P, s = W.rig(m, RST_t(m), P); RST_dress(m); if (W.asleep) return s; if (u >= RST.stir && P.at) { s.act = undefined; s.rstPlays = s.rstGnaw = undefined; s.lookAt = P.at; } else if (!W.watch) s.lookAt = [P.x, P.y, 9]; return s; },
    blob: (m, u) => { const W = RST_way(m); if (!W) return {}; const P = m.RST.P, s = W.blob(m, RST_t(m), P); if (u >= .7 && P.at) { s.squint = false; s.look = [P.at[0] - m.x, P.at[1] - m.y]; } return s; }, crawler: m => { const W = RST_way(m); return W ? W.crawler(m, RST_t(m), m.RST.P) : {}; } } });
def('foeActs', 'startles', { rank: 1, noMind: true,
  update(dt, m, a) {
    // Ice holds the pose. A stun interrupts it: give the body to the stagger and lose the pending kick
    // or shove. The surprise lasts through this stun, without another rise after it.
    if (m.st.stun && !m.st.freeze) { m.st.stun.rstCaught = true; endFoeAct(m, 'stun'); return false; }
    const q = m.RST; a.u = clamp((a.t - a.wait) / a.secs, 0, 1); if (!q) return a.u < 1; const at = q.P.at, K = RST_upAs(m, a), F = q.P.fire;
    if (a.u > .1 && at && K !== 'kick' && K !== 'flip') m.facing = E.approachAng(m.facing, Math.atan2(at[1] - m.y, at[0] - m.x), dt * 11);
    if (K === 'kick' && F && a.u > .05 && a.u < .4) { const d = Math.hypot(F.x - m.x, F.y - m.y); if (d > 11) { m.x += (F.x - m.x) / d * 34 * dt; m.y += (F.y - m.y) / d * 34 * dt; } }
    if (K === 'body' && a.u > .12 && a.u < .75) { const v = m.arch.flies ? 0 : 46, w = q.out === undefined ? m.facing + Math.PI : q.out; m.vx = Math.cos(w) * v; m.vy = Math.sin(w) * v; }
    if (K === 'body') { const z0 = q.z0 || 0; m.z = m.arch.flies ? lerp(z0, 13, E.ease.inOut(a.u)) : a.u > 0 ? 9 * Math.sin(Math.PI * clamp((a.u - .12) / .63, 0, 1)) + z0 * (1 - a.u) : z0; }
    return a.u < 1;
  },
  end(why, m) { const K = m.RST && m.RST.P.called; m.ai.aware = !K; m.cool = Math.max(m.cool || 0, RST_r(.3, .6)); if (!m.arch.flies && !m.air) m.z = 0; if (m.RST) { if (why === 'done' && m.alive) m.RST.P.rose = true; m.RST.armed = m.RST.open = true; RST_dress(m); } if (K && why === 'done' && m.alive) foeAct(m, { name: 'called', K, wait: 0 }); else m.ai.aware = true; },   // (woken by a bell rung by hand they go to that)
  show: (dt, m, a) => { const q = m.RST; if (!q || !(a.u > 0)) return; if (!q.told) { q.told = true; TRS_quiet(() => RST_heard(m)); } const K = RST_upAs(m, a); if (!q.did && ((K === 'kick' && a.u >= .48) || (K === 'flip' && a.u >= .36))) { q.did = true; TRS_quiet(() => (K === 'kick' ? RST_kicked(q.P, m) : RST_flips(q.P, m))); } },
  wear: {
    rig: (m, u, a) => { const W = RST_way(m); RST_dress(m); if (!W || !(u > 0)) return W ? W.rig(m, RST_t(m), m.RST.P) : {}; const word = RST_UP[RST_upAs(m, a)][0]; return Object.assign({ expr: 'shout' }, word ? { [word]: Math.max(.001, u) } : null, W.watch && u < .8 ? { heldL: 'torch' } : null); },
    blob: (m, u) => { const W = RST_way(m), at = m.RST && m.RST.P.at, look = at ? [at[0] - m.x, at[1] - m.y] : [0, 0]; if (!(u > 0)) return W ? W.blob(m, RST_t(m), m.RST.P) : {}; return { look, hang: m.arch.flies && u < .2 ? true : undefined, flap: m.arch.flies ? (u > .2 ? 1 : .3) : 0, squash: u < .14 ? -.42 : .3 * (1 - u) }; }, crawler: (m, u) => (u > 0 ? { curl: Math.max(0, .5 - u * 2.4), rear: clamp(1.4 * Math.sin(Math.PI * u), 0, 1), fang: 1 } : (RST_way(m) || { crawler: () => ({}) }).crawler(m, RST_t(m))) } });
/** which of RST_UP is foe m's: what its act says of it (rstAs, a word that travels), else by how it was there, and whether something lay by it */
function RST_upAs(m, a = m.act) { const t = a && a.rig && a.rig.rstAs, W = RST_way(m) || {}; return typeof t === 'string' && Object.hasOwn(RST_UP, t) ? t : m.build !== 'rig' ? 'body' : W.watch ? 'cry' : W.on === 'seat' ? (m.RST.laid ? 'arm' : 'seat') : W.on || 'feet'; }
/** may a player of another copy have taken foe m as it rested: its pack does, or did six tenths of a second ago (he sees that much later that they are up) */
const RST_had = m => !!m.RST && (m.RST.P.woke === undefined || game.time - m.RST.P.woke < .6);
/** what its figure has and has not on it at rest: a sleeper's eyes do not burn, and its blade lies beside it till it has snatched it up. One that is taken as it sleeps keeps its eyes shut, and its blade lies there */
function RST_dress(m) {
  const q = m.RST, o = m.rig && m.rig.o; if (!q || !o) return; const a = m.act, W = RST_way(m) || {}, up = a && a.name === 'startles' ? a.u : 0; if (up >= .5) q.armed = true; if (up > 0) q.open = true;
  const bare = !!q.laid && !q.armed, shut = !!W.asleep && !q.open;
  if (bare !== !!q.bare) { q.bare = bare; o.weapon = bare ? null : q.laid; } if (shut !== !!q.shut) { q.shut = shut; if (shut) { q.glow = o.eyeGlow; o.eyeGlow = null; } else o.eyeGlow = q.glow; }
}
/** the one on watch turns from side to side; once it has noticed something, toward that */
function RST_sweeps(m, P, dt) {
  const q = m.RST; if (P.st && P.at) { m.facing = E.approachAng(m.facing, Math.atan2(P.at[1] - m.y, P.at[0] - m.x), dt * 3.4); q.t = null; return; }
  if (q.t === null || q.t === undefined) q.t = Math.asin(clamp(E.angDiff(q.face, m.facing) / RST.turn, -1, 1)) / .8; q.t += dt; m.facing = E.approachAng(m.facing, q.face + RST.turn * clamp(Math.sin(q.t * .8) * 1.3, -1, 1), dt * 1.6);
}
/** a letter of its sleep goes up */
function RST_z(x, y, z) { P.add({ kind: 'text', x, y, z, vx: RST_r(1, 5), vy: RST_r(-3, 1), vz: 9, g: 0, max: 1.7, text: 'z' /* not words: the sign of sleep */, color: '#a9c4ff', scale: 1 }); }
/** one starts up, on every copy */
function RST_heard(m) {
  const W = RST_way(m) || {}, bones = m.rig && m.rig.o.skeleton, k = .85 + .35 * ((m.ph * 5) % 1); if (m.build === 'rig') sfxAt(W.watch ? 'rst_cry' : bones ? 'rst_rattle' : 'rst_gasp', m, { pitch: k }); else sfxAt(m.arch.flies ? 'monScreech' : 'rst_gasp', m, { vol: .5, pitch: m.arch.flies ? 1 : 1.5 * k }); P.dust(m.x, m.y, m.z || 0, 5, { speed: 34 });
  if (m.RST.as === 'plays') { sfxAt('rst_twang', m); P.bits(m.x, m.y, 12, 6, ['#c08a4a', '#8a5a30', '#e8c070']); } if (m.RST.as === 'drinks') P.bits(m.x, m.y, 12, 7, ['#e8c070', '#c89040', '#fff0c0']); if (W.on === 'wall') P.glints(m.x, m.y, 11, 2, '#ff8a5a', 3);
}
/** m's boot goes through the fire: what burned flies the way he looks, and it burns low from then on */
function RST_kicked(P0, m) {
  const F = P0.fire; if (!F) return; F.st = 2; F.flare = 1; const a = Math.atan2(F.y - m.y, F.x - m.x);
  sfxAt('hnd_fire', F, { vol: 1.1 }); sfxAt('kick', F, { vol: .8 }); P.ring(F.x, F.y, 4, 26, '#ffa04a', .25); P.smoke(F.x, F.y, 6, 4, { size: 3 });
  for (let i = 0; i < 9; i++) { const b = a + RST_r(-.45, .45), v = RST_r(30, 125); P.add({ kind: 'fire', x: F.x, y: F.y, z: RST_r(3, 8), vx: Math.cos(b) * v, vy: Math.sin(b) * v, vz: RST_r(20, 70), drag: 1.6, max: RST_r(.25, .5), size: RST_r(2, 3.4) }); }
  for (let i = 0; i < 34; i++) { const b = a + RST_r(-.6, .6), v = RST_r(40, 170); P.add({ kind: 'ember', x: F.x, y: F.y, z: RST_r(3, 9), vx: Math.cos(b) * v, vy: Math.sin(b) * v, vz: RST_r(30, 120), g: 210, drag: .8, max: RST_r(.7, 1.6), color: i % 3 ? '#ffa04a' : '#ffe08a', floor: 0, bounce: .3 }); }
  for (let i = 0; i < 5; i++) { const b = a + RST_r(-.4, .4), v = RST_r(60, 130); P.add({ kind: 'bit', x: F.x, y: F.y, z: 6, vx: Math.cos(b) * v, vy: Math.sin(b) * v, vz: RST_r(70, 130), g: 330, max: 1.3, size: 2, color: i % 2 ? '#5a3a22' : '#ff8a3a', bounce: .35 }); }
}
/** the cage over their fire has come down on it: it is out but for its embers, and those fly all round (every copy) */
function RST_crushed(P0) { const F = P0.fire; F.st = 2; F.flare = 1; sfxAt('hnd_fire', F, { vol: 1 }); P.smoke(F.x, F.y, 6, 7, { size: 4 }); for (let i = 0; i < 46; i++) { const a = RST_r(0, TAU), v = RST_r(50, 190); P.add({ kind: 'ember', x: F.x, y: F.y, z: RST_r(2, 7), vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: RST_r(20, 130), g: 220, drag: .9, max: RST_r(.7, 1.7), color: i % 3 ? '#ffa04a' : '#ffe08a', floor: 0, bounce: .3 }); } }
/** m has heaved the table over: it goes from him, and the cards go up */
function RST_flips(P0, m) { const T = P0.table; if (!T || T.t !== undefined) return; T.t = 0; T.body.dead = true; T.f = Math.atan2(T.y - m.y, T.x - m.x) - Math.PI / 2; sfxAt('hnd_heave', m, { vol: .7 }); sfxAt('whoosh', T, { vol: .6, pitch: .8 }); RST_flutter(T.x, T.y, T.f + Math.PI / 2); }
/** a pack of cards in the air */
function RST_flutter(x, y, a) { for (let i = 0; i < 26; i++) { const b = a + RST_r(-1.3, 1.3), v = RST_r(10, 70); P.add({ kind: 'bit', x: x + RST_r(-6, 6), y: y + RST_r(-6, 6), z: 11, vx: Math.cos(b) * v, vy: Math.sin(b) * v, vz: RST_r(70, 170), g: 150, drag: 1.7, max: RST_r(1.2, 2.2), size: 1.7, color: i % 4 === 0 ? '#c8464a' : i % 4 === 1 ? '#cfc4a4' : '#f6efdc' }); } for (let i = 0; i < 7; i++) P.add({ kind: 'bit', x, y, z: 11, vx: RST_r(-60, 60), vy: RST_r(-60, 60), vz: RST_r(80, 160), g: 420, max: 1.1, size: 1.4, color: '#ffd45a', bounce: .5 }); }
/** the table is down on its top, in pieces */
function RST_lands(T) { T.gone = true; const c = Math.cos(T.f + Math.PI / 2), s = Math.sin(T.f + Math.PI / 2), x = T.x + c * 17, y = T.y + s * 17; TRS_pieces(x, y, 5, [...TRS_BITS.wood(9, TRS_OAK, 11, 2.6), ...TRS_BITS.wood(4, TRS_OAK, 7, 1.8)], T.f + Math.PI / 2, 75); P.dust(x, y, 1, 9, { speed: 46 }); sfxAt('hnd_burst_wood', { x, y }, {}); shake(2); }

/* ---------- their minds ---------- */
/** how fast hero h goes, as an ear has it: over a fifth of a second, so that keys tapped are a walk and no run */
function RST_paces(h, dt) {
  const v = Math.hypot(h.vx || 0, h.vy || 0), push = v > RST.quiet && !h.act && !(h.hurtT > 0) && !heroDodges(h, 0) ? Math.hypot(...MOV_stick(h)) : 0;
  if ((h.act && h.act.haul) || (push > 0 && (push <= .51 || h.RST_soft))) { h.RST_v = 0; return; }   // (a walk in quick boots, a body by the heels: no run to remember as he stops. The wire rounds the stick's two axes to hundredths)
  h.RST_v = lerp(h.RST_v === undefined ? v : h.RST_v, v, Math.min(1, dt * 5));
}
/** how far off hero h's steps are heard now (quiet: true on an act of his: not at all) */
const RST_loud = h => (!h.alive || h.dead || (h.act && (h.act.arrives || h.act.quiet)) || h.z > 20 ? 0 : TUNE.restEar * clamp(((h.RST_v || 0) - RST.quiet) / (RST.full - RST.quiet), 0, RST.most));
/** a step of pack P's mind: what the best ear of it hears of the heroes' steps, and the best eye sees. They have one mind: who starts, starts them all */
function RST_minds(P, H, dt) {
  const up = P.all.filter(m => m.alive && RST_still(m)), map = ED.L.map; if (!up.length) { P.st = 2; return; } if (P.all.some(m => m.alive && m.ai.aware)) return RST_wakes(P, null, H[0]);
  let k = 0, who = null, by = null;
  for (const h of H) {
    if (Math.hypot(h.x - P.x, h.y - P.y) > 90 + Math.max(TUNE.restEye, RST_loud(h))) continue; const L1 = RST_loud(h); let ear = null, eb = 0;
    for (const m of up) {
      const dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy), W = RST_way(m); if (d < m.r + h.r + 1.5 && !W.asleep && (h.z || 0) < 8 && !(h.act && h.act.placed)) return RST_wakes(P, m, h);   // (he has walked into it. Over a sleeper he may step)
      if (L1 > d) { const q = (1 - d / L1) * (W.asleep ? .75 : 1); if (q > eb) { eb = q; ear = m; } }
      const E0 = W.watch ? [TUNE.restEye, RST.fov] : W.eyes; if (!E0 || !(d < E0[0] * TRS_hush(h) + h.r) || Math.abs(E.angDiff(m.facing, Math.atan2(dy, dx))) > E0[1] / 2) continue;
      const s = E.sees(m, h, { map, range: E0[0] * TRS_hush(h), fov: E0[1] }); if (s.seen) { const q = RST.rush * s.exposure * clamp(1.6 - d / 80, .4, 1.6); if (q > k) { k = q; who = m; by = h; } }
    }
    if (ear) { const q = RST.rise * E.hears(ear, { x: h.x, y: h.y, z: 5, loud: L1 }, map) * (RST_way(ear).asleep ? .75 : 1); if (q > k) { k = q; who = ear; by = h; } }
  }
  if (k > 0) { P.lvl = Math.min(1, P.lvl + k * dt); P.at = [by.x, by.y, 14]; P.heed = Math.max(P.heed || 0, .8); if (P.lvl >= 1) return RST_wakes(P, who, by); } else { P.heed = (P.heed || 0) - dt; if (!(P.heed > 0)) P.lvl = Math.max(0, P.lvl - RST.calm * dt); }
  if (!P.st && P.lvl >= RST.stir) { P.st = 1; RST_tells(who || up.find(q => !RST_sleeps(q)) || up[0], 'stir' /* not words */); } else if (P.st && P.lvl < RST.stir * .5) P.st = 0;
}
/** a noise of strength k at a point has reached m of pack P. loud: a fight's, a blast's, that wakes them; else a clatter, at which they look and no more */
function RST_hears(P, m, k, at, loud) {
  if (P.st > 1 || !(k > .05)) return; P.at = [at.x, at.y, 14]; P.heed = Math.max(P.heed || 0, RST.heed); if (P.heardT !== game.time) { P.heardT = game.time; P.heardK = 0; P.was = P.lvl; } if (k <= P.heardK) return; P.heardK = k;   // (one noise is told to each of them in turn: the best ear counts)
  P.lvl = loud ? P.was + k * (loud > 200 ? 9 : 1.4) : Math.max(P.was, Math.min(.85, RST.stir + k * .5)); if (P.lvl >= 1) RST_wakes(P, m, null);
}
/** a noise at (x, y), heard so far: the packs at rest within that hear it (loud: RST_hears; 0: a clatter; over 200: whoever hears it at all is up) */
function RST_noise(x, y, far, loud = far) {
  const S = ED.L && ED.L.RST; if (!S || ED.net === 'client') return;
  for (const P of S.packs) { if (P.st > 1 || Math.hypot(P.x - x, P.y - y) > far + 60) continue; let best = null, k = 0; for (const m of P.all) if (m.alive && RST_still(m)) { const q = 1 - Math.hypot(m.x - x, m.y - y) / far; if (q > k) { k = q; best = m; } } if (best) RST_hears(P, best, E.hears(best, { x, y, z: 6, loud: far }, ED.L.map), { x, y }, loud); }
}
/** does one rest near (x, y) whom a chest kicked open there would wake (54-treasure.js: its lid can be lifted then) */
const RST_hush = (x, y) => { const S = ED.L && ED.L.RST; return !!S && S.packs.some(P => P.st < 2 && Math.hypot(P.x - x, P.y - y) < RST.lid + 20 && P.all.some(m => m.alive && RST_still(m) && Math.hypot(m.x - x, m.y - y) < RST.lid)); };
/** pack P is up: m0: who noticed first (null: all at once), by: whom or what (a hero; null: a noise at P.at). Each by its own way, the ones further off and the sleepers a moment later; one of them has a thing to do with it all the same */
function RST_wakes(P, m0, by) {
  if (P.st > 1) return; MOV.applied = true; P.st = 2; P.lvl = 1; P.woke = game.time; P.first = m0; P.by = heroOf(by); if (by) P.at = [by.x, by.y, 14]; const cry = !!m0 && !!(RST_way(m0) || {}).watch, C = REG.camps[P.kind], one = C.first ? C.first(P) : null;
  for (const m of P.all) {
    if (!m.alive) continue; if (!RST_still(m)) { m.ai.aware = true; continue; } const W = RST_way(m), as = one && one[0] === m ? one[1] : null, wait = m === m0 ? 0 : (cry ? .1 : .03) + (m0 ? Math.min(.14, Math.hypot(m.x - m0.x, m.y - m0.y) / 420) : 0) + (W.asleep ? .07 : 0) + RST_r(0, .09);
    m.hear = undefined; m.RST.told = m.RST.did = false; const K = as || RST_upAs(m, null); foeAct(m, { name: 'startles', wait: as ? Math.min(wait, .06) : wait, secs: RST_UP[K][1] * TUNE.restUp, rig: as ? { rstAs: as } : null }); m.ai.aware = !P.called;
  }
  AI.alertT = game.time; RST_tells(m0 || P.all.find(m => m.alive) || P.all[0], 'up' /* not words */);
}
/** of those who sit at (x, y) and are awake, the one who has it between him and whom they have noticed */
function RST_across(P, x, y) { if (!P.at) return null; const a = Math.atan2(P.at[1] - y, P.at[0] - x) + Math.PI; let best = null, bd = 1.5; for (const m of P.all) { const W = RST_way(m); if (!m.alive || !RST_still(m) || !W || W.asleep || W.on !== 'seat' || m.build !== 'rig') continue; const d = Math.abs(E.angDiff(a, Math.atan2(m.y - y, m.x - x))); if (d < bd) { bd = d; best = m; } } return best; }
/** what is seen and heard as something happens to a pack at rest, on every copy of a shared world (one of NET_MAKERS): m, one of it */
const RST_TELLS = {
  stir(m) { P.text(m.x, m.y, foeTop(m) + 8, '?', '#ffd36a', { scale: 2 }); sfxAt('wdnSpot', m, { vol: .4, pitch: .8 }); },
  up(m) { P.text(m.x, m.y, foeTop(m) + 9, '!', '#ff5a3a', { scale: 2 }); sfxAt('wdnSpot', m, { vol: .8, pitch: 1.3 }); },
  caught(m) { P.text(m.x, m.y, foeTop(m) + 10, CAPS(TX('rest.ambush')), '#ffd36a'); }
};
let RST_tells = (m, what) => { if (m && Object.hasOwn(RST_TELLS, what)) TRS_quiet(() => RST_TELLS[what](m)); };
/** a blow has met one that was at rest, or not yet up: it is worth more, and wakes them all */
function RST_caught(hit, amt) {
  const q = this.RST, a = this.act;
  if (!q || (a ? a.name !== 'rests' && a.name !== 'startles' : !this.st.stun?.rstCaught)) return amt;
  if (a?.name === 'rests') { RST_wakes(q.P, this, heroOf(hit.src) || hit.src); if (heroOf(hit.src)) RST_tells(this, 'caught' /* not words */); }
  return amt * TUNE.restHit;
}

BUS.on('step', ({ dt, L: L0 }) => {
  const S = L0 && L0.RST; if (!S || !S.packs.length) return; const H = standing(), look = (S.look -= dt) <= 0; if (look) S.look = RST.look; for (const h of H) { RST_paces(h, dt); RST_treads(S, h); }
  for (let i = S.rings.length; i-- > 0;) if ((S.rings[i].t += dt / .5) >= 1) S.rings.splice(i, 1);
  { const due = P => P.out === false && !P.settled, P = S.packs.find(q => q.near && due(q)) || S.packs.find(due); if (P) TRS_quiet(() => RST_settles(P)); }
  for (const P of S.packs) {
    if (P.table && P.table.t !== undefined && !P.table.gone && (P.table.t += dt) >= .3) TRS_quiet(() => RST_lands(P.table)); if (P.cage && P.cage.st > 1 && P.fire.st === 1) TRS_quiet(() => RST_crushed(P));
    if (look) { if (P.st < 2 && P.all.some(m => m.alive && !ED.foes.includes(m))) P.all = P.all.filter(m => !m.alive || ED.foes.includes(m)); if (H.length) { const d = Math.min(...H.map(h => Math.hypot(h.x - P.x, h.y - P.y))); P.near = d < RST.near; P.out = d > RST.out; } if (P.near && !P.st && !S.taught && (L0.depth || 1) > 2) S.taught = RST_taught(P); } const theirs = ED.net === 'client'; if (theirs && !P.over) RST_mirror(P, dt);
    if (P.st > 1) { if (!P.over && !(theirs && P.up < .5)) RST_ends(P); continue; } if (P.near && !theirs) { if (look) RST_burns(P); RST_minds(P, H, dt); }
  }
}, 'global');
/** from the third depth on, once, it is said that they listen (94-tips.js: a tip is player 1's), as one of them comes in sight of a pack at rest: the first two depths say it by what is seen there alone. Has it been */
function RST_taught(P) { if (!standing().some(h => Math.hypot(h.x - P.x, h.y - P.y) < 180 && ED.L.map.los(h.x, h.y, P.x, P.y))) return false; tip('rest' /* not words */, () => CAPS(TXS('tip.rest.mouse', 'tip.rest.pad', 'tip.rest.touch')), '#8fe3ff'); return true; }
/** a blow can cut the startle short. Getting up off the floor counts at once, even if knocked down again in the same step */
function RST_rose(m) { if (m && m.alive && m.RST && m.RST.P.st === 2) m.RST.P.rose = true; }
BUS.on('risen', ({ m }) => RST_rose(m), 'global');
/** whoever lost the act on the way (struck, thrown) has its things all the same. Keep looking until one is on its feet: a short flight can end there without a get-up */
function RST_ends(P) {
  let left = false; for (const m of P.all) {
    const q = m.RST; if (!m.alive || (P.rose && q.armed && q.open)) continue;
    if (m.act || m.st.stun?.rstCaught || m.air || m.falling || m.fallT > 0 || foeOverPit(m)) { left = true; continue; }
    P.rose = q.armed = q.open = true; RST_dress(m);
  } P.over = !left;
}
/** another copy of a shared world knows of a pack what its bodies say, and that it is some hero they have noticed, the nearest */
function RST_mirror(P, dt) {
  const m = P.all.find(q => q.alive && RST_still(q)), h = (PTY.all || ED.heroes).filter(q => q.alive && !q.dead).sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[0]; if (h) P.at = [h.x, h.y, 14]; if (!m) { if (P.told) { P.st = 2; P.up = (P.up || 0) + dt; } return; } P.told = true; P.up = 0; P.lvl = m.act.u;   // (told: the host's first word of them has come; up: how long none of them has rested by it)
  P.st = P.lvl >= RST.stir ? 1 : 0;
}
/** a keg that stands in their fire goes off; one that comes flying they look up at, too late */
function RST_burns(P) {
  const F = P.fire; for (const f of MOV.flying) if (Math.hypot(f.x1 - P.x, f.y1 - P.y) < 46) { P.at = [f.x1, f.y1, 20]; P.lvl = Math.max(P.lvl, .6); P.st = 1; P.heed = 1; }
  if (F && F.st === 1) for (const t of ED.L.things) if (t.kind === 'keg' && !t.dead && !t.hidden && !(t.fuse >= 0) && Math.hypot(t.x - F.x, t.y - F.y) < 13) { t.onHit({ src: nearestHero(t.x, t.y) }); t.fuse = Math.max(t.fuse, .5); P.at = [t.x, t.y, 6]; P.lvl = Math.max(P.lvl, .5); P.st = 1; P.heed = 1; }
}

/* ---------- taken as they rest ---------- */
/** one that sits: the hand over its mouth where it is, and let down beside its log */
def('finishers', 'seated', { kind: 'silent' /* not words */, pair: 'takedown', whole: true, until: 'recover', sounds: [['hnd_blade_in', .8]], fits: (h, m, at) => (RST_sits(m) && !at.lies ? { k: 2, o: { aerial: false, knees: true } } : null) });
/** one that lies asleep: a foot beside it, the blade down through the blanket, and it never wakes */
def('finishers', 'sleeper', { kind: 'silent' /* not words */, pair: 'pin', whole: true, quick: 1.15, until: 'recover', sounds: [['hnd_blade_in', .8, .85]], fits: (h, m, at) => (at.lies ? { k: 3, o: Object.assign({ lie: at.lies }, (at.pair('pin') || {}).o) } : null) });
/** a pack is gone, and none of it ever got on its feet: what they had is his. A Warden's tithe's worth, for each hero, by where they sat; and a fire that nobody has kicked is his to rest by */
function RST_spoils(P, m) {
  P.done = true; if (m.noLoot || ED.net === 'client' || !(TUNE.restSpoils > 0)) return; const d = m.level || ED.depth || 1;
  for (const h of lootHeroes()) { if (rnd() < TUNE.restSpoils) dropLoot('item', P.x, P.y, { item: makeItem({ ilvl: d + 1, rarity: Math.max(1, rollRarity(d, rnd, ((h && h.stats.magicFind) || 0) + TUNE.rarityBoost, .25)) }) }, h); for (let i = 0; i < 3; i++) dropLoot('gold', P.x, P.y, { n: Math.max(1, Math.round((5 + rnd() * 8) * TUNE.goldDrop * SCALE.gold(d))) }, h); }
  notify(CAPS(TX('rest.spoils')), '#8fe3ff', 2.4); sfx('chime', { vol: .5 });
}
BUS.on('kill', e => { const m = e.m || e.tgt, P = m && m.RST && m.RST.P; if (!P || P.done || P.all.some(q => q !== m && q.alive)) return; if (!P.rose) RST_spoils(P, m); else P.done = true; }, 'global');

/* ---------- his own steps ----------
 * He sees how loud he is: near a pack at rest every step of a run sends a ring over the floor, as far as it is heard; quiet, he goes low, and there is none. A stick half pushed is quiet, keys tapped are, and on the
 * keyboard a press of the action walk (R) has him creep till it is pressed again, or he strikes, rolls, is struck or in a fight */
/** how much of his stick hero h uses: all of it, or, creeping, as much as keeps him just unheard, whatever quickens him */
const RST_softly = h => (h.RST_soft ? Math.min(.62, (RST.quiet - 4) / Math.max(1, characterOf(h).speed * TUNE.heroRun * (h.speedMul || 1))) : 1);
/** the key: on, off; and off by itself */
function RST_keys(h) { const K = useKeys(h); if (h.RST_soft && (heroDodges(h, 0) || h.hurtT > 0 || h.dead || ED.mode !== 'level' || (h.act && h.act.skill) || inFight(h))) h.RST_soft = false; if (K && ED.mode === 'level' && !MOV.off && !uiBusy(h) && K.pressed('walk')) { K.consume('walk'); h.RST_soft = !h.RST_soft && !inFight(h); MOV.applied = true; } }
BUS.on('step', () => { if (ED.mode !== 'level') { for (const h of ED.heroes) h.RST_soft = false; return; } for (const h of ED.heroes) if (!h.net || h.bot) RST_keys(h); }, 'global');
/** hero h's foot has come down: a ring, if there is one at rest whom it could reach */
function RST_treads(S, h) { const ph = h.rig ? Math.floor(h.rig.phase / Math.PI) : 0; if (ph === h.RST_ph) return; h.RST_ph = ph; const r = RST_loud(h); if (r < 16 || h.z > 1 || !RST_by(S, h, r + 46)) return; S.rings.push({ x: h.x, y: h.y, r, t: 0 }); if (S.rings.length > 24) S.rings.shift(); }
/** the pack at rest that has one of its bodies within d of h, or null */
const RST_by = (S, h, d) => S.packs.find(P => P.st < 2 && P.near && Math.hypot(P.x - h.x, P.y - h.y) < d + 60 && P.all.some(m => m.alive && RST_still(m) && Math.hypot(m.x - h.x, m.y - h.y) < d)) || null;
/** what his body says of it (rs: the words of this step, 20-hero.js): near one at rest and unheard he goes low */
function RST_creeps(h, rs) {
  const S = ED.L && ED.L.RST; if (h.act || rs.pose || h.hurtT > 0 || heroDodges(h, 0) || h.potionT > 0 || RST_loud(h) > 0) return; if (h.RST_soft) h.RST_low = true; else if (!S || !S.packs.length) return;
  else if ((h.RST_look = (h.RST_look || 0) - 1) <= 0) { h.RST_look = 8; h.RST_low = !!RST_by(S, h, 120); } if (!h.RST_low) return; if (characterOf(h).id === 'wanderer') rs.crouch = true; else if (Math.hypot(h.vx, h.vy) > 6) rs.pose = 'crouch' /* not words */;
}

/* ---------- the picture ---------- */
BUS.on('draw', ({ r, L: L0 }) => {
  const S = L0 && L0.RST; if (!S || !L0.map) return; const t = game.time;
  if (S.rings.length) r.decal(() => { for (const q of S.rings) if (r.visible(q.x, q.y, 0, 130, 130, 130)) { const R0 = 5 + (q.r - 5) * E.ease.outQuad(q.t), k = 1 - q.t; r.groundRing(q.x, q.y, R0, '#f0eaff', .62 * k); r.groundArc(q.x, q.y, Math.max(1, R0 - 5), R0, 0, TAU, '#d8d0ff', .2 * k); } }, { emissive: .35 });
  for (const P of S.packs) {
    if (!r.visible(P.x, P.y, 0, 240, 200, 200)) continue; if (P.st < 2 && r.visible(P.x, P.y, 0, 8, 8, 8)) TRS_cardOff(P.x, P.y); const f = P.fire, T = P.table; if (f && f.st === 1) L.add(P.x, P.y, 13, 118, (.62 + .05 * Math.sin(t * 9 + P.x) + .04 * Math.sin(t * 23)) * (1 + .5 * f.flare), { color: '#ff9440' });
    if (T && !T.gone) { const u = T.t === undefined ? 0 : clamp(T.t / .3, 0, 1); r.shape('rst:table', T.x + Math.cos(T.f + Math.PI / 2) * 6 * u, T.y + Math.sin(T.f + Math.PI / 2) * 6 * u, 12 * Math.sin(Math.PI * u) * .5, { facing: T.f + Math.PI / 2, params: { a: Math.round(105 * u * u / 15) * 15, bare: T.t === undefined ? 0 : 1 } }); }
    if (T && T.t === undefined) RST_candle(r, P, T);
    for (const [x, y] of P.candles || []) RST_flame(r, x, y, 3.6 * MOV_tall(r.view), t + x);
    for (const m of P.all) {
      const q = m.RST; if (m.spawnT > 0) continue; const still = RST_still(m), W = RST_way(m);
      if (q.bare) { const c = Math.cos(q.f), s = Math.sin(q.f); r.shape(q.laid === 'staff' ? 'rst:pole' : 'rst:blade', q.x + c * 4 - s * 8.5, q.y + s * 4 + c * 8.5, 0, { facing: q.f + .9, mats: m.rig.C.metal && q.laid !== 'staff' ? { m: m.rig.C.metal + ' metal' /* not words */ } : undefined }); }
      if (!m.alive || !W.watch || !(still || (m.act && m.act.name === 'startles'))) continue; const p = m.rig.heldAt('flame' /* not words */); if (p) L.add(p[0], p[1], p[2] * MOV_tall(r.view), 58, .95, { color: '#ffb060' }); if (still && P.st < 2) r.sightCone(m, { map: L0.map, range: TUNE.restEye, fov: RST.fov, color: P.st ? WDN_COLOR.notice : WDN_COLOR.calm, alpha: P.st ? .4 : .2 });
    }
  }
}, 'global');
/** a small flame at a height, and its light */
function RST_flame(r, x, y, z, t, k = 1) { L.add(x, y, z + 3, 40 * k, .6 * (.94 + .06 * Math.sin(t * 11)), { color: '#ffb868' }); r.queue(x, y, z, g => { const q = r.w(x, y, z), s = r.view.scale; HNA_flame(g, q[0], q[1], (3.2 + .5 * Math.sin(t * 13)) * s, .9 * s, t * 7); }, { emissive: true, bias: .06 }); }
/** the light on the card table */
function RST_candle(r, P, T) { const c = Math.cos(T.f), s = Math.sin(T.f); RST_flame(r, T.x + s * 6.4, T.y - c * 6.4, 11.9 * MOV_tall(r.view), game.time + T.x, 2.1); }

/* ---------- laying them out ---------- */
/** the packs that could rest: no rare's, nobody's who has something to do already, none that has planted its banner (54d-banner.js), and none that stands by a rune circle: that crowd is there to be led into it. One
 *  that a cage hangs over (48b-hands-b.js) has it over its fire (g.cage) */
function RST_groups() {
  const runes = (ED.L && ED.L.runes) || [], cages = ED.L ? ED.L.things.filter(t => t.kind === 'HNB_cage' && !t.dead) : [], led = g => { const [x, y] = RST_mid(g); return runes.some(q => Math.hypot(q.x - x, q.y - y) < (q.r || 20) + RST.runes); };
  const flown = new Set(((ED.L && ED.L.BAN) || []).map(t => t.pack)), M = new Map(); for (const m of ED.foes) if (m.pack && m.alive && !m.boss && !flown.has(m.pack)) (M.get(m.pack) || M.set(m.pack, []).get(m.pack)).push(m); const all = [...M.values()].filter(a => a.length > 2 && a.every(m => !m.act && m.elite < 2 && !m.arch.noPack && !m.arch.takedown && (m.build === 'rig' || m.build === 'blob' || m.build === 'crawler')) && !led(a));
  for (const g of all) { const [x, y] = RST_mid(g); g.cage = cages.find(q => Math.hypot(q.x - x, q.y - y) < 60) || null; } return all;
}
/** what stands on the floor of a depth, by squares of 64 (o.of), so that a place is asked for what is near it alone: some thousand places are looked at for a depth's packs. Taken anew for each camp: the one before has put down its own */
function RST_obstacles(L0) {
  const of = new Map(), put = (x, y, r) => { const k = Math.floor(x / 64) + 1000 * Math.floor(y / 64); (of.get(k) || of.set(k, []).get(k)).push([x, y, r]); };
  for (const p of L0.props) if (!p.hidden && !p.rst && !(p.z > 0)) put(p.x, p.y, 6); for (const b of L0.torches) put(b.x, b.y, 8); for (const t of L0.things) if (!t.dead && t.kind !== 'TRS_break' && t.kind !== 'HNB_cage' && !(t.kind === 'deco' && !t.solid)) put(t.x, t.y, Math.min(t.r || 5, 30) + 2);
  RST_of(L0).of = of; L0.RST.tide = new Set((L0.MKB_fl && L0.MKB_fl.band) || []); L0.RST.risks = L0.things.filter(t => !t.dead && Object.hasOwn(RST_RISKS, t.kind)); L0.RST.kegs = L0.things.filter(t => t.kind === 'keg' && !t.dead); L0.RST.hoard = L0.TRS ? L0.TRS.chests.filter(t => !t.st) : [];
}
/** dry land even at high tide, for the last seat at a crowded table as for the first */
const RST_dry = (L0, x, y) => !L0.RST.tide.has(Math.floor(y / T16) * L0.w + Math.floor(x / T16));
/** may a body of ours be at (x, y), r wide: floor under it, and nothing on that */
function RST_free(L0, x, y, r) {
  const cell = Math.floor(y / T16) * L0.w + Math.floor(x / T16);
  if (L0.map.floorTags[cell] || L0.RST.tide.has(cell)) return false;   // (a bare floor stays bare: no sleeper in the tide's path)
  const of = L0.RST.of, a = Math.floor((x - 40) / 64), b = Math.floor((x + 40) / 64), c = Math.floor((y - 40) / 64), d = Math.floor((y + 40) / 64);
  for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const l = of.get(i + 1000 * j); if (l) for (const q of l) { const dx = q[0] - x, dy = q[1] - y, R0 = r + q[2]; if (dx * dx + dy * dy < R0 * R0) return false; } }
  return botWalkable(L0, x, y) && botWalkable(L0, x + r, y) && botWalkable(L0, x - r, y) && botWalkable(L0, x, y + r) && botWalkable(L0, x, y - r);
}
/** where one of pack P may be, as near as can be to so far (d) from its middle at angle a: on open floor, no wall between, nobody else of the pack there, nothing that throws, burns or draws whoever stands on it; [x, y], or null */
function RST_near(L0, P, a, d, r = 5) {
  for (const dd of [0, 5, -4, 10]) for (const da of [0, .18, -.18, .36, -.36, .6, -.6, .9, -.9]) { const x = P.x + Math.cos(a + da) * (d + dd), y = P.y + Math.sin(a + da) * (d + dd); if (RST_free(L0, x, y, r) && !P.all.some(m => Math.hypot(m.x - x, m.y - y) < 13) && !RST_risky(L0, x, y) && L0.map.los(P.x, P.y, x, y)) return [x, y]; } return null;
}
/** the same for one whom RST_near has no place for (rails run there, a canal, a wall): on any floor that stands still, clear of what is solid and of the others, no wall between, in the round and as near as can be to that angle, so much further out (by); [x, y], or null */
function RST_else(L0, P, a, d, r, by) {
  // (only where the usual ring is full: give the last few of a great pack a wider one. The stool goes where its sitter comes to rest, clear of whatever stands beside it)
  const seek = (ds, n) => {
    for (const dd of ds) for (let i = 0; i < n; i++) {
      const b = a + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * TAU / n, x = P.x + Math.cos(b) * (d + dd), y = P.y + Math.sin(b) * (d + dd);
      if (!EXE_open(L0, x, y, r)) continue; const q = RST_set({ x, y, r, z: 0, team: 'foe' });
      if (RST_dry(L0, q.x, q.y) && botWalkable(L0, q.x, q.y) && L0.map.floorAt(q.x, q.y) !== 'gear' && !P.all.some(m => Math.hypot(m.x - q.x, m.y - q.y) < 13) && L0.map.los(P.x, P.y, q.x, q.y)) return [q.x, q.y];
    }
    return null;
  };
  return seek(by || [0, 6, 12, 18, -5], 24) || (by ? null : seek([16, 22, 28, 34, 40, 46, 52, 58, 64, 70, 76].map(v => v - d), 48));
}
/** does something of the depth's own work reach (x, y): a magma vent's fire, a well's pull, a gale's mouth and its lane, a pad that throws; or does one hang there that he swings by, or comes down on them */
const RST_RISKS = { vent: 36, galevent: 24, windmark: 20, MKB_pad: 16, MKB_well: 0, nest: 30, bst_cocoon: 20, HNB_chain: 40, HNB_cage: 40 }, RST_risky = (L0, x, y) => L0.RST.risks.some(t => Math.hypot(t.x - x, t.y - y) < RST_RISKS[t.kind] + (t.kind === 'MKB_well' ? (t.rad || 40) + 8 : 0));
/** how open the floor is round (x, y), out to R0: the share of two dozen places about it where somebody could be, or 0 as soon as fewer than seven in ten are */
function RST_open(L0, x, y, R0 = 31) { let n = 0, no = 0; for (const [d, k] of [[1, 10], [.72, 8], [.45, 6]]) for (let i = 0; i < k; i++) { const a = i / k * TAU + d; if (RST_free(L0, x + Math.cos(a) * d * R0, y + Math.sin(a) * d * R0, 3)) n++; else if (++no > 7) return 0; } return n / 24; }
/** where foe m was put, and the middle of pack g: a bat hangs itself on a wall that the player's view shows, and nothing here may go by that */
const RST_from = m => m.MON_from || [m.x, m.y], RST_mid = g => { let x = 0, y = 0; for (const m of g) { const [a, b] = RST_from(m); x += a; y += b; } return [x / g.length, y / g.length]; };
/** what (x, y) is worth to pack g for its rest, 0 for nothing: near the way and seen from it, off his landing and the exit, nobody else's, in nobody's shadow. least: what it must be worth to be asked for further (the dear questions come last) */
function RST_worth(L0, g, W, x, y, least = 0) {
  if (!botWalkable(L0, x, y) || Math.hypot(x - L0.start.x, y - L0.start.y) < RST.off || Math.hypot(x - L0.exit.x, y - L0.exit.y) < 84) return 0; const off = W.off(x, y); if (off < 0 || L0.RST.packs.some(P => Math.hypot(P.x - x, P.y - y) < 110)) return 0;
  const rich = L0.RST.hoard.some(t => { const d = Math.hypot(t.x - x, t.y - y); return d > 34 && d < 96; }) ? 1.4 : 1;   // (a chest beside them: something to be quiet for)
  let s = rich * 1.2 * (off < 3 ? .35 : off < 11 ? 1 : .6); if (s <= least) return 0; let near = 140 * 140; for (const m of ED.foes) if (m.alive && m.pack !== g[0].pack) { const [a, b] = RST_from(m), d = (a - x) * (a - x) + (b - y) * (b - y); if (d < near) near = d; }
  s = s / 1.2 * clamp(Math.sqrt(near) / 90, .15, 1.2); if (s <= least) return 0; s *= RST_shown(W, x, y); if (s <= least) return 0; if (!W.seen(x, y)) s *= .3; if (s <= least) return 0; return TRS_behind(L0, x, y) ? s * .15 : s;
}
/** how well one who runs in along the way gets to see a camp at (x, y), .3 to 1: the depth's title stands over what is ahead of him for his first six seconds, the map in the corner (the eye is to the south-east of him in one view,
 *  to the south in the others: TRS_titled, 54-treasure.js, for one who stands in his landing) */
function RST_shown(W, x, y) {
  let n = 0, t = 0; for (let i = 0; i < Math.min(32, W.path.length); i++) { const dx = x - W.path[i][0], dy = y - W.path[i][1], d = Math.hypot(dx, dy); if (d < 70 || d > 190) continue; n++; if ((dx + dy > -190 && dx + dy < -32 && Math.abs(dx - dy) < 150) || (dy > -100 && dy < -16 && Math.abs(dx) < 90)) t++; } return n ? 1 - .7 * t / n : 1;
}
/** is (x, y) where he who goes straight to the waystone has it well on his picture: a line to it from a cell of his way within 105 (a desktop's half picture is some 120 wide) */
const RST_met = (L0, W, x, y) => W.off(x, y) < 11 && W.path.some(([a, b]) => Math.hypot(a - x, b - y) < 105 && L0.map.los(a, b, x, y));
/** a place for pack g's camp near where it stood, open R0 round: [x, y], or null. g.must: one that is met on the straight way, and it may be so far from where they stood. fits(x, y): room for a whole formation */
function RST_spot(L0, R, g, W, R0 = 31, fits = null) {
  const [gx, gy] = RST_mid(g), far = g.must || 90; let best = null, bs = 0;
  for (let k = 0; k < 240; k++) {
    const a = R() * TAU, d = Math.sqrt(R()) * far, x = gx + Math.cos(a) * d, y = gy + Math.sin(a) * d; if (!RST_free(L0, x, y, 9)) continue; let s = RST_worth(L0, g, W, x, y, bs); if (s <= bs) continue; const o = RST_open(L0, x, y, R0); s *= o; if (s <= bs) continue;
    if (RST_risky(L0, x, y) || TRS_room(L0, x, y, 9) !== true || L0.RST.kegs.some(t => Math.hypot(t.x - x, t.y - y) < 30) || (g.must && !RST_met(L0, W, x, y)) || (fits && !fits(x, y))) continue; bs = s; best = [x, y];
  }
  return best;
}
/** right under cage C, for a pack it hangs over: a blow at its ring, off to a side, and it comes down on their fire and on all who sit there. [x, y], or null where there is no room, or another pack has it */
function RST_under(L0, C, must, W) {
  if ((must && !RST_met(L0, W, C.x, C.y)) || L0.RST.packs.some(P => P.cage === C || Math.hypot(P.x - C.x, P.y - C.y) < 110) || Math.hypot(C.x - L0.start.x, C.y - L0.start.y) < RST.off || !RST_free(L0, C.x, C.y, 9) || !RST_open(L0, C.x, C.y, 27)) return null; L0.RST.risks = L0.RST.risks.filter(t => t !== C); return [C.x, C.y];
}
/** how high the wall in cell (x, y) stands whatever the view, 0 where one of them cuts it down for the floor behind it (50-levels-core.js, deepCutaway). By no view in particular: every copy of a shared world lays them the same */
function RST_stands(m, x, y) { const t = m.types[m.cell(x, y)]; if (!t || !(t.h > 0)) return 0; for (let k = 1; k < 5; k++) if (m.cell(x - k, y) === 0 || m.cell(x, y - k) === 0 || m.cell(x - k, y - k) === 0) return 0; return t.h; }
/** a stretch of wall for n of pack g side by side, gap apart, their backs to it and their faces to whoever looks on (it stands to their north or their west): { x, y, dx, dy, f, h }, its first place and the way along it, or null.
 *  high: the least height of it */
function RST_wall(L0, R, g, W, n, gap, high = 20, far = 110) {
  const [gx, gy] = RST_mid(g), m = L0.map, len = Math.ceil(((n - 1) * gap + 10) / T16); let best = null, bs = 0; const hi = (x, y) => RST_stands(m, x, y);
  for (let cy = Math.floor((gy - far) / T16); cy <= (gy + far) / T16; cy++) for (let cx = Math.floor((gx - far) / T16); cx <= (gx + far) / T16; cx++) for (const [dx, dy] of [[1, 0], [0, 1]]) {
    let ok = true; for (let i = 0; i < len && ok; i++) { const x = cx + dx * i, y = cy + dy * i; ok = m.walkable(x, y) && m.walkable(x + dy, y + dx) && hi(x - dy, y - dx) >= high && RST_free(L0, (x + .5) * T16, (y + .5) * T16, 4) && !RST_risky(L0, (x + .5) * T16, (y + .5) * T16); } if (!ok) continue;
    const x0 = cx * T16 + (dx ? 0 : 5), y0 = cy * T16 + (dy ? 0 : 5), X = x0 + dx * len * 8, Y = y0 + dy * len * 8, s = RST_worth(L0, g, W, X + dy * 6, Y + dx * 6, bs / 1.65) * (dx ? 1.5 : 1) * (.9 + .2 * R()); if (s > bs && !L0.RST.kegs.some(t => Math.abs((t.x - X) * dx + (t.y - Y) * dy) < len * 8 + 8 && Math.abs((t.x - X) * dy + (t.y - Y) * dx) < 34)) { bs = s; const lead = (len * T16 - (n - 1) * gap) / 2; best = { x: x0 + dx * lead, y: y0 + dy * lead, dx, dy, f: dx ? Math.PI / 2 : 0, h: hi(cx - dy, cy - dx) }; }
  }
  return best;
}
/** on a client of a shared world: the act as the host's own is there (98-net.js, netActPut), from the first frame: a round's first records are filled up from what this copy has itself */
function RST_stands_in(m) { const S = REG.foeActs.rests; m.actN = (m.actN || 0) + 1; m.act = { net: true, name: S.id, spec: S, rank: 1, n: m.actN, t: 0, u: 0 }; for (const k of FOE_FLAGS) m.act[k] = !!S[k]; }
/** foe m of pack P rests that way at (x, y), facing f */
function RST_put(P, m, as, x, y, f, z = 0) {
  m.x = m.homeX = x; m.y = m.homeY = y; m.z = z; m.vx = m.vy = 0; m.facing = f; const W = REG.rests[as], w = m.rig && m.rig.o.weapon; m.RST = { P, as, x, y, f, face: f, z0: z, laid: W.on && (w === 'sword' || w === 'staff') ? w : null }; P.all.push(m);
  { const own = m.onBeforeHit; m.onBeforeHit = own ? function (hit, amt) { return own.call(this, hit, RST_caught.call(this, hit, amt)); } : RST_caught; }   // (before any guard of its own: a ward that takes the whole of a blow had the pack sleep on under his bolts)
  m.hear = (k, at) => RST_hears(P, m, k, at, (at.loud || 0) > 60 ? at.loud : 0); if (ED.net !== 'client') foeAct(m, { name: 'rests' }); else RST_stands_in(m); m.ai.aware = false; m.MON_roost = false;
}
/** pack P has been laid: whoever lies a little into a wall or a log is out of it now, and not in its first step, when he comes near (RST_away) */
function RST_stills(P) { for (const m of P.all) { RST_set(m); const q = m.RST; q.x = m.homeX = m.x; q.y = m.homeY = m.y; } }
function RST_set(m) { for (let k = 0; k < 6; k++) { const x = m.x, y = m.y; collideUnit(m); if (m.x === x && m.y === y) break; } return m; }
/** he comes so near to a pack for the first time that it might be on his picture: they have been down since long ago, each at a moment of its own (nothing of a figure goes on while nobody is near: without this he would see
 *  them sit down). One of them a step, the nearest pack's first: thirty in the first frame of a depth would be felt */
function RST_settles(P) {
  const k = P.sat = P.sat || 0, m = P.all[k]; if (++P.sat >= P.all.length) P.settled = true; if (!m || !m.alive || !RST_still(m)) return;
  const W = RST_way(m), s = { x: m.x, y: m.y, z: m.z, facing: m.facing }, n = 7 + 9 * ((m.ph * 7) % 1); if (m.rig) { Object.assign(s, W.rig(m, 0, P)); m.rig.snap(s); for (let i = 0; i < n; i++) m.rig.update(.13, s); }
  else if (m.build === 'crawler' && m.body) { Object.assign(s, { vx: 0, vy: 0, pose: {} }); m.body.init = false; m.body.update(.02, s); s.pose = W.crawler(m, 0, P); for (let i = 0; i < 8; i++) m.body.update(.1, s); }   // (its feet are planted anew, and then drawn in under it)
}
/** a blanket under one that lies at (x, y), each of its own dye */
const RST_DYES = [['#4a3438', '#6a4644'], ['#3a4038', '#5a5e4c'], ['#3c3a4c', '#5a566a'], ['#4e4232', '#6e5c42']];
const RST_mat = (L0, R, x, y, f) => { const [b, s] = RST_DYES[Math.floor(R() * RST_DYES.length)]; return RST_prop(L0, 'rst:mat', x, y, f, 1, { b: b + ' cloth' /* not words */, s }); };
const RST_prop = (L0, id, x, y, f, scale = 1, mats) => { const p = { name: id, shape: id, x, y, z: 0, rst: 1, o: { size: 1 }, so: { facing: f, scale, mats } }; L0.props.push(p); return p; };
const RST_pack = (L0, g, kind, x, y, o) => { const P = Object.assign({ id: g[0].pack, kind, x, y, all: [], lvl: 0, st: 0, near: false, at: null }, o); RST_of(L0).packs.push(P); return P; };
/** where the one on watch stands, so far from the middle: on floor, in sight of them, toward the way he comes by, and out of sight of his landing, and on nobody of the pack who lies there already (all); [angle, far] or null */
function RST_post(L0, W, x, y, all = [], far = 44) {
  let best = null, bd = 1e9; for (let q = 0; q < 24; q++) { const b = q / 24 * TAU, X = x + Math.cos(b) * far, Y = y + Math.sin(b) * far; if (!RST_free(L0, X, Y, 5) || RST_risky(L0, X, Y) || all.some(m => Math.hypot(m.x - X, m.y - Y) < 9) || !L0.map.los(x, y, X, Y) || (Math.hypot(X - L0.start.x, Y - L0.start.y) < TUNE.restEye + 34 && L0.map.los(X, Y, L0.start.x, L0.start.y))) continue; const v = W.at(X, Y); if (v >= 0 && v < bd) { bd = v; best = b; } } return best === null ? null : [best, far];
}
/** m of pack P lies down at that angle, so far from the middle: across it, on a blanket if it is a person */
function RST_bed(L0, R, P, m, as, a, d) { const q = RST_near(L0, P, a, d, 6) || RST_near(L0, P, a + Math.PI, d + 8, 5) || RST_else(L0, P, a, d, m.r) || [P.x, P.y], f = Math.atan2(q[1] - P.y, q[0] - P.x) + Math.PI / 2 + (R() - .5) * .3; RST_put(P, m, as, q[0], q[1], f); if (as === 'sleeps') RST_mat(L0, R, q[0], q[1], f + Math.PI / 2); }
/** m keeps watch there. It looks past the way he comes by, now to this side and now to the other: its light goes over that and is gone again, and he who waits for it gets by */
const RST_guard = (P, m, R, x, y, [a, far]) => RST_put(P, m, 'watch' /* not words */, x + Math.cos(a) * far, y + Math.sin(a) * far, a + (R() < .5 ? -.75 : .75));
/** the seats about a fire, the best first: whoever looks on stands to the south-east of it (iso) or to the south, so that side is left open. A sleeper lies there: it hides nothing */
const RST_SEATS = [225, 165, 285, 120, 330].map(RST_deg), RST_BEDS = [[22, 29], [92, 30], [250, 36], [190, 40]].map(([a, d]) => [RST_deg(a), d]);
/** who does what about a fire, the first of them the one a newcomer sees: a tale, a lute, a sleeper, and one on watch as soon as there are five */
const RST_EVENINGS = [['tells', 'hears', 'sleeps', 'plays', 'watch', 'drinks', 'dozes', 'warms'], ['drinks', 'plays', 'watch', 'hears', 'sleeps', 'dozes', 'tells', 'warms'], ['tells', 'hears', 'watch', 'drinks', 'dozes', 'sleeps', 'plays', 'sleeps'], ['warms', 'dozes', 'watch', 'tells', 'hears', 'sleeps', 'drinks', 'sleeps']];
/** which way of resting is foe m's, of a list: a Brute gnaws, what is no person's puddles, the others as they come */
const RST_as = (m, list) => (m.build !== 'rig' ? 'puddles' : m.kind === 'brute' ? 'gnaws' : list.shift() || 'dozes');
/** def('camps', id, { share: how often it is dealt, by weight; may(g): is it one for this pack; lay(L0, R, g, W): lays it, true or false; first(P): [who, how] has something to do as they wake }) */
def('camps', 'fire', { share: 5, may: g => g.filter(m => m.build === 'rig').length > 2, lay(L0, R, g, W) {
  const at = g.cage ? RST_under(L0, g.cage, g.must, W) : RST_spot(L0, R, g, W); if (!at) return false; const [x, y] = at, P = RST_pack(L0, g, 'fire', x, y, { fire: TRS_putFire(x, y), cage: g.cage || null }), seats = RST_SEATS.slice(), beds = RST_BEDS.slice(), as0 = RST_EVENINGS[(L0.depth || 1) < 3 && L0.RST.packs.length < 2 ? 0 : Math.floor(R() * RST_EVENINGS.length)].slice();
  { const u = P.fire.use, can = u.can; u.can = (h, q) => !P.all.some(m => m.alive && (RST_still(m) || Math.hypot(m.x - x, m.y - y) < 70)) && can(h, q); }   // (it is theirs, as long as one of them is there)
  for (const m of g.slice().sort((a, b) => (a.build === 'rig' ? 0 : 1) - (b.build === 'rig' ? 0 : 1))) {
    let as = RST_as(m, as0), post = as === 'watch' ? RST_post(L0, W, x, y, P.all) : null; if (as === 'watch' && !post) as = as0.shift() || 'dozes'; const S = REG.rests[as];
    if (post) { RST_guard(P, m, R, x, y, post); continue; }
    if (as === 'sleeps' || as === 'puddles') { RST_bed(L0, R, P, m, as, ...(beds.shift() || [R() * TAU, 40])); continue; }
    const a = seats.length ? seats.shift() : R() * TAU, d = S.on === 'seat' ? RST.ring : RST.ring + (m.scale > 1.2 || m.kind === 'brute' ? 9 : 4), q = RST_near(L0, P, a, d); if (!q) { RST_bed(L0, R, P, m, 'sleeps', a, 34); continue; } const [X, Y] = q, f = Math.atan2(y - Y, x - X) + (as === 'tells' ? -.3 : as === 'hears' ? .3 : 0); RST_put(P, m, as, X, Y, f); if (S.on === 'seat') RST_prop(L0, 'rst:log', X, Y, f); else if (as === 'gnaws') RST_prop(L0, 'rst:bones', X + Math.cos(f) * 9 + 4, Y + Math.sin(f) * 9 + 3, f);
  }
  return true;
}, first: P => { const m = P.fire && P.fire.st === 1 ? RST_across(P, P.x, P.y) : null; return m && [m, 'kick' /* not words */]; } });
def('camps', 'beds', { share: 3, may: g => g.length > 3 && g.every(m => m.build === 'rig' && m.kind !== 'brute'), lay(L0, R, g, W) {   // (the fire burnt low, all of them asleep about it but one)
  const at = RST_spot(L0, R, g, W, 34); if (!at) return false; const [x, y] = at, P = RST_pack(L0, g, 'beds', x, y, { fire: TRS_putFire(x, y) }), post = RST_post(L0, W, x, y), n = g.length - 1; P.fire.st = 2;
  g.forEach((m, i) => { if (!i) { if (post) RST_guard(P, m, R, x, y, post); else { const [X, Y] = RST_else(L0, P, 3.9, 22, m.r) || at; RST_put(P, m, 'warms', X, Y, Math.atan2(y - Y, x - X)); } return; }
    RST_bed(L0, R, P, m, 'sleeps', (i - .5) / n * TAU + .35, 25 + (i % 2) * 3); }); return true;
} });
def('camps', 'cards', { share: 9, may: g => g.filter(m => ['knight', 'bulwark', 'duelist'].includes(m.kind)).length > 2 && g.every(m => m.build === 'rig'), lay(L0, R, g, W) {
  const at = RST_spot(L0, R, g, W, 28); if (!at) return false; const [x, y] = at, P = RST_pack(L0, g, 'cards', x, y, { table: { x, y, f: 0, body: addThing(L0, { kind: 'deco' /* not words */, deco: 'table' /* not words */, x, y, z: 0, r: 8.5, solid: true, hittable: false }) } }), seats = [235, 160, 310].map(RST_deg), as0 = ['bets', 'bets', 'bets', 'watch', 'sleeps', 'looks', 'dozes', 'sleeps'], beds = [[95, 32], [18, 36], [200, 40]].map(([a, d]) => [RST_deg(a), d]);
  for (const m of g) {
    let as = as0.shift() || 'dozes', post = as === 'watch' ? RST_post(L0, W, x, y, P.all) : null; if (as === 'watch' && !post) as = as0.shift() || 'looks'; if (post) { RST_guard(P, m, R, x, y, post); continue; }
    const seat = as === 'bets' ? seats.shift() : 0, at1 = as === 'bets' ? RST_else(L0, P, seat, 17.5, m.r, [0]) : null; if (at1) { const [X, Y] = at1, a = seat + E.angDiff(seat, Math.atan2(Y - y, X - x)); RST_put(P, m, as, X, Y, a + Math.PI); addThing(L0, TRS_fragile(RST_prop(L0, 'rst:stool', X, Y, a), null)); continue; }   // (his stool stands on open floor, or he lies down: a wall had put one off it, and he sat on the air)
    if (as !== 'looks') { RST_bed(L0, R, P, m, 'sleeps', ...(beds.shift() || [R() * TAU, 40])); continue; } const q = RST_near(L0, P, RST_deg(272), 31) || RST_else(L0, P, RST_deg(272), 31, m.r) || at; RST_put(P, m, as, ...q, Math.atan2(y - q[1], x - q[0]));
  }
  return true;
}, first: P => { const m = P.table.t === undefined ? RST_across(P, P.x, P.y) : null; return m && [m, 'flip' /* not words */]; } });
def('camps', 'wall', { share: 9, may: g => g.every(m => m.build === 'rig' && m.rig.o.skeleton), lay(L0, R, g, W) {
  const w = RST_wall(L0, R, g, W, g.length, 13); if (!w) return false; const mid = (g.length - 1) * 6.5, P = RST_pack(L0, g, 'wall', w.x + w.dx * mid, w.y + w.dy * mid, { candles: [] }), out = [Math.cos(w.f), Math.sin(w.f)];
  for (let i = 0; i < g.length - 1; i += 2) { const X = w.x + w.dx * (13 * i + 6.5) + out[0] * (13 + 3 * R()), Y = w.y + w.dy * (13 * i + 6.5) + out[1] * (13 + 3 * R()); if (!botWalkable(L0, X, Y)) continue; P.candles.push([X, Y]); RST_prop(L0, 'rst:candle', X, Y, i); }   // (a stub at the feet of every other: bones are dark by a dark wall, and he should see them from the way)
  g.forEach((m, i) => RST_put(P, m, i === 2 && g.length > 4 ? 'dozes' : 'slumps', w.x + w.dx * 13 * i + w.dy * R() * 1.5, w.y + w.dy * 13 * i + w.dx * R() * 1.5, w.f + (R() - .5) * .5)); return true;
} });
def('camps', 'heap', { share: 4, may: g => g.every(m => (m.build === 'blob' && !m.arch.flies) || m.build === 'crawler'), lay(L0, R, g, W) {
  // (the heap goes down in one piece: every foot of its ring needs its own floor, even where most of the ground round the middle is open)
  const n = g.length, r = Math.max(...g.map(m => m.r * (m.scale || 1))), ring = n > 4 ? n - 1 : n, d = Math.max(r * 1.05, r * .95 / Math.sin(Math.PI / Math.max(3, ring)));
  const feet = g.map((m, i) => { const a = i / ring * TAU + .6; return i < ring ? [Math.cos(a) * d, Math.sin(a) * d, a] : [0, 0, null]; });
  const at = RST_spot(L0, R, g, W, 20, (x, y) => feet.every(([dx, dy, a], i) => {
    const q = RST_set({ x: x + dx, y: y + dy, r: g[i].r, z: a === null ? r * .9 : 0, team: 'foe' });
    return RST_dry(L0, q.x, q.y) && botWalkable(L0, q.x, q.y) && L0.map.floorAt(q.x, q.y) !== 'gear' && L0.map.los(x, y, q.x, q.y) && !RST_risky(L0, q.x, q.y);
  }));
  if (!at) return false; const [x, y] = at, P = RST_pack(L0, g, 'heap', x, y);
  g.forEach((m, i) => { const [dx, dy, a] = feet[i], up = a === null; RST_put(P, m, 'puddles', x + dx, y + dy, up ? RST_deg(70) : a + .9, up ? r * .9 : 0); m.RST.out = up ? R() * TAU : a; }); return true;
} });
def('camps', 'vigil', { share: 9, may: g => g.every(m => m.kind === 'cultist' || m.kind === 'monk'), lay(L0, R, g, W) {
  const at = RST_spot(L0, R, g, W, 28); if (!at) return false; const [x, y] = at, P = RST_pack(L0, g, 'vigil', x, y, { candles: [] }), n = g.length, d = Math.max(20, n * 3.4); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3, X = x + Math.cos(a) * 9, Y = y + Math.sin(a) * 9; P.candles.push([X, Y]); RST_prop(L0, 'rst:candle', X, Y, a); }
  g.forEach((m, i) => { const a = (i + .5) / n * TAU, [X, Y] = RST_else(L0, P, a, d, m.r) || at; RST_put(P, m, 'prays', X, Y, Math.atan2(y - Y, x - X)); }); return true;
} });
def('camps', 'roost', { share: 9, may: g => g.every(m => m.kind === 'bat'), lay(L0, R, g, W) {
  const w = RST_wall(L0, R, g, W, g.length, 10, 26); if (!w) return false; const mid = (g.length - 1) * 5, P = RST_pack(L0, g, 'roost', w.x + w.dx * mid, w.y + w.dy * mid);
  g.forEach((m, i) => RST_put(P, m, 'hangs', w.x + w.dx * 10 * i, w.y + w.dy * 10 * i, w.f, Math.min(w.h - 7, 30) - (i % 2) * 4)); return true;
} });
/** pack g is laid to rest: the kind of camp by weight among those it may have, the next where there is no place for one */
function RST_lays(L0, R, g, W, only) { RST_obstacles(L0); if (g.cage) only = 'fire' /* not words */; const all = Object.entries(REG.camps).filter(([id, C]) => (!only || id === only) && C.may(g)); let done = false; while (all.length && !done) { let q = R() * all.reduce((s, [, C]) => s + C.share, 0), i = 0; while (i < all.length - 1 && (q -= all[i][1].share) > 0) i++; done = !!all[i][1].lay(L0, R, g, W); all.splice(i, 1); } L0.RST.of = L0.RST.risks = L0.RST.kegs = L0.RST.hoard = null; if (done) RST_stills(L0.RST.packs[L0.RST.packs.length - 1]); return done; }
def('placers', 'rest', { dressed: true, last: true, place(L0, R) {
  if (!L0.exit || !(TUNE.restShare > 0)) return; const W = TRS_way(L0), all = RST_groups(), depth = L0.depth || 1, told = L0.rec && L0.rec.rest; let n = Math.floor(new Set(ED.foes.map(m => m.pack).filter(Boolean)).size * TUNE.restShare + R()); if (depth < 3) n = Math.max(1, n); if (told !== undefined) n = told;
  const early = g => { const [x, y] = RST_mid(g), o = W.off(x, y); return o < 0 ? 9 : W.along(x, y) + (o > 16 ? 1 : o * .01) + .35 * (1 - RST_shown(W, x, y)); };
  if (depth < 3 && n > 0) { const L = all.filter(g => g.length > 3).sort((a, b) => early(a) - early(b)); let first = null; for (const must of [90, 220, 0]) for (const g of L) if (!first) { g.must = must; if (RST_lays(L0, R, g, W, 'fire')) first = g; g.must = 0; } if (first) { all.splice(all.indexOf(first), 1); n--; } }   // (the depths that most people see have one where the first pack is met, a fire, on the picture of whoever goes straight through; a pack further off comes there, if none stands so)
  for (const g of all.map(g => [R() * (g[0].build === 'rig' ? 1 : 1.8), g]).sort((a, b) => a[0] - b[0]).map(q => q[1])) { if (n <= 0) break; if (RST_lays(L0, R, g, W)) n--; }   // (people before beasts: there is more to see in them)
}, start(L0, back) {   // (he has been home: a depth that is left ends every act of its foes', 30-foe-acts.js. Who slept as he went sleeps as he comes)
  if (back && L0.RST) for (const P of L0.RST.packs) if (P.st < 2) { P.st = P.lvl = 0; P.settled = false; P.sat = 0; for (const m of P.all) if (m.alive && !m.act) { foeAct(m, { name: 'rests' }); m.ai.aware = false; } }   // (in this order: a bat's mind, as it stops, says that it is awake)
} });

/* ---------- a Warden laid down ----------
 * One that was silenced before it rang lies there with its bell. A tap of the use button rings that by hand, once: whoever hears it comes to the bell, at a walk, knowing of nobody, looks about, and finds him, or a
 * keg; a hold takes the body by the heels and drags it off. For another Warden's light on one of its own (and the watch's of a pack at rest) sends it there, and beside the body it knows enough: it rings.
 * u.at of its use says whether the bell is spent, so every copy of a shared world knows; where the body lies each works out from who has it by the heels */
const RST_BELL = { strokes: [.2, .42, .64], secs: .86, slow: .56, gap: 19.5, stay: 3.2, see: 112, wide: 2.5, beside: 22, near: 30 };
E.gesture('rstHauled', { rank: 'hit', word: true, fade: .001, out: .1, loop: true, keep: ['one', 'two'], beats: [['falls', .02], ['one', .34], ['two', .34]], poses: {
  falls: { hips: [0, 0, -.88], bend: [-1.58, 0, 0], footL: [.8, .1, .62], footR: [.8, .1, .62], handL: [-1, .3, -.1], handR: [-1, .36, -.1], head: [.2, -.5], ease: 'inOut' },
  one: { hips: [0, .03, -.86], bend: [-1.56, .08, .06], footL: [.8, .1, .66], footR: [.8, .1, .58], handL: [-.95, .25, -.06], handR: [-.98, .42, -.12], head: [.35, -.5], ease: 'inOut' },
  two: { hips: [0, -.03, -.88], bend: [-1.58, -.08, -.06], footL: [.8, .1, .58], footR: [.8, .1, .66], handL: [-.98, .42, -.12], handR: [-.95, .25, -.06], head: [-.25, -.5], ease: 'inOut' } } });
/** a Warden left with its bell is still in play, even before the first step that gives it a use, and after the bell was spent: it can still be dragged */
const RST_kept = m => !MOV.off && ED.mode === 'level' && m.kind === 'warden' && !!m.lies && !m.lies.bones && !m.gone && !(m.ai.wd && m.ai.wd.rung);
/** the body of Warden m, once it lies: B: { m, u: its use, seen: another has been to it } */
function RST_laid(L0, m) {
  const B = { m, seen: false, u: null }; RST_of(L0).laid.push(B); m.RST_laid = B;
  B.u = addUse(L0, { of: m, r: 13, can: () => !m.EXE_x && !(m.z > 1) && RST_kept(m), text: () => TX(B.u.at < 1 ? 'rest.prompt.bell' : 'rest.prompt.drag'), verb: () => TX(B.u.at < 1 ? 'rest.verb.bell' : 'rest.verb.drag'), press: h => (B.u.at < 1 ? RST_rings(h, B) : false), hold: (h, u) => RST_hauls(B) });
}
/** he kneels by it and shakes the bell, three strokes; a blow, a roll or a step breaks it off, and with the last it is spent */
function RST_rings(h, B) {
  MOV.applied = true; let n = 0; const T = RST_BELL, a = angTo(h, B.m);
  return startAction(h, { name: 'RST_ring' /* not words */, atUse: B.u, cancel: true, frail: true, moveK: 0, face: a, rig: { pose: 'kneel' },
    update(dt) {
      if (useGone(B.u) || !useMine(B.u, h) || !useHeld(B.u, h) || Math.hypot(...MOV_stick(h)) > .1) return false;   // (a step breaks it off. Another blade can have broken the ice since his first stroke)
      this.t += dt; h.vx = h.vy = 0; this.rig = { pose: 'kneel', work: clamp((this.t - .06) / .22 % 1, .001, 1) }; if (n < 3 && this.t >= T.strokes[n]) { n++; const last = n === 3; asWorld(() => { RST_tells(B.m, last ? 'bells' : 'bell' /* not words */); if (last) { B.u.at = 1; RST_calls_all(h, B); } }, B.u); } return this.t < T.secs; } });
}
/** the bell has been heard: all within earshot who know of nobody go there (30-foe-acts.js: the act 'called'); a pack at rest is up first; another Warden goes to see */
function RST_calls_all(h, B) {
  if (ED.net === 'client') return; const L0 = ED.L, m = B.m, noise = { x: m.x, y: m.y, z: 12, loud: TUNE.wardenAlarm }, F = new E.FlowField(L0.map), K = { x: m.x, y: m.y, F, by: h }; F.update(m.x, m.y); let n = 0;
  for (const P of RST_of(L0).packs) if (P.st < 2 && P.all.some(q => q.alive && E.hears(q, noise, L0.map) > .05)) { P.called = K; P.at = [m.x, m.y, 14]; RST_wakes(P, null, null); }
  for (const q of ED.foes) { if (!q.alive || q.boss || q.dormant || q.spawnT > 0 || !(E.hears(q, noise, L0.map) > .05)) continue; if (q.RST && q.RST.P.called === K) { n++; continue; } if (q.arch.takedown) { q.hear(E.hears(q, noise, L0.map), noise); n++; continue; } if (q.act || q.ai.aware || !RST_goes(q)) continue; if (foeAct(q, { name: 'called', K, wait: RST_r(0, .5) })) n++; }
  for (const q of ED.foes) if (q.alive && !q.boss && q.ai.aware) { const d = Math.hypot(q.x - m.x, q.y - m.y); if (d < 60) n++; }
  BUS.emit('alarm', { m, n, by: h }); handsEvent('rang', { h, what: 'bell', n });
}
/** one that walks where it likes: no Warden, no bat on its wall, nothing that keeps to its place */
const RST_goes = m => !m.arch.takedown && m.speed > 0 && (m.build === 'rig' || m.build === 'blob' || m.build === 'crawler') && !m.MON_roost;
/** does m, on its way to the bell or standing by it, see one of them: { x, y } of the hero, or null */
function RST_spies(m, far, wide) { for (const h of standing()) { const d = Math.hypot(h.x - m.x, h.y - m.y); if (d < far * TRS_hush(h) && (d < 14 || Math.abs(E.angDiff(m.facing, Math.atan2(h.y - m.y, h.x - m.x))) < wide / 2) && E.sees(m, h, { map: ED.L.map, range: far, fov: wide }).seen) return h; } return null; }
def('foeActs', 'called', { rank: 1, noMind: true,
  update(dt, m, a) {
    const K = a.K, L0 = ED.L; if (!K || !L0) return false; if (a.wait > 0) { a.wait -= dt; m.vx = m.vy = 0; m.facing = E.approachAng(m.facing, Math.atan2(K.y - m.y, K.x - m.x), dt * 5); return true; }
    if ((a.look = (a.look || RST_r(0, .15)) - dt) <= 0) { a.look = .15; const h = RST_spies(m, RST_BELL.see, RST_BELL.wide); if (h) { AI.aware(m, 999); return false; } }
    const dx = K.x - m.x, dy = K.y - m.y, d = Math.hypot(dx, dy), k = statusSpeed(m), at = a.room0 || (a.room0 = RST_BELL.beside + ((m.ph * 13) % 1) * RST_BELL.near);
    if (a.there || d < at) { a.there = (a.there || 0) + dt; m.vx = approach(m.vx, 0, 400 * dt); m.vy = approach(m.vy, 0, 400 * dt); if (a.f0 === undefined) a.f0 = Math.atan2(dy, dx); m.facing = E.approachAng(m.facing, a.f0 + 1.9 * Math.sin(a.there * 1.7 + m.ph), dt * 4); a.u = clamp(a.there / RST_BELL.stay, 0, 1); if (a.there > RST_BELL.stay) { m.homeX = m.x; m.homeY = m.y; return false; } return true; }
    if ((a.sofar = (a.sofar || 0) + dt) > 14) return false; const w = K.F.dir(m.x, m.y, K.x, K.y), v = m.speed * 1.1 * k; let ux = w[0], uy = w[1]; for (const q of ED.foes) if (q !== m && q.alive) { const ex = m.x - q.x, ey = m.y - q.y, e2 = ex * ex + ey * ey; if (e2 > .01 && e2 < 144) { ux += ex / e2 * 3; uy += ey / e2 * 3; } } const l = Math.hypot(ux, uy) || 1;
    m.vx = approach(m.vx, ux / l * v, 380 * dt); m.vy = approach(m.vy, uy / l * v, 380 * dt); if (Math.hypot(m.vx, m.vy) > 6) m.facing = E.approachAng(m.facing, Math.atan2(m.vy, m.vx), dt * 8); return true;
  }, struck(hit, m) { m.ai.aware = true; endFoeAct(m); }, wear: { rig: (m, u) => (u > 0 ? { act: 'wait' } : {}), blob: m => ({ walk: true, squash: .08 * Math.sin(RST_t(m) * 9), flap: m.arch.flies ? 1 : 0, look: [Math.cos(m.facing) * 30, Math.sin(m.facing) * 30] }), crawler: () => ({}) } });
/** he has it by the heels: he goes backward, slowly, and it comes after him */
const RST_hauls = B => ({ secs: Infinity, ring: 0, bare: true, act: { moveK: RST_BELL.slow, haul: B, quiet: true }, tick(h) { if (h.act && h.act.haul) h.act.face = angTo(h, B.m); },
  rig(h) { const m = B.m, a = angTo(h, m), c = Math.cos(a), s = Math.sin(a), d = clamp(Math.hypot(m.x - h.x, m.y - h.y) - 6, 5, 10), z = (h.z || 0) + 7, at = q => [h.x + c * d - s * q, h.y + s * d + c * q, z]; return Object.assign(Math.hypot(h.vx, h.vy) > 6 && characterOf(h).id === 'dan' ? { pose: 'crouch', expr: 'grit' } : { pull: d, gripZ: z, expr: 'grit' /* not words */ }, E.contact('handL', at(-2.2)), E.contact('handR', at(2.2))); } });
const RST_HAULED = () => ({ rstHauled: true });
/** the body after the heels, on every copy: along the floor behind whoever has it, its feet to him; let go it lies as it was dragged */
function RST_follows(B, dt) {
  const m = B.m, h = B.u.who, on = !!h && !!h.act && h.act.atUse === B.u && h.act.name === 'HND_hold' /* not words */ && !h.dead; if (!on) { if (B.on) { B.on = false; m.lies.says = null; m.lies.still = false; sfxAt('hnd_body_stone', m, { vol: .4 }); } return; }
  if (!B.on) { B.on = true; const q = n => m.rig.worldOffset(m.rig.J[n]), H = q('head'), F1 = q('footL'), F2 = q('footR'); m.facing = Math.atan2((F1[1] + F2[1]) / 2 - H[1], (F1[0] + F2[0]) / 2 - H[0]); const L0 = m.lies || {}; m.lies = { lie: 'back', says: RST_HAULED, t: 9, el: L0.el, char: L0.char, ice: L0.ice }; } m.lies.still = false; const dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1; m.facing = E.approachAng(m.facing, Math.atan2(dy, dx), dt * 10); if (d <= RST_BELL.gap) return;
  const k = (d - RST_BELL.gap) / d, x = m.x + dx * k, y = m.y + dy * k; if (!botWalkable(ED.L, x, y)) return; const went = Math.hypot(x - m.x, y - m.y); m.x = x; m.y = y; if (sfxRun(B, 'hnd_slide', went, 15, .25, m)) TRS_quiet(() => P.dust(m.x, m.y, 0, 2, { speed: 12, size: 1 }));
}
/** a light on it: another Warden's, not yet sure of anybody, that has none beside it */
function RST_bodies(L0, dt) {
  const S = L0.RST; for (const m of ED.corpses) if (!m.RST_laid && RST_kept(m)) RST_laid(L0, m); if (!S || !S.laid.length) return;
  for (let i = S.laid.length; i-- > 0;) {
    const B = S.laid[i], m = B.m; if (!RST_kept(m) || !ED.corpses.includes(m)) { B.u.dead = true; S.laid.splice(i, 1); continue; } RST_follows(B, dt);   // (it does not fade as the slain do: it is there to be found. One that lay in ice and was struck to lumps of it is nobody's to find any more: they melt)
    if (B.by) { const W = B.by.ai.wd; if (B.by.alive && !W.rung) { WDN_told(B.by, m); W.mind.level = 1.2; } else B.by = null; }   // (who has found it is sure of it till the bell has rung, or till he is struck down)
    if (ED.net === 'client' || B.seen || (B.look = (B.look || 0) - dt) > 0) continue; B.look = .2;
    for (const w of ED.foes) if (w.alive && w.kind === 'warden' && !w.act && !(w.spawnT > 0) && !(w.ai.wd && w.ai.wd.rung) && Math.hypot(w.x - m.x, w.y - m.y) < TUNE.wardenSight) {
      const W = WDN_state(w), d = Math.hypot(w.x - m.x, w.y - m.y); if (d < 26) { B.seen = true; B.by = w; RST_tells(w, 'found' /* not words */); break; } if (W.mind.state !== 'alert' && E.sees(w, { x: m.x, y: m.y, z: 0, r: 6 }, { map: L0.map, range: TUNE.wardenSight, fov: WDN_FOV }).seen) { W.mind.hear(1, { x: m.x, y: m.y, z: 0 }); W.mind.level = Math.max(W.mind.level, W.mind.alert * .7); }
    }
  }
}
Object.assign(RST_TELLS, {
  bell(m) { sfxAt('wdnBell', m, { vol: .8, far: 2 }); P.ring(m.x, m.y, 4, 60, '#ffb04a', .35); P.glints(m.x, m.y, 5, 3, '#ffe6a0', 8); },
  bells(m) { sfxAt('wdnBell', m, { vol: 1, pitch: .9, far: 2 }); sfxAt('wdnAlarm', m, { vol: .5, far: 2 }); P.ring(m.x, m.y, 4, 90, '#ff9a4a', .6); P.ring(m.x, m.y, 4, 170, '#ffb04a', .9); P.glints(m.x, m.y, 5, 8, '#ffe6a0', 12); shake(1.5); },
  found(m) { P.text(m.x, m.y, foeTop(m) + 8, '!', '#ff5a3a', { scale: 2 }); sfxAt('wdnSpot', m, { vol: .7, pitch: 1.4 }); }
});
BUS.on('step', ({ dt, L: L0 }) => { if (L0 && L0.map && ED.mode === 'level' && !MOV.off) RST_bodies(L0, dt); }, 'global');

/* ---------- what is heard of a fight ---------- */
BUS.on('strike', e => { if (!e.act || e.act.name !== 'execute') RST_noise(e.h.x, e.h.y, RST.strike); }, 'global'); BUS.on('hit', e => { if (!e.hit?.noClatter && e.src && e.src.team === 'hero' && e.tgt && e.tgt.team === 'foe') RST_noise(e.tgt.x, e.tgt.y, RST.blow); }, 'global');
BUS.on('broke', e => RST_noise(e.x, e.y, RST.clatter, 0), 'global');

netFile({ makers: { RST_tells: [() => RST_tells, f => { RST_tells = f; }] } });
window.__edRest = { RST, UP: RST_UP, of: RST_of, still: RST_still, sleeps: RST_sleeps, wakes: RST_wakes, noise: RST_noise, loud: RST_loud, groups: RST_groups, /** pack g laid to rest near where it stands, in that kind of camp (or any it may have): is it */ lay: (g, kind) => RST_lays(ED.L, RNG(7), g, TRS_way(ED.L), kind), /** foe m alone, resting that way at (x, y), its face to f: its pack */ put: (m, as, x, y, f) => { const P = RST_pack(ED.L, [m], 'beds' /* not words */, x, y); RST_put(P, m, as, x, y, f); return P; } };
