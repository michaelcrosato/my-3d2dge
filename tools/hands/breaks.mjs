// What breaks (src/emberdeep/54-treasure.js): every barrel, pot, crate, bottle, trunk and stool the scenes drew bursts from a blow, a roll through it, a keg and whatever is thrown or knocked through
// it, says so with the word of what it was, and gives what was in it; nobody is ever stopped by one, no walk breaks one, and a shot goes on through it; a whirl through ten costs the frame no crowd of
// pieces. In races and clips they stand too, empty, and move no number of the game's.
import vm from 'node:vm';
import { game, check, note, done } from './lib.mjs';

const T = G => G.page.window.__edTreasure, G = await game({ depth: 1, keep: true }), { X, ED } = G, h = G.h, heard = []; X.BUS.on('broke', e => heard.push([e.what, e.of]), 'global');
const to = async d => { const was = ED.L; X.descend(d); await G.until(() => ED.L !== was, 400); };

// ---------- all that is drawn and looks as if it held something ----------
let n = 0; const held = {}, solid = []; for (let d = 1; d <= 12; d++) { await to(d); for (const t of T(G).of(G.L).breaks) { n++; held[t.hold] = (held[t.hold] || 0) + 1; if (t.solid || !t.soft) solid.push(t.p.name); } for (const p of G.L.props) if (T(G).BREAKS[p.name] && !p.hidden && !(p.z > 0) && !G.L.things.some(t => t.p === p)) solid.push('not to be struck: ' + p.name); for (const p of G.L.props) if (!p.hidden && !T(G).BREAKS[p.name] && /barrel|bucket|crate|box|pot$|urn|bottle|wine|keg|trunk-|stool|chair|table/.test(p.name)) solid.push('stands when all round it bursts: ' + p.name); }
check(n > 100 && !solid.length, `${n} of them in twelve depths, none in anybody's way`, solid.slice(0, 5)); const part = 1 - held.null / n; check(part > .15 && part < .45 && held.coin > held.mote && held.mote > (held.flask || 0), 'about a quarter hold something: a coin, a mote of ember, seldom a flask', held); note(JSON.stringify(held));

// ---------- how they go ----------
await to(1); G.clear(); const [x, y] = G.open(5), S = () => T(G).of(G.L), prop = (name, dx, dy, hold = null) => { const p = { name, x: x + dx, y: y + dy, z: 0, o: { size: 1 } }; if (name.includes(':')) Object.assign(p, { shape: name, so: { facing: 0, scale: 1, mats: {} } }); G.L.props.push(p); const t = T(G).fragile(p, hold); G.L.things.push(t); S().breaks.push(t); return t; };
const clean = () => { G.clear(); S().breaks.length = 0; S().chests.length = 0; G.L.props.forEach(p => { p.hidden = true; }); heard.length = 0; G.put(h, x, y, 0); h.inv = 0; };
const names = Object.keys(T(G).BREAKS), wrong = []; for (const k of names) { clean(); const t = prop(k, 18, 0); t.onHit({ src: h, amount: 1, tags: ['melee'], ang: 0 }); await G.step(2); const B = T(G).BREAKS[k]; if (!t.dead || !t.p.hidden || JSON.stringify(heard) !== JSON.stringify([[B.what, B.of || 'wood']]) || !G.ED.fx.some(f => f.kind === 'visual')) wrong.push(k); } check(!wrong.length, `each of the ${names.length} kinds bursts at a blow, in pieces, and says what it was`, wrong);
clean(); const row = [14, 28, 42].map(d => prop('crate', d, 0)); h.dodges = 2; h.bot.input.worldMove = [1, 0]; h.bot.input._p.dodge = true; const x0 = h.x; await G.step(45); h.bot.input.worldMove = [0, 0]; const far = h.x - x0; clean(); h.dodges = 2; h.bot.input.worldMove = [1, 0]; h.bot.input._p.dodge = true; const x1 = h.x; await G.step(45); h.bot.input.worldMove = [0, 0]; const bare = h.x - x1;
check(row.every(t => t.dead) && Math.abs(far - bare) < 1.5, 'a roll through a row of crates bursts them all, and carries him as far as over bare floor', [row.map(t => !!t.dead), far, bare]);
clean(); const still = [prop('pot', 16, 0), prop('barrel', 34, 2)]; h.bot.input.worldMove = [1, 0]; await G.step(90); h.bot.input.worldMove = [0, 0]; check(still.every(t => !t.dead) && h.x > x + 45, 'he walks through them, and none breaks', [still.map(t => !!t.dead), h.x - x]);
clean(); const m = G.foe('husk', x + 60, y), way = [prop('crate', 40, 0), prop('pot', 22, 0)]; await G.step(16, () => { m.vx = -240; }); check(way[0].dead, 'a foe knocked through one bursts it', way.map(t => !!t.dead));
clean(); const slow = G.foe('husk', x + 60, y), by = prop('crate', 40, 0); for (let i = 0; i < 60; i++) { slow.x = x + 60 - i * .6; slow.vx = -50; await G.step(1); } check(!by.dead, 'one that walks does not');
clean(); const near = [prop('barrel', 20, 0), prop('emberdeep:keg', 24, 12)]; X.party.blast(x + 20, y + 6, 34, 10, { src: h }); await G.step(2); check(near.every(t => t.dead), 'a blast bursts all round it');
clean(); const at = [prop('crate', 24, 0), prop('pot', 40, 0)], f = G.foe('husk', x + 90, y); X.FX.bolt({ team: 'hero', src: h, x: x + 8, y, z: 10, ang: 0, speed: 300, life: 1, r: 3, hit: { src: h, amount: 5, el: 'fire', tags: ['proj'] } }); await G.step(60); check(at[0].dead && f.hp < f.maxHp, 'a shot goes through one, breaking it, to the foe behind', [at.map(t => !!t.dead), f.maxHp - f.hp]);

// ---------- what was in it ----------
clean(); h.ember = 20; const got = ['coin', 'flask', 'mote'].map((k, i) => prop('pot', 60 + i * 12, 40, k)); got.forEach(t => t.onHit({ src: h, tags: [], ang: 0 })); await G.step(1); const kinds = ED.drops.map(d => d.kind).sort().filter((k, i, a) => a.indexOf(k) === i); const e0 = h.ember; X.TUNE.emberRegen = 0; h.stats.emberRegen = 0; await G.step(150); check(JSON.stringify(kinds) === '["gold","potion"]' && Math.abs(h.ember - e0 - X.TUNE.moteEmber) < .5, 'a coin and a flask fall out, a mote of ember flies to him and is his', [kinds, h.ember - e0]);

// ---------- a crowd of them ----------
clean(); for (let i = 0; i < 40; i++) prop('emberdeep:barrel-small-stack', Math.cos(i) * (10 + i % 5 * 6), Math.sin(i) * (10 + i % 5 * 6)); for (const t of S().breaks.slice()) t.onHit({ src: h, tags: [], ang: 0 }); const most = T(G).live(); await G.step(300); check(most < 220 && T(G).live() === 0, 'forty stacks at once throw no crowd of pieces, and all of them are cleared away', [most, T(G).live()]);

// ---------- races and clips ----------
const race = await game({ depth: 1, keep: true, search: '?hubtest=round&seed=7' }); await race.until(() => race.ED.round && race.ED.mode === 'level', 1200); const Rb = T(race).of(race.L);
check(Rb.breaks.length > 10 && Rb.breaks.every(t => t.hold === null) && !Rb.chests.length && !race.L.things.some(t => /^TRS_(chest|altar|fire)$/.test(t.kind)), 'in a race they stand and are empty; no chest, altar or fire of ours does', [Rb.breaks.length, Rb.chests.length]);
// (the same blow twice, at an empty crate and at the air: it takes the same numbers, and stops for neither; so it is in a clip, whose fight is known to its last number)
const strike = async bare => { const Q = await game({ depth: 1 }), q = Q.h, [qx, qy] = Q.open(5), p = { name: 'crate', x: qx + 16, y: qy, z: 0, o: { size: 1 } }, t = T(Q).fragile(p, null); T(Q).of(Q.L).breaks.length = 0; if (!bare) { Q.L.props.push(p); Q.L.things.push(t); T(Q).of(Q.L).breaks.push(t); } Q.put(q, qx, qy, 0); await Q.step(20); vm.runInContext('{ let s = 5; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; } }', Q.page.window);
  q.bot.input._p.s0 = true; q.bot.input.aimAt = [p.x, p.y]; await Q.step(70); return [!!t.dead, vm.runInContext('Math.random()', Q.page.window), q.x, q.y, Q.X.game.time]; };
const [a, b] = [await strike(false), await strike(true)]; check(a[0] && !b[0] && a.slice(1).join() === b.slice(1).join(), 'a blow that breaks an empty one takes no number of the game\'s more than a blow at the air, and no stop', [a, b]);
done();
