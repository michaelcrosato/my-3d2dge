// The show autopilot (src/emberdeep/93-autopilot.js botHands; 17-hands.js, 6): under ?show, or where a test sets it, every
// autopilot plays what hands find in a depth, by the same button as a player: alone, in a party on one screen, in a split,
// in versus, and as a player of a shared world over a poor network (tools/hub-page.mjs). What is there is sample.js's lid,
// wheel, tap-or-hold and planks. Without the show it touches none of it, and its runs are what they were.
import { pageRound } from '../hub-page.mjs';
import { game, withPart, check, note, done } from './lib.mjs';

const F = withPart(), use = (X, k, i = 0) => (X.ED.L.things.filter(t => t.kind === k)[i] || {}).use, seen = { lid: 0, wheel: 0, planks: 0, both: 0 };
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
const N = net(), errs = R.cells.flatMap(c => R.errors(c)); note(`a shared world: ${N.map(g => Object.values(g).filter(Boolean).length).join(', ')} of 4 on each copy in ${t} s, ${X3.map(X => X.hands.show.did.use || 0).join(', ')} uses`);
check(N.every(g => JSON.stringify(g) === JSON.stringify(N[0])) && Object.values(N[0]).filter(Boolean).length >= 2 && X3.slice(1).some(X => X.hands.show.did.use > 0), 'in a shared world the players of other devices play it too, and every copy has the same', N); check(!errs.length, 'no copy has an error', errs.slice(0, 3));
check(Object.values(seen).every(n => n > 0), 'each kind of use was met', seen);
done();
