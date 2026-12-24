// Syntax-checks the joined Emberdeep script (every file in src/emberdeep) without a browser, then reads it with acorn
// for names used but declared in no scope around them (ESLint's no-undef): a line moved out of the function whose locals
// it names still parses, and passes every suite that never runs it, then throws a ReferenceError each time it does run
// (42-inventory.js in v0.108.0: `cols * CS` and `x + pad` threw every frame in the bag once the hero wore a legendary
// power, and in Harrow's forge on a TV).
//   node tools/ed-syntax.mjs [--dir <path>: another copy of src/emberdeep, an old commit's]
// The parts are held here, too, to what the play file's home asks of them, which goes without the playground: what leans on it
// is named by its file and line, and fails (tools/home-rules.mjs).
// The files are one classic script (tools/build.mjs joins them), so every file's top-level declarations are seen by
// every file. Past those a name is declared by a scope around it: var and function hoisted to their function (a function
// in a block to its block alone in strict code, as the game is: 00-core.js's 'use strict'; to both in sloppy code), let,
// const and class to their block, parameters (defaults, destructuring, rest), a catch's, a named function or class
// expression's own name, a function's `arguments`; or it is a global (GLOBALS). Property keys, members and labels are not
// names; `{ a }` reads a; `typeof x` is a guard, not a read, and what an if asks so (typeof x !== 'undefined', typeof x === 'function', with others
// by &&) is there in its block: a part may name what another branch brings; a name assigned is reported too.
// A function declared twice in one scope is named as well: it parses, and the later one wins without a word (two parts, or two branches joined, that
// each brought a mateStep).
// Exit code 1 on a syntax error, an undeclared name or a function declared twice (each one's file and line).
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] || '' : ''; };
const dir = opt('dir') ? resolve(opt('dir')) : join(root, 'src/emberdeep'), files = readdirSync(dir).filter(f => f.endsWith('.js')).sort();
const texts = files.map(f => readFileSync(join(dir, f), 'utf8')), src = texts.join('\n');
const starts = []; { let n = 1; for (const t of texts) { starts.push(n); n += t.split('\n').length; } }   // each file's first line in the joined script
const where = n => { let i = starts.length - 1; while (i > 0 && starts[i] > n) i--; return files[i] + ':' + (n - starts[i] + 1); };
try { new Script(src, { filename: 'joined.js' }); }
catch (e) { const msg = String(e.stack || e.message); const m = /joined\.js:(\d+)/.exec(msg); console.log('SYNTAX ERROR at ' + (m ? where(+m[1]) : '') + '\n' + msg.split('\n').slice(0, 6).join('\n')); process.exit(1); }
let parse; try { ({ parse } = await import('acorn')); } catch (e) { console.error('ed-syntax: acorn is not installed: run npm ci'); process.exit(2); }
const { homeRules } = await import('./home-rules.mjs');   // (it needs acorn too)

// The globals the game may read without declaring them: everything on Node's globalThis (the language's own and the web
// platform's Node shares: Math, JSON, Map, console, setTimeout, URL, fetch, performance, navigator...) but Node's own
// (a page has no process, Buffer, global, setImmediate or clearImmediate), and these:
const BROWSER = [   // the browser's (the window's own names), that Emberdeep reads or may (navigator and performance: Node's are recent)
  'window', 'document', 'navigator', 'location', 'localStorage', 'performance', 'addEventListener', 'requestAnimationFrame', 'cancelAnimationFrame',
  'innerWidth', 'innerHeight', 'devicePixelRatio', 'getComputedStyle', 'matchMedia', 'confirm', 'prompt', 'Image', 'Audio', 'AudioContext', 'HTMLMediaElement'];
const PAGE = [   // the page's other scripts, run before the game's (src/emberdeep.template.html: <!-- @inline ... -->)
  'My3D2dge',   // engine/my-3d2dge.js: root.My3D2dge = E (window.My3D2dge)
  'Mocap'];     // src/mocap/mocap.js: a top-level const, and globalThis.Mocap (the gallery's CLIPS and the playground play theirs with it: 92-gallery.js, 93-playground.js)
const GLOBALS = new Set(Object.getOwnPropertyNames(globalThis).filter(n => !['process', 'Buffer', 'global', 'setImmediate', 'clearImmediate'].includes(n)).concat(BROWSER, PAGE));

// a scope: the names it declares, and the scope around it (a name is looked up when it is met, so each scope is filled
// first: a function's with its parameters and hoisted var and function, a block's with its let, const, class and function)
const scope = up => ({ names: new Set(), up, strict: !!up && up.strict });   // (strict: in strict code, as everything inside it is)
const strictIn = stmts => { for (const x of stmts) { if (x.type !== 'ExpressionStatement' || typeof x.directive !== 'string') return false; if (x.directive === 'use strict') return true; } return false; };   // a directive prologue's 'use strict'
const bound = (p, out) => {   // the names a binding pattern declares
  if (p.type === 'Identifier') out.add(p.name);
  else if (p.type === 'AssignmentPattern') bound(p.left, out);
  else if (p.type === 'RestElement') bound(p.argument, out);
  else if (p.type === 'ArrayPattern') { for (const e of p.elements) if (e) bound(e, out); }
  else if (p.type === 'ObjectPattern') for (const q of p.properties) bound(q.type === 'RestElement' ? q.argument : q.value, out);
};
// var and function declarations anywhere in a function's statements (not in nested functions) -> its scope; a function
// declared in a block (deep) only in sloppy code: strict code keeps it to its block (lexical)
const hoist = (n, f, deep = false) => {
  if (!n) return;
  switch (n.type) {
    case 'VariableDeclaration': if (n.kind === 'var') for (const d of n.declarations) bound(d.id, f.names); return;
    case 'FunctionDeclaration': if (!deep || !f.strict) f.names.add(n.id.name); return;
    case 'BlockStatement': for (const x of n.body) hoist(x, f, true); return;
    case 'IfStatement': hoist(n.consequent, f, true); hoist(n.alternate, f, true); return;
    case 'ForStatement': hoist(n.init, f, true); hoist(n.body, f, true); return;
    case 'ForInStatement': case 'ForOfStatement': hoist(n.left, f, true); hoist(n.body, f, true); return;
    case 'WhileStatement': case 'DoWhileStatement': case 'LabeledStatement': case 'WithStatement': hoist(n.body, f, true); return;
    case 'TryStatement': hoist(n.block, f, true); if (n.handler) hoist(n.handler.body, f, true); hoist(n.finalizer, f, true); return;
    case 'SwitchStatement': for (const c of n.cases) for (const x of c.consequent) hoist(x, f, true);
  }
};
const hoistAll = (stmts, f) => { for (const x of stmts) hoist(x, f); };   // a function's (or a script's, a static block's) own statements
const twice = [];   // [name, offset in the joined script]: the later of two functions of one name in one scope
const lexical = (body, s) => { const own = new Set(); for (const x of body) {   // let, const, class and function declared directly in a block -> its scope
  if (x.type === 'VariableDeclaration' && x.kind !== 'var') for (const d of x.declarations) bound(d.id, s.names);
  else if ((x.type === 'ClassDeclaration' || x.type === 'FunctionDeclaration') && x.id) { if (x.type === 'FunctionDeclaration') { if (own.has(x.id.name)) twice.push([x.id.name, x.start]); own.add(x.id.name); } s.names.add(x.id.name); }
} };
const body = (stmts, s) => { lexical(stmts, s); for (const x of stmts) visit(x, s); };
const found = [];   // [name, offset in the joined script, assigned]
const ref = (id, s, assigned = false) => { for (let t = s; t; t = t.up) if (t.names.has(id.name)) return; if (!GLOBALS.has(id.name)) found.push([id.name, id.start, assigned]); };
const binding = (p, s) => {   // a binding pattern: its names are declared elsewhere; its defaults and computed keys are read
  if (p.type === 'AssignmentPattern') { binding(p.left, s); visit(p.right, s); }
  else if (p.type === 'RestElement') binding(p.argument, s);
  else if (p.type === 'ArrayPattern') { for (const e of p.elements) if (e) binding(e, s); }
  else if (p.type === 'ObjectPattern') for (const q of p.properties) { if (q.type === 'RestElement') binding(q.argument, s); else { if (q.computed) visit(q.key, s); binding(q.value, s); } }
};
const target = (p, s) => {   // an assignment's target: a name is written (no-undef reports it too), a member's object read
  if (p.type === 'Identifier') ref(p, s, true);
  else if (p.type === 'AssignmentPattern') { target(p.left, s); visit(p.right, s); }
  else if (p.type === 'RestElement') target(p.argument, s);
  else if (p.type === 'ArrayPattern') { for (const e of p.elements) if (e) target(e, s); }
  else if (p.type === 'ObjectPattern') for (const q of p.properties) { if (q.type === 'RestElement') target(q.argument, s); else { if (q.computed) visit(q.key, s); target(q.value, s); } }
  else visit(p, s);
};
const fn = (n, s) => {
  let o = s; if (n.type === 'FunctionExpression' && n.id) { o = scope(s); o.names.add(n.id.name); }   // a named function expression sees its own name
  const f = scope(o); if (n.type !== 'ArrowFunctionExpression') f.names.add('arguments');
  for (const p of n.params) bound(p, f.names);
  for (const p of n.params) binding(p, f);
  if (n.body.type === 'BlockStatement') { if (strictIn(n.body.body)) f.strict = true; hoistAll(n.body.body, f); body(n.body.body, f); } else visit(n.body, f);
};
/** the names a test vouches for: typeof x !== 'undefined', typeof x === 'function', alone or among others joined by && */
const vouched = (t, out = []) => {
  if (t.type === 'LogicalExpression' && t.operator === '&&') { vouched(t.left, out); vouched(t.right, out); }
  else if (t.type === 'BinaryExpression' && t.left.type === 'UnaryExpression' && t.left.operator === 'typeof' && t.left.argument.type === 'Identifier' && t.right.type === 'Literal' && t.operator.startsWith('!') === (t.right.value === 'undefined')) out.push(t.left.argument.name);
  return out;
};
const visit = (n, s) => {
  switch (n.type) {
    case 'Identifier': ref(n, s); return;
    case 'IfStatement': { const g = vouched(n.test), c = g.length ? scope(s) : s; for (const x of g) c.names.add(x); visit(n.test, c); visit(n.consequent, c); if (n.alternate) visit(n.alternate, s); return; }
    case 'BlockStatement': body(n.body, scope(s)); return;
    case 'StaticBlock': { const f = scope(s); hoistAll(n.body, f); body(n.body, f); return; }
    case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': fn(n, s); return;
    case 'ClassDeclaration': case 'ClassExpression': { const c = scope(s); c.strict = true; if (n.id) c.names.add(n.id.name); if (n.superClass) visit(n.superClass, c); for (const m of n.body.body) visit(m, c); return; }
    case 'MethodDefinition': case 'PropertyDefinition': case 'Property': if (n.computed) visit(n.key, s); if (n.value) visit(n.value, s); return;   // (in an object or class; a pattern's go through binding or target)
    case 'MemberExpression': visit(n.object, s); if (n.computed) visit(n.property, s); return;
    case 'VariableDeclaration': for (const d of n.declarations) { binding(d.id, s); if (d.init) visit(d.init, s); } return;
    case 'AssignmentExpression': target(n.left, s); visit(n.right, s); return;
    case 'UpdateExpression': target(n.argument, s); return;
    case 'UnaryExpression': if (n.operator !== 'typeof' || n.argument.type !== 'Identifier') visit(n.argument, s); return;   // typeof x: a guard
    case 'CatchClause': { const c = scope(s); if (n.param) { bound(n.param, c.names); binding(n.param, c); } visit(n.body, c); return; }
    case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': {   // let and const in the head are the loop's
      const f = scope(s), head = n.init || n.left;
      if (head && head.type === 'VariableDeclaration') { if (head.kind !== 'var') for (const d of head.declarations) bound(d.id, f.names); visit(head, f); }
      else if (head) (n.type === 'ForStatement' ? visit : target)(head, f);
      for (const k of ['test', 'update', 'right', 'body']) if (n[k]) visit(n[k], f);
      return;
    }
    case 'SwitchStatement': { visit(n.discriminant, s); const b = scope(s); lexical(n.cases.flatMap(c => c.consequent), b); for (const c of n.cases) { if (c.test) visit(c.test, b); for (const x of c.consequent) visit(x, b); } return; }
    case 'LabeledStatement': visit(n.body, s); return;
    case 'BreakStatement': case 'ContinueStatement': case 'MetaProperty': case 'ThisExpression': case 'Super': case 'Literal': case 'PrivateIdentifier': case 'EmptyStatement': case 'DebuggerStatement': return;
  }
  for (const k in n) { const v = n[k]; if (!v || typeof v !== 'object') continue; if (Array.isArray(v)) { for (const x of v) if (x && typeof x.type === 'string') visit(x, s); } else if (typeof v.type === 'string') visit(v, s); }
};
const top = scope(null), ast = parse(src, { ecmaVersion: 'latest', sourceType: 'script' });   // the script's scope: every file's top level
top.strict = strictIn(ast.body); hoistAll(ast.body, top); body(ast.body, top);

const lean = homeRules(files.map((f, i) => [f, texts[i]]), ast);
if (lean.length) console.log(`LEANS ON THE PLAYGROUND: ${lean.length} of what the play file's home, which goes without it, cannot have or need not carry (tools/home-rules.mjs):\n  ` + lean.join('\n  '));
const nl = [0]; for (let i = 0; (i = src.indexOf('\n', i) + 1) > 0;) nl.push(i);   // each joined line's first offset
const lineOf = p => { let lo = 0, hi = nl.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (nl[m] <= p) lo = m; else hi = m - 1; } return lo + 1; };
if (twice.length) console.log(`DECLARED TWICE: ${twice.length} function${twice.length === 1 ? '' : 's'} of a name another has in the same scope (the later one wins, and whoever calls the other gets it):\n  ` + twice.map(([n, at]) => `${where(lineOf(at))}  ${n}`).join('\n  '));
if (!found.length && twice.length) process.exit(1);
if (!found.length) { console.log('syntax ok:', files.length, 'files; no undeclared names' + (lean.length ? '' : '; nothing leans on the playground, which the play file\'s home goes without')); process.exit(lean.length ? 1 : 0); }
const lines = new Map(); for (const [name, at, assigned] of found) { const line = lineOf(at), l = lines.get(line) || new Set(); l.add(name + (assigned ? ' (assigned)' : '')); lines.set(line, l); }
const all = src.split('\n'), count = new Set(found.map(f => f[0])).size;
console.log(`syntax ok: ${files.length} files\nUNDECLARED: ${count} name${count === 1 ? '' : 's'} used but declared in no scope around ${count === 1 ? 'it' : 'them'} (a ReferenceError when the line runs; a global the game may read goes in GLOBALS in tools/ed-syntax.mjs):`);
for (const [line, names] of [...lines].sort((a, b) => a[0] - b[0])) console.log(`  ${where(line)}  ${[...names].join(', ')}\n      ${all[line - 1].trim().slice(0, 140)}`);
process.exit(1);
