// A giant on the Gallery stage: the hero reaches it from each of the three real starting places.
// A caption can promise a ride on a beast while a skeleton gets a kick. Check the actual pair, blow and
// last step off it. The height on a giant's back is a figure's in a steep view, a beast's is the floor's.
import { game, check, done } from './lib.mjs';

const falls = new Set(), bad = [], frame = [];
for (const [j, from] of ['finish', 'ride', 'down'].entries()) {
  const hero = ['codex', 'dan', 'wanderer'][j];
  const G = await game({ at: 'gallery/moves/ride-cinderking', search: '?character=' + hero, size: [1280, 720], draw: 0, keep: true });
  const { X, h, ED, E } = G, { GAL, REG, game: g } = X;
  for (const [i, body] of Object.keys(REG.giants).entries()) {
    const id = from + '-' + body, view = ['iso', 'topdown', 'side'][(i + j) % 3];
    g.setView(view); X.galOpen('moves', id);
    if (!GAL.i) { bad.push(id); continue; }
    X.galReset();
    const m = GAL.mon, reached = new Set(), ended = [], top = [];
    let head = Infinity, hands = Infinity, feet = 0;
    const strike = G.hear('execute', e => { if (e.h === h && e.m === m) ended.push(e.how); });
    const down = G.hear('toppled', e => { if (e.m === m) top.push(e.by); });
    await G.step(1450, () => {
      if (m !== GAL.mon || (!h.act && !m.alive)) return false;
      const p = h.act?.pair, a = h.act?.x?.A;
      if (p?.m === m && p.kind === 'ride' && p.E0.phase === 'on') reached.add('seat');
      if (p?.m === m && p.kind === 'atop' && h.act.landed) reached.add('feet');
      if (a && a.other === m && a.beat === 'strike') reached.add('hit');
      if (!h.act) return;
      const v = g.view, V = E.charView(v), R = h.rig, z = h.z * (h.act.tall ? V.bz / v.bz : 1);
      const foot = v.p(h.x, h.y, z)[1] - g.cam.y, at = q => foot + V.p(q[0] - R.x, q[1] - R.y, q[2] - R.z)[1];
      head = Math.min(head, at(R.head())); hands = Math.min(hands, at(R.hand('L')), at(R.hand('R'))); feet = Math.max(feet, foot);
    });
    X.BUS.off('execute', strike); X.BUS.off('toppled', down);
    const beast = ['broodmother', 'wyrm'].includes(body), name = from === 'finish' ? ({ cinderking: 'king', broodmother: 'brood', wyrm: 'wyrm', colossus: 'colossus' }[body] || 'king_leap')
      : from === 'ride' ? (beast ? 'beast_ride' : 'king_up') : beast ? 'beast_atop' : 'king_down';
    if (ended.join() !== name || h.character !== hero || m.kind !== body || m.alive || !reached.has('hit') || (j > 0) !== reached.has('seat') || (j === 2) !== reached.has('feet') || top.length !== +(j === 2)) bad.push([id, ended, [...reached], top.length, m.alive]);
    if (!(head >= 40 && hands >= 33 && feet <= g.H - 40)) frame.push([id, view, head, hands, g.H - feet]);
    for (const a of ended) falls.add(a);
  }
  check(!ED.drops.length && !G.page.window.__edHold.HLD.pairs.size, 'no loot or grip survives a fall');
  if (j === 2) {
    const expected = Object.values(REG.finishers).filter(f => f.boss).map(f => f.id);
    check(!bad.length && expected.every(a => falls.has(a)), 'each giant ends in its own way from the floor, saddle and fallen back', { bad, falls: [...falls] });
    check(!frame.length, 'hands, crown and landing stay between the bands', frame);
  }
}
done();
