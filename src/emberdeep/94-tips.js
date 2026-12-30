/* =============================================================================
 * TIPS: one-time hints, each said once per save (h.tips), one at a time, when there is time to read it
 * A part asks with tip(id, text, color, dur) at the moment something first matters. Whether that is said, and when, is decided here and nowhere else, so that however much there is to say at once (the third depth is the first
 * where any of it is) he reads one thing at a time, and none of it over a fight.
 *
 * 1. IN ITS TURN. What is asked for waits in a queue, which runs on into the next depths. Its next one is said when
 *      - nothing else stands in the column of notices, and no title is up: the depth's card, a boss's name, a panel, the fall of a boss (its column of light, its chest)
 *      - no foe that knows of a hero is within TIP_K.near of him, no boss is awake, and he has the floor under him: he does not hang, swing, ride, swim, nor does anybody hold him
 *      - the last one has been gone for TIP_K.gap seconds, and no more than TIP_K.turns were said in the last minute
 *      - it still holds: ok(h) (life low and a flask left; he stands at the rope). One that does not waits until it does, and those after it go before it. Of those that hold the lowest rank goes first, the bag's before all
 *    A fight that comes takes it away, and if he can hardly have read it by then it is said again another time.
 * 2. AT ONCE. One with now(h) is about this very moment: a Warden is about to ring, ice has him, arms hold him, he hangs by the edge. It waits for a title at most, stands first and alone (60-ui-core.js, NT), over a fight too, and
 *    goes when its moment has passed and it has stood long enough to be read. With onlyNow it goes as soon as the moment ends: do not tell someone to mash buttons when a press would already roll or swing.
 *    One whose moment passes before it can be said is not spent. With those there are never more than TIP_K.most in a minute.
 * 3. NEVER WHAT HE KNOWS. TIP_did(h, what) keeps what player 1 has done by his own hand, with his save ('did:...' in h.tips), in the two depths of the opening too, where no tip is said (tipHush). did names the deed that makes
 *    a tip needless: it is not said after it, and goes if it stands. too: another tip that this one says as well.
 * TIPS says all that of each tip by its id. A part that comes later gives its own as tip's last argument ({ rank, ok, now, did }); one that says nothing of when it holds is said within TIP_K.late seconds, or unspent not this time.
 * A dead hero gets none: the death screen is his. Tips are player 1's: a seat's level, dodge or blow teaches him nothing. None in a 52in1 round, in versus, in a clip, nor to an autopilot.
 * Its words are lines (94-tips.lines.json: tip.<tip's id>.<what it says>, a sentence each; DESIGN.md, Words): TXS joins a
 * tip's sentences as the notice's segments, CAPS sets them in capitals, and a sentence for one device (.mouse .pad .touch)
 * shows on that device only. The tip's own id (h.tips) is a save key, not a line.
 * ============================================================================= */
/** near: a foe's distance that makes a fight; gap: seconds from the end of one to the next; turns, most: how many in a minute, of those in their turn, of all; rest: how long the picture is quiet before one is said; read: the least a moment's
 *  tip stands; late: how long one waits of which nobody says when it holds */
const TIP_K = { near: 110, gap: 9, turns: 3, most: 4, rest: 1, read: 3, late: 12 };
/** h: whose they are; q: those that wait, as they were asked for; t: his seconds of play; free: before then none is said in its turn; said: when each of the last minute was; up: the one that stands */
const TIP = { h: null, q: [], t: 0, free: 0, said: [], up: null };
let TIP_hold = 0;   // game.real until which tips wait (a boss's roar and name card, a boss's fall)
/** what player 1 stands at (a use of 17-hands.js) has this tip */
const TIP_at = (h, id) => !!(h.HND_u && h.HND_u.tip && h.HND_u.tip[0] === id);
/** the tips of the game, each by its id (its save key): the header, 1 to 3 */
const TIPS = {
  warden: { now: () => ED.foes.some(TIP_rings) }, ice: { now: h => !!h.st.freeze }, held: { did: 'free', onlyNow: true, now: h => !!h.act && h.act.name === 'HLD_held' /* not words */ }, ride: { did: 'ride', now: h => TIP_at(h, 'ride') },
  ledge: { now: h => !!h.act && h.act.name === 'MOV_hang' /* not words */ && h.act.part !== 'climb' }, swim: { now: h => !!(h.act && h.act.swims) },
  'lot:legend': { rank: 0, too: 'lot:bag', ok: h => LOT_betters(h).some(it => it.rarity >= 3) }, 'lot:bag': { rank: 0, did: 'bag', ok: h => LOT_betters(h).length > 0 },
  potion: { rank: 1, did: 'potion', ok: h => h.potions > 0 && !(h.potionT > 0) && h.hp < h.maxHp * .45 }, points: { rank: 1, did: 'skills', ok: h => HUD_points(h).some(n => n > 0) },
  silent: { rank: 1, did: 'silent', ok: h => !!h.exeCur && h.exeCur.kind === 'silent' }, finish: { rank: 1, did: 'finish', ok: h => !!h.exeCur && h.exeCur.kind === 'finish' },
  keg: { rank: 2, did: 'keg', ok: h => TIP_at(h, 'keg') }, rope: { rank: 2, did: 'rope', ok: h => TIP_at(h, 'rope') }, cable: { rank: 2, did: 'cable', ok: h => TIP_at(h, 'cable') },
  elite: { rank: 2, did: 'elite', ok: h => ED.foes.some(m => m.alive && m.elite === 2 && Math.hypot(m.x - h.x, m.y - h.y) < 240) }, brazier: { rank: 2, ok: h => ED.L.things.some(t => t.kind === 'BRZ_brazier' && t.lit && Math.hypot(t.x - h.x, t.y - h.y) < 140) },
  roll: { rank: 3, did: 'dodge' }, hurl: { rank: 3, did: 'hurl' }, exit: { rank: 4, did: 'portal' }, perfect: { rank: 5, did: 'perfect', ok: h => TIP_knows(h, 'dodge') || h.tips.includes('roll') }, filter: { rank: 6, did: 'labels', ok: () => OPT.labels > 0 }
};
/** a Warden that has seen him and has not rung yet (32-wardens.js) */
function TIP_rings(m) { return m.alive && !!m.alarmed && !!m.ai.wd && !m.ai.wd.rung; }
/** no tip is said now: in the two depths that open the game what is new shows itself (59-opening.js, 3). None is spent, so it comes later */
const tipHush = () => !!(ED.L && ED.L.rec && ED.L.rec.stage);
/** may h be told anything at all here */
const TIP_may = h => !!h && !ED.demo && !HUB.active && !PTY.vs && !tipHush() && !(h.bot && BOT_RUN.on) && !!h.alive && !h.dead;
/** tip id (its save key) shows text once per save: a string, or a function that makes it (made only when it shows). It waits its turn, or its moment (the header); o: what TIPS has not of it */
function tip(id, text, color = '#bff6ff', dur = 5, o = null) {
  const h = ED.hero; if (!TIP_may(h)) return; TIP_whose(h);
  const S = o || TIPS[id] || { until: TIP.t + TIP_K.late }, T = h.tips || (h.tips = []); if (T.includes(id) || TIP_knows(h, S.did) || TIP.q.some(q => q.id === id)) return;
  TIP.q.push({ id, text, color, dur, S });
}
/** the queue is hero h's: another hero (another game, another character) begins with none */
function TIP_whose(h) { if (TIP.h !== h) Object.assign(TIP, { h, q: [], t: 0, free: 0, said: [], up: null }); }
/** hero h has done `what` by his own hand: what would have told him of it is needless from now on */
function TIP_did(h, what) { if (!what || !h || h !== ED.hero || ED.demo || PTY.vs || HUB.active || !HND_hand(h) || TIP_knows(h, what)) return; (h.tips || (h.tips = [])).push('did:' + what); }
const TIP_knows = (h, what) => !!what && !!h.tips && h.tips.includes('did:' + what);
/** seconds till no title has his eye: the level card, a panel, a boss's name, a boss that fell (its kill hands out the level-ups before 'bossDown' is heard) */
function TIP_title() {
  const B = ED.boss, fell = B && !B.alive ? 3 - (game.real - (B._tipFellAt || (B._tipFellAt = game.real))) : 0;
  return Math.max(UI.cardT, TIP_hold - game.real, UI.modal ? 1 : 0, fell);
}
/** is there a fight: a boss up, a Warden about to ring, or a foe that knows of a hero near him. One on its knees is no danger */
function TIP_fight() {
  const B = ED.boss; if (B && B.alive && !B.dormant) return true;
  for (const h of standing()) for (const m of ED.foes) if (m.alive && !m.dormant && !(m.spawnT > 0) && m.ai && (m.ai.aware || m.alarmed) && !(m.act && m.act.name === 'reeling') && d2(m.x, m.y, h.x, h.y) < TIP_K.near * TIP_K.near) return true;
  return false;
}
/** is his body in something else than walking and striking: over an edge, on a rope, in the water, in somebody's arms, falling in */
const TIP_busy = h => !!h.act && (actPlaced(h.act) || !!h.act.swims || HLD_in(h));
/** the one that stands is over: it fades in a moment. again: he can hardly have read it, so it waits once more */
function TIP_ends(again) {
  const U = TIP.up, h = TIP.h; if (!U) return; U.n.dur = Math.min(U.n.dur, U.n.t + .35); TIP.up = null; TIP.free = TIP.t + TIP_K.gap;
  if (again && U.n.t < U.q.dur * .6 && !TIP_knows(h, U.q.S.did)) { const i = h.tips.indexOf(U.q.id); if (i >= 0) h.tips.splice(i, 1); TIP.q.unshift(U.q); }
}
/** q is said: alone at the head of the column if it is about this moment */
function TIP_say(h, q) {
  const first = !!q.S.now; TIP_ends(true); for (let i = NT.top.length; i-- > 0;) if (NT.top[i].tip) NT.top.splice(i, 1); TIP.q.splice(TIP.q.indexOf(q), 1);   // (never two in the column, not even while one fades)
  h.tips.push(q.id); if (q.S.too && !h.tips.includes(q.S.too)) h.tips.push(q.S.too); TIP.said.push(TIP.t); notify(typeof q.text === 'function' ? q.text() : q.text, q.color, q.dur, { tip: q.id, first }); const n = NT.top.find(n => n.tip === q.id); TIP.up = n ? { n, q } : null;
}
BUS.on('step', ({ dt }) => {
  const h = ED.hero; TIP_whose(h); if (!TIP_may(h) || (ED.mode !== 'level' && ED.mode !== 'proving')) return; TIP.t += dt; TIP_sees(h);
  if (TIP.up) {
    const { n, q } = TIP.up, S = q.S; if (!NT.top.includes(n)) { TIP.up = null; TIP.free = TIP.t + TIP_K.gap; }   // (its time was up, or a flick swept it away: read)
    else if (TIP_knows(h, S.did)) TIP_ends(); else if (S.now) { if ((S.onlyNow || n.t > TIP_K.read) && !S.now(h)) TIP_ends(); } else if (TIP_busy(h) || TIP_fight()) TIP_ends(true);
  }
  if (!TIP.q.length) return; while (TIP.said.length && TIP.said[0] < TIP.t - 60) TIP.said.shift();
  TIP.q = TIP.q.filter(q => !h.tips.includes(q.id) && !TIP_knows(h, q.S.did) && !(q.S.until < TIP.t) && !(q.S.now && !q.S.now(h))); const title = TIP_title() > 0, most = TIP.said.length;
  if (!title && most < TIP_K.most && !(TIP.up && TIP.up.q.S.now)) { const q = TIP.q.find(q => q.S.now); if (q) { TIP_say(h, q); return; } }
  if (title || NT.top.length || TIP_busy(h) || TIP_fight()) { TIP.free = Math.max(TIP.free, TIP.t + TIP_K.rest); return; } if (TIP.t < TIP.free || most >= TIP_K.turns) return;
  let best = null; for (const q of TIP.q) if ((!best || (q.S.rank || 0) < (best.S.rank || 0)) && (!q.S.ok || q.S.ok(h))) best = q; if (best) TIP_say(h, best); else TIP.free = TIP.t + .25;   // (asked again four times a second)
}, 'global');
/** what no event tells of what he does: a portal of his stands open, his labels are held up, he swings, he rides a line, a keg leaves his hands */
function TIP_sees(h) {
  const a = h.act; if (ED.L.portal) TIP_did(h, 'portal'); if ((heroKeys(h) || PTY_NONE).down('labels')) TIP_did(h, 'labels');
  if (a) { if (a.name === 'MOV_rope') TIP_did(h, 'rope'); else if (a.name === 'MOV_cable') TIP_did(h, 'cable'); else if (a.keg && a.toss >= 0) TIP_did(h, 'keg'); }   // (not words: the actions' names, 24-moves.js)
}
BUS.on('dodge', e => TIP_did(e.h, 'dodge')); BUS.on('perfectDodge', e => TIP_did(e.h, 'perfect')); BUS.on('potion', e => TIP_did(e.h, 'potion'));
// Three real finishes open the throw lesson. Keep the existing first mark and the next
// two with this save, so a new hero or Show the tips again starts with an empty hand.
const TIP_finishes = h => TIP_knows(h, 'finish:3') ? 3 : TIP_knows(h, 'finish:2') ? 2 : TIP_knows(h, 'finish') ? 1 : 0;
BUS.on('execute', ({ h, kind }) => {
  if (!h || !EXE_learns(h)) return;
  const n = kind === 'finish' ? TIP_finishes(h) : 0;
  if (n < 3) TIP_did(h, n ? 'finish:' + (n + 1) : kind);
});
BUS.on('hurled', e => { const h = heroOf(e.by); if (h && h.act && THR_CARRIES[h.act.name]) TIP_did(h, 'hurl'); }); BUS.on('mounted', e => { if (e.on && e.on.arch) TIP_did(e.h, 'ride'); }); BUS.on('freed', e => { if (!e.m && e.why === 'force') TIP_did(e.h, 'free'); });
BUS.on('kill', e => { if (e.tgt && e.tgt.elite === 2) TIP_did(heroOf(e.src), 'elite'); }); BUS.on('panel', e => TIP_did(e.h, e.id === 'inventory' ? 'bag' : e.id === 'skills' || e.id === 'tree' ? 'skills' : ''));

BUS.on('heroDie', e => { if (TIP.up && e && e.h === TIP.h) TIP_ends(true); });   // (what stood as he fell is said again)
BUS.on('bossWake', () => { TIP_hold = game.real + 4.2; });
BUS.on('bossDown', () => { TIP_hold = Math.max(TIP_hold, game.real + 3); });   // the kill, the column and the chest read first
BUS.on('kill', e => { if (e.tgt && e.tgt.boss && !e.tgt._tipFellAt) e.tgt._tipFellAt = game.real; });   // (the hold above counts from the fall itself)
BUS.on('levelStart', () => {   // (in the opening's two none is asked for: tipHush. What he has found out there by himself is left out)
  tip('roll', () => CAPS(TX('tip.roll.dodge'))); if (ED.heroes.length < 2) tip('perfect', () => CAPS(TX('tip.roll.time')), '#8fe3ff');   // (in a party a perfect dodge slows nobody: PTY_quiet)
  tip('exit', () => CAPS(TXS(...['tip.exit.waystone', 'tip.exit.portal'].slice(ED.depth > 1 ? 1 : 0))));   // (past the first he has taken one)
  if (ED.depth > 1) tip('filter', () => CAPS(TXS('tip.filter.hidden', 'tip.filter.hold', 'tip.filter.touch', 'tip.filter.settings')), '#d8d0c0');
});
BUS.on('hurt', e => { const h = ED.hero; if (heroSeat(e.tgt)) return; if (h && h.alive && !h.dead && h.hp > 0 && h.hp < h.maxHp * .45 && h.potions > 0) tip('potion', () => CAPS(TXS('tip.potion.drink', 'tip.potion.refill')), '#ff9aa8'); });
BUS.on('heroLevel', e => { if (!heroSeat(e && e.h)) tip('points', () => CAPS(TXS('tip.points.spend', 'tip.points.pad', 'tip.points.touch')), '#ffe070', 6); });
// the loot tips (the bag, a first legendary) live with the loot, in 41-loot.js
BUS.on('spawn', e => { if (e.m.elite === 2 && ED.mode === 'level') tip('elite', () => CAPS(TX('tip.elite')), '#ffd36a'); });
/* for tests and tools: window.__edTips */
window.__edTips = { K: TIP_K, S: TIP, TIPS, tip, did: TIP_did, knows: TIP_knows, finishes: TIP_finishes, fight: TIP_fight, title: TIP_title, may: TIP_may };
