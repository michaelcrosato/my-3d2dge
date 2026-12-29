/* =============================================================================
 * EACH OF THEM HAS A PLACE (the people and their deeds, 54e-lost.js, their gifts below, 54g-gifts.js)
 * The empty place at the bar, a length of wick between two hands, a sheet that opens out across both palms. The
 * work is theirs, never a stop on the player's way from the stone to the smith. The new people use Emberhold's
 * own greetings, feelings, held tools and talks (56-town.js). They stand aside for him and share a round at the bar.
 *
 * When somebody comes back, the one who missed them most has the first word. Thereafter it is a line a visit.
 * No word of the bell founder before he is home. A newcomer who went straight down hears the call from the square
 * in the islands. A door into the square counts as part of the same visit. Nobody gains a thing merely by talking.
 * ============================================================================= */
const HME_homes = [
  ['mira', 128, 64, Math.PI / 2, 'big', 'me'],
  ['cobb', 352, 188, 1.1, 'low', 'weigh'],
  ['harrow', 291, 289, -.28, 'insist', 'heart'],
  ['ilsa', 534, 319, .22, 'blade', 'you'],
  ['bram', 451, 535, .57, 'weigh', 'tell'],
  ['pip', 351, 404, -.4, 'hop', 'hen'],
  ['seren', 463, 211, .46, 'up', 'heart'],
  ['finch', 420, 455, -.33, 'heart', 'stone']
];
const HME_say = (id, day) => day % 3 === 1 ? TX('kept.b.' + id) : day % 3 === 2 ? TX('kept.c.' + id) : TX('kept.a.' + id);
const HME_name = id => 'HME_person_' /* not words */ + id;
const HME_pt = (n, f, w, z) => [n.x + Math.cos(n.facing) * f - Math.sin(n.facing) * w, n.y + Math.sin(n.facing) * f + Math.cos(n.facing) * w, z];
const HME_reach = (n, rs, side, ...p) => Object.assign(rs, E.contact('hand' + side, HME_pt(n, ...p), E.ease.inOut(n.HME_in)));
const HME_loose = n => !n.duo && !n.busy && !n.talking && !n.serving;

/** The other end of Pip's race. Catch up along the clear stone, turn with him, run for the well when he stops.
 * In a welcome or while Pip is helping at the forge neither child gets in the way of the other. */
function HME_run(n, dt, rs) {
  const K = TOWN.kit, p = TWL_npc('pip'), t = n.lt, run = p && HME_loose(p) && p.pip && p.pip.st !== 'rest' && p.x > 255 && p.x < 542 && p.y > 254 && p.y < 485;
  const [x, y] = run ? HME_pt(p, -15, 8, 0) : t % 9 < 4 ? [467, 376] : n.home;
  if (run && Math.hypot(n.x - p.x, n.y - p.y) < 17 && Math.hypot(p.vx, p.vy) < 4) {
    n.vx = n.vy = 0; n.facing = E.approachAng(n.facing, angTo(n, p), dt * 9);
    if (!n.sign && (!n.HME_again || t > n.HME_again)) { K.tells(n, 'hop'); n.HME_again = t + 3.5; }
  } else if (K.stepTo(n, x, y, run ? 84 : 53, dt)) {
    if (p) n.facing = E.approachAng(n.facing, angTo(n, p), dt * 6);
    rs.pose = 'hips'; rs.expr = 'smile';
  }
  K.pushOut(n);
}
/** The work, wherever the light falls on it. One cycle for the dip, the lift and the turn of the wrist. Hide a tool
 * when its hand is wanted for a greeting. A blow at the bell on his first visit, and then he checks it for cracks. */
function HME_work(n, dt, rs) {
  const i = n.HME, K = TOWN.kit, w = ED.L.TVN;
  if (i === 5) { HME_run(n, dt, rs); return; }
  n.vx = n.vy = 0;
  if (w && w.mood) {
    if (n.HME_mood !== w.mood) {
      K.signs(n, w.round ? 'toast' : w.mood.id === 'cheer' ? 'joy' : 'clapAlong', { bare: true, keep: '' });
      n.HME_mood = w.mood;
    }
    return;
  }
  n.HME_mood = null;
  if (i === 0 && K.stepTo(n, n.home[0], n.home[1], 39, dt) === false) return;
  const a = n.S.facing; n.facing = E.approachAng(n.facing, a, dt * 6);
  if (n.sign || Math.abs(E.angDiff(a, n.facing)) > .02) return;
  const u = (n.lt / [2.4, 4.2, 2, 3, 3.2, 1, 2.8, 5][i]) % 1, wave = Math.sin(TAU * u);
  const ease = (lo, hi) => E.ease.inOut(clamp((u - lo) / (hi - lo), 0, 1)), pull = ease(.09, .58) - ease(.68, .86);
  const hand = (side, ...p) => HME_reach(n, rs, side, ...p);
  n.HME_in = Math.min(1, (n.HME_in || 0) + dt * 5); n.HME_job = { u, pull };
  switch (i) {
    case 0: {   // Ketta, stirring the next pot
      rs.lean = .2 + .16 * pull; hand('R', 8 + .9 * wave, 2 + Math.cos(u * TAU) * 1.6, 15 + 4 * pull); hand('L', 7, -4, 13);
      rs.lookAt = { x: n.x, y: n.y + 10, z: 8 }; break;
    }
    case 1:   // Penn opens a folded map to its full span
      rs.lean = .22 - .14 * pull;
      for (const side of ['L', 'R']) hand(side, 7, (side === 'L' ? -1 : 1) * (3 + 3.8 * pull), 14.5 + 2 * pull);
      rs.lookAt = { x: n.x + 3, y: n.y + 6, z: 12 }; break;
    case 2: case 7: {   // Gant drives a peg. Tarn sounds the bell and listens for the end of it.
      const hit = ease(.06, .42) - ease(.44, .56), near = ease(.44, .56) - ease(.62, .89);
      rs.lean = .17 + near * .27; rs.crouch = near * .16;
      hand('R', 5.5 - 3 * hit + near, 4 + 2 * hit, 16 + 9 * hit - 2.6 * near); hand('L', 7, -3, 13);
      if (u > .55 && u < .68 && !n.HME_struck) {
        n.HME_struck = true; const [x, y, z] = HME_pt(n, 10, 2, 10);
        if (i === 2) P.sparks(x, y, z, 4, null, { color: '#ffd16e' });
        else if (!n.HME_rang) { n.HME_rang = true; P.ring(x, y, 2, 30, '#ffdc90', .45); sfxAt('chime', n, { pitch: .68, vol: .42 }); }
      }
      if (u < .45) n.HME_struck = false; break;
    }
    case 3: {   // Sere checks the string
      const draw = ease(.09, .47) - ease(.61, .7); rs.lean = .12 * (1 - draw);
      hand('L', 8.4, -4.3, 16 + 1.5 * draw); hand('R', 6 - 7 * draw, 1.8 + 2 * draw, 16.5 + draw); rs.expr = draw > .8 ? 'angry' : null; break;
    }
    case 4:   // Kitt measures wick between the hands
      hand('R', 5, 3.7 + 4 * pull, 13 + 4 * pull); hand('L', 6.5, -3.7, 14); rs.lean = .24 - .16 * pull; break;
    case 6:   // Vey shields the flame
      hand('L', 6, -3, 16 + 2.5 * pull); hand('R', 6.8, 2 - 2.4 * pull, 12 + 3 * pull); rs.lean = .18 * pull; break;
  }
}
/** Draw from both wrists, including throughout the ease in and out. The string and sheet never assume that an
 * elbow has made it all the way to the mark. */
function HME_tools(g, x, y, v, n) {
  const J = n.rig.J, job = n.HME_job; if (!job || !J.handL || n.HME_in < .45 || n.duo) return;
  const f = q => rigScreen(n.rig, q, x, y, v), k = v.zoom || 1, A = f(J.handL), B = f(J.handR), point = (p, dx, dy) => [p[0] + k * dx, p[1] + k * dy];
  const line = (p, q, c, w = 1) => px.line(g, p[0], p[1], q[0], q[1], c, Math.max(1, w * k)), dot = (p, d, c) => px.disc(g, p[0], p[1], d * k, c);
  switch (n.HME) {
    case 0: { const end = f([12, 0, 12.4 + 2 * job.pull]); line(B, end, '#5a321a', 2); line(B, end, '#f6cd80'); dot(end, 1.55, '#dd8a3d'); break; }
    case 1: {
      const D = f([9, 0, 10.5]), C = f([7.5, 0, 17.4 + 2 * job.pull]), left = point(A, 0, 5), right = point(B, 0, 5);
      px.poly(g, [left, D, right, B, C, A], '#e3ba77'); line(left, D, '#6f402a'); line(D, right, '#623c34'); line(A, C, '#fff4ce'); line(C, B, '#fff4ce'); line(C, D, '#bb9554');
      const mark = point(D, 1, -2.3); line(A, mark, '#775337'); line(point(mark, -1, -1), point(mark, 1, 1), '#af321d'); line(point(mark, 1, -1), point(mark, -1, 1), '#af321d'); break;
    }
    case 2: case 7: {
      const swing = smooth((job.u - .44) / .12) - smooth((job.u - .72) / .28), V = E.V3;
      const shaft = V.lerp(V.norm([2, 1, 6]), V.norm(V.sub([10, 2, 11], J.handR)), swing);
      const p = f(V.add(J.handR, V.mul(V.norm(shaft), 4.7)));
      line(B, p, '#553322', 2); line(B, p, '#b17641'); line(point(p, -2, 0), point(p, 2, 0), n.HME === 2 ? '#b5b8c3' : '#815237', 3); break;
    }
    case 3: {
      const lo = f(E.V3.add(J.handL, [-2.4, 0, -10])), hi = f(E.V3.add(J.handL, [-2.4, 0, 10]));
      line(lo, A, '#ffb35f', 1.6); line(A, hi, '#ffb35f', 1.6); line(lo, B, '#eecfb0'); line(hi, B, '#eecfb0'); dot(A, 1.8, '#8c4131'); break;
    }
    case 4: { const tail = point([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], 0, 5.5 - job.pull * 4);
      line(A, tail, '#ebbb68', 1.4); line(tail, B, '#ebbb68', 1.4); dot(B, 1.5, '#ff7c2b'); break; }
  }
  function smooth(a) { return E.ease.inOut(clamp(a, 0, 1)); }
}

/** Emberhold's own talk and turns of the head. The hands he remembers from the rescue are the same hands that work
 * and speak here. Ask again and the tradesperson has something to say about the last journey too. */
function HME_near(n) {
  const W = ED.L.HME_house; if (!W || !HME_loose(n) || ED.L.TVN?.mood || ED.L.TVN?.news) return;
  n.greetT = 1.85; n.waveT = 0; n.rig.kick(1.6); TOWN.kit.tells(n, HME_homes[n.HME][5]);
  if (W.quiet > 0 || n.bubble || UI.modal || ED.L.TWL?.C?.on) return;
  say(n, HME_say(n.HME, W.day), 2.6); W.quiet = 2.85;
}
function HME_chat(n) {
  n.bubble = null;   // the greeting gives way to the answer in the box
  const i = n.HME, lines = [TX('kept.gift.' + i), HME_say(i, ED.L.HME_house.day + 1 + (n.HME_chat || 0))];
  n.HME_chat = (n.HME_chat || 0) + 1;
  n.hands = [[HME_homes[i][4], 'you'], [HME_homes[i][5], 'tell']]; return lines;
}
function HME_station(l, n) {
  const i = n.HME, K = TOWN.kit, [x, y] = i === 0 ? [128, 76] : HME_pt(n, 10, 2, 0);
  if (i === 0) addThing(l, K.piece('HME_soup' /* not words */, x, y, 0, (r, g) => {
    const z = MOV_tall(r.view);
    K.cyl(r, g, x, y, 10.8 * z, 12.5 * z, 4, '#a94929', { top: '#ffba43', band: '#ffcf8a', bands: [12.1 * z] });
    const [u, v] = r.w(x, y, 12.6 * z); px.dot(g, u - 1, v, '#fff3ce');
  }));
  if (i === 2 || i === 7) addThing(l, K.piece('HME_block' /* not words */, x, y, 0, (r, g) => {
    const z = MOV_tall(r.view), bell = i === 7, a = n.S.facing;
    K.obox(r, g, x, y, 0, 4 * z, 3.8, 6, a, '#a36d45', '#663923');
    if (bell) {
      for (const [lo, hi, rad] of [[4, 5, 5], [5, 7, 4], [7, 10, 3.5], [10, 11, 2]]) K.cyl(r, g, x, y, lo * z, hi * z, rad, '#996436', { top: '#c28c52' });
      K.cyl(r, g, x, y, 5.3 * z, 5.8 * z, 4.4, '#42262c', { top: '#5a3630' });
      K.cyl(r, g, x, y, 8.4 * z, 9 * z, 3.8, '#674125', { top: '#f1bd6b' });
    } else {
      K.obox(r, g, x, y, 4 * z, 9.5 * z, 4, 6.5, a, '#b2a6a0', '#827779');
      K.cyl(r, g, x, y, 9.5 * z, 11 * z, 1.3, '#7c5534', { top: '#ffd983' });
    }
  }));
}
for (const p of HME_cast) {
  const i = p.id, [, x, y, a] = HME_homes[i];
  TOWN.kit.npc(HME_name(i), {
    name: CAPS(p.name), title: TX('kept.role.' + i), rig: p.look, at: [x, y], facing: a, talkR: i === 0 ? 16 : 20, voice: p.child ? 1.68 : i === 7 ? .78 : 1.02,
    keepFacing: true, story: HME_chat, hears: ['feelFor', {}], near: HME_near, work: HME_work, idle(n) { if (!n.HME_job) n.HME_in = 0; n.HME_job = null; },
    items: () => i === 6 ? [{ kind: 'lantern', hand: 'L', color: '#ffcb53' }] : [], drawExtra: HME_tools
  });
}

/** No one loses a counter or a footpath. Each visitor can talk at the old workbench, or meet its new neighbour.
 * Only names already home go into this room. An old saved hero knows none of them. */
function HME_place(l, o) {
  const party = ED.heroes, lead = party[0];
  if (!lead || !HME_ok() || ED.staged || (!l.emberhold && !l.TVN)) return;
  const home = party.reduce((bits, h) => bits | HME_bits(h), 0), newDay = l.emberhold && o.arrive !== 'door' && o.arrive !== 'quarter';
  const W = l.HME_house = { folk: [], home, day: 0, t: 0, quiet: 0, asked: false, told: false };
  for (const h of party) {
    const D = TWL_deeds(h);
    if (home && newDay) D.calls = ((Number.isSafeInteger(D.calls) ? D.calls : 0) + 1) % 300;
    if (h === lead) W.day = D.calls || 0;
  }
  for (const p of HME_cast) if ((home & (1 << p.id)) && (p.id === 0) === !!l.TVN) {
    const n = TOWN.kit.person(l, HME_name(p.id)); n.HME = p.id; n.S = { ...n.S };
    const body = l.things.find(q => q.n === n); if (body) body.solid = false;
    n.greeted = game.time - 9; W.folk.push(n); HME_station(l, n);
  }
}
// A friend on the other side of a house can stand in the middle of a conversation in profile.
// Only the nearer people in this view get the full light. A talk, the old welcome and a joint action take precedence.
function HME_clear(n, r) {
  const W = ED.L && ED.L.HME_house;
  if (!W?.home || n.talking || n.duo || n.TWL_crowd || n.bubble) return 1;
  let alpha = 1;
  for (const h of viewHeroes(r)) if (h && h.alive) {
    const d = Math.abs(h.y - n.y); if (d < 43) continue;
    const near = W.folk.some(q => q !== n && Math.abs(q.y - h.y) < 35 && Math.abs(q.x - n.x) < 18);
    if (near || Math.abs(n.x - h.x) < 16) alpha = Math.min(alpha, 1 - .82 * clamp((d - 43) / 42, 0, 1));
  }
  return alpha;
}
/** The cook comes in behind the bar. Pip has found a race partner. Neither pair ever needs the player's hands. */
function HME_meet(l, W, n, q) {
  if (!q || !HME_loose(q)) return;
  if (q.HME === 5 && l.TWL && Math.hypot(q.x - n.x, q.y - n.y) < 28 && !n.seat) {
    TWL_meet(l.TWL, n, q, 'highFive', { on: { clap: () => sfxAt('hnd_grip', n, { pitch: 1.4 }) } }); return;
  }
  if (q.HME !== 0 || !l.TVN) return;
  // A customer may be at any stool. Stand where the two heads have a little room in profile too.
  const free = x => Math.min(...ED.heroes.map(h => Math.abs(h.x - x)));
  const x = [107, 124, 88].sort((a, b) => free(b) - free(a))[0];
  const pair = E.together(n, q, 'hug', { along: [1, 0], at: [x, 64], map: l.map }); if (!pair) return;
  for (const a of [n, q]) { TOWN.kit.hush(a, true); TOWN.kit.setIK(a, null, 1); a.greetT = a.waveT = 0; a.duo = pair; a.HME_job = null; }
  W.pair = pair;
}

/** His friend asks before he is found. Once home, his name has priority until the right person can say it.
 * Only one such line a visit, and the cooks never speak over news of a descent. */
function HME_words(l, W, dt) {
  if (W.pair) { if (W.pair.update(dt)) return; W.pair = null; }
  W.t += dt; W.quiet = Math.max(0, W.quiet - dt);
  if (W.t < 1.45 || W.quiet || W.told || UI.modal || talk.open || l.TWL?.C?.on || l.TVN?.mood || l.TVN?.news || !HME_ok()) return;
  const H = ED.heroes, pending = H.reduce((a, h) => a | (h.deeds?.welcome || 0), 0) & W.home;
  const available = n => n && !n.bubble && !n.duo && !n.talking && (l.TVN || !n.busy) && H.some(h => h.alive && HND_hand(h) && !h.act && d2(h.x, h.y, n.x, n.y) < 96 * 96);
  const speak = (n, id, met) => {
    const text = met ? TX('kept.glad.' + id) : TX('kept.ask.' + id);
    say(n, text, 3.1); n.greetT = 2.1; n.waveT = 0; TOWN.kit.tells(n, met ? 'hop' : 'heart');
    W.quiet = 3.3;
    if (met) {
      for (const h of H) if (h.deeds?.welcome) h.deeds.welcome &= ~(1 << id);
      const q = W.folk.find(v => v.HME === id);
      if (q && HME_loose(q)) { q.greetT = 1.8; TOWN.kit.tells(q, 'heart'); }
      HME_meet(l, W, n, q); W.told = true; saveGame();
    } else W.asked = true;
  };
  for (const up of [true, false]) for (const p of HME_cast) {
    const i = p.id;
    if (up ? !(pending & (1 << i)) : i === 7 || W.asked || (W.home & (1 << i))) continue;
    const friend = TWL_npc(HME_homes[i][0]);
    if (available(friend)) { speak(friend, i, up); return; }
  }
}
BUS.on('step', ({ dt, L: l }) => { if (l && l.HME_house) HME_words(l, l.HME_house, dt); }, 'global');
BUS.on('levelStart', ({ L: l }) => {
  const h = ED.heroes[0];
  if (l?.depth === 3 && HME_ok() && !ED.staged && h?.newcomer && h.visits?.[3] === 1 && !HME_here(h, 0)) notify(TX('kept.echo'), '#ffe5a5', 3.2);
}, 'global');
{
  const before = TOWN.build;
  TOWN.build = (o = {}) => { const l = before(o); HME_place(l, o); return l; };
}
