// Read the live pose words, including the three ailments of the game (silk, a wound, a curse).
// A standing hero or ice with no statue fails even if the title says otherwise.
import { game, check, done } from './lib.mjs';

for (const who of ['wanderer', 'codex', 'dan']) {
  const G = await game({ at: 'gallery/poses/frozen', search: '?character=' + who, draw: 0, keep: true });
  const { h, X } = G, { GAL, REG } = X, failed = [], skins = [], ups = [];
  const falls = Object.values(REG.moves).filter(M => M.id.startsWith('die_'));
  const ill = Object.values(REG.moves).filter(M => M.of === 'ailment');
  for (const M of [...ill, ...falls, ...['tumble', 'splat', 'crumple', 'scramble', 'crawl_to_help'].map(k => REG.moves[k])]) {
    X.galOpen('poses', M.id.replaceAll('_', '-'));
    if (!GAL.i || !M.gallery) { failed.push(M.id); continue; }
    X.galReset();
    const seen = new Set(); let up = false, z = 0, t = 0;
    await G.step(falls.includes(M) ? 468 : 188, () => {
      const s = h.rigState;
      if (s.skinK > .8 && s.skin === 'ice') skins.push(M.id);
      if (X.rows.is(M, s)) { seen.add(h.rig.head().map(n => Math.round(n * 10)).join()); t++; }
      if (s.getUp > 0 || s.act === 'getUp') up = true;
      z = Math.max(z, h.z);
      if (M.of === 'ailment' && t > 34 || up) return false;
    });
    if (!t || !seen.size || ['tumble', 'lifted', 'die_blown'].includes(M.id) && !(z > 7)) failed.push([M.id, seen.size, t, z]);
    if (up) ups.push(M.id);
  }
  check(h.character === who && !failed.length && ill.length >= 21 && skins.includes('frozen'), who + ' wears every ailment and shows each fall', failed);
  check(falls.length >= 8 && falls.every(M => ups.includes(M.id)), who + ' gets up after each death', ups);
  X.galOpen('poses', 'idle'); X.galReset(); await G.step(3);
  check(!h.st.freeze && !h.st.burn && !h.lies && !h.dead && Math.abs(h.z) < .01, who + ' leaves even halfway through a pose');
}
done();
