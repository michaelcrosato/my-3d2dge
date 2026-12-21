// A script without its comments and its spacing, for a page that has a size to keep: read and written again by terser
// with nothing renamed, reordered or folded, each statement on a line of its own (so an error still says where). What a
// script does, its names and its strings stay as they are. Emberdeep's page carries its own script so (tools/build.mjs),
// and the play file, which carries that page, with it (D187, D227); the source is src/emberdeep/. The play file's copy of the page
// carries the engine and its modules so too (tools/play.mjs prepare): a player waits for that copy; who reads the engine reads
// the page itself, or dist/my-3d2dge.js.
// terser comes in here for the whole build (tools/build.mjs minifies the engines and the modules with it): without it the
// pages would be others, so there is no build.
const { minify, minify_sync } = await import('terser').catch(() => { console.error('The build needs terser, and it is not installed: run npm ci'); process.exit(1); });
export { minify };

const done = new Map();
/** js without comments and spacing, its first comment (the banner that names its files) kept, and what it says of itself (a comment that begins
 *  with an exclamation mark: a file's name, version and license; about, how many of its lines). The same script gives the same text */
export function slim(js, about = 0) {
  const key = about + js; if (done.has(key)) return done.get(key);
  const own = about ? /\/\*!([\s\S]*?)\*\//.exec(js) : null, head = own ? '\n/*!' + own[1].split('\n').slice(0, about).join('\n').trimEnd() + ' */' : '';
  const out = js.slice(0, js.indexOf('*/') + 2).trim() + head + '\n' + minify_sync(js, { compress: false, mangle: false, format: { comments: false, semicolons: false } }).code;
  done.set(key, out); return out;
}
