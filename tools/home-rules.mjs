// What the play file's home asks of whoever writes a part of Emberdeep. The home, the page a visitor waits for, goes without the playground (tools/play.mjs, THE PLAYGROUND APART); every other copy of the game has it, and
// the suites play those. So a part that leans on the playground works wherever it is tried and is broken where it is played. It is seen here in the parts as they are written, with no build and no browser: said by part and
// line with every change (tools/ed-syntax.mjs, a quick check), and once more by tools/title-test.mjs.
//   1. the playground is one name     93-playground.js holds PG and nothing beside it. The home leaves out what PG holds and no more: a table, a helper or a listener next to it would be in it (the build stops on this one)
//   2. it is asked in its own mode    another part asks PG for something only where ED.mode is 'playground', and says so right there: an if, a ? :, an && or a ||, an early way out before it. In the home PG is the door
//                                     (PG_DOOR, 93-door.js), which has the two places to go in by and nothing else, and a guard like 'PG.art && PG.art(id)' only hides that the picture is missing
//   3. nothing is kept for it alone   what the other parts hold that only the playground names: some helpers (FEW characters), not its tables. They belong inside it, whatever file they are in
// What only the playground files under a name (a shape, a sound, a pose), and another part asks for, is seen where it is filed: tools/title-test.mjs, 3.
import { parse } from 'acorn';

export const PLAYGROUND = '93-playground.js', DOOR = '93-door.js', START = '99-start.js', FEW = 8000;
const each = (n, f) => { for (const k in n) { const v = n[k]; if (Array.isArray(v)) { for (const q of v) if (q && q.type) f(q, n, k); } else if (v && v.type) f(v, n, k); } };
const said = p => (!p ? [] : p.type === 'Identifier' ? [p.name] : p.type === 'ObjectPattern' ? p.properties.flatMap(q => said(q.value || q.argument)) : p.type === 'ArrayPattern' ? p.elements.flatMap(said) : p.type === 'AssignmentPattern' ? said(p.left) : p.type === 'RestElement' ? said(p.argument) : []);
/** the names a statement declares at the top */
const declares = s => (s.type === 'VariableDeclaration' ? s.declarations.flatMap(d => said(d.id)) : s.id ? [s.id.name] : []);
/** is a name where it stands only a field's (o.PG, { PG: 1 })? */
const field = (par, key) => !!par && !par.computed && ((par.type === 'MemberExpression' && key === 'property') || (/^(Property|MethodDefinition|PropertyDefinition)$/.test(par.type) && key === 'key' && !par.shorthand));

/** what stands beside PG in the playground's own part, js its text: [{ at: where in it, what }] (none, as it should be) */
export function beside(js) {
  const L = parse(js, { ecmaVersion: 'latest' }).body, own = s => s.type === 'VariableDeclaration' && s.declarations.length === 1 && s.declarations[0].id.name === 'PG';
  const out = L.filter(s => !own(s)).map(s => ({ at: s.start, what: declares(s).filter(n => n !== 'PG').join(', ') || js.slice(s.start, s.start + 60).split('\n')[0] }));
  return L.some(own) ? out : [{ at: 0, what: 'no PG of its own (const PG = ...)' }, ...out];
}

// where a condition holds, is it the playground that is played? yes(t): t true says so; no(t): t false does
const mode = t => t.type === 'MemberExpression' && !t.computed && t.object.name === 'ED' && t.property.name === 'mode', here = (t, op) => t.type === 'BinaryExpression' && op.includes(t.operator) && ((mode(t.left) && t.right.value === 'playground') || (mode(t.right) && t.left.value === 'playground'));
const yes = t => here(t, ['===', '==']) || (t.type === 'LogicalExpression' && (t.operator === '&&' ? yes(t.left) || yes(t.right) : t.operator === '||' && yes(t.left) && yes(t.right))) || (t.type === 'UnaryExpression' && t.operator === '!' && no(t.argument));
const no = t => here(t, ['!==', '!=']) || (t.type === 'LogicalExpression' && (t.operator === '||' ? no(t.left) || no(t.right) : t.operator === '&&' && no(t.left) && no(t.right))) || (t.type === 'UnaryExpression' && t.operator === '!' && yes(t.argument));
/** does a statement always leave where it stands (return, throw, continue, break)? */
const leaves = s => !!s && (/^(Return|Throw|Continue|Break)Statement$/.test(s.type) || (s.type === 'BlockStatement' && leaves(s.body[s.body.length - 1])));

/** what breaks the three, of the parts [[file name, its text], ...] in the order the page joins them (ast: that joined text read already), each a line '<part>:<line>  <what is wrong>'. A copy from before there was a door
 *  (93-door.js) is held to nothing */
export function homeRules(parts, ast = null) {
  if (!parts.some(p => p[0] === DOOR)) return [];
  const src = parts.map(p => p[1]).join('\n'), from = []; { let n = 0; for (const p of parts) { from.push(n); n += p[1].length + 1; } }
  const part = at => { let i = parts.length - 1; while (i > 0 && from[i] > at) i--; return i; }, where = at => { const i = part(at); return parts[i][0] + ':' + src.slice(from[i], at).split('\n').length; }, file = at => parts[part(at)][0];
  const top = (ast || parse(src, { ecmaVersion: 'latest' })).body[0].expression.callee.body.body, bad = [], own = parts.findIndex(p => p[0] === PLAYGROUND);
  if (own < 0) return [PLAYGROUND + ':1  is not there: the play file\'s home is told apart at it (tools/play.mjs)'];
  for (const b of beside(parts[own][1])) bad.push(where(from[own] + b.at) + '  beside PG: ' + b.what + '. The play file\'s home leaves out what PG holds and no more, so this would be in it: put it inside PG');

  // 2. PG, asked for something: on, it is known there that the playground is played. What is made there (a function, a listener) is made for it, so it is known in that too
  const door = top.flatMap(s => (s.type === 'VariableDeclaration' ? s.declarations : [])).find(d => d.id.name === 'PG_DOOR'), has = new Set(); let ret = null;
  if (door) { (function find(n) { if (n.type === 'ReturnStatement' && n.argument && n.argument.type === 'ObjectExpression') ret = n.argument; each(n, find); })(door.init); if (ret) for (const p of ret.properties) if (p.key) has.add(p.key.name); }   // (what the door has: the object its function gives, the last it returns)
  const ask = (n, par, key, on) => {
    if (n.type === 'Identifier') {
      if (n.name !== 'PG' || on || field(par, key)) return; const it = par.type === 'MemberExpression' && key === 'object' && !par.computed ? par.property.name : null;
      if (it ? has.has(it) : par.type === 'Property' && file(n.start) === START) return;   // (the door's own; and the handle, window.__ed)
      bad.push(where(n.start) + '  asks PG' + (it ? ' for ' + it : ' itself') + ' where ED.mode may not be \'playground\': the play file\'s home has no playground, its PG is the door (' + DOOR + '), so this is missing there. Ask it in that mode alone; what the game needs of the playground goes in a part of its own, or the engine'); return;
    }
    if (n.type === 'IfStatement' || n.type === 'ConditionalExpression') { ask(n.test, n, 'test', on); ask(n.consequent, n, 'consequent', on || yes(n.test)); if (n.alternate) ask(n.alternate, n, 'alternate', on || no(n.test)); return; }
    if (n.type === 'LogicalExpression') { ask(n.left, n, 'left', on); ask(n.right, n, 'right', on || (n.operator === '&&' ? yes(n.left) : n.operator === '||' && no(n.left))); return; }
    if (n.type === 'BlockStatement') { let k = on; for (const s of n.body) { ask(s, n, 'body', k); if (s.type === 'IfStatement' && !s.alternate && leaves(s.consequent) && no(s.test)) k = true; } return; }
    each(n, (q, p, k) => ask(q, p, k, on));
  };
  for (const s of top) if (part(s.start) !== own && file(s.start) !== DOOR) ask(s, null, '', false);

  // 3. what of the other parts only the playground names
  const all = new Map(); for (const s of top) if (part(s.start) !== own && file(s.start) !== DOOR) for (const d of s.type === 'VariableDeclaration' ? s.declarations : s.id ? [s] : []) for (const n of said(d.id)) all.set(n, { n, d, its: false, others: false });
  for (const s of top) { const mine = part(s.start) === own; (function look(n, par, key) { if (n.type !== 'Identifier') { each(n, look); return; } const T = !field(par, key) && all.get(n.name); if (T && !(n.start >= T.d.start && n.end <= T.d.end)) T[mine ? 'its' : 'others'] = true; })(s, null, ''); }
  const alone = [...all.values()].filter(T => T.its && !T.others).map(T => ({ ...T, long: T.d.end - T.d.start })).sort((x, y) => y.long - x.long), n = alone.reduce((t, T) => t + T.long, 0);
  if (n > FEW) bad.push(`${where(alone[0].d.start)}  ${n} characters of the parts are named by the playground alone (some helpers are fine, ${FEW} at the most), and the play file's home carries them for nothing: put them inside PG (${alone.slice(0, 4).map(T => T.n + ', ' + T.long + ', ' + where(T.d.start)).join('; ')})`);
  return [...new Set(bad)];
}
