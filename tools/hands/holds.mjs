// Holding (src/emberdeep/17-hands.js, 3): a held use goes on while the button is down and is over when it is let go, at a
// blow (a tough one at none but what fells him), a roll, a strike, a fall, out of reach, when it is not his any more and as
// the place is left; it begins on a fresh press alone, and a blow does not take the press; what is kept stays on it or runs
// back; the prompt stands all the while (a touch button would go from under the finger); one press that is a tap or a hold;
// both hands on it, the blade is away, and back however it ends; and what any action took is given back when a place is left.
import { game, tap, check, near, done } from './lib.mjs';

const G = await game({ depth: 1, heroes: 2 }), { X, ED } = G, [h, q] = G.hs, H = X.hands, says = u => X.party.promptOf(u) || '', I = h.bot.input;
const [x, y] = G.open(5), S = 1 / 120, seen = []; G.hear('use', e => seen.push(e.what)); G.put(q, x, y + 100);
const said = () => seen.splice(0).join(' '), let_ = async (k = 2) => { I._d.interact = false; I._p = {}; await G.step(k); };
let log = []; const wheel = (o = {}, w = {}) => { G.L.HND && (G.L.HND.uses.length = 0); const t = H.addThing(G.L, { kind: 'tst', x: x + 14, y, r: 5, solid: false, hittable: false, update() {}, draw() {} }); log = []; const hold = Object.assign({ secs: 1, tick: (a, u, k) => { log.k = k; }, done: () => log.push('done'), stop: () => log.push('stop') }, o); return H.addUse(G.L, Object.assign({ thing: t, text: 'Turn it', verb: 'Turn', hold }, w)); };
const back = async (k = 2) => { await let_(); X.reviveHero(h); G.put(h, x, y, 0); h.inv = 0; h.dodges = 2; await G.step(k); seen.length = 0; }, down = () => { I._d.interact = true; I._p.interact = true; };
const blow = (o = {}) => { h.inv = 0; X.dealDamage(h, Object.assign({ src: { x: h.x + 10, y: h.y, team: 'foe' }, amount: 1, var: 0, crit: false, el: 'phys', kb: 0 }, o)); };

// ---------- begun, let go, done ----------
let u = wheel(); await back(); down(); let bare = 0; await G.step(60, () => { if (!X.UI.promptVerb) bare++; }); const half = [h.act && h.act.atUse === u, +u.k.toFixed(2), u.who === h, h.rigState.pose]; await let_(); const off = [!h.act, u.k, u.at, log.join(), said()];
check(half[0] && near(half[1], .5, .03) && half[2] && half[3] === 'kneel' && !bare, 'he is at it while the button is down, kneeling, and how far he has come stands on it; the prompt with its word stands all the while', [half, bare]);
check(off[0] && off[1] === 0 && off[2] === 0 && off[3] === 'stop' && off[4] === 'begin hold stop', 'let go it is over, and what he had is lost', off);
await back(); down(); const took = await G.until(() => log.includes('done'), 200); await G.step(100);
check(near(took * S, 1, .03) && log.filter(v => v === 'done').length === 1 && !h.act, 'held whole it is done, once; the key still down begins nothing anew', [took * S, log]); await let_(); down(); await G.step(10); check(!!(h.act && h.act.atUse === u), 'a new press does');
await back(); u.dead = true; await G.step(1); I._d.interact = true; await G.step(5); u = wheel(); await G.step(30); check(!h.act && /Turn/.test(says(h)), 'a key that was down before its prompt came begins nothing', [h.act && h.act.name, says(h)]);
await back(); await tap(G, h); await G.step(30); check(!h.act && /^Hold \(/.test(says(h)), 'tapped only, the prompt says that it is held', says(h)); await G.step(420); check(!/^Hold/.test(says(h)), 'for a while', says(h));

// ---------- what ends it ----------
const during = async (what, o = {}, w) => { u = wheel(o, w); await back(); down(); await G.step(30); const on = !!(h.act && h.act.atUse === u); await what(); return on; };
let on = await during(async () => { blow(); }); const broke = !h.act; await G.step(20); check(on && broke && log[0] === 'stop' && h.act && h.act.atUse === u && u.k < .3, 'any blow ends it; the press is still his, so with the key down it starts over', [on, broke, log, u.k]);
const hard = async () => { const v = []; for (const share of [0, .2, .4]) { h.hp = h.maxHp; blow({ amount: 1 + h.maxHp * share }); await G.step(2); v.push(!!(h.act && h.act.atUse === u)); } return v; };
let borne = null; on = await during(async () => { borne = await hard(); }, { tough: true }); check(on && borne.every(Boolean) && !log.length, 'not where it is tough: neither a scratch nor two fifths of his life', [borne, log]); blow({ kb: 260 }); check(h.act && h.act.felled && log[0] === 'stop', 'but what knocks him off his feet does', h.act && h.act.name);
on = await during(async () => { I._p.dodge = true; I.worldMove = [-1, 0]; await G.step(2); I._p.dodge = false; I.worldMove = [0, 0]; }); check(on && h.dodgeT > 0 && log[0] === 'stop' && !(h.act && h.act.atUse), 'a roll'); await G.step(60);
on = await during(async () => { I._p.s0 = true; await G.step(2); I._p.s0 = false; }); check(on && h.act && h.act.skill === h.slots[0] && log[0] === 'stop', 'a strike', h.act && h.act.name);
on = await during(async () => { X.party.kill(0); await G.step(2); }); check(on && h.dead && !h.act && log[0] === 'stop' && u.k === 0, 'a fall');
on = await during(async () => { h.x += 40; await G.step(2); }); check(on && !h.act && log[0] === 'stop', 'out of its reach');
on = await during(async () => { u.thing.dead = true; await G.step(2); }); check(on && !h.act && log[0] === 'stop', 'the thing\'s end');
let ok = true; on = await during(async () => { ok = false; await G.step(2); }, { can: () => ok }); check(on && !h.act && log[0] === 'stop', 'what the hold says itself (can)');
ok = true; on = await during(async () => { ok = false; await G.step(120); }, {}, { can: () => ok }); check(on && !h.act && log.join() === 'stop' && !says(h), 'and the use: one that is not his any more (another way it was opened) is not done by him too', log);

{ const lone = { thing: wheel().thing, text: 'Pull it', verb: 'Pull', n: -1, k: 0, at: 0, who: null, dead: false }; G.L.HND.uses.length = 0; await back(); I._d.interact = true; H.holdUse(h, lone, { secs: 5 }); const his = lone.who === h; await G.step(20); const at = [lone.who === h, lone.k > 0]; await let_(); await G.step(2); check(his && at.every(Boolean) && lone.who === null && lone.k === 0 && !h.act, 'one that keeps to itself (outside the level\'s list) is his while he is at it, from the first moment, and nobody\'s after', [his, at, !!lone.who, lone.k]); }

// ---------- kept ----------
u = wheel({ keep: true, secs: 2 }); await back(); down(); await G.step(60); await let_(); const kept = u.at; G.put(q, x + 28, y); G.put(h, x, y - 60); await G.step(120); const stays = u.at; q.bot.input._d.interact = true; q.bot.input._p.interact = true; await G.step(60); check(near(kept, .25, .02) && stays === kept && near(u.at, .5, .03), 'what is kept stays on it, and another goes on from there', [kept, stays, u.at]); q.bot.input._d.interact = false; await G.step(2); G.put(q, x, y + 100);
u = wheel({ keep: true, secs: 1, back: .5 }); await back(); down(); await G.step(60); await let_(1); const top = u.at; await G.step(60); const sunk = u.at; await G.step(200); check(near(top, .5, .03) && near(sunk, .25, .03) && u.at === 0, 'or runs back while nobody holds it', [top, sunk, u.at]);
await back(); down(); await G.step(140); await let_(); await G.step(120); check(u.at === 1 && log.filter(v => v === 'done').length === 1, 'done, it stays', u.at);
u = wheel({ again: true, secs: .25 }); await back(); down(); await G.step(100); check(log.filter(v => v === 'done').length === 3 && h.act, 'one that goes on is done each time round', log); await let_();
let heard = 0; const A = X.game.audio, sfx0 = A.sfx; A.sfx = function (n, ...a) { if (n === 'tstTurn') heard++; return sfx0.call(this, n, ...a); }; u = wheel({ sound: ['tstTurn', .2], secs: 1 }); await back(); down(); await G.step(96); A.sfx = sfx0; await let_(); check(heard === 4 || heard === 5, 'its sound goes with it', heard);

// ---------- a tap or a hold ----------
let n = 0; u = wheel({ secs: .5 }, { press() { n++; } }); await back(); await tap(G, h); const first = [h.act && h.act.name, h.rigState && h.rigState.pose]; await G.step(40); const tapped = [n, log.join(), !h.act];
await back(); down(); await G.step(1); const same = [h.act && h.act.name]; bare = 0; await G.step(90, () => { if (!X.UI.promptVerb && h.act) bare++; }); check(first[0] === same[0] && tapped[0] === 1 && !tapped[1] && tapped[2] && n === 1 && log.join() === 'done' && !bare, 'both begin alike: let go by the end of the beat the tap goes on, still down the hold; the prompt stands through both', [first, same, tapped, n, log, bare]);
u = wheel({ secs: .5, tough: true }, { press() { n += 10; } }); n = 0; await back(); down(); await G.step(6); const inBeat = !!h.act && !h.act.atUse; h.hp = h.maxHp; blow({ amount: h.maxHp * .4 }); await G.step(90); check(inBeat && n === 0 && log.join() === 'done', 'a tough one\'s beat is as tough', [inBeat, n, log]);
let left = 0; await back(); X.hands.tapOrHold(h, { tap: () => { left += 1; }, hold: () => { left += 10; }, stop: () => { left += 100; } }); await G.step(5); blow(); await G.step(40); check(left === 100, 'a blow in the beat and neither goes on', left);

// ---------- the blade ----------
const W = () => h.rig.o.weapon, blade = W(); u = wheel({ bare: true, secs: 1 }); await back(); down(); await G.step(20); const away = W(); await let_(); const again = W(); down(); await G.step(20); blow(); const hit = W(); await let_(); check(!!blade && !away && again === blade && hit === blade, 'both hands on it (bare), his blade is away, and back when it is over or broken off', [blade, away, again, hit]);
await back(); down(); await G.step(20); const gone = W(); const was = ED.L; X.descend(2); await G.until(() => ED.L !== was, 300); check(!gone && W() === blade && !(h.act && h.act.atUse) && log.includes('stop'), 'and in the next depth, left with the key down', [gone, W(), h.act && h.act.name]); I._d.interact = false;
let ended = 0; h.act = null; X.hands.def('shows', 'tst', {}); h.act = { name: 'tstAny', t: 0, moveK: 0, rig: {}, update: () => true, end() { ended++; } }; const L2 = ED.L; X.descend(3); await G.until(() => ED.L !== L2, 300); check(ended === 1, 'every action hears of its end as a depth is left', ended);
G.hand(h); h.act = { name: 'tstAny', t: 0, moveK: 0, rig: {}, update: () => true, end() { ended++; } }; X.game.go('proving'); await G.until(() => ED.mode === 'proving', 300); h.act = { name: 'tstAny', t: 0, moveK: 0, rig: {}, update: () => true, end() { ended++; } }; X.game.go('town', {}); await G.until(() => ED.mode === 'town', 300); h.act = { name: 'tstAny', t: 0, moveK: 0, rig: {}, update: () => true, end() { ended++; } }; X.game.go('level', { depth: 1 }); await G.until(() => ED.mode === 'level', 300); check(ended === 4, 'the Proving Grounds and the town left too', ended);
done();
