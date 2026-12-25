// What Emberdeep's HUD says, and where it stands, in Chromium, on a clock that moves only with the test (tools/ed-page.mjs): no word lies on the hero, on a sign or under a button, and none is said twice.
// Usage: node tools/ed-hud-test.mjs [--only phone,card,fight,guests,death] [--page examples/emberdeep.html]   (node tools/build.mjs first; the parts run beside each other, each on pages of its own: about half a minute)
//   phone    phones and a tablet held on their side: the depth's card with every rule, and the notices, stand over the hero's head and clear of the buttons and the small map; a long prompt (every altar's offer) ends before the grid of skill
//            buttons, for either hand
//   card     it gives way to a fight: to a foe that knows of him and is near, and to a blow; whoever stands and reads keeps it, and the opening's stays
//   fight    a click where a slot of the skill bar stands: a blow in a fight, the Skills window out of one
//   guests   a guest's line over his head, in rows, clear of the small map, of the names at the left and of another's line; none where a sign says it, nor for what the foot of the picture says to all; his first art's key on his plate
//   death    the row of blows before the last names whose the hard one was
// Pictures go to check-output/hud. Exit code 1 on any failure.
import { mkdirSync, readFileSync } from 'node:fs';
import { asked, options } from './asked.mjs';
import { launch, visit } from './ed-page.mjs';

options(['only', 'page']); const PARTS = ['phone', 'card', 'fight', 'guests', 'death'], ONLY = asked('only', PARTS), at = process.argv.indexOf('--page'), PAGE = at > 0 ? process.argv[at + 1] : 'examples/emberdeep.html', OUT = 'check-output/hud'; mkdirSync(OUT, { recursive: true });
const browser = await launch(); let failed = 0, passed = 0; const check = (ok, what, more) => { if (ok) passed++; else failed++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (ok || more === undefined ? '' : '  ' + JSON.stringify(more).slice(0, 700))); };
const open = async o => { const V = await visit(browser, { page: PAGE, ...o }); await V.run(said); V.shot = n => V.page.screenshot({ path: `${OUT}/${n}.png` }); V.end = async what => { const p = V.problems(); check(!p.length, what + ': no error', p); await V.close(); }; return V; };
/** in the page: F.rows(), what one more frame writes, each row { s, x0, x1, y } in the HUD's frame */
const said = F => { F.rows = () => { const f = F.E.font, t = f.text, out = []; f.text = function (g, s, x, y, c, o) { const w = f.width(String(s), o), a = o && o.align; out.push({ s: String(s), x0: a === 'center' ? x - w / 2 : a === 'right' ? x - w : x, x1: a === 'center' ? x + w / 2 : a === 'right' ? x : x + w, y }); return t.call(this, g, s, x, y, c, o); }; try { F.tick(1); } finally { f.text = t; } return out; }; };

/* ---------- the parts ---------- */
const offers = (J => Object.entries(J.lines || J).filter(([k, v]) => /^altar\..*\.offer$/.test(k) && typeof v === 'string').map(([, v]) => 'Kneel, for this depth: ' + v))(JSON.parse(readFileSync('src/emberdeep/54b-altars.lines.json')));
const SIDE = [['a phone', 844, 390], ['a small phone', 640, 360], ['a large phone', 932, 430], ['a tablet', 1180, 820]];
async function phone() {
  await Promise.all(SIDE.map(async ([name, width, height]) => {
    const V = await open({ at: 'depth-4', width, height, touch: true }), small = height < 380 || width > 1000;
    for (const depth of [4, 16]) {
      const { card, notes } = await V.run((F, depth) => {
        const { UI, game } = F.X, U = UI.frame; if (F.ED.depth !== depth) { F.X.descend(depth); F.until(() => F.ED.depth === depth && F.h && !F.h.act && !F.h.z, 8); F.tick(60); } F.clear(); const h = F.h, C = UI.card, at = (z, k) => game.r.w(h.x, h.y, z)[k]; UI.cardT = C.dur - 1.6; F.tick(2); UI.cardT = C.dur - 1.6;
        const rows = F.rows(), B = UI.cardBox, head = at((h.head || 26) + 4, 1) - U.t, low = at(6, 1) - U.t, W = game.r.W - U.l - U.r, words = s => String(s).replace(/\s+/g, ' ').trim().split(' '), M = C.mech, rules = (M.lines || []).filter(Boolean).map(l => (typeof l === 'object' ? l.t : l)).concat(M.lines && M.lines.length ? [] : [M.tip]).flatMap(words);
        const mine = rows.filter(q => q.y >= B.y0 - 1 && q.y < B.y1 + 1 && q.x1 > B.x0 && q.x0 < B.x1 && !(q.x0 < 8 && q.y < 24)), drawn = mine.flatMap(q => words(q.s)), under = q => q.x1 > U.barL - U.l && q.y < U.barB - U.t, map = [W - 78, 4 + (U.barB > 0 ? U.barB - U.t + 1 : 0)];
        const card = { B: [B.x0, B.y0, B.x1, B.y1].map(Math.round), head: Math.round(head), low: Math.round(low), missing: rules.filter(w => !drawn.includes(w)), buttons: mine.filter(q => under(q) && drawn.some(w => rules.includes(w) && q.s.includes(w))).map(q => q.s), map: B.x1 > map[0] && B.y1 > map[1], outside: mine.filter(q => rules.some(w => w.length > 4 && q.s.includes(w)) && (q.x0 < B.x0 || q.x1 > B.x1)).length };
        UI.cardT = 0; UI.card = null; F.tick(30); for (const [t, d] of [['Hold the button on a foe on its knees to lift it over your head, and throw it at the others', 6], ['LEVEL 4: two points to spend', 5], ['The waystone is open', 5]]) window.__edUI.notify(t, '#8fe3ff', d); F.tick(20);
        const N = F.rows().filter(q => /Hold the|foe on its|over your|throw it|at the others|LEVEL 4|waystone is/i.test(q.s)); window.__edUI.feed.top.length = 0; return { card, notes: { foot: Math.max(...N.map(q => q.y + 7)), head: Math.round(head), n: N.length, x: [Math.min(...N.map(q => q.x0)), Math.max(...N.map(q => q.x1))], under: N.filter(under).length, names: N.filter(q => q.x0 < (UI.hudLeftW || 0) + 6 && q.y < 24).length } };
      }, depth); await V.shot(`${name.replace(/ /g, '-')}-${depth}`);
      check(!card.missing.length && !card.buttons.length && !card.map && !card.outside && card.B[3] <= (small && depth === 16 ? card.low - 10 : card.head + 1), `${name}, depth ${depth}: the card has every rule, over his head and clear of the buttons and the map`, card);
      check(notes.n > 0 && notes.foot <= notes.head && !notes.under && !notes.names, `${name}, depth ${depth}: the notices stand over his head`, notes);
    }
    const bad = await V.run((F, offers) => {
      const { UI, CONTROL, game, BUS } = F.X, U = UI.frame, bad = []; F.clear(); let line = null; BUS.on('step', () => { if (line) UI.prompt = line; }, 'global');
      for (const hand of ['right', 'left']) { CONTROL.handed = hand; F.X.applyControls(false); F.tick(4); for (const s of offers) { line = '{key:interact} ' + s; F.tick(1); const mine = F.rows().filter(q => q.s.trim().length > 2 && s.includes(q.s.trim())), free = hand === 'left' ? [U.actR - U.l, game.r.W] : [0, U.actL - U.l]; if (mine.map(q => q.s.trim()).join(' ').replace(/\s+/g, ' ') !== s || mine.some(q => q.x0 < free[0] || q.x1 > free[1])) bad.push([hand, s.slice(-24), mine.map(q => [q.s, Math.round(q.x0), Math.round(q.x1)]), free]); } } return bad;
    }, offers); check(!bad.length, `${name}: each of the ${offers.length} altars' offers is whole beside the buttons, for either hand`, bad[0]); await V.end(name);
  }));
}
async function card() {
  const V = await open({ at: 'depth-4' }), r = await V.run(F => {
    const { UI } = F.X, out = {}, up = () => { F.clear(); F.h.hurtT = 0; F.tick(20); UI.card = null; window.__edUI.showCard('A DEPTH', 'DEPTH 4', { name: 'Vents', tip: 'They blow.' }, 5); F.tick(30); }; F.open(6); F.god(false); F.h.inv = 0;
    up(); F.tick(60); out.alone = +UI.cardT.toFixed(1); F.foe('husk', 60, 0, { mind: false }); F.tick(40); out.unaware = +UI.cardT.toFixed(1); F.ED.foes[0].ai.aware = true; F.tick(30); out.fight = UI.cardT; up(); F.X.dealDamage(F.h, { src: null, amount: 1, el: 'phys', now: true }); F.tick(30); out.struck = UI.cardT; return out;
  }); check(r.alone > 3 && r.unaware > 2.5 && r.fight <= 0 && r.struck <= 0, 'whoever stands and reads keeps the card; a foe that knows of him near, or a blow, puts it away', r); await V.end('the card');
  const O = await open({ at: 'depth-1', query: 'opening=on' }), o = await O.run(F => { const { UI } = F.X; F.X.descend(1); F.until(() => F.ED.L.rec && F.ED.L.rec.stage && UI.card, 3); const t = UI.cardT, C = UI.card; F.foe('husk', 24, 0, { mind: true }); F.ED.foes.forEach(m => { m.ai.aware = true; }); F.tick(40); return [!!C && C.stays, t, UI.cardT]; }); check(o[0] && o[2] > o[1] - .8, 'the opening\'s own stays, a foe near or not', o); await O.end('the opening\'s card');
}
async function fight() {
  const V = await open({ at: 'depth-4' }), spot = k => V.run((F, k) => { const { UI, game } = F.X; F.tick(2); const Q = UI.hot.filter(q => q.w === 18 && q.h === 18).sort((a, b) => a.x - b.x), q = Q[k], rc = game.screen.canvas.getBoundingClientRect(), G = window.__bar || (window.__bar = Q.map(q => [q.x + 9, q.y + 9])); void q; return [rc.left + (G[k][0]) * rc.width / game.r.W, rc.top + (G[k][1]) * rc.height / game.r.H]; }, k);
  const click = async (k, near) => { await V.run((F, near) => { F.X.UI.closeAll(); F.clear(); F.h.act = null; F.h.cds = {}; F.tick(10); if (near) { F.foe('husk', 40, 0, { mind: false }).ai.aware = true; F.tick(2); } }, near); const [x, y] = await spot(k); await V.page.mouse.move(x, y); await V.run(F => { F.tick(2); }); await V.page.mouse.down(); const r = await V.run(F => { F.tick(4); return [(F.X.UI.top() || {}).id || null, !!F.h.act]; }); await V.page.mouse.up(); await V.run(F => { F.tick(6); }); return r; };
  await V.run(F => { F.open(6); F.X.UI.cardT = 0; }); const calm = [await click(0, false), await click(3, false)], hot = [await click(0, true), await click(3, true)];
  check(calm.every(q => q[0] === 'skills'), 'with nobody near, a click on a slot of the skill bar opens Skills, a filled one and an empty one', calm); check(hot.every(q => q[0] === null && q[1]), 'in a fight the click is a blow, and no window opens', hot); await V.end('the skill bar');
}
async function guests() {
  const V = await open({ at: 'depth-4', query: 'test=party' }), r = await V.run((F, offer) => {
    const { X, ED } = F, UI = X.UI, Y = X.party, out = {}; for (const character of ['codex', 'dan', 'wanderer']) Y.add({ character }); F.tick(40); F.clear(); UI.cardT = 0; UI.card = null; const [x, y] = (F.open(8), [F.h.x, F.h.y]), H = ED.heroes, U = UI.frame;
    H.forEach((h, k) => { if (k) { h.bot = null; h.input = Object.assign(Y.makeInput(), { lastDevice: 'gamepad', name: 'P' + (k + 1), map: X.game.input.map, bound: () => true, label: a => ({ interact: 'L3', s2: 'R1' }[a] || a), held: new Set() }); } }); const lines = {}; X.BUS.on('step', () => { for (const k in lines) H[k].prompt = lines[k] ? { text: lines[k], verb: '', fn: null } : null; }, 'global');
    const stand = P => H.forEach((h, k) => { h.x = h.PTY_x = x + P[k][0]; h.y = h.PTY_y = y + P[k][1]; h.vx = h.vy = 0; h.act = null; }), of = s => F.rows().filter(q => q.s.trim().length > 3 && s.replace('{key:interact}', '[L3]').includes(q.s.trim())), box = L => [Math.min(...L.map(q => q.x0)), L[0].y, Math.max(...L.map(q => q.x1)), L[L.length - 1].y + 8], W = X.game.r.W;
    stand([[0, 0], [70, -70], [-20, 20], [20, 26]]); F.tick(50); stand([[0, 0], [70, -70], [-20, 20], [20, 26]]); lines[1] = offer; F.tick(1); const L = of(offer), b = L.length ? box(L) : null; out.map = b && { b: b.map(Math.round), rows: L.length, all: L.map(q => q.s.trim()).join(' ') === offer.replace('{key:interact}', '[L3]'), clear: b[2] <= W - 78 || b[1] >= 58, half: b[2] - b[0] <= 232 };
    const two = offer.replace('Kneel', 'Bow'); lines[2] = two; stand([[0, 0], [16, -10], [-16, 10], [40, 40]]); F.tick(2); const A = of(offer).filter(q => /Kneel|slay|drips|away|still/.test(q.s)), R = F.rows(), i0 = R.findIndex(q => /Kneel,/.test(q.s)), i1 = R.findIndex(q => /Bow,/.test(q.s)), n = L.length, P = i0 >= 0 && i1 >= 0 ? [box(R.slice(i0, i0 + n)), box(R.slice(i1, i1 + n))] : null; void A; out.two = P && { apart: P[0][0] >= P[1][2] || P[1][0] >= P[0][2] || P[0][1] >= P[1][3] || P[1][1] >= P[0][3], P };
    delete lines[2]; H[2].prompt = null; ED.L.cleared = 'DEPTH 4 CLEARED IN 1:23  •  40 SLAIN'; lines[1] = ED.L.cleared; F.tick(2); out.cleared = F.rows().filter(q => /CLEARED/.test(q.s)).length; ED.L.cleared = null; delete lines[1]; H[1].prompt = null; F.tick(2);
    stand([[0, 0], [60, 0], [-60, 20], [-30, 40]]); const k = X.spawnMonster('husk', H[1].x + 18, H[1].y, { instant: true, level: 1 }); k.hp = k.maxHp * .1; k.reelT = X.game.time + 9; F.tick(6); out.signs = [!!H[1].exeCur, F.rows().filter(q => /Husk/.test(q.s)).length]; F.clear();
    H[1].slots[2] = 'charge'; H[1].skills.charge = { rank: 1 }; H[1].ART_new = { id: 'charge', slot: 2, t: 0 }; const keys = () => F.rows().filter(q => q.s === 'R1').length, before = keys(); F.tick(130); out.art = [before, keys()]; H[1].ART_new = null; F.tick(2); out.used = keys(); return out;
  }, '{key:interact} Kneel, for this depth: each one you slay heals you, your life drips away while you stand still'); await V.shot('guests');
  check(r.map && r.map.rows > 1 && r.map.all && r.map.clear && r.map.half, 'a guest\'s long line goes in rows, half the picture wide at the most, off the small map', r.map); check(r.two && r.two.apart, 'two guests\' lines stand apart', r.two); check(r.cleared === 0, 'what they have done down there is not said over a guest as well', r.cleared); check(r.signs[0] && r.signs[1] === 0, 'nor what the key over a foe on its knees says', r.signs);
  check(r.art[0] === 0 && r.art[1] === 1 && r.used === 0, 'his first art\'s key stands over its picture on his plate until he has used it', [r.art, r.used]); await V.end('the guests');
}
async function death() {
  await Promise.all([['a laptop', 1280, 720, false], ['a phone upright', 390, 844, true], ['a phone on its side', 844, 390, true]].map(async ([name, width, height, touch]) => {
    const V = await open({ at: 'depth-2', width, height, touch }), r = await V.run(F => {
      const { X } = F, h = F.h; F.clear(); F.god(false); h.maxHp = h.hp = 106; const foe = (id, n, d) => { const m = F.foe(id, d); m.name = n; return m; }, B = foe('brute', 'Zergrim the Rotten', 30), S = foe('skeleton', 'Bonethrower', -30), hit = (m, n) => { h.inv = h.dodgeT = 0; X.dealDamage(h, { src: m, amount: n, el: 'phys', var: 0, crit: false, now: true }); F.tick(6); };
      hit(B, 45); for (let i = 0; i < 12 && h.alive; i++) { h.hp = Math.min(h.hp, 24); hit(S, 12); } F.until(() => X.UI.isOpen('death'), 6); F.tick(10); const R = F.rows(), q = R.find(q => /ZERGRIM/.test(q.s)), P = X.UI.top(); void P; return { who: R.some(q => q.s === 'Bonethrower'), row: q && q.s, x1: q && Math.round(q.x1), W: X.game.r.W, w: X.UI.panels.death.w(X.game.r.W) };
    }); await V.shot('death-' + name.replace(/ /g, '-')); check(r.who && /^\d+ FROM ZERGRIM THE ROTTEN$/.test(r.row || '') && r.x1 <= (r.W + r.w) / 2, `${name}: slain by the last scratch, and the hard blow before it says whose it was`, r); await V.end(name);
  }));
}
console.log(''); const all = { phone, card, fight, guests, death }; await Promise.all(PARTS.filter(p => ONLY.includes(p)).map(async p => { try { await all[p](); } catch (e) { check(false, p + ' threw: ' + e.message); } }));
await browser.close(); console.log(failed ? `\ned-hud: ${failed} FAILED, ${passed} passed` : `\ned-hud: all ${passed} passed`); process.exit(failed ? 1 : 0);
