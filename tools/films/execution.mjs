// The finishers (src/emberdeep/23-executions.js, 23a-finishers.js) for tools/move-film.mjs: the first, 'execution', is a tap of the use key on a husk on its knees, a leap away from him, two more bodies beside
// it, whichever finisher that calls for; the others are each finisher by its name, on the foe and in the place it is made for. Look at: does he take hold of it, is the blow where it stands, does its body go on
// from the blow by itself and lie as it was left, is neither ever hidden behind the other or the star of the blow; and with a roll as a kick lands (edge-rolled, boot-rolled), does the body go off all the same.
// Usage: node tools/move-film.mjs execution [--only wall] [--hero codex] [--view iso,topdown] [--sides 4] [--measure]
let m = null;
const KIND = { tread: 'slime', flip: 'crawler', swat: 'bat', punt: 'bloater', blind: 'eye', haul: 'burrower', fell: 'brute', silent: 'warden' };
/** him in the middle of open floor, `far` of it free ahead of him. Turned (--sides): that way, wherever there is floor for it; else whichever way there is most */
const lane = (F, far) => {
  const L = F.ED.L, own = F.a; F.clear(); F.open(5); const x0 = F.h.x, y0 = F.h.y;
  for (let r = 0; r < 100; r++) for (let k = 0; k < 16; k++) {
    const a = F.turned ? own : Math.PI / 4 * (k % 8), x = x0 + Math.cos(k * 1.7) * r * 5, y = y0 + Math.sin(k * 1.7) * r * 5; let ok = true;
    for (let d = -20; d <= far && ok; d += 6) for (const s of [-14, 0, 14]) { const px = x + Math.cos(a) * d - Math.sin(a) * s, py = y + Math.sin(a) * d + Math.cos(a) * s; if (!F.X.botWalkable(L, px, py) || (L.things || []).some(t => !t.dead && t.solid && Math.hypot(t.x - px, t.y - py) < 12)) ok = false; }
    if (ok) { F.a = a; F.put(x, y, a); return; }
  }
  throw new Error('no floor so long' + (F.turned ? ' that way' : ''));
};
const PLACE = { wall: ['wall', 'depth-1'], edge: ['pit', 'depth-3'] };
const one = (name, more = () => {}, kind) => ({ name: name + (kind ? '-' + kind : ''), about: 'finished: ' + name + (kind ? ', a ' + kind : ''), at: (PLACE[name] || [0, 'depth-1'])[1], size: '150x116', secs: 1.4, frames: 12,
  set(F) {
    const id = kind || KIND[name] || 'husk'; if (PLACE[name]) { F.clear(); F.before(PLACE[name][0], 40); m = F.foe(id, 22); } else { lane(F, 90); m = F.foe(id, name === 'silent' ? 18 : 24); }
    window.__edExe.EXE.force = name; F.ED.L.EXE_seen = new Set(); m.hp = m.maxHp * .1; m.reelT = F.game.time + 60; more(F, m); F.tick(45); if (name !== 'silent') m.reelT = F.game.time + 60;
  },
  press: [[.1, 'interact']], numbers: F => ({ gap: Math.hypot(m.x - F.h.x, m.y - F.h.y) }) });
const lies = (F, q) => { const A = window.__edFoe; A.REG.acts.film_lies = { id: 'film_lies', rank: 3, noMind: true, wear: { rig: () => ({ down: 1, lie: 'back' }) } }; q.lies = { lie: 'back' }; A.foeAct(q, { name: 'film_lies' }); };
/** the same, and he rolls off to his right as the blow lands: people do. Seen from where it stood */
let spot = null;
const rolls = (...w) => { const S = one(...w), set = S.set; return Object.assign(S, { set(F) { set(F); spot = [m.x, m.y, 10]; }, look: () => spot, name: S.name + '-rolled', about: S.about + ', and he rolls off as it lands', press: [[.1, 'interact'], [.54, 'go', 0, 1], [.56, 'dodge'], [.8, 'go']] }); };
export default [
  { name: 'execution', about: 'a husk on its knees is finished, two stand by', at: 'depth-1', size: '128x104', foes: [['husk', 27], ['husk', 38, 30], ['skeleton', 14, -34]], set(F) { m = F.ED.foes[0]; m.hp = 1; m.reelT = F.game.time + 9; F.tick(30); m.reelT = F.game.time + 9; }, press: [[.15, 'interact']], numbers: F => ({ gap: Math.hypot(m.x - F.h.x, m.y - F.h.y) }) },
  one('wall'), one('edge'), one('works', F => F.keg(74)), one('heads', F => { const q = F.foe('skeleton', 24, 16); q.hp = 1; q.reelT = F.game.time + 60; }), one('pin', lies), one('back', (F, q) => { q.facing = F.a; }), one('fell'), one('shatter', (F, q) => { q.st.freeze = { t: 9, p: 0 }; }),
  one('pierce'), one('cut', F => F.foe('husk', 22, 20)), one('boot', F => { for (const [a, s] of [[44, -5], [52, 6], [60, -1]]) F.foe('husk', a, s, { hp: 900 }); }), one('over'), one('leap'), one('silent', (F, q) => { q.reelT = 0; q.facing = F.a; q.alarmed = false; }),
  ...['folio', 'struck', 'pounce', 'feast'].map(n => one(n)),   // (Codex's: --hero codex; Dan's: --hero dan)
  one('tread'), one('flip'), one('swat', F => F.foe('husk', 60)), one('punt', F => F.foe('husk', 64)), one('blind'), one('haul'),
  one('boot', F => { for (const [a, s] of [[44, -5], [52, 6]]) F.foe('husk', a, s, { hp: 900 }); }, 'slime'), one('works', F => F.keg(74), 'slime'), one('edge', () => {}, 'slime'), one('boot', F => F.foe('husk', 50, 0, { hp: 900 }), 'crawler'),
  rolls('edge'), rolls('boot', F => { for (const [a, s] of [[44, -5], [52, 6], [60, -1]]) F.foe('husk', a, s, { hp: 900 }); })
];
