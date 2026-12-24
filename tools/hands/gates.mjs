// Gates and how they open (src/emberdeep/48d-gates.js): a grate heaved up by hand (a tap takes him under it, held he bears it for whoever comes with him, a roll or a blow lets it fall), from either side, by each of the three; one let
// fall on foes lays them flat and is his doing, and only puts a hero aside; a lever, by hand and by any blow; a plate and what weighs on it; a windlass and what hangs from it. What a sealed door asks for: tools/hands/deeds.mjs; two
// copies of a shared world: gates-wire.mjs.
import { game, tap, check, near, note, done } from './lib.mjs';

const T = 16;
/** the page with that hero, and what this suite needs of it */
const stage = async who => {
const G = await game({ depth: 4, search: '?character=' + who }), { X, ED, h, L } = G, K = G.page.window.__edGates, [ox, oy] = G.open(4), cx = Math.floor(ox / T), cy = Math.floor(oy / T), heard = [];
for (const ev of ['opened', 'pulled', 'crashed', 'turned']) X.BUS.on(ev, e => heard.push([ev, e.what || e.into, e.how, (e.by || e.h) === ED.hero]), 'global');
/** a grate in open floor: its room to the north (N) or the west (W) */
const gate = (side = 'N', o = {}) => { G.clear(); heard.length = 0; h.act = null; h.hp = h.maxHp; h.inv = 0; const cells = side === 'N' || side === 'S' ? [[cx, cy], [cx + 1, cy]] : [[cx, cy], [cx, cy + 1]]; for (const [a, b] of cells) X.hands.changeFloor(L, [{ cx: a, cy: b, block: false }], { force: true, paint: false }); return K.gate(L, cells, side, o); };
const walk = t => t.cells.every(([a, b]) => X.botWalkable(L, (a + .5) * T, (b + .5) * T)), stand = (t, s, d = 15, a = 0) => G.put(h, t.x + t.out[0] * d * s + t.out[1] * a, t.y + t.out[1] * d * s + t.out[0] * a, Math.atan2(-t.out[1] * s, -t.out[0] * s)), I = () => G.hand(h);
return { G, X, ED, h, L, K, ox, oy, heard, gate, walk, stand, I }; };
const { G, X, ED, h, L, K, ox, oy, heard, gate, walk, stand, I } = await stage('wanderer');

console.log('1. shut and up');
for (const side of ['N', 'W', 'S', 'E']) {
  const t = gate(side); check(K.shut(t) && !walk(t), `one with its room to the ${side} bars its cells`, t.shut); K.opens(t); let n = 0, free = -1; await G.step(200, i => { if (walk(t) && free < 0) { free = i; n = t.z; } }); check(free > 0 && n >= K.GAT.man && t.z === K.GAT.top && walk(t), 'it goes up, and is free once there is room for a head', [free, n, t.z]);
  K.drops(t, h); await G.step(90); check(t.z === 0 && K.shut(t) && !walk(t) && heard.some(e => e[0] === 'crashed' && e[3]), 'let go it falls, bars them again, and is told as his', [t.z, heard]);
}

console.log('2. a tap: under it, from both sides, all three');
for (const who of ['wanderer', 'codex', 'dan']) {
  const S = who === 'wanderer' ? { G, X, h, K, gate, stand, walk, heard, I, L } : await stage(who), u = S.h;
  for (const side of ['N', 'W']) for (const s of [1, -1]) { const t = S.gate(side); S.stand(t, s); await S.G.step(3); const o = S.X.hands.useOf(u); check(!!o && o.thing === t, `${who}, its room to the ${side}, ${s > 0 ? 'from the hall' : 'from within'}: it is offered`, !!o); S.I(); await tap(S.G, u, 'interact'); let up = 0, k = 0; const n = await S.G.until(() => { up = Math.max(up, t.z); k++; return !u.act && k > 5; }, 260);
    check(n > 0 && n < 130 && S.K.side(t, u) * s < -8 && up > 20 && S.X.botWalkable(S.L, u.x, u.y), `he is under it and out behind in ${(n / 120).toFixed(2)} s`, [n, S.K.side(t, u), up]); await S.G.step(60); check(t.z === 0 && S.K.shut(t) && !S.walk(t) && u.hp === u.maxHp, 'and it has fallen shut behind him', [t.z, u.hp]); check(S.heard.some(e => e[0] === 'opened' && e[1] === 'gate' && e[2] === 'hand' && e[3]), 'told as his', S.heard); }
}

console.log('3. held');
{ const t = gate('N'); stand(t, 1); await G.step(3); I(); G.hold(h, 'interact'); await G.step(160); check(t.z > 20 && walk(t) && h.act && h.act.name === 'GAT_heave', 'he stands with it over his head, and the way is free', [t.z, h.act && h.act.name]); await G.step(400); check(t.z > 20 && walk(t), 'and bears it for as long as he holds', t.z); G.hold(h, 'interact', false); await G.step(80); check(K.side(t, h) < -8 && t.z < 20, 'let go he slips under it himself', [K.side(t, h), t.z]); await G.step(40); check(K.shut(t), 'and it is shut', t.z); }
{ const t = gate('N'); stand(t, 1); await G.step(3); I(); G.hold(h, 'interact'); let borne = 0; await G.step(2400, i => { if (h.act && t.z > 20) borne = i; }); G.hold(h, 'interact', false); check(near(borne / 120, K.GAT.hold + K.GAT.lift, .9) && !h.act, `his knees give after ${(borne / 120).toFixed(1)} s`, borne); }
{ const t = gate('N'); stand(t, 1); await G.step(3); I(); G.hold(h, 'interact'); await G.step(140); h.inv = 0; X.dealDamage(h, { src: null, amount: 12, el: 'phys', kb: 160, ang: 0, knockdown: true }); G.hold(h, 'interact', false); await G.step(120); check(K.shut(t) && t.z === 0 && Math.abs(K.side(t, h)) > 8, 'thrown off his feet he has let it go, and is not under it', [t.z, K.side(t, h)]); }
{ const t = gate('N'); stand(t, 1); await G.step(3); I(); G.hold(h, 'interact'); await G.step(140); G.push(h, 0, 1); await tap(G, h, 'dodge'); G.push(h, 0, 0); G.hold(h, 'interact', false); await G.step(120); check(K.shut(t) && Math.abs(K.side(t, h)) > 8, 'a roll lets it fall too', [t.z, K.side(t, h)]); }

console.log('4. on whoever is under it');
{ const t = gate('N', { up: true }), hit = []; G.hear('hit', e => hit.push([e.tgt, e.src === h, ((e.hit && e.hit.tags) || []).includes('gate')])); stand(t, 1, 60); const a = G.foe('skeleton', t.x - 7, t.y, { hp: 4000 }), b = G.foe('husk', t.x + 8, t.y - 2, { hp: 4000 }), c = G.foe('husk', t.x, t.y + 34, { hp: 4000 }); await G.step(20); const hp = [a, b, c].map(m => m.hp); K.drops(t, h); let flat = 0; await G.step(70, () => { if (a.act && a.act.rank >= 3 && b.act) flat++; });
  check(a.hp < hp[0] && b.hp < hp[1] && c.hp === hp[2], 'who stands under it is struck, who does not is not', [hp, a.hp, b.hp, c.hp]); check(flat > 5, 'and laid on the floor', [flat, a.act && a.act.name]); check(hit.filter(q => q[2]).length === 2 && hit.every(q => q[1]), 'by him who let it fall, once each', hit.map(q => q.slice(1))); check([a, b].every(m => Math.abs(K.side(t, m)) > 4) && K.shut(t), 'and it is shut with nobody in it', [a, b].map(m => K.side(t, m))); }
{ const t = gate('N', { up: true }); stand(t, 1, 2); h.inv = 0; await G.step(10); K.drops(t, null); await G.step(60); check(h.hp === h.maxHp && Math.abs(K.side(t, h)) > 8 && K.shut(t), 'a hero is only put out from under it', [h.maxHp - h.hp, K.side(t, h)]); }
{ const t = gate('N'), m = G.foe('husk', t.x, t.y + 14, { mind: true }); stand(t, -1, 60); h.inv = 1e9; await G.step(500); check(K.shut(t) && t.z === 0 && !(Math.abs(K.side(t, m)) < 4), 'no monster has one up', [t.z, K.side(t, m)]); }

console.log('5. a lever, a plate, a windlass');
{ const t = gate('N'), did = [], v = K.lever(L, t.x + 40, t.y + 26, 0, { back: true, does: (q, on) => { did.push(on); if (on) K.opens(t, q); else K.drops(t, q); } }); G.put(h, v.x - 14, v.y, 0); await G.step(3); check(X.hands.useOf(h) && X.hands.useOf(h).thing === v, 'a lever is offered', 0); I(); await tap(G, h, 'interact'); await G.step(110); check(did.join() === 'true' && v.st === 1 && t.z === K.GAT.top && heard.some(e => e[0] === 'pulled' && e[1] === 'lever' && e[3]), 'thrown, its gate is up, and it is told', [did, t.z, heard]); await tap(G, h, 'interact'); await G.step(90); check(did.join() === 'true,false' && K.shut(t), 'and back', [did, t.z]);
  G.put(h, v.x - 15, v.y, 0); h.aim = h.facing = 0; I(); const b = h.bot; if (b) b.input.aimAt = [v.x, v.y]; await tap(G, h, 's0'); await G.step(100); check(did.length === 3 && t.to === 1, 'a blow throws it as well', did); }
{ const t = gate('N'), v = K.lever(L, t.x + 40, t.y + 26, 0, { does: () => {} }); G.put(h, v.x - 14, v.y, 0); await G.step(2); I(); await tap(G, h, 'interact'); await G.step(60); check(v.st === 1 && !(X.hands.useOf(h) && X.hands.useOf(h).thing === v), 'one that goes one way is offered once', v.st); }
{ const t = gate('N'), p = K.plate(L, t.x - 30, t.y + 34, t); G.put(h, p.x, p.y, 0); await G.step(90); check(p.st === 1 && t.z === K.GAT.top && heard.some(e => e[0] === 'opened' && e[2] === 'plate' && e[3]), 'he stands on the plate, and it is up', [p.st, t.z, heard]); G.put(h, p.x + 40, p.y, 0); await G.step(16); const kept = p.st; await G.step(60); check(kept === 1 && p.st === 0 && K.shut(t), 'he steps off, and a moment later it falls', [kept, p.st, t.z]);
  const m = G.foe('husk', p.x, p.y, { hp: 10 }); await G.step(60); check(p.st === 1 && t.z > 20, 'a foe on it does as well', [p.st, t.z]); X.dealDamage(m, { src: h, amount: 99, el: 'phys', kb: 0, ang: 0 }); m.vx = m.vy = 0; await G.step(200); note(`slain there: ${Math.hypot(m.x - p.x, m.y - p.y).toFixed(1)} off it, the plate ${p.st ? 'down' : 'up'}`);
  m.x = p.x; m.y = p.y; m.z = 0; await G.step(60); const lies = p.st; await G.step(120 * 22); check(lies === 1 && p.st === 1 && !m.gone && t.z > 20, 'a body laid on it holds it for good, however long the slain lie elsewhere', [lies, p.st, !!m.gone, t.z]); G.clear(); }
{ const t = gate('N'), p = K.plate(L, t.x - 30, t.y + 34, t); G.put(h, p.x + 60, p.y, 0); G.thing('keg', p.x, p.y); await G.step(70); check(p.st === 1 && t.z > 20, 'a keg set down on it holds it', [p.st, t.z]); await G.step(300); check(p.st === 1 && walk(t), 'for as long as it lies there', p.st); }
{ let k = 0, back = 0; const w = K.windlass(L, ox + 40, oy + 30, Math.PI, { text: 'chamber.prompt.gibbet', step: (dt, q) => { k = q; }, done: () => { back++; } }); G.clear; G.put(h, w.x - 20, w.y, 0); await G.step(3); check(X.hands.useOf(h) && X.hands.useOf(h).thing === w, 'a windlass is offered', 0); I(); G.hold(h, 'interact'); await G.step(100); const half = k; check(half > .3 && half < .7 && h.act && h.act.rig && h.act.rig.winch > 0, 'held it turns', [half, h.act && h.act.rig]); G.hold(h, 'interact', false); await G.step(60); check(k < half && k > 0 && !back, 'let go it runs back, slowly', [half, k]);
  G.hold(h, 'interact'); const n = await G.until(() => back > 0, 400); G.hold(h, 'interact', false); check(n > 0 && w.st === 1 && back === 1, `wound in, it is done once (${(n / 120).toFixed(2)} s more)`, [n, back]); await G.step(60); check(w.st === 1 && k === 1 && !(X.hands.useOf(h) && X.hands.useOf(h).thing === w), 'and stays so', [w.st, k]); w.use.dead = true; }

console.log('6. in every view');
{ let bad = ''; for (const v of ['iso', 'topdown', 'side']) { X.game.setView(v); for (const side of ['N', 'W', 'S', 'E']) { const t = gate(side); K.lever(L, t.x + 40, t.y + 26, 0, { to: [t.x, t.y], shines: true, does() {} }); K.plate(L, t.x - 30, t.y + 34, t); stand(t, 1, 30); K.opens(t); await G.step(50); if (X.game.errors.length && !bad) bad = v + ' ' + side; } } check(!bad, 'drawn without a fault', bad); X.game.setView('iso'); }
done();
