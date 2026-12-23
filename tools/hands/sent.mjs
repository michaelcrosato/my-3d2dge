// How a blow sends whom it slays, beside whom it leaves alive (src/emberdeep/30-foe-falls.js: FAL_throws, FAL_fells, foeSent): every skill of the three heroes is cast on a pack that lives through it, and each
// blow of it that is heavy (it shoves hard, sends up into the air, or says that it fells) is struck once more at one husk that lives through it and at one it slays. The slain one goes no less high, and no less
// far but for the game's own bound (a corpse flies no faster than 150, so that it comes down on the screen). And which skills lay a pack flat: each hero has some.
import { game, check, note, done } from './lib.mjs';

const seen = new Map(), fells = {};
for (const hero of ['wanderer', 'codex', 'dan']) {
  const G = await game({ depth: 1, draw: 0, search: '?character=' + hero }), X = G.X, h = G.h, [x, y] = G.open(5), mine = id => hero === 'codex' ? /^cx_/.test(id) : hero === 'dan' ? /^dan_/.test(id) : !/^(cx_|dan_)/.test(id); let on = null; fells[hero] = new Set();
  G.hear('hit', e => { const q = e.hit; if (!on || e.tgt.team !== 'foe' || !((q.up || 0) >= 60 || (q.kb || 0) >= 170 || q.fells)) return; const k = [on, q.el, Math.round(q.kb || 0), Math.round(q.up || 0), (q.tags || []).join('+'), q.fells || ''].join(' '); if (!seen.has(k)) seen.set(k, { el: q.el, kb: q.kb || 0, up: q.up || undefined, tags: (q.tags || []).slice(), fells: q.fells, pins: q.pins }); }); G.hear('felled', e => { if (on && e.m) fells[hero].add(on); });
  for (const id of Object.keys(X.REG.skills).filter(mine)) {
    on = null; G.clear(); G.put(h, x, y, 0); h.skills = Object.assign({}, h.skills, { [id]: { rank: 3, rune: null } }); h.slots[0] = id; h.level = 10; X.computeStats(h); Object.assign(h, { act: null, cds: {}, brood: 6, manuscript: 3 }); await G.step(10); on = id;
    for (const [a, b] of [[16, 0], [18, 12], [18, -12], [30, 6], [30, -8], [42, 0]]) G.foe('husk', x + a, y + b, { hp: 1e6 }).facing = Math.PI;
    let n = 0; const times = X.REG.skills[id].kind === 'basic' ? 4 : 1; await G.step(240, i => { if (i % 6 === 0 && n < times && !h.act) { h.aim = 0; h.tx = x + 30; h.ty = y; if (X.useSlot(h, 0)) n++; } h.inv = 9; h.aim = 0; h.tx = x + 30; h.ty = y; h.ember = h.maxEmber; });
  }
}
const G = await game({ depth: 1, draw: 0 }), X = G.X, h = G.h, [x, y] = G.open(5), out = [];
for (const [k, q] of seen) {
  const [lives, slain] = [[0, 0], [0, 0]].map((_, dies) => ({ dies, high: 0, far: 0 })), N = 2;
  for (const r of [lives, slain]) for (let n = 0; n < N; n++) { G.clear(); G.put(h, x - 70, y, 0); const m = G.foe('husk', x - 40, y, { hp: 1e6 }); m.facing = Math.PI + n * 1.7; if (r.dies) m.hp = 1; let z = 0; X.dealDamage(m, Object.assign({ src: h, amount: 5, ang: 0, crit: false, var: 0, statusChance: 0 }, q)); await G.step(150, () => { z = Math.max(z, m.z || 0); }); r.high += z / N; r.far += Math.hypot(m.x - x + 40, m.y - y) / N; }
  out.push([k, +lives.high.toFixed(0), +lives.far.toFixed(0), +slain.high.toFixed(0), +slain.far.toFixed(0)]);
}
note(`${out.length} heavy blows of ${new Set(out.map(o => o[0].split(' ')[0])).size} skills`); check(out.length > 14, 'the skills were cast', out.length);
check(out.every(o => o[3] >= o[1] * .85), 'nobody a blow slays goes less high than one it leaves alive', out.filter(o => o[3] < o[1] * .85));
check(out.every(o => o[4] >= Math.min(o[2] * .85, 88)), 'nor less far, up to where a corpse comes down on the screen', out.filter(o => o[4] < Math.min(o[2] * .85, 88)));
for (const [hero, want] of [['wanderer', ['leap', 'kick']], ['codex', ['cx_folio', 'cx_finale']], ['dan', ['dan_reap', 'dan_pounce']]]) check(want.every(id => fells[hero].has(id)), `${hero}: some of what he does lays a pack flat (${[...fells[hero]].join(', ')})`, want.filter(id => !fells[hero].has(id)));
done();
