// The struggle, the slam, the crawler and the two mouths of the mimic. Go on to a new take while
// still held: neither the two bodies nor a movement setting may follow.
import { game, check, done } from './lib.mjs';

for (const [who, view] of [['wanderer', 'iso'], ['codex', 'topdown'], ['dan', 'side']]) {
  const G = await game({ at: 'gallery/moves/hug', search: '?character=' + who + '&view=' + view, draw: 0, keep: true });
  const { X, h, ED } = G, { GAL, TUNE } = X, errors = [], survivors = [];
  const away = () => G.page.window.__edHold.HLD.pairs.size;
  Object.assign(TUNE, { rideGrip: 0, holdTime: 0, exeLife: 0, clingTime: 0 });
  for (const [id, required, secs] of [
    ['jaws', ['seized:jaws', 'freed:force'], 4.5], ['jaws', ['seized:jaws', 'down'], 5.5],
    ['hug', ['seized:hug', 'freed:force'], 4.5], ['hug', ['seized:hug', 'down'], 5.5],
    ['clings', ['seized:back', 'dodge'], 3.5], ['bitten', ['TRS_boot', 'TRS_bitten', 'down'], 3],
    ['tongue', ['caught', 'dodge'], 3], ['ride', ['mounted', 'leaptOff'], 7],
    ['buck', ['mounted', 'thrownOff'], 9], ['last-ride', ['mounted', 'execute:ride'], 6]
  ]) {
    X.galOpen('moves', id); if (!GAL.i) { errors.push(id); continue; }
    X.galReset(); const m = GAL.mon, saw = new Set();
    for (const ev of ['mounted', 'leaptOff', 'thrownOff', 'seized', 'freed', 'execute', 'dodge']) G.hear(ev, e => {
      if (e.h === h) saw.add(ev + (e.how || e.why ? ':' + (e.how || e.why) : ''));
    });
    await G.step(Math.ceil(120 * secs), () => {
      if (h.act) saw.add(h.act.name);
      if (m?.ai?.got === h) saw.add('caught');
      if (required.every(k => saw.has(k))) return false;
    });
    if (!required.every(k => saw.has(k))) errors.push([id, [...saw]]);
    X.galOpen('poses', 'idle'); X.galReset(); await G.step(2);
    if (away() || ED.foes.length || h.act || h.z || h.dodgeT > 0) survivors.push(id);
  }
  check(!errors.length && !survivors.length, who + ' takes every hold, breaks free and can leave halfway through', { errors, survivors });
  check(!TUNE.rideGrip && !TUNE.holdTime && !TUNE.exeLife && !TUNE.clingTime, who + ' keeps the original settings');
}
done();
