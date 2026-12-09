/* ---------- arriving and leaving: the address (docs/HANDOFF-FRONT.md 3.6) ----------
 * The hall reads location.hash at start, on hashchange and on pageshow: #hall (where he is; at start the rune circle),
 * #at/<section>/<slug> (that station, its card open), #gate (the Gate's card), #board (the inbox, at the next note to
 * try), #board/<slug> (back from a note: it is marked tried, and the next note's card opens), #wing/<wing or section>
 * (the directory at that wing), #<page id> (that page's station, one outside To check first, its card open; a note's
 * own return, by front:left, as #board/<slug>), the list's forms (the list view: 99-start.js), and anything else the
 * circle and a toast. A return (#at/..., #board/<slug>, #<page id>) irises in on the station left, from a blank scene,
 * since go() plays nothing before a scene runs. A note's return, once marked, settles the address on what shows
 * (#at/<the next note> or #board), so a reload or a Back to it marks nothing again.
 * Leaving (a card's Play or one of its links): E.store front:left = { key, v, lang } (no date), the address replaced by
 * #at/<key> (#board/<slug> for a note) so the browser's Back comes here, a swirl into the leave scene, then the list's
 * own anchor clicked, so the address is exactly the one the list opens (a copy with &lang= where the address has
 * ?lang=). Coming back by the back-forward cache (pageshow, persisted) finds the leave scene: the hall again, an iris,
 * and what the return opens. Nothing needs storage: with it blocked the address alone brings him back */

/** the address's ?lang=, or '' */
const langOf = () => { try { return new URLSearchParams(location.search).get('lang') || ''; } catch (e) { return ''; } };
/** an address with key=value put before its # */
const withParam = (href, kv) => { const i = href.indexOf('#'), a = i < 0 ? href : href.slice(0, i), h = i < 0 ? '' : href.slice(i); return a + (a.includes('?') ? '&' : '?') + kv + h; };
/** the wing a #wing/<id> names: a wing's own id, or a section's (kits: the Forge, the first of its two) */
const wingFor = id => WINGS.includes(id) ? id : id === 'check' ? 'board' : id === 'line' ? 'road' : id === 'kits' ? 'forge' : id === 'keep' || id === 'temporary' ? 'workshop' : sectionOf(id) ? 'annex' : null;

/** what an address asks of the hall: { at (the place to stand at), open (what to open there), mark (a note back from),
 *  wing (the directory at), iris (a return), lost (an address the hall doesn't know) } */
function routeOf(h) {
  if (!h || h === 'hall') return {};
  if (h === 'gate') return P.gate ? { open: P.gate } : { lost: h };
  if (h === 'board') return { open: 'board' };
  if (h.startsWith('board/')) { const n = P.byKey['check/' + h.slice(6)]; return n ? { at: 'board', mark: n.key, iris: true } : { at: 'board', open: 'board', iris: true }; }
  if (h.startsWith('wing/')) { const w = wingFor(h.slice(5)); return w ? { wing: w } : { lost: h }; }
  if (h.startsWith('at/')) {
    const k = h.slice(3), s = P.byKey[k];
    if (s && s.note) return { at: 'board', open: k, iris: true };
    return P.placeOf[k] ? { at: k, open: k === 'waystone' || k === 'ilsa' ? null : k, iris: true } : { lost: h };
  }
  // a page's id (a carried page's All labs: ?#<its id>): its station outside To check, the one left if it was this page's
  const left = keep.get('left', null), mine = left && P.byKey[left.key] && P.byKey[left.key].play === h ? P.byKey[left.key] : null;
  const s = mine || P.stations.find(t => !t.note && t.play === h) || P.stations.find(t => t.play === h);
  if (mine && mine.note) return { at: 'board', mark: mine.key, iris: true };   // (a note's page left by its own card: back from it, as #board/<slug>)
  if (s) return s.note ? { at: 'board', open: s.key, iris: true } : { at: s.key, open: s.key, iris: true };
  return { lost: h };
}
/** do what an address asks, the hall scene running (now: at start, from its enter; or on a hashchange) */
function arrive(R) {
  if (R.at) stand(R.at);
  if (R.lost) { toCircle(); ui.toast(say('front.toast.lost', null, 'Nowhere here by that name'), say('front.toast.lost.text', { place: R.lost }, '#{place} names no place in the hall: here is the rune circle.')); }
  if (R.mark) {
    markTried(P.byKey[R.mark], true); const n = nextUntried(P.byKey[R.mark]);
    settle(n ? 'at/' + n.key : 'board');   // (the address now names what shows: marked once)
    if (n) card(n.key, { fresh: true }); else inbox();
  }
  else if (R.open) openPlace(R.open);
  else if (R.wing) { if (R.wing === 'board') inbox(); else directoryAt(R.wing); }
}
/** replace the address's hash (no new history entry, no hashchange) */
const settle = h => { try { window.history.replaceState(window.history.state, '', location.pathname + location.search + '#' + h); } catch (e) { /* a sandboxed frame: the hash stays */ } };
/** a return described by front:left (the address names its key or its page): put its language back in the address if
 *  the way home dropped it, and forget it */
function returned(h) {
  const left = keep.get('left', null); if (!left || typeof left !== 'object') return;
  const s = P.byKey[left.key], page = s ? s.play : null, key = h.startsWith('at/') ? h.slice(3) : h.startsWith('board/') ? 'check/' + h.slice(6) : null;
  if (!s || (key !== left.key && h !== page)) return;
  if (left.lang && !langOf()) {
    try { window.history.replaceState(window.history.state, '', withParam(location.pathname + location.search + location.hash, 'lang=' + encodeURIComponent(left.lang))); E.lang.load(); E.lang.fillPage(document.getElementById('front-bar')); } catch (e) { /* a sandboxed frame: the browser's language */ }
  }
  keep.remove('left');
}

/** leave for a station's page by one of its anchors (its Play, or a link): see the header */
function leave(s, a) {
  if (F.leaving || !a) return;
  const lang = langOf();
  keep.set('left', { key: s.key, v: E.version, lang });
  try { window.history.replaceState(window.history.state, '', '#' + (s.note ? 'board/' + s.slug : 'at/' + s.key)); } catch (e) { /* a sandboxed frame: the hash stays */ }
  goal = null; ui.hide(); game.timeScale = 1; sound('portal');   // (a fade steps on the scaled dt; the sound: 70-audio.js)
  const p = P.placeOf[s.note ? 'board' : s.key];
  F.leaving = { key: s.key, a, lang };
  game.go('leave', F.leaving, { fade: 'swirl', seconds: .35, at: p ? { x: p.x, y: p.y, z: 0 } : undefined });
}
/** the leave scene: the background, while the list's own anchor takes the browser to the page (or one the hall made,
 *  the Gate's Continue of another hero: put in the page, hidden, to be clicked, and taken out again) */
const leaveScene = {
  enter(d) {
    lightsFor(false);
    if (!d || !d.a) return;
    let a = d.a;
    if (d.lang && !/[?&]lang=/.test(a.getAttribute('href'))) {   // (a copy that carries the language, as Open and record carries &record=1)
      a = document.createElement('a'); a.href = withParam(d.a.getAttribute('href'), 'lang=' + encodeURIComponent(d.lang));
    }
    const made = !a.isConnected; if (made) { a.hidden = true; document.body.appendChild(a); }
    a.click();
    if (made) a.remove();
  },
  draw() { }
};
/** the blank scene a return irises in from: the background, then the hall */
const blankScene = {
  enter() { lightsFor(false); },
  update() { const R = F.arrival; if (!R) return; F.arrival = null; const p = P.placeOf[R.at]; game.go('hall', R, { fade: 'iris', seconds: .3, at: p ? { x: p.x, y: p.y, z: 0 } : undefined }); },
  draw() { }
};
// back from the page by the back-forward cache: the page as it was left, in the leave scene (entering it cleared any
// pause; pagehide pauses only a pausable scene, and it is not): resume whatever paused it, close the Shell, and go to
// the hall as the address now says
addEventListener('pageshow', e => {
  if (!e.persisted || PLAY.failed || game.sceneName !== 'leave') return;
  if (game.paused) game.resume();
  ui.hide(); F.leaving = null;
  const h = place(), R = routeOf(h); returned(h);
  const p = P.placeOf[R.at]; game.timeScale = 1;
  game.go('hall', R, { fade: 'iris', seconds: .3, at: p ? { x: p.x, y: p.y, z: 0 } : undefined });
});
