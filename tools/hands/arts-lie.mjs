// Where the arts lie (src/emberdeep/48e-arts-lie.js): each is where the skills panel says, on every visit, in its light, off the way and to be reached on foot, with somebody who keeps it; whoever reads it has it, whichever hero he is, and has a use for it at once;
// who has read it finds a chest there. The Cinder King's lies beside where he fell, for as long as somebody has not read it. Whoever has gone past one by comes upon it further down now and then, and none who has them all. None in a round, a shared world or versus, nor with the moves off.
import { game, tap, check, note, done } from './lib.mjs';

const G = await game({ depth: 1, keep: true, draw: 0 }), { X, ED } = G, W = G.page.window, LIE = W.__edLie, ART = W.__edArts;
if (!check(!!LIE, 'the books are placed and their places are filed')) done();
const to = async (d, v = 0, g = G) => { const was = g.L; for (const h of g.hs) h.visits = v ? { [d]: v } : {}; g.X.game.go('level', { depth: d }, { fade: 0 }); await g.until(() => g.L !== was, 60); await g.step(2); return g.L; }, tome = (L, id = null) => L.things.find(t => t.kind === 'ART_tome' && !t.hidden && !t.dead && (!id || t.art === id));
/** the steps on foot from the landing to the cell of (x, y) or one beside it (-1: there is none), over no cell of `but` */
const walk = (L, x, y, but = null) => { const m = L.map, w = L.w, s = [Math.floor(L.start.x / 16), Math.floor(L.start.y / 16)], [gx, gy] = [Math.floor(x / 16), Math.floor(y / 16)], D = new Int32Array(w * L.h).fill(-1), Q = [s]; D[s[1] * w + s[0]] = 0; for (let i = 0; i < Q.length; i++) { const [a, b] = Q[i], d = D[b * w + a]; if (Math.abs(a - gx) + Math.abs(b - gy) <= 1) return d; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (b + q) * w + a + p; if (X.botWalkable(L, (a + p + .5) * 16, (b + q + .5) * 16) && D[k] < 0 && !(but && but.has(k))) { D[k] = d + 1; Q.push([a + p, b + q]); } } } return -1; };

console.log('1. where the panel says');
const arts = ['charge', 'guard', 'batter', 'shieldride', 'hook'], rows = P => P.X.UI.panels.skills.api.rows().filter(r => r.id && P.X.REG.skills[r.id].art).map(r => r.id);
check(arts.every(id => ART.all().some(S => S === X.REG.skills[id] && !S.art.waits)) && ART.all().every(S => LIE.LIES[S.id]), 'every art has a place', ART.all().map(S => [S.name, S.art.waits]));
check(rows(G).join() === arts.join() && arts.map(id => LIE.LIES[id].depth).join() === '1,3,5,6,10' && LIE.LIES.hook.falls === 'broodmother', 'the panel orders arts by depth with the Brood Mother last', rows(G));
for (const [d, id, what] of [[3, 'guard', 'a rock over the chasm'], [6, 'shieldride', 'the end of the ice']]) {
  const bad = [], steps = []; for (const v of [0, 1, 2, 3, 4, 5, 6, 7, ...(d === 3 ? [263] : [15, 57, 148, 247])]) {
    const L = await to(d, v), t = tome(L, id), q = L.LIE && L.LIE[0]; if (!t || !q) { bad.push([v, 'none']); continue; } const n = walk(L, t.x, t.y), own = new Set((q.cells || []).map(c => c.cy * L.w + c.cx)), way = walk(L, L.exit.x, L.exit.y, own); steps.push(n); if (n < 0 || way < 0) bad.push([v, 'way', n, way]); if (!q.foes || !q.foes.length || Math.min(...q.foes.map(m => Math.hypot(m.x - t.x, m.y - t.y))) > 60) bad.push([v, 'nobody keeps it']);
    const a = t.x + Math.cos(t.facing) * 15, b = t.y + Math.sin(t.facing) * 15;
    if (!X.botWalkable(L, a, b) || !L.map.los(a, b, t.x, t.y) || !q.guide || q.guide.t !== t) bad.push([v, 'no approach or no sign']);
    if (!v && Math.abs(Math.cos(t.facing)) < .9) bad.push([v, 'the first lesson is hidden in side view']);
    const tag = (x, y) => L.map.floorTags[Math.floor(y / 16) * L.w + Math.floor(x / 16)]; if (id === 'guard') { let dark = 0; for (let a = 0; a < 16; a++) if (tag(t.x + Math.cos(a * Math.PI / 8) * 74, t.y + Math.sin(a * Math.PI / 8) * 74) === 'pit') dark++; if (!q.watch || q.watch.kind !== 'bonethrower' || q.foes.length < 2 || !L.map.los(q.watch.x, q.watch.y, t.x, t.y)) bad.push([v, 'no guard across']); if (dark < 10) bad.push([v, 'no chasm about it', dark]); } else { const ice = q.line.filter(([x, y]) => L.map.floorTags[y * L.w + x] === 'ice').length; if (ice < 7 || q.line.length !== ice || !q.line.every(([x, y], i) => {
      const a = x * 16 + 8, b = y * 16 + 8;
      return Math.abs(t.x + Math.cos(t.facing) * 16 * (i + 1) - a) < .01 && Math.abs(t.y + Math.sin(t.facing) * 16 * (i + 1) - b) < .01 && X.botWalkable(L, a, b) && !L.things.some(p => p !== t && !p.dead && !p.hidden && p.solid && Math.hypot(a - p.x, b - p.y) < (p.r || 5) + 6);
    })) bad.push([v, 'the straight ice run is broken', ice]); }
  }
  check(!bad.length, `depth ${d}, first eight visits and former misses: ${what}, off the way out and to be walked to, and kept`, bad); note(`from the landing it is ${Math.min(...steps)} to ${Math.max(...steps)} steps`);
}

console.log('2. read, by each of the three');
for (const hero of ['wanderer', 'codex', 'dan']) {
  const P = hero === 'wanderer' ? G : await game({ depth: 1, keep: true, draw: 0, search: '?character=' + hero }), pW = P.page.window, h = () => P.X.ED.hero, out = [];
  for (const [d, id] of [[3, 'guard'], [6, 'shieldride']]) {
    const L = await to(d, 0, P), t = tome(L, id), q = L.LIE[0], f = t.facing; P.hand(h()); h().inv = 1e9; P.put(h(), t.x + Math.cos(f) * 14, t.y + Math.sin(f) * 14, f + Math.PI); await P.step(8); const n0 = P.X.ED.foes.length, asleep = q.foes.filter(m => !m.ai.aware).length; await tap(P, h()); await P.step(170);
    out.push([id, pW.__edArts.knows(h(), id), h().slots.includes(id) || hero !== 'wanderer', id === 'guard' ? q.foes.every(m => m.ai.aware || !m.alive) : P.X.ED.foes.length - n0, asleep]);
  }
  check(out.every(o => o[1] && o[2]) && out[0][3] === true && out[1][3] === 5, `${hero}: read, each is his; those who look on over the chasm throw, and five come up out of the ice`, out);
}
{ const L = await to(6, 0), q = L.LIE[0], t = L.things.find(t => t.kind === 'TRS_chest' && q.made.includes(t)), L3 = await to(3, 0); check(!tome(L) && !!t && !tome(L3) && L3.LIE[0].made.some(t => t.kind === 'TRS_chest'), 'whoever has read them finds a chest where each lay', [!!tome(L), !!t]); }

console.log('3. where the king fell');
const falls = async (known) => { const L = await to(5, 0), h = ED.hero; h.arts = known ? ['charge', 'guard', 'batter', 'shieldride', 'hook'] : (h.arts || []).filter(id => id !== 'batter'); if (!known && h.skills.batter) delete h.skills.batter; h.inv = 1e9; const b = ED.boss, [x, y] = [b.x, b.y]; G.put(h, x, y + 70, 0); await G.step(20); b.hp = 1; X.dealDamage(b, { src: h, amount: 1e9, el: 'phys', tags: ['execute'] }); let at = -1; await G.step(120 * 12, i => { h.inv = 1e9; h.hp = h.maxHp; if (at < 0 && tome(L)) at = i / 120; }); const t = tome(L); return { L, t, at, off: t && Math.hypot(t.x - x, t.y - y) }; };
{ const { L, t, at, off } = await falls(false); const chest = L.things.find(q => q.kind !== 'ART_tome' && q.solid && t && Math.hypot(q.x - t.x, q.y - t.y) < 20), vent = t && Math.min(...L.things.filter(q => q.kind === 'vent').map(q => Math.hypot(q.x - t.x, q.y - t.y))); check(!!t && t.art === 'batter' && L.things.filter(q => q.kind === 'ART_tome').length === 1 && !L.things.some(q => q.kind === 'LIE_embers') && at > 4 && at < 9 && off < 190 && !chest && vent > 45 && walk(L, t.x, t.y) >= 0, 'as the Cinder King has fallen his embers gather, and the book is in them: beside his chest, out of the vents\' reach', [t && t.art, at, off, chest && chest.kind, vent]);
  if (t) { const h = ED.hero; ED.drops.length = 0; ED.foes.length = 0; G.hand(h); h.bot.input.worldMove = [0, 0]; h.bot.input._d = {}; G.put(h, t.x, t.y + 14, -Math.PI / 2); await G.step(8); await tap(G, h); await G.step(170); check(ART.knows(h, 'batter'), 'and it is his who reads it', h.arts); } }
{ const { t } = await falls(true); check(!t, 'no more for whoever has read it'); }

console.log('4. further down');
{ const h = ED.hero, seen = {}; h.arts = ['charge']; for (const id of ['guard', 'batter', 'shieldride', 'hook']) delete h.skills[id]; let n = 0, odd = [], kneel = true; for (let d = 16; d <= 40; d++) { const L = await to(d, 0), q = (L.RMB && L.RMB.rooms || []).find(q => q.page === 'reading'); if (!q) continue; n++; seen[q.art] = 1; const t = tome(L); if (!t || t.art !== q.art || q.art === 'charge' || walk(L, t.x, t.y) < 0) odd.push([d, q.art, !!t]); if (!q.foes || q.foes.length < 2 || !q.foes.every(m => m.act && m.act.name === 'bends')) kneel = false; }
  check(n >= 2 && n <= 12 && !odd.length && kneel, 'now and then a small room has one of those he has not read, and some of theirs on their knees before it', [n, seen, odd, kneel]); check(LIE.left(4).join() === 'guard' && LIE.left(9).join() === 'guard,batter,shieldride' && LIE.left(10).join() === 'guard,batter,shieldride' && LIE.left(11).join() === 'guard,batter,shieldride,hook' && LIE.left(3).length === 0, 'of those that lie above it alone', [LIE.left(4), LIE.left(9)]);
  h.arts = ['charge', 'guard', 'batter', 'shieldride', 'hook']; let some = 0; for (let d = 16; d <= 30; d++) { const L = await to(d, 0); if ((L.RMB && L.RMB.rooms || []).some(q => q.page === 'reading')) some++; } check(some === 0, 'none for whoever has them all', some);
  let first = 0; h.arts = []; for (let d = 4; d <= 15; d++) { const L = await to(d, 0); if ((L.RMB && L.RMB.rooms || []).some(q => q.page === 'reading')) first++; } check(first === 0, 'nor in the depths whose first visit is planned', first); }
{ const h = ED.hero; h.arts = []; h.maxDepth = 3; const near = LIE.says(h, 'guard'); h.maxDepth = 9; const past = LIE.says(h, 'guard'); check(past.startsWith(near) && past.length > near.length + 20 && X.REG.skills.guard.art.lies === near, 'the panel says so to whoever has gone past one', [near, past]); }

console.log('5. where none is');
{ const O = await game({ depth: 1, keep: true, draw: 0, search: '?moves=off' }), a = await to(3, 0, O), b = await to(6, 0, O); check(!tome(a) && !tome(b) && !a.LIE && !b.LIE && rows(O).join() === 'charge', 'with the moves off, no new books or panel entries'); const was = ED.round; ED.round = { fake: true }; const shut = LIE.open(); ED.round = was; check(shut === false && LIE.open() === true, 'nor in a round'); }
for (const [obj, key, value] of [[ED, 'round', { race: true }], [ED, 'net', 'host'], [ED, 'net', 'client'], [X.party.PTY, 'vs', true]]) {
  const old = obj[key]; obj[key] = value;
  check(!LIE.open() && !rows(G).length, `no forgotten books advertised in ${key} (${typeof value === 'string' ? value : 'on'})`, rows(G)); obj[key] = old;
}
done();
