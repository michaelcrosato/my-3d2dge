// The light in his left hand (src/emberdeep/48a-hands-a.js, 2): a lantern off its post in the dark. He takes it on the run and it takes nothing from him: he runs, rolls, strikes and casts with it. Whatever comes into its circle is Exposed,
// wherever he goes; it burns down as he goes, fills up by a post that is lit, lights a cold one it passes. A short press sets it down, on its own bare post if he stands by that; held and let go it flies to where he aims and breaks into
// a pool of fire that lights the place as it burns. A heavy blow knocks it from his hand, still burning; a light one does not. Spent or broken, its post has another after a while, a cold one. His death, his leaving and the level's end lay it down.
import { game, check, note, done, tap } from './lib.mjs';

const TAU = Math.PI * 2, G = await game({ depth: 11, keep: true, draw: 8 }), { X, ED } = G, Q = G.page.window.__edLight, h = G.h, far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y); ED.foes.length = 0; X.DEV.god = false;
const posts = G.L.things.filter(t => t.kind === 'MKB_lantern'), lamp = p => p.HNA_l, room = p => [0, 1, 2, 3, 4, 5, 6, 7].every(k => X.botWalkable(G.L, p.x + Math.cos(k * TAU / 8) * 60, p.y + Math.sin(k * TAU / 8) * 60)), alone = p => Math.min(...posts.filter(q => q !== p).map(q => far(p, q)));
const P = posts.filter(room).sort((a, b) => alone(b) - alone(a))[0] || posts.sort((a, b) => alone(b) - alone(a))[0], t = lamp(P), cold = () => { for (const p of posts) p.fuel = 0; }, by = async p => { G.hand(h); G.put(h, p.x - 11, p.y + 5); await G.step(3); }, use = () => X.hands.useOf(h);
check(posts.length > 8 && posts.every(p => lamp(p) && lamp(p).st === 3), 'every post in the dark has a lantern that can be had', [posts.length, posts.filter(p => !lamp(p)).length]);

// ---------- taken, and carried ----------
cold(); await by(P); check(!use() || use().thing !== t, 'a cold one is offered to nobody', use() && use().text); P.fuel = 1; await G.step(3); check(use() === t.use && /Take/.test(use().text(h)), 'a lit one is'); await tap(G, h); G.push(h, 1, 0); const x0 = h.x; await G.step(20);
check(h.HNA_l === t && t.st === 1 && !h.act && h.x - x0 > 6 && P.fuel === 0, 'he has it as he runs on, and the post is bare and dark', [t.st, h.act && h.act.name, h.x - x0, P.fuel]);
{ let bad = null, was = null; const at = () => { const f = Q.flameAt(t), q = h.rig.hand('L'), r = [f[0] - h.x, f[1] - h.y, f[2]], jump = was ? Math.hypot(r[0] - was[0], r[1] - was[1], r[2] - was[2]) : 0; was = r; if (Math.hypot(f[0] - q[0], f[1] - q[1]) > 7 || q[2] - f[2] < 1 || q[2] - f[2] > 11 || jump > 4) bad = bad || [t.t, f.map(Math.round), q.map(Math.round), jump]; }; await G.step(60, () => { if (t.grab <= 0) at(); });
  check(!bad && h.rigState.off === 'postlamp', 'it hangs from his left hand from the moment it is off the post: never out of his belt, never in a leap', [bad, h.rigState.off]); } G.push(h, 0, 0);
P.onHit({ src: h, amount: 5, tags: ['melee'], ang: 0 }); check(P.fuel === 0, 'a blow at a bare post lights nothing'); let blows = 0; X.BUS.on('strike', () => blows++, 'level'); await tap(G, h, 's0', 60); G.press(h, 'dodge'); G.push(h, 1, 0); await G.step(10); const rolls = h.dodgeT > 0; G.push(h, 0, 0); await G.step(50); check(blows > 0 && rolls && h.HNA_l === t, 'he strikes and rolls with it', [blows, rolls]);
{ const m = G.foe('husk', h.x + 50, h.y, { hp: 1e4 }), n = G.foe('husk', h.x - 50, h.y + 8, { hp: 1e4 }), [ox, oy] = G.find((x, y) => X.botWalkable(G.L, x, y) && X.botWalkable(G.L, x - 40, y) && Math.hypot(x - h.x, y - h.y) > 260 && [G.L.exit, G.L.start, ...ED.L.torches].every(q => Math.hypot(q.x - x, q.y - y) > 170)), out = G.foe('husk', ox, oy, { hp: 1e4 }); await G.step(24); check(m.MKB_lx >= .5 && n.st.vuln && m.st.vuln && !out.st.vuln, 'who stands in its circle is Exposed, who does not is not', [m.MKB_lx, n.MKB_lx, out.MKB_lx]); G.put(h, ox - 40, oy); await G.step(30); check(out.st.vuln && !(m.MKB_lx >= .5), 'and it goes with him', [out.MKB_lx, m.MKB_lx]); ED.foes.length = 0; }
{ const f0 = t.fuel; await G.step(240); const a = f0 - t.fuel; check(Math.abs(a - 2 / X.TUNE.lanternBurn) < .01, 'it burns down as he goes', a); const p2 = posts.find(p => p !== P && X.botWalkable(G.L, p.x - 9, p.y + 4)); t.fuel = .5; p2.fuel = 0; G.put(h, p2.x - 9, p2.y + 4); await G.step(30); check(p2.fuel > .8, 'a cold post he passes catches from it', p2.fuel); await G.step(60); check(t.fuel > .7, 'and by a lit one it fills up', t.fuel); }

// ---------- set down, hung back ----------
{ const [x, y] = G.open(4); cold(); G.put(h, x, y); t.fuel = .6; await G.step(4); await tap(G, h); await G.step(40); check(t.st === 0 && !h.HNA_l && far(t, h) < 16 && X.botWalkable(G.L, t.x, t.y) && t.fuel > .5, 'a short press sets it down beside him, burning', [t.st, far(t, h), t.fuel]); await G.step(4); check(use() === t.use, 'and it can be taken again'); await tap(G, h); await G.step(20); check(h.HNA_l === t, 'by the next press'); }
{ await by(P); check(use() === t.use, 'by its own bare post'); await tap(G, h); await G.step(60); check(t.st === 3 && P.fuel > .4 && !h.HNA_l, 'it is hung back, with what is left in it', [t.st, P.fuel]); }

// ---------- thrown ----------
{
  await by(P); await tap(G, h); await G.step(20); const [x, y] = G.open(4); G.put(h, x - 30, y); h.bot.input.aimAt = [x + 34, y]; const m = G.foe('husk', x + 34, y, { hp: 1e4 }); await G.step(30); let cocked = 0, legs = 0; const xs = h.x; await tap(G, h, 'interact', 40, () => { h.bot.input.aimAt = [x + 34, y]; if (h.rigState.hnaLamp > 1.9) cocked++; }); await G.until(() => t.st !== 2 && t.st !== 1, 120); await G.step(6);
  check(cocked > 10 && t.st === 4 && m.hp < m.maxHp && ED.fx.some(f => f.kind === 'area' && f.el === 'fire' && far(f, m) < 20), 'held and let go it flies at whom he aims at, and breaks into a pool of fire', [cocked, t.st, m.hp / m.maxHp]); await G.step(60); check(m.MKB_lx > .5, 'and that lights the place', m.MKB_lx); const hp = m.hp; G.put(m, x + 34, y); await G.step(120); check(m.hp < hp, 'it burns who stands in it');
  ED.foes.length = 0; await G.step(120 * 19); check(t.st === 3 && P.fuel === 0, 'its post has another by then, a cold one', [t.st, P.fuel]);
}

// ---------- knocked from his hand ----------
{
  P.fuel = 1; await by(P); await tap(G, h); await G.step(20); const [x, y] = G.open(4); G.put(h, x, y); await G.step(4); const foe = G.foe('husk', x + 14, y, { hp: 1e4 }); h.inv = 0; h.hp = h.maxHp; X.dealDamage ? X.dealDamage(h, { src: foe, amount: h.maxHp * .04, el: 'phys', ang: Math.PI, tags: [] }) : 0; await G.step(10); const light = h.HNA_l === t; h.inv = 0; h.hp = h.maxHp; X.dealDamage(h, { src: foe, amount: h.maxHp * .4, el: 'phys', ang: Math.PI, tags: [], crit: false }); await G.step(2); const off = !h.HNA_l; await G.step(90);
  check(light && off && t.st === 0 && t.fuel > .5 && far(t, h) > 6 && X.botWalkable(G.L, t.x, t.y), 'a light blow does not, a heavy one knocks it out of his hand: it lies further off, still burning', [light, off, t.st, t.fuel, far(t, h)]); ED.foes.length = 0;
}

// ---------- where it ends ----------
{
  h.hp = h.maxHp; h.alive = true; G.put(h, t.x - 8, t.y); G.hand(h); await G.step(4); await tap(G, h); await G.step(20); check(h.HNA_l === t, 'picked up off the floor'); t.fuel = .004; await G.step(60); check(t.st === 4 && !h.HNA_l && !h.rigState.off, 'burnt out it is gone from his hand', [t.st, h.rigState.off]);
  P.fuel = 1; t.back = .01; await G.step(6); P.fuel = 1; await by(P); await tap(G, h); await G.step(20); const had = h.HNA_l === t; X.game.go('level', { depth: 11 }, { fade: 0 }); await G.step(12); check(had && !h.HNA_l, 'and with the level it is gone', [had]);
  // home by the portal with one in his hand, and back
  const q = X.ED.L.things.find(o => o.kind === 'HNA_light' && o.what === 'lantern' && X.botWalkable(ED.L, o.home.x + 11, o.home.y)); q.home.fuel = 1; ED.foes.length = 0; G.put(h, q.home.x + 11, q.home.y); await G.step(3); await tap(G, h); await G.step(20); const his = h.HNA_l === q, L1 = ED.L; X.saveGame();
  L1.portal = { x: h.x, y: h.y, t: 1 }; await G.until(() => ED.mode === 'town', 400); await G.step(30); const home = ED.mode, none = !h.HNA_l && !(h.rigState || {}).off, S = ED.savedLevel; X.game.go('level', { resume: S }, { fade: 0 }); await G.step(30); ED.foes.length = 0;
  check(his && home === 'town' && none && ED.L === L1 && q.st === 0 && q.fuel > .8, 'he goes home by the portal without it, and it burns on the floor there when he comes back', [his, home, none, ED.L === L1, q.st, q.fuel]); G.put(h, q.x - 8, q.y); await G.step(4); await tap(G, h); await G.step(20); check(h.HNA_l === q && !G.errs().length, 'and is his again by the button', [q.st, G.errs()[0]]);
}
{ const Z = await game({ depth: 11, keep: true, draw: 0, search: '?moves=off' }); check(!Z.L.things.some(q => q.kind === 'HNA_light') && !Z.X.hands.uses().length, 'with the moves off there is none of it'); }
done();
