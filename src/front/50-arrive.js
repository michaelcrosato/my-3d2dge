/* ---------- arriving and leaving: the address (src/front/DESIGN.md, The address) ----------
 * The hall reads location.hash at start, on hashchange and on pageshow: #hall (where he is; at start the rune circle),
 * #at/<section>/<slug> (that station, its card open), #gate (the Gate's card), #board (the inbox, at the next note to
 * try), #board/<slug> (back from a note: it is marked tried, and the next note's card opens), #wing/<wing or section>
 * (the directory at that wing), #<page id> (that page's station, one outside To check first, its card open; a note's
 * own return, by front:left, as #board/<slug>), the list's forms (the list view: 99-start.js), and anything else the
 * circle and a toast. A return (#at/..., #board/<slug>, #<page id>) irises in on the station left, from a blank scene,
 * since go() plays nothing before a scene runs. A note's return, once marked, settles the address on what shows
 * (#at/<the next note> or #board), so a reload or a Back to it marks nothing again.
 * Leaving (a card's Play or one of its links): E.store front:left = { key, v, lang, page } (no date), the address replaced by
 * #at/<key> (#board/<slug> for a note) so the browser's Back comes here, a swirl into the leave scene, then the list's
 * own anchor clicked, so the address is exactly the one the list opens (under ?lang= the list's anchors carry it,
 * 99-start.js; an anchor the hall makes without it, Open and record's, is clicked as a copy with &lang=). Coming back by the back-forward cache (pageshow, persisted) finds the leave scene: the hall again, an iris,
 * and what the return opens. Nothing needs storage: with it blocked the address alone brings him back */

/** the wing a #wing/<id> names: a wing's own id, or a section's (kits: the Forge, where both editions' one files stand) */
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
  // a page's id (a carried page's All labs: ?#<its id>): its station outside To check, the one left if it was this page's,
  // else the one whose own address is the page (?play=2d's great anvil, not a kit folded into it), else the first
  const left = keep.get('left', null), mine = left && P.byKey[left.key] && P.byKey[left.key].play === h ? P.byKey[left.key] : null;
  const s = mine || P.stations.find(t => !t.note && t.route === '?play=' + h) || P.stations.find(t => !t.note && t.play === h) || P.stations.find(t => t.play === h);
  if (mine && mine.note) return { at: 'board', mark: mine.key, iris: true };   // (a note's page left by its own card: back from it, as #board/<slug>)
  if (s) return s.note ? { at: 'board', open: s.key, iris: true } : { at: s.key, open: s.key, iris: true };
  return { lost: h };
}
/** do what an address asks, the hall scene running (now: at start, from its enter; or on a hashchange). One that asks
 *  for anything ends an opening under way (the bar's To check during it: the inbox over the circle) */
function arrive(R) {
  if (Object.keys(R).length) openEnd(false);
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
/** a load's front:left read and forgotten, whatever the address (h): on a return it describes (the address names its
 *  key or its page) its language back in the address if the way home dropped it (00-core.js has put it back before the
 *  game was made, but for a record with no page, left by an earlier version). One the address doesn't describe goes too:
 *  the bar's Play Emberdeep leaves the hash as it was, so its Back lands on #hall, and a record kept would bring that
 *  language back to a much later All labs from a page that left none (the list view's) */
function returned(h) {
  const left = keep.get('left', null); if (left === null) return;
  const s = left && typeof left === 'object' ? P.byKey[left.key] : null, page = s ? s.play : null, key = h.startsWith('at/') ? h.slice(3) : h.startsWith('board/') ? 'check/' + h.slice(6) : null;
  if (s && (key === left.key || h === page) && left.lang && !langOf()) {
    try { window.history.replaceState(window.history.state, '', withParam(location.pathname + location.search + location.hash, 'lang=' + encodeURIComponent(left.lang))); E.lang.load(); E.lang.fillPage(document.getElementById('front-bar')); } catch (e) { /* a sandboxed frame: the browser's language */ }
  }
  keep.remove('left');
}

/** leave for a station's page by one of its anchors (its Play, or a link): see the header */
function leave(s, a) {
  if (F.leaving || !a) return;
  const lang = langOf();
  keep.set('left', { key: s.key, v: E.version, lang, page: s.play });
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
    lightsFor(false); ui.hud();   // (the HUD away: nothing hides it on a scene change, and it would stay over the swirl)
    if (!d || !d.a) return;
    let a = d.a;
    if (d.lang && !/[?&]lang=/.test(a.getAttribute('href'))) {   // (a copy that carries the language, as Open and record carries &record=1: the list's own carry it already)
      a = document.createElement('a'); a.href = withParam(d.a.getAttribute('href'), 'lang=' + encodeURIComponent(d.lang));
    }
    const made = !a.isConnected; if (made) { a.hidden = true; document.body.appendChild(a); }
    a.click();
    if (made) a.remove();
  },
  draw() { }
};
/** the blank scene a return irises in from (.3 s, on the station left), and a later visit of the same version (.6 s, on
 *  the circle: the opening's iris): the background, then the hall */
const blankScene = {
  enter() { lightsFor(false); ui.hud(); },   // (the HUD away, under the iris)
  update() { const R = F.arrival; if (!R) return; F.arrival = null; const p = R.at ? P.placeOf[R.at] : C0; game.go('hall', R, { fade: 'iris', seconds: R.at ? .3 : .6, at: p ? { x: p.x, y: p.y, z: 0 } : undefined }); },
  draw() { }
};

/* ---------- the opening (src/front/DESIGN.md, The opening; D130) ----------
 * A state of the hall scene (its update and draw), never a scene of its own: the runner's watchdog and the late parts
 * count the hall's own drawn frames. A fresh start (no address, or #hall) on a version the hall has not opened on
 * (front:opened) plays it: the first frame on the Ember Gate at the start zoom, the camera still while the page is
 * still parsed (until DOMContentLoaded: the embers rise, the braziers flicker), then 2.4 s of game time panning down
 * the road to the rune circle (game.focus along inOutCubic at a fixed zoom: the follow off and cam.smooth 0 meanwhile,
 * since a follow re-focuses after every update and .18 trails a pan), and the Wanderer's fall onto the circle as
 * Emberdeep's dropIn falls him, begun in the pan's last stretch so that his feet touch just after the camera comes to
 * rest (a fall from 150 is above the screen for its first half), Ilsa turning to him and the circle pulsing as he
 * lands, the logo fading, and the hall his. Any key the hall binds (I.anyPressed: an action pressed), a click or a tap
 * skips to the end, the press doing nothing else; Escape too (the hall's back()); P and Pad9 pause it, held in game
 * time. A zoom (the wheel, a pinch, - and =), a screen opening, an address that asks for something (the bar's To check:
 * arrive), leaving the hall scene (its exit: L, Every page, Play, a waystone jump) and leaving the page by the bar's
 * Play Emberdeep (its click, 99-start.js) end it. A later visit on the same version irises in on the circle; under
 * reduced motion (read once, at new E.Game) it is cut; a return, or an address with something to open, never plays it.
 * Its end is one function (openEnd), never a tween's or a timer's onDone, which a scene change drops unrun ---------- */
/** the opening: kind ('full', 'iris', 'cut' or 'none': openingKind, at the start), phase ('armed' until the hall first
 *  enters, then 'gate', 'pan', 'fall', 'land' and 'done'; 'none' when it never plays), t (the pan's seconds), vz (the
 *  fall's speed), land (the crouch's seconds left), smooth (the cam.smooth it puts back), zoom (game.zoom and the
 *  player's settings.zoom as it began: either changing is a zoom asked for), from and to (the pan's ends) */
const OPEN = { kind: 'none', phase: 'none', t: 0, vz: 0, land: 0, smooth: .18, zoom: null, from: null, to: null };
// the pan's seconds (src/front/DESIGN.md, The opening), the height he falls from and its gravity, the crouch's
// seconds, and the dust, ring and shake of his landing: dropIn's (src/emberdeep/90-scenes.js:123-128), copied
// (front-test group 10 compares them)
const OPEN_PAN = 2.4;
const DROP = { from: 150, g: 520, land: .35, dust: 14, speed: 70, ring: '#bff6ff', shake: 4, kick: -6 };
/** the pan's second his fall begins at: his feet touch .15 s after the camera comes to rest (the fall lasts about
 *  sqrt(2 from / g), .76 s) */
const OPEN_FALL = OPEN_PAN + .15 - Math.sqrt(2 * DROP.from / DROP.g);
/** what a load plays (R: the start's route): the opening on a fresh start of a version not yet opened, an iris on a later
 *  one, a cut under reduced motion; nothing at any address that asks for something (a return included) */
const openingKind = R => !R || Object.keys(R).length ? 'none' : OPENED === E.version ? 'iris' : game.reduceMotion ? 'cut' : 'full';
/** is the opening under way (begun, not ended)? */
const opening = () => OPEN.phase === 'gate' || OPEN.phase === 'pan' || OPEN.phase === 'fall' || OPEN.phase === 'land';
/** its first frame, from the hall's first enter: the camera locked on the Gate (its ring, the cell south of its arch: the
 *  Gate's slot where the list has no Emberdeep), the Wanderer up out of sight, the logo shown */
function openBegin() {
  const O = OPEN, g = P.gate && P.placeOf[P.gate];
  O.phase = 'gate'; O.t = 0; O.smooth = game.cam.smooth; O.zoom = [game.zoom, game.settings.zoom];
  O.from = g ? { x: g.x, y: g.y } : at(SLOTS.gate[0], SLOTS.gate[1] + 1); O.to = { x: C0.x, y: C0.y };
  game.follow(null); game.cam.smooth = 0; game.focus(O.from.x, O.from.y, 16); game.cam.snap = true;   // (z 16: the follow's, so it takes over with no jump)
  hero.z = DROP.from; hero.vx = hero.vy = 0; hero.hidden = true; LOGO_A.a = LOGO_A.to = 1;
}
/** the opening's step, first in the hall's update: true while it holds the step (the hall's own keys and his walking
 *  wait); a skip ends it and lets the step go on, the press consumed */
function stepOpening(dt) {
  const O = OPEN, I = game.input, h = hero; if (!opening()) return false;
  if (I.anyPressed() || I.clicked() || ui.screen || game.zoom !== O.zoom[0] || game.settings.zoom !== O.zoom[1]) { I.consumeAll(); openEnd(true); return false; }
  if (O.phase === 'gate') { if (document.readyState === 'loading') return true; O.phase = 'pan'; }   // (still while the page is parsed)
  if (O.t < OPEN_PAN) {   // the pan, run to its end whatever the fall is doing
    O.t = Math.min(OPEN_PAN, O.t + dt); const u = E.ease.inOutCubic(O.t / OPEN_PAN);
    game.focus(O.from.x + (O.to.x - O.from.x) * u, O.from.y + (O.to.y - O.from.y) * u, 16);
  }
  if (O.phase === 'pan') { if (O.t < OPEN_FALL) return true; O.phase = 'fall'; O.vz = 0; h.hidden = false; }   // (out of sight above the screen as he starts)
  if (O.phase === 'fall') {   // dropIn's fall (90-scenes.js:127): in the air, shouting, until his feet touch
    O.vz -= DROP.g * dt; h.z = Math.max(0, h.z + O.vz * dt);
    if (h.z <= 0) {   // touchdown: dust, a ring, a shake, the thud (once a gesture has come: 70-audio.js), a kick
      const PA = game.particles; O.phase = 'land'; O.land = DROP.land;
      PA.dust(h.x, h.y, 0, DROP.dust, { speed: DROP.speed }); PA.ring(h.x, h.y, 4, 30, DROP.ring, .35); game.shake(DROP.shake); sound('thud'); h.rig.kick(DROP.kick);
      if (clips()) HCL_play(h, 'land');   // (Land_Three_Point from .47 s as his feet touch, with motion capture: 96-hero-clips.js:39, :91)
      PA.ring(C0.x, C0.y, 8, RUNE_R + 6, RUNE_COL.on, .7); ilsa.look = game.time + 2.5; LOGO_A.to = 0;   // (the circle pulses, Ilsa turns to him, the logo fades)
    }
    poseHero(dt, { air: true, expr: 'shout' }); return true;
  }
  poseHero(dt, { pose: 'crouch' });   // (90-scenes.js:128: crouched as he lands)
  if ((O.land -= dt) > 0 || O.t < OPEN_PAN) return true;
  openEnd(true); return true;
}
/** the opening's end, whichever way it comes (its last step, a skip, an address that asks for something, the hall's
 *  exit or a later enter, a stand or a teleport): the Wanderer down on the circle and followed again, cam.smooth put
 *  back, the logo going, the version kept as opened (front:opened) and, speak, Ilsa's welcome (else the hall's update
 *  says it once nothing is open). Once a load: it never plays again */
function openEnd(speak) {
  const O = OPEN, was = O.phase; if (was === 'none' || was === 'done') return;
  O.phase = 'done'; keep.set('opened', E.version);
  if (was === 'armed') return;   // (ended before the hall entered: it never begins)
  hero.z = 0; hero.hidden = false; hero.vx = hero.vy = 0;
  game.cam.smooth = O.smooth; game.follow(hero); LOGO_A.to = 0; idleEnd();   // (the follow: z 16 and a snap, where the pan ends; the idle's clock from 0: 60-toys.js)
  if (speak && !ui.screen) welcome(true, false);
}
// back from the page by the back-forward cache: the page as it was left, in the leave scene (entering it cleared any
// pause; pagehide pauses only a pausable scene, and it is not): resume whatever paused it, close the Shell, and go to
// the hall as the address now says
addEventListener('pageshow', e => {
  if (!e.persisted || PLAY.failed) return;
  if (game.sceneName !== 'leave') { keep.remove('left'); return; }   // (back from the bar's Play Emberdeep, which leaves from the hall or the list view: its record forgotten, as returned() forgets one)
  if (game.paused) game.resume();
  ui.hide(); F.leaving = null;
  const h = place(), R = routeOf(h); returned(h);
  const p = P.placeOf[R.at]; game.timeScale = 1;
  game.go('hall', R, { fade: 'iris', seconds: .3, at: p ? { x: p.x, y: p.y, z: 0 } : undefined });
});
