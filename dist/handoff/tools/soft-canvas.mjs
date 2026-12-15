// A canvas in plain JavaScript, for drawing the engine's figures in Node with no browser: the calls a figure and the
// pixel font draw with (fillStyle, fillRect, globalAlpha) onto a pixel buffer, and a PNG of it (node:zlib). The engine
// draws its pixel art in whole rectangles, so a Humanoid's draw and E.font.text land here exactly as on a page.
// What it leaves out (paths, images, device text, gradients) it counts in canvas.skipped rather than draw wrong.
// Used by tools/anim-strip.mjs. Usage:
//   import { SoftCanvas, png } from './soft-canvas.mjs';
//   const c = new SoftCanvas(64, 64, '#1e1c2c'); rig.draw(c, 32, 50, E.VIEWS.side); c.outline('#0c0818');
//   writeFileSync('figure.png', png(c, 4));

import zlib from 'node:zlib';

/** a CSS colour the engine uses ('#rgb', '#rrggbb', '#rrggbbaa', 'rgb(...)', 'rgba(...)') or [r, g, b] -> [r, g, b, a] (0 to 255) */
export function rgba(c) {
  if (Array.isArray(c)) return [c[0], c[1], c[2], c.length > 3 ? c[3] : 255];
  const s = String(c).trim();
  if (s[0] === '#') { let h = s.slice(1); if (h.length < 6) h = [...h].map(ch => ch + ch).join(''); const n = parseInt(h.slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255, h.length >= 8 ? parseInt(h.slice(6, 8), 16) : 255]; }
  const m = /rgba?\(([^)]+)\)/.exec(s); if (m) { const p = m[1].split(/[, /]+/).map(Number); return [p[0], p[1], p[2], p.length > 3 ? Math.round(p[3] * 255) : 255]; }
  throw new Error('soft-canvas: no colour "' + s + '" (it reads #rgb, #rrggbb, #rrggbbaa, rgb() and rgba())');
}
const SKIPPED = ['drawImage', 'fillText', 'strokeText', 'stroke', 'fill', 'arc', 'ellipse', 'moveTo', 'lineTo', 'rect', 'clip', 'strokeRect', 'putImageData', 'translate', 'scale', 'rotate', 'transform', 'setTransform'];

/** a width x height pixel buffer with the 2D context calls the engine's pixel art uses; it is its own context (getContext) */
export class SoftCanvas {
  constructor(width, height, background = '#1e1c2c') {
    this.width = width; this.height = height; this.data = new Uint8ClampedArray(width * height * 4); this.bg = rgba(background);
    this.globalAlpha = 1; this.globalCompositeOperation = 'source-over'; this.canvas = this; this.skipped = {}; this._fs = '#000000'; this._rgba = [0, 0, 0, 255];
    this.clear();
  }
  getContext() { return this; }
  // (the engine remembers the colour it last set on a context, in _c, and sets fillStyle only when it changes: a
  //  fillStyle set by anyone forgets it, so the engine's drawing and a tool's own may share a canvas)
  /** fill it with its background */
  clear() { const d = this.data, b = this.bg; for (let i = 0; i < d.length; i += 4) { d[i] = b[0]; d[i + 1] = b[1]; d[i + 2] = b[2]; d[i + 3] = 255; } }
  set fillStyle(v) { this._c = undefined; this._fs = v; this._rgba = typeof v === 'string' || Array.isArray(v) ? rgba(v) : (this.skipped.gradient = (this.skipped.gradient || 0) + 1, [255, 0, 255, 255]); }
  get fillStyle() { return this._fs; }
  fillRect(x, y, w, h) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    const [r, g, b, a0] = this._rgba, a = a0 / 255 * this.globalAlpha, W = this.width, d = this.data;
    const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(W, x + w), y1 = Math.min(this.height, y + h);
    for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) {
      const i = (yy * W + xx) * 4;
      if (a >= 1) { d[i] = r; d[i + 1] = g; d[i + 2] = b; } else { d[i] += (r - d[i]) * a; d[i + 1] += (g - d[i + 1]) * a; d[i + 2] += (b - d[i + 2]) * a; }
    }
  }
  clearRect(x, y, w, h) { const fs = this._fs, al = this.globalAlpha; this.fillStyle = this.bg; this.globalAlpha = 1; this.fillRect(x, y, w, h); this.fillStyle = fs; this.globalAlpha = al; }
  save() {} restore() {} beginPath() {} closePath() {}
  /** a one-pixel outline round everything drawn (every pixel that is not the background), as the engine's renderer gives an actor */
  outline(color = '#0c0818') {
    const W = this.width, H = this.height, d = this.data, b = this.bg, c = rgba(color), bare = i => d[i] === b[0] && d[i + 1] === b[1] && d[i + 2] === b[2], edge = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4; if (!bare(i)) continue;
      if ((x > 0 && !bare(i - 4)) || (x < W - 1 && !bare(i + 4)) || (y > 0 && !bare(i - W * 4)) || (y < H - 1 && !bare(i + W * 4))) edge.push(i);
    }
    for (const i of edge) { d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
    return this;
  }
  /** copy another SoftCanvas onto this one with its top-left at (dx, dy) */
  blit(src, dx, dy) {
    for (let y = 0; y < src.height; y++) for (let x = 0; x < src.width; x++) {
      const X = dx + x, Y = dy + y; if (X < 0 || Y < 0 || X >= this.width || Y >= this.height) continue;
      const i = (y * src.width + x) * 4, j = (Y * this.width + X) * 4; this.data[j] = src.data[i]; this.data[j + 1] = src.data[i + 1]; this.data[j + 2] = src.data[i + 2];
    }
    return this;
  }
  /** how many pixels are not the background (0: nothing was drawn) */
  get drawn() { const d = this.data, b = this.bg; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] !== b[0] || d[i + 1] !== b[1] || d[i + 2] !== b[2]) n++; return n; }
}
for (const name of SKIPPED) SoftCanvas.prototype[name] = function () { this.skipped[name] = (this.skipped[name] || 0) + 1; };

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc = buf => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
/** the canvas as a PNG file's bytes, each pixel scale x scale (whole pixels: no smoothing) */
export function png(canvas, scale = 1) {
  const W = canvas.width * scale, H = canvas.height * scale, row = W * 3 + 1, raw = Buffer.alloc(row * H), d = canvas.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = ((y / scale | 0) * canvas.width + (x / scale | 0)) * 4, j = y * row + 1 + x * 3; raw[j] = d[i]; raw[j + 1] = d[i + 1]; raw[j + 2] = d[i + 2];
  }
  const chunk = (type, data) => { const len = Buffer.alloc(4), td = Buffer.concat([Buffer.from(type), data]), c = Buffer.alloc(4); len.writeUInt32BE(data.length); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(W, 0); head.writeUInt32BE(H, 4); head[8] = 8; head[9] = 2;   // (8 bits a channel, RGB)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
