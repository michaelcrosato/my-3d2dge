// Builds the standalone pages by inlining the engine and game scripts.
// Usage: node tools/build.mjs
// Every output is a single self-contained HTML file (no network, no other files) that
// you can open, host, or hand to another AI model.
//   dist/kits/my-3d2dge-<genre>.html  minified engine + API card + ONE slice: the smallest file to
//                                hand a model that is making a game in that genre (the whole core minified: the kit
//                                diet, which left out the sections a kit's game never called, retired with D274)
//   dist/my-3d2dge.js            the engine alone, the all-encompassing handoff (D268): the core and every module (engine/modules/) in
//                                one file
//   dist/kits/my-3d2dge-3d-<genre>.html  a 3D genre kit: the engine and the 3D engine (engine/my-3d2dge-3d.js: three.js
//                                r182 and Rapier 0.19.3 from vendor/, through the page's import map: served, not
//                                double-clicked), the API card and ONE 3D slice (src/starter3d/)
//   (each kit's page is the play file's and the Labs page's too: the pages of every slice, a 2D and a 3D one, retired
//   with the kits D274 took)
//   dist/my-3d2dge-3d.js         the 3D engine alone (an ES module), readable
//   dist/my-3d2dge-agent.js      the agent edition: the essential engine plus its manual in one readable file,
//                                for AI coding agents (source: engine/my-3d2dge-agent.js; test: node tools/agent-test.mjs)
//   API-INDEX.md                 every public name in the engine, one line each (tools/api-index.mjs)
//   dist/handoff/                the package for coding agents: the 2D engine, the agent edition and the 3D engine with
//                                the libraries it loads (vendor/), API.md, the index, AI_GUIDE.md, the tools that check,
//                                film and replay a game, every genre kit readable (kits/: 2D and 3D), and a 2D and a 3D
//                                template game (game/, game3d/) (sources: src/handoff/). The only output of several files;
//                                text only
// LINES (AI Hub Languages v1; tools/lines.mjs): <!-- @lines --> in a template's <head> becomes the page's game-lines block, the
// words its players read by id: each part's src/<dir>/<part>.lines.json, then the engine's own (and its modules', and the
// 3D engine's on a 3D page), so a translation step can work on the page as the hub ships it.
// THE CATALOGUE (AI Hub Catalogue v1, 52in1's card for a page: git show c90d6af:docs/HANDOFF-52IN1.md): <!-- @icon <file.svg> --> in a
// template's <head> becomes its icon, the drawing as a data: address (Emberdeep's tags are in its template); the play
// file's tags come at <!-- @play-head description|tags --> (PLAY_HUB, below). node tools/catalogue-test.mjs checks both pages.
// MODULES (engine/modules/<name>.js, engine/modules/README.md): each loads after the core, in a <script> of its own.
// dist/my-3d2dge.js carries every module; a kit carries the ones its slice names in its header (@modules arcade dualsense)
// and the ones those need; an examples page the ones its entry names (Emberdeep: dualsense, hub).
// THE SESSION CLIENT (AI Hub Session Protocol v1; D159): <!-- @hub-client --> in a template's <head>, right after its
// <meta charset>, becomes 52in1's client exactly as vendor/hub/session.js holds it, in a <script> of its own with nothing
// else inside (52in1's checker finds it by its banner and hashes it to its last line), the page's first script. The
// build checks the file against vendor/hub/VERSION.json first and stops on a difference. The play file has one copy, its
// own first script (<!-- @play-client -->), and leaves it out of the pages it carries (tools/play.mjs prepare; D250).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { modules as allModules, resolve as resolveModules, sliceModules } from './engine-lib.mjs';
import { gameLines, partLines, blockHTML, labsLines, LABS_BRIEF, slug } from './lines.mjs';
import { pack } from './play.mjs';
import { slim } from './slim.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ENGINE = 'engine/my-3d2dge.js';
const STARTER = 'src/starter', STARTER3D = 'src/starter3d', ENGINE3D = 'engine/my-3d2dge-3d.js';
const SLICES = { shooter: 'SHOOTER (a vertical shoot-\'em-up stage, then a horizontal one: waves, power-ups, bosses; 1943 and Raiden, then Gradius and R-Type)' };
// the parts a slice's deep link can jump into (#arcade/maze): each slice's own header names them ("#arcade/maze"), for its
// kit's header and the handoff package's table of kits
const partsOf = dir => Object.fromEntries(readdirSync(join(root, dir)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).map(f => {
  const id = f.replace(/^\d+-|\.js$/g, ''), head = readFileSync(join(root, dir, f), 'utf8').split(/\*\/\s*$/m)[0];
  return [id, [...new Set([...head.matchAll(new RegExp('#' + id + '/([a-z0-9]+)', 'g'))].map(m => m[1]))]];
}).filter(([, p]) => p.length));
const PARTS = partsOf(STARTER), PARTS3D = partsOf(STARTER3D);
/** a long line of a page's header, wrapped at its width and continued at its indent (at: the columns its first line has used) */
const wrapHead = (text, at = 0, w = 116) => { const out = ['']; let col = at; for (const word of text.split(' ')) { if (col + word.length + 1 > w && out[out.length - 1]) { out.push(''); col = 7; } out[out.length - 1] += (out[out.length - 1] ? ' ' : '') + word; col += word.length + 1; } return out.join('\n       '); };
const links = (ids, parts) => wrapHead('Deep link: add #' + ids.join(', #') + ' to the address to start the slice' +
  (Object.keys(parts).some(id => ids.includes(id)) ? '; ' + ids.flatMap(id => (parts[id] || []).map(p => '#' + id + '/' + p)).join(', ') + ' jump into a part.' : '.'), 2);
// a kit's line on its modules (the scripts marked "inlined from engine/modules/...", after the engine), when it has any
const modLine = mods => mods.length ? '\n       ' + wrapHead('Its modules follow it, each a script marked "inlined from engine/modules/<name>.js" that starts with its manual: ' + resolveModules(mods, MODS).map(m => m.name).join(', ') + '.', 7) : '';
const kit = (id, mods = []) => ({
  EDITION: id + ' kit', WHOLE: 'the engine', GAMES: 'one working game to copy', ENGINE: modLine(mods),
  CONTENTS: 'a title menu plus the ' + SLICES[id] + ' slice.\n       This is a genre kit: the handoff package (dist/handoff/) has every kit readable, with both engines,\n       the index, the guide and the tools (github.com/michaelcrosato/my-3d2dge).',
  LINKS: links([id], PARTS)
});
// the 3D slices: their ids and what each is (the kit's header names it)
const SLICES3D = { action: 'ACTION (a 3D arena: combos, dashes and waves, Zelda 64 and Diablo by way of the stress test)', shooter: 'SHOOTER (an open world to move through and fight in, first or third person: Apex Legends without the multiplayer)' };
const kit3d = (id, mods = []) => ({ EDITION: '3D ' + id + ' kit', GAMES: 'one 3D game to copy', ENGINE: modLine(mods), CONTENTS: 'a title menu plus the ' + SLICES3D[id] + ' slice.\n       This is a 3D genre kit: dist/my-3d2dge.js and dist/my-3d2dge-3d.js are both engines readable, and the\n       handoff package (dist/handoff/) has every kit readable (github.com/michaelcrosato/my-3d2dge).', LINKS: links([id], PARTS3D) });
// the modules a slice names (@modules in its header)
const sliceMods = file => sliceModules(readFileSync(join(root, file), 'utf8'));
const MODS = allModules();
// THE PLAY FILE ON 52in1 (AI Hub Catalogue v1, https://52in1.com/lib/hub/catalogue.md; D250): the one game of this
// repository on the wall, my-3d2dge, one of its Top 52: everything in one file, its home Emberdeep. So its head says what
// Emberdeep's says, read from its template here (a Game, an RPG, its controls, its ways to play together, its rounds and
// its moments, its tags: what the home plays is what the file plays, never written twice), but for the words that are the
// file's own: its title (TITLE below), its description and its icon. In the catalogue's order, before any script
// but 52in1's client: the description, theme-color (the template's), the icon and the hub:* tags, written at
// <!-- @play-head description|tags --> in the play file only (the Labs page, the same template, has none)
const hubTags = file => [...readFileSync(join(root, file), 'utf8').matchAll(/^<meta name="(hub:[\w-]+)" content="([^"]*)">$/gm)].map(m => [m[1], m[2].replace(/&quot;/g, '"').replace(/&amp;/g, '&')]);
const PLAY_HUB = {
  description: 'The my-3D2dge engine in one file: its games (Emberdeep, an isometric action RPG, among them), labs, kits and tools, in 2D and 3D.',
  icon: 'src/labs.icon.svg', home: 'src/emberdeep.template.html'
};
// (compact: the engine and its modules minified, as the kits carry them, so the play file holds one minified copy for the
// labs and the kits; Emberdeep's page keeps the readable engine, D227)
const builds = [
  // one arena page for every view: iso by default, arena.html#threequarter (or keys 1-4, V) for the others
  { template: 'src/arena.template.html', out: 'examples/arena.html', vars: { VIEW: 'iso', TITLE: 'Emberwell · my-3D2dge' }, compact: true },
  { template: 'src/lab.template.html', out: 'examples/perspective-lab.html', vars: {}, compact: true },
  { template: 'src/stress.template.html', out: 'examples/stress-test.html', vars: {}, modules: ['mode7'], compact: true },
  // imported animation clips (tools/anim-import.mjs) on a look-alike mannequin and on the hero
  { template: 'src/mocap.template.html', out: 'examples/mocap-lab.html', vars: {}, compact: true },
  // every entry of the asset store (src/assets/sets/, inlined) and the core library, to browse, search and copy
  { template: 'src/asset-lab.template.html', out: 'examples/asset-lab.html', vars: {}, compact: true },
  // one page that links to every lab, test page and demo, from the list in src/labs.json (index.html, the play file, holds
  // the same list with every page inside it, built last, below, at ?list and #list beside its home, Emberdeep: D139)
  { template: 'src/labs.template.html', out: 'examples/labs.html', vars: { HOME: 'labs', TITLE: 'Labs · my-3D2dge', H1: 'Labs', INTRO: 'Every page of my-3D2dge to play, test or judge, one tap away. Each opens in this tab; your browser\'s back button returns here.' } },
  // the signature game: src/emberdeep/*.js (one script, joined in name order)
  { template: 'src/emberdeep.template.html', out: 'examples/emberdeep.html', vars: {}, modules: ['dualsense', 'hub', 'hub-world'] },   // (a DualSense's extras: docs/CONTROLS.md; 52in1's sessions: engine/modules/hub.js, and a shared world on them: hub-world.js)
  // the files to share with AI models, the genre kits: the API card, the engine, the shell (00-shell.js), one slice and
  // the start code (90-start.js)
  ...readdirSync(join(root, STARTER)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).map(f => {
    const id = f.replace(/^\d+-|\.js$/g, '');
    if (!SLICES[id]) throw new Error(STARTER + '/' + f + ': name the slice in SLICES (tools/build.mjs)');
    return { template: 'src/starter.template.html', out: 'dist/kits/my-3d2dge-' + id + '.html', vars: kit(id, sliceMods(join(STARTER, f))), label: SLICES[id].split(' (')[0], compact: true, kit: true, parts: p => /^(00|9)/.test(p) || p === f, modules: sliceMods(join(STARTER, f)) };
  }),
  // a 3D genre kit for each 3D slice (src/starter3d/: the shell, the slice, the start)
  ...readdirSync(join(root, STARTER3D)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).map(f => {
    const id = f.replace(/^\d+-|\.js$/g, '');
    if (!SLICES3D[id]) throw new Error(STARTER3D + '/' + f + ': name the slice in SLICES3D (tools/build.mjs)');
    return { template: 'src/starter3d.template.html', out: 'dist/kits/my-3d2dge-3d-' + id + '.html', vars: kit3d(id, sliceMods(join(STARTER3D, f))), label: '3D ' + SLICES3D[id].split(' (')[0], compact: true, kit: true, parts: p => /^(00|9)/.test(p) || p === f, modules: sliceMods(join(STARTER3D, f)) };
  }),
  // the play file, index.html at the repository's root: its home the one @play-boot names (Emberdeep, D139; or the Labs
  // list), with the list at #list and ?list, and every page it opens inside it, so the one file plays
  // everything, offline (tools/play.mjs, D87). Last: it carries the pages built above
  { template: 'src/labs.template.html', out: 'index.html', play: true, hub: PLAY_HUB, vars: { HOME: 'play', TITLE: 'my-3D2dge — The whole engine in one file', H1: 'my-3D2dge', INTRO: '<a class="go" href="?play=emberdeep">Play Emberdeep →</a> Everything of my-3D2dge is in this one file: the games, the labs and every kit, 2D and 3D, with nothing to install and nothing downloaded. Keep it, open it in a browser, pick anything below; the back button returns here. Send the same file to a friend. On a phone, open it from a web address: the file works as it is on any static host. (The Mocap Lab\'s CMU library, 68 MB, isn\'t in it.)' } }
];

let minified = null, minified3d = null;
/** a kit's API card: the whole card, but its genre playbook keeps the rows of the kit's own slice and its list of modules
 *  the kit's own (the card diet, D71: every row and every module are in API.md, in the repo and in the handoff package) */
const cardFor = (b, card) => {
  const label = b.label, mods = new Set(resolveModules(b.modules || [], MODS).map(m => m.name)), lines = card.split('\n'), out = [];
  const mine = row => { const cols = row.split('|'), copy = (cols[cols.length - 2] || '').toUpperCase(); return new RegExp('(^|[^0-9A-Z-])' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Z-])').test(label.startsWith('3D ') ? copy : copy.replace(/3D [A-Z-]+/g, '')); };
  const row = l => /^\| /.test(l) && !/^\| Genre/.test(l), kept = (() => { let sec = ''; return lines.filter(l => { if (l.startsWith('## ')) sec = l; return sec.startsWith('## Genre playbook') && row(l) && mine(l); }).length; })();
  let sec = '', cut = 0, modsIn = 0, modsCut = 0;
  for (const l of lines) {
    if (l.startsWith('## ')) sec = l;
    if (sec.startsWith('## Genre playbook')) {
      if (!kept && /^\|/.test(l)) { if (!cut++) out.push(`(API.md, in the repo and in the handoff package, has the playbook: a row for each genre, none of them this kit's.)`); continue; }   // (no table)
      if (row(l)) { if (mine(l)) out.push(l); else cut++; continue; }
      if (cut && kept && !/^\|/.test(l)) { out.push(`(This kit's ${label} rows; API.md, in the repo and in the handoff package, has the playbook's every genre.)`); cut = 0; }
    }
    const m = /^  - `([a-z0-9]+)`/.exec(l);
    if (sec.startsWith('## More') && m) { modsIn++; if (mods.has(m[1])) out.push(l); else modsCut++; continue; }
    if (modsIn && modsCut) { out.push(mods.size ? `  - (the modules this kit carries; API.md lists every one)` : `  - (this kit carries no module; API.md lists every one)`); modsCut = 0; }
    out.push(l);
  }
  return out.join('\n');
};
const minMods = new Map();
/** a module minified, its manual (the /*! header) kept; false without terser */
async function moduleMin(m) {
  if (minMods.has(m.name)) return minMods.get(m.name);
  let code = false;
  try { const { minify } = await import('terser'); code = (await minify(m.src, { compress: true, mangle: true, format: { comments: /^!/ } })).code; } catch (e) { /* no terser */ }
  minMods.set(m.name, code); return code;
}
/** the <script> of each module a build carries, after the engine's (minified in a compact build) */
async function moduleScripts(b) {
  const out = [];
  for (const m of resolveModules(b.modules || [], MODS)) {
    const min = b.compact ? await moduleMin(m) : null, src = (min || m.src).replaceAll('</script', '<\\/script');
    out.push(`<script>\n/* ---- inlined from ${m.file}${min ? ' (minified; the readable module is in the repo)' : ''} ---- */\n${src}\n</script>`);
  }
  return out.join('\n');
}
async function engineMin() {
  if (minified !== null) return minified;
  try {
    const { minify } = await import('terser');
    const res = await minify(readFileSync(join(root, ENGINE), 'utf8'), { compress: true, mangle: true, format: { comments: /^!/ } });
    minified = res.code;
  } catch (e) { console.warn('terser is not installed (npm install); skipping the compact build'); minified = false; }
  return minified;
}
/** the 3D engine minified as a module, its manual (the /*! header) kept */
async function engine3dMin() {
  if (minified3d !== null) return minified3d;
  try {
    const { minify } = await import('terser');
    minified3d = (await minify(readFileSync(join(root, ENGINE3D), 'utf8'), { module: true, compress: true, mangle: true, format: { comments: /^!/ } })).code;
  } catch (e) { minified3d = false; }
  return minified3d;
}

const read = file => readFileSync(join(root, file), 'utf8').replaceAll('</script', '<\\/script');
/** 52in1's session client as vendor/hub/session.js holds it, once its bytes are the ones VERSION.json pins (D159) */
let hubClient = null;
function hubClientScript() {
  if (hubClient) return hubClient;
  const pin = JSON.parse(readFileSync(join(root, 'vendor/hub/VERSION.json'), 'utf8')).files['session.js'], buf = readFileSync(join(root, 'vendor/hub/session.js'));
  const sha = createHash('sha256').update(buf).digest('hex');
  if (!pin || sha !== pin.sha256 || buf.length !== pin.bytes) throw new Error(`vendor/hub/session.js is not the client vendor/hub/VERSION.json pins (sha256 ${sha.slice(0, 12)}…): node tools/vendor-hub.mjs --check`);
  const text = buf.toString('utf8');
  if (/<\/script|<!-- @|\{\{/i.test(text)) throw new Error('vendor/hub/session.js holds </script, <!-- @ or {{: it cannot be pasted as it is');
  return (hubClient = '<script>\n' + text + '</script>');
}
// every page may say which release it is: {{VERSION}} (package.json) and {{BUILD}}, a placeholder that tools/stamp.mjs
// turns into the commit in a copy made to share (the repo's copies keep it, so a rebuild matches them exactly)
const GLOBAL = { VERSION: JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version, BUILD: 'dev-build' };
// <!-- @boot Title --> becomes the boot screen's splash (the engine's own E.bootSplash, so the page's first paint and the
// screen the engine takes it over with never drift apart): it shows while the page's scripts load
const bootSplash = (() => { const ctx = { console }; vm.createContext(ctx); vm.runInContext(read(ENGINE), ctx); return ctx.My3D2dge.bootSplash; })();
const boot = html => html.replace(/<!-- @boot ?(.*?) -->/g, (_, t) => bootSplash(t.trim()));
// <!-- @labs-data --> becomes the list's data for Emberdeep's Lantern Quarter (src/emberdeep/57-quarter.js: the museum's
// exhibits, the Workshop's stations), a JSON block (id labs-data): every section (id, title, short, about, empty, line)
// and entry: key (its place's and the labs.* lines': <section>/<slug>, as the hall's stations were keyed), slug, pid (the play file's page id its
// address opens: a lab's own, a kit's its name, shooter or 3d-action), route (that address as the play file's route,
// ?play=shooter#shooter/horizontal, the same in every copy: what the Workshop chooses its stations by and a note's tried
// mark hashes, as the hall did), its words, href (its address from examples/, as the Labs page writes it there: the
// page's file, a kit's under ../dist/kits/) and links [[label, href, slug]]. In the play file, whose pages' links become
// its routes (tools/play.mjs prepare), each href is the list's own anchor there
const KIT_PAGE = /^dist\/kits\/my-3d2dge-([\w-]+)\.html(.*)$/, playTail = t => t.startsWith('?') ? '&' + t.slice(1) : t;
const LABS_PID = page => { const k = KIT_PAGE.exec(page); return k ? k[1] : page; };
const labsHref = (page, add = '') => add.startsWith('dist/') ? '../' + add : (page.startsWith('dist/') ? '../' + page : page + '.html') + add;
/** an address as the play file's route: the Labs page's own rule in the play file (src/labs.template.html play) */
const labsRoute = (page, add = '') => { const k = KIT_PAGE.exec(add.startsWith('dist/') ? add : page + add); return k ? '?play=' + k[1] + playTail(k[2]) : '?play=' + page + playTail(add); };
function labsData() {
  const LABS = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8')), keep = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
  const data = { sections: LABS.sections.map(S => keep({ id: S.id, title: S.title, short: S.short, about: S.about, empty: S.empty, line: S.line ? true : undefined,
    entries: S.entries.map(L => { const sl = slug(L.key || L.title);
      return keep({ key: S.id + '/' + sl, slug: sl, pid: LABS_PID(L.page), route: labsRoute(L.page, L.at || ''), title: L.title, made: L.made, what: L.what, question: L.question, look: L.look, deviates: L.deviates,
        added: L.added, next: L.next, href: labsHref(L.page, L.at || ''), links: (L.links || []).map(([label, add]) => [label, labsHref(L.page, add), slug(label)]) }); }) })) };
  const j = v => JSON.stringify(v).replace(/</g, '\\u003c'), rows = data.sections.map(({ entries, ...S }) => j(S).slice(0, -1) + ',"entries":[' + entries.map(e => '\n' + j(e)).join(',') + ']}');   // (an entry a line)
  return `<script type="application/json" id="labs-data">\n{"sections":[\n${rows.join(',\n')}\n]}\n</script>`;
}
const labsBlock = html => html.replace('<!-- @labs-data -->', () => labsData());
// <!-- @icon <file.svg> --> becomes the page's icon (the catalogue's square emblem, which 52in1 shows on its cabinet's
// screen): a <link rel="icon"> with the drawing as a data: address, its comments and runs of spaces gone and the rest
// URL-encoded, so the one file carries it (52in1 takes one of up to 32 KB: its checker says when it is more)
const iconLink = file => {
  const svg = readFileSync(join(root, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
  return `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(svg)}">`;
};
/** an attribute's value: its & and " written as entities */
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
/** the catalogue's tags for a page's head (o: PLAY_HUB), in two parts around the template's theme-color: 'description',
 *  then 'tags' (its icon, then each hub:* tag of its home's template in that order: one a line) */
const hubHead = (o, part) => {
  if (part === 'description') return `<meta name="description" content="${attr(o.description)}">`;
  const tags = hubTags(o.home);
  if (!tags.some(([n, v]) => n === 'hub:catalogue' && v === '1')) throw new Error(`${o.home}: its head has no hub:catalogue 1 for the play file's to take`);
  return [iconLink(o.icon), ...tags.map(([k, v]) => `<meta name="${k}" content="${attr(v)}">`)].join('\n');
};
// THE PLAY FILE (index.html: tools/play.mjs; D124, D125, D139): its directives run last, after every other, so none of
// those searches the pages it carries. A build that is not the play file's (the Labs page) removes each with its line, and
// empties <!-- @play-boot <home> --> and <!-- @play-data --> in place, so examples/labs.html is the list as it always was
//   <!-- @play-client -->                52in1's session client, the file's first script (its home's too: D250)
//   <!-- @play-head description|tags --> the catalogue's tags (head, before any other script, around the template's
//                                       theme-color: PLAY_HUB), 52in1's card for the file
//   <!-- @play-boot emberdeep|list -->  the bootstrap (head): the home it opens, Emberdeep's page (D139) or the Labs list
//   <!-- @play-lines <dir> <part>... --> the game-lines block (head), which the bootstrap merges into the home's: the lines files
//                                       of the home's parts it names (57-quarter: the Lantern Quarter's, call 8 of
//                                       git show c90d6af:docs/HANDOFF-52IN1.md; Emberdeep's page carries the rest in a block of its own),
//                                       the names of the dir's every part, labs.json's prose (labsLines), the engine core's
//   <!-- @play-splash Title -->         the boot screen's splash, as @boot makes it (the home's, while the file is read)
//   <!-- @play-data -->                 the pages, the shared parts and the libraries
const PLAY_LINE = /^[ \t]*<!-- @play-(lines|splash|head|client)\b.*? -->\n?/gm;
const kb = n => n.toLocaleString('en-US');
function playStep(b, html) {
  if (!/<!-- @play-/.test(html)) return html;
  if (!b.play) return html.replace(PLAY_LINE, '').replace(/<!-- @play-boot(?: \w+)? -->/, '').replace('<!-- @play-data -->', '');
  const LABS = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8'));
  const home = (/<!-- @play-boot (\w+) -->/.exec(html) || [])[1] || 'list';
  if (!['list', 'emberdeep'].includes(home)) throw new Error(b.template + ': @play-boot ' + home + ': the home is emberdeep or list');
  const p = pack(root, { lists: ['list', ...LABS.sections.map(S => S.id)], home });
  if (!/<meta charset="[\w-]+">\s*<!-- @play-client -->/.test(html)) throw new Error(b.template + ': <!-- @play-client --> comes right after the charset (52in1\'s client is a page\'s first script)');
  html = html.replace('<!-- @play-client -->', () => hubClientScript());
  html = html.replace(/<!-- @play-head (description|tags) -->/g, (_, part) => { if (!b.hub) throw new Error(b.template + ': @play-head, and the play build names no hub tags (PLAY_HUB)'); return hubHead(b.hub, part); });
  if (/<!-- @play-head/.test(html)) throw new Error(b.template + ': <!-- @play-head --> takes description or tags');
  // the root's own words (D126): the lines files of the home's parts it names (the quarter's; the rest are in the home's own
  // page), the names of all of them, the list's prose as labs.* lines, the engine core's (no modules)
  html = html.replace(/<!-- @play-lines (\S+)((?: [\w-]+)+) -->/g, (_, dir, only) => {
    const all = readdirSync(join(root, dir)).filter(f => f.endsWith('.js')).sort(), want = only.trim().split(' ');
    for (const w of want) if (!all.includes(w + '.js')) throw new Error(b.template + ': @play-lines ' + dir + ' names ' + w + ', not a part of it');
    const names = all.flatMap(f => (partLines(join(dir, f)) || {}).names || []);
    return blockHTML(gameLines(want.map(w => join(dir, w + '.js')), { modules: [], extra: { lines: labsLines(LABS), brief: LABS_BRIEF, names } }));
  });
  if (/<!-- @play-lines/.test(html)) throw new Error(b.template + ': <!-- @play-lines <dir> <part>... --> names the parts whose lines the play file\'s head carries');
  html = html.replace(/<!-- @play-splash ?(.*?) -->/g, (_, t) => bootSplash(t.trim()));
  html = html.replace(/<!-- @play-boot(?: \w+)? -->/, () => p.boot).replace('<!-- @play-data -->', () => p.body);
  const head = Buffer.byteLength(html.slice(0, html.indexOf('</head>'))), size = Buffer.byteLength(html);   // (its sizes, said and never a limit: D252)
  const parts = (html.match(/<script type="text\/plain" data-part="/g) || []).length;
  console.log(`  (the play file: ${p.pages.length} pages, ${parts} data-part elements, ${p.libs} 3D libraries, its home ${home === 'emberdeep' ? 'Emberdeep' : 'the Labs list'}; its head ${kb(head)} B, the file ${kb(size)} B)`);
  return html;
}
for (const b of builds) {
  const min = b.compact ? await engineMin() : null;
  if (b.kit && !min) continue;   // (without terser a kit isn't built, and a lab takes the readable engine)
  let html = readFileSync(join(root, b.template), 'utf8');
  const vars = Object.assign({}, GLOBAL, b.vars);
  for (const [k, v] of Object.entries(vars)) html = html.replaceAll(`{{${k}}}`, v);
  html = labsBlock(boot(html)).replace(/<!-- @icon (\S+) -->/g, (_, f) => iconLink(f));
  // the page's game-lines block: the lines of the parts it inlines, then the engine's (its modules', the 3D engine's)
  html = html.replace('<!-- @lines -->', () => {
    const dir = /@inline-parts (\S+)/.exec(html) || /@inline-module (src\/starter3d)/.exec(html), parts = dir ? readdirSync(join(root, dir[1])).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort().map(f => join(dir[1], f)) : [];
    return blockHTML(gameLines(parts, { modules: resolveModules(b.modules || [], MODS).map(m => m.name), threeD: /@inline-esm engine\/my-3d2dge-3d\.js/.test(html) }));
  });
  // a file one part needs, only where that part is (a kit of one slice leaves out the others' sets)
  html = html.replace(/<!-- @inline-with (\S+) (\S+) -->/g, (_, part, file) => !b.parts || b.parts(part) ? `<!-- @inline ${file} -->` : '');
  html = html.replace(/<!-- @inline-raw (\S+) -->/g, (_, file) => file === 'API.md' && b.kit ? cardFor(b, read(file)) : read(file));
  // a folder of script parts joined in name order into one <script> (the starter game: shell + one file per slice)
  html = html.replace(/<!-- @inline-parts (\S+) -->/g, (_, dir) => {
    const parts = readdirSync(join(root, dir)).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort();
    const js = `/* ---- inlined from ${dir} (${parts.join(', ')}) ---- */\n${parts.map(f => read(join(dir, f))).join('\n')}`;
    return `<script>\n${dir === 'src/emberdeep' ? slim(js) : js}\n</script>`;   // (Emberdeep's without its comments: its page has 25 MiB to keep, every translation in it: D154, D227)
  });
  // one ES module file as a <script type="module"> (the 3D engine; minified, its manual kept, in a compact build)
  const min3d = b.compact ? await engine3dMin() : null;
  html = html.replace(/<!-- @inline-esm (\S+) -->/g, (_, file) => {
    const src = file === ENGINE3D && min3d ? min3d.replaceAll('</script', '<\\/script') : read(file);
    const how = file !== ENGINE3D || !min3d ? '' : ' (minified; the readable engine is in the repo)';
    return `<script type="module">\n/* ---- inlined from ${file}${how} ---- */\n${src}\n</script>`;
  });
  // a folder of module parts joined in name order into one <script type="module"> (they share one scope; imports go first)
  html = html.replace(/<!-- @inline-module (\S+) -->/g, (_, dir) => {
    const parts = readdirSync(join(root, dir)).filter(f => f.endsWith('.js') && (!b.parts || b.parts(f))).sort();
    return `<script type="module">\n/* ---- inlined from ${dir} (${parts.join(', ')}) ---- */\n${parts.map(f => read(join(dir, f))).join('\n')}\n</script>`;
  });
  // a file's first section, raw: everything before its second /* ==== banner (Dan's body, without Emberdeep's skills)
  html = html.replace(/<!-- @inline-head (\S+) -->/g, (_, file) => {
    const src = read(file), at = [...src.matchAll(/^\/\* =+$/gm)].map(m => m.index);
    if (at.length < 2) throw new Error(file + ': @inline-head needs a second /* ==== section banner');
    return `/* ---- inlined from ${file} (its first section) ---- */\n` + src.slice(0, at[1]);
  });
  const mods = await moduleScripts(b);
  html = html.replace(/<!-- @inline (\S+) -->/g, (_, file) => {
    const src = file === ENGINE && min ? min.replaceAll('</script', '<\\/script') : read(file);
    const how = file !== ENGINE || !min ? '' : ' (minified; the readable engine is in the repo)';
    return `<script>\n/* ---- inlined from ${file}${how} ---- */\n${src}\n</script>` + (file === ENGINE && mods ? '\n' + mods : '');
  });
  html = html.replace('<!-- @hub-client -->', () => hubClientScript());   // (after every other directive: none of them reads the client)
  html = playStep(b, html);   // last: no directive above searches the pages the play file carries (D125)
  mkdirSync(dirname(join(root, b.out)), { recursive: true });
  writeFileSync(join(root, b.out), html);
  console.log('built', b.out, (html.length / 1024).toFixed(1) + ' KB');
}
// the engine alone: the core, then every module (each starts with its manual)
const EVERY = resolveModules('all', MODS);
writeFileSync(join(root, 'dist/my-3d2dge.js'), [readFileSync(join(root, ENGINE), 'utf8'), ...EVERY.map(m => m.src)].join('\n'));
console.log('built dist/my-3d2dge.js' + (EVERY.length ? ' (the core and ' + EVERY.length + ' module' + (EVERY.length > 1 ? 's' : '') + ')' : ''));
writeFileSync(join(root, 'dist/my-3d2dge-agent.js'), readFileSync(join(root, 'engine/my-3d2dge-agent.js'), 'utf8'));
console.log('built dist/my-3d2dge-agent.js');
writeFileSync(join(root, 'dist/my-3d2dge-3d.js'), readFileSync(join(root, ENGINE3D), 'utf8'));
console.log('built dist/my-3d2dge-3d.js');

// the API index, from the engine itself
const { build: indexOf, render: renderIndex } = await import('./api-index.mjs');
writeFileSync(join(root, 'API-INDEX.md'), renderIndex(indexOf()));
console.log('built API-INDEX.md');

// the handoff package: [its path, the source] (the README, package.json and index page take {{VERSION}} and {{BUILD}}).
// Its layout, for an agent that lands in it: the three engines at its top (the full 2D engine, the agent edition, the 3D
// engine) beside the manuals; the games to start from (kits/: every 2D and 3D kit; game/ and game3d/: the templates); the
// libraries the 3D engine loads (vendor/, as in the repository, less vendor/hub/: 52in1's client, harness and checker are
// this repository's tools for its own pages, not the engine's); the tools; docs/ and src/assets/ at the repository's paths
const H = 'dist/handoff', VENDOR = readdirSync(join(root, 'vendor')).filter(d => d !== 'hub').sort().flatMap(d => readdirSync(join(root, 'vendor', d)).sort().map(f => 'vendor/' + d + '/' + f));
const HANDOFF = [
  ['README.md', 'src/handoff/README.md'], ['package.json', 'src/handoff/package.json'],
  ['my-3d2dge.js', 'dist/my-3d2dge.js'], ['my-3d2dge-agent.js', 'engine/my-3d2dge-agent.js'], ['my-3d2dge-3d.js', ENGINE3D],
  // each module on its own too, to load after the agent edition (or the full engine) with a <script> of its own
  ...EVERY.map(m => ['modules/' + m.name + '.js', m.file]),
  ['API.md', 'API.md'], ['API-INDEX.md', 'API-INDEX.md'], ['AI_GUIDE.md', 'AI_GUIDE.md'],
  // three.js r182 and Rapier 0.19.3 (their licences and VERSION.json with them), byte for byte: the 3D pages' import maps name them
  ...VENDOR.map(f => [f, f]),
  ['tools/check.mjs', 'tools/check.mjs'], ['tools/filmstrip.mjs', 'tools/filmstrip.mjs'], ['tools/replay.mjs', 'tools/replay.mjs'],
  ['tools/lines.mjs', 'tools/lines.mjs'], ['tools/lines-scan.mjs', 'tools/lines-scan.mjs'], ['docs/LANGUAGES.md', 'docs/LANGUAGES.md'],
  // the asset card, its tools and the store, at the repository's own paths so the card's commands work as written
  ['docs/ASSETS.md', 'docs/ASSETS.md'], ...['find', 'sheet', 'set', 'lib'].map(t => ['tools/asset-' + t + '.mjs', 'tools/asset-' + t + '.mjs']),
  ...readdirSync(join(root, 'src/assets/sets')).filter(f => f.endsWith('.js')).sort().map(f => ['src/assets/sets/' + f, 'src/assets/sets/' + f]),
  ...readdirSync(join(root, 'src/assets/catalogs')).filter(f => f.endsWith('.json')).sort().map(f => ['src/assets/catalogs/' + f, 'src/assets/catalogs/' + f]),
  // motion clips: the clip card, the player and the format it reads, the sets with their catalogs (each clip's tags and
  // description, to read where no command can run) and the tools that find, show and cut them, at the repository's own
  // paths so the card's commands work as written (the raw CMU takes and their ledger stay in the repository)
  ['docs/CLIPS.md', 'docs/CLIPS.md'], ['src/mocap/readable.js', 'src/mocap/readable.js'], ['src/mocap/mocap.js', 'src/mocap/mocap.js'],
  ...readdirSync(join(root, 'src/mocap/sets')).filter(f => f.endsWith('.js')).sort().map(f => ['src/mocap/sets/' + f, 'src/mocap/sets/' + f]),
  ...readdirSync(join(root, 'src/mocap/catalogs')).filter(f => f.endsWith('.json')).sort().map(f => ['src/mocap/catalogs/' + f, 'src/mocap/catalogs/' + f]),
  ...['anim-find', 'anim-strip', 'anim-set', 'mocap-lib', 'soft-canvas'].map(t => ['tools/' + t + '.mjs', 'tools/' + t + '.mjs']),
  ...readdirSync(join(root, 'src/handoff/game')).sort().map(f => ['game/' + f, 'src/handoff/game/' + f]),
  // the clips example: a figure that plays clips by name, its own small set (moves.js) and its headless test
  ...readdirSync(join(root, 'src/handoff/clips')).sort().map(f => ['clips/' + f, 'src/handoff/clips/' + f])
];
if (existsSync(join(root, H))) rmSync(join(root, H), { recursive: true });
const fill = s => boot(s.replaceAll('{{VERSION}}', GLOBAL.VERSION).replaceAll('{{BUILD}}', GLOBAL.BUILD));
for (const [to, from] of HANDOFF) {
  mkdirSync(dirname(join(root, H, to)), { recursive: true });
  if (from.startsWith('vendor/')) { writeFileSync(join(root, H, to), readFileSync(join(root, from))); continue; }   // (as they are: their checksums are in VERSION.json)
  const text = readFileSync(join(root, from), 'utf8');
  const own = /^src\/handoff\/(game|clips)\/index\.html$/.exec(from);
  const lines = own ? blockHTML(gameLines(['src/handoff/' + own[1] + '/game.js'], { modules: [] })) : null;   // (the template game's words, and the clips example's, each in its page's head)
  writeFileSync(join(root, H, to), (from.startsWith('src/handoff/') && !from.endsWith('.js') && !from.endsWith('.mjs') ? fill(text) : text).replace('<!-- @lines -->', () => lines || ''));
}
// what a search skips in the package (its .ignore: ripgrep reads it, and so do the agent tools built on it): the
// repository's own rules for what the package carries too (the root's .ignore: its lines for vendor/, the libraries the
// 3D engine loads, minified, and for src/, the stores' imports, whose catalogues stay searchable), so one list says it
writeFileSync(join(root, H, '.ignore'), ['# What a search should skip in this package: ripgrep reads this file, and so do the agent tools built on it',
  '# (Claude Code\'s and Codex\'s searches among them). vendor/ is three.js and Rapier, minified; the sets named below are',
  '# the stores\' imports from the CC0 libraries, rows of shapes, sprites and key poses a search for a word answers with.',
  '# What each entry is stays searchable in its catalogue (src/assets/catalogs/, src/mocap/catalogs/), which the find tools',
  '# read (tools/asset-find.mjs, tools/anim-find.mjs). To search one anyway, name it (rg walk src/mocap/sets/cmu.js), or',
  '# search everything: rg -uu walk.',
  ...readFileSync(join(root, '.ignore'), 'utf8').split('\n').filter(l => /^\/(vendor|src)\//.test(l)), ''].join('\n'));
// the store: a page of its own listing every set (what each holds, from its header; the folder itself has no page), and
// one line for it on the index
const sets = HANDOFF.filter(([to]) => to.startsWith('src/assets/sets/')).map(([to, from]) => { const t = readFileSync(join(root, from), 'utf8'), n = /(\d+) shapes, (\d+) materials, (\d+) sprites/.exec(t);
  return `- [${to.split('/').pop()}](sets/${to.split('/').pop()}): ${n ? n[0] : ''}${existsSync(join(root, 'src/assets/catalogs', to.split('/').pop().replace(/\.js$/, '.json'))) ? ` ([catalog](catalogs/${to.split('/').pop().replace(/\.js$/, '.json')}))` : ' (a game\'s own cut)'}`; });
writeFileSync(join(root, H, 'src/assets/README.md'), '# The asset store\n\nSets of still objects, materials and sprites converted from CC0 libraries (each entry says where it came from),\nand the hand-written catalogs that describe them. `docs/ASSETS.md` is the card;\n`node tools/asset-find.mjs \"words\"` searches them; a game loads one with its script and\n`E.addAssets(window.ASSETS[\'<set>\'])`, or cuts the few it uses with `node tools/asset-set.mjs`.\n\n' + sets.join('\n') + '\n');
// the genre kits, readable (kits/; sources src/handoff/kits/): each kit's game, what the single-file kit holds between
// GAME START and GAME END (the shell, its slice, the start), a page that plays it on the package's engines with the asset
// set the starter's page gives that slice, a table of them, and the 2D kits' headless test. A 3D kit is 3d-<id> (as on the
// site, /kits/3d-<id>): its game a module after both engines, its page served (it loads ES modules and vendor/)
const kitsOf = (dir, slices, template) => {
  const SETS = Object.fromEntries([...readFileSync(join(root, template), 'utf8').matchAll(/<!-- @inline-with (\S+) (\S+) -->/g)].map(m => [m[1], m[2]]));
  return readdirSync(join(root, dir)).filter(f => /^[1-8]\d-.+\.js$/.test(f)).sort().map(f => {
    const id = f.replace(/^\d+-|\.js$/g, ''), [, label, what] = /^(.+?) \((.*)\)$/.exec(slices[id]);
    return { id, f, label, what, set: SETS[f], mods: resolveModules(sliceMods(join(dir, f)), MODS).map(m => m.name) };
  });
};
const KITS = kitsOf(STARTER, SLICES, 'src/starter.template.html'), KITS3D = kitsOf(STARTER3D, SLICES3D, 'src/starter3d.template.html');
// the 3D pages' import map: the 3D starter's (the one vendor-3d.mjs says to update), its /vendor/ paths relative to the page
const MAP3D = JSON.parse(/<script type="importmap">([\s\S]*?)<\/script>/.exec(readFileSync(join(root, 'src/starter3d.template.html'), 'utf8'))[1]).imports;
const importMap = up => '<script type="importmap">\n' + JSON.stringify({ imports: Object.fromEntries(Object.entries(MAP3D).map(([k, v]) => [k, v.replace(/^\/vendor\//, up + 'vendor/')])) }, null, 2) + '\n</script>';
mkdirSync(join(root, H, 'kits'), { recursive: true });
for (const [kits, dir, three] of [[KITS, STARTER, false], [KITS3D, STARTER3D, true]]) {
  const page = readFileSync(join(root, 'src/handoff/kits/' + (three ? 'kit3d.html' : 'kit.html')), 'utf8');
  for (const k of kits) {
    const [shell, slice, start] = ['00-shell.js', k.f, '90-start.js'].map(p => readFileSync(join(root, dir, p), 'utf8')), name = (three ? '3d-' : '') + k.id;
    const head = three
      ? `// The 3D ${k.label} kit's game (${k.what}), readable: the 3D starter's shell (${dir}/00-shell.js), then\n// the slice from line {{AT}} (${dir}/${k.f}: its header says what it plays and how), then the start (90-start.js), as the single-file\n// 3D kit holds them between GAME START and GAME END. A module, loaded after both engines (../my-3d2dge.js, then ../my-3d2dge-3d.js,\n// whose header is the 3D manual): ${name}.html plays it, served (node tools/check.mjs kits/${name}.html#${k.id}).\n`
      : `// The ${k.label} kit's game (${k.what}), readable: the starter's shell (${dir}/00-shell.js), then\n// the slice from line {{AT}} (${dir}/${k.f}: its header says what it plays and how), then the start (90-start.js), as the\n// single-file kit holds them between GAME START and GAME END. ${name}.html plays it; node kits/test.mjs ${k.id} runs it headless.\n`;
    writeFileSync(join(root, H, 'kits', name + '.js'), head.replace('{{AT}}', head.split('\n').length + shell.split('\n').length) + [shell, slice, start].join('\n'));
    const lines = blockHTML(gameLines(['00-shell.js', k.f, '90-start.js'].map(p => join(dir, p)), { modules: k.mods, threeD: three }));
    writeFileSync(join(root, H, 'kits', name + '.html'), fill(page.replaceAll('{{LABEL}}', k.label).replaceAll('{{ID}}', k.id).replace('{{IMPORTMAP}}', () => importMap('../')).replace('{{SETS}}', k.set ? `<script src="../${k.set}"></script>\n` : '')).replace('<!-- @lines -->', () => lines));
  }
}
const kitRow = (k, parts, name) => `| ${k.label} | [${name}.js](${name}.js), [${name}.html](${name}.html) | ${k.what} | ${k.mods.join(', ') || 'none'} | #${k.id}${(parts[k.id] || []).map(p => `, #${k.id}/${p}`).join('')} |`;
writeFileSync(join(root, H, 'kits/README.md'), fill(readFileSync(join(root, 'src/handoff/kits/README.md'), 'utf8'))
  .replace('{{KITS}}', () => KITS.map(k => kitRow(k, PARTS, k.id)).join('\n')).replace('{{KITS3D}}', () => KITS3D.map(k => kitRow({ ...k, label: '3D ' + k.label }, PARTS3D, '3d-' + k.id)).join('\n')));   // (3D ACTION: the playbook's name)
writeFileSync(join(root, H, 'kits/test.mjs'), readFileSync(join(root, 'src/handoff/kits/test.mjs'), 'utf8'));
// the 3D template game (game3d/): the 3D manual's quick start, a complete game, on the package's engines
const manual3d = readFileSync(join(root, ENGINE3D), 'utf8').split('*/')[0], quick = (manual3d.split('```js quickstart\n')[1] || '').split('```')[0];
if (!quick) throw new Error(ENGINE3D + ': its manual has no ```js quickstart block (game3d/ in the handoff package is built from it)');
mkdirSync(join(root, H, 'game3d'), { recursive: true });
writeFileSync(join(root, H, 'game3d/game.js'), '// The 3D template game: the 3D engine\'s quick start (the manual, the header of ../my-3d2dge-3d.js), a complete small\n// game (collect the gems, mind the slimes) to change into yours. index.html loads it as a module after both engines;\n// node tools/check.mjs game3d/index.html plays it in a browser. For a genre\'s game, start from its 3D kit instead\n// (kits/3d-<id>.js: kits/README.md). Its words are not lines yet (docs/LANGUAGES.md: E.t and the page\'s game-lines block).\n' + quick);
writeFileSync(join(root, H, 'game3d/index.html'), fill(readFileSync(join(root, 'src/handoff/game3d/index.html'), 'utf8').replace('{{IMPORTMAP}}', () => importMap('../'))).replace('<!-- @lines -->', () => blockHTML(gameLines([], { modules: [], threeD: true }))));
// the index page: the package's files by what an agent wants of them
const clipSets = HANDOFF.filter(([to]) => to.startsWith('src/mocap/sets/'));
const SAY = { 'my-3d2dge.js': 'the all-encompassing 2D engine, readable: the core and every module; every 2D page here loads it, and so does every 3D page, first',
  'my-3d2dge-agent.js': 'the bare-bones engine (the agent edition): the essential engine, its header a short manual', 'my-3d2dge-3d.js': 'the 3D engine (an ES module): a three.js and Rapier world under a game; its header is the 3D manual, with a complete game',
  'vendor/': 'three.js r182 and Rapier 0.19.3, the libraries the 3D engine loads (their licences and checksums with them)',
  'API.md': 'the API card: read it whole', 'API-INDEX.md': 'every public 2D name, one line each: search it (3D names: the 3D manual)', 'AI_GUIDE.md': 'the guide: recipes for every genre, the look, heights, sessions: search it',
  'docs/ASSETS.md': 'the asset card: objects and materials as data (r.shape), the core library, writing one', 'docs/LANGUAGES.md': 'every word a line: a game in the player\'s own language',
  'game/index.html': 'the 2D template game: play it; game/game.js to copy, node game/test.mjs its headless test', 'game3d/index.html': 'the 3D template game (the 3D manual\'s quick start): served, node tools/check.mjs game3d/index.html; game3d/game.js to copy',
  'tools/check.mjs': 'plays a game in a browser (a 3D page served) and reports errors, screenshots and its snapshot', 'tools/filmstrip.mjs': 'records frames into one picture',
  'tools/replay.mjs': 'replays a recorded play session exactly', 'tools/lines.mjs': 'a page\'s words: puts the engine\'s lines in its game-lines block, --check checks it as the AI Hub will', 'tools/lines-scan.mjs': 'plays a page in the test language en-XA and lists words not from its lines',
  'tools/asset-find.mjs': 'searches the core library and the store: node tools/asset-find.mjs "tavern table"', 'tools/asset-sheet.mjs': 'draws an object in every view and says what reads badly',
  'tools/asset-set.mjs': 'cuts the few entries a game uses from the store\'s sets (asset-lib.mjs is theirs)', 'src/assets/README.md': `the asset store: ${sets.length} sets of objects and materials converted from CC0 libraries, and their catalogs`,
  'docs/CLIPS.md': 'the clip card: captured movement played on a figure by name (rig.clips.play), finding a clip, seeing it without a browser', 'clips/index.html': 'the clips example: a figure that plays clips by name; clips/game.js to copy, node clips/test.mjs its headless test',
  'tools/anim-find.mjs': 'searches every clip by words: node tools/anim-find.mjs "sit down"', 'tools/anim-strip.mjs': 'draws a clip\'s frames as a picture and says each in words, with no browser',
  'tools/anim-set.mjs': 'cuts the few clips a game plays into a small set of its own (mocap-lib.mjs and soft-canvas.mjs are theirs)',
  'src/mocap/mocap.js': `the clip player (its header its manual), the format it reads (readable.js) and ${clipSets.length} sets of clips with their catalogs (sets/, catalogs/)` };
const item = (href, text, say) => `<li><a href="${href}">${text}</a><span>${say}</span></li>`;
const linkList = (list, f) => list.map(x => `<a href="${f(x)[0]}">${f(x)[1]}</a>`).join(' ');
const GROUPS = [
  ['Start here', [item('README.md', 'README.md', 'what the package holds, 2D or 3D, which page to read, how to run and test a game'), item('API.md', 'API.md', SAY['API.md'])]],
  ['Games to start from', [
    `<li><a href="kits/README.md">kits/</a><span>the ${KITS.length === 1 ? '2D genre kit' : KITS.length + ' 2D genre kits'}, readable (a kit's game, kits/&lt;id&gt;.js, and the page that plays it; node kits/test.mjs runs ${KITS.length === 1 ? 'it' : 'them'} headless): ${linkList(KITS, k => ['kits/' + k.id + '.html', k.id])}</span></li>`,
    `<li><a href="kits/README.md">kits/3d-*</a><span>the ${KITS3D.length} 3D genre kits on the 3D engine, readable (kits/3d-&lt;id&gt;.js, and the page that plays it, served): ${linkList(KITS3D, k => ['kits/3d-' + k.id + '.html#' + k.id, '3d-' + k.id])}</span></li>`,
    item('game/index.html', 'game/', SAY['game/index.html']), item('game3d/index.html', 'game3d/', SAY['game3d/index.html']), item('clips/index.html', 'clips/', SAY['clips/index.html'])]],
  ['The engines', [...['my-3d2dge.js', 'my-3d2dge-agent.js', 'my-3d2dge-3d.js'].map(f => item(f, f, SAY[f])),
    `<li><a href="modules/${EVERY[0].name}.js">modules/</a><span>each module on its own, loaded after the engine (its header its manual; my-3d2dge.js has them all): ${linkList(EVERY, m => ['modules/' + m.name + '.js', m.name])}</span></li>`,
    item(VENDOR.find(f => /three.*VERSION\.json$/.test(f)), 'vendor/', SAY['vendor/'])]],
  ['Manuals', ['API-INDEX.md', 'AI_GUIDE.md', 'docs/ASSETS.md', 'docs/CLIPS.md', 'docs/LANGUAGES.md'].map(f => item(f, f, SAY[f]))],
  ['Tools', ['tools/check.mjs', 'tools/filmstrip.mjs', 'tools/replay.mjs', 'tools/lines.mjs', 'tools/lines-scan.mjs', 'tools/asset-find.mjs', 'tools/asset-sheet.mjs', 'tools/asset-set.mjs', 'tools/anim-find.mjs', 'tools/anim-strip.mjs', 'tools/anim-set.mjs'].map(f => item(f, f, SAY[f])).concat(item('package.json', 'package.json', 'pins Playwright for the tools'))],
  ['Assets', [item('src/assets/README.md', 'src/assets/', SAY['src/assets/README.md']), item('src/mocap/mocap.js', 'src/mocap/', SAY['src/mocap/mocap.js'])]]
];
writeFileSync(join(root, H, 'index.html'), fill(readFileSync(join(root, 'src/handoff/index.html'), 'utf8')).replace('{{FILES}}', () => GROUPS.map(([h, l]) => `<h2>${h}</h2>\n<ul>\n${l.join('\n')}\n</ul>`).join('\n')));
console.log('built ' + H + '/ (' + (HANDOFF.length + 7 + (KITS.length + KITS3D.length) * 2) + ' files)');
