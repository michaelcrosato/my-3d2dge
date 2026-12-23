/* =============================================================================
 * WHAT AILS A HERO, AND WHAT THE PLACE DOES TO HIM, SEEN ON HIS BODY: all three, over their walk and their fight. The foes' is 30-foe-ails.js (its header has the language; what is drawn beside a body, the ice, the
 * flames, the shade, is its AIL_seen for him too); what a status does is 05-elements.js'.
 *
 * 1. THE WORDS  heroAils(h, rs, dt, md, mlen) says them once a step, after all else his body is told (updateHero, 20-hero.js), all he has: the figure shows the highest (the engine's section 28; Codex and Dan by the rows of
 *    24a-stand-ins.js). burning, sick (the venom, by its stacks), cold with the ice so far up him as a chill's stacks have it, frozen, dizzy (a stun), shocked for a moment as lightning strikes him; ailBleeds: a hand to his
 *    side; ailBowed: the curse on his neck; ailHauls: silk about his legs; wet, till he has shaken it off; coughing in steam; deafened (3).
 *    What the place does: in a gale he leans into it, an arm before his face where it blows into that; on burning ground he hops from foot to foot; on ice a foot goes where he turns too sharply; in the second before the
 *    ground shakes he stands braced, as all do; in the cold of the Rime Deep his breath shows, and he hugs himself where he stands about; by a forge he wipes his brow.
 *    NEVER where a shot leaves from: whatever moves his hands is said only while he does nothing with them (no action, no roll), and a cast or a blow begins from where it would have (tools/hands/ails.mjs holds every one to it).
 * 2. OUT OF THE ICE  frozen, each time the stick is thrown to its other side, and each press, takes TUNE.iceShake seconds off it: shaken from side to side he is out in half the time. The ice cracks at each, and bursts.
 * 3. DEAFENED  a boss's roar (heroRoared, called where it roars as it wakes, comes or changes: 36-bosses.js BOS_intro) has whoever stands within AIL_ROAR of it hold his ears for TUNE.roarDeaf seconds, slower on his feet, the world dull in his player's
 *    own ears: but not one who rolls through it. Whatever he does with his hands ends it: it costs him nothing he asks for.
 * 4. A BLADE OFF A SHIELD  heroRecoils(h, m): the swing is over where it met it, and his arm is thrown back for TUNE.bladeRecoil seconds, over his walk too, at his own pace. It is the rest of his action, so whatever ends that ends it (a
 *    roll, another skill: comboLeft, 25-skills-core.js), and what he presses meanwhile waits for it as for any swing: no press is lost, at whatever pace he clicks. Then his combo goes on from there, and its last blow, as any heavy one,
 *    breaks the guard (MON_heavy). (31-monsters.js MON_shieldBlock; his own copy of a shared world works it out by itself: MON_rebounds, asked by netEcho, 98-net.js.)
 * Not with the moves off. Private names start with AIL_ and HAI_. Its words are lines (24e-hero-ails.lines.json: a tip).
 * ============================================================================= */
/** the engine's ailments, and what has his hands or his whole body: nothing of ours is worn over any of them */
const HAI_TAKEN = ['attack', 'point', 'pose', 'hurt', 'hold', 'held', 'toss', 'dash', 'flip', 'swim', 'hang', 'sit', 'climb', 'pole', 'slide', 'hipSlide', 'slideOn', 'push', 'pull', 'seat', 'cling', 'work', 'workAt'];
const HAI_worn = n => (v, s) => (!v || s.down > 0 || (s.swing !== undefined && s.swing !== null) || HAI_TAKEN.some(k => s[k]) || Object.keys(E.AILMENTS).some(k => s[k] > 0 || s[k] === true) ? null : {});
for (const n of ['ailBowed', 'ailBleeds', 'ailHauls']) E.ACTIONS[n] = { word: HAI_worn(n), rank: 'gesture' /* not words */, fade: .2, out: .22, loop: true, beats: [['worn', 1.4]], pose(J, w, rig) { AIL_POSE[{ ailBowed: 'ailBowed', ailBleeds: 'ailSore', ailHauls: 'ailSilk' }[n]](J, 1, rig); } };
// the same on Codex and Dan: under all that ails them otherwise (24a-stand-ins.js), worn over what they walk
def('moves', 'bleeds', { word: 'ailBleeds', entry: 'ailBleeds', of: 'ailment', not: STD_WORN, state: { ailBleeds: 1 }, gives: 'hand', rate: [7, 14], rank: .008, like: { pose: 'crouch' },   // (Codex holds a torn page to itself; Dan its flank)
  codex: (x, t, s, rig) => ({ L: [6.5, -1, 15.5 + .4 * STD_sin(rig, 5)], palm: [-.2, .95, -.1], gripL: .8, nod: .4, cock: -.22, mask: [.5, -.6, -1.5], shut: .3, leaves: [-2, 1, -4], add: { z: -1.8, tilt: [.16, -.26], at: [0, -1] } }),
  dan: (x, t, s, rig) => ({ armL: [2, -3.4, -5.4 + .4 * STD_sin(rig, 5), -58, -86], nod: .45, look: -.3, jaw: .4 + .1 * STD_sin(rig, 5), add: { z: -2, tilt: [.18, -.3], tail: [-1, -3, 0], footL: [1.5, 0, 0] } }) });
def('moves', 'bowed', { word: 'ailBowed', entry: 'ailBowed', of: 'ailment', not: STD_WORN, state: { ailBowed: 1 }, rate: [5, 14], rank: .006, like: { pose: 'crouch' },   // (Codex's folio hangs shut from its spine; Dan's scythes drag)
  codex: (x, t, s, rig) => ({ L: [6, 7, 7 + .5 * STD_sin(rig, 2.2)], R: [6, 7, 7 - .5 * STD_sin(rig, 2.2)], quill: [.45, .25, -.85], palm: [.2, 0, -1], gripL: .2, nod: .8, mask: [3, 0, -4], shut: .5, halo: [-1, .3, .8], leaves: [-2, .4, -5], add: { z: -5, tilt: [.5, .05 * STD_sin(rig, 1.3)] } }),
  dan: (x, t, s, rig) => ({ arms: [3.5, 4, -9, -86, 12], nod: 1, look: .12 * STD_sin(rig, 1.3), jaw: .3, add: { z: -3.6, tilt: [.45, .05 * STD_sin(rig, 1.3)], tail: [-4, 0, -.6] } }) });
def('moves', 'hauls', { word: 'ailHauls', entry: 'ailHauls', of: 'ailment', not: STD_WORN, state: { ailHauls: 1 }, rate: [8, 14], rank: .012, like: { pose: 'crouch' },   // (silk about the legs: hauled along against it)
  codex(x, t, s, rig) { const k = STD_sin(rig, 4.4), h = Math.max(0, STD_sin(rig, 8.8)); return { L: [8 + 3 * k, 5, 11 + 3 * h], R: [8 - 3 * k, 5, 11 + 3 * h], quill: [.5, .6, .3], palm: [.4, .4, -.8], gripL: 1, nod: .4 - .5 * h, shut: .25 + .2 * h, leaves: [-1, 1, -2], add: { z: -2.5 + 2 * h, tilt: [.4 + .16 * h, .12 * k], turn: .2 * k } }; },
  dan(x, t, s, rig) { const k = STD_sin(rig, 4.4), h = Math.max(0, STD_sin(rig, 8.8)); return { armL: [5 + 4 * k, 4, -5 + 3 * h, -40, 20], armR: [5 - 4 * k, 4, -5 + 3 * h, -40, 20], nod: .3 - .5 * h, jaw: .35 + .4 * h, add: { z: -1.5, tilt: [.35 + .15 * h, .12 * k], turn: .25 * k, tail: [2 * h, 4 * k, .4] } }; } });

/** the idle things of a body at ease that wait while something ails it (24-moves.js) */
const HAI_EASE = ['tap', 'stretch', 'sit', 'doze', 'pant', 'fireside'];
/** how near a boss's roar deafens (from its middle) */
const AIL_ROAR = 120;
/** all that ails hero h, and what the place does to him, said into the state his body is told (rs). md, mlen: the way he is steered on the ground, and how far */
function heroAils(h, rs, dt, md, mlen) {
  const L0 = ED.L; if (MOV.off || !L0 || !L0.map || ED.mode === 'gallery') return; const st = h.st, B = AIL_bag(h), act = h.act, free = !act && h.dodgeT <= 0; let worn = false; const say = (k, v) => { rs[k] = v; worn = true; };
  if (st.freeze) { HAI_iced(h, rs, B); return; } if (B.i) { B.i = false; B.sw = undefined; B.out = ED.t; AIL_splinters(h, .6); }
  if (ED.t - B.out < .24 && free && h.alive && !(h.rig instanceof E.Humanoid)) say('thrownOpen', 1);   // (he bursts out of it: a person's body does that by itself)
  if (st.stun) say('dizzy', Math.max(.01, ailLeft(h, 'stun')));
  if (st.chill) { rs.skin = 'ice'; rs.skinK = ailIce(h); }
  if (!act || (act.free && !(act.rig && (act.rig.fireside || act.rig.sit)))) {   // (what he does on purpose, a chest, a rest by a fire, goes before what he wears)
    if (st.poison) say('sick', clamp(.1 + .09 * (st.poison.n || 1), 0, .9)); if (st.burn) say('burning', true); if (st.curse) say('ailBowed', 1); if (st.bleed) say('ailBleeds', 1); if (st.slow || ED.t - B.silk < .1) say('ailHauls', 1);
    if (st.chill) say('cold', clamp((st.chill.n || 1) / 5, 0, 1)); if (ailDrips(h) > 0 && !rs.swim) say('wet', Math.max(.05, B.wet / AIL.wet)); if (ED.t - B.cough < .3) say('coughing', 1);
  }
  if (st.shock) { if (st.shock !== B.s) { B.s = st.shock; if (!(ED.t - B.z < AIL.again)) B.z = ED.t; } if (free && ED.t - B.z < .12) say('shocked', 1); }   // (the moment it strikes him, where he does nothing else)
  if (B.rc > 0) { B.rc = Math.max(0, B.rc - dt); if (B.rc > 0 && !rs.attack && h.dodgeT <= 0) rs.recoil = B.rc / B.rcT; }   // (off a shield)
  if (B.deaf > 0) { B.deaf = act || h.dodgeT > 0 || !h.alive ? 0 : Math.max(0, B.deaf - dt); if (B.deaf > 0) { say('deafened', 1); h.speedK = (h.speedK === undefined ? 1 : h.speedK) * .6; } }
  if (free) HAI_place(h, rs, dt, md, mlen, L0, B, say);
  if (!worn) return; for (const k of HAI_EASE) if (rs[k]) delete rs[k]; if (!act && rs.pose && rs.pose !== 'cheer') rs.pose = null;
}
/** what the ground and the air of the place do to one whose hands are free */
function HAI_place(h, rs, dt, md, mlen, L0, B, say) {
  const f = (h.z || 0) < 2 ? L0.map.floorAt(h.x, h.y) : null, sp = Math.hypot(h.vx, h.vy);
  if (AIL.quake > 0) { say('brace', Math.min(1, .4 + 2 * AIL.quake)); rs.braceBy = 'floor'; rs.frame = true; }   // (as every foe on the screen: the warning stands in them all)
  else { const w = REG.mechanics.gale.wind(L0, h.x, h.y), k = w ? Math.hypot(w[0], w[1]) : 0; B.gale = approach(B.gale || 0, k, dt * 5); if (w && B.gale > .1) { const a = E.angDiff(h.facing, Math.atan2(w[1], w[0])); say('brace', Math.min(1, B.gale)); rs.braceBy = 'wind'; rs.braceDir = a || 1e-4; rs.frame = true; if (Math.cos(a) < -.25 && B.gale > .3) rs.faceArm = Math.min(1, B.gale * 1.2); } }
  if (f === 'lava') { B.hop = (B.hop || 0) + dt; say('hotFoot', Math.floor(B.hop / .17) % 2 ? 1 : -1); } else B.hop = 0;
  if (f === 'ice') { if (!(B.slipT > 0) && !(ED.t - B.slipAt < 1.6) && sp > 56 && mlen > .3 && Math.abs(E.angDiff(Math.atan2(h.vy, h.vx), Math.atan2(md[1], md[0]))) > 1.2) { B.slipT = .46; B.slipAt = ED.t; sfxAt('hnd_slide', h, { vol: .5, pitch: 1.5 }); } } if (B.slipT > 0) { B.slipT -= dt; if (f === 'ice') say('slip', clamp(1.05 - B.slipT / .46, .05, 1) * .8); }
  // stood about in the cold, or by a forge: his own clock, and nobody after him
  const th = L0.theme && L0.theme.id, T = h.MOV_t; if (T && T.q > 2.6 && sp < 12 && h.idleT > 2.6 && !rs.pose && !rs.sit && !rs.teeter && !rs.balance && ED.mode === 'level') { if (th === 'frost' && !heroWarm(h)) rs.cold = Math.max(rs.cold || 0, .32); else if ((th === 'forge' || (L0.mechs || []).includes('magma')) && !rs.hot && h.idleT % 11 < 4.6) rs.hot = 1; }
  if (th === 'frost' && !(L0.mechs || []).includes('ice')) HAI_breath(h, B, dt);   // (where the ice of the depth breathes for everybody it does so itself: 46-mechanics-a.js)
}
/** his breath in the cold */
function HAI_breath(h, B, dt) {
  if ((B.br = (B.br === undefined ? 1 : B.br) - dt) > 0) return; B.br = 1.9 - (Math.hypot(h.vx, h.vy) > 40 ? .6 : 0); const q = h.rig.head(), c = Math.cos(h.facing), s = Math.sin(h.facing);
  TRS_quiet(() => { for (let k = 0; k < 3; k++) P.add({ kind: 'dust', x: q[0] + c * 2.4, y: q[1] + s * 2.4, z: q[2] - 1.2, vx: c * (12 + k * 5) + (Math.random() - .5) * 4, vy: s * (12 + k * 5) + (Math.random() - .5) * 4, vz: 3 + k, g: -3, drag: 2.4, max: .7 + k * .15, size: .8 + k * .25, color: '#eef6ff' }); });
}
/** he is in the ice: held as he was caught; and he shakes himself out of it (2) */
function HAI_iced(h, rs, B) {
  const f = h.st.freeze, inp = heroInput(h), m = MOV_stick(h); if (!B.i) { B.i = true; B.sw = undefined; B.face = h.facing; if (!h.bot && !heroSeat(h) && ED.depth > 2) tip('ice', () => CAPS(TX('tip.ice.shake'))); }
  let n = 0; if (Math.hypot(m[0], m[1]) > .5) { const a = Math.atan2(m[1], m[0]); if (B.sw === undefined || Math.abs(E.angDiff(B.sw, a)) > 2) { if (B.sw !== undefined) n++; B.sw = a; } }
  for (const a of HAI_TUGS) if (inp.pressed(a)) n++; if (h.dodgeQT === game.time) n++; ailLeft(h, 'freeze');   // (a roll pressed in the ice has been taken up to go off as he is free: updateHero)
  if (n && TUNE.iceShake > 0 && ED.t - (B.tug || -9) > .04) { B.tug = ED.t; MOV.applied = true; f.t -= n * TUNE.iceShake; if (f.k !== undefined) f.k = Math.max(.02, f.k - .2 * n); rs.struggled = true; sfxAt('hnd_ice_take', h, { vol: .5, pitch: 1.35 }); TRS_quiet(() => P.bits(h.x, h.y, 14, 4, FAL_BLUE)); }
  rs.frozen = Math.max(.01, ailLeft(h, 'freeze')); rs.skin = 'ice'; rs.skinK = ailIce(h); h.facing = rs.facing = B.face;   // (he looks where he looked, whichever way he throws the stick)
}
const HAI_TUGS = ['interact'].concat(SLOT_ACTS);
/** boss m roars: whoever stands near and does not roll holds his ears (on another copy of a shared world its own hero alone: every copy hears it by itself) */
function heroRoared(m) {
  if (MOV.off || PTY.vs || !(TUNE.roarDeaf > 0)) return; const H = ED.net === 'client' ? [netOwn()] : ED.heroes;
  for (const h of H) { if (!h || !h.alive || h.dead || heroDodges(h, 0) || h.st.freeze || (h.act && !h.act.free) || Math.hypot(h.x - m.x, h.y - m.y) > AIL_ROAR + (m.r || 5)) continue; MOV.applied = true; if (h.act) endAction(h); AIL_bag(h).deaf = TUNE.roarDeaf; h.aim = h.facing; }
}
/** the world dull in the ears of player 1's hero while he is deaf: how loud all is, 0 to 1 of what he has set (his own copy's; a split's, for all of them) */
const HAI_EAR = { k: 1 };
function HAI_ears(dt) {
  const h = ED.hero, B = h && h.AIL, to = B && B.deaf > 0 && h.alive && !h.dead ? .28 : 1; if (HAI_EAR.k === to) return; HAI_EAR.k = approach(HAI_EAR.k, to, dt * (to < 1 ? 12 : 1.6)); A.musicVolume = OPT.music * HAI_EAR.k; A.sfxVolume = OPT.sfx * (.4 + .6 * HAI_EAR.k); A.applyVolume();
}
BUS.on('step', ({ dt }) => HAI_ears(dt), 'global'); BUS.on('levelEnd', () => { if (HAI_EAR.k < 1) { HAI_EAR.k = 1; applyAudioOpts(); } }, 'global');
/** his blade is thrown back off what it does not go through (m: whose shield; 4). True: it was */
function heroRecoils(h, m) {
  const a = h.act, K = a && a.atk, c = K && (K.current || K); if (MOV.off || !(TUNE.bladeRecoil > 0) || !c || !c.recoil || !c.recoil(TUNE.bladeRecoil)) return false;
  a.moveK = 1; a.moveCancel = false; a.face = null;   // (what is left of his action is his arm coming back: it costs him no step, and no step of his ends it; so what he presses meanwhile waits for it, as for any blow that is not over yet: h.slotQ, 20-hero.js)
  MOV.applied = true; const B = AIL_bag(h); B.rc = B.rcT = TUNE.bladeRecoil; sfxAt('hnd_blade_shield', h, { vol: .9 }); return true;
}
