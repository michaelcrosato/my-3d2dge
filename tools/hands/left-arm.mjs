// Whose the Wanderer's left arm is (src/emberdeep/20-hero.js, def('leftArm', id, { ... })): the flask, a wound, whatever he will carry in it. One owner, the
// higher rank over the lower, eased from one to the next; a hand a skill has is let go of before it strikes; a ghost of him does the same. A thing he carries in it has a
// row like any move, for the two bodies of their own, the checks, the other screens and the gallery, and his arm is this owner's in each.
import { readFileSync } from 'node:fs';
import { game, check, near, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, E, h } = G, A = X.rows, V = E.V3, len = (a, b) => V.len(V.sub(a, b)), J = () => h.rig.J, [x0, y0] = G.open(5);
/** n steps from where he stands, each step's hand and elbow in his own frame, and the furthest either went in one (from the press before them on) */
let was = null; async function film(n, each) { const l = []; let jump = 0; await G.step(n, i => { const q = J(), p = l[l.length - 1] || was; was = null; l.push({ L: q.handL, R: q.handR, e: q.elbowL, head: q.head, k: h.drinkK || 0, of: A.leftOf(h) }); if (p) jump = Math.max(jump, len(p.L, q.handL), len(p.e, q.elbowL)); if (each) each(i, l); }); l.jump = jump; return l; }
const press = async a => { was = { L: J().handL, e: J().elbowL }; G.press(h, a); await G.step(1); h.bot.input._p = {}; };   // (a flask's press is not taken off the input by the drinking: the finger lifts here)
const rest = async (hp = 1) => { h.act = null; h.potionT = 0; h.potions = 3; h.dodgeT = 0; h.hurtT = 0; h.leftArm = null; h.st = {}; G.put(h, x0, y0, 0); h.hp = h.maxHp * hp; h.healT = 0; h.ember = h.maxEmber; await G.step(60); h.hp = h.maxHp * hp; };
const mouth = q => [q.head[0] + h.rig.o.headR * .9, q.head[1] - .6, q.head[2] - h.rig.o.headR * .45], side = () => [J().hipC[0] + .9, J().hipC[1] - h.rig.o.hipHalf * 1.3, J().hipC[2] + h.rig.o.torso * .36];

await rest(); const still = V.sub(J().handR, J().shR); await press('potion'); let f = await film(140);
check(f.some(q => q.of === 'flask' && len(q.L, mouth(q)) < 1.2) && f[139].of === null && f[139].k === 0, 'he drinks with it: up to his mouth, and his own again', Math.min(...f.map(q => len(q.L, mouth(q)))));
check(f.jump < 1.6, 'nothing of the arm jumps on the way (the furthest in a 120th of a second)', f.jump);
check(len(V.sub(J().handR, J().shR), still) < 2, 'the sword hand has no part in it');

await rest(.1); f = await film(90, () => { h.hp = h.maxHp * .1; }); check(f[89].of === 'wound' && len(f[89].L, side()) < 1.2, 'badly hurt, it presses his side', [f[89].of, len(f[89].L, side())]);
h.stats = Object.assign({}, h.stats, { potionHeal: -100 }); await press('potion'); f = await film(240, () => { h.hp = h.maxHp * .1; h.healT = 0; });
check(f.some(q => q.of === 'flask' && len(q.L, mouth(q)) < 1.2) && f[239].of === 'wound' && len(f[239].L, side()) < 1.2, 'the flask outranks the wound, which has it back after');
check(f.jump < 1.6, 'from the wound to the flask and back, nothing jumps', f.jump);

// a third, between them: what a package will carry in that hand
let on = 1; A.def('leftArm', 'test_light', { rank: 30, rate: [8, 6], want: (q, s) => (s.hold ? null : on), pose: (q, s, K, o) => [[K.shL[0] + 7, K.shL[1] - 2, K.shL[2] - 1], [-.4, -1, -.2]] });
const up = q => len(q.L, V.add(J().shL, [7, -2, -1]));
f = await film(60, () => { h.hp = h.maxHp * .1; }); check(f[59].of === 'test_light' && up(f[59]) < 2 && near(A.leftShare(h, 'test_light'), 1, 1e-6) && A.leftShare(h, 'wound') < 1e-6 && f.jump < 1.6, 'something carried in it is over the wound and under the flask by its rank alone', [f[59].of, up(f[59]), A.leftShare(h, 'test_light'), f.jump]);
let least = 1; h.potionT = 0; h.potions = 3; await press('potion'); f = await film(140, () => { h.hp = h.maxHp * .1; h.healT = 0; least = Math.min(least, A.leftShare(h, 'test_light')); });
check(least < 1e-6 && f[139].of === 'test_light' && f.jump < 1.6, 'while he drinks it has no share of the hand (it hangs at his belt), and it comes back', [least, f[139].of, f.jump]);
on = 0; await G.step(60); h.rigState = null;

// a hand a skill has
for (const [id, both] of [['ember', false], ['frostnova', true]]) {
  const run = async drinks => { await rest(); h.skills[id] = { rank: 1 }; h.slots[1] = id; h.cds = {}; h.aim = 0; const l = []; if (drinks) { await press('potion'); await G.step(20); } else await G.step(21); G.press(h, 's1'); await G.step(70, () => { const at = h.act && h.act.rig && h.act.rig.attack; if (at && at.phase === 'active') l.push({ L: V.sub(J().handL, J().shC), k: h.drinkK || 0, of: A.leftOf(h), hand: at.spec.hand }); }); return l; };
  const a = await run(false), b = await run(true); if (!a.length || a.length !== b.length) { check(false, `${id} is cast, the flask in hand or not`, [a.length, b.length]); continue; }
  check(b.every((q, i) => len(q.L, a[i].L) < 1e-6 && q.k === 0 && q.of === 'skill') && a[0].hand === (both ? 'both' : 'L'), `${id} (${both ? 'both hands' : 'the left hand'}) thrown while he drinks leaves from where it always does, and no flask is in that hand`, b.map((q, i) => +len(q.L, a[i].L).toFixed(2)));
}
await rest(); await press('potion'); await G.step(24); G.push(h, 1, 0); await press('dodge'); f = await film(60); G.push(h, 0, 0); check(f.slice(8, 20).every(q => q.of === null), 'a roll has it at once', f.slice(8, 20).map(q => q.of));

// a ghost of him, from frames
await rest(.1); await G.step(90, () => { h.hp = h.maxHp * .1; }); const Q = { id: 1, real: false }; A.ghost.body(Q, 1, 'wanderer', 'sword'); let last = null, jump = 0, saw = { wound: 0, flask: 0 };
h.potionT = 0; h.potions = 3; const mirror = () => { const fr = JSON.parse(JSON.stringify(X.hub.frame(null, h))); A.ghost.pose(Q, fr, 1 / 120); const g = Q.rig.J.handL; if (last) jump = Math.max(jump, len(g, last)); last = g; const who = A.leftOf(Q.gh); if (who in saw) saw[who]++; };
await G.step(80, () => { h.hp = h.maxHp * .1; mirror(); }); await press('potion'); await G.step(200, () => { h.hp = h.maxHp * .1; h.healT = 0; mirror(); });
check(saw.wound > 60 && saw.flask > 40 && jump < 2.4, 'his ghost on another screen presses its side, drinks and does so again, by the same rules', [saw, jump]);

// a light he carries, by the two manuals: the owner of his arm (the lantern 20-hero.js gives, as it stands), and a row for the other two, the checks and the other screens
const text = readFileSync(new URL('../../src/emberdeep/20-hero.js', import.meta.url), 'utf8'), at = text.indexOf("def('leftArm', 'lantern', { rank"), claim = text.slice(at, text.indexOf('\n', at));
const lantern = Q => {   // (on this page and on the gallery's)
  new Function('def', claim)(Q.rows.def);
  Q.rows.def('moves', 'lantern', { state: { lantern: 1 }, gives: 'hand', rate: [8, 6], like: { pose: 'wave' }, codex: { L: [9, 8, 24], gripL: 1 }, dan: { L: [9, 8, 22, 20, 60] }, held: (g, x, y, o) => { const p = o.to(o.rig.hand('L')); return [p[0] - 2, p[1], 4, 6]; } });
};
lantern(X); const seen = []; for (const id of ['wanderer', 'codex', 'dan']) for (const p of X.checkRig(id).problems) if (/lantern/.test(p)) seen.push(id + ': ' + p); check(!seen.length, 'a light in his left hand passes the checks with all three: his arm by its owner, theirs by the row', seen);
const show = await game({ at: 'gallery/poses/sit', draw: 0, keep: true }), W = show.X, there = V => { const K = show.h.rig.J; return Math.hypot(K.handL[0] - K.shL[0] - 5, K.handL[1] - K.shL[1] + 3, K.handL[2] - K.shL[2] + 2); }; lantern(W); await show.step(60); const before = there(); delete W.REG.moves.sit.gallery.sit; W.REG.moves.sit.gallery.lantern = 1; await show.step(120);
check(before > 2 && there() < 1, 'and in the gallery he holds it up as he does in play', [before, there()]);
done();
