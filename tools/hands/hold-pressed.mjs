// A hold and a ride pressed the way people press (src/emberdeep/34a-holds.js), by the page's own keys, for each of the three heroes: in a Brute's arms with the attack held down from before (one press: he is slammed down), clicked eight
// times a second and with the way keys from side to side (out in a second), and by touch, whose assists do nothing for him; up on its shoulders with the attack held down (he stabs, and it throws him the sooner), clicked, or with the
// stick alone, by touch too, whose assists never stab for him. Whatever he presses, both are free after it and he is on his feet.
import { game, check, note, done } from './lib.mjs';

for (const hero of ['wanderer', 'codex', 'dan']) {
  const G = await game({ depth: 5, draw: 0, search: hero === 'wanderer' ? '' : '?character=' + hero }), { X, ED, h } = G, H = G.page.window.__edHold, I = X.game.input, [x, y] = G.open(6), key = (c, on = true) => G.page.key(on ? 'keydown' : 'keyup', c), act = q => (q.act && q.act.name) || null, now = () => X.game.time, pair = () => [...H.HLD.pairs][0], KEYS = ['KeyJ', 'KeyE', 'Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD'];
  const fresh = (d, o = {}) => { for (const k of KEYS) key(k, false); G.clear(); h.bot = null; h.act = null; h.slotQ = null; h.dodgeQ = 0; h.dodges = 2; h.cds = {}; h.st = {}; h.hp = h.maxHp; h.inv = 0; X.game.timeScale = 1; I.lastDevice = 'keyboard'; G.put(h, x, y, 0); const m = G.foe('brute', x + d, y, { mind: true, hp: 1e4, ...o }); Object.assign(m.ai, { slamCd: 1e9, chargeCd: 1e9, heftCd: 1e9, hugCd: 1e9 }); m.cool = 1e9; m.facing = Math.PI; return m; };
  const touch = on => { I.lastDevice = on ? 'touch' : 'keyboard'; };
  /** by the attack and the rest: what is pressed, step for step (t), from the moment it begins */
  const ways = { 'the attack held down': t => { if (!t) key('KeyJ'); }, 'eight clicks a second': t => { if (t % 15 === 0) key('KeyJ'); if (t % 15 === 7) key('KeyJ', false); }, 'the way keys, up and down by turns': t => { if (t % 40 === 0) { key('KeyS', false); key('KeyW'); } if (t % 40 === 20) { key('KeyW', false); key('KeyS'); } }, 'by touch, and nothing': () => touch(true) };

  console.log(hero + ': in its arms'); const out = {};
  for (const [what, press] of Object.entries(ways)) {
    const m = fresh(16), held = what === 'the attack held down'; if (held) { key('KeyJ'); await G.step(30); } h.inv = 0; H.takes(h, m, 'hug'); const p = pair(); if (!p) { check(false, `${what}: he is had`, act(h)); continue; } const a = now(); let end = -1, down = false; await G.until(() => p.shut, 60);
    await G.step(520, t => { press(t); if (p.out && end < 0) end = now() - a; if (act(h) === 'down') down = true; if (end >= 0) for (const k of KEYS) key(k, false); return h.act || m.act && m.act.name === 'hugs'; }); touch(false); out[what] = [p.out, +end.toFixed(2), down, act(h), h.z];
  }
  check(out['the attack held down'][0] === 'slam' && out['the attack held down'][2], 'the attack held down is one press: he is slammed down', out['the attack held down']); check(['eight clicks a second', 'the way keys, up and down by turns'].every(k => out[k][0] === 'free' && out[k][1] < 1.5 && !out[k][2]), 'clicked, or from side to side: he is out of it in time, on his feet', out); check(out['by touch, and nothing'][0] === 'slam', 'touch assists tear at nothing for him', out['by touch, and nothing']); check(Object.values(out).every(q => q[4] === 0), 'on the floor after each', out);

  console.log(hero + ': up on it'); const up = {};
  for (const [what, press] of Object.entries(ways)) {
    const m = fresh(24); m.facing = 0; H.dazed(m, 9); if (what === 'the attack held down') key('KeyJ'); await G.step(20); if (what.startsWith('by touch')) touch(true); await G.step(4); const hp = m.hp; key('KeyE'); await G.step(8, () => { if (what.startsWith('by touch')) touch(true); }); key('KeyE', false); const p = pair(); if (!p || act(h) !== 'HLD_rides') { check(false, `${what}: his key takes him up`, [act(h), h.HND_u && h.HND_u.id]); continue; } let stabs = 0, was = false; const a = now(); await G.until(() => p.E0.phase === 'on', 200); const hp1 = m.hp;
    await G.step(1500, t => { press(t); const s = p.E0.stabbed; if (s && !was) stabs++; was = s; return h.act && act(h) === 'HLD_rides'; }); for (const k of KEYS) key(k, false); const T = now() - a; await G.step(300, () => !!h.act); touch(false); up[what] = { stabs, lost: Math.round(hp1 - m.hp), time: +T.toFixed(1), by: p.off, act: act(h), z: h.z, ok: X.botWalkable(G.L, h.x, h.y) }; void hp;
  }
  const A = up['the attack held down'] || {}, C = up['eight clicks a second'] || {}, W = up['the way keys, up and down by turns'] || {}, T = up['by touch, and nothing'] || {}; check(A.stabs >= 2 && C.stabs >= 2 && A.lost > 0 && C.lost > 0, 'the attack held down or clicked: he stabs, more than once', up); check(W.stabs === 0 && T.stabs === 0, 'the way keys and touch assists stab for nobody', [W.stabs, T.stabs]); check([A, C, W, T].every(q => q.by === 'thrown' && q.time > 2.4 && q.time < 14), 'each ends thrown, in its time', up); check([A, C, W, T].every(q => q.act === null && q.z === 0 && q.ok) && H.HLD.pairs.size === 0, 'and is on his feet on open floor, nobody has anybody', up); note(`${hero}: ` + Object.entries(up).map(([k, q]) => `${k.split(',')[0]} ${q.time} s, ${q.stabs} stabs`).join('; ')); ED.foes.length = 0;
}
done();
