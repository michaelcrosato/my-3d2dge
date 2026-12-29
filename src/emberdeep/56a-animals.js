/* =============================================================================
 * THE TOWN'S ANIMALS, IN SOMEBODY'S HANDS: Duchess caught and handed to Pip, the tavern's cat stroked (DESIGN.md, Hands: beasts)
 * Pip has run after his hen for as long as there has been a town, and never had her. She runs from whoever runs (56-town.js); who stands still by her, or comes at a walk, may stoop for her: he creeps up, his hands
 *   close on her, and she lies in the crook of his arm. He walks about with her, a little slower; Pip comes running and hops round him. The use key puts her into Pip's arms, who cannot believe
 *   it, says so, gives what is in his pocket (once a visit) and has her for a while; anywhere else it sets her down. A roll, and she is off in a cloud of feathers.
 * The cat by the tavern's door is stroked where she lies: she purrs, and some of her luck is his for TUNE.catLuck seconds (magic and gold find), wherever he goes.
 * Both animals stay 56-town.js's things; what is here is what hands do with them. c.by: in whose arms the hen is (a hero, or Pip). With the moves off neither has a use.
 * Its words are lines (56a-animals.lines.json: animals.*). Names start with ANI_. tools/hands/animals.mjs; films: tools/films/animals.mjs.
 * ============================================================================= */
A.define('ani_purr', [{ wave: 'saw', freq: 27, to: 25, dur: 1.1, vol: .05, attack: .15, vib: [2.1, .1], hold: true }, { wave: 'triangle', freq: 214, to: 198, dur: 1.1, vol: .05, attack: .15, vib: [26, .3], hold: true }, { wave: 'noise', freq: 620, to: 540, dur: 1.05, vol: .06, attack: .2, q: 2.2 }]);   // a cat, content
const ANI = { reach: 18, creep: 46, keeps: 9 };   // (reach: past his edge and hers; keeps: the seconds Pip has her before she is off again)
/** in the crook of his arm she looks out past his elbow (so much from the way he goes), her head up, and turns it this way and that: seen from most sides there is a comb and a beak to her, and not a white egg on his arm (an act of our own over the engine's `held`: section 33) */
E.BEAST_ACTS.peers = { beats: [['peers', 1]], loop: true, much: true, fade: .25, out: .15, rows: [[0, { z: [.28, .45], dn: [.1, 0], o: 1 }]] };
const ANI_OUT = .55;
const ANI_snd = (id, at, o) => { const K = TOWN.kit; if (K) K.tsfx(K.snd[id], at.x, at.y, o); };
/** is animal t, who lies where a person stands (the cat, by the bard), nearer to hero h than whatever else in town asks for the use button (townUse, 90-scenes.js: a person, a door, a chest; by the waystone it is always the waystone's). Who runs about (the hen, a hound at his heel)
 *  has it where nobody else wants it: !townUse */
function ANI_nearest(h, t) { const L0 = ED.L, W = L0.waystone, d = Math.hypot(t.x - h.x, t.y - h.y), over = (q, r) => { const l = Math.hypot(q.x - h.x, q.y - h.y); return l < r && l < d; }; return !(W && Math.hypot(W.x - h.x, W.y - h.y) < 22) && !(L0.npcs || []).some(n => over(n, n.S.talkR || 26)) && !(L0.uses || []).some(u => over(u, u.r)); }
const ANI_feathers = (c, n) => TRS_quiet(() => { for (let i = 0; i < n; i++) P.add({ kind: 'bit', x: c.x + TRS_r(-3, 3), y: c.y + TRS_r(-3, 3), z: (c.z || 0) + 6, vx: TRS_r(-34, 34), vy: TRS_r(-34, 34), vz: TRS_r(16, 46), g: 34, drag: 3, max: 1.3, size: 1, color: i & 1 ? '#ffffff' : '#ece6da' }); });

/* ---------- the hen ---------- */
/** she lies in somebody's arm: where that has her, and how she looks there (56-town.js, her update) */
function ANI_held(c, dt) {
  const b = c.by, q = E.cradled({ x: b.x, y: b.y, z: b.z || 0, facing: b.facing, size: b.rig && b.rig.o && b.rig.o.size || 1 }, c); if (!ED.heroes.includes(b) && !(ED.L.npcs || []).includes(b)) { ANI_loose(c, b); return; }
  const k = 1 - Math.exp(-dt * (c.heldT < .5 ? 11 : 60)); c.heldT += dt; c.x = lerp(c.x, q.x, k); c.y = lerp(c.y, q.y, k); c.z = lerp(c.z, q.z, k); c.vx = c.vy = c.vz = 0; c.face = E.lerpAng(c.face, b.facing + ANI_OUT, k); c.flap = Math.max(0, c.flap - dt * 2.5); c.rig.update(dt, Object.assign(q.its, { x: c.x, y: c.y, z: c.z, facing: c.face, peers: 1, lookAt: { yaw: .6 * Math.sin(c.heldT * 1.1) + .25 * Math.sin(c.heldT * 2.7), pitch: .1 } }, c.flap > .3 ? { flap: 1 } : null)); if (Math.random() < dt * .35) ANI_snd('cluck', c, { vol: .5 });
}
/** she is on her own feet again; from: away from whom (left out: she is set down, and stays) */
function ANI_loose(c, from) { c.by = null; c.z = Math.max(0, Math.min(c.z, 12)); if (from) { c.flee(from, 1.2); c.vz = 60; ANI_snd('squawk', c); ANI_feathers(c, 9); } else { c.st = 'peck'; c.t = 2; c.vz = 0; ANI_snd('cluck', c); } collideUnit(c); }
/** hero h creeps up to her and has her (her use's press); she is off if he is too slow about it */
function ANI_catch(h, c, u) {
  MOV.applied = true; let part = 'creep', q = 0; const A0 = new E.Action('coax', { body: h, speed: 2.4 });
  return startAction(h, { name: 'ANI_catch' /* not words */, atUse: u, cancel: true, frail: true, quiet: true, moveK: 0, face: angTo(h, c), rig: { pose: 'crouch' },
    update(dt) {
      this.t += dt; q += dt; if (c.by) return false; const d = Math.hypot(c.x - h.x, c.y - h.y), a = angTo(h, c); h.facing = E.approachAng(h.facing, a, dt * 12); c.t = Math.max(c.t, .3); if (c.st !== 'flee') { c.st = 'peck'; c.vx *= .8; c.vy *= .8; }
      if (part === 'creep') { const near = d < 11.5; h.vx = near ? 0 : Math.cos(a) * ANI.creep; h.vy = near ? 0 : Math.sin(a) * ANI.creep; if (near) { part = 'stoops'; q = 0; } else if (q > 1.1 || c.st === 'flee' || d > 46) { if (c.st !== 'flee') c.flee(h, 1); return false; } return true; }
      h.vx = h.vy = 0; A0.update(dt); this.rig = A0.rigState(); if (q < .2) return true; ANI_carry(h, c); return true;
    } });
}
/** he has her on his arm, and goes where he likes with her */
function ANI_carry(h, c) {
  c.by = h; c.heldT = 0; c.flap = 1; c.caught = (c.caught || 0) + 1; ANI_snd('squawk', c, { pitch: .85, vol: .7 }); ANI_feathers(c, 5); const u = c.use, pip = () => (ED.L.npcs || []).find(n => n.id === 'pip'), near = () => { const n = pip(); return n && !n.TRN_fetch && Math.hypot(n.x - h.x, n.y - h.y) < 30 ? n : null; }; let given = false;
  return startAction(h, { name: 'ANI_hen' /* not words */, atUse: u, cancel: true, moveK: .82, rig: { carryCradle: -1, expr: 'smile' }, k: 0,
    use: () => (near() ? ['{key:interact} ' + TX('animals.use.give'), TX('animals.verb.give'), () => { given = true; ANI_gives(h, near(), c); }] : ['{key:interact} ' + TX('animals.use.down'), TX('animals.verb.down'), () => { given = true; ANI_loose(c, null); }]),
    update(dt) { this.t += dt; if (given || c.by !== h) return false; this.rig = { carryCradle: -1, expr: this.t < 1.4 ? 'smile' : null }; return ED.L.duchess === c; },
    end() { if (c.by === h) ANI_loose(c, h.dodgeT > 0 ? h : null); } });
}
/** into Pip's arms: he cannot believe it, and turns out his pocket */
function ANI_gives(h, n, c) {
  c.by = n; c.heldT = 0; c.flap = .6; n.ANI_has = ANI.keeps; n.facing = angTo(n, h); n.vz = 70; say(n, TX('animals.pip.thanks_' + (1 + (c.caught - 1) % 3)), 3); ANI_snd('giggle', n); TRS_quiet(() => { P.glints(n.x, n.y, 18, 10, '#ffe070', 14); P.ring(n.x, n.y, 3, 22, '#ffd9a0', .4); }); sfx('chime', { vol: .5, pitch: 1.2 });
  const L0 = ED.L; if (!L0.ANI_paid) { L0.ANI_paid = true; const g = 15 + 6 * Math.max(1, h.maxDepth || 1); for (let i = 0; i < 3; i++) dropLoot('gold', n.x, n.y, { n: Math.ceil(g / 3), z: 14 }, h); sfxAt('hnd_coins', n); }
}
/** what Pip does while she is caught (his work, 56-town.js; true: this is it): hops round whoever has her, holds her himself; and then she is off again */
function ANI_pip(n, dt, rs, c) {
  if (!c.by) return false; n.pip = { st: 'laugh', t: 1.2 }; n.z = Math.max(0, n.z + (n.vz = (n.vz || 0) - 320 * dt) * dt); if (n.z <= 0) n.vz = 0; rs.z = n.z;
  if (c.by === n) {   // his own arms round her: he sways, and does not let anybody look at her too long
    n.ANI_has -= dt; n.vx = n.vy = 0; rs.carryCradle = -1; rs.expr = 'smile'; const h = nearestHero(n.x, n.y); n.facing = E.approachAng(n.facing, (h ? angTo(n, h) : 0) + Math.sin(game.time * 1.3) * .5, dt * 4); if (n.ANI_has <= 0) { say(n, TX('animals.pip.gone'), 2.2); ANI_loose(c, n); } return true;
  }
  const h = c.by, d = Math.hypot(h.x - n.x, h.y - n.y), a = angTo(n, h); n.facing = E.approachAng(n.facing, a, dt * 9); rs.expr = 'shout';
  if (d > 24) { const w = Math.hypot(n.x - ED.L.waystone.x, n.y - ED.L.waystone.y) < 34 ? .9 : 0; n.vx = Math.cos(a + w) * 74; n.vy = Math.sin(a + w) * 74; } else { n.vx = n.vy = 0; rs.pose = 'cheer'; if (n.z <= 0) n.vz = 74; if (!n.ANI_said || n.ANI_said !== c.caught) { n.ANI_said = c.caught; say(n, TX('animals.pip.sees'), 2.4); ANI_snd('giggle', n); } } return true;
}
const ANI_henUse = c => ({ thing: c, r: ANI.reach, rank: -2, fight: true, can: h => !c.by && c.st !== 'flee' && c.z <= 0 && Math.hypot(h.vx, h.vy) < 34 && !townUse(ED.L, h), text: () => TX('animals.use.catch'), verb: () => TX('animals.verb.catch'), press: h => { ANI_catch(h, c, c.use); return true; }, bot: () => false });

/* ---------- the cat ---------- */
/** a hound that has come too near the cat, or null: she makes a hoop of her back at it (it keeps its distance: it lies down at 40) */
const ANI_dogs = t => ED.allies.find(a => a.kind === 'hound' && a.alive && Math.hypot(a.x - t.x, a.y - t.y) < 34) || null;
/** the words her body has of a hand on her, or null */
const ANI_stroked = t => HOU_stroked({ x: t.x, y: t.y, facing: t.face });
/** hero h strokes the cat (her use's press): she purrs, and some of her luck is his */
function ANI_strokes(h, t, u) {
  const A0 = new E.Action('pet', { body: h, other: { x: t.x, y: t.y, z: 0, facing: t.face, r: t.r, h: 7 }, rig: t.rig, from: game.view, map: ED.L.map, time: 2, speed: 1.15 }); if (A0.far || A0.done) return false; let told = 0, luck = false;
  return startAction(h, { name: 'ANI_strokes' /* not words */, atUse: u, cancel: true, frail: true, quiet: true, moveK: 0, rig: A0.rigState(),
    update(dt) {
      this.t += dt; const on = A0.update(dt), go = MOV_stick(h); this.rig = A0.rigState(); t.awake = 1; if (A0.beat === 'stroke' && this.t > told) { told = this.t + 1; sfxAt('ani_purr', t); if (!luck) { luck = true; HOU_tells('hearts', t.x, t.y - 2, 3); ANI_luck(h); } }
      if (A0.beat !== 'step' && Math.hypot(go[0], go[1]) > .3) return false; this.free = A0.beat === 'up'; return on;
    } });
}
/** a cat's luck: a little more is found, for a while */
function ANI_luck(h) {
  const b = h.buffs.find(q => q.id === 'ANI_luck'); if (b) b.t = Math.max(b.t, TUNE.catLuck); else { h.buffs.push({ id: 'ANI_luck' /* not words */, name: TX('animals.luck'), color: '#ffc86a', glyph: 'stars', t: TUNE.catLuck, stats: { magicFind: 15, goldFind: 15 } }); computeStats(h); }
  TRS_quiet(() => P.glints(h.x, h.y, 18, 10, '#ffc86a', 16)); sfx('chime', { vol: .35, pitch: 1.4 });
}
const ANI_catUse = t => ({ thing: t, r: 15, rank: -2, fight: true, can: h => !(t.run > 0) && !ANI_dogs(t) && ANI_nearest(h, t), text: () => TX('animals.use.stroke'), verb: () => TX('animals.verb.stroke'), press: h => ANI_strokes(h, t, t.use), bot: () => false });
/** Emberhold, as he comes to it: what hands may do with its two animals */
{ const built = TOWN.build; if (built) TOWN.build = o => { const L0 = built(o); if (L0.emberhold && !MOV.off) for (const t of L0.things) if (t.kind === 'chicken') addUse(L0, ANI_henUse(t)); else if (t.kind === 'cat') addUse(L0, ANI_catUse(t)); return L0; }; }

/* ---------- Codex's and Dan's way of it: between its covers; in the bend of two scythes ---------- */
def('moves', 'carry_cradle', { word: 'carryCradle', entry: 'carryCradle', side: true, state: { carryCradle: 1 }, much: () => 1, gives: 'none', rate: [9, 7], rank: 2, instead: ['hold'], like: { pose: 'block' },
  codex: (x, t, s, rig) => ({ L: [6.6, 4.4, 16.5 + .4 * Math.sin(rig.t * 2.4)], R: [6.4, 3.2, 13.2], palm: [.2, -.8, .5], gripL: .2, gripR: .4, quill: [-.3, .5, .8], shut: .3, wide: .1, nod: .35, look: .25, leaves: [.6, .4, 0] }),
  dan: (x, t, s, rig) => ({ L: [7, 3.4, 12.6 + .4 * Math.sin(rig.t * 2.4), 6, 104], R: [6.4, 2.8, 10.2, -4, 108], nod: .35, look: .2, jaw: .12, tail: [2, 3 * Math.sin(rig.t * 3), .4] }) });
window.__edAnimals = { ANI, catch: ANI_catch, carry: ANI_carry, gives: ANI_gives, loose: ANI_loose, strokes: ANI_strokes, luck: ANI_luck };
