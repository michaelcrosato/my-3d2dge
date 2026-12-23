// The ring's stations of the step and the blade (src/emberdeep/93-playground.js, A3; the engine's section 27): five_cuts, fists, quick_step, dash and charge.
// What it holds, a line a case, each on a page of its own:
//   1. their addresses, for the three heroes: the reset point, the sign, the how-to
//   2. the blade's cuts on the straw man, each by how he stands: at a run, crouched, in the air, in the air with the crouch held, wound up and let go, and the
//      three of a stand in a row, pressed one by one or mashed; each says what it is, and the straw man leans from it
//   3. his fists, the fourth slot: his blade at his hip, four blows to a chain, a boot at a run, a sweep crouched, a kick in the air, a wound-up one; and the
//      sword is his again by the first slot
//   4. the quick step before the sparring partner: out of his light blow and his heavy one, which leaves him reeling, and a cut then floors him; without it the heavy one floors the hero
//   5. the dash: sprinted at, all six straw men struck once, and he is out beyond the last
//   6. the charge: down the lane at a sprint with the button held, the door bursts and he is through it, and it swings to again; the button only tapped is the thrust
// Usage: node tools/build.mjs, then node tools/stations/strikes.mjs   (or node tools/stations-test.mjs strikes). Pictures: check-output/stations/five_cuts-*.png, fists-*.png, quick_step-out.png, dash-row.png, charge-door.png
import { station, check, every, done } from './lib.mjs';

const CUTS = station('five_cuts'), FISTS = station('fists'), STEP = station('quick_step'), DASH = station('dash'), CHARGE = station('charge');
console.log('1. their addresses'); for (const S of [CUTS, FISTS, STEP, DASH, CHARGE]) await S.stands();

/** in the page: the straw man before him, what his blow is as it strikes, and what is said */
const struck = `F => { const h = F.h, S = F.PG.ground('ring').straw, near = S.reduce((a, s, i) => (Math.hypot(s.x - h.x, s.y - h.y) < Math.hypot(S[a].x - h.x, S[a].y - h.y) ? i : a), 0), hits = S[near].hits; let blow = '', said = ''; const off = F.watch(() => { if (h.blow && h.blow.phase === 'active') blow = h.blow.spec.name; if (F.said) said = F.said; }); return { get: () => { off(); const T = F.PG.ground('ring').straw[near]; return { blow, said, hits: T.hits - hits }; } }; }`;
console.log('2. the blade by how he stands');
const HOW = { lance: (F, W) => { F.go(1, 0).tick(44); F.go(-1, 0); F.until(() => F.h.x < F.PG.ground('ring').straw[1].x + 44, 3); const w = W(F); F.press('attack').tick(3).go().tick(30); return w.get(); },
  launcher: (F, W) => { F.hold('crouch').tick(16); const w = W(F); F.press('attack').tick(4).hold('crouch', false).tick(34); return w.get(); },
  skycut: (F, W) => { const w = W(F); F.hold('jump').tick(12).hold('jump', false).press('attack').tick(50); return w.get(); },
  skewer: (F, W) => { const w = W(F); F.hold('jump').go(-1, 0).tick(10).hold('jump', false).go().hold('crouch').tick(2).press('attack').tick(8).hold('crouch', false).tick(50); return w.get(); },
  cleave: (F, W) => { F.press('attack'); F.hold('attack').tick(60); const w = W(F); F.hold('attack', false).tick(50); return w.get(); } };
const C = await CUTS.visits(Object.keys(HOW).map(id => [{}, `F => { F.go(-1, 0); F.until(() => F.h.x < F.PG.ground('ring').straw[1].x + ${id === 'skycut' ? 29 : 21}, 2); F.go().tick(12); return (${HOW[id]})(F, ${struck}); }`])); C.forEach((c, i) => { if (c) c.want = Object.keys(HOW)[i]; });
every(C, c => c && c.blow === c.want, 'at a run, crouched, in the air, in the air and crouched, wound up: each is its own blow'); every(C, c => c && c.hits > 0 && c.said, 'the straw man takes it, and it says what it is');
const R = await CUTS.visit({}, F => { F.go(-1, 0).tick(5).go().tick(12); const seen = [], h = F.h, off = F.watch(() => { const b = h.blow; if (b && b.phase === 'active' && seen[seen.length - 1] !== b.spec.name) seen.push(b.spec.name); }); for (let i = 0; i < 3; i++) { F.press('attack').tick(4); F.until(() => !h.blow || h.blow.phase === 'recover', 1); F.tick(3); } F.tick(20); off(); return { seen, hits: Math.max(...F.PG.ground('ring').straw.map(s => s.hits)) }; });
check(R && R.seen.join() === 'cut,backcut,roundcut' && R.hits >= 3, 'three presses at a stand: a cut, one back, and one all the way round', R);
for (const every of [6, 9, 14, 20]) { const N = await CUTS.visit({}, (F, every) => { F.go(-1, 0).tick(16).go().tick(6); const seen = [], h = F.h; let was = ''; for (let i = 0; i < 240; i++) { if (i % every === 0) F.press('attack'); F.tick(1); const B = h.blow, y = F.PG.inYard.blade, n = B && B.phase === 'active' ? B.spec.name : y.busy && y.current.phase === 'active' ? 'the yard\'s ' + y.current.spec.name : ''; if (n && n !== was) seen.push(n); was = n; } return seen; }, every); check(N && N.length >= 9 && N.every((n, i) => n === ['cut', 'backcut', 'roundcut'][i % 3]), `mashed, a press every ${every} frames: cut, back and round, over and over, and none of the yard's own`, N); }
const E = await CUTS.visit({}, F => { F.PG.spot('vault'); F.tick(20).press('attack').tick(3); return { blow: !!F.h.blow }; }); check(E && !E.blow, 'and elsewhere in the yard his cuts are the yard\'s own', E);

console.log('3. his fists');
const B = await FISTS.visit({}, `F => { F.press('slot4').tick(40); const put = !!F.h.sheathed, seen = [], h = F.h, off = F.watch(() => { const b = h.blow; if (b && b.phase === 'active' && seen[seen.length - 1] !== b.spec.name) seen.push(b.spec.name); }); F.go(1, 0).tick(10).go().tick(10); for (let i = 0; i < 4; i++) { F.press('attack').tick(4); F.until(() => !h.blow || h.blow.phase === 'recover', 1); F.tick(3); } F.tick(40); off(); const hits = Math.max(...F.PG.ground('ring').straw.map(s => s.hits)); F.strip('chain', .01, { n: 1 }); F.press('slot1').tick(50); return { put, seen, hits, back: !h.sheathed }; }`);
check(B && B.put && B.seen.join() === 'lead,straight,swing,wheelkick' && B.hits >= 3 && B.back, 'the fourth slot puts the blade away: four blows to a chain, the last a kick; the first draws it again', B);
const K = await FISTS.visits([['boot', F => { F.press('slot4').tick(30); const h = F.h; let b = ''; const off = F.watch(() => { if (h.blow && h.blow.phase === 'active') b = h.blow.spec.name; }); F.go(-1, 0).tick(44).go(1, 0).tick(36).press('attack').tick(4).go().tick(30); off(); return { b }; }], ['legsweep', F => { F.press('slot4').tick(30); const h = F.h; let b = ''; const off = F.watch(() => { if (h.blow && h.blow.phase === 'active') b = h.blow.spec.name; }); F.hold('crouch').tick(16).press('attack').tick(4).hold('crouch', false).tick(34); off(); return { b }; }],
  ['skykick', F => { F.press('slot4').tick(30); const h = F.h; let b = ''; const off = F.watch(() => { if (h.blow && h.blow.phase === 'active') b = h.blow.spec.name; }); F.hold('jump').tick(12).hold('jump', false).press('attack').tick(50); off(); return { b }; }], ['wallop', F => { F.press('slot4').tick(30); const h = F.h; let b = ''; F.press('attack').hold('attack').tick(70); const off = F.watch(() => { if (h.blow && h.blow.phase === 'active') b = h.blow.spec.name; }); F.hold('attack', false).tick(50); off(); return { b }; }]].map(([want, fn]) => [{}, fn]));
check(K.map(k => k && k.b).join() === 'boot,legsweep,skykick,wallop', 'at a run a boot, crouched a sweep, in the air a kick, wound up a haymaker', K);

console.log('4. the quick step, before the sparring partner');
const heavy = `(F, step) => { const S = () => F.PG.ground('street').spar, h = F.h; F.walk([S().x + 22, S().y], () => Math.hypot(h.x - S().x, h.y - S().y) < 26, 5); const out = { heavy: null, stepped: 0, words: [] }; let n0 = S().n, lit = 0, was = false, floored = 0;
  for (let i = 0; i < 1500 && !out.heavy; i++) { const s = S(), big = s.heavy; if (F.said && out.words[out.words.length - 1] !== F.said) out.words.push(F.said); lit = s.flashed && s.phase === 'wind' ? lit + 1 : 0; if (step && lit === 15) { const a = Math.atan2(h.y - s.y, h.x - s.x) + 1.2; F.go(Math.cos(a), Math.sin(a)).press('dodge').tick(2).go(); out.stepped++; } else { const far = !s.phase && Math.hypot(h.x - s.x, h.y - s.y) > 23; if (far) F.go(s.x - h.x, s.y - h.y); F.tick(1); if (far) F.go(); }
    if (!step && h.downed) out.heavy = { down: true, dizzy: false }; if (S().n > n0) { n0 = S().n; if (big) out.heavy = { dizzy: S().dizzy > 0, down: !!h.downed }; } }
  if (step) { if (out.heavy) out.heavy.dizzy = F.until(() => S().dizzy > 0, .5) >= 0; for (let i = 0; i < 60 && Math.hypot(h.x - S().x, h.y - S().y) > 19; i++) F.go(S().x - h.x, S().y - h.y).tick(1); F.go().press('attack').tick(30); floored = S().floored; } return Object.assign(out, { floored, n: S().n, hits: S().hits }); }`;
const Q = await STEP.visit({}, `F => (${heavy})(F, true)`), Z = await STEP.visit({}, `F => (${heavy})(F, false)`);
check(Q && Q.stepped >= 3 && Q.heavy && Q.heavy.dizzy && !Q.heavy.down, 'stepped out of, his heavy blow leaves him reeling', Q); check(Q && Q.floored > 0, 'and a cut then floors him', Q); check(Z && Z.heavy && Z.heavy.down, 'stood up to, it floors the hero', Z);

console.log('5. the dash');
const D = await DASH.visit({}, F => { const S = F.PG.ground('ring').straw.map((s, i) => [i, s.x, s.y, s.hits]).filter(s => Math.abs(s[1] - F.h.x) < 14), x0 = F.h.y; F.hold('sprint').go(0, -1); F.until(() => F.h.y < Math.max(...S.map(s => s[2])) + 20, 3); F.press('attack').tick(2); const word = F.act === 'dashCut'; F.strip('row', .6, { n: 8, w: 150, h: 110 }); F.go().hold('sprint', false).tick(30); const T = F.PG.ground('ring').straw; return { word, hits: S.map(s => T[s[0]].hits - s[3]), far: x0 - F.h.y, last: Math.min(...S.map(s => s[2])) - F.h.y }; });
check(D && D.word && D.hits.length === 6 && D.hits.every(n => n === 1) && D.last > 0, 'sprinted at, all six are struck once, and he is out beyond the last', D);

console.log('6. the charge');
const G = await CHARGE.visit({}, F => { const I = () => F.PG.ground('ring').charge, h = F.h; F.hold('sprint').go(1, 0); F.until(() => h.x > I().x - 110, 8); F.hold('attack'); let on = 0, at = -1; const off = F.watch(() => { if (h.charging) on++; if (I().on) at = 1; }); F.strip('door', 1.1, { n: 10, w: 130, h: 104 }); const thru = F.until(() => h.x > I().x + 14, 2); off(); F.hold('attack', false).hold('sprint', false).go(); const shut = F.until(() => !I().on, 6); return { on, at, thru, shut, x: h.x - I().x }; });
check(G && G.on > 10 && G.at > 0 && G.thru >= 0 && G.shut > 0, 'shoulder first down the lane, the door bursts, he is through it, and it swings to again', G);
const Y = await CHARGE.visit({}, F => { const h = F.h; let b = '', on = 0; const off = F.watch(() => { if (h.blow && h.blow.phase === 'active') b = h.blow.spec.name; if (h.charging) on++; }); F.hold('sprint').go(1, 0).tick(40).press('attack').tick(40).go().hold('sprint', false).tick(20); off(); return { b, on }; }); check(Y && Y.b === 'lance' && !Y.on, 'the button only tapped is the thrust', Y);
done();
