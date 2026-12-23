// The way down (src/emberdeep/58-way-down.js): the leap into the waystone, the fall that goes on in the next depth, and how each of the twelve themes lands each of the
// heroes. What must hold: nothing of it is longer than the cheer, the fall and the crouch it stands for (main's: 337 steps of 1/120 s from the first on the stone to
// the first he is free below, 132 of them from the depth's beginning), a press makes it shorter, and what he lands in is seen all the same; he comes down on his own place through
// open floor alone, and cut short goes on from where he is; a party goes in one after another in the same time, nobody is left inside the light, and with ?moves=off it is all as
// it was. What of it is seen on the picture: descent-seen.mjs.
import { game, check, near, note, done, tap } from './lib.mjs';

const WAY = 337, FALL = 132, THEMES = ['crypt', 'ruins', 'forge', 'frost', 'fungal', 'mine', 'clockwork', 'abyss', 'ossuary', 'sky', 'aqueduct', 'cavern'];
const G = await game({ depth: 1, draw: 0 }), { X, ED } = G, D = X.DWN, R = X.REG.landings; let h = G.h;
check(THEMES.every(t => R[t]) && Object.keys(X.REG.themes).every(t => R[t]), 'every theme has a landing of its own', Object.keys(X.REG.themes).filter(t => !R[t]));

// ---- the landings, one by one, on the widest floor of depth 1 ----
const [ox, oy] = G.open(4); let worst = 0; const late = [], off = [], wall = [], held = [], lost = [], mute = [], pressed = [], walked = [], bent = [], leapt = [], unseen = [];
for (const id of Object.keys(X.CHARACTERS)) {
  if (h.character !== id) { const q = X.newHero(id); ED.heroes[0] = ED.hero = q; h = q; h.rig.update(0, { x: ox, y: oy, facing: .7 }); }
  for (const t of THEMES) {
    // left alone: the whole of it, step by step
    G.hand(h); G.put(h, ox, oy, .7); D.drop(h, 150, { as: t }); const act = h.act; act.arrives = act.placed = true; let n = 0, thru = 0, seen = 0, z0 = 1e9, up = 0; h.bot.manual = false; const was = h.bot; h.bot = { input: was.input, manual: true };
    await G.step(400, () => {
      n++; const s = h.rigState || {}; if (h.act !== act) { n--; return false; } if (!X.botWalkable(ED.L, h.x, h.y)) thru++; if (h.act.name !== 'dropin') lost.push([id, t, h.act.name]); if (s.landIn > 0 || s.dropK > 0) { seen++; if (s.landAs !== t || !near(s.dropX, ox, 1e-6)) mute.push([id, t]); }
      if (s.fallIn > 0 && h.z > z0 + 4) up++; if (!(s.fallIn > 0 || s.landIn > 0 || s.dropK > 0)) mute.push([id, t, 'no word']); z0 = h.z; if (h.rig.mocap) held.push([id, t]); if (id === 'wanderer' && n % 12 === 6) X.game.advance(0, { draw: true }); for (const k in h.rig.J || {}) if (h.rig.J[k] && Array.from(h.rig.J[k]).some && !Array.from(h.rig.J[k]).every(Number.isFinite)) bent.push([id, t, k]);
    });
    worst = Math.max(worst, n); if (n > FALL) late.push([id, t, n]); if (!near(h.x, ox, 1e-6) || !near(h.y, oy, 1e-6) || h.z !== 0) off.push([id, t, h.x - ox, h.y - oy, h.z]); if (thru) wall.push([id, t, thru]); if (!seen || up) mute.push([id, t, 'seen ' + seen, 'up ' + up]);
    if (id !== 'wanderer' && !['crypt', 'clockwork', 'cavern'].includes(t)) continue;
    // cut short, by a skill or a dodge pressed in the fall and by the stick: sooner, seen all the same, and he goes on from where he is (the dodge is the step back where no way is held, which is a move of the fight: moved)
    for (const how of ['s0', 'dodge', 'stick']) {
      G.hand(h); G.put(h, ox, oy, .7); h.cds = {}; h.ember = h.maxEmber; h.dodges = h.maxDodge; h.dodgeT = 0; D.drop(h, 150, { as: t }); const a = h.act, moved = X.MOV.applied; a.arrives = a.placed = true; let k = 0, land = 0, p = null, cut = 0, big = 0; if (how === 'stick') G.push(h, 1, 0);
      await G.step(200, i => { k++; if (i === 9 && how !== 'stick') G.press(h, how); const s = h.rigState || {}, q = [h.x, h.y, h.z], d = p ? Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) : 0; p = q; if (h.act !== a) { cut = d; return false; } if (!land && (s.landIn > 0 || s.dropK > 0)) land = k; else if (land) big = Math.max(big, d); });
      const did = how === 's0' ? h.act && h.act.skill === h.slots[0] : how === 'dodge' ? h.dodgeT > 0 || !!(h.act && h.act.dodges > 0) : !h.act; if (how === 'dodge') X.MOV.applied = moved; (how === 'stick' ? walked : pressed).push(k); G.push(h, 0, 0); h.act = null; h.slotQ = null; h.dodgeT = 0;
      if (!did || k >= n || (how === 'stick' ? k < .75 * FALL : k > .62 * FALL) || !X.botWalkable(ED.L, h.x, h.y) || Math.hypot(h.x - ox, h.y - oy) > (how === 'dodge' ? 24 : 20)) lost.push([id, t, how, k, did, h.x - ox, h.y - oy]);
      if (k - land < (how === 'stick' ? 10 : 12)) unseen.push([id, t, how, k - land]); if (cut > (how === 'dodge' ? 3.6 : 1.7) || big > 8) leapt.push([id, t, how, +cut.toFixed(1), +big.toFixed(1)]);   // (a roll's own first step: 3.4)
    }
  }
}
check(!late.length, `twelve landings, three heroes: none longer than the fall and the crouch it stands for (${FALL} steps; the longest ${worst})`, late);
check(!off.length, 'each ends on his own place, his feet on the floor', off); check(!wall.length, 'none passes through a wall or over a pit', wall); check(!mute.length, 'each says which it is and where, in words every screen is sent, and comes down all the way', mute.slice(0, 6));
check(!bent.length, 'no joint is ever out of numbers', bent.slice(0, 6)); check(!held.length, 'no captured clip is laid over them', held.slice(0, 4));
check(!lost.length, `a skill or a dodge pressed in the fall goes off ${Math.min(...pressed)} to ${Math.max(...pressed)} steps from its beginning; the stick has him from step ${Math.min(...walked)}`, lost.slice(0, 6));
check(!leapt.length, 'whatever cuts a landing short, he goes on from where he is: down off the gear, the slab and the puffball on his own feet, never put on his place', leapt.slice(0, 6)); check(!unseen.length, 'and however he hurries, what he comes down in is seen for a tenth of a second', unseen.slice(0, 6));
check(!X.MOV.applied, 'and none of it counts as a move of the fight (tools/ed-moves-test.mjs, inert)');

// ---- what he lands in goes by his clock, and on without him ----
{ h = ED.hero; const A = X.game.audio, say = A.sfx, heard = []; A.sfx = function (name, ...a) { heard.push(name); return say.apply(this, [name, ...a]); }; const bad = []; let slip = 0;
  for (const [t, name, times] of [['cavern', /hnd_(earth|pillar_land)/, 6], ['clockwork', /hnd_body_wall/, 1], ['ruins', /hnd_body_stone/, 2], ['ossuary', /hnd_bones/, 3], ['fungal', /hnd_body_soft/, 3]]) for (const press of [false, true]) {
    G.hand(h); G.put(h, ox, oy, .7); h.cds = {}; h.ember = h.maxEmber; D.drop(h, 150, { as: t }); const a = h.act, Q = a.drop, l = ED.L.DWN_left || (ED.L.DWN_left = []); l.length = 0; heard.length = 0; a.arrives = a.placed = true; let k = 0; await G.step(260, i => { if (press && i === 9) G.press(h, 's0'); if (h.act === a && l[0]) slip = Math.max(slip, Math.abs(l[0].t / l[0].land - Q.k)); if (h.act !== a) { h.act = null; h.slotQ = null; k++; } });
    const n = heard.filter(s => name.test(s)).length; if (n !== times || !k) bad.push([t, press ? 'pressed' : 'alone', n, 'of ' + times]); h.act = null; }
  G.put(h, ox, oy, .7); D.drop(h, 150, { as: 'crypt' }); await G.step(90); h.act = null; await G.step(300); check(!ED.L.DWN_left.length, 'and it is gone again, whatever took him out of it', ED.L.DWN_left.length);
  A.sfx = say; check(!bad.length, 'cut short or not, all of it is heard: each rock of the fall, his step off the gear, the slab as it claps down, the last bones', bad); check(slip < .06, 'and what he stands on goes as fast as he does, pressed or not', slip); }

// ---- from the stone to the next depth, for each hero ----
/** steps from the first on the stone to the first he is free in the next depth; act(i): pressed on the way */
async function way(G, each) { const { ED } = G, h = G.h, e = ED.L.exit, d = ED.depth; G.clear(); G.put(h, e.x, e.y, 0); let n = 0; const seen = new Set(); await G.step(900, i => { n++; if (h.act) seen.add(h.act.name); if (each) each(i, h); if (ED.depth === d + 1 && ED.mode === 'level' && !h.act) return false; }); return { n, seen: [...seen], depth: ED.depth }; }
for (const id of Object.keys(X.CHARACTERS)) {
  X.selectCharacter(id); const q = X.newHero(id); ED.heroes[0] = ED.hero = q; X.game.go('level', { depth: 1 }); await G.until(() => ED.mode === 'level' && ED.depth === 1 && q.act, 200); await G.until(() => !q.act, 400); G.hand(q);
  const a = await way(G), b = await way(G, (i, h) => { if (i === 100) G.press(h, 'dodge'); if (h.act && h.act.name === 'dropin' && h.act.t > .1 && !h.act.told) { h.act.told = true; G.press(h, 's0'); } });
  check(a.n <= WAY && a.depth === 2 && a.seen.includes('leapin') && a.seen.includes('dropin'), `${id}: from the first step on the stone to the first free step below, ${a.n} steps (main's ${WAY})`, a); check(b.n < a.n - 60 && b.depth === 3, `and with a roll pressed in the leap and a skill in the fall, ${b.n}`, b);
}
h = G.h; h.bot.input.clear(); await G.step(120); { const e = ED.L.exit, d = ED.depth; G.clear(); G.put(h, e.x, e.y, 0); await G.step(20); G.press(h, 'interact'); let n = 0; await G.step(200, () => { n++; if (h.act && h.act.name === 'leapin') return false; }); check(n < 8 && ED.L.leaving, `the use key on the stone goes at once (${n} steps on, not ${Math.round(.7 * 120)})`, n); await G.until(() => ED.depth === d + 1, 300); h.bot.input.clear(); await G.until(() => !h.act, 300); }

// ---- a finisher pressed too late, on the stone: not down the hole ----
{ const L = ED.L, e = L.exit; e.open = true; h = G.h; G.hand(h); const slips = []; for (const late of [2, 20, 44]) { G.clear(); G.put(h, e.x + 40, e.y, 0); await G.step(60); G.put(h, e.x, e.y, 0); const m = G.foe('husk', e.x + 16, e.y, { hp: 60 }); m.reelT = X.game.time + 5; m.hp = 3; await G.step(6); const had = !!h.exeCur; m.reelT = 0; await G.step(late); await tap(G, h); await G.step(4); slips.push([had, L.leaving]); }
  check(slips.every(q => q[0] && !q[1]), 'pressed up to .37 s after the foe has slipped away, on the waystone, it does nothing: he does not leap in and leave him behind', slips); G.clear(); G.put(h, e.x + 40, e.y); await G.step(60); }

// ---- the portal home, asked for in the fall ----
{ const [x, y] = G.open(3); G.clear(); G.put(h, x, y); ED.L.portal = null; h.bot = null; X.dropIn(h, 150, { way: true }); let big = 0, z = 0; const did = new Set(); await G.step(400, i => { if (i === 20) G.page.key('keydown', 'KeyT'); if (i === 22) G.page.key('keyup', 'KeyT'); if (i > 1) big = Math.max(big, Math.abs(h.z - z)); z = h.z; if (h.act) did.add(h.act.name); if (ED.L.portal) return false; });
  check(big < 14 && [...did].join() === 'dropin,portal' && !!ED.L.portal, 'T pressed in the fall opens it once he has landed, not on the floor in the next step', [big, [...did], !!ED.L.portal]); ED.L.portal = null; G.hand(h); }

// ---- the ring ----
{ const e = ED.L.exit; G.clear(); G.put(h, e.x + 40, e.y); await G.step(120); check(!(e.way > .01), 'the ring is shut while nobody stands on it', e.way); G.put(h, e.x, e.y); let w = 0; await G.step(40, () => { w = Math.max(w, e.way); }); check(w > .9, 'and open within a third of a second of his standing on it', w); G.put(h, e.x + 40, e.y); await G.step(120); check(!(e.way > .01) && !ED.L.leaving, 'and shut again as he steps off', e.way); }
{ const e = ED.L.exit; e.open = false; await G.step(4); let w = 0; e.way = 0; ED.boss = null; await G.step(3); check(e.open && e.burst > 0, "a boss's fall breaks it open", [e.open, e.burst]); await G.step(40, () => { w = Math.max(w, e.way); }); check(w === 1, 'wide, with nobody on it', w); await G.step(240); check(e.way < .01, 'and it settles, for him to come', e.way); }

// ---- the abyss: not a sound ----
{ const A = X.game.audio; X.game.go('level', { depth: 11 }); await G.until(() => ED.depth === 11 && ED.hero.act, 400); h = G.h; G.hand(h); let early = 0, sung = 0; await G.until(() => { const s = h.rigState || {}; if (A.song) { if (s.landIn > 0 || !h.act) sung++; else early++; } return !h.act; }, 400); check(!early && sung > 3 && ED.L.theme.id === 'abyss', 'into the abyss not a note is heard until his toes touch', [early, sung]);
  X.game.go('level', { depth: 1 }); await G.until(() => ED.depth === 1 && ED.hero.act, 400); check(!!A.song, 'into any other the song is there from the start'); h = G.h; G.hand(h); await G.until(() => !h.act, 400); G.clear(); }

// ---- nobody is left in the light ----
{ const [x, y] = G.open(3); G.put(h, x, y); let went = 0; ED.L.leaving = false; D.allIn([h], { x, y, open: true }, () => { went++; }); h.hp = h.maxHp; h.st = {}; const lo = h.hp; let hidden = 0, back = -1; await G.step(500, i => { X.dealDamage(h, { src: null, amount: 40, el: 'phys', kb: 200 }); const W = D.look(h, X.game.view); if (W && W.alpha === 0) hidden++; else if (hidden && !h.act && back < 0) { back = i; return false; } });
  check(went === 1 && h.hp === lo && h.alive, 'he goes in once, and nothing strikes him on the way', [went, h.hp, lo]); check(hidden > 0 && back > 0 && back < 420 && h.z === 0, `with nothing to take him away he is back on his feet out of the light (hidden for ${hidden} steps, back after ${back})`, [hidden, back]); }

// ---- moved while he falls ----
{ const [x, y] = G.open(3); G.put(h, x, y); X.dropIn(h, 90); await G.step(30); h.x = x + 20; h.y = y - 10; await G.until(() => !h.act, 300); check(near(h.x, x + 20, 1e-6) && near(h.y, y - 10, 1e-6), 'put elsewhere while he falls, he lands there', [h.x - x, h.y - y]); }

// ---- a party ----
{ const P = await game({ depth: 1, heroes: 3 }), X = P.X, ED = P.ED, e = ED.L.exit; P.hs.forEach((q, k) => { P.put(q, e.x + (k - 1) * 7, e.y + (k === 1 ? 6 : -3)); }); const inAt = {}; let n = 0; const d = ED.depth; await P.step(400, i => { n++; P.hs.forEach((q, k) => { if (inAt[k] === undefined && q.rigState && q.rigState.leapIn >= 1) inAt[k] = i; if (!q.act && !ED.L.leaving) { q.vx = q.vy = 0; } }); if (ED.depth !== d) return false; });
  check(inAt[0] < inAt[1] && inAt[1] < inAt[2] && inAt[2] - inAt[0] >= 24, `three go in one after another (${Object.values(inAt).join(', ')})`, inAt); check(n <= 210, `in the time one takes (the next depth at step ${n})`, n);
  await P.step(240); check(P.hs.every(q => !q.act && q.z === 0 && X.botWalkable(ED.L, q.x, q.y)) && P.hs.every((q, i) => P.hs.every((o, j) => i === j || Math.hypot(q.x - o.x, q.y - o.y) > 8)), 'and each comes down on a place of his own', P.hs.map(q => [q.act && q.act.name, Math.round(q.x), Math.round(q.y)])); }

// ---- from the town's stone ----
{ const T = await game({ at: 'town' }), X = T.X, ED = T.ED, h = T.h, n0 = ED.L; h.maxDepth = 5; X.DWN.from(5, h); await T.step(4); check(ED.L.DWN_way && h.act && h.act.name === 'leapin' && Math.hypot(ED.L.DWN_way.x - ED.L.waystone.x, ED.L.DWN_way.y - ED.L.waystone.y) > 26, "from the town's stone the ring opens in the paving, clear of the stone's foot"); let n = 4; await T.step(200, () => { n++; if (ED.L !== n0) return false; }); check(ED.depth === 5 && n < 100, `and depth 5 begins ${n} steps on`, [ED.depth, n]); }

// ---- the moves off ----
{ const O = await game({ depth: 1, search: '?moves=off' }), X = O.X, ED = O.ED, h = O.h, e = ED.L.exit, names = new Set(); let word = 0; O.put(h, e.x, e.y); let n = 0; const d = ED.depth; await O.step(900, () => { n++; if (h.act) names.add(h.act.name); const s = h.rigState || {}; if (s.leapIn || s.fallIn || s.landIn || s.through || s.thin) word++; if (ED.depth === d + 1 && !h.act) return false; });
  check([...names].join() === 'ascend,dropin' && !word && !(e.way > 0) && n === WAY + 1 || n === WAY, `with ?moves=off he cheers and drops in as he did (${n} steps)`, [[...names], word, n]); }
note('what they look like: node tools/filmstrip.mjs with a spec, or by eye at #depth-1, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15'); done();
