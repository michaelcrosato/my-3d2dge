// The step and the blade (src/emberdeep/24b-step-and-blade.js) among whom they are made for, for tools/move-film.mjs: the moves alone are names of MOV.stage (step_back,
// over_wall, wall_flip, slide, dash_cut, third_on, third_off, rise_sweep, riposte, dive, plunge). Look at: does the eye find him in the press, does each foe he goes through
// go its own way, is he where the move says when it is over.
// Usage: node tools/move-film.mjs step [--only flip_over] [--hero wanderer]
const swing = F => F.ED.foes.find(m => m.atk && m.atk.phase === 'wind' && m.atk.u > .4);
/** ice with a long way ahead: him at its near end (the stage finds it, and what it begins there is let go) */
const onIce = F => { F.clear(); F.stage('slide'); const h = F.h, a = h.act.face, x = h.x, y = h.y; F.a = a; F.put(x, y, a); F.ED.fx.length = 0; };
export default [
  { name: 'flip_over', about: 'at a tall wall with four at his back, a roll into it', at: 'depth-1', secs: 1.15, size: '150x130',
    set(F) { F.clear().before('wall', 22); for (const [d, r] of [[-20, -9], [-26, 10], [-40, 0], [-46, 16]]) F.foe('husk', d, r); F.tick(12); }, press: [[.05, 'go', 1, 0], [.06, 'dodge'], [.4, 'go']] },
  { name: 'flip_cut', about: 'the same, and his attack pressed in the air', at: 'depth-1', secs: 1.3, size: '150x130',
    set(F) { F.clear().before('wall', 22); for (const [d, r] of [[-20, -9], [-26, 10], [-40, 0], [-46, 16]]) F.foe('husk', d, r); F.tick(12); }, press: [[.05, 'go', 1, 0], [.06, 'dodge'], [.3, 's0'], [.4, 'go']] },
  { name: 'pins', about: 'a roll on the ice, five in his way', at: 'depth-6', secs: 1.1, size: '190x140',
    set(F) { onIce(F); for (let i = 0; i < 5; i++) F.foe('husk', 34 + i * 20, i % 2 ? 6 : -6); F.tick(12); }, press: [[.05, 'go', 1, 0], [.06, 'dodge'], [.5, 'go']] },
  { name: 'vault_away', about: 'over a low wall from three behind him', at: 'depth-1', secs: .85, size: '150x120',
    set(F) { F.clear().before('low', 26); for (const [d, r] of [[-20, 0], [-28, 14], [-28, -14]]) F.foe('husk', d, r); F.tick(12); }, press: [[.05, 'go', 1, 0], [.06, 'dodge'], [.6, 'go']] },
  { name: 'answer', about: 'a step back out of a blow, and the lunge at the one who struck', at: 'depth-1', secs: 2, size: '150x120',
    set(F) { F.clear().open(5).god(); F.foe('husk', 24, 0, { mind: true, hp: 60 }); F.foe('husk', 34, 22); F.until(() => swing(F), 6); }, each(F, t) { if (!F.gone && swing(F) && swing(F).atk.u > .8) { F.gone = t; F.press('dodge'); } if (F.gone && t > F.gone + .3 && !F.struck) { F.struck = true; F.press('s0'); } } },
  { name: 'thrust_through', about: 'the third blow with the stick toward them', at: 'depth-1', secs: 1.5, size: '150x120',
    set(F) { F.clear().open(5); F.foe('husk', 24, 0); F.foe('husk', 38, 4); F.foe('husk', 26, 20); F.tick(12); }, press: [[.05, 's0'], [.35, 's0'], [.62, 'go', 1, 0], [.64, 's0'], [.75, 'go']] },
  { name: 'parting', about: 'the third blow with the stick away from them', at: 'depth-1', secs: 1.5, size: '150x120',
    set(F) { F.clear().open(5); F.foe('husk', 24, 0); F.foe('husk', 26, -16); F.foe('husk', 26, 18); F.tick(12); }, press: [[.05, 's0'], [.35, 's0'], [.62, 'go', -1, 0], [.64, 's0'], [.75, 'go']] },
  { name: 'reaped', about: 'out of a sprint, low through a row', at: 'depth-1', secs: 1.1, size: '170x120',
    set(F) { F.clear().open(5); for (let i = 0; i < 3; i++) F.foe('husk', 26 + i * 14, i % 2 ? 5 : -5); F.go(...F.way(1)); F.tick(2); F.put(F.h.x, F.h.y); Object.assign(F.h.STB_go, { k: 1, t: 9, on: true }); }, press: [[.02, 's0'], [.1, 'go']] },
  { name: 'clear_run', about: 'a sprint, at its top', at: 'town', secs: .7, size: '120x100',
    set(F) { F.go(...F.way(1)); F.tick(3); Object.assign(F.h.STB_go, { k: 1, t: 9, on: true }); F.tick(12); } },
  { name: 'up_swinging', about: 'knocked flat among four, a skill pressed as he lies', at: 'depth-1', secs: 1.5, size: '150x120',
    set(F) { F.clear().open(5); for (const [d, r] of [[20, 0], [-18, 6], [2, 20], [4, -20]]) F.foe('husk', d, r); F.h.inv = 0; F.X.dealDamage(F.h, { src: F.ED.foes[0], amount: 1, el: 'phys', kb: 60, knockdown: true, ang: F.a + 3 }); F.tick(6); }, press: [[.05, 's1']] }
];
