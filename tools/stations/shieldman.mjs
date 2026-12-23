// The ring's shieldman and the three things of the long rack that go on the left arm (src/emberdeep/93-playground.js, THE LEFT ARM'S ARMS): a second blade, a shield, a torch; what each does is the
// engine's (section 30: tools/moves/off-hand.mjs and mover-off-hand.mjs hold its pictures and its rules). What this holds, a line a case, each on a page of its own:
//   1. the two addresses, for the three heroes
//   2. taken off the rack a thing is on his left arm with his sword in his right, whatever he does, and gone from there with the next thing he readies; each has a guard and a chain of cuts of its own
//   3. a cut glances off the shieldman's shield and is thrown back, and cuts enough in a row wear his guard down
//   4. a blow from behind his own guard opens him at once, with each of the three; open, three cuts floor him, from where the hero stood and struck, too; he gets up and fights on
//   5. whoever stands at his sign to read it he only watches, his shield up; who steps up to him, raises a guard or cuts has a fight. A parry opens him, and so does a cut as he winds up; guarded, his blow is stopped, and a guard that is only held is worn down in the end, a shield's last
//   6. sprinting behind the shield he bowls over whom he meets: the shieldman, the street's partner; and a wall stops him
//   7. the street's partner reels off a blow from behind the guard, as off a parry
//   8. the fire sets a straw man alight: he burns, stands a bare post, and is there again; the sword sets nothing alight
//   9. Codex and Dan are offered nothing off the rack, and open him by a parry; and in the west half, at the straw men, he leaves the hero alone
// Usage: node tools/build.mjs, then node tools/stations/shieldman.mjs   (or node tools/stations-test.mjs shieldman). Pictures: check-output/stations/shieldman-*.png
import { station, check, every, done, secs, HEROES } from './lib.mjs';

const S = station('shieldman'), R = station('arms'), G = station('guard'), W = station('straw'), ARMS = ['shield', 'blades', 'torch'];
console.log('1. the addresses'); await S.stands(); await R.stands();

console.log('2. on his left arm');
const T = await R.visits(ARMS.map(id => [{}, (F, id) => {
  const P = F.PG, t = P.racks.arms.things.find(t => t.id === id), D = P.make.THINGS[id]; F.put(t.x + 2, t.y + 15, -Math.PI / 2).tick(10).press('interact'); const got = F.until(() => P.inYard.ready === id, 3); F.until(() => !F.act, 2); F.tick(20);
  const word = () => (F.h.rigState(), F.rig.tip && F.rig.tip('L')), out = { id, got, on: !!word(), sword: !F.h.sheathed && F.rig.o.weapon === 'swordbow' }; F.go(1, .4).tick(40); out.run = !!word(); F.go().tick(20);
  F.hold('pull').tick(20); out.guard = F.h.guarding; F.hold('pull', false).tick(12); const steps = new Set(), off = F.watch(() => { const b = P.inYard.blade, B = F.h.blow; if (b.busy) steps.add(b.current.spec.name); else if (B && B.busy) steps.add(B.spec.name); }); for (let i = 0; i < 3; i++) F.press('attack').tick(24); off(); out.cuts = [...steps].join(); F.tick(40); F.press('slot1').tick(20); out.gone = !word(); out.back = P.inYard.ready; return out;
}, id]));
every(T, t => t && t.got > 0 && t.got < 1 && t.on && t.run && t.sword && t.guard, 'taken, it is on his left arm at a stand and at a run, his sword is in his right hand, and he guards with it');
check(T[1] && T[1].cuts === 'slash,offslash,scissor' && T[2] && T[2].cuts === 'slash,torchthrust,torchsweep' && T[0] && T[0].cuts.split(',').length === 3 && !/off|scissor|torch|bash/.test(T[0].cuts), 'two blades and a torch have cuts of their own, a shield leaves him the sword\'s three (the yard\'s, or on the ring\'s ground the engine\'s)', T.map(t => t && t.cuts));
every(T, t => t && t.gone && t.back === 'sword', 'and with the sword readied his left hand is empty again');

/** in the page: him before the shieldman, who has just stepped up; helpers: s(), the state of the fight; near(), a step nearer */
const FIGHT = `const s = () => F.PG.ground('ring').shieldman, near = far => { const g = s(), dx = g.x - F.h.x, dy = g.y - F.h.y; if (Math.hypot(dx, dy) > far) F.go(dx, dy); else { F.go(); return true; } return false; }, floor = secs => { let c = 0; return F.until(() => { const g = s(); if (g.floored) return true; if (g.open && !g.down && near(23) && --c <= 0) { F.press('attack'); c = 22; } return false; }, secs); }; F.spot('shieldman'); if (id && id !== 'sword') F.PG.ready(id); F.tick(6); F.until(() => near(24), 2); F.go();`;
const fight = (o, body, ...ids) => S.visits(ids.map(id => [o, (F, [id, pre, body]) => (0, eval)('(function (F, id) { ' + pre + body + ' })')(F, id), [id, FIGHT, body]]));

console.log('3. cuts on his shield');
const C = (await fight({}, `const out = { glanced: 0 }; let was = 0, back = 0; const off = F.watch(() => { const b = F.PG.inYard.blade, B = F.h.blow; if (b.recoiling > 0 || (B && B.recoiling > 0)) back++; }); let c = 0, n = 0; out.worn = F.until(() => { const g = s(); if (g.blocked > was) { was = g.blocked; out.glanced++; } if (g.open) return true; if (!g.phase && near(24) && --c <= 0) { F.press('attack'); c = 20; n++; } return false; }, 14); off(); return Object.assign(out, { back, n }, s());`, 'sword'))[0];
check(C && C.glanced >= 2 && C.back > 10, 'a cut glances off his shield, and the blade is thrown back', C); check(C && C.worn > 1 && C.opened >= 1, `cuts one on another open him in the end (${secs(C && C.worn)})`, C);

console.log('4. from behind his own guard');
const B = await fight({}, `F.hold('pull').tick(16).press('attack'); const open = F.until(() => s().open, 1.2); F.tick(4).hold('pull', false); const g0 = s(), down = floor(6), up = F.until(() => !s().down, 6), again = F.until(() => s().phase === 'wind', 5); return { id, open, opened: g0.opened, blind: g0.blind, down, landed: s().landed, up, again };`, ...ARMS);
every(B, b => b && b.open > 0 && b.open < .5 && b.opened === 1, `the attack button opens him at once: ${B.map(b => b && b.id + ' ' + secs(b.open)).join(', ')}`); check(B[2] && B[2].blind && !(B[0] && B[0].blind), 'the torch by the fire in his eyes', B.map(b => b && b.blind));
every(B, b => b && b.down > 0 && b.landed === 3, 'open, three cuts floor him'); every(B, b => b && b.up > 0 && b.again > 0, 'and he gets up, and fights on');
const STOOD = await Promise.all(ARMS.flatMap(id => [18, 22, 26].map(gap => S.visit({}, (F, [id, gap]) => { const s = () => F.PG.ground('ring').shieldman; F.PG.ready(id); F.tick(20); F.spot('shieldman').tick(2); F.put(s().x - gap, s().y, 0).tick(4); F.hold('pull').tick(12).press('attack'); const open = F.until(() => s().open, 1), x = F.h.x; F.hold('pull', false).tick(14); for (let i = 0; i < 5 && !s().floored; i++) F.press('attack').tick(17); return { id, gap, open, landed: s().landed, floored: s().floored }; }, [id, gap]))));
every(STOOD, b => b && b.open >= 0 && b.landed === 3 && b.floored === 1, 'and with the stick left alone: he is thrown back no further than three cuts reach');
const none = (await fight({}, `F.hold('pull').tick(16).press('attack').tick(40); return { opened: s().opened, busy: F.PG.inYard.blade.busy };`, 'sword'))[0]; check(none && !none.opened, 'with the sword alone there is no such blow', none);
const LEFT = (await Promise.all(['away', 'sword', 'shield'].map(to => S.visit({}, (F, to) => { const s = () => F.PG.ground('ring').shieldman; F.PG.ready('torch'); F.tick(20); F.spot('shieldman').tick(2); F.put(s().x - 22, s().y, 0).tick(4); F.hold('pull').tick(12).press('attack').tick(2); const begun = !!(F.h.blow && F.h.blow.att || F.PG.inYard.blade); if (to) F.PG.ready(to); F.tick(40); return { to, begun, opened: s().opened, blind: s().blind }; }, to))));
every(LEFT, b => b && !b.opened && !b.blind, 'a thrust of the torch does not land once the torch is put away, or changed for something else as his arm goes back');

console.log('5. his blows');
const READ = await S.visits(HEROES.map(hero => [{ hero, into: .3 }, F => { const s = () => F.PG.ground('ring').shieldman, at = [F.h.x, F.h.y], seen = new Set(), signs = new Set(); let shield = 0; const off = F.watch(() => { seen.add(s().phase); signs.add(F.PG.station); if (s().on) shield++; }); F.tick(840); off(); return { hits: s().hits, moved: F.off(at, F.h), struck: [...seen].some(Boolean), signs: [...signs], fights: shield }; }]));
every(READ, r => r && !r.hits && r.moved < 1 && !r.struck && !r.fights && r.signs.join() === 'shieldman', 'fourteen seconds at his address he strikes at nobody, and every line of his sign has its turn');
const DARE = await S.visits([(F => { const s = () => F.PG.ground('ring').shieldman; F.go(1, 0); F.until(() => s().x - F.h.x < 28, 2); F.go(); return F.until(() => s().phase === 'wind', 4); }), (F => { F.hold('pull'); return F.until(() => F.PG.ground('ring').shieldman.phase === 'wind', 5); }), (F => { F.press('attack'); return F.until(() => F.PG.ground('ring').shieldman.phase === 'wind', 5); })].map(f => [{}, f]));
every(DARE, d => d > 0, `who steps up to him, raises his guard, or swings his blade has him strike (${DARE.map(secs).join(', ')})`);
const P = await fight({}, `const lit = F.until(() => s().flash > 0, 5); F.tick(9).hold('pull'); const open = F.until(() => s().open, 1); F.tick(6).hold('pull', false); return { lit, open, parried: s().parried, hits: s().hits, down: floor(6) };`, 'sword', 'shield');
every(P, p => p && p.lit >= 0 && p.open >= 0 && p.parried === 1 && !p.hits && p.down > 0, 'the block button as his blade flashes is a parry: he stands open, and is floored');
const E0 = (await fight({}, `F.until(() => s().phase === 'wind', 5); F.tick(4).press('attack'); const open = F.until(() => s().open, .6); return { open, hits: s().hits };`, 'sword'))[0]; check(E0 && E0.open >= 0 && !E0.hits, 'struck as he winds up he is open too', E0);
const H = await fight({}, `F.hold('pull'); let broke = -1; const off = F.watch(() => { F.h.lock = null; const g = s(); if (!F.h.guarding && F.h.ails('thrownOpen') > 0 && broke < 0) broke = F.t; const dx = g.x - F.h.x, dy = g.y - F.h.y; if (F.h.guarding) F.h.facing = Math.atan2(dy, dx); }); F.zero(); F.until(() => broke >= 0, 24); off(); return { id, broke, stopped: s().stopped, hits: s().hits };`, 'sword', 'shield');
every(H, h => h && h.stopped >= 2 && !h.hits, 'a guard that is held stops his blows'); check(H[0] && H[1] && H[0].broke > 0 && (H[1].broke < 0 || H[1].broke > H[0].broke + 1), `and is worn down in the end, the shield's last (the sword's ${secs(H[0] && H[0].broke)}, the shield's ${secs(H[1] && H[1].broke)})`, H);

console.log('6. running behind the shield');
const run = await S.visits([[{}, F => { F.PG.ready('shield'); F.put(868, 1474, 0).tick(8); F.hold('pull').tick(6).hold('sprint').go(1, 0); let fast = 0; const off = F.watch(() => { fast = Math.max(fast, F.h.rushing || 0); }), down = F.until(() => F.PG.ground('ring').shieldman.down, 2); off(); F.go().hold('sprint', false).hold('pull', false); const was = { ...F.PG.ground('ring').shieldman }; F.spot('shieldman').tick(1); const q = F.PG.ground('ring').shieldman; return { fast, down, ...was, back: { down: q.down, open: q.open, guard: q.guard, off: Math.hypot(q.x - 954, q.y - 1472) } }; }],
  [{}, F => { F.PG.ready('shield'); F.put(92, 1296, Math.PI).tick(8); let wall = 0; const off = F.game.hook('step', () => { if (F.h.rushed) wall++; }); F.hold('pull').tick(6).hold('sprint').go(-1, 0).tick(60); off(); F.go().hold('sprint', false).hold('pull', false); return { wall, bonk: !!F.h.bonking, x: F.h.x }; }]]);
check(run[0] && run[0].down > 0 && run[0].floored === 1 && run[0].fast > .1, 'he bowls the shieldman over', run[0]); check(run[0] && run[0].back && !run[0].back.down && !run[0].back.open && run[0].back.guard === 4 && run[0].back.off < 3, 'and put back at the station he finds him on his feet at his place, his guard whole', run[0] && run[0].back); check(run[1] && run[1].wall >= 1 && !run[1].bonk, 'and a wall stops him, on his shield', run[1]);

console.log('7. the street\'s partner');
const K = await G.visits(['shield', 'blades', 'torch'].map(id => [{}, (F, id) => { const s = () => F.PG.ground('street').spar; F.PG.ready(id); F.tick(6); F.until(() => { const g = s(), dx = g.x - F.h.x, dy = g.y - F.h.y; F.go(dx, dy); return Math.hypot(dx, dy) < 25; }, 2); F.go(); F.hold('pull').tick(16).press('attack'); return { id, reels: F.until(() => s().dizzy > 0, 1) }; }, id]).concat([[{}, F => { const s = () => F.PG.ground('street').spar; F.PG.ready('shield'); F.put(s().x + 56, s().y, Math.PI).tick(6); F.hold('pull').tick(6).hold('sprint'); F.until(() => { F.go(s().x - F.h.x, s().y - F.h.y); return s().lie > 0; }, 1.6); F.go(); return { id: 'rush', reels: s().lie > 0 ? 1 : -1 }; }]]));
every(K, k => k && k.reels >= 0, `he reels off a blow from behind the guard, and is run down: ${K.map(k => k && k.id).join(', ')}`);

console.log('8. fire');
const A = await W.visits(['torch', 'sword'].map(id => [{}, (F, id) => { const st = () => F.PG.ground('ring').straw_fire, sol = () => F.map.solids.filter(s => /^pgStraw/.test(s.shape)).map(s => s.shape).sort().join(), was = sol(); F.PG.ready(id); F.put(886, 1438, Math.PI).tick(24); F.press('attack').tick(20).press('attack').tick(24); const out = { id, was, alight: st().alight, at: sol() }; F.go(1, 0).tick(30).go(); F.tick(150); out.post = sol(); F.tick(330); out.then = sol(); return out; }, id]));
check(A[0] && A[0].alight === 1 && /Alight/.test(A[0].at) && /Burnt/.test(A[0].post) && A[0].then === A[0].was, 'the torch has a straw man alight; he is a black post, and then a new one stands there', A[0]); check(A[1] && !A[1].alight && A[1].post === A[1].was, 'the sword does not', A[1]);

console.log('9. Codex and Dan, and the straw men\'s half');
const N = await R.visits(['codex', 'dan'].map(hero => [{ hero }, F => { const seen = new Set(), off = F.watch(() => seen.add(F.prompt)); for (const t of F.PG.racks.arms.things) F.put(t.x + 2, t.y + 15, -Math.PI / 2).tick(12); off(); return [...seen].filter(Boolean); }])); every(N, n => n && !n.length, 'Codex and Dan are offered nothing off the rack');
const Q = (await Promise.all(['codex', 'dan'].map(hero => fight({ hero }, `F.until(() => s().flash > 0, 5); F.tick(9).hold('pull'); const open = F.until(() => s().open, 1); F.tick(6).hold('pull', false); return { open, parried: s().parried, down: floor(6) };`, '')))).flat(); every(Q, q => q && q.parried === 1 && q.open >= 0 && q.down > 0, 'they open him by a parry, and floor him');
const L = await W.visit({}, F => { let on = 0; const off = F.watch(() => { if (F.PG.ground('ring').shieldman.on) on++; }); for (let i = 0; i < 12; i++) F.press('attack').tick(24); off(); return { on, hits: F.PG.ground('ring').shieldman.hits }; }); check(L && !L.on && !L.hits, 'who strikes the straw men has nothing to do with him', L);
await S.visit({}, F => { F.PG.ready('shield'); F.tick(10); F.put(930, 1472, 0).tick(3).hold('pull').tick(14).press('attack').strip('bash', .8, { n: 10, w: 96, h: 84 }); });
done();
