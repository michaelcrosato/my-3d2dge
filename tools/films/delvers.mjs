// node tools/move-film.mjs delvers --measure --jobs 1
// From a hand on the floor to one under a knee. Use is always a fresh press, even with an attack held down.
const point = (F, side) => {
  const d = F.D, p = d.contact;
  return d.carrier && p && p.w > .99 && p.side === side ? p.other ? F.joint('hand' + p.other, d) : p.at : null;
};
function floor(F, id, lie) {
  F.clear().quiet().god(); const L = F.ED.L;
  L.things.length = L.HND.uses.length = L.mechs.length = 0;
  F.open(6); for (const p of L.props) if (F.off(F.h, p) < 118) p.hidden = true;
  F.tick(4);
  const [x, y] = F.way(17);
  F.D = window.__edDelvers.free(L, id, F.h, { x: F.h.x + x, y: F.h.y + y, facing: F.a + Math.PI, lie });
  F.tick(8);
}
function ready(F, id, lie) {
  floor(F, id, lie);
  F.press('interact');
  if (F.until(() => F.D.phase === 'walk', 2) < 0) throw new Error('Missed the lift');
  F.tick(12);
}
const grip = {
  at: 'depth-4', size: '120x103', secs: 1.75, frames: 14, numbers(F) { const p = F.D.contact; return p && F.D.carrier && p.w > .99 ? { grip: +F.off(F.joint('hand' + p.side), point(F, p.side)).toFixed(2) } : {}; },
  look: F => [(F.h.x + F.D.x) / 2, (F.h.y + F.D.y) / 2, 11],
  press: [[.08, 'interact'], [1.4, 'go', 1, 0]]
};
export default [
  { ...grip, name: 'lift', about: 'a hand up, over the shoulder and away', set: F => floor(F, 1, 'seat') },
  { ...grip, name: 'embrace', about: 'the cook comes running with open arms', set: F => floor(F, 0) },
  { ...grip, name: 'lead', about: 'Tovi takes a hand and runs', set: F => floor(F, 5), secs: 2.15, press: [[.08, 'interact'], [1, 'go', 1, 0], [1.62, 'go', -1, 0]] },
  { ...grip, name: 'setdown', about: 'hand under the knee on the way down, one to their feet and back up', set: F => ready(F, 2), press: [[.1, 'interact'], [.94, 'interact']] },
  { ...grip, name: 'counter', about: 'the free arm cuts and another fist guards the rear', size: '156x111', secs: 1.24,
    set(F) { ready(F, 0); F.crowd(6); const f = F.foe('husk', -14, -3); f.ai.aware = true; F.foe('husk', 27, 0); }, press: [[.22, 's0', .8]] },
  { ...grip, name: 'stones', about: 'a loose stone from the floor past the ear and out', size: '164x116', secs: 2.2,
    set(F) { ready(F, 3); const f = F.foe('husk', 52, 0); f.ai.aware = true; }, press: [[.08, 'interact'], [.76, 'go', 0, -1], [.97, 'go']] },
  { ...grip, name: 'hiding', about: 'Penn makes for the far side of a pillar', size: '146x112', secs: 1.85,
    set(F) { ready(F, 1, 'seat'); const d = F.D; window.__edHeavy.pillar(F.ED.L, d.x - 9, d.y - 14, F.a); F.foe('husk', 46, 0).ai.aware = true; },
    press: [[.05, 'interact'], [.76, 'go', 0, -1], [.95, 'go']] },
  { ...grip, name: 'home', about: 'into the light of a waking waystone', size: '148x124', secs: 1.04, look: F => [(F.h.x + F.D.x) / 2, (F.h.y + F.D.y) / 2, 19],
    set(F) { ready(F, 0); const [x, y] = F.way(41); Object.assign(F.ED.L.exit, { x: F.h.x + x, y: F.h.y + y, open: true }); },
    press: [[.03, 'go', 1, 0], [.52, 'go']] },
  { ...grip, name: 'pursuit', about: 'the red arc means there is time for a blow', size: '166x122', secs: 2.3, frames: 16,
    set(F) { floor(F, 1, 'seat'); const f = F.foe('husk', 35, 3); f.ai.aware = true; F.D.grace = 0; }, press: [] },
  { ...grip, name: 'fall', about: 'one blow, two falls and back to the shoulder', secs: 2.05, frames: 16, press: [],
    set(F) { ready(F, 0); F.god(false); F.h.inv = 0; F.fell = F.took = false; F.attacker = F.foe('husk', 23, 0); },
    each(F, t) {
      if (!F.fell && t > .14) { F.fell = true; F.X.dealDamage(F.h, { src: F.attacker, el: 'phys', var: 0, amount: 1, kb: 0, knockdown: true }); }
      if (t > .45 && !F.took && !F.D.carrier && F.X.hands.useOf(F.h) === F.D.use) { F.took = true; F.press('interact'); }
    } },
  { ...grip, name: 'recover', about: 'a strike frees Penn from the captor, then a hand under the knee', secs: 1.7, frames: 16, press: [[.04, 's0']],
    set(F) {
      floor(F, 1, 'seat'); const m = F.foe('husk', 34, 2); m.ai.aware = true; F.D.grace = 0; F.took = false;
      if (F.until(() => m.act?.mode === 'run', 3) < 0) throw new Error('The captor missed Penn');
      F.h.aim = F.h.facing = Math.atan2(m.y - F.h.y, m.x - F.h.x);
    },
    each(F, t) {
      const d = F.D, h = F.h;
      if (t > .32 && !F.took && !d.hunter) {
        // A quill can free Penn further away than a sword can reach. Take the missing step.
        if (F.X.hands.useOf(h) !== d.use) F.go(d.x - h.x, d.y - h.y);
        else { F.go(); if (t > .45) { F.took = true; F.press('interact'); } }
      }
      if (t > 1.6 && d.carrier !== h) throw new Error('Penn was left behind after the strike');
    } },
  { ...grip, name: 'keeper', about: 'set Kitt down at the oak, the fuse is taken care of', size: '168x120', at: 'depth-8', secs: 2.46,
    set(F) {
      F.quiet().god();
      const L = F.ED.L, t = L.BWD.find(t => t.kind === 'BWD_door'), at = n => window.__edTimber.at(t, n);
      F.ED.foes = F.ED.foes.filter(m => t.q.foes.includes(m)); F.a = t.a + Math.PI; F.put(...at(24));
      if (L.RSC) { L.RSC.done = true; L.RSC.person.hidden = true; }
      const [x, y] = at(13); F.D = window.__edDelvers.free(L, 4, F.h, { x, y, facing: t.a }); F.tick(4).press('interact');
      if (F.until(() => F.D.phase === 'walk', 2) < 0) throw new Error('Kitt missed the lift');
      F.centre = [...at(1), 12]; F.tick(12);
    }, look: F => F.centre, press: [[.08, 'interact'], [.79, 'go', 0, -1], [1.06, 'go']] }
];
