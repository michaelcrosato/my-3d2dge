// The wheel of feelings (src/emberdeep/89-feelings.js): the use button held with nothing to use opens it, and never for a press that was made for something, nor in a fight, nor on the run; what he picks he shows, in his state, so that every
// screen has it; it holds nothing up: a blow of his, a roll, the stick are as fast under it as without it; all three heroes have all of it; a friend on this screen has his own; none with the moves off.
import { game, player, check, done } from './lib.mjs';

const G = await game({ depth: 1 }), { X, ED, E } = G, F = G.page.window.__edFeel, h = G.h, [x, y] = G.open(5), key = (code, on) => G.page.key(on ? 'keydown' : 'keyup', code), open = () => F.open(h), W = () => F.of(h).wheel;
const free = async () => { key('KeyE', false); W().hide(); h.act = null; h.bot = null; X.UI.closeAll(); ED.foes.length = 0; G.put(h, x, y); await G.step(80); };
/** the use key down for n steps: on which of them the wheel stood open first (-1: on none) */
const held = async (n, each) => { let at = -1; key('KeyE', true); await G.step(n, i => { if (each) each(i); if (at < 0 && open()) at = i; }); return at; };
h.bot = null; await free();

// ---- when it opens ----
{ const at = await held(60); check(at >= 34 && at <= 40, 'held with nothing to use, it opens after a third of a second', at); check(W().items.length === 8 && W().i === -1, 'with none of its eight lit'); key('KeyE', false); await G.step(3); check(!open() && !h.act, 'let go on none, nothing is done', h.act && h.act.name); }
await free(); { const at = await held(20); key('KeyE', false); await G.step(60); check(at < 0 && !open() && !h.act, 'a tap opens nothing', at); }
await free(); { key('KeyD', true); const at = await held(60); check(at < 0, 'nor does a hold on the run', at); key('KeyD', false); let n = -1; await G.step(60, i => { if (n < 0 && open()) n = i; }); check(n >= 0, 'till he stands', n); }
await free(); { let pressed = 0; const use = X.hands.addUse(ED.L, { x: h.x + 8, y: h.y, text: 'T', verb: 'T', press() { pressed++; use.dead = true; } }); await G.step(3); const at = await held(90); check(pressed === 1 && at < 0, 'a press that a prompt had is spent: held on, it opens nothing', [pressed, at]); key('KeyE', false); await G.step(100); const gone = X.hands.addUse(ED.L, { x: h.x + 8, y: h.y, text: 'T', verb: 'T', press() {} }); await G.step(10); const up = !!X.UI.prompt; gone.dead = true; await G.step(12); const late = up ? await held(80) : 0; key('KeyE', false); await G.step(100); const then = await held(60); check(late < 0 && then > 0, 'nor does one made just after the prompt has gone; one made a second later does', [late, then]); }
await free(); { let n = 0; const low = X.hands.addUse(ED.L, { x: h.x + 8, y: h.y, rank: -5, text: 'Stroke', verb: 'Stroke', press(q) { n++; q.act = { name: 't', t: 0, cancel: true, moveK: 0, atUse: low, rig: {}, update(dt) { this.t += dt; return this.t < 2; } }; return true; } }); await G.step(10); const up = /Stroke/.test(X.UI.prompt || ''), tap = await held(12); key('KeyE', false); await G.step(40); const at0 = [n, !!h.act && h.act.name, tap]; h.act = null; await G.step(80); const at = await held(60); check(up && at0[0] === 1 && at0[1] === 't' && tap < 0 && at > 0 && n === 2 && !h.act, 'over what is there whenever nothing else is (a hound at his heel) a tap is its own and a hold the wheel\'s', [up, at0, at, n, h.act && h.act.name]); low.dead = true; }
await free(); { const m = G.foe('husk', x + 60, y); await G.step(2); const at = await held(60); check(at < 0, 'in a fight never', at); m.alive = false; ED.foes.length = 0; }
await free(); { await held(50); const was = open(); G.foe('husk', x + 60, y); await G.step(2); check(was && !open(), 'and a foe that knows of him shuts it', was); }
await free(); { X.UI.open('pause'); await G.step(2); const at = await held(60); check(at < 0, 'nor under a panel', at); X.UI.closeAll(); }

// ---- what is picked, he shows ----
await free(); { await held(50); W().i = 1; key('KeyE', false); await G.step(3); check(h.act && h.act.feels && h.act.feels.name === 'joy' && h.rigState.act === 'joy' && h.rigState.actN > 0, 'let go on the cheer, he cheers, and his state says so', [h.act && h.act.name, h.rigState.act]); const n = await G.until(() => !h.act, 400); check(n > 60 && n < 130, 'for as long as it lasts, and he is himself again', n); }
await free(); { await held(50); W().i = 4; await G.step(40); const p = F.of(h).page, L = W().items.map(q => q.id); check(open() && p === 1 && L.includes('point') && !L.includes('wave'), 'rested on its foot, it turns to its other page', [p, L]); key('KeyE', false); await G.step(3); check(!h.act, 'and let go there, nothing is done'); }
await free(); { let marks = 0; const fx = ED.fx.length; F.feel(h, 'point'); await G.step(4); marks = ED.fx.length - fx; check(marks > 0 && h.rigState.lookAt, 'he points where he aims, and a mark stands there', marks); }

// ---- it is in nobody's way ----
for (const id of ['wave', 'joy', 'dance', 'grief']) {
  await free(); F.feel(h, id); await G.step(20); key('KeyJ', true); G.hand(h); G.press(h, 's0'); let n = -1; await G.step(6, i => { if (n < 0 && h.act && h.act.skill) n = i; }); const at = n; await free();
  G.hand(h); await G.step(2); G.press(h, 's0'); n = -1; await G.step(6, i => { if (n < 0 && h.act && h.act.skill) n = i; }); check(at === n && at >= 0, `his blow comes on the same step out of it as without it (${id})`, [at, n]); h.bot = null; key('KeyJ', false);
}
{ const run = async id => { await free(); G.hand(h); if (id) F.feel(h, id); await G.step(20); const x0 = h.x; G.push(h, 1, 0); await G.step(60); const d = h.x - x0, on = !!(h.act && h.act.feels); h.bot = null; return [d, on]; }, bare = await run(null), wave = await run('wave'), dance = await run('dance'), sit = await run('sit'); check(Math.abs(wave[0] - bare[0]) < .5, 'he runs as fast while he waves', [wave, bare]); check(!dance[1] && !sit[1] && dance[0] > bare[0] - 6 && sit[0] > bare[0] - 6, 'the stick has him out of a dance, and up off the ground, at once', [dance, sit, bare]); }
await free(); { F.feel(h, 'dance'); await G.step(30); h.inv = 0; X.dealDamage(h, { amount: 1, el: 'phys', kb: 0, ang: 0 }); await G.step(1); check(!(h.act && h.act.feels), 'any blow ends it'); }

// ---- on another screen ----
await free(); { F.feel(h, 'applaud'); await G.step(30); const f = X.hub && X.hub.frame ? X.hub.frame({ bytes: 9999 }) : null; if (f) check(f.act === 'applaud' && f.actN > 0, 'the frame that goes to the others has the word', f); }

// ---- each of them has something to show for each word ----
for (const who of ['wanderer', 'codex', 'dan']) {
  X.selectCharacter(who); const q = X.newHero(who), miss = []; q.x = x; q.y = y; for (const id of F.WHEEL.flat()) { if (id === 'more') continue; q.act = null; q.alive = true; const ok = F.feel(q, id); if (!ok || !q.act || !q.act.rig.act) miss.push(id); else for (let i = 0; i < 240 && q.act.update(1 / 120); i++); } check(!miss.length, `${who} has all fourteen of them`, miss);
}
X.selectCharacter('wanderer');

// ---- a friend's own ----
{ const g = await game({ depth: 1, heroes: 2 }), q = g.hs[1], f = g.page.window.__edFeel, press = player(g, q), [a, b] = g.open(5); Object.assign(q.input, { clicked: () => null, suppress() {}, mouse: null }); Object.defineProperty(q.input, 'clock', { get: () => g.X.game.time }); g.put(g.h, a, b); g.put(q, a + 60, b); q.act = null; g.h.bot = null; await g.step(90); press(true); await g.step(50); check(f.open(q) && !f.open(g.h), 'a friend on this screen has a wheel of his own', [f.open(q), f.open(g.h)]); f.of(q).wheel.i = 0; press(false); await g.step(3); check(q.act && q.act.feels && q.act.feels.name === 'wave' && !g.h.act, 'and it is he who waves', q.act && q.act.name); q.act = null; await g.step(100); press(true); await g.step(50); const was = f.open(q), I = q.input, old = { pressed: I.pressed, buffered: I.buffered }; let cut = true; for (const k of ['pressed', 'buffered']) I[k] = a => (a === 's0' ? cut : old[k](a)); await g.step(3); check(was && !f.open(q) && q.act && q.act.skill, 'his blow comes under the open wheel too, and shuts it', [was, f.open(q), q.act && q.act.name]); cut = false; press(false); await g.step(150);
  g.h.tips = []; q.tips = []; q.act = null; await g.step(100); f.feel(q, 'wave'); await g.step(80); check(f.calls(g.h) && !f.calls(q), 'who has never opened his is shown the key as a friend waves at him', [f.calls(g.h), f.calls(q)]); g.foe('husk', a + 80, b); await g.step(4); check(!f.calls(g.h), 'not in a fight'); const err = g.errs(); check(!err.length, 'no error on that page', err.slice(0, 2)); }
{ const g = await game({ depth: 1, search: '?moves=off' }), f = g.page.window.__edFeel; g.h.bot = null; await g.step(80); g.page.key('keydown', 'KeyE'); await g.step(60); check(!f.open(g.h) && !f.feel(g.h, 'wave'), 'with the moves off there is none of it'); }
done();
