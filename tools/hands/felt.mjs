// What hands do is felt in the hands that did it (src/emberdeep/97-rumble.js), read off the rumbles each player's input is
// asked for: no controller is needed.
//   1. whose: each event of hands about a hero shakes his player's pad and no other's; one about foes alone nobody's; a
//      bot's seat has none; behind the title (ED.demo) none shakes; in a shared world this copy's own hero's alone
//   2. what: harder is stronger (a landing, a crash, a lurch, a crank's teeth as it is wound); he who is held feels it more
//      than he who holds; a gate that comes down, a pillar, a boss off his feet by how near one stands
//   3. a grip that wears out: nothing while it is good, then a pulse, each sooner and stronger than the last
//   4. one at a time: a weaker one lets a stronger run out and is felt after it; a pad that will not shake holds nothing up
//   5. what was there before is there as it was: a blow, a crit's tick, a perfect dodge, a level, his death, a screen shake
// Usage: node tools/build.mjs, then node tools/hands/felt.mjs [--file <a built page>]   (no browser; exit code 1 on a failure)
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from '../page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..'), at = process.argv.indexOf('--file'); let fails = 0;
const ok = (c, what, detail) => { if (!c) fails++; console.log(`  ${c ? 'ok  ' : 'FAIL'} ${what}${c || detail === undefined ? '' : ': ' + JSON.stringify(detail)}`); };
const page = open(resolve(root, at >= 0 ? process.argv[at + 1] : 'examples/emberdeep.html'), { hash: '#depth-1' }), X = page.window.__ed, H = page.window.__edHands, ED = X.ED, G = X.game; for (let i = 0; i < 200 && !(G.sceneName && ED.mode); i++) { page.tick(); await null; }
/** each player's rumbles, as they were asked for: [k, s, when]; will: whether his pad can */
const pad = I => { const L = []; L.will = true; I.rumble = (k, s) => { L.push([k, s, G.real]); return L.will; }; return L; };
ED.foes.length = 0; for (let i = 0; i < 30; i++) G.advance(1 / 60);   // (its clock past the first tick)
const h = ED.hero, q = X.party.add({ character: 'codex' }), b = X.party.add({ character: 'dan' }); q.bot = null; q.input = Object.assign(X.party.makeInput(), { rumble() {} }); q.x = h.x + 60; q.y = h.y; b.x = h.x + 60; b.y = h.y + 40;
const P1 = pad(G.input), P2 = pad(q.input), foe = { team: 'foe', x: h.x, y: h.y, alive: true }, gate = { kind: 'gate', x: h.x, y: h.y }, later = (s = 1) => { G.real += s; P1.length = P2.length = 0; }, tell = (n, e) => { later(); H.event(n, e); return [P1.map(r => r.slice(0, 2)), P2.map(r => r.slice(0, 2))]; }, one = (n, e) => (tell(n, e)[0][0] || [0, 0]);

console.log('1. whose');
const HIS = { seized: { by: foe, how: 'hug' }, freed: { by: foe, how: 'force' }, landed: { k: .5 }, crashed: { into: 'wall', k: .4 }, felled: { lie: 'back' }, parried: { by: foe, what: 'blow' }, guardBroken: {}, pulled: { what: 'lever', done: true }, turned: { what: 'crank', k: .5 }, rang: { what: 'bell', n: 2 }, mounted: { on: foe }, bucked: { on: foe, k: .5 }, thrownOff: { on: foe } }, off = [];
for (const [n, e] of Object.entries(HIS)) for (const [u, mine, other] of [[h, 0, 1], [q, 1, 0]]) { const r = tell(n, Object.assign('h' in H.EVENTS[n] || 'h?' in H.EVENTS[n] ? { h: u } : { who: u }, e)); if (r[mine].length !== 1 || r[other].length) off.push([n, u === h ? 'P1' : 'P2', r]); }
{ const r = tell('hurled', { who: foe, by: q, how: 'throw' }), o = tell('opened', { what: 'chest', how: 'split', by: q, thing: gate }); if (r[0].length || r[1].length !== 1) off.push(['hurled', r]); if (o[0].length || o[1].length !== 1) off.push(['opened', o]); }
ok(!off.length, `${Object.keys(HIS).length + 2} of them, each in his own hands and in no other's`, off);
const none = [['felled', { who: foe, lie: 'face' }], ['risen', { who: foe, how: 'up' }], ['landed', { who: foe, k: 1 }], ['crashed', { who: foe, into: 'body', k: .3 }]].filter(([n, e]) => tell(n, e).flat().length); ok(!none.length, 'what foes do among themselves is felt by nobody', none.map(q => q[0]));
ok(!tell('landed', { who: b, k: 1 }).flat().length, 'a companion that plays by itself has no pad'); ED.demo = true; ok(!tell('landed', { who: h, k: 1 }).flat().length && (G.shake(6), !P1.length), 'behind the title nobody holds one'); ED.demo = false;
ED.net = 'client'; const net = [tell('landed', { who: h, k: 1 }), tell('landed', { who: q, k: 1 }), tell('crashed', { who: gate, into: 'floor', k: 1 })]; ED.net = null; ok(net[0][0].length === 1 && !net[1].flat().length && net[2][0].length === 1 && !net[2][1].length, 'in a shared world this copy\'s own hero\'s alone', net);

console.log('2. what');
const up = (n, e, k) => { const L = [.1, .5, 1].map(v => one(n, { ...e, [k]: v })[0]); return L[0] > 0 && L[0] < L[1] && L[1] < L[2] && L[2] <= 1; };
ok(up('landed', { who: h }, 'k') && up('crashed', { who: h, into: 'floor' }, 'k') && up('bucked', { h, on: foe }, 'k') && up('turned', { h, what: 'crank' }, 'k'), 'the harder, the higher wound, the stronger'); ok(one('turned', { h, what: 'crank', k: 1 })[1] <= .04, 'a tooth of the crank is a tick', one('turned', { h, what: 'crank', k: 1 }));
ok(one('seized', { who: h, by: foe, how: 'hug' })[0] > one('seized', { who: foe, by: h, how: 'hands' })[0] && one('guardBroken', { who: h, by: foe })[0] > one('guardBroken', { who: foe, by: h })[0], 'who is held, or whose guard it is, feels it more');
const gone = d => { gate.x = h.x + d; const r = tell('crashed', { who: gate, into: 'floor', k: 1 })[0]; gate.x = h.x; return r.length ? r[0][0] : 0; }; ok(gone(0) > .6 && gone(180) > 0 && gone(180) < gone(0) && gone(400) === 0, 'a gate that comes down beside him, further off, out of reach', [gone(0), gone(180), gone(400)]);
ok(one('crashed', { who: foe, into: 'wall', k: 1 })[0] > 0 && one('crashed', { who: foe, into: 'wall', k: 1 })[0] < gone(0) / 2 + .1, 'a thrown body less than a gate', one('crashed', { who: foe, into: 'wall', k: 1 }));
{ const r = tell('toppled', { who: Object.assign({}, foe, { boss: true }), by: h }); ok(r[0].length === 1 && r[1].length === 1 && r[0][0][0] > .8, 'a boss off his feet: everyone who stands near', r); }

console.log('3. a grip that wears out');
later(); const pulses = []; for (let i = 0, n = 0; i <= 480; i++) { const left = 1 - i / 480; G.real += 1 / 120; H.grip(h, left); for (; n < P1.length; n++) pulses.push([left, ...P1[n]]); }
ok(pulses.length >= 6 && pulses[0][0] < .62, `nothing while more than half is left, then ${pulses.length} pulses in the last two seconds and a half`, pulses.map(p => p[0].toFixed(2))); const gaps = pulses.slice(1).map((p, i) => p[3] - pulses[i][3]); ok(pulses.every((p, i) => !i || p[1] > pulses[i - 1][1]) && gaps.every((g, i) => !i || g <= gaps[i - 1] + .009) && pulses[pulses.length - 1][1] > .4, 'each stronger than the last, and sooner', [pulses.map(p => +p[1].toFixed(2)), gaps.map(g => +g.toFixed(2))]);
later(); H.grip(b, 0); ok(!P1.length && !P2.length, 'a companion\'s grip is nobody\'s');

console.log('4. one at a time');
later(); H.event('thrownOff', { h, on: foe }); H.event('turned', { h, what: 'crank', k: 0 }); const during = P1.length; G.real += .3; H.event('turned', { h, what: 'crank', k: 0 }); ok(during === 1 && P1.length === 2, 'a crank\'s tick does not cut a fall short, and is felt when it is over', [during, P1.length]);
later(); H.event('turned', { h, what: 'crank', k: 0 }); H.event('thrownOff', { h, on: foe }); ok(P1.length === 2, 'the stronger comes at once'); later(); P1.will = false; H.event('thrownOff', { h, on: foe }); P1.will = true; H.event('turned', { h, what: 'crank', k: 0 }); ok(P1.length === 2, 'a pad that would not shake holds nothing up');

console.log('5. as before');
const did = fn => { later(); fn(); return P1.map(r => [+r[0].toFixed(2), +r[1].toFixed(2)]); }, B = X.BUS, m = X.spawnMonster('husk', h.x + 30, h.y, { instant: true });
const WAS = [['a blow', () => B.emit('hurt', { tgt: h, hit: {}, dmg: h.maxHp }), [1, .12]], ['a crit', () => B.emit('hit', { src: h, tgt: m, hit: { crit: true }, dmg: 1 }), [.18, .05]], ['a perfect dodge', () => B.emit('perfectDodge', { h }), [.35, .1]], ['a level', () => B.emit('heroLevel', { h, lvl: 2 }), [.3, .2]],
  ['an elite\'s fall', () => { m.elite = 1; B.emit('kill', { src: h, tgt: m, hit: {} }); }, [.5, .16]], ['a boss\'s', () => B.emit('bossDown', { m }), [1, .6]]].map(([n, fn, want]) => [n, did(fn), want]).filter(([, got, want]) => JSON.stringify(got[0]) !== JSON.stringify(want));
ok(!WAS.length, 'a blow, a crit, a perfect dodge, a level, an elite\'s fall and a boss\'s', WAS); { const s = did(() => G.shake(4)); ok(s.length === 1 && s[0][0] === .5, 'a screen shake', s); }
ok(!page.errors.length && !G.errors.length, 'no error in the page', [page.errors.slice(0, 2), G.errors.slice(0, 2).map(e => e.message)]); console.log(fails ? `felt: FAILED (${fails})` : 'felt: all passed'); process.exit(fails ? 1 : 0);
