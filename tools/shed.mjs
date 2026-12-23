// The bodies a page never makes, told apart from the engine, for the page a visitor waits for: the play file's home (tools/play.mjs). E.Mover (the ground views' body), E.Platformer (the side views') and E.PlatformMap
// (a level seen from the side) are a fifth of the engine as that page carries it, and much of what is added to the engine hangs on them. Emberdeep's heroes are none of them (its rules for a body are its own:
// src/emberdeep/24-moves.js), nor is any of its levels; only its playground's are, and the kits'.
// WHY LEAVING THEM OUT CHANGES NOTHING. What hangs on a class runs only on one that has been made. None is made where no script of the page says the class's name and no code of the engine's that stays makes one. Both are
// looked at here at every build, and a class that is said, or made, stays whole with all that hangs on it: the day Emberdeep makes a Mover, its page has it, and nobody has to think of this.
//   What goes: the class's own code, and what is laid on it later (Object.assign(Mover.prototype, {...}), Mover.prototype.play = ..., MP.play = ... where MP is its prototype, Mover.STEER = ...).
//   What stays: the class, empty, so that 'instanceof Mover' goes on saying no, and whoever makes one is told where they are; every other thing in every section (the words of the moves' rules, their poses, the gestures,
//     E.ACTIONS); and what code that stays asks such a class for by name, to run it on something else (Mover.prototype._alRead.call(S, ctl)): that is kept, and what it asks for in its turn. A name worked out as it runs
//     (P[k]) finds what is there: the engine's own such places say what they do when nothing is.
//     A class handed on as a thing, or its prototype (an argument, a list, E.Mover asked for), counts as made: what is done with it there cannot be told.
//     What is laid on a class is taken to be only made there: a function called to make it does nothing else.
//   Stays, here: a statement that does something as the engine loads, and what one that stays names, on and on; a declaration that nobody names does not count. Names are taken without their scopes, so where two are alike
//     too much stays, never too little.
// tools/title-test.mjs holds the engine without them to the whole one: figures, actions and maps, to the bit.
import { parse } from 'acorn';

const each = (n, f) => { for (const k in n) { const v = n[k]; if (Array.isArray(v)) { for (const q of v) if (q && q.type) f(q, n, k); } else if (v && v.type) f(v, n, k); } };
const said = p => (!p ? [] : p.type === 'Identifier' ? [p.name] : p.type === 'ObjectPattern' ? p.properties.flatMap(q => said(q.value || q.argument)) : p.type === 'ArrayPattern' ? p.elements.flatMap(said) : p.type === 'AssignmentPattern' ? said(p.left) : p.type === 'RestElement' ? said(p.argument) : []);
/** a name as it is written: a word, or a string */
const named = n => (!n ? null : n.name !== undefined ? n.name : n.value !== undefined ? String(n.value) : null), key_ = m => (m.computed ? null : named(m.key)), MADE = /^(Set|Map|WeakMap|WeakSet|\w+Array)$/;
/** does an expression only say what something is (it does nothing as it is read)? */
const idle = n => !n || /Function|^(ClassExpression|Literal|Identifier|TemplateElement|ThisExpression)$/.test(n.type) || (n.type === 'NewExpression' ? MADE.test(n.callee.name) : /^(MemberExpression|TemplateLiteral|UnaryExpression|BinaryExpression|LogicalExpression|ConditionalExpression|ArrayExpression|ObjectExpression|Property|SpreadElement|ChainExpression)$/.test(n.type) && n.operator !== 'delete') && (() => { let ok = true; each(n, q => { ok = ok && idle(q); }); return ok; })();

/** does an expression set something as it is read? */
const sets = n => /^(AssignmentExpression|UpdateExpression)$/.test(n.type) || (!/Function/.test(n.type) && (() => { let does = false; each(n, q => { does = does || sets(q); }); return does; })());
/** is a thing only asked about, where it stands in par? (x instanceof it, k in it, typeof it, !it, it && ..., it ? ... : ..., if (it)) */
const asks = (par, key) => !!par && ((par.type === 'BinaryExpression' && /^(instanceof|in)$/.test(par.operator) && key === 'right') || (par.type === 'UnaryExpression' && /^(typeof|!)$/.test(par.operator)) || (par.type === 'LogicalExpression' && par.operator === '&&' && key === 'left') || (/^(ConditionalExpression|IfStatement)$/.test(par.type) && key === 'test'));
/** every name a script says: in its code, or a string that is just that */
const words = js => { const out = new Set(); parse(js, { ecmaVersion: 'latest', onToken: t => { if (typeof t.value === 'string') out.add(t.value); } }); return out; };
/** what to leave out of js, the engine's text, for a page whose other scripts are others: { gone: the classes nobody makes, of names (every one E has, when left out), cuts: [{ start, end, put }], each a place in js and what
 *  stands there instead (an expression in an expression's place; cls: a class in a class's) } */
export function shed(js, others, names = [...js.matchAll(/^E\.([A-Z]\w*) = \1;/gm)].map(m => m[1])) {
  const body = parse(js, { ecmaVersion: 'latest' }).body.find(s => s.type === 'ExpressionStatement' && s.expression.type === 'CallExpression').expression.callee.body.body;
  const heard = others.map(words); let gone = new Set(names.filter(n => !heard.some(W => W.has(n)) && new RegExp('^\\s*class ' + n + '\\b', 'm').test(js)));
  for (;;) {
    // 1. the statements that run as the engine loads, a list in a list (a section's block, an if): what each declares, what is laid on a class that goes, in pieces by their names, and the rest
    const decl = new Map(), roots = [], cuts = [], put = (n, name, U) => { for (const x of name) { if (!decl.has(x)) decl.set(x, []); decl.get(x).push(U); } };
    const visit = (list, outer) => {
      const mine = new Set(list.flatMap(s => (s.type === 'VariableDeclaration' ? s.declarations.flatMap(d => said(d.id)) : s.id ? [s.id.name] : []))), way = new Map([...outer].filter(([a]) => !mine.has(a)));   // (way: the names a prototype goes by here: MP -> Mover)
      for (const s of list) if (s.type === 'VariableDeclaration') for (const d of s.declarations) if (d.id.type === 'Identifier' && d.init && of(d.init, way) && !d.init.computed) way.set(d.id.name, of(d.init, way));
      for (const s of list) {
        if (s.type === 'ClassDeclaration' && gone.has(s.id.name)) { cuts.push({ s, C: s.id.name, head: `class ${s.id.name} { constructor() { throw new Error('my-3D2dge: this page has no E.${s.id.name} (the play file\\'s home leaves it out: tools/shed.mjs)'); } `, tail: ' }', sep: ' ', bits: s.body.body.filter(m => key_(m) !== 'constructor').map(m => ({ n: m, name: key_(m), way, C: s.id.name })) }); continue; }
        const e = s.type === 'ExpressionStatement' && s.expression, to = e && (e.type === 'AssignmentExpression' ? e.left : e.type === 'UnaryExpression' && e.operator === 'delete' ? e.argument : e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && e.callee.object.name === 'Object' && /^(assign|definePropert)/.test(e.callee.property.name) ? e.arguments[0] : null), C = to && on(to, way);
        if (C && !(e.type === 'AssignmentExpression' && sets(e.right))) {   // (one that lays the same thing on another as well, Platformer.prototype.x = Mover.prototype.x = ..., stays as it is)
          const lit = e.type === 'CallExpression' && e.callee.property.name === 'assign' && e.arguments.length === 2 && e.arguments[1].type === 'ObjectExpression' ? e.arguments[1].properties : null;
          cuts.push(lit ? { s: e, C, head: js.slice(e.start, e.arguments[1].start) + '{ ', tail: ' })', sep: ', ', bits: lit.map(m => ({ n: m, name: key_(m), way })) }
            : { s: e, C, head: '', tail: '', sep: '', bits: [{ n: e, name: e.type !== 'CallExpression' ? laid(to, way) : e.callee.property.name === 'defineProperty' && e.arguments[1].type === 'Literal' ? named(e.arguments[1]) : null, way }] });
        } else if (s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') put(s, [s.id.name], { n: s, way });
        else if (s.type === 'VariableDeclaration') for (const d of s.declarations) if (idle(d.init)) put(d, said(d.id), { n: d, way }); else roots.push({ n: d, way });
        else if (s.type === 'BlockStatement') visit(s.body, way);
        else if (s.type === 'IfStatement') { roots.push({ n: s.test, way, asks: true }); for (const b of [s.consequent, s.alternate]) if (b) visit(b.type === 'BlockStatement' ? b.body : [b], way); }
        else roots.push({ n: s, way, sets: e && e.type === 'AssignmentExpression' && e.left.type === 'MemberExpression' && e.left.object.name === 'E' && gone.has(named(e.left.property)) && e.right.name === named(e.left.property) ? e.left : null });   // (sets: E.Mover = Mover, which only hangs the class on E)
      }
    };
    const of = (n, way) => (n.type === 'MemberExpression' && !n.computed && n.property.name === 'prototype' && gone.has(n.object.name) ? n.object.name : n.type === 'Identifier' ? way.get(n.name) : undefined);   // (the class whose prototype it is)
    const laid = (n, way) => { while (n.object && !of(n.object, way) && n.object.type === 'MemberExpression') n = n.object; return n.type !== 'MemberExpression' || n.computed || (gone.has(n.object.name) && n.property.name === 'prototype') ? null : named(n.property); };   // (the name of what is laid on it: Mover.prototype.play.how -> play; null: worked out, or all of it)
    const on = (n, way) => (n.type === 'Identifier' ? (gone.has(n.name) ? n.name : way.get(n.name)) : n.type === 'MemberExpression' ? on(n.object, way) : undefined);
    visit(body, new Map());
    // 2. from what does something as it loads to all it names, and to what of the classes that go it asks for by name; an if that asks whether a class has it takes the answer (asks)
    const live = new Set(), back = new Set(), made = new Set(), queue = [...roots], want = (C, name) => { for (const c of cuts) if (c.C === C) for (const b of c.bits) if ((b.name === name || b.name === null) && !back.has(b)) { back.add(b); queue.push(b); } };   // (one whose name is worked out could be it)
    while (queue.length) {
      const U = queue.pop(); if (live.has(U)) continue; live.add(U);
      const way = new Map(U.way), alias = n => { if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init && of(n.init, way)) way.set(n.id.name, of(n.init, way)); each(n, alias); }; alias(U.n);   // (a function's own name for a prototype counts all over what it is in)
      const read = (n, par, key) => {
        const field = par && !par.computed && ((par.type === 'MemberExpression' && key === 'property') || (/^(Property|MethodDefinition|PropertyDefinition)$/.test(par.type) && key === 'key' && !par.shorthand)), of_ = field ? undefined : of(n, way);
        // a class, or its prototype, handed on as a thing (an argument, a list, a field; E.Mover for anything but a question) could be made there, or asked for whatever it has: it stays whole
        const cls = n.type === 'Identifier' && !field && gone.has(n.name) ? n.name : n.type === 'MemberExpression' && !n.computed && gone.has(n.property.name) && n !== U.sets ? n.property.name : null, had = !!par && ((par.type === 'MemberExpression' && key === 'object' && n.type === 'Identifier') || (par.type === 'AssignmentExpression' && !!U.sets && par.left === U.sets));
        if ((cls && !had && !asks(par, key)) || (of_ && !asks(par, key) && !(par && ((par.type === 'MemberExpression' && key === 'object') || par.type === 'VariableDeclarator' || (par.type === 'CallExpression' && par.callee.type === 'MemberExpression' && /^(keys|getOwnPropertyNames)$/.test(par.callee.property.name)))))) made.add(cls || of_);
        if (n.type === 'Super' && U.C) made.add(U.C);   // (a method kept that leans on the class above its own)
        if (n.type === 'Identifier') { if (!field) for (const V of decl.get(n.name) || []) queue.push(V); return; }
        if (!U.asks && n.type === 'MemberExpression' && !n.computed) { const D = of(n.object, way) || (gone.has(n.object.name) && named(n.property) !== 'prototype' ? n.object.name : null); if (D) want(D, named(n.property)); }
        if (n.type === 'VariableDeclarator' && n.id.type === 'ObjectPattern' && n.init && of(n.init, way)) for (const p of n.id.properties) if (p.key) want(of(n.init, way), named(p.key));
        each(n, read);
      };
      read(U.n, null, null);
    }
    if (made.size) { gone = new Set([...gone].filter(C => !made.has(C))); continue; }
    // 3. where the text goes, and what stands there: nothing (0), or what is kept of it. What is kept whole is no cut
    return { gone: [...gone], cuts: cuts.map(c => { const keep = c.bits.filter(b => back.has(b)).map(b => js.slice(b.n.start, b.n.end)), cls = c.s.type === 'ClassDeclaration'; return { start: c.s.start, end: c.s.end, put: keep.length || cls ? c.head + keep.join(c.sep) + c.tail : '0', cls, all: !cls && keep.length === c.bits.length }; }).filter(c => !c.all).sort((x, y) => x.start - y.start) };
  }
}
