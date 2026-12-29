// The powers in 41a-hand-powers.js, through the actions. A finisher at a wall, a throw through eight, both parries,
// over a wall and off one (a cut asked for in the air and a shot on landing), a lid split open and a Brute ridden.
// Damage is the wearer's, once, on the right beat. The companion file hand-words.mjs exercises the seven deep rolls.
import { game, check, tap, done, near } from './lib.mjs';
const G = await game({ depth: 1, draw: 0 }), { X, ED, page } = G, W = page.window, M = G.L.map, [x, y] = G.open(5), events = [], key = (code, on = true) => page.key(on ? 'keydown' : 'keyup', code);
const heroes = ['wanderer', 'codex', 'dan'];
if (!check(['stonebound', 'slingfire', 'prismguard', 'wingshear', 'frostlock', 'dreadrider'].every(k => X.REG.powers[k]?.hands), 'the six named powers belong to the moves')) done();
let h = G.h;
for (const name of ['execute', 'dodge', 'strike', 'hit', 'kill', 'finished', 'hurled', 'crashed', 'vaulted', 'parried', 'opened', 'mounted']) {
  G.hear(name, e => events.push({ name, e, t: X.game.time, z: h.z, a: h.act?.name }));
}
const heard = name => events.filter(q => q.name === name), powers = () => heard('hit').filter(q => q.e.hit.cx && q.e.src === h);
const wear = (slot, power) => { const it = X.makeItem({ slot, rarity: 0, ilvl: 1 }); it.rarity = 3; it.power = power; X.equip(h, it, slot); };
function reset(id, slot, power) {
  G.clear(); ED.hero = ED.heroes[0] = h = X.newHero(id); G.hand(h); G.put(h, x, y, 0);
  h.bot.input.aimAt = [x + 100, y]; h.inv = 0; h.cds = {}; h.ember = h.maxEmber;
  wear(slot, power); events.length = 0;
}
const foe = (d, r = 0, kind = 'husk') => G.foe(kind, x + d, y + r, { hp: 900 });
const weak = d => { const m = foe(d); m.hp = 12; m.reelT = X.game.time + 20; return m; };
const wall = (d, cell) => { for (let k = -1; k <= 1; k++) M.set(Math.floor(x / 16) + d, Math.floor(y / 16) + k, cell); };
const learn = id => { W.__edArts.learn(h, id); h.ART_new = null; h.slots[2] = id; };

// A wave is stopped at a wall. Wait until he is clear of the last inch of one, and send it back out of a crash.
{
  reset('wanderer', 'boots', 'cx.vaulted.wave.void.2'); wall(0, 3); G.put(h, x - 26, y, 0); const m = foe(58);
  await G.step(6); G.push(h, 1, 0); G.press(h, 'dodge'); await G.step(2); G.push(h, 0, 0); await G.step(105);
  const [q] = heard('vaulted');
  check(q && !M.solidAt(q.e.x, q.e.y) && q.z > 0 && powers().some(t => t.e.tgt === m), 'a ground wave off a vault clears the wall and hits the foe beyond', [q?.e.x - x, q?.z, m.hp]); wall(0, 0);
}
{
  reset('wanderer', 'legs', 'cx.crashed.wave.frost.2'); wall(3, 1); const m = foe(-20), thrown = weak(16);
  await G.step(5); W.__edFoe.flingFoe(thrown, { by: h, ang: 0, speed: 240, up: 42 }); await G.step(96);
  check(heard('crashed').some(q => q.e.into === 'wall') && powers().some(t => t.e.tgt === m), 'a ground wave from a crash at the wall comes back into the room', [heard('crashed').map(q => q.e.into), m.hp]); wall(3, 0);
}
{
  reset('wanderer', 'gloves', 'slingfire'); wear('ring', 'cx.hurled.ground.void.2'); G.put(h, x - 34, y, 0);
  const eye = foe(-20, 0, 'eye'), m = foe(36, 23); await G.step(4);
  W.__edThrow.fling(h, eye, { to: [x + 34, y] }); const down = await G.until(() => eye.act?.name === 'bowled', 100);
  const releases = ED.fx.filter(f => f.hit?.cx && f.el === 'void'), bursts = powers().filter(q => q.e.tgt === m && q.e.hit.el === 'fire');
  check(down > 0 && eye.alive && releases.length === 1 && bursts.length === 1, 'the eye rolls on from the fire without counting a second throw', [down, releases.length, bursts.length]);
}
for (const id of heroes) {
  reset(id, 'legs', 'stonebound'); h.bot = null; wall(-3, 1);
  const m = weak(-24); m.facing = 0; h.facing = h.aim = Math.PI; h.dodges = 0; h.dodgeRe = X.TUNE.dodgeRecharge;
  await G.step(12); key('KeyE'); await G.step(6); key('KeyE', false);
  const up = await G.until(() => !!h.act?.x, 80);
  check(up >= 0 && !heard('finished').length && !h.dodges, id + ' gets nothing for the wind-up', [up, h.dodges]);
  const landed = await G.until(() => heard('finished').length > 0, 200), [old] = heard('execute'), [told] = heard('finished');
  check(landed > 0 && told.e.h === h && told.e.m === m && told.e.kind === 'finish' && told.e.how === 'wall' && old.t === told.t && old.e.how === 'wall' && h.dodges === h.maxDodge, id + ' gets every roll back at the wall on the blow itself', [landed, told?.e.how, h.dodges]);
  key('Space'); await G.step(7); key('Space', false); await G.step(68); wall(-3, 0);
  check(heard('dodge').length === 1 && !m.alive && heard('finished').length === 1 && heard('execute').length === 1, id + ' spends a roll at once without repeating either event', [m.alive, h.dodges]);

  reset(id, 'gloves', 'slingfire'); G.put(h, x - 34, y, 0); h.bot = null;
  const thrown = weak(-12), pack = [[40, 0], [50, 9], [50, -9], [62, 0], [38, 18], [38, -18], [56, 24], [56, -24]].map(p => foe(...p));
  await G.step(22); key('KeyE'); const top = await G.until(() => h.act?.part === 'up', 220);
  check(top > 0 && !heard('hurled').length && !powers().length, id + ' lifts it without setting off the blast', [top, h.act?.name]);
  key('KeyE', false); key('KeyJ'); await G.step(165); key('KeyJ', false);
  const crashes = heard('crashed').filter(q => q.e.m === thrown), impact = crashes.find(q => q.e.into !== 'foe'), fire = powers();
  check(!thrown.alive && heard('hurled').length === 1 && crashes.length > 1 && impact && fire.length === pack.length && pack.every(p => fire.some(q => q.e.tgt === p && q.e.hit.el === 'fire' && q.e.hit.proc && q.t === impact.t)),
    id + ' sends fire through eight on landing, once, even where it dies first and the attack key stays down', [thrown.alive, crashes.map(q => q.e.into), heard('hurled').length, fire.length]);
}

const strike = (m, el) => X.dealDamage(h, { src: m, amount: 10, el, ang: Math.PI, tags: ['melee'] });
for (const [id, el] of heroes.map((id, i) => [id, ['frost', 'venom', 'phys'][i]])) {
  reset(id, 'amulet', 'prismguard'); learn('guard'); const m = foe(18), behind = foe(54); m.el = 'fire';
  h.bot = null; await G.step(8); key('Digit1'); await G.step(7);
  const took = strike(m, el); key('Digit1', false); await G.step(78);
  const e = heard('parried')[0]?.e;
  check(took === 0 && e?.what === 'blow' && e.el === el && e.by === h && e.m === m && [m, behind].every(u => powers().some(q => q.e.tgt === u && q.e.hit.el === el)),
    id + ' throws the actual ' + el + ' blow back through the pack', [took, e?.what, e?.el, powers().length]);
}
for (const bat of [false, true]) {
  reset('wanderer', 'amulet', 'prismguard'); learn(bat ? 'batter' : 'guard'); const m = foe(72); m.el = 'frost';
  await G.step(6);
  X.FX.bolt({ team: 'foe', src: m, x: x + (bat ? 48 : 24), y, z: 10, ang: Math.PI, speed: 160, life: 2, el: 'fire', hit: { amount: 8, el: 'storm' } });
  await tap(G, h, 's2', bat ? 3 : 22); await G.step(132);
  const q = heard('parried'), returned = heard('hit').filter(t => t.e.hit.tags.includes('back')), waves = powers();
  check(q.length === 1 && q[0].e.what === 'bolt' && q[0].e.el === 'storm' && q[0].e.m === m && returned.length === 1 && waves.length === 1 && waves[0].e.hit.el === 'storm',
    (bat ? 'Batter' : 'Ember Guard') + ' sends the shot back and the wave keeps the hit’s element', [q.map(t => t.e.el), returned.length, waves.length]);
}
{
  reset('wanderer', 'gloves', 'slingfire'); learn('batter'); const m = foe(22, 0, 'slime'); foe(80);
  await G.step(8); await tap(G, h, 's2'); await G.step(162);
  const throws = heard('hurled').filter(q => q.e.m === m);
  check(throws.length === 1 && throws[0].e.how === 'bat' && throws[0].e.h === h, 'Batter is one throw with its own name', throws.map(t => t.e.how));
}

for (const id of heroes) for (const tall of [false, true]) {
  reset(id, 'boots', 'wingshear'); wall(0, tall ? 1 : 3);
  const x0 = x - (tall ? 22 : 26); G.put(h, x0, y, 0);
  const group = (tall ? [[-50, 0], [-55, -13], [-60, 12]] : [[28, 0], [17, -23], [20, 22]]).map(p => foe(...p));
  const dir = tall ? 'kick' : 'vault'; await G.step(7); G.push(h, 1, 0); G.press(h, 'dodge'); await G.step(1); G.push(h, 0, 0);
  const born = h.act?.name; await G.step(22); const z = h.z; h.bot.input.aimAt = [x - 120, y]; G.hold(h, 's0'); await G.step(2); h.bot.input._p = {};
  const after = await G.until(() => powers().length > 0, 150), over = heard('vaulted'), count = powers().length;
  check(z > 0 && over.length === 1 && over[0].e.h === h && over[0].e.how === dir && near(Math.cos(over[0].e.ang), tall ? -1 : 1, .01) && over[0].z > 0, id + ' tells a single ' + dir + ' after leaving the ground', [born, z, over.map(q => [q.e.how, q.z])]);
  check(after >= 0 && count === group.length && group.every(m => m.st.stun && powers().some(q => q.e.tgt === m)), id + ' strikes every foe in reach off a ' + dir + ' even facing away', [after, count, group.map(m => [Math.round(m.x - h.x), Math.round(m.y - h.y)])]);
  await G.step(108, j => { if (j % 15 === 0) G.press(h, 's0'); }); G.hold(h, 's0', false);
  check(powers().length === count, id + ' spends that ' + dir + ' once with attack held and pressed eight times a second', powers().length);
  wall(0, 0);
}

{
  // The quill crosses the edge of the sweep before reaching a foe. The second shot is ordinary.
  reset('codex', 'boots', 'wingshear'); wall(0, 3); G.put(h, x - 26, y, 0); const m = foe(75); h.bot.input.aimAt = [m.x, m.y];
  await G.step(6); G.push(h, 1, 0); G.press(h, 'dodge'); await G.step(2); G.push(h, 0, 0);
  await G.until(() => !h.act, 100); await tap(G, h, 's0'); await G.step(76); await tap(G, h, 's0'); await G.step(76);
  const blows = heard('hit').filter(q => q.e.tgt === m && q.e.hit.skill === 'cx_quill');
  check(blows.length === 2 && blows[0].e.hit.stun > 0 && !blows[1].e.hit.stun && !powers().length, 'only the first quill staggers a foe beyond the sweep', blows.map(q => [q.e.hit.stun, q.e.hit.skill])); wall(0, 0);
}
{
  reset('wanderer', 'ring', 'frostlock'); const ch = W.__edTreasure.put(x + 20, y, 'plain', Math.PI), near = foe(45), far = foe(-70); await G.step(8);
  await tap(G, h, 's0'); const at = await G.until(() => !!ch.st, 80), e = heard('opened');
  check(at >= 0 && e.length === 1 && e[0].e.thing === ch && near.st.freeze && !far.st.freeze, 'a split chest freezes the pack round it', [at, e.length, near.st.freeze?.t]);
}
{
  reset('dan', 'cloak', 'dreadrider'); const m = foe(25, 0, 'brute'), pack = [foe(50, 0), foe(32, 25)], far = foe(-80);
  G.L.t = 99; W.__edHold.dazed(m, 9); await G.step(12); await tap(G, h);
  const at = await G.until(() => heard('mounted').length, 160), e = heard('mounted')[0]?.e;
  check(at > 0 && e?.on === m && !m.st.fear && !far.st.fear && pack.every(v => !!v.st.fear), 'mounting a Brute frightens only the pack in reach', [at, h.act?.name, pack.map(v => v.st.fear?.t)]);
  const before = pack[0].x; await G.step(72); check(pack[0].x > before + 4, 'a frightened foe runs', pack[0].x - before);
}
check(!page.logs.some(r => /handsEvent/.test(r[1])), 'the actions spoke the declared event shapes');
done();
