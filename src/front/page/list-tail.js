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
// the bar's Play Emberdeep in the address's language from the first paint (?lang=, as 52in1 passes it; the hall puts on a
// return's language too: 99-start.js)
{ const l = new URLSearchParams(location.search).get('lang'), b = document.getElementById('front-play');
  if (l && b && !/[?&]lang=/.test(b.getAttribute('href'))) b.setAttribute('href', b.getAttribute('href') + '&lang=' + encodeURIComponent(l)); }
// the bar's count as the hall will write it (barCount, 40-cards.js: "{count} left", the notes not yet tried), so nothing
// in the bar moves when the hall starts under a finger aimed at the first paint (D132): front.bar.left's English from the
// head's lines block, and the notes counted as the hall counts them, by its tried marks (front:tried, D129: an FNV-1a
// hash of each note's title, what, look and route; 40-cards.js HASH names this). The bare number with no line to read
const count = document.getElementById('front-count'), check = LABS.sections.find(S => S.id === 'check'), ci = LABS.sections.indexOf(check);
if (count && check) {
  const fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(16).padStart(8, '0'); };
  let marks = null, line = null;
  try { marks = JSON.parse(localStorage.getItem('my3d2dge:front:tried')); } catch (e) { /* storage blocked: the hall keeps none either */ }
  try { line = JSON.parse(document.getElementById('game-lines').textContent).lines['front.bar.left']; } catch (e) { /* no block */ }
  const tried = c => { const L = check.entries[c[1]]; return !!marks && typeof marks[fnv([L.title, L.what, L.look || '', c[2] ? c[2].getAttribute('href') || '' : ''].join('\n'))] === 'string'; };
  const n = cards.filter(c => c[0] === ci && !tried(c)).length;
  count.textContent = typeof line === 'string' ? line.replace('{count}', n) : String(n);
}
