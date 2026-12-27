// The normal autopilot never seeks out an art or a crossing. A show can ask for the same use, press and release a player makes. Four actual casts in the Gallery, with the moving targets in the frame.
import { open } from '../page.mjs';
import { game, check, done, FILE } from './lib.mjs';

for (const hero of ['wanderer', 'codex', 'dan']) {
  const P = open(FILE, { hash: '#gallery/skills/hook', search: '?character=' + hero }), X = P.window.__ed;
  for (let i = 0; i < 180 && !X.ED.mode; i++) { P.tick(); await null; }
  const h = X.ED.hero, trace = new Set(); let twin = 0, swung = 0, thrown = 0, towed = 0;
  for (let i = 0; i < 1650; i++) {
    X.game.advance(1 / 120); P.clock(1000 / 120);
    const q = h.act, m = X.ED.foes.find(m => m.act?.name === 'trailing');
    if (q?.name === 'HK_cast') {
      trace.add(X.GAL.fired);
      if (q.holds?.length === 2 && h.rigState.silkLine?.length === 8) twin++;
      if (q.part === 'swing') swung++;
    }
    if (m) towed = Math.max(towed, X.GAL.markX - h.x);
    if (X.ED.foes.some(m => m.act?.name === 'hurled')) thrown++;
    if (X.GAL.fired === 4 && !q) break;
  }
  check(h.character === hero && trace.size === 4 && twin >= 10 && towed > 14 && swung > 36 && thrown > 4 && !P.errors.length && !X.game.errors.length,
    'the ' + hero + ' Skills reel takes one, two, a step with the Leash and a whole turn before the throw', [h.character, trace.size, twin, towed, swung, thrown, P.errors.slice(0, 2)]);
}
const G = await game({ depth: 13, keep: true, draw: 0 }), { X, ED, h } = G;
ED.foes.length = ED.allies.length = ED.drops.length = 0;
const at = v => { G.hand(h); G.put(h, v.from.x, v.from.y, v.a); h.inv = 99; h.bot.input.aimAt = [v.to.x, v.to.y]; };
for (const q of G.L.WYS) {
  const v = q.ends[0]; at(v); h.bot.show = true; await G.step(4);
  const did = X.REG.shows.crossings.step(h, h.bot.input, h.bot); await G.step(1);
  const names = new Set();
  for (let i = 0; i < 420 && h.act; i++) {
    names.add(h.act.name); X.REG.shows.crossings.step(h, h.bot.input, h.bot); await G.step(1);
  }
  check(did && names.has('WYS_' + v.kind) && (v.kind !== 'bars' || names.has('STB_dive')) && X.botWalkable(G.L, h.x, h.y) && Math.hypot(h.x - v.to.x, h.y - v.to.y) < 8,
    'a show takes the ' + v.kind + ' and comes down across the gap', [did, [...names], h.x, h.y]);
}
const p = G.L.HK_rings[0]; at({ from: p.from, to: p, a: Math.atan2(p.y - p.from.y, p.x - p.from.x) });
G.page.window.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ember = 100; h.cds = {}; h.bot.show = true; await G.step(2);
const decided = X.REG.shows.hook.step(h, h.bot.input, h.bot); await G.step(145);
check(decided && !h.act && h.cds.hook > 0 && Math.hypot(h.x - p.x, h.y - p.y) < 7, 'a show can take the ring with a press of its own', [decided, h.act?.name, h.x, h.y, p.x, p.y]);
done();
