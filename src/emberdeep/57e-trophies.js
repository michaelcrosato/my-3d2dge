/* =============================================================================
 * TROPHIES  (the town's deeds: 56b-town-life.js, the four pegs in 57b's tavern, the hero's hands in 20-hero.js)
 * A Warden leaves one token the first time: deeds.wall, a place each for the three of the plan and one for the first
 * beyond. 0 absent, 1 in hand, 2 hung up. An older save has what it earned on the wall already. The party sees all
 * its trophies together. Each delver puts up his own, in whatever order he wants. Nobody needs to go to the tavern.
 * This is dress, never an action, until the press to hang it: no slot or press is spent to get his hands back.
 * ============================================================================= */
const TRO_PEG = [
  { name: TX('prize.crown'), d: 5, c: '#ffae49' },
  { name: TX('prize.silk'), d: 10, c: '#a4ffda' },
  { name: TX('prize.fang'), d: 15, c: '#9adeff' },
  { name: TX('prize.horn'), d: 20, c: '#e6a1ff' }
];
const TRO_id = d => d >= 5 && d % 5 === 0 ? Math.min(d / 5 - 1, 3) : -1;
function TRO_wall(h, D) {
  if (!Array.isArray(D.wall)) {
    const old = D.b.concat(Object.keys(h.best || {}).map(Number));
    D.wall = TRO_PEG.map((p, i) => old.some(d => TRO_id(d) === i) ? 2 : 0);
  }
  for (let i = 0; i < 4; i++) if (D.wall[i] !== 1 && D.wall[i] !== 2) D.wall[i] = 0;
  D.wall.length = 4; return D.wall;
}
function TRO_won(h, D, depth) {
  const i = TRO_id(depth); if (i < 0) return;
  const w = TRO_wall(h, D); if (!w[i]) w[i] = 1;
}
/** His own peg first as he comes up to it, otherwise his deepest prize. No prize on a borrowed body in a round. */
function TRO_carry(h, s, dt) {
  const L0 = ED.L; if (ED.demo || ED.round || PTY.vs || h.dead) return;
  const all = L0.TRO || (L0.TRO = new WeakMap()); let a = all.get(h);
  if (!a || a.deeds !== h.deeds) {
    const deeds = TWL_deeds(h); a = { deeds, wall: TRO_wall(h, deeds), lift: 0, i: -1, told: false }; all.set(h, a);
  }
  const uses = h.act && h.act.TRO_peg, comes = s.emerges, w = a.wall;
  let i = w.lastIndexOf(1);
  if (L0.TRO_pegs) for (const p of L0.TRO_pegs) if (w[p.i] === 1 && Math.hypot(p.x - h.x, p.y - h.y) < 26) i = p.i;
  if (uses) i = uses.i;
  if (i < 0 || (h.act && !comes && !uses) || h.dodgeT > 0 || h.potionT > 0) { a.i = -1; a.lift = 0; return; }
  if (comes) delete s.emerges;
  if (h.MAN_wish?.id === 'victory') h.MAN_wish = null;   // (if he made straight for home the lift itself is his victory)
  if (a.i !== i) { a.lift = 0; a.i = i; }
  a.lift = Math.min(1, a.lift + dt * 2.7);
  const k = a.lift, t = uses ? h.act.t : 0;
  s.carryTrophy = uses ? Math.max(.01, k - .26 * Math.sin(Math.PI * clamp(t / .28, 0, 1)) - .86 * E.ease.inOut(clamp((t - .32) / .36, 0, 1))) : Math.max(.01, k);
  if (uses) {
    // Settle the foot on the ledge with the heels of both hands before letting go. Each hand comes away separately.
    const w = E.ease.inOut(clamp((t - .23) / .26, 0, 1)), seat = Math.sin(Math.PI * clamp((t - .4) / .17, 0, 1));
    for (const side of [-1, 1]) {
      const off = E.ease.inOut(clamp((t - .63 - .035 * side) / .13, 0, 1));
      Object.assign(s, E.contact(side === 1 ? 'handR' : 'handL', [uses.x + 4 * side, uses.y + .6, 25 + 1.5 * seat], w * (1 - off)));
    }
  }
  s.expr = k > .6 ? 'happy' : 'wince'; s.pose = null;
  if (!a.told && k > .72) {
    a.told = true; MOV.applied = true;
    if (L0.emberhold) { heroNote(h, TX('prize.home', { what: TRO_PEG[i].name }), TRO_PEG[i].c, 3); sfxAt('chime', h, { vol: .45, pitch: .85 }); }
  }
}
/** In profile the whole room is on one line. See through a patron between this view's hero and his shelf. */
function TRO_clear(n, r) {
  let alpha = 1;
  for (const h of viewHeroes(r)) if (h && h.y < 52 && n.y > h.y) {
    for (const p of ED.L.TRO_pegs) if (Math.abs(h.x - p.x) < 25) {
      const d = Math.min(Math.abs(n.x - h.x), Math.abs(n.x - p.x));
      alpha = Math.min(alpha, 1 - .82 * clamp((20 - d) / 10, 0, 1) * clamp((52 - h.y) / 14, 0, 1));
    }
  }
  return alpha;
}
const TRO_at = (r, p) => r.w(p.x, p.y, 25 * MOV_tall(r.view));
/** The hands of a steep view rise above the ground's projection. Draw a grip from one palm to the other, even at a turn. */
function TRO_grip(h, r) {
  const v = E.charView(r.view), base = r.w(h.x, h.y, h.z || 0);
  return ['L', 'R'].map(k => { const q = h.rig.hand(k), xy = v.p(q[0] - h.x, q[1] - h.y, q[2] - (h.z || 0)); return [base[0] + xy[0], base[1] + xy[1]]; });
}
/** A crown of live coals, silk round one last egg, a broken tooth, the horn of the deep. Each on the same oak foot. */
function TRO_paint(g, i, x, y, z, shadow = false) {
  g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(z, z);
  const ink = '#1f1120', hi = '#fff4cc', c = TRO_PEG[i].c, color = v => shadow ? '#1b1119' : v;
  const box = (a, b, w, h, v) => px.rect(g, a, b, w, h, color(v)), poly = (q, v) => px.poly(g, q, color(v));
  if (i === 0) {
    poly([[-7, -11], [-3, -8], [0, -14], [3, -8], [7, -11], [5, -2], [-5, -2]], ink);
    poly([[-6, -9], [-3, -6], [0, -12], [3, -6], [6, -9], [4, -3], [-4, -3]], c);
    box(-4, -5, 9, 2, '#bd4c1f'); box(-4, -6, 9, 1, hi); box(-1, -7, 3, 4, '#9f1528'); box(0, -7, 1, 2, '#fff36a');
    for (const a of [-6, 0, 6]) box(a - 1, a ? -11 : -14, 2, 2, hi);
  } else if (i === 1) {
    px.ell(g, 0, -7, 6, 6, ink); box(-2, -14, 5, 4, ink);
    px.ell(g, 0, -7, 5, 5, color('#347885')); px.ell(g, -1, -8, 3, 3, color(c));
    box(-1, -9, 2, 2, '#384045'); box(1, -7, 2, 2, '#92bf58');
    for (let j = 0; j < 3; j++) { box(-4 + j, -5 - 2 * j, 3, 1, hi); box(1, -4 - 2 * j, 3, 1, '#71d0b5'); }
    box(-1, -14, 3, 3, hi); box(-4, -13, 3, 1, c); box(2, -14, 3, 1, c);
  } else if (i === 2) {
    poly([[-6, -14], [0, -11], [5, -10], [4, -4], [-1, -1], [-3, -6]], ink);
    poly([[-5, -13], [0, -10], [4, -9], [2, -5], [0, -3]], c);
    poly([[-5, -13], [0, -10], [1, -6], [-1, -5]], hi); box(2, -11, 3, 2, '#647caa'); box(0, -6, 2, 1, '#42648e');
  } else {
    poly([[-7, -13], [-3, -7], [1, -6], [3, -11], [8, -9], [5, -3], [-2, -1], [-6, -5]], ink);
    poly([[-6, -11], [-2, -5], [2, -5], [4, -10], [7, -9], [4, -4], [-2, -3], [-5, -6]], c);
    box(2, -11, 6, 2, '#ffbc59'); box(3, -11, 2, 1, hi); box(-3, -5, 5, 1, hi);
  }
  box(-6, -3, 13, 4, ink); box(-5, -2, 11, 2, '#884429'); box(-5, -2, 11, 1, '#ffc878'); box(-2, -1, 5, 1, c);
  g.restore();
}
/** A panel holds the pose that carries it, even on another player's screen (townLife, 90-scenes). */
const TRO_inHand = (L0, h) => h.rigState?.carryTrophy && L0.TRO?.get(h)?.i >= 0;
BUS.on('draw', ({ r, L: L0 }) => {
  if (!L0.TRO || MOV.off) return;
  for (const h of ED.heroes) {
    if (!TRO_inHand(L0, h) || !h.rig.hand) continue;
    const a = L0.TRO.get(h);
    const act = h.act, p = act && act.TRO_peg; if (p && act.set) continue;
    const z = r.view.zoom || 1, i = a.i, [l, b] = TRO_grip(h, r), x = (l[0] + b[0]) / 2, y = (l[1] + b[1]) / 2;
    const k = p ? E.ease.inOut(clamp((act.t - .50) / .07, 0, 1)) : 0, peg = p && TRO_at(r, p);
    r.queue(h.x, h.y, h.z || 0, g => {
      if (k < .95) px.line(g, ...l, ...b, '#e9a760');
      const up = k ? Math.sin(k * Math.PI) * .6 * z : 0, u = k ? lerp(x, peg[0], k) : x, v = k ? lerp(y, peg[1], k) - up : y;
      px.blend(g, .13, 'add', () => px.ell(g, u, v - 6 * z, 9 * z, 9 * z, TRO_PEG[i].c));
      TRO_paint(g, i, u, v, z * (.65 + .35 * E.ease.outBack(Math.min(a.lift * 2, 1))));
    }, { bias: 2, emissive: .72 });
  }
}, 'global');
function TRO_hang(h, p, u) {
  const a = ED.L.TRO && ED.L.TRO.get(h); if (!a || a.wall[p.i] !== 1) return false;
  const x = h.x, y = h.y, to = p.y + 9;
  startAction(h, { name: 'TRO_hang' /* not words */, TRO_peg: p, atUse: u, face: -Math.PI / 2, moveK: 0, cancel: true, placed: true, update(dt) {
    this.t += dt; const t = this.t, press = E.ease.inOut(clamp(t / .32, 0, 1));
    // If two set the same prize in place, leave room for a shoulder at either end of the shelf.
    const pair = ED.heroes.filter(q => q.act?.TRO_peg === p), side = pair.length > 1 ? (pair.indexOf(h) / (pair.length - 1) - .5) * 10 : 0;
    // As soon as his fingers are off it the stick is his. If he stays, a step back and aside clears even Dan's horns.
    const back = E.ease.inOut(clamp((t - .68) / .25, 0, 1)), foot = this.foot ?? side, dx = foot < 0 || !foot && x < p.x ? -1 : 1;
    const next = [lerp(x, p.x + foot, press) + dx * back * 12, lerp(y, to, press) + back * 6];
    if (back) this.face = Math.atan2(p.y - next[1], p.x - next[0]);
    this.rig = { vx: (next[0] - h.x) / (dt || 1), vy: (next[1] - h.y) / (dt || 1) };
    h.vx = h.vy = 0; [h.x, h.y] = next;
    if (t >= .57 && !this.set) {
      this.set = this.free = true; this.foot = side; a.wall[p.i] = 2; p.time = .9; saveGame();
      sfxAt('chime', p, { pitch: 1.25 }); h.rig.kick(2);
      const room = ED.L.TVN;
      if (room && !room.round && !room.contest && !room.show) { room.prize = { id: 'cheer', x: p.x, y: p.y, left: 1.65 }; sfxAt('ppl_cheer', p, { vol: .38 }); }
      P.glints(p.x, p.y, 25, 10, TRO_PEG[p.i].c, 16); P.ring(p.x, p.y, 2, 18, TRO_PEG[p.i].c, .32);
    }
    return t < .94;
  } });
}
TOWN.trophies = (L0, add) => {
  if (MOV.off) return;
  L0.TRO_pegs = TRO_PEG.map(({ name, c, d }, i) => {
    const x = 84 + i * 56, y = 18, p = { i, x, y, kind: 'TRO_peg' /* not words */, keep: true, time: 0, update(dt) { this.time = Math.max(0, this.time - dt); },
      draw(r) {
        const party = ED.heroes.map(h => L0.TRO && L0.TRO.get(h)).filter(Boolean), up = party.some(a => a.wall[i] === 2), near = party.some(a => a.wall[i] === 1);
        const [u, v] = TRO_at(r, p), z = r.view.zoom || 1;
        if (near || this.time) L.add(x, y, 25, 34, .56, { color: c });
        r.queue(x, y, 0, g => {
          g.save(); g.translate(Math.round(u), Math.round(v)); g.scale(z, z);
          px.poly(g, [[-12, -16], [0, -20], [12, -16], [11, 1], [0, 7], [-11, 1]], near || this.time ? c : '#a2643a');
          px.poly(g, [[-11, -15], [0, -19], [11, -15], [10, 0], [0, 6], [-10, 0]], '#42202a');
          px.rect(g, -8, 1, 17, 1, '#ac7443');
          for (const a of [-9, 9]) px.rect(g, a, -15, 1, 2, '#ffdb86');
          for (let n = 0; n <= i; n++) px.rect(g, n * 3 - 1.5 * i, 3, 2, 1, up ? c : '#ba8661');
          g.restore();
          TRO_paint(g, i, u, v + z * this.time * Math.sin(this.time * 24) * 1.6, z, !up);
          // The long name appears in the prompt, clear of the hands in a steep view.
        }, { bias: .05, emissive: .48, gives: true });
      } };
    add(p);
    addUse(L0, { thing: p, r: 17, sight: false, many: true, can: h => L0.TRO?.get(h)?.wall[i] === 1, text: TX('prize.hang', { what: name }), verb: TX('prize.verb'), press: (h, u) => TRO_hang(h, p, u) });
    addUse(L0, { thing: p, id: 'mark', r: 14, sight: false, can: h => L0.TRO?.get(h)?.wall[i] !== 1, text: TX('prize.where', { what: name, depth: NUM(d) }) });
    return p;
  });
};
