// the play file's root only (src/front/page/list-tail.js, spliced here by the play build's @play-raw; never in
// examples/labs.html): the list as the Waystone Hall reads it, each entry with the very anchors made above (a station's
// Play clicks its own, so the address is the one the list opens), and the bar's count. On a ?play= route the root's body
// is parsed before the page is written over it, and the bootstrap gives it no window.__play: it stops here
if (!window.__play) return;
// cards: [section index, entry index, its main anchor, [[label, anchor], ...] its carried links'], in the list's order
const cards = [];
[...list.children].forEach((sec, si) => sec.querySelectorAll('article.card').forEach((card, ei) =>
  cards.push([si, ei, card.querySelector('h3 a'), [...card.querySelectorAll('.links a')].map(a => [a.textContent, a])])));
window.__play.labs = { data: LABS, cards };
const count = document.getElementById('front-count'), check = LABS.sections.find(S => S.id === 'check');
if (count) count.textContent = String(check ? check.entries.length : 0);   // (the bare number: the hall words it once the engine runs)
