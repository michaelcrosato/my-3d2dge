// Saves v1, on the real page. Copy only the keys it asks the host to carry, before any game script runs.
// Each visit gets a new window and a new storage. No network or player account is needed.
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { open } from './page.mjs';

const file = resolve('examples/emberdeep.html');
const main = 'my3d2dge:ed:save', book = main + '-book', tome = main + ':codex';
for (const path of [file, 'index.html']) {
  const html = readFileSync(path, 'utf8'), head = html.slice(0, html.indexOf('</head>'));
  assert.deepEqual([...head.matchAll(/<meta name="hub:saves" content="([^"]+)"/g)].map(m => m[1]), [main + '*'], path);
  assert.ok(head.indexOf('hub:saves') < head.indexOf('<style'), 'declare the slots before the first style');
}
const progress = store => Object.fromEntries([...store].filter(([key]) => key.startsWith(main)));
const copy = o => JSON.parse(JSON.stringify(o));
let passed = 0;
const good = text => { passed++; console.log('ok   ' + text); };
async function boot(data = {}, { blocked = false, hash = '', search = '' } = {}) {
  const writes = [];
  const page = open(file, { hash, search, before(w) {
    const S = w.localStorage, put = S.setItem.bind(S), del = S.removeItem.bind(S);
    for (const [k, v] of Object.entries(data)) put(k, v);
    S.setItem = (k, v) => {
      if (blocked) throw new Error('quota');
      if (k.startsWith(main)) writes.push([k, v]); put(k, v);
    };
    S.removeItem = k => { if (k.startsWith(main)) writes.push([k, null]); del(k); };
  } });
  const w = page.window, X = w.__ed;
  const clean = () => { assert.deepEqual(page.errors, []); assert.deepEqual(Array.from(X.game.errors || []), []); };
  assert.ok(X, page.errors.join('\n'));
  for (let i = 0; i < 240 && !X.ED.mode; i++) { page.tick(); await null; }
  assert.ok(X.ED.mode); clean();
  const step = (n = 1) => { for (let i = 0; i < n; i++) { page.clock(1000 / 120); X.game.advance(1 / 120); } clean(); };
  const hide = () => { w.document.hidden = true; w.document.dispatchEvent({ type: 'visibilitychange' }); clean(); };
  const leave = () => { w.dispatchEvent({ type: 'pagehide' }); clean(); };
  const press = a => { X.game.input.tap(a); step(3); };
  return { page, X, w, ED: X.ED, rows: () => progress(page.store), get: (k = main) => JSON.parse(page.store.get(k)), writes, hide, leave, step, press, clean };
}

// The first character's original slot predates multiple characters and the tabbed stash.
const legacy = { v: 1, level: 8, maxDepth: 5, gold: 407, kills: 33, stash: [], best: { 4: 19.4 }, deeds: { b: [5], wall: [2, 0, 0, 0], arm: 1, delvers: 4 } };
const first = { [main]: JSON.stringify(legacy), 'my3d2dge:ed:opt': '{"zoom":2.5,"sfx":0}', 'my3d2dge:ed:diff': '{"heroDmg":1.25}' };
{
  const a = await boot(first);
  assert.equal(a.ED.titleHero.level, 8);
  a.leave(); a.hide(); a.hide(); a.leave();
  assert.deepEqual(a.writes, []); assert.equal(a.rows()[main], first[main]);
  a.X.UI.open('characters'); a.step(12); a.hide(); a.leave();
  assert.deepEqual(a.writes, []); good('the title and character previews leave an older save untouched');
}
{
  const a = await boot(first);
  a.press('confirm'); a.step(80);
  assert.equal(a.ED.mode, 'town'); assert.equal(a.ED.hero.gold, 407);
  const h = a.ED.hero;
  h.gold = 128; a.X.UI.open('inventory'); a.hide();
  assert.equal(a.get().gold, 128);
  const n = a.writes.length; a.hide(); a.leave(); a.leave();
  assert.equal(a.writes.length, n, 'no writes when nothing changed');
  assert.ok(a.writes.every(([k, v]) => v && JSON.parse(v).v), 'whole, versioned writes');
  good('Continue loads the old hero and a hidden inventory saves once in either event order');
  const item = a.X.makeItem({ rarity: 1, ilvl: 6, base: 'longsword' });
  h.bag.push(item); a.X.BUS.emit('pickup', { h, item });
  assert.equal(a.get().bag[0].uid, item.uid);
  h.gold -= 8; a.X.BUS.emit('served', { h, it: item, svc: 'vendor' });
  assert.equal(a.get().gold, 120);
  h.gold = 171; a.leave(); assert.equal(a.get().gold, 171);
  assert.equal(a.get(book).diff.heroDmg, 1.25);
  const b = await boot(a.rows()); assert.equal(b.ED.titleHero.gold, 171); assert.equal(b.ED.titleHero.bag[0].uid, item.uid);
  assert.equal(b.X.DIFF.heroDmg, 1.25); assert.equal(b.X.OPT.zoom, 1.25); assert.equal(b.X.OPT.sfx, 1);
  assert.deepEqual(b.writes, []); good('a find and a purchase commit immediately, only game choices travel to another device');
}
{
  const a = await boot(first);
  a.X.UI.open('characters'); a.step(12); a.press('menuDown'); a.press('confirm');
  assert.equal(a.rows()[main], first[main]); assert.equal(a.ED.mode, 'title');
  a.press('confirm'); a.step(80);
  assert.equal(a.ED.hero.level, 1); assert.equal(a.ED.hero.gold, 0); assert.equal(a.ED.hero.best[4], 19.4);
  assert.equal(a.get(book).records['ed:save'].best[4], 19.4);
  assert.equal(a.get(book).records['ed:save'].depth, 5); assert.equal(a.get(book).records['ed:save'].kills, 33);
  assert.equal(a.ED.hero.deeds.delvers, 4); assert.equal(a.ED.hero.deeds.wall[0], 2);
  assert.ok(a.writes.every(([, value]) => value !== null));
  good('starting over takes a second press, keeps records and never deletes the old slot before writing');
}
for (const broken of ['x', 'null', '{"v":500,"level":10}', '{"v":1,"level":4,"bag":"oops"}', '{"v":1,"level":4,"gear":{"weapon":{"base":"longsword","slot":"weapon"}}}', '{"v":2,"level":2,"items":{}}']) {
  const a = await boot({ [main]: broken, [book]: 'x' });
  a.hide(); a.leave(); assert.deepEqual(a.writes, []);
  a.press('confirm'); a.step(12); assert.ok(a.X.UI.isOpen('characters'));
  a.press('confirm'); assert.equal(a.rows()[main], broken); assert.equal(a.rows()[book], 'x');
  a.press('confirm'); a.step(80); assert.equal(a.get().level, 1); assert.equal(a.get(book).v, 1);
  a.clean();
}
good('unreadable and newer saves stay intact until an explicit replacement');
{
  const a = await boot(first);
  a.X.startGame(false); a.step(100);
  const other = { ...a.get(), level: 15, gold: 3918 }; delete other.character;
  a.w.localStorage.setItem(main, JSON.stringify(other));
  const before = a.rows();
  a.hide(); a.leave(); assert.deepEqual(a.rows(), before);
  a.ED.hero.gold = 500; assert.equal(a.X.saveGame(), false);
  a.leave(); assert.deepEqual(a.rows(), before, 'a second save attempt cannot claim a changed slot');
  const b = await boot(a.rows()); assert.equal(b.ED.titleHero.gold, 3918); assert.equal(b.ED.titleHero.level, 15);
  good('another writer changed this slot, so closing a stale page leaves it intact');
}
{
  const a = await boot(first, { blocked: true });
  a.X.startGame(true); a.step(110); a.ED.hero.gold = 5; a.hide(); a.leave();
  assert.equal(a.ED.mode, 'level'); assert.equal(a.X.saveGame(), false); assert.equal(a.rows()[main], first[main]); a.clean();
  a.w.document.hidden = false; a.X.UI.closeAll(); a.X.UI.open('pause'); a.step(5); a.press('menuUp'); a.press('confirm');
  assert.ok(a.X.UI.isOpen('pause'), 'a failed Save and quit leaves the player in control');
  assert.ok(a.X.UI.stack.at(-1).unsaved > a.X.game.real);
  a.press('confirm'); a.step(85); assert.equal(a.ED.mode, 'title');
  assert.equal(a.rows()[main], first[main]); good('a full device keeps the earlier slot and asks before quitting unsaved');
}
{
  const a = await boot({}, { hash: '#town' }), X = a.X, s = a.w.localStorage;
  const read = s.getItem, write = s.setItem, key = X.characterSaveKey('codex', 1);
  const q = X.newHero('codex'); q.gold = 99;
  s.getItem = s.setItem = () => { throw new Error('storage refused'); };
  assert.equal(X.party.saveHero(q, key), false);
  q.gold = 0;
  const returned = X.loadHeroOrNew('codex', 1);
  assert.equal(returned.gold, 99, 'a guest can leave and return while even reads are blocked');
  assert.equal(X.party.saveHero(returned, key), false, 'a temporary copy is never reported as saved');
  assert.equal(a.rows()[tome + ':p2'], undefined);
  s.getItem = read; s.setItem = write;
  assert.equal(X.party.saveHero(returned, key), true);
  assert.equal(a.get(tome + ':p2').gold, 99);
  const b = await boot(a.rows());
  assert.equal(b.X.loadHeroOrNew('codex', 1).gold, 99);
  a.clean(); b.clean(); good('a refused guest save lasts for this game and retries when storage returns');
}
{
  const a = await boot(first);
  a.X.startGame(false); a.step(72); a.ED.hero.gold = 200;
  a.X.party.kill(0); a.step(2); a.leave();
  assert.equal(a.get().gold, 180); const b = await boot(a.rows());
  b.X.startGame(false); b.step(72); assert.equal(b.ED.hero.gold, 180); assert.equal(b.ED.hero.dead, false);
  good('a defeat keeps the same single gold loss on a reload, with a live hero');
}
{
  const a = await boot({}, { hash: '#town' }), X = a.X, h = a.ED.hero;
  const q = X.newHero('codex'); q.saveKey = X.characterSaveKey(q.character, 1); q.gold = 276;
  a.ED.heroes.push(q); const bot = X.newHero('dan'); a.ED.heroes.push(bot); a.leave();
  assert.equal(a.get(tome + ':p2').gold, 276);
  assert.equal(a.rows()[tome], undefined); assert.equal(a.rows()[main + ':dan'], undefined);
  for (const state of [{ demo: true }, { staged: {} }, { round: {} }, { net: 'client' }, { mode: 'gallery' }, { mode: 'playground' }]) {
    const before = a.rows(), undo = Object.fromEntries(Object.keys(state).map(k => [k, a.ED[k]]));
    h.gold++; q.gold++; Object.assign(a.ED, state); a.hide(); a.leave(); X.saveGame();
    assert.deepEqual(a.rows(), before); Object.assign(a.ED, undo);
  }
  X.party.PTY.vs = {}; h.gold++; const before = a.rows(); a.hide(); a.leave(); assert.deepEqual(a.rows(), before);
  // Testing a trial hero's skills against monsters disables rivalry while keeping the versus seats.
  X.party.PTY.mode = 'versus'; X.party.PTY.vs = null; h.gold++; q.gold++;
  a.step(3); a.hide(); a.leave(); assert.equal(X.party.saveHero(q, q.saveKey), false);
  assert.deepEqual(a.rows(), before, 'temporary friendly fire rules never make trial heroes persistent');
  good('local guests keep separate slots, bots and borrowed, staged or competitive heroes never write progress');
}
{
  const a = await boot({}, { hash: '#town' }), { X } = a;
  const heroes = Object.keys(X.CHARACTERS), bags = new Map(), previous = {};
  for (const hero of heroes) for (let seat = 0; seat < 4; seat++) {
    const h = X.newHero(hero), key = X.characterSaveKey(hero, seat);
    const piece = () => X.makeItem({ rarity: 3, ilvl: 90 });
    h.bag = Array.from({ length: 40 }, piece);
    h.stash = { tabs: Array.from({ length: 4 }, () => Array.from({ length: 40 }, piece)), mats: { dust: 25 }, ess: {} };
    bags.set(key, copy([h.bag, h.stash]));
    previous['my3d2dge:' + key] = JSON.stringify({ v: 1, ...Object.fromEntries(X.SAVE_KEYS.map(k => [k, h[k]])) });
    X.party.saveHero(h, key);
  }
  const saved = a.rows(), weight = Object.entries(saved).reduce((sum, [k, v]) => sum + Buffer.byteLength(k) + Buffer.byteLength(v), 0);
  assert.ok(weight < 1000000 && Object.keys(saved).length === heroes.length * 4 + 1);
  const b = await boot(saved);
  for (const id of heroes) for (let seat = 0; seat < 4; seat++) {
    const h = b.X.loadHeroOrNew(id, seat);
    assert.deepEqual(copy([h.bag, h.stash]), bags.get(b.X.characterSaveKey(id, seat)));
  }
  b.clean(); good('all ' + bags.size + ' slots with 40 bag and 160 stash items each travel losslessly in ' + weight + ' bytes');
  assert.ok(Object.values(previous).join('').length > 1000000);
  previous[tome + ':p4'] = '{"v":99,"level":1}';
  // Some earlier builds left new hero fields to their defaults. Packing must never turn a
  // readable old slot into a v2 slot missing required fields, even when a sibling starts play.
  const early = tome + ':p3', partial = JSON.parse(previous[early]); delete partial.slots; previous[early] = JSON.stringify(partial);
  const upgrade = await boot(previous); upgrade.leave(); assert.deepEqual(upgrade.rows(), previous);
  upgrade.press('confirm'); upgrade.step(80);
  const migrated = upgrade.rows();
  assert.equal(migrated[tome + ':p4'], previous[tome + ':p4']);
  assert.equal(JSON.parse(migrated[early]).v, 2);
  assert.deepEqual(JSON.parse(migrated[early]).slots, copy(X.newHero('codex').slots));
  assert.ok(Object.values(migrated).join('').length < 1000000);
  const result = await boot(migrated), friend = result.X.loadHeroOrNew('dan', 3);
  assert.deepEqual(copy([friend.bag, friend.stash]), bags.get('ed:save:dan:p4'));
  const older = result.X.loadHeroOrNew('codex', 2);
  assert.deepEqual(copy([older.bag.length, older.stash?.tabs.length]), [40, 4]);
  assert.deepEqual(copy([older.bag, older.stash]), bags.get('ed:save:codex:p3'));
  good('an oversized v1 household fits on first play, with newer slots untouched');
}
console.log('ed-saves: all ' + passed + ' groups passed');
