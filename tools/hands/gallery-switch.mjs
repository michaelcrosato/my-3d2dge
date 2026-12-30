// A hero chosen before entering, with a real save. The clips' stand-in always gives the place back,
// the slow button and replay work, and leaving with the King still in both hands changes nothing he owns.
import { game, check, done } from './lib.mjs';

const G = await game({ at: 'title', search: '?character=dan', draw: 0 }), { X, ED, page } = G;
const owner = ED.hero = X.loadHeroOrNew('dan'), { game: g, GAL } = X, show = (reel, id) => { X.galOpen(reel, id); X.galReset(); }, storage = () => JSON.stringify([...page.store].filter(([k]) => k.includes('save') || k.includes('tune')));
owner.gold = 127; owner.xp = 9; owner.slots[5] = null;
X.party.saveHero(owner, X.characterSaveKey(owner.character));
const saved = storage();
g.go('gallery', { reel: 'moves', item: 'finish-tusks' }, { fade: 0 });
await G.until(() => ED.mode === 'gallery', 120);
check(G.h !== owner && G.h.gold === 127 && GAL.mon?.kind === 'boar', 'the copy has its own boar');
await G.step(182); X.saveGame();
show('clips'); const stand = G.h.character;
show('moves', 'finish-pounce'); await G.step(111);
check(stand === 'wanderer' && G.h.character === 'dan' && G.h.act?.x?.F.id === 'pounce', 'Dan gets the stage back, with his own finisher');
const press = async code => { page.key('keydown', code); await G.step(6); page.key('keyup', code); await G.step(6); };
await press('KeyZ'); const slow = GAL.slow;
await press('Enter');
const start = GAL.t; await G.step(36);
check(slow && start < .15 && GAL.t > start && GAL.t - start < .15, 'the slow button holds through a replay', { start, to: GAL.t });
await press('KeyZ');
show('moves', 'finish-wall'); await press('KeyV'); await G.step(106);
check(G.h.act?.x?.F.id === 'wall', 'a turn during the approach still gets a full wall');
show('moves', 'ride-cinderking'); await press('ArrowDown');
check(GAL.reel === 5 && Math.abs(G.h.x - G.L.w * 8 + 26) < 1 && Math.abs(G.h.y - G.L.h * 8) < 1, 'one press from a long ride to Objects puts the hero on the new mark', [GAL.reel, G.h.x, G.h.y]);
show('moves', 'ride-cinderking');
const seat = await G.until(() => G.h.act?.pair?.E0.phase === 'on', 370);
const pairs = page.window.__edHold.HLD.pairs;
check(seat > 0 && pairs.size === 1 && !GAL.slow, 'a ride is in progress', seat);
await press('Escape'); await G.until(() => ED.mode === 'title', 200);
check(ED.mode === 'title' && !pairs.size && owner.gold === 127 && owner.xp === 9 && owner.slots[5] === null && saved === storage() && saved.length > 2 && X.SLOW.raw === 1, 'leaving the ride gives back the original save, clock and both bodies', [ED.mode, pairs.size, saved.length, saved === storage(), X.SLOW.raw]);
const O = await game({ at: 'gallery/moves', search: '?moves=off', keep: true, draw: 0 });
check(O.X.galItems().length === 11 && O.X.GAL.reels.join() === 'skills,bestiary,bosses,poses,moves,objects,clips', 'with moves off the old reel keeps all eleven entries and every tab');
O.X.galOpen('poses', 'idle'); O.X.galReset();
check(O.X.galItems().length === 26, 'the poses of hands are absent too', O.X.galItems().length);
done();
