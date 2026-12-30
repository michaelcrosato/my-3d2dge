// What can be read and pressed on Emberdeep's actual screen. A phone turned either way and back (the buttons are HTML,
// the HUD underneath is not), and a mouse aimed through the skill bar. See tools/hands/hud.mjs for the party and the card.
// Usage: node tools/ed-hud-test.mjs [--page examples/emberdeep.html] [--only phone,mouse,tavern,crown]   after node tools/build.mjs
import { readFileSync } from 'node:fs';
import { launch, visit } from './ed-page.mjs';
import { options, asked } from './asked.mjs';
options(['page', 'only']);
const tests = { phone, mouse, tavern, crown }, only = asked('only', Object.keys(tests)), i = process.argv.indexOf('--page'), page = i >= 0 ? process.argv[i + 1] : undefined;
let fails = 0;
function check(ok, what, detail) { if (!ok) fails++; console.log(' ', ok ? 'ok' : 'FAIL', what, ok ? '' : JSON.stringify(detail)); return !!ok; }
const browser = await launch();
try {
  for (const name of only) {
    const V = await visit(browser, name === 'tavern' ? { page, at: 'town', view: 'topdown', width: 640, height: 360, touch: true, dpr: 1 }
      : name === 'crown' ? { page, at: 'depth-5', hero: 'codex', view: 'side', width: 844, height: 390, touch: true, seed: 3, into: 1.25 }
      : { page, at: 'depth-4', into: .15, ...(name === 'phone' && { view: 'side', width: 844, height: 390, touch: true }) });
    try { await tests[name](V); check(!V.problems().length, name + ' plays without errors', V.problems()); }
    finally { await V.close(); }
  }
} finally { await browser.close(); }
if (fails) process.exitCode = 1;

async function phone(V) {
  const drop = await V.run(F => {
    const text = F.E.font.text;
    F.rows = []; F.frame = () => { F.rows.length = 0; F.tick(); return F.rows; };
    F.E.font.text = function (g, t, x, y, c, o) {
      const m = g.getTransform(), w = F.E.font.width(t, o), l = m.e + x - (o?.align === 'center' ? w / 2 : o?.align === 'right' ? w : 0);
      F.rows.push({ t, l, r: l + w, y: m.f + y }); return text.apply(this, arguments);
    };
    // In profile the hero enters through the space the title is about to occupy.
    const over = []; let seen = false;
    for (let i = 0; i < 36; i++) {
      const rows = F.frame(), h = F.h, [x,y] = F.px(h), top = F.px([h.x, h.y, h.z + 31])[1], title = rows.filter(q => q.t === F.X.UI.card.title.toUpperCase() || /GALE VENTS/.test(q.t));
      if (top > 30 && title.length) seen = true;
      if (title.some(q => x >= q.l && x <= q.r && q.y < y && q.y + 9 > top)) over.push([i, top, y]);
    }
    F.X.chooseView('iso'); F.clear().open().tick(4);
    return { over, seen };
  });
  check(drop.seen && !drop.over.length, 'in profile the falling hero clears the title before it shows', drop);
  for (const [width, height] of [[844, 390], [640, 360], [390, 844]]) {
    await V.page.setViewportSize({ width, height });
    await V.page.waitForFunction(() => { const g = __ed.game; return Math.abs(g.W / g.H - innerWidth / innerHeight) < .02; }, null, { polling: 50 });
    const a = await V.run(F => {
      const { UI, party, CONTROL, applyControls } = F.X, h = F.h, A = window.__edTreasure, c = UI.card;
      CONTROL.handed = 'right'; applyControls(false); UI.cardT = c.dur - 1.5; F.game.cam.snap = true; F.tick(2);
      const B = UI.cardBox, U = UI.frame, card = { B, head: F.px([h.x, h.y, 30])[1] - U.t, tip: c.mech.tip, rows: c._rows.map(l => l.t).join(' '), buttons: U.barL - U.l };
      const late = [], L = F.ED.L, saved = L.name;
      if (U.actT) for (const depth of [15, 16, 99]) {
        const C = F.X.levelCardInfo({ depth, rec: F.X.recipe(depth, 1) });
        L.name = C.title; window.__edUI.showCard(C.title, C.sub, C.mech, 5); UI.cardT = 3;
        const body = C.mech.lines?.map(q => q.t) || [C.mech.tip], ink = F.frame(), lines = UI.card._rows.map(l => l.t).join(' ');
        const overlap = ink.filter(q => q.y < U.barB && q.r > U.barL);
        if (body.some(s => !lines.includes(s)) || overlap.length || UI.cardBox.y1 > card.head) late.push({ depth, lines, overlap, box: UI.cardBox, head: card.head });
      }
      UI.card = c; L.name = saved;
      UI.cardT = 0;
      const test = 'Each one you slay heals you, and every wound spills ' + F.game.W + ' gold.';
      party.heroNote(h, test, '#fff', 4, { tip: 'test', first: true }); F.tick(2);
      const note = F.frame().filter(w => w.t.length > 3 && test.includes(w.t));
      const altar = F.altar || (F.altar = A.altar(h.x + 17, h.y, 'storm')), bad = [], first = [];
      for (const hand of ['right', 'left']) {
        CONTROL.handed = hand; applyControls(false); F.tick(2);
        F.put(altar.x - 36, altar.y).tick(2).put(altar.x - 26, altar.y).go(1, 0);
        const t = F.until(() => F.prompt?.includes('Kneel'), 1); F.go();
        const use = document.querySelector('.ed-touch-actions [data-act="interact"]');
        first.push([t, use?.textContent, !!use && getComputedStyle(use).visibility === 'visible']);
        for (const id of Object.keys(A.BOONS)) {
          altar.boon = id;
          const rows = F.frame(), s = party.says(h), R = rows.filter(w => w.t.length > 3 && s.includes(w.t));
          if (!s.startsWith('Kneel') || R.map(w => w.t).join(' ') !== s || R.some(w => w.l < U.l || w.r > F.game.W - U.r || (U.actT && w.y + 9 > U.actT && w.l < U.actR && w.r > U.actL))) bad.push({ hand, id, s, R });
        }
      }
      return { card, grid: U.actT, offers: Object.keys(A.BOONS).length, bad, note, test, late, first };
    });
    const { B, head, rows, tip, buttons } = a.card, wide = width > height;
    check(B.y1 <= head && B.x0 >= 0 && (!wide || B.x1 <= buttons) && rows === tip, width + ' the entire rule above the hero, clear of the menu', a.card);
    if (wide) check(!a.late.length, width + ' the long rule, a pair and three elements, all clear', a.late);
    if (wide) check(a.note.map(q => q.t).join(' ') === a.test && a.note.every(q => q.y + 9 <= 34 && q.l >= 112 && q.r <= buttons), width + ' the notice leaves room for the escape arrows', a.note);
    check(a.offers === 9 && !a.bad.length && !!a.grid === wide, width + ' every altar gives the whole price, on either hand', [a.bad.length, a.bad[0]]);
    check(a.first.every(([t, label, visible]) => t > 0 && label === 'Kneel' && visible), width + ' a first step in reach shows both price and button', a.first);
  }
  await V.page.locator('.ed-touch-actions [data-act="interact"]').tap();
  const use = await V.run(F => { F.tick(4); return [F.act, F.h.act?.atUse === F.altar.use]; });
  check(use[1], 'the same touch button starts the offer in sight', use);
}

async function mouse(V) {
  const slots = await V.run(F => {
    F.clear().open().tick(2);
    const { OX, OY, S, dpr } = F.game.screen;
    return F.X.UI.hot.filter(b => b.w === 18 && b.h === 18 && b.click).map(b => [(OX + S * (b.x + 9)) / dpr, (OY + S * (b.y + 9)) / dpr]);
  });
  for (const k of [0, 3]) for (const fight of [false, true]) {
    await V.page.mouse.move(...slots[k]);
    const before = await V.run((F, fight) => {
      F.clear(); F.X.UI.closeAll(); F.put(F.h.x, F.h.y);
      if (fight) F.foe('husk', 42).ai.aware = true;
      const old = F.E.font.text; let tip = false;
      F.E.font.text = function (g, s) { if (/blade dance|empty slot/i.test(s)) tip = true; return old.apply(this, arguments); };
      try { F.tick(2); } finally { F.E.font.text = old; }
      return { combat: F.X.hands.inFight(F.h), tip };
    }, fight);
    await V.page.mouse.down();
    const result = await V.run(F => { F.tick(2); return { attack: F.h.act?.slot, panel: F.X.UI.top()?.id, slot: F.X.UI.data('skills')?.slot }; });
    await V.page.mouse.up(); await V.run(F => { F.tick(2); });
    check(before.combat === fight && before.tip !== fight && (fight ? !result.panel && result.attack === 0 : result.panel === 'skills' && result.slot === k),
      'slot ' + (k + 1) + (fight ? ' lets the swing through' : ' opens Skills at that slot'), { before, result });
  }
  // The foe wakes between draw and press. The old rectangle must not eat that first click.
  await V.run(F => { F.clear(); F.X.UI.closeAll(); F.put(F.h.x, F.h.y).tick(3); F.foe('husk', 36).ai.aware = true; });
  await V.page.mouse.down(); const first = await V.run(F => { F.tick(2); return !F.X.UI.modal && F.h.act?.slot === 0; }); await V.page.mouse.up();
  check(first, 'the very first blow past a slot still lands when the foe wakes before the next draw');
}

// In the steep view a roof covered the player at the door and the first row of skills covered
// Varr's tell. Read the pixels at the door and the real buttons as he takes his first breath.
async function tavern(V) {
  const use = () => V.page.locator('.ed-touch-actions [data-act="interact"]').tap();
  const door = await V.run(F => {
    const h = F.h, g = F.game; h.gold = 41; F.put(133, 132.6, Math.PI).tick(8);
    const [x, y] = F.px(F.head(), h).map(Math.round), draw = h.rig.draw;
    const frame = () => { g.advance(0, { draw: true }); return g.screen.ctx.getImageData(x - 4, y - 4, 9, 9).data; };
    const on = frame(); let off;
    try { h.rig.draw = () => {}; off = frame(); } finally { h.rig.draw = draw; }
    let ink = 0; for (let i = 0; i < on.length; i += 4) if ([0, 1, 2].some(k => Math.abs(on[i + k] - off[i + k]) > 4)) ink++;
    F.tick(1); return { prompt: F.prompt, ink, x, y, feet: [h.x, h.y] };
  });
  check(door.prompt?.includes('Last Coal') && door.ink > 45, 'the hero’s head is in front of the tavern roof at its open door', door);
  await use();
  const sit = await V.run(F => {
    if (F.until(() => F.ED.L.inside === 'tavern', 2) < 0) return null;
    F.tick(25); const a = F.ED.L.arm;
    F.put(a.x - 23, a.y, 0).tick(5); return F.prompt;
  });
  if (!check(/wrestle/i.test(sit), 'a tap enters the Last Coal and Varr offers a bout', sit)) return;
  await use(); await V.run(F => { F.tick(22); }); await use();
  const cue = await V.run(F => {
    const a = F.ED.L.arm;
    if (F.until(() => a.match?.lit, 3) < 0) return null;
    F.tick(7);
    const [x, y] = F.px(F.head(a.varr), a.varr);
    return { x, y, firstButton: F.X.UI.frame.actL, verb: F.X.UI.promptVerb, wager: F.h.gold };
  });
  check(cue && cue.firstButton > 0 && cue.x + 12 < cue.firstButton && cue.verb === 'Push' && cue.wager === 35,
    'Varr’s face, both hands and the push stay clear of the skill buttons', cue);
  if (!cue) return;
  await use();
  check(await V.run(F => { F.tick(8); return F.ED.L.arm.match?.wind[0] > 0; }), 'the touch press lands in the breath');
}

// A large display and a short landscape phone put the same boss bar in different places.
// Read its actual paint and tap Leap as the third blow brings him down.
async function crown(V) {
  await V.load(readFileSync(new URL('./films/bosses.mjs', import.meta.url), 'utf8'));
  await V.run(F => {
    F.game.setZoom(2.5);
    const S = F.spec.find(s => s.name === 'ride_king');
    S.set(F); F.zero(); F.X.UI.cardT = 0; S.each(F, .25);
    const bar = F.E.ui.bar;
    F.E.ui.bar = function (g, x, y, w, h, v, fill) {
      if (fill === '#d8303a') {
        const m = g.getTransform(); F.crown = { end: x + m.e + w, foot: y + m.f + h + 4 };
      }
      return bar.apply(this, arguments);
    };
    F.tick(6);
  });
  const use = () => V.page.touchscreen.tap(812, 291), strike = () => V.page.touchscreen.tap(703, 188);
  await use();
  const face = await V.run(F => {
    if (F.until(() => F.h.act?.pair?.E0?.phase === 'on', 2.3) < 0) return {};
    const p = F.head(), y = F.px(p, F.h)[1];
    return { ...F.crown, menu: F.X.UI.frame.barL, y };
  });
  check(face.foot < face.y && face.end < face.menu, 'the King’s bars leave Codex and the touch menu clear at full zoom', face);
  await strike(); await V.run(F => { F.tick(43); });
  await strike(); await V.run(F => F.until(() => F.act !== 'HLD_rides' || F.ED.boss.BRD_n >= 2, 1.5));
  await strike();
  const offered = await V.run(F => {
    F.until(() => F.act === 'BRD_atop', 1.65); F.tick(12);
    return { act: F.act, t: F.h.act?.t, verb: F.X.UI.promptVerb };
  });
  if (!check(offered.act === 'BRD_atop' && offered.t < .25 && offered.verb === 'Leap', 'Leap is offered as the King goes over', offered)) return;
  await use();
  check(await V.run(F => F.until(() => F.act === 'BRD_hops', 1.8)) >= 0, 'one tap takes him off at the landing');
}
