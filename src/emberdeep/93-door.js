/* =============================================================================
 * THE DOOR TO THE PLAYGROUND, for the page that has no playground in it. The playground (93-playground.js) is a sixth of the game, and nobody needs
 * it before the title; so the play file's home (index.html: tools/play.mjs), whose every byte a visitor waits for, goes without it, and PG is this
 * there. Going in (game.go('playground' or 'playside', { place, hero, version, station }), as the Gallery does) writes the playground's own address
 * (#playground/yard/codex/game/vault: 99-start.js), and the play file opens what its address names: itself once more, from the browser's cache or the
 * disk, the playground in it this time. The hero he plays, his settings and the save are in the browser's storage and the ?query stays, so all go along;
 * the browser's Back comes back to the Gallery, at the place he went in from. Meanwhile the boot screen's first picture says what is on its way, as
 * the file's own does from its first paint. In every other copy (examples/emberdeep.html, the play file's page with the playground) nobody asks for it.
 * Its one word is a line (93-door.lines.json: door.coming; the play file's head carries it too).
 * ============================================================================= */
const PG_DOOR = (() => {
  const to = place => ({
    enter(o) {
      ED.mode = 'door' /* not words */; UI.closeAll();
      const old = document.getElementById('e3-boot'), { hero, version, station } = o || {}; if (old) old.remove();
      const at = ['playground', place, hero || ((version || station) && CHAR.selected), version, station].filter(Boolean).join('/');   // (a version and a station come after a hero there)
      document.body.insertAdjacentHTML('beforeend', E.bootSplash('EMBERDEEP' /* not words: the game's name, shown alone */)); const says = document.querySelector('#e3-boot span'); if (says) says.textContent = TX('door.coming');
      try { window.history.replaceState(window.history.state, '', location.pathname + location.search + '#gallery/playground/' + place); } catch (e) { /* no history: Back leaves the page, as it did */ }
      location.hash = at;
    }, update() {}, draw() {}
  });
  return { yard: to('yard'), side: to('side') };
})();
