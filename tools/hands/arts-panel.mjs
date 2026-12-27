// The art with no empty slot (28a-arts.js and 28-progression.js). Open the panel as a player does. One choice of slot, with no hunt through the list, and no reminder after that.
import { game, check, done, player } from './lib.mjs';
const title = (G, id) => G.X.REG.skills[id].name.toUpperCase(), feed = G => G.page.window.__edUI.feed.top;
const key = async (G, code) => { G.page.key('keydown', code); await G.step(4); G.page.key('keyup', code); await G.step(6); };

// A controller: the D-pad reads it, Options opens the menu, two steps down and Cross open Skills. Before this the art was 25 presses away.
{
  const G = await game({ depth: 6, search: '?character=codex&view=topdown', keep: true, size: [1280, 720] }), { X, h, E, ED } = G, { UI } = X, K = UI.panels.skills.api.K;
  const pad = { id: 'test pad', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
  G.page.window.navigator.getGamepads = () => [pad]; player(G, h);
  const press = async i => { for (const on of [true, false]) { pad.buttons[i] = { pressed: on, value: +on }; pad.timestamp++; await G.step(on ? 5 : 7); } };
  const t = G.L.things.find(t => t.art === 'shieldride'); if (!check(!!t, 'the tome is there')) done();
  const drawn = [], text = E.font.text; E.font.text = function (g, s, x, y) { drawn.push([s, x, y]); return text.apply(this, arguments); };
  ED.foes.length = 0; G.put(h, t.x + 15 * Math.cos(t.facing), t.y + 15 * Math.sin(t.facing), t.facing + Math.PI); UI.cardT = 0; await G.step(16);
  await press(15); await G.step(115);
  const waits = () => feed(G).some(n => n.text.includes(title(G, t.art)));
  check(h.ART_new?.slot === -1 && waits() && !drawn.some(([s]) => /SLOT/.test(s)), 'the notice waits for the sign over the reader to clear', drawn.filter(([s]) => /SLOT/.test(s)).slice(-2));
  drawn.length = 0; await G.step(180);
  check(drawn.some(([s]) => /SLOT/.test(s)) && drawn.some(([s]) => s.includes(X.game.input.label('pause', 'gamepad'))), 'then it names the menu button');
  for (const i of [9, 13, 13, 0]) await press(i); drawn.length = 0; await G.step(9);
  const row = drawn.find(([s, x, y]) => s === X.REG.skills[t.art].name && x === K.listR[0] + 22 && y >= K.listR[1] && y < K.listR[1] + K.listR[3]);
  check(UI.top()?.id === 'skills' && K.sel === t.art && K.armed === null && row, 'the new art is selected, its row in view, no slot taken', [UI.top()?.id, K.sel, K.scroll, row]);
  await press(4);
  check(h.slots[3] === t.art && h.ART_new?.slot === 3 && !waits(), 'L1 alone equips it and ends the request', [h.slots, waits()]);
  E.font.text = text;
}

// Two readers with full bars. The guest's own keys and notice, a failed assignment and a swap, another notice, and putting an unused art aside.
{
  const G = await game({ heroes: 2, search: '?character=dan' }), { X, hs: [a, b] } = G, { UI } = X, P = UI.panels.skills.api, { K } = P, W = G.page.window;
  const [x, y] = G.open(4), t = W.__edArts.tome(G.L, x, y, 'batter'), first = a.slots[0], other = b.slots[2], name = title(G, t.art);
  const use = player(G, a), press = player(G, b); b.input.label = a => a === 'skills' ? 'F9' : a;
  G.put(a, x - 16, y, 0); G.put(b, x + 16, y, Math.PI); await G.step(6); use(true); press(true); await G.step(4); use(false); press(false); await G.step(122);
  const notices = () => feed(G).filter(n => n.text.includes(name));
  check(a.ART_new?.slot === -1 && b.ART_new?.slot === -1 && notices().length === 2 && notices().some(n => /^P2: /.test(n.text) && n.text.includes('F9')), 'both are waiting, P2 with the key of that seat', notices());
  UI.open('skills', { slot: 0 }); await G.step(9);
  check(K.armed === 0 && K.sel === first, 'an explicit slot still opens on what is in it', [K.armed, K.sel]); UI.closeAll();
  await key(G, 'KeyK'); check(K.sel === t.art && K.armed === null && !P.assign(3, 'guard') && notices().length === 2, 'K selects the art and a failed choice leaves the request up', [K.sel, notices()]);
  await key(G, 'ArrowUp'); const chosen = K.sel; UI.closeAll(); await key(G, 'KeyK'); check(chosen !== t.art && K.sel === chosen, 'a later choice sticks even before assignment', [chosen, K.sel]); UI.closeAll();
  const guest = async () => { UI.who = b; UI.open('skills'); await G.step(9); };
  await guest(); check(K.sel === t.art, 'the guest opens on his own new art', K.sel);
  W.__edUI.notify('OTHER NOTICE', '#abc', 4); P.assign(2, t.art); P.assign(3, t.art); await G.step(8);
  check(b.ART_new?.slot === 3 && notices().length === 1 && !notices()[0].text.startsWith('P2') && feed(G).some(n => n.text === 'OTHER NOTICE'), 'equipping and swapping end just his request, the sign follows his choice', [b.slots, feed(G)]);
  P.assign(3, other); K.sel = other; UI.closeAll();
  await key(G, 'KeyK'); check(K.sel === chosen && !a.slots.includes(t.art), 'the first reader is still where he left off', [K.sel, chosen]); UI.closeAll();
  await guest(); check(!b.slots.includes(t.art) && K.sel === other && notices().length === 1, 'taking it back out does not ask again', [K.sel, b.slots, notices()]); UI.closeAll();
}

// A free slot and the old game. The art given by a test in the latter case must not change the panel there.
for (const off of [false, true]) {
  const G = await game({ search: off ? '?moves=off&character=codex' : '' }), { h, X } = G, K = X.UI.panels.skills.api.K;
  G.page.window.__edArts.learn(h, 'charge'); await key(G, 'KeyK');
  check(K.sel === h.slots[0] && !X.MOV.applied, off ? 'moves off keeps the old selection' : 'no new selection when a slot was free', [K.sel, h.slots]);
}
// A fourth player's full HUD in a split. The key bounces all the way up without covering the line above it.
{
  const G = await game({ heroes: 4, depth: 3, search: '?view=side', size: [1280, 720] }), { X, E, hs } = G, [x, y] = G.open(2), h = hs[3];
  X.UI.cardT = 0; X.party.split(true);
  hs.forEach((q, i) => { player(G, q); if (i) q.input.label = (a, d, k) => X.game.input.label(a, 'mouse', k); G.put(q, x + (i - 1.5) * 6, y, 0); });
  h.slots[3] = null; G.page.window.__edArts.learn(h, 'guard'); h.ART_new.t = 2; await G.step(10);
  const caps = [], prompts = [], text = E.font.text;
  E.font.text = function (g, s, x, y, c) { const [a, b] = X.UI.hotO || [0, 0]; if (a && b) { if (c === '#2a1c14' && s === '2') caps.push(y); if (/hold to lift/i.test(s)) prompts.push(y); } return text.apply(this, arguments); };
  await G.step(86); E.font.text = text;
  check(caps.length && prompts.length && Math.max(...prompts) + E.font.height(1) + 3 <= Math.min(...caps), 'the lift prompt leaves the new key room at the top of its bounce', [caps, prompts]);
}

// A reader joins after the choice between a chest and a book was made. The panel sends him back only when there is no book for him on this visit.
{
  const G = await game({ keep: true, draw: 0, search: '?opening=on' }), { X, ED, h } = G, { __edArts: arts, __edLie: lies } = G.page.window;
  const go = async depth => { const L = G.L; X.game.go('level', { depth }, { fade: 0 }); await G.until(() => G.L !== L, 60); await G.step(4); };
  const kill = () => { const b = ED.boss; b.hp = 1; X.dealDamage(b, { src: h, amount: 1e9, el: 'phys', tags: ['execute'] }); };
  const later = (b, id) => /another visit|next visit|this visit/i.test(lies.says(b, id));
  for (const [d, id] of [[1, 'charge'], [3, 'guard'], [6, 'shieldride'], [5, 'batter'], [10, 'hook']]) {
    arts.learn(h, id); await go(d); if (d === 5 || d === 10) kill();
    const b = X.party.add({ character: 'dan' }); G.hand(b);
    check(!arts.knows(b, id) && later(b, id) && !G.L.things.some(t => t.art === id), 'a late reader knows to return for ' + id, lies.says(b, id));
    await go(d); check((d === 5 || d === 10 || G.L.things.some(t => t.kind === 'ART_tome' && t.art === id)) && !later(b, id), 'no such warning on a fresh visit to depth ' + d, lies.says(b, id));
    if (d === 5 || d === 10) { kill(); check(G.L.things.some(t => t.kind === 'LIE_embers') && !later(b, id), 'the fallen boss’s light counts while the book is on the way at depth ' + d + ''); }
    X.party.remove(1);
  }
}
// A player with no rune yet cannot bring the foot of the page up with the D-pad. Leave all six Assign buttons whole on first opening, on a phone too.
for (const size of [[1280, 720], [390, 844], [844, 390]]) {
  const G = await game({ search: '?character=codex', size }), { X, h } = G, { UI } = X, K = UI.panels.skills.api.K, touch = size[0] !== 1280, bad = [];
  if (touch) { X.CONTROL.touch = 'on'; X.game.input.lastDevice = 'touch'; await G.step(10); }
  for (const id of ['guard', 'batter', 'shieldride', 'hook']) {
    const lines = [], text = G.E.font.text;
    G.E.font.text = function (g, s, x, y, c) { if (c === '#d8d0ec') lines.push(s); return text.apply(this, arguments); };
    G.page.window.__edArts.learn(h, id); UI.open('skills'); K.sel = id; await G.step(12); G.E.font.text = text;
    if (!lines.length || lines.some(s => s.endsWith('..'))) bad.push([id, lines.slice(-5)]);
    const targets = UI.hot.filter(q => q.tip && Array.isArray(q.tip) && q.tip[0]?.t?.includes(X.REG.skills[id].name) && q.click);
    if (K.pageMax || targets.length < 6 || targets.some(q => q.h < (touch ? 44 : 11))) bad.push([id, K.pageMax, targets.map(q => q.h)]);
    UI.closeAll();
  }
  check(!bad.length, 'unabridged description and all six Assign buttons in reach at ' + size.join('x'), bad);
}
done();
