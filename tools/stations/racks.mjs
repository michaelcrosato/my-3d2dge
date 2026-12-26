// The racks of the playground (src/emberdeep/93-playground.js, RACKS and THINGS; the hand's reach is the engine's, section 24): what is in no quick slot hangs on one at its station, and is taken there and
// hung back by hand. Every thing on every rack is gone through, so one that is added is held to this with nothing written here. What it holds, a line a case, each on a page of its own:
//   1. the ring's long rack at its address, for the three heroes
//   2. run at from eight sides, at his own size, half and double, and sprinted at, the use key on the first frame a thing's prompt shows: it is his within two seconds and a half. From where he cannot get to a
//      thing (the rake through its shed) nothing is offered
//   3. a weapon, and what goes on his left arm, is in the hand that takes it from the moment it is his, and in the hand that hangs it back until it is on its peg: never away at his hip or on his back, off its peg from where it stood,
//      and with no leap; and a blow pressed while his hand is at the peg has it at once
//   4. the attack button a tenth of a second after the use key, his hand still on its way: the press is not lost, it is the thing's own as soon as it is his
// Usage: node tools/build.mjs, then node tools/stations/racks.mjs   (or node tools/stations-test.mjs racks). Pictures: check-output/stations/arms-take.png, arms-back.png
import { station, check, every, done } from './lib.mjs';

const S = station('arms');
console.log('1. its address'); await S.stands();

/** in the page: each thing of each rack come at from eight sides, as far off as the floor goes; what came of the press. The steps go undrawn: only the rule is asked */
const fetch = (F, { size, sprint }) => {
  const P = F.PG, h = () => F.h, out = [], steps = (secs, f) => { for (let i = 0; i <= secs * 60; i++) { if (f && f()) return i / 60; F.game.advance(1 / 60); } return -1; };
  const room = (x, y, z) => F.map.standable(x, y, z, h().r, 3, h().h) && Math.abs(F.map.groundAt(x, y, h().r, z) - z) < 1 && !F.map.collide({ x, y, z, r: h().r, step: 3, h: h().h });
  for (const R of Object.values(P.racks)) for (const t of R.things) for (let from = 0; from < 360; from += 45) {
    const a = from * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); let d = 0; for (let q = 20; q <= 84; q += 4) if (room(t.x + c * q, t.y + s * q, R.z)) d = q; else if (d) break; if (!d) continue;   // (no floor to come from on that side)
    P.ready('sword'); steps(.1); F.put(t.x + c * d, t.y + s * d, a + Math.PI, R.z); steps(.1); F.hold('sprint', sprint);
    const w = { thing: t.id, from, size, sprint, gap: 0, took: -1 }; w.prompt = steps(2, () => { const x = t.x - h().x, y = t.y - h().y; w.gap = Math.hypot(x, y); F.go(x, y); return P.prompt === t.id || w.gap < 3; }); if (P.prompt !== t.id) w.prompt = -1;
    F.go().hold('sprint', false); if (w.prompt >= 0) { F.press('interact'); w.took = steps(2.5, () => P.inYard.ready === t.id); } out.push(w);
  }
  return out;
};
console.log('2. run at from every side, and pressed on the frame its prompt shows');
const W = (await S.visits([[1, false], [1, true], [.5, false], [2, false]].map(([size, sprint]) => [{ size }, fetch, { size, sprint }]))).flatMap(r => r || []), things = [...new Set(W.map(w => w.thing))];
every(W.filter(w => w.prompt >= 0), w => w.took >= 0, `what is offered he gets: ${things.join(', ')}`);
const seldom = things.flatMap(id => [[1, false], [1, true], [.5, false], [2, false]].map(([size, sprint]) => ({ thing: id, size, sprint, sides: W.filter(w => w.thing === id && w.size === size && w.sprint === sprint && w.prompt >= 0).length }))).filter(q => q.sides < 2);
check(!seldom.length, 'and each of them is offered, from two sides at the least', seldom);
const shed = W.filter(w => w.thing === 'rake' && w.from === 270); check(shed.length === 4 && shed.every(w => w.prompt < 0), 'the rake is not, through the shed it hangs on', shed);

/** in the page: a rack's weapon taken and hung back, drawn frame by frame: how far his hand is from it, how far its grip and its end go in a frame (in his own frame), and how far from its peg it is as it leaves it or comes to it */
const inHand = F => {
  const P = F.PG, V = F.E.V3, all = F.PG.make.THINGS, out = [];
  for (const id of Object.keys(all).filter(id => all[id].off && all[id].rack)) {   // (on his left arm: its grip, a shield's middle, off that hand; by the figure's own drawing of it, whose frame is G, t, f)
    const D = all[id], O = F.E.Humanoid.offs[D.off], draw = O.draw, thing = () => P.racks[D.rack].things.find(t => t.id === id), t = thing(), dome = O.kind === 'shield'; let got = null; O.draw = function (w) { if (w.rig === F.rig) got = { G: w.G, t: w.t, f: w.f, hand: w.rig.J.handL }; return draw.call(this, w); };
    for (const way of ['take', 'back']) {
      const w = { thing: id, way, frames: 0, off: 0, leap: 0, peg: 99, blow: 0 }; let last = null; F.put(t.x + 2, t.y + 15, -Math.PI / 2).tick(10); P.ready(way === 'take' ? 'sword' : id); F.tick(30).press('interact');
      for (let i = 0; i < 70; i++) { got = null; F.tick(1); if (!thing().his || !got) continue; const end = V.add(got.G, V.mul(dome ? got.f : got.t, dome ? 4 : O.length)), o = F.rig.worldOffset(got.G); w.frames++; w.off = Math.max(w.off, V.len(V.sub(got.hand, got.G)) - (dome ? 3.4 : 0)); if (last) w.leap = Math.max(w.leap, V.len(V.sub(got.G, last[0])), V.len(V.sub(end, last[1]))); last = [got.G, end]; if (way === 'back' || w.frames === 1) w.peg = Math.hypot(F.rig.x + o[0] - t.x, F.rig.y + o[1] - t.y); }
      out.push(w);
    }
    O.draw = draw;
  }
  for (const id of Object.keys(all).filter(id => all[id].weapon && all[id].rack)) {
    const D = all[id], weapon = F.E.Humanoid.weapons[D.weapon], draw = weapon.draw, thing = () => P.racks[D.rack].things.find(t => t.id === id), t = thing(), peg = [t.x, t.y, t.z + (D.hilt || 0)], long = typeof weapon.length === 'function' ? weapon.length(F.rig) : weapon.length; let got = null;
    weapon.draw = function (w) { if (w.rig === F.rig) got = { grip: w.J.handR, d: w.J.bladeDir, hand: w.rig.J.handR }; return draw.call(this, w); };
    for (const way of D.strain ? ['back'] : ['take', 'back']) {   // (one that is strained out of where it stands has another way into his hand: tools/stations/farm-work.mjs)
      const w = { thing: id, way, frames: 0, off: 0, leap: 0, peg: 99, blow: 0 }; let last = null; F.put(t.x + 2, t.y + 15, -Math.PI / 2).tick(10); P.ready(way === 'take' ? 'sword' : id); F.tick(30).press('interact');
      for (let i = 0; i < 70; i++) {
        got = null; F.tick(1); if (!thing().his || !got) continue; const q = V.sub(got.hand, got.grip), l = V.dot(q, got.d), end = V.add(got.grip, V.mul(got.d, long)), o = F.rig.worldOffset(got.grip); w.frames++;
        w.off = Math.max(w.off, Math.hypot(V.len(V.sub(q, V.mul(got.d, l))), Math.max(0, -2 - l, l - long))); if (last) w.leap = Math.max(w.leap, V.len(V.sub(got.grip, last[0])), V.len(V.sub(end, last[1]))); last = [got.grip, end];
        if (way === 'back' || w.frames === 1) w.peg = Math.hypot(F.rig.x + o[0] - peg[0], F.rig.y + o[1] - peg[1], F.rig.z + o[2] - peg[2]);
      }
      if (way === 'take' && D.cuts) { P.ready('sword'); F.tick(30).press('interact'); F.until(() => thing().his, 2); F.press('attack'); for (let i = 0; i < 20; i++) { got = null; F.tick(1); if (i > 3 && got) w.blow = Math.max(w.blow, V.len(V.sub(got.hand, got.grip)), 20 * V.len(V.sub(got.d, F.rig.J.bladeDir))); } if (!P.inYard.blade) w.blow = 99; F.tick(60); }   // (how far it is from where the blow has it, its grip or its way)
      out.push(w);
    }
    weapon.draw = draw;
  }
  return out;
};
console.log('3. in his hand');
const H = await S.visit({ paints: 1 }, inHand);
every(H || [], w => w.frames > 10 && w.off < 1.5, `a weapon is in the hand that takes it, and in the one that hangs it back, and so is what goes on his left arm: ${[...new Set((H || []).map(w => w.thing))].join(', ')}`);
every(H || [], w => w.peg < 3 && w.leap < 11, 'off its peg from where it stood and onto it again, with no leap on the way');   // (its end comes round half a turn in a fifth of a second)
every((H || []).filter(w => w.way === 'take'), w => w.blow < 1, 'and a blow pressed with his hand at the peg has it at once');
/** in the page: the attack button early, at each thing it does something with (a cut, a press of its own, an aim): when that comes, and with what */
const early = F => Object.entries(F.PG.make.THINGS).filter(([, D]) => D.rack && !D.strain && (D.cuts || D.press || D.aim)).map(([id, D]) => {
  const P = F.PG, R = P.racks[D.rack], t = R.things.find(t => t.id === id), press = D.press, out = { thing: id, at: -1, his: null }; let n = 0; if (press) D.press = function (...a) { n++; return press.apply(this, a); };
  const a = [R.facing, R.facing + Math.PI].find(a => Math.abs(F.map.groundAt(t.x + Math.cos(a) * 13, t.y + Math.sin(a) * 13, 5, R.z) - R.z) < 1);   // (before it: the side that has the rack's own ground)
  P.ready('sword'); F.put(t.x + Math.cos(a) * 13, t.y + Math.sin(a) * 13, a + Math.PI, R.z).tick(30).press('interact').tick(6).press('attack');   // (on the ring's sand what cuts strikes the engine's blows: h.blow)
  for (let i = 0; i < 60 && out.at < 0; i++) { F.tick(1); if (D.cuts ? P.inYard.blade.busy || F.h.blow : D.press ? n : F.h.aiming) { out.at = i / 60; out.his = P.inYard.ready; } } F.tick(60); F.until(() => !F.act, 3); if (press) D.press = press; return out;
});
console.log('4. pressed early');
every(await S.visit({}, early) || [], w => w.at >= 0 && w.at < .35 && w.his === w.thing, 'an attack pressed on the way to a thing is that thing\'s, as soon as it is his');
await S.visit({}, F => { const t = F.PG.racks.arms.things[0]; F.put(t.x + 2, t.y + 15, -Math.PI / 2).tick(20).press('interact').strip('take', .84, { n: 12, w: 72, h: 72 }); F.tick(40).press('interact').strip('back', .84, { n: 12, w: 72, h: 72 }); });
done();
