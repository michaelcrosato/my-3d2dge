// Where new things may stand (src/emberdeep/17-hands.js, 1): a placer's turn as a depth is built (before the scenes dress
// it or after, never on the first step), its own numbers (nothing another placed moves, an elite's and an item's rolls among
// them, and the page's Math.random and the combat's go on as if it had not been), when it is told that the depth begins (again, back through the portal), the Proving Grounds, and
// where nothing new stands: the moves off, ?place=off, a race's round, a scene that does not ask for it by name.
import vm from 'node:vm';
import { game, check, done } from './lib.mjs';

const draw = G => vm.runInContext('Math.random()', G.page.window);   // (the page's own Math)
const say = v => JSON.stringify(v), thing = (kind, x, y) => ({ kind, x, y, r: 5, solid: false, hittable: false, update() {}, draw() {} });
/** the page with these placers in it, in the depth it opens at (o: lib.mjs game's); told: what each was called with */
const page = async (placers, o = {}) => {
  const G = Object.assign(await game(Object.assign({ depth: 1, keep: true }, o)), { told: [] }), { X, ED } = G; X.TUNE.restShare = 0;   // (the packs at rest are laid last of all and round whatever stands there by then, these samples too: rest-places.mjs)
  for (const [id, S] of Object.entries(placers)) X.hands.def('placers', id, Object.assign({}, S, {
    place(L, R) { G.told.push([id, 'place', !!L._scn, L.t || 0]); if (S.place) S.place(L, R, G); }, start(L, back) { G.told.push([id, 'start', back]); if (S.start) S.start(L, back, G); } }));
  return Object.assign(G, { async to(d) { const was = ED.L; X.descend(d); await G.until(() => ED.L !== was, 300); return G; } });
};
const four = kind => (L, R, G) => { for (let k = 0; k < 4; k++) { const [x, y] = L.randomFloor(R, {}); G.X.hands.addThing(L, thing(kind, x, y)); } };
const things = (G, own) => G.L.things.filter(t => own ? t.kind.startsWith(own) : !t.kind.startsWith('tst')).map(t => [t.kind, t.x.toFixed(2), t.y.toFixed(2)]);

// ---------- a placer's turn ----------
const A = { place: four('tstA') }, B = { dressed: true, place: four('tstB') }, noisy = { place(L, R, G) { for (let i = 0; i < 9; i++) draw(G); four('tstN')(L, R, G); } };
const g = await (await page({ bbb: B, aaa: A })).to(2);
check(say(g.told.map(t => t.slice(0, 3))) === say([['aaa', 'place', false], ['bbb', 'place', true], ['aaa', 'start', false], ['bbb', 'start', false]]) && g.told.slice(0, 2).every(t => t[3] === 0), 'each places once as the depth is built, before its first step, one before the scenes dress it and one after; then the depth begins for each', g.told);
check(things(g, 'tstA').length === 4 && things(g, 'tstB').length === 4, 'what they placed is there', things(g, 'tst'));
const plain = await (await page({})).to(2), solo = await (await page({ bbb: B })).to(2), loud = await (await page({ nnn: Object.assign({ dressed: true }, noisy) })).to(2);
check(say(things(g, 'tstB')) === say(things(solo, 'tstB')), 'its numbers are its own: one that places before it moves nothing of it', [things(g, 'tstB'), things(solo, 'tstB')]);
const stands = G => say([G.X.hub.fingerprint(false), things(G), G.L.props.map(p => [p.name, p.x, p.y])]);
check(stands(plain) === stands(solo) && stands(plain) === stands(loud), 'nothing that stood there moves: the foes, the cells, the things and the scenes\' props, of a depth it is placed in after them');
check(plain.X.hub.fingerprint(false) === g.X.hub.fingerprint(false) && say(things(plain)) === say(things(g)), 'nor the foes, the cells and the things of one it is placed in before them');
// (rolls: what the game makes by itself draws on the combat's stream, rnd: an elite's affixes and its name, an item's)
const rolls = G => { G.X.spawnMonster('knight', G.h.x, G.h.y, { instant: true, elite: 1 }); const m = G.ED.foes.pop(), it = G.X.makeItem({ slot: 'helm', ilvl: 4 }); return [m.name, m.affixes, it.name]; }, next = G => { const v = []; for (let i = 0; i < 3; i++) v.push(draw(G)); return say([v, rolls(G)]); };
const made = {}, maker = id => ({ dressed: true, place(L, R, G) { (made[id] || (made[id] = [])).push(rolls(G)); } }), lone = await (await page({ mmm: maker('mmm') })).to(2), pair = await (await page({ ggg: maker('ggg'), mmm: maker('mmm') })).to(2);
check(made.mmm.length === 2 && say(made.mmm[0]) === say(made.mmm[1]) && say(made.ggg[0]) !== say(made.mmm[0]), 'an elite and an item the game makes for it are its own too, whoever made some before it', made);
check(next(plain) === next(loud) && next(lone) === next(pair), 'the page\'s Math.random and the combat\'s rolls go on as if it had drawn nothing');

// ---------- it begins again through the portal ----------
let heard = 0; const ear = { place: four('tstP'), start(L, back, G) { G.X.BUS.on('tst', () => { heard++; }, 'level'); } };
const h = await (await page({ ear })).to(3); h.X.BUS.emit('tst'); const first = heard; for (const m of h.ED.foes) m.x += 9000; const P = h.L.portal = { x: h.h.x + 40, y: h.h.y, t: 0 }, L3 = h.L;
await h.step(100); h.put(h.h, P.x, P.y); await h.until(() => h.ED.mode === 'town', 400); await h.step(60); h.X.BUS.emit('tst'); const town = heard - first;
const home = h.L.portal; h.put(h.h, home.x, home.y); await h.until(() => h.ED.mode === 'level', 400); h.X.BUS.emit('tst');
check(first === 1 && town === 0 && heard === 2 && h.L === L3 && say(h.told.map(t => t.slice(1, 3))) === say([['place', false], ['start', false], ['start', true]]), 'back through the town portal the depth begins again for it (start, back true), its listeners with it, and it places nothing twice', [first, town, heard, h.told]);

// ---------- where, and where not ----------
const both = { prv: { proving: true, place: four('tstV') }, not: { place: four('tstW') } }, V = await page(both); V.X.game.go('proving'); await V.until(() => V.ED.mode === 'proving', 300);
check(things(V, 'tstV').length === 4 && !things(V, 'tstW').length && say(V.told.map(t => t.slice(0, 2))) === say([['prv', 'place'], ['prv', 'start']]), 'the Proving Grounds have what says it is for them too, and nothing else', V.told);
const may = async (o, wait) => { const G = await game(Object.assign({ depth: 1, keep: true }, o)); if (wait) await G.until(() => wait(G), 1200); return G; };
const open = await may({}), off = await may({ search: '?moves=off' }), no = await may({ search: '?place=off' }), race = await may({ search: '?hubtest=round&seed=7' }, G => G.ED.round && G.ED.mode === 'level'), world = await may({ search: '?hubtest=round,world&seed=7&hubplayers=2' }, G => G.ED.net && G.ED.mode === 'level');
check(open.X.hands.mayPlace('x') === true && off.X.hands.mayPlace('x') === false && no.X.hands.mayPlace('x') === false, 'a depth has them; with the moves off, or ?place=off, none', [open.X.hands.mayPlace('x'), off.X.hands.mayPlace('x'), no.X.hands.mayPlace('x')]);
check(!!race.ED.round && !race.ED.net && race.X.hands.mayPlace('x') === false && world.ED.net === 'host' && world.X.hands.mayPlace('x') === true, 'a race\'s round has none; a shared world all', [race.X.hands.mayPlace('x'), world.X.hands.mayPlace('x')]);
const clip = await may({ at: 'scene/sundered-bridges' }, G => G.ED.staged), asks = v => { clip.ED.staged.S.hands = v; const r = [clip.X.hands.mayPlace('chests'), clip.X.hands.mayPlace('x')]; delete clip.ED.staged.S.hands; return r; };
check(say([asks(undefined), asks(['chests']), asks(true)]) === say([[false, false], [true, false], [true, true]]), 'a scene has what its spec asks for by name (hands: [names], or true), and nothing else', [asks(undefined), asks(['chests']), asks(true)]);
clip.X.hands.def('placers', 'pretty', { anywhere: true }); race.X.hands.def('placers', 'pretty', { anywhere: true }); off.X.hands.def('placers', 'pretty', { anywhere: true });
check(clip.X.hands.mayPlace('pretty') && race.X.hands.mayPlace('pretty') && !off.X.hands.mayPlace('pretty'), 'one that only breaks prettily (anywhere) stands in clips and races too, never with the moves off');
done();
