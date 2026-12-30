// A pack at rest starts up (src/emberdeep/33a-at-rest.js): each its own way, by how it was there and what lay by it, nobody left behind; within a second all of them are on their feet, awake, whole and with
// their weapons in hand, and fight as any pack does. One by the fire puts a boot into it: it flies his way and burns low from then on; one at the cards heaves the table over; a heap flies apart on the
// floor, a colony off its wall. The blow that finds one at rest, or not yet up, is worth half as much again, and no more than that. Whatever takes one of them out of it on the way leaves none of it on him.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 4 }), { X, ED } = G, R = G.page.window.__edRest, h = G.h, T = X.TUNE; h.maxHp = h.hp = 1e7; G.hand(h); await G.step(200);
const lay = (kind, id = 'husk', n = 6) => { G.clear(); ED.L.RST = null; const [x, y] = G.open(4), g = Array.from({ length: n }, (_, i) => X.spawnMonster(id, x + i, y, { instant: true, level: 1 })); for (const m of g) { m.pack = 77; m.hp = m.maxHp = 1e5; m.armed0 = m.rig && m.rig.o.weapon; m.glow0 = m.rig && m.rig.o.eyeGlow; } return R.lay(g, kind) ? R.of(ED.L).packs[0] : null; };
const away = (P, d = 150) => { let best = null; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, x = P.x + Math.cos(a) * d, y = P.y + Math.sin(a) * d; if (X.botWalkable(ED.L, x, y) && (!best || Math.random() < .3)) best = [x, y]; } G.put(h, ...(best || [P.x + d, P.y])); h.inv = 1e9; };
const KINDS = [['fire', 'husk'], ['fire', 'skeleton'], ['beds', 'bonethrower'], ['cards', 'knight'], ['wall', 'skeleton'], ['vigil', 'cultist'], ['heap', 'slime'], ['heap', 'crawler'], ['roost', 'bat']];

for (const [kind, id] of KINDS) {
  const P = lay(kind, id); if (!P) { if (kind === 'roost' || kind === 'wall') continue; check(false, `${kind} of ${id}s: a place for it`); continue; }
  const as = P.all.map(m => m.RST.as); away(P); await G.step(30); check(P.all.every(m => R.still(m)) && P.st === 0, `${kind} of ${id}s: at rest (${[...new Set(as)].join(' ')})`, [P.st, as]);
  if (kind === 'cards') { const t = P.table; G.put(h, t.x + 1, t.y + 1); await G.step(3); check(Math.hypot(h.x - t.x, h.y - t.y) > 8, 'cards: he does not walk through the table', Math.hypot(h.x - t.x, h.y - t.y)); away(P); P.lvl = 0; }
  const slept = P.all.filter(m => R.sleeps(m)); if (id === 'husk') check(slept.every(m => !m.rig.o.eyeGlow), `${kind}: whoever sleeps has no fire in his eyes`); P.at = [h.x, h.y, 14];
  let kicked = false, flipped = false, most = 0, high = 0, far = 0; const at = P.all.map(m => [m.x, m.y]), z0 = P.all.map(m => m.z); R.wakes(P, P.all.find(m => m.RST.as === 'watch') || P.all[0], h); const up = [];
  await G.step(170, i => { P.all.forEach((m, k) => { if (m.act && m.act.name === 'startles') { most = Math.max(most, i / 120); if (m.act.rig && m.act.rig.rstAs) (m.act.rig.rstAs === 'kick' ? kicked = true : flipped = true); } else if (up[k] === undefined) up[k] = i / 120; high = Math.max(high, (m.z || 0) - (m.arch.flies ? 99 : 0)); far = Math.max(far, Math.hypot(m.x - at[k][0], m.y - at[k][1])); }); });
  check(P.all.every(m => m.alive && !R.still(m) && !(m.act && m.act.name === 'startles') && m.ai.aware), `${kind} of ${id}s: all of them up and awake`, P.all.map(m => [m.act && m.act.name, m.ai.aware])); check(most < 1.02, `${kind} of ${id}s: within a second (${most.toFixed(2)} s)`, most);
  check(P.all.every(m => !m.rig || (m.rig.o.weapon === m.armed0 && m.rig.o.eyeGlow === m.glow0)), `${kind} of ${id}s: weapons in hand, eyes alight`, P.all.map(m => m.rig && [m.rig.o.weapon, m.armed0])); check(P.all.every(m => !(m.z > 0) || m.canFly || m.arch.flies || m.arch.ai === 'pouncer'), `${kind} of ${id}s: on their feet`, P.all.map(m => m.z));
  if (kind === 'fire') { check(kicked && P.fire.st === 2, `${kind} of ${id}s: one has kicked the fire, and it burns low`, [kicked, P.fire.st]); } if (kind === 'cards') check(flipped && P.table.gone && P.table.body.dead, 'cards: one has heaved the table over, and it is out of the way', [flipped, P.table.gone, P.table.body.dead]); if (kind === 'heap') check(high > 4 && far > 9, `heap of ${id}s: they fly apart`, [high, far]);
  await G.step(400); if (id !== 'cultist' && id !== 'bonethrower') check(P.all.some(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 100), `${kind} of ${id}s: and they come for him`, P.all.map(m => Math.round(Math.hypot(m.x - h.x, m.y - h.y))));
}

// ---------- each its own word ----------
{ const P = lay('fire', 'skeleton', 8); away(P); await G.step(20); const own = {}; R.wakes(P, P.all[0], h); await G.step(110, () => { P.all.forEach(m => { const a = m.act; if (a && a.name === 'startles' && a.u > 0) { const w = a.spec.wear.rig(m, a.u, a); for (const k in w) if (/^rst(Up|Arm|Sat|Rise|Kick|Flip|Cry)$/.test(k)) own[m.RST.as] = k; } }); });
  check(own.watch === 'rstCry' && own.dozes === 'rstSat' && ['tells', 'hears', 'plays', 'drinks'].filter(k => own[k]).every(k => own[k] === 'rstArm' || own[k] === 'rstKick') && Object.values(own).includes('rstKick'), 'the one on watch cries out, one off the floor shoves himself up, who sat by his blade snatches it, one kicks the fire', own); }

// ---------- the blow that finds them ----------
{ const worth = m => m.onBeforeHit({ src: h, tags: ['melee'] }, 100); let P = lay('beds'); away(P); await G.step(20); const m = P.all.find(q => q.RST.as === 'sleeps'), a = worth(m); check(P.st === 2, 'a blow on one that sleeps has them all up', P.st);
  await G.step(20); const n = P.all.find(q => q.act && q.act.name === 'startles' && q !== m), b = worth(n); await G.step(240); const c = worth(m); check(a === 100 * T.restHit && b === a && c === 100, `it is worth ${a / c} of one on its feet, and so is one on its way up`, [a, b, c]);
  P = lay('beds'); away(P); await G.step(20); const q = P.all.find(k => k.RST.as === 'sleeps'), x0 = q.x, y0 = q.y; X.dealDamage(q, { src: h, amount: 1, el: 'phys', kb: 200, ang: 0, tags: ['melee'] }); await G.step(40); check(Math.hypot(q.x - x0, q.y - y0) > 6, 'and it is thrown by it as any other', Math.hypot(q.x - x0, q.y - y0)); }

// ---------- a ward, a cry, a pull ----------
{ G.clear(); ED.L.RST = null; const [x, y] = G.open(4), g = Array.from({ length: 6 }, (_, i) => X.spawnMonster('husk', x + i, y, { instant: true, level: 1, affixes: ['shielded'] })); for (const m of g) m.pack = 77; R.lay(g, 'beds'); const P = R.of(ED.L).packs[0]; away(P, 120); await G.step(20); const m = P.all.find(q => q.RST.as === 'sleeps'), hp = m.hp, v = m.MON_sh.v; X.dealDamage(m, { src: h, amount: 1, el: 'phys', kb: 0, ang: 0, tags: ['proj'] });
  check(m.hp === hp && m.MON_sh.v < v && P.st === 2, 'a bolt that its ward takes whole has one that sleeps up all the same, and its pack', [hp - m.hp, v - m.MON_sh.v, P.st]); }
{ const slid = P => { const at = P.all.map(m => [m.x, m.y]); return () => Math.max(0, ...P.all.map((m, i) => (R.still(m) ? Math.hypot(m.x - at[i][0], m.y - at[i][1]) : 0))); }, eye = T.restEye; T.restEye = 1;
  let P = lay('beds'); away(P, 60); await G.step(10); let far = slid(P), most = 0; h.skills = Object.assign({}, h.skills, { warcry: { rank: 1, rune: null } }); h.slots[0] = 'warcry'; X.computeStats(h); h.act = null; h.cds = {}; const was = P.st, cries = X.useSlot(h, 0); await G.step(90, () => { most = Math.max(most, far()); }); check(cries && was === 0 && P.st === 2 && most < 6 && P.all.some(m => m.st.fear), 'a war cry has them up and running: nobody slides over the floor in his sleep', [cries, was, P.st, most]);
  P = lay('beds'); away(P, 150); await G.step(10); far = slid(P); most = 0; const m = P.all.find(q => q.RST.as === 'sleeps'); X.FX.pull({ team: 'hero', src: h, x: m.x + 34, y: m.y, r: 60, force: 290, dur: 1 }); await G.step(120, () => { most = Math.max(most, far()); }); check(P.st === 2 && most < 8, 'nor does one sleep on whom a rift has pulled from his blanket', [P.st, most]); T.restEye = eye; }

// A stun catches a boot on its way to the fire. The kick cannot wait for the stun to wear off.
// The pack has yet to stand up. The ambush still pays while they reel.
{
  const P = lay('fire', 'bonethrower', 6); away(P); await G.step(20); R.wakes(P, P.all[0], h); await G.step(18);
  const m = P.all.find(q => q.act?.rig?.rstAs === 'kick');
  const worth = () => m?.onBeforeHit({ src: h, tags: ['melee'] }, 100);
  check(m && m.act.u < .48 && P.fire.st === 1, 'one is about to kick the fire', [m?.act?.u, P.fire.st]);
  for (const q of P.all) q.st.stun = { t: 1 };
  await G.step(24);
  check(m && !m.act && m.st.stun && G.page.window.__edFoe.foeWears(m).dizzy > 0, 'the full stun owns the body instead of a paused kick', [m?.act?.name, m?.st.stun?.t]);
  check(!P.rose && worth() === 100 * T.restHit, 'a stunned pack is still caught in the ambush', [P.rose, worth()]);
  await G.step(168);
  check(P.rose && P.fire.st === 1 && worth() === 100 && P.all.every(q => !q.st.stun && q.act?.name !== 'startles'), 'all recover on their feet without a late kick', [P.rose, P.fire.st, worth()]);
}
// ---------- taken out of it on the way ----------
{ const P = lay('fire', 'skeleton', 6); away(P); await G.step(20); R.wakes(P, P.all[0], h); await G.step(12); const m = P.all.find(q => q.RST.laid && q.act && q.act.name === 'startles'); G.page.window.__edFoe.endFoeAct(m); await G.step(30); check(m && m.rig.o.weapon === m.armed0 && m.ai.aware, 'whose start is cut short has his blade in his hand all the same', m && [m.rig.o.weapon, m.ai.aware]); }
done();
