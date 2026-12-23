// A new game (src/emberdeep/90-scenes.js startGame): a new hero falls straight into depth 1, and the town waits for his first homecoming, whenever and however that comes: its card and its notices are
// shown then, once. Until then he is a newcomer (h.newcomer, in his save too).
import { game, check, done } from './lib.mjs';

const G = await game({ at: 'title', draw: 0 }), { X, ED } = G, kept = id => JSON.parse(G.page.window.localStorage.getItem('my3d2dge:' + X.characterSaveKey(id || 'wanderer')) || 'null');
const lands = async () => { await G.until(() => ED.mode === 'level' && ED.hero && ED.hero.act, 300); const name = ED.hero.act && ED.hero.act.name; const n = await G.until(() => !ED.hero.act, 400); return [ED.depth, name, n]; };
const says = [], cards = []; const N = G.page.window.__edUI, feed = () => (N.feed && (N.feed.big || [])).concat(N.feed && N.feed.list || []).map(n => n.text || n.s || '').join(' | ');

X.startGame(true); let r = await lands(); check(r[0] === 1 && r[1] === 'dropin' && r[2] <= 135, `a new game falls into depth 1 (on his feet ${r[2]} steps on)`, r); let h = ED.hero; check(h.newcomer === 1 && kept().newcomer === 1 && h.visits[1] === 1, 'he is a newcomer, in his save too', [h.newcomer, kept() && kept().newcomer]);
check(ED.L.exit && ED.foes.length > 0 && ED.drops, 'in the depth as anybody finds it'); h.gold = 40; X.saveGame();

// ---- the tab closed on the way ----
h.maxDepth = 3; X.saveGame(); X.game.go('title'); await G.until(() => ED.mode === 'title', 300); X.startGame(false); r = await lands(); check(r[0] === 3 && ED.hero.gold === 40 && ED.hero.newcomer === 1, 'CONTINUE before he has been home takes him back down, to the deepest he has seen', [r, ED.hero.gold]);

// ---- home, at last ----
const told = X.UI.cardT; X.goTown(); await G.until(() => ED.mode === 'town', 300); h = ED.hero; await G.step(4); check(h.newcomer === undefined && kept().newcomer === undefined && X.UI.card && /Emberhold/i.test(JSON.stringify(X.UI.card)) && X.UI.cardT > 0, 'his first homecoming has the town\'s card, and he is a newcomer no more', [h.newcomer, kept().newcomer, X.UI.card, told]);
X.descend(1); await G.until(() => ED.mode === 'level', 300); await G.until(() => !ED.hero.act, 400); X.UI.card = null; X.UI.cardT = 0; X.goTown(); await G.until(() => ED.mode === 'town', 300); await G.step(4); check(!(X.UI.cardT > 0 && /Emberhold/i.test(JSON.stringify(X.UI.card || ''))), 'the next has not', X.UI.card);
X.game.go('title'); await G.until(() => ED.mode === 'title', 300); X.startGame(false); await G.until(() => ED.mode === 'town', 300); check(ED.mode === 'town', 'and CONTINUE is in town from then on, as it was');

// ---- a character with no save yet, chosen from the menu (startGame(false)) ----
X.game.go('title'); await G.until(() => ED.mode === 'title', 300); X.selectCharacter('dan'); check(!kept('dan'), 'Dan has no save'); X.startGame(false); r = await lands(); check(r[0] === 1 && ED.hero.character === 'dan' && ED.hero.newcomer === 1 && kept('dan').newcomer === 1, 'a character played for the first time begins below too', [r, ED.hero.character]);
// ---- a save from before there were newcomers ----
X.game.go('title'); await G.until(() => ED.mode === 'title', 300); { const s = kept('dan'); delete s.newcomer; s.maxDepth = 6; G.page.window.localStorage.setItem('my3d2dge:' + X.characterSaveKey('dan'), JSON.stringify(s)); } X.startGame(false); await G.until(() => ED.mode === 'town', 300); await G.step(4); check(ED.mode === 'town' && ED.hero.maxDepth === 6, 'an older save goes to town, with no word of a first homecoming');
done();
