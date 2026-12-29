// Real rooms in the first visits. Keep the room's pack and clear wandering patrols from the hall.
// Usage: node tools/move-film.mjs timber --only table,brace,spill --jobs 1
const scene = (F, door) => {
  const T = window.__edTimber, q = F.ED.L.RMB.rooms.find(q => q.page === (door ? 'barracks' : 'throne')), t = F.ED.L.BWD.find(t => t.kind === (door ? 'BWD_door' : 'BWD_table'));
  F.ED.foes = F.ED.foes.filter(m => q.foes.includes(m)); F.quiet(); F.god();
  F.a = t.a + (door ? Math.PI : 0); F.put(...T.at(t, door ? 12 : -16));
  F.centre = [...T.at(t, door ? -4 : 26), 12]; const aim = T.at(t, door ? -10 : 78);
  if (!door) {
    const touch = hand => () => {
      const s = F.h.rigState; if (!(s.upend > .18 && s.upend < .5)) return null;
      const key = 'hand' + hand; return ['X', 'Y', 'Z'].map(k => s[key + k]);
    };
    F.touch = { L: touch('L'), R: touch('R') };
  }
  F.watch(() => { F.I.aimSource = 'bot'; F.I.aimAt = aim; });
};
const base = { still: true, at: 'depth-11', size: '210x150', look: F => F.centre, set: F => scene(F, true), frames: 18, secs: 2.3 };
export default [
  { ...base, name: 'table', about: 'the throne, a table and a volley of bones', at: 'depth-12', size: '240x180', set: F => scene(F, false), press: [[.08, 'interact'], [1.38, 's0', .22]] },
  { ...base, name: 'brace', about: 'his back to the oak, three blows and a flash', press: [[.1, 'interact', 1.95]] },
  { ...base, name: 'spill', about: 'let go and they fall through one over the next', press: [[.1, 'interact', .87]] }
];
