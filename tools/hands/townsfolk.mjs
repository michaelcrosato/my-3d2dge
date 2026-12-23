// Emberhold's people and their hands (src/emberdeep/56-town.js): every line of a talk has a word of the hands to it, that they know; the hands go for as long as the words come and then he listens; each greets in his own way; whoever sits
// stays on his seat as he greets and talks; they use what stands in the town and are at their work again after it; a hero's wave is answered; nobody's work leaves a hand or a thing of his behind; none of it with the moves off.
import { readFileSync } from 'node:fs';
import { game, check, done } from './lib.mjs';

const G = await game({ at: 'town' }), { X, ED, E } = G, H = G.page.window.__edTown, F = G.page.window.__edFeel, K = X.TOWN.kit, N = id => H.npc(id), h = ED.hero, LINES = Object.keys(JSON.parse(readFileSync(new URL('../../src/emberdeep/56-town.lines.json', import.meta.url), 'utf8')).lines), SEVEN = ['harrow', 'seren', 'cobb', 'ilsa', 'pip', 'bram', 'finch'];
const alone = (id, x = 300, y = 470) => { for (const n of ED.L.npcs) if (n.id !== id) { n.busy = q => { q.vx = q.vy = 0; }; n.x = 60; n.y = 60; } const n = N(id); n.busy = null; n.x = x; n.y = y; n.talking = false; n.greetT = 0; n.greeted = -99; n.near = false; return n; }, back = () => { for (const n of ED.L.npcs) { n.busy = null; [n.x, n.y] = n.home; n.k = 0; n.sT = undefined; n.seat = 0; } };
h.bot = null; await G.step(200);

// ---- a word of the hands to every line ----
for (const id of SEVEN) {
  const n = N(id), S = n.S, bad = [], known = w => K.words.includes(w) || !!E.GESTURES[w] || (id === 'seren' && K.pictures.includes(w)), keys = ['intro', ...LINES.filter(l => l.startsWith(`town.${id}.line_`)).map((_, i) => i), ...(S.extra ? ['extra'] : [])]; for (const k of keys) { const w = (S.hands || {})[k]; if (!w || !w.split(' ').every(known)) bad.push([k, w || 'none']); } for (const w of S.says || []) if (!known(w)) bad.push(['says', w]);
  check(!bad.length, `${id}: a word of the hands to each of the ${keys.length} lines, all of them known`, bad);
}

// ---- as long as he speaks, and then he listens ----
for (const id of SEVEN) {
  const n = alone(id); G.put(h, n.x + 14, n.y + 16); await G.step(4); H.talkTo(n); let spoke = 0, typing = 0, hears = 0, waits = 0; await G.step(900, () => { if (!X.talk.open) return false; if (X.talk.i > 0) { X.talk.close(); return false; } if (X.talk.typing) { typing++; if ((n.sign && !n.sign.hears) || n.draws) spoke++; } else { waits++; if (n.sign && n.sign.hears) hears++; } });
  check(typing > 60 && spoke > typing * .85, `${id} speaks with his hands for as long as the words come`, [typing, spoke]); check(id === 'seren' || !waits || hears > waits * .4, 'and listens when they are out', [waits, hears]); X.talk.close(); n.talking = false; await G.step(90); check(!(n.sign && n.sign.hears), 'and is done with it as the talk is', n.sign && n.sign.name);
}

// ---- a greeting of his own ----
{ const seen = {}; for (const id of SEVEN) { const n = alone(id); G.put(h, n.x + 120, n.y); await G.step(4); n.near = false; n.greeted = -99; G.put(h, n.x + 14, n.y + 14); await G.step(6); seen[id] = n.sign ? n.sign.name : n.draws ? 'draws' : null; await G.step(60); } check(new Set(Object.values(seen)).size === 7 && !Object.values(seen).includes(null), 'each of the seven greets him in a way of his own', seen); }

// ---- the wave is answered ----
{ back(); await G.step(30); const n = alone('harrow', 330, 460); G.put(h, 390, 470); await G.step(4); F.feel(h, 'wave'); const at = await G.until(() => n.sign && n.sign.name === 'hoists', 200); check(at > 0 && at < 110, 'a wave from him across the square, and Harrow lifts his hammer', at); await G.step(500); check(!n.busy && !n.sign, 'and is back at his work', [!!n.busy, n.sign && n.sign.name]); }

// ---- what stands there is used, and they are at their work again ----
{ back(); G.put(h, 984, 300); const b = N('bram'), f = N('finch'), S = b.S.steps, sup = S.findIndex(s => s.name === 'sup'), well = S.findIndex(s => s.name === 'well'); b.k = sup; b.sT = undefined; [b.x, b.y] = S[sup - 1].go; await G.step(30); check(b.seat > 5 && !b.items.length && b.left.length === 2, 'Bram sits down to his supper, his halberd and his lantern laid by', [b.seat, b.items.length]);
  let both = 0, bites = 0, drank = 0, lute = false; await G.until(() => { if (b.seat && f.seat) { both++; lute = lute || (!f.items.length && f.left && f.left.length === 1); } if (b.sign && b.sign.name === 'eat') bites++; if (b.sign && f.sign && b.sign.name === 'toast' && f.sign.name === 'toast') drank++; return b.k !== sup; }, 2600); check(both > 600 && bites > 100 && drank > 60, 'Finch sits with him; he eats, and they drink to one another', [both, bites, drank]);
  await G.step(200); check(!b.seat && b.items.length === 2 && !b.left && !b.items.includes(undefined), 'he takes up both and goes on', [b.items.length, b.left]); await G.until(() => !f.busy, 1200); check(!f.busy && !f.seat && lute && f.items.length === 1 && !f.left, 'and Finch, whose lute stood against the table, goes back to his tune with it', [f.busy, f.seat, lute, f.items.length]);
  b.k = sup; b.sT = undefined; [b.x, b.y] = S[sup - 1].go; await G.step(90); const x = b.x, y = b.y; G.put(h, 172, 206); await G.step(120); check(b.seat > 5 && Math.hypot(b.x - x, b.y - y) < 1.5, 'the hero comes by, and he greets him from his stool', [b.seat, b.x - x, b.y - y]); H.talkTo(b); await G.step(60); check(b.seat > 5 && b.talking, 'and talks from it'); X.talk.close(); b.talking = false; await G.step(30); H.talkTo(f); await G.step(120); check(f.talking && f.items.length === 1 && !f.left && !f.seat, 'and Finch, spoken to there, is on his feet with his lute', [f.talking, f.items.length, f.seat]); X.talk.close(); f.talking = false; G.put(h, 984, 300); await G.step(20);
  b.busy = null; b.seat = 0; b.left = null; b.items = b.S.items(); b.k = well; b.sT = undefined; [b.x, b.y] = S[well - 1].go; let mug = 0; await G.until(() => { if (b.sign && b.sign.name === 'drink') mug++; return b.k !== well; }, 1200); check(mug > 60 && b.items.length === 2 && !b.left, 'he drinks at the well', [mug, b.items.length]); }
{ back(); const p = N('pip'), c = ED.L.duchess; G.put(h, 984, 300); p.pip = { st: 'rest', t: 9, sat: 0 }; p.before = null; p.x = 440; p.y = 420; c.x = 430; c.y = 440; let near = 0, n = 0; await G.until(() => { if (p.seat) { n++; if (Math.hypot(c.x - p.x, c.y - p.y) < 22) near++; } return p.pip.st !== 'rest'; }, 2400); await G.step(2); check(n > 200 && near > 60 && !p.seat, 'Pip gets his breath back on the bench, Duchess comes to look, and off they go', [n, near]); }

// ---- the whole round, over and over: nobody is left with a hand up or without his things ----
{ back(); G.put(h, 984, 300); const odd = []; for (let i = 0; i < 40; i++) { await G.step(240); for (const n of ED.L.npcs) { if (![n.x, n.y, n.z].every(Number.isFinite)) odd.push(n.id + ' at ' + n.x + ',' + n.y); if (n.sign && n.sign.A.done) odd.push(n.id + ' ' + n.sign.name); if (n.id === 'bram' && !n.seat && !n.left && n.items.length !== 2) odd.push('bram without his things at step ' + n.k); } } check(!odd.length, 'eighty seconds of the town\'s life, and nothing of it left behind', odd.slice(0, 5)); }

// ---- as it was, with the moves off ----
{ const g = await game({ at: 'town', search: '?moves=off' }), L = g.ED.L; g.h.bot = null; let signs = 0; await g.step(2400, () => { for (const n of L.npcs) if (n.sign || n.seat || n.busy) signs++; }); const n = L.npcs.find(q => q.id === 'bram'); check(!signs && n.S.steps.length === 25 && !n.S.steps.some(s => s.name === 'sup' || s.name === 'well'), 'with the moves off they keep their old rounds, and no hand says anything', [signs, n.S.steps.length]); }
done();
