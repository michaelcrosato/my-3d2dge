// The line of light (src/emberdeep/58-way-down.js): whoever is gone and there again is drawn into it and out of it: Blink, the Echo, a monster or a boss that teleports, a rival back in versus. What must
// hold: Blink is as long as it was and nobody is left thin or unseen by it, whatever ends it; only a blink thins a monster (not the dark, not an illusion's shimmer); another screen has it the same; a
// rival's way back is the same for every hero.
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, ED } = G, D = X.DWN, h = G.h, [ox, oy] = G.open(5), view = X.game.view;

// ---- Blink ----
const blink = async (G, each) => { const { X, h } = G; h.skills.blink = { rank: 1, rune: null }; h.slots[1] = 'blink'; h.cds = {}; h.ember = 99; h.aim = h.facing = 0; const ok = X.useSlot(h, 1), a = h.act, thin = [], see = []; let n = 0; await G.step(200, () => { if (h.act !== a) return false; n++; thin.push(+(h.rigState && h.rigState.thin) || 0); const W = X.DWN.look(h, view); see.push(h.fade === 0 || (W && W.alpha === 0)); if (each) return each(n); }); return { ok, n, thin, see }; };
G.put(h, ox - 50, oy, 0); const b = await blink(G), gone = b.see.indexOf(true), back = b.see.lastIndexOf(true); check(b.ok && Math.max(...b.thin.slice(0, 12)) > .8 && gone > 4 && back < 26 && b.thin[gone - 2] > .5 && b.thin[back + 1] > .5 && b.thin.at(-1) === 0, `Blink draws him into it, and out of it at the other end (unseen for ${back - gone + 1} of ${b.n} steps)`, [gone, back, b.thin.slice(0, 40).map(v => +v.toFixed(2))]);
{ const O = await game({ depth: 1, draw: 0, search: '?moves=off' }), [x, y] = O.open(5); O.put(O.h, x - 50, y, 0); const o = await blink(O); check(o.n === b.n && Math.max(...o.thin) === 0 && near(O.h.x - x, h.x - ox, .01), `and is as long as without the moves, and as far (${b.n} steps)`, [o.n, b.n, O.h.x - x, h.x - ox]); }
for (const at of [6, 14, 21]) { G.put(h, ox - 50, oy, 0); await blink(G, n => { if (n === at) { h.act = null; return false; } }); await G.step(3); const W = D.look(h, view); if (!check(!(h.rigState.thin > 0) && h.fade === undefined && !(W && W.alpha === 0), `cut short after ${at} steps he is whole at once`, [h.rigState.thin, h.fade])) break; }

// ---- the Echo ----
{ G.put(h, ox, oy, 0); h.skills.echo = { rank: 1, rune: null }; h.slots[1] = 'echo'; h.cds = {}; h.ember = 99; X.useSlot(h, 1); let e = null; const at = []; await G.step(1300, () => { e = e || ED.allies.find(a => a.kind === 'echo'); if (!e) return; if (e.alive) at.push([e.t, e.thin]); else return false; });
  const first = at[0] && at[0][1], open = at.find(([t, k]) => k === 0), last = at.at(-1); check(first > .9 && open && open[0] < .4 && last[1] > .9 && at.filter(([t, k]) => k > 0).length < 100, 'the Echo opens out of it, and is drawn up into it at its end', [first, open, last]); G.clear(); ED.allies.length = 0; }

// ---- a monster's, and what is none ----
{ const m = G.foe('skeleton', ox + 40, oy), seen = []; check(D.thinOf(m) === 0, 'a monster stands there whole'); m.MON_bl = { t: 0, x: m.x, y: m.y, out: .22, in: .26, color: '#ff8a3a', moved: false, at: -1 }; m.fade = .25; check(near(D.thinOf(m), .75), 'one that blinks is as thin as its fade leaves it', D.thinOf(m)); m.MON_bl = null; m.MKB_fo = true; check(D.thinOf(m) === 0, 'not one the dark takes'); m.MKB_fo = undefined; check(D.thinOf(m) === 0, "nor an illusion's shimmer"); m.bosVanish = true; check(near(D.thinOf(m), .75), 'a boss that teleports is'); m.bosVanish = false; m.fade = undefined; m.alive = true; ED.foes.length = 0; }

// ---- a rival back in versus, and every hero's the same ----
{ const secs = []; for (const id of Object.keys(X.CHARACTERS)) { const q = X.newHero(id); ED.heroes[0] = ED.hero = q; G.hand(q); G.put(q, ox, oy, 0); D.appear(q); const a = q.act; let n = 0, w = 0; await G.step(200, () => { if (q.act !== a) return false; n++; if (q.rigState.thin > .9) w++; }); secs.push(n); check(a.name === 'dropin' && a.arrives && a.placed && w > 0 && near(q.x, ox) && near(q.y, oy) && q.z === 0, `${id} is there again out of it, on his spot`, [a.name, w, q.x - ox, q.y - oy]); }
  check(new Set(secs).size === 1 && secs[0] <= 76, `the same for each (${secs.join(', ')} steps)`, secs); }
done();
