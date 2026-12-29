/* =============================================================================
 * THE EIGHT   Their faces stay with them from the first sight in the deep to their places in Emberhold (57f-home.js).
 * Each bit of deeds.delvers means one of them is home, from the cook at the low end to the founder at the high.
 * A loss puts a lower bound on the depth at which to look for that person (deeds.below). Going home through a portal
 * does neither. The one who owns the journey supplies its list. Getting somebody all the way to a stone is the party's
 * work and belongs to each of its heroes. A show may ask for a rescue but never writes to the town.
 * ============================================================================= */
const HME_cast = [
  [TX('delver.ketta'), 'cook', 3, '#e45a36', '#be765b', '#482636', 'ponytail', 'tunic', 'band', '#f8deab', 1],
  [TX('delver.penn'), 'cartographer', 4, '#429eb3', '#f3c292', '#462924', 'short', 'coat', 'cap', '#edb74a', .94],
  [TX('delver.gant'), 'mason', 6, '#589066', '#885643', '#272335', 'bald', 'tunic', 'band', '#c4d3d2', 1.06],
  [TX('delver.sere'), 'archer', 7, '#bd4f79', '#e1b478', '#471f32', 'long', 'coat', null, '#ffe4a3', 1],
  [TX('delver.kitt'), 'keeper', 8, '#db8629', '#81513e', '#181a2b', 'short', 'coat', 'cap', '#523f52', .97],
  [TX('delver.tovi'), 'child', 10, '#f5c542', '#c5886c', '#532739', 'short', 'tunic', 'cap', '#398ca4', .68],
  [TX('delver.vey'), 'lighter', 11, '#7566c4', '#b0704a', '#e5d5a8', 'ponytail', 'robe', null, '#9ef5ef', .93],
  [TX('delver.tarn'), 'founder', 12, '#677386', '#e8b693', '#ece3d4', 'long', 'coat', 'band', '#e8a355', 1.03]
].map(([name, role, depth, color, skin, hairColor, hair, outfit, style, trim, size], id) => {
  const child = role === 'child', colors = { skin, hair: hairColor, cloth: color, coat: color, pants: '#473545', belt: '#56341f', boot: '#392733', trim };
  const look = { size, weapon: null, sleeves: id === 2 ? 'none' : child || !id ? 'short' : 'long', hair, outfit, colors };
  if (style) look.hat = { style, color: trim };
  if (child) look.face = { eyes: 'big', bangs: .85 };
  if (id === 2) look.build = 'bulky';
  return { id, name, role, child, color, depth, look };
});
const HME_rig = id => new E.Humanoid(HME_cast[id].look);
const HME_ok = () => !MOV.off && !MOV.noPlace && !ED.round && !ED.net && !PTY.vs && (ED.staged ? mayPlace('delvers') : !ED.demo);
const HME_bits = h => h && h.deeds && Number.isInteger(h.deeds.delvers) && h.deeds.delvers >= 0 && h.deeds.delvers <= 255 ? h.deeds.delvers : 0;
const HME_here = (h, id) => !!(HME_bits(h) & (1 << id));
const HME_below = (h, id) => {
  const d = h && h.deeds && Array.isArray(h.deeds.below) && h.deeds.below[id];
  return Number.isSafeInteger(d) && d > 0 ? d : 0;
};
/** The tale that belongs to this depth first. If it cannot be told here, somebody carried off has first call on the next chance.
 *  Everybody can still be found beyond the planned depths. The founder is never one of the names heard around town before a rescue. */
function HME_missing(L0) {
  const d = L0.depth, h = ED.heroes[0];
  if (!HME_ok() || d < 3 || L0.kind !== 'level') return [];
  const own = [], lost = [], missed = [];
  for (const p of HME_cast) {
    const i = p.id, below = HME_below(h, i);
    if (d < p.depth || HME_here(h, i) || d <= below) continue;
    if (d === p.depth || (i === 0 && d === 13) || (i === 3 && d === 14)) own.push(i);
    else if (below) lost.push(i);
    else if (d % 5 && d !== 9) missed.push(i);
  }
  return own.concat(lost, missed);
}
const HME_remember = h => !ED.staged && !(h?.bot?.show && !h.bot.manual);
function HME_home(L0, id, h) {
  if (!HME_ok() || !Number.isInteger(id) || !HME_cast[id] || L0.HME_returned || L0.HME_taken) return false;
  L0.HME_returned = true;
  if (HME_remember(h)) {
    for (const q of ED.heroes) {
      if (HME_here(q, id)) continue;
      const D = TWL_deeds(q); D.delvers = HME_bits(q) | (1 << id);
      D.welcome = ((D.welcome || 0) & D.delvers) | (1 << id);
      if (Array.isArray(D.below)) D.below[id] = 0;
    }
    saveGame();
  }
  BUS.emit('delverHome' /* not words */, { L: L0, id, h }); return true;
}
function HME_lost(L0, id, h) {
  if (!HME_ok() || !Number.isInteger(id) || !HME_cast[id] || L0.HME_returned || L0.HME_taken) return false;
  L0.HME_taken = true;
  if (HME_remember(h)) {
    for (const q of ED.heroes) {
      if (HME_here(q, id)) continue;
      const D = TWL_deeds(q);
      if (!Array.isArray(D.below)) D.below = [];
      D.below[id] = Math.max(L0.depth, HME_below(q, id));
    }
    saveGame();
  }
  BUS.emit('delverLost' /* not words */, { L: L0, id, h }); return true;
}
window.__edLost = { cast: HME_cast, rig: HME_rig, here: HME_here, ok: HME_ok, home: HME_home, lost: HME_lost, missing: HME_missing };
