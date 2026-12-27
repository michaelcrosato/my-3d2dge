// Silk Hook in play. The wrist and the bite, both held to the thread as they move. Film the turn in a crowd and the flight in profile too.
// node tools/move-film.mjs hook --only cast --measure
const room = (F, rune) => {
  F.quiet(); F.clear(); F.open(6);
  const h = F.h, L = F.ED.L, k = F.way(1), a = F.a;
  // A band of open stone through the middle of the host's level, long enough for a clear look at the line even from the side.
  let best = null;
  for (let cx = 2; cx < L.w - 2; cx++) for (let cy = 2; cy < L.h - 2; cy++) {
    const x = 16 * cx + 8, y = 16 * cy + 8, d = Math.hypot(x - h.x, y - h.y); if (best && d >= best.d) continue;
    let ok = true;
    for (let i = -20; i <= 96 && ok; i += 8) for (let j = -16; j <= 16 && ok; j += 16) {
      const u = x + k[0] * i - k[1] * j, v = y + k[1] * i + k[0] * j;
      ok = F.X.botWalkable(L, u, v) && F.X.botWalkable(L, x + 74 * k[0] - 30 * k[1], y + 74 * k[1] + 30 * k[0]) && !L.things.some(t => !t.dead && t.solid && Math.hypot(u - t.x, v - t.y) < 13);
    }
    if (ok) best = { x, y, d };
  }
  if (!best) throw new Error('no open stone');
  F.put(best.x, best.y, a);
  window.__edArts.learn(h, 'hook'); h.ART_new = null; h.slots[2] = 'hook'; h.ember = 100; h.cds = {}; h.inv = 8;
  if (rune) h.skills.hook.rune = rune;
  F.focus = [h.x + k[0] * 40, h.y + k[1] * 40, 10];
  F.mark = [h.x + k[0] * 85, h.y + k[1] * 85];
  F.watch(() => { F.I.aimSource = 'bot'; F.I.aimAt = F.mark; });
};
const base = { at: 'depth-1', size: '276x202', frames: 12, secs: 1.2, press: [[.08, 's2']], look: F => F.focus,
  numbers: F => ({ silk: F.h.rigState?.silkLine?.[0]?.toFixed(2) || '-', load: F.ED.foes[0]?.act?.name || '-' }) };
const row = (name, about, set, o) => ({ ...base, name, about, set(F) { set(F); F.tick(8); }, ...o });
export default [
  row('cast', 'the archer to his knees', F => { room(F); F.foe('bonethrower', 85); }),
  row('turn', 'one round through a pack, and away', F => { room(F); F.foe('husk', 85); F.crowd(8); }, { press: [[.08, 's2', 1.14]], secs: 2.15, frames: 18, size: '256x168', each(F, t) { if (t > 1.1) { const [x, y] = F.way(1, .26); F.mark = [F.h.x + 100 * x, F.h.y + 100 * y]; } } }),
  row('twine', 'two bodies meet in mid-air', F => { room(F, 'twine'); F.foe('bonethrower', 85); F.foe('husk', 74, 30); }, { secs: 1.35, size: '270x196' }),
  row('tow', 'the line holds as he moves', F => { room(F, 'tether'); F.foe('bonethrower', 85); }, { secs: 2.1, press: [[.08, 's2'], [1, 'go', -1, .3], [1.58, 'go']], look: undefined }),
  row('shield', 'the shield wrenched from a Bulwark', F => { room(F); F.foe('bulwark', 85); }),
  row('keg', 'the keg into his hands and away', F => { room(F); F.keg(85, 0); }, { secs: 2, press: [[.08, 's2'], [1.24, 's0']] }),
  row('boots', 'over their heads, both boots first', F => { room(F); F.foe('brute', 85); F.foe('husk', 41, 12); F.foe('husk', 33, -15); }),
  row('ride', 'straight onto a spent giant', F => { room(F); const m = F.foe('brute', 85); window.__edFoe.foeAct(m, { name: 'dazed', dur: 4 }); }, { secs: 1.9 }),
  row('ring', 'over the drop to the ring', F => { F.quiet(); F.clear(); const h = F.h, q = F.ED.L.HK_rings?.find(p => p.from); if (!q) throw new Error('no crossing here'); window.__edArts.learn(h, 'hook'); h.ART_new = null; h.slots[2] = 'hook'; h.ember = 100; h.cds = {};
    F.a = Math.atan2(q.y - q.from.y, q.x - q.from.x); F.put(q.from.x, q.from.y); F.focus = [(h.x + q.x) / 2, (h.y + q.y) / 2, 15]; F.watch(() => { F.I.aimSource = 'bot'; F.I.aimAt = [q.x, q.y]; });
  }, { at: 'depth-13', size: '350x224', secs: 1.5 })
];
