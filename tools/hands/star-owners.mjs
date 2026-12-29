// Only a living owner, in the right game. The shot that would undo the player's quiet choice is never taken.
import { game, check, done } from './lib.mjs';
const G = await game({ draw: 0, search: '?view=topdown' }), { h, X, ED } = G, { game: g, BUS } = X;
const t = X.UI.panels.tree.api, W = G.page.window, [x, y] = G.open(5);
if (!check(t.N.ks_giltedge, 'the optional roads are here')) done();
const buy = q => { X.UI.who = q; q.pts.passive = 30; for (const n of Object.values(t.N)) if (n.hands) t.buy(n.id); X.UI.who = null; };
const forbidden = q => {
  q.st = {}; q.ember = q.potions = q.dodges = 0; X.MOV.applied = false;
  const m = G.foe('husk', x + 20, y), next = G.foe('husk', x + 18, y - 14); next.hp *= .5;
  const n = ED.fx.length, d = ED.drops.length, src = { h: q, by: q, m, thing: { x, y }, what: 'chest', into: 'wall', kind: 'finish', on: m };
  for (const k of ['perfectDodge', 'finished', 'opened', 'driven', 'mounted', 'parried', 'vaulted', 'crashed']) BUS.emit(k, src);
  return !q.ember && !q.potions && !q.dodges && !q.st.haste && !m.st.bleed && !m.st.vuln && !next.reelT && n === ED.fx.length && d === ED.drops.length;
};
G.put(h, x, y); buy(h);
for (const [why, who, k, v] of [['staged', ED, 'staged', {}], ['round', ED, 'round', {}], ['demonstration', ED, 'demo', true], ['moves off', X.MOV, 'off', true], ['autopilot', h.bot, 'manual', false], ['client', ED, 'net', 'client'], ['versus', X.party.PTY, 'vs', {}], ['dead', h, 'alive', false]]) {
  const old = who[k]; who[k] = v; check(forbidden(h), 'a loaded tree cannot act in this state — ' + why); who[k] = old; G.clear();
}
h.bot = null; h.dodges = h.maxDodge; h.potions = 0; h.ember = 0; X.OPT.labels = 0; g.cam.snap = true;
const lid = W.__edTreasure.put(x + 15, y, 'plain', Math.PI), mark = G.foe('husk', x + 76, y);
await G.step(4); const open = () => BUS.emit('opened', { what: 'chest', h, by: h, thing: lid });
lid.lifted = true; open();
const dart = () => ED.fx.find(p => p.kind === 'bolt' && p.src === h);
check(!dart() && h.potions === 1, 'a quiet lift earns the flask but sends no shot');
lid.lifted = false; open(); const p = dart();
if (!check(p, 'a loud lid fires the dart')) done();
const item = X.makeItem({ base: 'longsword', rarity: 1, ilvl: 3, R: X.RNG('gilt') });
const draw = (dx = 0, rest = false) => {
  const d = { x: p.x + dx, y: p.y, z: 4, vx: 0, vy: 0, vz: 0, kind: 'item', item, rest, t: 1, bounces: 0 };
  ED.drops.length = 0; ED.drops.push(d); g.advance(1 / 120, { draw: true }); G.page.clock(1000 / 120);
  return !!d.lab;
};
const at = [draw(), draw(80), draw(0, true)]; G.page.key('keydown', 'KeyZ'); at.push(draw()); G.page.key('keyup', 'KeyZ');
await G.step(46); at.push(draw());
check(at.join() === 'false,true,true,true,true' && mark.hp < mark.maxHp, 'an airborne item name waits only where it hides the dart, never on request or at rest', at);
G.clear(); G.put(h, x, y); const target = G.foe('husk', x + 70, y), keg = G.thing('keg', x + 43, y); await G.step(4); open(); await G.step(55);
check(keg.fuse < 0 && target.hp === target.maxHp, 'a keg in the way stops the shot without lighting');
// A slide the world credits to the first hero for experience is not a slam by him. Nor does a
// chest opened by a proc set the next one off. Keep the bodies and the lid real in both cases.
G.clear(); G.put(h, x, y); h.potions = 0;
const stray = G.foe('husk', x + 28, y), beside = G.foe('husk', x + 58, y);
await G.step(3);
W.__edFoe.foeCrash(stray, { into: 'wall', by: h, indirect: true, ang: 0, speed: 240 });
check(!dart() && !ED.drops.length, 'a borrowed crash credit pays neither gold nor shots');
W.__edFoe.foeCrash(stray, { into: 'foe', by: h, indirect: true, who: beside, hit: X.heroHit(h, 1), ang: 0, speed: 240 });
check(beside.hp < beside.maxHp && !beside.st.bleed, 'a passing body does its usual damage without borrowing Bone Breaker');
G.clear(); G.foe('husk', x + 72, y);
const box = W.__edTreasure.put(x + 18, y, 'plain', Math.PI);
X.FX.nova({ team: 'hero', src: h, x, y, r0: 5, r1: 30, dur: .15, tags: ['proc'], hit: X.heroHit(h, 1, { extra: { proc: true } }) });
await G.until(() => box.st, 45);
check(box.st && !h.potions && !dart(), 'a chest broken by a proc gives neither a flask nor a second proc', [box.st, h.potions, !!dart()]);
G.clear(); const guest = X.party.add({ character: 'codex' }); G.hand(guest); G.put(guest, x + 10, y); X.party.split(true);
const recover = q => { q.ember = 0; BUS.emit('driven', { h: q, what: 'rune' }); return q.ember; };
check(!recover(guest) && recover(h) === X.TUNE.deepEmber, 'the first seat cannot lend its star to another');
buy(guest); h.ember = 0; check(recover(guest) === X.TUNE.deepEmber && !h.ember, 'a second owner only fills the second orb');
guest.ember = 0; BUS.emit('driven', { h, by: guest, what: 'rune' });
check(!h.ember && !guest.ember, 'conflicting owners cannot activate a star');
const first = G.foe('husk', x + 27, y), other = G.foe('husk', x + 29, y - 15); other.hp *= .5; await G.step(3);
BUS.emit('finished', { h: guest, m: first, kind: 'silent' }); check(!other.reelT, 'a silent takedown causes no second opening');
BUS.emit('crashed', { into: 'wall', h: guest, by: guest, m: first }); check(ED.drops.some(d => d.kind === 'gold' && d.owner === guest), 'the wall pays the guest who threw the body');
BUS.emit('mounted', { h, on: first }); BUS.emit('mounted', { h: guest, on: first });
check(first.st.bleed?.src === h, 'the second rider cannot claim the first rider’s wound');
done();
