// The three optional roads, bought from the actual graph, in a pack. The next foe's knees, a bolt starting in
// the air, a lid that strikes back. node tools/move-film.mjs stars --only redhand,stormwing,giltedge --measure
const wear = (F, ...ids) => {
  const { h, ED, X } = F;
  h.pts.passive = 20;
  for (const id of ids) if (!X.UI.panels.tree.api.buy(id)) throw Error('no road to ' + id);
  F.clear(); ED.L.things.length = 0; if (ED.L.HND) ED.L.HND.uses.length = 0;
  F.open(5); F.put(h.x, h.y, F.a); F.start = [h.x, h.y, 13];
  for (const p of ED.L.props) if (Math.hypot(p.x - h.x, p.y - h.y) < 110) p.hidden = true;
};
const mid = (F, d) => { const [i, j] = F.way(d); return [F.start[0] + i, F.start[1] + j, 13]; };
export default [
  { name: 'redhand', about: 'an execution drops one more foe to its knees', at: 'depth-1', secs: 1.45, size: '185x126',
    set(F) {
      wear(F, 'ks_redhand'); F.h.ember = 0;
      F.first = F.foe('husk', 19); F.first.hp *= .1; F.first.reelT = F.game.time + 9;
      F.next = F.foe('husk', -19, 0); F.next.hp *= .48;
      for (const [d, r] of [[46, -8], [24, -26], [-38, -13], [42, 18], [-32, 21], [4, 35]]) F.foe('husk', d, r);
      for (const m of F.ED.foes) m.ai.aware = true;
      window.__edExe.EXE.force = { wanderer: 'pierce', codex: 'folio', dan: 'pounce' }[F.h.character]; F.tick(24);
    },
    press: [[.06, 'interact']], look: F => mid(F, 3),
    numbers: F => ({ finished: +!F.first.alive, ready: +(F.next.reelT > F.game.time), ember: F.h.ember }) },
  { name: 'stormwing', about: 'off the wall, across three shoulders, a dodge to spare', at: 'depth-1', secs: 1.05, size: '202x166',
    set(F) {
      wear(F, 'ks_stormwing'); F.turned = true; F.before('wall', 14); F.start = [F.h.x, F.h.y];
      for (const [d, r] of [[-14, -10], [-24, 10], [-37, -6], [-42, 10]]) F.foe('husk', d, r);
      F.tick(8);
    },
    press: [[.02, 'go', 1], [.04, 'dodge'], [.18, 'go']],
    look: F => {
      const [x, y] = mid(F, -25), v = F.game.view;
      return [x * .6 + F.h.x * .4, y * .6 + F.h.y * .4, (18 + F.h.z * .44) * F.E.charView(v).bz / v.bz];
    },
    numbers: F => ({ charges: F.h.dodges, struck: F.ED.foes.filter(m => m.hp < m.maxHp).length, height: F.h.z }) },
  { name: 'giltedge', about: 'a kick scatters sharp gold in every direction', at: 'depth-1', secs: .85, size: '198x146',
    set(F) {
      wear(F, 'ks_giltedge', 'nt_hiddenflask'); F.h.potions = 0;
      F.box = window.__edTreasure.put(...mid(F, 17).slice(0, 2), 'plain', F.a + Math.PI);
      const positions = [[-29, 16], [-19, -19], [51, 21], [62, -15]];
      for (const [d, r] of positions) F.foe('husk', d, r);
      F.tick(9);
    },
    press: [[.05, 'interact']], look: F => mid(F, 14),
    numbers: F => ({ lid: F.box.st, potions: F.h.potions, darts: F.ED.fx.filter(f => f.kind === 'bolt').length, struck: F.ED.foes.filter(m => m.hp < m.maxHp).length }) }
];
