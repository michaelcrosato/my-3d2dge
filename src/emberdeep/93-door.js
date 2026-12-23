/* =============================================================================
 * THE DOOR TO THE PLAYGROUND, for the page that has no playground in it. The playground (93-playground.js) is a sixth of the game, and nobody needs
 * it before the title; so the play file's home (index.html: tools/play.mjs), whose every byte a visitor waits for, goes without it, and PG is this
 * there. Going in (game.go('playground' or 'playside', { place, hero, version, station }), as the Gallery does) writes the playground's own address
 * (#playground/yard/codex/game/vault: 99-start.js), and the play file opens what its address names: itself once more, from the browser's cache or the
 * disk, the playground in it this time. The hero he plays, his settings and the save are in the browser's storage and the ?query stays, so all go along;
 * the browser's Back comes back to the Gallery, at the place he went in from. Full screen ends with a page: who was in it is again from his first touch
 * or key there. Meanwhile the boot screen's first picture says what is on its way, as the file's own does from its first paint. In every other copy
 * (examples/emberdeep.html, the play file's page with the playground) nobody asks for it. With no connection he stays in the Gallery, told so.
 * Its words are lines (93-door.lines.json; the play file's head carries them too: its splash says door.coming).
 * ============================================================================= */
const PG_DOOR = (() => {
  const to = place => ({
    enter(o) {
      if (navigator.onLine === false && location.protocol !== 'file:') { game.note(CAPS(TX('door.offline')), 3); game.go('gallery', { reel: 'playground', item: place }, { fade: 0 }); return; }   // (nothing to read the file from: he keeps the page he has)
      const full = FS.on(); ED.mode = 'door' /* not words */; UI.closeAll();
      const old = document.getElementById('e3-boot'), { hero, version, station } = o || {}; if (old) old.remove();
      const at = ['playground', place, hero || ((version || station) && CHAR.selected), version, station].filter(Boolean).join('/');   // (a version and a station come after a hero there)
      document.body.insertAdjacentHTML('beforeend', E.bootSplash('EMBERDEEP' /* not words: the game's name, shown alone */)); const says = document.querySelector('#e3-boot span'); if (says) says.textContent = TX('door.coming');
      try { window.history.replaceState(window.history.state, '', location.pathname + location.search + '#gallery/playground/' + place); } catch (e) { /* no history: Back leaves the page, as it did */ }
      location.hash = at; if (full) try { window.history.replaceState({ full }, ''); } catch (e) { /* (then he asks for it again himself) */ }   // (what an entry of the history holds outlasts the page)
    }, update() {}, draw() {}
  });
  return { yard: to('yard'), side: to('side') };
})();
// he came in by the door, out of full screen: his first touch or key takes him back to it (a browser goes full screen for nothing less)
try {
  if (window.history.state && window.history.state.full) {
    window.history.replaceState(null, ''); const on = ['pointerup', 'keydown'], again = e => { if (e.key === 'Escape') return; for (const ev of on) window.removeEventListener(ev, again, true); if (FS.can() && !FS.on()) game.fullscreen.enter(true); };
    for (const ev of on) window.addEventListener(ev, again, true);
  }
} catch (e) { /* no history to ask */ }
