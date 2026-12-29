// A Brute's arms, and its back (src/emberdeep/34a-holds.js), for tools/move-film.mjs. The hug: its arms open, it lunges, he is squeezed and slammed down; the same torn open by his presses; broken by a friend's
// blow; rolled out from under. Look at: do its arms go round him and not through him, are his feet off the floor, does each press show, does he land where the slam puts him, on open floor. The ride: does it go where he leans, does the arrow
// point one way alone, is the key over it to be read, is its hand the last there is to see of it in the fire.
// Usage: node tools/move-film.mjs holds [--only hug] [--hero codex,dan] [--view iso,topdown] [--sides 4]
let m = null;
/** him in the middle of open floor, `far` of it free ahead of him. Turned (--sides): that way, wherever there is floor for it; else whichever way there is most */
const lane = (F, far) => {
  const L = F.ED.L, own = F.a; F.clear(); F.open(5); const x0 = F.h.x, y0 = F.h.y;
  for (let r = 0; r < 100; r++) for (let k = 0; k < 16; k++) {
    const a = F.turned ? own : Math.PI / 4 * (k % 8), x = x0 + Math.cos(k * 1.7) * r * 5, y = y0 + Math.sin(k * 1.7) * r * 5; let ok = true;
    for (let d = -34; d <= far && ok; d += 6) for (const s of [-18, 0, 18]) { const px = x + Math.cos(a) * d - Math.sin(a) * s, py = y + Math.sin(a) * d + Math.cos(a) * s; if (!F.X.botWalkable(L, px, py) || (L.things || []).some(t => !t.dead && t.solid && Math.hypot(t.x - px, t.y - py) < 12)) ok = false; }
    if (ok) { F.a = a; F.put(x, y, a); return; }
  }
  throw new Error('no floor so long' + (F.turned ? ' that way' : ''));
};
/** him so many cells of open floor before a floor of that tag, looking at it, or as many as there are */
const shore = (F, tag, n) => {
  const L = F.ED.L, M = L.map; F.clear(); for (; n > 2; n--) for (let cy = 2; cy < M.h - 2; cy++) for (let cx = 2; cx < M.w - 2; cx++) if (M.floorTags[cy * M.w + cx] === tag) for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
    let ok = M.floorTags[(cy + dy) * M.w + cx + dx] === tag; for (let k = 1; k <= n + 1 && ok; k++) for (const s of k > 1 ? [-1, 0, 1] : [0]) { const x = (cx - dx * k - dy * s + .5) * 16, y = (cy - dy * k + dx * s + .5) * 16; if (!F.X.botWalkable(L, x, y) || L.things.some(t => !t.dead && t.solid && Math.hypot(t.x - x, t.y - y) < 14)) { ok = false; break; } }
    if (ok) { F.a = Math.atan2(dy, dx); F.put((cx - dx * n + .5) * 16, (cy - dy * n + .5) * 16, F.a); return; }
  }
  throw new Error('no ' + tag + ' with floor enough before it');
};
const brute = (F, ahead, right = 0) => { const b = F.foe('brute', ahead, right, { mind: true, hp: 900 }), a = b.ai; b.hp = b.maxHp = 900; F.ED.L.t = 99; a.slamCd = a.chargeCd = a.heftCd = 99; a.hugCd = 0; return b; };
const mid = (F, up = 18) => [(F.h.x + m.x) / 2, (F.h.y + m.y) / 2, up];
const mash = (from, to, every = .13) => { const out = []; for (let t = from, i = 0; t < to; t += every, i++) out.push([+t.toFixed(3), i % 2 ? 's0' : 'dodge']); return out; };
const hug = (name, about, o) => Object.assign({ name, about, at: 'depth-1', size: '150x154', secs: 3.1, frames: 16, set(F) { lane(F, 60); m = brute(F, 34); F.tick(1); if (o && o.from) { F.tick(Math.round(o.from * 60)); F.zero(); } }, look: F => mid(F, 27), numbers: F => ({ gap: Math.hypot(m.x - F.h.x, m.y - F.h.y), z: F.h.z }) }, o);
/** a Brute dazed by a wall, a pack of its own before it, and he climbs it: steer: [[from, ahead, right], ...] the stick */
const PACK = [[44, 26], [52, 14], [58, 30], [70, 0], [76, 12], [80, -12], [92, 4], [96, -8]];
const ride = (name, about, o = {}) => Object.assign({ name, about, at: 'depth-10', size: '180x150', secs: 5, frames: 20, set(F) { if (o.before) { F.clear(); F.before(...o.before); } else if (o.tag) shore(F, ...o.tag); else lane(F, 150); m = brute(F, 26); m.ai.hugCd = 99; m.facing = F.a; m.hp = m.maxHp = o.hp || 900; for (const [a, s] of o.pack || PACK) F.foe('husk', a, s, { hp: 60 }); if (o.keg) { F.keg(o.keg); F.keg(o.keg + 8, 9); F.keg(o.keg + 7, -10); } if (o.knees) { m.maxHp = 900; m.hp = 60; m.reelT = F.X.game.time + 20; } else window.__edHold.dazed(m, 9); F.tick(20); if (o.from) { const does = (t, what, a) => F.at(t, () => (F[what] ? F[what](...F.way(...a)) : F.press(what))); F.zero(); for (const [t, what, ...a] of o.press) if (t <= o.from) does(t, what, a); F.tick(Math.round(o.from * 60)); if (o.grip) for (const p of window.__edHold.HLD.pairs) p.E0.grip = o.grip; F.zero(); for (const [t, what, ...a] of o.press) if (t > o.from) does(t - o.from, what, a); } }, look: F => [m.x, m.y, 20], numbers: F => ({ v: Math.hypot(m.vx, m.vy), z: F.h.z }) }, o, o.from ? { press: [] } : null);
export default [
  { name: 'second-back', about: 'A blow through half life. The key again, half a second later, keeps him up', at: 'depth-6', size: '200x196', secs: 1.92, frames: 10,
    set(F) {
      lane(F, 118); m = brute(F, 26); m.ai.hugCd = 99; m.facing = F.a; m.armor = 0;
      for (const [a, b] of PACK) F.foe('husk', a, b, { hp: 60 });
      F.tick(8);
    },
    each(F, t) { if (t >= .14 && !F.hitBrute) { F.hitBrute = true; F.X.dealDamage(m, { src: F.h, amount: 820, el: 'phys', crit: false, var: 0, kb: 0 }); }
      if (t > 1.3 && t < 1.4 && F.h.act?.name !== 'HLD_rides') throw Error('He did not keep his seat'); },
    press: [[.51, 'interact'], [1.01, 'interact']], look: F => mid(F, 30), numbers: F => ({ hp: m.hp, z: F.h.z }) },
  ride('ride', 'up on a dazed Brute, through its own pack', { press: [[.1, 'interact'], [.6, 'go', 1, 0]] }),
  ride('thrown', 'he does nothing, and its third lurch throws him', { press: [[.1, 'interact']], pack: [[60, 20], [66, -16]], secs: 7, frames: 28 }),
  ride('pit', 'he runs it to the brink, it teeters, he leaps', { at: 'depth-3', before: ['pit', 92], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0], [1.75, 'go', 0, 1], [1.78, 'dodge'], [2, 'go']], secs: 3.4 }),
  ride('over', 'and he stays on it: it goes over, and he has the lip', { at: 'depth-3', before: ['pit', 92], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0]], secs: 4.4, look: F => [F.h.x, F.h.y, 14] }),
  ride('seat', 'how he sits up there: at a walk, at a run, leaning, stabbing', { at: 'depth-1', pack: [], press: [[.1, 'interact'], [1.5, 'go', 1, 0], [2.2, 's0'], [3.1, 'go', 0, 1]], secs: 4.4, frames: 20, size: '130x130' }),
  ride('up', 'up onto it, closely', { at: 'depth-1', pack: [], press: [[.05, 'interact']], from: .04, secs: .96, frames: 16, size: '130x130' }),
  ride('off', 'off it by his own leap, closely', { at: 'depth-1', pack: [], press: [[.05, 'interact'], [1.02, 'go', 0, 1], [1.05, 'dodge'], [1.3, 'go']], from: 1, secs: 1.4, frames: 20, size: '150x130', look: F => [F.h.x, F.h.y, 18] }),
  ride('fall', 'thrown, closely', { at: 'depth-1', pack: [], press: [[.05, 'interact']], from: 1, secs: 2.1, frames: 24, size: '150x140', look: F => [F.h.x, F.h.y, 18], grip: .3 }),
  ride('stab', 'his blade into its neck, closely', { at: 'depth-1', pack: [], press: [[.1, 'interact'], [1.06, 's0']], from: .85, secs: .9, frames: 16, size: '110x110' }),
  ride('fists', 'its fists, closely', { press: [[.1, 'interact'], [.6, 'go', 1, 0]], from: 1.65, secs: 1.4, frames: 24, size: '150x130' }),
  ride('brink', 'the end of it, closely', { at: 'depth-3', before: ['pit', 92], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0]], from: 1.9, secs: 2, frames: 24, size: '130x130', look: F => [F.h.x, F.h.y, 14] }),
  ride('lava', 'into the fire: he leaps clear, it does not', { at: 'depth-5', tag: ['lava', 5], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0], [1.75, 'go', -1, 0], [1.8, 'dodge'], [2.1, 'go']], secs: 3.4 }),
  ...[['burns', 'into the fire, closely: to its waist, its chest, its chin, and its hand the last of it', 'depth-5', 'lava'], ['drowns', 'the same in deep water', 'depth-14', 'deep']].map(([name, about, at, tag]) => ride(name, about, { at, tag: [tag, 5], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0], [1.75, 'go', -1, 0], [1.8, 'dodge'], [2, 'go']], from: 1.72, secs: 1.8, frames: 24, size: '130x120', still: true, look: () => [m.x, m.y, 20] })),
  ride('bridge', 'off the side of a rope bridge: it teeters on the planks, he leaps back along them, it goes', { at: 'depth-3', size: '210x170', secs: 3.6, frames: 24, look: null, still: true, set(F) {
    const D = window.__edEdge, B = D.bridges().filter(b => b.S.len > 60).sort((a, b) => a.side - b.side || b.S.len - a.S.len)[0], S = B.S, p = D.point(S, S.len / 2 - 14, 0), q = D.point(S, S.len / 2 + 8, 0), a = Math.atan2(S.uy, S.ux); F.clear(); F.a = a; F.put(p[0], p[1], a); m = brute(F, 22); m.x = q[0]; m.y = q[1]; m.ai.hugCd = 99; m.facing = a; window.__edHold.dazed(m, 9); F.tick(20); F.zero();
  }, press: [[.1, 'interact'], [.9, 'go', 0, 1], [1.62, 'go', -1, 0], [1.66, 'dodge'], [1.95, 'go']] }),
  ride('wall', 'into a wall with him on it', { at: 'depth-5', before: ['wall', 92], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0]], secs: 3.4 }),
  ride('walled', 'he leaps, and it goes into the wall alone: dazed', { at: 'depth-5', before: ['wall', 92], pack: [], press: [[.1, 'interact'], [.6, 'go', 1, 0], [1.42, 'go', 0, 1], [1.45, 'dodge'], [1.7, 'go']], secs: 3.4 }),
  ride('keg', 'into powder kegs: he is off it before they go', { at: 'depth-1', keg: 92, pack: [[96, 14], [104, -12]], press: [[.1, 'interact'], [.6, 'go', 1, 0], [1.6, 'go', -1, 0], [1.62, 'dodge'], [1.9, 'go']], secs: 3.4 }),
  ride('leap', 'he leaps off it to the side, and it runs on', { press: [[.1, 'interact'], [.6, 'go', 1, 0], [1.75, 'go', 0, 1], [1.8, 'dodge'], [2.1, 'go']], pack: [], secs: 3.6 }),
  ride('stabbed', 'three stabs, and the last one fells it', { at: 'depth-1', press: [[.1, 'interact'], [1.2, 's0'], [2.75, 's0'], [4.1, 's0']], pack: [[60, 20], [66, -16]], hp: 26, secs: 6, frames: 24 }),
  ride('knees', 'on its knees: the key says a tap ends it, and held on it takes him up', { at: 'depth-1', knees: true, pack: [], press: [[1.35, 'interact', .5]], secs: 2.8, frames: 28, size: '110x120' }),
  ride('felled', 'and a tap', { at: 'depth-1', knees: true, pack: [], press: [[.4, 'interact']], secs: 2.4, frames: 24, size: '120x120' }),
  hug('hug', 'a Brute takes him in its arms, and slams him down'),
  hug('held', 'in its arms, and he does nothing: it wrings him, closely', { from: .95, secs: 1.3, frames: 20, size: '90x100' }),
  hug('free', 'and he tears himself out', { press: mash(1, 2.4), secs: 2.8 }),
  hug('rolled', 'he rolls out from under it: its arms shut on nothing', { press: [[.62, 'go', 0, 1], [.64, 'dodge'], [.9, 'go']], secs: 1.8 })
];
