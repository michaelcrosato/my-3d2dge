// A quiet opening belongs to its hero. Three finishes there must neither skip another hero’s
// first lesson nor give them the next one. The settings reset clears this knowledge too.
import { game, check, done, player } from './lib.mjs';

const G = await game({ at: 'title', draw: 0 }), { X, ED, page } = G, T = page.window.__edTips, U = page.window.__edUI;
const travel = async (who, depth) => {
  X.selectCharacter(who); X.devTravel(depth); await G.until(() => ED.mode === 'level' && ED.depth === depth && !G.h.act, 450);
  G.clear(); X.UI.cardT = 0; await G.step(12);
};
const offer = async (h, pack = false) => {
  const [x, y] = G.open(4); G.clear(); G.put(h, x, y, 0);
  const m = G.foe('husk', x + 18, y); m.hp = m.maxHp * .1; m.reelT = X.game.time + 10;
  if (pack) G.foe('husk', x + 63, y);
  await G.until(() => h.exeCur?.m === m, 40); return m;
};
const finish = async h => {
  const key = player(G, h), m = await offer(h);
  key(true); await G.step(4); key(false); await G.until(() => !m.alive && !h.act, 350);
  check(!m.alive, h.character + ' finishes the husk');
};
const told = (h, id) => h.tips?.includes(id) || T.S.q.some(q => q.id === id) || T.S.up?.q.id === id;
await travel('wanderer', 1);
const lead = G.h;
for (let i = 0; i < 3; i++) await finish(lead);
check(!told(lead, 'finish') && !told(lead, 'hurl'), 'the opening has no lessons');
for (let i = 0; i < 7; i++) X.BUS.emit('panel', { h: lead, id: 'waystone' });
check(!lead.tips.includes('did:'), 'opening the stone repeatedly leaves no empty tip keys', lead.tips);
X.saveGame(); U.notify('OLD COLLAR', '#fff', 6); U.notify('OLD HERO', '#fff', 1.2);
X.game.go('title', {}, { fade: 0 }); await G.until(() => ED.mode === 'title');
check(![...U.feed.top, ...U.feed.quick].some(n => n.text.startsWith('OLD ')), 'his notices stay out of character selection');
await travel('codex', 3); player(G, G.h); const next = G.h;
await offer(next, true); await G.step(110);
check(told(next, 'finish') && !told(next, 'hurl'), 'the new hero starts with the finish lesson', [next.tips, T.S.q.map(q => q.id)]);
await G.until(() => !T.S.up && !T.S.q.some(q => q.id === 'finish'), 2500);
for (let i = 0; i < 3; i++) await finish(next);
next.tips = [];   // Settings, Show the tips again
await offer(next, true); await G.step(20);
check(told(next, 'finish') && !told(next, 'hurl'), 'a reset restores the first lesson and its order', [next.tips, T.S.q.map(q => q.id)]);
// A seat has a different save. Its three real finishes must not teach the lead player.
const guest = X.party.add({ character: 'dan' }); G.hand(guest);
const [cx, cy] = G.open(4); G.put(next, cx - 52, cy, 0);
for (let i = 0; i < 3; i++) await finish(guest);
check(!T.finishes(next) && !T.knows(next, 'finish'), 'a guest spends none of the first player’s lessons', next.tips);
done();
