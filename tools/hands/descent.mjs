// The way down (src/emberdeep/58-way-down.js): the leap into the waystone, the fall that goes on in the next depth, and how each of the twelve themes lands each of the
// heroes. What must hold: nothing of it is longer than the cheer, the fall and the crouch it stands for (main's: 337 steps of 1/120 s from the first on the stone to
// the first he is free below, 132 of them from the depth's beginning), a press makes it shorter, he comes down on his own place through open floor alone, a party goes
// in one after another in the same time, nobody is left inside the light, and with ?moves=off it is all as it was.
import { game, check, near, note, done } from './lib.mjs';

const WAY = 337, FALL = 132, THEMES = ['crypt', 'ruins', 'forge', 'frost', 'fungal', 'mine', 'clockwork', 'abyss', 'ossuary', 'sky', 'aqueduct', 'cavern'];
const G = await game({ depth: 1, draw: 0 }), { X, ED } = G, D = X.DWN, R = X.REG.landings; let h = G.h;
check(THEMES.every(t => R[t]) && Object.keys(X.REG.themes).every(t => R[t]), 'every theme has a landing of its own', Object.keys(X.REG.themes).filter(t => !R[t]));

// ---- the landings, one by one, on the widest floor of depth 1 ----
const [ox, oy] = G.open(4); let worst = 0; const late = [], off = [], wall = [], held = [], lost = [], mute = [], pressed = [], walked = [], bent = [];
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
    if (id !== 'wanderer' && !['crypt', 'frost', 'mine', 'clockwork'].includes(t)) continue;
    // a skill pressed in the fall: down sooner, and it goes off
    G.hand(h); G.put(h, ox, oy, .7); h.cds = {}; h.ember = h.maxEmber; D.drop(h, 150, { as: t }); const a2 = h.act; a2.arrives = a2.placed = true; let k = 0; await G.step(10); G.press(h, 's0'); await G.step(200, () => { k++; if (h.act !== a2) return false; });
    pressed.push(k + 10); if (k + 10 > .62 * FALL || !(h.act && h.act.skill === h.slots[0]) || !near(Math.hypot(h.x - ox, h.y - oy), 0, 3)) lost.push([id, t, 'pressed', k + 10, h.act && h.act.skill, h.x - ox, h.y - oy]); if (h.act) h.act = null; h.slotQ = null;
    // the stick: his as soon as the landing has been seen
    G.hand(h); G.put(h, ox, oy, .7); D.drop(h, 150, { as: t }); const a3 = h.act; a3.arrives = a3.placed = true; k = 0; G.push(h, 1, 0); await G.step(200, () => { k++; if (h.act !== a3) return false; }); G.push(h, 0, 0); walked.push(k); if (k >= n || k < .75 * FALL) lost.push([id, t, 'walked', k]);
  }
}
check(!late.length, `twelve landings, three heroes: none longer than the fall and the crouch it stands for (${FALL} steps; the longest ${worst})`, late);
check(!off.length, 'each ends on his own place, his feet on the floor', off); check(!wall.length, 'none passes through a wall or over a pit', wall); check(!mute.length, 'each says which it is and where, in words every screen is sent, and comes down all the way', mute.slice(0, 6));
check(!bent.length, 'no joint is ever out of numbers', bent.slice(0, 6)); check(!held.length, 'no captured clip is laid over them', held.slice(0, 4));
check(!lost.length, `a skill pressed in the fall has him down in ${Math.min(...pressed)} to ${Math.max(...pressed)} steps and goes off as he lands; the stick has him from step ${Math.min(...walked)}`, lost.slice(0, 6));
check(!X.MOV.applied, 'and none of it counts as a move of the fight (tools/ed-moves-test.mjs, inert)');

// ---- from the stone to the next depth, for each hero ----
/** steps from the first on the stone to the first he is free in the next depth; act(i): pressed on the way */
async function way(G, each) { const { ED } = G, h = G.h, e = ED.L.exit, d = ED.depth; G.clear(); G.put(h, e.x, e.y, 0); let n = 0; const seen = new Set(); await G.step(900, i => { n++; if (h.act) seen.add(h.act.name); if (each) each(i, h); if (ED.depth === d + 1 && ED.mode === 'level' && !h.act) return false; }); return { n, seen: [...seen], depth: ED.depth }; }
for (const id of Object.keys(X.CHARACTERS)) {
  X.selectCharacter(id); const q = X.newHero(id); ED.heroes[0] = ED.hero = q; X.game.go('level', { depth: 1 }); await G.until(() => ED.mode === 'level' && ED.depth === 1 && q.act, 200); await G.until(() => !q.act, 400); G.hand(q);
  const a = await way(G), b = await way(G, (i, h) => { if (i === 100) G.press(h, 'dodge'); if (h.act && h.act.name === 'dropin' && h.act.t > .1 && !h.act.told) { h.act.told = true; G.press(h, 's0'); } });
  check(a.n <= WAY && a.depth === 2 && a.seen.includes('leapin') && a.seen.includes('dropin'), `${id}: from the first step on the stone to the first free step below, ${a.n} steps (main's ${WAY})`, a); check(b.n < a.n - 60 && b.depth === 3, `and with a roll pressed in the leap and a skill in the fall, ${b.n}`, b);
}
h = G.h; h.bot.input.clear(); await G.step(120); { const e = ED.L.exit, d = ED.depth; G.clear(); G.put(h, e.x, e.y, 0); await G.step(20); G.press(h, 'interact'); let n = 0; await G.step(200, () => { n++; if (h.act && h.act.name === 'leapin') return false; }); check(n < 8 && ED.L.leaving, `the use key on the stone goes at once (${n} steps on, not ${Math.round(.7 * 120)})`, n); await G.until(() => ED.depth === d + 1, 300); h.bot.input.clear(); await G.until(() => !h.act, 300); }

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
