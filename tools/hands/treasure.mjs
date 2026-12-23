// The chests of a depth (src/emberdeep/54-treasure.js): how many stand where and whether he gets to each; the first of the game by his landing; a tap kicks one open in .3 s, a blow, a roll, a keg or a
// thrown body splits it; irons, which hands cannot open; a curse, and what comes out of the floor for it; what leaps out, for each hero of a party; the depth's last line; all of it as it was
// after a trip through the town portal; none with the moves off, in a race or in a clip.
import { game, tap, check, note, done } from './lib.mjs';

const T = G => G.page.window.__edTreasure, say = v => JSON.stringify(v), gold = G => G.ED.drops.filter(d => d.kind === 'gold').length, items = G => G.ED.drops.filter(d => d.kind === 'item').length;
const G = await game({ depth: 1, keep: true }), { X, ED } = G, h = G.h, heard = []; X.BUS.on('opened', e => heard.push(['opened', e.what, e.how, e.by === ED.hero]), 'global'); X.BUS.on('risen', e => heard.push(['risen', e.how]), 'global');
const to = async d => { const was = ED.L; X.descend(d); await G.until(() => ED.L !== was, 400); };

// ---------- where they stand ----------
const first = T(G).of(G.L).chests[0], d0 = first && Math.hypot(first.x - G.L.start.x, first.y - G.L.start.y); check(!!first && first.what === 'plain' && d0 > 36 && d0 < 90 && G.L.map.los(G.L.start.x, G.L.start.y, first.x + Math.cos(first.facing) * 10, first.y + Math.sin(first.facing) * 10), 'the first of the game stands ajar within five cells of his landing, in sight, and is a plain one', [d0, first && first.what]);
const counts = [], kinds = {}, faults = []; let dead = 0, trunks = 0;
for (let d = 1; d <= 24; d++) {
  await to(d); const L = G.L, S = T(G).of(L), W = T(G).way(L); counts.push(S.chests.length); for (const t of S.chests) { kinds[t.what] = (kinds[t.what] || 0) + 1; if (t.what === 'bites' && d < 3) faults.push(['a mimic at depth', d]); if (W.off(t.x + Math.cos(t.facing) * 12, t.y + Math.sin(t.facing) * 12) < 0) faults.push(['out of reach', d]); }
  if (d < 3 && S.chests[0].what !== 'plain') faults.push(['no plain one', d]); for (const k of ['barred', 'cursed', 'bites']) if (S.chests.filter(t => t.what === k).length > 1) faults.push(['two ' + k, d]);
  for (const p of L.props) if (/trunk-(large|small)-c$/.test(p.name) && !p.hidden) { trunks++; if (!L.things.some(t => t.kind === 'TRS_break' && t.p === p)) dead++; }
  if (X.hands.tryFloor(L, [], { rooms: true })) faults.push(['a way is shut', d]);
}
check(!faults.length, 'every one can be walked up to, no way is shut by one, the first of depths 1 and 2 is plain, none bites before depth 3, and no depth has two barred, cursed or biting', faults); check(Math.max(...counts) <= X.TUNE.chestMost && counts.every(n => n >= X.TUNE.chestLeast), `${X.TUNE.chestLeast} to ${X.TUNE.chestMost} a depth`, counts); check(dead === 0 && trunks > 5, 'every other trunk that is drawn breaks', [dead, trunks]); note(`24 depths: ${counts.join(' ')}; ${say(kinds)}`);

// ---------- ways in ----------
await to(2); G.clear(); if (G.L.HND) G.L.HND.uses.length = 0; const [x, y] = G.open(5), uses = () => X.party.promptOf(h) || '';
const set = async (what, dx = 20) => { G.clear(); G.L.HND.uses.length = 0; h.hp = h.maxHp; h.inv = 0; G.put(h, x, y, 0); heard.length = 0; const t = T(G).put(x + dx, y, what, Math.PI); await G.step(60); return t; };
let t = await set('plain'); const line = uses(); await tap(G, h); let at = -1, free = -1; for (let i = 0; i < 60; i++) { await G.step(1); if (at < 0 && t.st) at = i + 1; if (free < 0 && (!h.act || h.act.free)) free = i + 1; }
check(/interact/.test(line) && t.st === 1 && at / 120 < .16 && free / 120 <= .31 && say(heard[0]) === say(['opened', 'chest', 'hand', true]), 'a tap kicks it open within .16 s, and he is free again at .3', [line, t.st, at / 120, free / 120, heard]);
await G.step(60); check(items(G) >= 1 && gold(G) + (h.gold > 0 ? 3 : 0) >= 3 && ED.drops.every(d => Math.hypot(d.x - t.x, d.y - t.y) < 90), 'and what it holds leaps out', [items(G), gold(G)]); await G.step(30); check(!uses(), 'an open one offers nothing more');
for (const [what, how, hit] of [['a blow', 'split', t => X.dealDamage ? T(G).struck(t, { src: h, amount: 5, tags: ['melee'], ang: 0 }) : 0], ['a keg', 'blast', t => X.party.blast(t.x + 8, t.y, 34, 10, { src: h })], ['a thrown body', 'split', t => T(G).struck(t, { src: h, tags: ['body'], ang: 0 })]]) for (const kind of ['plain', 'barred']) {
  t = await set(kind, 30); hit(t); if (kind === 'barred' && what === 'a blow') { check(t.st === 0 && t.bars === 2, 'a blow takes one iron off a barred one', [t.st, t.bars]); await G.step(30); hit(t); await G.step(30); check(t.st === 0 && t.bars === 1, 'another the next'); hit(t); } await G.step(4); check(t.st === 2 && heard.some(e => e[2] === how), `${what} splits ${kind === 'plain' ? 'a plain one' : 'a barred one'}${kind === 'barred' && what === 'a blow' ? ' at the third' : ' at once'}`, [t.st, heard]);
}
t = await set('barred'); const says = uses(); await tap(G, h); await G.step(30); check(says && !/interact/.test(says) && t.st === 0 && !h.act, 'his hands do nothing at a barred one: it only says so, with no key', [says, t.st]);
t = await set('plain', 40); h.dodges = 2; h.bot.input._p.dodge = true; h.bot.input.worldMove = [1, 0]; await G.step(60); h.bot.input.worldMove = [0, 0]; check(t.st === 2, 'rolled into, it splits', t.st);
t = await set('plain'); G.foe('husk', x - 60, y); await G.step(3); const hot = uses(); T(G).struck(t, { src: h, tags: ['melee'], ang: 0 }); check(!hot && t.st === 2, 'with a foe on him none is offered, and blows open them still', hot);

// ---------- a curse ----------
t = await set('cursed'); await tap(G, h); await G.step(30); const some = ED.foes.length; await G.step(90); const E1 = ED.foes.filter(m => m.elite);
check(t.st === 1 && some === 0 && ED.foes.length >= 4 && E1.length >= 1 && ED.foes.every(m => m.ai.aware && Math.hypot(m.x - h.x, m.y - h.y) < 130) && heard.filter(e => e[0] === 'risen').length === ED.foes.length, 'a cursed one is answered within a second by a champion and his own, out of the floor round him', [some, ED.foes.length, E1.length, heard.length]);
const much = []; for (const k of ['plain', 'barred', 'cursed']) { let n = 0; for (let i = 0; i < 12; i++) { t = await set(k); T(G).open(t, h, 'split'); await G.step(110); n += items(G); } much.push(n); } check(much[0] < much[1] && much[1] < much[2], 'the barred hold more than the plain, the cursed more still', much);

// ---------- the line at the depth's end, and the map ----------
await to(3); const S3 = T(G).of(G.L), all = S3.all; check(all > 0 && S3.chests.every(t => t.mapColor), 'the map has a mark for each', all); T(G).open(S3.chests[0], h, 'split'); const word = T(G).tally(G.L); check(word.includes('1') && word.includes(String(all)) && !S3.chests[0].mapColor, 'opened, its mark goes, and the depth\'s last line counts it', word);

// ---------- through the portal and back, in each state ----------
const trip = async (G, late) => { const { ED, h } = G, L = G.L; for (const m of ED.foes) m.x += 9000; const P = L.portal = { x: h.x + 40, y: h.y, t: 0 }; await G.step(100); if (late) late(); G.put(h, P.x, P.y); await G.until(() => ED.mode === 'town', 500); await G.step(60); const home = G.L.portal; G.put(h, home.x, home.y); await G.until(() => ED.mode === 'level', 500); await G.step(5); return G.L === L; };
await to(4); G.clear(); G.L.HND.uses.length = 0; const [px, py] = G.open(4), row = ['plain', 'barred', 'cursed', 'plain'].map((k, i) => T(G).put(px + 30 + i * 5, py - 30 + i * 22, k, Math.PI)); G.put(h, px, py, 0); T(G).struck(row[1], { src: h, tags: [], ang: 0 }); T(G).open(row[3], h, 'hand'); const back = await trip(G, () => T(G).open(row[2], h, 'hand')), after = row.map(t => [t.st, t.bars]);
check(back && say(after) === say([[0, 0], [0, 2], [1, 0], [1, 0]]), 'each is as he left it: shut, an iron off, open', after); await G.step(120); check(ED.foes.length >= 3, 'and a curse that had not come yet comes', ED.foes.length); ED.foes.length = ED.drops.length = 0; G.put(h, row[0].x - 18, row[0].y, 0); await G.step(70); await tap(G, h); await G.step(40); check(row[0].st === 1, 'one left shut opens as before', [row[0].st, uses()]);

// ---------- where there are none; a party ----------
for (const [o, what] of [[{ search: '?moves=off' }, 'with the moves off'], [{ search: '?place=off' }, '?place=off']]) { const Q = await game(Object.assign({ depth: 1, keep: true }, o)); check(!Q.L.things.some(t => /^TRS_/.test(t.kind)) && !T(Q).tally(Q.L), 'none ' + what); }
const Pt = await game({ depth: 1, heroes: 3 }), [ax, ay] = Pt.open(5); Pt.L.HND.uses.length = 0; Pt.hs.forEach((q, i) => Pt.put(q, ax - 10, ay - 24 + i * 24, 0)); const tp = T(Pt).put(ax + 30, ay, 'barred', Math.PI); T(Pt).open(tp, Pt.hs[1], 'split'); await Pt.step(100); const own = Pt.hs.map(q => Pt.ED.drops.filter(d => d.owner === q && d.kind === 'item').length); check(own.every(n => n >= 2), 'in a party each has his own share', own);
done();
