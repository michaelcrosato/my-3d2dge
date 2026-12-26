// Every boss that can be brought down (src/emberdeep/35a-boss-rides.js, 35b-giants.js), each body of them, against everything that can come between: up on it, on top of it as it lies, and at its last. Whatever ends it (its next
// phase, its death by somebody else, his, ice on either, his roll, the key, a portal, the level left, the time run out), a moment later he is free, on open floor, with his feet on it, and it has its mind back, or is dead and done with.
// Then its last blow, by each of the three heroes and from each place it can be given from: it is dead by it once, he is down on open floor, and nothing of either is left in the other's hands.
import { game, check, note, done } from './lib.mjs';

const only = (process.argv.find(a => a.startsWith('--body=')) || '').slice(7), BODIES = only ? [only] : ['cinderking', 'broodmother', 'wyrm', 'boneking', 'colossus', 'fleshtitan', 'reaver'], PLANNED = ['cinderking', 'broodmother', 'wyrm'];
const G = await game({ depth: 5, draw: 0, heroes: 3 }), { X, ED } = G, B = G.page.window.__edGiants, H = G.page.window.__edHold, T = X.TUNE; let h = G.h, friend = G.hs[1]; const [x, y] = G.open(8);
const act = q => (q.act && q.act.name) || null, pair = () => [...H.HLD.pairs][0], drop = q => { if (q.act) { const a = q.act; q.act = null; if (a.end) a.end(false); } };
/** the boss on open floor before him, awake, with no mind to begin anything (its patterns wait), at the share life of its life and in that phase */
const boss = async (body, { d = 30, life = 1, phase = 0, back = true } = {}) => {
  drop(h); if (!h.alive) X.reviveHero(h); G.clear(); H.HLD.pairs.clear(); for (const q of G.hs) if (q !== h) { q.inv = 1e9; q.hp = q.maxHp; G.put(q, x - 130, y + 14 * G.hs.indexOf(q), 0); } H.HLD.had = null; ED.boss = null; Object.assign(h, { hp: h.maxHp, inv: 0, st: {}, dodges: 2, slotQ: null, dead: false, alive: true, dodgeT: 0 }); G.push(h, 0, 0); G.hold(h, 's0', false); G.put(h, x, y, 0);
  const id = PLANNED.includes(body) ? body : B.compose(20, body, 't_' + body), b = X.spawnBoss(id, x + d, y, { level: 5 }); ED.boss = b; Object.assign(b, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + d, y, vx: 0, vy: 0, phase, bosPh: phase, untargetable: false, facing: back ? 0 : Math.PI });
  b.BRD.had = phase; b.maxHp = 4000; b.hp = Math.round(4000 * life); b.dmg = 6; b.ai.aware = true; if (b.bst) { b.bst.introDone = true; b.bst.intro = -1; } if (body === 'wyrm') { b.hz = 14; b.body.rig.reset(b.x, b.y, 14, b.facing, 'line'); } ED.L.things.length = 0; b.calm = () => { if (b.alive && !b.act) { b.patT = 99; b.pat = null; b.introT = 0; } }; await G.step(3, b.calm); return b;
};
const strike = (b, k, o = {}) => X.dealDamage(b, Object.assign({ src: h, amount: b.maxHp * k, el: 'phys', kb: 0, crit: false, var: 0 }, o));
/** he is up on it */
const climbs = async body => { const b = await boss(body, { life: .7 }); strike(b, .3); await G.step(4); if (act(b) !== 'spent') return { b, up: false }; b.hp = b.maxHp * .5; let u = -1; await G.until(() => h.HND_u && h.HND_u.id === 'ride', 60); G.press(h, 'interact'); u = await G.until(() => pair() && pair().E0.phase === 'on', 260); return { b, up: u >= 0 }; };
/** and it is down, and he stands on it */
const topples = async body => { const { b, up } = await climbs(body); if (!up) return { b, on: false }; const p = pair(); for (let i = 0; i < 4 && act(b) === 'ridden'; i++) { await G.until(() => !p.fist || p.over, 200); p.E0.grip = 1; G.press(h, 's0'); await G.step(80); } const t = await G.until(() => act(b) === 'toppled' && act(h) === 'BRD_atop' && b.act.u > .45, 400); return { b, on: t >= 0 }; };
const mindBack = b => !b.alive || !ED.foes.includes(b) || (!b.act && !b.exeBy), free = () => h.alive && !h.dead && !h.act && (h.z || 0) < .01 && X.botWalkable(ED.L, h.x, h.y) && H.HLD.pairs.size === 0;
const settle = async (b, n = 1500) => { let t = 0; await G.until(() => { t++; h.hp = Math.max(h.hp, h.maxHp * .5); if (b && b.alive && !b.act) { b.patT = 99; b.pat = null; b.introT = 0; } return free() && (!b || mindBack(b)); }, n); return t; };

/** what can come between: what it is called, what does it (b), and how soon after it he has to be his own */
const ENDS = {
  'its next phase': [b => { b.hp = b.maxHp * .02; }, 1400], 'its death, by nobody': [b => { X.killUnit ? X.killUnit(b, { src: null, tags: ['execute'] }) : X.dealDamage(b, { src: null, amount: 1e9, el: 'phys', kb: 0, tags: ['execute'] }); }, 400], 'its going': [b => { ED.foes.splice(ED.foes.indexOf(b), 1); b.alive = false; ED.boss = null; }, 400],
  "a friend's blow": [b => { X.dealDamage(b, { src: friend, amount: 5, el: 'phys', kb: 90, ang: 0 }); }, 1900], 'his death by a friend': [b => { b.hp = 2; X.dealDamage(b, { src: friend, amount: 1e7, el: 'phys', kb: 0 }); }, 1500],
  'ice on it': [b => { b.st.freeze = { t: 1.2 }; }, 1700], 'ice on him': [() => { h.st.freeze = { t: 1.2 }; }, 1700], 'a blow that stuns him': [b => { X.dealDamage(h, { src: b, amount: 2, el: 'phys', kb: 260, knockdown: true, stun: .5, now: true }); }, 1700],
  'his roll': [() => { G.push(h, 0, 1); G.press(h, 'dodge'); }, 500], 'the use key': [() => { G.press(h, 'interact'); }, 900], 'the portal key': [() => { G.press(h, 'portal'); }, 1700], 'another skill': [() => { G.press(h, 's2'); }, 1700], 'the time run out': [() => {}, 1900]
};
/** the four composed bodies are one another's, a person's: what the King has been through whole they are asked in part */
const SOME = ['its next phase', "a friend's blow", 'his roll', 'its going', 'the time run out'];
for (const body of BODIES) {
  const ends = Object.entries(ENDS).filter(([k]) => PLANNED.includes(body) || only || SOME.includes(k)); console.log(body); let bad = [];
  for (const [stage, begin] of [['up on it', climbs], ['on top of it', topples]]) {
    { const q = await begin(body); check(stage === 'up on it' ? q.up : q.on, stage + ': he is there', [act(h), act(q.b), q.b.BRD_n]); }
    for (const [what, [does, within]] of ends) { const { b } = await begin(body); await G.step(12); const was = act(h); does(b); const t = await settle(b, within); G.push(h, 0, 0); if (!(was && free() && mindBack(b) && t <= within)) bad.push([stage, what, was, act(h), act(b), +(h.z || 0).toFixed(1), t, H.HLD.pairs.size, X.botWalkable(ED.L, h.x, h.y)]); }
    { const { b } = await begin(body); await G.step(6); h.inv = 0; const a = h.act; if (a) a.takes = null; X.dealDamage(h, { src: null, amount: 1e7, el: 'fire', kb: 0 }); await G.step(700, () => { if (b.alive && !b.act) { b.patT = 99; b.pat = null; } }); if (!(!h.alive && h.dead && !(h.z > 1) && mindBack(b) && H.HLD.pairs.size === 0)) bad.push([stage, 'his death', h.dead, h.z, act(b), H.HLD.pairs.size]); }
  }
  check(!bad.length, `whatever ends it (${ends.length + 1} ways, from each of the two places), he is free and on his feet on open floor, and it has its mind again`, bad);
}
note('its last blow'); let b = null, how = null, dead = 0; X.BUS.on('kill', e => { if (e.tgt === b) dead++; }, 'global'); X.BUS.on('execute', e => { how = e.how; }, 'global');
for (const body of BODIES) for (const who of G.hs) for (const from of ['the floor', 'its back', 'on top of it']) {
  h = who; friend = G.hs[who === G.hs[0] ? 1 : 0]; if (who !== G.hs[0] && !only && (from === 'on top of it' ? body !== 'cinderking' : !PLANNED.includes(body) && (body !== 'colossus' || from !== 'the floor'))) continue;   // (each hero, wherever a body has a way of its own)
  how = null; dead = 0;
  if (from === 'the floor') { b = await boss(body, { life: .05, phase: 2 }); strike(b, .3); await G.step(50); if (who === G.hs[0] || act(b) !== 'last') check(act(b) === 'last' && b.alive && b.hp === 1, `${body}: at its last it kneels, and waits`, [act(b), b.hp]); G.press(h, 'interact'); }
  else { b = (await (from === 'its back' ? climbs : topples)(body)).b; b.phase = 2; b.BRD.had = 2; b.hp = 2; await G.until(() => !pair() || !pair().fist, 200); G.press(h, 's0'); }
  const t = await G.until(() => dead > 0, 900), began = act(h), own = await G.until(() => free(), 900); await G.step(120);
  check(t >= 0 && dead === 1 && !b.alive && own >= 0 && !(h.z > .01) && h.exeCur === null && B.ends.includes(how), `${body}, ${who.character}, from ${from}: ${how}, and he is down on open floor`, [t, dead, b.alive, how, began, act(h), h.z, act(b)]);
}
if (!only || only.includes('cinderking')) {   // (a friend's bolt from across the hall: the last blow is offered to whoever stands by it)
  h = G.hs[0]; friend = G.hs[1]; b = await boss('cinderking', { life: .05, phase: 2 }); const was = [friend.x, friend.y]; friend.x = b.x + 900; X.dealDamage(b, { src: friend, amount: b.maxHp, el: 'fire', kb: 0, crit: false, var: 0 }); check(act(b) === 'last' && b.alive && b.hp === 1, 'slain by one who is far off, it waits for the one who is near', [act(b), b.alive, b.hp]); [friend.x, friend.y] = was; }
if (!only || only.includes('cinderking')) {   // (he burns to death in the middle of it, before it lands)
  h = G.hs[0]; friend = G.hs[1]; b = await boss('cinderking', { life: .05, phase: 2 }); strike(b, .3); await G.step(50); G.press(h, 'interact'); const at = await G.until(() => act(h) === 'execute', 30); await G.step(20); h.hp = 1; h.st.burn = { t: 3, p: 900, src: b }; await G.until(() => !h.alive, 60); await G.step(4); const again = act(b), hp = b.hp; G.put(friend, b.x - 26, b.y, 0); await G.step(60); how = null; dead = 0; G.press(friend, 'interact'); const t = await G.until(() => dead > 0, 600); await G.until(() => !friend.act, 600);
  check(at >= 0 && !h.alive && again === 'last' && hp === 1 && t >= 0 && B.ends.includes(how), 'he who gives it is slain by a burn before it lands: it does not get up again, it kneels, and his friend may', [at, h.alive, again, hp, t, how]); X.reviveHero(h);
  h = G.hs[1]; friend = G.hs[0]; b = await boss('cinderking', { d: 90, life: .05, phase: 2 }); const was = [h.bot, h.input]; h.bot = null; h.input = Object.assign(X.party.makeInput(), { assist: true, lastDevice: 'touch', aimSource: null }); strike(b, .3); const n = await G.until(() => !b.alive, 900); [h.bot, h.input] = was;
  check(n > T.bossLast * 118, 'by touch, his attack swinging by itself: it leaves one that kneels at its last alone, however far Codex stands from it', n); }
void T; done();
