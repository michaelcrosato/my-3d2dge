// A vault followed by a cast. A seal or the last word commits its blow before it reaches the floor.
// Firing the first blast must not transfer that offer to an echo, an aftershock or the next quill.
// node tools/hands/wing-spells.mjs [--file page]
import { game, tap, check, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, ED } = G, [x, y] = G.open(5), hits = [];
let h, vaults;
G.hear('vaulted', e => { if (e.h === h) vaults++; });
G.hear('hit', e => { if (e.src === h) hits.push({ to: e.tgt, skill: e.hit.skill, sweep: !!e.hit.cx, stun: e.hit.stun || 0, fells: e.hit.fells, action: h.act?.name }); });
for (let d = -1; d <= 1; d++) G.L.map.set(Math.floor(x / 16), Math.floor(y / 16) + d, 3);

async function ready(id, speed = 0, rune = null) {
  G.clear(); h = ED.hero = ED.heroes[0] = X.newHero('codex'); G.hand(h); G.put(h, x - 26, y, 0);
  h.skills[id] = { rank: 2, rune }; h.slots[2] = id; h.bot.input.aimAt = [x + 37, y];
  const it = X.makeItem({ base: 'shoes', rarity: 3, power: 'wingshear', ilvl: 17 });
  it.affixes = speed ? [{ stat: 'castSpeed', v: speed }] : [];
  X.equip(h, it); h.dodges = 2; await G.step(7); vaults = hits.length = 0;
}
async function over() {
  G.push(h, 1, 0); await tap(G, h, 'dodge'); G.push(h, 0, 0); await G.until(() => !h.act, 155);
  if (vaults !== 1) throw Error('Did not clear the wall');
}
const near = () => G.foe('husk', h.x + 17, h.y, { hp: 5000 });
for (const id of ['cx_seal', 'cx_finale']) for (const speed of [0, 12]) {
  const rune = speed ? (id === 'cx_seal' ? 'echo' : 'after') : null;
  await ready(id, speed, rune); await over();
  const target = near(), back = G.foe('husk', h.x - 6, y + 21, { hp: 5000 });
  h.bot.input.aimAt = [target.x, target.y];
  await tap(G, h, 's2'); await G.step(224);
  const swept = hits.filter(q => q.sweep), blows = hits.filter(q => q.skill === id && q.to === target);
  const title = id + ' at ' + h.castMul + ' speed';
  check(swept.length === 2 && [target, back].every(m => swept.some(q => q.action === id && q.to === m && q.stun > 0)),
    title + ' sweeps in both directions right as the spell is written');
  // The area under the Last Word can tick before the nova reaches the mark. Only the closing book
  // has the fall of its own. A seal's second pulse comes later, even at the highest casting speed.
  const first = id === 'cx_finale' ? blows.find(q => q.fells) : blows[0];
  check(first?.stun > 0 && !first.action && blows.every(q => q === first || !q.stun) && (!rune || blows.length > 1),
    title + ' carries stagger on the direct blast alone, even after the action ends', blows.map(q => [q.action, q.fells, q.stun]));
  hits.length = 0; near(); await tap(G, h, 's0'); await G.step(85);
  check(!hits.some(q => q.sweep) && hits.some(q => q.skill === 'cx_quill' && !q.stun), title + ' leaves the next quill ordinary');
}

await ready('cx_finale'); await over(); await tap(G, h, 's2'); await G.step(8);
G.push(h, 0, 1); await tap(G, h, 'dodge'); await G.step(6); G.push(h, 0, 0);
await G.until(() => !h.act && !(h.dodgeT > 0), 150);
near(); await tap(G, h, 's0'); await G.step(96);
check(hits.some(q => q.sweep && q.action === 'cx_quill') && !hits.some(q => q.skill === 'cx_finale'), 'cancelling the windup leaves the charge for a quill', hits.map(q => q.action));

await ready('cx_finale'); await tap(G, h, 's2'); await G.until(() => h.act?.fired, 100); await over();
near(); await G.step(74);
check(!hits.some(q => q.sweep), 'a spell already cast cannot take a later vault');
near(); await tap(G, h, 's0'); await G.step(84);
check(hits.some(q => q.sweep && q.action === 'cx_quill'), 'the next attack after that vault can still sweep');
done();
