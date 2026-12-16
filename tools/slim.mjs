// A script without its comments and its spacing, for a page that has a size to keep: read and written again by terser
// with nothing renamed, reordered or folded, each statement on a line of its own (so an error still says where). What a
// script does, its names and its strings stay as they are. Emberdeep's page carries its own script so (tools/build.mjs),
// and the play file, which carries that page, with it (D187, D227); the source is src/emberdeep/.
import { createRequire } from 'node:module';

const done = new Map();
let T; try { T = createRequire(import.meta.url)('terser'); } catch (e) { T = null; }
/** js without comments and spacing, its first comment (the banner that names its files) kept; whole without terser (npm
 *  install). The same script gives the same text */
export function slim(js) {
  if (done.has(js)) return done.get(js);
  if (!T) { console.warn('terser is not installed (npm install): Emberdeep\'s script keeps its comments'); return js; }
  const out = js.slice(0, js.indexOf('*/') + 2).trim() + '\n' + T.minify_sync(js, { compress: false, mangle: false, format: { comments: false, semicolons: false } }).code;
  done.set(js, out); return out;
}
