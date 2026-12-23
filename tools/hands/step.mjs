// The dodge that answers the room (src/emberdeep/24b-step-and-blade.js), for all three heroes: with the stick let go a hop back from what he faces;
// at a low wall over it on one hand; into a tall one with a pack at his back up it by a foot and over their heads, down behind them; along ice a slide
// through them, each struck once, as far as the ice goes, and a wall ends it. Each costs the roll it stands for, tells every listener of a dodge once,
// shields him, and a blow it carries him through is a perfect dodge; what he presses in the air is what he lands with; and wherever nothing answers it is
// the roll it always was, as it is for the autopilot and with ?moves=off.
import { game, check, note, near, done } from './lib.mjs';

const HEROES = ['wanderer', 'codex', 'dan'], FOUR = [[1, 0], [0, 1], [-1, 0], [0, -1]], hyp = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/** a spot n of open floor before a cell that suits (is(type of the cell)), and the way to it: { x, y (the middle of the cell before it), dx, dy, wall (how far its face is from there) } */
const before = (G, is, n) => { const { X, ED } = G, L = ED.L, M = L.map; let best = null; G.find((x, y, cx, cy) => { if (best || !X.botWalkable(L, x, y)) return false; for (const [dx, dy] of FOUR) { let ok = [-1, 0, 1].every(k => is(M.cell(cx + dx - k * dy, cy + dy + k * dx))); for (let d = 0; d <= n; d += 8) for (const k of [-14, 0, 14]) if (!X.botWalkable(L, x - dx * d - dy * k, y - dy * d + dx * k)) ok = false; if (ok) { best = { x, y, dx, dy }; return true; } } return false; }); return best; };
/** he dodges, the stick at (sx, sy): what he did -> { act: its name ('' for the roll), z: how high, steps, told: how many dodges listeners heard, left: how many he has left as it begins } */
async function dodge(G, sx, sy, each, most = 400) {
  const h = G.h; let told = 0, z = 0, act = '', n = 0; const ear = e => { if (e.h === h) told++; }, off = () => G.X.BUS.off('dodge', ear); G.X.BUS.on('dodge', ear, 'global'); h.dodges = Math.max(h.dodges, 1); h.dodgeQ = h.dodgeRe = h.perfectT = 0; h.inv = 0; G.push(h, sx, sy); G.press(h, 'dodge');
  await G.step(1); G.push(h, 0, 0); act = h.act ? h.act.name : ''; const roll = h.dodgeT > 0, left = h.dodges; for (; n < most && (h.act || h.dodgeT > 0); n++) { z = Math.max(z, h.z || 0); if (each && each(n) === false) break; await G.step(1); } off(); return { act, z, steps: n, told, roll, left };
}
const strike = (G, m, amount = 5) => G.X.dealDamage(G.h, { src: m, amount, el: 'phys', kb: 0, ang: 0 });

for (const c of HEROES) {
  const G = await game({ depth: 1, search: '?character=' + c }), { X, ED } = G, h = G.h, L = ED.L, back = X.TUNE.stepBack; let perfect = 0; G.hear('perfectDodge', () => perfect++); h.maxHp = h.hp = 1000;

  /* ---------- the stick let go ---------- */
  { const [x, y] = G.open(4); G.put(h, x, y, .4); h.aim = .4; const m = G.foe('husk', x + Math.cos(.4) * 26, y + Math.sin(.4) * 26); I0(G, m); await G.step(2); h.dodges = 2; const x0 = h.x, y0 = h.y, hp = h.hp; perfect = 0;
    const r = await dodge(G, 0, 0, n => { if (n === 12) strike(G, m); }), went = Math.hypot(h.x - x0, h.y - y0), ang = Math.atan2(h.y - y0, h.x - x0);
    check(r.act === 'STB_step' && near(went, back, 2) && Math.cos(ang - .4) < -.99, `${c}: with the stick let go he hops back from what he faces`, [r.act, went, ang]); check(Math.cos(h.facing - .4) > .97, `${c}: his face to it`, h.facing);
    check(r.told === 1 && r.left === 1, `${c}: it costs a roll, and is told once`, [r.told, r.left]); check(h.hp === hp && perfect === 1, `${c}: a blow it carries him out of is a perfect dodge`, [hp - h.hp, perfect]); check(r.steps < 50, `${c}: it is over in less than half a second`, r.steps); ED.foes.length = 0; }

  /* ---------- a low wall ---------- */
  { const P = before(G, t => t === 3, 24), a = Math.atan2(P.dy, P.dx); G.put(h, P.x - P.dx * 8, P.y - P.dy * 8, a); const m = G.foe('husk', h.x - P.dx * 14, h.y - P.dy * 14), mx = m.x, my = m.y; await G.step(1); h.dodges = 2; perfect = 0; const hp = h.hp, x0 = h.x, y0 = h.y;
    const r = await dodge(G, P.dx, P.dy, n => { if (n === 14) strike(G, m); }), past = (h.x - x0) * P.dx + (h.y - y0) * P.dy;
    check(r.act === 'STB_vault' && r.z > 9 && past > 36 && X.botWalkable(L, h.x, h.y) && !(h.z > 0), `${c}: rolled at a low wall he goes over it, and stands beyond`, [r.act, r.z, past]); check(r.told === 1 && r.left === 1 && h.hp === hp && perfect === 1, `${c}: a roll, a dodge, and a perfect one through a blow`, [r.told, r.left, hp - h.hp, perfect]);
    check(Math.hypot(m.x - mx, m.y - my) < 3, `${c}: whoever stands by is not shoved along`, Math.hypot(m.x - mx, m.y - my)); ED.foes.length = 0; }

  /* ---------- a tall one ---------- */
  { const P = before(G, t => t === 1 || t === 2, 96), a = Math.atan2(P.dy, P.dx), at = (d, k) => [P.x - P.dx * d - P.dy * k, P.y - P.dy * d + P.dx * k]; G.put(h, ...at(4, 0), a); h.perfectT = 0;
    let r = await dodge(G, P.dx, P.dy); check(!r.act && r.roll, `${c}: into a tall wall with nobody behind him it is the roll it always was`, r.act);
    G.put(h, ...at(4, 0), a); const F = [[18, -8], [22, 9], [36, 0], [44, -6]].map(p => G.foe('husk', ...at(...p))), was = F.map(m => [m.x, m.y]); await G.step(1); h.dodges = 2; perfect = 0; const hp = h.hp; let over = 99, hurt = F.map(m => m.hp);
    r = await dodge(G, P.dx, P.dy, n => { if (n === 20) strike(G, F[0]); for (const m of F) if (hyp(h, m) < 9) over = Math.min(over, h.z); }); const out = m => (P.x - m.x) * P.dx + (P.y - m.y) * P.dy, last = Math.max(...F.map(out));
    check(r.act === 'STB_flip' && r.z > 28 && out(h) > last + 4, `${c}: with four at his back it is up the wall and over them, down behind the last`, [r.act, r.z, out(h), last]); check(over > 22, `${c}: over their heads`, over); check(r.told === 1 && r.left === 1 && h.hp === hp && perfect === 1, `${c}: a roll, a dodge, a perfect one`, [r.told, r.left, hp - h.hp, perfect]);
    check(F.every((m, i) => m.hp === hurt[i]) && F.slice(0, 2).every((m, i) => Math.hypot(m.x - was[i][0], m.y - was[i][1]) < 4), `${c}: nobody under him is struck or shoved`, F.map((m, i) => [hurt[i] - m.hp, Math.hypot(m.x - was[i][0], m.y - was[i][1])]));
    // what he presses in the air is what he lands with
    h.perfectT = 0; await G.step(20); G.put(h, ...at(4, 0), a); F.forEach((m, i) => { G.put(m, ...was[i]); m.hp = 1e4; }); h.dodges = 2; h.cds = {}; h.ember = h.maxEmber; let when = null; const off = e => { if (e.h === h && when === null) when = h.z; }; G.hear('skill', off);
    r = await dodge(G, P.dx, P.dy, n => { if (n === 24) { h.tx = F[2].x; h.ty = F[2].y; h.bot.input.aimAt = [F[2].x, F[2].y]; G.press(h, 's0'); } }, 500); await G.step(60); const struck = F.filter(m => m.hp < 1e4).length;
    check(struck > 0 && F.every(m => m.hp > 8000), `${c}: his attack pressed up there is the blow he lands with`, struck); ED.foes.length = 0; ED.fx.length = 0; await G.step(60);
    // and any other skill goes off as he touches down
    G.put(h, ...at(4, 0), a); G.foe('husk', ...at(24, 0)); await G.step(1); h.dodges = 2; h.cds = {}; h.ember = h.maxEmber; when = null; const k = h.slots.findIndex((id, i) => i > 0 && id); if (k > 0) { await dodge(G, P.dx, P.dy, n => { if (n === 24) G.press(h, 's' + k); }, 500); await G.step(30); check(when !== null && when < 3, `${c}: another skill pressed there goes off as he lands`, when); } ED.foes.length = 0; ED.allies.length = 0; ED.fx.length = 0; }

  /* ---------- ice ---------- */
  { const [x, y] = G.open(4), M = L.map, tags = M.floorTags, was = tags.slice(), cy = Math.floor(y / 16), cx = Math.floor(x / 16); let w = cx, e = cx; while (X.botWalkable(L, (w - 1 + .5) * 16, y)) w--; while (X.botWalkable(L, (e + 1 + .5) * 16, y)) e++; const len = (e - w + 1) * 16, x0 = (w + .5) * 16 + 2;
    for (let q = w; q <= e; q++) for (const j of [-1, 0, 1]) tags[(cy + j) * M.w + q] = 'ice'; const five = len > 190, n = five ? 5 : 4, gap = (len - 74) / n;
    G.put(h, x0, y, 0); const F = Array.from({ length: n }, (_, i) => G.foe('husk', x0 + 30 + i * gap, y + (i % 2 ? 5 : -5))), hits = new Map(); G.hear('hit', ev => { if (ev.src === h && F.includes(ev.tgt)) hits.set(ev.tgt, (hits.get(ev.tgt) || 0) + 1); }); await G.step(1); h.dodges = 2; const lx = F.map(m => m.x);
    const r = await dodge(G, 1, 0, undefined, 500); check(r.act === 'STB_slide' && F.every(m => hits.get(m) === 1), `${c}: along ice he slides through ${n} in a line, each struck once`, [r.act, F.map(m => hits.get(m) || 0)]); check(h.x > lx[n - 1] + 8, `${c}: and comes out beyond the last`, [h.x, lx[n - 1]]);
    check(r.told === 1 && r.left === 1, `${c}: for one roll`, [r.told, r.left]); check(F.every(m => Math.abs(m.y - y) > 5 || m.x < h.x - 8), `${c}: none herded along before him`, F.map(m => [m.x, m.y - y])); ED.foes.length = 0; await G.step(40);
    let crash = null; G.hear('crashed', ev => { if (ev.h === h) crash = ev; }); const hp = h.hp; G.put(h, (e + .5) * 16 - 70, y, 0); h.dodges = 1; await dodge(G, 1, 0, undefined, 500); await G.step(80); check(crash && crash.into === 'wall' && h.hp === hp && !h.act, `${c}: a wall ends it, hard, and he is up again unhurt`, [!!crash, hp - h.hp, h.act && h.act.name]);
    for (let i = 0; i < tags.length; i++) tags[i] = was[i]; }

  /* ---------- off the floor ---------- */
  { const [x, y] = G.open(4), m = (G.put(h, x, y, 0), G.foe('husk', x + 20, y)); h.dodges = 2; h.inv = 0; X.dealDamage(h, { src: m, amount: 1, el: 'phys', kb: 40, knockdown: true, ang: Math.PI }); await G.step(2); const lay = h.act && h.act.felled; await G.until(() => !h.act || h.act.cancel !== false, 200); const r = await dodge(G, 0, 0); check(lay && !r.act && r.roll, `${c}: lying on the floor he rolls, stick or no stick`, [lay, r.act]); ED.foes.length = 0; }
}
/* ---------- cut short over the wall ---------- */
{
  const G = await game({ depth: 1 }), { X } = G, h = G.h, P = before(G, t => t === 3, 24); G.put(h, P.x - P.dx * 8, P.y - P.dy * 8, Math.atan2(P.dy, P.dx)); let high = 0; await dodge(G, P.dx, P.dy, n => { if (n === 26) { high = h.z; X.party.kill(0); return false; } }); await G.step(20);
  check(high > 9 && !h.alive && X.botWalkable(G.L, h.x, h.y) && !(h.z > 0), 'slain over the wall he lies on the floor beside it', [high, h.x, h.y, h.z]);
}
/** his aim on m, as the mouse has it */
function I0(G, m) { G.h.tx = m.x; G.h.ty = m.y; G.h.bot.input.aimAt = [m.x, m.y]; }

/* ---------- as it was: with the moves off, and for the autopilot; and a show's does it ---------- */
for (const [what, search, show] of [['with ?moves=off', '?moves=off', null], ['the autopilot', '', false], ['a show\'s autopilot', '', true]]) {
  const G = await game({ depth: 1, search }), { X, ED } = G, h = G.h, acts = []; if (show !== null) { h.bot = null; X.bot(true); h.bot = ED.hero.bot; h.bot.show = show; h.bot.manual = true; h.bot.input.worldMove = [0, 0]; }
  for (const [is, n, foe] of [[t => t === 3, 24, false], [t => t === 1 || t === 2, 96, true]]) { const P = before(G, is, n); G.put(h, P.x - P.dx * 4, P.y - P.dy * 4, 0); if (foe) G.foe('husk', h.x - P.dx * 24, h.y - P.dy * 24); await G.step(1); acts.push((await dodge(G, P.dx, P.dy)).act); ED.foes.length = 0; await G.step(60); }
  const [x, y] = G.open(4); G.put(h, x, y, 0); acts.push((await dodge(G, 0, 0)).act); check(show ? acts.join() === 'STB_vault,STB_flip,STB_step' : acts.every(a => !a), `${what}: ${show ? 'it does each' : 'every dodge is the roll it always was'}`, acts);
}

/* ---------- a row of one's own; what another device says is held to what could be ---------- */
{
  const G = await game({ depth: 1 }), { X, ED } = G, h = G.h, [x, y] = G.open(4); G.put(h, x, y, 0); let went = 0; X.rows.def('dodges', 'test_gale', { rank: 99, plan: (q, a, push) => (went ? [a, 7] : null), go(q, p) { went = p[1]; } });
  let r = await dodge(G, 1, 0); check(!r.act && r.roll && !went, 'a row that says no leaves the dodge as it is', r); went = 1; await G.step(60); r = await dodge(G, 1, 0); check(went === 7 && !r.roll && h.STB_plan[0] === 'test_gale', 'one that says yes has it, the highest rank first', [went, r.roll, h.STB_plan]); X.step.rows.splice(X.step.rows.findIndex(q => q.id === 'test_gale'), 1);
  const V = X.REG.dodges; h.net = { extra: {} }; h.bot = null; const told = g => { h.NET_roll = { a: 0, g }; return X.step.dodge(h, 0, true, h.NET_roll); }; check(told(['vault', 0, x + 900, y, 12, 0]) === null && told(['nothing', 0]) === null && told(['vault', 'x']) === null && told([12.5, 3]) === null && told(['wall_flip', 0, x + 20, y, -1, 0, 40, 900]) === null, 'what another device says he did is held to what could be'); h.net = null; G.hand(h); void V;
}
done();
