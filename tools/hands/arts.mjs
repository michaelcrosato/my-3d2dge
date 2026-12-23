// The arts (src/emberdeep/28a-arts.js): skills no level and no point can buy. A tome read with one tap, in a second, gives one: his from then on (h.arts, in his save), of rank 1, straight into his empty third slot, or
// waiting in the panel where all six are full; the panel lists it from the start and says where it lies, buys no first rank of it, and further ones like any skill's; a respec gives back what he paid and leaves him the art;
// his key bounces over the slot till he has used it once. Every hero of a party reads for himself; where everybody has it, a chest stands in its place. Whoever is struck or rolls off before the light has gone into him has
// not read it. No autopilot, no trial hero, no round's hero and no gear knows one.
import { game, tap, check, note, done } from './lib.mjs';

const G = await game({ depth: 1 }), { X, ED } = G, W = G.page.window, A = W.__edArts, P = W.__edSkills || {}, heard = []; let h = G.h; X.BUS.on('read', e => heard.push([e.what, e.id, e.h === ED.hero]), 'global');
const skill = id => X.REG.skills[id], arts = A.all(), kept = () => JSON.parse(W.localStorage.getItem('my3d2dge:' + X.characterSaveKey(ED.hero.character)) || 'null') || {}, panel = () => X.UI.panels.skills.api, [x, y] = G.open(4);
const hero = async (id = 'wanderer') => { ED.hero = ED.heroes[0] = h = X.newHero(id); G.hand(h); h.inv = 0; G.clear(); G.put(h, x, y, 0); await G.step(2); return h; };
const book = (dx = 20, dy = 0) => A.tome(G.L, x + dx, y + dy, 'charge', Math.PI);

// ---------- what an art is ----------
check(arts.length >= 1 && arts.every(S => S.noAuto && S.noRank && S.art && typeof S.art.lies === 'string' && S.art.lies.length > 12 && !/^[a-z]+\.[a-z.]+$/.test(S.art.lies) && S.runes.length === 2 && S.icon && S.unlock === 1), 'every art says where it lies, has two runes and a picture, and neither the autopilot nor gear learns it', arts.map(S => S.id));
{ const got = new Set(); for (let i = 0; i < 400; i++) { const it = X.makeItem({ ilvl: 1 + i % 60, rarity: 2 + i % 3 }); for (const a of it.affixes || []) { const m = /^rank:(.+)$/.exec(a.stat || ''); if (m) got.add(m[1]); } } check(!arts.some(S => got.has(S.id)) && got.size > 3, 'no gear says "+ranks" to one', [...got]); }

// ---------- before he has read it ----------
await hero(); { const row = panel().rows().map(r => r.head || r.id), at = row.indexOf('art'); check(at > 0 && row[at + 1] === 'charge' && !A.knows(h, 'charge'), 'the panel lists it under its own heading, last', row.slice(-3)); h.pts.skill = 5; const was = h.pts.skill; panel().rankUp('charge'); check(!h.skills.charge && h.pts.skill === was, 'and sells him nothing', [h.skills.charge, h.pts.skill]); }

// ---------- read ----------
{ const t = book(), line = await (async () => { await G.step(3); return X.party.promptOf(h); })(); check(/interact/.test(line || '') && /tome/i.test(line), 'beside it he is offered it', line); const slots = h.slots.slice(); await tap(G, h); let at = -1, free = -1; for (let i = 0; i < 200; i++) { await G.step(1); if (at < 0 && A.knows(h, 'charge')) at = i + 1; if (free < 0 && (!h.act || h.act.free)) free = i + 1; }
  check(at > 0 && at / 120 < 1 && free / 120 < 1.05, `one tap, and it is his in ${(at / 120).toFixed(2)} s, his hands free at ${(free / 120).toFixed(2)}`, [at, free]); check(!slots[2] && h.slots[2] === 'charge' && h.skills.charge.rank === 1 && h.arts.includes('charge'), 'of rank 1, in his empty third slot', [slots, h.slots, h.skills.charge]); check(JSON.stringify(heard) === '[["tome","charge",true]]', 'and it is told', heard);
  check((kept().arts || []).includes('charge') && kept().slots[2] === 'charge', 'his save has it', [kept().arts, kept().slots]); check(h.ART_new && h.ART_new.slot === 2, 'its key bounces over the slot', h.ART_new); await G.step(4); check(!X.party.promptOf(h) && t.read.length === 1, 'the tome offers him nothing more', X.party.promptOf(h)); await G.step(90); check(t.glow < .3, 'and lies dark', t.glow);
  h.cds = {}; h.ember = 100; h.bot.input.aimAt = [x - 90, y]; await tap(G, h, 's2'); await G.step(3); check(!h.ART_new && h.act && h.act.skill === 'charge', 'used once, the key is gone', [h.ART_new, h.act && h.act.name]); await G.step(200); }
// (a load of that save, and the two ways of giving points back)
{ const q = X.loadHeroOrNew(h.character); check(A.knows(q, 'charge') && q.slots[2] === 'charge' && q.skills.charge.rank === 1, 'loaded, he has it still', [q.arts, q.slots]); h.pts.skill = 3; panel().rankUp('charge'); panel().rankUp('charge'); check(h.skills.charge.rank === 3 && h.pts.skill === 1, 'from then on a point buys a rank of it', [h.skills.charge, h.pts.skill]);
  X.UI.panels.tree.api.respec('skill'); check(h.skills.charge && h.skills.charge.rank === 1 && h.slots.includes('charge') && h.pts.skill >= 3, 'a respec gives those back and leaves him the art', [h.skills.charge, h.slots, h.pts.skill]); }

// ---------- broken off, and struck ----------
for (const [what, cut] of [['a roll', () => { h.dodges = 2; h.bot.input._p.dodge = true; G.push(h, 0, 1); }], ['a blow', () => X.dealDamage(h, { src: null, amount: 9, el: 'phys', kb: 160, ang: 2 })]]) { await hero(); book(); await G.step(3); await tap(G, h); await G.step(45); cut(); await G.step(60); G.push(h, 0, 0); check(!A.knows(h, 'charge') && !h.slots[2], `${what} before the light has gone into him, and he has not read it`, [h.arts, h.slots, h.act && h.act.name]); G.put(h, x, y, 0); await G.step(40); await tap(G, h); await G.step(150); check(A.knows(h, 'charge'), 'he reads it again', X.party.promptOf(h)); }

// ---------- pressed the way people press ----------
for (const [what, each] of [['with the attack kept down', i => { if (!i) G.hold(h, 's0'); }], ['with it pressed eight times a second', i => { if (i % 15 === 0) G.press(h, 's0'); }], ['with the stick held toward it all the while', () => G.push(h, 1, 0)], ['with the stick held past it', () => G.push(h, .6, .8)], ['with the use key itself pressed eight times a second', i => { if (i % 15 === 7) G.press(h, 'interact'); }]]) {
  await hero(); const t = book(); let n = -1; for (let i = 0; i < 260 && n < 0; i++) { each(i); if (i === 24) await tap(G, h); else await G.step(1); if (A.knows(h, 'charge')) n = i - 24; } G.hold(h, 's0', false); h.bot.input._p = {}; G.push(h, 0, 0); check(n > 0 && n / 120 < 1.1, `${what} he reads it all the same (${(n / 120).toFixed(2)} s)`, [n, h.act && h.act.name, X.party.promptOf(h), Math.hypot(h.x - t.x, h.y - t.y)]); await G.step(60); }

// ---------- six full slots; Codex and Dan ----------
for (const id of ['codex', 'dan']) { await hero(id); const full = h.slots.filter(Boolean).length; book(); await G.step(3); await tap(G, h); await G.step(150); const list = JSON.stringify((W.__edUI && W.__edUI.feed) || {}); check(A.knows(h, 'charge') && (full < 6 || !h.slots.includes('charge')) && h.slots.filter(Boolean).length >= full, `${id} (${full} slots full) has it, and keeps what is in them`, h.slots); if (full === 6) { check(/SHOULDER CHARGE/.test(list) && /SKILLS/.test(list), 'and is told that it waits in the panel', list.slice(0, 300)); h.pts.skill = 0; panel().assign(3, 'charge'); check(h.slots[3] === 'charge', 'from where he puts it in a slot', h.slots); } }

// ---------- who has it already ----------
await hero(); A.learn(h, 'charge'); { const L = G.L, [t] = A.lies(L, x + 30, y, 'charge', Math.PI); check(t.kind === 'TRS_chest', 'where a hero has the art already, a chest lies in its place', t.kind); }

// ---------- a party ----------
{ const Q = await game({ depth: 1, heroes: 3 }), B = Q.page.window.__edArts, [a, b] = Q.open(5), t = B.tome(Q.L, a, b, 'charge', Math.PI), H = Q.hs; H.forEach((q, i) => { Q.hand(q); Q.put(q, a + Math.cos(i * 2.1) * 17, b + Math.sin(i * 2.1) * 17, 0); }); await Q.step(4); await tap(Q, H[1]); await Q.step(150); const one = H.map(q => B.knows(q, 'charge')); check(JSON.stringify(one) === '[false,true,false]' && t.glow > .9, 'in a party one reads for himself, and it stays lit for the others', [one, t.glow]);
  for (const q of [H[0], H[2]]) { await tap(Q, q); await Q.step(150); } check(H.every(q => B.knows(q, 'charge')) && t.read.length === 3, 'till every one of them has read it', H.map(q => B.knows(q, 'charge'))); await Q.step(90); check(t.glow < .3, 'and is dark then', t.glow); }

// ---------- a show, a bot, and seeded heroes ----------
{ await hero(); const t = book(120, 0); G.put(h, x - 30, y, 0); h.bot = null; X.bot(true); h.bot.show = true; const n = await G.until(() => A.knows(h, 'charge'), 1500); check(n >= 0, `a show's autopilot walks up to one and reads it (${(n / 120).toFixed(1)} s)`, n); X.bot(false); }
{ const Q = await game({ search: '?hubtest=round&seed=7', draw: 0, keep: true }).catch(e => e); if (Q instanceof Error) check(false, 'a round of 52in1 begins', Q.message); else { const q = Q.h, B = Q.page.window.__edArts; check(!(q.arts || []).length && !q.slots.some(id => id && Q.X.REG.skills[id].art) && B.all().every(S => !B.knows(q, S.id)), 'the hero of a round of 52in1 begins with none', [q.arts, q.slots]); check(!Q.X.UI.panels.skills.api.rows().some(r => r.head === 'art'), 'and his panel tells of none: no depth of a round has one', Q.X.UI.panels.skills.api.rows().map(r => r.head || r.id)); } }
done();
