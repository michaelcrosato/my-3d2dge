// The forge yard (57d-forge.js). The same anvil and straw man on all three screens. Drive the presses which take the hammer and release the blow, and use the real skill slots on the post.
// Usage: node tools/ed-hands-test.mjs forge
import { game, tap, check, done, near } from './lib.mjs';
{
  // A skill and another hero's echo. Only blows shake the head loose; every tick belongs in the total.
  const G = await game({ at: 'town', draw: 0, heroes: 3 }), { X, hs: [h, q, d] } = G, F = G.L.TRN, m = F.m;
  const total = u => F.counts.get(u)?.dmg, strike = (src, el, status, amount, power, skill) => X.dealDamage(m, { src, el, status, statusChance: 1, statusPower: power, amount, skill, crit: false, var: 0 });
  h.skills.blade = { rank: 5, mastery: 10, rune: 'rend' };
  strike(h, 'fire', 'burn', 100, 24, 'blade');
  const fire = m.numQ?.sum;
  check(fire > 100 && near(total(h), fire), 'the total includes the mastery shown over the post', [fire, total(h)]);
  strike({ owner: q }, 'phys', 'bleed', 50, 18);
  await G.step(60);
  check(near(total(h), fire + 12) && near(total(q), 59) && F.wear === 2 && !F.sack, 'burn and bleed count for their own strikers and leave the head alone', [total(h), total(q), F.wear]);
  strike(d, 'venom', 'poison', 30, 16);
  const sack = F.sack;
  await G.step(60);
  check(near(total(h), fire + 24) && near(total(q), 68) && near(total(d), 34) && sack && F.sack === sack, 'poison ticks too, with one sack for Pip to fetch', [total(h), total(q), total(d)]);
}
const G = await game({ at: 'town', draw: 0, heroes: 3 }), { X, ED, hs } = G, f = G.page.window.__edForge, F = f && f.yard;
if (!check(!!(F && F.m && F.a && F.n), 'a straw man and a hammer in the forge yard')) done();
X.party.split(true);
const [h, codex, dan] = hs, visit = p => G.put(p, F.a.x + 16, F.a.y - 5, 2.85), swings = [];
const pay = (p, n) => { p.maxDepth = n; f.temper(p, p.gear.weapon, n); };
const warm = async p => {
  visit(p); await G.step(3); await tap(G, p, 'interact', 40);
  return await G.until(() => F.busy && F.busy.h === p && F.busy.u, 400) >= 0;
};
async function three(p, hot, key = 'interact') {
  const a = F.busy; if (!check(a && a.h === p, p.character + ' has the hammer')) return;
  const t = ED.t, off = [];
  for (let n = 0; n < 3; n++) {
    const now = await G.until(() => !a.swing && a.t > .14 * a.period && (hot[n] ? a.heat > .87 : a.heat < .3), 200); if (now < 0) { check(false, 'a next chance to strike'); break; }
    if (!n && !swings.length) {
      const grip = p.rig.hand('R'), t = a.t; X.UI.open('pause'); await G.step(42);
      check(X.UI.isOpen('pause') && a.t === t && p.rig.hand('R').every((v, i) => near(v, grip[i])), 'pausing at white heat holds the hammer high', [grip, p.rig.hand('R')]);
      X.UI.closeAll();
    }
    await tap(G, p, key);
    const struck = await G.until(() => a.marks.length > n, 35);
    if (!check(struck > 6 && a.marks[n] === !!hot[n], p.character + ' blow ' + (n + 1) + ' takes its time and answers the heat he struck at', [struck, a.marks, hot])) break;
    off.push(f.geom(F, a).contact);
  }
  const gone = await G.until(() => !F.busy, 100); swings.push(ED.t - t);
  check(gone >= 0 && F.n.items[0].kind === 'hammer' && !F.n.busy && p.rig.o.weapon && !p.act && !p.slotQ, 'the tools back, the key has cast no skill');
  check(off.length === 3 && off.every(x => x < .15), 'the face of the hammer on the steel at each impact', off);
}
for (const [i, p] of hs.entries()) {
  const before = p.stats.incDmg || 0; p.bot.input.lastDevice = ['keyboard', 'touch', 'gamepad'][i];
  pay(p, 3); visit(p); await G.step(3);
  check(p.gear.weapon.ilvl === 3 && f.mark(p.gear.weapon) === 0 && X.hands.useOf(p) === F.use, p.character + ' gets the whole temper before taking the hammer');
  if (i === 0) {
    G.put(p, 246, 302); await G.step(5); visit(p); await G.step(2);
    check(!F.paid.has(p) && X.hands.useOf(p) !== F.use && p.gear.weapon.ilvl === 3, 'he can simply go, his piece at its new level');
    pay(p, 4);
  }
  if (!check(await warm(p), p.character + ' can hold the use key for the hammer')) break;
  if (i === 0) { visit(codex); pay(codex, 2); await G.step(4); check(!X.hands.useOf(codex) && F.busy.h === h, 'one owner of the anvil, even while his friend has paid too'); }
  await three(p, [true, false, true], i === 1 ? 's0' : 'interact');
  check(p.gear.weapon.marks === 2 && near(p.stats.incDmg, before + 2 * X.TUNE.forgeMark) && p.deeds.iron === 1, p.character + ' wears just the two hot blows', [p.gear.weapon.marks, p.stats.incDmg]);
}
X.tuneSet('forgeMark', 0); check(!f.mark(h.gear.weapon), 'at zero the knob gives no extra damage'); X.tuneReset(['forgeMark']);
pay(h, 5); if (await warm(h)) await three(h, [false, false, true]);
check(h.gear.weapon.marks === 2 && h.deeds.iron === 2, 'the best set stays on the item, and his hands know how');
h.maxDepth = 7; h.stash = { mats: { scrap: 20 } }; h.gold = 50000; const price = f.price(h, h.gear.weapon);
await warm(h); G.push(h, 1, 0); await G.step(20); G.push(h, 0, 0);
check(!F.busy && h.gold === 50000 && h.gear.weapon.ilvl === 5 && h.stash.mats.scrap === 20, 'a hold without a blow buys nothing');
if (check(await warm(h), 'the third time, no need for the panel')) await three(h, [true, true, true]);
check(h.gear.weapon.ilvl === 7 && h.gear.weapon.marks === 3 && h.gold === 50000 - price.gold && h.stash.mats.scrap === 20 - price.need.scrap && swings.at(-1) < swings[0], 'all three, quicker, the regular price paid once', [h.gear.weapon.ilvl, h.gear.weapon.marks, h.gold, h.stash.mats.scrap, swings]);
const m = F.m; let drawn = false, carried = false, jumped = false, proc = 0;
G.hear('hit', e => { if (e.tgt === m && e.hit.cx) proc++; });
for (const [i, p] of hs.entries()) {
  const weapon = X.makeItem({ base: 'longsword', ilvl: 3, rarity: 3, power: 'cx.crit.nova.fire.1' }); weapon.power = 'cx.crit.nova.fire.1'; X.equip(p, weapon);
  G.put(p, m.x - 16, m.y + (i - 1) * 3, 0); p.bot.input.aimAt = [m.x, m.y]; p.critChance = 1;
}
const gold = hs.map(p => p.gold), xp = hs.map(p => p.xp);
const watch = () => { if (F.sack) { drawn = true; carried ||= F.sack.phase === 'carry'; jumped ||= F.sack.phase === 'jump' && F.sack.pip.z > 2; } };
for (const p of hs) G.hold(p, 's0'); await G.step(285, watch);
for (const p of hs) G.hold(p, 's0', false);
check(hs.every(p => F.counts.get(p)?.dmg > 0) && proc > 0, 'each can fight it, and a worn power answers a hit', [hs.map(p => F.counts.get(p)), proc]);
check(drawn && (m.body.ax || m.body.ay) && m.alive && m.x === m.homeX && m.y === m.homeY, 'it sways and its head comes off, its foot on its ground');
await G.step(900, () => { watch(); if (!F.sack) return false; });
check(carried && jumped && !F.sack && !ED.L.npcs.find(n => n.id === 'pip').busy, 'Pip brings the sack back and jumps to put it on');
check(hs.every((p, i) => p.gold === gold[i] && p.xp === xp[i]) && !ED.drops.length, 'no gold, experience or drops');
const off = await game({ at: 'town', search: '?moves=off', draw: 0 });
check(!off.L.TRN && !off.ED.foes.length && off.L.things.some(t => t.kind === 'anvil'), 'moves off leaves the smith to his work and nobody to fight in town');
done();
