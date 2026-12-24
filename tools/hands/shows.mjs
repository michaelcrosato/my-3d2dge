// The show autopilot (src/emberdeep/93-autopilot.js botHands; 17-hands.js, 6): under ?show, or where a test sets it, every
// autopilot plays what hands find in a depth, by the same button as a player: alone, in a party on one screen, in a split,
// in versus, and as a player of a shared world over a poor network (tools/hub-page.mjs). What is there is sample.js's lid,
// wheel, tap-or-hold and planks. Without the show it touches none of it, and its runs are what they were. Then a soak: the
// game as it is built, two show autopilots a second and a half in every planned depth and the Proving Grounds, without an error.
//   node tools/hands/shows.mjs --soak 60 [--heroes 4]   the soak alone, that many seconds in each, and what was played where
import { pageRound } from '../hub-page.mjs';
import { game, withPart, check, note, done } from './lib.mjs';

/** the show autopilots through every planned depth and the Proving Grounds, secs in each: what went wrong, and what they did by depth */
const soak = async (secs, heroes) => {
  const G = await game({ depth: 1, keep: true, search: '?show', draw: 0 }), { X, ED } = G; for (let k = 1; k < heroes; k++) X.party.add({ character: ['wanderer', 'codex', 'dan', 'wanderer'][k] }); const bad = [], all = []; let was = {};
  for (let d = 1; d <= 16; d++) {
    X.game.go(d > 15 ? 'proving' : 'level', { depth: d }, { fade: 0 }); await G.step(3); for (const h of ED.heroes) h.bot = null; const H = ED.heroes; for (const h of H) { ED.heroes = [h]; X.bot(true); } ED.heroes = H;
    await G.step(Math.round(secs * 120), () => { for (const h of H) { if (h.alive) h.hp = Math.max(h.hp, h.maxHp * .5); if (![h.x, h.y, h.z || 0].every(Number.isFinite)) { bad.push(`depth ${d}: a hero is nowhere`); return false; } } for (const u of X.hands.uses()) if (!(u.k >= 0 && u.k <= 1 && u.at >= 0 && u.at <= 1)) { bad.push(`depth ${d}: a use at ${u.k}, ${u.at}`); return false; } });
    const did = X.hands.show.did, here = Object.keys(did).filter(k => did[k] !== was[k]).map(k => k + ' ' + (did[k] - (was[k] || 0))); was = Object.assign({}, did); all.push(`${d > 15 ? 'proving' : d}: ${here.join(', ') || 'nothing'}${X.hands.uses().length ? ` (of ${X.hands.uses().length} uses left)` : ''}`); if (ED.mode !== (d > 15 ? 'proving' : 'level') || (d < 16 && ED.depth < d)) bad.push(`depth ${d}: in ${ED.mode} ${ED.depth}`);
  }
  return { bad: bad.concat(G.errs()), all, played: Object.values(was).reduce((a, n) => a + n, 0) };
};
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i >= 0 ? +process.argv[i + 1] || d : 0; };
if (arg('soak', 60)) { const r = await soak(arg('soak', 60), arg('heroes', 2) || 2); r.all.forEach(note); check(!r.bad.length, 'the show autopilots play every depth without an error', r.bad.slice(0, 5)); done(); }

const F = withPart(), seen = { lid: 0, wheel: 0, planks: 0, both: 0 };
/** what of the sample has been done in this level */
const got = X => { const T = X.ED.L.things, of = k => T.filter(t => t.kind === k), l = of('SMP_lid'); return { lid: !!(l[0] && l[0].open), wheel: of('SMP_wheel').some(t => t.up), planks: of('SMP_planks').some(t => t.gone > 1), both: !!(l[1] && (l[1].taps || l[1].holds)) }; };
/** the page's autopilots play for s seconds at the most, until all of it is done; how: before they start */
const plays = async (o, how, s = 60) => {
  const G = await game(Object.assign({ depth: 1, keep: true, file: F, draw: 0 }, o)), { X, ED } = G; if (how) await how(G); for (const h of ED.heroes) { h.bot = null; } X.bot(true); for (const h of ED.heroes.slice(1)) if (!h.bot) { const was = ED.heroes; ED.heroes = [h]; X.bot(true); ED.heroes = was; }
  let g = got(X), t = 0; for (; t < s && !Object.values(g).every(Boolean); t += .5) { for (const h of ED.heroes) h.hp = h.maxHp; await G.step(60); if (!ED.L.HND) break; g = got(X); }
  return Object.assign(G, { got: g, t, did: X.hands.show.did });
};
const say = (what, r) => { note(`${what}: ${Object.entries(r.got).filter(([, v]) => v).map(([k]) => k).join(', ') || 'nothing'} in ${r.t} s, ${r.did.use || 0} uses`); for (const k in r.got) if (r.got[k]) seen[k]++; return Object.values(r.got).filter(Boolean).length; };

const solo = await plays({ search: '?show' }); check(say('alone', solo) >= 3, 'alone it plays what the depth holds', solo.got); check(solo.X.hands.show.on && solo.page.window.__sample.SMP.shows > 0, 'and the part\'s own line of the show is asked');
const calm = await plays({}, null, 12); check(!Object.values(calm.got).some(Boolean) && !calm.did.use && !calm.page.window.__sample.SMP.shows, 'with no show it touches none of it', [calm.got, calm.did]);
const party = await plays({ search: '?show' }, G => { G.X.party.add({ character: 'codex' }); G.X.party.add({ character: 'dan' }); }); check(party.ED.heroes.length === 3 && say('three on one screen', party) >= 3, 'three heroes on one screen', party.got);
const split = await plays({ search: '?show' }, G => { G.X.party.add({ character: 'dan' }); G.X.party.split(true); }); check(split.X.party.SPL.on && say('two in a split', split) >= 3, 'two in a split', split.got);
const versus = await plays({ search: '?show' }, async G => { G.X.party.versus.start([{ id: 'wanderer', bot: true }, { id: 'dan', bot: true }]); await G.until(() => G.ED.mode === 'proving', 300); }, 60); check(!!versus.X.party.PTY.vs && say('versus', versus) >= 2, 'versus, in the Proving Grounds', versus.got);

// a shared world: three autopilots, each on a copy of its own
const R = await pageRound({ file: F, n: 3, hz: 60, seed: 9, search: '&hubtest=bot,show&hubgoal=99', scenario: 'standard' }); await R.start(); const X3 = R.cells.map(c => c.copy.ed()), net = () => X3.map(got), whole = () => net().every(g => Object.values(g).filter(Boolean).length >= 3); let t = 0;
for (; t < 45 && !whole(); t += 1) { for (const h of X3[0].ED.heroes) h.hp = h.maxHp; await R.C.advance(1000); }
await R.until(() => new Set(net().map(g => JSON.stringify(g))).size === 1, 3000);   // (what one of them has just done is a third of a second on its way to the others)
const N = net(), errs = R.cells.flatMap(c => R.errors(c)); note(`a shared world: ${N.map(g => Object.values(g).filter(Boolean).length).join(', ')} of 4 on each copy in ${t} s, ${X3.map(X => X.hands.show.did.use || 0).join(', ')} uses`);
check(N.every(g => JSON.stringify(g) === JSON.stringify(N[0])) && Object.values(N[0]).filter(Boolean).length >= 2 && X3.slice(1).some(X => X.hands.show.did.use > 0), 'in a shared world the players of other devices play it too, and every copy has the same', N);
const left = () => X3.map(X => X.hands.uses().map(u => u.n).sort((a, b) => a - b).join()), alike = await R.until(() => new Set(left()).size === 1, 3000); check(alike, 'and the same uses left: what one has spent is offered on no other', left()); check(!errs.length, 'no copy has an error', errs.slice(0, 3));
check(Object.values(seen).every(n => n > 0), 'each kind of use was met', seen);
const S = await soak(1.5, 2); check(!S.bad.length, 'and the game as it is built, in every planned depth and the Proving Grounds, without an error', S.bad.slice(0, 5)); note(`there: ${S.played} things of hands played`);
done();
