// node tools/move-film.mjs spring-court --hero wanderer --measure [--only balance] [--zoom 2 --size 172x156]
// Same approach and input timing in each view. Check the wrist under the shoulder on both springs, the boot
// on the safety vault, and the first running step after the pike. The tape is a ruler for three jump lengths.
const at = id => 'playground/yard/{hero}/new/' + id;
const mat = { at: at('tumbling'), size: '124x108', frames: 16 };
export default [
  { ...mat, name: 'front', about: 'a running handspring into a front pike', secs: 1.62,
    set(F) { F.go(1, 0).tick(18).press('dodge'); }, press: [[.32, 'jump']] },
  { ...mat, name: 'back', about: 'from a stand, a back handspring to a layout', secs: 1.79,
    press: [[0, 'dodge'], [.36, 'jump']] },
  { ...mat, name: 'balance', about: 'two hands fixed, legs together, split and straddle, release', secs: 2.2,
    set(F) { F.go(1, 0).tick(18); },
    press: [[0, 'dodge', 1.64], [.24, 'go'], [.6, 'go', 1, 0], [1.03, 'go', 0, 1], [1.45, 'go']] },
  ...['walk', 'run', 'sprint'].map((pace, i) => ({
    name: ['safety', 'speed', 'kong'][i], at: at('vault_run'), about: 'first horse at a ' + pace, secs: [.88, .7, .65][i], frames: 12,
    set(F) {
      F.go(1, 0); if (i !== 1) F.hold(pace);
      if (F.until(() => F.h.x >= F.PG.ground('springCourt').horses[0][0] - 15, 4) < 0) throw new Error('short of the horse');
      F.press('jump');
    }
  })),
  ...['tap', 'bound', 'sprint'].map((name, i) => ({
    name, at: at('bounds'), about: 'jump distance on the long tape', secs: i ? .86 : .62, frames: 12,
    set(F) { F.go(1, 0); if (i === 2) F.hold('sprint'); F.until(() => F.h.x >= 136, 3); F.hold('jump'); },
    each(F, t) { if (!i && t >= 2 / 60) F.hold('jump', false); }
  }))
];
