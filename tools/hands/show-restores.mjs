// A clip's pilot drives the same keys as the player. It mustn't spend his first lessons, nor may a
// Gallery rehearsal. Replace one clip with another and leave in the middle of a lift.
import { game, check, done, player } from './lib.mjs';

const G = await game({ at: 'title', draw: 0 }), { X, ED, page } = G, { game: g } = X;
const { attract, __edTips: T } = page.window;
const owner = ED.hero = X.loadHeroOrNew();
X.party.saveHero(owner, X.characterSaveKey(owner.character));
const saved = () => JSON.stringify([...page.store].filter(([k]) => k.includes('save'))), before = saved();
const lessons = who => (who?.tips || []).filter(id => /^(did:)?(finish|hurl|silent)(:|$)/.test(id));
const fresh = () => !lessons(owner).length && !lessons(G.h).length && !T.S.q.some(q => ['finish', 'hurl', 'silent'].includes(q.id));
const play = async id => {
  let end;
  attract.play(id).then(r => { end = r.how; });
  await G.until(() => ED.staged?.id === id, 120);
  return () => end;
};
const stop = async () => {
  page.key('keydown', 'KeyW'); await G.step(3); page.key('keyup', 'KeyW');
  await G.until(() => ED.mode === 'title', 180);
};

g.go('gallery', { reel: 'moves', item: 'finish-heads' }, { fade: 0 });
await G.until(() => ED.mode === 'gallery', 120);
let landed = 0;
G.hear('execute', e => { if (e.h === G.h) landed++; });
await G.until(() => landed === 2, 250);
check(landed === 2 && fresh(), 'both heads meet in the Gallery without counting as his', [landed, lessons(owner), lessons(G.h)]);
X.galOpen('moves', 'ride-cinderking'); X.galReset();
const up = await G.until(() => G.h.act?.pair?.E0.phase === 'on', 420);
const first = await play('three-judgments');
check(up > 0 && ED.demo && !page.window.__edHold.HLD.pairs.size, 'the next clip takes over during a ride', up);
landed = 0;
G.hear('execute', e => { if (e.h === G.h) landed++; });
await G.until(() => landed >= 3, 780);
check(landed >= 3 && fresh(), 'the first three finishes in the show teach nothing', [landed, lessons(owner), lessons(G.h)]);
const next = await play('over-the-brink');
const lift = await G.until(() => G.h.act?.part === 'up', 720);
await stop();
check(first() === 'replaced' && next() === 'input' && lift > 0 && fresh(), 'a replacement and a key mid-lift leave both tips unspent', [first(), next(), lift, lessons(owner), lessons(G.h)]);
check(before.length > 2 && saved() === before && ED.mode === 'title' && !ED.demo, 'the original save is still at the title');

// Now play. Take the first lesson and make three finishes with the use key.
async function enter() {
  ED.hero = X.loadHeroOrNew(); g.go('level', { depth: 3 }, { fade: 0 });
  await G.until(() => ED.mode === 'level' && !G.h.act, 320);
  return G.open(4);
}
async function offer([x, y], pack = false) {
  const { h } = G;
  G.clear(); G.put(h, x, y, 0);
  const m = G.foe('husk', x + 16, y); m.hp = m.maxHp * .1; m.reelT = g.time + 10;
  if (pack) G.foe('husk', x + 64, y);
  await G.until(() => h.exeCur?.m === m, 30);
  return m;
}
const at = await enter(), { h } = G, use = player(G, h);
X.UI.cardT = 0;
let m = await offer(at);
await G.until(() => T.S.up?.q.id === 'finish', 250);
check(h.exeCur?.m === m && h.tips.includes('finish'), 'the first real knee still gets its lesson', h.tips);
for (let i = 1; i <= 3; i++) {
  if (i > 1) m = await offer(at);
  use(true); await G.step(5); use(false);
  await G.until(() => !m.alive && !h.act, 320);
  check(!m.alive && T.finishes(h) === i && !h.tips.includes('hurl') && h.tips.includes('did:finish'), 'finish ' + i + ' counts once by hand', [m.alive, lessons(owner), lessons(G.h)]);
}

// With three real finishes behind him, even a single directed lift could spend the throw lesson.
const learned = lessons(h).join(), again = await play('over-the-brink'), carried = await G.until(() => G.h.act?.part === 'up', 720);
await stop();
check(carried > 0 && again() === 'input' && T.finishes(h) === 3 && T.knows(h, 'finish') && lessons(h).join() === learned && !h.tips.includes('hurl') && !T.knows(h, 'hurl'), 'a later show keeps what he knows and costs no throw tip', [carried, lessons(owner), lessons(G.h)]);
await offer(await enter(), true);
check(G.h.tips.includes('did:finish') && T.S.q.some(q => q.id === 'hurl'), 'his next pack gets the throw lesson on the same save', [G.h.tips, T.S.q.map(q => q.id)]);
done();
