// Emberdeep's words (Part B of git show c90d6af:docs/HANDOFF-52IN1.md; the convention is src/emberdeep/DESIGN.md, Words): the English still
// in the code, file by file, and whether the lines files and the code agree. Node alone, no browser: a few seconds.
//   node tools/ed-words.mjs                       the English left in the code: each file's count, then each literal's
//                                                 line, where it goes (the call or the field it feeds) and its text
//   node tools/ed-words.mjs --files 94-tips,41-loot.js   only those parts (their names in src/emberdeep, .js or not)
//   node tools/ed-words.mjs --total               a count a file and the total, without the literals
//   node tools/ed-words.mjs --strict              exit 1 while any remain (in the files chosen) but the few that are no words and that no rule tells from
//                                                 one, in LEFT below by their text; one of those the code no longer holds fails it too
//   --dir <path>                                  another copy of src/emberdeep (an old commit's, a test's)
//   node tools/ed-words.mjs --check               what the suite runs: --ids, --strict and --shown, exit 1 when one of them does
//   node tools/ed-words.mjs --shown [--page examples/emberdeep.html]   the built page looked through (node tools/build.mjs first; no browser: tools/page.mjs, some eight
//                                                 seconds): as its parts load, on the title, in each planned depth, in town, at every station of the playground and at every
//                                                 entry of the Gallery's reels. A line it asks for that is none is named, with where: its id is what a player would read. An id
//                                                 built from a pattern ('playground.howto.yard.' + id) is missed by --ids, whose pattern the other lines match
//   node tools/ed-words.mjs --ids [--verbose]     the lines files and the code agree, exit 1 on any problem:
//       the files: each beside its part (not 01-tune.js or 62-developer.js: they stay English, out of the block), valid
//         JSON of { lines, notes, max, names, brief, wordPlay }; every id ^[a-z0-9_]+(\.[a-z0-9_]+)*$, in one file only,
//         not engine.* (the engine's) or labs.* (the Labs list's); a line text or plural forms (zero one two few many
//         other, one and other always: 52in1's checker asks both of English); a note or a max for a line of its file, a max no narrower than the English;
//         {key:action} an action of INPUT (00-core.js) or of a part's own key map (an object a constant named ..._INPUT
//         or ..._KEYS holds: the playground's, 93-playground.js); nothing turned round right to left (lines.mjs rtlFlips, the rule of
//         lines.mjs flips: each line as E.t draws it in ar-XB, and no sign before a blank or a digit in a line: a signed
//         value is one blank, its sign in the value the code passes, '{armor} Armor' with '+' + NUM(n))
//       the code: every id it shows (TX, TXS, TXCAPS, E.t, E.lang.t, E.lang.has, and any helper that prefixes one, as the
//         quarter's QW: found by reading the code) a line, engine.* the engine's, labs.* the list's; a pattern
//         ('skill.' + id + '.name') matching one at least; an English fallback given to E.t the same as its line; a
//         literal that reads as a line's id (its first part a lines file's: 'tip.roll.dodge' in a table) a line
//       every line used: its id in the code, or matched by a pattern built there (action.* the engine reads itself: the
//         controls screen's and the touch buttons' names). --verbose lists the ids read from a variable, which no check sees
// What counts as English: a string literal, or a template literal's text, with two letters in a row (once {tags}, HTML
// tags and ${...} are taken out) and a space, a capital or a leading or trailing space: 'Talk', 'click to talk', ' damage',
// 'DODGE', `${n} kills`. Passed over: a word of lower case letters alone (an id, a key, an event: 'phys', 'lot:bag');
// camelCase, key codes (KeyW, Pad3, PadRAxisLeft, Escape), CONSTANT_NAMES, colours, CSS, selectors, URLs and paths, 'use strict'; a
// row of a map ('..hW.....'), an id with a set's name before it (LAB:mocap-lab), what a shape is (E.SHAPES.x = { about }: its author's); a
// property's key; a literal compared (===, case, in) or matched (includes, startsWith, split, replace); what is thrown,
// logged (console.*, E.warn, game.fail) or handed to the DOM's plumbing (querySelector, createElement, addEventListener, classList, a
// setAttribute's name, className, style, but a style: of words and no colon, a character's, counts); the id and the
// fallback of TX, TXS and E.t (a value in TX's values counts). A literal in data a method is called on ([['NEW GAME',
// fn]].filter(Boolean)) counts where the call's result goes; a method called on the literal itself is judged by its name.
// Two files are passed over whole: 01-tune.js and 62-developer.js, the developer's tuning and tools pages (B2).
// A false hit is marked in the code: a comment holding "not words" (// (not words: a key's name)) passes over every
// literal on its line; a block comment, /* not words */, right after a literal, that literal alone (for --ids too: a
// literal that reads as a line's id and is none).
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ID, engineAll, labsLines, rtlFlips } from './lines.mjs';

const args = process.argv.slice(2), flag = k => args.includes('--' + k), opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] || '' : ''; };
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dir = opt('dir') ? resolve(opt('dir')) : join(root, 'src/emberdeep');
const STAY = ['01-tune.js', '62-developer.js'];   // the developer's tuning and tools pages: English, out of the block
const LEFT = { '92-gallery.js': ['HERO', 'YARD', 'QUATERNIUS', 'MESH2MOTION', 'CMU'] };   // no words, and nothing but a reader tells: the captured sets' names in window.MOCAP (--strict passes over them; an entry the code has lost is a problem)
let parse; try { ({ parse } = await import('acorn')); } catch (e) { console.error('ed-words: acorn is not installed: run npm ci'); process.exit(2); }

// the parts, joined as the page joins them (one classic script), and each one's first line in it
const files = readdirSync(dir).filter(f => f.endsWith('.js')).sort(), texts = files.map(f => readFileSync(join(dir, f), 'utf8')), src = texts.join('\n');
const starts = []; { let n = 1; for (const t of texts) { starts.push(n); n += t.split('\n').length; } }
const at = line => { let i = starts.length - 1; while (i > 0 && starts[i] > line) i--; return { file: files[i], line: line - starts[i] + 1 }; };
const shown = f => (opt('dir') ? opt('dir').replace(/\/+$/, '') : 'src/emberdeep') + '/' + f;   // a file as the report names it
const comments = [];
let ast;
try { ast = parse(src, { ecmaVersion: 'latest', sourceType: 'script', locations: true, onComment: comments }); }
catch (e) { const w = at(e.loc ? e.loc.line : 1); console.error(`ed-words: ${w.file}:${w.line} does not parse (${e.message}): node tools/ed-syntax.mjs`); process.exit(2); }

// "not words": a line comment passes over its line, a block comment the literal just before it
const quietLines = new Set(), quietEnds = new Set();
for (const c of comments) if (/not words/i.test(c.value)) {
  if (c.type === 'Line') quietLines.add(c.loc.start.line);
  else { let k = c.start - 1; while (k >= 0 && /\s/.test(src[k])) k--; quietEnds.add(k + 1); }
}
const quiet = n => quietLines.has(n.loc.start.line) || quietEnds.has(n.end);

// ---- the code walked once: every string literal with the nodes around it, the calls, the functions ----
const name = c => !c ? null : c.type === 'Identifier' ? c.name : c.type === 'ThisExpression' ? 'this'
  : c.type === 'MemberExpression' && !c.computed ? (name(c.object) || '?') + '.' + c.property.name : c.type === 'ChainExpression' ? name(c.expression) : null;
const keyName = p => p.key.type === 'Identifier' ? p.key.name : p.key.type === 'Literal' ? String(p.key.value) : '[]';
const strings = [], calls = [], fns = [], chains = [];   // chains: the top of each '+' run and each template literal (patterns)
(function walk(n, up) {
  if (n.type === 'Literal' && typeof n.value === 'string') strings.push({ n, up: up.slice() });
  else if (n.type === 'TemplateLiteral') { strings.push({ n, up: up.slice() }); chains.push(n); }
  else if (n.type === 'BinaryExpression' && n.operator === '+' && !(up.length && up[up.length - 1][0].type === 'BinaryExpression' && up[up.length - 1][0].operator === '+')) chains.push(n);
  if (n.type === 'CallExpression' || n.type === 'NewExpression') calls.push(n);
  if (n.type === 'FunctionDeclaration' && n.id) fns.push([n.id.name, n]);
  if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init && /Function/.test(n.init.type)) fns.push([n.id.name, n.init]);
  for (const k in n) {
    if (k === 'loc' || k === 'start' || k === 'end') continue;
    const v = n[k];
    if (Array.isArray(v)) v.forEach((c, i) => { if (c && typeof c.type === 'string') { up.push([n, k, i]); walk(c, up); up.pop(); } });
    else if (v && typeof v.type === 'string') { up.push([n, k, -1]); walk(v, up); up.pop(); }
  }
})(ast, []);

// ---- the calls that take a line's id: E.t and its kin, and every helper that hands its first argument on with a prefix ----
// { pre: the prefix it adds, fb: the argument that is an English fallback, all: every argument an id (or [id, values]) }.
// A helper is a function that only wraps one of them: (id, v, en) => E.t('quarter.' + id, v, en) (the quarter's QW), or
// function f(id, v) { return TX('hud.' + id, v); }
const IDCALL = { 'E.t': { pre: '', fb: 2 }, 'E.lang.t': { pre: '', fb: 2 }, 'E.lang.has': { pre: '' }, TX: { pre: '' }, TXS: { pre: '', all: true }, TXCAPS: { pre: '' } };   // (TXCAPS: 00-core's line in capitals, its raw values filled after)
const BASE = new Set(Object.keys(IDCALL)), inside = [];   // inside: the helpers' own bodies (their ids are their callers')
for (const [nm, f] of fns) if (BASE.has(nm)) inside.push([f.start, f.end]);
for (let grew = true; grew;) {
  grew = false;
  for (const [nm, f] of fns) {
    if (IDCALL[nm] || !f.params.length || f.params[0].type !== 'Identifier') continue;
    const body = f.body.type === 'BlockStatement' ? (f.body.body.length === 1 && f.body.body[0].type === 'ReturnStatement' ? f.body.body[0].argument : null) : f.body;
    if (!body || body.type !== 'CallExpression' || !IDCALL[name(body.callee)] || IDCALL[name(body.callee)].all) continue;
    const p0 = f.params[0].name, H = IDCALL[name(body.callee)], a = body.arguments[0];
    let pre = null;
    if (a && a.type === 'Identifier' && a.name === p0) pre = H.pre;
    else if (a && a.type === 'BinaryExpression' && a.operator === '+' && a.left.type === 'Literal' && typeof a.left.value === 'string' && a.right.type === 'Identifier' && a.right.name === p0) pre = H.pre + a.left.value;
    else if (a && a.type === 'TemplateLiteral' && a.quasis.length === 2 && a.quasis[1].value.cooked === '' && a.expressions[0].type === 'Identifier' && a.expressions[0].name === p0) pre = H.pre + a.quasis[0].value.cooked;
    if (pre === null) continue;
    const fa = H.fb !== undefined && body.arguments[H.fb], k = fa && fa.type === 'Identifier' ? f.params.findIndex(p => p.type === 'Identifier' && p.name === fa.name) : -1;
    IDCALL[nm] = { pre, fb: k >= 0 ? k : undefined }; inside.push([f.start, f.end]); grew = true;
  }
}

// ---- English left in the code ----
const SKIP_CALL = /^(console\.\w+|Error|TypeError|RangeError|SyntaxError|RegExp|JSON\.\w+|Symbol|Intl\.\w+|document\.(getElementById|querySelector|querySelectorAll|createElement|createElementNS|createTextNode|addEventListener|removeEventListener))$/;
const SKIP_METHOD = new Set(['querySelector', 'querySelectorAll', 'getElementById', 'getElementsByClassName', 'getElementsByTagName', 'closest', 'matches', 'createElement',
  'createElementNS', 'addEventListener', 'removeEventListener', 'dispatchEvent', 'getAttribute', 'removeAttribute', 'hasAttribute', 'toggleAttribute', 'getItem', 'setItem',
  'removeItem', 'includes', 'indexOf', 'lastIndexOf', 'startsWith', 'endsWith', 'split', 'replace', 'replaceAll', 'match', 'matchAll', 'search', 'localeCompare',
  'hasOwnProperty', 'getContext', 'getPropertyValue', 'setProperty', 'removeProperty', 'postMessage', 'matchMedia', 'emit', 'sfx', 'def',
  'warn', 'fail', 'log', 'error', 'info', 'debug', 'assert', 'trace', 'press', 'release']);   // (warn, fail: a report for the developer, E.warn and game.fail; press, release: an input's code)
const SKIP_FIRST = new Set(['setAttribute', 'setAttributeNS', 'formElement']);   // their first argument is a name, the rest may be words
const SKIP_SET = /(^|\.)(style|dataset)(\.|$)|\.(className|id|type|src|href|rel|role|cssText|htmlFor|font|fillStyle|strokeStyle|textAlign|textBaseline|direction|globalCompositeOperation|lineCap|lineJoin|cursor|lang|dir|inputMode|autocomplete|filter|imageSmoothingQuality)$/;
const SKIP_KEY = new Set(['font', 'style', 'class', 'className', 'cssText', 'css', 'cursor', 'role', 'inputmode', 'autocomplete', 'rel', 'href', 'src', 'clip', 'until']);   // (clip: a motion-capture clip's name in the store; until: the actions that end a gesture)
const COMPARE = new Set(['===', '!==', '==', '!=', '<', '>', '<=', '>=', 'in', 'instanceof']);
const KEYCODE = /^(Key[A-Z]?|Digit\d?|Mouse|Pad|Numpad\w*|Arrow(Up|Down|Left|Right)|(Shift|Control|Alt|Meta)(Left|Right)?|Mouse\d|Pad\d+|Pad[LR]?Axis\w+|F\d{1,2}|Escape|Enter|Space|Tab|Backspace|Delete|Insert|Home|End|PageUp|PageDown|Equal|Minus|Bracket(Left|Right)|Backquote|Backslash|Comma|Period|Slash|Semicolon|Quote|CapsLock|ContextMenu)$/;
const CSSY = s => /^[.#\[*:>]/.test(s) || /[;{}]/.test(s) || /\b\d+(\.\d+)?(px|em|rem|vh|vw|vmin|vmax|ms|deg|fr)\b/.test(s) || /^(rgba?|hsla?|url|calc|var|translate\w*|rotate\w*|scale\w*|matrix\w*|linear-gradient|radial-gradient|drop-shadow|blur)\(/.test(s) || /\b(monospace|sans-serif|system-ui)\b/.test(s);
/** true when s reads as words a player would read */
function wordy(raw) {
  if (raw === 'use strict') return false;
  const s = raw.replace(/\{[^{}]*\}/g, ' ').replace(/<[^>]*>/g, ' '), t = s.trim();
  if (!/[A-Za-z]{2}/.test(t)) return false;
  if (/^(https?:|data:|mailto:|blob:|\.\.?\/)/.test(t) || /^#[0-9a-f]{3,8}$/i.test(t)) return false;
  if (!/[A-Z]/.test(t) && CSSY(t)) return false;
  if (!/\s/.test(s)) {   // one token, nothing round it
    if (!/[A-Z]/.test(t)) return false;   // an id, a key, an event, a sound: 'phys', 'lot:bag', 'swing2'
    if (/^[a-z][a-z0-9]*[A-Z]\w*$/.test(t) || KEYCODE.test(t) || /^[A-Z][A-Z0-9]*(_[A-Z0-9]+)+$/.test(t)) return false;   // camelCase, key codes, CONSTANTS
    if (/^\.[.\w]+$/.test(t) || /^[A-Z]+:[a-z][\w-]*$/.test(t)) return false;   // a map's row ('..hW.....'), an id with a set's name before it ('LAB:mocap-lab')
    if (/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})+$/.test(t) || /^[\w.-]+\/[\w./-]+$/.test(t) || /^\w+(\.\w+)+$/.test(t) && /[a-z]\.[a-z]/.test(t) && !/^[A-Z][a-z]+\.$/.test(t)) return false;   // a language's code, a path, a.b.c
  }
  return true;
}
/** where a literal goes ({ where }), or why it is passed over ({ skip }) */
function context(lit, up, text) {
  for (let i = up.length - 1; i >= 0; i--) {
    const [p, field, idx] = up[i];
    switch (p.type) {
      case 'Property': if (field === 'key' && !p.computed) return { skip: 'key' }; if (field === 'value' && keyName(p) === 'about' && up.some(([q]) => q.type === 'AssignmentExpression' && /^E\.SHAPES\./.test(name(q.left) || ''))) return { skip: 'shape' };   // (E.SHAPES.x = { about }: what a shape is, for whoever draws with it; the engine's warnings and the developer's reel say it)
        if (field === 'value') return SKIP_KEY.has(keyName(p)) && !(keyName(p) === 'style' && / /.test(text) && !/:/.test(text)) ? { skip: 'css' } : { where: keyName(p) + ':' }; break;   // (style: words with no colon is a character's style, shown)
      case 'MemberExpression': if (field === 'property') return { skip: 'member' }; break;
      case 'BinaryExpression': if (COMPARE.has(p.operator)) return { skip: 'compare' }; break;
      case 'SwitchCase': if (field === 'test') return { skip: 'case' }; break;
      case 'ThrowStatement': return { skip: 'throw' };
      case 'ExpressionStatement': return p.directive ? { skip: 'directive' } : { where: '—' };
      case 'ImportExpression': return { skip: 'import' };
      case 'TaggedTemplateExpression': return { skip: 'tagged' };
      case 'AssignmentExpression': { if (field === 'left') return { skip: 'target' }; const t = name(p.left) || ''; return SKIP_SET.test(t) ? { skip: 'css' } : { where: (t.split('.').pop() || '?') + ' =' }; }
      case 'VariableDeclarator': return { where: (p.id.type === 'Identifier' ? p.id.name : '{}') + ' =' };
      case 'ReturnStatement': return { where: 'return' };
      case 'CallExpression': case 'NewExpression': {
        if (field === 'callee') {   // a method called on the literal itself ('a b'.split(' ')) is the method's to judge; data the
          // method is called on ([['NEW GAME', fn]].filter(Boolean)) carries on to what the call's result feeds
          const m = up[i + 1] && up[i + 1][0];
          if (m && m.type === 'MemberExpression' && m.object === lit) { const k = m.computed ? null : m.property.name; if (!k || SKIP_METHOD.has(k) || !/^(toUpperCase|toLocaleUpperCase|toLowerCase|toLocaleLowerCase|trim\w*|padStart|padEnd|repeat|concat|slice|substring|at)$/.test(k)) return { skip: 'callee' }; }
          break;
        }
        const cn = name(p.callee) || '?', last = cn.split('.').pop(), H = IDCALL[cn];
        if (SKIP_CALL.test(cn) || SKIP_METHOD.has(last) || (SKIP_FIRST.has(last) && idx === 0)) return { skip: 'call' };
        if (H && (H.all || idx === 0)) return { skip: 'id' };
        if (H && idx === H.fb) return { skip: 'fallback' };
        if (H && idx === 1) break;   // TX's values: the words in them count (a name: 'Bob' is a line too), where their field says
        return { where: cn + '()' };
      }
      default: break;   // + ?: || [] ${} and the like carry it on to what they feed
    }
  }
  return { where: '—' };
}
const textOf = n => n.type === 'Literal' ? n.value : n.quasis.map(q => q.value.cooked === undefined ? q.value.raw : q.value.cooked).join('{}');
const found = files.map(() => []);
for (const { n, up } of strings) {
  const w = at(n.loc.start.line), fi = files.indexOf(w.file);
  if (STAY.includes(w.file) || quiet(n)) continue;
  const text = textOf(n); if (!wordy(text)) continue;
  if (n.type === 'Literal' && up.length && up[up.length - 1][0].type === 'TemplateLiteral') continue;   // (a template's own text is read whole)
  const c = context(n, up, text); if (c.skip) continue;
  found[fi].push({ line: w.line, where: c.where, text });
}

// ---- --ids: the lines files and the code agree ----
function ids() {
  const problems = [], say = (where, msg) => problems.push(where + '  ' + msg), checked = new Set();   // checked: the literals read as a call's id
  const PLURAL = ['zero', 'one', 'two', 'few', 'many', 'other'], TOP = ['lines', 'notes', 'max', 'names', 'brief', 'wordPlay'];
  const lines = new Map();   // id -> { file, v }
  const width = s => [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(String(s).replace(/\{[^{}]*\}/g, ''))].length;
  // INPUT's actions, for {key:action}
  let actions = null;
  for (const { n, up } of strings) if (n.type === 'Literal' && n.value === 'KeyW') {
    const d = up.map(u => u[0]).reverse().find(x => x.type === 'VariableDeclarator' && x.id.name === 'INPUT');
    if (d) { actions = new Set(d.init.properties.map(keyName)); break; }
  }
  // and the actions of a part's own key maps (a constant named ..._INPUT or ..._KEYS: every object literal its value holds)
  if (actions) for (const { up } of strings) for (const [x] of up) if (x.type === 'VariableDeclarator' && x.id && /_(INPUT|KEYS)$/.test(x.id.name || '') && x.init) {
    const walkObj = n => { if (!n || typeof n !== 'object') return; if (n.type === 'ObjectExpression') for (const p of n.properties) if (p.key) actions.add(keyName(p)); for (const k in n) if (k !== 'type' && n[k] && typeof n[k] === 'object') walkObj(n[k]); };
    walkObj(x.init);
  }
  const lineFiles = readdirSync(dir).filter(f => f.endsWith('.lines.json')).sort();
  for (const lf of lineFiles) {
    const part = lf.replace(/\.lines\.json$/, '.js'), w = shown(lf);
    if (!files.includes(part)) { say(w, 'has no part beside it (' + part + '): a lines file is its part\'s'); continue; }
    if (STAY.includes(part)) { say(w, part + ' stays English, out of the block: its words are no lines'); continue; }
    let L; try { L = JSON.parse(readFileSync(join(dir, lf), 'utf8')); } catch (e) { say(w, 'is not valid JSON: ' + e.message); continue; }
    for (const k of Object.keys(L)) if (!TOP.includes(k)) say(w, 'has "' + k + '": a lines file holds ' + TOP.join(', '));
    for (const [id, v] of Object.entries(L.lines || {})) {
      if (!ID.test(id)) say(w, id + ': an id is lower case letters, digits and _ in parts joined by dots');
      if (/^(engine|labs)\./.test(id)) say(w, id + ': engine.* ids are the engine\'s and labs.* the Labs list\'s');
      if (lines.has(id)) say(w, id + ': also in ' + lines.get(id).file + ' (an id lives in one file)');
      const ok = typeof v === 'string' ? v !== '' : v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length && Object.keys(v).every(k => PLURAL.includes(k)) && 'one' in v && 'other' in v && Object.values(v).every(s => typeof s === 'string' && s !== '');
      if (!ok) say(w, id + ': a line is text, or plural forms ({ "one": "...", "other": "..." }: ' + PLURAL.join(' ') + ', one and other always, as 52in1\'s checker asks of English)');
      for (const s of typeof v === 'string' ? [v] : Object.values(v || {})) for (const [, a] of String(s).matchAll(/\{key:(\w+)\}/g)) if (actions && !actions.has(a)) say(w, id + ': {key:' + a + '} is no action of INPUT (00-core.js), nor of a part\'s own key map (..._INPUT, ..._KEYS)');
      lines.set(id, { file: lf, v });
    }
    for (const k of ['notes', 'max']) for (const [id, v] of Object.entries(L[k] || {})) {
      if (!(L.lines && id in L.lines)) say(w, k + ' ' + id + ': no line of this file');
      else if (k === 'notes' && (typeof v !== 'string' || !v.trim())) say(w, 'notes ' + id + ': a note is text');
      else if (k === 'max' && !(Number.isInteger(v) && v > 0)) say(w, 'max ' + id + ': a width in letters (a whole number)');
      else if (k === 'max') for (const s of typeof L.lines[id] === 'string' ? [L.lines[id]] : Object.values(L.lines[id])) if (width(s) > v) say(w, 'max ' + id + ': ' + v + ', and the English is ' + width(s) + ' wide');
    }
    if (L.names && !(Array.isArray(L.names) && L.names.every(s => typeof s === 'string' && s))) say(w, 'names: a list of names');
    if (L.brief !== undefined && typeof L.brief !== 'string') say(w, 'brief: text');
  }
  // right to left, nothing turns round (DESIGN.md, Words, Numbers): a sign before its number, a count over a count, values
  // side by side (lines.mjs flips), here for every line (dev.* aside: never translated), where a screen shows only some
  // (an item's power when the bag's random item has it)
  const HOW = { 'a sign before its number': 'a signed value is one blank, its sign in the value the code passes (\'{armor} Armor\', armor: \'+\' + NUM(n)), never \'+{armor}\' or \'+4%\' in the line', 'a count over a count': 'a count over a count is blanks ({now} / {max}: E.t keeps them one run) or one value the code builds (ISO)' };
  for (const p of rtlFlips(Object.fromEntries([...lines].map(([id, l]) => [id, l.v])))) say(shown(lines.get(p.id).file), p.id + ': right to left, ' + p.problem + ' in ' + JSON.stringify(p.text) + (HOW[p.problem] ? ': ' + HOW[p.problem] : ''));
  const ENGINE = engineAll(), LABS = labsLines(JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8')));
  const known = id => lines.has(id) || (id.startsWith('engine.') && id in ENGINE) || (id.startsWith('labs.') && id in LABS);
  const all = [...lines.keys(), ...Object.keys(ENGINE), ...Object.keys(LABS)];
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), DYN = '[a-z0-9_.]+';
  // a node's ids: exact ones, patterns ('skill.' + id + '.name'), or unread (a variable)
  const refsOf = (n, pre) => {
    if (!n) return [];
    if (n.type === 'Literal' && typeof n.value === 'string') return [{ id: pre + n.value }];
    if (n.type === 'ConditionalExpression') return refsOf(n.consequent, pre).concat(refsOf(n.alternate, pre));
    if (n.type === 'LogicalExpression') return refsOf(n.left, pre).concat(refsOf(n.right, pre));
    if (n.type === 'ArrayExpression') return refsOf(n.elements[0], pre);
    const parts = partsOf(n); if (!parts || !parts.some(p => typeof p === 'string')) return [{ unread: true }];
    if (parts.every(p => typeof p === 'string')) return [{ id: pre + parts.join('') }];
    return [{ pat: new RegExp('^' + esc(pre) + parts.map(p => typeof p === 'string' ? esc(p) : DYN).join('') + '$'), show: pre + parts.map(p => typeof p === 'string' ? p : '*').join('') }];
  };
  // a '+' run or a template literal as parts: strings, and null for what is worked out as it runs
  const partsOf = n => {
    if (n.type === 'TemplateLiteral') { const o = []; n.quasis.forEach((q, i) => { if (q.value.cooked) o.push(q.value.cooked); if (i < n.expressions.length) o.push(null); }); return o; }
    if (n.type === 'BinaryExpression' && n.operator === '+') { const a = partsOf(n.left), b = partsOf(n.right); return a && b ? a.concat(b).filter((p, i, o) => p !== null || o[i - 1] !== null) : null; }   // (holes side by side are one: 'x_' + (i + 1))
    if (n.type === 'Literal' && typeof n.value === 'string') return [n.value];
    return [null];
  };
  const used = new Set(), pats = [], unread = [];
  let count = 0;
  for (const c of calls) {
    const cn = name(c.callee), H = cn && IDCALL[cn]; if (!H || inside.some(([a, b]) => c.start >= a && c.end <= b)) continue;
    const w = at(c.loc.start.line), where = shown(w.file) + ':' + w.line;
    for (const a of H.all ? c.arguments : c.arguments.slice(0, 1)) for (const r of refsOf(a, H.pre)) {
      count++; (function mark(n) { if (n && n.type === 'Literal') checked.add(n.start); else if (n) for (const k of ['consequent', 'alternate', 'left', 'right']) mark(n[k]); if (n && n.type === 'ArrayExpression') mark(n.elements[0]); })(a);
      if (r.unread) { unread.push(where + '  ' + cn + '(' + src.slice(a.start, a.end).slice(0, 60) + ')'); continue; }
      if (r.pat) { pats.push(r.pat); if (!all.some(id => r.pat.test(id))) say(where, cn + ': ' + r.show + ' matches no line'); continue; }
      used.add(r.id);
      if (!ID.test(r.id)) say(where, cn + ': ' + r.id + ' is no id (lower case letters, digits and _ in parts joined by dots)');
      else if (!known(r.id)) say(where, cn + ': ' + r.id + ' is no line' + (r.id.startsWith('engine.') ? ' of the engine\'s' : r.id.startsWith('labs.') ? ' of the Labs list\'s (src/labs.json)' : ' (src/emberdeep/*.lines.json)'));
      const fb = H.fb !== undefined && c.arguments[H.fb], line = lines.get(r.id);
      if (fb && fb.type === 'Literal' && typeof fb.value === 'string' && line && typeof line.v === 'string' && fb.value !== line.v) say(where, cn + ': ' + r.id + '\'s fallback is not its line: "' + fb.value + '" / "' + line.v + '"');
    }
  }
  // ids in the code's data, and patterns built anywhere (a table of ids, 'tip.' + k): a line they name is used
  const areas = new Set([...lines.keys()].map(id => id.split('.')[0]));
  for (const { n, up } of strings) if (n.type === 'Literal' && ID.test(n.value) && n.value.includes('.')) {
    if (lines.has(n.value)) { used.add(n.value); continue; }
    if (checked.has(n.start) || up.length && /^(BinaryExpression|TemplateLiteral)$/.test(up[up.length - 1][0].type)) continue;   // (a call's id, read above; a piece of an id built as it runs: the patterns' part)
    const w = at(n.loc.start.line);
    if (areas.has(n.value.split('.')[0]) && !STAY.includes(w.file) && !quiet(n) && ![...lines.keys()].some(id => id.startsWith(n.value + '.'))) say(shown(w.file) + ':' + w.line, '\'' + n.value + '\' reads as a line\'s id, and is none');
  }
  for (const ch of chains) { const p = partsOf(ch); if (p && typeof p[0] === 'string' && /^[a-z0-9_]+\./.test(p[0]) && p.some(x => x === null)) pats.push(new RegExp('^' + p.map(x => typeof x === 'string' ? esc(x) : DYN).join('') + '$')); }
  const READ = ['action.'];   // the engine reads these itself (an action's name on the controls screen and its touch button)
  for (const [id, { file }] of lines) if (!used.has(id) && !pats.some(re => re.test(id)) && !READ.some(p => id.startsWith(p))) say(shown(file), id + ': no code shows it (show it, or take the line out)');
  const helpers = Object.entries(IDCALL).filter(([k]) => !['E.t', 'E.lang.t', 'E.lang.has', 'TX', 'TXS'].includes(k)).map(([k, v]) => k + (v.pre ? " ('" + v.pre + "')" : ''));
  console.log(`ed-words --ids: ${lines.size} lines in ${lineFiles.length} files; the code shows ${count} ids (${pats.length} patterns, ${unread.length} read from a variable)${helpers.length ? '; helpers: ' + helpers.join(', ') : ''}`);
  if (flag('verbose') && unread.length) console.log('  read from a variable (no check sees these):\n' + unread.map(s => '    ' + s).join('\n'));
  if (problems.length) { console.log(problems.length + ' problem' + (problems.length > 1 ? 's' : '') + ':\n' + problems.map(s => '  ' + s).join('\n')); return false; }
  console.log('  ok: every id is a line, every line is used');
  return true;
}
// ---- --shown: the lines the built page asks for as it is looked through ----
/** walks the page with no browser and names every line it asks for that is none; false when there is one, or when the walk itself met an error */
async function lookThrough() {
  const file = resolve(opt('page') || join(root, 'examples/emberdeep.html')); if (!existsSync(file)) { console.log('ed-words --shown: ' + file + ' is not there: node tools/build.mjs builds the page'); return false; }
  const { open } = await import('./page.mjs'), { noLine, planned } = await import('./ed-page.mjs'), { default: vm } = await import('node:vm'), settle = () => new Promise(r => setImmediate(r)), found = new Map(), errors = []; let places = 0;
  /** the page at an address, watched from before its first script; look(place) after each thing looked at: what was asked for since is that place's */
  const visit = async (hash, walk) => {
    const p = open(file, { hash, before: w => vm.runInContext(`(${noLine})(); { let s = 1; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) }), X = p.window.__ed; if (!X) { errors.push(p.errors[0] || 'no window.__ed'); return; }
    const tick = async n => { for (let i = 0; i < n; i++) { p.tick(); if (i % 10 === 9) await settle(); } await settle(); }, look = place => { places++; for (const id of p.window.__noLine) if (!found.has(id)) found.set(id, place); };
    look('as the page loads'); for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; } await tick(3); look(hash || 'the title');
    await walk(X, tick, look, p.window.My3D2dge.t); errors.push(...p.errors.map(e => String(e).split('\n')[0]), ...X.game.errors.map(e => e.where + ': ' + e.message));
  };
  await visit('', async () => {});
  await visit('#depth-1', async (X, tick, look) => { for (let d = 2, last = planned(X); d <= last; d++) { X.game.go('level', { depth: d }, { fade: 0 }); await tick(4); look('depth ' + d); } X.goTown(); for (let i = 0; i < 90 && X.ED.mode !== 'town'; i++) await tick(1); await tick(3); look('town'); });
  await visit('#playground/yard/wanderer/new', async (X, tick, look, t) => {
    for (const id of Object.keys(X.PG.spots)) { X.PG.spot(id); X.PG.howto(id); t('playground.sign.' + id); await tick(1); look('the yard, at ' + id); } X.PG.pauseRows(); X.PG.helpGroups(); look('the playground\'s menu and help');
    X.game.go('playside', { place: 'side', hero: 'wanderer' }, { fade: 0 }); await tick(2); for (const id of Object.keys(X.PG.spots)) { X.PG.spot(id); X.PG.howto(id); t('playground.sign.' + id); look('the side course, at ' + id); }
  });
  await visit('#gallery', async (X, tick, look) => { for (const reel of X.GAL.reels) { X.galOpen(reel); X.galReset(); const n = X.galItems().length; for (let i = 0; i < n; i++) { X.GAL.i = i; X.galReset(); await tick(1); look(`the Gallery, ${reel}, entry ${i + 1}`); } } });
  console.log(`ed-words --shown: the page looked at in ${places} places${found.size ? '' : ', every line it asks for is one'}`); if (found.size) console.log([...found].map(([id, at]) => `  ${id}  ${at}: no such line, a player reads its id (the part's .lines.json)`).join('\n')); if (errors.length) console.log('  the walk met an error:\n    ' + [...new Set(errors)].slice(0, 5).join('\n    '));
  return !found.size && !errors.length;
}
if (flag('ids') && !flag('check')) process.exit(ids() ? 0 : 1);
if (flag('shown') && !flag('check')) process.exit(await lookThrough() ? 0 : 1);

// ---- the report ----
const want = opt('files') ? opt('files').split(',').map(s => s.trim()).filter(Boolean).map(s => s.endsWith('.js') ? s : s + '.js') : null;
for (const f of want || []) if (!files.includes(f)) { console.error('ed-words: no part ' + f + ' in src/emberdeep'); process.exit(2); }
const chosen = files.filter(f => !want || want.includes(f));
const kept = f => LEFT[f] || [], gone = Object.entries(LEFT).flatMap(([f, l]) => l.filter(t => !(found[files.indexOf(f)] || []).some(x => x.text === t)).map(t => `${f}: "${t}"`));   // (LEFT's, and those of it the code has lost)
const agree = flag('check') ? ids() : true;
const cut = s => { s = JSON.stringify(s); return s.length > 120 ? s.slice(0, 117) + '..."' : s; };
let total = 0, withAny = 0;
for (const f of chosen) {
  const list = found[files.indexOf(f)].filter(x => !(flag('strict') || flag('check')) || !kept(f).includes(x.text));
  if (STAY.includes(f)) { if (want || flag('total')) console.log(f.padEnd(24) + '   - (stays English: the developer\'s pages)'); continue; }
  total += list.length; if (list.length) withAny++;
  if (flag('total')) { console.log(f.padEnd(24) + String(list.length).padStart(4)); continue; }
  if (!list.length) { if (want) console.log(f + ': none left'); continue; }
  console.log(f + ': ' + list.length);
  for (const x of list) console.log('  ' + String(x.line).padStart(5) + '  ' + x.where.padEnd(18) + ' ' + cut(x.text));
}
console.log(`ed-words: ${total} English literal${total === 1 ? '' : 's'} left in ${withAny} of ${chosen.filter(f => !STAY.includes(f)).length} files${want ? ' chosen' : ''}`);
if ((flag('strict') || flag('check')) && !opt('dir') && gone.length) console.log('  LEFT names what the code no longer holds: ' + gone.join(', '));
const fails = !!total || (!opt('dir') && gone.length > 0);
if (flag('check')) process.exit(await lookThrough() && agree && !fails ? 0 : 1);
if (flag('strict') && fails) process.exit(1);
