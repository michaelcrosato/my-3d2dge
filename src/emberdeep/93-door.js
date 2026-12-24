/* =============================================================================
 * THE DOOR TO THE PLAYGROUND, for the page that has no playground in it. The playground (93-playground.js) is a sixth of the game, and nobody needs
 * it before the title; so the play file's home (index.html: tools/play.mjs), whose every byte a visitor waits for, goes without it, and PG is this
 * there. Going in (game.go('playground' or 'playside', { place, hero, version, station, from }), as the title and the Gallery do) writes the playground's own address
 * (#playground/yard/codex/game/vault: 99-start.js), and the play file opens what its address names: itself once more, from the browser's cache or the
 * disk, the playground in it this time. The hero he plays, his settings and the save are in the browser's storage and the ?query stays, so all go along.
 * Full screen ends with a page: who was in it is again from his first touch or key there. In every other copy (examples/emberdeep.html, the play file's
 * page with the playground) nobody asks for it.
 *   ASKED FIRST  the door asks whether the file can be had (its own address, the head of the answer alone; from a disk there is nothing to ask) and only
 *                then lets this page go. So a line that is gone costs him nothing, whatever the browser thinks of it (it may say that it is there): he is in
 *                where he was again and told so, and the game has run on all the while. The same where no answer comes for WAIT seconds
 *   WHERE FROM   'gallery' or 'title' (DOOR_from): the one leads back there at this place, the other, and an address he came by himself, to the title. The
 *                history keeps it, so the page with the playground in it knows as well where its menu's last row goes
 *   A WAY BACK   while he waits: Esc, ○, or the button on the screen that says what is on its way (__play.way, tools/play.mjs). A browser may hold the
 *                game's steps once a page is on its way to another (WebKit does), so the key and the button are heard as they come and end the load
 *                themselves. The file, arriving, says the same from its first paint, and has its own way back from the moment the home is in
 *   THE ADDRESS  is the door's word only while he is where it says. The entry he came from in the browser's history names the Gallery at this place, or
 *                nothing, the title, so that Back leads there, and the new one the playground; as he goes on from either to anywhere else the name is taken out, so that the page
 *                loaded again (F5, a phone's tab, Try again) opens the game, as it did before there was a door. An address he came by himself is his
 * Its words are lines (93-door.lines.json; the play file's head carries them too, for its splash).
 * ============================================================================= */
const DOOR_away = () => notify(CAPS(TX('door.away')), '#ff9a7a', 4);
/** where he went into the playground from: what he was sent in with says it, or the place he is in already (was), or the page before this one */
const DOOR_from = (data, was) => (data && data.from) || was || ((window.history && window.history.state) || {}).from || 'title';
const PG_DOOR = (() => {
  const WAIT = 10;
  /** the address's #part, and what the history keeps with it, which outlasts the page: door, the scene it names, where this door wrote it; full, that he was in full screen */
  const write = (hash, state = null) => { try { window.history.replaceState(state, '', location.pathname + location.search + hash); } catch (e) { /* no history: the address stays, and Back leaves the page */ } };
  const to = place => {
    let S = null;   // while he is at it: { o: whom he goes in as, t: how long he waits (s), up: can the file be had (null: no answer yet), gone: this page is let go of, ends: takes the question back, way: and the button }
    const shown = () => DOOR_from(S.o) === 'gallery' /* not words */;
    /** where he was again: the title, or the Gallery at this place; told: with a word why */
    const back = told => { if (!S) return; if (S.gone) window.stop(); if (told) DOOR_away(); if (shown()) game.go('gallery', { reel: 'playground', item: place }, { fade: 0 }); else game.go('title', {}, { fade: 0 }); };
    /** through it: the address turned to the playground's, which the play file answers by opening what it names */
    const through = () => {
      const { hero, version, station } = S.o, at = ['playground', place, hero || ((version || station || qs.has('character')) && CHAR.selected), version, station].filter(Boolean).join('/');   // (a version and a station come after a hero there; and one named in the ?query is taken before the one he has chosen since, but for one named here)
      const from = shown() ? 'gallery' : 'title'; S.gone = true; S.t = 0; write(from === 'gallery' /* not words */ ? '#gallery/playground/' + place : '', { door: from }); location.hash = at; write('#' + at, { door: 'playground', full: FS.on(), from });
    };
    return {
      enter(o) {
        const web = /^https?:$/.test(location.protocol); ED.mode = 'door' /* not words */; UI.closeAll();   // (from a disk, or a phone's own files, there is no line to lose, and nobody to ask)
        const old = document.getElementById('e3-boot'); if (old) old.remove();
        document.body.insertAdjacentHTML('beforeend', E.bootSplash('EMBERDEEP' /* not words: the game's name, shown alone */)); const says = document.querySelector('#e3-boot span'); if (says) says.textContent = TX('door.coming');
        const A = S = { o: o || {}, t: 0, up: !web || null, gone: false, ends: new AbortController(), way: window.__play && window.__play.way ? window.__play.way(TX('door.back'), () => back()) : () => {} };
        // (no-store: the copy the browser keeps is left as it is; no-cors: a frame with no origin of its own is answered too, though not told what; 405, 501: a server that gives no head alone is there all the same)
        if (web) fetch(location.pathname + location.search, { method: 'HEAD' /* not words */, mode: 'no-cors', cache: 'no-store', signal: A.ends.signal }).then(r => { A.up = r.ok || r.type === 'opaque' || r.status === 405 || r.status === 501; }, () => { A.up = false; });
      },
      exit() { if (!S) return; S.ends.abort(); S.way(); S = null; const el = document.getElementById('e3-boot'); if (el) el.remove(); },
      update(dt) { if (!S) return; S.t += dt; if (game.input.pressed('cancel')) back(); else if (S.up === false || S.t > WAIT) back(true); else if (S.up && !S.gone) through(); },
      draw() {}
    };
  };
  game.hook('enter', name => { const s = window.history && window.history.state; if (s && s.door && s.door !== (name === 'playside' ? 'playground' : name)) write(''); });   // (the address let go of, in whichever page he goes on from there)
  return { yard: to('yard'), side: to('side') };
})();
// what the page before this one, or this one as it came in, left word of (once): he was in full screen, and his first touch or key takes him back to it (a browser goes full screen for nothing less); and the line was lost on the way in
try {
  const s = window.history.state; if (s && (s.full || s.lost)) window.history.replaceState({ door: s.door, from: s.from }, '');
  if (s && s.full) {
    const on = ['pointerup', 'keydown'], again = e => { if (e.key === 'Escape') return; for (const ev of on) window.removeEventListener(ev, again, true); if (FS.can() && !FS.on()) game.fullscreen.enter(true); };
    for (const ev of on) window.addEventListener(ev, again, true);
  }
  if (s && s.lost) DOOR_away();
} catch (e) { /* no history to ask */ }
